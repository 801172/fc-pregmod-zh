/* test_text_registry.js —— 验证 textRegistry 与 textData 的运行时行为 */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const dir = path.join(__dirname, "..", "plugin");
const sb = { App: {} };
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(dir, "textData.js"), "utf8"), sb);
vm.runInContext(fs.readFileSync(path.join(dir, "textRegistry.js"), "utf8"), sb);

console.log("上下文键：", Object.keys(sb).join(", "));
const T = sb.ReligionText;
if (!T) { console.error("ReligionText 未挂载"); process.exit(1); }

const pr = { He: "她", he: "她", His: "她的", his: "她的", Him: "她", him: "她", girl: "女孩", girlA: "女孩" };
console.log("取文本：", T("rep.piety.rise.L1.1", { name: "小满", pr: pr }));
console.log("取文本2：", T("act.devote.L2.1", { name: "阿棠", pr: pr }));
console.log("缺文本兜底：", T("sac.flesh.L2.3", { name: "x" }));
console.log("兜底可替换：", T("sac.flesh.L2.3", { name: "x" }, "{{name}}被带走了。"));
console.log("插值：", T.interpolate("{{name}}跪着，{{He}}的手在抖，{{his}}背上全是鞭痕。", { name: "阿棠", pr: pr }));
const cov = T.coverage(["rep.piety.rise.L1.1", "ui.label.L0.1", "nope.L0.1"]);
console.log("覆盖率：总", cov.total, "有", cov.have, "缺", cov.missing);
console.log("meta：", JSON.stringify(sb.App.Religion.textDataMeta));
