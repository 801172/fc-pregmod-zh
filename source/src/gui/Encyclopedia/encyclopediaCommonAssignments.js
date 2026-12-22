/* TODO: add entries for Nursery */

App.Encyclopedia.Assignments = {
	/**
	 * @returns {DocumentFragment}
	 */
	attendingClasses() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("上课"),
			" 是一项教育奴隶的任务，若有可能可提高其智力。受过教育会提高价值，并对某些工作和领导职位有用。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	confinement() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("Confinement"),
			" 是一项可加速驯服不听话奴隶的工作安排。如果奴隶不够听话，无法工作，而且也不 ",
			App.Encyclopedia.link("unhealthy", "Health"),
			" 足以需要休息，这会让他们更快变得有用。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	fucktoy() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("玩偶服务"),
			"是一项让奴隶保持在主人视线范围内并靠近主人的任务。它主要是为了娱乐，但性玩具可以提高 ",
			App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"),
			" 根据她们的美貌，且玩家角色的注意力可以定向到奴隶身体的各个部位，对幸福的奴隶可能产生恋物效果。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	gloryHole() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("占用 Glory Hole"),
			" 是一项无论奴隶的容貌、技能或感受如何都能靠她们赚钱的工作安排；这并不有趣，也不 ",
			App.Encyclopedia.link("healthy", "Health"),
			" 但对于从原本无用的奴隶身上榨取¤非常有效。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	milking() {
		const fragment = document.createDocumentFragment();

		fragment.append(
			App.Encyclopedia.topic("被挤奶"),
			"这是一个以奴隶的乳房为基础进行哺乳并从中获利的任务，",
			App.Encyclopedia.link("health"),
			"以及激素状态。"
		);
		if (V.seeDicks > 0) {
			fragment.append(" 有睾丸的奶牛也会产生精液。");
		}
		fragment.append(` 从有大胸的奴隶 ${V.seeDicks ? " or balls" : ""} 快速创造利润。`);

		return fragment;
	},

	/**
	 * @returns {DocumentFragment}
	 */
	farming() {
		const fragment = document.createDocumentFragment();
		fragment.append(
			App.Encyclopedia.topic("Farming"),
			" 是一项产生 ",
			App.Encyclopedia.link("food"),
			" 来自你奴隶的辛勤劳作"
		);
		if (V.seeBestiality) {
			fragment.append(" 并且允许你让奴隶与动物交配");
		}
		fragment.append(
			"。还可以通过在以下位置的升级来减少生态建筑维护费 ",
			App.Encyclopedia.link("Farmyard")
		);
		return fragment;
	},

	/**
	 * @returns {DocumentFragment}
	 */
	publicService() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("公共服务"),
			" 是一项任务，会根据奴隶的美貌、性吸引力和技能提升声望。与卖淫非常相似，但获得的是声望而非金钱。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	rest() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("Rest"),
			" 是一种主要用于提升 ",
			App.Encyclopedia.link("health"),
			"。命令你想进行密集改造的奴隶休息可能很有用，因为大多数改造会损害健康。它会与治疗性处置产生协同作用，当两者同时进行时提供额外治疗效果。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	sexualServitude() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("性奴役"),
			" 是一项通过强迫该奴隶为他们提供性服务来取悦其他奴隶的任务。可用于驱使目标奴隶的 ",
			App.Encyclopedia.link("devotion"),
			"迅速上升。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	servitude() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("Servitude"),
			" 是一项根据奴隶的来减少你维护费用的任务 ",
			App.Encyclopedia.link("devotion"),
			". 与其他工作相比，此工作对服从度要求较低，对奴隶身体质量不敏感，也不需要技能；是一个不错的过渡性任务。不寻常的是，低性欲作为仆人是有优势的，因为它减少了分心。哺乳的奴隶在此工作中表现稍好，因为她们可以为其他奴隶提供营养，同时她们丰满的乳房在劳作时不断渗出乳汁，让其他奴隶忍不住想要舔舐、吮吸，甚至在她们跪伏在地上搬运沉重物品时，乳汁会从乳头溢出，沾湿了地面，引来其他奴隶贪婪的目光和舔舐的欲望。"
		);
	},

	/**
	 * @returns {DocumentFragment}
	 */
	whoring() {
		return App.UI.DOM.combineNodes(
			App.Encyclopedia.topic("Whoring"),
			" 是一项基于奴隶的美貌、性吸引力和技能来赚钱的任务。好的妓女需要很长时间来训练和美化，但最终会变得非常赚钱。"
		);
	}
};

App.Encyclopedia.addArticle("奴隶分配", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push("奴隶指派被分为普通指派和");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("领导职位", "领导职位"), "."));
	App.Events.addParagraph(frag, r);

	App.UI.DOM.appendNewElement("p", frag, "在下方选择更具体的条目：");

	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("上课", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.attendingClasses());
	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Schoolroom")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("Confinement", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.confinement());
	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Cellblock")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("Fucktoy", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.fucktoy());
	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Master Suite")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("暗道", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.gloryHole());
	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Arcade")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("Milking", function() {
	const frag = document.createDocumentFragment();
	const r = [];

	r.push(App.Encyclopedia.Assignments.milking());

	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Dairy")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("Farming", function() {
	const frag = document.createDocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.farming());

	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Farmyard")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("公共服务", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.publicService());

	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Club")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("Rest", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.rest());

	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Spa"),
			", ", App.Encyclopedia.link("Clinic")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("性奴役", App.Encyclopedia.Assignments.sexualServitude, "assignmentCommon");

App.Encyclopedia.addArticle("Servitude", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.servitude());

	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Servants' Quarters")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addArticle("Whoring", function() {
	const frag = new DocumentFragment();
	const r = [];
	r.push(App.Encyclopedia.Assignments.whoring());

	r.push(App.UI.DOM.makeElement("span",
		App.UI.DOM.combineNodes("关联设施： ", App.Encyclopedia.link("Brothel")),
		"note"));
	frag.append(...App.Events.spaceSentences(r));
	return frag;
}, "assignmentCommon");

App.Encyclopedia.addCategory("assignmentCommon", function() {
	const r = [];
	r.push(App.Encyclopedia.link("常见任务", "奴隶分配"));
	r.push(App.Encyclopedia.link("职业经验"));
	r.push(App.Encyclopedia.link("上课"));
	r.push(App.Encyclopedia.link("Confinement"));
	r.push(App.Encyclopedia.link("Farming"));
	r.push(App.Encyclopedia.link("Fucktoy"));
	r.push(App.Encyclopedia.link("暗道"));
	r.push(App.Encyclopedia.link("Milking"));
	r.push(App.Encyclopedia.link("公共服务"));
	r.push(App.Encyclopedia.link("休息"));
	r.push(App.Encyclopedia.link("奴役，性相关", "性奴役"));
	r.push(App.Encyclopedia.link("Servitude"));
	r.push(App.Encyclopedia.link("Whoring"));
	return App.UI.DOM.generateLinksStrip(r);
});
