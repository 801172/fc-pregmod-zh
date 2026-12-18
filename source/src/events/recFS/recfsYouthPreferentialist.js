App.Events.recFSYouthPreferentialist = class recFSYouthPreferentialist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSYouthPreferentialist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 18, disableDisability: 1});
		generateSalonModifications(slave);
		slave.origin = "$He 因走投无路而前来接受您的奴役，$he 害怕自己即将被 $his 那虐待成性的家人奴役到更糟的境地。";
		setHealth(slave, jsRandom(-40, 30), undefined, undefined, 0, 70);
		slave.devotion = random(10, 15);
		slave.trust = random(-55, -75);
		slave.birthWeek = 0; // turns {age} this week
		slave.behavioralFlaw = either("anorexic", "devout", "gluttonous", "hates men", "hates women", "odd");
		slave.sexualFlaw = either("apathetic", "hates anal", "hates oral", "repressed", "shamefast");

		const {
			He,
			his, he, him, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一通不同寻常，只有语音。来电者用低得令人难受的声音解释了原因：${he}再过几天就要满${slave.actualAge}岁了，而且${he}相当确定${his}的家人即将把${him}卖为奴隶。${his}声音中交织的绝望、冷漠与恐惧，连你听了都感到心碎。${He}恳求你做好必要的安排，把${him}变为奴隶。${He}听说过你，也听说过你喜欢年轻的${girl}，而${he}还听说过妓院和拱廊。从${his}的语气和${he}发给你的照片中，几乎看不出什么希望。`);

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
			r.push(`Your slaving network gets ${him} out of ${his} difficult situation without trouble, forwarding ${him} the necessary travel documents. When ${he} arrives, ${he} 明显表现出一个学会避免虐待之人的迹象: ${he} 不主动，没有指令就什么也不做，只是呆呆地站着直到被命令; when told what to do, ${he} does it quickly and carefully. Though ${his} 精神并未崩溃，但有什么死寂的东西潜伏在 ${his} eyes. When ${he} 看着你时，带着受过虐待的动物那种戒备的谨慎。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `Your slaving network gets ${him} out of ${his} difficult situation without trouble, forwarding ${him} the necessary travel documents. When ${he} arrives, ${he} 明显表现出一个学会避免虐待之人的迹象: ${he} 不主动，没有指令就什么也不做，只是呆呆地站着直到被命令; when told what to do, ${he} does it quickly and carefully. When a buyer's agent arrives to take ${him} away, ${he} 头也不回地跟着他。`;
		}
	}
};
