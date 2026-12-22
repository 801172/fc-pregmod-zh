App.Events.recFSBodyPurist = class recFSBodyPurist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSBodyPurist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1, race: "nonslave"});
		slave.origin = "$He为进入一座植入体不常见的生态建筑，主动提出让$himself自愿为奴，因为$he害怕手术。";
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 0);
		slave.devotion = random(-15, 15);
		slave.trust = random(-15, 15);

		const {
			He,
			his, he, him, himself
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const {title: Master, say} = getEnunciation(slave);
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这个来自另一座生态建筑，这相当不寻常。呈现在你面前的是一位外表相当普通、但明显贫穷的自由公民。${He}沮丧地说，`);
		r.push(Spoken(slave, `我只剩下最后几¤了，${V.PC.title !== 0 ? "sir" : "ma'am"}。这里的老板，他今天晚点就要把我变成奴隶了。我就是知道。他给他的奴隶们灌满硅胶，直到他们看起来像他妈的芭比娃娃。`));
		r.push(`${He} 恐惧地发抖。`);
		r.push(Spoken(slave, `"你不会那样做吧？如果我必须当一个性玩具，我也不想先被切割。"`));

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
			r.push(`当${he}到来时，很明显${he}对这种状况并不特别满意，但${him}明显感到些许宽慰。被问及此事时，${he} ${say}s，`);
			r.push(Spoken(slave, `“我真的讨厌动手术这个念头，尤其是植入手术，${Master}。只是——想到这里面要塞些假玩意儿——”`));
			r.push(`${he}轻轻揉了揉${his}的胸口`);
			r.push(Spoken(slave, `"— Ugh."`));
			r.push(`${He} 对 ${himself} 苦涩地笑了笑，然后又揉了揉 ${his} 的胸口，带着恐惧与邀请交织的神情看着你。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, it's obvious that ${he} 对这种状况并不特别满意，但明显有些如释重负的是 ${him}. 当买家的代理人到来带走时，它便消失了 ${him} away. ${He} 绝望地看着你，恳求知道是谁买下了 ${him}. 你告诉 ${him} 如实说是一位隔着一个生态建筑的富有市民买下的 ${him} as a house slave; 你忘了提及他喜欢大胸，而且并不在乎它们是否天然。`;
		}
	}
};
