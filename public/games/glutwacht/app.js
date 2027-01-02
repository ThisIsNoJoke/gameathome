var Gt=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Le=(e)=>document.querySelector(e),_s={get:(e)=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},La=(e,t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789")=>Array.from({length:e},()=>t[Math.floor(Math.random()*t.length)]).join("");function rr(e,t,n=()=>!1){let i,s=0,r=()=>{s=0,i=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/glutwacht?${new URLSearchParams(e)}`),i.onopen=()=>{Le("#net").hidden=!0},i.onmessage=(a)=>{s=0,t(JSON.parse(a.data))},i.onclose=()=>{Le("#net").hidden=!1,setTimeout(r,1e3)}};return r(),setInterval(()=>{if(!n()||document.hidden){s=0;return}if(++s<5)return;i.onopen=i.onmessage=i.onclose=null,i.close(),Le("#net").hidden=!1,r()},1e3),(a)=>{if(i.readyState===1)i.send(JSON.stringify(a))}}async function ar(e){let t=await fetch("/api/info").then((i)=>i.json()).catch(()=>null),n=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);return`${location.protocol}//${n&&t?.advertisedHost?t.advertisedHost:location.host}${e}`}var yn=(e,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${e}</svg>`,Yn=[yn('<path d="M3 15l12-7 4 3-12 7z" fill="#a8703f"/><path d="M3 15l4 3v3l-4-3z" fill="#7b4d28"/><path d="M7 18l12-7v3L7 21z" fill="#8a5a31"/><ellipse cx="17.2" cy="9.4" rx="2.6" ry="1.7" fill="#e0b27a"/>'),yn('<path d="M13 4c5 0 8 3 7 7s-6 6-10 5c-3-1-4-4-3-7s3-5 6-5z" fill="#c9583f"/><path d="M8 15l-4 4" stroke="#f2e6d2" stroke-width="3" stroke-linecap="round"/><path d="M12 7c2-1 5 0 6 2" stroke="#eb9a7c" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),yn('<path d="M4 17l3-9 6-3 6 5 1 7-6 3H8z" fill="#8c97a3"/><path d="M7 8l6-3 6 5-6 2z" fill="#c1cbd4"/><path d="M13 12l1 8" stroke="#66717d" stroke-width="1.4"/>'),yn('<path d="M7 3l3 3h4l3-3 2 5-2 3 3 5-4 1-4 4-4-4-4-1 3-5-2-3z" fill="#b98a5a"/><path d="M12 8v8" stroke="#8a6038" stroke-width="1.6" stroke-linecap="round"/>'),yn('<path d="M3 18c0-5 3-6 5-9 2-2 5-2 7 0 1 3 6 4 6 9 0 2-18 2-18 0z" fill="#b4623c"/><path d="M8 10c2-2 5-2 6 0" stroke="#dd9268" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M6 17c3-1 5 1 8 0" stroke="#82411f" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),yn('<path d="M4 16l2-8 7-4 7 6-1 8-7 3-6-1z" fill="#5d6570"/><path d="M8 10l3-1 1 3-3 1zM14 8l3 2-2 2zM13 15l3-1 1 3-3 1zM7 16l2-1 1 2z" fill="#f0a05a"/>'),yn('<path d="M6 10h9l6 7H3z" fill="#b9c6d2"/><path d="M6 10h9l1.500 2H5z" fill="#e8f0f6"/><path d="M3 17h18v2H3z" fill="#77848f"/>')],vs=yn('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd98a"/>'),or=yn('<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z" fill="#ef5a4c"/>'),lr=yn('<path d="M10 4a2.500 2.500 0 0 1 5 0v9a5 5 0 1 1-5 0z" fill="#dfeaf0"/><circle cx="12.500" cy="17" r="3" fill="#ff8a3d"/><path d="M12.500 16V8" stroke="#ff8a3d" stroke-width="2.200" stroke-linecap="round"/>');var cr=20;var tn=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],ui=["wood","food","stone","fur","clay","ore","iron"],ys={wood:"Holz",food:"Nahrung",stone:"Stein",fur:"Fell",clay:"Lehm",ore:"Erz",iron:"Eisen"},di={klein:{label:"Klein, etwa 10 Minuten",tiles:84,beacons:3},mittel:{label:"Mittel, etwa 15 Minuten",tiles:108,beacons:4},gross:{label:"Groß, etwa 25 Minuten",tiles:132,beacons:5}},hr={mild:{label:"Mild",beasts:.65,damage:.65,cold:.75,embers:5},rau:{label:"Rau",beasts:1,damage:1,cold:1,embers:3},gnadenlos:{label:"Gnadenlos",beasts:1.45,damage:1.35,cold:1.3,embers:2}},$n=105,ur=65;var hn={tree:0,bush:1,mine:2,clay:3};var dr={hare:{hp:8,speed:3.6,damage:0,reach:0,windup:0,rest:0,radius:.2,shy:!0,notice:3.5,loot:{food:2},name:"Hase"},deer:{hp:30,speed:3.7,damage:0,reach:0,windup:0,rest:0,radius:.4,shy:!0,notice:4.5,loot:{food:4,fur:2},name:"Hirsch"},wolf:{hp:34,speed:3.5,damage:8,reach:1.15,windup:.3,rest:.9,radius:.35,shy:!1,notice:7.5,loot:{fur:1},name:"Wolf"},boar:{hp:75,speed:3,damage:15,reach:1.25,windup:.5,rest:1.2,radius:.45,shy:!1,notice:5,loot:{food:3,fur:1},name:"Keiler"},bear:{hp:190,speed:2.8,damage:22,reach:1.7,windup:.65,rest:1.3,radius:.65,shy:!1,notice:6,loot:{food:5,fur:4},name:"Bär"},boss:{hp:850,speed:2.7,damage:26,reach:2.3,windup:.8,rest:1.2,radius:1.1,shy:!1,notice:99,loot:{},name:"Der Urbär"},dragon:{hp:1400,speed:1.9,damage:24,reach:2.9,windup:.75,rest:1.1,radius:1.3,shy:!1,notice:99,loot:{},name:"Rauhgrimm, der Frostdrache"}},Ui=Object.keys(dr);var Zn={fire:{name:"Lagerfeuer",text:"Wärmt und heilt. Braucht Holz.",cost:{wood:5},hp:60},wall:{name:"Palisade",text:"Hält Tiere auf, ihr könnt durch.",cost:{wood:2},hp:110,pass:!0},tower:{name:"Wachturm",text:"Schießt von selbst auf Raubtiere.",cost:{stone:10,clay:4},hp:260},spikes:{name:"Stachelbarrikade",text:"Hält auf und verletzt, wer dagegen anrennt.",cost:{wood:4,stone:2},hp:90,pass:!0},mud:{name:"Lehmwall",text:"Hält dreimal so viel aus wie eine Palisade.",cost:{wood:3,clay:3},hp:330,pass:!0},oven:{name:"Ofen",text:"Wärmt weit, spart Holz, gart Essen und schmilzt Erz zu Eisen.",cost:{wood:6,stone:8,clay:6},hp:320}},Jn=Object.keys(Zn);var Ms={blade:[{name:"Steinklingen",text:"Alle schlagen härter zu.",cost:{stone:4,fur:1}},{name:"Eisenklingen",text:"Alle schlagen viel härter zu.",cost:{iron:3,wood:6}},{name:"Geschliffene Klingen",text:"Die schärfsten Klingen der Wildnis.",cost:{iron:4,stone:10}}],coat:[{name:"Pelzmäntel",text:"Alle frieren langsamer.",cost:{fur:7}},{name:"Beschlagene Mäntel",text:"Noch wärmer, und Bisse tun weniger weh.",cost:{fur:8,iron:2}}],bow:[{name:"Bögen",text:"Alle können schießen.",cost:{wood:10,fur:2}},{name:"Eisenpfeile",text:"Pfeile treffen viel härter.",cost:{wood:8,fur:2,iron:2}}],axe:[{name:"Steinaxt",text:"Jeder Hieb bringt doppelt Holz.",cost:{wood:3,stone:4}}],pick:[{name:"Spitzhacke",text:"Doppelt Stein, und im Fels steckt Erz.",cost:{wood:5,stone:6,fur:2}}],torch:[{name:"Fackeln",text:"Nachts seht ihr weiter und friert weniger.",cost:{wood:6,food:3}}]},Da=Object.keys(Ms);var Fi={name:"Heilsalbe",text:"Heilt alle in der Nähe sofort.",cost:{food:3,clay:2},heal:45,radius:7},pc=[...Jn.map((e)=>({id:e,...Zn[e]})),{id:"salve",...Fi},...Da.flatMap((e)=>Ms[e].map((t,n)=>({id:e+(n+1),...t})))],Na=["fire","wall"],Ua=3;var Fa=["camp","beacon","hut","chest"];var fr=(e,t)=>ui.every((n)=>e[n]>=(t[n]??0));var Oa=()=>window.howFull,Oi=(e)=>{try{navigator.vibrate?.(e)}catch{}};function mc(e,t){let n=null,i=null,s="",r="",a=null,o=new Set,l=null,h=2,u=!1,f=(C)=>C.had.filter(Boolean).length,c={x:0,y:0,a:!1,b:!1},p=new Set;document.body.className="pad";let y=rr({pid:e,name:t},(C)=>{if(C.t==="lobby"){if(n=C,!C.running)i=null,h=2,o.clear(),l=null;x()}else if(C.t==="hand"){let O=i?.over;if(i=C,C.buzz)Oi(C.buzz===3?[200,80,300]:C.buzz===2?[40,40,40]:55);if(s!=="play"||C.over!==(O??""))x();else M()}else if(C.t==="say")if(C.ok){if(Oi(30),v(!1),o.clear(),l=null,a&&Le("#again"))Le("#again").textContent="+ "+Zn[a].name,Le("#again").dataset.build=a,Le("#again").hidden=!1}else d(C.text);else if(C.t==="mixed"){if(l=C,C.ok)Oi([30,40,80]),o.clear();else Oi(20);if(i&&Le("#sheet")&&!Le("#sheet").hidden)w()}});ar("/").then((C)=>{if(r=C,s==="lobby")x()});let T=(C,O)=>`<span class="cost">${ui.map((B,F)=>C[B]?`<i class="${O[B]<C[B]?"short":""}" title="${ys[B]}">${Yn[F]}${C[B]}</i>`:"").join("")}</span>`;function x(){let C=n;if(!C)return;let O=C.you<0,B=!!i?.over;if(C.running&&!O&&!B){if(s!=="play")m();M();return}s="lobby",b();let F=(ne,X,J)=>`<div class="pick">${Object.keys(X).map((fe)=>`<button data-set="${ne}" data-v="${fe}" aria-pressed="${fe===J}">${X[fe].label}</button>`).join("")}</div>`;Le("#ui").innerHTML=`<section class="wait"><header><h1>${B?i.over==="won"?"Geschafft!":"Erloschen":"Glutwacht"}</h1></header>
      ${O?"<p>Hier sind schon alle acht Plätze belegt. Schau am Fernseher zu.</p>":`
      ${!C.screens?`<p class="alert">Es fehlt noch der gemeinsame Bildschirm. Öffnet am Fernseher oder Laptop:<b>${Gt(r.replace(/^https?:\/\//,""))}</b></p>`:B?`<p>${i.over==="won"?"Der Drache ist besiegt.":"Die Kälte war stärker. Gleich noch mal?"}</p>`:"<p>Schaut auf den Fernseher. Ihr spielt alle zusammen gegen die Wildnis.</p>"}
      <ul class="folk">${C.people.map((ne,X)=>`<li class="${ne.on?"":"off"}" style="--c:${tn[ne.color]}">${X===C.you?'<button data-do="color" aria-label="Andere Farbe wählen"></button>':"<i></i>"}${Gt(ne.name)}</li>`).join("")}</ul>
      ${C.boss?`<h2>Karte</h2>${F("size",di,C.size)}<h2>Winter</h2>${F("mood",hr,C.mood)}<button class="go" data-do="start" ${C.screens?"":"disabled"}>${B?"Noch mal":"Aufbrechen"}</button>`:`<p class="soft">${Gt(C.people.find((ne)=>ne.on)?.name??"Jemand")} startet das Spiel.</p>`}`}</section>`}function m(){s="play",Le("#ui").innerHTML=`<div class="bars"><div class="bar hp" aria-label="Leben">${or}<i></i></div><div class="bar warm" aria-label="Wärme">${lr}<i></i></div><div class="bar food" aria-label="Sättigung">${Yn[1]}<i></i></div></div>
      <div class="stock"></div>
      <button class="build" data-do="sheet">Bauen</button><button id="again" hidden></button><button class="more" data-do="menu" aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg></button>
      <div id="stick"><i></i><b></b></div>
      <button class="bow" id="b">Schießen</button><button class="act" id="a"><span></span></button>
      <p class="lying" hidden></p><p id="say" role="status" hidden></p><div id="sheet" hidden></div>`,R(Le("#stick")),I(Le("#a"),"a"),I(Le("#b"),"b")}function M(){if(s!=="play"||!i)return;let C=i;for(let[ne,X]of[["hp",C.hp],["warm",C.warm],["food",C.food]]){let J=Le(`.bar.${ne}`);J.style.setProperty("--v",X+"%"),J.classList.toggle("low",X<30)}let O=C.stock.map((ne,X)=>X<3||C.had[X]?`<span>${Yn[X]}${ne}</span>`:"").join("")+`<span>${vs}${C.embers}</span>`;if(Le(".stock").innerHTML!==O)Le(".stock").innerHTML=O;let B=Le("#a span");if(B.textContent!==C.verb)B.textContent=C.verb;Le("#a").classList.toggle("ready",C.verb!=="Schlagen"&&!C.verb.startsWith("Braucht")),Le("#b").hidden=!C.up[2],Le("button.build").classList.toggle("new",f(C)>h),Le("#ui").classList.toggle("fallen",C.down>0);let F=Le(".lying");if(F.hidden=C.down<=0,F.textContent=`Du liegst am Boden. Jemand muss zu dir kommen und „Aufhelfen“ halten. Noch ${C.down} Sekunden.`,C.down>0)v(!1);if(!Le("#sheet").hidden)w()}let E="";function w(){let C=i,O=Object.fromEntries(ui.map((le,ie)=>[le,C.stock[ie]])),B=(le)=>C.known.includes(le),F=pc.length-Na.length,ne=C.known.length-Na.length,X=(le,ie,ce,xe,be,Ae=!1)=>`<button ${le} class="${ie?"":"poor"}" ${Ae?"disabled":""}><b>${ce}</b><small>${xe}</small>${be}</button>`,J=Da.map((le,ie)=>{let ce=C.up[ie],xe=Ms[le][ce],be=Ms[le][ce-1];if(xe&&B(le+(ce+1)))return X(`data-up="${le}"`,(xe.cost.iron?C.oven:C.fire)&&fr(O,xe.cost),xe.name,xe.text+(xe.cost.iron?" Nur am Ofen.":""),T(xe.cost,O));return be?X("",!1,be.name,be.text,'<span class="cost">Habt ihr</span>',!0):""}).join(""),fe=`<header><h2>Vor dir bauen</h2><button data-do="sheet" aria-label="Schließen">×</button></header>
      <div class="cards">${Jn.filter(B).map((le)=>X(`data-build="${le}"`,fr(O,Zn[le].cost),Zn[le].name,Zn[le].text,T(Zn[le].cost,O))).join("")}${B("salve")?X('data-craft="salve"',fr(O,Fi.cost),Fi.name,Fi.text,T(Fi.cost,O)):""}</div>
      <h2>Kombinieren <small>${ne} von ${F} Ideen</small></h2>
      <div class="mix"><div class="goods">${ui.map((le,ie)=>C.had[ie]?`<button data-mix="${le}" aria-pressed="${o.has(le)}">${Yn[ie]}${ys[le]}</button>`:"").join("")}</div>
        <button class="go" data-do="mix" ${o.size?"":"disabled"}>Ausprobieren</button>
        <p class="${l?l.ok?"gut":"nix":""}" role="status">${l?Gt(l.text):`Was passt zusammen? Wählt bis zu ${Ua} Rohstoffe, Ausprobieren kostet nichts.`}</p></div>
      ${J?`<h2>Ausrüstung für alle${C.fire?"":" <small>fertigen nur an einem Feuer</small>"}</h2><div class="cards">${J}</div>`:""}`;if(u)return;if(fe!==E||!Le("#sheet").innerHTML)E=fe,Le("#sheet").innerHTML=fe}function v(C){let O=Le("#sheet");if(!O||O.hidden===!C)return;if(C)b(),l=null,h=f(i),w();O.hidden=!C}let S=0;function d(C){let O=Le("#say");if(!O)return;O.textContent=C,O.hidden=!1,Oi(20),clearTimeout(S),S=window.setTimeout(()=>{O.hidden=!0},1900)}document.addEventListener("pointerdown",()=>{u=!0},!0);for(let C of["pointerup","pointercancel"])document.addEventListener(C,()=>setTimeout(()=>{u=!1},60),!0);document.addEventListener("click",(C)=>{u=!1;let O=C.target.closest("[data-do],[data-set],[data-build],[data-up],[data-craft],[data-mix]");if(!O)return;let B=O.dataset;if(B.set)return y({t:B.set,v:B.v});if(B.build)return a=B.build,y({t:"build",kind:B.build});if(B.up)return a=null,y({t:"upgrade",kind:B.up});if(B.craft)return a=null,y({t:"craft",kind:B.craft});if(B.mix){let F=B.mix;if(!o.delete(F)){if(o.size>=Ua)o.delete([...o][0]);o.add(F)}return l=null,w()}if(B.do==="mix")return y({t:"mix",goods:[...o]});if(B.do==="sheet")return v(Le("#sheet").hidden);if(B.do==="menu"){let F=Le("#menu");return F.innerHTML=`<h2>Menü</h2><button data-do="close" class="go">Weiterspielen</button>${document.fullscreenEnabled||Oa()?'<button data-do="full">Vollbild</button>':""}${n?.boss?'<button data-do="stop">Partie für alle beenden</button>':""}<a href="/">Spiel verlassen</a>`,F.showModal()}if(B.do==="close"||B.do==="full"||B.do==="stop")Le("#menu").close();if(B.do==="full"&&Oa())return Oa()();if(B.do==="full")return void document.documentElement.requestFullscreen().catch(()=>{});if(B.do==="close")return;y({t:B.do})});function b(){c.x=c.y=0,c.a=c.b=!1,U(!0)}function R(C){let O=-1,B=0,F=0,ne=C.querySelector("i"),X=C.querySelector("b"),J=54,fe=(ie,ce)=>{let xe=C.getBoundingClientRect();ne.style.transform=`translate(${B-xe.left}px, ${F-xe.top}px)`,X.style.transform=`translate(${ie-xe.left}px, ${ce-xe.top}px)`};C.addEventListener("pointerdown",(ie)=>{if(O>=0)return;O=ie.pointerId;try{C.setPointerCapture(O)}catch{}B=ie.clientX,F=ie.clientY,C.classList.add("on"),fe(B,F)}),C.addEventListener("pointermove",(ie)=>{if(ie.pointerId!==O)return;let ce=ie.clientX-B,xe=ie.clientY-F,be=Math.hypot(ce,xe);if(be>J)B+=ce*(1-J/be),F+=xe*(1-J/be),ce*=J/be,xe*=J/be;fe(ie.clientX,ie.clientY);let Ae=Math.hypot(ce,xe)<9;c.x=Ae?0:ce/J,c.y=Ae?0:xe/J,U()});let le=(ie)=>{if(ie.pointerId!==O)return;O=-1,C.classList.remove("on"),ne.style.transform=X.style.transform="",c.x=c.y=0,U(!0)};C.addEventListener("pointerup",le),C.addEventListener("pointercancel",le)}function I(C,O){C.addEventListener("pointerdown",(F)=>{F.preventDefault();try{C.setPointerCapture(F.pointerId)}catch{}c[O]=!0,C.classList.add("on"),Oi(12),U(!0)});let B=()=>{c[O]=!1,C.classList.remove("on"),U(!0)};C.addEventListener("pointerup",B),C.addEventListener("pointercancel",B)}window.addEventListener("keydown",(C)=>{if(s!=="play"||C.repeat)return;if(C.code==="Space"||C.code.startsWith("Arrow"))C.preventDefault();p.add(C.code),U(!0)}),window.addEventListener("keyup",(C)=>{if(p.delete(C.code),s==="play")U(!0)}),window.addEventListener("blur",()=>p.clear()),window.addEventListener("contextmenu",(C)=>{if(s==="play")C.preventDefault()}),document.addEventListener("touchmove",(C)=>{if(s==="play"&&!C.target.closest("#sheet, dialog"))C.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(C)=>C.preventDefault());let P=0,N=0;function U(C=!1){let O=performance.now();if(!C&&O-P<45){N||=window.setTimeout(()=>{N=0,U(!0)},45);return}P=O;let B=(...X)=>Number(X.some((J)=>p.has(J))),F=B("KeyD","ArrowRight")-B("KeyA","ArrowLeft"),ne=B("KeyS","ArrowDown")-B("KeyW","ArrowUp");y({t:"in",x:Math.round((F||c.x)*100)/100,y:Math.round((ne||c.y)*100)/100,a:c.a||!!B("Space"),b:c.b||!!B("KeyE")})}}class pr{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(e){this.tickMs=e}push(e,t,n){if(this.queue.push({n:e,s:t}),this.late.push(n-e*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(e,t){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,t(this.b.s,this.b.n)},i=e-this.base-this.delay,s=Math.max(0,e-this.before);if(this.before=e,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,a=this.b,o=(a.n+.15)*this.tickMs;if(this.head>o)this.head=o;return a.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(a.n-r.n)):1}}function Td(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function un(e,t,n){let i=(c,p)=>{let y=Math.imul(c,374761393)+Math.imul(p,668265263)+Math.imul(n|0,1274126177);return y=Math.imul(y^y>>>13,1274126177),((y^y>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),h=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,f=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(f-u)*h}function Ad(e){let t=Math.floor(e.x),n=Math.floor(e.y);return e.kind==="hut"?[[t-1,n-1],[t,n-1],[t-1,n],[t,n]]:e.kind==="camp"?[]:[[t,n]]}function Rd(e,t,n){let i=Td(n),s=new Uint8Array(e*e),r=new Uint8Array(e*e),a=[],o=e/2,l=(v,S)=>S*e+v,h=(v,S)=>v>=1&&S>=1&&v<e-1&&S<e-1,u=(v,S,d)=>{let b=Math.floor(S),R=Math.floor(d);if(!h(b,R)||r[l(b,R)]||s[l(b,R)])return;r[l(b,R)]=1,a.push({t:v,x:b,y:R})},f=[{kind:"camp",x:o,y:o}],c=i()*Math.PI*2;for(let v=0;v<t;v++){let S=c+(v+(i()-.5)*.35)/t*Math.PI*2,d=e*(.33+i()*.08);f.push({kind:"beacon",x:Math.floor(o+Math.cos(S)*d)+.5,y:Math.floor(o+Math.sin(S)*d)+.5})}let p=(v,S,d)=>{for(let b=0,R=0;b<S&&R<400;R++){let I=Math.floor(5+i()*(e-10)),P=Math.floor(5+i()*(e-10));if(f.some((N)=>Math.hypot(N.x-I,N.y-P)<d))continue;f.push(v==="hut"?{kind:v,x:I,y:P}:{kind:v,x:I+.5,y:P+.5}),b++}};p("hut",Math.round(e/26),13),p("chest",Math.round(e/9),8);let y=[];for(let v=0;v<t+1;v++){let S=c+(v+.5)/t*Math.PI*2+i()*.3,d=e*(.17+i()*.22),b=o+Math.cos(S)*d,R=o+Math.sin(S)*d,I=4+i()*3;y.push({x:b,y:R});for(let P=1;P<e-1;P++)for(let N=1;N<e-1;N++)if(Math.hypot(N-b,P-R)+(un(N/3,P/3,n+5)-.5)*3.5<I&&!f.some((U)=>Math.hypot(U.x-N-.5,U.y-P-.5)<4))s[l(N,P)]=1}for(let v of f)for(let[S,d]of Ad(v))r[l(S,d)]=1;let T=(v,S,d,b)=>{let R=i()*6;for(let I=0;I<b;I++)u(v,S+Math.cos(R+I*2.4)*Math.sqrt(I)*.8,d+Math.sin(R+I*2.4)*Math.sqrt(I)*.8)},x=(v,S)=>[o+Math.cos(S)*v,o+Math.sin(S)*v];T(hn.bush,...x(6,c+1),4),T(hn.mine,...x(7,c+3),2),T(hn.tree,...x(8,c+5),14),T(hn.clay,...x(8,c+4),2);let m=[];for(let v=0;v<e/5;v++){let S=4+i()*(e-8),d=4+i()*(e-8);if(Math.hypot(S-o,d-o)<10||[...m,...f].some((b)=>Math.hypot(b.x-S,b.y-d)<6))continue;m.push({x:S,y:d}),T(v%2?hn.bush:hn.mine,S,d,3+v%3)}for(let v of y){let S=i()*6.283;for(let d=0,b=2;d<12&&b;d++){let R=S+d*2.4;for(let I=2;I<12;I+=.5){let P=Math.floor(v.x+Math.cos(R)*I),N=Math.floor(v.y+Math.sin(R)*I);if(!h(P,N))break;if(s[l(P,N)])continue;let U=a.length;if(!f.some((C)=>Math.hypot(C.x-P-.5,C.y-N-.5)<4))T(hn.clay,P+.5,N+.5,3);if(a.length>U)b--;break}}}for(let v=1;v<e-1;v++)for(let S=1;S<e-1;S++){if(Math.hypot(S-o,v-o)<7.5||m.some((R)=>Math.hypot(S-R.x,v-R.y)<3.5))continue;if(f.some((R)=>Math.hypot(S+.5-R.x,v+.5-R.y)<(R.kind==="beacon"?5:2.6)))continue;let d=un(S/6.5,v/6.5,n)*.7+un(S/2.5,v/2.5,n+9)*.3,b=Math.min(S,v,e-1-S,e-1-v)<3?.14:0;if(d+b>.62?i()<.82:i()<.02)u(hn.tree,S,v)}let M=new Uint8Array(e*e),E=[l(Math.floor(o),Math.floor(o))];M[E[0]]=1;while(E.length){let v=E.pop(),S=v%e,d=v/e|0;for(let[b,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let I=S+b,P=d+R,N=l(I,P);if(!h(I,P)||M[N]||r[N])continue;M[N]=1,E.push(N)}}let w=(v)=>{for(let S=-2;S<=2;S++)for(let d=-2;d<=2;d++)if(M[l(Math.floor(v.x)+S,Math.floor(v.y)+d)])return!0;return!1};return f.every((v)=>v.kind!=="beacon"||w(v))?{size:e,seed:n,terrain:s,nodes:a,sites:f.filter((v)=>v.kind==="camp"||w(v))}:null}function gc(e,t,n){for(let i=0;i<50;i++){let s=Rd(e,t,n+i*7919>>>0);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var $c="188";var Zc=0,oo=1,Jc=2;var vi=1,Kc=2,ts=3,ns=0,$t=1,zt=2,yi=0,Mi=1,Ps=2,lo=3,co=4,jc=5;var is=100,Qc=101,eh=102,th=103,nh=104,ih=200,sh=201,rh=202,ah=203,oh=204,lh=205,ch=206,hh=207,uh=208,dh=209,fh=210,ph=211,mh=212,gh=213,xh=214,_h=0,vh=1,yh=2,ho=3,Mh=4,bh=5,Sh=6,wh=7,Eh=0,Th=1,Ah=2,En=0,uo=1,fo=2,po=3,Ls=4,mo=5,go=6,xo=7;var bi=301,ni=302,Ds=303,Ns=304,ss=1e3,Wr=1001,Rh=1002,en=1003,Vr=1004;var _o=1005;var At=1006,Ch=1007;var Tn=1008;var gn=1009,Ih=1010,Ph=1011,Us=1012,vo=1013,ii=1014,An=1015,rn=1016,yo=1017,Mo=1018,Si=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,qt=1023,wi=1026,kn=1027,Xr=1028,bo=1029,Ei=1030,So=1031;var wo=1033,qr=33776,Yr=33777,$r=33778,Zr=33779,Eo=35840,To=35841,Ao=35842,Ro=35843,Co=36196,Io=37492,Po=37496,Lo=37488,Do=37489,Jr=37490,No=37491,Uo=37808,Fo=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Ho=37814,Go=37815,Wo=37816,Vo=37817,Xo=37818,qo=37819,Yo=37820,$o=37821,Zo=36492,Jo=36494,Ko=36495,jo=36283,Qo=36284,Kr=36285,el=36286;var tl=0,Fh=1,Ti="",si="srgb",nl="srgb-linear",il="linear",pt="srgb";var Oh=512,Bh=513,zh=514,sl=515,kh=516,Hh=517,rl=518,al=519;var ol=35048;var ll="300 es",cl=2e3;function Cd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Id.Float16Array=Float16Array;function Pd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Is(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gh(){let e=Is("canvas");return e.style.display="block",e}var xc={},Qi=null;function hl(...e){let t="THREE."+e.shift();if(Qi)Qi("log",t,...e);else console.log(t,...e)}function Wh(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Fe(...e){e=Wh(e);let t="THREE."+e.shift();if(Qi)Qi("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Oe(...e){e=Wh(e);let t="THREE."+e.shift();if(Qi)Qi("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function wn(...e){let t=e.join(" ");if(t in xc)return;xc[t]=!0,Fe(...e)}function Vh(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Xh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Hn{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=1234567,Rs=Math.PI/180,es=180/Math.PI;function rs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ft[e&255]+Ft[e>>8&255]+Ft[e>>16&255]+Ft[e>>24&255]+"-"+Ft[t&255]+Ft[t>>8&255]+"-"+Ft[t>>16&15|64]+Ft[t>>24&255]+"-"+Ft[n&63|128]+Ft[n>>8&255]+"-"+Ft[n>>16&255]+Ft[n>>24&255]+Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function $e(e,t,n){return Math.max(t,Math.min(n,e))}function ul(e,t){return(e%t+t)%t}function Ld(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Dd(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Cs(e,t,n){return(1-n)*e+n*t}function Nd(e,t,n,i){return Cs(e,t,1-Math.exp(-n*i))}function Ud(e,t=1){return t-Math.abs(ul(e,t*2)-t)}function Fd(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Od(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Bd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function zd(e,t){return e+Math.random()*(t-e)}function kd(e){return e*(.5-Math.random())}function Hd(e){if(e!==void 0)_c=e;let t=_c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gd(e){return e*Rs}function Wd(e){return e*es}function Vd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Xd(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Fs(e){return Math.pow(2,Math.floor(Math.log2(e)))}function qd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),h=r((t+i)/2),u=a((t+i)/2),f=r((t-i)/2),c=a((t-i)/2),p=r((i-t)/2),y=a((i-t)/2);switch(s){case"XYX":e.set(o*u,l*f,l*c,o*h);break;case"YZY":e.set(l*c,o*u,l*f,o*h);break;case"ZXZ":e.set(l*f,l*c,o*u,o*h);break;case"XZX":e.set(o*u,l*y,l*p,o*h);break;case"YXY":e.set(l*p,o*u,l*y,o*h);break;case"ZYZ":e.set(l*y,l*p,o*u,o*h);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=dl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Yh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=dl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var fl={DEG2RAD:Rs,RAD2DEG:es,generateUUID:rs,clamp:$e,euclideanModulo:ul,mapLinear:Ld,inverseLerp:Dd,lerp:Cs,damp:Nd,pingpong:Ud,smoothstep:Fd,smootherstep:Od,randInt:Bd,randFloat:zd,randFloatSpread:kd,seededRandom:Hd,degToRad:Gd,radToDeg:Wd,isPowerOfTwo:Vd,ceilPowerOfTwo:Xd,floorPowerOfTwo:Fs,setQuaternionFromProperEuler:qd,normalize:Yh,denormalize:qh};class Ge{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[r+0],c=s[r+1],p=s[r+2],y=s[r+3];if(u!==y||o!==f||l!==c||h!==p){let T=o*f+l*c+h*p+u*y;if(T<0)f=-f,c=-c,p=-p,y=-y,T=-T;let x=1-a;if(T<.9995){let m=Math.acos(T),M=Math.sin(m);x=Math.sin(x*m)/M,a=Math.sin(a*m)/M,o=o*x+f*a,l=l*x+c*a,h=h*x+p*a,u=u*x+y*a}else{o=o*x+f*a,l=l*x+c*a,h=h*x+p*a,u=u*x+y*a;let m=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=m,l*=m,h*=m,u*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],u=s[r],f=s[r+1],c=s[r+2],p=s[r+3];return e[t]=a*p+h*u+o*c-l*f,e[t+1]=o*p+h*f+l*u-a*c,e[t+2]=l*p+h*c+a*f-o*u,e[t+3]=h*p-a*u-o*f-l*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),h=a(i/2),u=a(s/2),f=o(n/2),c=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=f*h*u+l*c*p,this._y=l*c*u-f*h*p,this._z=l*h*p+f*c*u,this._w=l*h*u-f*c*p;break;case"YXZ":this._x=f*h*u+l*c*p,this._y=l*c*u-f*h*p,this._z=l*h*p-f*c*u,this._w=l*h*u+f*c*p;break;case"ZXY":this._x=f*h*u-l*c*p,this._y=l*c*u+f*h*p,this._z=l*h*p+f*c*u,this._w=l*h*u-f*c*p;break;case"ZYX":this._x=f*h*u-l*c*p,this._y=l*c*u+f*h*p,this._z=l*h*p-f*c*u,this._w=l*h*u+f*c*p;break;case"YZX":this._x=f*h*u+l*c*p,this._y=l*c*u+f*h*p,this._z=l*h*p-f*c*u,this._w=l*h*u-f*c*p;break;case"XZY":this._x=f*h*u-l*c*p,this._y=l*c*u-f*h*p,this._z=l*h*p+f*c*u,this._w=l*h*u+f*c*p;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(h-o)*c,this._y=(s-l)*c,this._z=(r-i)*c}else if(n>a&&n>u){let c=2*Math.sqrt(1+n-a-u);this._w=(h-o)/c,this._x=.25*c,this._y=(i+r)/c,this._z=(s+l)/c}else if(a>u){let c=2*Math.sqrt(1+a-n-u);this._w=(s-l)/c,this._x=(i+r)/c,this._y=.25*c,this._z=(o+h)/c}else{let c=2*Math.sqrt(1+u-n-a);this._w=(r-i)/c,this._x=(s+l)/c,this._y=(o+h)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:h}=t;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*h,this.y=n+o*h+a*l-s*u,this.z=i+o*u+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ba=new V,vc=new Zt;class ke{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],u=n[7],f=n[2],c=n[5],p=n[8],y=i[0],T=i[3],x=i[6],m=i[1],M=i[4],E=i[7],w=i[2],v=i[5],S=i[8];return s[0]=r*y+a*m+o*w,s[3]=r*T+a*M+o*v,s[6]=r*x+a*E+o*S,s[1]=l*y+h*m+u*w,s[4]=l*T+h*M+u*v,s[7]=l*x+h*E+u*S,s[2]=f*y+c*m+p*w,s[5]=f*T+c*M+p*v,s[8]=f*x+c*E+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],u=h*r-a*l,f=a*o-h*s,c=l*s-r*o,p=t*u+n*f+i*c;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(i*l-h*n)*y,e[2]=(a*n-i*r)*y,e[3]=f*y,e[4]=(h*t-i*o)*y,e[5]=(i*s-a*t)*y,e[6]=c*y,e[7]=(n*o-l*t)*y,e[8]=(r*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(za.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(za.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var za=new ke,yc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var je=Yd();function zn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ji(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Bi;class pl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Bi===void 0)Bi=Is("canvas");Bi.width=e.width,Bi.height=e.height;let i=Bi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=zn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(zn(t[n]/255)*255);else t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var $d=0;class Os{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(ka(i[r].image));else s.push(ka(i[r]))}else s=ka(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function ka(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return pl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Fe("Texture: Unable to serialize Texture."),{}}var Zd=0,Ha=new V;class Bt extends Hn{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Bt.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=rs(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=300;Bt.DEFAULT_ANISOTROPY=1;class dt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,a=.1,o=e.elements,l=o[0],h=o[4],u=o[8],f=o[1],c=o[5],p=o[9],y=o[2],T=o[6],x=o[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-T)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+T)<.1&&Math.abs(l+c+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,E=(c+1)/2,w=(x+1)/2,v=(h+f)/4,S=(u+y)/4,d=(p+T)/4;if(M>E&&M>w)if(M<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(M),i=v/n,s=S/n;else if(E>w)if(E<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(E),n=v/i,s=d/i;else if(w<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(w),n=S/s,i=d/s;return this.set(n,i,s,t),this}let m=Math.sqrt((T-p)*(T-p)+(u-y)*(u-y)+(f-h)*(f-h));if(Math.abs(m)<.001)m=1;return this.x=(T-p)/m,this.y=(u-y)/m,this.z=(f-h)/m,this.w=Math.acos((l+c+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ml extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Bt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class as extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gl extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class at{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,h,u,f,c,p,y,T){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,h,u,f,c,p,y,T)}set(e,t,n,i,s,r,a,o,l,h,u,f,c,p,y,T){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=a,x[13]=o,x[2]=l,x[6]=h,x[10]=u,x[14]=f,x[3]=c,x[7]=p,x[11]=y,x[15]=T,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/zi.setFromMatrixColumn(e,0).length(),s=1/zi.setFromMatrixColumn(e,1).length(),r=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=r*h,c=r*u,p=a*h,y=a*u;t[0]=o*h,t[4]=-o*u,t[8]=l,t[1]=c+p*l,t[5]=f-y*l,t[9]=-a*o,t[2]=y-f*l,t[6]=p+c*l,t[10]=r*o}else if(e.order==="YXZ"){let f=o*h,c=o*u,p=l*h,y=l*u;t[0]=f+y*a,t[4]=p*a-c,t[8]=r*l,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=c*a-p,t[6]=y+f*a,t[10]=r*o}else if(e.order==="ZXY"){let f=o*h,c=o*u,p=l*h,y=l*u;t[0]=f-y*a,t[4]=-r*u,t[8]=p+c*a,t[1]=c+p*a,t[5]=r*h,t[9]=y-f*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let f=r*h,c=r*u,p=a*h,y=a*u;t[0]=o*h,t[4]=p*l-c,t[8]=f*l+y,t[1]=o*u,t[5]=y*l+f,t[9]=c*l-p,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let f=r*o,c=r*l,p=a*o,y=a*l;t[0]=o*h,t[4]=y-f*u,t[8]=p*u+c,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=c*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=r*o,c=r*l,p=a*o,y=a*l;t[0]=o*h,t[4]=-u,t[8]=l*h,t[1]=f*u+y,t[5]=r*h,t[9]=c*u-p,t[2]=p*u-c,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,Kd)}lookAt(e,t,n){let i=this.elements;if(jt.subVectors(e,t),jt.lengthSq()===0)jt.z=1;if(jt.normalize(),Kn.crossVectors(n,jt),Kn.lengthSq()===0){if(Math.abs(n.z)===1)jt.x+=1e-4;else jt.z+=1e-4;jt.normalize(),Kn.crossVectors(n,jt)}return Kn.normalize(),mr.crossVectors(jt,Kn),i[0]=Kn.x,i[4]=mr.x,i[8]=jt.x,i[1]=Kn.y,i[5]=mr.y,i[9]=jt.y,i[2]=Kn.z,i[6]=mr.z,i[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],u=n[5],f=n[9],c=n[13],p=n[2],y=n[6],T=n[10],x=n[14],m=n[3],M=n[7],E=n[11],w=n[15],v=i[0],S=i[4],d=i[8],b=i[12],R=i[1],I=i[5],P=i[9],N=i[13],U=i[2],C=i[6],O=i[10],B=i[14],F=i[3],ne=i[7],X=i[11],J=i[15];return s[0]=r*v+a*R+o*U+l*F,s[4]=r*S+a*I+o*C+l*ne,s[8]=r*d+a*P+o*O+l*X,s[12]=r*b+a*N+o*B+l*J,s[1]=h*v+u*R+f*U+c*F,s[5]=h*S+u*I+f*C+c*ne,s[9]=h*d+u*P+f*O+c*X,s[13]=h*b+u*N+f*B+c*J,s[2]=p*v+y*R+T*U+x*F,s[6]=p*S+y*I+T*C+x*ne,s[10]=p*d+y*P+T*O+x*X,s[14]=p*b+y*N+T*B+x*J,s[3]=m*v+M*R+E*U+w*F,s[7]=m*S+M*I+E*C+w*ne,s[11]=m*d+M*P+E*O+w*X,s[15]=m*b+M*N+E*B+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],h=e[2],u=e[6],f=e[10],c=e[14],p=e[3],y=e[7],T=e[11],x=e[15],m=o*c-l*f,M=a*c-l*u,E=a*f-o*u,w=r*c-l*h,v=r*f-o*h,S=r*u-a*h;return t*(y*m-T*M+x*E)-n*(p*m-T*w+x*v)+i*(p*M-y*w+x*S)-s*(p*E-y*v+T*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],h=e[10];return t*(r*h-a*l)-n*(s*h-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],h=e[8],u=e[9],f=e[10],c=e[11],p=e[12],y=e[13],T=e[14],x=e[15],m=t*a-n*r,M=t*o-i*r,E=t*l-s*r,w=n*o-i*a,v=n*l-s*a,S=i*l-s*o,d=h*y-u*p,b=h*T-f*p,R=h*x-c*p,I=u*T-f*y,P=u*x-c*y,N=f*x-c*T,U=m*N-M*P+E*I+w*R-v*b+S*d;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/U;return e[0]=(a*N-o*P+l*I)*C,e[1]=(i*P-n*N-s*I)*C,e[2]=(y*S-T*v+x*w)*C,e[3]=(f*v-u*S-c*w)*C,e[4]=(o*R-r*N-l*b)*C,e[5]=(t*N-i*R+s*b)*C,e[6]=(T*E-p*S-x*M)*C,e[7]=(h*S-f*E+c*M)*C,e[8]=(r*P-a*R+l*d)*C,e[9]=(n*R-t*P-s*d)*C,e[10]=(p*v-y*E+x*m)*C,e[11]=(u*E-h*v-c*m)*C,e[12]=(a*b-r*I-o*d)*C,e[13]=(t*I-n*b+i*d)*C,e[14]=(y*M-p*w-T*m)*C,e[15]=(h*w-u*M+f*m)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,h=r+r,u=a+a,f=s*l,c=s*h,p=s*u,y=r*h,T=r*u,x=a*u,m=o*l,M=o*h,E=o*u,{x:w,y:v,z:S}=n;return i[0]=(1-(y+x))*w,i[1]=(c+E)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(c-E)*v,i[5]=(1-(f+x))*v,i[6]=(T+m)*v,i[7]=0,i[8]=(p+M)*S,i[9]=(T-m)*S,i[10]=(1-(f+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=zi.set(i[0],i[1],i[2]).length(),a=zi.set(i[4],i[5],i[6]).length(),o=zi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;dn.copy(this);let l=1/r,h=1/a,u=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),c=(n+i)/(n-i),p,y;if(o)p=s/(r-s),y=r*s/(r-s);else if(a===2e3)p=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),y=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2e3,o=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),c=-(n+i)/(n-i),p,y;if(o)p=1/(r-s),y=r/(r-s);else if(a===2e3)p=-2/(r-s),y=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),y=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var zi=new V,dn=new at,Jd=new V(0,0,0),Kd=new V(1,1,1),Kn=new V,mr=new V,jt=new V,bc=new at,Sc=new Zt;class Vt{constructor(e=0,t=0,n=0,i=Vt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],u=i[2],f=i[6],c=i[10];switch(t){case"XYZ":if(this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-h,c),this._z=Math.atan2(-r,s);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999)this._y=Math.atan2(a,c),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999)this._y=Math.atan2(-u,c),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999)this._x=Math.atan2(f,c),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,c);break;case"XZY":if(this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,c),this._y=0;break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vt.DEFAULT_ORDER="XYZ";class jr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var jd=0,wc=new V,ki=new Zt,Ln=new at,gr=new V,bs=new V,Qd=new V,ef=new Zt,Ec=new V(1,0,0),Tc=new V(0,1,0),Ac=new V(0,0,1),Rc={type:"added"},tf={type:"removed"},Hi={type:"childadded",child:null},Ga={type:"childremoved",child:null},Wa=!0,Va=!0;class Xt extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();let e=new V,t=new Vt,n=new Zt,i=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new ke}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Wa,this.matrixWorldAutoUpdate=Va,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)gr.copy(e);else gr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ln.lookAt(bs,gr,this.up);else Ln.lookAt(gr,bs,this.up);if(this.quaternion.setFromRotationMatrix(Ln),i)Ln.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Ln),this.quaternion.premultiply(ki.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Oe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null;else Oe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(tf),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld);return e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),h=r(e.images),u=r(e.shapes),f=r(e.skeletons),c=r(e.animations),p=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(u.length>0)n.shapes=u;if(f.length>0)n.skeletons=f;if(c.length>0)n.animations=c;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Va}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Va=e}}Xt.DEFAULT_UP=new V(0,1,0);class ti extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}var nf={type:"move"};class Bs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let T=t.getJointPose(y,n),x=this._getHandJoint(l,y);if(T!==null)x.matrix.fromArray(T.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=T.radius;x.visible=T!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),c=.02,p=.005;if(l.inputState.pinching&&f>c+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=c-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(nf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var $h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},fi={h:0,s:0,l:0};function Xa(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=ul(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Xa(r,s,e+.3333333333333333),this.g=Xa(r,s,e),this.b=Xa(r,s,e-.3333333333333333)}return je.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Fe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=$h[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Fe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return je.workingToColorSpace(Ot.copy(this),e),Math.round($e(Ot.r*255,0,255))*65536+Math.round($e(Ot.g*255,0,255))*256+Math.round($e(Ot.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Ot.copy(this),t);let{r:n,g:i,b:s}=Ot,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e="srgb"){je.workingToColorSpace(Ot.copy(this),e);let{r:t,g:n,b:i}=Ot;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(fn),e.getHSL(fi),fn.s===0)fn.h=fi.h;if(fi.s===0)fi.h=fn.h;let n=Cs(fn.h,fi.h,t),i=Cs(fn.s,fi.s,t),s=Cs(fn.l,fi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ot=new Ie;Ie.NAMES=$h;class Qr extends Xt{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var pn=new V,Dn=new V,qa=new V,Nn=new V,Gi=new V,Wi=new V,Cc=new V,Ya=new V,$a=new V,Za=new V,Ja=new dt,Ka=new dt,ja=new dt;class On{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){pn.subVectors(i,t),Dn.subVectors(n,t),qa.subVectors(e,t);let r=pn.dot(pn),a=pn.dot(Dn),o=pn.dot(qa),l=Dn.dot(Dn),h=Dn.dot(qa),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,c=(l*o-a*h)*f,p=(r*h-a*o)*f;return s.set(1-c-p,p,c)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Nn)===null)return!1;return Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Nn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Nn.x),o.addScaledVector(r,Nn.y),o.addScaledVector(a,Nn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Ja.setScalar(0),Ka.setScalar(0),ja.setScalar(0),Ja.fromBufferAttribute(e,t),Ka.fromBufferAttribute(e,n),ja.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ja,s.x),r.addScaledVector(Ka,s.y),r.addScaledVector(ja,s.z),r}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),Dn.subVectors(e,t),pn.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),pn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return On.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Gi.subVectors(i,n),Wi.subVectors(s,n),Ya.subVectors(e,n);let o=Gi.dot(Ya),l=Wi.dot(Ya);if(o<=0&&l<=0)return t.copy(n);$a.subVectors(e,i);let h=Gi.dot($a),u=Wi.dot($a);if(h>=0&&u<=h)return t.copy(i);let f=o*u-h*l;if(f<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),t.copy(n).addScaledVector(Gi,r);Za.subVectors(e,s);let c=Gi.dot(Za),p=Wi.dot(Za);if(p>=0&&c<=p)return t.copy(s);let y=c*l-o*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Wi,a);let T=h*p-c*u;if(T<=0&&u-h>=0&&c-p>=0)return Cc.subVectors(s,i),a=(u-h)/(u-h+(c-p)),t.copy(i).addScaledVector(Cc,a);let x=1/(T+y+f);return r=y*x,a=f*x,t.copy(n).addScaledVector(Gi,r).addScaledVector(Wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gn{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,mn);else mn.fromBufferAttribute(s,r);mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();xr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();xr.copy(n.boundingBox)}xr.applyMatrix4(e.matrixWorld),this.union(xr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ss),_r.subVectors(this.max,Ss),Vi.subVectors(e.a,Ss),Xi.subVectors(e.b,Ss),qi.subVectors(e.c,Ss),!Qa(sf,Vi,Xi,qi,_r))return!1;jn.subVectors(Xi,Vi),Qn.subVectors(qi,Xi),pi.subVectors(Vi,qi);let t=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-pi.z,pi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,pi.z,0,-pi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-pi.y,pi.x,0];if(!Qa(t,Vi,Xi,qi,_r))return!1;return vr.crossVectors(jn,Qn),t=[vr.x,vr.y,vr.z],Qa(t,Vi,Xi,qi,_r)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Un=[new V,new V,new V,new V,new V,new V,new V,new V],mn=new V,xr=new Gn,Vi=new V,Xi=new V,qi=new V,jn=new V,Qn=new V,pi=new V,Ss=new V,_r=new V,vr=new V,mi=new V,sf=[1,0,0,0,1,0,0,0,1];function Qa(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){mi.fromArray(e,r);let o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=t.dot(mi),h=n.dot(mi),u=i.dot(mi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Et=new V,yr=new Ge,rf=0;class yt extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?dl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.array)}}class ea extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ta extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class et extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var af=new Gn,ws=new V,eo=new V;class Rn{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else af.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ws,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(eo)),this.expandByPoint(ws.copy(e.center).sub(eo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var of=0,nn=new at,to=new Xt,Yi=new V,Qt=new Gn,Es=new Gn,Mn=new V,Mr=new V,br=new V;class vt extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Cd(e)?ta:ea)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return to.lookAt(e),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Qt.setFromBufferAttribute(s),this.morphTargetsRelative)Mr.addVectors(this.boundingBox.min,Qt.min),br.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Mr),this.boundingBox.expandByPoint(br);else this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Rn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Es.setFromBufferAttribute(a),this.morphTargetsRelative)Mr.addVectors(Qt.min,Es.min),br.addVectors(Qt.max,Es.max),Qt.expandByPoint(Mr),Qt.expandByPoint(br);else Qt.expandByPoint(Es.min),Qt.expandByPoint(Es.max)}Qt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Mn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(Mn.fromBufferAttribute(a,l),o)Yi.fromBufferAttribute(e,l),Mn.add(Yi);i=Math.max(i,n.distanceToSquared(Mn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new V,o[b]=new V;let h=new V,u=new V,f=new V,c=new Ge,p=new Ge,y=new Ge,T=new V,x=new V;function m(b,R,I){l[b]=l[R]=l[I]=1,h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),c.fromBufferAttribute(s,b),p.fromBufferAttribute(s,R),y.fromBufferAttribute(s,I),u.sub(h),f.sub(h),p.sub(c),y.sub(c);let P=1/(p.x*y.y-y.x*p.y);if(!isFinite(P))return;T.copy(u).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(P),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(P),a[b].add(T),a[R].add(T),a[I].add(T),o[b].add(x),o[R].add(x),o[I].add(x)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let b=0,R=M.length;b<R;++b){let I=M[b],{start:P,count:N}=I;for(let U=P,C=Math.min(e.count,P+N);U<C;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new V,w=new V,v=new V,S=new V;function d(b){v.fromBufferAttribute(i,b),S.copy(v);let R=a[b];if(E.copy(R),E.sub(v.multiplyScalar(v.dot(R))).normalize(),E.lengthSq()===0){if(Math.abs(S.x)<.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(S,E).normalize()}w.crossVectors(S,R);let P=w.dot(o[b])<0?-1:1;r.setXYZW(b,E.x,E.y,E.z,P)}for(let b=0,R=n.count;b<R;++b)if(l[b])d(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,c=n.count;f<c;f++)n.setXYZ(f,0,0,0);let i=new V,s=new V,r=new V,a=new V,o=new V,l=new V,h=new V,u=new V;if(e)for(let f=0,c=e.count;f<c;f+=3){let p=e.getX(f+0),y=e.getX(f+1),T=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,T),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,T),a.add(h),o.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z)}else for(let f=0,c=t.count;f<c;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:h,normalized:u}=a,f=new l.constructor(o.length*h),c=0,p=0;for(let y=0,T=o.length;y<T;y++){if(a.isInterleavedBufferAttribute)c=o[y]*a.data.stride+a.offset;else c=o[y]*h;for(let x=0;x<h;x++)f[p++]=l[c++]}return new yt(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new vt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],c=e(f,n);o.push(c)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let u=0,f=l.length;u<f;u++){let c=l[u];h.push(c.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,c=u.length;f<c;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var no=new V,lf=new V,cf=new ke;class Sn{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=no.subVectors(n,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(no),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cf.getNormalMatrix(e),i=this.coplanarPoint(no).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var hf=0;class Wn extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ie().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Sn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ge().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Fn=new V,io=new V,Sr=new V,wr=new V;class na{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){io.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(io);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Sr),a=wr.dot(this.direction),o=-wr.dot(Sr),l=wr.lengthSq(),h=Math.abs(1-r*r),u,f,c,p;if(h>0)if(u=r*o-a,f=r*a-o,p=s*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,c=u*(u+r*f+2*a)+f*(r*u+f+2*o)+l}else f=s,u=Math.max(0,-(r*f+a)),c=-u*u+f*(f+2*o)+l;else f=-s,u=Math.max(0,-(r*f+a)),c=-u*u+f*(f+2*o)+l;else if(f<=-p)u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-o),s),c=-u*u+f*(f+2*o)+l;else if(f<=p)u=0,f=Math.min(Math.max(-s,-o),s),c=f*(f+2*o)+l;else u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-o),s),c=-u*u+f*(f+2*o)+l;else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),c=-u*u+f*(f+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(io).addScaledVector(Sr,f);return c}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;if(l>=0)n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l;else n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l;if(h>=0)s=(e.min.y-f.y)*h,r=(e.max.y-f.y)*h;else s=(e.max.y-f.y)*h,r=(e.min.y-f.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-f.z)*u,o=(e.max.z-f.z)*u;else a=(e.max.z-f.z)*u,o=(e.min.z-f.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:h}=a,u=e.x-r.x,f=e.y-r.y,c=e.z-r.z,p=t.x-r.x,y=t.y-r.y,T=t.z-r.z,x=n.x-r.x,m=n.y-r.y,M=n.z-r.z,E=Math.abs(o),w=Math.abs(l),v=Math.abs(h),S,d,b,R,I,P,N,U,C,O,B,F;if(E>=w&&E>=v)if(b=o,P=u,C=p,F=x,o>=0)S=l,d=h,R=f,I=c,N=y,U=T,O=m,B=M;else S=h,d=l,R=c,I=f,N=T,U=y,O=M,B=m;else if(w>=v)if(b=l,P=f,C=y,F=m,l>=0)S=h,d=o,R=c,I=u,N=T,U=p,O=M,B=x;else S=o,d=h,R=u,I=c,N=p,U=T,O=x,B=M;else if(b=h,P=c,C=T,F=M,h>=0)S=o,d=l,R=u,I=f,N=p,U=y,O=x,B=m;else S=l,d=o,R=f,I=u,N=y,U=p,O=m,B=x;if(b===0)return null;let ne=S/b,X=d/b,J=1/b,fe=R-ne*P,le=I-X*P,ie=N-ne*C,ce=U-X*C,xe=O-ne*F,be=B-X*F,Ae=xe*ce-be*ie,Ee=fe*be-le*xe,qe=ie*le-ce*fe;if(i){if(Ae<0||Ee<0||qe<0)return null}else if((Ae<0||Ee<0||qe<0)&&(Ae>0||Ee>0||qe>0))return null;let We=Ae+Ee+qe;if(We===0)return null;let He=J*(Ae*P+Ee*C+qe*F);if(We>0?He<0:He>0)return null;return this.at(He/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zs extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Ic=new at,gi=new na,Er=new Rn,Pc=new V,Tr=new V,Ar=new V,Rr=new V,Lc=new V,Dc=new V,Nc=new V,Cr=new Ge,Ir=new Ge,Pr=new Ge,so=new dt,Lr=new dt,Uc=new V,Dr=new V;class Yt extends Xt{constructor(e=new vt,t=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lr.setScalar(0);for(let l=0,h=r.length;l<h;l++){let u=o[l];if(u===0)continue;if(so.fromBufferAttribute(r[l],t),a)Lr.addScaledVector(so,u);else Lr.addScaledVector(so.sub(n),u)}n.add(Lr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Er.copy(n.boundingSphere),Er.applyMatrix4(s),gi.copy(e.ray).recast(e.near),Er.containsPoint(gi.origin)===!1){if(gi.intersectSphere(Er,Pc)===null)return;if(gi.origin.distanceToSquared(Pc)>(e.far-e.near)**2)return}if(Ic.copy(s).invert(),gi.copy(e.ray).applyMatrix4(Ic),n.boundingBox!==null){if(gi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,gi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,{groups:f,drawRange:c}=s;if(a!==null)if(Array.isArray(r))for(let p=0,y=f.length;p<y;p++){let T=f[p],x=r[T.materialIndex],m=Math.max(T.start,c.start),M=Math.min(a.count,Math.min(T.start+T.count,c.start+c.count));for(let E=m,w=M;E<w;E+=3){let v=a.getX(E),S=a.getX(E+1),d=a.getX(E+2);if(i=Nr(this,x,e,n,l,h,u,v,S,d),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=T.materialIndex,t.push(i)}}else{let p=Math.max(0,c.start),y=Math.min(a.count,c.start+c.count);for(let T=p,x=y;T<x;T+=3){let m=a.getX(T),M=a.getX(T+1),E=a.getX(T+2);if(i=Nr(this,r,e,n,l,h,u,m,M,E),i)i.faceIndex=Math.floor(T/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,y=f.length;p<y;p++){let T=f[p],x=r[T.materialIndex],m=Math.max(T.start,c.start),M=Math.min(o.count,Math.min(T.start+T.count,c.start+c.count));for(let E=m,w=M;E<w;E+=3){let v=E,S=E+1,d=E+2;if(i=Nr(this,x,e,n,l,h,u,v,S,d),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=T.materialIndex,t.push(i)}}else{let p=Math.max(0,c.start),y=Math.min(o.count,c.start+c.count);for(let T=p,x=y;T<x;T+=3){let m=T,M=T+1,E=T+2;if(i=Nr(this,r,e,n,l,h,u,m,M,E),i)i.faceIndex=Math.floor(T/3),t.push(i)}}}}function uf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Dr.copy(o),Dr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(Dr);if(h<n.near||h>n.far)return null;return{distance:h,point:Dr.clone(),object:e}}function Nr(e,t,n,i,s,r,a,o,l,h){e.getVertexAttribute("position",o,Tr),e.getVertexAttribute("position",l,Ar),e.getVertexAttribute("position",h,Rr);let u=uf(e,t,n,i,Tr,Ar,Rr,Uc);if(u){let f=new V;if(On.getBarycoord(Uc,Tr,Ar,Rr,f),s)e.getVertexAttribute("uv",o,Cr),e.getVertexAttribute("uv",l,Ir),e.getVertexAttribute("uv",h,Pr),u.uv=new Ge().addScaledVector(Cr,f.x).addScaledVector(Ir,f.y).addScaledVector(Pr,f.z);if(r)e.getVertexAttribute("uv1",o,Cr),e.getVertexAttribute("uv1",l,Ir),e.getVertexAttribute("uv1",h,Pr),u.uv1=new Ge().addScaledVector(Cr,f.x).addScaledVector(Ir,f.y).addScaledVector(Pr,f.z);if(a){if(e.getVertexAttribute("normal",o,Lc),e.getVertexAttribute("normal",l,Dc),e.getVertexAttribute("normal",h,Nc),u.normal=new V().addScaledVector(Lc,f.x).addScaledVector(Dc,f.y).addScaledVector(Nc,f.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let c={a:o,b:l,c:h,normal:new V,materialIndex:0};On.getNormal(Tr,Ar,Rr,c.normal),u.face=c,u.barycoord=f}return u}class xn extends Bt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,h=1003,u,f){super(null,r,a,o,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sn extends yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var $i=new at,Fc=new at,Ur=[],Oc=new Gn,df=new at,Ts=new Yt,As=new Rn;class os extends Yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,df)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Gn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Oc.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(Oc)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Rn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),As.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(As.copy(this.boundingSphere),As.applyMatrix4(n),e.ray.intersectsSphere(As)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,$i),Fc.multiplyMatrices(n,$i),Ts.matrixWorld=Fc,Ts.raycast(e,Ur);for(let r=0,a=Ur.length;r<a;r++){let o=Ur[r];o.instanceId=s,o.object=this,t.push(o)}Ur.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new xn(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var xi=new Rn,ff=new Ge(.5,.5),Fr=new V;class _i{constructor(e=new Sn,t=new Sn,n=new Sn,i=new Sn,s=new Sn,r=new Sn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],u=s[5],f=s[6],c=s[7],p=s[8],y=s[9],T=s[10],x=s[11],m=s[12],M=s[13],E=s[14],w=s[15];if(i[0].setComponents(l-r,c-h,x-p,w-m).normalize(),i[1].setComponents(l+r,c+h,x+p,w+m).normalize(),i[2].setComponents(l+a,c+u,x+y,w+M).normalize(),i[3].setComponents(l-a,c-u,x-y,w-M).normalize(),n)i[4].setComponents(o,f,T,E).normalize(),i[5].setComponents(l-o,c-f,x-T,w-E).normalize();else if(i[4].setComponents(l-o,c-f,x-T,w-E).normalize(),t===2e3)i[5].setComponents(l+o,c+f,x+T,w+E).normalize();else if(t===2001)i[5].setComponents(o,f,T,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=ff.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fr.x=i.normal.x>0?e.max.x:e.min.x,Fr.y=i.normal.y>0?e.max.y:e.min.y,Fr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Bc=new at;class ia{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Bc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new _i;n[i].setFromProjectionMatrix(Bc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new _i;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ia().copy(this)}}class xl extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var zc=new at,ao=new na,Or=new Rn,Br=new V;class ks extends Xt{constructor(e=new vt,t=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=s,e.ray.intersectsSphere(Or)===!1)return;zc.copy(i).invert(),ao.copy(e.ray).applyMatrix4(zc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,r.start),c=Math.min(l.count,r.start+r.count);for(let p=f,y=c;p<y;p++){let T=l.getX(p);Br.fromBufferAttribute(u,T),kc(Br,T,o,i,e,t,this)}}else{let f=Math.max(0,r.start),c=Math.min(u.count,r.start+r.count);for(let p=f,y=c;p<y;p++)Br.fromBufferAttribute(u,p),kc(Br,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function kc(e,t,n,i,s,r,a){let o=ao.distanceSqToPoint(e);if(o<n){let l=new V;ao.closestPointToPoint(e,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class sa extends Bt{constructor(e=[],t=301,n,i,s,r,a,o,l,h){super(e,t,n,i,s,r,a,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ri extends Bt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,h=1026,u=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,r,a,o,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ra extends ri{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,r,a,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class aa extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ai extends vt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],u=[],f=0,c=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function p(y,T,x,m,M,E,w,v,S,d,b){let R=E/S,I=w/d,P=E/2,N=w/2,U=v/2,C=S+1,O=d+1,B=0,F=0,ne=new V;for(let X=0;X<O;X++){let J=X*I-N;for(let fe=0;fe<C;fe++){let le=fe*R-P;ne[y]=le*m,ne[T]=J*M,ne[x]=U,l.push(ne.x,ne.y,ne.z),ne[y]=0,ne[T]=0,ne[x]=v>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(fe/S),u.push(1-X/d),B+=1}}for(let X=0;X<d;X++)for(let J=0;J<S;J++){let fe=f+J+C*X,le=f+J+C*(X+1),ie=f+(J+1)+C*(X+1),ce=f+(J+1)+C*X;o.push(fe,le,ce),o.push(le,ie,ce),F+=6}a.addGroup(c,F,b),c+=F,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ls extends vt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new V,h=new Ge;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let c=n+u/t*i;l.x=e*Math.cos(c),l.y=e*Math.sin(c),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/e+1)/2,h.y=(r[f+1]/e+1)/2,o.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ai extends vt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],c=[],p=0,y=[],T=n/2,x=0;if(m(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(c,2));function m(){let E=new V,w=new V,v=0,S=(t-e)/n;for(let d=0;d<=s;d++){let b=[],R=d/s,I=R*(t-e)+e;for(let P=0;P<=i;P++){let N=P/i,U=N*o+a,C=Math.sin(U),O=Math.cos(U);w.x=I*C,w.y=-R*n+T,w.z=I*O,u.push(w.x,w.y,w.z),E.set(C,S,O).normalize(),f.push(E.x,E.y,E.z),c.push(N,1-R),b.push(p++)}y.push(b)}for(let d=0;d<i;d++)for(let b=0;b<s;b++){let R=y[b][d],I=y[b+1][d],P=y[b+1][d+1],N=y[b][d+1];if(e>0||b!==0)h.push(R,I,N),v+=3;if(t>0||b!==s-1)h.push(I,P,N),v+=3}l.addGroup(x,v,0),x+=v}function M(E){let w=p,v=new Ge,S=new V,d=0,b=E===!0?e:t,R=E===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,T*R,0),f.push(0,R,0),c.push(.5,.5),p++;let I=p;for(let P=0;P<=i;P++){let U=P/i*o+a,C=Math.cos(U),O=Math.sin(U);S.x=b*O,S.y=T*R,S.z=b*C,u.push(S.x,S.y,S.z),f.push(0,R,0),v.x=C*.5+.5,v.y=O*.5*R+.5,c.push(v.x,v.y),p++}for(let P=0;P<i;P++){let N=w+P,U=I+P;if(E===!0)h.push(U,U+1,N);else h.push(U+1,U,N);d+=3}l.addGroup(x,d,E===!0?1:2),x+=d}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oi extends Ai{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new oi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oa extends vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),h(),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(s.slice(),3)),this.setAttribute("uv",new et(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(m){let M=new V,E=new V,w=new V;for(let v=0;v<t.length;v+=3)c(t[v+0],M),c(t[v+1],E),c(t[v+2],w),o(M,E,w,m)}function o(m,M,E,w){let v=w+1,S=[];for(let d=0;d<=v;d++){S[d]=[];let b=m.clone().lerp(E,d/v),R=M.clone().lerp(E,d/v),I=v-d;for(let P=0;P<=I;P++)if(P===0&&d===v)S[d][P]=b;else S[d][P]=b.clone().lerp(R,P/I)}for(let d=0;d<v;d++)for(let b=0;b<2*(v-d)-1;b++){let R=Math.floor(b/2);if(b%2===0)f(S[d][R+1]),f(S[d+1][R]),f(S[d][R]);else f(S[d][R+1]),f(S[d+1][R+1]),f(S[d+1][R])}}function l(m){let M=new V;for(let E=0;E<s.length;E+=3)M.x=s[E+0],M.y=s[E+1],M.z=s[E+2],M.normalize().multiplyScalar(m),s[E+0]=M.x,s[E+1]=M.y,s[E+2]=M.z}function h(){let m=new V;for(let M=0;M<s.length;M+=3){m.x=s[M+0],m.y=s[M+1],m.z=s[M+2];let E=T(m)/2/Math.PI+.5,w=x(m)/Math.PI+.5;r.push(E,1-w)}p(),u()}function u(){for(let m=0;m<r.length;m+=6){let M=r[m+0],E=r[m+2],w=r[m+4],v=Math.max(M,E,w),S=Math.min(M,E,w);if(v>.9&&S<.1){if(M<.2)r[m+0]+=1;if(E<.2)r[m+2]+=1;if(w<.2)r[m+4]+=1}}}function f(m){s.push(m.x,m.y,m.z)}function c(m,M){let E=m*3;M.x=e[E+0],M.y=e[E+1],M.z=e[E+2]}function p(){let m=new V,M=new V,E=new V,w=new V,v=new Ge,S=new Ge,d=new Ge;for(let b=0,R=0;b<s.length;b+=9,R+=6){m.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),E.set(s[b+6],s[b+7],s[b+8]),v.set(r[R+0],r[R+1]),S.set(r[R+2],r[R+3]),d.set(r[R+4],r[R+5]),w.copy(m).add(M).add(E).divideScalar(3);let I=T(w);y(v,R+0,m,I),y(S,R+2,M,I),y(d,R+4,E,I)}}function y(m,M,E,w){if(w<0&&m.x===1)r[M]=m.x-1;if(E.x===0&&E.z===0)r[M]=w/2/Math.PI+.5}function T(m){return Math.atan2(m.z,-m.x)}function x(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.vertices,e.indices,e.radius,e.detail)}}class Hs extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hs(e.radius,e.detail)}}class Gs extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,u=e/a,f=t/o,c=[],p=[],y=[],T=[];for(let x=0;x<h;x++){let m=x*f-r;for(let M=0;M<l;M++){let E=M*u-s;p.push(E,-m,0),y.push(0,0,1),T.push(M/a),T.push(1-x/o)}}for(let x=0;x<o;x++)for(let m=0;m<a;m++){let M=m+l*x,E=m+l*(x+1),w=m+1+l*(x+1),v=m+1+l*x;c.push(M,E,v),c.push(E,w,v)}this.setIndex(c),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(T,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.width,e.height,e.widthSegments,e.heightSegments)}}class cs extends vt{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],h=[],u=e,f=(t-e)/i,c=new V,p=new Ge;for(let y=0;y<=i;y++){for(let T=0;T<=n;T++){let x=s+T/n*r;c.x=u*Math.cos(x),c.y=u*Math.sin(x),o.push(c.x,c.y,c.z),l.push(0,0,1),p.x=(c.x/t+1)/2,p.y=(c.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let y=0;y<i;y++){let T=y*(n+1);for(let x=0;x<n;x++){let m=x+T,M=m,E=m+n+1,w=m+n+2,v=m+1;a.push(M,E,v),a.push(E,w,v)}}this.setIndex(a),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ri extends vt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,h=[],u=new V,f=new V,c=[],p=[],y=[],T=[];for(let x=0;x<=n;x++){let m=[],M=x/n,E=r+M*a,w=e*Math.cos(E),v=Math.sqrt(e*e-w*w),S=0;if(x===0&&r===0)S=.5/t;else if(x===n&&o===Math.PI)S=-.5/t;for(let d=0;d<=t;d++){let b=d/t,R=i+b*s;u.x=-v*Math.cos(R),u.y=w,u.z=v*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),T.push(b+S,1-M),m.push(l++)}h.push(m)}for(let x=0;x<n;x++)for(let m=0;m<t;m++){let M=h[x][m+1],E=h[x][m],w=h[x+1][m],v=h[x+1][m+1];if(x!==0||r>0)c.push(M,E,v);if(x!==n-1||o<Math.PI)c.push(E,w,v)}this.setIndex(c),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(T,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ci(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Hc(s))if(s.isRenderTargetTexture)Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function kt(e){let t={};for(let n=0;n<e.length;n++){let i=Ci(e[n]);for(let s in i)t[s]=i[s]}return t}function Hc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _l(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return je.workingColorSpace}var Zh={clone:Ci,merge:kt},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dt extends Wn{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(i.value);break;case"m4":this.uniforms[n].value=new at().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class vl extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ws extends Wn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class la extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hs extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yl extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Zi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function zr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ii{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ml extends Ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,c=this._weightNext,p=(n-t)/(i-t),y=p*p,T=y*p,x=-f*T+2*f*y-f*p,m=(1+f)*T+(-1.5-2*f)*y+(-.5+f)*p+1,M=(-1-c)*T+(1.5+c)*y+.5*p,E=c*T-c*y;for(let w=0;w!==a;++w)s[w]=x*r[h+w]+m*r[l+w]+M*r[o+w]+E*r[u+w];return s}}class bl extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=r[l+f]*u+r[o+f]*h;return s}}class Sl extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class wl extends Ii{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),y=1-p;for(let T=0;T!==a;++T)s[T]=r[l+T]*y+r[o+T]*p;return s}let f=a*2,c=e-1;for(let p=0;p!==a;++p){let y=r[l+p],T=r[o+p],x=c*f+p*2,m=u[x],M=u[x+1],E=e*f+p*2,w=h[E],v=h[E+1],S=_f(n,t,m,w,i);s[p]=Jh(S,y,M,v,T)}return s}}function Jh(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function xf(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function _f(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Jh(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=xf(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class on{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(zr(e.settings))n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(zr(this.settings))Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(zr(this.settings))Wc(this.settings.inTangents,e),Wc(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Oe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Oe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Oe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Oe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Pd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(!i){let u=a*n,f=u-n,c=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[c+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,f=r*n;for(let c=0;c!==n;++c)t[f+c]=t[u+c]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,zr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Gc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Wc(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=2301;class Pi extends on{constructor(e,t,n){super(e,t,n)}}Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=2300;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;class El extends on{constructor(e,t,n,i){super(e,t,n,i)}}El.prototype.ValueTypeName="color";class Tl extends on{constructor(e,t,n,i){super(e,t,n,i)}}Tl.prototype.ValueTypeName="number";class Al extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Zt.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ca extends on{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}}ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;class Li extends on{constructor(e,t,n){super(e,t,n)}}Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=2300;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;class Rl extends on{constructor(e,t,n,i){super(e,t,n,i)}}Rl.prototype.ValueTypeName="vector";class Cl{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(h=h.normalize("NFC"),o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let c=l[u],p=l[u+1];if(c.global)c.lastIndex=0;if(c.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Kh=new Cl;class Il{constructor(e){if(this.manager=e!==void 0?e:Kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Il.DEFAULT_MATERIAL_NAME="__DEFAULT";class Vs extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ha extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var ro=new at,Vc=new V,Xc=new V;class ua{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ro,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else t.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);t.multiply(ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var kr=new V,Hr=new Zt,bn=new V;class da extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(kr,Hr,bn),bn.x===1&&bn.y===1&&bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(kr,Hr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(kr,Hr,bn),bn.x===1&&bn.y===1&&bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(kr,Hr,bn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ei=new V,qc=new Ge,Yc=new Ge;class Wt extends da{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Yc),t.subVectors(Yc,qc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jh extends ua{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}}class Xs extends Vs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class fa extends da{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Qh extends ua{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pa extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ma extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Ji=-90,Ki=1;class qs extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(Ji,Ki,e,t);i.layers=this.layers,this.add(i);let s=new Wt(Ji,Ki,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Ji,Ki,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Ji,Ki,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Ji,Ki,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Ji,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let T=!1;if(e.isWebGLRenderer===!0)T=e.state.buffers.depth.getReversed();else T=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),T&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),T&&e.autoClear===!1)e.clearDepth();e.render(t,h),e.setRenderTarget(u,f,c),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Pl extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Ll="\\[\\]\\.:\\/",vf=new RegExp("["+Ll+"]","g"),Dl="[^"+Ll+"]",yf="[^"+Ll.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",Dl),bf=/(WCOD+)?/.source.replace("WCOD",yf),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dl),wf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dl),Ef=new RegExp("^"+Mf+bf+Sf+wf+"$"),Tf=["material","materials","bones","map"],Gr=["__proto__","constructor","prototype"];class eu{constructor(e,t,n){let i=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ht{constructor(e,t,n){this.path=t,this.parsedPath=n||ht.parseTrackName(t),this.node=ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new ht(e,t,n);else return new ht.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vf,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Tf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=ht.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gr.includes(n)||Gr.includes(t.objectIndex)||Gr.includes(i)||Gr.includes(s)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ht.Composite=eu;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hx=new Float32Array(1);class tu{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var Bn=Af();function Af(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;if(h<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(h<-14)i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1;else if(h<=15)i[l]=h+15<<10,i[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13;else if(h<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;while((h&8388608)===0)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[l]=h|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Rf(e){if(Math.abs(e)>65504)Fe("DataUtils.toHalfFloat(): Value out of range.");e=$e(e,-65504,65504),Bn.floatView[0]=e;let t=Bn.uint32View[0],n=t>>23&511;return Bn.baseTable[n]+((t&8388607)>>Bn.shiftTable[n])}function Cf(e){let t=e>>10;return Bn.uint32View[0]=Bn.mantissaTable[Bn.offsetTable[t]+(e&1023)]+Bn.exponentTable[t],Bn.floatView[0]}class Ys{static toHalfFloat(e){return Rf(e)}static fromHalfFloat(e){return Cf(e)}}function Nl(e,t,n,i){let s=If(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function If(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Fe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Su(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Pf(e){let t=new WeakMap;function n(l,h){let{array:u,usage:f}=l,c=u.byteLength,p=e.createBuffer();e.bindBuffer(h,p),e.bufferData(h,u,f),l.onUploadCallback();let y;if(u instanceof Float32Array)y=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)y=e.HALF_FLOAT;else if(u instanceof Uint16Array)y=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=e.SHORT;else if(u instanceof Uint32Array)y=e.UNSIGNED_INT;else if(u instanceof Int32Array)y=e.INT;else if(u instanceof Int8Array)y=e.BYTE;else if(u instanceof Uint8Array)y=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,h,u){let{array:f,updateRanges:c}=h;if(e.bindBuffer(u,l),c.length===0)e.bufferSubData(u,0,f);else{c.sort(s);let p=0;for(let y=1;y<c.length;y++){let T=c[p],x=c[y];if(x.start<=T.start+T.count+1)T.count=Math.max(T.count,x.start+x.count-T.start);else++p,c[p]=x}c.length=p+1;for(let y=0,T=c.length;y<T;y++){let x=c[y];e.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let h=t.get(l);if(h)e.deleteBuffer(h.buffer),t.delete(l)}function o(l,h){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let f=t.get(l);if(!f||f.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,n(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ANISOTROPY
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Vf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Jf,color_fragment:Kf,color_pars_fragment:jf,color_pars_vertex:Qf,color_vertex:ep,common:tp,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:vp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Ip,lights_fragment_maps:Pp,lights_fragment_end:Lp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Vp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:$p,normal_fragment_begin:Zp,normal_fragment_maps:Jp,normal_pars_fragment:Kp,normal_pars_vertex:jp,normal_vertex:Qp,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:xm,skinning_pars_vertex:_m,skinning_vertex:vm,skinnormal_vertex:ym,specularmap_fragment:Mm,specularmap_pars_fragment:bm,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:Em,transmission_pars_fragment:Tm,uv_pars_fragment:Am,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Im,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distance_vert:zm,distance_frag:km,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Wm,linedashed_frag:Vm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:$m,meshmatcap_vert:Zm,meshmatcap_frag:Jm,meshnormal_vert:Km,meshnormal_frag:jm,meshphong_vert:Qm,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0};class ya extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new sa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ai(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:yi});s.uniforms.tEquirect.value=t;let r=new Yt(i,s),a=t.minFilter;if(t.minFilter===Tn)t.minFilter=At;return new qs(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Bl{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Yt(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===bi||e.mapping===ni){if(this._cubemapMaterial===null)this._cubemapMaterial=iu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=nu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=iu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=nu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function _a(e,t,n){return new ya(e,{minFilter:Tn,generateMipmaps:t,type:rn,colorSpace:nl,depthBuffer:n})}function us(e,t,n){return new Dt({name:e,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:n,side:$t,blending:yi,depthTest:!1,depthWrite:!1})}function nu(e){return us(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function iu(e){return us(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u0=256,su=256,d0=512;class wu{constructor(e){this._cubeMapGenerator=new Bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Fs(6/s),16),u0),a=Math.min(2*r,su),o=2/a,l=2/r,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=_a(r,!1,!1),n.texture.minFilter=At;let u=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=f0();let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=r>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===bi||e.mapping===ni?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Fs(i),su),d0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=_a(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function f0(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},In={basic:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:kt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:kt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:kt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:kt([Se.points,Se.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:kt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:kt([Se.common,Se.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:kt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:kt([Se.sprite,Se.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:kt([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:kt([Se.lights,Se.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};In.physical={uniforms:kt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var ga={r:0,b:0,g:0},p0=new at,Eu=new ke;Eu.set(-1,0,0,0,1,0,0,0,1);function m0(e,t,n,i,s,r){let a=new Ie(0),o=s===!0?0:1,l,h,u=null,f=0,c=null,p=new WeakMap,y=null;function T(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let d=S.mapping;if((d===bi||d===ni||d===Ds||d===Ns)&&v.backgroundBlurriness>0&&S.isPMREMTexture===!1)S=x(v);else S=t.get(S)}return S}function x(v){let S=v.background,d=p.get(v);if(d===void 0)d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(v,d);let b=v.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(y===null)y=new wu(e);if(d.renderTarget=y.fromTexture(S,b,d.renderTarget),d.texture!==S){if(d.texture!==null)d.texture.removeEventListener("dispose",d.onTextureDispose);S.addEventListener("dispose",d.onTextureDispose),d.texture=S}d.version=S.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function m(v){let S=!1,d=T(v);if(d===null)E(a,o);else if(d&&d.isColor)E(d,1),S=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||S)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(v,S){let d=T(S);if(d&&d.isCubeTexture){if(h===void 0)h=new Yt(new ai(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Ci(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h);if(h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1)h.material.uniforms.backgroundRotation.value.premultiply(Eu);if(h.material.toneMapped=je.getTransfer(d.colorSpace)!==pt,u!==d||f!==d.version||c!==e.toneMapping)h.material.needsUpdate=!0,u=d,f=d.version,c=e.toneMapping;h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)}else if(d&&d.isTexture){if(l===void 0)l=new Yt(new Gs(2,2),new Dt({name:"BackgroundMaterial",uniforms:Ci(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=je.getTransfer(d.colorSpace)!==pt,d.matrixAutoUpdate===!0)d.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(d.matrix),u!==d||f!==d.version||c!==e.toneMapping)l.material.needsUpdate=!0,u=d,f=d.version,c=e.toneMapping;l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)}}function E(v,S){v.getRGB(ga,_l(e)),n.buffers.color.setClear(ga.r,ga.g,ga.b,S,r)}function w(){if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,y!==null)y.dispose(),y=null}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,E(a,o)},render:m,addToRenderList:M,dispose:w}}function g0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(P,N,U,C,O){let B=!1,F=f(P,C,U,N);if(r!==F)r=F,h(r.object);if(B=p(P,C,U,O),B)y(P,C,U,O);if(O!==null)t.update(O,e.ELEMENT_ARRAY_BUFFER);if(B||a){if(a=!1,w(P,N,U,C),O!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(O).buffer)}}function l(){return e.createVertexArray()}function h(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function f(P,N,U,C){let O=C.wireframe===!0,B=i[N.id];if(B===void 0)B={},i[N.id]=B;let F=P.isInstancedMesh===!0?P.id:0,ne=B[F];if(ne===void 0)ne={},B[F]=ne;let X=ne[U.id];if(X===void 0)X={},ne[U.id]=X;let J=X[O];if(J===void 0)J=c(l()),X[O]=J;return J}function c(P){let N=[],U=[],C=[];for(let O=0;O<n;O++)N[O]=0,U[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:C,object:P,attributes:{},index:null}}function p(P,N,U,C){let O=r.attributes,B=N.attributes,F=0,ne=U.getAttributes();for(let X in ne)if(ne[X].location>=0){let fe=O[X],le=B[X];if(le===void 0){if(X==="instanceMatrix"&&P.instanceMatrix)le=P.instanceMatrix;if(X==="instanceColor"&&P.instanceColor)le=P.instanceColor}if(fe===void 0)return!0;if(fe.attribute!==le)return!0;if(le&&fe.data!==le.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==C)return!0;return!1}function y(P,N,U,C){let O={},B=N.attributes,F=0,ne=U.getAttributes();for(let X in ne)if(ne[X].location>=0){let fe=B[X];if(fe===void 0){if(X==="instanceMatrix"&&P.instanceMatrix)fe=P.instanceMatrix;if(X==="instanceColor"&&P.instanceColor)fe=P.instanceColor}let le={};if(le.attribute=fe,fe&&fe.data)le.data=fe.data;O[X]=le,F++}r.attributes=O,r.attributesNum=F,r.index=C}function T(){let P=r.newAttributes;for(let N=0,U=P.length;N<U;N++)P[N]=0}function x(P){m(P,0)}function m(P,N){let U=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;if(U[P]=1,C[P]===0)e.enableVertexAttribArray(P),C[P]=1;if(O[P]!==N)e.vertexAttribDivisor(P,N),O[P]=N}function M(){let P=r.newAttributes,N=r.enabledAttributes;for(let U=0,C=N.length;U<C;U++)if(N[U]!==P[U])e.disableVertexAttribArray(U),N[U]=0}function E(P,N,U,C,O,B,F){if(F===!0)e.vertexAttribIPointer(P,N,U,O,B);else e.vertexAttribPointer(P,N,U,C,O,B)}function w(P,N,U,C){T();let O=C.attributes,B=U.getAttributes(),F=N.defaultAttributeValues;for(let ne in B){let X=B[ne];if(X.location>=0){let J=O[ne];if(J===void 0){if(ne==="instanceMatrix"&&P.instanceMatrix)J=P.instanceMatrix;if(ne==="instanceColor"&&P.instanceColor)J=P.instanceColor}if(J!==void 0){let fe=J.normalized,le=J.itemSize,ie=t.get(J);if(ie===void 0)continue;let{buffer:ce,type:xe,bytesPerElement:be}=ie,Ae=xe===e.INT||xe===e.UNSIGNED_INT||J.gpuType===vo;if(J.isInterleavedBufferAttribute){let Ee=J.data,qe=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,We=J.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let He=0;He<X.locationSize;He++)m(X.location+He,Ee.meshPerAttribute);if(P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=Ee.meshPerAttribute*Ee.count}else for(let He=0;He<X.locationSize;He++)x(X.location+He);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let He=0;He<X.locationSize;He++)E(X.location+He,le/X.locationSize,xe,fe,qe*be,(We+le/X.locationSize*He)*be,Ae)}else{if(J.isInstancedBufferAttribute){for(let Ee=0;Ee<X.locationSize;Ee++)m(X.location+Ee,J.meshPerAttribute);if(P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=J.meshPerAttribute*J.count}else for(let Ee=0;Ee<X.locationSize;Ee++)x(X.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let Ee=0;Ee<X.locationSize;Ee++)E(X.location+Ee,le/X.locationSize,xe,fe,le*be,le/X.locationSize*Ee*be,Ae)}}else if(F!==void 0){let fe=F[ne];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(X.location,fe);break;case 3:e.vertexAttrib3fv(X.location,fe);break;case 4:e.vertexAttrib4fv(X.location,fe);break;default:e.vertexAttrib1fv(X.location,fe)}}}}M()}function v(){R();for(let P in i){let N=i[P];for(let U in N){let C=N[U];for(let O in C){let B=C[O];for(let F in B)u(B[F].object),delete B[F];delete C[O]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let U in N){let C=N[U];for(let O in C){let B=C[O];for(let F in B)u(B[F].object),delete B[F];delete C[O]}}delete i[P.id]}function d(P){for(let N in i){let U=i[N];for(let C in U){let O=U[C];if(O[P.id]===void 0)continue;let B=O[P.id];for(let F in B)u(B[F].object),delete B[F];delete O[P.id]}}}function b(P){for(let N in i){let U=i[N],C=P.isInstancedMesh===!0?P.id:0,O=U[C];if(O===void 0)continue;for(let B in O){let F=O[B];for(let ne in F)u(F[ne].object),delete F[ne];delete O[B]}if(delete U[C],Object.keys(U).length===0)delete i[N]}}function R(){if(I(),a=!0,r===s)return;r=s,h(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:I,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:x,disableUnusedAttributes:M}}function x0(e,t,n){let i;function s(l){i=l}function r(l,h){e.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,u){if(u===0)return;e.drawArraysInstanced(i,l,h,u),n.update(h,i,u)}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let p=0;p<u;p++)c+=h[p];n.update(c,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){if(d!==qt&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(d){let b=d===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(d!==gn&&d!==An&&!b&&i.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}if(d==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=l(h);if(u!==h)Fe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u;let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&f===!1;if(n.reversedDepthBuffer===!0&&f===!1)Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&f===!0)Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:w,maxSamples:v,samples:S}}function v0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Sn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let p=f.length!==0||c||i!==0||s;return s=c,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){n=u(f,c,0)},this.setState=function(f,c,p){let{clippingPlanes:y,clipIntersection:T,clipShadows:x}=f,m=e.get(f);if(!s||y===null||y.length===0||r&&!x)if(r)u(null);else h();else{let M=r?0:i,E=M*4,w=m.clippingState||null;l.value=w,w=u(y,c,E,p);for(let v=0;v!==E;++v)w[v]=n[v];m.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=M}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(f,c,p,y){let T=f!==null?f.length:0,x=null;if(T!==0){if(x=l.value,y!==!0||x===null){let m=p+T*4,M=c.matrixWorldInverse;if(o.getNormalMatrix(M),x===null||x.length<m)x=new Float32Array(m);for(let E=0,w=p;E!==T;++E,w+=4)a.copy(f[E]).applyMatrix4(M,o),a.normal.toArray(x,w),x[w+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,x}}var ru=256,y0=3,M0=20,Tu=256,Au=16,b0=3,S0=new V,w0=new Ie;class va{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:a=S0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);if(t>0)h.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:f,autoClearDepth:c,autoClearStencil:p}=o,y=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null)e.background=o.getClearColor(w0);let T=new qs(n,i,h);if(T.position.copy(a),T.update(o,e),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=c,o.autoClearStencil=p,e.background=y,t>0)h.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ru,Fs(e))}_fromTexture(e,t){if(e.mapping===bi||e.mapping===ni)this._setSize(e.image.length===0?ru:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_a(e,!1,!1),n=Math.log2(e)-y0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=_a(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=E0(),this._integrationMaterial=T0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Au);for(let r=0;r<=n;r++){let a=va.lodToRoughness(r,n);if(r>n-b0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+.5*Math.log2(6/(Tu*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=A0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function E0(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tu}u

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
	`)}function T0(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Au}},`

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
	`)}function A0(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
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
	`)}function R0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(c,p=!1){if(c===null||c===void 0)return null;if(p)return a(c);return r(c)}function r(c){if(c&&c.isTexture){let p=c.mapping;if(p===Ds||p===Ns)if(t.has(c)){let y=t.get(c).texture;return o(y,c.mapping)}else{let y=c.image;if(y&&y.height>0){let T=new ya(y.height);return T.fromEquirectangularTexture(e,c),t.set(c,T),c.addEventListener("dispose",h),o(T.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let p=c.mapping,y=p===Ds||p===Ns,T=p===bi||p===ni;if(y||T){let x=n.get(c),m=x!==void 0?x.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m){if(i===null)i=new va(e);return x=y?i.fromEquirectangular(c,x):i.fromCubemap(c,x),x.texture.pmremVersion=c.pmremVersion,n.set(c,x),x.texture}else if(x!==void 0)return x.texture;else{let M=c.image;if(y&&M&&M.height>0||T&&M&&l(M)){if(i===null)i=new va(e);return x=y?i.fromEquirectangular(c):i.fromCubemap(c),x.texture.pmremVersion=c.pmremVersion,n.set(c,x),c.addEventListener("dispose",u),x.texture}else return null}}}return c}function o(c,p){if(p===Ds)c.mapping=bi;else if(p===Ns)c.mapping=ni;return c}function l(c){let p=0,y=6;for(let T=0;T<y;T++)if(c[T]!==void 0)p++;return p===y}function h(c){let p=c.target;p.removeEventListener("dispose",h);let y=t.get(p);if(y!==void 0)t.delete(p),y.dispose()}function u(c){let p=c.target;p.removeEventListener("dispose",u);let y=n.get(p);if(y!==void 0)n.delete(p),y.dispose()}function f(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:f}}function C0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)wn("WebGLRenderer: "+i+" extension not supported.");return s}}}function I0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((y)=>delete s[y]);function o(y){l(y.target)}function l(y){if(y.index!==null)t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let T=r.get(y);if(T)t.remove(T),r.delete(y);if(i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0)delete y._maxInstanceCount;n.memory.geometries--}function h(y,T){if(s[T.id]!==void 0)return T;return T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),n.memory.geometries++,T}function u(y){let T=y.attributes;for(let x in T)t.update(T[x],e.ARRAY_BUFFER)}function f(y){let T=y.index,x=y.attributes.position,m=0;if(x===void 0)return;let M=T!==null?T.count:x.count-1,w=new(x.count>=65535?ta:ea)(Math.ceil(M/3)*6,1),v=w.array;if(T!==null){let d=T.array;m=T.version;for(let b=0,R=0;b<M;b+=3){let I=d[b+0],P=d[b+1],N=d[b+2];v[R++]=I,v[R++]=P,v[R++]=P,v[R++]=N,v[R++]=N,v[R++]=I}}else{m=x.version;for(let d=0,b=0;d<M;d+=3){let R=d+0,I=d+1,P=d+2;v[b++]=R,v[b++]=I,v[b++]=I,v[b++]=P,v[b++]=P,v[b++]=R}}w.version=m;let S=r.get(y);if(S)t.remove(S);r.set(y,w)}function c(y){let T=r.get(y);if(T){let x=y.index;if(x!==null){if(T.version<x.version)f(y)}}else f(y);return r.get(y)}function p(){for(let y in s){let T=s[y].deref();if(T!==void 0)l(T)}}return{get:h,update:u,getWireframeAttribute:c,dispose:p}}function P0(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,c){e.drawElements(i,c,r,f*a),n.update(c,i,1)}function h(f,c,p){if(p===0)return;e.drawElementsInstanced(i,c,r,f*a,p),n.update(c,i,p)}function u(f,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,f,0,p);let T=0;for(let x=0;x<p;x++)T+=c[x];n.update(T,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function L0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function D0(e,t,n){let i=new WeakMap,s=new dt;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,c=i.get(o);if(c===void 0||c.count!==f){let R=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(c!==void 0)c.texture.dispose();let p=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;if(p===!0)E=1;if(y===!0)E=2;if(T===!0)E=3;let w=o.attributes.position.count*E,v=1;if(w>t.maxTextureSize)v=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let S=new Float32Array(w*v*4*f),d=new as(S,w,v,f);d.type=An,d.needsUpdate=!0;let b=E*4;for(let I=0;I<f;I++){let P=x[I],N=m[I],U=M[I],C=w*v*4*I;for(let O=0;O<P.count;O++){let B=O*b;if(p===!0)s.fromBufferAttribute(P,O),S[C+B+0]=s.x,S[C+B+1]=s.y,S[C+B+2]=s.z,S[C+B+3]=0;if(y===!0)s.fromBufferAttribute(N,O),S[C+B+4]=s.x,S[C+B+5]=s.y,S[C+B+6]=s.z,S[C+B+7]=0;if(T===!0)s.fromBufferAttribute(U,O),S[C+B+8]=s.x,S[C+B+9]=s.y,S[C+B+10]=s.z,S[C+B+11]=U.itemSize===4?s.w:1}}c={count:f,texture:d,size:new Ge(w,v)},i.set(o,c),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let T=0;T<h.length;T++)p+=h[T];let y=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",y),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:r}}function N0(e,t,n,i,s){let r=new WeakMap;function a(h){let u=s.render.frame,f=h.geometry,c=t.get(h,f);if(r.get(c)!==u)t.update(c),r.set(c,u);if(h.isInstancedMesh){if(h.hasEventListener("dispose",l)===!1)h.addEventListener("dispose",l);if(r.get(h)!==u){if(n.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null)n.update(h.instanceColor,e.ARRAY_BUFFER);r.set(h,u)}}if(h.isSkinnedMesh){let p=h.skeleton;if(r.get(p)!==u)p.update(),r.set(p,u)}return c}function o(){r=new WeakMap}function l(h){let u=h.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var U0={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[Ls]:"ACES_FILMIC_TONE_MAPPING",[go]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[mo]:"CUSTOM_TONE_MAPPING"};function F0(e,t,n,i,s,r){let a=new an(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new vt;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));let f=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Yt(u,f),p=new fa(-1,1,1,-1,0,1),y=null,T=null,x=!1,m,M=null,E=[],w=!1,v=performance.now();this.setSize=function(S,d){if(a.setSize(S,d),o!==null)o.setSize(S,d);if(l!==null)l.setSize(S,d);for(let b=0;b<E.length;b++){let R=E[b];if(R.setSize)R.setSize(S,d)}},this.setEffects=function(S){E=S,w=E.length>0&&E[0].isRenderPass===!0;let{width:d,height:b}=a;if(E.length>0&&o===null)o=new an(d,b,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new an(d,b,{type:rn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&E.some((I)=>I.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&h===null){if(h=new ri(d,b),r===!0)h.format=kn,h.type=Si}a.dispose(),a.depthTexture=R?h:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let I=0;I<E.length;I++){let P=E[I];if(P.setSize)P.setSize(d,b);if(R&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(h)}},this.begin=function(S,d){if(x)return!1;if(S.toneMapping===En&&E.length===0)return!1;if(M=d,d!==null){let{width:b,height:R}=d;if(a.width!==b||a.height!==R)this.setSize(b,R)}if(w===!1)S.setRenderTarget(a);return m=S.toneMapping,S.toneMapping=En,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=m,x=!0;let d=performance.now(),b=(d-v)/1e3;v=d;let R=a,I=o;for(let P=0;P<E.length;P++){let N=E[P];if(N.enabled===!1)continue;if(N.render(S,I,R,b),N.needsSwap!==!1)R=I,I=I===o?l:o}if(y!==S.outputColorSpace||T!==S.toneMapping){if(y=S.outputColorSpace,T=S.toneMapping,f.defines={},je.getTransfer(y)===pt)f.defines.SRGB_TRANSFER="";let P=U0[T];if(P)f.defines[P]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(M),S.render(c,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(h!==null)h.dispose();u.dispose(),f.dispose()}}var Ru=new Bt,Cu=new ri(1,1),Iu=new ra(1),Pu=new as,Lu=new gl,Du=new sa,au=[],ou=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function ds(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=au[s];if(r===void 0)r=new Float32Array(s),au[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Rt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ct(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ma(e,t){let n=ou[t];if(n===void 0)n=new Int32Array(t),ou[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function O0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function B0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2fv(this.addr,t),Ct(n,t)}}function z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Rt(n,t))return;e.uniform3fv(this.addr,t),Ct(n,t)}}function k0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4fv(this.addr,t),Ct(n,t)}}function H0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;hu.set(i),e.uniformMatrix2fv(this.addr,!1,hu),Ct(n,i)}}function G0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;cu.set(i),e.uniformMatrix3fv(this.addr,!1,cu),Ct(n,i)}}function W0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ct(n,t)}else{if(Rt(n,i))return;lu.set(i),e.uniformMatrix4fv(this.addr,!1,lu),Ct(n,i)}}function V0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function X0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2iv(this.addr,t),Ct(n,t)}}function q0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Rt(n,t))return;e.uniform3iv(this.addr,t),Ct(n,t)}}function Y0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4iv(this.addr,t),Ct(n,t)}}function $0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Rt(n,t))return;e.uniform2uiv(this.addr,t),Ct(n,t)}}function J0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Rt(n,t))return;e.uniform3uiv(this.addr,t),Ct(n,t)}}function K0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Rt(n,t))return;e.uniform4uiv(this.addr,t),Ct(n,t)}}function ba(e){if(e.version===0)e.compareFunction=al,e.needsUpdate=!0;return e}function j0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ba(Cu);else r=Ru;n.setTexture2D(t||r,s)}function Q0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Lu,s)}function eg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ba(Iu);else r=Du;n.setTextureCube(t||r,s)}function tg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Pu,s)}function ng(e){switch(e){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return H0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return V0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return $0;case 36294:return Z0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(e,t){e.uniform1fv(this.addr,t)}function sg(e,t){let n=ds(t,this.size,2);e.uniform2fv(this.addr,n)}function rg(e,t){let n=ds(t,this.size,3);e.uniform3fv(this.addr,n)}function ag(e,t){let n=ds(t,this.size,4);e.uniform4fv(this.addr,n)}function og(e,t){let n=ds(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function lg(e,t){let n=ds(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cg(e,t){let n=ds(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hg(e,t){e.uniform1iv(this.addr,t)}function ug(e,t){e.uniform2iv(this.addr,t)}function dg(e,t){e.uniform3iv(this.addr,t)}function fg(e,t){e.uniform4iv(this.addr,t)}function pg(e,t){e.uniform1uiv(this.addr,t)}function mg(e,t){e.uniform2uiv(this.addr,t)}function gg(e,t){e.uniform3uiv(this.addr,t)}function xg(e,t){e.uniform4uiv(this.addr,t)}function _g(e,t,n){let i=this.cache,s=t.length,r=Ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=ba(Cu);else a=Ru;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function vg(e,t,n){let i=this.cache,s=t.length,r=Ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Lu,r[a])}function yg(e,t,n){let i=this.cache,s=t.length,r=Ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=ba(Iu);else a=Du;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Mg(e,t,n){let i=this.cache,s=t.length,r=Ma(n,s);if(!Rt(i,r))e.uniform1iv(this.addr,r),Ct(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Pu,r[a])}function bg(e){switch(e){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}class Nu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ng(t.type)}}class Uu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bg(t.type)}}class Fu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Ul=/(\w+)(\])?(\[|\.)?/g;function uu(e,t){e.seq.push(t),e.map[t.id]=t}function Sg(e,t,n){let i=e.name,s=i.length;Ul.lastIndex=0;while(!0){let r=Ul.exec(i),a=Ul.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){uu(n,h===void 0?new Nu(o,e,t):new Uu(o,e,t));break}else{let f=n.map[o];if(f===void 0)f=new Fu(o),uu(n,f);n=f}}}class Js{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Sg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function du(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var wg=37297,Eg=0;function Tg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var fu=new ke;function Ag(e){je._getMatrix(fu,je.workingColorSpace,e);let t=`mat3( ${fu.elements.map((n)=>n.toFixed(4))} )`;switch(je.getTransfer(e)){case il:return[t,"LinearTransferOETF"];case pt:return[t,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function pu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Tg(e.getShaderSource(t),o)}else return r}function Rg(e,t){let n=Ag(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cg={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[Ls]:"ACESFilmic",[go]:"AgX",[xo]:"Neutral",[mo]:"Custom"};function Ig(e,t){let n=Cg[t];if(n===void 0)return Fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var xa=new V;function Pg(){je.getLuminanceCoefficients(xa);let e=xa.x.toFixed(4),t=xa.y.toFixed(4),n=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Lg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Dg(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Ng(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zs(e){return e!==""}function mu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(e){return e.replace(Ug,Fg)}function Fg(e,t){let n=Xe[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ol(n)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(e){return e.replace(Og,Bg)}function Bg(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var zg={[vi]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function kg(e){return zg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hg={[ni]:"ENVMAP_MODE_REFRACTION"};function Gg(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Hg[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wg={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[Ah]:"ENVMAP_BLENDING_ADD"};function Vg(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Wg[e.combine]||"ENVMAP_BLENDING_NONE"}function Xg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=kg(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Gg(n),f=Vg(n),c=Lg(n),p=Dg(r),y=s.createProgram(),T,x,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(T=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Zs).join(`
`),T.length>0)T+=`
`;if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Zs).join(`
`),x.length>0)x+=`
`}else T=[_u(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),x=[_u(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==En?"#define TONE_MAPPING":"",n.toneMapping!==En?Xe.tonemapping_pars_fragment:"",n.toneMapping!==En?Ig("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Rg("linearToOutputTexel",n.outputColorSpace),Pg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Zs).join(`
`);if(a=Ol(a),a=mu(a,n),a=gu(a,n),o=Ol(o),o=mu(o,n),o=gu(o,n),a=xu(a),o=xu(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,T=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",n.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x;let M=m+T+a,E=m+x+o,w=du(s,s.VERTEX_SHADER,M),v=du(s,s.FRAGMENT_SHADER,E);if(s.attachShader(y,w),s.attachShader(y,v),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function S(I){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(v)||"",C=P.trim(),O=N.trim(),B=U.trim(),F=!0,ne=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,y,w,v);else{let X=pu(s,w,"vertex"),J=pu(s,v,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+X+`
`+J)}else if(C!=="")Fe("WebGLProgram: Program Info Log:",C);else if(O===""||B==="")ne=!1;if(ne)I.diagnostics={runnable:F,programLog:C,vertexShader:{log:O,prefix:T},fragmentShader:{log:B,prefix:x}}}s.deleteShader(w),s.deleteShader(v),d=new Js(s,y),b=Ng(s,y)}let d;this.getUniforms=function(){if(d===void 0)S(this);return d};let b;this.getAttributes=function(){if(b===void 0)S(this);return b};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(y,wg);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=v,this}var qg=0;class Ou{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Bu(e),t.set(e,n);return n}}class Bu{constructor(e){this.id=qg++,this.code=e,this.usedTimes=0}}function Yg(e){return e===Ei||e===Jr||e===Kr}function $g(e,t,n,i,s,r){let a=new jr,o=new Ou,l=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){if(l.add(d),d===0)return"uv";return`uv${d}`}function y(d,b,R,I,P,N){let U=I.fog,C=P.geometry,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=t.get(d.envMap||O,B),ne=c[d.type],X=i.precision;if(d.precision!==null){if(X=i.getMaxPrecision(d.precision),X!==d.precision)Fe("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead.")}let J=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,fe=J!==void 0?J.length:0,le=0;if(C.morphAttributes.position!==void 0)le=1;if(C.morphAttributes.normal!==void 0)le=2;if(C.morphAttributes.color!==void 0)le=3;let ie,ce,xe,be;if(ne){let Q=In[ne];ie=Q.vertexShader,ce=Q.fragmentShader}else{ie=d.vertexShader,ce=d.fragmentShader;let Q=o.getVertexShaderStage(d),me=o.getFragmentShaderStage(d);o.update(d,Q,me),xe=Q.id,be=me.id}let Ae=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),qe=P.isInstancedMesh===!0,We=P.isBatchedMesh===!0,He=!!d.map,Qe=!!d.matcap,Je=!!F,lt=Je&&F.isPMREMTexture===!0,ut=!!d.aoMap,De=!!d.lightMap,Ze=!!d.bumpMap&&d.wireframe===!1,rt=!!d.normalMap,mt=!!d.displacementMap,gt=!!d.emissiveMap,It=!!d.metalnessMap,Jt=!!d.roughnessMap,G=d.anisotropy>0,Kt=d.clearcoat>0,nt=d.diffuseRoughness>0,St=d.dispersion>0,Me=d.retroreflectivity>0,ct=d.iridescence>0,Ue=d.sheen>0,Be=d.transmission>0,Pt=G&&!!d.anisotropyMap,_=Kt&&!!d.clearcoatMap,g=Kt&&!!d.clearcoatNormalMap,D=Kt&&!!d.clearcoatRoughnessMap,z=nt&&!!d.diffuseRoughnessMap,k=ct&&!!d.iridescenceMap,q=ct&&!!d.iridescenceThicknessMap,re=Ue&&!!d.sheenColorMap,W=Ue&&!!d.sheenRoughnessMap,Y=!!d.specularMap,j=!!d.specularColorMap,pe=!!d.specularIntensityMap,L=Be&&!!d.transmissionMap,ee=Be&&!!d.thicknessMap,ae=!!d.gradientMap,ue=!!d.alphaMap,ge=d.alphaTest>0,he=!!d.alphaHash,_e=!!d.extensions,de=En;if(d.toneMapped){if(Ae===null||Ae.isXRRenderTarget===!0)de=e.toneMapping}let te=lt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,oe={shaderID:ne,shaderType:d.type,shaderName:d.name,vertexShader:ie,fragmentShader:ce,defines:d.defines,customVertexShaderID:xe,customFragmentShaderID:be,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:We,batchingColor:We&&P._colorsTexture!==null,instancing:qe,instancingColor:qe&&P.instanceColor!==null,instancingMorph:qe&&P.morphTexture!==null,outputColorSpace:Ae===null?e.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:He,matcap:Qe,envMap:Je,envMapMode:Je&&F.mapping,envMapPMREM:lt,envMapMaxLod:lt?te.length-1:null,envMapSize:lt?te[0].width:null,aoMap:ut,lightMap:De,bumpMap:Ze,normalMap:rt,displacementMap:mt,emissiveMap:gt,normalMapObjectSpace:rt&&d.normalMapType===Fh,normalMapTangentSpace:rt&&d.normalMapType===tl,packedNormalMap:rt&&d.normalMapType===tl&&Yg(d.normalMap.format),metalnessMap:It,roughnessMap:Jt,anisotropy:G,anisotropyMap:Pt,clearcoat:Kt,clearcoatMap:_,clearcoatNormalMap:g,clearcoatRoughnessMap:D,diffuseRoughness:nt,diffuseRoughnessMap:z,dispersion:St,retroreflection:Me,iridescence:ct,iridescenceMap:k,iridescenceThicknessMap:q,sheen:Ue,sheenColorMap:re,sheenRoughnessMap:W,specularMap:Y,specularColorMap:j,specularIntensityMap:pe,transmission:Be,transmissionMap:L,thicknessMap:ee,gradientMap:ae,opaque:d.transparent===!1&&d.blending===Mi&&d.alphaToCoverage===!1,alphaMap:ue,alphaTest:ge,alphaHash:he,combine:d.combine,mapUv:He&&p(d.map.channel),aoMapUv:ut&&p(d.aoMap.channel),lightMapUv:De&&p(d.lightMap.channel),bumpMapUv:Ze&&p(d.bumpMap.channel),normalMapUv:rt&&p(d.normalMap.channel),displacementMapUv:mt&&p(d.displacementMap.channel),emissiveMapUv:gt&&p(d.emissiveMap.channel),metalnessMapUv:It&&p(d.metalnessMap.channel),roughnessMapUv:Jt&&p(d.roughnessMap.channel),anisotropyMapUv:Pt&&p(d.anisotropyMap.channel),clearcoatMapUv:_&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:g&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:k&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:q&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(d.sheenRoughnessMap.channel),specularMapUv:Y&&p(d.specularMap.channel),specularColorMapUv:j&&p(d.specularColorMap.channel),specularIntensityMapUv:pe&&p(d.specularIntensityMap.channel),transmissionMapUv:L&&p(d.transmissionMap.channel),thicknessMapUv:ee&&p(d.thicknessMap.channel),alphaMapUv:ue&&p(d.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(rt||G),vertexNormals:!!C.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(He||ue),fog:!!U,useFog:d.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||C.attributes.normal===void 0&&rt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ee,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:le,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter((Q)=>Q.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:He&&d.map.isVideoTexture===!0&&je.getTransfer(d.map.colorSpace)===pt,decodeVideoTextureEmissive:gt&&d.emissiveMap.isVideoTexture===!0&&je.getTransfer(d.emissiveMap.colorSpace)===pt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===zt,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:_e&&d.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&d.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function T(d){let b=[];if(d.shaderID)b.push(d.shaderID);else b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID);if(d.defines!==void 0)for(let R in d.defines)b.push(R),b.push(d.defines[R]);if(d.isRawShaderMaterial===!1)x(b,d),m(b,d);return b.push(d.customProgramCacheKey),b.join()}function x(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function m(d,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(d.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);d.push(a.mask)}function M(d){let b=c[d.type],R;if(b){let I=In[b];R=Zh.clone(I.uniforms)}else R=d.uniforms;return R}function E(d,b){let R=u.get(b);if(R!==void 0)++R.usedTimes;else R=new Xg(e,b,d,s),h.push(R),u.set(b,R);return R}function w(d){if(--d.usedTimes===0){let b=h.indexOf(d);h[b]=h[h.length-1],h.pop(),u.delete(d.cacheKey),d.destroy()}}function v(d){o.remove(d)}function S(){o.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:v,programs:h,dispose:S}}function Zg(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Jg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function vu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function yu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(c){let p=0;if(c.isInstancedMesh)p+=2;if(c.isSkinnedMesh)p+=1;return p}function o(c,p,y,T,x,m){let M=e[t];if(M===void 0)M={id:c.id,object:c,geometry:p,material:y,materialVariant:a(c),groupOrder:T,renderOrder:c.renderOrder,z:x,group:m},e[t]=M;else M.id=c.id,M.object=c,M.geometry=p,M.material=y,M.materialVariant=a(c),M.groupOrder=T,M.renderOrder=c.renderOrder,M.z=x,M.group=m;return t++,M}function l(c,p,y,T,x,m,M){if(M.reversedDepth===!0)x=-x;let E=o(c,p,y,T,x,m);if(y.transmission>0)i.push(E);else if(y.transparent===!0)s.push(E);else n.push(E)}function h(c,p,y,T,x,m){let M=o(c,p,y,T,x,m);if(y.transmission>0)i.unshift(M);else if(y.transparent===!0)s.unshift(M);else n.unshift(M)}function u(c,p){if(n.length>1)n.sort(c||Jg);if(i.length>1)i.sort(p||vu);if(s.length>1)s.sort(p||vu)}function f(){for(let c=t,p=e.length;c<p;c++){let y=e[c];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:f,sort:u}}function Kg(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new yu,e.set(i,[a]);else if(s>=r.length)a=new yu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function jg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Ie};break;case"SpotLight":n={position:new V,direction:new V,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function Qg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var ex=0;function tx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function nx(e){let t=new jg,n=Qg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new at,a=new at;function o(h){let u=0,f=0,c=0,p=0,y=0,T=0,x=0,m=0,M=0,E=0,w=0,v=0,S=0,d=0,b=0,R=0;h.sort(tx);for(let P=0,N=h.length;P<N;P++){let U=h[P],{color:C,intensity:O,distance:B}=U,F=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Ei)F=U.shadow.map.texture;else F=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)u+=C.r*O,f+=C.g*O,c+=C.b*O;else if(U.isSunLight){let ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[y]=J,i.sunShadowMap[y]=F;let fe=X.getViewportCount();for(let le=0;le<fe;le++)i.sunShadowMatrix[T+le]=X.getMatrix(le),i.sunShadowCascade[T+le]=X._cascadeData[le];T+=fe,y++}i.sun[p]=ne,p++}else if(U.isDirectionalLight){let ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.directionalShadow[x]=J,i.directionalShadowMap[x]=F,i.directionalShadowMatrix[x]=U.shadow.matrix,v++}i.directional[x]=ne,x++}else if(U.isSpotLight){let ne=t.get(U);ne.position.setFromMatrixPosition(U.matrixWorld),ne.color.copy(C).multiplyScalar(O),ne.distance=B,ne.coneCos=Math.cos(U.angle),ne.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ne.decay=U.decay,i.spot[M]=ne;let X=U.shadow;if(U.map){if(i.spotLightMap[b]=U.map,b++,X.updateMatrices(U),U.castShadow)R++}if(i.spotLightMatrix[M]=X.matrix,U.castShadow){let J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=F,d++}M++}else if(U.isRectAreaLight){let ne=t.get(U);ne.color.copy(C).multiplyScalar(O),ne.halfWidth.set(U.width*.5,0,0),ne.halfHeight.set(0,U.height*.5,0),i.rectArea[E]=ne,E++}else if(U.isPointLight){let ne=t.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),ne.distance=U.distance,ne.decay=U.decay,U.castShadow){let X=U.shadow,J=n.get(U);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=U.shadow.matrix,S++}i.point[m]=ne,m++}else if(U.isHemisphereLight){let ne=t.get(U);ne.skyColor.copy(U.color).multiplyScalar(O),ne.groundColor.copy(U.groundColor).multiplyScalar(O),i.hemi[w]=ne,w++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2;else i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=c;let I=i.hash;if(I.sunLength!==p||I.directionalLength!==x||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==E||I.hemiLength!==w||I.numSunShadows!==y||I.numDirectionalShadows!==v||I.numPointShadows!==S||I.numSpotShadows!==d||I.numSpotMaps!==b)i.sun.length=p,i.directional.length=x,i.spot.length=M,i.rectArea.length=E,i.point.length=m,i.hemi.length=w,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,I.sunLength=p,I.directionalLength=x,I.pointLength=m,I.spotLength=M,I.rectAreaLength=E,I.hemiLength=w,I.numSunShadows=y,I.numDirectionalShadows=v,I.numPointShadows=S,I.numSpotShadows=d,I.numSpotMaps=b,i.version=ex++}function l(h,u){let f=0,c=0,p=0,y=0,T=0,x=0,m=u.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let w=h[M];if(w.isSunLight){let v=i.sun[f];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),c++}else if(w.isSpotLight){let v=i.spot[y];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),y++}else if(w.isRectAreaLight){let v=i.rectArea[T];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),T++}else if(w.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Mu(e){let t=new nx(e),n=[],i=[],s=[];function r(f){u.camera=f,n.length=0,i.length=0,s.length=0}function a(f){if(f.isLightProbeGrid)s.push(f);else n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),s.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function h(f){t.setupView(n,f)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function ix(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Mu(e),t.set(s,[o]);else if(r>=a.length)o=new Mu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ax=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ox=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],bu=new at,$s=new V,Fl=new V;function lx(e,t,n){let i=new _i,s=new Ge,r=new Ge,a=new dt,o=new hs,l=new yl,h={},u=n.maxTextureSize,f={[ns]:$t,[$t]:ns,[zt]:zt},c=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let y=new vt;y.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Yt(y,c),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vi;let m=this.type;this.render=function(S,d,b){if(x.enabled===!1)return;if(x.autoUpdate===!1&&x.needsUpdate===!1)return;if(S.length===0)return;if(this.type===Kc)Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vi;let R=e.getRenderTarget(),I=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),N=e.state;if(N.setBlending(yi),N.buffers.depth.getReversed()===!0)N.buffers.color.setClear(0,0,0,0);else N.buffers.color.setClear(1,1,1,1);N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=m!==this.type;if(U)d.traverse(function(C){if(C.material)if(Array.isArray(C.material))C.material.forEach((O)=>O.needsUpdate=!0);else C.material.needsUpdate=!0});for(let C=0,O=S.length;C<O;C++){let B=S[C],F=B.shadow;if(F===void 0){Fe("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let ne=F.getFrameExtents();if(s.multiply(ne),r.copy(F.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,F.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,F.mapSize.y=r.y}let X=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||U===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===ts){if(B.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new an(s.x,s.y,{format:Ei,type:rn,minFilter:At,magFilter:At,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new ri(s.x,s.y,An),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=wi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=en,F.map.depthTexture.magFilter=en}else{if(B.isPointLight)F.map=new ya(s.x),F.map.depthTexture=new ra(s.x,ii);else F.map=new an(s.x,s.y),F.map.depthTexture=new ri(s.x,s.y,ii);if(F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=wi,this.type===vi)F.map.depthTexture.compareFunction=X?rl:sl,F.map.depthTexture.minFilter=At,F.map.depthTexture.magFilter=At;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=en,F.map.depthTexture.magFilter=en}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(B.isPointLight!==!0)F.updateMatrices(B,b);let fe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let le=0;le<J;le++){let ie=F.getCamera(le);if(B.isPointLight){let{camera:ce,matrix:xe}=F,be=B.distance||ce.far;if(be!==ce.far)ce.far=be,ce.updateProjectionMatrix();$s.setFromMatrixPosition(B.matrixWorld),ce.position.copy($s),Fl.copy(ce.position),Fl.add(ax[le]),ce.up.copy(ox[le]),ce.lookAt(Fl),ce.updateMatrixWorld(),xe.makeTranslation(-$s.x,-$s.y,-$s.z),bu.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),F._frustum.setFromProjectionMatrix(bu,ce.coordinateSystem,ce.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,le),e.clear();else{if(le===0)e.setRenderTarget(F.map),e.clear();let ce=F.getViewport(le);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),N.viewport(a)}i=F.getFrustum(le),w(d,b,ie,B,fe,this.type)}if(F.isPointLightShadow!==!0&&this.type===ts)M(F,b);F.needsUpdate=!1}m=this.type,x.needsUpdate=!1,e.setRenderTarget(R,I,P)};function M(S,d){let b=t.update(T);if(c.defines.VSM_SAMPLES!==S.blurSamples)c.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0;if(S.mapPass===null)S.mapPass=new an(s.x,s.y,{format:Ei,type:rn});else if(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)S.mapPass.setSize(S.map.width,S.map.height);c.uniforms.shadow_pass.value=S.map.depthTexture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(d,null,b,c,T,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(d,null,b,p,T,null)}function E(S,d,b,R){let I=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)I=P;else if(I=b.isPointLight===!0?l:o,e.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let N=I.uuid,U=d.uuid,C=h[N];if(C===void 0)C={},h[N]=C;let O=C[U];if(O===void 0)O=I.clone(),C[U]=O,d.addEventListener("dispose",v);I=O}if(I.visible=d.visible,I.wireframe=d.wireframe,R===ts)I.side=d.shadowSide!==null?d.shadowSide:d.side;else I.side=d.shadowSide!==null?d.shadowSide:f[d.side];if(I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=e.properties.get(I);N.light=b}return I}function w(S,d,b,R,I,P){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)){if((S.castShadow||S.receiveShadow&&P===ts)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let C=t.update(S),O=S.material;if(Array.isArray(O)){let B=C.groups;for(let F=0,ne=B.length;F<ne;F++){let X=B[F],J=O[X.materialIndex];if(J&&J.visible){let fe=E(S,J,R,P);S.onBeforeShadow(e,S,d,b,C,fe,X),e.renderBufferDirect(b,null,C,fe,S,X),S.onAfterShadow(e,S,d,b,C,fe,X)}}}else if(O.visible){let B=E(S,O,R,P);S.onBeforeShadow(e,S,d,b,C,B,null),e.renderBufferDirect(b,null,C,B,S,null),S.onAfterShadow(e,S,d,b,C,B,null)}}}let U=S.children;for(let C=0,O=U.length;C<O;C++)w(U[C],d,b,R,I,P)}function v(S){S.target.removeEventListener("dispose",v);for(let b in h){let R=h[b],I=S.target.uuid;if(I in R)R[I].dispose(),delete R[I]}}}function cx(e,t){function n(){let L=!1,ee=new dt,ae=null,ue=new dt(0,0,0,0);return{setMask:function(ge){if(ae!==ge&&!L)e.colorMask(ge,ge,ge,ge),ae=ge},setLocked:function(ge){L=ge},setClear:function(ge,he,_e,de,te){if(te===!0)ge*=de,he*=de,_e*=de;if(ee.set(ge,he,_e,de),ue.equals(ee)===!1)e.clearColor(ge,he,_e,de),ue.copy(ee)},reset:function(){L=!1,ae=null,ue.set(-1,0,0,0)}}}function i(){let L=!1,ee=!1,ae=null,ue=null,ge=null;return{setReversed:function(he){if(ee!==he){let _e=t.get("EXT_clip_control");if(he)_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT);else _e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT);ee=he;let de=ge;ge=null,this.setClear(de)}},getReversed:function(){return ee},setTest:function(he){if(he)Ee(e.DEPTH_TEST);else qe(e.DEPTH_TEST)},setMask:function(he){if(ae!==he&&!L)e.depthMask(he),ae=he},setFunc:function(he){if(ee)he=Xh[he];if(ue!==he){switch(he){case _h:e.depthFunc(e.NEVER);break;case vh:e.depthFunc(e.ALWAYS);break;case yh:e.depthFunc(e.LESS);break;case ho:e.depthFunc(e.LEQUAL);break;case Mh:e.depthFunc(e.EQUAL);break;case bh:e.depthFunc(e.GEQUAL);break;case Sh:e.depthFunc(e.GREATER);break;case wh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=he}},setLocked:function(he){L=he},setClear:function(he){if(ge!==he){if(ge=he,ee)he=1-he;e.clearDepth(he)}},reset:function(){L=!1,ae=null,ue=null,ge=null,ee=!1}}}function s(){let L=!1,ee=null,ae=null,ue=null,ge=null,he=null,_e=null,de=null,te=null;return{setTest:function(oe){if(!L)if(oe)Ee(e.STENCIL_TEST);else qe(e.STENCIL_TEST)},setMask:function(oe){if(ee!==oe&&!L)e.stencilMask(oe),ee=oe},setFunc:function(oe,Q,me){if(ae!==oe||ue!==Q||ge!==me)e.stencilFunc(oe,Q,me),ae=oe,ue=Q,ge=me},setOp:function(oe,Q,me){if(he!==oe||_e!==Q||de!==me)e.stencilOp(oe,Q,me),he=oe,_e=Q,de=me},setLocked:function(oe){L=oe},setClear:function(oe){if(te!==oe)e.clearStencil(oe),te=oe},reset:function(){L=!1,ee=null,ae=null,ue=null,ge=null,he=null,_e=null,de=null,te=null}}}let r=new n,a=new i,o=new s,l={},h=new WeakMap,u={},f={},c={},p=new WeakMap,y=[],T=null,x=!1,m=null,M=null,E=null,w=null,v=null,S=null,d=null,b=new Ie(0,0,0),R=0,I=!1,P=null,N=null,U=null,C=null,O=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,ne=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=ne>=1;else if(X.indexOf("OpenGL ES")!==-1)ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=ne>=2;let J=null,fe={},le=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ce=new dt().fromArray(le),xe=new dt().fromArray(ie);function be(L,ee,ae,ue){let ge=new Uint8Array(4),he=e.createTexture();e.bindTexture(L,he),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let _e=0;_e<ae;_e++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(ee,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,ge);else e.texImage2D(ee+_e,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ge);return he}let Ae={};Ae[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Ae[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ae[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(e.DEPTH_TEST),a.setFunc(ho),rt(!1),mt(oo),Ee(e.CULL_FACE),De(yi);function Ee(L){if(u[L]!==!0)e.enable(L),u[L]=!0}function qe(L){if(u[L]!==!1)e.disable(L),u[L]=!1}function We(L,ee){if(L===e.FRAMEBUFFER){if(c[e.DRAW_FRAMEBUFFER]===ee&&c[e.READ_FRAMEBUFFER]===ee)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ee),c[e.DRAW_FRAMEBUFFER]=ee,c[e.READ_FRAMEBUFFER]=ee,!0}if(c[L]===ee)return!1;return e.bindFramebuffer(L,ee),c[L]=ee,!0}function He(L){if(L===e.FRAMEBUFFER)L=e.DRAW_FRAMEBUFFER;return c[L]||null}function Qe(L,ee){let ae=y,ue=!1;if(L){if(ae=p.get(ee),ae===void 0)ae=[],p.set(ee,ae);let ge=L.textures;if(ae.length!==ge.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let he=0,_e=ge.length;he<_e;he++)ae[he]=e.COLOR_ATTACHMENT0+he;ae.length=ge.length,ue=!0}}else if(ae[0]!==e.BACK)ae[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(ae)}function Je(L){if(T!==L)return e.useProgram(L),T=L,!0;return!1}let lt={[is]:e.FUNC_ADD,[Qc]:e.FUNC_SUBTRACT,[eh]:e.FUNC_REVERSE_SUBTRACT};lt[th]=e.MIN,lt[nh]=e.MAX;let ut={[ih]:e.ZERO,[sh]:e.ONE,[rh]:e.SRC_COLOR,[oh]:e.SRC_ALPHA,[fh]:e.SRC_ALPHA_SATURATE,[uh]:e.DST_COLOR,[ch]:e.DST_ALPHA,[ah]:e.ONE_MINUS_SRC_COLOR,[lh]:e.ONE_MINUS_SRC_ALPHA,[dh]:e.ONE_MINUS_DST_COLOR,[hh]:e.ONE_MINUS_DST_ALPHA,[ph]:e.CONSTANT_COLOR,[mh]:e.ONE_MINUS_CONSTANT_COLOR,[gh]:e.CONSTANT_ALPHA,[xh]:e.ONE_MINUS_CONSTANT_ALPHA};function De(L,ee,ae,ue,ge,he,_e,de,te,oe){if(L===yi){if(x===!0)qe(e.BLEND),x=!1;return}if(x===!1)Ee(e.BLEND),x=!0;if(L!==jc){if(L!==m||oe!==I){if(M!==is||v!==is)e.blendEquation(e.FUNC_ADD),M=is,v=is;if(oe)switch(L){case Mi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ps:e.blendFunc(e.ONE,e.ONE);break;case lo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case co:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Oe("WebGLState: Invalid blending: ",L);break}else switch(L){case Mi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ps:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case lo:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case co:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",L);break}E=null,w=null,S=null,d=null,b.set(0,0,0),R=0,m=L,I=oe}return}if(ge=ge||ee,he=he||ae,_e=_e||ue,ee!==M||ge!==v)e.blendEquationSeparate(lt[ee],lt[ge]),M=ee,v=ge;if(ae!==E||ue!==w||he!==S||_e!==d)e.blendFuncSeparate(ut[ae],ut[ue],ut[he],ut[_e]),E=ae,w=ue,S=he,d=_e;if(de.equals(b)===!1||te!==R)e.blendColor(de.r,de.g,de.b,te),b.copy(de),R=te;m=L,I=!1}function Ze(L,ee){L.side===zt?qe(e.CULL_FACE):Ee(e.CULL_FACE);let ae=L.side===$t;if(ee)ae=!ae;rt(ae),L.blending===Mi&&L.transparent===!1?De(yi):De(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ue=L.stencilWrite;if(o.setTest(ue),ue)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);It(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function rt(L){if(P!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);P=L}}function mt(L){if(L!==Zc){if(Ee(e.CULL_FACE),L!==N)if(L===oo)e.cullFace(e.BACK);else if(L===Jc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else qe(e.CULL_FACE);N=L}function gt(L){if(L!==U){if(F)e.lineWidth(L);U=L}}function It(L,ee,ae){if(L){if(Ee(e.POLYGON_OFFSET_FILL),C!==ee||O!==ae){if(C=ee,O=ae,a.getReversed())ee=-ee,ae=-ae;e.polygonOffset(ee,ae)}}else qe(e.POLYGON_OFFSET_FILL)}function Jt(L){if(L)Ee(e.SCISSOR_TEST);else qe(e.SCISSOR_TEST)}function G(L){if(L===void 0)L=e.TEXTURE0+B-1;if(J!==L)e.activeTexture(L),J=L}function Kt(L,ee,ae){if(ae===void 0)if(J===null)ae=e.TEXTURE0+B-1;else ae=J;let ue=fe[ae];if(ue===void 0)ue={type:void 0,texture:void 0},fe[ae]=ue;if(ue.type!==L||ue.texture!==ee){if(J!==ae)e.activeTexture(ae),J=ae;e.bindTexture(L,ee||Ae[L]),ue.type=L,ue.texture=ee}}function nt(){let L=fe[J];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function St(){try{e.compressedTexImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Me(){try{e.compressedTexImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function ct(){try{e.texSubImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Ue(){try{e.texSubImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Be(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function Pt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function _(){try{e.texStorage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function g(){try{e.texStorage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function D(){try{e.texImage2D(...arguments)}catch(L){Oe("WebGLState:",L)}}function z(){try{e.texImage3D(...arguments)}catch(L){Oe("WebGLState:",L)}}function k(L){if(f[L]!==void 0)return f[L];else return e.getParameter(L)}function q(L,ee){if(f[L]!==ee)e.pixelStorei(L,ee),f[L]=ee}function re(L){if(ce.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),ce.copy(L)}function W(L){if(xe.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),xe.copy(L)}function Y(L,ee){let ae=h.get(ee);if(ae===void 0)ae=new WeakMap,h.set(ee,ae);let ue=ae.get(L);if(ue===void 0)ue=e.getUniformBlockIndex(ee,L.name),e.uniformBlockBinding(ee,ue,ue),ae.set(L,ue)}function j(L,ee,ae){let ge=h.get(ee).get(L);if(l[ge]!==ae)e.bindBufferBase(e.UNIFORM_BUFFER,ge,ae),l[ge]=ae}function pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},f={},J=null,fe={},c={},l={},p=new WeakMap,y=[],T=null,x=!1,m=null,M=null,E=null,w=null,v=null,S=null,d=null,b=new Ie(0,0,0),R=0,I=!1,P=null,N=null,U=null,C=null,O=null,ce.set(0,0,e.canvas.width,e.canvas.height),xe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:qe,bindFramebuffer:We,getBoundFramebuffer:He,drawBuffers:Qe,useProgram:Je,setBlending:De,setMaterial:Ze,setFlipSided:rt,setCullFace:mt,setLineWidth:gt,setPolygonOffset:It,setScissorTest:Jt,activeTexture:G,bindTexture:Kt,unbindTexture:nt,compressedTexImage2D:St,compressedTexImage3D:Me,texImage2D:D,texImage3D:z,pixelStorei:q,getParameter:k,updateUBOMapping:Y,uniformBlockBinding:j,texStorage2D:_,texStorage3D:g,texSubImage2D:ct,texSubImage3D:Ue,compressedTexSubImage2D:Be,compressedTexSubImage3D:Pt,scissor:re,viewport:W,reset:pe}}function hx(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ge,u=new WeakMap,f=new Set,c,p=new WeakMap,y=new Set,T=new FinalizationRegistry((_)=>y.delete(_)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(_){}function m(_,g){return x?new OffscreenCanvas(_,g):Is("canvas")}function M(_,g,D){let z=1,k=Pt(_);if(k.width>D||k.height>D)z=D/Math.max(k.width,k.height);if(z<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let q=Math.floor(z*k.width),re=Math.floor(z*k.height);if(c===void 0)c=m(q,re);let W=g?m(q,re):c;return W.width=q,W.height=re,W.getContext("2d").drawImage(_,0,0,q,re),Fe("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+q+"x"+re+")."),W}else{if("data"in _)Fe("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+").");return _}return _}function E(_){if(_.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return _.generateMipmaps}function w(_){e.generateMipmap(_)}function v(_){if(_.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(_.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(_,g,D,z,k,q=!1){if(_!==null){if(e[_]!==void 0)return e[_];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let re;if(z){if(re=t.get("EXT_texture_norm16"),!re)Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let W=g;if(g===e.RED){if(D===e.FLOAT)W=e.R32F;if(D===e.HALF_FLOAT)W=e.R16F;if(D===e.UNSIGNED_BYTE)W=e.R8;if(D===e.UNSIGNED_SHORT&&re)W=re.R16_EXT;if(D===e.SHORT&&re)W=re.R16_SNORM_EXT}if(g===e.RED_INTEGER){if(D===e.UNSIGNED_BYTE)W=e.R8UI;if(D===e.UNSIGNED_SHORT)W=e.R16UI;if(D===e.UNSIGNED_INT)W=e.R32UI;if(D===e.BYTE)W=e.R8I;if(D===e.SHORT)W=e.R16I;if(D===e.INT)W=e.R32I}if(g===e.RG){if(D===e.FLOAT)W=e.RG32F;if(D===e.HALF_FLOAT)W=e.RG16F;if(D===e.UNSIGNED_BYTE)W=e.RG8;if(D===e.UNSIGNED_SHORT&&re)W=re.RG16_EXT;if(D===e.SHORT&&re)W=re.RG16_SNORM_EXT}if(g===e.RG_INTEGER){if(D===e.UNSIGNED_BYTE)W=e.RG8UI;if(D===e.UNSIGNED_SHORT)W=e.RG16UI;if(D===e.UNSIGNED_INT)W=e.RG32UI;if(D===e.BYTE)W=e.RG8I;if(D===e.SHORT)W=e.RG16I;if(D===e.INT)W=e.RG32I}if(g===e.RGB_INTEGER){if(D===e.UNSIGNED_BYTE)W=e.RGB8UI;if(D===e.UNSIGNED_SHORT)W=e.RGB16UI;if(D===e.UNSIGNED_INT)W=e.RGB32UI;if(D===e.BYTE)W=e.RGB8I;if(D===e.SHORT)W=e.RGB16I;if(D===e.INT)W=e.RGB32I}if(g===e.RGBA_INTEGER){if(D===e.UNSIGNED_BYTE)W=e.RGBA8UI;if(D===e.UNSIGNED_SHORT)W=e.RGBA16UI;if(D===e.UNSIGNED_INT)W=e.RGBA32UI;if(D===e.BYTE)W=e.RGBA8I;if(D===e.SHORT)W=e.RGBA16I;if(D===e.INT)W=e.RGBA32I}if(g===e.RGB){if(D===e.UNSIGNED_SHORT&&re)W=re.RGB16_EXT;if(D===e.SHORT&&re)W=re.RGB16_SNORM_EXT;if(D===e.UNSIGNED_INT_5_9_9_9_REV)W=e.RGB9_E5;if(D===e.UNSIGNED_INT_10F_11F_11F_REV)W=e.R11F_G11F_B10F}if(g===e.RGBA){let Y=q?il:je.getTransfer(k);if(D===e.FLOAT)W=e.RGBA32F;if(D===e.HALF_FLOAT)W=e.RGBA16F;if(D===e.UNSIGNED_BYTE)W=Y===pt?e.SRGB8_ALPHA8:e.RGBA8;if(D===e.UNSIGNED_SHORT&&re)W=re.RGBA16_EXT;if(D===e.SHORT&&re)W=re.RGBA16_SNORM_EXT;if(D===e.UNSIGNED_SHORT_4_4_4_4)W=e.RGBA4;if(D===e.UNSIGNED_SHORT_5_5_5_1)W=e.RGB5_A1}if(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)t.get("EXT_color_buffer_float");return W}function d(_,g){let D;if(_){if(g===null||g===ii||g===Si)D=e.DEPTH24_STENCIL8;else if(g===An)D=e.DEPTH32F_STENCIL8;else if(g===Us)D=e.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===ii||g===Si)D=e.DEPTH_COMPONENT24;else if(g===An)D=e.DEPTH_COMPONENT32F;else if(g===Us)D=e.DEPTH_COMPONENT16;return D}function b(_,g){if(E(_)===!0||_.isFramebufferTexture&&_.minFilter!==en&&_.minFilter!==At)return Math.log2(Math.max(g.width,g.height))+1;else if(_.mipmaps.length>0)return _.mipmaps.length;else if(_.isCompressedTexture&&Array.isArray(_.image))return g.mipmaps.length;else return 1}function R(_){let g=new WeakRef(_);i.get(_).__ref=g,y.add(g),T.register(_,g,g)}function I(_){let g=i.get(_).__ref;if(g===void 0)return;y.delete(g),T.unregister(g)}function P(_){U(_.target)}function N(_){C(_.target)}function U(_){if(_.removeEventListener("dispose",P),I(_),B(_),_.isVideoTexture)u.delete(_);if(_.isHTMLTexture)f.delete(_)}function C(_){_.removeEventListener("dispose",N),I(_),ne(_)}function O(){for(let _ of y){let g=_.deref();if(g===void 0)continue;if(g.isRenderTarget===!0)C(g);else U(g)}y.clear(),f.clear()}function B(_){let g=i.get(_);if(g.__webglInit===void 0)return;let D=_.source,z=p.get(D);if(z){let k=z[g.__cacheKey];if(k.usedTimes--,k.usedTimes===0)F(_);if(Object.keys(z).length===0)p.delete(D)}i.remove(_)}function F(_){let g=i.get(_);e.deleteTexture(g.__webglTexture);let D=_.source,z=p.get(D);delete z[g.__cacheKey],a.memory.textures--}function ne(_){let g=i.get(_);if(g.__depthDisposeCallback)g.__depthDisposeCallback();let D=_.depthTexture;if(D&&D.renderTarget===_)U(D);if(_.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(g.__webglFramebuffer[k]))for(let q=0;q<g.__webglFramebuffer[k].length;q++)e.deleteFramebuffer(g.__webglFramebuffer[k][q]);else e.deleteFramebuffer(g.__webglFramebuffer[k]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[k])}else{if(Array.isArray(g.__webglFramebuffer))for(let k=0;k<g.__webglFramebuffer.length;k++)e.deleteFramebuffer(g.__webglFramebuffer[k]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let k=0;k<g.__webglColorRenderbuffer.length;k++)if(g.__webglColorRenderbuffer[k])e.deleteRenderbuffer(g.__webglColorRenderbuffer[k])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let z=_.textures;for(let k=0,q=z.length;k<q;k++){let re=i.get(z[k]);if(re.__webglTexture)e.deleteTexture(re.__webglTexture),a.memory.textures--;i.remove(z[k])}i.remove(_)}let X=0;function J(){X=0}function fe(){return X}function le(_){X=_}function ie(){let _=X;if(_>=s.maxTextures)Fe("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,_}function ce(_){let g=[];return g.push(_.wrapS),g.push(_.wrapT),g.push(_.wrapR||0),g.push(_.magFilter),g.push(_.minFilter),g.push(_.anisotropy),g.push(_.internalFormat),g.push(_.format),g.push(_.type),g.push(_.generateMipmaps),g.push(_.mipmapsAutoUpdate),g.push(_.premultiplyAlpha),g.push(_.flipY),g.push(_.unpackAlignment),g.push(_.colorSpace),g.join()}function xe(_,g){let D=i.get(_);if(_.isVideoTexture)Ue(_);if(_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&D.__version!==_.version){let z=_.image;if(z===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{De(D,_,g);return}}else if(_.isExternalTexture)D.__webglTexture=_.sourceTexture?_.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,D.__webglTexture,e.TEXTURE0+g)}function be(_,g){let D=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&D.__version!==_.version){De(D,_,g);return}else if(_.isExternalTexture)D.__webglTexture=_.sourceTexture?_.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,D.__webglTexture,e.TEXTURE0+g)}function Ae(_,g){let D=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&D.__version!==_.version){De(D,_,g);return}n.bindTexture(e.TEXTURE_3D,D.__webglTexture,e.TEXTURE0+g)}function Ee(_,g){let D=i.get(_);if(_.version>0&&D.__version!==_.version){Ze(D,_,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+g)}let qe={[ss]:e.REPEAT,[Wr]:e.CLAMP_TO_EDGE,[Rh]:e.MIRRORED_REPEAT},We={[en]:e.NEAREST,[Vr]:e.NEAREST_MIPMAP_NEAREST,[_o]:e.NEAREST_MIPMAP_LINEAR,[At]:e.LINEAR,[Ch]:e.LINEAR_MIPMAP_NEAREST,[Tn]:e.LINEAR_MIPMAP_LINEAR},He={[Oh]:e.NEVER,[al]:e.ALWAYS,[Bh]:e.LESS,[sl]:e.LEQUAL,[zh]:e.EQUAL,[rl]:e.GEQUAL,[kh]:e.GREATER,[Hh]:e.NOTEQUAL};function Qe(_,g){let{magFilter:D,minFilter:z}=g;if(g.type===An&&g.format!==wi&&g.format!==kn&&t.has("OES_texture_float_linear")===!1){if(D!==en||z!==en&&z!==Vr)wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");D=en,z=z!==en&&z!==At&&g.mipmaps.length>0?Vr:en}if(e.texParameteri(_,e.TEXTURE_WRAP_S,qe[g.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,qe[g.wrapT]),_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)e.texParameteri(_,e.TEXTURE_WRAP_R,qe[g.wrapR]);if(e.texParameteri(_,e.TEXTURE_MAG_FILTER,We[D]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,We[z]),g.compareFunction)e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,He[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===en)return;if(g.minFilter!==_o&&g.minFilter!==Tn)return;if(g.type===An&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(_,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Je(_,g){let D=!1;if(_.__webglInit===void 0)_.__webglInit=!0,g.addEventListener("dispose",P),R(g);let z=g.source,k=p.get(z);if(k===void 0)k={},p.set(z,k);let q=ce(g);if(q!==_.__cacheKey){if(k[q]===void 0)k[q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,D=!0;k[q].usedTimes++;let re=k[_.__cacheKey];if(re!==void 0){if(k[_.__cacheKey].usedTimes--,re.usedTimes===0)F(g)}_.__cacheKey=q,_.__webglTexture=k[q].texture}return D}function lt(_,g,D){return Math.floor(Math.floor(_/D)/g)}function ut(_,g,D,z){let q=_.updateRanges;if(q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,D,z,g.data);else{q.sort((pe,L)=>pe.start-L.start);let re=0;for(let pe=1;pe<q.length;pe++){let L=q[re],ee=q[pe],ae=L.start+L.count,ue=lt(ee.start,g.width,4),ge=lt(L.start,g.width,4);if(ee.start<=ae+1&&ue===ge&&lt(ee.start+ee.count-1,g.width,4)===ue)L.count=Math.max(L.count,ee.start+ee.count-L.start);else++re,q[re]=ee}q.length=re+1;let W=n.getParameter(e.UNPACK_ROW_LENGTH),Y=n.getParameter(e.UNPACK_SKIP_PIXELS),j=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let pe=0,L=q.length;pe<L;pe++){let ee=q[pe],ae=Math.floor(ee.start/4),ue=Math.ceil(ee.count/4),ge=ae%g.width,he=Math.floor(ae/g.width),_e=ue,de=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(e.UNPACK_SKIP_ROWS,he),n.texSubImage2D(e.TEXTURE_2D,0,ge,he,_e,1,D,z,g.data)}_.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,W),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Y),n.pixelStorei(e.UNPACK_SKIP_ROWS,j)}}function De(_,g,D){let z=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)z=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)z=e.TEXTURE_3D;let k=Je(_,g),q=g.source;n.bindTexture(z,_.__webglTexture,e.TEXTURE0+D);let re=i.get(q);if(q.version!==re.__version||k===!0){if(n.activeTexture(e.TEXTURE0+D),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let de=je.getPrimaries(je.workingColorSpace),te=g.colorSpace===Ti?null:je.getPrimaries(g.colorSpace),oe=g.colorSpace===Ti||de===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}n.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment);let Y=M(g.image,!1,s.maxTextureSize);Y=Be(g,Y);let j=r.convert(g.format,g.colorSpace),pe=r.convert(g.type),L=S(g.internalFormat,j,pe,g.normalized,g.colorSpace,g.isVideoTexture);Qe(z,g);let ee,ae=g.mipmaps,ue=g.isVideoTexture!==!0,ge=re.__version===void 0||k===!0,he=q.dataReady,_e=b(g,Y);if(g.isDepthTexture){if(L=d(g.format===kn,g.type),ge)if(ue)n.texStorage2D(e.TEXTURE_2D,1,L,Y.width,Y.height);else n.texImage2D(e.TEXTURE_2D,0,L,Y.width,Y.height,0,j,pe,null)}else if(g.isDataTexture)if(ae.length>0){if(ue&&ge)n.texStorage2D(e.TEXTURE_2D,_e,L,ae[0].width,ae[0].height);for(let de=0,te=ae.length;de<te;de++)if(ee=ae[de],ue){if(he)n.texSubImage2D(e.TEXTURE_2D,de,0,0,ee.width,ee.height,j,pe,ee.data)}else n.texImage2D(e.TEXTURE_2D,de,L,ee.width,ee.height,0,j,pe,ee.data);g.generateMipmaps=!1}else if(ue){if(ge)n.texStorage2D(e.TEXTURE_2D,_e,L,Y.width,Y.height);if(he)ut(g,Y,j,pe)}else n.texImage2D(e.TEXTURE_2D,0,L,Y.width,Y.height,0,j,pe,Y.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(ue&&ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,_e,L,ae[0].width,ae[0].height,Y.depth);for(let de=0,te=ae.length;de<te;de++)if(ee=ae[de],g.format!==qt)if(j!==null)if(ue){if(he)if(g.layerUpdates.size>0){let oe=Nl(ee.width,ee.height,g.format,g.type);for(let Q of g.layerUpdates){let me=ee.data.subarray(Q*oe/ee.data.BYTES_PER_ELEMENT,(Q+1)*oe/ee.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,Q,ee.width,ee.height,1,j,me)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,Y.depth,j,ee.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,L,ee.width,ee.height,Y.depth,0,ee.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(he)n.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,Y.depth,j,pe,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,de,L,ee.width,ee.height,Y.depth,0,j,pe,ee.data);if(g.layerUpdates.size>0)g.clearLayerUpdates()}else{if(ue&&ge)n.texStorage2D(e.TEXTURE_2D,_e,L,ae[0].width,ae[0].height);for(let de=0,te=ae.length;de<te;de++)if(ee=ae[de],g.format!==qt)if(j!==null)if(ue){if(he)n.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,ee.width,ee.height,j,ee.data)}else n.compressedTexImage2D(e.TEXTURE_2D,de,L,ee.width,ee.height,0,ee.data);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(he)n.texSubImage2D(e.TEXTURE_2D,de,0,0,ee.width,ee.height,j,pe,ee.data)}else n.texImage2D(e.TEXTURE_2D,de,L,ee.width,ee.height,0,j,pe,ee.data)}else if(g.isDataArrayTexture)if(ue){if(ge)n.texStorage3D(e.TEXTURE_2D_ARRAY,_e,L,Y.width,Y.height,Y.depth);if(he)if(g.layerUpdates.size>0){let de=Nl(Y.width,Y.height,g.format,g.type);for(let te of g.layerUpdates){let oe=Y.data.subarray(te*de/Y.data.BYTES_PER_ELEMENT,(te+1)*de/Y.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,te,Y.width,Y.height,1,j,pe,oe)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,j,pe,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,Y.width,Y.height,Y.depth,0,j,pe,Y.data);else if(g.isData3DTexture)if(ue){if(ge)n.texStorage3D(e.TEXTURE_3D,_e,L,Y.width,Y.height,Y.depth);if(he)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,j,pe,Y.data)}else n.texImage3D(e.TEXTURE_3D,0,L,Y.width,Y.height,Y.depth,0,j,pe,Y.data);else if(g.isFramebufferTexture){if(ge)if(ue)n.texStorage2D(e.TEXTURE_2D,_e,L,Y.width,Y.height);else{let de=Y.width,te=Y.height;for(let oe=0;oe<_e;oe++)n.texImage2D(e.TEXTURE_2D,oe,L,de,te,0,j,pe,null),de>>=1,te>>=1}}else if(g.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable")de.setAttribute("content","drawable");if(!Y.hasAttribute("drawable"))Y.setAttribute("drawable","");if(Y.parentNode!==de){de.appendChild(Y),f.add(g),de.onpaint=(me)=>{let Te=me.changedElements;for(let Ve of f)if(Te.includes(Ve.image))Ve.needsUpdate=!0},de.requestPaint();return}let te;try{te=de.getElementImageDefaultSize(Y)}catch(me){if(me.name!=="InvalidStateError")throw me;de.requestPaint();return}let oe=Math.ceil(te.width),Q=Math.ceil(te.height);if(oe===0||Q===0)return;if(ge||_.__width!==oe||_.__height!==Q)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,oe,Q,0,e.RGBA,e.UNSIGNED_BYTE,null),_.__width=oe,_.__height=Q;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Y,{width:oe,height:Q}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&ge){let de=Pt(ae[0]);n.texStorage2D(e.TEXTURE_2D,_e,L,de.width,de.height)}for(let de=0,te=ae.length;de<te;de++)if(ee=ae[de],ue){if(he)n.texSubImage2D(e.TEXTURE_2D,de,0,0,j,pe,ee)}else n.texImage2D(e.TEXTURE_2D,de,L,j,pe,ee);g.generateMipmaps=!1}else if(ue){if(ge){let de=Pt(Y);n.texStorage2D(e.TEXTURE_2D,_e,L,de.width,de.height)}if(he)n.texSubImage2D(e.TEXTURE_2D,0,0,0,j,pe,Y)}else n.texImage2D(e.TEXTURE_2D,0,L,j,pe,Y);if(E(g)&&g.mipmapsAutoUpdate===!0)w(z);if(re.__version=q.version,g.onUpdate)g.onUpdate(g)}_.__version=g.version}function Ze(_,g,D){if(g.image.length!==6)return;let z=Je(_,g),k=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+D);let q=i.get(k);if(k.version!==q.__version||z===!0){n.activeTexture(e.TEXTURE0+D);let re=je.getPrimaries(je.workingColorSpace),W=g.colorSpace===Ti?null:je.getPrimaries(g.colorSpace),Y=g.colorSpace===Ti||re===W?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let j=g.isCompressedTexture||g.image[0].isCompressedTexture,pe=g.image[0]&&g.image[0].isDataTexture,L=[];for(let Q=0;Q<6;Q++){if(!j&&!pe)L[Q]=M(g.image[Q],!0,s.maxCubemapSize);else L[Q]=pe?g.image[Q].image:g.image[Q];L[Q]=Be(g,L[Q])}let ee=L[0],ae=r.convert(g.format,g.colorSpace),ue=r.convert(g.type),ge=S(g.internalFormat,ae,ue,g.normalized,g.colorSpace),he=g.isVideoTexture!==!0,_e=q.__version===void 0||z===!0,de=k.dataReady,te=b(g,ee);Qe(e.TEXTURE_CUBE_MAP,g);let oe;if(g.isDepthTexture){if(ge=d(g.format===kn,g.type),_e)if(he)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ge,ee.width,ee.height);else for(let Q=0;Q<6;Q++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ge,ee.width,ee.height,0,ae,ue,null)}else if(j){if(he&&_e)n.texStorage2D(e.TEXTURE_CUBE_MAP,te,ge,ee.width,ee.height);for(let Q=0;Q<6;Q++){oe=L[Q].mipmaps;for(let me=0;me<oe.length;me++){let Te=oe[me];if(g.format!==qt)if(ae!==null)if(he){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,Te.width,Te.height,ae,Te.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,ge,Te.width,Te.height,0,Te.data);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(he){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,0,0,Te.width,Te.height,ae,ue,Te.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me,ge,Te.width,Te.height,0,ae,ue,Te.data)}}}else{if(oe=g.mipmaps,he&&_e){if(oe.length>0)te++;let Q=Pt(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,te,ge,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(pe){if(he){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,L[Q].width,L[Q].height,ae,ue,L[Q].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ge,L[Q].width,L[Q].height,0,ae,ue,L[Q].data);for(let me=0;me<oe.length;me++){let Ve=oe[me].image[Q].image;if(he){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,Ve.width,Ve.height,ae,ue,Ve.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,ge,Ve.width,Ve.height,0,ae,ue,Ve.data)}}else{if(he){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ae,ue,L[Q])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ge,ae,ue,L[Q]);for(let me=0;me<oe.length;me++){let Te=oe[me];if(he){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,0,0,ae,ue,Te.image[Q])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,me+1,ge,ae,ue,Te.image[Q])}}}if(E(g)&&g.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(q.__version=k.version,g.onUpdate)g.onUpdate(g)}_.__version=g.version}function rt(_,g,D,z,k,q){let re=r.convert(D.format,D.colorSpace),W=r.convert(D.type),Y=S(D.internalFormat,re,W,D.normalized,D.colorSpace),j=i.get(g),pe=i.get(D);if(pe.__renderTarget=g,!j.__hasExternalTextures){let L=Math.max(1,g.width>>q),ee=Math.max(1,g.height>>q);if(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)n.texImage3D(k,q,Y,L,ee,g.depth,0,re,W,null);else n.texImage2D(k,q,Y,L,ee,0,re,W,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,_),ct(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,k,pe.__webglTexture,0,Me(g));else if(k===e.TEXTURE_2D||k>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,z,k,pe.__webglTexture,q);n.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(_,g,D){if(e.bindRenderbuffer(e.RENDERBUFFER,_),g.depthBuffer){let z=g.depthTexture,k=z&&z.isDepthTexture?z.type:null,q=d(g.stencilBuffer,k),re=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ct(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(g),q,g.width,g.height);else if(D)e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(g),q,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,q,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,_)}else{let z=g.textures;for(let k=0;k<z.length;k++){let q=z[k],re=r.convert(q.format,q.colorSpace),W=r.convert(q.type),Y=S(q.internalFormat,re,W,q.normalized,q.colorSpace);if(ct(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me(g),Y,g.width,g.height);else if(D)e.renderbufferStorageMultisample(e.RENDERBUFFER,Me(g),Y,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function gt(_,g,D){let z=g.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,_),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=i.get(g.depthTexture);k.__renderTarget=g;let q=z?g.depthTexture.image[0]:g.depthTexture.image;if(!k.__webglTexture||q.width!==g.width||q.height!==g.height)q.width=g.width,q.height=g.height,g.depthTexture.needsUpdate=!0;if(z)Ee(g.depthTexture,0);else xe(g.depthTexture,0);let re=k.__webglTexture,W=Me(g),Y=z?e.TEXTURE_CUBE_MAP_POSITIVE_X+D:e.TEXTURE_2D,j=g.depthTexture.format===kn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(g.depthTexture.format===wi)if(ct(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Y,re,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,j,Y,re,0);else if(g.depthTexture.format===kn)if(ct(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Y,re,0,W);else e.framebufferTexture2D(e.FRAMEBUFFER,j,Y,re,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(_){let g=i.get(_),D=_.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==_.depthTexture){let z=_.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(z){let k=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,z.removeEventListener("dispose",k)};z.addEventListener("dispose",k),g.__depthDisposeCallback=k}g.__boundDepthTexture=z}if(_.depthTexture&&!g.__autoAllocateDepthBuffer)if(D)for(let z=0;z<6;z++)gt(g.__webglFramebuffer[z],_,z);else if(_.texture.mipmaps.length>0)gt(g.__webglFramebuffer[0],_,0);else gt(g.__webglFramebuffer,_,0);else if(D){g.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[z]),g.__webglDepthbuffer[z]===void 0)g.__webglDepthbuffer[z]=e.createRenderbuffer(),mt(g.__webglDepthbuffer[z],_,!1);else{let k=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,k,e.RENDERBUFFER,q)}}else{if(_.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),mt(g.__webglDepthbuffer,_,!1);else{let k=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,k,e.RENDERBUFFER,q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Jt(_,g,D){let z=i.get(_);if(g!==void 0)rt(z.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(D!==void 0)It(_)}function G(_){let g=_.texture,D=i.get(_),z=i.get(g);_.addEventListener("dispose",N),R(_);let k=_.textures,q=_.isWebGLCubeRenderTarget===!0,re=k.length>1;if(!re){if(z.__webglTexture===void 0)z.__webglTexture=e.createTexture();z.__version=g.version,a.memory.textures++}if(q){D.__webglFramebuffer=[];for(let W=0;W<6;W++)if(g.mipmaps.length>0){D.__webglFramebuffer[W]=[];for(let Y=0;Y<g.mipmaps.length;Y++)D.__webglFramebuffer[W][Y]=e.createFramebuffer()}else D.__webglFramebuffer[W]=e.createFramebuffer()}else{if(g.mipmaps.length>0){D.__webglFramebuffer=[];for(let W=0;W<g.mipmaps.length;W++)D.__webglFramebuffer[W]=e.createFramebuffer()}else D.__webglFramebuffer=e.createFramebuffer();if(re)for(let W=0,Y=k.length;W<Y;W++){let j=i.get(k[W]);if(j.__webglTexture===void 0)j.__webglTexture=e.createTexture(),a.memory.textures++}if(_.samples>0&&ct(_)===!1){D.__webglMultisampledFramebuffer=e.createFramebuffer(),D.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let W=0;W<k.length;W++){let Y=k[W];D.__webglColorRenderbuffer[W]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,D.__webglColorRenderbuffer[W]);let j=r.convert(Y.format,Y.colorSpace),pe=r.convert(Y.type),L=S(Y.internalFormat,j,pe,Y.normalized,Y.colorSpace,_.isXRRenderTarget===!0),ee=Me(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,ee,L,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,D.__webglColorRenderbuffer[W])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer)D.__webglDepthRenderbuffer=e.createRenderbuffer(),mt(D.__webglDepthRenderbuffer,_,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),Qe(e.TEXTURE_CUBE_MAP,g);for(let W=0;W<6;W++)if(g.mipmaps.length>0)for(let Y=0;Y<g.mipmaps.length;Y++)rt(D.__webglFramebuffer[W][Y],_,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Y);else rt(D.__webglFramebuffer[W],_,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);if(E(g))w(e.TEXTURE_CUBE_MAP);else if(g.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1);n.unbindTexture()}else if(re){for(let W=0,Y=k.length;W<Y;W++){let j=k[W],pe=i.get(j),L=e.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)L=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(L,pe.__webglTexture),Qe(L,j),rt(D.__webglFramebuffer,_,j,e.COLOR_ATTACHMENT0+W,L,0),E(j))w(L)}n.unbindTexture()}else{let W=e.TEXTURE_2D;if(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)W=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(W,z.__webglTexture),Qe(W,g),g.mipmaps.length>0)for(let Y=0;Y<g.mipmaps.length;Y++)rt(D.__webglFramebuffer[Y],_,g,e.COLOR_ATTACHMENT0,W,Y);else rt(D.__webglFramebuffer,_,g,e.COLOR_ATTACHMENT0,W,0);if(E(g))w(W);else if(g.mipmaps.length>0)e.texParameteri(W,e.TEXTURE_MAX_LEVEL,g.mipmaps.length-1);n.unbindTexture()}if(_.depthBuffer)It(_)}function Kt(_){let g=_.textures;for(let D=0,z=g.length;D<z;D++){let k=g[D];if(E(k)&&k.mipmapsAutoUpdate===!0){let q=v(_),re=i.get(k).__webglTexture;n.bindTexture(q,re),w(q),n.unbindTexture()}}}let nt=[];function St(_){if(_.samples>0){if(ct(_)===!1){let{textures:g,width:D,height:z}=_,k=e.COLOR_BUFFER_BIT,q=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=i.get(_),W=g.length>1;if(W)for(let j=0;j<g.length;j++)n.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let j=0;j<g.length;j++){if(_.resolveDepthBuffer){if(_.depthBuffer)k|=e.DEPTH_BUFFER_BIT;if(_.stencilBuffer&&_.resolveStencilBuffer)k|=e.STENCIL_BUFFER_BIT}if(W){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,re.__webglColorRenderbuffer[j]);let pe=i.get(g[j]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,pe,0)}if(e.blitFramebuffer(0,0,D,z,0,0,D,z,k,e.NEAREST),l===!0){if(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+j),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1)nt.push(q);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),W)for(let j=0;j<g.length;j++){n.bindFramebuffer(e.FRAMEBUFFER,re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,re.__webglColorRenderbuffer[j]);let pe=i.get(g[j]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,pe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let g=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Me(_){return Math.min(s.maxSamples,_.samples)}function ct(_){let g=i.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ue(_){let g=a.render.frame;if(u.get(_)!==g)u.set(_,g),_.update()}function Be(_,g){let{colorSpace:D,format:z,type:k}=_;if(_.isCompressedTexture===!0||_.isVideoTexture===!0)return g;if(D!==nl&&D!==Ti)if(je.getTransfer(D)===pt){if(z!==qt||k!==gn)Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Oe("WebGLTextures: Unsupported texture color space:",D);return g}function Pt(_){if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement)h.width=_.naturalWidth||_.width,h.height=_.naturalHeight||_.height;else if(typeof VideoFrame<"u"&&_ instanceof VideoFrame)h.width=_.displayWidth,h.height=_.displayHeight;else h.width=_.width,h.height=_.height;return h}this.allocateTextureUnit=ie,this.resetTextureUnits=J,this.getTextureUnits=fe,this.setTextureUnits=le,this.setTexture2D=xe,this.setTexture2DArray=be,this.setTexture3D=Ae,this.setTextureCube=Ee,this.rebindTextures=Jt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ct,this.dispose=O}function ux(e,t){function n(i,s=Ti){let r,a=je.getTransfer(s);if(i===gn)return e.UNSIGNED_BYTE;if(i===yo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Mo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ih)return e.BYTE;if(i===Ph)return e.SHORT;if(i===Us)return e.UNSIGNED_SHORT;if(i===vo)return e.INT;if(i===ii)return e.UNSIGNED_INT;if(i===An)return e.FLOAT;if(i===rn)return e.HALF_FLOAT;if(i===Nh)return e.ALPHA;if(i===Uh)return e.RGB;if(i===qt)return e.RGBA;if(i===wi)return e.DEPTH_COMPONENT;if(i===kn)return e.DEPTH_STENCIL;if(i===Xr)return e.RED;if(i===bo)return e.RED_INTEGER;if(i===Ei)return e.RG;if(i===So)return e.RG_INTEGER;if(i===wo)return e.RGBA_INTEGER;if(i===qr||i===Yr||i===$r||i===Zr)if(a===pt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===To||i===Ao||i===Ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===Io||i===Po||i===Lo||i===Do||i===Jr||i===No)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Co||i===Io)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lo)return r.COMPRESSED_R11_EAC;if(i===Do)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Ho||i===Go||i===Wo||i===Vo||i===Xo||i===qo||i===Yo||i===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ho)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===Jo||i===Ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jo||i===Qo||i===Kr||i===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Si)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`;class zu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Gs(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ku extends Hn{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,u=null,f=null,c=null,p=null,y=typeof XRWebGLBinding<"u",T=new zu,x={},m=t.getContextAttributes(),M=null,E=null,w=[],v=[],S=new Ge,d=null,b=null,R=new Wt;R.viewport=new dt;let I=new Wt;I.viewport=new dt;let P=[R,I],N=new Pl,U=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=w[ie];if(ce===void 0)ce=new Bs,w[ie]=ce;return ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=w[ie];if(ce===void 0)ce=new Bs,w[ie]=ce;return ce.getGripSpace()},this.getHand=function(ie){let ce=w[ie];if(ce===void 0)ce=new Bs,w[ie]=ce;return ce.getHandSpace()};function O(ie){let ce=v.indexOf(ie.inputSource);if(ce===-1)return;let xe=w[ce];if(xe!==void 0)xe.update(ie.inputSource,ie.frame,l||r),xe.dispatchEvent({type:ie.type,data:ie.inputSource})}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",F);for(let ie=0;ie<w.length;ie++){let ce=v[ie];if(ce===null)continue;v[ie]=null,w[ie].disconnect(ce)}U=null,C=null,T.reset();for(let ie in x)delete x[ie];if(e.setRenderTarget(M),c=null,f=null,u=null,i=null,E=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(d),e.setSize(S.width,S.height,!1),b!==null){let ie=b.camera;ie.fov=b.fov,ie.zoom=b.zoom,ie.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){if(s=ie,n.isPresenting===!0)Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){if(a=ie,n.isPresenting===!0)Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:c},this.getBinding=function(){if(u===null&&y)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ie){if(i=ie,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0)await t.makeXRCompatible();if(d=e.getPixelRatio(),e.getSize(S),!(y&&("createProjectionLayer"in XRWebGLBinding.prototype))){let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),E=new an(c.framebufferWidth,c.framebufferHeight,{format:qt,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let xe=null,be=null,Ae=null;if(m.depth)Ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?kn:wi,be=m.stencil?Si:ii;let Ee={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ee),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new an(f.textureWidth,f.textureHeight,{format:qt,type:gn,depthTexture:new ri(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function F(ie){for(let ce=0;ce<ie.removed.length;ce++){let xe=ie.removed[ce],be=v.indexOf(xe);if(be>=0)v[be]=null,w[be].disconnect(xe)}for(let ce=0;ce<ie.added.length;ce++){let xe=ie.added[ce],be=v.indexOf(xe);if(be===-1){for(let Ee=0;Ee<w.length;Ee++)if(Ee>=v.length){v.push(xe),be=Ee;break}else if(v[Ee]===null){v[Ee]=xe,be=Ee;break}if(be===-1)break}let Ae=w[be];if(Ae)Ae.connect(xe)}}function ne(ie,ce){if(ce===null)ie.matrixWorld.copy(ie.matrix);else ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix);ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(i===null)return;let{near:ce,far:xe}=ie;if(T.texture!==null){if(T.depthNear>0)ce=T.depthNear;if(T.depthFar>0)xe=T.depthFar}if(N.near=I.near=R.near=ce,N.far=I.far=R.far=xe,U!==N.near||C!==N.far)i.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,C=N.far;N.layers.mask=ie.layers.mask|6,R.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let be=ie.parent,Ae=N.cameras;ne(N,be);for(let Ee=0;Ee<Ae.length;Ee++)ne(Ae[Ee],be);if(N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),b===null&&ie.isPerspectiveCamera)b={camera:ie,fov:ie.fov,zoom:ie.zoom};X(ie,N,be)};function X(ie,ce,xe){if(xe===null)ie.matrix.copy(ce.matrixWorld);else ie.matrix.copy(xe.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld);if(ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera)ie.fov=es*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1}this.getCamera=function(){return N},this.getFoveation=function(){if(f===null&&c===null)return;return o},this.setFoveation=function(ie){if(o=ie,f!==null)f.fixedFoveation=ie;if(c!==null&&c.fixedFoveation!==void 0)c.fixedFoveation=ie},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(N)},this.getCameraTexture=function(ie){return x[ie]};let J=null;function fe(ie,ce){if(h=ce.getViewerPose(l||r),p=ce,h!==null){let xe=h.views;if(c!==null)e.setRenderTargetFramebuffer(E,c.framebuffer),e.setRenderTarget(E);let be=!1;if(xe.length!==N.cameras.length)N.cameras.length=0,be=!0;for(let We=0;We<xe.length;We++){let He=xe[We],Qe=null;if(c!==null)Qe=c.getViewport(He);else{let lt=u.getViewSubImage(f,He);if(Qe=lt.viewport,We===0)e.setRenderTargetTextures(E,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(E)}let Je=P[We];if(Je===void 0)Je=new Wt,Je.layers.enable(We),Je.viewport=new dt,P[We]=Je;if(Je.matrix.fromArray(He.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(He.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),We===0)N.matrix.copy(Je.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale);if(be===!0)N.cameras.push(Je)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let We=u.getDepthInformation(xe[0]);if(We&&We.isValid&&We.texture)T.init(We,i.renderState)}if(Ae&&Ae.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<xe.length;We++){let He=xe[We].camera;if(He){let Qe=x[He];if(!Qe)Qe=new aa,x[He]=Qe;let Je=u.getCameraImage(He);Qe.sourceTexture=Je}}}}for(let xe=0;xe<w.length;xe++){let be=v[xe],Ae=w[xe];if(be!==null&&Ae!==void 0)Ae.update(be,ce,l||r)}if(J)J(ie,ce);if(ce.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ce});p=null}let le=new Su;le.setAnimationLoop(fe),this.setAnimationLoop=function(ie){J=ie},this.dispose=function(){}}}var px=new at,Hu=new ke;Hu.set(-1,0,0,0,1,0,0,0,1);function mx(e,t){function n(x,m){if(x.matrixAutoUpdate===!0)x.updateMatrix();m.value.copy(x.matrix)}function i(x,m){if(m.color.getRGB(x.fogColor.value,_l(e)),m.isFog)x.fogNear.value=m.near,x.fogFar.value=m.far;else if(m.isFogExp2)x.fogDensity.value=m.density}function s(x,m,M,E,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(x,m);else if(m.isMeshLambertMaterial){if(r(x,m),m.envMap)x.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(x,m),f(x,m);else if(m.isMeshPhongMaterial){if(r(x,m),u(x,m),m.envMap)x.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(x,m),c(x,m),m.isMeshPhysicalMaterial)p(x,m,w)}else if(m.isMeshMatcapMaterial)r(x,m),y(x,m);else if(m.isMeshDepthMaterial)r(x,m);else if(m.isMeshDistanceMaterial)r(x,m),T(x,m);else if(m.isMeshNormalMaterial)r(x,m);else if(m.isLineBasicMaterial){if(a(x,m),m.isLineDashedMaterial)o(x,m)}else if(m.isPointsMaterial)l(x,m,M,E);else if(m.isSpriteMaterial)h(x,m);else if(m.isShadowMaterial)x.color.value.copy(m.color),x.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(x,m){if(x.opacity.value=m.opacity,m.color)x.diffuse.value.copy(m.color);if(m.emissive)x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)x.map.value=m.map,n(m.map,x.mapTransform);if(m.alphaMap)x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform);if(m.bumpMap){if(x.bumpMap.value=m.bumpMap,n(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===$t)x.bumpScale.value*=-1}if(m.normalMap){if(x.normalMap.value=m.normalMap,n(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===$t)x.normalScale.value.negate()}if(m.displacementMap)x.displacementMap.value=m.displacementMap,n(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias;if(m.emissiveMap)x.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,x.emissiveMapTransform);if(m.specularMap)x.specularMap.value=m.specularMap,n(m.specularMap,x.specularMapTransform);if(m.alphaTest>0)x.alphaTest.value=m.alphaTest;let M=t.get(m),{envMap:E,envMapRotation:w}=M;if(E){if(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)x.envMapRotation.value.premultiply(Hu);x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio}if(m.lightMap)x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,x.lightMapTransform);if(m.aoMap)x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,x.aoMapTransform)}function a(x,m){if(x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map)x.map.value=m.map,n(m.map,x.mapTransform)}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,M,E){if(x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=E*.5,m.map)x.map.value=m.map,n(m.map,x.uvTransform);if(m.alphaMap)x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform);if(m.alphaTest>0)x.alphaTest.value=m.alphaTest}function h(x,m){if(x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map)x.map.value=m.map,n(m.map,x.mapTransform);if(m.alphaMap)x.alphaMap.value=m.alphaMap,n(m.alphaMap,x.alphaMapTransform);if(m.alphaTest>0)x.alphaTest.value=m.alphaTest}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){if(m.gradientMap)x.gradientMap.value=m.gradientMap}function c(x,m){if(x.metalness.value=m.metalness,m.metalnessMap)x.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,x.metalnessMapTransform);if(x.roughness.value=m.roughness,m.roughnessMap)x.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,x.roughnessMapTransform);if(m.envMap)x.envMapIntensity.value=m.envMapIntensity}function p(x,m,M){if(x.ior.value=m.ior,m.diffuseRoughness>0){if(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform)}if(m.sheen>0){if(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)x.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,x.sheenColorMapTransform);if(m.sheenRoughnessMap)x.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,x.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)x.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,x.clearcoatMapTransform);if(m.clearcoatRoughnessMap)x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(x.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t)x.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)x.dispersion.value=m.dispersion;if(m.retroreflectivity>0)x.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)x.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,x.iridescenceMapTransform);if(m.iridescenceThicknessMap)x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform)}if(m.transmission>0){if(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap)x.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,x.transmissionMapTransform);if(x.thickness.value=m.thickness,m.thicknessMap)x.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,x.thicknessMapTransform);x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)x.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,x.anisotropyMapTransform)}if(x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap)x.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,x.specularColorMapTransform);if(m.specularIntensityMap)x.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,x.specularIntensityMapTransform)}function y(x,m){if(m.matcap)x.matcap.value=m.matcap}function T(x,m){let M=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gx(e,t,n,i){let s={},r={};function a(M,E){let w=E.program;i.uniformBlockBinding(M,w,s[M.id])}function o(M,E){let w=s[M.id];if(w===void 0)y(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",x);let v=E.program;i.updateUBOMapping(M,v);let S=t.render.frame;if(r[M.id]!==S)h(M),r[M.id]=S}function l(M){let E=e.createBuffer(),{__size:w,usage:v}=M;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,w,v),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function h(M){let E=s[M.id],{uniforms:w,__cache:v}=M;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let S=0,d=w.length;S<d;S++){let b=w[S];if(Array.isArray(b))for(let R=0,I=b.length;R<I;R++)u(b[R],S,R,v);else u(b,S,0,v)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(M,E,w,v){if(c(M,E,w,v)===!0){let{__offset:S,value:d}=M;if(Array.isArray(d)){let b=0;for(let R=0;R<d.length;R++){let I=d[R],P=T(I,!0);f(I,M.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,M.__data)}}function f(M,E,w){if(typeof M==="number"||typeof M==="boolean")E[w]=M;else if(M.isMatrix3)E[w]=M.elements[0],E[w+1]=M.elements[1],E[w+2]=M.elements[2],E[w+3]=0,E[w+4]=M.elements[3],E[w+5]=M.elements[4],E[w+6]=M.elements[5],E[w+7]=0,E[w+8]=M.elements[6],E[w+9]=M.elements[7],E[w+10]=M.elements[8],E[w+11]=0;else if(ArrayBuffer.isView(M))E.set(M.subarray(0,E.length-w),w);else M.toArray(E,w)}function c(M,E,w,v){let S=M.value,d=E+"_"+w;if(Array.isArray(S)){if(v[d]===void 0)v[d]=[];let b=v[d],R=!1;for(let I=0;I<S.length;I++)if(p(S[I],b,I)===!0)R=!0;return R}return p(S,v,d)}function p(M,E,w){if(E[w]===void 0){if(typeof M==="number"||typeof M==="boolean")E[w]=M;else if(ArrayBuffer.isView(M))E[w]=M.slice();else E[w]=M.clone();return!0}else{let v=E[w];if(typeof M==="number"||typeof M==="boolean"){if(v!==M)return E[w]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(v.equals(M)===!1)return v.copy(M),!0}return!1}function y(M){let E=M.uniforms,w=0,v=16;for(let d=0,b=E.length;d<b;d++){let R=Array.isArray(E[d])?E[d]:[E[d]];for(let I=0,P=R.length;I<P;I++){let N=R[I],U=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(E[d])||Array.isArray(N.value),O=w;for(let F=0,ne=U.length;F<ne;F++){let X=U[F],J=T(X,C),fe=w%v,le=fe%J.boundary,ie=fe+le;if(w+=le,ie!==0&&v-ie<J.storage)w+=v-ie;if(F===0)O=w;w+=J.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((w-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let S=w%v;if(S>0)w+=v-S;return M.__size=w,M.__cache={},this}function T(M,E){let w={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")w.boundary=4,w.storage=4;else if(M.isVector2)w.boundary=8,w.storage=8;else if(M.isVector3||M.isColor)w.boundary=16,w.storage=12;else if(M.isVector4)w.boundary=16,w.storage=16;else if(M.isMatrix3)w.boundary=16,w.storage=48;else if(M.isMatrix4)w.boundary=16,w.storage=64;else if(M.isTexture)Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))w.boundary=16,w.storage=M.byteLength;else Fe("WebGLRenderer: Unsupported uniform value type.",M);if(E===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function x(M){let E=M.target;E.removeEventListener("dispose",x),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function _x(){if(Cn===null)Cn=new xn(xx,16,16,Ei,rn),Cn.name="DFG_LUT",Cn.minFilter=At,Cn.magFilter=At,Cn.wrapS=Wr,Cn.wrapT=Wr,Cn.generateMipmaps=!1,Cn.needsUpdate=!0;return Cn}class zl{constructor(e={}){let{canvas:t=Gh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:c=gn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let y=c,T=new Set([wo,So,bo]),x=new Set([gn,ii,Us,Si,yo,Mo]),m=new Uint32Array(4),M=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,S=[],d=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,P=null,N=null,U=null,C=null;this._outputColorSpace=si;let O=0,B=0,F=null,ne=-1,X=null,J=new dt,fe=new dt,le=null,ie=new Ie(0),ce=0,{width:xe,height:be}=t,Ae=1,Ee=null,qe=null,We=new dt(0,0,xe,be),He=new dt(0,0,xe,be),Qe=!1,Je=new _i,lt=new ia,ut=!1,De=!1,Ze=new at,rt=new V,mt=new dt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Jt(){return F===null?Ae:1}let G=n;function Kt(A,H){return t.getContext(A,H)}let nt,St,Me,ct,Ue,Be,Pt,_,g,D,z,k,q,re,W,Y,j,pe,L,ee,ae,ue,ge;try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${$c}`);if(t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",te,!1),t.addEventListener("webglcontextcreationerror",oe,!1),G===null){if(G=Kt("webgl2",A),G===null)if(Kt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Oe("WebGLRenderer: "+A.message),A}function he(){if(nt=new C0(G),nt.init(),ae=new ux(G,nt),St=new _0(G,nt,e,ae),Me=new cx(G,nt),St.reversedDepthBuffer&&f)Me.buffers.depth.setReversed(!0);N=G.createFramebuffer(),U=G.createFramebuffer(),C=G.createFramebuffer(),ct=new L0(G),Ue=new Zg,Be=new hx(G,nt,Me,Ue,St,ae,ct),Pt=new R0(R),_=new Pf(G),ue=new g0(G,_),g=new I0(G,_,ct,ue),D=new N0(G,g,_,ue,ct),pe=new D0(G,St,Be),W=new v0(Ue),z=new $g(R,Pt,nt,St,ue,W),k=new mx(R,Ue),q=new Kg,re=new ix(nt),j=new m0(R,Pt,Me,D,p,o),Y=new lx(R,D,St),ge=new gx(G,ct,St,Me),L=new x0(G,nt,ct),ee=new P0(G,nt,ct),ct.programs=z.programs,R.capabilities=St,R.extensions=nt,R.properties=Ue,R.renderLists=q,R.shadowMap=Y,R.state=Me,R.info=ct}if(y!==gn)b=new F0(y,t.width,t.height,a,i,s);let _e=new ku(R,G);this.xr=_e,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=nt.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=nt.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){if(A===void 0||A===Ae)return;Ae=A,this.setSize(xe,be,!1)},this.getSize=function(A){return A.set(xe,be)},this.setSize=function(A,H,se=!0){if(_e.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(xe=A,be=H,t.width=Math.floor(A*Ae),t.height=Math.floor(H*Ae),se===!0)t.style.width=A+"px",t.style.height=H+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(xe*Ae,be*Ae).floor()},this.setDrawingBufferSize=function(A,H,se){if(xe=A,be=H,Ae=se,t.width=Math.floor(A*se),t.height=Math.floor(H*se),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,A,H)},this.setEffects=function(A){if(y===gn){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,H,se,Z){if(A.isVector4)We.set(A.x,A.y,A.z,A.w);else We.set(A,H,se,Z);Me.viewport(J.copy(We).multiplyScalar(Jt()).round())},this.getScissor=function(A){return A.copy(He)},this.setScissor=function(A,H,se,Z){if(A.isVector4)He.set(A.x,A.y,A.z,A.w);else He.set(A,H,se,Z);Me.scissor(fe.copy(He).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(A){Me.setScissorTest(Qe=A)},this.setOpaqueSort=function(A){Ee=A},this.setTransparentSort=function(A){qe=A},this.getClearColor=function(A){return A.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,se=!0){let Z=0;if(A){let K=!1;if(F!==null){let ve=F.texture.format;K=T.has(ve)}if(K){let ve=F.texture.type,Re=x.has(ve),ye=j.getClearColor(),we=j.getClearAlpha(),{r:Ne,g:ze,b:Ke}=ye;if(Re)m[0]=Ne,m[1]=ze,m[2]=Ke,m[3]=we,G.clearBufferuiv(G.COLOR,0,m);else M[0]=Ne,M[1]=ze,M[2]=Ke,M[3]=we,G.clearBufferiv(G.COLOR,0,M)}else Z|=G.COLOR_BUFFER_BIT}if(H)Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(se)Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Z!==0)G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),P=A},this.dispose=function(){if(t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",te,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),b!==null)b.dispose();j.dispose(),q.dispose(),re.dispose(),Be.dispose(),Ue.dispose(),Pt.dispose(),D.dispose(),g.dispose(),ue.dispose(),ge.dispose(),z.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Xn),_e.removeEventListener("sessionend",nr),li.stop()};function de(A){A.preventDefault(),hl("WebGLRenderer: Context Lost."),I=!0}function te(){hl("WebGLRenderer: Context Restored."),I=!1;let A=ct.autoReset,H=Y.enabled,se=Y.autoUpdate,Z=Y.needsUpdate,K=Y.type;he(),ct.autoReset=A,Y.enabled=H,Y.autoUpdate=se,Y.needsUpdate=Z,Y.type=K}function oe(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){let H=A.target;H.removeEventListener("dispose",Q),me(H)}function me(A){Te(A),Ue.remove(A)}function Te(A){let H=Ue.get(A).programs;if(H!==void 0){if(H.forEach(function(se){z.releaseProgram(se)}),A.isShaderMaterial||A.isNodeMaterial)z.releaseShaderCache(A)}}this.renderBufferDirect=function(A,H,se,Z,K,ve){if(H===null)H=gt;let Re=K.isMesh&&K.matrixWorld.determinantAffine()<0,ye=Sd(A,H,se,Z,K);Me.setMaterial(Z,Re);let we=se.index,Ne=1;if(Z.wireframe===!0){if(we=g.getWireframeAttribute(se),we===void 0)return;Ne=2}let ze=se.drawRange,Ke=se.attributes.position,Pe=ze.start*Ne,Ye=(ze.start+ze.count)*Ne;if(ve!==null)Pe=Math.max(Pe,ve.start*Ne),Ye=Math.min(Ye,(ve.start+ve.count)*Ne);if(we!==null)Pe=Math.max(Pe,0),Ye=Math.min(Ye,we.count);else if(Ke!==void 0&&Ke!==null)Pe=Math.max(Pe,0),Ye=Math.min(Ye,Ke.count);let bt=Ye-Pe;if(bt<0||bt===1/0)return;ue.setup(K,Z,ye,se,we);let xt,ft=L;if(we!==null)xt=_.get(we),ft=ee,ft.setIndex(xt);if(K.isMesh)if(Z.wireframe===!0)Me.setLineWidth(Z.wireframeLinewidth*Jt()),ft.setMode(G.LINES);else ft.setMode(G.TRIANGLES);else if(K.isLine){let Nt=Z.linewidth;if(Nt===void 0)Nt=1;if(Me.setLineWidth(Nt*Jt()),K.isLineSegments)ft.setMode(G.LINES);else if(K.isLineLoop)ft.setMode(G.LINE_LOOP);else ft.setMode(G.LINE_STRIP)}else if(K.isPoints)ft.setMode(G.POINTS);else if(K.isSprite)ft.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(!nt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Nt,_multiDrawCounts:Ce,_multiDrawCount:Ht}=K,ot=we?_.get(we).bytesPerElement:1,ci=Ue.get(Z).currentProgram.getUniforms();for(let Ut=0;Ut<Ht;Ut++)ci.setValue(G,"_gl_DrawID",Ut),ft.render(Nt[Ut]/ot,Ce[Ut])}else ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)ft.renderInstances(Pe,bt,K.count);else if(se.isInstancedBufferGeometry){let Nt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ce=Math.min(se.instanceCount,Nt);ft.renderInstances(Pe,bt,Ce)}else ft.render(Pe,bt)};function Ve(A,H,se,Z){if(P!==null&&A.isNodeMaterial)P.setObject(Z,A);if(ut===!0)W.setState(A,se,!1);if(A.transparent===!0&&A.side===zt&&A.forceSinglePass===!1)A.side=$t,A.needsUpdate=!0,xs(A,H,Z),A.side=ns,A.needsUpdate=!0,xs(A,H,Z),A.side=zt;else xs(A,H,Z)}this.compile=function(A,H,se=null){if(se===null)se=A;if(P!==null)P.renderStart(A,H,se);if(v=re.get(se),v.init(H),d.push(v),se.traverseVisible(function(K){if(K.isLight&&K.layers.test(H.layers)){if(v.pushLight(K),K.castShadow)v.pushShadow(K)}}),A!==se)A.traverseVisible(function(K){if(K.isLight&&K.layers.test(H.layers)){if(v.pushLight(K),K.castShadow)v.pushShadow(K)}});if(v.setupLights(),P!==null)P.updateLights(v.state.lightsArray);if(De=this.localClippingEnabled,ut=W.init(this.clippingPlanes,De),ut===!0)W.setGlobalState(this.clippingPlanes,H);if(P!==null)Y.render(v.state.shadowsArray,se,H);let Z=new Set;if(A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ve=K.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){let ye=ve[Re];Ve(ye,se,H,K),Z.add(ye)}else Ve(ve,se,H,K),Z.add(ve)}),v=d.pop(),P!==null)P.renderEnd();return Z},this.compileAsync=function(A,H,se=null){let Z=this.compile(A,H,se);return new Promise((K)=>{function ve(){if(Z.forEach(function(Re){let we=Ue.get(Re).currentProgram;if(we===void 0||we.isReady())Z.delete(Re)}),Z.size===0){K(A);return}setTimeout(ve,10)}if(nt.get("KHR_parallel_shader_compile")!==null)ve();else setTimeout(ve,10)})};let it=null;function ln(A){if(it)it(A)}function Xn(){li.stop()}function nr(){li.start()}let li=new Su;if(li.setAnimationLoop(ln),typeof self<"u")li.setContext(self);this.setAnimationLoop=function(A){it=A,_e.setAnimationLoop(A),A===null?li.stop():li.start()},_e.addEventListener("sessionstart",Xn),_e.addEventListener("sessionend",nr),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(P!==null)P.renderStart(A,H);let se=_e.enabled===!0&&_e.isPresenting===!0,Z=b!==null&&(F===null||se)&&b.begin(R,F);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(H.parent===null&&H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();if(_e.enabled===!0&&_e.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(_e.cameraAutoUpdate===!0)_e.updateCamera(H);H=_e.getCamera()}if(A.isScene===!0)A.onBeforeRender(R,A,H,F);if(v=re.get(A,d.length),v.init(H),v.state.textureUnits=Be.getTextureUnits(),d.push(v),Ze.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera)lt.setFromArrayCamera(H);else Je.setFromProjectionMatrix(Ze,cl,H.reversedDepth);if(De=this.localClippingEnabled,ut=W.init(this.clippingPlanes,De),w=q.get(A,S.length),w.init(),S.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();if(Re!==null)Pa(Re,H,-1/0,R.sortObjects)}if(Pa(A,H,0,R.sortObjects),w.finish(),P!==null)P.updateLights(v.state.lightsArray);if(R.sortObjects===!0)w.sort(Ee,qe);if(It=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,It)j.addToRenderList(w,A);if(this.info.autoReset===!0)this.info.reset();if(ut===!0)W.beginShadows();let K=v.state.shadowsArray;if(Y.render(K,A,H),ut===!0)W.endShadows();if((Z&&b.hasRenderPass())===!1){let Re=w.opaque,ye=w.transmissive;if(v.setupLights(),H.isArrayCamera){let we=H.cameras;if(ye.length>0)for(let Ne=0,ze=we.length;Ne<ze;Ne++){let Ke=we[Ne];oc(Re,ye,A,Ke)}if(It)j.render(A);for(let Ne=0,ze=we.length;Ne<ze;Ne++){let Ke=we[Ne];ac(w,A,Ke,Ke.viewport)}}else{if(ye.length>0)oc(Re,ye,A,H);if(It)j.render(A);ac(w,A,H)}}if(F!==null&&B===0)Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F);if(Z)b.end(R);if(A.isScene===!0)A.onAfterRender(R,A,H);if(ue.resetDefaultState(),ne=-1,X=null,d.pop(),d.length>0){if(v=d[d.length-1],Be.setTextureUnits(v.state.textureUnits),ut===!0)W.setGlobalState(R.clippingPlanes,v.state.camera)}else v=null;if(S.pop(),S.length>0)w=S[S.length-1];else w=null;if(P!==null)P.renderEnd()};function Pa(A,H,se,Z){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(H)}else if(A.isLight){if(v.pushLight(A),A.castShadow)v.pushShadow(A)}else if(A.isSprite){let Re=H.isArrayCamera?lt:Je;if(!A.frustumCulled||A.intersectsFrustum(Re)){if(Z)mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ze);let ye=D.update(A),we=A.material;if(we.visible)w.push(A,ye,we,se,mt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Re=H.isArrayCamera?lt:Je;if(!A.frustumCulled||A.intersectsFrustum(Re)){let ye=D.update(A),we=A.material;if(Z){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();mt.copy(A.boundingSphere.center)}else{if(ye.boundingSphere===null)ye.computeBoundingSphere();mt.copy(ye.boundingSphere.center)}mt.applyMatrix4(A.matrixWorld).applyMatrix4(Ze)}if(Array.isArray(we)){let Ne=ye.groups;for(let ze=0,Ke=Ne.length;ze<Ke;ze++){let Pe=Ne[ze],Ye=we[Pe.materialIndex];if(Ye&&Ye.visible)w.push(A,ye,Ye,se,mt.z,Pe,H)}}else if(we.visible)w.push(A,ye,we,se,mt.z,null,H)}}}let ve=A.children;for(let Re=0,ye=ve.length;Re<ye;Re++)Pa(ve[Re],H,se,Z)}function ac(A,H,se,Z){let{opaque:K,transmissive:ve,transparent:Re}=A;if(v.setupLightsView(se),ut===!0)W.setGlobalState(R.clippingPlanes,se);if(Z)Me.viewport(J.copy(Z));if(K.length>0)ir(K,H,se);if(ve.length>0)ir(ve,H,se);if(Re.length>0)ir(Re,H,se);Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function oc(A,H,se,Z){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Z.id]===void 0){let Pe=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Z.id]=new an(1,1,{generateMipmaps:!0,type:Pe?rn:gn,minFilter:Tn,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let ve=v.state.transmissionRenderTarget[Z.id],Re=Z.viewport||J;ve.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),we=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();if(R.setRenderTarget(ve),R.getClearColor(ie),ce=R.getClearAlpha(),ce<1)R.setClearColor(16777215,.5);if(R.clear(),It)j.render(se);let ze=R.toneMapping;R.toneMapping=En;let Ke=Z.viewport;if(Z.viewport!==void 0)Z.viewport=void 0;if(v.setupLightsView(Z),ut===!0)W.setGlobalState(R.clippingPlanes,Z);if(ir(A,se,Z),Be.updateMultisampleRenderTarget(ve),Be.updateRenderTargetMipmap(ve),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ye=0,bt=H.length;Ye<bt;Ye++){let xt=H[Ye],{object:ft,geometry:Nt,material:Ce,group:Ht}=xt;if(Ce.side===zt&&ft.layers.test(Z.layers)){let ot=Ce.side;Ce.side=$t,Ce.needsUpdate=!0,lc(ft,se,Z,Nt,Ce,Ht),Ce.side=ot,Ce.needsUpdate=!0,Pe=!0}}if(Pe===!0)Be.updateMultisampleRenderTarget(ve),Be.updateRenderTargetMipmap(ve)}if(R.setRenderTarget(ye,we,Ne),R.setClearColor(ie,ce),Ke!==void 0)Z.viewport=Ke;R.toneMapping=ze}function ir(A,H,se){let Z=H.isScene===!0?H.overrideMaterial:null;for(let K=0,ve=A.length;K<ve;K++){let Re=A[K],{object:ye,geometry:we,group:Ne}=Re,ze=Re.material;if(ze.allowOverride===!0&&Z!==null)ze=Z;if(ye.layers.test(se.layers))lc(ye,H,se,we,ze,Ne)}}function lc(A,H,se,Z,K,ve){if(P!==null&&K.isNodeMaterial)P.setObject(A,K);if(A.onBeforeRender(R,H,se,Z,K,ve),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,H,se,Z,A,ve),K.transparent===!0&&K.side===zt&&K.forceSinglePass===!1)K.side=$t,K.needsUpdate=!0,R.renderBufferDirect(se,H,Z,K,A,ve),K.side=ns,K.needsUpdate=!0,R.renderBufferDirect(se,H,Z,K,A,ve),K.side=zt;else R.renderBufferDirect(se,H,Z,K,A,ve);A.onAfterRender(R,H,se,Z,K,ve)}function cc(A){let H=0;for(let se of A)if(se.texture!==null)H++;return H}function xs(A,H,se){if(H.isScene!==!0)H=gt;let Z=Ue.get(A),K=v.state.lights,ve=v.state.shadowsArray,Re=K.state.version,ye=z.getParameters(A,K.state,ve,H,se,v.state.lightProbeGridArray),we=z.getProgramCacheKey(ye),Ne=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(Z.envMap=Pt.get(A.envMap||Z.environment,ze),Z.envMapRotation=Z.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Ne===void 0)A.addEventListener("dispose",Q),Ne=new Map,Z.programs=Ne,Z.programVariants=new Map;let Ke=Ne.get(we);if(Ke!==void 0){if(Z.currentProgram===Ke&&Z.lightsStateVersion===Re)return uc(A,ye),Ke}else{if(ye.uniforms=z.getUniforms(A),P!==null&&A.isNodeMaterial)P.build(A,se,ye);A.onBeforeCompile(ye,R),Ke=z.acquireProgram(ye,we),Ne.set(we,Ke),Z.uniforms=ye.uniforms}let Pe=Z.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)Pe.clippingPlanes=W.uniform;if(uc(A,ye),Z.needsLights=Ed(A),Z.lightsStateVersion=Re,Z.needsLights)Pe.ambientLightColor.value=K.state.ambient,Pe.sunLights.value=K.state.sun,Pe.sunLightShadows.value=K.state.sunShadow,Pe.directionalLights.value=K.state.directional,Pe.directionalLightShadows.value=K.state.directionalShadow,Pe.spotLights.value=K.state.spot,Pe.spotLightShadows.value=K.state.spotShadow,Pe.rectAreaLights.value=K.state.rectArea,Pe.ltc_1.value=K.state.rectAreaLTC1,Pe.ltc_2.value=K.state.rectAreaLTC2,Pe.pointLights.value=K.state.point,Pe.pointLightShadows.value=K.state.pointShadow,Pe.hemisphereLights.value=K.state.hemi,Pe.sunShadowMatrix.value=K.state.sunShadowMatrix,Pe.sunShadowCascade.value=K.state.sunShadowCascade,Pe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Pe.spotLightMatrix.value=K.state.spotLightMatrix,Pe.spotLightMap.value=K.state.spotLightMap,Pe.pointShadowMatrix.value=K.state.pointShadowMatrix;return Z.numLightProbeGrids=cc(v.state.lightProbeGridArray),Z.currentProgram=Ke,Z.uniformsList=null,Ke}function bd(A,H,se,Z,K){let ve=Ue.get(A),Re=ve.currentProgram.id+","+Z+","+K,ye=ve.programVariants.get(Re);if(ye===void 0)ye=xs(A,H,se),ve.programVariants.set(Re,ye);else ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=Z,ve.toneMapping=K;return ye}function hc(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Js.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function uc(A,H){let se=Ue.get(A);se.outputColorSpace=H.outputColorSpace,se.batching=H.batching,se.batchingColor=H.batchingColor,se.instancing=H.instancing,se.instancingColor=H.instancingColor,se.instancingMorph=H.instancingMorph,se.skinning=H.skinning,se.morphTargets=H.morphTargets,se.morphNormals=H.morphNormals,se.morphColors=H.morphColors,se.morphTargetsCount=H.morphTargetsCount,se.numClippingPlanes=H.numClippingPlanes,se.numIntersection=H.numClipIntersection,se.vertexAlphas=H.vertexAlphas,se.vertexTangents=H.vertexTangents,se.toneMapping=H.toneMapping}function Sd(A,H,se,Z,K){if(H.isScene!==!0)H=gt;Be.resetTextureUnits();let ve=H.fog,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,ye=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:je.workingColorSpace,we=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ne=Pt.get(Z.envMap||Re,we),ze=Z.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ke=!!se.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Pe=!!se.morphAttributes.position,Ye=!!se.morphAttributes.normal,bt=!!se.morphAttributes.color,xt=En;if(Z.toneMapped){if(F===null||F.isXRRenderTarget===!0)xt=R.toneMapping}let ft=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Nt=ft!==void 0?ft.length:0,Ce=Ue.get(Z),Ht=v.state.lights;if(ut===!0){if(De===!0||A!==X){let _t=A===X&&Z.id===ne;W.setState(Z,A,_t)}}let ot=!1,ci=!1;if(Z.version===Ce.__version){if(Ce.needsLights&&Ce.lightsStateVersion!==Ht.state.version)ot=!0;else if(K.isBatchedMesh&&Ce.batching===!1)ot=!0;else if(!K.isBatchedMesh&&Ce.batching===!0)ot=!0;else if(K.isBatchedMesh&&Ce.batchingColor===!0&&K._colorsTexture===null)ot=!0;else if(K.isBatchedMesh&&Ce.batchingColor===!1&&K._colorsTexture!==null)ot=!0;else if(K.isInstancedMesh&&Ce.instancing===!1)ot=!0;else if(!K.isInstancedMesh&&Ce.instancing===!0)ot=!0;else if(K.isSkinnedMesh&&Ce.skinning===!1)ot=!0;else if(!K.isSkinnedMesh&&Ce.skinning===!0)ot=!0;else if(K.isInstancedMesh&&Ce.instancingColor===!0&&K.instanceColor===null)ot=!0;else if(K.isInstancedMesh&&Ce.instancingColor===!1&&K.instanceColor!==null)ot=!0;else if(K.isInstancedMesh&&Ce.instancingMorph===!0&&K.morphTexture===null)ot=!0;else if(K.isInstancedMesh&&Ce.instancingMorph===!1&&K.morphTexture!==null)ot=!0;else if(Ce.envMap!==Ne)ot=!0;else if(Z.fog===!0&&Ce.fog!==ve)ot=!0;else if(Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==W.numPlanes||Ce.numIntersection!==W.numIntersection))ot=!0;else if(Ce.vertexAlphas!==ze)ot=!0;else if(Ce.vertexTangents!==Ke)ot=!0;else if(Ce.morphTargets!==Pe)ot=!0;else if(Ce.morphNormals!==Ye)ot=!0;else if(Ce.morphColors!==bt)ot=!0;else if(Ce.morphTargetsCount!==Nt)ot=!0;else if(Ce.numLightProbeGrids!==cc(v.state.lightProbeGridArray))ot=!0;else if(Ce.outputColorSpace!==ye||Ce.toneMapping!==xt)ci=!0}else ot=!0,Ce.__version=Z.version;let Ut=Ce.currentProgram;if(ot===!0||ci===!0){if(Ut=ci===!0?bd(Z,H,K,ye,xt):xs(Z,H,K),P&&Z.isNodeMaterial)P.onUpdateProgram(Z,Ut,Ce)}let sr=!1,qn=!1,hi=!1,st=Ut.getUniforms(),Lt=Ce.uniforms;if(Me.useProgram(Ut.program))sr=!0,qn=!0,hi=!0;if(Z.id!==ne)ne=Z.id,qn=!0;if(sr||X!==A){if(Me.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();st.setValue(G,"projectionMatrix",A.projectionMatrix),st.setValue(G,"viewMatrix",A.matrixWorldInverse);let Tt=st.map.cameraPosition;if(Tt!==void 0)Tt.setValue(G,rt.setFromMatrixPosition(A.matrixWorld));if(St.logarithmicDepthBuffer)st.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)st.setValue(G,"isOrthographic",A.isOrthographicCamera===!0);if(X!==A)X=A,qn=!0,hi=!0}if(Ce.needsLights){if(Ht.state.sunShadowMap.length>0)st.setValue(G,"sunShadowMap",Ht.state.sunShadowMap,Be);if(Ht.state.directionalShadowMap.length>0)st.setValue(G,"directionalShadowMap",Ht.state.directionalShadowMap,Be);if(Ht.state.spotShadowMap.length>0)st.setValue(G,"spotShadowMap",Ht.state.spotShadowMap,Be);if(Ht.state.pointShadowMap.length>0)st.setValue(G,"pointShadowMap",Ht.state.pointShadowMap,Be)}if(K.isSkinnedMesh){st.setOptional(G,K,"bindMatrix"),st.setOptional(G,K,"bindMatrixInverse");let _t=K.skeleton;if(_t){if(_t.boneTexture===null)_t.computeBoneTexture();st.setValue(G,"boneTexture",_t.boneTexture,Be)}}if(K.isBatchedMesh){if(st.setOptional(G,K,"batchingTexture"),st.setValue(G,"batchingTexture",K._matricesTexture,Be),st.setOptional(G,K,"batchingIdTexture"),st.setValue(G,"batchingIdTexture",K._indirectTexture,Be),st.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null)st.setValue(G,"batchingColorTexture",K._colorsTexture,Be)}let cn=se.morphAttributes;if(cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)pe.update(K,se,Ut);if(qn||Ce.receiveShadow!==K.receiveShadow)Ce.receiveShadow=K.receiveShadow,st.setValue(G,"receiveShadow",K.receiveShadow);if((Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null)Lt.envMapIntensity.value=H.environmentIntensity;if(Lt.dfgLUT!==void 0)Lt.dfgLUT.value=_x();if(qn){if(st.setValue(G,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights)wd(Lt,hi);if(ve&&Z.fog===!0)k.refreshFogUniforms(Lt,ve);if(k.refreshMaterialUniforms(Lt,Z,Ae,be,v.state.transmissionRenderTarget[A.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let _t=E,Tt=0;for(let vn of v.state.lightProbeGridArray){if(vn.texture===null)continue;_t.textures[Tt]=vn.texture,_t.min[Tt]=vn.boundingBox.min,_t.max[Tt]=vn.boundingBox.max,_t.resolution[Tt]=vn.resolution,_t.intensity[Tt]=vn.intensity,Tt++}for(let vn in _t)_t[vn].length=Tt;Lt.probesSH.value=_t.textures,Lt.probesMin.value=_t.min,Lt.probesMax.value=_t.max,Lt.probesResolution.value=_t.resolution,Lt.probesIntensity.value=_t.intensity}Js.upload(G,hc(Ce),Lt,Be)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0)Js.upload(G,hc(Ce),Lt,Be),Z.uniformsNeedUpdate=!1;if(Z.isSpriteMaterial)st.setValue(G,"center",K.center);if(st.setValue(G,"modelViewMatrix",K.modelViewMatrix),st.setValue(G,"normalMatrix",K.normalMatrix),st.setValue(G,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let _t=Z.uniformsGroups;for(let Tt=0,vn=_t.length;Tt<vn;Tt++){let fc=_t[Tt];ge.update(fc,Ut),ge.bind(fc,Ut)}}return Ut}function wd(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Ed(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,H,se){let Z=Ue.get(A);if(Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1)Z.__useRenderToTexture=!1;Ue.get(A.texture).__webglTexture=H,Ue.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:se,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let se=Ue.get(A);se.__webglFramebuffer=H,se.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,se=0){F=A,O=H,B=se;let Z=null,K=!1,ve=!1;if(A){let ye=Ue.get(A);if(ye.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(G.FRAMEBUFFER,ye.__webglFramebuffer),J.copy(A.viewport),fe.copy(A.scissor),le=A.scissorTest,Me.viewport(J),Me.scissor(fe),Me.setScissorTest(le),ne=-1;return}else if(ye.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(ye.__hasExternalTextures)Be.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(ye.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}let we=A.texture;if(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)ve=!0;let Ne=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Ne[H]))Z=Ne[H][se];else Z=Ne[H];K=!0}else if(A.samples>0&&Be.useMultisampledRTT(A)===!1)Z=Ue.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Ne))Z=Ne[se];else Z=Ne;J.copy(A.viewport),fe.copy(A.scissor),le=A.scissorTest}else J.copy(We).multiplyScalar(Ae).round(),fe.copy(He).multiplyScalar(Ae).round(),le=Qe;if(se!==0)Z=N;if(Me.bindFramebuffer(G.FRAMEBUFFER,Z))Me.drawBuffers(A,Z);if(Me.viewport(J),Me.scissor(fe),Me.setScissorTest(le),K){let ye=Ue.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,se)}else if(ve){let ye=H;for(let we=0;we<A.textures.length;we++){let Ne=Ue.get(A.textures[we]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+we,Ne.__webglTexture,se,ye)}}else if(A!==null&&se!==0){let ye=Ue.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,se)}ne=-1};function dc(A){let H=Ue.get(A);if(H.__readFormat!==A.format||H.__readType!==A.type)H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=St.textureFormatReadable(A.format),H.__typeReadable=St.textureTypeReadable(A.type);return H}if(this.readRenderTargetPixels=function(A,H,se,Z,K,ve,Re,ye=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0)we=we[Re];if(Array.isArray(we))we=we[0];if(we){let Ne=Me.getBoundFramebuffer(G.READ_FRAMEBUFFER);Me.bindFramebuffer(G.READ_FRAMEBUFFER,we);try{let ze=A.textures[ye],{format:Ke,type:Pe}=ze;if(A.textures.length>1)G.readBuffer(G.COLOR_ATTACHMENT0+ye);let Ye=dc(ze);if(Ye.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(H>=0&&H<=A.width-Z&&(se>=0&&se<=A.height-K))G.readPixels(H,se,Z,K,ae.convert(Ke),ae.convert(Pe),ve)}finally{Me.bindFramebuffer(G.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,H,se,Z,K,ve,Re,ye=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0)we=we[Re];if(Array.isArray(we))we=we[0];if(we)if(H>=0&&H<=A.width-Z&&(se>=0&&se<=A.height-K)){let Ne=Me.getBoundFramebuffer(G.READ_FRAMEBUFFER);Me.bindFramebuffer(G.READ_FRAMEBUFFER,we);let ze=A.textures[ye],{format:Ke,type:Pe}=ze;if(A.textures.length>1)G.readBuffer(G.COLOR_ATTACHMENT0+ye);let Ye=dc(ze);if(Ye.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.bufferData(G.PIXEL_PACK_BUFFER,ve.byteLength,G.STREAM_READ),G.readPixels(H,se,Z,K,ae.convert(Ke),ae.convert(Pe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(G.READ_FRAMEBUFFER,Ne);let xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Vh(G,xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,bt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ve),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(bt),G.deleteSync(xt),ve}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,se=0){let Z=Math.pow(2,-se),K=Math.floor(A.image.width*Z),ve=Math.floor(A.image.height*Z),Re=H!==null?H.x:0,ye=H!==null?H.y:0;Be.setTexture2D(A,0),Me.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,se,0,0,Re,ye,K,ve),Me.unbindTexture()},this.copyTextureToTexture=function(A,H,se=null,Z=null,K=0,ve=0){let Re,ye,we,Ne,ze,Ke,Pe,Ye,bt,xt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(se!==null)Re=se.max.x-se.min.x,ye=se.max.y-se.min.y,we=se.isBox3?se.max.z-se.min.z:1,Ne=se.min.x,ze=se.min.y,Ke=se.isBox3?se.min.z:0;else{let st=Math.pow(2,-K);if(Re=Math.floor(A.width*st),ye=Math.floor(A.height*st),A.isDataArrayTexture)we=xt.depth;else if(A.isData3DTexture)we=Math.floor(xt.depth*st);else we=1;Ne=0,ze=0,Ke=0}if(Z!==null)Pe=Z.x,Ye=Z.y,bt=Z.z;else Pe=0,Ye=0,bt=0;let ft=ae.convert(H.format),Nt=ae.convert(H.type),Ce;if(H.isData3DTexture)Be.setTexture3D(H,0),Ce=G.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)Be.setTexture2DArray(H,0),Ce=G.TEXTURE_2D_ARRAY;else Be.setTexture2D(H,0),Ce=G.TEXTURE_2D;Me.activeTexture(G.TEXTURE0),Me.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Me.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Me.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Ht=Me.getParameter(G.UNPACK_ROW_LENGTH),ot=Me.getParameter(G.UNPACK_IMAGE_HEIGHT),ci=Me.getParameter(G.UNPACK_SKIP_PIXELS),Ut=Me.getParameter(G.UNPACK_SKIP_ROWS),sr=Me.getParameter(G.UNPACK_SKIP_IMAGES);Me.pixelStorei(G.UNPACK_ROW_LENGTH,xt.width),Me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xt.height),Me.pixelStorei(G.UNPACK_SKIP_PIXELS,Ne),Me.pixelStorei(G.UNPACK_SKIP_ROWS,ze),Me.pixelStorei(G.UNPACK_SKIP_IMAGES,Ke);let qn=A.isDataArrayTexture||A.isData3DTexture,hi=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let st=Ue.get(A),Lt=Ue.get(H),cn=Ue.get(st.__renderTarget),_t=Ue.get(Lt.__renderTarget);Me.bindFramebuffer(G.READ_FRAMEBUFFER,cn.__webglFramebuffer),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Tt=0;Tt<we;Tt++){if(qn)G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,K,Ke+Tt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(H).__webglTexture,ve,bt+Tt);G.blitFramebuffer(Ne,ze,Ne+Re,ze+ye,Pe,Ye,Pe+Re,Ye+ye,G.DEPTH_BUFFER_BIT,G.NEAREST)}Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||Ue.has(A)){let st=Ue.get(A),Lt=Ue.get(H);Me.bindFramebuffer(G.READ_FRAMEBUFFER,U),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,C);for(let cn=0;cn<we;cn++){if(qn)G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,st.__webglTexture,K,Ke+cn);else G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,st.__webglTexture,K);if(hi)G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.__webglTexture,ve,bt+cn);else G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Lt.__webglTexture,ve);if(K!==0)G.blitFramebuffer(Ne,ze,Ne+Re,ze+ye,Pe,Ye,Pe+Re,Ye+ye,G.COLOR_BUFFER_BIT,G.NEAREST);else if(hi)G.copyTexSubImage3D(Ce,ve,Pe,Ye,bt+cn,Ne,ze,Re,ye);else G.copyTexSubImage2D(Ce,ve,Pe,Ye,Ne,ze,Re,ye)}Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(hi)if(A.isDataTexture||A.isData3DTexture)G.texSubImage3D(Ce,ve,Pe,Ye,bt,Re,ye,we,ft,Nt,xt.data);else if(H.isCompressedArrayTexture)G.compressedTexSubImage3D(Ce,ve,Pe,Ye,bt,xt.width,xt.height,we,ft,xt.data);else G.texSubImage3D(Ce,ve,Pe,Ye,bt,Re,ye,we,ft,Nt,xt);else if(A.isDataTexture)G.texSubImage2D(G.TEXTURE_2D,ve,Pe,Ye,Re,ye,ft,Nt,xt.data);else if(A.isCompressedTexture)G.compressedTexSubImage2D(G.TEXTURE_2D,ve,Pe,Ye,xt.width,xt.height,ft,xt.data);else G.texSubImage2D(G.TEXTURE_2D,ve,Pe,Ye,Re,ye,ft,Nt,xt);if(Me.pixelStorei(G.UNPACK_ROW_LENGTH,Ht),Me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ot),Me.pixelStorei(G.UNPACK_SKIP_PIXELS,ci),Me.pixelStorei(G.UNPACK_SKIP_ROWS,Ut),Me.pixelStorei(G.UNPACK_SKIP_IMAGES,sr),ve===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0)G.generateMipmap(Ce);Me.unbindTexture()},this.initRenderTarget=function(A){if(Ue.get(A).__webglFramebuffer===void 0)Be.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Be.setTextureCube(A,0);else if(A.isData3DTexture)Be.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Be.setTexture2DArray(A,0);else Be.setTexture2D(A,0);Me.unbindTexture()},this.resetState=function(){O=0,B=0,F=null,Me.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}async function vx(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let h=0;h<t;h++)for(let u=0;u<t;u++){let f=(h*a.width+u)*4,c=s+(h*t+u)*4;i[c]=l[f],i[c+1]=l[f+1],i[c+2]=l[f+2],i[c+3]=n?l[f+t*4]:255}}async function Gu(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=await fetch(e+"models.bin");if(!r.ok||!r.body)throw Error("models.bin fehlt");let a=new Uint8Array(s.size),o=r.body.getReader(),l=0;for(;;){let{done:E,value:w}=await o.read();if(E)break;if(l+w.length>s.size)throw Error("models.bin passt nicht zu models.json");a.set(w,l),l+=w.length,i(l/s.size*.7)}if(l!==s.size)throw Error("models.bin ist unvollständig");let h=a.buffer,u=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length,f=0,c=()=>i(.7+ ++f/u*.3),p={},y=[];for(let E of["ground","big","small"]){let w=s.tex[E],v=E==="big"&&t?w.size/2:w.size,S=new Uint8Array(v*v*4*w.files.length),d=new as(S,v,v,w.files.length);d.colorSpace=si,d.wrapS=d.wrapT=ss,d.magFilter=At,d.minFilter=Tn,d.generateMipmaps=!0,d.anisotropy=n,p[E]=d,w.files.forEach((b,R)=>y.push(()=>vx(new Blob([a.subarray(b[0],b[0]+b[1])],{type:"image/webp"}),v,E!=="ground",S,v*v*4*R).then(c)))}await Promise.all(Array.from({length:6},async()=>{for(let E=y.shift();E;E=y.shift())await E()}));for(let E of["ground","big","small"])p[E].needsUpdate=!0;let T={},x={},m=new DataView(h),M=s.stride;for(let[E,w]of Object.entries(s.models))if(T[E]=w.parts.map((v)=>{let S=v.v[1],d=new Uint16Array(S*4),b=new Int8Array(S*4),R=new Float32Array(S*2),I=new Uint8Array(S*4);for(let N=0;N<S;N++){let U=(v.v[0]+N)*M;for(let C=0;C<3;C++)d[N*4+C]=m.getUint16(U+C*2,!0),b[N*4+C]=m.getInt8(U+8+C);R[N*2]=Ys.fromHalfFloat(m.getUint16(U+12,!0)),R[N*2+1]=Ys.fromHalfFloat(m.getUint16(U+14,!0)),I[N*4]=m.getUint8(U+7),I[N*4+1]=m.getUint8(U+11),I[N*4+2]=m.getUint8(U+16),I[N*4+3]=m.getUint8(U+17)+4*Math.round(m.getUint8(U+6)/255*63)}let P=new vt;return P.setAttribute("position",new yt(d,4,!0)),P.setAttribute("normal",new yt(b,4,!0)),P.setAttribute("aUv",new yt(R,2)),P.setAttribute("aInf",new yt(I,4)),P.setIndex(new yt(new Uint16Array(h,s.off[1]+v.i[0]*2,v.i[1]).slice(),1)),{g:P,arr:v.arr}}),w.a&&w.bones){let v=w.a[1],S=w.bones*3,d=new xn(new Uint16Array(h,s.off[2]+w.a[0]*2,S*v*4).slice(),S,v,qt,rn);d.needsUpdate=!0,x[E]=d}return{models:s.models,geo:T,bones:x,tex:p}}var tt=null,Vn,Sa,wa,Ks,Di=!1;try{Di=localStorage.getItem("gw-mute")==="1"}catch{}var Wu={};function Ea(){if(tt){if(tt.state==="suspended")tt.resume();return}try{tt=new AudioContext,Vn=tt.createGain(),Vn.gain.value=Di?0:.55,Vn.connect(tt.destination),Sa=tt.createBuffer(1,tt.sampleRate*2,tt.sampleRate);let e=Sa.getChannelData(0);for(let r=0;r<e.length;r++)e[r]=Math.random()*2-1;let t=tt.createBufferSource(),n=tt.createBiquadFilter(),i=tt.createOscillator(),s=tt.createGain();t.buffer=Sa,t.loop=!0,n.type="bandpass",n.frequency.value=420,n.Q.value=1.6,i.frequency.value=.13,s.gain.value=190,i.connect(s).connect(n.frequency),i.start(),wa=tt.createGain(),wa.gain.value=0,t.connect(n).connect(wa).connect(Vn),t.start(),Ks=tt.createGain(),Ks.gain.value=0,Ks.connect(Vn)}catch{tt=null}}var Vu=()=>tt?.state==="running";function Xu(){if(Di=!Di,tt)Vn.gain.value=Di?0:.55;try{localStorage.setItem("gw-mute",Di?"1":"0")}catch{}}function qu(e,t){if(!tt||tt.state!=="running")return;if(wa.gain.setTargetAtTime(e*.5,tt.currentTime,.8),Ks.gain.setTargetAtTime(t,tt.currentTime,.3),t>.1&&Math.random()<.16)Mt(tt.currentTime,.02+Math.random()*.03,.12+Math.random()*.12,1800+Math.random()*2600,4,Ks)}function wt(e,t,n,i,s="sine",r=e){let a=tt.createOscillator(),o=tt.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+.01),o.gain.exponentialRampToValueAtTime(8e-4,t+n),a.connect(o).connect(Vn),a.start(t),a.stop(t+n+.02)}function Mt(e,t,n,i,s=1,r=Vn){let a=tt.createBufferSource(),o=tt.createBiquadFilter(),l=tt.createGain();a.buffer=Sa,o.type="bandpass",o.frequency.value=i,o.Q.value=s,l.gain.setValueAtTime(n,e),l.gain.exponentialRampToValueAtTime(8e-4,e+t),a.connect(o).connect(l).connect(r),a.start(e,Math.random(),t+.02)}function kl(e,t,n){let i=tt.createOscillator(),s=tt.createGain(),r=tt.createOscillator(),a=tt.createGain();i.type="triangle",i.frequency.setValueAtTime(t*.62,e),i.frequency.exponentialRampToValueAtTime(t,e+.45),i.frequency.setValueAtTime(t,e+1.1),i.frequency.exponentialRampToValueAtTime(t*.7,e+2),r.frequency.value=5.5,a.gain.value=t*.012,r.connect(a).connect(i.frequency),r.start(e),r.stop(e+2.1),s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(n,e+.4),s.gain.linearRampToValueAtTime(n*.8,e+1.2),s.gain.linearRampToValueAtTime(0,e+2.1),i.connect(s).connect(Vn),i.start(e),i.stop(e+2.2)}var Pn=(e,t,n,i,s,r="triangle")=>t.forEach((a,o)=>wt(a,e+o*n,s,i,r)),yx={chop:.1,dig:.1,heal:.3,pick:.12,mine:.1,hit:.08,swing:.1,bite:.1,shot:.08,eat:.6};function Hl(e){if(!tt||Di||tt.state!=="running")return;let t=tt.currentTime+.005,n=.9+Math.random()*.2;if(t-(Wu[e]??-9)<(yx[e]??.04))return;switch(Wu[e]=t,e){case"chop":Mt(t,.07,.35,900*n,2),wt(170*n,t,.08,.22,"triangle",90);break;case"pick":Mt(t,.12,.2,2600*n,1.5);break;case"mine":wt(1500*n,t,.12,.09,"triangle",1350),Mt(t,.04,.2,3200,3);break;case"dig":Mt(t,.14,.3,480*n,1),wt(120*n,t,.1,.16,"sine",70);break;case"idea":Pn(t,[523,659,880,1175],.1,.16,.8);break;case"heal":Pn(t,[440,554,659],.07,.1,.5);break;case"swing":Mt(t,.12,.12,1500*n,1.2);break;case"hit":Mt(t,.08,.4,600*n,1.5),wt(130*n,t,.1,.3,"triangle",70);break;case"bite":wt(190*n,t,.16,.13,"sawtooth",95),Mt(t,.1,.18,800,1);break;case"hurt":wt(240*n,t,.16,.2,"square",120);break;case"kill":wt(280*n,t,.3,.16,"sawtooth",80);break;case"shot":Mt(t,.16,.22,2600*n,1.4),wt(420,t,.06,.1,"triangle",210);break;case"gone":Mt(t,.5,.35,380,.7);break;case"eat":wt(330,t,.05,.06,"triangle");break;case"feed":case"build":wt(240*n,t,.08,.24,"square",130),Mt(t,.05,.22,1500,2);break;case"crack":Mt(t,.1,.35,700*n,2);break;case"crash":Mt(t,.5,.6,420,.7),wt(100,t,.4,.4,"sine",38);break;case"out":Mt(t,.9,.3,3200,.8);break;case"open":Pn(t,[523,659,784],.08,.14,.5);break;case"upgrade":Pn(t,[392,523,659,784],.09,.15,.6),Mt(t,.06,.2,3e3,3);break;case"up":Pn(t,[330,440,587],.09,.15,.5);break;case"down":Pn(t,[294,247,196],.16,.2,.5,"sawtooth");break;case"dawn":Pn(t,[294,370,440,587],.22,.12,1.4);break;case"lit":Mt(t,1.2,.5,700,.6),Pn(t+.1,[262,330,392,523,659],.14,.2,1.5);break;case"storm":Mt(t,2.4,.5,500,.6);break;case"howl":kl(t,520,.13),kl(t+.7,610,.09),kl(t+1.3,450,.08);break;case"roar":wt(110,t,1.3,.5,"sawtooth",46),wt(83,t,1.4,.4,"square",38),Mt(t,1.3,.5,320,.7);break;case"charge":wt(150,t,.4,.2,"sawtooth",230);break;case"warn":wt(196,t,.9,.2,"sawtooth",392);break;case"frost":Mt(t,.45,.45,2600,1.2),wt(1250,t,.3,.12,"triangle",420),wt(90,t,.35,.4,"sine",40);break;case"spit":Mt(t,.6,.35,900,.8);break;case"inhale":Mt(t,1.1,.4,500,.6),wt(120,t,1.1,.25,"sawtooth",260);break;case"flyby":Mt(t,2.4,.55,260,.5),wt(95,t+.6,1.8,.45,"sawtooth",52);break;case"stomp":wt(70,t,.6,.8,"sine",28),Mt(t,.5,.7,240,.7);break;case"won":Pn(t,[392,494,587,784,587,784,988],.17,.2,1.2);break;case"lost":Pn(t,[330,294,247,196],.35,.2,.9);break}}var Ta=12,Gl=`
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
}`,Wl=`
mediump vec3 tone(mediump vec3 x) { return sqrt(clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.)); }`;function Yu(e,t,n,i,s){let r=e.models[t];return new Dt({side:zt,uniforms:{...i,uLo:{value:new V(...r.lo)},uExt:{value:new V(r.hi[0]-r.lo[0],r.hi[1]-r.lo[1],r.hi[2]-r.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]}},vertexShader:`${Gl}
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
      ${Wl}
      void main() {
        mediump vec4 t = texture(uArr, vUvw);
        ${s.build?"if (vBuild < 0.) discard;":""}
        if (vTeam.a > 1.5 && vTeam.a < 2.5 && t.a < ${s.leaf?".34":".45"}) discard;
        mediump vec3 c = t.rgb;
        ${s.leaf?"c *= .45 + c;":"if (vTeam.a > .5 && vTeam.a < 1.5) c *= mix(vTeam.rgb * 1.25, vec3(1.), t.a); else if (vTeam.a > 2.5) c *= mix(vec3(.30, .16, .07), vec3(1.), t.a);"}
        c = mix(c, vec3(.80, .85, .93) * (.62 + t.g * .7), vSnow);
        gl_FragColor = vec4(tone(c * vMul + vAdd), 1.);
      }`})}function $u(e,t,n,i,s){return new Dt({vertexColors:!0,uniforms:{...e,uHide:{value:t}},vertexShader:`${Gl}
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
      }`,fragmentShader:`varying mediump vec3 vMul; varying mediump vec3 vAdd; varying highp vec3 vHide; uniform mediump sampler2D uHide; ${Wl}
void main() { mediump vec4 h = texture2D(uHide, vHide.xy); mediump float k = vHide.z >= 0. ? mix(1., .45 + h.r * 1.1, min(1., vHide.z)) : .5 + h.g * .85; gl_FragColor = vec4(tone(vMul * k + vAdd), 1.); }`})}function Zu(){return new Dt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-60,vertexShader:"varying mediump vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"varying mediump vec2 vP; void main() { gl_FragColor = vec4(.02, .035, .07, .55 * smoothstep(1., .25, length(vP))); }"})}function Ju(e){let{data:t,width:n,height:i,depth:s}=e.tex.ground.image,r=n*i;return Array.from({length:s},(a,o)=>{let l=0,h=0,u=0,f=0;for(let c=0;c<r;c+=37,f++){let p=(o*r+c)*4;l+=t[p],h+=t[p+1],u+=t[p+2]}return new Ie().setRGB(l/f/255,h/f/255,u/f/255,si)})}function Ku(e,t,n){let i=(s)=>(s.r+s.g+s.b)/3;return new Dt({uniforms:{...t,uGround:{value:e.tex.ground},uSlush:{value:n[6]??n[0]},uLum:{value:new Ge(i(n[0]),i(n[4]))}},vertexShader:`${Gl}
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
      ${Wl}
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
      }`})}var Vl=()=>/iPad/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;function ju(){if(/SMART-?TV|SmartTV|Tizen|Web0S|webOS|NetCast|HbbTV|VIDAA|BRAVIA|Android ?TV|GoogleTV|Google TV|AFT[A-Z]|CrKey|Roku|Viera|Philips|\bTV\b/i.test(navigator.userAgent)||Vl())return!0;try{let e=document.createElement("canvas").getContext("webgl2");if(!e)return!0;let t=e.getExtension("WEBGL_debug_renderer_info"),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension("WEBGL_lose_context")?.loseContext(),/mali|powervr|adreno|videocore|vivante|immortalis|swiftshader|llvmpipe|software/i.test(n)}catch{return!0}}var Xl=(e,t,n)=>Math.sin(e*9.1+Math.sin(n*13.7)*1.3)*Math.sin(t*11.3+e*4.1)*Math.sin(n*12.7+t*5.3);function ql(e,t){let n=e.length,{cell:i,blend:s}=t,r=t.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let R of e)for(let I of[R.a,R.b])for(let P=0;P<3;P++){let N=Math.max(...R.r)*(P===2?Math.max(1,R.wide??1):1)+s+i*2;o[P]=Math.min(o[P],I[P]-N),l[P]=Math.max(l[P],I[P]+N)}o[1]=Math.max(o[1],-i*2);let h=10,u=new Float64Array(n*h);e.forEach((R,I)=>{let P=R.wide??1,N=R.b[0]-R.a[0],U=R.b[1]-R.a[1],C=(R.b[2]-R.a[2])/P;u.set([...R.a,N,U,C,1/(N*N+U*U+C*C||1),R.r[0],R.r[1]-R.r[0],1/P],I*h)});let f=(R,I,P)=>{let N=1e9;for(let C=0;C<n;C++){let O=C*h,B=R-u[O],F=I-u[O+1],ne=(P-u[O+2])*u[O+9],X=u[O+3],J=u[O+4],fe=u[O+5],le=(B*X+F*J+ne*fe)*u[O+6];le=le<0?0:le>1?1:le;let ie=B-X*le,ce=F-J*le,xe=ne-fe*le,be=Math.sqrt(ie*ie+ce*ce+xe*xe)-u[O+7]-u[O+8]*le;if(a[C]=be,be<N)N=be}let U=0;for(let C=0;C<n;C++)if(a[C]-N<s*6)U+=Math.exp((N-a[C])/s);return N-s*(Math.log(U)-.2)+(r?r*Xl(R*1.4,I*2.6,P*2.6):0)},c=[0,1,2].map((R)=>Math.ceil((l[R]-o[R])/i/4)*4+1),[p,y,T]=c,x=new Float32Array(p*y*T),m=(R,I,P)=>(P*y+I)*p+R;for(let R=0;R<T;R+=4)for(let I=0;I<y;I+=4)for(let P=0;P<p;P+=4){let N=f(o[0]+(P+1.5)*i,o[1]+(I+1.5)*i,o[2]+(R+1.5)*i),U=Math.abs(N)<i*4.2+r;for(let C=R;C<Math.min(T,R+4);C++)for(let O=I;O<Math.min(y,I+4);O++)for(let B=P;B<Math.min(p,P+4);B++)x[m(B,O,C)]=U?f(o[0]+B*i,o[1]+O*i,o[2]+C*i):N}let M={pos:[],nrm:[],col:[],part:[],idx:[]},E=new Int32Array(p*y*T).fill(-1),w=e.map((R)=>new Ie(R.c)),v=new Ie(t.belly??"#888"),S=new Ie(t.back??"#888"),d=new Ie;for(let R=0;R<T-1;R++)for(let I=0;I<y-1;I++)for(let P=0;P<p-1;P++){let N=0,U=0,C=0,O=0,B=(De)=>x[m(P+(De&1),I+(De>>1&1),R+(De>>2))];for(let De=0;De<8;De++)for(let Ze of[1,2,4]){if(De&Ze)continue;let rt=B(De),mt=B(De|Ze);if(rt<0===mt<0)continue;let gt=rt/(rt-mt);N+=(De&1)+(Ze===1?gt:0),U+=(De>>1&1)+(Ze===2?gt:0),C+=(De>>2)+(Ze===4?gt:0),O++}if(!O)continue;let F=o[0]+(P+N/O)*i,ne=o[1]+(I+U/O)*i,X=o[2]+(R+C/O)*i;E[m(P,I,R)]=M.pos.length/3,M.pos.push(F,Math.max(0,ne),X);let J=0,fe=0,le=0;for(let De=0;De<8;De++){let Ze=B(De);J+=De&1?Ze:-Ze,fe+=De&2?Ze:-Ze,le+=De&4?Ze:-Ze}let ie=Math.hypot(J,fe,le)||1;J/=ie,fe/=ie,le/=ie,M.nrm.push(J,fe,le),f(F,ne,X);let ce=0,xe=0,be=0,Ae=0,Ee=0,qe=-1,We=0,He=Math.min(...a),Qe=new Map;for(let De=0;De<n;De++){let Ze=Math.exp((He-a[De])/(s*.8));if(Ze<.01)continue;ce+=Ze,xe+=w[De].r*Ze,be+=w[De].g*Ze,Ae+=w[De].b*Ze;let rt=e[De];if(!rt.part){Ee+=Ze;continue}let mt=rt.part+"|"+rt.pivot.join(),gt=(Qe.get(mt)??0)+Ze;if(Qe.set(mt,gt),gt>We)We=gt,qe=De}d.setRGB(xe/ce,be/ce,Ae/ce);let Je=Math.min(1,Ee/ce+.35);d.lerp(S,Math.max(0,fe-.35)*.85*Je).lerp(v,Math.max(0,-fe-.1)*.8*Je);let lt=1+Xl(F*3.1+2,ne*3.7,X*3.3)*.16+Xl(F*.9,ne*1.3+1,X)*.14,ut=1-Math.max(0,-fe)*.22;if(M.col.push(d.r*lt*ut,d.g*lt*ut,d.b*lt*ut),qe<0)M.part.push(0,0,0,0);else{let De=e[qe];M.part.push(...De.pivot,De.part+.98*(We/(We+Ee)))}}let b=(R,I,P,N,U)=>{if(R<0||I<0||P<0||N<0)return;if(U)M.idx.push(R,P,I,I,P,N);else M.idx.push(R,I,P,I,N,P)};for(let R=1;R<T-1;R++)for(let I=1;I<y-1;I++)for(let P=1;P<p-1;P++){let N=x[m(P,I,R)]<0;if(N!==x[m(P+1,I,R)]<0)b(E[m(P,I-1,R-1)],E[m(P,I,R-1)],E[m(P,I-1,R)],E[m(P,I,R)],!N);if(N!==x[m(P,I+1,R)]<0)b(E[m(P-1,I,R-1)],E[m(P,I,R-1)],E[m(P-1,I,R)],E[m(P,I,R)],N);if(N!==x[m(P,I,R+1)]<0)b(E[m(P-1,I-1,R)],E[m(P,I-1,R)],E[m(P-1,I,R)],E[m(P,I,R)],!N)}return M}function js(e,t,n){let i=Math.hypot(...n),s=n.map((u)=>u/i),r=[];for(let u=0;u<e.pos.length;u+=3){let f=[e.pos[u]-t[0],e.pos[u+1]-t[1],e.pos[u+2]-t[2]],c=f[0]*s[0]+f[1]*s[1]+f[2]*s[2];if(c<=0||e.nrm[u]*s[0]+e.nrm[u+1]*s[1]+e.nrm[u+2]*s[2]<.1)continue;r.push({off:Math.hypot(f[0]-s[0]*c,f[1]-s[1]*c,f[2]-s[2]*c),i:u})}r.sort((u,f)=>u.off-f.off);let a=0,o=0,l=[0,0,0];for(let{off:u,i:f}of r.slice(0,5)){let c=1/(u+.001),p=(e.pos[f]-t[0])*s[0]+(e.pos[f+1]-t[1])*s[1]+(e.pos[f+2]-t[2])*s[2];a+=p*c,o+=c;for(let y=0;y<3;y++)l[y]+=e.nrm[f+y]*c}let h=Math.hypot(...l)||1;return{p:[0,1,2].map((u)=>t[u]+s[u]*a/o),n:l.map((u)=>u/h)}}function Qu(){let t=new Float32Array(16384).fill(.5),n=new Uint8Array(65536),i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<2600;a++){let o=s()*128,l=s()*128,h=7+s()*14,u=s(),f=(s()-.5)*.5;for(let c=0;c<h;c++){let p=((l+c*f|0)&127)*128+((o+c|0)&127);t[p]+=(u-t[p])*.6*Math.sin(c/h*Math.PI)}}for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=a*128+o,h=Math.floor(a/16),u=((o+h%2*8)%16-8)/8,f=a%16/16,c=Math.hypot(u,f*.9);n[l*4]=t[l]*255,n[l*4+1]=Math.max(0,Math.min(1,c>.98?.12:.35+(1-f)*.5+(1-Math.abs(u))*.12))*255,n[l*4+3]=255}let r=new xn(n,128,128,qt);return r.wrapS=r.wrapT=ss,r.magFilter=At,r.minFilter=Tn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Aa=new Ie,Yl=new at,bx=new Zt,ed=new Vt;class _n{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];add(e,t,n=0,i=0,s=0,r={}){let a=e.index?e.toNonIndexed():e,o=a.getAttribute("position"),l=a.getAttribute("normal"),h=new ke;ed.set(...r.rot??[0,0,0]),Yl.compose(new V(n,i,s),bx.setFromEuler(ed),new V(...r.s??[1,1,1])),h.getNormalMatrix(Yl);let u=new V;Aa.set(t);let f=1,c=this.pos.length/3;for(let p=0;p<o.count;p++)this.idx.push(c+p);for(let p=0;p<o.count;p++){if(u.fromBufferAttribute(o,p).applyMatrix4(Yl),r.jitter&&p%3===0)f=1+Math.sin(p*12.9+n*7+s*3)*.5*r.jitter;this.pos.push(u.x,u.y,u.z),this.col.push(Aa.r*f,Aa.g*f,Aa.b*f),this.mat.push(r.hide??0,r.glow??0),u.fromBufferAttribute(l,p).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z);let y=r.pivot??[0,0,0];this.part.push(y[0],y[1],y[2],r.part?r.part+.98:0)}return this}skin(e,t){let n=this.pos.length/3,i=e.pos.length/3;for(let s of e.idx)this.idx.push(n+s);for(let[s,r]of[[this.pos,e.pos],[this.col,e.col],[this.nrm,e.nrm],[this.part,e.part]])for(let a of r)s.push(a);for(let s=0;s<i;s++)this.mat.push(t,0);return this}sheet(e,t,n,i={}){let s=[];for(let a=0;a<e.length;a+=3){let[o,l,h]=[e[a],e[a+1],e[a+2]],u=l.map((p,y)=>p-o[y]),f=h.map((p,y)=>p-o[y]),c=(u[1]*f[2]-u[2]*f[1])*n[0]+(u[2]*f[0]-u[0]*f[2])*n[1]+(u[0]*f[1]-u[1]*f[0])*n[2];s.push(...o,...c<0?h:l,...c<0?l:h)}let r=new vt;return r.setAttribute("position",new et(s,3)),r.computeVertexNormals(),this.add(r,t,0,0,0,i)}thorn(e,t,n,i,s,r,a,o,l,h={},u=0){let f=new oi(r,s,6,4),c=f.getAttribute("position");for(let p=0;p<c.count;p++){let y=c.getY(p)/s+.5;c.setX(p,c.getX(p)+o*y*y*s),c.setY(p,c.getY(p)+s/2)}return f.computeVertexNormals(),this.add(f,l,e,t,n,{...h,s:[1,1,a],rot:[u,0,i-Math.PI/2]})}rod(e,t,n,i,s,r={}){let a=new V(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=a.length(),l=new Vt().setFromQuaternion(new Zt().setFromUnitVectors(new V(0,1,0),a.divideScalar(o)));return this.add(new Ai(i,n,o,7,5),s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,{...r,rot:[l.x,l.y,l.z]})}box(e,t,n,i,s,r,a,o){return this.add(new ai(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Ai(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new oi(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Ri(e,e<.07?8:12,e<.07?6:8),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new Hs(e,0),t,n,i,s,r)}build(){let e=new vt;return e.setAttribute("position",new et(this.pos,3)),e.setAttribute("color",new et(this.col,3)),e.setAttribute("aMat",new et(this.mat,2)),e.setAttribute("aPart",new et(this.part,4)),e.setAttribute("normal",new et(this.nrm,3)),e.setIndex(this.idx),e}}var Ia="#5e4128",Ql="#6f747c",ms="#e8eef7";function Sx(e){let t=e.len/2,n=[],i=e.top-e.chest,s=e.hip-e.rump,[r,a,o]=e.head,l=(c,p,y,T,x,m={})=>n.push({a:c,b:p,r:[y,T],c:x,...m});if(l([t*.82,i,0],[t*.1,i-.01,0],e.chest,e.chest*.95,e.fur,{wide:e.wide}),l([t*.1,i,0],[-t*.5,s+e.rump-e.waist,0],e.chest*.92,e.waist,e.fur,{wide:e.wide}),l([-t*.45,s,0],[-t*.9,s-.01,0],e.rump,e.rump*.88,e.fur,{wide:e.wide}),e.hump)l([t*.75,e.top-e.hump*.4,0],[t*.3,e.top-e.hump*.7,0],e.hump,e.hump*.8,e.back,{wide:.9});let h=[t*.8,i+e.chest*.3,0],u={part:3,pivot:h};l([t*.8,i+e.chest*.25,0],[r-o*.5,a-o*.1,0],e.neck[0],e.neck[1],e.fur,{...u,wide:e.neck[2]}),l([r-o*.2,a,0],[r+o*.45,a-o*.08,0],o,o*.82,e.fur,u),l([r+o*.6,a-o*.2,0],[r+o+e.snout,a-o*.42,0],o*.62,e.muzzle,e.face,u),l([r+o*.3,a-o*.6,0],[r+o*.8+e.snout*.8,a-o*.42-e.muzzle*.8,0],o*.45,e.muzzle*.62,e.belly,u);for(let c of[-1,1]){l([r+o*.15,a-o*.35,c*o*.55],[r+o*.5,a-o*.35,c*o*.4],o*.5,o*.35,e.fur,u);let p=c*e.stance,y=e.leg,T={part:c>0?1:2,pivot:[t*.72,i,e.top*.3]},x={part:c>0?2:1,pivot:[-t*.72,s,e.hip*.3]},m=e.bold??1;l([t*.68,i+e.chest*.25,p*.95],[t*.6,e.top*.5,p],y*2.5*m,y*1.5,e.fur,T),l([t*.6,e.top*.5,p],[t*.7,e.top*.25,p],y*1.4,y,e.legs,T),l([t*.7,e.top*.25,p],[t*.71,y*.9,p],y*.95,y*.9,e.legs,T),l([t*.71,y*.75,p],[t*.71+e.foot,y*.6,p],y*1.05,y*.8,e.legs,{...T,wide:1.15}),l([-t*.72,s+e.rump*.1,p*.9],[-t*.55,e.hip*.5,p],y*3.1*m,y*1.7,e.fur,x),l([-t*.55,e.hip*.5,p],[-t*.92,e.hip*.29,p],y*1.55,y*.95,e.legs,x),l([-t*.92,e.hip*.29,p],[-t*.84,y*.9,p],y*.95,y*.85,e.legs,x),l([-t*.84,y*.75,p],[-t*.84+e.foot,y*.6,p],y*1.05,y*.8,e.legs,{...x,wide:1.15})}let f={part:4,pivot:[-t*.9,s+e.rump*.5,0]};for(let c=1;c<e.tail.length;c++){let[p,y,T]=e.tail[c-1],[x,m,M]=e.tail[c];l([-t-p,y,0],[-t-x,m,0],T,M,c>1?e.dark:e.back,f)}return n}var er=(e)=>({x:e.head[0],y:e.head[1],r:e.head[2],o:{part:3,hide:e.hide*.5,pivot:[e.len*.4,e.top-e.chest*.7,0]}});function td(e,t,n,i,s,r){let{p:a,n:o}=js(t,n,i),l=(d,b)=>d[0]*b[0]+d[1]*b[1]+d[2]*b[2],h=Math.cos(s.tilt??0),u=-Math.sin(s.tilt??0),f=[h,u,0],c=l(f,o),p=f.map((d,b)=>d-o[b]*c),y=Math.hypot(...p)||1,T=p.map((d)=>d/y),x=[o[1]*T[2]-o[2]*T[1],o[2]*T[0]-o[0]*T[2],o[0]*T[1]-o[1]*T[0]];if(x[1]<0)x=x.map((d)=>-d);let m=(d,b,R)=>[0,1,2].map((I)=>a[I]+T[I]*d+x[I]*b+o[I]*R),M=14,E=(d,b)=>[Math.cos(d)*s.long*b,Math.sign(Math.sin(d))*Math.abs(Math.sin(d))**1.25*s.high*b],w=(d,b,R,I,P=0,N=1,U=1,C=0,O=0,B=!1)=>{let F=[];for(let ne=0;ne<M;ne++){let X=(J)=>{let fe=J/M*6.2832,[le,ie]=B?[Math.cos(fe)*s.high*d,Math.sin(fe)*s.high*d]:E(fe,d);return m(le*N+C,ie*U+O,R)};F.push(m(C,O,b),X(ne),X(ne+1))}e.sheet(F,I,o,{...r,hide:0,glow:P})},v=s.high;if(w(1.32,v*.3,-v*.25,"#0c0a09"),w(1,v*.46,v*.16,s.white??s.iris,s.glow??0),s.white)w(.86,v*.5,v*.3,s.iris,s.glow??0,1,1,v*.1,0,!0);w(.52,v*.56,v*.44,"#060505",0,s.slit??1,1.25,v*.1,0,!0),w(.17,v*.66,v*.6,"#ffffff",.8,1,1,v*.42,v*.34,!0);let S=[];for(let d=0;d<8;d++){let b=d/8*3.1416,R=(d+1)/8*3.1416,I=(O,B,F,ne)=>{let[X,J]=E(O,B);return m(X,J-ne*Math.sin(O),F)},[P,N,U,C]=[I(b,1.12,v*.62,v*.22),I(R,1.12,v*.62,v*.22),I(b,1.75,-v*.2,0),I(R,1.75,-v*.2,0)];S.push(P,N,U,N,C,U)}e.sheet(S,s.lid,[o[0]+x[0],o[1]+x[1],o[2]+x[2]],r)}function ps(e,t){let n=ql(Sx(e),{cell:e.cell,blend:e.cell*.72,shag:e.shag,belly:e.belly,back:e.back}),i=new _n().skin(n,e.hide),{x:s,y:r,r:a,o}=er(e),l=js(n,[s+a*.6,r-a*.3,0],[1,.04,0]).p,h=e.muzzle,u={...o,hide:0};i.ball(h*.72,"#171312",l[0]-h*.3,l[1]+h*.22,0,{...u,s:[.72,.62,1]});for(let f of[-1,1])i.ball(h*.17,"#000000",l[0]+h*.16,l[1]+h*.2,f*h*.32,{...u,s:[.6,1,.8]}),td(i,n,[s+a*.28,r+a*.02,0],[.5,.42,f*(t.side??.85)],{...t,long:a*t.long,high:a*t.high,lid:e.back},o);return i}function Qs(e,t,n,i,s,r=.1){let{x:a,y:o,r:l,o:h}=er(t);for(let u of[-1,1])if(s)e.cone(i,n,8,t.fur,a-l*.3,o+l*.75+n*.32,u*l*.55,{...h,s:[.55,1,1],rot:[u*.22,0,r]}),e.cone(i*.62,n*.75,6,t.belly,a-l*.3+i*.3,o+l*.75+n*.26,u*l*.57,{...h,s:[.5,1,1],rot:[u*.22,0,r]});else e.ball(i,t.fur,a-l*.25,o+l*.85,u*l*.72,{...h,s:[.55,n/i,1]}),e.ball(i*.6,t.dark,a-l*.25+i*.32,o+l*.85,u*l*.74,{...h,s:[.5,n/i,1]});return e}function wx(e){let{x:t,y:n,r:i,o:s}=er(jl);for(let r of[-1,1]){let a=(l,h=0)=>[t-i*.35-l*.42+h,n+i*.8+l,r*(i*.38+l*.16)],o={...s,rot:[r*.16,0,.4]};e.ball(.105,jl.fur,...a(.075),{...o,s:[.2,1,.36]}).ball(.08,"#c79c8b",...a(.075,.013),{...o,s:[.16,1,.3]}).ball(.028,"#2c2621",...a(.165),{...o,s:[.4,1,.75]})}return e}function $l(e,t,n,i="#1d1916"){let s=t.len/2,r=t.leg;for(let a of[-1,1])for(let[o,l,h]of[[s*.71,a>0?1:2,[s*.72,t.top-t.chest,t.top*.3]],[-s*.84,a>0?2:1,[-s*.72,t.hip-t.rump,t.hip*.3]]])for(let u of[-1,0,1])e.cone(n*.3,n,5,i,o+t.foot+r*.75,n*.32,a*t.stance+u*r*.62,{part:l,pivot:h,rot:[0,0,-1.9]});return e}var Zl={fur:"#7f7e7d",dark:"#2f2f34",belly:"#cfcac0",back:"#34353b",legs:"#b0a899",face:"#a39d93",len:1,top:.84,hip:.81,chest:.2,waist:.135,rump:.155,wide:.8,neck:[.17,.12,.85],head:[.8,.98,.125],snout:.15,muzzle:.045,leg:.042,foot:.07,stance:.115,tail:[[-.06,.74,.05],[.14,.6,.085],[.3,.4,.075],[.36,.27,.025]],cell:.0377,shag:.016,hide:1},Ca={fur:"#54493f",dark:"#1f1a17",belly:"#6b5d50",back:"#332b26",legs:"#2a2420",face:"#71635a",len:1.02,top:.86,hip:.74,chest:.29,waist:.24,rump:.21,wide:.72,neck:[.24,.17,.8],head:[.8,.6,.165],snout:.22,muzzle:.07,leg:.044,foot:.045,stance:.13,tail:[[-.05,.6,.025],[.06,.48,.016],[.08,.36,.024]],hump:.13,cell:.0416,shag:.02,hide:1.2},Ra={fur:"#4f4036",dark:"#241c18",belly:"#3a2f28",back:"#7b6857",legs:"#2f2620",face:"#94806c",len:1.5,top:1.24,hip:1.12,chest:.4,waist:.38,rump:.36,wide:.86,neck:[.32,.23,.9],head:[1.16,1.12,.23],snout:.17,muzzle:.085,leg:.105,foot:.15,stance:.24,tail:[[-.08,.86,.07],[.02,.8,.05]],hump:.22,cell:.065,shag:.026,hide:1.1,bold:.95},Jl={...Ra,fur:"#b9c1cb",dark:"#5d6877",belly:"#8a95a5",back:"#e9eef4",legs:"#8b97a8",face:"#d3d9e0",shag:.036,hump:.27,chest:.43},Kl={fur:"#806a57",dark:"#43362c",belly:"#d8cbb8",back:"#5d4b3d",legs:"#6e5c4d",face:"#66564a",len:1,top:1.12,hip:1.1,chest:.205,waist:.17,rump:.175,wide:.78,neck:[.15,.085,.8],head:[.82,1.5,.095],snout:.15,muzzle:.042,leg:.033,foot:.035,stance:.105,tail:[[-.05,1,.04],[.05,.9,.035]],cell:.0351,shag:.006,hide:.7},jl={fur:"#b9ad9b",dark:"#6d6153",belly:"#f1ece2",back:"#94876f",legs:"#cfc5b4",face:"#c4b8a5",len:.36,top:.29,hip:.33,chest:.085,waist:.095,rump:.12,wide:.88,neck:[.07,.055,.9],head:[.27,.37,.068],snout:.02,muzzle:.03,leg:.019,foot:.05,stance:.055,tail:[[-.02,.2,.035],[.02,.24,.045]],cell:.01755,shag:.004,hide:.8};function Ex(e){let{x:t,y:n,r:i,o:s}=er(Ca),r={...s,hide:0};for(let a of[-1,1])e.cone(.024,.15,6,"#efe6cf",t+i+.13,n-.05,a*.095,{...r,rot:[a*.45,0,-.15]});for(let a=0;a<17;a++){let o=a/16;e.cone(.028,.15-o*.06,4,Ca.dark,.5-o*.85,.93-o*.17,(a%2-.5)*.04,{rot:[(a%2-.5)*.5,0,.75]})}return e}function Tx(e){let{x:t,y:n,r:i,o:s}=er(Kl),r={...s,hide:0};for(let l of[-1,1]){let h=(f,c,p)=>[t-i*.3+f,n+i*.8+c,l*(i*.4+p)],u=[h(0,0,0),h(-.1,.17,.12),h(-.1,.38,.22),h(.02,.58,.24)];for(let f=1;f<4;f++)e.rod(u[f-1],u[f],.026-f*.004,.022-f*.004,"#a98f68",r);for(let[f,c]of[[h(0,.03,.02),h(.15,.12,.05)],[h(-.1,.18,.12),h(.08,.3,.16)],[h(-.1,.38,.22),h(-.17,.56,.27)]])e.rod(f,c,.015,.004,"#e0d0ae",r)}return e}function Ax(e){for(let t=0;t<22;t++){let n=t/21,i=.72-n*1.4,s=t%3-1;e.cone(.05,.26+t*7%5*.06,5,t%2?"#bfe6ff":"#8fd0ff",i,1.3-n*.16-Math.abs(s)*.07,s*.2,{rot:[s*.6,0,.55],glow:.35})}return e}function Rx(){let o=[],l=(M,E,w={})=>{for(let v=1;v<M.length;v++)o.push({a:M[v-1].slice(0,3),b:M[v].slice(0,3),r:[M[v-1][3],M[v][3]],c:E,...w})},h={part:8,pivot:[.8,2,0]},u={part:9,pivot:[-1.05,1.25,0]},f=[[.72,1.78,0,.55],[.2,1.62,0,.52],[-.4,1.42,0,.42],[-.95,1.32,0,.42]];l(f,"#b4c6d4",{wide:.88}),o.push({a:[.85,1.62,0],b:[.45,1.36,0],r:[.46,.42],c:"#b4c6d4",wide:.85});let c=[[.82,2,0,.44],[1.12,2.46,0,.33],[1.16,2.92,0,.265],[1.2,3.34,0,.235],[1.42,3.62,0,.22]],p=[[-1,1.26,0,.38],[-1.6,.86,.06,.3],[-2.2,.48,.26,.225],[-2.8,.26,.66,.17],[-3.2,.2,1.22,.125],[-3.25,.22,1.85,.085],[-2.9,.3,2.35,.04]];l(c,"#b4c6d4",h),l(p,"#b4c6d4",u),l([[1.42,3.62,0,.23],[1.68,3.58,0,.2]],"#b4c6d4",h),l([[1.72,3.56,0,.165],[2.12,3.42,0,.115]],"#b4c6d4",{...h,wide:1.15}),l([[1.6,3.4,0,.14],[2.02,3.22,0,.065]],"#b4c6d4",{...h,wide:1.2});for(let M of[-1,1]){l([[1.58,3.74,M*.15,.075],[1.86,3.62,M*.14,.05]],"#86a3b9",h),l([[1.45,3.5,M*.16,.11],[1.66,3.42,M*.14,.08]],"#b4c6d4",h),o.push({a:[2.1,3.48,M*.075],b:[2.16,3.47,M*.075],r:[.055,.045],c:"#b4c6d4",...h});let E={part:7,pivot:[.6,1.6,0]},w={part:7,pivot:[-.8,1.35,0]},v=(S,d,b="#b4c6d4")=>l(S.map(([R,I,P,N])=>[R,I,M*P,N]),b,d);v([[.62,1.72,.4,.34],[.5,1.2,.54,.235]],E),v([[.5,1.2,.54,.215],[.66,.66,.55,.15],[.7,.2,.55,.135]],E),v([[-.82,1.32,.36,.46],[-.52,.86,.56,.3]],w),v([[-.5,.82,.57,.26],[-.98,.46,.57,.15],[-.86,.17,.57,.13]],w);for(let[S,d]of[[.7,E],[-.84,w]])for(let b of[-1,0,1])v([[S,.14,.555,.13],[S+.32-Math.abs(b)*.05,.1,.555+b*.15,.085]],d)}let y=ql(o,{cell:.078,blend:.045,belly:"#e9f0f4",back:"#86a3b9"}),T=new _n().skin(y,-1),x=(M,E)=>{let w=Math.min(.9999,E)*(M.length-1),v=Math.floor(w),S=w-v,d=M[v],b=M[v+1];return{p:d.map((I,P)=>I+(b[P]-I)*S),a:Math.atan2(b[1]-d[1],b[0]-d[0]),yaw:Math.atan2(b[2]-d[2],b[0]-d[0])}},m=(M,E,w,v,S,d)=>{for(let b=0;b<E;b++){let R=(b+.5)/E,{p:I,a:P}=x(M,R),N=d.part?P-Math.PI/2:w+(v-w)*R,U=js(y,[I[0],I[1],0],[Math.cos(N),Math.sin(N),0]).p,C=I[3]*S;if(d.part&&U[0]>I[0]+I[3]*1.35)continue;T.ball(C,b%2?"#d9e4eb":"#e9f0f4",U[0]-Math.cos(N)*C*.2,U[1]-Math.sin(N)*C*.2,0,{...d,s:[.3,.5,1],rot:[0,0,N+.22]})}};m(c.slice(0,4),10,0,0,.7,h),m([[.7,2,0,.44],[.6,1.78,0,.5],[.3,1.62,0,.5],[-.2,1.5,0,.44],[-.6,1.42,0,.36]],13,-.05,-1.65,.72,{});for(let M=0;M<9;M++){let{p:E,a:w}=x(c,(M+.4)/9),v=w+Math.PI/2,S=.3+Math.sin(M/9*3)*.12;T.thorn(E[0]+Math.cos(v)*E[3]*.85,E[1]+Math.sin(v)*E[3]*.85,0,v+.5,S,S*.34,.32,.35,"#46708f",h)}for(let M=0;M<9;M++){let{p:E,a:w}=x(f,(M+.3)/9),v=w-Math.PI/2;T.thorn(E[0]+Math.cos(v)*E[3]*.9,E[1]+Math.sin(v)*E[3]*.9,0,v+.45,.36,.13,.32,.4,"#46708f")}for(let M=0;M<17;M++){let{p:E,yaw:w}=x(p,(M+.3)/17),v=.32-M*.012;T.thorn(E[0],E[1]+E[3]*.82,E[2],Math.PI/2+.5*-Math.cos(w),v,v*.36,.34,.3,"#46708f",u,-.5*Math.sin(w))}for(let M of[-.6,0,.6])T.add(new oi(.1,.55,4),"#46708f",-2.72+Math.abs(M)*-.05,.36+M*.16,2.6,{...u,s:[.35,1,1],rot:[1.35-M*.7,.5,0]});for(let M of[-1,1]){let E=(I,P,N)=>{for(let U=1;U<I.length;U++){let C=P*(1-(U-1)/(I.length-1))+.004,O=[I[U-1][0],I[U-1][1],M*I[U-1][2]];T.rod(O,[I[U][0],I[U][1],M*I[U][2]],C,P*(1-U/(I.length-1))+.004,N,h).add(new Ri(C,7,5),N,O[0],O[1],O[2],h)}};E([[1.48,3.78,.13],[1.24,3.94,.2],[.98,4,.27],[.76,4.14,.3],[.64,4.36,.29]],.085,"#e6e0cf"),E([[1.42,3.66,.2],[1.2,3.72,.32],[.98,3.86,.4]],.05,"#e6e0cf"),[[1.4,3.6,.42,.1],[1.38,3.48,.38,-.25],[1.42,3.36,.32,-.6],[1.5,3.28,.22,-.95]].forEach(([I,P,N,U])=>{let C=js(y,[I+.08,P,0],[-.25,0,M]).p,O=[C[0]+.05,C[1],C[2]-M*.04],B=[I-Math.cos(U)*N,P+Math.sin(U)*N+.08,O[2]+M*N*.55],F=[(I+B[0])/2+.03,(P+B[1])/2+.11,(O[2]+B[2])/2],ne=[(I+B[0])/2-.02,(P+B[1])/2-.09,(O[2]+B[2])/2];for(let X of[[.4,.3,M],[-.4,-.3,-M]])T.sheet([O,F,B,O,B,ne],"#46708f",X,h)});for(let I=0;I<3;I++)T.thorn(1.9-I*.13,3.58+I*.045,M*.05,1.9,.11+I*.03,.035,.6,.3,"#e6e0cf",h);T.ball(.022,"#16222c",2.2,3.485,M*.085,{...h,s:[.8,.7,1]});for(let[I,P,N,U]of[[2.12,3.33,.1,.12],[1.98,3.35,.125,.08],[1.86,3.38,.14,.07],[1.75,3.4,.145,.06]])T.cone(.022,U,5,"#fbf8ef",I,P-U*.4,M*N,{...h,rot:[Math.PI,0,.12]});T.cone(.02,.1,5,"#fbf8ef",2,3.31,M*.075,h),td(T,y,[1.66,3.55,0],[.42,.2,M],{iris:"#8fe0ff",long:.085,high:.05,tilt:.35,slit:.35,glow:.9,lid:"#4f7391"},{...h,hide:-1}),T.thorn(.36,1.22,M*.62,2.7,.3,.07,.6,-.2,"#46708f",{part:7,pivot:[.6,1.6,0]}).thorn(-1.08,.5,M*.6,2.7,.26,.06,.6,-.2,"#46708f",{part:7,pivot:[-.8,1.35,0]});for(let[I,P,N]of[[.7,.6,1.6],[-.84,-.8,1.35]])for(let U of[-1,0,1])T.thorn(I+.37-Math.abs(U)*.05,.13,M*.555+U*.165,.05,.2,.05,.8,-.35,"#2b3a46",{part:7,pivot:[P,N,0]});let w={part:M>0?5:6,pivot:[.35,2.05,M*.32]},v=(I,P,N)=>[.35+I,2.05+P,M*(.32+N)],S=v(-.5,.16,1.05),d=v(.3,.3,2.2),b=[v(-.15,.2,4.35),v(-1.05,.12,4),v(-1.8,.06,3.25),v(-2.2,0,2.3),v(-2.2,-.05,1.25),v(-1.65,-.2,.05)];T.rod(v(.05,-.05,-.12),S,.19,.1,"#b4c6d4",{...w,hide:-1}).rod(S,d,.115,.075,"#b4c6d4",{...w,hide:-1}).ball(.115,"#b4c6d4",...S,{...w,hide:-1}).ball(.095,"#b4c6d4",...d,{...w,hide:-1}),T.thorn(d[0]+.03,d[1]+.05,d[2],.7,.32,.055,.8,-.4,"#e6e0cf",w),b.slice(0,5).forEach((I)=>{T.rod(d,I,.055,.014,"#86a3b9",w),T.cone(.022,.13,5,"#e6e0cf",I[0]-.03,I[1],I[2]+M*.03,{...w,rot:[M*1.1,0,.8]})});let R=(I,P,N,U=1)=>{let B=(F,ne)=>{let X=F/5,J=ne/6,fe=1-.17*U*Math.sin(J*Math.PI)*X;return[0,1,2].map((le)=>I[le]+(P[le]+(N[le]-P[le])*J-I[le])*X*fe-(le===1?Math.sin(J*Math.PI)*X*.13*U:0))};for(let F=0;F<5;F++){let ne=[];for(let J=0;J<6;J++){let[fe,le,ie,ce]=[B(F,J),B(F+1,J),B(F,J+1),B(F+1,J+1)];ne.push(fe,le,ie,le,ce,ie)}let X="#"+new Ie("#3f6885").lerp(new Ie("#8fb6cd"),U?F/4:.25).getHexString();for(let J of[1,-1])T.sheet(ne,X,[0,J,0],{...w,hide:.35})}};for(let I=0;I<5;I++)R(d,b[I],b[I+1]);R(b[5],d,S,0),R(b[5],S,v(0,0,0),0)}return T}var nd={hare:()=>wx(ps(jl,{iris:"#2f1d12",long:.27,high:.2,side:1.3})),deer:()=>Tx(Qs(ps(Kl,{iris:"#2b1a10",long:.3,high:.21,side:1.3}),Kl,.2,.06,!0,.5)),wolf:()=>$l(Qs(ps(Zl,{iris:"#c98a34",long:.23,high:.125,tilt:.4,glow:.25}),Zl,.2,.075,!0),Zl,.05),boar:()=>Ex(Qs(ps(Ca,{iris:"#4a3322",long:.17,high:.11,tilt:.2,side:1.1}),Ca,.18,.08,!0,.5)),bear:()=>$l(Qs(ps(Ra,{iris:"#5c4028",long:.16,high:.105,tilt:.25}),Ra,.1,.1,!1),Ra,.1),boss:()=>Ax($l(Qs(ps(Jl,{iris:"#58c8ff",long:.19,high:.115,tilt:.45,glow:.8}),Jl,.1,.1,!1),Jl,.13)),dragon:Rx};function id(){let e=new _n;for(let t=0;t<9;t++){let n=t/9*6.283;e.rock(.13+t%3*.02,Ql,Math.cos(n)*.52,.07,Math.sin(n)*.52,{rot:[t,t*2,0],jitter:.3})}for(let t=0;t<5;t++){let n=t/5*6.283;e.cyl(.055,.075,.72,7,Ia,Math.cos(n)*.17,.27,Math.sin(n)*.17,{rot:[Math.sin(n)*.75,0,-Math.cos(n)*-.75],jitter:.25})}return e.ball(.3,"#2a1a12",0,.03,0,{s:[1.3,.25,1.3]})}function sd(){let e=new _n;for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=(n+t%2*.5)/7*6.283,s=.48-t*.045;e.box(.44-t*.03,.27,.26,t%2?"#666b74":"#777c85",Math.cos(i)*s,.14+t*.27,Math.sin(i)*s,{rot:[0,-i+Math.PI/2,0],jitter:.35})}e.cyl(.36,.5,1.4,12,"#50555d",0,.7,0),e.cyl(.62,.36,.34,10,"#3c332c",0,1.52,0).cyl(.66,.66,.07,10,"#8a6a3a",0,1.7,0).ball(.5,"#1c1512",0,1.66,0,{s:[1,.25,1]});for(let t=0;t<6;t++)e.cyl(.05,.06,.8,6,Ia,Math.cos(t*1.05)*.2,1.8,Math.sin(t*1.05)*.2,{rot:[Math.sin(t*1.05)*1.1,0,Math.cos(t*1.05)*1.1],jitter:.2});for(let t=0;t<4;t++)e.ball(.16,ms,Math.cos(t*1.57+.4)*.62,.05,Math.sin(t*1.57+.4)*.62,{s:[1.6,.6,1.6]});return e}function ec(e){let t=new _n().box(.74,.36,.48,"#6b4526",0,.2,0,{jitter:.2});for(let i of[-.27,.27])t.box(.08,.38,.5,"#8b8f97",i,.2,0);let n=e?{rot:[-1.15,0,0]}:{};if(t.box(.76,.13,.5,"#7d5330",0,e?.56:.44,e?-.3:0,{...n,jitter:.2}),e)return t.box(.64,.02,.38,"#1b120b",0,.385,0);return t.box(.1,.14,.05,"#d9a94a",0,.36,.26,{glow:.5}).box(.7,.05,.42,ms,0,.525,-.02)}function rd(){let e=new _n,i=Math.PI/4;for(let f=1;f<9;f++){let c=i+f/9*6.283;e.rock(.19,Ql,Math.cos(c)*.52,.12,Math.sin(c)*.52,{rot:[f,f*2,0],s:[1.15,.9,1.15],jitter:.3})}e.cyl(.54,.58,.2,14,"#565a62",0,.1,0),e.ball(.56,"#7a5642",0,.36,0,{s:[1,1.1,1],jitter:.14}).ball(.3,"#8a6650",-.06,.8,-.06,{s:[1,.55,1]}),e.cyl(.11,.17,.42,9,"#5c3e2f",-.16,1.02,-.2,{jitter:.15}).cyl(.15,.13,.08,9,"#7a5642",-.16,1.25,-.2).cyl(.09,.09,.02,9,"#160d09",-.16,1.295,-.2);let s=(f,c)=>[Math.SQRT1_2*(c+f),Math.SQRT1_2*(c-f)],[r,a]=s(0,.46),[o,l]=s(0,.58),[h,u]=s(0,.66);e.ball(.25,"#1a0d08",r,.4,a,{s:[1,1.05,.62],rot:[0,i,0]}).ball(.16,"#ff7a1e",o,.27,l,{s:[1.1,.55,.5],rot:[0,i,0],glow:.9});for(let f=0;f<=6;f++){let c=f/6*Math.PI,[p,y]=s(Math.cos(c)*.29,.53);e.box(.13,.14,.2,f%2?"#7b808a":"#62676f",p,.36+Math.sin(c)*.3,y,{rot:[0,i,c],jitter:.2})}return e.box(.62,.1,.24,"#6a6f78",h,.13,u,{rot:[0,i,0],jitter:.15})}function ad(){let e=new _n;for(let n=0;n<8;n++){let i=n/8*6.283+.2,s=Math.cos(i),r=Math.sin(i),a=n%2?.56:.48,o=n%2?.62:.86;e.rod([-s*.12,.02,-r*.12],[s*a,o,r*a],.06,.045,Ia,{jitter:.25}),e.rod([s*a,o,r*a],[s*(a+.13),o+.17,r*(a+.13)],.045,.004,"#d9b98a")}e.cyl(.15,.17,.12,8,"#9c7a4e",0,.24,0);for(let n=0;n<5;n++)e.rock(.12,Ql,Math.cos(n*1.257)*.26,.06,Math.sin(n*1.257)*.26,{rot:[n,n,0],jitter:.3});return e}function od(){let e=new _n;e.box(1.06,.34,.98,"#5a3f31",0,.14,0,{jitter:.12}).box(1,.66,.84,"#76543f",0,.6,0,{jitter:.12});for(let t=0;t<3;t++)for(let n of[-.26,.26])for(let i of[-.43,.43])e.box(.46,.15,.06,t%2?"#85614a":"#694835",n+(t%2?.06:-.03),.4+t*.2,i,{jitter:.25});for(let t of[-.38,.38])for(let n of[-.3,.3])e.cyl(.055,.065,1.25,7,Ia,t,.6,n,{jitter:.2});return e.ball(.3,ms,-.16,.92,.06,{s:[1.1,.25,.9]}).ball(.2,ms,.28,.92,-.14,{s:[1,.25,1]})}function ld(){let e=new _n,t=["#7d4f39","#68402e","#8d5f47"];for(let[n,i,s,r]of[[0,0,.42,0],[.3,.2,.28,1],[-.3,.16,.3,2],[.06,-.32,.28,1],[-.22,-.24,.22,0]])e.ball(s,t[r],n,s*.2,i,{s:[1,.72,1],jitter:.2});return e.box(.2,.14,.17,t[2],.44,.07,-.2,{rot:[0,.5,0],jitter:.25}).box(.17,.13,.16,t[0],.42,.2,-.17,{rot:[0,1.1,.1],jitter:.25}),e.ball(.2,ms,-.3,.24,.12,{s:[1,.3,1]}).ball(.16,ms,.05,.32,-.12,{s:[1.2,.25,1]})}var fd=`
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
`,pd="{ vec3 pp = position; animate(pp, objectNormal); }",md="vBuild = 1.; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); } vHide = hideUv();",Cx="{ vec4 hd = texture2D(uHide, vHide.xy); diffuseColor.rgb *= vHide.z >= 0. ? mix(1., .45 + hd.r * 1.1, min(1., vHide.z)) : .5 + hd.g * .85; }",nc=`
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
}`,gd=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function cd(e,t,n,i,s,r){let a=r?new hs({side:zt}):new Ws({color:"#ffffff",specular:new Ie(s.shine,s.shine,s.shine),shininess:34,side:zt}),o=e.models[t],l={uLo:{value:new V(...o.lo)},uExt:{value:new V(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(h)=>{if(Object.assign(h.uniforms,i,l),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
      ${r?"":gd}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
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
`+nc)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}class xd{name;cap;n=0;meshes=[];mat4;team;anim;looks=[];constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new sn(new Float32Array(n*3),3),this.anim=new sn(new Float32Array(n*4),4),this.mat4=new sn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o={full:cd(e,t,r.arr,i,s,!1),lite:Yu(e,t,r.arr,i,s)};this.looks.push(o);let l=new os(a,o.full,1);l.instanceMatrix=this.mat4,l.customDepthMaterial=cd(e,t,r.arr,i,s,!0),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0,l.count=0,this.meshes.push(l)}}setLite(e){this.meshes.forEach((t,n)=>{t.material=this.looks[n][e?"lite":"full"]})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,h=0,u=s,f=s){if(this.n>=this.cap)return;let c=this.mat4.array,p=this.n*16,y=Math.cos(i)*s,T=Math.sin(i)*s;c[p]=y/s*f,c[p+1]=0,c[p+2]=-T/s*f,c[p+3]=0,c[p+4]=0,c[p+5]=u,c[p+6]=0,c[p+7]=0,c[p+8]=T,c[p+9]=0,c[p+10]=y,c[p+11]=0,c[p+12]=e,c[p+13]=t,c[p+14]=n,c[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,h)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var _d=Qu();function hd(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uHide:{value:_d}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+fd).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":pd)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+md).replace("#include <color_vertex>",`vColor.rgb = mix(color * iTeam, vec3(1.), max(iAnim.w, 0.));
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild; varying vec3 vHide; uniform sampler2D uHide;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <color_fragment>",`#include <color_fragment>
`+Cx).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+nc)},e.customProgramCacheKey=()=>JSON.stringify(n)}class vd{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new sn(new Float32Array(t*3),3),this.anim=new sn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new os(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,h=0,u=s,f=0){if(this.n>=this.cap)return;let c=this.mesh.instanceMatrix.array,p=this.n*16,y=Math.cos(i),T=Math.sin(i),x=Math.cos(f),m=Math.sin(f);c[p]=y*x*s,c[p+1]=m*s,c[p+2]=-T*x*s,c[p+3]=0,c[p+4]=-y*m*u,c[p+5]=x*u,c[p+6]=T*m*u,c[p+7]=0,c[p+8]=T*s,c[p+9]=0,c[p+10]=y*s,c[p+11]=0,c[p+12]=e,c[p+13]=t,c[p+14]=n,c[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,h),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var tc=["villager","villagerF","villager2","villagerF2","villager3","villagerF3"],ud=/^(tree|bush|mine|rock|arrow)/,dd=1100,Ix=4;class ic{canvas;renderer;scene=new Qr;camera=new Wt(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uHaze:{value:new dt(.36,.43,.55,0)},uSunC:{value:new Ie},uSkyC:{value:new Ie},uGndC:{value:new Ie},uFire:{value:Ta},uGlow:{value:new V},uBig:{value:[0,1,2,3].map(()=>new dt)}};bigN=0;a;models={};things={};teams=tn.map((e)=>new Ie(e));white=new Ie("#ffffff");size=64;target=new V(32,0,32);dist=26;time=0;quality=2;root=null;sun;sky;lamps=[];glow;uMat;uDepth;liteMat;grounds=[];groundLook=null;tones=[];shade=new Float32Array(1);mapDirty=!1;litAt=-1;near=[];blobs;blobN=0;rows=720;get lite(){return this.quality===0}wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new V(-99,0,0);puffs=[];pGeo=new vt;shots=[];snow;rings;ringN=0;bars;discs;warns;warnN=0;yaw=Math.PI/4;shake=0;constructor(e,t=!1){this.canvas=e;this.renderer=new zl({canvas:e,antialias:!t,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=si,this.renderer.toneMapping=Ls,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vi,this.scene.background=new Ie(.03,.04,.055),this.scene.add(this.sky=new ha("#9fbbe8","#565a68",1.35)),this.sun=new pa("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.scene.add(this.sun,this.sun.target);for(let h=0;h<Ix;h++){let u=new Xs("#ff9a45",0,17,1.5);this.lamps.push(u),this.scene.add(u)}this.scene.add(this.glow=new Xs("#ffc48a",0,20,1.2)),this.uMat=new la({vertexColors:!0}),this.uDepth=new hs,hd(this.uMat,this.u,{}),hd(this.uDepth,this.u,{}),this.liteMat=$u(this.u,_d,fd,md,pd);for(let[h,u]of Object.entries(nd))this.things[h]=this.batch(u().build(),h==="dragon"?2:60);this.things.fire=this.batch(id().build(),40),this.things.beacon=this.batch(sd().build(),8),this.things.chest=this.batch(ec(!1).build(),30),this.things.chestOpen=this.batch(ec(!0).build(),30),this.things.oven=this.batch(rd().build(),20),this.things.spikes=this.batch(ad().build(),90),this.things.mud=this.batch(od().build(),90),this.things.clay=this.batch(ld().build(),60);for(let[h,u]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(h,new yt(new Float32Array(dd*u),u).setUsage(ol));let n=new Dt({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),i=new ks(this.pGeo,n);i.frustumCulled=!1,i.renderOrder=3,i.name="puffs",this.scene.add(i);let s=new vt,r=new Float32Array(7800);for(let h=0;h<r.length;h++)r[h]=Math.random();s.setAttribute("position",new yt(r,3));let a=new Dt({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44},uW:{value:0}},vertexShader:"uniform float uT,uScale,uR,uW; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*(.5+uW*9.), -uT*(1.+q.z*.8+uW*4.), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new ks(s,a),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.snow.geometry.setDrawRange(0,700);let o=(h,u,f,c=!1)=>{let p=new os(h,new zs({transparent:!0,opacity:u,depthWrite:!1,toneMapped:!1,side:zt,blending:c?Ps:Mi}),f);return p.frustumCulled=!1,p.count=0,p.renderOrder=1,p.setColorAt(0,this.white),this.scene.add(p),p};this.rings=o(new cs(.86,1,28).rotateX(-Math.PI/2),.95,200),this.discs=o(new ls(1,40).rotateX(-Math.PI/2),.3,24),this.warns=o(new cs(.93,1,44).rotateX(-Math.PI/2),.95,24);for(let h of[this.discs,this.warns])h.material.depthTest=!1;this.blobs=o(new ls(1,14).rotateX(-Math.PI/2),.34,160),this.blobs.material=Zu(),this.blobs.renderOrder=0;let l=new ma;l.setAttribute("position",new et([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iPos",new sn(new Float32Array(1200),4)),l.setAttribute("iBar",new sn(new Float32Array(600),2)),this.bars=new Yt(l,new Dt({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e,this.tones=Ju(e);let t=(a,o,l)=>{let h=new xd(e,a,o,this.u,l);this.models[a]=h;for(let u of h.meshes)this.scene.add(u)},n={skin:!0,snow:0,relief:0,shine:.16};for(let a of tc)t(a,8,n);let i={skin:!1,snow:.85,relief:.05,build:!0,shine:.04};for(let a of["a1_house","a1_house2","a1_depot","tower","w1_post"])t(a,a==="w1_post"?180:40,{...i,snow:a==="w1_post"?.4:.85});t("w1_wall",180,{...i,snow:.35});let s={skin:!1,snow:.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:.5});let r={skin:!1,snow:.55,relief:.06,shine:.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:.3});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",60,{...r,snow:0,relief:0})}batch(e,t){let n=new vd(e,t,this.uMat,this.uDepth);return this.scene.add(n.mesh),n}loadMap(e,t,n,i,s,r){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((M)=>{if(M instanceof Yt)M.geometry.dispose()});this.root=new ti,this.scene.add(this.root),this.puffs=[],this.shots=[];let a=this.pad,o=e+a*2+1;this.hs=o,this.h=new Float32Array(o*o);let l=(M,E)=>M>=0&&E>=0&&M<e&&E<e&&t[E*e+M]==="1";for(let M=0;M<o;M++)for(let E=0;E<o;E++){let w=E-a,v=M-a,S=un(w/10,v/10,s+40)*1.9+un(w/3.5,v/3.5,s+41)*.32;for(let P of n){let N=Math.hypot(w-P.x,v-P.y);if(N<7)S=.95+(S-.95)*Math.max(0,Math.min(1,(N-3)/4))}let d=0;for(let[P,N]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(w+P,v+N))d++;if(d)S=d===4?.02:.3;let b=Math.max(0,-w,-v,w-e,v-e),R=Math.max(-w,-v,0)>=Math.max(w-e,v-e,0)?1.25:.42,I=.35+un(w/4.2,v/4.2,s+3)*1.1+Math.abs(un(w/1.7,v/1.7,s+4)-.5)*.7;this.h[M*o+E]=S+(b>1?Math.min(9,(b-1)*.8)*I*R:0)}let h=new Float32Array(e*e);for(let[,M,E,w]of i)if(M===0){for(let v=-2;v<=2;v++)for(let S=-2;S<=2;S++)if(E+S>=0&&w+v>=0&&E+S<e&&w+v<e)h[(w+v)*e+E+S]+=.16/(1+Math.hypot(S,v))}let u=new Float32Array(o*o*3),f=new Float32Array(o*o*4),c=new Float32Array(o*o*4),p=new Float32Array(o*o*4),y=this.tones.map((M)=>.35+(M.r+M.g+M.b)/3);for(let M=0;M<o;M++)for(let E=0;E<o;E++){let w=E-a,v=M-a,S=M*o+E;u[S*3]=w,u[S*3+1]=this.h[S],u[S*3+2]=v;let d=this.h[M*o+Math.min(o-1,E+1)]-this.h[M*o+Math.max(0,E-1)],b=this.h[Math.min(o-1,M+1)*o+E]-this.h[Math.max(0,M-1)*o+E],R=Math.hypot(d,b)/2,I=0;for(let[B,F]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(l(w+B,v+F))I++;let P=un(w/5.5,v/5.5,s+22)*.65+un(w/2,v/2,s+23)*.35,N=[1,0,0,0,0,0,0,0];if(N[1]=Math.max(0,Math.min(1.2,(P-.56)*6)),N[2]=Math.max(0,Math.min(2.5,(R-.42)*5)),w>=0&&v>=0&&w<e&&v<e)N[4]=Math.min(1.1,Math.max(0,h[v*e+w]-.42)*1.5);if(I===4)N[0]=.12,N[1]=N[4]=0,N[5]=1.6;else if(I)N[5]=.55,N[6]=.35;f.set(N.slice(0,4),S*4),c.set(N.slice(4),S*4);let C=y.map((B,F)=>Math.pow(N[F]*B,3.5)),O=C.reduce((B,F)=>B+F,0)-C[0]||1e-9;for(let B=1;B<C.length;B++){let F=this.tones[B];p[S*4]+=F.r*C[B]/O,p[S*4+1]+=F.g*C[B]/O,p[S*4+2]+=F.b*C[B]/O}p[S*4+3]=O/(O+C[0])}let T=new vt;T.setAttribute("position",new yt(u,3)),T.setAttribute("wA",new yt(f,4)),T.setAttribute("wB",new yt(c,4)),T.setAttribute("aOther",new yt(p,4));let x=[];for(let M=0;M<o-1;M++)for(let E=0;E<o-1;E++){let w=M*o+E;x.push(w,w+o,w+1,w+1,w+o,w+o+1)}T.setIndex(x),T.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let M of n)this.tread(M.x,M.y,3.6,200);this.wearTex?.dispose(),this.wearTex=new xn(this.wear,e,e,Xr),this.wearTex.magFilter=this.wearTex.minFilter=At,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex,this.groundLook?.full.dispose(),this.groundLook?.lite.dispose(),this.groundLook={full:this.groundMaterial(),lite:Ku(this.a,this.u,this.tones)},this.grounds=[];for(let M=0;M<o-1;M+=18)for(let E=0;E<o-1;E+=18){let w=[],v=Math.min(o-1,E+18),S=Math.min(o-1,M+18),d=0;for(let I=M;I<S;I++)for(let P=E;P<v;P++){let N=I*o+P;w.push(N,N+o,N+1,N+1,N+o,N+o+1),d=Math.max(d,this.h[N],this.h[N+o+1])}let b=new vt;for(let I in T.attributes)b.setAttribute(I,T.attributes[I]);b.setIndex(w),b.boundingSphere=new Rn(new V((E+v)/2-a,d/2,(M+S)/2-a),Math.hypot(v-E,S-M,d)/2+.5);let R=new Yt(b,this.lite?this.groundLook.lite:this.groundLook.full);R.receiveShadow=!0,R.renderOrder=.5,this.grounds.push(R),this.root.add(R)}this.stones=[];let m=new Set(i.map(([,,M,E])=>E*e+M));for(let M=0;M<e*1.6;M++){let E=(S)=>un(M*13.7+S*31.1,S*7.3+M*.91,s+77),w=E(1)*e*1.3-e*.15,v=E(2)*e*1.3-e*.15;if(m.has((v|0)*e+(w|0))||l(w|0,v|0)||n.some((S)=>Math.hypot(S.x-w,S.y-v)<7))continue;this.stones.push({x:w,y:v,r:E(3)*6.3,k:M})}this.nodes.clear(),this.shade=new Float32Array(e*e);for(let[M,E,w,v]of i)if(this.nodes.set(M,{t:E,x:w,y:v}),E===0)this.cast(w,v,1);this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new xn(new Uint8Array(e*e*4),e,e,qt);for(let M=0;M<r.length;M++)if(r[M]==="1")this.fogCur[M]=.5;this.mapDirty=!0,this.litAt=-1,this.fogTex.magFilter=this.fogTex.minFilter=At,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+.5-e,r+.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(230,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}cast(e,t,n){let i=this.size;for(let[s,r,a]of[[0,0,.34],[1,-1,.3],[0,-1,.24],[1,0,.14],[1,-2,.14]])if(e+s>=0&&t+r>=0&&e+s<i&&t+r<i)this.shade[(t+r)*i+e+s]+=a*n;this.mapDirty=!0}bakeMap(){if(this.time-this.litAt<.1&&this.litAt>=0)return;this.litAt=this.time;let e=this.fogTex.image.data,t=this.size;for(let n=0,i=1;n<t*t;n++,i+=4)e[i]=0;if(this.mapDirty){for(let n=0;n<t*t;n++)e[n*4+3]=Math.min(.8,this.shade[n])*255;this.mapDirty=!1}for(let n=0;n<t*t;n++)e[n*4+2]=this.wear[n];for(let n of this.near.slice(0,10)){let s=n.power*(3+this.dark*13);for(let r=Math.max(0,Math.floor(n.z-10));r<=Math.min(t-1,n.z+10);r++)for(let a=Math.max(0,Math.floor(n.x-10));a<=Math.min(t-1,n.x+10);a++){let o=Math.hypot(a+.5-n.x,r+.5-n.z),l=Math.hypot(o,1.3);if(o>10)continue;let h=(r*t+a)*4+1,u=e[h]/255,f=s*Math.pow(l,-1.5)*(.1+.9*(1.3/l))*(1-(o/10)**2)/Math.PI;e[h]=Math.min(1,Math.sqrt(u*u+f/Ta))*255}}this.fogTex.needsUpdate=!0}wearChanged(){if(this.wearTex&&!this.lite)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new Ws({specular:new Ie(.1,.11,.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime; uniform vec4 uHaze;
        float gLum, gIce;
        ${gd}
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
`+nc)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,h=this.h;return(h[a*n+r]*(1-o)+h[a*n+r+1]*o)*(1-l)+(h[(a+1)*n+r]*(1-o)+h[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;if(this.nodes.delete(e),t.t===0)this.cast(t.x,t.y,-1);return this.nodesDirty=!0,t}updateFog(e,t,n,i=!1){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let h=i||e[l]?1:t[l]?.5:0;if(s[l]!==h){let u=s[l];if(s[l]+=(h-u)*a,Math.abs(h-s[l])<.01)s[l]=h;if(u<.02&&s[l]>=.02)o=!0;r[l*4]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}pits=[];fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();this.pits=[];let i=this.u.uFogOn.value>.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+.5,l=a.y+.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<.02)continue;let h=(r*9301+49297)%233280/233280,u=(r*7219+3331)%104729/104729,f=this.height(o,l);if(a.t===0){let c=u<.68?"tree0":u<.78?"tree1":"tree2",p=.72+h*.42;n[c].add(o+(h-.5)*.5,f-.05,l+(u-.5)*.5,h*6.28,p,s,1,1,0,r%7,p*(.9+u*.3))}else if(a.t===hn.clay)this.pits.push({x:o,z:l,i:a.y*this.size+a.x});else if(a.t===1)n.bush.add(o,f-.03,l,h*6.28,1.05+u*.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,f-.04,l,h*6.28,.95+u*.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-.08,r.y,r.r,.4+r.k%7*.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!ud.test(e))this.models[e].begin();for(let e in this.things)this.things[e].begin();this.ringN=0,this.blobN=0,this.bigN=0;for(let e of this.u.uBig.value)e.w=0;this.discN=0,this.warnN=0,this.barN=0}discN=0;barN=0;mat4=new at;inView(e,t,n=0){let i=this.v3.set(e,.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-.12&&i.y<s}person(e,t,n,i,s,r,a,o){let l=tc[e%tc.length],h=this.a.models[l].clips,[u,f]=h[r]??h.idle,c=(a%1+1)%1*f,p=Math.floor(c),y=this.height(t,n);if(this.blob(t,n,.42),!o){this.models[l].add(t,y,n,-i,1.3,this.teams[s],u+p,u+(p+1)%f,c-p,0);return}this.qt.setFromEuler(this.eu.set(0,-i,Math.PI/2,"YXZ")),this.models[l].addMatrix(this.mat4.compose(this.v3.set(t+Math.cos(i)*.6,y+.22,n+Math.sin(i)*.6),this.qt,this.big),this.teams[s],u,u)}beast(e,t,n,i,s,r,a,o,l=1,h=0){let u=(e==="hare"?.3:e==="bear"||e==="boss"?.95:e==="dragon"?2.2:.6)*l;if(u>.9&&this.bigN<4)this.u.uBig.value[this.bigN++].set(t+h*.6,n-h*.9,u*1.1,.55/(1+h*.12));else this.blob(t,n,u);this.things[e].add(t,this.height(t,n)+h,n,-i,l,this.white,s,r,a,o)}thing(e,t,n,i,s=1){this.things[e].add(t,this.height(t,n),n,i,s,this.white,0,0,0,0)}model(e,t,n,i,s=1,r=s){if(e!=="w1_wall")this.blob(t+.2,n-.2,e==="w1_post"?.5:e==="tower"?1.2:1.9);this.models[e].add(t,this.height(t,n)-.06,n,i,s,this.white,1,9,0,0,s,r)}blob(e,t,n){if(!this.lite||this.blobN>=this.blobs.instanceMatrix.count)return;let i=this.mat4.makeScale(n*1.25,1,n*1.25).setPosition(e,this.height(e,t)+.1,t).elements;i[1]=(this.height(e+n,t)-this.height(e-n,t))*.625,i[9]=(this.height(e,t+n)-this.height(e,t-n))*.625,this.blobs.setMatrixAt(this.blobN++,this.mat4)}clay(){for(let e of this.pits)if(this.nodes.has(e.i)&&this.inView(e.x,e.z))this.thing("clay",e.x,e.z,e.i%6,1.1)}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+.07,t,n,n,i)}warn(e,t,n,i){this.disc(e,t,n*i,"#ff3b20"),this.flat(this.warns,this.warnN++,e,this.height(e,t)+.12,t,n,n,"#ff3b20")}disc(e,t,n,i){this.flat(this.discs,this.discN++,e,this.height(e,t)+.12,t,n,n,i)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,this.paint.set(o))}paint=new Ie;bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=dd)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:.2,grow:0,r:1,g:1,b:1,a:.8,...i})}burst(e,t,n,i,s=1,r=.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,h=(.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*h,vz:Math.sin(l)*h,vy:1.2*s*(.5+Math.random()),max:.5+Math.random()*.5,size:.1+Math.random()*.14*s,r:i[0],g:i[1],b:i[2],a:.9})}}smoke(e,t,n,i=!1){let s=i?.35:.88;this.puff(e,t,n,{vx:.25+Math.random()*.12,vz:-.1,vy:.55,max:2.6,size:.24,grow:.3,r:s,g:s,b:s+.04,a:.4})}shoot(e,t,n,i,s,r=.9){if(this.shots.length>50)return;this.shots.push({x0:e,y0:this.height(e,t)+r,z0:t,x1:n,y1:this.height(n,i)+.5,z1:i,t:0,dur:s})}effects(e){let t=this.models;t.arrow.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1)return!1;let l=Math.hypot(a.x1-a.x0,a.z1-a.z0)*.12,h=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,f=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*l;return this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*l*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(h,f,u),this.qt,this.one),this.white),!0}),t.arrow.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(40,this.dist))}placeCamera(){this.clampTarget();let e=this.target,t=.86+Math.min(.12,(this.dist-11)*.004),n=this.dist,i=this.height(e.x,e.z)*.3,s=(Math.random()-.5)*this.shake,r=(Math.random()-.5)*this.shake;this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n),this.camera.lookAt(e.x+s,i+r,e.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*.72+3),o=this.sun,l=o.shadow.camera,h=a*2/2048*8,u=Math.round(e.x/h)*h,f=Math.round(e.z/h)*h;o.target.position.set(u,0,f),o.position.set(u-17,25,f+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}v3=new V;qt=new Zt;upv=new V(0,1,0);one=new V(1.6,1.6,1.6);big=new V(1.3,1.3,1.3);eu=new Vt;screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.lite?Math.min(devicePixelRatio||1,this.rows/t):Math.min(devicePixelRatio||1,this.quality>1?2:1.4);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;for(let i in this.models)this.models[i].setLite(!t);for(let i in this.things)this.things[i].mesh.material=t?this.uMat:this.liteMat;if(this.groundLook)for(let i of this.grounds)i.material=t?this.groundLook.full:this.groundLook.lite;if(this.mapDirty=!0,this.litAt=-1,this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}mood(e,t,n){let i=fl.lerp;this.sun.intensity=i(i(3.7,.75,e),.7,n*.7),this.sun.color.set("#ffd9ae").lerp(this.tint.set("#7f9fe6"),e).lerp(this.tint.set("#ff8a4c"),t*.6),this.sky.intensity=i(1.35,.42,e),this.sky.color.set("#9fbbe8").lerp(this.tint.set("#5a78c0"),e),this.u.uHaze.value.set(i(.36,.06,e),i(.43,.09,e),i(.55,.17,e),n*i(.34,.22,e)),this.snow.material.uniforms.uW.value=n>.5?1:0,this.snow.geometry.setDrawRange(0,Math.round(i(700,2600,n)*(this.lite?.4:1))),this.glow.intensity=e*9,this.dark=e;let r=this.u,a=1/Math.PI;r.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity*a),r.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity*a),r.uGndC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity*a)}dark=0;tint=new Ie;fires(e){let t=this.target,n=e.filter((i)=>i.power>0).sort((i,s)=>Math.hypot(i.x-t.x,i.z-t.z)-Math.hypot(s.x-t.x,s.z-t.z));if(this.near=n,this.lite){this.u.uFire.value=Ta*(.92+Math.sin(this.time*11)*.05+Math.sin(this.time*17.3)*.04);return}this.lamps.forEach((i,s)=>{let r=n[s];if(!r){i.intensity=0;return}i.position.set(r.x,this.height(r.x,r.z)+r.y,r.z),i.intensity=r.power*(3+this.dark*13)*(.9+Math.sin(this.time*11+s*2)*.06+Math.sin(this.time*17.3+s)*.05)})}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*.5),this.glow.position.set(this.target.x,this.height(this.target.x,this.target.z)+4.5,this.target.z),this.u.uGlow.value.set(this.target.x,this.target.z,this.glow.intensity),this.lite&&this.fogTex)this.bakeMap();this.fillNodes();for(let n in this.models)if(!ud.test(n))this.models[n].end();for(let n in this.things)this.things[n].end();for(let[n,i]of[[this.rings,this.ringN],[this.discs,this.discN],[this.warns,this.warnN],[this.blobs,this.blobN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}}var Ni=(e,t,n)=>e+(t-e)*n,Px=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,Lx=["idle","chop","pick","mine","attack","build","attack"],tr=(e)=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function yd(e){document.body.className="tv",Le("#ui").innerHTML=`<div id="tags"></div><div id="arrows"></div>
    <div id="hud" hidden><div class="stock"></div><div class="time"><b></b><div class="day"><i></i></div><p></p></div><div class="boss" hidden><b>${dr.boss.name}</b><div><i></i></div></div>
      <div id="news" aria-live="polite"></div><ul class="party"></ul><figure class="map"><canvas></canvas><figcaption></figcaption></figure></div>
    <section id="lobby"></section><div id="load"><p>Die Wildnis wird geladen …</p><div><i></i></div></div>`;let t=(_)=>{try{return localStorage.getItem(_)??""}catch{return""}},n=(_,g)=>{try{localStorage.setItem(_,g)}catch{}},i=["auto","flott","schoen"],s={auto:"automatisch",flott:"flüssig",schoen:"schön"},r=Vl(),a=[432,540,648,720,900,...r?[1080,1300]:[]],o=[new URLSearchParams(location.search).get("bild")??"",t("glut.bild")].find((_)=>i.includes(_))??"auto",l=ju()||t("glut.schwach")==="1",h=o==="flott"||o==="auto"&&l,u=Math.max(0,a.indexOf(Number(t("glut.zeilen"))||(r?900:720))),f=a.length-1,c=new ic(Le("#view"),h);function p(_){c.rows=a[u],c.setQuality(_),document.body.classList.toggle("lite",_===0),T=x=0}function y(){if(o=i[(i.indexOf(o)+1)%i.length],n("glut.bild",o),R)p(o==="flott"||o==="auto"&&l?0:1);be()}let T=0,x=0,m=2;function M(_){if(_>3){T=x=0;return}if(T+=_,x++,T<(x<4?2.5:1.5))return;let g=T/x*1e3,D=T>12;if(g>29)if(c.quality>0)if(o!=="schoen"){if(c.quality===1)n("glut.schwach","1");else m=1;p(c.quality-1)}else T=x=0;else if(u>0)f=u-1,u-=g>55&&u>1?2:1,n("glut.zeilen",String(a[u])),p(0);else T=x=0;else if(D)if(g<18&&c.quality===0&&u<f)u++,n("glut.zeilen",String(a[u])),p(0);else if(g<17.5&&c.quality<m&&c.quality===1)p(2);else T=x=0}let E=null,w=null,v=null,S=null,d=new pr(1e3/cr),b=0,R=!1,I="",P="",N=!1,U=new Uint8Array(1),C=new Uint8Array(1),O=[],B=new Map,F=new Map,ne=null,X={tiles:[],gone:[]},J=[],fe=null,le=rr({pid:e,watch:"1"},(_)=>{if(_.t==="lobby"){if(E=_,!_.running){if(w=null,ie(),R&&!N)ce()}be()}else if(_.t==="world"){if(w=_,ie(),R)xe();be()}else if(_.t==="s"){let g=performance.now();if(ne=_,d.push(_.k,_,g),_.over||_.k-b>=3)b=_.k,le({t:"got",k:b});if(d.waiting>40)d.advance(g,Ee)}},()=>!!E?.running&&!!w&&!ne?.over);function ie(){v=S=ne=null,b=0,d=new pr(1e3/cr),X={tiles:[],gone:[]}}ar("/join").then((_)=>{P=_;let g=window.qrcode(0,"M");g.addData(_),g.make(),I=g.createSvgTag({cellSize:4,margin:2,scalable:!0}),be()}),Gu("/g/glutwacht/world/",!0,4,(_)=>{Le("#load i").style.width=_*100+"%"}).then((_)=>{if(c.setAssets(_),R=!0,Le("#load").hidden=!0,p(h?0:1),w)xe();else ce();De=performance.now(),requestAnimationFrame(It)}).catch((_)=>{console.error(_),Le("#load p").textContent="Die Wildnis ließ sich nicht laden. Bitte die Seite neu laden."});function ce(){N=!0;let _=gc(di.klein.tiles,3,11),g=_.sites.map((D)=>D);c.loadMap(_.size,_.terrain.join(""),g,_.nodes.map((D,z)=>[z,D.t,D.x,D.y]),_.seed,""),c.u.uFogOn.value=0,c.target.set(_.sites[0].x,0,_.sites[0].y)}function xe(){let _=w;N=!1,c.u.uFogOn.value=1,c.loadMap(_.size,_.terrain,_.sites,_.nodes.map(([g,D])=>[g,D,g%_.size,Math.floor(g/_.size)]),_.seed,_.explored),U=new Uint8Array(_.size*_.size),C=Uint8Array.from(_.explored,(g)=>Number(g)),B.clear(),F.clear(),J=[],fe=null,Le("#news").innerHTML="",c.target.set(_.sites[0].x,0,_.sites[0].y),lt.reset(_);for(let g of X.tiles)C[g]=1;for(let g of X.gone)c.removeNode(g);lt.touch(X.tiles,X.gone)}function be(){let _=E,g=S?.over;if(Le("#hud").hidden=!_?.running,Le("#lobby").hidden=!!_?.running&&!g,document.body.classList.toggle("over",!!g),!_)return;if(O=_.people,g&&S?.result){let D=(k)=>Math.max(1,...S.result.map((q)=>q[k])),z=(k,q)=>`<td class="${k===D(q)?"top":""}">${k}</td>`;Le("#lobby").innerHTML=`<div class="end"><h1>${g==="won"?"Die Wildnis gehört euch":"Die letzte Glut ist erloschen"}</h1>
        <p>${g==="won"?"Urbär und Drache sind besiegt, alle Leuchtfeuer brennen.":"Beim nächsten Mal: mehr Holz ans Feuer und eng zusammenbleiben."} Tag ${S.day}, ${Math.round(S.k/cr/60)} Minuten, ${S.seen} % der Karte entdeckt.</p>
        <table><tr><th></th><th>Holz</th><th>Nahrung</th><th>Stein</th><th>Ideen</th><th>Tiere besiegt</th><th>Aufgeholfen</th></tr>${S.result.map((k)=>`<tr><th><i style="background:${tn[k.color]}"></i>${Gt(k.name)}</th>${z(k.wood,"wood")}${z(k.food,"food")}${z(k.stone,"stone")}${z(k.ideas,"ideas")}${z(k.kills,"kills")}${z(k.saves,"saves")}</tr>`).join("")}</table>
        <p class="soft">${Gt(_.people.find((k)=>k.on)?.name??"Jemand")} kann am Handy gleich neu starten.</p></div>`;return}if(_.running)return;Le("#lobby").innerHTML=`<div class="intro"><h1>Glutwacht</h1><p class="lead">Findet die Leuchtfeuer, tüftelt aus Holz, Stein und Lehm bessere Werkzeuge und trotzt gemeinsam der Wildnis.</p>
      <ul class="folk">${_.people.map((D)=>`<li class="${D.on?"":"off"}" style="--c:${tn[D.color]}"><i></i>${Gt(D.name)}</li>`).join("")}${_.people.length<8?`<li class="free">${_.people.length?"Noch Platz für mehr":"Noch niemand da"}</li>`:""}</ul>
      <p class="soft">${_.people.length?`Karte ${di[_.size].label.split(",")[0].toLowerCase()}, Winter ${hr[_.mood].label.toLowerCase()}. ${Gt(_.people.find((D)=>D.on)?.name??"Jemand")} startet am Handy.`:"Scannt den Code mit dem Handy, um mitzuspielen."}</p></div>
      <aside>${I}<small>${Gt(P.replace(/^https?:\/\//,""))}</small></aside>
      ${Vu()?"":'<button class="sound">Ton einschalten</button>'}<button class="look">Bild: ${s[o]}</button>`}window.addEventListener("pointerdown",()=>{Ea(),setTimeout(be,200)}),Le("#lobby").addEventListener("click",(_)=>{if(_.target.closest(".look"))y()}),window.addEventListener("keydown",(_)=>{if(Ea(),_.code==="KeyM")Xu();if(_.code==="KeyB")y();if(_.code==="KeyF")(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{});if(_.code==="Enter"&&E&&(!E.running||S?.over))le({t:"start"})}),Ea();let Ae={v:""};function Ee(_){if(S=_,!w)return;if(!R){X.tiles.push(..._.tiles),X.gone.push(..._.gone);return}for(let g of _.tiles)C[g]=1;for(let g of _.gone)c.removeNode(g);if(_.tiles.length||_.gone.length)lt.touch(_.tiles,_.gone);for(let g of _.ev)We(g);for(let g of _.news){let D=document.createElement("p");D.textContent=g.text,D.className=g.tone,Le("#news").append(D);while(Le("#news").children.length>2)Le("#news").firstElementChild.remove();setTimeout(()=>D.classList.add("bye"),5200),setTimeout(()=>D.remove(),6e3)}if(_.over!==Ae.v)if(Ae.v=_.over,_.over)Hl(_.over),setTimeout(be,1800);else be();if(_.k%4===0||_.ev.length)Je(_)}let qe=(_,g,D,z="")=>{let k=c.screen(g,1.6,D),q=document.createElement("span");q.className="float "+z,q.textContent=_,q.style.left=k.x+"px",q.style.top=k.y+"px",Le("#tags").append(q),setTimeout(()=>q.remove(),1700)};function We([_,g,D,z,k]){Hl(_);let q=(re,W)=>{let Y=null,j=1.5;for(let[pe,L]of re){let ee=Math.hypot(L.x-g,L.y-D);if(W(pe)&&ee<j)j=ee,Y=L}if(Y)Y.flash=1};switch(_){case"chop":c.burst(g,D,6,[.75,.55,.33],.8,.8),c.burst(g,D,5,[.95,.97,1],.6,2.2);break;case"pick":c.burst(g,D,4,[.35,.5,.25],.6);break;case"mine":c.burst(g,D,7,[.62,.66,.72],.9);break;case"gone":c.burst(g,D,z===0?22:10,[.93,.96,1],1.5,1);break;case"dig":c.burst(g,D,7,[.62,.34,.2],.8);break;case"idea":qe("Neue Idee!",g,D,"gut"),c.burst(g,D,30,[1,.9,.5],1.4,1.6);break;case"heal":c.burst(g,D,12,[.5,.95,.55],1,.8);break;case"hit":c.burst(g,D,7,[.85,.2,.15],.9,.6),q(F,()=>!0);break;case"kill":c.burst(g,D,16,[.9,.93,1],1.3,.4);break;case"hurt":q(B,(re)=>re===z),c.burst(g,D,6,[.9,.25,.18],.9,.9);break;case"shot":c.shoot(g,D,Number(z),Number(k),Math.max(.12,Math.hypot(Number(z)-g,Number(k)-D)/22));break;case"loot":qe(String(z),g,D);break;case"upgrade":qe(String(z),g,D,"gut"),c.burst(g,D,24,[1,.75,.3],1.4,.8);break;case"feed":c.burst(g,D,12,[1,.6,.2],1.1,.4);break;case"build":case"crack":c.burst(g,D,8,[.6,.45,.3],.8);break;case"crash":c.burst(g,D,26,[.5,.38,.26],1.7),c.shake=.15;break;case"lit":c.burst(g,D,70,[1,.62,.2],3,1.8),c.shake=.25;break;case"warn":J.push({x:g,y:D,r:Number(z),t:0,dur:Number(k)});break;case"flyby":fe={x:g,y:D,t:0};break;case"frost":{let re=Number(z),W=c.height(g,D),Y=c.lite?12:26;J=J.filter((j)=>Math.hypot(j.x-g,j.y-D)>.3),c.shake=Math.max(c.shake,.18);for(let j=0;j<Y;j++){let pe=Math.random()*6.283,L=Math.sqrt(Math.random())*re;c.puff(g+Math.cos(pe)*L,W+.15,D+Math.sin(pe)*L,{vx:Math.cos(pe)*1.6,vz:Math.sin(pe)*1.6,vy:1.6+Math.random()*2.6,max:.5+Math.random()*.5,size:.3+Math.random()*.5,r:.62,g:.86,b:1,a:.75})}break}case"stomp":J=J.filter((re)=>Math.hypot(re.x-g,re.y-D)>.6),c.shake=.5;for(let re=0;re<40;re++){let W=re/40*6.283;c.puff(g+Math.cos(W)*1.5,c.height(g,D)+.2,D+Math.sin(W)*1.5,{vx:Math.cos(W)*5,vz:Math.sin(W)*5,vy:1,max:.7,size:.45,r:.9,g:.94,b:1,a:.8})}break;case"roar":c.shake=.4;break;case"out":qe("Feuer erloschen",g,D,"schlecht");for(let re=0;re<6;re++)c.smoke(g,c.height(g,D)+.4,D);break}}let He={},Qe=(_,g)=>{if(He[_]!==g)He[_]=g,Le(_).innerHTML=g};function Je(_){Qe("#hud .stock",_.stock.map((k,q)=>q<3||_.had[q]?`<span title="${ys[ui[q]]}">${Yn[q]}<b>${k}</b></span>`:"").join("")+`<span class="ember" title="Glut">${vs}<b>${_.embers}</b></span>`);let g=_.si.filter((k,q)=>w.sites[q].kind===1&&k[0]).length,D=w.sites.filter((k)=>k.kind===1).length;Qe("#hud .time b",_.boss?"Die letzte Nacht":`Tag ${_.day}${_.storm?", Schneesturm":_.night?", Nacht":_.clock>$n-20?", es dämmert":""}`),Qe("#hud .time p",_.boss?_.boss>1?"Besiegt den Frostdrachen":"Besiegt den Urbären":`Leuchtfeuer ${g} von ${D}`),Le("#hud .day").style.setProperty("--day",$n/($n+ur)*100+"%"),Le("#hud .day i").style.left=(_.boss?98:_.clock/($n+ur)*100)+"%",Qe("#hud .party",_.pl.map(([k,,,,q,re,W,,Y])=>{let j=O[k]??S?.result?.[k];return`<li class="${Y?"down":""}" style="--c:${tn[j?.color??0]}"><b>${Gt(j?.name??"")}</b>${Y?`<em>Am Boden, noch ${Y} s</em>`:`<div class="mini ${q<30?"low":""}">${or}<i style="--v:${q}%;--k:#ef5a4c"></i></div><div class="mini ${re<30?"low":""}">${lr}<i style="--v:${re}%;--k:#ff9a4a"></i></div><div class="mini ${W<30?"low":""}">${Yn[1]}<i style="--v:${W}%;--k:#8fbf5a"></i></div>`}</li>`}).join(""));let z=_.be.find((k)=>Ui[k[1]]==="boss"||Ui[k[1]]==="dragon");if(Le("#hud .boss").hidden=!z,Le("#hud").classList.toggle("fight",!!z),z)Le("#hud .boss i").style.width=z[5]*100+"%",Qe("#hud .boss b",dr[Ui[z[1]]].name);Qe(".map figcaption",`${_.seen} % entdeckt`)}let lt=(()=>{let _=document.createElement("canvas"),g=_.getContext("2d"),D=Le(".map canvas"),z=D.getContext("2d"),k=0,q="",re=new Map,W,Y=(j)=>{let pe=re.get(j),L=(j*2654435761>>>0)%14,ee=!C[j]?[30,41,46,255]:pe===0?[62+L,92+L,80+L,255]:pe===1?[176,84,74,255]:pe===2?[116,124,134,255]:pe===3?[170,96,60,255]:q[j]==="1"?[138+L,188+L,212,255]:[214+L,221+L,222+L,255];W.data.set(ee,j*4)};return{reset(j){k=j.size,q=j.terrain,re=new Map(j.nodes),_.width=_.height=k,W=g.createImageData(k,k);for(let pe=0;pe<k*k;pe++)Y(pe);g.putImageData(W,0,0)},touch(j,pe){for(let L of pe)re.delete(L);for(let L of[...j,...pe])Y(L);g.putImageData(W,0,0)},draw(j,pe){let L=Math.round(D.clientWidth*Math.min(2,devicePixelRatio||1));if(!L)return;if(D.width!==L)D.width=D.height=L;let ee=L/(k*Math.SQRT2);z.setTransform(1,0,0,1,0,0),z.clearRect(0,0,L,L),z.translate(L/2,L/2),z.scale(ee,ee),z.rotate(Math.PI/4),z.translate(-k/2,-k/2),z.imageSmoothingEnabled=!1,z.drawImage(_,0,0);let ae=(he,_e)=>({x:L/2+(he-_e)*Math.SQRT1_2*ee,y:L/2+(he+_e-k)*Math.SQRT1_2*ee});z.setTransform(1,0,0,1,0,0);let ue=L/100,ge=(he,_e,de,te,oe="#10191c")=>{let Q=ae(he,_e);z.beginPath(),z.arc(Q.x,Q.y,de*ue,0,7),z.fillStyle=te,z.fill(),z.lineWidth=.9*ue,z.strokeStyle=oe,z.stroke()};w.sites.forEach((he,_e)=>{let[de,te]=j.si[_e],oe=Fa[he.kind];if(!te||oe==="camp"||oe==="chest"&&de)return;if(oe==="beacon"){if(!de){let Te=ae(he.x,he.y);z.beginPath(),z.arc(Te.x,Te.y,(3.4+pe*.9%1*5)*ue,0,7),z.lineWidth=.9*ue,z.strokeStyle=`rgba(255,138,61,${1-pe*.9%1})`,z.stroke()}let Q=ae(he.x,he.y),me=3.4*ue;z.beginPath(),z.moveTo(Q.x,Q.y-me*1.35),z.lineTo(Q.x+me,Q.y),z.lineTo(Q.x,Q.y+me*1.1),z.lineTo(Q.x-me,Q.y),z.closePath(),z.fillStyle=de?"#ff8a3d":"#fff3dc",z.fill(),z.lineWidth=1.1*ue,z.strokeStyle="#10191c",z.stroke()}else if(oe==="hut"){let Q=ae(he.x,he.y),me=2.6*ue;z.beginPath(),z.moveTo(Q.x-me,Q.y+me),z.lineTo(Q.x-me,Q.y-me*.2),z.lineTo(Q.x,Q.y-me*1.3),z.lineTo(Q.x+me,Q.y-me*.2),z.lineTo(Q.x+me,Q.y+me),z.closePath(),z.fillStyle=de?"#ffb066":"#8a5a31",z.fill(),z.lineWidth=.9*ue,z.strokeStyle="#10191c",z.stroke()}else ge(he.x,he.y,1.4,"#d9a94a")});for(let[,he,_e,de,,te]of j.st)if(Jn[he]==="fire"||Jn[he]==="oven")ge(_e,de,1.6,te?"#ff8a3d":"#5b5552");for(let[he,,,,,,,,_e]of j.pl){let de=B.get(he);if(de)ge(de.x,de.y,2.3,_e?"#5b5552":tn[O[he]?.color??0],"#ffffff")}}}})(),ut=(_,g,D,z,k,q,re,W,Y)=>{let j=_.get(g);if(!j||Math.hypot(j.x-D,j.y-z)>4)_.set(g,j={x:D,y:z,dir:k,phase:0,walk:0,act:q,since:W,flash:0,seen:W});let pe=Math.hypot(D-j.x,z-j.y),L=re>0?pe/re:0;if(j.walk+=(Math.min(1,L/1.6)-j.walk)*Math.min(1,re*10),j.phase+=pe*Y,j.x=D,j.y=z,j.dir=Px(j.dir,k,Math.min(1,re*14)),j.act!==q)j.act=q,j.since=W;return j.flash=Math.max(0,j.flash-re*6),j.seen=W,j},De=performance.now(),Ze=0,rt=0,mt=0,gt=(_,g,D,z,k)=>{let q=c.height(_,g)+D,re=c.lite?.45:1,W=c.lite?1.3:1;for(let Y=k*34*z*re;Y>0;Y--)if(Math.random()<Y){let j=Math.random()*6.283,pe=Math.random()*.24*z,L=Math.random();c.puff(_+Math.cos(j)*pe,q,g+Math.sin(j)*pe,{vy:1.1+Math.random()*.9*z,vx:.12,max:.45+Math.random()*.35,size:(.32+Math.random()*.2)*z*W,grow:-.32*z,r:1,g:.38+L*.45,b:.08+L*.18,a:.75})}if(Math.random()<k*5)c.puff(_,q+.4,g,{vx:.4+Math.random()*.5,vz:(Math.random()-.5)*.6,vy:1.8,max:1.6,size:.05,grow:.001,r:1,g:.7,b:.25,a:1});if(Math.random()<k*2.4)c.smoke(_,q+.9*z,g,!0)};function It(_){if(requestAnimationFrame(It),_-De<11)return;let g=Math.max(0,(_-De)/1e3),D=Math.min(.1,g),z=_/1e3;if(De=_,innerWidth!==rt||innerHeight!==mt)rt=innerWidth,mt=innerHeight,c.resize();M(g),c.beginFrame();let k=w&&!N?d.advance(performance.now(),Ee):null;if(v=d.a?.s??null,N)Jt(D,z);else if(k!==null&&w&&v&&S)Kt(D,_,z,k);if(c.render(D),w&&S&&!N)Pt(S)}function Jt(_,g){let D=G;c.mood(.78,.5,0),c.dist=19,c.target.x+=(D.x-4.5+Math.sin(g*.09)*1.2-c.target.x)*.02,c.target.z+=(D.y+3+Math.cos(g*.07)*1.2-c.target.z)*.02,c.thing("fire",D.x,D.y,0),gt(D.x,D.y,.25,1,_),c.fires([{x:D.x,z:D.y,y:1,power:1}]),c.model("a1_depot",D.x+2.4,D.y-2.6,.5,1.2);let z=E?.people.filter((k)=>k.on)??[];z.forEach((k,q)=>{let re=.9+q/Math.max(4,z.length)*6.283,W=D.x+Math.cos(re)*1.7,Y=D.y+Math.sin(re)*1.7;c.person(q,W,Y,re+Math.PI,k.color,"idle",g/4+q*.3,!1),c.ring(W,Y,.42,tn[k.color])})}let G={x:di.klein.tiles/2,y:di.klein.tiles/2};function Kt(_,g,D,z){let k=v,q=S,re=w,W=q.boss?1:q.night?1-tr((q.clock-($n+ur-9))/9)*.6:Math.max(tr((q.clock-($n-16))/16),.4*(1-tr(q.clock/9))*(q.day>1?1:0)),Y=q.boss?0:Math.max(0,1-Math.abs(q.clock-($n-9))/14,q.day>1?1-q.clock/14:0);nt+=((q.storm?1:0)-nt)*Math.min(1,_*.8),c.mood(W,Y,nt);let j=q.pl.filter((te)=>!te[8]),pe=j.length?j:q.pl,L=1e9,ee=-1e9,ae=1e9,ue=-1e9;for(let[,te,oe]of pe){let Q=te-oe,me=te+oe;L=Math.min(L,Q),ee=Math.max(ee,Q),ae=Math.min(ae,me),ue=Math.max(ue,me)}if(pe.length){let te=(L+ee)/2,oe=(ae+ue)/2,Q=Math.min(1,_*2.6);c.target.x+=((te+oe)/2-c.target.x)*Q,c.target.z+=((oe-te)/2+.6-c.target.z)*Q;let me=Math.max(17,12+(ee-L)*Math.SQRT1_2*1.15/Math.max(1,c.camera.aspect/1.4),12+(ue-ae)*Math.SQRT1_2*1.75,q.boss>1?27:q.boss?25:0);c.dist+=(me-c.dist)*Math.min(1,_*1.4)}if(g-Ze>90){let te=re.size,oe=(Q,me,Te)=>{for(let Ve=Math.max(0,Math.floor(me-Te));Ve<=Math.min(te-1,me+Te);Ve++)for(let it=Math.max(0,Math.floor(Q-Te));it<=Math.min(te-1,Q+Te);it++)if(Math.hypot(it+.5-Q,Ve+.5-me)<Te)U[Ve*te+it]=1};U.fill(0);for(let[,Q,me,,,,,,Te]of q.pl)oe(Q,me,Te?3:q.sight);q.si.forEach((Q,me)=>{if(Q[0]&&re.sites[me].kind===1)oe(re.sites[me].x,re.sites[me].y,7)}),c.updateFog(U,C,Ze?(g-Ze)/1e3:.1),Ze=g}for(let te of q.pl){let oe=k.pl.find((nr)=>nr[0]===te[0])??te,Q=Math.hypot(oe[1]-te[1],oe[2]-te[2])>3,me=Q?te[1]:Ni(oe[1],te[1],z),Te=Q?te[2]:Ni(oe[2],te[2],z),Ve=ut(B,te[0],me,Te,te[3],te[7],_,g,.42),it=O[te[0]]?.color??0,ln=te[7],Xn=ln?Lx[ln]:Ve.walk>.25?"walk":"idle";if(c.person(te[0],me,Te,Ve.dir,it,Xn,ln===5?D*1.6:ln?(g-Ve.since)/500:Ve.walk>.25?Ve.phase:D/4+te[0]*.3,te[8]>0),c.ring(me,Te,.46,Ve.flash>.4?"#ffffff":tn[it]),te[8]&&te[9]>0)c.bar(me,1.2,Te,1.2,te[9],2);if(Ve.walk>.4){if(c.tread(me,Te,.75,9),Math.random()<_*5)c.puff(me,c.height(me,Te)+.08,Te,{vy:.7,max:.4,size:.12,r:.95,g:.97,b:1,a:.6})}if(W>.5&&Math.random()<_*.6)c.puff(me,c.height(me,Te)+1.25,Te,{vy:.2,vx:.15,max:1.1,size:.1,grow:.16,a:.28})}if(q.k%10===0)c.wearChanged();for(let te of q.be){if(Ui[te[1]]==="dragon"){Me(k.be.find((Xn)=>Xn[0]===te[0])??te,te,z,_,g,D);continue}let oe=k.be.find((Xn)=>Xn[0]===te[0])??te,Q=Ni(oe[2],te[2],z),me=Ni(oe[3],te[3],z),Te=Ui[te[1]],Ve=Te==="boss",it=ut(F,te[0],Q,me,te[4],te[6],_,g,Te==="bear"?3.6:Ve?2.2:Te==="hare"?9:5.2),ln=te[6]===1?Math.min(1,(g-it.since)/450):0;if(c.beast(Te,Q,me,it.dir,it.phase+(it.walk<.05?D*.8:0),it.walk,ln,it.flash*.75,Ve?1.75:1.12),te[5]<1&&!Ve)c.bar(Q,Te==="bear"?1.9:1.25,me,Te==="bear"?1.4:.9,te[5],1);if(te[6]===2&&Math.random()<_*30)c.puff(Q,c.height(Q,me)+.2,me,{vy:1,max:.6,size:.3,r:.95,g:.97,b:1,a:.7})}for(let te of[B,F])for(let[oe,Q]of te)if(g-Q.seen>1500)te.delete(oe);J=J.filter((te)=>(te.t+=_)<te.dur+.3);for(let te of J)c.warn(te.x,te.y,te.r,Math.min(1,te.t/te.dur));if(fe){fe.t+=_;let te=fe.t/4.5,oe=(te-.5)*44;if(te>1)fe=null;else c.beast("dragon",fe.x+oe*.94,fe.y+oe*.34,.347,D*5.5,1,0,0,1.15,6)}let ge=[],he=0,_e=(te,oe)=>c.inView(te,oe,.25),de=new Set(q.st.filter((te)=>Jn[te[1]]==="wall").map((te)=>`${Math.floor(te[2])},${Math.floor(te[3])}`));for(let[,te,oe,Q,me,Te]of q.st){let Ve=Jn[te];if(Ve==="fire"){let it=Te>0?.55+Math.min(1,Te/90)*.5:0;if(ge.push({x:oe,z:Q,y:1.1,power:it}),!_e(oe,Q))continue;if(c.thing("fire",oe,Q,oe),it){if(gt(oe,Q,.25,it,_),he=Math.max(he,it),Te<25)c.bar(oe,1.5,Q,.9,Te/25,2)}}else if(Ve==="oven"){let it=Te>0?.6+Math.min(1,Te/90)*.4:0;if(ge.push({x:oe+.9,z:Q+.9,y:.9,power:it*.8}),!_e(oe,Q))continue;if(c.thing("oven",oe,Q,0,1.3),it){if(gt(oe+.53,Q+.53,.32,.34,_),he=Math.max(he,it*.8),Math.random()<_*4)c.smoke(oe-.2,c.height(oe,Q)+1.75,Q-.26,!0);if(Te<25)c.bar(oe,2.2,Q,.9,Te/25,2)}if(me<1)c.bar(oe,2.5,Q,1,me,0)}else if(_e(oe,Q)){if(Ve==="tower")c.model("tower",oe,Q,0);else if(Ve==="spikes"||Ve==="mud")c.thing(Ve,oe,Q,0);else{c.model("w1_post",oe,Q,0,.72);let it=Math.floor(oe),ln=Math.floor(Q);if(de.has(`${it+1},${ln}`))c.model("w1_wall",oe+.5,Q,0,.95,1);if(de.has(`${it},${ln+1}`))c.model("w1_wall",oe,Q+.5,Math.PI/2,.95,1)}if(me<1)c.bar(oe,Ve==="tower"?4.2:1.7,Q,1,me,0)}}if(re.sites.forEach((te,oe)=>{let[Q,,me]=q.si[oe],Te=Fa[te.kind];if(Te==="camp"){if(_e(te.x,te.y))c.model("a1_depot",te.x+3.1,te.y-2.2,.5,1.1);return}if(Te==="beacon"&&Q)ge.push({x:te.x,z:te.y,y:3.6,power:2});if(Te==="hut"&&Q)ge.push({x:te.x+1.2,z:te.y+1.4,y:1,power:.5});if(!C[Math.floor(te.y)*re.size+Math.floor(te.x)]||!_e(te.x,te.y))return;if(Te==="beacon"){if(c.thing("beacon",te.x,te.y,oe),Q||me>0)gt(te.x,te.y,1.75,Q?1.7:.3+me*.7,_);if(me>0&&!Q)c.bar(te.x,3,te.y,1.8,me,2)}else if(Te==="hut"){if(c.model(oe%2?"a1_house":"a1_house2",te.x,te.y,0,1.15),Q&&Math.random()<_*2)c.smoke(te.x,c.height(te.x,te.y)+1.9,te.y)}else c.thing(Q?"chestOpen":"chest",te.x,te.y,Math.PI/4+oe%3*.3)}),c.clay(),c.fires(ge),qu(.12+W*.12+nt*.7,he*.8),g-St>(c.lite?400:120))St=g,lt.draw(q,D)}let nt=0,St=0;function Me(_,g,D,z,k,q){let re=Ni(_[2],g[2],D),W=Ni(_[3],g[3],D),Y=Math.max(0,Ni(_[7],g[7],D)),j=g[6]===3,pe=ut(F,g[0],re,W,g[4],g[6],z,k,1.6),L=tr(Y*1.6),ee=g[6]===1?Math.min(1,(k-pe.since)/700):j?.5*Math.min(1,(k-pe.since)/450):0,ae=Y*4.4+(Y>.5?Math.sin(q*5.5-.8)*.18:0),ue=1.15;c.beast("dragon",re,W,pe.dir,L>.02?q*(g[7]<1?9:5.5):q*1.2+pe.phase,L,ee,pe.flash*.6,1.15,ae);let ge=Math.cos(pe.dir),he=Math.sin(pe.dir),_e=-.55*L-(ee>0?.8*Math.sin(ee*Math.PI)*(1-.6*L):0),de=(.8+1.4*Math.cos(_e)-1.35*Math.sin(_e))*1.15,te=re+ge*de,oe=W+he*de,Q=c.height(re,W)+(2+1.4*Math.sin(_e)+1.35*Math.cos(_e))*1.15+ae,me=j?tr((k-pe.since)/1e3):0;for(let Te=z*(j?20+me*90:5)*(c.lite?.5:1);Te>0;Te--)if(Math.random()<Te){let Ve=j?3+me*9:.6,it=pe.dir+(Math.random()-.5)*(j?.35:1);c.puff(te,Q,oe,{vx:Math.cos(it)*Ve,vz:Math.sin(it)*Ve,vy:j?-2.6*me:-.2,max:j?.75:.9,size:.16,grow:j?1.1:.25,r:.66,g:.88,b:1,a:j?.6:.3})}}let ct=(_,g)=>{let D=[],z=0;return{begin(){z=0},next(){let k=D[z];if(!k)k=document.createElement("div"),k.className=g,_.append(k),D.push(k);return z++,k.hidden=!1,k},end(){for(let k=z;k<D.length;k++)D[k].hidden=!0}}},Ue=ct(Le("#tags"),"tag"),Be=ct(Le("#arrows"),"arrow");function Pt(_){Ue.begin(),Be.begin();let g=innerWidth,D=innerHeight,z=(k,q,re,W)=>{let Y=c.screen(k,1,q),j=g*.07,pe=D*.13;if(Y.x>j*.6&&Y.x<g-j*.6&&Y.y>pe*.6&&Y.y<D-pe*.6)return;let L={x:g/2,y:D/2},ee=Y.x-L.x,ae=Y.y-L.y,ue=Math.min((g/2-j)/Math.abs(ee||1),(D/2-pe*1.35)/Math.abs(ae||1)),ge=Be.next(),he=L.x+ee*ue,_e=L.y+ae*ue;if(he>g-D*.42&&_e>D*.58)he=g-D*.45;if(ge.style.transform=`translate(${he}px, ${_e}px)`,ge.style.setProperty("--c",W),ge.style.setProperty("--w",Math.atan2(ae,ee)+"rad"),ge.dataset.h!==re)ge.dataset.h=re,ge.innerHTML=`<i></i>${re}`};for(let k of _.pl){let q=B.get(k[0]),re=O[k[0]];if(!q||!re)continue;let W=c.screen(q.x,k[8]?.9:1.75,q.y),Y=Ue.next(),j=k[8]?`${re.name}: Hilfe!`:re.name;if(Y.style.transform=`translate(${W.x}px, ${W.y}px)`,Y.style.setProperty("--c",tn[re.color]),Y.classList.toggle("down",!!k[8]),Y.textContent!==j)Y.textContent=j;if(k[8])z(q.x,q.y,Gt(re.name),"#ef5a4c")}_.si.forEach(([k,q],re)=>{let W=w.sites[re];if(W.kind===1&&q&&!k)z(W.x,W.y,vs,"#ff8a3d")}),Ue.end(),Be.end()}window.glut={scene:c,pace:M,get s(){return S}}}var gs=new URLSearchParams(location.search),rc=(gs.get("name")??_s.get("gw-name")??"").trim().slice(0,14),Md=gs.get("pid")??gs.get("partyPid")??_s.get("gw-pid")??La(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!gs.has("pid")&&!gs.has("partyPid"))_s.set("gw-pid",Md);function sc(e,t=rc){let n=new URL(location.href);if(e)n.searchParams.set("watch","1");if(t&&!e)n.searchParams.set("name",t),_s.set("gw-name",t);if(history.replaceState(null,"",n),e)yd("tv"+La(10,"abcdefghijkmnpqrstuvwxyz"));else mc(Md,t)}if(gs.get("watch")==="1")sc(!0);else if(rc)sc(!1);else document.body.className="pad",Le("#ui").innerHTML=`<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${Gt(rc)}" required></label>
    <button class="go">Mitspielen</button><a href="/">Zur Startseite</a></form>`,Le("form").addEventListener("submit",(e)=>{e.preventDefault();let t=new FormData(e.target),n=String(t.get("name")).trim().slice(0,14);if(n)sc(!1,n)});
