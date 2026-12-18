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
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;

		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一条很有趣，即使按照那些想成为奴隶的人发来的信息标准来看也是如此。此人是一名看起来普通的${woman}，既没有患病，也没有明显遭受虐待的痕迹。`);
		r.push(Spoken(slave, `"我听说过很多关于${V.arcologies[0].name}如何对待奴隶的事，"`));
		r.push(`${he} says.`);
		r.push(Spoken(slave, `“而且，嗯，我不知道你在那边对旧世界的关注有多密切，但那里情况相当糟。攒一辈子的钱也未必能让你吃饱穿暖，甚至未必能让你活下去。我从来没有过多少，现在更少了，我宁愿在${V.arcologies[0].name}做你的奴隶，也不愿在家乡流落街头。”`));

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
			r.push(`${He}在奴役过程中一直以自由${woman}的身份与你交谈，但一旦完成，${he}就停止说话，等待指令后才开口。${He}在家乡${his}的生活中可能没什么前途，但如果${he}保持这种顺从，${he}会完全适应自由城市这里。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} speaks to you as a free ${woman} 在整个奴役过程中，但一旦完成, ${he} 停下来，等待指示后才开口。 ${He} 可能在……没有多少前途 ${his} life back home, but if ${he} remains this obedient ${he}'ll fit right in here in the Free Cities. When the purchasing agent arrives ${he} is momentarily surprised but not alarmed; ${he} figures ${he}'s been sold to a citizen of ${V.arcologies[0].name} 与你抱有同样家长式观念的人。`;
		}
	}
};
