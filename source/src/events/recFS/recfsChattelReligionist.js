App.Events.recFSChattelReligionist = class recFSChattelReligionist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSChattelReligionist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {minAge: 16, maxAge: 42, disableDisability: 1});
		slave.origin = "$He出于宗教信仰将$himself献出为奴。";
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(10, 30), undefined, undefined, 0, 0);
		slave.devotion = random(15, 45);
		slave.trust = random(60, 75);
		slave.behavioralFlaw = "devout";
		slave.sexualFlaw = "repressed";

		const {
			He,
			his, he, him, himself, girl, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这个有点奇怪；它只是恳求你当面接见，并向你提供发信人的 "unworthy body" 作为报酬。当你在 ${him} 到来时偷偷扫描 ${he} 以确保这不是某种袭击，但 ${he} 只不过是一个穿着保守服装的正常 ${girl}。当被允许进入你的办公室后，${he} 立即脱下 ${his} 的衣服，在你的办公桌前跪下，并将 ${his} 的额头贴在地上。`);
		r.push(Spoken(slave, `"${(V.PC.title !== 0) ? "Sir" : "Ma'am"},"`));
		r.push(`${he} says,`);
		r.push(Spoken(slave, `"请接受我作为你的奴隶。我是个可悲的妓女，充满罪恶，自由对我来说是一种负担。请让我从这种折磨中解脱，并接受我为您效劳。"`));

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
			r.push(`${He}在你接受${his}的奴役时发出一声痉挛般的抽泣，并在你完成奴役手续时表现得极为卑躬屈膝。你的检查发现了几处轻微的自残迹象——咬过的指甲、咬破的嘴唇等等。但尽管如此，可怜的${woman}脸上却浮现出一种非凡的平静。${He}耐心地等待着你的意愿暗示，`);
			if (canAchieveErection(slave)) {
				r.push(`${his} 阴茎痛苦地勃起`);
			} else if (slave.dick > 0) {
				r.push(`前液从${his}柔软的鸡巴滴落`);
			} else {
				r.push(`${his} 肉体明显湿润`);
			}
			r.push(`一想到${he}确信是${his}义务的奴性性爱，便`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He}在你接受${his}的奴役时发出一声痉挛般的啜泣，并在你办完奴役手续时表现得令人难堪地谄媚。当${his}买家前来带走${him}时，这一认知令${him}痛苦不堪，但${he}几乎在${his}的悲伤反应刚出现在${his}脸上时便将其抹去。${He}明显挺直了${himself}，显然是在告诉${himself}，服侍一个主人和服侍另一个主人同样正当。`;
		}
	}
};
