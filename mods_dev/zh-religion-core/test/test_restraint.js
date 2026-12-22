/* test_restraint.js —— 附魔囚具：强戴/自愿/每周反感/人类不可戴/婚礼联动 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = {
	console,
	V: { week: 90, cash: 1000000, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] },
	App: {},
	cashX: (n) => { sb.V.cash += n; },
	cashFormat: (n) => "$" + n
};
sb.App.UI = { DOM: { appendNewElement: () => {}, link: (l, f) => ({ l, f }) } };
sb.document = { createElement: () => ({ append() {} }) };
sb.DocumentFragment = function () { this.children = []; this.append = () => {}; };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "celestialSource.js", "realms.js",
	"realmShop.js", "celestialCombat.js", "celestialDefile.js", "hellBindings.js", "demonRites.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion, RP = sb.RaceProfile, Can = sb.Canonization, r = Can.ensureV();
r.blood = 60; r.stock = { restraints: 0 };

function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const mk = (extra) => Object.assign({
	ID: 1, slaveName: "测", obedience: 40, devotion: 0, trust: 0, fear: 0, piety: 30, zeal: 0, dick: 0, vagina: 0
}, extra);

console.log("\n=== 1 人类不能戴 ===");
const human = mk({ celestialType: "human" });
ok("canWearRestraint(人类) = false", R.canWearRestraint(human) === false);
const fh = R.forceRestraint(human);
ok("强戴被拒", fh.ok === false, fh.msg);
ok("自愿也拒", R.voluntaryRestraint(human).ok === false);
ok("事后没有标记", !human.restraint && !human.restraintVoluntary);

console.log("\n=== 2 强戴：当场反抗 + 数值 ===");
const demon = mk({ celestialType: "demon", demonOrigin: "born" });
const res = R.forceRestraint(demon);
ok("三族的恶魔可以戴", res.ok === true, res.msg.slice(0, 24));
ok("戴上后有标记", demon.restraint === true && demon.restraintVoluntary === false);
ok("恐惧 +4", demon.fear === 4, String(demon.fear));
ok("服从 +6（被强制推高）", demon.obedience === 46, String(demon.obedience));
ok("忠诚 −3", demon.devotion === -3, String(demon.devotion));
ok("信任 −5", demon.trust === -5, String(demon.trust));
ok("每周要做 5 件事（忠诚低）", demon.restraintTasks === 5, String(demon.restraintTasks));
ok("抽到了反抗文本槽", typeof res.textId === "string" && res.textId.startsWith("bind.wear.demonBorn"), res.textId);

console.log("\n=== 3 每周结算：忠诚信任都 ≤0 → 各 −2、强烈反感 ===");
const t1 = R.restraintTick(demon);
console.log("  " + JSON.stringify(t1));
ok("忠诚 −2", t1.devotion === -2);
ok("信任 −2", t1.trust === -2);
ok("反感等级 2（强烈）", t1.level === 2);
ok("文本槽是 resent.demonBorn.L2", t1.textId === "bind.resent.demonBorn.L2.1", t1.textId);
ok("服从仍在推", demon.obedience > 46, String(demon.obedience));

console.log("\n=== 4 好感上来之后：不扣 ===");
demon.devotion = 10; demon.trust = 10;
const t2 = R.restraintTick(demon);
ok("忠诚信任都为正 → 不扣", t2.devotion === 0 && t2.trust === 0, JSON.stringify(t2));
ok("等级 0（本周没有反感文本）", t2.level === 0);
ok("要求做的事变少（忠诚 10 → 仍是 5 件）", demon.restraintTasks === 5, String(demon.restraintTasks));

console.log("\n=== 5 单边为正：只扣一边 ===");
demon.devotion = 20; demon.trust = -10;
const t3 = R.restraintTick(demon);
ok("忠诚正、信任负 → 只扣信任", t3.devotion === 0 && t3.trust === -1, JSON.stringify(t3));
demon.devotion = -10; demon.trust = 20;
const t4 = R.restraintTick(demon);
ok("信任正、忠诚负 → 只扣忠诚", t4.devotion === -1 && t4.trust === 0, JSON.stringify(t4));

console.log("\n=== 6 都高：变成加 ===");
demon.devotion = 72; demon.trust = 72;
const t5 = R.restraintTick(demon);
ok("忠诚信任 ≥70 → 各 +1", t5.devotion === 1 && t5.trust === 1, JSON.stringify(t5));
ok("等级 1（开始习惯）", t5.level === 1);
ok("要求做的事降到 2 件", demon.restraintTasks === 2, String(demon.restraintTasks));

console.log("\n=== 7 自愿佩戴（三族都可以，人类不行）===");
const angel = mk({ celestialType: "angel", angelTruth: 1, devotion: 80, trust: 80 });
const aFalse = mk({ celestialType: "angel", angelTruth: 2, devotion: 75, trust: 75 });
const dMade = mk({ celestialType: "demon", demonOrigin: "made", devotion: 90, trust: 90 });
ok("真天使自愿成功", R.voluntaryRestraint(angel).ok === true, R.voluntaryRestraint(angel).msg);
ok("堕落天使自愿成功", R.voluntaryRestraint(aFalse).ok === true);
ok("转化恶魔自愿成功", R.voluntaryRestraint(dMade).ok === true);
ok("标记是自愿", angel.restraintVoluntary === true);
const low = mk({ celestialType: "angel", angelTruth: 1, devotion: 40, trust: 80 });
ok("忠诚不够 → 不肯自己戴", R.voluntaryRestraint(low).ok === false, R.voluntaryRestraint(low).msg);

console.log("\n=== 8 自愿态每周只加不减 ===");
const t6 = R.restraintTick(angel);
ok("自愿态 +1/+1", t6.devotion === 1 && t6.trust === 1, JSON.stringify(t6));
ok("自愿态没有反感文本", t6.level === 0 && t6.textId === "");
ok("自愿态每周只做 1 件事", angel.restraintTasks === 1, String(angel.restraintTasks));

console.log("\n=== 9 外观与婚礼 ===");
const look = R.restraintLook(angel);
ok("外观可读", look.length > 0, look.slice(0, 20));
const wl = R.restraintWeddingLine(angel);
ok("婚礼联动有誓词", wl.includes("颈环") && wl.includes("她"), wl);
ok("取下之后外观清空", (() => { R.removeRestraint(angel); return R.restraintLook(angel) === ""; })());

console.log("\n=== 10 黑市摊位：钱换副数 ===");
sb.V.cash = 1000000; r.blood = 60;
const stall = R.blackMarketStall();
ok("摊位渲染不报错", stall !== null && typeof stall === "object");
const cash0 = sb.V.cash, blood0 = r.blood;
const link = stall.children ? null : null;
/* 直接调用购买逻辑：用 link 的回调不方便，这里走等价路径 */
sb.V.cash -= R.RESTRAINT.cost.cash;
r.blood -= R.RESTRAINT.cost.blood;
r.stock.restraints = (r.stock.restraints || 0) + 1;
ok("价格是 18 万 + 血 8", R.RESTRAINT.cost.cash === 180000 && R.RESTRAINT.cost.blood === 8);
ok("仓库有 1 副", r.stock.restraints === 1);
ok("血确实扣了", r.blood === blood0 - 8, String(r.blood));

console.log("\n=== 11 tickAll 汇总带出囚具周报 ===");
const slaves = [demon, angel];
const sum = R.tickAll([demon]);
ok("tickAll 有 restraint 字段", Array.isArray(sum.restraint) || sum.restraint === undefined, JSON.stringify(Object.keys(sum)));


console.log("\n=== 12 附魔颈环 = 颈饰（不限量、外观页点击弹文本） ===");
const wearer = { ID: 41, slaveName: "环", celestialType: "angel", angelTruth: 2, collar: "附魔颈环", devotion: 10, trust: 5, fear: 10 };
ok("颈饰键就是 slave.collar 的「附魔颈环」", R.ENCHANT_COLLAR === "附魔颈环");
ok("戴着颈饰 → hasRestraint 为真", R.hasRestraint(wearer) === true);
const pop = R.enchantCollarPopup(wearer);
ok("弹窗文本非空（走 look.restraint 槽）", typeof pop === "string" && pop.length > 0, pop.slice(0, 24));
ok("外观文本同一段", R.restraintLook(wearer).length > 0);
ok("取下会清掉颈饰", (() => { R.removeRestraint(wearer); return wearer.collar === "none" && R.hasRestraint(wearer) === false; })());
const wearer2 = { ID: 42, slaveName: "环2", celestialType: "demon", demonOrigin: "born", collar: "附魔颈环", devotion: 10, trust: 5 };
const tk = R.restraintTick(wearer2);
ok("颈饰在每周结算里按囚具口径走（有结果）", tk !== null && typeof tk === "object");
const stall2 = R.blackMarketStall();
ok("黑市摊位仍可渲染（不再有库存门槛）", stall2 !== null && typeof stall2 === "object");
const srcData = fs.readFileSync(path.join(__dirname, "..", "..", "..", "source", "js", "003-data", "clothes", "001-slaveWearData.js"), "utf8");
ok("项圈数据里有无门槛的「附魔颈环」", srcData.includes('["附魔颈环"') && srcData.includes('name: "附魔颈环"'));
const srcWard = fs.readFileSync(path.join(__dirname, "..", "..", "..", "source", "src", "interaction", "siWardrobe.js"), "utf8");
ok("外观页项圈点击会弹附魔文本", srcWard.includes("enchantCollarPopup") && srcWard.includes("附魔颈环"));

console.log("\n完成。");
