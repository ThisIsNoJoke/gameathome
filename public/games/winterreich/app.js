var _n=10,mi=0.1,Bs=80,Di=[{name:"Gemütlich",info:"15 Min. Frieden",eco:0.42,move:0.78,peace:900},{name:"Normal",info:"6 Min. Frieden",eco:0.64,move:0.88,peace:360},{name:"Schnell",info:"kein Frieden",eco:1.1,move:1,peace:0}],Ur=1,gi=[{name:"Mittel",info:"kurze Wege",size:[64,80,96]},{name:"Groß",info:"Platz für jeden",size:[90,112,132]},{name:"Riesig",info:"weite Reisen",size:[120,144,168]}],ns=1,Dr=6,Te={villager:{name:"Dorfbewohner",info:"Sammelt Rohstoffe und baut",cost:{food:50},time:8,hp:35,atk:3,cd:1.4,range:0,speed:2.1,sight:7,armor:0,pierce:0,age:1,pop:1,military:!1,bonus:{building:0.4}},scout:{name:"Späher",info:"Schnell, erkundet die Karte",cost:{food:60},time:9,hp:60,atk:4,cd:1.4,range:0,speed:3.9,sight:11,armor:0,pierce:2,age:1,pop:1,military:!0,mounted:!0,bonus:{building:0.2}},spear:{name:"Speerträger",info:"Stark gegen Reiter und Elefanten",cost:{food:40,wood:25},time:9,hp:60,atk:6,cd:1.3,range:0.35,speed:2.1,sight:8,armor:1,pierce:0,age:1,pop:1,military:!0,bonus:{knight:3,scout:2.5,horsearcher:2.2,elephant:3.2,building:0.3}},archer:{name:"Bogenschütze",info:"Stark gegen Speer- und Schwertkämpfer",cost:{wood:35,gold:30},time:10,hp:38,atk:6,cd:1.5,range:5.5,speed:2.1,sight:9,armor:0,pierce:0,age:2,pop:1,military:!0,projectile:"arrow",bonus:{spear:1.5,sword:1.25,building:0.12}},knight:{name:"Ritter",info:"Stark gegen Bogenschützen",cost:{food:60,gold:65},time:14,hp:100,atk:9.5,cd:1.5,range:0,speed:3.2,sight:8,armor:2,pierce:3,age:3,pop:1,military:!0,mounted:!0,bonus:{archer:1.3,skirm:1.5,crossbow:1.3,healer:1.5,catapult:1.8,building:0.3}},catapult:{name:"Katapult",info:"Zertrümmert Gebäude",cost:{wood:160,gold:110},time:22,hp:80,atk:26,cd:4,range:8,speed:1.4,sight:10,armor:0,pierce:5,age:4,pop:2,military:!0,projectile:"boulder",splash:1.4,siege:!0,bonus:{building:5}},sword:{name:"Schwertkämpfer",info:"Stark gegen Speerträger und Gebäude",cost:{food:55,gold:20},time:10,hp:72,atk:8,cd:1.35,range:0,speed:2.15,sight:8,armor:2,pierce:1,age:2,pop:1,military:!0,bonus:{spear:1.45,skirm:1.4,ram:2.2,building:0.4}},skirm:{name:"Plänkler",info:"Billig, stark gegen Schützen",cost:{food:30,wood:35},time:8,hp:42,atk:4,cd:1.7,range:5,speed:2.25,sight:9,armor:0,pierce:4,age:2,pop:1,military:!0,projectile:"arrow",bonus:{archer:2.6,crossbow:2.2,horsearcher:2.2,building:0.12}},crossbow:{name:"Armbrustschütze",info:"Durchschlägt schwere Rüstung",cost:{wood:45,gold:50},time:12,hp:46,atk:11,cd:2.3,range:6,speed:1.95,sight:9,armor:0,pierce:1,age:4,pop:1,military:!0,projectile:"arrow",bonus:{knight:1.5,elephant:1.6,sword:1.3,building:0.15}},horsearcher:{name:"Reiterschütze",info:"Schießt und weicht schnell aus",cost:{wood:50,gold:65},time:14,hp:62,atk:7,cd:1.7,range:4.8,speed:3.3,sight:9,armor:0,pierce:1,age:4,pop:1,military:!0,mounted:!0,projectile:"arrow",bonus:{spear:1.2,sword:1.3,healer:1.5,building:0.12}},ram:{name:"Rammbock",info:"Bricht Mauern und Tore, Pfeile prallen ab",cost:{wood:170,gold:60},time:20,hp:190,atk:15,cd:2.4,range:0.5,speed:1.35,sight:7,armor:-2,pierce:60,age:3,pop:2,military:!0,siege:!0,bonus:{building:6.5}},elephant:{name:"Kriegselefant",info:"Walzt Truppen und Mauern nieder",cost:{food:170,gold:110},time:24,hp:340,atk:17,cd:1.9,range:0.5,speed:1.75,sight:8,armor:2,pierce:4,age:4,pop:3,military:!0,splash:1.2,bonus:{building:1.5}},healer:{name:"Heiler",info:"Heilt verletzte Kämpfer in der Nähe",cost:{food:40,gold:60},time:14,hp:40,atk:5,cd:1.5,range:4.5,speed:2.1,sight:9,armor:0,pierce:0,age:3,pop:1,military:!1,bonus:{}},trader:{name:"Händler",info:"Bringt Gold. Je weiter der Weg, desto mehr",cost:{wood:80,gold:30},time:14,hp:60,atk:0,cd:1,range:0,speed:2.2,sight:6,armor:0,pierce:0,age:2,pop:1,military:!1,bonus:{}}},Sg={spear:["","Speerkämpfer","Hoplit","Legionär","Speerträger","Speerträger"],knight:["","Reiter","Reiter","Reiter","Ritter","Ritter"],sword:["","","Schwertkämpfer","Prätorianer","Schwertkämpfer","Schwertkämpfer"]},Fr=(e,t)=>Sg[e]?.[t]??Te[e].name,Fe={tc:{name:"Rathaus",info:"Bildet Dorfbewohner aus. Fällt dein letztes Rathaus, bist du raus.",cost:{wood:300,gold:150},time:60,hp:4000,size:4,age:2,sight:11,pop:10,trains:["villager","scout"],drop:!0,atk:6,range:7.5,hold:20},house:{name:"Haus",info:"Platz für 8 weitere Leute",cost:{wood:40},time:12,hp:350,size:2,age:1,sight:5,pop:8},depot:{name:"Lager",info:"Abgabestelle. Neben Wald oder Gold bauen!",cost:{wood:70},time:12,hp:400,size:2,age:1,sight:6,drop:!0},farm:{name:"Feld",info:"Unendlich Nahrung für einen Dorfbewohner",cost:{wood:50},time:8,hp:150,size:2,age:1,sight:3,walkable:!0},barracks:{name:"Kaserne",info:"Bildet Fußsoldaten aus",cost:{wood:130},time:22,hp:800,size:3,age:1,sight:7,trains:["spear","sword"]},range:{name:"Schießstand",info:"Bildet Schützen aus",cost:{wood:140},time:22,hp:750,size:3,age:2,sight:7,trains:["archer","skirm","crossbow"]},stable:{name:"Stall",info:"Bildet Reiter aus",cost:{wood:150},time:24,hp:800,size:3,age:3,sight:7,trains:["knight","horsearcher"]},workshop:{name:"Werkstatt",info:"Baut Belagerungsgeräte",cost:{wood:200,gold:60},time:28,hp:800,size:3,age:3,sight:7,trains:["ram","catapult"]},smithy:{name:"Schmiede",info:"Bessere Waffen, Rüstung und Werkzeuge",cost:{wood:120},time:20,hp:700,size:2,age:2,sight:6},tower:{name:"Wachturm",info:"Schießt auf Feinde. Mit Besatzung noch öfter",cost:{wood:90,gold:60},time:26,hp:700,size:1,age:2,sight:11,atk:9,range:7.5,hold:5},wonder:{name:"Weihnachtsbaum",info:"Steht er 2½ Minuten, hast du gewonnen!",cost:{food:600,wood:700,gold:600},time:90,hp:1700,size:4,age:5,sight:12},wall:{name:"Mauer",info:"Hält Feinde auf",cost:{wood:5},time:2.6,hp:260,size:1,age:1,sight:2},gate:{name:"Tor",info:"Lässt nur dich und Verbündete durch",cost:{wood:40},time:10,hp:480,size:2,age:1,sight:5},castle:{name:"Burg",info:"Starke Festung mit Besatzung und Elefanten",cost:{wood:450,gold:350},time:75,hp:4200,size:4,age:4,sight:12,trains:["elephant"],atk:13,range:9,hold:20},market:{name:"Markt",info:"Tauscht Rohstoffe und schickt Händler los",cost:{wood:150},time:24,hp:700,size:3,age:2,sight:7,trains:["trader"]},temple:{name:"Tempel",info:"Bildet Heiler aus",cost:{wood:140,gold:60},time:26,hp:800,size:3,age:3,sight:7,trains:["healer"]}},Wl=[{name:"Dorf",list:["house","depot","farm","market","smithy","tc","wonder"]},{name:"Truppen",list:["barracks","range","stable","temple","workshop"]},{name:"Befestigung",list:["wall","gate","tower","castle"]}],Za=260,Or=["Palisade","Steinmauer","Festungsmauer"],Vl=["Palisadentor","Steintor","Festungstor"],Xl=["Wachturm","Wehrturm","Bergfried"],Ja=["Burg","Festung","Zitadelle"],Ka={wall:[1,3,5.5],tower:[1,1.8,2.8],castle:[1,1.5,2.2]},pd=[0,4,9],md=[0,5,11],kr={building:9,stone:4,unit:3,ground:9},Br={arrow:3,boulder:7,ground:5},zs={stone:1,fire:2};function Hs(e,t,n,i){let s=Math.min(60,Math.max(Math.abs(n-e),Math.abs(i-t))),r=[];for(let a=0;a<=s;a++)r.push([Math.round(e+(n-e)*a/(s||1)),Math.round(t+(i-t)*a/(s||1))]);return r}function ja(e,t){let n=[Math.floor(e),Math.floor(t)],i=Math.round(5.04),r=[[-i,-12],[i,-12],[12,-i],[12,i],[i,12],[-i,12],[-12,i],[-12,-i]],a=new Set,o=[],l=[[-1,-12],[11,-1],[-1,11],[-12,-1]].map(([c,h])=>[c+n[0],h+n[1]]);for(let[c,h]of l)for(let[u,d]of[[0,0],[1,0],[0,1],[1,1]])a.add(`${c+u},${h+d}`);return r.forEach((c,h)=>{let u=r[(h+1)%r.length];for(let[d,f]of Hs(c[0]+n[0],c[1]+n[1],u[0]+n[0],u[1]+n[1]))if(!a.has(`${d},${f}`))a.add(`${d},${f}`),o.push([d,f])}),{gates:l,walls:o}}var Fi={tree:{name:"Tanne",kind:"wood",amount:100},bush:{name:"Beerenstrauch",kind:"food",amount:200},mine:{name:"Goldader",kind:"gold",amount:900}},ql={food:0.95,wood:0.85,gold:0.8,farm:0.72},Qa=10,is=["tools","weapons","armor","walls","towers","plough","cart","arrows","horses","siege","medicine","castles","fire","volley","blaze"],Mn=["","Frühzeit","Griechenzeit","Römerzeit","Ritterzeit","Kaiserzeit"],$l=["","","Schützen, Schwertkämpfer, Markt, Schmiede und Wachtürme","Steinmauern, Reiter, Tempel und Rammböcke","Burg, Kriegselefanten, Armbrüste und Katapulte","Festungsmauern, Bergfried und Weihnachtsbaum"],Gs=5,gd=0.12,Jt={age:{name:"Zeitalter",info:"Schaltet neue Gebäude und Einheiten frei",at:["tc"],levels:[{cost:{food:400},time:40,age:1},{cost:{food:650,wood:200},time:50,age:2},{cost:{food:850,gold:350},time:60,age:3},{cost:{food:1100,gold:650},time:70,age:4}]},tools:{name:"Werkzeuge",info:"Dorfbewohner sammeln 15 % schneller",at:["smithy"],levels:[{cost:{food:100,wood:80},time:20,age:2},{cost:{food:200,gold:120},time:30,age:3},{cost:{food:350,gold:250},time:40,age:4}]},weapons:{name:"Waffen",info:"Alle Kämpfer machen mehr Schaden",at:["smithy"],levels:[{cost:{food:120,gold:60},time:25,age:2},{cost:{food:250,gold:180},time:35,age:3},{cost:{food:400,gold:320},time:45,age:4}]},armor:{name:"Rüstung",info:"Alle Kämpfer halten mehr aus",at:["smithy"],levels:[{cost:{food:120,wood:80},time:25,age:2},{cost:{food:250,gold:150},time:35,age:3},{cost:{food:400,gold:300},time:45,age:4}]},walls:{name:"Mauerbau",names:Or.slice(1).map((e)=>e+"n"),info:"Baut alle Mauern und Tore aus",at:["wall","gate"],levels:[{cost:{wood:250,gold:120},time:35,age:3},{cost:{wood:450,gold:350},time:50,age:5}]},towers:{name:"Turmbau",names:["Wehrtürme","Bergfriede"],info:"Baut alle Türme aus",at:["tower"],levels:[{cost:{wood:200,gold:120},time:30,age:3},{cost:{wood:350,gold:300},time:45,age:5}]},plough:{name:"Pflug",info:"Felder bringen 20 % mehr",at:["depot"],levels:[{cost:{food:80,wood:120},time:22,age:2},{cost:{food:180,wood:220},time:32,age:3}]},cart:{name:"Handkarren",info:"Dorfbewohner tragen mehr und laufen schneller",at:["depot"],levels:[{cost:{food:150,wood:150},time:28,age:2},{cost:{food:300,wood:200},time:38,age:4}]},arrows:{name:"Pfeilspitzen",info:"Schützen und Türme schießen weiter und härter",at:["range"],levels:[{cost:{food:120,gold:80},time:28,age:3},{cost:{food:250,gold:200},time:40,age:4}]},horses:{name:"Zucht",info:"Reiter sind schneller und zäher",at:["stable"],levels:[{cost:{food:180,gold:80},time:30,age:3},{cost:{food:320,gold:180},time:40,age:4}]},siege:{name:"Belagerung",info:"Rammböcke und Katapulte richten 30 % mehr an",at:["workshop"],levels:[{cost:{wood:250,gold:150},time:35,age:4}]},castles:{name:"Burgbau",names:Ja.slice(1),info:"Baut alle Burgen aus",at:["castle"],levels:[{cost:{wood:350,gold:250},time:40,age:4},{cost:{wood:600,gold:450},time:55,age:5}]},fire:{name:"Feuerpfeile",info:"Pfeile von Schützen, Türmen und Burgen setzen Ziele in Brand",at:["range","tower"],levels:[{cost:{wood:200,gold:150},time:35,age:3}]},volley:{name:"Pfeilhagel",info:"Schützen treffen mehrere Ziele, Türme und Burgen schießen mehr Pfeile",at:["range","tower"],levels:[{cost:{food:250,gold:200},time:40,age:4},{cost:{food:400,gold:350},time:50,age:5}]},blaze:{name:"Brandgeschosse",info:"Katapulte schleudern Feuer. Boden und Gebäude brennen weiter",at:["workshop"],levels:[{cost:{wood:300,gold:250},time:40,age:4}]},medicine:{name:"Heilkunst",info:"Heiler heilen doppelt so schnell",at:["temple"],levels:[{cost:{food:150,gold:120},time:30,age:3}]}},ks={villager:"other",healer:"other",trader:"other",scout:"horse",spear:"foot",sword:"foot",archer:"shot",skirm:"shot",crossbow:"shot",knight:"horse",horsearcher:"horse",elephant:"horse",ram:"siege",catapult:"siege"},wg={hpFoot:1,hpShot:1,hpHorse:1,hpSiege:1,dmgFoot:1,dmgShot:1,dmgHorse:1,dmgSiege:1,costFoot:1,costShot:1,costHorse:1,costSiege:1,train:1,food:1,wood:1,gold:1,farm:1,build:1,fort:1,fortHp:1,buildHp:1,tech:1,trade:1,fee:1,march:1,heal:1},xd={war:"Krieg",eco:"Wirtschaft",fort:"Bollwerk",own:"Eigener Weg"},qt=(e,t,n,i,s)=>({age:e,way:t,name:n,info:i,mod:s}),pn={sparta:qt(2,"war","Sparta","Fußsoldaten halten 15 % mehr aus",{hpFoot:1.15}),athen:qt(2,"eco","Athen","Forschung kostet 25 % weniger",{tech:0.75}),mykene:qt(2,"fort","Mykene","Mauern, Türme und Burgen kosten 30 % weniger",{fort:0.7}),legion:qt(3,"war","Legion","Kämpfer sind 25 % schneller ausgebildet",{train:1.25}),strassen:qt(3,"eco","Straßenbau","Alles Sammeln geht 10 % schneller",{food:1.1,wood:1.1,gold:1.1,farm:1.1}),limes:qt(3,"fort","Limes","Mauern und Türme halten 40 % mehr aus",{fortHp:1.4}),rittertum:qt(4,"war","Rittertum","Reiter und Elefanten machen 20 % mehr Schaden",{dmgHorse:1.2}),handel:qt(4,"eco","Handelsbund","Händler bringen 50 % mehr, Tauschen ist günstiger",{trade:1.5,fee:0.4}),burgherr:qt(4,"fort","Burgherr","Befestigungen kosten 25 % weniger, Gebäude halten 15 % mehr aus",{fort:0.75,buildHp:1.15}),eroberer:qt(5,"war","Eroberer","Alle Kämpfer machen 12 % mehr Schaden",{dmgFoot:1.12,dmgShot:1.12,dmgHorse:1.12,dmgSiege:1.12}),gold:qt(5,"eco","Goldenes Zeitalter","Alles Sammeln geht 20 % schneller",{food:1.2,wood:1.2,gold:1.2,farm:1.2}),ewig:qt(5,"fort","Ewige Stadt","Alle Gebäude halten 30 % mehr aus",{buildHp:1.3}),testudo:qt(3,"own","Schildkröte","Fußsoldaten halten 25 % mehr aus, laufen aber etwas langsamer",{hpFoot:1.25,march:0.95}),akademie:qt(3,"own","Akademie","Forschung kostet 40 % weniger, Heiler heilen 50 % mehr",{tech:0.6,heal:1.5}),furor:qt(3,"own","Kampfrausch","Fußsoldaten machen 20 % mehr Schaden",{dmgFoot:1.2}),soeldner:qt(3,"own","Söldnerheer","Reiter und Schützen kosten 20 % weniger",{costHorse:0.8,costShot:0.8}),parther:qt(3,"own","Pfeilregen","Schützen halten 15 % mehr aus und machen 15 % mehr Schaden",{hpShot:1.15,dmgShot:1.15}),raubzug:qt(3,"own","Raubzug","Kämpfer laufen 12 % schneller, Gold sammeln geht 15 % schneller",{march:1.12,gold:1.15})},zr=Object.keys(pn),rn=[{name:"Römer",motto:"Harte Fußsoldaten, schnelle Baumeister",good:["Fußsoldaten halten 10 % mehr aus","Bauen geht 25 % schneller"],bad:["Reiter kosten 20 % mehr"],mod:{hpFoot:1.1,build:1.25,costHorse:1.2},own:"testudo",early:{},face:"sword"},{name:"Griechen",motto:"Kluge Köpfe, starke Verteidiger",good:["Forschung kostet 20 % weniger","Befestigungen halten 20 % mehr aus"],bad:["Ausbilden dauert 15 % länger"],mod:{tech:0.8,fortHp:1.2,train:0.87},own:"akademie",early:{},face:"spear"},{name:"Germanen",motto:"Große, billige Heere aus dem Wald",good:["Fußsoldaten kosten 15 % weniger","Holz sammeln geht 15 % schneller"],bad:["Befestigungen halten 30 % weniger aus"],mod:{costFoot:0.85,wood:1.15,fortHp:0.7},own:"furor",early:{},face:"sword"},{name:"Karthager",motto:"Reiche Händler mit Kriegselefanten",good:["Händler bringen 40 % mehr, Gold sammeln geht 10 % schneller","Kriegselefanten schon ab der Römerzeit im Stall"],bad:["Fußsoldaten halten 12 % weniger aus"],mod:{trade:1.4,gold:1.1,hpFoot:0.88},own:"soeldner",early:{elephant:3},face:"elephant"},{name:"Perser",motto:"Pfeile und schnelle Reiter",good:["Schützen machen 15 % mehr Schaden","Reiterschützen schon ab der Römerzeit"],bad:["Fußsoldaten machen 12 % weniger Schaden"],mod:{dmgShot:1.15,dmgFoot:0.88},own:"parther",early:{horsearcher:3},face:"horsearcher"},{name:"Nordmänner",motto:"Wilde Angreifer mit vollen Speichern",good:["Fußsoldaten und Reiter machen 10 % mehr Schaden","Nahrung sammeln geht 10 % schneller"],bad:["Forschung kostet 25 % mehr"],mod:{dmgFoot:1.1,dmgHorse:1.1,food:1.1,farm:1.1,tech:1.25},own:"raubzug",early:{},face:"knight"}];function Hr(e,t){let n={...wg};for(let i of[rn[e]?.mod??{},...t.map((s)=>pn[s].mod)])for(let s in i)n[s]*=i[s];return n}var Ws=(e,t)=>zr.filter((n)=>pn[n].age===e&&(pn[n].way!=="own"||rn[t].own===n)),Tg=(e)=>e[0].toUpperCase()+e.slice(1),eo=(e,t,n)=>ks[n]==="other"||n==="scout"?1:e[`${t}${Tg(ks[n])}`],si=(e,t)=>rn[t]?.early[e]??Te[e].age,ss=(e,t)=>e==="stable"&&rn[t]?.early.elephant?[...Fe.stable.trains,"elephant"]:Fe[e].trains??[],Yl=(e,t)=>t===1?e:Object.fromEntries(Object.entries(e).map(([n,i])=>[n,Math.max(1,Math.round(i*t))]));function Kt(e,t,n=0){let i=Fe[e].cost;if(e==="wall"&&n)i=n===1?{wood:6,gold:2}:{wood:7,gold:4};if(e==="gate"&&n)i=n===1?{wood:50,gold:15}:{wood:60,gold:30};return Yl(i,e==="wall"||e==="gate"||e==="tower"||e==="castle"?t.fort:1)}var Vn=(e,t)=>Yl(Te[e].cost,eo(t,"cost",e)),Oi=(e,t,n)=>Yl(Jt[e].levels[t].cost,e==="age"?1:n.tech),ki=100,to=(e,t)=>Math.round(e*(1-0.25*t.fee)),no=(e,t)=>Math.round(e*(1+0.25*t.fee)),Vs=150,yd=150,vd=110,bd=90,an=["#d8313f","#2f6fe0","#f2b01e","#8b45c9","#19a08a","#f07a24"];var Gr=["Ho ho ho!","Hilfe, ich werde angegriffen!","Angriff!","Wer will Frieden?","Das Geschenk gehört mir!","Gleich fliegen Steine!"],io=["","Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"],_d=3,Md=5;var Ht=null,Xs,Zl,xi=!1;try{xi=localStorage.getItem("wr-mute")==="1"}catch{}var Sd={};function Jl(){if(Ht){if(Ht.state==="suspended")Ht.resume();return}try{Ht=new AudioContext,Xs=Ht.createGain(),Xs.gain.value=xi?0:0.5,Xs.connect(Ht.destination),Zl=Ht.createBuffer(1,Ht.sampleRate,Ht.sampleRate);let e=Zl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{Ht=null}}var wd=()=>xi;function Td(){if(xi=!xi,Ht)Xs.gain.value=xi?0:0.5;try{localStorage.setItem("wr-mute",xi?"1":"0")}catch{}return xi}function zt(e,t,n,i,s="sine",r=e){let a=Ht.createOscillator(),o=Ht.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.008),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(Xs),a.start(t),a.stop(t+n+0.02)}function rs(e,t,n,i,s=1){let r=Ht.createBufferSource(),a=Ht.createBiquadFilter(),o=Ht.createGain();r.buffer=Zl,a.type="bandpass",a.frequency.value=i,a.Q.value=s,o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(0.0008,e+t),r.connect(a).connect(o).connect(Xs),r.start(e,Math.random()*0.5,t+0.02)}function as(e,t,n,i=1.2){zt(e,t,i,n),zt(e*2.76,t,i*0.4,n*0.35),zt(e*5.4,t,i*0.15,n*0.2)}var Eg={C:261.6,D:293.7,E:329.6,F:349.2,G:392,A:440,B:466.2,c:523.3,d:587.3},Ag=[["C",1],["F",0.75],["F",0.25],["F",1.5],["G",0.5],["A",0.75],["A",0.25],["A",1.5],["A",0.5],["G",0.5],["A",0.5],["B",1],["E",1],["G",1],["F",1.5]],Rg={chop:0.13,mine:0.16,build:0.15,sword:0.09,arrow:0.08,die:0.12,boom:0.15};function Be(e,t=1){if(!Ht||xi||t<0.03||Ht.state!=="running")return;let n=Ht.currentTime+0.005;if(n-(Sd[e]??-9)<(Rg[e]??0.03))return;Sd[e]=n;let i=0.92+Math.random()*0.16;switch(e){case"tap":zt(620,n,0.05,0.12,"triangle");break;case"order":zt(420,n,0.07,0.14,"triangle",560);break;case"chop":rs(n,0.07,0.35*t,900*i,2),zt(170*i,n,0.08,0.22*t,"triangle",90);break;case"mine":zt(1500*i,n,0.12,0.09*t,"triangle",1350),rs(n,0.04,0.2*t,3200,3);break;case"build":zt(260*i,n,0.07,0.22*t,"square",140),rs(n,0.04,0.2*t,1500,2);break;case"sword":rs(n,0.09,0.26*t,4200*i,5),zt(2100*i,n,0.13,0.06*t,"sawtooth",1700);break;case"arrow":rs(n,0.14,0.16*t,2600*i,1.4);break;case"boom":rs(n,0.35,0.6*t,260,0.8),zt(110,n,0.35,0.5*t,"sine",38);break;case"fall":rs(n,0.9,0.7*t,420,0.6),zt(90,n,0.7,0.5*t,"sine",32);break;case"die":zt(300*i,n,0.2,0.12*t,"triangle",120);break;case"done":as(784,n,0.12,0.6),as(1047,n+0.1,0.12,0.8);break;case"age":[392,523,659,784].forEach((s,r)=>{zt(s,n+r*0.16,r===3?0.9:0.24,0.16,"sawtooth"),zt(s/2,n+r*0.16,r===3?0.9:0.24,0.14,"triangle")});break;case"alarm":for(let s of[0,1])zt(330,n+s*0.34,0.28,0.16,"sawtooth",350),zt(247,n+s*0.34,0.28,0.12,"sawtooth");break;case"sleigh":for(let s=0;s<18;s++){let r=n+s*0.13;as(2300+s%2*330,r,0.05*(s<9?s/9+0.2:2-s/9+0.2),0.2)}break;case"gift":[659,784,988,1319].forEach((s,r)=>as(s,n+r*0.08,0.13,0.7));break;case"bell":for(let s=0;s<3;s++)as(440,n+s*0.32,0.22,1);break;case"warn":zt(210,n,0.13,0.16,"square",170);break;case"win":[523,659,784,1047,784,1047].forEach((s,r)=>{as(s,n+r*0.17,0.18,1.1),zt(s/2,n+r*0.17,0.3,0.1,"sawtooth")});break;case"lose":[392,349,311,262].forEach((s,r)=>zt(s,n+r*0.3,0.45,0.16,"triangle"));break;case"tune":{let s=n+0.1;for(let[r,a]of Ag)as(Eg[r]*2,s,0.09,1.3),s+=a*0.52;break}}}var uf="188";var df=0,Cc=1,ff=2;var ms=1,pf=2,cr=3,hr=0,hn=1,wn=2,gs=0,xs=1,na=2,Ic=3,Pc=4,ur=5;var dr=100,mf=101,gf=102,xf=103,yf=104,vf=200,fr=201,bf=202,_f=203,Mf=204,pr=205,Sf=206,wf=207,Tf=208,Ef=209,Af=210,Rf=211,Cf=212,If=213,Pf=214,Lf=0,Nf=1,Uf=2,Lc=3,Df=4,Ff=5,Of=6,kf=7,Bf=0,zf=1,Hf=2,ci=0,Nc=1,Uc=2,Dc=3,ia=4,Fc=5,Oc=6,kc=7;var ys=301,Vi=302,sa=303,ra=304,Oo=1000,ko=1001,Gf=1002,In=1003,Bo=1004;var Bc=1005;var $t=1006,Wf=1007;var Xi=1008;var Zn=1009,Vf=1010,Xf=1011,aa=1012,zc=1013,qi=1014,hi=1015,Fn=1016,Hc=1017,Gc=1018,vs=1020,qf=35902,$f=35899,Yf=1021,Zf=1022,Pn=1023,bs=1026,Ei=1027,zo=1028,Wc=1029,Ai=1030,Vc=1031;var Xc=1033,Ho=33776,Go=33777,Wo=33778,Vo=33779,qc=35840,$c=35841,Yc=35842,Zc=35843,Jc=36196,Kc=37492,jc=37496,Qc=37488,eh=37489,Xo=37490,th=37491,nh=37808,ih=37809,sh=37810,rh=37811,ah=37812,oh=37813,lh=37814,ch=37815,hh=37816,uh=37817,dh=37818,fh=37819,ph=37820,mh=37821,gh=36492,xh=36494,yh=36495,vh=36283,bh=36284,qo=36285,_h=36286;var Mh=0,Jf=1,_s="",mr="srgb",Sh="srgb-linear",wh="linear",vt="srgb";var Kf=512,jf=513,Qf=514,Th=515,ep=516,tp=517,Eh=518,Ah=519;var Rh=35048;var Ch="300 es",Ih=2000;function Cg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Ig={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Ig.Float16Array=Float16Array;function Pg(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function jr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function np(){let e=jr("canvas");return e.style.display="block",e}var Ed={},or=null;function Ph(...e){let t="THREE."+e.shift();if(or)or("log",t,...e);else console.log(t,...e)}function ip(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function $e(...e){e=ip(e);let t="THREE."+e.shift();if(or)or("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Xe(...e){e=ip(e);let t="THREE."+e.shift();if(or)or("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function li(...e){let t=e.join(" ");if(t in Ed)return;Ed[t]=!0,$e(...e)}function sp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var rp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ri{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kl=Math.PI/180,Do=180/Math.PI;function gr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function Lg(e,t){return(e%t+t)%t}function jl(e,t,n){return(1-n)*e+n*t}function $o(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Lh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ng(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Lh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Ug(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Lh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ln{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],g=s[r+3];if(h!==g||o!==u||l!==d||c!==f){let y=o*u+l*d+c*f+h*g;if(y<0)u=-u,d=-d,f=-f,g=-g,y=-y;let m=1-a;if(y<0.9995){let p=Math.acos(y),_=Math.sin(p);m=Math.sin(m*p)/_,a=Math.sin(a*p)/_,o=o*m+u*a,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a}else{o=o*m+u*a,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*d-l*u,e[t+1]=o*f+c*u+l*h-a*d,e[t+2]=l*f+c*d+a*u-o*h,e[t+3]=c*f-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ql.copy(this).projectOnVector(e),this.sub(Ql)}reflect(e){return this.sub(Ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ql=new O,Ad=new Ln;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],g=i[0],y=i[3],m=i[6],p=i[1],_=i[4],v=i[7],b=i[2],T=i[5],E=i[8];return s[0]=r*g+a*p+o*b,s[3]=r*y+a*_+o*T,s[6]=r*m+a*v+o*E,s[1]=l*g+c*p+h*b,s[4]=l*y+c*_+h*T,s[7]=l*m+c*v+h*E,s[2]=u*g+d*p+f*b,s[5]=u*y+d*_+f*T,s[8]=u*m+d*v+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*r)*g,e[3]=u*g,e[4]=(c*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=d*g,e[7]=(n*o-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ec.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ec=new Je,Rd=new Je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Cd=new Je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Dg(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ot=Dg();function Ti(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function ar(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var qs;class Nh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(qs===void 0)qs=jr("canvas");qs.width=e.width,qs.height=e.height;let i=qs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ti(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ti(t[n]/255)*255);else t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Fg=0;class oa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(tc(i[r].image));else s.push(tc(i[r]))}else s=tc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function tc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Nh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return $e("Texture: Unable to serialize Texture."),{}}var Og=0,nc=new O;class cn extends Ri{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=cn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=gr(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=300;cn.DEFAULT_ANISOTROPY=1;class yt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],f=o[9],g=o[2],y=o[6],m=o[10];if(Math.abs(c-u)<0.01&&Math.abs(h-g)<0.01&&Math.abs(f-y)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+g)<0.1&&Math.abs(f+y)<0.1&&Math.abs(l+d+m-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,b=(m+1)/2,T=(c+u)/4,E=(h+g)/4,x=(f+y)/4;if(_>v&&_>b)if(_<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(_),i=T/n,s=E/n;else if(v>b)if(v<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(v),n=T/i,s=x/i;else if(b<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(b),n=E/s,i=x/s;return this.set(n,i,s,t),this}let p=Math.sqrt((y-f)*(y-f)+(h-g)*(h-g)+(u-c)*(u-c));if(Math.abs(p)<0.001)p=1;return this.x=(y-f)/p,this.y=(h-g)/p,this.z=(u-c)/p,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uh extends Ri{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new cn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends Uh{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class xr extends cn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dh extends cn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ht{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,y)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,y){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=f,m[11]=g,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/$s.setFromMatrixColumn(e,0).length(),s=1/$s.setFromMatrixColumn(e,1).length(),r=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,f=a*c,g=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+f*l,t[5]=u-g*l,t[9]=-a*o,t[2]=g-u*l,t[6]=f+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,f=l*c,g=l*h;t[0]=u+g*a,t[4]=f*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-f,t[6]=g+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,f=l*c,g=l*h;t[0]=u-g*a,t[4]=-r*h,t[8]=f+d*a,t[1]=d+f*a,t[5]=r*c,t[9]=g-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,f=a*c,g=a*h;t[0]=o*c,t[4]=f*l-d,t[8]=u*l+g,t[1]=o*h,t[5]=g*l+u,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,f=a*o,g=a*l;t[0]=o*c,t[4]=g-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-g*h}else if(e.order==="XZY"){let u=r*o,d=r*l,f=a*o,g=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=r*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=a*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kg,e,Bg)}lookAt(e,t,n){let i=this.elements;if(Rn.subVectors(e,t),Rn.lengthSq()===0)Rn.z=1;if(Rn.normalize(),Bi.crossVectors(n,Rn),Bi.lengthSq()===0){if(Math.abs(n.z)===1)Rn.x+=0.0001;else Rn.z+=0.0001;Rn.normalize(),Bi.crossVectors(n,Rn)}return Bi.normalize(),so.crossVectors(Rn,Bi),i[0]=Bi.x,i[4]=so.x,i[8]=Rn.x,i[1]=Bi.y,i[5]=so.y,i[9]=Rn.y,i[2]=Bi.z,i[6]=so.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],g=n[6],y=n[10],m=n[14],p=n[3],_=n[7],v=n[11],b=n[15],T=i[0],E=i[4],x=i[8],M=i[12],A=i[1],P=i[5],C=i[9],B=i[13],L=i[2],U=i[6],V=i[10],q=i[14],k=i[3],j=i[7],G=i[11],Y=i[15];return s[0]=r*T+a*A+o*L+l*k,s[4]=r*E+a*P+o*U+l*j,s[8]=r*x+a*C+o*V+l*G,s[12]=r*M+a*B+o*q+l*Y,s[1]=c*T+h*A+u*L+d*k,s[5]=c*E+h*P+u*U+d*j,s[9]=c*x+h*C+u*V+d*G,s[13]=c*M+h*B+u*q+d*Y,s[2]=f*T+g*A+y*L+m*k,s[6]=f*E+g*P+y*U+m*j,s[10]=f*x+g*C+y*V+m*G,s[14]=f*M+g*B+y*q+m*Y,s[3]=p*T+_*A+v*L+b*k,s[7]=p*E+_*P+v*U+b*j,s[11]=p*x+_*C+v*V+b*G,s[15]=p*M+_*B+v*q+b*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],f=e[3],g=e[7],y=e[11],m=e[15],p=o*d-l*u,_=a*d-l*h,v=a*u-o*h,b=r*d-l*c,T=r*u-o*c,E=r*h-a*c;return t*(g*p-y*_+m*v)-n*(f*p-y*b+m*T)+i*(f*_-g*b+m*E)-s*(f*v-g*T+y*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],g=e[13],y=e[14],m=e[15],p=t*a-n*r,_=t*o-i*r,v=t*l-s*r,b=n*o-i*a,T=n*l-s*a,E=i*l-s*o,x=c*g-h*f,M=c*y-u*f,A=c*m-d*f,P=h*y-u*g,C=h*m-d*g,B=u*m-d*y,L=p*B-_*C+v*P+b*A-T*M+E*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(a*B-o*C+l*P)*U,e[1]=(i*C-n*B-s*P)*U,e[2]=(g*E-y*T+m*b)*U,e[3]=(u*T-h*E-d*b)*U,e[4]=(o*A-r*B-l*M)*U,e[5]=(t*B-i*A+s*M)*U,e[6]=(y*v-f*E-m*_)*U,e[7]=(c*E-u*v+d*_)*U,e[8]=(r*C-a*A+l*x)*U,e[9]=(n*A-t*C-s*x)*U,e[10]=(f*T-g*v+m*p)*U,e[11]=(h*v-c*T-d*p)*U,e[12]=(a*M-r*P-o*x)*U,e[13]=(t*P-n*M+i*x)*U,e[14]=(g*_-f*b-y*p)*U,e[15]=(c*b-h*_+u*p)*U,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,f=s*h,g=r*c,y=r*h,m=a*h,p=o*l,_=o*c,v=o*h,{x:b,y:T,z:E}=n;return i[0]=(1-(g+m))*b,i[1]=(d+v)*b,i[2]=(f-_)*b,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(u+m))*T,i[6]=(y+p)*T,i[7]=0,i[8]=(f+_)*E,i[9]=(y-p)*E,i[10]=(1-(u+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),o=$s.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Xn.copy(this);let l=1/r,c=1/a,h=1/o;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o)f=s/(r-s),g=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,g;if(o)f=1/(r-s),g=r/(r-s);else if(a===2000)f=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var $s=new O,Xn=new ht,kg=new O(0,0,0),Bg=new O(1,1,1),Bi=new O,so=new O,Rn=new O,Id=new ht,Pd=new Ln;class Sn{constructor(e=0,t=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(it(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-it(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(it(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(it(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class la{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var zg=0,Ld=new O,Ys=new Ln,yi=new ht,ro=new O,Wr=new O,Hg=new O,Gg=new Ln,Nd=new O(1,0,0),Ud=new O(0,1,0),Dd=new O(0,0,1),Fd={type:"added"},Wg={type:"removed"},Zs={type:"childadded",child:null},ic={type:"childremoved",child:null},sc=!0,rc=!0;class gn extends Ri{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();let e=new O,t=new Sn,n=new Ln,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Je}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=sc,this.matrixWorldAutoUpdate=rc,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ro.copy(e);else ro.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)yi.lookAt(Wr,ro,this.up);else yi.lookAt(ro,Wr,this.up);if(this.quaternion.setFromRotationMatrix(yi),i)yi.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix(yi),this.quaternion.premultiply(Ys.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Xe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null;else Xe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wg),ic.child=e,this.dispatchEvent(ic),ic.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld);return e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc=e}}gn.DEFAULT_UP=new O(0,1,0);class Wi extends gn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Vg={type:"move"};class ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let y=t.getJointPose(g,n),m=this._getHandJoint(l,g);if(y!==null)m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius;m.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,f=0.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Vg)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},os={h:0,s:0,l:0};function ac(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Lg(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ac(r,s,e+0.3333333333333333),this.g=ac(r,s,e),this.b=ac(r,s,e-0.3333333333333333)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else $e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ap[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else $e("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ot.workingToColorSpace(ln.copy(this),e),Math.round(it(ln.r*255,0,255))*65536+Math.round(it(ln.g*255,0,255))*256+Math.round(it(ln.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(ln.copy(this),t);let{r:n,g:i,b:s}=ln,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e="srgb"){ot.workingToColorSpace(ln.copy(this),e);let{r:t,g:n,b:i}=ln;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(qn),e.getHSL(os),qn.s===0)qn.h=os.h;if(os.s===0)os.h=qn.h;let n=jl(qn.h,os.h,t),i=jl(qn.s,os.s,t),s=jl(qn.l,os.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var ln=new We;We.NAMES=ap;class ha extends gn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var $n=new O,vi=new O,oc=new O,bi=new O,Js=new O,Ks=new O,Od=new O,lc=new O,cc=new O,hc=new O,uc=new yt,dc=new yt,fc=new yt;class Si{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){$n.subVectors(i,t),vi.subVectors(n,t),oc.subVectors(e,t);let r=$n.dot($n),a=$n.dot(vi),o=$n.dot(oc),l=vi.dot(vi),c=vi.dot(oc),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,f=(r*c-a*o)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,bi)===null)return!1;return bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,bi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,bi.x),o.addScaledVector(r,bi.y),o.addScaledVector(a,bi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(uc,s.x),r.addScaledVector(dc,s.y),r.addScaledVector(fc,s.z),r}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),vi.subVectors(e,t),$n.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),$n.cross(vi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Si.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Js.subVectors(i,n),Ks.subVectors(s,n),lc.subVectors(e,n);let o=Js.dot(lc),l=Ks.dot(lc);if(o<=0&&l<=0)return t.copy(n);cc.subVectors(e,i);let c=Js.dot(cc),h=Ks.dot(cc);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Js,r);hc.subVectors(e,s);let d=Js.dot(hc),f=Ks.dot(hc);if(f>=0&&d<=f)return t.copy(s);let g=d*l-o*f;if(g<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Ks,a);let y=c*f-d*h;if(y<=0&&h-c>=0&&d-f>=0)return Od.subVectors(s,i),a=(h-c)/(h-c+(d-f)),t.copy(i).addScaledVector(Od,a);let m=1/(y+g+u);return r=g*m,a=u*m,t.copy(n).addScaledVector(Js,r).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ci{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Yn);else Yn.fromBufferAttribute(s,r);Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();ao.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ao.copy(n.boundingBox)}ao.applyMatrix4(e.matrixWorld),this.union(ao)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Vr),oo.subVectors(this.max,Vr),js.subVectors(e.a,Vr),Qs.subVectors(e.b,Vr),er.subVectors(e.c,Vr),!pc(Xg,js,Qs,er,oo))return!1;zi.subVectors(Qs,js),Hi.subVectors(er,Qs),ls.subVectors(js,er);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-ls.z,ls.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,ls.z,0,-ls.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-ls.y,ls.x,0];if(!pc(t,js,Qs,er,oo))return!1;return lo.crossVectors(zi,Hi),t=[lo.x,lo.y,lo.z],pc(t,js,Qs,er,oo)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Yn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return _i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var _i=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,ao=new Ci,js=new O,Qs=new O,er=new O,zi=new O,Hi=new O,ls=new O,Vr=new O,oo=new O,lo=new O,cs=new O,Xg=[1,0,0,0,1,0,0,0,1];function pc(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){cs.fromArray(e,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=n.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dt=new O,co=new ae,qg=0;class Et extends Ri{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Lh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ng(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ug(e,this.array)}}class Yo extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zo extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}}var $g=new Ci,Xr=new O,mc=new O;class $i{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else $g.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Xr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(mc)),this.expandByPoint(Xr.copy(e.center).sub(mc));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Yg=0,Dn=new ht,gc=new gn,tr=new O,Cn=new Ci,qr=new Ci,ri=new O,ho=new O,uo=new O;class At extends Ri{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Cg(e))?Zo:Yo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ci;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Cn.setFromBufferAttribute(s),this.morphTargetsRelative)ho.addVectors(this.boundingBox.min,Cn.min),uo.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(uo);else this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new $i;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(qr.setFromBufferAttribute(a),this.morphTargetsRelative)ho.addVectors(Cn.min,qr.min),uo.addVectors(Cn.max,qr.max),Cn.expandByPoint(ho),Cn.expandByPoint(uo);else Cn.expandByPoint(qr.min),Cn.expandByPoint(qr.max)}Cn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ri.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ri));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(ri.fromBufferAttribute(a,l),o)tr.fromBufferAttribute(e,l),ri.add(tr);i=Math.max(i,n.distanceToSquared(ri))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new O,o[M]=new O;let c=new O,h=new O,u=new O,d=new ae,f=new ae,g=new ae,y=new O,m=new O;function p(M,A,P){l[M]=l[A]=l[P]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),d.fromBufferAttribute(s,M),f.fromBufferAttribute(s,A),g.fromBufferAttribute(s,P),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);if(!isFinite(C))return;y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[M].add(y),a[A].add(y),a[P].add(y),o[M].add(m),o[A].add(m),o[P].add(m)}let _=this.groups;if(_.length===0)_=[{start:0,count:e.count}];for(let M=0,A=_.length;M<A;++M){let P=_[M],{start:C,count:B}=P;for(let L=C,U=Math.min(e.count,C+B);L<U;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new O,b=new O,T=new O,E=new O;function x(M){T.fromBufferAttribute(i,M),E.copy(T);let A=a[M];if(v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),v.lengthSq()===0){if(Math.abs(E.x)<0.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(E,v).normalize()}b.crossVectors(E,A);let C=b.dot(o[M])<0?-1:1;r.setXYZW(M,v.x,v.y,v.z,C)}for(let M=0,A=n.count;M<A;++M)if(l[M])x(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),g=e.getX(u+1),y=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,f=0;for(let g=0,y=o.length;g<y;g++){if(a.isInterleavedBufferAttribute)d=o[g]*a.data.stride+a.offset;else d=o[g]*c;for(let m=0;m<c;m++)u[f++]=l[d++]}return new Et(u,c,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new At,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var xc=new O,Zg=new O,Jg=new Je;class oi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xc.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(xc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jg.getNormalMatrix(e),i=this.coplanarPoint(xc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Kg=0;class Ii extends Ri{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new We().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new oi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ae().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Mi=new O,yc=new O,fo=new O,po=new O;class ua{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){yc.copy(e).add(t).multiplyScalar(0.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(yc);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(fo),a=po.dot(this.direction),o=-po.dot(fo),l=po.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*o-a,u=r*a-o,f=s*c,h>=0)if(u>=-f)if(u<=f){let g=1/c;h*=g,u*=g,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-f)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(yc).addScaledVector(fo,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,f=t.x-r.x,g=t.y-r.y,y=t.z-r.z,m=n.x-r.x,p=n.y-r.y,_=n.z-r.z,v=Math.abs(o),b=Math.abs(l),T=Math.abs(c),E,x,M,A,P,C,B,L,U,V,q,k;if(v>=b&&v>=T)if(M=o,C=h,U=f,k=m,o>=0)E=l,x=c,A=u,P=d,B=g,L=y,V=p,q=_;else E=c,x=l,A=d,P=u,B=y,L=g,V=_,q=p;else if(b>=T)if(M=l,C=u,U=g,k=p,l>=0)E=c,x=o,A=d,P=h,B=y,L=f,V=_,q=m;else E=o,x=c,A=h,P=d,B=f,L=y,V=m,q=_;else if(M=c,C=d,U=y,k=_,c>=0)E=o,x=l,A=h,P=u,B=f,L=g,V=m,q=p;else E=l,x=o,A=u,P=h,B=g,L=f,V=p,q=m;if(M===0)return null;let j=E/M,G=x/M,Y=1/M,Ae=A-j*C,Me=P-G*C,ee=B-j*U,re=L-G*U,Re=V-j*k,Ue=q-G*k,Oe=Re*re-Ue*ee,ye=Ae*Ue-Me*Re,ct=ee*Me-re*Ae;if(i){if(Oe<0||ye<0||ct<0)return null}else if((Oe<0||ye<0||ct<0)&&(Oe>0||ye>0||ct>0))return null;let Qe=Oe+ye+ct;if(Qe===0)return null;let Ve=Y*(Oe*C+ye*U+ct*k);if(Qe>0?Ve<0:Ve>0)return null;return this.at(Ve/Qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class da extends Ii{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var kd=new ht,hs=new ua,mo=new $i,Bd=new O,go=new O,xo=new O,yo=new O,zd=new O,Hd=new O,Gd=new O,vo=new ae,bo=new ae,_o=new ae,vc=new yt,Mo=new yt,Wd=new O,So=new O;class Yt extends gn{constructor(e=new At,t=new da){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Mo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(vc.fromBufferAttribute(r[l],t),a)Mo.addScaledVector(vc,h);else Mo.addScaledVector(vc.sub(n),h)}n.add(Mo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(mo.copy(n.boundingSphere),mo.applyMatrix4(s),hs.copy(e.ray).recast(e.near),mo.containsPoint(hs.origin)===!1){if(hs.intersectSphere(mo,Bd)===null)return;if(hs.origin.distanceToSquared(Bd)>(e.far-e.near)**2)return}if(kd.copy(s).invert(),hs.copy(e.ray).applyMatrix4(kd),n.boundingBox!==null){if(hs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,hs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let y=u[f],m=r[y.materialIndex],p=Math.max(y.start,d.start),_=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let v=p,b=_;v<b;v+=3){let T=a.getX(v),E=a.getX(v+1),x=a.getX(v+2);if(i=wo(this,m,e,n,l,c,h,T,E,x),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let y=f,m=g;y<m;y+=3){let p=a.getX(y),_=a.getX(y+1),v=a.getX(y+2);if(i=wo(this,r,e,n,l,c,h,p,_,v),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let y=u[f],m=r[y.materialIndex],p=Math.max(y.start,d.start),_=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let v=p,b=_;v<b;v+=3){let T=v,E=v+1,x=v+2;if(i=wo(this,m,e,n,l,c,h,T,E,x),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let y=f,m=g;y<m;y+=3){let p=y,_=y+1,v=y+2;if(i=wo(this,r,e,n,l,c,h,p,_,v),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function jg(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;So.copy(o),So.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(So);if(c<n.near||c>n.far)return null;return{distance:c,point:So.clone(),object:e}}function wo(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,go),e.getVertexAttribute("position",l,xo),e.getVertexAttribute("position",c,yo);let h=jg(e,t,n,i,go,xo,yo,Wd);if(h){let u=new O;if(Si.getBarycoord(Wd,go,xo,yo,u),s)e.getVertexAttribute("uv",o,vo),e.getVertexAttribute("uv",l,bo),e.getVertexAttribute("uv",c,_o),h.uv=new ae().addScaledVector(vo,u.x).addScaledVector(bo,u.y).addScaledVector(_o,u.z);if(r)e.getVertexAttribute("uv1",o,vo),e.getVertexAttribute("uv1",l,bo),e.getVertexAttribute("uv1",c,_o),h.uv1=new ae().addScaledVector(vo,u.x).addScaledVector(bo,u.y).addScaledVector(_o,u.z);if(a){if(e.getVertexAttribute("normal",o,zd),e.getVertexAttribute("normal",l,Hd),e.getVertexAttribute("normal",c,Gd),h.normal=new O().addScaledVector(zd,u.x).addScaledVector(Hd,u.y).addScaledVector(Gd,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};Si.getNormal(go,xo,yo,d.normal),h.face=d,h.barycoord=u}return h}class ui extends cn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xn extends Et{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var nr=new ht,Vd=new ht,To=[],Xd=new Ci,Qg=new ht,$r=new Yt,Yr=new $i;class yr extends Yt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Ci;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Xd.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new $i;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Yr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),e.ray.intersectsSphere(Yr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,nr),Vd.multiplyMatrices(n,nr),$r.matrixWorld=Vd,$r.raycast(e,To);for(let r=0,a=To.length;r<a;r++){let o=To[r];o.instanceId=s,o.object=this,t.push(o)}To.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ui(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var us=new $i,e0=new ae(0.5,0.5),Eo=new O;class fs{constructor(e=new oi,t=new oi,n=new oi,i=new oi,s=new oi,r=new oi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],_=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,m-f,b-p).normalize(),i[1].setComponents(l+r,d+c,m+f,b+p).normalize(),i[2].setComponents(l+a,d+h,m+g,b+_).normalize(),i[3].setComponents(l-a,d-h,m-g,b-_).normalize(),n)i[4].setComponents(o,u,y,v).normalize(),i[5].setComponents(l-o,d-u,m-y,b-v).normalize();else if(i[4].setComponents(l-o,d-u,m-y,b-v).normalize(),t===2000)i[5].setComponents(l+o,d+u,m+y,b+v).normalize();else if(t===2001)i[5].setComponents(o,u,y,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=e0.distanceTo(e.center);return us.radius=0.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Eo.x=i.normal.x>0?e.max.x:e.min.x,Eo.y=i.normal.y>0?e.max.y:e.min.y,Eo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var qd=new ht;class Jo{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(qd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new fs;n[i].setFromProjectionMatrix(qd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new fs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Jo().copy(this)}}class Fh extends Ii{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var $d=new ht,wc=new ua,Ao=new $i,Ro=new O;class fa extends gn{constructor(e=new At,t=new Fh){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=s,e.ray.intersectsSphere(Ao)===!1)return;$d.copy(i).invert(),wc.copy(e.ray).applyMatrix4($d);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let f=u,g=d;f<g;f++){let y=l.getX(f);Ro.fromBufferAttribute(h,y),Yd(Ro,y,o,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let f=u,g=d;f<g;f++)Ro.fromBufferAttribute(h,f),Yd(Ro,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Yd(e,t,n,i,s,r,a){let o=wc.distanceSqToPoint(e);if(o<n){let l=new O;wc.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ko extends cn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yi extends cn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class jo extends Yi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qo extends cn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zi extends At{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2));function f(g,y,m,p,_,v,b,T,E,x,M){let A=v/E,P=b/x,C=v/2,B=b/2,L=T/2,U=E+1,V=x+1,q=0,k=0,j=new O;for(let G=0;G<V;G++){let Y=G*P-B;for(let Ae=0;Ae<U;Ae++){let Me=Ae*A-C;j[g]=Me*p,j[y]=Y*_,j[m]=L,l.push(j.x,j.y,j.z),j[g]=0,j[y]=0,j[m]=T>0?1:-1,c.push(j.x,j.y,j.z),h.push(Ae/E),h.push(1-G/x),q+=1}}for(let G=0;G<x;G++)for(let Y=0;Y<E;Y++){let Ae=u+Y+U*G,Me=u+Y+U*(G+1),ee=u+(Y+1)+U*(G+1),re=u+(Y+1)+U*G;o.push(Ae,Me,re),o.push(Me,ee,re),k+=6}a.addGroup(d,k,M),d+=k,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ji extends At{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,g=[],y=n/2,m=0;if(p(),r===!1){if(e>0)_(!0);if(t>0)_(!1)}this.setIndex(c),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2));function p(){let v=new O,b=new O,T=0,E=(t-e)/n;for(let x=0;x<=s;x++){let M=[],A=x/s,P=A*(t-e)+e;for(let C=0;C<=i;C++){let B=C/i,L=B*o+a,U=Math.sin(L),V=Math.cos(L);b.x=P*U,b.y=-A*n+y,b.z=P*V,h.push(b.x,b.y,b.z),v.set(U,E,V).normalize(),u.push(v.x,v.y,v.z),d.push(B,1-A),M.push(f++)}g.push(M)}for(let x=0;x<i;x++)for(let M=0;M<s;M++){let A=g[M][x],P=g[M+1][x],C=g[M+1][x+1],B=g[M][x+1];if(e>0||M!==0)c.push(A,P,B),T+=3;if(t>0||M!==s-1)c.push(P,C,B),T+=3}l.addGroup(m,T,0),m+=T}function _(v){let b=f,T=new ae,E=new O,x=0,M=v===!0?e:t,A=v===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,y*A,0),u.push(0,A,0),d.push(0.5,0.5),f++;let P=f;for(let C=0;C<=i;C++){let L=C/i*o+a,U=Math.cos(L),V=Math.sin(L);E.x=M*V,E.y=y*A,E.z=M*U,h.push(E.x,E.y,E.z),u.push(0,A,0),T.x=U*0.5+0.5,T.y=V*0.5*A+0.5,d.push(T.x,T.y),f++}for(let C=0;C<i;C++){let B=b+C,L=P+C;if(v===!0)c.push(L,L+1,B);else c.push(L+1,L,B);x+=3}l.addGroup(m,x,v===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pa extends Ji{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new pa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class el extends At{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(p){let _=new O,v=new O,b=new O;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],v),d(t[T+2],b),o(_,v,b,p)}function o(p,_,v,b){let T=b+1,E=[];for(let x=0;x<=T;x++){E[x]=[];let M=p.clone().lerp(v,x/T),A=_.clone().lerp(v,x/T),P=T-x;for(let C=0;C<=P;C++)if(C===0&&x===T)E[x][C]=M;else E[x][C]=M.clone().lerp(A,C/P)}for(let x=0;x<T;x++)for(let M=0;M<2*(T-x)-1;M++){let A=Math.floor(M/2);if(M%2===0)u(E[x][A+1]),u(E[x+1][A]),u(E[x][A]);else u(E[x][A+1]),u(E[x+1][A+1]),u(E[x+1][A])}}function l(p){let _=new O;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(p),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function c(){let p=new O;for(let _=0;_<s.length;_+=3){p.x=s[_+0],p.y=s[_+1],p.z=s[_+2];let v=y(p)/2/Math.PI+0.5,b=m(p)/Math.PI+0.5;r.push(v,1-b)}f(),h()}function h(){for(let p=0;p<r.length;p+=6){let _=r[p+0],v=r[p+2],b=r[p+4],T=Math.max(_,v,b),E=Math.min(_,v,b);if(T>0.9&&E<0.1){if(_<0.2)r[p+0]+=1;if(v<0.2)r[p+2]+=1;if(b<0.2)r[p+4]+=1}}}function u(p){s.push(p.x,p.y,p.z)}function d(p,_){let v=p*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function f(){let p=new O,_=new O,v=new O,b=new O,T=new ae,E=new ae,x=new ae;for(let M=0,A=0;M<s.length;M+=9,A+=6){p.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),T.set(r[A+0],r[A+1]),E.set(r[A+2],r[A+3]),x.set(r[A+4],r[A+5]),b.copy(p).add(_).add(v).divideScalar(3);let P=y(b);g(T,A+0,p,P),g(E,A+2,_,P),g(x,A+4,v,P)}}function g(p,_,v,b){if(b<0&&p.x===1)r[_]=p.x-1;if(v.x===0&&v.z===0)r[_]=b/2/Math.PI+0.5}function y(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.vertices,e.indices,e.radius,e.detail)}}class ma extends el{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ma(e.radius,e.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ae:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new ht;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(it(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,f))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ga extends kn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Oh extends ga{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function kh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Zd=new O,Jd=new O,bc=new kh,_c=new kh,Mc=new kh;class Bh extends kn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Jd.subVectors(i[0],i[1]).add(i[0]),l=Jd;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Zd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Zd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(c),d);if(g<0.0001)g=1;if(f<0.0001)f=g;if(y<0.0001)y=g;bc.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,f,g,y),_c.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,f,g,y),Mc.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,f,g,y)}else if(this.curveType==="catmullrom")bc.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),_c.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Mc.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(bc.calc(o),_c.calc(o),Mc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kd(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function t0(e,t){let n=1-e;return n*n*t}function n0(e,t){return 2*(1-e)*e*t}function i0(e,t){return e*e*t}function Jr(e,t,n,i){return t0(e,t)+n0(e,n)+i0(e,i)}function s0(e,t){let n=1-e;return n*n*n*t}function r0(e,t){let n=1-e;return 3*n*n*e*t}function a0(e,t){return 3*(1-e)*e*e*t}function o0(e,t){return e*e*e*t}function Kr(e,t,n,i,s){return s0(e,t)+r0(e,n)+a0(e,i)+o0(e,s)}class tl extends kn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Kr(e,i.x,s.x,r.x,a.x),Kr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zh extends kn{constructor(e=new O,t=new O,n=new O,i=new O){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Kr(e,i.x,s.x,r.x,a.x),Kr(e,i.y,s.y,r.y,a.y),Kr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nl extends kn{constructor(e=new ae,t=new ae){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hh extends kn{constructor(e=new O,t=new O){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class il extends kn{constructor(e=new ae,t=new ae,n=new ae){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Jr(e,i.x,s.x,r.x),Jr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gh extends kn{constructor(e=new O,t=new O,n=new O){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Jr(e,i.x,s.x,r.x),Jr(e,i.y,s.y,r.y),Jr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sl extends kn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Kd(a,o.x,l.x,c.x,h.x),Kd(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var Tc=Object.freeze({__proto__:null,ArcCurve:Oh,CatmullRomCurve3:Bh,CubicBezierCurve:tl,CubicBezierCurve3:zh,EllipseCurve:ga,LineCurve:nl,LineCurve3:Hh,QuadraticBezierCurve:il,QuadraticBezierCurve3:Gh,SplineCurve:sl});class Wh extends kn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Tc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Fo extends Wh{constructor(e){super();if(this.type="Path",this.currentPoint=new ae,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new il(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new tl(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new ga(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xa extends Fo{constructor(e){super(e);this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Fo().fromJSON(i))}return this}}function l0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=op(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=f0(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let f=e[d],g=e[d+1];if(f<o)o=f;if(g<l)l=g;if(f>h)h=f;if(g>u)u=g}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Qr(r,a,n,o,l,c,0),a}function op(e,t,n,i,s){let r;if(s===w0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=jd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=jd(a/i|0,e[a],e[a+1],r);if(r&&lr(r,r.next))ta(r),r=r.next;return r}function ps(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(lr(n,n.next)||Tt(n.prev,n,n.next)===0)){if(ta(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Qr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)y0(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?h0(e,i,s,r):c0(e)){t.push(l.i,e.i,c.i),ta(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Qr(ps(e),t,n,i,s,r,1);else if(a===1)e=u0(ps(e),t),Qr(e,t,n,i,s,r,2);else if(a===2)d0(e,t,n,i,s,r);break}}}function c0(e){let t=e.prev,n=e,i=e.next;if(Tt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;while(g!==t){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Zr(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function h0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),y=Math.max(o,l,c),m=Math.max(h,u,d),p=Ec(f,g,t,n,i),_=Ec(y,m,t,n,i),{prevZ:v,nextZ:b}=e;while(v&&v.z>=p&&b&&b.z<=_){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Zr(o,h,l,u,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Zr(o,h,l,u,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}while(v&&v.z>=p){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Zr(o,h,l,u,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(b&&b.z<=_){if(b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Zr(o,h,l,u,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function u0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!lr(i,s)&&cp(i,n,n.next,s)&&ea(i,s)&&ea(s,i))t.push(i.i,n.i,s.i),ta(n),ta(n.next),n=e=s;n=n.next}while(n!==e);return ps(n)}function d0(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&_0(a,o)){let l=hp(a,o);a=ps(a,a.next),l=ps(l,l.next),Qr(a,t,n,i,s,r,0),Qr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function f0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=op(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(b0(c))}s.sort(p0);for(let r=0;r<s.length;r++)n=m0(s[r],n);return n}function p0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function m0(e,t){let n=g0(e,t);if(!n)return t;let i=hp(n,e);return ps(i,i.next),ps(n,n.next)}function g0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(lr(e,n))return n;do{if(lr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&lp(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(ea(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&x0(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function x0(e,t){return Tt(e.prev,e,t.prev)<0&&Tt(t.next,e,e.next)<0}function y0(e,t,n,i){let s=e;do{if(s.z===0)s.z=Ec(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,v0(s)}function v0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Ec(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function b0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function lp(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Zr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&lp(e,t,n,i,s,r,a,o)}function _0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!M0(e,t)&&(ea(e,t)&&ea(t,e)&&S0(e,t)&&(Tt(e.prev,e,t.prev)||Tt(e,t.prev,t))||lr(e,t)&&Tt(e.prev,e,e.next)>0&&Tt(t.prev,t,t.next)>0)}function Tt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lr(e,t){return e.x===t.x&&e.y===t.y}function cp(e,t,n,i){let s=Io(Tt(e,t,n)),r=Io(Tt(e,t,i)),a=Io(Tt(n,i,e)),o=Io(Tt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Co(e,n,t))return!0;if(r===0&&Co(e,i,t))return!0;if(a===0&&Co(n,e,i))return!0;if(o===0&&Co(n,t,i))return!0;return!1}function Co(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Io(e){return e>0?1:e<0?-1:0}function M0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&cp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ea(e,t){return Tt(e.prev,e,e.next)<0?Tt(e,t,e.next)>=0&&Tt(e,e.prev,t)>=0:Tt(e,t,e.prev)<0||Tt(e,e.next,t)<0}function S0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function hp(e,t){let n=Ac(e.i,e.x,e.y),i=Ac(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function jd(e,t,n,i){let s=Ac(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ta(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Ac(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class up{static triangulate(e,t,n=2){return l0(e,t,n)}}class ds{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return ds.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Qd(e),ef(n,e);let r=e.length;t.forEach(Qd);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,ef(n,t[o]);let a=up.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Qd(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function ef(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class ya extends At{constructor(e=new xa([new ae(0.5,0.5),new ae(-0.5,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new ut(i,3)),this.setAttribute("uv",new ut(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:0.2,f=t.bevelSize!==void 0?t.bevelSize:d-0.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:T0,_,v=!1,b,T,E,x;if(m){_=m.getSpacedPoints(c),v=!0,u=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(c,ne),T=new O,E=new O,x=new O}if(!u)y=0,d=0,f=0,g=0;let M=a.extractPoints(l),{shape:A,holes:P}=M;if(!ds.isClockWise(A))A=A.reverse();for(let ne=0,le=P.length;ne<le;ne++){let he=P[ne];if(ds.isClockWise(he))P[ne]=he.reverse()}function B(ne){let Ee=ne[0];for(let Ce=1;Ce<=ne.length;Ce++){let ze=Ce%ne.length,ke=ne[ze],st=ke.x-Ee.x,tt=ke.y-Ee.y,ft=st*st+tt*tt,F=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ee.x),Math.abs(Ee.y)),Ot=0.000000000000000000010000000000000001*F*F;if(ft<=Ot){ne.splice(ze,1),Ce--;continue}Ee=ke}}B(A),P.forEach(B);let L=P.length,U=A;for(let ne=0;ne<L;ne++){let le=P[ne];A=A.concat(le)}function V(ne,le,he){if(!le)Xe("ExtrudeGeometry: vec does not exist");return ne.clone().addScaledVector(le,he)}let q=A.length;function k(ne,le,he){let Ee,Ce,ze,ke=ne.x-le.x,st=ne.y-le.y,tt=he.x-ne.x,ft=he.y-ne.y,F=ke*ke+st*st,Ot=ke*ft-st*tt;if(Math.abs(Ot)>Number.EPSILON){let Ke=Math.sqrt(F),Lt=Math.sqrt(tt*tt+ft*ft),fe=le.x-st/Ke,mt=le.y+ke/Ke,qe=he.x-ft/Lt,Ze=he.y+tt/Lt,kt=((qe-fe)*ft-(Ze-mt)*tt)/(ke*ft-st*tt);Ee=fe+ke*kt-ne.x,Ce=mt+st*kt-ne.y;let R=Ee*Ee+Ce*Ce;if(R<=2)return new ae(Ee,Ce);else ze=Math.sqrt(R/2)}else{let Ke=!1;if(ke>Number.EPSILON){if(tt>Number.EPSILON)Ke=!0}else if(ke<-Number.EPSILON){if(tt<-Number.EPSILON)Ke=!0}else if(Math.sign(st)===Math.sign(ft))Ke=!0;if(Ke)Ee=-st,Ce=ke,ze=Math.sqrt(F);else Ee=ke,Ce=st,ze=Math.sqrt(F/2)}return new ae(Ee/ze,Ce/ze)}let j=[];for(let ne=0,le=U.length,he=le-1,Ee=ne+1;ne<le;ne++,he++,Ee++){if(he===le)he=0;if(Ee===le)Ee=0;j[ne]=k(U[ne],U[he],U[Ee])}let G=[],Y,Ae=j.concat();for(let ne=0,le=L;ne<le;ne++){let he=P[ne];Y=[];for(let Ee=0,Ce=he.length,ze=Ce-1,ke=Ee+1;Ee<Ce;Ee++,ze++,ke++){if(ze===Ce)ze=0;if(ke===Ce)ke=0;Y[Ee]=k(he[Ee],he[ze],he[ke])}G.push(Y),Ae=Ae.concat(Y)}let Me;if(y===0)Me=ds.triangulateShape(U,P);else{let ne=[],le=[];for(let he=0;he<y;he++){let Ee=he/y,Ce=d*Math.cos(Ee*Math.PI/2),ze=f*Math.sin(Ee*Math.PI/2)+g;for(let ke=0,st=U.length;ke<st;ke++){let tt=V(U[ke],j[ke],ze);if(ye(tt.x,tt.y,-Ce),Ee===0)ne.push(tt)}for(let ke=0,st=L;ke<st;ke++){let tt=P[ke];Y=G[ke];let ft=[];for(let F=0,Ot=tt.length;F<Ot;F++){let Ke=V(tt[F],Y[F],ze);if(ye(Ke.x,Ke.y,-Ce),Ee===0)ft.push(Ke)}if(Ee===0)le.push(ft)}}Me=ds.triangulateShape(ne,le)}let ee=Me.length,re=f+g;for(let ne=0;ne<q;ne++){let le=u?V(A[ne],Ae[ne],re):A[ne];if(!v)ye(le.x,le.y,0);else E.copy(b.normals[0]).multiplyScalar(le.x),T.copy(b.binormals[0]).multiplyScalar(le.y),x.copy(_[0]).add(E).add(T),ye(x.x,x.y,x.z)}for(let ne=1;ne<=c;ne++)for(let le=0;le<q;le++){let he=u?V(A[le],Ae[le],re):A[le];if(!v)ye(he.x,he.y,h/c*ne);else E.copy(b.normals[ne]).multiplyScalar(he.x),T.copy(b.binormals[ne]).multiplyScalar(he.y),x.copy(_[ne]).add(E).add(T),ye(x.x,x.y,x.z)}for(let ne=y-1;ne>=0;ne--){let le=ne/y,he=d*Math.cos(le*Math.PI/2),Ee=f*Math.sin(le*Math.PI/2)+g;for(let Ce=0,ze=U.length;Ce<ze;Ce++){let ke=V(U[Ce],j[Ce],Ee);ye(ke.x,ke.y,h+he)}for(let Ce=0,ze=P.length;Ce<ze;Ce++){let ke=P[Ce];Y=G[Ce];for(let st=0,tt=ke.length;st<tt;st++){let ft=V(ke[st],Y[st],Ee);if(!v)ye(ft.x,ft.y,h+he);else ye(ft.x,ft.y+_[c-1].y,_[c-1].x+he)}}}Re(),Ue();function Re(){let ne=i.length/3;if(u){let le=0,he=q*le;for(let Ee=0;Ee<ee;Ee++){let Ce=Me[Ee];ct(Ce[2]+he,Ce[1]+he,Ce[0]+he)}le=c+y*2,he=q*le;for(let Ee=0;Ee<ee;Ee++){let Ce=Me[Ee];ct(Ce[0]+he,Ce[1]+he,Ce[2]+he)}}else{for(let le=0;le<ee;le++){let he=Me[le];ct(he[2],he[1],he[0])}for(let le=0;le<ee;le++){let he=Me[le];ct(he[0]+q*c,he[1]+q*c,he[2]+q*c)}}n.addGroup(ne,i.length/3-ne,0)}function Ue(){let ne=i.length/3,le=0;Oe(U,le),le+=U.length;for(let he=0,Ee=P.length;he<Ee;he++){let Ce=P[he];Oe(Ce,le),le+=Ce.length}n.addGroup(ne,i.length/3-ne,1)}function Oe(ne,le){let he=ne.length;while(--he>=0){let Ee=he,Ce=he-1;if(Ce<0)Ce=ne.length-1;for(let ze=0,ke=c+y*2;ze<ke;ze++){let st=q*ze,tt=q*(ze+1),ft=le+Ee+st,F=le+Ce+st,Ot=le+Ce+tt,Ke=le+Ee+tt;Qe(ft,F,Ot,Ke)}}}function ye(ne,le,he){o.push(ne),o.push(le),o.push(he)}function ct(ne,le,he){Ve(ne),Ve(le),Ve(he);let Ee=i.length/3,Ce=p.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);lt(Ce[0]),lt(Ce[1]),lt(Ce[2])}function Qe(ne,le,he,Ee){Ve(ne),Ve(le),Ve(Ee),Ve(le),Ve(he),Ve(Ee);let Ce=i.length/3,ze=p.generateSideWallUV(n,i,Ce-6,Ce-3,Ce-2,Ce-1);lt(ze[0]),lt(ze[1]),lt(ze[3]),lt(ze[1]),lt(ze[2]),lt(ze[3])}function Ve(ne){i.push(o[ne*3+0]),i.push(o[ne*3+1]),i.push(o[ne*3+2])}function lt(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return E0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Tc[i.type]().fromJSON(i);return new ya(n,e.options)}}var T0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ae(a,1-l),new ae(c,1-u),new ae(d,1-g),new ae(y,1-p)];else return[new ae(o,1-l),new ae(h,1-u),new ae(f,1-g),new ae(m,1-p)]}};function E0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Ms extends At{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],f=[],g=[],y=[];for(let m=0;m<c;m++){let p=m*u-r;for(let _=0;_<l;_++){let v=_*h-s;f.push(v,-p,0),g.push(0,0,1),y.push(_/a),y.push(1-m/o)}}for(let m=0;m<o;m++)for(let p=0;p<a;p++){let _=p+l*m,v=p+l*(m+1),b=p+1+l*(m+1),T=p+1+l*m;d.push(_,v,T),d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.widthSegments,e.heightSegments)}}class va extends At{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,u=(t-e)/i,d=new O,f=new ae;for(let g=0;g<=i;g++){for(let y=0;y<=n;y++){let m=s+y/n*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),o.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,c.push(f.x,f.y)}h+=u}for(let g=0;g<i;g++){let y=g*(n+1);for(let m=0;m<n;m++){let p=m+y,_=p,v=p+n+1,b=p+n+2,T=p+1;a.push(_,v,T),a.push(v,b,T)}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ss extends At{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],f=[],g=[],y=[];for(let m=0;m<=n;m++){let p=[],_=m/n,v=r+_*a,b=e*Math.cos(v),T=Math.sqrt(e*e-b*b),E=0;if(m===0&&r===0)E=0.5/t;else if(m===n&&o===Math.PI)E=-0.5/t;for(let x=0;x<=t;x++){let M=x/t,A=i+M*s;h.x=-T*Math.cos(A),h.y=b,h.z=T*Math.sin(A),f.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),y.push(M+E,1-_),p.push(l++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let _=c[m][p+1],v=c[m][p],b=c[m+1][p],T=c[m+1][p+1];if(m!==0||r>0)d.push(_,v,T);if(m!==n-1||o<Math.PI)d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new ut(f,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ws(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(tf(s))if(s.isRenderTargetTexture)$e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(tf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function un(e){let t={};for(let n=0;n<e.length;n++){let i=ws(e[n]);for(let s in i)t[s]=i[s]}return t}function tf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function A0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Vh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ot.workingColorSpace}var dp={clone:ws,merge:un},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends Ii{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Xh extends dn{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ba extends Ii{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _a extends Ii{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ts extends Ii{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qh extends Ii{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ir(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Po(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Es{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class $h extends Es{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),g=f*f,y=g*f,m=-u*y+2*u*g-u*f,p=(1+u)*y+(-1.5-2*u)*g+(-0.5+u)*f+1,_=(-1-d)*y+(1.5+d)*g+0.5*f,v=d*y-d*g;for(let b=0;b!==a;++b)s[b]=m*r[c+b]+p*r[l+b]+_*r[o+b]+v*r[h+b];return s}}class Yh extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Zh extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Jh extends Es{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),g=1-f;for(let y=0;y!==a;++y)s[y]=r[l+y]*g+r[o+y]*f;return s}let u=a*2,d=e-1;for(let f=0;f!==a;++f){let g=r[l+f],y=r[o+f],m=d*u+f*2,p=h[m],_=h[m+1],v=e*u+f*2,b=c[v],T=c[v+1],E=P0(n,t,p,b,i);s[f]=fp(E,g,_,T,y)}return s}}function fp(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function I0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function P0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=fp(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=I0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Bn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Po(e.settings))n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jh(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Po(this.settings))nf(this.settings.inTangents,e),nf(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Po(this.settings))sf(this.settings.inTangents,e),sf(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Xe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Xe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Pg(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let g=t[h+f];if(g!==t[u+f]||g!==t[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Po(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function nf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function sf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=2301;class As extends Bn{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=2300;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class Kh extends Bn{constructor(e,t,n,i){super(e,t,n,i)}}Kh.prototype.ValueTypeName="color";class jh extends Bn{constructor(e,t,n,i){super(e,t,n,i)}}jh.prototype.ValueTypeName="number";class Qh extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Ln.slerpFlat(s,0,r,l-a,r,l,o);return s}}class rl extends Bn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qh(this.times,this.values,this.getValueSize(),e)}}rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;class Rs extends Bn{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=2300;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class eu extends Bn{constructor(e,t,n,i){super(e,t,n,i)}}eu.prototype.ValueTypeName="vector";class tu{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var pp=new tu;class nu{constructor(e){if(this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}nu.DEFAULT_MATERIAL_NAME="__DEFAULT";class al extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ma extends al{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Sc=new ht,rf=new O,af=new O;class iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(af),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Lo=new O,No=new Ln,ai=new O;class ol extends gn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Lo,No,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Lo,No,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Lo,No,ai),ai.x===1&&ai.y===1&&ai.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Lo,No,ai.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Gi=new O,of=new ae,lf=new ae;class mn extends ol{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Do*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kl*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Kl*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,of,lf),t.subVectors(lf,of)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kl*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ll extends ol{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class mp extends iu{constructor(){super(new ll(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Sa extends al{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new mp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class vr extends At{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var sr=-90,rr=1;class wa extends gn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(sr,rr,e,t);i.layers=this.layers,this.add(i);let s=new mn(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new mn(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new mn(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new mn(sr,rr,e,t);o.layers=this.layers,this.add(o);let l=new mn(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class su extends mn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var ru="\\[\\]\\.:\\/",L0=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",N0="[^"+ru.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",au),D0=/(WCOD+)?/.source.replace("WCOD",N0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),k0=new RegExp("^"+U0+D0+F0+O0+"$"),B0=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"];class gp{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new gt(e,t,n);else return new gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(e){let t=k0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(B0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(n)||Uo.includes(t.objectIndex)||Uo.includes(i)||Uo.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=gp;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CM=new Float32Array(1);var cf=new ht;class cl{constructor(e,t,n=0,i=1/0){this.ray=new ua(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,n=[]){return Rc(e,this,n,t),n.sort(hf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Rc(e[i],this,n,t);return n.sort(hf),n}}function hf(e,t){return e.distance-t.distance}function Rc(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Rc(r[a],t,n,!0)}}class xp{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var wi=z0();function z0(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;while((c&8388608)===0)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function H0(e){if(Math.abs(e)>65504)$e("DataUtils.toHalfFloat(): Value out of range.");e=it(e,-65504,65504),wi.floatView[0]=e;let t=wi.uint32View[0],n=t>>23&511;return wi.baseTable[n]+((t&8388607)>>wi.shiftTable[n])}function G0(e){let t=e>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[t]+(e&1023)]+wi.exponentTable[t],wi.floatView[0]}class Cs{static toHalfFloat(e){return H0(e)}static fromHalfFloat(e){return G0(e)}}function ou(e,t,n,i){let s=W0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function W0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)$e("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Bp(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function V0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],m=d[g];if(m.start<=y.start+y.count+1)y.count=Math.max(y.count,m.start+m.count-y.start);else++f,d[f]=m}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let m=d[g];e.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ANISOTROPY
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Gx=`uniform sampler2D dfgLUT;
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
}`,Wx=`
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sy=`#if defined( USE_MORPHCOLORS )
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
#endif`,ry=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fy=`#ifdef USE_NORMALMAP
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
#endif`,py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,my=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,by=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,My=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xy=`uniform sampler2D t2D;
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
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform float backgroundBlurriness;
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
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`#include <common>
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
}`,Ky=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Qy=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,fv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,Mv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:$0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:J0,aomap_fragment:K0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ax,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:hx,color_pars_fragment:ux,color_pars_vertex:dx,color_vertex:fx,common:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:xx,emissivemap_fragment:yx,emissivemap_pars_fragment:vx,colorspace_fragment:bx,colorspace_pars_fragment:_x,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Fx,envmap_vertex:Ex,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Ix,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Lx,lights_lambert_fragment:Nx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Dx,lights_toon_fragment:Ox,lights_toon_pars_fragment:kx,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Wx,lights_fragment_maps:Vx,lights_fragment_end:Xx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:Zx,logdepthbuf_vertex:Jx,map_fragment:Kx,map_pars_fragment:jx,map_particle_fragment:Qx,map_particle_pars_fragment:ey,metalnessmap_fragment:ty,metalnessmap_pars_fragment:ny,morphinstance_vertex:iy,morphcolor_vertex:sy,morphnormal_vertex:ry,morphtarget_pars_vertex:ay,morphtarget_vertex:oy,normal_fragment_begin:ly,normal_fragment_maps:cy,normal_pars_fragment:hy,normal_pars_vertex:uy,normal_vertex:dy,normalmap_pars_fragment:fy,clearcoat_normal_fragment_begin:py,clearcoat_normal_fragment_maps:my,clearcoat_pars_fragment:gy,iridescence_pars_fragment:xy,opaque_fragment:yy,packing:vy,premultiplied_alpha_fragment:by,project_vertex:_y,dithering_fragment:My,dithering_pars_fragment:Sy,roughnessmap_fragment:wy,roughnessmap_pars_fragment:Ty,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:Ay,shadowmap_vertex:Ry,shadowmask_pars_fragment:Cy,skinbase_vertex:Iy,skinning_pars_vertex:Py,skinning_vertex:Ly,skinnormal_vertex:Ny,specularmap_fragment:Uy,specularmap_pars_fragment:Dy,tonemapping_fragment:Fy,tonemapping_pars_fragment:Oy,transmission_fragment:ky,transmission_pars_fragment:By,uv_pars_fragment:zy,uv_pars_vertex:Hy,uv_vertex:Gy,worldpos_vertex:Wy,background_vert:Vy,background_frag:Xy,backgroundCube_vert:qy,backgroundCube_frag:$y,cube_vert:Yy,cube_frag:Zy,depth_vert:Jy,depth_frag:Ky,distance_vert:jy,distance_frag:Qy,equirect_vert:ev,equirect_frag:tv,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:av,meshlambert_frag:ov,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:dv,meshphong_frag:fv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:yv,points_frag:vv,shadow_vert:bv,shadow_frag:_v,sprite_vert:Mv,sprite_frag:Sv};class pl extends On{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ko(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zi(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:gs});s.uniforms.tEquirect.value=t;let r=new Yt(i,s),a=t.minFilter;if(t.minFilter===Xi)t.minFilter=$t;return new wa(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class uu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wa(1,10,null),this._boxMesh=new Yt(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===ys||e.mapping===Vi){if(this._cubemapMaterial===null)this._cubemapMaterial=vp(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=yp(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=vp(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=yp(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function dl(e,t,n){return new pl(e,{minFilter:Xi,generateMipmaps:t,type:Fn,colorSpace:Sh,depthBuffer:n})}function br(e,t,n){return new dn({name:e,uniforms:t,vertexShader:et.cube_vert,fragmentShader:n,side:hn,blending:gs,depthTest:!1,depthWrite:!1})}function yp(e){return br(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(e){return br(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wv=256,bp=256,Tv=512;class zp{constructor(e){this._cubeMapGenerator=new uu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max($o(6/s),16),wv),a=Math.min(2*r,bp),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=dl(r,!1,!1),n.texture.minFilter=$t;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Ev();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-0.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ys||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max($o(i),bp),Tv);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=dl(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ev(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},fi={basic:{uniforms:un([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:un([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:un([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:un([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:un([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:un([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:un([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:un([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:un([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:un([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:un([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:un([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:un([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};fi.physical={uniforms:un([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var hl={r:0,b:0,g:0},Av=new ht,Hp=new Je;Hp.set(-1,0,0,0,1,0,0,0,1);function Rv(e,t,n,i,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let x=E.mapping;if((x===ys||x===Vi||x===sa||x===ra)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=m(T);else E=t.get(E)}return E}function m(T){let E=T.background,x=f.get(T);if(x===void 0)x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x);let M=T.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==M){let A=E.image;if(!(A&&(E.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(g===null)g=new zp(e);if(x.renderTarget=g.fromTexture(E,M,x.renderTarget),x.texture!==E){if(x.texture!==null)x.texture.removeEventListener("dispose",x.onTextureDispose);E.addEventListener("dispose",x.onTextureDispose),x.texture=E}x.version=E.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function p(T){let E=!1,x=y(T);if(x===null)v(a,o);else if(x&&x.isColor)v(x,1),E=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function _(T,E){let x=y(E);if(x&&x.isCubeTexture){if(c===void 0)c=new Yt(new Zi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ws(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Hp);if(c.material.toneMapped=ot.getTransfer(x.colorSpace)!==vt,h!==x||u!==x.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=x,u=x.version,d=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new Yt(new Ms(2,2),new dn({name:"BackgroundMaterial",uniforms:ws(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ot.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||u!==x.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=x,u=x.version,d=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function v(T,E){T.getRGB(hl,Vh(e)),n.buffers.color.setClear(hl.r,hl.g,hl.b,E,r)}function b(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,v(a,o)},render:p,addToRenderList:_,dispose:b}}function Cv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,B,L,U,V){let q=!1,k=u(C,U,L,B);if(r!==k)r=k,c(r.object);if(q=f(C,U,L,V),q)g(C,U,L,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(q||a){if(a=!1,b(C,B,L,U),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function u(C,B,L,U){let V=U.wireframe===!0,q=i[B.id];if(q===void 0)q={},i[B.id]=q;let k=C.isInstancedMesh===!0?C.id:0,j=q[k];if(j===void 0)j={},q[k]=j;let G=j[L.id];if(G===void 0)G={},j[L.id]=G;let Y=G[V];if(Y===void 0)Y=d(l()),G[V]=Y;return Y}function d(C){let B=[],L=[],U=[];for(let V=0;V<n;V++)B[V]=0,L[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:U,object:C,attributes:{},index:null}}function f(C,B,L,U){let V=r.attributes,q=B.attributes,k=0,j=L.getAttributes();for(let G in j)if(j[G].location>=0){let Ae=V[G],Me=q[G];if(Me===void 0){if(G==="instanceMatrix"&&C.instanceMatrix)Me=C.instanceMatrix;if(G==="instanceColor"&&C.instanceColor)Me=C.instanceColor}if(Ae===void 0)return!0;if(Ae.attribute!==Me)return!0;if(Me&&Ae.data!==Me.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==U)return!0;return!1}function g(C,B,L,U){let V={},q=B.attributes,k=0,j=L.getAttributes();for(let G in j)if(j[G].location>=0){let Ae=q[G];if(Ae===void 0){if(G==="instanceMatrix"&&C.instanceMatrix)Ae=C.instanceMatrix;if(G==="instanceColor"&&C.instanceColor)Ae=C.instanceColor}let Me={};if(Me.attribute=Ae,Ae&&Ae.data)Me.data=Ae.data;V[G]=Me,k++}r.attributes=V,r.attributesNum=k,r.index=U}function y(){let C=r.newAttributes;for(let B=0,L=C.length;B<L;B++)C[B]=0}function m(C){p(C,0)}function p(C,B){let L=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;if(L[C]=1,U[C]===0)e.enableVertexAttribArray(C),U[C]=1;if(V[C]!==B)e.vertexAttribDivisor(C,B),V[C]=B}function _(){let C=r.newAttributes,B=r.enabledAttributes;for(let L=0,U=B.length;L<U;L++)if(B[L]!==C[L])e.disableVertexAttribArray(L),B[L]=0}function v(C,B,L,U,V,q,k){if(k===!0)e.vertexAttribIPointer(C,B,L,V,q);else e.vertexAttribPointer(C,B,L,U,V,q)}function b(C,B,L,U){y();let V=U.attributes,q=L.getAttributes(),k=B.defaultAttributeValues;for(let j in q){let G=q[j];if(G.location>=0){let Y=V[j];if(Y===void 0){if(j==="instanceMatrix"&&C.instanceMatrix)Y=C.instanceMatrix;if(j==="instanceColor"&&C.instanceColor)Y=C.instanceColor}if(Y!==void 0){let Ae=Y.normalized,Me=Y.itemSize,ee=t.get(Y);if(ee===void 0)continue;let{buffer:re,type:Re,bytesPerElement:Ue}=ee,Oe=Re===e.INT||Re===e.UNSIGNED_INT||Y.gpuType===zc;if(Y.isInterleavedBufferAttribute){let ye=Y.data,ct=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Qe=Y.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ve=0;Ve<G.locationSize;Ve++)p(G.location+Ve,ye.meshPerAttribute);if(C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=ye.meshPerAttribute*ye.count}else for(let Ve=0;Ve<G.locationSize;Ve++)m(G.location+Ve);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ve=0;Ve<G.locationSize;Ve++)v(G.location+Ve,Me/G.locationSize,Re,Ae,ct*Ue,(Qe+Me/G.locationSize*Ve)*Ue,Oe)}else{if(Y.isInstancedBufferAttribute){for(let ye=0;ye<G.locationSize;ye++)p(G.location+ye,Y.meshPerAttribute);if(C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let ye=0;ye<G.locationSize;ye++)m(G.location+ye);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ye=0;ye<G.locationSize;ye++)v(G.location+ye,Me/G.locationSize,Re,Ae,Me*Ue,Me/G.locationSize*ye*Ue,Oe)}}else if(k!==void 0){let Ae=k[j];if(Ae!==void 0)switch(Ae.length){case 2:e.vertexAttrib2fv(G.location,Ae);break;case 3:e.vertexAttrib3fv(G.location,Ae);break;case 4:e.vertexAttrib4fv(G.location,Ae);break;default:e.vertexAttrib1fv(G.location,Ae)}}}}_()}function T(){A();for(let C in i){let B=i[C];for(let L in B){let U=B[L];for(let V in U){let q=U[V];for(let k in q)h(q[k].object),delete q[k];delete U[V]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let B=i[C.id];for(let L in B){let U=B[L];for(let V in U){let q=U[V];for(let k in q)h(q[k].object),delete q[k];delete U[V]}}delete i[C.id]}function x(C){for(let B in i){let L=i[B];for(let U in L){let V=L[U];if(V[C.id]===void 0)continue;let q=V[C.id];for(let k in q)h(q[k].object),delete q[k];delete V[C.id]}}}function M(C){for(let B in i){let L=i[B],U=C.isInstancedMesh===!0?C.id:0,V=L[U];if(V===void 0)continue;for(let q in V){let k=V[q];for(let j in k)h(k[j].object),delete k[j];delete V[q]}if(delete L[U],Object.keys(L).length===0)delete i[B]}}function A(){if(P(),a=!0,r===s)return;r=s,c(r.object)}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Iv(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){if(x!==Pn&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(x){let M=x===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(x!==Zn&&x!==hi&&!M&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}if(x==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)$e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,maxSamples:T,samples:E}}function Lv(e){let t=this,n=null,i=0,s=!1,r=!1,a=new oi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:g,clipIntersection:y,clipShadows:m}=u,p=e.get(u);if(!s||g===null||g.length===0||r&&!m)if(r)h(null);else c();else{let _=r?0:i,v=_*4,b=p.clippingState||null;l.value=b,b=h(g,d,v,f);for(let T=0;T!==v;++T)b[T]=n[T];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,_=d.matrixWorldInverse;if(o.getNormalMatrix(_),m===null||m.length<p)m=new Float32Array(p);for(let v=0,b=f;v!==y;++v,b+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var _p=256,Nv=3,Uv=20,Gp=256,Wp=16,Dv=3,Fv=new O,Ov=new We;class fl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Fv}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(Ov);let y=new wa(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=f,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_p,$o(e))}_fromTexture(e,t){if(e.mapping===ys||e.mapping===Vi)this._setSize(e.image.length===0?_p:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dl(e,!1,!1),n=Math.log2(e)-Nv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=dl(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=kv(),this._integrationMaterial=Bv();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Wp);for(let r=0;r<=n;r++){let a=fl.lodToRoughness(r,n);if(r>n-Dv)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Gp*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=zv();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function kv(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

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
	`)}function Bv(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function zv(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Hv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===sa||f===ra)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new pl(g.height);return y.fromEquirectangularTexture(e,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===sa||f===ra,y=f===ys||f===Vi;if(g||y){let m=n.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p){if(i===null)i=new fl(e);return m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let _=d.image;if(g&&_&&_.height>0||y&&_&&l(_)){if(i===null)i=new fl(e);return m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function o(d,f){if(f===sa)d.mapping=ys;else if(f===ra)d.mapping=Vi;return d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)if(d[y]!==void 0)f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);if(g!==void 0)t.delete(f),g.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=n.get(f);if(g!==void 0)n.delete(f),g.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Gv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)li("WebGLRenderer: "+i+" extension not supported.");return s}}}function Wv(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);if(y)t.remove(y),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],e.ARRAY_BUFFER)}function u(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,b=new(m.count>=65535?Zo:Yo)(Math.ceil(_/3)*6,1),T=b.array;if(y!==null){let x=y.array;p=y.version;for(let M=0,A=0;M<_;M+=3){let P=x[M+0],C=x[M+1],B=x[M+2];T[A++]=P,T[A++]=C,T[A++]=C,T[A++]=B,T[A++]=B,T[A++]=P}}else{p=m.version;for(let x=0,M=0;x<_;x+=3){let A=x+0,P=x+1,C=x+2;T[M++]=A,T[M++]=P,T[M++]=P,T[M++]=C,T[M++]=C,T[M++]=A}}b.version=p;let E=r.get(g);if(E)t.remove(E);r.set(g,b)}function d(g){let y=r.get(g);if(y){let m=g.index;if(m!==null){if(y.version<m.version)u(g)}}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Vv(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,u*a,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function qv(e,t,n){let i=new WeakMap,s=new yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;if(f===!0)v=1;if(g===!0)v=2;if(y===!0)v=3;let b=o.attributes.position.count*v,T=1;if(b>t.maxTextureSize)T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize;let E=new Float32Array(b*T*4*u),x=new xr(E,b,T,u);x.type=hi,x.needsUpdate=!0;let M=v*4;for(let P=0;P<u;P++){let C=m[P],B=p[P],L=_[P],U=b*T*4*P;for(let V=0;V<C.count;V++){let q=V*M;if(f===!0)s.fromBufferAttribute(C,V),E[U+q+0]=s.x,E[U+q+1]=s.y,E[U+q+2]=s.z,E[U+q+3]=0;if(g===!0)s.fromBufferAttribute(B,V),E[U+q+4]=s.x,E[U+q+5]=s.y,E[U+q+6]=s.z,E[U+q+7]=0;if(y===!0)s.fromBufferAttribute(L,V),E[U+q+8]=s.x,E[U+q+9]=s.y,E[U+q+10]=s.z,E[U+q+11]=L.itemSize===4?s.w:1}}d={count:u,texture:x,size:new ae(b,T)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function $v(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Yv={[Nc]:"LINEAR_TONE_MAPPING",[Uc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[ia]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function Zv(e,t,n,i,s,r){let a=new On(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new At;h.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new Xh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(h,u),f=new ll(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,v=[],b=!1,T=performance.now();this.setSize=function(E,x){if(a.setSize(E,x),o!==null)o.setSize(E,x);if(l!==null)l.setSize(E,x);for(let M=0;M<v.length;M++){let A=v[M];if(A.setSize)A.setSize(E,x)}},this.setEffects=function(E){v=E,b=v.length>0&&v[0].isRenderPass===!0;let{width:x,height:M}=a;if(v.length>0&&o===null)o=new On(x,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new On(x,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&v.some((P)=>P.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new Yi(x,M),r===!0)c.format=Ei,c.type=vs}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let P=0;P<v.length;P++){let C=v[P];if(C.setSize)C.setSize(x,M);if(A&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(E,x){if(m)return!1;if(E.toneMapping===ci&&v.length===0)return!1;if(_=x,x!==null){let{width:M,height:A}=x;if(a.width!==M||a.height!==A)this.setSize(M,A)}if(b===!1)E.setRenderTarget(a);return p=E.toneMapping,E.toneMapping=ci,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=p,m=!0;let x=performance.now(),M=(x-T)/1000;T=x;let A=a,P=o;for(let C=0;C<v.length;C++){let B=v[C];if(B.enabled===!1)continue;if(B.render(E,P,A,M),B.needsSwap!==!1)A=P,P=P===o?l:o}if(g!==E.outputColorSpace||y!==E.toneMapping){if(g=E.outputColorSpace,y=E.toneMapping,u.defines={},ot.getTransfer(g)===vt)u.defines.SRGB_TRANSFER="";let C=Yv[y];if(C)u.defines[C]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(_),E.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var Vp=new cn,Xp=new Yi(1,1),qp=new jo(1),$p=new xr,Yp=new Dh,Zp=new Ko,Mp=[],Sp=[],wp=new Float32Array(16),Tp=new Float32Array(9),Ep=new Float32Array(4);function _r(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Mp[s];if(r===void 0)r=new Float32Array(s),Mp[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ml(e,t){let n=Sp[t];if(n===void 0)n=new Int32Array(t),Sp[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Jv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Kv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),Wt(n,t)}}function jv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),Wt(n,t)}}function Qv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),Wt(n,t)}}function eb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;Ep.set(i),e.uniformMatrix2fv(this.addr,!1,Ep),Wt(n,i)}}function tb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;Tp.set(i),e.uniformMatrix3fv(this.addr,!1,Tp),Wt(n,i)}}function nb(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;wp.set(i),e.uniformMatrix4fv(this.addr,!1,wp),Wt(n,i)}}function ib(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function sb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),Wt(n,t)}}function rb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),Wt(n,t)}}function ab(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),Wt(n,t)}}function ob(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function lb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),Wt(n,t)}}function cb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),Wt(n,t)}}function hb(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),Wt(n,t)}}function gl(e){if(e.version===0)e.compareFunction=Ah,e.needsUpdate=!0;return e}function ub(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=gl(Xp);else r=Vp;n.setTexture2D(t||r,s)}function db(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Yp,s)}function fb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=gl(qp);else r=Zp;n.setTextureCube(t||r,s)}function pb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||$p,s)}function mb(e){switch(e){case 5126:return Jv;case 35664:return Kv;case 35665:return jv;case 35666:return Qv;case 35674:return eb;case 35675:return tb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(e,t){e.uniform1fv(this.addr,t)}function xb(e,t){let n=_r(t,this.size,2);e.uniform2fv(this.addr,n)}function yb(e,t){let n=_r(t,this.size,3);e.uniform3fv(this.addr,n)}function vb(e,t){let n=_r(t,this.size,4);e.uniform4fv(this.addr,n)}function bb(e,t){let n=_r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _b(e,t){let n=_r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Mb(e,t){let n=_r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sb(e,t){e.uniform1iv(this.addr,t)}function wb(e,t){e.uniform2iv(this.addr,t)}function Tb(e,t){e.uniform3iv(this.addr,t)}function Eb(e,t){e.uniform4iv(this.addr,t)}function Ab(e,t){e.uniform1uiv(this.addr,t)}function Rb(e,t){e.uniform2uiv(this.addr,t)}function Cb(e,t){e.uniform3uiv(this.addr,t)}function Ib(e,t){e.uniform4uiv(this.addr,t)}function Pb(e,t,n){let i=this.cache,s=t.length,r=ml(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=gl(Xp);else a=Vp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Lb(e,t,n){let i=this.cache,s=t.length,r=ml(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Yp,r[a])}function Nb(e,t,n){let i=this.cache,s=t.length,r=ml(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=gl(qp);else a=Zp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Ub(e,t,n){let i=this.cache,s=t.length,r=ml(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||$p,r[a])}function Db(e){switch(e){case 5126:return gb;case 35664:return xb;case 35665:return yb;case 35666:return vb;case 35674:return bb;case 35675:return _b;case 35676:return Mb;case 5124:case 35670:return Sb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Eb;case 5125:return Ab;case 36294:return Rb;case 36295:return Cb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ub}}class Jp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mb(t.type)}}class Kp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Db(t.type)}}class jp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var lu=/(\w+)(\])?(\[|\.)?/g;function Ap(e,t){e.seq.push(t),e.map[t.id]=t}function Fb(e,t,n){let i=e.name,s=i.length;lu.lastIndex=0;while(!0){let r=lu.exec(i),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Ap(n,c===void 0?new Jp(o,e,t):new Kp(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new jp(o),Ap(n,u);n=u}}}class Aa{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Fb(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Rp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Ob=37297,kb=0;function Bb(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Cp=new Je;function zb(e){ot._getMatrix(Cp,ot.workingColorSpace,e);let t=`mat3( ${Cp.elements.map((n)=>n.toFixed(4))} )`;switch(ot.getTransfer(e)){case wh:return[t,"LinearTransferOETF"];case vt:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ip(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Bb(e.getShaderSource(t),o)}else return r}function Hb(e,t){let n=zb(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gb={[Nc]:"Linear",[Uc]:"Reinhard",[Dc]:"Cineon",[ia]:"ACESFilmic",[Oc]:"AgX",[kc]:"Neutral",[Fc]:"Custom"};function Wb(e,t){let n=Gb[t];if(n===void 0)return $e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ul=new O;function Vb(){ot.getLuminanceCoefficients(ul);let e=ul.x.toFixed(4),t=ul.y.toFixed(4),n=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Xb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function qb(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function $b(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ea(e){return e!==""}function Pp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(e){return e.replace(Yb,Zb)}function Zb(e,t){let n=et[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(n)}var Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(e){return e.replace(Jb,Kb)}function Kb(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var jb={[ms]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Qb(e){return jb[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e_={[Vi]:"ENVMAP_MODE_REFRACTION"};function t_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return e_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n_={[Bf]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function i_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return n_[e.combine]||"ENVMAP_BLENDING_NONE"}function s_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Qb(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t_(n),u=i_(n),d=Xb(n),f=qb(r),g=s.createProgram(),y,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ea).join(`
`),y.length>0)y+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ea).join(`
`),m.length>0)m+=`
`}else y=[Up(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[Up(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ci?"#define TONE_MAPPING":"",n.toneMapping!==ci?et.tonemapping_pars_fragment:"",n.toneMapping!==ci?Wb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Hb("linearToOutputTexel",n.outputColorSpace),Vb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ea).join(`
`);if(a=hu(a),a=Pp(a,n),a=Lp(a,n),o=hu(o),o=Pp(o,n),o=Lp(o,n),a=Np(a),o=Np(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",n.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let _=p+y+a,v=p+m+o,b=Rp(s,s.VERTEX_SHADER,_),T=Rp(s,s.FRAGMENT_SHADER,v);if(s.attachShader(g,b),s.attachShader(g,T),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function E(P){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(T)||"",U=C.trim(),V=B.trim(),q=L.trim(),k=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,b,T);else{let G=Ip(s,b,"vertex"),Y=Ip(s,T,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+G+`
`+Y)}else if(U!=="")$e("WebGLProgram: Program Info Log:",U);else if(V===""||q==="")j=!1;if(j)P.diagnostics={runnable:k,programLog:U,vertexShader:{log:V,prefix:y},fragmentShader:{log:q,prefix:m}}}s.deleteShader(b),s.deleteShader(T),x=new Aa(s,g),M=$b(s,g)}let x;this.getUniforms=function(){if(x===void 0)E(this);return x};let M;this.getAttributes=function(){if(M===void 0)E(this);return M};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(g,Ob);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=kb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var r_=0;class Qp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new em(e),t.set(e,n);return n}}class em{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}}function a_(e){return e===Ai||e===Xo||e===qo}function o_(e,t,n,i,s,r){let a=new la,o=new Qp,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){if(l.add(x),x===0)return"uv";return`uv${x}`}function g(x,M,A,P,C,B){let L=P.fog,U=C.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||V,q),j=d[x.type],G=i.precision;if(x.precision!==null){if(G=i.getMaxPrecision(x.precision),G!==x.precision)$e("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead.")}let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Ae=Y!==void 0?Y.length:0,Me=0;if(U.morphAttributes.position!==void 0)Me=1;if(U.morphAttributes.normal!==void 0)Me=2;if(U.morphAttributes.color!==void 0)Me=3;let ee,re,Re,Ue;if(j){let be=fi[j];ee=be.vertexShader,re=be.fragmentShader}else{ee=x.vertexShader,re=x.fragmentShader;let be=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,be,nt),Re=be.id,Ue=nt.id}let Oe=e.getRenderTarget(),ye=e.state.buffers.depth.getReversed(),ct=C.isInstancedMesh===!0,Qe=C.isBatchedMesh===!0,Ve=!!x.map,lt=!!x.matcap,ne=!!k,le=ne&&k.isPMREMTexture===!0,he=!!x.aoMap,Ee=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,ze=!!x.normalMap,ke=!!x.displacementMap,st=!!x.emissiveMap,tt=!!x.metalnessMap,ft=!!x.roughnessMap,F=x.anisotropy>0,Ot=x.clearcoat>0,Ke=x.diffuseRoughness>0,Lt=x.dispersion>0,fe=x.retroreflectivity>0,mt=x.iridescence>0,qe=x.sheen>0,Ze=x.transmission>0,kt=F&&!!x.anisotropyMap,R=Ot&&!!x.clearcoatMap,S=Ot&&!!x.clearcoatNormalMap,z=Ot&&!!x.clearcoatRoughnessMap,se=Ke&&!!x.diffuseRoughnessMap,te=mt&&!!x.iridescenceMap,ce=mt&&!!x.iridescenceThicknessMap,pe=qe&&!!x.sheenColorMap,Z=qe&&!!x.sheenRoughnessMap,Q=!!x.specularMap,de=!!x.specularColorMap,He=!!x.specularIntensityMap,N=Ze&&!!x.transmissionMap,K=Ze&&!!x.thicknessMap,ie=!!x.gradientMap,oe=!!x.alphaMap,ve=x.alphaTest>0,Se=!!x.alphaHash,Ie=!!x.extensions,ue=ci;if(x.toneMapped){if(Oe===null||Oe.isXRRenderTarget===!0)ue=e.toneMapping}let je=le?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,De={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:ee,fragmentShader:re,defines:x.defines,customVertexShaderID:Re,customFragmentShaderID:Ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Qe,batchingColor:Qe&&C._colorsTexture!==null,instancing:ct,instancingColor:ct&&C.instanceColor!==null,instancingMorph:ct&&C.morphTexture!==null,outputColorSpace:Oe===null?e.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:lt,envMap:ne,envMapMode:ne&&k.mapping,envMapPMREM:le,envMapMaxLod:le?je.length-1:null,envMapSize:le?je[0].width:null,aoMap:he,lightMap:Ee,bumpMap:Ce,normalMap:ze,displacementMap:ke,emissiveMap:st,normalMapObjectSpace:ze&&x.normalMapType===Jf,normalMapTangentSpace:ze&&x.normalMapType===Mh,packedNormalMap:ze&&x.normalMapType===Mh&&a_(x.normalMap.format),metalnessMap:tt,roughnessMap:ft,anisotropy:F,anisotropyMap:kt,clearcoat:Ot,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Ke,diffuseRoughnessMap:se,dispersion:Lt,retroreflection:fe,iridescence:mt,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:qe,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:de,specularIntensityMap:He,transmission:Ze,transmissionMap:N,thicknessMap:K,gradientMap:ie,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Se,combine:x.combine,mapUv:Ve&&f(x.map.channel),aoMapUv:he&&f(x.aoMap.channel),lightMapUv:Ee&&f(x.lightMap.channel),bumpMapUv:Ce&&f(x.bumpMap.channel),normalMapUv:ze&&f(x.normalMap.channel),displacementMapUv:ke&&f(x.displacementMap.channel),emissiveMapUv:st&&f(x.emissiveMap.channel),metalnessMapUv:tt&&f(x.metalnessMap.channel),roughnessMapUv:ft&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:He&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ze||F),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ve||oe),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&ze===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter((be)=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wn,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function y(x){let M=[];if(x.shaderID)M.push(x.shaderID);else M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID);if(x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);if(x.isRawShaderMaterial===!1)m(M,x),p(M,x);return M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(x.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);x.push(a.mask)}function _(x){let M=d[x.type],A;if(M){let P=fi[M];A=dp.clone(P.uniforms)}else A=x.uniforms;return A}function v(x,M){let A=h.get(M);if(A!==void 0)++A.usedTimes;else A=new s_(e,M,x,s),c.push(A),h.set(M,A);return A}function b(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:v,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:E}}function l_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function c_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Dp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Fp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,g,y,m,p){let _=e[t];if(_===void 0)_={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},e[t]=_;else _.id=d.id,_.object=d,_.geometry=f,_.material=g,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=p;return t++,_}function l(d,f,g,y,m,p,_){if(_.reversedDepth===!0)m=-m;let v=o(d,f,g,y,m,p);if(g.transmission>0)i.push(v);else if(g.transparent===!0)s.push(v);else n.push(v)}function c(d,f,g,y,m,p){let _=o(d,f,g,y,m,p);if(g.transmission>0)i.unshift(_);else if(g.transparent===!0)s.unshift(_);else n.unshift(_)}function h(d,f){if(n.length>1)n.sort(d||c_);if(i.length>1)i.sort(f||Dp);if(s.length>1)s.sort(f||Dp)}function u(){for(let d=t,f=e.length;d<f;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function h_(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Fp,e.set(i,[a]);else if(s>=r.length)a=new Fp,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function u_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new We};break;case"SpotLight":n={position:new O,direction:new O,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new We,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new We,groundColor:new We};break;case"RectAreaLight":n={color:new We,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function d_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var f_=0;function p_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function m_(e){let t=new u_,n=d_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ht,a=new ht;function o(c){let h=0,u=0,d=0,f=0,g=0,y=0,m=0,p=0,_=0,v=0,b=0,T=0,E=0,x=0,M=0,A=0;c.sort(p_);for(let C=0,B=c.length;C<B;C++){let L=c[C],{color:U,intensity:V,distance:q}=L,k=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===Ai)k=L.shadow.map.texture;else k=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)h+=U.r*V,u+=U.g*V,d+=U.b*V;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,Y=n.get(L);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=k;let Ae=G.getViewportCount();for(let Me=0;Me<Ae;Me++)i.sunShadowMatrix[y+Me]=G.getMatrix(Me),i.sunShadowCascade[y+Me]=G._cascadeData[Me];y+=Ae,g++}i.sun[f]=j,f++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,Y=n.get(L);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=j,m++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(U).multiplyScalar(V),j.distance=q,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[_]=j;let G=L.shadow;if(L.map){if(i.spotLightMap[M]=L.map,M++,G.updateMatrices(L),L.castShadow)A++}if(i.spotLightMatrix[_]=G.matrix,L.castShadow){let Y=n.get(L);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=k,x++}_++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(U).multiplyScalar(V),j.halfWidth.set(L.width*0.5,0,0),j.halfHeight.set(0,L.height*0.5,0),i.rectArea[v]=j,v++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let G=L.shadow,Y=n.get(L);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=L.shadow.matrix,E++}i.point[p]=j,p++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(V),j.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[b]=j,b++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2;else i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;if(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==v||P.hemiLength!==b||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==E||P.numSpotShadows!==x||P.numSpotMaps!==M)i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=v,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=_,P.rectAreaLength=v,P.hemiLength=b,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=E,P.numSpotShadows=x,P.numSpotMaps=M,i.version=f_++}function l(c,h){let u=0,d=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let b=c[_];if(b.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(b.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(b.width*0.5,0,0),T.halfHeight.set(0,b.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Op(e){let t=new m_(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Op(e),t.set(s,[o]);else if(r>=a.length)o=new Op(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`,v_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],b_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],kp=new ht,Ta=new O,cu=new O;function __(e,t,n){let i=new fs,s=new ae,r=new ae,a=new yt,o=new Ts,l=new qh,c={},h=n.maxTextureSize,u={[hr]:hn,[hn]:hr,[wn]:wn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:x_,fragmentShader:y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new Et(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Yt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let p=this.type;this.render=function(E,x,M){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(E.length===0)return;if(this.type===pf)$e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms;let A=e.getRenderTarget(),P=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),B=e.state;if(B.setBlending(gs),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=p!==this.type;if(L)x.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((V)=>V.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,V=E.length;U<V;U++){let q=E[U],k=q.shadow;if(k===void 0){$e("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y}let G=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||L===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===cr){if(q.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new On(s.x,s.y,{format:Ai,type:Fn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Yi(s.x,s.y,hi),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=bs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In}else{if(q.isPointLight)k.map=new pl(s.x),k.map.depthTexture=new jo(s.x,qi);else k.map=new On(s.x,s.y),k.map.depthTexture=new Yi(s.x,s.y,qi);if(k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=bs,this.type===ms)k.map.depthTexture.compareFunction=G?Eh:Th,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=In,k.map.depthTexture.magFilter=In}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(q.isPointLight!==!0)k.updateMatrices(q,M);let Ae=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let Me=0;Me<Y;Me++){let ee=k.getCamera(Me);if(q.isPointLight){let{camera:re,matrix:Re}=k,Ue=q.distance||re.far;if(Ue!==re.far)re.far=Ue,re.updateProjectionMatrix();Ta.setFromMatrixPosition(q.matrixWorld),re.position.copy(Ta),cu.copy(re.position),cu.add(v_[Me]),re.up.copy(b_[Me]),re.lookAt(cu),re.updateMatrixWorld(),Re.makeTranslation(-Ta.x,-Ta.y,-Ta.z),kp.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),k._frustum.setFromProjectionMatrix(kp,re.coordinateSystem,re.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,Me),e.clear();else{if(Me===0)e.setRenderTarget(k.map),e.clear();let re=k.getViewport(Me);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),B.viewport(a)}i=k.getFrustum(Me),b(x,M,ee,q,Ae,this.type)}if(k.isPointLightShadow!==!0&&this.type===cr)_(k,M);k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(A,P,C)};function _(E,x){let M=t.update(y);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new On(s.x,s.y,{format:Ai,type:Fn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(x,null,M,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(x,null,M,f,y,null)}function v(E,x,M,A){let P=null,C=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)P=C;else if(P=M.isPointLight===!0?l:o,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=P.uuid,L=x.uuid,U=c[B];if(U===void 0)U={},c[B]=U;let V=U[L];if(V===void 0)V=P.clone(),U[L]=V,x.addEventListener("dispose",T);P=V}if(P.visible=x.visible,P.wireframe=x.wireframe,A===cr)P.side=x.shadowSide!==null?x.shadowSide:x.side;else P.side=x.shadowSide!==null?x.shadowSide:u[x.side];if(P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?0.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=e.properties.get(P);B.light=M}return P}function b(E,x,M,A,P,C){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&C===cr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let U=t.update(E),V=E.material;if(Array.isArray(V)){let q=U.groups;for(let k=0,j=q.length;k<j;k++){let G=q[k],Y=V[G.materialIndex];if(Y&&Y.visible){let Ae=v(E,Y,A,C);E.onBeforeShadow(e,E,x,M,U,Ae,G),e.renderBufferDirect(M,null,U,Ae,E,G),E.onAfterShadow(e,E,x,M,U,Ae,G)}}}else if(V.visible){let q=v(E,V,A,C);E.onBeforeShadow(e,E,x,M,U,q,null),e.renderBufferDirect(M,null,U,q,E,null),E.onAfterShadow(e,E,x,M,U,q,null)}}}let L=E.children;for(let U=0,V=L.length;U<V;U++)b(L[U],x,M,A,P,C)}function T(E){E.target.removeEventListener("dispose",T);for(let M in c){let A=c[M],P=E.target.uuid;if(P in A)A[P].dispose(),delete A[P]}}}function M_(e,t){function n(){let N=!1,K=new yt,ie=null,oe=new yt(0,0,0,0);return{setMask:function(ve){if(ie!==ve&&!N)e.colorMask(ve,ve,ve,ve),ie=ve},setLocked:function(ve){N=ve},setClear:function(ve,Se,Ie,ue,je){if(je===!0)ve*=ue,Se*=ue,Ie*=ue;if(K.set(ve,Se,Ie,ue),oe.equals(K)===!1)e.clearColor(ve,Se,Ie,ue),oe.copy(K)},reset:function(){N=!1,ie=null,oe.set(-1,0,0,0)}}}function i(){let N=!1,K=!1,ie=null,oe=null,ve=null;return{setReversed:function(Se){if(K!==Se){let Ie=t.get("EXT_clip_control");if(Se)Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT);else Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);K=Se;let ue=ve;ve=null,this.setClear(ue)}},getReversed:function(){return K},setTest:function(Se){if(Se)ye(e.DEPTH_TEST);else ct(e.DEPTH_TEST)},setMask:function(Se){if(ie!==Se&&!N)e.depthMask(Se),ie=Se},setFunc:function(Se){if(K)Se=rp[Se];if(oe!==Se){switch(Se){case Lf:e.depthFunc(e.NEVER);break;case Nf:e.depthFunc(e.ALWAYS);break;case Uf:e.depthFunc(e.LESS);break;case Lc:e.depthFunc(e.LEQUAL);break;case Df:e.depthFunc(e.EQUAL);break;case Ff:e.depthFunc(e.GEQUAL);break;case Of:e.depthFunc(e.GREATER);break;case kf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=Se}},setLocked:function(Se){N=Se},setClear:function(Se){if(ve!==Se){if(ve=Se,K)Se=1-Se;e.clearDepth(Se)}},reset:function(){N=!1,ie=null,oe=null,ve=null,K=!1}}}function s(){let N=!1,K=null,ie=null,oe=null,ve=null,Se=null,Ie=null,ue=null,je=null;return{setTest:function(De){if(!N)if(De)ye(e.STENCIL_TEST);else ct(e.STENCIL_TEST)},setMask:function(De){if(K!==De&&!N)e.stencilMask(De),K=De},setFunc:function(De,be,nt){if(ie!==De||oe!==be||ve!==nt)e.stencilFunc(De,be,nt),ie=De,oe=be,ve=nt},setOp:function(De,be,nt){if(Se!==De||Ie!==be||ue!==nt)e.stencilOp(De,be,nt),Se=De,Ie=be,ue=nt},setLocked:function(De){N=De},setClear:function(De){if(je!==De)e.clearStencil(De),je=De},reset:function(){N=!1,K=null,ie=null,oe=null,ve=null,Se=null,Ie=null,ue=null,je=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,v=null,b=null,T=null,E=null,x=null,M=new We(0,0,0),A=0,P=!1,C=null,B=null,L=null,U=null,V=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,G=e.getParameter(e.VERSION);if(G.indexOf("WebGL")!==-1)j=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=j>=1;else if(G.indexOf("OpenGL ES")!==-1)j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=j>=2;let Y=null,Ae={},Me=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),re=new yt().fromArray(Me),Re=new yt().fromArray(ee);function Ue(N,K,ie,oe){let ve=new Uint8Array(4),Se=e.createTexture();e.bindTexture(N,Se),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<ie;Ie++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(K,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(K+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return Se}let Oe={};Oe[e.TEXTURE_2D]=Ue(e.TEXTURE_2D,e.TEXTURE_2D,1),Oe[e.TEXTURE_CUBE_MAP]=Ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[e.TEXTURE_2D_ARRAY]=Ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Oe[e.TEXTURE_3D]=Ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(e.DEPTH_TEST),a.setFunc(Lc),ze(!1),ke(Cc),ye(e.CULL_FACE),Ee(gs);function ye(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function ct(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function Qe(N,K){if(N===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===K&&d[e.READ_FRAMEBUFFER]===K)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,K),d[e.DRAW_FRAMEBUFFER]=K,d[e.READ_FRAMEBUFFER]=K,!0}if(d[N]===K)return!1;return e.bindFramebuffer(N,K),d[N]=K,!0}function Ve(N){if(N===e.FRAMEBUFFER)N=e.DRAW_FRAMEBUFFER;return d[N]||null}function lt(N,K){let ie=g,oe=!1;if(N){if(ie=f.get(K),ie===void 0)ie=[],f.set(K,ie);let ve=N.textures;if(ie.length!==ve.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let Se=0,Ie=ve.length;Se<Ie;Se++)ie[Se]=e.COLOR_ATTACHMENT0+Se;ie.length=ve.length,oe=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(ie)}function ne(N){if(y!==N)return e.useProgram(N),y=N,!0;return!1}let le={[dr]:e.FUNC_ADD,[mf]:e.FUNC_SUBTRACT,[gf]:e.FUNC_REVERSE_SUBTRACT};le[xf]=e.MIN,le[yf]=e.MAX;let he={[vf]:e.ZERO,[fr]:e.ONE,[bf]:e.SRC_COLOR,[Mf]:e.SRC_ALPHA,[Af]:e.SRC_ALPHA_SATURATE,[Tf]:e.DST_COLOR,[Sf]:e.DST_ALPHA,[_f]:e.ONE_MINUS_SRC_COLOR,[pr]:e.ONE_MINUS_SRC_ALPHA,[Ef]:e.ONE_MINUS_DST_COLOR,[wf]:e.ONE_MINUS_DST_ALPHA,[Rf]:e.CONSTANT_COLOR,[Cf]:e.ONE_MINUS_CONSTANT_COLOR,[If]:e.CONSTANT_ALPHA,[Pf]:e.ONE_MINUS_CONSTANT_ALPHA};function Ee(N,K,ie,oe,ve,Se,Ie,ue,je,De){if(N===gs){if(m===!0)ct(e.BLEND),m=!1;return}if(m===!1)ye(e.BLEND),m=!0;if(N!==ur){if(N!==p||De!==P){if(_!==dr||T!==dr)e.blendEquation(e.FUNC_ADD),_=dr,T=dr;if(De)switch(N){case xs:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case na:e.blendFunc(e.ONE,e.ONE);break;case Ic:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Pc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case xs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case na:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ic:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}v=null,b=null,E=null,x=null,M.set(0,0,0),A=0,p=N,P=De}return}if(ve=ve||K,Se=Se||ie,Ie=Ie||oe,K!==_||ve!==T)e.blendEquationSeparate(le[K],le[ve]),_=K,T=ve;if(ie!==v||oe!==b||Se!==E||Ie!==x)e.blendFuncSeparate(he[ie],he[oe],he[Se],he[Ie]),v=ie,b=oe,E=Se,x=Ie;if(ue.equals(M)===!1||je!==A)e.blendColor(ue.r,ue.g,ue.b,je),M.copy(ue),A=je;p=N,P=!1}function Ce(N,K){N.side===wn?ct(e.CULL_FACE):ye(e.CULL_FACE);let ie=N.side===hn;if(K)ie=!ie;ze(ie),N.blending===xs&&N.transparent===!1?Ee(gs):Ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let oe=N.stencilWrite;if(o.setTest(oe),oe)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);tt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ye(e.SAMPLE_ALPHA_TO_COVERAGE):ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function ze(N){if(C!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);C=N}}function ke(N){if(N!==df){if(ye(e.CULL_FACE),N!==B)if(N===Cc)e.cullFace(e.BACK);else if(N===ff)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ct(e.CULL_FACE);B=N}function st(N){if(N!==L){if(k)e.lineWidth(N);L=N}}function tt(N,K,ie){if(N){if(ye(e.POLYGON_OFFSET_FILL),U!==K||V!==ie){if(U=K,V=ie,a.getReversed())K=-K,ie=-ie;e.polygonOffset(K,ie)}}else ct(e.POLYGON_OFFSET_FILL)}function ft(N){if(N)ye(e.SCISSOR_TEST);else ct(e.SCISSOR_TEST)}function F(N){if(N===void 0)N=e.TEXTURE0+q-1;if(Y!==N)e.activeTexture(N),Y=N}function Ot(N,K,ie){if(ie===void 0)if(Y===null)ie=e.TEXTURE0+q-1;else ie=Y;let oe=Ae[ie];if(oe===void 0)oe={type:void 0,texture:void 0},Ae[ie]=oe;if(oe.type!==N||oe.texture!==K){if(Y!==ie)e.activeTexture(ie),Y=ie;e.bindTexture(N,K||Oe[N]),oe.type=N,oe.texture=K}}function Ke(){let N=Ae[Y];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function Lt(){try{e.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function mt(){try{e.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function qe(){try{e.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ze(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function R(){try{e.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function S(){try{e.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function z(){try{e.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function se(){try{e.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function te(N){if(u[N]!==void 0)return u[N];else return e.getParameter(N)}function ce(N,K){if(u[N]!==K)e.pixelStorei(N,K),u[N]=K}function pe(N){if(re.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),re.copy(N)}function Z(N){if(Re.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),Re.copy(N)}function Q(N,K){let ie=c.get(K);if(ie===void 0)ie=new WeakMap,c.set(K,ie);let oe=ie.get(N);if(oe===void 0)oe=e.getUniformBlockIndex(K,N.name),e.uniformBlockBinding(K,oe,oe),ie.set(N,oe)}function de(N,K,ie){let ve=c.get(K).get(N);if(l[ve]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,ve,ie),l[ve]=ie}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Ae={},d={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,v=null,b=null,T=null,E=null,x=null,M=new We(0,0,0),A=0,P=!1,C=null,B=null,L=null,U=null,V=null,re.set(0,0,e.canvas.width,e.canvas.height),Re.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ct,bindFramebuffer:Qe,getBoundFramebuffer:Ve,drawBuffers:lt,useProgram:ne,setBlending:Ee,setMaterial:Ce,setFlipSided:ze,setCullFace:ke,setLineWidth:st,setPolygonOffset:tt,setScissorTest:ft,activeTexture:F,bindTexture:Ot,unbindTexture:Ke,compressedTexImage2D:Lt,compressedTexImage3D:fe,texImage2D:z,texImage3D:se,pixelStorei:ce,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:de,texStorage2D:R,texStorage3D:S,texSubImage2D:mt,texSubImage3D:qe,compressedTexSubImage2D:Ze,compressedTexSubImage3D:kt,scissor:pe,viewport:Z,reset:He}}function S_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry((R)=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function p(R,S){return m?new OffscreenCanvas(R,S):jr("canvas")}function _(R,S,z){let se=1,te=kt(R);if(te.width>z||te.height>z)se=z/Math.max(te.width,te.height);if(se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(se*te.width),pe=Math.floor(se*te.height);if(d===void 0)d=p(ce,pe);let Z=S?p(ce,pe):d;return Z.width=ce,Z.height=pe,Z.getContext("2d").drawImage(R,0,0,ce,pe),$e("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+pe+")."),Z}else{if("data"in R)$e("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return R}return R}function v(R){if(R.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function b(R){e.generateMipmap(R)}function T(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function E(R,S,z,se,te,ce=!1){if(R!==null){if(e[R]!==void 0)return e[R];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;if(se){if(pe=t.get("EXT_texture_norm16"),!pe)$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=S;if(S===e.RED){if(z===e.FLOAT)Z=e.R32F;if(z===e.HALF_FLOAT)Z=e.R16F;if(z===e.UNSIGNED_BYTE)Z=e.R8;if(z===e.UNSIGNED_SHORT&&pe)Z=pe.R16_EXT;if(z===e.SHORT&&pe)Z=pe.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.R8UI;if(z===e.UNSIGNED_SHORT)Z=e.R16UI;if(z===e.UNSIGNED_INT)Z=e.R32UI;if(z===e.BYTE)Z=e.R8I;if(z===e.SHORT)Z=e.R16I;if(z===e.INT)Z=e.R32I}if(S===e.RG){if(z===e.FLOAT)Z=e.RG32F;if(z===e.HALF_FLOAT)Z=e.RG16F;if(z===e.UNSIGNED_BYTE)Z=e.RG8;if(z===e.UNSIGNED_SHORT&&pe)Z=pe.RG16_EXT;if(z===e.SHORT&&pe)Z=pe.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RG8UI;if(z===e.UNSIGNED_SHORT)Z=e.RG16UI;if(z===e.UNSIGNED_INT)Z=e.RG32UI;if(z===e.BYTE)Z=e.RG8I;if(z===e.SHORT)Z=e.RG16I;if(z===e.INT)Z=e.RG32I}if(S===e.RGB_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(z===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(z===e.UNSIGNED_INT)Z=e.RGB32UI;if(z===e.BYTE)Z=e.RGB8I;if(z===e.SHORT)Z=e.RGB16I;if(z===e.INT)Z=e.RGB32I}if(S===e.RGBA_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(z===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(z===e.UNSIGNED_INT)Z=e.RGBA32UI;if(z===e.BYTE)Z=e.RGBA8I;if(z===e.SHORT)Z=e.RGBA16I;if(z===e.INT)Z=e.RGBA32I}if(S===e.RGB){if(z===e.UNSIGNED_SHORT&&pe)Z=pe.RGB16_EXT;if(z===e.SHORT&&pe)Z=pe.RGB16_SNORM_EXT;if(z===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(z===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(S===e.RGBA){let Q=ce?wh:ot.getTransfer(te);if(z===e.FLOAT)Z=e.RGBA32F;if(z===e.HALF_FLOAT)Z=e.RGBA16F;if(z===e.UNSIGNED_BYTE)Z=Q===vt?e.SRGB8_ALPHA8:e.RGBA8;if(z===e.UNSIGNED_SHORT&&pe)Z=pe.RGBA16_EXT;if(z===e.SHORT&&pe)Z=pe.RGBA16_SNORM_EXT;if(z===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(z===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function x(R,S){let z;if(R){if(S===null||S===qi||S===vs)z=e.DEPTH24_STENCIL8;else if(S===hi)z=e.DEPTH32F_STENCIL8;else if(S===aa)z=e.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===qi||S===vs)z=e.DEPTH_COMPONENT24;else if(S===hi)z=e.DEPTH_COMPONENT32F;else if(S===aa)z=e.DEPTH_COMPONENT16;return z}function M(R,S){if(v(R)===!0||R.isFramebufferTexture&&R.minFilter!==In&&R.minFilter!==$t)return Math.log2(Math.max(S.width,S.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return S.mipmaps.length;else return 1}function A(R){let S=new WeakRef(R);i.get(R).__ref=S,g.add(S),y.register(R,S,S)}function P(R){let S=i.get(R).__ref;if(S===void 0)return;g.delete(S),y.unregister(S)}function C(R){L(R.target)}function B(R){U(R.target)}function L(R){if(R.removeEventListener("dispose",C),P(R),q(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)u.delete(R)}function U(R){R.removeEventListener("dispose",B),P(R),j(R)}function V(){for(let R of g){let S=R.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)U(S);else L(S)}g.clear(),u.clear()}function q(R){let S=i.get(R);if(S.__webglInit===void 0)return;let z=R.source,se=f.get(z);if(se){let te=se[S.__cacheKey];if(te.usedTimes--,te.usedTimes===0)k(R);if(Object.keys(se).length===0)f.delete(z)}i.remove(R)}function k(R){let S=i.get(R);e.deleteTexture(S.__webglTexture);let z=R.source,se=f.get(z);delete se[S.__cacheKey],a.memory.textures--}function j(R){let S=i.get(R);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R)L(z);if(R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let ce=0;ce<S.__webglFramebuffer[te].length;ce++)e.deleteFramebuffer(S.__webglFramebuffer[te][ce]);else e.deleteFramebuffer(S.__webglFramebuffer[te]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)e.deleteFramebuffer(S.__webglFramebuffer[te]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let te=0;te<S.__webglColorRenderbuffer.length;te++)if(S.__webglColorRenderbuffer[te])e.deleteRenderbuffer(S.__webglColorRenderbuffer[te])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=R.textures;for(let te=0,ce=se.length;te<ce;te++){let pe=i.get(se[te]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),a.memory.textures--;i.remove(se[te])}i.remove(R)}let G=0;function Y(){G=0}function Ae(){return G}function Me(R){G=R}function ee(){let R=G;if(R>=s.maxTextures)$e("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return G+=1,R}function re(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Re(R,S){let z=i.get(R);if(R.isVideoTexture)qe(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let se=R.image;if(se===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(z,R,S);return}}else if(R.isExternalTexture)z.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+S)}function Ue(R,S){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ee(z,R,S);return}else if(R.isExternalTexture)z.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+S)}function Oe(R,S){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ee(z,R,S);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+S)}function ye(R,S){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Ce(z,R,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+S)}let ct={[Oo]:e.REPEAT,[ko]:e.CLAMP_TO_EDGE,[Gf]:e.MIRRORED_REPEAT},Qe={[In]:e.NEAREST,[Bo]:e.NEAREST_MIPMAP_NEAREST,[Bc]:e.NEAREST_MIPMAP_LINEAR,[$t]:e.LINEAR,[Wf]:e.LINEAR_MIPMAP_NEAREST,[Xi]:e.LINEAR_MIPMAP_LINEAR},Ve={[Kf]:e.NEVER,[Ah]:e.ALWAYS,[jf]:e.LESS,[Th]:e.LEQUAL,[Qf]:e.EQUAL,[Eh]:e.GEQUAL,[ep]:e.GREATER,[tp]:e.NOTEQUAL};function lt(R,S){let{magFilter:z,minFilter:se}=S;if(S.type===hi&&S.format!==bs&&S.format!==Ei&&t.has("OES_texture_float_linear")===!1){if(z!==In||se!==In&&se!==Bo)li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=In,se=se!==In&&se!==$t&&S.mipmaps.length>0?Bo:In}if(e.texParameteri(R,e.TEXTURE_WRAP_S,ct[S.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,ct[S.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,ct[S.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,Qe[z]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Qe[se]),S.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===In)return;if(S.minFilter!==Bc&&S.minFilter!==Xi)return;if(S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ne(R,S){let z=!1;if(R.__webglInit===void 0)R.__webglInit=!0,S.addEventListener("dispose",C),A(S);let se=S.source,te=f.get(se);if(te===void 0)te={},f.set(se,te);let ce=re(S);if(ce!==R.__cacheKey){if(te[ce]===void 0)te[ce]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0;te[ce].usedTimes++;let pe=te[R.__cacheKey];if(pe!==void 0){if(te[R.__cacheKey].usedTimes--,pe.usedTimes===0)k(S)}R.__cacheKey=ce,R.__webglTexture=te[ce].texture}return z}function le(R,S,z){return Math.floor(Math.floor(R/z)/S)}function he(R,S,z,se){let ce=R.updateRanges;if(ce.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,z,se,S.data);else{ce.sort((He,N)=>He.start-N.start);let pe=0;for(let He=1;He<ce.length;He++){let N=ce[pe],K=ce[He],ie=N.start+N.count,oe=le(K.start,S.width,4),ve=le(N.start,S.width,4);if(K.start<=ie+1&&oe===ve&&le(K.start+K.count-1,S.width,4)===oe)N.count=Math.max(N.count,K.start+K.count-N.start);else++pe,ce[pe]=K}ce.length=pe+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),de=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let He=0,N=ce.length;He<N;He++){let K=ce[He],ie=Math.floor(K.start/4),oe=Math.ceil(K.count/4),ve=ie%S.width,Se=Math.floor(ie/S.width),Ie=oe,ue=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,Se),n.texSubImage2D(e.TEXTURE_2D,0,ve,Se,Ie,1,z,se,S.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function Ee(R,S,z){let se=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)se=e.TEXTURE_3D;let te=ne(R,S),ce=S.source;n.bindTexture(se,R.__webglTexture,e.TEXTURE0+z);let pe=i.get(ce);if(ce.version!==pe.__version||te===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ue=ot.getPrimaries(ot.workingColorSpace),je=S.colorSpace===_s?null:ot.getPrimaries(S.colorSpace),De=S.colorSpace===_s||ue===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=_(S.image,!1,s.maxTextureSize);Q=Ze(S,Q);let de=r.convert(S.format,S.colorSpace),He=r.convert(S.type),N=E(S.internalFormat,de,He,S.normalized,S.colorSpace,S.isVideoTexture);lt(se,S);let K,ie=S.mipmaps,oe=S.isVideoTexture!==!0,ve=pe.__version===void 0||te===!0,Se=ce.dataReady,Ie=M(S,Q);if(S.isDepthTexture){if(N=x(S.format===Ei,S.type),ve)if(oe)n.texStorage2D(e.TEXTURE_2D,1,N,Q.width,Q.height);else n.texImage2D(e.TEXTURE_2D,0,N,Q.width,Q.height,0,de,He,null)}else if(S.isDataTexture)if(ie.length>0){if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Ie,N,ie[0].width,ie[0].height);for(let ue=0,je=ie.length;ue<je;ue++)if(K=ie[ue],oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,K.width,K.height,de,He,K.data)}else n.texImage2D(e.TEXTURE_2D,ue,N,K.width,K.height,0,de,He,K.data);S.generateMipmaps=!1}else if(oe){if(ve)n.texStorage2D(e.TEXTURE_2D,Ie,N,Q.width,Q.height);if(Se)he(S,Q,de,He)}else n.texImage2D(e.TEXTURE_2D,0,N,Q.width,Q.height,0,de,He,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(oe&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,N,ie[0].width,ie[0].height,Q.depth);for(let ue=0,je=ie.length;ue<je;ue++)if(K=ie[ue],S.format!==Pn)if(de!==null)if(oe){if(Se)if(S.layerUpdates.size>0){let De=ou(K.width,K.height,S.format,S.type);for(let be of S.layerUpdates){let nt=K.data.subarray(be*De/K.data.BYTES_PER_ELEMENT,(be+1)*De/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,be,K.width,K.height,1,de,nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,Q.depth,de,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ue,N,K.width,K.height,Q.depth,0,K.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Se)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,K.width,K.height,Q.depth,de,He,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ue,N,K.width,K.height,Q.depth,0,de,He,K.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Ie,N,ie[0].width,ie[0].height);for(let ue=0,je=ie.length;ue<je;ue++)if(K=ie[ue],S.format!==Pn)if(de!==null)if(oe){if(Se)n.compressedTexSubImage2D(e.TEXTURE_2D,ue,0,0,K.width,K.height,de,K.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ue,N,K.width,K.height,0,K.data);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,K.width,K.height,de,He,K.data)}else n.texImage2D(e.TEXTURE_2D,ue,N,K.width,K.height,0,de,He,K.data)}else if(S.isDataArrayTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,N,Q.width,Q.height,Q.depth);if(Se)if(S.layerUpdates.size>0){let ue=ou(Q.width,Q.height,S.format,S.type);for(let je of S.layerUpdates){let De=Q.data.subarray(je*ue/Q.data.BYTES_PER_ELEMENT,(je+1)*ue/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,Q.width,Q.height,1,de,He,De)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,He,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,de,He,Q.data);else if(S.isData3DTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_3D,Ie,N,Q.width,Q.height,Q.depth);if(Se)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,He,Q.data)}else n.texImage3D(e.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,de,He,Q.data);else if(S.isFramebufferTexture){if(ve)if(oe)n.texStorage2D(e.TEXTURE_2D,Ie,N,Q.width,Q.height);else{let ue=Q.width,je=Q.height;for(let De=0;De<Ie;De++)n.texImage2D(e.TEXTURE_2D,De,N,ue,je,0,de,He,null),ue>>=1,je>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ue=e.canvas;if(ue.getAttribute("content")!=="drawable")ue.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==ue){ue.appendChild(Q),u.add(S),ue.onpaint=(nt)=>{let Ut=nt.changedElements;for(let Un of u)if(Ut.includes(Un.image))Un.needsUpdate=!0},ue.requestPaint();return}let je;try{je=ue.getElementImageDefaultSize(Q)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ue.requestPaint();return}let De=Math.ceil(je.width),be=Math.ceil(je.height);if(De===0||be===0)return;if(ve||R.__width!==De||R.__height!==be)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,De,be,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=De,R.__height=be;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:De,height:be}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&ve){let ue=kt(ie[0]);n.texStorage2D(e.TEXTURE_2D,Ie,N,ue.width,ue.height)}for(let ue=0,je=ie.length;ue<je;ue++)if(K=ie[ue],oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,de,He,K)}else n.texImage2D(e.TEXTURE_2D,ue,N,de,He,K);S.generateMipmaps=!1}else if(oe){if(ve){let ue=kt(Q);n.texStorage2D(e.TEXTURE_2D,Ie,N,ue.width,ue.height)}if(Se)n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,He,Q)}else n.texImage2D(e.TEXTURE_2D,0,N,de,He,Q);if(v(S)&&S.mipmapsAutoUpdate===!0)b(se);if(pe.__version=ce.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function Ce(R,S,z){if(S.image.length!==6)return;let se=ne(R,S),te=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+z);let ce=i.get(te);if(te.version!==ce.__version||se===!0){n.activeTexture(e.TEXTURE0+z);let pe=ot.getPrimaries(ot.workingColorSpace),Z=S.colorSpace===_s?null:ot.getPrimaries(S.colorSpace),Q=S.colorSpace===_s||pe===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=S.isCompressedTexture||S.image[0].isCompressedTexture,He=S.image[0]&&S.image[0].isDataTexture,N=[];for(let be=0;be<6;be++){if(!de&&!He)N[be]=_(S.image[be],!0,s.maxCubemapSize);else N[be]=He?S.image[be].image:S.image[be];N[be]=Ze(S,N[be])}let K=N[0],ie=r.convert(S.format,S.colorSpace),oe=r.convert(S.type),ve=E(S.internalFormat,ie,oe,S.normalized,S.colorSpace),Se=S.isVideoTexture!==!0,Ie=ce.__version===void 0||se===!0,ue=te.dataReady,je=M(S,K);lt(e.TEXTURE_CUBE_MAP,S);let De;if(S.isDepthTexture){if(ve=x(S.format===Ei,S.type),Ie)if(Se)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let be=0;be<6;be++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,K.width,K.height,0,ie,oe,null)}else if(de){if(Se&&Ie)n.texStorage2D(e.TEXTURE_CUBE_MAP,je,ve,K.width,K.height);for(let be=0;be<6;be++){De=N[be].mipmaps;for(let nt=0;nt<De.length;nt++){let Ut=De[nt];if(S.format!==Pn)if(ie!==null)if(Se){if(ue)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,Ut.width,Ut.height,ie,Ut.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,ve,Ut.width,Ut.height,0,Ut.data);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,Ut.width,Ut.height,ie,oe,Ut.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,ve,Ut.width,Ut.height,0,ie,oe,Ut.data)}}}else{if(De=S.mipmaps,Se&&Ie){if(De.length>0)je++;let be=kt(N[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,je,ve,be.width,be.height)}for(let be=0;be<6;be++)if(He){if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,N[be].width,N[be].height,ie,oe,N[be].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,N[be].width,N[be].height,0,ie,oe,N[be].data);for(let nt=0;nt<De.length;nt++){let Un=De[nt].image[be].image;if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,Un.width,Un.height,ie,oe,Un.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,ve,Un.width,Un.height,0,ie,oe,Un.data)}}else{if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie,oe,N[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,ie,oe,N[be]);for(let nt=0;nt<De.length;nt++){let Ut=De[nt];if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,ie,oe,Ut.image[be])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,ve,ie,oe,Ut.image[be])}}}if(v(S)&&S.mipmapsAutoUpdate===!0)b(e.TEXTURE_CUBE_MAP);if(ce.__version=te.version,S.onUpdate)S.onUpdate(S)}R.__version=S.version}function ze(R,S,z,se,te,ce){let pe=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),Q=E(z.internalFormat,pe,Z,z.normalized,z.colorSpace),de=i.get(S),He=i.get(z);if(He.__renderTarget=S,!de.__hasExternalTextures){let N=Math.max(1,S.width>>ce),K=Math.max(1,S.height>>ce);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,ce,Q,N,K,S.depth,0,pe,Z,null);else n.texImage2D(te,ce,Q,N,K,0,pe,Z,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,te,He.__webglTexture,0,fe(S));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,te,He.__webglTexture,ce);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ke(R,S,z){if(e.bindRenderbuffer(e.RENDERBUFFER,R),S.depthBuffer){let se=S.depthTexture,te=se&&se.isDepthTexture?se.type:null,ce=x(S.stencilBuffer,te),pe=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(mt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(S),ce,S.width,S.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(S),ce,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,ce,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,R)}else{let se=S.textures;for(let te=0;te<se.length;te++){let ce=se[te],pe=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),Q=E(ce.internalFormat,pe,Z,ce.normalized,ce.colorSpace);if(mt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(S),Q,S.width,S.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(S),Q,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(R,S,z){let se=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(S.depthTexture);te.__renderTarget=S;let ce=se?S.depthTexture.image[0]:S.depthTexture.image;if(!te.__webglTexture||ce.width!==S.width||ce.height!==S.height)ce.width=S.width,ce.height=S.height,S.depthTexture.needsUpdate=!0;if(se)ye(S.depthTexture,0);else Re(S.depthTexture,0);let pe=te.__webglTexture,Z=fe(S),Q=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,de=S.depthTexture.format===Ei?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===bs)if(mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,Q,pe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,de,Q,pe,0);else if(S.depthTexture.format===Ei)if(mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,Q,pe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,de,Q,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(R){let S=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(se){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=se}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)st(S.__webglFramebuffer[se],R,se);else if(R.texture.mipmaps.length>0)st(S.__webglFramebuffer[0],R,0);else st(S.__webglFramebuffer,R,0);else if(z){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=e.createRenderbuffer(),ke(S.__webglDepthbuffer[se],R,!1);else{let te=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ce)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),ke(S.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ce)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(R,S,z){let se=i.get(R);if(S!==void 0)ze(se.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(z!==void 0)tt(R)}function F(R){let S=R.texture,z=i.get(R),se=i.get(S);R.addEventListener("dispose",B),A(R);let te=R.textures,ce=R.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(!pe){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=S.version,a.memory.textures++}if(ce){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let Q=0;Q<S.mipmaps.length;Q++)z.__webglFramebuffer[Z][Q]=e.createFramebuffer()}else z.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[Z]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(pe)for(let Z=0,Q=te.length;Z<Q;Z++){let de=i.get(te[Z]);if(de.__webglTexture===void 0)de.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&mt(R)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let Q=te[Z];z.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let de=r.convert(Q.format,Q.colorSpace),He=r.convert(Q.type),N=E(Q.internalFormat,de,He,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=fe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,N,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)z.__webglDepthRenderbuffer=e.createRenderbuffer(),ke(z.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ce){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),lt(e.TEXTURE_CUBE_MAP,S);for(let Z=0;Z<6;Z++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)ze(z.__webglFramebuffer[Z][Q],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else ze(z.__webglFramebuffer[Z],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(v(S))b(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let Z=0,Q=te.length;Z<Q;Z++){let de=te[Z],He=i.get(de),N=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)N=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(N,He.__webglTexture),lt(N,de),ze(z.__webglFramebuffer,R,de,e.COLOR_ATTACHMENT0+Z,N,0),v(de))b(N)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)Z=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,se.__webglTexture),lt(Z,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)ze(z.__webglFramebuffer[Q],R,S,e.COLOR_ATTACHMENT0,Z,Q);else ze(z.__webglFramebuffer,R,S,e.COLOR_ATTACHMENT0,Z,0);if(v(S))b(Z);else if(S.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)tt(R)}function Ot(R){let S=R.textures;for(let z=0,se=S.length;z<se;z++){let te=S[z];if(v(te)&&te.mipmapsAutoUpdate===!0){let ce=T(R),pe=i.get(te).__webglTexture;n.bindTexture(ce,pe),b(ce),n.unbindTexture()}}}let Ke=[];function Lt(R){if(R.samples>0){if(mt(R)===!1){let{textures:S,width:z,height:se}=R,te=e.COLOR_BUFFER_BIT,ce=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(R),Z=S.length>1;if(Z)for(let de=0;de<S.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<S.length;de++){if(R.resolveDepthBuffer){if(R.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let He=i.get(S[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,z,se,0,0,z,se,te,e.NEAREST),l===!0){if(Ke.length=0,Ke.push(e.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)Ke.push(ce);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ke)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<S.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let He=i.get(S[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,He,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qe(R){let S=a.render.frame;if(h.get(R)!==S)h.set(R,S),R.update()}function Ze(R,S){let{colorSpace:z,format:se,type:te}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return S;if(z!==Sh&&z!==_s)if(ot.getTransfer(z)===vt){if(se!==Pn||te!==Zn)$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xe("WebGLTextures: Unsupported texture color space:",z);return S}function kt(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=ee,this.resetTextureUnits=Y,this.getTextureUnits=Ae,this.setTextureUnits=Me,this.setTexture2D=Re,this.setTexture2DArray=Ue,this.setTexture3D=Oe,this.setTextureCube=ye,this.rebindTextures=ft,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=mt,this.dispose=V}function w_(e,t){function n(i,s=_s){let r,a=ot.getTransfer(s);if(i===Zn)return e.UNSIGNED_BYTE;if(i===Hc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===qf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===$f)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vf)return e.BYTE;if(i===Xf)return e.SHORT;if(i===aa)return e.UNSIGNED_SHORT;if(i===zc)return e.INT;if(i===qi)return e.UNSIGNED_INT;if(i===hi)return e.FLOAT;if(i===Fn)return e.HALF_FLOAT;if(i===Yf)return e.ALPHA;if(i===Zf)return e.RGB;if(i===Pn)return e.RGBA;if(i===bs)return e.DEPTH_COMPONENT;if(i===Ei)return e.DEPTH_STENCIL;if(i===zo)return e.RED;if(i===Wc)return e.RED_INTEGER;if(i===Ai)return e.RG;if(i===Vc)return e.RG_INTEGER;if(i===Xc)return e.RGBA_INTEGER;if(i===Ho||i===Go||i===Wo||i===Vo)if(a===vt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===$c||i===Yc||i===Zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===Kc||i===jc||i===Qc||i===eh||i===Xo||i===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===Kc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qc)return r.COMPRESSED_R11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xo)return r.COMPRESSED_RG11_EAC;if(i===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ch)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gh||i===xh||i===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gh)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===bh||i===qo||i===_h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===vs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`;class tm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:T_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Ms(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nm extends Ri{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,f=null,g=typeof XRWebGLBinding<"u",y=new tm,m={},p=t.getContextAttributes(),_=null,v=null,b=[],T=[],E=new ae,x=null,M=null,A=new mn;A.viewport=new yt;let P=new mn;P.viewport=new yt;let C=[A,P],B=new su,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let re=b[ee];if(re===void 0)re=new ca,b[ee]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(ee){let re=b[ee];if(re===void 0)re=new ca,b[ee]=re;return re.getGripSpace()},this.getHand=function(ee){let re=b[ee];if(re===void 0)re=new ca,b[ee]=re;return re.getHandSpace()};function V(ee){let re=T.indexOf(ee.inputSource);if(re===-1)return;let Re=b[re];if(Re!==void 0)Re.update(ee.inputSource,ee.frame,l||r),Re.dispatchEvent({type:ee.type,data:ee.inputSource})}function q(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",k);for(let ee=0;ee<b.length;ee++){let re=T[ee];if(re===null)continue;T[ee]=null,b[ee].disconnect(re)}L=null,U=null,y.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(_),d=null,u=null,h=null,i=null,v=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(E.width,E.height,!1),M!==null){let ee=M.camera;ee.fov=M.fov,ee.zoom=M.zoom,ee.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){if(s=ee,n.isPresenting===!0)$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){if(a=ee,n.isPresenting===!0)$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",q),i.addEventListener("inputsourceschange",k),p.xrCompatible!==!0)await t.makeXRCompatible();if(x=e.getPixelRatio(),e.getSize(E),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new On(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re=null,Ue=null,Oe=null;if(p.depth)Oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=p.stencil?Ei:bs,Ue=p.stencil?vs:qi;let ye={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(ye),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new On(u.textureWidth,u.textureHeight,{format:Pn,type:Zn,depthTexture:new Yi(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(ee){for(let re=0;re<ee.removed.length;re++){let Re=ee.removed[re],Ue=T.indexOf(Re);if(Ue>=0)T[Ue]=null,b[Ue].disconnect(Re)}for(let re=0;re<ee.added.length;re++){let Re=ee.added[re],Ue=T.indexOf(Re);if(Ue===-1){for(let ye=0;ye<b.length;ye++)if(ye>=T.length){T.push(Re),Ue=ye;break}else if(T[ye]===null){T[ye]=Re,Ue=ye;break}if(Ue===-1)break}let Oe=b[Ue];if(Oe)Oe.connect(Re)}}function j(ee,re){if(re===null)ee.matrixWorld.copy(ee.matrix);else ee.matrixWorld.multiplyMatrices(re.matrixWorld,ee.matrix);ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let{near:re,far:Re}=ee;if(y.texture!==null){if(y.depthNear>0)re=y.depthNear;if(y.depthFar>0)Re=y.depthFar}if(B.near=P.near=A.near=re,B.far=P.far=A.far=Re,L!==B.near||U!==B.far)i.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,U=B.far;B.layers.mask=ee.layers.mask|6,A.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let Ue=ee.parent,Oe=B.cameras;j(B,Ue);for(let ye=0;ye<Oe.length;ye++)j(Oe[ye],Ue);if(B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),M===null&&ee.isPerspectiveCamera)M={camera:ee,fov:ee.fov,zoom:ee.zoom};G(ee,B,Ue)};function G(ee,re,Re){if(Re===null)ee.matrix.copy(re.matrixWorld);else ee.matrix.copy(Re.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(re.matrixWorld);if(ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(re.projectionMatrix),ee.projectionMatrixInverse.copy(re.projectionMatrixInverse),ee.isPerspectiveCamera)ee.fov=Do*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(ee){if(o=ee,u!==null)u.fixedFoveation=ee;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ee},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(B)},this.getCameraTexture=function(ee){return m[ee]};let Y=null;function Ae(ee,re){if(c=re.getViewerPose(l||r),f=re,c!==null){let Re=c.views;if(d!==null)e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v);let Ue=!1;if(Re.length!==B.cameras.length)B.cameras.length=0,Ue=!0;for(let Qe=0;Qe<Re.length;Qe++){let Ve=Re[Qe],lt=null;if(d!==null)lt=d.getViewport(Ve);else{let le=h.getViewSubImage(u,Ve);if(lt=le.viewport,Qe===0)e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v)}let ne=C[Qe];if(ne===void 0)ne=new mn,ne.layers.enable(Qe),ne.viewport=new yt,C[Qe]=ne;if(ne.matrix.fromArray(Ve.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ve.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(lt.x,lt.y,lt.width,lt.height),Qe===0)B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(Ue===!0)B.cameras.push(ne)}let Oe=i.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Qe=h.getDepthInformation(Re[0]);if(Qe&&Qe.isValid&&Qe.texture)y.init(Qe,i.renderState)}if(Oe&&Oe.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Qe=0;Qe<Re.length;Qe++){let Ve=Re[Qe].camera;if(Ve){let lt=m[Ve];if(!lt)lt=new Qo,m[Ve]=lt;let ne=h.getCameraImage(Ve);lt.sourceTexture=ne}}}}for(let Re=0;Re<b.length;Re++){let Ue=T[Re],Oe=b[Re];if(Ue!==null&&Oe!==void 0)Oe.update(Ue,re,l||r)}if(Y)Y(ee,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});f=null}let Me=new Bp;Me.setAnimationLoop(Ae),this.setAnimationLoop=function(ee){Y=ee},this.dispose=function(){}}}var A_=new ht,im=new Je;im.set(-1,0,0,0,1,0,0,0,1);function R_(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,Vh(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,_,v,b){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),u(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),h(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),d(m,p),p.isMeshPhysicalMaterial)f(m,p,b)}else if(p.isMeshMatcapMaterial)r(m,p),g(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),y(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(a(m,p),p.isLineDashedMaterial)o(m,p)}else if(p.isPointsMaterial)l(m,p,_,v);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let _=t.get(p),{envMap:v,envMapRotation:b}=_;if(v){if(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(im);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function a(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,v){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=v*0.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,0.0001)}function u(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function d(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function f(m,p,_){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function g(m,p){if(p.matcap)m.matcap.value=p.matcap}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C_(e,t,n,i){let s={},r={};function a(_,v){let b=v.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,v){let b=s[_.id];if(b===void 0)g(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m);let T=v.program;i.updateUBOMapping(_,T);let E=t.render.frame;if(r[_.id]!==E)c(_),r[_.id]=E}function l(_){let v=e.createBuffer(),{__size:b,usage:T}=_;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,b,T),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],{uniforms:b,__cache:T}=_;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let E=0,x=b.length;E<x;E++){let M=b[E];if(Array.isArray(M))for(let A=0,P=M.length;A<P;A++)h(M[A],E,A,T);else h(M,E,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(_,v,b,T){if(d(_,v,b,T)===!0){let{__offset:E,value:x}=_;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){let P=x[A],C=y(P,!0);u(P,_.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,_.__data)}}function u(_,v,b){if(typeof _==="number"||typeof _==="boolean")v[b]=_;else if(_.isMatrix3)v[b]=_.elements[0],v[b+1]=_.elements[1],v[b+2]=_.elements[2],v[b+3]=0,v[b+4]=_.elements[3],v[b+5]=_.elements[4],v[b+6]=_.elements[5],v[b+7]=0,v[b+8]=_.elements[6],v[b+9]=_.elements[7],v[b+10]=_.elements[8],v[b+11]=0;else if(ArrayBuffer.isView(_))v.set(_.subarray(0,v.length-b),b);else _.toArray(v,b)}function d(_,v,b,T){let E=_.value,x=v+"_"+b;if(Array.isArray(E)){if(T[x]===void 0)T[x]=[];let M=T[x],A=!1;for(let P=0;P<E.length;P++)if(f(E[P],M,P)===!0)A=!0;return A}return f(E,T,x)}function f(_,v,b){if(v[b]===void 0){if(typeof _==="number"||typeof _==="boolean")v[b]=_;else if(ArrayBuffer.isView(_))v[b]=_.slice();else v[b]=_.clone();return!0}else{let T=v[b];if(typeof _==="number"||typeof _==="boolean"){if(T!==_)return v[b]=_,!0}else if(ArrayBuffer.isView(_))return!0;else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function g(_){let v=_.uniforms,b=0,T=16;for(let x=0,M=v.length;x<M;x++){let A=Array.isArray(v[x])?v[x]:[v[x]];for(let P=0,C=A.length;P<C;P++){let B=A[P],L=Array.isArray(B.value)?B.value:[B.value],U=Array.isArray(v[x])||Array.isArray(B.value),V=b;for(let k=0,j=L.length;k<j;k++){let G=L[k],Y=y(G,U),Ae=b%T,Me=Ae%Y.boundary,ee=Ae+Me;if(b+=Me,ee!==0&&T-ee<Y.storage)b+=T-ee;if(k===0)V=b;b+=Y.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((b-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let E=b%T;if(E>0)b+=T-E;return _.__size=b,_.__cache={},this}function y(_,v){let b={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")b.boundary=4,b.storage=4;else if(_.isVector2)b.boundary=8,b.storage=8;else if(_.isVector3||_.isColor)b.boundary=16,b.storage=12;else if(_.isVector4)b.boundary=16,b.storage=16;else if(_.isMatrix3)b.boundary=16,b.storage=48;else if(_.isMatrix4)b.boundary=16,b.storage=64;else if(_.isTexture)$e("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(_))b.boundary=16,b.storage=_.byteLength;else $e("WebGLRenderer: Unsupported uniform value type.",_);if(v===!0)b.boundary=16,b.storage=Math.ceil(b.storage/16)*16;return b}function m(_){let v=_.target;v.removeEventListener("dispose",m),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)e.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}var I_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function P_(){if(di===null)di=new ui(I_,16,16,Ai,Fn),di.name="DFG_LUT",di.minFilter=$t,di.magFilter=$t,di.wrapS=ko,di.wrapT=ko,di.generateMipmaps=!1,di.needsUpdate=!0;return di}class du{constructor(e={}){let{canvas:t=np(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=d,y=new Set([Xc,Vc,Wc]),m=new Set([Zn,qi,aa,vs,Hc,Gc]),p=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,T=null,E=[],x=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,C=null,B=null,L=null,U=null;this._outputColorSpace=mr;let V=0,q=0,k=null,j=-1,G=null,Y=new yt,Ae=new yt,Me=null,ee=new We(0),re=0,{width:Re,height:Ue}=t,Oe=1,ye=null,ct=null,Qe=new yt(0,0,Re,Ue),Ve=new yt(0,0,Re,Ue),lt=!1,ne=new fs,le=new Jo,he=!1,Ee=!1,Ce=new ht,ze=new O,ke=new yt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ft(){return k===null?Oe:1}let F=n;function Ot(w,D){return t.getContext(w,D)}let Ke,Lt,fe,mt,qe,Ze,kt,R,S,z,se,te,ce,pe,Z,Q,de,He,N,K,ie,oe,ve;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${uf}`);if(t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",De,!1),F===null){if(F=Ot("webgl2",w),F===null)if(Ot("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(w){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Xe("WebGLRenderer: "+w.message),w}function Se(){if(Ke=new Gv(F),Ke.init(),ie=new w_(F,Ke),Lt=new Pv(F,Ke,e,ie),fe=new M_(F,Ke),Lt.reversedDepthBuffer&&u)fe.buffers.depth.setReversed(!0);B=F.createFramebuffer(),L=F.createFramebuffer(),U=F.createFramebuffer(),mt=new Xv(F),qe=new l_,Ze=new S_(F,Ke,fe,qe,Lt,ie,mt),kt=new Hv(A),R=new V0(F),oe=new Cv(F,R),S=new Wv(F,R,mt,oe),z=new $v(F,S,R,oe,mt),He=new qv(F,Lt,Ze),Z=new Lv(qe),se=new o_(A,kt,Ke,Lt,oe,Z),te=new R_(A,qe),ce=new h_,pe=new g_(Ke),de=new Rv(A,kt,fe,z,f,o),Q=new __(A,z,Lt),ve=new C_(F,mt,Lt,fe),N=new Iv(F,Ke,mt),K=new Vv(F,Ke,mt),mt.programs=se.programs,A.capabilities=Lt,A.extensions=Ke,A.properties=qe,A.renderLists=ce,A.shadowMap=Q,A.state=fe,A.info=mt}if(g!==Zn)M=new Zv(g,t.width,t.height,a,i,s);let Ie=new nm(A,F);this.xr=Ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Ke.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=Ke.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(w){if(w===void 0||w===Oe)return;Oe=w,this.setSize(Re,Ue,!1)},this.getSize=function(w){return w.set(Re,Ue)},this.setSize=function(w,D,X=!0){if(Ie.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Re=w,Ue=D,t.width=Math.floor(w*Oe),t.height=Math.floor(D*Oe),X===!0)t.style.width=w+"px",t.style.height=D+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Re*Oe,Ue*Oe).floor()},this.setDrawingBufferSize=function(w,D,X){if(Re=w,Ue=D,Oe=X,t.width=Math.floor(w*X),t.height=Math.floor(D*X),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,w,D)},this.setEffects=function(w){if(g===Zn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Qe)},this.setViewport=function(w,D,X,H){if(w.isVector4)Qe.set(w.x,w.y,w.z,w.w);else Qe.set(w,D,X,H);fe.viewport(Y.copy(Qe).multiplyScalar(ft()).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,D,X,H){if(w.isVector4)Ve.set(w.x,w.y,w.z,w.w);else Ve.set(w,D,X,H);fe.scissor(Ae.copy(Ve).multiplyScalar(ft()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){fe.setScissorTest(lt=w)},this.setOpaqueSort=function(w){ye=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,X=!0){let H=0;if(w){let W=!1;if(k!==null){let me=k.texture.format;W=y.has(me)}if(W){let me=k.texture.type,Pe=m.has(me),ge=de.getClearColor(),we=de.getClearAlpha(),{r:Ge,g:Ye,b:at}=ge;if(Pe)p[0]=Ge,p[1]=Ye,p[2]=at,p[3]=we,F.clearBufferuiv(F.COLOR,0,p);else _[0]=Ge,_[1]=Ye,_[2]=at,_[3]=we,F.clearBufferiv(F.COLOR,0,_)}else H|=F.COLOR_BUFFER_BIT}if(D)H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),M!==null)M.dispose();de.dispose(),ce.dispose(),pe.dispose(),Ze.dispose(),qe.dispose(),kt.dispose(),z.dispose(),S.dispose(),oe.dispose(),ve.dispose(),se.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",sd),Ie.removeEventListener("sessionend",rd),Qi.stop()};function ue(w){w.preventDefault(),Ph("WebGLRenderer: Context Lost."),P=!0}function je(){Ph("WebGLRenderer: Context Restored."),P=!1;let w=mt.autoReset,D=Q.enabled,X=Q.autoUpdate,H=Q.needsUpdate,W=Q.type;Se(),mt.autoReset=w,Q.enabled=D,Q.autoUpdate=X,Q.needsUpdate=H,Q.type=W}function De(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function be(w){let D=w.target;D.removeEventListener("dispose",be),nt(D)}function nt(w){Ut(w),qe.remove(w)}function Ut(w){let D=qe.get(w).programs;if(D!==void 0){if(D.forEach(function(X){se.releaseProgram(X)}),w.isShaderMaterial||w.isNodeMaterial)se.releaseShaderCache(w)}}this.renderBufferDirect=function(w,D,X,H,W,me){if(D===null)D=st;let Pe=W.isMesh&&W.matrixWorld.determinantAffine()<0,ge=bg(w,D,X,H,W);fe.setMaterial(H,Pe);let we=X.index,Ge=1;if(H.wireframe===!0){if(we=S.getWireframeAttribute(X),we===void 0)return;Ge=2}let Ye=X.drawRange,at=X.attributes.position,Ne=Ye.start*Ge,rt=(Ye.start+Ye.count)*Ge;if(me!==null)Ne=Math.max(Ne,me.start*Ge),rt=Math.min(rt,(me.start+me.count)*Ge);if(we!==null)Ne=Math.max(Ne,0),rt=Math.min(rt,we.count);else if(at!==void 0&&at!==null)Ne=Math.max(Ne,0),rt=Math.min(rt,at.count);let It=rt-Ne;if(It<0||It===1/0)return;oe.setup(W,H,ge,X,we);let bt,xt=N;if(we!==null)bt=R.get(we),xt=K,xt.setIndex(bt);if(W.isMesh)if(H.wireframe===!0)fe.setLineWidth(H.wireframeLinewidth*ft()),xt.setMode(F.LINES);else xt.setMode(F.TRIANGLES);else if(W.isLine){let nn=H.linewidth;if(nn===void 0)nn=1;if(fe.setLineWidth(nn*ft()),W.isLineSegments)xt.setMode(F.LINES);else if(W.isLineLoop)xt.setMode(F.LINE_LOOP);else xt.setMode(F.LINE_STRIP)}else if(W.isPoints)xt.setMode(F.POINTS);else if(W.isSprite)xt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(!Ke.get("WEBGL_multi_draw")){let{_multiDrawStarts:nn,_multiDrawCounts:Le,_multiDrawCount:fn}=W,pt=we?R.get(we).bytesPerElement:1,es=qe.get(H).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)es.setValue(F,"_gl_DrawID",sn),xt.render(nn[sn]/pt,Le[sn])}else xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)xt.renderInstances(Ne,It,W.count);else if(X.isInstancedBufferGeometry){let nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,nn);xt.renderInstances(Ne,It,Le)}else xt.render(Ne,It)};function Un(w,D,X,H){if(C!==null&&w.isNodeMaterial)C.setObject(H,w);if(he===!0)Z.setState(w,X,!1);if(w.transparent===!0&&w.side===wn&&w.forceSinglePass===!1)w.side=hn,w.needsUpdate=!0,Nr(w,D,H),w.side=hr,w.needsUpdate=!0,Nr(w,D,H),w.side=wn;else Nr(w,D,H)}this.compile=function(w,D,X=null){if(X===null)X=w;if(C!==null)C.renderStart(w,D,X);if(T=pe.get(X),T.init(D),x.push(T),X.traverseVisible(function(W){if(W.isLight&&W.layers.test(D.layers)){if(T.pushLight(W),W.castShadow)T.pushShadow(W)}}),w!==X)w.traverseVisible(function(W){if(W.isLight&&W.layers.test(D.layers)){if(T.pushLight(W),W.castShadow)T.pushShadow(W)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(Ee=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Ee),he===!0)Z.setGlobalState(this.clippingPlanes,D);if(C!==null)Q.render(T.state.shadowsArray,X,D);let H=new Set;if(w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){let ge=me[Pe];Un(ge,X,D,W),H.add(ge)}else Un(me,X,D,W),H.add(me)}),T=x.pop(),C!==null)C.renderEnd();return H},this.compileAsync=function(w,D,X=null){let H=this.compile(w,D,X);return new Promise((W)=>{function me(){if(H.forEach(function(Pe){let we=qe.get(Pe).currentProgram;if(we===void 0||we.isReady())H.delete(Pe)}),H.size===0){W(w);return}setTimeout(me,10)}if(Ke.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let Hl=null;function yg(w){if(Hl)Hl(w)}function sd(){Qi.stop()}function rd(){Qi.start()}let Qi=new Bp;if(Qi.setAnimationLoop(yg),typeof self<"u")Qi.setContext(self);this.setAnimationLoop=function(w){Hl=w,Ie.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},Ie.addEventListener("sessionstart",sd),Ie.addEventListener("sessionend",rd),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C!==null)C.renderStart(w,D);let X=Ie.enabled===!0&&Ie.isPresenting===!0,H=M!==null&&(k===null||X)&&M.begin(A,k);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Ie.enabled===!0&&Ie.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Ie.cameraAutoUpdate===!0)Ie.updateCamera(D);D=Ie.getCamera()}if(w.isScene===!0)w.onBeforeRender(A,w,D,k);if(T=pe.get(w,x.length),T.init(D),T.state.textureUnits=Ze.getTextureUnits(),x.push(T),Ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)le.setFromArrayCamera(D);else ne.setFromProjectionMatrix(Ce,Ih,D.reversedDepth);if(Ee=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Ee),b=ce.get(w,E.length),b.init(),E.push(b),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let Pe=A.xr.getDepthSensingMesh();if(Pe!==null)Gl(Pe,D,-1/0,A.sortObjects)}if(Gl(w,D,0,A.sortObjects),b.finish(),C!==null)C.updateLights(T.state.lightsArray);if(A.sortObjects===!0)b.sort(ye,ct);if(tt=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,tt)de.addToRenderList(b,w);if(this.info.autoReset===!0)this.info.reset();if(he===!0)Z.beginShadows();let W=T.state.shadowsArray;if(Q.render(W,w,D),he===!0)Z.endShadows();if((H&&M.hasRenderPass())===!1){let Pe=b.opaque,ge=b.transmissive;if(T.setupLights(),D.isArrayCamera){let we=D.cameras;if(ge.length>0)for(let Ge=0,Ye=we.length;Ge<Ye;Ge++){let at=we[Ge];od(Pe,ge,w,at)}if(tt)de.render(w);for(let Ge=0,Ye=we.length;Ge<Ye;Ge++){let at=we[Ge];ad(b,w,at,at.viewport)}}else{if(ge.length>0)od(Pe,ge,w,D);if(tt)de.render(w);ad(b,w,D)}}if(k!==null&&q===0)Ze.updateMultisampleRenderTarget(k),Ze.updateRenderTargetMipmap(k);if(H)M.end(A);if(w.isScene===!0)w.onAfterRender(A,w,D);if(oe.resetDefaultState(),j=-1,G=null,x.pop(),x.length>0){if(T=x[x.length-1],Ze.setTextureUnits(T.state.textureUnits),he===!0)Z.setGlobalState(A.clippingPlanes,T.state.camera)}else T=null;if(E.pop(),E.length>0)b=E[E.length-1];else b=null;if(C!==null)C.renderEnd()};function Gl(w,D,X,H){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(D)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let Pe=D.isArrayCamera?le:ne;if(!w.frustumCulled||w.intersectsFrustum(Pe)){if(H)ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let ge=z.update(w),we=w.material;if(we.visible)b.push(w,ge,we,X,ke.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Pe=D.isArrayCamera?le:ne;if(!w.frustumCulled||w.intersectsFrustum(Pe)){let ge=z.update(w),we=w.material;if(H){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();ke.copy(w.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();ke.copy(ge.boundingSphere.center)}ke.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)}if(Array.isArray(we)){let Ge=ge.groups;for(let Ye=0,at=Ge.length;Ye<at;Ye++){let Ne=Ge[Ye],rt=we[Ne.materialIndex];if(rt&&rt.visible)b.push(w,ge,rt,X,ke.z,Ne,D)}}else if(we.visible)b.push(w,ge,we,X,ke.z,null,D)}}}let me=w.children;for(let Pe=0,ge=me.length;Pe<ge;Pe++)Gl(me[Pe],D,X,H)}function ad(w,D,X,H){let{opaque:W,transmissive:me,transparent:Pe}=w;if(T.setupLightsView(X),he===!0)Z.setGlobalState(A.clippingPlanes,X);if(H)fe.viewport(Y.copy(H));if(W.length>0)$a(W,D,X);if(me.length>0)$a(me,D,X);if(Pe.length>0)$a(Pe,D,X);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function od(w,D,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Ne=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new On(1,1,{generateMipmaps:!0,type:Ne?Fn:Zn,minFilter:Xi,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let me=T.state.transmissionRenderTarget[H.id],Pe=H.viewport||Y;me.setSize(Pe.z*A.transmissionResolutionScale,Pe.w*A.transmissionResolutionScale);let ge=A.getRenderTarget(),we=A.getActiveCubeFace(),Ge=A.getActiveMipmapLevel();if(A.setRenderTarget(me),A.getClearColor(ee),re=A.getClearAlpha(),re<1)A.setClearColor(16777215,0.5);if(A.clear(),tt)de.render(X);let Ye=A.toneMapping;A.toneMapping=ci;let at=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(T.setupLightsView(H),he===!0)Z.setGlobalState(A.clippingPlanes,H);if($a(w,X,H),Ze.updateMultisampleRenderTarget(me),Ze.updateRenderTargetMipmap(me),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,It=D.length;rt<It;rt++){let bt=D[rt],{object:xt,geometry:nn,material:Le,group:fn}=bt;if(Le.side===wn&&xt.layers.test(H.layers)){let pt=Le.side;Le.side=hn,Le.needsUpdate=!0,ld(xt,X,H,nn,Le,fn),Le.side=pt,Le.needsUpdate=!0,Ne=!0}}if(Ne===!0)Ze.updateMultisampleRenderTarget(me),Ze.updateRenderTargetMipmap(me)}if(A.setRenderTarget(ge,we,Ge),A.setClearColor(ee,re),at!==void 0)H.viewport=at;A.toneMapping=Ye}function $a(w,D,X){let H=D.isScene===!0?D.overrideMaterial:null;for(let W=0,me=w.length;W<me;W++){let Pe=w[W],{object:ge,geometry:we,group:Ge}=Pe,Ye=Pe.material;if(Ye.allowOverride===!0&&H!==null)Ye=H;if(ge.layers.test(X.layers))ld(ge,D,X,we,Ye,Ge)}}function ld(w,D,X,H,W,me){if(C!==null&&W.isNodeMaterial)C.setObject(w,W);if(w.onBeforeRender(A,D,X,H,W,me),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,D,X,H,w,me),W.transparent===!0&&W.side===wn&&W.forceSinglePass===!1)W.side=hn,W.needsUpdate=!0,A.renderBufferDirect(X,D,H,W,w,me),W.side=hr,W.needsUpdate=!0,A.renderBufferDirect(X,D,H,W,w,me),W.side=wn;else A.renderBufferDirect(X,D,H,W,w,me);w.onAfterRender(A,D,X,H,W,me)}function cd(w){let D=0;for(let X of w)if(X.texture!==null)D++;return D}function Nr(w,D,X){if(D.isScene!==!0)D=st;let H=qe.get(w),W=T.state.lights,me=T.state.shadowsArray,Pe=W.state.version,ge=se.getParameters(w,W.state,me,D,X,T.state.lightProbeGridArray),we=se.getProgramCacheKey(ge),Ge=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Ye=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(H.envMap=kt.get(w.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ge===void 0)w.addEventListener("dispose",be),Ge=new Map,H.programs=Ge,H.programVariants=new Map;let at=Ge.get(we);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Pe)return ud(w,ge),at}else{if(ge.uniforms=se.getUniforms(w),C!==null&&w.isNodeMaterial)C.build(w,X,ge);w.onBeforeCompile(ge,A),at=se.acquireProgram(ge,we),Ge.set(we,at),H.uniforms=ge.uniforms}let Ne=H.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ne.clippingPlanes=Z.uniform;if(ud(w,ge),H.needsLights=Mg(w),H.lightsStateVersion=Pe,H.needsLights)Ne.ambientLightColor.value=W.state.ambient,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix;return H.numLightProbeGrids=cd(T.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function vg(w,D,X,H,W){let me=qe.get(w),Pe=me.currentProgram.id+","+H+","+W,ge=me.programVariants.get(Pe);if(ge===void 0)ge=Nr(w,D,X),me.programVariants.set(Pe,ge);else me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=W;return ge}function hd(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Aa.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function ud(w,D){let X=qe.get(w);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function bg(w,D,X,H,W){if(D.isScene!==!0)D=st;Ze.resetTextureUnits();let me=D.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,ge=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ot.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ge=kt.get(H.envMap||Pe,we),Ye=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!X.morphAttributes.position,rt=!!X.morphAttributes.normal,It=!!X.morphAttributes.color,bt=ci;if(H.toneMapped){if(k===null||k.isXRRenderTarget===!0)bt=A.toneMapping}let xt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nn=xt!==void 0?xt.length:0,Le=qe.get(H),fn=T.state.lights;if(he===!0){if(Ee===!0||w!==G){let St=w===G&&H.id===j;Z.setState(H,w,St)}}let pt=!1,es=!1;if(H.version===Le.__version){if(Le.needsLights&&Le.lightsStateVersion!==fn.state.version)pt=!0;else if(W.isBatchedMesh&&Le.batching===!1)pt=!0;else if(!W.isBatchedMesh&&Le.batching===!0)pt=!0;else if(W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null)pt=!0;else if(W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null)pt=!0;else if(W.isInstancedMesh&&Le.instancing===!1)pt=!0;else if(!W.isInstancedMesh&&Le.instancing===!0)pt=!0;else if(W.isSkinnedMesh&&Le.skinning===!1)pt=!0;else if(!W.isSkinnedMesh&&Le.skinning===!0)pt=!0;else if(W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null)pt=!0;else if(W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null)pt=!0;else if(W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null)pt=!0;else if(W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null)pt=!0;else if(Le.envMap!==Ge)pt=!0;else if(H.fog===!0&&Le.fog!==me)pt=!0;else if(Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Z.numPlanes||Le.numIntersection!==Z.numIntersection))pt=!0;else if(Le.vertexAlphas!==Ye)pt=!0;else if(Le.vertexTangents!==at)pt=!0;else if(Le.morphTargets!==Ne)pt=!0;else if(Le.morphNormals!==rt)pt=!0;else if(Le.morphColors!==It)pt=!0;else if(Le.morphTargetsCount!==nn)pt=!0;else if(Le.numLightProbeGrids!==cd(T.state.lightProbeGridArray))pt=!0;else if(Le.outputColorSpace!==ge||Le.toneMapping!==bt)es=!0}else pt=!0,Le.__version=H.version;let sn=Le.currentProgram;if(pt===!0||es===!0){if(sn=es===!0?vg(H,D,W,ge,bt):Nr(H,D,W),C&&H.isNodeMaterial)C.onUpdateProgram(H,sn,Le)}let Ya=!1,Ui=!1,ts=!1,dt=sn.getUniforms(),Xt=Le.uniforms;if(fe.useProgram(sn.program))Ya=!0,Ui=!0,ts=!0;if(H.id!==j)j=H.id,Ui=!0;if(Ya||G!==w){if(fe.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();dt.setValue(F,"projectionMatrix",w.projectionMatrix),dt.setValue(F,"viewMatrix",w.matrixWorldInverse);let Bt=dt.map.cameraPosition;if(Bt!==void 0)Bt.setValue(F,ze.setFromMatrixPosition(w.matrixWorld));if(Lt.logarithmicDepthBuffer)dt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)dt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0);if(G!==w)G=w,Ui=!0,ts=!0}if(Le.needsLights){if(fn.state.sunShadowMap.length>0)dt.setValue(F,"sunShadowMap",fn.state.sunShadowMap,Ze);if(fn.state.directionalShadowMap.length>0)dt.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,Ze);if(fn.state.spotShadowMap.length>0)dt.setValue(F,"spotShadowMap",fn.state.spotShadowMap,Ze);if(fn.state.pointShadowMap.length>0)dt.setValue(F,"pointShadowMap",fn.state.pointShadowMap,Ze)}if(W.isSkinnedMesh){dt.setOptional(F,W,"bindMatrix"),dt.setOptional(F,W,"bindMatrixInverse");let St=W.skeleton;if(St){if(St.boneTexture===null)St.computeBoneTexture();dt.setValue(F,"boneTexture",St.boneTexture,Ze)}}if(W.isBatchedMesh){if(dt.setOptional(F,W,"batchingTexture"),dt.setValue(F,"batchingTexture",W._matricesTexture,Ze),dt.setOptional(F,W,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",W._indirectTexture,Ze),dt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null)dt.setValue(F,"batchingColorTexture",W._colorsTexture,Ze)}let Wn=X.morphAttributes;if(Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)He.update(W,X,sn);if(Ui||Le.receiveShadow!==W.receiveShadow)Le.receiveShadow=W.receiveShadow,dt.setValue(F,"receiveShadow",W.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null)Xt.envMapIntensity.value=D.environmentIntensity;if(Xt.dfgLUT!==void 0)Xt.dfgLUT.value=P_();if(Ui){if(dt.setValue(F,"toneMappingExposure",A.toneMappingExposure),Le.needsLights)_g(Xt,ts);if(me&&H.fog===!0)te.refreshFogUniforms(Xt,me);if(te.refreshMaterialUniforms(Xt,H,Oe,Ue,T.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let St=v,Bt=0;for(let ii of T.state.lightProbeGridArray){if(ii.texture===null)continue;St.textures[Bt]=ii.texture,St.min[Bt]=ii.boundingBox.min,St.max[Bt]=ii.boundingBox.max,St.resolution[Bt]=ii.resolution,St.intensity[Bt]=ii.intensity,Bt++}for(let ii in St)St[ii].length=Bt;Xt.probesSH.value=St.textures,Xt.probesMin.value=St.min,Xt.probesMax.value=St.max,Xt.probesResolution.value=St.resolution,Xt.probesIntensity.value=St.intensity}Aa.upload(F,hd(Le),Xt,Ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)Aa.upload(F,hd(Le),Xt,Ze),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)dt.setValue(F,"center",W.center);if(dt.setValue(F,"modelViewMatrix",W.modelViewMatrix),dt.setValue(F,"normalMatrix",W.normalMatrix),dt.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let St=H.uniformsGroups;for(let Bt=0,ii=St.length;Bt<ii;Bt++){let fd=St[Bt];ve.update(fd,sn),ve.bind(fd,sn)}}return sn}function _g(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Mg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,D,X){let H=qe.get(w);if(H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;qe.get(w.texture).__webglTexture=D,qe.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let X=qe.get(w);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,X=0){k=w,V=D,q=X;let H=null,W=!1,me=!1;if(w){let ge=qe.get(w);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,ge.__webglFramebuffer),Y.copy(w.viewport),Ae.copy(w.scissor),Me=w.scissorTest,fe.viewport(Y),fe.scissor(Ae),fe.setScissorTest(Me),j=-1;return}else if(ge.__webglFramebuffer===void 0)Ze.setupRenderTarget(w);else if(ge.__hasExternalTextures)Ze.rebindTextures(w,qe.get(w.texture).__webglTexture,qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ye=w.depthTexture;if(ge.__boundDepthTexture!==Ye){if(Ye!==null&&qe.has(Ye)&&(w.width!==Ye.image.width||w.height!==Ye.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(w)}}let we=w.texture;if(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)me=!0;let Ge=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Ge[D]))H=Ge[D][X];else H=Ge[D];W=!0}else if(w.samples>0&&Ze.useMultisampledRTT(w)===!1)H=qe.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))H=Ge[X];else H=Ge;Y.copy(w.viewport),Ae.copy(w.scissor),Me=w.scissorTest}else Y.copy(Qe).multiplyScalar(Oe).round(),Ae.copy(Ve).multiplyScalar(Oe).round(),Me=lt;if(X!==0)H=B;if(fe.bindFramebuffer(F.FRAMEBUFFER,H))fe.drawBuffers(w,H);if(fe.viewport(Y),fe.scissor(Ae),fe.setScissorTest(Me),W){let ge=qe.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ge.__webglTexture,X)}else if(me){let ge=D;for(let we=0;we<w.textures.length;we++){let Ge=qe.get(w.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Ge.__webglTexture,X,ge)}}else if(w!==null&&X!==0){let ge=qe.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,X)}j=-1};function dd(w){let D=qe.get(w);if(D.__readFormat!==w.format||D.__readType!==w.type)D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=Lt.textureFormatReadable(w.format),D.__typeReadable=Lt.textureTypeReadable(w.type);return D}if(this.readRenderTargetPixels=function(w,D,X,H,W,me,Pe,ge=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0)we=we[Pe];if(Array.isArray(we))we=we[0];if(we){let Ge=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,we);try{let Ye=w.textures[ge],{format:at,type:Ne}=Ye;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ge);let rt=dd(Ye);if(rt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=w.width-H&&(X>=0&&X<=w.height-W))F.readPixels(D,X,H,W,ie.convert(at),ie.convert(Ne),me)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,D,X,H,W,me,Pe,ge=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0)we=we[Pe];if(Array.isArray(we))we=we[0];if(we)if(D>=0&&D<=w.width-H&&(X>=0&&X<=w.height-W)){let Ge=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,we);let Ye=w.textures[ge],{format:at,type:Ne}=Ye;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ge);let rt=dd(Ye);if(rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(D,X,H,W,ie.convert(at),ie.convert(Ne),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);let bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await sp(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(It),F.deleteSync(bt),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,X=0){let H=Math.pow(2,-X),W=Math.floor(w.image.width*H),me=Math.floor(w.image.height*H),Pe=D!==null?D.x:0,ge=D!==null?D.y:0;Ze.setTexture2D(w,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Pe,ge,W,me),fe.unbindTexture()},this.copyTextureToTexture=function(w,D,X=null,H=null,W=0,me=0){let Pe,ge,we,Ge,Ye,at,Ne,rt,It,bt=w.isCompressedTexture?w.mipmaps[me]:w.image;if(X!==null)Pe=X.max.x-X.min.x,ge=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Ge=X.min.x,Ye=X.min.y,at=X.isBox3?X.min.z:0;else{let dt=Math.pow(2,-W);if(Pe=Math.floor(w.width*dt),ge=Math.floor(w.height*dt),w.isDataArrayTexture)we=bt.depth;else if(w.isData3DTexture)we=Math.floor(bt.depth*dt);else we=1;Ge=0,Ye=0,at=0}if(H!==null)Ne=H.x,rt=H.y,It=H.z;else Ne=0,rt=0,It=0;let xt=ie.convert(D.format),nn=ie.convert(D.type),Le;if(D.isData3DTexture)Ze.setTexture3D(D,0),Le=F.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)Ze.setTexture2DArray(D,0),Le=F.TEXTURE_2D_ARRAY;else Ze.setTexture2D(D,0),Le=F.TEXTURE_2D;fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let fn=fe.getParameter(F.UNPACK_ROW_LENGTH),pt=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),es=fe.getParameter(F.UNPACK_SKIP_PIXELS),sn=fe.getParameter(F.UNPACK_SKIP_ROWS),Ya=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,bt.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),fe.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let Ui=w.isDataArrayTexture||w.isData3DTexture,ts=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let dt=qe.get(w),Xt=qe.get(D),Wn=qe.get(dt.__renderTarget),St=qe.get(Xt.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Wn.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Bt=0;Bt<we;Bt++){if(Ui)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(w).__webglTexture,W,at+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,me,It+Bt);F.blitFramebuffer(Ge,Ye,Ge+Pe,Ye+ge,Ne,rt,Ne+Pe,rt+ge,F.DEPTH_BUFFER_BIT,F.NEAREST)}fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||qe.has(w)){let dt=qe.get(w),Xt=qe.get(D);fe.bindFramebuffer(F.READ_FRAMEBUFFER,L),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let Wn=0;Wn<we;Wn++){if(Ui)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,W,at+Wn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,W);if(ts)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.__webglTexture,me,It+Wn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xt.__webglTexture,me);if(W!==0)F.blitFramebuffer(Ge,Ye,Ge+Pe,Ye+ge,Ne,rt,Ne+Pe,rt+ge,F.COLOR_BUFFER_BIT,F.NEAREST);else if(ts)F.copyTexSubImage3D(Le,me,Ne,rt,It+Wn,Ge,Ye,Pe,ge);else F.copyTexSubImage2D(Le,me,Ne,rt,Ge,Ye,Pe,ge)}fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ts)if(w.isDataTexture||w.isData3DTexture)F.texSubImage3D(Le,me,Ne,rt,It,Pe,ge,we,xt,nn,bt.data);else if(D.isCompressedArrayTexture)F.compressedTexSubImage3D(Le,me,Ne,rt,It,bt.width,bt.height,we,xt,bt.data);else F.texSubImage3D(Le,me,Ne,rt,It,Pe,ge,we,xt,nn,bt);else if(w.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,me,Ne,rt,Pe,ge,xt,nn,bt.data);else if(w.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,me,Ne,rt,bt.width,bt.height,xt,bt.data);else F.texSubImage2D(F.TEXTURE_2D,me,Ne,rt,Pe,ge,xt,nn,bt);if(fe.pixelStorei(F.UNPACK_ROW_LENGTH,fn),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,es),fe.pixelStorei(F.UNPACK_SKIP_ROWS,sn),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,Ya),me===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)F.generateMipmap(Le);fe.unbindTexture()},this.initRenderTarget=function(w){if(qe.get(w).__webglFramebuffer===void 0)Ze.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ze.setTextureCube(w,0);else if(w.isData3DTexture)Ze.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ze.setTexture2DArray(w,0);else Ze.setTexture2D(w,0);fe.unbindTexture()},this.resetState=function(){V=0,q=0,k=null,fe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ih}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}async function L_(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=(c*a.width+h)*4,d=s+(c*t+h)*4;i[d]=l[u],i[d+1]=l[u+1],i[d+2]=l[u+2],i[d+3]=n?l[u+t*4]:255}}async function N_(e,t,n){let i=await fetch(e);if(!i.ok||!i.body)throw Error(`${e} fehlt`);let s=new Uint8Array(t),r=i.body.getReader(),a=0;for(;;){let{done:o,value:l}=await r.read();if(o)break;if(a+l.length>t)throw Error(`${e} passt nicht zur Liste`);s.set(l,a),a+=l.length,n(a/t)}if(a!==t)throw Error(`${e} ist unvollständig`);return s}async function fu(e,t,n,i,s=()=>{}){let r=await(await fetch(`${e}${t}.json`)).json(),a=await N_(`${e}${t}.bin`,r.size,(p)=>s(p*0.7)),o=await new Response(new Blob([a.subarray(0,r.geo[0])]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(o.byteLength!==r.geo[1])throw Error(`${t}.bin ist beschädigt`);let l=Object.keys(r.tex),c=l.reduce((p,_)=>p+r.tex[_].files.length,0),h=0,u={},d=[];for(let p of l){let _=r.tex[p],v=p==="big"&&n?_.size/2:_.size;if(!_.files.length)continue;let b=new Uint8Array(v*v*4*_.files.length),T=new xr(b,v,v,_.files.length);T.colorSpace=mr,T.wrapS=T.wrapT=Oo,T.magFilter=$t,T.minFilter=Xi,T.generateMipmaps=!0,T.anisotropy=i,u[p]=T,_.files.forEach((E,x)=>d.push(()=>L_(new Blob([a.subarray(E[0],E[0]+E[1])],{type:"image/webp"}),v,p!=="ground",b,v*v*4*x).then(()=>s(0.7+ ++h/c*0.3))))}await Promise.all(Array.from({length:4},async()=>{for(let p=d.shift();p;p=d.shift())await p()}));for(let p in u)u[p].needsUpdate=!0;let f={},g={},y=new DataView(o),m=r.stride;for(let[p,_]of Object.entries(r.models))if(f[p]=_.parts.map((v)=>{let b=v.v[1],T=new Uint16Array(b*4),E=new Int8Array(b*4),x=new Float32Array(b*3),M=new Uint8Array(b*4);for(let P=0;P<b;P++){let C=(v.v[0]+P)*m;for(let B=0;B<3;B++)T[P*4+B]=y.getUint16(C+B*2,!0),E[P*4+B]=y.getInt8(C+8+B);x[P*3]=Cs.fromHalfFloat(y.getUint16(C+12,!0)),x[P*3+1]=Cs.fromHalfFloat(y.getUint16(C+14,!0)),x[P*3+2]=y.getUint8(C+18)/255,M[P*4]=y.getUint8(C+7),M[P*4+1]=y.getUint8(C+11),M[P*4+2]=y.getUint8(C+16),M[P*4+3]=y.getUint8(C+17)+4*Math.round(y.getUint8(C+6)/255*63)}let A=new At;return A.setAttribute("position",new Et(T,4,!0)),A.setAttribute("normal",new Et(E,4,!0)),A.setAttribute("aUv",new Et(x,3)),A.setAttribute("aInf",new Et(M,4)),A.setIndex(new Et(new Uint16Array(o,r.off[1]+v.i[0]*2,v.i[1]).slice(),1)),{g:A,low:v.l?new Et(new Uint16Array(o,v.l[0],v.l[1]).slice(),1):null,tex:u[v.arr]}}),_.a&&_.bones){let v=_.a[1],b=_.bones*3,T=new ui(new Uint16Array(o,r.off[2]+_.a[0]*2,b*v*4).slice(),b,v,Pn,Fn);T.needsUpdate=!0,g[p]=T}return{models:r.models,geo:f,bones:g,tex:u}}function pu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Jn(e,t,n){let i=(d,f)=>{let g=Math.imul(d,374761393)+Math.imul(f,668265263)+Math.imul(n|0,1274126177);return g=Math.imul(g^g>>>13,1274126177),((g^g>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=i(s,r)+(i(s+1,r)-i(s,r))*l,u=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return h+(u-h)*c}function U_(e,t,n){let i=e<=2?0:e<=4?1:2,s=(gi[n]??gi[ns]).size[i],r=s/gi[0].size[i],a=pu(t),o=new Uint8Array(s*s),l=new Uint8Array(s*s),c=[],h=s/2,u=(L,U)=>U*s+L,d=(L,U)=>L>=1&&U>=1&&L<s-1&&U<s-1,f=(L,U,V)=>{let q=Math.floor(U),k=Math.floor(V);if(!d(q,k)||l[u(q,k)]||o[u(q,k)])return!1;return l[u(q,k)]=1,c.push({t:L,x:q,y:k}),!0},g=s*0.36,y=a()*Math.PI*2,m=[],p=[];for(let L=0;L<e;L++){let U=y+L/e*Math.PI*2;p.push(U),m.push({x:Math.round(h+Math.cos(U)*g),y:Math.round(h+Math.sin(U)*g)})}let _=s*(0.2+a()*0.06);for(let L=0;L<e;L++){let U=y+(L+0.5)/e*Math.PI*2,V=h+Math.cos(U)*_,q=h+Math.sin(U)*_,k=(e<=2?6:4)*r;for(let j=1;j<s-1;j++)for(let G=1;G<s-1;G++)if(Math.hypot(G-V,j-q)+(Jn(G/3,j/3,t+5)-0.5)*3.5<k)o[u(G,j)]=1}let v=a()<0.5?1:-1,b=Array.from({length:80},()=>a());for(let L=0;L<e;L++){let U=m[L],V=(k,j)=>{let G=p[L]+Math.PI+j*v;return[U.x+Math.cos(G)*k,U.y+Math.sin(G)*k]},q=(k,j,G,Y,Ae,Me)=>{let[ee,re]=V(j,G),Re=0;for(let Ue=0;Re<Y&&Ue<Y*6;Ue++){let Oe=Math.sqrt(Ue)*Ae,ye=Ue*2.4+b[Me]*6;if(f(k,ee+Math.cos(ye)*Oe,re+Math.sin(ye)*Oe))Re++}};q("bush",7,1,6,0.75,0),q("mine",8,-0.9,3,0.75,1),q("mine",15,0.25,4,0.75,2),q("bush",14,-0.6,5,0.75,3),q("tree",9.5,2.2,26,0.6,4),q("tree",10.5,-2.3,26,0.6,5),q("tree",14,1.4,22,0.62,6)}let T=Math.round((r-1)*8),E=[];for(let L=0;L<T;L++)for(let U=0;U<12;U++){let V=s*(0.17+a()*0.27),q=(a()-0.5)*(Math.PI*2/e),k=a()*6,j=p.map((G)=>({x:h+Math.cos(G+q)*V,y:h+Math.sin(G+q)*V}));if(j.some((G)=>m.some((Y)=>Math.hypot(Y.x-G.x,Y.y-G.y)<18)||c.some((Y)=>Y.t!=="tree"&&Math.hypot(Y.x-G.x,Y.y-G.y)<8)||o[u(Math.floor(G.x),Math.floor(G.y))]))continue;for(let G of j)for(let Y=0;Y<(L%3===1?6:4);Y++)f(L%3===1?"bush":"mine",G.x+Math.cos(k+Y*2.4)*Math.sqrt(Y)*0.8,G.y+Math.sin(k+Y*2.4)*Math.sqrt(Y)*0.8);E.push(j);break}let x=e<=2?6:10;for(let L=0;L<x;L++){let U=L/x*Math.PI*2+y;f("mine",h+Math.cos(U)*4.5,h+Math.sin(U)*4.5)}for(let L=1;L<s-1;L++)for(let U=1;U<s-1;U++){if(Math.hypot(U-h,L-h)<8)continue;if(m.some((k)=>Math.hypot(U-k.x,L-k.y)<12.5))continue;if(E.some((k)=>k.some((j)=>Math.hypot(U-j.x,L-j.y)<4.5)))continue;let V=Jn(U/6.5,L/6.5,t)*0.7+Jn(U/2.5,L/2.5,t+9)*0.3,q=Math.min(U,L,s-1-U,s-1-L)<3?0.14:0;if(V+q>0.63&&a()<0.86)f("tree",U,L);else if(a()<0.006)f("tree",U,L)}let M=new Uint8Array(s*s),A=[u(Math.floor(h),Math.floor(h))];M[A[0]]=1;while(A.length){let L=A.pop(),U=L%s,V=L/s|0;for(let[q,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let j=U+q,G=V+k;if(!d(j,G))continue;let Y=u(j,G);if(M[Y]||l[Y]||o[Y])continue;M[Y]=1,A.push(Y)}}if(m.some((L)=>!M[u(L.x,L.y)]))return null;let P=(L)=>{for(let U=-4;U<=4;U++)for(let V=-4;V<=4;V++){let q=Math.floor(L.x)+U,k=Math.floor(L.y)+V;if(d(q,k)&&M[u(q,k)])return!0}return!1},C=E.filter((L)=>!L.every(P)).flat(),B=C.length?c.filter((L)=>L.t==="tree"||!C.some((U)=>Math.hypot(L.x+0.5-U.x,L.y+0.5-U.y)<3.5)):c;return{size:s,seed:t,terrain:o,nodes:B,starts:m}}function sm(e,t,n=ns){for(let i=0;i<50;i++){let s=U_(Math.max(2,e),t+i*7919>>>0,n);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var mu=2,rm=10;class gu{size;block;g;stamp;closed;from;run=0;failed=!1;work=0;pass=0;force=!1;heap=[];cost=[];constructor(e,t){this.size=e;this.block=t;let n=e*e;this.g=new Float32Array(n),this.stamp=new Uint32Array(n),this.closed=new Uint32Array(n),this.from=new Int32Array(n)}push(e,t){let{heap:n,cost:i}=this,s=n.length;n.push(e),i.push(t);while(s>0){let r=s-1>>1;if(i[r]<=t)break;n[s]=n[r],i[s]=i[r],s=r}n[s]=e,i[s]=t}pop(){let{heap:e,cost:t}=this,n=e[0],i=e.pop(),s=t.pop(),r=e.length;if(r>0){let a=0;for(;;){let o=a*2+1;if(o>=r)break;if(o+1<r&&t[o+1]<t[o])o++;if(t[o]>=s)break;e[a]=e[o],t[a]=t[o],a=o}e[a]=i,t[a]=s}return n}solid(e){let t=this.block[e];return t!==0&&t!==this.pass&&!(this.force&&t>=2&&t!==this.pass+10-2)}breach(e,t,n,i){this.force=!0;let s=this.find(e,t,n,i,!0);if(this.force=!1,this.failed)return-1;for(let r of s){let a=Math.floor(r.y)*this.size+Math.floor(r.x),o=this.block[a];if(o>=2&&o!==i)return a}return-1}enclosed(e,t,n){let{size:i,stamp:s}=this,r=++this.run,a=[],o=(l,c)=>{let h=c*i+l;if(l<0||c<0||l>=i||c>=i||this.solid(h)||s[h]===r)return;s[h]=r,a.push(h)};for(let l=n.y0;l<=n.y1;l++)for(let c=n.x0;c<=n.x1;c++)o(c,l);for(let l=0;l<a.length;l++){if(a.length>250)return!1;let c=a[l]%i,h=a[l]/i|0;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){if(Math.abs(c+d-e)<=1&&Math.abs(h+u-t)<=1)return!1;o(c+d,h+u)}}return!0}find(e,t,n,i=0,s=!1){let{size:r,block:a,g:o,stamp:l,closed:c,from:h}=this;this.pass=i;let u=this.enclosed(e,t,n)?1200:1/0,d=++this.run;this.heap.length=0,this.cost.length=0;let f=(v,b)=>{let T=v<n.x0?n.x0-v:v>n.x1?v-n.x1:0,E=b<n.y0?n.y0-b:b>n.y1?b-n.y1:0;return T>E?T+E*0.414:E+T*0.414},g=t*r+e;o[g]=0,l[g]=d,h[g]=-1,this.push(g,f(e,t));let y=g,m=f(e,t),p=-1;while(this.heap.length){let v=this.pop();if(c[v]===d)continue;c[v]=d,this.work++;let b=v%r,T=v/r|0,E=f(b,T);if(E<m)m=E,y=v;else if(--u<0)break;if(E===0&&!this.solid(v)){p=v;break}for(let x=-1;x<=1;x++)for(let M=-1;M<=1;M++){if(!M&&!x)continue;let A=b+M,P=T+x;if(A<0||P<0||A>=r||P>=r)continue;let C=P*r+A;if(c[C]===d||this.solid(C))continue;if(M&&x&&(this.solid(T*r+A)||this.solid(P*r+b)))continue;let B=o[v]+(M&&x?1.414:1)+(this.force&&a[C]>=2&&a[C]!==i?14:0);if(l[C]===d&&o[C]<=B)continue;o[C]=B,l[C]=d,h[C]=v,this.push(C,B+f(A,P))}}if(this.failed=p<0,p<0)p=y;let _=[];for(let v=p;v!==-1&&v!==g;v=h[v])_.push({x:v%r+0.5,y:(v/r|0)+0.5});if(_.reverse(),s)return _;return this.smooth(e+0.5,t+0.5,_)}clear(e,t,n,i,s=this.pass){this.pass=s;let r=n-e,a=i-t,o=Math.hypot(r,a);if(o<0.01)return!0;let l=Math.ceil(o/0.3),c=-a/o*0.28,h=r/o*0.28;for(let u=0;u<=l;u++){let d=e+r*u/l,f=t+a*u/l;if(this.solid((f+h|0)*this.size+(d+c|0)))return!1;if(this.solid((f-h|0)*this.size+(d-c|0)))return!1}return!0}smooth(e,t,n){let i=[],s=0;while(s<n.length){let r=s;while(r+1<n.length&&r-s<24&&this.clear(e,t,n[r+1].x,n[r+1].y))r++;i.push(n[r]),e=n[r].x,t=n[r].y,s=r+1}return i}}var Is=4,xu=0.95;class yu{tick=0;map;players;ents=new Map;units=[];buildings=[];nodes=[];gifts=[];occ;block;vis;explored;events=[];gone=[];winner=-1;winReason="";finder;nextId=1;rand;cells;cw;pathBudget=0;built=0;shots=[];flames=[];nextGift=yd;rates={food:100,wood:100};eco;mv;peace;constructor(e,t,n=Ur,i=ns){let s=Di[n]??Di[Ur];this.eco=s.eco,this.mv=s.move,this.peace=s.peace,this.map=sm(e.length,t,i),this.rand=pu(t^1540483477);let r=this.map.size*this.map.size;this.occ=new Int32Array(r),this.block=new Uint8Array(r),this.vis=e.map(()=>new Uint8Array(r)),this.explored=e.map(()=>new Uint8Array(r)),this.finder=new gu(this.map.size,this.block),this.cw=Math.ceil(this.map.size/Is),this.cells=Array.from({length:this.cw*this.cw},()=>[]);let a=this.map.size;for(let o=0;o<r;o++){let l=o%a,c=o/a|0;if(this.map.terrain[o]||l===0||c===0||l===a-1||c===a-1)this.block[o]=1}for(let o of this.map.nodes){let l={k:2,id:this.nextId++,t:o.t,o:-1,x:o.x+0.5,y:o.y+0.5,tx:o.x,ty:o.y,amt:Fi[o.t].amount,workers:0,hp:1};this.ents.set(l.id,l),this.nodes.push(l),this.occ[o.y*a+o.x]=l.id,this.block[o.y*a+o.x]=1}this.players=e.map((o,l)=>({...o,i:l,food:200,wood:200,gold:100,age:1,path:[],faction:o.faction??0,mod:Hr(o.faction??0,[]),pop:0,cap:0,...Object.fromEntries(is.map((c)=>[c,0])),alive:!0,bell:!1,hurtAt:-999,stats:{gathered:0,kills:0,lost:0,gifts:0}})),this.players.forEach((o,l)=>{let c=this.map.starts[l],h=this.addBuilding("tc",l,c.x-2,c.y-2,1),u=a/2,d=Math.atan2(u-c.y,u-c.x);for(let f=0;f<5;f++){let g=d+(f-2)*0.35;this.addUnit("villager",l,c.x+Math.cos(g)*3.6,c.y+Math.sin(g)*3.6)}this.addUnit("scout",l,c.x+Math.cos(d)*5,c.y+Math.sin(d)*5)}),this.rebucket(),this.countPop(),this.vision()}get time(){return this.tick/_n}ally(e,t){return e>=0&&t>=0&&this.players[e].team===this.players[t].team}enemy(e,t){return this.time>=this.peace&&e>=0&&t>=0&&this.players[e].team!==this.players[t].team}unit(e){let t=this.ents.get(e);return t?.k===0?t:void 0}building(e){let t=this.ents.get(e);return t?.k===1?t:void 0}node(e){let t=this.ents.get(e);return t?.k===2?t:void 0}canPay(e,t){return e.food>=(t.food??0)&&e.wood>=(t.wood??0)&&e.gold>=(t.gold??0)}pay(e,t,n=1){e.food-=(t.food??0)*n,e.wood-=(t.wood??0)*n,e.gold-=(t.gold??0)*n}say(e,...t){this.events.push({to:e,d:t})}free(e,t,n=0){let i=this.map.size;if(e<0||t<0||e>=i||t>=i)return!1;let s=this.block[t*i+e];return s===0||s===n}pass(e){return mu+this.players[e].team}might(e){return 1+gd*(this.players[e].age-1)}unitHp(e,t){let n=this.players[t],i=Te[e];return i.hp*this.might(t)*eo(n.mod,"hp",e)*(i.mounted&&e!=="scout"?1+0.12*n.horses:1)}buildingHp(e,t){let n=this.players[t];return Fe[e].hp*this.might(t)*n.mod.buildHp*(e==="wall"||e==="gate"?Ka.wall[n.walls]*n.mod.fortHp:e==="tower"?Ka.tower[n.towers]*n.mod.fortHp:e==="castle"?Ka.castle[n.castles]*n.mod.fortHp:1)}refit(e){for(let t of[...this.units,...this.buildings])if(t.o===e){let n=t.k===0?this.unitHp(t.t,e):this.buildingHp(t.t,e);t.hp*=n/t.mhp,t.mhp=n}}reach(e,t){return Te[e].range+(Te[e].projectile==="arrow"?0.5*this.players[t].arrows:0)}carryCap(e){return Qa+4*this.players[e].cart}gap(e,t){if(t.k===1||t.k===2){let n=t.k===1?t.size:1,i=Math.max(t.tx-e.x,0,e.x-t.tx-n),s=Math.max(t.ty-e.y,0,e.y-t.ty-n);return Math.hypot(i,s)}return Math.max(0,Math.hypot(t.x-e.x,t.y-e.y)-0.35)}nearestFree(e,t,n=0){let i=Math.floor(e),s=Math.floor(t);if(this.free(i,s,n))return{x:e,y:t};for(let r=1;r<14;r++){let a=null,o=1e9;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(c),Math.abs(l))!==r||!this.free(i+c,s+l,n))continue;let h=Math.hypot(i+c+0.5-e,s+l+0.5-t);if(h<o)o=h,a={x:i+c+0.5,y:s+l+0.5}}if(a)return a}return{x:e,y:t}}addUnit(e,t,n,i){let s=this.nearestFree(n,i,this.pass(t)),r=this.unitHp(e,t),a={k:0,id:this.nextId++,t:e,o:t,x:s.x,y:s.y,hp:r,mhp:r,order:"idle",target:0,gx:s.x,gy:s.y,path:null,px:-1,py:-1,cd:0,dir:this.rand()*6.28,anim:0,carry:0,ck:"food",job:null,back:!1,inside:0,hx:s.x,hy:s.y,lx:s.x,ly:s.y,stuck:0,tries:0,saved:0,savedJob:null,breach:0,hold:!1,home:0,seen:0,burn:0,burnBy:-1};return this.ents.set(a.id,a),this.units.push(a),a}addBuilding(e,t,n,i,s){let r=Fe[e],a=this.buildingHp(e,t),o={k:1,id:this.nextId++,t:e,o:t,tx:n,ty:i,size:r.size,x:n+r.size/2,y:i+r.size/2,hp:a*(s>=1?1:0.1),mhp:a,prog:s,queue:[],rally:null,rallyRes:null,auto:null,cd:0,builders:0,workers:0,since:this.time,held:0,burn:0,burnBy:-1};this.ents.set(o.id,o),this.buildings.push(o);let l=this.map.size;for(let c=i;c<i+r.size;c++)for(let h=n;h<n+r.size;h++)this.occ[c*l+h]=o.id;if(!r.walkable&&(s>=1||e!=="wall"&&e!=="gate"))this.shut(o);return o}shut(e,t=!1){let n=this.map.size,i=this.players[e.o].team,s=t?1:e.t==="wall"?rm+i:e.t==="gate"?mu+i:1;this.built++;for(let r=e.ty;r<e.ty+e.size;r++)for(let a=e.tx;a<e.tx+e.size;a++)this.block[r*n+a]=s;for(let r of this.units){if(r.inside||r.x<e.tx||r.y<e.ty||r.x>=e.tx+e.size||r.y>=e.ty+e.size||this.free(Math.floor(r.x),Math.floor(r.y),this.pass(r.o)))continue;let a=this.nearestFree(r.x,r.y,this.pass(r.o));r.x=a.x,r.y=a.y,r.path=null,r.px=-1}}canPlace(e,t,n,i){let s=Fe[t].size,r=this.map.size;for(let a=i;a<i+s;a++)for(let o=n;o<n+s;o++){if(o<1||a<1||o>=r-1||a>=r-1)return!1;let l=a*r+o,c=this.occ[l];if(this.map.terrain[l]||!this.explored[e][l])return!1;if(c){let h=t==="gate"?this.building(c):void 0;if(!h||h.t!=="wall"||h.o!==e)return!1}}return!0}command(e,t){let n=this.players[e];if(!n||!n.alive||this.winner>=0)return;let i=(a)=>{if(!Array.isArray(a))return[];let o=[];for(let l of a.slice(0,120)){let c=this.unit(Number(l));if(c&&c.o===e&&!c.inside&&!o.includes(c))o.push(c)}return o},s=(a)=>{let o=this.building(Number(a));return o&&o.o===e?o:void 0},r=(a)=>typeof a==="number"&&Number.isFinite(a)?Math.max(1,Math.min(this.map.size-1.01,a)):this.map.size/2;switch(t.c){case"move":this.groupMove(i(t.ids),r(t.x),r(t.y),!t.force);break;case"retreat":{let a=i(t.ids);if(!a.length)break;let o=this.nearestOwn(e,a[0].x,a[0].y,(l)=>l.t==="tc");if(o){let l=Math.atan2(this.map.size/2-o.y,this.map.size/2-o.x);this.groupMove(a,o.x+Math.cos(l)*4.5,o.y+Math.sin(l)*4.5,!1)}break}case"target":this.orderTarget(e,i(t.ids),Number(t.id));break;case"job":{if(!["food","wood","gold"].includes(t.r))break;this.countWorkers();for(let a of i(t.ids))if(a.t==="villager")this.assignJob(a,t.r);break}case"place":{let a=Object.hasOwn(Fe,t.b)?Fe[t.b]:null,o=i(t.ids).filter((d)=>d.t==="villager"),l=Math.floor(Number(t.x)),c=Math.floor(Number(t.y));if(!a||!o.length||n.age<a.age||!Number.isFinite(l+c))break;if(!this.canPlace(e,t.b,l,c)){this.say(e,"warn","Hier ist kein Platz");break}if(a.size===1&&t.b==="wall"){this.layWall(e,o,[[l,c]]);break}let h=Kt(t.b,n.mod,n.walls);if(!this.canPay(n,h)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,h);let u=this.putUp(t.b,e,l,c);for(let d of o)this.startBuild(d,u);break}case"wall":{let a=i(t.ids).filter((l)=>l.t==="villager"),o=[t.x0,t.y0,t.x1,t.y1].map((l)=>Math.floor(r(l)));this.layWall(e,a,Hs(o[0],o[1],o[2],o[3]));break}case"ring":{let a=i(t.ids).filter((h)=>h.t==="villager"),o=a.length?this.nearestOwn(e,a[0].x,a[0].y,(h)=>h.t==="tc"&&h.prog>=1):null;if(!o)break;let{gates:l,walls:c}=ja(o.x,o.y);this.layWall(e,a,c,l);break}case"eject":{let a=s(t.id);if(a){for(let o of this.units)if(o.inside===a.id)this.release(o)}break}case"hold":for(let a of i(t.ids))if(a.hold=!!t.on,a.hold&&a.order==="idle")a.hx=a.x,a.hy=a.y;break;case"trade":{if(t.r!=="food"&&t.r!=="wood"||!this.buildings.some((o)=>o.o===e&&o.t==="market"&&o.prog>=1))break;let a=this.rates[t.r];if(t.buy){let o=no(a,n.mod);if(n.gold<o){this.say(e,"warn","Nicht genug Gold");break}n.gold-=o,n[t.r]+=ki}else{if(n[t.r]<ki){this.say(e,"warn","Nicht genug Rohstoffe");break}n[t.r]-=ki,n.gold+=to(a,n.mod)}this.rates[t.r]=Math.max(25,Math.min(400,a*(t.buy?1.05:0.95)));break}case"train":{let a=s(t.id),o=Object.hasOwn(Te,t.u)?Te[t.u]:null;if(!a||!o||a.prog<1||!ss(a.t,n.faction).includes(t.u)||n.age<si(t.u,n.faction)||a.queue.length>=10)break;let l=Vn(t.u,n.mod);if(!this.canPay(n,l)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,l),a.queue.push({u:t.u,left:o.time,total:o.time});break}case"tech":{let a=s(t.id),o=Object.hasOwn(Jt,t.k)?Jt[t.k]:null;if(!a||!o||a.prog<1||!o.at.includes(a.t))break;let l=o.levels[this.techLevel(n,t.k)];if(!l||n.age<l.age||this.researching(e,t.k))break;let c=Oi(t.k,this.techLevel(n,t.k),n.mod);if(!this.canPay(n,c)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,c);let h=t.k==="age"?Ws(n.age+1,n.faction):[];a.queue.push({tech:t.k,left:l.time,total:l.time,path:h.includes(t.path)?t.path:h[0]});break}case"cancel":{let a=s(t.id),o=a?.queue[Number(t.i)];if(!a||!o)break;a.queue.splice(Number(t.i),1),this.pay(n,o.u?Vn(o.u,n.mod):Oi(o.tech,this.techLevel(n,o.tech),n.mod),-1);break}case"rally":{let a=s(t.id);if(!a||!Fe[a.t].trains)break;a.rally={x:r(t.x),y:r(t.y),n:Number(t.n)||0},a.rallyRes=null;break}case"rallyRes":{let a=s(t.id);if(a&&a.t==="tc")a.rallyRes=["food","wood","gold"].includes(t.r)?t.r:null,a.rally=null;break}case"auto":{let a=s(t.id);if(a)a.auto=t.u&&ss(a.t,n.faction).includes(t.u)?t.u:null;break}case"bell":this.ringBell(n);break;case"del":{let a=s(t.id);if(!a)break;if(a.prog<1)this.pay(n,Kt(a.t,n.mod,n.walls),-1);else if(a.t==="tc"&&this.buildings.filter((o)=>o.o===e&&o.t==="tc").length<2)break;this.kill(a,-1);break}case"resign":this.defeat(n);break}}putUp(e,t,n,i){let s=Fe[e].size,r=this.map.size,a=!1;if(e==="gate")for(let l=i;l<i+s;l++)for(let c=n;c<n+s;c++){let h=this.building(this.occ[l*r+c]);if(h)a||=h.prog>=1,this.kill(h,-1,!0)}let o=this.addBuilding(e,t,n,i,0);if(a)this.shut(o,!0);return o}layWall(e,t,n,i=[]){let s=this.players[e],r=[];if(!t.length)return;let a=this.buildings.filter((h)=>h.o===e&&h.t==="wall").length,o=!1,l=!1,c=(h,u,d)=>{if(!this.canPlace(e,h,u,d)||h==="gate"&&this.building(this.occ[d*this.map.size+u])?.t==="gate")return;let f=Kt(h,s.mod,s.walls);if(h==="wall"&&a>=Za){l=!0;return}if(!this.canPay(s,f)){o=!0;return}if(this.pay(s,f),h==="wall")a++;r.push(this.putUp(h,e,u,d))};for(let[h,u]of i)if(!o)c("gate",h,u);for(let[h,u]of n)if(!o&&!l)c("wall",h,u);if(l)this.say(e,"warn","Mehr Mauern gehen nicht");else if(o)this.say(e,"warn",r.length?`Rohstoffe reichen nur für ${r.length} Teile`:"Nicht genug Rohstoffe");else if(!r.length)this.say(e,"warn","Hier fehlt nichts mehr");for(let h of t){let u=this.nextSite(h,r);if(u)this.startBuild(h,u)}}nextSite(e,t){let n=new Set(this.units.filter((r)=>r!==e&&r.o===e.o&&r.order==="build").map((r)=>r.target)),i=null,s=1e9;for(let r of t){let a=Math.hypot(r.x-e.x,r.y-e.y)+(n.has(r.id)?40:0);if(a<s)s=a,i=r}return i}techLevel(e,t){return t==="age"?e.age-1:e[t]}researching(e,t){return this.buildings.some((n)=>n.o===e&&n.queue.some((i)=>i.tech===t))}setOrder(e,t,n=0){if(e.order=t,e.target=n,e.path=null,e.px=-1,e.stuck=0,e.tries=0,e.back=!1,e.breach=0,t!=="gather")e.job=null}groupMove(e,t,n,i){let s=[],r=this.pass(e[0]?.o??0),a=this.nearestFree(t,n,r),o=e.some((l)=>l.t!=="villager")?0.86:0.62;for(let l=0;s.length<e.length&&l<e.length*6+6;l++){let c=Math.sqrt(l)*o,h=l*2.39996,u=a.x+Math.cos(h)*c,d=a.y+Math.sin(h)*c;if(this.free(Math.floor(u),Math.floor(d),r)&&this.finder.clear(a.x,a.y,u,d,r))s.push({x:u,y:d})}e.sort((l,c)=>Math.hypot(l.x-t,l.y-n)-Math.hypot(c.x-t,c.y-n)),e.forEach((l,c)=>{let h=s[c]??a;this.setOrder(l,i&&Te[l.t].military&&l.t!=="scout"?"amove":"move"),l.gx=l.hx=h.x,l.gy=l.hy=h.y})}orderTarget(e,t,n){let i=this.ents.get(n);if(!i)return;if(i.k===3){this.groupMove(t,i.x,i.y,!1);return}if(i.k===2){let s=Fi[i.t].kind;this.countWorkers();for(let a of t){if(a.t!=="villager")continue;let o=this.slots(i)>i.workers?i:this.findNode(s,i.x,i.y,9,e)??i;o.workers++,this.setOrder(a,"gather",o.id),a.job=s}let r=t.filter((a)=>a.t!=="villager");if(r.length)this.groupMove(r,i.x,i.y,!0);return}if(this.time<this.peace&&i.o>=0&&!this.ally(e,i.o))this.say(e,"warn","Noch herrscht Frieden");if(this.enemy(e,i.o)){for(let s of t)this.setOrder(s,"attack",n);return}if(i.k===1&&this.ally(e,i.o)&&(i.t==="market"||i.t==="tc")&&i.prog>=1){for(let s of t)if(s.t==="trader")this.startTrade(s,i)}if(i.k===1&&i.o===e){let s=[],r=i.prog>=1&&!!Fe[i.t].hold;for(let a of t){if(a.t==="trader"&&a.order==="trade")continue;if(r&&a.t!=="villager"&&this.fits(a)){this.setOrder(a,"shelter",i.id),a.saved=0,a.savedJob=null;continue}if(a.t!=="villager"){s.push(a);continue}if(i.prog<1||i.hp<i.mhp)this.startBuild(a,i);else if(i.t==="farm")this.setOrder(a,"gather",i.workers?this.findFarm(a)?.id??i.id:i.id),a.job="food",i.workers++;else if(Fe[i.t].drop&&a.carry>0){let o=a.job??a.ck,l=a.target;this.setOrder(a,"gather",l),a.job=o,a.back=!0}else s.push(a)}if(s.length)this.groupMove(s,i.x,i.y,!0);return}this.groupMove(t.filter((s)=>s.order!=="trade"),i.x,i.y,!0)}fits(e){return!Te[e.t].siege&&e.t!=="elephant"&&e.t!=="trader"}startTrade(e,t){let n=this.buildings.filter((s)=>s.prog>=1&&(s.t==="market"||s.t==="tc")&&this.ally(e.o,s.o)),i=this.building(e.home);if(!i||i.prog<1)i=this.nearestOwn(e.o,e.x,e.y,(s)=>s.t==="market"&&s.prog>=1)??void 0;if(t&&t===i)return;if(!t&&i){let s=i;t=n.filter((r)=>r!==s).sort((r,a)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(r.x-s.x,r.y-s.y))[0]}this.setOrder(e,i&&t?"trade":"idle",t?.id??0),e.home=i?.id??0,e.carry=0,e.hx=e.x,e.hy=e.y}stepTrade(e){let t=this.building(e.target),n=this.building(e.home);if(!t||!n){this.startTrade(e);return}let i=e.back?n:t;if(!this.arrive(e,i))return;if(e.path=null,e.px=-1,!e.back){e.back=!0,e.carry=Qa,e.ck="gold";return}let s=Math.hypot(t.x-n.x,t.y-n.y),r=s*(0.5+s/80)*1.3*this.eco*this.players[e.o].mod.trade,a=this.players[e.o];a.gold+=r,a.stats.gathered+=r,e.back=!1,e.carry=0,this.say(e.o,"earn",Math.round(r),n.x,n.y)}startBuild(e,t){let n=e.job??e.savedJob,i=e.order==="gather"?e.target:e.saved;this.setOrder(e,"build",t.id),e.savedJob=n,e.saved=i}ringBell(e){if(e.bell=!e.bell,e.bell){for(let t of this.units)if(t.o===e.i&&t.t==="villager"&&!t.inside){t.saved=t.order==="gather"?t.target:0,t.savedJob=t.job??(t.order==="build"?t.savedJob:null);let n=this.nearestOwn(e.i,t.x,t.y,(i)=>i.t==="tc"&&i.prog>=1);if(n){let{saved:i,savedJob:s}=t;this.setOrder(t,"shelter",n.id),t.saved=i,t.savedJob=s}}}else for(let t of this.units)if(t.o===e.i&&t.t==="villager"&&(t.inside||t.order==="shelter"))this.release(t);this.say(e.i,"bell",e.bell?1:0)}release(e){if(e.inside){e.inside=0;let i=this.rand()*6.28,s=this.nearestFree(e.x+Math.cos(i)*0.3,e.y+Math.sin(i)*0.3,this.pass(e.o));e.x=s.x,e.y=s.y}let{saved:t,savedJob:n}=e;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,n)e.order="gather",e.job=n,e.target=t,e.back=e.carry>0}slots(e){return e.k===1?1:e.t==="tree"?2:e.t==="bush"?4:5}countWorkers(){for(let e of this.nodes)e.workers=0;for(let e of this.buildings)e.workers=0,e.held=0;for(let e of this.units){if(e.inside){let n=this.building(e.inside);if(n)n.held++;continue}if(e.order!=="gather"||!e.target)continue;let t=this.ents.get(e.target);if(t&&(t.k===1||t.k===2))t.workers++}}findNode(e,t,n,i,s){let r=null,a=i,o=this.map.size,l=this.explored[s];for(let c of this.nodes){if(Fi[c.t].kind!==e||c.workers>=this.slots(c))continue;let h=Math.hypot(c.x-t,c.y-n);if(h>=a||!l[c.ty*o+c.tx])continue;if(!this.free(c.tx+1,c.ty)&&!this.free(c.tx-1,c.ty)&&!this.free(c.tx,c.ty+1)&&!this.free(c.tx,c.ty-1))continue;a=h,r=c}return r}findFarm(e){let t=null,n=30;for(let i of this.buildings){if(i.o!==e.o||i.t!=="farm"||i.prog<1||i.workers>0)continue;let s=Math.hypot(i.x-e.x,i.y-e.y);if(s<n)n=s,t=i}return t}nearestOwn(e,t,n,i){let s=null,r=1e9;for(let a of this.buildings){if(a.o!==e||!i(a))continue;let o=Math.hypot(a.x-t,a.y-n)-a.size/2;if(o<r)r=o,s=a}return s}assignJob(e,t){let n=this.nearestOwn(e.o,e.x,e.y,(o)=>!!Fe[o.t].drop&&o.prog>=1),i=null,s=1e9;for(let o of this.buildings){if(o.o!==e.o||!Fe[o.t].drop||o.prog<1)continue;let l=this.findNode(t,o.x,o.y,16,e.o);if(!l)continue;let c=Math.hypot(l.x-o.x,l.y-o.y)*2+Math.hypot(l.x-e.x,l.y-e.y)*0.5;if(c<s)s=c,i=l}if(t==="food"){let o=this.findFarm(e);if(o&&(!i||s>26))i=o}if(i??=this.findNode(t,n?.x??e.x,n?.y??e.y,60,e.o),!i)return!1;let{carry:r,ck:a}=e;return this.setOrder(e,"gather",i.id),e.job=t,e.back=r>=Qa*0.5&&a!==t,i.workers++,!0}rebucket(){for(let e of this.cells)e.length=0;for(let e of this.units)if(!e.inside)this.cells[(e.y/Is|0)*this.cw+(e.x/Is|0)].push(e)}near(e,t,n,i){let s=Math.max(0,(e-n)/Is|0),r=Math.min(this.cw-1,(e+n)/Is|0),a=Math.max(0,(t-n)/Is|0),o=Math.min(this.cw-1,(t+n)/Is|0);for(let l=a;l<=o;l++)for(let c=s;c<=r;c++)for(let h of this.cells[l*this.cw+c])i(h)}acquire(e,t){let n=null,i=1e9,s=!!Te[e.t].siege,r=e.t==="ram",a=this.vis[e.o],o=this.map.size;this.near(e.x,e.y,t,(l)=>{if(r||!this.enemy(e.o,l.o)||l.hp<=0)return;let c=Math.hypot(l.x-e.x,l.y-e.y);if(c>t||!a[(l.y|0)*o+(l.x|0)])return;let h=c+(Te[l.t].military?0:1.5)+(s?5:0)-(Te[e.t].bonus[l.t]??1)*0.6;if(h<i)i=h,n=l});for(let l of this.buildings){let c=l.t==="wall"||l.t==="gate";if(!this.enemy(e.o,l.o)||c&&!s)continue;let h=this.gap(e,l);if(h>t)continue;let u=h+(s?0:7)+(c?6:l.t==="farm"?5:l.t==="castle"||l.t==="tower"||l.t==="tc"||l.t==="wonder"?-1:0);if(u<i)i=u,n=l}return n}walk(e,t,n,i,s){if(e.anim=1,!e.path||Math.abs(e.px-n)>0.9||Math.abs(e.py-i)>0.9)if(this.pathBudget<=0||this.finder.work>9000){if(!e.path)return!1}else{this.pathBudget--,e.px=n,e.py=i,e.seen=this.built;let c=this.pass(e.o);if(s&&this.finder.clear(e.x,e.y,n,i,c))e.path=[{x:n,y:i}];else{if(e.path=this.finder.find(Math.floor(e.x),Math.floor(e.y),t,c),this.finder.failed&&Te[e.t].military&&e.t!=="scout"&&(e.order==="amove"||e.order==="attack")&&this.time>=this.peace){let h=this.finder.breach(Math.floor(e.x),Math.floor(e.y),t,c),u=h>=0?this.building(this.occ[h]):void 0;if(u&&this.enemy(e.o,u.o))return e.breach=u.id,e.path=null,!1}if(s&&e.path.length){let h=e.path[e.path.length-1];if(Math.floor(h.x)===Math.floor(n)&&Math.floor(h.y)===Math.floor(i))h.x=n,h.y=i}}}if(!e.path)return!1;let r=this.players[e.o],a=this.pass(e.o),o=this.free(Math.floor(e.x),Math.floor(e.y),a),l=Te[e.t].speed*this.mv*mi*(e.t==="villager"?1+r.tools*0.04+r.cart*0.06:Te[e.t].mounted?1+r.horses*0.06:1)*(Te[e.t].military?r.mod.march:1);while(l>0&&e.path.length){let c=e.path[0],h=c.x-e.x,u=c.y-e.y,d=Math.hypot(h,u);if(d>0.02)e.dir=Math.atan2(u,h);let f=d<=l?1:l/d,g=e.x+h*f,y=e.y+u*f;if(o&&e.seen!==this.built&&!this.free(Math.floor(g),Math.floor(y),a))return e.path=null,!1;if(e.x=g,e.y=y,f===1)l-=d,e.path.shift();else l=0}if(++e.stuck>=12){let c=Math.hypot(e.x-e.lx,e.y-e.ly);if(e.lx=e.x,e.ly=e.y,e.stuck=0,c<0.25&&e.path.length){if(e.path=null,++e.tries>3)return e.tries=0,!0}else e.tries=0}if(e.path&&e.path.length===0)return e.path=null,!0;return!1}walkTo(e,t){if(t.k===1||t.k===2){let s=t.k===1?t.size:1,r=t.k===1&&Fe[t.t].walkable?0:1;return this.walk(e,{x0:t.tx-r,y0:t.ty-r,x1:t.tx+s-1+r,y1:t.ty+s-1+r},t.x,t.y,!1)}let n=Math.floor(t.x),i=Math.floor(t.y);return this.walk(e,{x0:n,y0:i,x1:n,y1:i},t.x,t.y,!0)}arrive(e,t){return this.gap(e,t)<=xu||this.walkTo(e,t)&&this.gap(e,t)<=1.45}separate(){for(let e of this.units){if(e.inside||e.anim!==1&&e.anim!==0&&e.t==="villager")continue;let t=0,n=0,i=Te[e.t].siege||e.t==="elephant"||e.t==="trader"?0.98:Te[e.t].mounted?0.8:e.t==="villager"?0.58:0.82;if(this.near(e.x,e.y,1,(f)=>{if(f===e||e.order==="gather"&&f.order==="gather")return;let g=e.x-f.x,y=e.y-f.y,m=Math.hypot(g,y);if(m>=i)return;if(m<0.01)g=e.id*7%5-2.1,y=e.id*3%5-2.1,m=Math.hypot(g,y);let p=(i-m)*0.28;t+=g/m*p,n+=y/m*p}),!t&&!n)continue;let s=Math.hypot(t,n),r=Math.min(s,0.16)/s,a=e.x+t*r,o=e.y+n*r,l=this.pass(e.o),c=Math.floor(e.x),h=Math.floor(e.y),u=Math.floor(a),d=Math.floor(o);if(this.free(u,d,l)&&(c===u||h===d||this.free(c,d,l)&&this.free(u,h,l)))e.x=a,e.y=o}}hurt(e,t,n){if(e.k===2||e.k===3||e.hp<=0)return;let i=this.players[e.o];if(e.hp-=t,this.time-i.hurtAt>14&&n>=0)this.say(e.o,"alarm",Math.round(e.x),Math.round(e.y),e.k===0&&Te[e.t].military?1:0);if(n>=0)i.hurtAt=this.time;if(e.hp<=0)this.kill(e,n)}strike(e,t,n,i){let s=this.players[t],r=n;if(e!=="building"){let a=Te[e];r*=this.might(t)*(1+0.14*s.weapons)*(a.projectile==="arrow"?1+0.08*s.arrows:1)*(a.siege?1+0.3*s.siege:1),r*=eo(s.mod,"dmg",e),r*=i.k===1?a.bonus.building??1:i.k===0?a.bonus[i.t]??(e==="ram"?0.2:1):1}if(i.k===0){let a=Te[i.t];if(r-=e==="building"||Te[e].projectile==="arrow"?a.pierce:a.armor,a.military)r*=1-0.1*this.players[i.o].armor}return Math.max(1,r)}shoot(e,t,n,i,s){let r=this.players[t.o],a=e!=="building"&&Te[e].projectile==="boulder",o=a?r.blaze>0:r.fire>0&&e!=="skirm",l=Math.hypot(n.x-t.x,n.y-t.y),c=a?0.5+l*0.11:0.12+l*0.055;this.shots.push({at:this.time+c,from:t.id,o:t.o,ut:e,target:n.id,x:n.x,y:n.y,dmg:i,splash:s,burn:o?a?Br.boulder:Br.arrow:0}),this.events.push({to:-1,see:!0,d:["shot",t.x,t.y,n.x,n.y,(a?zs.stone:0)+(o?zs.fire:0),c]})}hail(e,t,n){let i=this.players[e.o].volley;if(i&&t.k===0)this.near(t.x,t.y,3,(s)=>{if(!i||s===t||s.hp<=0||!this.enemy(e.o,s.o)||Math.hypot(s.x-t.x,s.y-t.y)>3)return;i--,this.shoot(e.t,e,s,n*0.6,0)})}ignite(e,t,n){if(e.k!==0&&e.k!==1)return;if(e.k===1&&(e.t==="wonder"||e.prog<0.1))return;e.burn=Math.max(e.burn,n),e.burnBy=t}smoulder(){this.flames=this.flames.filter((t)=>t.until>this.time);for(let t of this.flames)this.near(t.x,t.y,t.r,(n)=>{if(this.enemy(t.o,n.o)&&n.hp>0&&Math.hypot(n.x-t.x,n.y-t.y)<=t.r)this.hurt(n,kr.ground*0.5,t.o)});for(let t of[...this.units])if(t.burn>0&&t.hp>0){if(t.burn-=0.5,!t.inside)this.hurt(t,kr.unit*0.5,t.burnBy)}for(let t of[...this.buildings])if(t.burn>0&&t.hp>0){t.burn-=0.5;let n=this.players[t.o],i=t.t==="castle"||(t.t==="tower"?n.towers>0:(t.t==="wall"||t.t==="gate")&&n.walls>0);this.hurt(t,(i?kr.stone:kr.building)*this.might(t.burnBy)*0.5,t.burnBy)}}fight(e,t){let n=Te[e.t],i=this.gap(e,t),s=n.projectile?this.reach(e.t,e.o):0.85+n.range;if(i<=s){if(e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=6,e.cd<=0)if(e.cd=n.cd,n.projectile){if(this.shoot(e.t,e,t,n.atk,n.splash??0),n.projectile==="arrow")this.hail(e,t,n.atk)}else{if(n.splash&&t.k===0)this.near(t.x,t.y,n.splash,(r)=>{if(r!==t&&r.hp>0&&this.enemy(e.o,r.o)&&Math.hypot(r.x-t.x,r.y-t.y)<=n.splash)this.hurt(r,this.strike(e.t,e.o,n.atk*0.5,r),e.o)});this.hurt(t,this.strike(e.t,e.o,n.atk,t),e.o)}}else if(this.walkTo(e,t)&&this.gap(e,t)>s+0.6){if(e.breach===t.id){e.breach=0;return}if(e.order==="attack")this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;else e.target=0}}kill(e,t,n=!1){if(!this.ents.has(e.id))return;e.hp=0,this.ents.delete(e.id);let i=this.players[e.o];if(t>=0&&t!==e.o)this.players[t].stats.kills++,i.stats.lost++;if(e.k===0){this.units.splice(this.units.indexOf(e),1),this.events.push({to:-1,see:!0,d:["die",e.t,e.x,e.y,e.o]});return}this.buildings.splice(this.buildings.indexOf(e),1);let s=this.map.size;for(let r=e.ty;r<e.ty+e.size;r++)for(let a=e.tx;a<e.tx+e.size;a++)if(this.occ[r*s+a]===e.id)this.occ[r*s+a]=0,this.block[r*s+a]=0;for(let r of e.queue)this.pay(i,r.u?Vn(r.u,i.mod):Oi(r.tech,this.techLevel(i,r.tech),i.mod),-1);for(let r of this.units)if(r.inside===e.id)this.release(r);if(!n)this.events.push({to:-1,see:!0,d:["fall",e.t,e.x,e.y,e.size]});if(e.t==="wonder"&&e.prog>=1)this.say(-1,"news",`Der Weihnachtsbaum von ${i.name} ist gefallen!`);if(e.t==="tc"&&i.alive&&!this.buildings.some((r)=>r.o===e.o&&r.t==="tc"&&r.prog>=1))this.defeat(i,t)}defeat(e,t=-1){if(!e.alive)return;e.alive=!1,this.say(-1,"news",t>=0?`${this.players[t].name} hat ${e.name} besiegt!`:`${e.name} hat aufgegeben`),this.say(e.i,"lost",0);for(let i of[...this.units,...this.buildings])if(i.o===e.i)this.kill(i,-1);let n=new Set(this.players.filter((i)=>i.alive).map((i)=>i.team));if(n.size<=1)this.win([...n][0]??e.team,"Alle gegnerischen Rathäuser sind gefallen")}win(e,t){if(this.winner>=0)return;this.winner=e,this.winReason=t,this.say(-1,"win",e,t)}stepUnit(e){if(e.cd>0)e.cd-=mi*this.mv;if(e.inside){if(e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+e.mhp*0.015*mi);return}let t=Te[e.t];if(e.anim=0,e.breach){let n=this.building(e.breach);if(!n||!this.enemy(e.o,n.o)||e.order!=="amove"&&e.order!=="attack")e.breach=0,e.path=null,e.px=-1;else{if(e.order==="amove"&&(this.tick+e.id)%4===0){let s=this.acquire(e,t.projectile?this.reach(e.t,e.o):2.2);e.target=s?.k===0?s.id:0}let i=e.order==="amove"&&e.target?this.unit(e.target):void 0;this.fight(e,i&&this.gap(e,i)<=(t.projectile?this.reach(e.t,e.o):0.85+t.range)?i:n);return}}switch(e.order){case"move":if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break;case"amove":{if((this.tick+e.id)%4===0||e.target&&!this.ents.has(e.target))e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0;if(n)this.fight(e,n);else if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break}case"attack":{let n=this.ents.get(e.target),i=n&&(n.k===1||this.vis[e.o][(n.y|0)*this.map.size+(n.x|0)]);if(n&&i)this.fight(e,n);else this.setOrder(e,t.military?"amove":"idle"),e.gx=e.hx=e.x,e.gy=e.hy=e.y;break}case"idle":{if(e.t==="healer"){this.stepHeal(e);break}if(!t.military||e.t==="scout")break;if((this.tick+e.id)%5===0)e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0,i=Math.hypot(e.x-e.hx,e.y-e.hy);if(n&&e.hold&&this.gap(e,n)>(t.projectile?this.reach(e.t,e.o):0.85+t.range)){e.target=0;break}if(n&&i<11)this.fight(e,n);else if(i>1.6){let{hx:s,hy:r}=e;this.setOrder(e,i>6?"move":"amove"),e.gx=s,e.gy=r}break}case"gather":this.stepGather(e);break;case"build":this.stepBuild(e);break;case"trade":this.stepTrade(e);break;case"shelter":{let n=this.building(e.target);if(!n){this.release(e);break}if(this.arrive(e,n)){if(n.held<(Fe[n.t].hold??0))n.held++,e.inside=n.id,e.path=null;else if(e.t!=="villager")this.say(e.o,"warn","Hier ist kein Platz mehr"),this.release(e)}break}}}stepHeal(e){if(!e.target||(this.tick+e.id)%6===0){let i=0,s=1e9;this.near(e.x,e.y,9,(r)=>{if(r===e||!this.ally(e.o,r.o)||r.hp>=r.mhp*0.97||Te[r.t].siege)return;let a=Math.hypot(r.x-e.x,r.y-e.y),o=a+r.hp/r.mhp*6+(Te[r.t].military?0:4);if(a<9&&o<s)s=o,i=r.id}),e.target=i}let t=e.target?this.unit(e.target):void 0,n=Math.hypot(e.x-e.hx,e.y-e.hy);if(!t||t.inside||t.hp>=t.mhp||n>12){if(e.target=0,n>1.6){let{hx:i,hy:s}=e;this.setOrder(e,"move"),e.gx=i,e.gy=s}return}if(this.gap(e,t)>Te.healer.range){this.walkTo(e,t);return}if(e.path=null,e.px=-1,e.anim=6,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.cd>0)return;e.cd=Te.healer.cd,t.hp=Math.min(t.mhp,t.hp+Te.healer.atk*this.might(e.o)*(1+this.players[e.o].medicine)*this.players[e.o].mod.heal),this.events.push({to:-1,see:!0,d:["heal",0,t.x,t.y]})}spot(e){let t=Math.floor(e.gx),n=Math.floor(e.gy);return{x0:t,y0:n,x1:t,y1:n}}stepGather(e){let t=this.players[e.o];if(e.back){let l=this.nearestOwn(e.o,e.x,e.y,(c)=>!!Fe[c.t].drop&&c.prog>=1);if(!l){this.setOrder(e,"idle");return}if(this.arrive(e,l))t[e.ck]+=e.carry,t.stats.gathered+=e.carry,e.carry=0,e.back=!1,e.path=null,e.px=-1;else return}let n=this.ents.get(e.target);if(!n||n.k===1&&(n.t!=="farm"||n.o!==e.o)||n.k===0||n.k===3||n.workers>this.slots(n)&&this.gap(e,n)>1.2){let l=e.job;if(!l){this.setOrder(e,"idle");return}let c=this.findNode(l,e.x,e.y,13,e.o)??(l==="food"?this.findFarm(e):null);if(c)e.target=c.id,c.workers++,e.path=null,e.px=-1,n=c;else if(e.carry>0){e.back=!0,e.target=0;return}else if(!this.assignJob(e,l)){this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;return}else return}let s=n,r=s.k===2?Fi[s.t].kind:"food";if((s.k===1?Math.max(Math.abs(e.x-s.x),Math.abs(e.y-s.y))-0.9:this.gap(e,s)-xu)>0){if(!this.walkTo(e,s))return;if(s.k===1||this.gap(e,s)>1.45){if(this.gap(e,s)>1.1)e.target=0;return}}if(e.path=null,e.px=-1,e.ck!==r)e.ck=r,e.carry=0;e.dir=s.k===1?e.dir+0.012:Math.atan2(s.y-e.y,s.x-e.x),e.anim=s.k===1||s.t==="bush"?3:s.t==="tree"?2:4;let o=(s.k===1?ql.farm:ql[r])*(1+0.15*t.tools)*(s.k===1?(1+0.2*t.plough)*t.mod.farm:t.mod[r])*this.eco*mi;if(e.carry+=o,s.k===2){if(s.amt-=o,s.amt<=0)this.removeNode(s)}if(e.carry>=this.carryCap(e.o))e.carry=this.carryCap(e.o),e.back=!0}removeNode(e){this.ents.delete(e.id),this.nodes.splice(this.nodes.indexOf(e),1);let t=e.ty*this.map.size+e.tx;this.occ[t]=0,this.block[t]=0,this.gone.push(e.id)}stepBuild(e){let t=this.building(e.target);if(!t||t.prog>=1&&t.hp>=t.mhp){this.afterBuild(e,t);return}if(this.gap(e,t)>xu){if(!this.walkTo(e,t))return;if(this.gap(e,t)>1.45){this.afterBuild(e,void 0);return}}if(e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=5,t.builders++,t.burn>0)t.burn=Math.max(0,t.burn-mi*2);let n=(t.builders===1?1:0.6)*this.players[t.o].mod.build*this.eco*mi/Fe[t.t].time;if(t.prog<1){if(t.prog+=n,t.hp=Math.min(t.mhp,t.hp+t.mhp*0.9*n),t.prog>=1)this.complete(t)}else t.hp=Math.min(t.mhp,t.hp+t.mhp*n*0.7)}complete(e){if(e.prog=1,e.since=this.time,e.t==="wall"||e.t==="gate")this.shut(e);if(e.t!=="wall")this.say(e.o,"built",e.t,e.x,e.y);if(e.t==="wonder")this.say(-1,"wonder",e.o,e.x,e.y)}afterBuild(e,t){let{saved:n,savedJob:i}=e,s=t?.x??e.x,r=t?.y??e.y;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,e.saved=0,e.savedJob=null,t?.t==="farm"&&t.workers===0){t.workers++,e.order="gather",e.target=t.id,e.job="food";return}let a=this.nextSite(e,this.buildings.filter((o)=>o.o===e.o&&o.prog<1&&Math.hypot(o.x-s,o.y-r)<(o.t==="wall"||o.t==="gate"?34:12)));if(a){e.order="build",e.target=a.id,e.saved=n,e.savedJob=i;return}if(t&&(t.t==="depot"||t.t==="tc")){let o=null,l=8;for(let c of["gold","wood","food"]){let h=this.findNode(c,t.x,t.y,l,e.o);if(h)o=h,l=Math.hypot(h.x-t.x,h.y-t.y)}if(o){o.workers++,e.order="gather",e.target=o.id,e.job=Fi[o.t].kind;return}}if(i)e.order="gather",e.target=n,e.job=i}stepBuilding(e){let t=Fe[e.t],n=this.players[e.o];if(e.builders=0,e.prog<1)return;if(t.atk&&t.range){if(e.cd-=mi,e.cd<=0){let s=t.range+n.arrows*0.5+(e.t==="tower"?n.towers*0.6:e.t==="castle"?n.castles*0.7:0),r=s+e.size/2,a=[];if(this.near(e.x,e.y,r,(o)=>{if(!this.enemy(e.o,o.o))return;let l=Math.hypot(o.x-e.x,o.y-e.y);if(l<r)a.push([l,o])}),a.length){a.sort((h,u)=>h[0]-u[0]),e.cd=1.7;let o=1+(e.t==="tower"?e.held:e.t==="castle"?2+n.castles+Math.floor(e.held/2):Math.min(6,Math.floor(e.held/2)))+(e.t==="tc"?0:n.volley*2),l=n.volley?Math.min(a.length,1+n.volley*2):1,c=t.atk+n.age+n.arrows*1.5+(e.t==="tower"?pd[n.towers]:e.t==="castle"?md[n.castles]:0);for(let h=0;h<o;h++)this.shoot("building",{id:e.id,x:e.x,y:e.y,o:e.o},a[h%l][1],c,0)}else e.cd=0.3}}if(!e.queue.length&&e.auto&&this.canPay(n,Vn(e.auto,n.mod))&&n.age>=si(e.auto,n.faction)&&n.pop<n.cap){let s=Te[e.auto];this.pay(n,Vn(e.auto,n.mod)),e.queue.push({u:e.auto,left:s.time,total:s.time})}if(e.t==="tc"&&this.tick%200===0&&n.food<Te.villager.cost.food&&!e.queue.length&&!this.units.some((s)=>s.o===e.o&&s.t==="villager"))this.spawn(e,"villager"),this.say(e.o,"news","Ein Flüchtling schließt sich deinem Dorf an");let i=e.queue[0];if(!i)return;if(i.left>0)i.left-=mi*this.eco*(i.u&&Te[i.u].military?n.mod.train:1);if(i.left>0)return;if(i.u){if(n.pop+Te[i.u].pop>n.cap){if(this.tick%100===0)this.say(e.o,"warn",n.cap>=Bs?"Höchstgrenze erreicht":"Kein Platz mehr: Baue Häuser!");return}this.spawn(e,i.u)}else if(i.tech)if(i.tech==="age"){if(n.age++,i.path)n.path.push(i.path),n.mod=Hr(n.faction,n.path),this.say(e.o,"path",i.path);this.refit(e.o),this.say(-1,"age",e.o,n.age,`${n.name} erreicht die ${Mn[n.age]}`)}else{n[i.tech]++,this.refit(e.o);let s=Jt[i.tech].names?.[n[i.tech]-1];this.say(e.o,"tech",s?`Fertig: ${s}`:`${Jt[i.tech].name} verbessert`,i.tech)}e.queue.shift()}spawn(e,t){let n=e.rally?.x??this.map.size/2,i=e.rally?.y??this.map.size/2,s=Math.atan2(i-e.y,n-e.x),r=this.addUnit(t,e.o,e.x+Math.cos(s)*(e.size*0.72+0.4),e.y+Math.sin(s)*(e.size*0.72+0.4));if(this.players[e.o].pop+=Te[t].pop,t==="trader"){r.home=e.id,this.startTrade(r);return}if(t==="villager"&&e.rallyRes){this.assignJob(r,e.rallyRes);return}if(e.rally){let a=e.rally.n?this.ents.get(e.rally.n):void 0;if(a)this.orderTarget(e.o,[r],a.id);else if(e.rally.n&&t==="villager"&&this.findNode("wood",e.rally.x,e.rally.y,6,e.o))this.orderTarget(e.o,[r],this.findNode("wood",e.rally.x,e.rally.y,6,e.o).id);else this.groupMove([r],e.rally.x+(this.rand()-0.5)*1.5,e.rally.y+(this.rand()-0.5)*1.5,!0)}}countPop(){for(let e of this.players)e.pop=0,e.cap=0;for(let e of this.units)this.players[e.o].pop+=Te[e.t].pop;for(let e of this.buildings)if(e.prog>=1)this.players[e.o].cap+=Fe[e.t].pop??0;for(let e of this.players)e.cap=Math.min(Bs,e.cap)}vision(){let e=this.map.size,t=new Map;this.players.forEach((i,s)=>{let r=t.get(i.team);if(r!==void 0)this.vis[s]=this.vis[r],this.explored[s]=this.explored[r];else t.set(i.team,s),this.vis[s].fill(0)});let n=(i,s,r,a)=>{let o=this.vis[i],l=this.explored[i],c=Math.max(0,Math.ceil(r-a-0.5)),h=Math.min(e-1,Math.floor(r+a-0.5));for(let u=c;u<=h;u++){let d=u+0.5-r,f=Math.sqrt(Math.max(0,a*a-d*d)),g=Math.max(0,Math.ceil(s-f-0.5)),y=Math.min(e-1,Math.floor(s+f-0.5));if(y>=g)o.fill(1,u*e+g,u*e+y+1),l.fill(1,u*e+g,u*e+y+1)}};for(let i of this.units)n(i.o,i.x,i.y,Te[i.t].sight);for(let i of this.buildings)if(n(i.o,i.x,i.y,(i.prog<1?3:Fe[i.t].sight)+i.size/2),i.t==="wonder"&&i.prog>=1)this.players.forEach((s,r)=>n(r,i.x,i.y,3))}dropGifts(){let e=this.map.size/2,t=this.rand()*6.28,n=this.players.length<=2?3:4;for(let i=0;i<n;i++){let s=3+this.rand()*this.map.size*0.13,r=t+i/n*6.28,a=this.nearestFree(e+Math.cos(r)*s,e+Math.sin(r)*s),o={k:3,id:this.nextId++,o:-1,x:a.x,y:a.y,until:this.time+bd,hp:1};this.ents.set(o.id,o),this.gifts.push(o)}this.say(-1,"sleigh",e,e,t)}openGift(e,t){let n=this.players[t.o];n.stats.gifts++;let i=90+n.age*30,s=Math.floor(this.rand()*6),r;if(s===0)n.food+=i,r=`${i} Nahrung`;else if(s===1)n.wood+=i,r=`${i} Holz`;else if(s===2)n.gold+=i,r=`${i} Gold`;else if(s===3)n.food+=80,n.wood+=80,n.gold+=80,r="je 80 von allem";else if(s===4&&n.pop<Bs-2){let a=n.age>=3?"knight":"spear";for(let o=0;o<2;o++)this.addUnit(a,t.o,e.x+o*0.6,e.y);r=n.age>=3?"zwei Reitertrupps":"zwei Speertrupps"}else{for(let a of this.units)if(a.o===t.o)a.hp=a.mhp;n.gold+=60,r="Plätzchen: alle geheilt, dazu 60 Gold"}this.say(t.o,"gift",r,e.x,e.y);for(let a of this.players)if(a.i!==t.o)this.say(a.i,"chat",t.o,"hat ein Geschenk geschnappt")}step(){if(this.tick++,this.pathBudget=30,this.finder.work=0,this.winner>=0)return;if(this.peace&&this.tick===this.peace*_n)this.say(-1,"peace");this.countWorkers(),this.rebucket();let e=[...this.units],t=this.tick*7%(e.length||1);for(let i=0;i<e.length;i++){let s=e[(i+t)%e.length];if(s.hp>0)this.stepUnit(s)}this.separate();for(let i of[...this.buildings])if(i.hp>0)this.stepBuilding(i);let n=this.time;if(this.shots.length){let i=this.shots.filter((s)=>s.at<=n);this.shots=this.shots.filter((s)=>s.at>n);for(let s of i){let r=this.ents.get(s.target);if(s.splash){let a=new Set;if(this.near(s.x,s.y,s.splash,(o)=>{if(this.enemy(s.o,o.o)&&Math.hypot(o.x-s.x,o.y-s.y)<=s.splash)a.add(o)}),r?.k===1)a.add(r);for(let o of a)if(this.hurt(o,this.strike(s.ut,s.o,s.dmg*(o.k===0?0.7:1),o),s.o),s.burn)this.ignite(o,s.o,s.burn);if(s.burn)this.flames.push({x:s.x,y:s.y,r:s.splash,o:s.o,until:n+Br.ground}),this.events.push({to:-1,see:!0,d:["fire",0,s.x,s.y,s.splash,Br.ground]})}else if(r&&(r.k===0||r.k===1)&&!(r.k===0&&r.inside)){if(this.hurt(r,this.strike(s.ut,s.o,s.dmg,r),s.o),s.burn)this.ignite(r,s.o,s.burn)}}}if(this.tick%5===0)this.smoulder();if(n>=this.nextGift)this.nextGift=n+vd,this.dropGifts();for(let i of[...this.gifts]){let s=null;if(this.near(i.x,i.y,1,(r)=>{if(!s&&Math.hypot(r.x-i.x,r.y-i.y)<0.95)s=r}),s)this.openGift(i,s);if(s||n>i.until)this.gifts.splice(this.gifts.indexOf(i),1),this.ents.delete(i.id)}for(let i of this.buildings)if(i.t==="wonder"&&i.prog>=1&&n-i.since>=Vs)this.win(this.players[i.o].team,`${this.players[i.o].name} hat den Weihnachtsbaum verteidigt`);if(this.tick%50===0)for(let i of["food","wood"])this.rates[i]+=(100-this.rates[i])*0.012;if(this.countPop(),this.tick%3===0)this.vision()}}var Nn=64,D_=15,am=40,om=11,lm=11,F_=3.5,yl=2,Mr=(e)=>Math.round(e*_n),O_=Mr(8),k_=Mr(2),B_=Mr(2),vu=Mr(25),z_=Mr(1.2),H_=Mr(1.6);class bu{cut=null;field={n:0,seed:0,x:0,y:0,turn:0};ended=-vu;get on(){return!!this.cut}reset(){this.cut=null,this.ended=-vu}step(e){if(e.winner>=0)return this.reset();let t=this.cut;if(!t){let r=e.tick-this.ended;if(r<B_)return;let a=this.charge(e,0)??(r>=vu?this.brawl(e):null);if(a)this.show(e,a);return}let n=e.ents.get(t.id),i;if(n&&!n.inside){t.x=n.x,t.y=n.y;let r=n.anim===6?this.aim(e,n):void 0;if(r)t.met||=e.tick,t.foe=r.o;if(r||n.anim===1)t.busy=e.tick;if(Math.hypot(n.x-this.field.x,n.y-this.field.y)>om)this.move(n);i=e.tick-t.busy>z_||e.tick-t.since>O_||t.met>0&&e.tick-t.met>k_}else t.died||=e.tick,i=e.tick-t.died>H_;if(!i)return;this.cut=null,this.ended=e.tick;let s=this.charge(e,t.id,t.o);if(s)this.show(e,s,!0)}aim(e,t){let n=e.ents.get(t.breach)??e.ents.get(t.target);return n&&n.o>=0&&!e.ally(t.o,n.o)&&t.t!=="healer"?n:void 0}charge(e,t,n=-1){let i=e.map.size,s=(a,o)=>e.vis[a][(o.y|0)*i+(o.x|0)]===1,r=null;for(let a of e.units){if(a.inside||a.anim!==1||a.id===t||!Te[a.t].military||a.t==="scout")continue;let o=Math.cos(a.dir),l=Math.sin(a.dir),c=0,h=0,u=0,d=0,f=null,g=1e9;if(e.near(a.x,a.y,lm,(p)=>{let _=p.x-a.x,v=p.y-a.y,b=Math.hypot(_,v);if(p===a||b>lm||p.inside)return;if(e.ally(a.o,p.o)){if(b<4.5&&o*_+l*v>b*0.85)d++;else if(p.anim===1&&b<5)u++;return}if(b<F_){g=0;return}if(!Te[p.t].military||o*_+l*v<b*0.7||!s(a.o,p)||!s(p.o,a))return;if(c++,p.anim===1&&Math.cos(p.dir)*_+Math.sin(p.dir)*v<-b*0.7)h++;if(b<g)g=b,f=p}),!f||!g)continue;let y=Te[a.t],m=Math.min(h,8)*3+Math.min(c,8)+Math.min(u,6)-d*6+g-(y.projectile?3:0)-(y.siege?8:0)+(n>=0&&a.o!==n?4:0);if(m>(r?.score??-1/0))r={u:a,e:f,score:m}}return r}brawl(e){let t=null;for(let n of e.units){if(n.inside||n.anim!==6||!Te[n.t].military)continue;let i=this.aim(e,n);if(!i)continue;let s=(i.k===0?6:0)-(Te[n.t].siege?4:0);if(s>(t?.score??-1/0))t={u:n,e:i,score:s}}return t}show(e,{u:t,e:n},i=!1){if(!i||Math.hypot(t.x-this.field.x,t.y-this.field.y)>om)this.move(t);this.cut={id:t.id,o:t.o,foe:n.o,ut:t.t,x:t.x,y:t.y,since:e.tick,met:t.anim===6?e.tick:0,busy:e.tick,died:0}}move(e){this.field={n:this.field.n+1,seed:Math.random()*1e6|0,x:Math.floor(e.x),y:Math.floor(e.y),turn:Math.random()*4|0}}frame(e,t,n,i){let s=this.cut;if(!s)return null;let{n:r,seed:a,x:o,y:l,turn:c}=this.field,h=(y,m)=>{let p=y-o,_=m-l;for(let v=0;v<c;v++)[p,_]=[-_,p];return[p+Nn/2,_+Nn/2]},u=(y,m,p=D_)=>Math.hypot(y-s.x,m-s.y)<p,d=[],f=e.units.filter((y)=>!y.inside&&u(y.x,y.y)&&(y.id===s.id||i(y)));if(f.length>am){let y=(m)=>Math.hypot(m.x-s.x,m.y-s.y);f=f.sort((m,p)=>y(m)-y(p)).slice(0,am)}for(let y of f){let m=[...t.get(y.id)],[p,_]=h(y.x,y.y);m[4]=Math.round(p*32),m[5]=Math.round(_*32),m[8]=(m[8]+c*16)%64,d.push(m)}for(let y of e.buildings){if(!u(y.x,y.y)||!i(y))continue;let m=[...t.get(y.id)],[p,_]=h(y.x,y.y),v=Fe[y.t].size/2;m[4]=p-v,m[5]=_-v,d.push(m)}let g=[];for(let y of n){let m=y[0];if(m==="shot"){let[,p,_,v,b,...T]=y;if(u(p,_)||u(v,b))g.push([m,...h(p,_),...h(v,b),...T])}else if(m==="die"||m==="fall"||m==="heal"||m==="fire"){let[,p,_,v,...b]=y;if(u(_,v))g.push([m,p,...h(_,v),...b])}}return{t:"fp",field:r,seed:a,mv:e.mv,hero:s.id,o:s.o,foe:s.foe,ut:s.ut,e:d,v:g}}}var G_=document.body,cm=7000001;class _u{scene;S;tv;canvas;open=!1;field=0;hero=0;ut="spear";at={x:0,z:0,yaw:0};head=null;dt=0;trees=new Map;dead=0;hit=0;hitAt=0;lid=0;red;black;label;constructor(e,t,n,i){this.scene=e;this.S=t;this.tv=n;this.canvas=i;this.red=n.eyes.querySelector(".hit"),this.black=n.eyes.querySelector(".lid"),this.label=n.eyes.querySelector("p")}show(e){let{S:t,scene:n}=this,i=performance.now(),s=!this.open||e.field!==this.field;if(!this.open)this.open=!0,this.tv.eyes.prepend(this.canvas),n.u.uFogOn.value=0;if(s){this.field=e.field;let c=V_(e.seed),h="0".repeat(Nn*Nn),{players:u,stats:d,tick:f}=t;if(t.start({t:"start",mv:e.mv,peace:0,you:-1,size:Nn,terrain:h,nodes:c,starts:[],players:u,explored:"",seed:e.seed}),t.stats=d,t.tick=f,t.lag=yl*(1000/_n)+15,n.seed!==cm)n.loadMap(Nn,h,[],c,cm);else n.plant(c);this.trees=new Map(c.map(([g,,y,m])=>[m*Nn+y,g]))}let r=new Set(e.e.map((c)=>c[0])),a=[...t.units.keys(),...t.buildings.keys()].filter((c)=>!r.has(c)),o=s||a.some((c)=>t.buildings.has(c))||e.e.some((c)=>c[1]===1&&!W_(t,c));t.apply({t:"s",k:t.tick,e:e.e,r:a,n:[],v:[],b:[],pl:t.stats,pause:t.pause},i);let l=(c,h,u)=>{for(let d=Math.floor(h-u);d<=h+u;d++)for(let f=Math.floor(c-u);f<=c+u;f++){let g=this.trees.get(d*Nn+f);if(g!==void 0)this.trees.delete(d*Nn+f),n.removeNode(g)}};if(o)for(let c of t.buildings.values())l(c.x,c.y,c.size/2+0.6);for(let c of t.units.values())l(c.tx+Math.cos(c.tdir)*1.5,c.ty+Math.sin(c.tdir)*1.5,1.4);if(s||e.hero!==this.hero){this.hero=e.hero,this.ut=e.ut,this.dead=this.hit=0,this.lid=1;let c=t.units.get(e.hero),h=t.players[e.o],u=an[h.color];if(c)this.at={x:c.x,z:c.y,yaw:c.dir};this.head=null,this.tv.eyes.style.setProperty("--c",u),this.label.textContent=`${Fr(this.ut,t.stats[e.o]?.[0]??1)} von ${h.name} gegen ${t.players[e.foe]?.name??"?"}`,this.place(1.2,0,0)}return o}event(e){let t=this.S.units.get(this.hero);if(e[0]!=="shot"||!t||Te[this.ut].siege)return!1;let[,n,i,s,r,a,o]=e;if(Math.hypot(n-t.tx,i-t.ty)>0.05)return!1;return this.scene.shoot(n+Math.cos(t.dir)*0.5,i+Math.sin(t.dir)*0.5,s,r,a,o,(this.head?.up??1.2)-0.08),!0}hides(e){return this.open&&Math.hypot(e.x-this.at.x,e.y-this.at.z)<0.4}body(e,t,n,i){if(!this.open||e.id!==this.hero)return!1;let s=Math.atan2(Math.sin(e.dir-this.at.yaw),Math.cos(e.dir-this.at.yaw));this.at.yaw+=s*Math.min(1,this.dt*5),this.at.x=e.x,this.at.z=e.y;let r=this.scene.self(e.t,t,e.x,e.y,this.at.yaw,this.S.players[e.o].color,n,i,this.S.players[e.o].faction),a=this.head??={...r},o=Math.min(1,this.dt*7);return a.ahead+=(r.ahead-a.ahead)*o,a.side+=(r.side-a.side)*o,a.up+=(r.up-a.up)*o,this.place(a.up,this.ut==="elephant"?-0.32:-0.2+e.walk*0.09,0),!0}frame(e,t){if(!this.open)return;this.dt=t;let n=this.S.units.get(this.hero);if(n){if(n.hurt>this.hitAt+900)this.hitAt=n.hurt,this.hit=0.6,this.scene.shake=Math.max(this.scene.shake,0.18)}else{this.dead+=t;let i=Math.min(1,this.dead/0.7)**2,s=this.head?.up??1.2;if(this.hit=Math.max(this.hit,i*0.8),this.dead>0.8)this.lid=Math.min(1,(this.dead-0.8)/0.6);this.place(s+(0.22-s)*i,-0.2+i*0.25,i*1.15)}if(this.hit=Math.max(0,this.hit-t*2.2),!this.dead)this.lid=Math.max(0,this.lid-t*2.5);this.red.style.opacity=this.hit.toFixed(2),this.black.style.opacity=this.lid.toFixed(2)}close(){if(!this.open)return;this.S.units.clear(),this.open=!1,this.hero=0,G_.prepend(this.canvas),this.scene.look(null)}place(e,t,n){let{x:i,z:s,yaw:r}=this.at,a=(this.head?.ahead??0)+0.05,o=this.head?.side??0,l=Math.cos(r),c=Math.sin(r);this.scene.look({x:i+l*a-c*o,z:s+c*a+l*o,h:e,yaw:r,pitch:t,roll:n}),this.scene.placeCamera()}}function W_(e,t){let n=e.buildings.get(t[0]);return!!n&&n.tx===t[4]&&n.ty===t[5]&&n.lvl===t[10]&&Math.floor(n.prog*100+0.5)===t[7]}function V_(e){let t=e%2147483646+1,n=()=>(t=t*16807%2147483647)/2147483647,i=[],s=Nn/2;for(let r=1;r<Nn-1;r++)for(let a=1;a<Nn-1;a++){let o=Math.hypot(a-s,r-s),l=o<9?0:o<17?0.02:0.05+Math.min(0.17,(o-17)*0.016);if(n()<l)i.push([i.length+1,0,a,r])}return i}var Tn={1:{every:60,idle:0.8,vils:8,maxAge:1,ageAt:17,maxArmy:0,firstRaid:1/0,rest:0,army:0,grow:0,towers:0,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},2:{every:45,idle:0.75,vils:12,maxAge:2,ageAt:17,maxArmy:6,firstRaid:900,rest:240,army:3,grow:1,towers:0,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},3:{every:36,idle:0.65,vils:18,maxAge:3,ageAt:15,maxArmy:12,firstRaid:760,rest:150,army:5,grow:2,towers:1,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},4:{every:30,idle:0.55,vils:24,maxAge:5,ageAt:17,maxArmy:1/0,firstRaid:640,rest:0,army:8,grow:3,towers:1,forge:!0,stables:!1,gifts:"scout",walls:!0,castle:!1,traders:2,counter:!1,wonder:!1},5:{every:14,idle:0.1,vils:34,maxAge:5,ageAt:17,maxArmy:1/0,firstRaid:520,rest:0,army:10,grow:5,towers:2,forge:!0,stables:!0,gifts:"army",walls:!0,castle:!0,traders:4,counter:!0,wonder:!0},6:{every:6,idle:0,vils:42,maxAge:5,ageAt:20,maxArmy:1/0,firstRaid:400,rest:0,army:11,grow:8,towers:2,forge:!0,stables:!0,gifts:"army",walls:!0,castle:!0,traders:6,counter:!0,wonder:!0}},Mu=(e)=>e.t==="wall"||e.t==="gate";class vl{g;i;level;wave=0;raiding=!1;raidStart=0;raidEnd=-1/0;target=-1;bellAt=0;scoutLeg=0;ringAt=0;constructor(e,t,n){this.g=e;this.i=t;this.level=n}step(){let e=Tn[this.level],t=this.g,n=t.players[this.i];if(!n.alive||t.winner>=0||(t.tick+this.i*3)%e.every!==0)return;let i=t.units.filter((l)=>l.o===this.i),s=i.filter((l)=>l.t==="villager"&&!l.inside),r=i.filter((l)=>Te[l.t].military&&l.t!=="scout"),a=t.buildings.filter((l)=>l.o===this.i),o=a.find((l)=>l.t==="tc"&&l.prog>=1);if(!o)return;this.economy(n,s,a,o,e.vils),this.build(n,s,a,o),this.train(n,s,r,a,e.vils),this.war(n,r,a,o,e),this.scout(i),this.gifts(r)}count(e,t,n=!1){return e.filter((i)=>i.t===t&&(!n||i.prog>=1)).length}economy(e,t,n,i,s){let r=this.g;r.countWorkers();let a={food:0,wood:0,gold:0};for(let h of t)if(h.order==="gather"&&h.job)a[h.job]++;let l={...e.age===1?{food:0.58,wood:0.38,gold:0.04}:e.age===2?{food:0.48,wood:0.3,gold:0.22}:{food:0.4,wood:0.27,gold:0.33}};for(let h of["food","wood","gold"])if(e[h]>550)l[h]*=0.45;let c=()=>{let h="food",u=-1e9;for(let d of["food","wood","gold"]){let f=l[d]*(t.length+1)-a[d]-Math.max(0,e[d]-500)/120;if(f>u)u=f,h=d}return h};for(let h of t){if(h.order!=="idle")continue;let u=n.find((f)=>f.prog<1&&!Mu(f)&&f.workers+f.builders<2);if(u){r.command(this.i,{c:"target",ids:[h.id],id:u.id});continue}let d=c();if(a[d]++,!r.assignJob(h,d))r.assignJob(h,d==="wood"?"food":"wood")}if(r.tick%40<Tn[this.level].every){let h=c(),u=["food","wood","gold"].filter((d)=>d!==h).sort((d,f)=>a[f]-l[f]*t.length-(a[d]-l[d]*t.length))[0];if(a[u]>l[u]*t.length+2){let d=t.find((f)=>f.job===u&&f.order==="gather"&&f.carry<2);if(d)r.assignJob(d,h)}}}place(e,t,n,i,s,r=1){let a=this.g,o=Fe[e],l=a.players[this.i];if(l.age<o.age||!a.canPay(l,Kt(e,l.mod,l.walls)))return!1;let c=a.map.size,h=null,u=1e9;for(let g=Math.floor(t.y-s);g<=t.y+s;g++)for(let y=Math.floor(t.x-s);y<=t.x+s;y++){let m=y+o.size/2,p=g+o.size/2,_=Math.hypot(m-t.x,p-t.y);if(_<i||_>s||_+(y*7+g*13)%5*0.4>=u||!a.canPlace(this.i,e,y,g))continue;let v=!0;if(e!=="farm")for(let b=g-1;v&&b<=g+o.size;b++)for(let T=y-1;T<=y+o.size;T++){let E=a.occ[b*c+T];if(E&&(e!=="depot"||a.building(E))){v=!1;break}}if(!v)continue;u=_+(y*7+g*13)%5*0.4,h={x:y,y:g}}if(!h)return!1;let d=h,f=n.filter((g)=>g.order!=="build").sort((g,y)=>Math.hypot(g.x-d.x,g.y-d.y)-Math.hypot(y.x-d.x,y.y-d.y)).slice(0,r);if(!f.length)return!1;return a.command(this.i,{c:"place",ids:f.map((g)=>g.id),b:e,x:d.x,y:d.y}),!0}build(e,t,n,i){let s=this.g,r=n.filter((u)=>u.prog<1&&!Mu(u));this.fence(e,t,n,i);for(let u of r)if(!s.units.some((d)=>d.o===this.i&&d.order==="build"&&d.target===u.id)){let d=t.filter((f)=>f.order!=="build").sort((f,g)=>Math.hypot(f.x-u.x,f.y-u.y)-Math.hypot(g.x-u.x,g.y-u.y))[0];if(d)s.command(this.i,{c:"target",ids:[d.id],id:u.id})}if(r.length>=3)return;let a=(u)=>this.count(n,u)>0,o=r.some((u)=>u.t==="house")?8:0;if(e.cap+o<Bs&&e.pop+4+Math.floor(e.pop/10)>e.cap+o){if(this.place("house",i,t,5,13))return}for(let u of["wood","gold","food"]){let d=t.filter((y)=>y.job===u&&y.order==="gather");if(d.length<3)continue;let g=d.map((y)=>s.node(y.target)).filter((y)=>!!y).filter((y)=>!n.some((m)=>Fe[m.t].drop&&Math.hypot(m.x-y.x,m.y-y.y)<5.5+m.size/2));if(g.length>=3){if(this.place("depot",g[0],t,0,4.5))return}}let l=s.nodes.filter((u)=>Fi[u.t].kind==="food"&&Math.hypot(u.x-i.x,u.y-i.y)<17).reduce((u,d)=>u+d.amt,0),c=t.filter((u)=>u.job==="food").length,h=this.count(n,"farm");if(l<700&&h<Math.min(16,c+1)&&r.filter((u)=>u.t==="farm").length<2){if(this.place("farm",i,t,3,9))return}if(e.pop>=12&&!a("barracks")){this.place("barracks",i,t,6,14,2);return}if(e.age>=2&&e.pop>=18&&!a("range")){this.place("range",i,t,6,15,2);return}if(e.age>=2&&e.pop>=20&&!a("smithy")){this.place("smithy",i,t,6,15);return}if(e.age>=2){if(e.age>=3&&!a("stable")){this.place("stable",i,t,6,16,2);return}let u=s.map.size/2,d=Math.atan2(u-i.y,u-i.x);if(e.age>=3&&Tn[this.level].forge&&!a("workshop")){if(this.place("workshop",i,t,6,17,2))return}if(Tn[this.level].traders&&!a("market")&&e.wood>320){if(this.place("market",i,t,7,13))return}if(e.age>=3&&Tn[this.level].castle&&!a("temple")&&e.wood>320){if(this.place("temple",i,t,6,13))return}if(this.count(n,"tower")<Tn[this.level].towers&&e.wood>200){if(this.place("tower",{x:i.x+Math.cos(d)*9,y:i.y+Math.sin(d)*9},t,0,5))return}if(e.wood>450&&this.count(n,"barracks")<2){if(this.place("barracks",i,t,6,17,2))return}if(e.age>=3&&e.wood>450&&this.count(n,"stable")<2&&Tn[this.level].stables){if(this.place("stable",i,t,6,17,2))return}}if(e.age>=4){if(Tn[this.level].castle&&!a("castle")){if(this.place("castle",i,t,6,22,4))return}if(Tn[this.level].wonder&&e.age>=Gs&&!a("wonder")&&s.time*s.eco>1150)this.place("wonder",i,t,6,24,6)}}fence(e,t,n,i){let s=this.g;if(!Tn[this.level].walls||t.length<14)return;let r=n.filter((l)=>Mu(l)&&l.prog<1),a=t.filter((l)=>l.order==="build"&&r.some((c)=>c.id===l.target)),o=t.filter((l)=>l.order!=="build"&&l.carry<5).sort((l,c)=>Math.hypot(l.x-i.x,l.y-i.y)-Math.hypot(c.x-i.x,c.y-i.y));if(r.length){if(a.length<2&&o.length){let l=o[0],c=r.sort((h,u)=>Math.hypot(h.x-l.x,h.y-l.y)-Math.hypot(u.x-l.x,u.y-l.y))[0];s.command(this.i,{c:"target",ids:[l.id],id:c.id})}return}if(e.age<2||this.raiding||e.wood<(this.ringAt?300:380)||this.ringAt&&s.time-this.ringAt<150||n.filter((l)=>l.t==="wall").length>Za*0.6)return;this.ringAt=s.time,s.command(this.i,{c:"ring",ids:o.slice(0,3).map((l)=>l.id)})}foes(){let e=this.g,t={horse:0,shot:0,foot:0},n=e.vis[this.i],i=e.map.size;for(let s of e.units){if(!Te[s.t].military||s.t==="scout"||!e.enemy(this.i,s.o)||!n[(s.y|0)*i+(s.x|0)])continue;if(Te[s.t].mounted||s.t==="elephant")t.horse++;else if(Te[s.t].projectile==="arrow")t.shot++;else t.foot++}return t}choose(e,t,n){let i=(o)=>n.filter((l)=>l.t===o).length,s=Tn[this.level].counter?this.foes():{horse:0,shot:0,foot:0},r=Math.max(s.horse,s.shot,s.foot),a=(o)=>t.age>=si(o,t.faction);switch(e.t){case"barracks":return!a("sword")||r>2&&s.horse===r||i("spear")<=i("sword")?"spear":"sword";case"range":return r>2&&s.shot===r?"skirm":a("crossbow")&&(s.horse>2||i("crossbow")<i("archer"))?"crossbow":"archer";case"stable":return ss("stable",t.faction).includes("elephant")&&a("elephant")&&i("elephant")*3<i("knight")+1?"elephant":a("horsearcher")&&i("horsearcher")*2<i("knight")?"horsearcher":"knight";case"workshop":return i("ram")<3?"ram":a("catapult")&&i("catapult")<4?"catapult":null;case"castle":return i("elephant")<6?"elephant":null;default:return null}}train(e,t,n,i,s){let r=this.g,a=Tn[this.level];if(a.idle&&(r.tick*7+this.i*13)%100<a.idle*100)return;let o=r.units.filter((u)=>u.o===this.i&&u.t==="villager").length,l=Math.min([0,a.ageAt,22,25,28][e.age]??99,s-1),c=e.age<Math.min(a.maxAge,Gs)&&o>=l&&!r.researching(this.i,"age")&&(n.length>=4||e.age===1),h=n.length+i.reduce((u,d)=>u+(d.t==="tc"?0:d.queue.length),0);for(let u of i){if(u.prog<1)continue;if(u.t==="tc"){if(c){let f=Ws(e.age+1,e.faction);r.command(this.i,{c:"tech",id:u.id,k:"age",path:f[(this.i+e.age+r.map.seed)%f.length]})}if(u.queue.length<1&&o<s&&e.food>=50&&!(c&&o>l+3))r.command(this.i,{c:"train",id:u.id,u:"villager"})}if(u.t!=="tc"&&!u.queue.length&&(!c||e.food>600))for(let f of Object.keys(Jt)){if(f==="age"||!Jt[f].at.includes(u.t)||f!=="tools"&&!a.forge||r.researching(this.i,f))continue;let g=r.techLevel(e,f),y=Jt[f].levels[g],m=f==="tools"||f==="plough"||f==="cart"||n.length>5;if(y&&e.age>=y.age&&m&&r.canPay(e,Oi(f,g,e.mod))){r.command(this.i,{c:"tech",id:u.id,k:f});break}}if(u.t==="market"){for(let g of["food","wood"])if(e[g]>900&&r.rates[g]>55)r.command(this.i,{c:"trade",r:g,buy:!1});else if(e[g]<60&&e.gold>600)r.command(this.i,{c:"trade",r:g,buy:!0});if(r.units.filter((g)=>g.o===this.i&&g.t==="trader").length<a.traders&&!c&&!u.queue.length&&e.pop<e.cap&&e.wood>250)r.command(this.i,{c:"train",id:u.id,u:"trader"})}if(u.t==="temple"&&!u.queue.length&&e.gold>250&&r.units.filter((f)=>f.o===this.i&&f.t==="healer").length<2)r.command(this.i,{c:"train",id:u.id,u:"healer"});if(!Fe[u.t].trains||u.t==="tc"||u.t==="market"||u.t==="temple"||u.queue.length>=2||h>=a.maxArmy)continue;if(c&&n.length>=5&&e.food<900)continue;let d=this.choose(u,e,n);if(d&&e.age>=si(d,e.faction)&&e.pop<e.cap&&r.canPay(e,Vn(d,e.mod)))r.command(this.i,{c:"train",id:u.id,u:d}),h++}}war(e,t,n,i,s){let r=this.g,a=null,o=0;for(let u of r.units){if(!r.enemy(this.i,u.o)||u.inside||!Te[u.t].military||u.t==="scout")continue;if(!r.vis[this.i][(u.y|0)*r.map.size+(u.x|0)])continue;if(n.some((d)=>Math.hypot(d.x-u.x,d.y-u.y)<9)){if(a??=u,Math.hypot(i.x-u.x,i.y-u.y)<11)o++}}if(a&&!this.raiding){let u=t.filter((d)=>d.order==="idle").map((d)=>d.id);if(u.length)r.command(this.i,{c:"move",ids:u,x:a.x,y:a.y})}let l=o>=4&&t.length<o;if(!e.bell&&l&&r.time-this.bellAt>40)this.bellAt=r.time,r.command(this.i,{c:"bell"});else if(e.bell&&(!o||r.time-this.bellAt>30))this.bellAt=r.time,r.command(this.i,{c:"bell"});let c=r.buildings.find((u)=>u.t==="wonder"&&u.prog>=1&&r.enemy(this.i,u.o));if(c&&t.length>3){let u=t.filter((d)=>d.order==="idle"||d.order==="move").map((d)=>d.id);if(u.length)r.command(this.i,{c:"move",ids:u,x:c.x,y:c.y});return}let h=Math.min(34,s.maxArmy,s.army+this.wave*s.grow);if(!this.raiding&&r.time*r.eco>s.firstRaid&&r.time-this.raidEnd>=s.rest&&t.length>=h&&!a){let u=r.buildings.filter((d)=>d.t==="tc"&&r.enemy(this.i,d.o));if(!u.length)return;u.sort((d,f)=>Math.hypot(d.x-i.x,d.y-i.y)-Math.hypot(f.x-i.x,f.y-i.y)),this.target=u[this.wave%Math.min(2,u.length)].id,this.raiding=!0,this.raidStart=r.time,this.wave++}if(this.raiding){let u=r.building(this.target);if(!u)u=r.buildings.filter((g)=>g.t==="tc"&&r.enemy(this.i,g.o)).sort((g,y)=>Math.hypot(g.x-i.x,g.y-i.y)-Math.hypot(y.x-i.x,y.y-i.y))[0],this.target=u?.id??-1;if(!u||t.length<h*0.3||r.time-this.raidStart>(170+r.map.size*0.8)/r.mv){if(this.raiding=!1,this.raidEnd=r.time,t.length)r.command(this.i,{c:"retreat",ids:t.map((f)=>f.id)});return}let d=t.filter((f)=>f.order==="idle"&&!f.target);if(d.length){let f=d.filter((y)=>Math.hypot(y.x-u.x,y.y-u.y)<6),g=d.filter((y)=>!f.includes(y));if(f.length)r.command(this.i,{c:"target",ids:f.map((y)=>y.id),id:u.id});if(g.length)r.command(this.i,{c:"move",ids:g.map((y)=>y.id),x:u.x,y:u.y})}}else if(!a){let u=r.map.size/2,d=Math.atan2(u-i.y,u-i.x),f=i.x+Math.cos(d)*7,g=i.y+Math.sin(d)*7,y=t.filter((m)=>m.order==="idle"&&!m.target&&Math.hypot(m.x-f,m.y-g)>6).map((m)=>m.id);if(y.length)r.command(this.i,{c:"move",ids:y,x:f,y:g})}}scout(e){let t=this.g,n=e.find((h)=>h.t==="scout"&&h.order==="idle");if(!n)return;let i=t.gifts[0];if(i&&Tn[this.level].gifts!=="none"){t.command(this.i,{c:"target",ids:[n.id],id:i.id});return}if(this.scoutLeg>14)return;let s=t.map.starts[this.i],r=this.scoutLeg++,a=r<7,o=a?14:t.map.size*0.25,l=r*0.95+this.i,c=a?s:{x:t.map.size/2,y:t.map.size/2};t.command(this.i,{c:"move",ids:[n.id],x:c.x+Math.cos(l)*o,y:c.y+Math.sin(l)*o})}gifts(e){let t=this.g;if(Tn[this.level].gifts!=="army"||!t.gifts.length||this.raiding)return;let n=e.filter((s)=>s.order==="idle"&&!s.target);if(n.length<4)return;let i=t.gifts[(this.i+t.tick)%t.gifts.length];t.command(this.i,{c:"move",ids:n.slice(0,5).map((s)=>s.id),x:i.x,y:i.y})}}var Su=Object.keys(Te),Ki=Object.keys(Fe),hm=["tree","bush","mine"],X_=25000,um=5,q_=new Set(["chat","news","peace","age","sleigh","wonder","win"]),$_=16,Y_=5;class wu{code;seats=[];clients=new Map;game=null;bots=[];paused=!1;pace=Ur;land=ns;emptySince=Date.now();scenery=!1;standIns=new Map;met=[];spotted=new Set;open=!1;cam=new bu;felt=[];constructor(e){this.code=e}join(e,t,n,i){this.emptySince=null;let s={pid:e,send:i,watch:n,known:new Map,synced:!1};this.clients.set(e,s);let r=this.seats.find((a)=>a.pid===e);if(r){if(r.on=!0,t)r.name=t}else if(!n&&!this.game){if(this.seats.length>=Dr){let a=this.seats.findIndex((o)=>o.bot);if(a>=0)this.seats.splice(a,1)}if(this.seats.length<Dr)r={pid:e,name:t||`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,faction:this.freeFaction(),on:!0,offAt:0},this.seats.push(r)}if(this.game)this.sync(s);this.lobby()}leave(e,t){let n=this.clients.get(e);if(!n||t&&n.send!==t)return;this.clients.delete(e);let i=this.seats.findIndex((s)=>s.pid===e);if(i>=0)this.seats[i].on=!1,this.seats[i].offAt=Date.now();if(this.clients.size===0)this.emptySince=Date.now();this.lobby()}freeColor(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.color===e))return e;return 0}freeTeam(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.team===e))return e;return 0}freeFaction(){let e=rn.map((t,n)=>n).filter((t)=>!this.seats.some((n)=>n.faction===t));return e[Math.random()*e.length|0]??0}boss(){return(this.seats.find((e)=>e.pid&&e.on)??this.seats.find((e)=>e.pid))?.pid??null}lobby(){let e=this.boss();for(let t of this.clients.values()){let n={t:"lobby",pace:this.pace,land:this.land,code:this.code,you:this.seats.findIndex((i)=>i.pid===t.pid),boss:t.pid===e,phase:this.game?"game":"lobby",seats:this.seats.map(({name:i,color:s,team:r,bot:a,faction:o,on:l})=>({name:i,color:s,team:r,bot:a,faction:o,on:l||a>0})),watchers:[...this.clients.values()].filter((i)=>i.watch).length};t.send(JSON.stringify(n))}}receive(e,t){let n;try{n=JSON.parse(t)}catch{return}if(!n||typeof n!=="object")return;let i=this.clients.get(e);if(!i)return;let s=this.seats.findIndex((a)=>a.pid===e),r=this.boss()===e;switch(n.t){case"ping":i.send(JSON.stringify({t:"pong",at:n.at}));return;case"eyes":i.noEyes=n.on===!1;return;case"cmd":if(this.game&&s>=0&&!this.paused&&n.cmd&&typeof n.cmd==="object")try{this.game.command(s,n.cmd)}catch(a){console.error("Ungültiger Befehl",a)}return;case"shout":if(s>=0&&Gr[Number(n.i)])this.game?.events.push({to:-1,d:["chat",s,Gr[Number(n.i)]]});return;case"pause":if(this.game&&s>=0&&this.game.winner<0)this.paused=!this.paused,this.game.events.push({to:-1,d:["chat",s,this.paused?"macht Pause":"spielt weiter"]}),this.flush();return;case"again":if(r&&this.game&&this.game.winner>=0)this.endGame();return}if(this.game)return;if(n.t==="me"&&s>=0){let a=this.seats[s];if(typeof n.name==="string"&&n.name.trim())a.name=n.name.trim().slice(0,14);if(rn[Number(n.faction)])a.faction=Number(n.faction);if(n.color==="next"){let o=a.color;do o=(o+1)%6;while(o!==a.color&&this.seats.some((l)=>l!==a&&l.color===o));a.color=o}if(n.team==="next")a.team=(a.team+1)%Math.max(2,this.seats.length)}if(r){let a=Number(n.i),o=this.seats[a];if(n.t==="pace")this.pace=(this.pace+1)%Di.length;if(n.t==="land")this.land=(this.land+1)%gi.length;if(n.t==="bot+"&&this.seats.length<Dr){let l=["Schneekönigin","Knecht Ruprecht","Nussknacker","Frau Holle","Krampus","Zimtstern"].filter((c)=>!this.seats.some((h)=>h.name===c));this.seats.push({pid:null,name:l[0]??"Computer",color:this.freeColor(),team:this.freeTeam(),bot:_d,faction:this.freeFaction(),on:!0,offAt:0})}else if(n.t==="bot"&&o?.bot)o.bot=o.bot%(io.length-1)+1;else if(n.t==="faction"&&o?.bot&&rn[Number(n.f)])o.faction=Number(n.f);else if(n.t==="kick"&&o&&o.pid!==e)this.seats.splice(a,1);else if(n.t==="team"&&o)o.team=(o.team+1)%Math.max(2,this.seats.length);else if(n.t==="start"){let l=this.start();if(l)i.send(JSON.stringify({t:"err",msg:l}));return}}this.lobby()}start(e=Math.random()*1e9|0){if(this.seats=this.seats.filter((t)=>t.bot||t.on),this.seats.length<2)return"Es fehlt ein Gegner. Füge einen Computer hinzu oder warte auf Mitspieler.";if(new Set(this.seats.map((t)=>t.team)).size<2)return"Alle sind im selben Team. Ändere mindestens ein Team.";this.game=new yu(this.seats.map((t)=>({name:t.name,team:t.team,color:t.color,bot:t.bot,faction:t.faction})),e,this.pace,this.land),this.bots=this.seats.flatMap((t,n)=>t.bot?[new vl(this.game,n,t.bot)]:[]),this.standIns.clear(),this.paused=!1,this.met=this.seats.map(()=>new Set),this.spotted.clear(),this.cam.reset(),this.open=!1;for(let t of this.clients.values())this.sync(t);return this.lobby(),null}endGame(){this.game=null,this.bots=[],this.seats=this.seats.filter((e)=>e.bot||e.on);for(let e of this.clients.values())if(e.known.clear(),e.synced=!1,!e.watch&&!this.seats.some((t)=>t.pid===e.pid)&&this.seats.length<Dr)this.seats.push({pid:e.pid,name:`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,faction:this.freeFaction(),on:!0,offAt:0});this.lobby()}sync(e){let t=this.game;e.known.clear(),e.synced=!0;let n=this.seats.findIndex((s)=>s.pid===e.pid);if(n<0&&!this.scenery)return this.screen(e,[]);let i={t:"start",mv:t.mv,peace:t.peace,you:n,size:t.map.size,seed:t.map.seed,terrain:t.map.terrain.join(""),starts:t.map.starts,nodes:t.nodes.map((s)=>[s.id,hm.indexOf(s.t),s.tx,s.ty]),players:t.players.map(({name:s,color:r,team:a,bot:o,faction:l})=>({name:s,color:r,team:a,bot:o,faction:l})),explored:n>=0?t.explored[n].join(""):""};e.send(JSON.stringify(i))}tick(){let e=this.game;if(!e||this.paused)return;for(let n of this.bots)n.step();let t=Date.now();this.seats.forEach((n,i)=>{if(!n.pid)return;if(n.on)this.standIns.delete(i);else if(t-n.offAt>X_){let s=this.standIns.get(i);if(!s)s=new vl(e,i,Md),this.standIns.set(i,s),e.events.push({to:-1,d:["news",`${n.name} ist weg, der Computer übernimmt`]});s.step()}}),e.step(),this.flush()}discover(){let e=this.game,t=e.map.size;e.players.forEach((s,r)=>{if(!s.alive)return;for(let a of e.buildings){if(e.ally(r,a.o)||this.met[r].has(a.o)&&this.spotted.has(a.id))continue;for(let o=a.ty;o<a.ty+a.size;o++)for(let l=a.tx;l<a.tx+a.size;l++)if(e.vis[r][o*t+l])this.met[r].add(a.o),this.spotted.add(a.id)}});let n=e.players.map((s,r)=>r).filter((s)=>e.players[s].alive),i=n.filter((s)=>this.seats[s].pid);this.open||=e.winner>=0||(i.length?i:n).every((s)=>n.every((r)=>e.ally(s,r)||this.met[s].has(r)))}screen(e,t){let n=this.game,i=n.buildings.find((r)=>r.t==="wonder"&&r.prog>=1),s={t:"tv",k:n.tick,pause:this.paused,size:n.map.size,open:this.open,fight:this.cam.on&&!e.noEyes,v:t,b:[],a:[],players:n.players.map(({name:r,color:a,team:o,bot:l,faction:c})=>({name:r,color:a,team:o,bot:l,faction:c})),pl:this.stats(),met:this.seats.map((r,a)=>r.pid?[...this.met[a]]:null),wonder:i?[i.o,Math.max(0,Math.ceil(Vs-(n.time-i.since)))]:null};if(this.open){let r=[...n.map.terrain].map(String);for(let l of n.nodes)r[l.ty*n.map.size+l.tx]=String(hm.indexOf(l.t)+2);let a=r.join("");if(e.known.get("map")!==a)e.known.set("map",a),s.map=a;let o=n.buildings.filter((l)=>this.spotted.has(l.id));s.b=n.buildings.filter((l)=>n.winner>=0||o.some((c)=>c.o===l.o&&Math.hypot(c.x-l.x,c.y-l.y)<$_)).map((l)=>[Ki.indexOf(l.t),l.o,l.tx,l.ty,Math.floor(l.prog*100)]),s.a=this.troops()}e.send(JSON.stringify(s))}spied(e){let t=this.game;return t.winner>=0||t.players.some((n,i)=>n.alive&&!t.ally(i,e.o)&&t.vis[i][(e.y|0)*t.map.size+(e.x|0)]===1)}troops(){let e=this.game,t=[];for(let n of e.units){if(n.inside||n.t==="scout"||!Te[n.t].military||!this.spied(n))continue;let i=t.filter((s)=>s.o===n.o&&s.list.some((r)=>Math.hypot(r.x-n.x,r.y-n.y)<Y_));if(i.length)t=t.filter((s)=>!i.includes(s));t.push({id:Math.min(n.id,...i.map((s)=>s.id)),o:n.o,list:[n,...i.flatMap((s)=>s.list)]})}return t.map(({id:n,o:i,list:s})=>{let r=(c,h=s)=>h.reduce((u,d)=>u+c(d),0)/h.length,a=s.filter((c)=>c.anim===1),o=a.length*2>s.length?Math.atan2(r((c)=>Math.sin(c.dir),a),r((c)=>Math.cos(c.dir),a)):null,l=(c)=>Math.round(c*100)/100;return[n,i,l(r((c)=>c.x)),l(r((c)=>c.y)),s.length,o===null?-1:l((o+2*Math.PI)%(2*Math.PI)),s.some((c)=>c.anim===6)?1:0]})}stats(){return this.game.players.map((e)=>[e.age,e.alive?1:0,e.pop,Math.round(e.stats.gathered),e.stats.kills,e.stats.lost,e.stats.gifts])}flush(){let e=this.game;if(e.tick%um===0||e.winner>=0)this.discover();let t=e.map.size,n=new Map,i=new Map;for(let h of e.units){if(h.inside)continue;let u=[h.id,0,Su.indexOf(h.t),h.o,Math.round(h.x*32),Math.round(h.y*32),Math.ceil(h.hp/h.mhp*100),h.anim,(Math.round(h.dir/6.2832*64)%64+64)%64,h.carry>=3?h.ck==="food"?1:h.ck==="wood"?2:3:0,h.burn>0?1:0];i.set(h.id,u),n.set(h.id,u.join())}for(let h of e.buildings){let u=[h.id,1,Ki.indexOf(h.t),h.o,h.tx,h.ty,Math.ceil(h.hp/h.mhp*100),Math.floor(h.prog*100),e.players[h.o].age,(h.queue.length?1:0)+(h.burn>0?2:0),h.t==="tower"?e.players[h.o].towers:h.t==="castle"?e.players[h.o].castles:e.players[h.o].walls];i.set(h.id,u),n.set(h.id,u.join())}for(let h of e.gifts){let u=[h.id,3,0,-1,Math.round(h.x*32),Math.round(h.y*32)];i.set(h.id,u),n.set(h.id,u.join())}let{events:s,gone:r}=e;e.events=[],e.gone=[];let a=this.stats(),o=!this.scenery&&[...this.clients.values()].some((h)=>h.synced&&!h.noEyes&&!this.seats.some((u)=>u.pid===h.pid)),l=o&&!this.paused&&e.tick%yl===0;if(!o)this.cam.reset();else if(l)this.cam.step(e);if(this.cam.on)this.felt.push(...s.map((h)=>h.d));else this.felt.length=0;let c=l&&this.cam.on?JSON.stringify(this.cam.frame(e,i,this.felt.splice(0),(h)=>h.k===0?this.spied(h):this.spotted.has(h.id))):"";for(let h of this.clients.values()){if(!h.synced)continue;let u=this.seats.findIndex((x)=>x.pid===h.pid);if(u<0&&!this.scenery){let x=s.filter((M)=>M.to===-1&&q_.has(M.d[0])).map((M)=>M.d);if(x.length||this.paused||e.tick%um===0)this.screen(h,x);if(c&&!h.noEyes)h.send(c);continue}let f=u<0||e.winner>=0||!e.players[u].alive?null:e.vis[u],g=[],y=[],m=(x,M)=>!f||f[(M|0)*t+(x|0)]===1,p=(x)=>{if(!f||e.ally(u,x.o))return!0;for(let M=x.ty;M<x.ty+x.size;M++)for(let A=x.tx;A<x.tx+x.size;A++)if(f[M*t+A])return!0;return!1},_=new Set,v=(x)=>{let M=String(x),A=n.get(x);if(_.add(M),h.known.get(M)!==A)h.known.set(M,A),g.push(i.get(x))};for(let x of e.units)if(!x.inside&&(e.ally(u,x.o)||m(x.x,x.y)))v(x.id);for(let x of e.gifts)v(x.id);for(let x of e.buildings)if(p(x))v(x.id);else if(h.known.has(String(x.id)))_.add(String(x.id));for(let[x,M]of h.known){if(_.has(x)||x[0]==="b")continue;let A=M.split(",");if(A[1]==="1"&&f){let P=Fe[Ki[Number(A[2])]].size,C=!1;for(let B=0;B<P;B++)for(let L=0;L<P;L++)if(f[(Number(A[5])+B)*t+Number(A[4])+L])C=!0;if(!C)continue}h.known.delete(x),y.push(Number(x))}let b=[];if(u>=0)for(let x of e.buildings){if(x.o!==u)continue;let M=[x.id,x.queue.map((C)=>[C.u??C.tech,Math.round((1-C.left/C.total)*50)*2]),x.rally?[x.rally.x,x.rally.y]:0,x.rallyRes??0,x.auto??0,x.held],A="b"+x.id,P=JSON.stringify(M);if(h.known.get(A)!==P)h.known.set(A,P),b.push(M)}let T=u>=0?e.players[u]:null,E={t:"s",k:e.tick,e:g,r:y,n:r,b,pl:a,pause:this.paused,v:s.filter((x)=>(x.to===-1||x.to===u)&&(!x.see||m(Number(x.d[x.d[0]==="shot"?1:2]),Number(x.d[x.d[0]==="shot"?2:3]))||x.d[0]==="shot"&&m(Number(x.d[3]),Number(x.d[4])))).map((x)=>x.d),me:T?[Math.floor(T.food),Math.floor(T.wood),Math.floor(T.gold),T.pop,T.cap,T.age,T.bell?1:0,Math.round(e.rates.food),Math.round(e.rates.wood),T.path.reduce((x,M)=>x|1<<zr.indexOf(M),0),...is.map((x)=>T[x])]:void 0};h.send(JSON.stringify(E))}}}var bl=1000/_n;function Z_(e,t){try{let n=localStorage.getItem(e);if(n)return n;let i=t();return localStorage.setItem(e,i),i}catch{return t()}}var J_=()=>Array.from({length:12},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),dm=Z_("wr-pid",J_),Tu=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join("");function fm(e,t,n,i,s){let r=null,a=!1,o=0,l=()=>`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/winterreich?${new URLSearchParams({room:e,pid:n?"tv"+dm:dm,name:t,watch:n?"1":"0"})}`,c=()=>{if(clearTimeout(o),a)return;r=new WebSocket(l()),r.onopen=()=>s(!0),r.onmessage=(u)=>i(JSON.parse(u.data)),r.onclose=()=>{if(a)return;s(!1),o=setTimeout(c,1200)}},h=()=>{if(!document.hidden&&r&&r.readyState>1)c()};return document.addEventListener("visibilitychange",h),c(),{local:!1,send:(u)=>{if(r?.readyState===1)r.send(JSON.stringify(u))},close:()=>{a=!0,clearTimeout(o),document.removeEventListener("visibilitychange",h),r?.close()}}}function Eu(e,t,n){let i=new wu("SOLO");i.scenery=t,i.join("me",e,t,(a)=>n(JSON.parse(a)));let s=performance.now(),r=setInterval(()=>{let a=performance.now();if(a-s>1000)s=a-bl;while(a-s>=bl)s+=bl,i.tick()},25);return{local:!0,host:i,send:(a)=>i.receive("me",JSON.stringify(a)),close:()=>clearInterval(r)}}var Au=420;class _l{mesh;n=0;pos=new xn(new Float32Array(Au*4),4);kind=new xn(new Float32Array(Au*2),2);constructor(e){let t=new vr;t.setAttribute("position",new ut([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("iPos",this.pos),t.setAttribute("iKind",this.kind),this.mesh=new Yt(t,new dn({transparent:!0,depthWrite:!1,blending:ur,blendSrc:fr,blendDst:pr,uniforms:{uTime:e.uTime,uNight:e.uNight},vertexShader:`attribute vec4 iPos; attribute vec2 iKind; varying vec2 vU; varying vec2 vK;
        void main() {
          vU = position.xy; vK = iKind;
          vec4 p = viewMatrix * vec4(iPos.xyz, 1.);
          if (iKind.y < .5) p.xyz += vec3(position.x * iPos.w * .46, position.y * iPos.w * 1.35, iPos.w * .3);
          else p.xyz += vec3(position.x * iPos.w, (position.y * 2. - 1.) * iPos.w, iPos.w * .5);
          gl_Position = projectionMatrix * p;
        }`,fragmentShader:`varying vec2 vU; varying vec2 vK; uniform float uTime, uNight;
        void main() {
          if (vK.y > .5) {
            float r = length(vec2(vU.x, vU.y * 2. - 1.)), a = max(0., 1. - r);
            gl_FragColor = vec4(vec3(1., .46, .13) * a * a * (.17 + .15 * uNight), 0.);
            return;
          }
          float t = uTime * 1.3 + vK.x * 3.7, y = vU.y;
          float n = sin(y * 7. - t * 8. + vU.x * 2.) * .5 + sin(y * 13. - t * 13. + vK.x) * .3 + sin(vU.x * 5. + t * 5.) * .3;
          float w = pow(1. - y, .75) * smoothstep(-.12, .16, y) * (.78 + .2 * n);
          float d = 1. - abs(vU.x + n * .24 * y) / max(w, .001);
          float a = smoothstep(0., .5, d);
          if (a <= 0.) discard;
          vec3 c = mix(vec3(.95, .16, .02), vec3(1., .62, .12), smoothstep(.1, .55, d));
          c = mix(c, vec3(1., .95, .68), smoothstep(.45, .95, d) * (1. - y));
          gl_FragColor = vec4(c * a, a * .5 * (1. - y));
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}begin(){this.n=0}add(e,t,n,i,s,r){if(this.n>=Au)return;this.pos.setXYZW(this.n,e,t,n,i),this.kind.setXY(this.n++,s%97,r)}end(){this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.pos,this.kind])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}var Ml=new We,pm=new ht,K_=new Ln,mm=new Sn;class Kn{pos=[];col=[];mat=[];part=[];add(e,t,n=0,i=0,s=0,r={}){let o=(e.index?e.toNonIndexed():e).getAttribute("position");mm.set(...r.rot??[0,0,0]),pm.compose(new O(n,i,s),K_.setFromEuler(mm),new O(...r.s??[1,1,1]));let l=new O;Ml.set(t);let c=1;for(let h=0;h<o.count;h++){if(l.fromBufferAttribute(o,h).applyMatrix4(pm),r.jitter&&h%3===0)c=1+Math.sin(h*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(l.x,l.y,l.z),this.col.push(Ml.r*c,Ml.g*c,Ml.b*c),this.mat.push(r.team??0,r.glow??0);let u=r.pivot??[0,0,0];this.part.push(u[0],u[1],u[2],r.part??0)}return this}box(e,t,n,i,s,r,a,o){return this.add(new Zi(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Ji(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new pa(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Ss(e,7,5),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new ma(e,0),t,n,i,s,r)}gable(e,t,n,i,s,r,a,o){let l=new xa([new ae(-t/2,0),new ae(t/2,0),new ae(0,n)]),c=new ya(l,{depth:e,bevelEnabled:!1});return c.translate(0,0,-e/2),c.rotateY(Math.PI/2),this.add(c,i,s,r,a,o)}roof(e,t,n,i,s,r,a,o=0,l=0.62){let c=[0,o?Math.PI/2:0,0];this.gable(e,t,n,i,s,r,a,{rot:c,team:1,jitter:0.14});let h=n*l;return this.gable(e+0.08,t*l+0.1,h+0.09,"#f7fbff",s,r+n-h,a,{rot:c}),this}walls(e,t,n,i,s,r,a,o="#5a3a22"){this.box(e,t,n,i,s,r+t/2,a);for(let l of[-1,1])for(let c of[-1,1])this.box(0.09,t,0.09,o,s+l*e/2,r+t/2,a+c*n/2);return this.box(e+0.06,0.08,n+0.06,o,s,r+t,a),this.box(e+0.05,0.07,n+0.05,o,s,r+t*0.45,a),this}window(e,t,n,i,s=0.2){return this.box(i==="x"?0.05:s,s*1.2,i==="x"?s:0.05,"#ffc85a",e,t,n,{glow:0.9}),this.box(i==="x"?0.09:s+0.08,0.05,i==="x"?s+0.08:0.09,"#f7fbff",e,t-s*0.68,n)}flag(e,t,n,i,s=1){return this.cyl(0.025,0.03,i,5,"#7a5836",e,t+i/2,n),this.box(0.42*s,0.26*s,0.03,"#ffffff",e+0.22*s,t+i-0.15*s,n,{team:1}),this.ball(0.045,"#f4c542",e,t+i,n)}build(){let e=new At;return e.setAttribute("position",new ut(this.pos,3)),e.setAttribute("color",new ut(this.col,3)),e.setAttribute("aMat",new ut(this.mat,2)),e.setAttribute("aPart",new ut(this.part,4)),e.computeVertexNormals(),e}}var j_="#c99a78",gm="#5e4128",Q_="#33241a",Ru="#e8eef7",Sr="#c9973a";function Sl(e,t,n,i,s,r){e.box(s,s*0.8,s,r,t,n+s*0.4,i).box(s*1.08,s*0.18,s*1.08,r,t,n+s*0.78,i),e.box(s*0.2,s*0.9,s*1.1,"#fff3cf",t,n+s*0.45,i).box(s*1.1,s*0.9,s*0.2,"#fff3cf",t,n+s*0.45,i);for(let a of[-1,1])e.ball(s*0.17,"#fff3cf",t+a*s*0.16,n+s*1,i,{s:[1.2,0.8,0.6]})}var xm=()=>{let e=new Kn;return Sl(e,0,0,0,0.75,"#e0283f"),e};function ym(){let e=new Kn;for(let t of[-0.5,0.5])for(let n of[-0.5,0.5])e.box(0.03,1,0.03,"#b98d54",t,0.5,n);for(let t of[0.35,0.75])for(let n of[-0.5,0.5])e.box(1,0.02,0.03,"#a8753f",0,t,n).box(0.03,0.02,1,"#a8753f",n,t,0);for(let t of[-0.5,0.5])e.box(1.05,0.018,0.02,"#a8753f",0,0.5,t,{rot:[0,0,0.4]});return e}function vm(){let e=new Kn;e.box(1.5,0.45,0.85,"#c22338",-1.1,0.5,0).box(0.25,0.75,0.85,"#c22338",-1.8,0.8,0).box(0.2,0.3,0.85,"#c22338",-0.35,0.8,0,{rot:[0,0,-0.4]}),e.box(1.6,0.06,0.92,Sr,-1.1,0.74,0);for(let t of[-0.36,0.36])e.box(2,0.06,0.07,Sr,-1,0.1,t).box(0.06,0.24,0.05,Sr,-0.6,0.2,t).box(0.06,0.24,0.05,Sr,-1.6,0.2,t);Sl(e,-1.55,0.72,0.18,0.4,"#2f8a55"),Sl(e,-1.5,0.72,-0.2,0.36,"#2f6fe0"),e.ball(0.34,"#8f6238",-1.7,1.15,0),e.cyl(0.18,0.28,0.5,8,"#d3263b",-0.85,1,0).ball(0.18,j_,-0.83,1.36,0).ball(0.17,Ru,-0.75,1.25,0).cone(0.18,0.38,8,"#d3263b",-0.88,1.62,0,{rot:[0,0,0.3]}).cyl(0.2,0.2,0.07,8,Ru,-0.84,1.45,0).ball(0.07,Ru,-0.98,1.8,0);for(let[t,n]of[[0.8,0.28],[0.8,-0.28],[2,0.28],[2,-0.28]]){e.box(0.72,0.28,0.24,"#8b6240",t,0.75,n).box(0.16,0.36,0.15,"#8b6240",t+0.38,0.98,n,{rot:[0,0,-0.5]}).box(0.28,0.15,0.15,"#8b6240",t+0.54,1.12,n),e.box(0.1,0.3,0.26,"#d3263b",t+0.12,0.75,n);for(let i of[-1,1])e.box(0.03,0.32,0.03,"#caa777",t+0.45,1.34,n+i*0.09,{rot:[i*0.4,0,0.3]});e.box(0.09,0.36,0.09,"#8b6240",t+0.32,0.5,n,{rot:[0,0,0.9]}).box(0.09,0.36,0.09,"#8b6240",t-0.32,0.5,n,{rot:[0,0,-0.8]})}e.ball(0.07,"#ff3b3b",2.72,1.13,0.28,{glow:1.4});for(let t of[-0.12,0.12])e.box(2.6,0.02,0.02,Q_,0.9,0.85,t);return e}function bm(){let e=new Kn().cyl(0.17,0.09,0.13,9,"#3a322b",0,0.37,0).cyl(0.18,0.18,0.03,9,"#54483b",0,0.44,0).cyl(0.13,0.13,0.03,8,"#ff7a2a",0,0.45,0,{glow:1.6});for(let t=0;t<3;t++){let n=t*2.094;e.box(0.03,0.4,0.03,"#2c2621",Math.cos(n)*0.1,0.18,Math.sin(n)*0.1,{rot:[Math.sin(n)*0.25,0,-Math.cos(n)*-0.25]})}return e}function _m(){let e=new Kn().cyl(0.03,0.04,2.1,6,gm,0,1.05,0).box(0.05,0.05,0.62,gm,0.03,1.98,0).ball(0.06,Sr,0,2.13,0);for(let t=0;t<5;t++)e.box(0.03,0.2,0.5-(t===4?0.14:0),"#ffffff",0.06+Math.sin(t*1.1)*0.02,1.85-t*0.19,0,{team:1});for(let t=0;t<3;t++)e.box(0.04,0.09,0.09,Sr,0.075,1.72-t*0.24,0,{rot:[0.78,0,0]});return e}function Mm(e){let t=new Kn,n=["#ff5a3c","#ffc24a","#ffe9b0","#ff8a3c"];for(let i=0;i<90;i++){let s=(i+0.5)/90,r=e*(0.1+s*0.82),a=e*0.165*(1-s)**0.8+0.05,o=i*2.39996;t.ball(0.075+i%3*0.02,n[i%4],Math.cos(o)*a,r,Math.sin(o)*a,{glow:1.8})}for(let i=0;i<5;i++){let s=i/5*6.283+1.57;t.cone(0.13,0.5,4,"#ffd76a",0,e+Math.sin(s)*0.22,Math.cos(s)*-0.22,{rot:[s-1.57,0,0],glow:2.2})}for(let[i,s,r,a]of[[1.25,1.1,0.42,"#8f1f2a"],[0.75,1.4,0.32,"#27406f"],[-1.2,1.15,0.38,"#2d5a3c"],[1.4,0.2,0.3,"#8a6a2a"]])Sl(t,i,0,s,r,a);return t}function Sm(){let e=new Kn().cyl(0.36,0.26,0.32,12,"#a9773f",0,0.16,0,{jitter:0.3}).cyl(0.38,0.38,0.05,12,"#6e4823",0,0.32,0);for(let t=0;t<13;t++)e.ball(0.11,t%3?"#c01f2b":"#e2473a",Math.cos(t*2.4)*0.075*Math.sqrt(t),0.42-t*0.006,Math.sin(t*2.4)*0.075*Math.sqrt(t),{glow:0.12});return e}function wm(){let e=new Kn;for(let[t,n]of[[0.11,-0.22],[0.11,0],[0.11,0.22],[0.3,-0.11],[0.3,0.11],[0.48,0]])e.cyl(0.11,0.11,0.85,8,"#6b4526",0,t,n,{rot:[0,0,Math.PI/2],jitter:0.25}).cyl(0.085,0.085,0.87,8,"#d6a566",0,t,n,{rot:[0,0,Math.PI/2]});return e}function Tm(){let e=new Kn;for(let[t,n,i,s]of[[0,0.16,0,0.27],[0.3,0.12,0.1,0.18],[-0.28,0.12,0.14,0.2],[0.05,0.12,0.32,0.17],[0.06,0.4,0.02,0.18],[-0.16,0.3,0.2,0.13]])e.rock(s,"#f0a92a",t,n,i,{glow:0.22,jitter:0.3});return e}var Ps="varying vec3 vWorld; varying vec4 vMood; uniform vec4 uAir;",eM=`
attribute vec2 aMat;
attribute vec4 aPart;
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke, Aktion (0..1, <0 = keine), Code (Werkzeug + 4*Traglast)
varying vec2 vMat;
varying float vBuild;
${Ps}
uniform float uBuilding;
float partAngle(float k) {
  float s = sin(iAnim.x), w = iAnim.y;
  if (k == 1. || k == 5.) return s * .75 * w;
  if (k == 2. || k == 6.) return -s * .75 * w;
  if (k == 4.) return iAnim.z >= 0. && w < .1 ? .9 : s * .6 * w;
  if (k == 3. || (k > 10.5 && k < 14.5)) return iAnim.z >= 0. ? mix(2.5, .75, iAnim.z) : .35 - s * .5 * w;
  if (k == 7.) return iAnim.z >= 0. ? -1.5 * iAnim.z : 0.;
  return 0.;
}
bool partHidden(float k) {
  if (k < 7.5 || k > 14.5) return false;
  float carry = floor(iAnim.w / 8.), tool = mod(iAnim.w, 8.);
  if (k < 10.5) return carry != k - 7.;
  return tool != k - 10.;
}
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
`,tM=`
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`,Cu=`
vBuild = 1.;
if (uBuilding < .5) {
  float k = floor(aPart.w + .5);
  if (partHidden(k)) transformed = vec3(0., -99., 0.);
  else {
    transformed.xy = aPart.xy + rot2(transformed.xy - aPart.xy, partAngle(k));
    if (k == 15. && iAnim.z >= 0.) transformed.x += .45 * iAnim.z - .1;
    transformed.y += abs(sin(iAnim.x)) * .05 * iAnim.y;
  }
} else if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .15;
`,Al=`
{
  vec2 cp = vWorld.xz * .045 + uAir.xy;
  float cs = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * sin(cp.y * 2.3 + sin(cp.x * 1.3)) + .5 * sin(cp.x * 5.1 + cp.y * 3.7);
  vMood = vec4(mix(mix(vec3(.60, .66, .78), vec3(1.08, 1.05, 1.), smoothstep(-.75, .35, cs)), vec3(1.), uAir.z), mix(1.1, 2.5, uAir.z) * exp(-max(vWorld.y - .4, 0.) * .5));
}`,Nu=`
{
  gl_FragColor.rgb *= vMood.rgb;
  gl_FragColor.rgb += diffuseColor.rgb * texture2D(uGlow, vWorld.xz / uSize).rgb * vMood.a;
  float hz = smoothstep(26., 95., distance(vWorld, cameraPosition));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, hz * .6);
  float gl = dot(gl_FragColor.rgb, vec3(.3, .59, .11));
  gl_FragColor.rgb = max(mix(vec3(gl), gl_FragColor.rgb, 1.1), 0.);
  if (uFogOn > .5) {
    float f = texture2D(uFog, vWorld.xz / uSize).r;
    float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
    vec3 c = gl_FragColor.rgb;
    c = mix(mix(vec3(dot(c, vec3(.3, .55, .15))), c, .45) * vec3(.33, .39, .52), c, lit);
    if (seen < .999) {
    vec2 p = vWorld.xz * .16;
    float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
    cloud = mix(cloud, sin(p.x * 5.3 - uTime * .1 + cloud * 3.) * sin(p.y * 4.7 + cloud * 2.) * .5 + .5, .35);
    c = mix(mix(vec3(.018, .024, .036), vec3(.055, .068, .09), cloud), c, seen);
    }
    gl_FragColor.rgb = c;
  }
  vec2 vg = gl_FragCoord.xy / uRes - .5;
  gl_FragColor.rgb *= 1. - dot(vg, vg) * .62;
}`,Uu="uniform sampler2D uFog, uGlow; uniform vec3 uHaze; uniform vec2 uRes; uniform float uSize, uFogOn, uTime, uNight;",Im=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  // Ganz nah zeigt die Textur einzelne Körner: dort schwächer, sonst rauscht es
  g *= clamp(length(sx) * 42., .2, 1.);
  return normalize(abs(det) * n - g);
}`;function Em(e,t,n,i,s,r){let a=r?new Ts({side:wn}):new ba({color:"#ffffff",specular:new We(s.shine,s.shine,s.shine),shininess:34,side:wn}),o=e.models[t],l={uLo:{value:new O(...o.lo)},uExt:{value:new O(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:n},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; ${Ps} varying vec3 vUpN; varying float vBuild; varying float vAo;
      mat4 bone(float b, float f) {
        int x = int(b + .5) * 3, y = int(f + .5);
        vec4 r0 = texelFetch(uBones, ivec2(x, y), 0), r1 = texelFetch(uBones, ivec2(x + 1, y), 0), r2 = texelFetch(uBones, ivec2(x + 2, y), 0);
        return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
      }
      mat4 gM;`).replace("void main() {",s.skin?`void main() {
        float wt = floor(aInf.w / 4.) / 63.;
        gM = (bone(aInf.x, iAnim.x) * wt + bone(aInf.y, iAnim.x) * (1. - wt)) * (1. - iAnim.z) + (bone(aInf.x, iAnim.y) * wt + bone(aInf.y, iAnim.y) * (1. - wt)) * iAnim.z;`:"void main() { gM = mat4(1.);").replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(mat3(gM) * normal.xyz + vec3(0., 1e-5, 0.));").replace("#include <begin_vertex>",`vec3 transformed = (gM * vec4(uLo + position.xyz * uExt, 1.)).xyz;
        vUvw = vec3(aUv.xy, aInf.z); vAo = aUv.z; vFlag = mod(aInf.w, 4.); vTeam = iTeam; vBuild = 1.;
        ${s.leaf?"transformed.xz += sin(iAnim.w * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .012 * transformed.y;":""}
        ${s.build?"if (iAnim.x < 1.) vBuild = iAnim.x * iAnim.y - transformed.y + .12;":""}`).replace("#include <project_vertex>",`#include <project_vertex>
        vWorld = (instanceMatrix * vec4(transformed, 1.)).xyz; ${Al}
        vUpN = ${r?"vec3(0., 1., 0.)":"mat3(instanceMatrix) * objectNormal"};`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; ${Ps} varying vec3 vUpN; varying float vBuild; varying float vAo;
      uniform sampler2DArray uArr; uniform float uSnow, uClear; ${Uu}
      ${r?"":Im}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
        ${s.skin&&!r?"if (distance(vWorld, cameraPosition) < uClear) discard;":""}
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
        ${s.leaf?"normal = normalize(mix(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz, .62));":""}`).replace("#include <specularmap_fragment>","float specularStrength = .25 + lum;").replace("#include <aomap_fragment>",`
        float ao = vAo * vAo * .82 + .18;
        reflectedLight.indirectDiffuse *= ${s.leaf?"mix(.75, 1.12, vAo)":"ao * 1.18"};
        reflectedLight.directDiffuse *= ${s.leaf?"1.":"mix(.62, 1.04, vAo)"};
        float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.) * (.35 + .65 * clamp(up, 0., 1.));
        reflectedLight.indirectDiffuse += diffuseColor.rgb * uHaze * rim * ${s.skin?"1.5":".5"};`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Nu)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}var Iu={skin:!1,snow:0.86,relief:0.05,build:!0,shine:0.05};function wr(e,t,n=1){let i=t>=3?2:1;if(e==="villager")return n%2?"villager":"villagerF";return e==="spear"||e==="sword"||e==="archer"||e==="knight"?e+i:e}function wl(e,t,n,i=0){if(e==="wall"||e==="gate")return`w${i+1}_${e}`;if(e==="tower"||e==="castle")return e+(i+1);if(e==="tc")return t<=1?"tc1":t<=3?"tc2":"tc3";return e==="house"&&n%3===0?"house2":e}var Am=new Map;function Rm(e,t,n){let i=e.bones[t].image,s=(a,o,l)=>[0,1,2].map((c)=>{let h=(l*i.width+a*3+c)*4,u=(d)=>Cs.fromHalfFloat(i.data[h+d]);return u(0)*o[0]+u(1)*o[1]+u(2)*o[2]+u(3)}),r=Am.get(t);if(!r){let{lo:a,hi:o}=e.models[t],l=new Map;for(let{g:h}of e.geo[t]){let u=h.getAttribute("position"),d=h.getAttribute("aInf").array;for(let f=0;f<u.count;f++){let g=d[f*4],y=l.get(g)??[0,0,0,0];for(let m=0;m<3;m++)y[m]+=a[m]+u.getComponent(f,m)*(o[m]-a[m]);y[3]++,l.set(g,y)}}let c=-1/0;for(let[h,u]of l){let d=[u[0]/u[3],u[1]/u[3],u[2]/u[3]],[f,g,y]=s(h,d,e.models[t].clips.idle[0]),m=u[3]===107||u[3]===190;if(!m&&(u[3]<20||Math.abs(f)>0.2||Math.abs(y)>0.12))continue;let p=g+(m?10:u[3]===65&&g>0.9?5:u[3]>=90?0.1:0);if(p>c)c=p,r={bone:h,at:d}}Am.set(t,r??={bone:0,at:[0,1.1,0]})}return s(r.bone,r.at,n)}class El{name;cap;n=0;meshes=[];index=[];isLow=!1;mat4;team;anim;constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new xn(new Float32Array(n*3),3),this.anim=new xn(new Float32Array(n*4),4),this.mat4=new xn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o=new yr(a,Em(e,t,r.tex,i,s,!1),1);o.instanceMatrix=this.mat4,o.customDepthMaterial=Em(e,t,r.tex,i,s,!0),o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.count=0,this.meshes.push(o),this.index.push({full:a.index,low:r.low})}}detail(e){if(e===this.isLow)return;this.isLow=e,this.meshes.forEach((t,n)=>{let i=this.index[n];t.geometry.setIndex(e&&i.low?i.low:i.full)})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,h=s,u=s){if(this.n>=this.cap)return;let d=this.mat4.array,f=this.n*16,g=Math.cos(i)*s,y=Math.sin(i)*s;d[f]=g/s*u,d[f+1]=0,d[f+2]=-y/s*u,d[f+3]=0,d[f+4]=0,d[f+5]=h,d[f+6]=0,d[f+7]=0,d[f+8]=y,d[f+9]=0,d[f+10]=g,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}shadows(e){for(let t of this.meshes)t.castShadow=e}}function Tl(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uBuilding:{value:n.building?1:0}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${Ps}`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`+Al);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+eM).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":tM)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Cu).replace(`#include <begin_vertex>
`+Cu,`#include <begin_vertex>
`+Cu+`
// Fahnen wehen
if (aMat.x > .5) transformed.x += sin(uTime * 3.2 + transformed.y * 3.5 + instanceMatrix[3].x) * .07 * clamp(abs(transformed.z) * 3. + .4, 0., 1.);`).replace("#include <color_vertex>",`vColor.rgb = mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x);
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`+Al);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      ${Ps} ${n.plain?"":"varying vec2 vMat; varying float vBuild;"}
      ${Uu}`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Nu)},e.customProgramCacheKey=()=>JSON.stringify(n)}class Lu{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new xn(new Float32Array(t*3),3),this.anim=new xn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new yr(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,h=s,u=0){if(this.n>=this.cap)return;let d=this.mesh.instanceMatrix.array,f=this.n*16,g=Math.cos(i),y=Math.sin(i),m=Math.cos(u),p=Math.sin(u);d[f]=g*m*s,d[f+1]=p*s,d[f+2]=-y*m*s,d[f+3]=0,d[f+4]=-g*p*h,d[f+5]=m*h,d[f+6]=y*p*h,d[f+7]=0,d[f+8]=y*s,d[f+9]=0,d[f+10]=g*s,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var Cm=1100,nM=660,Pu=[[0,"#ffd9ae",3.7,"#9fbbe8","#565a68",1.35,"#a2b0c4",0],[0.42,"#ffd9ae",3.7,"#9fbbe8","#565a68",1.35,"#a2b0c4",0],[0.52,"#ff9d62",3.3,"#96a3dc","#5c4f5e",1.25,"#bd9a9a",0.35],[0.6,"#a9c0ff",1.9,"#6f8ed6","#38415f",1.35,"#5a6b92",1],[0.84,"#a9c0ff",1.9,"#6f8ed6","#38415f",1.35,"#5a6b92",1],[0.93,"#ffb68c",3,"#98a8dc","#57505f",1.3,"#b89fa6",0.3],[1,"#ffd9ae",3.7,"#9fbbe8","#565a68",1.35,"#a2b0c4",0]].map(([e,t,n,i,s,r,a,o])=>({t:e,sun:new We(t),si:n,sky:new We(i),low:new We(s),hi:r,haze:new We(a),night:o}));class Du{canvas;renderer;scene=new ha;camera=new mn(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uClear:{value:0},uGlow:{value:null},uHaze:{value:new We(0.36,0.43,0.55)},uNight:{value:0},uRes:{value:new ae(1,1)},uAir:{value:new yt}};a;packs=[];models={};banner;ornaments;teams=an.map((e)=>new We(e));white=new We("#ffffff");size=64;seed=0;target=new O(32,0,32);dist=26;time=0;quality=2;root=null;sun;uMat;bMat;uDepth;bDepth;scaf;gift;sleigh;wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new O(-99,0,0);puffs=[];pGeo=new At;shots=[];snow;rings;ringN=0;bars;beams;pads;flight=null;yaw=Math.PI/4;clock=0;hemi;fire;brazier;glow=new Uint8Array(4);glowTex=null;glowAt=0;lights=[];blazes=[];dead=[];falling=[];shadeMap=new Uint8Array(1);shake=0;eye=null;sky;constructor(e){this.canvas=e;this.renderer=new du({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=mr,this.renderer.toneMapping=ia,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ms,this.scene.background=new We(0.03,0.04,0.055),this.hemi=new Ma("#9fbbe8","#565a68",1.35),this.scene.add(this.hemi),this.sun=new Sa("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target),this.uMat=new _a({vertexColors:!0}),this.bMat=new _a({vertexColors:!0}),this.uDepth=new Ts,this.bDepth=new Ts,Tl(this.uMat,this.u,{}),Tl(this.uDepth,this.u,{}),Tl(this.bMat,this.u,{building:!0}),Tl(this.bDepth,this.u,{building:!0}),this.scaf=this.batch(ym().build(),60),this.gift=this.batch(xm().build(),20),this.sleigh=this.batch(vm().build(),1),this.banner=this.batch(_m().build(),200),this.brazier=this.batch(bm().build(),160),this.fire=new _l(this.u),this.scene.add(this.fire.mesh),this.ornaments=this.batch(Mm(8).build(),6);for(let[l,c]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(l,new Et(new Float32Array(Cm*c),c).setUsage(Rh));let t=new dn({transparent:!0,depthWrite:!1,blending:ur,blendSrc:fr,blendDst:pr,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float a=abs(vC.a)*smoothstep(1.,vC.a<0.?0.:.2,d); gl_FragColor=vec4(vC.rgb*a, vC.a<0.?0.:a); }"}),n=new fa(this.pGeo,t);n.frustumCulled=!1,n.renderOrder=3,n.name="puffs",this.scene.add(n);let i=new At,s=new Float32Array(2700);for(let l=0;l<s.length;l++)s[l]=Math.random();i.setAttribute("position",new Et(s,3));let r=new dn({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44}},vertexShader:"uniform float uT,uScale,uR; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*.5, -uT*(1.+q.z*.8), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new fa(i,r),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.sky=new Yt(new Ss(150,24,12),new dn({side:hn,depthWrite:!1,vertexShader:"varying float vY; void main(){ vY=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",uniforms:{uHaze:this.u.uHaze,uNight:this.u.uNight},fragmentShader:`uniform vec3 uHaze; uniform float uNight; varying float vY; void main(){ vec3 c=mix(mix(vec3(.62,.50,.46),uHaze*.8,uNight),uHaze,smoothstep(0.,.16,vY)); c=mix(c,mix(vec3(.09,.14,.27),vec3(.02,.03,.08),uNight),smoothstep(.12,.75,vY)); gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.sky.visible=!1,this.sky.renderOrder=-1,this.sky.frustumCulled=!1,this.scene.add(this.sky);let a=(l,c,h,u=!1)=>{let d=new yr(l,new da({transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,side:wn,blending:u?na:xs}),h);return d.frustumCulled=!1,d.count=0,d.renderOrder=1,d.setColorAt(0,this.white),this.scene.add(d),d};this.rings=a(new va(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.pads=a(new Ms(0.94,0.94).rotateX(-Math.PI/2),0.5,40),this.beams=a(new Ji(0.28,0.5,9,10,1,!0).translate(0,4.5,0),0.34,20);let o=new vr;o.setAttribute("position",new ut([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iPos",new xn(new Float32Array(1200),4)),o.setAttribute("iBar",new xn(new Float32Array(600),2)),this.bars=new Yt(o,new dn({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a={models:{...e.models},geo:{...e.geo},bones:{...e.bones},ground:e.tex.ground};let t=(r,a,o)=>this.add(r,a,o),n={skin:!0,snow:0,relief:0,shine:0.16};t("crossbow",600,n),t("horsearcher",260,n),t("healer",200,n),t("elephant",90,n),t("trader",90,n),t("ram",80,{...n,shine:0.05}),t("catapult",80,{...n,shine:0.05});for(let[r,a]of[["wall",1200],["post",500],["gate",40],["gate_open",40]])t("w1_"+r,a,{...Iu,snow:0.35});t("farm",120,{...Iu,snow:0.25,relief:0});let i={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let r of["tree0","tree1","tree2"])t(r,r==="tree2"?700:1500,i);t("bush",160,{...i,snow:0.5});let s={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let r of["mine1","mine2"])t(r,120,{...s,snow:0.05,ore:!0});for(let r of["rock1","rock2"])t(r,200,s);t("arrow",400,{...s,snow:0,relief:0}),t("stone",40,{...s,snow:0.2})}addPack(e,t){if(this.packs.includes(e))return;for(let n in t.models){let i=`f${e}_${n}`;if(this.a.models[i]=t.models[n],this.a.geo[i]=t.geo[n],t.bones[n])this.a.bones[i]=t.bones[n];if(t.models[n].clips)this.add(i,/^(spear|sword|archer|skirm)/.test(n)?420:200,{skin:!0,snow:0,relief:0,shine:0.16});else this.add(i,/_wall/.test(n)?900:/_post/.test(n)?400:60,{...Iu,snow:/^w/.test(n)?0.7:0.86})}this.packs.push(e)}hasPack(e){return this.packs.includes(e)}add(e,t,n){let i=new El(this.a,e,t,this.u,n);this.models[e]=i;for(let s of i.meshes)this.scene.add(s)}name(e,t){if(this.a.models[`f${e}_${t}`])return`f${e}_${t}`;for(let n of this.packs)if(this.a.models[`f${n}_${t}`])return`f${n}_${t}`;return this.a.models[t]?t:"w1_post"}batch(e,t,n=!1){let i=new Lu(e,t,n?this.bMat:this.uMat,n?this.bDepth:this.uDepth);return this.scene.add(i.mesh),i}loadMap(e,t,n,i,s){if(this.size=e,this.seed=s,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((m)=>{if(m instanceof Yt)m.geometry.dispose()});this.root=new Wi,this.scene.add(this.root),this.puffs=[],this.shots=[],this.flight=null,this.blazes=[],this.dead=[],this.falling=[];let r=this.pad,a=e+r*2+1;this.hs=a,this.h=new Float32Array(a*a);let o=(m,p)=>m>=0&&p>=0&&m<e&&p<e&&t[p*e+m]==="1";for(let m=0;m<a;m++)for(let p=0;p<a;p++){let _=p-r,v=m-r,b=Jn(_/10,v/10,s+40)*1.9+Jn(_/3.5,v/3.5,s+41)*0.32;for(let A of n){let P=Math.hypot(_-A.x,v-A.y);if(P<9)b=0.95+(b-0.95)*Math.max(0,Math.min(1,(P-4)/5))}let T=0;for(let[A,P]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(_+A,v+P))T++;if(T)b=T===4?0.02:0.3;let E=Math.max(0,-_,-v,_-e,v-e),x=Math.max(-_,-v,0)>=Math.max(_-e,v-e,0)?1.25:0.42,M=0.35+Jn(_/4.2,v/4.2,s+3)*1.1+Math.abs(Jn(_/1.7,v/1.7,s+4)-0.5)*0.7;this.h[m*a+p]=b+(E>1?Math.min(9,(E-1)*0.8)*M*x:0)}let l=new Float32Array(e*e);for(let[,m,p,_]of i)if(m===0){for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++)if(p+b>=0&&_+v>=0&&p+b<e&&_+v<e)l[(_+v)*e+p+b]+=0.16/(1+Math.hypot(b,v))}let c=new Float32Array(a*a*3),h=new Float32Array(a*a*4),u=new Float32Array(a*a*4),d=[];for(let m=0;m<a;m++)for(let p=0;p<a;p++){let _=p-r,v=m-r,b=m*a+p;c[b*3]=_,c[b*3+1]=this.h[b],c[b*3+2]=v;let T=this.h[m*a+Math.min(a-1,p+1)]-this.h[m*a+Math.max(0,p-1)],E=this.h[Math.min(a-1,m+1)*a+p]-this.h[Math.max(0,m-1)*a+p],x=Math.hypot(T,E)/2,M=0;for(let[B,L]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(_+B,v+L))M++;let A=Jn(_/5.5,v/5.5,s+22)*0.65+Jn(_/2,v/2,s+23)*0.35,P=[1,0,0,0,0,0,0,0];if(P[1]=Math.max(0,Math.min(1.2,(A-0.56)*6)),P[2]=Math.max(0,Math.min(2.5,(x-0.42)*5)),_>=0&&v>=0&&_<e&&v<e)P[4]=Math.min(1.1,Math.max(0,l[v*e+_]-0.42)*1.5);if(M===4)P[0]=0.12,P[1]=P[4]=0,P[5]=1.6;else if(M)P[5]=0.55,P[6]=0.35;if(h.set(P.slice(0,4),b*4),u.set(P.slice(4),b*4),p<a-1&&m<a-1)d.push(b,b+a,b+1,b+1,b+a,b+a+1)}let f=new At;f.setAttribute("position",new Et(c,3)),f.setAttribute("wA",new Et(h,4)),f.setAttribute("wB",new Et(u,4)),f.setIndex(d),f.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let m of n)this.tread(m.x,m.y,4.6,230);this.wearTex?.dispose(),this.shadeMap=new Uint8Array(e*e),this.wearTex=new ui(new Uint8Array(e*e*2),e,e,Ai),this.wearTex.magFilter=this.wearTex.minFilter=$t,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex,this.glow=new Uint8Array(e*e*4),this.glowTex?.dispose(),this.glowTex=new ui(this.glow,e,e,Pn),this.glowTex.magFilter=this.glowTex.minFilter=$t,this.glowTex.needsUpdate=!0,this.u.uGlow.value=this.glowTex;let g=new Yt(f,this.groundMaterial());g.receiveShadow=!0,this.root.add(g),this.stones=[];let y=new Set(i.map(([,,m,p])=>p*e+m));for(let m=0;m<e*1.6;m++){let p=(b)=>Jn(m*13.7+b*31.1,b*7.3+m*0.91,s+77),_=p(1)*e*1.3-e*0.15,v=p(2)*e*1.3-e*0.15;if(y.has((v|0)*e+(_|0))||o(_|0,v|0)||n.some((b)=>Math.hypot(b.x-_,b.y-v)<7))continue;this.stones.push({x:_,y:v,r:p(3)*6.3,k:m})}this.nodes.clear();for(let[m,p,_,v]of i)this.nodes.set(m,{t:p,x:_,y:v});this.nodesDirty=!0,this.shade([]),this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new ui(new Uint8Array(e*e),e,e,zo),this.fogTex.magFilter=this.fogTex.minFilter=$t,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(255,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}wearChanged(){if(!this.wearTex)return;let e=this.wearTex.image.data,t=this.wear,n=this.shadeMap;for(let i=0;i<t.length;i++)e[i*2]=t[i],e[i*2+1]=n[i];this.wearTex.needsUpdate=!0}shade(e){let t=this.size,n=new Float32Array(t*t),i=this.shadeMap;for(let s of this.nodes.values())n[s.y*t+s.x]=s.t===0?0.62:0.4;for(let s of e)if(s.t!=="farm"){for(let r=s.ty;r<s.ty+s.size;r++)for(let a=s.tx;a<s.tx+s.size;a++)if(a>=0&&r>=0&&a<t&&r<t)n[r*t+a]=1}for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=n[s*t+r]*0.4;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)if((l||o)&&r+l>=0&&s+o>=0&&r+l<t&&s+o<t)a+=n[(s+o)*t+r+l]*(l&&o?0.06:0.09);i[s*t+r]=Math.min(255,a*255)}this.wearChanged()}groundMaterial(){let e=new ba({specular:new We(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; ${Ps}`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`+Al),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; ${Ps}
        uniform sampler2DArray uGround; uniform sampler2D uWear; ${Uu}
        float gLum, gIce, gOcc;
        ${Im}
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
        vec2 wo = texture2D(uWear, vWorld.xz / uSize).rg;
        if (vWorld.x < 0. || vWorld.z < 0. || vWorld.x > uSize || vWorld.z > uSize) wo = vec2(0.);
        float worn = wo.x; gOcc = wo.y;
        sum = vec3(0.); wsum = 1e-5;
        ground(0., max(vA.x - worn * .85, 0.), uv, dx, dy); ground(1., vA.y * (1. - worn), uv2, ex, ey); ground(2., vA.z, uv2 * vec2(1., 1.), ex, ey);
        ground(3., vA.w + max(worn - .45, 0.) * 2.6, uv * 1.6, dx * 1.6, dy * 1.6); ground(4., vB.x, uv, dx, dy); ground(5., vB.y, uv * .8, dx * .8, dy * .8);
        ground(6., vB.z + smoothstep(.1, .5, worn) * 1.15, uv2, ex, ey);
        vec3 alb = sum / wsum;
        float macro = sin(vWorld.x * .31 + sin(vWorld.z * .23) * 2.) * sin(vWorld.z * .27 + sin(vWorld.x * .19) * 2.);
        alb *= .84 + .1 * macro;
        gLum = dot(alb, vec3(.33)); gIce = clamp(vB.y - .6, 0., 1.);
        diffuseColor.rgb *= alb;`).replace("#include <normal_fragment_maps>","normal = relief(-vViewPosition, normal, gLum, .075);").replace("#include <specularmap_fragment>","float specularStrength = .5 + gIce * 7.;").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= 1.1 - .72 * gOcc; reflectedLight.directDiffuse *= 1. - .22 * gOcc;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
        // Eis spiegelt den Himmel, Schnee glitzert, wenn man nah genug ist
        vec3 vd = normalize(vViewPosition);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze * 1.25 + vec3(.05, .07, .1), gIce * (.14 + .5 * pow(1. - clamp(dot(normal, vd), 0., 1.), 2.)));
        float gd = length(vViewPosition);
        if (gd < 34. && gLum > .45) {
          vec2 gq = floor(vWorld.xz * 19.); float gh = fract(sin(dot(gq, vec2(12.9898, 78.233))) * 43758.5453);
          gl_FragColor.rgb += step(.985, gh) * smoothstep(.86, 1., fract(gh * 91. + dot(vd, vec3(9., 5., 7.)))) * (1. - gd / 34.) * (1. - gOcc) * vec3(1.1, 1.15, 1.3);
        }`+Nu)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}plant(e){this.nodes.clear(),this.shots=[],this.puffs=[],this.dead=[],this.falling=[],this.blazes=[];for(let[t,n,i,s]of e)this.nodes.set(t,{t:n,x:i,y:s});this.nodesDirty=!0}removeNode(e){let t=this.nodes.get(e);if(!t)return null;return this.nodes.delete(e),this.nodesDirty=!0,t}updateFog(e,t,n,i){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?0.5:0;if(s[l]!==c){let h=s[l];if(s[l]+=(c-h)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(h<0.02&&s[l]>=0.02)o=!0;r[l]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let c=(r*9301+49297)%233280/233280,h=(r*7219+3331)%104729/104729,u=this.height(o,l);if(a.t===0){let d=h<0.68?"tree0":h<0.78?"tree1":"tree2",f=0.72+c*0.42;n[d].add(o+(c-0.5)*0.5,u-0.05,l+(h-0.5)*0.5,c*6.28,f,s,1,1,0,r%7,f*(0.9+h*0.3))}else if(a.t===1)n.bush.add(o,u-0.03,l,c*6.28,1.05+h*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,u-0.04,l,c*6.28,0.95+h*0.25,s,1,1,0,0,1.25)}this.stones=this.stones.filter((r)=>!r.until||r.until>this.time);for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.4+r.k%7*0.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(e))this.models[e].begin();this.banner.begin(),this.ornaments.begin(),this.brazier.begin(),this.fire.begin(),this.lights.length=0,this.scaf.begin(),this.gift.begin(),this.big.length=0,this.ringN=0,this.padN=0,this.beamN=0,this.barN=0}padN=0;beamN=0;barN=0;mat4=new ht;inView(e,t,n=0){if(this.eye&&Math.hypot(e-this.eye.x,t-this.eye.z)<8)return!0;let i=this.v3.set(e,0.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-0.12&&i.y<s}crowd=0;troops=0;sortCrowd(){let e=this.troops,t=[[0,30,70],[34,80,150],[70,140,240]][this.quality],i=e>t[2]?3:e>t[1]?2:e>t[0]||this.dist>34?1:0;if(i>this.crowd||i<this.crowd&&e<t[this.crowd-1]*0.8)this.crowd=i;else if(this.crowd===1&&i===0&&this.dist<31&&e<=t[0])this.crowd=0;let s=this.dist>33||this.quality===0||!!this.eye;for(let r in this.models){let a=!!this.a.models[r].clips,o=this.models[r];if(o.detail(a?this.crowd>(this.eye?1:0)||this.quality===0:s),a)o.shadows(this.crowd<(this.quality>1?3:2))}this.troops=0}unit(e,t,n,i,s,r,a,o,l,c,h=0){let u=(f,g,y,m,p,_)=>{let v=this.a.models[f].clips,[b,T]=v[o]??v.idle,E=((l+m)%1+1)%1*T,x=Math.floor(E);this.models[f].add(g,this.height(g,y),y,-_,p,this.teams[a],b+x,b+(x+1)%T,E-x,0)},d=n*0.618%1;if(this.troops++,this.crowd>1)c=Math.min(c,this.crowd>2?1:2);if(e==="villager")u(this.name(h,wr(e,t,n)),i,s,d,1.16+d*0.06,r);else if(ks[e]==="foot"||ks[e]==="shot"){let f=Math.cos(r),g=Math.sin(r),y=ks[e]==="foot"?[[0.24,0],[-0.19,0.31],[-0.19,-0.31]]:[[0.12,0.24],[0.12,-0.24],[-0.24,0]],m=this.quality===0||this.crowd>2;for(let p=0;p<Math.min(c,m?1:3);p++){let[_,v]=m?[0,0]:y[p],b=(n*7+p*13)%10*0.006;u(this.name(h,wr(e,t)),i+f*(_+b)-g*v,s+g*(_+b)+f*v,d+p*(o==="attack"?0.12:0.31),1.08+b,r+(b-0.03)*3)}}else u(this.name(h,wr(e,t)),i,s,e==="catapult"||e==="ram"?0:d,1.1,r)}self(e,t,n,i,s,r,a,o,l=0){let h=this.name(l,wr(e,t)),u=this.a.models[h].clips,[d,f]=u[a]??u.idle,g=(o%1+1)%1*f,y=Math.floor(g);if(this.models[h].add(n,this.height(n,i),i,-s,1.12,this.teams[r],d+y,d+(y+1)%f,g-y,0),Te[e].siege)return e==="ram"?{ahead:-1.1,side:0,up:2.5}:{ahead:-1.7,side:0.25,up:1.7};let m=Rm(this.a,h,d+y),p=Rm(this.a,h,d+(y+1)%f),_=g-y;return{ahead:(m[0]+(p[0]-m[0])*_)*1.12,side:(m[2]+(p[2]-m[2])*_)*1.12,up:(m[1]+(p[1]-m[1])*_)*1.12}}building(e,t,n,i,s,r,a=0,o=0,l=0){let c=Fe[e].size,h=n+c/2,u=i+c/2,d=this.height(h,u),f=this.teams[s];if(e==="wonder"){let p=2.55*Math.max(0.12,r);if(this.big.push({x:h,y:d,z:u,s:p}),r>=1)this.ornaments.add(h,d,u,0,1,f),this.light(h,u,8,0.7);else this.scaf.add(h,d-0.1,u,0,c*0.8,this.white,0,0,-1,0,5)}else{let p=this.name(l,wl(e,t,a,o)),_=this.a.models[p].hi[1];if(this.models[p].add(h,d,u,e==="house"&&a%2?Math.PI/2:0,1,f,r,_),r<1&&e!=="farm")this.scaf.add(h,d-0.1,u,0,c*0.96,this.white,0,0,-1,0,Math.min(3,_)*0.8)}if(e==="farm"||r<1)return;let g=c/2-0.12,y=c>=3?0.92:0.6,m=this.u.uNight.value;if(this.banner.add(h+g,this.height(h+g,u+g),u+g,-Math.PI/4,y,f),e==="tc"||e==="wonder"||e==="castle")for(let[p,_]of[[g,-g],[-g,g]])this.banner.add(h+p,this.height(h+p,u+_),u+_,-Math.PI/4,y,f);if(e==="tc"||e==="barracks"||e==="castle"||e==="temple")this.torch(h+g*0.45,u+g+0.18,a),this.torch(h+g+0.18,u+g*0.45,a+3);else if(e==="smithy")this.light(h,u+0.8,3.4,0.35+m*0.4);else if(e!=="tower"&&m>0.05)this.light(h+g*0.6,u+g*0.6,c*0.8+1,m*0.42)}torch(e,t,n,i=1){let s=this.height(e,t);this.brazier.add(e,s,t,n,i,this.white),this.flame(e,s+0.42*i,t,0.42*i,n)}flame(e,t,n,i,s,r=!0){let a=this.u.uNight.value;if(this.fire.add(e,t,n,i,s,0),!r)return;this.fire.add(e,t+i*0.4,n,i*(2.4+a*1.2),s,1),this.light(e,n,2.2+i*2.4,(0.22+0.55*a)*Math.min(1.4,0.7+i*0.6)*(0.88+0.12*Math.sin(this.time*11+s*7)))}light(e,t,n,i){if(this.lights.length<640)this.lights.push(e,t,n,i)}paintLights(){if(this.time-this.glowAt<0.07||!this.glowTex)return;this.glowAt=this.time;let e=this.glow,t=this.size,n=this.lights;e.fill(0);for(let i=0;i<n.length;i+=4){let s=n[i],r=n[i+1],a=n[i+2],o=n[i+3]*255;for(let l=Math.max(0,Math.floor(r-a));l<=Math.min(t-1,r+a);l++)for(let c=Math.max(0,Math.floor(s-a));c<=Math.min(t-1,s+a);c++){let h=((c+0.5-s)**2+(l+0.5-r)**2)/(a*a);if(h>=1)continue;let u=o*(1-h)**2,d=(l*t+c)*4,f=e[d]+u*(1-e[d]/255);e[d]=f,e[d+1]=f*0.46,e[d+2]=f*0.13}}this.glowTex.needsUpdate=!0}burning(e,t,n,i,s,r,a=!0){let o=Math.max(1,Math.round(Math.min(7,n*1.7)*r)),l=this.height(e,t);for(let c=0;c<o;c++){let h=s*1.7+c*2.4,u=n*0.36*Math.sqrt((c+0.6)/o),d=i*(0.35+0.5*((c*0.618+s*0.37)%1));this.flame(e+Math.cos(h)*u,l+d,t+Math.sin(h)*u,0.55+0.5*((c*0.41+s*0.13)%1),s+c,a&&c%2===0)}if(Math.random()<0.1*o)this.puff(e+(Math.random()-0.5)*n*0.6,l+i,t+(Math.random()-0.5)*n*0.6,{vx:0.3,vy:1.1,max:2.4,size:0.4,grow:0.55,r:0.13,g:0.12,b:0.12,a:0.5});if(Math.random()<0.2*o)this.ember(e+(Math.random()-0.5)*n*0.7,l+i*0.6,t+(Math.random()-0.5)*n*0.7)}ember(e,t,n){this.puff(e,t,n,{vx:(Math.random()-0.3)*0.8,vy:2.2+Math.random(),vz:(Math.random()-0.5)*0.8,max:0.9+Math.random()*0.6,size:0.05+Math.random()*0.04,r:1,g:0.55,b:0.15,a:1,lit:!0})}blaze(e,t,n,i){if(this.blazes.length<40)this.blazes.push({x:e,z:t,r:n,until:this.time+i})}fell(e,t,n,i,s,r,a,o){if(this.dead.length>60||Te[e].siege||e==="trader")return;let l=this.name(n,wr(e,t,o)),c=this.a.models[l].clips,[h,u]=c.attack??c.idle;this.dead.push({m:l,x:i,z:s,dir:r,team:a,t:0,f:h+o%u,side:o%2?1:-1})}collapse(e,t,n,i,s,r,a,o){if(e==="farm"||e==="wonder"||this.falling.length>24)return;let l=this.name(s,wl(e,t,n,i)),c=Fe[e].size;if(e!=="wall"&&e!=="gate")this.falling.push({m:l,x:r,z:a,ry:e==="house"&&n%2?Math.PI/2:0,team:o,t:0,h:this.a.models[l].hi[1],size:c});for(let h=0;h<c*3&&this.stones.length<900;h++)this.stones.push({x:r+(Math.random()-0.5)*c,y:a+(Math.random()-0.5)*c,r:Math.random()*6,k:h*7+3,until:this.time+40});this.nodesDirty=!0}fallen(e){let t=this.crowd>1?4:9;this.dead=this.dead.filter((n)=>{if(n.t+=e,n.t>t||!this.inView(n.x,n.z))return n.t<=t;let i=Math.min(1,n.t/0.55),s=this.height(n.x,n.z)+0.06-Math.max(0,n.t-t+1.5)*0.35;return this.eul.set(n.side*i*i*1.5,-n.dir,0,"YXZ"),this.models[n.m].addMatrix(this.mat4.compose(this.v3.set(n.x,s,n.z),this.qt.setFromEuler(this.eul),this.s3.setScalar(1.1)),this.teams[n.team],n.f,n.f),!0}),this.falling=this.falling.filter((n)=>{n.t+=e;let i=n.t/1.5,s=this.height(n.x,n.z);if(i>=1)return!1;this.eul.set(i*i*0.16,n.ry,i*i*0.12,"YXZ"),this.models[n.m].addMatrix(this.mat4.compose(this.v3.set(n.x+Math.sin(n.t*40)*0.03,s-i*i*n.h*1.05,n.z),this.qt.setFromEuler(this.eul),this.s3.setScalar(1)),this.teams[n.team],1,1);for(let r=0;r<2;r++)this.puff(n.x+(Math.random()-0.5)*n.size,s+0.2,n.z+(Math.random()-0.5)*n.size,{vx:(Math.random()-0.5)*1.6,vz:(Math.random()-0.5)*1.6,vy:0.5,max:1.6,size:0.5,grow:0.9,r:0.62,g:0.6,b:0.6,a:0.45});return!0}),this.blazes=this.blazes.filter((n)=>{let i=n.until-this.time;if(i<=0)return!1;let s=Math.round(4+n.r*4),r=Math.min(1,i*0.8);for(let a=0;a<s;a++){let o=a*2.4+n.x,l=n.r*Math.sqrt((a+0.5)/s),c=n.x+Math.cos(o)*l,h=n.z+Math.sin(o)*l;this.flame(c,this.height(c,h),h,(0.45+0.3*(a*0.37%1))*r,a+n.x,a%4===0)}if(Math.random()<0.25)this.ember(n.x,this.height(n.x,n.z)+0.3,n.z);return!0})}eul=new Sn;s3=new O;rampart(e,t,n,i,s,r,a,o=0){let l=this.name(o,e),c=this.a.models[l].hi[1],h=this.height(t,n);if(this.models[l].add(t,h-0.08,n,i,1,this.teams[r],a,c,0,0,1,s),a>=1&&e==="w3_post")this.flame(t,h+c-0.12,n,0.4,t+n)}big=[];present(e,t,n){let i=this.height(e,t);this.gift.add(e,i+Math.abs(Math.sin(this.time*2.5+n))*0.22,t,this.time+n,1,this.white),this.flat(this.beams,this.beamN++,e,i,t,1,1,"#ffb52e")}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}tile(e,t,n){this.flat(this.pads,this.padN++,e,this.height(e,t)+0.12,t,1,1,n)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,new We(o))}bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=Cm)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r,a=0.7){if(this.shots.length>260)return;this.shots.push({x0:e,y0:this.height(e,t)+a,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:r,kind:s})}fly(e){this.flight={t:0,a:e}}effects(e){let t=this.models;if(t.arrow.begin(),t.stone.begin(),this.sleigh.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1){if(a.kind&1)this.burst(a.x1,a.z1,14,[0.86,0.88,0.92],1.9),this.burst(a.x1,a.z1,14,[0.32,0.26,0.2],1.6),this.shake=Math.max(this.shake,0.12);if(a.kind&2)for(let f=0;f<(a.kind&1?14:3);f++)this.ember(a.x1+(Math.random()-0.5)*0.5,a.y1-0.1,a.z1+(Math.random()-0.5)*0.5);return!1}let l=Math.hypot(a.x1-a.x0,a.z1-a.z0),c=a.kind&1?l*0.45:l*0.12,h=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,d=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*c;if(a.kind&2){if(this.flame(h,d-0.12,u,a.kind&1?0.95:0.34,a.x0+a.t,a.kind>2||this.shots.length<40),Math.random()<0.7)this.puff(h,d,u,{grow:-0.15,max:0.4,size:a.kind&1?0.42:0.13,r:1,g:0.42,b:0.1,a:0.7,lit:!0})}if(a.kind&1){if(t.stone.add(h,d,u,o*5,1.1,this.white),Math.random()<0.6)this.puff(h,d,u,{max:0.6,size:0.16,r:0.6,g:0.6,b:0.62,a:0.5})}else this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*c*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(h,d,u),this.qt,this.one),this.white);return!0}),this.flight){let a=this.flight,o=this.size/2,l=this.size*0.85;a.t+=e/9;let c=(a.t-0.5)*2*l,h=o+Math.cos(a.a)*c,u=o+Math.sin(a.a)*c,d=6.5+Math.sin(a.t*9)*0.5+(a.t-0.5)**2*12;this.sleigh.add(h,d,u,-a.a,1.35,this.white,0,0,-1,0,1.35,Math.cos(a.t*9)*0.08);for(let f=0;f<2;f++)this.puff(h-Math.cos(a.a)*2.4+Math.random()-0.5,d+0.4,u-Math.sin(a.a)*2.4+Math.random()-0.5,{vy:-0.5,max:1.4,size:0.13,r:1,g:0.85,b:0.4,a:1,lit:!0});if(a.t>=1)this.flight=null}t.arrow.end(),t.stone.end(),this.sleigh.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)*(a.lit?-1:1)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}daylight(){let e=this.clock/nM%1,t=Pu.findIndex((r)=>r.t>e),n=Pu[t-1],i=Pu[t],s=(e-n.t)/(i.t-n.t);this.sun.color.lerpColors(n.sun,i.sun,s),this.sun.intensity=n.si+(i.si-n.si)*s,this.hemi.color.lerpColors(n.sky,i.sky,s),this.hemi.groundColor.lerpColors(n.low,i.low,s),this.hemi.intensity=n.hi+(i.hi-n.hi)*s,this.u.uHaze.value.lerpColors(n.haze,i.haze,s),this.u.uNight.value=n.night+(i.night-n.night)*s}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(46,this.dist))}look(e){let t=!!this.eye;if(this.eye=e,t===!!e)return;this.sky.visible=!!e,this.camera.near=e?0.06:1,this.u.uClear.value=e?0.24:0,this.camera.up.set(0,1,0),this.resize()}placeCamera(){if(this.eye)this.target.set(this.eye.x,0,this.eye.z),this.dist=24;this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;if(this.eye){let d=this.eye;this.camera.position.set(d.x+s*0.3,this.height(d.x,d.z)+d.h+r*0.3,d.z),this.camera.rotation.set(d.pitch,-d.yaw-Math.PI/2,d.roll,"YXZ"),this.sky.position.copy(this.camera.position)}else this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n);if(!this.eye)this.camera.lookAt(e.x+s,i+r,e.z);this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,h=Math.round(e.x/c)*c,u=Math.round(e.z/c)*c;o.target.position.set(h,0,u),o.position.set(h-17,25,u+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}ray=new cl;ground(e,t){let n=this.canvas.clientWidth,i=this.canvas.clientHeight;this.ray.setFromCamera(new ae(e/n*2-1,1-t/i*2),this.camera);let s=this.ray.ray.origin,r=this.ray.ray.direction,a=0.5,o=0,l=0;for(let c=0;c<4;c++){let h=(a-s.y)/r.y;o=s.x+r.x*h,l=s.z+r.z*h,a=this.height(o,l)}return{x:o,y:l}}above(e,t,n){let i=this.ground(e,t),s=this.ray.ray.direction,r=n/-s.y;return{x:i.x-s.x*r,y:i.y-s.z*r}}v3=new O;qt=new Ln;upv=new O(0,1,0);one=new O(1.25,1.25,1.25);screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}pan(e,t,n,i){let s=this.ground(e,t),r=this.ground(n,i);this.target.x+=s.x-r.x,this.target.z+=s.y-r.y,this.placeCamera()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio||1,[1,1.4,2][this.quality]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.u.uRes.value.set(this.canvas.width,this.canvas.height),this.camera.aspect=e/t,this.camera.fov=this.eye?64:e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;if(this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.daylight(),this.u.uAir.value.set(this.time*0.012,this.time*0.007,this.u.uNight.value,0),this.fallen(e),this.shake=Math.max(0,this.shake-e*0.5),this.big.length)this.nodesDirty=!0;if(this.fillNodes(),this.big.length){let n=this.models.tree2;for(let i of this.big)n.add(i.x,i.y,i.z,0.4,i.s,this.white,1,1,0,0);n.end()}for(let n in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(n))this.models[n].end();this.banner.end(),this.ornaments.end(),this.brazier.end(),this.scaf.end(),this.gift.end();for(let[n,i]of[[this.rings,this.ringN],[this.pads,this.padN],[this.beams,this.beamN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.sortCrowd(),this.effects(e),this.fire.end(),this.paintLights(),this.placeCamera(),this.renderer.render(this.scene,this.camera)}portraits(e,t,n,i,s){let a=[],o=new ha,l=new mn(24,1,0.1,60);o.add(new Ma("#dbe8ff","#9c8f9f",2));let c=new Sa("#ffe2ba",3);c.position.set(1,4,5),o.add(c);let h=document.createElement("canvas"),u=h.getContext("2d");h.width=h.height=144;let d=(p,_,v,b)=>{o.add(..._);let T=Math.max(v,b*1.05)*0.5;l.position.set(0,v*0.5+T*1.7,T*4.7),l.lookAt(0,v*0.47,0);let E=this.renderer,x=E.getPixelRatio(),M=this.u.uFogOn.value,A=this.u.uNight.value,P=this.u.uHaze.value.clone(),C=Math.min(144,this.canvas.width,this.canvas.height);this.u.uFogOn.value=0,this.u.uNight.value=0,this.u.uAir.value.set(0,0,0,0),this.u.uHaze.value.setRGB(0.36,0.43,0.55),this.u.uRes.value.set(C,C),E.setViewport(0,0,C/x,C/x),E.setScissor(0,0,C/x,C/x),E.setScissorTest(!0),E.setClearColor(0,0),E.render(o,l),u.clearRect(0,0,144,144),u.drawImage(this.canvas,0,this.canvas.height-C,C,C,0,0,144,144),s[p]=h.toDataURL("image/png"),E.setScissorTest(!1),E.setViewport(0,0,this.canvas.width/x,this.canvas.height/x),this.u.uFogOn.value=M,this.u.uNight.value=A,this.u.uHaze.value.copy(P),this.u.uRes.value.set(this.canvas.width,this.canvas.height),o.remove(..._)},f=(p,_,v,b,T,E,x=0)=>{a.push(()=>{let M=this.name(n,_),A=new El(this.a,M,1,this.u,{skin:!!E,snow:0.15,relief:0,shine:0.2,leaf:M.startsWith("tree")||M==="bush",ore:M==="mine1",build:!E&&(p==="age"||p==="walls"||p==="towers"||p==="castles"||!!Fe[p])&&p!=="wonder"}),P=E?this.a.models[M].clips[E][0]+x:1;A.begin(),A.add(0,0,0,T,1,this.teams[e],P,E?P:9),A.end(),d(p,A.meshes,v,b);for(let C of A.meshes)C.geometry.dispose(),C.dispose()})},g=(p)=>this.a.models[this.name(n,p)].hi[1],y=(p)=>wr(p,t);f("villager","villager",1.25,0.8,-0.9,"walk",3),f("spear",y("spear"),1.4,0.9,-0.9,"idle"),f("archer",y("archer"),1.25,1,-0.9,"attack",6),f("knight",y("knight"),1.9,1.7,-0.7,"idle"),f("scout",y("scout"),1.75,1.6,-0.7,"idle"),f("catapult","catapult",1.3,2.1,-0.7,"idle"),f("sword",y("sword"),1.4,1,-0.9,"attack",4),f("skirm",y("skirm"),1.4,1.1,-0.9,"attack",5),f("crossbow","crossbow",1.35,1.1,-0.9,"attack",4),f("healer","healer",1.35,0.9,-0.9,"attack",5),f("horsearcher","horsearcher",1.9,1.7,-0.7,"idle"),f("elephant","elephant",2.7,2.4,-0.7,"idle"),f("ram","ram",1.7,2.2,-0.7,"idle"),f("trader","trader",1.3,1.5,-0.7,"idle");for(let p of Object.keys(Fe)){if(p==="wonder")continue;let _=wl(p,p==="tc"?t:Math.max(t,Fe[p].age),1,p==="tower"?i.towers:p==="castle"?i.castles:i.walls);f(p,_,Math.max(0.4,g(_)),Fe[p].size*1.08,p==="farm"?0.4:p==="wall"||p==="gate"?0.35:0)}for(let[p,_,v]of[["walls",`w${Math.min(3,i.walls+2)}_gate`,2.8],["towers",`tower${Math.min(3,i.towers+2)}`,1.6],["castles",`castle${Math.min(3,i.castles+2)}`,4.4]])f(p,_,g(_),v,p==="castles"?0:0.35);let m=wl("tc",Math.min(5,t+1),1);f("age",m,g(m),4.4,0),f("wonder","tree2",3.2,1.6,0);for(let[p,_]of[["fire",1],["volley",0],["blaze",2]])a.push(()=>{let v=new El(this.a,_===2?"stone":"arrow",3,this.u,{skin:!1,snow:0,relief:0,shine:0.1}),b=new _l(this.u);if(v.begin(),b.begin(),_===2)v.add(0,0.2,0,0.4,1.7,this.white),b.add(0,0.05,0.3,1.1,1,0),b.add(-0.2,0.1,0.35,0.8,4,0);else for(let T=-1;T<=1;T++)if(_===0||!T){if(this.eul.set(0,0,0.7+T*0.3),v.addMatrix(this.mat4.compose(this.v3.set(T*0.22,0.45,0),this.qt.setFromEuler(this.eul),this.s3.setScalar(_?2:1.6)),this.white),_)b.add(-0.22,0.6,0.2,0.7,2,0)}v.end(),b.end(),d(p,[...v.meshes,b.mesh],0.95,0.95);for(let T of v.meshes)T.geometry.dispose(),T.dispose()});for(let[p,_]of[["food",Sm()],["wood",wm()],["gold",Tm()]])a.push(()=>{let v=new Lu(_.build(),1,this.uMat,null);v.begin(),v.add(0,0,0,0.5,1,this.white),v.end(),d(p,[v.mesh],0.62,0.8)});return a}}var Pm=()=>Object.fromEntries(is.map((e)=>[e,0]));class Fu{you=-1;size=0;mv=1;peace=0;terrain="";players=[];starts=[];units=new Map;buildings=new Map;gifts=new Map;own=new Map;nodeAt=new Map;vis=new Uint8Array(1);explored=new Uint8Array(1);me={food:0,wood:0,gold:0,pop:0,cap:0,age:1,bell:0,rates:{food:100,wood:100},path:[],...Pm()};stats=[];tick=0;pause=!1;lag=115;wonder=null;start(e){this.you=e.you,this.mv=e.mv,this.peace=e.peace,this.size=e.size,this.terrain=e.terrain,this.players=e.players,this.starts=e.starts,this.units.clear(),this.buildings.clear(),this.gifts.clear(),this.own.clear(),this.nodeAt.clear();for(let[t,n,i,s]of e.nodes)this.nodeAt.set(s*e.size+i,{id:t,t:n});this.vis=new Uint8Array(e.size*e.size),this.explored=new Uint8Array(e.size*e.size);for(let t=0;t<e.explored.length;t++)if(e.explored[t]==="1")this.explored[t]=1;this.wonder=null,this.lag=115,this.tick=0,this.pause=!1}get all(){return this.you<0}ally(e){return e>=0&&this.you>=0&&this.players[e].team===this.players[this.you].team}enemy(e){return e>=0&&!this.ally(e)}apply(e,t){if(this.tick=e.k,this.pause=e.pause,this.stats=e.pl,e.me){let[n,i,s,r,a,o,l,c,h,u,...d]=e.me;this.me={food:n,wood:i,gold:s,pop:r,cap:a,age:o,bell:l,rates:{food:c,wood:h},path:zr.filter((f,g)=>u&1<<g),...Pm()},is.forEach((f,g)=>{this.me[f]=d[g]})}for(let n of e.r)this.units.delete(n),this.buildings.delete(n),this.gifts.delete(n),this.own.delete(n);for(let n of e.e)if(n[1]===0){let[i,,s,r,a,o,l,c,h,u,d]=n,f=a/32,g=o/32,y=h/64*6.2832,m=this.units.get(i);if(!m)this.units.set(i,{id:i,t:Su[s],o:r,x:f,y:g,sx:f,sy:g,tx:f,ty:g,at:t,dir:y,tdir:y,hp:l,anim:c,carry:u,phase:i,walk:0,beat:0,hurt:0,burn:d===1});else{if(l<m.hp)m.hurt=t;if(Math.hypot(f-m.x,g-m.y)>4)m.x=f,m.y=g;m.sx=m.x,m.sy=m.y,m.tx=f,m.ty=g,m.at=t,m.tdir=y,m.hp=l,m.anim=c,m.carry=u,m.o=r,m.burn=d===1}}else if(n[1]===1){let[i,,s,r,a,o,l,c,h,u,d]=n,f=Ki[s],g=Fe[f].size,y=this.buildings.get(i);this.buildings.set(i,{id:i,t:f,o:r,tx:a,ty:o,size:g,x:a+g/2,y:o+g/2,hp:l,prog:c/100,age:h,busy:(u&1)===1,burn:(u&2)===2,lvl:d,hurt:y&&l<y.hp?t:y?.hurt??0})}else if(n[1]===3)this.gifts.set(n[0],{id:n[0],x:n[4]/32,y:n[5]/32});for(let n of e.b)this.own.set(n[0],{queue:n[1],rally:n[2],rallyRes:n[3],auto:n[4],held:n[5]})}forts(){let e=new Map;for(let t of this.buildings.values())if(t.t==="wall"||t.t==="gate")for(let n=0;n<t.size;n++)for(let i=0;i<t.size;i++)e.set((t.ty+n)*this.size+t.tx+i,t);return e}look(){let e=this.size,t=this.vis;t.fill(0);let n=(i,s,r)=>{let a=Math.max(0,Math.ceil(s-r-0.5)),o=Math.min(e-1,Math.floor(s+r-0.5));for(let l=a;l<=o;l++){let c=Math.sqrt(Math.max(0,r*r-(l+0.5-s)**2)),h=Math.max(0,Math.ceil(i-c-0.5)),u=Math.min(e-1,Math.floor(i+c-0.5));if(u>=h)t.fill(1,l*e+h,l*e+u+1),this.explored.fill(1,l*e+h,l*e+u+1)}};for(let i of this.units.values())if(this.ally(i.o))n(i.tx,i.ty,Te[i.t].sight);for(let i of this.buildings.values())if(this.ally(i.o))n(i.x,i.y,(i.prog<1?3:Fe[i.t].sight)+i.size/2);if(this.wonder)n(this.wonder.x,this.wonder.y,3)}buildingAt(e,t){for(let n of this.buildings.values())if(e>=n.tx&&t>=n.ty&&e<n.tx+n.size&&t<n.ty+n.size)return n;return null}tileFree(e,t){let n=this.size;return e>=1&&t>=1&&e<n-1&&t<n-1&&this.explored[t*n+e]===1&&this.terrain[t*n+e]==="0"&&!this.nodeAt.has(t*n+e)&&!this.buildingAt(e+0.5,t+0.5)}}var Rl=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Lm=(e)=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Tr="#3a2a18";class Ou{root;feed;eyes;head;people;canvas;over;troops=new Map;land=null;grid="";size=0;last=null;html="";constructor(e){this.root=e;e.innerHTML='<header></header><div class="map"><canvas></canvas><canvas></canvas></div><div class="eyes"><i class="hit"></i><i class="lid"></i><p></p></div><div class="people"></div><div class="news" aria-live="polite"></div><button class="plain out" data-a="leave">Verlassen</button>',this.head=e.querySelector("header"),this.people=e.querySelector(".people"),this.feed=e.querySelector(".news"),[this.canvas,this.over]=[...e.querySelectorAll("canvas")],this.eyes=e.querySelector(".eyes"),setInterval(()=>this.march(),80),new ResizeObserver(()=>{this.land=null,this.draw()}).observe(this.canvas)}open(){document.body.classList.add("watch"),this.root.hidden=!1,this.feed.innerHTML="",this.grid="",this.land=null,this.last=null,this.html="",this.troops.clear()}close(){document.body.classList.remove("watch"),this.root.hidden=!0}show(e){if(this.last=e,e.map&&e.map!==this.grid)this.grid=e.map,this.land=null;this.size=e.size;let t=new Set;for(let[r,a,o,l,c,h,u]of e.a){t.add(r);let d=this.troops.get(r);if(!d||Math.hypot(d.x-o,d.y-l)>6)this.troops.set(r,{o:a,x:o,y:l,tx:o,ty:l,n:c,dir:h,fight:u===1,trail:[[o,l]]});else{Object.assign(d,{tx:o,ty:l,n:c,dir:h,fight:u===1});let[f,g]=d.trail.at(-1);if(Math.hypot(f-o,g-l)>1.2)d.trail.push([o,l]);if(d.trail.length>14||h<0&&d.trail.length>1)d.trail.shift()}}for(let r of this.troops.keys())if(!t.has(r))this.troops.delete(r);this.root.classList.toggle("found",e.open),this.root.classList.toggle("fight",e.fight),this.root.style.setProperty("--n",String(e.players.length));let n=e.wonder,i=e.pause?"Pause":n?`Weihnachtsbaum von ${Rl(e.players[n[0]].name)}: noch ${Lm(n[1])}`:e.open?"Alle haben sich gefunden":"Die Karte erscheint, sobald jeder jeden gefunden hat",s=`<header><b>${Lm(e.k/_n)}</b><span>${i}</span></header>`+e.players.map((r,a)=>{let[o,l,c,h,u]=e.pl[a],d=e.met[a],f=e.players.map((g,y)=>({q:g,j:y})).filter(({q:g,j:y})=>g.team!==r.team&&e.pl[y][1]);return`<section class="${l?"":"dead"}" style="--c:${an[r.color]}">
        <h3>${Rl(r.name)}</h3>
        <p class="age">${l?Mn[o]:"Besiegt"}</p>
        <div class="steps" aria-label="Zeitalter ${o} von ${Gs}">${Array.from({length:Gs},(g,y)=>y+1).map((g)=>`<i class="${g<=o?"on":""}"></i>`).join("")}</div>
        <dl><div><dt>Einwohner</dt><dd>${c}</dd></div><div><dt>Gesammelt</dt><dd>${h}</dd></div><div><dt>Besiegt</dt><dd>${u}</dd></div></dl>
        ${e.open||!d||!l?"":`<div class="met"><span>Gefunden</span>${f.map(({q:g,j:y})=>d.includes(y)?`<i class="on" style="background:${an[g.color]}" title="${Rl(g.name)}"></i>`:`<i title="${Rl(g.name)}">?</i>`).join("")}</div>`}
      </section>`}).join("");if(s!==this.html){this.html=s;let r=document.createElement("div");r.innerHTML=s,this.head.replaceChildren(...r.firstElementChild.childNodes),r.firstElementChild.remove(),this.people.replaceChildren(...r.children)}this.draw()}draw(){let e=this.last,t=this.canvas;if(!e?.open||!this.grid||!t.clientWidth)return;let n=Math.round(t.clientWidth*Math.min(2,devicePixelRatio));if(t.width!==n)t.width=t.height=n,this.land=null;let i=t.getContext("2d"),s=n/this.size;this.land??=this.drawLand(n),i.setTransform(1,0,0,1,0,0),i.drawImage(this.land,0,0),i.setTransform(s,0,0,s,0,0),i.lineJoin="round";let r=e.b.map(([a,o,l,c,h])=>({t:Ki[a],o,tx:l,ty:c,prog:h,size:Fe[Ki[a]].size}));e.players.forEach((a,o)=>{let l=r.filter((h)=>h.o===o&&h.t!=="wall"&&h.t!=="gate");if(!l.length)return;let c=new Path2D;for(let h of l){let u=h.tx+h.size/2,d=h.ty+h.size/2,f=h.size/2+1.9;c.moveTo(u+f,d),c.arc(u,d,f,0,7)}i.fillStyle=an[a.color]+"40",i.fill(c)});for(let a of r.sort((o,l)=>o.ty+o.size-l.ty-l.size))i.save(),i.translate(a.tx+a.size/2,a.ty+a.size/2),i.globalAlpha=a.prog<100?0.45:1,iM(i,a.t,a.size,an[e.players[a.o].color]),i.restore();e.players.forEach((a,o)=>{let l=r.filter((y)=>y.o===o),c=l.find((y)=>y.t==="tc")??l[0];if(!c)return;i.font=`600 ${this.size*0.036}px Grenze, serif`,i.textAlign="center",i.textBaseline="middle";let h=i.measureText(a.name).width/2+0.9,u=this.size*0.023,d=Math.max(h+1,Math.min(this.size-h-1,c.tx+c.size/2)),f=Math.max(...l.filter((y)=>Math.abs(y.tx-c.tx)<h+3&&Math.abs(y.ty-c.ty)<11).map((y)=>y.ty+y.size)),g=Math.min(this.size-u-1,f+u+0.5);i.fillStyle="#f3e6c6",i.strokeStyle=an[a.color],i.lineWidth=0.32,i.beginPath(),i.rect(d-h,g-u,h*2,u*2),i.fill(),i.stroke(),i.fillStyle=Tr,i.fillText(a.name,d,g+this.size*0.002)})}march(){let e=this.over,t=this.last;if(this.root.hidden||!t?.open||!e.clientWidth)return;if(e.width!==this.canvas.width)e.width=e.height=this.canvas.width;let n=e.getContext("2d"),i=e.width/this.size,s=this.size/80;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e.width,e.height),n.setTransform(i,0,0,i,0,0),n.lineJoin=n.lineCap="round";let r=performance.now()/260;for(let a of this.troops.values()){a.x+=(a.tx-a.x)*0.16,a.y+=(a.ty-a.y)*0.16;let o=an[t.players[a.o].color];for(let[l,c]of[[0.75,"#f3e6c6"],[0.42,o]]){if(a.trail.length<2)break;n.strokeStyle=c,n.lineWidth=l*s,n.setLineDash([0.9*s,1.1*s]),n.beginPath();for(let[h,u]of a.trail.slice(0,-1))n.lineTo(h,u);n.lineTo(a.x,a.y),n.stroke()}if(n.setLineDash([]),n.save(),n.translate(a.x,a.y),n.scale(s,s),a.dir>=0)n.save(),n.rotate(a.dir),n.fillStyle=o,n.strokeStyle=Tr,n.lineWidth=0.2,n.beginPath(),n.moveTo(4,0),n.lineTo(2.3,-1.05),n.lineTo(2.3,1.05),n.closePath(),n.fill(),n.stroke(),n.restore();if(a.fight){let l=2.5+Math.sin(r)*0.35;n.fillStyle="#e8a02a",n.strokeStyle="#8c1f14",n.lineWidth=0.26,n.beginPath();for(let c=0;c<16;c++)n.lineTo(Math.cos(c*0.3927)*l*(c%2?0.68:1),Math.sin(c*0.3927)*l*(c%2?0.68:1));n.closePath(),n.fill(),n.stroke()}n.fillStyle=o,n.strokeStyle="#f3e6c6",n.lineWidth=0.34,n.beginPath(),n.moveTo(-1.35,-1.4),n.lineTo(1.35,-1.4),n.lineTo(1.35,0.35),n.quadraticCurveTo(1.2,1.3,0,1.85),n.quadraticCurveTo(-1.2,1.3,-1.35,0.35),n.closePath(),n.fill(),n.stroke(),n.font="800 2px Alegreya, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=0.4,n.strokeStyle=Tr,n.strokeText(String(a.n),0,-0.02),n.fillStyle="#fff",n.fillText(String(a.n),0,-0.02),n.restore()}}drawLand(e){let t=document.createElement("canvas"),n=this.size,i=e/n;t.width=t.height=e;let s=t.getContext("2d");s.fillStyle="#e6d6b0",s.fillRect(0,0,e,e),s.scale(i,i);let r=7,a=()=>((r=r*16807%2147483647)-1)/2147483646;for(let h=0;h<260;h++)s.fillStyle=h%2?"#c9b07c18":"#fff4d620",s.beginPath(),s.ellipse(a()*n,a()*n,2+a()*8,1+a()*5,a()*3,0,7),s.fill();let o=(h)=>[...this.grid].flatMap((u,d)=>u===h?[[d%n,Math.floor(d/n)]]:[]),l=o("1");for(let[h,u]of[[1.12,"#7f9aa0"],[0.9,"#bfd3d0"]]){s.fillStyle=u,s.beginPath();for(let[d,f]of l)s.moveTo(d+0.5+h,f+0.5),s.arc(d+0.5,f+0.5,h,0,7);s.fill()}s.strokeStyle="#8fabaf",s.lineWidth=0.13,s.beginPath();for(let[h,u]of l)if((h*3+u*5)%11===0)s.moveTo(h-0.4,u+0.5),s.lineTo(h+1.3,u+0.5);s.stroke(),s.lineJoin="round",s.lineWidth=0.13,s.strokeStyle="#41513a";for(let[h,u]of o("2")){let d=h+0.5+(a()-0.5)*0.5,f=u+0.9,g=1.35+a()*0.5;s.fillStyle=a()<0.5?"#7f9069":"#6f8460",s.beginPath(),s.moveTo(d-0.55,f),s.lineTo(d,f-g),s.lineTo(d+0.55,f),s.closePath(),s.fill(),s.stroke()}s.strokeStyle="#7a5a14",s.fillStyle="#dba62e";for(let[h,u]of o("4"))s.beginPath(),s.moveTo(h,u+0.9),s.lineTo(h+0.25,u+0.2),s.lineTo(h+0.75,u+0.1),s.lineTo(h+1,u+0.9),s.closePath(),s.fill(),s.stroke();s.fillStyle="#a8432f";for(let[h,u]of o("3"))s.beginPath(),s.arc(h+0.5,u+0.5,0.26,0,7),s.fill();let c=s.createRadialGradient(n/2,n/2,n*0.42,n/2,n/2,n*0.74);return c.addColorStop(0,"#7a552000"),c.addColorStop(1,"#5a3a12a0"),s.fillStyle=c,s.fillRect(0,0,n,n),s.strokeStyle="#5b4526",s.lineWidth=0.5,s.strokeRect(0.6,0.6,n-1.2,n-1.2),t}}function iM(e,t,n,i){let s=n/2,r=(...o)=>{e.beginPath();for(let l=0;l<o.length;l+=2)e.lineTo(o[l]*s,o[l+1]*s);e.closePath(),e.fill(),e.stroke()};e.strokeStyle=Tr,e.fillStyle=i,e.lineWidth=0.17;let a="#f3e6c6";if(t==="farm"){e.fillStyle="#d9b95c",r(-0.85,-0.85,0.85,-0.85,0.85,0.85,-0.85,0.85),e.beginPath();for(let o of[-0.42,0,0.42])e.moveTo(o*s,-0.85*s),e.lineTo(o*s,0.85*s);e.stroke()}else if(t==="wall")e.fillStyle="#6b5636",e.lineWidth=0.12,r(-1,-1,1,-1,1,1,-1,1);else if(t==="gate")r(-0.7,0.7,-0.7,-0.7,0.7,-0.7,0.7,0.7),e.fillStyle=Tr,r(-0.25,0.7,-0.25,0,0.25,0,0.25,0.7);else if(t==="castle"){e.fillStyle=a,r(-0.9,0.85,-0.9,-0.3,0.9,-0.3,0.9,0.85),e.fillStyle=i;for(let o of[-0.8,0,0.8])r(o-0.26,0.85,o-0.26,-0.9,o-0.1,-0.9,o-0.1,-0.65,o+0.1,-0.65,o+0.1,-0.9,o+0.26,-0.9,o+0.26,0.85)}else if(t==="tower")e.scale(1.5,1.5),r(-0.55,1,-0.55,-0.7,-0.8,-0.7,-0.8,-1.3,-0.3,-1.3,-0.3,-1,0.3,-1,0.3,-1.3,0.8,-1.3,0.8,-0.7,0.55,-0.7,0.55,1);else if(t==="wonder"){e.fillStyle="#3f6b3c";for(let o of[0.45,-0.1,-0.65])r(-0.8-o*0.35,o+0.5,0,o-0.45,0.8+o*0.35,o+0.5);e.fillStyle="#e8b437",e.beginPath(),e.arc(0,-1.15*s,0.24*s,0,7),e.fill(),e.stroke()}else if(t==="tc")e.fillStyle=a,r(-0.85,0.85,-0.85,-0.1,0.85,-0.1,0.85,0.85),e.fillStyle=i,r(-1,-0.05,-0.62,-0.62,0.62,-0.62,1,-0.05),e.fillStyle=a,r(-0.3,0.85,-0.3,-0.75,0.3,-0.75,0.3,0.85),e.fillStyle=i,r(-0.42,-0.7,0,-1.25,0.42,-0.7),e.fillStyle=Tr,r(-0.13,0.85,-0.13,0.35,0.13,0.35,0.13,0.85);else if(e.fillStyle=a,r(-0.7,0.8,-0.7,-0.1,0.7,-0.1,0.7,0.8),e.fillStyle=i,r(-0.92,-0.05,0,-0.85,0.92,-0.05),["barracks","range","stable","workshop"].includes(t))e.lineWidth=0.24,e.beginPath(),e.moveTo(-0.3*s,0.1*s),e.lineTo(0.3*s,0.65*s),e.moveTo(0.3*s,0.1*s),e.lineTo(-0.3*s,0.65*s),e.stroke()}var Ft=(e)=>document.getElementById(e),tn=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),Ym=new URLSearchParams(location.search),wt=Ft("view"),Os=Ft("hud"),Cl=Ft("panel"),Hn=Ft("screen"),jt=Ft("pop"),Zm=Ft("feed"),J=new Du(wt),ka=new Ou(Ft("tv")),I=new Fu,Qt=new _u(J,I,ka,wt),Ct=null,Nt="menu",en=!1,Ir=Ym.get("watch")==="1",ni=(Ym.get("room")??"").toUpperCase().slice(0,4),Fs="";try{Fs=localStorage.getItem("wr-name")??""}catch{}var Us=null,Ll="",sM=!0,Nl="",yn={},Wu=-1,Gn=!1,Li=!1,Vt=new Set,Mt=0,xe=null,Vu=0,ji=-1,La=new Set,An=()=>I.players[I.you]?.faction??0,bn=()=>Hr(An(),I.me.path),Ar=!1,Pt=(e)=>Ct?.send({t:"cmd",cmd:e}),Dl=matchMedia("(pointer: coarse)").matches,Jm=()=>Math.min(Dl?2:8,J.renderer.capabilities.getMaxAnisotropy()),ku=new Map;function Va(e,t){let n=ku.get(e);if(!n)n=fu("world/",`f${e}`,Dl,Jm(),t).then((i)=>{if(J.addPack(e,i),Nt==="game"&&!en&&e===An())Xu="",Bl(I.me.age)}),n.catch((i)=>{console.error(i),ku.delete(e)}),ku.set(e,n);return n}function kl(){Qt.close(),ka.close()}function Km(){if(Nt="menu",Os.hidden=!0,jt.hidden=!0,Us=null,kl(),Hn.innerHTML=`<div class="start">
    <h1>Winterreich</h1>
    <p class="lead">Baue dein Dorf im Schnee, sammle Vorräte und erobere die Rathäuser der anderen.</p>
    <label>Dein Name<input id="name" maxlength="14" autocomplete="off" placeholder="z. B. Paul" value="${tn(Fs)}"></label>
    ${Li&&ni?`<button class="cta" data-a="join">Raum ${tn(ni)} beitreten</button>`:""}
    ${Li?`<button class="${ni?"plain":"cta"}" data-a="create">Neue Runde mit anderen</button>`:""}
    <button class="${Li?"plain":"cta"}" data-a="solo">Gegen Computer spielen</button>
    ${Li?'<div class="rooms" id="rooms"></div>':""}
    <p class="credit">Modelle und Texturen: <a href="http://www.wildfiregames.com/" target="_blank" rel="noopener">Wildfire Games</a> (0 A.D.), <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, bearbeitet</p>
  </div>`,Li)jm()}async function jm(){try{let t=(await(await fetch("/api/games")).json()).find((i)=>i.id==="winterreich")?.rooms.filter((i)=>i.players.length&&i.code!==ni)??[],n=document.getElementById("rooms");if(n)n.innerHTML=t.map((i)=>`<button class="plain" data-a="open:${i.code}">${i.running?"Zuschauen bei":"Mitspielen bei"} ${tn(i.players.slice(0,3).join(", "))}</button>`).join("")}catch{}if(Nt==="menu")setTimeout(jm,3000)}function Qm(){let e=document.getElementById("name");if(e)Fs=e.value.trim().slice(0,14);try{localStorage.setItem("wr-name",Fs)}catch{}}var eg=Math.random()*rn.length|0;function tg(){en=!0,Ct=Eu("",!0,Zu);let e=Ct.host;e.seats=[0,1].map((t)=>({pid:null,name:"",color:t*2,team:t,bot:5,faction:eg,on:!0,offAt:0})),e.start(4242);for(let t=0;t<1900;t++){for(let n of e.bots)n.step();e.game.step()}e.game.events=[],e.game.gone=[],e.clients.forEach((t)=>{t.known.clear()}),e.sync(e.clients.get("me")),J.u.uFogOn.value=0}function ng(e){Ct?.close(),en=!1,Gn=!1,Ct=e()}function Na(e,t=!1){Qm(),ni=e,Ir=t;try{history.replaceState(null,"",`?room=${e}${t?"&watch=1":""}`)}catch{}ng(()=>fm(e,Fs,t,Zu,(n)=>{if(sM=n,!n)_t("Verbindung weg, versuche es neu …","alarm");else if(Nt==="game")_t("Wieder verbunden","good")})),fetch("/api/info").then((n)=>n.json()).then((n)=>{let i=/^(localhost|127\.|10\.|192\.168\.|172\.)/.test(location.hostname);if(Ll=`${location.protocol}//${i?n.advertisedHost:location.host}/g/winterreich/?room=${e}`,Nt==="lobby")Ba()}).catch(()=>{})}function rM(){Qm(),Ir=!1,ng(()=>Eu(Fs||"Spieler 1",!1,Zu)),Ct.send({t:"bot+"})}function Ba(){let e=Us;if(!e||en)return;for(let r of e.seats)Va(r.faction).catch(()=>{});Nt="lobby",Os.hidden=!0,jt.hidden=!0,kl();let t="";if(!Ct.local&&Ll&&typeof qrcode==="function"){let r=qrcode(0,"M");r.addData(Ll),r.make(),t=r.createSvgTag({scalable:!0,margin:0})}let n=e.seats.some((r,a)=>e.seats.some((o,l)=>l!==a&&o.team===r.team)),i=(r,a)=>{let o=a===e.you;return`<li class="${r.on?"":"off"}"><button class="sw" style="background:${an[r.color]}" ${o?'data-a="color" aria-label="Farbe wechseln"':"disabled"}></button>
      <button class="nm" ${o||e.boss&&r.bot?`data-a="fac:${a}"`:"disabled"}>${tn(r.name)}${o?" (du)":""}<small>${rn[r.faction].name}</small></button>
      ${r.bot?`<button class="t" ${e.boss?`data-a="bot:${a}"`:"disabled"}>${io[r.bot]}</button>`:""}
      <button class="t" ${e.boss?`data-a="team:${a}"`:o?'data-a="myteam"':"disabled"}>Team ${r.team+1}</button>
      ${e.boss&&!o?`<button class="t" data-a="kick:${a}" aria-label="${tn(r.name)} entfernen">✕</button>`:""}</li>`};if(ji>=0&&e.seats[ji]){aM(e.seats[ji]);return}let s=rn[e.seats[e.you]?.faction??-1];Hn.innerHTML=`<div class="card ${Ct.local?"one":""}"><h2>${Ct.local?"Gegen Computer":"Wer spielt mit?"}</h2>
    <div><ul class="seats">${e.seats.map(i).join("")}</ul>
      ${s?`<button class="mine" data-a="fac:${e.you}"><b>${s.name}</b>${Yu(s)}<u>Fraktion wechseln</u></button>`:""}
      <div class="acts">${e.seats.length<6&&e.boss?'<button class="plain" data-a="bot+">Computer hinzufügen</button>':""}<button class="plain" ${e.boss?'data-a="pace"':"disabled"}>Tempo: ${Di[e.pace].name}<small>${Di[e.pace].info}</small></button><button class="plain" ${e.boss?'data-a="land"':"disabled"}>Karte: ${gi[e.land].name}<small>${gi[e.land].info}</small></button></div>
      <div class="acts"><button class="plain" data-a="leave">Zurück</button>${e.boss?'<button class="cta" data-a="start">Spiel starten</button>':""}</div>
      ${Nl?`<p class="err">${tn(Nl)}</p>`:""}
      <p class="hint">${e.boss?n?"Gleiche Teamnummer heißt: ihr spielt zusammen.":e.seats.some((r)=>r.bot)?"Tippe auf die Stärke oder „Team“, um es zu ändern.":"Mit gleicher Teamnummer spielt ihr zusammen.":e.you<0?"Dieser Bildschirm schaut zu.":"Gleich geht’s los. Wer den Raum geöffnet hat, startet das Spiel."}</p>
    </div>
    ${Ct.local?"":`<div class="join"><div class="qr">${t}</div><div style="margin-top:8px">Im selben WLAN scannen<b>${tn(Ll.replace(/^https?:\/\//,""))}</b></div>
      ${Ir?"":'<button class="t" data-a="tv" style="margin-top:8px;text-decoration:underline">Auf dem Fernseher zeigen</button>'}</div>`}
  </div>`,Nl=""}var Yu=(e)=>e.good.map((t)=>`<span class="plus">${t}</span>`).join("")+e.bad.map((t)=>`<span class="minus">${t}</span>`).join("");function aM(e){Hn.innerHTML=`<div class="card one wide"><h2>Fraktion für ${tn(e.name)}</h2><div class="factions">${rn.map((t,n)=>`<button class="faction ${n===e.faction?"on":""}" data-a="setfac:${n}">
    <img src="world/face${n}.webp" alt=""><span><b>${t.name}</b><em>${t.motto}</em>${Yu(t)}<span class="own">Eigener Weg: ${pn[t.own].name}</span></span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="setfac:">Zurück</button></div></div>`}function oM(){let e=I.me.age+1;if(!ed("age"))return;Hn.innerHTML=`<div class="card one wide ways"><h2>Auf in die ${Mn[e]}</h2><p class="hint" style="margin:0">Neu: ${$l[e]}. In welche Richtung soll sich dein Volk entwickeln?</p>
    <div class="factions">${Ws(e,An()).map((n)=>`<button class="faction ${pn[n].way}" data-a="way:${n}"><span><em>${pn[n].way==="own"?`Eigener Weg der ${rn[An()].name}`:xd[pn[n].way]}</em><b>${pn[n].name}</b>${pn[n].info}</span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="noway">Noch warten</button></div></div>`}function Zu(e){switch(e.t){case"lobby":if(Us=e,!en&&Us.phase==="lobby"){if(Gn=!1,Us.you<0)ji=-1;Ba()}break;case"err":Nl=String(e.msg),Ba();break;case"start":lM(e);break;case"s":hM(e);break;case"tv":cM(e);break;case"fp":if(Nt!=="tv"||Gn||!I.players.length)break;if(Qt.show(e))gg();for(let t of e.v)if(!Qt.event(t))Ju(t);break}}function lM(e){I.start(e),J.loadMap(e.size,e.terrain,e.starts,e.nodes,e.seed),Vt.clear(),Mt=0,xe=null,Gn=!1,ji=-1,La.clear(),nd=[],Zm.innerHTML="",Cr.clear(),td=!1,$u=!1;let t=e.starts[Math.max(0,e.you)];if(J.target.set(t.x+(e.size/2-t.x)*0.08,0,t.y+(e.size/2-t.y)*0.08),J.dist=en?23:wt.clientHeight>wt.clientWidth?29:25,en)return;J.u.uFogOn.value=e.you>=0?1:0,Nt="game",Hn.innerHTML="",Os.hidden=!1;for(let i of e.players)Va(i.faction).catch(()=>{});za=[],Pi=[],Wu=e.players[Math.max(0,e.you)].color,Bl(1),kl(),Be("tune"),Lr=Ga=Wa=""}function cM(e){I.you=-1,I.players=e.players,I.stats=e.pl,I.tick=e.k;for(let t of e.players)Va(t.faction).catch(()=>{});if(Nt!=="tv")Nt="tv",Gn=!1,Hn.innerHTML="",Os.hidden=jt.hidden=!0,ka.open(),Be("tune");if(ka.show(e),!e.fight)Qt.close();for(let t of e.v)Ju(t)}var Xu="",Ca=[];function Bl(e){let t=[Wu,An(),J.hasPack(An()),e,I.me.walls,I.me.towers,I.me.castles].join(":");if(t===Xu)return;Xu=t;let n={};if(Ca=J.portraits(Wu,e,An(),I.me,n),Ca.push(()=>{yn=n,Lr=Ga=Wa="neu"}),Object.keys(yn).length&&Nt==="game"&&I.tick>20)return;while(Ca.length)Ca.shift()();Lr=Ga=Wa="neu"}var Ua={units:[],buildings:[]},Nm=(e,t,n)=>{let i,s=1.2;for(let r of e){let a=Math.hypot(r.x-t,r.y-n);if(a<s)s=a,i=r}return i};function hM(e){Ua={units:[],buildings:[]};for(let t of e.r){let n=I.units.get(t),i=I.buildings.get(t);if(n)Ua.units.push(n);else if(i)Ua.buildings.push(i)}if(I.apply(e,performance.now()),e.me&&Nt==="game"&&!en)Bl(I.me.age);if(e.r.length||e.e.some((t)=>t[1]===1))gg();for(let t of e.n){let n=J.removeNode(t);if(n){if(I.nodeAt.delete(n.y*I.size+n.x),n.t===0&&ig(n.x,n.y))J.burst(n.x+0.5,n.y+0.5,10,[0.95,0.97,1],0.9)}}for(let t of e.v)Ju(t);for(let t of Vt)if(!I.units.get(t))Vt.delete(t);if(Mt&&!I.buildings.has(Mt))Mt=0}var ig=(e,t)=>I.all||I.vis[(t|0)*I.size+(e|0)]===1,Ia=(e,t)=>Math.max(0,1-Math.hypot(e-J.target.x,t-J.target.z)/(J.dist*0.9))*Math.min(1,26/J.dist),Ns=(e,t,n)=>{if(!en)Be(e,Ia(t,n))},Da=[];function Ju(e){let[t,n,i,s,r,a,o]=e;switch(t){case"shot":J.shoot(n,i,s,r,a,o,Number(a)&zs.stone?1.2:I.buildingAt(n,i)?2.6:0.7),Ns(Number(a)&zs.stone?"boom":"arrow",n,i);break;case"fire":J.blaze(i,s,r,a);break;case"heal":if(ig(i,s))for(let l=0;l<4;l++)J.puff(Number(i)+(Math.random()-0.5)*0.6,J.height(i,s)+0.5,Number(s)+(Math.random()-0.5)*0.6,{vy:0.7,grow:-0.05,max:0.9,size:0.13,r:0.55,g:1,b:0.55,a:0.85});break;case"die":{J.burst(i,s,8,[0.95,0.97,1],0.8),Ns("die",i,s);let l=Nm(Ua.units,i,s);if(l)J.fell(l.t,I.stats[l.o]?.[0]??1,I.players[l.o].faction,l.x,l.y,l.dir,I.players[l.o].color,l.id);break}case"fall":{let l=Nm(Ua.buildings,i,s);if(l)J.collapse(l.t,l.age,l.id,l.lvl,I.players[l.o].faction,l.x,l.y,I.players[l.o].color)}for(let l=0;l<(Number(r)>1?4:1);l++)J.burst(Number(i)+(Math.random()-0.5)*Number(r),Number(s)+(Math.random()-0.5)*Number(r),14,l%2?[0.5,0.4,0.33]:[0.9,0.93,1],2,0.8);J.shake=Math.max(J.shake,0.25*Ia(i,s)),Ns("fall",i,s);break;case"sleigh":if(J.fly(s),!en)_t("Der Schlitten kommt! Schnapp dir die Geschenke in der Mitte.","good"),Be("sleigh"),Da.push({x:n,y:i,t:J.time,color:"#ffd05a"});break}if(en)return;switch(t){case"alarm":if(Number(s)&&Ia(n,i)>0.25)break;_t(Number(s)?"Deine Truppen kämpfen!":"Du wirst angegriffen!","alarm",{x:n,y:i}),Be("alarm"),navigator.vibrate?.(80),Da.push({x:n,y:i,t:J.time,color:"#ff5a4d"});break;case"warn":_t(String(n),""),Be("warn");break;case"news":_t(String(n),"good");break;case"peace":_t("Die Friedenszeit ist vorbei. Ab jetzt darf gekämpft werden!","alarm"),Be("alarm");break;case"chat":if(_t(`<b style="color:${uM(n)}">${tn(I.players[n].name)}</b> ${tn(String(i))}`,"",void 0,!0),Number(n)!==I.you)Be("tap");break;case"earn":if(Ia(i,s)>0)J.burst(i,s,8,[1,0.8,0.3],1,1.4);break;case"path":_t(`Dein Volk geht den Weg „${pn[n].name}“: ${pn[n].info}`,"good");break;case"tech":_t(String(n),"good"),Be("done");break;case"age":if(_t(Number(n)===I.you?`Willkommen in der ${Mn[Number(i)]}! Neu: ${$l[Number(i)]}.`:String(s),"good"),Number(n)===I.you){Be("age"),Bl(Number(i));for(let l of I.buildings.values())if(l.o===I.you)J.burst(l.x,l.y,10,[1,0.8,0.3],1.6,1.5)}break;case"built":if(Be("done",Ia(i,s)+0.3),J.burst(i,s,14,[1,0.85,0.45],1.3,0.8),n==="farm")Cr.add("farm");break;case"gift":_t(`Im Geschenk: ${String(n)}!`,"good"),Be("gift"),J.burst(i,s,26,[1,0.8,0.3],1.8);break;case"bell":Be("bell"),_t(Number(n)?"Alle Dorfbewohner ins Rathaus!":"Zurück an die Arbeit!","");break;case"wonder":I.wonder={o:n,x:i,y:s,tick:I.tick},_t(I.ally(n)?"Euer Weihnachtsbaum steht! Verteidigt ihn.":`${I.players[n].name} hat den Weihnachtsbaum gebaut. Reißt ihn um!`,I.ally(n)?"good":"alarm",{x:i,y:s}),Be("age");break;case"lost":if(Be("lose"),J.u.uFogOn.value=0,Vt.clear(),Mt=0,!Gn)_t("Dein letztes Rathaus ist gefallen. Du kannst weiter zuschauen.","alarm");break;case"win":dM(Number(n),String(i));break}}var uM=(e)=>["#ff8a90","#8cb7ff","#ffd05a","#cf9cf5","#6fdcc6","#ffb27a"][I.players[e].color];function _t(e,t="",n,i=!1){let s=document.createElement(n?"button":"div");if(s.className=t,i)s.innerHTML=e;else s.textContent=e;if(n)s.onclick=()=>Pa(n.x,n.y);let r=Nt==="tv"?ka.feed:Zm;r.append(s);while(r.children.length>(Nt==="tv"?2:4))r.firstChild.remove();setTimeout(()=>s.remove(),t==="alarm"?7000:5000)}function dM(e,t){Gn=!0;let n=I.you>=0&&I.players[I.you].team===e;Be(n?"win":I.you>=0?"lose":"win"),J.u.uFogOn.value=0,Vt.clear(),Mt=0,xe=null;let i=I.players.filter((s)=>s.team===e).map((s)=>s.name).join(" und ");setTimeout(()=>{if(!Gn)return;Os.hidden=!0,kl();let s=I.players.map((r,a)=>`<tr><td><span class="sw" style="background:${an[r.color]}"></span>${tn(r.name)}</td>${[3,4,5,6].map((o)=>`<td>${I.stats[a]?.[o]??0}</td>`).join("")}</tr>`).join("");Hn.innerHTML=`<div class="card one"><h2>${n?"Gewonnen!":I.you>=0?"Verloren":`${tn(i)} gewinnt`}</h2>
      <p class="hint" style="margin:0 0 6px">${tn(t)}.${n?"":I.you>=0?` Sieger: ${tn(i)}.`:""}</p>
      <table><tr><th></th><th>Gesammelt</th><th>Besiegt</th><th>Verloren</th><th>Geschenke</th></tr>${s}</table>
      <div class="acts"><button class="plain" data-a="leave">Beenden</button>${Us?.boss?'<button class="cta" data-a="again">Nochmal spielen</button>':'<p class="hint">Der Spielleiter startet die nächste Runde.</p>'}</div></div>`},2600)}var zn=(e)=>!!e&&e.o===I.you,Pr=()=>[...Vt].map((e)=>I.units.get(e)).filter((e)=>zn(e)),Ni=()=>Pr().filter((e)=>e.t==="villager"),za=[],Fl=!1,Pi=[],sg=10;function vn(e,t=0){za=t?[...Vt].filter((n)=>{let i=I.units.get(n);return zn(i)&&i.t!=="villager"}):[],Fl=!1,Vt.clear();for(let n of e)Vt.add(n);Mt=t,xe=null,Ar=!1,Ku=0,En()}var Ku=0,Ul=[],rg=(e,t,n)=>{Ul.push({x:e,y:t,t:J.time,color:n})};function Um(e,t,n,i){let s=null;for(let r of I.units.values()){if(!n(r))continue;let a=J.screen(r.x,0.1,r.y),o=J.screen(r.x,r.t==="elephant"?2.4:Te[r.t].mounted?1.8:1.15,r.y),l=Math.max(0,Math.min(1,((e-a.x)*(o.x-a.x)+(t-a.y)*(o.y-a.y))/((o.x-a.x)**2+(o.y-a.y)**2||1))),c=Math.hypot(a.x+(o.x-a.x)*l-e,a.y+(o.y-a.y)*l-t);if(c<(s?.d??i))s={u:r,d:c}}return s}var ag={tc:2.4,house:1.3,depot:1.4,farm:0,barracks:1.5,range:1.4,stable:1.4,workshop:1.4,smithy:1.5,tower:3.4,wonder:6.5,wall:1,gate:1.4,castle:3,market:1.1,temple:1.8};function fM(e,t){for(let n=6.6;n>=0;n-=0.3){let i=Math.max(0,n),s=J.above(e,t,i),r=null,a=1e9;for(let o of I.buildings.values()){if(ag[o.t]*Math.max(0.3,o.prog)<i-0.01)continue;let l=o.t==="wall"||o.t==="farm"?0:o.size<=2?0.3:0.15,c=Math.abs(s.x-o.x),h=Math.abs(s.y-o.y);if(c<o.size/2+l&&h<o.size/2+l&&c+h<a)a=c+h,r=o}if(r)return r}return null}var og=(e,t,n,i,s)=>[...I.units.values()].filter((r)=>zn(r)&&r.t===e&&Math.hypot(r.x-t,r.y-n)<=s).sort((r,a)=>Math.hypot(r.x-t,r.y-n)-Math.hypot(a.x-t,a.y-n)).slice(0,i).map((r)=>r.id);function Ls(e,t,n,i){Pt(e),rg(t,n,i),Be("order"),Fl=!0}var jn={t:0,id:0,n:0};function lg(e,t){if(Nt!=="game"||Gn||I.you<0)return;jt.hidden=!0;let n=J.ground(e,t);if(xe){ju(n.x,n.y);return}let i=Pr(),s=i.filter((f)=>f.t!=="villager"),r=[...Vt],a=performance.now(),o=Ni().length?Dm(n.x,n.y):null,l=Um(e,t,zn,!i.length?42:o?15:Fl?36:22),c=i.length?Um(e,t,(f)=>I.enemy(f.o),30):null;if(c&&(!l||c.d<=l.d)){Ls({c:"target",ids:r,id:c.u.id},c.u.x,c.u.y,"#ff5a4d");return}if(l){let f=l.u,g=jn.n>0&&a-jn.t<420&&(jn.id===f.id||I.units.get(jn.id)?.t===f.t);jn={t:a,id:g?jn.id:f.id,n:g?jn.n+1:1};let y=I.units.get(jn.id)??f;vn(jn.n>1?og(y.t,y.x,y.y,sg*(jn.n-1),10+jn.n*4):[f.id]),Be("tap");return}let h=null;for(let f of I.gifts.values()){let g=J.screen(f.x,0.4,f.y);if(Math.hypot(g.x-e,g.y-t)<34)h=f}if(h&&i.length){Ls({c:"target",ids:r,id:h.id},h.x,h.y,"#ffd05a");return}let u=fM(e,t);if(i.length){if(u&&I.enemy(u.o)){Ls({c:"target",ids:r,id:u.id},u.x,u.y,"#ff5a4d");return}if(u&&u.prog>=1&&I.ally(u.o)&&(u.t==="market"||u.t==="tc")&&i.every((g)=>g.t==="trader")){Ls({c:"target",ids:r,id:u.id},u.x,u.y,"#ffd05a");return}let f=u&&u.prog>=1&&u.hp>=100&&(u.t==="wall"||u.t==="gate");if(u&&u.o===I.you&&!f){let g=Ni(),y=u.prog<1||u.hp<100||u.t==="farm",m=!Fl&&Fe[u.t].drop&&g.every((p)=>p.carry);if(g.length&&!s.length&&(y||m)){Ls({c:"target",ids:r,id:u.id},u.x,u.y,"#8fe08a");return}vn([],u.id),Be("tap");return}if(o){Ls({c:"target",ids:r,id:o.id},o.x,o.y,"#8fe08a");return}Ls({c:"move",ids:r,x:n.x,y:n.y},n.x,n.y,s.length?"#ffb27a":"#ffe2a8");return}if(u){vn([],u.id),Be("tap");return}let d=I.buildings.get(Mt);if(d&&d.o===I.you&&d.prog>=1&&Fe[d.t].trains){let f=Dm(n.x,n.y);Pt({c:"rally",id:Mt,x:f?.x??n.x,y:f?.y??n.y,n:f?.id??0}),rg(f?.x??n.x,f?.y??n.y,"#ffd05a"),Be("order");return}if(Mt)vn([])}function Dm(e,t){let n=null,i=0.95;for(let s=0;s<=2;s++)for(let r=0;r<=2;r++){let a=Math.floor(e)+r-(r?0:0),o=Math.floor(t)+s,l=I.nodeAt.get(o*I.size+a);if(!l||!I.explored[o*I.size+a])continue;let c=l.t===0?0.55:0.15,h=Math.min(Math.hypot(a+0.5-e,o+0.5-t),Math.hypot(a+0.5-c-e,o+0.5-c-t));if(h<i)i=h,n={id:l.id,x:a+0.5,y:o+0.5}}return n}function pM(e,t,n,i){let s=Math.min(e,n),r=Math.max(e,n),a=Math.min(t,i),o=Math.max(t,i),l=[...I.units.values()].filter((u)=>{if(!zn(u))return!1;let d=J.screen(u.x,0.4,u.y);return d.x>=s&&d.x<=r&&d.y>=a&&d.y<=o}),c=l.filter((u)=>u.t!=="villager"&&u.t!=="scout"),h=l.filter((u)=>u.t==="villager");if(l.length)vn((c.length?c:h.length?h:l).map((u)=>u.id)),Be("tap")}var cg=(e,t)=>{let n=I.buildingAt(e+0.5,t+0.5);return n?.t==="wall"&&n.o===I.you};function Xa(e,t,n){for(let i=0;i<Fe[e].size;i++)for(let s=0;s<Fe[e].size;s++)if(!I.tileFree(t+s,n+i)&&!(e==="gate"&&cg(t+s,n+i)))return!1;return!0}var zl=2;function ju(e,t){if(!xe)return;if(xe.t==="wall"){let i=(s)=>Math.max(1,Math.min(I.size-2,Math.floor(s)));if(zl===1)xe.x=i(e),xe.y=i(t);else xe.x2=i(e),xe.y2=i(t);En();return}let n=Fe[xe.t].size;xe.x=Math.max(1,Math.min(I.size-1-n,Math.round(e-n/2))),xe.y=Math.max(1,Math.min(I.size-1-n,Math.round(t-n/2))),En()}function hg(e,t,n){let i=Ni(),s=J.ground(wt.clientWidth/2,wt.clientHeight*0.42),r=t??s.x,a=n??s.y,o=Fe[e].size;if(xe={t:e,x:0,y:0,x2:0,y2:0},e==="wall"){xe.x=Math.floor(r)-3,xe.y=Math.floor(a)+3,xe.x2=Math.floor(r)+3,xe.y2=Math.floor(a)-3,zl=2,En();return}ju(r,a);let l=1e9,c=xe.x,h=xe.y;for(let u=-7;u<=7;u++)for(let d=-7;d<=7;d++){let f=Math.hypot(d,u);if(f<l&&Xa(e,xe.x+d,xe.y+u))l=f,c=xe.x+d,h=xe.y+u}xe.x=c,xe.y=h,En()}function mM(){if(!xe)return;let{t:e,x:t,y:n,x2:i,y2:s}=xe,r=Fe[e].size;if(e==="wall"){Pt({c:"wall",ids:Ni().map((h)=>h.id),x0:t,y0:n,x1:i,y1:s}),Be("build");let l=Math.max(1,Math.hypot(i-t,s-n)),c=(h)=>Math.max(1,Math.min(I.size-2,Math.round(h)));xe={t:e,x:i,y:s,x2:c(i+(i-t)/l*5),y2:c(s+(s-n)/l*5)},zl=2,En();return}if(!Xa(e,t,n)){_t("Hier ist kein Platz"),Be("warn");return}let a=Ni().sort((l,c)=>Math.hypot(l.x-t,l.y-n)-Math.hypot(c.x-t,c.y-n));if(e==="farm")a=a.slice(0,1);Pt({c:"place",ids:a.map((l)=>l.id),b:e,x:t,y:n}),Be("build");let o=(e==="farm"||e==="house")&&pi(Kt(e,bn(),I.me.walls),2);if(xe=null,e==="farm"){for(let l of a)if(Vt.size>1)Vt.delete(l.id)}if(o&&e==="farm"&&Ni().length)hg(e,t+r*1.5,n+r/2);En()}var ti=new Map,Ds=!1,Zt=null,Ol=0,Rr=!1,Fa=0,ei={x:0,y:0},Fm=Ft("box");function Ha(e){if(!Zt){Fm.style.display="none";return}Object.assign(Fm.style,{display:"block",left:Math.min(Zt.x0,e.x)+"px",top:Math.min(Zt.y0,e.y)+"px",width:Math.abs(e.x-Zt.x0)+"px",height:Math.abs(e.y-Zt.y0)+"px"})}wt.addEventListener("pointerdown",(e)=>{if(Jl(),Nt!=="game")return;try{wt.setPointerCapture(e.pointerId)}catch{}let t={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp,moved:!1,mouse:e.pointerType==="mouse",button:e.button};if(ti.set(e.pointerId,t),ei={x:0,y:0},clearTimeout(Ol),Rr=!1,ti.size===1){if(xe){let n=J.ground(t.x,t.y),i=Fe[xe.t].size;if(xe.t==="wall"){let s=Math.hypot(n.x-xe.x-0.5,n.y-xe.y-0.5),r=Math.hypot(n.x-xe.x2-0.5,n.y-xe.y2-0.5);Rr=Math.min(s,r)<2,zl=Rr&&s<r?1:2}else Rr=Math.hypot(n.x-xe.x-i/2,n.y-xe.y-i/2)<i*0.7+1.2}else if(Ds)Zt={x0:t.x0,y0:t.y0};else if(!t.mouse&&I.you>=0)Ol=setTimeout(()=>{if(!t.moved&&ti.size===1)Zt={x0:t.x0,y0:t.y0},navigator.vibrate?.(25),Ha(t)},300)}else Zt=null,Ha(t),Fa=0});wt.addEventListener("pointermove",(e)=>{let t=ti.get(e.pointerId);if(!t)return;let{x:n,y:i}=t;if(t.x=e.clientX,t.y=e.clientY,!t.moved&&Math.hypot(t.x-t.x0,t.y-t.y0)>(t.mouse?5:11)){t.moved=!0,clearTimeout(Ol);let a=!t.mouse&&e.timeStamp-t.t>300&&ti.size===1;if((t.mouse&&t.button===0||a)&&!xe&&!Zt&&I.you>=0)Zt={x0:t.x0,y0:t.y0}}if(ti.size===2){let[a,o]=[...ti.values()],l=Math.hypot(a.x-o.x,a.y-o.y),c=(a.x+o.x)/2,h=(a.y+o.y)/2;if(Fa)J.dist*=Fa/l,J.pan(c+(n-t.x)/2,h+(i-t.y)/2,c,h);Fa=l,a.moved=o.moved=!0;return}if(Zt){Ha(t);return}if(!t.moved)return;if(Rr&&xe){let a=J.ground(t.x,t.y-(t.mouse?0:46));ju(a.x,a.y);return}let s=J.target.x,r=J.target.z;J.pan(n,i,t.x,t.y),ei={x:ei.x*0.6+(J.target.x-s)*0.4,y:ei.y*0.6+(J.target.z-r)*0.4}});var ug=(e)=>{let t=ti.get(e.pointerId);if(!t)return;if(ti.delete(e.pointerId),clearTimeout(Ol),Fa=0,Zt){if(Math.hypot(t.x-Zt.x0,t.y-Zt.y0)>12){pM(Zt.x0,Zt.y0,t.x,t.y),Ds=!1,Zt=null,Ha(t);return}if(Zt=null,Ha(t),!Ds)return}if(!t.moved&&e.type==="pointerup"&&!ti.size)lg(t.x,t.y);if(t.moved&&!Rr)return;ei={x:0,y:0}};wt.addEventListener("pointerup",ug);wt.addEventListener("pointercancel",ug);wt.addEventListener("contextmenu",(e)=>e.preventDefault());wt.addEventListener("wheel",(e)=>{if(e.preventDefault(),Nt==="game"){let t=J.ground(e.clientX,e.clientY);J.dist*=Math.exp(e.deltaY*0.0012),J.placeCamera();let n=J.ground(e.clientX,e.clientY);J.target.x+=t.x-n.x,J.target.z+=t.y-n.y}},{passive:!1});var Qn=new Set;window.addEventListener("keydown",(e)=>{if(e.target instanceof HTMLInputElement){if(e.key==="Enter"){let t=Hn.querySelector(".cta");if(t)qa(t.dataset.a)}return}if(Qn.add(e.key.toLowerCase()),e.key==="Escape")xe=null,vn([])});window.addEventListener("keyup",(e)=>Qn.delete(e.key.toLowerCase()));window.addEventListener("blur",()=>Qn.clear());var qu=null,Qu=(e)=>e?.closest("[data-a]")?.dataset.a??"";document.addEventListener("pointerdown",(e)=>{if(Jl(),qu={a:Qu(e.target),x:e.clientX,y:e.clientY},!jt.hidden&&!e.target.closest("#pop,#menuBtns"))jt.hidden=!0});document.addEventListener("pointerup",(e)=>{let t=qu;if(qu=null,t?.a&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<14&&Qu(document.elementFromPoint(e.clientX,e.clientY))===t.a)qa(t.a)});document.addEventListener("click",(e)=>{if(e.detail===0){let t=Qu(e.target);if(t)qa(t)}});function Pa(e,t){let n=J.dist*(wt.clientHeight<480?0.13:0.08);J.target.x=e+n,J.target.z=t+n}var gM=0,xM=0,Om=-9999,yM=0;function qa(e){let[t,n]=e.split(":"),i=Number(n);switch(t){case"create":Na(Tu());break;case"join":Na(ni);break;case"open":Na(n);break;case"solo":rM();break;case"leave":Ct?.close(),Ct=null,ni="";try{history.replaceState(null,"",location.pathname)}catch{}tg(),Km();break;case"tv":open(`${location.pathname}?room=${ni}&watch=1`,"_blank");break;case"color":Ct?.send({t:"me",color:"next"});break;case"myteam":Ct?.send({t:"me",team:"next"});break;case"fac":ji=i,Ba();break;case"setfac":{let s=ji;if(ji=-1,n)Ct?.send(s===Us?.you?{t:"me",faction:i}:{t:"faction",i:s,f:i});Ba();break}case"bot":case"team":case"kick":Ct?.send({t,i});break;case"bot+":case"pace":case"land":Ct?.send({t});break;case"start":Ct?.send({t:"start"}),Bm();break;case"again":Ct?.send({t:"again"});break;case"idle":{let s=[...I.units.values()].filter((r)=>zn(r)&&r.t==="villager"&&r.anim===0);if(s.length){let r=s[gM++%s.length];vn([r.id]),Pa(r.x,r.y),Be("tap")}break}case"farmers":{let s=J.ground(wt.clientWidth/2,wt.clientHeight/2),r=performance.now(),a=r-Om<1800;Om=r;let o=og("villager",s.x,s.y,a?999:sg,999);if(o.length){if(vn(o),Be("tap"),!a&&yM++<3)_t("Zehn Bauern in der Nähe. Noch einmal tippen für alle")}break}case"half":{let s=Pr(),r=s[0];if(s.length>1)vn(s.sort((a,o)=>Math.hypot(a.x-r.x,a.y-r.y)-Math.hypot(o.x-r.x,o.y-r.y)).slice(0,Math.ceil(s.length/2)).map((a)=>a.id));Be("tap");break}case"keep":{let s=Pr().map((r)=>r.id);if(Pi=Pi.map((r)=>r.filter((a)=>!s.includes(a))).filter((r)=>r.some((a)=>I.units.has(a))),Pi.length>=5)Pi.shift();Pi.push(s),Lr="neu",Be("done"),fg();break}case"squad":{let s=(Pi[i]??[]).map((a)=>I.units.get(a)).filter((a)=>zn(a));if(!s.length)break;if(s.length===Vt.size&&s.every((a)=>Vt.has(a.id)))Pa(s.reduce((a,o)=>a+o.x,0)/s.length,s.reduce((a,o)=>a+o.y,0)/s.length);else vn(s.map((a)=>a.id));Be("tap");break}case"man":{let s=za.filter((r)=>I.units.has(r));if(s.length)Pt({c:"target",ids:s,id:Mt}),Be("order"),za=[],En();break}case"group":if(Ds=!Ds,Ds)xe=null,_t("Ziehe jetzt einen Rahmen um deine Leute");Be("tap");break;case"army":{let s=[...I.units.values()].filter((r)=>zn(r)&&r.t!=="villager"&&r.t!=="scout"&&r.t!=="trader");if(s.length){vn(s.map((a)=>a.id));let r=s[0];if(Math.hypot(r.x-J.target.x,r.y-J.target.z)>J.dist*0.6)Pa(r.x,r.y);Be("tap")}break}case"tc":{let s=[...I.buildings.values()].filter((r)=>r.o===I.you&&r.t==="tc");if(s.length){let r=s[xM++%s.length];vn([],r.id),Pa(r.x,r.y),Be("tap")}break}case"bell":Pt({c:"bell"});break;case"none":vn([]);break;case"retreat":Pt({c:"retreat",ids:[...Vt]}),Be("order");break;case"job":Pt({c:"job",ids:Ni().map((s)=>s.id),r:n}),Be("order");break;case"hold":{let s=Pr().map((a)=>a.id),r=!s.every((a)=>La.has(a));for(let a of s)if(r)La.add(a);else La.delete(a);Pt({c:"hold",ids:s,on:r}),Be("order"),En();break}case"eject":Pt({c:"eject",id:Mt}),Be("order");break;case"sell":case"buy":Pt({c:"trade",r:n,buy:t==="buy"}),Be("tap");break;case"tab":Vu=i,Ku=0,En();break;case"ring":Pt({c:"ring",ids:Ni().map((s)=>s.id)}),xe=null,Be("build"),En();break;case"gatehere":{let s=I.buildings.get(Mt),r=[...I.units.values()].filter((l)=>zn(l)&&l.t==="villager");if(!s||!r.length)break;let a=r.sort((l,c)=>Math.hypot(l.x-s.x,l.y-s.y)-Math.hypot(c.x-s.x,c.y-s.y))[0],o=[[0,0],[-1,0],[0,-1],[-1,-1]].find(([l,c])=>Xa("gate",s.tx+l,s.ty+c));if(!o)_t("Hier passt kein Tor, daneben muss eine Reihe frei sein"),Be("warn");else if(!pi(Kt("gate",bn(),I.me.walls)))_t(Il(Kt("gate",bn(),I.me.walls))),Be("warn");else Pt({c:"place",ids:[a.id],b:"gate",x:s.tx+o[0],y:s.ty+o[1]}),Be("build"),vn([]);break}case"way":Pt({c:"tech",id:Mt,k:"age",path:n}),Hn.innerHTML="",Be("tap");break;case"noway":Hn.innerHTML="";break;case"folk":Ra(`<div class="folk"><b>${rn[An()].name}</b>${Yu(rn[An()])}${I.me.path.map((s)=>`<span class="plus"><b>${pn[s].name}:</b> ${pn[s].info}</span>`).join("")}</div>`,"folk");break;case"build":{let s=n,r={...Fe[s],cost:Kt(s,bn(),I.me.walls)};if(I.me.age<r.age)_t(`${r.name} gibt es ab der ${Mn[r.age]}. Entwickle dein Rathaus weiter!`),Be("warn");else if(!pi(r.cost))_t(Il(r.cost)),Be("warn");else hg(s),Be("tap");break}case"place":mM();break;case"noplace":xe=null,En();break;case"train":{let s=n,r=Vn(s,bn()),a=si(s,An());if(I.me.age<a)_t(`Dafür brauchst du die ${Mn[a]}`),Be("warn");else if(!pi(r))_t(Il(r)),Be("warn");else Pt({c:"train",id:Mt,u:s}),Be("tap");break}case"auto":Pt({c:"auto",id:Mt,u:I.own.get(Mt)?.auto?null:n}),Be("tap");break;case"tech":{let s=ed(n);if(s&&I.me.age<s.age)_t(`Dafür brauchst du die ${Mn[s.age]}`),Be("warn");else if(s&&!pi(s.cost))_t(Il(s.cost)),Be("warn");else if(n==="age")oM(),Be("tap");else Pt({c:"tech",id:Mt,k:n}),Be("tap");break}case"cancel":Pt({c:"cancel",id:Mt,i});break;case"rally":Pt({c:"rallyRes",id:Mt,r:I.own.get(Mt)?.rallyRes===n?null:n}),Be("tap");break;case"del":if(Ar)Pt({c:"del",id:Mt}),Ar=!1;else Ar=!0,En(),setTimeout(()=>{Ar=!1},3000);break;case"goal":td=!0,Ft("goal").innerHTML="";break;case"shouts":Ra(Gr.map((s,r)=>`<button data-a="shout:${r}">${tn(s)}</button>`).join(""),"shouts");break;case"shout":Ct?.send({t:"shout",i}),jt.hidden=!0;break;case"menu":Ra(`<button data-a="pause">${I.pause?"Weiterspielen":"Pause"}</button><button data-a="mute">${wd()?"Ton einschalten":"Ton ausschalten"}</button><button data-a="full">Vollbild</button><button data-a="quality">Grafik: ${["einfach","mittel","hoch"][J.quality]}</button>${I.you>=0?'<button data-a="folk">Mein Volk</button>':""}<button data-a="help">So geht’s</button>${I.you>=0?'<button class="red" data-a="resign">Aufgeben</button>':'<button class="red" data-a="leave">Beenden</button>'}`,"menu");break;case"pause":Ct?.send({t:"pause"}),jt.hidden=!0;break;case"mute":Td(),jt.hidden=!0;break;case"full":Bm(),jt.hidden=!0;break;case"quality":mg=!1,J.setQuality((J.quality+2)%3),jt.hidden=!0,qa("menu");break;case"help":Ra('<div style="padding:4px 6px;line-height:1.35">Tippen: auswählen oder Befehl geben<br>Doppelt tippen: zehn dieser Art in der Nähe, jeder weitere Tipp zehn mehr<br>Gruppe: Auswahl merken, links wieder abrufen<br>Halten und ziehen oder Rahmen-Knopf: Gruppe auswählen<br>Ziehen: Karte bewegen, zwei Finger: Zoom<br><br>Speere schlagen Reiter und Elefanten, Reiter schlagen Schützen, Schützen schlagen Fußsoldaten, Plänkler schlagen Schützen, Schwerter schlagen Speere. Rammböcke und Katapulte brechen Mauern.<br><br>Mauern: Dorfbewohner wählen, „Befestigung“, dann die Enden der Linie ziehen. Tippe auf eine fertige Mauer, um ein Tor einzusetzen oder alle Mauern auszubauen. Kämpfer in Turm oder Burg: auswählen, Gebäude antippen, dann „Besetzen“.<br><br>Du gewinnst, wenn alle gegnerischen Rathäuser fallen oder dein Weihnachtsbaum 2½ Minuten steht.</div>',"help");break;case"resign":Ra('<button data-a="none2">Weiterspielen</button><button class="red" data-a="resign2">Ja, aufgeben</button>',"resign");break;case"resign2":jt.hidden=!0,Pt({c:"resign"});break;case"none2":jt.hidden=!0;break}}var km="";function Ra(e,t){if(!jt.hidden&&km===t&&t!=="menu"){jt.hidden=!0;return}km=t,jt.innerHTML=e,jt.hidden=!1}function Bm(){if(!document.fullscreenElement&&matchMedia("(pointer: coarse)").matches)document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})}var pi=(e,t=1)=>I.me.food>=(e.food??0)*t&&I.me.wood>=(e.wood??0)*t&&I.me.gold>=(e.gold??0)*t;function Il(e){let t=[];if(I.me.food<(e.food??0))t.push(`${e.food-I.me.food} Nahrung`);if(I.me.wood<(e.wood??0))t.push(`${e.wood-I.me.wood} Holz`);if(I.me.gold<(e.gold??0))t.push(`${e.gold-I.me.gold} Gold`);return`Es fehlen noch ${t.join(" und ")}`}var vM=(e)=>`<span class="c">${e.food?`<i class="f ${I.me.food<e.food?"no":""}">${e.food}</i>`:""}${e.wood?`<i class="w ${I.me.wood<e.wood?"no":""}">${e.wood}</i>`:""}${e.gold?`<i class="g ${I.me.gold<e.gold?"no":""}">${e.gold}</i>`:""}</span>`,Er=(e,t,n,i,s,r="",a="")=>`<button class="cookie ${s?"off":""} ${a}" data-a="${e}"><img src="${yn[t]??""}" alt=""><span class="n">${n}</span>${i?vM(i):r}</button>`;function ed(e){let t=e==="age"?I.me.age-1:I.me[e],n=Jt[e].levels[t];return n&&{...n,cost:Oi(e,t,bn())}}var zm={age:"age",tools:"villager",weapons:"sword",armor:"knight",walls:"walls",towers:"towers",plough:"farm",cart:"trader",arrows:"archer",horses:"scout",siege:"ram",medicine:"healer",castles:"castles",fire:"fire",volley:"volley",blaze:"blaze"},bM=(e)=>e.t==="wall"?Or[e.lvl]:e.t==="gate"?Vl[e.lvl]:e.t==="tower"?Xl[e.lvl]:e.t==="castle"?Ja[e.lvl]:Fe[e.t].name,Bu='<button class="x" data-a="none" aria-label="Auswahl aufheben"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',dg=(e)=>[e.food&&`${e.food} Nahrung`,e.wood&&`${e.wood} Holz`,e.gold&&`${e.gold} Gold`].filter(Boolean).join(", ");function _M(){let e=Ni()[0],t=[...I.buildings.values()].filter((l)=>l.o===I.you&&l.t==="tc").sort((l,c)=>e?Math.hypot(l.x-e.x,l.y-e.y)-Math.hypot(c.x-e.x,c.y-e.y):0)[0];if(!t)return"";let{gates:n,walls:i}=ja(t.x,t.y),s=i.filter(([l,c])=>I.tileFree(l,c)).length,r=n.filter(([l,c])=>Xa("gate",l,c)&&!I.buildingAt(l+0.5,c+0.5)).length,a=Kt("wall",bn(),I.me.walls),o=Kt("gate",bn(),I.me.walls);return s+r?dg({wood:(a.wood??0)*s+(o.wood??0)*r,gold:(a.gold??0)*s+(o.gold??0)*r}):"steht schon"}var Lr="",Ga="",Wa="",Hm="";function En(){let e="",t=Pr(),n=I.buildings.get(Mt);if(xe?.t==="wall"){let s=Hs(xe.x,xe.y,xe.x2,xe.y2).filter(([l,c])=>I.tileFree(l,c)),r=Kt("wall",bn(),I.me.walls),a=s.length,o={wood:(r.wood??0)*a,gold:(r.gold??0)*a};e=`<div class="head"><div class="sp"><h3>${Or[I.me.walls]} bauen</h3><p>Ziehe die Enden der Linie. Bäume und Gebäude schließen die Mauer mit ab.</p></div>${Bu.replace('data-a="none"','data-a="noplace"')}</div>
      <div class="confirm"><button class="plain" data-a="ring">Ring ums Dorf<small>${_M()}</small></button><button class="cta" data-a="place" ${a&&pi(r)?"":"disabled"}>${a} ${a===1?"Teil":"Teile"} bauen<small>${dg(o)}</small></button></div>`}else if(xe){let s=Fe[xe.t],r=Xa(xe.t,xe.x,xe.y);e=`<div class="head"><div class="sp"><h3>${s.name} bauen</h3><p>${r?"Ziehe es an die richtige Stelle":"Hier ist kein Platz"}</p></div></div>
      <div class="confirm"><button class="plain" data-a="noplace">Abbrechen</button><button class="cta" data-a="place" ${r?"":"disabled"}>Hier bauen</button></div>`}else if(t.length){let s=new Map;for(let o of t)s.set(o.t,(s.get(o.t)??0)+1);let r=s.get("villager")??0,a=s.size===1?Te[t[0].t]:null;if(e=`<div class="head"><div class="who">${[...s].map(([o,l])=>`<span><img src="${yn[o]}" alt="${Te[o].name}">${l>1?`<b>${l}</b>`:""}</span>`).join("")}</div>
      <div class="sp"><h3>${a?Fr(t[0].t,I.me.age):"Truppe"}</h3>${r===t.length?`<div class="tabs">${Wl.map((o,l)=>`<button class="${l===Vu?"on":""}" data-a="tab:${l}">${o.name}</button>`).join("")}</div>`:""}<p>${r===t.length?"":a?a.info:`${t.length} Figuren`}</p></div>
      <div class="acts">${t.length>1?'<button class="txt" data-a="half">Hälfte</button>':""}${Pi.some((o)=>o.length===t.length&&t.every((l)=>o.includes(l.id)))?"":'<button class="txt" data-a="keep">Merken</button>'}${r<t.length?`<button class="txt ${t.every((o)=>La.has(o.id))?"on":""}" data-a="hold">Halten</button><button class="txt" data-a="retreat">Rückzug</button>`:""}</div>${Bu}</div>`,r)e+=`<div class="row">${Wl[r===t.length?Vu:0].list.map((o)=>{let l={...Fe[o],name:o==="wall"?Or[I.me.walls]:o==="gate"?Vl[I.me.walls]:o==="tower"?Xl[I.me.towers]:o==="castle"?Ja[I.me.castles]:Fe[o].name,cost:Kt(o,bn(),I.me.walls)},c=I.me.age<l.age;return Er("build:"+o,o,l.name,c?null:l.cost,c||!pi(l.cost),c?`<span class="c">${Mn[l.age]}</span>`:"")}).join("")}</div>`}else if(n){let s=Fe[n.t],r=n.o===I.you,a=I.own.get(n.id);if(e=`<div class="head"><div class="who"><span><img src="${yn[n.t]}" alt=""></span></div><div class="sp"><h3>${bM(n)}${r?"":` von ${tn(I.players[n.o].name)}`}</h3><p>${n.prog<1?`Im Bau: ${Math.floor(n.prog*100)} %`:a?.held?`${a.held} von ${s.hold} Plätzen besetzt`:s.info}</p></div>
      <div class="acts">${r&&n.prog>=1&&s.hold&&za.some((o)=>I.units.has(o))?'<button class="txt on" data-a="man">Besetzen</button>':""}
      ${r&&a?.held&&n.t!=="tc"?'<button class="txt" data-a="eject">Ausrücken</button>':""}
      ${r&&(n.t!=="tc"||n.prog<1)?`<button class="txt" data-a="del">${Ar?"Wirklich?":n.prog<1?"Abbrechen":"Abreißen"}</button>`:""}</div>${Bu}</div>`,r&&n.prog>=1){let o=a?.queue??[],l="",c=ss(n.t,An());for(let u of c){let d={cost:Vn(u,bn())},f=I.me.age<si(u,An());l+=Er("train:"+u,u,Fr(u,I.me.age),f?null:d.cost,f||!pi(d.cost),`<span class="c">${Mn[si(u,An())]}</span>`)}for(let u of Object.keys(Jt)){if(!Jt[u].at.includes(n.t))continue;let d=ed(u),f=[...I.own.values()].some((y)=>y.queue.some((m)=>m[0]===u));if(!d||f)continue;let g=u==="age"?Mn[I.me.age+1]:Jt[u].names?.[I.me[u]]??`${Jt[u].name}${Jt[u].levels.length>1?` ${I.me[u]+1}`:""}`;l+=Er("tech:"+u,zm[u],g,I.me.age<d.age?null:d.cost,I.me.age<d.age||!pi(d.cost),`<span class="c">${Mn[d.age]}</span>`,u==="age"?"sel":"")}if(n.t==="wall")l=Er("gatehere","gate","Tor einsetzen",Kt("gate",bn(),I.me.walls),!pi(Kt("gate",bn(),I.me.walls)))+l;if(n.t==="market")for(let u of["food","wood"]){let d=to(I.me.rates[u],bn()),f=no(I.me.rates[u],bn());l+=Er("sell:"+u,u,`${ki} verkaufen`,null,I.me[u]<ki,`<span class="c"><i class="g">+${d}</i></span>`)+Er("buy:"+u,u,`${ki} kaufen`,{gold:f},I.me.gold<f)}if(l)e+=`<div class="row">${l}</div>`;let h=c[0];if(h||o.length)e+=`<div class="queue">${o.map((u,d)=>`<button data-a="cancel:${d}" aria-label="Abbrechen" style="--p:${d?0:u[1]}%"><img src="${yn[zm[u[0]]??u[0]]}" alt=""></button>`).join("")}
          ${h?`<div class="seg">${n.t==="tc"?`Neue zu: ${["food","wood","gold"].map((u)=>`<button class="${a?.rallyRes===u?"on":""}" data-a="rally:${u}"><img src="${yn[u]}" alt="${u}"></button>`).join("")}`:""}<button class="${a?.auto?"on":""}" data-a="auto:${h}" aria-label="Endlos ausbilden"><svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4M3 11V9a2 2 0 012-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 01-2 2H3"/></svg></button></div>`:""}</div>`}}if(e===Lr)return;Lr=e;let i=Cl.querySelector(".row")?.scrollLeft??0;if(Cl.innerHTML=e,Cl.hidden=!e,Ft("bottom").classList.toggle("sel",!!e),Ku++){let s=Cl.querySelector(".row");if(s)s.scrollLeft=i}}function fg(){let e=I.me,t=`<span><img src="${yn.food}" alt="Nahrung">${e.food}</span><span><img src="${yn.wood}" alt="Holz">${e.wood}</span><span><img src="${yn.gold}" alt="Gold">${e.gold}</span><span class="${e.pop>=e.cap?"full":""}"><img src="${yn.villager}" alt="Einwohner">${e.pop}/${e.cap}</span>`;if(t!==Wa)Ft("res").innerHTML=Wa=t;let n=0,i=0,s=0;for(let l of I.units.values())if(zn(l)){if(l.t==="villager"){if(l.anim===0)n++;s++}else if(l.t!=="scout"&&l.t!=="trader")i++}let r=I.wonder&&I.buildings.has(I.wonder.o)?"":"",a=`<button class="${n?"":"dim"}" data-a="idle" aria-label="Untätige Dorfbewohner"><svg viewBox="0 0 24 24"><path d="M5 7h7l-7 8h7M14 4h5l-5 6h5"/></svg>${n?`<i>${n}</i>`:""}</button>
    <button data-a="farmers" aria-label="Alle Dorfbewohner auswählen"><img src="${yn.villager}" alt=""><i class="n">${s}</i></button>
    <button class="${i?"":"dim"}" data-a="army" aria-label="Armee auswählen"><img src="${yn.spear}" alt="">${i?`<i class="n">${i}</i>`:""}</button>
    <button class="${Ds?"on":""}" data-a="group" aria-label="Gruppe mit Rahmen auswählen"><svg viewBox="0 0 24 24"><path stroke-dasharray="3.2 3" d="M4 4h16v16H4z"/><path d="M9 13.5a3 3 0 106 0 3 3 0 10-6 0"/></svg></button>
    <button data-a="tc" aria-label="Zum Rathaus"><img src="${yn.tc}" alt=""></button>
    <button class="${e.bell?"on":""}" data-a="bell" aria-label="Alarmglocke: Dorfbewohner ins Rathaus"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg></button>${r}`;if(a!==Ga)Ft("quick").innerHTML=Ga=a;let o=Pi.map((l,c)=>{let h=l.map((g)=>I.units.get(g)).filter((g)=>zn(g)),u=new Map;if(!h.length)return"";for(let g of h)u.set(g.t,(u.get(g.t)??0)+1);let d=[...u].sort((g,y)=>y[1]-g[1])[0][0];return`<button class="${h.length===Vt.size&&h.every((g)=>Vt.has(g.id))?"on":""}" data-a="squad:${c}" aria-label="Gruppe ${c+1}"><img src="${yn[d]}" alt=""><i class="n">${h.length}</i></button>`}).join("");if(o!==Hm)Ft("squads").innerHTML=Hm=o;En(),MM()}var Cr=new Set,td=!1,$u=!1;function MM(){let e=Ft("goal"),t="";if(I.wonder){let i=[...I.buildings.values()].some((r)=>r.t==="wonder"&&r.o===I.wonder.o),s=Math.max(0,Math.ceil(Vs-(I.tick-I.wonder.tick)/_n));if(!i&&I.you>=0)I.wonder=null;else t=`${I.ally(I.wonder.o)?"Verteidigt euren Weihnachtsbaum":`Weihnachtsbaum von ${tn(I.players[I.wonder.o].name)}`}: noch ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}else if(I.pause)t='Pause <button data-a="pause">Weiter</button>';else if(!td&&I.you>=0&&!Gn){let i=[...I.buildings.values()].filter((h)=>h.o===I.you),s=(h)=>i.some((u)=>u.t===h),r=0,a=0,o=0;for(let h of I.units.values())if(zn(h)){if(h.t==="villager"){if(r++,!h.anim)a++}else if(h.t!=="scout")o++}if(o>=6)$u=!0;let l=[[r>0&&a<3||Cr.has("work"),"Tippe auf einen Dorfbewohner und dann auf die roten Beeren. Mehrere wählst du mit dem Rahmen-Knopf aus."],[r>6||[...I.own.values()].some((h)=>h.queue.length>0)||Cr.has("train"),"Tippe auf dein Rathaus und bilde Dorfbewohner aus. Mehr Leute heißt mehr Vorräte."],[s("house"),"Wähle Dorfbewohner aus und baue ein Haus, sonst wird es zu eng."],[s("depot"),"Baue ein Lager direkt neben den Wald. Kurze Wege bringen viel mehr Holz."],[s("barracks")||s("range"),"Baue eine Kaserne für deine ersten Speerträger."],[I.me.age>1,"Sammle 400 Nahrung und führe dein Dorf im Rathaus in die Griechenzeit."],[I.me.age<2||s("smithy"),"Baue eine Schmiede und verbessere dort deine Werkzeuge."],[$u,"Stelle eine Armee auf. Der Knopf mit dem Speer wählt alle Kämpfer aus."]];if(l[0][0])Cr.add("work");if(l[1][0])Cr.add("train");let c=l.find((h)=>!h[0]);if(c)t=`<span>${c[1]}</span><button data-a="goal">Aus</button>`}let n=I.peace-I.tick/_n;if(n>0&&I.you>=0&&!Gn){let i=Math.ceil(n/5)*5,s=`Frieden noch ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`;t=t?t.replace("<span>",`<span><small>${s}</small>`):s}if(e.dataset.h!==t)e.dataset.h=t,e.innerHTML=t,Os.classList.toggle("with-goal",!!t)}var Oa=Ft("mini"),Rt=Oa.getContext("2d");function SM(){let e=I.size,t=J.u.uFogOn.value<0.5;if(Oa.width!==e*2)Oa.width=Oa.height=e*2;let n=Rt.createImageData(e,e),i=n.data;for(let s=0;s<e*e;s++){let r=t||I.explored[s],a=t||I.vis[s],o=I.nodeAt.get(s),l=214,c=226,h=243;if(I.terrain[s]==="1")l=120,c=180,h=215;else if(o)if(o.t===0)l=48,c=105,h=72;else if(o.t===1)l=226,c=50,h=70;else l=250,c=190,h=40;let u=r?a?1:0.6:0;i[s*4]=r?l*u:14,i[s*4+1]=r?c*u:26,i[s*4+2]=r?h*u:52,i[s*4+3]=255}wM(n).then((s)=>{Rt.imageSmoothingEnabled=!1,Rt.drawImage(s,0,0,e*2,e*2);for(let l of I.buildings.values()){Rt.fillStyle=an[I.players[l.o].color];let c=l.t==="farm"?0:1;Rt.fillRect(l.tx*2-c,l.ty*2-c,l.size*2+c*2,l.size*2+c*2)}for(let l of I.units.values())Rt.fillStyle=an[I.players[l.o].color],Rt.fillRect(l.x*2-1.5,l.y*2-1.5,3,3);for(let l of I.gifts.values())Rt.fillStyle="#fff",Rt.fillRect(l.x*2-3,l.y*2-3,6,6),Rt.fillStyle="#e0183a",Rt.fillRect(l.x*2-2,l.y*2-2,4,4);Da=Da.filter((l)=>J.time-l.t<4);for(let l of Da)Rt.strokeStyle=l.color,Rt.lineWidth=2.5,Rt.beginPath(),Rt.arc(l.x*2,l.y*2,(J.time-l.t)%1*24+2,0,7),Rt.stroke();let{clientWidth:r,clientHeight:a}=wt,o=[[0,0],[r,0],[r,a],[0,a]].map(([l,c])=>J.ground(l,c));Rt.strokeStyle="#fff",Rt.lineWidth=2,Rt.beginPath(),o.forEach((l,c)=>c?Rt.lineTo(l.x*2,l.y*2):Rt.moveTo(l.x*2,l.y*2)),Rt.closePath(),Rt.stroke()})}var wM=(e)=>createImageBitmap(e),pg=(e)=>{let t=Ft("mapWrap").getBoundingClientRect(),n=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2,s=Oa.clientWidth,r=Math.SQRT1_2,a=(n*r+i*r)/s+0.5,o=(-n*r+i*r)/s+0.5;if(a>-0.1&&o>-0.1&&a<1.1&&o<1.1)J.target.x=a*I.size,J.target.z=o*I.size};Ft("mapWrap").addEventListener("pointerdown",(e)=>{Ft("mapWrap").setPointerCapture(e.pointerId),pg(e)});Ft("mapWrap").addEventListener("pointermove",(e)=>{if(e.buttons)pg(e)});var zu=performance.now(),Gm=0,Wm=0,Vm=0,Xm=0,qm=0,Hu=0,Pl=0,mg=!0;function TM(e,t,n){let i=Math.min(1,(t-e.at)/I.lag);if(e.x=e.sx+(e.tx-e.sx)*i,e.y=e.sy+(e.ty-e.sy)*i,!J.inView(e.x,e.y))return;let s=e.tdir-e.dir;s=Math.atan2(Math.sin(s),Math.cos(s)),e.dir+=s*Math.min(1,n*12);let r=e.anim===1;if(e.walk+=((r?1:0)-e.walk)*Math.min(1,n*10),r)e.phase+=n*I.mv*Te[e.t].speed*(e.t==="elephant"?1.9:Te[e.t].mounted?3.1:e.t==="ram"||e.t==="trader"?2.4:5.2);let a="idle",o=t/5200%1,l=t/1000+e.id*0.37;if(r)a=e.t==="villager"&&e.carry?["","carryF","carryW","carryG"][e.carry]:"walk",o=e.phase/6.2832;else if(e.anim>=2){a=e.anim===3&&I.buildingAt(e.x,e.y)?.t==="farm"?"farm":["","","chop","pick","mine","build","attack"][e.anim];let u=e.anim===6?Te[e.t].cd/I.mv:e.anim===3?3.2:1.35;o=l%u/u;let d=Math.floor(l/u+0.5);if(d!==e.beat){e.beat=d;let f=e.x+Math.cos(e.dir)*0.6,g=e.y+Math.sin(e.dir)*0.6;if(e.anim===2)J.burst(f,g,3,[0.5,0.36,0.22],0.7,0.5),Ns("chop",f,g);else if(e.anim===4)J.burst(f,g,3,[1,0.75,0.3],0.7,0.4),Ns("mine",f,g);else if(e.anim===5)J.burst(f,g,2,[0.6,0.55,0.48],0.6,0.4),Ns("build",f,g);else if(e.anim===6&&!Te[e.t].projectile)J.burst(f,g,3,[1,0.85,0.6],0.8,0.6),Ns("sword",f,g)}}let c=I.stats[e.o]?.[0]??1;if(Qt.body(e,c,a,o)||Qt.hides(e))return;if(J.unit(e.t,c,e.id,e.x,e.y,e.dir,I.players[e.o].color,a,o,Math.max(1,Math.ceil(e.hp/34)),I.players[e.o].faction),e.burn)J.flame(e.x,J.height(e.x,e.y)+0.35,e.y,0.6,e.id,!1)}var nd=[],Gu=new Set;function gg(){let e=I.forts(),t=I.size,n=[],i=new Set,s=(a,o,l)=>{let c=a>=0&&o>=0&&a<t?e.get(o*t+a):void 0;return c&&I.players[c.o].team===I.players[l].team?c:void 0};for(let a of e.values()){if(i.has(a.id))continue;i.add(a.id);let o=`w${a.lvl+1}_`;if(a.t==="gate"){let v=(A)=>A.filter(([P,C])=>s(P,C,a.o)),b=v([[a.tx-1,a.ty],[a.tx-1,a.ty+1],[a.tx+2,a.ty],[a.tx+2,a.ty+1]]),T=v([[a.tx,a.ty-1],[a.tx+1,a.ty-1],[a.tx,a.ty+2],[a.tx+1,a.ty+2]]),E=b.length>=T.length,x=E?b.map((A)=>A[1]):T.map((A)=>A[0]),M=x.length?x.reduce((A,P)=>A+P,0)/x.length+0.5:E?a.y:a.x;n.push({model:o+"gate",gate:a,x:E?a.x:M,y:E?M:a.y,ry:E?0:Math.PI/2,len:1,b:a});continue}let l=(v,b)=>s(a.tx+v,a.ty+b,a.o),c=l(1,0),h=l(-1,0),u=l(0,-1),d=l(0,1),f=!u&&!c&&l(1,-1),g=!d&&!c&&l(1,1),y=!d&&!h&&l(-1,1),m=!u&&!h&&l(-1,-1),p=(v,b,T)=>n.push({model:o+"wall",gate:null,x:a.x+v/2,y:a.y+b/2,ry:T,len:Math.hypot(v,b),b:a});if(c)p(1,0,0);if(d)p(0,1,Math.PI/2);if(g)p(1,1,-Math.PI/4);if(y)p(-1,1,Math.PI/4);if(h?.t==="gate")p(-1,0,0);if(u?.t==="gate")p(0,-1,Math.PI/2);if(!(c&&h&&!u&&!d||u&&d&&!c&&!h||f&&y&&!m&&!g||m&&g&&!f&&!y)||(a.tx+a.ty)%7===0)n.push({model:o+"post",gate:null,x:a.x,y:a.y,ry:0,len:1,b:a})}nd=n;let r=I.buildings.size;for(let a of I.buildings.keys())r=r*31+a|0;if(r!==$m)$m=r,J.shade(I.buildings.values())}var $m=0;function xg(e){if(requestAnimationFrame(xg),Qt.open&&e-zu<30)return;let t=(e-zu)/1000,n=Math.min(0.1,t);if(zu=e,id(e,n),mg&&(Nt==="game"||Qt.open)&&!document.hidden&&t<0.5){if(Hu+=t,Pl++,Pl>=90){let i=Pl/Hu;if(Qt.open){if(i<14&&J.quality===0)Ct?.send({t:"eyes",on:!1}),Qt.close();else if(i<22&&J.quality>0)J.setQuality(J.quality-1)}else if(i<28&&J.quality>0)J.setQuality(J.quality-1);Hu=Pl=0}}}function id(e,t){if(!I.size||Nt==="tv"&&!Qt.open&&!(Gn&&!I.units.size&&Ft("tv").hidden))return;let n=J.target,i=en?316:I.tick/10;if(J.clock=Math.abs(J.clock-i)>2?i:J.clock+(en||I.pause?0:t),en){let r=I.starts[0],a=e/14000;if(n.x=r.x+Math.cos(a)*3.5+(wt.clientWidth>700?-4:0),n.z=r.y+Math.sin(a)*3.5+(wt.clientWidth>700?4:wt.clientHeight>wt.clientWidth?5:0),wt.clientWidth<=700)n.x+=5}else if(!Qt.open&&!ti.size){if(Math.abs(ei.x)+Math.abs(ei.y)>0.002){n.x+=ei.x,n.z+=ei.y;let o=Math.pow(0.02,t);ei.x*=o,ei.y*=o}let r=(Qn.has("arrowright")||Qn.has("d")?1:0)-(Qn.has("arrowleft")||Qn.has("a")?1:0),a=(Qn.has("arrowdown")||Qn.has("s")?1:0)-(Qn.has("arrowup")||Qn.has("w")?1:0);if(r||a){let o=J.dist*t*0.8;n.x+=(r+a)*o,n.z+=(a-r)*o}}if(e-Gm>700){Gm=e;for(let r of I.units.values())if(r.anim===1)J.tread(r.x,r.y,0.8,5);for(let r of I.buildings.values())if(r.t!=="wonder"&&r.t!=="wall")J.tread(r.x,r.y,r.size*0.92,r.t==="farm"?190:175);J.wearChanged()}if(e-Wm>250){Wm=e,Gu.clear();for(let r of I.buildings.values())if(r.t==="gate"&&r.prog>=1){for(let a of I.units.values())if(Math.abs(a.x-r.x)<2.2&&Math.abs(a.y-r.y)<2.2&&I.players[a.o].team===I.players[r.o].team){Gu.add(r.id);break}}}if(e-Vm>200){if(Vm=e,!I.all)I.look()}J.updateFog(I.vis,I.explored,t,I.all||J.u.uFogOn.value<0.5),Qt.frame(e,t),J.beginFrame();for(let r of I.units.values()){TM(r,e,t);let a=Vt.has(r.id);if(a)J.ring(r.x,r.y,Te[r.t].siege||r.t==="elephant"||r.t==="trader"?0.8:Te[r.t].mounted?0.66:r.t==="villager"?0.4:0.56,"#ffe2a8");if(!en&&!Qt.open&&(a||r.hurt&&e-r.hurt<4000)&&r.hp<100)J.bar(r.x,r.t==="elephant"?2.9:Te[r.t].mounted?2.1:1.65,r.y,0.9,r.hp/100,I.ally(r.o)?0:1)}for(let r of I.buildings.values()){if(r.t!=="wall"&&r.t!=="gate"&&J.inView(r.x,r.y,0.25))J.building(r.t,r.age,r.tx,r.ty,I.players[r.o].color,r.prog,r.id,r.lvl,I.players[r.o].faction);if(r.id===Mt)J.ring(r.x,r.y,r.size*0.74,r.o===I.you?"#ffffff":"#ff8a7a");if(!en&&!Qt.open&&r.prog<1)J.bar(r.x,r.t==="wall"?1.4:2.6,r.y,r.t==="wall"?0.7:1.6,r.prog,2);else if(!en&&!Qt.open&&r.hp<100&&(r.id===Mt||r.hurt&&e-r.hurt<6000))J.bar(r.x,r.t==="tc"?4.6:r.t==="wall"?2.1:2.8,r.y,r.t==="wall"?0.9:2,r.hp/100,I.ally(r.o)?0:1);if(r.prog>=1&&Math.hypot(r.x-n.x,r.y-n.z)<J.dist){let a=J.height(r.x,r.y);if(r.t==="house"&&Math.random()<t*1.6)J.smoke(r.x,a+1.5,r.y);if(r.t==="tc"&&Math.random()<t*2.2)J.smoke(r.x,a+2.8,r.y);if(r.t==="smithy"&&Math.random()<t*3)J.smoke(r.x-0.3,a+1.75,r.y-0.3,!0);if(r.t==="workshop"&&Math.random()<t*1.6)J.smoke(r.x,a+1.7,r.y,!0);if(r.burn||r.hp<55&&r.t!=="farm")J.burning(r.x,r.y,r.size,ag[r.t]||0.4,r.id,r.burn?1:(55-r.hp)/55,r.t!=="wall")}}for(let r of nd)if(J.inView(r.x,r.y,0.1))J.rampart(r.gate&&Gu.has(r.gate.id)?r.model+"_open":r.model,r.x,r.y,r.ry,r.len,I.players[r.b.o].color,r.b.prog,I.players[r.b.o].faction);for(let r of I.gifts.values())J.present(r.x,r.y,r.id);let s=I.own.get(Mt);if(s?.rally){let[r,a]=s.rally;J.ring(r,a,0.35+Math.sin(J.time*5)*0.06,"#ffd05a")}Ul=Ul.filter((r)=>J.time-r.t<0.55);for(let r of Ul)J.ring(r.x,r.y,0.75-(J.time-r.t)*1.1,r.color);if(xe?.t==="wall"){for(let[r,a]of Hs(xe.x,xe.y,xe.x2,xe.y2))J.tile(r+0.5,a+0.5,I.tileFree(r,a)?"#7be08a":"#d8cba8");for(let[r,a]of[[xe.x,xe.y],[xe.x2,xe.y2]])J.ring(r+0.5,a+0.5,0.8+Math.sin(J.time*5)*0.08,"#ffd05a")}else if(xe){let r=Fe[xe.t].size;for(let a=0;a<r;a++)for(let o=0;o<r;o++)J.tile(xe.x+o+0.5,xe.y+a+0.5,I.tileFree(xe.x+o,xe.y+a)||xe.t==="gate"&&cg(xe.x+o,xe.y+a)?"#7be08a":"#ff4a3d");J.building(xe.t,I.me.age,xe.x,xe.y,I.players[I.you].color,1,1,xe.t==="tower"?I.me.towers:xe.t==="castle"?I.me.castles:I.me.walls,An())}if(Ca.shift()?.(),J.render(t),Nt==="game"&&!Os.hidden){if(e-Xm>220)Xm=e,fg();if(e-qm>330)qm=e,SM()}}new ResizeObserver(()=>{J.resize(),J.placeCamera()}).observe(wt);wt.addEventListener("webglcontextlost",(e)=>{e.preventDefault(),location.reload()});async function EM(){if(Dl)J.setQuality(1);else J.resize();try{Li=location.protocol.startsWith("http")&&(await fetch("/health",{signal:AbortSignal.timeout(2500)})).ok}catch{Li=!1}Hn.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Welt wird geladen</p><div class="load"><i id="bar"></i></div></div>';try{let e=[0,0],t=(i)=>(s)=>{e[i]=s;let r=document.getElementById("bar");if(r)r.style.width=`${(e[0]+e[1])*50}%`},[n]=await Promise.all([fu("world/","models",Dl,Jm(),t(0)).then((i)=>(J.setAssets(i),i)),new Promise((i)=>setTimeout(i,0)).then(()=>Va(eg,t(1)))])}catch(e){console.error(e),Hn.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Spielwelt konnte nicht geladen werden. Prüfe die WLAN-Verbindung zum Host-Handy.</p><button class="cta" onclick="location.reload()">Neu laden</button></div>';return}if(tg(),Ir)J.setQuality(Math.min(1,J.quality));if(Ir)id(performance.now(),0.016);if(Li&&Ir)Na(ni||Tu(),!0);else if(Li&&ni&&Fs)Na(ni);else Km();requestAnimationFrame(xg)}EM();Object.assign(window,{wr:{S:I,scene:J,eyes:Qt,ensure:Va,sel:Vt,select:vn,act:qa,tap:lg,step:id,send:Pt,get link(){return Ct},get mode(){return Nt}}});
