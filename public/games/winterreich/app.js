var un=10,Li=0.1,Fs=80,Ni=[{name:"Gemütlich",info:"15 Min. Frieden",eco:0.42,move:0.78,peace:900},{name:"Normal",info:"6 Min. Frieden",eco:0.64,move:0.88,peace:360},{name:"Schnell",info:"kein Frieden",eco:1.1,move:1,peace:0}],br=1,di=[{name:"Mittel",info:"kurze Wege",size:[64,80,96]},{name:"Groß",info:"Platz für jeden",size:[90,112,132]},{name:"Riesig",info:"weite Reisen",size:[120,144,168]}],es=1,Mr=6,Ie={villager:{name:"Dorfbewohner",info:"Sammelt Rohstoffe und baut",cost:{food:50},time:8,hp:35,atk:3,cd:1.4,range:0,speed:2.1,sight:7,armor:0,pierce:0,age:1,pop:1,military:!1,bonus:{building:0.4}},scout:{name:"Späher",info:"Schnell, erkundet die Karte",cost:{food:60},time:9,hp:60,atk:4,cd:1.4,range:0,speed:3.9,sight:11,armor:0,pierce:2,age:1,pop:1,military:!0,mounted:!0,bonus:{building:0.2}},spear:{name:"Speerträger",info:"Stark gegen Reiter und Elefanten",cost:{food:40,wood:25},time:9,hp:60,atk:6,cd:1.3,range:0.35,speed:2.1,sight:8,armor:1,pierce:0,age:1,pop:1,military:!0,bonus:{knight:3,scout:2.5,horsearcher:2.2,elephant:3.2,building:0.3}},archer:{name:"Bogenschütze",info:"Stark gegen Speer- und Schwertkämpfer",cost:{wood:35,gold:30},time:10,hp:38,atk:6,cd:1.5,range:5.5,speed:2.1,sight:9,armor:0,pierce:0,age:2,pop:1,military:!0,projectile:"arrow",bonus:{spear:1.5,sword:1.25,building:0.12}},knight:{name:"Ritter",info:"Stark gegen Bogenschützen",cost:{food:60,gold:65},time:14,hp:100,atk:9.5,cd:1.5,range:0,speed:3.2,sight:8,armor:2,pierce:3,age:3,pop:1,military:!0,mounted:!0,bonus:{archer:1.3,skirm:1.5,crossbow:1.3,healer:1.5,catapult:1.8,building:0.3}},catapult:{name:"Katapult",info:"Zertrümmert Gebäude",cost:{wood:160,gold:110},time:22,hp:80,atk:26,cd:4,range:8,speed:1.4,sight:10,armor:0,pierce:5,age:4,pop:2,military:!0,projectile:"boulder",splash:1.4,siege:!0,bonus:{building:5}},sword:{name:"Schwertkämpfer",info:"Stark gegen Speerträger und Gebäude",cost:{food:55,gold:20},time:10,hp:72,atk:8,cd:1.35,range:0,speed:2.15,sight:8,armor:2,pierce:1,age:2,pop:1,military:!0,bonus:{spear:1.45,skirm:1.4,ram:2.2,building:0.4}},skirm:{name:"Plänkler",info:"Billig, stark gegen Schützen",cost:{food:30,wood:35},time:8,hp:42,atk:4,cd:1.7,range:5,speed:2.25,sight:9,armor:0,pierce:4,age:2,pop:1,military:!0,projectile:"arrow",bonus:{archer:2.6,crossbow:2.2,horsearcher:2.2,building:0.12}},crossbow:{name:"Armbrustschütze",info:"Durchschlägt schwere Rüstung",cost:{wood:45,gold:50},time:12,hp:46,atk:11,cd:2.3,range:6,speed:1.95,sight:9,armor:0,pierce:1,age:4,pop:1,military:!0,projectile:"arrow",bonus:{knight:1.5,elephant:1.6,sword:1.3,building:0.15}},horsearcher:{name:"Reiterschütze",info:"Schießt und weicht schnell aus",cost:{wood:50,gold:65},time:14,hp:62,atk:7,cd:1.7,range:4.8,speed:3.3,sight:9,armor:0,pierce:1,age:4,pop:1,military:!0,mounted:!0,projectile:"arrow",bonus:{spear:1.2,sword:1.3,healer:1.5,building:0.12}},ram:{name:"Rammbock",info:"Bricht Mauern und Tore, Pfeile prallen ab",cost:{wood:170,gold:60},time:20,hp:190,atk:15,cd:2.4,range:0.5,speed:1.35,sight:7,armor:-2,pierce:60,age:3,pop:2,military:!0,siege:!0,bonus:{building:6.5}},elephant:{name:"Kriegselefant",info:"Walzt Truppen und Mauern nieder",cost:{food:170,gold:110},time:24,hp:340,atk:17,cd:1.9,range:0.5,speed:1.75,sight:8,armor:2,pierce:4,age:4,pop:3,military:!0,splash:1.2,bonus:{building:1.5}},healer:{name:"Heiler",info:"Heilt verletzte Kämpfer in der Nähe",cost:{food:40,gold:60},time:14,hp:40,atk:5,cd:1.5,range:4.5,speed:2.1,sight:9,armor:0,pierce:0,age:3,pop:1,military:!1,bonus:{}},trader:{name:"Händler",info:"Bringt Gold. Je weiter der Weg, desto mehr",cost:{wood:80,gold:30},time:14,hp:60,atk:0,cd:1,range:0,speed:2.2,sight:6,armor:0,pierce:0,age:2,pop:1,military:!1,bonus:{}}},zm={spear:["","Speerkämpfer","Hoplit","Legionär","Speerträger","Speerträger"],knight:["","Reiter","Reiter","Reiter","Ritter","Ritter"],sword:["","","Schwertkämpfer","Prätorianer","Schwertkämpfer","Schwertkämpfer"]},Sr=(e,t)=>zm[e]?.[t]??Ie[e].name,ke={tc:{name:"Rathaus",info:"Bildet Dorfbewohner aus. Fällt dein letztes Rathaus, bist du raus.",cost:{wood:300,gold:150},time:60,hp:4000,size:4,age:2,sight:11,pop:10,trains:["villager","scout"],drop:!0,atk:6,range:7.5,hold:20},house:{name:"Haus",info:"Platz für 8 weitere Leute",cost:{wood:40},time:12,hp:350,size:2,age:1,sight:5,pop:8},depot:{name:"Lager",info:"Abgabestelle. Neben Wald oder Gold bauen!",cost:{wood:70},time:12,hp:400,size:2,age:1,sight:6,drop:!0},farm:{name:"Feld",info:"Unendlich Nahrung für einen Dorfbewohner",cost:{wood:50},time:8,hp:150,size:2,age:1,sight:3,walkable:!0},barracks:{name:"Kaserne",info:"Bildet Fußsoldaten aus",cost:{wood:130},time:22,hp:800,size:3,age:1,sight:7,trains:["spear","sword"]},range:{name:"Schießstand",info:"Bildet Schützen aus",cost:{wood:140},time:22,hp:750,size:3,age:2,sight:7,trains:["archer","skirm","crossbow"]},stable:{name:"Stall",info:"Bildet Reiter aus",cost:{wood:150},time:24,hp:800,size:3,age:3,sight:7,trains:["knight","horsearcher"]},workshop:{name:"Werkstatt",info:"Baut Belagerungsgeräte",cost:{wood:200,gold:60},time:28,hp:800,size:3,age:3,sight:7,trains:["ram","catapult"]},smithy:{name:"Schmiede",info:"Bessere Waffen, Rüstung und Werkzeuge",cost:{wood:120},time:20,hp:700,size:2,age:2,sight:6},tower:{name:"Wachturm",info:"Schießt auf Feinde. Mit Besatzung noch öfter",cost:{wood:90,gold:60},time:26,hp:700,size:1,age:2,sight:11,atk:9,range:7.5,hold:5},wonder:{name:"Weihnachtsbaum",info:"Steht er 2½ Minuten, hast du gewonnen!",cost:{food:600,wood:700,gold:600},time:90,hp:1700,size:4,age:5,sight:12},wall:{name:"Mauer",info:"Hält Feinde auf",cost:{wood:5},time:2.6,hp:260,size:1,age:1,sight:2},gate:{name:"Tor",info:"Lässt nur dich und Verbündete durch",cost:{wood:40},time:10,hp:480,size:2,age:1,sight:5},castle:{name:"Burg",info:"Starke Festung mit Besatzung und Elefanten",cost:{wood:450,gold:350},time:75,hp:4200,size:4,age:4,sight:12,trains:["elephant"],atk:13,range:9,hold:20},market:{name:"Markt",info:"Tauscht Rohstoffe und schickt Händler los",cost:{wood:150},time:24,hp:700,size:3,age:2,sight:7,trains:["trader"]},temple:{name:"Tempel",info:"Bildet Heiler aus",cost:{wood:140,gold:60},time:26,hp:800,size:3,age:3,sight:7,trains:["healer"]}},bl=[{name:"Dorf",list:["house","depot","farm","market","smithy","tc","wonder"]},{name:"Truppen",list:["barracks","range","stable","temple","workshop"]},{name:"Befestigung",list:["wall","gate","tower","castle"]}],Na=260,wr=["Palisade","Steinmauer","Festungsmauer"],Ml=["Palisadentor","Steintor","Festungstor"],Sl=["Wachturm","Wehrturm","Bergfried"],wl={wall:[1,3,5.5],tower:[1,1.8,2.8]},zu=[0,4,9];function Os(e,t,n,i){let s=Math.min(60,Math.max(Math.abs(n-e),Math.abs(i-t))),r=[];for(let a=0;a<=s;a++)r.push([Math.round(e+(n-e)*a/(s||1)),Math.round(t+(i-t)*a/(s||1))]);return r}function Da(e,t){let n=[Math.floor(e),Math.floor(t)],i=Math.round(5.04),r=[[-i,-12],[i,-12],[12,-i],[12,i],[i,12],[-i,12],[-12,i],[-12,-i]],a=new Set,o=[],l=[[-1,-12],[11,-1],[-1,11],[-12,-1]].map(([c,h])=>[c+n[0],h+n[1]]);for(let[c,h]of l)for(let[u,d]of[[0,0],[1,0],[0,1],[1,1]])a.add(`${c+u},${h+d}`);return r.forEach((c,h)=>{let u=r[(h+1)%r.length];for(let[d,f]of Os(c[0]+n[0],c[1]+n[1],u[0]+n[0],u[1]+n[1]))if(!a.has(`${d},${f}`))a.add(`${d},${f}`),o.push([d,f])}),{gates:l,walls:o}}var Di={tree:{name:"Tanne",kind:"wood",amount:100},bush:{name:"Beerenstrauch",kind:"food",amount:200},mine:{name:"Goldader",kind:"gold",amount:900}},Tl={food:0.95,wood:0.85,gold:0.8,farm:0.72},Ua=10,ts=["tools","weapons","armor","walls","towers","plough","cart","arrows","horses","siege","medicine"],xn=["","Frühzeit","Griechenzeit","Römerzeit","Ritterzeit","Kaiserzeit"],El=["","","Schützen, Schwertkämpfer, Markt, Schmiede und Wachtürme","Steinmauern, Reiter, Tempel und Rammböcke","Burg, Kriegselefanten, Armbrüste und Katapulte","Festungsmauern, Bergfried und Weihnachtsbaum"],ks=5,Hu=0.12,Yt={age:{name:"Zeitalter",info:"Schaltet neue Gebäude und Einheiten frei",at:["tc"],levels:[{cost:{food:400},time:40,age:1},{cost:{food:650,wood:200},time:50,age:2},{cost:{food:850,gold:350},time:60,age:3},{cost:{food:1100,gold:650},time:70,age:4}]},tools:{name:"Werkzeuge",info:"Dorfbewohner sammeln 15 % schneller",at:["smithy"],levels:[{cost:{food:100,wood:80},time:20,age:2},{cost:{food:200,gold:120},time:30,age:3},{cost:{food:350,gold:250},time:40,age:4}]},weapons:{name:"Waffen",info:"Alle Kämpfer machen mehr Schaden",at:["smithy"],levels:[{cost:{food:120,gold:60},time:25,age:2},{cost:{food:250,gold:180},time:35,age:3},{cost:{food:400,gold:320},time:45,age:4}]},armor:{name:"Rüstung",info:"Alle Kämpfer halten mehr aus",at:["smithy"],levels:[{cost:{food:120,wood:80},time:25,age:2},{cost:{food:250,gold:150},time:35,age:3},{cost:{food:400,gold:300},time:45,age:4}]},walls:{name:"Mauerbau",names:wr.slice(1).map((e)=>e+"n"),info:"Baut alle Mauern und Tore aus",at:["wall","gate"],levels:[{cost:{wood:250,gold:120},time:35,age:3},{cost:{wood:450,gold:350},time:50,age:5}]},towers:{name:"Turmbau",names:["Wehrtürme","Bergfriede"],info:"Baut alle Türme aus",at:["tower"],levels:[{cost:{wood:200,gold:120},time:30,age:3},{cost:{wood:350,gold:300},time:45,age:5}]},plough:{name:"Pflug",info:"Felder bringen 20 % mehr",at:["depot"],levels:[{cost:{food:80,wood:120},time:22,age:2},{cost:{food:180,wood:220},time:32,age:3}]},cart:{name:"Handkarren",info:"Dorfbewohner tragen mehr und laufen schneller",at:["depot"],levels:[{cost:{food:150,wood:150},time:28,age:2},{cost:{food:300,wood:200},time:38,age:4}]},arrows:{name:"Pfeilspitzen",info:"Schützen und Türme schießen weiter und härter",at:["range"],levels:[{cost:{food:120,gold:80},time:28,age:3},{cost:{food:250,gold:200},time:40,age:4}]},horses:{name:"Zucht",info:"Reiter sind schneller und zäher",at:["stable"],levels:[{cost:{food:180,gold:80},time:30,age:3},{cost:{food:320,gold:180},time:40,age:4}]},siege:{name:"Belagerung",info:"Rammböcke und Katapulte richten 30 % mehr an",at:["workshop"],levels:[{cost:{wood:250,gold:150},time:35,age:4}]},medicine:{name:"Heilkunst",info:"Heiler heilen doppelt so schnell",at:["temple"],levels:[{cost:{food:150,gold:120},time:30,age:3}]}},Us={villager:"other",healer:"other",trader:"other",scout:"horse",spear:"foot",sword:"foot",archer:"shot",skirm:"shot",crossbow:"shot",knight:"horse",horsearcher:"horse",elephant:"horse",ram:"siege",catapult:"siege"},Hm={hpFoot:1,hpShot:1,hpHorse:1,hpSiege:1,dmgFoot:1,dmgShot:1,dmgHorse:1,dmgSiege:1,costFoot:1,costShot:1,costHorse:1,costSiege:1,train:1,food:1,wood:1,gold:1,farm:1,build:1,fort:1,fortHp:1,buildHp:1,tech:1,trade:1,fee:1,march:1,heal:1},Gu={war:"Krieg",eco:"Wirtschaft",fort:"Bollwerk",own:"Eigener Weg"},qt=(e,t,n,i,s)=>({age:e,way:t,name:n,info:i,mod:s}),hn={sparta:qt(2,"war","Sparta","Fußsoldaten halten 15 % mehr aus",{hpFoot:1.15}),athen:qt(2,"eco","Athen","Forschung kostet 25 % weniger",{tech:0.75}),mykene:qt(2,"fort","Mykene","Mauern, Türme und Burgen kosten 30 % weniger",{fort:0.7}),legion:qt(3,"war","Legion","Kämpfer sind 25 % schneller ausgebildet",{train:1.25}),strassen:qt(3,"eco","Straßenbau","Alles Sammeln geht 10 % schneller",{food:1.1,wood:1.1,gold:1.1,farm:1.1}),limes:qt(3,"fort","Limes","Mauern und Türme halten 40 % mehr aus",{fortHp:1.4}),rittertum:qt(4,"war","Rittertum","Reiter und Elefanten machen 20 % mehr Schaden",{dmgHorse:1.2}),handel:qt(4,"eco","Handelsbund","Händler bringen 50 % mehr, Tauschen ist günstiger",{trade:1.5,fee:0.4}),burgherr:qt(4,"fort","Burgherr","Befestigungen kosten 25 % weniger, Gebäude halten 15 % mehr aus",{fort:0.75,buildHp:1.15}),eroberer:qt(5,"war","Eroberer","Alle Kämpfer machen 12 % mehr Schaden",{dmgFoot:1.12,dmgShot:1.12,dmgHorse:1.12,dmgSiege:1.12}),gold:qt(5,"eco","Goldenes Zeitalter","Alles Sammeln geht 20 % schneller",{food:1.2,wood:1.2,gold:1.2,farm:1.2}),ewig:qt(5,"fort","Ewige Stadt","Alle Gebäude halten 30 % mehr aus",{buildHp:1.3}),testudo:qt(3,"own","Schildkröte","Fußsoldaten halten 25 % mehr aus, laufen aber etwas langsamer",{hpFoot:1.25,march:0.95}),akademie:qt(3,"own","Akademie","Forschung kostet 40 % weniger, Heiler heilen 50 % mehr",{tech:0.6,heal:1.5}),furor:qt(3,"own","Kampfrausch","Fußsoldaten machen 20 % mehr Schaden",{dmgFoot:1.2}),soeldner:qt(3,"own","Söldnerheer","Reiter und Schützen kosten 20 % weniger",{costHorse:0.8,costShot:0.8}),parther:qt(3,"own","Pfeilregen","Schützen halten 15 % mehr aus und machen 15 % mehr Schaden",{hpShot:1.15,dmgShot:1.15}),raubzug:qt(3,"own","Raubzug","Kämpfer laufen 12 % schneller, Gold sammeln geht 15 % schneller",{march:1.12,gold:1.15})},Tr=Object.keys(hn),dn=[{name:"Römer",motto:"Harte Fußsoldaten, schnelle Baumeister",good:["Fußsoldaten halten 10 % mehr aus","Bauen geht 25 % schneller"],bad:["Reiter kosten 20 % mehr"],mod:{hpFoot:1.1,build:1.25,costHorse:1.2},own:"testudo",early:{},face:"sword"},{name:"Griechen",motto:"Kluge Köpfe, starke Verteidiger",good:["Forschung kostet 20 % weniger","Befestigungen halten 20 % mehr aus"],bad:["Ausbilden dauert 15 % länger"],mod:{tech:0.8,fortHp:1.2,train:0.87},own:"akademie",early:{},face:"spear"},{name:"Germanen",motto:"Große, billige Heere aus dem Wald",good:["Fußsoldaten kosten 15 % weniger","Holz sammeln geht 15 % schneller"],bad:["Befestigungen halten 30 % weniger aus"],mod:{costFoot:0.85,wood:1.15,fortHp:0.7},own:"furor",early:{},face:"sword"},{name:"Karthager",motto:"Reiche Händler mit Kriegselefanten",good:["Händler bringen 40 % mehr, Gold sammeln geht 10 % schneller","Kriegselefanten schon ab der Römerzeit im Stall"],bad:["Fußsoldaten halten 12 % weniger aus"],mod:{trade:1.4,gold:1.1,hpFoot:0.88},own:"soeldner",early:{elephant:3},face:"elephant"},{name:"Perser",motto:"Pfeile und schnelle Reiter",good:["Schützen machen 15 % mehr Schaden","Reiterschützen schon ab der Römerzeit"],bad:["Fußsoldaten machen 12 % weniger Schaden"],mod:{dmgShot:1.15,dmgFoot:0.88},own:"parther",early:{horsearcher:3},face:"horsearcher"},{name:"Nordmänner",motto:"Wilde Angreifer mit vollen Speichern",good:["Fußsoldaten und Reiter machen 10 % mehr Schaden","Nahrung sammeln geht 10 % schneller"],bad:["Forschung kostet 25 % mehr"],mod:{dmgFoot:1.1,dmgHorse:1.1,food:1.1,farm:1.1,tech:1.25},own:"raubzug",early:{},face:"knight"}];function Er(e,t){let n={...Hm};for(let i of[dn[e]?.mod??{},...t.map((s)=>hn[s].mod)])for(let s in i)n[s]*=i[s];return n}var Bs=(e,t)=>Tr.filter((n)=>hn[n].age===e&&(hn[n].way!=="own"||dn[t].own===n)),Gm=(e)=>e[0].toUpperCase()+e.slice(1),Fa=(e,t,n)=>Us[n]==="other"||n==="scout"?1:e[`${t}${Gm(Us[n])}`],Qn=(e,t)=>dn[t]?.early[e]??Ie[e].age,ns=(e,t)=>e==="stable"&&dn[t]?.early.elephant?[...ke.stable.trains,"elephant"]:ke[e].trains??[],Al=(e,t)=>t===1?e:Object.fromEntries(Object.entries(e).map(([n,i])=>[n,Math.max(1,Math.round(i*t))]));function Zt(e,t,n=0){let i=ke[e].cost;if(e==="wall"&&n)i=n===1?{wood:6,gold:2}:{wood:7,gold:4};if(e==="gate"&&n)i=n===1?{wood:50,gold:15}:{wood:60,gold:30};return Al(i,e==="wall"||e==="gate"||e==="tower"||e==="castle"?t.fort:1)}var zn=(e,t)=>Al(Ie[e].cost,Fa(t,"cost",e)),Ui=(e,t,n)=>Al(Yt[e].levels[t].cost,e==="age"?1:n.tech),Fi=100,Oa=(e,t)=>Math.round(e*(1-0.25*t.fee)),ka=(e,t)=>Math.round(e*(1+0.25*t.fee)),zs=150,Wu=150,Vu=110,Xu=90,tn=["#d8313f","#2f6fe0","#f2b01e","#8b45c9","#19a08a","#f07a24"];var Ar=["Ho ho ho!","Hilfe, ich werde angegriffen!","Angriff!","Wer will Frieden?","Das Geschenk gehört mir!","Gleich fliegen Steine!"],Ba=["","Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"],qu=3,$u=5;var Ht=null,Hs,Rl,fi=!1;try{fi=localStorage.getItem("wr-mute")==="1"}catch{}var Yu={};function Cl(){if(Ht){if(Ht.state==="suspended")Ht.resume();return}try{Ht=new AudioContext,Hs=Ht.createGain(),Hs.gain.value=fi?0:0.5,Hs.connect(Ht.destination),Rl=Ht.createBuffer(1,Ht.sampleRate,Ht.sampleRate);let e=Rl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{Ht=null}}var Zu=()=>fi;function Ju(){if(fi=!fi,Ht)Hs.gain.value=fi?0:0.5;try{localStorage.setItem("wr-mute",fi?"1":"0")}catch{}return fi}function zt(e,t,n,i,s="sine",r=e){let a=Ht.createOscillator(),o=Ht.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.008),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(Hs),a.start(t),a.stop(t+n+0.02)}function is(e,t,n,i,s=1){let r=Ht.createBufferSource(),a=Ht.createBiquadFilter(),o=Ht.createGain();r.buffer=Rl,a.type="bandpass",a.frequency.value=i,a.Q.value=s,o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(0.0008,e+t),r.connect(a).connect(o).connect(Hs),r.start(e,Math.random()*0.5,t+0.02)}function ss(e,t,n,i=1.2){zt(e,t,i,n),zt(e*2.76,t,i*0.4,n*0.35),zt(e*5.4,t,i*0.15,n*0.2)}var Wm={C:261.6,D:293.7,E:329.6,F:349.2,G:392,A:440,B:466.2,c:523.3,d:587.3},Vm=[["C",1],["F",0.75],["F",0.25],["F",1.5],["G",0.5],["A",0.75],["A",0.25],["A",1.5],["A",0.5],["G",0.5],["A",0.5],["B",1],["E",1],["G",1],["F",1.5]],Xm={chop:0.13,mine:0.16,build:0.15,sword:0.09,arrow:0.08,die:0.12,boom:0.15};function De(e,t=1){if(!Ht||fi||t<0.03||Ht.state!=="running")return;let n=Ht.currentTime+0.005;if(n-(Yu[e]??-9)<(Xm[e]??0.03))return;Yu[e]=n;let i=0.92+Math.random()*0.16;switch(e){case"tap":zt(620,n,0.05,0.12,"triangle");break;case"order":zt(420,n,0.07,0.14,"triangle",560);break;case"chop":is(n,0.07,0.35*t,900*i,2),zt(170*i,n,0.08,0.22*t,"triangle",90);break;case"mine":zt(1500*i,n,0.12,0.09*t,"triangle",1350),is(n,0.04,0.2*t,3200,3);break;case"build":zt(260*i,n,0.07,0.22*t,"square",140),is(n,0.04,0.2*t,1500,2);break;case"sword":is(n,0.09,0.26*t,4200*i,5),zt(2100*i,n,0.13,0.06*t,"sawtooth",1700);break;case"arrow":is(n,0.14,0.16*t,2600*i,1.4);break;case"boom":is(n,0.35,0.6*t,260,0.8),zt(110,n,0.35,0.5*t,"sine",38);break;case"fall":is(n,0.9,0.7*t,420,0.6),zt(90,n,0.7,0.5*t,"sine",32);break;case"die":zt(300*i,n,0.2,0.12*t,"triangle",120);break;case"done":ss(784,n,0.12,0.6),ss(1047,n+0.1,0.12,0.8);break;case"age":[392,523,659,784].forEach((s,r)=>{zt(s,n+r*0.16,r===3?0.9:0.24,0.16,"sawtooth"),zt(s/2,n+r*0.16,r===3?0.9:0.24,0.14,"triangle")});break;case"alarm":for(let s of[0,1])zt(330,n+s*0.34,0.28,0.16,"sawtooth",350),zt(247,n+s*0.34,0.28,0.12,"sawtooth");break;case"sleigh":for(let s=0;s<18;s++){let r=n+s*0.13;ss(2300+s%2*330,r,0.05*(s<9?s/9+0.2:2-s/9+0.2),0.2)}break;case"gift":[659,784,988,1319].forEach((s,r)=>ss(s,n+r*0.08,0.13,0.7));break;case"bell":for(let s=0;s<3;s++)ss(440,n+s*0.32,0.22,1);break;case"warn":zt(210,n,0.13,0.16,"square",170);break;case"win":[523,659,784,1047,784,1047].forEach((s,r)=>{ss(s,n+r*0.17,0.18,1.1),zt(s/2,n+r*0.17,0.3,0.1,"sawtooth")});break;case"lose":[392,349,311,262].forEach((s,r)=>zt(s,n+r*0.3,0.45,0.16,"triangle"));break;case"tune":{let s=n+0.1;for(let[r,a]of Vm)ss(Wm[r]*2,s,0.09,1.3),s+=a*0.52;break}}}var Ud="188";var Fd=0,lc=1,Od=2;var fs=1,kd=2,rr=3,ar=0,an=1,yn=2,ps=0,ms=1,Hr=2,cc=3,hc=4,Bd=5;var or=100,zd=101,Hd=102,Gd=103,Wd=104,Vd=200,Xd=201,qd=202,$d=203,Yd=204,Zd=205,Jd=206,Kd=207,jd=208,Qd=209,ef=210,tf=211,nf=212,sf=213,rf=214,af=0,of=1,lf=2,uc=3,cf=4,hf=5,uf=6,df=7,ff=0,pf=1,mf=2,si=0,dc=1,fc=2,pc=3,Gr=4,mc=5,gc=6,xc=7;var gs=301,Gi=302,Wr=303,Vr=304,vo=1000,_o=1001,gf=1002,En=1003,bo=1004;var yc=1005;var Jt=1006,xf=1007;var Wi=1008;var Xn=1009,yf=1010,vf=1011,Xr=1012,vc=1013,Vi=1014,ri=1015,Nn=1016,_c=1017,bc=1018,xs=1020,_f=35902,bf=35899,Mf=1021,Sf=1022,qn=1023,ys=1026,Mi=1027,qr=1028,Mc=1029,vs=1030,Sc=1031;var wc=1033,Mo=33776,So=33777,wo=33778,To=33779,Tc=35840,Ec=35841,Ac=35842,Rc=35843,Cc=36196,Ic=37492,Pc=37496,Lc=37488,Nc=37489,Eo=37490,Dc=37491,Uc=37808,Fc=37809,Oc=37810,kc=37811,Bc=37812,zc=37813,Hc=37814,Gc=37815,Wc=37816,Vc=37817,Xc=37818,qc=37819,$c=37820,Yc=37821,Zc=36492,Jc=36494,Kc=36495,jc=36283,Qc=36284,Ao=36285,eh=36286;var th=0,wf=1,_s="",lr="srgb",nh="srgb-linear",ih="linear",vt="srgb";var Tf=512,Ef=513,Af=514,sh=515,Rf=516,Cf=517,rh=518,ah=519;var oh=35048;var lh="300 es",ch=2000;function qm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var $m={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")$m.Float16Array=Float16Array;function Ym(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Or(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function If(){let e=Or("canvas");return e.style.display="block",e}var Ku={},ir=null;function hh(...e){let t="THREE."+e.shift();if(ir)ir("log",t,...e);else console.log(t,...e)}function Pf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function qe(...e){e=Pf(e);let t="THREE."+e.shift();if(ir)ir("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ve(...e){e=Pf(e);let t="THREE."+e.shift();if(ir)ir("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ii(...e){let t=e.join(" ");if(t in Ku)return;Ku[t]=!0,qe(...e)}function Lf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Nf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Si{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,xo=180/Math.PI;function cr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[n&63|128]+nn[n>>8&255]+"-"+nn[n>>16&255]+nn[n>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function Zm(e,t){return(e%t+t)%t}function Pl(e,t,n){return(1-n)*e+n*t}function Ro(e){return Math.pow(2,Math.floor(Math.log2(e)))}function uh(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=uh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Km(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=uh(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class An{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],m=s[r+3];if(h!==m||o!==u||l!==d||c!==f){let y=o*u+l*d+c*f+h*m;if(y<0)u=-u,d=-d,f=-f,m=-m,y=-y;let p=1-a;if(y<0.9995){let g=Math.acos(y),M=Math.sin(g);p=Math.sin(p*g)/M,a=Math.sin(a*g)/M,o=o*p+u*a,l=l*p+d*a,c=c*p+f*a,h=h*p+m*a}else{o=o*p+u*a,l=l*p+d*a,c=c*p+f*a,h=h*p+m*a;let g=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=g,l*=g,c*=g,h*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*d-l*u,e[t+1]=o*f+c*u+l*h-a*d,e[t+2]=l*f+c*d+a*u-o*h,e[t+3]=c*f-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ll=new O,ju=new An;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],m=i[0],y=i[3],p=i[6],g=i[1],M=i[4],v=i[7],_=i[2],E=i[5],S=i[8];return s[0]=r*m+a*g+o*_,s[3]=r*y+a*M+o*E,s[6]=r*p+a*v+o*S,s[1]=l*m+c*g+h*_,s[4]=l*y+c*M+h*E,s[7]=l*p+c*v+h*S,s[2]=u*m+d*g+f*_,s[5]=u*y+d*M+f*E,s[8]=u*p+d*v+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=h*m,e[1]=(i*l-c*n)*m,e[2]=(a*n-i*r)*m,e[3]=u*m,e[4]=(c*t-i*o)*m,e[5]=(i*s-a*t)*m,e[6]=d*m,e[7]=(n*o-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Nl=new Je,Qu=new Je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ed=new Je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function jm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Qu,fromXYZ:ed,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ot=jm();function bi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function nr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Gs;class dh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Gs===void 0)Gs=Or("canvas");Gs.width=e.width,Gs.height=e.height;let i=Gs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=bi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(bi(t[n]/255)*255);else t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Qm=0;class $r{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Dl(i[r].image));else s.push(Dl(i[r]))}else s=Dl(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Dl(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return dh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return qe("Texture: Unable to serialize Texture."),{}}var eg=0,Ul=new O;class rn extends Si{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=rn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=cr(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=300;rn.DEFAULT_ANISOTROPY=1;class Mt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],f=o[9],m=o[2],y=o[6],p=o[10];if(Math.abs(c-u)<0.01&&Math.abs(h-m)<0.01&&Math.abs(f-y)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+m)<0.1&&Math.abs(f+y)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(d+1)/2,_=(p+1)/2,E=(c+u)/4,S=(h+m)/4,x=(f+y)/4;if(M>v&&M>_)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=E/n,s=S/n;else if(v>_)if(v<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(v),n=E/i,s=x/i;else if(_<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(_),n=S/s,i=x/s;return this.set(n,i,s,t),this}let g=Math.sqrt((y-f)*(y-f)+(h-m)*(h-m)+(u-c)*(u-c));if(Math.abs(g)<0.001)g=1;return this.x=(y-f)/g,this.y=(h-m)/g,this.z=(u-c)/g,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fh extends Si{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends fh{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class hr extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ph extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ht{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,f,m,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,m,y)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,m,y){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=f,p[11]=m,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),s=1/Ws.setFromMatrixColumn(e,1).length(),r=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,f=a*c,m=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+f*l,t[5]=u-m*l,t[9]=-a*o,t[2]=m-u*l,t[6]=f+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,f=l*c,m=l*h;t[0]=u+m*a,t[4]=f*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-f,t[6]=m+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,f=l*c,m=l*h;t[0]=u-m*a,t[4]=-r*h,t[8]=f+d*a,t[1]=d+f*a,t[5]=r*c,t[9]=m-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,f=a*c,m=a*h;t[0]=o*c,t[4]=f*l-d,t[8]=u*l+m,t[1]=o*h,t[5]=m*l+u,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,f=a*o,m=a*l;t[0]=o*c,t[4]=m-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-m*h}else if(e.order==="XZY"){let u=r*o,d=r*l,f=a*o,m=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+m,t[5]=r*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=a*c,t[10]=m*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tg,e,ng)}lookAt(e,t,n){let i=this.elements;if(wn.subVectors(e,t),wn.lengthSq()===0)wn.z=1;if(wn.normalize(),Oi.crossVectors(n,wn),Oi.lengthSq()===0){if(Math.abs(n.z)===1)wn.x+=0.0001;else wn.z+=0.0001;wn.normalize(),Oi.crossVectors(n,wn)}return Oi.normalize(),za.crossVectors(wn,Oi),i[0]=Oi.x,i[4]=za.x,i[8]=wn.x,i[1]=Oi.y,i[5]=za.y,i[9]=wn.y,i[2]=Oi.z,i[6]=za.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],m=n[6],y=n[10],p=n[14],g=n[3],M=n[7],v=n[11],_=n[15],E=i[0],S=i[4],x=i[8],b=i[12],R=i[1],P=i[5],N=i[9],B=i[13],C=i[2],L=i[6],V=i[10],q=i[14],k=i[3],K=i[7],G=i[11],Y=i[15];return s[0]=r*E+a*R+o*C+l*k,s[4]=r*S+a*P+o*L+l*K,s[8]=r*x+a*N+o*V+l*G,s[12]=r*b+a*B+o*q+l*Y,s[1]=c*E+h*R+u*C+d*k,s[5]=c*S+h*P+u*L+d*K,s[9]=c*x+h*N+u*V+d*G,s[13]=c*b+h*B+u*q+d*Y,s[2]=f*E+m*R+y*C+p*k,s[6]=f*S+m*P+y*L+p*K,s[10]=f*x+m*N+y*V+p*G,s[14]=f*b+m*B+y*q+p*Y,s[3]=g*E+M*R+v*C+_*k,s[7]=g*S+M*P+v*L+_*K,s[11]=g*x+M*N+v*V+_*G,s[15]=g*b+M*B+v*q+_*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],f=e[3],m=e[7],y=e[11],p=e[15],g=o*d-l*u,M=a*d-l*h,v=a*u-o*h,_=r*d-l*c,E=r*u-o*c,S=r*h-a*c;return t*(m*g-y*M+p*v)-n*(f*g-y*_+p*E)+i*(f*M-m*_+p*S)-s*(f*v-m*E+y*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],m=e[13],y=e[14],p=e[15],g=t*a-n*r,M=t*o-i*r,v=t*l-s*r,_=n*o-i*a,E=n*l-s*a,S=i*l-s*o,x=c*m-h*f,b=c*y-u*f,R=c*p-d*f,P=h*y-u*m,N=h*p-d*m,B=u*p-d*y,C=g*B-M*N+v*P+_*R-E*b+S*x;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=(a*B-o*N+l*P)*L,e[1]=(i*N-n*B-s*P)*L,e[2]=(m*S-y*E+p*_)*L,e[3]=(u*E-h*S-d*_)*L,e[4]=(o*R-r*B-l*b)*L,e[5]=(t*B-i*R+s*b)*L,e[6]=(y*v-f*S-p*M)*L,e[7]=(c*S-u*v+d*M)*L,e[8]=(r*N-a*R+l*x)*L,e[9]=(n*R-t*N-s*x)*L,e[10]=(f*E-m*v+p*g)*L,e[11]=(h*v-c*E-d*g)*L,e[12]=(a*b-r*P-o*x)*L,e[13]=(t*P-n*b+i*x)*L,e[14]=(m*M-f*_-y*g)*L,e[15]=(c*_-h*M+u*g)*L,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,f=s*h,m=r*c,y=r*h,p=a*h,g=o*l,M=o*c,v=o*h,{x:_,y:E,z:S}=n;return i[0]=(1-(m+p))*_,i[1]=(d+v)*_,i[2]=(f-M)*_,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(u+p))*E,i[6]=(y+g)*E,i[7]=0,i[8]=(f+M)*S,i[9]=(y-g)*S,i[10]=(1-(u+m))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ws.set(i[0],i[1],i[2]).length(),a=Ws.set(i[4],i[5],i[6]).length(),o=Ws.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Hn.copy(this);let l=1/r,c=1/a,h=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=c,Hn.elements[5]*=c,Hn.elements[6]*=c,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(o)f=s/(r-s),m=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),m=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,m;if(o)f=1/(r-s),m=r/(r-s);else if(a===2000)f=-2/(r-s),m=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),m=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ws=new O,Hn=new ht,tg=new O(0,0,0),ng=new O(1,1,1),Oi=new O,za=new O,wn=new O,td=new ht,nd=new An;class Pn{constructor(e=0,t=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(it(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-it(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(it(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(it(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nd.setFromEuler(this),this.setFromQuaternion(nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Yr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var ig=0,id=new O,Vs=new An,pi=new ht,Ha=new O,Rr=new O,sg=new O,rg=new An,sd=new O(1,0,0),rd=new O(0,1,0),ad=new O(0,0,1),od={type:"added"},ag={type:"removed"},Xs={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ol=!0,kl=!0;class pn extends Si{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();let e=new O,t=new Pn,n=new An,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Je}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Ol,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(rd,e)}rotateZ(e){return this.rotateOnAxis(ad,e)}translateOnAxis(e,t){return id.copy(e).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(rd,e)}translateZ(e){return this.translateOnAxis(ad,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ha.copy(e);else Ha.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)pi.lookAt(Rr,Ha,this.up);else pi.lookAt(Ha,Rr,this.up);if(this.quaternion.setFromRotationMatrix(pi),i)pi.extractRotation(i.matrixWorld),Vs.setFromRotationMatrix(pi),this.quaternion.premultiply(Vs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ve("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(od),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null;else Ve("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(ag),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld);return e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(od),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=e}}pn.DEFAULT_UP=new O(0,1,0);class Hi extends pn{constructor(){super();this.isGroup=!0,this.type="Group"}}var og={type:"move"};class Zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let m of e.hand.values()){let y=t.getJointPose(m,n),p=this._getHandJoint(l,m);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,f=0.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(og)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Bl(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Zm(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Bl(r,s,e+0.3333333333333333),this.g=Bl(r,s,e),this.b=Bl(r,s,e-0.3333333333333333)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Df[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else qe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ot.workingToColorSpace(sn.copy(this),e),Math.round(it(sn.r*255,0,255))*65536+Math.round(it(sn.g*255,0,255))*256+Math.round(it(sn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(sn.copy(this),t);let{r:n,g:i,b:s}=sn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e="srgb"){ot.workingToColorSpace(sn.copy(this),e);let{r:t,g:n,b:i}=sn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Gn),e.getHSL(rs),Gn.s===0)Gn.h=rs.h;if(rs.s===0)rs.h=Gn.h;let n=Pl(Gn.h,rs.h,t),i=Pl(Gn.s,rs.s,t),s=Pl(Gn.l,rs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var sn=new $e;$e.NAMES=Df;class Jr extends pn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Wn=new O,mi=new O,zl=new O,gi=new O,qs=new O,$s=new O,ld=new O,Hl=new O,Gl=new O,Wl=new O,Vl=new Mt,Xl=new Mt,ql=new Mt;class vi{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Wn.subVectors(e,t),i.cross(Wn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Wn.subVectors(i,t),mi.subVectors(n,t),zl.subVectors(e,t);let r=Wn.dot(Wn),a=Wn.dot(mi),o=Wn.dot(zl),l=mi.dot(mi),c=mi.dot(zl),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,f=(r*c-a*o)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,gi)===null)return!1;return gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,gi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,gi.x),o.addScaledVector(r,gi.y),o.addScaledVector(a,gi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Vl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Vl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Vl,s.x),r.addScaledVector(Xl,s.y),r.addScaledVector(ql,s.z),r}static isFrontFacing(e,t,n,i){return Wn.subVectors(n,t),mi.subVectors(e,t),Wn.cross(mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Wn.cross(mi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return vi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;qs.subVectors(i,n),$s.subVectors(s,n),Hl.subVectors(e,n);let o=qs.dot(Hl),l=$s.dot(Hl);if(o<=0&&l<=0)return t.copy(n);Gl.subVectors(e,i);let c=qs.dot(Gl),h=$s.dot(Gl);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(qs,r);Wl.subVectors(e,s);let d=qs.dot(Wl),f=$s.dot(Wl);if(f>=0&&d<=f)return t.copy(s);let m=d*l-o*f;if(m<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector($s,a);let y=c*f-d*h;if(y<=0&&h-c>=0&&d-f>=0)return ld.subVectors(s,i),a=(h-c)/(h-c+(d-f)),t.copy(i).addScaledVector(ld,a);let p=1/(y+m+u);return r=m*p,a=u*p,t.copy(n).addScaledVector(qs,r).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Vn);else Vn.fromBufferAttribute(s,r);Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Ga.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ga.copy(n.boundingBox)}Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Cr),Wa.subVectors(this.max,Cr),Ys.subVectors(e.a,Cr),Zs.subVectors(e.b,Cr),Js.subVectors(e.c,Cr),!$l(lg,Ys,Zs,Js,Wa))return!1;ki.subVectors(Zs,Ys),Bi.subVectors(Js,Zs),as.subVectors(Ys,Js);let t=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-as.z,as.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,as.z,0,-as.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-as.y,as.x,0];if(!$l(t,Ys,Zs,Js,Wa))return!1;return Va.crossVectors(ki,Bi),t=[Va.x,Va.y,Va.z],$l(t,Ys,Zs,Js,Wa)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Vn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var xi=[new O,new O,new O,new O,new O,new O,new O,new O],Vn=new O,Ga=new wi,Ys=new O,Zs=new O,Js=new O,ki=new O,Bi=new O,as=new O,Cr=new O,Wa=new O,Va=new O,os=new O,lg=[1,0,0,0,1,0,0,0,1];function $l(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){os.fromArray(e,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=n.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new O,Xa=new ae,cg=0;class At extends Si{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Km(e,this.array)}}class Co extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Io extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}var hg=new wi,Ir=new O,Yl=new O;class Xi{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else hg.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Ir,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Yl)),this.expandByPoint(Ir.copy(e.center).sub(Yl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var ug=0,In=new ht,Zl=new pn,Ks=new O,Tn=new wi,Pr=new wi,ei=new O,qa=new O,$a=new O;class Rt extends Si{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((qm(e))?Io:Co)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new wi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Tn.setFromBufferAttribute(s),this.morphTargetsRelative)qa.addVectors(this.boundingBox.min,Tn.min),$a.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint($a);else this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Xi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Pr.setFromBufferAttribute(a),this.morphTargetsRelative)qa.addVectors(Tn.min,Pr.min),$a.addVectors(Tn.max,Pr.max),Tn.expandByPoint(qa),Tn.expandByPoint($a);else Tn.expandByPoint(Pr.min),Tn.expandByPoint(Pr.max)}Tn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ei.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ei));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(ei.fromBufferAttribute(a,l),o)Ks.fromBufferAttribute(e,l),ei.add(Ks);i=Math.max(i,n.distanceToSquared(ei))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new O,o[b]=new O;let c=new O,h=new O,u=new O,d=new ae,f=new ae,m=new ae,y=new O,p=new O;function g(b,R,P){l[b]=l[R]=l[P]=1,c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,P),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let N=1/(f.x*m.y-m.x*f.y);if(!isFinite(N))return;y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(N),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(N),a[b].add(y),a[R].add(y),a[P].add(y),o[b].add(p),o[R].add(p),o[P].add(p)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let b=0,R=M.length;b<R;++b){let P=M[b],{start:N,count:B}=P;for(let C=N,L=Math.min(e.count,N+B);C<L;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new O,_=new O,E=new O,S=new O;function x(b){E.fromBufferAttribute(i,b),S.copy(E);let R=a[b];if(v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),v.lengthSq()===0){if(Math.abs(S.x)<0.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(S,v).normalize()}_.crossVectors(S,R);let N=_.dot(o[b])<0?-1:1;r.setXYZW(b,v.x,v.y,v.z,N)}for(let b=0,R=n.count;b<R;++b)if(l[b])x(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),m=e.getX(u+1),y=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,f=0;for(let m=0,y=o.length;m<y;m++){if(a.isInterleavedBufferAttribute)d=o[m]*a.data.stride+a.offset;else d=o[m]*c;for(let p=0;p<c;p++)u[f++]=l[d++]}return new At(u,c,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Rt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Jl=new O,dg=new O,fg=new Je;class ni{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Jl.subVectors(n,t).cross(dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Jl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fg.getNormalMatrix(e),i=this.coplanarPoint(Jl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var pg=0;class Ti extends Si{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new $e().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new ni().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ae().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var yi=new O,Kl=new O,Ya=new O,Za=new O;class Kr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Kl.copy(e).add(t).multiplyScalar(0.5),Ya.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(Kl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ya),a=Za.dot(this.direction),o=-Za.dot(Ya),l=Za.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*o-a,u=r*a-o,f=s*c,h>=0)if(u>=-f)if(u<=f){let m=1/c;h*=m,u*=m,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-f)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Kl).addScaledVector(Ya,u);return d}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),i=yi.dot(yi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,f=t.x-r.x,m=t.y-r.y,y=t.z-r.z,p=n.x-r.x,g=n.y-r.y,M=n.z-r.z,v=Math.abs(o),_=Math.abs(l),E=Math.abs(c),S,x,b,R,P,N,B,C,L,V,q,k;if(v>=_&&v>=E)if(b=o,N=h,L=f,k=p,o>=0)S=l,x=c,R=u,P=d,B=m,C=y,V=g,q=M;else S=c,x=l,R=d,P=u,B=y,C=m,V=M,q=g;else if(_>=E)if(b=l,N=u,L=m,k=g,l>=0)S=c,x=o,R=d,P=h,B=y,C=f,V=M,q=p;else S=o,x=c,R=h,P=d,B=f,C=y,V=p,q=M;else if(b=c,N=d,L=y,k=M,c>=0)S=o,x=l,R=h,P=u,B=f,C=m,V=p,q=g;else S=l,x=o,R=u,P=h,B=m,C=f,V=g,q=p;if(b===0)return null;let K=S/b,G=x/b,Y=1/b,Ee=R-K*N,Me=P-G*N,ee=B-K*L,re=C-G*L,Ae=V-K*k,Ue=q-G*k,Oe=Ae*re-Ue*ee,ye=Ee*Ue-Me*Ae,ct=ee*Me-re*Ee;if(i){if(Oe<0||ye<0||ct<0)return null}else if((Oe<0||ye<0||ct<0)&&(Oe>0||ye>0||ct>0))return null;let Qe=Oe+ye+ct;if(Qe===0)return null;let We=Y*(Oe*N+ye*L+ct*k);if(Qe>0?We<0:We>0)return null;return this.at(We/Qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jr extends Ti{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var cd=new ht,ls=new Kr,Ja=new Xi,hd=new O,Ka=new O,ja=new O,Qa=new O,ud=new O,dd=new O,fd=new O,eo=new ae,to=new ae,no=new ae,jl=new Mt,io=new Mt,pd=new O,so=new O;class on extends pn{constructor(e=new Rt,t=new jr){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){io.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(jl.fromBufferAttribute(r[l],t),a)io.addScaledVector(jl,h);else io.addScaledVector(jl.sub(n),h)}n.add(io)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),ls.copy(e.ray).recast(e.near),Ja.containsPoint(ls.origin)===!1){if(ls.intersectSphere(Ja,hd)===null)return;if(ls.origin.distanceToSquared(hd)>(e.far-e.near)**2)return}if(cd.copy(s).invert(),ls.copy(e.ray).applyMatrix4(cd),n.boundingBox!==null){if(ls.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ls)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,m=u.length;f<m;f++){let y=u[f],p=r[y.materialIndex],g=Math.max(y.start,d.start),M=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let v=g,_=M;v<_;v+=3){let E=a.getX(v),S=a.getX(v+1),x=a.getX(v+2);if(i=ro(this,p,e,n,l,c,h,E,S,x),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let y=f,p=m;y<p;y+=3){let g=a.getX(y),M=a.getX(y+1),v=a.getX(y+2);if(i=ro(this,r,e,n,l,c,h,g,M,v),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,m=u.length;f<m;f++){let y=u[f],p=r[y.materialIndex],g=Math.max(y.start,d.start),M=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let v=g,_=M;v<_;v+=3){let E=v,S=v+1,x=v+2;if(i=ro(this,p,e,n,l,c,h,E,S,x),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let y=f,p=m;y<p;y+=3){let g=y,M=y+1,v=y+2;if(i=ro(this,r,e,n,l,c,h,g,M,v),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function mg(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;so.copy(o),so.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(so);if(c<n.near||c>n.far)return null;return{distance:c,point:so.clone(),object:e}}function ro(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ka),e.getVertexAttribute("position",l,ja),e.getVertexAttribute("position",c,Qa);let h=mg(e,t,n,i,Ka,ja,Qa,pd);if(h){let u=new O;if(vi.getBarycoord(pd,Ka,ja,Qa,u),s)e.getVertexAttribute("uv",o,eo),e.getVertexAttribute("uv",l,to),e.getVertexAttribute("uv",c,no),h.uv=new ae().addScaledVector(eo,u.x).addScaledVector(to,u.y).addScaledVector(no,u.z);if(r)e.getVertexAttribute("uv1",o,eo),e.getVertexAttribute("uv1",l,to),e.getVertexAttribute("uv1",c,no),h.uv1=new ae().addScaledVector(eo,u.x).addScaledVector(to,u.y).addScaledVector(no,u.z);if(a){if(e.getVertexAttribute("normal",o,ud),e.getVertexAttribute("normal",l,dd),e.getVertexAttribute("normal",c,fd),h.normal=new O().addScaledVector(ud,u.x).addScaledVector(dd,u.y).addScaledVector(fd,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};vi.getNormal(Ka,ja,Qa,d.normal),h.face=d,h.barycoord=u}return h}class Ei extends rn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ln extends At{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var js=new ht,md=new ht,ao=[],gd=new wi,gg=new ht,Lr=new on,Nr=new Xi;class ur extends on{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gg)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new wi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),gd.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Xi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Nr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,js),md.multiplyMatrices(n,js),Lr.matrixWorld=md,Lr.raycast(e,ao);for(let r=0,a=ao.length;r<a;r++){let o=ao[r];o.instanceId=s,o.object=this,t.push(o)}ao.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ei(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var cs=new Xi,xg=new ae(0.5,0.5),oo=new O;class us{constructor(e=new ni,t=new ni,n=new ni,i=new ni,s=new ni,r=new ni){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],y=s[10],p=s[11],g=s[12],M=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,p-f,_-g).normalize(),i[1].setComponents(l+r,d+c,p+f,_+g).normalize(),i[2].setComponents(l+a,d+h,p+m,_+M).normalize(),i[3].setComponents(l-a,d-h,p-m,_-M).normalize(),n)i[4].setComponents(o,u,y,v).normalize(),i[5].setComponents(l-o,d-u,p-y,_-v).normalize();else if(i[4].setComponents(l-o,d-u,p-y,_-v).normalize(),t===2000)i[5].setComponents(l+o,d+u,p+y,_+v).normalize();else if(t===2001)i[5].setComponents(o,u,y,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=xg.distanceTo(e.center);return cs.radius=0.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oo.x=i.normal.x>0?e.max.x:e.min.x,oo.y=i.normal.y>0?e.max.y:e.min.y,oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var xd=new ht;class Po{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(xd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new us;n[i].setFromProjectionMatrix(xd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new us;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Po().copy(this)}}class mh extends Ti{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var yd=new ht,ic=new Kr,lo=new Xi,co=new O;class Qr extends pn{constructor(e=new Rt,t=new mh){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=s,e.ray.intersectsSphere(lo)===!1)return;yd.copy(i).invert(),ic.copy(e.ray).applyMatrix4(yd);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let f=u,m=d;f<m;f++){let y=l.getX(f);co.fromBufferAttribute(h,y),vd(co,y,o,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let f=u,m=d;f<m;f++)co.fromBufferAttribute(h,f),vd(co,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vd(e,t,n,i,s,r,a){let o=ic.distanceSqToPoint(e);if(o<n){let l=new O;ic.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Lo extends rn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qi extends rn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class No extends qi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Do extends rn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $i extends Rt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2));function f(m,y,p,g,M,v,_,E,S,x,b){let R=v/S,P=_/x,N=v/2,B=_/2,C=E/2,L=S+1,V=x+1,q=0,k=0,K=new O;for(let G=0;G<V;G++){let Y=G*P-B;for(let Ee=0;Ee<L;Ee++){let Me=Ee*R-N;K[m]=Me*g,K[y]=Y*M,K[p]=C,l.push(K.x,K.y,K.z),K[m]=0,K[y]=0,K[p]=E>0?1:-1,c.push(K.x,K.y,K.z),h.push(Ee/S),h.push(1-G/x),q+=1}}for(let G=0;G<x;G++)for(let Y=0;Y<S;Y++){let Ee=u+Y+L*G,Me=u+Y+L*(G+1),ee=u+(Y+1)+L*(G+1),re=u+(Y+1)+L*G;o.push(Ee,Me,re),o.push(Me,ee,re),k+=6}a.addGroup(d,k,b),d+=k,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yi extends Rt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,m=[],y=n/2,p=0;if(g(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2));function g(){let v=new O,_=new O,E=0,S=(t-e)/n;for(let x=0;x<=s;x++){let b=[],R=x/s,P=R*(t-e)+e;for(let N=0;N<=i;N++){let B=N/i,C=B*o+a,L=Math.sin(C),V=Math.cos(C);_.x=P*L,_.y=-R*n+y,_.z=P*V,h.push(_.x,_.y,_.z),v.set(L,S,V).normalize(),u.push(v.x,v.y,v.z),d.push(B,1-R),b.push(f++)}m.push(b)}for(let x=0;x<i;x++)for(let b=0;b<s;b++){let R=m[b][x],P=m[b+1][x],N=m[b+1][x+1],B=m[b][x+1];if(e>0||b!==0)c.push(R,P,B),E+=3;if(t>0||b!==s-1)c.push(P,N,B),E+=3}l.addGroup(p,E,0),p+=E}function M(v){let _=f,E=new ae,S=new O,x=0,b=v===!0?e:t,R=v===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,y*R,0),u.push(0,R,0),d.push(0.5,0.5),f++;let P=f;for(let N=0;N<=i;N++){let C=N/i*o+a,L=Math.cos(C),V=Math.sin(C);S.x=b*V,S.y=y*R,S.z=b*L,h.push(S.x,S.y,S.z),u.push(0,R,0),E.x=L*0.5+0.5,E.y=V*0.5*R+0.5,d.push(E.x,E.y),f++}for(let N=0;N<i;N++){let B=_+N,C=P+N;if(v===!0)c.push(C,C+1,B);else c.push(C+1,C,B);x+=3}l.addGroup(p,x,v===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ea extends Yi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ea(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uo extends Rt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(g){let M=new O,v=new O,_=new O;for(let E=0;E<t.length;E+=3)d(t[E+0],M),d(t[E+1],v),d(t[E+2],_),o(M,v,_,g)}function o(g,M,v,_){let E=_+1,S=[];for(let x=0;x<=E;x++){S[x]=[];let b=g.clone().lerp(v,x/E),R=M.clone().lerp(v,x/E),P=E-x;for(let N=0;N<=P;N++)if(N===0&&x===E)S[x][N]=b;else S[x][N]=b.clone().lerp(R,N/P)}for(let x=0;x<E;x++)for(let b=0;b<2*(E-x)-1;b++){let R=Math.floor(b/2);if(b%2===0)u(S[x][R+1]),u(S[x+1][R]),u(S[x][R]);else u(S[x][R+1]),u(S[x+1][R+1]),u(S[x+1][R])}}function l(g){let M=new O;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(g),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function c(){let g=new O;for(let M=0;M<s.length;M+=3){g.x=s[M+0],g.y=s[M+1],g.z=s[M+2];let v=y(g)/2/Math.PI+0.5,_=p(g)/Math.PI+0.5;r.push(v,1-_)}f(),h()}function h(){for(let g=0;g<r.length;g+=6){let M=r[g+0],v=r[g+2],_=r[g+4],E=Math.max(M,v,_),S=Math.min(M,v,_);if(E>0.9&&S<0.1){if(M<0.2)r[g+0]+=1;if(v<0.2)r[g+2]+=1;if(_<0.2)r[g+4]+=1}}}function u(g){s.push(g.x,g.y,g.z)}function d(g,M){let v=g*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function f(){let g=new O,M=new O,v=new O,_=new O,E=new ae,S=new ae,x=new ae;for(let b=0,R=0;b<s.length;b+=9,R+=6){g.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),E.set(r[R+0],r[R+1]),S.set(r[R+2],r[R+3]),x.set(r[R+4],r[R+5]),_.copy(g).add(M).add(v).divideScalar(3);let P=y(_);m(E,R+0,g,P),m(S,R+2,M,P),m(x,R+4,v,P)}}function m(g,M,v,_){if(_<0&&g.x===1)r[M]=g.x-1;if(v.x===0&&v.z===0)r[M]=_/2/Math.PI+0.5}function y(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.vertices,e.indices,e.radius,e.detail)}}class ta extends Uo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ta(e.radius,e.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ae:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new ht;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(it(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,f))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class na extends Un{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gh extends na{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function xh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var _d=new O,bd=new O,Ql=new xh,ec=new xh,tc=new xh;class yh extends Un{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else bd.subVectors(i[0],i[1]).add(i[0]),l=bd;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else _d.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=_d;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(c),d);if(m<0.0001)m=1;if(f<0.0001)f=m;if(y<0.0001)y=m;Ql.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,f,m,y),ec.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,f,m,y),tc.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,f,m,y)}else if(this.curveType==="catmullrom")Ql.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),ec.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),tc.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Ql.calc(o),ec.calc(o),tc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Md(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function yg(e,t){let n=1-e;return n*n*t}function vg(e,t){return 2*(1-e)*e*t}function _g(e,t){return e*e*t}function Ur(e,t,n,i){return yg(e,t)+vg(e,n)+_g(e,i)}function bg(e,t){let n=1-e;return n*n*n*t}function Mg(e,t){let n=1-e;return 3*n*n*e*t}function Sg(e,t){return 3*(1-e)*e*e*t}function wg(e,t){return e*e*e*t}function Fr(e,t,n,i,s){return bg(e,t)+Mg(e,n)+Sg(e,i)+wg(e,s)}class Fo extends Un{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Fr(e,i.x,s.x,r.x,a.x),Fr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vh extends Un{constructor(e=new O,t=new O,n=new O,i=new O){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Fr(e,i.x,s.x,r.x,a.x),Fr(e,i.y,s.y,r.y,a.y),Fr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Oo extends Un{constructor(e=new ae,t=new ae){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _h extends Un{constructor(e=new O,t=new O){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ko extends Un{constructor(e=new ae,t=new ae,n=new ae){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ur(e,i.x,s.x,r.x),Ur(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bh extends Un{constructor(e=new O,t=new O,n=new O){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ur(e,i.x,s.x,r.x),Ur(e,i.y,s.y,r.y),Ur(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bo extends Un{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Md(a,o.x,l.x,c.x,h.x),Md(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var sc=Object.freeze({__proto__:null,ArcCurve:gh,CatmullRomCurve3:yh,CubicBezierCurve:Fo,CubicBezierCurve3:vh,EllipseCurve:na,LineCurve:Oo,LineCurve3:_h,QuadraticBezierCurve:ko,QuadraticBezierCurve3:bh,SplineCurve:Bo});class Mh extends Un{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new sc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class yo extends Mh{constructor(e){super();if(this.type="Path",this.currentPoint=new ae,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ko(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Fo(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new na(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ia extends yo{constructor(e){super(e);this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new yo().fromJSON(i))}return this}}function Tg(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Uf(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Ig(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let f=e[d],m=e[d+1];if(f<o)o=f;if(m<l)l=m;if(f>h)h=f;if(m>u)u=m}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return kr(r,a,n,o,l,c,0),a}function Uf(e,t,n,i,s){let r;if(s===Hg(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Sd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Sd(a/i|0,e[a],e[a+1],r);if(r&&sr(r,r.next))zr(r),r=r.next;return r}function ds(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(sr(n,n.next)||Et(n.prev,n,n.next)===0)){if(zr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function kr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Ug(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?Ag(e,i,s,r):Eg(e)){t.push(l.i,e.i,c.i),zr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)kr(ds(e),t,n,i,s,r,1);else if(a===1)e=Rg(ds(e),t),kr(e,t,n,i,s,r,2);else if(a===2)Cg(e,t,n,i,s,r);break}}}function Eg(e){let t=e.prev,n=e,i=e.next;if(Et(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;while(m!==t){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Dr(s,o,r,l,a,c,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ag(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),g=rc(f,m,t,n,i),M=rc(y,p,t,n,i),{prevZ:v,nextZ:_}=e;while(v&&v.z>=g&&_&&_.z<=M){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Dr(o,h,l,u,c,d,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,_.x>=f&&_.x<=y&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Dr(o,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(v&&v.z>=g){if(v.x>=f&&v.x<=y&&v.y>=m&&v.y<=p&&v!==s&&v!==a&&Dr(o,h,l,u,c,d,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(_&&_.z<=M){if(_.x>=f&&_.x<=y&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&Dr(o,h,l,u,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rg(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!sr(i,s)&&Of(i,n,n.next,s)&&Br(i,s)&&Br(s,i))t.push(i.i,n.i,s.i),zr(n),zr(n.next),n=e=s;n=n.next}while(n!==e);return ds(n)}function Cg(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&kg(a,o)){let l=kf(a,o);a=ds(a,a.next),l=ds(l,l.next),kr(a,t,n,i,s,r,0),kr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Ig(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Uf(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Og(c))}s.sort(Pg);for(let r=0;r<s.length;r++)n=Lg(s[r],n);return n}function Pg(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Lg(e,t){let n=Ng(e,t);if(!n)return t;let i=kf(n,e);return ds(i,i.next),ds(n,n.next)}function Ng(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(sr(e,n))return n;do{if(sr(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Ff(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(Br(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&Dg(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function Dg(e,t){return Et(e.prev,e,t.prev)<0&&Et(t.next,e,e.next)<0}function Ug(e,t,n,i){let s=e;do{if(s.z===0)s.z=rc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Fg(s)}function Fg(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function rc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Og(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Ff(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Dr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&Ff(e,t,n,i,s,r,a,o)}function kg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Bg(e,t)&&(Br(e,t)&&Br(t,e)&&zg(e,t)&&(Et(e.prev,e,t.prev)||Et(e,t.prev,t))||sr(e,t)&&Et(e.prev,e,e.next)>0&&Et(t.prev,t,t.next)>0)}function Et(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function sr(e,t){return e.x===t.x&&e.y===t.y}function Of(e,t,n,i){let s=uo(Et(e,t,n)),r=uo(Et(e,t,i)),a=uo(Et(n,i,e)),o=uo(Et(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&ho(e,n,t))return!0;if(r===0&&ho(e,i,t))return!0;if(a===0&&ho(n,e,i))return!0;if(o===0&&ho(n,t,i))return!0;return!1}function ho(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function uo(e){return e>0?1:e<0?-1:0}function Bg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Of(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Br(e,t){return Et(e.prev,e,e.next)<0?Et(e,t,e.next)>=0&&Et(e,e.prev,t)>=0:Et(e,t,e.prev)<0||Et(e,e.next,t)<0}function zg(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function kf(e,t){let n=ac(e.i,e.x,e.y),i=ac(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Sd(e,t,n,i){let s=ac(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function zr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ac(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hg(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Bf{static triangulate(e,t,n=2){return Tg(e,t,n)}}class hs{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return hs.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];wd(e),Td(n,e);let r=e.length;t.forEach(wd);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Td(n,t[o]);let a=Bf.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function wd(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Td(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class sa extends Rt{constructor(e=new ia([new ae(0.5,0.5),new ae(-0.5,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:0.2,f=t.bevelSize!==void 0?t.bevelSize:d-0.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,y=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Gg,M,v=!1,_,E,S,x;if(p){M=p.getSpacedPoints(c),v=!0,u=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;_=p.computeFrenetFrames(c,ne),E=new O,S=new O,x=new O}if(!u)y=0,d=0,f=0,m=0;let b=a.extractPoints(l),{shape:R,holes:P}=b;if(!hs.isClockWise(R))R=R.reverse();for(let ne=0,le=P.length;ne<le;ne++){let he=P[ne];if(hs.isClockWise(he))P[ne]=he.reverse()}function B(ne){let Te=ne[0];for(let Re=1;Re<=ne.length;Re++){let ze=Re%ne.length,Be=ne[ze],st=Be.x-Te.x,tt=Be.y-Te.y,ft=st*st+tt*tt,F=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Te.x),Math.abs(Te.y)),Ot=0.000000000000000000010000000000000001*F*F;if(ft<=Ot){ne.splice(ze,1),Re--;continue}Te=Be}}B(R),P.forEach(B);let C=P.length,L=R;for(let ne=0;ne<C;ne++){let le=P[ne];R=R.concat(le)}function V(ne,le,he){if(!le)Ve("ExtrudeGeometry: vec does not exist");return ne.clone().addScaledVector(le,he)}let q=R.length;function k(ne,le,he){let Te,Re,ze,Be=ne.x-le.x,st=ne.y-le.y,tt=he.x-ne.x,ft=he.y-ne.y,F=Be*Be+st*st,Ot=Be*ft-st*tt;if(Math.abs(Ot)>Number.EPSILON){let Ke=Math.sqrt(F),Lt=Math.sqrt(tt*tt+ft*ft),fe=le.x-st/Ke,mt=le.y+Be/Ke,Xe=he.x-ft/Lt,Ze=he.y+tt/Lt,kt=((Xe-fe)*ft-(Ze-mt)*tt)/(Be*ft-st*tt);Te=fe+Be*kt-ne.x,Re=mt+st*kt-ne.y;let A=Te*Te+Re*Re;if(A<=2)return new ae(Te,Re);else ze=Math.sqrt(A/2)}else{let Ke=!1;if(Be>Number.EPSILON){if(tt>Number.EPSILON)Ke=!0}else if(Be<-Number.EPSILON){if(tt<-Number.EPSILON)Ke=!0}else if(Math.sign(st)===Math.sign(ft))Ke=!0;if(Ke)Te=-st,Re=Be,ze=Math.sqrt(F);else Te=Be,Re=st,ze=Math.sqrt(F/2)}return new ae(Te/ze,Re/ze)}let K=[];for(let ne=0,le=L.length,he=le-1,Te=ne+1;ne<le;ne++,he++,Te++){if(he===le)he=0;if(Te===le)Te=0;K[ne]=k(L[ne],L[he],L[Te])}let G=[],Y,Ee=K.concat();for(let ne=0,le=C;ne<le;ne++){let he=P[ne];Y=[];for(let Te=0,Re=he.length,ze=Re-1,Be=Te+1;Te<Re;Te++,ze++,Be++){if(ze===Re)ze=0;if(Be===Re)Be=0;Y[Te]=k(he[Te],he[ze],he[Be])}G.push(Y),Ee=Ee.concat(Y)}let Me;if(y===0)Me=hs.triangulateShape(L,P);else{let ne=[],le=[];for(let he=0;he<y;he++){let Te=he/y,Re=d*Math.cos(Te*Math.PI/2),ze=f*Math.sin(Te*Math.PI/2)+m;for(let Be=0,st=L.length;Be<st;Be++){let tt=V(L[Be],K[Be],ze);if(ye(tt.x,tt.y,-Re),Te===0)ne.push(tt)}for(let Be=0,st=C;Be<st;Be++){let tt=P[Be];Y=G[Be];let ft=[];for(let F=0,Ot=tt.length;F<Ot;F++){let Ke=V(tt[F],Y[F],ze);if(ye(Ke.x,Ke.y,-Re),Te===0)ft.push(Ke)}if(Te===0)le.push(ft)}}Me=hs.triangulateShape(ne,le)}let ee=Me.length,re=f+m;for(let ne=0;ne<q;ne++){let le=u?V(R[ne],Ee[ne],re):R[ne];if(!v)ye(le.x,le.y,0);else S.copy(_.normals[0]).multiplyScalar(le.x),E.copy(_.binormals[0]).multiplyScalar(le.y),x.copy(M[0]).add(S).add(E),ye(x.x,x.y,x.z)}for(let ne=1;ne<=c;ne++)for(let le=0;le<q;le++){let he=u?V(R[le],Ee[le],re):R[le];if(!v)ye(he.x,he.y,h/c*ne);else S.copy(_.normals[ne]).multiplyScalar(he.x),E.copy(_.binormals[ne]).multiplyScalar(he.y),x.copy(M[ne]).add(S).add(E),ye(x.x,x.y,x.z)}for(let ne=y-1;ne>=0;ne--){let le=ne/y,he=d*Math.cos(le*Math.PI/2),Te=f*Math.sin(le*Math.PI/2)+m;for(let Re=0,ze=L.length;Re<ze;Re++){let Be=V(L[Re],K[Re],Te);ye(Be.x,Be.y,h+he)}for(let Re=0,ze=P.length;Re<ze;Re++){let Be=P[Re];Y=G[Re];for(let st=0,tt=Be.length;st<tt;st++){let ft=V(Be[st],Y[st],Te);if(!v)ye(ft.x,ft.y,h+he);else ye(ft.x,ft.y+M[c-1].y,M[c-1].x+he)}}}Ae(),Ue();function Ae(){let ne=i.length/3;if(u){let le=0,he=q*le;for(let Te=0;Te<ee;Te++){let Re=Me[Te];ct(Re[2]+he,Re[1]+he,Re[0]+he)}le=c+y*2,he=q*le;for(let Te=0;Te<ee;Te++){let Re=Me[Te];ct(Re[0]+he,Re[1]+he,Re[2]+he)}}else{for(let le=0;le<ee;le++){let he=Me[le];ct(he[2],he[1],he[0])}for(let le=0;le<ee;le++){let he=Me[le];ct(he[0]+q*c,he[1]+q*c,he[2]+q*c)}}n.addGroup(ne,i.length/3-ne,0)}function Ue(){let ne=i.length/3,le=0;Oe(L,le),le+=L.length;for(let he=0,Te=P.length;he<Te;he++){let Re=P[he];Oe(Re,le),le+=Re.length}n.addGroup(ne,i.length/3-ne,1)}function Oe(ne,le){let he=ne.length;while(--he>=0){let Te=he,Re=he-1;if(Re<0)Re=ne.length-1;for(let ze=0,Be=c+y*2;ze<Be;ze++){let st=q*ze,tt=q*(ze+1),ft=le+Te+st,F=le+Re+st,Ot=le+Re+tt,Ke=le+Te+tt;Qe(ft,F,Ot,Ke)}}}function ye(ne,le,he){o.push(ne),o.push(le),o.push(he)}function ct(ne,le,he){We(ne),We(le),We(he);let Te=i.length/3,Re=g.generateTopUV(n,i,Te-3,Te-2,Te-1);lt(Re[0]),lt(Re[1]),lt(Re[2])}function Qe(ne,le,he,Te){We(ne),We(le),We(Te),We(le),We(he),We(Te);let Re=i.length/3,ze=g.generateSideWallUV(n,i,Re-6,Re-3,Re-2,Re-1);lt(ze[0]),lt(ze[1]),lt(ze[3]),lt(ze[1]),lt(ze[2]),lt(ze[3])}function We(ne){i.push(o[ne*3+0]),i.push(o[ne*3+1]),i.push(o[ne*3+2])}function lt(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new sc[i.type]().fromJSON(i);return new sa(n,e.options)}}var Gg={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],y=t[r*3],p=t[r*3+1],g=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ae(a,1-l),new ae(c,1-u),new ae(d,1-m),new ae(y,1-g)];else return[new ae(o,1-l),new ae(h,1-u),new ae(f,1-m),new ae(p,1-g)]}};function Wg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class bs extends Rt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],f=[],m=[],y=[];for(let p=0;p<c;p++){let g=p*u-r;for(let M=0;M<l;M++){let v=M*h-s;f.push(v,-g,0),m.push(0,0,1),y.push(M/a),y.push(1-p/o)}}for(let p=0;p<o;p++)for(let g=0;g<a;g++){let M=g+l*p,v=g+l*(p+1),_=g+1+l*(p+1),E=g+1+l*p;d.push(M,v,E),d.push(v,_,E)}this.setIndex(d),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(m,3)),this.setAttribute("uv",new dt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.width,e.height,e.widthSegments,e.heightSegments)}}class ra extends Rt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,u=(t-e)/i,d=new O,f=new ae;for(let m=0;m<=i;m++){for(let y=0;y<=n;y++){let p=s+y/n*r;d.x=h*Math.cos(p),d.y=h*Math.sin(p),o.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,c.push(f.x,f.y)}h+=u}for(let m=0;m<i;m++){let y=m*(n+1);for(let p=0;p<n;p++){let g=p+y,M=g,v=g+n+1,_=g+n+2,E=g+1;a.push(M,v,E),a.push(v,_,E)}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ms extends Rt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],f=[],m=[],y=[];for(let p=0;p<=n;p++){let g=[],M=p/n,v=r+M*a,_=e*Math.cos(v),E=Math.sqrt(e*e-_*_),S=0;if(p===0&&r===0)S=0.5/t;else if(p===n&&o===Math.PI)S=-0.5/t;for(let x=0;x<=t;x++){let b=x/t,R=i+b*s;h.x=-E*Math.cos(R),h.y=_,h.z=E*Math.sin(R),f.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),y.push(b+S,1-M),g.push(l++)}c.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){let M=c[p][g+1],v=c[p][g],_=c[p+1][g],E=c[p+1][g+1];if(p!==0||r>0)d.push(M,v,E);if(p!==n-1||o<Math.PI)d.push(v,_,E)}this.setIndex(d),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(m,3)),this.setAttribute("uv",new dt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ss(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Ed(s))if(s.isRenderTargetTexture)qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function ln(e){let t={};for(let n=0;n<e.length;n++){let i=Ss(e[n]);for(let s in i)t[s]=i[s]}return t}function Ed(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Vg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ot.workingColorSpace}var zf={clone:Ss,merge:ln},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Ti{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class wh extends vn{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class aa extends Ti{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oa extends Ti{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ws extends Ti{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Th extends Ti{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Qs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function fo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ts{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Eh extends Ts{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),m=f*f,y=m*f,p=-u*y+2*u*m-u*f,g=(1+u)*y+(-1.5-2*u)*m+(-0.5+u)*f+1,M=(-1-d)*y+(1.5+d)*m+0.5*f,v=d*y-d*m;for(let _=0;_!==a;++_)s[_]=p*r[c+_]+g*r[l+_]+M*r[o+_]+v*r[h+_];return s}}class Ah extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Rh extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ch extends Ts{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),m=1-f;for(let y=0;y!==a;++y)s[y]=r[l+y]*m+r[o+y]*f;return s}let u=a*2,d=e-1;for(let f=0;f!==a;++f){let m=r[l+f],y=r[o+f],p=d*u+f*2,g=h[p],M=h[p+1],v=e*u+f*2,_=c[v],E=c[v+1],S=Yg(n,t,g,_,i);s[f]=Hf(S,m,M,E,y)}return s}}function Hf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function $g(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Yg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Hf(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=$g(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Fn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(fo(e.settings))n.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ch(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(fo(this.settings))Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(fo(this.settings))Rd(this.settings.inTangents,e),Rd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ve("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ve("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ve("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Ve("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Ym(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let m=t[h+f];if(m!==t[u+f]||m!==t[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,fo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Ad(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Rd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=2301;class Es extends Fn{constructor(e,t,n){super(e,t,n)}}Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=2300;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;class Ih extends Fn{constructor(e,t,n,i){super(e,t,n,i)}}Ih.prototype.ValueTypeName="color";class Ph extends Fn{constructor(e,t,n,i){super(e,t,n,i)}}Ph.prototype.ValueTypeName="number";class Lh extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)An.slerpFlat(s,0,r,l-a,r,l,o);return s}}class zo extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Lh(this.times,this.values,this.getValueSize(),e)}}zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends Fn{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=2300;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;class Nh extends Fn{constructor(e,t,n,i){super(e,t,n,i)}}Nh.prototype.ValueTypeName="vector";class Dh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Gf=new Dh;class Uh{constructor(e){if(this.manager=e!==void 0?e:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Uh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ho extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class la extends Ho{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var nc=new ht,Cd=new O,Id=new O;class Fh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var po=new O,mo=new An,ti=new O;class Go extends pn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(po,mo,ti),ti.x===1&&ti.y===1&&ti.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(po,mo,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(po,mo,ti),ti.x===1&&ti.y===1&&ti.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(po,mo,ti.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var zi=new O,Pd=new ae,Ld=new ae;class fn extends Go{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(Il*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Ld),t.subVectors(Ld,Pd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wo extends Go{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Wf extends Fh{constructor(){super(new Wo(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ca extends Ho{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Vo extends Rt{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var er=-90,tr=1;class ha extends pn{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fn(er,tr,e,t);i.layers=this.layers,this.add(i);let s=new fn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new fn(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new fn(er,tr,e,t);a.layers=this.layers,this.add(a);let o=new fn(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new fn(er,tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Oh extends fn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var kh="\\[\\]\\.:\\/",Zg=new RegExp("["+kh+"]","g"),Bh="[^"+kh+"]",Jg="[^"+kh.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",Bh),jg=/(WCOD+)?/.source.replace("WCOD",Jg),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),t0=new RegExp("^"+Kg+jg+Qg+e0+"$"),n0=["material","materials","bones","map"],go=["__proto__","constructor","prototype"];class Vf{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new gt(e,t,n);else return new gt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(n0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=gt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(n)||go.includes(t.objectIndex)||go.includes(i)||go.includes(s)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=Vf;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wb=new Float32Array(1);var Nd=new ht;class Xo{constructor(e,t,n=0,i=1/0){this.ray=new Kr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nd),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(Dd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)oc(e[i],this,n,t);return n.sort(Dd),n}}function Dd(e,t){return e.distance-t.distance}function oc(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)oc(r[a],t,n,!0)}}class Xf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var _i=i0();function i0(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;while((c&8388608)===0)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function s0(e){if(Math.abs(e)>65504)qe("DataUtils.toHalfFloat(): Value out of range.");e=it(e,-65504,65504),_i.floatView[0]=e;let t=_i.uint32View[0],n=t>>23&511;return _i.baseTable[n]+((t&8388607)>>_i.shiftTable[n])}function r0(e){let t=e>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[t]+(e&1023)]+_i.exponentTable[t],_i.floatView[0]}class Rs{static toHalfFloat(e){return s0(e)}static fromHalfFloat(e){return r0(e)}}function zh(e,t,n,i){let s=a0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function a0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)qe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function fp(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function o0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let y=d[f],p=d[m];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++f,d[f]=p}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let p=d[m];e.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q0=`#ifdef USE_ANISOTROPY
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
#endif`,ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,rx=`uniform sampler2D dfgLUT;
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
}`,ax=`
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ly=`uniform sampler2D t2D;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform float backgroundBlurriness;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,py=`#if DEPTH_PACKING == 3200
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
}`,my=`#define DISTANCE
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
}`,gy=`#define DISTANCE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ey=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Ly=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Uy=`uniform float size;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:y0,beginnormal_vertex:v0,bsdfs:_0,iridescence_fragment:b0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:I0,common:P0,defaultnormal_vertex:L0,displacementmap_pars_vertex:N0,displacementmap_vertex:D0,emissivemap_fragment:U0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:k0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:H0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:Q0,envmap_vertex:W0,fog_vertex:V0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:$0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:ex,lights_toon_pars_fragment:tx,lights_phong_fragment:nx,lights_phong_pars_fragment:ix,lights_physical_fragment:sx,lights_physical_pars_fragment:rx,lights_fragment_begin:ax,lights_fragment_maps:ox,lights_fragment_end:lx,lightprobes_pars_fragment:cx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:dx,logdepthbuf_vertex:fx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:vx,morphinstance_vertex:_x,morphcolor_vertex:bx,morphnormal_vertex:Mx,morphtarget_pars_vertex:Sx,morphtarget_vertex:wx,normal_fragment_begin:Tx,normal_fragment_maps:Ex,normal_pars_fragment:Ax,normal_pars_vertex:Rx,normal_vertex:Cx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Nx,iridescence_pars_fragment:Dx,opaque_fragment:Ux,packing:Fx,premultiplied_alpha_fragment:Ox,project_vertex:kx,dithering_fragment:Bx,dithering_pars_fragment:zx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:$x,skinning_pars_vertex:Yx,skinning_vertex:Zx,skinnormal_vertex:Jx,specularmap_fragment:Kx,specularmap_pars_fragment:jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:ey,transmission_fragment:ty,transmission_pars_fragment:ny,uv_pars_fragment:iy,uv_pars_vertex:sy,uv_vertex:ry,worldpos_vertex:ay,background_vert:oy,background_frag:ly,backgroundCube_vert:cy,backgroundCube_frag:hy,cube_vert:uy,cube_frag:dy,depth_vert:fy,depth_frag:py,distance_vert:my,distance_frag:gy,equirect_vert:xy,equirect_frag:yy,linedashed_vert:vy,linedashed_frag:_y,meshbasic_vert:by,meshbasic_frag:My,meshlambert_vert:Sy,meshlambert_frag:wy,meshmatcap_vert:Ty,meshmatcap_frag:Ey,meshnormal_vert:Ay,meshnormal_frag:Ry,meshphong_vert:Cy,meshphong_frag:Iy,meshphysical_vert:Py,meshphysical_frag:Ly,meshtoon_vert:Ny,meshtoon_frag:Dy,points_vert:Uy,points_frag:Fy,shadow_vert:Oy,shadow_frag:ky,sprite_vert:By,sprite_frag:zy};class Jo extends Dn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Lo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $i(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ps});s.uniforms.tEquirect.value=t;let r=new on(i,s),a=t.minFilter;if(t.minFilter===Wi)t.minFilter=Jt;return new ha(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Vh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ha(1,10,null),this._boxMesh=new on(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===gs||e.mapping===Gi){if(this._cubemapMaterial===null)this._cubemapMaterial=$f(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=qf(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=$f(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=qf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Yo(e,t,n){return new Jo(e,{minFilter:Wi,generateMipmaps:t,type:Nn,colorSpace:nh,depthBuffer:n})}function dr(e,t,n){return new vn({name:e,uniforms:t,vertexShader:et.cube_vert,fragmentShader:n,side:an,blending:ps,depthTest:!1,depthWrite:!1})}function qf(e){return dr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(e){return dr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hy=256,Yf=256,Gy=512;class pp{constructor(e){this._cubeMapGenerator=new Vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ro(6/s),16),Hy),a=Math.min(2*r,Yf),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Yo(r,!1,!1),n.texture.minFilter=Jt;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Wy();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-0.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===gs||e.mapping===Gi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ro(i),Yf),Gy);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Yo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Wy(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},oi={basic:{uniforms:ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ln([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ln([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new $e(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ln([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ln([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ln([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ln([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ln([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ln([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:ln([be.common,be.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:ln([be.lights,be.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:ln([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var qo={r:0,b:0,g:0},Vy=new ht,mp=new Je;mp.set(-1,0,0,0,1,0,0,0,1);function Xy(e,t,n,i,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;if((x===gs||x===Gi||x===Wr||x===Vr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1)S=p(E);else S=t.get(S)}return S}function p(E){let S=E.background,x=f.get(E);if(x===void 0)x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x);let b=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(m===null)m=new pp(e);if(x.renderTarget=m.fromTexture(S,b,x.renderTarget),x.texture!==S){if(x.texture!==null)x.texture.removeEventListener("dispose",x.onTextureDispose);S.addEventListener("dispose",x.onTextureDispose),x.texture=S}x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(E){let S=!1,x=y(E);if(x===null)v(a,o);else if(x&&x.isColor)v(x,1),S=!0;let b=e.xr.getEnvironmentBlendMode();if(b==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(b==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||S)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(E,S){let x=y(S);if(x&&x.isCubeTexture){if(c===void 0)c=new on(new $i(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ss(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(mp);if(c.material.toneMapped=ot.getTransfer(x.colorSpace)!==vt,h!==x||u!==x.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=x,u=x.version,d=e.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new on(new bs(2,2),new vn({name:"BackgroundMaterial",uniforms:Ss(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||u!==x.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=x,u=x.version,d=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function v(E,S){E.getRGB(qo,Sh(e)),n.buffers.color.setClear(qo.r,qo.g,qo.b,S,r)}function _(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,m!==null)m.dispose(),m=null}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,v(a,o)},render:g,addToRenderList:M,dispose:_}}function qy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,B,C,L,V){let q=!1,k=u(N,L,C,B);if(r!==k)r=k,c(r.object);if(q=f(N,L,C,V),q)m(N,L,C,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(q||a){if(a=!1,_(N,B,C,L),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function l(){return e.createVertexArray()}function c(N){return e.bindVertexArray(N)}function h(N){return e.deleteVertexArray(N)}function u(N,B,C,L){let V=L.wireframe===!0,q=i[B.id];if(q===void 0)q={},i[B.id]=q;let k=N.isInstancedMesh===!0?N.id:0,K=q[k];if(K===void 0)K={},q[k]=K;let G=K[C.id];if(G===void 0)G={},K[C.id]=G;let Y=G[V];if(Y===void 0)Y=d(l()),G[V]=Y;return Y}function d(N){let B=[],C=[],L=[];for(let V=0;V<n;V++)B[V]=0,C[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:C,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,B,C,L){let V=r.attributes,q=B.attributes,k=0,K=C.getAttributes();for(let G in K)if(K[G].location>=0){let Ee=V[G],Me=q[G];if(Me===void 0){if(G==="instanceMatrix"&&N.instanceMatrix)Me=N.instanceMatrix;if(G==="instanceColor"&&N.instanceColor)Me=N.instanceColor}if(Ee===void 0)return!0;if(Ee.attribute!==Me)return!0;if(Me&&Ee.data!==Me.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==L)return!0;return!1}function m(N,B,C,L){let V={},q=B.attributes,k=0,K=C.getAttributes();for(let G in K)if(K[G].location>=0){let Ee=q[G];if(Ee===void 0){if(G==="instanceMatrix"&&N.instanceMatrix)Ee=N.instanceMatrix;if(G==="instanceColor"&&N.instanceColor)Ee=N.instanceColor}let Me={};if(Me.attribute=Ee,Ee&&Ee.data)Me.data=Ee.data;V[G]=Me,k++}r.attributes=V,r.attributesNum=k,r.index=L}function y(){let N=r.newAttributes;for(let B=0,C=N.length;B<C;B++)N[B]=0}function p(N){g(N,0)}function g(N,B){let C=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;if(C[N]=1,L[N]===0)e.enableVertexAttribArray(N),L[N]=1;if(V[N]!==B)e.vertexAttribDivisor(N,B),V[N]=B}function M(){let N=r.newAttributes,B=r.enabledAttributes;for(let C=0,L=B.length;C<L;C++)if(B[C]!==N[C])e.disableVertexAttribArray(C),B[C]=0}function v(N,B,C,L,V,q,k){if(k===!0)e.vertexAttribIPointer(N,B,C,V,q);else e.vertexAttribPointer(N,B,C,L,V,q)}function _(N,B,C,L){y();let V=L.attributes,q=C.getAttributes(),k=B.defaultAttributeValues;for(let K in q){let G=q[K];if(G.location>=0){let Y=V[K];if(Y===void 0){if(K==="instanceMatrix"&&N.instanceMatrix)Y=N.instanceMatrix;if(K==="instanceColor"&&N.instanceColor)Y=N.instanceColor}if(Y!==void 0){let Ee=Y.normalized,Me=Y.itemSize,ee=t.get(Y);if(ee===void 0)continue;let{buffer:re,type:Ae,bytesPerElement:Ue}=ee,Oe=Ae===e.INT||Ae===e.UNSIGNED_INT||Y.gpuType===vc;if(Y.isInterleavedBufferAttribute){let ye=Y.data,ct=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Qe=Y.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let We=0;We<G.locationSize;We++)g(G.location+We,ye.meshPerAttribute);if(N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=ye.meshPerAttribute*ye.count}else for(let We=0;We<G.locationSize;We++)p(G.location+We);e.bindBuffer(e.ARRAY_BUFFER,re);for(let We=0;We<G.locationSize;We++)v(G.location+We,Me/G.locationSize,Ae,Ee,ct*Ue,(Qe+Me/G.locationSize*We)*Ue,Oe)}else{if(Y.isInstancedBufferAttribute){for(let ye=0;ye<G.locationSize;ye++)g(G.location+ye,Y.meshPerAttribute);if(N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let ye=0;ye<G.locationSize;ye++)p(G.location+ye);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ye=0;ye<G.locationSize;ye++)v(G.location+ye,Me/G.locationSize,Ae,Ee,Me*Ue,Me/G.locationSize*ye*Ue,Oe)}}else if(k!==void 0){let Ee=k[K];if(Ee!==void 0)switch(Ee.length){case 2:e.vertexAttrib2fv(G.location,Ee);break;case 3:e.vertexAttrib3fv(G.location,Ee);break;case 4:e.vertexAttrib4fv(G.location,Ee);break;default:e.vertexAttrib1fv(G.location,Ee)}}}}M()}function E(){R();for(let N in i){let B=i[N];for(let C in B){let L=B[C];for(let V in L){let q=L[V];for(let k in q)h(q[k].object),delete q[k];delete L[V]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let C in B){let L=B[C];for(let V in L){let q=L[V];for(let k in q)h(q[k].object),delete q[k];delete L[V]}}delete i[N.id]}function x(N){for(let B in i){let C=i[B];for(let L in C){let V=C[L];if(V[N.id]===void 0)continue;let q=V[N.id];for(let k in q)h(q[k].object),delete q[k];delete V[N.id]}}}function b(N){for(let B in i){let C=i[B],L=N.isInstancedMesh===!0?N.id:0,V=C[L];if(V===void 0)continue;for(let q in V){let k=V[q];for(let K in k)h(k[K].object),delete k[K];delete V[q]}if(delete C[L],Object.keys(C).length===0)delete i[B]}}function R(){if(P(),a=!0,r===s)return;r=s,c(r.object)}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function $y(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){if(x!==qn&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(x){let b=x===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(x!==Xn&&x!==ri&&!b&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}if(x==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Zy(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ni,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:m,clipIntersection:y,clipShadows:p}=u,g=e.get(u);if(!s||m===null||m.length===0||r&&!p)if(r)h(null);else c();else{let M=r?0:i,v=M*4,_=g.clippingState||null;l.value=_,_=h(m,d,v,f);for(let E=0;E!==v;++E)_[E]=n[E];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,M=d.matrixWorldInverse;if(o.getNormalMatrix(M),p===null||p.length<g)p=new Float32Array(g);for(let v=0,_=f;v!==y;++v,_+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Zf=256,Jy=3,Ky=20,gp=256,xp=16,jy=3,Qy=new O,ev=new $e;class Zo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Qy}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=o,m=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,m===null)e.background=o.getClearColor(ev);let y=new ha(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=f,e.background=m,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zf,Ro(e))}_fromTexture(e,t){if(e.mapping===gs||e.mapping===Gi)this._setSize(e.image.length===0?Zf:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yo(e,!1,!1),n=Math.log2(e)-Jy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Yo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=tv(),this._integrationMaterial=nv();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/xp);for(let r=0;r<=n;r++){let a=Zo.lodToRoughness(r,n);if(r>n-jy)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(gp*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=iv();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function tv(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function nv(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function iv(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ky}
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
	`)}function sv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Wr||f===Vr)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new Jo(m.height);return y.fromEquirectangularTexture(e,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Wr||f===Vr,y=f===gs||f===Gi;if(m||y){let p=n.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new Zo(e);return p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let M=d.image;if(m&&M&&M.height>0||y&&M&&l(M)){if(i===null)i=new Zo(e);return p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function o(d,f){if(f===Wr)d.mapping=gs;else if(f===Vr)d.mapping=Gi;return d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)if(d[y]!==void 0)f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);if(m!==void 0)t.delete(f),m.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=n.get(f);if(m!==void 0)n.delete(f),m.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function rv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ii("WebGLRenderer: "+i+" extension not supported.");return s}}}function av(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((m)=>delete s[m]);function o(m){l(m.target)}function l(m){if(m.index!==null)t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);if(y)t.remove(y),r.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function c(m,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(m){let y=m.attributes;for(let p in y)t.update(y[p],e.ARRAY_BUFFER)}function u(m){let y=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=y!==null?y.count:p.count-1,_=new(p.count>=65535?Io:Co)(Math.ceil(M/3)*6,1),E=_.array;if(y!==null){let x=y.array;g=y.version;for(let b=0,R=0;b<M;b+=3){let P=x[b+0],N=x[b+1],B=x[b+2];E[R++]=P,E[R++]=N,E[R++]=N,E[R++]=B,E[R++]=B,E[R++]=P}}else{g=p.version;for(let x=0,b=0;x<M;x+=3){let R=x+0,P=x+1,N=x+2;E[b++]=R,E[b++]=P,E[b++]=P,E[b++]=N,E[b++]=N,E[b++]=R}}_.version=g;let S=r.get(m);if(S)t.remove(S);r.set(m,_)}function d(m){let y=r.get(m);if(y){let p=m.index;if(p!==null){if(y.version<p.version)u(m)}}else u(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ov(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,u*a,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function cv(e,t,n){let i=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;if(f===!0)v=1;if(m===!0)v=2;if(y===!0)v=3;let _=o.attributes.position.count*v,E=1;if(_>t.maxTextureSize)E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let S=new Float32Array(_*E*4*u),x=new hr(S,_,E,u);x.type=ri,x.needsUpdate=!0;let b=v*4;for(let P=0;P<u;P++){let N=p[P],B=g[P],C=M[P],L=_*E*4*P;for(let V=0;V<N.count;V++){let q=V*b;if(f===!0)s.fromBufferAttribute(N,V),S[L+q+0]=s.x,S[L+q+1]=s.y,S[L+q+2]=s.z,S[L+q+3]=0;if(m===!0)s.fromBufferAttribute(B,V),S[L+q+4]=s.x,S[L+q+5]=s.y,S[L+q+6]=s.z,S[L+q+7]=0;if(y===!0)s.fromBufferAttribute(C,V),S[L+q+8]=s.x,S[L+q+9]=s.y,S[L+q+10]=s.z,S[L+q+11]=C.itemSize===4?s.w:1}}d={count:u,texture:x,size:new ae(_,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function hv(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var uv={[dc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[Gr]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function dv(e,t,n,i,s,r){let a=new Dn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Rt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new on(h,u),f=new Wo(-1,1,1,-1,0,1),m=null,y=null,p=!1,g,M=null,v=[],_=!1,E=performance.now();this.setSize=function(S,x){if(a.setSize(S,x),o!==null)o.setSize(S,x);if(l!==null)l.setSize(S,x);for(let b=0;b<v.length;b++){let R=v[b];if(R.setSize)R.setSize(S,x)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let{width:x,height:b}=a;if(v.length>0&&o===null)o=new Dn(x,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(x,b,{type:Nn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&v.some((P)=>P.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new qi(x,b),r===!0)c.format=Mi,c.type=xs}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let P=0;P<v.length;P++){let N=v[P];if(N.setSize)N.setSize(x,b);if(R&&N.needsDepthTexture===!0&&N.setDepthTexture)N.setDepthTexture(c)}},this.begin=function(S,x){if(p)return!1;if(S.toneMapping===si&&v.length===0)return!1;if(M=x,x!==null){let{width:b,height:R}=x;if(a.width!==b||a.height!==R)this.setSize(b,R)}if(_===!1)S.setRenderTarget(a);return g=S.toneMapping,S.toneMapping=si,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,p=!0;let x=performance.now(),b=(x-E)/1000;E=x;let R=a,P=o;for(let N=0;N<v.length;N++){let B=v[N];if(B.enabled===!1)continue;if(B.render(S,P,R,b),B.needsSwap!==!1)R=P,P=P===o?l:o}if(m!==S.outputColorSpace||y!==S.toneMapping){if(m=S.outputColorSpace,y=S.toneMapping,u.defines={},ot.getTransfer(m)===vt)u.defines.SRGB_TRANSFER="";let N=uv[y];if(N)u.defines[N]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(M),S.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var yp=new rn,vp=new qi(1,1),_p=new No(1),bp=new hr,Mp=new ph,Sp=new Lo,Jf=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),ep=new Float32Array(4);function fr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Jf[s];if(r===void 0)r=new Float32Array(s),Jf[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ko(e,t){let n=Kf[t];if(n===void 0)n=new Int32Array(t),Kf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function fv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function pv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),Wt(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),Wt(n,t)}}function gv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),Wt(n,t)}}function xv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;ep.set(i),e.uniformMatrix2fv(this.addr,!1,ep),Wt(n,i)}}function yv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;Qf.set(i),e.uniformMatrix3fv(this.addr,!1,Qf),Wt(n,i)}}function vv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;jf.set(i),e.uniformMatrix4fv(this.addr,!1,jf),Wt(n,i)}}function _v(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function bv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),Wt(n,t)}}function Mv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),Wt(n,t)}}function Sv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),Wt(n,t)}}function wv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Tv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),Wt(n,t)}}function Ev(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),Wt(n,t)}}function Av(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),Wt(n,t)}}function jo(e){if(e.version===0)e.compareFunction=ah,e.needsUpdate=!0;return e}function Rv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=jo(vp);else r=yp;n.setTexture2D(t||r,s)}function Cv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Mp,s)}function Iv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=jo(_p);else r=Sp;n.setTextureCube(t||r,s)}function Pv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||bp,s)}function Lv(e){switch(e){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return yv;case 35676:return vv;case 5124:case 35670:return _v;case 35667:case 35671:return bv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return wv;case 36294:return Tv;case 36295:return Ev;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Nv(e,t){e.uniform1fv(this.addr,t)}function Dv(e,t){let n=fr(t,this.size,2);e.uniform2fv(this.addr,n)}function Uv(e,t){let n=fr(t,this.size,3);e.uniform3fv(this.addr,n)}function Fv(e,t){let n=fr(t,this.size,4);e.uniform4fv(this.addr,n)}function Ov(e,t){let n=fr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function kv(e,t){let n=fr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bv(e,t){let n=fr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zv(e,t){e.uniform1iv(this.addr,t)}function Hv(e,t){e.uniform2iv(this.addr,t)}function Gv(e,t){e.uniform3iv(this.addr,t)}function Wv(e,t){e.uniform4iv(this.addr,t)}function Vv(e,t){e.uniform1uiv(this.addr,t)}function Xv(e,t){e.uniform2uiv(this.addr,t)}function qv(e,t){e.uniform3uiv(this.addr,t)}function $v(e,t){e.uniform4uiv(this.addr,t)}function Yv(e,t,n){let i=this.cache,s=t.length,r=Ko(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=jo(vp);else a=yp;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Zv(e,t,n){let i=this.cache,s=t.length,r=Ko(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Mp,r[a])}function Jv(e,t,n){let i=this.cache,s=t.length,r=Ko(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=jo(_p);else a=Sp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Kv(e,t,n){let i=this.cache,s=t.length,r=Ko(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||bp,r[a])}function jv(e){switch(e){case 5126:return Nv;case 35664:return Dv;case 35665:return Uv;case 35666:return Fv;case 35674:return Ov;case 35675:return kv;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Vv;case 36294:return Xv;case 36295:return qv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Kv}}class wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lv(t.type)}}class Tp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}}class Ep{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Hh=/(\w+)(\])?(\[|\.)?/g;function tp(e,t){e.seq.push(t),e.map[t.id]=t}function Qv(e,t,n){let i=e.name,s=i.length;Hh.lastIndex=0;while(!0){let r=Hh.exec(i),a=Hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){tp(n,c===void 0?new wp(o,e,t):new Tp(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new Ep(o),tp(n,u);n=u}}}class fa{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Qv(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function np(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var e_=37297,t_=0;function n_(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var ip=new Je;function i_(e){ot._getMatrix(ip,ot.workingColorSpace,e);let t=`mat3( ${ip.elements.map((n)=>n.toFixed(4))} )`;switch(ot.getTransfer(e)){case ih:return[t,"LinearTransferOETF"];case vt:return[t,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function sp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+n_(e.getShaderSource(t),o)}else return r}function s_(e,t){let n=i_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r_={[dc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[Gr]:"ACESFilmic",[gc]:"AgX",[xc]:"Neutral",[mc]:"Custom"};function a_(e,t){let n=r_[t];if(n===void 0)return qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var $o=new O;function o_(){ot.getLuminanceCoefficients($o);let e=$o.x.toFixed(4),t=$o.y.toFixed(4),n=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function l_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function c_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function h_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function da(e){return e!==""}function rp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ap(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(e){return e.replace(u_,d_)}function d_(e,t){let n=et[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wh(n)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(e){return e.replace(f_,p_)}function p_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var m_={[fs]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function g_(e){return m_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[Gi]:"ENVMAP_MODE_REFRACTION"};function y_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return x_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[ff]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function __(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return v_[e.combine]||"ENVMAP_BLENDING_NONE"}function b_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=g_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y_(n),u=__(n),d=l_(n),f=c_(r),m=s.createProgram(),y,p,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(da).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(da).join(`
`),p.length>0)p+=`
`}else y=[lp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[lp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==si?"#define TONE_MAPPING":"",n.toneMapping!==si?et.tonemapping_pars_fragment:"",n.toneMapping!==si?a_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,s_("linearToOutputTexel",n.outputColorSpace),o_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(da).join(`
`);if(a=Wh(a),a=rp(a,n),a=ap(a,n),o=Wh(o),o=rp(o,n),o=ap(o,n),a=op(a),o=op(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=g+y+a,v=g+p+o,_=np(s,s.VERTEX_SHADER,M),E=np(s,s.FRAGMENT_SHADER,v);if(s.attachShader(m,_),s.attachShader(m,E),n.index0AttributeName!==void 0)s.bindAttribLocation(m,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(m,0,"position");s.linkProgram(m);function S(P){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(_)||"",C=s.getShaderInfoLog(E)||"",L=N.trim(),V=B.trim(),q=C.trim(),k=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,m,_,E);else{let G=sp(s,_,"vertex"),Y=sp(s,E,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+G+`
`+Y)}else if(L!=="")qe("WebGLProgram: Program Info Log:",L);else if(V===""||q==="")K=!1;if(K)P.diagnostics={runnable:k,programLog:L,vertexShader:{log:V,prefix:y},fragmentShader:{log:q,prefix:p}}}s.deleteShader(_),s.deleteShader(E),x=new fa(s,m),b=h_(s,m)}let x;this.getUniforms=function(){if(x===void 0)S(this);return x};let b;this.getAttributes=function(){if(b===void 0)S(this);return b};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(m,e_);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var M_=0;class Ap{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Rp(e),t.set(e,n);return n}}class Rp{constructor(e){this.id=M_++,this.code=e,this.usedTimes=0}}function S_(e){return e===vs||e===Eo||e===Ao}function w_(e,t,n,i,s,r){let a=new Yr,o=new Ap,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){if(l.add(x),x===0)return"uv";return`uv${x}`}function m(x,b,R,P,N,B){let C=P.fog,L=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||V,q),K=d[x.type],G=i.precision;if(x.precision!==null){if(G=i.getMaxPrecision(x.precision),G!==x.precision)qe("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead.")}let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Ee=Y!==void 0?Y.length:0,Me=0;if(L.morphAttributes.position!==void 0)Me=1;if(L.morphAttributes.normal!==void 0)Me=2;if(L.morphAttributes.color!==void 0)Me=3;let ee,re,Ae,Ue;if(K){let _e=oi[K];ee=_e.vertexShader,re=_e.fragmentShader}else{ee=x.vertexShader,re=x.fragmentShader;let _e=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,_e,nt),Ae=_e.id,Ue=nt.id}let Oe=e.getRenderTarget(),ye=e.state.buffers.depth.getReversed(),ct=N.isInstancedMesh===!0,Qe=N.isBatchedMesh===!0,We=!!x.map,lt=!!x.matcap,ne=!!k,le=ne&&k.isPMREMTexture===!0,he=!!x.aoMap,Te=!!x.lightMap,Re=!!x.bumpMap&&x.wireframe===!1,ze=!!x.normalMap,Be=!!x.displacementMap,st=!!x.emissiveMap,tt=!!x.metalnessMap,ft=!!x.roughnessMap,F=x.anisotropy>0,Ot=x.clearcoat>0,Ke=x.diffuseRoughness>0,Lt=x.dispersion>0,fe=x.retroreflectivity>0,mt=x.iridescence>0,Xe=x.sheen>0,Ze=x.transmission>0,kt=F&&!!x.anisotropyMap,A=Ot&&!!x.clearcoatMap,w=Ot&&!!x.clearcoatNormalMap,z=Ot&&!!x.clearcoatRoughnessMap,se=Ke&&!!x.diffuseRoughnessMap,te=mt&&!!x.iridescenceMap,ce=mt&&!!x.iridescenceThicknessMap,pe=Xe&&!!x.sheenColorMap,Z=Xe&&!!x.sheenRoughnessMap,j=!!x.specularMap,de=!!x.specularColorMap,He=!!x.specularIntensityMap,I=Ze&&!!x.transmissionMap,J=Ze&&!!x.thicknessMap,ie=!!x.gradientMap,oe=!!x.alphaMap,ve=x.alphaTest>0,Se=!!x.alphaHash,Ce=!!x.extensions,ue=si;if(x.toneMapped){if(Oe===null||Oe.isXRRenderTarget===!0)ue=e.toneMapping}let je=le?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Fe={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:ee,fragmentShader:re,defines:x.defines,customVertexShaderID:Ae,customFragmentShaderID:Ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Qe,batchingColor:Qe&&N._colorsTexture!==null,instancing:ct,instancingColor:ct&&N.instanceColor!==null,instancingMorph:ct&&N.morphTexture!==null,outputColorSpace:Oe===null?e.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:We,matcap:lt,envMap:ne,envMapMode:ne&&k.mapping,envMapPMREM:le,envMapMaxLod:le?je.length-1:null,envMapSize:le?je[0].width:null,aoMap:he,lightMap:Te,bumpMap:Re,normalMap:ze,displacementMap:Be,emissiveMap:st,normalMapObjectSpace:ze&&x.normalMapType===wf,normalMapTangentSpace:ze&&x.normalMapType===th,packedNormalMap:ze&&x.normalMapType===th&&S_(x.normalMap.format),metalnessMap:tt,roughnessMap:ft,anisotropy:F,anisotropyMap:kt,clearcoat:Ot,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:Ke,diffuseRoughnessMap:se,dispersion:Lt,retroreflection:fe,iridescence:mt,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Xe,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:j,specularColorMap:de,specularIntensityMap:He,transmission:Ze,transmissionMap:I,thicknessMap:J,gradientMap:ie,opaque:x.transparent===!1&&x.blending===ms&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Se,combine:x.combine,mapUv:We&&f(x.map.channel),aoMapUv:he&&f(x.aoMap.channel),lightMapUv:Te&&f(x.lightMap.channel),bumpMapUv:Re&&f(x.bumpMap.channel),normalMapUv:ze&&f(x.normalMap.channel),displacementMapUv:Be&&f(x.displacementMap.channel),emissiveMapUv:st&&f(x.emissiveMap.channel),metalnessMapUv:tt&&f(x.metalnessMap.channel),roughnessMapUv:ft&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:He&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ze||F),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(We||oe),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ze===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter((_e)=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:ue,decodeVideoTexture:We&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ce&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&x.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function y(x){let b=[];if(x.shaderID)b.push(x.shaderID);else b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID);if(x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);if(x.isRawShaderMaterial===!1)p(b,x),g(b,x);return b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){if(a.disableAll(),b.instancing)a.enable(0);if(b.instancingColor)a.enable(1);if(b.instancingMorph)a.enable(2);if(b.matcap)a.enable(3);if(b.envMap)a.enable(4);if(b.normalMapObjectSpace)a.enable(5);if(b.normalMapTangentSpace)a.enable(6);if(b.clearcoat)a.enable(7);if(b.iridescence)a.enable(8);if(b.alphaTest)a.enable(9);if(b.vertexColors)a.enable(10);if(b.vertexAlphas)a.enable(11);if(b.vertexUv1s)a.enable(12);if(b.vertexUv2s)a.enable(13);if(b.vertexUv3s)a.enable(14);if(b.vertexTangents)a.enable(15);if(b.anisotropy)a.enable(16);if(b.alphaHash)a.enable(17);if(b.batching)a.enable(18);if(b.dispersion)a.enable(19);if(b.retroreflection)a.enable(24);if(b.diffuseRoughness)a.enable(25);if(b.batchingColor)a.enable(20);if(b.gradientMap)a.enable(21);if(b.packedNormalMap)a.enable(22);if(b.vertexNormals)a.enable(23);if(x.push(a.mask),a.disableAll(),b.fog)a.enable(0);if(b.useFog)a.enable(1);if(b.flatShading)a.enable(2);if(b.logarithmicDepthBuffer)a.enable(3);if(b.reversedDepthBuffer)a.enable(4);if(b.skinning)a.enable(5);if(b.morphTargets)a.enable(6);if(b.morphNormals)a.enable(7);if(b.morphColors)a.enable(8);if(b.premultipliedAlpha)a.enable(9);if(b.shadowMapEnabled)a.enable(10);if(b.doubleSided)a.enable(11);if(b.flipSided)a.enable(12);if(b.useDepthPacking)a.enable(13);if(b.dithering)a.enable(14);if(b.transmission)a.enable(15);if(b.sheen)a.enable(16);if(b.opaque)a.enable(17);if(b.pointsUvs)a.enable(18);if(b.decodeVideoTexture)a.enable(19);if(b.decodeVideoTextureEmissive)a.enable(20);if(b.alphaToCoverage)a.enable(21);if(b.numLightProbeGrids>0)a.enable(22);if(b.hasPositionAttribute)a.enable(23);x.push(a.mask)}function M(x){let b=d[x.type],R;if(b){let P=oi[b];R=zf.clone(P.uniforms)}else R=x.uniforms;return R}function v(x,b){let R=h.get(b);if(R!==void 0)++R.usedTimes;else R=new b_(e,b,x,s),c.push(R),h.set(b,R);return R}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:v,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:S}}function T_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function E_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function cp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function hp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,m,y,p,g){let M=e[t];if(M===void 0)M={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:g},e[t]=M;else M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=a(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=p,M.group=g;return t++,M}function l(d,f,m,y,p,g,M){if(M.reversedDepth===!0)p=-p;let v=o(d,f,m,y,p,g);if(m.transmission>0)i.push(v);else if(m.transparent===!0)s.push(v);else n.push(v)}function c(d,f,m,y,p,g){let M=o(d,f,m,y,p,g);if(m.transmission>0)i.unshift(M);else if(m.transparent===!0)s.unshift(M);else n.unshift(M)}function h(d,f){if(n.length>1)n.sort(d||E_);if(i.length>1)i.sort(f||cp);if(s.length>1)s.sort(f||cp)}function u(){for(let d=t,f=e.length;d<f;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function A_(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new hp,e.set(i,[a]);else if(s>=r.length)a=new hp,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function R_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new $e};break;case"SpotLight":n={position:new O,direction:new O,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function C_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var I_=0;function P_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function L_(e){let t=new R_,n=C_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ht,a=new ht;function o(c){let h=0,u=0,d=0,f=0,m=0,y=0,p=0,g=0,M=0,v=0,_=0,E=0,S=0,x=0,b=0,R=0;c.sort(P_);for(let N=0,B=c.length;N<B;N++){let C=c[N],{color:L,intensity:V,distance:q}=C,k=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===vs)k=C.shadow.map.texture;else k=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)h+=L.r*V,u+=L.g*V,d+=L.b*V;else if(C.isSunLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=k;let Ee=G.getViewportCount();for(let Me=0;Me<Ee;Me++)i.sunShadowMatrix[y+Me]=G.getMatrix(Me),i.sunShadowCascade[y+Me]=G._cascadeData[Me];y+=Ee,m++}i.sun[f]=K,f++}else if(C.isDirectionalLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=C.shadow.matrix,E++}i.directional[p]=K,p++}else if(C.isSpotLight){let K=t.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(L).multiplyScalar(V),K.distance=q,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,i.spot[M]=K;let G=C.shadow;if(C.map){if(i.spotLightMap[b]=C.map,b++,G.updateMatrices(C),C.castShadow)R++}if(i.spotLightMatrix[M]=G.matrix,C.castShadow){let Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[M]=Y,i.spotShadowMap[M]=k,x++}M++}else if(C.isRectAreaLight){let K=t.get(C);K.color.copy(L).multiplyScalar(V),K.halfWidth.set(C.width*0.5,0,0),K.halfHeight.set(0,C.height*0.5,0),i.rectArea[v]=K,v++}else if(C.isPointLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){let G=C.shadow,Y=n.get(C);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=K,g++}else if(C.isHemisphereLight){let K=t.get(C);K.skyColor.copy(C.color).multiplyScalar(V),K.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[_]=K,_++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2;else i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;if(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==v||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==b)i.sun.length=f,i.directional.length=p,i.spot.length=M,i.rectArea.length=v,i.point.length=g,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,P.sunLength=f,P.directionalLength=p,P.pointLength=g,P.spotLength=M,P.rectAreaLength=v,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=b,i.version=I_++}function l(c,h){let u=0,d=0,f=0,m=0,y=0,p=0,g=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let _=c[M];if(_.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(_.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*0.5,0,0),E.halfHeight.set(0,_.height*0.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function up(e){let t=new L_(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new up(e),t.set(s,[o]);else if(r>=a.length)o=new up(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`,F_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],O_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],dp=new ht,ua=new O,Gh=new O;function k_(e,t,n){let i=new us,s=new ae,r=new ae,a=new Mt,o=new ws,l=new Th,c={},h=n.maxTextureSize,u={[ar]:an,[an]:ar,[yn]:yn},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:D_,fragmentShader:U_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new At(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new on(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let g=this.type;this.render=function(S,x,b){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(S.length===0)return;if(this.type===kd)qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs;let R=e.getRenderTarget(),P=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),B=e.state;if(B.setBlending(ps),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let C=g!==this.type;if(C)x.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((V)=>V.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,V=S.length;L<V;L++){let q=S[L],k=q.shadow;if(k===void 0){qe("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();if(s.multiply(K),r.copy(k.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y}let G=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||C===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===rr){if(q.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Dn(s.x,s.y,{format:vs,type:Nn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new qi(s.x,s.y,ri),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=ys,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=En,k.map.depthTexture.magFilter=En}else{if(q.isPointLight)k.map=new Jo(s.x),k.map.depthTexture=new No(s.x,Vi);else k.map=new Dn(s.x,s.y),k.map.depthTexture=new qi(s.x,s.y,Vi);if(k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=ys,this.type===fs)k.map.depthTexture.compareFunction=G?rh:sh,k.map.depthTexture.minFilter=Jt,k.map.depthTexture.magFilter=Jt;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=En,k.map.depthTexture.magFilter=En}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(q.isPointLight!==!0)k.updateMatrices(q,b);let Ee=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let Me=0;Me<Y;Me++){let ee=k.getCamera(Me);if(q.isPointLight){let{camera:re,matrix:Ae}=k,Ue=q.distance||re.far;if(Ue!==re.far)re.far=Ue,re.updateProjectionMatrix();ua.setFromMatrixPosition(q.matrixWorld),re.position.copy(ua),Gh.copy(re.position),Gh.add(F_[Me]),re.up.copy(O_[Me]),re.lookAt(Gh),re.updateMatrixWorld(),Ae.makeTranslation(-ua.x,-ua.y,-ua.z),dp.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),k._frustum.setFromProjectionMatrix(dp,re.coordinateSystem,re.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,Me),e.clear();else{if(Me===0)e.setRenderTarget(k.map),e.clear();let re=k.getViewport(Me);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),B.viewport(a)}i=k.getFrustum(Me),_(x,b,ee,q,Ee,this.type)}if(k.isPointLightShadow!==!0&&this.type===rr)M(k,b);k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,e.setRenderTarget(R,P,N)};function M(S,x){let b=t.update(y);if(d.defines.VSM_SAMPLES!==S.blurSamples)d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(S.mapPass===null)S.mapPass=new Dn(s.x,s.y,{format:vs,type:Nn});else if(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)S.mapPass.setSize(S.map.width,S.map.height);d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(x,null,b,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(x,null,b,f,y,null)}function v(S,x,b,R){let P=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)P=N;else if(P=b.isPointLight===!0?l:o,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=P.uuid,C=x.uuid,L=c[B];if(L===void 0)L={},c[B]=L;let V=L[C];if(V===void 0)V=P.clone(),L[C]=V,x.addEventListener("dispose",E);P=V}if(P.visible=x.visible,P.wireframe=x.wireframe,R===rr)P.side=x.shadowSide!==null?x.shadowSide:x.side;else P.side=x.shadowSide!==null?x.shadowSide:u[x.side];if(P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?0.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=e.properties.get(P);B.light=b}return P}function _(S,x,b,R,P,N){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)){if((S.castShadow||S.receiveShadow&&N===rr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=t.update(S),V=S.material;if(Array.isArray(V)){let q=L.groups;for(let k=0,K=q.length;k<K;k++){let G=q[k],Y=V[G.materialIndex];if(Y&&Y.visible){let Ee=v(S,Y,R,N);S.onBeforeShadow(e,S,x,b,L,Ee,G),e.renderBufferDirect(b,null,L,Ee,S,G),S.onAfterShadow(e,S,x,b,L,Ee,G)}}}else if(V.visible){let q=v(S,V,R,N);S.onBeforeShadow(e,S,x,b,L,q,null),e.renderBufferDirect(b,null,L,q,S,null),S.onAfterShadow(e,S,x,b,L,q,null)}}}let C=S.children;for(let L=0,V=C.length;L<V;L++)_(C[L],x,b,R,P,N)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let R=c[b],P=S.target.uuid;if(P in R)R[P].dispose(),delete R[P]}}}function B_(e,t){function n(){let I=!1,J=new Mt,ie=null,oe=new Mt(0,0,0,0);return{setMask:function(ve){if(ie!==ve&&!I)e.colorMask(ve,ve,ve,ve),ie=ve},setLocked:function(ve){I=ve},setClear:function(ve,Se,Ce,ue,je){if(je===!0)ve*=ue,Se*=ue,Ce*=ue;if(J.set(ve,Se,Ce,ue),oe.equals(J)===!1)e.clearColor(ve,Se,Ce,ue),oe.copy(J)},reset:function(){I=!1,ie=null,oe.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,ie=null,oe=null,ve=null;return{setReversed:function(Se){if(J!==Se){let Ce=t.get("EXT_clip_control");if(Se)Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT);else Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);J=Se;let ue=ve;ve=null,this.setClear(ue)}},getReversed:function(){return J},setTest:function(Se){if(Se)ye(e.DEPTH_TEST);else ct(e.DEPTH_TEST)},setMask:function(Se){if(ie!==Se&&!I)e.depthMask(Se),ie=Se},setFunc:function(Se){if(J)Se=Nf[Se];if(oe!==Se){switch(Se){case af:e.depthFunc(e.NEVER);break;case of:e.depthFunc(e.ALWAYS);break;case lf:e.depthFunc(e.LESS);break;case uc:e.depthFunc(e.LEQUAL);break;case cf:e.depthFunc(e.EQUAL);break;case hf:e.depthFunc(e.GEQUAL);break;case uf:e.depthFunc(e.GREATER);break;case df:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=Se}},setLocked:function(Se){I=Se},setClear:function(Se){if(ve!==Se){if(ve=Se,J)Se=1-Se;e.clearDepth(Se)}},reset:function(){I=!1,ie=null,oe=null,ve=null,J=!1}}}function s(){let I=!1,J=null,ie=null,oe=null,ve=null,Se=null,Ce=null,ue=null,je=null;return{setTest:function(Fe){if(!I)if(Fe)ye(e.STENCIL_TEST);else ct(e.STENCIL_TEST)},setMask:function(Fe){if(J!==Fe&&!I)e.stencilMask(Fe),J=Fe},setFunc:function(Fe,_e,nt){if(ie!==Fe||oe!==_e||ve!==nt)e.stencilFunc(Fe,_e,nt),ie=Fe,oe=_e,ve=nt},setOp:function(Fe,_e,nt){if(Se!==Fe||Ce!==_e||ue!==nt)e.stencilOp(Fe,_e,nt),Se=Fe,Ce=_e,ue=nt},setLocked:function(Fe){I=Fe},setClear:function(Fe){if(je!==Fe)e.clearStencil(Fe),je=Fe},reset:function(){I=!1,J=null,ie=null,oe=null,ve=null,Se=null,Ce=null,ue=null,je=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,p=!1,g=null,M=null,v=null,_=null,E=null,S=null,x=null,b=new $e(0,0,0),R=0,P=!1,N=null,B=null,C=null,L=null,V=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,G=e.getParameter(e.VERSION);if(G.indexOf("WebGL")!==-1)K=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=K>=1;else if(G.indexOf("OpenGL ES")!==-1)K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=K>=2;let Y=null,Ee={},Me=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),re=new Mt().fromArray(Me),Ae=new Mt().fromArray(ee);function Ue(I,J,ie,oe){let ve=new Uint8Array(4),Se=e.createTexture();e.bindTexture(I,Se),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<ie;Ce++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(J,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(J+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return Se}let Oe={};Oe[e.TEXTURE_2D]=Ue(e.TEXTURE_2D,e.TEXTURE_2D,1),Oe[e.TEXTURE_CUBE_MAP]=Ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[e.TEXTURE_2D_ARRAY]=Ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Oe[e.TEXTURE_3D]=Ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(e.DEPTH_TEST),a.setFunc(uc),ze(!1),Be(lc),ye(e.CULL_FACE),Te(ps);function ye(I){if(h[I]!==!0)e.enable(I),h[I]=!0}function ct(I){if(h[I]!==!1)e.disable(I),h[I]=!1}function Qe(I,J){if(I===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===J&&d[e.READ_FRAMEBUFFER]===J)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,J),d[e.DRAW_FRAMEBUFFER]=J,d[e.READ_FRAMEBUFFER]=J,!0}if(d[I]===J)return!1;return e.bindFramebuffer(I,J),d[I]=J,!0}function We(I){if(I===e.FRAMEBUFFER)I=e.DRAW_FRAMEBUFFER;return d[I]||null}function lt(I,J){let ie=m,oe=!1;if(I){if(ie=f.get(J),ie===void 0)ie=[],f.set(J,ie);let ve=I.textures;if(ie.length!==ve.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let Se=0,Ce=ve.length;Se<Ce;Se++)ie[Se]=e.COLOR_ATTACHMENT0+Se;ie.length=ve.length,oe=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(ie)}function ne(I){if(y!==I)return e.useProgram(I),y=I,!0;return!1}let le={[or]:e.FUNC_ADD,[zd]:e.FUNC_SUBTRACT,[Hd]:e.FUNC_REVERSE_SUBTRACT};le[Gd]=e.MIN,le[Wd]=e.MAX;let he={[Vd]:e.ZERO,[Xd]:e.ONE,[qd]:e.SRC_COLOR,[Yd]:e.SRC_ALPHA,[ef]:e.SRC_ALPHA_SATURATE,[jd]:e.DST_COLOR,[Jd]:e.DST_ALPHA,[$d]:e.ONE_MINUS_SRC_COLOR,[Zd]:e.ONE_MINUS_SRC_ALPHA,[Qd]:e.ONE_MINUS_DST_COLOR,[Kd]:e.ONE_MINUS_DST_ALPHA,[tf]:e.CONSTANT_COLOR,[nf]:e.ONE_MINUS_CONSTANT_COLOR,[sf]:e.CONSTANT_ALPHA,[rf]:e.ONE_MINUS_CONSTANT_ALPHA};function Te(I,J,ie,oe,ve,Se,Ce,ue,je,Fe){if(I===ps){if(p===!0)ct(e.BLEND),p=!1;return}if(p===!1)ye(e.BLEND),p=!0;if(I!==Bd){if(I!==g||Fe!==P){if(M!==or||E!==or)e.blendEquation(e.FUNC_ADD),M=or,E=or;if(Fe)switch(I){case ms:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hr:e.blendFunc(e.ONE,e.ONE);break;case cc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case hc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",I);break}else switch(I){case ms:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case cc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",I);break}v=null,_=null,S=null,x=null,b.set(0,0,0),R=0,g=I,P=Fe}return}if(ve=ve||J,Se=Se||ie,Ce=Ce||oe,J!==M||ve!==E)e.blendEquationSeparate(le[J],le[ve]),M=J,E=ve;if(ie!==v||oe!==_||Se!==S||Ce!==x)e.blendFuncSeparate(he[ie],he[oe],he[Se],he[Ce]),v=ie,_=oe,S=Se,x=Ce;if(ue.equals(b)===!1||je!==R)e.blendColor(ue.r,ue.g,ue.b,je),b.copy(ue),R=je;g=I,P=!1}function Re(I,J){I.side===yn?ct(e.CULL_FACE):ye(e.CULL_FACE);let ie=I.side===an;if(J)ie=!ie;ze(ie),I.blending===ms&&I.transparent===!1?Te(ps):Te(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let oe=I.stencilWrite;if(o.setTest(oe),oe)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);tt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(e.SAMPLE_ALPHA_TO_COVERAGE):ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function ze(I){if(N!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);N=I}}function Be(I){if(I!==Fd){if(ye(e.CULL_FACE),I!==B)if(I===lc)e.cullFace(e.BACK);else if(I===Od)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ct(e.CULL_FACE);B=I}function st(I){if(I!==C){if(k)e.lineWidth(I);C=I}}function tt(I,J,ie){if(I){if(ye(e.POLYGON_OFFSET_FILL),L!==J||V!==ie){if(L=J,V=ie,a.getReversed())J=-J,ie=-ie;e.polygonOffset(J,ie)}}else ct(e.POLYGON_OFFSET_FILL)}function ft(I){if(I)ye(e.SCISSOR_TEST);else ct(e.SCISSOR_TEST)}function F(I){if(I===void 0)I=e.TEXTURE0+q-1;if(Y!==I)e.activeTexture(I),Y=I}function Ot(I,J,ie){if(ie===void 0)if(Y===null)ie=e.TEXTURE0+q-1;else ie=Y;let oe=Ee[ie];if(oe===void 0)oe={type:void 0,texture:void 0},Ee[ie]=oe;if(oe.type!==I||oe.texture!==J){if(Y!==ie)e.activeTexture(ie),Y=ie;e.bindTexture(I,J||Oe[I]),oe.type=I,oe.texture=J}}function Ke(){let I=Ee[Y];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function Lt(){try{e.compressedTexImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function mt(){try{e.texSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Xe(){try{e.texSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function Ze(){try{e.compressedTexSubImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function kt(){try{e.compressedTexSubImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function A(){try{e.texStorage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function w(){try{e.texStorage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function z(){try{e.texImage2D(...arguments)}catch(I){Ve("WebGLState:",I)}}function se(){try{e.texImage3D(...arguments)}catch(I){Ve("WebGLState:",I)}}function te(I){if(u[I]!==void 0)return u[I];else return e.getParameter(I)}function ce(I,J){if(u[I]!==J)e.pixelStorei(I,J),u[I]=J}function pe(I){if(re.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),re.copy(I)}function Z(I){if(Ae.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),Ae.copy(I)}function j(I,J){let ie=c.get(J);if(ie===void 0)ie=new WeakMap,c.set(J,ie);let oe=ie.get(I);if(oe===void 0)oe=e.getUniformBlockIndex(J,I.name),e.uniformBlockBinding(J,oe,oe),ie.set(I,oe)}function de(I,J,ie){let ve=c.get(J).get(I);if(l[ve]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,ve,ie),l[ve]=ie}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Ee={},d={},l={},f=new WeakMap,m=[],y=null,p=!1,g=null,M=null,v=null,_=null,E=null,S=null,x=null,b=new $e(0,0,0),R=0,P=!1,N=null,B=null,C=null,L=null,V=null,re.set(0,0,e.canvas.width,e.canvas.height),Ae.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:ct,bindFramebuffer:Qe,getBoundFramebuffer:We,drawBuffers:lt,useProgram:ne,setBlending:Te,setMaterial:Re,setFlipSided:ze,setCullFace:Be,setLineWidth:st,setPolygonOffset:tt,setScissorTest:ft,activeTexture:F,bindTexture:Ot,unbindTexture:Ke,compressedTexImage2D:Lt,compressedTexImage3D:fe,texImage2D:z,texImage3D:se,pixelStorei:ce,getParameter:te,updateUBOMapping:j,uniformBlockBinding:de,texStorage2D:A,texStorage3D:w,texSubImage2D:mt,texSubImage3D:Xe,compressedTexSubImage2D:Ze,compressedTexSubImage3D:kt,scissor:pe,viewport:Z,reset:He}}function z_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,y=new FinalizationRegistry((A)=>m.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,w){return p?new OffscreenCanvas(A,w):Or("canvas")}function M(A,w,z){let se=1,te=kt(A);if(te.width>z||te.height>z)se=z/Math.max(te.width,te.height);if(se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(se*te.width),pe=Math.floor(se*te.height);if(d===void 0)d=g(ce,pe);let Z=w?g(ce,pe):d;return Z.width=ce,Z.height=pe,Z.getContext("2d").drawImage(A,0,0,ce,pe),qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+pe+")."),Z}else{if("data"in A)qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return A}return A}function v(A){if(A.type===ri&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function _(A){e.generateMipmap(A)}function E(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(A,w,z,se,te,ce=!1){if(A!==null){if(e[A]!==void 0)return e[A];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;if(se){if(pe=t.get("EXT_texture_norm16"),!pe)qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=w;if(w===e.RED){if(z===e.FLOAT)Z=e.R32F;if(z===e.HALF_FLOAT)Z=e.R16F;if(z===e.UNSIGNED_BYTE)Z=e.R8;if(z===e.UNSIGNED_SHORT&&pe)Z=pe.R16_EXT;if(z===e.SHORT&&pe)Z=pe.R16_SNORM_EXT}if(w===e.RED_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.R8UI;if(z===e.UNSIGNED_SHORT)Z=e.R16UI;if(z===e.UNSIGNED_INT)Z=e.R32UI;if(z===e.BYTE)Z=e.R8I;if(z===e.SHORT)Z=e.R16I;if(z===e.INT)Z=e.R32I}if(w===e.RG){if(z===e.FLOAT)Z=e.RG32F;if(z===e.HALF_FLOAT)Z=e.RG16F;if(z===e.UNSIGNED_BYTE)Z=e.RG8;if(z===e.UNSIGNED_SHORT&&pe)Z=pe.RG16_EXT;if(z===e.SHORT&&pe)Z=pe.RG16_SNORM_EXT}if(w===e.RG_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RG8UI;if(z===e.UNSIGNED_SHORT)Z=e.RG16UI;if(z===e.UNSIGNED_INT)Z=e.RG32UI;if(z===e.BYTE)Z=e.RG8I;if(z===e.SHORT)Z=e.RG16I;if(z===e.INT)Z=e.RG32I}if(w===e.RGB_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(z===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(z===e.UNSIGNED_INT)Z=e.RGB32UI;if(z===e.BYTE)Z=e.RGB8I;if(z===e.SHORT)Z=e.RGB16I;if(z===e.INT)Z=e.RGB32I}if(w===e.RGBA_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(z===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(z===e.UNSIGNED_INT)Z=e.RGBA32UI;if(z===e.BYTE)Z=e.RGBA8I;if(z===e.SHORT)Z=e.RGBA16I;if(z===e.INT)Z=e.RGBA32I}if(w===e.RGB){if(z===e.UNSIGNED_SHORT&&pe)Z=pe.RGB16_EXT;if(z===e.SHORT&&pe)Z=pe.RGB16_SNORM_EXT;if(z===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(z===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(w===e.RGBA){let j=ce?ih:ot.getTransfer(te);if(z===e.FLOAT)Z=e.RGBA32F;if(z===e.HALF_FLOAT)Z=e.RGBA16F;if(z===e.UNSIGNED_BYTE)Z=j===vt?e.SRGB8_ALPHA8:e.RGBA8;if(z===e.UNSIGNED_SHORT&&pe)Z=pe.RGBA16_EXT;if(z===e.SHORT&&pe)Z=pe.RGBA16_SNORM_EXT;if(z===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(z===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function x(A,w){let z;if(A){if(w===null||w===Vi||w===xs)z=e.DEPTH24_STENCIL8;else if(w===ri)z=e.DEPTH32F_STENCIL8;else if(w===Xr)z=e.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(w===null||w===Vi||w===xs)z=e.DEPTH_COMPONENT24;else if(w===ri)z=e.DEPTH_COMPONENT32F;else if(w===Xr)z=e.DEPTH_COMPONENT16;return z}function b(A,w){if(v(A)===!0||A.isFramebufferTexture&&A.minFilter!==En&&A.minFilter!==Jt)return Math.log2(Math.max(w.width,w.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return w.mipmaps.length;else return 1}function R(A){let w=new WeakRef(A);i.get(A).__ref=w,m.add(w),y.register(A,w,w)}function P(A){let w=i.get(A).__ref;if(w===void 0)return;m.delete(w),y.unregister(w)}function N(A){C(A.target)}function B(A){L(A.target)}function C(A){if(A.removeEventListener("dispose",N),P(A),q(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)u.delete(A)}function L(A){A.removeEventListener("dispose",B),P(A),K(A)}function V(){for(let A of m){let w=A.deref();if(w===void 0)continue;if(w.isRenderTarget===!0)L(w);else C(w)}m.clear(),u.clear()}function q(A){let w=i.get(A);if(w.__webglInit===void 0)return;let z=A.source,se=f.get(z);if(se){let te=se[w.__cacheKey];if(te.usedTimes--,te.usedTimes===0)k(A);if(Object.keys(se).length===0)f.delete(z)}i.remove(A)}function k(A){let w=i.get(A);e.deleteTexture(w.__webglTexture);let z=A.source,se=f.get(z);delete se[w.__cacheKey],a.memory.textures--}function K(A){let w=i.get(A);if(w.__depthDisposeCallback)w.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A)C(z);if(A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ce=0;ce<w.__webglFramebuffer[te].length;ce++)e.deleteFramebuffer(w.__webglFramebuffer[te][ce]);else e.deleteFramebuffer(w.__webglFramebuffer[te]);if(w.__webglDepthbuffer)e.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)e.deleteFramebuffer(w.__webglFramebuffer[te]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer)e.deleteRenderbuffer(w.__webglDepthbuffer);if(w.__webglMultisampledFramebuffer)e.deleteFramebuffer(w.__webglMultisampledFramebuffer);if(w.__webglColorRenderbuffer){for(let te=0;te<w.__webglColorRenderbuffer.length;te++)if(w.__webglColorRenderbuffer[te])e.deleteRenderbuffer(w.__webglColorRenderbuffer[te])}if(w.__webglDepthRenderbuffer)e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let se=A.textures;for(let te=0,ce=se.length;te<ce;te++){let pe=i.get(se[te]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),a.memory.textures--;i.remove(se[te])}i.remove(A)}let G=0;function Y(){G=0}function Ee(){return G}function Me(A){G=A}function ee(){let A=G;if(A>=s.maxTextures)qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return G+=1,A}function re(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function Ae(A,w){let z=i.get(A);if(A.isVideoTexture)Xe(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let se=A.image;if(se===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(z,A,w);return}}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+w)}function Ue(A,w){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Te(z,A,w);return}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+w)}function Oe(A,w){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Te(z,A,w);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+w)}function ye(A,w){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Re(z,A,w);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+w)}let ct={[vo]:e.REPEAT,[_o]:e.CLAMP_TO_EDGE,[gf]:e.MIRRORED_REPEAT},Qe={[En]:e.NEAREST,[bo]:e.NEAREST_MIPMAP_NEAREST,[yc]:e.NEAREST_MIPMAP_LINEAR,[Jt]:e.LINEAR,[xf]:e.LINEAR_MIPMAP_NEAREST,[Wi]:e.LINEAR_MIPMAP_LINEAR},We={[Tf]:e.NEVER,[ah]:e.ALWAYS,[Ef]:e.LESS,[sh]:e.LEQUAL,[Af]:e.EQUAL,[rh]:e.GEQUAL,[Rf]:e.GREATER,[Cf]:e.NOTEQUAL};function lt(A,w){let{magFilter:z,minFilter:se}=w;if(w.type===ri&&w.format!==ys&&w.format!==Mi&&t.has("OES_texture_float_linear")===!1){if(z!==En||se!==En&&se!==bo)ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=En,se=se!==En&&se!==Jt&&w.mipmaps.length>0?bo:En}if(e.texParameteri(A,e.TEXTURE_WRAP_S,ct[w.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,ct[w.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,ct[w.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,Qe[z]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Qe[se]),w.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,We[w.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===En)return;if(w.minFilter!==yc&&w.minFilter!==Wi)return;if(w.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ne(A,w){let z=!1;if(A.__webglInit===void 0)A.__webglInit=!0,w.addEventListener("dispose",N),R(w);let se=w.source,te=f.get(se);if(te===void 0)te={},f.set(se,te);let ce=re(w);if(ce!==A.__cacheKey){if(te[ce]===void 0)te[ce]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0;te[ce].usedTimes++;let pe=te[A.__cacheKey];if(pe!==void 0){if(te[A.__cacheKey].usedTimes--,pe.usedTimes===0)k(w)}A.__cacheKey=ce,A.__webglTexture=te[ce].texture}return z}function le(A,w,z){return Math.floor(Math.floor(A/z)/w)}function he(A,w,z,se){let ce=A.updateRanges;if(ce.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,w.width,w.height,z,se,w.data);else{ce.sort((He,I)=>He.start-I.start);let pe=0;for(let He=1;He<ce.length;He++){let I=ce[pe],J=ce[He],ie=I.start+I.count,oe=le(J.start,w.width,4),ve=le(I.start,w.width,4);if(J.start<=ie+1&&oe===ve&&le(J.start+J.count-1,w.width,4)===oe)I.count=Math.max(I.count,J.start+J.count-I.start);else++pe,ce[pe]=J}ce.length=pe+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),j=n.getParameter(e.UNPACK_SKIP_PIXELS),de=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,w.width);for(let He=0,I=ce.length;He<I;He++){let J=ce[He],ie=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ve=ie%w.width,Se=Math.floor(ie/w.width),Ce=oe,ue=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,Se),n.texSubImage2D(e.TEXTURE_2D,0,ve,Se,Ce,1,z,se,w.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,j),n.pixelStorei(e.UNPACK_SKIP_ROWS,de)}}function Te(A,w,z){let se=e.TEXTURE_2D;if(w.isDataArrayTexture||w.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(w.isData3DTexture)se=e.TEXTURE_3D;let te=ne(A,w),ce=w.source;n.bindTexture(se,A.__webglTexture,e.TEXTURE0+z);let pe=i.get(ce);if(ce.version!==pe.__version||te===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=ot.getPrimaries(ot.workingColorSpace),je=w.colorSpace===_s?null:ot.getPrimaries(w.colorSpace),Fe=w.colorSpace===_s||ue===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment);let j=M(w.image,!1,s.maxTextureSize);j=Ze(w,j);let de=r.convert(w.format,w.colorSpace),He=r.convert(w.type),I=S(w.internalFormat,de,He,w.normalized,w.colorSpace,w.isVideoTexture);lt(se,w);let J,ie=w.mipmaps,oe=w.isVideoTexture!==!0,ve=pe.__version===void 0||te===!0,Se=ce.dataReady,Ce=b(w,j);if(w.isDepthTexture){if(I=x(w.format===Mi,w.type),ve)if(oe)n.texStorage2D(e.TEXTURE_2D,1,I,j.width,j.height);else n.texImage2D(e.TEXTURE_2D,0,I,j.width,j.height,0,de,He,null)}else if(w.isDataTexture)if(ie.length>0){if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Ce,I,ie[0].width,ie[0].height);for(let ue=0,je=ie.length;ue<je;ue++)if(J=ie[ue],oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,J.width,J.height,de,He,J.data)}else n.texImage2D(e.TEXTURE_2D,ue,I,J.width,J.height,0,de,He,J.data);w.generateMipmaps=!1}else if(oe){if(ve)n.texStorage2D(e.TEXTURE_2D,Ce,I,j.width,j.height);if(Se)he(w,j,de,He)}else n.texImage2D(e.TEXTURE_2D,0,I,j.width,j.height,0,de,He,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){if(oe&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,I,ie[0].width,ie[0].height,j.depth);for(let ue=0,je=ie.length;ue<je;ue++)if(J=ie[ue],w.format!==qn)if(de!==null)if(oe){if(Se)if(w.layerUpdates.size>0){let Fe=zh(J.width,J.height,w.format,w.type);for(let _e of w.layerUpdates){let nt=J.data.subarray(_e*Fe/J.data.BYTES_PER_ELEMENT,(_e+1)*Fe/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,_e,J.width,J.height,1,de,nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,j.depth,de,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ue,I,J.width,J.height,j.depth,0,J.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Se)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,j.depth,de,He,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ue,I,J.width,J.height,j.depth,0,de,He,J.data);if(w.layerUpdates.size>0)w.clearLayerUpdates()}else{if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,Ce,I,ie[0].width,ie[0].height);for(let ue=0,je=ie.length;ue<je;ue++)if(J=ie[ue],w.format!==qn)if(de!==null)if(oe){if(Se)n.compressedTexSubImage2D(e.TEXTURE_2D,ue,0,0,J.width,J.height,de,J.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ue,I,J.width,J.height,0,J.data);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,J.width,J.height,de,He,J.data)}else n.texImage2D(e.TEXTURE_2D,ue,I,J.width,J.height,0,de,He,J.data)}else if(w.isDataArrayTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ce,I,j.width,j.height,j.depth);if(Se)if(w.layerUpdates.size>0){let ue=zh(j.width,j.height,w.format,w.type);for(let je of w.layerUpdates){let Fe=j.data.subarray(je*ue/j.data.BYTES_PER_ELEMENT,(je+1)*ue/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,j.width,j.height,1,de,He,Fe)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,He,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,de,He,j.data);else if(w.isData3DTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_3D,Ce,I,j.width,j.height,j.depth);if(Se)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,He,j.data)}else n.texImage3D(e.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,de,He,j.data);else if(w.isFramebufferTexture){if(ve)if(oe)n.texStorage2D(e.TEXTURE_2D,Ce,I,j.width,j.height);else{let ue=j.width,je=j.height;for(let Fe=0;Fe<Ce;Fe++)n.texImage2D(e.TEXTURE_2D,Fe,I,ue,je,0,de,He,null),ue>>=1,je>>=1}}else if(w.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ue=e.canvas;if(ue.getAttribute("content")!=="drawable")ue.setAttribute("content","drawable");if(!j.hasAttribute("drawable"))j.setAttribute("drawable","");if(j.parentNode!==ue){ue.appendChild(j),u.add(w),ue.onpaint=(nt)=>{let Dt=nt.changedElements;for(let Cn of u)if(Dt.includes(Cn.image))Cn.needsUpdate=!0},ue.requestPaint();return}let je;try{je=ue.getElementImageDefaultSize(j)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ue.requestPaint();return}let Fe=Math.ceil(je.width),_e=Math.ceil(je.height);if(Fe===0||_e===0)return;if(ve||A.__width!==Fe||A.__height!==_e)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Fe,_e,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=Fe,A.__height=_e;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,j,{width:Fe,height:_e}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&ve){let ue=kt(ie[0]);n.texStorage2D(e.TEXTURE_2D,Ce,I,ue.width,ue.height)}for(let ue=0,je=ie.length;ue<je;ue++)if(J=ie[ue],oe){if(Se)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,de,He,J)}else n.texImage2D(e.TEXTURE_2D,ue,I,de,He,J);w.generateMipmaps=!1}else if(oe){if(ve){let ue=kt(j);n.texStorage2D(e.TEXTURE_2D,Ce,I,ue.width,ue.height)}if(Se)n.texSubImage2D(e.TEXTURE_2D,0,0,0,de,He,j)}else n.texImage2D(e.TEXTURE_2D,0,I,de,He,j);if(v(w)&&w.mipmapsAutoUpdate===!0)_(se);if(pe.__version=ce.version,w.onUpdate)w.onUpdate(w)}A.__version=w.version}function Re(A,w,z){if(w.image.length!==6)return;let se=ne(A,w),te=w.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+z);let ce=i.get(te);if(te.version!==ce.__version||se===!0){n.activeTexture(e.TEXTURE0+z);let pe=ot.getPrimaries(ot.workingColorSpace),Z=w.colorSpace===_s?null:ot.getPrimaries(w.colorSpace),j=w.colorSpace===_s||pe===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let de=w.isCompressedTexture||w.image[0].isCompressedTexture,He=w.image[0]&&w.image[0].isDataTexture,I=[];for(let _e=0;_e<6;_e++){if(!de&&!He)I[_e]=M(w.image[_e],!0,s.maxCubemapSize);else I[_e]=He?w.image[_e].image:w.image[_e];I[_e]=Ze(w,I[_e])}let J=I[0],ie=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),ve=S(w.internalFormat,ie,oe,w.normalized,w.colorSpace),Se=w.isVideoTexture!==!0,Ce=ce.__version===void 0||se===!0,ue=te.dataReady,je=b(w,J);lt(e.TEXTURE_CUBE_MAP,w);let Fe;if(w.isDepthTexture){if(ve=x(w.format===Mi,w.type),Ce)if(Se)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let _e=0;_e<6;_e++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,J.width,J.height,0,ie,oe,null)}else if(de){if(Se&&Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,je,ve,J.width,J.height);for(let _e=0;_e<6;_e++){Fe=I[_e].mipmaps;for(let nt=0;nt<Fe.length;nt++){let Dt=Fe[nt];if(w.format!==qn)if(ie!==null)if(Se){if(ue)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Dt.width,Dt.height,ie,Dt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,ve,Dt.width,Dt.height,0,Dt.data);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,Dt.width,Dt.height,ie,oe,Dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,ve,Dt.width,Dt.height,0,ie,oe,Dt.data)}}}else{if(Fe=w.mipmaps,Se&&Ce){if(Fe.length>0)je++;let _e=kt(I[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,je,ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(He){if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,I[_e].width,I[_e].height,ie,oe,I[_e].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,I[_e].width,I[_e].height,0,ie,oe,I[_e].data);for(let nt=0;nt<Fe.length;nt++){let Cn=Fe[nt].image[_e].image;if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,Cn.width,Cn.height,ie,oe,Cn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,ve,Cn.width,Cn.height,0,ie,oe,Cn.data)}}else{if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,oe,I[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,ie,oe,I[_e]);for(let nt=0;nt<Fe.length;nt++){let Dt=Fe[nt];if(Se){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,ie,oe,Dt.image[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,ve,ie,oe,Dt.image[_e])}}}if(v(w)&&w.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(ce.__version=te.version,w.onUpdate)w.onUpdate(w)}A.__version=w.version}function ze(A,w,z,se,te,ce){let pe=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),j=S(z.internalFormat,pe,Z,z.normalized,z.colorSpace),de=i.get(w),He=i.get(z);if(He.__renderTarget=w,!de.__hasExternalTextures){let I=Math.max(1,w.width>>ce),J=Math.max(1,w.height>>ce);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,ce,j,I,J,w.depth,0,pe,Z,null);else n.texImage2D(te,ce,j,I,J,0,pe,Z,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),mt(w))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,te,He.__webglTexture,0,fe(w));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,te,He.__webglTexture,ce);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Be(A,w,z){if(e.bindRenderbuffer(e.RENDERBUFFER,A),w.depthBuffer){let se=w.depthTexture,te=se&&se.isDepthTexture?se.type:null,ce=x(w.stencilBuffer,te),pe=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(mt(w))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(w),ce,w.width,w.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(w),ce,w.width,w.height);else e.renderbufferStorage(e.RENDERBUFFER,ce,w.width,w.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,A)}else{let se=w.textures;for(let te=0;te<se.length;te++){let ce=se[te],pe=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),j=S(ce.internalFormat,pe,Z,ce.normalized,ce.colorSpace);if(mt(w))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(w),j,w.width,w.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(w),j,w.width,w.height);else e.renderbufferStorage(e.RENDERBUFFER,j,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(A,w,z){let se=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(w.depthTexture);te.__renderTarget=w;let ce=se?w.depthTexture.image[0]:w.depthTexture.image;if(!te.__webglTexture||ce.width!==w.width||ce.height!==w.height)ce.width=w.width,ce.height=w.height,w.depthTexture.needsUpdate=!0;if(se)ye(w.depthTexture,0);else Ae(w.depthTexture,0);let pe=te.__webglTexture,Z=fe(w),j=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,de=w.depthTexture.format===Mi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(w.depthTexture.format===ys)if(mt(w))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,j,pe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,de,j,pe,0);else if(w.depthTexture.format===Mi)if(mt(w))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,j,pe,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,de,j,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(A){let w=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(w.__depthDisposeCallback)w.__depthDisposeCallback();if(se){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=se}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)st(w.__webglFramebuffer[se],A,se);else if(A.texture.mipmaps.length>0)st(w.__webglFramebuffer[0],A,0);else st(w.__webglFramebuffer,A,0);else if(z){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=e.createRenderbuffer(),Be(w.__webglDepthbuffer[se],A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ce)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer);if(w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),Be(w.__webglDepthbuffer,A,!1);else{let te=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ce),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ce)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(A,w,z){let se=i.get(A);if(w!==void 0)ze(se.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(z!==void 0)tt(A)}function F(A){let w=A.texture,z=i.get(A),se=i.get(w);A.addEventListener("dispose",B),R(A);let te=A.textures,ce=A.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(!pe){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=w.version,a.memory.textures++}if(ce){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let j=0;j<w.mipmaps.length;j++)z.__webglFramebuffer[Z][j]=e.createFramebuffer()}else z.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)z.__webglFramebuffer[Z]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(pe)for(let Z=0,j=te.length;Z<j;Z++){let de=i.get(te[Z]);if(de.__webglTexture===void 0)de.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&mt(A)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let j=te[Z];z.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let de=r.convert(j.format,j.colorSpace),He=r.convert(j.type),I=S(j.internalFormat,de,He,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),J=fe(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,I,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)z.__webglDepthRenderbuffer=e.createRenderbuffer(),Be(z.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ce){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),lt(e.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ze(z.__webglFramebuffer[Z][j],A,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else ze(z.__webglFramebuffer[Z],A,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(v(w))_(e.TEXTURE_CUBE_MAP);else if(w.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let Z=0,j=te.length;Z<j;Z++){let de=te[Z],He=i.get(de),I=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)I=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(I,He.__webglTexture),lt(I,de),ze(z.__webglFramebuffer,A,de,e.COLOR_ATTACHMENT0+Z,I,0),v(de))_(I)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Z=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,se.__webglTexture),lt(Z,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ze(z.__webglFramebuffer[j],A,w,e.COLOR_ATTACHMENT0,Z,j);else ze(z.__webglFramebuffer,A,w,e.COLOR_ATTACHMENT0,Z,0);if(v(w))_(Z);else if(w.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,w.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)tt(A)}function Ot(A){let w=A.textures;for(let z=0,se=w.length;z<se;z++){let te=w[z];if(v(te)&&te.mipmapsAutoUpdate===!0){let ce=E(A),pe=i.get(te).__webglTexture;n.bindTexture(ce,pe),_(ce),n.unbindTexture()}}}let Ke=[];function Lt(A){if(A.samples>0){if(mt(A)===!1){let{textures:w,width:z,height:se}=A,te=e.COLOR_BUFFER_BIT,ce=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(A),Z=w.length>1;if(Z)for(let de=0;de<w.length;de++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<w.length;de++){if(A.resolveDepthBuffer){if(A.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let He=i.get(w[de]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,z,se,0,0,z,se,te,e.NEAREST),l===!0){if(Ke.length=0,Ke.push(e.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)Ke.push(ce);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ke)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<w.length;de++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let He=i.get(w[de]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+de,e.TEXTURE_2D,He,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let w=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function fe(A){return Math.min(s.maxSamples,A.samples)}function mt(A){let w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(A){let w=a.render.frame;if(h.get(A)!==w)h.set(A,w),A.update()}function Ze(A,w){let{colorSpace:z,format:se,type:te}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return w;if(z!==nh&&z!==_s)if(ot.getTransfer(z)===vt){if(se!==qn||te!==Xn)qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ve("WebGLTextures: Unsupported texture color space:",z);return w}function kt(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=ee,this.resetTextureUnits=Y,this.getTextureUnits=Ee,this.setTextureUnits=Me,this.setTexture2D=Ae,this.setTexture2DArray=Ue,this.setTexture3D=Oe,this.setTextureCube=ye,this.rebindTextures=ft,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=mt,this.dispose=V}function H_(e,t){function n(i,s=_s){let r,a=ot.getTransfer(s);if(i===Xn)return e.UNSIGNED_BYTE;if(i===_c)return e.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===_f)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===bf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===yf)return e.BYTE;if(i===vf)return e.SHORT;if(i===Xr)return e.UNSIGNED_SHORT;if(i===vc)return e.INT;if(i===Vi)return e.UNSIGNED_INT;if(i===ri)return e.FLOAT;if(i===Nn)return e.HALF_FLOAT;if(i===Mf)return e.ALPHA;if(i===Sf)return e.RGB;if(i===qn)return e.RGBA;if(i===ys)return e.DEPTH_COMPONENT;if(i===Mi)return e.DEPTH_STENCIL;if(i===qr)return e.RED;if(i===Mc)return e.RED_INTEGER;if(i===vs)return e.RG;if(i===Sc)return e.RG_INTEGER;if(i===wc)return e.RGBA_INTEGER;if(i===Mo||i===So||i===wo||i===To)if(a===vt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tc||i===Ec||i===Ac||i===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cc||i===Ic||i===Pc||i===Lc||i===Nc||i===Eo||i===Dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cc||i===Ic)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Hc||i===Gc||i===Wc||i===Vc||i===Xc||i===qc||i===$c||i===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Jc||i===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zc)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===Qc||i===Ao||i===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===xs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`;class Cp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new on(new bs(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ip extends Si{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,f=null,m=typeof XRWebGLBinding<"u",y=new Cp,p={},g=t.getContextAttributes(),M=null,v=null,_=[],E=[],S=new ae,x=null,b=null,R=new fn;R.viewport=new Mt;let P=new fn;P.viewport=new Mt;let N=[R,P],B=new Oh,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let re=_[ee];if(re===void 0)re=new Zr,_[ee]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(ee){let re=_[ee];if(re===void 0)re=new Zr,_[ee]=re;return re.getGripSpace()},this.getHand=function(ee){let re=_[ee];if(re===void 0)re=new Zr,_[ee]=re;return re.getHandSpace()};function V(ee){let re=E.indexOf(ee.inputSource);if(re===-1)return;let Ae=_[re];if(Ae!==void 0)Ae.update(ee.inputSource,ee.frame,l||r),Ae.dispatchEvent({type:ee.type,data:ee.inputSource})}function q(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",k);for(let ee=0;ee<_.length;ee++){let re=E[ee];if(re===null)continue;E[ee]=null,_[ee].disconnect(re)}C=null,L=null,y.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(M),d=null,u=null,h=null,i=null,v=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(S.width,S.height,!1),b!==null){let ee=b.camera;ee.fov=b.fov,ee.zoom=b.zoom,ee.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){if(s=ee,n.isPresenting===!0)qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){if(a=ee,n.isPresenting===!0)qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&m)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",q),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0)await t.makeXRCompatible();if(x=e.getPixelRatio(),e.getSize(S),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Dn(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae=null,Ue=null,Oe=null;if(g.depth)Oe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=g.stencil?Mi:ys,Ue=g.stencil?xs:Vi;let ye={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(ye),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Dn(u.textureWidth,u.textureHeight,{format:qn,type:Xn,depthTexture:new qi(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(ee){for(let re=0;re<ee.removed.length;re++){let Ae=ee.removed[re],Ue=E.indexOf(Ae);if(Ue>=0)E[Ue]=null,_[Ue].disconnect(Ae)}for(let re=0;re<ee.added.length;re++){let Ae=ee.added[re],Ue=E.indexOf(Ae);if(Ue===-1){for(let ye=0;ye<_.length;ye++)if(ye>=E.length){E.push(Ae),Ue=ye;break}else if(E[ye]===null){E[ye]=Ae,Ue=ye;break}if(Ue===-1)break}let Oe=_[Ue];if(Oe)Oe.connect(Ae)}}function K(ee,re){if(re===null)ee.matrixWorld.copy(ee.matrix);else ee.matrixWorld.multiplyMatrices(re.matrixWorld,ee.matrix);ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let{near:re,far:Ae}=ee;if(y.texture!==null){if(y.depthNear>0)re=y.depthNear;if(y.depthFar>0)Ae=y.depthFar}if(B.near=P.near=R.near=re,B.far=P.far=R.far=Ae,C!==B.near||L!==B.far)i.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,L=B.far;B.layers.mask=ee.layers.mask|6,R.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let Ue=ee.parent,Oe=B.cameras;K(B,Ue);for(let ye=0;ye<Oe.length;ye++)K(Oe[ye],Ue);if(B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),b===null&&ee.isPerspectiveCamera)b={camera:ee,fov:ee.fov,zoom:ee.zoom};G(ee,B,Ue)};function G(ee,re,Ae){if(Ae===null)ee.matrix.copy(re.matrixWorld);else ee.matrix.copy(Ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(re.matrixWorld);if(ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(re.projectionMatrix),ee.projectionMatrixInverse.copy(re.projectionMatrixInverse),ee.isPerspectiveCamera)ee.fov=xo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(ee){if(o=ee,u!==null)u.fixedFoveation=ee;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ee},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(B)},this.getCameraTexture=function(ee){return p[ee]};let Y=null;function Ee(ee,re){if(c=re.getViewerPose(l||r),f=re,c!==null){let Ae=c.views;if(d!==null)e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v);let Ue=!1;if(Ae.length!==B.cameras.length)B.cameras.length=0,Ue=!0;for(let Qe=0;Qe<Ae.length;Qe++){let We=Ae[Qe],lt=null;if(d!==null)lt=d.getViewport(We);else{let le=h.getViewSubImage(u,We);if(lt=le.viewport,Qe===0)e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v)}let ne=N[Qe];if(ne===void 0)ne=new fn,ne.layers.enable(Qe),ne.viewport=new Mt,N[Qe]=ne;if(ne.matrix.fromArray(We.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(We.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(lt.x,lt.y,lt.width,lt.height),Qe===0)B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(Ue===!0)B.cameras.push(ne)}let Oe=i.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let Qe=h.getDepthInformation(Ae[0]);if(Qe&&Qe.isValid&&Qe.texture)y.init(Qe,i.renderState)}if(Oe&&Oe.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let Qe=0;Qe<Ae.length;Qe++){let We=Ae[Qe].camera;if(We){let lt=p[We];if(!lt)lt=new Do,p[We]=lt;let ne=h.getCameraImage(We);lt.sourceTexture=ne}}}}for(let Ae=0;Ae<_.length;Ae++){let Ue=E[Ae],Oe=_[Ae];if(Ue!==null&&Oe!==void 0)Oe.update(Ue,re,l||r)}if(Y)Y(ee,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});f=null}let Me=new fp;Me.setAnimationLoop(Ee),this.setAnimationLoop=function(ee){Y=ee},this.dispose=function(){}}}var V_=new ht,Pp=new Je;Pp.set(-1,0,0,0,1,0,0,0,1);function X_(e,t){function n(p,g){if(p.matrixAutoUpdate===!0)p.updateMatrix();g.value.copy(p.matrix)}function i(p,g){if(g.color.getRGB(p.fogColor.value,Sh(e)),g.isFog)p.fogNear.value=g.near,p.fogFar.value=g.far;else if(g.isFogExp2)p.fogDensity.value=g.density}function s(p,g,M,v,_){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(p,g);else if(g.isMeshLambertMaterial){if(r(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(p,g),u(p,g);else if(g.isMeshPhongMaterial){if(r(p,g),h(p,g),g.envMap)p.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(p,g),d(p,g),g.isMeshPhysicalMaterial)f(p,g,_)}else if(g.isMeshMatcapMaterial)r(p,g),m(p,g);else if(g.isMeshDepthMaterial)r(p,g);else if(g.isMeshDistanceMaterial)r(p,g),y(p,g);else if(g.isMeshNormalMaterial)r(p,g);else if(g.isLineBasicMaterial){if(a(p,g),g.isLineDashedMaterial)o(p,g)}else if(g.isPointsMaterial)l(p,g,M,v);else if(g.isSpriteMaterial)c(p,g);else if(g.isShadowMaterial)p.color.value.copy(g.color),p.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(p,g){if(p.opacity.value=g.opacity,g.color)p.diffuse.value.copy(g.color);if(g.emissive)p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.bumpMap){if(p.bumpMap.value=g.bumpMap,n(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===an)p.bumpScale.value*=-1}if(g.normalMap){if(p.normalMap.value=g.normalMap,n(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===an)p.normalScale.value.negate()}if(g.displacementMap)p.displacementMap.value=g.displacementMap,n(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias;if(g.emissiveMap)p.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,p.emissiveMapTransform);if(g.specularMap)p.specularMap.value=g.specularMap,n(g.specularMap,p.specularMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest;let M=t.get(g),{envMap:v,envMapRotation:_}=M;if(v){if(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Pp);p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio}if(g.lightMap)p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,p.lightMapTransform);if(g.aoMap)p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,p.aoMapTransform)}function a(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map)p.map.value=g.map,n(g.map,p.mapTransform)}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,v){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=v*0.5,g.map)p.map.value=g.map,n(g.map,p.uvTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function c(p,g){if(p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map)p.map.value=g.map,n(g.map,p.mapTransform);if(g.alphaMap)p.alphaMap.value=g.alphaMap,n(g.alphaMap,p.alphaMapTransform);if(g.alphaTest>0)p.alphaTest.value=g.alphaTest}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,0.0001)}function u(p,g){if(g.gradientMap)p.gradientMap.value=g.gradientMap}function d(p,g){if(p.metalness.value=g.metalness,g.metalnessMap)p.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=g.roughness,g.roughnessMap)p.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,p.roughnessMapTransform);if(g.envMap)p.envMapIntensity.value=g.envMapIntensity}function f(p,g,M){if(p.ior.value=g.ior,g.diffuseRoughness>0){if(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(g.sheen>0){if(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)p.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,p.sheenColorMapTransform);if(g.sheenRoughnessMap)p.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)p.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,p.clearcoatMapTransform);if(g.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(p.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an)p.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)p.dispersion.value=g.dispersion;if(g.retroreflectivity>0)p.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)p.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,p.iridescenceMapTransform);if(g.iridescenceThicknessMap)p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(g.transmission>0){if(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap)p.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=g.thickness,g.thicknessMap)p.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)p.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap)p.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,p.specularColorMapTransform);if(g.specularIntensityMap)p.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,p.specularIntensityMapTransform)}function m(p,g){if(g.matcap)p.matcap.value=g.matcap}function y(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function q_(e,t,n,i){let s={},r={};function a(M,v){let _=v.program;i.uniformBlockBinding(M,_,s[M.id])}function o(M,v){let _=s[M.id];if(_===void 0)m(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",p);let E=v.program;i.updateUBOMapping(M,E);let S=t.render.frame;if(r[M.id]!==S)c(M),r[M.id]=S}function l(M){let v=e.createBuffer(),{__size:_,usage:E}=M;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,_,E),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],{uniforms:_,__cache:E}=M;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let S=0,x=_.length;S<x;S++){let b=_[S];if(Array.isArray(b))for(let R=0,P=b.length;R<P;R++)h(b[R],S,R,E);else h(b,S,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,v,_,E){if(d(M,v,_,E)===!0){let{__offset:S,value:x}=M;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let P=x[R],N=y(P,!0);u(P,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,M.__data)}}function u(M,v,_){if(typeof M==="number"||typeof M==="boolean")v[_]=M;else if(M.isMatrix3)v[_]=M.elements[0],v[_+1]=M.elements[1],v[_+2]=M.elements[2],v[_+3]=0,v[_+4]=M.elements[3],v[_+5]=M.elements[4],v[_+6]=M.elements[5],v[_+7]=0,v[_+8]=M.elements[6],v[_+9]=M.elements[7],v[_+10]=M.elements[8],v[_+11]=0;else if(ArrayBuffer.isView(M))v.set(M.subarray(0,v.length-_),_);else M.toArray(v,_)}function d(M,v,_,E){let S=M.value,x=v+"_"+_;if(Array.isArray(S)){if(E[x]===void 0)E[x]=[];let b=E[x],R=!1;for(let P=0;P<S.length;P++)if(f(S[P],b,P)===!0)R=!0;return R}return f(S,E,x)}function f(M,v,_){if(v[_]===void 0){if(typeof M==="number"||typeof M==="boolean")v[_]=M;else if(ArrayBuffer.isView(M))v[_]=M.slice();else v[_]=M.clone();return!0}else{let E=v[_];if(typeof M==="number"||typeof M==="boolean"){if(E!==M)return v[_]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(M){let v=M.uniforms,_=0,E=16;for(let x=0,b=v.length;x<b;x++){let R=Array.isArray(v[x])?v[x]:[v[x]];for(let P=0,N=R.length;P<N;P++){let B=R[P],C=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(v[x])||Array.isArray(B.value),V=_;for(let k=0,K=C.length;k<K;k++){let G=C[k],Y=y(G,L),Ee=_%E,Me=Ee%Y.boundary,ee=Ee+Me;if(_+=Me,ee!==0&&E-ee<Y.storage)_+=E-ee;if(k===0)V=_;_+=Y.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((_-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let S=_%E;if(S>0)_+=E-S;return M.__size=_,M.__cache={},this}function y(M,v){let _={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")_.boundary=4,_.storage=4;else if(M.isVector2)_.boundary=8,_.storage=8;else if(M.isVector3||M.isColor)_.boundary=16,_.storage=12;else if(M.isVector4)_.boundary=16,_.storage=16;else if(M.isMatrix3)_.boundary=16,_.storage=48;else if(M.isMatrix4)_.boundary=16,_.storage=64;else if(M.isTexture)qe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))_.boundary=16,_.storage=M.byteLength;else qe("WebGLRenderer: Unsupported uniform value type.",M);if(v===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function p(M){let v=M.target;v.removeEventListener("dispose",p),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Y_(){if(ai===null)ai=new Ei($_,16,16,vs,Nn),ai.name="DFG_LUT",ai.minFilter=Jt,ai.magFilter=Jt,ai.wrapS=_o,ai.wrapT=_o,ai.generateMipmaps=!1,ai.needsUpdate=!0;return ai}class Xh{constructor(e={}){let{canvas:t=If(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=d,y=new Set([wc,Sc,Mc]),p=new Set([Xn,Vi,Xr,xs,_c,bc]),g=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,S=[],x=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,N=null,B=null,C=null,L=null;this._outputColorSpace=lr;let V=0,q=0,k=null,K=-1,G=null,Y=new Mt,Ee=new Mt,Me=null,ee=new $e(0),re=0,{width:Ae,height:Ue}=t,Oe=1,ye=null,ct=null,Qe=new Mt(0,0,Ae,Ue),We=new Mt(0,0,Ae,Ue),lt=!1,ne=new us,le=new Po,he=!1,Te=!1,Re=new ht,ze=new O,Be=new Mt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ft(){return k===null?Oe:1}let F=n;function Ot(T,U){return t.getContext(T,U)}let Ke,Lt,fe,mt,Xe,Ze,kt,A,w,z,se,te,ce,pe,Z,j,de,He,I,J,ie,oe,ve;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ud}`);if(t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),F===null){if(F=Ot("webgl2",T),F===null)if(Ot("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(T){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Ve("WebGLRenderer: "+T.message),T}function Se(){if(Ke=new rv(F),Ke.init(),ie=new H_(F,Ke),Lt=new Yy(F,Ke,e,ie),fe=new B_(F,Ke),Lt.reversedDepthBuffer&&u)fe.buffers.depth.setReversed(!0);B=F.createFramebuffer(),C=F.createFramebuffer(),L=F.createFramebuffer(),mt=new lv(F),Xe=new T_,Ze=new z_(F,Ke,fe,Xe,Lt,ie,mt),kt=new sv(R),A=new o0(F),oe=new qy(F,A),w=new av(F,A,mt,oe),z=new hv(F,w,A,oe,mt),He=new cv(F,Lt,Ze),Z=new Zy(Xe),se=new w_(R,kt,Ke,Lt,oe,Z),te=new X_(R,Xe),ce=new A_,pe=new N_(Ke),de=new Xy(R,kt,fe,z,f,o),j=new k_(R,z,Lt),ve=new q_(F,mt,Lt,fe),I=new $y(F,Ke,mt),J=new ov(F,Ke,mt),mt.programs=se.programs,R.capabilities=Lt,R.extensions=Ke,R.properties=Xe,R.renderLists=ce,R.shadowMap=j,R.state=fe,R.info=mt}if(m!==Xn)b=new dv(m,t.width,t.height,a,i,s);let Ce=new Ip(R,F);this.xr=Ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Ke.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=Ke.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return Oe},this.setPixelRatio=function(T){if(T===void 0||T===Oe)return;Oe=T,this.setSize(Ae,Ue,!1)},this.getSize=function(T){return T.set(Ae,Ue)},this.setSize=function(T,U,X=!0){if(Ce.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ae=T,Ue=U,t.width=Math.floor(T*Oe),t.height=Math.floor(U*Oe),X===!0)t.style.width=T+"px",t.style.height=U+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Ae*Oe,Ue*Oe).floor()},this.setDrawingBufferSize=function(T,U,X){if(Ae=T,Ue=U,Oe=X,t.width=Math.floor(T*X),t.height=Math.floor(U*X),b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,T,U)},this.setEffects=function(T){if(m===Xn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(Qe)},this.setViewport=function(T,U,X,H){if(T.isVector4)Qe.set(T.x,T.y,T.z,T.w);else Qe.set(T,U,X,H);fe.viewport(Y.copy(Qe).multiplyScalar(ft()).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,U,X,H){if(T.isVector4)We.set(T.x,T.y,T.z,T.w);else We.set(T,U,X,H);fe.scissor(Ee.copy(We).multiplyScalar(ft()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(T){fe.setScissorTest(lt=T)},this.setOpaqueSort=function(T){ye=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let H=0;if(T){let W=!1;if(k!==null){let me=k.texture.format;W=y.has(me)}if(W){let me=k.texture.type,Pe=p.has(me),ge=de.getClearColor(),we=de.getClearAlpha(),{r:Ge,g:Ye,b:at}=ge;if(Pe)g[0]=Ge,g[1]=Ye,g[2]=at,g[3]=we,F.clearBufferuiv(F.COLOR,0,g);else M[0]=Ge,M[1]=Ye,M[2]=at,M[3]=we,F.clearBufferiv(F.COLOR,0,M)}else H|=F.COLOR_BUFFER_BIT}if(U)H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),b!==null)b.dispose();de.dispose(),ce.dispose(),pe.dispose(),Ze.dispose(),Xe.dispose(),kt.dispose(),z.dispose(),w.dispose(),oe.dispose(),ve.dispose(),se.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Iu),Ce.removeEventListener("sessionend",Pu),Ki.stop()};function ue(T){T.preventDefault(),hh("WebGLRenderer: Context Lost."),P=!0}function je(){hh("WebGLRenderer: Context Restored."),P=!1;let T=mt.autoReset,U=j.enabled,X=j.autoUpdate,H=j.needsUpdate,W=j.type;Se(),mt.autoReset=T,j.enabled=U,j.autoUpdate=X,j.needsUpdate=H,j.type=W}function Fe(T){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function _e(T){let U=T.target;U.removeEventListener("dispose",_e),nt(U)}function nt(T){Dt(T),Xe.remove(T)}function Dt(T){let U=Xe.get(T).programs;if(U!==void 0){if(U.forEach(function(X){se.releaseProgram(X)}),T.isShaderMaterial||T.isNodeMaterial)se.releaseShaderCache(T)}}this.renderBufferDirect=function(T,U,X,H,W,me){if(U===null)U=st;let Pe=W.isMesh&&W.matrixWorld.determinantAffine()<0,ge=Om(T,U,X,H,W);fe.setMaterial(H,Pe);let we=X.index,Ge=1;if(H.wireframe===!0){if(we=w.getWireframeAttribute(X),we===void 0)return;Ge=2}let Ye=X.drawRange,at=X.attributes.position,Ne=Ye.start*Ge,rt=(Ye.start+Ye.count)*Ge;if(me!==null)Ne=Math.max(Ne,me.start*Ge),rt=Math.min(rt,(me.start+me.count)*Ge);if(we!==null)Ne=Math.max(Ne,0),rt=Math.min(rt,we.count);else if(at!==void 0&&at!==null)Ne=Math.max(Ne,0),rt=Math.min(rt,at.count);let It=rt-Ne;if(It<0||It===1/0)return;oe.setup(W,H,ge,X,we);let _t,yt=I;if(we!==null)_t=A.get(we),yt=J,yt.setIndex(_t);if(W.isMesh)if(H.wireframe===!0)fe.setLineWidth(H.wireframeLinewidth*ft()),yt.setMode(F.LINES);else yt.setMode(F.TRIANGLES);else if(W.isLine){let Qt=H.linewidth;if(Qt===void 0)Qt=1;if(fe.setLineWidth(Qt*ft()),W.isLineSegments)yt.setMode(F.LINES);else if(W.isLineLoop)yt.setMode(F.LINE_LOOP);else yt.setMode(F.LINE_STRIP)}else if(W.isPoints)yt.setMode(F.POINTS);else if(W.isSprite)yt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(!Ke.get("WEBGL_multi_draw")){let{_multiDrawStarts:Qt,_multiDrawCounts:Le,_multiDrawCount:cn}=W,pt=we?A.get(we).bytesPerElement:1,ji=Xe.get(H).currentProgram.getUniforms();for(let en=0;en<cn;en++)ji.setValue(F,"_gl_DrawID",en),yt.render(Qt[en]/pt,Le[en])}else yt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)yt.renderInstances(Ne,It,W.count);else if(X.isInstancedBufferGeometry){let Qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,Qt);yt.renderInstances(Ne,It,Le)}else yt.render(Ne,It)};function Cn(T,U,X,H){if(N!==null&&T.isNodeMaterial)N.setObject(H,T);if(he===!0)Z.setState(T,X,!1);if(T.transparent===!0&&T.side===yn&&T.forceSinglePass===!1)T.side=an,T.needsUpdate=!0,_r(T,U,H),T.side=ar,T.needsUpdate=!0,_r(T,U,H),T.side=yn;else _r(T,U,H)}this.compile=function(T,U,X=null){if(X===null)X=T;if(N!==null)N.renderStart(T,U,X);if(E=pe.get(X),E.init(U),x.push(E),X.traverseVisible(function(W){if(W.isLight&&W.layers.test(U.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}}),T!==X)T.traverseVisible(function(W){if(W.isLight&&W.layers.test(U.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}});if(E.setupLights(),N!==null)N.updateLights(E.state.lightsArray);if(Te=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Te),he===!0)Z.setGlobalState(this.clippingPlanes,U);if(N!==null)j.render(E.state.shadowsArray,X,U);let H=new Set;if(T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Pe=0;Pe<me.length;Pe++){let ge=me[Pe];Cn(ge,X,U,W),H.add(ge)}else Cn(me,X,U,W),H.add(me)}),E=x.pop(),N!==null)N.renderEnd();return H},this.compileAsync=function(T,U,X=null){let H=this.compile(T,U,X);return new Promise((W)=>{function me(){if(H.forEach(function(Pe){let we=Xe.get(Pe).currentProgram;if(we===void 0||we.isReady())H.delete(Pe)}),H.size===0){W(T);return}setTimeout(me,10)}if(Ke.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let vl=null;function Um(T){if(vl)vl(T)}function Iu(){Ki.stop()}function Pu(){Ki.start()}let Ki=new fp;if(Ki.setAnimationLoop(Um),typeof self<"u")Ki.setContext(self);this.setAnimationLoop=function(T){vl=T,Ce.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},Ce.addEventListener("sessionstart",Iu),Ce.addEventListener("sessionend",Pu),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(N!==null)N.renderStart(T,U);let X=Ce.enabled===!0&&Ce.isPresenting===!0,H=b!==null&&(k===null||X)&&b.begin(R,k);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(Ce.enabled===!0&&Ce.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Ce.cameraAutoUpdate===!0)Ce.updateCamera(U);U=Ce.getCamera()}if(T.isScene===!0)T.onBeforeRender(R,T,U,k);if(E=pe.get(T,x.length),E.init(U),E.state.textureUnits=Ze.getTextureUnits(),x.push(E),Re.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)le.setFromArrayCamera(U);else ne.setFromProjectionMatrix(Re,ch,U.reversedDepth);if(Te=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Te),_=ce.get(T,S.length),_.init(),S.push(_),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();if(Pe!==null)_l(Pe,U,-1/0,R.sortObjects)}if(_l(T,U,0,R.sortObjects),_.finish(),N!==null)N.updateLights(E.state.lightsArray);if(R.sortObjects===!0)_.sort(ye,ct);if(tt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,tt)de.addToRenderList(_,T);if(this.info.autoReset===!0)this.info.reset();if(he===!0)Z.beginShadows();let W=E.state.shadowsArray;if(j.render(W,T,U),he===!0)Z.endShadows();if((H&&b.hasRenderPass())===!1){let Pe=_.opaque,ge=_.transmissive;if(E.setupLights(),U.isArrayCamera){let we=U.cameras;if(ge.length>0)for(let Ge=0,Ye=we.length;Ge<Ye;Ge++){let at=we[Ge];Nu(Pe,ge,T,at)}if(tt)de.render(T);for(let Ge=0,Ye=we.length;Ge<Ye;Ge++){let at=we[Ge];Lu(_,T,at,at.viewport)}}else{if(ge.length>0)Nu(Pe,ge,T,U);if(tt)de.render(T);Lu(_,T,U)}}if(k!==null&&q===0)Ze.updateMultisampleRenderTarget(k),Ze.updateRenderTargetMipmap(k);if(H)b.end(R);if(T.isScene===!0)T.onAfterRender(R,T,U);if(oe.resetDefaultState(),K=-1,G=null,x.pop(),x.length>0){if(E=x[x.length-1],Ze.setTextureUnits(E.state.textureUnits),he===!0)Z.setGlobalState(R.clippingPlanes,E.state.camera)}else E=null;if(S.pop(),S.length>0)_=S[S.length-1];else _=null;if(N!==null)N.renderEnd()};function _l(T,U,X,H){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(U)}else if(T.isLight){if(E.pushLight(T),T.castShadow)E.pushShadow(T)}else if(T.isSprite){let Pe=U.isArrayCamera?le:ne;if(!T.frustumCulled||T.intersectsFrustum(Pe)){if(H)Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let ge=z.update(T),we=T.material;if(we.visible)_.push(T,ge,we,X,Be.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Pe=U.isArrayCamera?le:ne;if(!T.frustumCulled||T.intersectsFrustum(Pe)){let ge=z.update(T),we=T.material;if(H){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();Be.copy(T.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();Be.copy(ge.boundingSphere.center)}Be.applyMatrix4(T.matrixWorld).applyMatrix4(Re)}if(Array.isArray(we)){let Ge=ge.groups;for(let Ye=0,at=Ge.length;Ye<at;Ye++){let Ne=Ge[Ye],rt=we[Ne.materialIndex];if(rt&&rt.visible)_.push(T,ge,rt,X,Be.z,Ne,U)}}else if(we.visible)_.push(T,ge,we,X,Be.z,null,U)}}}let me=T.children;for(let Pe=0,ge=me.length;Pe<ge;Pe++)_l(me[Pe],U,X,H)}function Lu(T,U,X,H){let{opaque:W,transmissive:me,transparent:Pe}=T;if(E.setupLightsView(X),he===!0)Z.setGlobalState(R.clippingPlanes,X);if(H)fe.viewport(Y.copy(H));if(W.length>0)Pa(W,U,X);if(me.length>0)Pa(me,U,X);if(Pe.length>0)Pa(Pe,U,X);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Nu(T,U,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let Ne=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:Ne?Nn:Xn,minFilter:Wi,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let me=E.state.transmissionRenderTarget[H.id],Pe=H.viewport||Y;me.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),we=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();if(R.setRenderTarget(me),R.getClearColor(ee),re=R.getClearAlpha(),re<1)R.setClearColor(16777215,0.5);if(R.clear(),tt)de.render(X);let Ye=R.toneMapping;R.toneMapping=si;let at=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(E.setupLightsView(H),he===!0)Z.setGlobalState(R.clippingPlanes,H);if(Pa(T,X,H),Ze.updateMultisampleRenderTarget(me),Ze.updateRenderTargetMipmap(me),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,It=U.length;rt<It;rt++){let _t=U[rt],{object:yt,geometry:Qt,material:Le,group:cn}=_t;if(Le.side===yn&&yt.layers.test(H.layers)){let pt=Le.side;Le.side=an,Le.needsUpdate=!0,Du(yt,X,H,Qt,Le,cn),Le.side=pt,Le.needsUpdate=!0,Ne=!0}}if(Ne===!0)Ze.updateMultisampleRenderTarget(me),Ze.updateRenderTargetMipmap(me)}if(R.setRenderTarget(ge,we,Ge),R.setClearColor(ee,re),at!==void 0)H.viewport=at;R.toneMapping=Ye}function Pa(T,U,X){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,me=T.length;W<me;W++){let Pe=T[W],{object:ge,geometry:we,group:Ge}=Pe,Ye=Pe.material;if(Ye.allowOverride===!0&&H!==null)Ye=H;if(ge.layers.test(X.layers))Du(ge,U,X,we,Ye,Ge)}}function Du(T,U,X,H,W,me){if(N!==null&&W.isNodeMaterial)N.setObject(T,W);if(T.onBeforeRender(R,U,X,H,W,me),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,U,X,H,T,me),W.transparent===!0&&W.side===yn&&W.forceSinglePass===!1)W.side=an,W.needsUpdate=!0,R.renderBufferDirect(X,U,H,W,T,me),W.side=ar,W.needsUpdate=!0,R.renderBufferDirect(X,U,H,W,T,me),W.side=yn;else R.renderBufferDirect(X,U,H,W,T,me);T.onAfterRender(R,U,X,H,W,me)}function Uu(T){let U=0;for(let X of T)if(X.texture!==null)U++;return U}function _r(T,U,X){if(U.isScene!==!0)U=st;let H=Xe.get(T),W=E.state.lights,me=E.state.shadowsArray,Pe=W.state.version,ge=se.getParameters(T,W.state,me,U,X,E.state.lightProbeGridArray),we=se.getProgramCacheKey(ge),Ge=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(H.envMap=kt.get(T.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ge===void 0)T.addEventListener("dispose",_e),Ge=new Map,H.programs=Ge,H.programVariants=new Map;let at=Ge.get(we);if(at!==void 0){if(H.currentProgram===at&&H.lightsStateVersion===Pe)return Ou(T,ge),at}else{if(ge.uniforms=se.getUniforms(T),N!==null&&T.isNodeMaterial)N.build(T,X,ge);T.onBeforeCompile(ge,R),at=se.acquireProgram(ge,we),Ge.set(we,at),H.uniforms=ge.uniforms}let Ne=H.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Ne.clippingPlanes=Z.uniform;if(Ou(T,ge),H.needsLights=Bm(T),H.lightsStateVersion=Pe,H.needsLights)Ne.ambientLightColor.value=W.state.ambient,Ne.sunLights.value=W.state.sun,Ne.sunLightShadows.value=W.state.sunShadow,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.sunShadowMatrix.value=W.state.sunShadowMatrix,Ne.sunShadowCascade.value=W.state.sunShadowCascade,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix;return H.numLightProbeGrids=Uu(E.state.lightProbeGridArray),H.currentProgram=at,H.uniformsList=null,at}function Fm(T,U,X,H,W){let me=Xe.get(T),Pe=me.currentProgram.id+","+H+","+W,ge=me.programVariants.get(Pe);if(ge===void 0)ge=_r(T,U,X),me.programVariants.set(Pe,ge);else me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=W;return ge}function Fu(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=fa.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Ou(T,U){let X=Xe.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Om(T,U,X,H,W){if(U.isScene!==!0)U=st;Ze.resetTextureUnits();let me=U.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,ge=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ot.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ge=kt.get(H.envMap||Pe,we),Ye=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ne=!!X.morphAttributes.position,rt=!!X.morphAttributes.normal,It=!!X.morphAttributes.color,_t=si;if(H.toneMapped){if(k===null||k.isXRRenderTarget===!0)_t=R.toneMapping}let yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qt=yt!==void 0?yt.length:0,Le=Xe.get(H),cn=E.state.lights;if(he===!0){if(Te===!0||T!==G){let bt=T===G&&H.id===K;Z.setState(H,T,bt)}}let pt=!1,ji=!1;if(H.version===Le.__version){if(Le.needsLights&&Le.lightsStateVersion!==cn.state.version)pt=!0;else if(W.isBatchedMesh&&Le.batching===!1)pt=!0;else if(!W.isBatchedMesh&&Le.batching===!0)pt=!0;else if(W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null)pt=!0;else if(W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null)pt=!0;else if(W.isInstancedMesh&&Le.instancing===!1)pt=!0;else if(!W.isInstancedMesh&&Le.instancing===!0)pt=!0;else if(W.isSkinnedMesh&&Le.skinning===!1)pt=!0;else if(!W.isSkinnedMesh&&Le.skinning===!0)pt=!0;else if(W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null)pt=!0;else if(W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null)pt=!0;else if(W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null)pt=!0;else if(W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null)pt=!0;else if(Le.envMap!==Ge)pt=!0;else if(H.fog===!0&&Le.fog!==me)pt=!0;else if(Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Z.numPlanes||Le.numIntersection!==Z.numIntersection))pt=!0;else if(Le.vertexAlphas!==Ye)pt=!0;else if(Le.vertexTangents!==at)pt=!0;else if(Le.morphTargets!==Ne)pt=!0;else if(Le.morphNormals!==rt)pt=!0;else if(Le.morphColors!==It)pt=!0;else if(Le.morphTargetsCount!==Qt)pt=!0;else if(Le.numLightProbeGrids!==Uu(E.state.lightProbeGridArray))pt=!0;else if(Le.outputColorSpace!==ge||Le.toneMapping!==_t)ji=!0}else pt=!0,Le.__version=H.version;let en=Le.currentProgram;if(pt===!0||ji===!0){if(en=ji===!0?Fm(H,U,W,ge,_t):_r(H,U,W),N&&H.isNodeMaterial)N.onUpdateProgram(H,en,Le)}let La=!1,Pi=!1,Qi=!1,ut=en.getUniforms(),Xt=Le.uniforms;if(fe.useProgram(en.program))La=!0,Pi=!0,Qi=!0;if(H.id!==K)K=H.id,Pi=!0;if(La||G!==T){if(fe.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();ut.setValue(F,"projectionMatrix",T.projectionMatrix),ut.setValue(F,"viewMatrix",T.matrixWorldInverse);let Bt=ut.map.cameraPosition;if(Bt!==void 0)Bt.setValue(F,ze.setFromMatrixPosition(T.matrixWorld));if(Lt.logarithmicDepthBuffer)ut.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)ut.setValue(F,"isOrthographic",T.isOrthographicCamera===!0);if(G!==T)G=T,Pi=!0,Qi=!0}if(Le.needsLights){if(cn.state.sunShadowMap.length>0)ut.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Ze);if(cn.state.directionalShadowMap.length>0)ut.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Ze);if(cn.state.spotShadowMap.length>0)ut.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Ze);if(cn.state.pointShadowMap.length>0)ut.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Ze)}if(W.isSkinnedMesh){ut.setOptional(F,W,"bindMatrix"),ut.setOptional(F,W,"bindMatrixInverse");let bt=W.skeleton;if(bt){if(bt.boneTexture===null)bt.computeBoneTexture();ut.setValue(F,"boneTexture",bt.boneTexture,Ze)}}if(W.isBatchedMesh){if(ut.setOptional(F,W,"batchingTexture"),ut.setValue(F,"batchingTexture",W._matricesTexture,Ze),ut.setOptional(F,W,"batchingIdTexture"),ut.setValue(F,"batchingIdTexture",W._indirectTexture,Ze),ut.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null)ut.setValue(F,"batchingColorTexture",W._colorsTexture,Ze)}let Bn=X.morphAttributes;if(Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)He.update(W,X,en);if(Pi||Le.receiveShadow!==W.receiveShadow)Le.receiveShadow=W.receiveShadow,ut.setValue(F,"receiveShadow",W.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null)Xt.envMapIntensity.value=U.environmentIntensity;if(Xt.dfgLUT!==void 0)Xt.dfgLUT.value=Y_();if(Pi){if(ut.setValue(F,"toneMappingExposure",R.toneMappingExposure),Le.needsLights)km(Xt,Qi);if(me&&H.fog===!0)te.refreshFogUniforms(Xt,me);if(te.refreshMaterialUniforms(Xt,H,Oe,Ue,E.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){let bt=v,Bt=0;for(let jn of E.state.lightProbeGridArray){if(jn.texture===null)continue;bt.textures[Bt]=jn.texture,bt.min[Bt]=jn.boundingBox.min,bt.max[Bt]=jn.boundingBox.max,bt.resolution[Bt]=jn.resolution,bt.intensity[Bt]=jn.intensity,Bt++}for(let jn in bt)bt[jn].length=Bt;Xt.probesSH.value=bt.textures,Xt.probesMin.value=bt.min,Xt.probesMax.value=bt.max,Xt.probesResolution.value=bt.resolution,Xt.probesIntensity.value=bt.intensity}fa.upload(F,Fu(Le),Xt,Ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)fa.upload(F,Fu(Le),Xt,Ze),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)ut.setValue(F,"center",W.center);if(ut.setValue(F,"modelViewMatrix",W.modelViewMatrix),ut.setValue(F,"normalMatrix",W.normalMatrix),ut.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let bt=H.uniformsGroups;for(let Bt=0,jn=bt.length;Bt<jn;Bt++){let Bu=bt[Bt];ve.update(Bu,en),ve.bind(Bu,en)}}return en}function km(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Bm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,U,X){let H=Xe.get(T);if(H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;Xe.get(T.texture).__webglTexture=U,Xe.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let X=Xe.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){k=T,V=U,q=X;let H=null,W=!1,me=!1;if(T){let ge=Xe.get(T);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,ge.__webglFramebuffer),Y.copy(T.viewport),Ee.copy(T.scissor),Me=T.scissorTest,fe.viewport(Y),fe.scissor(Ee),fe.setScissorTest(Me),K=-1;return}else if(ge.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(ge.__hasExternalTextures)Ze.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(ge.__boundDepthTexture!==Ye){if(Ye!==null&&Xe.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let we=T.texture;if(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)me=!0;let Ge=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Ge[U]))H=Ge[U][X];else H=Ge[U];W=!0}else if(T.samples>0&&Ze.useMultisampledRTT(T)===!1)H=Xe.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))H=Ge[X];else H=Ge;Y.copy(T.viewport),Ee.copy(T.scissor),Me=T.scissorTest}else Y.copy(Qe).multiplyScalar(Oe).round(),Ee.copy(We).multiplyScalar(Oe).round(),Me=lt;if(X!==0)H=B;if(fe.bindFramebuffer(F.FRAMEBUFFER,H))fe.drawBuffers(T,H);if(fe.viewport(Y),fe.scissor(Ee),fe.setScissorTest(Me),W){let ge=Xe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,X)}else if(me){let ge=U;for(let we=0;we<T.textures.length;we++){let Ge=Xe.get(T.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Ge.__webglTexture,X,ge)}}else if(T!==null&&X!==0){let ge=Xe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ge.__webglTexture,X)}K=-1};function ku(T){let U=Xe.get(T);if(U.__readFormat!==T.format||U.__readType!==T.type)U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Lt.textureFormatReadable(T.format),U.__typeReadable=Lt.textureTypeReadable(T.type);return U}if(this.readRenderTargetPixels=function(T,U,X,H,W,me,Pe,ge=0){if(!(T&&T.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0)we=we[Pe];if(Array.isArray(we))we=we[0];if(we){let Ge=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,we);try{let Ye=T.textures[ge],{format:at,type:Ne}=Ye;if(T.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ge);let rt=ku(Ye);if(rt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=T.width-H&&(X>=0&&X<=T.height-W))F.readPixels(U,X,H,W,ie.convert(at),ie.convert(Ne),me)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,H,W,me,Pe,ge=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0)we=we[Pe];if(Array.isArray(we))we=we[0];if(we)if(U>=0&&U<=T.width-H&&(X>=0&&X<=T.height-W)){let Ge=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,we);let Ye=T.textures[ge],{format:at,type:Ne}=Ye;if(T.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ge);let rt=ku(Ye);if(rt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(U,X,H,W,ie.convert(at),ie.convert(Ne),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);let _t=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lf(F,_t,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(It),F.deleteSync(_t),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){let H=Math.pow(2,-X),W=Math.floor(T.image.width*H),me=Math.floor(T.image.height*H),Pe=U!==null?U.x:0,ge=U!==null?U.y:0;Ze.setTexture2D(T,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Pe,ge,W,me),fe.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,H=null,W=0,me=0){let Pe,ge,we,Ge,Ye,at,Ne,rt,It,_t=T.isCompressedTexture?T.mipmaps[me]:T.image;if(X!==null)Pe=X.max.x-X.min.x,ge=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Ge=X.min.x,Ye=X.min.y,at=X.isBox3?X.min.z:0;else{let ut=Math.pow(2,-W);if(Pe=Math.floor(T.width*ut),ge=Math.floor(T.height*ut),T.isDataArrayTexture)we=_t.depth;else if(T.isData3DTexture)we=Math.floor(_t.depth*ut);else we=1;Ge=0,Ye=0,at=0}if(H!==null)Ne=H.x,rt=H.y,It=H.z;else Ne=0,rt=0,It=0;let yt=ie.convert(U.format),Qt=ie.convert(U.type),Le;if(U.isData3DTexture)Ze.setTexture3D(U,0),Le=F.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Ze.setTexture2DArray(U,0),Le=F.TEXTURE_2D_ARRAY;else Ze.setTexture2D(U,0),Le=F.TEXTURE_2D;fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let cn=fe.getParameter(F.UNPACK_ROW_LENGTH),pt=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),ji=fe.getParameter(F.UNPACK_SKIP_PIXELS),en=fe.getParameter(F.UNPACK_SKIP_ROWS),La=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,_t.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),fe.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,at);let Pi=T.isDataArrayTexture||T.isData3DTexture,Qi=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let ut=Xe.get(T),Xt=Xe.get(U),Bn=Xe.get(ut.__renderTarget),bt=Xe.get(Xt.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Bn.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Bt=0;Bt<we;Bt++){if(Pi)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,W,at+Bt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(U).__webglTexture,me,It+Bt);F.blitFramebuffer(Ge,Ye,Ge+Pe,Ye+ge,Ne,rt,Ne+Pe,rt+ge,F.DEPTH_BUFFER_BIT,F.NEAREST)}fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Xe.has(T)){let ut=Xe.get(T),Xt=Xe.get(U);fe.bindFramebuffer(F.READ_FRAMEBUFFER,C),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let Bn=0;Bn<we;Bn++){if(Pi)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.__webglTexture,W,at+Bn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,W);if(Qi)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.__webglTexture,me,It+Bn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xt.__webglTexture,me);if(W!==0)F.blitFramebuffer(Ge,Ye,Ge+Pe,Ye+ge,Ne,rt,Ne+Pe,rt+ge,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Qi)F.copyTexSubImage3D(Le,me,Ne,rt,It+Bn,Ge,Ye,Pe,ge);else F.copyTexSubImage2D(Le,me,Ne,rt,Ge,Ye,Pe,ge)}fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Qi)if(T.isDataTexture||T.isData3DTexture)F.texSubImage3D(Le,me,Ne,rt,It,Pe,ge,we,yt,Qt,_t.data);else if(U.isCompressedArrayTexture)F.compressedTexSubImage3D(Le,me,Ne,rt,It,_t.width,_t.height,we,yt,_t.data);else F.texSubImage3D(Le,me,Ne,rt,It,Pe,ge,we,yt,Qt,_t);else if(T.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,me,Ne,rt,Pe,ge,yt,Qt,_t.data);else if(T.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,me,Ne,rt,_t.width,_t.height,yt,_t.data);else F.texSubImage2D(F.TEXTURE_2D,me,Ne,rt,Pe,ge,yt,Qt,_t);if(fe.pixelStorei(F.UNPACK_ROW_LENGTH,cn),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pt),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,ji),fe.pixelStorei(F.UNPACK_SKIP_ROWS,en),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,La),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)F.generateMipmap(Le);fe.unbindTexture()},this.initRenderTarget=function(T){if(Xe.get(T).__webglFramebuffer===void 0)Ze.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)Ze.setTextureCube(T,0);else if(T.isData3DTexture)Ze.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)Ze.setTexture2DArray(T,0);else Ze.setTexture2D(T,0);fe.unbindTexture()},this.resetState=function(){V=0,q=0,k=null,fe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ch}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}async function Z_(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=(c*a.width+h)*4,d=s+(c*t+h)*4;i[d]=l[u],i[d+1]=l[u+1],i[d+2]=l[u+2],i[d+3]=n?l[u+t*4]:255}}async function Lp(e,t,n,i){let s=await(await fetch(e+"models.json")).json(),r=await fetch(e+"models.bin");if(!r.ok||!r.body)throw Error("models.bin fehlt");let a=new Uint8Array(s.size),o=r.body.getReader(),l=0;for(;;){let{done:v,value:_}=await o.read();if(v)break;if(l+_.length>s.size)throw Error("models.bin passt nicht zu models.json");a.set(_,l),l+=_.length,i(l/s.size*0.7)}if(l!==s.size)throw Error("models.bin ist unvollständig");let c=a.buffer,h=s.tex.big.files.length+s.tex.small.files.length+s.tex.ground.files.length,u=0,d=()=>i(0.7+ ++u/h*0.3),f={},m=[];for(let v of["ground","big","small"]){let _=s.tex[v],E=v==="big"&&t?_.size/2:_.size,S=new Uint8Array(E*E*4*_.files.length),x=new hr(S,E,E,_.files.length);x.colorSpace=lr,x.wrapS=x.wrapT=vo,x.magFilter=Jt,x.minFilter=Wi,x.generateMipmaps=!0,x.anisotropy=n,f[v]=x,_.files.forEach((b,R)=>m.push(()=>Z_(new Blob([a.subarray(b[0],b[0]+b[1])],{type:"image/webp"}),E,v!=="ground",S,E*E*4*R).then(d)))}await Promise.all(Array.from({length:6},async()=>{for(let v=m.shift();v;v=m.shift())await v()}));for(let v of["ground","big","small"])f[v].needsUpdate=!0;let y={},p={},g=new DataView(c),M=s.stride;for(let[v,_]of Object.entries(s.models))if(y[v]=_.parts.map((E)=>{let S=E.v[1],x=new Uint16Array(S*4),b=new Int8Array(S*4),R=new Float32Array(S*2),P=new Uint8Array(S*4);for(let B=0;B<S;B++){let C=(E.v[0]+B)*M;for(let L=0;L<3;L++)x[B*4+L]=g.getUint16(C+L*2,!0),b[B*4+L]=g.getInt8(C+8+L);R[B*2]=Rs.fromHalfFloat(g.getUint16(C+12,!0)),R[B*2+1]=Rs.fromHalfFloat(g.getUint16(C+14,!0)),P[B*4]=g.getUint8(C+7),P[B*4+1]=g.getUint8(C+11),P[B*4+2]=g.getUint8(C+16),P[B*4+3]=g.getUint8(C+17)+4*Math.round(g.getUint8(C+6)/255*63)}let N=new Rt;return N.setAttribute("position",new At(x,4,!0)),N.setAttribute("normal",new At(b,4,!0)),N.setAttribute("aUv",new At(R,2)),N.setAttribute("aInf",new At(P,4)),N.setIndex(new At(new Uint16Array(c,s.off[1]+E.i[0]*2,E.i[1]).slice(),1)),{g:N,low:E.l?new At(new Uint16Array(c,E.l[0],E.l[1]).slice(),1):null,arr:E.arr}}),_.a&&_.bones){let E=_.a[1],S=_.bones*3,x=new Ei(new Uint16Array(c,s.off[2]+_.a[0]*2,S*E*4).slice(),S,E,qn,Nn);x.needsUpdate=!0,p[v]=x}return{models:s.models,geo:y,bones:p,tex:f}}function $h(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function $n(e,t,n){let i=(d,f)=>{let m=Math.imul(d,374761393)+Math.imul(f,668265263)+Math.imul(n|0,1274126177);return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=i(s,r)+(i(s+1,r)-i(s,r))*l,u=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return h+(u-h)*c}function J_(e,t,n){let i=e<=2?0:e<=4?1:2,s=(di[n]??di[es]).size[i],r=s/di[0].size[i],a=$h(t),o=new Uint8Array(s*s),l=new Uint8Array(s*s),c=[],h=s/2,u=(C,L)=>L*s+C,d=(C,L)=>C>=1&&L>=1&&C<s-1&&L<s-1,f=(C,L,V)=>{let q=Math.floor(L),k=Math.floor(V);if(!d(q,k)||l[u(q,k)]||o[u(q,k)])return!1;return l[u(q,k)]=1,c.push({t:C,x:q,y:k}),!0},m=s*0.36,y=a()*Math.PI*2,p=[],g=[];for(let C=0;C<e;C++){let L=y+C/e*Math.PI*2;g.push(L),p.push({x:Math.round(h+Math.cos(L)*m),y:Math.round(h+Math.sin(L)*m)})}let M=s*(0.2+a()*0.06);for(let C=0;C<e;C++){let L=y+(C+0.5)/e*Math.PI*2,V=h+Math.cos(L)*M,q=h+Math.sin(L)*M,k=(e<=2?6:4)*r;for(let K=1;K<s-1;K++)for(let G=1;G<s-1;G++)if(Math.hypot(G-V,K-q)+($n(G/3,K/3,t+5)-0.5)*3.5<k)o[u(G,K)]=1}let v=a()<0.5?1:-1,_=Array.from({length:80},()=>a());for(let C=0;C<e;C++){let L=p[C],V=(k,K)=>{let G=g[C]+Math.PI+K*v;return[L.x+Math.cos(G)*k,L.y+Math.sin(G)*k]},q=(k,K,G,Y,Ee,Me)=>{let[ee,re]=V(K,G),Ae=0;for(let Ue=0;Ae<Y&&Ue<Y*6;Ue++){let Oe=Math.sqrt(Ue)*Ee,ye=Ue*2.4+_[Me]*6;if(f(k,ee+Math.cos(ye)*Oe,re+Math.sin(ye)*Oe))Ae++}};q("bush",7,1,6,0.75,0),q("mine",8,-0.9,3,0.75,1),q("mine",15,0.25,4,0.75,2),q("bush",14,-0.6,5,0.75,3),q("tree",9.5,2.2,26,0.6,4),q("tree",10.5,-2.3,26,0.6,5),q("tree",14,1.4,22,0.62,6)}let E=Math.round((r-1)*8),S=[];for(let C=0;C<E;C++)for(let L=0;L<12;L++){let V=s*(0.17+a()*0.27),q=(a()-0.5)*(Math.PI*2/e),k=a()*6,K=g.map((G)=>({x:h+Math.cos(G+q)*V,y:h+Math.sin(G+q)*V}));if(K.some((G)=>p.some((Y)=>Math.hypot(Y.x-G.x,Y.y-G.y)<18)||c.some((Y)=>Y.t!=="tree"&&Math.hypot(Y.x-G.x,Y.y-G.y)<8)||o[u(Math.floor(G.x),Math.floor(G.y))]))continue;for(let G of K)for(let Y=0;Y<(C%3===1?6:4);Y++)f(C%3===1?"bush":"mine",G.x+Math.cos(k+Y*2.4)*Math.sqrt(Y)*0.8,G.y+Math.sin(k+Y*2.4)*Math.sqrt(Y)*0.8);S.push(K);break}let x=e<=2?6:10;for(let C=0;C<x;C++){let L=C/x*Math.PI*2+y;f("mine",h+Math.cos(L)*4.5,h+Math.sin(L)*4.5)}for(let C=1;C<s-1;C++)for(let L=1;L<s-1;L++){if(Math.hypot(L-h,C-h)<8)continue;if(p.some((k)=>Math.hypot(L-k.x,C-k.y)<12.5))continue;if(S.some((k)=>k.some((K)=>Math.hypot(L-K.x,C-K.y)<4.5)))continue;let V=$n(L/6.5,C/6.5,t)*0.7+$n(L/2.5,C/2.5,t+9)*0.3,q=Math.min(L,C,s-1-L,s-1-C)<3?0.14:0;if(V+q>0.63&&a()<0.86)f("tree",L,C);else if(a()<0.006)f("tree",L,C)}let b=new Uint8Array(s*s),R=[u(Math.floor(h),Math.floor(h))];b[R[0]]=1;while(R.length){let C=R.pop(),L=C%s,V=C/s|0;for(let[q,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let K=L+q,G=V+k;if(!d(K,G))continue;let Y=u(K,G);if(b[Y]||l[Y]||o[Y])continue;b[Y]=1,R.push(Y)}}if(p.some((C)=>!b[u(C.x,C.y)]))return null;let P=(C)=>{for(let L=-4;L<=4;L++)for(let V=-4;V<=4;V++){let q=Math.floor(C.x)+L,k=Math.floor(C.y)+V;if(d(q,k)&&b[u(q,k)])return!0}return!1},N=S.filter((C)=>!C.every(P)).flat(),B=N.length?c.filter((C)=>C.t==="tree"||!N.some((L)=>Math.hypot(C.x+0.5-L.x,C.y+0.5-L.y)<3.5)):c;return{size:s,seed:t,terrain:o,nodes:B,starts:p}}function Np(e,t,n=es){for(let i=0;i<50;i++){let s=J_(Math.max(2,e),t+i*7919>>>0,n);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var Yh=2,Dp=10;class Zh{size;block;g;stamp;closed;from;run=0;failed=!1;work=0;pass=0;force=!1;heap=[];cost=[];constructor(e,t){this.size=e;this.block=t;let n=e*e;this.g=new Float32Array(n),this.stamp=new Uint32Array(n),this.closed=new Uint32Array(n),this.from=new Int32Array(n)}push(e,t){let{heap:n,cost:i}=this,s=n.length;n.push(e),i.push(t);while(s>0){let r=s-1>>1;if(i[r]<=t)break;n[s]=n[r],i[s]=i[r],s=r}n[s]=e,i[s]=t}pop(){let{heap:e,cost:t}=this,n=e[0],i=e.pop(),s=t.pop(),r=e.length;if(r>0){let a=0;for(;;){let o=a*2+1;if(o>=r)break;if(o+1<r&&t[o+1]<t[o])o++;if(t[o]>=s)break;e[a]=e[o],t[a]=t[o],a=o}e[a]=i,t[a]=s}return n}solid(e){let t=this.block[e];return t!==0&&t!==this.pass&&!(this.force&&t>=2&&t!==this.pass+10-2)}breach(e,t,n,i){this.force=!0;let s=this.find(e,t,n,i,!0);if(this.force=!1,this.failed)return-1;for(let r of s){let a=Math.floor(r.y)*this.size+Math.floor(r.x),o=this.block[a];if(o>=2&&o!==i)return a}return-1}enclosed(e,t,n){let{size:i,stamp:s}=this,r=++this.run,a=[],o=(l,c)=>{let h=c*i+l;if(l<0||c<0||l>=i||c>=i||this.solid(h)||s[h]===r)return;s[h]=r,a.push(h)};for(let l=n.y0;l<=n.y1;l++)for(let c=n.x0;c<=n.x1;c++)o(c,l);for(let l=0;l<a.length;l++){if(a.length>250)return!1;let c=a[l]%i,h=a[l]/i|0;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){if(Math.abs(c+d-e)<=1&&Math.abs(h+u-t)<=1)return!1;o(c+d,h+u)}}return!0}find(e,t,n,i=0,s=!1){let{size:r,block:a,g:o,stamp:l,closed:c,from:h}=this;this.pass=i;let u=this.enclosed(e,t,n)?1200:1/0,d=++this.run;this.heap.length=0,this.cost.length=0;let f=(v,_)=>{let E=v<n.x0?n.x0-v:v>n.x1?v-n.x1:0,S=_<n.y0?n.y0-_:_>n.y1?_-n.y1:0;return E>S?E+S*0.414:S+E*0.414},m=t*r+e;o[m]=0,l[m]=d,h[m]=-1,this.push(m,f(e,t));let y=m,p=f(e,t),g=-1;while(this.heap.length){let v=this.pop();if(c[v]===d)continue;c[v]=d,this.work++;let _=v%r,E=v/r|0,S=f(_,E);if(S<p)p=S,y=v;else if(--u<0)break;if(S===0&&!this.solid(v)){g=v;break}for(let x=-1;x<=1;x++)for(let b=-1;b<=1;b++){if(!b&&!x)continue;let R=_+b,P=E+x;if(R<0||P<0||R>=r||P>=r)continue;let N=P*r+R;if(c[N]===d||this.solid(N))continue;if(b&&x&&(this.solid(E*r+R)||this.solid(P*r+_)))continue;let B=o[v]+(b&&x?1.414:1)+(this.force&&a[N]>=2&&a[N]!==i?14:0);if(l[N]===d&&o[N]<=B)continue;o[N]=B,l[N]=d,h[N]=v,this.push(N,B+f(R,P))}}if(this.failed=g<0,g<0)g=y;let M=[];for(let v=g;v!==-1&&v!==m;v=h[v])M.push({x:v%r+0.5,y:(v/r|0)+0.5});if(M.reverse(),s)return M;return this.smooth(e+0.5,t+0.5,M)}clear(e,t,n,i,s=this.pass){this.pass=s;let r=n-e,a=i-t,o=Math.hypot(r,a);if(o<0.01)return!0;let l=Math.ceil(o/0.3),c=-a/o*0.28,h=r/o*0.28;for(let u=0;u<=l;u++){let d=e+r*u/l,f=t+a*u/l;if(this.solid((f+h|0)*this.size+(d+c|0)))return!1;if(this.solid((f-h|0)*this.size+(d-c|0)))return!1}return!0}smooth(e,t,n){let i=[],s=0;while(s<n.length){let r=s;while(r+1<n.length&&r-s<24&&this.clear(e,t,n[r+1].x,n[r+1].y))r++;i.push(n[r]),e=n[r].x,t=n[r].y,s=r+1}return i}}var Cs=4,Jh=0.95;class Kh{tick=0;map;players;ents=new Map;units=[];buildings=[];nodes=[];gifts=[];occ;block;vis;explored;events=[];gone=[];winner=-1;winReason="";finder;nextId=1;rand;cells;cw;pathBudget=0;built=0;shots=[];nextGift=Wu;rates={food:100,wood:100};eco;mv;peace;constructor(e,t,n=br,i=es){let s=Ni[n]??Ni[br];this.eco=s.eco,this.mv=s.move,this.peace=s.peace,this.map=Np(e.length,t,i),this.rand=$h(t^1540483477);let r=this.map.size*this.map.size;this.occ=new Int32Array(r),this.block=new Uint8Array(r),this.vis=e.map(()=>new Uint8Array(r)),this.explored=e.map(()=>new Uint8Array(r)),this.finder=new Zh(this.map.size,this.block),this.cw=Math.ceil(this.map.size/Cs),this.cells=Array.from({length:this.cw*this.cw},()=>[]);let a=this.map.size;for(let o=0;o<r;o++){let l=o%a,c=o/a|0;if(this.map.terrain[o]||l===0||c===0||l===a-1||c===a-1)this.block[o]=1}for(let o of this.map.nodes){let l={k:2,id:this.nextId++,t:o.t,o:-1,x:o.x+0.5,y:o.y+0.5,tx:o.x,ty:o.y,amt:Di[o.t].amount,workers:0,hp:1};this.ents.set(l.id,l),this.nodes.push(l),this.occ[o.y*a+o.x]=l.id,this.block[o.y*a+o.x]=1}this.players=e.map((o,l)=>({...o,i:l,food:200,wood:200,gold:100,age:1,path:[],faction:o.faction??0,mod:Er(o.faction??0,[]),pop:0,cap:0,...Object.fromEntries(ts.map((c)=>[c,0])),alive:!0,bell:!1,hurtAt:-999,stats:{gathered:0,kills:0,lost:0,gifts:0}})),this.players.forEach((o,l)=>{let c=this.map.starts[l],h=this.addBuilding("tc",l,c.x-2,c.y-2,1),u=a/2,d=Math.atan2(u-c.y,u-c.x);for(let f=0;f<5;f++){let m=d+(f-2)*0.35;this.addUnit("villager",l,c.x+Math.cos(m)*3.6,c.y+Math.sin(m)*3.6)}this.addUnit("scout",l,c.x+Math.cos(d)*5,c.y+Math.sin(d)*5)}),this.rebucket(),this.countPop(),this.vision()}get time(){return this.tick/un}ally(e,t){return e>=0&&t>=0&&this.players[e].team===this.players[t].team}enemy(e,t){return this.time>=this.peace&&e>=0&&t>=0&&this.players[e].team!==this.players[t].team}unit(e){let t=this.ents.get(e);return t?.k===0?t:void 0}building(e){let t=this.ents.get(e);return t?.k===1?t:void 0}node(e){let t=this.ents.get(e);return t?.k===2?t:void 0}canPay(e,t){return e.food>=(t.food??0)&&e.wood>=(t.wood??0)&&e.gold>=(t.gold??0)}pay(e,t,n=1){e.food-=(t.food??0)*n,e.wood-=(t.wood??0)*n,e.gold-=(t.gold??0)*n}say(e,...t){this.events.push({to:e,d:t})}free(e,t,n=0){let i=this.map.size;if(e<0||t<0||e>=i||t>=i)return!1;let s=this.block[t*i+e];return s===0||s===n}pass(e){return Yh+this.players[e].team}might(e){return 1+Hu*(this.players[e].age-1)}unitHp(e,t){let n=this.players[t],i=Ie[e];return i.hp*this.might(t)*Fa(n.mod,"hp",e)*(i.mounted&&e!=="scout"?1+0.12*n.horses:1)}buildingHp(e,t){let n=this.players[t];return ke[e].hp*this.might(t)*n.mod.buildHp*(e==="wall"||e==="gate"?wl.wall[n.walls]*n.mod.fortHp:e==="tower"?wl.tower[n.towers]*n.mod.fortHp:e==="castle"?n.mod.fortHp:1)}refit(e){for(let t of[...this.units,...this.buildings])if(t.o===e){let n=t.k===0?this.unitHp(t.t,e):this.buildingHp(t.t,e);t.hp*=n/t.mhp,t.mhp=n}}reach(e,t){return Ie[e].range+(Ie[e].projectile==="arrow"?0.5*this.players[t].arrows:0)}carryCap(e){return Ua+4*this.players[e].cart}gap(e,t){if(t.k===1||t.k===2){let n=t.k===1?t.size:1,i=Math.max(t.tx-e.x,0,e.x-t.tx-n),s=Math.max(t.ty-e.y,0,e.y-t.ty-n);return Math.hypot(i,s)}return Math.max(0,Math.hypot(t.x-e.x,t.y-e.y)-0.35)}nearestFree(e,t,n=0){let i=Math.floor(e),s=Math.floor(t);if(this.free(i,s,n))return{x:e,y:t};for(let r=1;r<14;r++){let a=null,o=1e9;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(c),Math.abs(l))!==r||!this.free(i+c,s+l,n))continue;let h=Math.hypot(i+c+0.5-e,s+l+0.5-t);if(h<o)o=h,a={x:i+c+0.5,y:s+l+0.5}}if(a)return a}return{x:e,y:t}}addUnit(e,t,n,i){let s=this.nearestFree(n,i,this.pass(t)),r=this.unitHp(e,t),a={k:0,id:this.nextId++,t:e,o:t,x:s.x,y:s.y,hp:r,mhp:r,order:"idle",target:0,gx:s.x,gy:s.y,path:null,px:-1,py:-1,cd:0,dir:this.rand()*6.28,anim:0,carry:0,ck:"food",job:null,back:!1,inside:0,hx:s.x,hy:s.y,lx:s.x,ly:s.y,stuck:0,tries:0,saved:0,savedJob:null,breach:0,hold:!1,home:0,seen:0};return this.ents.set(a.id,a),this.units.push(a),a}addBuilding(e,t,n,i,s){let r=ke[e],a=this.buildingHp(e,t),o={k:1,id:this.nextId++,t:e,o:t,tx:n,ty:i,size:r.size,x:n+r.size/2,y:i+r.size/2,hp:a*(s>=1?1:0.1),mhp:a,prog:s,queue:[],rally:null,rallyRes:null,auto:null,cd:0,builders:0,workers:0,since:this.time,held:0};this.ents.set(o.id,o),this.buildings.push(o);let l=this.map.size;for(let c=i;c<i+r.size;c++)for(let h=n;h<n+r.size;h++)this.occ[c*l+h]=o.id;if(!r.walkable&&(s>=1||e!=="wall"&&e!=="gate"))this.shut(o);return o}shut(e,t=!1){let n=this.map.size,i=this.players[e.o].team,s=t?1:e.t==="wall"?Dp+i:e.t==="gate"?Yh+i:1;this.built++;for(let r=e.ty;r<e.ty+e.size;r++)for(let a=e.tx;a<e.tx+e.size;a++)this.block[r*n+a]=s;for(let r of this.units){if(r.inside||r.x<e.tx||r.y<e.ty||r.x>=e.tx+e.size||r.y>=e.ty+e.size||this.free(Math.floor(r.x),Math.floor(r.y),this.pass(r.o)))continue;let a=this.nearestFree(r.x,r.y,this.pass(r.o));r.x=a.x,r.y=a.y,r.path=null,r.px=-1}}canPlace(e,t,n,i){let s=ke[t].size,r=this.map.size;for(let a=i;a<i+s;a++)for(let o=n;o<n+s;o++){if(o<1||a<1||o>=r-1||a>=r-1)return!1;let l=a*r+o,c=this.occ[l];if(this.map.terrain[l]||!this.explored[e][l])return!1;if(c){let h=t==="gate"?this.building(c):void 0;if(!h||h.t!=="wall"||h.o!==e)return!1}}return!0}command(e,t){let n=this.players[e];if(!n||!n.alive||this.winner>=0)return;let i=(a)=>{if(!Array.isArray(a))return[];let o=[];for(let l of a.slice(0,120)){let c=this.unit(Number(l));if(c&&c.o===e&&!c.inside&&!o.includes(c))o.push(c)}return o},s=(a)=>{let o=this.building(Number(a));return o&&o.o===e?o:void 0},r=(a)=>typeof a==="number"&&Number.isFinite(a)?Math.max(1,Math.min(this.map.size-1.01,a)):this.map.size/2;switch(t.c){case"move":this.groupMove(i(t.ids),r(t.x),r(t.y),!t.force);break;case"retreat":{let a=i(t.ids);if(!a.length)break;let o=this.nearestOwn(e,a[0].x,a[0].y,(l)=>l.t==="tc");if(o){let l=Math.atan2(this.map.size/2-o.y,this.map.size/2-o.x);this.groupMove(a,o.x+Math.cos(l)*4.5,o.y+Math.sin(l)*4.5,!1)}break}case"target":this.orderTarget(e,i(t.ids),Number(t.id));break;case"job":{if(!["food","wood","gold"].includes(t.r))break;this.countWorkers();for(let a of i(t.ids))if(a.t==="villager")this.assignJob(a,t.r);break}case"place":{let a=Object.hasOwn(ke,t.b)?ke[t.b]:null,o=i(t.ids).filter((d)=>d.t==="villager"),l=Math.floor(Number(t.x)),c=Math.floor(Number(t.y));if(!a||!o.length||n.age<a.age||!Number.isFinite(l+c))break;if(!this.canPlace(e,t.b,l,c)){this.say(e,"warn","Hier ist kein Platz");break}if(a.size===1&&t.b==="wall"){this.layWall(e,o,[[l,c]]);break}let h=Zt(t.b,n.mod,n.walls);if(!this.canPay(n,h)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,h);let u=this.putUp(t.b,e,l,c);for(let d of o)this.startBuild(d,u);break}case"wall":{let a=i(t.ids).filter((l)=>l.t==="villager"),o=[t.x0,t.y0,t.x1,t.y1].map((l)=>Math.floor(r(l)));this.layWall(e,a,Os(o[0],o[1],o[2],o[3]));break}case"ring":{let a=i(t.ids).filter((h)=>h.t==="villager"),o=a.length?this.nearestOwn(e,a[0].x,a[0].y,(h)=>h.t==="tc"&&h.prog>=1):null;if(!o)break;let{gates:l,walls:c}=Da(o.x,o.y);this.layWall(e,a,c,l);break}case"eject":{let a=s(t.id);if(a){for(let o of this.units)if(o.inside===a.id)this.release(o)}break}case"hold":for(let a of i(t.ids))if(a.hold=!!t.on,a.hold&&a.order==="idle")a.hx=a.x,a.hy=a.y;break;case"trade":{if(t.r!=="food"&&t.r!=="wood"||!this.buildings.some((o)=>o.o===e&&o.t==="market"&&o.prog>=1))break;let a=this.rates[t.r];if(t.buy){let o=ka(a,n.mod);if(n.gold<o){this.say(e,"warn","Nicht genug Gold");break}n.gold-=o,n[t.r]+=Fi}else{if(n[t.r]<Fi){this.say(e,"warn","Nicht genug Rohstoffe");break}n[t.r]-=Fi,n.gold+=Oa(a,n.mod)}this.rates[t.r]=Math.max(25,Math.min(400,a*(t.buy?1.05:0.95)));break}case"train":{let a=s(t.id),o=Object.hasOwn(Ie,t.u)?Ie[t.u]:null;if(!a||!o||a.prog<1||!ns(a.t,n.faction).includes(t.u)||n.age<Qn(t.u,n.faction)||a.queue.length>=10)break;let l=zn(t.u,n.mod);if(!this.canPay(n,l)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,l),a.queue.push({u:t.u,left:o.time,total:o.time});break}case"tech":{let a=s(t.id),o=Object.hasOwn(Yt,t.k)?Yt[t.k]:null;if(!a||!o||a.prog<1||!o.at.includes(a.t))break;let l=o.levels[this.techLevel(n,t.k)];if(!l||n.age<l.age||this.researching(e,t.k))break;let c=Ui(t.k,this.techLevel(n,t.k),n.mod);if(!this.canPay(n,c)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,c);let h=t.k==="age"?Bs(n.age+1,n.faction):[];a.queue.push({tech:t.k,left:l.time,total:l.time,path:h.includes(t.path)?t.path:h[0]});break}case"cancel":{let a=s(t.id),o=a?.queue[Number(t.i)];if(!a||!o)break;a.queue.splice(Number(t.i),1),this.pay(n,o.u?zn(o.u,n.mod):Ui(o.tech,this.techLevel(n,o.tech),n.mod),-1);break}case"rally":{let a=s(t.id);if(!a||!ke[a.t].trains)break;a.rally={x:r(t.x),y:r(t.y),n:Number(t.n)||0},a.rallyRes=null;break}case"rallyRes":{let a=s(t.id);if(a&&a.t==="tc")a.rallyRes=["food","wood","gold"].includes(t.r)?t.r:null,a.rally=null;break}case"auto":{let a=s(t.id);if(a)a.auto=t.u&&ns(a.t,n.faction).includes(t.u)?t.u:null;break}case"bell":this.ringBell(n);break;case"del":{let a=s(t.id);if(!a)break;if(a.prog<1)this.pay(n,Zt(a.t,n.mod,n.walls),-1);else if(a.t==="tc"&&this.buildings.filter((o)=>o.o===e&&o.t==="tc").length<2)break;this.kill(a,-1);break}case"resign":this.defeat(n);break}}putUp(e,t,n,i){let s=ke[e].size,r=this.map.size,a=!1;if(e==="gate")for(let l=i;l<i+s;l++)for(let c=n;c<n+s;c++){let h=this.building(this.occ[l*r+c]);if(h)a||=h.prog>=1,this.kill(h,-1,!0)}let o=this.addBuilding(e,t,n,i,0);if(a)this.shut(o,!0);return o}layWall(e,t,n,i=[]){let s=this.players[e],r=[];if(!t.length)return;let a=this.buildings.filter((h)=>h.o===e&&h.t==="wall").length,o=!1,l=!1,c=(h,u,d)=>{if(!this.canPlace(e,h,u,d)||h==="gate"&&this.building(this.occ[d*this.map.size+u])?.t==="gate")return;let f=Zt(h,s.mod,s.walls);if(h==="wall"&&a>=Na){l=!0;return}if(!this.canPay(s,f)){o=!0;return}if(this.pay(s,f),h==="wall")a++;r.push(this.putUp(h,e,u,d))};for(let[h,u]of i)if(!o)c("gate",h,u);for(let[h,u]of n)if(!o&&!l)c("wall",h,u);if(l)this.say(e,"warn","Mehr Mauern gehen nicht");else if(o)this.say(e,"warn",r.length?`Rohstoffe reichen nur für ${r.length} Teile`:"Nicht genug Rohstoffe");else if(!r.length)this.say(e,"warn","Hier fehlt nichts mehr");for(let h of t){let u=this.nextSite(h,r);if(u)this.startBuild(h,u)}}nextSite(e,t){let n=new Set(this.units.filter((r)=>r!==e&&r.o===e.o&&r.order==="build").map((r)=>r.target)),i=null,s=1e9;for(let r of t){let a=Math.hypot(r.x-e.x,r.y-e.y)+(n.has(r.id)?40:0);if(a<s)s=a,i=r}return i}techLevel(e,t){return t==="age"?e.age-1:e[t]}researching(e,t){return this.buildings.some((n)=>n.o===e&&n.queue.some((i)=>i.tech===t))}setOrder(e,t,n=0){if(e.order=t,e.target=n,e.path=null,e.px=-1,e.stuck=0,e.tries=0,e.back=!1,e.breach=0,t!=="gather")e.job=null}groupMove(e,t,n,i){let s=[],r=this.pass(e[0]?.o??0),a=this.nearestFree(t,n,r),o=e.some((l)=>l.t!=="villager")?0.86:0.62;for(let l=0;s.length<e.length&&l<e.length*6+6;l++){let c=Math.sqrt(l)*o,h=l*2.39996,u=a.x+Math.cos(h)*c,d=a.y+Math.sin(h)*c;if(this.free(Math.floor(u),Math.floor(d),r)&&this.finder.clear(a.x,a.y,u,d,r))s.push({x:u,y:d})}e.sort((l,c)=>Math.hypot(l.x-t,l.y-n)-Math.hypot(c.x-t,c.y-n)),e.forEach((l,c)=>{let h=s[c]??a;this.setOrder(l,i&&Ie[l.t].military&&l.t!=="scout"?"amove":"move"),l.gx=l.hx=h.x,l.gy=l.hy=h.y})}orderTarget(e,t,n){let i=this.ents.get(n);if(!i)return;if(i.k===3){this.groupMove(t,i.x,i.y,!1);return}if(i.k===2){let s=Di[i.t].kind;this.countWorkers();for(let a of t){if(a.t!=="villager")continue;let o=this.slots(i)>i.workers?i:this.findNode(s,i.x,i.y,9,e)??i;o.workers++,this.setOrder(a,"gather",o.id),a.job=s}let r=t.filter((a)=>a.t!=="villager");if(r.length)this.groupMove(r,i.x,i.y,!0);return}if(this.time<this.peace&&i.o>=0&&!this.ally(e,i.o))this.say(e,"warn","Noch herrscht Frieden");if(this.enemy(e,i.o)){for(let s of t)this.setOrder(s,"attack",n);return}if(i.k===1&&this.ally(e,i.o)&&(i.t==="market"||i.t==="tc")&&i.prog>=1){for(let s of t)if(s.t==="trader")this.startTrade(s,i)}if(i.k===1&&i.o===e){let s=[],r=i.prog>=1&&!!ke[i.t].hold;for(let a of t){if(a.t==="trader"&&a.order==="trade")continue;if(r&&a.t!=="villager"&&this.fits(a)){this.setOrder(a,"shelter",i.id),a.saved=0,a.savedJob=null;continue}if(a.t!=="villager"){s.push(a);continue}if(i.prog<1||i.hp<i.mhp)this.startBuild(a,i);else if(i.t==="farm")this.setOrder(a,"gather",i.workers?this.findFarm(a)?.id??i.id:i.id),a.job="food",i.workers++;else if(ke[i.t].drop&&a.carry>0){let o=a.job??a.ck,l=a.target;this.setOrder(a,"gather",l),a.job=o,a.back=!0}else s.push(a)}if(s.length)this.groupMove(s,i.x,i.y,!0);return}this.groupMove(t.filter((s)=>s.order!=="trade"),i.x,i.y,!0)}fits(e){return!Ie[e.t].siege&&e.t!=="elephant"&&e.t!=="trader"}startTrade(e,t){let n=this.buildings.filter((s)=>s.prog>=1&&(s.t==="market"||s.t==="tc")&&this.ally(e.o,s.o)),i=this.building(e.home);if(!i||i.prog<1)i=this.nearestOwn(e.o,e.x,e.y,(s)=>s.t==="market"&&s.prog>=1)??void 0;if(t&&t===i)return;if(!t&&i){let s=i;t=n.filter((r)=>r!==s).sort((r,a)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(r.x-s.x,r.y-s.y))[0]}this.setOrder(e,i&&t?"trade":"idle",t?.id??0),e.home=i?.id??0,e.carry=0,e.hx=e.x,e.hy=e.y}stepTrade(e){let t=this.building(e.target),n=this.building(e.home);if(!t||!n){this.startTrade(e);return}let i=e.back?n:t;if(!this.arrive(e,i))return;if(e.path=null,e.px=-1,!e.back){e.back=!0,e.carry=Ua,e.ck="gold";return}let s=Math.hypot(t.x-n.x,t.y-n.y),r=s*(0.5+s/80)*1.3*this.eco*this.players[e.o].mod.trade,a=this.players[e.o];a.gold+=r,a.stats.gathered+=r,e.back=!1,e.carry=0,this.say(e.o,"earn",Math.round(r),n.x,n.y)}startBuild(e,t){let n=e.job??e.savedJob,i=e.order==="gather"?e.target:e.saved;this.setOrder(e,"build",t.id),e.savedJob=n,e.saved=i}ringBell(e){if(e.bell=!e.bell,e.bell){for(let t of this.units)if(t.o===e.i&&t.t==="villager"&&!t.inside){t.saved=t.order==="gather"?t.target:0,t.savedJob=t.job??(t.order==="build"?t.savedJob:null);let n=this.nearestOwn(e.i,t.x,t.y,(i)=>i.t==="tc"&&i.prog>=1);if(n){let{saved:i,savedJob:s}=t;this.setOrder(t,"shelter",n.id),t.saved=i,t.savedJob=s}}}else for(let t of this.units)if(t.o===e.i&&t.t==="villager"&&(t.inside||t.order==="shelter"))this.release(t);this.say(e.i,"bell",e.bell?1:0)}release(e){if(e.inside){e.inside=0;let i=this.rand()*6.28,s=this.nearestFree(e.x+Math.cos(i)*0.3,e.y+Math.sin(i)*0.3,this.pass(e.o));e.x=s.x,e.y=s.y}let{saved:t,savedJob:n}=e;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,n)e.order="gather",e.job=n,e.target=t,e.back=e.carry>0}slots(e){return e.k===1?1:e.t==="tree"?2:e.t==="bush"?4:5}countWorkers(){for(let e of this.nodes)e.workers=0;for(let e of this.buildings)e.workers=0,e.held=0;for(let e of this.units){if(e.inside){let n=this.building(e.inside);if(n)n.held++;continue}if(e.order!=="gather"||!e.target)continue;let t=this.ents.get(e.target);if(t&&(t.k===1||t.k===2))t.workers++}}findNode(e,t,n,i,s){let r=null,a=i,o=this.map.size,l=this.explored[s];for(let c of this.nodes){if(Di[c.t].kind!==e||c.workers>=this.slots(c))continue;let h=Math.hypot(c.x-t,c.y-n);if(h>=a||!l[c.ty*o+c.tx])continue;if(!this.free(c.tx+1,c.ty)&&!this.free(c.tx-1,c.ty)&&!this.free(c.tx,c.ty+1)&&!this.free(c.tx,c.ty-1))continue;a=h,r=c}return r}findFarm(e){let t=null,n=30;for(let i of this.buildings){if(i.o!==e.o||i.t!=="farm"||i.prog<1||i.workers>0)continue;let s=Math.hypot(i.x-e.x,i.y-e.y);if(s<n)n=s,t=i}return t}nearestOwn(e,t,n,i){let s=null,r=1e9;for(let a of this.buildings){if(a.o!==e||!i(a))continue;let o=Math.hypot(a.x-t,a.y-n)-a.size/2;if(o<r)r=o,s=a}return s}assignJob(e,t){let n=this.nearestOwn(e.o,e.x,e.y,(o)=>!!ke[o.t].drop&&o.prog>=1),i=null,s=1e9;for(let o of this.buildings){if(o.o!==e.o||!ke[o.t].drop||o.prog<1)continue;let l=this.findNode(t,o.x,o.y,16,e.o);if(!l)continue;let c=Math.hypot(l.x-o.x,l.y-o.y)*2+Math.hypot(l.x-e.x,l.y-e.y)*0.5;if(c<s)s=c,i=l}if(t==="food"){let o=this.findFarm(e);if(o&&(!i||s>26))i=o}if(i??=this.findNode(t,n?.x??e.x,n?.y??e.y,60,e.o),!i)return!1;let{carry:r,ck:a}=e;return this.setOrder(e,"gather",i.id),e.job=t,e.back=r>=Ua*0.5&&a!==t,i.workers++,!0}rebucket(){for(let e of this.cells)e.length=0;for(let e of this.units)if(!e.inside)this.cells[(e.y/Cs|0)*this.cw+(e.x/Cs|0)].push(e)}near(e,t,n,i){let s=Math.max(0,(e-n)/Cs|0),r=Math.min(this.cw-1,(e+n)/Cs|0),a=Math.max(0,(t-n)/Cs|0),o=Math.min(this.cw-1,(t+n)/Cs|0);for(let l=a;l<=o;l++)for(let c=s;c<=r;c++)for(let h of this.cells[l*this.cw+c])i(h)}acquire(e,t){let n=null,i=1e9,s=!!Ie[e.t].siege,r=e.t==="ram",a=this.vis[e.o],o=this.map.size;this.near(e.x,e.y,t,(l)=>{if(r||!this.enemy(e.o,l.o)||l.hp<=0)return;let c=Math.hypot(l.x-e.x,l.y-e.y);if(c>t||!a[(l.y|0)*o+(l.x|0)])return;let h=c+(Ie[l.t].military?0:1.5)+(s?5:0)-(Ie[e.t].bonus[l.t]??1)*0.6;if(h<i)i=h,n=l});for(let l of this.buildings){let c=l.t==="wall"||l.t==="gate";if(!this.enemy(e.o,l.o)||c&&!s)continue;let h=this.gap(e,l);if(h>t)continue;let u=h+(s?0:7)+(c?6:l.t==="farm"?5:l.t==="castle"||l.t==="tower"||l.t==="tc"||l.t==="wonder"?-1:0);if(u<i)i=u,n=l}return n}walk(e,t,n,i,s){if(e.anim=1,!e.path||Math.abs(e.px-n)>0.9||Math.abs(e.py-i)>0.9)if(this.pathBudget<=0||this.finder.work>9000){if(!e.path)return!1}else{this.pathBudget--,e.px=n,e.py=i,e.seen=this.built;let c=this.pass(e.o);if(s&&this.finder.clear(e.x,e.y,n,i,c))e.path=[{x:n,y:i}];else{if(e.path=this.finder.find(Math.floor(e.x),Math.floor(e.y),t,c),this.finder.failed&&Ie[e.t].military&&e.t!=="scout"&&(e.order==="amove"||e.order==="attack")&&this.time>=this.peace){let h=this.finder.breach(Math.floor(e.x),Math.floor(e.y),t,c),u=h>=0?this.building(this.occ[h]):void 0;if(u&&this.enemy(e.o,u.o))return e.breach=u.id,e.path=null,!1}if(s&&e.path.length){let h=e.path[e.path.length-1];if(Math.floor(h.x)===Math.floor(n)&&Math.floor(h.y)===Math.floor(i))h.x=n,h.y=i}}}if(!e.path)return!1;let r=this.players[e.o],a=this.pass(e.o),o=this.free(Math.floor(e.x),Math.floor(e.y),a),l=Ie[e.t].speed*this.mv*Li*(e.t==="villager"?1+r.tools*0.04+r.cart*0.06:Ie[e.t].mounted?1+r.horses*0.06:1)*(Ie[e.t].military?r.mod.march:1);while(l>0&&e.path.length){let c=e.path[0],h=c.x-e.x,u=c.y-e.y,d=Math.hypot(h,u);if(d>0.02)e.dir=Math.atan2(u,h);let f=d<=l?1:l/d,m=e.x+h*f,y=e.y+u*f;if(o&&e.seen!==this.built&&!this.free(Math.floor(m),Math.floor(y),a))return e.path=null,!1;if(e.x=m,e.y=y,f===1)l-=d,e.path.shift();else l=0}if(++e.stuck>=12){let c=Math.hypot(e.x-e.lx,e.y-e.ly);if(e.lx=e.x,e.ly=e.y,e.stuck=0,c<0.25&&e.path.length){if(e.path=null,++e.tries>3)return e.tries=0,!0}else e.tries=0}if(e.path&&e.path.length===0)return e.path=null,!0;return!1}walkTo(e,t){if(t.k===1||t.k===2){let s=t.k===1?t.size:1,r=t.k===1&&ke[t.t].walkable?0:1;return this.walk(e,{x0:t.tx-r,y0:t.ty-r,x1:t.tx+s-1+r,y1:t.ty+s-1+r},t.x,t.y,!1)}let n=Math.floor(t.x),i=Math.floor(t.y);return this.walk(e,{x0:n,y0:i,x1:n,y1:i},t.x,t.y,!0)}arrive(e,t){return this.gap(e,t)<=Jh||this.walkTo(e,t)&&this.gap(e,t)<=1.45}separate(){for(let e of this.units){if(e.inside||e.anim!==1&&e.anim!==0&&e.t==="villager")continue;let t=0,n=0,i=Ie[e.t].siege||e.t==="elephant"||e.t==="trader"?0.98:Ie[e.t].mounted?0.8:e.t==="villager"?0.58:0.82;if(this.near(e.x,e.y,1,(f)=>{if(f===e||e.order==="gather"&&f.order==="gather")return;let m=e.x-f.x,y=e.y-f.y,p=Math.hypot(m,y);if(p>=i)return;if(p<0.01)m=e.id*7%5-2.1,y=e.id*3%5-2.1,p=Math.hypot(m,y);let g=(i-p)*0.28;t+=m/p*g,n+=y/p*g}),!t&&!n)continue;let s=Math.hypot(t,n),r=Math.min(s,0.16)/s,a=e.x+t*r,o=e.y+n*r,l=this.pass(e.o),c=Math.floor(e.x),h=Math.floor(e.y),u=Math.floor(a),d=Math.floor(o);if(this.free(u,d,l)&&(c===u||h===d||this.free(c,d,l)&&this.free(u,h,l)))e.x=a,e.y=o}}hurt(e,t,n){if(e.k===2||e.k===3||e.hp<=0)return;let i=this.players[e.o];if(e.hp-=t,this.time-i.hurtAt>14&&n>=0)this.say(e.o,"alarm",Math.round(e.x),Math.round(e.y),e.k===0&&Ie[e.t].military?1:0);if(n>=0)i.hurtAt=this.time;if(e.hp<=0)this.kill(e,n)}strike(e,t,n,i){let s=this.players[t],r=n;if(e!=="building"){let a=Ie[e];r*=this.might(t)*(1+0.14*s.weapons)*(a.projectile==="arrow"?1+0.08*s.arrows:1)*(a.siege?1+0.3*s.siege:1),r*=Fa(s.mod,"dmg",e),r*=i.k===1?a.bonus.building??1:i.k===0?a.bonus[i.t]??(e==="ram"?0.2:1):1}if(i.k===0){let a=Ie[i.t];if(r-=e==="building"||Ie[e].projectile==="arrow"?a.pierce:a.armor,a.military)r*=1-0.1*this.players[i.o].armor}return Math.max(1,r)}shoot(e,t,n,i,s,r){let a=Math.hypot(n.x-t.x,n.y-t.y),o=r===1?0.5+a*0.11:0.12+a*0.055;this.shots.push({at:this.time+o,from:t.id,o:t.o,ut:e,target:n.id,x:n.x,y:n.y,dmg:i,splash:s}),this.events.push({to:-1,see:!0,d:["shot",t.x,t.y,n.x,n.y,r,o]})}fight(e,t){let n=Ie[e.t],i=this.gap(e,t),s=n.projectile?this.reach(e.t,e.o):0.85+n.range;if(i<=s){if(e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=6,e.cd<=0)if(e.cd=n.cd,n.projectile)this.shoot(e.t,e,t,n.atk,n.splash??0,n.projectile==="boulder"?1:0);else{if(n.splash&&t.k===0)this.near(t.x,t.y,n.splash,(r)=>{if(r!==t&&r.hp>0&&this.enemy(e.o,r.o)&&Math.hypot(r.x-t.x,r.y-t.y)<=n.splash)this.hurt(r,this.strike(e.t,e.o,n.atk*0.5,r),e.o)});this.hurt(t,this.strike(e.t,e.o,n.atk,t),e.o)}}else if(this.walkTo(e,t)&&this.gap(e,t)>s+0.6){if(e.breach===t.id){e.breach=0;return}if(e.order==="attack")this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;else e.target=0}}kill(e,t,n=!1){if(!this.ents.has(e.id))return;e.hp=0,this.ents.delete(e.id);let i=this.players[e.o];if(t>=0&&t!==e.o)this.players[t].stats.kills++,i.stats.lost++;if(e.k===0){this.units.splice(this.units.indexOf(e),1),this.events.push({to:-1,see:!0,d:["die",e.t,e.x,e.y,e.o]});return}this.buildings.splice(this.buildings.indexOf(e),1);let s=this.map.size;for(let r=e.ty;r<e.ty+e.size;r++)for(let a=e.tx;a<e.tx+e.size;a++)if(this.occ[r*s+a]===e.id)this.occ[r*s+a]=0,this.block[r*s+a]=0;for(let r of e.queue)this.pay(i,r.u?zn(r.u,i.mod):Ui(r.tech,this.techLevel(i,r.tech),i.mod),-1);for(let r of this.units)if(r.inside===e.id)this.release(r);if(!n)this.events.push({to:-1,see:!0,d:["fall",e.t,e.x,e.y,e.size]});if(e.t==="wonder"&&e.prog>=1)this.say(-1,"news",`Der Weihnachtsbaum von ${i.name} ist gefallen!`);if(e.t==="tc"&&i.alive&&!this.buildings.some((r)=>r.o===e.o&&r.t==="tc"&&r.prog>=1))this.defeat(i,t)}defeat(e,t=-1){if(!e.alive)return;e.alive=!1,this.say(-1,"news",t>=0?`${this.players[t].name} hat ${e.name} besiegt!`:`${e.name} hat aufgegeben`),this.say(e.i,"lost",0);for(let i of[...this.units,...this.buildings])if(i.o===e.i)this.kill(i,-1);let n=new Set(this.players.filter((i)=>i.alive).map((i)=>i.team));if(n.size<=1)this.win([...n][0]??e.team,"Alle gegnerischen Rathäuser sind gefallen")}win(e,t){if(this.winner>=0)return;this.winner=e,this.winReason=t,this.say(-1,"win",e,t)}stepUnit(e){if(e.cd>0)e.cd-=Li*this.mv;if(e.inside){if(e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+e.mhp*0.015*Li);return}let t=Ie[e.t];if(e.anim=0,e.breach){let n=this.building(e.breach);if(!n||!this.enemy(e.o,n.o)||e.order!=="amove"&&e.order!=="attack")e.breach=0,e.path=null,e.px=-1;else{if(e.order==="amove"&&(this.tick+e.id)%4===0){let s=this.acquire(e,t.projectile?this.reach(e.t,e.o):2.2);e.target=s?.k===0?s.id:0}let i=e.order==="amove"&&e.target?this.unit(e.target):void 0;this.fight(e,i&&this.gap(e,i)<=(t.projectile?this.reach(e.t,e.o):0.85+t.range)?i:n);return}}switch(e.order){case"move":if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break;case"amove":{if((this.tick+e.id)%4===0||e.target&&!this.ents.has(e.target))e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0;if(n)this.fight(e,n);else if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break}case"attack":{let n=this.ents.get(e.target),i=n&&(n.k===1||this.vis[e.o][(n.y|0)*this.map.size+(n.x|0)]);if(n&&i)this.fight(e,n);else this.setOrder(e,t.military?"amove":"idle"),e.gx=e.hx=e.x,e.gy=e.hy=e.y;break}case"idle":{if(e.t==="healer"){this.stepHeal(e);break}if(!t.military||e.t==="scout")break;if((this.tick+e.id)%5===0)e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0,i=Math.hypot(e.x-e.hx,e.y-e.hy);if(n&&e.hold&&this.gap(e,n)>(t.projectile?this.reach(e.t,e.o):0.85+t.range)){e.target=0;break}if(n&&i<11)this.fight(e,n);else if(i>1.6){let{hx:s,hy:r}=e;this.setOrder(e,i>6?"move":"amove"),e.gx=s,e.gy=r}break}case"gather":this.stepGather(e);break;case"build":this.stepBuild(e);break;case"trade":this.stepTrade(e);break;case"shelter":{let n=this.building(e.target);if(!n){this.release(e);break}if(this.arrive(e,n)){if(n.held<(ke[n.t].hold??0))n.held++,e.inside=n.id,e.path=null;else if(e.t!=="villager")this.say(e.o,"warn","Hier ist kein Platz mehr"),this.release(e)}break}}}stepHeal(e){if(!e.target||(this.tick+e.id)%6===0){let i=0,s=1e9;this.near(e.x,e.y,9,(r)=>{if(r===e||!this.ally(e.o,r.o)||r.hp>=r.mhp*0.97||Ie[r.t].siege)return;let a=Math.hypot(r.x-e.x,r.y-e.y),o=a+r.hp/r.mhp*6+(Ie[r.t].military?0:4);if(a<9&&o<s)s=o,i=r.id}),e.target=i}let t=e.target?this.unit(e.target):void 0,n=Math.hypot(e.x-e.hx,e.y-e.hy);if(!t||t.inside||t.hp>=t.mhp||n>12){if(e.target=0,n>1.6){let{hx:i,hy:s}=e;this.setOrder(e,"move"),e.gx=i,e.gy=s}return}if(this.gap(e,t)>Ie.healer.range){this.walkTo(e,t);return}if(e.path=null,e.px=-1,e.anim=6,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.cd>0)return;e.cd=Ie.healer.cd,t.hp=Math.min(t.mhp,t.hp+Ie.healer.atk*this.might(e.o)*(1+this.players[e.o].medicine)*this.players[e.o].mod.heal),this.events.push({to:-1,see:!0,d:["heal",0,t.x,t.y]})}spot(e){let t=Math.floor(e.gx),n=Math.floor(e.gy);return{x0:t,y0:n,x1:t,y1:n}}stepGather(e){let t=this.players[e.o];if(e.back){let l=this.nearestOwn(e.o,e.x,e.y,(c)=>!!ke[c.t].drop&&c.prog>=1);if(!l){this.setOrder(e,"idle");return}if(this.arrive(e,l))t[e.ck]+=e.carry,t.stats.gathered+=e.carry,e.carry=0,e.back=!1,e.path=null,e.px=-1;else return}let n=this.ents.get(e.target);if(!n||n.k===1&&(n.t!=="farm"||n.o!==e.o)||n.k===0||n.k===3||n.workers>this.slots(n)&&this.gap(e,n)>1.2){let l=e.job;if(!l){this.setOrder(e,"idle");return}let c=this.findNode(l,e.x,e.y,13,e.o)??(l==="food"?this.findFarm(e):null);if(c)e.target=c.id,c.workers++,e.path=null,e.px=-1,n=c;else if(e.carry>0){e.back=!0,e.target=0;return}else if(!this.assignJob(e,l)){this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;return}else return}let s=n,r=s.k===2?Di[s.t].kind:"food";if((s.k===1?Math.max(Math.abs(e.x-s.x),Math.abs(e.y-s.y))-0.9:this.gap(e,s)-Jh)>0){if(!this.walkTo(e,s))return;if(s.k===1||this.gap(e,s)>1.45){if(this.gap(e,s)>1.1)e.target=0;return}}if(e.path=null,e.px=-1,e.ck!==r)e.ck=r,e.carry=0;e.dir=s.k===1?e.dir+0.012:Math.atan2(s.y-e.y,s.x-e.x),e.anim=s.k===1||s.t==="bush"?3:s.t==="tree"?2:4;let o=(s.k===1?Tl.farm:Tl[r])*(1+0.15*t.tools)*(s.k===1?(1+0.2*t.plough)*t.mod.farm:t.mod[r])*this.eco*Li;if(e.carry+=o,s.k===2){if(s.amt-=o,s.amt<=0)this.removeNode(s)}if(e.carry>=this.carryCap(e.o))e.carry=this.carryCap(e.o),e.back=!0}removeNode(e){this.ents.delete(e.id),this.nodes.splice(this.nodes.indexOf(e),1);let t=e.ty*this.map.size+e.tx;this.occ[t]=0,this.block[t]=0,this.gone.push(e.id)}stepBuild(e){let t=this.building(e.target);if(!t||t.prog>=1&&t.hp>=t.mhp){this.afterBuild(e,t);return}if(this.gap(e,t)>Jh){if(!this.walkTo(e,t))return;if(this.gap(e,t)>1.45){this.afterBuild(e,void 0);return}}e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=5,t.builders++;let n=(t.builders===1?1:0.6)*this.players[t.o].mod.build*this.eco*Li/ke[t.t].time;if(t.prog<1){if(t.prog+=n,t.hp=Math.min(t.mhp,t.hp+t.mhp*0.9*n),t.prog>=1)this.complete(t)}else t.hp=Math.min(t.mhp,t.hp+t.mhp*n*0.7)}complete(e){if(e.prog=1,e.since=this.time,e.t==="wall"||e.t==="gate")this.shut(e);if(e.t!=="wall")this.say(e.o,"built",e.t,e.x,e.y);if(e.t==="wonder")this.say(-1,"wonder",e.o,e.x,e.y)}afterBuild(e,t){let{saved:n,savedJob:i}=e,s=t?.x??e.x,r=t?.y??e.y;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,e.saved=0,e.savedJob=null,t?.t==="farm"&&t.workers===0){t.workers++,e.order="gather",e.target=t.id,e.job="food";return}let a=this.nextSite(e,this.buildings.filter((o)=>o.o===e.o&&o.prog<1&&Math.hypot(o.x-s,o.y-r)<(o.t==="wall"||o.t==="gate"?34:12)));if(a){e.order="build",e.target=a.id,e.saved=n,e.savedJob=i;return}if(t&&(t.t==="depot"||t.t==="tc")){let o=null,l=8;for(let c of["gold","wood","food"]){let h=this.findNode(c,t.x,t.y,l,e.o);if(h)o=h,l=Math.hypot(h.x-t.x,h.y-t.y)}if(o){o.workers++,e.order="gather",e.target=o.id,e.job=Di[o.t].kind;return}}if(i)e.order="gather",e.target=n,e.job=i}stepBuilding(e){let t=ke[e.t],n=this.players[e.o];if(e.builders=0,e.prog<1)return;if(t.atk&&t.range){if(e.cd-=Li,e.cd<=0){let s=t.range+n.arrows*0.5+(e.t==="tower"?n.towers*0.6:0),r=null,a=s+e.size/2;if(this.near(e.x,e.y,a,(o)=>{if(!this.enemy(e.o,o.o))return;let l=Math.hypot(o.x-e.x,o.y-e.y);if(l<a)a=l,r=o}),r){e.cd=1.7;let o=1+(e.t==="tower"?e.held:e.t==="castle"?2+Math.floor(e.held/2):Math.min(6,Math.floor(e.held/2))),l=t.atk+n.age+n.arrows*1.5+(e.t==="tower"?zu[n.towers]:0);for(let c=0;c<o;c++)this.shoot("building",{id:e.id,x:e.x,y:e.y,o:e.o},r,l,0,0)}else e.cd=0.3}}if(!e.queue.length&&e.auto&&this.canPay(n,zn(e.auto,n.mod))&&n.age>=Qn(e.auto,n.faction)&&n.pop<n.cap){let s=Ie[e.auto];this.pay(n,zn(e.auto,n.mod)),e.queue.push({u:e.auto,left:s.time,total:s.time})}if(e.t==="tc"&&this.tick%200===0&&n.food<Ie.villager.cost.food&&!e.queue.length&&!this.units.some((s)=>s.o===e.o&&s.t==="villager"))this.spawn(e,"villager"),this.say(e.o,"news","Ein Flüchtling schließt sich deinem Dorf an");let i=e.queue[0];if(!i)return;if(i.left>0)i.left-=Li*this.eco*(i.u&&Ie[i.u].military?n.mod.train:1);if(i.left>0)return;if(i.u){if(n.pop+Ie[i.u].pop>n.cap){if(this.tick%100===0)this.say(e.o,"warn",n.cap>=Fs?"Höchstgrenze erreicht":"Kein Platz mehr: Baue Häuser!");return}this.spawn(e,i.u)}else if(i.tech)if(i.tech==="age"){if(n.age++,i.path)n.path.push(i.path),n.mod=Er(n.faction,n.path),this.say(e.o,"path",i.path);this.refit(e.o),this.say(-1,"age",e.o,n.age,`${n.name} erreicht die ${xn[n.age]}`)}else{n[i.tech]++,this.refit(e.o);let s=Yt[i.tech].names?.[n[i.tech]-1];this.say(e.o,"tech",s?`Fertig: ${s}`:`${Yt[i.tech].name} verbessert`,i.tech)}e.queue.shift()}spawn(e,t){let n=e.rally?.x??this.map.size/2,i=e.rally?.y??this.map.size/2,s=Math.atan2(i-e.y,n-e.x),r=this.addUnit(t,e.o,e.x+Math.cos(s)*(e.size*0.72+0.4),e.y+Math.sin(s)*(e.size*0.72+0.4));if(this.players[e.o].pop+=Ie[t].pop,t==="trader"){r.home=e.id,this.startTrade(r);return}if(t==="villager"&&e.rallyRes){this.assignJob(r,e.rallyRes);return}if(e.rally){let a=e.rally.n?this.ents.get(e.rally.n):void 0;if(a)this.orderTarget(e.o,[r],a.id);else if(e.rally.n&&t==="villager"&&this.findNode("wood",e.rally.x,e.rally.y,6,e.o))this.orderTarget(e.o,[r],this.findNode("wood",e.rally.x,e.rally.y,6,e.o).id);else this.groupMove([r],e.rally.x+(this.rand()-0.5)*1.5,e.rally.y+(this.rand()-0.5)*1.5,!0)}}countPop(){for(let e of this.players)e.pop=0,e.cap=0;for(let e of this.units)this.players[e.o].pop+=Ie[e.t].pop;for(let e of this.buildings)if(e.prog>=1)this.players[e.o].cap+=ke[e.t].pop??0;for(let e of this.players)e.cap=Math.min(Fs,e.cap)}vision(){let e=this.map.size,t=new Map;this.players.forEach((i,s)=>{let r=t.get(i.team);if(r!==void 0)this.vis[s]=this.vis[r],this.explored[s]=this.explored[r];else t.set(i.team,s),this.vis[s].fill(0)});let n=(i,s,r,a)=>{let o=this.vis[i],l=this.explored[i],c=Math.max(0,Math.ceil(r-a-0.5)),h=Math.min(e-1,Math.floor(r+a-0.5));for(let u=c;u<=h;u++){let d=u+0.5-r,f=Math.sqrt(Math.max(0,a*a-d*d)),m=Math.max(0,Math.ceil(s-f-0.5)),y=Math.min(e-1,Math.floor(s+f-0.5));if(y>=m)o.fill(1,u*e+m,u*e+y+1),l.fill(1,u*e+m,u*e+y+1)}};for(let i of this.units)n(i.o,i.x,i.y,Ie[i.t].sight);for(let i of this.buildings)if(n(i.o,i.x,i.y,(i.prog<1?3:ke[i.t].sight)+i.size/2),i.t==="wonder"&&i.prog>=1)this.players.forEach((s,r)=>n(r,i.x,i.y,3))}dropGifts(){let e=this.map.size/2,t=this.rand()*6.28,n=this.players.length<=2?3:4;for(let i=0;i<n;i++){let s=3+this.rand()*this.map.size*0.13,r=t+i/n*6.28,a=this.nearestFree(e+Math.cos(r)*s,e+Math.sin(r)*s),o={k:3,id:this.nextId++,o:-1,x:a.x,y:a.y,until:this.time+Xu,hp:1};this.ents.set(o.id,o),this.gifts.push(o)}this.say(-1,"sleigh",e,e,t)}openGift(e,t){let n=this.players[t.o];n.stats.gifts++;let i=90+n.age*30,s=Math.floor(this.rand()*6),r;if(s===0)n.food+=i,r=`${i} Nahrung`;else if(s===1)n.wood+=i,r=`${i} Holz`;else if(s===2)n.gold+=i,r=`${i} Gold`;else if(s===3)n.food+=80,n.wood+=80,n.gold+=80,r="je 80 von allem";else if(s===4&&n.pop<Fs-2){let a=n.age>=3?"knight":"spear";for(let o=0;o<2;o++)this.addUnit(a,t.o,e.x+o*0.6,e.y);r=n.age>=3?"zwei Reitertrupps":"zwei Speertrupps"}else{for(let a of this.units)if(a.o===t.o)a.hp=a.mhp;n.gold+=60,r="Plätzchen: alle geheilt, dazu 60 Gold"}this.say(t.o,"gift",r,e.x,e.y);for(let a of this.players)if(a.i!==t.o)this.say(a.i,"chat",t.o,"hat ein Geschenk geschnappt")}step(){if(this.tick++,this.pathBudget=30,this.finder.work=0,this.winner>=0)return;if(this.peace&&this.tick===this.peace*un)this.say(-1,"peace");this.countWorkers(),this.rebucket();let e=[...this.units],t=this.tick*7%(e.length||1);for(let i=0;i<e.length;i++){let s=e[(i+t)%e.length];if(s.hp>0)this.stepUnit(s)}this.separate();for(let i of[...this.buildings])if(i.hp>0)this.stepBuilding(i);let n=this.time;if(this.shots.length){let i=this.shots.filter((s)=>s.at<=n);this.shots=this.shots.filter((s)=>s.at>n);for(let s of i){let r=this.ents.get(s.target);if(s.splash){let a=new Set;if(this.near(s.x,s.y,s.splash,(o)=>{if(this.enemy(s.o,o.o)&&Math.hypot(o.x-s.x,o.y-s.y)<=s.splash)a.add(o)}),r?.k===1)a.add(r);for(let o of a)this.hurt(o,this.strike(s.ut,s.o,s.dmg*(o.k===0?0.7:1),o),s.o)}else if(r&&(r.k===0||r.k===1)&&!(r.k===0&&r.inside))this.hurt(r,this.strike(s.ut,s.o,s.dmg,r),s.o)}}if(n>=this.nextGift)this.nextGift=n+Vu,this.dropGifts();for(let i of[...this.gifts]){let s=null;if(this.near(i.x,i.y,1,(r)=>{if(!s&&Math.hypot(r.x-i.x,r.y-i.y)<0.95)s=r}),s)this.openGift(i,s);if(s||n>i.until)this.gifts.splice(this.gifts.indexOf(i),1),this.ents.delete(i.id)}for(let i of this.buildings)if(i.t==="wonder"&&i.prog>=1&&n-i.since>=zs)this.win(this.players[i.o].team,`${this.players[i.o].name} hat den Weihnachtsbaum verteidigt`);if(this.tick%50===0)for(let i of["food","wood"])this.rates[i]+=(100-this.rates[i])*0.012;if(this.countPop(),this.tick%3===0)this.vision()}}var li=64,K_=13,Up=9,j_=5,Q_=8*un,eb=3*un,tb=Math.round(1.8*un);class jh{cut=null;field={n:0,seed:0,x:0,y:0,turn:0};brawl=0;get on(){return!!this.cut}reset(){this.cut=null,this.brawl=0}step(e){if(e.winner>=0)return this.reset();let t=[];for(let s of e.units){if(s.inside||s.anim!==6||s.t==="healer")continue;let r=e.ents.get(s.breach)??e.ents.get(s.target);if(r&&r.o>=0&&!e.ally(s.o,r.o))t.push({u:s,e:r})}this.brawl=t.length?this.brawl+1:0;let n=this.cut;if(!n){if(this.brawl>=j_)this.pick(e,t);return}let i=e.ents.get(n.id);if(i&&!i.inside){n.x=i.x,n.y=i.y;let s=t.find((a)=>a.u===i);if(s)n.fought=e.tick,n.foe=s.e.o;if(Math.hypot(i.x-this.field.x,i.y-this.field.y)>Up)this.move(i);let r=e.tick-n.fought;if((e.tick-n.since>Q_||r>un)&&t.length)this.pick(e,t);else if(r>eb)this.cut=null}else if(n.died||=e.tick,e.tick-n.died>tb){if(this.cut=null,t.length)this.pick(e,t,n)}}pick(e,t,n=this.cut){let i=null,s=-1/0;for(let o of t){if(o.u.id===n?.id)continue;let l=t.filter((u)=>Math.hypot(u.u.x-o.u.x,u.u.y-o.u.y)<8).length,c=Ie[o.u.t],h=Math.min(l,12)+(o.e.k===0?6:0)+(c.projectile?1:0)-(c.siege?4:0)-(c.military?0:3)+(n&&o.u.o!==n.o?5:0);if(h>s)s=h,i=o}if(!i){if(this.cut)this.cut.since=e.tick;return}let{u:r,e:a}=i;if(!n||Math.hypot(r.x-this.field.x,r.y-this.field.y)>Up)this.move(r);this.cut={id:r.id,o:r.o,foe:a.o,ut:r.t,x:r.x,y:r.y,since:e.tick,fought:e.tick,died:0}}move(e){this.field={n:this.field.n+1,seed:Math.random()*1e6|0,x:Math.floor(e.x),y:Math.floor(e.y),turn:Math.random()*4|0}}frame(e,t,n,i){let s=this.cut;if(!s)return null;let{n:r,seed:a,x:o,y:l,turn:c}=this.field,h=(m,y)=>{let p=m-o,g=y-l;for(let M=0;M<c;M++)[p,g]=[-g,p];return[p+li/2,g+li/2]},u=(m,y,p=K_)=>Math.hypot(m-s.x,y-s.y)<p,d=[];for(let m of e.units){if(m.inside||!u(m.x,m.y)||m.id!==s.id&&!i(m))continue;let y=[...t.get(m.id)],[p,g]=h(m.x,m.y);y[4]=Math.round(p*32),y[5]=Math.round(g*32),y[8]=(y[8]+c*16)%64,d.push(y)}for(let m of e.buildings){if(!u(m.x,m.y)||!i(m))continue;let y=[...t.get(m.id)],[p,g]=h(m.x,m.y),M=ke[m.t].size/2;y[4]=p-M,y[5]=g-M,d.push(y)}let f=[];for(let m of n){let y=m[0];if(y==="shot"){let[,p,g,M,v,..._]=m;if(u(p,g)||u(M,v))f.push([y,...h(p,g),...h(M,v),..._])}else if(y==="die"||y==="fall"||y==="heal"){let[,p,g,M,...v]=m;if(u(g,M))f.push([y,p,...h(g,M),...v])}}return{t:"fp",field:r,seed:a,mv:e.mv,hero:s.id,o:s.o,foe:s.foe,ut:s.ut,e:d,v:f}}}var nb=document.body;class Qh{scene;S;tv;canvas;open=!1;field=0;hero=0;ut="spear";at={x:0,z:0,yaw:0};head=null;dt=0;dead=0;hit=0;hitAt=0;lid=0;red;black;label;constructor(e,t,n,i){this.scene=e;this.S=t;this.tv=n;this.canvas=i;this.red=n.eyes.querySelector(".hit"),this.black=n.eyes.querySelector(".lid"),this.label=n.eyes.querySelector("p")}show(e){let{S:t,scene:n}=this,i=performance.now(),s=!this.open||e.field!==this.field;if(!this.open)this.open=!0,this.tv.eyes.prepend(this.canvas),n.u.uFogOn.value=0;if(s){this.field=e.field;let l=sb(e.seed),c="0".repeat(li*li),{players:h,stats:u,tick:d}=t;t.start({t:"start",mv:e.mv,peace:0,you:-1,size:li,terrain:c,nodes:l,starts:[],players:h,explored:"",seed:e.seed}),t.stats=u,t.tick=d,n.loadMap(li,c,[],l,e.seed)}let r=new Set(e.e.map((l)=>l[0])),a=[...t.units.keys(),...t.buildings.keys()].filter((l)=>!r.has(l)),o=s||a.some((l)=>t.buildings.has(l))||e.e.some((l)=>l[1]===1&&!ib(t,l));t.apply({t:"s",k:t.tick,e:e.e,r:a,n:[],v:[],b:[],pl:t.stats,pause:t.pause},i);for(let[l,c]of n.nodes){let h=c.x+0.5,u=c.y+0.5;if([...t.buildings.values()].some((d)=>Math.abs(d.x-h)<d.size/2+1&&Math.abs(d.y-u)<d.size/2+1)||[...t.units.values()].some((d)=>Math.hypot(d.tx-h,d.ty-u)<1.6))n.removeNode(l)}if(s||e.hero!==this.hero){this.hero=e.hero,this.ut=e.ut,this.dead=this.hit=0,this.lid=1;let l=t.units.get(e.hero),c=t.players[e.o],h=tn[c.color];if(l)this.at={x:l.x,z:l.y,yaw:l.dir};this.head=null,this.tv.eyes.style.setProperty("--c",h),this.label.textContent=`${Sr(this.ut,t.stats[e.o]?.[0]??1)} von ${c.name} gegen ${t.players[e.foe]?.name??"?"}`,this.place(1.2,0,0)}return o}event(e){let t=this.S.units.get(this.hero);if(e[0]!=="shot"||!t||Ie[this.ut].siege)return!1;let[,n,i,s,r,a,o]=e;if(Math.hypot(n-t.tx,i-t.ty)>0.05)return!1;return this.scene.shoot(n+Math.cos(t.dir)*0.5,i+Math.sin(t.dir)*0.5,s,r,a,o,(this.head?.up??1.2)-0.08),!0}hides(e){return this.open&&Math.hypot(e.x-this.at.x,e.y-this.at.z)<0.4}body(e,t,n,i){if(!this.open||e.id!==this.hero)return!1;let s=Math.atan2(Math.sin(e.dir-this.at.yaw),Math.cos(e.dir-this.at.yaw));this.at.yaw+=s*Math.min(1,this.dt*5),this.at.x=e.x,this.at.z=e.y;let r=this.scene.self(e.t,t,e.x,e.y,this.at.yaw,this.S.players[e.o].color,n,i),a=this.head??={...r},o=Math.min(1,this.dt*7);return a.ahead+=(r.ahead-a.ahead)*o,a.side+=(r.side-a.side)*o,a.up+=(r.up-a.up)*o,this.place(a.up,this.ut==="elephant"?-0.32:-0.2,0),!0}frame(e,t){if(!this.open)return;this.dt=t;let n=this.S.units.get(this.hero);if(n){if(n.hurt>this.hitAt+900)this.hitAt=n.hurt,this.hit=0.6,this.scene.shake=Math.max(this.scene.shake,0.18)}else{this.dead+=t;let i=Math.min(1,this.dead/0.7)**2,s=this.head?.up??1.2;if(this.hit=Math.max(this.hit,i*0.8),this.dead>0.8)this.lid=Math.min(1,(this.dead-0.8)/0.6);this.place(s+(0.22-s)*i,-0.2+i*0.25,i*1.15)}if(this.hit=Math.max(0,this.hit-t*2.2),!this.dead)this.lid=Math.max(0,this.lid-t*2.5);this.red.style.opacity=this.hit.toFixed(2),this.black.style.opacity=this.lid.toFixed(2)}close(){if(!this.open)return;this.S.units.clear(),this.open=!1,this.hero=0,nb.prepend(this.canvas),this.scene.look(null)}place(e,t,n){let{x:i,z:s,yaw:r}=this.at,a=(this.head?.ahead??0)+0.05,o=this.head?.side??0,l=Math.cos(r),c=Math.sin(r);this.scene.look({x:i+l*a-c*o,z:s+c*a+l*o,h:e,yaw:r,pitch:t,roll:n}),this.scene.placeCamera()}}function ib(e,t){let n=e.buildings.get(t[0]);return!!n&&n.tx===t[4]&&n.ty===t[5]&&n.lvl===t[10]&&Math.floor(n.prog*100+0.5)===t[7]}function sb(e){let t=e%2147483646+1,n=()=>(t=t*16807%2147483647)/2147483647,i=[],s=li/2;for(let r=1;r<li-1;r++)for(let a=1;a<li-1;a++){let o=Math.hypot(a-s,r-s),l=o<9?0:o<17?0.02:0.05+Math.min(0.3,(o-17)*0.025);if(n()<l)i.push([i.length+1,0,a,r])}return i}var _n={1:{every:60,idle:0.8,vils:8,maxAge:1,ageAt:17,maxArmy:0,firstRaid:1/0,rest:0,army:0,grow:0,towers:0,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},2:{every:45,idle:0.75,vils:12,maxAge:2,ageAt:17,maxArmy:6,firstRaid:900,rest:240,army:3,grow:1,towers:0,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},3:{every:36,idle:0.65,vils:18,maxAge:3,ageAt:15,maxArmy:12,firstRaid:760,rest:150,army:5,grow:2,towers:1,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},4:{every:30,idle:0.55,vils:24,maxAge:5,ageAt:17,maxArmy:1/0,firstRaid:640,rest:0,army:8,grow:3,towers:1,forge:!0,stables:!1,gifts:"scout",walls:!0,castle:!1,traders:2,counter:!1,wonder:!1},5:{every:14,idle:0.1,vils:34,maxAge:5,ageAt:17,maxArmy:1/0,firstRaid:520,rest:0,army:10,grow:5,towers:2,forge:!0,stables:!0,gifts:"army",walls:!0,castle:!0,traders:4,counter:!0,wonder:!0},6:{every:6,idle:0,vils:42,maxAge:5,ageAt:20,maxArmy:1/0,firstRaid:400,rest:0,army:11,grow:8,towers:2,forge:!0,stables:!0,gifts:"army",walls:!0,castle:!0,traders:6,counter:!0,wonder:!0}},eu=(e)=>e.t==="wall"||e.t==="gate";class Qo{g;i;level;wave=0;raiding=!1;raidStart=0;raidEnd=-1/0;target=-1;bellAt=0;scoutLeg=0;ringAt=0;constructor(e,t,n){this.g=e;this.i=t;this.level=n}step(){let e=_n[this.level],t=this.g,n=t.players[this.i];if(!n.alive||t.winner>=0||(t.tick+this.i*3)%e.every!==0)return;let i=t.units.filter((l)=>l.o===this.i),s=i.filter((l)=>l.t==="villager"&&!l.inside),r=i.filter((l)=>Ie[l.t].military&&l.t!=="scout"),a=t.buildings.filter((l)=>l.o===this.i),o=a.find((l)=>l.t==="tc"&&l.prog>=1);if(!o)return;this.economy(n,s,a,o,e.vils),this.build(n,s,a,o),this.train(n,s,r,a,e.vils),this.war(n,r,a,o,e),this.scout(i),this.gifts(r)}count(e,t,n=!1){return e.filter((i)=>i.t===t&&(!n||i.prog>=1)).length}economy(e,t,n,i,s){let r=this.g;r.countWorkers();let a={food:0,wood:0,gold:0};for(let h of t)if(h.order==="gather"&&h.job)a[h.job]++;let l={...e.age===1?{food:0.58,wood:0.38,gold:0.04}:e.age===2?{food:0.48,wood:0.3,gold:0.22}:{food:0.4,wood:0.27,gold:0.33}};for(let h of["food","wood","gold"])if(e[h]>550)l[h]*=0.45;let c=()=>{let h="food",u=-1e9;for(let d of["food","wood","gold"]){let f=l[d]*(t.length+1)-a[d]-Math.max(0,e[d]-500)/120;if(f>u)u=f,h=d}return h};for(let h of t){if(h.order!=="idle")continue;let u=n.find((f)=>f.prog<1&&!eu(f)&&f.workers+f.builders<2);if(u){r.command(this.i,{c:"target",ids:[h.id],id:u.id});continue}let d=c();if(a[d]++,!r.assignJob(h,d))r.assignJob(h,d==="wood"?"food":"wood")}if(r.tick%40<_n[this.level].every){let h=c(),u=["food","wood","gold"].filter((d)=>d!==h).sort((d,f)=>a[f]-l[f]*t.length-(a[d]-l[d]*t.length))[0];if(a[u]>l[u]*t.length+2){let d=t.find((f)=>f.job===u&&f.order==="gather"&&f.carry<2);if(d)r.assignJob(d,h)}}}place(e,t,n,i,s,r=1){let a=this.g,o=ke[e],l=a.players[this.i];if(l.age<o.age||!a.canPay(l,Zt(e,l.mod,l.walls)))return!1;let c=a.map.size,h=null,u=1e9;for(let m=Math.floor(t.y-s);m<=t.y+s;m++)for(let y=Math.floor(t.x-s);y<=t.x+s;y++){let p=y+o.size/2,g=m+o.size/2,M=Math.hypot(p-t.x,g-t.y);if(M<i||M>s||M+(y*7+m*13)%5*0.4>=u||!a.canPlace(this.i,e,y,m))continue;let v=!0;if(e!=="farm")for(let _=m-1;v&&_<=m+o.size;_++)for(let E=y-1;E<=y+o.size;E++){let S=a.occ[_*c+E];if(S&&(e!=="depot"||a.building(S))){v=!1;break}}if(!v)continue;u=M+(y*7+m*13)%5*0.4,h={x:y,y:m}}if(!h)return!1;let d=h,f=n.filter((m)=>m.order!=="build").sort((m,y)=>Math.hypot(m.x-d.x,m.y-d.y)-Math.hypot(y.x-d.x,y.y-d.y)).slice(0,r);if(!f.length)return!1;return a.command(this.i,{c:"place",ids:f.map((m)=>m.id),b:e,x:d.x,y:d.y}),!0}build(e,t,n,i){let s=this.g,r=n.filter((u)=>u.prog<1&&!eu(u));this.fence(e,t,n,i);for(let u of r)if(!s.units.some((d)=>d.o===this.i&&d.order==="build"&&d.target===u.id)){let d=t.filter((f)=>f.order!=="build").sort((f,m)=>Math.hypot(f.x-u.x,f.y-u.y)-Math.hypot(m.x-u.x,m.y-u.y))[0];if(d)s.command(this.i,{c:"target",ids:[d.id],id:u.id})}if(r.length>=3)return;let a=(u)=>this.count(n,u)>0,o=r.some((u)=>u.t==="house")?8:0;if(e.cap+o<Fs&&e.pop+4+Math.floor(e.pop/10)>e.cap+o){if(this.place("house",i,t,5,13))return}for(let u of["wood","gold","food"]){let d=t.filter((y)=>y.job===u&&y.order==="gather");if(d.length<3)continue;let m=d.map((y)=>s.node(y.target)).filter((y)=>!!y).filter((y)=>!n.some((p)=>ke[p.t].drop&&Math.hypot(p.x-y.x,p.y-y.y)<5.5+p.size/2));if(m.length>=3){if(this.place("depot",m[0],t,0,4.5))return}}let l=s.nodes.filter((u)=>Di[u.t].kind==="food"&&Math.hypot(u.x-i.x,u.y-i.y)<17).reduce((u,d)=>u+d.amt,0),c=t.filter((u)=>u.job==="food").length,h=this.count(n,"farm");if(l<700&&h<Math.min(16,c+1)&&r.filter((u)=>u.t==="farm").length<2){if(this.place("farm",i,t,3,9))return}if(e.pop>=12&&!a("barracks")){this.place("barracks",i,t,6,14,2);return}if(e.age>=2&&e.pop>=18&&!a("range")){this.place("range",i,t,6,15,2);return}if(e.age>=2&&e.pop>=20&&!a("smithy")){this.place("smithy",i,t,6,15);return}if(e.age>=2){if(e.age>=3&&!a("stable")){this.place("stable",i,t,6,16,2);return}let u=s.map.size/2,d=Math.atan2(u-i.y,u-i.x);if(e.age>=3&&_n[this.level].forge&&!a("workshop")){if(this.place("workshop",i,t,6,17,2))return}if(_n[this.level].traders&&!a("market")&&e.wood>320){if(this.place("market",i,t,7,13))return}if(e.age>=3&&_n[this.level].castle&&!a("temple")&&e.wood>320){if(this.place("temple",i,t,6,13))return}if(this.count(n,"tower")<_n[this.level].towers&&e.wood>200){if(this.place("tower",{x:i.x+Math.cos(d)*9,y:i.y+Math.sin(d)*9},t,0,5))return}if(e.wood>450&&this.count(n,"barracks")<2){if(this.place("barracks",i,t,6,17,2))return}if(e.age>=3&&e.wood>450&&this.count(n,"stable")<2&&_n[this.level].stables){if(this.place("stable",i,t,6,17,2))return}}if(e.age>=4){if(_n[this.level].castle&&!a("castle")){if(this.place("castle",i,t,6,22,4))return}if(_n[this.level].wonder&&e.age>=ks&&!a("wonder")&&s.time*s.eco>1150)this.place("wonder",i,t,6,24,6)}}fence(e,t,n,i){let s=this.g;if(!_n[this.level].walls||t.length<14)return;let r=n.filter((l)=>eu(l)&&l.prog<1),a=t.filter((l)=>l.order==="build"&&r.some((c)=>c.id===l.target)),o=t.filter((l)=>l.order!=="build"&&l.carry<5).sort((l,c)=>Math.hypot(l.x-i.x,l.y-i.y)-Math.hypot(c.x-i.x,c.y-i.y));if(r.length){if(a.length<2&&o.length){let l=o[0],c=r.sort((h,u)=>Math.hypot(h.x-l.x,h.y-l.y)-Math.hypot(u.x-l.x,u.y-l.y))[0];s.command(this.i,{c:"target",ids:[l.id],id:c.id})}return}if(e.age<2||this.raiding||e.wood<(this.ringAt?300:380)||this.ringAt&&s.time-this.ringAt<150||n.filter((l)=>l.t==="wall").length>Na*0.6)return;this.ringAt=s.time,s.command(this.i,{c:"ring",ids:o.slice(0,3).map((l)=>l.id)})}foes(){let e=this.g,t={horse:0,shot:0,foot:0},n=e.vis[this.i],i=e.map.size;for(let s of e.units){if(!Ie[s.t].military||s.t==="scout"||!e.enemy(this.i,s.o)||!n[(s.y|0)*i+(s.x|0)])continue;if(Ie[s.t].mounted||s.t==="elephant")t.horse++;else if(Ie[s.t].projectile==="arrow")t.shot++;else t.foot++}return t}choose(e,t,n){let i=(o)=>n.filter((l)=>l.t===o).length,s=_n[this.level].counter?this.foes():{horse:0,shot:0,foot:0},r=Math.max(s.horse,s.shot,s.foot),a=(o)=>t.age>=Qn(o,t.faction);switch(e.t){case"barracks":return!a("sword")||r>2&&s.horse===r||i("spear")<=i("sword")?"spear":"sword";case"range":return r>2&&s.shot===r?"skirm":a("crossbow")&&(s.horse>2||i("crossbow")<i("archer"))?"crossbow":"archer";case"stable":return ns("stable",t.faction).includes("elephant")&&a("elephant")&&i("elephant")*3<i("knight")+1?"elephant":a("horsearcher")&&i("horsearcher")*2<i("knight")?"horsearcher":"knight";case"workshop":return i("ram")<3?"ram":a("catapult")&&i("catapult")<4?"catapult":null;case"castle":return i("elephant")<6?"elephant":null;default:return null}}train(e,t,n,i,s){let r=this.g,a=_n[this.level];if(a.idle&&(r.tick*7+this.i*13)%100<a.idle*100)return;let o=r.units.filter((u)=>u.o===this.i&&u.t==="villager").length,l=Math.min([0,a.ageAt,22,25,28][e.age]??99,s-1),c=e.age<Math.min(a.maxAge,ks)&&o>=l&&!r.researching(this.i,"age")&&(n.length>=4||e.age===1),h=n.length+i.reduce((u,d)=>u+(d.t==="tc"?0:d.queue.length),0);for(let u of i){if(u.prog<1)continue;if(u.t==="tc"){if(c){let f=Bs(e.age+1,e.faction);r.command(this.i,{c:"tech",id:u.id,k:"age",path:f[(this.i+e.age+r.map.seed)%f.length]})}if(u.queue.length<1&&o<s&&e.food>=50&&!(c&&o>l+3))r.command(this.i,{c:"train",id:u.id,u:"villager"})}if(u.t!=="tc"&&!u.queue.length&&(!c||e.food>600))for(let f of Object.keys(Yt)){if(f==="age"||!Yt[f].at.includes(u.t)||f!=="tools"&&!a.forge||r.researching(this.i,f))continue;let m=r.techLevel(e,f),y=Yt[f].levels[m],p=f==="tools"||f==="plough"||f==="cart"||n.length>5;if(y&&e.age>=y.age&&p&&r.canPay(e,Ui(f,m,e.mod))){r.command(this.i,{c:"tech",id:u.id,k:f});break}}if(u.t==="market"){for(let m of["food","wood"])if(e[m]>900&&r.rates[m]>55)r.command(this.i,{c:"trade",r:m,buy:!1});else if(e[m]<60&&e.gold>600)r.command(this.i,{c:"trade",r:m,buy:!0});if(r.units.filter((m)=>m.o===this.i&&m.t==="trader").length<a.traders&&!c&&!u.queue.length&&e.pop<e.cap&&e.wood>250)r.command(this.i,{c:"train",id:u.id,u:"trader"})}if(u.t==="temple"&&!u.queue.length&&e.gold>250&&r.units.filter((f)=>f.o===this.i&&f.t==="healer").length<2)r.command(this.i,{c:"train",id:u.id,u:"healer"});if(!ke[u.t].trains||u.t==="tc"||u.t==="market"||u.t==="temple"||u.queue.length>=2||h>=a.maxArmy)continue;if(c&&n.length>=5&&e.food<900)continue;let d=this.choose(u,e,n);if(d&&e.age>=Qn(d,e.faction)&&e.pop<e.cap&&r.canPay(e,zn(d,e.mod)))r.command(this.i,{c:"train",id:u.id,u:d}),h++}}war(e,t,n,i,s){let r=this.g,a=null,o=0;for(let u of r.units){if(!r.enemy(this.i,u.o)||u.inside||!Ie[u.t].military||u.t==="scout")continue;if(!r.vis[this.i][(u.y|0)*r.map.size+(u.x|0)])continue;if(n.some((d)=>Math.hypot(d.x-u.x,d.y-u.y)<9)){if(a??=u,Math.hypot(i.x-u.x,i.y-u.y)<11)o++}}if(a&&!this.raiding){let u=t.filter((d)=>d.order==="idle").map((d)=>d.id);if(u.length)r.command(this.i,{c:"move",ids:u,x:a.x,y:a.y})}let l=o>=4&&t.length<o;if(!e.bell&&l&&r.time-this.bellAt>40)this.bellAt=r.time,r.command(this.i,{c:"bell"});else if(e.bell&&(!o||r.time-this.bellAt>30))this.bellAt=r.time,r.command(this.i,{c:"bell"});let c=r.buildings.find((u)=>u.t==="wonder"&&u.prog>=1&&r.enemy(this.i,u.o));if(c&&t.length>3){let u=t.filter((d)=>d.order==="idle"||d.order==="move").map((d)=>d.id);if(u.length)r.command(this.i,{c:"move",ids:u,x:c.x,y:c.y});return}let h=Math.min(34,s.maxArmy,s.army+this.wave*s.grow);if(!this.raiding&&r.time*r.eco>s.firstRaid&&r.time-this.raidEnd>=s.rest&&t.length>=h&&!a){let u=r.buildings.filter((d)=>d.t==="tc"&&r.enemy(this.i,d.o));if(!u.length)return;u.sort((d,f)=>Math.hypot(d.x-i.x,d.y-i.y)-Math.hypot(f.x-i.x,f.y-i.y)),this.target=u[this.wave%Math.min(2,u.length)].id,this.raiding=!0,this.raidStart=r.time,this.wave++}if(this.raiding){let u=r.building(this.target);if(!u)u=r.buildings.filter((m)=>m.t==="tc"&&r.enemy(this.i,m.o)).sort((m,y)=>Math.hypot(m.x-i.x,m.y-i.y)-Math.hypot(y.x-i.x,y.y-i.y))[0],this.target=u?.id??-1;if(!u||t.length<h*0.3||r.time-this.raidStart>(170+r.map.size*0.8)/r.mv){if(this.raiding=!1,this.raidEnd=r.time,t.length)r.command(this.i,{c:"retreat",ids:t.map((f)=>f.id)});return}let d=t.filter((f)=>f.order==="idle"&&!f.target);if(d.length){let f=d.filter((y)=>Math.hypot(y.x-u.x,y.y-u.y)<6),m=d.filter((y)=>!f.includes(y));if(f.length)r.command(this.i,{c:"target",ids:f.map((y)=>y.id),id:u.id});if(m.length)r.command(this.i,{c:"move",ids:m.map((y)=>y.id),x:u.x,y:u.y})}}else if(!a){let u=r.map.size/2,d=Math.atan2(u-i.y,u-i.x),f=i.x+Math.cos(d)*7,m=i.y+Math.sin(d)*7,y=t.filter((p)=>p.order==="idle"&&!p.target&&Math.hypot(p.x-f,p.y-m)>6).map((p)=>p.id);if(y.length)r.command(this.i,{c:"move",ids:y,x:f,y:m})}}scout(e){let t=this.g,n=e.find((h)=>h.t==="scout"&&h.order==="idle");if(!n)return;let i=t.gifts[0];if(i&&_n[this.level].gifts!=="none"){t.command(this.i,{c:"target",ids:[n.id],id:i.id});return}if(this.scoutLeg>14)return;let s=t.map.starts[this.i],r=this.scoutLeg++,a=r<7,o=a?14:t.map.size*0.25,l=r*0.95+this.i,c=a?s:{x:t.map.size/2,y:t.map.size/2};t.command(this.i,{c:"move",ids:[n.id],x:c.x+Math.cos(l)*o,y:c.y+Math.sin(l)*o})}gifts(e){let t=this.g;if(_n[this.level].gifts!=="army"||!t.gifts.length||this.raiding)return;let n=e.filter((s)=>s.order==="idle"&&!s.target);if(n.length<4)return;let i=t.gifts[(this.i+t.tick)%t.gifts.length];t.command(this.i,{c:"move",ids:n.slice(0,5).map((s)=>s.id),x:i.x,y:i.y})}}var tu=Object.keys(Ie),Zi=Object.keys(ke),Fp=["tree","bush","mine"],rb=25000,Op=5,ab=new Set(["chat","news","peace","age","sleigh","wonder","win"]),ob=16,lb=5;class nu{code;seats=[];clients=new Map;game=null;bots=[];paused=!1;pace=br;land=es;emptySince=Date.now();scenery=!1;standIns=new Map;met=[];spotted=new Set;open=!1;cam=new jh;constructor(e){this.code=e}join(e,t,n,i){this.emptySince=null;let s={pid:e,send:i,watch:n,known:new Map,synced:!1};this.clients.set(e,s);let r=this.seats.find((a)=>a.pid===e);if(r){if(r.on=!0,t)r.name=t}else if(!n&&!this.game){if(this.seats.length>=Mr){let a=this.seats.findIndex((o)=>o.bot);if(a>=0)this.seats.splice(a,1)}if(this.seats.length<Mr)r={pid:e,name:t||`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,faction:this.freeFaction(),on:!0,offAt:0},this.seats.push(r)}if(this.game)this.sync(s);this.lobby()}leave(e,t){let n=this.clients.get(e);if(!n||t&&n.send!==t)return;this.clients.delete(e);let i=this.seats.findIndex((s)=>s.pid===e);if(i>=0)this.seats[i].on=!1,this.seats[i].offAt=Date.now();if(this.clients.size===0)this.emptySince=Date.now();this.lobby()}freeColor(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.color===e))return e;return 0}freeTeam(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.team===e))return e;return 0}freeFaction(){let e=dn.map((t,n)=>n).filter((t)=>!this.seats.some((n)=>n.faction===t));return e[Math.random()*e.length|0]??0}boss(){return(this.seats.find((e)=>e.pid&&e.on)??this.seats.find((e)=>e.pid))?.pid??null}lobby(){let e=this.boss();for(let t of this.clients.values()){let n={t:"lobby",pace:this.pace,land:this.land,code:this.code,you:this.seats.findIndex((i)=>i.pid===t.pid),boss:t.pid===e,phase:this.game?"game":"lobby",seats:this.seats.map(({name:i,color:s,team:r,bot:a,faction:o,on:l})=>({name:i,color:s,team:r,bot:a,faction:o,on:l||a>0})),watchers:[...this.clients.values()].filter((i)=>i.watch).length};t.send(JSON.stringify(n))}}receive(e,t){let n;try{n=JSON.parse(t)}catch{return}if(!n||typeof n!=="object")return;let i=this.clients.get(e);if(!i)return;let s=this.seats.findIndex((a)=>a.pid===e),r=this.boss()===e;switch(n.t){case"ping":i.send(JSON.stringify({t:"pong",at:n.at}));return;case"cmd":if(this.game&&s>=0&&!this.paused&&n.cmd&&typeof n.cmd==="object")try{this.game.command(s,n.cmd)}catch(a){console.error("Ungültiger Befehl",a)}return;case"shout":if(s>=0&&Ar[Number(n.i)])this.game?.events.push({to:-1,d:["chat",s,Ar[Number(n.i)]]});return;case"pause":if(this.game&&s>=0&&this.game.winner<0)this.paused=!this.paused,this.game.events.push({to:-1,d:["chat",s,this.paused?"macht Pause":"spielt weiter"]}),this.flush();return;case"again":if(r&&this.game&&this.game.winner>=0)this.endGame();return}if(this.game)return;if(n.t==="me"&&s>=0){let a=this.seats[s];if(typeof n.name==="string"&&n.name.trim())a.name=n.name.trim().slice(0,14);if(dn[Number(n.faction)])a.faction=Number(n.faction);if(n.color==="next"){let o=a.color;do o=(o+1)%6;while(o!==a.color&&this.seats.some((l)=>l!==a&&l.color===o));a.color=o}if(n.team==="next")a.team=(a.team+1)%Math.max(2,this.seats.length)}if(r){let a=Number(n.i),o=this.seats[a];if(n.t==="pace")this.pace=(this.pace+1)%Ni.length;if(n.t==="land")this.land=(this.land+1)%di.length;if(n.t==="bot+"&&this.seats.length<Mr){let l=["Schneekönigin","Knecht Ruprecht","Nussknacker","Frau Holle","Krampus","Zimtstern"].filter((c)=>!this.seats.some((h)=>h.name===c));this.seats.push({pid:null,name:l[0]??"Computer",color:this.freeColor(),team:this.freeTeam(),bot:qu,faction:this.freeFaction(),on:!0,offAt:0})}else if(n.t==="bot"&&o?.bot)o.bot=o.bot%(Ba.length-1)+1;else if(n.t==="faction"&&o?.bot&&dn[Number(n.f)])o.faction=Number(n.f);else if(n.t==="kick"&&o&&o.pid!==e)this.seats.splice(a,1);else if(n.t==="team"&&o)o.team=(o.team+1)%Math.max(2,this.seats.length);else if(n.t==="start"){let l=this.start();if(l)i.send(JSON.stringify({t:"err",msg:l}));return}}this.lobby()}start(e=Math.random()*1e9|0){if(this.seats=this.seats.filter((t)=>t.bot||t.on),this.seats.length<2)return"Es fehlt ein Gegner. Füge einen Computer hinzu oder warte auf Mitspieler.";if(new Set(this.seats.map((t)=>t.team)).size<2)return"Alle sind im selben Team. Ändere mindestens ein Team.";this.game=new Kh(this.seats.map((t)=>({name:t.name,team:t.team,color:t.color,bot:t.bot,faction:t.faction})),e,this.pace,this.land),this.bots=this.seats.flatMap((t,n)=>t.bot?[new Qo(this.game,n,t.bot)]:[]),this.standIns.clear(),this.paused=!1,this.met=this.seats.map(()=>new Set),this.spotted.clear(),this.cam.reset(),this.open=!1;for(let t of this.clients.values())this.sync(t);return this.lobby(),null}endGame(){this.game=null,this.bots=[],this.seats=this.seats.filter((e)=>e.bot||e.on);for(let e of this.clients.values())if(e.known.clear(),e.synced=!1,!e.watch&&!this.seats.some((t)=>t.pid===e.pid)&&this.seats.length<Mr)this.seats.push({pid:e.pid,name:`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,faction:this.freeFaction(),on:!0,offAt:0});this.lobby()}sync(e){let t=this.game;e.known.clear(),e.synced=!0;let n=this.seats.findIndex((s)=>s.pid===e.pid);if(n<0&&!this.scenery)return this.screen(e,[]);let i={t:"start",mv:t.mv,peace:t.peace,you:n,size:t.map.size,seed:t.map.seed,terrain:t.map.terrain.join(""),starts:t.map.starts,nodes:t.nodes.map((s)=>[s.id,Fp.indexOf(s.t),s.tx,s.ty]),players:t.players.map(({name:s,color:r,team:a,bot:o,faction:l})=>({name:s,color:r,team:a,bot:o,faction:l})),explored:n>=0?t.explored[n].join(""):""};e.send(JSON.stringify(i))}tick(){let e=this.game;if(!e||this.paused)return;for(let n of this.bots)n.step();let t=Date.now();this.seats.forEach((n,i)=>{if(!n.pid)return;if(n.on)this.standIns.delete(i);else if(t-n.offAt>rb){let s=this.standIns.get(i);if(!s)s=new Qo(e,i,$u),this.standIns.set(i,s),e.events.push({to:-1,d:["news",`${n.name} ist weg, der Computer übernimmt`]});s.step()}}),e.step(),this.flush()}discover(){let e=this.game,t=e.map.size;e.players.forEach((s,r)=>{if(!s.alive)return;for(let a of e.buildings){if(e.ally(r,a.o)||this.met[r].has(a.o)&&this.spotted.has(a.id))continue;for(let o=a.ty;o<a.ty+a.size;o++)for(let l=a.tx;l<a.tx+a.size;l++)if(e.vis[r][o*t+l])this.met[r].add(a.o),this.spotted.add(a.id)}});let n=e.players.map((s,r)=>r).filter((s)=>e.players[s].alive),i=n.filter((s)=>this.seats[s].pid);this.open||=e.winner>=0||(i.length?i:n).every((s)=>n.every((r)=>e.ally(s,r)||this.met[s].has(r)))}screen(e,t){let n=this.game,i=n.buildings.find((r)=>r.t==="wonder"&&r.prog>=1),s={t:"tv",k:n.tick,pause:this.paused,size:n.map.size,open:this.open,fight:this.cam.on,v:t,b:[],a:[],players:n.players.map(({name:r,color:a,team:o,bot:l,faction:c})=>({name:r,color:a,team:o,bot:l,faction:c})),pl:this.stats(),met:this.seats.map((r,a)=>r.pid?[...this.met[a]]:null),wonder:i?[i.o,Math.max(0,Math.ceil(zs-(n.time-i.since)))]:null};if(this.open){let r=[...n.map.terrain].map(String);for(let l of n.nodes)r[l.ty*n.map.size+l.tx]=String(Fp.indexOf(l.t)+2);let a=r.join("");if(e.known.get("map")!==a)e.known.set("map",a),s.map=a;let o=n.buildings.filter((l)=>this.spotted.has(l.id));s.b=n.buildings.filter((l)=>n.winner>=0||o.some((c)=>c.o===l.o&&Math.hypot(c.x-l.x,c.y-l.y)<ob)).map((l)=>[Zi.indexOf(l.t),l.o,l.tx,l.ty,Math.floor(l.prog*100)]),s.a=this.troops()}e.send(JSON.stringify(s))}spied(e){let t=this.game;return t.winner>=0||t.players.some((n,i)=>n.alive&&!t.ally(i,e.o)&&t.vis[i][(e.y|0)*t.map.size+(e.x|0)]===1)}troops(){let e=this.game,t=[];for(let n of e.units){if(n.inside||n.t==="scout"||!Ie[n.t].military||!this.spied(n))continue;let i=t.filter((s)=>s.o===n.o&&s.list.some((r)=>Math.hypot(r.x-n.x,r.y-n.y)<lb));if(i.length)t=t.filter((s)=>!i.includes(s));t.push({id:Math.min(n.id,...i.map((s)=>s.id)),o:n.o,list:[n,...i.flatMap((s)=>s.list)]})}return t.map(({id:n,o:i,list:s})=>{let r=(c,h=s)=>h.reduce((u,d)=>u+c(d),0)/h.length,a=s.filter((c)=>c.anim===1),o=a.length*2>s.length?Math.atan2(r((c)=>Math.sin(c.dir),a),r((c)=>Math.cos(c.dir),a)):null,l=(c)=>Math.round(c*100)/100;return[n,i,l(r((c)=>c.x)),l(r((c)=>c.y)),s.length,o===null?-1:l((o+2*Math.PI)%(2*Math.PI)),s.some((c)=>c.anim===6)?1:0]})}stats(){return this.game.players.map((e)=>[e.age,e.alive?1:0,e.pop,Math.round(e.stats.gathered),e.stats.kills,e.stats.lost,e.stats.gifts])}flush(){let e=this.game;if(e.tick%Op===0||e.winner>=0)this.discover();let t=e.map.size,n=new Map,i=new Map;for(let c of e.units){if(c.inside)continue;let h=[c.id,0,tu.indexOf(c.t),c.o,Math.round(c.x*32),Math.round(c.y*32),Math.ceil(c.hp/c.mhp*100),c.anim,(Math.round(c.dir/6.2832*64)%64+64)%64,c.carry>=3?c.ck==="food"?1:c.ck==="wood"?2:3:0];i.set(c.id,h),n.set(c.id,h.join())}for(let c of e.buildings){let h=[c.id,1,Zi.indexOf(c.t),c.o,c.tx,c.ty,Math.ceil(c.hp/c.mhp*100),Math.floor(c.prog*100),e.players[c.o].age,c.queue.length?1:0,c.t==="tower"?e.players[c.o].towers:e.players[c.o].walls];i.set(c.id,h),n.set(c.id,h.join())}for(let c of e.gifts){let h=[c.id,3,0,-1,Math.round(c.x*32),Math.round(c.y*32)];i.set(c.id,h),n.set(c.id,h.join())}let{events:s,gone:r}=e;e.events=[],e.gone=[];let a=this.stats();if(!(!this.scenery&&[...this.clients.values()].some((c)=>c.synced&&!this.seats.some((h)=>h.pid===c.pid))))this.cam.reset();else if(!this.paused)this.cam.step(e);let l=this.cam.on?JSON.stringify(this.cam.frame(e,i,s.map((c)=>c.d),(c)=>c.k===0?this.spied(c):this.spotted.has(c.id))):"";for(let c of this.clients.values()){if(!c.synced)continue;let h=this.seats.findIndex((S)=>S.pid===c.pid);if(h<0&&!this.scenery){let S=s.filter((x)=>x.to===-1&&ab.has(x.d[0])).map((x)=>x.d);if(S.length||this.paused||e.tick%Op===0)this.screen(c,S);if(l)c.send(l);continue}let d=h<0||e.winner>=0||!e.players[h].alive?null:e.vis[h],f=[],m=[],y=(S,x)=>!d||d[(x|0)*t+(S|0)]===1,p=(S)=>{if(!d||e.ally(h,S.o))return!0;for(let x=S.ty;x<S.ty+S.size;x++)for(let b=S.tx;b<S.tx+S.size;b++)if(d[x*t+b])return!0;return!1},g=new Set,M=(S)=>{let x=String(S),b=n.get(S);if(g.add(x),c.known.get(x)!==b)c.known.set(x,b),f.push(i.get(S))};for(let S of e.units)if(!S.inside&&(e.ally(h,S.o)||y(S.x,S.y)))M(S.id);for(let S of e.gifts)M(S.id);for(let S of e.buildings)if(p(S))M(S.id);else if(c.known.has(String(S.id)))g.add(String(S.id));for(let[S,x]of c.known){if(g.has(S)||S[0]==="b")continue;let b=x.split(",");if(b[1]==="1"&&d){let R=ke[Zi[Number(b[2])]].size,P=!1;for(let N=0;N<R;N++)for(let B=0;B<R;B++)if(d[(Number(b[5])+N)*t+Number(b[4])+B])P=!0;if(!P)continue}c.known.delete(S),m.push(Number(S))}let v=[];if(h>=0)for(let S of e.buildings){if(S.o!==h)continue;let x=[S.id,S.queue.map((P)=>[P.u??P.tech,Math.round((1-P.left/P.total)*50)*2]),S.rally?[S.rally.x,S.rally.y]:0,S.rallyRes??0,S.auto??0,S.held],b="b"+S.id,R=JSON.stringify(x);if(c.known.get(b)!==R)c.known.set(b,R),v.push(x)}let _=h>=0?e.players[h]:null,E={t:"s",k:e.tick,e:f,r:m,n:r,b:v,pl:a,pause:this.paused,v:s.filter((S)=>(S.to===-1||S.to===h)&&(!S.see||y(Number(S.d[S.d[0]==="shot"?1:2]),Number(S.d[S.d[0]==="shot"?2:3]))||S.d[0]==="shot"&&y(Number(S.d[3]),Number(S.d[4])))).map((S)=>S.d),me:_?[Math.floor(_.food),Math.floor(_.wood),Math.floor(_.gold),_.pop,_.cap,_.age,_.bell?1:0,Math.round(e.rates.food),Math.round(e.rates.wood),_.path.reduce((S,x)=>S|1<<Tr.indexOf(x),0),...ts.map((S)=>_[S])]:void 0};c.send(JSON.stringify(E))}}}var el=1000/un;function cb(e,t){try{let n=localStorage.getItem(e);if(n)return n;let i=t();return localStorage.setItem(e,i),i}catch{return t()}}var hb=()=>Array.from({length:12},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),kp=cb("wr-pid",hb),iu=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join("");function Bp(e,t,n,i,s){let r=null,a=!1,o=0,l=()=>`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/winterreich?${new URLSearchParams({room:e,pid:n?"tv"+kp:kp,name:t,watch:n?"1":"0"})}`,c=()=>{if(clearTimeout(o),a)return;r=new WebSocket(l()),r.onopen=()=>s(!0),r.onmessage=(u)=>i(JSON.parse(u.data)),r.onclose=()=>{if(a)return;s(!1),o=setTimeout(c,1200)}},h=()=>{if(!document.hidden&&r&&r.readyState>1)c()};return document.addEventListener("visibilitychange",h),c(),{local:!1,send:(u)=>{if(r?.readyState===1)r.send(JSON.stringify(u))},close:()=>{a=!0,clearTimeout(o),document.removeEventListener("visibilitychange",h),r?.close()}}}function su(e,t,n){let i=new nu("SOLO");i.scenery=t,i.join("me",e,t,(a)=>n(JSON.parse(a)));let s=performance.now(),r=setInterval(()=>{let a=performance.now();if(a-s>1000)s=a-el;while(a-s>=el)s+=el,i.tick()},25);return{local:!0,host:i,send:(a)=>i.receive("me",JSON.stringify(a)),close:()=>clearInterval(r)}}var tl=new $e,zp=new ht,ub=new An,Hp=new Pn;class ci{pos=[];col=[];mat=[];part=[];add(e,t,n=0,i=0,s=0,r={}){let o=(e.index?e.toNonIndexed():e).getAttribute("position");Hp.set(...r.rot??[0,0,0]),zp.compose(new O(n,i,s),ub.setFromEuler(Hp),new O(...r.s??[1,1,1]));let l=new O;tl.set(t);let c=1;for(let h=0;h<o.count;h++){if(l.fromBufferAttribute(o,h).applyMatrix4(zp),r.jitter&&h%3===0)c=1+Math.sin(h*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(l.x,l.y,l.z),this.col.push(tl.r*c,tl.g*c,tl.b*c),this.mat.push(r.team??0,r.glow??0);let u=r.pivot??[0,0,0];this.part.push(u[0],u[1],u[2],r.part??0)}return this}box(e,t,n,i,s,r,a,o){return this.add(new $i(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new Yi(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new ea(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Ms(e,7,5),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new ta(e,0),t,n,i,s,r)}gable(e,t,n,i,s,r,a,o){let l=new ia([new ae(-t/2,0),new ae(t/2,0),new ae(0,n)]),c=new sa(l,{depth:e,bevelEnabled:!1});return c.translate(0,0,-e/2),c.rotateY(Math.PI/2),this.add(c,i,s,r,a,o)}roof(e,t,n,i,s,r,a,o=0,l=0.62){let c=[0,o?Math.PI/2:0,0];this.gable(e,t,n,i,s,r,a,{rot:c,team:1,jitter:0.14});let h=n*l;return this.gable(e+0.08,t*l+0.1,h+0.09,"#f7fbff",s,r+n-h,a,{rot:c}),this}walls(e,t,n,i,s,r,a,o="#5a3a22"){this.box(e,t,n,i,s,r+t/2,a);for(let l of[-1,1])for(let c of[-1,1])this.box(0.09,t,0.09,o,s+l*e/2,r+t/2,a+c*n/2);return this.box(e+0.06,0.08,n+0.06,o,s,r+t,a),this.box(e+0.05,0.07,n+0.05,o,s,r+t*0.45,a),this}window(e,t,n,i,s=0.2){return this.box(i==="x"?0.05:s,s*1.2,i==="x"?s:0.05,"#ffc85a",e,t,n,{glow:0.9}),this.box(i==="x"?0.09:s+0.08,0.05,i==="x"?s+0.08:0.09,"#f7fbff",e,t-s*0.68,n)}flag(e,t,n,i,s=1){return this.cyl(0.025,0.03,i,5,"#7a5836",e,t+i/2,n),this.box(0.42*s,0.26*s,0.03,"#ffffff",e+0.22*s,t+i-0.15*s,n,{team:1}),this.ball(0.045,"#f4c542",e,t+i,n)}build(){let e=new Rt;return e.setAttribute("position",new dt(this.pos,3)),e.setAttribute("color",new dt(this.col,3)),e.setAttribute("aMat",new dt(this.mat,2)),e.setAttribute("aPart",new dt(this.part,4)),e.computeVertexNormals(),e}}var db="#c99a78",Gp="#5e4128",fb="#33241a",ru="#e8eef7",pr="#c9973a";function nl(e,t,n,i,s,r){e.box(s,s*0.8,s,r,t,n+s*0.4,i).box(s*1.08,s*0.18,s*1.08,r,t,n+s*0.78,i),e.box(s*0.2,s*0.9,s*1.1,"#fff3cf",t,n+s*0.45,i).box(s*1.1,s*0.9,s*0.2,"#fff3cf",t,n+s*0.45,i);for(let a of[-1,1])e.ball(s*0.17,"#fff3cf",t+a*s*0.16,n+s*1,i,{s:[1.2,0.8,0.6]})}var Wp=()=>{let e=new ci;return nl(e,0,0,0,0.75,"#e0283f"),e};function Vp(){let e=new ci;for(let t of[-0.5,0.5])for(let n of[-0.5,0.5])e.box(0.03,1,0.03,"#b98d54",t,0.5,n);for(let t of[0.35,0.75])for(let n of[-0.5,0.5])e.box(1,0.02,0.03,"#a8753f",0,t,n).box(0.03,0.02,1,"#a8753f",n,t,0);for(let t of[-0.5,0.5])e.box(1.05,0.018,0.02,"#a8753f",0,0.5,t,{rot:[0,0,0.4]});return e}function Xp(){let e=new ci;e.box(1.5,0.45,0.85,"#c22338",-1.1,0.5,0).box(0.25,0.75,0.85,"#c22338",-1.8,0.8,0).box(0.2,0.3,0.85,"#c22338",-0.35,0.8,0,{rot:[0,0,-0.4]}),e.box(1.6,0.06,0.92,pr,-1.1,0.74,0);for(let t of[-0.36,0.36])e.box(2,0.06,0.07,pr,-1,0.1,t).box(0.06,0.24,0.05,pr,-0.6,0.2,t).box(0.06,0.24,0.05,pr,-1.6,0.2,t);nl(e,-1.55,0.72,0.18,0.4,"#2f8a55"),nl(e,-1.5,0.72,-0.2,0.36,"#2f6fe0"),e.ball(0.34,"#8f6238",-1.7,1.15,0),e.cyl(0.18,0.28,0.5,8,"#d3263b",-0.85,1,0).ball(0.18,db,-0.83,1.36,0).ball(0.17,ru,-0.75,1.25,0).cone(0.18,0.38,8,"#d3263b",-0.88,1.62,0,{rot:[0,0,0.3]}).cyl(0.2,0.2,0.07,8,ru,-0.84,1.45,0).ball(0.07,ru,-0.98,1.8,0);for(let[t,n]of[[0.8,0.28],[0.8,-0.28],[2,0.28],[2,-0.28]]){e.box(0.72,0.28,0.24,"#8b6240",t,0.75,n).box(0.16,0.36,0.15,"#8b6240",t+0.38,0.98,n,{rot:[0,0,-0.5]}).box(0.28,0.15,0.15,"#8b6240",t+0.54,1.12,n),e.box(0.1,0.3,0.26,"#d3263b",t+0.12,0.75,n);for(let i of[-1,1])e.box(0.03,0.32,0.03,"#caa777",t+0.45,1.34,n+i*0.09,{rot:[i*0.4,0,0.3]});e.box(0.09,0.36,0.09,"#8b6240",t+0.32,0.5,n,{rot:[0,0,0.9]}).box(0.09,0.36,0.09,"#8b6240",t-0.32,0.5,n,{rot:[0,0,-0.8]})}e.ball(0.07,"#ff3b3b",2.72,1.13,0.28,{glow:1.4});for(let t of[-0.12,0.12])e.box(2.6,0.02,0.02,fb,0.9,0.85,t);return e}function qp(){let e=new ci().cyl(0.03,0.04,2.1,6,Gp,0,1.05,0).box(0.05,0.05,0.62,Gp,0.03,1.98,0).ball(0.06,pr,0,2.13,0);for(let t=0;t<5;t++)e.box(0.03,0.2,0.5-(t===4?0.14:0),"#ffffff",0.06+Math.sin(t*1.1)*0.02,1.85-t*0.19,0,{team:1});for(let t=0;t<3;t++)e.box(0.04,0.09,0.09,pr,0.075,1.72-t*0.24,0,{rot:[0.78,0,0]});return e}function $p(e){let t=new ci,n=["#ff5a3c","#ffc24a","#ffe9b0","#ff8a3c"];for(let i=0;i<90;i++){let s=(i+0.5)/90,r=e*(0.1+s*0.82),a=e*0.165*(1-s)**0.8+0.05,o=i*2.39996;t.ball(0.075+i%3*0.02,n[i%4],Math.cos(o)*a,r,Math.sin(o)*a,{glow:1.8})}for(let i=0;i<5;i++){let s=i/5*6.283+1.57;t.cone(0.13,0.5,4,"#ffd76a",0,e+Math.sin(s)*0.22,Math.cos(s)*-0.22,{rot:[s-1.57,0,0],glow:2.2})}for(let[i,s,r,a]of[[1.25,1.1,0.42,"#8f1f2a"],[0.75,1.4,0.32,"#27406f"],[-1.2,1.15,0.38,"#2d5a3c"],[1.4,0.2,0.3,"#8a6a2a"]])nl(t,i,0,s,r,a);return t}function Yp(){let e=new ci().cyl(0.36,0.26,0.32,12,"#a9773f",0,0.16,0,{jitter:0.3}).cyl(0.38,0.38,0.05,12,"#6e4823",0,0.32,0);for(let t=0;t<13;t++)e.ball(0.11,t%3?"#c01f2b":"#e2473a",Math.cos(t*2.4)*0.075*Math.sqrt(t),0.42-t*0.006,Math.sin(t*2.4)*0.075*Math.sqrt(t),{glow:0.12});return e}function Zp(){let e=new ci;for(let[t,n]of[[0.11,-0.22],[0.11,0],[0.11,0.22],[0.3,-0.11],[0.3,0.11],[0.48,0]])e.cyl(0.11,0.11,0.85,8,"#6b4526",0,t,n,{rot:[0,0,Math.PI/2],jitter:0.25}).cyl(0.085,0.085,0.87,8,"#d6a566",0,t,n,{rot:[0,0,Math.PI/2]});return e}function Jp(){let e=new ci;for(let[t,n,i,s]of[[0,0.16,0,0.27],[0.3,0.12,0.1,0.18],[-0.28,0.12,0.14,0.2],[0.05,0.12,0.32,0.17],[0.06,0.4,0.02,0.18],[-0.16,0.3,0.2,0.13]])e.rock(s,"#f0a92a",t,n,i,{glow:0.22,jitter:0.3});return e}var Kp={tc:2.9,house:1.6,depot:1.8,farm:0.4,barracks:2,range:2,stable:1.8,workshop:1.9,smithy:1.9,tower:3.8,wonder:8.2,wall:1.7,gate:2.2,castle:3.2,market:1.9,temple:2.8};var pb=`
attribute vec2 aMat;
attribute vec4 aPart;
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke, Aktion (0..1, <0 = keine), Code (Werkzeug + 4*Traglast)
varying vec2 vMat;
varying float vBuild;
varying vec3 vWorld;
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
`,mb=`
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`,gb=`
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
`,cu=`
{
  vec2 cp = vWorld.xz * .045 + vec2(uTime * .012, uTime * .007);
  float cs = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * sin(cp.y * 2.3 + sin(cp.x * 1.3)) + .5 * sin(cp.x * 5.1 + cp.y * 3.7);
  gl_FragColor.rgb *= mix(vec3(.60, .66, .78), vec3(1.08, 1.05, 1.), smoothstep(-.75, .35, cs));
  float hz = smoothstep(26., 95., distance(vWorld, cameraPosition));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.36, .43, .55), hz * .6);
  if (uFogOn > .5) {
    float f = texture2D(uFog, vWorld.xz / uSize).r;
    float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
    vec3 c = gl_FragColor.rgb;
    c = mix(mix(vec3(dot(c, vec3(.3, .55, .15))), c, .45) * vec3(.33, .39, .52), c, lit);
    vec2 p = vWorld.xz * .16;
    float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
    cloud = mix(cloud, sin(p.x * 5.3 - uTime * .1 + cloud * 3.) * sin(p.y * 4.7 + cloud * 2.) * .5 + .5, .35);
    gl_FragColor.rgb = mix(mix(vec3(.018, .024, .036), vec3(.055, .068, .09), cloud), c, seen);
  }
}`,nm=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - g);
}`;function jp(e,t,n,i,s,r){let a=r?new ws({side:yn}):new aa({color:"#ffffff",specular:new $e(s.shine,s.shine,s.shine),shininess:34,side:yn}),o=e.models[t],l={uLo:{value:new O(...o.lo)},uExt:{value:new O(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:e.tex[n]},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
      uniform sampler2DArray uArr; uniform sampler2D uFog; uniform float uSize, uFogOn, uTime, uSnow, uClear;
      ${r?"":nm}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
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
        ${s.leaf?"normal = normalize(mix(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz, .62));":""}`).replace("#include <specularmap_fragment>","float specularStrength = .25 + lum;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+cu)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}function il(e,t,n){if(e==="spear")return t===1?"spear1":t<=3?(n?"captain":"spear")+t:"spear";if(e==="sword")return t<=2?"sword2":t===3?"sword3":"captain";if(e==="skirm")return t<=2?"skirm2":t===3?"skirm3":"skirm";if(e==="archer")return t<=2?"archer2":t===3?"archer3":"archer";if(e==="knight")return t<=3?"knight3":"knight";if(e==="scout")return t===2||t===3?"scout2":"scout";return e}function au(e,t,n,i,s=0){if(t==="wall"||t==="gate")return`w${s+1}_${t}`;if(t==="tower"&&s)return`t${s+1}_tower`;if(n<=3){let r=`a${n}_${t}`;if(t==="house"&&i%3===0&&e.models[r+"2"])return r+"2";if(e.models[r])return r}return t==="tc"?n>=5?"tc3":"tc1":t==="house"?i%3?"house1":"house2":t}var Qp=new Map;function em(e,t,n){let i=e.bones[t].image,s=(a,o,l)=>[0,1,2].map((c)=>{let h=(l*i.width+a*3+c)*4,u=(d)=>Rs.fromHalfFloat(i.data[h+d]);return u(0)*o[0]+u(1)*o[1]+u(2)*o[2]+u(3)}),r=Qp.get(t);if(!r){let{lo:a,hi:o}=e.models[t],l=new Map;for(let{g:h}of e.geo[t]){let u=h.getAttribute("position"),d=h.getAttribute("aInf").array;for(let f=0;f<u.count;f++){let m=d[f*4],y=l.get(m)??[0,0,0,0];for(let p=0;p<3;p++)y[p]+=a[p]+u.getComponent(f,p)*(o[p]-a[p]);y[3]++,l.set(m,y)}}let c=-1/0;for(let[h,u]of l){let d=[u[0]/u[3],u[1]/u[3],u[2]/u[3]],[f,m,y]=s(h,d,e.models[t].clips.idle[0]),p=u[3]===107||u[3]===190;if(!p&&(u[3]<90||Math.abs(f)>0.13||Math.abs(y)>0.1))continue;let g=m+(p?10:0);if(g>c)c=g,r={bone:h,at:d}}Qp.set(t,r??={bone:0,at:[0,1.1,0]})}return s(r.bone,r.at,n)}class ou{name;cap;n=0;meshes=[];index=[];isLow=!1;mat4;team;anim;constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new Ln(new Float32Array(n*3),3),this.anim=new Ln(new Float32Array(n*4),4),this.mat4=new Ln(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o=new ur(a,jp(e,t,r.arr,i,s,!1),1);o.instanceMatrix=this.mat4,o.customDepthMaterial=jp(e,t,r.arr,i,s,!0),o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.count=0,this.meshes.push(o),this.index.push({full:a.index,low:r.low})}}detail(e){if(e===this.isLow)return;this.isLow=e,this.meshes.forEach((t,n)=>{let i=this.index[n];t.geometry.setIndex(e&&i.low?i.low:i.full)})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,h=s,u=s){if(this.n>=this.cap)return;let d=this.mat4.array,f=this.n*16,m=Math.cos(i)*s,y=Math.sin(i)*s;d[f]=m/s*u,d[f+1]=0,d[f+2]=-y/s*u,d[f+3]=0,d[f+4]=0,d[f+5]=h,d[f+6]=0,d[f+7]=0,d[f+8]=y,d[f+9]=0,d[f+10]=m,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,1,1,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}shadows(e){for(let t of this.meshes)t.castShadow=e}}function sl(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uBuilding:{value:n.building?1:0}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+pb).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":mb)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+gb).replace("#include <color_vertex>",`vColor.rgb = mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x);
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+cu)},e.customProgramCacheKey=()=>JSON.stringify(n)}class lu{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new Ln(new Float32Array(t*3),3),this.anim=new Ln(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new ur(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,h=s,u=0){if(this.n>=this.cap)return;let d=this.mesh.instanceMatrix.array,f=this.n*16,m=Math.cos(i),y=Math.sin(i),p=Math.cos(u),g=Math.sin(u);d[f]=m*p*s,d[f+1]=g*s,d[f+2]=-y*p*s,d[f+3]=0,d[f+4]=-m*g*h,d[f+5]=p*h,d[f+6]=y*g*h,d[f+7]=0,d[f+8]=y*s,d[f+9]=0,d[f+10]=m*s,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var tm=700;class hu{canvas;renderer;scene=new Jr;camera=new fn(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uClear:{value:0}};a;models={};banner;ornaments;teams=tn.map((e)=>new $e(e));white=new $e("#ffffff");size=64;target=new O(32,0,32);dist=26;time=0;quality=2;root=null;sun;uMat;bMat;uDepth;bDepth;scaf;gift;sleigh;wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new O(-99,0,0);puffs=[];pGeo=new Rt;shots=[];snow;rings;ringN=0;bars;beams;pads;flight=null;yaw=Math.PI/4;shake=0;eye=null;sky;constructor(e){this.canvas=e;this.renderer=new Xh({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=lr,this.renderer.toneMapping=Gr,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fs,this.scene.background=new $e(0.03,0.04,0.055),this.scene.add(new la("#9fbbe8","#565a68",1.35)),this.sun=new ca("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target),this.uMat=new oa({vertexColors:!0}),this.bMat=new oa({vertexColors:!0}),this.uDepth=new ws,this.bDepth=new ws,sl(this.uMat,this.u,{}),sl(this.uDepth,this.u,{}),sl(this.bMat,this.u,{building:!0}),sl(this.bDepth,this.u,{building:!0}),this.scaf=this.batch(Vp().build(),60),this.gift=this.batch(Wp().build(),20),this.sleigh=this.batch(Xp().build(),1),this.banner=this.batch(qp().build(),200),this.ornaments=this.batch($p(8).build(),6);for(let[l,c]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(l,new At(new Float32Array(tm*c),c).setUsage(oh));let t=new vn({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),n=new Qr(this.pGeo,t);n.frustumCulled=!1,n.renderOrder=3,n.name="puffs",this.scene.add(n);let i=new Rt,s=new Float32Array(2700);for(let l=0;l<s.length;l++)s[l]=Math.random();i.setAttribute("position",new At(s,3));let r=new vn({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44}},vertexShader:"uniform float uT,uScale,uR; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*.5, -uT*(1.+q.z*.8), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Qr(i,r),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.sky=new on(new Ms(150,24,12),new vn({side:an,depthWrite:!1,vertexShader:"varying float vY; void main(){ vY=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying float vY; void main(){ vec3 c=mix(vec3(.62,.50,.46),vec3(.36,.43,.55),smoothstep(0.,.16,vY)); c=mix(c,vec3(.09,.14,.27),smoothstep(.12,.75,vY)); gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.sky.visible=!1,this.sky.renderOrder=-1,this.sky.frustumCulled=!1,this.scene.add(this.sky);let a=(l,c,h,u=!1)=>{let d=new ur(l,new jr({transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,side:yn,blending:u?Hr:ms}),h);return d.frustumCulled=!1,d.count=0,d.renderOrder=1,d.setColorAt(0,this.white),this.scene.add(d),d};this.rings=a(new ra(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.pads=a(new bs(0.94,0.94).rotateX(-Math.PI/2),0.5,40),this.beams=a(new Yi(0.28,0.5,9,10,1,!0).translate(0,4.5,0),0.34,20);let o=new Vo;o.setAttribute("position",new dt([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iPos",new Ln(new Float32Array(1200),4)),o.setAttribute("iBar",new Ln(new Float32Array(600),2)),this.bars=new on(o,new vn({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a=e;let t=(a,o,l)=>{let c=new ou(e,a,o,this.u,l);this.models[a]=c;for(let h of c.meshes)this.scene.add(h)},n={skin:!0,snow:0,relief:0,shine:0.16};for(let a of["villager","villagerF","villager2","villagerF2","villager3","villagerF3","captain","captain2","captain3","healer"])t(a,420,n);for(let a of["spear","archer","spear1","spear2","spear3","archer2","archer3","sword2","sword3","skirm","skirm2","skirm3","crossbow"])t(a,600,n);for(let a of["knight","scout","knight3","scout2","horsearcher"])t(a,260,n);t("elephant",90,n),t("trader",90,n),t("ram",80,{...n,shine:0.05}),t("catapult",80,{...n,shine:0.05});let i={skin:!1,snow:0.92,relief:0.05,build:!0,shine:0.04};for(let a of["tc1","tc3","house1","house2","depot","barracks","range","stable","workshop","smithy","tower","t2_tower","t3_tower","castle","market","temple"])t(a,90,i);for(let a of[1,2,3]){let o={...i,snow:a===1?0.35:0.8};t(`w${a}_wall`,1200,o),t(`w${a}_post`,500,o),t(`w${a}_gate`,40,o),t(`w${a}_gate_open`,40,o)}for(let a in e.models)if(/^a[123]_/.test(a))t(a,90,{...i,snow:0.8});t("farm",120,{...i,snow:0.25,relief:0});let s={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let a of["tree0","tree1","tree2"])t(a,a==="tree2"?700:1500,s);t("bush",160,{...s,snow:0.5});let r={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let a of["mine1","mine2"])t(a,120,{...r,snow:0.05,ore:!0});for(let a of["rock1","rock2"])t(a,200,r);t("arrow",400,{...r,snow:0,relief:0}),t("stone",40,{...r,snow:0.2})}batch(e,t,n=!1){let i=new lu(e,t,n?this.bMat:this.uMat,n?this.bDepth:this.uDepth);return this.scene.add(i.mesh),i}loadMap(e,t,n,i,s){if(this.size=e,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((p)=>{if(p instanceof on)p.geometry.dispose()});this.root=new Hi,this.scene.add(this.root),this.puffs=[],this.shots=[],this.flight=null;let r=this.pad,a=e+r*2+1;this.hs=a,this.h=new Float32Array(a*a);let o=(p,g)=>p>=0&&g>=0&&p<e&&g<e&&t[g*e+p]==="1";for(let p=0;p<a;p++)for(let g=0;g<a;g++){let M=g-r,v=p-r,_=$n(M/10,v/10,s+40)*1.9+$n(M/3.5,v/3.5,s+41)*0.32;for(let R of n){let P=Math.hypot(M-R.x,v-R.y);if(P<9)_=0.95+(_-0.95)*Math.max(0,Math.min(1,(P-4)/5))}let E=0;for(let[R,P]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(M+R,v+P))E++;if(E)_=E===4?0.02:0.3;let S=Math.max(0,-M,-v,M-e,v-e),x=Math.max(-M,-v,0)>=Math.max(M-e,v-e,0)?1.25:0.42,b=0.35+$n(M/4.2,v/4.2,s+3)*1.1+Math.abs($n(M/1.7,v/1.7,s+4)-0.5)*0.7;this.h[p*a+g]=_+(S>1?Math.min(9,(S-1)*0.8)*b*x:0)}let l=new Float32Array(e*e);for(let[,p,g,M]of i)if(p===0){for(let v=-2;v<=2;v++)for(let _=-2;_<=2;_++)if(g+_>=0&&M+v>=0&&g+_<e&&M+v<e)l[(M+v)*e+g+_]+=0.16/(1+Math.hypot(_,v))}let c=new Float32Array(a*a*3),h=new Float32Array(a*a*4),u=new Float32Array(a*a*4),d=[];for(let p=0;p<a;p++)for(let g=0;g<a;g++){let M=g-r,v=p-r,_=p*a+g;c[_*3]=M,c[_*3+1]=this.h[_],c[_*3+2]=v;let E=this.h[p*a+Math.min(a-1,g+1)]-this.h[p*a+Math.max(0,g-1)],S=this.h[Math.min(a-1,p+1)*a+g]-this.h[Math.max(0,p-1)*a+g],x=Math.hypot(E,S)/2,b=0;for(let[B,C]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(M+B,v+C))b++;let R=$n(M/5.5,v/5.5,s+22)*0.65+$n(M/2,v/2,s+23)*0.35,P=[1,0,0,0,0,0,0,0];if(P[1]=Math.max(0,Math.min(1.2,(R-0.56)*6)),P[2]=Math.max(0,Math.min(2.5,(x-0.42)*5)),M>=0&&v>=0&&M<e&&v<e)P[4]=Math.min(1.1,Math.max(0,l[v*e+M]-0.42)*1.5);if(b===4)P[0]=0.12,P[1]=P[4]=0,P[5]=1.6;else if(b)P[5]=0.55,P[6]=0.35;if(h.set(P.slice(0,4),_*4),u.set(P.slice(4),_*4),g<a-1&&p<a-1)d.push(_,_+a,_+1,_+1,_+a,_+a+1)}let f=new Rt;f.setAttribute("position",new At(c,3)),f.setAttribute("wA",new At(h,4)),f.setAttribute("wB",new At(u,4)),f.setIndex(d),f.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let p of n)this.tread(p.x,p.y,4.6,230);this.wearTex?.dispose(),this.wearTex=new Ei(this.wear,e,e,qr),this.wearTex.magFilter=this.wearTex.minFilter=Jt,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex;let m=new on(f,this.groundMaterial());m.receiveShadow=!0,this.root.add(m),this.stones=[];let y=new Set(i.map(([,,p,g])=>g*e+p));for(let p=0;p<e*1.6;p++){let g=(_)=>$n(p*13.7+_*31.1,_*7.3+p*0.91,s+77),M=g(1)*e*1.3-e*0.15,v=g(2)*e*1.3-e*0.15;if(y.has((v|0)*e+(M|0))||o(M|0,v|0)||n.some((_)=>Math.hypot(_.x-M,_.y-v)<7))continue;this.stones.push({x:M,y:v,r:g(3)*6.3,k:p})}this.nodes.clear();for(let[p,g,M,v]of i)this.nodes.set(p,{t:g,x:M,y:v});this.nodesDirty=!0,this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new Ei(new Uint8Array(e*e),e,e,qr),this.fogTex.magFilter=this.fogTex.minFilter=Jt,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(255,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}wearChanged(){if(this.wearTex)this.wearTex.needsUpdate=!0}groundMaterial(){let e=new aa({specular:new $e(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.tex.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; varying vec3 vWorld;
        uniform sampler2DArray uGround; uniform sampler2D uFog, uWear; uniform float uSize, uFogOn, uTime;
        float gLum, gIce;
        ${nm}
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
        diffuseColor.rgb *= alb;`).replace("#include <normal_fragment_maps>","normal = relief(-vViewPosition, normal, gLum, .075);").replace("#include <specularmap_fragment>","float specularStrength = .5 + gIce * 7.;").replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+cu)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}removeNode(e){let t=this.nodes.get(e);if(!t)return null;return this.nodes.delete(e),this.nodesDirty=!0,t}updateFog(e,t,n,i){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?0.5:0;if(s[l]!==c){let h=s[l];if(s[l]+=(c-h)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(h<0.02&&s[l]>=0.02)o=!0;r[l]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let c=(r*9301+49297)%233280/233280,h=(r*7219+3331)%104729/104729,u=this.height(o,l);if(a.t===0){let d=h<0.68?"tree0":h<0.78?"tree1":"tree2",f=0.72+c*0.42;n[d].add(o+(c-0.5)*0.5,u-0.05,l+(h-0.5)*0.5,c*6.28,f,s,1,1,0,r%7,f*(0.9+h*0.3))}else if(a.t===1)n.bush.add(o,u-0.03,l,c*6.28,1.05+h*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,u-0.04,l,c*6.28,0.95+h*0.25,s,1,1,0,0,1.25)}for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.4+r.k%7*0.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(e))this.models[e].begin();this.banner.begin(),this.ornaments.begin(),this.scaf.begin(),this.gift.begin(),this.big.length=0,this.ringN=0,this.padN=0,this.beamN=0,this.barN=0}padN=0;beamN=0;barN=0;mat4=new ht;inView(e,t,n=0){if(this.eye&&Math.hypot(e-this.eye.x,t-this.eye.z)<8)return!0;let i=this.v3.set(e,0.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-0.12&&i.y<s}crowd=0;troops=0;sortCrowd(){let e=this.troops,t=[[0,30,70],[34,80,150],[70,140,240]][this.quality],i=e>t[2]?3:e>t[1]?2:e>t[0]||this.dist>34?1:0;if(i>this.crowd||i<this.crowd&&e<t[this.crowd-1]*0.8)this.crowd=i;else if(this.crowd===1&&i===0&&this.dist<31&&e<=t[0])this.crowd=0;let s=this.dist>33||this.quality===0;for(let r in this.models){let a=!!this.a.models[r].clips,o=this.models[r];if(o.detail(a?this.crowd>(this.eye?1:0)||this.quality===0:s),a)o.shadows(this.crowd<(this.quality>1?3:2))}this.troops=0}unit(e,t,n,i,s,r,a,o,l,c){let h=(d,f,m,y,p,g)=>{let M=this.a.models[d].clips,[v,_]=M[o]??M.idle,E=((l+y)%1+1)%1*_,S=Math.floor(E);this.models[d].add(f,this.height(f,m),m,-g,p,this.teams[a],v+S,v+(S+1)%_,E-S,0)},u=n*0.618%1;if(this.troops++,this.crowd>1)c=Math.min(c,this.crowd>2?1:2);if(e==="villager")h((n%2?"villager":"villagerF")+(t===2||t===3?t:""),i,s,u,1.16+u*0.06,r);else if(Us[e]==="foot"||Us[e]==="shot"){let d=Math.cos(r),f=Math.sin(r),m=Us[e]==="foot"?[[0.24,0],[-0.19,0.31],[-0.19,-0.31]]:[[0.12,0.24],[0.12,-0.24],[-0.24,0]],y=this.quality===0||this.crowd>2;for(let p=0;p<Math.min(c,y?1:3);p++){let[g,M]=y?[0,0]:m[p],v=(n*7+p*13)%10*0.006;h(il(e,t,p===0),i+d*(g+v)-f*M,s+f*(g+v)+d*M,u+p*(o==="attack"?0.12:0.31),1.08+v,r+(v-0.03)*3)}}else h(il(e,t,!1),i,s,e==="catapult"||e==="ram"?0:u,1.1,r)}self(e,t,n,i,s,r,a,o){let c=e==="villager"?"villager"+(t===2||t===3?t:""):il(e,t,!0),h=this.a.models[c].clips,[u,d]=h[a]??h.idle,f=(o%1+1)%1*d,m=Math.floor(f);if(this.models[c].add(n,this.height(n,i),i,-s,1.12,this.teams[r],u+m,u+(m+1)%d,f-m,0),Ie[e].siege)return e==="ram"?{ahead:-1.1,side:0,up:2.5}:{ahead:-1.7,side:0.25,up:1.7};let y=em(this.a,c,u+m),p=em(this.a,c,u+(m+1)%d),g=f-m;return{ahead:(y[0]+(p[0]-y[0])*g)*1.12,side:(y[2]+(p[2]-y[2])*g)*1.12,up:(y[1]+(p[1]-y[1])*g)*1.12}}building(e,t,n,i,s,r,a=0,o=0){let l=ke[e].size,c=n+l/2,h=i+l/2,u=this.height(c,h),d=this.teams[s],f=Kp[e];if(e==="wonder"){let m=2.55*Math.max(0.12,r);if(this.big.push({x:c,y:u,z:h,s:m}),r>=1)this.ornaments.add(c,u,h,0,1,d);else this.scaf.add(c,u-0.1,h,0,l*0.8,this.white,0,0,-1,0,5)}else{let m=au(this.a,e,t,a,o);if(this.models[m].add(c,u,h,e==="house"&&a%2?Math.PI/2:0,1,d,r,f),r<1&&e!=="farm")this.scaf.add(c,u-0.1,h,0,l*0.96,this.white,0,0,-1,0,f*0.8)}if(e!=="farm"&&r>=1){let m=l/2-0.12,y=l>=3?0.92:0.6;if(this.banner.add(c+m,this.height(c+m,h+m),h+m,-Math.PI/4,y,d),e==="tc"||e==="wonder")for(let[p,g]of[[m,-m],[-m,m]])this.banner.add(c+p,this.height(c+p,h+g),h+g,-Math.PI/4,y,d)}}rampart(e,t,n,i,s,r,a){this.models[e].add(t,this.height(t,n)-0.08,n,i,1,this.teams[r],a,this.a.models[e].hi[1],0,0,1,s)}big=[];present(e,t,n){let i=this.height(e,t);this.gift.add(e,i+Math.abs(Math.sin(this.time*2.5+n))*0.22,t,this.time+n,1,this.white),this.flat(this.beams,this.beamN++,e,i,t,1,1,"#ffb52e")}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}tile(e,t,n){this.flat(this.pads,this.padN++,e,this.height(e,t)+0.12,t,1,1,n)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,new $e(o))}bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=tm)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r,a=0.7){if(this.shots.length>260)return;this.shots.push({x0:e,y0:this.height(e,t)+a,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:r,kind:s})}fly(e){this.flight={t:0,a:e}}onImpact=()=>{};effects(e){let t=this.models;if(t.arrow.begin(),t.stone.begin(),this.sleigh.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1){if(a.kind)this.burst(a.x1,a.z1,14,[0.86,0.88,0.92],1.9),this.burst(a.x1,a.z1,14,[0.32,0.26,0.2],1.6),this.shake=Math.max(this.shake,0.12);return this.onImpact(a.x1,a.z1,a.kind),!1}let l=Math.hypot(a.x1-a.x0,a.z1-a.z0),c=a.kind?l*0.45:l*0.12,h=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,d=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*c;if(a.kind){if(t.stone.add(h,d,u,o*5,1.1,this.white),Math.random()<0.6)this.puff(h,d,u,{max:0.6,size:0.16,r:0.6,g:0.6,b:0.62,a:0.5})}else this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*c*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(h,d,u),this.qt,this.one),this.white);return!0}),this.flight){let a=this.flight,o=this.size/2,l=this.size*0.85;a.t+=e/9;let c=(a.t-0.5)*2*l,h=o+Math.cos(a.a)*c,u=o+Math.sin(a.a)*c,d=6.5+Math.sin(a.t*9)*0.5+(a.t-0.5)**2*12;this.sleigh.add(h,d,u,-a.a,1.35,this.white,0,0,-1,0,1.35,Math.cos(a.t*9)*0.08);for(let f=0;f<2;f++)this.puff(h-Math.cos(a.a)*2.4+Math.random()-0.5,d+0.4,u-Math.sin(a.a)*2.4+Math.random()-0.5,{vy:-0.5,max:1.4,size:0.13,r:1,g:0.85,b:0.4,a:1});if(a.t>=1)this.flight=null}t.arrow.end(),t.stone.end(),this.sleigh.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(46,this.dist))}look(e){let t=!!this.eye;if(this.eye=e,t===!!e)return;this.sky.visible=!!e,this.camera.near=e?0.06:1,this.u.uClear.value=e?0.24:0,this.camera.up.set(0,1,0),this.resize()}placeCamera(){if(this.eye)this.target.set(this.eye.x,0,this.eye.z),this.dist=24;this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;if(this.eye){let d=this.eye;this.camera.position.set(d.x+s*0.3,this.height(d.x,d.z)+d.h+r*0.3,d.z),this.camera.rotation.set(d.pitch,-d.yaw-Math.PI/2,d.roll,"YXZ"),this.sky.position.copy(this.camera.position)}else this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n);if(!this.eye)this.camera.lookAt(e.x+s,i+r,e.z);this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,h=Math.round(e.x/c)*c,u=Math.round(e.z/c)*c;o.target.position.set(h,0,u),o.position.set(h-17,25,u+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}ray=new Xo;ground(e,t){let n=this.canvas.clientWidth,i=this.canvas.clientHeight;this.ray.setFromCamera(new ae(e/n*2-1,1-t/i*2),this.camera);let s=this.ray.ray.origin,r=this.ray.ray.direction,a=0.5,o=0,l=0;for(let c=0;c<4;c++){let h=(a-s.y)/r.y;o=s.x+r.x*h,l=s.z+r.z*h,a=this.height(o,l)}return{x:o,y:l}}v3=new O;qt=new An;upv=new O(0,1,0);one=new O(1.25,1.25,1.25);screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}pan(e,t,n,i){let s=this.ground(e,t),r=this.ground(n,i);this.target.x+=s.x-r.x,this.target.z+=s.y-r.y,this.placeCamera()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio||1,[1,1.4,2][this.quality]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.fov=this.eye?64:e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;if(this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-e*0.5),this.big.length)this.nodesDirty=!0;if(this.fillNodes(),this.big.length){let n=this.models.tree2;for(let i of this.big)n.add(i.x,i.y,i.z,0.4,i.s,this.white,1,1,0,0);n.end()}for(let n in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(n))this.models[n].end();this.banner.end(),this.ornaments.end(),this.scaf.end(),this.gift.end();for(let[n,i]of[[this.rings,this.ringN],[this.pads,this.padN],[this.beams,this.beamN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.sortCrowd(),this.effects(e),this.placeCamera(),this.renderer.render(this.scene,this.camera)}portraits(e,t,n,i,s){let a=[],o=new Jr,l=new fn(24,1,0.1,60);o.add(new la("#dbe8ff","#9c8f9f",2));let c=new ca("#ffe2ba",3);c.position.set(1,4,5),o.add(c);let h=document.createElement("canvas"),u=h.getContext("2d");h.width=h.height=144;let d=(g,M,v,_)=>{o.add(...M);let E=Math.max(v,_*1.05)*0.5;l.position.set(0,v*0.5+E*1.7,E*4.7),l.lookAt(0,v*0.47,0);let S=this.renderer,x=S.getPixelRatio(),b=this.u.uFogOn.value,R=Math.min(144,this.canvas.width,this.canvas.height);this.u.uFogOn.value=0,S.setViewport(0,0,R/x,R/x),S.setScissor(0,0,R/x,R/x),S.setScissorTest(!0),S.setClearColor(0,0),S.render(o,l),u.clearRect(0,0,144,144),u.drawImage(this.canvas,0,this.canvas.height-R,R,R,0,0,144,144),s[g]=h.toDataURL("image/png"),S.setScissorTest(!1),S.setViewport(0,0,this.canvas.width/x,this.canvas.height/x),this.u.uFogOn.value=b,o.remove(...M)},f=(g,M,v,_,E,S,x=0)=>{a.push(()=>{let b=new ou(this.a,M,1,this.u,{skin:!!S,snow:0.15,relief:0,shine:0.2,leaf:M.startsWith("tree")||M==="bush",ore:M==="mine1",build:!S&&(g==="age"||g==="walls"||g==="towers"||!!ke[g])&&g!=="wonder"}),R=S?this.a.models[M].clips[S][0]+x:1;b.begin(),b.add(0,0,0,E,1,this.teams[e],R,S?R:9),b.end(),d(g,b.meshes,v,_);for(let P of b.meshes)P.geometry.dispose(),P.dispose()})},m=this.a,y=(g)=>il(g,t,!0);f("villager","villager"+(t===2||t===3?t:""),1.25,0.8,-0.9,"walk",3),f("spear",y("spear"),1.4,0.9,-0.9,"idle"),f("archer",y("archer"),1.25,1,-0.9,"attack",6),f("knight",y("knight"),1.9,1.7,-0.7,"idle"),f("scout",y("scout"),1.75,1.6,-0.7,"idle"),f("catapult","catapult",1.3,2.1,-0.7,"idle"),f("sword",y("sword"),1.4,1,-0.9,"attack",4),f("skirm",y("skirm"),1.4,1.1,-0.9,"attack",5),f("crossbow","crossbow",1.35,1.1,-0.9,"attack",4),f("healer","healer",1.35,0.9,-0.9,"attack",5),f("horsearcher","horsearcher",1.9,1.7,-0.7,"idle"),f("elephant","elephant",2.7,2.4,-0.7,"idle"),f("ram","ram",1.7,2.2,-0.7,"idle"),f("trader","trader",1.3,1.5,-0.7,"idle");for(let g of Object.keys(ke)){if(g==="wonder")continue;let M=au(m,g,g==="tc"?t:Math.max(t,ke[g].age),1,g==="tower"?i:n);f(g,M,Math.max(0.4,m.models[M].hi[1]),ke[g].size*1.08,g==="farm"?0.4:g==="wall"||g==="gate"?0.35:0)}for(let[g,M]of[["walls",`w${Math.min(3,n+2)}_gate`],["towers",`t${Math.min(3,i+2)}_tower`]])f(g,M,m.models[M].hi[1],g==="walls"?2.8:1.6,0.35);let p=au(m,"tc",Math.min(5,t+1),1);f("age",p,m.models[p].hi[1],4.4,0),f("wonder","tree2",3.2,1.6,0);for(let[g,M]of[["food",Yp()],["wood",Zp()],["gold",Jp()]])a.push(()=>{let v=new lu(M.build(),1,this.uMat,null);v.begin(),v.add(0,0,0,0.5,1,this.white),v.end(),d(g,[v.mesh],0.62,0.8)});return a}}var im=()=>Object.fromEntries(ts.map((e)=>[e,0]));class uu{you=-1;size=0;mv=1;peace=0;terrain="";players=[];starts=[];units=new Map;buildings=new Map;gifts=new Map;own=new Map;nodeAt=new Map;vis=new Uint8Array(1);explored=new Uint8Array(1);me={food:0,wood:0,gold:0,pop:0,cap:0,age:1,bell:0,rates:{food:100,wood:100},path:[],...im()};stats=[];tick=0;pause=!1;wonder=null;start(e){this.you=e.you,this.mv=e.mv,this.peace=e.peace,this.size=e.size,this.terrain=e.terrain,this.players=e.players,this.starts=e.starts,this.units.clear(),this.buildings.clear(),this.gifts.clear(),this.own.clear(),this.nodeAt.clear();for(let[t,n,i,s]of e.nodes)this.nodeAt.set(s*e.size+i,{id:t,t:n});this.vis=new Uint8Array(e.size*e.size),this.explored=new Uint8Array(e.size*e.size);for(let t=0;t<e.explored.length;t++)if(e.explored[t]==="1")this.explored[t]=1;this.wonder=null,this.tick=0,this.pause=!1}get all(){return this.you<0}ally(e){return e>=0&&this.you>=0&&this.players[e].team===this.players[this.you].team}enemy(e){return e>=0&&!this.ally(e)}apply(e,t){if(this.tick=e.k,this.pause=e.pause,this.stats=e.pl,e.me){let[n,i,s,r,a,o,l,c,h,u,...d]=e.me;this.me={food:n,wood:i,gold:s,pop:r,cap:a,age:o,bell:l,rates:{food:c,wood:h},path:Tr.filter((f,m)=>u&1<<m),...im()},ts.forEach((f,m)=>{this.me[f]=d[m]})}for(let n of e.r)this.units.delete(n),this.buildings.delete(n),this.gifts.delete(n),this.own.delete(n);for(let n of e.e)if(n[1]===0){let[i,,s,r,a,o,l,c,h,u]=n,d=a/32,f=o/32,m=h/64*6.2832,y=this.units.get(i);if(!y)this.units.set(i,{id:i,t:tu[s],o:r,x:d,y:f,sx:d,sy:f,tx:d,ty:f,at:t,dir:m,tdir:m,hp:l,anim:c,carry:u,phase:i,walk:0,beat:0,hurt:0});else{if(l<y.hp)y.hurt=t;if(Math.hypot(d-y.x,f-y.y)>4)y.x=d,y.y=f;y.sx=y.x,y.sy=y.y,y.tx=d,y.ty=f,y.at=t,y.tdir=m,y.hp=l,y.anim=c,y.carry=u,y.o=r}}else if(n[1]===1){let[i,,s,r,a,o,l,c,h,u,d]=n,f=Zi[s],m=ke[f].size,y=this.buildings.get(i);this.buildings.set(i,{id:i,t:f,o:r,tx:a,ty:o,size:m,x:a+m/2,y:o+m/2,hp:l,prog:c/100,age:h,busy:u===1,lvl:d,hurt:y&&l<y.hp?t:y?.hurt??0})}else if(n[1]===3)this.gifts.set(n[0],{id:n[0],x:n[4]/32,y:n[5]/32});for(let n of e.b)this.own.set(n[0],{queue:n[1],rally:n[2],rallyRes:n[3],auto:n[4],held:n[5]})}forts(){let e=new Map;for(let t of this.buildings.values())if(t.t==="wall"||t.t==="gate")for(let n=0;n<t.size;n++)for(let i=0;i<t.size;i++)e.set((t.ty+n)*this.size+t.tx+i,t);return e}look(){let e=this.size,t=this.vis;t.fill(0);let n=(i,s,r)=>{let a=Math.max(0,Math.ceil(s-r-0.5)),o=Math.min(e-1,Math.floor(s+r-0.5));for(let l=a;l<=o;l++){let c=Math.sqrt(Math.max(0,r*r-(l+0.5-s)**2)),h=Math.max(0,Math.ceil(i-c-0.5)),u=Math.min(e-1,Math.floor(i+c-0.5));if(u>=h)t.fill(1,l*e+h,l*e+u+1),this.explored.fill(1,l*e+h,l*e+u+1)}};for(let i of this.units.values())if(this.ally(i.o))n(i.tx,i.ty,Ie[i.t].sight);for(let i of this.buildings.values())if(this.ally(i.o))n(i.x,i.y,(i.prog<1?3:ke[i.t].sight)+i.size/2);if(this.wonder)n(this.wonder.x,this.wonder.y,3)}buildingAt(e,t){for(let n of this.buildings.values())if(e>=n.tx&&t>=n.ty&&e<n.tx+n.size&&t<n.ty+n.size)return n;return null}tileFree(e,t){let n=this.size;return e>=1&&t>=1&&e<n-1&&t<n-1&&this.explored[t*n+e]===1&&this.terrain[t*n+e]==="0"&&!this.nodeAt.has(t*n+e)&&!this.buildingAt(e+0.5,t+0.5)}}var rl=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),sm=(e)=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,mr="#3a2a18";class du{root;feed;eyes;head;people;canvas;over;troops=new Map;land=null;grid="";size=0;last=null;html="";constructor(e){this.root=e;e.innerHTML='<header></header><div class="map"><canvas></canvas><canvas></canvas></div><div class="eyes"><i class="hit"></i><i class="lid"></i><p></p></div><div class="people"></div><div class="news" aria-live="polite"></div><button class="plain out" data-a="leave">Verlassen</button>',this.head=e.querySelector("header"),this.people=e.querySelector(".people"),this.feed=e.querySelector(".news"),[this.canvas,this.over]=[...e.querySelectorAll("canvas")],this.eyes=e.querySelector(".eyes"),setInterval(()=>this.march(),80),new ResizeObserver(()=>{this.land=null,this.draw()}).observe(this.canvas)}open(){document.body.classList.add("watch"),this.root.hidden=!1,this.feed.innerHTML="",this.grid="",this.land=null,this.last=null,this.html="",this.troops.clear()}close(){document.body.classList.remove("watch"),this.root.hidden=!0}show(e){if(this.last=e,e.map&&e.map!==this.grid)this.grid=e.map,this.land=null;this.size=e.size;let t=new Set;for(let[r,a,o,l,c,h,u]of e.a){t.add(r);let d=this.troops.get(r);if(!d||Math.hypot(d.x-o,d.y-l)>6)this.troops.set(r,{o:a,x:o,y:l,tx:o,ty:l,n:c,dir:h,fight:u===1,trail:[[o,l]]});else{Object.assign(d,{tx:o,ty:l,n:c,dir:h,fight:u===1});let[f,m]=d.trail.at(-1);if(Math.hypot(f-o,m-l)>1.2)d.trail.push([o,l]);if(d.trail.length>14||h<0&&d.trail.length>1)d.trail.shift()}}for(let r of this.troops.keys())if(!t.has(r))this.troops.delete(r);this.root.classList.toggle("found",e.open),this.root.classList.toggle("fight",e.fight),this.root.style.setProperty("--n",String(e.players.length));let n=e.wonder,i=e.pause?"Pause":n?`Weihnachtsbaum von ${rl(e.players[n[0]].name)}: noch ${sm(n[1])}`:e.open?"Alle haben sich gefunden":"Die Karte erscheint, sobald jeder jeden gefunden hat",s=`<header><b>${sm(e.k/un)}</b><span>${i}</span></header>`+e.players.map((r,a)=>{let[o,l,c,h,u]=e.pl[a],d=e.met[a],f=e.players.map((m,y)=>({q:m,j:y})).filter(({q:m,j:y})=>m.team!==r.team&&e.pl[y][1]);return`<section class="${l?"":"dead"}" style="--c:${tn[r.color]}">
        <h3>${rl(r.name)}</h3>
        <p class="age">${l?xn[o]:"Besiegt"}</p>
        <div class="steps" aria-label="Zeitalter ${o} von ${ks}">${Array.from({length:ks},(m,y)=>y+1).map((m)=>`<i class="${m<=o?"on":""}"></i>`).join("")}</div>
        <dl><div><dt>Einwohner</dt><dd>${c}</dd></div><div><dt>Gesammelt</dt><dd>${h}</dd></div><div><dt>Besiegt</dt><dd>${u}</dd></div></dl>
        ${e.open||!d||!l?"":`<div class="met"><span>Gefunden</span>${f.map(({q:m,j:y})=>d.includes(y)?`<i class="on" style="background:${tn[m.color]}" title="${rl(m.name)}"></i>`:`<i title="${rl(m.name)}">?</i>`).join("")}</div>`}
      </section>`}).join("");if(s!==this.html){this.html=s;let r=document.createElement("div");r.innerHTML=s,this.head.replaceChildren(...r.firstElementChild.childNodes),r.firstElementChild.remove(),this.people.replaceChildren(...r.children)}this.draw()}draw(){let e=this.last,t=this.canvas;if(!e?.open||!this.grid||!t.clientWidth)return;let n=Math.round(t.clientWidth*Math.min(2,devicePixelRatio));if(t.width!==n)t.width=t.height=n,this.land=null;let i=t.getContext("2d"),s=n/this.size;this.land??=this.drawLand(n),i.setTransform(1,0,0,1,0,0),i.drawImage(this.land,0,0),i.setTransform(s,0,0,s,0,0),i.lineJoin="round";let r=e.b.map(([a,o,l,c,h])=>({t:Zi[a],o,tx:l,ty:c,prog:h,size:ke[Zi[a]].size}));e.players.forEach((a,o)=>{let l=r.filter((h)=>h.o===o&&h.t!=="wall"&&h.t!=="gate");if(!l.length)return;let c=new Path2D;for(let h of l){let u=h.tx+h.size/2,d=h.ty+h.size/2,f=h.size/2+1.9;c.moveTo(u+f,d),c.arc(u,d,f,0,7)}i.fillStyle=tn[a.color]+"40",i.fill(c)});for(let a of r.sort((o,l)=>o.ty+o.size-l.ty-l.size))i.save(),i.translate(a.tx+a.size/2,a.ty+a.size/2),i.globalAlpha=a.prog<100?0.45:1,xb(i,a.t,a.size,tn[e.players[a.o].color]),i.restore();e.players.forEach((a,o)=>{let l=r.filter((y)=>y.o===o),c=l.find((y)=>y.t==="tc")??l[0];if(!c)return;i.font=`600 ${this.size*0.036}px Grenze, serif`,i.textAlign="center",i.textBaseline="middle";let h=i.measureText(a.name).width/2+0.9,u=this.size*0.023,d=Math.max(h+1,Math.min(this.size-h-1,c.tx+c.size/2)),f=Math.max(...l.filter((y)=>Math.abs(y.tx-c.tx)<h+3&&Math.abs(y.ty-c.ty)<11).map((y)=>y.ty+y.size)),m=Math.min(this.size-u-1,f+u+0.5);i.fillStyle="#f3e6c6",i.strokeStyle=tn[a.color],i.lineWidth=0.32,i.beginPath(),i.rect(d-h,m-u,h*2,u*2),i.fill(),i.stroke(),i.fillStyle=mr,i.fillText(a.name,d,m+this.size*0.002)})}march(){let e=this.over,t=this.last;if(this.root.hidden||!t?.open||!e.clientWidth)return;if(e.width!==this.canvas.width)e.width=e.height=this.canvas.width;let n=e.getContext("2d"),i=e.width/this.size,s=this.size/80;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e.width,e.height),n.setTransform(i,0,0,i,0,0),n.lineJoin=n.lineCap="round";let r=performance.now()/260;for(let a of this.troops.values()){a.x+=(a.tx-a.x)*0.16,a.y+=(a.ty-a.y)*0.16;let o=tn[t.players[a.o].color];for(let[l,c]of[[0.75,"#f3e6c6"],[0.42,o]]){if(a.trail.length<2)break;n.strokeStyle=c,n.lineWidth=l*s,n.setLineDash([0.9*s,1.1*s]),n.beginPath();for(let[h,u]of a.trail.slice(0,-1))n.lineTo(h,u);n.lineTo(a.x,a.y),n.stroke()}if(n.setLineDash([]),n.save(),n.translate(a.x,a.y),n.scale(s,s),a.dir>=0)n.save(),n.rotate(a.dir),n.fillStyle=o,n.strokeStyle=mr,n.lineWidth=0.2,n.beginPath(),n.moveTo(4,0),n.lineTo(2.3,-1.05),n.lineTo(2.3,1.05),n.closePath(),n.fill(),n.stroke(),n.restore();if(a.fight){let l=2.5+Math.sin(r)*0.35;n.fillStyle="#e8a02a",n.strokeStyle="#8c1f14",n.lineWidth=0.26,n.beginPath();for(let c=0;c<16;c++)n.lineTo(Math.cos(c*0.3927)*l*(c%2?0.68:1),Math.sin(c*0.3927)*l*(c%2?0.68:1));n.closePath(),n.fill(),n.stroke()}n.fillStyle=o,n.strokeStyle="#f3e6c6",n.lineWidth=0.34,n.beginPath(),n.moveTo(-1.35,-1.4),n.lineTo(1.35,-1.4),n.lineTo(1.35,0.35),n.quadraticCurveTo(1.2,1.3,0,1.85),n.quadraticCurveTo(-1.2,1.3,-1.35,0.35),n.closePath(),n.fill(),n.stroke(),n.font="800 2px Alegreya, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=0.4,n.strokeStyle=mr,n.strokeText(String(a.n),0,-0.02),n.fillStyle="#fff",n.fillText(String(a.n),0,-0.02),n.restore()}}drawLand(e){let t=document.createElement("canvas"),n=this.size,i=e/n;t.width=t.height=e;let s=t.getContext("2d");s.fillStyle="#e6d6b0",s.fillRect(0,0,e,e),s.scale(i,i);let r=7,a=()=>((r=r*16807%2147483647)-1)/2147483646;for(let h=0;h<260;h++)s.fillStyle=h%2?"#c9b07c18":"#fff4d620",s.beginPath(),s.ellipse(a()*n,a()*n,2+a()*8,1+a()*5,a()*3,0,7),s.fill();let o=(h)=>[...this.grid].flatMap((u,d)=>u===h?[[d%n,Math.floor(d/n)]]:[]),l=o("1");for(let[h,u]of[[1.12,"#7f9aa0"],[0.9,"#bfd3d0"]]){s.fillStyle=u,s.beginPath();for(let[d,f]of l)s.moveTo(d+0.5+h,f+0.5),s.arc(d+0.5,f+0.5,h,0,7);s.fill()}s.strokeStyle="#8fabaf",s.lineWidth=0.13,s.beginPath();for(let[h,u]of l)if((h*3+u*5)%11===0)s.moveTo(h-0.4,u+0.5),s.lineTo(h+1.3,u+0.5);s.stroke(),s.lineJoin="round",s.lineWidth=0.13,s.strokeStyle="#41513a";for(let[h,u]of o("2")){let d=h+0.5+(a()-0.5)*0.5,f=u+0.9,m=1.35+a()*0.5;s.fillStyle=a()<0.5?"#7f9069":"#6f8460",s.beginPath(),s.moveTo(d-0.55,f),s.lineTo(d,f-m),s.lineTo(d+0.55,f),s.closePath(),s.fill(),s.stroke()}s.strokeStyle="#7a5a14",s.fillStyle="#dba62e";for(let[h,u]of o("4"))s.beginPath(),s.moveTo(h,u+0.9),s.lineTo(h+0.25,u+0.2),s.lineTo(h+0.75,u+0.1),s.lineTo(h+1,u+0.9),s.closePath(),s.fill(),s.stroke();s.fillStyle="#a8432f";for(let[h,u]of o("3"))s.beginPath(),s.arc(h+0.5,u+0.5,0.26,0,7),s.fill();let c=s.createRadialGradient(n/2,n/2,n*0.42,n/2,n/2,n*0.74);return c.addColorStop(0,"#7a552000"),c.addColorStop(1,"#5a3a12a0"),s.fillStyle=c,s.fillRect(0,0,n,n),s.strokeStyle="#5b4526",s.lineWidth=0.5,s.strokeRect(0.6,0.6,n-1.2,n-1.2),t}}function xb(e,t,n,i){let s=n/2,r=(...o)=>{e.beginPath();for(let l=0;l<o.length;l+=2)e.lineTo(o[l]*s,o[l+1]*s);e.closePath(),e.fill(),e.stroke()};e.strokeStyle=mr,e.fillStyle=i,e.lineWidth=0.17;let a="#f3e6c6";if(t==="farm"){e.fillStyle="#d9b95c",r(-0.85,-0.85,0.85,-0.85,0.85,0.85,-0.85,0.85),e.beginPath();for(let o of[-0.42,0,0.42])e.moveTo(o*s,-0.85*s),e.lineTo(o*s,0.85*s);e.stroke()}else if(t==="wall")e.fillStyle="#6b5636",e.lineWidth=0.12,r(-1,-1,1,-1,1,1,-1,1);else if(t==="gate")r(-0.7,0.7,-0.7,-0.7,0.7,-0.7,0.7,0.7),e.fillStyle=mr,r(-0.25,0.7,-0.25,0,0.25,0,0.25,0.7);else if(t==="castle"){e.fillStyle=a,r(-0.9,0.85,-0.9,-0.3,0.9,-0.3,0.9,0.85),e.fillStyle=i;for(let o of[-0.8,0,0.8])r(o-0.26,0.85,o-0.26,-0.9,o-0.1,-0.9,o-0.1,-0.65,o+0.1,-0.65,o+0.1,-0.9,o+0.26,-0.9,o+0.26,0.85)}else if(t==="tower")e.scale(1.5,1.5),r(-0.55,1,-0.55,-0.7,-0.8,-0.7,-0.8,-1.3,-0.3,-1.3,-0.3,-1,0.3,-1,0.3,-1.3,0.8,-1.3,0.8,-0.7,0.55,-0.7,0.55,1);else if(t==="wonder"){e.fillStyle="#3f6b3c";for(let o of[0.45,-0.1,-0.65])r(-0.8-o*0.35,o+0.5,0,o-0.45,0.8+o*0.35,o+0.5);e.fillStyle="#e8b437",e.beginPath(),e.arc(0,-1.15*s,0.24*s,0,7),e.fill(),e.stroke()}else if(t==="tc")e.fillStyle=a,r(-0.85,0.85,-0.85,-0.1,0.85,-0.1,0.85,0.85),e.fillStyle=i,r(-1,-0.05,-0.62,-0.62,0.62,-0.62,1,-0.05),e.fillStyle=a,r(-0.3,0.85,-0.3,-0.75,0.3,-0.75,0.3,0.85),e.fillStyle=i,r(-0.42,-0.7,0,-1.25,0.42,-0.7),e.fillStyle=mr,r(-0.13,0.85,-0.13,0.35,0.13,0.35,0.13,0.85);else if(e.fillStyle=a,r(-0.7,0.8,-0.7,-0.1,0.7,-0.1,0.7,0.8),e.fillStyle=i,r(-0.92,-0.05,0,-0.85,0.92,-0.05),["barracks","range","stable","workshop"].includes(t))e.lineWidth=0.24,e.beginPath(),e.moveTo(-0.3*s,0.1*s),e.lineTo(0.3*s,0.65*s),e.moveTo(0.3*s,0.1*s),e.lineTo(-0.3*s,0.65*s),e.stroke()}var Vt=(e)=>document.getElementById(e),jt=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),ym=new URLSearchParams(location.search),Tt=Vt("view"),Ds=Vt("hud"),al=Vt("panel"),On=Vt("screen"),Kt=Vt("pop"),vm=Vt("feed"),Q=new hu(Tt),Ma=new du(Vt("tv")),D=new uu,bn=new Qh(Q,D,Ma,Tt),Pt=null,Ft="menu",Sn=!1,Sa=ym.get("watch")==="1",Kn=(ym.get("room")??"").toUpperCase().slice(0,4),Ns="";try{Ns=localStorage.getItem("wr-name")??""}catch{}var Ps=null,cl="",yb=!0,hl="",mn={},fl=-1,kn=!1,Ri=!1,Nt=new Set,wt=0,xe=null,xu=0,Ji=-1,xa=new Set,Ci=()=>D.players[D.you]?.faction??0,gn=()=>Er(Ci(),D.me.path),xr=!1,xt=(e)=>Pt?.send({t:"cmd",cmd:e});function ml(){bn.close(),Ma.close()}function _m(){if(Ft="menu",Ds.hidden=!0,Kt.hidden=!0,Ps=null,ml(),On.innerHTML=`<div class="start">
    <h1>Winterreich</h1>
    <p class="lead">Baue dein Dorf im Schnee, sammle Vorräte und erobere die Rathäuser der anderen.</p>
    <label>Dein Name<input id="name" maxlength="14" autocomplete="off" placeholder="z. B. Paul" value="${jt(Ns)}"></label>
    ${Ri&&Kn?`<button class="cta" data-a="join">Raum ${jt(Kn)} beitreten</button>`:""}
    ${Ri?`<button class="${Kn?"plain":"cta"}" data-a="create">Neue Runde mit anderen</button>`:""}
    <button class="${Ri?"plain":"cta"}" data-a="solo">Gegen Computer spielen</button>
    ${Ri?'<div class="rooms" id="rooms"></div>':""}
    <p class="credit">Modelle und Texturen: <a href="http://www.wildfiregames.com/" target="_blank" rel="noopener">Wildfire Games</a> (0 A.D.), <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, bearbeitet</p>
  </div>`,Ri)bm()}async function bm(){try{let t=(await(await fetch("/api/games")).json()).find((i)=>i.id==="winterreich")?.rooms.filter((i)=>i.players.length&&i.code!==Kn)??[],n=document.getElementById("rooms");if(n)n.innerHTML=t.map((i)=>`<button class="plain" data-a="open:${i.code}">${i.running?"Zuschauen bei":"Mitspielen bei"} ${jt(i.players.slice(0,3).join(", "))}</button>`).join("")}catch{}if(Ft==="menu")setTimeout(bm,3000)}function Mm(){let e=document.getElementById("name");if(e)Ns=e.value.trim().slice(0,14);try{localStorage.setItem("wr-name",Ns)}catch{}}function Sm(){Sn=!0,Pt=su("",!0,bu);let e=Pt.host;e.seats=[0,1].map((t)=>({pid:null,name:"",color:t*2,team:t,bot:5,faction:t*2,on:!0,offAt:0})),e.start(4242);for(let t=0;t<1900;t++){for(let n of e.bots)n.step();e.game.step()}e.game.events=[],e.game.gone=[],e.clients.forEach((t)=>{t.known.clear()}),e.sync(e.clients.get("me")),Q.u.uFogOn.value=0}function wm(e){Pt?.close(),Sn=!1,kn=!1,Pt=e()}function ya(e,t=!1){Mm(),Kn=e,Sa=t;try{history.replaceState(null,"",`?room=${e}${t?"&watch=1":""}`)}catch{}wm(()=>Bp(e,Ns,t,bu,(n)=>{if(yb=n,!n)St("Verbindung weg, versuche es neu …","alarm");else if(Ft==="game")St("Wieder verbunden","good")})),fetch("/api/info").then((n)=>n.json()).then((n)=>{let i=/^(localhost|127\.|10\.|192\.168\.|172\.)/.test(location.hostname);if(cl=`${location.protocol}//${i?n.advertisedHost:location.host}/g/winterreich/?room=${e}`,Ft==="lobby")wa()}).catch(()=>{})}function vb(){Mm(),Sa=!1,wm(()=>su(Ns||"Spieler 1",!1,bu)),Pt.send({t:"bot+"})}function wa(){let e=Ps;if(!e||Sn)return;Ft="lobby",Ds.hidden=!0,Kt.hidden=!0,ml();let t="";if(!Pt.local&&cl&&typeof qrcode==="function"){let r=qrcode(0,"M");r.addData(cl),r.make(),t=r.createSvgTag({scalable:!0,margin:0})}let n=e.seats.some((r,a)=>e.seats.some((o,l)=>l!==a&&o.team===r.team)),i=(r,a)=>{let o=a===e.you;return`<li class="${r.on?"":"off"}"><button class="sw" style="background:${tn[r.color]}" ${o?'data-a="color" aria-label="Farbe wechseln"':"disabled"}></button>
      <button class="nm" ${o||e.boss&&r.bot?`data-a="fac:${a}"`:"disabled"}>${jt(r.name)}${o?" (du)":""}<small>${dn[r.faction].name}</small></button>
      ${r.bot?`<button class="t" ${e.boss?`data-a="bot:${a}"`:"disabled"}>${Ba[r.bot]}</button>`:""}
      <button class="t" ${e.boss?`data-a="team:${a}"`:o?'data-a="myteam"':"disabled"}>Team ${r.team+1}</button>
      ${e.boss&&!o?`<button class="t" data-a="kick:${a}" aria-label="${jt(r.name)} entfernen">✕</button>`:""}</li>`};if(Ji>=0&&e.seats[Ji]){_b(e.seats[Ji]);return}let s=dn[e.seats[e.you]?.faction??-1];On.innerHTML=`<div class="card ${Pt.local?"one":""}"><h2>${Pt.local?"Gegen Computer":"Wer spielt mit?"}</h2>
    <div><ul class="seats">${e.seats.map(i).join("")}</ul>
      ${s?`<button class="mine" data-a="fac:${e.you}"><b>${s.name}</b>${_u(s)}<u>Fraktion wechseln</u></button>`:""}
      <div class="acts">${e.seats.length<6&&e.boss?'<button class="plain" data-a="bot+">Computer hinzufügen</button>':""}<button class="plain" ${e.boss?'data-a="pace"':"disabled"}>Tempo: ${Ni[e.pace].name}<small>${Ni[e.pace].info}</small></button><button class="plain" ${e.boss?'data-a="land"':"disabled"}>Karte: ${di[e.land].name}<small>${di[e.land].info}</small></button></div>
      <div class="acts"><button class="plain" data-a="leave">Zurück</button>${e.boss?'<button class="cta" data-a="start">Spiel starten</button>':""}</div>
      ${hl?`<p class="err">${jt(hl)}</p>`:""}
      <p class="hint">${e.boss?n?"Gleiche Teamnummer heißt: ihr spielt zusammen.":e.seats.some((r)=>r.bot)?"Tippe auf die Stärke oder „Team“, um es zu ändern.":"Mit gleicher Teamnummer spielt ihr zusammen.":e.you<0?"Dieser Bildschirm schaut zu.":"Gleich geht’s los. Wer den Raum geöffnet hat, startet das Spiel."}</p>
    </div>
    ${Pt.local?"":`<div class="join"><div class="qr">${t}</div><div style="margin-top:8px">Im selben WLAN scannen<b>${jt(cl.replace(/^https?:\/\//,""))}</b></div>
      ${Sa?"":'<button class="t" data-a="tv" style="margin-top:8px;text-decoration:underline">Auf dem Fernseher zeigen</button>'}</div>`}
  </div>`,hl=""}var _u=(e)=>e.good.map((t)=>`<span class="plus">${t}</span>`).join("")+e.bad.map((t)=>`<span class="minus">${t}</span>`).join("");function _b(e){fl=e.color,gl(3),On.innerHTML=`<div class="card one wide"><h2>Fraktion für ${jt(e.name)}</h2><div class="factions">${dn.map((t,n)=>`<button class="faction ${n===e.faction?"on":""}" data-a="setfac:${n}">
    <img src="${mn[t.face]}" alt=""><span><b>${t.name}</b><em>${t.motto}</em>${_u(t)}<span class="own">Eigener Weg: ${hn[t.own].name}</span></span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="setfac:">Zurück</button></div></div>`}function bb(){let e=D.me.age+1;if(!Eu("age"))return;On.innerHTML=`<div class="card one wide ways"><h2>Auf in die ${xn[e]}</h2><p class="hint" style="margin:0">Neu: ${El[e]}. In welche Richtung soll sich dein Volk entwickeln?</p>
    <div class="factions">${Bs(e,Ci()).map((n)=>`<button class="faction ${hn[n].way}" data-a="way:${n}"><span><em>${hn[n].way==="own"?`Eigener Weg der ${dn[Ci()].name}`:Gu[hn[n].way]}</em><b>${hn[n].name}</b>${hn[n].info}</span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="noway">Noch warten</button></div></div>`}function bu(e){switch(e.t){case"lobby":if(Ps=e,!Sn&&Ps.phase==="lobby"){if(kn=!1,Ps.you<0)Ji=-1;wa()}break;case"err":hl=String(e.msg),wa();break;case"start":Mb(e);break;case"s":wb(e);break;case"tv":Sb(e);break;case"fp":if(Ft!=="tv"||kn)break;if(bn.show(e))Nm();for(let t of e.v)if(!bn.event(t))Mu(t);break}}function Mb(e){D.start(e),Q.loadMap(e.size,e.terrain,e.starts,e.nodes,e.seed),Nt.clear(),wt=0,xe=null,kn=!1,Ji=-1,xa.clear(),Ru=[],vm.innerHTML="",vr.clear(),Au=!1,vu=!1;let t=e.starts[Math.max(0,e.you)];if(Q.target.set(t.x+(e.size/2-t.x)*0.08,0,t.y+(e.size/2-t.y)*0.08),Q.dist=Sn?23:Tt.clientHeight>Tt.clientWidth?29:25,Sn)return;Q.u.uFogOn.value=e.you>=0?1:0,Ft="game",On.innerHTML="",Ds.hidden=!1,fl=e.players[Math.max(0,e.you)].color,gl(1),ml(),De("tune"),Ea=Aa=Ra=""}function Sb(e){if(D.you=-1,D.players=e.players,D.stats=e.pl,D.tick=e.k,Ft!=="tv")Ft="tv",kn=!1,On.innerHTML="",Ds.hidden=Kt.hidden=!0,Ma.open(),De("tune");if(Ma.show(e),!e.fight)bn.close();for(let t of e.v)Mu(t)}var rm="",ma=[];function gl(e){let t=[fl,e,D.me.walls,D.me.towers].join(":");if(t===rm)return;rm=t;let n={};if(ma=Q.portraits(fl,e,D.me.walls,D.me.towers,n),ma.push(()=>{mn=n,Ea=Aa=Ra="neu"}),Object.keys(mn).length&&Ft==="game"&&D.tick>20)return;while(ma.length)ma.shift()();Ea=Aa=Ra="neu"}function wb(e){if(D.apply(e,performance.now()),e.me&&Ft==="game"&&!Sn)gl(D.me.age);if(e.r.length||e.e.some((t)=>t[1]===1))Nm();for(let t of e.n){let n=Q.removeNode(t);if(n){if(D.nodeAt.delete(n.y*D.size+n.x),n.t===0&&Tm(n.x,n.y))Q.burst(n.x+0.5,n.y+0.5,10,[0.95,0.97,1],0.9)}}for(let t of e.v)Mu(t);for(let t of Nt)if(!D.units.get(t))Nt.delete(t);if(wt&&!D.buildings.has(wt))wt=0}var Tm=(e,t)=>D.all||D.vis[(t|0)*D.size+(e|0)]===1,ga=(e,t)=>Math.max(0,1-Math.hypot(e-Q.target.x,t-Q.target.z)/(Q.dist*0.9))*Math.min(1,26/Q.dist),Is=(e,t,n)=>{if(!Sn)De(e,ga(t,n))},va=[];function Mu(e){let[t,n,i,s,r,a,o]=e;switch(t){case"shot":Q.shoot(n,i,s,r,a,o,Number(a)?1.2:D.buildingAt(n,i)?2.4:0.7),Is(Number(a)?"boom":"arrow",n,i);break;case"heal":if(Tm(i,s))for(let l=0;l<4;l++)Q.puff(Number(i)+(Math.random()-0.5)*0.6,Q.height(i,s)+0.5,Number(s)+(Math.random()-0.5)*0.6,{vy:0.7,grow:-0.05,max:0.9,size:0.13,r:0.55,g:1,b:0.55,a:0.85});break;case"die":Q.burst(i,s,12,[0.95,0.97,1],1),Is("die",i,s);break;case"fall":for(let l=0;l<(Number(r)>1?4:1);l++)Q.burst(Number(i)+(Math.random()-0.5)*Number(r),Number(s)+(Math.random()-0.5)*Number(r),14,l%2?[0.5,0.4,0.33]:[0.9,0.93,1],2,0.8);Q.shake=Math.max(Q.shake,0.25*ga(i,s)),Is("fall",i,s);break;case"sleigh":if(Q.fly(s),!Sn)St("Der Schlitten kommt! Schnapp dir die Geschenke in der Mitte.","good"),De("sleigh"),va.push({x:n,y:i,t:Q.time,color:"#ffd05a"});break}if(Sn)return;switch(t){case"alarm":if(Number(s)&&ga(n,i)>0.25)break;St(Number(s)?"Deine Truppen kämpfen!":"Du wirst angegriffen!","alarm",{x:n,y:i}),De("alarm"),navigator.vibrate?.(80),va.push({x:n,y:i,t:Q.time,color:"#ff5a4d"});break;case"warn":St(String(n),""),De("warn");break;case"news":St(String(n),"good");break;case"peace":St("Die Friedenszeit ist vorbei. Ab jetzt darf gekämpft werden!","alarm"),De("alarm");break;case"chat":if(St(`<b style="color:${Tb(n)}">${jt(D.players[n].name)}</b> ${jt(String(i))}`,"",void 0,!0),Number(n)!==D.you)De("tap");break;case"earn":if(ga(i,s)>0)Q.burst(i,s,8,[1,0.8,0.3],1,1.4);break;case"path":St(`Dein Volk geht den Weg „${hn[n].name}“: ${hn[n].info}`,"good");break;case"tech":St(String(n),"good"),De("done");break;case"age":if(St(Number(n)===D.you?`Willkommen in der ${xn[Number(i)]}! Neu: ${El[Number(i)]}.`:String(s),"good"),Number(n)===D.you){De("age"),gl(Number(i));for(let l of D.buildings.values())if(l.o===D.you)Q.burst(l.x,l.y,10,[1,0.8,0.3],1.6,1.5)}break;case"built":if(De("done",ga(i,s)+0.3),Q.burst(i,s,14,[1,0.85,0.45],1.3,0.8),n==="farm")vr.add("farm");break;case"gift":St(`Im Geschenk: ${String(n)}!`,"good"),De("gift"),Q.burst(i,s,26,[1,0.8,0.3],1.8);break;case"bell":De("bell"),St(Number(n)?"Alle Dorfbewohner ins Rathaus!":"Zurück an die Arbeit!","");break;case"wonder":D.wonder={o:n,x:i,y:s,tick:D.tick},St(D.ally(n)?"Euer Weihnachtsbaum steht! Verteidigt ihn.":`${D.players[n].name} hat den Weihnachtsbaum gebaut. Reißt ihn um!`,D.ally(n)?"good":"alarm",{x:i,y:s}),De("age");break;case"lost":if(De("lose"),Q.u.uFogOn.value=0,Nt.clear(),wt=0,!kn)St("Dein letztes Rathaus ist gefallen. Du kannst weiter zuschauen.","alarm");break;case"win":Eb(Number(n),String(i));break}}var Tb=(e)=>["#ff8a90","#8cb7ff","#ffd05a","#cf9cf5","#6fdcc6","#ffb27a"][D.players[e].color];function St(e,t="",n,i=!1){let s=document.createElement(n?"button":"div");if(s.className=t,i)s.innerHTML=e;else s.textContent=e;if(n)s.onclick=()=>dl(n.x,n.y);let r=Ft==="tv"?Ma.feed:vm;r.append(s);while(r.children.length>(Ft==="tv"?2:4))r.firstChild.remove();setTimeout(()=>s.remove(),t==="alarm"?7000:5000)}function Eb(e,t){kn=!0;let n=D.you>=0&&D.players[D.you].team===e;De(n?"win":D.you>=0?"lose":"win"),Q.u.uFogOn.value=0,Nt.clear(),wt=0,xe=null;let i=D.players.filter((s)=>s.team===e).map((s)=>s.name).join(" und ");setTimeout(()=>{if(!kn)return;Ds.hidden=!0,ml();let s=D.players.map((r,a)=>`<tr><td><span class="sw" style="background:${tn[r.color]}"></span>${jt(r.name)}</td>${[3,4,5,6].map((o)=>`<td>${D.stats[a]?.[o]??0}</td>`).join("")}</tr>`).join("");On.innerHTML=`<div class="card one"><h2>${n?"Gewonnen!":D.you>=0?"Verloren":`${jt(i)} gewinnt`}</h2>
      <p class="hint" style="margin:0 0 6px">${jt(t)}.${n?"":D.you>=0?` Sieger: ${jt(i)}.`:""}</p>
      <table><tr><th></th><th>Gesammelt</th><th>Besiegt</th><th>Verloren</th><th>Geschenke</th></tr>${s}</table>
      <div class="acts"><button class="plain" data-a="leave">Beenden</button>${Ps?.boss?'<button class="cta" data-a="again">Nochmal spielen</button>':'<p class="hint">Der Spielleiter startet die nächste Runde.</p>'}</div></div>`},2600)}var ui=(e)=>!!e&&e.o===D.you,xl=()=>[...Nt].map((e)=>D.units.get(e)).filter((e)=>ui(e)),Ii=()=>xl().filter((e)=>e.t==="villager");function Mn(e,t=0){Nt.clear();for(let n of e)Nt.add(n);wt=t,xe=null,xr=!1,Su=0,Rn()}var Su=0,ul=[],Ai=(e,t,n)=>{ul.push({x:e,y:t,t:Q.time,color:n})};function am(e,t,n,i){let s=null,r=i;for(let a of D.units.values()){if(!n(a))continue;let o=Q.screen(a.x,0.55,a.y),l=Math.hypot(o.x-e,o.y-t);if(l<r)r=l,s=a}return s}function Ab(e,t){let n=Q.ground(e,t),i=D.buildingAt(n.x,n.y);if(i)return i;for(let s of[1,2]){let r=D.buildingAt(n.x+s*0.9,n.y+s*0.9);if(r&&(r.t==="tc"||r.t==="wonder"||r.t==="tower"||r.t==="castle"||s===1)&&r.t!=="farm")return r}return null}var fu={t:0,id:0};function Em(e,t){if(Ft!=="game"||kn||D.you<0)return;Kt.hidden=!0;let n=Q.ground(e,t);if(xe){wu(n.x,n.y);return}let i=xl(),s=i.filter((c)=>c.t!=="villager");if(i.length){let c=am(e,t,(h)=>D.enemy(h.o),30);if(c){xt({c:"target",ids:[...Nt],id:c.id}),Ai(c.x,c.y,"#ff5a4d"),De("order");return}}let r=am(e,t,ui,i.length?17:34);if(r){let c=performance.now();if(fu.id===r.id&&c-fu.t<380){let{clientWidth:h,clientHeight:u}=Tt;Mn([...D.units.values()].filter((d)=>{if(!ui(d)||d.t!==r.t)return!1;let f=Q.screen(d.x,0,d.y);return f.x>0&&f.y>0&&f.x<h&&f.y<u}).map((d)=>d.id))}else Mn([r.id]);fu={t:c,id:r.id},De("tap");return}let a=null;for(let c of D.gifts.values()){let h=Q.screen(c.x,0.4,c.y);if(Math.hypot(h.x-e,h.y-t)<34)a=c}if(a&&i.length){xt({c:"target",ids:[...Nt],id:a.id}),Ai(a.x,a.y,"#ffd05a"),De("order");return}let o=Ab(e,t);if(i.length){if(o&&D.enemy(o.o)){xt({c:"target",ids:[...Nt],id:o.id}),Ai(o.x,o.y,"#ff5a4d"),De("order");return}if(o&&o.prog>=1&&D.ally(o.o)&&(o.t==="market"||o.t==="tc")&&i.some((u)=>u.t==="trader")){xt({c:"target",ids:[...Nt],id:o.id}),Ai(o.x,o.y,"#ffd05a"),De("order");return}if(o&&o.o===D.you&&o.prog>=1&&(o.t==="tower"||o.t==="castle")&&s.length){xt({c:"target",ids:[...Nt],id:o.id}),Ai(o.x,o.y,"#8fe08a"),De("order");return}let c=o&&o.prog>=1&&o.hp>=100&&(o.t==="wall"||o.t==="gate");if(o&&o.o===D.you&&!c){let u=Ii();if(u.length&&!s.length&&(o.prog<1||o.hp<100||o.t==="farm"||ke[o.t].drop&&u.some((d)=>d.carry))){xt({c:"target",ids:[...Nt],id:o.id}),Ai(o.x,o.y,"#8fe08a"),De("order");return}Mn([],o.id),De("tap");return}let h=om(n.x,n.y);if(h&&Ii().length){xt({c:"target",ids:[...Nt],id:h.id}),Ai(h.x,h.y,"#8fe08a"),De("order");return}xt({c:"move",ids:[...Nt],x:n.x,y:n.y}),Ai(n.x,n.y,s.length?"#ffb27a":"#ffe2a8"),De("order");return}if(o){Mn([],o.id),De("tap");return}let l=D.buildings.get(wt);if(l&&l.o===D.you&&l.prog>=1&&ke[l.t].trains){let c=om(n.x,n.y);xt({c:"rally",id:wt,x:c?.x??n.x,y:c?.y??n.y,n:c?.id??0}),Ai(c?.x??n.x,c?.y??n.y,"#ffd05a"),De("order");return}if(wt)Mn([])}function om(e,t){let n=null,i=0.95;for(let s=0;s<=2;s++)for(let r=0;r<=2;r++){let a=Math.floor(e)+r-(r?0:0),o=Math.floor(t)+s,l=D.nodeAt.get(o*D.size+a);if(!l||!D.explored[o*D.size+a])continue;let c=l.t===0?0.55:0.15,h=Math.min(Math.hypot(a+0.5-e,o+0.5-t),Math.hypot(a+0.5-c-e,o+0.5-c-t));if(h<i)i=h,n={id:l.id,x:a+0.5,y:o+0.5}}return n}function Rb(e,t,n,i){let s=Math.min(e,n),r=Math.max(e,n),a=Math.min(t,i),o=Math.max(t,i),l=[...D.units.values()].filter((u)=>{if(!ui(u))return!1;let d=Q.screen(u.x,0.4,u.y);return d.x>=s&&d.x<=r&&d.y>=a&&d.y<=o}),c=l.filter((u)=>u.t!=="villager"&&u.t!=="scout"),h=l.filter((u)=>u.t==="villager");if(l.length)Mn((c.length?c:h.length?h:l).map((u)=>u.id)),De("tap")}var Am=(e,t)=>{let n=D.buildingAt(e+0.5,t+0.5);return n?.t==="wall"&&n.o===D.you};function Ca(e,t,n){for(let i=0;i<ke[e].size;i++)for(let s=0;s<ke[e].size;s++)if(!D.tileFree(t+s,n+i)&&!(e==="gate"&&Am(t+s,n+i)))return!1;return!0}var yl=2;function wu(e,t){if(!xe)return;if(xe.t==="wall"){let i=(s)=>Math.max(1,Math.min(D.size-2,Math.floor(s)));if(yl===1)xe.x=i(e),xe.y=i(t);else xe.x2=i(e),xe.y2=i(t);Rn();return}let n=ke[xe.t].size;xe.x=Math.max(1,Math.min(D.size-1-n,Math.round(e-n/2))),xe.y=Math.max(1,Math.min(D.size-1-n,Math.round(t-n/2))),Rn()}function Rm(e,t,n){let i=Ii(),s=Q.ground(Tt.clientWidth/2,Tt.clientHeight*0.42),r=t??s.x,a=n??s.y,o=ke[e].size;if(xe={t:e,x:0,y:0,x2:0,y2:0},e==="wall"){xe.x=Math.floor(r)-3,xe.y=Math.floor(a)+3,xe.x2=Math.floor(r)+3,xe.y2=Math.floor(a)-3,yl=2,Rn();return}wu(r,a);let l=1e9,c=xe.x,h=xe.y;for(let u=-7;u<=7;u++)for(let d=-7;d<=7;d++){let f=Math.hypot(d,u);if(f<l&&Ca(e,xe.x+d,xe.y+u))l=f,c=xe.x+d,h=xe.y+u}xe.x=c,xe.y=h,Rn()}function Cb(){if(!xe)return;let{t:e,x:t,y:n,x2:i,y2:s}=xe,r=ke[e].size;if(e==="wall"){xt({c:"wall",ids:Ii().map((h)=>h.id),x0:t,y0:n,x1:i,y1:s}),De("build");let l=Math.max(1,Math.hypot(i-t,s-n)),c=(h)=>Math.max(1,Math.min(D.size-2,Math.round(h)));xe={t:e,x:i,y:s,x2:c(i+(i-t)/l*5),y2:c(s+(s-n)/l*5)},yl=2,Rn();return}if(!Ca(e,t,n)){St("Hier ist kein Platz"),De("warn");return}let a=Ii().sort((l,c)=>Math.hypot(l.x-t,l.y-n)-Math.hypot(c.x-t,c.y-n));if(e==="farm")a=a.slice(0,1);xt({c:"place",ids:a.map((l)=>l.id),b:e,x:t,y:n}),De("build");let o=(e==="farm"||e==="house")&&hi(Zt(e,gn(),D.me.walls),2);if(xe=null,e==="farm"){for(let l of a)if(Nt.size>1)Nt.delete(l.id)}if(o&&e==="farm"&&Ii().length)Rm(e,t+r*1.5,n+r/2);Rn()}var Jn=new Map,Ls=!1,$t=null,pl=0,yr=!1,_a=0,Zn={x:0,y:0},lm=Vt("box");function Ta(e){if(!$t){lm.style.display="none";return}Object.assign(lm.style,{display:"block",left:Math.min($t.x0,e.x)+"px",top:Math.min($t.y0,e.y)+"px",width:Math.abs(e.x-$t.x0)+"px",height:Math.abs(e.y-$t.y0)+"px"})}Tt.addEventListener("pointerdown",(e)=>{if(Cl(),Ft!=="game")return;try{Tt.setPointerCapture(e.pointerId)}catch{}let t={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp,moved:!1,mouse:e.pointerType==="mouse",button:e.button};if(Jn.set(e.pointerId,t),Zn={x:0,y:0},clearTimeout(pl),yr=!1,Jn.size===1){if(xe){let n=Q.ground(t.x,t.y),i=ke[xe.t].size;if(xe.t==="wall"){let s=Math.hypot(n.x-xe.x-0.5,n.y-xe.y-0.5),r=Math.hypot(n.x-xe.x2-0.5,n.y-xe.y2-0.5);yr=Math.min(s,r)<2,yl=yr&&s<r?1:2}else yr=Math.hypot(n.x-xe.x-i/2,n.y-xe.y-i/2)<i*0.7+1.2}else if(Ls)$t={x0:t.x0,y0:t.y0};else if(!t.mouse&&D.you>=0)pl=setTimeout(()=>{if(!t.moved&&Jn.size===1)$t={x0:t.x0,y0:t.y0},navigator.vibrate?.(25),Ta(t)},300)}else $t=null,Ta(t),_a=0});Tt.addEventListener("pointermove",(e)=>{let t=Jn.get(e.pointerId);if(!t)return;let{x:n,y:i}=t;if(t.x=e.clientX,t.y=e.clientY,!t.moved&&Math.hypot(t.x-t.x0,t.y-t.y0)>(t.mouse?5:11)){t.moved=!0,clearTimeout(pl);let a=!t.mouse&&e.timeStamp-t.t>300&&Jn.size===1;if((t.mouse&&t.button===0||a)&&!xe&&!$t&&D.you>=0)$t={x0:t.x0,y0:t.y0}}if(Jn.size===2){let[a,o]=[...Jn.values()],l=Math.hypot(a.x-o.x,a.y-o.y),c=(a.x+o.x)/2,h=(a.y+o.y)/2;if(_a)Q.dist*=_a/l,Q.pan(c+(n-t.x)/2,h+(i-t.y)/2,c,h);_a=l,a.moved=o.moved=!0;return}if($t){Ta(t);return}if(!t.moved)return;if(yr&&xe){let a=Q.ground(t.x,t.y-(t.mouse?0:46));wu(a.x,a.y);return}let s=Q.target.x,r=Q.target.z;Q.pan(n,i,t.x,t.y),Zn={x:Zn.x*0.6+(Q.target.x-s)*0.4,y:Zn.y*0.6+(Q.target.z-r)*0.4}});var Cm=(e)=>{let t=Jn.get(e.pointerId);if(!t)return;if(Jn.delete(e.pointerId),clearTimeout(pl),_a=0,$t){if(Math.hypot(t.x-$t.x0,t.y-$t.y0)>12){Rb($t.x0,$t.y0,t.x,t.y),Ls=!1,$t=null,Ta(t);return}if($t=null,Ta(t),!Ls)return}if(!t.moved&&e.type==="pointerup"&&!Jn.size)Em(t.x,t.y);if(t.moved&&!yr)return;Zn={x:0,y:0}};Tt.addEventListener("pointerup",Cm);Tt.addEventListener("pointercancel",Cm);Tt.addEventListener("contextmenu",(e)=>e.preventDefault());Tt.addEventListener("wheel",(e)=>{if(e.preventDefault(),Ft==="game"){let t=Q.ground(e.clientX,e.clientY);Q.dist*=Math.exp(e.deltaY*0.0012),Q.placeCamera();let n=Q.ground(e.clientX,e.clientY);Q.target.x+=t.x-n.x,Q.target.z+=t.y-n.y}},{passive:!1});var Yn=new Set;window.addEventListener("keydown",(e)=>{if(e.target instanceof HTMLInputElement){if(e.key==="Enter"){let t=On.querySelector(".cta");if(t)Ia(t.dataset.a)}return}if(Yn.add(e.key.toLowerCase()),e.key==="Escape")xe=null,Mn([])});window.addEventListener("keyup",(e)=>Yn.delete(e.key.toLowerCase()));window.addEventListener("blur",()=>Yn.clear());var yu=null,Tu=(e)=>e?.closest("[data-a]")?.dataset.a??"";document.addEventListener("pointerdown",(e)=>{if(Cl(),yu={a:Tu(e.target),x:e.clientX,y:e.clientY},!Kt.hidden&&!e.target.closest("#pop,#menuBtns"))Kt.hidden=!0});document.addEventListener("pointerup",(e)=>{let t=yu;if(yu=null,t?.a&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<14&&Tu(document.elementFromPoint(e.clientX,e.clientY))===t.a)Ia(t.a)});document.addEventListener("click",(e)=>{if(e.detail===0){let t=Tu(e.target);if(t)Ia(t)}});function dl(e,t){let n=Q.dist*(Tt.clientHeight<480?0.13:0.08);Q.target.x=e+n,Q.target.z=t+n}var Ib=0,Pb=0;function Ia(e){let[t,n]=e.split(":"),i=Number(n);switch(t){case"create":ya(iu());break;case"join":ya(Kn);break;case"open":ya(n);break;case"solo":vb();break;case"leave":Pt?.close(),Pt=null,Kn="";try{history.replaceState(null,"",location.pathname)}catch{}Sm(),_m();break;case"tv":open(`${location.pathname}?room=${Kn}&watch=1`,"_blank");break;case"color":Pt?.send({t:"me",color:"next"});break;case"myteam":Pt?.send({t:"me",team:"next"});break;case"fac":Ji=i,wa();break;case"setfac":{let s=Ji;if(Ji=-1,n)Pt?.send(s===Ps?.you?{t:"me",faction:i}:{t:"faction",i:s,f:i});wa();break}case"bot":case"team":case"kick":Pt?.send({t,i});break;case"bot+":case"pace":case"land":Pt?.send({t});break;case"start":Pt?.send({t:"start"}),hm();break;case"again":Pt?.send({t:"again"});break;case"idle":{let s=[...D.units.values()].filter((r)=>ui(r)&&r.t==="villager"&&r.anim===0);if(s.length){let r=s[Ib++%s.length];Mn([r.id]),dl(r.x,r.y),De("tap")}break}case"farmers":{let s=[...D.units.values()].filter((r)=>ui(r)&&r.t==="villager");if(s.length)Mn(s.map((r)=>r.id)),De("tap");break}case"group":if(Ls=!Ls,Ls)xe=null,St("Ziehe jetzt einen Rahmen um deine Leute");De("tap");break;case"army":{let s=[...D.units.values()].filter((r)=>ui(r)&&r.t!=="villager"&&r.t!=="scout"&&r.t!=="trader");if(s.length){Mn(s.map((a)=>a.id));let r=s[0];if(Math.hypot(r.x-Q.target.x,r.y-Q.target.z)>Q.dist*0.6)dl(r.x,r.y);De("tap")}break}case"tc":{let s=[...D.buildings.values()].filter((r)=>r.o===D.you&&r.t==="tc");if(s.length){let r=s[Pb++%s.length];Mn([],r.id),dl(r.x,r.y),De("tap")}break}case"bell":xt({c:"bell"});break;case"none":Mn([]);break;case"retreat":xt({c:"retreat",ids:[...Nt]}),De("order");break;case"job":xt({c:"job",ids:Ii().map((s)=>s.id),r:n}),De("order");break;case"hold":{let s=xl().map((a)=>a.id),r=!s.every((a)=>xa.has(a));for(let a of s)if(r)xa.add(a);else xa.delete(a);xt({c:"hold",ids:s,on:r}),De("order"),Rn();break}case"eject":xt({c:"eject",id:wt}),De("order");break;case"sell":case"buy":xt({c:"trade",r:n,buy:t==="buy"}),De("tap");break;case"tab":xu=i,Su=0,Rn();break;case"ring":xt({c:"ring",ids:Ii().map((s)=>s.id)}),xe=null,De("build"),Rn();break;case"gatehere":{let s=D.buildings.get(wt),r=[...D.units.values()].filter((l)=>ui(l)&&l.t==="villager");if(!s||!r.length)break;let a=r.sort((l,c)=>Math.hypot(l.x-s.x,l.y-s.y)-Math.hypot(c.x-s.x,c.y-s.y))[0],o=[[0,0],[-1,0],[0,-1],[-1,-1]].find(([l,c])=>Ca("gate",s.tx+l,s.ty+c));if(!o)St("Hier passt kein Tor, daneben muss eine Reihe frei sein"),De("warn");else if(!hi(Zt("gate",gn(),D.me.walls)))St(ol(Zt("gate",gn(),D.me.walls))),De("warn");else xt({c:"place",ids:[a.id],b:"gate",x:s.tx+o[0],y:s.ty+o[1]}),De("build"),Mn([]);break}case"way":xt({c:"tech",id:wt,k:"age",path:n}),On.innerHTML="",De("tap");break;case"noway":On.innerHTML="";break;case"folk":pa(`<div class="folk"><b>${dn[Ci()].name}</b>${_u(dn[Ci()])}${D.me.path.map((s)=>`<span class="plus"><b>${hn[s].name}:</b> ${hn[s].info}</span>`).join("")}</div>`,"folk");break;case"build":{let s=n,r={...ke[s],cost:Zt(s,gn(),D.me.walls)};if(D.me.age<r.age)St(`${r.name} gibt es ab der ${xn[r.age]}. Entwickle dein Rathaus weiter!`),De("warn");else if(!hi(r.cost))St(ol(r.cost)),De("warn");else Rm(s),De("tap");break}case"place":Cb();break;case"noplace":xe=null,Rn();break;case"train":{let s=n,r=zn(s,gn()),a=Qn(s,Ci());if(D.me.age<a)St(`Dafür brauchst du die ${xn[a]}`),De("warn");else if(!hi(r))St(ol(r)),De("warn");else xt({c:"train",id:wt,u:s}),De("tap");break}case"auto":xt({c:"auto",id:wt,u:D.own.get(wt)?.auto?null:n}),De("tap");break;case"tech":{let s=Eu(n);if(s&&D.me.age<s.age)St(`Dafür brauchst du die ${xn[s.age]}`),De("warn");else if(s&&!hi(s.cost))St(ol(s.cost)),De("warn");else if(n==="age")bb(),De("tap");else xt({c:"tech",id:wt,k:n}),De("tap");break}case"cancel":xt({c:"cancel",id:wt,i});break;case"rally":xt({c:"rallyRes",id:wt,r:D.own.get(wt)?.rallyRes===n?null:n}),De("tap");break;case"del":if(xr)xt({c:"del",id:wt}),xr=!1;else xr=!0,Rn(),setTimeout(()=>{xr=!1},3000);break;case"goal":Au=!0,Vt("goal").innerHTML="";break;case"shouts":pa(Ar.map((s,r)=>`<button data-a="shout:${r}">${jt(s)}</button>`).join(""),"shouts");break;case"shout":Pt?.send({t:"shout",i}),Kt.hidden=!0;break;case"menu":pa(`<button data-a="pause">${D.pause?"Weiterspielen":"Pause"}</button><button data-a="mute">${Zu()?"Ton einschalten":"Ton ausschalten"}</button><button data-a="full">Vollbild</button><button data-a="quality">Grafik: ${["einfach","mittel","hoch"][Q.quality]}</button>${D.you>=0?'<button data-a="folk">Mein Volk</button>':""}<button data-a="help">So geht’s</button>${D.you>=0?'<button class="red" data-a="resign">Aufgeben</button>':'<button class="red" data-a="leave">Beenden</button>'}`,"menu");break;case"pause":Pt?.send({t:"pause"}),Kt.hidden=!0;break;case"mute":Ju(),Kt.hidden=!0;break;case"full":hm(),Kt.hidden=!0;break;case"quality":Lm=!1,Q.setQuality((Q.quality+2)%3),Kt.hidden=!0,Ia("menu");break;case"help":pa('<div style="padding:4px 6px;line-height:1.35">Tippen: auswählen oder Befehl geben<br>Doppelt tippen: alle dieser Art<br>Halten und ziehen oder Rahmen-Knopf: Gruppe auswählen<br>Ziehen: Karte bewegen, zwei Finger: Zoom<br><br>Speere schlagen Reiter und Elefanten, Reiter schlagen Schützen, Schützen schlagen Fußsoldaten, Plänkler schlagen Schützen, Schwerter schlagen Speere. Rammböcke und Katapulte brechen Mauern.<br><br>Mauern: Dorfbewohner wählen, „Befestigung“, dann die Enden der Linie ziehen. Tippe auf eine fertige Mauer, um ein Tor einzusetzen oder alle Mauern auszubauen. Kämpfer in Turm oder Burg: auswählen und darauf tippen.<br><br>Du gewinnst, wenn alle gegnerischen Rathäuser fallen oder dein Weihnachtsbaum 2½ Minuten steht.</div>',"help");break;case"resign":pa('<button data-a="none2">Weiterspielen</button><button class="red" data-a="resign2">Ja, aufgeben</button>',"resign");break;case"resign2":Kt.hidden=!0,xt({c:"resign"});break;case"none2":Kt.hidden=!0;break}}var cm="";function pa(e,t){if(!Kt.hidden&&cm===t&&t!=="menu"){Kt.hidden=!0;return}cm=t,Kt.innerHTML=e,Kt.hidden=!1}function hm(){if(!document.fullscreenElement&&matchMedia("(pointer: coarse)").matches)document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})}var hi=(e,t=1)=>D.me.food>=(e.food??0)*t&&D.me.wood>=(e.wood??0)*t&&D.me.gold>=(e.gold??0)*t;function ol(e){let t=[];if(D.me.food<(e.food??0))t.push(`${e.food-D.me.food} Nahrung`);if(D.me.wood<(e.wood??0))t.push(`${e.wood-D.me.wood} Holz`);if(D.me.gold<(e.gold??0))t.push(`${e.gold-D.me.gold} Gold`);return`Es fehlen noch ${t.join(" und ")}`}var Lb=(e)=>`<span class="c">${e.food?`<i class="f ${D.me.food<e.food?"no":""}">${e.food}</i>`:""}${e.wood?`<i class="w ${D.me.wood<e.wood?"no":""}">${e.wood}</i>`:""}${e.gold?`<i class="g ${D.me.gold<e.gold?"no":""}">${e.gold}</i>`:""}</span>`,gr=(e,t,n,i,s,r="",a="")=>`<button class="cookie ${s?"off":""} ${a}" data-a="${e}"><img src="${mn[t]??""}" alt=""><span class="n">${n}</span>${i?Lb(i):r}</button>`;function Eu(e){let t=e==="age"?D.me.age-1:D.me[e],n=Yt[e].levels[t];return n&&{...n,cost:Ui(e,t,gn())}}var um={age:"age",tools:"villager",weapons:"sword",armor:"knight",walls:"walls",towers:"towers",plough:"farm",cart:"trader",arrows:"archer",horses:"scout",siege:"ram",medicine:"healer"},Nb=(e)=>e.t==="wall"?wr[e.lvl]:e.t==="gate"?Ml[e.lvl]:e.t==="tower"?Sl[e.lvl]:ke[e.t].name,pu='<button class="x" data-a="none" aria-label="Auswahl aufheben"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',Im=(e)=>[e.food&&`${e.food} Nahrung`,e.wood&&`${e.wood} Holz`,e.gold&&`${e.gold} Gold`].filter(Boolean).join(", ");function Db(){let e=Ii()[0],t=[...D.buildings.values()].filter((l)=>l.o===D.you&&l.t==="tc").sort((l,c)=>e?Math.hypot(l.x-e.x,l.y-e.y)-Math.hypot(c.x-e.x,c.y-e.y):0)[0];if(!t)return"";let{gates:n,walls:i}=Da(t.x,t.y),s=i.filter(([l,c])=>D.tileFree(l,c)).length,r=n.filter(([l,c])=>Ca("gate",l,c)&&!D.buildingAt(l+0.5,c+0.5)).length,a=Zt("wall",gn(),D.me.walls),o=Zt("gate",gn(),D.me.walls);return s+r?Im({wood:(a.wood??0)*s+(o.wood??0)*r,gold:(a.gold??0)*s+(o.gold??0)*r}):"steht schon"}var Ea="",Aa="",Ra="";function Rn(){let e="",t=xl(),n=D.buildings.get(wt);if(xe?.t==="wall"){let s=Os(xe.x,xe.y,xe.x2,xe.y2).filter(([l,c])=>D.tileFree(l,c)),r=Zt("wall",gn(),D.me.walls),a=s.length,o={wood:(r.wood??0)*a,gold:(r.gold??0)*a};e=`<div class="head"><div class="sp"><h3>${wr[D.me.walls]} bauen</h3><p>Ziehe die Enden der Linie. Bäume und Gebäude schließen die Mauer mit ab.</p></div>${pu.replace('data-a="none"','data-a="noplace"')}</div>
      <div class="confirm"><button class="plain" data-a="ring">Ring ums Dorf<small>${Db()}</small></button><button class="cta" data-a="place" ${a&&hi(r)?"":"disabled"}>${a} ${a===1?"Teil":"Teile"} bauen<small>${Im(o)}</small></button></div>`}else if(xe){let s=ke[xe.t],r=Ca(xe.t,xe.x,xe.y);e=`<div class="head"><div class="sp"><h3>${s.name} bauen</h3><p>${r?"Ziehe es an die richtige Stelle":"Hier ist kein Platz"}</p></div></div>
      <div class="confirm"><button class="plain" data-a="noplace">Abbrechen</button><button class="cta" data-a="place" ${r?"":"disabled"}>Hier bauen</button></div>`}else if(t.length){let s=new Map;for(let o of t)s.set(o.t,(s.get(o.t)??0)+1);let r=s.get("villager")??0,a=s.size===1?Ie[t[0].t]:null;if(e=`<div class="head"><div class="who">${[...s].map(([o,l])=>`<span><img src="${mn[o]}" alt="${Ie[o].name}">${l>1?`<b>${l}</b>`:""}</span>`).join("")}</div>
      <div class="sp"><h3>${a?Sr(t[0].t,D.me.age):"Truppe"}</h3>${r===t.length?`<div class="tabs">${bl.map((o,l)=>`<button class="${l===xu?"on":""}" data-a="tab:${l}">${o.name}</button>`).join("")}</div>`:""}<p>${r===t.length?"":a?a.info:`${t.length} Figuren`}</p></div>
      ${r<t.length?`<button class="txt ${t.every((o)=>xa.has(o.id))?"on":""}" data-a="hold">Halten</button><button class="txt" data-a="retreat">Rückzug</button>`:""}${pu}</div>`,r)e+=`<div class="row">${bl[r===t.length?xu:0].list.map((o)=>{let l={...ke[o],name:o==="wall"?wr[D.me.walls]:o==="gate"?Ml[D.me.walls]:o==="tower"?Sl[D.me.towers]:ke[o].name,cost:Zt(o,gn(),D.me.walls)},c=D.me.age<l.age;return gr("build:"+o,o,l.name,c?null:l.cost,c||!hi(l.cost),c?`<span class="c">${xn[l.age]}</span>`:"")}).join("")}</div>`}else if(n){let s=ke[n.t],r=n.o===D.you,a=D.own.get(n.id);if(e=`<div class="head"><div class="who"><span><img src="${mn[n.t]}" alt=""></span></div><div class="sp"><h3>${Nb(n)}${r?"":` von ${jt(D.players[n.o].name)}`}</h3><p>${n.prog<1?`Im Bau: ${Math.floor(n.prog*100)} %`:a?.held?`${a.held} von ${s.hold} Plätzen besetzt`:s.info}</p></div>
      ${r&&a?.held&&n.t!=="tc"?'<button class="txt" data-a="eject">Ausrücken</button>':""}
      ${r&&(n.t!=="tc"||n.prog<1)?`<button class="txt" data-a="del">${xr?"Wirklich?":n.prog<1?"Abbrechen":"Abreißen"}</button>`:""}${pu}</div>`,r&&n.prog>=1){let o=a?.queue??[],l="",c=ns(n.t,Ci());for(let u of c){let d={cost:zn(u,gn())},f=D.me.age<Qn(u,Ci());l+=gr("train:"+u,u,Sr(u,D.me.age),f?null:d.cost,f||!hi(d.cost),`<span class="c">${xn[Qn(u,Ci())]}</span>`)}for(let u of Object.keys(Yt)){if(!Yt[u].at.includes(n.t))continue;let d=Eu(u),f=[...D.own.values()].some((y)=>y.queue.some((p)=>p[0]===u));if(!d||f)continue;let m=u==="age"?xn[D.me.age+1]:Yt[u].names?.[D.me[u]]??`${Yt[u].name}${Yt[u].levels.length>1?` ${D.me[u]+1}`:""}`;l+=gr("tech:"+u,um[u],m,D.me.age<d.age?null:d.cost,D.me.age<d.age||!hi(d.cost),`<span class="c">${xn[d.age]}</span>`,u==="age"?"sel":"")}if(n.t==="wall")l=gr("gatehere","gate","Tor einsetzen",Zt("gate",gn(),D.me.walls),!hi(Zt("gate",gn(),D.me.walls)))+l;if(n.t==="market")for(let u of["food","wood"]){let d=Oa(D.me.rates[u],gn()),f=ka(D.me.rates[u],gn());l+=gr("sell:"+u,u,`${Fi} verkaufen`,null,D.me[u]<Fi,`<span class="c"><i class="g">+${d}</i></span>`)+gr("buy:"+u,u,`${Fi} kaufen`,{gold:f},D.me.gold<f)}if(l)e+=`<div class="row">${l}</div>`;let h=c[0];if(h||o.length)e+=`<div class="queue">${o.map((u,d)=>`<button data-a="cancel:${d}" aria-label="Abbrechen" style="--p:${d?0:u[1]}%"><img src="${mn[um[u[0]]??u[0]]}" alt=""></button>`).join("")}
          ${h?`<div class="seg">${n.t==="tc"?`Neue zu: ${["food","wood","gold"].map((u)=>`<button class="${a?.rallyRes===u?"on":""}" data-a="rally:${u}"><img src="${mn[u]}" alt="${u}"></button>`).join("")}`:""}<button class="${a?.auto?"on":""}" data-a="auto:${h}" aria-label="Endlos ausbilden"><svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4M3 11V9a2 2 0 012-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 01-2 2H3"/></svg></button></div>`:""}</div>`}}if(e===Ea)return;Ea=e;let i=al.querySelector(".row")?.scrollLeft??0;if(al.innerHTML=e,al.hidden=!e,Vt("bottom").classList.toggle("sel",!!e),Su++){let s=al.querySelector(".row");if(s)s.scrollLeft=i}}function Ub(){let e=D.me,t=`<span><img src="${mn.food}" alt="Nahrung">${e.food}</span><span><img src="${mn.wood}" alt="Holz">${e.wood}</span><span><img src="${mn.gold}" alt="Gold">${e.gold}</span><span class="${e.pop>=e.cap?"full":""}"><img src="${mn.villager}" alt="Einwohner">${e.pop}/${e.cap}</span>`;if(t!==Ra)Vt("res").innerHTML=Ra=t;let n=0,i=0,s=0;for(let o of D.units.values())if(ui(o)){if(o.t==="villager"){if(o.anim===0)n++;s++}else if(o.t!=="scout"&&o.t!=="trader")i++}let r=D.wonder&&D.buildings.has(D.wonder.o)?"":"",a=`<button class="${n?"":"dim"}" data-a="idle" aria-label="Untätige Dorfbewohner"><svg viewBox="0 0 24 24"><path d="M5 7h7l-7 8h7M14 4h5l-5 6h5"/></svg>${n?`<i>${n}</i>`:""}</button>
    <button data-a="farmers" aria-label="Alle Dorfbewohner auswählen"><img src="${mn.villager}" alt=""><i class="n">${s}</i></button>
    <button class="${i?"":"dim"}" data-a="army" aria-label="Armee auswählen"><img src="${mn.spear}" alt="">${i?`<i class="n">${i}</i>`:""}</button>
    <button class="${Ls?"on":""}" data-a="group" aria-label="Gruppe mit Rahmen auswählen"><svg viewBox="0 0 24 24"><path stroke-dasharray="3.2 3" d="M4 4h16v16H4z"/><path d="M9 13.5a3 3 0 106 0 3 3 0 10-6 0"/></svg></button>
    <button data-a="tc" aria-label="Zum Rathaus"><img src="${mn.tc}" alt=""></button>
    <button class="${e.bell?"on":""}" data-a="bell" aria-label="Alarmglocke: Dorfbewohner ins Rathaus"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg></button>${r}`;if(a!==Aa)Vt("quick").innerHTML=Aa=a;Rn(),Fb()}var vr=new Set,Au=!1,vu=!1;function Fb(){let e=Vt("goal"),t="";if(D.wonder){let i=[...D.buildings.values()].some((r)=>r.t==="wonder"&&r.o===D.wonder.o),s=Math.max(0,Math.ceil(zs-(D.tick-D.wonder.tick)/un));if(!i&&D.you>=0)D.wonder=null;else t=`${D.ally(D.wonder.o)?"Verteidigt euren Weihnachtsbaum":`Weihnachtsbaum von ${jt(D.players[D.wonder.o].name)}`}: noch ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}else if(D.pause)t='Pause <button data-a="pause">Weiter</button>';else if(!Au&&D.you>=0&&!kn){let i=[...D.buildings.values()].filter((h)=>h.o===D.you),s=(h)=>i.some((u)=>u.t===h),r=0,a=0,o=0;for(let h of D.units.values())if(ui(h)){if(h.t==="villager"){if(r++,!h.anim)a++}else if(h.t!=="scout")o++}if(o>=6)vu=!0;let l=[[r>0&&a<3||vr.has("work"),"Tippe auf einen Dorfbewohner und dann auf die roten Beeren. Mehrere wählst du mit dem Rahmen-Knopf aus."],[r>6||[...D.own.values()].some((h)=>h.queue.length>0)||vr.has("train"),"Tippe auf dein Rathaus und bilde Dorfbewohner aus. Mehr Leute heißt mehr Vorräte."],[s("house"),"Wähle Dorfbewohner aus und baue ein Haus, sonst wird es zu eng."],[s("depot"),"Baue ein Lager direkt neben den Wald. Kurze Wege bringen viel mehr Holz."],[s("barracks")||s("range"),"Baue eine Kaserne für deine ersten Speerträger."],[D.me.age>1,"Sammle 400 Nahrung und führe dein Dorf im Rathaus in die Griechenzeit."],[D.me.age<2||s("smithy"),"Baue eine Schmiede und verbessere dort deine Werkzeuge."],[vu,"Stelle eine Armee auf. Der Knopf mit dem Speer wählt alle Kämpfer aus."]];if(l[0][0])vr.add("work");if(l[1][0])vr.add("train");let c=l.find((h)=>!h[0]);if(c)t=`<span>${c[1]}</span><button data-a="goal">Aus</button>`}let n=D.peace-D.tick/un;if(n>0&&D.you>=0&&!kn){let i=Math.ceil(n/5)*5,s=`Frieden noch ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`;t=t?t.replace("<span>",`<span><small>${s}</small>`):s}if(e.dataset.h!==t)e.dataset.h=t,e.innerHTML=t,Ds.classList.toggle("with-goal",!!t)}var ba=Vt("mini"),Ct=ba.getContext("2d");function Ob(){let e=D.size,t=Q.u.uFogOn.value<0.5;if(ba.width!==e*2)ba.width=ba.height=e*2;let n=Ct.createImageData(e,e),i=n.data;for(let s=0;s<e*e;s++){let r=t||D.explored[s],a=t||D.vis[s],o=D.nodeAt.get(s),l=214,c=226,h=243;if(D.terrain[s]==="1")l=120,c=180,h=215;else if(o)if(o.t===0)l=48,c=105,h=72;else if(o.t===1)l=226,c=50,h=70;else l=250,c=190,h=40;let u=r?a?1:0.6:0;i[s*4]=r?l*u:14,i[s*4+1]=r?c*u:26,i[s*4+2]=r?h*u:52,i[s*4+3]=255}kb(n).then((s)=>{Ct.imageSmoothingEnabled=!1,Ct.drawImage(s,0,0,e*2,e*2);for(let l of D.buildings.values()){Ct.fillStyle=tn[D.players[l.o].color];let c=l.t==="farm"?0:1;Ct.fillRect(l.tx*2-c,l.ty*2-c,l.size*2+c*2,l.size*2+c*2)}for(let l of D.units.values())Ct.fillStyle=tn[D.players[l.o].color],Ct.fillRect(l.x*2-1.5,l.y*2-1.5,3,3);for(let l of D.gifts.values())Ct.fillStyle="#fff",Ct.fillRect(l.x*2-3,l.y*2-3,6,6),Ct.fillStyle="#e0183a",Ct.fillRect(l.x*2-2,l.y*2-2,4,4);va=va.filter((l)=>Q.time-l.t<4);for(let l of va)Ct.strokeStyle=l.color,Ct.lineWidth=2.5,Ct.beginPath(),Ct.arc(l.x*2,l.y*2,(Q.time-l.t)%1*24+2,0,7),Ct.stroke();let{clientWidth:r,clientHeight:a}=Tt,o=[[0,0],[r,0],[r,a],[0,a]].map(([l,c])=>Q.ground(l,c));Ct.strokeStyle="#fff",Ct.lineWidth=2,Ct.beginPath(),o.forEach((l,c)=>c?Ct.lineTo(l.x*2,l.y*2):Ct.moveTo(l.x*2,l.y*2)),Ct.closePath(),Ct.stroke()})}var kb=(e)=>createImageBitmap(e),Pm=(e)=>{let t=Vt("mapWrap").getBoundingClientRect(),n=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2,s=ba.clientWidth,r=Math.SQRT1_2,a=(n*r+i*r)/s+0.5,o=(-n*r+i*r)/s+0.5;if(a>-0.1&&o>-0.1&&a<1.1&&o<1.1)Q.target.x=a*D.size,Q.target.z=o*D.size};Vt("mapWrap").addEventListener("pointerdown",(e)=>{Vt("mapWrap").setPointerCapture(e.pointerId),Pm(e)});Vt("mapWrap").addEventListener("pointermove",(e)=>{if(e.buttons)Pm(e)});var dm=performance.now(),fm=0,pm=0,mm=0,gm=0,xm=0,mu=0,ll=0,Lm=!0;function Bb(e,t,n){let i=Math.min(1,(t-e.at)/115);if(e.x=e.sx+(e.tx-e.sx)*i,e.y=e.sy+(e.ty-e.sy)*i,!Q.inView(e.x,e.y))return;let s=e.tdir-e.dir;s=Math.atan2(Math.sin(s),Math.cos(s)),e.dir+=s*Math.min(1,n*12);let r=e.anim===1;if(e.walk+=((r?1:0)-e.walk)*Math.min(1,n*10),r)e.phase+=n*D.mv*Ie[e.t].speed*(e.t==="elephant"?1.9:Ie[e.t].mounted?3.1:e.t==="ram"||e.t==="trader"?2.4:5.2);let a="idle",o=t/5200%1,l=t/1000+e.id*0.37;if(r)a=e.t==="villager"&&e.carry?["","carryF","carryW","carryG"][e.carry]:"walk",o=e.phase/6.2832;else if(e.anim>=2){a=e.anim===3&&D.buildingAt(e.x,e.y)?.t==="farm"?"farm":["","","chop","pick","mine","build","attack"][e.anim];let u=e.anim===6?Ie[e.t].cd/D.mv:e.anim===3?3.2:1.35;o=l%u/u;let d=Math.floor(l/u+0.5);if(d!==e.beat){e.beat=d;let f=e.x+Math.cos(e.dir)*0.6,m=e.y+Math.sin(e.dir)*0.6;if(e.anim===2)Q.burst(f,m,3,[0.5,0.36,0.22],0.7,0.5),Is("chop",f,m);else if(e.anim===4)Q.burst(f,m,3,[1,0.75,0.3],0.7,0.4),Is("mine",f,m);else if(e.anim===5)Q.burst(f,m,2,[0.6,0.55,0.48],0.6,0.4),Is("build",f,m);else if(e.anim===6&&!Ie[e.t].projectile)Q.burst(f,m,3,[1,0.85,0.6],0.8,0.6),Is("sword",f,m)}}let c=D.stats[e.o]?.[0]??1;if(bn.body(e,c,a,o)||bn.hides(e))return;Q.unit(e.t,c,e.id,e.x,e.y,e.dir,D.players[e.o].color,a,o,Math.max(1,Math.ceil(e.hp/34)))}var Ru=[],gu=new Set;function Nm(){let e=D.forts(),t=D.size,n=[],i=new Set,s=(r,a,o)=>{let l=r>=0&&a>=0&&r<t?e.get(a*t+r):void 0;return l&&D.players[l.o].team===D.players[o].team?l:void 0};for(let r of e.values()){if(i.has(r.id))continue;i.add(r.id);let a=`w${r.lvl+1}_`;if(r.t==="gate"){let M=(b)=>b.filter(([R,P])=>s(R,P,r.o)),v=M([[r.tx-1,r.ty],[r.tx-1,r.ty+1],[r.tx+2,r.ty],[r.tx+2,r.ty+1]]),_=M([[r.tx,r.ty-1],[r.tx+1,r.ty-1],[r.tx,r.ty+2],[r.tx+1,r.ty+2]]),E=v.length>=_.length,S=E?v.map((b)=>b[1]):_.map((b)=>b[0]),x=S.length?S.reduce((b,R)=>b+R,0)/S.length+0.5:E?r.y:r.x;n.push({model:a+"gate",gate:r,x:E?r.x:x,y:E?x:r.y,ry:E?0:Math.PI/2,len:1,b:r});continue}let o=(M,v)=>s(r.tx+M,r.ty+v,r.o),l=o(1,0),c=o(-1,0),h=o(0,-1),u=o(0,1),d=!h&&!l&&o(1,-1),f=!u&&!l&&o(1,1),m=!u&&!c&&o(-1,1),y=!h&&!c&&o(-1,-1),p=(M,v,_)=>n.push({model:a+"wall",gate:null,x:r.x+M/2,y:r.y+v/2,ry:_,len:Math.hypot(M,v),b:r});if(l)p(1,0,0);if(u)p(0,1,Math.PI/2);if(f)p(1,1,-Math.PI/4);if(m)p(-1,1,Math.PI/4);if(c?.t==="gate")p(-1,0,0);if(h?.t==="gate")p(0,-1,Math.PI/2);if(!(l&&c&&!h&&!u||h&&u&&!l&&!c||d&&m&&!y&&!f||y&&f&&!d&&!m)||(r.tx+r.ty)%7===0)n.push({model:a+"post",gate:null,x:r.x,y:r.y,ry:0,len:1,b:r})}Ru=n}function Dm(e){requestAnimationFrame(Dm);let t=(e-dm)/1000,n=Math.min(0.1,t);if(dm=e,Cu(e,n),Lm&&(Ft==="game"||bn.open)&&!document.hidden&&t<0.5){if(mu+=t,ll++,ll>=90){if(mu/ll>0.03571428571428571&&Q.quality>0)Q.setQuality(Q.quality-1);mu=ll=0}}}function Cu(e,t){if(!D.size||Ft==="tv"&&!bn.open&&!(kn&&!D.units.size&&Vt("tv").hidden))return;let n=Q.target;if(Sn){let s=D.starts[0],r=e/14000;if(n.x=s.x+Math.cos(r)*3.5+(Tt.clientWidth>700?-4:0),n.z=s.y+Math.sin(r)*3.5+(Tt.clientWidth>700?4:Tt.clientHeight>Tt.clientWidth?5:0),Tt.clientWidth<=700)n.x+=5}else if(!bn.open&&!Jn.size){if(Math.abs(Zn.x)+Math.abs(Zn.y)>0.002){n.x+=Zn.x,n.z+=Zn.y;let a=Math.pow(0.02,t);Zn.x*=a,Zn.y*=a}let s=(Yn.has("arrowright")||Yn.has("d")?1:0)-(Yn.has("arrowleft")||Yn.has("a")?1:0),r=(Yn.has("arrowdown")||Yn.has("s")?1:0)-(Yn.has("arrowup")||Yn.has("w")?1:0);if(s||r){let a=Q.dist*t*0.8;n.x+=(s+r)*a,n.z+=(r-s)*a}}if(e-fm>700){fm=e;for(let s of D.units.values())if(s.anim===1)Q.tread(s.x,s.y,0.8,5);for(let s of D.buildings.values())if(s.t!=="wonder"&&s.t!=="wall")Q.tread(s.x,s.y,s.size*0.92,s.t==="farm"?190:175);Q.wearChanged()}if(e-pm>250){pm=e,gu.clear();for(let s of D.buildings.values())if(s.t==="gate"&&s.prog>=1){for(let r of D.units.values())if(Math.abs(r.x-s.x)<2.2&&Math.abs(r.y-s.y)<2.2&&D.players[r.o].team===D.players[s.o].team){gu.add(s.id);break}}}if(e-mm>200){if(mm=e,!D.all)D.look()}Q.updateFog(D.vis,D.explored,t,D.all||Q.u.uFogOn.value<0.5),bn.frame(e,t),Q.beginFrame();for(let s of D.units.values()){Bb(s,e,t);let r=Nt.has(s.id);if(r)Q.ring(s.x,s.y,Ie[s.t].siege||s.t==="elephant"||s.t==="trader"?0.8:Ie[s.t].mounted?0.66:s.t==="villager"?0.4:0.56,"#ffe2a8");if(!Sn&&!bn.open&&(r||s.hurt&&e-s.hurt<4000)&&s.hp<100)Q.bar(s.x,s.t==="elephant"?2.9:Ie[s.t].mounted?2.1:1.65,s.y,0.9,s.hp/100,D.ally(s.o)?0:1)}for(let s of D.buildings.values()){if(s.t!=="wall"&&s.t!=="gate"&&Q.inView(s.x,s.y,0.25))Q.building(s.t,s.age,s.tx,s.ty,D.players[s.o].color,s.prog,s.id,s.lvl);if(s.id===wt)Q.ring(s.x,s.y,s.size*0.74,s.o===D.you?"#ffffff":"#ff8a7a");if(!Sn&&!bn.open&&s.prog<1)Q.bar(s.x,s.t==="wall"?1.4:2.6,s.y,s.t==="wall"?0.7:1.6,s.prog,2);else if(!Sn&&!bn.open&&s.hp<100&&(s.id===wt||s.hurt&&e-s.hurt<6000))Q.bar(s.x,s.t==="tc"?4.6:s.t==="wall"?2.1:2.8,s.y,s.t==="wall"?0.9:2,s.hp/100,D.ally(s.o)?0:1);if(s.prog>=1&&Math.hypot(s.x-n.x,s.y-n.z)<Q.dist){let r=Q.height(s.x,s.y);if(s.t==="house"&&Math.random()<t*1.6)Q.smoke(s.x,r+1.5,s.y);if(s.t==="tc"&&Math.random()<t*2.2)Q.smoke(s.x,r+2.8,s.y);if(s.t==="smithy"&&Math.random()<t*3)Q.smoke(s.x-0.3,r+1.75,s.y-0.3,!0);if(s.t==="workshop"&&Math.random()<t*1.6)Q.smoke(s.x,r+1.7,s.y,!0);if(s.hp<55&&s.t!=="farm"&&Math.random()<t*9)Q.puff(s.x+(Math.random()-0.5)*s.size*0.6,r+1.1,s.y+(Math.random()-0.5)*s.size*0.6,{vy:1.3,max:0.7,size:0.32,grow:-0.2,r:1,g:0.5+Math.random()*0.3,b:0.12,a:0.9})}}for(let s of Ru)if(Q.inView(s.x,s.y,0.1))Q.rampart(s.gate&&gu.has(s.gate.id)?s.model+"_open":s.model,s.x,s.y,s.ry,s.len,D.players[s.b.o].color,s.b.prog);for(let s of D.gifts.values())Q.present(s.x,s.y,s.id);let i=D.own.get(wt);if(i?.rally){let[s,r]=i.rally;Q.ring(s,r,0.35+Math.sin(Q.time*5)*0.06,"#ffd05a")}ul=ul.filter((s)=>Q.time-s.t<0.55);for(let s of ul)Q.ring(s.x,s.y,0.75-(Q.time-s.t)*1.1,s.color);if(xe?.t==="wall"){for(let[s,r]of Os(xe.x,xe.y,xe.x2,xe.y2))Q.tile(s+0.5,r+0.5,D.tileFree(s,r)?"#7be08a":"#d8cba8");for(let[s,r]of[[xe.x,xe.y],[xe.x2,xe.y2]])Q.ring(s+0.5,r+0.5,0.8+Math.sin(Q.time*5)*0.08,"#ffd05a")}else if(xe){let s=ke[xe.t].size;for(let r=0;r<s;r++)for(let a=0;a<s;a++)Q.tile(xe.x+a+0.5,xe.y+r+0.5,D.tileFree(xe.x+a,xe.y+r)||xe.t==="gate"&&Am(xe.x+a,xe.y+r)?"#7be08a":"#ff4a3d");Q.building(xe.t,D.me.age,xe.x,xe.y,D.players[D.you].color,1,1,xe.t==="tower"?D.me.towers:D.me.walls)}if(ma.shift()?.(),Q.render(t),Ft==="game"&&!Ds.hidden){if(e-gm>220)gm=e,Ub();if(e-xm>330)xm=e,Ob()}}new ResizeObserver(()=>{Q.resize(),Q.placeCamera()}).observe(Tt);Tt.addEventListener("webglcontextlost",(e)=>{e.preventDefault(),location.reload()});async function zb(){if(matchMedia("(pointer: coarse)").matches)Q.setQuality(1);else Q.resize();try{Ri=location.protocol.startsWith("http")&&(await fetch("/health",{signal:AbortSignal.timeout(2500)})).ok}catch{Ri=!1}On.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Welt wird geladen</p><div class="load"><i id="bar"></i></div></div>';try{let e=matchMedia("(pointer: coarse)").matches;Q.setAssets(await Lp("world/",e,Math.min(e?2:8,Q.renderer.capabilities.getMaxAnisotropy()),(t)=>{let n=document.getElementById("bar");if(n)n.style.width=`${t*100}%`}))}catch(e){console.error(e),On.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Spielwelt konnte nicht geladen werden. Prüfe die WLAN-Verbindung zum Host-Handy.</p><button class="cta" onclick="location.reload()">Neu laden</button></div>';return}if(Sm(),Sa)Cu(performance.now(),0.016);if(Ri&&Sa)ya(Kn||iu(),!0);else if(Ri&&Kn&&Ns)ya(Kn);else _m();requestAnimationFrame(Dm)}zb();Object.assign(window,{wr:{S:D,scene:Q,eyes:bn,sel:Nt,select:Mn,act:Ia,tap:Em,step:Cu,send:xt,get link(){return Pt},get mode(){return Ft}}});
