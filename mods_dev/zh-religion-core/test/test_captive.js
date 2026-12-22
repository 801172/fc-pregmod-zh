const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=path.join(process.cwd(),"plugin");
let rollQ=[];const sb={console,V:{week:120,cash:500000,rep:800,slaves:new Map(),arcologies:[{prosperity:40}],arcologyUpgrade:{}},App:{}};
sb.App.UI={DOM:{appendNewElement:()=>{},link:(l,f)=>({l,f})},reload:()=>{}};
sb.DocumentFragment=function(){this.append=()=>{}};
sb.document={createElement:()=>({append(){}})};
sb.getPronouns=()=>({He:"她"});
sb.ReligionText=(id)=>"["+id+"]";
sb.random=(a,b)=>(rollQ.length?rollQ.shift():50);
sb.clone=(o)=>JSON.parse(JSON.stringify(o));
sb.window={clone:sb.clone};
let pool=[];
sb.addSlave=(s)=>{pool.push(s);};
sb.Fetish={MINDBROKEN:"mindbroken"};
vm.createContext(sb);
for(const f of ["slavePiety.js","canonization.js","raceProfile.js","invasions.js","captiveTrade.js"])
  vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),sb,{filename:f});
const R=sb.App.Religion;
function ok(l,c,e){console.log((c?"✓ ":"✗ ")+l+(e?"  "+e:""));if(!c)process.exitCode=1;}
const mkS=(id,name)=>Object.assign({ID:id,slaveName:name,health:100,devotion:40,trust:40,fear:20,womb:1},{celestialType:"human"});

console.log("\n=== 1 两族都抓人 ===");
ok("恶魔的破坏表里有 capture",R.INV_DAMAGE.demon.capture===1,String(R.INV_DAMAGE.demon.capture));
ok("堕天使抓 2 人",R.INV_DAMAGE.fallen.capture===2);
const s1=mkS(11,"甲");
const e1=R.registerCapture(s1,"demon","broken");
ok("地狱俘虏入册",!!e1 && e1.origin==="demon",e1.origin);
ok("状态是心智破碎",e1.state==="broken");
ok("册里 1 人",R.captivesOf().length===1);
const s2=mkS(12,"乙");
R.registerCapture(s2,"fallen","modified");
ok("堕落神域俘虏入册",R.captivesOf("fallen").length===1);

console.log("\n=== 2 赎回 ===");
const c1=R.captivesOf("demon")[0];
ok("赎回价按状态",R.ransomCost(c1)===18000,String(R.ransomCost(c1)));
const p0=sb.V.cash;
const rr=R.ransomCaptive(c1);
ok("赎回成功",rr.ok===true,rr.msg);
ok("钱扣了",sb.V.cash===p0-18000,String(sb.V.cash));
ok("人进池",pool.length===1);
ok("册里少一个",R.captivesOf().length===1,String(R.captivesOf().length));
ok("心智破碎的人成了 mindbroken",pool[0].fetish==="mindbroken",String(pool[0].fetish));
ok("忠诚被磨掉",pool[0].devotion===0,String(pool[0].devotion));

console.log("\n=== 3 二手市场：三套身世 ===");
sb.V.week=121;
const offers=R.meatOffers();
ok("货架有货（堕天使那边的人）",offers.length===1,String(offers.length));
ok("每周固定（同周再取一样）",R.meatOffers().length===offers.length);
const st=offers[0].state;
ok("状态是三选一",["broken","modified","intact"].includes(st),st);
const p1=sb.V.cash;
const buy=R.buyMeatToy(offers[0]);
ok("买下成功",buy.ok===true,buy.msg);
ok("钱扣 4.2 万（改造档）",sb.V.cash===p1-R.ransomCost({state:st}),String(p1-sb.V.cash));
ok("身世文本按状态",buy.msg.includes("meat.story."),buy.msg);
ok("池里多一个",pool.length===2,String(pool.length));
ok("改造的人有标记",pool[1]._relModified===true||pool[1]._relLucky===true,JSON.stringify({m:pool[1]._relModified,l:pool[1]._relLucky}));

console.log("\n=== 4 攻打老巢 ===");
sb.V.week=122;
const s3=mkS(13,"丙");R.registerCapture(s3,"demon","broken");
const s4=mkS(14,"丁");R.registerCapture(s4,"demon","modified");
rollQ=[1];
const raid=R.raidLair("hell");
ok("打进去了",raid.won===true,String(raid.won));
ok("带回来 2 人",raid.freed.length===2,String(raid.freed.length));
ok("有战利品",raid.loot>0,String(raid.loot));
ok("文本有折磨口径",raid.msg.includes("raid.torture.hell"),raid.msg.slice(0,40));
const states=raid.freed.map(f=>f.state);
console.log("  两人状态："+states.join("、"));
ok("状态用 broken/modified/intact",states.every(x=>["broken","modified","intact"].includes(x)));
rollQ=[99];
const fail=R.raidLair("fallen");
ok("打不进去",fail.won===false,String(fail.won));
ok("失败有损失",fail.lost===2,String(fail.lost));
ok("失败有文本",fail.msg.includes("raid.fail"),fail.msg);

console.log("\n=== 5 面板 ===");
let okP=true;try{R.captivePanel();}catch(e){okP=false;console.log("  "+e.message);}
ok("captivePanel 可渲染",okP);

console.log("\n=== 6 三族来源与状态概率 ===");
ok("天使抓的算天国来源", R.originFromEnemy("angel")==="heaven");
ok("恶魔抓的算地狱", R.originFromEnemy("demon")==="demon");
ok("堕天使抓的算堕落", R.originFromEnemy("fallen")==="fallen");
ok("来源表含天国", R.CAPTIVE_ORIGIN.heaven==="天国");
ok("攻打老巢掷骰统一 60/30/10：60 → 破碎", R.rollCaptiveState("fallen", 60)==="broken");
ok("攻打老巢掷骰统一 60/30/10：70 → 改造", R.rollCaptiveState("hell", 70)==="modified");
ok("攻打老巢掷骰统一 60/30/10：99 → 完好", R.rollCaptiveState("heaven", 99)==="intact");
ok("入侵抓人按族定档：地狱→破碎", R.captiveStateOnCapture("demon")==="broken");
ok("入侵抓人按族定档：堕落→改造", R.captiveStateOnCapture("fallen")==="modified");
ok("入侵抓人按族定档：天国→完好", R.captiveStateOnCapture("heaven")==="intact");
const sDef=R.registerCapture(mkS(22,"默档"),"demon");
ok("registerCapture 没传状态时按族定档", sDef && sDef.state==="broken", sDef && sDef.state);
const sH=mkS(21,"天俘");R.registerCapture(sH,"angel","broken");
const cH=R.captivesOf("heaven")[0];
ok("天使俘虏入天国册", !!cH && cH.origin==="heaven", cH && cH.origin);
const rrH=R.ransomCaptive(cH);
ok("天国赎回走 ransom.heaven 文本", rrH.ok===true && rrH.msg.includes("ransom.heaven."), rrH.msg);

console.log("\n完成。");
