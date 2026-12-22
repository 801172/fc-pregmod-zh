App.Events.recFSSupremacistTwo = class recFSSupremacistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSSupremacist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const pram = {disableDisability: 1};
		if (V.arcologies[0].FSSubjugationistRace !== 0) {
			pram.race = V.arcologies[0].FSSubjugationistRace;
		} else {
			const races = App.Utils.getRaceArrayWithoutParamRace(V.arcologies[0].FSSupremacistRace);
			pram.race = races.random();
		}
		const slave = GenerateNewSlave(null, pram);
		slave.origin = `$He错误地嫁进了${V.arcologies[0].FSSupremacistRace}的社区，随后被绑架并卖给了你。`;
		slave.devotion -= 40;
		slave.trust = random(-45, -25);
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		const {
			him, woman, wife
		} = getPronouns(slave);
		r.push(`自从你引导${V.arcologies[0].name}信奉${V.arcologies[0].FSSupremacistRace}至上主义以来，你就不断收到来自志同道合团体的愈发有用的通讯。旧世界大部分地区陷入混乱，许多怀有极端种族信念的团体正不受大政府道德准则约束地扩张，而你选择站在${V.arcologies[0].FSSupremacistRace}一方，便自动将自己纳入了遍布全球的同类组织网络。你收到了其中一个团体的通讯。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`看来他们镇上有个男人犯了错，娶了一个种族背景不受欢迎的${woman}，而这个团体已经介入，要终结这种令人反感的结合。不过，尽管他们可能是冷酷无情的义警，却不认为自己是杀人犯。他们有意把这位曾经的${wife}以固定价格卖给你，不问任何问题。消息中还附有一份奴隶档案，详细说明他们提供的这件“人形财产”。那女人被剥光了衣服，浑身沾满污秽，嘴里塞着破布，被绑在一张破旧的木桌上，双腿张开，阴毛被剃得精光，阴道和肛门被涂满黏稠的猪油，任人摆布。她的脸上布满淤青和血痕，眼神呆滞，仿佛已经失去了灵魂，只是一具等待被处置的肉体。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役 ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`一架明显是临时拼凑的垂直起降飞行器抵达 ${V.arcologies[0].name}，播发着一串不稳定的敌我识别代码。看来这群人还没完全掌握航空旅行的精妙之处。这架飞行器似乎无法完成精准降落到指定停机坪的精细操作：它只是悬停着`);
			if (V.showInches === 2) {
				r.push(`六英尺`);
			} else {
				r.push(`两米`);
			}
			r.push(`离开垫子五秒钟，足以把一个明显装着挣扎人形的帆布袋从侧门推出去。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`一架明显是临时拼凑的垂直起降飞行器抵达 ${V.arcologies[0].name}，播发着一串不稳定的敌我识别代码。看来这群人还没完全掌握航空旅行的精妙之处。这架飞行器似乎无法完成精准降落到指定停机坪的精细操作：它只是悬停着`);
			if (V.showInches === 2) {
				r.push(`六英尺`);
			} else {
				r.push(`两米`);
			}
			r.push(`从停机坪上离开，用五秒钟把一个显然装着挣扎着、发出微弱呜咽声的人形的帆布袋从侧门推出去。你决定做简单的事，把袋子留在原处。买方的代理人可以处理它。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
