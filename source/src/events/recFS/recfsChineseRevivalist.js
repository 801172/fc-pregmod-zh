App.Events.recFSChineseRevivalist = class recFSChineseRevivalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSChineseRevivalist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 26, maxAge: 42, disableDisability: 1, ageOverridesPedoMode: 1
		});
		slave.origin = "$He把$himself送给你做奴隶，因为$he认为$he在你的奴隶中会有晋升的前景。";
		slave.devotion = random(30, 35);
		slave.trust = random(30, 35);
		slave.career = "a businesswoman";
		setHealth(slave, jsRandom(10, 30), undefined, undefined, 0, 0);
		slave.face = 15;
		slave.skill.oral = random(15, 40);
		slave.skill.anal = random(15, 40);
		slave.skill.whoring = random(15, 40);
		slave.skill.entertainment = random(15, 40);
		slave.intelligence = random(51, 95);
		slave.intelligenceImplant = 15;
		slave.teeth = "normal";
		slave.behavioralFlaw = either("arrogant");
		const {
			He,
			his, he, him, himself, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自一间办公室，你忍住去确认${V.assistant.name}是否误判了一通商务通讯的冲动。来电者是一位中年${woman}，相貌不差，脸上布满压力和忧虑的纹路。${He}把${himself}扶起来，说道，`);
		r.push(Spoken(slave, `"我想申请成为你的奴隶。"`));
		r.push(`这句荒谬的话让${he}露出一丝苦涩的笑意，但${he}继续说道，`);
		r.push(Spoken(slave, `“生意上的情况使这无法避免。我拥有相当多的技能和经验，而且据我了解，你重视这类东西。”`));
		r.push(`${He}转交${his}的资质材料：内容全面而坦率，甚至包括${his}的性技巧，仿佛那不过是另一项商业资产。从某种意义上说，确实如此。`);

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
			r.push(`${He}穿着一套朴素结实的衣服到来，${he}显然早有预料，穿上它就为了立刻脱掉、再也不见。${He}尽${he}所能配合奴役流程，${his}目光自信而警觉。${He}显然在盘算如何在这个新地方往上爬，而${he}格外留意着，随着办公室里业务往来的人流起落，你的各个奴隶第一次进入${his}的视野。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} 到来后，走完了 ${his} 的奴役流程，尽 ${his} 最大努力讨好 ${himself}。当买家的代理人到来时，${he} 立刻明白 ${he} 已被卖掉。${He} 有一瞬间露出懊悔的神情，显然意识到你从未承诺过不做这种事，而且这样的承诺无论如何也毫无价值。${He} 毫不犹豫地把 ${his} 注意力转向代理人，尽 ${his} 最大努力改善 ${his} 急剧变化的处境。`;
		}
	}
};
