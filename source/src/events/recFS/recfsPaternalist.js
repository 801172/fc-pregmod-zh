App.Events.recFSPaternalist = class recFSPaternalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSPaternalist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 42, disableDisability: 1});
		slave.origin = "$He在$he认定你的家长式生态城是比旧世界更适合发展的地方后，自愿成为奴隶。";
		slave.career = App.Data.Careers.General.educated.random();
		setHealth(slave, jsRandom(40, 60), undefined, undefined, 0, 0);
		slave.devotion = random(25, 45);
		slave.trust = random(25, 45);
		slave.intelligence = random(51, 95);
		slave.intelligenceImplant = 15;
		if (slave.physicalAge >= 12) {
			slave.teeth = "normal";
		}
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
		r.push(`这一封很有意思，即便以那些想成为奴隶的人发来的信息标准来看也是如此。此人既没有生病，也没有受虐待，言谈聪明而直率。`);
		r.push(Spoken(slave, `"我听说过很多关于${V.arcologies[0].name}如何对待奴隶的事，"`));
		r.push(`${he} says.`);
		r.push(Spoken(slave, `“而且，嗯，我不知道你从你所在的地方对旧世界观察得有多密切，但情况糟透了，简直惨不忍睹。在这里，哪怕你再聪明再拼命，也未必能填饱肚子、穿上衣服，甚至不一定能活命。我聪明又拼命，我知道这可能让我在${V.arcologies[0].name}里成为老鸨、DJ，甚至女班长。但我不傻到只靠这点就活下去，不过，我愿意赌上一把，哪怕这意味着要被那些男人糟蹋、被那些女人羞辱，甚至被那些低贱的家伙踩在脚下。”`));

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
			r.push(`${He}在整个奴化过程中都以自由${woman}的身份对你说话，但奴化一完成，${he}便停下来等待指示，不再主动开口。${He}不直接看你的脸，而是把${his}的目光保持在更低的位置，站着，满怀期待，随时准备接受命令。${his}作为一个新奴隶，早在你给出任何指示之前就表现得恰到好处，这让你想起了${his}的聪慧。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} 以自由 ${woman} 的身份与你交谈，整个奴役过程中都如此，但一旦完成，${he} 会停下来，等待指示后才开口。${He} 不直视你的脸，而是保持 ${his} 的目光低于那个位置，并站在期待和准备接受命令的姿态。你被提醒起 ${his} 的智慧，就像 ${his} 在买方的代理人前来接管时所表现的那份镇定 ${him}；${he} 显然盘算着大闹一场会得到 ${him} 什么也没有，因此选择合作。你通过告诉 ${him} 真相来奖励这种行为：${he} 已经被卖给了 ${V.arcologies[0].name} 的一位公民，这位公民也持有家长式的观念；${he} 会没事的。`;
		}
	}
};
