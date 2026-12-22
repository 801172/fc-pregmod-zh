App.Events.recFSBodyPuristTwo = class recFSBodyPuristTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSBodyPurist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 18, maxAge: 24, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He 从奴隶学校毕业并通过 $his 成年礼后，主动提出让 $himself 自愿接受奴役，因为 $he 听说您对没有植入体的奴隶很好。";
		slave.career = "a student";
		setHealth(slave, jsRandom(-20, 20), 0, 0, 0, jsRandom(10, 30));
		slave.devotion = random(-15, 15);
		slave.trust = random(-15, 15);

		const {
			He, His,
			his, he, him, himself, women, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		const {title: Master} = getEnunciation(slave);
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一名来自一所不太有名望的奴隶学校，这本身并不稀奇，只不过它直接来自一名毕业生。呈现在你面前的是一名外表相当普通的奴隶${girl}。`);
		r.push(Spoken(slave, `"我已经过了成年年龄，" ${he} 高兴地说。"我知道我没那么漂亮，${(V.PC.title !== 0) ? "sir" : "ma'am"}。但是，"`));
		r.push(`并且 ${he}将相机拉回以展示 ${his}完全裸露的身体，`);
		r.push(Spoken(slave, `我体内从来没装过任何塑料玩意儿，反正学校也根本没钱。我在网上查过，发现你很喜欢不用动刀子的${women}，${(V.PC.title !== 0) ? "sir" : "ma'am"}。要是我真的要被谁占有，我希望是像你这样不会把我撕开、不会用手术刀划开我的皮肉的人。`));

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
			r.push(`当${he}到达时，很明显${he}相当高兴。毕竟，奴隶学校为此训练了${him}。当被问及此事时，${he}说，`);
			r.push(Spoken(slave, `“在我之前毕业的一些${girl}被植入了植入物，${Master}。只是——想到这里面有假东西——”`));
			r.push(`${he}轻轻揉了揉${his}的胸口`);
			r.push(Spoken(slave, `"——呃。幸好你不喜欢那个"`));
			r.push(`${He} 对 ${himself} 苦涩地笑了笑，然后又揉了揉 ${his} 的胸口，带着恐惧与邀请交织的神情看着你。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`当${he}到达时，很明显${he}相当高兴。毕竟，奴隶学校为此训练了${him}。当被问及此事时，${he}说，`);
			r.push(Spoken(slave, `“在我之前毕业的一些${girl}被植入了植入物，${Master}。只是——想到这里面有假东西——”`));
			r.push(`${he}轻轻揉了揉${his}的胸口`);
			r.push(Spoken(slave, `"——呃。幸好你不喜欢那个"`));
			r.push(`${He} 苦笑地看着 ${himself}，然后揉了揉 ${his}，又看向胸口，以恐惧与邀请交织的眼神看着你。 ${His} 当买家的代理人前来带走时，那份俏皮劲儿便消失了 ${him} away. ${He} 绝望地看着你，恳求知道是谁买下了 ${him}. 你告诉 ${him} 如实说是一位隔着一个生态建筑的富有市民买下的 ${him} as a house slave; 你忘了提及他喜欢大胸，而且并不在乎它们是否天然。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
