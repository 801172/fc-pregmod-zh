/* test_angelchild.js —— 真天使：只生一个、孩子也是天使、她自己养时每周一次的选项 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 400, slaves: [], arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.UI = { DOM: { appendNewElement: () => {}, link: (l, f) => ({ l, f }) }, reload: () => {} };
sb.DocumentFragment = function () { this.append = () => {}; this.childNodes = []; };
sb.document = { createElement: () => ({ append() {} }) };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "childRaces.js", "angelChild.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (o) => Object.assign({ slaveName: "白", piety: 50, trust: 50, devotion: 40, womb: 2, celestialType: "angel", angelTruth: 1 }, o);
const angel = mk({});
const demon = mk({ celestialType: "demon", demonOrigin: "born" });
const human = mk({ celestialType: "human" });

console.log("\n=== 1 只有真天使封档 ===");
ok("真天使第一次 → 封档", R.markAngelBirth(angel).first === true);
ok("womb 归零（不会再有第二个）", angel.womb === 0, String(angel.womb));
ok("孩子也是天使（继承标记）", angel._relChildInherit === true);
ok("城市天使孩子计数 +1", R.ensureV().angelChildren === 1, String(R.ensureV().angelChildren));
ok("恶魔不封", R.markAngelBirth(demon) === null);
ok("人类不封", R.markAngelBirth(human) === null);
ok("封过之后生日被挡", R.angelChildBlocked(angel) === true);
ok("恶魔不会被挡", R.angelChildBlocked(demon) === false);

console.log("\n=== 2 只有她自己养才有那个选项 ===");
ok("没生过 → 没有", R.hasChildAtHome(angel) === false);
angel._relAngelChildBorn = true;
ok("生了但送走 → 还是没有", R.hasChildAtHome(angel) === false);
angel._relChildSelfRaised = true;
ok("自己养 → 有", R.hasChildAtHome(angel) === true);

console.log("\n=== 3 每周一次 ===");
ok("这周可以点", R.childSceneAvailable(angel) === true);
const first = R.playChildScene(angel);
ok("点了一次成功", first.ok === true, first.msg);
ok("忠诚 +3", angel.devotion === 43, String(angel.devotion));
ok("信任 +4", angel.trust === 54, String(angel.trust));
ok("记了周次", angel._relChildSceneWeek === 400, String(angel._relChildSceneWeek));
ok("同一周再点被拒", R.playChildScene(angel).ok === false);
sb.V.week = 401;
ok("下周又能点", R.childSceneAvailable(angel) === true);
const second = R.playChildScene(angel);
ok("下周点了也涨", angel.trust === 58, String(angel.trust));
ok("文本走三个变体之一", second.msg.includes("angel.child.scene.L1."), second.msg);

console.log("\n=== 4 孩子是天使：去处与继承 ===");
// 她的孩子走真天使那套（不许送奴隶孤儿院）
const routes = R.childRoutes(angel);
ok("孩子(真天使)可选里没有奴隶孤儿院", !routes.some(r => r.id === "shelf"));
ok("有 交给教堂", routes.some(r => r.id === "church"));
ok("有 她自己养", routes.some(r => r.id === "own"));

console.log("\n=== 5 出生段落 ===");
const fresh = mk({});
const paras = R.angelChildParagraph(fresh);
ok("有 只有一个 那段", paras[0].includes("angel.child.only"), paras[0]);
ok("有 孩子也是天使 那段", paras[1].includes("angel.child.inherit"), paras[1]);
ok("恶魔出生没有这段", R.angelChildParagraph(demon) === null);
ok("人类出生没有这段", R.angelChildParagraph(human) === null);
ok("刚出生的天使被顺手封了", fresh._relAngelChildBorn === true);

console.log("\n=== 6 面板 ===");
sb.V.slaves = [angel, demon];
let okPage = true;
try { R.angelChildPanel(); } catch (e) { okPage = false; console.log("  " + e.message); }
ok("angelChildPanel 可渲染", okPage);

console.log("\n完成。");
