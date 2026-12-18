// cSpell:ignore maskirovka

App.Intro.takeoverTarget = function() {
	const slavesImported = getSlaves().filter(s => s.newGamePlus === 1);
	if (slavesImported.size > 0) {
		V.retirementAge = Math.max(V.retirementAge, _.max(slavesImported.map(s => s.actualAge)) + 2);
		const highestActualAge = _.max(slavesImported.map(s => s.actualAge));
		const highestPhysicalAge = _.max(slavesImported.map(s => s.physicalAge));
		if (highestActualAge > 65) {
			V.retirementAge = highestPhysicalAge + 2;
			V.policies.retirement.physicalAgePolicy = 1;
			if (highestPhysicalAge > 65) {
				V.retirementAge = highestActualAge + 2;
				V.policies.retirement.physicalAgePolicy = 0;
			}
		}
	}
	const node = new DocumentFragment();
	const r = [];

	r.push(`在你部署`);
	if (V.PC.rumor === "wealth") {
		r.push(`financial reserves that`);
	} else if (V.PC.rumor === "diligence") {
		r.push(`精心构思的计划，`);
	} else if (V.PC.rumor === "force") {
		r.push(`mercenaries and`);
		if (V.continent === "Eastern Europe") {
			r.push(`maskirovka`);
		} else {
			r.push(`cover plan`);
		}
		r.push(`that`);
	} else if (V.PC.rumor === "social engineering") {
		r.push(`巧妙的社交操控，`);
	} else {
		r.push(`你寄予希望的乐观计划`);
	}
	r.push(`要让你接管一座生态建筑，你需要选择一个目标。有多座防御薄弱的生态建筑可供你`);
	if (V.PC.rumor === "wealth") {
		r.push(`试图敌意收购`);
	} else if (V.PC.rumor === "diligence") {
		r.push(`work to take over`);
	} else if (V.PC.rumor === "force") {
		r.push(`attack`);
	} else if (V.PC.rumor === "social engineering") {
		r.push(`infiltrate`);
	} else {
		r.push(`aspire to take over`);
	}
	r.push(`有相当大的成功机会。自由城市是动荡不安的地方，即使与世界其他地区的混乱状况相比也是如此。总有一些生态建筑的主人濒临失败，你可以把其中一个作为目标。`);
	if (V.PC.career === "arcology owner") {
		r.push(`（既然你以前<span class="springgreen">拥有过生态建筑，</span>你能识别出的潜在目标生态建筑比新手更多。）`);
	}
	r.push(`另一方面，生态建筑每天都在建造，其所有者的控制权往往并不明确。`);

	r.push(App.UI.DOM.makeElement("div", `你要以哪座生态建筑为目标？`, ["intro", "question"]));
	App.Events.addParagraph(node, r);

	const arcologiesNode = App.UI.DOM.appendNewElement('div', node);

	const generateArcologiesSet = (container) => {
		const card = App.UI.DOM.appendNewElement("div", container, null, ["card"]);
		card.append(App.UI.DOM.passageLink(
			"一座新建的生态建筑",
			"Terrain Intro",
			() => V.targetArcology.fs = "New"
		));
		App.UI.DOM.appendNewElement("div", card, `随着许多新的生态建筑正在建造，你将能够选择目标生态建筑所在的世界区域以及自由城市的类型。`, ["indent", "note"]);
		App.UI.DOM.appendNewElement("div", card, `推荐新玩家使用。`, ["indent", "note"]);

		container.append(App.Intro.generateEstablishedArcologies(true));
	};

	generateArcologiesSet(arcologiesNode);

	node.append(App.UI.DOM.link('Consider more options', () => {
		arcologiesNode.innerHTML = '';
		generateArcologiesSet(arcologiesNode);
	}));

	return node;
};
