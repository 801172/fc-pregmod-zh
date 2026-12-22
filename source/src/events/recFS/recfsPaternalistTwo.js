App.Events.recFSPaternalistTwo = class recFSPaternalistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSPaternalist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1});
		slave.origin = "$He在$he认定你的家长式生态城是比旧世界更适合居住的地方后，自愿成为奴隶。";
		setHealth(slave, jsRandom(40, 60), undefined, undefined, 0, 0);
		generateSalonModifications(slave);
		slave.devotion = random(25, 45);
		slave.trust = random(25, 45);

		const {
			He,
			his, he, him, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;

		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一条很有趣，即使按照那些想成为奴隶的人发来的信息标准来看也是如此。此人是一名看起来普通的${woman}，既没有患病，也没有明显遭受虐待的痕迹。`);
		r.push(Spoken(slave, `"我听说过很多关于${V.arcologies[0].name}如何对待奴隶的事，"`));
		r.push(`${he} says.`);
		r.push(Spoken(slave, `“而且，嗯，我不知道你在那边对旧世界的关注有多密切，但那里情况糟得简直无法想象。一辈子省吃俭用，也未必能填饱肚子、穿上衣服，甚至不一定能活命。我过去就一无所有，现在更是穷得只剩骨头。我宁愿在${V.arcologies[0].name}做你的奴隶，被你鞭打、羞辱、榨干每一滴血汗，也不愿再回到家乡，像条狗一样在街头苟延残喘，饿着肚子，被那些冷漠的人踩在脚下。”`));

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
			r.push(`${He}在奴役过程中一直以自由${woman}的身份与你交谈，但一旦完成，${he}就停止说话，等待指令后才开口。${He}在家乡${his}的生活中可能没什么前途，但如果${he}保持这种顺从，${he}会完全适应自由城市这里。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} 以自由 ${woman} 的身份与你交谈，整个奴役过程中都如此，但一旦完成，${he} 会停下来，等待指示后才开口。${He} 可能在……没有多少前途的 ${his} 生活中，但若 ${he} 保持这种顺从，${he} 就会很适合在这里的自由城市生活。当购买代理到达时，${he} 短暂地感到惊讶但并未惊慌；${he} 想到 ${he} 已经被卖给了 ${V.arcologies[0].name} 的一位公民，这位公民与你抱有同样的家长式观念。`;
		}
	}
};
