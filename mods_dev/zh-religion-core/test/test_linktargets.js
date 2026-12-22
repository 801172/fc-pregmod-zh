/* test_linktargets.js —— 扫一遍所有 App.UI.DOM.link / passageLink 的目标 passage 是否存在 */
const fs = require("fs");
const path = require("path");
const srcRoot = path.resolve(__dirname, "..", "..", "..", "source", "src");

function walk(dir, out) {
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name);
		if (ent.isDirectory()) walk(p, out);
		else if (ent.name.endsWith(".js")) out.push(p);
	}
	return out;
}
function splitArgs(s) {
	const args = []; let depth = 0, cur = "", instr = null;
	for (let i = 0; i < s.length; i++) {
		const c = s[i];
		if (instr) {
			cur += c;
			if (c === "\\") { cur += s[i + 1]; i++; continue; }
			if (c === instr) instr = null;
		} else {
			if (c === '"' || c === "'" || c === "`") { instr = c; cur += c; }
			else if ("([{".includes(c)) { depth++; cur += c; }
			else if (")]}".includes(c)) { depth--; cur += c; }
			else if (c === "," && depth === 0) { args.push(cur.trim()); cur = ""; }
			else cur += c;
		}
	}
	if (cur.trim()) args.push(cur.trim());
	return args;
}
function literal(a) {
	const s = a.trim();
	if (s.length >= 2 && s[0] === s[s.length - 1] && "\"'`".includes(s[0])) return s.slice(1, -1);
	return null;
}

const files = walk(srcRoot, []);
const titles = new Set();
for (const f of files) {
	const t = fs.readFileSync(f, "utf8");
	const re = /new App\.DomPassage\(\s*(["'])(.*?)\1/gs;
	let m;
	while ((m = re.exec(t))) titles.add(m[2]);
}

const bad = [];
for (const f of files) {
	const t = fs.readFileSync(f, "utf8");
	for (const [pat, argidx] of [[/App\.UI\.DOM\.link\(/g, 3], [/App\.UI\.DOM\.passageLink\(/g, 1]]) {
		let m;
		while ((m = pat.exec(t))) {
			let i = m.index + m[0].length, depth = 1;
			while (i < t.length && depth > 0) {
				const c = t[i];
				if (c === '"' || c === "'" || c === "`") {
					const q = c; i++;
					while (i < t.length) { if (t[i] === "\\") { i += 2; continue; } if (t[i] === q) break; i++; }
				} else if (c === "(") depth++;
				else if (c === ")") depth--;
				i++;
			}
			const inner = t.slice(m.index + m[0].length, i - 1);
			const args = splitArgs(inner);
			if (args.length > argidx) {
				const lit = literal(args[argidx]);
				if (lit && !titles.has(lit)) {
					const line = t.slice(0, m.index).split("\n").length;
					bad.push(path.relative(srcRoot, f) + ":" + line + " → " + lit);
				}
			}
		}
	}
}

console.log("passage 标题数:", titles.size, "js 文件数:", files.length);
if (bad.length) {
	console.log("✗ 不存在的 passage 目标 " + bad.length + " 条:");
	for (const b of bad.slice(0, 50)) console.log("  " + b);
	process.exitCode = 1;
} else {
	console.log("✓ 所有 App.UI.DOM.link(第4参) / passageLink(第2参) 的目标 passage 均存在");
}


/* 错误页自身不能崩：formatException 里那串展示用反引号必须是转义过的 */
const utilsDom = fs.readFileSync(path.resolve(srcRoot, "js", "utilsDOM.js"), "utf8");
const feLine = utilsDom.split("\n").find(l => l.includes("请提供一段文本复制"));
console.log((feLine && feLine.includes("\\`\\`\\`") ? "✓" : "✗") + " formatException 反引号转义完好（错误页可正常显示真实堆栈）");
if (!feLine || !feLine.includes("\\`\\`\\`")) process.exitCode = 1;


/* 外交页旧存档邻居名：Arcology X-n 显示时换成 生态穹顶 X-n */
const ndSrc = fs.readFileSync(path.resolve(srcRoot, "neighbor", "neighborDisplay.js"), "utf8");
const okArc = ndSrc.includes("App.Neighbor.arcName") && ndSrc.includes("生态穹顶 X-") && ndSrc.includes("Arcology X-");
console.log((okArc ? "✓" : "✗") + " 邻居名 Arcogy X-n 显示转中文（生态穹顶 X-n）");
if (!okArc) process.exitCode = 1;


/* 外交页邻居描述要带 地狱主义 / 真·堕落飞升主义 中文名 */
const ndDisp = fs.readFileSync(path.resolve(srcRoot, "neighbor", "neighborDisplay.js"), "utf8");
const ndDesc = fs.readFileSync(path.resolve(srcRoot, "neighbor", "neighborDescription.js"), "utf8");
const okRelFS = ndDisp.includes("FSInfernal: \"地狱主义\"") && ndDisp.includes("FSAscension: \"飞升主义\"")
	&& ndDesc.includes("FSInfernal") && ndDesc.includes("FSAscension") && ndDesc.includes("真飞升主义") && ndDesc.includes("堕落飞升主义");
console.log((okRelFS ? "✓" : "✗") + " 邻居描述接入 地狱主义 / 真·堕落飞升主义 中文名");
if (!okRelFS) process.exitCode = 1;
