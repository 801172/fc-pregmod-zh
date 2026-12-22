const fs=require("fs"),path=require("path"),vm=require("vm");
const dir=path.join(__dirname,"..","plugin");
const sb={console,App:{},getPronouns:()=>({He:"她",his:"她的",he:"她"})};
sb.V={week:10};
vm.createContext(sb);
for(const f of ["raceProfile.js","textData.js","textRegistry.js","actScenes.js"])
  vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),sb,{filename:f});
const R=sb.App.Religion;
function ok(l,c,e){console.log((c?"✓ ":"✗ ")+l+(e?"  "+e:""));if(!c)process.exitCode=1;}
const mkS=(type)=>({ID:3,slaveName:"测",celestialType:(type==="human"?"human":"angel"),angelTruth:(type==="angelTrue"?1:(type==="angelFalse"?2:0)),demonOrigin:(type==="demonMade"?"made":"born")});
const types=["human","angelTrue","angelFalse","demonBorn","demonMade"];
const mk={human:{ID:3,slaveName:"测",celestialType:"human"},angelTrue:{ID:3,slaveName:"测",celestialType:"angel",angelTruth:1},angelFalse:{ID:3,slaveName:"测",celestialType:"angel",angelTruth:2},demonBorn:{ID:3,slaveName:"测",celestialType:"demon",demonOrigin:"born"},demonMade:{ID:3,slaveName:"测",celestialType:"demon",demonOrigin:"made"}};

console.log("\n=== 1 五种族 × 三行为：都能取到文本 ===");
const kinds=["vanilla","degradation","blood"];
for(const t of types){
  for(const k of kinds){
    const r=R.actScene(mk[t],k);
    ok(t+" × "+k+" 取到文本", typeof r.text==="string" && r.text.length>0 && !/\{\{[A-Za-z]+\}\}/.test(r.text), (r.id||r.reason)+" len="+r.text.length);
  }
}

console.log("\n=== 2 拒绝路径 ===");
const aTrue=mk.angelTrue;
const ref=R.actScene(aTrue,"degradation");
ok("真天使拒绝羞辱：ok=false 且有理由/拒绝文本", ref.ok===false && ref.text.length>0, ref.text.slice(0,30));
const hum=R.actScene(mk.human,"blood");
ok("人类见血：拒绝（refuse 槽或理由）", hum.ok===false && hum.text.length>0, (hum.id||hum.reason));

console.log("\n=== 3 等级映射 ===");
const dBorn=R.actScene(mk.demonBorn,"vanilla");
ok("恶魔偏好（level 3）→ 文本 L2", dBorn.ok===true && dBorn.level===3 && dBorn.textLevel===2, String(dBorn.level)+"→L"+dBorn.textLevel);
const dMade=R.actScene(mk.demonMade,"vanilla");
ok("转化恶魔接受（level 2）→ 文本 L1", dMade.ok===true && dMade.textLevel===1, String(dMade.level)+"→L"+dMade.textLevel);
const humV=R.actScene(mk.human,"vanilla");
ok("人类偏好（3）→ L2", humV.ok===true && humV.textLevel===2, String(humV.level)+"→L"+humV.textLevel);

console.log("\n=== 4 个人互动目标映射 ===");
const map=R.ACT_OBJECTIVE_KIND;
ok("torture → pain", map["torture"]==="pain");
ok("建立奉献 → degradation", map["建立奉献"]==="degradation");
ok("ravish → vanilla", map["ravish"]==="vanilla");
const line=R.actSceneForObjective(mk.demonBorn,"torture");
ok("actSceneForObjective 返回台词", typeof line==="string" && line.length>0);
ok("未映射目标返回空", R.actSceneForObjective(mk.demonBorn,"health")==="" || R.actSceneForObjective(mk.demonBorn,"health")===null || R.actSceneForObjective(mk.demonBorn,"health")==="");
console.log("done");
