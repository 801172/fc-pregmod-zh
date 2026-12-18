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
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一封很有意思，即便以那些想成为奴隶的人发来的信息标准来看也是如此。此人既没有生病，也没有受虐待，言谈聪明而直率。`);
		r.push(Spoken(slave, `"我听说过很多关于${V.arcologies[0].name}如何对待奴隶的事，"`));
		r.push(`${he} says.`);
		r.push(Spoken(slave, `“而且，嗯，我不知道你从你所在的地方对旧世界观察得有多密切，但情况相当糟糕。在这里，聪明且上进并不总能让你有吃有穿，甚至不一定能活下来。我既聪明又有上进心，我明白这或许能让我成为${V.arcologies[0].name}里的老鸨、DJ，甚至女班长。我还没蠢到完全依赖这一点，但我愿意抓住这个机会。”`));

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
			r.push(`${He}在整个奴化过程中都以自由${woman}的身份对你说话，但奴化一完成，${he}便停下来等待指示，不再主动开口。${He}不直接看你的脸，而是把${his}的目光保持在更低的位置，站着，满怀期待，随时准备接受命令。${his}作为一个新奴隶，早在你给出任何指示之前就表现得恰到好处，这让你想起了${his}的聪慧。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} speaks to you as a free ${woman} 在整个奴役过程中，但一旦完成, ${he} 停下来，等待指示后才开口。 ${He} 不直视你的脸，而是保持 ${his} gaze lower than that, and stands expectant and ready for commands. You are reminded of ${his} intelligence by ${his} 当买方的代理人前来接管时的那份镇定 ${him}; ${he} 显然盘算着大闹一场会得到 ${him} nothing, and cooperates. You reward this by telling ${him} the truth: ${he}'s been sold to a citizen of ${V.arcologies[0].name} who shares paternalistic beliefs; ${he}'ll be fine.`;
		}
	}
};
