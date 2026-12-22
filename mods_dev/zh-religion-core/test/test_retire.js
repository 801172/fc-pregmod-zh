/* test_retire.js —— 三族退休文本：告别、聊天、送礼、共度一夜、亲近档 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dir = path.join(__dirname, "..", "plugin");

const sb = { console, V: { week: 300, arcologies: [{ FSAscension: 0, FSInfernal: 0 }] }, App: {} };
sb.App.UI = { DOM: { appendNewElement: () => {}, link: (l, f) => ({ l, f }) } };
sb.DocumentFragment = function () { this.append = () => {}; };
sb.getPronouns = () => ({ He: "她" });
sb.ReligionText = (id) => "[" + id + "]";
vm.createContext(sb);
for (const f of ["slavePiety.js", "canonization.js", "raceProfile.js", "retireRaces.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
const R = sb.App.Religion;
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}
const rec = (race, affection) => ({ id: 1, name: "阿瑟", race, affection, visits: 3, retiredWeek: 280 });
const slaveA = { slaveName: "白", celestialType: "angel", angelTruth: 1 };
const slaveF = { slaveName: "金", celestialType: "angel", angelTruth: 2 };
const slaveD = { slaveName: "角", celestialType: "demon", demonOrigin: "born" };
const slaveDM = { slaveName: "转", celestialType: "demon", demonOrigin: "made" };
const slaveH = { slaveName: "人", celestialType: "human" };

console.log("\n=== 1 人类不动 ===");
ok("人类记录 → retireRace 还是 human", R.retireRace(rec("human", 0)) === "human");
ok("人类场景交回原版（null）", R.retireScene(rec("human", 90), "chat") === null);
ok("人类退休当天没有额外段", R.retireFarewell(slaveH) === null);
ok("人类建档种族", R.retireRaceOf(slaveH) === "human");

console.log("\n=== 2 三族各自的 id ===");
ok("真天使聊天走 retire.chat.angelTrue", R.retireScene(rec("angelTrue", 10), "chat").includes("retire.chat.angelTrue"));
ok("堕天使聊天走 retire.chat.angelFalse", R.retireScene(rec("angelFalse", 10), "chat").includes("retire.chat.angelFalse"));
ok("恶魔聊天走 retire.chat.demonBorn", R.retireScene(rec("demonBorn", 10), "chat").includes("retire.chat.demonBorn"));
ok("转化恶魔也走 demonBorn 那套", R.retireScene(rec("demonMade", 10), "chat").includes("retire.chat.demonBorn"));

console.log("\n=== 3 四种场景都有专属 ===");
for (const kind of ["chat", "gift", "intimate", "leave"]) {
	const t = R.retireScene(rec("angelTrue", 10), kind);
	ok(kind + " 有文本", !!t, t || "");
}
ok("未知场景兜底到 chat", R.retireScene(rec("angelTrue", 10), "whatever").includes("retire.chat"));

console.log("\n=== 4 好感 ≥60 走亲近档 ===");
ok("好感 10 → 普通聊天", R.retireScene(rec("angelTrue", 10), "chat").includes("retire.chat.angelTrue"));
ok("好感 60 → 亲近档", R.retireScene(rec("angelTrue", 60), "chat").includes("retire.close.angelTrue"));
ok("好感 99 → 还是亲近档", R.retireScene(rec("angelFalse", 99), "gift").includes("retire.close.angelFalse"));
ok("恶魔亲近档独立", R.retireScene(rec("demonBorn", 80), "intimate").includes("retire.close.demonBorn"));

console.log("\n=== 5 退休当天 ===");
ok("真天使退休有告别", R.retireFarewell(slaveA)[0].includes("retire.farewell.angelTrue"), R.retireFarewell(slaveA)[0]);
ok("堕天使退休有告别", R.retireFarewell(slaveF)[0].includes("retire.farewell.angelFalse"));
ok("恶魔退休有告别", R.retireFarewell(slaveD)[0].includes("retire.farewell.demonBorn"));
ok("转化恶魔用恶魔那套告别", R.retireFarewell(slaveDM)[0].includes("retire.farewell.demonBorn"));

console.log("\n=== 6 建档时种族能取到 ===");
ok("从 clone 取种族", R.retireRace({ id: 2, name: "x", slave: { celestialType: "angel", angelTruth: 1 }, affection: 0 }) === "angelTrue");
ok("没有 race 字段也能从 slave 推", R.retireRace({ id: 3, name: "y", slave: { celestialType: "demon", demonOrigin: "made" }, affection: 0 }) === "demonMade");
ok("什么都没有 → human", R.retireRace({ id: 4, name: "z" }) === "human");

console.log("\n=== 7 文本非空、15 条覆盖 ===");
const combos = [];
for (const race of ["angelTrue", "angelFalse", "demonBorn"]) {
	for (const kind of ["chat", "gift", "intimate", "close"]) { combos.push(race + "." + kind); }
	combos.push(race + ".farewell");
}
ok("15 个组合", combos.length === 15);
const missing = combos.filter(c => {
	const [race, kind] = c.split(".");
	if (kind === "farewell") {
		return R.retireFarewell({ slaveName: "t", celestialType: race === "angelTrue" ? "angel" : (race === "angelFalse" ? "angel" : "demon"), angelTruth: race === "angelFalse" ? 2 : 1, demonOrigin: "born" }) === null;
	}
	const aff = kind === "close" ? 70 : 10;
	const kk = kind === "close" ? "chat" : kind;
	return R.retireScene(rec(race, aff), kk) === null;
});
ok("一个都不缺", missing.length === 0, missing.join(","));


console.log("\n=== 8 回自己族域 ===");
sb.V.realmReturnees = undefined;
const recA = rec("angelTrue", 10);
recA.slave = { ID: 77, celestialType: "angel", angelTruth: 1 };
recA.retiredWeek = 290;
const reg = R.registerReturnee(recA);
ok("真天使登记成功", !!reg, reg ? reg.realm : "null");
ok("回天国", reg.realm === "heaven", reg.realm);
ok("重复登记只算一次", R.registerReturnee(Object.assign({}, recA)) === null);
ok("人类不登记", R.registerReturnee(rec("human", 10)) === null);
const regD = R.registerReturnee(Object.assign(rec("demonBorn", 10), { id: 78, slave: { ID: 78, celestialType: "demon", demonOrigin: "born" } }));
ok("恶魔回地狱", regD.realm === "hell", regD.realm);
ok("名册里有 2 个", R.realmReturnees().length === 2, String(R.realmReturnees().length));

console.log("\n=== 9 高好感才叫得回来 ===");
const poor = R.realmReturnees()[0];
ok("好感 10 → 不能召", R.canRecall(poor) === false, String(poor.affection));
ok("好感 60 → 可以", R.canRecall({ affection: 60 }) === true);
ok("好感 59 → 不可以", R.canRecall({ affection: 59 }) === false);
const low = R.recallReturnee(poor);
ok("硬召被拒", low.ok === false, low.msg);
poor.affection = 60;
sb.addSlave = (s) => { sb.V.slaves = sb.V.slaves || []; sb.V.slaves.push(s); };
sb.clone = (o) => JSON.parse(JSON.stringify(o));
sb.window = { clone: sb.clone };
const recalled = R.recallReturnee(poor);
ok("好感够了 → 回来了", recalled.ok === true, recalled.msg);
ok("名册少了一个", R.realmReturnees().length === 1, String(R.realmReturnees().length));
ok("奴隶池多了一个", sb.V.slaves.length === 1);
ok("回来的人是休息状态", sb.V.slaves[0].assignment === "rest", sb.V.slaves[0].assignment);

console.log("\n=== 10 族域去向文本 ===");
ok("真天使有族域去向", R.realmFarewell({ slaveName: "白", celestialType: "angel", angelTruth: 1 })[0].includes("retire.realm.angelTrue"));
ok("堕天使有", R.realmFarewell({ slaveName: "金", celestialType: "angel", angelTruth: 2 })[0].includes("retire.realm.angelFalse"));
ok("恶魔有", R.realmFarewell({ slaveName: "角", celestialType: "demon", demonOrigin: "born" })[0].includes("retire.realm.demonBorn"));
ok("人类没有", R.realmFarewell({ slaveName: "人", celestialType: "human" }) === null);
ok("召回文本按族", R.recallReturnee({ id: 99, name: "x", race: "angelFalse", affection: 70, slave: { ID: 99 } }).msg.includes("retire.recall.angelFalse"));

console.log("\n完成。");
