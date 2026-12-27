var hs=10,Ni=0.1,us=80,$s=6,jt={villager:{name:"Dorfbewohner",info:"Sammelt Rohstoffe und baut",cost:{food:50},time:8,hp:35,atk:3,cd:1.4,range:0,speed:2.1,sight:7,armor:0,pierce:0,age:1,pop:1,military:!1,bonus:{building:0.4}},scout:{name:"Späher",info:"Schnell, erkundet die Karte",cost:{food:60},time:9,hp:60,atk:4,cd:1.4,range:0,speed:3.9,sight:11,armor:0,pierce:2,age:1,pop:1,military:!0,bonus:{building:0.2}},spear:{name:"Speerträger",info:"Stark gegen Ritter",cost:{food:40,wood:25},time:9,hp:60,atk:6,cd:1.3,range:0.35,speed:2.1,sight:8,armor:1,pierce:0,age:1,pop:1,military:!0,bonus:{knight:3,scout:2.5,building:0.6}},archer:{name:"Bogenschütze",info:"Stark gegen Speerträger",cost:{wood:35,gold:30},time:10,hp:38,atk:6,cd:1.5,range:5.5,speed:2.1,sight:9,armor:0,pierce:0,age:1,pop:1,military:!0,projectile:"arrow",bonus:{spear:1.5,building:0.25}},knight:{name:"Ritter",info:"Stark gegen Bogenschützen",cost:{food:60,gold:65},time:14,hp:120,atk:11,cd:1.5,range:0,speed:3.2,sight:8,armor:2,pierce:3,age:2,pop:1,military:!0,bonus:{archer:1.3,catapult:1.8,building:0.5}},catapult:{name:"Schneeballkatapult",info:"Zertrümmert Gebäude",cost:{wood:160,gold:110},time:22,hp:80,atk:26,cd:4,range:8,speed:1.4,sight:10,armor:0,pierce:5,age:3,pop:2,military:!0,projectile:"boulder",splash:1.4,bonus:{building:3.2}}},Xt={tc:{name:"Rathaus",info:"Bildet Dorfbewohner aus. Fällt dein letztes Rathaus, bist du raus.",cost:{wood:300,gold:150},time:60,hp:1600,size:4,age:2,sight:11,pop:10,trains:["villager","scout"],drop:!0,atk:6,range:7.5},house:{name:"Haus",info:"Platz für 8 weitere Leute",cost:{wood:40},time:12,hp:350,size:2,age:1,sight:5,pop:8},depot:{name:"Lager",info:"Abgabestelle. Neben Wald oder Gold bauen!",cost:{wood:70},time:12,hp:400,size:2,age:1,sight:6,drop:!0},farm:{name:"Feld",info:"Unendlich Nahrung für einen Dorfbewohner",cost:{wood:50},time:8,hp:150,size:2,age:1,sight:3,walkable:!0},barracks:{name:"Kaserne",info:"Bildet Speerträger aus",cost:{wood:130},time:22,hp:800,size:3,age:1,sight:7,trains:["spear"]},range:{name:"Schießstand",info:"Bildet Bogenschützen aus",cost:{wood:140},time:22,hp:750,size:3,age:1,sight:7,trains:["archer"]},stable:{name:"Stall",info:"Bildet Ritter aus",cost:{wood:150},time:24,hp:800,size:3,age:2,sight:7,trains:["knight"]},workshop:{name:"Werkstatt",info:"Baut Schneeballkatapulte",cost:{wood:200,gold:60},time:28,hp:800,size:3,age:3,sight:7,trains:["catapult"]},smithy:{name:"Schmiede",info:"Bessere Waffen, Rüstung und Werkzeuge",cost:{wood:120},time:20,hp:700,size:2,age:1,sight:6},tower:{name:"Wachturm",info:"Schießt auf Feinde",cost:{wood:90,gold:60},time:26,hp:700,size:1,age:2,sight:11,atk:9,range:7.5},wonder:{name:"Weihnachtsbaum",info:"Steht er 2½ Minuten, hast du gewonnen!",cost:{food:600,wood:700,gold:600},time:90,hp:2200,size:4,age:3,sight:12}},Xh=["house","depot","farm","barracks","range","smithy","stable","tower","tc","workshop","wonder"],pi={tree:{name:"Tanne",kind:"wood",amount:100},bush:{name:"Beerenstrauch",kind:"food",amount:200},mine:{name:"Goldader",kind:"gold",amount:700}},Do={food:0.95,wood:0.85,gold:0.8,farm:0.72},$r=10,Kn=["","Dorfzeit","Ritterzeit","Kaiserzeit"],dn={age:{name:"Zeitalter",info:"Schaltet neue Gebäude und Einheiten frei",at:"tc",levels:[{cost:{food:400},time:30,age:1},{cost:{food:700,gold:350},time:40,age:2}]},tools:{name:"Werkzeuge",info:"Dorfbewohner sammeln 20 % schneller",at:"smithy",levels:[{cost:{food:100,wood:80},time:20,age:1},{cost:{food:200,gold:120},time:30,age:2}]},weapons:{name:"Waffen",info:"Alle Kämpfer machen mehr Schaden",at:"smithy",levels:[{cost:{food:120,gold:60},time:25,age:1},{cost:{food:250,gold:180},time:35,age:2}]},armor:{name:"Rüstung",info:"Alle Kämpfer halten mehr aus",at:"smithy",levels:[{cost:{food:120,wood:80},time:25,age:1},{cost:{food:250,gold:150},time:35,age:2}]}},Zr=150,qh=150,Yh=110,$h=90,mi=["#d8313f","#2f6fe0","#f2b01e","#8b45c9","#19a08a","#f07a24"];var Zs=["Ho ho ho!","Hilfe, ich werde angegriffen!","Angriff!","Wer will Frieden?","Das Geschenk gehört mir!","Gleich gibt's Schneebälle!"],Zh=["","Leicht","Mittel","Schwer"];var Be=null,ds,Uo,jn=!1;try{jn=localStorage.getItem("wr-mute")==="1"}catch{}var Jh={};function Fo(){if(Be){if(Be.state==="suspended")Be.resume();return}try{Be=new AudioContext,ds=Be.createGain(),ds.gain.value=jn?0:0.5,ds.connect(Be.destination),Uo=Be.createBuffer(1,Be.sampleRate,Be.sampleRate);let t=Uo.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}catch{Be=null}}var Kh=()=>jn;function jh(){if(jn=!jn,Be)ds.gain.value=jn?0:0.5;try{localStorage.setItem("wr-mute",jn?"1":"0")}catch{}return jn}function Oe(t,e,n,i,s="sine",r=t){let a=Be.createOscillator(),o=Be.createGain();a.type=s,a.frequency.setValueAtTime(t,e),a.frequency.exponentialRampToValueAtTime(Math.max(20,r),e+n),o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(i,e+0.008),o.gain.exponentialRampToValueAtTime(0.0008,e+n),a.connect(o).connect(ds),a.start(e),a.stop(e+n+0.02)}function Di(t,e,n,i,s=1){let r=Be.createBufferSource(),a=Be.createBiquadFilter(),o=Be.createGain();r.buffer=Uo,a.type="bandpass",a.frequency.value=i,a.Q.value=s,o.gain.setValueAtTime(n,t),o.gain.exponentialRampToValueAtTime(0.0008,t+e),r.connect(a).connect(o).connect(ds),r.start(t,Math.random()*0.5,e+0.02)}function Ui(t,e,n,i=1.2){Oe(t,e,i,n),Oe(t*2.76,e,i*0.4,n*0.35),Oe(t*5.4,e,i*0.15,n*0.2)}var wp={C:261.6,D:293.7,E:329.6,F:349.2,G:392,A:440,B:466.2,c:523.3,d:587.3},Tp=[["C",1],["F",0.75],["F",0.25],["F",1.5],["G",0.5],["A",0.75],["A",0.25],["A",1.5],["A",0.5],["G",0.5],["A",0.5],["B",1],["E",1],["G",1],["F",1.5]],Ep={chop:0.13,mine:0.16,build:0.15,sword:0.09,arrow:0.08,die:0.12,boom:0.15};function $t(t,e=1){if(!Be||jn||e<0.03||Be.state!=="running")return;let n=Be.currentTime+0.005;if(n-(Jh[t]??-9)<(Ep[t]??0.03))return;Jh[t]=n;let i=0.92+Math.random()*0.16;switch(t){case"tap":Oe(620,n,0.05,0.12,"triangle");break;case"order":Oe(420,n,0.07,0.14,"triangle",560);break;case"chop":Di(n,0.07,0.35*e,900*i,2),Oe(170*i,n,0.08,0.22*e,"triangle",90);break;case"mine":Oe(1500*i,n,0.12,0.09*e,"triangle",1350),Di(n,0.04,0.2*e,3200,3);break;case"build":Oe(260*i,n,0.07,0.22*e,"square",140),Di(n,0.04,0.2*e,1500,2);break;case"sword":Di(n,0.09,0.26*e,4200*i,5),Oe(2100*i,n,0.13,0.06*e,"sawtooth",1700);break;case"arrow":Di(n,0.14,0.16*e,2600*i,1.4);break;case"boom":Di(n,0.35,0.6*e,260,0.8),Oe(110,n,0.35,0.5*e,"sine",38);break;case"fall":Di(n,0.9,0.7*e,420,0.6),Oe(90,n,0.7,0.5*e,"sine",32);break;case"die":Oe(300*i,n,0.2,0.12*e,"triangle",120);break;case"done":Ui(784,n,0.12,0.6),Ui(1047,n+0.1,0.12,0.8);break;case"age":[392,523,659,784].forEach((s,r)=>{Oe(s,n+r*0.16,r===3?0.9:0.24,0.16,"sawtooth"),Oe(s/2,n+r*0.16,r===3?0.9:0.24,0.14,"triangle")});break;case"alarm":for(let s of[0,1])Oe(330,n+s*0.34,0.28,0.16,"sawtooth",350),Oe(247,n+s*0.34,0.28,0.12,"sawtooth");break;case"sleigh":for(let s=0;s<18;s++){let r=n+s*0.13;Ui(2300+s%2*330,r,0.05*(s<9?s/9+0.2:2-s/9+0.2),0.2)}break;case"gift":[659,784,988,1319].forEach((s,r)=>Ui(s,n+r*0.08,0.13,0.7));break;case"bell":for(let s=0;s<3;s++)Ui(440,n+s*0.32,0.22,1);break;case"warn":Oe(210,n,0.13,0.16,"square",170);break;case"win":[523,659,784,1047,784,1047].forEach((s,r)=>{Ui(s,n+r*0.17,0.18,1.1),Oe(s/2,n+r*0.17,0.3,0.1,"sawtooth")});break;case"lose":[392,349,311,262].forEach((s,r)=>Oe(s,n+r*0.3,0.45,0.16,"triangle"));break;case"tune":{let s=n+0.1;for(let[r,a]of Tp)Ui(wp[r]*2,s,0.09,1.3),s+=a*0.52;break}}}var Js={1:{every:30,vils:20,firstRaid:420,army:8,grow:3,wonder:!1,idle:0.55},2:{every:14,vils:30,firstRaid:330,army:10,grow:6,wonder:!0,idle:0.1},3:{every:6,vils:42,firstRaid:260,army:11,grow:9,wonder:!0,idle:0}};class Jr{g;i;level;wave=0;raiding=!1;raidStart=0;target=-1;bellAt=0;scoutLeg=0;constructor(t,e,n){this.g=t;this.i=e;this.level=n}step(){let t=Js[this.level],e=this.g,n=e.players[this.i];if(!n.alive||e.winner>=0||(e.tick+this.i*3)%t.every!==0)return;let i=e.units.filter((l)=>l.o===this.i),s=i.filter((l)=>l.t==="villager"&&!l.inside),r=i.filter((l)=>jt[l.t].military&&l.t!=="scout"),a=e.buildings.filter((l)=>l.o===this.i),o=a.find((l)=>l.t==="tc"&&l.prog>=1);if(!o)return;this.economy(n,s,a,o,t.vils),this.build(n,s,a,o),this.train(n,s,r,a,t.vils),this.war(n,r,a,o,t),this.scout(i),this.gifts(r)}count(t,e,n=!1){return t.filter((i)=>i.t===e&&(!n||i.prog>=1)).length}economy(t,e,n,i,s){let r=this.g;r.countWorkers();let a={food:0,wood:0,gold:0};for(let u of e)if(u.order==="gather"&&u.job)a[u.job]++;let l={...t.age===1?{food:0.52,wood:0.38,gold:0.1}:t.age===2?{food:0.45,wood:0.27,gold:0.28}:{food:0.4,wood:0.27,gold:0.33}};for(let u of["food","wood","gold"])if(t[u]>550)l[u]*=0.45;let c=()=>{let u="food",h=-1e9;for(let d of["food","wood","gold"]){let f=l[d]*(e.length+1)-a[d]-Math.max(0,t[d]-500)/120;if(f>h)h=f,u=d}return u};for(let u of e){if(u.order!=="idle")continue;let h=n.find((f)=>f.prog<1&&f.workers+f.builders<2);if(h){r.command(this.i,{c:"target",ids:[u.id],id:h.id});continue}let d=c();if(a[d]++,!r.assignJob(u,d))r.assignJob(u,d==="wood"?"food":"wood")}if(r.tick%40<Js[this.level].every){let u=c(),h=["food","wood","gold"].filter((d)=>d!==u).sort((d,f)=>a[f]-l[f]*e.length-(a[d]-l[d]*e.length))[0];if(a[h]>l[h]*e.length+2){let d=e.find((f)=>f.job===h&&f.order==="gather"&&f.carry<2);if(d)r.assignJob(d,u)}}}place(t,e,n,i,s,r=1){let a=this.g,o=Xt[t],l=a.players[this.i];if(l.age<o.age||!a.canPay(l,o.cost))return!1;let c=a.map.size,u=null,h=1e9;for(let x=Math.floor(e.y-s);x<=e.y+s;x++)for(let y=Math.floor(e.x-s);y<=e.x+s;y++){let m=y+o.size/2,g=x+o.size/2,T=Math.hypot(m-e.x,g-e.y);if(T<i||T>s||T+(y*7+x*13)%5*0.4>=h||!a.canPlace(this.i,t,y,x))continue;let E=!0;if(t!=="farm")for(let v=x-1;E&&v<=x+o.size;v++)for(let S=y-1;S<=y+o.size;S++){let w=a.occ[v*c+S];if(w&&(t!=="depot"||a.building(w))){E=!1;break}}if(!E)continue;h=T+(y*7+x*13)%5*0.4,u={x:y,y:x}}if(!u)return!1;let d=u,f=n.filter((x)=>x.order!=="build").sort((x,y)=>Math.hypot(x.x-d.x,x.y-d.y)-Math.hypot(y.x-d.x,y.y-d.y)).slice(0,r);if(!f.length)return!1;return a.command(this.i,{c:"place",ids:f.map((x)=>x.id),b:t,x:d.x,y:d.y}),!0}build(t,e,n,i){let s=this.g,r=n.filter((h)=>h.prog<1);for(let h of r)if(!s.units.some((d)=>d.o===this.i&&d.order==="build"&&d.target===h.id)){let d=e.filter((f)=>f.order!=="build").sort((f,x)=>Math.hypot(f.x-h.x,f.y-h.y)-Math.hypot(x.x-h.x,x.y-h.y))[0];if(d)s.command(this.i,{c:"target",ids:[d.id],id:h.id})}if(r.length>=3)return;let a=(h)=>this.count(n,h)>0,o=r.some((h)=>h.t==="house")?8:0;if(t.cap+o<us&&t.pop+4+Math.floor(t.pop/10)>t.cap+o){if(this.place("house",i,e,5,13))return}for(let h of["wood","gold","food"]){let d=e.filter((y)=>y.job===h&&y.order==="gather");if(d.length<3)continue;let x=d.map((y)=>s.node(y.target)).filter((y)=>!!y).filter((y)=>!n.some((m)=>Xt[m.t].drop&&Math.hypot(m.x-y.x,m.y-y.y)<5.5+m.size/2));if(x.length>=3){if(this.place("depot",x[0],e,0,4.5))return}}let l=s.nodes.filter((h)=>pi[h.t].kind==="food"&&Math.hypot(h.x-i.x,h.y-i.y)<17).reduce((h,d)=>h+d.amt,0),c=e.filter((h)=>h.job==="food").length,u=this.count(n,"farm");if(l<700&&u<Math.min(16,c+1)&&r.filter((h)=>h.t==="farm").length<2){if(this.place("farm",i,e,3,9))return}if(t.pop>=12&&!a("barracks")){this.place("barracks",i,e,6,14,2);return}if(t.pop>=18&&!a("range")){this.place("range",i,e,6,15,2);return}if(t.pop>=22&&!a("smithy")){this.place("smithy",i,e,6,15);return}if(t.age>=2){if(!a("stable")){this.place("stable",i,e,6,16,2);return}let h=s.map.size/2,d=Math.atan2(h-i.y,h-i.x);if(this.count(n,"tower")<(this.level===1?1:2)&&t.wood>200){if(this.place("tower",{x:i.x+Math.cos(d)*9,y:i.y+Math.sin(d)*9},e,0,5))return}if(t.wood>450&&this.count(n,"barracks")<2){if(this.place("barracks",i,e,6,17,2))return}if(t.wood>450&&this.count(n,"stable")<2&&this.level>1){if(this.place("stable",i,e,6,17,2))return}}if(t.age>=3){if(!a("workshop")){this.place("workshop",i,e,6,17,2);return}if(Js[this.level].wonder&&!a("wonder")&&s.time>960)this.place("wonder",i,e,6,16,6)}}train(t,e,n,i,s){let r=this.g;if(Js[this.level].idle&&(r.tick*7+this.i*13)%100<Js[this.level].idle*100)return;let a=r.units.filter((c)=>c.o===this.i&&c.t==="villager").length,o=t.age===1?this.level===3?20:17:26,l=t.age<3&&a>=o&&!r.researching(this.i,"age")&&(n.length>=4||t.age===1);for(let c of i){if(c.prog<1)continue;if(c.t==="tc"){if(l)r.command(this.i,{c:"tech",id:c.id,k:"age"});if(c.queue.length<1&&a<s&&t.food>=50&&!(l&&a>o+3))r.command(this.i,{c:"train",id:c.id,u:"villager"})}if(c.t==="smithy"&&!c.queue.length&&(!l||t.food>600))for(let d of["tools","weapons","armor"]){let f=dn[d].levels[r.techLevel(t,d)];if(f&&t.age>=f.age&&r.canPay(t,f.cost)&&(d==="tools"||n.length>5)){r.command(this.i,{c:"tech",id:c.id,k:d});break}}let u=Xt[c.t].trains;if(!u||c.t==="tc"||c.queue.length>=2)continue;if(l&&n.length>=5&&t.food<900)continue;let h=u[0];if(h==="catapult"&&n.filter((d)=>d.t==="catapult").length>=4)continue;if(t.pop<t.cap&&r.canPay(t,jt[h].cost))r.command(this.i,{c:"train",id:c.id,u:h})}}war(t,e,n,i,s){let r=this.g,a=null,o=0;for(let h of r.units){if(!r.enemy(this.i,h.o)||h.inside||!jt[h.t].military||h.t==="scout")continue;if(!r.vis[this.i][(h.y|0)*r.map.size+(h.x|0)])continue;if(n.some((d)=>Math.hypot(d.x-h.x,d.y-h.y)<9)){if(a??=h,Math.hypot(i.x-h.x,i.y-h.y)<11)o++}}if(a&&!this.raiding){let h=e.filter((d)=>d.order==="idle").map((d)=>d.id);if(h.length)r.command(this.i,{c:"move",ids:h,x:a.x,y:a.y})}let l=o>=4&&e.length<o;if(!t.bell&&l&&r.time-this.bellAt>40)this.bellAt=r.time,r.command(this.i,{c:"bell"});else if(t.bell&&(!o||r.time-this.bellAt>30))this.bellAt=r.time,r.command(this.i,{c:"bell"});let c=r.buildings.find((h)=>h.t==="wonder"&&h.prog>=1&&r.enemy(this.i,h.o));if(c&&e.length>3){let h=e.filter((d)=>d.order==="idle"||d.order==="move").map((d)=>d.id);if(h.length)r.command(this.i,{c:"move",ids:h,x:c.x,y:c.y});return}let u=Math.min(34,s.army+this.wave*s.grow);if(!this.raiding&&r.time>s.firstRaid&&e.length>=u&&!a){let h=r.buildings.filter((d)=>d.t==="tc"&&r.enemy(this.i,d.o));if(!h.length)return;h.sort((d,f)=>Math.hypot(d.x-i.x,d.y-i.y)-Math.hypot(f.x-i.x,f.y-i.y)),this.target=h[this.wave%Math.min(2,h.length)].id,this.raiding=!0,this.raidStart=r.time,this.wave++}if(this.raiding){let h=r.building(this.target);if(!h)h=r.buildings.filter((x)=>x.t==="tc"&&r.enemy(this.i,x.o)).sort((x,y)=>Math.hypot(x.x-i.x,x.y-i.y)-Math.hypot(y.x-i.x,y.y-i.y))[0],this.target=h?.id??-1;if(!h||e.length<u*0.3||r.time-this.raidStart>170){if(this.raiding=!1,e.length)r.command(this.i,{c:"retreat",ids:e.map((f)=>f.id)});return}let d=e.filter((f)=>f.order==="idle"&&!f.target);if(d.length){let f=d.filter((y)=>Math.hypot(y.x-h.x,y.y-h.y)<6),x=d.filter((y)=>!f.includes(y));if(f.length)r.command(this.i,{c:"target",ids:f.map((y)=>y.id),id:h.id});if(x.length)r.command(this.i,{c:"move",ids:x.map((y)=>y.id),x:h.x,y:h.y})}}else if(!a){let h=r.map.size/2,d=Math.atan2(h-i.y,h-i.x),f=i.x+Math.cos(d)*7,x=i.y+Math.sin(d)*7,y=e.filter((m)=>m.order==="idle"&&!m.target&&Math.hypot(m.x-f,m.y-x)>6).map((m)=>m.id);if(y.length)r.command(this.i,{c:"move",ids:y,x:f,y:x})}}scout(t){let e=this.g,n=t.find((u)=>u.t==="scout"&&u.order==="idle");if(!n)return;let i=e.gifts[0];if(i){e.command(this.i,{c:"target",ids:[n.id],id:i.id});return}if(this.scoutLeg>14)return;let s=e.map.starts[this.i],r=this.scoutLeg++,a=r<7,o=a?14:e.map.size*0.25,l=r*0.95+this.i,c=a?s:{x:e.map.size/2,y:e.map.size/2};e.command(this.i,{c:"move",ids:[n.id],x:c.x+Math.cos(l)*o,y:c.y+Math.sin(l)*o})}gifts(t){let e=this.g;if(this.level<2||!e.gifts.length||this.raiding)return;let n=t.filter((s)=>s.order==="idle"&&!s.target);if(n.length<4)return;let i=e.gifts[(this.i+e.tick)%e.gifts.length];e.command(this.i,{c:"move",ids:n.slice(0,5).map((s)=>s.id),x:i.x,y:i.y})}}function Oo(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function bn(t,e,n){let i=(d,f)=>{let x=Math.imul(d,374761393)+Math.imul(f,668265263)+Math.imul(n|0,1274126177);return x=Math.imul(x^x>>>13,1274126177),((x^x>>>16)>>>0)/4294967296},s=Math.floor(t),r=Math.floor(e),a=t-s,o=e-r,l=a*a*(3-2*a),c=o*o*(3-2*o),u=i(s,r)+(i(s+1,r)-i(s,r))*l,h=i(s,r+1)+(i(s+1,r+1)-i(s,r+1))*l;return u+(h-u)*c}function Ap(t,e){let n=t<=2?64:t<=4?80:96,i=Oo(e),s=new Uint8Array(n*n),r=new Uint8Array(n*n),a=[],o=n/2,l=(S,w)=>w*n+S,c=(S,w)=>S>=1&&w>=1&&S<n-1&&w<n-1,u=(S,w,p)=>{let _=Math.floor(w),R=Math.floor(p);if(!c(_,R)||r[l(_,R)]||s[l(_,R)])return!1;return r[l(_,R)]=1,a.push({t:S,x:_,y:R}),!0},h=n*0.36,d=i()*Math.PI*2,f=[],x=[];for(let S=0;S<t;S++){let w=d+S/t*Math.PI*2;x.push(w),f.push({x:Math.round(o+Math.cos(w)*h),y:Math.round(o+Math.sin(w)*h)})}let y=n*(0.2+i()*0.06);for(let S=0;S<t;S++){let w=d+(S+0.5)/t*Math.PI*2,p=o+Math.cos(w)*y,_=o+Math.sin(w)*y,R=t<=2?6:4;for(let P=1;P<n-1;P++)for(let I=1;I<n-1;I++)if(Math.hypot(I-p,P-_)+(bn(I/3,P/3,e+5)-0.5)*3.5<R)s[l(I,P)]=1}let m=i()<0.5?1:-1,g=Array.from({length:80},()=>i());for(let S=0;S<t;S++){let w=f[S],p=(R,P)=>{let I=x[S]+Math.PI+P*m;return[w.x+Math.cos(I)*R,w.y+Math.sin(I)*R]},_=(R,P,I,O,U,F)=>{let[X,K]=p(P,I),k=0;for(let j=0;k<O&&j<O*6;j++){let q=Math.sqrt(j)*U,J=j*2.4+g[F]*6;if(u(R,X+Math.cos(J)*q,K+Math.sin(J)*q))k++}};_("bush",7,1,6,0.75,0),_("mine",8,-0.9,3,0.75,1),_("mine",15,0.25,4,0.75,2),_("bush",14,-0.6,5,0.75,3),_("tree",9.5,2.2,26,0.6,4),_("tree",10.5,-2.3,26,0.6,5),_("tree",14,1.4,22,0.62,6)}let T=t<=2?6:10;for(let S=0;S<T;S++){let w=S/T*Math.PI*2+d;u("mine",o+Math.cos(w)*4.5,o+Math.sin(w)*4.5)}for(let S=1;S<n-1;S++)for(let w=1;w<n-1;w++){if(Math.hypot(w-o,S-o)<8)continue;if(f.some((R)=>Math.hypot(w-R.x,S-R.y)<12.5))continue;let p=bn(w/6.5,S/6.5,e)*0.7+bn(w/2.5,S/2.5,e+9)*0.3,_=Math.min(w,S,n-1-w,n-1-S)<3?0.14:0;if(p+_>0.63&&i()<0.86)u("tree",w,S);else if(i()<0.006)u("tree",w,S)}let E=new Uint8Array(n*n),v=[l(Math.floor(o),Math.floor(o))];E[v[0]]=1;while(v.length){let S=v.pop(),w=S%n,p=S/n|0;for(let[_,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let P=w+_,I=p+R;if(!c(P,I))continue;let O=l(P,I);if(E[O]||r[O]||s[O])continue;E[O]=1,v.push(O)}}if(f.some((S)=>!E[l(S.x,S.y)]))return null;return{size:n,seed:e,terrain:s,nodes:a,starts:f}}function Qh(t,e){for(let n=0;n<50;n++){let i=Ap(Math.max(2,t),e+n*7919>>>0);if(i)return i}throw Error("Keine spielbare Karte gefunden")}class Bo{size;block;g;stamp;closed;from;run=0;heap=[];cost=[];constructor(t,e){this.size=t;this.block=e;let n=t*t;this.g=new Float32Array(n),this.stamp=new Uint32Array(n),this.closed=new Uint32Array(n),this.from=new Int32Array(n)}push(t,e){let{heap:n,cost:i}=this,s=n.length;n.push(t),i.push(e);while(s>0){let r=s-1>>1;if(i[r]<=e)break;n[s]=n[r],i[s]=i[r],s=r}n[s]=t,i[s]=e}pop(){let{heap:t,cost:e}=this,n=t[0],i=t.pop(),s=e.pop(),r=t.length;if(r>0){let a=0;for(;;){let o=a*2+1;if(o>=r)break;if(o+1<r&&e[o+1]<e[o])o++;if(e[o]>=s)break;t[a]=t[o],e[a]=e[o],a=o}t[a]=i,e[a]=s}return n}find(t,e,n){let{size:i,block:s,g:r,stamp:a,closed:o,from:l}=this,c=++this.run;this.heap.length=0,this.cost.length=0;let u=(m,g)=>{let T=m<n.x0?n.x0-m:m>n.x1?m-n.x1:0,E=g<n.y0?n.y0-g:g>n.y1?g-n.y1:0;return T>E?T+E*0.414:E+T*0.414},h=e*i+t;r[h]=0,a[h]=c,l[h]=-1,this.push(h,u(t,e));let d=h,f=u(t,e),x=-1;while(this.heap.length){let m=this.pop();if(o[m]===c)continue;o[m]=c;let g=m%i,T=m/i|0,E=u(g,T);if(E<f)f=E,d=m;if(E===0&&!s[m]){x=m;break}for(let v=-1;v<=1;v++)for(let S=-1;S<=1;S++){if(!S&&!v)continue;let w=g+S,p=T+v;if(w<0||p<0||w>=i||p>=i)continue;let _=p*i+w;if(s[_]||o[_]===c)continue;if(S&&v&&(s[T*i+w]||s[p*i+g]))continue;let R=r[m]+(S&&v?1.414:1);if(a[_]===c&&r[_]<=R)continue;r[_]=R,a[_]=c,l[_]=m,this.push(_,R+u(w,p))}}if(x<0)x=d;let y=[];for(let m=x;m!==-1&&m!==h;m=l[m])y.push({x:m%i+0.5,y:(m/i|0)+0.5});return y.reverse(),this.smooth(t+0.5,e+0.5,y)}clear(t,e,n,i){let s=n-t,r=i-e,a=Math.hypot(s,r);if(a<0.01)return!0;let o=Math.ceil(a/0.3),l=-r/a*0.28,c=s/a*0.28;for(let u=0;u<=o;u++){let h=t+s*u/o,d=e+r*u/o;if(this.block[(d+c|0)*this.size+(h+l|0)])return!1;if(this.block[(d-c|0)*this.size+(h-l|0)])return!1}return!0}smooth(t,e,n){let i=[],s=0;while(s<n.length){let r=s;while(r+1<n.length&&r-s<24&&this.clear(t,e,n[r+1].x,n[r+1].y))r++;i.push(n[r]),t=n[r].x,e=n[r].y,s=r+1}return i}}var Fi=4,Kr=0.95;class ko{tick=0;map;players;ents=new Map;units=[];buildings=[];nodes=[];gifts=[];occ;block;vis;explored;events=[];gone=[];winner=-1;winReason="";finder;nextId=1;rand;cells;cw;pathBudget=0;shots=[];nextGift=qh;constructor(t,e){this.map=Qh(t.length,e),this.rand=Oo(e^1540483477);let n=this.map.size*this.map.size;this.occ=new Int32Array(n),this.block=new Uint8Array(n),this.vis=t.map(()=>new Uint8Array(n)),this.explored=t.map(()=>new Uint8Array(n)),this.finder=new Bo(this.map.size,this.block),this.cw=Math.ceil(this.map.size/Fi),this.cells=Array.from({length:this.cw*this.cw},()=>[]);let i=this.map.size;for(let s=0;s<n;s++){let r=s%i,a=s/i|0;if(this.map.terrain[s]||r===0||a===0||r===i-1||a===i-1)this.block[s]=1}for(let s of this.map.nodes){let r={k:2,id:this.nextId++,t:s.t,o:-1,x:s.x+0.5,y:s.y+0.5,tx:s.x,ty:s.y,amt:pi[s.t].amount,workers:0,hp:1};this.ents.set(r.id,r),this.nodes.push(r),this.occ[s.y*i+s.x]=r.id,this.block[s.y*i+s.x]=1}this.players=t.map((s,r)=>({...s,i:r,food:200,wood:200,gold:100,age:1,tools:0,weapons:0,armor:0,pop:0,cap:0,alive:!0,bell:!1,hurtAt:-999,stats:{gathered:0,kills:0,lost:0,gifts:0}})),this.players.forEach((s,r)=>{let a=this.map.starts[r],o=this.addBuilding("tc",r,a.x-2,a.y-2,1),l=i/2,c=Math.atan2(l-a.y,l-a.x);for(let u=0;u<5;u++){let h=c+(u-2)*0.35;this.addUnit("villager",r,a.x+Math.cos(h)*3.6,a.y+Math.sin(h)*3.6)}this.addUnit("scout",r,a.x+Math.cos(c)*5,a.y+Math.sin(c)*5)}),this.rebucket(),this.countPop(),this.vision()}get time(){return this.tick/hs}ally(t,e){return t>=0&&e>=0&&this.players[t].team===this.players[e].team}enemy(t,e){return t>=0&&e>=0&&this.players[t].team!==this.players[e].team}unit(t){let e=this.ents.get(t);return e?.k===0?e:void 0}building(t){let e=this.ents.get(t);return e?.k===1?e:void 0}node(t){let e=this.ents.get(t);return e?.k===2?e:void 0}canPay(t,e){return t.food>=(e.food??0)&&t.wood>=(e.wood??0)&&t.gold>=(e.gold??0)}pay(t,e,n=1){t.food-=(e.food??0)*n,t.wood-=(e.wood??0)*n,t.gold-=(e.gold??0)*n}say(t,...e){this.events.push({to:t,d:e})}free(t,e){let n=this.map.size;return t>=0&&e>=0&&t<n&&e<n&&!this.block[e*n+t]}gap(t,e){if(e.k===1||e.k===2){let n=e.k===1?e.size:1,i=Math.max(e.tx-t.x,0,t.x-e.tx-n),s=Math.max(e.ty-t.y,0,t.y-e.ty-n);return Math.hypot(i,s)}return Math.max(0,Math.hypot(e.x-t.x,e.y-t.y)-0.35)}nearestFree(t,e){let n=Math.floor(t),i=Math.floor(e);if(this.free(n,i))return{x:t,y:e};for(let s=1;s<14;s++){let r=null,a=1e9;for(let o=-s;o<=s;o++)for(let l=-s;l<=s;l++){if(Math.max(Math.abs(l),Math.abs(o))!==s||!this.free(n+l,i+o))continue;let c=Math.hypot(n+l+0.5-t,i+o+0.5-e);if(c<a)a=c,r={x:n+l+0.5,y:i+o+0.5}}if(r)return r}return{x:t,y:e}}addUnit(t,e,n,i){let s=this.nearestFree(n,i),r=jt[t],a={k:0,id:this.nextId++,t,o:e,x:s.x,y:s.y,hp:r.hp,mhp:r.hp,order:"idle",target:0,gx:s.x,gy:s.y,path:null,px:-1,py:-1,cd:0,dir:this.rand()*6.28,anim:0,carry:0,ck:"food",job:null,back:!1,inside:0,hx:s.x,hy:s.y,lx:s.x,ly:s.y,stuck:0,tries:0,saved:0,savedJob:null};return this.ents.set(a.id,a),this.units.push(a),a}addBuilding(t,e,n,i,s){let r=Xt[t],a={k:1,id:this.nextId++,t,o:e,tx:n,ty:i,size:r.size,x:n+r.size/2,y:i+r.size/2,hp:s>=1?r.hp:r.hp*0.1,mhp:r.hp,prog:s,queue:[],rally:null,rallyRes:null,auto:null,cd:0,builders:0,workers:0,since:this.time,held:0};this.ents.set(a.id,a),this.buildings.push(a);let o=this.map.size;for(let l=i;l<i+r.size;l++)for(let c=n;c<n+r.size;c++)if(this.occ[l*o+c]=a.id,!r.walkable)this.block[l*o+c]=1;if(!r.walkable){for(let l of this.units)if(!l.inside&&!this.free(Math.floor(l.x),Math.floor(l.y))){let c=this.nearestFree(l.x,l.y);l.x=c.x,l.y=c.y,l.path=null,l.px=-1}}return a}canPlace(t,e,n,i){let s=Xt[e].size,r=this.map.size;for(let a=i;a<i+s;a++)for(let o=n;o<n+s;o++){if(o<1||a<1||o>=r-1||a>=r-1)return!1;let l=a*r+o;if(this.occ[l]||this.map.terrain[l]||!this.explored[t][l])return!1}return!0}command(t,e){let n=this.players[t];if(!n||!n.alive||this.winner>=0)return;let i=(a)=>{if(!Array.isArray(a))return[];let o=[];for(let l of a.slice(0,120)){let c=this.unit(Number(l));if(c&&c.o===t&&!c.inside&&!o.includes(c))o.push(c)}return o},s=(a)=>{let o=this.building(Number(a));return o&&o.o===t?o:void 0},r=(a)=>typeof a==="number"&&Number.isFinite(a)?Math.max(1,Math.min(this.map.size-1.01,a)):this.map.size/2;switch(e.c){case"move":this.groupMove(i(e.ids),r(e.x),r(e.y),!e.force);break;case"retreat":{let a=i(e.ids);if(!a.length)break;let o=this.nearestOwn(t,a[0].x,a[0].y,(l)=>l.t==="tc");if(o){let l=Math.atan2(this.map.size/2-o.y,this.map.size/2-o.x);this.groupMove(a,o.x+Math.cos(l)*4.5,o.y+Math.sin(l)*4.5,!1)}break}case"target":this.orderTarget(t,i(e.ids),Number(e.id));break;case"job":{if(!["food","wood","gold"].includes(e.r))break;this.countWorkers();for(let a of i(e.ids))if(a.t==="villager")this.assignJob(a,e.r);break}case"place":{let a=Object.hasOwn(Xt,e.b)?Xt[e.b]:null,o=i(e.ids).filter((h)=>h.t==="villager"),l=Math.floor(Number(e.x)),c=Math.floor(Number(e.y));if(!a||!o.length||n.age<a.age||!Number.isFinite(l+c))break;if(!this.canPlace(t,e.b,l,c)){this.say(t,"warn","Hier ist kein Platz");break}if(!this.canPay(n,a.cost)){this.say(t,"warn","Nicht genug Rohstoffe");break}this.pay(n,a.cost);let u=this.addBuilding(e.b,t,l,c,0);for(let h of o)this.startBuild(h,u);break}case"train":{let a=s(e.id),o=Object.hasOwn(jt,e.u)?jt[e.u]:null;if(!a||!o||a.prog<1||!Xt[a.t].trains?.includes(e.u)||n.age<o.age||a.queue.length>=10)break;if(!this.canPay(n,o.cost)){this.say(t,"warn","Nicht genug Rohstoffe");break}this.pay(n,o.cost),a.queue.push({u:e.u,left:o.time,total:o.time});break}case"tech":{let a=s(e.id),o=Object.hasOwn(dn,e.k)?dn[e.k]:null;if(!a||!o||a.prog<1||o.at!==a.t)break;let l=o.levels[this.techLevel(n,e.k)];if(!l||n.age<l.age||this.researching(t,e.k))break;if(!this.canPay(n,l.cost)){this.say(t,"warn","Nicht genug Rohstoffe");break}this.pay(n,l.cost),a.queue.push({tech:e.k,left:l.time,total:l.time});break}case"cancel":{let a=s(e.id),o=a?.queue[Number(e.i)];if(!a||!o)break;a.queue.splice(Number(e.i),1),this.pay(n,o.u?jt[o.u].cost:dn[o.tech].levels[this.techLevel(n,o.tech)].cost,-1);break}case"rally":{let a=s(e.id);if(!a||!Xt[a.t].trains)break;a.rally={x:r(e.x),y:r(e.y),n:Number(e.n)||0},a.rallyRes=null;break}case"rallyRes":{let a=s(e.id);if(a&&a.t==="tc")a.rallyRes=["food","wood","gold"].includes(e.r)?e.r:null,a.rally=null;break}case"auto":{let a=s(e.id);if(a)a.auto=e.u&&Xt[a.t].trains?.includes(e.u)?e.u:null;break}case"bell":this.ringBell(n);break;case"del":{let a=s(e.id);if(!a)break;if(a.prog<1)this.pay(n,Xt[a.t].cost,-1);else if(a.t==="tc"&&this.buildings.filter((o)=>o.o===t&&o.t==="tc").length<2)break;this.kill(a,-1);break}case"resign":this.defeat(n);break}}techLevel(t,e){return e==="age"?t.age-1:t[e]}researching(t,e){return this.buildings.some((n)=>n.o===t&&n.queue.some((i)=>i.tech===e))}setOrder(t,e,n=0){if(t.order=e,t.target=n,t.path=null,t.px=-1,t.stuck=0,t.tries=0,t.back=!1,e!=="gather")t.job=null}groupMove(t,e,n,i){let s=[],r=this.nearestFree(e,n);for(let a=0;s.length<t.length&&a<t.length*6+6;a++){let o=Math.sqrt(a)*0.62,l=a*2.39996,c=r.x+Math.cos(l)*o,u=r.y+Math.sin(l)*o;if(this.free(Math.floor(c),Math.floor(u)))s.push({x:c,y:u})}t.sort((a,o)=>Math.hypot(a.x-e,a.y-n)-Math.hypot(o.x-e,o.y-n)),t.forEach((a,o)=>{let l=s[o]??r;this.setOrder(a,i&&jt[a.t].military&&a.t!=="scout"?"amove":"move"),a.gx=a.hx=l.x,a.gy=a.hy=l.y})}orderTarget(t,e,n){let i=this.ents.get(n);if(!i)return;if(i.k===3){this.groupMove(e,i.x,i.y,!1);return}if(i.k===2){let s=pi[i.t].kind;this.countWorkers();for(let a of e){if(a.t!=="villager")continue;let o=this.slots(i)>i.workers?i:this.findNode(s,i.x,i.y,9,t)??i;o.workers++,this.setOrder(a,"gather",o.id),a.job=s}let r=e.filter((a)=>a.t!=="villager");if(r.length)this.groupMove(r,i.x,i.y,!0);return}if(this.enemy(t,i.o)){for(let s of e)this.setOrder(s,"attack",n);return}if(i.k===1&&i.o===t){let s=[];for(let r of e){if(r.t!=="villager"){s.push(r);continue}if(i.prog<1||i.hp<i.mhp)this.startBuild(r,i);else if(i.t==="farm")this.setOrder(r,"gather",i.workers?this.findFarm(r)?.id??i.id:i.id),r.job="food",i.workers++;else if(Xt[i.t].drop&&r.carry>0){let a=r.job??r.ck,o=r.target;this.setOrder(r,"gather",o),r.job=a,r.back=!0}else s.push(r)}if(s.length)this.groupMove(s,i.x,i.y,!0);return}this.groupMove(e,i.x,i.y,!0)}startBuild(t,e){let n=t.job??t.savedJob,i=t.order==="gather"?t.target:t.saved;this.setOrder(t,"build",e.id),t.savedJob=n,t.saved=i}ringBell(t){if(t.bell=!t.bell,t.bell){for(let e of this.units)if(e.o===t.i&&e.t==="villager"&&!e.inside){e.saved=e.order==="gather"?e.target:0,e.savedJob=e.job??(e.order==="build"?e.savedJob:null);let n=this.nearestOwn(t.i,e.x,e.y,(i)=>i.t==="tc"&&i.prog>=1);if(n){let{saved:i,savedJob:s}=e;this.setOrder(e,"shelter",n.id),e.saved=i,e.savedJob=s}}}else for(let e of this.units)if(e.o===t.i&&(e.inside||e.order==="shelter"))this.release(e);this.say(t.i,"bell",t.bell?1:0)}release(t){let e=this.building(t.inside);if(t.inside){t.inside=0;let s=this.rand()*6.28,r=this.nearestFree((e?.x??t.x)+Math.cos(s)*2.8,(e?.y??t.y)+Math.sin(s)*2.8);t.x=r.x,t.y=r.y}let{saved:n,savedJob:i}=t;if(this.setOrder(t,"idle"),t.hx=t.x,t.hy=t.y,i)t.order="gather",t.job=i,t.target=n,t.back=t.carry>0}slots(t){return t.k===1?1:t.t==="tree"?2:t.t==="bush"?4:5}countWorkers(){for(let t of this.nodes)t.workers=0;for(let t of this.buildings)t.workers=0,t.held=0;for(let t of this.units){if(t.inside){let n=this.building(t.inside);if(n)n.held++;continue}if(t.order!=="gather"||!t.target)continue;let e=this.ents.get(t.target);if(e&&(e.k===1||e.k===2))e.workers++}}findNode(t,e,n,i,s){let r=null,a=i,o=this.map.size,l=this.explored[s];for(let c of this.nodes){if(pi[c.t].kind!==t||c.workers>=this.slots(c))continue;let u=Math.hypot(c.x-e,c.y-n);if(u>=a||!l[c.ty*o+c.tx])continue;if(!this.free(c.tx+1,c.ty)&&!this.free(c.tx-1,c.ty)&&!this.free(c.tx,c.ty+1)&&!this.free(c.tx,c.ty-1))continue;a=u,r=c}return r}findFarm(t){let e=null,n=30;for(let i of this.buildings){if(i.o!==t.o||i.t!=="farm"||i.prog<1||i.workers>0)continue;let s=Math.hypot(i.x-t.x,i.y-t.y);if(s<n)n=s,e=i}return e}nearestOwn(t,e,n,i){let s=null,r=1e9;for(let a of this.buildings){if(a.o!==t||!i(a))continue;let o=Math.hypot(a.x-e,a.y-n)-a.size/2;if(o<r)r=o,s=a}return s}assignJob(t,e){let n=this.nearestOwn(t.o,t.x,t.y,(o)=>!!Xt[o.t].drop&&o.prog>=1),i=null,s=1e9;for(let o of this.buildings){if(o.o!==t.o||!Xt[o.t].drop||o.prog<1)continue;let l=this.findNode(e,o.x,o.y,16,t.o);if(!l)continue;let c=Math.hypot(l.x-o.x,l.y-o.y)*2+Math.hypot(l.x-t.x,l.y-t.y)*0.5;if(c<s)s=c,i=l}if(e==="food"){let o=this.findFarm(t);if(o&&(!i||s>26))i=o}if(i??=this.findNode(e,n?.x??t.x,n?.y??t.y,60,t.o),!i)return!1;let{carry:r,ck:a}=t;return this.setOrder(t,"gather",i.id),t.job=e,t.back=r>=$r*0.5&&a!==e,i.workers++,!0}rebucket(){for(let t of this.cells)t.length=0;for(let t of this.units)if(!t.inside)this.cells[(t.y/Fi|0)*this.cw+(t.x/Fi|0)].push(t)}near(t,e,n,i){let s=Math.max(0,(t-n)/Fi|0),r=Math.min(this.cw-1,(t+n)/Fi|0),a=Math.max(0,(e-n)/Fi|0),o=Math.min(this.cw-1,(e+n)/Fi|0);for(let l=a;l<=o;l++)for(let c=s;c<=r;c++)for(let u of this.cells[l*this.cw+c])i(u)}acquire(t,e){let n=null,i=1e9,s=t.t==="catapult",r=this.vis[t.o],a=this.map.size;this.near(t.x,t.y,e,(o)=>{if(!this.enemy(t.o,o.o)||o.hp<=0)return;let l=Math.hypot(o.x-t.x,o.y-t.y);if(l>e||!r[(o.y|0)*a+(o.x|0)])return;let c=l+(jt[o.t].military?0:1.5)+(s?5:0)-(jt[t.t].bonus[o.t]??1)*0.6;if(c<i)i=c,n=o});for(let o of this.buildings){if(!this.enemy(t.o,o.o))continue;let l=this.gap(t,o);if(l>e)continue;let c=l+(s?0:7)+(o.t==="farm"?5:o.t==="tower"||o.t==="tc"||o.t==="wonder"?-1:0);if(c<i)i=c,n=o}return n}walk(t,e,n,i,s){if(t.anim=1,!t.path||Math.abs(t.px-n)>0.9||Math.abs(t.py-i)>0.9){if(this.pathBudget<=0){if(!t.path)return!1}else if(this.pathBudget--,t.px=n,t.py=i,s&&this.finder.clear(t.x,t.y,n,i))t.path=[{x:n,y:i}];else if(t.path=this.finder.find(Math.floor(t.x),Math.floor(t.y),e),s&&t.path.length){let a=t.path[t.path.length-1];if(Math.floor(a.x)===Math.floor(n)&&Math.floor(a.y)===Math.floor(i))a.x=n,a.y=i}}if(!t.path)return!1;let r=jt[t.t].speed*Ni*(t.t==="villager"?1+this.players[t.o].tools*0.06:1);while(r>0&&t.path.length){let a=t.path[0],o=a.x-t.x,l=a.y-t.y,c=Math.hypot(o,l);if(c>0.02)t.dir=Math.atan2(l,o);if(c<=r)t.x=a.x,t.y=a.y,r-=c,t.path.shift();else t.x+=o/c*r,t.y+=l/c*r,r=0}if(++t.stuck>=12){let a=Math.hypot(t.x-t.lx,t.y-t.ly);if(t.lx=t.x,t.ly=t.y,t.stuck=0,a<0.25&&t.path.length){if(t.path=null,++t.tries>3)return t.tries=0,!0}else t.tries=0}if(t.path&&t.path.length===0)return t.path=null,!0;return!1}walkTo(t,e){if(e.k===1||e.k===2){let s=e.k===1?e.size:1,r=e.k===1&&Xt[e.t].walkable?0:1;return this.walk(t,{x0:e.tx-r,y0:e.ty-r,x1:e.tx+s-1+r,y1:e.ty+s-1+r},e.x,e.y,!1)}let n=Math.floor(e.x),i=Math.floor(e.y);return this.walk(t,{x0:n,y0:i,x1:n,y1:i},e.x,e.y,!0)}separate(){for(let t of this.units){if(t.inside||t.anim!==1&&t.anim!==0&&t.t==="villager")continue;let e=0,n=0,i=t.t==="catapult"?0.95:t.t==="knight"||t.t==="scout"?0.75:0.58;if(this.near(t.x,t.y,1,(l)=>{if(l===t||t.order==="gather"&&l.order==="gather")return;let c=t.x-l.x,u=t.y-l.y,h=Math.hypot(c,u);if(h>=i)return;if(h<0.01)c=t.id*7%5-2.1,u=t.id*3%5-2.1,h=Math.hypot(c,u);let d=(i-h)*0.28;e+=c/h*d,n+=u/h*d}),!e&&!n)continue;let s=Math.hypot(e,n),r=Math.min(s,0.16)/s,a=t.x+e*r,o=t.y+n*r;if(this.free(Math.floor(a),Math.floor(o)))t.x=a,t.y=o}}hurt(t,e,n){if(t.k===2||t.k===3||t.hp<=0)return;let i=this.players[t.o];if(t.hp-=e,this.time-i.hurtAt>14&&n>=0)this.say(t.o,"alarm",Math.round(t.x),Math.round(t.y),t.k===0&&jt[t.t].military?1:0);if(n>=0)i.hurtAt=this.time;if(t.hp<=0)this.kill(t,n)}strike(t,e,n,i){let s=this.players[e],r=n;if(t!=="building")r*=(1+0.18*s.weapons)*(i.k===1?jt[t].bonus.building??1:i.k===0?jt[t].bonus[i.t]??1:1);if(i.k===0){let a=jt[i.t];if(r-=t==="building"||jt[t].projectile==="arrow"?a.pierce:a.armor,a.military)r*=1-0.13*this.players[i.o].armor}return Math.max(1,r)}shoot(t,e,n,i,s,r){let a=Math.hypot(n.x-e.x,n.y-e.y),o=r===1?0.5+a*0.11:0.12+a*0.055;this.shots.push({at:this.time+o,from:e.id,o:e.o,ut:t,target:n.id,x:n.x,y:n.y,dmg:i,splash:s}),this.events.push({to:-1,see:!0,d:["shot",e.x,e.y,n.x,n.y,r,o]})}fight(t,e){let n=jt[t.t],i=this.gap(t,e),s=n.projectile?n.range:0.85+n.range;if(i<=s){if(t.path=null,t.px=-1,t.dir=Math.atan2(e.y-t.y,e.x-t.x),t.anim=6,t.cd<=0)if(t.cd=n.cd,n.projectile)this.shoot(t.t,t,e,n.atk,n.splash??0,n.projectile==="boulder"?1:0);else this.hurt(e,this.strike(t.t,t.o,n.atk,e),t.o)}else if(this.walkTo(t,e)&&this.gap(t,e)>s+0.6)if(t.order==="attack")this.setOrder(t,"idle"),t.hx=t.x,t.hy=t.y;else t.target=0}kill(t,e){if(!this.ents.has(t.id))return;t.hp=0,this.ents.delete(t.id);let n=this.players[t.o];if(e>=0&&e!==t.o)this.players[e].stats.kills++,n.stats.lost++;if(t.k===0){this.units.splice(this.units.indexOf(t),1),this.events.push({to:-1,see:!0,d:["die",t.t,t.x,t.y,t.o]});return}this.buildings.splice(this.buildings.indexOf(t),1);let i=this.map.size;for(let s=t.ty;s<t.ty+t.size;s++)for(let r=t.tx;r<t.tx+t.size;r++)if(this.occ[s*i+r]===t.id)this.occ[s*i+r]=0,this.block[s*i+r]=0;for(let s of t.queue)this.pay(n,s.u?jt[s.u].cost:dn[s.tech].levels[this.techLevel(n,s.tech)].cost,-1);for(let s of this.units)if(s.inside===t.id)s.x=t.x,s.y=t.y,this.release(s);if(this.events.push({to:-1,see:!0,d:["fall",t.t,t.x,t.y,t.size]}),t.t==="wonder"&&t.prog>=1)this.say(-1,"news",`Der Weihnachtsbaum von ${n.name} ist gefallen!`);if(t.t==="tc"&&n.alive&&!this.buildings.some((s)=>s.o===t.o&&s.t==="tc"&&s.prog>=1))this.defeat(n,e)}defeat(t,e=-1){if(!t.alive)return;t.alive=!1,this.say(-1,"news",e>=0?`${this.players[e].name} hat ${t.name} besiegt!`:`${t.name} hat aufgegeben`),this.say(t.i,"lost",0);for(let i of[...this.units,...this.buildings])if(i.o===t.i)this.kill(i,-1);let n=new Set(this.players.filter((i)=>i.alive).map((i)=>i.team));if(n.size<=1)this.win([...n][0]??t.team,"Alle gegnerischen Rathäuser sind gefallen")}win(t,e){if(this.winner>=0)return;this.winner=t,this.winReason=e,this.say(-1,"win",t,e)}stepUnit(t){if(t.cd>0)t.cd-=Ni;if(t.inside)return;let e=jt[t.t];switch(t.anim=0,t.order){case"move":if(this.walk(t,this.spot(t),t.gx,t.gy,!0))this.setOrder(t,"idle"),t.hx=t.x,t.hy=t.y;break;case"amove":{if((this.tick+t.id)%4===0||t.target&&!this.ents.has(t.target))t.target=this.acquire(t,e.sight-1)?.id??0;let n=t.target?this.ents.get(t.target):void 0;if(n)this.fight(t,n);else if(this.walk(t,this.spot(t),t.gx,t.gy,!0))this.setOrder(t,"idle"),t.hx=t.x,t.hy=t.y;break}case"attack":{let n=this.ents.get(t.target),i=n&&(n.k===1||this.vis[t.o][(n.y|0)*this.map.size+(n.x|0)]);if(n&&i)this.fight(t,n);else this.setOrder(t,e.military?"amove":"idle"),t.gx=t.hx=t.x,t.gy=t.hy=t.y;break}case"idle":{if(!e.military||t.t==="scout")break;if((this.tick+t.id)%5===0)t.target=this.acquire(t,e.sight-1)?.id??0;let n=t.target?this.ents.get(t.target):void 0,i=Math.hypot(t.x-t.hx,t.y-t.hy);if(n&&i<11)this.fight(t,n);else if(i>1.6){let{hx:s,hy:r}=t;this.setOrder(t,i>6?"move":"amove"),t.gx=s,t.gy=r}break}case"gather":this.stepGather(t);break;case"build":this.stepBuild(t);break;case"shelter":{let n=this.building(t.target);if(!n){this.release(t);break}if(this.gap(t,n)<Kr){if(n.held<20)n.held++,t.inside=n.id}else this.walkTo(t,n);break}}}spot(t){let e=Math.floor(t.gx),n=Math.floor(t.gy);return{x0:e,y0:n,x1:e,y1:n}}stepGather(t){let e=this.players[t.o];if(t.back){let l=this.nearestOwn(t.o,t.x,t.y,(c)=>!!Xt[c.t].drop&&c.prog>=1);if(!l){this.setOrder(t,"idle");return}if(this.gap(t,l)<=Kr)e[t.ck]+=t.carry,e.stats.gathered+=t.carry,t.carry=0,t.back=!1,t.path=null,t.px=-1;else{this.walkTo(t,l);return}}let n=this.ents.get(t.target);if(!n||n.k===1&&(n.t!=="farm"||n.o!==t.o)||n.k===0||n.k===3||n.workers>this.slots(n)&&this.gap(t,n)>1.2){let l=t.job;if(!l){this.setOrder(t,"idle");return}let c=this.findNode(l,t.x,t.y,13,t.o)??(l==="food"?this.findFarm(t):null);if(c)t.target=c.id,c.workers++,t.path=null,t.px=-1,n=c;else if(t.carry>0){t.back=!0,t.target=0;return}else if(!this.assignJob(t,l)){this.setOrder(t,"idle"),t.hx=t.x,t.hy=t.y;return}else return}let s=n,r=s.k===2?pi[s.t].kind:"food";if((s.k===1?Math.max(Math.abs(t.x-s.x),Math.abs(t.y-s.y))-0.9:this.gap(t,s)-Kr)>0){if(this.walkTo(t,s)&&this.gap(t,s)>1.1)t.target=0;return}if(t.path=null,t.px=-1,t.ck!==r)t.ck=r,t.carry=0;t.dir=s.k===1?t.dir+0.012:Math.atan2(s.y-t.y,s.x-t.x),t.anim=s.k===1||s.t==="bush"?3:s.t==="tree"?2:4;let o=(s.k===1?Do.farm:Do[r])*(1+0.2*e.tools)*Ni;if(t.carry+=o,s.k===2){if(s.amt-=o,s.amt<=0)this.removeNode(s)}if(t.carry>=$r)t.carry=$r,t.back=!0}removeNode(t){this.ents.delete(t.id),this.nodes.splice(this.nodes.indexOf(t),1);let e=t.ty*this.map.size+t.tx;this.occ[e]=0,this.block[e]=0,this.gone.push(t.id)}stepBuild(t){let e=this.building(t.target);if(!e||e.prog>=1&&e.hp>=e.mhp){this.afterBuild(t,e);return}if(this.gap(t,e)>Kr){if(this.walkTo(t,e)&&this.gap(t,e)>1.1)this.afterBuild(t,void 0);return}t.path=null,t.px=-1,t.dir=Math.atan2(e.y-t.y,e.x-t.x),t.anim=5,e.builders++;let n=(e.builders===1?1:0.6)*Ni/Xt[e.t].time;if(e.prog<1){if(e.prog+=n,e.hp=Math.min(e.mhp,e.hp+e.mhp*0.9*n),e.prog>=1)this.complete(e)}else e.hp=Math.min(e.mhp,e.hp+e.mhp*n*0.7)}complete(t){if(t.prog=1,t.since=this.time,this.say(t.o,"built",t.t,t.x,t.y),t.t==="wonder")this.say(-1,"wonder",t.o,t.x,t.y)}afterBuild(t,e){let{saved:n,savedJob:i}=t,s=e?.x??t.x,r=e?.y??t.y;if(this.setOrder(t,"idle"),t.hx=t.x,t.hy=t.y,t.saved=0,t.savedJob=null,e?.t==="farm"&&e.workers===0){e.workers++,t.order="gather",t.target=e.id,t.job="food";return}let a=this.nearestOwn(t.o,s,r,(o)=>o.prog<1&&Math.hypot(o.x-s,o.y-r)<12);if(a){t.order="build",t.target=a.id,t.saved=n,t.savedJob=i;return}if(e&&(e.t==="depot"||e.t==="tc")){let o=null,l=8;for(let c of["gold","wood","food"]){let u=this.findNode(c,e.x,e.y,l,t.o);if(u)o=u,l=Math.hypot(u.x-e.x,u.y-e.y)}if(o){o.workers++,t.order="gather",t.target=o.id,t.job=pi[o.t].kind;return}}if(i)t.order="gather",t.target=n,t.job=i}stepBuilding(t){let e=Xt[t.t],n=this.players[t.o];if(t.builders=0,t.prog<1)return;if(e.atk&&e.range){if(t.cd-=Ni,t.cd<=0){let s=null,r=e.range+t.size/2;if(this.near(t.x,t.y,r,(a)=>{if(!this.enemy(t.o,a.o))return;let o=Math.hypot(a.x-t.x,a.y-t.y);if(o<r)r=o,s=a}),s){t.cd=1.7;let a=1+Math.min(6,Math.floor(t.held/2));for(let o=0;o<a;o++)this.shoot("building",{id:t.id,x:t.x,y:t.y,o:t.o},s,e.atk+n.age,0,0)}else t.cd=0.3}}if(!t.queue.length&&t.auto&&this.canPay(n,jt[t.auto].cost)&&n.age>=jt[t.auto].age&&n.pop<n.cap){let s=jt[t.auto];this.pay(n,s.cost),t.queue.push({u:t.auto,left:s.time,total:s.time})}let i=t.queue[0];if(!i)return;if(i.left>0)i.left-=Ni;if(i.left>0)return;if(i.u){if(n.pop+jt[i.u].pop>n.cap){if(this.tick%100===0)this.say(t.o,"warn",n.cap>=us?"Höchstgrenze erreicht":"Kein Platz mehr: Baue Häuser!");return}this.spawn(t,i.u)}else if(i.tech)if(i.tech==="age")n.age++,this.say(-1,"age",t.o,n.age,`${n.name} erreicht die ${Kn[n.age]}`);else n[i.tech]++,this.say(t.o,"tech",`${dn[i.tech].name} verbessert`);t.queue.shift()}spawn(t,e){let n=t.rally?.x??this.map.size/2,i=t.rally?.y??this.map.size/2,s=Math.atan2(i-t.y,n-t.x),r=this.addUnit(e,t.o,t.x+Math.cos(s)*(t.size*0.72+0.4),t.y+Math.sin(s)*(t.size*0.72+0.4));if(this.players[t.o].pop+=jt[e].pop,e==="villager"&&t.rallyRes){this.assignJob(r,t.rallyRes);return}if(t.rally){let a=t.rally.n?this.ents.get(t.rally.n):void 0;if(a)this.orderTarget(t.o,[r],a.id);else if(t.rally.n&&e==="villager"&&this.findNode("wood",t.rally.x,t.rally.y,6,t.o))this.orderTarget(t.o,[r],this.findNode("wood",t.rally.x,t.rally.y,6,t.o).id);else this.groupMove([r],t.rally.x+(this.rand()-0.5)*1.5,t.rally.y+(this.rand()-0.5)*1.5,!0)}}countPop(){for(let t of this.players)t.pop=0,t.cap=0;for(let t of this.units)this.players[t.o].pop+=jt[t.t].pop;for(let t of this.buildings)if(t.prog>=1)this.players[t.o].cap+=Xt[t.t].pop??0;for(let t of this.players)t.cap=Math.min(us,t.cap)}vision(){let t=this.map.size,e=new Map;this.players.forEach((i,s)=>{let r=e.get(i.team);if(r!==void 0)this.vis[s]=this.vis[r],this.explored[s]=this.explored[r];else e.set(i.team,s),this.vis[s].fill(0)});let n=(i,s,r,a)=>{let o=this.vis[i],l=this.explored[i],c=Math.max(0,Math.ceil(r-a-0.5)),u=Math.min(t-1,Math.floor(r+a-0.5));for(let h=c;h<=u;h++){let d=h+0.5-r,f=Math.sqrt(Math.max(0,a*a-d*d)),x=Math.max(0,Math.ceil(s-f-0.5)),y=Math.min(t-1,Math.floor(s+f-0.5));if(y>=x)o.fill(1,h*t+x,h*t+y+1),l.fill(1,h*t+x,h*t+y+1)}};for(let i of this.units)n(i.o,i.x,i.y,jt[i.t].sight);for(let i of this.buildings)if(n(i.o,i.x,i.y,(i.prog<1?3:Xt[i.t].sight)+i.size/2),i.t==="wonder"&&i.prog>=1)this.players.forEach((s,r)=>n(r,i.x,i.y,3))}dropGifts(){let t=this.map.size/2,e=this.rand()*6.28,n=this.players.length<=2?3:4;for(let i=0;i<n;i++){let s=3+this.rand()*this.map.size*0.13,r=e+i/n*6.28,a=this.nearestFree(t+Math.cos(r)*s,t+Math.sin(r)*s),o={k:3,id:this.nextId++,o:-1,x:a.x,y:a.y,until:this.time+$h,hp:1};this.ents.set(o.id,o),this.gifts.push(o)}this.say(-1,"sleigh",t,t,e)}openGift(t,e){let n=this.players[e.o];n.stats.gifts++;let i=100+n.age*40,s=Math.floor(this.rand()*6),r;if(s===0)n.food+=i,r=`${i} Nahrung`;else if(s===1)n.wood+=i,r=`${i} Holz`;else if(s===2)n.gold+=i,r=`${i} Gold`;else if(s===3)n.food+=80,n.wood+=80,n.gold+=80,r="je 80 von allem";else if(s===4&&n.pop<us-2){let a=n.age>=2?"knight":"spear";for(let o=0;o<2;o++)this.addUnit(a,e.o,t.x+o*0.6,t.y);r=n.age>=2?"zwei Ritter":"zwei Speerträger"}else{for(let a of this.units)if(a.o===e.o)a.hp=a.mhp;n.gold+=60,r="Plätzchen: alle geheilt, dazu 60 Gold"}this.say(e.o,"gift",r,t.x,t.y);for(let a of this.players)if(a.i!==e.o)this.say(a.i,"chat",e.o,"hat ein Geschenk geschnappt")}step(){if(this.tick++,this.pathBudget=30,this.winner>=0)return;this.countWorkers(),this.rebucket();for(let e of[...this.units])if(e.hp>0)this.stepUnit(e);this.separate();for(let e of[...this.buildings])if(e.hp>0)this.stepBuilding(e);let t=this.time;if(this.shots.length){let e=this.shots.filter((n)=>n.at<=t);this.shots=this.shots.filter((n)=>n.at>t);for(let n of e){let i=this.ents.get(n.target);if(n.splash){let s=new Set;if(this.near(n.x,n.y,n.splash,(r)=>{if(this.enemy(n.o,r.o)&&Math.hypot(r.x-n.x,r.y-n.y)<=n.splash)s.add(r)}),i?.k===1)s.add(i);for(let r of s)this.hurt(r,this.strike(n.ut,n.o,n.dmg*(r.k===0?0.7:1),r),n.o)}else if(i&&(i.k===0||i.k===1)&&!(i.k===0&&i.inside))this.hurt(i,this.strike(n.ut,n.o,n.dmg,i),n.o)}}if(t>=this.nextGift)this.nextGift=t+Yh,this.dropGifts();for(let e of[...this.gifts]){let n=null;if(this.near(e.x,e.y,1,(i)=>{if(!n&&Math.hypot(i.x-e.x,i.y-e.y)<0.95)n=i}),n)this.openGift(e,n);if(n||t>e.until)this.gifts.splice(this.gifts.indexOf(e),1),this.ents.delete(e.id)}for(let e of this.buildings)if(e.t==="wonder"&&e.prog>=1&&t-e.since>=Zr)this.win(this.players[e.o].team,`${this.players[e.o].name} hat den Weihnachtsbaum verteidigt`);if(this.countPop(),this.tick%3===0)this.vision()}}var zo=Object.keys(jt),jr=Object.keys(Xt),Rp=["tree","bush","mine"],Cp=25000;class Go{code;seats=[];clients=new Map;game=null;bots=[];paused=!1;emptySince=Date.now();standIns=new Map;constructor(t){this.code=t}join(t,e,n,i){this.emptySince=null;let s={pid:t,send:i,watch:n,known:new Map,synced:!1};this.clients.set(t,s);let r=this.seats.find((a)=>a.pid===t);if(r){if(r.on=!0,e)r.name=e}else if(!n&&!this.game){if(this.seats.length>=$s){let a=this.seats.findIndex((o)=>o.bot);if(a>=0)this.seats.splice(a,1)}if(this.seats.length<$s)r={pid:t,name:e||`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,on:!0,offAt:0},this.seats.push(r)}if(this.game)this.sync(s);this.lobby()}leave(t,e){let n=this.clients.get(t);if(!n||e&&n.send!==e)return;this.clients.delete(t);let i=this.seats.findIndex((s)=>s.pid===t);if(i>=0)this.seats[i].on=!1,this.seats[i].offAt=Date.now();if(this.clients.size===0)this.emptySince=Date.now();this.lobby()}freeColor(){for(let t=0;t<6;t++)if(!this.seats.some((e)=>e.color===t))return t;return 0}freeTeam(){for(let t=0;t<6;t++)if(!this.seats.some((e)=>e.team===t))return t;return 0}boss(){return(this.seats.find((t)=>t.pid&&t.on)??this.seats.find((t)=>t.pid))?.pid??null}lobby(){let t=this.boss();for(let e of this.clients.values()){let n={t:"lobby",code:this.code,you:this.seats.findIndex((i)=>i.pid===e.pid),boss:e.pid===t,phase:this.game?"game":"lobby",seats:this.seats.map(({name:i,color:s,team:r,bot:a,on:o})=>({name:i,color:s,team:r,bot:a,on:o||a>0})),watchers:[...this.clients.values()].filter((i)=>i.watch).length};e.send(JSON.stringify(n))}}receive(t,e){let n;try{n=JSON.parse(e)}catch{return}if(!n||typeof n!=="object")return;let i=this.clients.get(t);if(!i)return;let s=this.seats.findIndex((a)=>a.pid===t),r=this.boss()===t;switch(n.t){case"ping":i.send(JSON.stringify({t:"pong",at:n.at}));return;case"cmd":if(this.game&&s>=0&&!this.paused&&n.cmd&&typeof n.cmd==="object")try{this.game.command(s,n.cmd)}catch(a){console.error("Ungültiger Befehl",a)}return;case"shout":if(s>=0&&Zs[Number(n.i)])this.game?.events.push({to:-1,d:["chat",s,Zs[Number(n.i)]]});return;case"pause":if(this.game&&s>=0&&this.game.winner<0)this.paused=!this.paused,this.game.events.push({to:-1,d:["chat",s,this.paused?"macht Pause":"spielt weiter"]}),this.flush();return;case"again":if(r&&this.game&&this.game.winner>=0)this.endGame();return}if(this.game)return;if(n.t==="me"&&s>=0){let a=this.seats[s];if(typeof n.name==="string"&&n.name.trim())a.name=n.name.trim().slice(0,14);if(n.color==="next"){let o=a.color;do o=(o+1)%6;while(o!==a.color&&this.seats.some((l)=>l!==a&&l.color===o));a.color=o}if(n.team==="next")a.team=(a.team+1)%Math.max(2,this.seats.length)}if(r){let a=Number(n.i),o=this.seats[a];if(n.t==="bot+"&&this.seats.length<$s){let l=["Schneekönigin","Knecht Ruprecht","Nussknacker","Frau Holle","Krampus","Zimtstern"].filter((c)=>!this.seats.some((u)=>u.name===c));this.seats.push({pid:null,name:l[0]??"Computer",color:this.freeColor(),team:this.freeTeam(),bot:1,on:!0,offAt:0})}else if(n.t==="bot"&&o?.bot)o.bot=o.bot%3+1;else if(n.t==="kick"&&o&&o.pid!==t)this.seats.splice(a,1);else if(n.t==="team"&&o)o.team=(o.team+1)%Math.max(2,this.seats.length);else if(n.t==="start"){let l=this.start();if(l)i.send(JSON.stringify({t:"err",msg:l}));return}}this.lobby()}start(t=Math.random()*1e9|0){if(this.seats=this.seats.filter((e)=>e.bot||e.on),this.seats.length<2)return"Es fehlt ein Gegner. Füge einen Computer hinzu oder warte auf Mitspieler.";if(new Set(this.seats.map((e)=>e.team)).size<2)return"Alle sind im selben Team. Ändere mindestens ein Team.";this.game=new ko(this.seats.map((e)=>({name:e.name,team:e.team,color:e.color,bot:e.bot})),t),this.bots=this.seats.flatMap((e,n)=>e.bot?[new Jr(this.game,n,e.bot)]:[]),this.standIns.clear(),this.paused=!1;for(let e of this.clients.values())this.sync(e);return this.lobby(),null}endGame(){this.game=null,this.bots=[],this.seats=this.seats.filter((t)=>t.bot||t.on);for(let t of this.clients.values())if(t.known.clear(),t.synced=!1,!t.watch&&!this.seats.some((e)=>e.pid===t.pid)&&this.seats.length<$s)this.seats.push({pid:t.pid,name:`Spieler ${this.seats.length+1}`,color:this.freeColor(),team:this.freeTeam(),bot:0,on:!0,offAt:0});this.lobby()}sync(t){let e=this.game;t.known.clear(),t.synced=!0;let n=this.seats.findIndex((s)=>s.pid===t.pid),i={t:"start",you:n,size:e.map.size,seed:e.map.seed,terrain:e.map.terrain.join(""),starts:e.map.starts,nodes:e.nodes.map((s)=>[s.id,Rp.indexOf(s.t),s.tx,s.ty]),players:e.players.map(({name:s,color:r,team:a,bot:o})=>({name:s,color:r,team:a,bot:o})),explored:n>=0?e.explored[n].join(""):""};t.send(JSON.stringify(i))}tick(){let t=this.game;if(!t||this.paused)return;for(let n of this.bots)n.step();let e=Date.now();this.seats.forEach((n,i)=>{if(!n.pid)return;if(n.on)this.standIns.delete(i);else if(e-n.offAt>Cp){let s=this.standIns.get(i);if(!s)s=new Jr(t,i,2),this.standIns.set(i,s),t.events.push({to:-1,d:["news",`${n.name} ist weg, der Computer übernimmt`]});s.step()}}),t.step(),this.flush()}flush(){let t=this.game,e=t.map.size,n=new Map,i=new Map;for(let o of t.units){if(o.inside)continue;let l=[o.id,0,zo.indexOf(o.t),o.o,Math.round(o.x*32),Math.round(o.y*32),Math.ceil(o.hp/o.mhp*100),o.anim,(Math.round(o.dir/6.2832*64)%64+64)%64,o.carry>=3?o.ck==="food"?1:o.ck==="wood"?2:3:0];i.set(o.id,l),n.set(o.id,l.join())}for(let o of t.buildings){let l=[o.id,1,jr.indexOf(o.t),o.o,o.tx,o.ty,Math.ceil(o.hp/o.mhp*100),Math.floor(o.prog*100),t.players[o.o].age,o.queue.length?1:0];i.set(o.id,l),n.set(o.id,l.join())}for(let o of t.gifts){let l=[o.id,3,0,-1,Math.round(o.x*32),Math.round(o.y*32)];i.set(o.id,l),n.set(o.id,l.join())}let{events:s,gone:r}=t;t.events=[],t.gone=[];let a=t.players.map((o)=>[o.age,o.alive?1:0,o.pop,Math.round(o.stats.gathered),o.stats.kills,o.stats.lost,o.stats.gifts]);for(let o of this.clients.values()){if(!o.synced)continue;let l=this.seats.findIndex((v)=>v.pid===o.pid),u=l<0||t.winner>=0||!t.players[l].alive?null:t.vis[l],h=[],d=[],f=(v,S)=>!u||u[(S|0)*e+(v|0)]===1,x=(v)=>{if(!u||t.ally(l,v.o))return!0;for(let S=v.ty;S<v.ty+v.size;S++)for(let w=v.tx;w<v.tx+v.size;w++)if(u[S*e+w])return!0;return!1},y=new Set,m=(v)=>{let S=String(v),w=n.get(v);if(y.add(S),o.known.get(S)!==w)o.known.set(S,w),h.push(i.get(v))};for(let v of t.units)if(!v.inside&&(t.ally(l,v.o)||f(v.x,v.y)))m(v.id);for(let v of t.gifts)m(v.id);for(let v of t.buildings)if(x(v))m(v.id);else if(o.known.has(String(v.id)))y.add(String(v.id));for(let[v,S]of o.known){if(y.has(v)||v[0]==="b")continue;let w=S.split(",");if(w[1]==="1"&&u){let p=Xt[jr[Number(w[2])]].size,_=!1;for(let R=0;R<p;R++)for(let P=0;P<p;P++)if(u[(Number(w[5])+R)*e+Number(w[4])+P])_=!0;if(!_)continue}o.known.delete(v),d.push(Number(v))}let g=[];if(l>=0)for(let v of t.buildings){if(v.o!==l)continue;let S=[v.id,v.queue.map((_)=>[_.u??_.tech,Math.round((1-_.left/_.total)*50)*2]),v.rally?[v.rally.x,v.rally.y]:0,v.rallyRes??0,v.auto??0,v.held],w="b"+v.id,p=JSON.stringify(S);if(o.known.get(w)!==p)o.known.set(w,p),g.push(S)}let T=l>=0?t.players[l]:null,E={t:"s",k:t.tick,e:h,r:d,n:r,b:g,pl:a,pause:this.paused,v:s.filter((v)=>(v.to===-1||v.to===l)&&(!v.see||f(Number(v.d[v.d[0]==="shot"?1:2]),Number(v.d[v.d[0]==="shot"?2:3]))||v.d[0]==="shot"&&f(Number(v.d[3]),Number(v.d[4])))).map((v)=>v.d),me:T?[Math.floor(T.food),Math.floor(T.wood),Math.floor(T.gold),T.pop,T.cap,T.age,T.tools,T.weapons,T.armor,T.bell?1:0]:void 0};o.send(JSON.stringify(E))}}}var Qr=1000/hs;function Ip(t,e){try{let n=localStorage.getItem(t);if(n)return n;let i=e();return localStorage.setItem(t,i),i}catch{return e()}}var Pp=()=>Array.from({length:12},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),tu=Ip("wr-pid",Pp),Ho=()=>Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.random()*32|0]).join("");function eu(t,e,n,i,s){let r=null,a=!1,o=0,l=()=>`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/winterreich?${new URLSearchParams({room:t,pid:n?"tv"+tu:tu,name:e,watch:n?"1":"0"})}`,c=()=>{if(clearTimeout(o),a)return;r=new WebSocket(l()),r.onopen=()=>s(!0),r.onmessage=(h)=>i(JSON.parse(h.data)),r.onclose=()=>{if(a)return;s(!1),o=setTimeout(c,1200)}},u=()=>{if(!document.hidden&&r&&r.readyState>1)c()};return document.addEventListener("visibilitychange",u),c(),{local:!1,send:(h)=>{if(r?.readyState===1)r.send(JSON.stringify(h))},close:()=>{a=!0,clearTimeout(o),document.removeEventListener("visibilitychange",u),r?.close()}}}function Wo(t,e,n){let i=new Go("SOLO");i.join("me",t,e,(a)=>n(JSON.parse(a)));let s=performance.now(),r=setInterval(()=>{let a=performance.now();if(a-s>1000)s=a-Qr;while(a-s>=Qr)s+=Qr,i.tick()},25);return{local:!0,host:i,send:(a)=>i.receive("me",JSON.stringify(a)),close:()=>clearInterval(r)}}var zu="188";var Gu=0,Ml=1,Hu=2;var Xi=1,Wu=2,Is=3,Ps=0,cn=1,Sn=2,qi=0,Yi=1,hr=2,Sl=3,wl=4,Vu=5;var Ls=100,Xu=101,qu=102,Yu=103,$u=104,Zu=200,Ju=201,Ku=202,ju=203,Qu=204,td=205,ed=206,nd=207,id=208,sd=209,rd=210,ad=211,od=212,ld=213,cd=214,hd=0,ud=1,dd=2,Tl=3,fd=4,pd=5,md=6,gd=7,xd=0,_d=1,yd=2,qn=0,El=1,Al=2,Rl=3,ur=4,Cl=5,Il=6,Pl=7;var $i=301,bi=302,dr=303,fr=304,vd=1000,La=1001,bd=1002,mn=1003,Na=1004;var Ll=1005;var hn=1006,Md=1007;var Ns=1008;var Fn=1009,Sd=1010,wd=1011,pr=1012,Nl=1013,Mi=1014,Yn=1015,$n=1016,Dl=1017,Ul=1018,Zi=1020,Td=35902,Ed=35899,Ad=1021,Rd=1022,oi=1023,Ji=1026,li=1027,Da=1028,Fl=1029,Ki=1030,Ol=1031;var Bl=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,kl=35840,zl=35841,Gl=35842,Hl=35843,Wl=36196,Vl=37492,Xl=37496,ql=37488,Yl=37489,ka=37490,$l=37491,Zl=37808,Jl=37809,Kl=37810,jl=37811,Ql=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,ac=37819,oc=37820,lc=37821,cc=36492,hc=36494,uc=36495,dc=36283,fc=36284,za=36285,pc=36286;var mc=0,Cd=1,ji="",Ga="srgb",gc="srgb-linear",xc="linear",ve="srgb";var Id=512,Pd=513,Ld=514,_c=515,Nd=516,Dd=517,yc=518,vc=519;var bc=35048;var Mc="300 es",Sc=2000;function Lp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Np.Float16Array=Float16Array;function Dp(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ar(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ud(){let t=ar("canvas");return t.style.display="block",t}var nu={},Rs=null;function wc(...t){let e="THREE."+t.shift();if(Rs)Rs("log",e,...t);else console.log(e,...t)}function Fd(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Wt(...t){t=Fd(t);let e="THREE."+t.shift();if(Rs)Rs("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function zt(...t){t=Fd(t);let e="THREE."+t.shift();if(Rs)Rs("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Xn(...t){let e=t.join(" ");if(e in nu)return;nu[e]=!0,Wt(...t)}function Od(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Bd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ci{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,Ia=180/Math.PI;function Ds(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[t&255]+Ze[t>>8&255]+Ze[t>>16&255]+Ze[t>>24&255]+"-"+Ze[e&255]+Ze[e>>8&255]+"-"+Ze[e>>16&15|64]+Ze[e>>24&255]+"-"+Ze[n&63|128]+Ze[n>>8&255]+"-"+Ze[n>>16&255]+Ze[n>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function re(t,e,n){return Math.max(e,Math.min(n,t))}function Up(t,e){return(t%e+e)%e}function Xo(t,e,n){return(1-n)*t+n*e}function Ha(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Tc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fp(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Tc(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Op(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Tc(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class at{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],f=s[r+2],x=s[r+3];if(u!==x||o!==h||l!==d||c!==f){let y=o*h+l*d+c*f+u*x;if(y<0)h=-h,d=-d,f=-f,x=-x,y=-y;let m=1-a;if(y<0.9995){let g=Math.acos(y),T=Math.sin(g);m=Math.sin(m*g)/T,a=Math.sin(a*g)/T,o=o*m+h*a,l=l*m+d*a,c=c*m+f*a,u=u*m+x*a}else{o=o*m+h*a,l=l*m+d*a,c=c*m+f*a,u=u*m+x*a;let g=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=g,l*=g,c*=g,u*=g}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],d=s[r+2],f=s[r+3];return t[e]=a*f+c*u+o*d-l*h,t[e+1]=o*f+c*h+l*u-a*d,t[e+2]=l*f+c*d+a*h-o*u,t[e+3]=c*f-a*u-o*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),h=o(n/2),d=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"YXZ":this._x=h*c*u+l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"ZXY":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u-h*d*f;break;case"ZYX":this._x=h*c*u-l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u+h*d*f;break;case"YZX":this._x=h*c*u+l*d*f,this._y=l*d*u+h*c*f,this._z=l*c*f-h*d*u,this._w=l*c*u-h*d*f;break;case"XZY":this._x=h*c*u-l*d*f,this._y=l*d*u-h*c*f,this._z=l*c*f+h*d*u,this._w=l*c*u+h*d*f;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10],h=n+a+u;if(h>0){let d=0.5/Math.sqrt(h+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var qo=new D,iu=new On;class Yt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],f=n[8],x=i[0],y=i[3],m=i[6],g=i[1],T=i[4],E=i[7],v=i[2],S=i[5],w=i[8];return s[0]=r*x+a*g+o*v,s[3]=r*y+a*T+o*S,s[6]=r*m+a*E+o*w,s[1]=l*x+c*g+u*v,s[4]=l*y+c*T+u*S,s[7]=l*m+c*E+u*w,s[2]=h*x+d*g+f*v,s[5]=h*y+d*T+f*S,s[8]=h*m+d*E+f*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=c*r-a*l,h=a*o-c*s,d=l*s-r*o,f=e*u+n*h+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(i*l-c*n)*x,t[2]=(a*n-i*r)*x,t[3]=h*x,t[4]=(c*e-i*o)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*o-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Yo=new Yt,su=new Yt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ru=new Yt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Bp(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=As(s.r),s.g=As(s.g),s.b=As(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:su,fromXYZ:ru,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:su,fromXYZ:ru,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var oe=Bp();function ri(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function As(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var fs;class Ec{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(fs===void 0)fs=ar("canvas");fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ri(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ri(e[n]/255)*255);else e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var kp=0;class mr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push($o(i[r].image));else s.push($o(i[r]))}else s=$o(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function $o(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Ec.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Wt("Texture: Unable to serialize Texture."),{}}var zp=0,Zo=new D;class Ke extends ci{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ke.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ds(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=300;Ke.DEFAULT_ANISOTROPY=1;class Se{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],c=o[4],u=o[8],h=o[1],d=o[5],f=o[9],x=o[2],y=o[6],m=o[10];if(Math.abs(c-h)<0.01&&Math.abs(u-x)<0.01&&Math.abs(f-y)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(u+x)<0.1&&Math.abs(f+y)<0.1&&Math.abs(l+d+m-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,E=(d+1)/2,v=(m+1)/2,S=(c+h)/4,w=(u+x)/4,p=(f+y)/4;if(T>E&&T>v)if(T<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(T),i=S/n,s=w/n;else if(E>v)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=S/i,s=p/i;else if(v<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(v),n=w/s,i=p/s;return this.set(n,i,s,e),this}let g=Math.sqrt((y-f)*(y-f)+(u-x)*(u-x)+(h-c)*(h-c));if(Math.abs(g)<0.001)g=1;return this.x=(y-f)/g,this.y=(u-x)/g,this.z=(h-c)/g,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ac extends ci{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ke({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends Ac{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Wa extends Ke{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rc extends Ke{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ue{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,u,h,d,f,x,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,u,h,d,f,x,y)}set(t,e,n,i,s,r,a,o,l,c,u,h,d,f,x,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=u,m[14]=h,m[3]=d,m[7]=f,m[11]=x,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ps.setFromMatrixColumn(t,0).length(),s=1/ps.setFromMatrixColumn(t,1).length(),r=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=r*c,d=r*u,f=a*c,x=a*u;e[0]=o*c,e[4]=-o*u,e[8]=l,e[1]=d+f*l,e[5]=h-x*l,e[9]=-a*o,e[2]=x-h*l,e[6]=f+d*l,e[10]=r*o}else if(t.order==="YXZ"){let h=o*c,d=o*u,f=l*c,x=l*u;e[0]=h+x*a,e[4]=f*a-d,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-a,e[2]=d*a-f,e[6]=x+h*a,e[10]=r*o}else if(t.order==="ZXY"){let h=o*c,d=o*u,f=l*c,x=l*u;e[0]=h-x*a,e[4]=-r*u,e[8]=f+d*a,e[1]=d+f*a,e[5]=r*c,e[9]=x-h*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let h=r*c,d=r*u,f=a*c,x=a*u;e[0]=o*c,e[4]=f*l-d,e[8]=h*l+x,e[1]=o*u,e[5]=x*l+h,e[9]=d*l-f,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let h=r*o,d=r*l,f=a*o,x=a*l;e[0]=o*c,e[4]=x-h*u,e[8]=f*u+d,e[1]=u,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*u+f,e[10]=h-x*u}else if(t.order==="XZY"){let h=r*o,d=r*l,f=a*o,x=a*l;e[0]=o*c,e[4]=-u,e[8]=l*c,e[1]=h*u+x,e[5]=r*c,e[9]=d*u-f,e[2]=f*u-d,e[6]=a*c,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Hp)}lookAt(t,e,n){let i=this.elements;if(fn.subVectors(t,e),fn.lengthSq()===0)fn.z=1;if(fn.normalize(),gi.crossVectors(n,fn),gi.lengthSq()===0){if(Math.abs(n.z)===1)fn.x+=0.0001;else fn.z+=0.0001;fn.normalize(),gi.crossVectors(n,fn)}return gi.normalize(),ta.crossVectors(fn,gi),i[0]=gi.x,i[4]=ta.x,i[8]=fn.x,i[1]=gi.y,i[5]=ta.y,i[9]=fn.y,i[2]=gi.z,i[6]=ta.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],f=n[2],x=n[6],y=n[10],m=n[14],g=n[3],T=n[7],E=n[11],v=n[15],S=i[0],w=i[4],p=i[8],_=i[12],R=i[1],P=i[5],I=i[9],O=i[13],U=i[2],F=i[6],X=i[10],K=i[14],k=i[3],j=i[7],q=i[11],J=i[15];return s[0]=r*S+a*R+o*U+l*k,s[4]=r*w+a*P+o*F+l*j,s[8]=r*p+a*I+o*X+l*q,s[12]=r*_+a*O+o*K+l*J,s[1]=c*S+u*R+h*U+d*k,s[5]=c*w+u*P+h*F+d*j,s[9]=c*p+u*I+h*X+d*q,s[13]=c*_+u*O+h*K+d*J,s[2]=f*S+x*R+y*U+m*k,s[6]=f*w+x*P+y*F+m*j,s[10]=f*p+x*I+y*X+m*q,s[14]=f*_+x*O+y*K+m*J,s[3]=g*S+T*R+E*U+v*k,s[7]=g*w+T*P+E*F+v*j,s[11]=g*p+T*I+E*X+v*q,s[15]=g*_+T*O+E*K+v*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],u=t[6],h=t[10],d=t[14],f=t[3],x=t[7],y=t[11],m=t[15],g=o*d-l*h,T=a*d-l*u,E=a*h-o*u,v=r*d-l*c,S=r*h-o*c,w=r*u-a*c;return e*(x*g-y*T+m*E)-n*(f*g-y*v+m*S)+i*(f*T-x*v+m*w)-s*(f*E-x*S+y*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=t[9],h=t[10],d=t[11],f=t[12],x=t[13],y=t[14],m=t[15],g=e*a-n*r,T=e*o-i*r,E=e*l-s*r,v=n*o-i*a,S=n*l-s*a,w=i*l-s*o,p=c*x-u*f,_=c*y-h*f,R=c*m-d*f,P=u*y-h*x,I=u*m-d*x,O=h*m-d*y,U=g*O-T*I+E*P+v*R-S*_+w*p;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=(a*O-o*I+l*P)*F,t[1]=(i*I-n*O-s*P)*F,t[2]=(x*w-y*S+m*v)*F,t[3]=(h*S-u*w-d*v)*F,t[4]=(o*R-r*O-l*_)*F,t[5]=(e*O-i*R+s*_)*F,t[6]=(y*E-f*w-m*T)*F,t[7]=(c*w-h*E+d*T)*F,t[8]=(r*I-a*R+l*p)*F,t[9]=(n*R-e*I-s*p)*F,t[10]=(f*S-x*E+m*g)*F,t[11]=(u*E-c*S-d*g)*F,t[12]=(a*_-r*P-o*p)*F,t[13]=(e*P-n*_+i*p)*F,t[14]=(x*T-f*v-y*g)*F,t[15]=(c*v-u*T+h*g)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,u=a+a,h=s*l,d=s*c,f=s*u,x=r*c,y=r*u,m=a*u,g=o*l,T=o*c,E=o*u,{x:v,y:S,z:w}=n;return i[0]=(1-(x+m))*v,i[1]=(d+E)*v,i[2]=(f-T)*v,i[3]=0,i[4]=(d-E)*S,i[5]=(1-(h+m))*S,i[6]=(y+g)*S,i[7]=0,i[8]=(f+T)*w,i[9]=(y-g)*w,i[10]=(1-(h+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=ps.set(i[0],i[1],i[2]).length(),a=ps.set(i[4],i[5],i[6]).length(),o=ps.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Pn.copy(this);let l=1/r,c=1/a,u=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=c,Pn.elements[5]*=c,Pn.elements[6]*=c,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),f,x;if(o)f=s/(r-s),x=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),f,x;if(o)f=1/(r-s),x=r/(r-s);else if(a===2000)f=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var ps=new D,Pn=new ue,Gp=new D(0,0,0),Hp=new D(1,1,1),gi=new D,ta=new D,fn=new D,au=new ue,ou=new On;class Un{constructor(t=0,e=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(re(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-re(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(re(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(re(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class gr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Wp=0,lu=new D,ms=new On,Qn=new ue,ea=new D,Ks=new D,Vp=new D,Xp=new On,cu=new D(1,0,0),hu=new D(0,1,0),uu=new D(0,0,1),du={type:"added"},qp={type:"removed"},gs={type:"childadded",child:null},Jo={type:"childremoved",child:null},Ko=!0,jo=!0;class rn extends ci{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();let t=new D,e=new Un,n=new On,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Yt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ko,this.matrixWorldAutoUpdate=jo,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)ea.copy(t);else ea.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Qn.lookAt(Ks,ea,this.up);else Qn.lookAt(ea,Ks,this.up);if(this.quaternion.setFromRotationMatrix(Qn),i)Qn.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(Qn),this.quaternion.premultiply(ms.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return zt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),gs.child=t,this.dispatchEvent(gs),gs.child=null;else zt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(qp),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(t.shapes,u)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),h=r(t.skeletons),d=r(t.animations),f=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo=t}}rn.DEFAULT_UP=new D(0,1,0);class vi extends rn{constructor(){super();this.isGroup=!0,this.type="Group"}}var Yp={type:"move"};class xr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let y=e.getJointPose(x,n),m=this._getHandJoint(l,x);if(y!==null)m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius;m.visible=y!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=0.02,f=0.005;if(l.inputState.pinching&&h>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&h<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Yp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function Qo(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Up(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Qo(r,s,t+0.3333333333333333),this.g=Qo(r,s,t),this.b=Qo(r,s,t-0.3333333333333333)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=kd[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Wt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return oe.workingToColorSpace(Je.copy(this),t),Math.round(re(Je.r*255,0,255))*65536+Math.round(re(Je.g*255,0,255))*256+Math.round(re(Je.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);let{r:n,g:i,b:s}=Je,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t="srgb"){oe.workingToColorSpace(Je.copy(this),t);let{r:e,g:n,b:i}=Je;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(Ln),t.getHSL(Oi),Ln.s===0)Ln.h=Oi.h;if(Oi.s===0)Oi.h=Ln.h;let n=Xo(Ln.h,Oi.h,e),i=Xo(Ln.s,Oi.s,e),s=Xo(Ln.l,Oi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Je=new Gt;Gt.NAMES=kd;class _r extends rn{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var Nn=new D,ti=new D,tl=new D,ei=new D,xs=new D,_s=new D,fu=new D,el=new D,nl=new D,il=new D,sl=new Se,rl=new Se,al=new Se;class si{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Nn.subVectors(i,e),ti.subVectors(n,e),tl.subVectors(t,e);let r=Nn.dot(Nn),a=Nn.dot(ti),o=Nn.dot(tl),l=ti.dot(ti),c=ti.dot(tl),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*o-a*c)*h,f=(r*c-a*o)*h;return s.set(1-d-f,f,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,ei)===null)return!1;return ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,ei)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ei.x),o.addScaledVector(r,ei.y),o.addScaledVector(a,ei.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),al.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(sl,s.x),r.addScaledVector(rl,s.y),r.addScaledVector(al,s.z),r}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),ti.subVectors(t,e),Nn.cross(ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Nn.cross(ti).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return si.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;xs.subVectors(i,n),_s.subVectors(s,n),el.subVectors(t,n);let o=xs.dot(el),l=_s.dot(el);if(o<=0&&l<=0)return e.copy(n);nl.subVectors(t,i);let c=xs.dot(nl),u=_s.dot(nl);if(c>=0&&u<=c)return e.copy(i);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(xs,r);il.subVectors(t,s);let d=xs.dot(il),f=_s.dot(il);if(f>=0&&d<=f)return e.copy(s);let x=d*l-o*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(_s,a);let y=c*f-d*u;if(y<=0&&u-c>=0&&d-f>=0)return fu.subVectors(s,i),a=(u-c)/(u-c+(d-f)),e.copy(i).addScaledVector(fu,a);let m=1/(y+x+h);return r=x*m,a=h*m,e.copy(n).addScaledVector(xs,r).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class hi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,Dn);else Dn.fromBufferAttribute(s,r);Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();na.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();na.copy(n.boundingBox)}na.applyMatrix4(t.matrixWorld),this.union(na)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(js),ia.subVectors(this.max,js),ys.subVectors(t.a,js),vs.subVectors(t.b,js),bs.subVectors(t.c,js),!ol($p,ys,vs,bs,ia))return!1;xi.subVectors(vs,ys),_i.subVectors(bs,vs),Bi.subVectors(ys,bs);let e=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Bi.z,Bi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Bi.z,0,-Bi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Bi.y,Bi.x,0];if(!ol(e,ys,vs,bs,ia))return!1;return sa.crossVectors(xi,_i),e=[sa.x,sa.y,sa.z],ol(e,ys,vs,bs,ia)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Dn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var ni=[new D,new D,new D,new D,new D,new D,new D,new D],Dn=new D,na=new hi,ys=new D,vs=new D,bs=new D,xi=new D,_i=new D,Bi=new D,js=new D,ia=new D,sa=new D,ki=new D,$p=[1,0,0,0,1,0,0,0,1];function ol(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){ki.fromArray(t,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=n.dot(ki),u=i.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ne=new D,ra=new at,Zp=0;class sn extends ci{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Op(t,this.array)}}class Va extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xa extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Jp=new hi,Qs=new D,ll=new D;class Si{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Jp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Qs,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(ll)),this.expandByPoint(Qs.copy(t.center).sub(ll));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Kp=0,Mn=new ue,cl=new rn,Ms=new D,pn=new hi,tr=new hi,Hn=new D,aa=new D,oa=new D;class Re extends ci{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Lp(t))?Xa:Va)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new hi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(pn.setFromBufferAttribute(s),this.morphTargetsRelative)aa.addVectors(this.boundingBox.min,pn.min),oa.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(oa);else this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Si;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(tr.setFromBufferAttribute(a),this.morphTargetsRelative)aa.addVectors(pn.min,tr.min),oa.addVectors(pn.max,tr.max),pn.expandByPoint(aa),pn.expandByPoint(oa);else pn.expandByPoint(tr.min),pn.expandByPoint(tr.max)}pn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Hn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Hn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Hn.fromBufferAttribute(a,l),o)Ms.fromBufferAttribute(t,l),Hn.add(Ms);i=Math.max(i,n.distanceToSquared(Hn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let _=0;_<n.count;_++)a[_]=new D,o[_]=new D;let c=new D,u=new D,h=new D,d=new at,f=new at,x=new at,y=new D,m=new D;function g(_,R,P){l[_]=l[R]=l[P]=1,c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,P),d.fromBufferAttribute(s,_),f.fromBufferAttribute(s,R),x.fromBufferAttribute(s,P),u.sub(c),h.sub(c),f.sub(d),x.sub(d);let I=1/(f.x*x.y-x.x*f.y);if(!isFinite(I))return;y.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(I),a[_].add(y),a[R].add(y),a[P].add(y),o[_].add(m),o[R].add(m),o[P].add(m)}let T=this.groups;if(T.length===0)T=[{start:0,count:t.count}];for(let _=0,R=T.length;_<R;++_){let P=T[_],{start:I,count:O}=P;for(let U=I,F=Math.min(t.count,I+O);U<F;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let E=new D,v=new D,S=new D,w=new D;function p(_){S.fromBufferAttribute(i,_),w.copy(S);let R=a[_];if(E.copy(R),E.sub(S.multiplyScalar(S.dot(R))).normalize(),E.lengthSq()===0){if(Math.abs(w.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(w,E).normalize()}v.crossVectors(w,R);let I=v.dot(o[_])<0?-1:1;r.setXYZW(_,E.x,E.y,E.z,I)}for(let _=0,R=n.count;_<R;++_)if(l[_])p(_);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new D,s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D;if(t)for(let h=0,d=t.count;h<d;h+=3){let f=t.getX(h+0),x=t.getX(h+1),y=t.getX(h+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Hn.fromBufferAttribute(t,e),Hn.normalize(),t.setXYZ(e,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:u}=a,h=new l.constructor(o.length*c),d=0,f=0;for(let x=0,y=o.length;x<y;x++){if(a.isInterleavedBufferAttribute)d=o[x]*a.data.stride+a.offset;else d=o[x]*c;for(let m=0;m<c;m++)h[f++]=l[d++]}return new sn(h,c,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Re,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=t(h,n);o.push(d)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var hl=new D,jp=new D,Qp=new Yt;class Vn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=hl.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(hl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),i=this.coplanarPoint(hl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var tm=0;class wi extends ci{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Gt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Vn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new at().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var ii=new D,ul=new D,la=new D,ca=new D;class yr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){ul.copy(t).add(e).multiplyScalar(0.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(ul);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(la),a=ca.dot(this.direction),o=-ca.dot(la),l=ca.lengthSq(),c=Math.abs(1-r*r),u,h,d,f;if(c>0)if(u=r*o-a,h=r*a-o,f=s*c,u>=0)if(h>=-f)if(h<=f){let x=1/c;u*=x,h*=x,d=u*(u+r*h+2*a)+h*(r*u+h+2*o)+l}else h=s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else h=-s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else if(h<=-f)u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else if(h<=f)u=0,h=Math.min(Math.max(-s,-o),s),d=h*(h+2*o)+l;else u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(ul).addScaledVector(la,h);return d}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l;else n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l;if(c>=0)s=(t.min.y-h.y)*c,r=(t.max.y-h.y)*c;else s=(t.max.y-h.y)*c,r=(t.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(t.min.z-h.z)*u,o=(t.max.z-h.z)*u;else a=(t.max.z-h.z)*u,o=(t.min.z-h.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=t.x-r.x,h=t.y-r.y,d=t.z-r.z,f=e.x-r.x,x=e.y-r.y,y=e.z-r.z,m=n.x-r.x,g=n.y-r.y,T=n.z-r.z,E=Math.abs(o),v=Math.abs(l),S=Math.abs(c),w,p,_,R,P,I,O,U,F,X,K,k;if(E>=v&&E>=S)if(_=o,I=u,F=f,k=m,o>=0)w=l,p=c,R=h,P=d,O=x,U=y,X=g,K=T;else w=c,p=l,R=d,P=h,O=y,U=x,X=T,K=g;else if(v>=S)if(_=l,I=h,F=x,k=g,l>=0)w=c,p=o,R=d,P=u,O=y,U=f,X=T,K=m;else w=o,p=c,R=u,P=d,O=f,U=y,X=m,K=T;else if(_=c,I=d,F=y,k=T,c>=0)w=o,p=l,R=u,P=h,O=f,U=x,X=m,K=g;else w=l,p=o,R=h,P=u,O=x,U=f,X=g,K=m;if(_===0)return null;let j=w/_,q=p/_,J=1/_,At=R-j*I,Mt=P-q*I,Q=O-j*F,rt=U-q*F,Rt=X-j*k,Ut=K-q*k,Dt=Rt*rt-Ut*Q,St=At*Ut-Mt*Rt,he=Q*Mt-rt*At;if(i){if(Dt<0||St<0||he<0)return null}else if((Dt<0||St<0||he<0)&&(Dt>0||St>0||he>0))return null;let Qt=Dt+St+he;if(Qt===0)return null;let kt=J*(Dt*I+St*F+he*k);if(Qt>0?kt<0:kt>0)return null;return this.at(kt/Qt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vr extends wi{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var pu=new ue,zi=new yr,ha=new Si,mu=new D,ua=new D,da=new D,fa=new D,gu=new D,xu=new D,_u=new D,pa=new at,ma=new at,ga=new at,dl=new Se,xa=new Se,yu=new D,_a=new D;class an extends rn{constructor(t=new Re,e=new vr){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xa.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(dl.fromBufferAttribute(r[l],e),a)xa.addScaledVector(dl,u);else xa.addScaledVector(dl.sub(n),u)}n.add(xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ha.copy(n.boundingSphere),ha.applyMatrix4(s),zi.copy(t.ray).recast(t.near),ha.containsPoint(zi.origin)===!1){if(zi.intersectSphere(ha,mu)===null)return;if(zi.origin.distanceToSquared(mu)>(t.far-t.near)**2)return}if(pu.copy(s).invert(),zi.copy(t.ray).applyMatrix4(pu),n.boundingBox!==null){if(zi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,zi)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let f=0,x=h.length;f<x;f++){let y=h[f],m=r[y.materialIndex],g=Math.max(y.start,d.start),T=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let E=g,v=T;E<v;E+=3){let S=a.getX(E),w=a.getX(E+1),p=a.getX(E+2);if(i=ya(this,m,t,n,l,c,u,S,w,p),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let f=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let y=f,m=x;y<m;y+=3){let g=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);if(i=ya(this,r,t,n,l,c,u,g,T,E),i)i.faceIndex=Math.floor(y/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,x=h.length;f<x;f++){let y=h[f],m=r[y.materialIndex],g=Math.max(y.start,d.start),T=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let E=g,v=T;E<v;E+=3){let S=E,w=E+1,p=E+2;if(i=ya(this,m,t,n,l,c,u,S,w,p),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let f=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let y=f,m=x;y<m;y+=3){let g=y,T=y+1,E=y+2;if(i=ya(this,r,t,n,l,c,u,g,T,E),i)i.faceIndex=Math.floor(y/3),e.push(i)}}}}function em(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;_a.copy(o),_a.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(_a);if(c<n.near||c>n.far)return null;return{distance:c,point:_a.clone(),object:t}}function ya(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,ua),t.getVertexAttribute("position",l,da),t.getVertexAttribute("position",c,fa);let u=em(t,e,n,i,ua,da,fa,yu);if(u){let h=new D;if(si.getBarycoord(yu,ua,da,fa,h),s)t.getVertexAttribute("uv",o,pa),t.getVertexAttribute("uv",l,ma),t.getVertexAttribute("uv",c,ga),u.uv=new at().addScaledVector(pa,h.x).addScaledVector(ma,h.y).addScaledVector(ga,h.z);if(r)t.getVertexAttribute("uv1",o,pa),t.getVertexAttribute("uv1",l,ma),t.getVertexAttribute("uv1",c,ga),u.uv1=new at().addScaledVector(pa,h.x).addScaledVector(ma,h.y).addScaledVector(ga,h.z);if(a){if(t.getVertexAttribute("normal",o,gu),t.getVertexAttribute("normal",l,xu),t.getVertexAttribute("normal",c,_u),u.normal=new D().addScaledVector(gu,h.x).addScaledVector(xu,h.y).addScaledVector(_u,h.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new D,materialIndex:0};si.getNormal(ua,da,fa,d.normal),u.face=d,u.barycoord=h}return u}class Us extends Ke{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,u,h){super(null,r,a,o,l,c,i,s,u,h);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai extends sn{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Ss=new ue,vu=new ue,va=[],bu=new hi,nm=new ue,er=new an,nr=new Si;class br extends an{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nm)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new hi;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),bu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Si;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),nr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Ss),vu.multiplyMatrices(n,Ss),er.matrixWorld=vu,er.raycast(t,va);for(let r=0,a=va.length;r<a;r++){let o=va[r];o.instanceId=s,o.object=this,e.push(o)}va.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Us(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Gi=new Si,im=new at(0.5,0.5),ba=new D;class Wi{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,s=new Vn,r=new Vn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],x=s[9],y=s[10],m=s[11],g=s[12],T=s[13],E=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-g).normalize(),i[1].setComponents(l+r,d+c,m+f,v+g).normalize(),i[2].setComponents(l+a,d+u,m+x,v+T).normalize(),i[3].setComponents(l-a,d-u,m-x,v-T).normalize(),n)i[4].setComponents(o,h,y,E).normalize(),i[5].setComponents(l-o,d-h,m-y,v-E).normalize();else if(i[4].setComponents(l-o,d-h,m-y,v-E).normalize(),e===2000)i[5].setComponents(l+o,d+h,m+y,v+E).normalize();else if(e===2001)i[5].setComponents(o,h,y,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=im.distanceTo(t.center);return Gi.radius=0.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ba.x=i.normal.x>0?t.max.x:t.min.x,ba.y=i.normal.y>0?t.max.y:t.min.y,ba.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Mu=new ue;class qa{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Mu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Wi;n[i].setFromProjectionMatrix(Mu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Wi;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new qa().copy(this)}}class Cc extends wi{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Su=new ue,xl=new yr,Ma=new Si,Sa=new D;class Mr extends rn{constructor(t=new Re,e=new Cc){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=s,t.ray.intersectsSphere(Ma)===!1)return;Su.copy(i).invert(),xl.copy(t.ray).applyMatrix4(Su);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let f=h,x=d;f<x;f++){let y=l.getX(f);Sa.fromBufferAttribute(u,y),wu(Sa,y,o,i,t,e,this)}}else{let h=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let f=h,x=d;f<x;f++)Sa.fromBufferAttribute(u,f),wu(Sa,f,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wu(t,e,n,i,s,r,a){let o=xl.distanceSqToPoint(t);if(o<n){let l=new D;xl.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ya extends Ke{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ti extends Ke{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class $a extends Ti{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Za extends Ke{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ei extends Re{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=0,d=0;f("z","y","x",-1,-1,n,e,t,r,s,0),f("z","y","x",1,-1,n,e,-t,r,s,1),f("x","z","y",1,1,t,n,e,i,r,2),f("x","z","y",1,-1,t,n,-e,i,r,3),f("x","y","z",1,-1,t,e,n,i,s,4),f("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(u,2));function f(x,y,m,g,T,E,v,S,w,p,_){let R=E/w,P=v/p,I=E/2,O=v/2,U=S/2,F=w+1,X=p+1,K=0,k=0,j=new D;for(let q=0;q<X;q++){let J=q*P-O;for(let At=0;At<F;At++){let Mt=At*R-I;j[x]=Mt*g,j[y]=J*T,j[m]=U,l.push(j.x,j.y,j.z),j[x]=0,j[y]=0,j[m]=S>0?1:-1,c.push(j.x,j.y,j.z),u.push(At/w),u.push(1-q/p),K+=1}}for(let q=0;q<p;q++)for(let J=0;J<w;J++){let At=h+J+F*q,Mt=h+J+F*(q+1),Q=h+(J+1)+F*(q+1),rt=h+(J+1)+F*q;o.push(At,Mt,rt),o.push(Mt,Q,rt),k+=6}a.addGroup(d,k,_),d+=k,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ai extends Re{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],f=0,x=[],y=n/2,m=0;if(g(),r===!1){if(t>0)T(!0);if(e>0)T(!1)}this.setIndex(c),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function g(){let E=new D,v=new D,S=0,w=(e-t)/n;for(let p=0;p<=s;p++){let _=[],R=p/s,P=R*(e-t)+t;for(let I=0;I<=i;I++){let O=I/i,U=O*o+a,F=Math.sin(U),X=Math.cos(U);v.x=P*F,v.y=-R*n+y,v.z=P*X,u.push(v.x,v.y,v.z),E.set(F,w,X).normalize(),h.push(E.x,E.y,E.z),d.push(O,1-R),_.push(f++)}x.push(_)}for(let p=0;p<i;p++)for(let _=0;_<s;_++){let R=x[_][p],P=x[_+1][p],I=x[_+1][p+1],O=x[_][p+1];if(t>0||_!==0)c.push(R,P,O),S+=3;if(e>0||_!==s-1)c.push(P,I,O),S+=3}l.addGroup(m,S,0),m+=S}function T(E){let v=f,S=new at,w=new D,p=0,_=E===!0?t:e,R=E===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,y*R,0),h.push(0,R,0),d.push(0.5,0.5),f++;let P=f;for(let I=0;I<=i;I++){let U=I/i*o+a,F=Math.cos(U),X=Math.sin(U);w.x=_*X,w.y=y*R,w.z=_*F,u.push(w.x,w.y,w.z),h.push(0,R,0),S.x=F*0.5+0.5,S.y=X*0.5*R+0.5,d.push(S.x,S.y),f++}for(let I=0;I<i;I++){let O=v+I,U=P+I;if(E===!0)c.push(U,U+1,O);else c.push(U+1,U,O);p+=3}l.addGroup(m,p,E===!0?1:2),m+=p}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sr extends Ai{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Sr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ja extends Re{constructor(t=[],e=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(s.slice(),3)),this.setAttribute("uv",new ce(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(g){let T=new D,E=new D,v=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],T),d(e[S+1],E),d(e[S+2],v),o(T,E,v,g)}function o(g,T,E,v){let S=v+1,w=[];for(let p=0;p<=S;p++){w[p]=[];let _=g.clone().lerp(E,p/S),R=T.clone().lerp(E,p/S),P=S-p;for(let I=0;I<=P;I++)if(I===0&&p===S)w[p][I]=_;else w[p][I]=_.clone().lerp(R,I/P)}for(let p=0;p<S;p++)for(let _=0;_<2*(S-p)-1;_++){let R=Math.floor(_/2);if(_%2===0)h(w[p][R+1]),h(w[p+1][R]),h(w[p][R]);else h(w[p][R+1]),h(w[p+1][R+1]),h(w[p+1][R])}}function l(g){let T=new D;for(let E=0;E<s.length;E+=3)T.x=s[E+0],T.y=s[E+1],T.z=s[E+2],T.normalize().multiplyScalar(g),s[E+0]=T.x,s[E+1]=T.y,s[E+2]=T.z}function c(){let g=new D;for(let T=0;T<s.length;T+=3){g.x=s[T+0],g.y=s[T+1],g.z=s[T+2];let E=y(g)/2/Math.PI+0.5,v=m(g)/Math.PI+0.5;r.push(E,1-v)}f(),u()}function u(){for(let g=0;g<r.length;g+=6){let T=r[g+0],E=r[g+2],v=r[g+4],S=Math.max(T,E,v),w=Math.min(T,E,v);if(S>0.9&&w<0.1){if(T<0.2)r[g+0]+=1;if(E<0.2)r[g+2]+=1;if(v<0.2)r[g+4]+=1}}}function h(g){s.push(g.x,g.y,g.z)}function d(g,T){let E=g*3;T.x=t[E+0],T.y=t[E+1],T.z=t[E+2]}function f(){let g=new D,T=new D,E=new D,v=new D,S=new at,w=new at,p=new at;for(let _=0,R=0;_<s.length;_+=9,R+=6){g.set(s[_+0],s[_+1],s[_+2]),T.set(s[_+3],s[_+4],s[_+5]),E.set(s[_+6],s[_+7],s[_+8]),S.set(r[R+0],r[R+1]),w.set(r[R+2],r[R+3]),p.set(r[R+4],r[R+5]),v.copy(g).add(T).add(E).divideScalar(3);let P=y(v);x(S,R+0,g,P),x(w,R+2,T,P),x(p,R+4,E,P)}}function x(g,T,E,v){if(v<0&&g.x===1)r[T]=g.x-1;if(E.x===0&&E.z===0)r[T]=v/2/Math.PI+0.5}function y(g){return Math.atan2(g.z,-g.x)}function m(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.vertices,t.indices,t.radius,t.detail)}}class wr extends Ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e);this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wr(t.radius,t.detail)}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],h=n[i+1]-c,d=(r-c)/h;return(i+d)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new at:new D);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],s=[],r=[],a=new D,o=new ue;for(let d=0;d<=t;d++){let f=d/t;i[d]=this.getTangentAt(f,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(u<=l)l=u,n.set(0,1,0);if(h<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(re(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,f))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(re(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)d=-d;for(let f=1;f<=t;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Tr extends Tn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new at){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=o-this.aX,d=l-this.aY;o=h*c-d*u+this.aX,l=h*u+d*c+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ic extends Tr{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Tu=new D,Eu=new D,fl=new Pc,pl=new Pc,ml=new Pc;class Lc extends Tn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Eu.subVectors(i[0],i[1]).add(i[0]),l=Eu;let u=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Tu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Tu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(c),d);if(x<0.0001)x=1;if(f<0.0001)f=x;if(y<0.0001)y=x;fl.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,f,x,y),pl.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,f,x,y),ml.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,f,x,y)}else if(this.curveType==="catmullrom")fl.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),pl.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),ml.initCatmullRom(l.z,u.z,h.z,c.z,this.tension);return n.set(fl.calc(o),pl.calc(o),ml.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Au(t,e,n,i,s){let r=(i-e)*0.5,a=(s-n)*0.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function sm(t,e){let n=1-t;return n*n*e}function rm(t,e){return 2*(1-t)*t*e}function am(t,e){return t*t*e}function sr(t,e,n,i){return sm(t,e)+rm(t,n)+am(t,i)}function om(t,e){let n=1-t;return n*n*n*e}function lm(t,e){let n=1-t;return 3*n*n*t*e}function cm(t,e){return 3*(1-t)*t*t*e}function hm(t,e){return t*t*t*e}function rr(t,e,n,i,s){return om(t,e)+lm(t,n)+cm(t,i)+hm(t,s)}class Ka extends Tn{constructor(t=new at,e=new at,n=new at,i=new at){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(rr(t,i.x,s.x,r.x,a.x),rr(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nc extends Tn{constructor(t=new D,e=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(rr(t,i.x,s.x,r.x,a.x),rr(t,i.y,s.y,r.y,a.y),rr(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ja extends Tn{constructor(t=new at,e=new at){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dc extends Tn{constructor(t=new D,e=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qa extends Tn{constructor(t=new at,e=new at,n=new at){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(sr(t,i.x,s.x,r.x),sr(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uc extends Tn{constructor(t=new D,e=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(sr(t,i.x,s.x,r.x),sr(t,i.y,s.y,r.y),sr(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class to extends Tn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Au(a,o.x,l.x,c.x,u.x),Au(a,o.y,l.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var _l=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:Lc,CubicBezierCurve:Ka,CubicBezierCurve3:Nc,EllipseCurve:Tr,LineCurve:ja,LineCurve3:Dc,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:Uc,SplineCurve:to});class Fc extends Tn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new _l[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Pa extends Fc{constructor(t){super();if(this.type="Path",this.currentPoint=new at,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ja(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Qa(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new Ka(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new to(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new Tr(t,e,n,i,s,r,a,o);if(this.curves.length>0){let u=l.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Er extends Pa{constructor(t){super(t);this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Pa().fromJSON(i))}return this}}function um(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=zd(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=gm(t,e,r,n);if(t.length>80*n){o=t[0],l=t[1];let u=o,h=l;for(let d=n;d<s;d+=n){let f=t[d],x=t[d+1];if(f<o)o=f;if(x<l)l=x;if(f>u)u=f;if(x>h)h=x}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return or(r,a,n,o,l,c,0),a}function zd(t,e,n,i,s){let r;if(s===Am(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Ru(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Ru(a/i|0,t[a],t[a+1],r);if(r&&Cs(r,r.next))cr(r),r=r.next;return r}function Vi(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Cs(n,n.next)||Te(n.prev,n,n.next)===0)){if(cr(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function or(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)bm(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?fm(t,i,s,r):dm(t)){e.push(l.i,t.i,c.i),cr(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!a)or(Vi(t),e,n,i,s,r,1);else if(a===1)t=pm(Vi(t),e),or(t,e,n,i,s,r,2);else if(a===2)mm(t,e,n,i,s,r);break}}}function dm(t){let e=t.prev,n=t,i=t.next;if(Te(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=i.next;while(x!==e){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&ir(s,o,r,l,a,c,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function fm(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Te(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(u,h,d),y=Math.max(o,l,c),m=Math.max(u,h,d),g=yl(f,x,e,n,i),T=yl(y,m,e,n,i),{prevZ:E,nextZ:v}=t;while(E&&E.z>=g&&v&&v.z<=T){if(E.x>=f&&E.x<=y&&E.y>=x&&E.y<=m&&E!==s&&E!==a&&ir(o,u,l,h,c,d,E.x,E.y)&&Te(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&ir(o,u,l,h,c,d,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}while(E&&E.z>=g){if(E.x>=f&&E.x<=y&&E.y>=x&&E.y<=m&&E!==s&&E!==a&&ir(o,u,l,h,c,d,E.x,E.y)&&Te(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(v&&v.z<=T){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&ir(o,u,l,h,c,d,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function pm(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Cs(i,s)&&Hd(i,n,n.next,s)&&lr(i,s)&&lr(s,i))e.push(i.i,n.i,s.i),cr(n),cr(n.next),n=t=s;n=n.next}while(n!==t);return Vi(n)}function mm(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&wm(a,o)){let l=Wd(a,o);a=Vi(a,a.next),l=Vi(l,l.next),or(a,e,n,i,s,r,0),or(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function gm(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=zd(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Sm(c))}s.sort(xm);for(let r=0;r<s.length;r++)n=_m(s[r],n);return n}function xm(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function _m(t,e){let n=ym(t,e);if(!n)return e;let i=Wd(n,t);return Vi(i,i.next),Vi(n,n.next)}function ym(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(Cs(t,n))return n;do{if(Cs(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r){if(r=h,a=n.x<n.next.x?n:n.next,h===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Gd(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);if(lr(n,t)&&(h<u||h===u&&(n.x>a.x||n.x===a.x&&vm(a,n))))a=n,u=h}n=n.next}while(n!==o);return a}function vm(t,e){return Te(t.prev,t,e.prev)<0&&Te(e.next,t,t.next)<0}function bm(t,e,n,i){let s=t;do{if(s.z===0)s.z=yl(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function yl(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Sm(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Gd(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function ir(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&Gd(t,e,n,i,s,r,a,o)}function wm(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Tm(t,e)&&(lr(t,e)&&lr(e,t)&&Em(t,e)&&(Te(t.prev,t,e.prev)||Te(t,e.prev,e))||Cs(t,e)&&Te(t.prev,t,t.next)>0&&Te(e.prev,e,e.next)>0)}function Te(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Cs(t,e){return t.x===e.x&&t.y===e.y}function Hd(t,e,n,i){let s=Ta(Te(t,e,n)),r=Ta(Te(t,e,i)),a=Ta(Te(n,i,t)),o=Ta(Te(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&wa(t,n,e))return!0;if(r===0&&wa(t,i,e))return!0;if(a===0&&wa(n,t,i))return!0;if(o===0&&wa(n,e,i))return!0;return!1}function wa(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Ta(t){return t>0?1:t<0?-1:0}function Tm(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Hd(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function lr(t,e){return Te(t.prev,t,t.next)<0?Te(t,e,t.next)>=0&&Te(t,t.prev,e)>=0:Te(t,e,t.prev)<0||Te(t,t.next,e)<0}function Em(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Wd(t,e){let n=vl(t.i,t.x,t.y),i=vl(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ru(t,e,n,i){let s=vl(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function cr(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function vl(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class Vd{static triangulate(t,e,n=2){return um(t,e,n)}}class Hi{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Hi.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Cu(t),Iu(n,t);let r=t.length;e.forEach(Cu);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,Iu(n,e[o]);let a=Vd.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Cu(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Iu(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ar extends Re{constructor(t=new Er([new at(0.5,0.5),new at(-0.5,0.5),new at(-0.5,-0.5),new at(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new ce(i,3)),this.setAttribute("uv",new ce(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:0.2,f=e.bevelSize!==void 0?e.bevelSize:d-0.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Rm,T,E=!1,v,S,w,p;if(m){T=m.getSpacedPoints(c),E=!0,h=!1;let et=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(c,et),S=new D,w=new D,p=new D}if(!h)y=0,d=0,f=0,x=0;let _=a.extractPoints(l),{shape:R,holes:P}=_;if(!Hi.isClockWise(R))R=R.reverse();for(let et=0,lt=P.length;et<lt;et++){let ht=P[et];if(Hi.isClockWise(ht))P[et]=ht.reverse()}function O(et){let wt=et[0];for(let Tt=1;Tt<=et.length;Tt++){let Ft=Tt%et.length,Nt=et[Ft],ie=Nt.x-wt.x,ee=Nt.y-wt.y,pe=ie*ie+ee*ee,N=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(wt.x),Math.abs(wt.y)),De=0.000000000000000000010000000000000001*N*N;if(pe<=De){et.splice(Ft,1),Tt--;continue}wt=Nt}}O(R),P.forEach(O);let U=P.length,F=R;for(let et=0;et<U;et++){let lt=P[et];R=R.concat(lt)}function X(et,lt,ht){if(!lt)zt("ExtrudeGeometry: vec does not exist");return et.clone().addScaledVector(lt,ht)}let K=R.length;function k(et,lt,ht){let wt,Tt,Ft,Nt=et.x-lt.x,ie=et.y-lt.y,ee=ht.x-et.x,pe=ht.y-et.y,N=Nt*Nt+ie*ie,De=Nt*pe-ie*ee;if(Math.abs(De)>Number.EPSILON){let Zt=Math.sqrt(N),Ie=Math.sqrt(ee*ee+pe*pe),ft=lt.x-ie/Zt,ge=lt.y+Nt/Zt,Ht=ht.x-pe/Ie,qt=ht.y+ee/Ie,Ue=((Ht-ft)*pe-(qt-ge)*ee)/(Nt*pe-ie*ee);wt=ft+Nt*Ue-et.x,Tt=ge+ie*Ue-et.y;let A=wt*wt+Tt*Tt;if(A<=2)return new at(wt,Tt);else Ft=Math.sqrt(A/2)}else{let Zt=!1;if(Nt>Number.EPSILON){if(ee>Number.EPSILON)Zt=!0}else if(Nt<-Number.EPSILON){if(ee<-Number.EPSILON)Zt=!0}else if(Math.sign(ie)===Math.sign(pe))Zt=!0;if(Zt)wt=-ie,Tt=Nt,Ft=Math.sqrt(N);else wt=Nt,Tt=ie,Ft=Math.sqrt(N/2)}return new at(wt/Ft,Tt/Ft)}let j=[];for(let et=0,lt=F.length,ht=lt-1,wt=et+1;et<lt;et++,ht++,wt++){if(ht===lt)ht=0;if(wt===lt)wt=0;j[et]=k(F[et],F[ht],F[wt])}let q=[],J,At=j.concat();for(let et=0,lt=U;et<lt;et++){let ht=P[et];J=[];for(let wt=0,Tt=ht.length,Ft=Tt-1,Nt=wt+1;wt<Tt;wt++,Ft++,Nt++){if(Ft===Tt)Ft=0;if(Nt===Tt)Nt=0;J[wt]=k(ht[wt],ht[Ft],ht[Nt])}q.push(J),At=At.concat(J)}let Mt;if(y===0)Mt=Hi.triangulateShape(F,P);else{let et=[],lt=[];for(let ht=0;ht<y;ht++){let wt=ht/y,Tt=d*Math.cos(wt*Math.PI/2),Ft=f*Math.sin(wt*Math.PI/2)+x;for(let Nt=0,ie=F.length;Nt<ie;Nt++){let ee=X(F[Nt],j[Nt],Ft);if(St(ee.x,ee.y,-Tt),wt===0)et.push(ee)}for(let Nt=0,ie=U;Nt<ie;Nt++){let ee=P[Nt];J=q[Nt];let pe=[];for(let N=0,De=ee.length;N<De;N++){let Zt=X(ee[N],J[N],Ft);if(St(Zt.x,Zt.y,-Tt),wt===0)pe.push(Zt)}if(wt===0)lt.push(pe)}}Mt=Hi.triangulateShape(et,lt)}let Q=Mt.length,rt=f+x;for(let et=0;et<K;et++){let lt=h?X(R[et],At[et],rt):R[et];if(!E)St(lt.x,lt.y,0);else w.copy(v.normals[0]).multiplyScalar(lt.x),S.copy(v.binormals[0]).multiplyScalar(lt.y),p.copy(T[0]).add(w).add(S),St(p.x,p.y,p.z)}for(let et=1;et<=c;et++)for(let lt=0;lt<K;lt++){let ht=h?X(R[lt],At[lt],rt):R[lt];if(!E)St(ht.x,ht.y,u/c*et);else w.copy(v.normals[et]).multiplyScalar(ht.x),S.copy(v.binormals[et]).multiplyScalar(ht.y),p.copy(T[et]).add(w).add(S),St(p.x,p.y,p.z)}for(let et=y-1;et>=0;et--){let lt=et/y,ht=d*Math.cos(lt*Math.PI/2),wt=f*Math.sin(lt*Math.PI/2)+x;for(let Tt=0,Ft=F.length;Tt<Ft;Tt++){let Nt=X(F[Tt],j[Tt],wt);St(Nt.x,Nt.y,u+ht)}for(let Tt=0,Ft=P.length;Tt<Ft;Tt++){let Nt=P[Tt];J=q[Tt];for(let ie=0,ee=Nt.length;ie<ee;ie++){let pe=X(Nt[ie],J[ie],wt);if(!E)St(pe.x,pe.y,u+ht);else St(pe.x,pe.y+T[c-1].y,T[c-1].x+ht)}}}Rt(),Ut();function Rt(){let et=i.length/3;if(h){let lt=0,ht=K*lt;for(let wt=0;wt<Q;wt++){let Tt=Mt[wt];he(Tt[2]+ht,Tt[1]+ht,Tt[0]+ht)}lt=c+y*2,ht=K*lt;for(let wt=0;wt<Q;wt++){let Tt=Mt[wt];he(Tt[0]+ht,Tt[1]+ht,Tt[2]+ht)}}else{for(let lt=0;lt<Q;lt++){let ht=Mt[lt];he(ht[2],ht[1],ht[0])}for(let lt=0;lt<Q;lt++){let ht=Mt[lt];he(ht[0]+K*c,ht[1]+K*c,ht[2]+K*c)}}n.addGroup(et,i.length/3-et,0)}function Ut(){let et=i.length/3,lt=0;Dt(F,lt),lt+=F.length;for(let ht=0,wt=P.length;ht<wt;ht++){let Tt=P[ht];Dt(Tt,lt),lt+=Tt.length}n.addGroup(et,i.length/3-et,1)}function Dt(et,lt){let ht=et.length;while(--ht>=0){let wt=ht,Tt=ht-1;if(Tt<0)Tt=et.length-1;for(let Ft=0,Nt=c+y*2;Ft<Nt;Ft++){let ie=K*Ft,ee=K*(Ft+1),pe=lt+wt+ie,N=lt+Tt+ie,De=lt+Tt+ee,Zt=lt+wt+ee;Qt(pe,N,De,Zt)}}}function St(et,lt,ht){o.push(et),o.push(lt),o.push(ht)}function he(et,lt,ht){kt(et),kt(lt),kt(ht);let wt=i.length/3,Tt=g.generateTopUV(n,i,wt-3,wt-2,wt-1);le(Tt[0]),le(Tt[1]),le(Tt[2])}function Qt(et,lt,ht,wt){kt(et),kt(lt),kt(wt),kt(lt),kt(ht),kt(wt);let Tt=i.length/3,Ft=g.generateSideWallUV(n,i,Tt-6,Tt-3,Tt-2,Tt-1);le(Ft[0]),le(Ft[1]),le(Ft[3]),le(Ft[1]),le(Ft[2]),le(Ft[3])}function kt(et){i.push(o[et*3+0]),i.push(o[et*3+1]),i.push(o[et*3+2])}function le(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cm(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new _l[i.type]().fromJSON(i);return new Ar(n,t.options)}}var Rm={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new at(r,a),new at(o,l),new at(c,u)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],y=e[r*3],m=e[r*3+1],g=e[r*3+2];if(Math.abs(o-u)<Math.abs(a-c))return[new at(a,1-l),new at(c,1-h),new at(d,1-x),new at(y,1-g)];else return[new at(o,1-l),new at(u,1-h),new at(f,1-x),new at(m,1-g)]}};function Cm(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Qi extends Re{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=t/a,h=e/o,d=[],f=[],x=[],y=[];for(let m=0;m<c;m++){let g=m*h-r;for(let T=0;T<l;T++){let E=T*u-s;f.push(E,-g,0),x.push(0,0,1),y.push(T/a),y.push(1-m/o)}}for(let m=0;m<o;m++)for(let g=0;g<a;g++){let T=g+l*m,E=g+l*(m+1),v=g+1+l*(m+1),S=g+1+l*m;d.push(T,E,S),d.push(E,v,S)}this.setIndex(d),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Rr extends Re{constructor(t=0.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],u=t,h=(e-t)/i,d=new D,f=new at;for(let x=0;x<=i;x++){for(let y=0;y<=n;y++){let m=s+y/n*r;d.x=u*Math.cos(m),d.y=u*Math.sin(m),o.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/e+1)/2,f.y=(d.y/e+1)/2,c.push(f.x,f.y)}u+=h}for(let x=0;x<i;x++){let y=x*(n+1);for(let m=0;m<n;m++){let g=m+y,T=g,E=g+n+1,v=g+n+2,S=g+1;a.push(T,E,S),a.push(E,v,S)}}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Cr extends Re{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new D,h=new D,d=[],f=[],x=[],y=[];for(let m=0;m<=n;m++){let g=[],T=m/n,E=r+T*a,v=t*Math.cos(E),S=Math.sqrt(t*t-v*v),w=0;if(m===0&&r===0)w=0.5/e;else if(m===n&&o===Math.PI)w=-0.5/e;for(let p=0;p<=e;p++){let _=p/e,R=i+_*s;u.x=-S*Math.cos(R),u.y=v,u.z=S*Math.sin(R),f.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),y.push(_+w,1-T),g.push(l++)}c.push(g)}for(let m=0;m<n;m++)for(let g=0;g<e;g++){let T=c[m][g+1],E=c[m][g],v=c[m+1][g],S=c[m+1][g+1];if(m!==0||r>0)d.push(T,E,S);if(m!==n-1||o<Math.PI)d.push(E,v,S)}this.setIndex(d),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ir extends Re{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],u=[],h=new D,d=new D,f=new D;for(let x=0;x<=n;x++){let y=r+x/n*a;for(let m=0;m<=i;m++){let g=m/i*s;d.x=(t+e*Math.cos(y))*Math.cos(g),d.y=(t+e*Math.cos(y))*Math.sin(g),d.z=e*Math.sin(y),l.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),u.push(m/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let y=1;y<=i;y++){let m=(i+1)*x+y-1,g=(i+1)*(x-1)+y-1,T=(i+1)*(x-1)+y,E=(i+1)*x+y;o.push(m,g,E),o.push(g,T,E)}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ts(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Pu(s))if(s.isRenderTargetTexture)Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function je(t){let e={};for(let n=0;n<t.length;n++){let i=ts(t[n]);for(let s in i)e[s]=i[s]}return e}function Pu(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Im(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Oc(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return oe.workingColorSpace}var Xd={clone:ts,merge:je},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends wi{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Bc extends gn{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fs extends wi{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Os extends wi{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kc extends wi{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ws(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Ea(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class es{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zc extends es{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(n-e)/(i-e),x=f*f,y=x*f,m=-h*y+2*h*x-h*f,g=(1+h)*y+(-1.5-2*h)*x+(-0.5+h)*f+1,T=(-1-d)*y+(1.5+d)*x+0.5*f,E=d*y-d*x;for(let v=0;v!==a;++v)s[v]=m*r[c+v]+g*r[l+v]+T*r[o+v]+E*r[u+v];return s}}class Gc extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),u=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*u+r[o+h]*c;return s}}class Hc extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Wc extends es{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let f=(n-e)/(i-e),x=1-f;for(let y=0;y!==a;++y)s[y]=r[l+y]*x+r[o+y]*f;return s}let h=a*2,d=t-1;for(let f=0;f!==a;++f){let x=r[l+f],y=r[o+f],m=d*h+f*2,g=u[m],T=u[m+1],E=t*h+f*2,v=c[E],S=c[E+1],w=Dm(n,e,g,v,i);s[f]=qd(w,x,T,S,y)}return s}}function qd(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Nm(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Dm(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=qd(r,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=Nm(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class En{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Ea(t.settings))n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wc(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Ea(this.settings))Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Ea(this.settings))Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)zt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)zt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){zt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){zt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(Dp(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){zt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let u=a*n,h=u-n,d=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[h+f]||x!==e[d+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let u=a*n,h=r*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Ea(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Lu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Nu(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=2301;class ns extends En{constructor(t,e,n){super(t,e,n)}}ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=2300;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Vc extends En{constructor(t,e,n,i){super(t,e,n,i)}}Vc.prototype.ValueTypeName="color";class Xc extends En{constructor(t,e,n,i){super(t,e,n,i)}}Xc.prototype.ValueTypeName="number";class qc extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)On.slerpFlat(s,0,r,l-a,r,l,o);return s}}class eo extends En{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}}eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends En{constructor(t,e,n){super(t,e,n)}}is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=2300;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class Yc extends En{constructor(t,e,n,i){super(t,e,n,i)}}Yc.prototype.ValueTypeName="vector";class $c{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],f=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Yd=new $c;class Zc{constructor(t){if(this.manager=t!==void 0?t:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";class no extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Pr extends no{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var gl=new ue,Du=new D,Uu=new D;class Jc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);e.multiply(gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Aa=new D,Ra=new On,Wn=new D;class io extends rn{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ra,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Aa,Ra,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Aa,Ra,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Aa,Ra,Wn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var yi=new D,Fu=new at,Ou=new at;class nn extends io{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vo*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Vo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vo*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class so extends io{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class $d extends Jc{constructor(){super(new so(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Lr extends no{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new $d}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class ro extends Re{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}var Ts=-90,Es=1;class Nr extends rn{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Ts,Es,t,e);i.layers=this.layers,this.add(i);let s=new nn(Ts,Es,t,e);s.layers=this.layers,this.add(s);let r=new nn(Ts,Es,t,e);r.layers=this.layers,this.add(r);let a=new nn(Ts,Es,t,e);a.layers=this.layers,this.add(a);let o=new nn(Ts,Es,t,e);o.layers=this.layers,this.add(o);let l=new nn(Ts,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(t.isWebGLRenderer===!0)y=t.state.buffers.depth.getReversed();else y=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),y&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(u,h,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Kc extends nn{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var jc="\\[\\]\\.:\\/",Um=new RegExp("["+jc+"]","g"),Qc="[^"+jc+"]",Fm="[^"+jc.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Qc),Bm=/(WCOD+)?/.source.replace("WCOD",Fm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Gm=new RegExp("^"+Om+Bm+km+zm+"$"),Hm=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"];class Zd{constructor(t,e,n){let i=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class xe{constructor(t,e,n){this.path=e,this.parsedPath=n||xe.parseTrackName(e),this.node=xe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new xe(t,e,n);else return new xe.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=Gm.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Hm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=xe.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(e.objectIndex)||Ca.includes(i)||Ca.includes(s)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xe.Composite=Zd;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);var Bu=new ue;class ao{constructor(t,e,n=0,i=1/0){this.ray=new yr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,n=[]){return bl(t,this,n,e),n.sort(ku),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)bl(t[i],this,n,e);return n.sort(ku),n}}function ku(t,e){return t.distance-e.distance}function bl(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],e,n,!0)}}class Jd{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function th(t,e,n,i){let s=Wm(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Wm(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Wt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function yf(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Vm(t){let e=new WeakMap;function n(l,c){let{array:u,usage:h}=l,d=u.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=t.HALF_FLOAT;else if(u instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=t.SHORT;else if(u instanceof Uint32Array)x=t.UNSIGNED_INT;else if(u instanceof Int32Array)x=t.INT;else if(u instanceof Int8Array)x=t.BYTE;else if(u instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let{array:h,updateRanges:d}=c;if(t.bindBuffer(u,l),d.length===0)t.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let y=d[f],m=d[x];if(m.start<=y.start+y.count+1)y.count=Math.max(y.count,m.start+m.count-y.start);else++f,d[f]=m}d.length=f+1;for(let x=0,y=d.length;x<y;x++){let m=d[x];t.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let h=e.get(l);if(!h||h.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qm=`#ifdef USE_ALPHAHASH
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
#endif`,Ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qm=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,H0=`uniform sampler2D dfgLUT;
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
}`,W0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,ox=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,cx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,fx=`#define PHONG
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
}`,gx=`#define TOON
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
}`,xx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Mx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Xm,alphahash_pars_fragment:qm,alphamap_fragment:Ym,alphamap_pars_fragment:$m,alphatest_fragment:Zm,alphatest_pars_fragment:Jm,aomap_fragment:Km,aomap_pars_fragment:jm,batching_pars_vertex:Qm,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:h0,color_pars_fragment:u0,color_pars_vertex:d0,color_vertex:f0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:_0,emissivemap_pars_fragment:y0,colorspace_fragment:v0,colorspace_pars_fragment:b0,envmap_fragment:M0,envmap_common_pars_fragment:S0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:E0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:I0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:L0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:D0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:k0,lights_phong_pars_fragment:z0,lights_physical_fragment:G0,lights_physical_pars_fragment:H0,lights_fragment_begin:W0,lights_fragment_maps:V0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:J0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:Q0,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:ag,morphtarget_vertex:og,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:xg,opaque_fragment:_g,packing:yg,premultiplied_alpha_fragment:vg,project_vertex:bg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Ig,skinning_pars_vertex:Pg,skinning_vertex:Lg,skinnormal_vertex:Ng,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:zg,uv_pars_vertex:Gg,uv_vertex:Hg,worldpos_vertex:Wg,background_vert:Vg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:$g,cube_frag:Zg,depth_vert:Jg,depth_frag:Kg,distance_vert:jg,distance_frag:Qg,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:sx,meshbasic_frag:rx,meshlambert_vert:ax,meshlambert_frag:ox,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:dx,meshphong_frag:fx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:_x,points_frag:yx,shadow_vert:vx,shadow_frag:bx,sprite_vert:Mx,sprite_frag:Sx};class uo extends wn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ya(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ei(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:qi});s.uniforms.tEquirect.value=e;let r=new an(i,s),a=e.minFilter;if(e.minFilter===Ns)e.minFilter=hn;return new Nr(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class sh{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new an(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===$i||t.mapping===bi){if(this._cubemapMaterial===null)this._cubemapMaterial=jd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Kd(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=jd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Kd(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function co(t,e,n){return new uo(t,{minFilter:Ns,generateMipmaps:e,type:$n,colorSpace:gc,depthBuffer:n})}function Bs(t,e,n){return new gn({name:t,uniforms:e,vertexShader:te.cube_vert,fragmentShader:n,side:cn,blending:qi,depthTest:!1,depthWrite:!1})}function Kd(t){return Bs(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jd(t){return Bs(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wx=256,Qd=256,Tx=512;class vf{constructor(t){this._cubeMapGenerator=new sh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ha(6/s),16),wx),a=Math.min(2*r,Qd),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=co(r,!1,!1),n.texture.minFilter=hn;let u=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Ex();let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-0.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===$i||t.mapping===bi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ha(i),Qd),Tx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=co(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ex(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new at(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Jn={basic:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:je([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:je([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:je([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:je([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:je([yt.lights,yt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Jn.physical={uniforms:je([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var oo={r:0,b:0,g:0},Ax=new ue,bf=new Yt;bf.set(-1,0,0,0,1,0,0,0,1);function Rx(t,e,n,i,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,x=null;function y(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let p=w.mapping;if((p===$i||p===bi||p===dr||p===fr)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=m(S);else w=e.get(w)}return w}function m(S){let w=S.background,p=f.get(S);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(S,p);let _=S.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==_){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(x===null)x=new vf(t);if(p.renderTarget=x.fromTexture(w,_,p.renderTarget),p.texture!==w){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);w.addEventListener("dispose",p.onTextureDispose),p.texture=w}p.version=w.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(S){let w=!1,p=y(S);if(p===null)E(a,o);else if(p&&p.isColor)E(p,1),w=!0;let _=t.xr.getEnvironmentBlendMode();if(_==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(_==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function T(S,w){let p=y(w);if(p&&p.isCubeTexture){if(c===void 0)c=new an(new Ei(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ts(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(bf);if(c.material.toneMapped=oe.getTransfer(p.colorSpace)!==ve,u!==p||h!==p.version||d!==t.toneMapping)c.material.needsUpdate=!0,u=p,h=p.version,d=t.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new an(new Qi(2,2),new gn({name:"BackgroundMaterial",uniforms:ts(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=oe.getTransfer(p.colorSpace)!==ve,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),u!==p||h!==p.version||d!==t.toneMapping)l.material.needsUpdate=!0,u=p,h=p.version,d=t.toneMapping;l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)}}function E(S,w){S.getRGB(oo,Oc(t)),n.buffers.color.setClear(oo.r,oo.g,oo.b,w,r)}function v(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,E(a,o)},render:g,addToRenderList:T,dispose:v}}function Cx(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(I,O,U,F,X){let K=!1,k=h(I,F,U,O);if(r!==k)r=k,c(r.object);if(K=f(I,F,U,X),K)x(I,F,U,X);if(X!==null)e.update(X,t.ELEMENT_ARRAY_BUFFER);if(K||a){if(a=!1,v(I,O,U,F),X!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function u(I){return t.deleteVertexArray(I)}function h(I,O,U,F){let X=F.wireframe===!0,K=i[O.id];if(K===void 0)K={},i[O.id]=K;let k=I.isInstancedMesh===!0?I.id:0,j=K[k];if(j===void 0)j={},K[k]=j;let q=j[U.id];if(q===void 0)q={},j[U.id]=q;let J=q[X];if(J===void 0)J=d(l()),q[X]=J;return J}function d(I){let O=[],U=[],F=[];for(let X=0;X<n;X++)O[X]=0,U[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:F,object:I,attributes:{},index:null}}function f(I,O,U,F){let X=r.attributes,K=O.attributes,k=0,j=U.getAttributes();for(let q in j)if(j[q].location>=0){let At=X[q],Mt=K[q];if(Mt===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)Mt=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)Mt=I.instanceColor}if(At===void 0)return!0;if(At.attribute!==Mt)return!0;if(Mt&&At.data!==Mt.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==F)return!0;return!1}function x(I,O,U,F){let X={},K=O.attributes,k=0,j=U.getAttributes();for(let q in j)if(j[q].location>=0){let At=K[q];if(At===void 0){if(q==="instanceMatrix"&&I.instanceMatrix)At=I.instanceMatrix;if(q==="instanceColor"&&I.instanceColor)At=I.instanceColor}let Mt={};if(Mt.attribute=At,At&&At.data)Mt.data=At.data;X[q]=Mt,k++}r.attributes=X,r.attributesNum=k,r.index=F}function y(){let I=r.newAttributes;for(let O=0,U=I.length;O<U;O++)I[O]=0}function m(I){g(I,0)}function g(I,O){let U=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;if(U[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(X[I]!==O)t.vertexAttribDivisor(I,O),X[I]=O}function T(){let I=r.newAttributes,O=r.enabledAttributes;for(let U=0,F=O.length;U<F;U++)if(O[U]!==I[U])t.disableVertexAttribArray(U),O[U]=0}function E(I,O,U,F,X,K,k){if(k===!0)t.vertexAttribIPointer(I,O,U,X,K);else t.vertexAttribPointer(I,O,U,F,X,K)}function v(I,O,U,F){y();let X=F.attributes,K=U.getAttributes(),k=O.defaultAttributeValues;for(let j in K){let q=K[j];if(q.location>=0){let J=X[j];if(J===void 0){if(j==="instanceMatrix"&&I.instanceMatrix)J=I.instanceMatrix;if(j==="instanceColor"&&I.instanceColor)J=I.instanceColor}if(J!==void 0){let At=J.normalized,Mt=J.itemSize,Q=e.get(J);if(Q===void 0)continue;let{buffer:rt,type:Rt,bytesPerElement:Ut}=Q,Dt=Rt===t.INT||Rt===t.UNSIGNED_INT||J.gpuType===Nl;if(J.isInterleavedBufferAttribute){let St=J.data,he=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Qt=J.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let kt=0;kt<q.locationSize;kt++)g(q.location+kt,St.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=St.meshPerAttribute*St.count}else for(let kt=0;kt<q.locationSize;kt++)m(q.location+kt);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let kt=0;kt<q.locationSize;kt++)E(q.location+kt,Mt/q.locationSize,Rt,At,he*Ut,(Qt+Mt/q.locationSize*kt)*Ut,Dt)}else{if(J.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)g(q.location+St,J.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=J.meshPerAttribute*J.count}else for(let St=0;St<q.locationSize;St++)m(q.location+St);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let St=0;St<q.locationSize;St++)E(q.location+St,Mt/q.locationSize,Rt,At,Mt*Ut,Mt/q.locationSize*St*Ut,Dt)}}else if(k!==void 0){let At=k[j];if(At!==void 0)switch(At.length){case 2:t.vertexAttrib2fv(q.location,At);break;case 3:t.vertexAttrib3fv(q.location,At);break;case 4:t.vertexAttrib4fv(q.location,At);break;default:t.vertexAttrib1fv(q.location,At)}}}}T()}function S(){R();for(let I in i){let O=i[I];for(let U in O){let F=O[U];for(let X in F){let K=F[X];for(let k in K)u(K[k].object),delete K[k];delete F[X]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let U in O){let F=O[U];for(let X in F){let K=F[X];for(let k in K)u(K[k].object),delete K[k];delete F[X]}}delete i[I.id]}function p(I){for(let O in i){let U=i[O];for(let F in U){let X=U[F];if(X[I.id]===void 0)continue;let K=X[I.id];for(let k in K)u(K[k].object),delete K[k];delete X[I.id]}}}function _(I){for(let O in i){let U=i[O],F=I.isInstancedMesh===!0?I.id:0,X=U[F];if(X===void 0)continue;for(let K in X){let k=X[K];for(let j in k)u(k[j].object),delete k[j];delete X[K]}if(delete U[F],Object.keys(U).length===0)delete i[O]}}function R(){if(P(),a=!0,r===s)return;r=s,c(r.object)}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function Ix(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;t.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Px(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==oi&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let _=p===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(p!==Fn&&p!==Yn&&!_&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)Wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;if(n.reversedDepthBuffer===!0&&h===!1)Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&h===!0)Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),T=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:v,maxSamples:S,samples:w}}function Lx(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Vn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,f){let{clippingPlanes:x,clipIntersection:y,clipShadows:m}=h,g=t.get(h);if(!s||x===null||x.length===0||r&&!m)if(r)u(null);else c();else{let T=r?0:i,E=T*4,v=g.clippingState||null;l.value=v,v=u(x,d,E,f);for(let S=0;S!==E;++S)v[S]=n[S];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function u(h,d,f,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=f+y*4,T=d.matrixWorldInverse;if(o.getNormalMatrix(T),m===null||m.length<g)m=new Float32Array(g);for(let E=0,v=f;E!==y;++E,v+=4)a.copy(h[E]).applyMatrix4(T,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var tf=256,Nx=3,Dx=20,Mf=256,Sf=16,Ux=3,Fx=new D,Ox=new Gt;class ho{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Fx}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:h,autoClearDepth:d,autoClearStencil:f}=o,x=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)t.background=o.getClearColor(Ox);let y=new Nr(n,i,c);if(y.position.copy(a),y.update(o,t),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=f,t.background=x,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tf,Ha(t))}_fromTexture(t,e){if(t.mapping===$i||t.mapping===bi)this._setSize(t.image.length===0?tf:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=co(t,!1,!1),n=Math.log2(t)-Nx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=co(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Bx(),this._integrationMaterial=kx();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Sf);for(let r=0;r<=n;r++){let a=ho.lodToRoughness(r,n);if(r>n-Ux)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+0.5*Math.log2(6/(Mf*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=zx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Bx(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function kx(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sf}},`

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
	`)}function zx(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dx}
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
	`)}function Gx(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===dr||f===fr)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new uo(x.height);return y.fromEquirectangularTexture(t,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===dr||f===fr,y=f===$i||f===bi;if(x||y){let m=n.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g){if(i===null)i=new ho(t);return m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let T=d.image;if(x&&T&&T.height>0||y&&T&&l(T)){if(i===null)i=new ho(t);return m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",u),m.texture}else return null}}}return d}function o(d,f){if(f===dr)d.mapping=$i;else if(f===fr)d.mapping=bi;return d}function l(d){let f=0,x=6;for(let y=0;y<x;y++)if(d[y]!==void 0)f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=e.get(f);if(x!==void 0)e.delete(f),x.dispose()}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=n.get(f);if(x!==void 0)n.delete(f),x.dispose()}function h(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:h}}function Hx(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Xn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Wx(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);if(y)e.remove(y),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function u(x){let y=x.attributes;for(let m in y)e.update(y[m],t.ARRAY_BUFFER)}function h(x){let y=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let T=y!==null?y.count:m.count-1,v=new(m.count>=65535?Xa:Va)(Math.ceil(T/3)*6,1),S=v.array;if(y!==null){let p=y.array;g=y.version;for(let _=0,R=0;_<T;_+=3){let P=p[_+0],I=p[_+1],O=p[_+2];S[R++]=P,S[R++]=I,S[R++]=I,S[R++]=O,S[R++]=O,S[R++]=P}}else{g=m.version;for(let p=0,_=0;p<T;p+=3){let R=p+0,P=p+1,I=p+2;S[_++]=R,S[_++]=P,S[_++]=P,S[_++]=I,S[_++]=I,S[_++]=R}}v.version=g;let w=r.get(x);if(w)e.remove(w);r.set(x,v)}function d(x){let y=r.get(x);if(y){let m=x.index;if(m!==null){if(y.version<m.version)h(x)}}else h(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();if(y!==void 0)l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Vx(t,e,n){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){t.drawElements(i,d,r,h*a),n.update(d,i,1)}function c(h,d,f){if(f===0)return;t.drawElementsInstanced(i,d,r,h*a,f),n.update(d,i,f)}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function qx(t,e,n){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let R=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;if(f===!0)E=1;if(x===!0)E=2;if(y===!0)E=3;let v=o.attributes.position.count*E,S=1;if(v>e.maxTextureSize)S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize;let w=new Float32Array(v*S*4*h),p=new Wa(w,v,S,h);p.type=Yn,p.needsUpdate=!0;let _=E*4;for(let P=0;P<h;P++){let I=m[P],O=g[P],U=T[P],F=v*S*4*P;for(let X=0;X<I.count;X++){let K=X*_;if(f===!0)s.fromBufferAttribute(I,X),w[F+K+0]=s.x,w[F+K+1]=s.y,w[F+K+2]=s.z,w[F+K+3]=0;if(x===!0)s.fromBufferAttribute(O,X),w[F+K+4]=s.x,w[F+K+5]=s.y,w[F+K+6]=s.z,w[F+K+7]=0;if(y===!0)s.fromBufferAttribute(U,X),w[F+K+8]=s.x,w[F+K+9]=s.y,w[F+K+10]=s.z,w[F+K+11]=U.itemSize===4?s.w:1}}d={count:h,texture:p,size:new at(v,S)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function Yx(t,e,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u)e.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==u)f.update(),r.set(f,u)}return d}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var $x={[El]:"LINEAR_TONE_MAPPING",[Al]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[ur]:"ACES_FILMIC_TONE_MAPPING",[Il]:"AGX_TONE_MAPPING",[Pl]:"NEUTRAL_TONE_MAPPING",[Cl]:"CUSTOM_TONE_MAPPING"};function Zx(t,e,n,i,s,r){let a=new wn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Re;u.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ce([0,2,0,0,2,0],2));let h=new Bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new an(u,h),f=new so(-1,1,1,-1,0,1),x=null,y=null,m=!1,g,T=null,E=[],v=!1,S=performance.now();this.setSize=function(w,p){if(a.setSize(w,p),o!==null)o.setSize(w,p);if(l!==null)l.setSize(w,p);for(let _=0;_<E.length;_++){let R=E[_];if(R.setSize)R.setSize(w,p)}},this.setEffects=function(w){E=w,v=E.length>0&&E[0].isRenderPass===!0;let{width:p,height:_}=a;if(E.length>0&&o===null)o=new wn(p,_,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new wn(p,_,{type:$n,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&E.some((P)=>P.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new Ti(p,_),r===!0)c.format=li,c.type=Zi}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let P=0;P<E.length;P++){let I=E[P];if(I.setSize)I.setSize(p,_);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(w,p){if(m)return!1;if(w.toneMapping===qn&&E.length===0)return!1;if(T=p,p!==null){let{width:_,height:R}=p;if(a.width!==_||a.height!==R)this.setSize(_,R)}if(v===!1)w.setRenderTarget(a);return g=w.toneMapping,w.toneMapping=qn,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let p=performance.now(),_=(p-S)/1000;S=p;let R=a,P=o;for(let I=0;I<E.length;I++){let O=E[I];if(O.enabled===!1)continue;if(O.render(w,P,R,_),O.needsSwap!==!1)R=P,P=P===o?l:o}if(x!==w.outputColorSpace||y!==w.toneMapping){if(x=w.outputColorSpace,y=w.toneMapping,h.defines={},oe.getTransfer(x)===ve)h.defines.SRGB_TRANSFER="";let I=$x[y];if(I)h.defines[I]="";h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(T),w.render(d,f),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),h.dispose()}}var wf=new Ke,Tf=new Ti(1,1),Ef=new $a(1),Af=new Wa,Rf=new Rc,Cf=new Ya,ef=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),af=new Float32Array(4);function ks(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=ef[s];if(r===void 0)r=new Float32Array(s),ef[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function ke(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ze(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function fo(t,e){let n=nf[e];if(n===void 0)n=new Int32Array(e),nf[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Jx(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Kx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(ke(n,e))return;t.uniform2fv(this.addr,e),ze(n,e)}}function jx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(ke(n,e))return;t.uniform3fv(this.addr,e),ze(n,e)}}function Qx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(ke(n,e))return;t.uniform4fv(this.addr,e),ze(n,e)}}function t_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ke(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ze(n,e)}else{if(ke(n,i))return;af.set(i),t.uniformMatrix2fv(this.addr,!1,af),ze(n,i)}}function e_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ke(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ze(n,e)}else{if(ke(n,i))return;rf.set(i),t.uniformMatrix3fv(this.addr,!1,rf),ze(n,i)}}function n_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ke(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ze(n,e)}else{if(ke(n,i))return;sf.set(i),t.uniformMatrix4fv(this.addr,!1,sf),ze(n,i)}}function i_(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function s_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(ke(n,e))return;t.uniform2iv(this.addr,e),ze(n,e)}}function r_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(ke(n,e))return;t.uniform3iv(this.addr,e),ze(n,e)}}function a_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(ke(n,e))return;t.uniform4iv(this.addr,e),ze(n,e)}}function o_(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function l_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(ke(n,e))return;t.uniform2uiv(this.addr,e),ze(n,e)}}function c_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(ke(n,e))return;t.uniform3uiv(this.addr,e),ze(n,e)}}function h_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(ke(n,e))return;t.uniform4uiv(this.addr,e),ze(n,e)}}function po(t){if(t.version===0)t.compareFunction=vc,t.needsUpdate=!0;return t}function u_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=po(Tf);else r=wf;n.setTexture2D(e||r,s)}function d_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Rf,s)}function f_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=po(Ef);else r=Cf;n.setTextureCube(e||r,s)}function p_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Af,s)}function m_(t){switch(t){case 5126:return Jx;case 35664:return Kx;case 35665:return jx;case 35666:return Qx;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(t,e){t.uniform1fv(this.addr,e)}function x_(t,e){let n=ks(e,this.size,2);t.uniform2fv(this.addr,n)}function __(t,e){let n=ks(e,this.size,3);t.uniform3fv(this.addr,n)}function y_(t,e){let n=ks(e,this.size,4);t.uniform4fv(this.addr,n)}function v_(t,e){let n=ks(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function b_(t,e){let n=ks(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function M_(t,e){let n=ks(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function S_(t,e){t.uniform1iv(this.addr,e)}function w_(t,e){t.uniform2iv(this.addr,e)}function T_(t,e){t.uniform3iv(this.addr,e)}function E_(t,e){t.uniform4iv(this.addr,e)}function A_(t,e){t.uniform1uiv(this.addr,e)}function R_(t,e){t.uniform2uiv(this.addr,e)}function C_(t,e){t.uniform3uiv(this.addr,e)}function I_(t,e){t.uniform4uiv(this.addr,e)}function P_(t,e,n){let i=this.cache,s=e.length,r=fo(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),ze(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=po(Tf);else a=wf;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function L_(t,e,n){let i=this.cache,s=e.length,r=fo(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),ze(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Rf,r[a])}function N_(t,e,n){let i=this.cache,s=e.length,r=fo(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),ze(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=po(Ef);else a=Cf;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function D_(t,e,n){let i=this.cache,s=e.length,r=fo(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),ze(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Af,r[a])}function U_(t){switch(t){case 5126:return g_;case 35664:return x_;case 35665:return __;case 35666:return y_;case 35674:return v_;case 35675:return b_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return D_}}class If{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}}class Pf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U_(e.type)}}class Lf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var eh=/(\w+)(\])?(\[|\.)?/g;function of(t,e){t.seq.push(e),t.map[e.id]=e}function F_(t,e,n){let i=t.name,s=i.length;eh.lastIndex=0;while(!0){let r=eh.exec(i),a=eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){of(n,c===void 0?new If(o,t,e):new Pf(o,t,e));break}else{let h=n.map[o];if(h===void 0)h=new Lf(o),of(n,h);n=h}}}class Fr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);F_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function lf(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var O_=37297,B_=0;function k_(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var cf=new Yt;function z_(t){oe._getMatrix(cf,oe.workingColorSpace,t);let e=`mat3( ${cf.elements.map((n)=>n.toFixed(4))} )`;switch(oe.getTransfer(t)){case xc:return[e,"LinearTransferOETF"];case ve:return[e,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function hf(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+k_(t.getShaderSource(e),o)}else return r}function G_(t,e){let n=z_(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[El]:"Linear",[Al]:"Reinhard",[Rl]:"Cineon",[ur]:"ACESFilmic",[Il]:"AgX",[Pl]:"Neutral",[Cl]:"Custom"};function W_(t,e){let n=H_[e];if(n===void 0)return Wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var lo=new D;function V_(){oe.getLuminanceCoefficients(lo);let t=lo.x.toFixed(4),e=lo.y.toFixed(4),n=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function X_(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function q_(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Y_(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ur(t){return t!==""}function uf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function df(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(t){return t.replace($_,Z_)}function Z_(t,e){let n=te[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ih(n)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(t){return t.replace(J_,K_)}function K_(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var j_={[Xi]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Q_(t){return j_[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[bi]:"ENVMAP_MODE_REFRACTION"};function ey(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return ty[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ny={[xd]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function iy(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return ny[t.combine]||"ENVMAP_BLENDING_NONE"}function sy(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Q_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ey(n),h=iy(n),d=X_(n),f=q_(r),x=s.createProgram(),y,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ur).join(`
`),y.length>0)y+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ur).join(`
`),m.length>0)m+=`
`}else y=[pf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[pf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==qn?"#define TONE_MAPPING":"",n.toneMapping!==qn?te.tonemapping_pars_fragment:"",n.toneMapping!==qn?W_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,G_("linearToOutputTexel",n.outputColorSpace),V_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ur).join(`
`);if(a=ih(a),a=uf(a,n),a=df(a,n),o=ih(o),o=uf(o,n),o=df(o,n),a=ff(a),o=ff(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",n.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let T=g+y+a,E=g+m+o,v=lf(s,s.VERTEX_SHADER,T),S=lf(s,s.FRAGMENT_SHADER,E);if(s.attachShader(x,v),s.attachShader(x,S),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function w(P){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",F=I.trim(),X=O.trim(),K=U.trim(),k=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,v,S);else{let q=hf(s,v,"vertex"),J=hf(s,S,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+q+`
`+J)}else if(F!=="")Wt("WebGLProgram: Program Info Log:",F);else if(X===""||K==="")j=!1;if(j)P.diagnostics={runnable:k,programLog:F,vertexShader:{log:X,prefix:y},fragmentShader:{log:K,prefix:m}}}s.deleteShader(v),s.deleteShader(S),p=new Fr(s,x),_=Y_(s,x)}let p;this.getUniforms=function(){if(p===void 0)w(this);return p};let _;this.getAttributes=function(){if(_===void 0)w(this);return _};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(x,O_);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=S,this}var ry=0;class Nf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Df(t),e.set(t,n);return n}}class Df{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}}function ay(t){return t===Ki||t===ka||t===za}function oy(t,e,n,i,s,r){let a=new gr,o=new Nf,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function x(p,_,R,P,I,O){let U=P.fog,F=I.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=e.get(p.envMap||X,K),j=d[p.type],q=i.precision;if(p.precision!==null){if(q=i.getMaxPrecision(p.precision),q!==p.precision)Wt("WebGLProgram.getParameters:",p.precision,"not supported, using",q,"instead.")}let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,At=J!==void 0?J.length:0,Mt=0;if(F.morphAttributes.position!==void 0)Mt=1;if(F.morphAttributes.normal!==void 0)Mt=2;if(F.morphAttributes.color!==void 0)Mt=3;let Q,rt,Rt,Ut;if(j){let _t=Jn[j];Q=_t.vertexShader,rt=_t.fragmentShader}else{Q=p.vertexShader,rt=p.fragmentShader;let _t=o.getVertexShaderStage(p),ne=o.getFragmentShaderStage(p);o.update(p,_t,ne),Rt=_t.id,Ut=ne.id}let Dt=t.getRenderTarget(),St=t.state.buffers.depth.getReversed(),he=I.isInstancedMesh===!0,Qt=I.isBatchedMesh===!0,kt=!!p.map,le=!!p.matcap,et=!!k,lt=et&&k.isPMREMTexture===!0,ht=!!p.aoMap,wt=!!p.lightMap,Tt=!!p.bumpMap&&p.wireframe===!1,Ft=!!p.normalMap,Nt=!!p.displacementMap,ie=!!p.emissiveMap,ee=!!p.metalnessMap,pe=!!p.roughnessMap,N=p.anisotropy>0,De=p.clearcoat>0,Zt=p.diffuseRoughness>0,Ie=p.dispersion>0,ft=p.retroreflectivity>0,ge=p.iridescence>0,Ht=p.sheen>0,qt=p.transmission>0,Ue=N&&!!p.anisotropyMap,A=De&&!!p.clearcoatMap,b=De&&!!p.clearcoatNormalMap,B=De&&!!p.clearcoatRoughnessMap,st=Zt&&!!p.diffuseRoughnessMap,tt=ge&&!!p.iridescenceMap,ct=ge&&!!p.iridescenceThicknessMap,pt=Ht&&!!p.sheenColorMap,V=Ht&&!!p.sheenRoughnessMap,Z=!!p.specularMap,dt=!!p.specularColorMap,Ot=!!p.specularIntensityMap,C=qt&&!!p.transmissionMap,Y=qt&&!!p.thicknessMap,nt=!!p.gradientMap,ot=!!p.alphaMap,xt=p.alphaTest>0,vt=!!p.alphaHash,Et=!!p.extensions,ut=qn;if(p.toneMapped){if(Dt===null||Dt.isXRRenderTarget===!0)ut=t.toneMapping}let Kt=lt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Lt={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:Q,fragmentShader:rt,defines:p.defines,customVertexShaderID:Rt,customFragmentShaderID:Ut,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:q,batching:Qt,batchingColor:Qt&&I._colorsTexture!==null,instancing:he,instancingColor:he&&I.instanceColor!==null,instancingMorph:he&&I.morphTexture!==null,outputColorSpace:Dt===null?t.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:kt,matcap:le,envMap:et,envMapMode:et&&k.mapping,envMapPMREM:lt,envMapMaxLod:lt?Kt.length-1:null,envMapSize:lt?Kt[0].width:null,aoMap:ht,lightMap:wt,bumpMap:Tt,normalMap:Ft,displacementMap:Nt,emissiveMap:ie,normalMapObjectSpace:Ft&&p.normalMapType===Cd,normalMapTangentSpace:Ft&&p.normalMapType===mc,packedNormalMap:Ft&&p.normalMapType===mc&&ay(p.normalMap.format),metalnessMap:ee,roughnessMap:pe,anisotropy:N,anisotropyMap:Ue,clearcoat:De,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Zt,diffuseRoughnessMap:st,dispersion:Ie,retroreflection:ft,iridescence:ge,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:Ht,sheenColorMap:pt,sheenRoughnessMap:V,specularMap:Z,specularColorMap:dt,specularIntensityMap:Ot,transmission:qt,transmissionMap:C,thicknessMap:Y,gradientMap:nt,opaque:p.transparent===!1&&p.blending===Yi&&p.alphaToCoverage===!1,alphaMap:ot,alphaTest:xt,alphaHash:vt,combine:p.combine,mapUv:kt&&f(p.map.channel),aoMapUv:ht&&f(p.aoMap.channel),lightMapUv:wt&&f(p.lightMap.channel),bumpMapUv:Tt&&f(p.bumpMap.channel),normalMapUv:Ft&&f(p.normalMap.channel),displacementMapUv:Nt&&f(p.displacementMap.channel),emissiveMapUv:ie&&f(p.emissiveMap.channel),metalnessMapUv:ee&&f(p.metalnessMap.channel),roughnessMapUv:pe&&f(p.roughnessMap.channel),anisotropyMapUv:Ue&&f(p.anisotropyMap.channel),clearcoatMapUv:A&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(p.sheenRoughnessMap.channel),specularMapUv:Z&&f(p.specularMap.channel),specularColorMapUv:dt&&f(p.specularColorMap.channel),specularIntensityMapUv:Ot&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:Y&&f(p.thicknessMap.channel),alphaMapUv:ot&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ft||N),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(kt||ot),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&Ft===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Mt,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter((_t)=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:ut,decodeVideoTexture:kt&&p.map.isVideoTexture===!0&&oe.getTransfer(p.map.colorSpace)===ve,decodeVideoTextureEmissive:ie&&p.emissiveMap.isVideoTexture===!0&&oe.getTransfer(p.emissiveMap.colorSpace)===ve,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Sn,flipSided:p.side===cn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Et&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&p.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function y(p){let _=[];if(p.shaderID)_.push(p.shaderID);else _.push(p.customVertexShaderID),_.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let R in p.defines)_.push(R),_.push(p.defines[R]);if(p.isRawShaderMaterial===!1)m(_,p),g(_,p);return _.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){if(a.disableAll(),_.instancing)a.enable(0);if(_.instancingColor)a.enable(1);if(_.instancingMorph)a.enable(2);if(_.matcap)a.enable(3);if(_.envMap)a.enable(4);if(_.normalMapObjectSpace)a.enable(5);if(_.normalMapTangentSpace)a.enable(6);if(_.clearcoat)a.enable(7);if(_.iridescence)a.enable(8);if(_.alphaTest)a.enable(9);if(_.vertexColors)a.enable(10);if(_.vertexAlphas)a.enable(11);if(_.vertexUv1s)a.enable(12);if(_.vertexUv2s)a.enable(13);if(_.vertexUv3s)a.enable(14);if(_.vertexTangents)a.enable(15);if(_.anisotropy)a.enable(16);if(_.alphaHash)a.enable(17);if(_.batching)a.enable(18);if(_.dispersion)a.enable(19);if(_.retroreflection)a.enable(24);if(_.diffuseRoughness)a.enable(25);if(_.batchingColor)a.enable(20);if(_.gradientMap)a.enable(21);if(_.packedNormalMap)a.enable(22);if(_.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),_.fog)a.enable(0);if(_.useFog)a.enable(1);if(_.flatShading)a.enable(2);if(_.logarithmicDepthBuffer)a.enable(3);if(_.reversedDepthBuffer)a.enable(4);if(_.skinning)a.enable(5);if(_.morphTargets)a.enable(6);if(_.morphNormals)a.enable(7);if(_.morphColors)a.enable(8);if(_.premultipliedAlpha)a.enable(9);if(_.shadowMapEnabled)a.enable(10);if(_.doubleSided)a.enable(11);if(_.flipSided)a.enable(12);if(_.useDepthPacking)a.enable(13);if(_.dithering)a.enable(14);if(_.transmission)a.enable(15);if(_.sheen)a.enable(16);if(_.opaque)a.enable(17);if(_.pointsUvs)a.enable(18);if(_.decodeVideoTexture)a.enable(19);if(_.decodeVideoTextureEmissive)a.enable(20);if(_.alphaToCoverage)a.enable(21);if(_.numLightProbeGrids>0)a.enable(22);if(_.hasPositionAttribute)a.enable(23);p.push(a.mask)}function T(p){let _=d[p.type],R;if(_){let P=Jn[_];R=Xd.clone(P.uniforms)}else R=p.uniforms;return R}function E(p,_){let R=u.get(_);if(R!==void 0)++R.usedTimes;else R=new sy(t,_,p,s),c.push(R),u.set(_,R);return R}function v(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function S(p){o.remove(p)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:T,acquireProgram:E,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:w}}function ly(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function cy(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function mf(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function gf(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function o(d,f,x,y,m,g){let T=t[e];if(T===void 0)T={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},t[e]=T;else T.id=d.id,T.object=d,T.geometry=f,T.material=x,T.materialVariant=a(d),T.groupOrder=y,T.renderOrder=d.renderOrder,T.z=m,T.group=g;return e++,T}function l(d,f,x,y,m,g,T){if(T.reversedDepth===!0)m=-m;let E=o(d,f,x,y,m,g);if(x.transmission>0)i.push(E);else if(x.transparent===!0)s.push(E);else n.push(E)}function c(d,f,x,y,m,g){let T=o(d,f,x,y,m,g);if(x.transmission>0)i.unshift(T);else if(x.transparent===!0)s.unshift(T);else n.unshift(T)}function u(d,f){if(n.length>1)n.sort(d||cy);if(i.length>1)i.sort(f||mf);if(s.length>1)s.sort(f||mf)}function h(){for(let d=e,f=t.length;d<f;d++){let x=t[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function hy(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new gf,t.set(i,[a]);else if(s>=r.length)a=new gf,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function uy(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new Gt};break;case"SpotLight":n={position:new D,direction:new D,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":n={color:new Gt,position:new D,halfWidth:new D,halfHeight:new D};break}return t[e.id]=n,n}}}function dy(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var fy=0;function py(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function my(t){let e=new uy,n=dy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ue,a=new ue;function o(c){let u=0,h=0,d=0,f=0,x=0,y=0,m=0,g=0,T=0,E=0,v=0,S=0,w=0,p=0,_=0,R=0;c.sort(py);for(let I=0,O=c.length;I<O;I++){let U=c[I],{color:F,intensity:X,distance:K}=U,k=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===Ki)k=U.shadow.map.texture;else k=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)u+=F.r*X,h+=F.g*X,d+=F.b*X;else if(U.isSunLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,J=n.get(U);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=J,i.sunShadowMap[x]=k;let At=q.getViewportCount();for(let Mt=0;Mt<At;Mt++)i.sunShadowMatrix[y+Mt]=q.getMatrix(Mt),i.sunShadowCascade[y+Mt]=q._cascadeData[Mt];y+=At,x++}i.sun[f]=j,f++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,J=n.get(U);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=U.shadow.matrix,S++}i.directional[m]=j,m++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(F).multiplyScalar(X),j.distance=K,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,i.spot[T]=j;let q=U.shadow;if(U.map){if(i.spotLightMap[_]=U.map,_++,q.updateMatrices(U),U.castShadow)R++}if(i.spotLightMatrix[T]=q.matrix,U.castShadow){let J=n.get(U);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,i.spotShadow[T]=J,i.spotShadowMap[T]=k,p++}T++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(F).multiplyScalar(X),j.halfWidth.set(U.width*0.5,0,0),j.halfHeight.set(0,U.height*0.5,0),i.rectArea[E]=j,E++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let q=U.shadow,J=n.get(U);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=U.shadow.matrix,w++}i.point[g]=j,g++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(X),j.groundColor.copy(U.groundColor).multiplyScalar(X),i.hemi[v]=j,v++}}if(E>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2;else i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let P=i.hash;if(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==T||P.rectAreaLength!==E||P.hemiLength!==v||P.numSunShadows!==x||P.numDirectionalShadows!==S||P.numPointShadows!==w||P.numSpotShadows!==p||P.numSpotMaps!==_)i.sun.length=f,i.directional.length=m,i.spot.length=T,i.rectArea.length=E,i.point.length=g,i.hemi.length=v,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=T,P.rectAreaLength=E,P.hemiLength=v,P.numSunShadows=x,P.numDirectionalShadows=S,P.numPointShadows=w,P.numSpotShadows=p,P.numSpotMaps=_,i.version=fy++}function l(c,u){let h=0,d=0,f=0,x=0,y=0,m=0,g=u.matrixWorldInverse;for(let T=0,E=c.length;T<E;T++){let v=c[T];if(v.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(v.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),x++}else if(v.isRectAreaLight){let S=i.rectArea[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(v.width*0.5,0,0),S.halfHeight.set(0,v.height*0.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function xf(t){let e=new my(t),n=[],i=[],s=[];function r(h){u.camera=h,n.length=0,i.length=0,s.length=0}function a(h){if(h.isLightProbeGrid)s.push(h);else n.push(h)}function o(h){i.push(h)}function l(){e.setup(n),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(n,h)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gy(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new xf(t),e.set(s,[o]);else if(r>=a.length)o=new xf(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,yy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],vy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],_f=new ue,Dr=new D,nh=new D;function by(t,e,n){let i=new Wi,s=new at,r=new at,a=new Se,o=new Os,l=new kc,c={},u=n.maxTextureSize,h={[Ps]:cn,[cn]:Ps,[Sn]:Sn},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:xy,fragmentShader:_y}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Re;x.setAttribute("position",new sn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new an(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let g=this.type;this.render=function(w,p,_){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Wu)Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi;let R=t.getRenderTarget(),P=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),O=t.state;if(O.setBlending(qi),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=g!==this.type;if(U)p.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((X)=>X.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,X=w.length;F<X;F++){let K=w[F],k=K.shadow;if(k===void 0){Wt("WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y}let q=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||U===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===Is){if(K.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new wn(s.x,s.y,{format:Ki,type:$n,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=K.name+".shadowMap",k.map.depthTexture=new Ti(s.x,s.y,Yn),k.map.depthTexture.name=K.name+".shadowMapDepth",k.map.depthTexture.format=Ji,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mn,k.map.depthTexture.magFilter=mn}else{if(K.isPointLight)k.map=new uo(s.x),k.map.depthTexture=new $a(s.x,Mi);else k.map=new wn(s.x,s.y),k.map.depthTexture=new Ti(s.x,s.y,Mi);if(k.map.depthTexture.name=K.name+".shadowMap",k.map.depthTexture.format=Ji,this.type===Xi)k.map.depthTexture.compareFunction=q?yc:_c,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mn,k.map.depthTexture.magFilter=mn}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(K.isPointLight!==!0)k.updateMatrices(K,_);let At=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let Mt=0;Mt<J;Mt++){let Q=k.getCamera(Mt);if(K.isPointLight){let{camera:rt,matrix:Rt}=k,Ut=K.distance||rt.far;if(Ut!==rt.far)rt.far=Ut,rt.updateProjectionMatrix();Dr.setFromMatrixPosition(K.matrixWorld),rt.position.copy(Dr),nh.copy(rt.position),nh.add(yy[Mt]),rt.up.copy(vy[Mt]),rt.lookAt(nh),rt.updateMatrixWorld(),Rt.makeTranslation(-Dr.x,-Dr.y,-Dr.z),_f.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(_f,rt.coordinateSystem,rt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,Mt),t.clear();else{if(Mt===0)t.setRenderTarget(k.map),t.clear();let rt=k.getViewport(Mt);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),O.viewport(a)}i=k.getFrustum(Mt),v(p,_,Q,K,At,this.type)}if(k.isPointLightShadow!==!0&&this.type===Is)T(k,_);k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,t.setRenderTarget(R,P,I)};function T(w,p){let _=e.update(y);if(d.defines.VSM_SAMPLES!==w.blurSamples)d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new wn(s.x,s.y,{format:Ki,type:$n});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(p,null,_,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(p,null,_,f,y,null)}function E(w,p,_,R){let P=null,I=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)P=I;else if(P=_.isPointLight===!0?l:o,t.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=P.uuid,U=p.uuid,F=c[O];if(F===void 0)F={},c[O]=F;let X=F[U];if(X===void 0)X=P.clone(),F[U]=X,p.addEventListener("dispose",S);P=X}if(P.visible=p.visible,P.wireframe=p.wireframe,R===Is)P.side=p.shadowSide!==null?p.shadowSide:p.side;else P.side=p.shadowSide!==null?p.shadowSide:h[p.side];if(P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?0.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,_.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=t.properties.get(P);O.light=_}return P}function v(w,p,_,R,P,I){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&I===Is)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let F=e.update(w),X=w.material;if(Array.isArray(X)){let K=F.groups;for(let k=0,j=K.length;k<j;k++){let q=K[k],J=X[q.materialIndex];if(J&&J.visible){let At=E(w,J,R,I);w.onBeforeShadow(t,w,p,_,F,At,q),t.renderBufferDirect(_,null,F,At,w,q),w.onAfterShadow(t,w,p,_,F,At,q)}}}else if(X.visible){let K=E(w,X,R,I);w.onBeforeShadow(t,w,p,_,F,K,null),t.renderBufferDirect(_,null,F,K,w,null),w.onAfterShadow(t,w,p,_,F,K,null)}}}let U=w.children;for(let F=0,X=U.length;F<X;F++)v(U[F],p,_,R,P,I)}function S(w){w.target.removeEventListener("dispose",S);for(let _ in c){let R=c[_],P=w.target.uuid;if(P in R)R[P].dispose(),delete R[P]}}}function My(t,e){function n(){let C=!1,Y=new Se,nt=null,ot=new Se(0,0,0,0);return{setMask:function(xt){if(nt!==xt&&!C)t.colorMask(xt,xt,xt,xt),nt=xt},setLocked:function(xt){C=xt},setClear:function(xt,vt,Et,ut,Kt){if(Kt===!0)xt*=ut,vt*=ut,Et*=ut;if(Y.set(xt,vt,Et,ut),ot.equals(Y)===!1)t.clearColor(xt,vt,Et,ut),ot.copy(Y)},reset:function(){C=!1,nt=null,ot.set(-1,0,0,0)}}}function i(){let C=!1,Y=!1,nt=null,ot=null,xt=null;return{setReversed:function(vt){if(Y!==vt){let Et=e.get("EXT_clip_control");if(vt)Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT);else Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);Y=vt;let ut=xt;xt=null,this.setClear(ut)}},getReversed:function(){return Y},setTest:function(vt){if(vt)St(t.DEPTH_TEST);else he(t.DEPTH_TEST)},setMask:function(vt){if(nt!==vt&&!C)t.depthMask(vt),nt=vt},setFunc:function(vt){if(Y)vt=Bd[vt];if(ot!==vt){switch(vt){case hd:t.depthFunc(t.NEVER);break;case ud:t.depthFunc(t.ALWAYS);break;case dd:t.depthFunc(t.LESS);break;case Tl:t.depthFunc(t.LEQUAL);break;case fd:t.depthFunc(t.EQUAL);break;case pd:t.depthFunc(t.GEQUAL);break;case md:t.depthFunc(t.GREATER);break;case gd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ot=vt}},setLocked:function(vt){C=vt},setClear:function(vt){if(xt!==vt){if(xt=vt,Y)vt=1-vt;t.clearDepth(vt)}},reset:function(){C=!1,nt=null,ot=null,xt=null,Y=!1}}}function s(){let C=!1,Y=null,nt=null,ot=null,xt=null,vt=null,Et=null,ut=null,Kt=null;return{setTest:function(Lt){if(!C)if(Lt)St(t.STENCIL_TEST);else he(t.STENCIL_TEST)},setMask:function(Lt){if(Y!==Lt&&!C)t.stencilMask(Lt),Y=Lt},setFunc:function(Lt,_t,ne){if(nt!==Lt||ot!==_t||xt!==ne)t.stencilFunc(Lt,_t,ne),nt=Lt,ot=_t,xt=ne},setOp:function(Lt,_t,ne){if(vt!==Lt||Et!==_t||ut!==ne)t.stencilOp(Lt,_t,ne),vt=Lt,Et=_t,ut=ne},setLocked:function(Lt){C=Lt},setClear:function(Lt){if(Kt!==Lt)t.clearStencil(Lt),Kt=Lt},reset:function(){C=!1,Y=null,nt=null,ot=null,xt=null,vt=null,Et=null,ut=null,Kt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],y=null,m=!1,g=null,T=null,E=null,v=null,S=null,w=null,p=null,_=new Gt(0,0,0),R=0,P=!1,I=null,O=null,U=null,F=null,X=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,q=t.getParameter(t.VERSION);if(q.indexOf("WebGL")!==-1)j=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=j>=1;else if(q.indexOf("OpenGL ES")!==-1)j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=j>=2;let J=null,At={},Mt=t.getParameter(t.SCISSOR_BOX),Q=t.getParameter(t.VIEWPORT),rt=new Se().fromArray(Mt),Rt=new Se().fromArray(Q);function Ut(C,Y,nt,ot){let xt=new Uint8Array(4),vt=t.createTexture();t.bindTexture(C,vt),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Et=0;Et<nt;Et++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(Y,0,t.RGBA,1,1,ot,0,t.RGBA,t.UNSIGNED_BYTE,xt);else t.texImage2D(Y+Et,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xt);return vt}let Dt={};Dt[t.TEXTURE_2D]=Ut(t.TEXTURE_2D,t.TEXTURE_2D,1),Dt[t.TEXTURE_CUBE_MAP]=Ut(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[t.TEXTURE_2D_ARRAY]=Ut(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Dt[t.TEXTURE_3D]=Ut(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(t.DEPTH_TEST),a.setFunc(Tl),Ft(!1),Nt(Ml),St(t.CULL_FACE),wt(qi);function St(C){if(u[C]!==!0)t.enable(C),u[C]=!0}function he(C){if(u[C]!==!1)t.disable(C),u[C]=!1}function Qt(C,Y){if(C===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===Y&&d[t.READ_FRAMEBUFFER]===Y)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,Y),d[t.DRAW_FRAMEBUFFER]=Y,d[t.READ_FRAMEBUFFER]=Y,!0}if(d[C]===Y)return!1;return t.bindFramebuffer(C,Y),d[C]=Y,!0}function kt(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return d[C]||null}function le(C,Y){let nt=x,ot=!1;if(C){if(nt=f.get(Y),nt===void 0)nt=[],f.set(Y,nt);let xt=C.textures;if(nt.length!==xt.length||nt[0]!==t.COLOR_ATTACHMENT0){for(let vt=0,Et=xt.length;vt<Et;vt++)nt[vt]=t.COLOR_ATTACHMENT0+vt;nt.length=xt.length,ot=!0}}else if(nt[0]!==t.BACK)nt[0]=t.BACK,ot=!0;if(ot)t.drawBuffers(nt)}function et(C){if(y!==C)return t.useProgram(C),y=C,!0;return!1}let lt={[Ls]:t.FUNC_ADD,[Xu]:t.FUNC_SUBTRACT,[qu]:t.FUNC_REVERSE_SUBTRACT};lt[Yu]=t.MIN,lt[$u]=t.MAX;let ht={[Zu]:t.ZERO,[Ju]:t.ONE,[Ku]:t.SRC_COLOR,[Qu]:t.SRC_ALPHA,[rd]:t.SRC_ALPHA_SATURATE,[id]:t.DST_COLOR,[ed]:t.DST_ALPHA,[ju]:t.ONE_MINUS_SRC_COLOR,[td]:t.ONE_MINUS_SRC_ALPHA,[sd]:t.ONE_MINUS_DST_COLOR,[nd]:t.ONE_MINUS_DST_ALPHA,[ad]:t.CONSTANT_COLOR,[od]:t.ONE_MINUS_CONSTANT_COLOR,[ld]:t.CONSTANT_ALPHA,[cd]:t.ONE_MINUS_CONSTANT_ALPHA};function wt(C,Y,nt,ot,xt,vt,Et,ut,Kt,Lt){if(C===qi){if(m===!0)he(t.BLEND),m=!1;return}if(m===!1)St(t.BLEND),m=!0;if(C!==Vu){if(C!==g||Lt!==P){if(T!==Ls||S!==Ls)t.blendEquation(t.FUNC_ADD),T=Ls,S=Ls;if(Lt)switch(C){case Yi:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case hr:t.blendFunc(t.ONE,t.ONE);break;case Sl:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case wl:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case Yi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case hr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Sl:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}E=null,v=null,w=null,p=null,_.set(0,0,0),R=0,g=C,P=Lt}return}if(xt=xt||Y,vt=vt||nt,Et=Et||ot,Y!==T||xt!==S)t.blendEquationSeparate(lt[Y],lt[xt]),T=Y,S=xt;if(nt!==E||ot!==v||vt!==w||Et!==p)t.blendFuncSeparate(ht[nt],ht[ot],ht[vt],ht[Et]),E=nt,v=ot,w=vt,p=Et;if(ut.equals(_)===!1||Kt!==R)t.blendColor(ut.r,ut.g,ut.b,Kt),_.copy(ut),R=Kt;g=C,P=!1}function Tt(C,Y){C.side===Sn?he(t.CULL_FACE):St(t.CULL_FACE);let nt=C.side===cn;if(Y)nt=!nt;Ft(nt),C.blending===Yi&&C.transparent===!1?wt(qi):wt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ot=C.stencilWrite;if(o.setTest(ot),ot)o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);ee(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?St(t.SAMPLE_ALPHA_TO_COVERAGE):he(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(C){if(I!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);I=C}}function Nt(C){if(C!==Gu){if(St(t.CULL_FACE),C!==O)if(C===Ml)t.cullFace(t.BACK);else if(C===Hu)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else he(t.CULL_FACE);O=C}function ie(C){if(C!==U){if(k)t.lineWidth(C);U=C}}function ee(C,Y,nt){if(C){if(St(t.POLYGON_OFFSET_FILL),F!==Y||X!==nt){if(F=Y,X=nt,a.getReversed())Y=-Y,nt=-nt;t.polygonOffset(Y,nt)}}else he(t.POLYGON_OFFSET_FILL)}function pe(C){if(C)St(t.SCISSOR_TEST);else he(t.SCISSOR_TEST)}function N(C){if(C===void 0)C=t.TEXTURE0+K-1;if(J!==C)t.activeTexture(C),J=C}function De(C,Y,nt){if(nt===void 0)if(J===null)nt=t.TEXTURE0+K-1;else nt=J;let ot=At[nt];if(ot===void 0)ot={type:void 0,texture:void 0},At[nt]=ot;if(ot.type!==C||ot.texture!==Y){if(J!==nt)t.activeTexture(nt),J=nt;t.bindTexture(C,Y||Dt[C]),ot.type=C,ot.texture=Y}}function Zt(){let C=At[J];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function Ie(){try{t.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function ft(){try{t.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function ge(){try{t.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ht(){try{t.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function qt(){try{t.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function A(){try{t.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function b(){try{t.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function B(){try{t.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function st(){try{t.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function tt(C){if(h[C]!==void 0)return h[C];else return t.getParameter(C)}function ct(C,Y){if(h[C]!==Y)t.pixelStorei(C,Y),h[C]=Y}function pt(C){if(rt.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),rt.copy(C)}function V(C){if(Rt.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),Rt.copy(C)}function Z(C,Y){let nt=c.get(Y);if(nt===void 0)nt=new WeakMap,c.set(Y,nt);let ot=nt.get(C);if(ot===void 0)ot=t.getUniformBlockIndex(Y,C.name),t.uniformBlockBinding(Y,ot,ot),nt.set(C,ot)}function dt(C,Y,nt){let xt=c.get(Y).get(C);if(l[xt]!==nt)t.bindBufferBase(t.UNIFORM_BUFFER,xt,nt),l[xt]=nt}function Ot(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,At={},d={},l={},f=new WeakMap,x=[],y=null,m=!1,g=null,T=null,E=null,v=null,S=null,w=null,p=null,_=new Gt(0,0,0),R=0,P=!1,I=null,O=null,U=null,F=null,X=null,rt.set(0,0,t.canvas.width,t.canvas.height),Rt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:he,bindFramebuffer:Qt,getBoundFramebuffer:kt,drawBuffers:le,useProgram:et,setBlending:wt,setMaterial:Tt,setFlipSided:Ft,setCullFace:Nt,setLineWidth:ie,setPolygonOffset:ee,setScissorTest:pe,activeTexture:N,bindTexture:De,unbindTexture:Zt,compressedTexImage2D:Ie,compressedTexImage3D:ft,texImage2D:B,texImage3D:st,pixelStorei:ct,getParameter:tt,updateUBOMapping:Z,uniformBlockBinding:dt,texStorage2D:A,texStorage3D:b,texSubImage2D:ge,texSubImage3D:Ht,compressedTexSubImage2D:qt,compressedTexSubImage3D:Ue,scissor:pt,viewport:V,reset:Ot}}function Sy(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry((A)=>x.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,b){return m?new OffscreenCanvas(A,b):ar("canvas")}function T(A,b,B){let st=1,tt=Ue(A);if(tt.width>B||tt.height>B)st=B/Math.max(tt.width,tt.height);if(st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(st*tt.width),pt=Math.floor(st*tt.height);if(d===void 0)d=g(ct,pt);let V=b?g(ct,pt):d;return V.width=ct,V.height=pt,V.getContext("2d").drawImage(A,0,0,ct,pt),Wt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+pt+")."),V}else{if("data"in A)Wt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+").");return A}return A}function E(A){if(A.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function v(A){t.generateMipmap(A)}function S(A){if(A.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function w(A,b,B,st,tt,ct=!1){if(A!==null){if(t[A]!==void 0)return t[A];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pt;if(st){if(pt=e.get("EXT_texture_norm16"),!pt)Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let V=b;if(b===t.RED){if(B===t.FLOAT)V=t.R32F;if(B===t.HALF_FLOAT)V=t.R16F;if(B===t.UNSIGNED_BYTE)V=t.R8;if(B===t.UNSIGNED_SHORT&&pt)V=pt.R16_EXT;if(B===t.SHORT&&pt)V=pt.R16_SNORM_EXT}if(b===t.RED_INTEGER){if(B===t.UNSIGNED_BYTE)V=t.R8UI;if(B===t.UNSIGNED_SHORT)V=t.R16UI;if(B===t.UNSIGNED_INT)V=t.R32UI;if(B===t.BYTE)V=t.R8I;if(B===t.SHORT)V=t.R16I;if(B===t.INT)V=t.R32I}if(b===t.RG){if(B===t.FLOAT)V=t.RG32F;if(B===t.HALF_FLOAT)V=t.RG16F;if(B===t.UNSIGNED_BYTE)V=t.RG8;if(B===t.UNSIGNED_SHORT&&pt)V=pt.RG16_EXT;if(B===t.SHORT&&pt)V=pt.RG16_SNORM_EXT}if(b===t.RG_INTEGER){if(B===t.UNSIGNED_BYTE)V=t.RG8UI;if(B===t.UNSIGNED_SHORT)V=t.RG16UI;if(B===t.UNSIGNED_INT)V=t.RG32UI;if(B===t.BYTE)V=t.RG8I;if(B===t.SHORT)V=t.RG16I;if(B===t.INT)V=t.RG32I}if(b===t.RGB_INTEGER){if(B===t.UNSIGNED_BYTE)V=t.RGB8UI;if(B===t.UNSIGNED_SHORT)V=t.RGB16UI;if(B===t.UNSIGNED_INT)V=t.RGB32UI;if(B===t.BYTE)V=t.RGB8I;if(B===t.SHORT)V=t.RGB16I;if(B===t.INT)V=t.RGB32I}if(b===t.RGBA_INTEGER){if(B===t.UNSIGNED_BYTE)V=t.RGBA8UI;if(B===t.UNSIGNED_SHORT)V=t.RGBA16UI;if(B===t.UNSIGNED_INT)V=t.RGBA32UI;if(B===t.BYTE)V=t.RGBA8I;if(B===t.SHORT)V=t.RGBA16I;if(B===t.INT)V=t.RGBA32I}if(b===t.RGB){if(B===t.UNSIGNED_SHORT&&pt)V=pt.RGB16_EXT;if(B===t.SHORT&&pt)V=pt.RGB16_SNORM_EXT;if(B===t.UNSIGNED_INT_5_9_9_9_REV)V=t.RGB9_E5;if(B===t.UNSIGNED_INT_10F_11F_11F_REV)V=t.R11F_G11F_B10F}if(b===t.RGBA){let Z=ct?xc:oe.getTransfer(tt);if(B===t.FLOAT)V=t.RGBA32F;if(B===t.HALF_FLOAT)V=t.RGBA16F;if(B===t.UNSIGNED_BYTE)V=Z===ve?t.SRGB8_ALPHA8:t.RGBA8;if(B===t.UNSIGNED_SHORT&&pt)V=pt.RGBA16_EXT;if(B===t.SHORT&&pt)V=pt.RGBA16_SNORM_EXT;if(B===t.UNSIGNED_SHORT_4_4_4_4)V=t.RGBA4;if(B===t.UNSIGNED_SHORT_5_5_5_1)V=t.RGB5_A1}if(V===t.R16F||V===t.R32F||V===t.RG16F||V===t.RG32F||V===t.RGBA16F||V===t.RGBA32F)e.get("EXT_color_buffer_float");return V}function p(A,b){let B;if(A){if(b===null||b===Mi||b===Zi)B=t.DEPTH24_STENCIL8;else if(b===Yn)B=t.DEPTH32F_STENCIL8;else if(b===pr)B=t.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Mi||b===Zi)B=t.DEPTH_COMPONENT24;else if(b===Yn)B=t.DEPTH_COMPONENT32F;else if(b===pr)B=t.DEPTH_COMPONENT16;return B}function _(A,b){if(E(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==hn)return Math.log2(Math.max(b.width,b.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return b.mipmaps.length;else return 1}function R(A){let b=new WeakRef(A);i.get(A).__ref=b,x.add(b),y.register(A,b,b)}function P(A){let b=i.get(A).__ref;if(b===void 0)return;x.delete(b),y.unregister(b)}function I(A){U(A.target)}function O(A){F(A.target)}function U(A){if(A.removeEventListener("dispose",I),P(A),K(A),A.isVideoTexture)u.delete(A);if(A.isHTMLTexture)h.delete(A)}function F(A){A.removeEventListener("dispose",O),P(A),j(A)}function X(){for(let A of x){let b=A.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)F(b);else U(b)}x.clear(),h.clear()}function K(A){let b=i.get(A);if(b.__webglInit===void 0)return;let B=A.source,st=f.get(B);if(st){let tt=st[b.__cacheKey];if(tt.usedTimes--,tt.usedTimes===0)k(A);if(Object.keys(st).length===0)f.delete(B)}i.remove(A)}function k(A){let b=i.get(A);t.deleteTexture(b.__webglTexture);let B=A.source,st=f.get(B);delete st[b.__cacheKey],a.memory.textures--}function j(A){let b=i.get(A);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A)U(B);if(A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ct=0;ct<b.__webglFramebuffer[tt].length;ct++)t.deleteFramebuffer(b.__webglFramebuffer[tt][ct]);else t.deleteFramebuffer(b.__webglFramebuffer[tt]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)t.deleteFramebuffer(b.__webglFramebuffer[tt]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)if(b.__webglColorRenderbuffer[tt])t.deleteRenderbuffer(b.__webglColorRenderbuffer[tt])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=A.textures;for(let tt=0,ct=st.length;tt<ct;tt++){let pt=i.get(st[tt]);if(pt.__webglTexture)t.deleteTexture(pt.__webglTexture),a.memory.textures--;i.remove(st[tt])}i.remove(A)}let q=0;function J(){q=0}function At(){return q}function Mt(A){q=A}function Q(){let A=q;if(A>=s.maxTextures)Wt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,A}function rt(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Rt(A,b){let B=i.get(A);if(A.isVideoTexture)Ht(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let st=A.image;if(st===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(B,A,b);return}}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+b)}function Ut(A,b){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){wt(B,A,b);return}else if(A.isExternalTexture)B.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+b)}function Dt(A,b){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){wt(B,A,b);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+b)}function St(A,b){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Tt(B,A,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+b)}let he={[vd]:t.REPEAT,[La]:t.CLAMP_TO_EDGE,[bd]:t.MIRRORED_REPEAT},Qt={[mn]:t.NEAREST,[Na]:t.NEAREST_MIPMAP_NEAREST,[Ll]:t.NEAREST_MIPMAP_LINEAR,[hn]:t.LINEAR,[Md]:t.LINEAR_MIPMAP_NEAREST,[Ns]:t.LINEAR_MIPMAP_LINEAR},kt={[Id]:t.NEVER,[vc]:t.ALWAYS,[Pd]:t.LESS,[_c]:t.LEQUAL,[Ld]:t.EQUAL,[yc]:t.GEQUAL,[Nd]:t.GREATER,[Dd]:t.NOTEQUAL};function le(A,b){let{magFilter:B,minFilter:st}=b;if(b.type===Yn&&b.format!==Ji&&b.format!==li&&e.has("OES_texture_float_linear")===!1){if(B!==mn||st!==mn&&st!==Na)Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");B=mn,st=st!==mn&&st!==hn&&b.mipmaps.length>0?Na:mn}if(t.texParameteri(A,t.TEXTURE_WRAP_S,he[b.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,he[b.wrapT]),A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)t.texParameteri(A,t.TEXTURE_WRAP_R,he[b.wrapR]);if(t.texParameteri(A,t.TEXTURE_MAG_FILTER,Qt[B]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,Qt[st]),b.compareFunction)t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,kt[b.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn)return;if(b.minFilter!==Ll&&b.minFilter!==Ns)return;if(b.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let tt=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function et(A,b){let B=!1;if(A.__webglInit===void 0)A.__webglInit=!0,b.addEventListener("dispose",I),R(b);let st=b.source,tt=f.get(st);if(tt===void 0)tt={},f.set(st,tt);let ct=rt(b);if(ct!==A.__cacheKey){if(tt[ct]===void 0)tt[ct]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,B=!0;tt[ct].usedTimes++;let pt=tt[A.__cacheKey];if(pt!==void 0){if(tt[A.__cacheKey].usedTimes--,pt.usedTimes===0)k(b)}A.__cacheKey=ct,A.__webglTexture=tt[ct].texture}return B}function lt(A,b,B){return Math.floor(Math.floor(A/B)/b)}function ht(A,b,B,st){let ct=A.updateRanges;if(ct.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,B,st,b.data);else{ct.sort((Ot,C)=>Ot.start-C.start);let pt=0;for(let Ot=1;Ot<ct.length;Ot++){let C=ct[pt],Y=ct[Ot],nt=C.start+C.count,ot=lt(Y.start,b.width,4),xt=lt(C.start,b.width,4);if(Y.start<=nt+1&&ot===xt&&lt(Y.start+Y.count-1,b.width,4)===ot)C.count=Math.max(C.count,Y.start+Y.count-C.start);else++pt,ct[pt]=Y}ct.length=pt+1;let V=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),dt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let Ot=0,C=ct.length;Ot<C;Ot++){let Y=ct[Ot],nt=Math.floor(Y.start/4),ot=Math.ceil(Y.count/4),xt=nt%b.width,vt=Math.floor(nt/b.width),Et=ot,ut=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,xt),n.pixelStorei(t.UNPACK_SKIP_ROWS,vt),n.texSubImage2D(t.TEXTURE_2D,0,xt,vt,Et,1,B,st,b.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,V),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,dt)}}function wt(A,b,B){let st=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)st=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)st=t.TEXTURE_3D;let tt=et(A,b),ct=b.source;n.bindTexture(st,A.__webglTexture,t.TEXTURE0+B);let pt=i.get(ct);if(ct.version!==pt.__version||tt===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ut=oe.getPrimaries(oe.workingColorSpace),Kt=b.colorSpace===ji?null:oe.getPrimaries(b.colorSpace),Lt=b.colorSpace===ji||ut===Kt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=T(b.image,!1,s.maxTextureSize);Z=qt(b,Z);let dt=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),C=w(b.internalFormat,dt,Ot,b.normalized,b.colorSpace,b.isVideoTexture);le(st,b);let Y,nt=b.mipmaps,ot=b.isVideoTexture!==!0,xt=pt.__version===void 0||tt===!0,vt=ct.dataReady,Et=_(b,Z);if(b.isDepthTexture){if(C=p(b.format===li,b.type),xt)if(ot)n.texStorage2D(t.TEXTURE_2D,1,C,Z.width,Z.height);else n.texImage2D(t.TEXTURE_2D,0,C,Z.width,Z.height,0,dt,Ot,null)}else if(b.isDataTexture)if(nt.length>0){if(ot&&xt)n.texStorage2D(t.TEXTURE_2D,Et,C,nt[0].width,nt[0].height);for(let ut=0,Kt=nt.length;ut<Kt;ut++)if(Y=nt[ut],ot){if(vt)n.texSubImage2D(t.TEXTURE_2D,ut,0,0,Y.width,Y.height,dt,Ot,Y.data)}else n.texImage2D(t.TEXTURE_2D,ut,C,Y.width,Y.height,0,dt,Ot,Y.data);b.generateMipmaps=!1}else if(ot){if(xt)n.texStorage2D(t.TEXTURE_2D,Et,C,Z.width,Z.height);if(vt)ht(b,Z,dt,Ot)}else n.texImage2D(t.TEXTURE_2D,0,C,Z.width,Z.height,0,dt,Ot,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(ot&&xt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Et,C,nt[0].width,nt[0].height,Z.depth);for(let ut=0,Kt=nt.length;ut<Kt;ut++)if(Y=nt[ut],b.format!==oi)if(dt!==null)if(ot){if(vt)if(b.layerUpdates.size>0){let Lt=th(Y.width,Y.height,b.format,b.type);for(let _t of b.layerUpdates){let ne=Y.data.subarray(_t*Lt/Y.data.BYTES_PER_ELEMENT,(_t+1)*Lt/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ut,0,0,_t,Y.width,Y.height,1,dt,ne)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ut,0,0,0,Y.width,Y.height,Z.depth,dt,Y.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ut,C,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ot){if(vt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,ut,0,0,0,Y.width,Y.height,Z.depth,dt,Ot,Y.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,ut,C,Y.width,Y.height,Z.depth,0,dt,Ot,Y.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(ot&&xt)n.texStorage2D(t.TEXTURE_2D,Et,C,nt[0].width,nt[0].height);for(let ut=0,Kt=nt.length;ut<Kt;ut++)if(Y=nt[ut],b.format!==oi)if(dt!==null)if(ot){if(vt)n.compressedTexSubImage2D(t.TEXTURE_2D,ut,0,0,Y.width,Y.height,dt,Y.data)}else n.compressedTexImage2D(t.TEXTURE_2D,ut,C,Y.width,Y.height,0,Y.data);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ot){if(vt)n.texSubImage2D(t.TEXTURE_2D,ut,0,0,Y.width,Y.height,dt,Ot,Y.data)}else n.texImage2D(t.TEXTURE_2D,ut,C,Y.width,Y.height,0,dt,Ot,Y.data)}else if(b.isDataArrayTexture)if(ot){if(xt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Et,C,Z.width,Z.height,Z.depth);if(vt)if(b.layerUpdates.size>0){let ut=th(Z.width,Z.height,b.format,b.type);for(let Kt of b.layerUpdates){let Lt=Z.data.subarray(Kt*ut/Z.data.BYTES_PER_ELEMENT,(Kt+1)*ut/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Kt,Z.width,Z.height,1,dt,Ot,Lt)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,dt,Ot,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,dt,Ot,Z.data);else if(b.isData3DTexture)if(ot){if(xt)n.texStorage3D(t.TEXTURE_3D,Et,C,Z.width,Z.height,Z.depth);if(vt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,dt,Ot,Z.data)}else n.texImage3D(t.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,dt,Ot,Z.data);else if(b.isFramebufferTexture){if(xt)if(ot)n.texStorage2D(t.TEXTURE_2D,Et,C,Z.width,Z.height);else{let ut=Z.width,Kt=Z.height;for(let Lt=0;Lt<Et;Lt++)n.texImage2D(t.TEXTURE_2D,Lt,C,ut,Kt,0,dt,Ot,null),ut>>=1,Kt>>=1}}else if(b.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let ut=t.canvas;if(ut.getAttribute("content")!=="drawable")ut.setAttribute("content","drawable");if(!Z.hasAttribute("drawable"))Z.setAttribute("drawable","");if(Z.parentNode!==ut){ut.appendChild(Z),h.add(b),ut.onpaint=(ne)=>{let Le=ne.changedElements;for(let vn of h)if(Le.includes(vn.image))vn.needsUpdate=!0},ut.requestPaint();return}let Kt;try{Kt=ut.getElementImageDefaultSize(Z)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ut.requestPaint();return}let Lt=Math.ceil(Kt.width),_t=Math.ceil(Kt.height);if(Lt===0||_t===0)return;if(xt||A.__width!==Lt||A.__height!==_t)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Lt,_t,0,t.RGBA,t.UNSIGNED_BYTE,null),A.__width=Lt,A.__height=_t;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Z,{width:Lt,height:_t}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&xt){let ut=Ue(nt[0]);n.texStorage2D(t.TEXTURE_2D,Et,C,ut.width,ut.height)}for(let ut=0,Kt=nt.length;ut<Kt;ut++)if(Y=nt[ut],ot){if(vt)n.texSubImage2D(t.TEXTURE_2D,ut,0,0,dt,Ot,Y)}else n.texImage2D(t.TEXTURE_2D,ut,C,dt,Ot,Y);b.generateMipmaps=!1}else if(ot){if(xt){let ut=Ue(Z);n.texStorage2D(t.TEXTURE_2D,Et,C,ut.width,ut.height)}if(vt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,dt,Ot,Z)}else n.texImage2D(t.TEXTURE_2D,0,C,dt,Ot,Z);if(E(b)&&b.mipmapsAutoUpdate===!0)v(st);if(pt.__version=ct.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function Tt(A,b,B){if(b.image.length!==6)return;let st=et(A,b),tt=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+B);let ct=i.get(tt);if(tt.version!==ct.__version||st===!0){n.activeTexture(t.TEXTURE0+B);let pt=oe.getPrimaries(oe.workingColorSpace),V=b.colorSpace===ji?null:oe.getPrimaries(b.colorSpace),Z=b.colorSpace===ji||pt===V?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ot=b.image[0]&&b.image[0].isDataTexture,C=[];for(let _t=0;_t<6;_t++){if(!dt&&!Ot)C[_t]=T(b.image[_t],!0,s.maxCubemapSize);else C[_t]=Ot?b.image[_t].image:b.image[_t];C[_t]=qt(b,C[_t])}let Y=C[0],nt=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),xt=w(b.internalFormat,nt,ot,b.normalized,b.colorSpace),vt=b.isVideoTexture!==!0,Et=ct.__version===void 0||st===!0,ut=tt.dataReady,Kt=_(b,Y);le(t.TEXTURE_CUBE_MAP,b);let Lt;if(b.isDepthTexture){if(xt=p(b.format===li,b.type),Et)if(vt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let _t=0;_t<6;_t++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,Y.width,Y.height,0,nt,ot,null)}else if(dt){if(vt&&Et)n.texStorage2D(t.TEXTURE_CUBE_MAP,Kt,xt,Y.width,Y.height);for(let _t=0;_t<6;_t++){Lt=C[_t].mipmaps;for(let ne=0;ne<Lt.length;ne++){let Le=Lt[ne];if(b.format!==oi)if(nt!==null)if(vt){if(ut)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,0,0,Le.width,Le.height,nt,Le.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,xt,Le.width,Le.height,0,Le.data);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(vt){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,0,0,Le.width,Le.height,nt,ot,Le.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne,xt,Le.width,Le.height,0,nt,ot,Le.data)}}}else{if(Lt=b.mipmaps,vt&&Et){if(Lt.length>0)Kt++;let _t=Ue(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Kt,xt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Ot){if(vt){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,C[_t].width,C[_t].height,nt,ot,C[_t].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,C[_t].width,C[_t].height,0,nt,ot,C[_t].data);for(let ne=0;ne<Lt.length;ne++){let vn=Lt[ne].image[_t].image;if(vt){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,0,0,vn.width,vn.height,nt,ot,vn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,xt,vn.width,vn.height,0,nt,ot,vn.data)}}else{if(vt){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,nt,ot,C[_t])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,nt,ot,C[_t]);for(let ne=0;ne<Lt.length;ne++){let Le=Lt[ne];if(vt){if(ut)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,0,0,nt,ot,Le.image[_t])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ne+1,xt,nt,ot,Le.image[_t])}}}if(E(b)&&b.mipmapsAutoUpdate===!0)v(t.TEXTURE_CUBE_MAP);if(ct.__version=tt.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function Ft(A,b,B,st,tt,ct){let pt=r.convert(B.format,B.colorSpace),V=r.convert(B.type),Z=w(B.internalFormat,pt,V,B.normalized,B.colorSpace),dt=i.get(b),Ot=i.get(B);if(Ot.__renderTarget=b,!dt.__hasExternalTextures){let C=Math.max(1,b.width>>ct),Y=Math.max(1,b.height>>ct);if(tt===t.TEXTURE_3D||tt===t.TEXTURE_2D_ARRAY)n.texImage3D(tt,ct,Z,C,Y,b.depth,0,pt,V,null);else n.texImage2D(tt,ct,Z,C,Y,0,pt,V,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,A),ge(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,st,tt,Ot.__webglTexture,0,ft(b));else if(tt===t.TEXTURE_2D||tt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,st,tt,Ot.__webglTexture,ct);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Nt(A,b,B){if(t.bindRenderbuffer(t.RENDERBUFFER,A),b.depthBuffer){let st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ct=p(b.stencilBuffer,tt),pt=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(ge(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ft(b),ct,b.width,b.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,ft(b),ct,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,ct,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,pt,t.RENDERBUFFER,A)}else{let st=b.textures;for(let tt=0;tt<st.length;tt++){let ct=st[tt],pt=r.convert(ct.format,ct.colorSpace),V=r.convert(ct.type),Z=w(ct.internalFormat,pt,V,ct.normalized,ct.colorSpace);if(ge(b))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ft(b),Z,b.width,b.height);else if(B)t.renderbufferStorageMultisample(t.RENDERBUFFER,ft(b),Z,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,Z,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ie(A,b,B){let st=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(b.depthTexture);tt.__renderTarget=b;let ct=st?b.depthTexture.image[0]:b.depthTexture.image;if(!tt.__webglTexture||ct.width!==b.width||ct.height!==b.height)ct.width=b.width,ct.height=b.height,b.depthTexture.needsUpdate=!0;if(st)St(b.depthTexture,0);else Rt(b.depthTexture,0);let pt=tt.__webglTexture,V=ft(b),Z=st?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,dt=b.depthTexture.format===li?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ji)if(ge(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,dt,Z,pt,0,V);else t.framebufferTexture2D(t.FRAMEBUFFER,dt,Z,pt,0);else if(b.depthTexture.format===li)if(ge(b))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,dt,Z,pt,0,V);else t.framebufferTexture2D(t.FRAMEBUFFER,dt,Z,pt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(A){let b=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(st){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let st=0;st<6;st++)ie(b.__webglFramebuffer[st],A,st);else if(A.texture.mipmaps.length>0)ie(b.__webglFramebuffer[0],A,0);else ie(b.__webglFramebuffer,A,0);else if(B){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=t.createRenderbuffer(),Nt(b.__webglDepthbuffer[st],A,!1);else{let tt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer[st];t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,ct)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),Nt(b.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,ct)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function pe(A,b,B){let st=i.get(A);if(b!==void 0)Ft(st.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(B!==void 0)ee(A)}function N(A){let b=A.texture,B=i.get(A),st=i.get(b);A.addEventListener("dispose",O),R(A);let tt=A.textures,ct=A.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(!pt){if(st.__webglTexture===void 0)st.__webglTexture=t.createTexture();st.__version=b.version,a.memory.textures++}if(ct){B.__webglFramebuffer=[];for(let V=0;V<6;V++)if(b.mipmaps.length>0){B.__webglFramebuffer[V]=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[V][Z]=t.createFramebuffer()}else B.__webglFramebuffer[V]=t.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let V=0;V<b.mipmaps.length;V++)B.__webglFramebuffer[V]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(pt)for(let V=0,Z=tt.length;V<Z;V++){let dt=i.get(tt[V]);if(dt.__webglTexture===void 0)dt.__webglTexture=t.createTexture(),a.memory.textures++}if(A.samples>0&&ge(A)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let V=0;V<tt.length;V++){let Z=tt[V];B.__webglColorRenderbuffer[V]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[V]);let dt=r.convert(Z.format,Z.colorSpace),Ot=r.convert(Z.type),C=w(Z.internalFormat,dt,Ot,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=ft(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Y,C,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+V,t.RENDERBUFFER,B.__webglColorRenderbuffer[V])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer)B.__webglDepthRenderbuffer=t.createRenderbuffer(),Nt(B.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ct){n.bindTexture(t.TEXTURE_CUBE_MAP,st.__webglTexture),le(t.TEXTURE_CUBE_MAP,b);for(let V=0;V<6;V++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Ft(B.__webglFramebuffer[V][Z],A,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+V,Z);else Ft(B.__webglFramebuffer[V],A,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);if(E(b))v(t.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(pt){for(let V=0,Z=tt.length;V<Z;V++){let dt=tt[V],Ot=i.get(dt),C=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)C=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Ot.__webglTexture),le(C,dt),Ft(B.__webglFramebuffer,A,dt,t.COLOR_ATTACHMENT0+V,C,0),E(dt))v(C)}n.unbindTexture()}else{let V=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)V=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(V,st.__webglTexture),le(V,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Ft(B.__webglFramebuffer[Z],A,b,t.COLOR_ATTACHMENT0,V,Z);else Ft(B.__webglFramebuffer,A,b,t.COLOR_ATTACHMENT0,V,0);if(E(b))v(V);else if(b.mipmaps.length>0)t.texParameteri(V,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)ee(A)}function De(A){let b=A.textures;for(let B=0,st=b.length;B<st;B++){let tt=b[B];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let ct=S(A),pt=i.get(tt).__webglTexture;n.bindTexture(ct,pt),v(ct),n.unbindTexture()}}}let Zt=[];function Ie(A){if(A.samples>0){if(ge(A)===!1){let{textures:b,width:B,height:st}=A,tt=t.COLOR_BUFFER_BIT,ct=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pt=i.get(A),V=b.length>1;if(V)for(let dt=0;dt<b.length;dt++)n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(A.resolveDepthBuffer){if(A.depthBuffer)tt|=t.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)tt|=t.STENCIL_BUFFER_BIT}if(V){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Ot=i.get(b[dt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ot,0)}if(t.blitFramebuffer(0,0,B,st,0,0,B,st,tt,t.NEAREST),l===!0){if(Zt.length=0,Zt.push(t.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)Zt.push(ct);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Zt)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),V)for(let dt=0;dt<b.length;dt++){n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Ot=i.get(b[dt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.TEXTURE_2D,Ot,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function ft(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(A){let b=a.render.frame;if(u.get(A)!==b)u.set(A,b),A.update()}function qt(A,b){let{colorSpace:B,format:st,type:tt}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return b;if(B!==gc&&B!==ji)if(oe.getTransfer(B)===ve){if(st!==oi||tt!==Fn)Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else zt("WebGLTextures: Unsupported texture color space:",B);return b}function Ue(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=J,this.getTextureUnits=At,this.setTextureUnits=Mt,this.setTexture2D=Rt,this.setTexture2DArray=Ut,this.setTexture3D=Dt,this.setTextureCube=St,this.rebindTextures=pe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=ge,this.dispose=X}function wy(t,e){function n(i,s=ji){let r,a=oe.getTransfer(s);if(i===Fn)return t.UNSIGNED_BYTE;if(i===Dl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ed)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sd)return t.BYTE;if(i===wd)return t.SHORT;if(i===pr)return t.UNSIGNED_SHORT;if(i===Nl)return t.INT;if(i===Mi)return t.UNSIGNED_INT;if(i===Yn)return t.FLOAT;if(i===$n)return t.HALF_FLOAT;if(i===Ad)return t.ALPHA;if(i===Rd)return t.RGB;if(i===oi)return t.RGBA;if(i===Ji)return t.DEPTH_COMPONENT;if(i===li)return t.DEPTH_STENCIL;if(i===Da)return t.RED;if(i===Fl)return t.RED_INTEGER;if(i===Ki)return t.RG;if(i===Ol)return t.RG_INTEGER;if(i===Bl)return t.RGBA_INTEGER;if(i===Ua||i===Fa||i===Oa||i===Ba)if(a===ve)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===zl||i===Gl||i===Hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wl||i===Vl||i===Xl||i===ql||i===Yl||i===ka||i===$l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wl||i===Vl)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ql)return r.COMPRESSED_R11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ec)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===hc||i===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cc)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dc||i===fc||i===za||i===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Zi)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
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

}`;class Uf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:Ty,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new an(new Qi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ff extends ci{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,d=null,f=null,x=typeof XRWebGLBinding<"u",y=new Uf,m={},g=e.getContextAttributes(),T=null,E=null,v=[],S=[],w=new at,p=null,_=null,R=new nn;R.viewport=new Se;let P=new nn;P.viewport=new Se;let I=[R,P],O=new Kc,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=v[Q];if(rt===void 0)rt=new xr,v[Q]=rt;return rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=v[Q];if(rt===void 0)rt=new xr,v[Q]=rt;return rt.getGripSpace()},this.getHand=function(Q){let rt=v[Q];if(rt===void 0)rt=new xr,v[Q]=rt;return rt.getHandSpace()};function X(Q){let rt=S.indexOf(Q.inputSource);if(rt===-1)return;let Rt=v[rt];if(Rt!==void 0)Rt.update(Q.inputSource,Q.frame,l||r),Rt.dispatchEvent({type:Q.type,data:Q.inputSource})}function K(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",k);for(let Q=0;Q<v.length;Q++){let rt=S[Q];if(rt===null)continue;S[Q]=null,v[Q].disconnect(rt)}U=null,F=null,y.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(T),d=null,h=null,u=null,i=null,E=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(w.width,w.height,!1),_!==null){let Q=_.camera;Q.fov=_.fov,Q.zoom=_.zoom,Q.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(a=Q,n.isPresenting===!0)Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&x)u=new XRWebGLBinding(i,e);return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",K),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0)await e.makeXRCompatible();if(p=t.getPixelRatio(),t.getSize(w),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new wn(d.framebufferWidth,d.framebufferHeight,{format:oi,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt=null,Ut=null,Dt=null;if(g.depth)Dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=g.stencil?li:Ji,Ut=g.stencil?Zi:Mi;let St={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(St),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new wn(h.textureWidth,h.textureHeight,{format:oi,type:Fn,depthTexture:new Ti(h.textureWidth,h.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(Q){for(let rt=0;rt<Q.removed.length;rt++){let Rt=Q.removed[rt],Ut=S.indexOf(Rt);if(Ut>=0)S[Ut]=null,v[Ut].disconnect(Rt)}for(let rt=0;rt<Q.added.length;rt++){let Rt=Q.added[rt],Ut=S.indexOf(Rt);if(Ut===-1){for(let St=0;St<v.length;St++)if(St>=S.length){S.push(Rt),Ut=St;break}else if(S[St]===null){S[St]=Rt,Ut=St;break}if(Ut===-1)break}let Dt=v[Ut];if(Dt)Dt.connect(Rt)}}function j(Q,rt){if(rt===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:rt,far:Rt}=Q;if(y.texture!==null){if(y.depthNear>0)rt=y.depthNear;if(y.depthFar>0)Rt=y.depthFar}if(O.near=P.near=R.near=rt,O.far=P.far=R.far=Rt,U!==O.near||F!==O.far)i.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,F=O.far;O.layers.mask=Q.layers.mask|6,R.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;let Ut=Q.parent,Dt=O.cameras;j(O,Ut);for(let St=0;St<Dt.length;St++)j(Dt[St],Ut);if(O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),_===null&&Q.isPerspectiveCamera)_={camera:Q,fov:Q.fov,zoom:Q.zoom};q(Q,O,Ut)};function q(Q,rt,Rt){if(Rt===null)Q.matrix.copy(rt.matrixWorld);else Q.matrix.copy(Rt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Ia*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return O},this.getFoveation=function(){if(h===null&&d===null)return;return o},this.setFoveation=function(Q){if(o=Q,h!==null)h.fixedFoveation=Q;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=Q},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(O)},this.getCameraTexture=function(Q){return m[Q]};let J=null;function At(Q,rt){if(c=rt.getViewerPose(l||r),f=rt,c!==null){let Rt=c.views;if(d!==null)t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E);let Ut=!1;if(Rt.length!==O.cameras.length)O.cameras.length=0,Ut=!0;for(let Qt=0;Qt<Rt.length;Qt++){let kt=Rt[Qt],le=null;if(d!==null)le=d.getViewport(kt);else{let lt=u.getViewSubImage(h,kt);if(le=lt.viewport,Qt===0)t.setRenderTargetTextures(E,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(E)}let et=I[Qt];if(et===void 0)et=new nn,et.layers.enable(Qt),et.viewport=new Se,I[Qt]=et;if(et.matrix.fromArray(kt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(kt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(le.x,le.y,le.width,le.height),Qt===0)O.matrix.copy(et.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale);if(Ut===!0)O.cameras.push(et)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Qt=u.getDepthInformation(Rt[0]);if(Qt&&Qt.isValid&&Qt.texture)y.init(Qt,i.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Qt=0;Qt<Rt.length;Qt++){let kt=Rt[Qt].camera;if(kt){let le=m[kt];if(!le)le=new Za,m[kt]=le;let et=u.getCameraImage(kt);le.sourceTexture=et}}}}for(let Rt=0;Rt<v.length;Rt++){let Ut=S[Rt],Dt=v[Rt];if(Ut!==null&&Dt!==void 0)Dt.update(Ut,rt,l||r)}if(J)J(Q,rt);if(rt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:rt});f=null}let Mt=new yf;Mt.setAnimationLoop(At),this.setAnimationLoop=function(Q){J=Q},this.dispose=function(){}}}var Ay=new ue,Of=new Yt;Of.set(-1,0,0,0,1,0,0,0,1);function Ry(t,e){function n(m,g){if(m.matrixAutoUpdate===!0)m.updateMatrix();g.value.copy(m.matrix)}function i(m,g){if(g.color.getRGB(m.fogColor.value,Oc(t)),g.isFog)m.fogNear.value=g.near,m.fogFar.value=g.far;else if(g.isFogExp2)m.fogDensity.value=g.density}function s(m,g,T,E,v){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(m,g);else if(g.isMeshLambertMaterial){if(r(m,g),g.envMap)m.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(m,g),h(m,g);else if(g.isMeshPhongMaterial){if(r(m,g),u(m,g),g.envMap)m.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(m,g),d(m,g),g.isMeshPhysicalMaterial)f(m,g,v)}else if(g.isMeshMatcapMaterial)r(m,g),x(m,g);else if(g.isMeshDepthMaterial)r(m,g);else if(g.isMeshDistanceMaterial)r(m,g),y(m,g);else if(g.isMeshNormalMaterial)r(m,g);else if(g.isLineBasicMaterial){if(a(m,g),g.isLineDashedMaterial)o(m,g)}else if(g.isPointsMaterial)l(m,g,T,E);else if(g.isSpriteMaterial)c(m,g);else if(g.isShadowMaterial)m.color.value.copy(g.color),m.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(m,g){if(m.opacity.value=g.opacity,g.color)m.diffuse.value.copy(g.color);if(g.emissive)m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)m.map.value=g.map,n(g.map,m.mapTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.bumpMap){if(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===cn)m.bumpScale.value*=-1}if(g.normalMap){if(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===cn)m.normalScale.value.negate()}if(g.displacementMap)m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias;if(g.emissiveMap)m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform);if(g.specularMap)m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest;let T=e.get(g),{envMap:E,envMapRotation:v}=T;if(E){if(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(Of);m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio}if(g.lightMap)m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform);if(g.aoMap)m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform)}function a(m,g){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map)m.map.value=g.map,n(g.map,m.mapTransform)}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,T,E){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=E*0.5,g.map)m.map.value=g.map,n(g.map,m.uvTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest}function c(m,g){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map)m.map.value=g.map,n(g.map,m.mapTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,0.0001)}function h(m,g){if(g.gradientMap)m.gradientMap.value=g.gradientMap}function d(m,g){if(m.metalness.value=g.metalness,g.metalnessMap)m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=g.roughness,g.roughnessMap)m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform);if(g.envMap)m.envMapIntensity.value=g.envMapIntensity}function f(m,g,T){if(m.ior.value=g.ior,g.diffuseRoughness>0){if(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(g.sheen>0){if(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform);if(g.sheenRoughnessMap)m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform);if(g.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn)m.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)m.dispersion.value=g.dispersion;if(g.retroreflectivity>0)m.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform);if(g.iridescenceThicknessMap)m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(g.transmission>0){if(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap)m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=g.thickness,g.thicknessMap)m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap)m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform);if(g.specularIntensityMap)m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,g){if(g.matcap)m.matcap.value=g.matcap}function y(m,g){let T=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cy(t,e,n,i){let s={},r={};function a(T,E){let v=E.program;i.uniformBlockBinding(T,v,s[T.id])}function o(T,E){let v=s[T.id];if(v===void 0)x(T),v=l(T),s[T.id]=v,T.addEventListener("dispose",m);let S=E.program;i.updateUBOMapping(T,S);let w=e.render.frame;if(r[T.id]!==w)c(T),r[T.id]=w}function l(T){let E=t.createBuffer(),{__size:v,usage:S}=T;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,v,S),t.bindBuffer(t.UNIFORM_BUFFER,null),E}function c(T){let E=s[T.id],{uniforms:v,__cache:S}=T;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let w=0,p=v.length;w<p;w++){let _=v[w];if(Array.isArray(_))for(let R=0,P=_.length;R<P;R++)u(_[R],w,R,S);else u(_,w,0,S)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(T,E,v,S){if(d(T,E,v,S)===!0){let{__offset:w,value:p}=T;if(Array.isArray(p)){let _=0;for(let R=0;R<p.length;R++){let P=p[R],I=y(P,!0);h(P,T.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,T.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,T.__data)}}function h(T,E,v){if(typeof T==="number"||typeof T==="boolean")E[v]=T;else if(T.isMatrix3)E[v]=T.elements[0],E[v+1]=T.elements[1],E[v+2]=T.elements[2],E[v+3]=0,E[v+4]=T.elements[3],E[v+5]=T.elements[4],E[v+6]=T.elements[5],E[v+7]=0,E[v+8]=T.elements[6],E[v+9]=T.elements[7],E[v+10]=T.elements[8],E[v+11]=0;else if(ArrayBuffer.isView(T))E.set(T.subarray(0,E.length-v),v);else T.toArray(E,v)}function d(T,E,v,S){let w=T.value,p=E+"_"+v;if(Array.isArray(w)){if(S[p]===void 0)S[p]=[];let _=S[p],R=!1;for(let P=0;P<w.length;P++)if(f(w[P],_,P)===!0)R=!0;return R}return f(w,S,p)}function f(T,E,v){if(E[v]===void 0){if(typeof T==="number"||typeof T==="boolean")E[v]=T;else if(ArrayBuffer.isView(T))E[v]=T.slice();else E[v]=T.clone();return!0}else{let S=E[v];if(typeof T==="number"||typeof T==="boolean"){if(S!==T)return E[v]=T,!0}else if(ArrayBuffer.isView(T))return!0;else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function x(T){let E=T.uniforms,v=0,S=16;for(let p=0,_=E.length;p<_;p++){let R=Array.isArray(E[p])?E[p]:[E[p]];for(let P=0,I=R.length;P<I;P++){let O=R[P],U=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(E[p])||Array.isArray(O.value),X=v;for(let k=0,j=U.length;k<j;k++){let q=U[k],J=y(q,F),At=v%S,Mt=At%J.boundary,Q=At+Mt;if(v+=Mt,Q!==0&&S-Q<J.storage)v+=S-Q;if(k===0)X=v;v+=J.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((v-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let w=v%S;if(w>0)v+=S-w;return T.__size=v,T.__cache={},this}function y(T,E){let v={boundary:0,storage:0};if(typeof T==="number"||typeof T==="boolean")v.boundary=4,v.storage=4;else if(T.isVector2)v.boundary=8,v.storage=8;else if(T.isVector3||T.isColor)v.boundary=16,v.storage=12;else if(T.isVector4)v.boundary=16,v.storage=16;else if(T.isMatrix3)v.boundary=16,v.storage=48;else if(T.isMatrix4)v.boundary=16,v.storage=64;else if(T.isTexture)Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(T))v.boundary=16,v.storage=T.byteLength;else Wt("WebGLRenderer: Unsupported uniform value type.",T);if(E===!0)v.boundary=16,v.storage=Math.ceil(v.storage/16)*16;return v}function m(T){let E=T.target;E.removeEventListener("dispose",m),t.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let T in s)t.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var Iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function Py(){if(Zn===null)Zn=new Us(Iy,16,16,Ki,$n),Zn.name="DFG_LUT",Zn.minFilter=hn,Zn.magFilter=hn,Zn.wrapS=La,Zn.wrapT=La,Zn.generateMipmaps=!1,Zn.needsUpdate=!0;return Zn}class rh{constructor(t={}){let{canvas:e=Ud(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let x=d,y=new Set([Bl,Ol,Fl]),m=new Set([Fn,Mi,pr,Zi,Dl,Ul]),g=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,S=null,w=[],p=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,I=null,O=null,U=null,F=null;this._outputColorSpace=Ga;let X=0,K=0,k=null,j=-1,q=null,J=new Se,At=new Se,Mt=null,Q=new Gt(0),rt=0,{width:Rt,height:Ut}=e,Dt=1,St=null,he=null,Qt=new Se(0,0,Rt,Ut),kt=new Se(0,0,Rt,Ut),le=!1,et=new Wi,lt=new qa,ht=!1,wt=!1,Tt=new ue,Ft=new D,Nt=new Se,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function pe(){return k===null?Dt:1}let N=n;function De(M,L){return e.getContext(M,L)}let Zt,Ie,ft,ge,Ht,qt,Ue,A,b,B,st,tt,ct,pt,V,Z,dt,Ot,C,Y,nt,ot,xt;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${zu}`);if(e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),N===null){if(N=De("webgl2",M),N===null)if(De("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(M){throw e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),zt("WebGLRenderer: "+M.message),M}function vt(){if(Zt=new Hx(N),Zt.init(),nt=new wy(N,Zt),Ie=new Px(N,Zt,t,nt),ft=new My(N,Zt),Ie.reversedDepthBuffer&&h)ft.buffers.depth.setReversed(!0);O=N.createFramebuffer(),U=N.createFramebuffer(),F=N.createFramebuffer(),ge=new Xx(N),Ht=new ly,qt=new Sy(N,Zt,ft,Ht,Ie,nt,ge),Ue=new Gx(R),A=new Vm(N),ot=new Cx(N,A),b=new Wx(N,A,ge,ot),B=new Yx(N,b,A,ot,ge),Ot=new qx(N,Ie,qt),V=new Lx(Ht),st=new oy(R,Ue,Zt,Ie,ot,V),tt=new Ry(R,Ht),ct=new hy,pt=new gy(Zt),dt=new Rx(R,Ue,ft,B,f,o),Z=new by(R,B,Ie),xt=new Cy(N,ge,Ie,ft),C=new Ix(N,Zt,ge),Y=new Vx(N,Zt,ge),ge.programs=st.programs,R.capabilities=Ie,R.extensions=Zt,R.properties=Ht,R.renderLists=ct,R.shadowMap=Z,R.state=ft,R.info=ge}if(x!==Fn)_=new Zx(x,e.width,e.height,a,i,s);let Et=new Ff(R,N);this.xr=Et,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Zt.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=Zt.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(M){if(M===void 0||M===Dt)return;Dt=M,this.setSize(Rt,Ut,!1)},this.getSize=function(M){return M.set(Rt,Ut)},this.setSize=function(M,L,W=!0){if(Et.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Rt=M,Ut=L,e.width=Math.floor(M*Dt),e.height=Math.floor(L*Dt),W===!0)e.style.width=M+"px",e.style.height=L+"px";if(_!==null)_.setSize(e.width,e.height);this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Rt*Dt,Ut*Dt).floor()},this.setDrawingBufferSize=function(M,L,W){if(Rt=M,Ut=L,Dt=W,e.width=Math.floor(M*W),e.height=Math.floor(L*W),_!==null)_.setSize(e.width,e.height);this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===Fn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(J)},this.getViewport=function(M){return M.copy(Qt)},this.setViewport=function(M,L,W,z){if(M.isVector4)Qt.set(M.x,M.y,M.z,M.w);else Qt.set(M,L,W,z);ft.viewport(J.copy(Qt).multiplyScalar(pe()).round())},this.getScissor=function(M){return M.copy(kt)},this.setScissor=function(M,L,W,z){if(M.isVector4)kt.set(M.x,M.y,M.z,M.w);else kt.set(M,L,W,z);ft.scissor(At.copy(kt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(M){ft.setScissorTest(le=M)},this.setOpaqueSort=function(M){St=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,W=!0){let z=0;if(M){let G=!1;if(k!==null){let mt=k.texture.format;G=y.has(mt)}if(G){let mt=k.texture.type,Ct=m.has(mt),gt=dt.getClearColor(),bt=dt.getClearAlpha(),{r:Bt,g:Vt,b:ae}=gt;if(Ct)g[0]=Bt,g[1]=Vt,g[2]=ae,g[3]=bt,N.clearBufferuiv(N.COLOR,0,g);else T[0]=Bt,T[1]=Vt,T[2]=ae,T[3]=bt,N.clearBufferiv(N.COLOR,0,T)}else z|=N.COLOR_BUFFER_BIT}if(L)z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(W)z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),I=M},this.dispose=function(){if(e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),_!==null)_.dispose();dt.dispose(),ct.dispose(),pt.dispose(),qt.dispose(),Ht.dispose(),Ue.dispose(),B.dispose(),b.dispose(),ot.dispose(),xt.dispose(),st.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Uh),Et.removeEventListener("sessionend",Fh),Ii.stop()};function ut(M){M.preventDefault(),wc("WebGLRenderer: Context Lost."),P=!0}function Kt(){wc("WebGLRenderer: Context Restored."),P=!1;let M=ge.autoReset,L=Z.enabled,W=Z.autoUpdate,z=Z.needsUpdate,G=Z.type;vt(),ge.autoReset=M,Z.enabled=L,Z.autoUpdate=W,Z.needsUpdate=z,Z.type=G}function Lt(M){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _t(M){let L=M.target;L.removeEventListener("dispose",_t),ne(L)}function ne(M){Le(M),Ht.remove(M)}function Le(M){let L=Ht.get(M).programs;if(L!==void 0){if(L.forEach(function(W){st.releaseProgram(W)}),M.isShaderMaterial||M.isNodeMaterial)st.releaseShaderCache(M)}}this.renderBufferDirect=function(M,L,W,z,G,mt){if(L===null)L=ie;let Ct=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=bp(M,L,W,z,G);ft.setMaterial(z,Ct);let bt=W.index,Bt=1;if(z.wireframe===!0){if(bt=b.getWireframeAttribute(W),bt===void 0)return;Bt=2}let Vt=W.drawRange,ae=W.attributes.position,Pt=Vt.start*Bt,se=(Vt.start+Vt.count)*Bt;if(mt!==null)Pt=Math.max(Pt,mt.start*Bt),se=Math.min(se,(mt.start+mt.count)*Bt);if(bt!==null)Pt=Math.max(Pt,0),se=Math.min(se,bt.count);else if(ae!==void 0&&ae!==null)Pt=Math.max(Pt,0),se=Math.min(se,ae.count);let Ae=se-Pt;if(Ae<0||Ae===1/0)return;ot.setup(G,z,gt,W,bt);let be,ye=C;if(bt!==null)be=A.get(bt),ye=Y,ye.setIndex(be);if(G.isMesh)if(z.wireframe===!0)ft.setLineWidth(z.wireframeLinewidth*pe()),ye.setMode(N.LINES);else ye.setMode(N.TRIANGLES);else if(G.isLine){let Ye=z.linewidth;if(Ye===void 0)Ye=1;if(ft.setLineWidth(Ye*pe()),G.isLineSegments)ye.setMode(N.LINES);else if(G.isLineLoop)ye.setMode(N.LINE_LOOP);else ye.setMode(N.LINE_STRIP)}else if(G.isPoints)ye.setMode(N.POINTS);else if(G.isSprite)ye.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(!Zt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ye,_multiDrawCounts:It,_multiDrawCount:en}=G,me=bt?A.get(bt).bytesPerElement:1,Pi=Ht.get(z).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)Pi.setValue(N,"_gl_DrawID",$e),ye.render(Ye[$e]/me,It[$e])}else ye.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ye.renderInstances(Pt,Ae,G.count);else if(W.isInstancedBufferGeometry){let Ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,It=Math.min(W.instanceCount,Ye);ye.renderInstances(Pt,Ae,It)}else ye.render(Pt,Ae)};function vn(M,L,W,z){if(I!==null&&M.isNodeMaterial)I.setObject(z,M);if(ht===!0)V.setState(M,W,!1);if(M.transparent===!0&&M.side===Sn&&M.forceSinglePass===!1)M.side=cn,M.needsUpdate=!0,Ys(M,L,z),M.side=Ps,M.needsUpdate=!0,Ys(M,L,z),M.side=Sn;else Ys(M,L,z)}this.compile=function(M,L,W=null){if(W===null)W=M;if(I!==null)I.renderStart(M,L,W);if(S=pt.get(W),S.init(L),p.push(S),W.traverseVisible(function(G){if(G.isLight&&G.layers.test(L.layers)){if(S.pushLight(G),G.castShadow)S.pushShadow(G)}}),M!==W)M.traverseVisible(function(G){if(G.isLight&&G.layers.test(L.layers)){if(S.pushLight(G),G.castShadow)S.pushShadow(G)}});if(S.setupLights(),I!==null)I.updateLights(S.state.lightsArray);if(wt=this.localClippingEnabled,ht=V.init(this.clippingPlanes,wt),ht===!0)V.setGlobalState(this.clippingPlanes,L);if(I!==null)Z.render(S.state.shadowsArray,W,L);let z=new Set;if(M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){let gt=mt[Ct];vn(gt,W,L,G),z.add(gt)}else vn(mt,W,L,G),z.add(mt)}),S=p.pop(),I!==null)I.renderEnd();return z},this.compileAsync=function(M,L,W=null){let z=this.compile(M,L,W);return new Promise((G)=>{function mt(){if(z.forEach(function(Ct){let bt=Ht.get(Ct).currentProgram;if(bt===void 0||bt.isReady())z.delete(Ct)}),z.size===0){G(M);return}setTimeout(mt,10)}if(Zt.get("KHR_parallel_shader_compile")!==null)mt();else setTimeout(mt,10)})};let Lo=null;function yp(M){if(Lo)Lo(M)}function Uh(){Ii.stop()}function Fh(){Ii.start()}let Ii=new yf;if(Ii.setAnimationLoop(yp),typeof self<"u")Ii.setContext(self);this.setAnimationLoop=function(M){Lo=M,Et.setAnimationLoop(M),M===null?Ii.stop():Ii.start()},Et.addEventListener("sessionstart",Uh),Et.addEventListener("sessionend",Fh),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I!==null)I.renderStart(M,L);let W=Et.enabled===!0&&Et.isPresenting===!0,z=_!==null&&(k===null||W)&&_.begin(R,k);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Et.enabled===!0&&Et.isPresenting===!0&&(_===null||_.isCompositing()===!1)){if(Et.cameraAutoUpdate===!0)Et.updateCamera(L);L=Et.getCamera()}if(M.isScene===!0)M.onBeforeRender(R,M,L,k);if(S=pt.get(M,p.length),S.init(L),S.state.textureUnits=qt.getTextureUnits(),p.push(S),Tt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)lt.setFromArrayCamera(L);else et.setFromProjectionMatrix(Tt,Sc,L.reversedDepth);if(wt=this.localClippingEnabled,ht=V.init(this.clippingPlanes,wt),v=ct.get(M,w.length),v.init(),w.push(v),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();if(Ct!==null)No(Ct,L,-1/0,R.sortObjects)}if(No(M,L,0,R.sortObjects),v.finish(),I!==null)I.updateLights(S.state.lightsArray);if(R.sortObjects===!0)v.sort(St,he);if(ee=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ee)dt.addToRenderList(v,M);if(this.info.autoReset===!0)this.info.reset();if(ht===!0)V.beginShadows();let G=S.state.shadowsArray;if(Z.render(G,M,L),ht===!0)V.endShadows();if((z&&_.hasRenderPass())===!1){let Ct=v.opaque,gt=v.transmissive;if(S.setupLights(),L.isArrayCamera){let bt=L.cameras;if(gt.length>0)for(let Bt=0,Vt=bt.length;Bt<Vt;Bt++){let ae=bt[Bt];Bh(Ct,gt,M,ae)}if(ee)dt.render(M);for(let Bt=0,Vt=bt.length;Bt<Vt;Bt++){let ae=bt[Bt];Oh(v,M,ae,ae.viewport)}}else{if(gt.length>0)Bh(Ct,gt,M,L);if(ee)dt.render(M);Oh(v,M,L)}}if(k!==null&&K===0)qt.updateMultisampleRenderTarget(k),qt.updateRenderTargetMipmap(k);if(z)_.end(R);if(M.isScene===!0)M.onAfterRender(R,M,L);if(ot.resetDefaultState(),j=-1,q=null,p.pop(),p.length>0){if(S=p[p.length-1],qt.setTextureUnits(S.state.textureUnits),ht===!0)V.setGlobalState(R.clippingPlanes,S.state.camera)}else S=null;if(w.pop(),w.length>0)v=w[w.length-1];else v=null;if(I!==null)I.renderEnd()};function No(M,L,W,z){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(L)}else if(M.isLight){if(S.pushLight(M),M.castShadow)S.pushShadow(M)}else if(M.isSprite){let Ct=L.isArrayCamera?lt:et;if(!M.frustumCulled||M.intersectsFrustum(Ct)){if(z)Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Tt);let gt=B.update(M),bt=M.material;if(bt.visible)v.push(M,gt,bt,W,Nt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Ct=L.isArrayCamera?lt:et;if(!M.frustumCulled||M.intersectsFrustum(Ct)){let gt=B.update(M),bt=M.material;if(z){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();Nt.copy(M.boundingSphere.center)}else{if(gt.boundingSphere===null)gt.computeBoundingSphere();Nt.copy(gt.boundingSphere.center)}Nt.applyMatrix4(M.matrixWorld).applyMatrix4(Tt)}if(Array.isArray(bt)){let Bt=gt.groups;for(let Vt=0,ae=Bt.length;Vt<ae;Vt++){let Pt=Bt[Vt],se=bt[Pt.materialIndex];if(se&&se.visible)v.push(M,gt,se,W,Nt.z,Pt,L)}}else if(bt.visible)v.push(M,gt,bt,W,Nt.z,null,L)}}}let mt=M.children;for(let Ct=0,gt=mt.length;Ct<gt;Ct++)No(mt[Ct],L,W,z)}function Oh(M,L,W,z){let{opaque:G,transmissive:mt,transparent:Ct}=M;if(S.setupLightsView(W),ht===!0)V.setGlobalState(R.clippingPlanes,W);if(z)ft.viewport(J.copy(z));if(G.length>0)qr(G,L,W);if(mt.length>0)qr(mt,L,W);if(Ct.length>0)qr(Ct,L,W);ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Bh(M,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Pt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new wn(1,1,{generateMipmaps:!0,type:Pt?$n:Fn,minFilter:Ns,samples:Math.max(4,Ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let mt=S.state.transmissionRenderTarget[z.id],Ct=z.viewport||J;mt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),bt=R.getActiveCubeFace(),Bt=R.getActiveMipmapLevel();if(R.setRenderTarget(mt),R.getClearColor(Q),rt=R.getClearAlpha(),rt<1)R.setClearColor(16777215,0.5);if(R.clear(),ee)dt.render(W);let Vt=R.toneMapping;R.toneMapping=qn;let ae=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(S.setupLightsView(z),ht===!0)V.setGlobalState(R.clippingPlanes,z);if(qr(M,W,z),qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,Ae=L.length;se<Ae;se++){let be=L[se],{object:ye,geometry:Ye,material:It,group:en}=be;if(It.side===Sn&&ye.layers.test(z.layers)){let me=It.side;It.side=cn,It.needsUpdate=!0,kh(ye,W,z,Ye,It,en),It.side=me,It.needsUpdate=!0,Pt=!0}}if(Pt===!0)qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt)}if(R.setRenderTarget(gt,bt,Bt),R.setClearColor(Q,rt),ae!==void 0)z.viewport=ae;R.toneMapping=Vt}function qr(M,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let G=0,mt=M.length;G<mt;G++){let Ct=M[G],{object:gt,geometry:bt,group:Bt}=Ct,Vt=Ct.material;if(Vt.allowOverride===!0&&z!==null)Vt=z;if(gt.layers.test(W.layers))kh(gt,L,W,bt,Vt,Bt)}}function kh(M,L,W,z,G,mt){if(I!==null&&G.isNodeMaterial)I.setObject(M,G);if(M.onBeforeRender(R,L,W,z,G,mt),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(R,L,W,z,M,mt),G.transparent===!0&&G.side===Sn&&G.forceSinglePass===!1)G.side=cn,G.needsUpdate=!0,R.renderBufferDirect(W,L,z,G,M,mt),G.side=Ps,G.needsUpdate=!0,R.renderBufferDirect(W,L,z,G,M,mt),G.side=Sn;else R.renderBufferDirect(W,L,z,G,M,mt);M.onAfterRender(R,L,W,z,G,mt)}function zh(M){let L=0;for(let W of M)if(W.texture!==null)L++;return L}function Ys(M,L,W){if(L.isScene!==!0)L=ie;let z=Ht.get(M),G=S.state.lights,mt=S.state.shadowsArray,Ct=G.state.version,gt=st.getParameters(M,G.state,mt,L,W,S.state.lightProbeGridArray),bt=st.getProgramCacheKey(gt),Bt=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Vt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(z.envMap=Ue.get(M.envMap||z.environment,Vt),z.envMapRotation=z.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Bt===void 0)M.addEventListener("dispose",_t),Bt=new Map,z.programs=Bt,z.programVariants=new Map;let ae=Bt.get(bt);if(ae!==void 0){if(z.currentProgram===ae&&z.lightsStateVersion===Ct)return Hh(M,gt),ae}else{if(gt.uniforms=st.getUniforms(M),I!==null&&M.isNodeMaterial)I.build(M,W,gt);M.onBeforeCompile(gt,R),ae=st.acquireProgram(gt,bt),Bt.set(bt,ae),z.uniforms=gt.uniforms}let Pt=z.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)Pt.clippingPlanes=V.uniform;if(Hh(M,gt),z.needsLights=Sp(M),z.lightsStateVersion=Ct,z.needsLights)Pt.ambientLightColor.value=G.state.ambient,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix;return z.numLightProbeGrids=zh(S.state.lightProbeGridArray),z.currentProgram=ae,z.uniformsList=null,ae}function vp(M,L,W,z,G){let mt=Ht.get(M),Ct=mt.currentProgram.id+","+z+","+G,gt=mt.programVariants.get(Ct);if(gt===void 0)gt=Ys(M,L,W),mt.programVariants.set(Ct,gt);else mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=z,mt.toneMapping=G;return gt}function Gh(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Fr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Hh(M,L){let W=Ht.get(M);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function bp(M,L,W,z,G){if(L.isScene!==!0)L=ie;qt.resetTextureUnits();let mt=L.fog,Ct=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,gt=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:oe.workingColorSpace,bt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Bt=Ue.get(z.envMap||Ct,bt),Vt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ae=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pt=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,Ae=!!W.morphAttributes.color,be=qn;if(z.toneMapped){if(k===null||k.isXRRenderTarget===!0)be=R.toneMapping}let ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=ye!==void 0?ye.length:0,It=Ht.get(z),en=S.state.lights;if(ht===!0){if(wt===!0||M!==q){let Me=M===q&&z.id===j;V.setState(z,M,Me)}}let me=!1,Pi=!1;if(z.version===It.__version){if(It.needsLights&&It.lightsStateVersion!==en.state.version)me=!0;else if(G.isBatchedMesh&&It.batching===!1)me=!0;else if(!G.isBatchedMesh&&It.batching===!0)me=!0;else if(G.isBatchedMesh&&It.batchingColor===!0&&G._colorsTexture===null)me=!0;else if(G.isBatchedMesh&&It.batchingColor===!1&&G._colorsTexture!==null)me=!0;else if(G.isInstancedMesh&&It.instancing===!1)me=!0;else if(!G.isInstancedMesh&&It.instancing===!0)me=!0;else if(G.isSkinnedMesh&&It.skinning===!1)me=!0;else if(!G.isSkinnedMesh&&It.skinning===!0)me=!0;else if(G.isInstancedMesh&&It.instancingColor===!0&&G.instanceColor===null)me=!0;else if(G.isInstancedMesh&&It.instancingColor===!1&&G.instanceColor!==null)me=!0;else if(G.isInstancedMesh&&It.instancingMorph===!0&&G.morphTexture===null)me=!0;else if(G.isInstancedMesh&&It.instancingMorph===!1&&G.morphTexture!==null)me=!0;else if(It.envMap!==Bt)me=!0;else if(z.fog===!0&&It.fog!==mt)me=!0;else if(It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==V.numPlanes||It.numIntersection!==V.numIntersection))me=!0;else if(It.vertexAlphas!==Vt)me=!0;else if(It.vertexTangents!==ae)me=!0;else if(It.morphTargets!==Pt)me=!0;else if(It.morphNormals!==se)me=!0;else if(It.morphColors!==Ae)me=!0;else if(It.morphTargetsCount!==Ye)me=!0;else if(It.numLightProbeGrids!==zh(S.state.lightProbeGridArray))me=!0;else if(It.outputColorSpace!==gt||It.toneMapping!==be)Pi=!0}else me=!0,It.__version=z.version;let $e=It.currentProgram;if(me===!0||Pi===!0){if($e=Pi===!0?vp(z,L,G,gt,be):Ys(z,L,G),I&&z.isNodeMaterial)I.onUpdateProgram(z,$e,It)}let Yr=!1,fi=!1,Li=!1,de=$e.getUniforms(),Ve=It.uniforms;if(ft.useProgram($e.program))Yr=!0,fi=!0,Li=!0;if(z.id!==j)j=z.id,fi=!0;if(Yr||q!==M){if(ft.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();de.setValue(N,"projectionMatrix",M.projectionMatrix),de.setValue(N,"viewMatrix",M.matrixWorldInverse);let Fe=de.map.cameraPosition;if(Fe!==void 0)Fe.setValue(N,Ft.setFromMatrixPosition(M.matrixWorld));if(Ie.logarithmicDepthBuffer)de.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)de.setValue(N,"isOrthographic",M.isOrthographicCamera===!0);if(q!==M)q=M,fi=!0,Li=!0}if(It.needsLights){if(en.state.sunShadowMap.length>0)de.setValue(N,"sunShadowMap",en.state.sunShadowMap,qt);if(en.state.directionalShadowMap.length>0)de.setValue(N,"directionalShadowMap",en.state.directionalShadowMap,qt);if(en.state.spotShadowMap.length>0)de.setValue(N,"spotShadowMap",en.state.spotShadowMap,qt);if(en.state.pointShadowMap.length>0)de.setValue(N,"pointShadowMap",en.state.pointShadowMap,qt)}if(G.isSkinnedMesh){de.setOptional(N,G,"bindMatrix"),de.setOptional(N,G,"bindMatrixInverse");let Me=G.skeleton;if(Me){if(Me.boneTexture===null)Me.computeBoneTexture();de.setValue(N,"boneTexture",Me.boneTexture,qt)}}if(G.isBatchedMesh){if(de.setOptional(N,G,"batchingTexture"),de.setValue(N,"batchingTexture",G._matricesTexture,qt),de.setOptional(N,G,"batchingIdTexture"),de.setValue(N,"batchingIdTexture",G._indirectTexture,qt),de.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null)de.setValue(N,"batchingColorTexture",G._colorsTexture,qt)}let In=W.morphAttributes;if(In.position!==void 0||In.normal!==void 0||In.color!==void 0)Ot.update(G,W,$e);if(fi||It.receiveShadow!==G.receiveShadow)It.receiveShadow=G.receiveShadow,de.setValue(N,"receiveShadow",G.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null)Ve.envMapIntensity.value=L.environmentIntensity;if(Ve.dfgLUT!==void 0)Ve.dfgLUT.value=Py();if(fi){if(de.setValue(N,"toneMappingExposure",R.toneMappingExposure),It.needsLights)Mp(Ve,Li);if(mt&&z.fog===!0)tt.refreshFogUniforms(Ve,mt);if(tt.refreshMaterialUniforms(Ve,z,Dt,Ut,S.state.transmissionRenderTarget[M.id]),It.needsLights&&It.numLightProbeGrids>0){let Me=E,Fe=0;for(let Gn of S.state.lightProbeGridArray){if(Gn.texture===null)continue;Me.textures[Fe]=Gn.texture,Me.min[Fe]=Gn.boundingBox.min,Me.max[Fe]=Gn.boundingBox.max,Me.resolution[Fe]=Gn.resolution,Me.intensity[Fe]=Gn.intensity,Fe++}for(let Gn in Me)Me[Gn].length=Fe;Ve.probesSH.value=Me.textures,Ve.probesMin.value=Me.min,Ve.probesMax.value=Me.max,Ve.probesResolution.value=Me.resolution,Ve.probesIntensity.value=Me.intensity}Fr.upload(N,Gh(It),Ve,qt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Fr.upload(N,Gh(It),Ve,qt),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)de.setValue(N,"center",G.center);if(de.setValue(N,"modelViewMatrix",G.modelViewMatrix),de.setValue(N,"normalMatrix",G.normalMatrix),de.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Me=z.uniformsGroups;for(let Fe=0,Gn=Me.length;Fe<Gn;Fe++){let Vh=Me[Fe];xt.update(Vh,$e),xt.bind(Vh,$e)}}return $e}function Mp(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Sp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(M,L,W){let z=Ht.get(M);if(z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Ht.get(M.texture).__webglTexture=L,Ht.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let W=Ht.get(M);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,W=0){k=M,X=L,K=W;let z=null,G=!1,mt=!1;if(M){let gt=Ht.get(M);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,gt.__webglFramebuffer),J.copy(M.viewport),At.copy(M.scissor),Mt=M.scissorTest,ft.viewport(J),ft.scissor(At),ft.setScissorTest(Mt),j=-1;return}else if(gt.__webglFramebuffer===void 0)qt.setupRenderTarget(M);else if(gt.__hasExternalTextures)qt.rebindTextures(M,Ht.get(M.texture).__webglTexture,Ht.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Vt=M.depthTexture;if(gt.__boundDepthTexture!==Vt){if(Vt!==null&&Ht.has(Vt)&&(M.width!==Vt.image.width||M.height!==Vt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(M)}}let bt=M.texture;if(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)mt=!0;let Bt=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(Bt[L]))z=Bt[L][W];else z=Bt[L];G=!0}else if(M.samples>0&&qt.useMultisampledRTT(M)===!1)z=Ht.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(Bt))z=Bt[W];else z=Bt;J.copy(M.viewport),At.copy(M.scissor),Mt=M.scissorTest}else J.copy(Qt).multiplyScalar(Dt).round(),At.copy(kt).multiplyScalar(Dt).round(),Mt=le;if(W!==0)z=O;if(ft.bindFramebuffer(N.FRAMEBUFFER,z))ft.drawBuffers(M,z);if(ft.viewport(J),ft.scissor(At),ft.setScissorTest(Mt),G){let gt=Ht.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,gt.__webglTexture,W)}else if(mt){let gt=L;for(let bt=0;bt<M.textures.length;bt++){let Bt=Ht.get(M.textures[bt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+bt,Bt.__webglTexture,W,gt)}}else if(M!==null&&W!==0){let gt=Ht.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,W)}j=-1};function Wh(M){let L=Ht.get(M);if(L.__readFormat!==M.format||L.__readType!==M.type)L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Ie.textureFormatReadable(M.format),L.__typeReadable=Ie.textureTypeReadable(M.type);return L}if(this.readRenderTargetPixels=function(M,L,W,z,G,mt,Ct,gt=0){if(!(M&&M.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0)bt=bt[Ct];if(Array.isArray(bt))bt=bt[0];if(bt){let Bt=ft.getBoundFramebuffer(N.READ_FRAMEBUFFER);ft.bindFramebuffer(N.READ_FRAMEBUFFER,bt);try{let Vt=M.textures[gt],{format:ae,type:Pt}=Vt;if(M.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+gt);let se=Wh(Vt);if(se.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=M.width-z&&(W>=0&&W<=M.height-G))N.readPixels(L,W,z,G,nt.convert(ae),nt.convert(Pt),mt)}finally{ft.bindFramebuffer(N.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(M,L,W,z,G,mt,Ct,gt=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0)bt=bt[Ct];if(Array.isArray(bt))bt=bt[0];if(bt)if(L>=0&&L<=M.width-z&&(W>=0&&W<=M.height-G)){let Bt=ft.getBoundFramebuffer(N.READ_FRAMEBUFFER);ft.bindFramebuffer(N.READ_FRAMEBUFFER,bt);let Vt=M.textures[gt],{format:ae,type:Pt}=Vt;if(M.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+gt);let se=Wh(Vt);if(se.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(L,W,z,G,nt.convert(ae),nt.convert(Pt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(N.READ_FRAMEBUFFER,Bt);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Od(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ae),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ae),N.deleteSync(be),mt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,W=0){let z=Math.pow(2,-W),G=Math.floor(M.image.width*z),mt=Math.floor(M.image.height*z),Ct=L!==null?L.x:0,gt=L!==null?L.y:0;qt.setTexture2D(M,0),ft.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ct,gt,G,mt),ft.unbindTexture()},this.copyTextureToTexture=function(M,L,W=null,z=null,G=0,mt=0){let Ct,gt,bt,Bt,Vt,ae,Pt,se,Ae,be=M.isCompressedTexture?M.mipmaps[mt]:M.image;if(W!==null)Ct=W.max.x-W.min.x,gt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,Vt=W.min.y,ae=W.isBox3?W.min.z:0;else{let de=Math.pow(2,-G);if(Ct=Math.floor(M.width*de),gt=Math.floor(M.height*de),M.isDataArrayTexture)bt=be.depth;else if(M.isData3DTexture)bt=Math.floor(be.depth*de);else bt=1;Bt=0,Vt=0,ae=0}if(z!==null)Pt=z.x,se=z.y,Ae=z.z;else Pt=0,se=0,Ae=0;let ye=nt.convert(L.format),Ye=nt.convert(L.type),It;if(L.isData3DTexture)qt.setTexture3D(L,0),It=N.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)qt.setTexture2DArray(L,0),It=N.TEXTURE_2D_ARRAY;else qt.setTexture2D(L,0),It=N.TEXTURE_2D;ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let en=ft.getParameter(N.UNPACK_ROW_LENGTH),me=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),Pi=ft.getParameter(N.UNPACK_SKIP_PIXELS),$e=ft.getParameter(N.UNPACK_SKIP_ROWS),Yr=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Bt),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Vt),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,ae);let fi=M.isDataArrayTexture||M.isData3DTexture,Li=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let de=Ht.get(M),Ve=Ht.get(L),In=Ht.get(de.__renderTarget),Me=Ht.get(Ve.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Fe=0;Fe<bt;Fe++){if(fi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.get(M).__webglTexture,G,ae+Fe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.get(L).__webglTexture,mt,Ae+Fe);N.blitFramebuffer(Bt,Vt,Bt+Ct,Vt+gt,Pt,se,Pt+Ct,se+gt,N.DEPTH_BUFFER_BIT,N.NEAREST)}ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||Ht.has(M)){let de=Ht.get(M),Ve=Ht.get(L);ft.bindFramebuffer(N.READ_FRAMEBUFFER,U),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let In=0;In<bt;In++){if(fi)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.__webglTexture,G,ae+In);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,G);if(Li)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ve.__webglTexture,mt,Ae+In);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ve.__webglTexture,mt);if(G!==0)N.blitFramebuffer(Bt,Vt,Bt+Ct,Vt+gt,Pt,se,Pt+Ct,se+gt,N.COLOR_BUFFER_BIT,N.NEAREST);else if(Li)N.copyTexSubImage3D(It,mt,Pt,se,Ae+In,Bt,Vt,Ct,gt);else N.copyTexSubImage2D(It,mt,Pt,se,Bt,Vt,Ct,gt)}ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Li)if(M.isDataTexture||M.isData3DTexture)N.texSubImage3D(It,mt,Pt,se,Ae,Ct,gt,bt,ye,Ye,be.data);else if(L.isCompressedArrayTexture)N.compressedTexSubImage3D(It,mt,Pt,se,Ae,be.width,be.height,bt,ye,be.data);else N.texSubImage3D(It,mt,Pt,se,Ae,Ct,gt,bt,ye,Ye,be);else if(M.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,mt,Pt,se,Ct,gt,ye,Ye,be.data);else if(M.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,mt,Pt,se,be.width,be.height,ye,be.data);else N.texSubImage2D(N.TEXTURE_2D,mt,Pt,se,Ct,gt,ye,Ye,be);if(ft.pixelStorei(N.UNPACK_ROW_LENGTH,en),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Pi),ft.pixelStorei(N.UNPACK_SKIP_ROWS,$e),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,Yr),mt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)N.generateMipmap(It);ft.unbindTexture()},this.initRenderTarget=function(M){if(Ht.get(M).__webglFramebuffer===void 0)qt.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)qt.setTextureCube(M,0);else if(M.isData3DTexture)qt.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)qt.setTexture2DArray(M,0);else qt.setTexture2D(M,0);ft.unbindTexture()},this.resetState=function(){X=0,K=0,k=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}var mo=new Gt,kf=new ue,Ly=new On,zf=new Un;class An{pos=[];col=[];mat=[];part=[];add(t,e,n=0,i=0,s=0,r={}){let o=(t.index?t.toNonIndexed():t).getAttribute("position");zf.set(...r.rot??[0,0,0]),kf.compose(new D(n,i,s),Ly.setFromEuler(zf),new D(...r.s??[1,1,1]));let l=new D;mo.set(e);let c=1;for(let u=0;u<o.count;u++){if(l.fromBufferAttribute(o,u).applyMatrix4(kf),r.jitter&&u%3===0)c=1+Math.sin(u*12.9+n*7+s*3)*0.5*r.jitter;this.pos.push(l.x,l.y,l.z),this.col.push(mo.r*c,mo.g*c,mo.b*c),this.mat.push(r.team??0,r.glow??0);let h=r.pivot??[0,0,0];this.part.push(h[0],h[1],h[2],r.part??0)}return this}box(t,e,n,i,s,r,a,o){return this.add(new Ei(t,e,n),i,s,r,a,o)}cyl(t,e,n,i,s,r,a,o,l){return this.add(new Ai(t,e,n,i),s,r,a,o,l)}cone(t,e,n,i,s,r,a,o){return this.add(new Sr(t,e,n),i,s,r,a,o)}ball(t,e,n,i,s,r){return this.add(new Cr(t,7,5),e,n,i,s,r)}rock(t,e,n,i,s,r){return this.add(new wr(t,0),e,n,i,s,r)}gable(t,e,n,i,s,r,a,o){let l=new Er([new at(-e/2,0),new at(e/2,0),new at(0,n)]),c=new Ar(l,{depth:t,bevelEnabled:!1});return c.translate(0,0,-t/2),c.rotateY(Math.PI/2),this.add(c,i,s,r,a,o)}roof(t,e,n,i,s,r,a,o=0,l=0.62){let c=[0,o?Math.PI/2:0,0];this.gable(t,e,n,i,s,r,a,{rot:c,team:1,jitter:0.14});let u=n*l;return this.gable(t+0.08,e*l+0.1,u+0.09,"#f7fbff",s,r+n-u,a,{rot:c}),this}walls(t,e,n,i,s,r,a,o="#5a3a22"){this.box(t,e,n,i,s,r+e/2,a);for(let l of[-1,1])for(let c of[-1,1])this.box(0.09,e,0.09,o,s+l*t/2,r+e/2,a+c*n/2);return this.box(t+0.06,0.08,n+0.06,o,s,r+e,a),this.box(t+0.05,0.07,n+0.05,o,s,r+e*0.45,a),this}window(t,e,n,i,s=0.2){return this.box(i==="x"?0.05:s,s*1.2,i==="x"?s:0.05,"#ffc85a",t,e,n,{glow:0.9}),this.box(i==="x"?0.09:s+0.08,0.05,i==="x"?s+0.08:0.09,"#f7fbff",t,e-s*0.68,n)}flag(t,e,n,i,s=1){return this.cyl(0.025,0.03,i,5,"#7a5836",t,e+i/2,n),this.box(0.42*s,0.26*s,0.03,"#ffffff",t+0.22*s,e+i-0.15*s,n,{team:1}),this.ball(0.045,"#f4c542",t,e+i,n)}build(){let t=new Re;return t.setAttribute("position",new ce(this.pos,3)),t.setAttribute("color",new ce(this.col,3)),t.setAttribute("aMat",new ce(this.mat,2)),t.setAttribute("aPart",new ce(this.part,4)),t.computeVertexNormals(),t}}var lh="#f0c09a",fe="#8a5a34",on="#4c3220",_e="#f7fbff",un="#b9c4d0",ln="#f4c542",go="#9aa3b2",zs="#7f8999";function Or(t,e){let n=e.y??0;if(e.legs!==!1)t.box(0.13,0.24,0.12,on,0,n+0.12,0.085,{part:1,pivot:[0,n+0.26,0.085]}),t.box(0.13,0.24,0.12,on,0,n+0.12,-0.085,{part:2,pivot:[0,n+0.26,-0.085]});t.cyl(0.15,0.23,0.42,8,e.coat,0,n+0.42,0,{team:e.coatTeam??0}),t.cyl(0.235,0.24,0.06,8,_e,0,n+0.23,0),t.cyl(0.2,0.205,0.05,8,on,0,n+0.4,0),t.cyl(0.15,0.16,0.08,8,"#ffffff",0,n+0.62,0,{team:1}),t.ball(0.17,lh,0.01,n+0.77,0),t.ball(0.035,"#e59a78",0.18,n+0.76,0);for(let i of[-0.06,0.06])t.box(0.02,0.045,0.03,"#2a1d16",0.163,n+0.81,i);if(e.beard)t.ball(0.12,"#f3efe8",0.09,n+0.69,0,{s:[0.8,1,1]});if(e.hat==="zipfel")t.cyl(0.185,0.19,0.08,8,_e,-0.005,n+0.88,0),t.cone(0.165,0.34,8,"#ffffff",-0.03,n+1.06,0,{team:1,rot:[0,0,0.18]}),t.ball(0.06,_e,-0.075,n+1.25,0);else if(e.hat==="helm")t.cyl(0.24,0.25,0.035,9,un,0,n+0.87,0),t.ball(0.175,un,0,n+0.88,0,{s:[1,0.85,1]}),t.cone(0.045,0.16,5,"#ffffff",0,n+1.09,0,{team:1});else if(e.hat==="hood")t.cone(0.215,0.36,8,"#ffffff",-0.035,n+0.94,0,{team:0.9,rot:[0,0,0.22]});else t.ball(0.185,un,0,n+0.86,0,{s:[1,1,1]}),t.box(0.05,0.05,0.2,"#26303c",0.17,n+0.82,0),t.box(0.26,0.17,0.05,"#ffffff",-0.04,n+1.08,0,{team:1})}function ss(t,e,n,i,s,r=0){let a=e*0.2,o=[0,n+0.58,a];return t.box(0.1,0.3,0.1,i,0,n+0.45,a,{part:s,pivot:o,team:r}),t.ball(0.06,lh,0,n+0.29,a,{part:s,pivot:o}),o}function Gf(t,e,n,i){if(t.box(0.82,0.34,0.32,e,0,0.62,0),t.box(0.6,0.3,0.37,"#ffffff",-0.03,0.58,0,{team:1}),t.box(0.62,0.05,0.39,ln,-0.03,0.43,0),t.box(0.2,0.42,0.2,e,0.44,0.87,0,{rot:[0,0,-0.5]}),t.box(0.34,0.18,0.19,e,0.63,1.05,0,{rot:[0,0,-0.25]}),t.box(0.1,0.14,0.17,n,0.78,1,0),t.box(0.08,0.4,0.09,n,0.35,0.95,0,{rot:[0,0,-0.5]}),t.box(0.08,0.34,0.1,n,-0.46,0.58,0,{rot:[0,0,-0.35]}),i)for(let s of[-1,1])t.box(0.035,0.36,0.035,"#caa777",0.5,1.3,s*0.12,{rot:[s*0.45,0,0.3]}),t.box(0.16,0.03,0.03,"#caa777",0.55,1.36,s*0.16),t.box(0.13,0.03,0.03,"#caa777",0.5,1.45,s*0.2);if(i)t.ball(0.055,"#e23b3b",0.84,1.02,0,{glow:0.6});for(let[s,r,a]of[[0.3,0.11,5],[0.3,-0.11,6],[-0.3,0.11,6],[-0.3,-0.11,5]])t.box(0.11,0.46,0.11,e,s,0.24,r,{part:a,pivot:[s,0.48,r]}),t.box(0.13,0.08,0.13,n,s,0.04,r,{part:a,pivot:[s,0.48,r]})}function ch(t){let e=new An;switch(t){case"villager":{Or(e,{coat:"#9c6b40",hat:"zipfel",beard:!0});let n=ss(e,-1,0,"#9c6b40",3);ss(e,1,0,"#9c6b40",4);let i=(r,a)=>{e.box(0.045,0.045,0.045,fe,0.02,0.29,-0.2,{part:r,pivot:n}),e.box(0.5,0.045,0.045,fe,0.2,0.29,-0.2,{part:r,pivot:n}),a()};i(11,()=>e.box(0.13,0.2,0.04,un,0.4,0.22,-0.2,{part:11,pivot:n})),i(12,()=>e.box(0.06,0.42,0.05,un,0.42,0.29,-0.2,{part:12,pivot:n})),i(13,()=>e.box(0.14,0.22,0.13,zs,0.4,0.29,-0.2,{part:13,pivot:n})),e.cyl(0.13,0.1,0.14,7,"#c89352",0.24,0.36,0,{part:14});let s=(r)=>({part:r});e.cyl(0.15,0.12,0.2,7,"#c89352",-0.27,0.5,0,s(8));for(let[r,a]of[[-0.23,0.05],[-0.31,0.04],[-0.27,-0.06]])e.ball(0.075,"#d2213c",r,0.63,a,s(8));for(let r=0;r<3;r++)e.cyl(0.065,0.065,0.55,6,r===1?"#a06a3c":fe,-0.27,0.48+(r===2?0.12:0),r===2?0:r*0.14-0.07,{part:9,rot:[Math.PI/2,0,0]});e.ball(0.17,"#b98d54",-0.27,0.5,0,s(10));for(let[r,a]of[[-0.24,0.05],[-0.3,-0.05]])e.rock(0.08,ln,r,0.66,a,{part:10,glow:0.25});break}case"spear":{Or(e,{coat:"#ffffff",coatTeam:0.85,hat:"helm"}),ss(e,-1,0,un,15),ss(e,1,0,un,0),e.cyl(0.024,0.024,1.5,5,fe,0.2,0.6,-0.24,{part:15,rot:[0,0,-1.2]}),e.cone(0.065,0.2,5,un,0.97,0.9,-0.24,{part:15,rot:[0,0,-1.2]}),e.cyl(0.24,0.24,0.05,9,"#ffffff",0.14,0.45,0.25,{rot:[Math.PI/2,0,0.3],team:1}),e.ball(0.075,ln,0.15,0.45,0.28);break}case"archer":{Or(e,{coat:"#4d6b45",hat:"hood"}),ss(e,-1,0,"#4d6b45",4),ss(e,1,0,"#4d6b45",0);for(let n=-3;n<=3;n++)e.box(0.035,0.16,0.035,fe,0.36-n*n*0.022,0.5+n*0.13,0.2,{rot:[0,0,n*0.17]});e.box(0.01,0.8,0.01,"#f4ecd8",0.18,0.5,0.2),e.cyl(0.07,0.06,0.34,6,fe,-0.2,0.56,-0.05,{rot:[0.3,0,0.2]});for(let n of[-0.03,0.03])e.box(0.05,0.1,0.03,_e,-0.24,0.78,n-0.1);break}case"scout":Gf(e,"#8b6240","#5f3f28",!0),Or(e,{coat:"#ffffff",coatTeam:0.7,hat:"zipfel",y:0.52,legs:!1});break;case"knight":{Gf(e,"#efe9df","#8f8577",!1),Or(e,{coat:un,hat:"crown",y:0.52,legs:!1}),ss(e,-1,0.52,un,15),e.cyl(0.02,0.04,1.6,6,"#ffffff",0.5,0.92,-0.26,{part:15,rot:[0,0,-1.45],team:0.7}),e.cone(0.05,0.18,5,un,1.38,1.02,-0.26,{part:15,rot:[0,0,-1.45]}),e.box(0.32,0.36,0.06,"#ffffff",0.05,0.97,0.27,{team:1}),e.box(0.08,0.3,0.07,ln,0.05,0.97,0.275);break}case"catapult":{for(let i of[-0.32,0.32]){e.box(1.3,0.12,0.12,fe,0,0.32,i),e.box(0.12,0.62,0.1,fe,0.12,0.65,i),e.box(0.6,0.09,0.08,on,-0.1,0.6,i,{rot:[0,0,0.75]});for(let s of[-0.45,0.45])e.cyl(0.25,0.25,0.1,10,on,s,0.25,i*1.35,{rot:[Math.PI/2,0,0]}),e.cyl(0.08,0.08,0.13,6,un,s,0.25,i*1.35,{rot:[Math.PI/2,0,0]})}e.box(0.12,0.12,0.74,on,0.12,0.95,0),e.box(0.12,0.12,0.7,fe,-0.55,0.32,0).box(0.12,0.12,0.7,fe,0.55,0.32,0),e.box(0.34,0.24,0.05,"#ffffff",0.3,0.72,0.38,{team:1});let n=[0.12,0.72,0];e.box(1.15,0.09,0.09,"#a8753f",-0.3,0.72,0,{part:7,pivot:n}),e.cyl(0.2,0.13,0.13,8,fe,-0.82,0.8,0,{part:7,pivot:n}),e.ball(0.2,_e,-0.82,0.96,0,{part:7,pivot:n});break}}return e}function Ny(t,e,n,i=1){t.ball(0.2*i,_e,e,0.16*i,n).ball(0.15*i,_e,e,0.42*i,n).ball(0.11*i,_e,e,0.63*i,n),t.cone(0.03*i,0.14*i,5,"#f07a24",e+0.15*i,0.63*i,n,{rot:[0,0,-1.57]}),t.cyl(0.13*i,0.13*i,0.05*i,7,"#ffffff",e,0.53*i,n,{team:1}),t.cyl(0.09*i,0.1*i,0.14*i,7,"#26221f",e,0.77*i,n).cyl(0.15*i,0.15*i,0.025*i,8,"#26221f",e,0.71*i,n)}function ah(t,e,n,i,s){t.box(s,s,s,"#a8753f",e,n+s/2,i).box(s*1.04,s*0.16,s*1.04,fe,e,n+s*0.9,i).box(s*1.04,s*0.16,s*1.04,fe,e,n+s*0.1,i)}function Dy(t,e,n,i){for(let[s,r]of[[0.09,-0.17],[0.09,0],[0.09,0.17],[0.24,-0.085],[0.24,0.085],[0.38,0]])t.cyl(0.085,0.085,i,6,fe,e,s,n+r,{rot:[0,0,Math.PI/2]}),t.cyl(0.06,0.06,i+0.02,6,"#d9ad74",e,s,n+r,{rot:[0,0,Math.PI/2]})}function oh(t,e,n,i,s,r,a="x"){let o=["#ff5a4d","#ffd05a","#5ad07a","#5aa8ff"];for(let l=0;l<=r;l++){let c=l/r,u=e+(n-e)*c,h=Math.sin(c*Math.PI)*0.1;t.ball(0.045,o[l%4],a==="x"?u:s,i-h,a==="x"?s:u,{glow:1})}}function ui(t,e,n,i=zs){t.box(e,0.9,n,i,0,-0.35,0,{jitter:0.15})}function hh(t,e=1){let n=new An,i=e===1?"#d8b88c":e===2?"#efe3cf":"#f3ead9",s=e===1?"#a37a52":e===2?go:"#b9bfca";switch(t){case"tc":{ui(n,3.7,3.7,"#8a93a3"),n.box(3,0.7,2.2,s,0,0.45,0,{jitter:0.08}),n.walls(2.9,0.75,2.1,i,0,0.8,0),n.roof(3.3,2.7,1.35,"#ffffff",0,1.55,0),n.box(0.95,2.3,0.95,s,1.05,1.2,1.05,{jitter:0.08}),n.walls(0.92,0.55,0.92,i,1.05,2.3,1.05),n.cone(0.86,1.25,4,"#ffffff",1.05,3.46,1.05,{team:1,rot:[0,Math.PI/4,0]}),n.cone(0.58,0.88,4,_e,1.05,3.72,1.05,{rot:[0,Math.PI/4,0]}),n.cyl(0.28,0.28,0.04,12,"#fff3cf",1.53,2.58,1.05,{rot:[0,0,Math.PI/2],glow:0.7}),n.cyl(0.28,0.28,0.04,12,"#fff3cf",1.05,2.58,1.53,{rot:[Math.PI/2,0,0],glow:0.7}),n.flag(1.05,4,1.05,0.7,1.4),n.box(0.06,0.8,0.6,on,1.52,0.5,-0.15).box(0.7,0.8,0.06,on,-0.1,0.5,1.12);for(let r of[-1.05,0.45])n.window(r,1.25,1.07,"z",0.24);for(let r of[-0.75,-0.15])n.window(1.47,1.25,r,"x",0.24);if(n.box(0.36,1,0.36,zs,-1,2.5,-0.35).box(0.42,0.1,0.42,_e,-1,3.02,-0.35),oh(n,-1.5,0.5,1.5,1.36,9),e>=2){n.box(1.1,1.1,1,s,-1.15,0.6,1.2,{jitter:0.08}).roof(1.2,1.25,0.8,"#ffffff",-1.15,1.15,1.2,1),n.window(-1.15,0.75,1.72,"z",0.26);for(let r of[-1,1])n.flag(1.65,0.1,r*1.6,1.3)}if(e>=3){n.box(0.7,2.6,0.7,s,-1.25,1.3,-1.2,{jitter:0.08}).cone(0.66,1.1,4,"#ffffff",-1.25,3.15,-1.2,{team:1,rot:[0,Math.PI/4,0]}).cone(0.42,0.74,4,_e,-1.25,3.37,-1.2,{rot:[0,Math.PI/4,0]}),n.ball(0.14,ln,-1.25,3.8,-1.2,{glow:0.3});for(let r of[-1.5,1.5])n.ball(0.13,ln,r,2.95,0,{glow:0.3});oh(n,-1.6,0.4,1.4,1.5,9,"z")}break}case"house":if(ui(n,1.6,1.5),n.box(1.35,0.25,1.15,s,0,0.2,0),n.walls(1.3,0.62,1.1,i,0,0.3,0),n.roof(1.55,1.5,0.95,"#ffffff",0,0.92,0),n.box(0.24,0.7,0.24,zs,-0.35,1.6,0.18).box(0.3,0.08,0.3,_e,-0.35,1.97,0.18),n.box(0.3,0.5,0.05,on,0.3,0.45,0.57).window(-0.25,0.62,0.57,"z").window(0.67,0.62,0,"x",0.24),n.add(new Ir(0.09,0.035,5,9),"#2f7a48",0.3,0.6,0.61).ball(0.03,"#e23b3b",0.3,0.52,0.64),e>=2)n.walls(0.55,0.4,0.5,i,0.2,0.95,0.42).roof(0.62,0.7,0.4,"#ffffff",0.2,1.35,0.42,1).window(0.2,1.17,0.69,"z",0.17);if(e>=3)oh(n,-0.7,0.7,0.98,0.78,6),n.ball(0.07,ln,0.77,1.9,0,{glow:0.3});break;case"depot":ui(n,1.8,1.8,"#8b6a48");for(let r of[-0.7,0.7])for(let a of[-0.6,0.6])n.box(0.12,1,0.12,fe,r,0.6,a);n.roof(1.8,1.7,0.7,"#ffffff",0,1.1,0),Dy(n,-0.35,-0.3,0.8),n.box(0,0,0,fe,0,0,0),ah(n,0.4,0.1,-0.4,0.38),ah(n,0.45,0.1,0.1,0.32),ah(n,0.42,0.48,-0.4,0.26),n.cyl(0.2,0.17,0.32,8,"#b98d54",-0.35,0.26,0.5);for(let[r,a]of[[-0.4,0.45],[-0.28,0.52],[-0.36,0.6]])n.ball(0.09,"#d2213c",r,0.44,a);n.rock(0.16,ln,0.35,0.22,0.58,{glow:0.2}).rock(0.11,ln,0.6,0.2,0.55,{glow:0.2}),n.flag(0.86,0.9,0.78,0.9,0.8);break;case"farm":n.box(1.94,0.5,1.94,"#6d4a30",0,-0.2,0);for(let r=0;r<4;r++){let a=-0.68+r*0.45;n.box(1.75,0.09,0.2,"#8a6040",0,0.08,a);for(let o=0;o<5;o++)n.rock(0.13,r%2?"#4f9a4a":"#79b843",-0.7+o*0.35,0.19,a,{s:[1,0.8,1],rot:[o,r,0]})}for(let[r,a]of[[-0.95,-0.95],[0.95,-0.95],[-0.95,0.95],[0.95,0.95],[0,-0.95],[0,0.95],[-0.95,0],[0.95,0]])n.box(0.08,0.36,0.08,fe,r,0.18,a).box(0.1,0.04,0.1,_e,r,0.37,a);for(let r of[-1,1])n.box(1.9,0.05,0.04,fe,0,0.25,r*0.95).box(0.04,0.05,1.9,fe,r*0.95,0.25,0);Ny(n,-0.72,-0.72,0.95);break;case"barracks":ui(n,2.8,2.8),n.box(1.3,0.95,2.5,s,-0.6,0.55,0,{jitter:0.1}),n.roof(2.75,1.7,0.95,"#ffffff",-0.6,1.02,0,1),n.box(1.2,0.8,0.9,s,0.55,0.48,-0.8,{jitter:0.1}).roof(1.35,1.2,0.7,"#ffffff",0.6,0.88,-0.8);for(let r of[0.2,0.85])n.window(0.08,0.65,r,"x");n.box(0.06,0.55,0.45,on,1.17,0.38,-0.8);for(let r=0;r<3;r++)n.cyl(0.02,0.02,1,5,fe,0.55+r*0.17,0.6,1.15,{rot:[0.14,0,0]}),n.cone(0.05,0.16,5,un,0.55+r*0.17,1.15,1.23,{rot:[0.14,0,0]});if(n.box(0.62,0.05,0.05,fe,0.72,0.7,1.2),n.cyl(0.24,0.24,0.05,9,"#ffffff",0.09,0.95,0.52,{rot:[0,0,Math.PI/2],team:1}),n.flag(1.2,0.1,0.25,1.9,1.3),e>=3)n.flag(-1.2,1.9,0,0.7,1.2);break;case"range":ui(n,2.8,2.8,"#8b7a62"),n.walls(2.4,0.75,0.9,i,0,0.1,-0.85).roof(2.65,1.3,0.75,"#ffffff",0,0.85,-0.85),n.window(-0.6,0.55,-0.38,"z").window(0.6,0.55,-0.38,"z").box(0.4,0.58,0.05,on,0,0.4,-0.38);for(let[r,a]of[[-0.8,0.75],[0,0.95],[0.8,0.75]]){n.box(0.07,0.8,0.07,fe,r,0.45,a-0.1);for(let[o,l,c]of[[0.34,_e,0],[0.25,"#d2213c",0.02],[0.15,_e,0.04],[0.07,"#d2213c",0.06]])n.cyl(o,o,0.06,12,l,r,0.75,a+c,{rot:[Math.PI/2-0.15,0,0]})}n.box(0.02,0.02,0.4,fe,0.05,0.8,1.15).flag(1.2,0.1,0.1,1.7,1.2);break;case"stable":ui(n,2.8,2.8,"#8b7a62"),n.walls(1.5,0.95,2.5,"#b0703f",-0.55,0.1,0).roof(2.8,1.95,1.15,"#ffffff",-0.55,1.05,0,1);for(let r of[-0.75,0.05,0.85])n.box(0.06,0.7,0.5,on,0.21,0.45,r).box(0.08,0.32,0.5,fe,0.22,0.26,r);for(let r of[-1.2,0,1.2])n.box(0.09,0.5,0.09,fe,1.25,0.33,r);n.box(0.05,0.07,2.4,fe,1.25,0.5,0).box(0.05,0.07,2.4,fe,1.25,0.3,0).box(1,0.07,0.05,fe,0.75,0.45,1.25),n.cyl(0.26,0.26,0.4,9,"#e3bf62",0.75,0.36,-0.85,{rot:[0,0,1.57]}).cyl(0.26,0.26,0.4,9,"#d9b257",0.75,0.3,0.6),n.flag(1.25,0.4,-1.2,1.4,1.1);break;case"workshop":ui(n,2.8,2.8,"#80705c"),n.box(1.9,1,1.7,s,-0.3,0.55,-0.4,{jitter:0.1}).roof(2.2,2.2,1,"#ffffff",-0.3,1.05,-0.4),n.box(0.9,0.8,0.06,on,-0.3,0.5,0.47).window(0.67,0.6,-0.4,"x",0.3),n.cyl(0.55,0.55,0.12,12,fe,0.95,0.62,0.95,{rot:[1.35,0,0]}).cyl(0.4,0.4,0.14,12,"#80705c",0.95,0.62,0.95,{rot:[1.35,0,0]}).box(1,0.09,0.1,fe,0.95,0.62,0.96).box(0.09,1,0.1,fe,0.95,0.62,0.96);for(let[r,a,o]of[[-1,0.28,0.95],[-0.65,0.28,1.05],[-0.82,0.28,0.65],[-0.82,0.55,0.88]])n.ball(0.21,_e,r,a,o);n.box(0.3,1.1,0.3,"#a3543f",-0.9,1.9,-0.7).box(0.36,0.08,0.36,_e,-0.9,2.47,-0.7),n.flag(1.2,0.1,-1.2,1.9,1.2);break;case"smithy":ui(n,1.8,1.8),n.box(1,0.75,1.5,s,-0.35,0.45,0,{jitter:0.12}).roof(1.75,1.35,0.75,"#ffffff",-0.35,0.83,0,1),n.box(0.42,1.8,0.42,"#a3543f",-0.45,1,-0.5,{jitter:0.15}).box(0.5,0.09,0.5,_e,-0.45,1.93,-0.5),n.box(0.06,0.38,0.5,"#ff8a2a",0.17,0.35,-0.3,{glow:1.3}).box(0.1,0.1,0.62,zs,0.18,0.6,-0.3),n.box(0.2,0.26,0.2,fe,0.58,0.22,0.25).box(0.42,0.13,0.17,"#4d5661",0.6,0.41,0.25),n.window(0.17,0.55,0.42,"x").flag(0.75,0.1,-0.75,1.2,0.8);break;case"tower":n.cyl(0.48,0.56,2.3,9,go,0,1,0,{jitter:0.14}),n.cyl(0.62,0.48,0.3,9,zs,0,2.2,0).cyl(0.62,0.62,0.1,9,go,0,2.4,0);for(let r=0;r<6;r++){let a=r/6*6.283;n.box(0.2,0.22,0.16,go,Math.cos(a)*0.54,2.55,Math.sin(a)*0.54,{rot:[0,-a+1.57,0]}).box(0.22,0.06,0.18,_e,Math.cos(a)*0.54,2.69,Math.sin(a)*0.54,{rot:[0,-a+1.57,0]})}n.window(0.47,1.5,0.05,"x",0.16).window(0.05,1.2,0.5,"z",0.16),n.box(0.34,0.8,0.04,"#ffffff",0.12,1.75,0.56,{team:1}).flag(0,2.4,0,1,1.3);break;case"wonder":{ui(n,3.6,3.6,"#a9b0bd"),n.cyl(1.55,1.7,0.25,12,"#c9cfda",0,0.2,0).cyl(0.3,0.36,1.1,8,fe,0,0.8,0);let r=["#e23b3b","#f4c542","#4aa3ff","#ffffff","#ff8fc0"];for(let a=0;a<5;a++){let o=1.7+a*0.98,l=1.75-a*0.31;n.cone(l,1.6,11,a%2?"#23653f":"#1d5636",0,o,0,{jitter:0.18}).cone(l*0.62,1.02,11,_e,0,o+0.34,0);let c=11-a*1.5|0;for(let u=0;u<c;u++){let h=u/c*6.283+a*0.5;n.ball(0.12,r[(u+a)%5],Math.cos(h)*l*0.96,o-0.76,Math.sin(h)*l*0.96,{glow:0.85})}}for(let a=0;a<5;a++){let o=a/5*6.283+1.57;n.cone(0.16,0.6,4,ln,0,6.85+Math.sin(o)*0.26,Math.cos(o)*-0.26,{rot:[o-1.57,0,0],glow:1.2})}n.ball(0.2,ln,0,6.85,0,{glow:1.3});for(let[a,o,l,c]of[[1.25,1.1,0.46,"#d2213c"],[0.7,1.45,0.34,"#2f6fe0"],[1.5,0.45,0.32,"#f4c542"],[-1.3,1.15,0.42,"#2f8a55"],[1.2,-1.2,0.4,"#8b45c9"]])xo(n,a,0.32,o,l,c);break}}return n}function xo(t,e,n,i,s,r){t.box(s,s*0.8,s,r,e,n+s*0.4,i).box(s*1.08,s*0.18,s*1.08,r,e,n+s*0.78,i),t.box(s*0.2,s*0.9,s*1.1,"#fff3cf",e,n+s*0.45,i).box(s*1.1,s*0.9,s*0.2,"#fff3cf",e,n+s*0.45,i);for(let a of[-1,1])t.ball(s*0.17,"#fff3cf",e+a*s*0.16,n+s*1,i,{s:[1.2,0.8,0.6]})}var uh=()=>{let t=new An;return xo(t,0,0,0,0.75,"#e0283f"),t};function dh(t){let e=new An,n=["#2c6b47","#357a4c","#24593f"][t],i=t===1?2:3;e.cyl(0.07,0.1,0.4,5,on,0,0.15,0);for(let s=0;s<i;s++){let r=0.68+s*0.42,a=0.56-s*(t===1?0.16:0.13);e.cone(a,0.76,7,n,0,r,0,{rot:[0,s*0.7+t,0],jitter:0.22}),e.cone(a*0.7,0.54,7,_e,0,r+0.135,0,{rot:[0,s*0.7+t+0.2,0.03]})}return e}function fh(){let t=new An;for(let[e,n,i,s]of[[0,0.24,0,0.36],[0.24,0.18,0.12,0.25],[-0.2,0.18,-0.16,0.26]])t.rock(s,"#3f8a4a",e,n,i,{jitter:0.25});t.rock(0.22,_e,-0.03,0.46,-0.03,{s:[1.3,0.5,1.2]});for(let e=0;e<12;e++){let n=e*2.4,i=0.14+e%4*0.1;t.ball(0.065,"#e0183a",Math.cos(n)*(0.42-i*0.25),i,Math.sin(n)*(0.42-i*0.25),{glow:0.15})}return t}function ph(){let t=new An;t.rock(0.44,"#77808f",0,0.18,0,{s:[1,0.85,1],jitter:0.2}).rock(0.28,"#8b94a3",0.26,0.14,0.2,{jitter:0.2});for(let[e,n,i,s]of[[0.1,0.48,0.1,0.17],[0.32,0.3,-0.12,0.13],[-0.24,0.36,0.2,0.14],[0.12,0.24,0.4,0.12],[-0.2,0.42,-0.2,0.12]])t.rock(s,"#ffcf3d",e,n,i,{glow:0.28});return t.rock(0.2,_e,-0.1,0.52,-0.02,{s:[1.1,0.35,1]}),t}function Hf(){let t=new An;for(let e of[-0.5,0.5])for(let n of[-0.5,0.5])t.box(0.03,1,0.03,"#b98d54",e,0.5,n);for(let e of[0.35,0.75])for(let n of[-0.5,0.5])t.box(1,0.02,0.03,"#a8753f",0,e,n).box(0.03,0.02,1,"#a8753f",n,e,0);for(let e of[-0.5,0.5])t.box(1.05,0.018,0.02,"#a8753f",0,0.5,e,{rot:[0,0,0.4]});return t}function Wf(){return new An().box(0.62,0.03,0.03,"#7a4f2c",0,0,0).cone(0.045,0.12,4,un,0.35,0,0,{rot:[0,0,-1.57]}).box(0.14,0.09,0.02,_e,-0.27,0,0)}function Vf(){return new An().ball(0.26,_e,0,0,0)}function Xf(){let t=new An;t.box(1.5,0.45,0.85,"#c22338",-1.1,0.5,0).box(0.25,0.75,0.85,"#c22338",-1.8,0.8,0).box(0.2,0.3,0.85,"#c22338",-0.35,0.8,0,{rot:[0,0,-0.4]}),t.box(1.6,0.06,0.92,ln,-1.1,0.74,0);for(let e of[-0.36,0.36])t.box(2,0.06,0.07,ln,-1,0.1,e).box(0.06,0.24,0.05,ln,-0.6,0.2,e).box(0.06,0.24,0.05,ln,-1.6,0.2,e);xo(t,-1.55,0.72,0.18,0.4,"#2f8a55"),xo(t,-1.5,0.72,-0.2,0.36,"#2f6fe0"),t.ball(0.34,"#8f6238",-1.7,1.15,0),t.cyl(0.18,0.28,0.5,8,"#d3263b",-0.85,1,0).ball(0.18,lh,-0.83,1.36,0).ball(0.17,_e,-0.75,1.25,0).cone(0.18,0.38,8,"#d3263b",-0.88,1.62,0,{rot:[0,0,0.3]}).cyl(0.2,0.2,0.07,8,_e,-0.84,1.45,0).ball(0.07,_e,-0.98,1.8,0);for(let[e,n]of[[0.8,0.28],[0.8,-0.28],[2,0.28],[2,-0.28]]){t.box(0.72,0.28,0.24,"#8b6240",e,0.75,n).box(0.16,0.36,0.15,"#8b6240",e+0.38,0.98,n,{rot:[0,0,-0.5]}).box(0.28,0.15,0.15,"#8b6240",e+0.54,1.12,n),t.box(0.1,0.3,0.26,"#d3263b",e+0.12,0.75,n);for(let i of[-1,1])t.box(0.03,0.32,0.03,"#caa777",e+0.45,1.34,n+i*0.09,{rot:[i*0.4,0,0.3]});t.box(0.09,0.36,0.09,"#8b6240",e+0.32,0.5,n,{rot:[0,0,0.9]}).box(0.09,0.36,0.09,"#8b6240",e-0.32,0.5,n,{rot:[0,0,-0.8]})}t.ball(0.07,"#ff3b3b",2.72,1.13,0.28,{glow:1.4});for(let e of[-0.12,0.12])t.box(2.6,0.02,0.02,on,0.9,0.85,e);return t}var _o={tc:4.8,house:2.1,depot:2,farm:0.9,barracks:2.2,range:1.9,stable:2.3,workshop:2.6,smithy:2.1,tower:3.3,wonder:7.4};var Uy=`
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
`,Fy=`
if (uBuilding < .5) objectNormal.xy = rot2(objectNormal.xy, partAngle(floor(aPart.w + .5)));
`,Oy=`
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
`;function Br(t,e,n){t.onBeforeCompile=(i)=>{Object.assign(i.uniforms,e,{uBuilding:{value:n.building?1:0}});let s=i.vertexShader.includes("vHighPrecisionZW");if(n.plain)i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`);else i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Uy).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(s?"":Fy)).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Oy).replace("#include <color_vertex>",`vColor.rgb = mix(color, iTeam * (.35 + .65 * dot(color, vec3(.333))), aMat.x);
vMat = aMat;`).replace("#include <project_vertex>",`#include <project_vertex>
vWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;`);if(i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWorld; ${n.plain?"":"varying vec2 vMat; varying float vBuild;"}
      uniform sampler2D uFog; uniform float uSize, uFogOn, uTime;`),s){if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;");return}if(!n.plain)i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>","if (vBuild < 0.) discard;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vMat.y;");i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
      if (uFogOn > .5) {
        float f = texture2D(uFog, vWorld.xz / uSize).r;
        float seen = smoothstep(.04, .42, f), lit = smoothstep(.5, .95, f);
        vec3 c = gl_FragColor.rgb;
        vec3 dim = mix(vec3(dot(c, vec3(.3, .55, .15))), c, .55) * vec3(.36, .43, .62);
        c = mix(dim, c, lit);
        vec2 p = vWorld.xz * .16;
        float cloud = sin(p.x * 1.7 + uTime * .22 + sin(p.y * 1.3)) * sin(p.y * 1.9 - uTime * .17 + sin(p.x)) * .5 + .5;
        gl_FragColor.rgb = mix(mix(vec3(.035, .075, .16), vec3(.075, .14, .26), cloud), c, seen);
      }`)},t.customProgramCacheKey=()=>JSON.stringify(n)}class mh{cap;mesh;n=0;team;anim;constructor(t,e,n,i){this.cap=e;let s=t.clone();if(this.team=new ai(new Float32Array(e*3),3),this.anim=new ai(new Float32Array(e*4),4),s.setAttribute("iTeam",this.team),s.setAttribute("iAnim",this.anim),this.mesh=new br(s,n,e),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.mesh.count=0}begin(){this.n=0}add(t,e,n,i,s,r,a=0,o=0,l=-1,c=0,u=s,h=0){if(this.n>=this.cap)return;let d=this.mesh.instanceMatrix.array,f=this.n*16,x=Math.cos(i),y=Math.sin(i),m=Math.cos(h),g=Math.sin(h);d[f]=x*m*s,d[f+1]=g*s,d[f+2]=-y*m*s,d[f+3]=0,d[f+4]=-x*g*u,d[f+5]=m*u,d[f+6]=y*g*u,d[f+7]=0,d[f+8]=y*s,d[f+9]=0,d[f+10]=x*s,d[f+11]=0,d[f+12]=t,d[f+13]=e,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n,a,o,l,c),this.n++}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,!this.n)return;for(let[t,e]of[[this.mesh.instanceMatrix,16],[this.team,3],[this.anim,4]])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*e),t.needsUpdate=!0}}var qf=700;class gh{canvas;renderer;scene=new _r;camera=new nn(32,1,1,220);u={uFog:{value:null},uSize:{value:64},uFogOn:{value:1},uTime:{value:0}};units={};buildings={};teams=mi.map((t)=>new Gt(t));white=new Gt("#ffffff");size=64;target=new D(32,0,32);dist=26;time=0;quality=2;root=null;sun;uMat;bMat;uDepth;bDepth;trees=[];bush;mine;scaf;gift;arrow;ball;sleigh;h=new Float32Array(1);pad=16;hs=1;fogTex=null;fogCur=new Float32Array(1);nodes=new Map;nodesDirty=!0;lastCam=new D(-99,0,0);puffs=[];pGeo=new Re;shots=[];snow;rings;ringN=0;bars;beams;pads;flight=null;yaw=Math.PI/4;shake=0;constructor(t){this.canvas=t;this.renderer=new rh({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ga,this.renderer.toneMapping=ur,this.renderer.toneMappingExposure=1.32,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Xi,this.scene.background=new Gt(0.035,0.075,0.16),this.scene.add(new Pr("#b4cfff","#8794c4",1.6)),this.sun=new Lr("#ffd3a0",3.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-0.0006,this.sun.shadow.normalBias=0.04,this.scene.add(this.sun,this.sun.target),this.uMat=new Fs({vertexColors:!0}),this.bMat=new Fs({vertexColors:!0}),this.uDepth=new Os,this.bDepth=new Os,Br(this.uMat,this.u,{}),Br(this.uDepth,this.u,{}),Br(this.bMat,this.u,{building:!0}),Br(this.bDepth,this.u,{building:!0});for(let l of["villager","scout","spear","archer","knight","catapult"])this.units[l]=this.batch(ch(l).build(),500);for(let l of Object.keys(Xt))for(let c=1;c<=3;c++)this.buildings[l+c]=this.batch(hh(l,c).build(),90,!0);this.trees=[0,1,2].map((l)=>this.batch(dh(l).build(),1600)),this.bush=this.batch(fh().build(),200),this.mine=this.batch(ph().build(),200),this.scaf=this.batch(Hf().build(),60),this.gift=this.batch(uh().build(),20),this.arrow=this.batch(Wf().build(),300),this.ball=this.batch(Vf().build(),60),this.sleigh=this.batch(Xf().build(),1);for(let[l,c]of[["position",3],["aCol",4],["aSize",1]])this.pGeo.setAttribute(l,new sn(new Float32Array(qf*c),c).setUsage(bc));let e=new gn({transparent:!0,depthWrite:!1,uniforms:{uScale:{value:500}},vertexShader:"attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC=aCol; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=aSize*uScale/-p.z; }",fragmentShader:"varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(1.,.35,d)); }"}),n=new Mr(this.pGeo,e);n.frustumCulled=!1,n.renderOrder=3,n.name="puffs",this.scene.add(n);let i=new Re,s=new Float32Array(2700);for(let l=0;l<s.length;l++)s[l]=Math.random();i.setAttribute("position",new sn(s,3));let r=new gn({transparent:!0,depthWrite:!1,uniforms:{uT:this.u.uTime,uC:{value:this.target},uScale:{value:500},uR:{value:44}},vertexShader:"uniform float uT,uScale,uR; uniform vec3 uC; varying float vA; void main(){ vec3 q=position; vec3 p=vec3(q.x*uR+sin(uT*.6+q.z*40.)*.8+uT*.5, -uT*(1.+q.z*.8), q.z*uR+cos(uT*.5+q.x*40.)*.8); p.x=mod(p.x-uC.x,uR)-uR*.5+uC.x; p.z=mod(p.z*7.3-uC.z,uR)-uR*.5+uC.z; p.y=mod(p.y+q.y*22.,22.); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=(.07+q.x*.07)*uScale/-v.z; vA=.75; }",fragmentShader:"varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(1.,1.,1.,vA*(1.-d*.6)); }"});this.snow=new Mr(i,r),this.snow.frustumCulled=!1,this.snow.renderOrder=4,this.scene.add(this.snow);let a=(l,c,u,h=!1)=>{let d=new br(l,new vr({transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,side:Sn,blending:h?hr:Yi}),u);return d.frustumCulled=!1,d.count=0,d.renderOrder=1,d.setColorAt(0,this.white),this.scene.add(d),d};this.rings=a(new Rr(0.86,1,28).rotateX(-Math.PI/2),0.95,200),this.pads=a(new Qi(0.94,0.94).rotateX(-Math.PI/2),0.5,40),this.beams=a(new Ai(0.28,0.5,9,10,1,!0).translate(0,4.5,0),0.34,20);let o=new ro;o.setAttribute("position",new ce([-0.5,0,0,0.5,0,0,0.5,1,0,-0.5,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iPos",new ai(new Float32Array(1200),4)),o.setAttribute("iBar",new ai(new Float32Array(600),2)),this.bars=new an(o,new gn({transparent:!0,depthTest:!1,uniforms:{uAspect:{value:1}},vertexShader:"attribute vec4 iPos; attribute vec2 iBar; varying vec2 vU; varying vec2 vB; void main(){ vU=position.xy+vec2(.5,0.); vB=iBar; vec4 p=viewMatrix*vec4(iPos.xyz,1.); p.xy+=position.xy*vec2(iPos.w,.16); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 vU; varying vec2 vB; void main(){ vec3 c=vB.y<.5?vec3(.42,.85,.35):vB.y<1.5?vec3(.93,.26,.24):vec3(.98,.77,.25); bool e=vU.x<.04||vU.x>.96||vU.y<.2||vU.y>.8; gl_FragColor=vec4(e||vU.x>vB.x?vec3(.05,.08,.14):c, e?.85:.95); }"})),this.bars.frustumCulled=!1,this.bars.renderOrder=5,this.scene.add(this.bars)}batch(t,e,n=!1){let i=new mh(t,e,n?this.bMat:this.uMat,n?this.bDepth:this.uDepth);return this.scene.add(i.mesh),i}loadMap(t,e,n,i,s){if(this.size=t,this.u.uSize.value=t,this.root)this.scene.remove(this.root),this.root.traverse((S)=>{if(S instanceof an)S.geometry.dispose()});this.root=new vi,this.scene.add(this.root),this.puffs=[],this.shots=[],this.flight=null;let r=this.pad,a=t+r*2+1;this.hs=a,this.h=new Float32Array(a*a);let o=(S,w)=>S>=0&&w>=0&&S<t&&w<t&&e[w*t+S]==="1";for(let S=0;S<a;S++)for(let w=0;w<a;w++){let p=w-r,_=S-r,R=bn(p/11,_/11,s+40)*1.3+bn(p/4.5,_/4.5,s+41)*0.25;for(let O of n){let U=Math.hypot(p-O.x,_-O.y);if(U<9)R=0.6+(R-0.6)*Math.max(0,Math.min(1,(U-4)/5))}let P=0;for(let[O,U]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(p+O,_+U))P++;if(P)R=P===4?0.05:0.22;let I=Math.max(0,-p,-_,p-t,_-t);this.h[S*a+w]=R+(I>1?Math.min(5,(I-1)*0.55)*(0.5+bn(p/3,_/3,s+3)):0)}let l=new Float32Array(a*a*3),c=new Float32Array(a*a*3),u=[],h=new Gt("#eaf1fb"),d=new Gt("#c9d9f0"),f=new Gt("#93a06e"),x=new Gt("#a58f74"),y=new Gt("#7fb9d8"),m=new Gt("#5f9fc6"),g=new Gt;for(let S=0;S<a;S++)for(let w=0;w<a;w++){let p=w-r,_=S-r,R=S*a+w;l[R*3]=p,l[R*3+1]=this.h[R],l[R*3+2]=_,g.copy(h).lerp(d,bn(p/5,_/5,s+21)*0.75);let P=bn(p/3.2,_/3.2,s+22)*0.6+bn(p/1.4,_/1.4,s+23)*0.4;if(P>0.6)g.lerp(f,Math.min(0.75,(P-0.6)*4.2));for(let O of n){let U=Math.hypot(p-O.x,_-O.y)+bn(p,_,s)*1.6;if(U<4.8)g.lerp(x,Math.min(0.6,(4.8-U)*0.45))}let I=0;for(let[O,U]of[[0,0],[-1,0],[0,-1],[-1,-1]])if(o(p+O,_+U))I++;if(I===4)g.copy(y).lerp(m,bn(p/2.5,_/2.5,s+8));else if(I)g.lerp(y,0.45);if(c[R*3]=g.r,c[R*3+1]=g.g,c[R*3+2]=g.b,w<a-1&&S<a-1)u.push(R,R+a,R+1,R+1,R+a,R+a+1)}let T=new Re;T.setAttribute("position",new sn(l,3)),T.setAttribute("color",new sn(c,3)),T.setIndex(u),T.computeVertexNormals();let E=new Fs({vertexColors:!0});Br(E,this.u,{plain:!0});let v=new an(T,E);v.receiveShadow=!0,this.root.add(v),this.nodes.clear();for(let[S,w,p,_]of i)this.nodes.set(S,{t:w,x:p,y:_});this.nodesDirty=!0,this.fogCur=new Float32Array(t*t),this.fogTex?.dispose(),this.fogTex=new Us(new Uint8Array(t*t),t,t,Da),this.fogTex.magFilter=this.fogTex.minFilter=hn,this.fogTex.unpackAlignment=1,this.fogTex.needsUpdate=!0,this.u.uFog.value=this.fogTex}height(t,e){let n=this.hs,i=Math.max(0,Math.min(n-1.001,t+this.pad)),s=Math.max(0,Math.min(n-1.001,e+this.pad)),r=i|0,a=s|0,o=i-r,l=s-a,c=this.h;return(c[a*n+r]*(1-o)+c[a*n+r+1]*o)*(1-l)+(c[(a+1)*n+r]*(1-o)+c[(a+1)*n+r+1]*o)*l}removeNode(t){let e=this.nodes.get(t);if(!e)return null;return this.nodes.delete(t),this.nodesDirty=!0,e}updateFog(t,e,n,i){let s=this.fogCur,r=this.fogTex.image.data,a=Math.min(1,n*5),o=!1;for(let l=0;l<s.length;l++){let c=i||t[l]?1:e[l]?0.5:0;if(s[l]!==c){let u=s[l];if(s[l]+=(c-u)*a,Math.abs(c-s[l])<0.01)s[l]=c;if(u<0.02&&s[l]>=0.02)o=!0;r[l]=s[l]*255}}if(this.fogTex.needsUpdate=!0,o)this.nodesDirty=!0}fillNodes(){let t=this.dist*1.15+8;if(!this.nodesDirty&&Math.hypot(this.lastCam.x-this.target.x,this.lastCam.z-this.target.z)<2&&Math.abs(this.lastCam.y-this.dist)<2)return;this.lastCam.set(this.target.x,this.dist,this.target.z),this.nodesDirty=!1;for(let i of[...this.trees,this.bush,this.mine])i.begin();let e=this.u.uFogOn.value>0.5,n=this.white;for(let[i,s]of this.nodes){let r=s.x+0.5,a=s.y+0.5;if(Math.abs(r-this.target.x)>t||Math.abs(a-this.target.z)>t)continue;if(e&&this.fogCur[s.y*this.size+s.x]<0.02)continue;let o=(i*9301+49297)%233280/233280,l=(i*7219+3331)%104729/104729;if(s.t===0)this.trees[i*7%3].add(r+(o-0.5)*0.4,this.height(r,a)-0.04,a+(l-0.5)*0.4,o*6.28,1+l*0.5,n,0,0,-1,0,1.05+o*0.65);else if(s.t===1)this.bush.add(r,this.height(r,a)-0.03,a,o*6.28,1.15,n);else this.mine.add(r,this.height(r,a)-0.05,a,o*6.28,1.15+l*0.2,n)}for(let i of[...this.trees,this.bush,this.mine])i.end()}beginFrame(){for(let t in this.units)this.units[t].begin();for(let t in this.buildings)this.buildings[t].begin();this.scaf.begin(),this.gift.begin(),this.ringN=0,this.padN=0,this.beamN=0,this.barN=0}padN=0;beamN=0;barN=0;mat4=new ue;unit(t,e,n,i,s,r,a,o,l){this.units[t].add(e,this.height(e,n),n,-i,t==="catapult"?1.15:1.12,this.teams[s],r,a,o,l)}building(t,e,n,i,s,r){let a=Xt[t].size,o=n+a/2,l=i+a/2,c=this.height(o,l);if(this.buildings[t+e].add(o,c,l,0,1,this.teams[s],r,_o[t],-1,0),r<1&&t!=="farm")this.scaf.add(o,c-0.1,l,0,a*0.96,this.white,0,0,-1,0,_o[t]*0.75)}present(t,e,n){let i=this.height(t,e);this.gift.add(t,i+Math.abs(Math.sin(this.time*2.5+n))*0.22,e,this.time+n,1,this.white),this.flat(this.beams,this.beamN++,t,i,e,1,1,"#ffb52e")}ring(t,e,n,i){this.flat(this.rings,this.ringN++,t,this.height(t,e)+0.07,e,n,n,i)}tile(t,e,n){this.flat(this.pads,this.padN++,t,this.height(t,e)+0.12,e,1,1,n)}flat(t,e,n,i,s,r,a,o){if(e>=t.instanceMatrix.count)return;this.mat4.makeScale(r,1,a).setPosition(n,i,s),t.setMatrixAt(e,this.mat4),t.setColorAt(e,new Gt(o))}bar(t,e,n,i,s,r){if(this.barN>=300)return;let a=this.bars.geometry;a.getAttribute("iPos").setXYZW(this.barN,t,this.height(t,n)+e,n,i),a.getAttribute("iBar").setXY(this.barN++,s,r)}puff(t,e,n,i){if(this.puffs.length>=qf)return;this.puffs.push({x:t,y:e,z:n,vx:0,vy:0,vz:0,life:0,max:1,size:0.2,grow:0,r:1,g:1,b:1,a:0.8,...i})}burst(t,e,n,i,s=1,r=0.4){let a=this.height(t,e)+r;for(let o=0;o<n;o++){let l=Math.random()*6.28,c=(0.6+Math.random())*s;this.puff(t,a,e,{vx:Math.cos(l)*c,vz:Math.sin(l)*c,vy:1.2*s*(0.5+Math.random()),max:0.5+Math.random()*0.5,size:0.1+Math.random()*0.14*s,r:i[0],g:i[1],b:i[2],a:0.9})}}smoke(t,e,n,i=!1){let s=i?0.35:0.88;this.puff(t,e,n,{vx:0.25+Math.random()*0.12,vz:-0.1,vy:0.55,max:2.6,size:0.24,grow:0.3,r:s,g:s,b:s+0.04,a:0.4})}shoot(t,e,n,i,s,r,a=0.7){if(this.shots.length>260)return;this.shots.push({x0:t,y0:this.height(t,e)+a,z0:e,x1:n,y1:this.height(n,i)+0.5,z1:i,t:0,dur:r,kind:s})}fly(t){this.flight={t:0,a:t}}onImpact=()=>{};effects(t){if(this.arrow.begin(),this.ball.begin(),this.sleigh.begin(),this.shots=this.shots.filter((r)=>{r.t+=t;let a=r.t/r.dur;if(a>=1){if(r.kind)this.burst(r.x1,r.z1,22,[0.96,0.98,1],1.9),this.shake=Math.max(this.shake,0.12);return this.onImpact(r.x1,r.z1,r.kind),!1}let o=Math.hypot(r.x1-r.x0,r.z1-r.z0),l=r.kind?o*0.45:o*0.12,c=r.x0+(r.x1-r.x0)*a,u=r.z0+(r.z1-r.z0)*a,h=r.y0+(r.y1-r.y0)*a+Math.sin(a*Math.PI)*l;if(r.kind){if(this.ball.add(c,h,u,a*5,1.2,this.white),Math.random()<0.5)this.puff(c,h,u,{max:0.5,size:0.14,a:0.6})}else this.arrow.add(c,h,u,-Math.atan2(r.z1-r.z0,r.x1-r.x0),1.1,this.white,0,0,-1,0,1.1,Math.atan2(Math.cos(a*Math.PI)*l*Math.PI+r.y1-r.y0,o));return!0}),this.flight){let r=this.flight,a=this.size/2,o=this.size*0.85;r.t+=t/9;let l=(r.t-0.5)*2*o,c=a+Math.cos(r.a)*l,u=a+Math.sin(r.a)*l,h=6.5+Math.sin(r.t*9)*0.5+(r.t-0.5)**2*12;this.sleigh.add(c,h,u,-r.a,1.35,this.white,0,0,-1,0,1.35,Math.cos(r.t*9)*0.08);for(let d=0;d<2;d++)this.puff(c-Math.cos(r.a)*2.4+Math.random()-0.5,h+0.4,u-Math.sin(r.a)*2.4+Math.random()-0.5,{vy:-0.5,max:1.4,size:0.13,r:1,g:0.85,b:0.4,a:1});if(r.t>=1)this.flight=null}this.arrow.end(),this.ball.end(),this.sleigh.end();let e=this.pGeo.getAttribute("position"),n=this.pGeo.getAttribute("aCol"),i=this.pGeo.getAttribute("aSize"),s=0;this.puffs=this.puffs.filter((r)=>(r.life+=t)<r.max);for(let r of this.puffs){if(r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,!r.grow)r.vy-=3.2*t;r.size+=r.grow*t;let a=r.life/r.max;e.setXYZ(s,r.x,r.y,r.z),n.setXYZW(s,r.r,r.g,r.b,r.a*(1-a*a)),i.setX(s++,r.size)}this.pGeo.setDrawRange(0,s),e.needsUpdate=n.needsUpdate=i.needsUpdate=!0}clampTarget(){this.target.x=Math.max(3,Math.min(this.size-3,this.target.x)),this.target.z=Math.max(3,Math.min(this.size-3,this.target.z)),this.dist=Math.max(11,Math.min(46,this.dist))}placeCamera(){this.clampTarget();let t=this.target,e=0.86+Math.min(0.12,(this.dist-11)*0.004),n=this.dist,i=this.height(t.x,t.z)*0.3,s=(Math.random()-0.5)*this.shake,r=(Math.random()-0.5)*this.shake;this.camera.position.set(t.x+Math.sin(this.yaw)*Math.cos(e)*n+s,i+Math.sin(e)*n+r,t.z+Math.cos(this.yaw)*Math.cos(e)*n),this.camera.lookAt(t.x+s,i+r,t.z),this.camera.updateMatrixWorld();let a=Math.min(34,n*0.72+3),o=this.sun,l=o.shadow.camera,c=a*2/2048*8,u=Math.round(t.x/c)*c,h=Math.round(t.z/c)*c;o.target.position.set(u,0,h),o.position.set(u-24,30,h+9),l.left=-a,l.right=a,l.top=a,l.bottom=-a,l.near=4,l.far=80,l.updateProjectionMatrix()}ray=new ao;ground(t,e){let n=this.canvas.clientWidth,i=this.canvas.clientHeight;this.ray.setFromCamera(new at(t/n*2-1,1-e/i*2),this.camera);let s=this.ray.ray.origin,r=this.ray.ray.direction,a=0.5,o=0,l=0;for(let c=0;c<4;c++){let u=(a-s.y)/r.y;o=s.x+r.x*u,l=s.z+r.z*u,a=this.height(o,l)}return{x:o,y:l}}v3=new D;screen(t,e,n){return this.v3.set(t,this.height(t,n)+e,n).project(this.camera),{x:(this.v3.x+1)/2*this.canvas.clientWidth,y:(1-this.v3.y)/2*this.canvas.clientHeight}}pan(t,e,n,i){let s=this.ground(t,e),r=this.ground(n,i);this.target.x+=s.x-r.x,this.target.z+=s.y-r.y,this.placeCamera()}resize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight;if(!t||!e)return;let n=Math.min(devicePixelRatio||1,[1,1.4,2][this.quality]);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t<e?44:32,this.camera.updateProjectionMatrix();let i=e*n/(2*Math.tan(this.camera.fov*Math.PI/360));for(let s of[this.snow,this.scene.getObjectByName("puffs")])s.material.uniforms.uScale.value=i;this.nodesDirty=!0}setQuality(t){this.quality=t;let e=t>0;if(this.sun.castShadow!==e)this.sun.castShadow=e;let n=t>1?2048:1024;if(this.sun.shadow.mapSize.x!==n)this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null;this.resize()}render(t){this.time+=t,this.u.uTime.value=this.time,this.shake=Math.max(0,this.shake-t*0.5),this.fillNodes();for(let n in this.units)this.units[n].end();for(let n in this.buildings)this.buildings[n].end();this.scaf.end(),this.gift.end();for(let[n,i]of[[this.rings,this.ringN],[this.pads,this.padN],[this.beams,this.beamN]])if(n.count=Math.min(i,n.instanceMatrix.count),n.visible=i>0,i)n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0;let e=this.bars.geometry;e.instanceCount=this.barN,this.bars.visible=this.barN>0,e.getAttribute("iPos").needsUpdate=!0,e.getAttribute("iBar").needsUpdate=!0,this.effects(t),this.placeCamera(),this.renderer.render(this.scene,this.camera)}portraits(t){let e={},i=this.u.uFogOn.value,s=new _r,r=new nn(24,1,0.1,60);s.add(new Pr("#dbe8ff","#9c8f9f",2));let a=new Lr("#ffe2ba",3);a.position.set(1,4,5),s.add(a),this.u.uFogOn.value=0,this.renderer.setPixelRatio(1),this.renderer.setSize(144,144,!1),this.renderer.setClearColor(0,0);let o=(c,u,h,d,f,x,y=0)=>{let m=new mh(u,1,h,null);m.begin(),m.add(0,0,0,x,1,this.teams[t],h===this.bMat?1:0,0,-1,y),m.end(),s.add(m.mesh);let g=Math.max(d,f*1.05)*0.5;r.position.set(0,d*0.5+g*2,g*4.7),r.lookAt(0,d*0.47,0),this.renderer.render(s,r),e[c]=this.canvas.toDataURL("image/png"),s.remove(m.mesh),m.mesh.dispose()},l={villager:[1.35,0.9],scout:[1.8,1.4],spear:[1.35,1.2],archer:[1.3,0.9],knight:[1.75,1.6],catapult:[1.3,1.7]};for(let c in l)o(c,ch(c).build(),this.uMat,l[c][0],l[c][1],-0.75,c==="villager"?3:0);for(let c of Object.keys(Xt))o(c,hh(c,2).build(),this.bMat,_o[c],Xt[c].size*1.1,-0.6);return o("gift",uh().build(),this.uMat,0.9,0.9,0.5),o("food",fh().build(),this.uMat,0.65,0.85,0.4),o("wood",dh(0).build(),this.uMat,2,1.1,0),o("gold",ph().build(),this.uMat,0.7,0.95,0.3),this.u.uFogOn.value=i,this.resize(),e}}class xh{you=-1;size=0;terrain="";players=[];starts=[];units=new Map;buildings=new Map;gifts=new Map;own=new Map;nodeAt=new Map;vis=new Uint8Array(1);explored=new Uint8Array(1);me={food:0,wood:0,gold:0,pop:0,cap:0,age:1,tools:0,weapons:0,armor:0,bell:0};stats=[];tick=0;pause=!1;wonder=null;start(t){this.you=t.you,this.size=t.size,this.terrain=t.terrain,this.players=t.players,this.starts=t.starts,this.units.clear(),this.buildings.clear(),this.gifts.clear(),this.own.clear(),this.nodeAt.clear();for(let[e,n,i,s]of t.nodes)this.nodeAt.set(s*t.size+i,{id:e,t:n});this.vis=new Uint8Array(t.size*t.size),this.explored=new Uint8Array(t.size*t.size);for(let e=0;e<t.explored.length;e++)if(t.explored[e]==="1")this.explored[e]=1;this.wonder=null,this.tick=0,this.pause=!1}get all(){return this.you<0}ally(t){return t>=0&&this.you>=0&&this.players[t].team===this.players[this.you].team}enemy(t){return t>=0&&!this.ally(t)}apply(t,e){if(this.tick=t.k,this.pause=t.pause,this.stats=t.pl,t.me){let[n,i,s,r,a,o,l,c,u,h]=t.me;this.me={food:n,wood:i,gold:s,pop:r,cap:a,age:o,tools:l,weapons:c,armor:u,bell:h}}for(let n of t.r)this.units.delete(n),this.buildings.delete(n),this.gifts.delete(n),this.own.delete(n);for(let n of t.e)if(n[1]===0){let[i,,s,r,a,o,l,c,u,h]=n,d=a/32,f=o/32,x=u/64*6.2832,y=this.units.get(i);if(!y)this.units.set(i,{id:i,t:zo[s],o:r,x:d,y:f,sx:d,sy:f,tx:d,ty:f,at:e,dir:x,tdir:x,hp:l,anim:c,carry:h,phase:i,walk:0,beat:0,hurt:0});else{if(l<y.hp)y.hurt=e;if(Math.hypot(d-y.x,f-y.y)>4)y.x=d,y.y=f;y.sx=y.x,y.sy=y.y,y.tx=d,y.ty=f,y.at=e,y.tdir=x,y.hp=l,y.anim=c,y.carry=h,y.o=r}}else if(n[1]===1){let[i,,s,r,a,o,l,c,u,h]=n,d=jr[s],f=Xt[d].size,x=this.buildings.get(i);this.buildings.set(i,{id:i,t:d,o:r,tx:a,ty:o,size:f,x:a+f/2,y:o+f/2,hp:l,prog:c/100,age:u,busy:h===1,hurt:x&&l<x.hp?e:x?.hurt??0})}else if(n[1]===3)this.gifts.set(n[0],{id:n[0],x:n[4]/32,y:n[5]/32});for(let n of t.b)this.own.set(n[0],{queue:n[1],rally:n[2],rallyRes:n[3],auto:n[4],held:n[5]})}look(){let t=this.size,e=this.vis;e.fill(0);let n=(i,s,r)=>{let a=Math.max(0,Math.ceil(s-r-0.5)),o=Math.min(t-1,Math.floor(s+r-0.5));for(let l=a;l<=o;l++){let c=Math.sqrt(Math.max(0,r*r-(l+0.5-s)**2)),u=Math.max(0,Math.ceil(i-c-0.5)),h=Math.min(t-1,Math.floor(i+c-0.5));if(h>=u)e.fill(1,l*t+u,l*t+h+1),this.explored.fill(1,l*t+u,l*t+h+1)}};for(let i of this.units.values())if(this.ally(i.o))n(i.tx,i.ty,jt[i.t].sight);for(let i of this.buildings.values())if(this.ally(i.o))n(i.x,i.y,(i.prog<1?3:Xt[i.t].sight)+i.size/2);if(this.wonder)n(this.wonder.x,this.wonder.y,3)}buildingAt(t,e){for(let n of this.buildings.values())if(t>=n.tx&&e>=n.ty&&t<n.tx+n.size&&e<n.ty+n.size)return n;return null}tileFree(t,e){let n=this.size;return t>=1&&e>=1&&t<n-1&&e<n-1&&this.explored[e*n+t]===1&&this.terrain[e*n+t]==="0"&&!this.nodeAt.has(e*n+t)&&!this.buildingAt(t+0.5,e+0.5)}}var qe=(t)=>document.getElementById(t),Xe=(t)=>t.replace(/[&<>"']/g,(e)=>`&#${e.charCodeAt(0)};`),sp=new URLSearchParams(location.search),we=qe("view"),qs=qe("hud"),yo=qe("panel"),Vr=qe("screen"),Qe=qe("pop"),Mo=qe("feed"),it=new gh(we),H=new xh,Pe=null,yn="menu",_n=!1,Po=sp.get("watch")==="1",zn=(sp.get("room")??"").toUpperCase().slice(0,4),ls="";try{ls=localStorage.getItem("wr-name")??""}catch{}var Wr=null,So="",By=!0,wo="",xn={},Yf=-1,Ri=!1,di=!1,We=new Set,Ce=0,Jt=null,Hs=!1,He=(t)=>Pe?.send({t:"cmd",cmd:t});function rp(){if(yn="menu",qs.hidden=!0,Qe.hidden=!0,Wr=null,Vr.innerHTML=`<div class="start">
    <h1>Winterreich</h1>
    <p class="lead">Baue dein Dorf im Schnee, sammle Vorräte und erobere die Rathäuser der anderen.</p>
    <label>Dein Name<input id="name" maxlength="14" autocomplete="off" placeholder="z. B. Paul" value="${Xe(ls)}"></label>
    ${di&&zn?`<button class="cta" data-a="join">Raum ${Xe(zn)} beitreten</button>`:""}
    ${di?`<button class="${zn?"plain":"cta"}" data-a="create">Neue Runde mit anderen</button>`:""}
    <button class="${di?"plain":"cta"}" data-a="solo">Gegen Computer spielen</button>
    ${di?'<div class="rooms" id="rooms"></div>':""}
  </div>`,di)ap()}async function ap(){try{let e=(await(await fetch("/api/games")).json()).find((i)=>i.id==="winterreich")?.rooms.filter((i)=>i.players.length&&i.code!==zn)??[],n=document.getElementById("rooms");if(n)n.innerHTML=e.map((i)=>`<button class="plain" data-a="open:${i.code}">${i.running?"Zuschauen bei":"Mitspielen bei"} ${Xe(i.players.slice(0,3).join(", "))}</button>`).join("")}catch{}if(yn==="menu")setTimeout(ap,3000)}function op(){let t=document.getElementById("name");if(t)ls=t.value.trim().slice(0,14);try{localStorage.setItem("wr-name",ls)}catch{}}function lp(){_n=!0,Pe=Wo("",!0,Ch);let t=Pe.host;t.seats=[0,1].map((e)=>({pid:null,name:"",color:e*2,team:e,bot:2,on:!0,offAt:0})),t.start(4242);for(let e=0;e<1900;e++){for(let n of t.bots)n.step();t.game.step()}t.game.events=[],t.game.gone=[],t.clients.forEach((e)=>{e.known.clear()}),t.sync(t.clients.get("me")),it.u.uFogOn.value=0}function cp(t){Pe?.close(),_n=!1,Ri=!1,Pe=t()}function kr(t,e=!1){op(),zn=t,Po=e;try{history.replaceState(null,"",`?room=${t}${e?"&watch=1":""}`)}catch{}cp(()=>eu(t,ls,e,Ch,(n)=>{if(By=n,!n)Ge("Verbindung weg, versuche es neu …","alarm");else if(yn==="game")Ge("Wieder verbunden","good")})),fetch("/api/info").then((n)=>n.json()).then((n)=>{let i=/^(localhost|127\.|10\.|192\.168\.|172\.)/.test(location.hostname);if(So=`${location.protocol}//${i?n.advertisedHost:location.host}/g/winterreich/?room=${t}`,yn==="lobby")Sh()}).catch(()=>{})}function ky(){op(),Po=!1,cp(()=>Wo(ls||"Spieler 1",!1,Ch)),Pe.send({t:"bot+"})}function Sh(){let t=Wr;if(!t||_n)return;yn="lobby",qs.hidden=!0,Qe.hidden=!0;let e="";if(!Pe.local&&So&&typeof qrcode==="function"){let s=qrcode(0,"M");s.addData(So),s.make(),e=s.createSvgTag({scalable:!0,margin:0})}let n=t.seats.some((s,r)=>t.seats.some((a,o)=>o!==r&&a.team===s.team)),i=(s,r)=>{let a=r===t.you;return`<li class="${s.on?"":"off"}"><button class="sw" style="background:${mi[s.color]}" ${a?'data-a="color" aria-label="Farbe wechseln"':"disabled"}></button>
      <span class="nm">${Xe(s.name)}${a?" (du)":""}</span>
      ${s.bot?`<button class="t" ${t.boss?`data-a="bot:${r}"`:"disabled"}>${Zh[s.bot]}</button>`:""}
      <button class="t" ${t.boss?`data-a="team:${r}"`:a?'data-a="myteam"':"disabled"}>Team ${s.team+1}</button>
      ${t.boss&&!a?`<button class="t" data-a="kick:${r}" aria-label="${Xe(s.name)} entfernen">✕</button>`:""}</li>`};Vr.innerHTML=`<div class="card ${Pe.local?"one":""}"><h2>${Pe.local?"Gegen Computer":"Wer spielt mit?"}</h2>
    <div><ul class="seats">${t.seats.map(i).join("")}</ul>
      ${t.seats.length<6&&t.boss?'<div class="acts"><button class="plain" data-a="bot+">Computer hinzufügen</button></div>':""}
      <div class="acts"><button class="plain" data-a="leave">Zurück</button>${t.boss?'<button class="cta" data-a="start">Spiel starten</button>':""}</div>
      ${wo?`<p class="err">${Xe(wo)}</p>`:""}
      <p class="hint">${t.boss?n?"Gleiche Teamnummer heißt: ihr spielt zusammen.":t.seats.some((s)=>s.bot)?"Tippe auf „Leicht“ oder „Team“, um es zu ändern.":"Mit gleicher Teamnummer spielt ihr zusammen.":t.you<0?"Dieser Bildschirm schaut zu.":"Gleich geht’s los. Wer den Raum geöffnet hat, startet das Spiel."}</p>
    </div>
    ${Pe.local?"":`<div class="join"><div class="qr">${e}</div><div style="margin-top:8px">Im selben WLAN scannen<b>${Xe(So.replace(/^https?:\/\//,""))}</b></div>
      ${Po?"":'<button class="t" data-a="tv" style="margin-top:8px;text-decoration:underline">Auf dem Fernseher zeigen</button>'}</div>`}
  </div>`,wo=""}function Ch(t){switch(t.t){case"lobby":if(Wr=t,!_n&&Wr.phase==="lobby")Ri=!1,Sh();break;case"err":wo=String(t.msg),Sh();break;case"start":zy(t);break;case"s":Gy(t);break}}function zy(t){H.start(t),it.loadMap(t.size,t.terrain,t.starts,t.nodes,t.seed),We.clear(),Ce=0,Jt=null,Ri=!1,Mo.innerHTML="",Ws.clear(),Dh=!1,Rh=!1;let e=t.starts[Math.max(0,t.you)];if(it.target.set(e.x+(t.size/2-e.x)*0.08,0,e.y+(t.size/2-e.y)*0.08),it.dist=_n?23:we.clientHeight>we.clientWidth?29:25,_n)return;it.u.uFogOn.value=t.you>=0?1:0,yn="game",Vr.innerHTML="",qs.hidden=!1;let n=t.players[Math.max(0,t.you)].color;if(Yf!==n)xn=it.portraits(n),Yf=n;document.body.classList.toggle("watch",t.you<0),$t("tune"),Th=Eh=Ah=""}function Gy(t){H.apply(t,performance.now());for(let e of t.n){let n=it.removeNode(e);if(n){if(H.nodeAt.delete(n.y*H.size+n.x),n.t===0&&Hy(n.x,n.y))it.burst(n.x+0.5,n.y+0.5,10,[0.95,0.97,1],0.9)}}for(let e of t.v)Wy(e);for(let e of We)if(!H.units.get(e))We.delete(e);if(Ce&&!H.buildings.has(Ce))Ce=0}var Hy=(t,e)=>H.all||H.vis[(e|0)*H.size+(t|0)]===1,To=(t,e)=>Math.max(0,1-Math.hypot(t-it.target.x,e-it.target.z)/(it.dist*0.9))*Math.min(1,26/it.dist),as=(t,e,n)=>{if(!_n)$t(t,To(e,n))},zr=[],Vs={x:0,y:0,t:-99};function Wy(t){let[e,n,i,s,r,a,o]=t;switch(e){case"shot":it.shoot(n,i,s,r,a,o,Number(a)?1.2:H.buildingAt(n,i)?2.4:0.7),as(Number(a)?"boom":"arrow",n,i),Vs={x:s,y:r,t:it.time};break;case"die":it.burst(i,s,12,[0.95,0.97,1],1),as("die",i,s),Vs={x:i,y:s,t:it.time};break;case"fall":for(let l=0;l<4;l++)it.burst(Number(i)+(Math.random()-0.5)*Number(r),Number(s)+(Math.random()-0.5)*Number(r),14,l%2?[0.5,0.4,0.33]:[0.9,0.93,1],2,0.8);it.shake=Math.max(it.shake,0.25*To(i,s)),as("fall",i,s);break;case"sleigh":if(it.fly(s),!_n)Ge("Der Schlitten kommt! Schnapp dir die Geschenke in der Mitte.","good"),$t("sleigh"),zr.push({x:n,y:i,t:it.time,color:"#ffd05a"});break}if(_n)return;switch(e){case"alarm":if(Number(s)&&To(n,i)>0.25)break;Ge(Number(s)?"Deine Truppen kämpfen!":"Du wirst angegriffen!","alarm",{x:n,y:i}),$t("alarm"),navigator.vibrate?.(80),zr.push({x:n,y:i,t:it.time,color:"#ff5a4d"});break;case"warn":Ge(String(n),""),$t("warn");break;case"news":Ge(String(n),"good");break;case"chat":if(Ge(`<b style="color:${Vy(n)}">${Xe(H.players[n].name)}</b> ${Xe(String(i))}`,"",void 0,!0),Number(n)!==H.you)$t("tap");break;case"tech":Ge(String(n),"good"),$t("done");break;case"age":if(Ge(Number(n)===H.you?`Willkommen in der ${Kn[Number(i)]}! Neue Gebäude sind frei.`:String(s),"good"),Number(n)===H.you){$t("age");for(let l of H.buildings.values())if(l.o===H.you)it.burst(l.x,l.y,10,[1,0.8,0.3],1.6,1.5)}break;case"built":if($t("done",To(i,s)+0.3),it.burst(i,s,14,[1,0.85,0.45],1.3,0.8),n==="farm")Ws.add("farm");break;case"gift":Ge(`Im Geschenk: ${String(n)}!`,"good"),$t("gift"),it.burst(i,s,26,[1,0.8,0.3],1.8);break;case"bell":$t("bell"),Ge(Number(n)?"Alle Dorfbewohner ins Rathaus!":"Zurück an die Arbeit!","");break;case"wonder":H.wonder={o:n,x:i,y:s,tick:H.tick},Ge(H.ally(n)?"Euer Weihnachtsbaum steht! Verteidigt ihn.":`${H.players[n].name} hat den Weihnachtsbaum gebaut. Reißt ihn um!`,H.ally(n)?"good":"alarm",{x:i,y:s}),$t("age");break;case"lost":if($t("lose"),it.u.uFogOn.value=0,We.clear(),Ce=0,!Ri)Ge("Dein letztes Rathaus ist gefallen. Du kannst weiter zuschauen.","alarm");break;case"win":Xy(Number(n),String(i));break}}var Vy=(t)=>["#ff8a90","#8cb7ff","#ffd05a","#cf9cf5","#6fdcc6","#ffb27a"][H.players[t].color];function Ge(t,e="",n,i=!1){let s=document.createElement(n?"button":"div");if(s.className=e,i)s.innerHTML=t;else s.textContent=t;if(n)s.onclick=()=>Ao(n.x,n.y);Mo.append(s);while(Mo.children.length>4)Mo.firstChild.remove();setTimeout(()=>s.remove(),e==="alarm"?7000:5000)}function Xy(t,e){Ri=!0;let n=H.you>=0&&H.players[H.you].team===t;$t(n?"win":H.you>=0?"lose":"win"),it.u.uFogOn.value=0,We.clear(),Ce=0,Jt=null;let i=H.players.filter((s)=>s.team===t).map((s)=>s.name).join(" und ");setTimeout(()=>{if(!Ri)return;qs.hidden=!0;let s=H.players.map((r,a)=>`<tr><td><span class="sw" style="background:${mi[r.color]}"></span>${Xe(r.name)}</td>${[3,4,5,6].map((o)=>`<td>${H.stats[a]?.[o]??0}</td>`).join("")}</tr>`).join("");Vr.innerHTML=`<div class="card one"><h2>${n?"Gewonnen!":H.you>=0?"Verloren":`${Xe(i)} gewinnt`}</h2>
      <p class="hint" style="margin:0 0 6px">${Xe(e)}.${n?"":H.you>=0?` Sieger: ${Xe(i)}.`:""}</p>
      <table><tr><th></th><th>Gesammelt</th><th>Besiegt</th><th>Verloren</th><th>Geschenke</th></tr>${s}</table>
      <div class="acts"><button class="plain" data-a="leave">Beenden</button>${Wr?.boss?'<button class="cta" data-a="again">Nochmal spielen</button>':'<p class="hint">Der Spielleiter startet die nächste Runde.</p>'}</div></div>`},2600)}var Ci=(t)=>!!t&&t.o===H.you,Ih=()=>[...We].map((t)=>H.units.get(t)).filter((t)=>Ci(t)),Xs=()=>Ih().filter((t)=>t.t==="villager");function Rn(t,e=0){We.clear();for(let n of t)We.add(n);Ce=e,Jt=null,Hs=!1,hp=0,cs()}var hp=0,Eo=[],rs=(t,e,n)=>{Eo.push({x:t,y:e,t:it.time,color:n})};function $f(t,e,n,i){let s=null,r=i;for(let a of H.units.values()){if(!n(a))continue;let o=it.screen(a.x,0.55,a.y),l=Math.hypot(o.x-t,o.y-e);if(l<r)r=l,s=a}return s}function qy(t,e){let n=it.ground(t,e),i=H.buildingAt(n.x,n.y);if(i)return i;for(let s of[1,2]){let r=H.buildingAt(n.x+s*0.9,n.y+s*0.9);if(r&&(r.t==="tc"||r.t==="wonder"||r.t==="tower"||s===1)&&r.t!=="farm")return r}return null}var _h={t:0,id:0};function up(t,e){if(yn!=="game"||Ri||H.you<0)return;Qe.hidden=!0;let n=it.ground(t,e);if(Jt){Lh(n.x,n.y);return}let i=Ih(),s=i.filter((c)=>c.t!=="villager");if(i.length){let c=$f(t,e,(u)=>H.enemy(u.o),30);if(c){He({c:"target",ids:[...We],id:c.id}),rs(c.x,c.y,"#ff5a4d"),$t("order");return}}let r=$f(t,e,Ci,i.length?17:34);if(r){let c=performance.now();if(_h.id===r.id&&c-_h.t<380){let{clientWidth:u,clientHeight:h}=we;Rn([...H.units.values()].filter((d)=>{if(!Ci(d)||d.t!==r.t)return!1;let f=it.screen(d.x,0,d.y);return f.x>0&&f.y>0&&f.x<u&&f.y<h}).map((d)=>d.id))}else Rn([r.id]);_h={t:c,id:r.id},$t("tap");return}let a=null;for(let c of H.gifts.values()){let u=it.screen(c.x,0.4,c.y);if(Math.hypot(u.x-t,u.y-e)<34)a=c}if(a&&i.length){He({c:"target",ids:[...We],id:a.id}),rs(a.x,a.y,"#ffd05a"),$t("order");return}let o=qy(t,e);if(i.length){if(o&&H.enemy(o.o)){He({c:"target",ids:[...We],id:o.id}),rs(o.x,o.y,"#ff5a4d"),$t("order");return}if(o&&o.o===H.you){let u=Xs();if(u.length&&!s.length&&(o.prog<1||o.hp<100||o.t==="farm"||Xt[o.t].drop&&u.some((h)=>h.carry))){He({c:"target",ids:[...We],id:o.id}),rs(o.x,o.y,"#8fe08a"),$t("order");return}Rn([],o.id),$t("tap");return}let c=Zf(n.x,n.y);if(c&&Xs().length){He({c:"target",ids:[...We],id:c.id}),rs(c.x,c.y,"#8fe08a"),$t("order");return}He({c:"move",ids:[...We],x:n.x,y:n.y}),rs(n.x,n.y,s.length?"#ffb27a":"#fff3e2"),$t("order");return}if(o){Rn([],o.id),$t("tap");return}let l=H.buildings.get(Ce);if(l&&l.o===H.you&&l.prog>=1&&Xt[l.t].trains){let c=Zf(n.x,n.y);He({c:"rally",id:Ce,x:c?.x??n.x,y:c?.y??n.y,n:c?.id??0}),rs(c?.x??n.x,c?.y??n.y,"#ffd05a"),$t("order");return}if(Ce)Rn([])}function Zf(t,e){let n=null,i=0.95;for(let s=0;s<=2;s++)for(let r=0;r<=2;r++){let a=Math.floor(t)+r-(r?0:0),o=Math.floor(e)+s,l=H.nodeAt.get(o*H.size+a);if(!l||!H.explored[o*H.size+a])continue;let c=l.t===0?0.55:0.15,u=Math.min(Math.hypot(a+0.5-t,o+0.5-e),Math.hypot(a+0.5-c-t,o+0.5-c-e));if(u<i)i=u,n={id:l.id,x:a+0.5,y:o+0.5}}return n}function Yy(t,e,n,i){let s=Math.min(t,n),r=Math.max(t,n),a=Math.min(e,i),o=Math.max(e,i),l=[...H.units.values()].filter((h)=>{if(!Ci(h))return!1;let d=it.screen(h.x,0.4,h.y);return d.x>=s&&d.x<=r&&d.y>=a&&d.y<=o}),c=l.filter((h)=>h.t!=="villager"&&h.t!=="scout"),u=l.filter((h)=>h.t==="villager");if(l.length)Rn((c.length?c:u.length?u:l).map((h)=>h.id)),$t("tap")}function Ph(t,e,n){for(let i=0;i<Xt[t].size;i++)for(let s=0;s<Xt[t].size;s++)if(!H.tileFree(e+s,n+i))return!1;return!0}function Lh(t,e){if(!Jt)return;let n=Xt[Jt.t].size;Jt.x=Math.max(1,Math.min(H.size-1-n,Math.round(t-n/2))),Jt.y=Math.max(1,Math.min(H.size-1-n,Math.round(e-n/2))),cs()}function dp(t,e,n){let i=Xs(),s=it.ground(we.clientWidth/2,we.clientHeight*0.42),r=e??s.x,a=n??s.y,o=Xt[t].size;Jt={t,x:0,y:0},Lh(r,a);let l=1e9,c=Jt.x,u=Jt.y;for(let h=-7;h<=7;h++)for(let d=-7;d<=7;d++){let f=Math.hypot(d,h);if(f<l&&Ph(t,Jt.x+d,Jt.y+h))l=f,c=Jt.x+d,u=Jt.y+h}Jt.x=c,Jt.y=u,cs()}function $y(){if(!Jt)return;let{t,x:e,y:n}=Jt,i=Xt[t].size;if(!Ph(t,e,n)){Ge("Hier ist kein Platz"),$t("warn");return}let s=Xs().sort((a,o)=>Math.hypot(a.x-e,a.y-n)-Math.hypot(o.x-e,o.y-n));if(t==="farm")s=s.slice(0,1);He({c:"place",ids:s.map((a)=>a.id),b:t,x:e,y:n}),$t("build");let r=(t==="farm"||t==="house")&&os(Xt[t].cost,2);if(Jt=null,t==="farm"){for(let a of s)if(We.size>1)We.delete(a.id)}if(r&&t==="farm"&&Xs().length)dp(t,e+i*1.5,n+i/2);cs()}var Cn=new Map,tn=null,Ro=0,Co=!1,Gr=0,kn={x:0,y:0},Jf=qe("box");function Io(t){if(!tn){Jf.style.display="none";return}Object.assign(Jf.style,{display:"block",left:Math.min(tn.x0,t.x)+"px",top:Math.min(tn.y0,t.y)+"px",width:Math.abs(t.x-tn.x0)+"px",height:Math.abs(t.y-tn.y0)+"px"})}we.addEventListener("pointerdown",(t)=>{if(Fo(),yn!=="game")return;try{we.setPointerCapture(t.pointerId)}catch{}let e={x:t.clientX,y:t.clientY,x0:t.clientX,y0:t.clientY,t:t.timeStamp,moved:!1,mouse:t.pointerType==="mouse",button:t.button};if(Cn.set(t.pointerId,e),kn={x:0,y:0},clearTimeout(Ro),Co=!1,Cn.size===1){if(Jt){let n=it.ground(e.x,e.y),i=Xt[Jt.t].size;Co=Math.hypot(n.x-Jt.x-i/2,n.y-Jt.y-i/2)<i*0.7+1.2}else if(!e.mouse&&H.you>=0)Ro=setTimeout(()=>{if(!e.moved&&Cn.size===1)tn={x0:e.x0,y0:e.y0},navigator.vibrate?.(25),Io(e)},300)}else tn=null,Io(e),Gr=0});we.addEventListener("pointermove",(t)=>{let e=Cn.get(t.pointerId);if(!e)return;let{x:n,y:i}=e;if(e.x=t.clientX,e.y=t.clientY,!e.moved&&Math.hypot(e.x-e.x0,e.y-e.y0)>(e.mouse?5:11)){e.moved=!0,clearTimeout(Ro);let a=!e.mouse&&t.timeStamp-e.t>300&&Cn.size===1;if((e.mouse&&e.button===0||a)&&!Jt&&!tn&&H.you>=0)tn={x0:e.x0,y0:e.y0}}if(Cn.size===2){let[a,o]=[...Cn.values()],l=Math.hypot(a.x-o.x,a.y-o.y),c=(a.x+o.x)/2,u=(a.y+o.y)/2;if(Gr)it.dist*=Gr/l,it.pan(c+(n-e.x)/2,u+(i-e.y)/2,c,u);Gr=l,a.moved=o.moved=!0;return}if(tn){Io(e);return}if(!e.moved)return;if(Co&&Jt){let a=it.ground(e.x,e.y-(e.mouse?0:46));Lh(a.x,a.y);return}let s=it.target.x,r=it.target.z;it.pan(n,i,e.x,e.y),kn={x:kn.x*0.6+(it.target.x-s)*0.4,y:kn.y*0.6+(it.target.z-r)*0.4}});var fp=(t)=>{let e=Cn.get(t.pointerId);if(!e)return;if(Cn.delete(t.pointerId),clearTimeout(Ro),Gr=0,tn){if(Math.hypot(e.x-tn.x0,e.y-tn.y0)>12)Yy(tn.x0,tn.y0,e.x,e.y);tn=null,Io(e);return}if(!e.moved&&t.type==="pointerup"&&!Cn.size)up(e.x,e.y);if(e.moved&&!Co)return;kn={x:0,y:0}};we.addEventListener("pointerup",fp);we.addEventListener("pointercancel",fp);we.addEventListener("contextmenu",(t)=>t.preventDefault());we.addEventListener("wheel",(t)=>{if(t.preventDefault(),yn==="game"){let e=it.ground(t.clientX,t.clientY);it.dist*=Math.exp(t.deltaY*0.0012),it.placeCamera();let n=it.ground(t.clientX,t.clientY);it.target.x+=e.x-n.x,it.target.z+=e.y-n.y}},{passive:!1});var Bn=new Set;window.addEventListener("keydown",(t)=>{if(t.target instanceof HTMLInputElement){if(t.key==="Enter"){let e=Vr.querySelector(".cta");if(e)Xr(e.dataset.a)}return}if(Bn.add(t.key.toLowerCase()),t.key==="Escape")Jt=null,Rn([])});window.addEventListener("keyup",(t)=>Bn.delete(t.key.toLowerCase()));window.addEventListener("blur",()=>Bn.clear());var wh=null,Nh=(t)=>t?.closest("[data-a]")?.dataset.a??"";document.addEventListener("pointerdown",(t)=>{if(Fo(),wh={a:Nh(t.target),x:t.clientX,y:t.clientY},!Qe.hidden&&!t.target.closest("#pop,#menuBtns"))Qe.hidden=!0});document.addEventListener("pointerup",(t)=>{let e=wh;if(wh=null,e?.a&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<14&&Nh(document.elementFromPoint(t.clientX,t.clientY))===e.a)Xr(e.a)});document.addEventListener("click",(t)=>{if(t.detail===0){let e=Nh(t.target);if(e)Xr(e)}});function Ao(t,e){let n=it.dist*(we.clientHeight<480?0.13:0.08);it.target.x=t+n,it.target.z=e+n}var Zy=0,Jy=0;function Xr(t){let[e,n]=t.split(":"),i=Number(n);switch(e){case"create":kr(Ho());break;case"join":kr(zn);break;case"open":kr(n);break;case"solo":ky();break;case"leave":Pe?.close(),Pe=null,zn="";try{history.replaceState(null,"",location.pathname)}catch{}lp(),rp();break;case"tv":open(`${location.pathname}?room=${zn}&watch=1`,"_blank");break;case"color":Pe?.send({t:"me",color:"next"});break;case"myteam":Pe?.send({t:"me",team:"next"});break;case"bot":case"team":case"kick":Pe?.send({t:e,i});break;case"bot+":Pe?.send({t:"bot+"});break;case"start":Pe?.send({t:"start"}),jf();break;case"again":Pe?.send({t:"again"});break;case"idle":{let s=[...H.units.values()].filter((r)=>Ci(r)&&r.t==="villager"&&r.anim===0);if(s.length){let r=s[Zy++%s.length];Rn([r.id]),Ao(r.x,r.y),$t("tap")}break}case"idleall":break;case"army":{let s=[...H.units.values()].filter((r)=>Ci(r)&&r.t!=="villager"&&r.t!=="scout");if(s.length){Rn(s.map((a)=>a.id));let r=s[0];if(Math.hypot(r.x-it.target.x,r.y-it.target.z)>it.dist*0.6)Ao(r.x,r.y);$t("tap")}break}case"tc":{let s=[...H.buildings.values()].filter((r)=>r.o===H.you&&r.t==="tc");if(s.length){let r=s[Jy++%s.length];Rn([],r.id),Ao(r.x,r.y),$t("tap")}break}case"bell":He({c:"bell"});break;case"none":Rn([]);break;case"retreat":He({c:"retreat",ids:[...We]}),$t("order");break;case"job":He({c:"job",ids:Xs().map((s)=>s.id),r:n}),$t("order");break;case"build":{let s=n,r=Xt[s];if(H.me.age<r.age)Ge(`${r.name} gibt es ab der ${Kn[r.age]}. Entwickle dein Rathaus weiter!`),$t("warn");else if(!os(r.cost))Ge(yh(r.cost)),$t("warn");else dp(s),$t("tap");break}case"place":$y();break;case"noplace":Jt=null,cs();break;case"train":{let s=n;if(!os(jt[s].cost))Ge(yh(jt[s].cost)),$t("warn");else He({c:"train",id:Ce,u:s}),$t("tap");break}case"auto":He({c:"auto",id:Ce,u:H.own.get(Ce)?.auto?null:n}),$t("tap");break;case"tech":{let s=pp(n);if(s&&H.me.age<s.age)Ge(`Dafür brauchst du die ${Kn[s.age]}`),$t("warn");else if(s&&!os(s.cost))Ge(yh(s.cost)),$t("warn");else He({c:"tech",id:Ce,k:n}),$t("tap");break}case"cancel":He({c:"cancel",id:Ce,i});break;case"rally":He({c:"rallyRes",id:Ce,r:H.own.get(Ce)?.rallyRes===n?null:n}),$t("tap");break;case"del":if(Hs)He({c:"del",id:Ce}),Hs=!1;else Hs=!0,cs(),setTimeout(()=>{Hs=!1},3000);break;case"goal":Dh=!0,qe("goal").innerHTML="";break;case"shouts":vo(Zs.map((s,r)=>`<button data-a="shout:${r}">${Xe(s)}</button>`).join(""),"shouts");break;case"shout":Pe?.send({t:"shout",i}),Qe.hidden=!0;break;case"menu":vo(`<button data-a="pause">${H.pause?"Weiterspielen":"Pause"}</button><button data-a="mute">${Kh()?"Ton einschalten":"Ton ausschalten"}</button><button data-a="full">Vollbild</button><button data-a="quality">Grafik: ${["einfach","mittel","hoch"][it.quality]}</button><button data-a="help">So geht’s</button>${H.you>=0?'<button class="red" data-a="resign">Aufgeben</button>':'<button class="red" data-a="leave">Beenden</button>'}`,"menu");break;case"pause":Pe?.send({t:"pause"}),Qe.hidden=!0;break;case"mute":jh(),Qe.hidden=!0;break;case"full":jf(),Qe.hidden=!0;break;case"quality":gp=!1,it.setQuality((it.quality+2)%3),Qe.hidden=!0,Xr("menu");break;case"help":vo('<div style="padding:4px 6px;line-height:1.35">Tippen: auswählen oder Befehl geben<br>Doppelt tippen: alle dieser Art<br>Halten und ziehen: Gruppe auswählen<br>Ziehen: Karte bewegen, zwei Finger: Zoom<br><br>Speerträger schlagen Ritter, Ritter schlagen Bogenschützen, Bogenschützen schlagen Speerträger. Katapulte brechen Gebäude.<br><br>Du gewinnst, wenn alle gegnerischen Rathäuser fallen oder dein Weihnachtsbaum 2½ Minuten steht.</div>',"help");break;case"resign":vo('<button data-a="none2">Weiterspielen</button><button class="red" data-a="resign2">Ja, aufgeben</button>',"resign");break;case"resign2":Qe.hidden=!0,He({c:"resign"});break;case"none2":Qe.hidden=!0;break}}var Kf="";function vo(t,e){if(!Qe.hidden&&Kf===e&&e!=="menu"){Qe.hidden=!0;return}Kf=e,Qe.innerHTML=t,Qe.hidden=!1}function jf(){if(!document.fullscreenElement&&matchMedia("(pointer: coarse)").matches)document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})}var os=(t,e=1)=>H.me.food>=(t.food??0)*e&&H.me.wood>=(t.wood??0)*e&&H.me.gold>=(t.gold??0)*e;function yh(t){let e=[];if(H.me.food<(t.food??0))e.push(`${t.food-H.me.food} Nahrung`);if(H.me.wood<(t.wood??0))e.push(`${t.wood-H.me.wood} Holz`);if(H.me.gold<(t.gold??0))e.push(`${t.gold-H.me.gold} Gold`);return`Es fehlen noch ${e.join(" und ")}`}var Ky=(t)=>`<span class="c">${t.food?`<i class="f ${H.me.food<t.food?"no":""}">${t.food}</i>`:""}${t.wood?`<i class="w ${H.me.wood<t.wood?"no":""}">${t.wood}</i>`:""}${t.gold?`<i class="g ${H.me.gold<t.gold?"no":""}">${t.gold}</i>`:""}</span>`,vh=(t,e,n,i,s,r="",a="")=>`<button class="cookie ${s?"off":""} ${a}" data-a="${t}"><img src="${xn[e]??""}" alt=""><span class="n">${n}</span>${i?Ky(i):r}</button>`;function pp(t){return dn[t].levels[t==="age"?H.me.age-1:H.me[t]]}var Qf='<button class="x" data-a="none" aria-label="Auswahl aufheben"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>',Th="",Eh="",Ah="";function cs(){let t="",e=Ih(),n=H.buildings.get(Ce);if(Jt){let s=Xt[Jt.t],r=Ph(Jt.t,Jt.x,Jt.y);t=`<div class="head"><div class="sp"><h3>${s.name} bauen</h3><p>${r?"Ziehe es an die richtige Stelle":"Hier ist kein Platz"}</p></div></div>
      <div class="confirm"><button class="plain" data-a="noplace">Abbrechen</button><button class="cta" data-a="place" ${r?"":"disabled"}>Hier bauen</button></div>`}else if(e.length){let s=new Map;for(let o of e)s.set(o.t,(s.get(o.t)??0)+1);let r=s.get("villager")??0,a=s.size===1?jt[e[0].t]:null;if(t=`<div class="head"><div class="who">${[...s].map(([o,l])=>`<span><img src="${xn[o]}" alt="${jt[o].name}">${l>1?`<b>${l}</b>`:""}</span>`).join("")}</div>
      <div class="sp"><h3>${a?a.name:"Truppe"}</h3><p>${r===e.length?"Tippe auf Bäume, Beeren oder Gold":a?a.info:`${e.length} Figuren`}</p></div>
      ${r<e.length?'<button class="txt" data-a="retreat">Rückzug</button>':""}${Qf}</div>`,r)t+=`<div class="row">${Xh.map((o)=>{let l=Xt[o],c=H.me.age<l.age;return vh("build:"+o,o,l.name,c?null:l.cost,c||!os(l.cost),c?`<span class="c">${Kn[l.age]}</span>`:"")}).join("")}</div>`}else if(n){let s=Xt[n.t],r=n.o===H.you,a=H.own.get(n.id);if(t=`<div class="head"><div class="who"><span><img src="${xn[n.t]}" alt=""></span></div><div class="sp"><h3>${s.name}${r?"":` von ${Xe(H.players[n.o].name)}`}</h3><p>${n.prog<1?`Im Bau: ${Math.floor(n.prog*100)} %`:a?.held?`${a.held} Dorfbewohner in Sicherheit`:s.info}</p></div>
      ${r&&(n.t!=="tc"||n.prog<1)?`<button class="txt" data-a="del">${Hs?"Wirklich?":n.prog<1?"Abbrechen":"Abreißen"}</button>`:""}${Qf}</div>`,r&&n.prog>=1){let o=a?.queue??[],l="";for(let u of s.trains??[]){let h=jt[u],d=H.me.age<h.age;l+=vh("train:"+u,u,h.name,h.cost,d||!os(h.cost))}for(let u of Object.keys(dn)){if(dn[u].at!==n.t)continue;let h=pp(u),d=[...H.own.values()].some((x)=>x.queue.some((y)=>y[0]===u));if(!h||d)continue;let f=u==="age"?Kn[H.me.age+1]:`${dn[u].name} ${H.me[u]+1}`;l+=vh("tech:"+u,u==="age"?"tc":u==="tools"?"villager":u==="weapons"?"spear":"knight",f,H.me.age<h.age?null:h.cost,H.me.age<h.age||!os(h.cost),`<span class="c">${Kn[h.age]}</span>`,u==="age"?"sel":"")}if(l)t+=`<div class="row">${l}</div>`;let c=s.trains?.[0];if(c||o.length){let u={age:"tc",tools:"villager",weapons:"spear",armor:"knight"};t+=`<div class="queue">${o.map((h,d)=>`<button data-a="cancel:${d}" aria-label="Abbrechen" style="--p:${d?0:h[1]}%"><img src="${xn[u[h[0]]??h[0]]}" alt=""></button>`).join("")}
          ${c?`<div class="seg">${n.t==="tc"?`Neue zu: ${["food","wood","gold"].map((h)=>`<button class="${a?.rallyRes===h?"on":""}" data-a="rally:${h}"><img src="${xn[h]}" alt="${h}"></button>`).join("")}`:""}<button class="${a?.auto?"on":""}" data-a="auto:${c}" aria-label="Endlos ausbilden"><svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4M3 11V9a2 2 0 012-2h16M7 21l-4-4 4-4M21 13v2a2 2 0 01-2 2H3"/></svg></button></div>`:""}</div>`}}}if(t===Th)return;Th=t;let i=yo.querySelector(".row")?.scrollLeft??0;if(yo.innerHTML=t,yo.hidden=!t,qe("bottom").classList.toggle("sel",!!t),hp++){let s=yo.querySelector(".row");if(s)s.scrollLeft=i}}function jy(){let t=H.me,e=H.you<0?H.players.map((o,l)=>`<span style="min-width:0;${H.stats[l]?.[1]?"":"opacity:.4"}"><i style="width:12px;height:12px;border-radius:50%;background:${mi[o.color]}"></i>${Xe(o.name)} ${H.stats[l]?.[2]??0}</span>`).join(""):`<span><img src="${xn.food}" alt="Nahrung">${t.food}</span><span><img src="${xn.wood}" alt="Holz">${t.wood}</span><span><img src="${xn.gold}" alt="Gold">${t.gold}</span><span class="${t.pop>=t.cap?"full":""}"><img src="${xn.villager}" alt="Einwohner">${t.pop}/${t.cap}</span>`;if(e!==Ah)qe("res").innerHTML=Ah=e;let n=0,i=0,s=0;for(let o of H.units.values())if(Ci(o)){if(o.t==="villager"){if(o.anim===0)n++;s++}else if(o.t!=="scout")i++}let r=H.wonder&&H.buildings.has(H.wonder.o)?"":"",a=H.you<0?"":`<button class="${n?"":"dim"}" data-a="idle" aria-label="Untätige Dorfbewohner"><img src="${xn.villager}" alt="">${n?`<i>${n}</i>`:""}</button>
    <button class="${i?"":"dim"}" data-a="army" aria-label="Armee auswählen"><img src="${xn.spear}" alt="">${i?`<i style="background:var(--icing)">${i}</i>`:""}</button>
    <button data-a="tc" aria-label="Zum Rathaus"><img src="${xn.tc}" alt=""></button>
    <button class="${t.bell?"on":""}" data-a="bell" aria-label="Alarmglocke: Dorfbewohner ins Rathaus"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg></button>${r}`;if(a!==Eh)qe("quick").innerHTML=Eh=a;cs(),Qy()}var Ws=new Set,Dh=!1,Rh=!1;function Qy(){let t=qe("goal"),e="";if(H.wonder){let n=[...H.buildings.values()].some((s)=>s.t==="wonder"&&s.o===H.wonder.o),i=Math.max(0,Math.ceil(Zr-(H.tick-H.wonder.tick)/hs));if(!n&&H.you>=0)H.wonder=null;else e=`${H.ally(H.wonder.o)?"Verteidigt euren Weihnachtsbaum":`Weihnachtsbaum von ${Xe(H.players[H.wonder.o].name)}`}: noch ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}else if(H.pause)e='Pause <button data-a="pause">Weiter</button>';else if(!Dh&&H.you>=0&&!Ri){let n=[...H.buildings.values()].filter((c)=>c.o===H.you),i=(c)=>n.some((u)=>u.t===c),s=0,r=0,a=0;for(let c of H.units.values())if(Ci(c)){if(c.t==="villager"){if(s++,!c.anim)r++}else if(c.t!=="scout")a++}if(a>=6)Rh=!0;let o=[[s>0&&r<3||Ws.has("work"),"Tippe auf einen Dorfbewohner und dann auf die roten Beeren. Halten und ziehen wählt mehrere aus."],[s>6||[...H.own.values()].some((c)=>c.queue.length>0)||Ws.has("train"),"Tippe auf dein Rathaus und bilde Dorfbewohner aus. Mehr Leute heißt mehr Vorräte."],[i("house"),"Wähle Dorfbewohner aus und baue ein Haus, sonst wird es zu eng."],[i("depot"),"Baue ein Lager direkt neben den Wald. Kurze Wege bringen viel mehr Holz."],[i("barracks")||i("range"),"Baue eine Kaserne für deine ersten Speerträger."],[H.me.age>1,"Sammle 400 Nahrung und entwickle im Rathaus die Ritterzeit."],[Rh,"Stelle eine Armee auf. Der Knopf mit dem Speer wählt alle Kämpfer aus."]];if(o[0][0])Ws.add("work");if(o[1][0])Ws.add("train");let l=o.find((c)=>!c[0]);if(l)e=`<span>${l[1]}</span><button data-a="goal">Aus</button>`}if(t.dataset.h!==e)t.dataset.h=e,t.innerHTML=e,qs.classList.toggle("with-goal",!!e)}var Hr=qe("mini"),Ee=Hr.getContext("2d");function tv(){let t=H.size,e=it.u.uFogOn.value<0.5;if(Hr.width!==t*2)Hr.width=Hr.height=t*2;let n=Ee.createImageData(t,t),i=n.data;for(let s=0;s<t*t;s++){let r=e||H.explored[s],a=e||H.vis[s],o=H.nodeAt.get(s),l=214,c=226,u=243;if(H.terrain[s]==="1")l=120,c=180,u=215;else if(o)if(o.t===0)l=48,c=105,u=72;else if(o.t===1)l=226,c=50,u=70;else l=250,c=190,u=40;let h=r?a?1:0.6:0;i[s*4]=r?l*h:14,i[s*4+1]=r?c*h:26,i[s*4+2]=r?u*h:52,i[s*4+3]=255}ev(n).then((s)=>{Ee.imageSmoothingEnabled=!1,Ee.drawImage(s,0,0,t*2,t*2);for(let l of H.buildings.values()){Ee.fillStyle=mi[H.players[l.o].color];let c=l.t==="farm"?0:1;Ee.fillRect(l.tx*2-c,l.ty*2-c,l.size*2+c*2,l.size*2+c*2)}for(let l of H.units.values())Ee.fillStyle=mi[H.players[l.o].color],Ee.fillRect(l.x*2-1.5,l.y*2-1.5,3,3);for(let l of H.gifts.values())Ee.fillStyle="#fff",Ee.fillRect(l.x*2-3,l.y*2-3,6,6),Ee.fillStyle="#e0183a",Ee.fillRect(l.x*2-2,l.y*2-2,4,4);zr=zr.filter((l)=>it.time-l.t<4);for(let l of zr)Ee.strokeStyle=l.color,Ee.lineWidth=2.5,Ee.beginPath(),Ee.arc(l.x*2,l.y*2,(it.time-l.t)%1*24+2,0,7),Ee.stroke();let{clientWidth:r,clientHeight:a}=we,o=[[0,0],[r,0],[r,a],[0,a]].map(([l,c])=>it.ground(l,c));Ee.strokeStyle="#fff",Ee.lineWidth=2,Ee.beginPath(),o.forEach((l,c)=>c?Ee.lineTo(l.x*2,l.y*2):Ee.moveTo(l.x*2,l.y*2)),Ee.closePath(),Ee.stroke()})}var ev=(t)=>createImageBitmap(t),mp=(t)=>{let e=qe("mapWrap").getBoundingClientRect(),n=t.clientX-e.left-e.width/2,i=t.clientY-e.top-e.height/2,s=Hr.clientWidth,r=Math.SQRT1_2,a=(n*r+i*r)/s+0.5,o=(-n*r+i*r)/s+0.5;if(a>-0.1&&o>-0.1&&a<1.1&&o<1.1)it.target.x=a*H.size,it.target.z=o*H.size};qe("mapWrap").addEventListener("pointerdown",(t)=>{qe("mapWrap").setPointerCapture(t.pointerId),mp(t)});qe("mapWrap").addEventListener("pointermove",(t)=>{if(t.buttons)mp(t)});var tp=performance.now(),ep=0,np=0,ip=0,bh=0,bo=0,gp=!0,Mh=0,Gs={x:0,y:0};function nv(t,e,n){let i=Math.min(1,(e-t.at)/115);t.x=t.sx+(t.tx-t.sx)*i,t.y=t.sy+(t.ty-t.sy)*i;let s=t.tdir-t.dir;s=Math.atan2(Math.sin(s),Math.cos(s)),t.dir+=s*Math.min(1,n*12);let r=t.anim===1;if(t.walk+=((r?1:0)-t.walk)*Math.min(1,n*10),r)t.phase+=n*jt[t.t].speed*(t.t==="knight"||t.t==="scout"?4.2:5.6);let a=-1,o=e/1000+t.id*0.37;if(t.anim>=2){let c=t.anim===6?jt[t.t].cd:t.anim===3?1.3:1.05,u=o%c/c;if(t.anim===3)a=0.75+Math.sin(u*6.28)*0.25;else{a=u<0.68?1-u/0.68:Math.min(1,(u-0.68)/0.12);let h=Math.floor(o/c+0.2);if(h!==t.beat){t.beat=h;let d=t.x+Math.cos(t.dir)*0.6,f=t.y+Math.sin(t.dir)*0.6;if(t.anim===2)it.burst(d,f,2,[0.72,0.5,0.3],0.7,0.5),as("chop",d,f);else if(t.anim===4)it.burst(d,f,2,[1,0.8,0.25],0.7,0.4),as("mine",d,f);else if(t.anim===5)it.burst(d,f,2,[0.85,0.8,0.72],0.6,0.4),as("build",d,f);else if(!jt[t.t].projectile)it.burst(d,f,2,[1,0.95,0.8],0.8,0.6),as("sword",d,f),Vs={x:d,y:f,t:it.time}}}}let l=t.anim===2?1:t.anim===4?2:t.anim===5?3:t.anim===3?4:0;it.unit(t.t,t.x,t.y,t.dir,H.players[t.o].color,t.phase,t.walk,a,l+8*(t.anim===1||t.anim===0?t.carry:0))}function xp(t){requestAnimationFrame(xp);let e=(t-tp)/1000,n=Math.min(0.1,e);if(tp=t,_p(t,n),gp&&yn==="game"&&!document.hidden&&e<0.5){if(bh+=e,bo++,bo>=90){if(bh/bo>0.03571428571428571&&it.quality>0)it.setQuality(it.quality-1);bh=bo=0}}}function _p(t,e){if(!H.size)return;let n=it.target;if(_n){let s=H.starts[0],r=t/14000;if(n.x=s.x+Math.cos(r)*3.5+(we.clientWidth>700?-4:0),n.z=s.y+Math.sin(r)*3.5+(we.clientWidth>700?4:we.clientHeight>we.clientWidth?5:0),we.clientWidth<=700)n.x+=5}else if(H.you<0&&yn==="game"){if(t-Mh>7000)if(Mh=t,it.time-Vs.t<5)Gs.x=Vs.x,Gs.y=Vs.y;else{let s=[...H.buildings.values()].filter((a)=>a.t==="tc"),r=s[Math.random()*s.length|0];if(r)Gs.x=r.x,Gs.y=r.y}if(!Cn.size)n.x+=(Gs.x-n.x)*e*0.9,n.z+=(Gs.y-n.z)*e*0.9;else Mh=t}else if(!Cn.size){if(Math.abs(kn.x)+Math.abs(kn.y)>0.002){n.x+=kn.x,n.z+=kn.y;let a=Math.pow(0.02,e);kn.x*=a,kn.y*=a}let s=(Bn.has("arrowright")||Bn.has("d")?1:0)-(Bn.has("arrowleft")||Bn.has("a")?1:0),r=(Bn.has("arrowdown")||Bn.has("s")?1:0)-(Bn.has("arrowup")||Bn.has("w")?1:0);if(s||r){let a=it.dist*e*0.8;n.x+=(s+r)*a,n.z+=(r-s)*a}}if(t-ep>200){if(ep=t,!H.all)H.look()}it.updateFog(H.vis,H.explored,e,H.all||it.u.uFogOn.value<0.5),it.beginFrame();for(let s of H.units.values()){nv(s,t,e);let r=We.has(s.id);if(r)it.ring(s.x,s.y,s.t==="catapult"?0.8:s.t==="knight"||s.t==="scout"?0.62:0.42,"#ffffff");if(!_n&&(r||s.hurt&&t-s.hurt<4000)&&s.hp<100)it.bar(s.x,s.t==="knight"||s.t==="scout"?2.1:1.65,s.y,0.9,s.hp/100,H.ally(s.o)?0:1)}for(let s of H.buildings.values()){if(it.building(s.t,s.age,s.tx,s.ty,H.players[s.o].color,s.prog),s.id===Ce)it.ring(s.x,s.y,s.size*0.74,s.o===H.you?"#ffffff":"#ff8a7a");if(!_n&&s.prog<1)it.bar(s.x,2.6,s.y,1.6,s.prog,2);else if(!_n&&s.hp<100&&(s.id===Ce||s.hurt&&t-s.hurt<6000))it.bar(s.x,s.t==="tc"?4.6:2.8,s.y,2,s.hp/100,H.ally(s.o)?0:1);if(s.prog>=1&&Math.hypot(s.x-n.x,s.y-n.z)<it.dist){let r=it.height(s.x,s.y);if(s.t==="house"&&Math.random()<e*1.6)it.smoke(s.x-0.35,r+2.05,s.y+0.18);if(s.t==="tc"&&Math.random()<e*2.2)it.smoke(s.x-1,r+3.1,s.y-0.35);if(s.t==="smithy"&&Math.random()<e*3)it.smoke(s.x-0.45,r+2,s.y-0.5,!0);if(s.t==="workshop"&&Math.random()<e*1.6)it.smoke(s.x-0.9,r+2.5,s.y-0.7,!0);if(s.hp<55&&s.t!=="farm"&&Math.random()<e*9)it.puff(s.x+(Math.random()-0.5)*s.size*0.6,r+1.1,s.y+(Math.random()-0.5)*s.size*0.6,{vy:1.3,max:0.7,size:0.32,grow:-0.2,r:1,g:0.5+Math.random()*0.3,b:0.12,a:0.9})}}for(let s of H.gifts.values())it.present(s.x,s.y,s.id);let i=H.own.get(Ce);if(i?.rally){let[s,r]=i.rally;it.ring(s,r,0.35+Math.sin(it.time*5)*0.06,"#ffd05a")}Eo=Eo.filter((s)=>it.time-s.t<0.55);for(let s of Eo)it.ring(s.x,s.y,0.75-(it.time-s.t)*1.1,s.color);if(Jt){let s=Xt[Jt.t].size;for(let r=0;r<s;r++)for(let a=0;a<s;a++)it.tile(Jt.x+a+0.5,Jt.y+r+0.5,H.tileFree(Jt.x+a,Jt.y+r)?"#7be08a":"#ff4a3d");it.building(Jt.t,H.me.age,Jt.x,Jt.y,H.players[H.you].color,1)}if(it.render(e),yn==="game"&&!qs.hidden){if(t-np>220)np=t,jy();if(t-ip>330)ip=t,tv()}}new ResizeObserver(()=>{it.resize(),it.placeCamera()}).observe(we);we.addEventListener("webglcontextlost",(t)=>{t.preventDefault(),location.reload()});async function iv(){if(matchMedia("(pointer: coarse)").matches)it.setQuality(1);else it.resize();try{di=location.protocol.startsWith("http")&&(await fetch("/health",{signal:AbortSignal.timeout(2500)})).ok}catch{di=!1}if(lp(),di&&Po)kr(zn||Ho(),!0);else if(di&&zn&&ls)kr(zn);else rp();requestAnimationFrame(xp)}iv();Object.assign(window,{wr:{S:H,scene:it,sel:We,select:Rn,act:Xr,tap:up,step:_p,send:He,get link(){return Pe},get mode(){return yn}}});
