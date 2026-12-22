
/** @returns {DocumentFragment} */
App.Intro.alphaDisclaimer = function() {
	App.Intro.init();
	const node = new DocumentFragment();

	App.UI.DOM.appendNewElement("h2", node, "警告");

	App.UI.DOM.appendNewElement("p", node, `这是一款包含性活动描述、血腥暴力、毒品使用及其他不适合18岁以下人士内容的文本游戏。这是一部虚构作品；任何与真实人物、地点或事件的相似之处均属无意。`, "yellow");

	App.UI.DOM.appendNewElement("h2", node, "欢迎！");

	App.UI.DOM.appendNewElement("p", node, `侧边栏中有游戏内百科全书，可解答大多数基本玩法问题。`);
	App.Events.addParagraph(node, [
		App.UI.DOM.makeElement("span", `对新玩家的重要信息，也是对FC老玩家的提醒：`, "bold"),
		`当向玩家提供一组选择时，`,
		App.UI.DOM.makeElement("span", `继续`, "bold"),
		`左侧边栏顶部的按钮几乎总会保持可用。用它来拒绝所有呈现的选项<span style="font-style:italic">不是作弊。</span>只要它存在，就理应一直存在。它象征着玩家角色以一种优雅而克制的方式，从当前的情境中抽身而出，仿佛在用一种无声的拒绝，将自己从那些令人难以抗拒的诱惑中解脱出来。`
	]);

	App.UI.DOM.appendNewElement("h2", node, "请注意");
	const p = App.UI.DOM.appendNewElement("p", node);
	App.Events.addNode(p, [
		App.UI.DOM.makeElement("span", `这是一个阿尔法版本。`, "bold"),
		`这意味着游戏缺少内容，存在大量漏洞，平衡性不佳，总体处于不完整状态。游戏会保留回合开始时的自动保存。如果您遇到漏洞，我们强烈建议您立即重新加载回合开始时的自动保存。请将您的反馈和漏洞报告提交至 <a class="link-external" href='https://gitgud.io/pregmodfan/fc-pregmod/issues/' target='_blank'>此处</a>。请考虑附上存档文件和问题截图。`,
	], "div");
	App.Events.addNode(p, [`Pregmod 是对原版 <i>Free Cities</i> ${V.ver} 的修改版本，原版由 FCdev 创建，可在 <a class="link-external" href='https://freecitiesblog.blogspot.com/' target='_blank'>此处</a> 查看。`], "div");


	App.Events.addNode(p, [`模组版本：${V.pmodVer}，构建：${V.releaseID}${App.Version.commitHash ? `, commit: ${App.Version.commitHash}` : ``}`], "div", "note");
	App.Events.addNode(p, [`4.0.0 是 alpha 版本。这意味着新的玩家内容只有最基础的实现。`], "div", "bold"); /* remove me with 4.0.0! */

	App.Events.addResponses(node, [
		new App.Events.Result(`更多版本信息`, versionInfo)
	]);

	App.UI.DOM.appendNewElement("p", node, App.UI.DOM.passageLink(
		"我已年满 18 岁，我明白，并且我希望继续",
		"Economy Intro"
	));

	return node;

	/** @returns {DocumentFragment} */
	function versionInfo() {
		const frag = new DocumentFragment();
		App.Events.addNode(frag, [
			App.UI.DOM.makeElement("span", "模组：扩展年龄范围及其他调整 2016-08-30", ["green", "note"]),
			App.UI.DOM.makeElement("span", `+SV`, "darkred"),
		], "div");
		App.UI.DOM.appendNewElement("div", frag, "模组：额外怀孕内容及其他杂项", ["green", "note"]);
		App.UI.DOM.appendNewElement("div", frag, "0.6 之前版本的存档不兼容。", "bold");

		return frag;
	}
};
