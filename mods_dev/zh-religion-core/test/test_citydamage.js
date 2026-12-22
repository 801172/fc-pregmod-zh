const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=path.join(__dirname,"..","plugin");
const mkSlave=(id,extra)=>Object.assign({ID:id,slaveName:"S"+id,health:100,fear:0,devotion:40,trust:40,womb:1},extra);
const sb={console,V:{week:50,cash:1000000,rep:1000,slaves:new Map(),arcologies:[{prosperity:40}],arcologyUpgrade:{}},App:{}};
sb.App.UI={DOM:{appendNewElement:()=>{},link:(l,f)=>({l,f})},reload:()=>{}};
sb.DocumentFragment=function(){this.append=()=>{}};
sb.document={createElement:()=>({append(){}})};
sb.getPronouns=()=>({He:"她"});
sb.ReligionText=(id)=>"["+id+"]";
let rollQ=[];sb.random=(a,b)=>(rollQ.length?rollQ.shift():50);
let removed=[];sb.removeSlave=(s)=>{removed.push(s.slaveName||s.ID);};
vm.createContext(sb);
for(const f of ["slavePiety.js","canonization.js","raceProfile.js","invasions.js"])
  vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),sb,{filename:f});
const R=sb.App.Religion;
function ok(l,c,e){console.log((c?"✓ ":"✗ ")+l+(e?"  "+e:""));if(!c)process.exitCode=1;}
const add=(id,t)=>{const s=mkSlave(id,t);sb.V.slaves.set(id,s);return s;};
const d1=add(1,{celestialType:"demon",demonOrigin:"born"});
const d2=add(2,{celestialType:"demon",demonOrigin:"made"});
const a1=add(3,{celestialType:"angel",angelTruth:1});
const f1=add(4,{celestialType:"angel",angelTruth:2});
const h1=add(5,{celestialType:"human"});

console.log("\n=== 破坏参数差异 ===");
const T=R.INV_DAMAGE;
ok("恶魔最狠（繁荣 −3）",T.demon.prosperity===3,String(T.demon.prosperity));
ok("天使只杀恶魔族",T.angel.demonOnly===true);
ok("魅魔不杀人、只用到半死（无 killPct）",!T.succubus.killPct);
ok("魅魔有受孕",T.succubus.bredChance===0.30);
ok("堕天使抓走 2 人",T.fallen.capture===2,String(T.fallen.capture));
ok("堕落不掉天国好感、天使加 +3",T.angel.heavenRep===3&&!T.fallen.heavenRep);
ok("四条路线破坏各不相同",new Set([T.demon,T.succubus,T.fallen,T.angel].map(x=>x.prosperity+"/"+x.cashPct)).size===4);

console.log("\n=== 天使战败：只杀恶魔 + 弥撒 ===");
rollQ=[1,1,1,1,1,1];
sb.V.cash=1000000;sb.V.rep=1000;sb.V.arcologies[0].prosperity=40;removed=[];
R.ensureV().piety=50;R.ensureV().blood=20;
const ra=R.applyDefeat("angel");
console.log("  "+ra.lines.join("｜"));
ok("杀了恶魔族（2 个都是恶魔）",ra.killed>=1,String(ra.killed));
ok("天使与人类没事",!removed.includes("S3")&&!removed.includes("S5"),removed.join(","));
ok("敬虔 +10",R.ensureV().piety===60,String(R.ensureV().piety));
ok("血腥反而降 5",R.ensureV().blood===15,String(R.ensureV().blood));
ok("繁荣 −2",sb.V.arcologies[0].prosperity===38,String(sb.V.arcologies[0].prosperity));

console.log("\n=== 魅魔战败：色到半死、不杀 ===");
rollQ=[60,1,60,1,60,1,60,1,60,1];
removed=[];const rs=R.applyDefeat("succubus");
console.log("  "+rs.lines.join("｜"));
ok("一个没死",rs.killed===0,String(rs.killed));
ok("健康被磨掉 18",a1.health<=82,String(a1.health));
ok("变态度涨 20",R.ensureV().kink>=20,String(R.ensureV().kink));
ok("有受孕的",rs.bred>=1,String(rs.bred));
ok("忠诚涨、信任掉",a1.devotion>=46&&a1.trust<=28,a1.devotion+"/"+a1.trust);

console.log("\n=== 恶魔战败：极致嗜血 ===");
rollQ=[1,1,1,1,1,1];
removed=[];const rd=R.applyDefeat("demon");
console.log("  "+rd.lines.join("｜"));
ok("真有人死",rd.killed>=1,String(rd.killed));
ok("血腥 +25",R.ensureV().blood>=35,String(R.ensureV().blood));
ok("繁荣再 −3（38→37→34）",sb.V.arcologies[0].prosperity===34,String(sb.V.arcologies[0].prosperity));
ok("现金掉 12%",sb.V.cash<900000,String(sb.V.cash));

console.log("\n=== 堕天使战败：玩弄后抓走 ===");
removed=[];const rf=R.applyDefeat("fallen");
console.log("  "+rf.lines.join("｜"));
ok("抓走 2 人",rf.captured===2,String(rf.captured));
const capBefore = (R.ensureV().realmCaptives||[]).length;
ok("名册里多了 2 人",(R.ensureV().realmCaptives||[]).length>=2,String((R.ensureV().realmCaptives||[]).length));
ok("变态度 +15",R.ensureV().kink>=35,String(R.ensureV().kink));

console.log("\n=== 魅魔也是敌人 ===");
ok("魅魔在敌人表里",!!R.INV_ENEMY.succubus&&R.INV_ENEMY.succubus.cn==="魅魔");
ok("魅魔比恶魔略弱",R.INV_ENEMY.succubus.power<R.INV_ENEMY.demon.power);
ok("掷 10 出魅魔",R.invasionEnemy(10)==="succubus");
console.log("\n完成。");
