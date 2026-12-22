App.Events.recFSArabianRevivalist = class recFSArabianRevivalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSArabianRevivalist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}
	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 25, maxAge: Math.max(25, V.retirementAge-5), ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He将$himself献给为您为奴，因为$he认为您的后宫$his获得善待的最佳希望。";
		slave.devotion = random(30, 35);
		slave.trust = random(30, 35);
		slave.career = "a professor";
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(10, 30), undefined, undefined, 0, 0);
		slave.face = random(15, 100);
		slave.skill.oral = 35;
		slave.skill.anal = 15;
		slave.skill.whoring = 0;
		slave.skill.entertainment = 100;
		slave.intelligence = random(51, 95);
		slave.intelligenceImplant = 15;
		slave.teeth = "normal";
		slave.sexualFlaw = either("idealistic");

		const {
			He,
			his, he, him, girl, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自旧世界的一所大学。来电者出人意料，是一位美丽的${woman}，年纪约莫${his}三十多岁，口音婉转悦耳，用词文雅。`);
		r.push(Spoken(slave, `"我害怕，"`));
		r.push(`${he} 悲伤地说，`);
		r.push(Spoken(slave, `“对我来说，已经沦落到奴隶的地步了。我不再是${girl}，但我还能说自己有几分姿色——丰满的胸脯、修长的双腿、柔软的肌肤，每一寸都足以让人沉沦。我知道许多故事，也能巧妙地讲述；我擅长唱歌跳舞，舞动时裙摆飞扬，腰肢扭动，让人移不开眼。我知道你并不是在找一位山鲁佐德，但我可以扮演她的角色，用我的身体和才智取悦你。我也并不天真；我知道苏丹既享受她的身体，也欣赏她的才智，而在那些方面我也并非不熟练——我能让男人在床榻上呻吟，用我的舌头、我的手、我的双腿，将他们彻底驯服。”`));
		r.push(`${He} 直视着你的眼睛。`);
		r.push(Spoken(slave, `"我可以加入你的后宫吗？我会尽力让它更温暖。"`));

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
			r.push(`在奴役过程中，你对${him}的评价逐渐上升：${he}毫无怨言地脱下并丢弃了${his}保守的商务装，赤身站在你面前，顺从地执行指令，毫不慌乱。${his} ${App.Desc.eyesColor(slave)}中闪过一丝难以解读的光芒：紧张？兴奋？甚至是挑战？也许${he}甚至觉得这是一场冒险。而它确实将会是一场冒险。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} 到来后，毫不闹腾地走完了 ${his} 的奴役流程。当买家的代理人到来时，${he} 立刻明白 ${he} 已被卖掉。${He} 有一瞬间露出懊悔的神情，显然意识到你从未承诺过不做这种事，而且这样的承诺无论如何也毫无价值。${He} 完美地使出 ${him} 唯一能奏效的侮辱手段：从那一刻起完全无视你，但对代理人却一丝不苟地服从。`;
		}
	}
};
