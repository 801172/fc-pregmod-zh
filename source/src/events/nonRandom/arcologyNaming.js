App.Events.PArcologyNaming = class PArcologyNaming extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.arcologies[0].name.indexOf("Arcology ") !== -1,
		];
	}

	get eventName() {
		return "Arcology Naming";
	}

	execute(node) {
		let r = [];
		r.push(`作为一个摆脱了政府监管负担的社会，自由城市的生态建筑群是社会演化和企业扩张能够迅速发生的地方。即便如此，在你通过……获得所有权之后，与你的前任相比，这座生态建筑群在你的任期内改善的速度仍然快得惊人，`);
		if (V.PC.rumor === "wealth") {
			r.push(`a leveraged buyout,`);
		} else if (V.PC.rumor === "diligence") {
			r.push(`努力工作与能力，`);
		} else if (V.PC.rumor === "force") {
			r.push(`一些暴力事件，`);
		} else if (V.PC.rumor === "social engineering") {
			r.push(`对心理学的创造性运用，`);
		} else if (V.PC.rumor === "luck") {
			r.push(`an incredible opportunity,`);
		}
		r.push(`简直令人惊叹。其他生态建筑要花很多年才能沿着非严格保守的路线发展，而有着这种背景的生态建筑所有者也不止你一个`);
		if (isPCCareerInCategory("wealth")) {
			r.push(`of substantial wealth.`);
		} else if (isPCCareerInCategory("capitalist")) {
			r.push(`in business.`);
		} else if (V.PC.career === "mercenary") {
			r.push(`在私人承包的世界里。`);
		} else if (V.PC.career === "recruit" || V.PC.career === "child soldier") {
			r.push(`in the military.`);
		} else if (V.PC.career === "slaver") {
			r.push(`as a slavebreaker.`);
		} else if (V.PC.career === "slave overseer") {
			r.push(`as a slave trainer.`);
		} else if (V.PC.career === "slave tender") {
			r.push(`as a slave tamer.`);
		} else if (V.PC.career === "engineer") {
			r.push(`in arcology engineering.`);
		} else if (V.PC.career === "construction" || V.PC.career === "worksite helper") {
			r.push(`in construction.`);
		} else if (V.PC.career === "medicine" || V.PC.career === "medical assistant") {
			r.push(`在医学与外科方面。`);
		} else if (V.PC.career === "nurse") {
			r.push(`in medicine.`);
		} else if (V.PC.career === "celebrity" || V.PC.career === "rising star" || V.PC.career === "child star") {
			r.push(`在公共场合中。`);
		} else if (V.PC.career === "escort" || V.PC.career === "prostitute" || V.PC.career === "child prostitute") {
			r.push(`涉及许多私人关系。`);
		} else if (V.PC.career === "servant" || V.PC.career === "handmaiden" || V.PC.career === "child servant") {
			r.push(`涉及权贵富豪。`);
		} else if (V.PC.career === "gang" || V.PC.career === "hoodlum" || V.PC.career === "street urchin") {
			r.push(`involving gangs.`);
		} else if (V.PC.career === "BlackHat" || V.PC.career === "hacker" || V.PC.career === "script kiddy") {
			r.push(`涉及神秘的数据泄露。`);
		} else {
			r.push(`in the Free Cities.`);
		}
		r.push(`你想到，这座生态城日益成为这样一个地方：有财力的人可以在你所创造的社会中生活，在奴役他人的同时尽情享受人生；这一点应当被纪念。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`自由城市中任何稍有头脑的奴隶主都知道，言语以及它们所代表的东西蕴含着力量。主人。奴隶。仅这两个词，比任何其他词都更能定义那些在黑暗时代肩负起引领世界前进重任的拱顶城市。现在是时候给自由城市的词典增添一个新词了——一个名字。你的拱顶城市将不再仅仅被称为${V.arcologies[0].name}，一个再平淡无奇、毫无灵感不过的名字。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`从今日起，这座生态建筑将被称为：`);
		App.Events.addParagraph(node, r);
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.makeTextBox(V.arcologies[0].name, (v) => V.arcologies[0].name = v));

		const responses = [];
		responses.push(new App.Events.Result(`Hurrah!`, hurrah, `点击确认你的生态建筑名称，从此永远不变！或者直到你在管理生态建筑时决定再次更改它。`));

		App.Events.addResponses(node, responses);

		function hurrah() {
			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();
			return `你的公民对你将生态建筑命名为${V.arcologies[0].name}反应热烈。他们为家园终于有了真正的名字而自豪。其他自由城市也注意到了，其中一些也取了自己的名字，这再次表明各城市集体超越了旧世界。`;
		}
	}
};
