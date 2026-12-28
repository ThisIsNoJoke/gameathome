var Ln=10,xi=0.1,fr=80,ns=[{name:"Gemütlich",info:"15 Min. Frieden",eco:0.42,move:0.78,peace:900},{name:"Normal",info:"6 Min. Frieden",eco:0.64,move:0.88,peace:360},{name:"Schnell",info:"kein Frieden",eco:1.1,move:1,peace:0}],da=1,Li=[{name:"Mittel",info:"kurze Wege",size:[64,80,96]},{name:"Groß",info:"Platz für jeden",size:[90,112,132]},{name:"Riesig",info:"weite Reisen",size:[120,144,168]}],Rs=1,fa=6,oe={villager:{name:"Dorfbewohner",info:"Sammelt Rohstoffe und baut",cost:{food:50},time:8,hp:35,atk:3,cd:1.4,range:0,speed:2.1,sight:7,armor:0,pierce:0,age:1,pop:1,military:!1,bonus:{building:0.4}},scout:{name:"Späher",info:"Schnell, erkundet die Karte",cost:{food:60},time:9,hp:60,atk:4,cd:1.4,range:0,speed:3.9,sight:11,armor:0,pierce:2,age:1,pop:1,military:!0,mounted:!0,bonus:{building:0.2}},spear:{name:"Speerträger",info:"Stark gegen Reiter und Elefanten",cost:{food:40,wood:25},time:9,hp:60,atk:6,cd:1.3,range:0.35,speed:2.1,sight:8,armor:1,pierce:0,age:1,pop:1,military:!0,bonus:{knight:3,scout:2.5,horsearcher:2.2,elephant:3.2,building:0.3}},archer:{name:"Bogenschütze",info:"Stark gegen Speer- und Schwertkämpfer",cost:{wood:35,gold:30},time:10,hp:38,atk:6,cd:1.5,range:5.5,speed:2.1,sight:9,armor:0,pierce:0,age:2,pop:1,military:!0,projectile:"arrow",bonus:{spear:1.5,sword:1.25,building:0.12}},knight:{name:"Ritter",info:"Stark gegen Bogenschützen",cost:{food:60,gold:65},time:14,hp:100,atk:9.5,cd:1.5,range:0,speed:3.2,sight:8,armor:2,pierce:3,age:3,pop:1,military:!0,mounted:!0,bonus:{archer:1.3,skirm:1.5,crossbow:1.3,healer:1.5,catapult:1.8,building:0.3}},catapult:{name:"Katapult",info:"Zertrümmert Gebäude",cost:{wood:160,gold:110},time:22,hp:80,atk:26,cd:4,range:8,speed:1.4,sight:10,armor:0,pierce:5,age:4,pop:2,military:!0,projectile:"boulder",splash:1.4,siege:!0,bonus:{building:5}},sword:{name:"Schwertkämpfer",info:"Stark gegen Speerträger und Gebäude",cost:{food:55,gold:20},time:10,hp:72,atk:8,cd:1.35,range:0,speed:2.15,sight:8,armor:2,pierce:1,age:2,pop:1,military:!0,bonus:{spear:1.45,skirm:1.4,ram:2.2,building:0.4}},skirm:{name:"Plänkler",info:"Billig, stark gegen Schützen",cost:{food:30,wood:35},time:8,hp:42,atk:4,cd:1.7,range:5,speed:2.25,sight:9,armor:0,pierce:4,age:2,pop:1,military:!0,projectile:"arrow",bonus:{archer:2.6,crossbow:2.2,horsearcher:2.2,building:0.12}},crossbow:{name:"Armbrustschütze",info:"Durchschlägt schwere Rüstung",cost:{wood:45,gold:50},time:12,hp:46,atk:11,cd:2.3,range:6,speed:1.95,sight:9,armor:0,pierce:1,age:4,pop:1,military:!0,projectile:"arrow",bonus:{knight:1.5,elephant:1.6,sword:1.3,building:0.15}},horsearcher:{name:"Reiterschütze",info:"Schießt und weicht schnell aus",cost:{wood:50,gold:65},time:14,hp:62,atk:7,cd:1.7,range:4.8,speed:3.3,sight:9,armor:0,pierce:1,age:4,pop:1,military:!0,mounted:!0,projectile:"arrow",bonus:{spear:1.2,sword:1.3,healer:1.5,building:0.12}},ram:{name:"Rammbock",info:"Bricht Mauern und Tore, Pfeile prallen ab",cost:{wood:170,gold:60},time:20,hp:190,atk:15,cd:2.4,range:0.5,speed:1.35,sight:7,armor:-2,pierce:60,age:3,pop:2,military:!0,siege:!0,bonus:{building:6.5}},elephant:{name:"Kriegselefant",info:"Walzt Truppen und Mauern nieder",cost:{food:170,gold:110},time:24,hp:340,atk:17,cd:1.9,range:0.5,speed:1.75,sight:8,armor:2,pierce:4,age:4,pop:3,military:!0,splash:1.2,bonus:{building:1.5}},healer:{name:"Heiler",info:"Heilt verletzte Kämpfer in der Nähe",cost:{food:40,gold:60},time:14,hp:40,atk:5,cd:1.5,range:4.5,speed:2.1,sight:9,armor:0,pierce:0,age:3,pop:1,military:!1,bonus:{}},trader:{name:"Händler",info:"Bringt Gold. Je weiter der Weg, desto mehr",cost:{wood:80,gold:30},time:14,hp:60,atk:0,cd:1,range:0,speed:2.2,sight:6,armor:0,pierce:0,age:2,pop:1,military:!1,bonus:{}},heroFoot:{name:"Held",info:"Führt zu Fuß",cost:{},time:22,hp:420,atk:19,cd:1.15,range:0,speed:2.35,sight:11,armor:3,pierce:3,age:2,pop:1,military:!0,bonus:{building:0.7}},heroBow:{name:"Held",info:"Kämpft aus der Ferne",cost:{},time:22,hp:330,atk:20,cd:1.3,range:6.5,speed:2.3,sight:11,armor:1,pierce:3,age:2,pop:1,military:!0,projectile:"arrow",bonus:{building:0.3}},heroHorse:{name:"Held",info:"Führt zu Pferd",cost:{},time:22,hp:400,atk:19,cd:1.25,range:0,speed:3.3,sight:11,armor:3,pierce:3,age:2,pop:1,military:!0,mounted:!0,bonus:{building:0.5}},heroBeast:{name:"Held",info:"Führt vom Elefanten aus",cost:{},time:22,hp:640,atk:25,cd:1.7,range:0.5,speed:2,sight:11,armor:3,pierce:5,age:2,pop:1,military:!0,splash:1.4,bonus:{building:1.6}},heroGiant:{name:"Held",info:"Überragt alle",cost:{},time:22,hp:760,atk:24,cd:1.8,range:0.9,speed:1.9,sight:13,armor:3,pierce:4,age:2,pop:1,military:!0,splash:1.5,bonus:{building:2}}},Wg={spear:["","Speerkämpfer","Hoplit","Legionär","Speerträger","Speerträger"],knight:["","Reiter","Reiter","Reiter","Ritter","Ritter"],sword:["","","Schwertkämpfer","Prätorianer","Schwertkämpfer","Schwertkämpfer"]},pa=(e,t)=>Wg[e]?.[t]??oe[e].name,Oe={tc:{name:"Rathaus",info:"Bildet Dorfbewohner aus. Fällt dein letztes Rathaus, bist du raus.",cost:{wood:300,gold:150},time:60,hp:4000,size:4,age:2,sight:11,pop:10,trains:["villager","scout"],drop:!0,atk:6,range:7.5,hold:20},house:{name:"Haus",info:"Platz für 8 weitere Leute",cost:{wood:40},time:12,hp:350,size:2,age:1,sight:5,pop:8},depot:{name:"Lager",info:"Abgabestelle. Neben Wald oder Gold bauen!",cost:{wood:70},time:12,hp:400,size:2,age:1,sight:6,drop:!0},farm:{name:"Feld",info:"Unendlich Nahrung für einen Dorfbewohner",cost:{wood:50},time:8,hp:150,size:2,age:1,sight:3,walkable:!0},barracks:{name:"Kaserne",info:"Bildet Fußsoldaten aus",cost:{wood:130},time:22,hp:800,size:3,age:1,sight:7,trains:["spear","sword"]},range:{name:"Schießstand",info:"Bildet Schützen aus",cost:{wood:140},time:22,hp:750,size:3,age:2,sight:7,trains:["archer","skirm","crossbow"]},stable:{name:"Stall",info:"Bildet Reiter aus",cost:{wood:150},time:24,hp:800,size:3,age:3,sight:7,trains:["knight","horsearcher"]},workshop:{name:"Werkstatt",info:"Baut Belagerungsgeräte",cost:{wood:200,gold:60},time:28,hp:800,size:3,age:3,sight:7,trains:["ram","catapult"]},smithy:{name:"Schmiede",info:"Bessere Waffen, Rüstung und Werkzeuge",cost:{wood:120},time:20,hp:700,size:2,age:2,sight:6},tower:{name:"Wachturm",info:"Schießt auf Feinde. Mit Besatzung noch öfter",cost:{wood:90,gold:60},time:26,hp:700,size:1,age:2,sight:11,atk:9,range:7.5,hold:5},wonder:{name:"Weihnachtsbaum",info:"Steht er 2½ Minuten, hast du gewonnen!",cost:{food:600,wood:700,gold:600},time:90,hp:1700,size:4,age:5,sight:12},wall:{name:"Mauer",info:"Hält Feinde auf",cost:{wood:5},time:2.6,hp:260,size:1,age:1,sight:2},gate:{name:"Tor",info:"Lässt nur dich und Verbündete durch",cost:{wood:40},time:10,hp:480,size:2,age:1,sight:5},castle:{name:"Burg",info:"Starke Festung mit Besatzung und Elefanten",cost:{wood:450,gold:350},time:75,hp:4200,size:4,age:4,sight:12,trains:["elephant"],atk:13,range:9,hold:20},market:{name:"Markt",info:"Tauscht Rohstoffe und schickt Händler los",cost:{wood:150},time:24,hp:700,size:3,age:2,sight:7,trains:["trader"]},temple:{name:"Tempel",info:"Bildet Heiler aus",cost:{wood:140,gold:60},time:26,hp:800,size:3,age:3,sight:7,trains:["healer"]}},Rc=[{name:"Dorf",list:["house","depot","farm","market","smithy","tc","wonder"]},{name:"Truppen",list:["barracks","range","stable","temple","workshop"]},{name:"Befestigung",list:["wall","gate","tower","castle"]}],Co=260,ma=["Palisade","Steinmauer","Festungsmauer"],Cc=["Palisadentor","Steintor","Festungstor"],Ic=["Wachturm","Wehrturm","Bergfried"],Io=["Burg","Festung","Zitadelle"],gf=/^\s*agamemnon\s*$/i,Po=(e,t)=>t===1&&/^\s*leonidas\s*$/i.test(e),Pc=1.6,is=150,Lo={wall:[1,3,5.5],tower:[1,1.8,2.8],castle:[1,1.5,2.2]},yf=[0,4,9],xf=[0,5,11],ga={building:9,stone:4,unit:3,ground:9},pr={arrow:3,boulder:7,ground:5},Cs={stone:1,fire:2};function mr(e,t,n,i){let s=Math.min(60,Math.max(Math.abs(n-e),Math.abs(i-t))),r=[];for(let a=0;a<=s;a++)r.push([Math.round(e+(n-e)*a/(s||1)),Math.round(t+(i-t)*a/(s||1))]);return r}function No(e,t){let n=[Math.floor(e),Math.floor(t)],i=Math.round(5.04),r=[[-i,-12],[i,-12],[12,-i],[12,i],[i,12],[-i,12],[-12,i],[-12,-i]],a=new Set,o=[],l=[[-1,-12],[11,-1],[-1,11],[-12,-1]].map(([c,h])=>[c+n[0],h+n[1]]);for(let[c,h]of l)for(let[u,d]of[[0,0],[1,0],[0,1],[1,1]])a.add(`${c+u},${h+d}`);return r.forEach((c,h)=>{let u=r[(h+1)%r.length];for(let[d,f]of mr(c[0]+n[0],c[1]+n[1],u[0]+n[0],u[1]+n[1]))if(!a.has(`${d},${f}`))a.add(`${d},${f}`),o.push([d,f])}),{gates:l,walls:o}}var ss={tree:{name:"Tanne",kind:"wood",amount:100},bush:{name:"Beerenstrauch",kind:"food",amount:200},mine:{name:"Goldader",kind:"gold",amount:900}},Lc={food:0.95,wood:0.85,gold:0.8,farm:0.72},Do=10,Ni=["tools","weapons","armor","walls","towers","plough","cart","arrows","horses","siege","medicine","castles","fire","volley","blaze"],Qt=["","Frühzeit","Griechenzeit","Römerzeit","Ritterzeit","Kaiserzeit"],Nc=["","","Schützen, Schwertkämpfer, Markt, Schmiede und Wachtürme","Steinmauern, Reiter, Tempel und Rammböcke","Burg, Kriegselefanten, Armbrüste und Katapulte","Festungsmauern, Bergfried und Weihnachtsbaum"],gr=5,bf=0.12,cn={age:{name:"Zeitalter",info:"Schaltet neue Gebäude und Einheiten frei",at:["tc"],levels:[{cost:{food:400},time:40,age:1},{cost:{food:650,wood:200},time:50,age:2},{cost:{food:850,gold:350},time:60,age:3},{cost:{food:1100,gold:650},time:70,age:4}]},tools:{name:"Werkzeuge",info:"Dorfbewohner sammeln 15 % schneller",at:["smithy"],levels:[{cost:{food:100,wood:80},time:20,age:2},{cost:{food:200,gold:120},time:30,age:3},{cost:{food:350,gold:250},time:40,age:4}]},weapons:{name:"Waffen",info:"Alle Kämpfer machen mehr Schaden",at:["smithy"],levels:[{cost:{food:120,gold:60},time:25,age:2},{cost:{food:250,gold:180},time:35,age:3},{cost:{food:400,gold:320},time:45,age:4}]},armor:{name:"Rüstung",info:"Alle Kämpfer halten mehr aus",at:["smithy"],levels:[{cost:{food:120,wood:80},time:25,age:2},{cost:{food:250,gold:150},time:35,age:3},{cost:{food:400,gold:300},time:45,age:4}]},walls:{name:"Mauerbau",names:ma.slice(1).map((e)=>e+"n"),info:"Baut alle Mauern und Tore aus",at:["wall","gate"],levels:[{cost:{wood:250,gold:120},time:35,age:3},{cost:{wood:450,gold:350},time:50,age:5}]},towers:{name:"Turmbau",names:["Wehrtürme","Bergfriede"],info:"Baut alle Türme aus",at:["tower"],levels:[{cost:{wood:200,gold:120},time:30,age:3},{cost:{wood:350,gold:300},time:45,age:5}]},plough:{name:"Pflug",info:"Felder bringen 20 % mehr",at:["depot"],levels:[{cost:{food:80,wood:120},time:22,age:2},{cost:{food:180,wood:220},time:32,age:3}]},cart:{name:"Handkarren",info:"Dorfbewohner tragen mehr und laufen schneller",at:["depot"],levels:[{cost:{food:150,wood:150},time:28,age:2},{cost:{food:300,wood:200},time:38,age:4}]},arrows:{name:"Pfeilspitzen",info:"Schützen und Türme schießen weiter und härter",at:["range"],levels:[{cost:{food:120,gold:80},time:28,age:3},{cost:{food:250,gold:200},time:40,age:4}]},horses:{name:"Zucht",info:"Reiter sind schneller und zäher",at:["stable"],levels:[{cost:{food:180,gold:80},time:30,age:3},{cost:{food:320,gold:180},time:40,age:4}]},siege:{name:"Belagerung",info:"Rammböcke und Katapulte richten 30 % mehr an",at:["workshop"],levels:[{cost:{wood:250,gold:150},time:35,age:4}]},castles:{name:"Burgbau",names:Io.slice(1),info:"Baut alle Burgen aus",at:["castle"],levels:[{cost:{wood:350,gold:250},time:40,age:4},{cost:{wood:600,gold:450},time:55,age:5}]},fire:{name:"Feuerpfeile",info:"Pfeile von Schützen, Türmen und Burgen setzen Ziele in Brand",at:["range","tower"],levels:[{cost:{wood:200,gold:150},time:35,age:3}]},volley:{name:"Pfeilhagel",info:"Schützen treffen mehrere Ziele, Türme und Burgen schießen mehr Pfeile",at:["range","tower"],levels:[{cost:{food:250,gold:200},time:40,age:4},{cost:{food:400,gold:350},time:50,age:5}]},blaze:{name:"Brandgeschosse",info:"Katapulte schleudern Feuer. Boden und Gebäude brennen weiter",at:["workshop"],levels:[{cost:{wood:300,gold:250},time:40,age:4}]},medicine:{name:"Heilkunst",info:"Heiler heilen doppelt so schnell",at:["temple"],levels:[{cost:{food:150,gold:120},time:30,age:3}]}},dr={villager:"other",healer:"other",trader:"other",heroFoot:"other",heroBow:"other",heroHorse:"other",heroBeast:"other",heroGiant:"other",scout:"horse",spear:"foot",sword:"foot",archer:"shot",skirm:"shot",crossbow:"shot",knight:"horse",horsearcher:"horse",elephant:"horse",ram:"siege",catapult:"siege"},Vg={hpFoot:1,hpShot:1,hpHorse:1,hpSiege:1,dmgFoot:1,dmgShot:1,dmgHorse:1,dmgSiege:1,costFoot:1,costShot:1,costHorse:1,costSiege:1,train:1,food:1,wood:1,gold:1,farm:1,build:1,fort:1,fortHp:1,buildHp:1,tech:1,trade:1,fee:1,march:1,heal:1},vf={war:"Krieg",eco:"Wirtschaft",fort:"Bollwerk",own:"Eigener Weg"},jt=(e,t,n,i,s)=>({age:e,way:t,name:n,info:i,mod:s}),En={sparta:jt(2,"war","Sparta","Fußsoldaten halten 15 % mehr aus",{hpFoot:1.15}),athen:jt(2,"eco","Athen","Forschung kostet 25 % weniger",{tech:0.75}),mykene:jt(2,"fort","Mykene","Mauern, Türme und Burgen kosten 30 % weniger",{fort:0.7}),legion:jt(3,"war","Legion","Kämpfer sind 25 % schneller ausgebildet",{train:1.25}),strassen:jt(3,"eco","Straßenbau","Alles Sammeln geht 10 % schneller",{food:1.1,wood:1.1,gold:1.1,farm:1.1}),limes:jt(3,"fort","Limes","Mauern und Türme halten 40 % mehr aus",{fortHp:1.4}),rittertum:jt(4,"war","Rittertum","Reiter und Elefanten machen 20 % mehr Schaden",{dmgHorse:1.2}),handel:jt(4,"eco","Handelsbund","Händler bringen 50 % mehr, Tauschen ist günstiger",{trade:1.5,fee:0.4}),burgherr:jt(4,"fort","Burgherr","Befestigungen kosten 25 % weniger, Gebäude halten 15 % mehr aus",{fort:0.75,buildHp:1.15}),eroberer:jt(5,"war","Eroberer","Alle Kämpfer machen 12 % mehr Schaden",{dmgFoot:1.12,dmgShot:1.12,dmgHorse:1.12,dmgSiege:1.12}),gold:jt(5,"eco","Goldenes Zeitalter","Alles Sammeln geht 20 % schneller",{food:1.2,wood:1.2,gold:1.2,farm:1.2}),ewig:jt(5,"fort","Ewige Stadt","Alle Gebäude halten 30 % mehr aus",{buildHp:1.3}),testudo:jt(3,"own","Schildkröte","Fußsoldaten halten 25 % mehr aus, laufen aber etwas langsamer",{hpFoot:1.25,march:0.95}),akademie:jt(3,"own","Akademie","Forschung kostet 40 % weniger, Heiler heilen 50 % mehr",{tech:0.6,heal:1.5}),furor:jt(3,"own","Kampfrausch","Fußsoldaten machen 20 % mehr Schaden",{dmgFoot:1.2}),soeldner:jt(3,"own","Söldnerheer","Reiter und Schützen kosten 20 % weniger",{costHorse:0.8,costShot:0.8}),parther:jt(3,"own","Pfeilregen","Schützen halten 15 % mehr aus und machen 15 % mehr Schaden",{hpShot:1.15,dmgShot:1.15}),raubzug:jt(3,"own","Raubzug","Kämpfer laufen 12 % schneller, Gold sammeln geht 15 % schneller",{march:1.12,gold:1.15})},ya=Object.keys(En),mn=[{name:"Römer",motto:"Harte Fußsoldaten, schnelle Baumeister",good:["Fußsoldaten halten 10 % mehr aus","Bauen geht 25 % schneller"],bad:["Reiter kosten 20 % mehr"],mod:{hpFoot:1.1,build:1.25,costHorse:1.2},own:"testudo",early:{},face:"sword"},{name:"Griechen",motto:"Kluge Köpfe, starke Verteidiger",good:["Forschung kostet 20 % weniger","Befestigungen halten 20 % mehr aus"],bad:["Ausbilden dauert 15 % länger"],mod:{tech:0.8,fortHp:1.2,train:0.87},own:"akademie",early:{},face:"spear"},{name:"Germanen",motto:"Große, billige Heere aus dem Wald",good:["Fußsoldaten kosten 15 % weniger","Holz sammeln geht 15 % schneller"],bad:["Befestigungen halten 30 % weniger aus"],mod:{costFoot:0.85,wood:1.15,fortHp:0.7},own:"furor",early:{},face:"sword"},{name:"Karthager",motto:"Reiche Händler mit Kriegselefanten",good:["Händler bringen 40 % mehr, Gold sammeln geht 10 % schneller","Kriegselefanten schon ab der Römerzeit im Stall"],bad:["Fußsoldaten halten 12 % weniger aus"],mod:{trade:1.4,gold:1.1,hpFoot:0.88},own:"soeldner",early:{elephant:3},face:"elephant"},{name:"Perser",motto:"Pfeile und schnelle Reiter",good:["Schützen machen 15 % mehr Schaden","Reiterschützen schon ab der Römerzeit"],bad:["Fußsoldaten machen 12 % weniger Schaden"],mod:{dmgShot:1.15,dmgFoot:0.88},own:"parther",early:{horsearcher:3},face:"horsearcher"},{name:"Nordmänner",motto:"Wilde Angreifer mit vollen Speichern",good:["Fußsoldaten und Reiter machen 10 % mehr Schaden","Nahrung sammeln geht 10 % schneller"],bad:["Forschung kostet 25 % mehr"],mod:{dmgFoot:1.1,dmgHorse:1.1,food:1.1,farm:1.1,tech:1.25},own:"raubzug",early:{},face:"knight"}];function xa(e,t){let n={...Vg};for(let i of[mn[e]?.mod??{},...t.map((s)=>En[s].mod)])for(let s in i)n[s]*=i[s];return n}var yr=(e,t)=>ya.filter((n)=>En[n].age===e&&(En[n].way!=="own"||mn[t].own===n)),Xg=(e)=>e[0].toUpperCase()+e.slice(1),Uo=(e,t,n)=>dr[n]==="other"||n==="scout"?1:e[`${t}${Xg(dr[n])}`],bi=(e,t)=>mn[t]?.early[e]??oe[e].age,Is=(e,t)=>e==="stable"&&mn[t]?.early.elephant?[...Oe.stable.trains,"elephant"]:Oe[e].trains??[],Dc=7,xr=8,_f=70,Mf=60,Nn={every:210,first:90,candles:4,age:4,finale:60},Vn={dmg:{bit:1,info:"Kämpfer in der Nähe machen 15 % mehr Schaden"},ward:{bit:2,info:"Kämpfer in der Nähe nehmen 15 % weniger Schaden"},speed:{bit:4,info:"Kämpfer in der Nähe laufen 18 % schneller"},regen:{bit:8,info:"Kämpfer in der Nähe heilen von selbst"},rate:{bit:16,info:"Kämpfer in der Nähe greifen 15 % schneller an"},siege:{bit:32,info:"Truppen in der Nähe richten an Gebäuden 30 % mehr an"},wealth:{bit:64,info:"Dorfbewohner in der Nähe sammeln 25 % schneller"},plan:{bit:20,info:"Kämpfer in der Nähe laufen und schlagen schneller"}},br={rally:{sec:10,info:"Truppen in der Nähe stürmen 10 Sekunden lang: schneller und 40 % mehr Schaden"},shield:{sec:10,info:"Truppen in der Nähe nehmen 10 Sekunden lang nur halben Schaden"},arrows:{sec:0,info:"Pfeilregen auf die Feinde in der Nähe"},quake:{sec:2.5,info:"Wirft Feinde ringsum zu Boden: Schaden und 2,5 Sekunden betäubt"},heal:{sec:0,info:"Heilt Truppen in der Nähe sofort um die Hälfte"},fear:{sec:9,info:"Feinde in der Nähe sind 9 Sekunden lang langsam und schlagen nur halb so hart zu"},peace:{sec:40,info:"40 Sekunden Frieden auf der ganzen Karte: Alle Heere kehren heim, Feuer erlöschen, deine Leute werden geheilt. Jedes Mal brennt eine Adventskerze mehr. Bei der vierten beginnt „Frieden auf Erden“: Überlebt Friederike eine Minute, hast du gewonnen"},chaos:{sec:6,info:"Feinde in der Nähe rennen 6 Sekunden lang kopflos durcheinander"},riches:{sec:0,info:"Lässt Nahrung, Holz und Gold regnen. Je später das Zeitalter, desto mehr"},word:{sec:4,info:"Ruft ein Wort, das es nicht gibt. Feinde grübeln 4 Sekunden lang reglos darüber"},gadget:{sec:0,info:"Bastelt aus Resten ein kostenloses Belagerungsgerät, höchstens drei zugleich"},flurry:{sec:5,info:"Trifft blitzschnell bis zu zehn Feinde ringsum und rennt dann allen davon"},plan:{sec:9,info:"Meisterplan: Truppen in der Nähe sind 9 Sekunden lang schneller, stärker und zäher"}},wt=(e,t,n,i,s,r)=>({name:e,title:t,t:n,aura:i,power:s,call:r}),$g=[[wt("Fabius Maximus","Der Zauderer","heroFoot","ward","shield","Schildwall"),wt("Marcellus","Schwert Roms","heroFoot","siege","fear","Drohung"),wt("Scipio","Bezwinger Karthagos","heroHorse","speed","rally","Sturmangriff")],[wt("Perikles","Erster Bürger Athens","heroFoot","regen","heal","Flammende Rede"),wt("Brasidas","Schrecken Athens","heroFoot","dmg","shield","Phalanx"),wt("Alexander","Der Große","heroHorse","speed","rally","Hammerschlag")],[wt("Ariovist","Heerkönig","heroFoot","rate","rally","Kampfrausch"),wt("Arminius","Sieger im Teutoburger Wald","heroFoot","speed","fear","Hinterhalt"),wt("Theoderich","König der Goten","heroHorse","dmg","quake","Donnerritt")],[wt("Hamilkar","Der Blitz","heroFoot","rate","rally","Blitzschlag"),wt("Maharbal","Reiterführer","heroHorse","speed","fear","Umzingelung"),wt("Hannibal","Bezwinger der Alpen","heroBeast","siege","quake","Elefantensturm")],[wt("Kyros","Gründer des Reichs","heroHorse","speed","heal","Gnade des Königs"),wt("Dareios","König der Könige","heroBow","rate","arrows","Verdunkelte Sonne"),wt("Xerxes","Herr der Heere","heroBow","dmg","arrows","Sturm der Unsterblichen")],[wt("Lagertha","Schildmaid","heroFoot","ward","shield","Schildburg"),wt("Erik der Rote","Entdecker Grönlands","heroFoot","regen","rally","Raserei"),wt("Harald Hardrada","Der Harte","heroHorse","dmg","quake","Donner Thors")]].map((e)=>e.map((t,n)=>({...t,age:n+2}))),qg=[{...wt("Friederike","Die Friedensgöttin","heroFoot","regen","peace","Weltfrieden"),age:2},{...wt("Christoph","Der Erfinder neuer Worte","heroFoot","rate","word","Neues Wort"),age:2},{...wt("Julia","Die Göttin des Wohlstands","heroFoot","wealth","riches","Geldregen"),age:2},{...wt("Maximilian","Der Flinke","heroHorse","speed","flurry","Wirbelwind"),age:3},{...wt("Clara","Die Herrscherin über das Chaos","heroFoot","dmg","chaos","Chaos"),age:3},{...wt("Christoph","Der Erfinder und Bastler","heroFoot","siege","gadget","Wundermaschine"),age:3},{...wt("Paulina","Der Riese","heroGiant","ward","quake","Riesenstampfer"),age:4},{...wt("Markus","Der Stratege","heroFoot","plan","plan","Meisterplan"),age:4}],mf=$g.map((e)=>[...e,...qg]),Xt=(e)=>mf[e]??mf[0],Uc=["Schneeflockigkeit!","Wumsfidel!","Plätzchenpanzer!","Krachologie!","Glühweinig!","Verschlittert!","Tannenbaumeln!","Knusperös!","Zimtsternhagel!","Muffelwuchtig!","Quatschonaut!","Rentierisch!","Bratapfelzorn!","Gefrierlich!","Flauschkanone!","Ratzfatzikal!"],Yg=[{food:200,gold:150},{food:350,gold:250},{food:500,gold:400}],vi=(e)=>Yg[e.age-2],vr=(e)=>[1,1.2,1.45][e.age-2],Fc=(e)=>e.startsWith("hero"),kc=(e,t)=>t===1?e:Object.fromEntries(Object.entries(e).map(([n,i])=>[n,Math.max(1,Math.round(i*t))]));function hn(e,t,n=0){let i=Oe[e].cost;if(e==="wall"&&n)i=n===1?{wood:6,gold:2}:{wood:7,gold:4};if(e==="gate"&&n)i=n===1?{wood:50,gold:15}:{wood:60,gold:30};return kc(i,e==="wall"||e==="gate"||e==="tower"||e==="castle"?t.fort:1)}var ti=(e,t)=>kc(oe[e].cost,Uo(t,"cost",e)),rs=(e,t,n)=>kc(cn[e].levels[t].cost,e==="age"?1:n.tech),as=100,Fo=(e,t)=>Math.round(e*(1-0.25*t.fee)),ko=(e,t)=>Math.round(e*(1+0.25*t.fee)),_r=150,Sf=150,wf=110,Ef=90,gn=["#d8313f","#2f6fe0","#f2b01e","#8b45c9","#19a08a","#f07a24"];var ba=["Ho ho ho!","Hilfe, ich werde angegriffen!","Angriff!","Wer will Frieden?","Das Geschenk gehört mir!","Gleich fliegen Steine!"],Oo=["","Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"],Tf=3,Af=5;var Je=null,ls,Mr,zc,Xn=!1;try{Xn=localStorage.getItem("wr-mute")==="1"}catch{}var Rf={};function Hc(){if(Je){if(Je.state==="suspended")Je.resume();return}try{Je=new AudioContext,ls=Je.createGain(),ls.gain.value=Xn?0:0.5,ls.connect(Je.destination),Mr=ls,zc=Je.createBuffer(1,Je.sampleRate,Je.sampleRate);let e=zc.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{Je=null}}var Lf=()=>Xn;function Nf(){if(Xn=!Xn,Je)ls.gain.value=Xn?0:0.5;try{localStorage.setItem("wr-mute",Xn?"1":"0")}catch{}return Xn}function It(e,t,n,i,s="sine",r=e){let a=Je.createOscillator(),o=Je.createGain();a.type=s,a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),t+n),o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+0.008),o.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(Mr),a.start(t),a.stop(t+n+0.02)}function yn(e,t,n,i,s=1){let r=Je.createBufferSource(),a=Je.createBiquadFilter(),o=Je.createGain();r.buffer=zc,a.type="bandpass",a.frequency.value=i,a.Q.value=s,o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(0.0008,e+t),r.connect(a).connect(o).connect(Mr),r.start(e,Math.random()*0.5,t+0.02)}function os(e,t,n,i=1.2){It(e,t,i,n),It(e*2.76,t,i*0.4,n*0.35),It(e*5.4,t,i*0.15,n*0.2)}var Zg={C:261.6,D:293.7,E:329.6,F:349.2,G:392,A:440,B:466.2,c:523.3,d:587.3},Kg=[["C",1],["F",0.75],["F",0.25],["F",1.5],["G",0.5],["A",0.75],["A",0.25],["A",1.5],["A",0.5],["G",0.5],["A",0.5],["B",1],["E",1],["G",1],["F",1.5]],Jg={chop:0.13,mine:0.16,build:0.15,sword:0.09,arrow:0.08,die:0.12,boom:0.15};function Ae(e,t=1){if(!Je||Xn||t<0.03||Je.state!=="running")return;let n=Je.currentTime+0.005;if(n-(Rf[e]??-9)<(Jg[e]??0.03))return;Rf[e]=n;let i=0.92+Math.random()*0.16;switch(e){case"tap":It(620,n,0.05,0.12,"triangle");break;case"order":It(420,n,0.07,0.14,"triangle",560);break;case"chop":yn(n,0.07,0.35*t,900*i,2),It(170*i,n,0.08,0.22*t,"triangle",90);break;case"mine":It(1500*i,n,0.12,0.09*t,"triangle",1350),yn(n,0.04,0.2*t,3200,3);break;case"build":It(260*i,n,0.07,0.22*t,"square",140),yn(n,0.04,0.2*t,1500,2);break;case"sword":yn(n,0.09,0.26*t,4200*i,5),It(2100*i,n,0.13,0.06*t,"sawtooth",1700);break;case"arrow":yn(n,0.14,0.16*t,2600*i,1.4);break;case"boom":yn(n,0.35,0.6*t,260,0.8),It(110,n,0.35,0.5*t,"sine",38);break;case"fall":yn(n,0.9,0.7*t,420,0.6),It(90,n,0.7,0.5*t,"sine",32);break;case"die":It(300*i,n,0.2,0.12*t,"triangle",120);break;case"done":os(784,n,0.12,0.6),os(1047,n+0.1,0.12,0.8);break;case"age":[392,523,659,784].forEach((s,r)=>{It(s,n+r*0.16,r===3?0.9:0.24,0.16,"sawtooth"),It(s/2,n+r*0.16,r===3?0.9:0.24,0.14,"triangle")});break;case"horn":for(let[s,r,a]of[[0,147,0.5],[0.45,220,1.1]])for(let o of[1,1.5,2])It(r*o,n+s,a,0.12/o*t,"sawtooth",r*o*1.01);break;case"alarm":for(let s of[0,1])It(330,n+s*0.34,0.28,0.16,"sawtooth",350),It(247,n+s*0.34,0.28,0.12,"sawtooth");break;case"sleigh":for(let s=0;s<18;s++){let r=n+s*0.13;os(2300+s%2*330,r,0.05*(s<9?s/9+0.2:2-s/9+0.2),0.2)}break;case"gift":[659,784,988,1319].forEach((s,r)=>os(s,n+r*0.08,0.13,0.7));break;case"bell":for(let s=0;s<3;s++)os(440,n+s*0.32,0.22,1);break;case"warn":It(210,n,0.13,0.16,"square",170);break;case"win":[523,659,784,1047,784,1047].forEach((s,r)=>{os(s,n+r*0.17,0.18,1.1),It(s/2,n+r*0.17,0.3,0.1,"sawtooth")});break;case"lose":[392,349,311,262].forEach((s,r)=>It(s,n+r*0.3,0.45,0.16,"triangle"));break;case"tune":{let s=n+0.1;for(let[r,a]of Kg)os(Zg[r]*2,s,0.09,1.3),s+=a*0.52;break}}}var Oc=[7,3,9,1,7,2,4,6,7,3,9,1,7,2,4,6,14,4,14,2,11,6,12,4,12,2,7,6,9,4,9,2,12,3,11,1,9,2,7,3,9,1,7,2,4,6,9,4,9,2,12,3,11,1,9,2,7,3,9,1,7,2,4,6,14,4,14,2,17,3,14,1,11,2,12,6,16,6,12,3,7,1,4,2,7,3,5,1,2,2,0,6],Cf=-99;function Gc(e=1){if(!Je||Xn||Je.state!=="running"||Je.currentTime-Cf<38)return;Cf=Je.currentTime;let t=Je.currentTime+0.8;for(let n=0;n<Oc.length;n+=2){let i=523.25*2**(Oc[n]/12),s=Oc[n+1]*0.29;os(i,t,0.17*e,1.6+s),It(i/2,t,s*0.95,0.045*e,"triangle"),t+=s}}var jg=132,Ps=60/jg/4,_i=null,Df=0,Ls=0,va=0,If=0,Qg=[0,0,12,0,3,0,0,10,0,0,12,3,0,7,0,1];function Bc(e,t,n,i,s,r){let a=Je.createOscillator(),o=Je.createBiquadFilter(),l=Je.createGain();a.type="sawtooth",a.frequency.value=e,o.type="lowpass",o.Q.value=r,o.frequency.setValueAtTime(s,t),o.frequency.exponentialRampToValueAtTime(Math.max(80,s*0.22),t+n),l.gain.setValueAtTime(i,t),l.gain.exponentialRampToValueAtTime(0.0008,t+n),a.connect(o).connect(l).connect(Mr),a.start(t),a.stop(t+n+0.02)}function Wc(e){if(!Je||Je.state!=="running")return-1;let t=Je.currentTime;if(!_i)_i=Je.createGain(),_i.gain.value=0,_i.connect(ls),If=Ls=t+0.05,va=0,Df=window.setInterval(Pf,60),Pf();return _i.gain.setTargetAtTime(e,t,0.08),Math.max(0,(t-If)/Ps/4)}function Pf(){if(!Je||!_i)return;let e=Je.currentTime;if(Ls<e){let t=Math.ceil((e-Ls)/Ps);Ls+=t*Ps,va+=t}Mr=_i;while(Ls<e+0.3){let t=Ls,n=va%16,i=Math.floor(va/16),s=i%16>=14,r=0.5-0.5*Math.cos((i+n/16)*0.39);if(n%4===0&&!s)It(165,t,0.3,0.95,"sine",41),yn(t,0.018,0.3,2800,0.7);if(n%4===2)yn(t,0.07,0.24,9000,1.2);else yn(t,0.025,0.07,10500,2);if(n%8===4&&i>1)yn(t,0.13,0.36,1700,1.1),yn(t+0.012,0.1,0.2,2300,1);if(n%4!==0&&!s)Bc(55,t,Ps*1.1,0.3,380,3);if(i>3||s)Bc(110*2**(Qg[n]/12),t,Ps*(n%3?0.9:1.6),0.15,350+3300*r,13);if(n===0&&i%4===2)for(let a of[0,3,7,10])Bc(220*2**(a/12),t,0.5,0.09,1900,2);if(s){if(yn(t,Ps*1.2,0.03+0.016*(n+i%2*16),900+240*(n+i%2*16),1.5),i%2&&n>7)yn(t,0.06,0.28,1700,1)}Ls+=Ps,va++}Mr=ls}function Uf(){if(!_i||!Je)return;let e=_i;_i=null,clearInterval(Df),e.gain.setTargetAtTime(0,Je.currentTime,0.25),setTimeout(()=>e.disconnect(),2000)}function Ff(){if(!Je||Xn||Je.state!=="running")return;let e=Je.currentTime;It(520,e,0.9,0.25,"sawtooth",28),yn(e+0.85,0.12,0.5,500,0.7)}function kf(e,t){if(!Je||Xn||Je.state!=="running"||e<0.05)return;let n=Je.currentTime+0.02;for(let[i,s]of[[0,1],[0.24,0.6],[0.5,1]])It(96,n+i,0.4,0.7*s*e,"sine",36),yn(n+i,0.06,0.3*s*e,420,0.8);for(let[i,s,r,a]of[[0,0.16,1,760],[0.2,0.16,1.02,420],[0.5,0.34,1.16,820],[0.9,0.62,0.98,740]])for(let o=0;o<7;o++){let l=Je.createOscillator(),c=Je.createBiquadFilter(),h=Je.createGain(),u=n+i+Math.random()*0.05,d=(92+o*9+Math.random()*8)*r;l.type="sawtooth",l.frequency.setValueAtTime(d*1.06,u),l.frequency.linearRampToValueAtTime(d*0.9,u+s),c.type="bandpass",c.frequency.value=a*(0.9+Math.random()*0.2),c.Q.value=2.2,h.gain.setValueAtTime(0,u),h.gain.linearRampToValueAtTime(0.3*e,u+0.03),h.gain.linearRampToValueAtTime(0,u+s),l.connect(c).connect(h).connect(ls),l.start(u),l.stop(u+s+0.02)}if(t)try{let i=speechSynthesis.getVoices().find((s)=>s.lang.startsWith("de"));if(i&&!speechSynthesis.speaking){let s=new SpeechSynthesisUtterance("Das ist Sparta!");s.voice=i,s.lang=i.lang,s.pitch=0.2,s.rate=0.85,s.volume=Math.min(1,e),speechSynthesis.speak(s)}}catch{}}var Mp="188";var Sp=0,Mh=1,wp=2;var Hs=1,Ep=2,zr=3,Hr=0,_n=1,tn=2,Gs=0,Ws=1,Vs=2,Sh=3,wh=4,Gr=5;var Wr=100,Tp=101,Ap=102,Rp=103,Cp=104,Ip=200,Vr=201,Pp=202,Lp=203,Np=204,Xr=205,Dp=206,Up=207,Fp=208,kp=209,Op=210,Bp=211,zp=212,Hp=213,Gp=214,Wp=0,Vp=1,Xp=2,Eh=3,$p=4,qp=5,Yp=6,Zp=7,Kp=0,Jp=1,jp=2,Ti=0,Th=1,Ah=2,Rh=3,Da=4,Ch=5,Ih=6,Ph=7;var Xs=301,ps=302,Ua=303,Fa=304,yl=1000,xl=1001,Qp=1002,Bn=1003,bl=1004;var Lh=1005;var nn=1006,em=1007;var ms=1008;var ai=1009,tm=1010,nm=1011,ka=1012,Nh=1013,gs=1014,Ai=1015,qn=1016,Dh=1017,Uh=1018,$s=1020,im=35902,sm=35899,rm=1021,am=1022,zn=1023,qs=1026,Gi=1027,vl=1028,Fh=1029,Wi=1030,kh=1031;var Oh=1033,_l=33776,Ml=33777,Sl=33778,wl=33779,Bh=35840,zh=35841,Hh=35842,Gh=35843,Wh=36196,Vh=37492,Xh=37496,$h=37488,qh=37489,El=37490,Yh=37491,Zh=37808,Kh=37809,Jh=37810,jh=37811,Qh=37812,eu=37813,tu=37814,nu=37815,iu=37816,su=37817,ru=37818,au=37819,ou=37820,lu=37821,cu=36492,hu=36494,uu=36495,du=36283,fu=36284,Tl=36285,pu=36286;var mu=0,om=1,Ys="",$r="srgb",gu="srgb-linear",yu="linear",Mt="srgb";var lm=512,cm=513,hm=514,xu=515,um=516,dm=517,bu=518,vu=519;var _u=35048;var Mu="300 es",Su=2000;function ey(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var ty={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")ty.Float16Array=Float16Array;function ny(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ia(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function fm(){let e=Ia("canvas");return e.style.display="block",e}var Of={},Or=null;function wu(...e){let t="THREE."+e.shift();if(Or)Or("log",t,...e);else console.log(t,...e)}function pm(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function qe(...e){e=pm(e);let t="THREE."+e.shift();if(Or)Or("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Xe(...e){e=pm(e);let t="THREE."+e.shift();if(Or)Or("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Ei(...e){let t=e.join(" ");if(t in Of)return;Of[t]=!0,qe(...e)}function mm(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var gm={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Vi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,ml=180/Math.PI;function qr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[e&255]+xn[e>>8&255]+xn[e>>16&255]+xn[e>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function rt(e,t,n){return Math.max(t,Math.min(n,e))}function iy(e,t){return(e%t+t)%t}function Xc(e,t,n){return(1-n)*e+n*t}function Al(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Eu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sy(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Eu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function ry(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Eu(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}class ae{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],g=s[r+3];if(h!==g||o!==u||l!==d||c!==f){let x=o*u+l*d+c*f+h*g;if(x<0)u=-u,d=-d,f=-f,g=-g,x=-x;let m=1-a;if(x<0.9995){let p=Math.acos(x),b=Math.sin(p);m=Math.sin(m*p)/b,a=Math.sin(a*p)/b,o=o*m+u*a,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a}else{o=o*m+u*a,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*d-l*u,e[t+1]=o*f+c*u+l*h-a*d,e[t+2]=l*f+c*d+a*u-o*h,e[t+3]=c*f-a*h-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],u=n+a+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var $c=new U,Bf=new un;class Ke{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],g=i[0],x=i[3],m=i[6],p=i[1],b=i[4],v=i[7],_=i[2],E=i[5],A=i[8];return s[0]=r*g+a*p+o*_,s[3]=r*x+a*b+o*E,s[6]=r*m+a*v+o*A,s[1]=l*g+c*p+h*_,s[4]=l*x+c*b+h*E,s[7]=l*m+c*v+h*A,s[2]=u*g+d*p+f*_,s[5]=u*x+d*b+f*E,s[8]=u*m+d*v+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=h*g,e[1]=(i*l-c*n)*g,e[2]=(a*n-i*r)*g,e[3]=u*g,e[4]=(c*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=d*g,e[7]=(n*o-l*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var qc=new Ke,zf=new Ke().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Hf=new Ke().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ay(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:zf,fromXYZ:Hf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ht=ay();function Hi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function kr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Sr;class Tu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Sr===void 0)Sr=Ia("canvas");Sr.width=e.width,Sr.height=e.height;let i=Sr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Hi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Hi(t[n]/255)*255);else t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var oy=0;class Oa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Yc(i[r].image));else s.push(Yc(i[r]))}else s=Yc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Yc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Tu.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return qe("Texture: Unable to serialize Texture."),{}}var ly=0,Zc=new U;class vn extends Vi{constructor(e=vn.DEFAULT_IMAGE,t=vn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=vn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=qr(),this.name="",this.source=new Oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=300;vn.DEFAULT_ANISOTROPY=1;class _t{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],f=o[9],g=o[2],x=o[6],m=o[10];if(Math.abs(c-u)<0.01&&Math.abs(h-g)<0.01&&Math.abs(f-x)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+g)<0.1&&Math.abs(f+x)<0.1&&Math.abs(l+d+m-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(d+1)/2,_=(m+1)/2,E=(c+u)/4,A=(h+g)/4,y=(f+x)/4;if(b>v&&b>_)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=E/n,s=A/n;else if(v>_)if(v<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(v),n=E/i,s=y/i;else if(_<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(_),n=A/s,i=y/s;return this.set(n,i,s,t),this}let p=Math.sqrt((x-f)*(x-f)+(h-g)*(h-g)+(u-c)*(u-c));if(Math.abs(p)<0.001)p=1;return this.x=(x-f)/p,this.y=(h-g)/p,this.z=(u-c)/p,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Au extends Vi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new vn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Oa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends Au{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Yr extends vn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ru extends vn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class lt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,x)}set(e,t,n,i,s,r,a,o,l,c,h,u,d,f,g,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=f,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/wr.setFromMatrixColumn(e,0).length(),s=1/wr.setFromMatrixColumn(e,1).length(),r=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,f=a*c,g=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=d+f*l,t[5]=u-g*l,t[9]=-a*o,t[2]=g-u*l,t[6]=f+d*l,t[10]=r*o}else if(e.order==="YXZ"){let u=o*c,d=o*h,f=l*c,g=l*h;t[0]=u+g*a,t[4]=f*a-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=d*a-f,t[6]=g+u*a,t[10]=r*o}else if(e.order==="ZXY"){let u=o*c,d=o*h,f=l*c,g=l*h;t[0]=u-g*a,t[4]=-r*h,t[8]=f+d*a,t[1]=d+f*a,t[5]=r*c,t[9]=g-u*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let u=r*c,d=r*h,f=a*c,g=a*h;t[0]=o*c,t[4]=f*l-d,t[8]=u*l+g,t[1]=o*h,t[5]=g*l+u,t[9]=d*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let u=r*o,d=r*l,f=a*o,g=a*l;t[0]=o*c,t[4]=g-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-g*h}else if(e.order==="XZY"){let u=r*o,d=r*l,f=a*o,g=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=u*h+g,t[5]=r*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=a*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cy,e,hy)}lookAt(e,t,n){let i=this.elements;if(kn.subVectors(e,t),kn.lengthSq()===0)kn.z=1;if(kn.normalize(),cs.crossVectors(n,kn),cs.lengthSq()===0){if(Math.abs(n.z)===1)kn.x+=0.0001;else kn.z+=0.0001;kn.normalize(),cs.crossVectors(n,kn)}return cs.normalize(),Bo.crossVectors(kn,cs),i[0]=cs.x,i[4]=Bo.x,i[8]=kn.x,i[1]=cs.y,i[5]=Bo.y,i[9]=kn.y,i[2]=cs.z,i[6]=Bo.z,i[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],g=n[6],x=n[10],m=n[14],p=n[3],b=n[7],v=n[11],_=n[15],E=i[0],A=i[4],y=i[8],M=i[12],R=i[1],P=i[5],I=i[9],z=i[13],L=i[2],D=i[6],X=i[10],Y=i[14],O=i[3],j=i[7],W=i[11],Z=i[15];return s[0]=r*E+a*R+o*L+l*O,s[4]=r*A+a*P+o*D+l*j,s[8]=r*y+a*I+o*X+l*W,s[12]=r*M+a*z+o*Y+l*Z,s[1]=c*E+h*R+u*L+d*O,s[5]=c*A+h*P+u*D+d*j,s[9]=c*y+h*I+u*X+d*W,s[13]=c*M+h*z+u*Y+d*Z,s[2]=f*E+g*R+x*L+m*O,s[6]=f*A+g*P+x*D+m*j,s[10]=f*y+g*I+x*X+m*W,s[14]=f*M+g*z+x*Y+m*Z,s[3]=p*E+b*R+v*L+_*O,s[7]=p*A+b*P+v*D+_*j,s[11]=p*y+b*I+v*X+_*W,s[15]=p*M+b*z+v*Y+_*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],f=e[3],g=e[7],x=e[11],m=e[15],p=o*d-l*u,b=a*d-l*h,v=a*u-o*h,_=r*d-l*c,E=r*u-o*c,A=r*h-a*c;return t*(g*p-x*b+m*v)-n*(f*p-x*_+m*E)+i*(f*b-g*_+m*A)-s*(f*v-g*E+x*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],g=e[13],x=e[14],m=e[15],p=t*a-n*r,b=t*o-i*r,v=t*l-s*r,_=n*o-i*a,E=n*l-s*a,A=i*l-s*o,y=c*g-h*f,M=c*x-u*f,R=c*m-d*f,P=h*x-u*g,I=h*m-d*g,z=u*m-d*x,L=p*z-b*I+v*P+_*R-E*M+A*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return e[0]=(a*z-o*I+l*P)*D,e[1]=(i*I-n*z-s*P)*D,e[2]=(g*A-x*E+m*_)*D,e[3]=(u*E-h*A-d*_)*D,e[4]=(o*R-r*z-l*M)*D,e[5]=(t*z-i*R+s*M)*D,e[6]=(x*v-f*A-m*b)*D,e[7]=(c*A-u*v+d*b)*D,e[8]=(r*I-a*R+l*y)*D,e[9]=(n*R-t*I-s*y)*D,e[10]=(f*E-g*v+m*p)*D,e[11]=(h*v-c*E-d*p)*D,e[12]=(a*M-r*P-o*y)*D,e[13]=(t*P-n*M+i*y)*D,e[14]=(g*b-f*_-x*p)*D,e[15]=(c*_-h*b+u*p)*D,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,f=s*h,g=r*c,x=r*h,m=a*h,p=o*l,b=o*c,v=o*h,{x:_,y:E,z:A}=n;return i[0]=(1-(g+m))*_,i[1]=(d+v)*_,i[2]=(f-b)*_,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(u+m))*E,i[6]=(x+p)*E,i[7]=0,i[8]=(f+b)*A,i[9]=(x-p)*A,i[10]=(1-(u+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=wr.set(i[0],i[1],i[2]).length(),a=wr.set(i[4],i[5],i[6]).length(),o=wr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ni.copy(this);let l=1/r,c=1/a,h=1/o;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o)f=s/(r-s),g=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,g;if(o)f=1/(r-s),g=r/(r-s);else if(a===2000)f=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var wr=new U,ni=new lt,cy=new U(0,0,0),hy=new U(1,1,1),cs=new U,Bo=new U,kn=new U,Gf=new lt,Wf=new un;class en{constructor(e=0,t=0,n=0,i=en.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(rt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-rt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class Ba{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var uy=0,Vf=new U,Er=new un,Di=new lt,zo=new U,_a=new U,dy=new U,fy=new un,Xf=new U(1,0,0),$f=new U(0,1,0),qf=new U(0,0,1),Yf={type:"added"},py={type:"removed"},Tr={type:"childadded",child:null},Kc={type:"childremoved",child:null},Jc=!0,jc=!0;class An extends Vi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();let e=new U,t=new en,n=new un,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ke}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=jc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Xf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Vf.copy(e).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)zo.copy(e);else zo.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Di.lookAt(_a,zo,this.up);else Di.lookAt(zo,_a,this.up);if(this.quaternion.setFromRotationMatrix(Di),i)Di.extractRotation(i.matrixWorld),Er.setFromRotationMatrix(Di),this.quaternion.premultiply(Er.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Xe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null;else Xe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(py),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld);return e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,dy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,fy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jc=e}}An.DEFAULT_UP=new U(0,1,0);class fs extends An{constructor(){super();this.isGroup=!0,this.type="Group"}}var my={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),m=this._getHandJoint(l,g);if(x!==null)m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius;m.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,f=0.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(my)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Qc(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=iy(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Qc(r,s,e+0.3333333333333333),this.g=Qc(r,s,e),this.b=Qc(r,s,e-0.3333333333333333)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ym[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else qe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ht.workingToColorSpace(bn.copy(this),e),Math.round(rt(bn.r*255,0,255))*65536+Math.round(rt(bn.g*255,0,255))*256+Math.round(rt(bn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(bn.copy(this),t);let{r:n,g:i,b:s}=bn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e="srgb"){ht.workingToColorSpace(bn.copy(this),e);let{r:t,g:n,b:i}=bn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(ii),e.getHSL(Ns),ii.s===0)ii.h=Ns.h;if(Ns.s===0)Ns.h=ii.h;let n=Xc(ii.h,Ns.h,t),i=Xc(ii.s,Ns.s,t),s=Xc(ii.l,Ns.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var bn=new De;De.NAMES=ym;class Ha extends An{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var si=new U,Ui=new U,eh=new U,Fi=new U,Ar=new U,Rr=new U,Zf=new U,th=new U,nh=new U,ih=new U,sh=new _t,rh=new _t,ah=new _t;class Bi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),si.subVectors(e,t),i.cross(si);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){si.subVectors(i,t),Ui.subVectors(n,t),eh.subVectors(e,t);let r=si.dot(si),a=si.dot(Ui),o=si.dot(eh),l=Ui.dot(Ui),c=Ui.dot(eh),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,f=(r*c-a*o)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Fi)===null)return!1;return Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Fi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Fi.x),o.addScaledVector(r,Fi.y),o.addScaledVector(a,Fi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(sh,s.x),r.addScaledVector(rh,s.y),r.addScaledVector(ah,s.z),r}static isFrontFacing(e,t,n,i){return si.subVectors(n,t),Ui.subVectors(e,t),si.cross(Ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),si.cross(Ui).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ar.subVectors(i,n),Rr.subVectors(s,n),th.subVectors(e,n);let o=Ar.dot(th),l=Rr.dot(th);if(o<=0&&l<=0)return t.copy(n);nh.subVectors(e,i);let c=Ar.dot(nh),h=Rr.dot(nh);if(c>=0&&h<=c)return t.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Ar,r);ih.subVectors(e,s);let d=Ar.dot(ih),f=Rr.dot(ih);if(f>=0&&d<=f)return t.copy(s);let g=d*l-o*f;if(g<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Rr,a);let x=c*f-d*h;if(x<=0&&h-c>=0&&d-f>=0)return Zf.subVectors(s,i),a=(h-c)/(h-c+(d-f)),t.copy(i).addScaledVector(Zf,a);let m=1/(x+g+u);return r=g*m,a=u*m,t.copy(n).addScaledVector(Ar,r).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Xi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,ri);else ri.fromBufferAttribute(s,r);ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Ho.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ho.copy(n.boundingBox)}Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ma),Go.subVectors(this.max,Ma),Cr.subVectors(e.a,Ma),Ir.subVectors(e.b,Ma),Pr.subVectors(e.c,Ma),!oh(gy,Cr,Ir,Pr,Go))return!1;hs.subVectors(Ir,Cr),us.subVectors(Pr,Ir),Ds.subVectors(Cr,Pr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ds.z,Ds.y,hs.z,0,-hs.x,us.z,0,-us.x,Ds.z,0,-Ds.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ds.y,Ds.x,0];if(!oh(t,Cr,Ir,Pr,Go))return!1;return Wo.crossVectors(hs,us),t=[Wo.x,Wo.y,Wo.z],oh(t,Cr,Ir,Pr,Go)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(ri).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ki=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,Ho=new Xi,Cr=new U,Ir=new U,Pr=new U,hs=new U,us=new U,Ds=new U,Ma=new U,Go=new U,Wo=new U,Us=new U,gy=[1,0,0,0,1,0,0,0,1];function oh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Us.fromArray(e,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=n.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new U,Vo=new ae,yy=0;class Nt extends Vi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Eu(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sy(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ry(e,this.array)}}class Rl extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Cl extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var xy=new Xi,Sa=new U,lh=new U;class ys{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else xy.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Sa,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(lh)),this.expandByPoint(Sa.copy(e.center).sub(lh));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var by=0,$n=new lt,ch=new An,Lr=new U,On=new Xi,wa=new Xi,Mi=new U,Xo=new U,$o=new U;class Et extends Vi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((ey(e))?Cl:Rl)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Xi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(On.setFromBufferAttribute(s),this.morphTargetsRelative)Xo.addVectors(this.boundingBox.min,On.min),$o.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint($o);else this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ys;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(wa.setFromBufferAttribute(a),this.morphTargetsRelative)Xo.addVectors(On.min,wa.min),$o.addVectors(On.max,wa.max),On.expandByPoint(Xo),On.expandByPoint($o);else On.expandByPoint(wa.min),On.expandByPoint(wa.max)}On.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Mi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Mi));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Mi.fromBufferAttribute(a,l),o)Lr.fromBufferAttribute(e,l),Mi.add(Lr);i=Math.max(i,n.distanceToSquared(Mi))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new U,o[M]=new U;let c=new U,h=new U,u=new U,d=new ae,f=new ae,g=new ae,x=new U,m=new U;function p(M,R,P){l[M]=l[R]=l[P]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),d.fromBufferAttribute(s,M),f.fromBufferAttribute(s,R),g.fromBufferAttribute(s,P),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);if(!isFinite(I))return;x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[M].add(x),a[R].add(x),a[P].add(x),o[M].add(m),o[R].add(m),o[P].add(m)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let M=0,R=b.length;M<R;++M){let P=b[M],{start:I,count:z}=P;for(let L=I,D=Math.min(e.count,I+z);L<D;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new U,_=new U,E=new U,A=new U;function y(M){E.fromBufferAttribute(i,M),A.copy(E);let R=a[M];if(v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),v.lengthSq()===0){if(Math.abs(A.x)<0.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(A,v).normalize()}_.crossVectors(A,R);let I=_.dot(o[M])<0?-1:1;r.setXYZW(M,v.x,v.y,v.z,I)}for(let M=0,R=n.count;M<R;++M)if(l[M])y(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new U,s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),g=e.getX(u+1),x=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,f=0;for(let g=0,x=o.length;g<x;g++){if(a.isInterleavedBufferAttribute)d=o[g]*a.data.stride+a.offset;else d=o[g]*c;for(let m=0;m<c;m++)u[f++]=l[d++]}return new Nt(u,c,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Et,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var hh=new U,vy=new U,_y=new Ke;class wi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=hh.subVectors(n,t).cross(vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(hh),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_y.getNormalMatrix(e),i=this.coplanarPoint(hh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var My=0;class $i extends Vi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new De().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new wi().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ae().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Oi=new U,uh=new U,qo=new U,Yo=new U;class Ga{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){uh.copy(e).add(t).multiplyScalar(0.5),qo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(uh);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(qo),a=Yo.dot(this.direction),o=-Yo.dot(qo),l=Yo.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*o-a,u=r*a-o,f=s*c,h>=0)if(u>=-f)if(u<=f){let g=1/c;h*=g,u*=g,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-f)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(uh).addScaledVector(qo,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-u.z)*h,o=(e.max.z-u.z)*h;else a=(e.max.z-u.z)*h,o=(e.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,f=t.x-r.x,g=t.y-r.y,x=t.z-r.z,m=n.x-r.x,p=n.y-r.y,b=n.z-r.z,v=Math.abs(o),_=Math.abs(l),E=Math.abs(c),A,y,M,R,P,I,z,L,D,X,Y,O;if(v>=_&&v>=E)if(M=o,I=h,D=f,O=m,o>=0)A=l,y=c,R=u,P=d,z=g,L=x,X=p,Y=b;else A=c,y=l,R=d,P=u,z=x,L=g,X=b,Y=p;else if(_>=E)if(M=l,I=u,D=g,O=p,l>=0)A=c,y=o,R=d,P=h,z=x,L=f,X=b,Y=m;else A=o,y=c,R=h,P=d,z=f,L=x,X=m,Y=b;else if(M=c,I=d,D=x,O=b,c>=0)A=o,y=l,R=h,P=u,z=f,L=g,X=m,Y=p;else A=l,y=o,R=u,P=h,z=g,L=f,X=p,Y=m;if(M===0)return null;let j=A/M,W=y/M,Z=1/M,Re=R-j*I,Se=P-W*I,ee=z-j*D,re=L-W*D,Ce=X-j*O,Fe=Y-W*O,Be=Ce*re-Fe*ee,be=Re*Fe-Se*Ce,ft=ee*Se-re*Re;if(i){if(Be<0||be<0||ft<0)return null}else if((Be<0||be<0||ft<0)&&(Be>0||be>0||ft>0))return null;let et=Be+be+ft;if(et===0)return null;let Ve=Z*(Be*I+be*D+ft*O);if(et>0?Ve<0:Ve>0)return null;return this.at(Ve/et,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zs extends $i{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Kf=new lt,Fs=new Ga,Zo=new ys,Jf=new U,Ko=new U,Jo=new U,jo=new U,jf=new U,Qf=new U,ep=new U,Qo=new ae,el=new ae,tl=new ae,dh=new _t,nl=new _t,tp=new U,il=new U;class sn extends An{constructor(e=new Et,t=new Zs){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){nl.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(dh.fromBufferAttribute(r[l],t),a)nl.addScaledVector(dh,h);else nl.addScaledVector(dh.sub(n),h)}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),Zo.containsPoint(Fs.origin)===!1){if(Fs.intersectSphere(Zo,Jf)===null)return;if(Fs.origin.distanceToSquared(Jf)>(e.far-e.near)**2)return}if(Kf.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(Kf),n.boundingBox!==null){if(Fs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Fs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let x=u[f],m=r[x.materialIndex],p=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=p,_=b;v<_;v+=3){let E=a.getX(v),A=a.getX(v+1),y=a.getX(v+2);if(i=sl(this,m,e,n,l,c,h,E,A,y),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=f,m=g;x<m;x+=3){let p=a.getX(x),b=a.getX(x+1),v=a.getX(x+2);if(i=sl(this,r,e,n,l,c,h,p,b,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let x=u[f],m=r[x.materialIndex],p=Math.max(x.start,d.start),b=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=p,_=b;v<_;v+=3){let E=v,A=v+1,y=v+2;if(i=sl(this,m,e,n,l,c,h,E,A,y),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=f,m=g;x<m;x+=3){let p=x,b=x+1,v=x+2;if(i=sl(this,r,e,n,l,c,h,p,b,v),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Sy(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;il.copy(o),il.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(il);if(c<n.near||c>n.far)return null;return{distance:c,point:il.clone(),object:e}}function sl(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ko),e.getVertexAttribute("position",l,Jo),e.getVertexAttribute("position",c,jo);let h=Sy(e,t,n,i,Ko,Jo,jo,tp);if(h){let u=new U;if(Bi.getBarycoord(tp,Ko,Jo,jo,u),s)e.getVertexAttribute("uv",o,Qo),e.getVertexAttribute("uv",l,el),e.getVertexAttribute("uv",c,tl),h.uv=new ae().addScaledVector(Qo,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z);if(r)e.getVertexAttribute("uv1",o,Qo),e.getVertexAttribute("uv1",l,el),e.getVertexAttribute("uv1",c,tl),h.uv1=new ae().addScaledVector(Qo,u.x).addScaledVector(el,u.y).addScaledVector(tl,u.z);if(a){if(e.getVertexAttribute("normal",o,jf),e.getVertexAttribute("normal",l,Qf),e.getVertexAttribute("normal",c,ep),h.normal=new U().addScaledVector(jf,u.x).addScaledVector(Qf,u.y).addScaledVector(ep,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new U,materialIndex:0};Bi.getNormal(Ko,Jo,jo,d.normal),h.face=d,h.barycoord=u}return h}class Ri extends vn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rn extends Nt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Nr=new lt,np=new lt,rl=[],ip=new Xi,wy=new lt,Ea=new sn,Ta=new ys;class Ci extends sn{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,wy)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Xi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),ip.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new ys;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Ta.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),e.ray.intersectsSphere(Ta)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Nr),np.multiplyMatrices(n,Nr),Ea.matrixWorld=np,Ea.raycast(e,rl);for(let r=0,a=rl.length;r<a;r++){let o=rl[r];o.instanceId=s,o.object=this,t.push(o)}rl.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ri(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ks=new ys,Ey=new ae(0.5,0.5),al=new U;class Bs{constructor(e=new wi,t=new wi,n=new wi,i=new wi,s=new wi,r=new wi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],v=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,m-f,_-p).normalize(),i[1].setComponents(l+r,d+c,m+f,_+p).normalize(),i[2].setComponents(l+a,d+h,m+g,_+b).normalize(),i[3].setComponents(l-a,d-h,m-g,_-b).normalize(),n)i[4].setComponents(o,u,x,v).normalize(),i[5].setComponents(l-o,d-u,m-x,_-v).normalize();else if(i[4].setComponents(l-o,d-u,m-x,_-v).normalize(),t===2000)i[5].setComponents(l+o,d+u,m+x,_+v).normalize();else if(t===2001)i[5].setComponents(o,u,x,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Ey.distanceTo(e.center);return ks.radius=0.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(al.x=i.normal.x>0?e.max.x:e.min.x,al.y=i.normal.y>0?e.max.y:e.min.y,al.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var sp=new lt;class Il{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(sp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Bs;n[i].setFromProjectionMatrix(sp,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Bs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Il().copy(this)}}class Cu extends $i{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var rp=new lt,yh=new Ga,ol=new ys,ll=new U;class Wa extends An{constructor(e=new Et,t=new Cu){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ol.copy(n.boundingSphere),ol.applyMatrix4(i),ol.radius+=s,e.ray.intersectsSphere(ol)===!1)return;rp.copy(i).invert(),yh.copy(e.ray).applyMatrix4(rp);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let f=u,g=d;f<g;f++){let x=l.getX(f);ll.fromBufferAttribute(h,x),ap(ll,x,o,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let f=u,g=d;f<g;f++)ll.fromBufferAttribute(h,f),ap(ll,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ap(e,t,n,i,s,r,a){let o=yh.distanceSqToPoint(e);if(o<n){let l=new U;yh.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Pl extends vn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xs extends vn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ll extends xs{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Nl extends vn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class oi extends Et{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2));function f(g,x,m,p,b,v,_,E,A,y,M){let R=v/A,P=_/y,I=v/2,z=_/2,L=E/2,D=A+1,X=y+1,Y=0,O=0,j=new U;for(let W=0;W<X;W++){let Z=W*P-z;for(let Re=0;Re<D;Re++){let Se=Re*R-I;j[g]=Se*p,j[x]=Z*b,j[m]=L,l.push(j.x,j.y,j.z),j[g]=0,j[x]=0,j[m]=E>0?1:-1,c.push(j.x,j.y,j.z),h.push(Re/A),h.push(1-W/y),Y+=1}}for(let W=0;W<y;W++)for(let Z=0;Z<A;Z++){let Re=u+Z+D*W,Se=u+Z+D*(W+1),ee=u+(Z+1)+D*(W+1),re=u+(Z+1)+D*W;o.push(Re,Se,re),o.push(Se,ee,re),O+=6}a.addGroup(d,O,M),d+=O,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Va extends Et{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,u=t,d=2*h+u,f=n*2+s,g=i+1,x=new U,m=new U;for(let p=0;p<=f;p++){let b=0,v=0,_=0,E=0;if(p<=n){let M=p/n,R=M*Math.PI/2;v=-c-e*Math.cos(R),_=e*Math.sin(R),E=-e*Math.cos(R),b=M*h}else if(p<=n+s){let M=(p-n)/s;v=-c+M*t,_=e,E=0,b=h+M*u}else{let M=(p-n-s)/n,R=M*Math.PI/2;v=c+e*Math.sin(R),_=e*Math.cos(R),E=e*Math.sin(R),b=h+u+M*h}let A=Math.max(0,Math.min(1,b/d)),y=0;if(p===0)y=-0.5/i;else if(p===f)y=0.5/i;for(let M=0;M<=i;M++){let R=M/i,P=R*Math.PI*2,I=Math.sin(P),z=Math.cos(P);m.x=-_*z,m.y=v,m.z=_*I,a.push(m.x,m.y,m.z),x.set(-_*z,E,_*I),x.normalize(),o.push(x.x,x.y,x.z),l.push(R+y,A)}if(p>0){let M=(p-1)*g;for(let R=0;R<i;R++){let P=M+R,I=M+R+1,z=p*g+R,L=p*g+R+1;r.push(P,I,z),r.push(I,L,z)}}}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class li extends Et{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,g=[],x=n/2,m=0;if(p(),r===!1){if(e>0)b(!0);if(t>0)b(!1)}this.setIndex(c),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(d,2));function p(){let v=new U,_=new U,E=0,A=(t-e)/n;for(let y=0;y<=s;y++){let M=[],R=y/s,P=R*(t-e)+e;for(let I=0;I<=i;I++){let z=I/i,L=z*o+a,D=Math.sin(L),X=Math.cos(L);_.x=P*D,_.y=-R*n+x,_.z=P*X,h.push(_.x,_.y,_.z),v.set(D,A,X).normalize(),u.push(v.x,v.y,v.z),d.push(z,1-R),M.push(f++)}g.push(M)}for(let y=0;y<i;y++)for(let M=0;M<s;M++){let R=g[M][y],P=g[M+1][y],I=g[M+1][y+1],z=g[M][y+1];if(e>0||M!==0)c.push(R,P,z),E+=3;if(t>0||M!==s-1)c.push(P,I,z),E+=3}l.addGroup(m,E,0),m+=E}function b(v){let _=f,E=new ae,A=new U,y=0,M=v===!0?e:t,R=v===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,x*R,0),u.push(0,R,0),d.push(0.5,0.5),f++;let P=f;for(let I=0;I<=i;I++){let L=I/i*o+a,D=Math.cos(L),X=Math.sin(L);A.x=M*X,A.y=x*R,A.z=M*D,h.push(A.x,A.y,A.z),u.push(0,R,0),E.x=D*0.5+0.5,E.y=X*0.5*R+0.5,d.push(E.x,E.y),f++}for(let I=0;I<i;I++){let z=_+I,L=P+I;if(v===!0)c.push(L,L+1,z);else c.push(L+1,L,z);y+=3}l.addGroup(m,y,v===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xa extends li{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Xa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $a extends Et{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(s.slice(),3)),this.setAttribute("uv",new tt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(p){let b=new U,v=new U,_=new U;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],v),d(t[E+2],_),o(b,v,_,p)}function o(p,b,v,_){let E=_+1,A=[];for(let y=0;y<=E;y++){A[y]=[];let M=p.clone().lerp(v,y/E),R=b.clone().lerp(v,y/E),P=E-y;for(let I=0;I<=P;I++)if(I===0&&y===E)A[y][I]=M;else A[y][I]=M.clone().lerp(R,I/P)}for(let y=0;y<E;y++)for(let M=0;M<2*(E-y)-1;M++){let R=Math.floor(M/2);if(M%2===0)u(A[y][R+1]),u(A[y+1][R]),u(A[y][R]);else u(A[y][R+1]),u(A[y+1][R+1]),u(A[y+1][R])}}function l(p){let b=new U;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(p),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function c(){let p=new U;for(let b=0;b<s.length;b+=3){p.x=s[b+0],p.y=s[b+1],p.z=s[b+2];let v=x(p)/2/Math.PI+0.5,_=m(p)/Math.PI+0.5;r.push(v,1-_)}f(),h()}function h(){for(let p=0;p<r.length;p+=6){let b=r[p+0],v=r[p+2],_=r[p+4],E=Math.max(b,v,_),A=Math.min(b,v,_);if(E>0.9&&A<0.1){if(b<0.2)r[p+0]+=1;if(v<0.2)r[p+2]+=1;if(_<0.2)r[p+4]+=1}}}function u(p){s.push(p.x,p.y,p.z)}function d(p,b){let v=p*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function f(){let p=new U,b=new U,v=new U,_=new U,E=new ae,A=new ae,y=new ae;for(let M=0,R=0;M<s.length;M+=9,R+=6){p.set(s[M+0],s[M+1],s[M+2]),b.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),E.set(r[R+0],r[R+1]),A.set(r[R+2],r[R+3]),y.set(r[R+4],r[R+5]),_.copy(p).add(b).add(v).divideScalar(3);let P=x(_);g(E,R+0,p,P),g(A,R+2,b,P),g(y,R+4,v,P)}}function g(p,b,v,_){if(_<0&&p.x===1)r[b]=p.x-1;if(v.x===0&&v.z===0)r[b]=_/2/Math.PI+0.5}function x(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.vertices,e.indices,e.radius,e.detail)}}class qa extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qa(e.radius,e.detail)}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ae:new U);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],s=[],r=[],a=new U,o=new lt;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new U)}s[0]=new U,r[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(rt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,f))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(rt(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)d=-d;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ya extends Zn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Iu extends Ya{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Pu(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var op=new U,lp=new U,fh=new Pu,ph=new Pu,mh=new Pu;class Lu extends Zn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else lp.subVectors(i[0],i[1]).add(i[0]),l=lp;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else op.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=op;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(c),d);if(g<0.0001)g=1;if(f<0.0001)f=g;if(x<0.0001)x=g;fh.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,f,g,x),ph.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,f,g,x),mh.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,f,g,x)}else if(this.curveType==="catmullrom")fh.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),ph.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),mh.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(fh.calc(o),ph.calc(o),mh.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cp(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function Ty(e,t){let n=1-e;return n*n*t}function Ay(e,t){return 2*(1-e)*e*t}function Ry(e,t){return e*e*t}function Ra(e,t,n,i){return Ty(e,t)+Ay(e,n)+Ry(e,i)}function Cy(e,t){let n=1-e;return n*n*n*t}function Iy(e,t){let n=1-e;return 3*n*n*e*t}function Py(e,t){return 3*(1-e)*e*e*t}function Ly(e,t){return e*e*e*t}function Ca(e,t,n,i,s){return Cy(e,t)+Iy(e,n)+Py(e,i)+Ly(e,s)}class Dl extends Zn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ca(e,i.x,s.x,r.x,a.x),Ca(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nu extends Zn{constructor(e=new U,t=new U,n=new U,i=new U){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ca(e,i.x,s.x,r.x,a.x),Ca(e,i.y,s.y,r.y,a.y),Ca(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ul extends Zn{constructor(e=new ae,t=new ae){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Du extends Zn{constructor(e=new U,t=new U){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fl extends Zn{constructor(e=new ae,t=new ae,n=new ae){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ra(e,i.x,s.x,r.x),Ra(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uu extends Zn{constructor(e=new U,t=new U,n=new U){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ra(e,i.x,s.x,r.x),Ra(e,i.y,s.y,r.y),Ra(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kl extends Zn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(cp(a,o.x,l.x,c.x,h.x),cp(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var xh=Object.freeze({__proto__:null,ArcCurve:Iu,CatmullRomCurve3:Lu,CubicBezierCurve:Dl,CubicBezierCurve3:Nu,EllipseCurve:Ya,LineCurve:Ul,LineCurve3:Du,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:Uu,SplineCurve:kl});class Fu extends Zn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new xh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class gl extends Fu{constructor(e){super();if(this.type="Path",this.currentPoint=new ae,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ul(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Fl(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Dl(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new kl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new Ya(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Za extends gl{constructor(e){super(e);this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new gl().fromJSON(i))}return this}}function Ny(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=xm(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Oy(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,u=l;for(let d=n;d<s;d+=n){let f=e[d],g=e[d+1];if(f<o)o=f;if(g<l)l=g;if(f>h)h=f;if(g>u)u=g}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Pa(r,a,n,o,l,c,0),a}function xm(e,t,n,i,s){let r;if(s===Zy(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=hp(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=hp(a/i|0,e[a],e[a+1],r);if(r&&Br(r,r.next))Na(r),r=r.next;return r}function zs(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Br(n,n.next)||Lt(n.prev,n,n.next)===0)){if(Na(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Pa(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Wy(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?Uy(e,i,s,r):Dy(e)){t.push(l.i,e.i,c.i),Na(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Pa(zs(e),t,n,i,s,r,1);else if(a===1)e=Fy(zs(e),t),Pa(e,t,n,i,s,r,2);else if(a===2)ky(e,t,n,i,s,r);break}}}function Dy(e){let t=e.prev,n=e,i=e.next;if(Lt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;while(g!==t){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Aa(s,o,r,l,a,c,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Uy(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),p=bh(f,g,t,n,i),b=bh(x,m,t,n,i),{prevZ:v,nextZ:_}=e;while(v&&v.z>=p&&_&&_.z<=b){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Aa(o,h,l,u,c,d,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;if(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Aa(o,h,l,u,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(v&&v.z>=p){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Aa(o,h,l,u,c,d,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}while(_&&_.z<=b){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Aa(o,h,l,u,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fy(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Br(i,s)&&vm(i,n,n.next,s)&&La(i,s)&&La(s,i))t.push(i.i,n.i,s.i),Na(n),Na(n.next),n=e=s;n=n.next}while(n!==e);return zs(n)}function ky(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&$y(a,o)){let l=_m(a,o);a=zs(a,a.next),l=zs(l,l.next),Pa(a,t,n,i,s,r,0),Pa(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Oy(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=xm(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Xy(c))}s.sort(By);for(let r=0;r<s.length;r++)n=zy(s[r],n);return n}function By(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function zy(e,t){let n=Hy(e,t);if(!n)return t;let i=_m(n,e);return zs(i,i.next),zs(n,n.next)}function Hy(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Br(e,n))return n;do{if(Br(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&bm(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(La(n,e)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&Gy(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function Gy(e,t){return Lt(e.prev,e,t.prev)<0&&Lt(t.next,e,e.next)<0}function Wy(e,t,n,i){let s=e;do{if(s.z===0)s.z=bh(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Vy(s)}function Vy(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function bh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Xy(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function bm(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Aa(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&bm(e,t,n,i,s,r,a,o)}function $y(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!qy(e,t)&&(La(e,t)&&La(t,e)&&Yy(e,t)&&(Lt(e.prev,e,t.prev)||Lt(e,t.prev,t))||Br(e,t)&&Lt(e.prev,e,e.next)>0&&Lt(t.prev,t,t.next)>0)}function Lt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Br(e,t){return e.x===t.x&&e.y===t.y}function vm(e,t,n,i){let s=hl(Lt(e,t,n)),r=hl(Lt(e,t,i)),a=hl(Lt(n,i,e)),o=hl(Lt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&cl(e,n,t))return!0;if(r===0&&cl(e,i,t))return!0;if(a===0&&cl(n,e,i))return!0;if(o===0&&cl(n,t,i))return!0;return!1}function cl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function hl(e){return e>0?1:e<0?-1:0}function qy(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function La(e,t){return Lt(e.prev,e,e.next)<0?Lt(e,t,e.next)>=0&&Lt(e,e.prev,t)>=0:Lt(e,t,e.prev)<0||Lt(e,e.next,t)<0}function Yy(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function _m(e,t){let n=vh(e.i,e.x,e.y),i=vh(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function hp(e,t,n,i){let s=vh(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Na(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function vh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zy(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Mm{static triangulate(e,t,n=2){return Ny(e,t,n)}}class Os{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Os.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];up(e),dp(n,e);let r=e.length;t.forEach(up);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,dp(n,t[o]);let a=Mm.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function up(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function dp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Ka extends Et{constructor(e=new Za([new ae(0.5,0.5),new ae(-0.5,0.5),new ae(-0.5,-0.5),new ae(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:0.2,f=t.bevelSize!==void 0?t.bevelSize:d-0.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Ky,b,v=!1,_,E,A,y;if(m){b=m.getSpacedPoints(c),v=!0,u=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;_=m.computeFrenetFrames(c,ne),E=new U,A=new U,y=new U}if(!u)x=0,d=0,f=0,g=0;let M=a.extractPoints(l),{shape:R,holes:P}=M;if(!Os.isClockWise(R))R=R.reverse();for(let ne=0,ce=P.length;ne<ce;ne++){let ue=P[ne];if(Os.isClockWise(ue))P[ne]=ue.reverse()}function z(ne){let Te=ne[0];for(let Ie=1;Ie<=ne.length;Ie++){let He=Ie%ne.length,ze=ne[He],at=ze.x-Te.x,it=ze.y-Te.y,mt=at*at+it*it,k=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Te.x),Math.abs(Te.y)),Gt=0.000000000000000000010000000000000001*k*k;if(mt<=Gt){ne.splice(He,1),Ie--;continue}Te=ze}}z(R),P.forEach(z);let L=P.length,D=R;for(let ne=0;ne<L;ne++){let ce=P[ne];R=R.concat(ce)}function X(ne,ce,ue){if(!ce)Xe("ExtrudeGeometry: vec does not exist");return ne.clone().addScaledVector(ce,ue)}let Y=R.length;function O(ne,ce,ue){let Te,Ie,He,ze=ne.x-ce.x,at=ne.y-ce.y,it=ue.x-ne.x,mt=ue.y-ne.y,k=ze*ze+at*at,Gt=ze*mt-at*it;if(Math.abs(Gt)>Number.EPSILON){let je=Math.sqrt(k),Ot=Math.sqrt(it*it+mt*mt),pe=ce.x-at/je,yt=ce.y+ze/je,$e=ue.x-mt/Ot,Ze=ue.y+it/Ot,Wt=(($e-pe)*mt-(Ze-yt)*it)/(ze*mt-at*it);Te=pe+ze*Wt-ne.x,Ie=yt+at*Wt-ne.y;let C=Te*Te+Ie*Ie;if(C<=2)return new ae(Te,Ie);else He=Math.sqrt(C/2)}else{let je=!1;if(ze>Number.EPSILON){if(it>Number.EPSILON)je=!0}else if(ze<-Number.EPSILON){if(it<-Number.EPSILON)je=!0}else if(Math.sign(at)===Math.sign(mt))je=!0;if(je)Te=-at,Ie=ze,He=Math.sqrt(k);else Te=ze,Ie=at,He=Math.sqrt(k/2)}return new ae(Te/He,Ie/He)}let j=[];for(let ne=0,ce=D.length,ue=ce-1,Te=ne+1;ne<ce;ne++,ue++,Te++){if(ue===ce)ue=0;if(Te===ce)Te=0;j[ne]=O(D[ne],D[ue],D[Te])}let W=[],Z,Re=j.concat();for(let ne=0,ce=L;ne<ce;ne++){let ue=P[ne];Z=[];for(let Te=0,Ie=ue.length,He=Ie-1,ze=Te+1;Te<Ie;Te++,He++,ze++){if(He===Ie)He=0;if(ze===Ie)ze=0;Z[Te]=O(ue[Te],ue[He],ue[ze])}W.push(Z),Re=Re.concat(Z)}let Se;if(x===0)Se=Os.triangulateShape(D,P);else{let ne=[],ce=[];for(let ue=0;ue<x;ue++){let Te=ue/x,Ie=d*Math.cos(Te*Math.PI/2),He=f*Math.sin(Te*Math.PI/2)+g;for(let ze=0,at=D.length;ze<at;ze++){let it=X(D[ze],j[ze],He);if(be(it.x,it.y,-Ie),Te===0)ne.push(it)}for(let ze=0,at=L;ze<at;ze++){let it=P[ze];Z=W[ze];let mt=[];for(let k=0,Gt=it.length;k<Gt;k++){let je=X(it[k],Z[k],He);if(be(je.x,je.y,-Ie),Te===0)mt.push(je)}if(Te===0)ce.push(mt)}}Se=Os.triangulateShape(ne,ce)}let ee=Se.length,re=f+g;for(let ne=0;ne<Y;ne++){let ce=u?X(R[ne],Re[ne],re):R[ne];if(!v)be(ce.x,ce.y,0);else A.copy(_.normals[0]).multiplyScalar(ce.x),E.copy(_.binormals[0]).multiplyScalar(ce.y),y.copy(b[0]).add(A).add(E),be(y.x,y.y,y.z)}for(let ne=1;ne<=c;ne++)for(let ce=0;ce<Y;ce++){let ue=u?X(R[ce],Re[ce],re):R[ce];if(!v)be(ue.x,ue.y,h/c*ne);else A.copy(_.normals[ne]).multiplyScalar(ue.x),E.copy(_.binormals[ne]).multiplyScalar(ue.y),y.copy(b[ne]).add(A).add(E),be(y.x,y.y,y.z)}for(let ne=x-1;ne>=0;ne--){let ce=ne/x,ue=d*Math.cos(ce*Math.PI/2),Te=f*Math.sin(ce*Math.PI/2)+g;for(let Ie=0,He=D.length;Ie<He;Ie++){let ze=X(D[Ie],j[Ie],Te);be(ze.x,ze.y,h+ue)}for(let Ie=0,He=P.length;Ie<He;Ie++){let ze=P[Ie];Z=W[Ie];for(let at=0,it=ze.length;at<it;at++){let mt=X(ze[at],Z[at],Te);if(!v)be(mt.x,mt.y,h+ue);else be(mt.x,mt.y+b[c-1].y,b[c-1].x+ue)}}}Ce(),Fe();function Ce(){let ne=i.length/3;if(u){let ce=0,ue=Y*ce;for(let Te=0;Te<ee;Te++){let Ie=Se[Te];ft(Ie[2]+ue,Ie[1]+ue,Ie[0]+ue)}ce=c+x*2,ue=Y*ce;for(let Te=0;Te<ee;Te++){let Ie=Se[Te];ft(Ie[0]+ue,Ie[1]+ue,Ie[2]+ue)}}else{for(let ce=0;ce<ee;ce++){let ue=Se[ce];ft(ue[2],ue[1],ue[0])}for(let ce=0;ce<ee;ce++){let ue=Se[ce];ft(ue[0]+Y*c,ue[1]+Y*c,ue[2]+Y*c)}}n.addGroup(ne,i.length/3-ne,0)}function Fe(){let ne=i.length/3,ce=0;Be(D,ce),ce+=D.length;for(let ue=0,Te=P.length;ue<Te;ue++){let Ie=P[ue];Be(Ie,ce),ce+=Ie.length}n.addGroup(ne,i.length/3-ne,1)}function Be(ne,ce){let ue=ne.length;while(--ue>=0){let Te=ue,Ie=ue-1;if(Ie<0)Ie=ne.length-1;for(let He=0,ze=c+x*2;He<ze;He++){let at=Y*He,it=Y*(He+1),mt=ce+Te+at,k=ce+Ie+at,Gt=ce+Ie+it,je=ce+Te+it;et(mt,k,Gt,je)}}}function be(ne,ce,ue){o.push(ne),o.push(ce),o.push(ue)}function ft(ne,ce,ue){Ve(ne),Ve(ce),Ve(ue);let Te=i.length/3,Ie=p.generateTopUV(n,i,Te-3,Te-2,Te-1);ut(Ie[0]),ut(Ie[1]),ut(Ie[2])}function et(ne,ce,ue,Te){Ve(ne),Ve(ce),Ve(Te),Ve(ce),Ve(ue),Ve(Te);let Ie=i.length/3,He=p.generateSideWallUV(n,i,Ie-6,Ie-3,Ie-2,Ie-1);ut(He[0]),ut(He[1]),ut(He[3]),ut(He[1]),ut(He[2]),ut(He[3])}function Ve(ne){i.push(o[ne*3+0]),i.push(o[ne*3+1]),i.push(o[ne*3+2])}function ut(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new xh[i.type]().fromJSON(i);return new Ka(n,e.options)}}var Ky={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ae(r,a),new ae(o,l),new ae(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ae(a,1-l),new ae(c,1-u),new ae(d,1-g),new ae(x,1-p)];else return[new ae(o,1-l),new ae(h,1-u),new ae(f,1-g),new ae(m,1-p)]}};function Jy(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Ja extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ja(e.radius,e.detail)}}class qi extends Et{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,u=t/o,d=[],f=[],g=[],x=[];for(let m=0;m<c;m++){let p=m*u-r;for(let b=0;b<l;b++){let v=b*h-s;f.push(v,-p,0),g.push(0,0,1),x.push(b/a),x.push(1-m/o)}}for(let m=0;m<o;m++)for(let p=0;p<a;p++){let b=p+l*m,v=p+l*(m+1),_=p+1+l*(m+1),E=p+1+l*m;d.push(b,v,E),d.push(v,_,E)}this.setIndex(d),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.widthSegments,e.heightSegments)}}class ja extends Et{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,u=(t-e)/i,d=new U,f=new ae;for(let g=0;g<=i;g++){for(let x=0;x<=n;x++){let m=s+x/n*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),o.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/t+1)/2,f.y=(d.y/t+1)/2,c.push(f.x,f.y)}h+=u}for(let g=0;g<i;g++){let x=g*(n+1);for(let m=0;m<n;m++){let p=m+x,b=p,v=p+n+1,_=p+n+2,E=p+1;a.push(b,v,E),a.push(v,_,E)}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ks extends Et{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new U,u=new U,d=[],f=[],g=[],x=[];for(let m=0;m<=n;m++){let p=[],b=m/n,v=r+b*a,_=e*Math.cos(v),E=Math.sqrt(e*e-_*_),A=0;if(m===0&&r===0)A=0.5/t;else if(m===n&&o===Math.PI)A=-0.5/t;for(let y=0;y<=t;y++){let M=y/t,R=i+M*s;h.x=-E*Math.cos(R),h.y=_,h.z=E*Math.sin(R),f.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),x.push(M+A,1-b),p.push(l++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let b=c[m][p+1],v=c[m][p],_=c[m+1][p],E=c[m+1][p+1];if(m!==0||r>0)d.push(b,v,E);if(m!==n-1||o<Math.PI)d.push(v,_,E)}this.setIndex(d),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Js(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(fp(s))if(s.isRenderTargetTexture)qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(fp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Mn(e){let t={};for(let n=0;n<e.length;n++){let i=Js(e[n]);for(let s in i)t[s]=i[s]}return t}function fp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function jy(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ku(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ht.workingColorSpace}var Sm={clone:Js,merge:Mn},Qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends $i{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qy,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(i.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(i.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Ou extends Bt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qa extends $i{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bs extends $i{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class js extends $i{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bu extends $i{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Dr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function ul(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Qs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zu extends Qs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),g=f*f,x=g*f,m=-u*x+2*u*g-u*f,p=(1+u)*x+(-1.5-2*u)*g+(-0.5+u)*f+1,b=(-1-d)*x+(1.5+d)*g+0.5*f,v=d*x-d*g;for(let _=0;_!==a;++_)s[_]=m*r[c+_]+p*r[l+_]+b*r[o+_]+v*r[h+_];return s}}class Hu extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Gu extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wu extends Qs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),g=1-f;for(let x=0;x!==a;++x)s[x]=r[l+x]*g+r[o+x]*f;return s}let u=a*2,d=e-1;for(let f=0;f!==a;++f){let g=r[l+f],x=r[o+f],m=d*u+f*2,p=h[m],b=h[m+1],v=e*u+f*2,_=c[v],E=c[v+1],A=nx(n,t,p,_,i);s[f]=wm(A,g,b,E,x)}return s}}function wm(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function tx(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function nx(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=wm(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=tx(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Kn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(ul(e.settings))n.settings={inTangents:Dr(e.settings.inTangents,Array),outTangents:Dr(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wu(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(ul(this.settings))pp(this.settings.inTangents,e),pp(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(ul(this.settings))mp(this.settings.inTangents,e),mp(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Xe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Xe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(ny(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let g=t[h+f];if(g!==t[u+f]||g!==t[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,ul(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function pp(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function mp(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=2301;class er extends Kn{constructor(e,t,n){super(e,t,n)}}er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=2300;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;class Vu extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}Vu.prototype.ValueTypeName="color";class Xu extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}Xu.prototype.ValueTypeName="number";class $u extends Qs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)un.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Ol extends Kn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new $u(this.times,this.values,this.getValueSize(),e)}}Ol.prototype.ValueTypeName="quaternion";Ol.prototype.InterpolantFactoryMethodSmooth=void 0;class tr extends Kn{constructor(e,t,n){super(e,t,n)}}tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=2300;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;class qu extends Kn{constructor(e,t,n,i){super(e,t,n,i)}}qu.prototype.ValueTypeName="vector";class Yu{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Em=new Yu;class Zu{constructor(e){if(this.manager=e!==void 0?e:Em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Zu.DEFAULT_MATERIAL_NAME="__DEFAULT";class Bl extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class eo extends Bl{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var gh=new lt,gp=new U,yp=new U;class Ku{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var dl=new U,fl=new un,Si=new U;class zl extends An{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,fl,Si),Si.x===1&&Si.y===1&&Si.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(dl,fl,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(dl,fl,Si),Si.x===1&&Si.y===1&&Si.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(dl,fl,Si.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ds=new U,xp=new ae,bp=new ae;class Tn extends zl{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ml*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vc*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ml*2*Math.atan(Math.tan(Vc*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,xp,bp),t.subVectors(bp,xp)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vc*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hl extends zl{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Tm extends Ku{constructor(){super(new Hl(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class to extends Bl{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Tm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Zr extends Et{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}var Ur=-90,Fr=1;class no extends An{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tn(Ur,Fr,e,t);i.layers=this.layers,this.add(i);let s=new Tn(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let a=new Tn(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let o=new Tn(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let l=new Tn(Ur,Fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Ju extends Tn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var ju="\\[\\]\\.:\\/",ix=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",sx="[^"+ju.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",Qu),ax=/(WCOD+)?/.source.replace("WCOD",sx),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),cx=new RegExp("^"+rx+ax+ox+lx+"$"),hx=["material","materials","bones","map"],pl=["__proto__","constructor","prototype"];class Am{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class xt{constructor(e,t,n){this.path=t,this.parsedPath=n||xt.parseTrackName(t),this.node=xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new xt(e,t,n);else return new xt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(e){let t=cx.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(hx.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=xt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(pl.includes(n)||pl.includes(t.objectIndex)||pl.includes(i)||pl.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xt.Composite=Am;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dS=new Float32Array(1);var vp=new lt;class Gl{constructor(e,t,n=0,i=1/0){this.ray=new Ga(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(_p),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)_h(e[i],this,n,t);return n.sort(_p),n}}function _p(e,t){return e.distance-t.distance}function _h(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)_h(r[a],t,n,!0)}}class Rm{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var zi=ux();function ux(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;while((c&8388608)===0)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)o[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function dx(e){if(Math.abs(e)>65504)qe("DataUtils.toHalfFloat(): Value out of range.");e=rt(e,-65504,65504),zi.floatView[0]=e;let t=zi.uint32View[0],n=t>>23&511;return zi.baseTable[n]+((t&8388607)>>zi.shiftTable[n])}function fx(e){let t=e>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[t]+(e&1023)]+zi.exponentTable[t],zi.floatView[0]}class nr{static toHalfFloat(e){return dx(e)}static fromHalfFloat(e){return fx(e)}}function ed(e,t,n,i){let s=px(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function px(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)qe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Km(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function mx(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=e.HALF_FLOAT;else if(h instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=e.SHORT;else if(h instanceof Uint32Array)g=e.UNSIGNED_INT;else if(h instanceof Int32Array)g=e.INT;else if(h instanceof Int8Array)g=e.BYTE;else if(h instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let x=d[f],m=d[g];if(m.start<=x.start+x.count+1)x.count=Math.max(x.count,m.start+m.count-x.start);else++f,d[f]=m}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let m=d[g];e.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wx=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nb=`#ifdef USE_GRADIENTMAP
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
}`,ib=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ab=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ob=`#ifdef USE_ANISOTROPY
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
#endif`,lb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,db=`PhysicalMaterial material;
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
#endif`,fb=`uniform sampler2D dfgLUT;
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
}`,pb=`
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
#endif`,mb=`#if defined( RE_IndirectDiffuse )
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
#endif`,gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eb=`#if defined( USE_POINTS_UV )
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
#endif`,Tb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ab=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`#ifdef USE_MORPHTARGETS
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
#endif`,Lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Db=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ob=`#ifdef USE_NORMALMAP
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
#endif`,Bb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,Mv=`#if DEPTH_PACKING == 3200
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
}`,Sv=`#define DISTANCE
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
}`,wv=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Pv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Nv=`#define MATCAP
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
}`,Dv=`#define MATCAP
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
}`,Uv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,kv=`#define PHONG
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
}`,Ov=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,qv=`uniform float rotation;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:gx,alphahash_pars_fragment:yx,alphamap_fragment:xx,alphamap_pars_fragment:bx,alphatest_fragment:vx,alphatest_pars_fragment:_x,aomap_fragment:Mx,aomap_pars_fragment:Sx,batching_pars_vertex:wx,batching_vertex:Ex,begin_vertex:Tx,beginnormal_vertex:Ax,bsdfs:Rx,iridescence_fragment:Cx,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Px,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Dx,color_fragment:Ux,color_pars_fragment:Fx,color_pars_vertex:kx,color_vertex:Ox,common:Bx,defaultnormal_vertex:zx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Gx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Vx,colorspace_fragment:Xx,colorspace_pars_fragment:$x,envmap_fragment:qx,envmap_common_pars_fragment:Yx,envmap_pars_fragment:Zx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:ob,envmap_vertex:Jx,fog_vertex:jx,fog_pars_vertex:Qx,fog_fragment:eb,fog_pars_fragment:tb,gradientmap_pars_fragment:nb,lightmap_pars_fragment:ib,lights_lambert_fragment:sb,lights_lambert_pars_fragment:rb,lights_pars_begin:ab,lights_toon_fragment:lb,lights_toon_pars_fragment:cb,lights_phong_fragment:hb,lights_phong_pars_fragment:ub,lights_physical_fragment:db,lights_physical_pars_fragment:fb,lights_fragment_begin:pb,lights_fragment_maps:mb,lights_fragment_end:gb,lightprobes_pars_fragment:yb,logdepthbuf_fragment:xb,logdepthbuf_pars_fragment:bb,logdepthbuf_pars_vertex:vb,logdepthbuf_vertex:_b,map_fragment:Mb,map_pars_fragment:Sb,map_particle_fragment:wb,map_particle_pars_fragment:Eb,metalnessmap_fragment:Tb,metalnessmap_pars_fragment:Ab,morphinstance_vertex:Rb,morphcolor_vertex:Cb,morphnormal_vertex:Ib,morphtarget_pars_vertex:Pb,morphtarget_vertex:Lb,normal_fragment_begin:Nb,normal_fragment_maps:Db,normal_pars_fragment:Ub,normal_pars_vertex:Fb,normal_vertex:kb,normalmap_pars_fragment:Ob,clearcoat_normal_fragment_begin:Bb,clearcoat_normal_fragment_maps:zb,clearcoat_pars_fragment:Hb,iridescence_pars_fragment:Gb,opaque_fragment:Wb,packing:Vb,premultiplied_alpha_fragment:Xb,project_vertex:$b,dithering_fragment:qb,dithering_pars_fragment:Yb,roughnessmap_fragment:Zb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:Jb,shadowmap_pars_vertex:jb,shadowmap_vertex:Qb,shadowmask_pars_fragment:ev,skinbase_vertex:tv,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:sv,specularmap_fragment:rv,specularmap_pars_fragment:av,tonemapping_fragment:ov,tonemapping_pars_fragment:lv,transmission_fragment:cv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:dv,uv_vertex:fv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:yv,backgroundCube_frag:xv,cube_vert:bv,cube_frag:vv,depth_vert:_v,depth_frag:Mv,distance_vert:Sv,distance_frag:wv,equirect_vert:Ev,equirect_frag:Tv,linedashed_vert:Av,linedashed_frag:Rv,meshbasic_vert:Cv,meshbasic_frag:Iv,meshlambert_vert:Pv,meshlambert_frag:Lv,meshmatcap_vert:Nv,meshmatcap_frag:Dv,meshnormal_vert:Uv,meshnormal_frag:Fv,meshphong_vert:kv,meshphong_frag:Ov,meshphysical_vert:Bv,meshphysical_frag:zv,meshtoon_vert:Hv,meshtoon_frag:Gv,points_vert:Wv,points_frag:Vv,shadow_vert:Xv,shadow_frag:$v,sprite_vert:qv,sprite_frag:Yv};class ql extends Yn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Pl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oi(5,5,5),s=new Bt({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Gs});s.uniforms.tEquirect.value=t;let r=new sn(i,s),a=t.minFilter;if(t.minFilter===ms)t.minFilter=nn;return new no(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class sd{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new no(1,10,null),this._boxMesh=new sn(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Xs||e.mapping===ps){if(this._cubemapMaterial===null)this._cubemapMaterial=Im(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Cm(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Im(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Cm(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Xl(e,t,n){return new ql(e,{minFilter:ms,generateMipmaps:t,type:qn,colorSpace:gu,depthBuffer:n})}function Kr(e,t,n){return new Bt({name:e,uniforms:t,vertexShader:nt.cube_vert,fragmentShader:n,side:_n,blending:Gs,depthTest:!1,depthWrite:!1})}function Cm(e){return Kr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Im(e){return Kr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zv=256,Pm=256,Kv=512;class Jm{constructor(e){this._cubeMapGenerator=new sd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Al(6/s),16),Zv),a=Math.min(2*r,Pm),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Xl(r,!1,!1),n.texture.minFilter=nn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Jv();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-0.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Xs||e.mapping===ps?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Al(i),Pm),Kv);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Xl(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Jv(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ae(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Pi={basic:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Mn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Mn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new De(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Mn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Mn([Me.points,Me.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Mn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Mn([Me.common,Me.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Mn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Mn([Me.sprite,Me.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Mn([Me.common,Me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Mn([Me.lights,Me.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Pi.physical={uniforms:Mn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Wl={r:0,b:0,g:0},jv=new lt,jm=new Ke;jm.set(-1,0,0,0,1,0,0,0,1);function Qv(e,t,n,i,s,r){let a=new De(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function x(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let y=A.mapping;if((y===Xs||y===ps||y===Ua||y===Fa)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=m(E);else A=t.get(A)}return A}function m(E){let A=E.background,y=f.get(E);if(y===void 0)y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(E,y);let M=E.backgroundBlurriness;if(y.texture!==A||y.version!==A.pmremVersion||y.blurriness!==M){let R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(g===null)g=new Jm(e);if(y.renderTarget=g.fromTexture(A,M,y.renderTarget),y.texture!==A){if(y.texture!==null)y.texture.removeEventListener("dispose",y.onTextureDispose);A.addEventListener("dispose",y.onTextureDispose),y.texture=A}y.version=A.pmremVersion,y.blurriness=M}return y.renderTarget.texture}function p(E){let A=!1,y=x(E);if(y===null)v(a,o);else if(y&&y.isColor)v(y,1),A=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function b(E,A){let y=x(A);if(y&&y.isCubeTexture){if(c===void 0)c=new sn(new oi(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Js(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jv.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(jm);if(c.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,h!==y||u!==y.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=y,u=y.version,d=e.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(y&&y.isTexture){if(l===void 0)l=new sn(new qi(2,2),new Bt({name:"BackgroundMaterial",uniforms:Js(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0)y.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(y.matrix),h!==y||u!==y.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=y,u=y.version,d=e.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function v(E,A){E.getRGB(Wl,ku(e)),n.buffers.color.setClear(Wl.r,Wl.g,Wl.b,A,r)}function _(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,v(a,o)},render:p,addToRenderList:b,dispose:_}}function e_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(I,z,L,D,X){let Y=!1,O=u(I,D,L,z);if(r!==O)r=O,c(r.object);if(Y=f(I,D,L,X),Y)g(I,D,L,X);if(X!==null)t.update(X,e.ELEMENT_ARRAY_BUFFER);if(Y||a){if(a=!1,_(I,z,L,D),X!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(X).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function h(I){return e.deleteVertexArray(I)}function u(I,z,L,D){let X=D.wireframe===!0,Y=i[z.id];if(Y===void 0)Y={},i[z.id]=Y;let O=I.isInstancedMesh===!0?I.id:0,j=Y[O];if(j===void 0)j={},Y[O]=j;let W=j[L.id];if(W===void 0)W={},j[L.id]=W;let Z=W[X];if(Z===void 0)Z=d(l()),W[X]=Z;return Z}function d(I){let z=[],L=[],D=[];for(let X=0;X<n;X++)z[X]=0,L[X]=0,D[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,z,L,D){let X=r.attributes,Y=z.attributes,O=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let Re=X[W],Se=Y[W];if(Se===void 0){if(W==="instanceMatrix"&&I.instanceMatrix)Se=I.instanceMatrix;if(W==="instanceColor"&&I.instanceColor)Se=I.instanceColor}if(Re===void 0)return!0;if(Re.attribute!==Se)return!0;if(Se&&Re.data!==Se.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==D)return!0;return!1}function g(I,z,L,D){let X={},Y=z.attributes,O=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let Re=Y[W];if(Re===void 0){if(W==="instanceMatrix"&&I.instanceMatrix)Re=I.instanceMatrix;if(W==="instanceColor"&&I.instanceColor)Re=I.instanceColor}let Se={};if(Se.attribute=Re,Re&&Re.data)Se.data=Re.data;X[W]=Se,O++}r.attributes=X,r.attributesNum=O,r.index=D}function x(){let I=r.newAttributes;for(let z=0,L=I.length;z<L;z++)I[z]=0}function m(I){p(I,0)}function p(I,z){let L=r.newAttributes,D=r.enabledAttributes,X=r.attributeDivisors;if(L[I]=1,D[I]===0)e.enableVertexAttribArray(I),D[I]=1;if(X[I]!==z)e.vertexAttribDivisor(I,z),X[I]=z}function b(){let I=r.newAttributes,z=r.enabledAttributes;for(let L=0,D=z.length;L<D;L++)if(z[L]!==I[L])e.disableVertexAttribArray(L),z[L]=0}function v(I,z,L,D,X,Y,O){if(O===!0)e.vertexAttribIPointer(I,z,L,X,Y);else e.vertexAttribPointer(I,z,L,D,X,Y)}function _(I,z,L,D){x();let X=D.attributes,Y=L.getAttributes(),O=z.defaultAttributeValues;for(let j in Y){let W=Y[j];if(W.location>=0){let Z=X[j];if(Z===void 0){if(j==="instanceMatrix"&&I.instanceMatrix)Z=I.instanceMatrix;if(j==="instanceColor"&&I.instanceColor)Z=I.instanceColor}if(Z!==void 0){let Re=Z.normalized,Se=Z.itemSize,ee=t.get(Z);if(ee===void 0)continue;let{buffer:re,type:Ce,bytesPerElement:Fe}=ee,Be=Ce===e.INT||Ce===e.UNSIGNED_INT||Z.gpuType===Nh;if(Z.isInterleavedBufferAttribute){let be=Z.data,ft=be.isInterleavedBuffer===!0?be.stride:be.itemSize,et=Z.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ve=0;Ve<W.locationSize;Ve++)p(W.location+Ve,be.meshPerAttribute);if(I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=be.meshPerAttribute*be.count}else for(let Ve=0;Ve<W.locationSize;Ve++)m(W.location+Ve);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ve=0;Ve<W.locationSize;Ve++)v(W.location+Ve,Se/W.locationSize,Ce,Re,ft*Fe,(et+Se/W.locationSize*Ve)*Fe,Be)}else{if(Z.isInstancedBufferAttribute){for(let be=0;be<W.locationSize;be++)p(W.location+be,Z.meshPerAttribute);if(I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Z.meshPerAttribute*Z.count}else for(let be=0;be<W.locationSize;be++)m(W.location+be);e.bindBuffer(e.ARRAY_BUFFER,re);for(let be=0;be<W.locationSize;be++)v(W.location+be,Se/W.locationSize,Ce,Re,Se*Fe,Se/W.locationSize*be*Fe,Be)}}else if(O!==void 0){let Re=O[j];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(W.location,Re);break;case 3:e.vertexAttrib3fv(W.location,Re);break;case 4:e.vertexAttrib4fv(W.location,Re);break;default:e.vertexAttrib1fv(W.location,Re)}}}}b()}function E(){R();for(let I in i){let z=i[I];for(let L in z){let D=z[L];for(let X in D){let Y=D[X];for(let O in Y)h(Y[O].object),delete Y[O];delete D[X]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;let z=i[I.id];for(let L in z){let D=z[L];for(let X in D){let Y=D[X];for(let O in Y)h(Y[O].object),delete Y[O];delete D[X]}}delete i[I.id]}function y(I){for(let z in i){let L=i[z];for(let D in L){let X=L[D];if(X[I.id]===void 0)continue;let Y=X[I.id];for(let O in Y)h(Y[O].object),delete Y[O];delete X[I.id]}}}function M(I){for(let z in i){let L=i[z],D=I.isInstancedMesh===!0?I.id:0,X=L[D];if(X===void 0)continue;for(let Y in X){let O=X[Y];for(let j in O)h(O[j].object),delete O[j];delete X[Y]}if(delete L[D],Object.keys(L).length===0)delete i[z]}}function R(){if(P(),a=!0,r===s)return;r=s,c(r.object)}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function t_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){if(y!==zn&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(y){let M=y===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(y!==ai&&y!==Ai&&!M&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}if(y==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:E,samples:A}}function i_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new wi,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:g,clipIntersection:x,clipShadows:m}=u,p=e.get(u);if(!s||g===null||g.length===0||r&&!m)if(r)h(null);else c();else{let b=r?0:i,v=b*4,_=p.clippingState||null;l.value=_,_=h(g,d,v,f);for(let E=0;E!==v;++E)_[E]=n[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;if(o.getNormalMatrix(b),m===null||m.length<p)m=new Float32Array(p);for(let v=0,_=f;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Lm=256,s_=3,r_=20,Qm=256,e0=16,a_=3,o_=new U,l_=new De;class $l{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=o_}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=o,g=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)e.background=o.getClearColor(l_);let x=new no(n,i,c);if(x.position.copy(a),x.update(o,e),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=f,e.background=g,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lm,Al(e))}_fromTexture(e,t){if(e.mapping===Xs||e.mapping===ps)this._setSize(e.image.length===0?Lm:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xl(e,!1,!1),n=Math.log2(e)-s_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Xl(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=c_(),this._integrationMaterial=h_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/e0);for(let r=0;r<=n;r++){let a=$l.lodToRoughness(r,n);if(r>n-a_)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Qm*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=u_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function c_(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qm}u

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
	`)}function h_(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function u_(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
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
	`)}function d_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ua||f===Fa)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new ql(g.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ua||f===Fa,x=f===Xs||f===ps;if(g||x){let m=n.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p){if(i===null)i=new $l(e);return m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let b=d.image;if(g&&b&&b.height>0||x&&b&&l(b)){if(i===null)i=new $l(e);return m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function o(d,f){if(f===Ua)d.mapping=Xs;else if(f===Fa)d.mapping=ps;return d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)if(d[x]!==void 0)f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);if(g!==void 0)t.delete(f),g.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=n.get(f);if(g!==void 0)n.delete(f),g.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function f_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Ei("WebGLRenderer: "+i+" extension not supported.");return s}}}function p_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);if(x)t.remove(x),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],e.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,_=new(m.count>=65535?Cl:Rl)(Math.ceil(b/3)*6,1),E=_.array;if(x!==null){let y=x.array;p=x.version;for(let M=0,R=0;M<b;M+=3){let P=y[M+0],I=y[M+1],z=y[M+2];E[R++]=P,E[R++]=I,E[R++]=I,E[R++]=z,E[R++]=z,E[R++]=P}}else{p=m.version;for(let y=0,M=0;y<b;y+=3){let R=y+0,P=y+1,I=y+2;E[M++]=R,E[M++]=P,E[M++]=P,E[M++]=I,E[M++]=I,E[M++]=R}}_.version=p;let A=r.get(g);if(A)t.remove(A);r.set(g,_)}function d(g){let x=r.get(g);if(x){let m=g.index;if(m!==null){if(x.version<m.version)u(g)}}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function m_(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,u*a,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function g_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function y_(e,t,n){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;if(f===!0)v=1;if(g===!0)v=2;if(x===!0)v=3;let _=o.attributes.position.count*v,E=1;if(_>t.maxTextureSize)E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let A=new Float32Array(_*E*4*u),y=new Yr(A,_,E,u);y.type=Ai,y.needsUpdate=!0;let M=v*4;for(let P=0;P<u;P++){let I=m[P],z=p[P],L=b[P],D=_*E*4*P;for(let X=0;X<I.count;X++){let Y=X*M;if(f===!0)s.fromBufferAttribute(I,X),A[D+Y+0]=s.x,A[D+Y+1]=s.y,A[D+Y+2]=s.z,A[D+Y+3]=0;if(g===!0)s.fromBufferAttribute(z,X),A[D+Y+4]=s.x,A[D+Y+5]=s.y,A[D+Y+6]=s.z,A[D+Y+7]=0;if(x===!0)s.fromBufferAttribute(L,X),A[D+Y+8]=s.x,A[D+Y+9]=s.y,A[D+Y+10]=s.z,A[D+Y+11]=L.itemSize===4?s.w:1}}d={count:u,texture:y,size:new ae(_,E)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function x_(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var b_={[Th]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Da]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function v_(e,t,n,i,s,r){let a=new Yn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new Ou({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sn(h,u),f=new Hl(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,b=null,v=[],_=!1,E=performance.now();this.setSize=function(A,y){if(a.setSize(A,y),o!==null)o.setSize(A,y);if(l!==null)l.setSize(A,y);for(let M=0;M<v.length;M++){let R=v[M];if(R.setSize)R.setSize(A,y)}},this.setEffects=function(A){v=A,_=v.length>0&&v[0].isRenderPass===!0;let{width:y,height:M}=a;if(v.length>0&&o===null)o=new Yn(y,M,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(y,M,{type:qn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&v.some((P)=>P.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new xs(y,M),r===!0)c.format=Gi,c.type=$s}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let P=0;P<v.length;P++){let I=v[P];if(I.setSize)I.setSize(y,M);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(A,y){if(m)return!1;if(A.toneMapping===Ti&&v.length===0)return!1;if(b=y,y!==null){let{width:M,height:R}=y;if(a.width!==M||a.height!==R)this.setSize(M,R)}if(_===!1)A.setRenderTarget(a);return p=A.toneMapping,A.toneMapping=Ti,!0},this.hasRenderPass=function(){return _},this.end=function(A){A.toneMapping=p,m=!0;let y=performance.now(),M=(y-E)/1000;E=y;let R=a,P=o;for(let I=0;I<v.length;I++){let z=v[I];if(z.enabled===!1)continue;if(z.render(A,P,R,M),z.needsSwap!==!1)R=P,P=P===o?l:o}if(g!==A.outputColorSpace||x!==A.toneMapping){if(g=A.outputColorSpace,x=A.toneMapping,u.defines={},ht.getTransfer(g)===Mt)u.defines.SRGB_TRANSFER="";let I=b_[x];if(I)u.defines[I]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(b),A.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var t0=new vn,n0=new xs(1,1),i0=new Ll(1),s0=new Yr,r0=new Ru,a0=new Pl,Nm=[],Dm=[],Um=new Float32Array(16),Fm=new Float32Array(9),km=new Float32Array(4);function Jr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Nm[s];if(r===void 0)r=new Float32Array(s),Nm[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function $t(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function qt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Yl(e,t){let n=Dm[t];if(n===void 0)n=new Int32Array(t),Dm[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function __(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function M_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2fv(this.addr,t),qt(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if($t(n,t))return;e.uniform3fv(this.addr,t),qt(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4fv(this.addr,t),qt(n,t)}}function E_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),qt(n,t)}else{if($t(n,i))return;km.set(i),e.uniformMatrix2fv(this.addr,!1,km),qt(n,i)}}function T_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),qt(n,t)}else{if($t(n,i))return;Fm.set(i),e.uniformMatrix3fv(this.addr,!1,Fm),qt(n,i)}}function A_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($t(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),qt(n,t)}else{if($t(n,i))return;Um.set(i),e.uniformMatrix4fv(this.addr,!1,Um),qt(n,i)}}function R_(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function C_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2iv(this.addr,t),qt(n,t)}}function I_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if($t(n,t))return;e.uniform3iv(this.addr,t),qt(n,t)}}function P_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4iv(this.addr,t),qt(n,t)}}function L_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function N_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if($t(n,t))return;e.uniform2uiv(this.addr,t),qt(n,t)}}function D_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if($t(n,t))return;e.uniform3uiv(this.addr,t),qt(n,t)}}function U_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if($t(n,t))return;e.uniform4uiv(this.addr,t),qt(n,t)}}function Zl(e){if(e.version===0)e.compareFunction=vu,e.needsUpdate=!0;return e}function F_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Zl(n0);else r=t0;n.setTexture2D(t||r,s)}function k_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||r0,s)}function O_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Zl(i0);else r=a0;n.setTextureCube(t||r,s)}function B_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||s0,s)}function z_(e){switch(e){case 5126:return __;case 35664:return M_;case 35665:return S_;case 35666:return w_;case 35674:return E_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return N_;case 36295:return D_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}function H_(e,t){e.uniform1fv(this.addr,t)}function G_(e,t){let n=Jr(t,this.size,2);e.uniform2fv(this.addr,n)}function W_(e,t){let n=Jr(t,this.size,3);e.uniform3fv(this.addr,n)}function V_(e,t){let n=Jr(t,this.size,4);e.uniform4fv(this.addr,n)}function X_(e,t){let n=Jr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $_(e,t){let n=Jr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function q_(e,t){let n=Jr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Y_(e,t){e.uniform1iv(this.addr,t)}function Z_(e,t){e.uniform2iv(this.addr,t)}function K_(e,t){e.uniform3iv(this.addr,t)}function J_(e,t){e.uniform4iv(this.addr,t)}function j_(e,t){e.uniform1uiv(this.addr,t)}function Q_(e,t){e.uniform2uiv(this.addr,t)}function eM(e,t){e.uniform3uiv(this.addr,t)}function tM(e,t){e.uniform4uiv(this.addr,t)}function nM(e,t,n){let i=this.cache,s=t.length,r=Yl(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),qt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Zl(n0);else a=t0;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function iM(e,t,n){let i=this.cache,s=t.length,r=Yl(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),qt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||r0,r[a])}function sM(e,t,n){let i=this.cache,s=t.length,r=Yl(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),qt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Zl(i0);else a=a0;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function rM(e,t,n){let i=this.cache,s=t.length,r=Yl(n,s);if(!$t(i,r))e.uniform1iv(this.addr,r),qt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||s0,r[a])}function aM(e){switch(e){case 5126:return H_;case 35664:return G_;case 35665:return W_;case 35666:return V_;case 35674:return X_;case 35675:return $_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return K_;case 35669:case 35673:return J_;case 5125:return j_;case 36294:return Q_;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}class o0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z_(t.type)}}class l0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aM(t.type)}}class c0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var td=/(\w+)(\])?(\[|\.)?/g;function Om(e,t){e.seq.push(t),e.map[t.id]=t}function oM(e,t,n){let i=e.name,s=i.length;td.lastIndex=0;while(!0){let r=td.exec(i),a=td.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Om(n,c===void 0?new o0(o,e,t):new l0(o,e,t));break}else{let u=n.map[o];if(u===void 0)u=new c0(o),Om(n,u);n=u}}}class ro{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);oM(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Bm(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var lM=37297,cM=0;function hM(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var zm=new Ke;function uM(e){ht._getMatrix(zm,ht.workingColorSpace,e);let t=`mat3( ${zm.elements.map((n)=>n.toFixed(4))} )`;switch(ht.getTransfer(e)){case yu:return[t,"LinearTransferOETF"];case Mt:return[t,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Hm(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+hM(e.getShaderSource(t),o)}else return r}function dM(e,t){let n=uM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fM={[Th]:"Linear",[Ah]:"Reinhard",[Rh]:"Cineon",[Da]:"ACESFilmic",[Ih]:"AgX",[Ph]:"Neutral",[Ch]:"Custom"};function pM(e,t){let n=fM[t];if(n===void 0)return qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Vl=new U;function mM(){ht.getLuminanceCoefficients(Vl);let e=Vl.x.toFixed(4),t=Vl.y.toFixed(4),n=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function gM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function yM(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function xM(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function so(e){return e!==""}function Gm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(e){return e.replace(bM,vM)}function vM(e,t){let n=nt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return id(n)}var _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vm(e){return e.replace(_M,MM)}function MM(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var SM={[Hs]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function wM(e){return SM[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var EM={[ps]:"ENVMAP_MODE_REFRACTION"};function TM(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return EM[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AM={[Kp]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function RM(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return AM[e.combine]||"ENVMAP_BLENDING_NONE"}function CM(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=wM(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=TM(n),u=RM(n),d=gM(n),f=yM(r),g=s.createProgram(),x,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(so).join(`
`),x.length>0)x+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(so).join(`
`),m.length>0)m+=`
`}else x=[Xm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),m=[Xm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ti?"#define TONE_MAPPING":"",n.toneMapping!==Ti?nt.tonemapping_pars_fragment:"",n.toneMapping!==Ti?pM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,dM("linearToOutputTexel",n.outputColorSpace),mM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(so).join(`
`);if(a=id(a),a=Gm(a,n),a=Wm(a,n),o=id(o),o=Gm(o,n),o=Wm(o,n),a=Vm(a),o=Vm(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let b=p+x+a,v=p+m+o,_=Bm(s,s.VERTEX_SHADER,b),E=Bm(s,s.FRAGMENT_SHADER,v);if(s.attachShader(g,_),s.attachShader(g,E),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function A(P){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(E)||"",D=I.trim(),X=z.trim(),Y=L.trim(),O=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,g,_,E);else{let W=Hm(s,_,"vertex"),Z=Hm(s,E,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+W+`
`+Z)}else if(D!=="")qe("WebGLProgram: Program Info Log:",D);else if(X===""||Y==="")j=!1;if(j)P.diagnostics={runnable:O,programLog:D,vertexShader:{log:X,prefix:x},fragmentShader:{log:Y,prefix:m}}}s.deleteShader(_),s.deleteShader(E),y=new ro(s,g),M=xM(s,g)}let y;this.getUniforms=function(){if(y===void 0)A(this);return y};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(g,lM);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}var IM=0;class h0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new u0(e),t.set(e,n);return n}}class u0{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}}function PM(e){return e===Wi||e===El||e===Tl}function LM(e,t,n,i,s,r){let a=new Ba,o=new h0,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){if(l.add(y),y===0)return"uv";return`uv${y}`}function g(y,M,R,P,I,z){let L=P.fog,D=I.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=t.get(y.envMap||X,Y),j=d[y.type],W=i.precision;if(y.precision!==null){if(W=i.getMaxPrecision(y.precision),W!==y.precision)qe("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead.")}let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Re=Z!==void 0?Z.length:0,Se=0;if(D.morphAttributes.position!==void 0)Se=1;if(D.morphAttributes.normal!==void 0)Se=2;if(D.morphAttributes.color!==void 0)Se=3;let ee,re,Ce,Fe;if(j){let _e=Pi[j];ee=_e.vertexShader,re=_e.fragmentShader}else{ee=y.vertexShader,re=y.fragmentShader;let _e=o.getVertexShaderStage(y),st=o.getFragmentShaderStage(y);o.update(y,_e,st),Ce=_e.id,Fe=st.id}let Be=e.getRenderTarget(),be=e.state.buffers.depth.getReversed(),ft=I.isInstancedMesh===!0,et=I.isBatchedMesh===!0,Ve=!!y.map,ut=!!y.matcap,ne=!!O,ce=ne&&O.isPMREMTexture===!0,ue=!!y.aoMap,Te=!!y.lightMap,Ie=!!y.bumpMap&&y.wireframe===!1,He=!!y.normalMap,ze=!!y.displacementMap,at=!!y.emissiveMap,it=!!y.metalnessMap,mt=!!y.roughnessMap,k=y.anisotropy>0,Gt=y.clearcoat>0,je=y.diffuseRoughness>0,Ot=y.dispersion>0,pe=y.retroreflectivity>0,yt=y.iridescence>0,$e=y.sheen>0,Ze=y.transmission>0,Wt=k&&!!y.anisotropyMap,C=Gt&&!!y.clearcoatMap,S=Gt&&!!y.clearcoatNormalMap,H=Gt&&!!y.clearcoatRoughnessMap,se=je&&!!y.diffuseRoughnessMap,te=yt&&!!y.iridescenceMap,he=yt&&!!y.iridescenceThicknessMap,me=$e&&!!y.sheenColorMap,K=$e&&!!y.sheenRoughnessMap,Q=!!y.specularMap,fe=!!y.specularColorMap,Ge=!!y.specularIntensityMap,N=Ze&&!!y.transmissionMap,J=Ze&&!!y.thicknessMap,ie=!!y.gradientMap,le=!!y.alphaMap,ve=y.alphaTest>0,we=!!y.alphaHash,Pe=!!y.extensions,de=Ti;if(y.toneMapped){if(Be===null||Be.isXRRenderTarget===!0)de=e.toneMapping}let Qe=ce?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ke={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:re,defines:y.defines,customVertexShaderID:Ce,customFragmentShaderID:Fe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:et,batchingColor:et&&I._colorsTexture!==null,instancing:ft,instancingColor:ft&&I.instanceColor!==null,instancingMorph:ft&&I.morphTexture!==null,outputColorSpace:Be===null?e.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:ut,envMap:ne,envMapMode:ne&&O.mapping,envMapPMREM:ce,envMapMaxLod:ce?Qe.length-1:null,envMapSize:ce?Qe[0].width:null,aoMap:ue,lightMap:Te,bumpMap:Ie,normalMap:He,displacementMap:ze,emissiveMap:at,normalMapObjectSpace:He&&y.normalMapType===om,normalMapTangentSpace:He&&y.normalMapType===mu,packedNormalMap:He&&y.normalMapType===mu&&PM(y.normalMap.format),metalnessMap:it,roughnessMap:mt,anisotropy:k,anisotropyMap:Wt,clearcoat:Gt,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:je,diffuseRoughnessMap:se,dispersion:Ot,retroreflection:pe,iridescence:yt,iridescenceMap:te,iridescenceThicknessMap:he,sheen:$e,sheenColorMap:me,sheenRoughnessMap:K,specularMap:Q,specularColorMap:fe,specularIntensityMap:Ge,transmission:Ze,transmissionMap:N,thicknessMap:J,gradientMap:ie,opaque:y.transparent===!1&&y.blending===Ws&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:we,combine:y.combine,mapUv:Ve&&f(y.map.channel),aoMapUv:ue&&f(y.aoMap.channel),lightMapUv:Te&&f(y.lightMap.channel),bumpMapUv:Ie&&f(y.bumpMap.channel),normalMapUv:He&&f(y.normalMap.channel),displacementMapUv:ze&&f(y.displacementMap.channel),emissiveMapUv:at&&f(y.emissiveMap.channel),metalnessMapUv:it&&f(y.metalnessMap.channel),roughnessMapUv:mt&&f(y.roughnessMap.channel),anisotropyMapUv:Wt&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(y.sheenRoughnessMap.channel),specularMapUv:Q&&f(y.specularMap.channel),specularColorMapUv:fe&&f(y.specularColorMap.channel),specularIntensityMapUv:Ge&&f(y.specularIntensityMap.channel),transmissionMapUv:N&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:le&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(He||k),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ve||le),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&He===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter((_e)=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&ht.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&ht.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===tn,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function x(y){let M=[];if(y.shaderID)M.push(y.shaderID);else M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID);if(y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);if(y.isRawShaderMaterial===!1)m(M,y),p(M,y);return M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(y.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);y.push(a.mask)}function b(y){let M=d[y.type],R;if(M){let P=Pi[M];R=Sm.clone(P.uniforms)}else R=y.uniforms;return R}function v(y,M){let R=h.get(M);if(R!==void 0)++R.usedTimes;else R=new CM(e,M,y,s),c.push(R),h.set(M,R);return R}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:v,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:A}}function NM(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function DM(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function $m(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function qm(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,g,x,m,p){let b=e[t];if(b===void 0)b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},e[t]=b;else b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=m,b.group=p;return t++,b}function l(d,f,g,x,m,p,b){if(b.reversedDepth===!0)m=-m;let v=o(d,f,g,x,m,p);if(g.transmission>0)i.push(v);else if(g.transparent===!0)s.push(v);else n.push(v)}function c(d,f,g,x,m,p){let b=o(d,f,g,x,m,p);if(g.transmission>0)i.unshift(b);else if(g.transparent===!0)s.unshift(b);else n.unshift(b)}function h(d,f){if(n.length>1)n.sort(d||DM);if(i.length>1)i.sort(f||$m);if(s.length>1)s.sort(f||$m)}function u(){for(let d=t,f=e.length;d<f;d++){let g=e[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function UM(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new qm,e.set(i,[a]);else if(s>=r.length)a=new qm,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function FM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new De};break;case"SpotLight":n={position:new U,direction:new U,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new De,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new De,groundColor:new De};break;case"RectAreaLight":n={color:new De,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function kM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var OM=0;function BM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function zM(e){let t=new FM,n=kM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new lt,a=new lt;function o(c){let h=0,u=0,d=0,f=0,g=0,x=0,m=0,p=0,b=0,v=0,_=0,E=0,A=0,y=0,M=0,R=0;c.sort(BM);for(let I=0,z=c.length;I<z;I++){let L=c[I],{color:D,intensity:X,distance:Y}=L,O=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===Wi)O=L.shadow.map.texture;else O=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)h+=D.r*X,u+=D.g*X,d+=D.b*X;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=n.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=O;let Re=W.getViewportCount();for(let Se=0;Se<Re;Se++)i.sunShadowMatrix[x+Se]=W.getMatrix(Se),i.sunShadowCascade[x+Se]=W._cascadeData[Se];x+=Re,g++}i.sun[f]=j,f++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=n.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=j,m++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(D).multiplyScalar(X),j.distance=Y,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[b]=j;let W=L.shadow;if(L.map){if(i.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow)R++}if(i.spotLightMatrix[b]=W.matrix,L.castShadow){let Z=n.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,i.spotShadow[b]=Z,i.spotShadowMap[b]=O,y++}b++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(D).multiplyScalar(X),j.halfWidth.set(L.width*0.5,0,0),j.halfHeight.set(0,L.height*0.5,0),i.rectArea[v]=j,v++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let W=L.shadow,Z=n.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=L.shadow.matrix,A++}i.point[p]=j,p++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(X),j.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[_]=j,_++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2;else i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;if(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==b||P.rectAreaLength!==v||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==A||P.numSpotShadows!==y||P.numSpotMaps!==M)i.sun.length=f,i.directional.length=m,i.spot.length=b,i.rectArea.length=v,i.point.length=p,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=b,P.rectAreaLength=v,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=A,P.numSpotShadows=y,P.numSpotMaps=M,i.version=OM++}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let _=c[b];if(_.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(_.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(_.width*0.5,0,0),E.halfHeight.set(0,_.height*0.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Ym(e){let t=new zM(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function HM(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Ym(e),t.set(s,[o]);else if(r>=a.length)o=new Ym(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var GM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WM=`uniform sampler2D shadow_pass;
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
}`,VM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],XM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zm=new lt,io=new U,nd=new U;function $M(e,t,n){let i=new Bs,s=new ae,r=new ae,a=new _t,o=new js,l=new Bu,c={},h=n.maxTextureSize,u={[Hr]:_n,[_n]:Hr,[tn]:tn},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:GM,fragmentShader:WM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Nt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new sn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let p=this.type;this.render=function(A,y,M){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(A.length===0)return;if(this.type===Ep)qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs;let R=e.getRenderTarget(),P=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),z=e.state;if(z.setBlending(Gs),z.buffers.depth.getReversed()===!0)z.buffers.color.setClear(0,0,0,0);else z.buffers.color.setClear(1,1,1,1);z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=p!==this.type;if(L)y.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((X)=>X.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,X=A.length;D<X;D++){let Y=A[D],O=Y.shadow;if(O===void 0){qe("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y}let W=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||L===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===zr){if(Y.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Yn(s.x,s.y,{format:Wi,type:qn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new xs(s.x,s.y,Ai),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=qs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bn,O.map.depthTexture.magFilter=Bn}else{if(Y.isPointLight)O.map=new ql(s.x),O.map.depthTexture=new Ll(s.x,gs);else O.map=new Yn(s.x,s.y),O.map.depthTexture=new xs(s.x,s.y,gs);if(O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=qs,this.type===Hs)O.map.depthTexture.compareFunction=W?bu:xu,O.map.depthTexture.minFilter=nn,O.map.depthTexture.magFilter=nn;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Bn,O.map.depthTexture.magFilter=Bn}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(Y.isPointLight!==!0)O.updateMatrices(Y,M);let Re=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let Se=0;Se<Z;Se++){let ee=O.getCamera(Se);if(Y.isPointLight){let{camera:re,matrix:Ce}=O,Fe=Y.distance||re.far;if(Fe!==re.far)re.far=Fe,re.updateProjectionMatrix();io.setFromMatrixPosition(Y.matrixWorld),re.position.copy(io),nd.copy(re.position),nd.add(VM[Se]),re.up.copy(XM[Se]),re.lookAt(nd),re.updateMatrixWorld(),Ce.makeTranslation(-io.x,-io.y,-io.z),Zm.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Zm,re.coordinateSystem,re.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,Se),e.clear();else{if(Se===0)e.setRenderTarget(O.map),e.clear();let re=O.getViewport(Se);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),z.viewport(a)}i=O.getFrustum(Se),_(y,M,ee,Y,Re,this.type)}if(O.isPointLightShadow!==!0&&this.type===zr)b(O,M);O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(R,P,I)};function b(A,y){let M=t.update(x);if(d.defines.VSM_SAMPLES!==A.blurSamples)d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Yn(s.x,s.y,{format:Wi,type:qn});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(y,null,M,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(y,null,M,f,x,null)}function v(A,y,M,R){let P=null,I=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)P=I;else if(P=M.isPointLight===!0?l:o,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=P.uuid,L=y.uuid,D=c[z];if(D===void 0)D={},c[z]=D;let X=D[L];if(X===void 0)X=P.clone(),D[L]=X,y.addEventListener("dispose",E);P=X}if(P.visible=y.visible,P.wireframe=y.wireframe,R===zr)P.side=y.shadowSide!==null?y.shadowSide:y.side;else P.side=y.shadowSide!==null?y.shadowSide:u[y.side];if(P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?0.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=e.properties.get(P);z.light=M}return P}function _(A,y,M,R,P,I){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&I===zr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let D=t.update(A),X=A.material;if(Array.isArray(X)){let Y=D.groups;for(let O=0,j=Y.length;O<j;O++){let W=Y[O],Z=X[W.materialIndex];if(Z&&Z.visible){let Re=v(A,Z,R,I);A.onBeforeShadow(e,A,y,M,D,Re,W),e.renderBufferDirect(M,null,D,Re,A,W),A.onAfterShadow(e,A,y,M,D,Re,W)}}}else if(X.visible){let Y=v(A,X,R,I);A.onBeforeShadow(e,A,y,M,D,Y,null),e.renderBufferDirect(M,null,D,Y,A,null),A.onAfterShadow(e,A,y,M,D,Y,null)}}}let L=A.children;for(let D=0,X=L.length;D<X;D++)_(L[D],y,M,R,P,I)}function E(A){A.target.removeEventListener("dispose",E);for(let M in c){let R=c[M],P=A.target.uuid;if(P in R)R[P].dispose(),delete R[P]}}}function qM(e,t){function n(){let N=!1,J=new _t,ie=null,le=new _t(0,0,0,0);return{setMask:function(ve){if(ie!==ve&&!N)e.colorMask(ve,ve,ve,ve),ie=ve},setLocked:function(ve){N=ve},setClear:function(ve,we,Pe,de,Qe){if(Qe===!0)ve*=de,we*=de,Pe*=de;if(J.set(ve,we,Pe,de),le.equals(J)===!1)e.clearColor(ve,we,Pe,de),le.copy(J)},reset:function(){N=!1,ie=null,le.set(-1,0,0,0)}}}function i(){let N=!1,J=!1,ie=null,le=null,ve=null;return{setReversed:function(we){if(J!==we){let Pe=t.get("EXT_clip_control");if(we)Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT);else Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);J=we;let de=ve;ve=null,this.setClear(de)}},getReversed:function(){return J},setTest:function(we){if(we)be(e.DEPTH_TEST);else ft(e.DEPTH_TEST)},setMask:function(we){if(ie!==we&&!N)e.depthMask(we),ie=we},setFunc:function(we){if(J)we=gm[we];if(le!==we){switch(we){case Wp:e.depthFunc(e.NEVER);break;case Vp:e.depthFunc(e.ALWAYS);break;case Xp:e.depthFunc(e.LESS);break;case Eh:e.depthFunc(e.LEQUAL);break;case $p:e.depthFunc(e.EQUAL);break;case qp:e.depthFunc(e.GEQUAL);break;case Yp:e.depthFunc(e.GREATER);break;case Zp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=we}},setLocked:function(we){N=we},setClear:function(we){if(ve!==we){if(ve=we,J)we=1-we;e.clearDepth(we)}},reset:function(){N=!1,ie=null,le=null,ve=null,J=!1}}}function s(){let N=!1,J=null,ie=null,le=null,ve=null,we=null,Pe=null,de=null,Qe=null;return{setTest:function(ke){if(!N)if(ke)be(e.STENCIL_TEST);else ft(e.STENCIL_TEST)},setMask:function(ke){if(J!==ke&&!N)e.stencilMask(ke),J=ke},setFunc:function(ke,_e,st){if(ie!==ke||le!==_e||ve!==st)e.stencilFunc(ke,_e,st),ie=ke,le=_e,ve=st},setOp:function(ke,_e,st){if(we!==ke||Pe!==_e||de!==st)e.stencilOp(ke,_e,st),we=ke,Pe=_e,de=st},setLocked:function(ke){N=ke},setClear:function(ke){if(Qe!==ke)e.clearStencil(ke),Qe=ke},reset:function(){N=!1,J=null,ie=null,le=null,ve=null,we=null,Pe=null,de=null,Qe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,m=!1,p=null,b=null,v=null,_=null,E=null,A=null,y=null,M=new De(0,0,0),R=0,P=!1,I=null,z=null,L=null,D=null,X=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,W=e.getParameter(e.VERSION);if(W.indexOf("WebGL")!==-1)j=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=j>=1;else if(W.indexOf("OpenGL ES")!==-1)j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=j>=2;let Z=null,Re={},Se=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),re=new _t().fromArray(Se),Ce=new _t().fromArray(ee);function Fe(N,J,ie,le){let ve=new Uint8Array(4),we=e.createTexture();e.bindTexture(N,we),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Pe=0;Pe<ie;Pe++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(J,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(J+Pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return we}let Be={};Be[e.TEXTURE_2D]=Fe(e.TEXTURE_2D,e.TEXTURE_2D,1),Be[e.TEXTURE_CUBE_MAP]=Fe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[e.TEXTURE_2D_ARRAY]=Fe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Be[e.TEXTURE_3D]=Fe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(e.DEPTH_TEST),a.setFunc(Eh),He(!1),ze(Mh),be(e.CULL_FACE),Te(Gs);function be(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function ft(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function et(N,J){if(N===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===J&&d[e.READ_FRAMEBUFFER]===J)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,J),d[e.DRAW_FRAMEBUFFER]=J,d[e.READ_FRAMEBUFFER]=J,!0}if(d[N]===J)return!1;return e.bindFramebuffer(N,J),d[N]=J,!0}function Ve(N){if(N===e.FRAMEBUFFER)N=e.DRAW_FRAMEBUFFER;return d[N]||null}function ut(N,J){let ie=g,le=!1;if(N){if(ie=f.get(J),ie===void 0)ie=[],f.set(J,ie);let ve=N.textures;if(ie.length!==ve.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let we=0,Pe=ve.length;we<Pe;we++)ie[we]=e.COLOR_ATTACHMENT0+we;ie.length=ve.length,le=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,le=!0;if(le)e.drawBuffers(ie)}function ne(N){if(x!==N)return e.useProgram(N),x=N,!0;return!1}let ce={[Wr]:e.FUNC_ADD,[Tp]:e.FUNC_SUBTRACT,[Ap]:e.FUNC_REVERSE_SUBTRACT};ce[Rp]=e.MIN,ce[Cp]=e.MAX;let ue={[Ip]:e.ZERO,[Vr]:e.ONE,[Pp]:e.SRC_COLOR,[Np]:e.SRC_ALPHA,[Op]:e.SRC_ALPHA_SATURATE,[Fp]:e.DST_COLOR,[Dp]:e.DST_ALPHA,[Lp]:e.ONE_MINUS_SRC_COLOR,[Xr]:e.ONE_MINUS_SRC_ALPHA,[kp]:e.ONE_MINUS_DST_COLOR,[Up]:e.ONE_MINUS_DST_ALPHA,[Bp]:e.CONSTANT_COLOR,[zp]:e.ONE_MINUS_CONSTANT_COLOR,[Hp]:e.CONSTANT_ALPHA,[Gp]:e.ONE_MINUS_CONSTANT_ALPHA};function Te(N,J,ie,le,ve,we,Pe,de,Qe,ke){if(N===Gs){if(m===!0)ft(e.BLEND),m=!1;return}if(m===!1)be(e.BLEND),m=!0;if(N!==Gr){if(N!==p||ke!==P){if(b!==Wr||E!==Wr)e.blendEquation(e.FUNC_ADD),b=Wr,E=Wr;if(ke)switch(N){case Ws:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vs:e.blendFunc(e.ONE,e.ONE);break;case Sh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case wh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case Ws:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vs:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Sh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}v=null,_=null,A=null,y=null,M.set(0,0,0),R=0,p=N,P=ke}return}if(ve=ve||J,we=we||ie,Pe=Pe||le,J!==b||ve!==E)e.blendEquationSeparate(ce[J],ce[ve]),b=J,E=ve;if(ie!==v||le!==_||we!==A||Pe!==y)e.blendFuncSeparate(ue[ie],ue[le],ue[we],ue[Pe]),v=ie,_=le,A=we,y=Pe;if(de.equals(M)===!1||Qe!==R)e.blendColor(de.r,de.g,de.b,Qe),M.copy(de),R=Qe;p=N,P=!1}function Ie(N,J){N.side===tn?ft(e.CULL_FACE):be(e.CULL_FACE);let ie=N.side===_n;if(J)ie=!ie;He(ie),N.blending===Ws&&N.transparent===!1?Te(Gs):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let le=N.stencilWrite;if(o.setTest(le),le)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);it(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?be(e.SAMPLE_ALPHA_TO_COVERAGE):ft(e.SAMPLE_ALPHA_TO_COVERAGE)}function He(N){if(I!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);I=N}}function ze(N){if(N!==Sp){if(be(e.CULL_FACE),N!==z)if(N===Mh)e.cullFace(e.BACK);else if(N===wp)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ft(e.CULL_FACE);z=N}function at(N){if(N!==L){if(O)e.lineWidth(N);L=N}}function it(N,J,ie){if(N){if(be(e.POLYGON_OFFSET_FILL),D!==J||X!==ie){if(D=J,X=ie,a.getReversed())J=-J,ie=-ie;e.polygonOffset(J,ie)}}else ft(e.POLYGON_OFFSET_FILL)}function mt(N){if(N)be(e.SCISSOR_TEST);else ft(e.SCISSOR_TEST)}function k(N){if(N===void 0)N=e.TEXTURE0+Y-1;if(Z!==N)e.activeTexture(N),Z=N}function Gt(N,J,ie){if(ie===void 0)if(Z===null)ie=e.TEXTURE0+Y-1;else ie=Z;let le=Re[ie];if(le===void 0)le={type:void 0,texture:void 0},Re[ie]=le;if(le.type!==N||le.texture!==J){if(Z!==ie)e.activeTexture(ie),Z=ie;e.bindTexture(N,J||Be[N]),le.type=N,le.texture=J}}function je(){let N=Re[Z];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function Ot(){try{e.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function pe(){try{e.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function yt(){try{e.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function $e(){try{e.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ze(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Wt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function C(){try{e.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function S(){try{e.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function H(){try{e.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function se(){try{e.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function te(N){if(u[N]!==void 0)return u[N];else return e.getParameter(N)}function he(N,J){if(u[N]!==J)e.pixelStorei(N,J),u[N]=J}function me(N){if(re.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),re.copy(N)}function K(N){if(Ce.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),Ce.copy(N)}function Q(N,J){let ie=c.get(J);if(ie===void 0)ie=new WeakMap,c.set(J,ie);let le=ie.get(N);if(le===void 0)le=e.getUniformBlockIndex(J,N.name),e.uniformBlockBinding(J,le,le),ie.set(N,le)}function fe(N,J,ie){let ve=c.get(J).get(N);if(l[ve]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,ve,ie),l[ve]=ie}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,Re={},d={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,b=null,v=null,_=null,E=null,A=null,y=null,M=new De(0,0,0),R=0,P=!1,I=null,z=null,L=null,D=null,X=null,re.set(0,0,e.canvas.width,e.canvas.height),Ce.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:ft,bindFramebuffer:et,getBoundFramebuffer:Ve,drawBuffers:ut,useProgram:ne,setBlending:Te,setMaterial:Ie,setFlipSided:He,setCullFace:ze,setLineWidth:at,setPolygonOffset:it,setScissorTest:mt,activeTexture:k,bindTexture:Gt,unbindTexture:je,compressedTexImage2D:Ot,compressedTexImage3D:pe,texImage2D:H,texImage3D:se,pixelStorei:he,getParameter:te,updateUBOMapping:Q,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:S,texSubImage2D:yt,texSubImage3D:$e,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Wt,scissor:me,viewport:K,reset:Ge}}function YM(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry((C)=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function p(C,S){return m?new OffscreenCanvas(C,S):Ia("canvas")}function b(C,S,H){let se=1,te=Wt(C);if(te.width>H||te.height>H)se=H/Math.max(te.width,te.height);if(se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(se*te.width),me=Math.floor(se*te.height);if(d===void 0)d=p(he,me);let K=S?p(he,me):d;return K.width=he,K.height=me,K.getContext("2d").drawImage(C,0,0,he,me),qe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+me+")."),K}else{if("data"in C)qe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+").");return C}return C}function v(C){if(C.type===Ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function _(C){e.generateMipmap(C)}function E(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(C,S,H,se,te,he=!1){if(C!==null){if(e[C]!==void 0)return e[C];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;if(se){if(me=t.get("EXT_texture_norm16"),!me)qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=S;if(S===e.RED){if(H===e.FLOAT)K=e.R32F;if(H===e.HALF_FLOAT)K=e.R16F;if(H===e.UNSIGNED_BYTE)K=e.R8;if(H===e.UNSIGNED_SHORT&&me)K=me.R16_EXT;if(H===e.SHORT&&me)K=me.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.R8UI;if(H===e.UNSIGNED_SHORT)K=e.R16UI;if(H===e.UNSIGNED_INT)K=e.R32UI;if(H===e.BYTE)K=e.R8I;if(H===e.SHORT)K=e.R16I;if(H===e.INT)K=e.R32I}if(S===e.RG){if(H===e.FLOAT)K=e.RG32F;if(H===e.HALF_FLOAT)K=e.RG16F;if(H===e.UNSIGNED_BYTE)K=e.RG8;if(H===e.UNSIGNED_SHORT&&me)K=me.RG16_EXT;if(H===e.SHORT&&me)K=me.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.RG8UI;if(H===e.UNSIGNED_SHORT)K=e.RG16UI;if(H===e.UNSIGNED_INT)K=e.RG32UI;if(H===e.BYTE)K=e.RG8I;if(H===e.SHORT)K=e.RG16I;if(H===e.INT)K=e.RG32I}if(S===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.RGB8UI;if(H===e.UNSIGNED_SHORT)K=e.RGB16UI;if(H===e.UNSIGNED_INT)K=e.RGB32UI;if(H===e.BYTE)K=e.RGB8I;if(H===e.SHORT)K=e.RGB16I;if(H===e.INT)K=e.RGB32I}if(S===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)K=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)K=e.RGBA16UI;if(H===e.UNSIGNED_INT)K=e.RGBA32UI;if(H===e.BYTE)K=e.RGBA8I;if(H===e.SHORT)K=e.RGBA16I;if(H===e.INT)K=e.RGBA32I}if(S===e.RGB){if(H===e.UNSIGNED_SHORT&&me)K=me.RGB16_EXT;if(H===e.SHORT&&me)K=me.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)K=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)K=e.R11F_G11F_B10F}if(S===e.RGBA){let Q=he?yu:ht.getTransfer(te);if(H===e.FLOAT)K=e.RGBA32F;if(H===e.HALF_FLOAT)K=e.RGBA16F;if(H===e.UNSIGNED_BYTE)K=Q===Mt?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&me)K=me.RGBA16_EXT;if(H===e.SHORT&&me)K=me.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)K=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)K=e.RGB5_A1}if(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)t.get("EXT_color_buffer_float");return K}function y(C,S){let H;if(C){if(S===null||S===gs||S===$s)H=e.DEPTH24_STENCIL8;else if(S===Ai)H=e.DEPTH32F_STENCIL8;else if(S===ka)H=e.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===gs||S===$s)H=e.DEPTH_COMPONENT24;else if(S===Ai)H=e.DEPTH_COMPONENT32F;else if(S===ka)H=e.DEPTH_COMPONENT16;return H}function M(C,S){if(v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bn&&C.minFilter!==nn)return Math.log2(Math.max(S.width,S.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return S.mipmaps.length;else return 1}function R(C){let S=new WeakRef(C);i.get(C).__ref=S,g.add(S),x.register(C,S,S)}function P(C){let S=i.get(C).__ref;if(S===void 0)return;g.delete(S),x.unregister(S)}function I(C){L(C.target)}function z(C){D(C.target)}function L(C){if(C.removeEventListener("dispose",I),P(C),Y(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)u.delete(C)}function D(C){C.removeEventListener("dispose",z),P(C),j(C)}function X(){for(let C of g){let S=C.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)D(S);else L(S)}g.clear(),u.clear()}function Y(C){let S=i.get(C);if(S.__webglInit===void 0)return;let H=C.source,se=f.get(H);if(se){let te=se[S.__cacheKey];if(te.usedTimes--,te.usedTimes===0)O(C);if(Object.keys(se).length===0)f.delete(H)}i.remove(C)}function O(C){let S=i.get(C);e.deleteTexture(S.__webglTexture);let H=C.source,se=f.get(H);delete se[S.__cacheKey],a.memory.textures--}function j(C){let S=i.get(C);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C)L(H);if(C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let he=0;he<S.__webglFramebuffer[te].length;he++)e.deleteFramebuffer(S.__webglFramebuffer[te][he]);else e.deleteFramebuffer(S.__webglFramebuffer[te]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)e.deleteFramebuffer(S.__webglFramebuffer[te]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let te=0;te<S.__webglColorRenderbuffer.length;te++)if(S.__webglColorRenderbuffer[te])e.deleteRenderbuffer(S.__webglColorRenderbuffer[te])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let se=C.textures;for(let te=0,he=se.length;te<he;te++){let me=i.get(se[te]);if(me.__webglTexture)e.deleteTexture(me.__webglTexture),a.memory.textures--;i.remove(se[te])}i.remove(C)}let W=0;function Z(){W=0}function Re(){return W}function Se(C){W=C}function ee(){let C=W;if(C>=s.maxTextures)qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return W+=1,C}function re(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Ce(C,S){let H=i.get(C);if(C.isVideoTexture)$e(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let se=C.image;if(se===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(H,C,S);return}}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+S)}function Fe(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Te(H,C,S);return}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+S)}function Be(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Te(H,C,S);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+S)}function be(C,S){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Ie(H,C,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+S)}let ft={[yl]:e.REPEAT,[xl]:e.CLAMP_TO_EDGE,[Qp]:e.MIRRORED_REPEAT},et={[Bn]:e.NEAREST,[bl]:e.NEAREST_MIPMAP_NEAREST,[Lh]:e.NEAREST_MIPMAP_LINEAR,[nn]:e.LINEAR,[em]:e.LINEAR_MIPMAP_NEAREST,[ms]:e.LINEAR_MIPMAP_LINEAR},Ve={[lm]:e.NEVER,[vu]:e.ALWAYS,[cm]:e.LESS,[xu]:e.LEQUAL,[hm]:e.EQUAL,[bu]:e.GEQUAL,[um]:e.GREATER,[dm]:e.NOTEQUAL};function ut(C,S){let{magFilter:H,minFilter:se}=S;if(S.type===Ai&&S.format!==qs&&S.format!==Gi&&t.has("OES_texture_float_linear")===!1){if(H!==Bn||se!==Bn&&se!==bl)Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");H=Bn,se=se!==Bn&&se!==nn&&S.mipmaps.length>0?bl:Bn}if(e.texParameteri(C,e.TEXTURE_WRAP_S,ft[S.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ft[S.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,ft[S.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,et[H]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,et[se]),S.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Bn)return;if(S.minFilter!==Lh&&S.minFilter!==ms)return;if(S.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ne(C,S){let H=!1;if(C.__webglInit===void 0)C.__webglInit=!0,S.addEventListener("dispose",I),R(S);let se=S.source,te=f.get(se);if(te===void 0)te={},f.set(se,te);let he=re(S);if(he!==C.__cacheKey){if(te[he]===void 0)te[he]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;te[he].usedTimes++;let me=te[C.__cacheKey];if(me!==void 0){if(te[C.__cacheKey].usedTimes--,me.usedTimes===0)O(S)}C.__cacheKey=he,C.__webglTexture=te[he].texture}return H}function ce(C,S,H){return Math.floor(Math.floor(C/H)/S)}function ue(C,S,H,se){let he=C.updateRanges;if(he.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,H,se,S.data);else{he.sort((Ge,N)=>Ge.start-N.start);let me=0;for(let Ge=1;Ge<he.length;Ge++){let N=he[me],J=he[Ge],ie=N.start+N.count,le=ce(J.start,S.width,4),ve=ce(N.start,S.width,4);if(J.start<=ie+1&&le===ve&&ce(J.start+J.count-1,S.width,4)===le)N.count=Math.max(N.count,J.start+J.count-N.start);else++me,he[me]=J}he.length=me+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),fe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Ge=0,N=he.length;Ge<N;Ge++){let J=he[Ge],ie=Math.floor(J.start/4),le=Math.ceil(J.count/4),ve=ie%S.width,we=Math.floor(ie/S.width),Pe=le,de=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,we),n.texSubImage2D(e.TEXTURE_2D,0,ve,we,Pe,1,H,se,S.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Te(C,S,H){let se=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)se=e.TEXTURE_3D;let te=ne(C,S),he=S.source;n.bindTexture(se,C.__webglTexture,e.TEXTURE0+H);let me=i.get(he);if(he.version!==me.__version||te===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=ht.getPrimaries(ht.workingColorSpace),Qe=S.colorSpace===Ys?null:ht.getPrimaries(S.colorSpace),ke=S.colorSpace===Ys||de===Qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=b(S.image,!1,s.maxTextureSize);Q=Ze(S,Q);let fe=r.convert(S.format,S.colorSpace),Ge=r.convert(S.type),N=A(S.internalFormat,fe,Ge,S.normalized,S.colorSpace,S.isVideoTexture);ut(se,S);let J,ie=S.mipmaps,le=S.isVideoTexture!==!0,ve=me.__version===void 0||te===!0,we=he.dataReady,Pe=M(S,Q);if(S.isDepthTexture){if(N=y(S.format===Gi,S.type),ve)if(le)n.texStorage2D(e.TEXTURE_2D,1,N,Q.width,Q.height);else n.texImage2D(e.TEXTURE_2D,0,N,Q.width,Q.height,0,fe,Ge,null)}else if(S.isDataTexture)if(ie.length>0){if(le&&ve)n.texStorage2D(e.TEXTURE_2D,Pe,N,ie[0].width,ie[0].height);for(let de=0,Qe=ie.length;de<Qe;de++)if(J=ie[de],le){if(we)n.texSubImage2D(e.TEXTURE_2D,de,0,0,J.width,J.height,fe,Ge,J.data)}else n.texImage2D(e.TEXTURE_2D,de,N,J.width,J.height,0,fe,Ge,J.data);S.generateMipmaps=!1}else if(le){if(ve)n.texStorage2D(e.TEXTURE_2D,Pe,N,Q.width,Q.height);if(we)ue(S,Q,fe,Ge)}else n.texImage2D(e.TEXTURE_2D,0,N,Q.width,Q.height,0,fe,Ge,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(le&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,N,ie[0].width,ie[0].height,Q.depth);for(let de=0,Qe=ie.length;de<Qe;de++)if(J=ie[de],S.format!==zn)if(fe!==null)if(le){if(we)if(S.layerUpdates.size>0){let ke=ed(J.width,J.height,S.format,S.type);for(let _e of S.layerUpdates){let st=J.data.subarray(_e*ke/J.data.BYTES_PER_ELEMENT,(_e+1)*ke/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,_e,J.width,J.height,1,fe,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,Q.depth,fe,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,N,J.width,J.height,Q.depth,0,J.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(we)n.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,Q.depth,fe,Ge,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,de,N,J.width,J.height,Q.depth,0,fe,Ge,J.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(le&&ve)n.texStorage2D(e.TEXTURE_2D,Pe,N,ie[0].width,ie[0].height);for(let de=0,Qe=ie.length;de<Qe;de++)if(J=ie[de],S.format!==zn)if(fe!==null)if(le){if(we)n.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,J.width,J.height,fe,J.data)}else n.compressedTexImage2D(e.TEXTURE_2D,de,N,J.width,J.height,0,J.data);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(we)n.texSubImage2D(e.TEXTURE_2D,de,0,0,J.width,J.height,fe,Ge,J.data)}else n.texImage2D(e.TEXTURE_2D,de,N,J.width,J.height,0,fe,Ge,J.data)}else if(S.isDataArrayTexture)if(le){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,N,Q.width,Q.height,Q.depth);if(we)if(S.layerUpdates.size>0){let de=ed(Q.width,Q.height,S.format,S.type);for(let Qe of S.layerUpdates){let ke=Q.data.subarray(Qe*de/Q.data.BYTES_PER_ELEMENT,(Qe+1)*de/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Qe,Q.width,Q.height,1,fe,Ge,ke)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ge,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,fe,Ge,Q.data);else if(S.isData3DTexture)if(le){if(ve)n.texStorage3D(e.TEXTURE_3D,Pe,N,Q.width,Q.height,Q.depth);if(we)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,Ge,Q.data)}else n.texImage3D(e.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,fe,Ge,Q.data);else if(S.isFramebufferTexture){if(ve)if(le)n.texStorage2D(e.TEXTURE_2D,Pe,N,Q.width,Q.height);else{let de=Q.width,Qe=Q.height;for(let ke=0;ke<Pe;ke++)n.texImage2D(e.TEXTURE_2D,ke,N,de,Qe,0,fe,Ge,null),de>>=1,Qe>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable")de.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==de){de.appendChild(Q),u.add(S),de.onpaint=(st)=>{let zt=st.changedElements;for(let Wn of u)if(zt.includes(Wn.image))Wn.needsUpdate=!0},de.requestPaint();return}let Qe;try{Qe=de.getElementImageDefaultSize(Q)}catch(st){if(st.name!=="InvalidStateError")throw st;de.requestPaint();return}let ke=Math.ceil(Qe.width),_e=Math.ceil(Qe.height);if(ke===0||_e===0)return;if(ve||C.__width!==ke||C.__height!==_e)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ke,_e,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=ke,C.__height=_e;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,Q,{width:ke,height:_e}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&ve){let de=Wt(ie[0]);n.texStorage2D(e.TEXTURE_2D,Pe,N,de.width,de.height)}for(let de=0,Qe=ie.length;de<Qe;de++)if(J=ie[de],le){if(we)n.texSubImage2D(e.TEXTURE_2D,de,0,0,fe,Ge,J)}else n.texImage2D(e.TEXTURE_2D,de,N,fe,Ge,J);S.generateMipmaps=!1}else if(le){if(ve){let de=Wt(Q);n.texStorage2D(e.TEXTURE_2D,Pe,N,de.width,de.height)}if(we)n.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,Ge,Q)}else n.texImage2D(e.TEXTURE_2D,0,N,fe,Ge,Q);if(v(S)&&S.mipmapsAutoUpdate===!0)_(se);if(me.__version=he.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function Ie(C,S,H){if(S.image.length!==6)return;let se=ne(C,S),te=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let he=i.get(te);if(te.version!==he.__version||se===!0){n.activeTexture(e.TEXTURE0+H);let me=ht.getPrimaries(ht.workingColorSpace),K=S.colorSpace===Ys?null:ht.getPrimaries(S.colorSpace),Q=S.colorSpace===Ys||me===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,Ge=S.image[0]&&S.image[0].isDataTexture,N=[];for(let _e=0;_e<6;_e++){if(!fe&&!Ge)N[_e]=b(S.image[_e],!0,s.maxCubemapSize);else N[_e]=Ge?S.image[_e].image:S.image[_e];N[_e]=Ze(S,N[_e])}let J=N[0],ie=r.convert(S.format,S.colorSpace),le=r.convert(S.type),ve=A(S.internalFormat,ie,le,S.normalized,S.colorSpace),we=S.isVideoTexture!==!0,Pe=he.__version===void 0||se===!0,de=te.dataReady,Qe=M(S,J);ut(e.TEXTURE_CUBE_MAP,S);let ke;if(S.isDepthTexture){if(ve=y(S.format===Gi,S.type),Pe)if(we)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let _e=0;_e<6;_e++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,J.width,J.height,0,ie,le,null)}else if(fe){if(we&&Pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,ve,J.width,J.height);for(let _e=0;_e<6;_e++){ke=N[_e].mipmaps;for(let st=0;st<ke.length;st++){let zt=ke[st];if(S.format!==zn)if(ie!==null)if(we){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,zt.width,zt.height,ie,zt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,ve,zt.width,zt.height,0,zt.data);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(we){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,0,0,zt.width,zt.height,ie,le,zt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st,ve,zt.width,zt.height,0,ie,le,zt.data)}}}else{if(ke=S.mipmaps,we&&Pe){if(ke.length>0)Qe++;let _e=Wt(N[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ge){if(we){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,N[_e].width,N[_e].height,ie,le,N[_e].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,N[_e].width,N[_e].height,0,ie,le,N[_e].data);for(let st=0;st<ke.length;st++){let Wn=ke[st].image[_e].image;if(we){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,Wn.width,Wn.height,ie,le,Wn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,ve,Wn.width,Wn.height,0,ie,le,Wn.data)}}else{if(we){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie,le,N[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,ie,le,N[_e]);for(let st=0;st<ke.length;st++){let zt=ke[st];if(we){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,0,0,ie,le,zt.image[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,st+1,ve,ie,le,zt.image[_e])}}}if(v(S)&&S.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(he.__version=te.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function He(C,S,H,se,te,he){let me=r.convert(H.format,H.colorSpace),K=r.convert(H.type),Q=A(H.internalFormat,me,K,H.normalized,H.colorSpace),fe=i.get(S),Ge=i.get(H);if(Ge.__renderTarget=S,!fe.__hasExternalTextures){let N=Math.max(1,S.width>>he),J=Math.max(1,S.height>>he);if(te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY)n.texImage3D(te,he,Q,N,J,S.depth,0,me,K,null);else n.texImage2D(te,he,Q,N,J,0,me,K,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),yt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,te,Ge.__webglTexture,0,pe(S));else if(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,te,Ge.__webglTexture,he);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ze(C,S,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),S.depthBuffer){let se=S.depthTexture,te=se&&se.isDepthTexture?se.type:null,he=y(S.stencilBuffer,te),me=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(yt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(S),he,S.width,S.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(S),he,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,he,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,me,e.RENDERBUFFER,C)}else{let se=S.textures;for(let te=0;te<se.length;te++){let he=se[te],me=r.convert(he.format,he.colorSpace),K=r.convert(he.type),Q=A(he.internalFormat,me,K,he.normalized,he.colorSpace);if(yt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(S),Q,S.width,S.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(S),Q,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,Q,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function at(C,S,H){let se=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(S.depthTexture);te.__renderTarget=S;let he=se?S.depthTexture.image[0]:S.depthTexture.image;if(!te.__webglTexture||he.width!==S.width||he.height!==S.height)he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0;if(se)be(S.depthTexture,0);else Ce(S.depthTexture,0);let me=te.__webglTexture,K=pe(S),Q=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,fe=S.depthTexture.format===Gi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===qs)if(yt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,Q,me,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,Q,me,0);else if(S.depthTexture.format===Gi)if(yt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,Q,me,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,Q,me,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(C){let S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(se){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=se}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)at(S.__webglFramebuffer[se],C,se);else if(C.texture.mipmaps.length>0)at(S.__webglFramebuffer[0],C,0);else at(S.__webglFramebuffer,C,0);else if(H){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=e.createRenderbuffer(),ze(S.__webglDepthbuffer[se],C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),ze(S.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,he)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function mt(C,S,H){let se=i.get(C);if(S!==void 0)He(se.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)it(C)}function k(C){let S=C.texture,H=i.get(C),se=i.get(S);C.addEventListener("dispose",z),R(C);let te=C.textures,he=C.isWebGLCubeRenderTarget===!0,me=te.length>1;if(!me){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=S.version,a.memory.textures++}if(he){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Q=0;Q<S.mipmaps.length;Q++)H.__webglFramebuffer[K][Q]=e.createFramebuffer()}else H.__webglFramebuffer[K]=e.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[K]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(me)for(let K=0,Q=te.length;K<Q;K++){let fe=i.get(te[K]);if(fe.__webglTexture===void 0)fe.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&yt(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let Q=te[K];H.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let fe=r.convert(Q.format,Q.colorSpace),Ge=r.convert(Q.type),N=A(Q.internalFormat,fe,Ge,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=pe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,N,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,H.__webglColorRenderbuffer[K])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),ze(H.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),ut(e.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)He(H.__webglFramebuffer[K][Q],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else He(H.__webglFramebuffer[K],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(v(S))_(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(me){for(let K=0,Q=te.length;K<Q;K++){let fe=te[K],Ge=i.get(fe),N=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)N=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(N,Ge.__webglTexture),ut(N,fe),He(H.__webglFramebuffer,C,fe,e.COLOR_ATTACHMENT0+K,N,0),v(fe))_(N)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)K=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(K,se.__webglTexture),ut(K,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)He(H.__webglFramebuffer[Q],C,S,e.COLOR_ATTACHMENT0,K,Q);else He(H.__webglFramebuffer,C,S,e.COLOR_ATTACHMENT0,K,0);if(v(S))_(K);else if(S.mipmaps.length>0)e.texParameteri(K,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)it(C)}function Gt(C){let S=C.textures;for(let H=0,se=S.length;H<se;H++){let te=S[H];if(v(te)&&te.mipmapsAutoUpdate===!0){let he=E(C),me=i.get(te).__webglTexture;n.bindTexture(he,me),_(he),n.unbindTexture()}}}let je=[];function Ot(C){if(C.samples>0){if(yt(C)===!1){let{textures:S,width:H,height:se}=C,te=e.COLOR_BUFFER_BIT,he=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=i.get(C),K=S.length>1;if(K)for(let fe=0;fe<S.length;fe++)n.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(C.resolveDepthBuffer){if(C.depthBuffer)te|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)te|=e.STENCIL_BUFFER_BIT}if(K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ge=i.get(S[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ge,0)}if(e.blitFramebuffer(0,0,H,se,0,0,H,se,te,e.NEAREST),l===!0){if(je.length=0,je.push(e.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)je.push(he);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,je)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<S.length;fe++){n.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ge=i.get(S[fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,Ge,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function pe(C){return Math.min(s.maxSamples,C.samples)}function yt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $e(C){let S=a.render.frame;if(h.get(C)!==S)h.set(C,S),C.update()}function Ze(C,S){let{colorSpace:H,format:se,type:te}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return S;if(H!==gu&&H!==Ys)if(ht.getTransfer(H)===Mt){if(se!==zn||te!==ai)qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xe("WebGLTextures: Unsupported texture color space:",H);return S}function Wt(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=ee,this.resetTextureUnits=Z,this.getTextureUnits=Re,this.setTextureUnits=Se,this.setTexture2D=Ce,this.setTexture2DArray=Fe,this.setTexture3D=Be,this.setTextureCube=be,this.rebindTextures=mt,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=He,this.useMultisampledRTT=yt,this.dispose=X}function ZM(e,t){function n(i,s=Ys){let r,a=ht.getTransfer(s);if(i===ai)return e.UNSIGNED_BYTE;if(i===Dh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===im)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===sm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===tm)return e.BYTE;if(i===nm)return e.SHORT;if(i===ka)return e.UNSIGNED_SHORT;if(i===Nh)return e.INT;if(i===gs)return e.UNSIGNED_INT;if(i===Ai)return e.FLOAT;if(i===qn)return e.HALF_FLOAT;if(i===rm)return e.ALPHA;if(i===am)return e.RGB;if(i===zn)return e.RGBA;if(i===qs)return e.DEPTH_COMPONENT;if(i===Gi)return e.DEPTH_STENCIL;if(i===vl)return e.RED;if(i===Fh)return e.RED_INTEGER;if(i===Wi)return e.RG;if(i===kh)return e.RG_INTEGER;if(i===Oh)return e.RGBA_INTEGER;if(i===_l||i===Ml||i===Sl||i===wl)if(a===Mt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_l)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bh||i===zh||i===Hh||i===Gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wh||i===Vh||i===Xh||i===$h||i===qh||i===El||i===Yh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wh||i===Vh)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$h)return r.COMPRESSED_R11_EAC;if(i===qh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===El)return r.COMPRESSED_RG11_EAC;if(i===Yh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zh||i===Kh||i===Jh||i===jh||i===Qh||i===eu||i===tu||i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qh)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===iu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===su)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ru)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ou)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cu||i===hu||i===uu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cu)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===du||i===fu||i===Tl||i===pu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===du)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===$s)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var KM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JM=`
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

}`;class d0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nl(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:KM,fragmentShader:JM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sn(new qi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f0 extends Vi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,f=null,g=typeof XRWebGLBinding<"u",x=new d0,m={},p=t.getContextAttributes(),b=null,v=null,_=[],E=[],A=new ae,y=null,M=null,R=new Tn;R.viewport=new _t;let P=new Tn;P.viewport=new _t;let I=[R,P],z=new Ju,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let re=_[ee];if(re===void 0)re=new za,_[ee]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(ee){let re=_[ee];if(re===void 0)re=new za,_[ee]=re;return re.getGripSpace()},this.getHand=function(ee){let re=_[ee];if(re===void 0)re=new za,_[ee]=re;return re.getHandSpace()};function X(ee){let re=E.indexOf(ee.inputSource);if(re===-1)return;let Ce=_[re];if(Ce!==void 0)Ce.update(ee.inputSource,ee.frame,l||r),Ce.dispatchEvent({type:ee.type,data:ee.inputSource})}function Y(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",O);for(let ee=0;ee<_.length;ee++){let re=E[ee];if(re===null)continue;E[ee]=null,_[ee].disconnect(re)}L=null,D=null,x.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(b),d=null,u=null,h=null,i=null,v=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(A.width,A.height,!1),M!==null){let ee=M.camera;ee.fov=M.fov,ee.zoom=M.zoom,ee.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){if(s=ee,n.isPresenting===!0)qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){if(a=ee,n.isPresenting===!0)qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",O),p.xrCompatible!==!0)await t.makeXRCompatible();if(y=e.getPixelRatio(),e.getSize(A),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,Ce),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Yn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce=null,Fe=null,Be=null;if(p.depth)Be=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=p.stencil?Gi:qs,Fe=p.stencil?$s:gs;let be={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(be),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Yn(u.textureWidth,u.textureHeight,{format:zn,type:ai,depthTexture:new xs(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(ee){for(let re=0;re<ee.removed.length;re++){let Ce=ee.removed[re],Fe=E.indexOf(Ce);if(Fe>=0)E[Fe]=null,_[Fe].disconnect(Ce)}for(let re=0;re<ee.added.length;re++){let Ce=ee.added[re],Fe=E.indexOf(Ce);if(Fe===-1){for(let be=0;be<_.length;be++)if(be>=E.length){E.push(Ce),Fe=be;break}else if(E[be]===null){E[be]=Ce,Fe=be;break}if(Fe===-1)break}let Be=_[Fe];if(Be)Be.connect(Ce)}}function j(ee,re){if(re===null)ee.matrixWorld.copy(ee.matrix);else ee.matrixWorld.multiplyMatrices(re.matrixWorld,ee.matrix);ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let{near:re,far:Ce}=ee;if(x.texture!==null){if(x.depthNear>0)re=x.depthNear;if(x.depthFar>0)Ce=x.depthFar}if(z.near=P.near=R.near=re,z.far=P.far=R.far=Ce,L!==z.near||D!==z.far)i.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,D=z.far;z.layers.mask=ee.layers.mask|6,R.layers.mask=z.layers.mask&-5,P.layers.mask=z.layers.mask&-3;let Fe=ee.parent,Be=z.cameras;j(z,Fe);for(let be=0;be<Be.length;be++)j(Be[be],Fe);if(z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&ee.isPerspectiveCamera)M={camera:ee,fov:ee.fov,zoom:ee.zoom};W(ee,z,Fe)};function W(ee,re,Ce){if(Ce===null)ee.matrix.copy(re.matrixWorld);else ee.matrix.copy(Ce.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(re.matrixWorld);if(ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(re.projectionMatrix),ee.projectionMatrixInverse.copy(re.projectionMatrixInverse),ee.isPerspectiveCamera)ee.fov=ml*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(ee){if(o=ee,u!==null)u.fixedFoveation=ee;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ee},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(ee){return m[ee]};let Z=null;function Re(ee,re){if(c=re.getViewerPose(l||r),f=re,c!==null){let Ce=c.views;if(d!==null)e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v);let Fe=!1;if(Ce.length!==z.cameras.length)z.cameras.length=0,Fe=!0;for(let et=0;et<Ce.length;et++){let Ve=Ce[et],ut=null;if(d!==null)ut=d.getViewport(Ve);else{let ce=h.getViewSubImage(u,Ve);if(ut=ce.viewport,et===0)e.setRenderTargetTextures(v,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(v)}let ne=I[et];if(ne===void 0)ne=new Tn,ne.layers.enable(et),ne.viewport=new _t,I[et]=ne;if(ne.matrix.fromArray(Ve.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ve.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ut.x,ut.y,ut.width,ut.height),et===0)z.matrix.copy(ne.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(Fe===!0)z.cameras.push(ne)}let Be=i.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let et=h.getDepthInformation(Ce[0]);if(et&&et.isValid&&et.texture)x.init(et,i.renderState)}if(Be&&Be.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let et=0;et<Ce.length;et++){let Ve=Ce[et].camera;if(Ve){let ut=m[Ve];if(!ut)ut=new Nl,m[Ve]=ut;let ne=h.getCameraImage(Ve);ut.sourceTexture=ne}}}}for(let Ce=0;Ce<_.length;Ce++){let Fe=E[Ce],Be=_[Ce];if(Fe!==null&&Be!==void 0)Be.update(Fe,re,l||r)}if(Z)Z(ee,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});f=null}let Se=new Km;Se.setAnimationLoop(Re),this.setAnimationLoop=function(ee){Z=ee},this.dispose=function(){}}}var jM=new lt,p0=new Ke;p0.set(-1,0,0,0,1,0,0,0,1);function QM(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,ku(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,b,v,_){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),u(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),h(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),d(m,p),p.isMeshPhysicalMaterial)f(m,p,_)}else if(p.isMeshMatcapMaterial)r(m,p),g(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),x(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(a(m,p),p.isLineDashedMaterial)o(m,p)}else if(p.isPointsMaterial)l(m,p,b,v);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===_n)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===_n)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let b=t.get(p),{envMap:v,envMapRotation:_}=b;if(v){if(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(jM.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(p0);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function a(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*0.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,0.0001)}function u(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function d(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function f(m,p,b){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function g(m,p){if(p.matcap)m.matcap.value=p.matcap}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e1(e,t,n,i){let s={},r={};function a(b,v){let _=v.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,v){let _=s[b.id];if(_===void 0)g(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",m);let E=v.program;i.updateUBOMapping(b,E);let A=t.render.frame;if(r[b.id]!==A)c(b),r[b.id]=A}function l(b){let v=e.createBuffer(),{__size:_,usage:E}=b;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,_,E),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],{uniforms:_,__cache:E}=b;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let A=0,y=_.length;A<y;A++){let M=_[A];if(Array.isArray(M))for(let R=0,P=M.length;R<P;R++)h(M[R],A,R,E);else h(M,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(b,v,_,E){if(d(b,v,_,E)===!0){let{__offset:A,value:y}=b;if(Array.isArray(y)){let M=0;for(let R=0;R<y.length;R++){let P=y[R],I=x(P,!0);u(P,b.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,b.__data)}}function u(b,v,_){if(typeof b==="number"||typeof b==="boolean")v[_]=b;else if(b.isMatrix3)v[_]=b.elements[0],v[_+1]=b.elements[1],v[_+2]=b.elements[2],v[_+3]=0,v[_+4]=b.elements[3],v[_+5]=b.elements[4],v[_+6]=b.elements[5],v[_+7]=0,v[_+8]=b.elements[6],v[_+9]=b.elements[7],v[_+10]=b.elements[8],v[_+11]=0;else if(ArrayBuffer.isView(b))v.set(b.subarray(0,v.length-_),_);else b.toArray(v,_)}function d(b,v,_,E){let A=b.value,y=v+"_"+_;if(Array.isArray(A)){if(E[y]===void 0)E[y]=[];let M=E[y],R=!1;for(let P=0;P<A.length;P++)if(f(A[P],M,P)===!0)R=!0;return R}return f(A,E,y)}function f(b,v,_){if(v[_]===void 0){if(typeof b==="number"||typeof b==="boolean")v[_]=b;else if(ArrayBuffer.isView(b))v[_]=b.slice();else v[_]=b.clone();return!0}else{let E=v[_];if(typeof b==="number"||typeof b==="boolean"){if(E!==b)return v[_]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(b){let v=b.uniforms,_=0,E=16;for(let y=0,M=v.length;y<M;y++){let R=Array.isArray(v[y])?v[y]:[v[y]];for(let P=0,I=R.length;P<I;P++){let z=R[P],L=Array.isArray(z.value)?z.value:[z.value],D=Array.isArray(v[y])||Array.isArray(z.value),X=_;for(let O=0,j=L.length;O<j;O++){let W=L[O],Z=x(W,D),Re=_%E,Se=Re%Z.boundary,ee=Re+Se;if(_+=Se,ee!==0&&E-ee<Z.storage)_+=E-ee;if(O===0)X=_;_+=Z.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((_-X)/Float32Array.BYTES_PER_ELEMENT),z.__offset=X}}let A=_%E;if(A>0)_+=E-A;return b.__size=_,b.__cache={},this}function x(b,v){let _={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")_.boundary=4,_.storage=4;else if(b.isVector2)_.boundary=8,_.storage=8;else if(b.isVector3||b.isColor)_.boundary=16,_.storage=12;else if(b.isVector4)_.boundary=16,_.storage=16;else if(b.isMatrix3)_.boundary=16,_.storage=48;else if(b.isMatrix4)_.boundary=16,_.storage=64;else if(b.isTexture)qe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))_.boundary=16,_.storage=b.byteLength;else qe("WebGLRenderer: Unsupported uniform value type.",b);if(v===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function m(b){let v=b.target;v.removeEventListener("dispose",m),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var t1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function n1(){if(Ii===null)Ii=new Ri(t1,16,16,Wi,qn),Ii.name="DFG_LUT",Ii.minFilter=nn,Ii.magFilter=nn,Ii.wrapS=xl,Ii.wrapT=xl,Ii.generateMipmaps=!1,Ii.needsUpdate=!0;return Ii}class rd{constructor(e={}){let{canvas:t=fm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ai}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=d,x=new Set([Oh,kh,Fh]),m=new Set([ai,gs,ka,$s,Dh,Uh]),p=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,E=null,A=[],y=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,I=null,z=null,L=null,D=null;this._outputColorSpace=$r;let X=0,Y=0,O=null,j=-1,W=null,Z=new _t,Re=new _t,Se=null,ee=new De(0),re=0,{width:Ce,height:Fe}=t,Be=1,be=null,ft=null,et=new _t(0,0,Ce,Fe),Ve=new _t(0,0,Ce,Fe),ut=!1,ne=new Bs,ce=new Il,ue=!1,Te=!1,Ie=new lt,He=new U,ze=new _t,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function mt(){return O===null?Be:1}let k=n;function Gt(w,F){return t.getContext(w,F)}let je,Ot,pe,yt,$e,Ze,Wt,C,S,H,se,te,he,me,K,Q,fe,Ge,N,J,ie,le,ve;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Mp}`);if(t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),k===null){if(k=Gt("webgl2",w),k===null)if(Gt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(w){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Xe("WebGLRenderer: "+w.message),w}function we(){if(je=new f_(k),je.init(),ie=new ZM(k,je),Ot=new n_(k,je,e,ie),pe=new qM(k,je),Ot.reversedDepthBuffer&&u)pe.buffers.depth.setReversed(!0);z=k.createFramebuffer(),L=k.createFramebuffer(),D=k.createFramebuffer(),yt=new g_(k),$e=new NM,Ze=new YM(k,je,pe,$e,Ot,ie,yt),Wt=new d_(R),C=new mx(k),le=new e_(k,C),S=new p_(k,C,yt,le),H=new x_(k,S,C,le,yt),Ge=new y_(k,Ot,Ze),K=new i_($e),se=new LM(R,Wt,je,Ot,le,K),te=new QM(R,$e),he=new UM,me=new HM(je),fe=new Qv(R,Wt,pe,H,f,o),Q=new $M(R,H,Ot),ve=new e1(k,yt,Ot,pe),N=new t_(k,je,yt),J=new m_(k,je,yt),yt.programs=se.programs,R.capabilities=Ot,R.extensions=je,R.properties=$e,R.renderLists=he,R.shadowMap=Q,R.state=pe,R.info=yt}if(g!==ai)M=new v_(g,t.width,t.height,a,i,s);let Pe=new f0(R,k);this.xr=Pe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=je.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=je.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(w){if(w===void 0||w===Be)return;Be=w,this.setSize(Ce,Fe,!1)},this.getSize=function(w){return w.set(Ce,Fe)},this.setSize=function(w,F,q=!0){if(Pe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Ce=w,Fe=F,t.width=Math.floor(w*Be),t.height=Math.floor(F*Be),q===!0)t.style.width=w+"px",t.style.height=F+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Ce*Be,Fe*Be).floor()},this.setDrawingBufferSize=function(w,F,q){if(Ce=w,Fe=F,Be=q,t.width=Math.floor(w*q),t.height=Math.floor(F*q),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,w,F)},this.setEffects=function(w){if(g===ai){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(et)},this.setViewport=function(w,F,q,G){if(w.isVector4)et.set(w.x,w.y,w.z,w.w);else et.set(w,F,q,G);pe.viewport(Z.copy(et).multiplyScalar(mt()).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,F,q,G){if(w.isVector4)Ve.set(w.x,w.y,w.z,w.w);else Ve.set(w,F,q,G);pe.scissor(Re.copy(Ve).multiplyScalar(mt()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(w){pe.setScissorTest(ut=w)},this.setOpaqueSort=function(w){be=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,q=!0){let G=0;if(w){let V=!1;if(O!==null){let ge=O.texture.format;V=x.has(ge)}if(V){let ge=O.texture.type,Le=m.has(ge),ye=fe.getClearColor(),Ee=fe.getClearAlpha(),{r:We,g:Ye,b:ct}=ye;if(Le)p[0]=We,p[1]=Ye,p[2]=ct,p[3]=Ee,k.clearBufferuiv(k.COLOR,0,p);else b[0]=We,b[1]=Ye,b[2]=ct,b[3]=Ee,k.clearBufferiv(k.COLOR,0,b)}else G|=k.COLOR_BUFFER_BIT}if(F)G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),M!==null)M.dispose();fe.dispose(),he.dispose(),me.dispose(),Ze.dispose(),$e.dispose(),Wt.dispose(),H.dispose(),S.dispose(),le.dispose(),ve.dispose(),se.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",rf),Pe.removeEventListener("sessionend",af),Es.stop()};function de(w){w.preventDefault(),wu("WebGLRenderer: Context Lost."),P=!0}function Qe(){wu("WebGLRenderer: Context Restored."),P=!1;let w=yt.autoReset,F=Q.enabled,q=Q.autoUpdate,G=Q.needsUpdate,V=Q.type;we(),yt.autoReset=w,Q.enabled=F,Q.autoUpdate=q,Q.needsUpdate=G,Q.type=V}function ke(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let F=w.target;F.removeEventListener("dispose",_e),st(F)}function st(w){zt(w),$e.remove(w)}function zt(w){let F=$e.get(w).programs;if(F!==void 0){if(F.forEach(function(q){se.releaseProgram(q)}),w.isShaderMaterial||w.isNodeMaterial)se.releaseShaderCache(w)}}this.renderBufferDirect=function(w,F,q,G,V,ge){if(F===null)F=at;let Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,ye=zg(w,F,q,G,V);pe.setMaterial(G,Le);let Ee=q.index,We=1;if(G.wireframe===!0){if(Ee=S.getWireframeAttribute(q),Ee===void 0)return;We=2}let Ye=q.drawRange,ct=q.attributes.position,Ue=Ye.start*We,ot=(Ye.start+Ye.count)*We;if(ge!==null)Ue=Math.max(Ue,ge.start*We),ot=Math.min(ot,(ge.start+ge.count)*We);if(Ee!==null)Ue=Math.max(Ue,0),ot=Math.min(ot,Ee.count);else if(ct!==void 0&&ct!==null)Ue=Math.max(Ue,0),ot=Math.min(ot,ct.count);let Ft=ot-Ue;if(Ft<0||Ft===1/0)return;le.setup(V,G,ye,q,Ee);let St,vt=N;if(Ee!==null)St=C.get(Ee),vt=J,vt.setIndex(St);if(V.isMesh)if(G.wireframe===!0)pe.setLineWidth(G.wireframeLinewidth*mt()),vt.setMode(k.LINES);else vt.setMode(k.TRIANGLES);else if(V.isLine){let fn=G.linewidth;if(fn===void 0)fn=1;if(pe.setLineWidth(fn*mt()),V.isLineSegments)vt.setMode(k.LINES);else if(V.isLineLoop)vt.setMode(k.LINE_LOOP);else vt.setMode(k.LINE_STRIP)}else if(V.isPoints)vt.setMode(k.POINTS);else if(V.isSprite)vt.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(!je.get("WEBGL_multi_draw")){let{_multiDrawStarts:fn,_multiDrawCounts:Ne,_multiDrawCount:wn}=V,gt=Ee?C.get(Ee).bytesPerElement:1,Ts=$e.get(G).currentProgram.getUniforms();for(let pn=0;pn<wn;pn++)Ts.setValue(k,"_gl_DrawID",pn),vt.render(fn[pn]/gt,Ne[pn])}else vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)vt.renderInstances(Ue,Ft,V.count);else if(q.isInstancedBufferGeometry){let fn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,fn);vt.renderInstances(Ue,Ft,Ne)}else vt.render(Ue,Ft)};function Wn(w,F,q,G){if(I!==null&&w.isNodeMaterial)I.setObject(G,w);if(ue===!0)K.setState(w,q,!1);if(w.transparent===!0&&w.side===tn&&w.forceSinglePass===!1)w.side=_n,w.needsUpdate=!0,ua(w,F,G),w.side=Hr,w.needsUpdate=!0,ua(w,F,G),w.side=tn;else ua(w,F,G)}this.compile=function(w,F,q=null){if(q===null)q=w;if(I!==null)I.renderStart(w,F,q);if(E=me.get(q),E.init(F),y.push(E),q.traverseVisible(function(V){if(V.isLight&&V.layers.test(F.layers)){if(E.pushLight(V),V.castShadow)E.pushShadow(V)}}),w!==q)w.traverseVisible(function(V){if(V.isLight&&V.layers.test(F.layers)){if(E.pushLight(V),V.castShadow)E.pushShadow(V)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(Te=this.localClippingEnabled,ue=K.init(this.clippingPlanes,Te),ue===!0)K.setGlobalState(this.clippingPlanes,F);if(I!==null)Q.render(E.state.shadowsArray,q,F);let G=new Set;if(w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ge=V.material;if(ge)if(Array.isArray(ge))for(let Le=0;Le<ge.length;Le++){let ye=ge[Le];Wn(ye,q,F,V),G.add(ye)}else Wn(ge,q,F,V),G.add(ge)}),E=y.pop(),I!==null)I.renderEnd();return G},this.compileAsync=function(w,F,q=null){let G=this.compile(w,F,q);return new Promise((V)=>{function ge(){if(G.forEach(function(Le){let Ee=$e.get(Le).currentProgram;if(Ee===void 0||Ee.isReady())G.delete(Le)}),G.size===0){V(w);return}setTimeout(ge,10)}if(je.get("KHR_parallel_shader_compile")!==null)ge();else setTimeout(ge,10)})};let Tc=null;function Og(w){if(Tc)Tc(w)}function rf(){Es.stop()}function af(){Es.start()}let Es=new Km;if(Es.setAnimationLoop(Og),typeof self<"u")Es.setContext(self);this.setAnimationLoop=function(w){Tc=w,Pe.setAnimationLoop(w),w===null?Es.stop():Es.start()},Pe.addEventListener("sessionstart",rf),Pe.addEventListener("sessionend",af),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I!==null)I.renderStart(w,F);let q=Pe.enabled===!0&&Pe.isPresenting===!0,G=M!==null&&(O===null||q)&&M.begin(R,O);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(Pe.enabled===!0&&Pe.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Pe.cameraAutoUpdate===!0)Pe.updateCamera(F);F=Pe.getCamera()}if(w.isScene===!0)w.onBeforeRender(R,w,F,O);if(E=me.get(w,y.length),E.init(F),E.state.textureUnits=Ze.getTextureUnits(),y.push(E),Ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)ce.setFromArrayCamera(F);else ne.setFromProjectionMatrix(Ie,Su,F.reversedDepth);if(Te=this.localClippingEnabled,ue=K.init(this.clippingPlanes,Te),_=he.get(w,A.length),_.init(),A.push(_),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();if(Le!==null)Ac(Le,F,-1/0,R.sortObjects)}if(Ac(w,F,0,R.sortObjects),_.finish(),I!==null)I.updateLights(E.state.lightsArray);if(R.sortObjects===!0)_.sort(be,ft);if(it=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,it)fe.addToRenderList(_,w);if(this.info.autoReset===!0)this.info.reset();if(ue===!0)K.beginShadows();let V=E.state.shadowsArray;if(Q.render(V,w,F),ue===!0)K.endShadows();if((G&&M.hasRenderPass())===!1){let Le=_.opaque,ye=_.transmissive;if(E.setupLights(),F.isArrayCamera){let Ee=F.cameras;if(ye.length>0)for(let We=0,Ye=Ee.length;We<Ye;We++){let ct=Ee[We];lf(Le,ye,w,ct)}if(it)fe.render(w);for(let We=0,Ye=Ee.length;We<Ye;We++){let ct=Ee[We];of(_,w,ct,ct.viewport)}}else{if(ye.length>0)lf(Le,ye,w,F);if(it)fe.render(w);of(_,w,F)}}if(O!==null&&Y===0)Ze.updateMultisampleRenderTarget(O),Ze.updateRenderTargetMipmap(O);if(G)M.end(R);if(w.isScene===!0)w.onAfterRender(R,w,F);if(le.resetDefaultState(),j=-1,W=null,y.pop(),y.length>0){if(E=y[y.length-1],Ze.setTextureUnits(E.state.textureUnits),ue===!0)K.setGlobalState(R.clippingPlanes,E.state.camera)}else E=null;if(A.pop(),A.length>0)_=A[A.length-1];else _=null;if(I!==null)I.renderEnd()};function Ac(w,F,q,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(F)}else if(w.isLight){if(E.pushLight(w),w.castShadow)E.pushShadow(w)}else if(w.isSprite){let Le=F.isArrayCamera?ce:ne;if(!w.frustumCulled||w.intersectsFrustum(Le)){if(G)ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let ye=H.update(w),Ee=w.material;if(Ee.visible)_.push(w,ye,Ee,q,ze.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Le=F.isArrayCamera?ce:ne;if(!w.frustumCulled||w.intersectsFrustum(Le)){let ye=H.update(w),Ee=w.material;if(G){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();ze.copy(w.boundingSphere.center)}else{if(ye.boundingSphere===null)ye.computeBoundingSphere();ze.copy(ye.boundingSphere.center)}ze.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)}if(Array.isArray(Ee)){let We=ye.groups;for(let Ye=0,ct=We.length;Ye<ct;Ye++){let Ue=We[Ye],ot=Ee[Ue.materialIndex];if(ot&&ot.visible)_.push(w,ye,ot,q,ze.z,Ue,F)}}else if(Ee.visible)_.push(w,ye,Ee,q,ze.z,null,F)}}}let ge=w.children;for(let Le=0,ye=ge.length;Le<ye;Le++)Ac(ge[Le],F,q,G)}function of(w,F,q,G){let{opaque:V,transmissive:ge,transparent:Le}=w;if(E.setupLightsView(q),ue===!0)K.setGlobalState(R.clippingPlanes,q);if(G)pe.viewport(Z.copy(G));if(V.length>0)Ao(V,F,q);if(ge.length>0)Ao(ge,F,q);if(Le.length>0)Ao(Le,F,q);pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function lf(w,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Ue=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Yn(1,1,{generateMipmaps:!0,type:Ue?qn:ai,minFilter:ms,samples:Math.max(4,Ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let ge=E.state.transmissionRenderTarget[G.id],Le=G.viewport||Z;ge.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),Ee=R.getActiveCubeFace(),We=R.getActiveMipmapLevel();if(R.setRenderTarget(ge),R.getClearColor(ee),re=R.getClearAlpha(),re<1)R.setClearColor(16777215,0.5);if(R.clear(),it)fe.render(q);let Ye=R.toneMapping;R.toneMapping=Ti;let ct=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(E.setupLightsView(G),ue===!0)K.setGlobalState(R.clippingPlanes,G);if(Ao(w,q,G),Ze.updateMultisampleRenderTarget(ge),Ze.updateRenderTargetMipmap(ge),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ot=0,Ft=F.length;ot<Ft;ot++){let St=F[ot],{object:vt,geometry:fn,material:Ne,group:wn}=St;if(Ne.side===tn&&vt.layers.test(G.layers)){let gt=Ne.side;Ne.side=_n,Ne.needsUpdate=!0,cf(vt,q,G,fn,Ne,wn),Ne.side=gt,Ne.needsUpdate=!0,Ue=!0}}if(Ue===!0)Ze.updateMultisampleRenderTarget(ge),Ze.updateRenderTargetMipmap(ge)}if(R.setRenderTarget(ye,Ee,We),R.setClearColor(ee,re),ct!==void 0)G.viewport=ct;R.toneMapping=Ye}function Ao(w,F,q){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ge=w.length;V<ge;V++){let Le=w[V],{object:ye,geometry:Ee,group:We}=Le,Ye=Le.material;if(Ye.allowOverride===!0&&G!==null)Ye=G;if(ye.layers.test(q.layers))cf(ye,F,q,Ee,Ye,We)}}function cf(w,F,q,G,V,ge){if(I!==null&&V.isNodeMaterial)I.setObject(w,V);if(w.onBeforeRender(R,F,q,G,V,ge),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,F,q,G,w,ge),V.transparent===!0&&V.side===tn&&V.forceSinglePass===!1)V.side=_n,V.needsUpdate=!0,R.renderBufferDirect(q,F,G,V,w,ge),V.side=Hr,V.needsUpdate=!0,R.renderBufferDirect(q,F,G,V,w,ge),V.side=tn;else R.renderBufferDirect(q,F,G,V,w,ge);w.onAfterRender(R,F,q,G,V,ge)}function hf(w){let F=0;for(let q of w)if(q.texture!==null)F++;return F}function ua(w,F,q){if(F.isScene!==!0)F=at;let G=$e.get(w),V=E.state.lights,ge=E.state.shadowsArray,Le=V.state.version,ye=se.getParameters(w,V.state,ge,F,q,E.state.lightProbeGridArray),Ee=se.getProgramCacheKey(ye),We=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Ye=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(G.envMap=Wt.get(w.envMap||G.environment,Ye),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,We===void 0)w.addEventListener("dispose",_e),We=new Map,G.programs=We,G.programVariants=new Map;let ct=We.get(Ee);if(ct!==void 0){if(G.currentProgram===ct&&G.lightsStateVersion===Le)return df(w,ye),ct}else{if(ye.uniforms=se.getUniforms(w),I!==null&&w.isNodeMaterial)I.build(w,q,ye);w.onBeforeCompile(ye,R),ct=se.acquireProgram(ye,Ee),We.set(Ee,ct),G.uniforms=ye.uniforms}let Ue=G.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ue.clippingPlanes=K.uniform;if(df(w,ye),G.needsLights=Gg(w),G.lightsStateVersion=Le,G.needsLights)Ue.ambientLightColor.value=V.state.ambient,Ue.sunLights.value=V.state.sun,Ue.sunLightShadows.value=V.state.sunShadow,Ue.directionalLights.value=V.state.directional,Ue.directionalLightShadows.value=V.state.directionalShadow,Ue.spotLights.value=V.state.spot,Ue.spotLightShadows.value=V.state.spotShadow,Ue.rectAreaLights.value=V.state.rectArea,Ue.ltc_1.value=V.state.rectAreaLTC1,Ue.ltc_2.value=V.state.rectAreaLTC2,Ue.pointLights.value=V.state.point,Ue.pointLightShadows.value=V.state.pointShadow,Ue.hemisphereLights.value=V.state.hemi,Ue.sunShadowMatrix.value=V.state.sunShadowMatrix,Ue.sunShadowCascade.value=V.state.sunShadowCascade,Ue.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ue.spotLightMatrix.value=V.state.spotLightMatrix,Ue.spotLightMap.value=V.state.spotLightMap,Ue.pointShadowMatrix.value=V.state.pointShadowMatrix;return G.numLightProbeGrids=hf(E.state.lightProbeGridArray),G.currentProgram=ct,G.uniformsList=null,ct}function Bg(w,F,q,G,V){let ge=$e.get(w),Le=ge.currentProgram.id+","+G+","+V,ye=ge.programVariants.get(Le);if(ye===void 0)ye=ua(w,F,q),ge.programVariants.set(Le,ye);else ge.currentProgram=ye,ge.uniformsList=null,ge.outputColorSpace=G,ge.toneMapping=V;return ye}function uf(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=ro.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function df(w,F){let q=$e.get(w);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function zg(w,F,q,G,V){if(F.isScene!==!0)F=at;Ze.resetTextureUnits();let ge=F.fog,Le=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,ye=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ht.workingColorSpace,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,We=Wt.get(G.envMap||Le,Ee),Ye=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ct=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!q.morphAttributes.position,ot=!!q.morphAttributes.normal,Ft=!!q.morphAttributes.color,St=Ti;if(G.toneMapped){if(O===null||O.isXRRenderTarget===!0)St=R.toneMapping}let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fn=vt!==void 0?vt.length:0,Ne=$e.get(G),wn=E.state.lights;if(ue===!0){if(Te===!0||w!==W){let Rt=w===W&&G.id===j;K.setState(G,w,Rt)}}let gt=!1,Ts=!1;if(G.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==wn.state.version)gt=!0;else if(V.isBatchedMesh&&Ne.batching===!1)gt=!0;else if(!V.isBatchedMesh&&Ne.batching===!0)gt=!0;else if(V.isBatchedMesh&&Ne.batchingColor===!0&&V._colorsTexture===null)gt=!0;else if(V.isBatchedMesh&&Ne.batchingColor===!1&&V._colorsTexture!==null)gt=!0;else if(V.isInstancedMesh&&Ne.instancing===!1)gt=!0;else if(!V.isInstancedMesh&&Ne.instancing===!0)gt=!0;else if(V.isSkinnedMesh&&Ne.skinning===!1)gt=!0;else if(!V.isSkinnedMesh&&Ne.skinning===!0)gt=!0;else if(V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null)gt=!0;else if(V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null)gt=!0;else if(V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null)gt=!0;else if(V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null)gt=!0;else if(Ne.envMap!==We)gt=!0;else if(G.fog===!0&&Ne.fog!==ge)gt=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==K.numPlanes||Ne.numIntersection!==K.numIntersection))gt=!0;else if(Ne.vertexAlphas!==Ye)gt=!0;else if(Ne.vertexTangents!==ct)gt=!0;else if(Ne.morphTargets!==Ue)gt=!0;else if(Ne.morphNormals!==ot)gt=!0;else if(Ne.morphColors!==Ft)gt=!0;else if(Ne.morphTargetsCount!==fn)gt=!0;else if(Ne.numLightProbeGrids!==hf(E.state.lightProbeGridArray))gt=!0;else if(Ne.outputColorSpace!==ye||Ne.toneMapping!==St)Ts=!0}else gt=!0,Ne.__version=G.version;let pn=Ne.currentProgram;if(gt===!0||Ts===!0){if(pn=Ts===!0?Bg(G,F,V,ye,St):ua(G,F,V),I&&G.isNodeMaterial)I.onUpdateProgram(G,pn,Ne)}let Ro=!1,ts=!1,As=!1,pt=pn.getUniforms(),Jt=Ne.uniforms;if(pe.useProgram(pn.program))Ro=!0,ts=!0,As=!0;if(G.id!==j)j=G.id,ts=!0;if(Ro||W!==w){if(pe.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();pt.setValue(k,"projectionMatrix",w.projectionMatrix),pt.setValue(k,"viewMatrix",w.matrixWorldInverse);let Vt=pt.map.cameraPosition;if(Vt!==void 0)Vt.setValue(k,He.setFromMatrixPosition(w.matrixWorld));if(Ot.logarithmicDepthBuffer)pt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)pt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0);if(W!==w)W=w,ts=!0,As=!0}if(Ne.needsLights){if(wn.state.sunShadowMap.length>0)pt.setValue(k,"sunShadowMap",wn.state.sunShadowMap,Ze);if(wn.state.directionalShadowMap.length>0)pt.setValue(k,"directionalShadowMap",wn.state.directionalShadowMap,Ze);if(wn.state.spotShadowMap.length>0)pt.setValue(k,"spotShadowMap",wn.state.spotShadowMap,Ze);if(wn.state.pointShadowMap.length>0)pt.setValue(k,"pointShadowMap",wn.state.pointShadowMap,Ze)}if(V.isSkinnedMesh){pt.setOptional(k,V,"bindMatrix"),pt.setOptional(k,V,"bindMatrixInverse");let Rt=V.skeleton;if(Rt){if(Rt.boneTexture===null)Rt.computeBoneTexture();pt.setValue(k,"boneTexture",Rt.boneTexture,Ze)}}if(V.isBatchedMesh){if(pt.setOptional(k,V,"batchingTexture"),pt.setValue(k,"batchingTexture",V._matricesTexture,Ze),pt.setOptional(k,V,"batchingIdTexture"),pt.setValue(k,"batchingIdTexture",V._indirectTexture,Ze),pt.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null)pt.setValue(k,"batchingColorTexture",V._colorsTexture,Ze)}let ei=q.morphAttributes;if(ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)Ge.update(V,q,pn);if(ts||Ne.receiveShadow!==V.receiveShadow)Ne.receiveShadow=V.receiveShadow,pt.setValue(k,"receiveShadow",V.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null)Jt.envMapIntensity.value=F.environmentIntensity;if(Jt.dfgLUT!==void 0)Jt.dfgLUT.value=n1();if(ts){if(pt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights)Hg(Jt,As);if(ge&&G.fog===!0)te.refreshFogUniforms(Jt,ge);if(te.refreshMaterialUniforms(Jt,G,Be,Fe,E.state.transmissionRenderTarget[w.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Rt=v,Vt=0;for(let yi of E.state.lightProbeGridArray){if(yi.texture===null)continue;Rt.textures[Vt]=yi.texture,Rt.min[Vt]=yi.boundingBox.min,Rt.max[Vt]=yi.boundingBox.max,Rt.resolution[Vt]=yi.resolution,Rt.intensity[Vt]=yi.intensity,Vt++}for(let yi in Rt)Rt[yi].length=Vt;Jt.probesSH.value=Rt.textures,Jt.probesMin.value=Rt.min,Jt.probesMax.value=Rt.max,Jt.probesResolution.value=Rt.resolution,Jt.probesIntensity.value=Rt.intensity}ro.upload(k,uf(Ne),Jt,Ze)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)ro.upload(k,uf(Ne),Jt,Ze),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)pt.setValue(k,"center",V.center);if(pt.setValue(k,"modelViewMatrix",V.modelViewMatrix),pt.setValue(k,"normalMatrix",V.normalMatrix),pt.setValue(k,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Rt=G.uniformsGroups;for(let Vt=0,yi=Rt.length;Vt<yi;Vt++){let pf=Rt[Vt];ve.update(pf,pn),ve.bind(pf,pn)}}return pn}function Hg(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Gg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,F,q){let G=$e.get(w);if(G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;$e.get(w.texture).__webglTexture=F,$e.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let q=$e.get(w);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,q=0){O=w,X=F,Y=q;let G=null,V=!1,ge=!1;if(w){let ye=$e.get(w);if(ye.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(k.FRAMEBUFFER,ye.__webglFramebuffer),Z.copy(w.viewport),Re.copy(w.scissor),Se=w.scissorTest,pe.viewport(Z),pe.scissor(Re),pe.setScissorTest(Se),j=-1;return}else if(ye.__webglFramebuffer===void 0)Ze.setupRenderTarget(w);else if(ye.__hasExternalTextures)Ze.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ye=w.depthTexture;if(ye.__boundDepthTexture!==Ye){if(Ye!==null&&$e.has(Ye)&&(w.width!==Ye.image.width||w.height!==Ye.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(w)}}let Ee=w.texture;if(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)ge=!0;let We=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(We[F]))G=We[F][q];else G=We[F];V=!0}else if(w.samples>0&&Ze.useMultisampledRTT(w)===!1)G=$e.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(We))G=We[q];else G=We;Z.copy(w.viewport),Re.copy(w.scissor),Se=w.scissorTest}else Z.copy(et).multiplyScalar(Be).round(),Re.copy(Ve).multiplyScalar(Be).round(),Se=ut;if(q!==0)G=z;if(pe.bindFramebuffer(k.FRAMEBUFFER,G))pe.drawBuffers(w,G);if(pe.viewport(Z),pe.scissor(Re),pe.setScissorTest(Se),V){let ye=$e.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,q)}else if(ge){let ye=F;for(let Ee=0;Ee<w.textures.length;Ee++){let We=$e.get(w.textures[Ee]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ee,We.__webglTexture,q,ye)}}else if(w!==null&&q!==0){let ye=$e.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ye.__webglTexture,q)}j=-1};function ff(w){let F=$e.get(w);if(F.__readFormat!==w.format||F.__readType!==w.type)F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Ot.textureFormatReadable(w.format),F.__typeReadable=Ot.textureTypeReadable(w.type);return F}if(this.readRenderTargetPixels=function(w,F,q,G,V,ge,Le,ye=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0)Ee=Ee[Le];if(Array.isArray(Ee))Ee=Ee[0];if(Ee){let We=pe.getBoundFramebuffer(k.READ_FRAMEBUFFER);pe.bindFramebuffer(k.READ_FRAMEBUFFER,Ee);try{let Ye=w.textures[ye],{format:ct,type:Ue}=Ye;if(w.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+ye);let ot=ff(Ye);if(ot.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=w.width-G&&(q>=0&&q<=w.height-V))k.readPixels(F,q,G,V,ie.convert(ct),ie.convert(Ue),ge)}finally{pe.bindFramebuffer(k.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,F,q,G,V,ge,Le,ye=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0)Ee=Ee[Le];if(Array.isArray(Ee))Ee=Ee[0];if(Ee)if(F>=0&&F<=w.width-G&&(q>=0&&q<=w.height-V)){let We=pe.getBoundFramebuffer(k.READ_FRAMEBUFFER);pe.bindFramebuffer(k.READ_FRAMEBUFFER,Ee);let Ye=w.textures[ye],{format:ct,type:Ue}=Ye;if(w.textures.length>1)k.readBuffer(k.COLOR_ATTACHMENT0+ye);let ot=ff(Ye);if(ot.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.bufferData(k.PIXEL_PACK_BUFFER,ge.byteLength,k.STREAM_READ),k.readPixels(F,q,G,V,ie.convert(ct),ie.convert(Ue),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(k.READ_FRAMEBUFFER,We);let St=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await mm(k,St,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ft),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ge),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ft),k.deleteSync(St),ge}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,q=0){let G=Math.pow(2,-q),V=Math.floor(w.image.width*G),ge=Math.floor(w.image.height*G),Le=F!==null?F.x:0,ye=F!==null?F.y:0;Ze.setTexture2D(w,0),pe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Le,ye,V,ge),pe.unbindTexture()},this.copyTextureToTexture=function(w,F,q=null,G=null,V=0,ge=0){let Le,ye,Ee,We,Ye,ct,Ue,ot,Ft,St=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(q!==null)Le=q.max.x-q.min.x,ye=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,We=q.min.x,Ye=q.min.y,ct=q.isBox3?q.min.z:0;else{let pt=Math.pow(2,-V);if(Le=Math.floor(w.width*pt),ye=Math.floor(w.height*pt),w.isDataArrayTexture)Ee=St.depth;else if(w.isData3DTexture)Ee=Math.floor(St.depth*pt);else Ee=1;We=0,Ye=0,ct=0}if(G!==null)Ue=G.x,ot=G.y,Ft=G.z;else Ue=0,ot=0,Ft=0;let vt=ie.convert(F.format),fn=ie.convert(F.type),Ne;if(F.isData3DTexture)Ze.setTexture3D(F,0),Ne=k.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Ze.setTexture2DArray(F,0),Ne=k.TEXTURE_2D_ARRAY;else Ze.setTexture2D(F,0),Ne=k.TEXTURE_2D;pe.activeTexture(k.TEXTURE0),pe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),pe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pe.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let wn=pe.getParameter(k.UNPACK_ROW_LENGTH),gt=pe.getParameter(k.UNPACK_IMAGE_HEIGHT),Ts=pe.getParameter(k.UNPACK_SKIP_PIXELS),pn=pe.getParameter(k.UNPACK_SKIP_ROWS),Ro=pe.getParameter(k.UNPACK_SKIP_IMAGES);pe.pixelStorei(k.UNPACK_ROW_LENGTH,St.width),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St.height),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,We),pe.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,ct);let ts=w.isDataArrayTexture||w.isData3DTexture,As=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let pt=$e.get(w),Jt=$e.get(F),ei=$e.get(pt.__renderTarget),Rt=$e.get(Jt.__renderTarget);pe.bindFramebuffer(k.READ_FRAMEBUFFER,ei.__webglFramebuffer),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Vt=0;Vt<Ee;Vt++){if(ts)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,V,ct+Vt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$e.get(F).__webglTexture,ge,Ft+Vt);k.blitFramebuffer(We,Ye,We+Le,Ye+ye,Ue,ot,Ue+Le,ot+ye,k.DEPTH_BUFFER_BIT,k.NEAREST)}pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||$e.has(w)){let pt=$e.get(w),Jt=$e.get(F);pe.bindFramebuffer(k.READ_FRAMEBUFFER,L),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,D);for(let ei=0;ei<Ee;ei++){if(ts)k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pt.__webglTexture,V,ct+ei);else k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,V);if(As)k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,ge,Ft+ei);else k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,ge);if(V!==0)k.blitFramebuffer(We,Ye,We+Le,Ye+ye,Ue,ot,Ue+Le,ot+ye,k.COLOR_BUFFER_BIT,k.NEAREST);else if(As)k.copyTexSubImage3D(Ne,ge,Ue,ot,Ft+ei,We,Ye,Le,ye);else k.copyTexSubImage2D(Ne,ge,Ue,ot,We,Ye,Le,ye)}pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(As)if(w.isDataTexture||w.isData3DTexture)k.texSubImage3D(Ne,ge,Ue,ot,Ft,Le,ye,Ee,vt,fn,St.data);else if(F.isCompressedArrayTexture)k.compressedTexSubImage3D(Ne,ge,Ue,ot,Ft,St.width,St.height,Ee,vt,St.data);else k.texSubImage3D(Ne,ge,Ue,ot,Ft,Le,ye,Ee,vt,fn,St);else if(w.isDataTexture)k.texSubImage2D(k.TEXTURE_2D,ge,Ue,ot,Le,ye,vt,fn,St.data);else if(w.isCompressedTexture)k.compressedTexSubImage2D(k.TEXTURE_2D,ge,Ue,ot,St.width,St.height,vt,St.data);else k.texSubImage2D(k.TEXTURE_2D,ge,Ue,ot,Le,ye,vt,fn,St);if(pe.pixelStorei(k.UNPACK_ROW_LENGTH,wn),pe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,gt),pe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ts),pe.pixelStorei(k.UNPACK_SKIP_ROWS,pn),pe.pixelStorei(k.UNPACK_SKIP_IMAGES,Ro),ge===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)k.generateMipmap(Ne);pe.unbindTexture()},this.initRenderTarget=function(w){if($e.get(w).__webglFramebuffer===void 0)Ze.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ze.setTextureCube(w,0);else if(w.isData3DTexture)Ze.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ze.setTexture2DArray(w,0);else Ze.setTexture2D(w,0);pe.unbindTexture()},this.resetState=function(){X=0,Y=0,O=null,pe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Su}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}var Cn=["#ff2bd6","#19f0ff","#a6ff1f","#8a4bff","#ff7a1a","#ff2a55"].map((e)=>new De(e)),ad=new De("#0b0b10"),m0=new De("#2a2b33"),i1=new De("#1c1d26"),od=new De("#ffffff"),s1=new U(0,1,0);class vs{cap;n=0;mesh;constructor(e,t,n,i=0){this.cap=n;this.mesh=new Ci(e,t,n),this.mesh.setColorAt(0,od),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=i}add(e,t){if(this.n<this.cap)this.mesh.setMatrixAt(this.n,e),this.mesh.setColorAt(this.n++,t)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0;this.n=0}}class ld{scene;beat=0;power=1;time={value:0};balls;rays;floor;solid;cones;glow;pills;m=new lt;q=new un;p=new U;s=new U;d=new U;e=new en;c=new De;constructor(e){this.scene=e;let t=(n={})=>new Zs({toneMapped:!1,...n});this.balls=new vs(new Ja(1,5),new Bt({uniforms:{uT:this.time},vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP=position; vN=normalize(mat3(instanceMatrix)*position); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT; varying vec3 vP; varying vec3 vN;
        float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
        void main(){
          vec3 n=normalize(vP); float lat=asin(clamp(n.y,-1.,1.))*6.4, row=floor(lat), ring=max(4.,floor(20.*cos((row+.5)/6.4))), lon=(atan(n.z,n.x)/6.2832+.5)*ring;
          vec2 f=vec2(fract(lon),fract(lat)); float gap=step(.09,f.x)*step(f.x,.91)*step(.09,f.y)*step(f.y,.91), r=h(vec2(floor(lon),row));
          float flash=pow(.5+.5*sin(uT*(1.5+r*3.)+r*40.),14.);
          vec3 hue=.5+.5*cos(6.2832*(r+uT*.08+vec3(0.,.33,.67)));
          vec3 c=mix(vec3(.10,.11,.16),vec3(.55,.6,.72),r*.7+.3*max(0.,vN.y))+hue*.35*r+mix(hue,vec3(1.),.6)*flash*2.2;
          gl_FragColor=vec4(c*mix(.12,1.,gap),1.);
        }`}),24),this.rays=new vs(new li(0.12,1,1,10,1,!0).translate(0,-0.5,0),new Bt({transparent:!0,depthWrite:!1,side:tn,blending:Vs,vertexShader:"varying float vK; varying vec3 vC; void main(){ vK=-position.y; vC=instanceColor; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"varying float vK; varying vec3 vC; void main(){ gl_FragColor=vec4(vC*(.34-.26*vK),1.); }"}),160,3),this.floor=new vs(new qi(0.93,0.93).rotateX(-Math.PI/2),t({transparent:!0,opacity:0.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),500,1),this.solid=new vs(new oi(1,1,1),new bs,260),this.cones=new vs(new li(1,0.55,0.3,14).rotateX(Math.PI/2),new bs,80),this.glow=new vs(new oi(1,1,1),t(),700),this.pills=new vs(new Va(0.5,0.7,4,8),t(),160);for(let n of[this.balls,this.rays,this.floor,this.solid,this.cones,this.glow,this.pills])e.scene.add(n.mesh)}put(e,t,n,i,s,r,a,o,l=0,c=0,h=0){e.add(this.m.compose(this.p.set(n,i,s),this.q.setFromEuler(this.e.set(c,l,h,"YXZ")),this.s.set(r,a,o)),t)}ray(e,t,n,i,s,r,a,o,l=1){this.d.set(e-i,t-s,n-r);let c=this.d.length();this.rays.add(this.m.compose(this.p.set(e,t,n),this.q.setFromUnitVectors(s1,this.d.divideScalar(c)),this.s.set(a,c,a)),this.c.copy(o).multiplyScalar(l*this.power))}ball(e,t,n,i){this.put(this.balls,od,e,t,n,i,i,i,this.time.value*0.7),this.put(this.solid,m0,e,t+i+i*1.2,n,0.025,i*2.4,0.025)}venue(e,t,n){let i=this.scene,s=this.beat,r=this.time.value,a=this.power,o=n/2,l=1-s%1,c=i.height(e,t),h=c+5.6;if(this.ball(e,h,t,1.05),a>0)for(let m=0;m<14;m++){let p=m*0.449+r*(m%2?0.55:-0.38),b=o+1.5+3.5*(0.5+0.5*Math.sin(r*0.7+m*1.9)),v=e+Math.cos(p)*b,_=t+Math.sin(p)*b,E=(m+Math.floor(s/8))%6;if(this.ray(e,h,t,v,i.height(v,_),_,0.85,Cn[E]),m%2===0)i.light(v,_,3.6,0.75*a,Cn[E])}let u=Math.ceil(o+3),d=Math.floor(s);for(let m=-u;m<u;m++)for(let p=-u;p<u;p++){let b=e+p+0.5,v=t+m+0.5;if(Math.max(Math.abs(p+0.5),Math.abs(m+0.5))<o||Math.hypot(p+0.5,m+0.5)>u+0.4)continue;let E=(Math.abs(p*7+m*13)+d*(1+Math.abs(p+m)%2))%6,A=p+m+d&1;this.put(this.floor,this.c.copy(Cn[E]).multiplyScalar((A?0.45+0.5*l:0.13)*a+0.03),b,i.height(b,v)+0.06,v,1,1,1)}for(let m=0;m<4;m++){let p=[-1.02,-0.52,2.09,2.59][m],b=e+Math.cos(p)*(o+1.9)*1.3,v=t+Math.sin(p)*(o+1.9)*1.3,_=i.height(b,v),E=Math.PI/4-Math.sin(p-Math.PI/4)*0.35,A=Math.PI/2-E;for(let y=0;y<3;y++){let M=1.15-y*0.12,R=_+0.5+y*0.98,P=0.42+(a?0.1*l*l:0);this.put(this.solid,i1,b,R,v,M,0.95,0.85,A),this.put(this.cones,this.c.setRGB(0.5,0.5,0.56),b+Math.cos(E)*P,R,v+Math.sin(E)*P,0.36+0.05*l,0.36+0.05*l,0.4,A),this.put(this.glow,this.c.copy(Cn[(m+y+d)%6]).multiplyScalar(0.1+a*(0.35+0.65*l)),b+Math.cos(E)*0.43,R-0.43,v+Math.sin(E)*0.43,M,0.05,0.04,A)}if(a>0)for(let y=0;y<5;y++){let M=p+(y-2)*0.24+Math.sin(r*0.9+m)*0.5,P=1.2+2.6*(0.5+0.5*Math.sin(r*1.3+m*2));this.ray(b,_+3.1,v,b+Math.cos(M)*11,_+P,v+Math.sin(M)*11,0.05,Cn[m%2?2:0],3)}}let f=e+o+1.1,g=t,x=i.height(f,g);this.put(this.solid,ad,f,x+0.45,g,0.6,0.9,2.2);for(let m=0;m<8;m++){let p=0.12+0.5*Math.abs(Math.sin(s*3.1+m*1.7))*a;this.put(this.glow,Cn[(m+d)%6],f+0.31,x+0.15+p/2,g-0.9+m*0.257,0.03,p,0.17)}for(let m of[-0.6,0.6])this.put(this.cones,m0,f,x+0.93,g+m,0.27,0.27,0.2,0,Math.PI/2);if(a>0&&Math.random()<0.35){let m=Math.random()*6.28,p=Cn[Math.random()*6|0],b=o+1+Math.random()*3.5,v=e+Math.cos(m)*b,_=t+Math.sin(m)*b;i.puff(v,i.height(v,_)+0.25,_,{vx:Math.cos(m)*0.4,vy:0.12,vz:Math.sin(m)*0.4,max:3.4,size:0.7,grow:0.5,r:0.3+p.r*0.3,g:0.3+p.g*0.3,b:0.34+p.b*0.3,a:0.16})}}annex(e,t,n,i){let s=this.scene,r=s.height(e,t)+2.9,a=this.time.value*0.9+i,o=Cn[(i+Math.floor(this.beat/4))%6];if(this.ball(e,r,t,0.36),this.power<=0)return;for(let l=0;l<3;l++){let c=a+l*2.094,h=n*0.75,u=e+Math.cos(c)*h,d=t+Math.sin(c)*h;this.ray(e,r,t,u,s.height(u,d),d,0.4,Cn[(i+l)%6],0.9)}s.light(e,t,n+1.4,0.6*this.power,o)}dress(e,t,n,i,s,r){let a=Math.cos(i),o=Math.sin(i),l=Cn[s%6],c=Cn[(s*5+2)%6],h=(x,m)=>[e+a*x-o*m,n+o*x+a*m],[u,d]=h(0.115,0);this.put(this.solid,ad,u,t+0.02,d,0.045,0.06,0.24,-i);let[f,g]=h(0.14,0);if(this.put(this.glow,c,f,t+0.045,g,0.012,0.014,0.24,-i),s%3===0)for(let x=0;x<4;x++){let[m,p]=h(0.09-x*0.07,0);this.put(this.glow,l,m,t+0.2-Math.abs(x-1)*0.02,p,0.055,0.17,0.03,-i)}else if(s%3===1){for(let x of[-0.135,0.135]){let[m,p]=h(0,x);this.put(this.glow,l,m,t+0.01,p,0.1,0.11,0.045,-i)}this.put(this.solid,ad,e,t+0.17,n,0.05,0.03,0.29,-i)}if(!r)return;for(let x of[-1,1]){let m=Math.sin(this.beat*Math.PI+(x>0?0:1.6)+s),[p,b]=h(0.14+0.08*m,x*(0.27+0.06*m));this.put(this.glow,x>0?l:c,p,t+0.24+0.13*m,b,0.03,0.27,0.03,-i,0.5*m*x,0.5*m)}}trip(e,t,n,i,s){let r=Cn[i%6];if(s<0.55){let a=1-s/0.55,o=t+0.25+0.75*a,l=s*9+i;this.put(this.pills,r,e,o,n,0.17,0.17,0.17,l,0,0.7),this.put(this.pills,od,e+0.045*Math.cos(l),o-0.06,n-0.045*Math.sin(l),0.172,0.12,0.172,l,0,0.7)}else for(let a=0;a<6;a++){let o=a*1.047+s*14,l=0.3+(s-0.55)*0.9;this.put(this.glow,Cn[(a+i)%6],e+Math.cos(o)*l,t+0.12+0.12*Math.sin(o*2),n+Math.sin(o)*l,0.06,0.06,0.06,o,o)}}end(e){this.time.value+=e;for(let t of[this.balls,this.rays,this.floor,this.solid,this.cones,this.glow,this.pills])t.end()}}async function r1(e,t,n,i,s){let r=await createImageBitmap(e),a=document.createElement("canvas");a.width=n?t*2:t,a.height=t;let o=a.getContext("2d",{willReadFrequently:!0});o.imageSmoothingQuality="high",o.drawImage(r,0,0,a.width,a.height),r.close();let l=o.getImageData(0,0,a.width,t).data;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=(c*a.width+h)*4,d=s+(c*t+h)*4;i[d]=l[u],i[d+1]=l[u+1],i[d+2]=l[u+2],i[d+3]=n?l[u+t*4]:255}}async function a1(e,t,n){let i=await fetch(e);if(!i.ok||!i.body)throw Error(`${e} fehlt`);let s=new Uint8Array(t),r=i.body.getReader(),a=0;for(;;){let{done:o,value:l}=await r.read();if(o)break;if(a+l.length>t)throw Error(`${e} passt nicht zur Liste`);s.set(l,a),a+=l.length,n(a/t)}if(a!==t)throw Error(`${e} ist unvollständig`);return s}async function ao(e,t,n,i,s=()=>{}){let r=await(await fetch(`${e}${t}.json`)).json(),a=await a1(`${e}${t}.bin`,r.size,(p)=>s(p*0.7)),o=await new Response(new Blob([a.subarray(0,r.geo[0])]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(o.byteLength!==r.geo[1])throw Error(`${t}.bin ist beschädigt`);let l=Object.keys(r.tex),c=l.reduce((p,b)=>p+r.tex[b].files.length,0),h=0,u={},d=[];for(let p of l){let b=r.tex[p],v=p==="big"&&n?b.size/2:b.size;if(!b.files.length)continue;let _=new Uint8Array(v*v*4*b.files.length),E=new Yr(_,v,v,b.files.length);E.colorSpace=$r,E.wrapS=E.wrapT=yl,E.magFilter=nn,E.minFilter=ms,E.generateMipmaps=!0,E.anisotropy=i,u[p]=E,b.files.forEach((A,y)=>d.push(()=>r1(new Blob([a.subarray(A[0],A[0]+A[1])],{type:"image/webp"}),v,p!=="ground",_,v*v*4*y).then(()=>s(0.7+ ++h/c*0.3))))}await Promise.all(Array.from({length:4},async()=>{for(let p=d.shift();p;p=d.shift())await p()}));for(let p in u)u[p].needsUpdate=!0;let f={},g={},x=new DataView(o),m=r.stride;for(let[p,b]of Object.entries(r.models))if(f[p]=b.parts.map((v)=>{let _=v.v[1],E=new Uint16Array(_*4),A=new Int8Array(_*4),y=new Float32Array(_*3),M=new Uint8Array(_*4);for(let P=0;P<_;P++){let I=(v.v[0]+P)*m;for(let z=0;z<3;z++)E[P*4+z]=x.getUint16(I+z*2,!0),A[P*4+z]=x.getInt8(I+8+z);y[P*3]=nr.fromHalfFloat(x.getUint16(I+12,!0)),y[P*3+1]=nr.fromHalfFloat(x.getUint16(I+14,!0)),y[P*3+2]=x.getUint8(I+18)/255,M[P*4]=x.getUint8(I+7),M[P*4+1]=x.getUint8(I+11),M[P*4+2]=x.getUint8(I+16),M[P*4+3]=x.getUint8(I+17)+4*Math.round(x.getUint8(I+6)/255*63)}let R=new Et;return R.setAttribute("position",new Nt(E,4,!0)),R.setAttribute("normal",new Nt(A,4,!0)),R.setAttribute("aUv",new Nt(y,3)),R.setAttribute("aInf",new Nt(M,4)),R.setIndex(new Nt(new Uint16Array(o,r.off[1]+v.i[0]*2,v.i[1]).slice(),1)),{g:R,low:v.l?new Nt(new Uint16Array(o,v.l[0],v.l[1]).slice(),1):null,tex:u[v.arr]}}),b.a&&b.bones){let v=b.a[1],_=b.bones*3,E=new Ri(new Uint16Array(o,r.off[2]+b.a[0]*2,_*v*4).slice(),_,v,zn,qn);E.needsUpdate=!0,g[p]=E}return{models:r.models,geo:f,bones:g,tex:u}}function cd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ci(e,t,n){let i=(d,f)=>{let g=Math.imul(d,374761393)+Math.imul(f,668265263)+Math.imul(n|0,1274126177);return g=Math.imul(g^g>>>13,1274126177),((g^g>>>16)>>>0)/4294967296},s=Math.floor(e),r=Math.floor(t),a=e-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=i(s,r)+(i(s+1,r)-i(s,r))*l,u=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return h+(u-h)*c}function o1(e,t,n){let i=e<=2?0:e<=4?1:2,s=(Li[n]??Li[Rs]).size[i],r=s/Li[0].size[i],a=cd(t),o=new Uint8Array(s*s),l=new Uint8Array(s*s),c=[],h=s/2,u=(L,D)=>D*s+L,d=(L,D)=>L>=1&&D>=1&&L<s-1&&D<s-1,f=(L,D,X)=>{let Y=Math.floor(D),O=Math.floor(X);if(!d(Y,O)||l[u(Y,O)]||o[u(Y,O)])return!1;return l[u(Y,O)]=1,c.push({t:L,x:Y,y:O}),!0},g=s*0.36,x=a()*Math.PI*2,m=[],p=[];for(let L=0;L<e;L++){let D=x+L/e*Math.PI*2;p.push(D),m.push({x:Math.round(h+Math.cos(D)*g),y:Math.round(h+Math.sin(D)*g)})}let b=s*(0.2+a()*0.06);for(let L=0;L<e;L++){let D=x+(L+0.5)/e*Math.PI*2,X=h+Math.cos(D)*b,Y=h+Math.sin(D)*b,O=(e<=2?6:4)*r;for(let j=1;j<s-1;j++)for(let W=1;W<s-1;W++)if(Math.hypot(W-X,j-Y)+(ci(W/3,j/3,t+5)-0.5)*3.5<O)o[u(W,j)]=1}let v=a()<0.5?1:-1,_=Array.from({length:80},()=>a());for(let L=0;L<e;L++){let D=m[L],X=(O,j)=>{let W=p[L]+Math.PI+j*v;return[D.x+Math.cos(W)*O,D.y+Math.sin(W)*O]},Y=(O,j,W,Z,Re,Se)=>{let[ee,re]=X(j,W),Ce=0;for(let Fe=0;Ce<Z&&Fe<Z*6;Fe++){let Be=Math.sqrt(Fe)*Re,be=Fe*2.4+_[Se]*6;if(f(O,ee+Math.cos(be)*Be,re+Math.sin(be)*Be))Ce++}};Y("bush",7,1,6,0.75,0),Y("mine",8,-0.9,3,0.75,1),Y("mine",15,0.25,4,0.75,2),Y("bush",14,-0.6,5,0.75,3),Y("tree",9.5,2.2,26,0.6,4),Y("tree",10.5,-2.3,26,0.6,5),Y("tree",14,1.4,22,0.62,6)}let E=Math.round((r-1)*8),A=[];for(let L=0;L<E;L++)for(let D=0;D<12;D++){let X=s*(0.17+a()*0.27),Y=(a()-0.5)*(Math.PI*2/e),O=a()*6,j=p.map((W)=>({x:h+Math.cos(W+Y)*X,y:h+Math.sin(W+Y)*X}));if(j.some((W)=>m.some((Z)=>Math.hypot(Z.x-W.x,Z.y-W.y)<18)||c.some((Z)=>Z.t!=="tree"&&Math.hypot(Z.x-W.x,Z.y-W.y)<8)||o[u(Math.floor(W.x),Math.floor(W.y))]))continue;for(let W of j)for(let Z=0;Z<(L%3===1?6:4);Z++)f(L%3===1?"bush":"mine",W.x+Math.cos(O+Z*2.4)*Math.sqrt(Z)*0.8,W.y+Math.sin(O+Z*2.4)*Math.sqrt(Z)*0.8);A.push(j);break}let y=e<=2?6:10;for(let L=0;L<y;L++){let D=L/y*Math.PI*2+x;f("mine",h+Math.cos(D)*4.5,h+Math.sin(D)*4.5)}for(let L=1;L<s-1;L++)for(let D=1;D<s-1;D++){if(Math.hypot(D-h,L-h)<8)continue;if(m.some((O)=>Math.hypot(D-O.x,L-O.y)<12.5))continue;if(A.some((O)=>O.some((j)=>Math.hypot(D-j.x,L-j.y)<4.5)))continue;let X=ci(D/6.5,L/6.5,t)*0.7+ci(D/2.5,L/2.5,t+9)*0.3,Y=Math.min(D,L,s-1-D,s-1-L)<3?0.14:0;if(X+Y>0.63&&a()<0.86)f("tree",D,L);else if(a()<0.006)f("tree",D,L)}let M=new Uint8Array(s*s),R=[u(Math.floor(h),Math.floor(h))];M[R[0]]=1;while(R.length){let L=R.pop(),D=L%s,X=L/s|0;for(let[Y,O]of[[1,0],[-1,0],[0,1],[0,-1]]){let j=D+Y,W=X+O;if(!d(j,W))continue;let Z=u(j,W);if(M[Z]||l[Z]||o[Z])continue;M[Z]=1,R.push(Z)}}if(m.some((L)=>!M[u(L.x,L.y)]))return null;let P=(L)=>{for(let D=-4;D<=4;D++)for(let X=-4;X<=4;X++){let Y=Math.floor(L.x)+D,O=Math.floor(L.y)+X;if(d(Y,O)&&M[u(Y,O)])return!0}return!1},I=A.filter((L)=>!L.every(P)).flat(),z=I.length?c.filter((L)=>L.t==="tree"||!I.some((D)=>Math.hypot(L.x+0.5-D.x,L.y+0.5-D.y)<3.5)):c;return{size:s,seed:t,terrain:o,nodes:z,starts:m}}function g0(e,t,n=Rs){for(let i=0;i<50;i++){let s=o1(Math.max(2,e),t+i*7919>>>0,n);if(s)return s}throw Error("Keine spielbare Karte gefunden")}var hd=2,y0=10;class ud{size;block;g;stamp;closed;from;run=0;failed=!1;work=0;pass=0;force=!1;heap=[];cost=[];constructor(e,t){this.size=e;this.block=t;let n=e*e;this.g=new Float32Array(n),this.stamp=new Uint32Array(n),this.closed=new Uint32Array(n),this.from=new Int32Array(n)}push(e,t){let{heap:n,cost:i}=this,s=n.length;n.push(e),i.push(t);while(s>0){let r=s-1>>1;if(i[r]<=t)break;n[s]=n[r],i[s]=i[r],s=r}n[s]=e,i[s]=t}pop(){let{heap:e,cost:t}=this,n=e[0],i=e.pop(),s=t.pop(),r=e.length;if(r>0){let a=0;for(;;){let o=a*2+1;if(o>=r)break;if(o+1<r&&t[o+1]<t[o])o++;if(t[o]>=s)break;e[a]=e[o],t[a]=t[o],a=o}e[a]=i,t[a]=s}return n}solid(e){let t=this.block[e];return t!==0&&t!==this.pass&&!(this.force&&t>=2&&t!==this.pass+10-2)}breach(e,t,n,i){this.force=!0;let s=this.find(e,t,n,i,!0);if(this.force=!1,this.failed)return-1;for(let r of s){let a=Math.floor(r.y)*this.size+Math.floor(r.x),o=this.block[a];if(o>=2&&o!==i)return a}return-1}enclosed(e,t,n){let{size:i,stamp:s}=this,r=++this.run,a=[],o=(l,c)=>{let h=c*i+l;if(l<0||c<0||l>=i||c>=i||this.solid(h)||s[h]===r)return;s[h]=r,a.push(h)};for(let l=n.y0;l<=n.y1;l++)for(let c=n.x0;c<=n.x1;c++)o(c,l);for(let l=0;l<a.length;l++){if(a.length>250)return!1;let c=a[l]%i,h=a[l]/i|0;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){if(Math.abs(c+d-e)<=1&&Math.abs(h+u-t)<=1)return!1;o(c+d,h+u)}}return!0}find(e,t,n,i=0,s=!1){let{size:r,block:a,g:o,stamp:l,closed:c,from:h}=this;this.pass=i;let u=this.enclosed(e,t,n)?1200:1/0,d=++this.run;this.heap.length=0,this.cost.length=0;let f=(v,_)=>{let E=v<n.x0?n.x0-v:v>n.x1?v-n.x1:0,A=_<n.y0?n.y0-_:_>n.y1?_-n.y1:0;return E>A?E+A*0.414:A+E*0.414},g=t*r+e;o[g]=0,l[g]=d,h[g]=-1,this.push(g,f(e,t));let x=g,m=f(e,t),p=-1;while(this.heap.length){let v=this.pop();if(c[v]===d)continue;c[v]=d,this.work++;let _=v%r,E=v/r|0,A=f(_,E);if(A<m)m=A,x=v;else if(--u<0)break;if(A===0&&!this.solid(v)){p=v;break}for(let y=-1;y<=1;y++)for(let M=-1;M<=1;M++){if(!M&&!y)continue;let R=_+M,P=E+y;if(R<0||P<0||R>=r||P>=r)continue;let I=P*r+R;if(c[I]===d||this.solid(I))continue;if(M&&y&&(this.solid(E*r+R)||this.solid(P*r+_)))continue;let z=o[v]+(M&&y?1.414:1)+(this.force&&a[I]>=2&&a[I]!==i?14:0);if(l[I]===d&&o[I]<=z)continue;o[I]=z,l[I]=d,h[I]=v,this.push(I,z+f(R,P))}}if(this.failed=p<0,p<0)p=x;let b=[];for(let v=p;v!==-1&&v!==g;v=h[v])b.push({x:v%r+0.5,y:(v/r|0)+0.5});if(b.reverse(),s)return b;return this.smooth(e+0.5,t+0.5,b)}clear(e,t,n,i,s=this.pass){this.pass=s;let r=n-e,a=i-t,o=Math.hypot(r,a);if(o<0.01)return!0;let l=Math.ceil(o/0.3),c=-a/o*0.28,h=r/o*0.28;for(let u=0;u<=l;u++){let d=e+r*u/l,f=t+a*u/l;if(this.solid((f+h|0)*this.size+(d+c|0)))return!1;if(this.solid((f-h|0)*this.size+(d-c|0)))return!1}return!0}smooth(e,t,n){let i=[],s=0;while(s<n.length){let r=s;while(r+1<n.length&&r-s<24&&this.clear(e,t,n[r+1].x,n[r+1].y))r++;i.push(n[r]),e=n[r].x,t=n[r].y,s=r+1}return i}}var ir=4,dd=0.95;class fd{tick=0;map;players;ents=new Map;units=[];buildings=[];nodes=[];gifts=[];occ;block;vis;explored;events=[];gone=[];winner=-1;winReason="";finder;nextId=1;rand;cells;cw;pathBudget=0;built=0;shots=[];flames=[];nextGift=Sf;rates={food:100,wood:100};eco;mv;peace;constructor(e,t,n=da,i=Rs){let s=ns[n]??ns[da];this.eco=s.eco,this.mv=s.move,this.peace=s.peace,this.map=g0(e.length,t,i),this.rand=cd(t^1540483477);let r=this.map.size*this.map.size;this.occ=new Int32Array(r),this.block=new Uint8Array(r),this.vis=e.map(()=>new Uint8Array(r)),this.explored=e.map(()=>new Uint8Array(r)),this.finder=new ud(this.map.size,this.block),this.cw=Math.ceil(this.map.size/ir),this.cells=Array.from({length:this.cw*this.cw},()=>[]);let a=this.map.size;for(let o=0;o<r;o++){let l=o%a,c=o/a|0;if(this.map.terrain[o]||l===0||c===0||l===a-1||c===a-1)this.block[o]=1}for(let o of this.map.nodes){let l={k:2,id:this.nextId++,t:o.t,o:-1,x:o.x+0.5,y:o.y+0.5,tx:o.x,ty:o.y,amt:ss[o.t].amount,workers:0,hp:1};this.ents.set(l.id,l),this.nodes.push(l),this.occ[o.y*a+o.x]=l.id,this.block[o.y*a+o.x]=1}this.players=e.map((o,l)=>({...o,i:l,food:200,wood:200,gold:100,age:1,path:[],faction:o.faction??0,mod:xa(o.faction??0,[]),pop:0,cap:0,...Object.fromEntries(Ni.map((c)=>[c,0])),heroAt:0,powerAt:0,candles:0,finale:0,rave:0,sparta:!1,alive:!0,bell:!1,hurtAt:-999,stats:{gathered:0,kills:0,lost:0,gifts:0}})),this.players.forEach((o,l)=>{let c=this.map.starts[l],h=this.addBuilding("tc",l,c.x-2,c.y-2,1),u=a/2,d=Math.atan2(u-c.y,u-c.x);for(let f=0;f<5;f++){let g=d+(f-2)*0.35;this.addUnit("villager",l,c.x+Math.cos(g)*3.6,c.y+Math.sin(g)*3.6)}this.addUnit("scout",l,c.x+Math.cos(d)*5,c.y+Math.sin(d)*5)}),this.rebucket(),this.countPop(),this.vision()}get time(){return this.tick/Ln}ally(e,t){return e>=0&&t>=0&&this.players[e].team===this.players[t].team}truce=0;get calm(){return this.time<this.peace||this.time<this.truce}enemy(e,t){return!this.calm&&e>=0&&t>=0&&this.players[e].team!==this.players[t].team}unit(e){let t=this.ents.get(e);return t?.k===0?t:void 0}building(e){let t=this.ents.get(e);return t?.k===1?t:void 0}node(e){let t=this.ents.get(e);return t?.k===2?t:void 0}canPay(e,t){return e.food>=(t.food??0)&&e.wood>=(t.wood??0)&&e.gold>=(t.gold??0)}pay(e,t,n=1){e.food-=(t.food??0)*n,e.wood-=(t.wood??0)*n,e.gold-=(t.gold??0)*n}say(e,...t){this.events.push({to:e,d:t})}free(e,t,n=0){let i=this.map.size;if(e<0||t<0||e>=i||t>=i)return!1;let s=this.block[t*i+e];return s===0||s===n}pass(e){return hd+this.players[e].team}might(e){return 1+bf*(this.players[e].age-1)}unitHp(e,t){let n=this.players[t],i=oe[e];return i.hp*(n.sparta&&e==="spear"?Pc:1)*this.might(t)*Uo(n.mod,"hp",e)*(i.mounted&&e!=="scout"?1+0.12*n.horses:1)}buildingHp(e,t){let n=this.players[t];return Oe[e].hp*this.might(t)*n.mod.buildHp*(e==="wall"||e==="gate"?Lo.wall[n.walls]*n.mod.fortHp:e==="tower"?Lo.tower[n.towers]*n.mod.fortHp:e==="castle"?Lo.castle[n.castles]*n.mod.fortHp:1)}refit(e){for(let t of[...this.units,...this.buildings])if(t.o===e){let n=t.k===0?this.unitHp(t.t,e)*(t.tier<0?1:vr(this.heroDef(t))):this.buildingHp(t.t,e);t.hp*=n/t.mhp,t.mhp=n}}reach(e,t){return oe[e].range+(oe[e].projectile==="arrow"?0.5*this.players[t].arrows:0)}carryCap(e){return Do+4*this.players[e].cart}gap(e,t){if(t.k===1||t.k===2){let n=t.k===1?t.size:1,i=Math.max(t.tx-e.x,0,e.x-t.tx-n),s=Math.max(t.ty-e.y,0,e.y-t.ty-n);return Math.hypot(i,s)}return Math.max(0,Math.hypot(t.x-e.x,t.y-e.y)-0.35)}nearestFree(e,t,n=0){let i=Math.floor(e),s=Math.floor(t);if(this.free(i,s,n))return{x:e,y:t};for(let r=1;r<14;r++){let a=null,o=1e9;for(let l=-r;l<=r;l++)for(let c=-r;c<=r;c++){if(Math.max(Math.abs(c),Math.abs(l))!==r||!this.free(i+c,s+l,n))continue;let h=Math.hypot(i+c+0.5-e,s+l+0.5-t);if(h<o)o=h,a={x:i+c+0.5,y:s+l+0.5}}if(a)return a}return{x:e,y:t}}addUnit(e,t,n,i){if(this.players[t].sparta&&!oe[e].siege&&!Fc(e))e="spear";let s=this.nearestFree(n,i,this.pass(t)),r=this.unitHp(e,t),a={k:0,id:this.nextId++,t:e,o:t,x:s.x,y:s.y,hp:r,mhp:r,order:"idle",target:0,gx:s.x,gy:s.y,path:null,px:-1,py:-1,cd:0,dir:this.rand()*6.28,anim:0,carry:0,ck:"food",job:null,back:!1,inside:0,hx:s.x,hy:s.y,lx:s.x,ly:s.y,stuck:0,tries:0,saved:0,savedJob:null,breach:0,hold:!1,home:0,seen:0,burn:0,burnBy:-1,tier:-1,aura:0,rage:0,ward:0,weak:0,stun:0,daze:0};return this.ents.set(a.id,a),this.units.push(a),a}addBuilding(e,t,n,i,s){let r=Oe[e],a=this.buildingHp(e,t),o={k:1,id:this.nextId++,t:e,o:t,tx:n,ty:i,size:r.size,x:n+r.size/2,y:i+r.size/2,hp:a*(s>=1?1:0.1),mhp:a,prog:s,queue:[],rally:null,rallyRes:null,auto:null,cd:0,builders:0,workers:0,since:this.time,held:0,burn:0,burnBy:-1};this.ents.set(o.id,o),this.buildings.push(o);let l=this.map.size;for(let c=i;c<i+r.size;c++)for(let h=n;h<n+r.size;h++)this.occ[c*l+h]=o.id;if(!r.walkable&&(s>=1||e!=="wall"&&e!=="gate"))this.shut(o);return o}shut(e,t=!1){let n=this.map.size,i=this.players[e.o].team,s=t?1:e.t==="wall"?y0+i:e.t==="gate"?hd+i:1;this.built++;for(let r=e.ty;r<e.ty+e.size;r++)for(let a=e.tx;a<e.tx+e.size;a++)this.block[r*n+a]=s;for(let r of this.units){if(r.inside||r.x<e.tx||r.y<e.ty||r.x>=e.tx+e.size||r.y>=e.ty+e.size||this.free(Math.floor(r.x),Math.floor(r.y),this.pass(r.o)))continue;let a=this.nearestFree(r.x,r.y,this.pass(r.o));r.x=a.x,r.y=a.y,r.path=null,r.px=-1}}canPlace(e,t,n,i){let s=Oe[t].size,r=this.map.size;for(let a=i;a<i+s;a++)for(let o=n;o<n+s;o++){if(o<1||a<1||o>=r-1||a>=r-1)return!1;let l=a*r+o,c=this.occ[l];if(this.map.terrain[l]||!this.explored[e][l])return!1;if(c){let h=t==="gate"?this.building(c):void 0;if(!h||h.t!=="wall"||h.o!==e)return!1}}return!0}command(e,t){let n=this.players[e];if(!n||!n.alive||this.winner>=0)return;if(n.rave&&t.c!=="resign")return;let i=(a)=>{if(!Array.isArray(a))return[];let o=[];for(let l of a.slice(0,120)){let c=this.unit(Number(l));if(c&&c.o===e&&!c.inside&&!o.includes(c))o.push(c)}return o},s=(a)=>{let o=this.building(Number(a));return o&&o.o===e?o:void 0},r=(a)=>typeof a==="number"&&Number.isFinite(a)?Math.max(1,Math.min(this.map.size-1.01,a)):this.map.size/2;switch(t.c){case"move":this.groupMove(i(t.ids),r(t.x),r(t.y),!t.force);break;case"retreat":{let a=i(t.ids);if(!a.length)break;let o=this.nearestOwn(e,a[0].x,a[0].y,(l)=>l.t==="tc");if(o){let l=Math.atan2(this.map.size/2-o.y,this.map.size/2-o.x);this.groupMove(a,o.x+Math.cos(l)*4.5,o.y+Math.sin(l)*4.5,!1)}break}case"target":this.orderTarget(e,i(t.ids),Number(t.id));break;case"job":{if(!["food","wood","gold"].includes(t.r))break;this.countWorkers();for(let a of i(t.ids))if(a.t==="villager")this.assignJob(a,t.r);break}case"place":{let a=Object.hasOwn(Oe,t.b)?Oe[t.b]:null,o=i(t.ids).filter((d)=>d.t==="villager"),l=Math.floor(Number(t.x)),c=Math.floor(Number(t.y));if(!a||!o.length||n.age<a.age||!Number.isFinite(l+c))break;if(!this.canPlace(e,t.b,l,c)){this.say(e,"warn","Hier ist kein Platz");break}if(a.size===1&&t.b==="wall"){this.layWall(e,o,[[l,c]]);break}let h=hn(t.b,n.mod,n.walls);if(!this.canPay(n,h)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,h);let u=this.putUp(t.b,e,l,c);for(let d of o)this.startBuild(d,u);break}case"wall":{let a=i(t.ids).filter((l)=>l.t==="villager"),o=[t.x0,t.y0,t.x1,t.y1].map((l)=>Math.floor(r(l)));this.layWall(e,a,mr(o[0],o[1],o[2],o[3]));break}case"ring":{let a=i(t.ids).filter((h)=>h.t==="villager"),o=a.length?this.nearestOwn(e,a[0].x,a[0].y,(h)=>h.t==="tc"&&h.prog>=1):null;if(!o)break;let{gates:l,walls:c}=No(o.x,o.y);this.layWall(e,a,c,l);break}case"eject":{let a=s(t.id);if(a){for(let o of this.units)if(o.inside===a.id)this.release(o)}break}case"hold":for(let a of i(t.ids))if(a.hold=!!t.on,a.hold&&a.order==="idle")a.hx=a.x,a.hy=a.y;break;case"trade":{if(t.r!=="food"&&t.r!=="wood"||!this.buildings.some((o)=>o.o===e&&o.t==="market"&&o.prog>=1))break;let a=this.rates[t.r];if(t.buy){let o=ko(a,n.mod);if(n.gold<o){this.say(e,"warn","Nicht genug Gold");break}n.gold-=o,n[t.r]+=as}else{if(n[t.r]<as){this.say(e,"warn","Nicht genug Rohstoffe");break}n[t.r]-=as,n.gold+=Fo(a,n.mod)}this.rates[t.r]=Math.max(25,Math.min(400,a*(t.buy?1.05:0.95)));break}case"train":{let a=s(t.id),o=Object.hasOwn(oe,t.u)?oe[t.u]:null;if(!a||!o||a.prog<1||!Is(a.t,n.faction).includes(t.u)||n.age<bi(t.u,n.faction)||a.queue.length>=10)break;let l=ti(t.u,n.mod);if(!this.canPay(n,l)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,l),a.queue.push({u:t.u,left:o.time,total:o.time});break}case"hero":{let a=s(t.id),o=Xt(n.faction)[t.n];if(!a||!o||a.t!=="tc"||a.prog<1||n.age<o.age||a.queue.length>=10)break;if(this.time<n.heroAt){this.say(e,"warn",`Neuer Held in ${Math.ceil(n.heroAt-this.time)} Sekunden`);break}if(this.heroOf(e)?.tier===t.n||this.buildings.some((c)=>c.o===e&&c.queue.some((h)=>h.hero!==void 0)))break;let l=vi(o);if(!this.canPay(n,l)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,l),a.queue.push({u:o.t,hero:t.n,left:oe[o.t].time,total:oe[o.t].time});break}case"power":this.usePower(n);break;case"tech":{let a=s(t.id),o=Object.hasOwn(cn,t.k)?cn[t.k]:null;if(!a||!o||a.prog<1||!o.at.includes(a.t))break;let l=o.levels[this.techLevel(n,t.k)];if(!l||n.age<l.age||this.researching(e,t.k))break;let c=rs(t.k,this.techLevel(n,t.k),n.mod);if(!this.canPay(n,c)){this.say(e,"warn","Nicht genug Rohstoffe");break}this.pay(n,c);let h=t.k==="age"?yr(n.age+1,n.faction):[];a.queue.push({tech:t.k,left:l.time,total:l.time,path:h.includes(t.path)?t.path:h[0]});break}case"cancel":{let a=s(t.id),o=a?.queue[Number(t.i)];if(!a||!o)break;a.queue.splice(Number(t.i),1),this.pay(n,o.hero!==void 0?vi(Xt(n.faction)[o.hero]):o.u?ti(o.u,n.mod):rs(o.tech,this.techLevel(n,o.tech),n.mod),-1);break}case"rally":{let a=s(t.id);if(!a||!Oe[a.t].trains)break;a.rally={x:r(t.x),y:r(t.y),n:Number(t.n)||0},a.rallyRes=null;break}case"rallyRes":{let a=s(t.id);if(a&&a.t==="tc")a.rallyRes=["food","wood","gold"].includes(t.r)?t.r:null,a.rally=null;break}case"auto":{let a=s(t.id);if(a)a.auto=t.u&&Is(a.t,n.faction).includes(t.u)?t.u:null;break}case"bell":this.ringBell(n);break;case"del":{let a=s(t.id);if(!a)break;if(a.prog<1)this.pay(n,hn(a.t,n.mod,n.walls),-1);else if(a.t==="tc"&&this.buildings.filter((o)=>o.o===e&&o.t==="tc").length<2)break;this.kill(a,-1);break}case"resign":this.defeat(n);break}}putUp(e,t,n,i){let s=Oe[e].size,r=this.map.size,a=!1;if(e==="gate")for(let l=i;l<i+s;l++)for(let c=n;c<n+s;c++){let h=this.building(this.occ[l*r+c]);if(h)a||=h.prog>=1,this.kill(h,-1,!0)}let o=this.addBuilding(e,t,n,i,0);if(a)this.shut(o,!0);return o}layWall(e,t,n,i=[]){let s=this.players[e],r=[];if(!t.length)return;let a=this.buildings.filter((h)=>h.o===e&&h.t==="wall").length,o=!1,l=!1,c=(h,u,d)=>{if(!this.canPlace(e,h,u,d)||h==="gate"&&this.building(this.occ[d*this.map.size+u])?.t==="gate")return;let f=hn(h,s.mod,s.walls);if(h==="wall"&&a>=Co){l=!0;return}if(!this.canPay(s,f)){o=!0;return}if(this.pay(s,f),h==="wall")a++;r.push(this.putUp(h,e,u,d))};for(let[h,u]of i)if(!o)c("gate",h,u);for(let[h,u]of n)if(!o&&!l)c("wall",h,u);if(l)this.say(e,"warn","Mehr Mauern gehen nicht");else if(o)this.say(e,"warn",r.length?`Rohstoffe reichen nur für ${r.length} Teile`:"Nicht genug Rohstoffe");else if(!r.length)this.say(e,"warn","Hier fehlt nichts mehr");for(let h of t){let u=this.nextSite(h,r);if(u)this.startBuild(h,u)}}nextSite(e,t){let n=new Set(this.units.filter((r)=>r!==e&&r.o===e.o&&r.order==="build").map((r)=>r.target)),i=null,s=1e9;for(let r of t){let a=Math.hypot(r.x-e.x,r.y-e.y)+(n.has(r.id)?40:0);if(a<s)s=a,i=r}return i}techLevel(e,t){return t==="age"?e.age-1:e[t]}researching(e,t){return this.buildings.some((n)=>n.o===e&&n.queue.some((i)=>i.tech===t))}setOrder(e,t,n=0){if(e.order=t,e.target=n,e.path=null,e.px=-1,e.stuck=0,e.tries=0,e.back=!1,e.breach=0,t!=="gather")e.job=null}groupMove(e,t,n,i){let s=[],r=this.pass(e[0]?.o??0),a=this.nearestFree(t,n,r),o=e.some((l)=>l.t!=="villager")?0.86:0.62;for(let l=0;s.length<e.length&&l<e.length*6+6;l++){let c=Math.sqrt(l)*o,h=l*2.39996,u=a.x+Math.cos(h)*c,d=a.y+Math.sin(h)*c;if(this.free(Math.floor(u),Math.floor(d),r)&&this.finder.clear(a.x,a.y,u,d,r))s.push({x:u,y:d})}e.sort((l,c)=>Math.hypot(l.x-t,l.y-n)-Math.hypot(c.x-t,c.y-n)),e.forEach((l,c)=>{let h=s[c]??a;this.setOrder(l,i&&oe[l.t].military&&l.t!=="scout"?"amove":"move"),l.gx=l.hx=h.x,l.gy=l.hy=h.y})}orderTarget(e,t,n){let i=this.ents.get(n);if(!i)return;if(i.k===3){this.groupMove(t,i.x,i.y,!1);return}if(i.k===2){let s=ss[i.t].kind;this.countWorkers();for(let a of t){if(a.t!=="villager")continue;let o=this.slots(i)>i.workers?i:this.findNode(s,i.x,i.y,9,e)??i;o.workers++,this.setOrder(a,"gather",o.id),a.job=s}let r=t.filter((a)=>a.t!=="villager");if(r.length)this.groupMove(r,i.x,i.y,!0);return}if(this.calm&&i.o>=0&&!this.ally(e,i.o))this.say(e,"warn","Noch herrscht Frieden");if(this.enemy(e,i.o)){for(let s of t)this.setOrder(s,"attack",n);return}if(i.k===1&&this.ally(e,i.o)&&(i.t==="market"||i.t==="tc")&&i.prog>=1){for(let s of t)if(s.t==="trader")this.startTrade(s,i)}if(i.k===1&&i.o===e){let s=[],r=i.prog>=1&&!!Oe[i.t].hold;for(let a of t){if(a.t==="trader"&&a.order==="trade")continue;if(r&&a.t!=="villager"&&this.fits(a)){this.setOrder(a,"shelter",i.id),a.saved=0,a.savedJob=null;continue}if(a.t!=="villager"){s.push(a);continue}if(i.prog<1||i.hp<i.mhp)this.startBuild(a,i);else if(i.t==="farm")this.setOrder(a,"gather",i.workers?this.findFarm(a)?.id??i.id:i.id),a.job="food",i.workers++;else if(Oe[i.t].drop&&a.carry>0){let o=a.job??a.ck,l=a.target;this.setOrder(a,"gather",l),a.job=o,a.back=!0}else s.push(a)}if(s.length)this.groupMove(s,i.x,i.y,!0);return}this.groupMove(t.filter((s)=>s.order!=="trade"),i.x,i.y,!0)}fits(e){return!oe[e.t].siege&&e.t!=="elephant"&&e.t!=="trader"}startTrade(e,t){let n=this.buildings.filter((s)=>s.prog>=1&&(s.t==="market"||s.t==="tc")&&this.ally(e.o,s.o)),i=this.building(e.home);if(!i||i.prog<1)i=this.nearestOwn(e.o,e.x,e.y,(s)=>s.t==="market"&&s.prog>=1)??void 0;if(t&&t===i)return;if(!t&&i){let s=i;t=n.filter((r)=>r!==s).sort((r,a)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(r.x-s.x,r.y-s.y))[0]}this.setOrder(e,i&&t?"trade":"idle",t?.id??0),e.home=i?.id??0,e.carry=0,e.hx=e.x,e.hy=e.y}stepTrade(e){let t=this.building(e.target),n=this.building(e.home);if(!t||!n){this.startTrade(e);return}let i=e.back?n:t;if(!this.arrive(e,i))return;if(e.path=null,e.px=-1,!e.back){e.back=!0,e.carry=Do,e.ck="gold";return}let s=Math.hypot(t.x-n.x,t.y-n.y),r=s*(0.5+s/80)*1.3*this.eco*this.players[e.o].mod.trade,a=this.players[e.o];a.gold+=r,a.stats.gathered+=r,e.back=!1,e.carry=0,this.say(e.o,"earn",Math.round(r),n.x,n.y)}startBuild(e,t){let n=e.job??e.savedJob,i=e.order==="gather"?e.target:e.saved;this.setOrder(e,"build",t.id),e.savedJob=n,e.saved=i}ringBell(e){if(e.bell=!e.bell,e.bell){for(let t of this.units)if(t.o===e.i&&t.t==="villager"&&!t.inside){t.saved=t.order==="gather"?t.target:0,t.savedJob=t.job??(t.order==="build"?t.savedJob:null);let n=this.nearestOwn(e.i,t.x,t.y,(i)=>i.t==="tc"&&i.prog>=1);if(n){let{saved:i,savedJob:s}=t;this.setOrder(t,"shelter",n.id),t.saved=i,t.savedJob=s}}}else for(let t of this.units)if(t.o===e.i&&t.t==="villager"&&(t.inside||t.order==="shelter"))this.release(t);this.say(e.i,"bell",e.bell?1:0)}release(e){if(e.inside){e.inside=0;let i=this.rand()*6.28,s=this.nearestFree(e.x+Math.cos(i)*0.3,e.y+Math.sin(i)*0.3,this.pass(e.o));e.x=s.x,e.y=s.y}let{saved:t,savedJob:n}=e;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,n)e.order="gather",e.job=n,e.target=t,e.back=e.carry>0}slots(e){return e.k===1?1:e.t==="tree"?2:e.t==="bush"?4:5}countWorkers(){for(let e of this.nodes)e.workers=0;for(let e of this.buildings)e.workers=0,e.held=0;for(let e of this.units){if(e.inside){let n=this.building(e.inside);if(n)n.held++;continue}if(e.order!=="gather"||!e.target)continue;let t=this.ents.get(e.target);if(t&&(t.k===1||t.k===2))t.workers++}}findNode(e,t,n,i,s){let r=null,a=i,o=this.map.size,l=this.explored[s];for(let c of this.nodes){if(ss[c.t].kind!==e||c.workers>=this.slots(c))continue;let h=Math.hypot(c.x-t,c.y-n);if(h>=a||!l[c.ty*o+c.tx])continue;if(!this.free(c.tx+1,c.ty)&&!this.free(c.tx-1,c.ty)&&!this.free(c.tx,c.ty+1)&&!this.free(c.tx,c.ty-1))continue;a=h,r=c}return r}findFarm(e){let t=null,n=30;for(let i of this.buildings){if(i.o!==e.o||i.t!=="farm"||i.prog<1||i.workers>0)continue;let s=Math.hypot(i.x-e.x,i.y-e.y);if(s<n)n=s,t=i}return t}nearestOwn(e,t,n,i){let s=null,r=1e9;for(let a of this.buildings){if(a.o!==e||!i(a))continue;let o=Math.hypot(a.x-t,a.y-n)-a.size/2;if(o<r)r=o,s=a}return s}assignJob(e,t){let n=this.nearestOwn(e.o,e.x,e.y,(o)=>!!Oe[o.t].drop&&o.prog>=1),i=null,s=1e9;for(let o of this.buildings){if(o.o!==e.o||!Oe[o.t].drop||o.prog<1)continue;let l=this.findNode(t,o.x,o.y,16,e.o);if(!l)continue;let c=Math.hypot(l.x-o.x,l.y-o.y)*2+Math.hypot(l.x-e.x,l.y-e.y)*0.5;if(c<s)s=c,i=l}if(t==="food"){let o=this.findFarm(e);if(o&&(!i||s>26))i=o}if(i??=this.findNode(t,n?.x??e.x,n?.y??e.y,60,e.o),!i)return!1;let{carry:r,ck:a}=e;return this.setOrder(e,"gather",i.id),e.job=t,e.back=r>=Do*0.5&&a!==t,i.workers++,!0}rebucket(){for(let e of this.cells)e.length=0;for(let e of this.units)if(!e.inside)this.cells[(e.y/ir|0)*this.cw+(e.x/ir|0)].push(e)}near(e,t,n,i){let s=Math.max(0,(e-n)/ir|0),r=Math.min(this.cw-1,(e+n)/ir|0),a=Math.max(0,(t-n)/ir|0),o=Math.min(this.cw-1,(t+n)/ir|0);for(let l=a;l<=o;l++)for(let c=s;c<=r;c++)for(let h of this.cells[l*this.cw+c])i(h)}acquire(e,t){let n=null,i=1e9,s=!!oe[e.t].siege,r=e.t==="ram",a=this.vis[e.o],o=this.map.size;this.near(e.x,e.y,t,(l)=>{if(r||!this.enemy(e.o,l.o)||l.hp<=0)return;let c=Math.hypot(l.x-e.x,l.y-e.y);if(c>t||!a[(l.y|0)*o+(l.x|0)])return;let h=c+(oe[l.t].military?0:1.5)+(s?5:0)-(oe[e.t].bonus[l.t]??1)*0.6;if(h<i)i=h,n=l});for(let l of this.buildings){let c=l.t==="wall"||l.t==="gate";if(!this.enemy(e.o,l.o)||c&&!s)continue;let h=this.gap(e,l);if(h>t)continue;let u=h+(s?0:7)+(c?6:l.t==="farm"?5:l.t==="castle"||l.t==="tower"||l.t==="tc"||l.t==="wonder"?-1:0);if(u<i)i=u,n=l}return n}walk(e,t,n,i,s){if(e.anim=1,!e.path||Math.abs(e.px-n)>0.9||Math.abs(e.py-i)>0.9)if(this.pathBudget<=0||this.finder.work>9000){if(!e.path)return!1}else{this.pathBudget--,e.px=n,e.py=i,e.seen=this.built;let c=this.pass(e.o);if(s&&this.finder.clear(e.x,e.y,n,i,c))e.path=[{x:n,y:i}];else{if(e.path=this.finder.find(Math.floor(e.x),Math.floor(e.y),t,c),this.finder.failed&&oe[e.t].military&&e.t!=="scout"&&(e.order==="amove"||e.order==="attack")&&!this.calm){let h=this.finder.breach(Math.floor(e.x),Math.floor(e.y),t,c),u=h>=0?this.building(this.occ[h]):void 0;if(u&&this.enemy(e.o,u.o))return e.breach=u.id,e.path=null,!1}if(s&&e.path.length){let h=e.path[e.path.length-1];if(Math.floor(h.x)===Math.floor(n)&&Math.floor(h.y)===Math.floor(i))h.x=n,h.y=i}}}if(!e.path)return!1;let r=this.players[e.o],a=this.pass(e.o),o=this.free(Math.floor(e.x),Math.floor(e.y),a),l=oe[e.t].speed*this.mv*xi*(e.t==="villager"?1+r.tools*0.04+r.cart*0.06:oe[e.t].mounted?1+r.horses*0.06:1)*(oe[e.t].military?r.mod.march:1)*(e.aura&Vn.speed.bit?1.18:1)*(e.rage>this.time?1.35:1)*(e.weak>this.time?0.65:1);while(l>0&&e.path.length){let c=e.path[0],h=c.x-e.x,u=c.y-e.y,d=Math.hypot(h,u);if(d>0.02)e.dir=Math.atan2(u,h);let f=d<=l?1:l/d,g=e.x+h*f,x=e.y+u*f;if(o&&e.seen!==this.built&&!this.free(Math.floor(g),Math.floor(x),a))return e.path=null,!1;if(e.x=g,e.y=x,f===1)l-=d,e.path.shift();else l=0}if(++e.stuck>=12){let c=Math.hypot(e.x-e.lx,e.y-e.ly);if(e.lx=e.x,e.ly=e.y,e.stuck=0,c<0.25&&e.path.length){if(e.path=null,++e.tries>3)return e.tries=0,!0}else e.tries=0}if(e.path&&e.path.length===0)return e.path=null,!0;return!1}walkTo(e,t){if(t.k===1||t.k===2){let s=t.k===1?t.size:1,r=t.k===1&&Oe[t.t].walkable?0:1;return this.walk(e,{x0:t.tx-r,y0:t.ty-r,x1:t.tx+s-1+r,y1:t.ty+s-1+r},t.x,t.y,!1)}let n=Math.floor(t.x),i=Math.floor(t.y);return this.walk(e,{x0:n,y0:i,x1:n,y1:i},t.x,t.y,!0)}arrive(e,t){return this.gap(e,t)<=dd||this.walkTo(e,t)&&this.gap(e,t)<=1.45}separate(){for(let e of this.units){if(e.inside||e.anim!==1&&e.anim!==0&&e.t==="villager")continue;let t=0,n=0,i=oe[e.t].siege||e.t==="elephant"||e.t==="trader"?0.98:oe[e.t].mounted?0.8:e.t==="villager"?0.58:0.82;if(this.near(e.x,e.y,1,(f)=>{if(f===e||e.order==="gather"&&f.order==="gather")return;let g=e.x-f.x,x=e.y-f.y,m=Math.hypot(g,x);if(m>=i)return;if(m<0.01)g=e.id*7%5-2.1,x=e.id*3%5-2.1,m=Math.hypot(g,x);let p=(i-m)*0.28;t+=g/m*p,n+=x/m*p}),!t&&!n)continue;let s=Math.hypot(t,n),r=Math.min(s,0.16)/s,a=e.x+t*r,o=e.y+n*r,l=this.pass(e.o),c=Math.floor(e.x),h=Math.floor(e.y),u=Math.floor(a),d=Math.floor(o);if(this.free(u,d,l)&&(c===u||h===d||this.free(c,d,l)&&this.free(u,h,l)))e.x=a,e.y=o}}hurt(e,t,n){if(e.k===2||e.k===3||e.hp<=0)return;if(n>=0&&n!==e.o&&this.time<this.truce)return;let i=this.players[e.o];if(e.hp-=t,this.time-i.hurtAt>14&&n>=0)this.say(e.o,"alarm",Math.round(e.x),Math.round(e.y),e.k===0&&oe[e.t].military?1:0);if(n>=0)i.hurtAt=this.time;if(e.hp<=0)this.kill(e,n)}heroOf(e){return this.units.find((t)=>t.o===e&&t.tier>=0&&t.hp>0)}heroDef(e){return Xt(this.players[e.o].faction)[e.tier]}enthrone(e,t){let n=this.players[e.o],i=this.heroOf(e.o),s=Xt(n.faction)[t];if(i)this.kill(i,-1,!0);this.spawn(e,s.t,t),n.powerAt=this.time+(s.power==="peace"?Nn.first:8),this.say(-1,"hero",e.o,t,e.x,e.y)}inspire(){for(let e of this.units)e.aura=0;for(let e of this.units){if(e.tier<0||e.inside||e.hp<=0||this.players[e.o].rave)continue;let t=this.heroDef(e).aura,n=Vn[t].bit;this.near(e.x,e.y,Dc,(i)=>{if(!this.enemy(e.o,i.o)&&(oe[i.t].military||t==="wealth")&&Math.hypot(i.x-e.x,i.y-e.y)<=Dc)i.aura|=n})}for(let e of this.units)if(e.aura&Vn.regen.bit&&e.hp>0&&e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+0.75+e.mhp*0.004)}powerWorth(e){let t=this.players[e],n=this.heroOf(e);if(!n||n.inside||this.time<t.powerAt)return!1;let i=0,s=0;this.near(n.x,n.y,xr,(a)=>{if(this.enemy(e,a.o)){if(oe[a.t].military)i++}else if(a.hp<a.mhp*0.6)s++});let r=this.heroDef(n).power;if(r==="peace")return!this.calm&&!t.finale&&(t.candles<Nn.candles-1||t.age>=Nn.age);return r==="riches"||r==="gadget"||(r==="heal"?s>=3:i>=4)}worldPeace(e,t){if(this.calm){this.say(e.i,"warn","Es herrscht schon Frieden");return}if(e.finale)return;if(e.candles>=Nn.candles-1&&e.age<Nn.age){this.say(e.i,"warn",`Die vierte Kerze brennt erst ab der ${Qt[Nn.age]}`);return}e.candles++,e.powerAt=this.time+Nn.every;for(let n of this.buildings)n.burn=0;this.flames.length=0;for(let n of this.units)if(n.burn=0,!this.enemy(e.i,n.o))n.hp=n.mhp;if(e.candles>=Nn.candles){e.finale=Nn.finale,this.say(-1,"finale",e.i,t.x,t.y);return}this.truce=this.time+br.peace.sec,this.shots.length=0,this.say(-1,"truce",e.i,t.x,t.y,e.candles);for(let n of this.players){if(!n.alive||n.rave)continue;let i=this.units.filter((r)=>r.o===n.i&&!r.inside&&oe[r.t].military&&r!==t);for(let r of i)if(r.target=0,r.breach=0,r.order==="attack"||r.order==="amove")this.setOrder(r,"idle"),r.hx=r.x,r.hy=r.y;let s=i.filter((r)=>{let a=this.nearestOwn(n.i,r.x,r.y,(o)=>o.t==="tc");return a&&Math.hypot(a.x-r.x,a.y-r.y)>12});for(let r of this.buildings)if(r.o===n.i&&r.t==="tc"){let a=s.filter((l)=>this.nearestOwn(n.i,l.x,l.y,(c)=>c.t==="tc")===r),o=Math.atan2(this.map.size/2-r.y,this.map.size/2-r.x);if(a.length)this.groupMove(a,r.x+Math.cos(o)*5,r.y+Math.sin(o)*5,!1)}}}advent(){for(let e of this.players){if(!e.finale||!e.alive)continue;let t=this.heroOf(e.i);if(!t||this.heroDef(t).power!=="peace"){e.finale=0,e.candles=Math.min(e.candles,Nn.candles-1);continue}if(t.inside)continue;if(e.finale=Math.max(0,e.finale-xi),!e.finale)this.win(e.team,`${e.name} bringt mit Friederike Frieden auf Erden`)}}usePower(e){let t=this.heroOf(e.i);if(!t||t.inside||t.stun>this.time)return;if(this.time<e.powerAt){this.say(e.i,"warn",`Bereit in ${Math.ceil(e.powerAt-this.time)} Sekunden`);return}let n=this.heroDef(t).power,i=this.time+br[n].sec,s=vr(this.heroDef(t))*this.might(e.i),r=[],a=[];this.near(t.x,t.y,xr,(l)=>{if(l.hp<=0||l.inside||Math.hypot(l.x-t.x,l.y-t.y)>xr)return;if(this.enemy(e.i,l.o))a.push(l);else r.push(l)});let o=["arrows","quake","fear","chaos","word","flurry"].includes(n);if(n==="peace"){this.worldPeace(e,t);return}if(o&&!a.length){this.say(e.i,"warn","Kein Feind in der Nähe");return}if(o&&this.calm){this.say(e.i,"warn","Es herrscht noch Frieden");return}if(n==="gadget"&&(this.units.filter((l)=>l.o===e.i&&oe[l.t].siege).length>=3||e.pop+2>e.cap)){this.say(e.i,"warn","Kein Platz für noch eine Maschine");return}if(e.powerAt=this.time+_f,this.events.push({to:-1,see:!0,d:["power",e.i,t.x,t.y,n,t.tier,n==="word"?Uc[Math.floor(this.rand()*Uc.length)]:""]}),n==="rally")for(let l of r)l.rage=i;else if(n==="shield")for(let l of r)l.ward=i;else if(n==="heal")for(let l of r)l.hp=Math.min(l.mhp,l.hp+l.mhp*0.5),l.burn=0;else if(n==="plan")for(let l of r)l.rage=i,l.ward=i;else if(n==="chaos"){for(let l of a)if(!oe[l.t].siege)l.daze=i,l.path=null,l.px=-1}else if(n==="word"){for(let l of a)if(!oe[l.t].siege)l.stun=i}else if(n==="riches"){let l=45+15*e.age;e.food+=l,e.wood+=l,e.gold+=l,this.say(e.i,"news",`Julia lässt es regnen: je ${l} Nahrung, Holz und Gold`)}else if(n==="gadget"){let l=this.addUnit(e.age>=4?"catapult":"ram",e.i,t.x+1.4,t.y);e.pop+=oe[l.t].pop,this.say(e.i,"news","Läuft! Christoph hat eine Maschine zusammengeschraubt")}else if(n==="flurry"){for(let l of a.slice(0,10))this.hurt(l,30*s,e.i);t.rage=i}else if(n==="fear")for(let l of a)l.weak=i;else if(n==="quake")for(let l of a){if(Math.hypot(l.x-t.x,l.y-t.y)>5)continue;if(!oe[l.t].siege)l.stun=i;this.hurt(l,24*s,e.i)}else for(let l=0;l<26;l++){let c=a[l%a.length],h=0.5+l*0.05,u=c.x+(this.rand()-0.5)*1.6,d=c.y+(this.rand()-0.5)*1.6;this.shots.push({at:this.time+h,from:t.id,o:e.i,ut:"heroBow",target:c.id,x:c.x,y:c.y,dmg:15*vr(this.heroDef(t)),splash:0,burn:e.fire?pr.arrow:0}),this.events.push({to:-1,see:!0,d:["shot",t.x+(this.rand()-0.5)*4,t.y+(this.rand()-0.5)*4,u,d,e.fire?Cs.fire:0,h]})}}zeal(e,t){return(e.tier<0?1:vr(this.heroDef(e)))*(e.aura&Vn.dmg.bit?1.15:1)*(e.rage>this.time?1.4:1)*(e.weak>this.time?0.5:1)*(t.k===1&&e.aura&Vn.siege.bit?1.3:1)}strike(e,t,n,i){let s=this.players[t],r=n;if(e!=="building"){let a=oe[e];r*=this.might(t)*(1+0.14*s.weapons)*(a.projectile==="arrow"?1+0.08*s.arrows:1)*(a.siege?1+0.3*s.siege:1),r*=Uo(s.mod,"dmg",e)*(s.sparta&&e==="spear"?Pc:1),r*=i.k===1?a.bonus.building??1:i.k===0?a.bonus[i.t]??(e==="ram"?0.2:1):1}if(i.k===0){let a=oe[i.t];if(r-=e==="building"||oe[e].projectile==="arrow"?a.pierce:a.armor,a.military)r*=1-0.1*this.players[i.o].armor;r*=(i.aura&Vn.ward.bit?0.85:1)*(i.ward>this.time?0.5:1)}return Math.max(1,r)}shoot(e,t,n,i,s){let r=this.players[t.o],a=e!=="building"&&oe[e].projectile==="boulder",o=a?r.blaze>0:r.fire>0&&e!=="skirm",l=Math.hypot(n.x-t.x,n.y-t.y),c=a?0.5+l*0.11:0.12+l*0.055;this.shots.push({at:this.time+c,from:t.id,o:t.o,ut:e,target:n.id,x:n.x,y:n.y,dmg:i,splash:s,burn:o?a?pr.boulder:pr.arrow:0}),this.events.push({to:-1,see:!0,d:["shot",t.x,t.y,n.x,n.y,(a?Cs.stone:0)+(o?Cs.fire:0),c]})}hail(e,t,n){let i=this.players[e.o].volley;if(i&&t.k===0)this.near(t.x,t.y,3,(s)=>{if(!i||s===t||s.hp<=0||!this.enemy(e.o,s.o)||Math.hypot(s.x-t.x,s.y-t.y)>3)return;i--,this.shoot(e.t,e,s,n*0.6,0)})}ignite(e,t,n){if(e.k!==0&&e.k!==1)return;if(e.k===1&&(e.t==="wonder"||e.prog<0.1))return;e.burn=Math.max(e.burn,n),e.burnBy=t}smoulder(){this.flames=this.flames.filter((t)=>t.until>this.time);for(let t of this.flames)this.near(t.x,t.y,t.r,(n)=>{if(this.enemy(t.o,n.o)&&n.hp>0&&Math.hypot(n.x-t.x,n.y-t.y)<=t.r)this.hurt(n,ga.ground*0.5,t.o)});for(let t of[...this.units])if(t.burn>0&&t.hp>0){if(t.burn-=0.5,!t.inside)this.hurt(t,ga.unit*0.5,t.burnBy)}for(let t of[...this.buildings])if(t.burn>0&&t.hp>0){if(this.players[t.o].rave){t.burn-=0.5;continue}t.burn-=0.5;let n=this.players[t.o],i=t.t==="castle"||(t.t==="tower"?n.towers>0:(t.t==="wall"||t.t==="gate")&&n.walls>0);this.hurt(t,(i?ga.stone:ga.building)*this.might(t.burnBy)*0.5,t.burnBy)}}fight(e,t){let n=oe[e.t],i=this.gap(e,t),s=n.projectile?this.reach(e.t,e.o):0.85+n.range;if(i<=s){if(e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=6,e.cd<=0){let r=n.atk*this.zeal(e,t);if(e.cd=n.cd*(e.aura&Vn.rate.bit?0.87:1),n.projectile){if(this.shoot(e.t,e,t,r,n.splash??0),n.projectile==="arrow")this.hail(e,t,r)}else{if(n.splash&&t.k===0)this.near(t.x,t.y,n.splash,(a)=>{if(a!==t&&a.hp>0&&this.enemy(e.o,a.o)&&Math.hypot(a.x-t.x,a.y-t.y)<=n.splash)this.hurt(a,this.strike(e.t,e.o,r*0.5,a),e.o)});this.hurt(t,this.strike(e.t,e.o,r,t),e.o)}}}else if(this.walkTo(e,t)&&this.gap(e,t)>s+0.6){if(e.breach===t.id){e.breach=0;return}if(e.order==="attack")this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;else e.target=0}}kill(e,t,n=!1){if(!this.ents.has(e.id))return;e.hp=0,this.ents.delete(e.id);let i=this.players[e.o];if(t>=0&&t!==e.o)this.players[t].stats.kills++,i.stats.lost++;if(e.k===0){if(this.units.splice(this.units.indexOf(e),1),this.events.push({to:-1,see:!0,d:["die",e.t,e.x,e.y,e.o]}),e.tier>=0&&!n&&i.alive){if(i.heroAt=this.time+Mf,this.heroDef(e).power==="peace"&&i.candles)i.candles--,i.finale=0,this.say(-1,"news","Eine Adventskerze erlischt");this.say(-1,"news",`${this.heroDef(e).name} ist gefallen!`)}return}this.buildings.splice(this.buildings.indexOf(e),1);let s=this.map.size;for(let r=e.ty;r<e.ty+e.size;r++)for(let a=e.tx;a<e.tx+e.size;a++)if(this.occ[r*s+a]===e.id)this.occ[r*s+a]=0,this.block[r*s+a]=0;for(let r of e.queue)this.pay(i,r.hero!==void 0?vi(Xt(i.faction)[r.hero]):r.u?ti(r.u,i.mod):rs(r.tech,this.techLevel(i,r.tech),i.mod),-1);for(let r of this.units)if(r.inside===e.id)this.release(r);if(!n)this.events.push({to:-1,see:!0,d:["fall",e.t,e.x,e.y,e.size]});if(e.t==="wonder"&&e.prog>=1)this.say(-1,"news",`Der Weihnachtsbaum von ${i.name} ist gefallen!`);if(e.t==="tc"&&i.alive&&!this.buildings.some((r)=>r.o===e.o&&r.t==="tc"&&r.prog>=1))this.defeat(i,t)}defeat(e,t=-1){if(!e.alive)return;e.alive=!1,this.say(-1,"news",e.rave?`${e.name} hat sein Dorf in Grund und Boden gefeiert`:t>=0?`${this.players[t].name} hat ${e.name} besiegt!`:`${e.name} hat aufgegeben`),this.say(e.i,"lost",0);for(let i of[...this.units,...this.buildings])if(i.o===e.i)this.kill(i,-1);let n=new Set(this.players.filter((i)=>i.alive).map((i)=>i.team));if(n.size<=1)this.win([...n][0]??e.team,e.rave?`${e.name} hat sein Dorf in Grund und Boden gefeiert`:"Alle gegnerischen Rathäuser sind gefallen")}win(e,t){if(this.winner>=0)return;this.winner=e,this.winReason=t,this.say(-1,"win",e,t)}posts=new Map;startSparta(e,t){e.sparta=!0,e.bell=!1;for(let n of this.buildings)if(n.o===e.i){if(n.rallyRes=null,n.auto&&!oe[n.auto].siege)n.auto=null}for(let n of this.units)if(n.o===e.i&&!oe[n.t].siege&&!Fc(n.t)){if(n.inside&&n.t==="villager")this.release(n);if(n.t="spear",n.carry=0,n.job=null,n.savedJob=null,n.hold=!1,n.hp=n.mhp=this.unitHp("spear",e.i),!n.inside)this.setOrder(n,"idle"),n.hx=n.x,n.hy=n.y}this.muster(e),this.say(-1,"news",`${e.name} hat aus allen Bewohnern Krieger gemacht`),this.say(-1,"sparta",e.i,t.x,t.y)}muster(e){let t=this.units.filter((i)=>i.o===e.i&&i.t==="spear"&&i.order==="idle"&&!i.inside&&!i.target&&!i.hold);for(let i of[...this.posts.keys()]){let s=this.unit(i);if(!s||s.o===e.i&&!t.includes(s))this.posts.delete(i)}let n=new Set(t);for(let i of t){if(!n.has(i))continue;let s=[...n].filter((h)=>Math.hypot(h.x-i.x,h.y-i.y)<9).sort((h,u)=>Math.hypot(h.x-i.x,h.y-i.y)-Math.hypot(u.x-i.x,u.y-i.y)),r=s.length>=5&&this.rand()<0.6,a=r?Math.min(6+Math.floor(this.rand()*7),s.length):Math.min(this.rand()<0.65?2:3,s.length),o=s.slice(0,a),l=o.reduce((h,u)=>h+u.x,0)/a,c=o.reduce((h,u)=>h+u.y,0)/a;for(let h of o)n.delete(h);if(r){let h=Math.ceil(a/2),u=Math.atan2(this.map.size/2-c,this.map.size/2-l)+(this.rand()-0.5)*0.7,d=Math.cos(u),f=Math.sin(u),g=this.nearestFree(l+d*0.5,c+f*0.5,this.pass(e.i));o.forEach((x,m)=>{let p=Math.floor(m/h),b=Math.min(h,a-p*h),v=(m%h-(b-1)/2)*0.86,_=-p*0.95,E=this.nearestFree(g.x+d*_-f*v,g.y+f*_+d*v,this.pass(e.i));this.posts.set(x.id,{x:E.x,y:E.y,dir:u,anim:p?10:9,mate:0,since:this.time})})}else if(a>1)o.forEach((h,u)=>{let d=u/a*6.283+h.id,f=this.nearestFree(l+Math.cos(d)*0.62,c+Math.sin(d)*0.62,this.pass(e.i));this.posts.set(h.id,{x:f.x,y:f.y,dir:d+Math.PI,anim:12,mate:u+1,since:this.time})});else this.posts.set(i.id,{x:i.x,y:i.y,dir:i.dir,anim:12,mate:1,since:this.time})}}laconic(e){let t=this.posts.get(e.id);if(!t)return;if(e.hx=t.x,e.hy=t.y,Math.hypot(e.x-t.x,e.y-t.y)>0.28&&this.time-t.since<6){if(!this.walk(e,{x0:t.x|0,y0:t.y|0,x1:t.x|0,y1:t.y|0},t.x,t.y,!0))return}e.path=null,e.dir=t.dir;let n=(this.time-t.since)%6;e.anim=t.mate?Math.floor((this.time-t.since)/2.4)%3===t.mate-1?11:12:n>4.1?11:t.anim}guests=new Map;doom=new Map;startRave(e){e.rave=this.time,e.bell=!1;let t=this.buildings.filter((r)=>r.o===e.i);for(let r of t)r.queue.length=0,r.auto=null,r.rally=null,r.rallyRes=null;for(let r of this.units)if(r.o===e.i){if(r.inside)this.release(r);r.carry=0,r.back=!1,this.setOrder(r,"idle")}let n=t.filter((r)=>r.t==="tc"),i=t.filter((r)=>r.t!=="tc").sort((r,a)=>r.id*7919%101-a.id*7919%101);i.forEach((r,a)=>this.doom.set(r.id,e.rave+is*(0.2+0.68*((a+1)/i.length)))),n.forEach((r,a)=>this.doom.set(r.id,e.rave+is*(1-0.04*a)));let s=n[0]??t[0];this.say(-1,"news",`Aus dem Dorf von ${e.name} dröhnt plötzlich Musik`),this.say(-1,"rave",e.i,s?.x??this.map.size/2,s?.y??this.map.size/2)}feast(e){let t=this.players[e.o];e.anim=0;let n=this.guests.get(e.id);if(!n||this.time>n.until){let i=(this.time-t.rave)/is,s=this.rand(),r=this.nearestOwn(e.o,e.x,e.y,(o)=>o.t==="tc"),a=!n?"dance":s<0.2+i*0.35?"wreck":s<0.72?"dance":s<0.86?"trip":"roam";if(n={act:a,until:this.time+9+this.rand()*9,target:0},this.guests.set(e.id,n),e.path=null,e.px=-1,e.cd=0,a==="wreck"){let o=this.buildings.filter((l)=>l.o===e.o).sort((l,c)=>(this.doom.get(l.id)??1e9)-(this.doom.get(c.id)??1e9));n.target=o[Math.floor(this.rand()*Math.min(5,o.length))]?.id??0,n.until+=6}else if(a!=="trip"&&r){let o=this.rand()*6.28,l=a==="dance"?r.size/2+0.8+this.rand()*3.4:7+this.rand()*7,c=this.nearestFree(Math.max(2,Math.min(this.map.size-2,r.x+Math.cos(o)*l)),Math.max(2,Math.min(this.map.size-2,r.y+Math.sin(o)*l)),this.pass(e.o));e.gx=c.x,e.gy=c.y}else e.gx=e.x,e.gy=e.y}if(n.act==="trip"){e.anim=8,e.dir+=0.05;return}if(n.act==="wreck"){let i=this.building(n.target);if(!i){n.until=0;return}if(this.arrive(e,i))e.path=null,e.px=-1,e.anim=6,e.dir=Math.atan2(i.y-e.y,i.x-e.x);return}if(n.target||Math.hypot(e.x-e.gx,e.y-e.gy)<0.6||this.walk(e,this.spot(e),e.gx,e.gy,!0))if(n.target=1,e.path=null,n.act==="roam")n.until=0;else e.anim=7,e.dir+=Math.sin(this.time*1.1+e.id)*0.09}crumble(e){let t=this.players[e.o],n=this.doom.get(e.id)??t.rave+is*0.5,i=t.rave+6;if(this.tick%5)return;let s=Math.max(0,(n-this.time)/Math.max(1,n-i));if(s<0.42&&e.t!=="farm"&&e.t!=="wall")e.burn=2,e.burnBy=e.o;let r=e.hp-e.mhp*Math.min(1,s);if(r>0)this.hurt(e,r+(s?0:1),-1)}stepUnit(e){if(e.cd>0)e.cd-=xi*this.mv;if(this.players[e.o].rave){this.feast(e);return}if(e.stun>this.time){e.anim=0;return}if(e.daze>this.time){if(this.tick%12===e.id%12||!e.path){let n=this.nearestFree(Math.max(2,Math.min(this.map.size-2,e.x+(this.rand()-0.5)*7)),Math.max(2,Math.min(this.map.size-2,e.y+(this.rand()-0.5)*7)),this.pass(e.o));e.hx=n.x,e.hy=n.y,e.path=null,e.px=-1}this.walk(e,{x0:e.hx|0,y0:e.hy|0,x1:e.hx|0,y1:e.hy|0},e.hx,e.hy,!0);return}if(e.inside){if(e.hp<e.mhp)e.hp=Math.min(e.mhp,e.hp+e.mhp*0.015*xi);return}let t=oe[e.t];if(e.anim=0,e.breach){let n=this.building(e.breach);if(!n||!this.enemy(e.o,n.o)||e.order!=="amove"&&e.order!=="attack")e.breach=0,e.path=null,e.px=-1;else{if(e.order==="amove"&&(this.tick+e.id)%4===0){let s=this.acquire(e,t.projectile?this.reach(e.t,e.o):2.2);e.target=s?.k===0?s.id:0}let i=e.order==="amove"&&e.target?this.unit(e.target):void 0;this.fight(e,i&&this.gap(e,i)<=(t.projectile?this.reach(e.t,e.o):0.85+t.range)?i:n);return}}switch(e.order){case"move":if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break;case"amove":{if((this.tick+e.id)%4===0||e.target&&!this.ents.has(e.target))e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0;if(n)this.fight(e,n);else if(this.walk(e,this.spot(e),e.gx,e.gy,!0))this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;break}case"attack":{let n=this.ents.get(e.target),i=n&&(n.k===1||this.vis[e.o][(n.y|0)*this.map.size+(n.x|0)]);if(n&&i)this.fight(e,n);else this.setOrder(e,t.military?"amove":"idle"),e.gx=e.hx=e.x,e.gy=e.hy=e.y;break}case"idle":{if(e.t==="healer"){this.stepHeal(e);break}if(!t.military||e.t==="scout")break;if((this.tick+e.id)%5===0)e.target=this.acquire(e,t.sight-1)?.id??0;let n=e.target?this.ents.get(e.target):void 0;if(!n&&this.players[e.o].sparta&&e.t==="spear"&&!e.hold){this.laconic(e);break}let i=Math.hypot(e.x-e.hx,e.y-e.hy);if(n&&e.hold&&this.gap(e,n)>(t.projectile?this.reach(e.t,e.o):0.85+t.range)){e.target=0;break}if(n&&i<11)this.fight(e,n);else if(i>1.6){let{hx:s,hy:r}=e;this.setOrder(e,i>6?"move":"amove"),e.gx=s,e.gy=r}break}case"gather":this.stepGather(e);break;case"build":this.stepBuild(e);break;case"trade":this.stepTrade(e);break;case"shelter":{let n=this.building(e.target);if(!n){this.release(e);break}if(this.arrive(e,n)){if(n.held<(Oe[n.t].hold??0))n.held++,e.inside=n.id,e.path=null;else if(e.t!=="villager")this.say(e.o,"warn","Hier ist kein Platz mehr"),this.release(e)}break}}}stepHeal(e){if(!e.target||(this.tick+e.id)%6===0){let i=0,s=1e9;this.near(e.x,e.y,9,(r)=>{if(r===e||!this.ally(e.o,r.o)||r.hp>=r.mhp*0.97||oe[r.t].siege)return;let a=Math.hypot(r.x-e.x,r.y-e.y),o=a+r.hp/r.mhp*6+(oe[r.t].military?0:4);if(a<9&&o<s)s=o,i=r.id}),e.target=i}let t=e.target?this.unit(e.target):void 0,n=Math.hypot(e.x-e.hx,e.y-e.hy);if(!t||t.inside||t.hp>=t.mhp||n>12){if(e.target=0,n>1.6){let{hx:i,hy:s}=e;this.setOrder(e,"move"),e.gx=i,e.gy=s}return}if(this.gap(e,t)>oe.healer.range){this.walkTo(e,t);return}if(e.path=null,e.px=-1,e.anim=6,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.cd>0)return;e.cd=oe.healer.cd,t.hp=Math.min(t.mhp,t.hp+oe.healer.atk*this.might(e.o)*(1+this.players[e.o].medicine)*this.players[e.o].mod.heal),this.events.push({to:-1,see:!0,d:["heal",0,t.x,t.y]})}spot(e){let t=Math.floor(e.gx),n=Math.floor(e.gy);return{x0:t,y0:n,x1:t,y1:n}}stepGather(e){let t=this.players[e.o];if(e.back){let l=this.nearestOwn(e.o,e.x,e.y,(c)=>!!Oe[c.t].drop&&c.prog>=1);if(!l){this.setOrder(e,"idle");return}if(this.arrive(e,l))t[e.ck]+=e.carry,t.stats.gathered+=e.carry,e.carry=0,e.back=!1,e.path=null,e.px=-1;else return}let n=this.ents.get(e.target);if(!n||n.k===1&&(n.t!=="farm"||n.o!==e.o)||n.k===0||n.k===3||n.workers>this.slots(n)&&this.gap(e,n)>1.2){let l=e.job;if(!l){this.setOrder(e,"idle");return}let c=this.findNode(l,e.x,e.y,13,e.o)??(l==="food"?this.findFarm(e):null);if(c)e.target=c.id,c.workers++,e.path=null,e.px=-1,n=c;else if(e.carry>0){e.back=!0,e.target=0;return}else if(!this.assignJob(e,l)){this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y;return}else return}let s=n,r=s.k===2?ss[s.t].kind:"food";if((s.k===1?Math.max(Math.abs(e.x-s.x),Math.abs(e.y-s.y))-0.9:this.gap(e,s)-dd)>0){if(!this.walkTo(e,s))return;if(s.k===1||this.gap(e,s)>1.45){if(this.gap(e,s)>1.1)e.target=0;return}}if(e.path=null,e.px=-1,e.ck!==r)e.ck=r,e.carry=0;e.dir=s.k===1?e.dir+0.012:Math.atan2(s.y-e.y,s.x-e.x),e.anim=s.k===1||s.t==="bush"?3:s.t==="tree"?2:4;let o=(s.k===1?Lc.farm:Lc[r])*(1+0.15*t.tools)*(s.k===1?(1+0.2*t.plough)*t.mod.farm:t.mod[r])*(e.aura&Vn.wealth.bit?1.25:1)*this.eco*xi;if(e.carry+=o,s.k===2){if(s.amt-=o,s.amt<=0)this.removeNode(s)}if(e.carry>=this.carryCap(e.o))e.carry=this.carryCap(e.o),e.back=!0}removeNode(e){this.ents.delete(e.id),this.nodes.splice(this.nodes.indexOf(e),1);let t=e.ty*this.map.size+e.tx;this.occ[t]=0,this.block[t]=0,this.gone.push(e.id)}stepBuild(e){let t=this.building(e.target);if(!t||t.prog>=1&&t.hp>=t.mhp){this.afterBuild(e,t);return}if(this.gap(e,t)>dd){if(!this.walkTo(e,t))return;if(this.gap(e,t)>1.45){this.afterBuild(e,void 0);return}}if(e.path=null,e.px=-1,e.dir=Math.atan2(t.y-e.y,t.x-e.x),e.anim=5,t.builders++,t.burn>0)t.burn=Math.max(0,t.burn-xi*2);let n=(t.builders===1?1:0.6)*this.players[t.o].mod.build*this.eco*xi/Oe[t.t].time;if(t.prog<1){if(t.prog+=n,t.hp=Math.min(t.mhp,t.hp+t.mhp*0.9*n),t.prog>=1)this.complete(t)}else t.hp=Math.min(t.mhp,t.hp+t.mhp*n*0.7)}complete(e){if(e.prog=1,e.since=this.time,e.t==="wall"||e.t==="gate")this.shut(e);if(e.t!=="wall")this.say(e.o,"built",e.t,e.x,e.y);if(e.t==="wonder")this.say(-1,"wonder",e.o,e.x,e.y)}afterBuild(e,t){let{saved:n,savedJob:i}=e,s=t?.x??e.x,r=t?.y??e.y;if(this.setOrder(e,"idle"),e.hx=e.x,e.hy=e.y,e.saved=0,e.savedJob=null,t?.t==="farm"&&t.workers===0){t.workers++,e.order="gather",e.target=t.id,e.job="food";return}let a=this.nextSite(e,this.buildings.filter((o)=>o.o===e.o&&o.prog<1&&Math.hypot(o.x-s,o.y-r)<(o.t==="wall"||o.t==="gate"?34:12)));if(a){e.order="build",e.target=a.id,e.saved=n,e.savedJob=i;return}if(t&&(t.t==="depot"||t.t==="tc")){let o=null,l=8;for(let c of["gold","wood","food"]){let h=this.findNode(c,t.x,t.y,l,e.o);if(h)o=h,l=Math.hypot(h.x-t.x,h.y-t.y)}if(o){o.workers++,e.order="gather",e.target=o.id,e.job=ss[o.t].kind;return}}if(i)e.order="gather",e.target=n,e.job=i}stepBuilding(e){let t=Oe[e.t],n=this.players[e.o];if(e.builders=0,n.rave){this.crumble(e);return}if(e.prog<1)return;if(t.atk&&t.range){if(e.cd-=xi,e.cd<=0){let s=t.range+n.arrows*0.5+(e.t==="tower"?n.towers*0.6:e.t==="castle"?n.castles*0.7:0),r=s+e.size/2,a=[];if(this.near(e.x,e.y,r,(o)=>{if(!this.enemy(e.o,o.o))return;let l=Math.hypot(o.x-e.x,o.y-e.y);if(l<r)a.push([l,o])}),a.length){a.sort((h,u)=>h[0]-u[0]),e.cd=1.7;let o=1+(e.t==="tower"?e.held:e.t==="castle"?2+n.castles+Math.floor(e.held/2):Math.min(6,Math.floor(e.held/2)))+(e.t==="tc"?0:n.volley*2),l=n.volley?Math.min(a.length,1+n.volley*2):1,c=t.atk+n.age+n.arrows*1.5+(e.t==="tower"?yf[n.towers]:e.t==="castle"?xf[n.castles]:0);for(let h=0;h<o;h++)this.shoot("building",{id:e.id,x:e.x,y:e.y,o:e.o},a[h%l][1],c,0)}else e.cd=0.3}}if(!e.queue.length&&e.auto&&this.canPay(n,ti(e.auto,n.mod))&&n.age>=bi(e.auto,n.faction)&&n.pop<n.cap){let s=oe[e.auto];this.pay(n,ti(e.auto,n.mod)),e.queue.push({u:e.auto,left:s.time,total:s.time})}if(e.t==="tc"&&this.tick%(n.sparta?400:200)===0&&n.food<oe.villager.cost.food&&!e.queue.length&&!this.units.some((s)=>s.o===e.o&&s.t==="villager"))this.spawn(e,"villager"),this.say(e.o,"news",n.sparta?"Noch ein Krieger will nach Sparta":"Ein Flüchtling schließt sich deinem Dorf an");let i=e.queue[0];if(!i)return;if(i.left>0)i.left-=xi*this.eco*(i.u&&oe[i.u].military?n.mod.train:1);if(i.left>0)return;if(i.u){if(n.pop+oe[i.u].pop>n.cap){if(this.tick%100===0)this.say(e.o,"warn",n.cap>=fr?"Höchstgrenze erreicht":"Kein Platz mehr: Baue Häuser!");return}if(i.hero!==void 0)this.enthrone(e,i.hero);else this.spawn(e,i.u)}else if(i.tech)if(i.tech==="age"){if(n.age++,i.path)n.path.push(i.path),n.mod=xa(n.faction,n.path),this.say(e.o,"path",i.path);if(this.refit(e.o),this.say(-1,"age",e.o,n.age,`${n.name} erreicht die ${Qt[n.age]}`),!n.rave&&!n.bot&&gf.test(n.name)){e.queue.shift(),this.startRave(n);return}if(!n.sparta&&!n.bot&&Po(n.name,n.faction))this.startSparta(n,e)}else{n[i.tech]++,this.refit(e.o);let s=cn[i.tech].names?.[n[i.tech]-1];this.say(e.o,"tech",s?`Fertig: ${s}`:`${cn[i.tech].name} verbessert`,i.tech)}e.queue.shift()}spawn(e,t,n=-1){let i=e.rally?.x??this.map.size/2,s=e.rally?.y??this.map.size/2,r=Math.atan2(s-e.y,i-e.x),a=this.addUnit(t,e.o,e.x+Math.cos(r)*(e.size*0.72+0.4),e.y+Math.sin(r)*(e.size*0.72+0.4));if(this.players[e.o].pop+=oe[a.t].pop,n>=0)a.tier=n,a.hp=a.mhp=a.mhp*vr(this.heroDef(a));if(a.t!==t)return;if(t==="trader"){a.home=e.id,this.startTrade(a);return}if(t==="villager"&&e.rallyRes){this.assignJob(a,e.rallyRes);return}if(e.rally){let o=e.rally.n?this.ents.get(e.rally.n):void 0;if(o)this.orderTarget(e.o,[a],o.id);else if(e.rally.n&&t==="villager"&&this.findNode("wood",e.rally.x,e.rally.y,6,e.o))this.orderTarget(e.o,[a],this.findNode("wood",e.rally.x,e.rally.y,6,e.o).id);else this.groupMove([a],e.rally.x+(this.rand()-0.5)*1.5,e.rally.y+(this.rand()-0.5)*1.5,!0)}}countPop(){for(let e of this.players)e.pop=0,e.cap=0;for(let e of this.units)this.players[e.o].pop+=oe[e.t].pop;for(let e of this.buildings)if(e.prog>=1)this.players[e.o].cap+=Oe[e.t].pop??0;for(let e of this.players)e.cap=Math.min(fr,e.cap)}vision(){let e=this.map.size,t=new Map;this.players.forEach((i,s)=>{let r=t.get(i.team);if(r!==void 0)this.vis[s]=this.vis[r],this.explored[s]=this.explored[r];else t.set(i.team,s),this.vis[s].fill(0)});let n=(i,s,r,a)=>{let o=this.vis[i],l=this.explored[i],c=Math.max(0,Math.ceil(r-a-0.5)),h=Math.min(e-1,Math.floor(r+a-0.5));for(let u=c;u<=h;u++){let d=u+0.5-r,f=Math.sqrt(Math.max(0,a*a-d*d)),g=Math.max(0,Math.ceil(s-f-0.5)),x=Math.min(e-1,Math.floor(s+f-0.5));if(x>=g)o.fill(1,u*e+g,u*e+x+1),l.fill(1,u*e+g,u*e+x+1)}};for(let i of this.units)n(i.o,i.x,i.y,oe[i.t].sight);for(let i of this.buildings)if(n(i.o,i.x,i.y,(i.prog<1?3:Oe[i.t].sight)+i.size/2),i.t==="wonder"&&i.prog>=1)this.players.forEach((s,r)=>n(r,i.x,i.y,3))}dropGifts(){let e=this.map.size/2,t=this.rand()*6.28,n=this.players.length<=2?3:4;for(let i=0;i<n;i++){let s=3+this.rand()*this.map.size*0.13,r=t+i/n*6.28,a=this.nearestFree(e+Math.cos(r)*s,e+Math.sin(r)*s),o={k:3,id:this.nextId++,o:-1,x:a.x,y:a.y,until:this.time+Ef,hp:1};this.ents.set(o.id,o),this.gifts.push(o)}this.say(-1,"sleigh",e,e,t)}openGift(e,t){let n=this.players[t.o];n.stats.gifts++;let i=90+n.age*30,s=Math.floor(this.rand()*6),r;if(s===0)n.food+=i,r=`${i} Nahrung`;else if(s===1)n.wood+=i,r=`${i} Holz`;else if(s===2)n.gold+=i,r=`${i} Gold`;else if(s===3)n.food+=80,n.wood+=80,n.gold+=80,r="je 80 von allem";else if(s===4&&n.pop<fr-2){let a=n.age>=3?"knight":"spear";for(let o=0;o<2;o++)this.addUnit(a,t.o,e.x+o*0.6,e.y);r=n.age>=3?"zwei Reitertrupps":"zwei Speertrupps"}else{for(let a of this.units)if(a.o===t.o)a.hp=a.mhp;n.gold+=60,r="Plätzchen: alle geheilt, dazu 60 Gold"}this.say(t.o,"gift",r,e.x,e.y);for(let a of this.players)if(a.i!==t.o)this.say(a.i,"chat",t.o,"hat ein Geschenk geschnappt")}step(){if(this.tick++,this.pathBudget=30,this.finder.work=0,this.winner>=0)return;if(this.peace&&this.tick===this.peace*Ln)this.say(-1,"peace");if(this.countWorkers(),this.rebucket(),this.tick%120===0){for(let i of this.players)if(i.sparta&&i.alive)this.muster(i)}let e=[...this.units],t=this.tick*7%(e.length||1);for(let i=0;i<e.length;i++){let s=e[(i+t)%e.length];if(s.hp>0)this.stepUnit(s)}this.separate();for(let i of[...this.buildings])if(i.hp>0)this.stepBuilding(i);let n=this.time;if(this.shots.length){let i=this.shots.filter((s)=>s.at<=n);this.shots=this.shots.filter((s)=>s.at>n);for(let s of i){let r=this.ents.get(s.target);if(s.splash){let a=new Set;if(this.near(s.x,s.y,s.splash,(o)=>{if(this.enemy(s.o,o.o)&&Math.hypot(o.x-s.x,o.y-s.y)<=s.splash)a.add(o)}),r?.k===1)a.add(r);for(let o of a)if(this.hurt(o,this.strike(s.ut,s.o,s.dmg*(o.k===0?0.7:1),o),s.o),s.burn)this.ignite(o,s.o,s.burn);if(s.burn)this.flames.push({x:s.x,y:s.y,r:s.splash,o:s.o,until:n+pr.ground}),this.events.push({to:-1,see:!0,d:["fire",0,s.x,s.y,s.splash,pr.ground]})}else if(r&&(r.k===0||r.k===1)&&!(r.k===0&&r.inside)){if(this.hurt(r,this.strike(s.ut,s.o,s.dmg,r),s.o),s.burn)this.ignite(r,s.o,s.burn)}}}if(this.advent(),this.tick%5===0)this.smoulder(),this.inspire();if(n>=this.nextGift)this.nextGift=n+wf,this.dropGifts();for(let i of[...this.gifts]){let s=null;if(this.near(i.x,i.y,1,(r)=>{if(!s&&Math.hypot(r.x-i.x,r.y-i.y)<0.95)s=r}),s)this.openGift(i,s);if(s||n>i.until)this.gifts.splice(this.gifts.indexOf(i),1),this.ents.delete(i.id)}for(let i of this.buildings)if(i.t==="wonder"&&i.prog>=1&&n-i.since>=_r)this.win(this.players[i.o].team,`${this.players[i.o].name} hat den Weihnachtsbaum verteidigt`);if(this.tick%50===0)for(let i of["food","wood"])this.rates[i]+=(100-this.rates[i])*0.012;if(this.countPop(),this.tick%3===0)this.vision()}}var Hn=64,l1=15,x0=40,b0=11,v0=11,c1=3.5,Kl=2,Qr=(e)=>Math.round(e*Ln),h1=Qr(8),u1=Qr(2),d1=Qr(2),pd=Qr(25),f1=Qr(1.2),p1=Qr(1.6);class md{cut=null;field={n:0,seed:0,x:0,y:0,turn:0};ended=-pd;get on(){return!!this.cut}reset(){this.cut=null,this.ended=-pd}step(e){if(e.winner>=0)return this.reset();let t=this.cut;if(!t){let r=e.tick-this.ended;if(r<d1)return;let a=this.charge(e,0)??(r>=pd?this.brawl(e):null);if(a)this.show(e,a);return}let n=e.ents.get(t.id),i;if(n&&!n.inside){t.x=n.x,t.y=n.y;let r=n.anim===6?this.aim(e,n):void 0;if(r)t.met||=e.tick,t.foe=r.o;if(r||n.anim===1)t.busy=e.tick;if(Math.hypot(n.x-this.field.x,n.y-this.field.y)>b0)this.move(n);i=e.tick-t.busy>f1||e.tick-t.since>h1||t.met>0&&e.tick-t.met>u1}else t.died||=e.tick,i=e.tick-t.died>p1;if(!i)return;this.cut=null,this.ended=e.tick;let s=this.charge(e,t.id,t.o);if(s)this.show(e,s,!0)}aim(e,t){let n=e.ents.get(t.breach)??e.ents.get(t.target);return n&&n.o>=0&&!e.ally(t.o,n.o)&&t.t!=="healer"?n:void 0}charge(e,t,n=-1){let i=e.map.size,s=(a,o)=>e.vis[a][(o.y|0)*i+(o.x|0)]===1,r=null;for(let a of e.units){if(a.inside||a.anim!==1||a.id===t||!oe[a.t].military||a.t==="scout")continue;let o=Math.cos(a.dir),l=Math.sin(a.dir),c=0,h=0,u=0,d=0,f=null,g=1e9;if(e.near(a.x,a.y,v0,(p)=>{let b=p.x-a.x,v=p.y-a.y,_=Math.hypot(b,v);if(p===a||_>v0||p.inside)return;if(e.ally(a.o,p.o)){if(_<4.5&&o*b+l*v>_*0.85)d++;else if(p.anim===1&&_<5)u++;return}if(_<c1){g=0;return}if(!oe[p.t].military||o*b+l*v<_*0.7||!s(a.o,p)||!s(p.o,a))return;if(c++,p.anim===1&&Math.cos(p.dir)*b+Math.sin(p.dir)*v<-_*0.7)h++;if(_<g)g=_,f=p}),!f||!g)continue;let x=oe[a.t],m=Math.min(h,8)*3+Math.min(c,8)+Math.min(u,6)-d*6+g-(x.projectile?3:0)-(x.siege?8:0)+(n>=0&&a.o!==n?4:0);if(m>(r?.score??-1/0))r={u:a,e:f,score:m}}return r}brawl(e){let t=null;for(let n of e.units){if(n.inside||n.anim!==6||!oe[n.t].military)continue;let i=this.aim(e,n);if(!i)continue;let s=(i.k===0?6:0)-(oe[n.t].siege?4:0);if(s>(t?.score??-1/0))t={u:n,e:i,score:s}}return t}show(e,{u:t,e:n},i=!1){if(!i||Math.hypot(t.x-this.field.x,t.y-this.field.y)>b0)this.move(t);this.cut={id:t.id,o:t.o,foe:n.o,ut:t.t,x:t.x,y:t.y,since:e.tick,met:t.anim===6?e.tick:0,busy:e.tick,died:0}}move(e){this.field={n:this.field.n+1,seed:Math.random()*1e6|0,x:Math.floor(e.x),y:Math.floor(e.y),turn:Math.random()*4|0}}frame(e,t,n,i){let s=this.cut;if(!s)return null;let{n:r,seed:a,x:o,y:l,turn:c}=this.field,h=(x,m)=>{let p=x-o,b=m-l;for(let v=0;v<c;v++)[p,b]=[-b,p];return[p+Hn/2,b+Hn/2]},u=(x,m,p=l1)=>Math.hypot(x-s.x,m-s.y)<p,d=[],f=e.units.filter((x)=>!x.inside&&u(x.x,x.y)&&(x.id===s.id||i(x)));if(f.length>x0){let x=(m)=>Math.hypot(m.x-s.x,m.y-s.y);f=f.sort((m,p)=>x(m)-x(p)).slice(0,x0)}for(let x of f){let m=[...t.get(x.id)],[p,b]=h(x.x,x.y);m[4]=Math.round(p*32),m[5]=Math.round(b*32),m[8]=(m[8]+c*16)%64,d.push(m)}for(let x of e.buildings){if(!u(x.x,x.y)||!i(x))continue;let m=[...t.get(x.id)],[p,b]=h(x.x,x.y),v=Oe[x.t].size/2;m[4]=p-v,m[5]=b-v,d.push(m)}let g=[];for(let x of n){let m=x[0];if(m==="shot"){let[,p,b,v,_,...E]=x;if(u(p,b)||u(v,_))g.push([m,...h(p,b),...h(v,_),...E])}else if(m==="die"||m==="fall"||m==="heal"||m==="fire"){let[,p,b,v,..._]=x;if(u(b,v))g.push([m,p,...h(b,v),..._])}}return{t:"fp",field:r,seed:a,mv:e.mv,hero:s.id,o:s.o,foe:s.foe,ut:s.ut,e:d,v:g}}}var m1=document.body,_0=7000001;class gd{scene;S;tv;canvas;open=!1;field=0;hero=0;ut="spear";at={x:0,z:0,yaw:0};head=null;dt=0;trees=new Map;dead=0;hit=0;hitAt=0;lid=0;red;black;label;constructor(e,t,n,i){this.scene=e;this.S=t;this.tv=n;this.canvas=i;this.red=n.eyes.querySelector(".hit"),this.black=n.eyes.querySelector(".lid"),this.label=n.eyes.querySelector("p")}show(e){let{S:t,scene:n}=this,i=performance.now(),s=!this.open||e.field!==this.field;if(!this.open)this.open=!0,this.tv.eyes.prepend(this.canvas),n.u.uFogOn.value=0;if(s){this.field=e.field;let c=y1(e.seed),h="0".repeat(Hn*Hn),{players:u,stats:d,tick:f}=t;if(t.start({t:"start",mv:e.mv,peace:0,you:-1,size:Hn,terrain:h,nodes:c,starts:[],players:u,explored:"",seed:e.seed}),t.stats=d,t.tick=f,t.lag=Kl*(1000/Ln)+15,n.seed!==_0)n.loadMap(Hn,h,[],c,_0);else n.plant(c);this.trees=new Map(c.map(([g,,x,m])=>[m*Hn+x,g]))}let r=new Set(e.e.map((c)=>c[0])),a=[...t.units.keys(),...t.buildings.keys()].filter((c)=>!r.has(c)),o=s||a.some((c)=>t.buildings.has(c))||e.e.some((c)=>c[1]===1&&!g1(t,c));t.apply({t:"s",k:t.tick,e:e.e,r:a,n:[],v:[],b:[],pl:t.stats,pause:t.pause},i);let l=(c,h,u)=>{for(let d=Math.floor(h-u);d<=h+u;d++)for(let f=Math.floor(c-u);f<=c+u;f++){let g=this.trees.get(d*Hn+f);if(g!==void 0)this.trees.delete(d*Hn+f),n.removeNode(g)}};if(o)for(let c of t.buildings.values())l(c.x,c.y,c.size/2+0.6);for(let c of t.units.values())l(c.tx+Math.cos(c.tdir)*1.5,c.ty+Math.sin(c.tdir)*1.5,1.4);if(s||e.hero!==this.hero){this.hero=e.hero,this.ut=e.ut,this.dead=this.hit=0,this.lid=1;let c=t.units.get(e.hero),h=t.players[e.o],u=gn[h.color];if(c)this.at={x:c.x,z:c.y,yaw:c.dir};this.head=null,this.tv.eyes.style.setProperty("--c",u),this.label.textContent=`${pa(this.ut,t.stats[e.o]?.[0]??1)} von ${h.name} gegen ${t.players[e.foe]?.name??"?"}`,this.place(1.2,0,0)}return o}event(e){let t=this.S.units.get(this.hero);if(e[0]!=="shot"||!t||oe[this.ut].siege)return!1;let[,n,i,s,r,a,o]=e;if(Math.hypot(n-t.tx,i-t.ty)>0.05)return!1;return this.scene.shoot(n+Math.cos(t.dir)*0.5,i+Math.sin(t.dir)*0.5,s,r,a,o,(this.head?.up??1.2)-0.08),!0}hides(e){return this.open&&Math.hypot(e.x-this.at.x,e.y-this.at.z)<0.4}body(e,t,n,i){if(!this.open||e.id!==this.hero)return!1;let s=Math.atan2(Math.sin(e.dir-this.at.yaw),Math.cos(e.dir-this.at.yaw));this.at.yaw+=s*Math.min(1,this.dt*5),this.at.x=e.x,this.at.z=e.y;let r=this.scene.self(e.t,t,e.x,e.y,this.at.yaw,this.S.players[e.o].color,n,i,this.S.players[e.o].faction),a=this.head??={...r},o=Math.min(1,this.dt*7);return a.ahead+=(r.ahead-a.ahead)*o,a.side+=(r.side-a.side)*o,a.up+=(r.up-a.up)*o,this.place(a.up,this.ut==="elephant"?-0.32:-0.2+e.walk*0.09,0),!0}frame(e,t){if(!this.open)return;this.dt=t;let n=this.S.units.get(this.hero);if(n){if(n.hurt>this.hitAt+900)this.hitAt=n.hurt,this.hit=0.6,this.scene.shake=Math.max(this.scene.shake,0.18)}else{this.dead+=t;let i=Math.min(1,this.dead/0.7)**2,s=this.head?.up??1.2;if(this.hit=Math.max(this.hit,i*0.8),this.dead>0.8)this.lid=Math.min(1,(this.dead-0.8)/0.6);this.place(s+(0.22-s)*i,-0.2+i*0.25,i*1.15)}if(this.hit=Math.max(0,this.hit-t*2.2),!this.dead)this.lid=Math.max(0,this.lid-t*2.5);this.red.style.opacity=this.hit.toFixed(2),this.black.style.opacity=this.lid.toFixed(2)}close(){if(!this.open)return;this.S.units.clear(),this.open=!1,this.hero=0,m1.prepend(this.canvas),this.scene.look(null)}place(e,t,n){let{x:i,z:s,yaw:r}=this.at,a=(this.head?.ahead??0)+0.05,o=this.head?.side??0,l=Math.cos(r),c=Math.sin(r);this.scene.look({x:i+l*a-c*o,z:s+c*a+l*o,h:e,yaw:r,pitch:t,roll:n}),this.scene.placeCamera()}}function g1(e,t){let n=e.buildings.get(t[0]);return!!n&&n.tx===t[4]&&n.ty===t[5]&&n.lvl===t[10]&&Math.floor(n.prog*100+0.5)===t[7]}function y1(e){let t=e%2147483646+1,n=()=>(t=t*16807%2147483647)/2147483647,i=[],s=Hn/2;for(let r=1;r<Hn-1;r++)for(let a=1;a<Hn-1;a++){let o=Math.hypot(a-s,r-s),l=o<9?0:o<17?0.02:0.05+Math.min(0.17,(o-17)*0.016);if(n()<l)i.push([i.length+1,0,a,r])}return i}var Dn={1:{every:60,idle:0.8,vils:8,maxAge:1,ageAt:17,maxArmy:0,firstRaid:1/0,rest:0,army:0,grow:0,towers:0,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},2:{every:45,idle:0.75,vils:12,maxAge:2,ageAt:17,maxArmy:6,firstRaid:900,rest:240,army:3,grow:1,towers:0,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},3:{every:36,idle:0.65,vils:18,maxAge:3,ageAt:15,maxArmy:12,firstRaid:760,rest:150,army:5,grow:2,towers:1,forge:!1,stables:!1,gifts:"none",walls:!1,castle:!1,traders:0,counter:!1,wonder:!1},4:{every:30,idle:0.55,vils:24,maxAge:5,ageAt:17,maxArmy:1/0,firstRaid:640,rest:0,army:8,grow:3,towers:1,forge:!0,stables:!1,gifts:"scout",walls:!0,castle:!1,traders:2,counter:!1,wonder:!1},5:{every:14,idle:0.1,vils:34,maxAge:5,ageAt:17,maxArmy:1/0,firstRaid:520,rest:0,army:10,grow:5,towers:2,forge:!0,stables:!0,gifts:"army",walls:!0,castle:!0,traders:4,counter:!0,wonder:!0},6:{every:6,idle:0,vils:42,maxAge:5,ageAt:20,maxArmy:1/0,firstRaid:400,rest:0,army:11,grow:8,towers:2,forge:!0,stables:!0,gifts:"army",walls:!0,castle:!0,traders:6,counter:!0,wonder:!0}},yd=(e)=>e.t==="wall"||e.t==="gate";class Jl{g;i;level;wave=0;raiding=!1;raidStart=0;raidEnd=-1/0;target=-1;bellAt=0;scoutLeg=0;ringAt=0;constructor(e,t,n){this.g=e;this.i=t;this.level=n}step(){let e=Dn[this.level],t=this.g,n=t.players[this.i];if(!n.alive||t.winner>=0||(t.tick+this.i*3)%e.every!==0)return;let i=t.units.filter((l)=>l.o===this.i),s=i.filter((l)=>l.t==="villager"&&!l.inside),r=i.filter((l)=>oe[l.t].military&&l.t!=="scout"&&!(e.wonder&&l.tier>=0&&Xt(n.faction)[l.tier].power==="peace")),a=t.buildings.filter((l)=>l.o===this.i),o=a.find((l)=>l.t==="tc"&&l.prog>=1);if(!o)return;if(this.economy(n,s,a,o,e.vils),this.build(n,s,a,o),this.train(n,s,r,a,e.vils),this.war(n,r,a,o,e),t.powerWorth(this.i))t.command(this.i,{c:"power"});this.scout(i),this.gifts(r)}count(e,t,n=!1){return e.filter((i)=>i.t===t&&(!n||i.prog>=1)).length}economy(e,t,n,i,s){let r=this.g;r.countWorkers();let a={food:0,wood:0,gold:0};for(let h of t)if(h.order==="gather"&&h.job)a[h.job]++;let l={...e.age===1?{food:0.58,wood:0.38,gold:0.04}:e.age===2?{food:0.48,wood:0.3,gold:0.22}:{food:0.4,wood:0.27,gold:0.33}};for(let h of["food","wood","gold"])if(e[h]>550)l[h]*=0.45;let c=()=>{let h="food",u=-1e9;for(let d of["food","wood","gold"]){let f=l[d]*(t.length+1)-a[d]-Math.max(0,e[d]-500)/120;if(f>u)u=f,h=d}return h};for(let h of t){if(h.order!=="idle")continue;let u=n.find((f)=>f.prog<1&&!yd(f)&&f.workers+f.builders<2);if(u){r.command(this.i,{c:"target",ids:[h.id],id:u.id});continue}let d=c();if(a[d]++,!r.assignJob(h,d))r.assignJob(h,d==="wood"?"food":"wood")}if(r.tick%40<Dn[this.level].every){let h=c(),u=["food","wood","gold"].filter((d)=>d!==h).sort((d,f)=>a[f]-l[f]*t.length-(a[d]-l[d]*t.length))[0];if(a[u]>l[u]*t.length+2){let d=t.find((f)=>f.job===u&&f.order==="gather"&&f.carry<2);if(d)r.assignJob(d,h)}}}place(e,t,n,i,s,r=1){let a=this.g,o=Oe[e],l=a.players[this.i];if(l.age<o.age||!a.canPay(l,hn(e,l.mod,l.walls)))return!1;let c=a.map.size,h=null,u=1e9;for(let g=Math.floor(t.y-s);g<=t.y+s;g++)for(let x=Math.floor(t.x-s);x<=t.x+s;x++){let m=x+o.size/2,p=g+o.size/2,b=Math.hypot(m-t.x,p-t.y);if(b<i||b>s||b+(x*7+g*13)%5*0.4>=u||!a.canPlace(this.i,e,x,g))continue;let v=!0;if(e!=="farm")for(let _=g-1;v&&_<=g+o.size;_++)for(let E=x-1;E<=x+o.size;E++){let A=a.occ[_*c+E];if(A&&(e!=="depot"||a.building(A))){v=!1;break}}if(!v)continue;u=b+(x*7+g*13)%5*0.4,h={x,y:g}}if(!h)return!1;let d=h,f=n.filter((g)=>g.order!=="build").sort((g,x)=>Math.hypot(g.x-d.x,g.y-d.y)-Math.hypot(x.x-d.x,x.y-d.y)).slice(0,r);if(!f.length)return!1;return a.command(this.i,{c:"place",ids:f.map((g)=>g.id),b:e,x:d.x,y:d.y}),!0}build(e,t,n,i){let s=this.g,r=n.filter((u)=>u.prog<1&&!yd(u));this.fence(e,t,n,i);for(let u of r)if(!s.units.some((d)=>d.o===this.i&&d.order==="build"&&d.target===u.id)){let d=t.filter((f)=>f.order!=="build").sort((f,g)=>Math.hypot(f.x-u.x,f.y-u.y)-Math.hypot(g.x-u.x,g.y-u.y))[0];if(d)s.command(this.i,{c:"target",ids:[d.id],id:u.id})}if(r.length>=3)return;let a=(u)=>this.count(n,u)>0,o=r.some((u)=>u.t==="house")?8:0;if(e.cap+o<fr&&e.pop+4+Math.floor(e.pop/10)>e.cap+o){if(this.place("house",i,t,5,13))return}for(let u of["wood","gold","food"]){let d=t.filter((x)=>x.job===u&&x.order==="gather");if(d.length<3)continue;let g=d.map((x)=>s.node(x.target)).filter((x)=>!!x).filter((x)=>!n.some((m)=>Oe[m.t].drop&&Math.hypot(m.x-x.x,m.y-x.y)<5.5+m.size/2));if(g.length>=3){if(this.place("depot",g[0],t,0,4.5))return}}let l=s.nodes.filter((u)=>ss[u.t].kind==="food"&&Math.hypot(u.x-i.x,u.y-i.y)<17).reduce((u,d)=>u+d.amt,0),c=t.filter((u)=>u.job==="food").length,h=this.count(n,"farm");if(l<700&&h<Math.min(16,c+1)&&r.filter((u)=>u.t==="farm").length<2){if(this.place("farm",i,t,3,9))return}if(e.pop>=12&&!a("barracks")){this.place("barracks",i,t,6,14,2);return}if(e.age>=2&&e.pop>=18&&!a("range")){this.place("range",i,t,6,15,2);return}if(e.age>=2&&e.pop>=20&&!a("smithy")){this.place("smithy",i,t,6,15);return}if(e.age>=2){if(e.age>=3&&!a("stable")){this.place("stable",i,t,6,16,2);return}let u=s.map.size/2,d=Math.atan2(u-i.y,u-i.x);if(e.age>=3&&Dn[this.level].forge&&!a("workshop")){if(this.place("workshop",i,t,6,17,2))return}if(Dn[this.level].traders&&!a("market")&&e.wood>320){if(this.place("market",i,t,7,13))return}if(e.age>=3&&Dn[this.level].castle&&!a("temple")&&e.wood>320){if(this.place("temple",i,t,6,13))return}if(this.count(n,"tower")<Dn[this.level].towers&&e.wood>200){if(this.place("tower",{x:i.x+Math.cos(d)*9,y:i.y+Math.sin(d)*9},t,0,5))return}if(e.wood>450&&this.count(n,"barracks")<2){if(this.place("barracks",i,t,6,17,2))return}if(e.age>=3&&e.wood>450&&this.count(n,"stable")<2&&Dn[this.level].stables){if(this.place("stable",i,t,6,17,2))return}}if(e.age>=4){if(Dn[this.level].castle&&!a("castle")){if(this.place("castle",i,t,6,22,4))return}if(Dn[this.level].wonder&&e.age>=gr&&!a("wonder")&&s.time*s.eco>1150)this.place("wonder",i,t,6,24,6)}}fence(e,t,n,i){let s=this.g;if(!Dn[this.level].walls||t.length<14)return;let r=n.filter((l)=>yd(l)&&l.prog<1),a=t.filter((l)=>l.order==="build"&&r.some((c)=>c.id===l.target)),o=t.filter((l)=>l.order!=="build"&&l.carry<5).sort((l,c)=>Math.hypot(l.x-i.x,l.y-i.y)-Math.hypot(c.x-i.x,c.y-i.y));if(r.length){if(a.length<2&&o.length){let l=o[0],c=r.sort((h,u)=>Math.hypot(h.x-l.x,h.y-l.y)-Math.hypot(u.x-l.x,u.y-l.y))[0];s.command(this.i,{c:"target",ids:[l.id],id:c.id})}return}if(e.age<2||this.raiding||e.wood<(this.ringAt?300:380)||this.ringAt&&s.time-this.ringAt<150||n.filter((l)=>l.t==="wall").length>Co*0.6)return;this.ringAt=s.time,s.command(this.i,{c:"ring",ids:o.slice(0,3).map((l)=>l.id)})}foes(){let e=this.g,t={horse:0,shot:0,foot:0},n=e.vis[this.i],i=e.map.size;for(let s of e.units){if(!oe[s.t].military||s.t==="scout"||!e.enemy(this.i,s.o)||!n[(s.y|0)*i+(s.x|0)])continue;if(oe[s.t].mounted||s.t==="elephant")t.horse++;else if(oe[s.t].projectile==="arrow")t.shot++;else t.foot++}return t}choose(e,t,n){let i=(o)=>n.filter((l)=>l.t===o).length,s=Dn[this.level].counter?this.foes():{horse:0,shot:0,foot:0},r=Math.max(s.horse,s.shot,s.foot),a=(o)=>t.age>=bi(o,t.faction);switch(e.t){case"barracks":return!a("sword")||r>2&&s.horse===r||i("spear")<=i("sword")?"spear":"sword";case"range":return r>2&&s.shot===r?"skirm":a("crossbow")&&(s.horse>2||i("crossbow")<i("archer"))?"crossbow":"archer";case"stable":return Is("stable",t.faction).includes("elephant")&&a("elephant")&&i("elephant")*3<i("knight")+1?"elephant":a("horsearcher")&&i("horsearcher")*2<i("knight")?"horsearcher":"knight";case"workshop":return i("ram")<3?"ram":a("catapult")&&i("catapult")<4?"catapult":null;case"castle":return i("elephant")<6?"elephant":null;default:return null}}train(e,t,n,i,s){let r=this.g,a=Dn[this.level];if(a.idle&&(r.tick*7+this.i*13)%100<a.idle*100)return;let o=r.units.filter((u)=>u.o===this.i&&u.t==="villager").length,l=Math.min([0,a.ageAt,22,25,28][e.age]??99,s-1),c=e.age<Math.min(a.maxAge,gr)&&o>=l&&!r.researching(this.i,"age")&&(n.length>=4||e.age===1),h=n.length+i.reduce((u,d)=>u+(d.t==="tc"?0:d.queue.length),0);for(let u of i){if(u.prog<1)continue;if(u.t==="tc"){if(a.forge&&e.age>=2&&!c&&n.length>=5&&!u.queue.length&&r.time>e.heroAt&&!r.heroOf(this.i)){let f=Xt(e.faction),g=Math.min(e.age,4),x=f.map((p,b)=>b).filter((p)=>f[p].age===g),m=x[(this.wave+this.i+r.map.seed)%x.length];if(r.canPay(e,vi(f[m])))r.command(this.i,{c:"hero",id:u.id,n:m})}if(c){let f=yr(e.age+1,e.faction);r.command(this.i,{c:"tech",id:u.id,k:"age",path:f[(this.i+e.age+r.map.seed)%f.length]})}if(u.queue.length<1&&o<s&&e.food>=50&&!(c&&o>l+3))r.command(this.i,{c:"train",id:u.id,u:"villager"})}if(u.t!=="tc"&&!u.queue.length&&(!c||e.food>600))for(let f of Object.keys(cn)){if(f==="age"||!cn[f].at.includes(u.t)||f!=="tools"&&!a.forge||r.researching(this.i,f))continue;let g=r.techLevel(e,f),x=cn[f].levels[g],m=f==="tools"||f==="plough"||f==="cart"||n.length>5;if(x&&e.age>=x.age&&m&&r.canPay(e,rs(f,g,e.mod))){r.command(this.i,{c:"tech",id:u.id,k:f});break}}if(u.t==="market"){for(let g of["food","wood"])if(e[g]>900&&r.rates[g]>55)r.command(this.i,{c:"trade",r:g,buy:!1});else if(e[g]<60&&e.gold>600)r.command(this.i,{c:"trade",r:g,buy:!0});if(r.units.filter((g)=>g.o===this.i&&g.t==="trader").length<a.traders&&!c&&!u.queue.length&&e.pop<e.cap&&e.wood>250)r.command(this.i,{c:"train",id:u.id,u:"trader"})}if(u.t==="temple"&&!u.queue.length&&e.gold>250&&r.units.filter((f)=>f.o===this.i&&f.t==="healer").length<2)r.command(this.i,{c:"train",id:u.id,u:"healer"});if(!Oe[u.t].trains||u.t==="tc"||u.t==="market"||u.t==="temple"||u.queue.length>=2||h>=a.maxArmy)continue;if(c&&n.length>=5&&e.food<900)continue;let d=this.choose(u,e,n);if(d&&e.age>=bi(d,e.faction)&&e.pop<e.cap&&r.canPay(e,ti(d,e.mod)))r.command(this.i,{c:"train",id:u.id,u:d}),h++}}war(e,t,n,i,s){let r=this.g,a=null,o=0;for(let f of r.units){if(!r.enemy(this.i,f.o)||f.inside||!oe[f.t].military||f.t==="scout")continue;if(!r.vis[this.i][(f.y|0)*r.map.size+(f.x|0)])continue;if(n.some((g)=>Math.hypot(g.x-f.x,g.y-f.y)<9)){if(a??=f,Math.hypot(i.x-f.x,i.y-f.y)<11)o++}}if(a&&!this.raiding){let f=t.filter((g)=>g.order==="idle").map((g)=>g.id);if(f.length)r.command(this.i,{c:"move",ids:f,x:a.x,y:a.y})}let l=o>=4&&t.length<o;if(!e.bell&&l&&r.time-this.bellAt>40)this.bellAt=r.time,r.command(this.i,{c:"bell"});else if(e.bell&&(!o||r.time-this.bellAt>30))this.bellAt=r.time,r.command(this.i,{c:"bell"});let c=r.players.find((f)=>f.finale>0&&r.enemy(this.i,f.i)),h=c&&r.heroOf(c.i);if(h&&t.length){if(r.tick%20<s.every)r.command(this.i,{c:"target",ids:t.map((f)=>f.id),id:h.id});return}let u=r.buildings.find((f)=>f.t==="wonder"&&f.prog>=1&&r.enemy(this.i,f.o));if(u&&t.length>3){let f=t.filter((g)=>g.order==="idle"||g.order==="move").map((g)=>g.id);if(f.length)r.command(this.i,{c:"move",ids:f,x:u.x,y:u.y});return}let d=Math.min(34,s.maxArmy,s.army+this.wave*s.grow);if(!this.raiding&&r.time*r.eco>s.firstRaid&&r.time-this.raidEnd>=s.rest&&t.length>=d&&!a){let f=r.buildings.filter((g)=>g.t==="tc"&&r.enemy(this.i,g.o));if(!f.length)return;f.sort((g,x)=>Math.hypot(g.x-i.x,g.y-i.y)-Math.hypot(x.x-i.x,x.y-i.y)),this.target=f[this.wave%Math.min(2,f.length)].id,this.raiding=!0,this.raidStart=r.time,this.wave++}if(this.raiding){let f=r.building(this.target);if(!f)f=r.buildings.filter((m)=>m.t==="tc"&&r.enemy(this.i,m.o)).sort((m,p)=>Math.hypot(m.x-i.x,m.y-i.y)-Math.hypot(p.x-i.x,p.y-i.y))[0],this.target=f?.id??-1;if(!f||t.length<d*0.3||r.time-this.raidStart>(170+r.map.size*0.8)/r.mv){if(this.raiding=!1,this.raidEnd=r.time,t.length)r.command(this.i,{c:"retreat",ids:t.map((x)=>x.id)});return}let g=t.filter((x)=>x.order==="idle"&&!x.target);if(g.length){let x=g.filter((p)=>Math.hypot(p.x-f.x,p.y-f.y)<6),m=g.filter((p)=>!x.includes(p));if(x.length)r.command(this.i,{c:"target",ids:x.map((p)=>p.id),id:f.id});if(m.length)r.command(this.i,{c:"move",ids:m.map((p)=>p.id),x:f.x,y:f.y})}}else if(!a){let f=r.map.size/2,g=Math.atan2(f-i.y,f-i.x),x=i.x+Math.cos(g)*7,m=i.y+Math.sin(g)*7,p=t.filter((b)=>b.order==="idle"&&!b.target&&Math.hypot(b.x-x,b.y-m)>6).map((b)=>b.id);if(p.length)r.command(this.i,{c:"move",ids:p,x,y:m})}}scout(e){let t=this.g,n=e.find((h)=>h.t==="scout"&&h.order==="idle");if(!n)return;let i=t.gifts[0];if(i&&Dn[this.level].gifts!=="none"){t.command(this.i,{c:"target",ids:[n.id],id:i.id});return}if(this.scoutLeg>14)return;let s=t.map.starts[this.i],r=this.scoutLeg++,a=r<7,o=a?14:t.map.size*0.25,l=r*0.95+this.i,c=a?s:{x:t.map.size/2,y:t.map.size/2};t.command(this.i,{c:"move",ids:[n.id],x:c.x+Math.cos(l)*o,y:c.y+Math.sin(l)*o})}gifts(e){let t=this.g;if(Dn[this.level].gifts!=="army"||!t.gifts.length||this.raiding)return;let n=e.filter((s)=>s.order==="idle"&&!s.target);if(n.length<4)return;let i=t.gifts[(this.i+t.tick)%t.gifts.length];t.command(this.i,{c:"move",ids:n.slice(0,5).map((s)=>s.id),x:i.x,y:i.y})}}var jl=Object.keys(oe),_s=Object.keys(Oe),M0=["tree","bush","mine"],x1=25000,S0=5,b1=new Set(["chat","news","peace","age","sleigh","wonder","win","hero","truce","finale"]),v1=16,_1=5;class xd{code;seats=[];clients=new Map;game=null;bots=[];paused=!1;pace=da;land=Rs;emptySince=Date.now();scenery=!1;standIns=new Map;met=[];spotted=new Set;open=!1;cam=new md;felt=[];constructor(e){this.code=e}join(e,t,n,i){this.emptySince=null;let s={pid:e,send:i,watch:n,known:new Map,synced:!1};this.clients.set(e,s);let r=this.seats.find((a)=>a.pid===e);if(r){if(r.on=!0,t)r.name=t}else if(!n&&!this.game){if(this.seats.length>=fa){let a=this.seats.findIndex((o)=>o.bot);if(a>=0)this.seats.splice(a,1)}if(this.seats.length<fa)r={pid:e,name:t||`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,faction:this.freeFaction(),on:!0,offAt:0},this.seats.push(r)}if(this.game)this.sync(s);this.lobby()}leave(e,t){let n=this.clients.get(e);if(!n||t&&n.send!==t)return;this.clients.delete(e);let i=this.seats.findIndex((s)=>s.pid===e);if(i>=0)this.seats[i].on=!1,this.seats[i].offAt=Date.now();if(this.clients.size===0)this.emptySince=Date.now();this.lobby()}freeColor(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.color===e))return e;return 0}freeTeam(){for(let e=0;e<6;e++)if(!this.seats.some((t)=>t.team===e))return e;return 0}freeFaction(){let e=mn.map((t,n)=>n).filter((t)=>!this.seats.some((n)=>n.faction===t));return e[Math.random()*e.length|0]??0}boss(){return(this.seats.find((e)=>e.pid&&e.on)??this.seats.find((e)=>e.pid))?.pid??null}lobby(){let e=this.boss();for(let t of this.clients.values()){let n={t:"lobby",pace:this.pace,land:this.land,code:this.code,you:this.seats.findIndex((i)=>i.pid===t.pid),boss:t.pid===e,phase:this.game?"game":"lobby",seats:this.seats.map(({name:i,color:s,team:r,bot:a,faction:o,on:l})=>({name:i,color:s,team:r,bot:a,faction:o,on:l||a>0})),watchers:[...this.clients.values()].filter((i)=>i.watch).length};t.send(JSON.stringify(n))}}receive(e,t){let n;try{n=JSON.parse(t)}catch{return}if(!n||typeof n!=="object")return;let i=this.clients.get(e);if(!i)return;let s=this.seats.findIndex((a)=>a.pid===e),r=this.boss()===e;switch(n.t){case"ping":i.send(JSON.stringify({t:"pong",at:n.at}));return;case"eyes":i.noEyes=n.on===!1;return;case"cmd":if(this.game&&s>=0&&!this.paused&&n.cmd&&typeof n.cmd==="object")try{this.game.command(s,n.cmd)}catch(a){console.error("Ungültiger Befehl",a)}return;case"shout":if(s>=0&&ba[Number(n.i)])this.game?.events.push({to:-1,d:["chat",s,ba[Number(n.i)]]});return;case"pause":if(this.game&&s>=0&&this.game.winner<0)this.paused=!this.paused,this.game.events.push({to:-1,d:["chat",s,this.paused?"macht Pause":"spielt weiter"]}),this.flush();return;case"again":if(r&&this.game&&this.game.winner>=0)this.endGame();return}if(this.game)return;if(n.t==="me"&&s>=0){let a=this.seats[s];if(typeof n.name==="string"&&n.name.trim())a.name=n.name.trim().slice(0,14);if(mn[Number(n.faction)])a.faction=Number(n.faction);if(n.color==="next"){let o=a.color;do o=(o+1)%6;while(o!==a.color&&this.seats.some((l)=>l!==a&&l.color===o));a.color=o}if(n.team==="next")a.team=(a.team+1)%Math.max(2,this.seats.length)}if(r){let a=Number(n.i),o=this.seats[a];if(n.t==="pace")this.pace=(this.pace+1)%ns.length;if(n.t==="land")this.land=(this.land+1)%Li.length;if(n.t==="bot+"&&this.seats.length<fa){let l=["Schneekönigin","Knecht Ruprecht","Nussknacker","Frau Holle","Krampus","Zimtstern"].filter((c)=>!this.seats.some((h)=>h.name===c));this.seats.push({pid:null,name:l[0]??"Computer",color:this.freeColor(),team:this.freeTeam(),bot:Tf,faction:this.freeFaction(),on:!0,offAt:0})}else if(n.t==="bot"&&o?.bot)o.bot=o.bot%(Oo.length-1)+1;else if(n.t==="faction"&&o?.bot&&mn[Number(n.f)])o.faction=Number(n.f);else if(n.t==="kick"&&o&&o.pid!==e)this.seats.splice(a,1);else if(n.t==="team"&&o)o.team=(o.team+1)%Math.max(2,this.seats.length);else if(n.t==="start"){let l=this.start();if(l)i.send(JSON.stringify({t:"err",msg:l}));return}}this.lobby()}start(e=Math.random()*1e9|0){if(this.seats=this.seats.filter((t)=>t.bot||t.on),this.seats.length<2)return"Es fehlt ein Gegner. Füge einen Computer hinzu oder warte auf Mitspieler.";if(new Set(this.seats.map((t)=>t.team)).size<2)return"Alle sind im selben Team. Ändere mindestens ein Team.";this.game=new fd(this.seats.map((t)=>({name:t.name,team:t.team,color:t.color,bot:t.bot,faction:t.faction})),e,this.pace,this.land),this.bots=this.seats.flatMap((t,n)=>t.bot?[new Jl(this.game,n,t.bot)]:[]),this.standIns.clear(),this.paused=!1,this.met=this.seats.map(()=>new Set),this.spotted.clear(),this.cam.reset(),this.open=!1;for(let t of this.clients.values())this.sync(t);return this.lobby(),null}endGame(){this.game=null,this.bots=[],this.seats=this.seats.filter((e)=>e.bot||e.on);for(let e of this.clients.values())if(e.known.clear(),e.synced=!1,!e.watch&&!this.seats.some((t)=>t.pid===e.pid)&&this.seats.length<fa)this.seats.push({pid:e.pid,name:`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,faction:this.freeFaction(),on:!0,offAt:0});this.lobby()}sync(e){let t=this.game;e.known.clear(),e.synced=!0;let n=this.seats.findIndex((s)=>s.pid===e.pid);if(n<0&&!this.scenery)return this.screen(e,[]);let i={t:"start",mv:t.mv,peace:t.peace,you:n,size:t.map.size,seed:t.map.seed,terrain:t.map.terrain.join(""),starts:t.map.starts,nodes:t.nodes.map((s)=>[s.id,M0.indexOf(s.t),s.tx,s.ty]),players:t.players.map(({name:s,color:r,team:a,bot:o,faction:l})=>({name:s,color:r,team:a,bot:o,faction:l})),explored:n>=0?t.explored[n].join(""):""};e.send(JSON.stringify(i))}tick(){let e=this.game;if(!e||this.paused)return;for(let n of this.bots)n.step();let t=Date.now();this.seats.forEach((n,i)=>{if(!n.pid)return;if(n.on)this.standIns.delete(i);else if(t-n.offAt>x1){let s=this.standIns.get(i);if(!s)s=new Jl(e,i,Af),this.standIns.set(i,s),e.events.push({to:-1,d:["news",`${n.name} ist weg, der Computer übernimmt`]});s.step()}}),e.step(),this.flush()}discover(){let e=this.game,t=e.map.size;e.players.forEach((s,r)=>{if(!s.alive)return;for(let a of e.buildings){if(e.ally(r,a.o)||this.met[r].has(a.o)&&this.spotted.has(a.id))continue;for(let o=a.ty;o<a.ty+a.size;o++)for(let l=a.tx;l<a.tx+a.size;l++)if(e.vis[r][o*t+l])this.met[r].add(a.o),this.spotted.add(a.id)}});let n=e.players.map((s,r)=>r).filter((s)=>e.players[s].alive),i=n.filter((s)=>this.seats[s].pid);this.open||=e.winner>=0||(i.length?i:n).every((s)=>n.every((r)=>e.ally(s,r)||this.met[s].has(r)))}screen(e,t){let n=this.game,i=n.buildings.find((r)=>r.t==="wonder"&&r.prog>=1),s={t:"tv",k:n.tick,pause:this.paused,size:n.map.size,open:this.open,fight:this.cam.on&&!e.noEyes,v:t,b:[],a:[],players:n.players.map(({name:r,color:a,team:o,bot:l,faction:c})=>({name:r,color:a,team:o,bot:l,faction:c})),pl:this.stats(),met:this.seats.map((r,a)=>r.pid?[...this.met[a]]:null),wonder:i?[i.o,Math.max(0,Math.ceil(_r-(n.time-i.since)))]:null};if(this.open){let r=[...n.map.terrain].map(String);for(let l of n.nodes)r[l.ty*n.map.size+l.tx]=String(M0.indexOf(l.t)+2);let a=r.join("");if(e.known.get("map")!==a)e.known.set("map",a),s.map=a;let o=n.buildings.filter((l)=>this.spotted.has(l.id));s.b=n.buildings.filter((l)=>n.winner>=0||o.some((c)=>c.o===l.o&&Math.hypot(c.x-l.x,c.y-l.y)<v1)).map((l)=>[_s.indexOf(l.t),l.o,l.tx,l.ty,Math.floor(l.prog*100)]),s.a=this.troops()}e.send(JSON.stringify(s))}spied(e){let t=this.game;return t.winner>=0||t.players.some((n,i)=>n.alive&&!t.ally(i,e.o)&&t.vis[i][(e.y|0)*t.map.size+(e.x|0)]===1)}troops(){let e=this.game,t=[];for(let n of e.units){if(n.inside||n.t==="scout"||!oe[n.t].military||!this.spied(n))continue;let i=t.filter((s)=>s.o===n.o&&s.list.some((r)=>Math.hypot(r.x-n.x,r.y-n.y)<_1));if(i.length)t=t.filter((s)=>!i.includes(s));t.push({id:Math.min(n.id,...i.map((s)=>s.id)),o:n.o,list:[n,...i.flatMap((s)=>s.list)]})}return t.map(({id:n,o:i,list:s})=>{let r=(c,h=s)=>h.reduce((u,d)=>u+c(d),0)/h.length,a=s.filter((c)=>c.anim===1),o=a.length*2>s.length?Math.atan2(r((c)=>Math.sin(c.dir),a),r((c)=>Math.cos(c.dir),a)):null,l=(c)=>Math.round(c*100)/100;return[n,i,l(r((c)=>c.x)),l(r((c)=>c.y)),s.length,o===null?-1:l((o+2*Math.PI)%(2*Math.PI)),s.some((c)=>c.anim===6)?1:0]})}stats(){return this.game.players.map((e)=>[e.age,e.alive?1:0,e.pop,Math.round(e.stats.gathered),e.stats.kills,e.stats.lost,e.stats.gifts,e.rave&&e.alive?1+Math.floor((this.game.time-e.rave)*10):0,e.sparta?1:0,e.candles,Math.ceil(e.finale),Math.max(0,Math.ceil(this.game.truce-this.game.time))])}flush(){let e=this.game;if(e.tick%S0===0||e.winner>=0)this.discover();let t=e.map.size,n=new Map,i=new Map;for(let h of e.units){if(h.inside)continue;let u=[h.id,0,jl.indexOf(h.t),h.o,Math.round(h.x*32),Math.round(h.y*32),Math.ceil(h.hp/h.mhp*100),h.anim,(Math.round(h.dir/6.2832*64)%64+64)%64,h.carry>=3?h.ck==="food"?1:h.ck==="wood"?2:3:0,h.burn>0?1:0,h.tier+1,(h.rage>e.time?1:0)|(h.ward>e.time?2:0)|(h.weak>e.time?4:0)|(h.stun>e.time?8:0)|(h.daze>e.time?32:0)];i.set(h.id,u),n.set(h.id,u.join())}for(let h of e.buildings){let u=[h.id,1,_s.indexOf(h.t),h.o,h.tx,h.ty,Math.ceil(h.hp/h.mhp*100),Math.floor(h.prog*100),e.players[h.o].age,(h.queue.length?1:0)+(h.burn>0?2:0),h.t==="tower"?e.players[h.o].towers:h.t==="castle"?e.players[h.o].castles:e.players[h.o].walls];i.set(h.id,u),n.set(h.id,u.join())}for(let h of e.gifts){let u=[h.id,3,0,-1,Math.round(h.x*32),Math.round(h.y*32)];i.set(h.id,u),n.set(h.id,u.join())}let{events:s,gone:r}=e;e.events=[],e.gone=[];let a=this.stats(),o=!this.scenery&&[...this.clients.values()].some((h)=>h.synced&&!h.noEyes&&!this.seats.some((u)=>u.pid===h.pid)),l=o&&!this.paused&&e.tick%Kl===0;if(!o)this.cam.reset();else if(l)this.cam.step(e);if(this.cam.on)this.felt.push(...s.map((h)=>h.d));else this.felt.length=0;let c=l&&this.cam.on?JSON.stringify(this.cam.frame(e,i,this.felt.splice(0),(h)=>h.k===0?this.spied(h):this.spotted.has(h.id))):"";for(let h of this.clients.values()){if(!h.synced)continue;let u=this.seats.findIndex((y)=>y.pid===h.pid);if(u<0&&!this.scenery){let y=s.filter((M)=>M.to===-1&&b1.has(M.d[0])).map((M)=>M.d);if(y.length||this.paused||e.tick%S0===0)this.screen(h,y);if(c&&!h.noEyes)h.send(c);continue}let f=u<0||e.winner>=0||!e.players[u].alive?null:e.vis[u],g=[],x=[],m=(y,M)=>!f||f[(M|0)*t+(y|0)]===1,p=(y)=>{if(!f||e.ally(u,y.o))return!0;for(let M=y.ty;M<y.ty+y.size;M++)for(let R=y.tx;R<y.tx+y.size;R++)if(f[M*t+R])return!0;return!1},b=new Set,v=(y)=>{let M=String(y),R=n.get(y);if(b.add(M),h.known.get(M)!==R)h.known.set(M,R),g.push(i.get(y))};for(let y of e.units)if(!y.inside&&(e.ally(u,y.o)||m(y.x,y.y)||y.tier>=0&&e.players[y.o].finale>0))v(y.id);for(let y of e.gifts)v(y.id);for(let y of e.buildings)if(p(y))v(y.id);else if(h.known.has(String(y.id)))b.add(String(y.id));for(let[y,M]of h.known){if(b.has(y)||y[0]==="b")continue;let R=M.split(",");if(R[1]==="1"&&f){let P=Oe[_s[Number(R[2])]].size,I=!1;for(let z=0;z<P;z++)for(let L=0;L<P;L++)if(f[(Number(R[5])+z)*t+Number(R[4])+L])I=!0;if(!I)continue}h.known.delete(y),x.push(Number(y))}let _=[];if(u>=0)for(let y of e.buildings){if(y.o!==u)continue;let M=[y.id,y.queue.map((I)=>[I.hero!==void 0?`hero${I.hero+1}`:I.u??I.tech,Math.round((1-I.left/I.total)*50)*2]),y.rally?[y.rally.x,y.rally.y]:0,y.rallyRes??0,y.auto??0,y.held],R="b"+y.id,P=JSON.stringify(M);if(h.known.get(R)!==P)h.known.set(R,P),_.push(M)}let E=u>=0?e.players[u]:null,A={t:"s",k:e.tick,e:g,r:x,n:r,b:_,pl:a,pause:this.paused,v:s.filter((y)=>(y.to===-1||y.to===u)&&(!y.see||m(Number(y.d[y.d[0]==="shot"?1:2]),Number(y.d[y.d[0]==="shot"?2:3]))||y.d[0]==="shot"&&m(Number(y.d[3]),Number(y.d[4])))).map((y)=>y.d),me:E?[Math.floor(E.food),Math.floor(E.wood),Math.floor(E.gold),E.pop,E.cap,E.age,E.bell?1:0,Math.round(e.rates.food),Math.round(e.rates.wood),E.path.reduce((y,M)=>y|1<<ya.indexOf(M),0),...Ni.map((y)=>E[y]),Math.max(0,Math.ceil(E.heroAt-e.time)),Math.max(0,Math.ceil(E.powerAt-e.time))]:void 0};h.send(JSON.stringify(A))}}}var Ql=1000/Ln;function M1(e,t){try{let n=localStorage.getItem(e);if(n)return n;let i=t();return localStorage.setItem(e,i),i}catch{return t()}}var S1=()=>Array.from({length:12},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),w0=M1("wr-pid",S1),bd=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join("");function E0(e,t,n,i,s){let r=null,a=!1,o=0,l=()=>`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/winterreich?${new URLSearchParams({room:e,pid:n?"tv"+w0:w0,name:t,watch:n?"1":"0"})}`,c=()=>{if(clearTimeout(o),a)return;r=new WebSocket(l()),r.onopen=()=>s(!0),r.onmessage=(u)=>i(JSON.parse(u.data)),r.onclose=()=>{if(a)return;s(!1),o=setTimeout(c,1200)}},h=()=>{if(!document.hidden&&r&&r.readyState>1)c()};return document.addEventListener("visibilitychange",h),c(),{local:!1,send:(u)=>{if(r?.readyState===1)r.send(JSON.stringify(u))},close:()=>{a=!0,clearTimeout(o),document.removeEventListener("visibilitychange",h),r?.close()}}}function vd(e,t,n){let i=new xd("SOLO");i.scenery=t,i.join("me",e,t,(a)=>n(JSON.parse(a)));let s=performance.now(),r=setInterval(()=>{let a=performance.now();if(a-s>1000)s=a-Ql;while(a-s>=Ql)s+=Ql,i.tick()},25);return{local:!0,host:i,send:(a)=>i.receive("me",JSON.stringify(a)),close:()=>clearInterval(r)}}var _d=420;class ec{mesh;n=0;pos=new Rn(new Float32Array(_d*4),4);kind=new Rn(new Float32Array(_d*2),2);constructor(e){let t=new Zr;t.setAttribute("position",new tt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("iPos",this.pos),t.setAttribute("iKind",this.kind),this.mesh=new sn(t,new Bt({transparent:!0,depthWrite:!1,blending:Gr,blendSrc:Vr,blendDst:Xr,uniforms:{uTime:e.uTime,uNight:e.uNight},vertexShader:`attribute vec4 iPos; attribute vec2 iKind; varying vec2 vU; varying vec2 vK;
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
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}begin(){this.n=0}add(e,t,n,i,s,r){if(this.n>=_d)return;this.pos.setXYZW(this.n,e,t,n,i),this.kind.setXY(this.n++,s%97,r)}end(){this.mesh.geometry.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[this.pos,this.kind])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}var T0=60;class Md{t={value:0};mesh;m=new lt;q=new un;e=new en;p=new U;s=new U;constructor(e){let t=[[0.3,0.02,0,0],[-0.2,0,0.06,0],[-0.2,0,-0.06,0],[0.3,0.02,0,0],[-0.2,-0.05,0,0],[-0.2,0.05,0,0],[-0.18,0,0,0],[-0.4,0,0.1,0],[-0.4,0,-0.1,0]];for(let i of[1,-1])t.push([0.14,0.02,0.03*i,0],[-0.12,0.02,0.03*i,0],[0.02,0,0.26*i,0.5],[-0.12,0.02,0.03*i,0],[-0.1,0,0.26*i,0.5],[0.02,0,0.26*i,0.5],[0.02,0,0.26*i,0.5],[-0.1,0,0.26*i,0.5],[-0.14,0,0.55*i,1]);let n=new Et;n.setAttribute("position",new tt(t.flatMap((i)=>i.slice(0,3)),3)),n.setAttribute("w",new tt(t.map((i)=>i[3]),1)),this.mesh=new Ci(n,new Bt({uniforms:{uT:this.t},side:tn,vertexShader:"attribute float w; uniform float uT; varying float vL; void main(){ float ph=instanceMatrix[3][0]*.0+float(gl_InstanceID)*1.7, f=sin(uT*10.+ph)*(.55+.45*sin(uT*.8+ph)); vec3 p=position; p.y+=w*f*.42; p.z*=1.-.22*w*abs(f); vL=.86+.14*f*w; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(p,1.); }",fragmentShader:"varying float vL; void main(){ gl_FragColor=vec4(vec3(1.,.985,.94)*vL,1.); }"}),T0),this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}draw(e,t,n,i,s){if(this.mesh.visible=t>0.01,!this.mesh.visible)return;let r=this.t.value+=e;for(let a=0;a<T0;a++){let o=a*0.618%1,l=a%3?1:-1,c=s*(0.12+0.62*o)*(0.35+0.65*t),h=a*2.4+l*r*(1.5+o)/Math.max(3,c)*2.2;this.p.set(n+Math.cos(h)*c,0.6+(3.4+3*(a*0.37%1))*t+0.35*Math.sin(r*0.9+a),i+Math.sin(h)*c),this.mesh.setMatrixAt(a,this.m.compose(this.p,this.q.setFromEuler(this.e.set(0.28*l,-h-l*Math.PI/2,0,"YXZ")),this.s.setScalar(0.62)))}this.mesh.instanceMatrix.needsUpdate=!0}}var tc=new De,A0=new lt,w1=new un,R0=new en;class hi{pos=[];col=[];mat=[];part=[];add(e,t,n=0,i=0,s=0,r={}){let o=(e.index?e.toNonIndexed():e).getAttribute("position");R0.set(...r.rot??[0,0,0]),A0.compose(new U(n,i,s),w1.setFromEuler(R0),new U(...r.s??[1,1,1]));let l=new U;tc.set(t);let c=1;for(let h=0;h<o.count;h++){if(l.fromBufferAttribute(o,h).applyMatrix4(A0),r.jitter&&h%3===0)c=1+Math.sin(h*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(l.x,l.y,l.z),this.col.push(tc.r*c,tc.g*c,tc.b*c),this.mat.push(r.team??0,r.glow??0);let u=r.pivot??[0,0,0];this.part.push(u[0],u[1],u[2],r.part??0)}return this}box(e,t,n,i,s,r,a,o){return this.add(new oi(e,t,n),i,s,r,a,o)}cyl(e,t,n,i,s,r,a,o,l){return this.add(new li(e,t,n,i),s,r,a,o,l)}cone(e,t,n,i,s,r,a,o){return this.add(new Xa(e,t,n),i,s,r,a,o)}ball(e,t,n,i,s,r){return this.add(new Ks(e,7,5),t,n,i,s,r)}rock(e,t,n,i,s,r){return this.add(new qa(e,0),t,n,i,s,r)}gable(e,t,n,i,s,r,a,o){let l=new Za([new ae(-t/2,0),new ae(t/2,0),new ae(0,n)]),c=new Ka(l,{depth:e,bevelEnabled:!1});return c.translate(0,0,-e/2),c.rotateY(Math.PI/2),this.add(c,i,s,r,a,o)}roof(e,t,n,i,s,r,a,o=0,l=0.62){let c=[0,o?Math.PI/2:0,0];this.gable(e,t,n,i,s,r,a,{rot:c,team:1,jitter:0.14});let h=n*l;return this.gable(e+0.08,t*l+0.1,h+0.09,"#f7fbff",s,r+n-h,a,{rot:c}),this}walls(e,t,n,i,s,r,a,o="#5a3a22"){this.box(e,t,n,i,s,r+t/2,a);for(let l of[-1,1])for(let c of[-1,1])this.box(0.09,t,0.09,o,s+l*e/2,r+t/2,a+c*n/2);return this.box(e+0.06,0.08,n+0.06,o,s,r+t,a),this.box(e+0.05,0.07,n+0.05,o,s,r+t*0.45,a),this}window(e,t,n,i,s=0.2){return this.box(i==="x"?0.05:s,s*1.2,i==="x"?s:0.05,"#ffc85a",e,t,n,{glow:0.9}),this.box(i==="x"?0.09:s+0.08,0.05,i==="x"?s+0.08:0.09,"#f7fbff",e,t-s*0.68,n)}flag(e,t,n,i,s=1){return this.cyl(0.025,0.03,i,5,"#7a5836",e,t+i/2,n),this.box(0.42*s,0.26*s,0.03,"#ffffff",e+0.22*s,t+i-0.15*s,n,{team:1}),this.ball(0.045,"#f4c542",e,t+i,n)}build(){let e=new Et;return e.setAttribute("position",new tt(this.pos,3)),e.setAttribute("color",new tt(this.col,3)),e.setAttribute("aMat",new tt(this.mat,2)),e.setAttribute("aPart",new tt(this.part,4)),e.computeVertexNormals(),e}}var E1="#c99a78",C0="#5e4128",T1="#33241a",Sd="#e8eef7",ea="#c9973a";function nc(e,t,n,i,s,r){e.box(s,s*0.8,s,r,t,n+s*0.4,i).box(s*1.08,s*0.18,s*1.08,r,t,n+s*0.78,i),e.box(s*0.2,s*0.9,s*1.1,"#fff3cf",t,n+s*0.45,i).box(s*1.1,s*0.9,s*0.2,"#fff3cf",t,n+s*0.45,i);for(let a of[-1,1])e.ball(s*0.17,"#fff3cf",t+a*s*0.16,n+s*1,i,{s:[1.2,0.8,0.6]})}var I0=()=>{let e=new hi;return nc(e,0,0,0,0.75,"#e0283f"),e};function P0(){let e=new hi;for(let t of[-0.5,0.5])for(let n of[-0.5,0.5])e.box(0.03,1,0.03,"#b98d54",t,0.5,n);for(let t of[0.35,0.75])for(let n of[-0.5,0.5])e.box(1,0.02,0.03,"#a8753f",0,t,n).box(0.03,0.02,1,"#a8753f",n,t,0);for(let t of[-0.5,0.5])e.box(1.05,0.018,0.02,"#a8753f",0,0.5,t,{rot:[0,0,0.4]});return e}function L0(){let e=new hi;e.box(1.5,0.45,0.85,"#c22338",-1.1,0.5,0).box(0.25,0.75,0.85,"#c22338",-1.8,0.8,0).box(0.2,0.3,0.85,"#c22338",-0.35,0.8,0,{rot:[0,0,-0.4]}),e.box(1.6,0.06,0.92,ea,-1.1,0.74,0);for(let t of[-0.36,0.36])e.box(2,0.06,0.07,ea,-1,0.1,t).box(0.06,0.24,0.05,ea,-0.6,0.2,t).box(0.06,0.24,0.05,ea,-1.6,0.2,t);nc(e,-1.55,0.72,0.18,0.4,"#2f8a55"),nc(e,-1.5,0.72,-0.2,0.36,"#2f6fe0"),e.ball(0.34,"#8f6238",-1.7,1.15,0),e.cyl(0.18,0.28,0.5,8,"#d3263b",-0.85,1,0).ball(0.18,E1,-0.83,1.36,0).ball(0.17,Sd,-0.75,1.25,0).cone(0.18,0.38,8,"#d3263b",-0.88,1.62,0,{rot:[0,0,0.3]}).cyl(0.2,0.2,0.07,8,Sd,-0.84,1.45,0).ball(0.07,Sd,-0.98,1.8,0);for(let[t,n]of[[0.8,0.28],[0.8,-0.28],[2,0.28],[2,-0.28]]){e.box(0.72,0.28,0.24,"#8b6240",t,0.75,n).box(0.16,0.36,0.15,"#8b6240",t+0.38,0.98,n,{rot:[0,0,-0.5]}).box(0.28,0.15,0.15,"#8b6240",t+0.54,1.12,n),e.box(0.1,0.3,0.26,"#d3263b",t+0.12,0.75,n);for(let i of[-1,1])e.box(0.03,0.32,0.03,"#caa777",t+0.45,1.34,n+i*0.09,{rot:[i*0.4,0,0.3]});e.box(0.09,0.36,0.09,"#8b6240",t+0.32,0.5,n,{rot:[0,0,0.9]}).box(0.09,0.36,0.09,"#8b6240",t-0.32,0.5,n,{rot:[0,0,-0.8]})}e.ball(0.07,"#ff3b3b",2.72,1.13,0.28,{glow:1.4});for(let t of[-0.12,0.12])e.box(2.6,0.02,0.02,T1,0.9,0.85,t);return e}function N0(){let e=new hi().cyl(0.17,0.09,0.13,9,"#3a322b",0,0.37,0).cyl(0.18,0.18,0.03,9,"#54483b",0,0.44,0).cyl(0.13,0.13,0.03,8,"#ff7a2a",0,0.45,0,{glow:1.6});for(let t=0;t<3;t++){let n=t*2.094;e.box(0.03,0.4,0.03,"#2c2621",Math.cos(n)*0.1,0.18,Math.sin(n)*0.1,{rot:[Math.sin(n)*0.25,0,-Math.cos(n)*-0.25]})}return e}function D0(){let e=new hi().cyl(0.03,0.04,2.1,6,C0,0,1.05,0).box(0.05,0.05,0.62,C0,0.03,1.98,0).ball(0.06,ea,0,2.13,0);for(let t=0;t<5;t++)e.box(0.03,0.2,0.5-(t===4?0.14:0),"#ffffff",0.06+Math.sin(t*1.1)*0.02,1.85-t*0.19,0,{team:1});for(let t=0;t<3;t++)e.box(0.04,0.09,0.09,ea,0.075,1.72-t*0.24,0,{rot:[0.78,0,0]});return e}function U0(e){let t=new hi,n=["#ff5a3c","#ffc24a","#ffe9b0","#ff8a3c"];for(let i=0;i<90;i++){let s=(i+0.5)/90,r=e*(0.1+s*0.82),a=e*0.165*(1-s)**0.8+0.05,o=i*2.39996;t.ball(0.075+i%3*0.02,n[i%4],Math.cos(o)*a,r,Math.sin(o)*a,{glow:1.8})}for(let i=0;i<5;i++){let s=i/5*6.283+1.57;t.cone(0.13,0.5,4,"#ffd76a",0,e+Math.sin(s)*0.22,Math.cos(s)*-0.22,{rot:[s-1.57,0,0],glow:2.2})}for(let[i,s,r,a]of[[1.25,1.1,0.42,"#8f1f2a"],[0.75,1.4,0.32,"#27406f"],[-1.2,1.15,0.38,"#2d5a3c"],[1.4,0.2,0.3,"#8a6a2a"]])nc(t,i,0,s,r,a);return t}function F0(){let e=new hi().cyl(0.36,0.26,0.32,12,"#a9773f",0,0.16,0,{jitter:0.3}).cyl(0.38,0.38,0.05,12,"#6e4823",0,0.32,0);for(let t=0;t<13;t++)e.ball(0.11,t%3?"#c01f2b":"#e2473a",Math.cos(t*2.4)*0.075*Math.sqrt(t),0.42-t*0.006,Math.sin(t*2.4)*0.075*Math.sqrt(t),{glow:0.12});return e}function k0(){let e=new hi;for(let[t,n]of[[0.11,-0.22],[0.11,0],[0.11,0.22],[0.3,-0.11],[0.3,0.11],[0.48,0]])e.cyl(0.11,0.11,0.85,8,"#6b4526",0,t,n,{rot:[0,0,Math.PI/2],jitter:0.25}).cyl(0.085,0.085,0.87,8,"#d6a566",0,t,n,{rot:[0,0,Math.PI/2]});return e}function O0(){let e=new hi;for(let[t,n,i,s]of[[0,0.16,0,0.27],[0.3,0.12,0.1,0.18],[-0.28,0.12,0.14,0.2],[0.05,0.12,0.32,0.17],[0.06,0.4,0.02,0.18],[-0.16,0.3,0.2,0.13]])e.rock(s,"#f0a92a",t,n,i,{glow:0.22,jitter:0.3});return e}var sr="varying vec3 vWorld; varying vec4 vMood; uniform vec4 uAir;",A1=`
attribute vec2 aMat;
attribute vec4 aPart;
attribute vec3 iTeam;
attribute vec4 iAnim; // Schrittphase, Gehstärke, Aktion (0..1, <0 = keine), Code (Werkzeug + 4*Traglast)
varying vec2 vMat;
varying float vBuild;
${sr}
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
`,R1=`
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`,wd=`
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
`,ac=`
{
  vec2 cp = vWorld.xz * .045 + uAir.xy;
  float cs = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * sin(cp.y * 2.3 + sin(cp.x * 1.3)) + .5 * sin(cp.x * 5.1 + cp.y * 3.7);
  vMood = vec4(mix(mix(vec3(.60, .66, .78), vec3(1.08, 1.05, 1.), smoothstep(-.75, .35, cs)), vec3(1.), uAir.z), mix(1.1, 2.5, uAir.z) * exp(-max(vWorld.y - .4, 0.) * .5));
}`,Id=`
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
}`,Pd="uniform sampler2D uFog, uGlow; uniform vec3 uHaze; uniform vec2 uRes; uniform float uSize, uFogOn, uTime, uNight;",G0=`
vec3 relief(vec3 pos, vec3 n, float h, float k) {
  vec3 sx = dFdx(pos), sy = dFdy(pos), r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  // Ganz nah zeigt die Textur einzelne Körner: dort schwächer, sonst rauscht es
  g *= clamp(length(sx) * 42., .2, 1.);
  return normalize(abs(det) * n - g);
}`;function B0(e,t,n,i,s,r){let a=r?new js({side:tn}):new Qa({color:"#ffffff",specular:new De(s.shine,s.shine,s.shine),shininess:34,side:tn}),o=e.models[t],l={uLo:{value:new U(...o.lo)},uExt:{value:new U(o.hi[0]-o.lo[0],o.hi[1]-o.lo[1],o.hi[2]-o.lo[2])},uBones:{value:e.bones[t]??null},uArr:{value:n},uSnow:{value:s.snow}};return a.onBeforeCompile=(c)=>{if(Object.assign(c.uniforms,i,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 aUv; attribute vec4 aInf; attribute vec3 iTeam; attribute vec4 iAnim;
      uniform vec3 uLo, uExt; uniform highp sampler2D uBones;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; ${sr} varying vec3 vUpN; varying float vBuild; varying float vAo;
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
        vWorld = (instanceMatrix * vec4(transformed, 1.)).xyz; ${ac}
        vUpN = ${r?"vec3(0., 1., 0.)":"mat3(instanceMatrix) * objectNormal"};`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray;
      varying vec3 vUvw; varying vec3 vTeam; varying float vFlag; ${sr} varying vec3 vUpN; varying float vBuild; varying float vAo;
      uniform sampler2DArray uArr; uniform float uSnow, uClear; ${Pd}
      ${r?"":G0}`).replace("#include <clipping_planes_fragment>",`if (vBuild < 0.) discard;
        ${s.skin&&!r?"if (distance(vWorld, cameraPosition) < uClear) discard;":""}
        vec4 tx = texture(uArr, vec3(vUvw.xy, floor(vUvw.z + .5)));
        if (vFlag > 1.5 && vFlag < 2.5 && tx.a < ${s.leaf?".34":".45"}) discard;`),r)return;c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`
        vec3 alb = tx.rgb;
        ${s.skin?`bool neon = vTeam.r > 1.5; vec3 lamp = vTeam - vec3(2., 0., 0.);
        if (neon) {
          // Partygast: schwarze Kleidung, Haut bleibt Haut, Teamstoff leuchtet
          float g0 = dot(alb, vec3(.33));
          bool bare = vFlag < .5 && alb.r > alb.g * 1.22 && alb.g > alb.b * 1.12 && g0 > .09 && g0 < .62;
          if (!bare) alb = vec3(g0 * .16) + (vFlag > .5 && vFlag < 1.5 ? lamp * (1. - tx.a) * .9 : vec3(0.));
        } else`:""}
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
        reflectedLight.indirectDiffuse += diffuseColor.rgb * uHaze * rim * ${s.skin?"1.5":".5"};
        ${s.skin?"if (neon) reflectedLight.indirectDiffuse += lamp * (rim * 1.5 + (vFlag > .5 && vFlag < 1.5 ? .35 * (1. - tx.a) : 0.));":""}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Id)},a.customProgramCacheKey=()=>"model"+r+JSON.stringify({...s,snow:0}),a}var Ed={skin:!1,snow:0.86,relief:0.05,build:!0,shine:0.05},Td={heroFoot:1.36,heroBow:1.3,heroHorse:1.24,heroBeast:1.12,heroGiant:3};function ta(e,t,n=1){let i=t>=3?2:1;if(e==="villager")return n%2?"villager":"villagerF";return e==="spear"||e==="sword"||e==="archer"||e==="knight"?e+i:e}function ic(e,t,n,i=0){if(e==="wall"||e==="gate")return`w${i+1}_${e}`;if(e==="tower"||e==="castle")return e+(i+1);if(e==="tc")return t<=1?"tc1":t<=3?"tc2":"tc3";return e==="house"&&n%3===0?"house2":e}var z0=new Map;function Ad(e,t,n){let i=e.bones[t].image,s=(a,o,l)=>[0,1,2].map((c)=>{let h=(l*i.width+a*3+c)*4,u=(d)=>nr.fromHalfFloat(i.data[h+d]);return u(0)*o[0]+u(1)*o[1]+u(2)*o[2]+u(3)}),r=z0.get(t);if(!r){let{lo:a,hi:o}=e.models[t],l=new Map;for(let{g:h}of e.geo[t]){let u=h.getAttribute("position"),d=h.getAttribute("aInf").array;for(let f=0;f<u.count;f++){let g=d[f*4],x=l.get(g)??[0,0,0,0];for(let m=0;m<3;m++)x[m]+=a[m]+u.getComponent(f,m)*(o[m]-a[m]);x[3]++,l.set(g,x)}}let c=-1/0;for(let[h,u]of l){let d=[u[0]/u[3],u[1]/u[3],u[2]/u[3]],[f,g,x]=s(h,d,e.models[t].clips.idle[0]),m=u[3]===107||u[3]===190;if(!m&&(u[3]<20||Math.abs(f)>0.2||Math.abs(x)>0.12))continue;let p=g+(m?10:u[3]===65&&g>0.9?5:u[3]>=90?0.1:0);if(p>c)c=p,r={bone:h,at:d}}z0.set(t,r??={bone:0,at:[0,1.1,0]})}return s(r.bone,r.at,n)}class rc{name;cap;n=0;meshes=[];index=[];isLow=!1;mat4;team;anim;constructor(e,t,n,i,s){this.name=t;this.cap=n;this.team=new Rn(new Float32Array(n*3),3),this.anim=new Rn(new Float32Array(n*4),4),this.mat4=new Rn(new Float32Array(n*16),16);for(let r of e.geo[t]){let a=r.g.clone();a.setAttribute("iTeam",this.team),a.setAttribute("iAnim",this.anim);let o=new Ci(a,B0(e,t,r.tex,i,s,!1),1);o.instanceMatrix=this.mat4,o.customDepthMaterial=B0(e,t,r.tex,i,s,!0),o.frustumCulled=!1,o.castShadow=o.receiveShadow=!0,o.count=0,this.meshes.push(o),this.index.push({full:a.index,low:r.low})}}detail(e){if(e===this.isLow)return;this.isLow=e,this.meshes.forEach((t,n)=>{let i=this.index[n];t.geometry.setIndex(e&&i.low?i.low:i.full)})}begin(){this.n=0}add(e,t,n,i,s,r,a=1,o=1,l=0,c=0,h=s,u=s){if(this.n>=this.cap)return;let d=this.mat4.array,f=this.n*16,g=Math.cos(i)*s,x=Math.sin(i)*s;d[f]=g/s*u,d[f+1]=0,d[f+2]=-x/s*u,d[f+3]=0,d[f+4]=0,d[f+5]=h,d[f+6]=0,d[f+7]=0,d[f+8]=x,d[f+9]=0,d[f+10]=g,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}addMatrix(e,t,n=1,i=1){if(this.n>=this.cap)return;e.toArray(this.mat4.array,this.n*16),this.team.setXYZ(this.n,t.r,t.g,t.b),this.anim.setXYZW(this.n++,n,i,0,0)}end(){for(let e of this.meshes)e.count=this.n,e.visible=this.n>0;if(!this.n)return;for(let[e,t]of[[this.mat4,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}shadows(e){for(let t of this.meshes)t.castShadow=e}}function sc(e,t,n){e.onBeforeCompile=(i)=>{Object.assign(i.uniforms,t,{uBuilding:{value:n.building?1:0}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${sr}`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`+ac);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
`+A1).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":R1)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+wd).replace(`#include <begin_vertex>
`+wd,`#include <begin_vertex>
`+wd+`
// Fahnen wehen
if (aMat.x > .5) transformed.x += sin(uTime * 3.2 + transformed.y * 3.5 + instanceMatrix[3].x) * .07 * clamp(abs(transformed.z) * 3. + .4, 0., 1.);`).replace("#include <color_vertex>",`vColor.rgb = mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x);
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`+ac);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      ${sr} ${n.plain?"":"varying vec2 vMat; varying float vBuild;"}
      ${Pd}`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+Id)},e.customProgramCacheKey=()=>JSON.stringify(n)}class Cd{cap;mesh;n=0;team;anim;constructor(e,t,n,i){this.cap=t;let s=e.clone();if(this.team=new Rn(new Float32Array(t*3),3),this.anim=new Rn(new Float32Array(t*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new Ci(s,n,t),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,r,a=0,o=0,l=-1,c=0,h=s,u=0){if(this.n>=this.cap)return;let d=this.mesh.instanceMatrix.array,f=this.n*16,g=Math.cos(i),x=Math.sin(i),m=Math.cos(u),p=Math.sin(u);d[f]=g*m*s,d[f+1]=p*s,d[f+2]=-x*m*s,d[f+3]=0,d[f+4]=-g*p*h,d[f+5]=m*h,d[f+6]=x*p*h,d[f+7]=0,d[f+8]=x*s,d[f+9]=0,d[f+10]=g*s,d[f+11]=0,d[f+12]=e,d[f+13]=t,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[e,t]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0}}var H0=1100,C1=660,Rd=[[0,"#ffd9ae",3.7,"#9fbbe8","#565a68",1.35,"#a2b0c4",0],[0.42,"#ffd9ae",3.7,"#9fbbe8","#565a68",1.35,"#a2b0c4",0],[0.52,"#ff9d62",3.3,"#96a3dc","#5c4f5e",1.25,"#bd9a9a",0.35],[0.6,"#a9c0ff",1.9,"#6f8ed6","#38415f",1.35,"#5a6b92",1],[0.84,"#a9c0ff",1.9,"#6f8ed6","#38415f",1.35,"#5a6b92",1],[0.93,"#ffb68c",3,"#98a8dc","#57505f",1.3,"#b89fa6",0.3],[1,"#ffd9ae",3.7,"#9fbbe8","#565a68",1.35,"#a2b0c4",0]].map(([e,t,n,i,s,r,a,o])=>({t:e,sun:new De(t),si:n,sky:new De(i),low:new De(s),hi:r,haze:new De(a),night:o})),Yi=90,oo=100;class Ld{canvas;renderer;scene=new Ha;camera=new Tn(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0},uClear:{value:0},uGlow:{value:null},uHaze:{value:new De(0.36,0.43,0.55)},uNight:{value:0},uRes:{value:new ae(1,1)},uAir:{value:new _t}};a;packs=[];models={};banner;ornaments;teams=gn.map((e)=>new De(e));white=new De("#ffffff");size=64;seed=0;target=new U(32,0,32);dist=26;time=0;quality=2;root=null;sun;uMat;bMat;uDepth;bDepth;scaf;gift;sleigh;wear=new Uint8Array(1);wearTex=null;uWear={value:null};stones=[];h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new U(-99,0,0);puffs=[];pGeo=new Et;shots=[];snow;rings;ringN=0;bars;beams;pads;flight=null;yaw=Math.PI/4;clock=0;hemi;fire;brazier;glow=new Uint8Array(4);glowTex=null;glowAt=0;lights=[];rave=null;guest=null;spartan=0;hero="";dim=1;glowsUp=new De;blazes=[];dead=[];falling=[];shadeMap=new Uint8Array(1);shake=0;eye=null;sky;constructor(e){this.canvas=e;this.renderer=new rd({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$r,this.renderer.toneMapping=Da,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Hs,this.scene.background=new De(0.03,0.04,0.055),this.hemi=new eo("#9fbbe8","#565a68",1.35),this.scene.add(this.hemi),this.sun=new to("#ffd9ae",3.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target),this.uMat=new bs({vertexColors:!0}),this.bMat=new bs({vertexColors:!0}),this.uDepth=new js,this.bDepth=new js,sc(this.uMat,this.u,{}),sc(this.uDepth,this.u,{}),sc(this.bMat,this.u,{building:!0}),sc(this.bDepth,this.u,{building:!0}),this.scaf=this.batch(P0().build(),60),this.gift=this.batch(I0().build(),20),this.sleigh=this.batch(L0().build(),1),this.banner=this.batch(D0().build(),200),this.brazier=this.batch(N0().build(),160),this.fire=new ec(this.u),this.scene.add(this.fire.mesh),this.ornaments=this.batch(U0(8).build(),6);for(let[l,c]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(l,new Nt(new Float32Array(H0*c),c).setUsage(_u));let t=new Bt({transparent:!0,depthWrite:!1,blending:Gr,blendSrc:Vr,blendDst:Xr,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; float a=abs(vC.a)*smoothstep(1.,vC.a<0.?0.:.2,d); gl_FragColor=vec4(vC.rgb*a, vC.a<0.?0.:a); }"}),n=new Wa(this.pGeo,t);n.frustumCulled=!1,n.renderOrder=3,n.name="puffs",this.scene.add(n);let i=new Et,s=new Float32Array(2700);for(let l=0;l<s.length;l++)s[l]=Math.random();i.setAttribute("position",new Nt(s,3));let r=new Bt({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44}},vertexShader:"uniform float uT,uScale,uR; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*.5, -uT*(1.+q.z*.8), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Wa(i,r),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow),this.sky=new sn(new Ks(150,24,12),new Bt({side:_n,depthWrite:!1,vertexShader:"varying float vY; void main(){ vY=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",uniforms:{uHaze:this.u.uHaze,uNight:this.u.uNight},fragmentShader:`uniform vec3 uHaze; uniform float uNight; varying float vY; void main(){ vec3 c=mix(mix(vec3(.62,.50,.46),uHaze*.8,uNight),uHaze,smoothstep(0.,.16,vY)); c=mix(c,mix(vec3(.09,.14,.27),vec3(.02,.03,.08),uNight),smoothstep(.12,.75,vY)); gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.sky.visible=!1,this.sky.renderOrder=-1,this.sky.frustumCulled=!1,this.scene.add(this.sky);let a=(l,c,h,u=!1)=>{let d=new Ci(l,new Zs({transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,side:tn,blending:u?Vs:Ws}),h);return d.frustumCulled=!1,d.count=0,d.renderOrder=1,d.setColorAt(0,this.white),this.scene.add(d),d};this.rings=a(new ja(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.pads=a(new qi(0.94,0.94).rotateX(-Math.PI/2),0.5,40),this.beams=a(new li(0.28,0.5,9,10,1,!0).translate(0,4.5,0),0.34,20);let o=new Zr;o.setAttribute("position",new tt([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iPos",new Rn(new Float32Array(1200),4)),o.setAttribute("iBar",new Rn(new Float32Array(600),2)),this.bars=new sn(o,new Bt({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}setAssets(e){this.a={models:{...e.models},geo:{...e.geo},bones:{...e.bones},ground:e.tex.ground};let t=(r,a,o)=>this.add(r,a,o),n={skin:!0,snow:0,relief:0,shine:0.16};t("crossbow",600,n),t("horsearcher",260,n),t("healer",200,n),t("elephant",90,n),t("trader",90,n),t("ram",80,{...n,shine:0.05}),t("catapult",80,{...n,shine:0.05});for(let[r,a]of[["wall",1200],["post",500],["gate",40],["gate_open",40]])t("w1_"+r,a,{...Ed,snow:0.35});t("farm",120,{...Ed,snow:0.25,relief:0});let i={skin:!1,snow:0.12,relief:0,leaf:!0,shine:0};for(let r of["tree0","tree1","tree2"])t(r,r==="tree2"?700:1500,i);t("bush",160,{...i,snow:0.5});let s={skin:!1,snow:0.55,relief:0.06,shine:0.12};for(let r of["mine1","mine2"])t(r,120,{...s,snow:0.05,ore:!0});for(let r of["rock1","rock2"])t(r,200,s);t("arrow",400,{...s,snow:0,relief:0}),t("stone",40,{...s,snow:0.2})}addPack(e,t){if(this.packs.includes(e))return;for(let n in t.models){let i=`f${e}_${n}`;if(this.a.models[i]=t.models[n],this.a.geo[i]=t.geo[n],t.bones[n])this.a.bones[i]=t.bones[n];if(t.models[n].clips)this.add(i,/^(spear|sword|archer|skirm)/.test(n)?420:200,{skin:!0,snow:0,relief:0,shine:0.16});else this.add(i,/_wall/.test(n)?900:/_post/.test(n)?400:60,{...Ed,snow:/^w/.test(n)?0.7:0.86})}this.packs.push(e)}hasPack(e){return this.packs.includes(e)}add(e,t,n){let i=new rc(this.a,e,t,this.u,n);this.models[e]=i;for(let s of i.meshes)this.scene.add(s)}heroModel(e,t){let n=t<3?`f${oo+e}_hero${t+1}`:`f${oo+6}_hero${t-2}`;return this.a.models[n]?n:this.name(e,"sword2")}name(e,t){if(this.a.models[`f${e}_${t}`])return`f${e}_${t}`;for(let n of this.packs)if(this.a.models[`f${n}_${t}`])return`f${n}_${t}`;return this.a.models[t]?t:/^spartan/.test(t)?this.name(1,"spear1"):"w1_post"}batch(e,t,n=!1){let i=new Cd(e,t,n?this.bMat:this.uMat,n?this.bDepth:this.uDepth);return this.scene.add(i.mesh),i}loadMap(e,t,n,i,s){if(this.size=e,this.seed=s,this.u.uSize.value=e,this.root)this.scene.remove(this.root),this.root.traverse((m)=>{if(m instanceof sn)m.geometry.dispose()});this.root=new fs,this.scene.add(this.root),this.puffs=[],this.shots=[],this.flight=null,this.blazes=[],this.dead=[],this.falling=[];let r=this.pad,a=e+r*2+1;this.hs=a,this.h=new Float32Array(a*a);let o=(m,p)=>m>=0&&p>=0&&m<e&&p<e&&t[p*e+m]==="1";for(let m=0;m<a;m++)for(let p=0;p<a;p++){let b=p-r,v=m-r,_=ci(b/10,v/10,s+40)*1.9+ci(b/3.5,v/3.5,s+41)*0.32;for(let R of n){let P=Math.hypot(b-R.x,v-R.y);if(P<9)_=0.95+(_-0.95)*Math.max(0,Math.min(1,(P-4)/5))}let E=0;for(let[R,P]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(b+R,v+P))E++;if(E)_=E===4?0.02:0.3;let A=Math.max(0,-b,-v,b-e,v-e),y=Math.max(-b,-v,0)>=Math.max(b-e,v-e,0)?1.25:0.42,M=0.35+ci(b/4.2,v/4.2,s+3)*1.1+Math.abs(ci(b/1.7,v/1.7,s+4)-0.5)*0.7;this.h[m*a+p]=_+(A>1?Math.min(9,(A-1)*0.8)*M*y:0)}let l=new Float32Array(e*e);for(let[,m,p,b]of i)if(m===0){for(let v=-2;v<=2;v++)for(let _=-2;_<=2;_++)if(p+_>=0&&b+v>=0&&p+_<e&&b+v<e)l[(b+v)*e+p+_]+=0.16/(1+Math.hypot(_,v))}let c=new Float32Array(a*a*3),h=new Float32Array(a*a*4),u=new Float32Array(a*a*4),d=[];for(let m=0;m<a;m++)for(let p=0;p<a;p++){let b=p-r,v=m-r,_=m*a+p;c[_*3]=b,c[_*3+1]=this.h[_],c[_*3+2]=v;let E=this.h[m*a+Math.min(a-1,p+1)]-this.h[m*a+Math.max(0,p-1)],A=this.h[Math.min(a-1,m+1)*a+p]-this.h[Math.max(0,m-1)*a+p],y=Math.hypot(E,A)/2,M=0;for(let[z,L]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(b+z,v+L))M++;let R=ci(b/5.5,v/5.5,s+22)*0.65+ci(b/2,v/2,s+23)*0.35,P=[1,0,0,0,0,0,0,0];if(P[1]=Math.max(0,Math.min(1.2,(R-0.56)*6)),P[2]=Math.max(0,Math.min(2.5,(y-0.42)*5)),b>=0&&v>=0&&b<e&&v<e)P[4]=Math.min(1.1,Math.max(0,l[v*e+b]-0.42)*1.5);if(M===4)P[0]=0.12,P[1]=P[4]=0,P[5]=1.6;else if(M)P[5]=0.55,P[6]=0.35;if(h.set(P.slice(0,4),_*4),u.set(P.slice(4),_*4),p<a-1&&m<a-1)d.push(_,_+a,_+1,_+1,_+a,_+a+1)}let f=new Et;f.setAttribute("position",new Nt(c,3)),f.setAttribute("wA",new Nt(h,4)),f.setAttribute("wB",new Nt(u,4)),f.setIndex(d),f.computeVertexNormals(),this.wear=new Uint8Array(e*e);for(let m of n)this.tread(m.x,m.y,4.6,230);this.wearTex?.dispose(),this.shadeMap=new Uint8Array(e*e),this.wearTex=new Ri(new Uint8Array(e*e*2),e,e,Wi),this.wearTex.magFilter=this.wearTex.minFilter=nn,this.wearTex.unpackAlignment=1,this.wearTex.needsUpdate=!0,this.uWear.value=this.wearTex,this.glow=new Uint8Array(e*e*4),this.glowTex?.dispose(),this.glowTex=new Ri(this.glow,e,e,zn),this.glowTex.magFilter=this.glowTex.minFilter=nn,this.glowTex.needsUpdate=!0,this.u.uGlow.value=this.glowTex;let g=new sn(f,this.groundMaterial());g.receiveShadow=!0,this.root.add(g),this.stones=[];let x=new Set(i.map(([,,m,p])=>p*e+m));for(let m=0;m<e*1.6;m++){let p=(_)=>ci(m*13.7+_*31.1,_*7.3+m*0.91,s+77),b=p(1)*e*1.3-e*0.15,v=p(2)*e*1.3-e*0.15;if(x.has((v|0)*e+(b|0))||o(b|0,v|0)||n.some((_)=>Math.hypot(_.x-b,_.y-v)<7))continue;this.stones.push({x:b,y:v,r:p(3)*6.3,k:m})}this.nodes.clear();for(let[m,p,b,v]of i)this.nodes.set(m,{t:p,x:b,y:v});this.nodesDirty=!0,this.shade([]),this.fogCur=new Float32Array(e*e),this.fogTex?.dispose(),this.fogTex=new Ri(new Uint8Array(e*e),e,e,vl),this.fogTex.magFilter=this.fogTex.minFilter=nn,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}tread(e,t,n,i){let s=this.size;for(let r=Math.max(0,Math.floor(t-n));r<=Math.min(s-1,t+n);r++)for(let a=Math.max(0,Math.floor(e-n));a<=Math.min(s-1,e+n);a++){let o=Math.hypot(a+0.5-e,r+0.5-t)/n;if(o<1){let l=r*s+a;this.wear[l]=Math.min(255,Math.max(this.wear[l],n>1?i*(1-o*o):0)+(n>1?0:i))}}}wearChanged(){if(!this.wearTex)return;let e=this.wearTex.image.data,t=this.wear,n=this.shadeMap;for(let i=0;i<t.length;i++)e[i*2]=t[i],e[i*2+1]=n[i];this.wearTex.needsUpdate=!0}shade(e){let t=this.size,n=new Float32Array(t*t),i=this.shadeMap;for(let s of this.nodes.values())n[s.y*t+s.x]=s.t===0?0.62:0.4;for(let s of e)if(s.t!=="farm"){for(let r=s.ty;r<s.ty+s.size;r++)for(let a=s.tx;a<s.tx+s.size;a++)if(a>=0&&r>=0&&a<t&&r<t)n[r*t+a]=1}for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=n[s*t+r]*0.4;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)if((l||o)&&r+l>=0&&s+o>=0&&r+l<t&&s+o<t)a+=n[(s+o)*t+r+l]*(l&&o?0.06:0.09);i[s*t+r]=Math.min(255,a*255)}this.wearChanged()}groundMaterial(){let e=new Qa({specular:new De(0.1,0.11,0.13),shininess:26});return e.onBeforeCompile=(t)=>{Object.assign(t.uniforms,this.u,{uGround:{value:this.a.ground},uWear:this.uWear}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 wA, wB; varying vec4 vA, vB; ${sr}`).replace("#include <project_vertex>",`#include <project_vertex>
vA = wA; vB = wB; vWorld = transformed;`+ac),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        varying vec4 vA, vB; ${sr}
        uniform sampler2DArray uGround; uniform sampler2D uWear; ${Pd}
        float gLum, gIce, gOcc;
        ${G0}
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
        }`+Id)},e.customProgramCacheKey=()=>"ground",e}height(e,t){let n=this.hs,i=Math.max(0,Math.min(n-1.001,e+this.pad)),s=Math.max(0,Math.min(n-1.001,t+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}plant(e){this.nodes.clear(),this.shots=[],this.puffs=[],this.dead=[],this.falling=[],this.blazes=[];for(let[t,n,i,s]of e)this.nodes.set(t,{t:n,x:i,y:s});this.nodesDirty=!0}removeNode(e){let t=this.nodes.get(e);if(!t)return null;return this.nodes.delete(e),this.nodesDirty=!0,t}updateFog(e,t,n,i){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||e[l]?1:t[l]?0.5:0;if(s[l]!==c){let h=s[l];if(s[l]+=(c-h)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(h<0.02&&s[l]>=0.02)o=!0;r[l]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let e=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;let t=["tree0","tree1","tree2","bush","mine1","mine2","rock1","rock2"],n=this.models;for(let r of t)n[r].begin();let i=this.u.uFogOn.value>0.5,s=this.white;for(let[r,a]of this.nodes){let o=a.x+0.5,l=a.y+0.5;if(Math.abs(o-this.target.x)>e||Math.abs(l-this.target.z)>e)continue;if(i&&this.fogCur[a.y*this.size+a.x]<0.02)continue;let c=(r*9301+49297)%233280/233280,h=(r*7219+3331)%104729/104729,u=this.height(o,l);if(a.t===0){let d=h<0.68?"tree0":h<0.78?"tree1":"tree2",f=0.72+c*0.42;n[d].add(o+(c-0.5)*0.5,u-0.05,l+(h-0.5)*0.5,c*6.28,f,s,1,1,0,r%7,f*(0.9+h*0.3))}else if(a.t===1)n.bush.add(o,u-0.03,l,c*6.28,1.05+h*0.25,s,1,1,0,0);else n[r%2?"mine1":"mine2"].add(o,u-0.04,l,c*6.28,0.95+h*0.25,s,1,1,0,0,1.25)}this.stones=this.stones.filter((r)=>!r.until||r.until>this.time);for(let r of this.stones){if(Math.abs(r.x-this.target.x)>e||Math.abs(r.y-this.target.z)>e)continue;let a=r.x|0,o=r.y|0;if(i&&a>=0&&o>=0&&a<this.size&&o<this.size&&this.fogCur[o*this.size+a]<0.02)continue;n[r.k%3?"rock1":"rock2"].add(r.x,this.height(r.x,r.y)-0.08,r.y,r.r,0.4+r.k%7*0.07,s,1,1)}for(let r of t)n[r].end()}beginFrame(){for(let e in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(e))this.models[e].begin();this.banner.begin(),this.ornaments.begin(),this.brazier.begin(),this.fire.begin(),this.lights.length=0,this.scaf.begin(),this.gift.begin(),this.big.length=0,this.ringN=0,this.padN=0,this.beamN=0,this.barN=0}padN=0;beamN=0;barN=0;mat4=new lt;inView(e,t,n=0){if(this.eye&&Math.hypot(e-this.eye.x,t-this.eye.z)<8)return!0;let i=this.v3.set(e,0.8,t).project(this.camera),s=1.12+n;return i.z<1&&i.x>-s&&i.x<s&&i.y>-s-0.12&&i.y<s}crowd=0;troops=0;sortCrowd(){let e=this.troops,t=[[0,30,70],[34,80,150],[70,140,240]][this.quality],i=e>t[2]?3:e>t[1]?2:e>t[0]||this.dist>34?1:0;if(i>this.crowd||i<this.crowd&&e<t[this.crowd-1]*0.8)this.crowd=i;else if(this.crowd===1&&i===0&&this.dist<31&&e<=t[0])this.crowd=0;let s=this.dist>33||this.quality===0||!!this.eye;for(let r in this.models){let a=!!this.a.models[r].clips,o=this.models[r];if(o.detail(a?this.crowd>(this.eye?1:0)||this.quality===0:s),a)o.shadows(this.crowd<(this.quality>1?3:2))}this.troops=0}unit(e,t,n,i,s,r,a,o,l,c,h=0){let u=(f,g,x,m,p,b)=>{let v=this.a.models[f].clips,[_,E]=v[o]??v.idle,A=((l+m)%1+1)%1*E,y=Math.floor(A),M=this.guest,R=this.height(g,x)+(M?M.hop:0);if(this.models[f].add(g,R,x,-b,p,M?this.glowsUp.setRGB(M.c.r+2,M.c.g,M.c.b):this.teams[a],_+y,_+(y+1)%E,A-y,0),!M||!this.rave||oe[e].siege||this.crowd>1)return;let P=Ad(this.a,f,_+y),I=P[0]*p,z=P[2]*p,L=g+Math.cos(b)*I-Math.sin(b)*z,D=x+Math.sin(b)*I+Math.cos(b)*z;if(this.rave.dress(L,R+P[1]*p,D,b,M.id+(m*10|0),M.dancing),M.trip>=0)this.rave.trip(L,R+P[1]*p,D,M.id,M.trip)},d=n*0.618%1;if(this.troops++,this.crowd>1)c=Math.min(c,this.crowd>2?1:2);if(this.hero)u(this.hero,i,s,0,Td[e]??1.3,r);else if(this.spartan&&e==="spear")u(this.name(Yi,this.spartan>1?"spartanB":"spartan"),i,s,/^(front|back|cheer)$/.test(o)?d*0.08:d,1.24+d*0.08,r);else if(e==="villager")u(this.name(h,ta(e,t,n)),i,s,d,1.16+d*0.06,r);else if(dr[e]==="foot"||dr[e]==="shot"){let f=Math.cos(r),g=Math.sin(r),x=dr[e]==="foot"?[[0.24,0],[-0.19,0.31],[-0.19,-0.31]]:[[0.12,0.24],[0.12,-0.24],[-0.24,0]],m=this.quality===0||this.crowd>2;for(let p=0;p<Math.min(c,m?1:3);p++){let[b,v]=m?[0,0]:x[p],_=(n*7+p*13)%10*0.006;u(this.name(h,ta(e,t)),i+f*(b+_)-g*v,s+g*(b+_)+f*v,d+p*(o==="attack"?0.12:0.31),1.08+_,r+(_-0.03)*3)}}else u(this.name(h,ta(e,t)),i,s,e==="catapult"||e==="ram"?0:d,1.1,r)}self(e,t,n,i,s,r,a,o,l=0){let c=this.hero?Td[e]??1.3:1.12,h=this.hero?this.hero:this.spartan&&e==="spear"?this.name(Yi,"spartan"):this.name(l,ta(e,t)),u=this.a.models[h].clips,[d,f]=u[a]??u.idle,g=(o%1+1)%1*f,x=Math.floor(g);if(this.models[h].add(n,this.height(n,i),i,-s,c,this.teams[r],d+x,d+(x+1)%f,g-x,0),oe[e].siege)return e==="ram"?{ahead:-1.1,side:0,up:2.5}:{ahead:-1.7,side:0.25,up:1.7};let m=Ad(this.a,h,d+x),p=Ad(this.a,h,d+(x+1)%f),b=g-x;return{ahead:(m[0]+(p[0]-m[0])*b)*c,side:(m[2]+(p[2]-m[2])*b)*c,up:(m[1]+(p[1]-m[1])*b)*c}}building(e,t,n,i,s,r,a=0,o=0,l=0){let c=Oe[e].size,h=n+c/2,u=i+c/2,d=this.height(h,u),f=this.teams[s];if(e==="wonder"){let p=2.55*Math.max(0.12,r);if(this.big.push({x:h,y:d,z:u,s:p}),r>=1)this.ornaments.add(h,d,u,0,1,f),this.light(h,u,8,0.7);else this.scaf.add(h,d-0.1,u,0,c*0.8,this.white,0,0,-1,0,5)}else{let p=this.name(l,ic(e,t,a,o)),b=this.a.models[p].hi[1];if(this.models[p].add(h,d,u,e==="house"&&a%2?Math.PI/2:0,1,f,r,b),r<1&&e!=="farm")this.scaf.add(h,d-0.1,u,0,c*0.96,this.white,0,0,-1,0,Math.min(3,b)*0.8)}if(e==="farm"||r<1)return;let g=c/2-0.12,x=c>=3?0.92:0.6,m=this.u.uNight.value;if(this.banner.add(h+g,this.height(h+g,u+g),u+g,-Math.PI/4,x,f),e==="tc"||e==="wonder"||e==="castle")for(let[p,b]of[[g,-g],[-g,g]])this.banner.add(h+p,this.height(h+p,u+b),u+b,-Math.PI/4,x,f);if(e==="tc"||e==="barracks"||e==="castle"||e==="temple")this.torch(h+g*0.45,u+g+0.18,a),this.torch(h+g+0.18,u+g*0.45,a+3);else if(e==="smithy")this.light(h,u+0.8,3.4,0.35+m*0.4);else if(e!=="tower"&&m>0.05)this.light(h+g*0.6,u+g*0.6,c*0.8+1,m*0.42)}torch(e,t,n,i=1){let s=this.height(e,t);this.brazier.add(e,s,t,n,i,this.white),this.flame(e,s+0.42*i,t,0.42*i,n)}flame(e,t,n,i,s,r=!0){let a=this.u.uNight.value;if(this.fire.add(e,t,n,i,s,0),!r)return;this.fire.add(e,t+i*0.4,n,i*(2.4+a*1.2),s,1),this.light(e,n,2.2+i*2.4,(0.22+0.55*a)*Math.min(1.4,0.7+i*0.6)*(0.88+0.12*Math.sin(this.time*11+s*7)))}birds=null;birdK=0;doves(e,t){if(this.birdK+=((e?1:0)-this.birdK)*Math.min(1,t*0.9),!e&&this.birdK<0.01&&!this.birds)return;(this.birds??=new Md(this.scene)).draw(t,this.birdK,this.target.x,this.target.z,this.dist*0.75)}party(){return this.rave??=new ld(this)}light(e,t,n,i,s){if(this.lights.length<1120)this.lights.push(e,t,n,i,s?.r??1,s?.g??0.46,s?.b??0.13)}paintLights(){if(this.time-this.glowAt<0.07||!this.glowTex)return;this.glowAt=this.time;let e=this.glow,t=this.size,n=this.lights;e.fill(0);for(let i=0;i<n.length;i+=7){let s=n[i],r=n[i+1],a=n[i+2],o=n[i+3]*255;for(let l=Math.max(0,Math.floor(r-a));l<=Math.min(t-1,r+a);l++)for(let c=Math.max(0,Math.floor(s-a));c<=Math.min(t-1,s+a);c++){let h=((c+0.5-s)**2+(l+0.5-r)**2)/(a*a);if(h>=1)continue;let u=o*(1-h)**2,d=(l*t+c)*4,f=1-Math.max(e[d],e[d+1],e[d+2])/255;for(let g=0;g<3;g++)e[d+g]=Math.min(255,e[d+g]+u*f*n[i+4+g])}}this.glowTex.needsUpdate=!0}burning(e,t,n,i,s,r,a=!0){let o=Math.max(1,Math.round(Math.min(7,n*1.7)*r)),l=this.height(e,t);for(let c=0;c<o;c++){let h=s*1.7+c*2.4,u=n*0.36*Math.sqrt((c+0.6)/o),d=i*(0.35+0.5*((c*0.618+s*0.37)%1));this.flame(e+Math.cos(h)*u,l+d,t+Math.sin(h)*u,0.55+0.5*((c*0.41+s*0.13)%1),s+c,a&&c%2===0)}if(Math.random()<0.1*o)this.puff(e+(Math.random()-0.5)*n*0.6,l+i,t+(Math.random()-0.5)*n*0.6,{vx:0.3,vy:1.1,max:2.4,size:0.4,grow:0.55,r:0.13,g:0.12,b:0.12,a:0.5});if(Math.random()<0.2*o)this.ember(e+(Math.random()-0.5)*n*0.7,l+i*0.6,t+(Math.random()-0.5)*n*0.7)}ember(e,t,n){this.puff(e,t,n,{vx:(Math.random()-0.3)*0.8,vy:2.2+Math.random(),vz:(Math.random()-0.5)*0.8,max:0.9+Math.random()*0.6,size:0.05+Math.random()*0.04,r:1,g:0.55,b:0.15,a:1,lit:!0})}blaze(e,t,n,i){if(this.blazes.length<40)this.blazes.push({x:e,z:t,r:n,until:this.time+i})}fell(e,t,n,i,s,r,a,o){if(this.dead.length>60||oe[e].siege||e==="trader")return;let l=this.hero?this.hero:this.spartan&&e==="spear"?this.name(Yi,"spartan"):this.name(n,ta(e,t,o)),c=this.a.models[l].clips,[h,u]=c.attack??c.idle;this.dead.push({s:this.hero?Td[e]??1.3:1.12,m:l,x:i,z:s,dir:r,team:a,t:0,f:h+o%u,side:o%2?1:-1})}collapse(e,t,n,i,s,r,a,o){if(e==="farm"||e==="wonder"||this.falling.length>24)return;let l=this.name(s,ic(e,t,n,i)),c=Oe[e].size;if(e!=="wall"&&e!=="gate")this.falling.push({m:l,x:r,z:a,ry:e==="house"&&n%2?Math.PI/2:0,team:o,t:0,h:this.a.models[l].hi[1],size:c});for(let h=0;h<c*3&&this.stones.length<900;h++)this.stones.push({x:r+(Math.random()-0.5)*c,y:a+(Math.random()-0.5)*c,r:Math.random()*6,k:h*7+3,until:this.time+40});this.nodesDirty=!0}fallen(e){let t=this.crowd>1?4:9;this.dead=this.dead.filter((n)=>{if(n.t+=e,n.t>t||!this.inView(n.x,n.z))return n.t<=t;let i=Math.min(1,n.t/0.55),s=this.height(n.x,n.z)+0.06-Math.max(0,n.t-t+1.5)*0.35;return this.eul.set(n.side*i*i*1.5,-n.dir,0,"YXZ"),this.models[n.m].addMatrix(this.mat4.compose(this.v3.set(n.x,s,n.z),this.qt.setFromEuler(this.eul),this.s3.setScalar(n.s)),this.teams[n.team],n.f,n.f),!0}),this.falling=this.falling.filter((n)=>{n.t+=e;let i=n.t/1.5,s=this.height(n.x,n.z);if(i>=1)return!1;this.eul.set(i*i*0.16,n.ry,i*i*0.12,"YXZ"),this.models[n.m].addMatrix(this.mat4.compose(this.v3.set(n.x+Math.sin(n.t*40)*0.03,s-i*i*n.h*1.05,n.z),this.qt.setFromEuler(this.eul),this.s3.setScalar(1)),this.teams[n.team],1,1);for(let r=0;r<2;r++)this.puff(n.x+(Math.random()-0.5)*n.size,s+0.2,n.z+(Math.random()-0.5)*n.size,{vx:(Math.random()-0.5)*1.6,vz:(Math.random()-0.5)*1.6,vy:0.5,max:1.6,size:0.5,grow:0.9,r:0.62,g:0.6,b:0.6,a:0.45});return!0}),this.blazes=this.blazes.filter((n)=>{let i=n.until-this.time;if(i<=0)return!1;let s=Math.round(4+n.r*4),r=Math.min(1,i*0.8);for(let a=0;a<s;a++){let o=a*2.4+n.x,l=n.r*Math.sqrt((a+0.5)/s),c=n.x+Math.cos(o)*l,h=n.z+Math.sin(o)*l;this.flame(c,this.height(c,h),h,(0.45+0.3*(a*0.37%1))*r,a+n.x,a%4===0)}if(Math.random()<0.25)this.ember(n.x,this.height(n.x,n.z)+0.3,n.z);return!0})}eul=new en;s3=new U;rampart(e,t,n,i,s,r,a,o=0){let l=this.name(o,e),c=this.a.models[l].hi[1],h=this.height(t,n);if(this.models[l].add(t,h-0.08,n,i,1,this.teams[r],a,c,0,0,1,s),a>=1&&e==="w3_post")this.flame(t,h+c-0.12,n,0.4,t+n)}big=[];present(e,t,n){let i=this.height(e,t);this.gift.add(e,i+Math.abs(Math.sin(this.time*2.5+n))*0.22,t,this.time+n,1,this.white),this.flat(this.beams,this.beamN++,e,i,t,1,1,"#ffb52e")}ring(e,t,n,i){this.flat(this.rings,this.ringN++,e,this.height(e,t)+0.07,t,n,n,i)}tile(e,t,n){this.flat(this.pads,this.padN++,e,this.height(e,t)+0.12,t,1,1,n)}flat(e,t,n,i,s,r,a,o){if(t>=e.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),e.setMatrixAt(t,this.mat4),e.setColorAt(t,new De(o))}bar(e,t,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,e,this.height(e,n)+t,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(e,t,n,i){if(this.puffs.length>=H0)return;this.puffs.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(e,t,n,i,s=1,r=0.4){let a=this.height(e,t)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(e,a,t,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(e,t,n,i=!1){let s=i?0.35:0.88;this.puff(e,t,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(e,t,n,i,s,r,a=0.7){if(this.shots.length>260)return;this.shots.push({x0:e,y0:this.height(e,t)+a,z0:t,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:r,kind:s})}fly(e){this.flight={t:0,a:e}}effects(e){let t=this.models;if(t.arrow.begin(),t.stone.begin(),this.sleigh.begin(),this.shots=this.shots.filter((a)=>{a.t+=e;let o=a.t/a.dur;if(o>=1){if(a.kind&1)this.burst(a.x1,a.z1,14,[0.86,0.88,0.92],1.9),this.burst(a.x1,a.z1,14,[0.32,0.26,0.2],1.6),this.shake=Math.max(this.shake,0.12);if(a.kind&2)for(let f=0;f<(a.kind&1?14:3);f++)this.ember(a.x1+(Math.random()-0.5)*0.5,a.y1-0.1,a.z1+(Math.random()-0.5)*0.5);return!1}let l=Math.hypot(a.x1-a.x0,a.z1-a.z0),c=a.kind&1?l*0.45:l*0.12,h=a.x0+(a.x1-a.x0)*o,u=a.z0+(a.z1-a.z0)*o,d=a.y0+(a.y1-a.y0)*o+Math.sin(o*Math.PI)*c;if(a.kind&2){if(this.flame(h,d-0.12,u,a.kind&1?0.95:0.34,a.x0+a.t,a.kind>2||this.shots.length<40),Math.random()<0.7)this.puff(h,d,u,{grow:-0.15,max:0.4,size:a.kind&1?0.42:0.13,r:1,g:0.42,b:0.1,a:0.7,lit:!0})}if(a.kind&1){if(t.stone.add(h,d,u,o*5,1.1,this.white),Math.random()<0.6)this.puff(h,d,u,{max:0.6,size:0.16,r:0.6,g:0.6,b:0.62,a:0.5})}else this.v3.set(a.x1-a.x0,Math.cos(o*Math.PI)*c*Math.PI+a.y1-a.y0,a.z1-a.z0).normalize(),this.qt.setFromUnitVectors(this.upv,this.v3),t.arrow.addMatrix(this.mat4.compose(this.v3.set(h,d,u),this.qt,this.one),this.white);return!0}),this.flight){let a=this.flight,o=this.size/2,l=this.size*0.85;a.t+=e/9;let c=(a.t-0.5)*2*l,h=o+Math.cos(a.a)*c,u=o+Math.sin(a.a)*c,d=6.5+Math.sin(a.t*9)*0.5+(a.t-0.5)**2*12;this.sleigh.add(h,d,u,-a.a,1.35,this.white,0,0,-1,0,1.35,Math.cos(a.t*9)*0.08);for(let f=0;f<2;f++)this.puff(h-Math.cos(a.a)*2.4+Math.random()-0.5,d+0.4,u-Math.sin(a.a)*2.4+Math.random()-0.5,{vy:-0.5,max:1.4,size:0.13,r:1,g:0.85,b:0.4,a:1,lit:!0});if(a.t>=1)this.flight=null}t.arrow.end(),t.stone.end(),this.sleigh.end();let n=this.pGeo.getAttribute("position"),i=this.pGeo.getAttribute("aCol"),s=this.pGeo.getAttribute("aSize"),r=0;this.puffs=this.puffs.filter((a)=>(a.life+=e)<a.max);for(let a of this.puffs){if(a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,!a.grow)a.vy-=3.2*e;a.size+=a.grow*e;let o=a.life/a.max;n.setXYZ(r,a.x,a.y,a.z),i.setXYZW(r,a.r,a.g,a.b,a.a*(1-o*o)*(a.lit?-1:1)),s.setX(r++,a.size)}this.pGeo.setDrawRange(0,r),n.needsUpdate=i.needsUpdate=s.needsUpdate=!0}daylight(){let e=this.clock/C1%1,t=Rd.findIndex((r)=>r.t>e),n=Rd[t-1],i=Rd[t],s=(e-n.t)/(i.t-n.t);if(this.sun.color.lerpColors(n.sun,i.sun,s),this.sun.intensity=n.si+(i.si-n.si)*s,this.hemi.color.lerpColors(n.sky,i.sky,s),this.hemi.groundColor.lerpColors(n.low,i.low,s),this.hemi.intensity=n.hi+(i.hi-n.hi)*s,this.u.uHaze.value.lerpColors(n.haze,i.haze,s),this.u.uNight.value=n.night+(i.night-n.night)*s,this.dim<1)this.sun.intensity*=this.dim,this.hemi.intensity*=this.dim}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(46,this.dist))}look(e){let t=!!this.eye;if(this.eye=e,t===!!e)return;this.sky.visible=!!e,this.camera.near=e?0.06:1,this.u.uClear.value=e?0.24:0,this.camera.up.set(0,1,0),this.resize()}placeCamera(){if(this.eye)this.target.set(this.eye.x,0,this.eye.z),this.dist=24;this.clampTarget();let e=this.target,t=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(e.x,e.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;if(this.eye){let d=this.eye;this.camera.position.set(d.x+s*0.3,this.height(d.x,d.z)+d.h+r*0.3,d.z),this.camera.rotation.set(d.pitch,-d.yaw-Math.PI/2,d.roll,"YXZ"),this.sky.position.copy(this.camera.position)}else this.camera.position.set(e.x+Math.sin(this.yaw)*Math.cos(t)*n+s,i+Math.sin(t)*n+r,e.z+Math.cos(this.yaw)*Math.cos(t)*n);if(!this.eye)this.camera.lookAt(e.x+s,i+r,e.z);this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,h=Math.round(e.x/c)*c,u=Math.round(e.z/c)*c;o.target.position.set(h,0,u),o.position.set(h-17,25,u+27),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}ray=new Gl;ground(e,t){let n=this.canvas.clientWidth,i=this.canvas.clientHeight;this.ray.setFromCamera(new ae(e/n*2-1,1-t/i*2),this.camera);let s=this.ray.ray.origin,r=this.ray.ray.direction,a=0.5,o=0,l=0;for(let c=0;c<4;c++){let h=(a-s.y)/r.y;o=s.x+r.x*h,l=s.z+r.z*h,a=this.height(o,l)}return{x:o,y:l}}above(e,t,n){let i=this.ground(e,t),s=this.ray.ray.direction,r=n/-s.y;return{x:i.x-s.x*r,y:i.y-s.z*r}}v3=new U;qt=new un;upv=new U(0,1,0);one=new U(1.25,1.25,1.25);screen(e,t,n){return this.v3.set(e,this.height(e,n)+t,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}pan(e,t,n,i){let s=this.ground(e,t),r=this.ground(n,i);this.target.x+=s.x-r.x,this.target.z+=s.y-r.y,this.placeCamera()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio||1,[1,1.4,2][this.quality]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.u.uRes.value.set(this.canvas.width,this.canvas.height),this.camera.aspect=e/t,this.camera.fov=this.eye?64:e<t?44:32,this.camera.updateProjectionMatrix();let i=t*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(e){this.quality=e;let t=e>0;if(this.sun.castShadow!==t)this.sun.castShadow=t;let n=e>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}render(e){if(this.time+=e,this.u.uTime.value=this.time,this.daylight(),this.u.uAir.value.set(this.time*0.012,this.time*0.007,this.u.uNight.value,0),this.fallen(e),this.shake=Math.max(0,this.shake-e*0.5),this.big.length)this.nodesDirty=!0;if(this.fillNodes(),this.big.length){let n=this.models.tree2;for(let i of this.big)n.add(i.x,i.y,i.z,0.4,i.s,this.white,1,1,0,0);n.end()}for(let n in this.models)if(!/^(tree|bush|mine|rock|arrow|stone)/.test(n))this.models[n].end();this.banner.end(),this.ornaments.end(),this.brazier.end(),this.scaf.end(),this.gift.end();for(let[n,i]of[[this.rings,this.ringN],[this.pads,this.padN],[this.beams,this.beamN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let t=this.bars.geometry;t.instanceCount=this.barN,this.bars.visible=this.barN>0,t.getAttribute("iPos").needsUpdate=!0,t.getAttribute("iBar").needsUpdate=!0,this.sortCrowd(),this.effects(e),this.rave?.end(e),this.fire.end(),this.paintLights(),this.placeCamera(),this.renderer.render(this.scene,this.camera)}portraits(e,t,n,i,s){let a=[],o=new Ha,l=new Tn(24,1,0.1,60);o.add(new eo("#dbe8ff","#9c8f9f",2));let c=new to("#ffe2ba",3);c.position.set(1,4,5),o.add(c);let h=document.createElement("canvas"),u=h.getContext("2d");h.width=h.height=144;let d=(p,b,v,_)=>{o.add(...b);let E=Math.max(v,_*1.05)*0.5;l.position.set(0,v*0.5+E*1.7,E*4.7),l.lookAt(0,v*0.47,0);let A=this.renderer,y=A.getPixelRatio(),M=this.u.uFogOn.value,R=this.u.uNight.value,P=this.u.uHaze.value.clone(),I=Math.min(144,this.canvas.width,this.canvas.height);this.u.uFogOn.value=0,this.u.uNight.value=0,this.u.uAir.value.set(0,0,0,0),this.u.uHaze.value.setRGB(0.36,0.43,0.55),this.u.uRes.value.set(I,I),A.setViewport(0,0,I/y,I/y),A.setScissor(0,0,I/y,I/y),A.setScissorTest(!0),A.setClearColor(0,0),A.render(o,l),u.clearRect(0,0,144,144),u.drawImage(this.canvas,0,this.canvas.height-I,I,I,0,0,144,144),s[p]=h.toDataURL("image/png"),A.setScissorTest(!1),A.setViewport(0,0,this.canvas.width/y,this.canvas.height/y),this.u.uFogOn.value=M,this.u.uNight.value=R,this.u.uHaze.value.copy(P),this.u.uRes.value.set(this.canvas.width,this.canvas.height),o.remove(...b)},f=(p,b,v,_,E,A,y=0)=>{a.push(()=>{let M=this.name(n,b),R=new rc(this.a,M,1,this.u,{skin:!!A,snow:0.15,relief:0,shine:0.2,leaf:M.startsWith("tree")||M==="bush",ore:M==="mine1",build:!A&&(p==="age"||p==="walls"||p==="towers"||p==="castles"||!!Oe[p])&&p!=="wonder"}),P=A?this.a.models[M].clips[A][0]+y:1;R.begin(),R.add(0,0,0,E,1,this.teams[e],P,A?P:9),R.end(),d(p,R.meshes,v,_);for(let I of R.meshes)I.geometry.dispose(),I.dispose()})},g=(p)=>this.a.models[this.name(n,p)].hi[1],x=(p)=>ta(p,t);f("villager","villager",1.25,0.8,-0.9,"walk",3),f("spear",x("spear"),1.4,0.9,-0.9,"idle"),f("archer",x("archer"),1.25,1,-0.9,"attack",6),f("knight",x("knight"),1.9,1.7,-0.7,"idle"),f("scout",x("scout"),1.75,1.6,-0.7,"idle"),f("catapult","catapult",1.3,2.1,-0.7,"idle"),f("sword",x("sword"),1.4,1,-0.9,"attack",4),f("skirm",x("skirm"),1.4,1.1,-0.9,"attack",5),f("crossbow","crossbow",1.35,1.1,-0.9,"attack",4),f("healer","healer",1.35,0.9,-0.9,"attack",5),f("horsearcher","horsearcher",1.9,1.7,-0.7,"idle"),f("elephant","elephant",2.7,2.4,-0.7,"idle"),f("ram","ram",1.7,2.2,-0.7,"idle"),f("trader","trader",1.3,1.5,-0.7,"idle"),Xt(n).forEach((p,b)=>{let v=this.heroModel(n,b),_=p.t==="heroHorse",E=p.t==="heroBeast";f(`hero${b+1}`,v,E?2.8:_?2:1.5,E?2.4:_?1.7:0.9,_||E?-0.7:-0.9,"idle")});for(let p of Object.keys(Oe)){if(p==="wonder")continue;let b=ic(p,p==="tc"?t:Math.max(t,Oe[p].age),1,p==="tower"?i.towers:p==="castle"?i.castles:i.walls);f(p,b,Math.max(0.4,g(b)),Oe[p].size*1.08,p==="farm"?0.4:p==="wall"||p==="gate"?0.35:0)}for(let[p,b,v]of[["walls",`w${Math.min(3,i.walls+2)}_gate`,2.8],["towers",`tower${Math.min(3,i.towers+2)}`,1.6],["castles",`castle${Math.min(3,i.castles+2)}`,4.4]])f(p,b,g(b),v,p==="castles"?0:0.35);let m=ic("tc",Math.min(5,t+1),1);f("age",m,g(m),4.4,0),f("wonder","tree2",3.2,1.6,0);for(let[p,b]of[["fire",1],["volley",0],["blaze",2]])a.push(()=>{let v=new rc(this.a,b===2?"stone":"arrow",3,this.u,{skin:!1,snow:0,relief:0,shine:0.1}),_=new ec(this.u);if(v.begin(),_.begin(),b===2)v.add(0,0.2,0,0.4,1.7,this.white),_.add(0,0.05,0.3,1.1,1,0),_.add(-0.2,0.1,0.35,0.8,4,0);else for(let E=-1;E<=1;E++)if(b===0||!E){if(this.eul.set(0,0,0.7+E*0.3),v.addMatrix(this.mat4.compose(this.v3.set(E*0.22,0.45,0),this.qt.setFromEuler(this.eul),this.s3.setScalar(b?2:1.6)),this.white),b)_.add(-0.22,0.6,0.2,0.7,2,0)}v.end(),_.end(),d(p,[...v.meshes,_.mesh],0.95,0.95);for(let E of v.meshes)E.geometry.dispose(),E.dispose()});for(let[p,b]of[["food",F0()],["wood",k0()],["gold",O0()]])a.push(()=>{let v=new Cd(b.build(),1,this.uMat,null);v.begin(),v.add(0,0,0,0.5,1,this.white),v.end(),d(p,[v.mesh],0.62,0.8)});return a}}var W0=()=>Object.fromEntries(Ni.map((e)=>[e,0]));class Nd{you=-1;size=0;mv=1;peace=0;terrain="";players=[];starts=[];units=new Map;buildings=new Map;gifts=new Map;own=new Map;nodeAt=new Map;vis=new Uint8Array(1);explored=new Uint8Array(1);me={food:0,wood:0,gold:0,pop:0,cap:0,age:1,bell:0,rates:{food:100,wood:100},path:[],heroIn:0,powerIn:0,...W0()};stats=[];tick=0;pause=!1;lag=115;wonder=null;start(e){this.you=e.you,this.mv=e.mv,this.peace=e.peace,this.size=e.size,this.terrain=e.terrain,this.players=e.players,this.starts=e.starts,this.units.clear(),this.buildings.clear(),this.gifts.clear(),this.own.clear(),this.nodeAt.clear();for(let[t,n,i,s]of e.nodes)this.nodeAt.set(s*e.size+i,{id:t,t:n});this.vis=new Uint8Array(e.size*e.size),this.explored=new Uint8Array(e.size*e.size);for(let t=0;t<e.explored.length;t++)if(e.explored[t]==="1")this.explored[t]=1;this.wonder=null,this.lag=115,this.tick=0,this.pause=!1}get all(){return this.you<0}ally(e){return e>=0&&this.you>=0&&this.players[e].team===this.players[this.you].team}enemy(e){return e>=0&&!this.ally(e)}apply(e,t){if(this.tick=e.k,this.pause=e.pause,this.stats=e.pl,e.me){let[n,i,s,r,a,o,l,c,h,u,...d]=e.me;this.me={food:n,wood:i,gold:s,pop:r,cap:a,age:o,bell:l,rates:{food:c,wood:h},path:ya.filter((f,g)=>u&1<<g),heroIn:d[Ni.length],powerIn:d[Ni.length+1],...W0()},Ni.forEach((f,g)=>{this.me[f]=d[g]})}for(let n of e.r)this.units.delete(n),this.buildings.delete(n),this.gifts.delete(n),this.own.delete(n);for(let n of e.e)if(n[1]===0){let[i,,s,r,a,o,l,c,h,u,d,f,g]=n,x=a/32,m=o/32,p=h/64*6.2832,b=this.units.get(i);if(!b)this.units.set(i,{id:i,t:jl[s],o:r,x,y:m,sx:x,sy:m,tx:x,ty:m,at:t,dir:p,tdir:p,hp:l,anim:c,carry:u,phase:i,walk:0,beat:0,hurt:0,burn:d===1,tier:f-1,fx:g});else{if(l<b.hp)b.hurt=t;if(Math.hypot(x-b.x,m-b.y)>4)b.x=x,b.y=m;b.sx=b.x,b.sy=b.y,b.tx=x,b.ty=m,b.at=t,b.tdir=p,b.hp=l,b.anim=c,b.carry=u,b.o=r,b.t=jl[s],b.burn=d===1,b.tier=f-1,b.fx=g}}else if(n[1]===1){let[i,,s,r,a,o,l,c,h,u,d]=n,f=_s[s],g=Oe[f].size,x=this.buildings.get(i);this.buildings.set(i,{id:i,t:f,o:r,tx:a,ty:o,size:g,x:a+g/2,y:o+g/2,hp:l,prog:c/100,age:h,busy:(u&1)===1,burn:(u&2)===2,lvl:d,hurt:x&&l<x.hp?t:x?.hurt??0})}else if(n[1]===3)this.gifts.set(n[0],{id:n[0],x:n[4]/32,y:n[5]/32});for(let n of e.b)this.own.set(n[0],{queue:n[1],rally:n[2],rallyRes:n[3],auto:n[4],held:n[5]})}forts(){let e=new Map;for(let t of this.buildings.values())if(t.t==="wall"||t.t==="gate")for(let n=0;n<t.size;n++)for(let i=0;i<t.size;i++)e.set((t.ty+n)*this.size+t.tx+i,t);return e}look(){let e=this.size,t=this.vis;t.fill(0);let n=(i,s,r)=>{let a=Math.max(0,Math.ceil(s-r-0.5)),o=Math.min(e-1,Math.floor(s+r-0.5));for(let l=a;l<=o;l++){let c=Math.sqrt(Math.max(0,r*r-(l+0.5-s)**2)),h=Math.max(0,Math.ceil(i-c-0.5)),u=Math.min(e-1,Math.floor(i+c-0.5));if(u>=h)t.fill(1,l*e+h,l*e+u+1),this.explored.fill(1,l*e+h,l*e+u+1)}};for(let i of this.units.values())if(this.ally(i.o))n(i.tx,i.ty,oe[i.t].sight);for(let i of this.buildings.values())if(this.ally(i.o))n(i.x,i.y,(i.prog<1?3:Oe[i.t].sight)+i.size/2);if(this.wonder)n(this.wonder.x,this.wonder.y,3)}buildingAt(e,t){for(let n of this.buildings.values())if(e>=n.tx&&t>=n.ty&&e<n.tx+n.size&&t<n.ty+n.size)return n;return null}tileFree(e,t){let n=this.size;return e>=1&&t>=1&&e<n-1&&t<n-1&&this.explored[t*n+e]===1&&this.terrain[t*n+e]==="0"&&!this.nodeAt.has(t*n+e)&&!this.buildingAt(e+0.5,t+0.5)}}var oc=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),V0=(e)=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,na="#3a2a18";class Dd{root;feed;eyes;head;people;canvas;over;troops=new Map;land=null;grid="";size=0;last=null;html="";constructor(e){this.root=e;e.innerHTML='<header></header><div class="map"><canvas></canvas><canvas></canvas></div><div class="eyes"><i class="hit"></i><i class="lid"></i><p></p></div><div class="people"></div><div class="news" aria-live="polite"></div><button class="plain out" data-a="leave">Verlassen</button>',this.head=e.querySelector("header"),this.people=e.querySelector(".people"),this.feed=e.querySelector(".news"),[this.canvas,this.over]=[...e.querySelectorAll("canvas")],this.eyes=e.querySelector(".eyes"),setInterval(()=>this.march(),80),new ResizeObserver(()=>{this.land=null,this.draw()}).observe(this.canvas)}open(){document.body.classList.add("watch"),this.root.hidden=!1,this.feed.innerHTML="",this.grid="",this.land=null,this.last=null,this.html="",this.troops.clear()}close(){document.body.classList.remove("watch"),this.root.hidden=!0}show(e){if(this.last=e,e.map&&e.map!==this.grid)this.grid=e.map,this.land=null;this.size=e.size;let t=new Set;for(let[r,a,o,l,c,h,u]of e.a){t.add(r);let d=this.troops.get(r);if(!d||Math.hypot(d.x-o,d.y-l)>6)this.troops.set(r,{o:a,x:o,y:l,tx:o,ty:l,n:c,dir:h,fight:u===1,trail:[[o,l]]});else{Object.assign(d,{tx:o,ty:l,n:c,dir:h,fight:u===1});let[f,g]=d.trail.at(-1);if(Math.hypot(f-o,g-l)>1.2)d.trail.push([o,l]);if(d.trail.length>14||h<0&&d.trail.length>1)d.trail.shift()}}for(let r of this.troops.keys())if(!t.has(r))this.troops.delete(r);this.root.classList.toggle("found",e.open),this.root.classList.toggle("fight",e.fight),this.root.style.setProperty("--n",String(e.players.length));let n=e.wonder,i=e.pause?"Pause":n?`Weihnachtsbaum von ${oc(e.players[n[0]].name)}: noch ${V0(n[1])}`:e.open?"Alle haben sich gefunden":"Die Karte erscheint, sobald jeder jeden gefunden hat",s=`<header><b>${V0(e.k/Ln)}</b><span>${i}</span></header>`+e.players.map((r,a)=>{let[o,l,c,h,u]=e.pl[a],d=e.met[a],f=e.players.map((g,x)=>({q:g,j:x})).filter(({q:g,j:x})=>g.team!==r.team&&e.pl[x][1]);return`<section class="${l?"":"dead"}" style="--c:${gn[r.color]}">
        <h3>${oc(r.name)}</h3>
        <p class="age">${l?Qt[o]:"Besiegt"}</p>
        <div class="steps" aria-label="Zeitalter ${o} von ${gr}">${Array.from({length:gr},(g,x)=>x+1).map((g)=>`<i class="${g<=o?"on":""}"></i>`).join("")}</div>
        <dl><div><dt>Einwohner</dt><dd>${c}</dd></div><div><dt>Gesammelt</dt><dd>${h}</dd></div><div><dt>Besiegt</dt><dd>${u}</dd></div></dl>
        ${e.open||!d||!l?"":`<div class="met"><span>Gefunden</span>${f.map(({q:g,j:x})=>d.includes(x)?`<i class="on" style="background:${gn[g.color]}" title="${oc(g.name)}"></i>`:`<i title="${oc(g.name)}">?</i>`).join("")}</div>`}
      </section>`}).join("");if(s!==this.html){this.html=s;let r=document.createElement("div");r.innerHTML=s,this.head.replaceChildren(...r.firstElementChild.childNodes),r.firstElementChild.remove(),this.people.replaceChildren(...r.children)}this.draw()}draw(){let e=this.last,t=this.canvas;if(!e?.open||!this.grid||!t.clientWidth)return;let n=Math.round(t.clientWidth*Math.min(2,devicePixelRatio));if(t.width!==n)t.width=t.height=n,this.land=null;let i=t.getContext("2d"),s=n/this.size;this.land??=this.drawLand(n),i.setTransform(1,0,0,1,0,0),i.drawImage(this.land,0,0),i.setTransform(s,0,0,s,0,0),i.lineJoin="round";let r=e.b.map(([a,o,l,c,h])=>({t:_s[a],o,tx:l,ty:c,prog:h,size:Oe[_s[a]].size}));e.players.forEach((a,o)=>{let l=r.filter((h)=>h.o===o&&h.t!=="wall"&&h.t!=="gate");if(!l.length)return;let c=new Path2D;for(let h of l){let u=h.tx+h.size/2,d=h.ty+h.size/2,f=h.size/2+1.9;c.moveTo(u+f,d),c.arc(u,d,f,0,7)}i.fillStyle=gn[a.color]+"40",i.fill(c)});for(let a of r.sort((o,l)=>o.ty+o.size-l.ty-l.size))i.save(),i.translate(a.tx+a.size/2,a.ty+a.size/2),i.globalAlpha=a.prog<100?0.45:1,I1(i,a.t,a.size,gn[e.players[a.o].color]),i.restore();e.players.forEach((a,o)=>{let l=r.filter((x)=>x.o===o),c=l.find((x)=>x.t==="tc")??l[0];if(!c)return;i.font=`600 ${this.size*0.036}px Grenze, serif`,i.textAlign="center",i.textBaseline="middle";let h=i.measureText(a.name).width/2+0.9,u=this.size*0.023,d=Math.max(h+1,Math.min(this.size-h-1,c.tx+c.size/2)),f=Math.max(...l.filter((x)=>Math.abs(x.tx-c.tx)<h+3&&Math.abs(x.ty-c.ty)<11).map((x)=>x.ty+x.size)),g=Math.min(this.size-u-1,f+u+0.5);i.fillStyle="#f3e6c6",i.strokeStyle=gn[a.color],i.lineWidth=0.32,i.beginPath(),i.rect(d-h,g-u,h*2,u*2),i.fill(),i.stroke(),i.fillStyle=na,i.fillText(a.name,d,g+this.size*0.002)})}march(){let e=this.over,t=this.last;if(this.root.hidden||!t?.open||!e.clientWidth)return;if(e.width!==this.canvas.width)e.width=e.height=this.canvas.width;let n=e.getContext("2d"),i=e.width/this.size,s=this.size/80;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e.width,e.height),n.setTransform(i,0,0,i,0,0),n.lineJoin=n.lineCap="round";let r=performance.now()/260;for(let a of this.troops.values()){a.x+=(a.tx-a.x)*0.16,a.y+=(a.ty-a.y)*0.16;let o=gn[t.players[a.o].color];for(let[l,c]of[[0.75,"#f3e6c6"],[0.42,o]]){if(a.trail.length<2)break;n.strokeStyle=c,n.lineWidth=l*s,n.setLineDash([0.9*s,1.1*s]),n.beginPath();for(let[h,u]of a.trail.slice(0,-1))n.lineTo(h,u);n.lineTo(a.x,a.y),n.stroke()}if(n.setLineDash([]),n.save(),n.translate(a.x,a.y),n.scale(s,s),a.dir>=0)n.save(),n.rotate(a.dir),n.fillStyle=o,n.strokeStyle=na,n.lineWidth=0.2,n.beginPath(),n.moveTo(4,0),n.lineTo(2.3,-1.05),n.lineTo(2.3,1.05),n.closePath(),n.fill(),n.stroke(),n.restore();if(a.fight){let l=2.5+Math.sin(r)*0.35;n.fillStyle="#e8a02a",n.strokeStyle="#8c1f14",n.lineWidth=0.26,n.beginPath();for(let c=0;c<16;c++)n.lineTo(Math.cos(c*0.3927)*l*(c%2?0.68:1),Math.sin(c*0.3927)*l*(c%2?0.68:1));n.closePath(),n.fill(),n.stroke()}n.fillStyle=o,n.strokeStyle="#f3e6c6",n.lineWidth=0.34,n.beginPath(),n.moveTo(-1.35,-1.4),n.lineTo(1.35,-1.4),n.lineTo(1.35,0.35),n.quadraticCurveTo(1.2,1.3,0,1.85),n.quadraticCurveTo(-1.2,1.3,-1.35,0.35),n.closePath(),n.fill(),n.stroke(),n.font="800 2px Alegreya, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=0.4,n.strokeStyle=na,n.strokeText(String(a.n),0,-0.02),n.fillStyle="#fff",n.fillText(String(a.n),0,-0.02),n.restore()}}drawLand(e){let t=document.createElement("canvas"),n=this.size,i=e/n;t.width=t.height=e;let s=t.getContext("2d");s.fillStyle="#e6d6b0",s.fillRect(0,0,e,e),s.scale(i,i);let r=7,a=()=>((r=r*16807%2147483647)-1)/2147483646;for(let h=0;h<260;h++)s.fillStyle=h%2?"#c9b07c18":"#fff4d620",s.beginPath(),s.ellipse(a()*n,a()*n,2+a()*8,1+a()*5,a()*3,0,7),s.fill();let o=(h)=>[...this.grid].flatMap((u,d)=>u===h?[[d%n,Math.floor(d/n)]]:[]),l=o("1");for(let[h,u]of[[1.12,"#7f9aa0"],[0.9,"#bfd3d0"]]){s.fillStyle=u,s.beginPath();for(let[d,f]of l)s.moveTo(d+0.5+h,f+0.5),s.arc(d+0.5,f+0.5,h,0,7);s.fill()}s.strokeStyle="#8fabaf",s.lineWidth=0.13,s.beginPath();for(let[h,u]of l)if((h*3+u*5)%11===0)s.moveTo(h-0.4,u+0.5),s.lineTo(h+1.3,u+0.5);s.stroke(),s.lineJoin="round",s.lineWidth=0.13,s.strokeStyle="#41513a";for(let[h,u]of o("2")){let d=h+0.5+(a()-0.5)*0.5,f=u+0.9,g=1.35+a()*0.5;s.fillStyle=a()<0.5?"#7f9069":"#6f8460",s.beginPath(),s.moveTo(d-0.55,f),s.lineTo(d,f-g),s.lineTo(d+0.55,f),s.closePath(),s.fill(),s.stroke()}s.strokeStyle="#7a5a14",s.fillStyle="#dba62e";for(let[h,u]of o("4"))s.beginPath(),s.moveTo(h,u+0.9),s.lineTo(h+0.25,u+0.2),s.lineTo(h+0.75,u+0.1),s.lineTo(h+1,u+0.9),s.closePath(),s.fill(),s.stroke();s.fillStyle="#a8432f";for(let[h,u]of o("3"))s.beginPath(),s.arc(h+0.5,u+0.5,0.26,0,7),s.fill();let c=s.createRadialGradient(n/2,n/2,n*0.42,n/2,n/2,n*0.74);return c.addColorStop(0,"#7a552000"),c.addColorStop(1,"#5a3a12a0"),s.fillStyle=c,s.fillRect(0,0,n,n),s.strokeStyle="#5b4526",s.lineWidth=0.5,s.strokeRect(0.6,0.6,n-1.2,n-1.2),t}}function I1(e,t,n,i){let s=n/2,r=(...o)=>{e.beginPath();for(let l=0;l<o.length;l+=2)e.lineTo(o[l]*s,o[l+1]*s);e.closePath(),e.fill(),e.stroke()};e.strokeStyle=na,e.fillStyle=i,e.lineWidth=0.17;let a="#f3e6c6";if(t==="farm"){e.fillStyle="#d9b95c",r(-0.85,-0.85,0.85,-0.85,0.85,0.85,-0.85,0.85),e.beginPath();for(let o of[-0.42,0,0.42])e.moveTo(o*s,-0.85*s),e.lineTo(o*s,0.85*s);e.stroke()}else if(t==="wall")e.fillStyle="#6b5636",e.lineWidth=0.12,r(-1,-1,1,-1,1,1,-1,1);else if(t==="gate")r(-0.7,0.7,-0.7,-0.7,0.7,-0.7,0.7,0.7),e.fillStyle=na,r(-0.25,0.7,-0.25,0,0.25,0,0.25,0.7);else if(t==="castle"){e.fillStyle=a,r(-0.9,0.85,-0.9,-0.3,0.9,-0.3,0.9,0.85),e.fillStyle=i;for(let o of[-0.8,0,0.8])r(o-0.26,0.85,o-0.26,-0.9,o-0.1,-0.9,o-0.1,-0.65,o+0.1,-0.65,o+0.1,-0.9,o+0.26,-0.9,o+0.26,0.85)}else if(t==="tower")e.scale(1.5,1.5),r(-0.55,1,-0.55,-0.7,-0.8,-0.7,-0.8,-1.3,-0.3,-1.3,-0.3,-1,0.3,-1,0.3,-1.3,0.8,-1.3,0.8,-0.7,0.55,-0.7,0.55,1);else if(t==="wonder"){e.fillStyle="#3f6b3c";for(let o of[0.45,-0.1,-0.65])r(-0.8-o*0.35,o+0.5,0,o-0.45,0.8+o*0.35,o+0.5);e.fillStyle="#e8b437",e.beginPath(),e.arc(0,-1.15*s,0.24*s,0,7),e.fill(),e.stroke()}else if(t==="tc")e.fillStyle=a,r(-0.85,0.85,-0.85,-0.1,0.85,-0.1,0.85,0.85),e.fillStyle=i,r(-1,-0.05,-0.62,-0.62,0.62,-0.62,1,-0.05),e.fillStyle=a,r(-0.3,0.85,-0.3,-0.75,0.3,-0.75,0.3,0.85),e.fillStyle=i,r(-0.42,-0.7,0,-1.25,0.42,-0.7),e.fillStyle=na,r(-0.13,0.85,-0.13,0.35,0.13,0.35,0.13,0.85);else if(e.fillStyle=a,r(-0.7,0.8,-0.7,-0.1,0.7,-0.1,0.7,0.8),e.fillStyle=i,r(-0.92,-0.05,0,-0.85,0.92,-0.05),["barracks","range","stable","workshop"].includes(t))e.lineWidth=0.24,e.beginPath(),e.moveTo(-0.3*s,0.1*s),e.lineTo(0.3*s,0.65*s),e.moveTo(0.3*s,0.1*s),e.lineTo(-0.3*s,0.65*s),e.stroke()}var kt=(e)=>document.getElementById(e),ln=(e)=>e.replace(/[&<>"']/g,(t)=>`&#${t.charCodeAt(0)};`),ug=new URLSearchParams(location.search),Tt=kt("view"),jn=kt("hud"),lc=kt("panel"),Sn=kt("screen"),Yt=kt("pop"),dg=kt("feed"),B=new Ld(Tt),go=new Dd(kt("tv")),T=new Nd,Zt=new gd(B,T,go,Tt),Ut=null,At="menu",Ct=!1,aa=ug.get("watch")==="1",mi=(ug.get("room")??"").toUpperCase().slice(0,4),hr="";try{hr=localStorage.getItem("wr-name")??""}catch{}var cr=null,uc="",P1=!0,dc="",rn={},zd=-1,Pn=!1,ji=!1,Kt=new Set,bt=0,xe=null,Hd=0,Ss=-1,ho=new Set,dn=()=>T.players[T.you]?.faction??0,In=()=>xa(dn(),T.me.path),ia=!1,Pt=(e)=>{if(Jn(T.you)&&e.c!=="resign")tf();else if(Ut?.send({t:"cmd",cmd:e}),To(T.you)&&(e.c==="move"||e.c==="target"))yc(0.8,!0)},la=matchMedia("(pointer: coarse)").matches,_c=()=>Math.min(la?2:8,B.renderer.capabilities.getMaxAnisotropy()),gi=new Map;function Mo(e,t){let n=gi.get(e);if(!n)n=ao("world/",`f${e}`,la,_c(),t).then((i)=>{if(B.addPack(e,i),At==="game"&&!Ct&&e===dn())pc="",So(T.me.age)}),n.catch((i)=>{console.error(i),gi.delete(e)}),gi.set(e,n);return n}function fg(e){if(gi.has(Yi)||!e.some((n)=>Po(n.name,n.faction)))return;let t=ao("world/","sparta",la,_c()).then((n)=>B.addPack(Yi,n));t.catch((n)=>{console.error(n),gi.delete(Yi)}),gi.set(Yi,t)}function pg(e){for(let t of new Set([6,...e.map((n)=>n.faction)])){let n=oo+t;if(gi.has(n))continue;let i=ao("world/",t===6?"hx":`h${t}`,la,_c()).then((s)=>{if(B.addPack(n,s),At==="game"&&!Ct){if(pc="",So(T.me.age),Sn.querySelector(".hero"))_g()}});i.catch((s)=>{console.error(s),gi.delete(n)}),gi.set(n,i)}}function Mc(){Zt.close(),go.close()}function mg(){if(At="menu",jn.hidden=!0,Yt.hidden=!0,cr=null,Mc(),Sn.innerHTML=`<div class="start">
    <h1>Winterreich</h1>
    <p class="lead">Baue dein Dorf im Schnee, sammle Vorräte und erobere die Rathäuser der anderen.</p>
    <label>Dein Name<input id="name" maxlength="14" autocomplete="off" placeholder="z. B. Paul" value="${ln(hr)}"></label>
    ${ji&&mi?`<button class="cta" data-a="join">Raum ${ln(mi)} beitreten</button>`:""}
    ${ji?`<button class="${mi?"plain":"cta"}" data-a="create">Neue Runde mit anderen</button>`:""}
    <button class="${ji?"plain":"cta"}" data-a="solo">Gegen Computer spielen</button>
    ${ji?'<div class="rooms" id="rooms"></div>':""}
    <p class="credit">Modelle und Texturen: <a href="http://www.wildfiregames.com/" target="_blank" rel="noopener">Wildfire Games</a> (0 A.D.), <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, bearbeitet</p>
  </div>`,ji)gg()}async function gg(){try{let t=(await(await fetch("/api/games")).json()).find((i)=>i.id==="winterreich")?.rooms.filter((i)=>i.players.length&&i.code!==mi)??[],n=document.getElementById("rooms");if(n)n.innerHTML=t.map((i)=>`<button class="plain" data-a="open:${i.code}">${i.running?"Zuschauen bei":"Mitspielen bei"} ${ln(i.players.slice(0,3).join(", "))}</button>`).join("")}catch{}if(At==="menu")setTimeout(gg,3000)}function yg(){let e=document.getElementById("name");if(e)hr=e.value.trim().slice(0,14);try{localStorage.setItem("wr-name",hr)}catch{}}var xg=Math.random()*mn.length|0;function bg(){Ct=!0,Ut=vd("",!0,Yd);let e=Ut.host;e.seats=[0,1].map((t)=>({pid:null,name:"",color:t*2,team:t,bot:5,faction:xg,on:!0,offAt:0})),e.start(4242);for(let t=0;t<1900;t++){for(let n of e.bots)n.step();e.game.step()}e.game.events=[],e.game.gone=[],e.clients.forEach((t)=>{t.known.clear()}),e.sync(e.clients.get("me")),B.u.uFogOn.value=0}function vg(e){Ut?.close(),Ct=!1,Pn=!1,Ut=e()}function uo(e,t=!1){yg(),mi=e,aa=t;try{history.replaceState(null,"",`?room=${e}${t?"&watch=1":""}`)}catch{}vg(()=>E0(e,hr,t,Yd,(n)=>{if(P1=n,!n)dt("Verbindung weg, versuche es neu …","alarm");else if(At==="game")dt("Wieder verbunden","good")})),fetch("/api/info").then((n)=>n.json()).then((n)=>{let i=/^(localhost|127\.|10\.|192\.168\.|172\.)/.test(location.hostname);if(uc=`${location.protocol}//${i?n.advertisedHost:location.host}/g/winterreich/?room=${e}`,At==="lobby")yo()}).catch(()=>{})}function L1(){yg(),aa=!1,vg(()=>vd(hr||"Spieler 1",!1,Yd)),Ut.send({t:"bot+"})}function yo(){let e=cr;if(!e||Ct)return;for(let r of e.seats)Mo(r.faction).catch(()=>{});At="lobby",jn.hidden=!0,Yt.hidden=!0,Mc();let t="";if(!Ut.local&&uc&&typeof qrcode==="function"){let r=qrcode(0,"M");r.addData(uc),r.make(),t=r.createSvgTag({scalable:!0,margin:0})}let n=e.seats.some((r,a)=>e.seats.some((o,l)=>l!==a&&o.team===r.team)),i=(r,a)=>{let o=a===e.you;return`<li class="${r.on?"":"off"}"><button class="sw" style="background:${gn[r.color]}" ${o?'data-a="color" aria-label="Farbe wechseln"':"disabled"}></button>
      <button class="nm" ${o||e.boss&&r.bot?`data-a="fac:${a}"`:"disabled"}>${ln(r.name)}${o?" (du)":""}<small>${mn[r.faction].name}</small></button>
      ${r.bot?`<button class="t" ${e.boss?`data-a="bot:${a}"`:"disabled"}>${Oo[r.bot]}</button>`:""}
      <button class="t" ${e.boss?`data-a="team:${a}"`:o?'data-a="myteam"':"disabled"}>Team ${r.team+1}</button>
      ${e.boss&&!o?`<button class="t" data-a="kick:${a}" aria-label="${ln(r.name)} entfernen">✕</button>`:""}</li>`};if(Ss>=0&&e.seats[Ss]){N1(e.seats[Ss]);return}let s=mn[e.seats[e.you]?.faction??-1];Sn.innerHTML=`<div class="card ${Ut.local?"one":""}"><h2>${Ut.local?"Gegen Computer":"Wer spielt mit?"}</h2>
    <div><ul class="seats">${e.seats.map(i).join("")}</ul>
      ${s?`<button class="mine" data-a="fac:${e.you}"><b>${s.name}</b>${qd(s)}<u>Fraktion wechseln</u></button>`:""}
      <div class="acts">${e.seats.length<6&&e.boss?'<button class="plain" data-a="bot+">Computer hinzufügen</button>':""}<button class="plain" ${e.boss?'data-a="pace"':"disabled"}>Tempo: ${ns[e.pace].name}<small>${ns[e.pace].info}</small></button><button class="plain" ${e.boss?'data-a="land"':"disabled"}>Karte: ${Li[e.land].name}<small>${Li[e.land].info}</small></button></div>
      <div class="acts"><button class="plain" data-a="leave">Zurück</button>${e.boss?'<button class="cta" data-a="start">Spiel starten</button>':""}</div>
      ${dc?`<p class="err">${ln(dc)}</p>`:""}
      <p class="hint">${e.boss?n?"Gleiche Teamnummer heißt: ihr spielt zusammen.":e.seats.some((r)=>r.bot)?"Tippe auf die Stärke oder „Team“, um es zu ändern.":"Mit gleicher Teamnummer spielt ihr zusammen.":e.you<0?"Dieser Bildschirm schaut zu.":"Gleich geht’s los. Wer den Raum geöffnet hat, startet das Spiel."}</p>
    </div>
    ${Ut.local?"":`<div class="join"><div class="qr">${t}</div><div style="margin-top:8px">Im selben WLAN scannen<b>${ln(uc.replace(/^https?:\/\//,""))}</b></div>
      ${aa?"":'<button class="t" data-a="tv" style="margin-top:8px;text-decoration:underline">Auf dem Fernseher zeigen</button>'}</div>`}
  </div>`,dc=""}var qd=(e)=>e.good.map((t)=>`<span class="plus">${t}</span>`).join("")+e.bad.map((t)=>`<span class="minus">${t}</span>`).join("");function N1(e){Sn.innerHTML=`<div class="card one wide"><h2>Fraktion für ${ln(e.name)}</h2><div class="factions">${mn.map((t,n)=>`<button class="faction ${n===e.faction?"on":""}" data-a="setfac:${n}">
    <img src="world/face${n}.webp" alt=""><span><b>${t.name}</b><em>${t.motto}</em>${qd(t)}<span class="own">Eigener Weg: ${En[t.own].name}</span></span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="setfac:">Zurück</button></div></div>`}function D1(){let e=T.me.age+1;if(!Qd("age"))return;Sn.innerHTML=`<div class="card one wide ways"><h2>Auf in die ${Qt[e]}</h2><p class="hint" style="margin:0">Neu: ${Nc[e]}. In welche Richtung soll sich dein Volk entwickeln?</p>
    <div class="factions">${yr(e,dn()).map((n)=>`<button class="faction ${En[n].way}" data-a="way:${n}"><span><em>${En[n].way==="own"?`Eigener Weg der ${mn[dn()].name}`:vf[En[n].way]}</em><b>${En[n].name}</b>${En[n].info}</span></button>`).join("")}</div>
    <div class="acts"><button class="plain" data-a="noway">Noch warten</button></div></div>`}function _g(){while(or.length)or.shift()();let e=Xt(dn()),t=ca(),n=(i,s)=>{let r=vi(i),a=T.me.age<i.age,o=t?.tier===s;return`<button class="faction hero ${a||o?"locked":""}" data-a="hail:${s}"><img src="${rn[`hero${s+1}`]??""}" alt=""><span><b>${i.name}</b><em>${i.title}</em><i>${Vn[i.aura].info}</i><i><strong>${i.call}:</strong> ${br[i.power].info}</i><small>${o?"Führt gerade deine Truppen":a?`Ab der ${Qt[i.age]}`:ef(r)}</small></span></button>`};Sn.innerHTML=`<div class="card one wide ways"><h2>Wer soll euch führen?</h2><p class="hint" style="margin:0">Es gibt immer nur einen Helden. ${t?"Ein neuer löst den alten ab.":T.me.heroIn?`Bereit in ${T.me.heroIn} Sekunden.`:"Fällt er, kannst du nach einer Minute den nächsten rufen."}</p>
    <h3 class="kin">Aus der Geschichte</h3><div class="factions">${e.slice(0,3).map(n).join("")}</div>
    <h3 class="kin">Aus der Familie</h3><div class="factions">${e.slice(3).map((i,s)=>n(i,s+3)).join("")}</div>
    <div class="acts"><button class="plain" data-a="noway">Noch warten</button></div></div>`}var ca=()=>{for(let e of T.units.values())if(e.tier>=0&&Fn(e))return e};function Yd(e){switch(e.t){case"lobby":if(cr=e,!Ct&&cr.phase==="lobby"){if(Pn=!1,cr.you<0)Ss=-1;yo()}break;case"err":dc=String(e.msg),yo();break;case"start":U1(e);break;case"s":k1(e);break;case"tv":F1(e);break;case"fp":if(At!=="tv"||Pn||!T.players.length)break;if(Zt.show(e))Fg();for(let t of e.v)if(!Zt.event(t))Zd(t);break}}function U1(e){T.start(e),B.loadMap(e.size,e.terrain,e.starts,e.nodes,e.seed),Kt.clear(),bt=0,xe=null,Pn=!1,Ss=-1,ho.clear(),nf=[],dg.innerHTML="",ra.clear(),wc=!1,Wd=!1;let t=e.starts[Math.max(0,e.you)];if(B.target.set(t.x+(e.size/2-t.x)*0.08,0,t.y+(e.size/2-t.y)*0.08),B.dist=Ct?23:Tt.clientHeight>Tt.clientWidth?29:25,Ct)return;B.u.uFogOn.value=e.you>=0?1:0,At="game",Sn.innerHTML="",jn.hidden=!1;for(let i of e.players)Mo(i.faction).catch(()=>{});if(bo=[],Ki=[],vc=!1,Ug(),fg(e.players),!Ct)pg(e.players);zd=e.players[Math.max(0,e.you)].color,So(1),Mc(),Ae("tune"),ha=_o=ur=""}function F1(e){T.you=-1,T.players=e.players,T.stats=e.pl,T.tick=e.k,fg(e.players),pg(e.players);for(let t of e.players)Mo(t.faction).catch(()=>{});if(At!=="tv")At="tv",Pn=!1,Sn.innerHTML="",jn.hidden=Yt.hidden=!0,go.open(),Ae("tune");if(go.show(e),!e.fight)Zt.close();for(let t of e.v)Zd(t)}var pc="",or=[];function So(e){let t=[zd,dn(),B.hasPack(dn()),e,T.me.walls,T.me.towers,T.me.castles].join(":");if(t===pc)return;pc=t;let n={};if(or=B.portraits(zd,e,dn(),T.me,n),or.push(()=>{rn=n,ha=_o=ur="neu"}),Object.keys(rn).length&&At==="game"&&T.tick>20)return;while(or.length)or.shift()();ha=_o=ur="neu"}var fo={units:[],buildings:[]},X0=(e,t,n)=>{let i,s=1.2;for(let r of e){let a=Math.hypot(r.x-t,r.y-n);if(a<s)s=a,i=r}return i};function k1(e){fo={units:[],buildings:[]};for(let t of e.r){let n=T.units.get(t),i=T.buildings.get(t);if(n)fo.units.push(n);else if(i)fo.buildings.push(i)}if(T.apply(e,performance.now()),e.me&&At==="game"&&!Ct)So(T.me.age);if(e.r.length||e.e.some((t)=>t[1]===1))Fg();for(let t of e.n){let n=B.removeNode(t);if(n){if(T.nodeAt.delete(n.y*T.size+n.x),n.t===0&&xo(n.x,n.y))B.burst(n.x+0.5,n.y+0.5,10,[0.95,0.97,1],0.9)}}for(let t of e.v)Zd(t);for(let t of Kt)if(!T.units.get(t))Kt.delete(t);if(bt&&!T.buildings.has(bt))bt=0}var xo=(e,t)=>T.all||T.vis[(t|0)*T.size+(e|0)]===1,Qi=(e,t)=>Math.max(0,1-Math.hypot(e-B.target.x,t-B.target.z)/(B.dist*0.9))*Math.min(1,26/B.dist),Ms=(e,t,n)=>{if(!Ct)Ae(e,Qi(t,n))},lr=[];function Zd(e){let[t,n,i,s,r,a,o]=e;switch(t){case"shot":B.shoot(n,i,s,r,a,o,Number(a)&Cs.stone?1.2:T.buildingAt(n,i)?2.6:0.7),Ms(Number(a)&Cs.stone?"boom":"arrow",n,i);break;case"fire":B.blaze(i,s,r,a);break;case"power":if(!Ct)tS(Number(n),Number(i),Number(s),String(r),Number(a),String(o));break;case"heal":if(xo(i,s))for(let l=0;l<4;l++)B.puff(Number(i)+(Math.random()-0.5)*0.6,B.height(i,s)+0.5,Number(s)+(Math.random()-0.5)*0.6,{vy:0.7,grow:-0.05,max:0.9,size:0.13,r:0.55,g:1,b:0.55,a:0.85});break;case"die":{B.burst(i,s,8,[0.95,0.97,1],0.8),Ms("die",i,s);let l=X0(fo.units,i,s);if(l)B.spartan=To(l.o)?1:0,B.hero=l.tier>=0?B.heroModel(T.players[l.o].faction,l.tier):"",B.fell(l.t,T.stats[l.o]?.[0]??1,T.players[l.o].faction,l.x,l.y,l.dir,T.players[l.o].color,l.id),B.spartan=0,B.hero="";break}case"fall":{let l=X0(fo.buildings,i,s);if(l)B.collapse(l.t,l.age,l.id,l.lvl,T.players[l.o].faction,l.x,l.y,T.players[l.o].color)}for(let l=0;l<(Number(r)>1?4:1);l++)B.burst(Number(i)+(Math.random()-0.5)*Number(r),Number(s)+(Math.random()-0.5)*Number(r),14,l%2?[0.5,0.4,0.33]:[0.9,0.93,1],2,0.8);B.shake=Math.max(B.shake,0.25*Qi(i,s)),Ms("fall",i,s);break;case"sleigh":if(B.fly(s),!Ct&&!Jn(T.you))dt("Der Schlitten kommt! Schnapp dir die Geschenke in der Mitte.","good"),Ae("sleigh"),lr.push({x:n,y:i,t:B.time,color:"#ffd05a"});break}if(Ct)return;switch(t){case"alarm":if(Number(s)&&Qi(n,i)>0.25)break;dt(Number(s)?"Deine Truppen kämpfen!":"Du wirst angegriffen!","alarm",{x:n,y:i}),Ae("alarm"),navigator.vibrate?.(80),lr.push({x:n,y:i,t:B.time,color:"#ff5a4d"});break;case"warn":dt(String(n),""),Ae("warn");break;case"hero":{let l=Xt(T.players[n].faction)[i];if(dt(Number(n)===T.you?`${l.name} führt jetzt deine Truppen`:`${T.players[n].name} ruft ${l.name}, ${l.title}`,"good"),Number(n)===T.you||xo(s,r))Ae("horn"),B.burst(s,r,30,[1,0.82,0.35],2,1);break}case"truce":{if(dt(Number(n)===T.you?`Weltfrieden! Die ${["","erste","zweite","dritte"][Number(r)]} Adventskerze brennt.`:`${T.players[n].name} schenkt der Welt Frieden. Alle Heere kehren heim.`,"good"),Gc(),lr.push({x:i,y:s,t:B.time,color:"#ffffff"}),og(i,s),Number(n)===T.you)Ji(i,s);break}case"finale":{let l=T.ally(n);dt(l?"Die vierte Kerze brennt! Beschützt Friederike eine Minute lang, dann ist Frieden auf Erden.":`${T.players[n].name} entzündet die vierte Kerze. Haltet Friederike auf, sonst ist in einer Minute alles vorbei!`,l?"good":"alarm",{x:i,y:s}),Ae(l?"age":"alarm"),Gc(0.8),lr.push({x:i,y:s,t:B.time,color:"#ffd05a"}),og(i,s),navigator.vibrate?.([100,80,100]);break}case"news":dt(String(n),"good");break;case"rave":if(Number(n)!==T.you)break;vc=!0,an([]),xe=null,ws=!1,Yt.hidden=!0,Sn.innerHTML="",Gn.x=Gn.y=0,B.dist=Math.min(30,Math.max(24,B.dist)),B.target.x=Number(i)-1,B.target.z=Number(s)-1,Ff(),navigator.vibrate?.([60,60,60,60,400]);break;case"sparta":if(Number(n)===T.you)an([]),xe=null,Yt.hidden=!0,wc=!0,Ji(Number(i),Number(s)),navigator.vibrate?.([80,60,80,60,300]),dt("Hier arbeitet keiner mehr. Kämpfen geht aber.","good");yc(1,!0);for(let l of T.units.values())if(l.o===Number(n))B.burst(l.x,l.y,6,[1,0.8,0.35],1.2,1);break;case"peace":dt("Die Friedenszeit ist vorbei. Ab jetzt darf gekämpft werden!","alarm"),Ae("alarm");break;case"chat":if(dt(`<b style="color:${Mg(n)}">${ln(T.players[n].name)}</b> ${ln(String(i))}`,"",void 0,!0),Number(n)!==T.you)Ae("tap");break;case"earn":if(Qi(i,s)>0)B.burst(i,s,8,[1,0.8,0.3],1,1.4);break;case"path":dt(`Dein Volk geht den Weg „${En[n].name}“: ${En[n].info}`,"good");break;case"tech":dt(String(n),"good"),Ae("done");break;case"age":if(dt(Number(n)===T.you?`Willkommen in der ${Qt[Number(i)]}! Neu: ${Nc[Number(i)]}.`:String(s),"good"),Number(n)===T.you){Ae("age"),So(Number(i));for(let l of T.buildings.values())if(l.o===T.you)B.burst(l.x,l.y,10,[1,0.8,0.3],1.6,1.5)}break;case"built":if(Ae("done",Qi(i,s)+0.3),B.burst(i,s,14,[1,0.85,0.45],1.3,0.8),n==="farm")ra.add("farm");break;case"gift":dt(`Im Geschenk: ${String(n)}!`,"good"),Ae("gift"),B.burst(i,s,26,[1,0.8,0.3],1.8);break;case"bell":Ae("bell"),dt(Number(n)?"Alle Dorfbewohner ins Rathaus!":"Zurück an die Arbeit!","");break;case"wonder":T.wonder={o:n,x:i,y:s,tick:T.tick},dt(T.ally(n)?"Euer Weihnachtsbaum steht! Verteidigt ihn.":`${T.players[n].name} hat den Weihnachtsbaum gebaut. Reißt ihn um!`,T.ally(n)?"good":"alarm",{x:i,y:s}),Ae("age");break;case"lost":if(Ae("lose"),B.u.uFogOn.value=0,Kt.clear(),bt=0,!Pn)dt(vc?"Das Dorf ist hin. Aber es war eine gute Party.":"Dein letztes Rathaus ist gefallen. Du kannst weiter zuschauen.","alarm");break;case"win":O1(Number(n),String(i));break}}var Mg=(e)=>["#ff8a90","#8cb7ff","#ffd05a","#cf9cf5","#6fdcc6","#ffb27a"][T.players[e].color];function dt(e,t="",n,i=!1){let s=document.createElement(n?"button":"div");if(s.className=t,i)s.innerHTML=e;else s.textContent=e;if(n)s.onclick=()=>Ji(n.x,n.y);let r=At==="tv"?go.feed:dg;r.append(s);while(r.children.length>(At==="tv"?2:4))r.firstChild.remove();setTimeout(()=>s.remove(),t==="alarm"?7000:5000)}function O1(e,t){Pn=!0;let n=T.you>=0&&T.players[T.you].team===e;Ae(n?"win":T.you>=0?"lose":"win"),B.u.uFogOn.value=0,Kt.clear(),bt=0,xe=null;let i=T.players.filter((s)=>s.team===e).map((s)=>s.name).join(" und ");setTimeout(()=>{if(!Pn)return;jn.hidden=!0,Mc();let s=T.players.map((r,a)=>`<tr><td><span class="sw" style="background:${gn[r.color]}"></span>${ln(r.name)}</td>${[3,4,5,6].map((o)=>`<td>${T.stats[a]?.[o]??0}</td>`).join("")}</tr>`).join("");Sn.innerHTML=`<div class="card one"><h2>${/Frieden auf Erden/.test(t)?"Frieden auf Erden":n?"Gewonnen!":vc?"Durchgefeiert":T.you>=0?"Verloren":`${ln(i)} gewinnt`}</h2>
      <p class="hint" style="margin:0 0 6px">${ln(t)}.${n?"":T.you>=0?` Sieger: ${ln(i)}.`:""}</p>
      <table><tr><th></th><th>Gesammelt</th><th>Besiegt</th><th>Verloren</th><th>Geschenke</th></tr>${s}</table>
      <div class="acts"><button class="plain" data-a="leave">Beenden</button>${cr?.boss?'<button class="cta" data-a="again">Nochmal spielen</button>':'<p class="hint">Der Spielleiter startet die nächste Runde.</p>'}</div></div>`},2600)}var Fn=(e)=>!!e&&e.o===T.you,oa=()=>[...Kt].map((e)=>T.units.get(e)).filter((e)=>Fn(e)),es=()=>oa().filter((e)=>e.t==="villager"),bo=[],mc=!1,Ki=[],Sg=10;function an(e,t=0){bo=t?[...Kt].filter((n)=>{let i=T.units.get(n);return Fn(i)&&i.t!=="villager"}):[],mc=!1,Kt.clear();for(let n of e)Kt.add(n);bt=t,xe=null,ia=!1,Kd=0,Un()}var Kd=0,fc=[],wg=(e,t,n)=>{fc.push({x:e,y:t,t:B.time,color:n})};function $0(e,t,n,i){let s=null;for(let r of T.units.values()){if(!n(r))continue;let a=B.screen(r.x,0.1,r.y),o=B.screen(r.x,r.t==="heroGiant"?3.6:r.t==="elephant"||r.t==="heroBeast"?2.6:oe[r.t].mounted?1.8:1.15,r.y),l=Math.max(0,Math.min(1,((e-a.x)*(o.x-a.x)+(t-a.y)*(o.y-a.y))/((o.x-a.x)**2+(o.y-a.y)**2||1))),c=Math.hypot(a.x+(o.x-a.x)*l-e,a.y+(o.y-a.y)*l-t);if(c<(s?.d??i))s={u:r,d:c}}return s}var Eg={tc:2.4,house:1.3,depot:1.4,farm:0,barracks:1.5,range:1.4,stable:1.4,workshop:1.4,smithy:1.5,tower:3.4,wonder:6.5,wall:1,gate:1.4,castle:3,market:1.1,temple:1.8};function B1(e,t){for(let n=6.6;n>=0;n-=0.3){let i=Math.max(0,n),s=B.above(e,t,i),r=null,a=1e9;for(let o of T.buildings.values()){if(Eg[o.t]*Math.max(0.3,o.prog)<i-0.01)continue;let l=o.t==="wall"||o.t==="farm"?0:o.size<=2?0.3:0.15,c=Math.abs(s.x-o.x),h=Math.abs(s.y-o.y);if(c<o.size/2+l&&h<o.size/2+l&&c+h<a)a=c+h,r=o}if(r)return r}return null}var Tg=(e,t,n,i,s)=>[...T.units.values()].filter((r)=>Fn(r)&&r.t===e&&Math.hypot(r.x-t,r.y-n)<=s).sort((r,a)=>Math.hypot(r.x-t,r.y-n)-Math.hypot(a.x-t,a.y-n)).slice(0,i).map((r)=>r.id);function rr(e,t,n,i){Pt(e),wg(t,n,i),Ae("order"),mc=!0}var ui={t:0,id:0,n:0};function Ag(e,t){if(At!=="game"||Pn||T.you<0)return;if(Yt.hidden=!0,Jn(T.you)){tf();return}let n=B.ground(e,t);if(xe){Jd(n.x,n.y);return}let i=oa(),s=i.filter((f)=>f.t!=="villager"),r=[...Kt],a=performance.now(),o=es().length?q0(n.x,n.y):null,l=$0(e,t,Fn,!i.length?42:o?15:mc?36:22),c=i.length?$0(e,t,(f)=>T.enemy(f.o),30):null;if(c&&(!l||c.d<=l.d)){rr({c:"target",ids:r,id:c.u.id},c.u.x,c.u.y,"#ff5a4d");return}if(l){let f=l.u,g=ui.n>0&&a-ui.t<420&&(ui.id===f.id||T.units.get(ui.id)?.t===f.t);ui={t:a,id:g?ui.id:f.id,n:g?ui.n+1:1};let x=T.units.get(ui.id)??f;an(ui.n>1?Tg(x.t,x.x,x.y,Sg*(ui.n-1),10+ui.n*4):[f.id]),Ae("tap");return}let h=null;for(let f of T.gifts.values()){let g=B.screen(f.x,0.4,f.y);if(Math.hypot(g.x-e,g.y-t)<34)h=f}if(h&&i.length){rr({c:"target",ids:r,id:h.id},h.x,h.y,"#ffd05a");return}let u=B1(e,t);if(i.length){if(u&&T.enemy(u.o)){rr({c:"target",ids:r,id:u.id},u.x,u.y,"#ff5a4d");return}if(u&&u.prog>=1&&T.ally(u.o)&&(u.t==="market"||u.t==="tc")&&i.every((g)=>g.t==="trader")){rr({c:"target",ids:r,id:u.id},u.x,u.y,"#ffd05a");return}let f=u&&u.prog>=1&&u.hp>=100&&(u.t==="wall"||u.t==="gate");if(u&&u.o===T.you&&!f){let g=es(),x=u.prog<1||u.hp<100||u.t==="farm",m=!mc&&Oe[u.t].drop&&g.every((p)=>p.carry);if(g.length&&!s.length&&(x||m)){rr({c:"target",ids:r,id:u.id},u.x,u.y,"#8fe08a");return}an([],u.id),Ae("tap");return}if(o){rr({c:"target",ids:r,id:o.id},o.x,o.y,"#8fe08a");return}rr({c:"move",ids:r,x:n.x,y:n.y},n.x,n.y,s.length?"#ffb27a":"#ffe2a8");return}if(u){an([],u.id),Ae("tap");return}let d=T.buildings.get(bt);if(d&&d.o===T.you&&d.prog>=1&&Oe[d.t].trains){let f=q0(n.x,n.y);Pt({c:"rally",id:bt,x:f?.x??n.x,y:f?.y??n.y,n:f?.id??0}),wg(f?.x??n.x,f?.y??n.y,"#ffd05a"),Ae("order");return}if(bt)an([])}function q0(e,t){let n=null,i=0.95;for(let s=0;s<=2;s++)for(let r=0;r<=2;r++){let a=Math.floor(e)+r-(r?0:0),o=Math.floor(t)+s,l=T.nodeAt.get(o*T.size+a);if(!l||!T.explored[o*T.size+a])continue;let c=l.t===0?0.55:0.15,h=Math.min(Math.hypot(a+0.5-e,o+0.5-t),Math.hypot(a+0.5-c-e,o+0.5-c-t));if(h<i)i=h,n={id:l.id,x:a+0.5,y:o+0.5}}return n}function z1(e,t,n,i){let s=Math.min(e,n),r=Math.max(e,n),a=Math.min(t,i),o=Math.max(t,i),l=[...T.units.values()].filter((u)=>{if(!Fn(u))return!1;let d=B.screen(u.x,0.4,u.y);return d.x>=s&&d.x<=r&&d.y>=a&&d.y<=o}),c=l.filter((u)=>u.t!=="villager"&&u.t!=="scout"),h=l.filter((u)=>u.t==="villager");if(l.length)an((c.length?c:h.length?h:l).map((u)=>u.id)),Ae("tap")}var Rg=(e,t)=>{let n=T.buildingAt(e+0.5,t+0.5);return n?.t==="wall"&&n.o===T.you};function wo(e,t,n){for(let i=0;i<Oe[e].size;i++)for(let s=0;s<Oe[e].size;s++)if(!T.tileFree(t+s,n+i)&&!(e==="gate"&&Rg(t+s,n+i)))return!1;return!0}var Sc=2;function Jd(e,t){if(!xe)return;if(xe.t==="wall"){let i=(s)=>Math.max(1,Math.min(T.size-2,Math.floor(s)));if(Sc===1)xe.x=i(e),xe.y=i(t);else xe.x2=i(e),xe.y2=i(t);Un();return}let n=Oe[xe.t].size;xe.x=Math.max(1,Math.min(T.size-1-n,Math.round(e-n/2))),xe.y=Math.max(1,Math.min(T.size-1-n,Math.round(t-n/2))),Un()}function Cg(e,t,n){let i=es(),s=B.ground(Tt.clientWidth/2,Tt.clientHeight*0.42),r=t??s.x,a=n??s.y,o=Oe[e].size;if(xe={t:e,x:0,y:0,x2:0,y2:0},e==="wall"){xe.x=Math.floor(r)-3,xe.y=Math.floor(a)+3,xe.x2=Math.floor(r)+3,xe.y2=Math.floor(a)-3,Sc=2,Un();return}Jd(r,a);let l=1e9,c=xe.x,h=xe.y;for(let u=-7;u<=7;u++)for(let d=-7;d<=7;d++){let f=Math.hypot(d,u);if(f<l&&wo(e,xe.x+d,xe.y+u))l=f,c=xe.x+d,h=xe.y+u}xe.x=c,xe.y=h,Un()}function H1(){if(!xe)return;let{t:e,x:t,y:n,x2:i,y2:s}=xe,r=Oe[e].size;if(e==="wall"){Pt({c:"wall",ids:es().map((h)=>h.id),x0:t,y0:n,x1:i,y1:s}),Ae("build");let l=Math.max(1,Math.hypot(i-t,s-n)),c=(h)=>Math.max(1,Math.min(T.size-2,Math.round(h)));xe={t:e,x:i,y:s,x2:c(i+(i-t)/l*5),y2:c(s+(s-n)/l*5)},Sc=2,Un();return}if(!wo(e,t,n)){dt("Hier ist kein Platz"),Ae("warn");return}let a=es().sort((l,c)=>Math.hypot(l.x-t,l.y-n)-Math.hypot(c.x-t,c.y-n));if(e==="farm")a=a.slice(0,1);Pt({c:"place",ids:a.map((l)=>l.id),b:e,x:t,y:n}),Ae("build");let o=(e==="farm"||e==="house")&&fi(hn(e,In(),T.me.walls),2);if(xe=null,e==="farm"){for(let l of a)if(Kt.size>1)Kt.delete(l.id)}if(o&&e==="farm"&&es().length)Cg(e,t+r*1.5,n+r/2);Un()}var pi=new Map,ws=!1,on=null,gc=0,sa=!1,po=0,Gn={x:0,y:0},Y0=kt("box");function vo(e){if(!on){Y0.style.display="none";return}Object.assign(Y0.style,{display:"block",left:Math.min(on.x0,e.x)+"px",top:Math.min(on.y0,e.y)+"px",width:Math.abs(e.x-on.x0)+"px",height:Math.abs(e.y-on.y0)+"px"})}Tt.addEventListener("pointerdown",(e)=>{if(Hc(),At!=="game")return;try{Tt.setPointerCapture(e.pointerId)}catch{}let t={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp,moved:!1,mouse:e.pointerType==="mouse",button:e.button};if(pi.set(e.pointerId,t),Gn={x:0,y:0},clearTimeout(gc),sa=!1,pi.size===1){if(xe){let n=B.ground(t.x,t.y),i=Oe[xe.t].size;if(xe.t==="wall"){let s=Math.hypot(n.x-xe.x-0.5,n.y-xe.y-0.5),r=Math.hypot(n.x-xe.x2-0.5,n.y-xe.y2-0.5);sa=Math.min(s,r)<2,Sc=sa&&s<r?1:2}else sa=Math.hypot(n.x-xe.x-i/2,n.y-xe.y-i/2)<i*0.7+1.2}else if(ws)on={x0:t.x0,y0:t.y0};else if(!t.mouse&&T.you>=0)gc=setTimeout(()=>{if(!t.moved&&pi.size===1)on={x0:t.x0,y0:t.y0},navigator.vibrate?.(25),vo(t)},300)}else on=null,vo(t),po=0});Tt.addEventListener("pointermove",(e)=>{let t=pi.get(e.pointerId);if(!t)return;let{x:n,y:i}=t;if(t.x=e.clientX,t.y=e.clientY,!t.moved&&Math.hypot(t.x-t.x0,t.y-t.y0)>(t.mouse?5:11)){t.moved=!0,clearTimeout(gc);let a=!t.mouse&&e.timeStamp-t.t>300&&pi.size===1;if((t.mouse&&t.button===0||a)&&!xe&&!on&&T.you>=0)on={x0:t.x0,y0:t.y0}}if(pi.size===2){let[a,o]=[...pi.values()],l=Math.hypot(a.x-o.x,a.y-o.y),c=(a.x+o.x)/2,h=(a.y+o.y)/2;if(po)B.dist*=po/l,B.pan(c+(n-t.x)/2,h+(i-t.y)/2,c,h);po=l,a.moved=o.moved=!0;return}if(on){vo(t);return}if(!t.moved)return;if(sa&&xe){let a=B.ground(t.x,t.y-(t.mouse?0:46));Jd(a.x,a.y);return}let s=B.target.x,r=B.target.z;B.pan(n,i,t.x,t.y),Gn={x:Gn.x*0.6+(B.target.x-s)*0.4,y:Gn.y*0.6+(B.target.z-r)*0.4}});var Ig=(e)=>{let t=pi.get(e.pointerId);if(!t)return;if(pi.delete(e.pointerId),clearTimeout(gc),po=0,on){if(Math.hypot(t.x-on.x0,t.y-on.y0)>12){z1(on.x0,on.y0,t.x,t.y),ws=!1,on=null,vo(t);return}if(on=null,vo(t),!ws)return}if(!t.moved&&e.type==="pointerup"&&!pi.size)Ag(t.x,t.y);if(t.moved&&!sa)return;Gn={x:0,y:0}};Tt.addEventListener("pointerup",Ig);Tt.addEventListener("pointercancel",Ig);Tt.addEventListener("contextmenu",(e)=>e.preventDefault());Tt.addEventListener("wheel",(e)=>{if(e.preventDefault(),At==="game"){let t=B.ground(e.clientX,e.clientY);B.dist*=Math.exp(e.deltaY*0.0012),B.placeCamera();let n=B.ground(e.clientX,e.clientY);B.target.x+=t.x-n.x,B.target.z+=t.y-n.y}},{passive:!1});var di=new Set;window.addEventListener("keydown",(e)=>{if(e.target instanceof HTMLInputElement){if(e.key==="Enter"){let t=Sn.querySelector(".cta");if(t)Eo(t.dataset.a)}return}if(di.add(e.key.toLowerCase()),e.key==="Escape")xe=null,an([])});window.addEventListener("keyup",(e)=>di.delete(e.key.toLowerCase()));window.addEventListener("blur",()=>di.clear());var Gd=null,jd=(e)=>e?.closest("[data-a]")?.dataset.a??"";document.addEventListener("pointerdown",(e)=>{if(Hc(),Gd={a:jd(e.target),x:e.clientX,y:e.clientY},!Yt.hidden&&!e.target.closest("#pop,#menuBtns"))Yt.hidden=!0});document.addEventListener("pointerup",(e)=>{let t=Gd;if(Gd=null,t?.a&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<14&&jd(document.elementFromPoint(e.clientX,e.clientY))===t.a)Eo(t.a)});document.addEventListener("click",(e)=>{if(e.detail===0){let t=jd(e.target);if(t)Eo(t)}});function Ji(e,t){let n=B.dist*(Tt.clientHeight<480?0.13:0.08);B.target.x=e+n,B.target.z=t+n}var G1=0,W1=0,Z0=-9999,V1=0;function Eo(e){let[t,n]=e.split(":"),i=Number(n);if(At==="game"&&Jn(T.you)&&!rS.has(t)){tf();return}switch(t){case"create":uo(bd());break;case"join":uo(mi);break;case"open":uo(n);break;case"solo":L1();break;case"leave":Ut?.close(),Ut=null,mi="";try{history.replaceState(null,"",location.pathname)}catch{}bg(),mg();break;case"tv":open(`${location.pathname}?room=${mi}&watch=1`,"_blank");break;case"color":Ut?.send({t:"me",color:"next"});break;case"myteam":Ut?.send({t:"me",team:"next"});break;case"fac":Ss=i,yo();break;case"setfac":{let s=Ss;if(Ss=-1,n)Ut?.send(s===cr?.you?{t:"me",faction:i}:{t:"faction",i:s,f:i});yo();break}case"bot":case"team":case"kick":Ut?.send({t,i});break;case"bot+":case"pace":case"land":Ut?.send({t});break;case"start":Ut?.send({t:"start"}),J0();break;case"again":Ut?.send({t:"again"});break;case"idle":{let s=[...T.units.values()].filter((r)=>Fn(r)&&r.t==="villager"&&r.anim===0);if(s.length){let r=s[G1++%s.length];an([r.id]),Ji(r.x,r.y),Ae("tap")}break}case"farmers":{let s=B.ground(Tt.clientWidth/2,Tt.clientHeight/2),r=performance.now(),a=r-Z0<1800;Z0=r;let o=Tg("villager",s.x,s.y,a?999:Sg,999);if(o.length){if(an(o),Ae("tap"),!a&&V1++<3)dt("Zehn Bauern in der Nähe. Noch einmal tippen für alle")}break}case"half":{let s=oa(),r=s[0];if(s.length>1)an(s.sort((a,o)=>Math.hypot(a.x-r.x,a.y-r.y)-Math.hypot(o.x-r.x,o.y-r.y)).slice(0,Math.ceil(s.length/2)).map((a)=>a.id));Ae("tap");break}case"keep":{let s=oa().map((r)=>r.id);if(Ki=Ki.map((r)=>r.filter((a)=>!s.includes(a))).filter((r)=>r.some((a)=>T.units.has(a))),Ki.length>=5)Ki.shift();Ki.push(s),ha="neu",Ae("done"),Pg();break}case"squad":{let s=(Ki[i]??[]).map((a)=>T.units.get(a)).filter((a)=>Fn(a));if(!s.length)break;if(s.length===Kt.size&&s.every((a)=>Kt.has(a.id)))Ji(s.reduce((a,o)=>a+o.x,0)/s.length,s.reduce((a,o)=>a+o.y,0)/s.length);else an(s.map((a)=>a.id));Ae("tap");break}case"man":{let s=bo.filter((r)=>T.units.has(r));if(s.length)Pt({c:"target",ids:s,id:bt}),Ae("order"),bo=[],Un();break}case"group":if(ws=!ws,ws)xe=null,dt("Ziehe jetzt einen Rahmen um deine Leute");Ae("tap");break;case"army":{let s=[...T.units.values()].filter((r)=>Fn(r)&&r.t!=="villager"&&r.t!=="scout"&&r.t!=="trader");if(s.length){an(s.map((a)=>a.id));let r=s[0];if(Math.hypot(r.x-B.target.x,r.y-B.target.z)>B.dist*0.6)Ji(r.x,r.y);Ae("tap")}break}case"tc":{let s=[...T.buildings.values()].filter((r)=>r.o===T.you&&r.t==="tc");if(s.length){let r=s[W1++%s.length];an([],r.id),Ji(r.x,r.y),Ae("tap")}break}case"bell":Pt({c:"bell"});break;case"none":an([]);break;case"retreat":Pt({c:"retreat",ids:[...Kt]}),Ae("order");break;case"job":Pt({c:"job",ids:es().map((s)=>s.id),r:n}),Ae("order");break;case"hold":{let s=oa().map((a)=>a.id),r=!s.every((a)=>ho.has(a));for(let a of s)if(r)ho.add(a);else ho.delete(a);Pt({c:"hold",ids:s,on:r}),Ae("order"),Un();break}case"eject":Pt({c:"eject",id:bt}),Ae("order");break;case"sell":case"buy":Pt({c:"trade",r:n,buy:t==="buy"}),Ae("tap");break;case"tab":Hd=i,Kd=0,Un();break;case"ring":Pt({c:"ring",ids:es().map((s)=>s.id)}),xe=null,Ae("build"),Un();break;case"gatehere":{let s=T.buildings.get(bt),r=[...T.units.values()].filter((l)=>Fn(l)&&l.t==="villager");if(!s||!r.length)break;let a=r.sort((l,c)=>Math.hypot(l.x-s.x,l.y-s.y)-Math.hypot(c.x-s.x,c.y-s.y))[0],o=[[0,0],[-1,0],[0,-1],[-1,-1]].find(([l,c])=>wo("gate",s.tx+l,s.ty+c));if(!o)dt("Hier passt kein Tor, daneben muss eine Reihe frei sein"),Ae("warn");else if(!fi(hn("gate",In(),T.me.walls)))dt(co(hn("gate",In(),T.me.walls))),Ae("warn");else Pt({c:"place",ids:[a.id],b:"gate",x:s.tx+o[0],y:s.ty+o[1]}),Ae("build"),an([]);break}case"way":Pt({c:"tech",id:bt,k:"age",path:n}),Sn.innerHTML="",Ae("tap");break;case"noway":Sn.innerHTML="";break;case"folk":lo(`<div class="folk"><b>${mn[dn()].name}</b>${qd(mn[dn()])}${T.me.path.map((s)=>`<span class="plus"><b>${En[s].name}:</b> ${En[s].info}</span>`).join("")}</div>`,"folk");break;case"build":{let s=n,r={...Oe[s],cost:hn(s,In(),T.me.walls)};if(T.me.age<r.age)dt(`${r.name} gibt es ab der ${Qt[r.age]}. Entwickle dein Rathaus weiter!`),Ae("warn");else if(!fi(r.cost))dt(co(r.cost)),Ae("warn");else Cg(s),Ae("tap");break}case"place":H1();break;case"noplace":xe=null,Un();break;case"train":{let s=n,r=ti(s,In()),a=bi(s,dn());if(T.me.age<a)dt(`Dafür brauchst du die ${Qt[a]}`),Ae("warn");else if(!fi(r))dt(co(r)),Ae("warn");else Pt({c:"train",id:bt,u:s}),Ae("tap");break}case"heroes":_g(),Ae("tap");break;case"hail":{let s=Xt(dn())[i];if(T.me.age<s.age){dt(`Dafür brauchst du die ${Qt[s.age]}`),Ae("warn");break}if(T.me.heroIn){dt(`Neuer Held in ${T.me.heroIn} Sekunden`),Ae("warn");break}if(ca()?.tier===i)break;if(!fi(vi(s))){dt(co(vi(s))),Ae("warn");break}let r=T.buildings.get(bt)?.t==="tc"?bt:[...T.buildings.values()].find((a)=>a.o===T.you&&a.t==="tc"&&a.prog>=1)?.id;if(r)Pt({c:"hero",id:r,n:i});Sn.innerHTML="",Ae("done");break}case"dove":{let s=[...T.units.values()].find((r)=>r.tier>=0&&T.stats[r.o]?.[10]>0);if(s)Ji(s.x,s.y);break}case"power":if(T.me.powerIn)dt(`Bereit in ${T.me.powerIn} Sekunden`),Ae("warn");else Pt({c:"power"});break;case"hero":{let s=ca();if(s)an([s.id]),Ji(s.x,s.y),Ae("tap");break}case"auto":Pt({c:"auto",id:bt,u:T.own.get(bt)?.auto?null:n}),Ae("tap");break;case"tech":{let s=Qd(n);if(s&&T.me.age<s.age)dt(`Dafür brauchst du die ${Qt[s.age]}`),Ae("warn");else if(s&&!fi(s.cost))dt(co(s.cost)),Ae("warn");else if(n==="age")D1(),Ae("tap");else Pt({c:"tech",id:bt,k:n}),Ae("tap");break}case"cancel":Pt({c:"cancel",id:bt,i});break;case"rally":Pt({c:"rallyRes",id:bt,r:T.own.get(bt)?.rallyRes===n?null:n}),Ae("tap");break;case"del":if(ia)Pt({c:"del",id:bt}),ia=!1;else ia=!0,Un(),setTimeout(()=>{ia=!1},3000);break;case"goal":wc=!0,kt("goal").innerHTML="";break;case"shouts":lo(ba.map((s,r)=>`<button data-a="shout:${r}">${ln(s)}</button>`).join(""),"shouts");break;case"shout":Ut?.send({t:"shout",i}),Yt.hidden=!0;break;case"menu":lo(`<button data-a="pause">${T.pause?"Weiterspielen":"Pause"}</button><button data-a="mute">${Lf()?"Ton einschalten":"Ton ausschalten"}</button><button data-a="full">Vollbild</button><button data-a="quality">Grafik: ${["einfach","mittel","hoch"][B.quality]}</button>${T.you>=0?'<button data-a="folk">Mein Volk</button>':""}<button data-a="help">So geht’s</button>${T.you>=0?'<button class="red" data-a="resign">Aufgeben</button>':'<button class="red" data-a="leave">Beenden</button>'}`,"menu");break;case"pause":Ut?.send({t:"pause"}),Yt.hidden=!0;break;case"mute":Nf(),Yt.hidden=!0;break;case"full":J0(),Yt.hidden=!0;break;case"quality":Ng=!1,B.setQuality((B.quality+2)%3),Yt.hidden=!0,Eo("menu");break;case"help":lo('<div style="padding:4px 6px;line-height:1.35">Tippen: auswählen oder Befehl geben<br>Doppelt tippen: zehn dieser Art in der Nähe, jeder weitere Tipp zehn mehr<br>Gruppe: Auswahl merken, links wieder abrufen<br>Halten und ziehen oder Rahmen-Knopf: Gruppe auswählen<br>Ziehen: Karte bewegen, zwei Finger: Zoom<br><br>Speere schlagen Reiter und Elefanten, Reiter schlagen Schützen, Schützen schlagen Fußsoldaten, Plänkler schlagen Schützen, Schwerter schlagen Speere. Rammböcke und Katapulte brechen Mauern.<br><br>Helden: im Rathaus ab der Griechenzeit. Ihre Aura wirkt von selbst, ihre Fähigkeit löst du mit dem Knopf aus.<br><br>Mauern: Dorfbewohner wählen, „Befestigung“, dann die Enden der Linie ziehen. Tippe auf eine fertige Mauer, um ein Tor einzusetzen oder alle Mauern auszubauen. Kämpfer in Turm oder Burg: auswählen, Gebäude antippen, dann „Besetzen“.<br><br>Du gewinnst, wenn alle gegnerischen Rathäuser fallen oder dein Weihnachtsbaum 2½ Minuten steht.</div>',"help");break;case"resign":lo('<button data-a="none2">Weiterspielen</button><button class="red" data-a="resign2">Ja, aufgeben</button>',"resign");break;case"resign2":Yt.hidden=!0,Pt({c:"resign"});break;case"none2":Yt.hidden=!0;break}}var K0="";function lo(e,t){if(!Yt.hidden&&K0===t&&t!=="menu"){Yt.hidden=!0;return}K0=t,Yt.innerHTML=e,Yt.hidden=!1}function J0(){if(!document.fullscreenElement&&matchMedia("(pointer: coarse)").matches)document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})}var fi=(e,t=1)=>T.me.food>=(e.food??0)*t&&T.me.wood>=(e.wood??0)*t&&T.me.gold>=(e.gold??0)*t;function co(e){let t=[];if(T.me.food<(e.food??0))t.push(`${e.food-T.me.food} Nahrung`);if(T.me.wood<(e.wood??0))t.push(`${e.wood-T.me.wood} Holz`);if(T.me.gold<(e.gold??0))t.push(`${e.gold-T.me.gold} Gold`);return`Es fehlen noch ${t.join(" und ")}`}var X1=(e)=>`<span class="c">${e.food?`<i class="f ${T.me.food<e.food?"no":""}">${e.food}</i>`:""}${e.wood?`<i class="w ${T.me.wood<e.wood?"no":""}">${e.wood}</i>`:""}${e.gold?`<i class="g ${T.me.gold<e.gold?"no":""}">${e.gold}</i>`:""}</span>`,ar=(e,t,n,i,s,r="",a="")=>`<button class="cookie ${s?"off":""} ${a}" data-a="${e}"><img src="${rn[t]??""}" alt=""><span class="n">${n}</span>${i?X1(i):r}</button>`;function Qd(e){let t=e==="age"?T.me.age-1:T.me[e],n=cn[e].levels[t];return n&&{...n,cost:rs(e,t,In())}}var j0={age:"age",tools:"villager",weapons:"sword",armor:"knight",walls:"walls",towers:"towers",plough:"farm",cart:"trader",arrows:"archer",horses:"scout",siege:"ram",medicine:"healer",castles:"castles",fire:"fire",volley:"volley",blaze:"blaze"},$1=(e)=>e.t==="wall"?ma[e.lvl]:e.t==="gate"?Cc[e.lvl]:e.t==="tower"?Ic[e.lvl]:e.t==="castle"?Io[e.lvl]:Oe[e.t].name,Ud='<button class="x" data-a="none" aria-label="Auswahl aufheben"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',ef=(e)=>[e.food&&`${e.food} Nahrung`,e.wood&&`${e.wood} Holz`,e.gold&&`${e.gold} Gold`].filter(Boolean).join(", ");function q1(){let e=es()[0],t=[...T.buildings.values()].filter((l)=>l.o===T.you&&l.t==="tc").sort((l,c)=>e?Math.hypot(l.x-e.x,l.y-e.y)-Math.hypot(c.x-e.x,c.y-e.y):0)[0];if(!t)return"";let{gates:n,walls:i}=No(t.x,t.y),s=i.filter(([l,c])=>T.tileFree(l,c)).length,r=n.filter(([l,c])=>wo("gate",l,c)&&!T.buildingAt(l+0.5,c+0.5)).length,a=hn("wall",In(),T.me.walls),o=hn("gate",In(),T.me.walls);return s+r?ef({wood:(a.wood??0)*s+(o.wood??0)*r,gold:(a.gold??0)*s+(o.gold??0)*r}):"steht schon"}var ha="",_o="",ur="",Q0="";function Un(){let e="",t=oa(),n=T.buildings.get(bt);if(xe?.t==="wall"){let s=mr(xe.x,xe.y,xe.x2,xe.y2).filter(([l,c])=>T.tileFree(l,c)),r=hn("wall",In(),T.me.walls),a=s.length,o={wood:(r.wood??0)*a,gold:(r.gold??0)*a};e=`<div class="head"><div class="sp"><h3>${ma[T.me.walls]} bauen</h3><p>Ziehe die Enden der Linie. Bäume und Gebäude schließen die Mauer mit ab.</p></div>${Ud.replace('data-a="none"','data-a="noplace"')}</div>
      <div class="confirm"><button class="plain" data-a="ring">Ring ums Dorf<small>${q1()}</small></button><button class="cta" data-a="place" ${a&&fi(r)?"":"disabled"}>${a} ${a===1?"Teil":"Teile"} bauen<small>${ef(o)}</small></button></div>`}else if(xe){let s=Oe[xe.t],r=wo(xe.t,xe.x,xe.y);e=`<div class="head"><div class="sp"><h3>${s.name} bauen</h3><p>${r?"Ziehe es an die richtige Stelle":"Hier ist kein Platz"}</p></div></div>
      <div class="confirm"><button class="plain" data-a="noplace">Abbrechen</button><button class="cta" data-a="place" ${r?"":"disabled"}>Hier bauen</button></div>`}else if(t.length){let s=new Map;for(let c of t)s.set(c.t,(s.get(c.t)??0)+1);let r=s.get("villager")??0,a=t.find((c)=>c.tier>=0),o=a&&Xt(dn())[a.tier],l=s.size===1?oe[t[0].t]:null;if(e=`<div class="head"><div class="who">${[...s].map(([c,h])=>`<span><img src="${a&&c===a.t?rn[`hero${a.tier+1}`]??"":rn[c]}" alt="${oe[c].name}">${h>1?`<b>${h}</b>`:""}</span>`).join("")}</div>
      <div class="sp"><h3>${l?o?o.name:pa(t[0].t,T.me.age):"Truppe"}</h3>${r===t.length?`<div class="tabs">${Rc.map((c,h)=>`<button class="${h===Hd?"on":""}" data-a="tab:${h}">${c.name}</button>`).join("")}</div>`:""}<p>${r===t.length?"":l?o?`${o.title}. ${Vn[o.aura].info}.`:l.info:o?`Angeführt von ${o.name}`:`${t.length} Figuren`}</p></div>
      <div class="acts">${o?`<button class="txt power ${T.me.powerIn?"":"on"}" data-a="power">${o.call}${T.me.powerIn?` ${T.me.powerIn}`:""}</button>`:""}${t.length>1?'<button class="txt" data-a="half">Hälfte</button>':""}${Ki.some((c)=>c.length===t.length&&t.every((h)=>c.includes(h.id)))?"":'<button class="txt" data-a="keep">Merken</button>'}${r<t.length?`<button class="txt ${t.every((c)=>ho.has(c.id))?"on":""}" data-a="hold">Halten</button><button class="txt" data-a="retreat">Rückzug</button>`:""}</div>${Ud}</div>`,o&&l)e+=`<p class="deed"><b>${o.call}:</b> ${o.power==="peace"?`${Xd(T.stats[T.you]?.[9]??0)} ${T.stats[T.you]?.[9]===3?"Die vierte Kerze: Überlebt Friederike danach eine Minute, hast du gewonnen":"40 Sekunden Frieden auf der ganzen Karte, alle Heere kehren heim. Mit der vierten Kerze gewinnst du"}`:br[o.power].info}</p>`;if(r)e+=`<div class="row">${Rc[r===t.length?Hd:0].list.map((c)=>{let h={...Oe[c],name:c==="wall"?ma[T.me.walls]:c==="gate"?Cc[T.me.walls]:c==="tower"?Ic[T.me.towers]:c==="castle"?Io[T.me.castles]:Oe[c].name,cost:hn(c,In(),T.me.walls)},u=T.me.age<h.age;return ar("build:"+c,c,h.name,u?null:h.cost,u||!fi(h.cost),u?`<span class="c">${Qt[h.age]}</span>`:"")}).join("")}</div>`}else if(n){let s=Oe[n.t],r=n.o===T.you,a=T.own.get(n.id);if(e=`<div class="head"><div class="who"><span><img src="${rn[n.t]}" alt=""></span></div><div class="sp"><h3>${$1(n)}${r?"":` von ${ln(T.players[n.o].name)}`}</h3><p>${n.prog<1?`Im Bau: ${Math.floor(n.prog*100)} %`:a?.held?`${a.held} von ${s.hold} Plätzen besetzt`:s.info}</p></div>
      <div class="acts">${r&&n.prog>=1&&s.hold&&bo.some((o)=>T.units.has(o))?'<button class="txt on" data-a="man">Besetzen</button>':""}
      ${r&&a?.held&&n.t!=="tc"?'<button class="txt" data-a="eject">Ausrücken</button>':""}
      ${r&&(n.t!=="tc"||n.prog<1)?`<button class="txt" data-a="del">${ia?"Wirklich?":n.prog<1?"Abbrechen":"Abreißen"}</button>`:""}</div>${Ud}</div>`,r&&n.prog>=1){let o=a?.queue??[],l="",c=Is(n.t,dn());for(let u of c){let d={cost:ti(u,In())},f=T.me.age<bi(u,dn());l+=ar("train:"+u,u,pa(u,T.me.age),f?null:d.cost,f||!fi(d.cost),`<span class="c">${Qt[bi(u,dn())]}</span>`)}if(n.t==="tc"){let u=ca(),d=`hero${(u?.tier??Math.max(0,Math.min(2,T.me.age-2)))+1}`,f=T.me.age<2;l+=ar("heroes",d,u?"Held wechseln":"Held rufen",null,f||T.me.heroIn>0,`<span class="c">${f?Qt[2]:T.me.heroIn?`in ${T.me.heroIn} s`:"11 zur Wahl"}</span>`)}for(let u of Object.keys(cn)){if(!cn[u].at.includes(n.t))continue;let d=Qd(u),f=[...T.own.values()].some((x)=>x.queue.some((m)=>m[0]===u));if(!d||f)continue;let g=u==="age"?Qt[T.me.age+1]:cn[u].names?.[T.me[u]]??`${cn[u].name}${cn[u].levels.length>1?` ${T.me[u]+1}`:""}`;l+=ar("tech:"+u,j0[u],g,T.me.age<d.age?null:d.cost,T.me.age<d.age||!fi(d.cost),`<span class="c">${Qt[d.age]}</span>`,u==="age"?"sel":"")}if(n.t==="wall")l=ar("gatehere","gate","Tor einsetzen",hn("gate",In(),T.me.walls),!fi(hn("gate",In(),T.me.walls)))+l;if(n.t==="market")for(let u of["food","wood"]){let d=Fo(T.me.rates[u],In()),f=ko(T.me.rates[u],In());l+=ar("sell:"+u,u,`${as} verkaufen`,null,T.me[u]<as,`<span class="c"><i class="g">+${d}</i></span>`)+ar("buy:"+u,u,`${as} kaufen`,{gold:f},T.me.gold<f)}if(l)e+=`<div class="row">${l}</div>`;let h=c[0];if(h||o.length)e+=`<div class="queue">${o.map((u,d)=>`<button data-a="cancel:${d}" aria-label="Abbrechen" style="--p:${d?0:u[1]}%"><img src="${rn[j0[u[0]]??u[0]]}" alt=""></button>`).join("")}
          ${h?`<div class="seg">${n.t==="tc"?`Neue zu: ${["food","wood","gold"].map((u)=>`<button class="${a?.rallyRes===u?"on":""}" data-a="rally:${u}"><img src="${rn[u]}" alt="${u}"></button>`).join("")}`:""}<button class="${a?.auto?"on":""}" data-a="auto:${h}" aria-label="Endlos ausbilden"><svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4M3 11V9a2 2 0 012-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 01-2 2H3"/></svg></button></div>`:""}</div>`}}if(e===ha)return;ha=e;let i=lc.querySelector(".row")?.scrollLeft??0;if(lc.innerHTML=e,lc.hidden=!e,kt("bottom").classList.toggle("sel",!!e),Kd++){let s=lc.querySelector(".row");if(s)s.scrollLeft=i}}function Pg(){if(lS())return;let e=T.me,t=`<span><img src="${rn.food}" alt="Nahrung">${e.food}</span><span><img src="${rn.wood}" alt="Holz">${e.wood}</span><span><img src="${rn.gold}" alt="Gold">${e.gold}</span><span class="${e.pop>=e.cap?"full":""}"><img src="${rn.villager}" alt="Einwohner">${e.pop}/${e.cap}</span>`;if(t!==ur)kt("res").innerHTML=ur=t;let n=0,i=0,s=0;for(let l of T.units.values())if(Fn(l)){if(l.t==="villager"){if(l.anim===0)n++;s++}else if(l.t!=="scout"&&l.t!=="trader")i++}let r=T.wonder&&T.buildings.has(T.wonder.o)?"":"",a=`<button class="${n?"":"dim"}" data-a="idle" aria-label="Untätige Dorfbewohner"><svg viewBox="0 0 24 24"><path d="M5 7h7l-7 8h7M14 4h5l-5 6h5"/></svg>${n?`<i>${n}</i>`:""}</button>
    <button data-a="farmers" aria-label="Alle Dorfbewohner auswählen"><img src="${rn.villager}" alt=""><i class="n">${s}</i></button>
    <button class="${i?"":"dim"}" data-a="army" aria-label="Armee auswählen"><img src="${rn.spear}" alt="">${i?`<i class="n">${i}</i>`:""}</button>
    ${ca()?`<button class="${T.me.powerIn?"":"ready"}" data-a="hero" aria-label="Zum Helden"><img src="${rn[`hero${ca().tier+1}`]??""}" alt="">${T.me.powerIn?`<i class="n">${T.me.powerIn}</i>`:""}</button>`:""}
    <button class="${ws?"on":""}" data-a="group" aria-label="Gruppe mit Rahmen auswählen"><svg viewBox="0 0 24 24"><path stroke-dasharray="3.2 3" d="M4 4h16v16H4z"/><path d="M9 13.5a3 3 0 106 0 3 3 0 10-6 0"/></svg></button>
    <button data-a="tc" aria-label="Zum Rathaus"><img src="${rn.tc}" alt=""></button>
    <button class="${e.bell?"on":""}" data-a="bell" aria-label="Alarmglocke: Dorfbewohner ins Rathaus"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg></button>${r}`;if(a!==_o)kt("quick").innerHTML=_o=a;let o=Ki.map((l,c)=>{let h=l.map((g)=>T.units.get(g)).filter((g)=>Fn(g)),u=new Map;if(!h.length)return"";for(let g of h)u.set(g.t,(u.get(g.t)??0)+1);let d=[...u].sort((g,x)=>x[1]-g[1])[0][0];return`<button class="${h.length===Kt.size&&h.every((g)=>Kt.has(g.id))?"on":""}" data-a="squad:${c}" aria-label="Gruppe ${c+1}"><img src="${rn[d]}" alt=""><i class="n">${h.length}</i></button>`}).join("");if(o!==Q0)kt("squads").innerHTML=Q0=o;Un(),Y1()}var ra=new Set,wc=!1,Wd=!1;function Y1(){let e=kt("goal"),t="",n=T.stats.findIndex((r)=>r[10]>0),i=xc();if(n>=0)t=`<span><b>Frieden auf Erden in ${T.stats[n][10]} s</b>${T.ally(n)?"Beschützt Friederike!":`Haltet Friederike von ${ln(T.players[n].name)} auf!`}</span>${Xd(T.stats[n][9])}<button data-a="dove">Hin</button>`;else if(i>0)t=`<span><b>Weltfrieden</b>Noch ${i} Sekunden</span>${Xd(Math.max(...T.stats.map((r)=>r[9]??0)))}`;else if(T.wonder){let r=[...T.buildings.values()].some((o)=>o.t==="wonder"&&o.o===T.wonder.o),a=Math.max(0,Math.ceil(_r-(T.tick-T.wonder.tick)/Ln));if(!r&&T.you>=0)T.wonder=null;else t=`${T.ally(T.wonder.o)?"Verteidigt euren Weihnachtsbaum":`Weihnachtsbaum von ${ln(T.players[T.wonder.o].name)}`}: noch ${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`}else if(T.pause)t='Pause <button data-a="pause">Weiter</button>';else if(!wc&&T.you>=0&&!Pn){let r=[...T.buildings.values()].filter((d)=>d.o===T.you),a=(d)=>r.some((f)=>f.t===d),o=0,l=0,c=0;for(let d of T.units.values())if(Fn(d)){if(d.t==="villager"){if(o++,!d.anim)l++}else if(d.t!=="scout")c++}if(c>=6)Wd=!0;let h=[[o>0&&l<3||ra.has("work"),"Tippe auf einen Dorfbewohner und dann auf die roten Beeren. Mehrere wählst du mit dem Rahmen-Knopf aus."],[o>6||[...T.own.values()].some((d)=>d.queue.length>0)||ra.has("train"),"Tippe auf dein Rathaus und bilde Dorfbewohner aus. Mehr Leute heißt mehr Vorräte."],[a("house"),"Wähle Dorfbewohner aus und baue ein Haus, sonst wird es zu eng."],[a("depot"),"Baue ein Lager direkt neben den Wald. Kurze Wege bringen viel mehr Holz."],[a("barracks")||a("range"),"Baue eine Kaserne für deine ersten Speerträger."],[T.me.age>1,"Sammle 400 Nahrung und führe dein Dorf im Rathaus in die Griechenzeit."],[T.me.age<2||a("smithy"),"Baue eine Schmiede und verbessere dort deine Werkzeuge."],[Wd,"Stelle eine Armee auf. Der Knopf mit dem Speer wählt alle Kämpfer aus."]];if(h[0][0])ra.add("work");if(h[1][0])ra.add("train");let u=h.find((d)=>!d[0]);if(u)t=`<span>${u[1]}</span><button data-a="goal">Aus</button>`}let s=T.peace-T.tick/Ln;if(s>0&&T.you>=0&&!Pn){let r=Math.ceil(s/5)*5,a=`Frieden noch ${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`;t=t?t.replace("<span>",`<span><small>${a}</small>`):a}if(e.dataset.h!==t)e.dataset.h=t,e.innerHTML=t,jn.classList.toggle("with-goal",!!t)}var mo=kt("mini"),Dt=mo.getContext("2d");function Z1(){let e=T.size,t=B.u.uFogOn.value<0.5;if(mo.width!==e*2)mo.width=mo.height=e*2;let n=Dt.createImageData(e,e),i=n.data;for(let s=0;s<e*e;s++){let r=t||T.explored[s],a=t||T.vis[s],o=T.nodeAt.get(s),l=214,c=226,h=243;if(T.terrain[s]==="1")l=120,c=180,h=215;else if(o)if(o.t===0)l=48,c=105,h=72;else if(o.t===1)l=226,c=50,h=70;else l=250,c=190,h=40;let u=r?a?1:0.6:0;i[s*4]=r?l*u:14,i[s*4+1]=r?c*u:26,i[s*4+2]=r?h*u:52,i[s*4+3]=255}K1(n).then((s)=>{Dt.imageSmoothingEnabled=!1,Dt.drawImage(s,0,0,e*2,e*2);for(let l of T.buildings.values()){Dt.fillStyle=gn[T.players[l.o].color];let c=l.t==="farm"?0:1;Dt.fillRect(l.tx*2-c,l.ty*2-c,l.size*2+c*2,l.size*2+c*2)}for(let l of T.units.values())Dt.fillStyle=gn[T.players[l.o].color],Dt.fillRect(l.x*2-1.5,l.y*2-1.5,3,3);for(let l of T.gifts.values())Dt.fillStyle="#fff",Dt.fillRect(l.x*2-3,l.y*2-3,6,6),Dt.fillStyle="#e0183a",Dt.fillRect(l.x*2-2,l.y*2-2,4,4);lr=lr.filter((l)=>B.time-l.t<4);for(let l of lr)Dt.strokeStyle=l.color,Dt.lineWidth=2.5,Dt.beginPath(),Dt.arc(l.x*2,l.y*2,(B.time-l.t)%1*24+2,0,7),Dt.stroke();let{clientWidth:r,clientHeight:a}=Tt,o=[[0,0],[r,0],[r,a],[0,a]].map(([l,c])=>B.ground(l,c));Dt.strokeStyle="#fff",Dt.lineWidth=2,Dt.beginPath(),o.forEach((l,c)=>c?Dt.lineTo(l.x*2,l.y*2):Dt.moveTo(l.x*2,l.y*2)),Dt.closePath(),Dt.stroke()})}var K1=(e)=>createImageBitmap(e),Lg=(e)=>{let t=kt("mapWrap").getBoundingClientRect(),n=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2,s=mo.clientWidth,r=Math.SQRT1_2,a=(n*r+i*r)/s+0.5,o=(-n*r+i*r)/s+0.5;if(a>-0.1&&o>-0.1&&a<1.1&&o<1.1)B.target.x=a*T.size,B.target.z=o*T.size};kt("mapWrap").addEventListener("pointerdown",(e)=>{kt("mapWrap").setPointerCapture(e.pointerId),Lg(e)});kt("mapWrap").addEventListener("pointermove",(e)=>{if(e.buttons)Lg(e)});var Fd=performance.now(),eg=0,tg=0,ng=0,ig=0,sg=0,kd=0,cc=0,Ng=!0;function J1(e,t,n){let i=Math.min(1,(t-e.at)/T.lag);if(e.x=e.sx+(e.tx-e.sx)*i,e.y=e.sy+(e.ty-e.sy)*i,!B.inView(e.x,e.y))return;let s=e.tdir-e.dir;s=Math.atan2(Math.sin(s),Math.cos(s)),e.dir+=s*Math.min(1,n*12);let r=e.anim===1,a=Jn(e.o);if(e.walk+=((r?1:0)-e.walk)*Math.min(1,n*10),r)e.phase+=n*T.mv*oe[e.t].speed*(e.t==="elephant"||e.t==="heroBeast"||e.t==="heroGiant"?1.9:oe[e.t].mounted?3.1:e.t==="ram"||e.t==="trader"?2.4:5.2);let o="idle",l=t/5200%1,c=t/1000+e.id*0.37;if(r)o=e.t==="villager"&&e.carry?["","carryF","carryW","carryG"][e.carry]:"walk",l=e.phase/6.2832;else if(e.anim>=2){o=e.anim===3&&T.buildingAt(e.x,e.y)?.t==="farm"?"farm":["","","chop","pick","mine","build","attack"][e.anim];let d=e.anim===6?oe[e.t].cd/T.mv:e.anim===3?3.2:1.35;l=c%d/d;let f=Math.floor(c/d+0.5);if(f!==e.beat){e.beat=f;let g=e.x+Math.cos(e.dir)*0.6,x=e.y+Math.sin(e.dir)*0.6;if(e.anim===2)B.burst(g,x,3,[0.5,0.36,0.22],0.7,0.5),Ms("chop",g,x);else if(e.anim===4)B.burst(g,x,3,[1,0.75,0.3],0.7,0.4),Ms("mine",g,x);else if(e.anim===5)B.burst(g,x,2,[0.6,0.55,0.48],0.6,0.4),Ms("build",g,x);else if(e.anim===6&&!oe[e.t].projectile)B.burst(g,x,3,[1,0.85,0.6],0.8,0.6),Ms("sword",g,x)}}if(B.hero=e.tier>=0?B.heroModel(T.players[e.o].faction,e.tier):"",!Ct&&(e.tier>=0||e.fx))eS(e,t);if(!Ct&&xc()>0)iS(e);if(e.tier>=0&&t<(Vd.get(e.id)??0))o="cheer",l=1-(Vd.get(e.id)-t)/1500;if(B.spartan=e.t==="spear"&&To(e.o)?e.id%3?1:2:0,B.spartan&&e.anim>8){if(o=["front","back","cheer","talk"][e.anim-9],l=e.anim===11?c/1.9%1:c/3.4%1,e.anim===11)l=(t/1000/1.9+e.id%5*0.02)%1}if(a){let u=B.party().beat,d=e.id%3;if(e.anim===7)o=e.t==="villager"?["build","chop","pick"][d]:"attack",l=u/2+d*0.17,e.dir+=n*(d?0.7:-1.1)*Math.sin(u*0.4+e.id);else if(e.anim===6&&e.t==="villager")o="chop";B.guest={c:Cn[(e.id+Math.floor(u/8))%6],hop:e.anim===7?0.24*Math.abs(Math.sin(u*Math.PI)):r?0.1*Math.abs(Math.sin(u*Math.PI)):0,dancing:e.anim===7,id:e.id,trip:e.anim===8?(t/4200+e.id*0.31)%1:-1}}let h=T.stats[e.o]?.[0]??1;if(Zt.body(e,h,o,l)||Zt.hides(e))return;if(B.unit(e.t,h,e.id,e.x,e.y,e.dir,T.players[e.o].color,o,l,Math.max(1,Math.ceil(e.hp/34)),T.players[e.o].faction),B.guest=null,B.spartan=0,B.hero="",e.burn)B.flame(e.x,B.height(e.x,e.y)+0.35,e.y,0.6,e.id,!1)}function To(e){return e>=0&&T.stats[e]?.[8]===1}var j1=["Fühl mal. Granit.","Ist das ein Achterpack?","Öl oder Schweiß?","Bei mir war Beintag. Einmal.","Hemden sind für Perser","Spann noch mal an!","Dein Schatten hat auch Bauchmuskeln","Nur schwarze Suppe, kein Zucker","Im Winter oben ohne? Natürlich.","Respekt, Bruder. Respekt."],rg=-9000000000,Od=-9000000000,ag=!1;function yc(e,t=!1){let n=performance.now();if(n-rg<2200)return;if(rg=n,kf(e,t&&n-Od>5000),t&&n-Od>5000)Od=n;for(let i of T.units.values())if(Qn.length<7&&i.t==="spear"&&To(i.o)&&i.anim!==12&&B.inView(i.x,i.y,-0.2)&&Math.random()<0.4&&!Qn.some((s)=>s.id===i.id))Ec(i.id,"Das ist Sparta!",1700,"loud")}function Q1(e){let t=!1;for(let n of T.units.values()){if(n.t!=="spear"||!To(n.o)||!B.inView(n.x,n.y,-0.2))continue;if(n.anim===11&&[...T.units.values()].some((i)=>i!==n&&i.anim===11&&Math.hypot(i.x-n.x,i.y-n.y)<1.2))t=!0;if(n.anim===12&&e>bc&&Qn.length<4&&!Qn.some((i)=>i.id===n.id))bc=e+1500+Math.random()*1500,Ec(n.id,Dg(j1),2900);if(n.anim===6&&Math.random()<0.002)yc(0.7)}if(t&&!ag)yc(0.75,!0);ag=t}var Vd=new Map,hc=new Map,Zi={rally:[1,0.55,0.2],shield:[0.45,0.7,1],arrows:[1,0.8,0.4],quake:[0.8,0.7,0.55],heal:[0.5,1,0.55],fear:[0.65,0.35,0.9],peace:[1,1,1],chaos:[1,0.3,0.8],riches:[1,0.82,0.25],word:[0.4,0.9,1],gadget:[0.75,0.75,0.8],flurry:[0.7,1,1],plan:[1,0.85,0.45]};function eS(e,t){if(e.tier>=0){let i=e.t==="heroGiant"||e.t==="heroBeast",s=(i?1.05:oe[e.t].mounted?0.85:0.62)+0.04*Math.sin(t/320);if(B.ring(e.x,e.y,s,"#ffc84a"),B.light(e.x,e.y,3.2,0.4),e.fx&1&&Math.random()<0.3)B.burst(e.x,e.y,1,Zi.rally,0.8,0.6);return}if(Math.random()>0.12)return;let n=e.fx&8?Zi.word:e.fx&32?Zi.chaos:e.fx&16?Zi.peace:e.fx&4?Zi.fear:e.fx&2?Zi.shield:Zi.rally;B.puff(e.x+(Math.random()-0.5)*0.6,B.height(e.x,e.y)+(e.fx&40?1.7:0.6),e.y+(Math.random()-0.5)*0.6,{vy:0.7,grow:-0.05,max:0.8,size:0.13,r:n[0],g:n[1],b:n[2],a:0.9})}function tS(e,t,n,i,s,r){let a=Zi[i],o=Xt(T.players[e].faction)[s],l=[...T.units.values()].find((c)=>c.o===e&&c.tier>=0);if(l)Vd.set(l.id,performance.now()+1500),Ec(l.id,r||`${o.call}!`,r?3600:2000,"loud");if(Ae("horn",Qi(t,n)),i==="quake"||i==="gadget")Ms("boom",t,n);if(i==="riches")Ae("gift",Qi(t,n));if(i==="heal"||i==="peace")Ae("bell",Qi(t,n));for(let c=1;c<=xr;c+=1.4)for(let h=0;h<7*c;h++){let u=h/(7*c)*6.283,d=t+Math.cos(u)*c*0.5,f=n+Math.sin(u)*c*0.5;if(h%2)B.puff(d,B.height(d,f)+0.3,f,{vx:Math.cos(u)*c*0.8,vz:Math.sin(u)*c*0.8,vy:0.4,max:1.1,size:i==="quake"?0.34:0.2,grow:0.25,r:a[0],g:a[1],b:a[2],a:0.6,lit:i!=="quake"})}if(i==="riches")for(let c=0;c<14;c++)B.burst(t+(Math.random()-0.5)*6,n+(Math.random()-0.5)*6,5,Zi.riches,1.2,2.4);if(i==="quake")navigator.vibrate?.(120)}function nS(){let e=new Set;if(At==="game"&&!Pn&&!Jn(T.you))for(let t of T.units.values()){if(t.tier<0||!B.inView(t.x,t.y,0))continue;e.add(t.id);let n=hc.get(t.id);if(!n)n=document.createElement("div"),n.className="plate",n.textContent=Xt(T.players[t.o].faction)[t.tier].name,n.style.color=Mg(t.o),jn.prepend(n),hc.set(t.id,n);let i=B.screen(t.x,t.t==="heroGiant"?4.6:t.t==="heroBeast"?3.9:oe[t.t].mounted?2.9:2.25,t.y);n.style.transform=`translate(${i.x.toFixed(0)}px, ${i.y.toFixed(0)}px) translate(-50%, -100%)`}for(let[t,n]of hc)if(!e.has(t))n.remove(),hc.delete(t)}var xc=()=>T.stats[0]?.[11]??0;function og(e,t){if(!xo(e,t))return;for(let n=1;n<=13;n+=1.5)for(let i=0;i<9+n*4;i++){let s=i/(9+n*4)*6.283+n,r=e+Math.cos(s)*n*0.4,a=t+Math.sin(s)*n*0.4;B.puff(r,B.height(r,a)+0.4,a,{vx:Math.cos(s)*n*0.75,vz:Math.sin(s)*n*0.75,vy:0.5,max:2.2,size:0.2,grow:0.12,r:1,g:0.93,b:0.7,a:0.6,lit:!0})}B.burst(e,t,40,[1,0.9,0.55],2.6,1.4)}function iS(e){if(oe[e.t].siege)return;let t=B.height(e.x,e.y),n=e.dir+0.5,i=e.x+Math.cos(n)*0.38,s=e.y+Math.sin(n)*0.38;if(B.flame(i,t+(oe[e.t].mounted?1.7:1.05),s,0.2,e.id,!1),e.id%2)B.light(e.x,e.y,2.2,0.34)}var Xd=(e)=>`<span class="wreath" role="img" aria-label="${e} von ${Nn.candles} Adventskerzen">${Array.from({length:Nn.candles},(t,n)=>`<i class="${n<e?"lit":""}"></i>`).join("")}</span>`,Qn=[],bc=0,Dg=(e)=>{let t=e.filter((n)=>!Qn.some((i)=>i.el.textContent===n));return t[Math.random()*t.length|0]};function Ec(e,t,n,i=""){if(At!=="game"||Pn)return;let s=document.createElement("div");s.className=`talk ${i}`,s.textContent=t,s.style.transform="translate(-999px, 0)",jn.append(s),Qn.push({el:s,id:e,until:performance.now()+n})}function sS(e){Qn=Qn.filter((t)=>{let n=T.units.get(t.id);if(!n||e>t.until)return t.el.remove(),!1;let i=B.screen(n.x,2,n.y),s=t.el.offsetWidth/2+6,r=Math.max(s,Math.min(Tt.clientWidth-s,i.x));return t.el.style.transform=`translate(${r.toFixed(0)}px, ${i.y.toFixed(0)}px) translate(-50%, -100%)`,!0})}function Jn(e){return e>=0&&(T.stats[e]?.[7]??0)>0}var rS=new Set(["menu","pause","mute","full","quality","help","resign","resign2","none2","shouts","shout","leave","again"]),lg=["Die hören dich nicht. Die Musik ist zu laut.","„Nur noch dieses eine Lied!“","Arbeiten? Heute? Hier?","Dein Befehl steht nicht auf der Gästeliste.","Der Türsteher sagt: Heute leider nicht.","Niemand weiß mehr, wer hier regiert.","Das Dorf hat gerade andere Pläne."],aS=["Welcher Tag ist heute?","Nur noch ein Lied!","Hat wer Kaugummi?","Kein Foto!","Ich liebe euch alle!","Die Wand atmet","Wer ist eigentlich Agamemnon?","Ich höre Farben","Wo ist die Garderobe?","Die wirkt gar nicht. Oh. Doch.","Montag komm ich nicht","Trink mal Wasser!","Das Rathaus vibriert so schön","Brauchen wir das Dach noch?","Ist das noch Dienstag?","Hier riecht es nach Nebel","Schwarz steht dir","Afterhour im Lager!","Mein Kiefer tanzt mit","Ernte? Welche Ernte?"],vc=!1,cg=0,$d=0;function tf(){if(performance.now()-cg<900)return;cg=performance.now(),dt(lg[Math.random()*lg.length|0],""),Ae("warn")}function Ug(){Uf(),$d=0;for(let e of Qn)e.el.remove();Qn=[],jn.classList.remove("rave")}function oS(e,t){let n=0,i=!1;for(let a=0;a<T.players.length;a++){if(!Jn(a))continue;i=!0;let o=B.party(),l=a===T.you;o.power=Math.max(0,Math.min(1,(T.stats[a][7]/10-1.5)*4));for(let c of T.buildings.values()){if(c.o!==a||c.prog<1||Zt.open)continue;if(c.t==="tc"){if(l)n=1;else if(xo(c.x,c.y))n=Math.max(n,Qi(c.x,c.y));if(B.inView(c.x,c.y,0.6))o.venue(c.x,c.y,c.size)}else if(c.size>1&&c.t!=="farm"&&c.t!=="gate"&&B.inView(c.x,c.y,0.3))o.annex(c.x,c.y,c.size,c.id)}n*=o.power>0?1:0}if(!i){if($d)Ug();return}$d+=t;let s=T.pause?(Wc(0),-1):n>0?Wc(n*1.5):-1,r=B.party();if(s>=0)r.beat=s;else if(!T.pause)r.beat+=t*2.2;if(e>bc&&!T.pause&&!Pn&&At==="game"){bc=e+700+Math.random()*900;let a=[...T.units.values()].filter((o)=>Jn(o.o)&&B.inView(o.x,o.y,-0.25)&&!Qn.some((l)=>l.id===o.id));if(a.length&&Qn.length<4)Ec(a[Math.random()*a.length|0].id,Dg(aS),2900)}}function lS(){let e=Jn(T.you);if(jn.classList.toggle("rave",e),!e)return!1;let t=0,n=0,i=0;for(let c of T.buildings.values())if(c.o===T.you&&c.t!=="wall")t+=c.hp,n++;for(let c of T.units.values())if(Fn(c))i++;let s=Math.max(0,is-T.stats[T.you][7]/10),r=n?Math.round(Math.min(100*s/is,t/n)):0,a=`<span>Gäste ${i}</span><span>Nüchtern 0</span><span>Dorf ${r} % ganz</span>`;if(a!==ur)kt("res").innerHTML=ur=a;let o=kt("goal"),l=T.pause?'Pause <button data-a="pause">Weiter</button>':'<b class="club">Club Winterhain</b><small>Geöffnet, bis alles einstürzt</small>';if(o.dataset.h!==l)o.dataset.h=l,o.innerHTML=l,jn.classList.add("with-goal");return!0}var nf=[],Bd=new Set;function Fg(){let e=T.forts(),t=T.size,n=[],i=new Set,s=(a,o,l)=>{let c=a>=0&&o>=0&&a<t?e.get(o*t+a):void 0;return c&&T.players[c.o].team===T.players[l].team?c:void 0};for(let a of e.values()){if(i.has(a.id))continue;i.add(a.id);let o=`w${a.lvl+1}_`;if(a.t==="gate"){let v=(R)=>R.filter(([P,I])=>s(P,I,a.o)),_=v([[a.tx-1,a.ty],[a.tx-1,a.ty+1],[a.tx+2,a.ty],[a.tx+2,a.ty+1]]),E=v([[a.tx,a.ty-1],[a.tx+1,a.ty-1],[a.tx,a.ty+2],[a.tx+1,a.ty+2]]),A=_.length>=E.length,y=A?_.map((R)=>R[1]):E.map((R)=>R[0]),M=y.length?y.reduce((R,P)=>R+P,0)/y.length+0.5:A?a.y:a.x;n.push({model:o+"gate",gate:a,x:A?a.x:M,y:A?M:a.y,ry:A?0:Math.PI/2,len:1,b:a});continue}let l=(v,_)=>s(a.tx+v,a.ty+_,a.o),c=l(1,0),h=l(-1,0),u=l(0,-1),d=l(0,1),f=!u&&!c&&l(1,-1),g=!d&&!c&&l(1,1),x=!d&&!h&&l(-1,1),m=!u&&!h&&l(-1,-1),p=(v,_,E)=>n.push({model:o+"wall",gate:null,x:a.x+v/2,y:a.y+_/2,ry:E,len:Math.hypot(v,_),b:a});if(c)p(1,0,0);if(d)p(0,1,Math.PI/2);if(g)p(1,1,-Math.PI/4);if(x)p(-1,1,Math.PI/4);if(h?.t==="gate")p(-1,0,0);if(u?.t==="gate")p(0,-1,Math.PI/2);if(!(c&&h&&!u&&!d||u&&d&&!c&&!h||f&&x&&!m&&!g||m&&g&&!f&&!x)||(a.tx+a.ty)%7===0)n.push({model:o+"post",gate:null,x:a.x,y:a.y,ry:0,len:1,b:a})}nf=n;let r=T.buildings.size;for(let a of T.buildings.keys())r=r*31+a|0;if(r!==hg)hg=r,B.shade(T.buildings.values())}var hg=0;function kg(e){if(requestAnimationFrame(kg),Zt.open&&e-Fd<30)return;let t=(e-Fd)/1000,n=Math.min(0.1,t);if(Fd=e,sf(e,n),Ng&&(At==="game"||Zt.open)&&!document.hidden&&t<0.5){if(kd+=t,cc++,cc>=90){let i=cc/kd;if(Zt.open){if(i<14&&B.quality===0)Ut?.send({t:"eyes",on:!1}),Zt.close();else if(i<22&&B.quality>0)B.setQuality(B.quality-1)}else if(i<28&&B.quality>0)B.setQuality(B.quality-1);kd=cc=0}}}function sf(e,t){if(!T.size||At==="tv"&&!Zt.open&&!(Pn&&!T.units.size&&kt("tv").hidden))return;let n=B.target,i=Ct?316:Jn(T.you)||xc()?462:T.tick/10;if(B.dim=!Ct&&Jn(T.you)?0.42:1,B.clock=Math.abs(B.clock-i)>2?i:B.clock+(Ct||T.pause?0:t),Ct){let r=T.starts[0],a=e/14000;if(n.x=r.x+Math.cos(a)*3.5+(Tt.clientWidth>700?-4:0),n.z=r.y+Math.sin(a)*3.5+(Tt.clientWidth>700?4:Tt.clientHeight>Tt.clientWidth?5:0),Tt.clientWidth<=700)n.x+=5}else if(!Zt.open&&!pi.size){if(Math.abs(Gn.x)+Math.abs(Gn.y)>0.002){n.x+=Gn.x,n.z+=Gn.y;let o=Math.pow(0.02,t);Gn.x*=o,Gn.y*=o}let r=(di.has("arrowright")||di.has("d")?1:0)-(di.has("arrowleft")||di.has("a")?1:0),a=(di.has("arrowdown")||di.has("s")?1:0)-(di.has("arrowup")||di.has("w")?1:0);if(r||a){let o=B.dist*t*0.8;n.x+=(r+a)*o,n.z+=(a-r)*o}}if(e-eg>700){eg=e;for(let r of T.units.values())if(r.anim===1)B.tread(r.x,r.y,0.8,5);for(let r of T.buildings.values())if(r.t!=="wonder"&&r.t!=="wall")B.tread(r.x,r.y,r.size*0.92,r.t==="farm"?190:175);B.wearChanged()}if(e-tg>250){tg=e,Bd.clear();for(let r of T.buildings.values())if(r.t==="gate"&&r.prog>=1){for(let a of T.units.values())if(Math.abs(a.x-r.x)<2.2&&Math.abs(a.y-r.y)<2.2&&T.players[a.o].team===T.players[r.o].team){Bd.add(r.id);break}}}if(e-ng>200){if(ng=e,!T.all)T.look()}if(B.updateFog(T.vis,T.explored,t,T.all||B.u.uFogOn.value<0.5),Zt.frame(e,t),B.beginFrame(),!Ct)oS(e,t),Q1(e),sS(e),nS();B.doves(!Ct&&!Zt.open&&(xc()>0||T.stats.some((r)=>r[10]>0)),t);for(let r of T.units.values()){J1(r,e,t);let a=Kt.has(r.id);if(a)B.ring(r.x,r.y,r.t==="heroGiant"?1.2:r.t==="heroBeast"?1.15:oe[r.t].siege||r.t==="elephant"||r.t==="trader"?0.8:oe[r.t].mounted?0.66:r.t==="villager"?0.4:0.56,"#ffe2a8");if(!Ct&&!Zt.open&&(a||r.tier>=0||r.hurt&&e-r.hurt<4000)&&r.hp<100)B.bar(r.x,r.t==="heroGiant"?4.3:r.t==="heroBeast"?3.6:r.t==="elephant"?2.9:oe[r.t].mounted?2.1:1.65,r.y,0.9,r.hp/100,T.ally(r.o)?0:1)}for(let r of T.buildings.values()){if(r.t!=="wall"&&r.t!=="gate"&&B.inView(r.x,r.y,0.25))B.building(r.t,r.age,r.tx,r.ty,T.players[r.o].color,r.prog,r.id,r.lvl,T.players[r.o].faction);if(r.id===bt)B.ring(r.x,r.y,r.size*0.74,r.o===T.you?"#ffffff":"#ff8a7a");if(!Ct&&!Zt.open&&r.prog<1)B.bar(r.x,r.t==="wall"?1.4:2.6,r.y,r.t==="wall"?0.7:1.6,r.prog,2);else if(!Ct&&!Zt.open&&!Jn(r.o)&&r.hp<100&&(r.id===bt||r.hurt&&e-r.hurt<6000))B.bar(r.x,r.t==="tc"?4.6:r.t==="wall"?2.1:2.8,r.y,r.t==="wall"?0.9:2,r.hp/100,T.ally(r.o)?0:1);if(r.prog>=1&&Math.hypot(r.x-n.x,r.y-n.z)<B.dist){let a=B.height(r.x,r.y);if(r.t==="house"&&Math.random()<t*1.6)B.smoke(r.x,a+1.5,r.y);if(r.t==="tc"&&Math.random()<t*2.2)B.smoke(r.x,a+2.8,r.y);if(r.t==="smithy"&&Math.random()<t*3)B.smoke(r.x-0.3,a+1.75,r.y-0.3,!0);if(r.t==="workshop"&&Math.random()<t*1.6)B.smoke(r.x,a+1.7,r.y,!0);if(r.burn||r.hp<55&&r.t!=="farm")B.burning(r.x,r.y,r.size,Eg[r.t]||0.4,r.id,r.burn?1:(55-r.hp)/55,r.t!=="wall")}}for(let r of nf)if(B.inView(r.x,r.y,0.1))B.rampart(r.gate&&Bd.has(r.gate.id)?r.model+"_open":r.model,r.x,r.y,r.ry,r.len,T.players[r.b.o].color,r.b.prog,T.players[r.b.o].faction);for(let r of T.gifts.values())B.present(r.x,r.y,r.id);let s=T.own.get(bt);if(s?.rally){let[r,a]=s.rally;B.ring(r,a,0.35+Math.sin(B.time*5)*0.06,"#ffd05a")}fc=fc.filter((r)=>B.time-r.t<0.55);for(let r of fc)B.ring(r.x,r.y,0.75-(B.time-r.t)*1.1,r.color);if(xe?.t==="wall"){for(let[r,a]of mr(xe.x,xe.y,xe.x2,xe.y2))B.tile(r+0.5,a+0.5,T.tileFree(r,a)?"#7be08a":"#d8cba8");for(let[r,a]of[[xe.x,xe.y],[xe.x2,xe.y2]])B.ring(r+0.5,a+0.5,0.8+Math.sin(B.time*5)*0.08,"#ffd05a")}else if(xe){let r=Oe[xe.t].size;for(let a=0;a<r;a++)for(let o=0;o<r;o++)B.tile(xe.x+o+0.5,xe.y+a+0.5,T.tileFree(xe.x+o,xe.y+a)||xe.t==="gate"&&Rg(xe.x+o,xe.y+a)?"#7be08a":"#ff4a3d");B.building(xe.t,T.me.age,xe.x,xe.y,T.players[T.you].color,1,1,xe.t==="tower"?T.me.towers:xe.t==="castle"?T.me.castles:T.me.walls,dn())}if(or.shift()?.(),B.render(t),At==="game"&&!jn.hidden){if(e-ig>220)ig=e,Pg();if(e-sg>330)sg=e,Z1()}}new ResizeObserver(()=>{B.resize(),B.placeCamera()}).observe(Tt);Tt.addEventListener("webglcontextlost",(e)=>{e.preventDefault(),location.reload()});async function cS(){if(la)B.setQuality(1);else B.resize();try{ji=location.protocol.startsWith("http")&&(await fetch("/health",{signal:AbortSignal.timeout(2500)})).ok}catch{ji=!1}Sn.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Welt wird geladen</p><div class="load"><i id="bar"></i></div></div>';try{let e=[0,0],t=(i)=>(s)=>{e[i]=s;let r=document.getElementById("bar");if(r)r.style.width=`${(e[0]+e[1])*50}%`},[n]=await Promise.all([ao("world/","models",la,_c(),t(0)).then((i)=>(B.setAssets(i),i)),new Promise((i)=>setTimeout(i,0)).then(()=>Mo(xg,t(1)))])}catch(e){console.error(e),Sn.innerHTML='<div class="start"><h1>Winterreich</h1><p class="lead">Die Spielwelt konnte nicht geladen werden. Prüfe die WLAN-Verbindung zum Host-Handy.</p><button class="cta" onclick="location.reload()">Neu laden</button></div>';return}if(bg(),aa)B.setQuality(Math.min(1,B.quality));if(aa)sf(performance.now(),0.016);if(ji&&aa)uo(mi||bd(),!0);else if(ji&&mi&&hr)uo(mi);else mg();requestAnimationFrame(kg)}cS();Object.assign(window,{wr:{heroes:Xt,S:T,scene:B,eyes:Zt,ensure:Mo,extra:()=>Promise.all([gi.get(Yi),...[...gi].filter(([e])=>e>=oo).map(([,e])=>e)]),sel:Kt,select:an,act:Eo,tap:Ag,step:sf,send:Pt,get link(){return Ut},get mode(){return At}}});
