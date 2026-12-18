App.Intro.PCRumorIntro = function() {
	const node = new DocumentFragment();

	delete V.showSecExp;

	App.Events.addParagraph(node, [
		`你是谁，必须由你通过自己的行动来定义。一旦你拥有了一座生态建筑，就没有人能再对你进行道德评判。在自由城市这个勇敢的新世界里，你将可以自由地把自己定义为你所作所为的总和，而不是过去的产物。作为生态建筑所有者，第一个决定你是谁的选择，就是你获取它的方式。`,
		App.UI.DOM.makeElement("span", `你会采取什么方式？`, ["intro", "question"])
	]);

	makeOption(
		"明智地使用资金", "wealth",
		App.Events.makeNode([`开局拥有 <span class="cash inc">额外资金，</span>，因为你富有到足以买下一座生态建筑。`])
	);

	makeOption(
		"辛勤与勤勉", "diligence",
		App.Events.makeNode([`新奴隶会<span class="hotpink">少恨你一些，</span>因为大家会知道你是靠努力工作才获得这个地位的。`])
	);

	makeOption(
		"无情地使用武力", "force",
		App.Events.makeNode([`新奴隶<span class="gold">会更加惧怕你，</span>因为关于你暴力接管的谣言必然会四处流传。`])
	);

	makeOption(
		"Clever social engineering", "social engineering",
		App.Events.makeNode([`开局解锁 <span class="positive">第一个社会选项，</span>，因为你操纵了生态建筑的市民。`])
	);

	makeOption(
		"Blind luck", "luck",
		App.Events.makeNode([`从<span class="positive">良好的声望</span>开始，因为你意外掌权的故事将会广为人知。`])
	);

	return node;

	function makeOption(linkTitle, rumor, desc) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink(
			linkTitle,
			"Takeover Target",
			() => V.PC.rumor = rumor
		));

		App.UI.DOM.appendNewElement("div", node, desc, ["indent", "note"]);
	}
};
