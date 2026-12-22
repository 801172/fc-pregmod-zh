App.Events.recFSStatuesqueGlorification = class recFSStatuesqueGlorification extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSStatuesqueGlorification > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {disableDisability: 1});
		generateSalonModifications(slave);
		slave.origin = "$He主动献上$himself并自愿为奴，以免被冷酷的奴隶贩子单独盯上。";
		slave.natural.height = random(200, 264);
		slave.height = Height.forAge(slave.natural.height, slave);
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.geneticQuirks.gigantism = 2;
		slave.devotion = random(15, 20);
		slave.trust = random(0, 10);
		const {
			He,
			his, he, him, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一次不同寻常，只有语音。来电者用痛苦而微弱的声音解释原因：奴隶贩子一直在这一带物色上等货色，而作为基因巨人，${he}知道他们会盯上${him}。${his}声音中交织的绝望、麻木和恐惧令人心碎，连你也不例外。${He}恳求你做出必要安排，把${him}奴役。${He}听说过你，也知道你喜欢高大的${girl}，而${he}还听说过妓院和游乐场。从${his}的语气或${he}发给你的照片里，几乎看不出什么希望。`);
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
			r.push(`当${he}到来时，${he}完全是一副${his}力所能及的模样。显然，${he}因为不再受奴隶贩子摆布而感到些许宽慰，但${he}对自由城邦了解得足够多，知道${he}很可能要通过多年的性劳动来换取${his}在此处的容身之地。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`当${he}到达时，${he}完全是一副超出${his}能力所及的模样。很明显，${he}因为不再受奴隶贩子摆布而感到些许宽慰，但${he}对自由城市了解得足够多，知道${he}很可能会让${his}通过长年的性劳动来换取留在这里的资格。一名买主的代理人出现，带走了${him}，${he}则悄悄问是谁买下了${him}。你告诉${him}，是一名繁育者，打算培育出理想中的巨人血统。`);
			if (slave.dick > 0) {
				r.push(`${He}会成为${his}自己的小后宫的中心，只要${he}能让她们一直因怀孕而肚子鼓胀。`);
			} else {
				r.push(`${He} 大概能在 ${he}'s 退休前怀上 20 次左右，但在此期间 ${he}'ll 会受到娇宠，虽说免不了有点酸痛。`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
