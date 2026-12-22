/* test_child.js —— 三族孩子去处：虔诚与信任驱动 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 150, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.UI = { DOM: { appendNewElement: () => {}, link: (l, f) => ({ l, f }) } };
sb.DocumentFragment = function () { this.append = () => {}; };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "childRaces.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({ slaveName: "测", dick: 0, vagina: 0, piety: 0, trust: 0, devotion: 0, fear: 0, womb: 1 }, extra);
const dLow = mk({ celestialType: "demon", demonOrigin: "born", piety: 5, trust: 5 });
const dMid = mk({ celestialType: "demon", demonOrigin: "born", piety: 30, trust: 30 });
const dHigh = mk({ celestialType: "demon", demonOrigin: "born", piety: 80, trust: 75 });
const fLow = mk({ celestialType: "angel", angelTruth: 2, piety: 5, trust: 5 });
const fHigh = mk({ celestialType: "angel", angelTruth: 2, piety: 90, trust: 80 });
const aAlways = mk({ celestialType: "angel", angelTruth: 1, piety: 0, trust: 0 });
const human = mk({ celestialType: "human" });

console.log("\n=== 1 人类完全走原版 ===");
ok("人类 childRouteFor 原样返回", R.childRouteFor(human, "an orphanage") === "an orphanage");
ok("人类没有种族段落", R.childRouteParagraph(human) === null);
ok("人类在意度不参与", R.childCare(human) === 0);

console.log("\n=== 2 恶魔：在意程度只看虔诚与信任 ===");
console.log("  低(5/5)=" + R.childCareCn(dLow) + "｜中(30/30)=" + R.childCareCn(dMid) + "｜高(80/75)=" + R.childCareCn(dHigh));
ok("低虔诚低信任 → 不管不顾", R.childCare(dLow) === 0);
ok("中等 → 有意见", R.childCare(dMid) === 1);
ok("高 → 很在意", R.childCare(dHigh) === 2);
ok("在意度与阵营好感无关（好感都是 0 也一样）", R.childCare(dHigh) === 2);

console.log("\n=== 3 恶魔：低值时随便送，高值挡奴隶孤儿院 ===");
ok("低值：允许市集货架", R.childRoutes(dLow).some(r => r.id === "shelf"));
ok("高值：市集货架消失", !R.childRoutes(dHigh).some(r => r.id === "shelf"));
const reqHigh = R.childRouteFor(dHigh, "an orphanage");
ok("高值硬送孤儿院 → 被挡回别的去路", reqHigh !== "an orphanage", reqHigh);
ok("记下了被挡回", dHigh._relChildRerouted === "nest" || dHigh._relChildRerouted === "barracks", String(dHigh._relChildRerouted));
const lowReq = R.childRouteFor(dLow, "an orphanage");
ok("低值送孤儿院 → 照办", lowReq === "an orphanage");

console.log("\n=== 4 兵营摇篮要足够在意 ===");
ok("中值没有兵营摇篮", !R.childRoutes(dMid).some(r => r.id === "barracks"));
ok("高值有兵营摇篮", R.childRoutes(dHigh).some(r => r.id === "barracks"));
ok("低值连窝里养都可以", R.childRoutes(dLow).some(r => r.id === "nest"));

console.log("\n=== 5 专属去路：虔诚 80+ 与信任 70+ ===");
ok("高值有专属", R.childRoutes(dHigh).some(r => r.id === "special"));
ok("中值没有专属", !R.childRoutes(dMid).some(r => r.id === "special"));
const alw = mk({ celestialType: "angel", angelTruth: 1, piety: 20, trust: 20 });
ok("真天使虔诚不够也没有专属", !R.childRoutes(alw).some(r => r.id === "special"));
const alwHigh = mk({ celestialType: "angel", angelTruth: 1, piety: 90, trust: 75 });
ok("真天使高值有白石摇篮", R.childRoutes(alwHigh).some(r => r.id === "special"));

console.log("\n=== 6 吃孩子：只恶魔与堕天使，且两种数值都低 ===");
ok("恶魔低值可以吃", R.canEatChild(dLow) === true);
ok("恶魔中值不能吃", R.canEatChild(dMid) === false);
ok("堕天使低值可以吃", R.canEatChild(fLow) === true);
ok("堕天使高值不能吃", R.canEatChild(fHigh) === false);
ok("真天使任何时候都不能吃", R.canEatChild(aAlways) === false);
ok("人类不能吃", R.canEatChild(human) === false);
const r0 = sb.V;
sb.App.Religion.ensureV();
const eat = R.eatChild(dLow);
ok("吃了 → 成功", eat.ok === true, eat.msg);
ok("血腥 +8", R.ensureV().blood === 8, String(R.ensureV().blood));
dLow.trust = 5; dLow.piety = 5;
const eat2 = R.eatChild(dLow);
ok("信任 −10（5 → -5）", dLow.trust === -5, String(dLow.trust));
ok("再吃一次仍可以（数值已降）", R.eatChild(dLow).ok === true);

console.log("\n=== 7 真天使永远不许送奴隶孤儿院 ===");
ok("真天使可选里没有奴隶孤儿院", !R.childRoutes(aAlways).some(r => r.id === "shelf"));
const reqA = R.childRouteFor(aAlways, "an orphanage");
ok("硬送 → 改成教堂或自己养", reqA === "a private school", reqA);
ok("真天使在意度永远是 2", R.childCare(aAlways) === 2);

console.log("\n=== 8 三族各有一条专属去路 ===");
ok("恶魔专属 窝里的王", R.childRoutes(dHigh).find(r => r.id === "special").cn === "窝里的王");
ok("堕天使专属 谢幕继承", R.childRoutes(fHigh).find(r => r.id === "special").cn === "谢幕继承");
ok("真天使专属 白石摇篮", R.childRoutes(alwHigh).find(r => r.id === "special").cn === "白石摇篮");

console.log("\n=== 9 文本 id ===");
ok("恶魔送走有段落", R.childRouteParagraph(dLow)[0].includes("child.route.demonBorn.shelf"), R.childRouteParagraph(dLow)[0]);
dHigh._relChildRerouted = "nest"; dHigh._relChild = null;
ok("被挡回时给拒绝文本", R.childRouteParagraph(dHigh)[0].includes("child.refuse.demonBorn"), R.childRouteParagraph(dHigh)[0]);
ok("堕天使有独立 id", R.childRouteParagraph(fLow)[0].includes("child.route.angelFalse"), R.childRouteParagraph(fLow)[0]);
ok("真天使有独立 id", R.childRouteParagraph(alw)[0].includes("child.route.angelTrue"), R.childRouteParagraph(alw)[0]);

console.log("\n=== 10 面板能渲染 ===");
sb.V.slaves = [dHigh, fHigh, alwHigh, human];
let okPage = true;
try { R.childPanel(); } catch (e) { okPage = false; console.log("  " + e.message); }
ok("childPanel 可渲染", okPage);

console.log("\n完成。");
