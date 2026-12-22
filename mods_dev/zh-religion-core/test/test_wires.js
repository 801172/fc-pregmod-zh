const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=path.join(__dirname,"..","plugin");
const sb={console,V:{week:10,arcologies:[{FSAscension:0,FSInfernal:0,prosperity:30}],slaves:new Map(),arcologyUpgrade:{}},App:{}};
sb.App.UI={DOM:{appendNewElement:()=>{},link:(l,f)=>({l,f}),makeElement:()=>({})},SlaveInteract:{}};
sb.document={createElement:()=>({append(){},style:{}})};
sb.DocumentFragment=function(){this.append=()=>{}};
sb.getPronouns=()=>({He:"她",he:"她",his:"她的",Him:"她",him:"她"});
sb.random=(a,b)=>Math.floor((a+b)/2);
sb.Fetish={MINDBROKEN:"mindbroken",NONE:"none"};
sb.cashFormat=(n)=>String(n);
vm.createContext(sb);
const files=["slavePiety.js","canonization.js","raceProfile.js","textData.js","textRegistry.js","actScenes.js","realms.js","realmWorks.js","hellBindings.js","celestialCombat.js","barracksUpgrades.js","religionInteraction.js"];
for(const f of files) vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),sb,{filename:f});
const R=sb.App.Religion;
function ok(l,c,e){console.log((c?"✓ ":"✗ ")+l+(e?"  "+e:""));if(!c)process.exitCode=1;}
const mk=(t,extra)=>Object.assign({ID:3,slaveName:"测",celestialType:(t==="human"?"human":(t.indexOf("demon")===0?"demon":"angel")),angelTruth:(t==="angelTrue"?1:(t==="angelFalse"?2:0)),demonOrigin:(t==="demonMade"?"made":"born")},extra||{});

console.log("\n=== ① 城市阶段 ===");
sb.V.week=10; sb.V.arcologies[0]={FSAscension:10,FSInfernal:0,prosperity:30};
ok("分数10/第10周 → Ⅰ 萌芽", R.cityStage().stage===1 && R.cityStage().branch==="ascension", JSON.stringify(R.cityStage()));
sb.V.week=25; sb.V.arcologies[0].FSAscension=35;
ok("分数35/第25周 → Ⅱ 显迹", R.cityStage().stage===2);
sb.V.week=45; sb.V.arcologies[0].FSAscension=65;
ok("分数65/第45周 → Ⅲ 圣城/魔都", R.cityStage().stage===3);
sb.V.week=70; sb.V.arcologies[0].FSAscension=95;
const cs4=R.cityStageLine();
ok("分数95/第70周 → Ⅳ 极致", cs4.stage===4);
ok("取到街景文本", typeof cs4.text==="string" && cs4.text.length>0 && !cs4.text.includes("待补"), cs4.id);
sb.V.week=70; sb.V.arcologies[0]={FSAscension:0,FSInfernal:95,prosperity:30};
ok("地狱主义分支", R.cityStage().branch==="infernal" && R.cityStage().stage===4);

console.log("\n=== ④ 圣礼（经卷/忏悔/救赎/圣化/契约） ===");
const sv=mk("human",{piety:10,zeal:0,devotion:10,fear:20});
let r=R.bookRead(sv);
ok("朗读经卷", r.ok && typeof r.msg==="string" && r.msg.length>0 && !r.msg.includes("待补"), r.id);
ok("经卷推敬虔+2", sv.piety===12, String(sv.piety));
r=R.confessWrite(sv); ok("忏悔", r.ok && r.id.indexOf("act.confess.")===0, r.id);
r=R.redeemSlave(sv); ok("救赎", r.ok && r.id.indexOf("redeem.")===0 && sv.fear===17, r.id);
r=R.sanctifySlave(sv); ok("圣化", r.ok && r.id.indexOf("sanctify.")===0 && sv._relSanctified===true, r.id);
r=R.pactDemon(sv); ok("恶魔契约", r.ok && r.id.indexOf("pact.demon.")===0, r.id);

console.log("\n=== ② 训练特色兵 ===");
const rv=R.ensureV(); rv.works = rv.works || {}; rv.works.barracksHell = true;
const dSlave=mk("demonBorn",{ID:9,slaveName:"炭",obedience:50});
const tr=R.trainSoldier(dSlave);
ok("trainSoldier 编入恶魔兵", tr.ok===true && dSlave.troop===R.TROOPS.demon.cn && dSlave.troopKind==="demon", tr.msg);
ok("兵种加成 troopBonus", R.troopBonus(dSlave)===0.15, String(R.troopBonus(dSlave)));
const tr2=R.trainSoldier(dSlave);
ok("不能重复编入", tr2.ok===false);

console.log("\n=== ③ 竞技场文本与加成 ===");
const af=mk("angelFalse",{ID:11});
ok("fightLine 取到 pit 台词", R.fightLine(af,"pit",1,1).length>0 && !R.fightLine(af,"pit",1,1).includes("待补"), R.fightId(af,"pit",1,1));
ok("fightLine 取到 lose 台词", R.fightLine(af,"lose",1,1).length>0);
ok("arenaEdge 堕天使 0.10", R.arenaEdge(af)===0.10);
const aa={slaveName:"甲"}, bb={slaveName:"乙"};

console.log("\n=== ⑤ 性格差异 flawBias ===");
function cnt(t, idx){ const s=mk(t); let n=0; for(let i=0;i<1000;i++){ if(R.flawPick ? true : false){} if(sb.RaceProfile.flawPick(s,i/1000)===idx) n++; } return n; }
ok("真天使更易虔诚（devout 权重 2.5）", cnt("angelTrue",3) > cnt("human",3), cnt("angelTrue",3)+"/1000 vs "+cnt("human",3)+"/1000");
ok("恶魔更不易虔诚", cnt("demonBorn",3) < cnt("human",3), cnt("demonBorn",3)+"/1000");
ok("真天使厌食比例低", cnt("angelTrue",1) < cnt("human",1));
ok("flawPick 返回 1..4", [0.0,0.25,0.6,0.99].every(x=>{const v=sb.RaceProfile.flawPick(mk("human"),x); return v>=1 && v<=4;}));

console.log("\n=== ⑥ 50/50 混编 ===");
let trues=0; for(let i=0;i<100;i++){ if(R.sceneMixCoin({ID:i},"vanilla")) trues++; }
ok("硬币约一半正面", trues>=30 && trues<=70, trues+"/100");
let sT=null,sF=null; for(let i=1;i<60;i++){ const sl=mk("demonBorn",{ID:i}); if(!sT && R.sceneMixCoin(sl,"vanilla")) sT=sl; if(!sF && !R.sceneMixCoin(sl,"vanilla")) sF=sl; }
ok("正面：出 mod 台词", sT && R.actSceneMixedText(sT,"vanilla").length>0);
ok("反面：返回空（只出原版）", sF && R.actSceneMixedText(sF,"vanilla")==="");

console.log("\n=== ⑦ 附魔囚具入口函数 ===");
const da=mk("demonBorn",{ID:20,slaveName:"锁",devotion:10,trust:5,fear:20,obedience:40});
ok("强制戴上", R.forceRestraint(da).ok===true && R.hasRestraint(da)===true);
ok("外观有字", R.restraintLook(da).length>0);
ok("婚礼誓词有字", R.restraintWeddingLine(da).length>0);
ok("取下", R.removeRestraint(da).ok===true && R.hasRestraint(da)===false);
ok("忠诚信任不够不能自愿戴", R.voluntaryRestraint(da).ok===false);
da.devotion=80; da.trust=80;
const vr=R.voluntaryRestraint(da);
ok("忠诚信任≥70 → 自愿戴上", vr.ok===true && da.restraintVoluntary===true, vr.msg);
console.log("\ndone");
