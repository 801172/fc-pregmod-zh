const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=path.join(__dirname,"..","plugin");
const sb={console,V:{week:60,slaves:new Map(),arcologies:[{FSAscension:0,FSInfernal:0}]},App:{}};
sb.App.UI={DOM:{appendNewElement:()=>{},link:(l,f)=>({l,f})},reload:()=>{}};
sb.DocumentFragment=function(){this.append=()=>{}};
sb.document={createElement:()=>({append(){}})};
sb.getPronouns=()=>({He:"她"});
sb.ReligionText=(id)=>"["+id+"]";
vm.createContext(sb);
for(const f of ["slavePiety.js","canonization.js","raceProfile.js","feelings.js"])
  vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),sb,{filename:f});
const R=sb.App.Religion;
function ok(l,c,e){console.log((c?"✓ ":"✗ ")+l+(e?"  "+e:""));if(!c)process.exitCode=1;}
const mk=(o)=>Object.assign({slaveName:"X",devotion:50,piety:50,trust:50,fear:50},o);
const dHi=mk({celestialType:"demon",demonOrigin:"born",devotion:90,piety:90,trust:40,fear:60});
const dLo=mk({celestialType:"demon",demonOrigin:"born",devotion:10,piety:10,trust:90,fear:10});
const fHi=mk({celestialType:"angel",angelTruth:2,trust:95,devotion:40,piety:40,fear:50});
const fLo=mk({celestialType:"angel",angelTruth:2,trust:5,devotion:95,piety:95,fear:5});
const aHi=mk({celestialType:"angel",angelTruth:1,fear:5,trust:80,devotion:80,piety:80});
const aLo=mk({celestialType:"angel",angelTruth:1,fear:90,trust:80,devotion:80,piety:80});

console.log("\n=== 1 各族看自己的重点 ===");
console.log("  恶魔(高好感) "+R.feelingScore(dHi)+" ｜ 恶魔(低好感高信任) "+R.feelingScore(dLo));
ok("恶魔看好感：高好感分高",R.feelingScore(dHi)>R.feelingScore(dLo),R.feelingScore(dHi)+" vs "+R.feelingScore(dLo));
console.log("  堕天使(高信任) "+R.feelingScore(fHi)+" ｜ 堕天使(高好感低信任) "+R.feelingScore(fLo));
ok("堕天使看信任：高信任分高",R.feelingScore(fHi)>R.feelingScore(fLo),R.feelingScore(fHi)+" vs "+R.feelingScore(fLo));
console.log("  天使(低恐惧) "+R.feelingScore(aHi)+" ｜ 天使(高恐惧) "+R.feelingScore(aLo));
ok("天使恐惧越低分越高",R.feelingScore(aHi)>R.feelingScore(aLo),R.feelingScore(aHi)+" vs "+R.feelingScore(aLo));

console.log("\n=== 2 天使三个值都算，恐惧稍高 ===");
const base={celestialType:"angel",angelTruth:1};
const onlyFear=mk(Object.assign({},base,{fear:0,trust:50,devotion:50,piety:50}));
const noFear=mk(Object.assign({},base,{fear:100,trust:50,devotion:50,piety:50}));
ok("恐惧归零比恐惧满高",R.feelingScore(onlyFear)>R.feelingScore(noFear),R.feelingScore(onlyFear)+" vs "+R.feelingScore(noFear));
const tLo=mk(Object.assign({},base,{fear:0,trust:60,devotion:60,piety:60}));
const tHi=mk(Object.assign({},base,{fear:0,trust:100,devotion:100,piety:100}));
ok("信任忠诚虔诚也起作用（不是只看恐惧）",R.feelingScore(tHi)>R.feelingScore(tLo),R.feelingScore(tHi)+" vs "+R.feelingScore(tLo));

console.log("\n=== 3 五档 ===");
ok("极近档 = 4",R.feelingTier(dHi)===4,String(R.feelingTier(dHi)));
ok("冷档 = 0",R.feelingTier(dLo)===0,String(R.feelingTier(dLo)));
ok("档名有五个",R.FEEL_TIER_CN.length===5);

console.log("\n=== 4 满值时的三族风格 ===");
ok("恶魔 → 女强人",R.feelingStyle(dHi)==="女强人",String(R.feelingStyle(dHi)));
ok("堕天使 → 傲娇",R.feelingStyle(fHi)==="傲娇",String(R.feelingStyle(fHi)));
ok("真天使 → 傻白甜",R.feelingStyle(aHi)==="傻白甜",String(R.feelingStyle(aHi)));
ok("没到极近就没风格",R.feelingStyle(dLo)===null);

console.log("\n=== 5 三个关键词 ===");
ok("恶魔 = 征服",R.FEEL_KEYWORD.demonBorn==="征服");
ok("堕天使 = 信任",R.FEEL_KEYWORD.angelFalse==="信任");
ok("天使 = 相互失去陌生感",R.FEEL_KEYWORD.angelTrue==="相互失去陌生感");

console.log("\n=== 6 问一次：按重点涨，每周一次 ===");
const s1=mk({celestialType:"demon",demonOrigin:"born",devotion:40,piety:40,trust:40,fear:60});
const a1=R.askFeelings(s1);
ok("问成功",a1.ok===true,a1.msg);
ok("恶魔的问 → 好感 +2",s1.devotion===42,String(s1.devotion));
ok("信任不动",s1.trust===40,String(s1.trust));
ok("同一周再问被拒",R.askFeelings(s1).ok===false);
sb.V.week=61;
const s2=mk({celestialType:"angel",angelTruth:2,trust:40,devotion:40,piety:40,fear:50});
R.askFeelings(s2);
ok("堕天使的问 → 信任 +2",s2.trust===42,String(s2.trust));
const s3=mk({celestialType:"angel",angelTruth:1,fear:60,trust:40,devotion:40,piety:40});
R.askFeelings(s3);
ok("真天使的问 → 恐惧 −2",s3.fear===58,String(s3.fear));
ok("文本按族与档位",a1.msg.includes("feel.ask.demonBorn.t"),a1.msg);

console.log("\n=== 7 面板 ===");
sb.V.slaves=new Map([[1,dHi],[2,fHi],[3,aHi]]);
let okP=true;try{R.feelingsPanel();}catch(e){okP=false;console.log("  "+e.message);}
ok("feelingsPanel 可渲染",okP);
console.log("\n完成。");
