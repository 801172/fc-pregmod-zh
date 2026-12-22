/* test_ui_smoke.js —— 详情页「信仰」标签 / 封圣页 / 作业钩子 的运行时冒烟测试
 * 用最小 DOM 桩在 node 里跑真实模块，验证不报错、分支正确、数值真的动了。 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.join(__dirname, "..", "plugin");

/* —— 最小 DOM 桩 —— */
function Node(tag) {
	this.tagName = tag || "div";
	this.children = [];
	this._text = "";
}
Node.prototype.append = function (...args) {
	for (const a of args) {
		if (a && typeof a === "object") { this.children.push(a); }
		else { this._text += String(a); }
	}
};
Node.prototype.setAttribute = function () {};
Object.defineProperty(Node.prototype, "textContent", {
	get() { return this._text; },
	set(v) { this._text = String(v); }
});
function DocumentFragment() { Node.call(this, "#fragment"); }
DocumentFragment.prototype = Object.create(Node.prototype);
DocumentFragment.prototype.constructor = DocumentFragment;

const sb = {
	console,
	DocumentFragment,
	document: {
		createElement: (t) => new Node(t),
		createDocumentFragment: () => new DocumentFragment(),
		createTextNode: (t) => ({ textContent: String(t) })
	},
	getPronouns: () => ({ He: "她", he: "她", his: "她的", Him: "她", him: "她", Himself: "她自己", himself: "她自己", girl: "女孩", girls: "女孩们", woman: "女人", women: "女人们" }),
	V: { week: 20, arcologies: [{ FSAscension: 0, FSInfernal: 0 }], temp: {} },
	getSlaves: () => [],
	App: { UI: { DOM: {} }, SlaveAssignment: {} }
};
sb.window = sb;

sb.App.UI.DOM.passageLink = (text) => ({ isLink: true, textContent: text });
sb.App.UI.DOM.link = (text) => ({ isLink: true, textContent: text });
sb.App.UI.DOM.makeElement = (tag, text) => new Node(tag);
sb.App.UI.DOM.appendNewElement = (tag, parent, text) => {
	const n = new Node(tag);
	n.textContent = text;
	parent.append(n);
	return n;
};

vm.createContext(sb);
for (const f of ["slavePiety.js", "textRegistry.js", "textData.js", "canonization.js", "saPiety.js"]) {
	vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), sb, { filename: f });
}
sb.App.UI.SlaveInteract = sb.App.UI.SlaveInteract || {};
vm.runInContext(fs.readFileSync(path.join(dir, "religionInteraction.js"), "utf8"), sb, { filename: "religionInteraction.js" });

const C = sb.Canonization;
const SI = sb.App.UI.SlaveInteract;

function textOf(node) {
	let out = node._text || "";
	for (const c of (node.children || [])) {
		if (c && c.textContent) { out += " " + c.textContent; }
		else if (c) { out += " " + textOf(c); }
	}
	return out;
}
function ok(label, cond, extra) {
	console.log((cond ? "✓ " : "✗ ") + label + (extra ? "  " + extra : ""));
	if (!cond) { process.exitCode = 1; }
}

/* 1. 普通奴隶：敬虔未知 → 标签能渲染，给出不可封圣的原因 */
const s1 = { ID: 1, slaveName: "阿棠", piety: 30, zeal: 0, sect: "none", pietyKnown: 0, devotion: 10, celestialType: "human", canonStage: 0 };
const t1 = textOf(SI.religion(s1, () => {}));
ok("信仰标签渲染", typeof t1 === "string" && t1.length > 20, "→ " + t1.slice(0, 70) + "…");
ok("敬虔未知文案", t1.includes("敬虔未知"));

/* 2. 够格奴隶 + 自立路线：出现封圣链接 */
C.ensureV().path = "self";
C.ensureV().blood = 10; C.ensureV().kink = 65; C.ensureV().sacrificeStreak = 12;
const s2 = { ID: 2, slaveName: "白棠", piety: 85, zeal: 40, sect: "chattel", pietyKnown: 1, devotion: 65, celestialType: "angel", angelTruth: 2, canonStage: 0 };
const t2 = textOf(SI.religion(s2, () => {}));
ok("够格时出现封圣链接", t2.includes("封圣") && t2.includes("宣福"), "→ " + t2.slice(-60));

/* 3. 封圣页：真跑一阶 */
const r1 = SI.canonizeSlave(s2);
const t3 = textOf(r1);
ok("封圣成功", s2.canonStage === 1, "canonStage=" + s2.canonStage);
ok("封圣页有文本", t3.includes("白棠"), "→ " + t3.slice(0, 60) + "…");
ok("类型识别为伪天使", C.typeOf(s2) === "angelFalse");

/* 4. 再封一阶；至圣门禁应报缺教堂 */
SI.canonizeSlave(s2);
ok("二阶到达封圣", s2.canonStage === 2, "canonStage=" + s2.canonStage);
s2.piety = 96; s2.devotion = 90;
const gate = C.apotheosisGate(s2, 21);
ok("至圣门禁拦住（无教堂）", gate.ok === false && gate.reason.includes("教堂"), gate.reason);

/* 5. 作业钩子：诱导虔诚真的改数值 */
const before = { piety: s1.piety, zeal: s1.zeal, kink: C.ensureV().kink };
const lines = [];
sb.App.Religion.induceDevotion(s1, lines);
ok("敬虔 +2", s1.piety === before.piety + 2, before.piety + " → " + s1.piety);
ok("狂热 +3", s1.zeal === before.zeal + 3, before.zeal + " → " + s1.zeal);
ok("变态度 +2", C.ensureV().kink === before.kink + 2, before.kink + " → " + C.ensureV().kink);
ok("信仰变为可见", s1.pietyKnown === 1);
ok("教派自动设为新信仰", s1.sect === "chattel");
ok("报告多一行", lines.length === 1, String(lines[0]).slice(0, 60));

/* 6. 周报段：saPiety 能跑出 fragment */
sb.App.EndWeek = { saVars: {} };
const frag = sb.App.SlaveAssignment.piety(s2);
ok("周报段可渲染", frag && typeof textOf(frag) === "string", textOf(frag).slice(0, 50));

console.log("\n冒烟测试结束。");
