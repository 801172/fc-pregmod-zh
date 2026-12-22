const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=path.join(process.cwd(),"plugin");
let rollQ=[];
const sb={console,V:{week:200,cash:999999,rep:500,slaves:new Map(),arcologies:[{prosperity:30}],arcologyUpgrade:{}},App:{}};
sb.App.UI={DOM:{appendNewElement:()=>{},link:(l,f)=>({l,f})},reload:()=>{}};
sb.DocumentFragment=function(){this.append=()=>{}};
sb.document={createElement:()=>({append(){}})};
sb.getPronouns=()=>({He:"她",his:"她的",he:"她"});
sb.ReligionText=(id)=>"["+id+"]";
sb.random=(a,b)=>(rollQ.length?rollQ.shift():50);
sb.clone=(o)=>JSON.parse(JSON.stringify(o));
sb.window={clone:sb.clone};
sb.cashFormat=(n)=>String(n);
sb.addSlave=(s)=>{ sb.V.slaves.set(s.ID,s); };
sb.makeRealmSlave=(realm)=>({ID:900+Math.floor(Math.random()*1000),slaveName:"新来的"+realm,assignment:"rest",celestialType:realm==="heaven"?"angel":"demon",angelTruth:realm==="heaven"?1:2,demonOrigin:"born"});
vm.createContext(sb);
for(const f of ["slavePiety.js","canonization.js","raceProfile.js","realmWorks.js","celestialCombat.js","invasions.js","captiveTrade.js","realmShop.js"])
  vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),sb,{filename:f});
const R=sb.App.Religion;
R.makeRealmSlave = sb.makeRealmSlave;
function ok(l,c,e){console.log((c?"✓ ":"✗ ")+l+(e?"  "+e:""));if(!c)process.exitCode=1;}

console.log("\n=== 1 攻打老巢真的把人带回来 ===");
sb.V.week=200;
const cap={ID:77,slaveName:"被俘甲",health:100};
R.registerCapture(cap,"demon","broken");
sb.addSlave = (s)=>{ sb.V.slaves.set(s.ID,s); };
sb.V.slaves.delete(77);
rollQ=[1];
const rr=R.raidLair("hell");
ok("打进去了", rr.won===true);
ok("带回来", rr.freed.length>=1, String(rr.freed.length));
ok("进了奴隶池", Array.from(sb.V.slaves.values()).some(s=>s.slaveName==="被俘甲"), String(Array.from(sb.V.slaves.values()).map(s=>s.slaveName)));
ok("名册里划掉", R.captivesOf("demon").length===0, String(R.captivesOf("demon").length));
ok("打赢解锁地狱前哨站", R.outpostUnlocked("hell")===true);

console.log("\n=== 2 克制关系 ===");
const wc1=R.warCounter("heaven","demon");
ok("天使克恶魔 +15%", wc1.edge===0.15, wc1.label);
const wc2=R.warCounter("hell","angel");
ok("恶魔被天使克 −15%", wc2.edge===-0.15, wc2.label);
const wc3=R.warCounter("hell","fallen");
ok("恶魔克堕天使 +15%", wc3.edge===0.15, wc3.label);

console.log("\n=== 3 前哨站建造与产出 ===");
const b=R.buildOutpost("hell");
ok("建前哨站成功", b.ok===true, b.msg);
ok("已建成", R.outpostState().hell.built===true);
sb.V.week=205;
const t=R.outpostTick();
ok("到期送来一名", t.produced.length===1, JSON.stringify(t.produced));
ok("奴隶池多一人", sb.V.slaves.size>=2, String(sb.V.slaves.size));


console.log("\n=== 4 前哨站被不定时反攻 ===");
sb.V.week=206;
rollQ=[5];
const raid1=R.maybeOutpostRaid();
ok("反攻出现了", !!raid1 && raid1.realm==="hell", JSON.stringify(raid1));
ok("来的是克制我族的兵种（天使）", !!raid1 && raid1.enemy==="angel", raid1 && raid1.enemy);
const cashBefore=sb.V.cash;
rollQ=[1];
const winRaid=R.resolveOutpostRaid();
ok("迎战守住", winRaid.ok===true && winRaid.won===true, winRaid.msg);
ok("守赢有奖励（现金+）", sb.V.cash>cashBefore, String(sb.V.cash-cashBefore));
ok("前哨站还在", R.outpostState().hell.built===true);
sb.V.week=220;
rollQ=[5];
const raid2=R.maybeOutpostRaid();
ok("反攻又来", !!raid2, JSON.stringify(raid2));
rollQ=[100];
const loseRaid=R.resolveOutpostRaid();
ok("守输", loseRaid.ok===true && loseRaid.won===false, loseRaid.msg);
ok("前哨站被毁", R.outpostState().hell.built===false, String(R.outpostState().hell.built));
ok("有奴隶被俘走", R.captivesOf().length>=1, String(R.captivesOf().length));

console.log("\n完成。");
