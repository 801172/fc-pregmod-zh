const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=path.join(process.cwd(),"plugin");
const sb={console,V:{week:100,cash:2000000,rep:800,slaves:new Map(),arcologies:[{prosperity:40}],arcologyUpgrade:{}},App:{}};
sb.App.UI={DOM:{appendNewElement:()=>{},link:(l,f)=>({l,f})},reload:()=>{}};
sb.DocumentFragment=function(){this.append=()=>{}};
sb.document={createElement:()=>({append(){}})};
sb.getPronouns=()=>({He:"她",his:"她的",her:"她",him:"她"});
sb.ReligionText=(id)=>"["+id+"]";
sb.random=(a,b)=>50;
sb.Fetish={MINDBROKEN:"mindbroken",NONE:"none"};
sb.clone=(o)=>JSON.parse(JSON.stringify(o));sb.window={clone:sb.clone};
sb.addSlave=()=>{};
vm.createContext(sb);
for(const f of ["slavePiety.js","canonization.js","raceProfile.js","realms.js","realmWorks.js","invasions.js","captiveTrade.js","blackMarketTech.js"])
  vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),sb,{filename:f});
const R=sb.App.Religion;
function ok(l,c,e){console.log((c?"✓ ":"✗ ")+l+(e?"  "+e:""));if(!c)process.exitCode=1;}

console.log("\n=== 1 市场改名 ===");
ok("市场叫「堕落神域·余肉市」",R.MEAT_MARKET_NAME==="堕落神域·余肉市",R.MEAT_MARKET_NAME);

console.log("\n=== 2 黑市科技：很贵 + 新设施 ===");
ok("科技 78 万",R.BLACK.tech===780000,String(R.BLACK.tech));
ok("一开始没设施",R.blackState().tech===false);
ok("没设施时不能送人",R.admitRecovery(null).ok===false);
sb.V.cash=2000000;
const b1=R.buyBlackTech();
ok("买下成功",b1.ok===true,b1.msg);
ok("扣了 78 万",sb.V.cash===2000000-780000,String(sb.V.cash));
ok("主城升级里有设施",R.ensureV().facilities.mindClinic===1,String(R.ensureV().facilities.mindClinic));
ok("再买一次被拒",R.buyBlackTech().ok===false);

console.log("\n=== 3 天国魔法：加速 ===");
ok("没魔法时 8 周",R.recoverWeeks()===8,String(R.recoverWeeks()));
const b2=R.buyHeavenMagic();
ok("魔法买下",b2.ok===true,b2.msg);
ok("设施升到 2 级",R.ensureV().facilities.mindClinic===2);
ok("治疗后 3 周",R.recoverWeeks()===3,String(R.recoverWeeks()));
ok("魔法 36 万",R.BLACK.magic===360000);

console.log("\n=== 4 40 周任务 + 打折 ===");
const st=R.blackState();
sb.V.week=st.since+39;
ok("39 周时还没任务",R.blackQuestReady()===false);
sb.V.week=st.since+40;
ok("40 周任务来了",R.blackQuestReady()===true);
const q=R.doBlackQuest();
ok("做完任务",q.ok===true,q.msg);
ok("折扣 0.5",R.blackPrice("tech")===390000,String(R.blackPrice("tech")));
ok("任务只一次",R.doBlackQuest().ok===false);

console.log("\n=== 5 送治 + 每周汇报事件 ===");
const s1={ID:1,slaveName:"甲",devotion:10,trust:5,fear:80,fetish:"mindbroken",_relBroken:true,_relBreakCause:"hell"};
sb.V.slaves.set(1,s1);
ok("她确实是心智破碎",R.mindBroken(s1)===true);
const adm=R.admitRecovery(s1);
ok("送进去了",adm.ok===true,adm.msg);
ok("排期 3 周（魔法档）",adm.weeks===3,String(adm.weeks));
ok("原因带出来",adm.cause==="hell",adm.cause);
sb.V.week=st.patients[0].startWeek+2;
let lines=R.recoverTick();
ok("2 周时没好",lines.length===0,String(lines.length));
sb.V.week=st.patients[0].startWeek+3;
lines=R.recoverTick();
ok("3 周治好了",lines.length===1,lines.join("|"));
ok("事件文本按原因（hell）",lines[0].includes("recover.event.hell"),lines[0]);
ok("fetish 恢复",s1.fetish==="none",s1.fetish);
ok("不再算破碎",R.mindBroken(s1)===false);
ok("忠诚 +20 / 信任 +20 / 恐惧 −10",s1.devotion===30&&s1.trust===25&&s1.fear===70,s1.devotion+"/"+s1.trust+"/"+s1.fear);
ok("周报里留了这条",R.ensureV().recoverReports.length===1);

console.log("\n=== 6 面板 ===");
let okP=true;try{R.blackMarketPage();}catch(e){okP=false;console.log("  "+e.message);}
ok("blackMarketPage 可渲染",okP);

console.log("\n=== 7 城市升级里的新设施 ===");
sb.cashFormat=(n)=>String(n);
sb.App.Religion.buyWork=()=>({ok:true,msg:""});
sb.V.arcologies[0].prosperity=40;
sb.V.cash=2000000;
sb.V.week=500;
const stR=R.blackState(); stR.tech=false; stR.magic=false;
R.ensureV().facilities={};
const b3=R.buyBlackTech();
ok("买科技进城市升级",R.ensureV().facilities.mindClinic===1);
ok("建成加繁荣 +2",sb.V.arcologies[0].prosperity===42,String(sb.V.arcologies[0].prosperity));
const b4=R.buyHeavenMagic();
ok("升级再加繁荣 +1",sb.V.arcologies[0].prosperity===43,String(sb.V.arcologies[0].prosperity));
let pageHtml="";
try{ R.worksPage(); pageHtml="ok"; }catch(e){ pageHtml="ERR:"+e.message; }
ok("圣所工程页能渲染（含黑市设施一节）",pageHtml==="ok",pageHtml);

console.log("\n=== 8 40 周任务会在周报里来一次 ===");
const st2=R.blackState(); st2.questDone=false; st2.noticed=false;
sb.V.week=st2.since+40;
const n1=R.blackQuestNotice();
ok("到期那周给一条提示",typeof n1==="string"&&n1.includes("black.notice"),n1);
const n2=R.blackQuestNotice();
ok("只提示一次",n2==="",n2);


console.log("\n=== 9 修复所也收被改造的人（治回完好）===");
sb.V.week=600;
const s2={ID:2,slaveName:"乙",devotion:20,trust:30,fear:20,_relModified:true};
sb.V.slaves.set(2,s2);
ok("被改造算在可救治里",R.mindDamaged(s2)===true);
ok("不是心智破碎",R.mindBroken(s2)===false);
const st3=R.blackState(); st3.tech=true; st3.magic=true; st3.patients=[];
const adm2=R.admitRecovery(s2);
ok("被改造的也能送进修复所",adm2.ok===true,adm2.msg);
ok("排期 3 周（魔法档）",adm2.weeks===3,String(adm2.weeks));
sb.V.week=602; ok("2 周没好",R.recoverTick().length===0);
sb.V.week=603; const l2=R.recoverTick();
ok("3 周后恢复",l2.length===1,l2.join("|"));
ok("改造标记清掉",s2._relModified===false,String(s2._relModified));
ok("不再算受损",R.mindDamaged(s2)===false);
ok("恢复文本走 modified 槽",l2[0].includes("recover.event.modified"),l2[0]);
ok("忠诚 +20 / 信任 +20 / 恐惧 −10",s2.devotion===40&&s2.trust===50&&s2.fear===10,s2.devotion+"/"+s2.trust+"/"+s2.fear);

console.log("\n完成。");
