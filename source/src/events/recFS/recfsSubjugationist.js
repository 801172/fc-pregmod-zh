App.Events.recFSSubjugationist = class recFSSubjugationist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSSubjugationist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 18, maxAge: 42, disableDisability: 1, race: V.arcologies[0].FSSubjugationistRace
		});
		generateSalonModifications(slave);
		slave.origin = "$He因为蠢到去参观一个不喜欢$his这类人的生态建筑，而遭到殴打、性侵，最终被奴役。";
		setHealth(slave, jsRandom(-80, -60), jsRandom(20, 30), jsRandom(0, 10), Math.max(normalRandInt(1, 0.5), 0), jsRandom(40, 90));
		slave.trust = random(-45, -25);
		slave.devotion = random(-75, -65);
		slave.anus = random(1, 2);
		const {
			his, he, him
		} = getPronouns(slave);
		const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		if (V.arcologyUpgrade.drones > 0) {
			r.push(`Your security drones`);
		} else {
			r.push(`你雇用的保安`);
		}
		r.push(`在不需要你指示，甚至根本不通知你的情况下，平息生态建筑最底层、最贫穷区域的一场小骚乱。${capFirstChar(V.assistant.name)}很擅长筛选事件，只把需要你知道的情况上报，因此你通常把小事交给${hisA}自行决定。这一次，${V.assistant.name}直到明显看出那场斗殴导致有人受伤昏迷后，才通知你。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这起暴力事件似乎是出于种族动机。${V.arcologies[0].FSSubjugationistRace} 受害者被当众鸡奸，留下满身淤伤、流血不止，${his} 衣服被撕掉，被打得不省人事，${his} ${slave.skin} 皮肤上还被人粗陋地写满了反 ${V.arcologies[0].FSSubjugationistRace} 标语。看来 ${he} 是进入了这座生态建筑，尽管这里对自由身的 ${V.arcologies[0].FSSubjugationistRace} 亚人有着严厉的惩罚。你可以轻易地奴役 ${him} 以抵偿 ${his} 的医疗费用；不过无论情况如何，大概没人会反对你奴役一个 ${his} 同类。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Enslave ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`奴役过程安静得令人失望，因为${he}仍昏迷不醒。到今天早上为止，${he}还是生态建筑中最后一批自由的${V.arcologies[0].FSSubjugationistRace}人之一。现在${he}只是劣等种族最新的性奴隶，占据了${his}应有的位置。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `采购代理公事公办，甚至有些匆忙。那个毫无反应的奴隶接受了一番简单的检查，有人卖力地用手指探查了各个孔洞，随后便被匆匆带走。这很合宜。`;
		}
	}
};
