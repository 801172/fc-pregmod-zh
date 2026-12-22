App.Events.recFSSlimnessEnthusiastTwo = class recFSSlimnessEnthusiastTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSSlimnessEnthusiast > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 24, disableDisability: 1});
		generateSalonModifications(slave);
		slave.origin = "$He 把 $himself 交给你奴役，以逃避强加给 $him. 的整形手术。";
		slave.boobs = random(4, 6)*50;
		slave.natural.boobs = slave.boobs;
		slave.weight = -20;
		slave.natural.height = random(160, 200);
		slave.height = slave.natural.height;
		slave.face = random(15, 100);
		slave.butt = random(1, 2);
		slave.lips = 0;
		slave.devotion = random(25, 45);
		slave.trust = random(25, 45);
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		if (slave.physicalAge >= 12) {
			slave.teeth = "normal";
		}
		slave.pubicHStyle = "waxed";

		const {
			He,
			his, he, him, woman, women
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 3000;
		const cost = slaveCost(slave) - contractCost;
		const sir = (V.PC.title !== 0) ? `sir` : `ma'am`;
		const {say} = getEnunciation(slave);
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这通电话来自一个公共电话亭，这通常意味着电话另一端的人是一个选择以奴隶身份取代流浪生活的流亡者。然而，当你看到视频通话中的年轻${woman}穿着得体，衣着整洁，甚至带着一丝优雅，你才意识到这并非你想象中的那种潦倒之人。显然，${his}被拖入这般境地的时间还很短，也许仅仅几天，甚至更少。而${he}则毫不犹豫地、几乎是迫不及待地开口，请求被奴役，声音里带着一种近乎卑微的渴望，仿佛他早已在等待这一刻的降临。`);
		r.push(Spoken(slave, `“我男朋友想把我变成某种花瓶，”`));
		r.push(`${he}含着${his}的泪水${say}。`);
		r.push(Spoken(slave, `"我找到了他藏起来的所有手术宣传册，${sir}。但是，"`));
		r.push(`而${he}将${his}纤细的胸部映入眼帘，尽管被${his}上衣遮住，`);
		r.push(Spoken(slave, `“我不想被切开并塞满塑料。我的一个朋友告诉我，你在乎身材好的${woman}，${sir}。我真不该把自己卖给那个混蛋。”`));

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
			r.push(`当${he}到来时，${he}活脱脱是个让${his}力不从心的年轻流浪儿。显然，${he}为逃过动手术而感到庆幸，但${he}对自由城市了解得够多，知道${he}很可能要用长年的性劳役来换取${his}留在这里。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当${he}到来时，${he}活脱脱是个年轻流浪儿，早已超出了${his}的应对能力。显然，${he}为逃过手术刀而松了口气，但${he}对自由都市了解得够多，知道${he}很可能要用长年的性劳役来换取${his}留在此处的资格。一名买主的代理人现身，将${him}带走，${he}低声问是谁买下了${him}。你告诉${him}，是一位市民，他偏爱${women}纤细且未经植入改造。${He}似乎因此松了口气。`;
		}
	}
};
