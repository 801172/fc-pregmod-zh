App.Events.recFSPhysicalIdealist = class recFSPhysicalIdealist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSPhysicalIdealist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1});
		slave.origin = "$He在$he认定你的生态建筑是$him获取类固醇的最佳去处后自愿成为奴隶；$he曾允许这些类固醇定义$his的人生。";
		slave.career = App.Data.Careers.General.uneducated.random();
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 20);
		slave.muscles = 100;
		slave.addict = 1;
		slave.devotion = random(0, 15);
		slave.trust = random(0, 15);
		slave.intelligence = random(-95, -56);
		slave.intelligenceImplant = 0;

		const {
			His, He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`最新一条的主题行拼写错得离谱，但附带的个人资料图片虽然老套，却令人印象深刻，展示了发件人鼓起的粗壮二头肌，青筋在条纹分明的肌肉上游走。把${his}的情况从${him}口中问出来颇费周折，因为${he}几乎连两个能用的神经元都凑不齐。看来${he}服用了不少药物，不限于催情药和类固醇；${he}负担不起这些药；而且${he}对${V.arcologies[0].name}有一种扭曲的印象，把${V.arcologies[0].name}想象成某种崇拜肌肉、充满性与肌肉增长的瓦尔哈拉。听到${him}描述${his}设想中作为你奴隶的生活，你明白了这个白痴为什么想被奴役。如果${his}对奴隶生活的设想准确，<i>你会</i>想被奴役。`);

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
			r.push(`${He} 度过了奴役流程，没弄坏任何东西，主要归功于你越来越恼火的监督。你原本担心，粉碎${his}那些关于成为你奴隶的生活的愚蠢想法会引发一场爆发，但看来${he}的幻想比你想象的少。${He}显然熟悉靠被操来挣取${his}的生活费，并在周围晃悠，漫不经心地展示肌肉，显然想知道你什么时候才继续动手。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} 度过了奴役流程，没弄坏任何东西，主要归功于你越来越恼火的监督。${His} 的买家代理到达，要把${him}带走，这位可怜的男人花了十分钟才让${his}的榆木脑袋弄明白情况。他看到${him}的怒火开始升腾，因为${he}意识到${he}是如何被骗的，但他出手很快，在${he}来得及做任何事之前，已经拔出电击枪并发射。那婊子发出一声洪荒般的怒吼，${he}则僵直如木板，重重摔倒在地。`;
		}
	}
};
