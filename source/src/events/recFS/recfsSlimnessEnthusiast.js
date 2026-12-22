App.Events.recFSSlimnessEnthusiast = class recFSSlimnessEnthusiast extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSSlimnessEnthusiast > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 25, maxAge: V.retirementAge, ageOverridesPedoMode: 1, disableDisability: 1
		});
		generateSalonModifications(slave);
		slave.origin = "$He把$himself交给你奴役，因为$he觉得你的生态建筑最适合一个有着$his外貌的$woman。";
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
		slave.career = App.Data.Careers.General.educated.random();
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.intelligence = random(51, 95);
		slave.intelligenceImplant = 15;
		slave.teeth = "normal";
		slave.pubicHStyle = "waxed";
		slave.underArmHStyle = "waxed";
		slave.behavioralFlaw = "arrogant";

		const {
			His, He,
			his, he, him, himself, woman, girl
		} = getPronouns(slave);
		const {say} = getEnunciation(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 3000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自一个异常富裕的地区。看来打电话的 ${woman} 外表颇有贵族气派，如今却陷入了困境，并做了明智的事：抢在 ${his} 的债权人之前，把 ${himself} 卖为奴隶。奴役 ${him} 会比平时更贵，但似乎值得。${He} 谈吐得体，看起来既受过教育又聪明。更妙的是，尽管已步入中年，${he} 却保养得极好，是一位高挑、纤细而优雅的美人，那张脸必定让年纪只有 ${his} 一半的 ${girl} 们羡慕不已。${He} 对这一切心知肚明，${himself}，而且 ${say}s，`);
		r.push(Spoken(slave, `"我听说你欣赏苗条的${woman}；如果我注定要沦为奴隶，${(V.PC.title !== 0) ? "sir" : "ma'am"}，我很乐意避免太多植入物。我明白${V.arcologies[0].name}对我这种处境的人来说是个不错的地方。"`));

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
			r.push(`${He} 到来时为自己穿着${his}精美衣物而道歉。`);
			r.push(Spoken(slave, `"对不起，"${he}难过地道歉，`));
			r.push(Spoken(slave, `"但我想最后一次穿上我最好的那件。"`));
			r.push(`${He} 叹了口气，挺直 ${his} 的肩膀，明显让 ${himself} 坚定起来。`);
			r.push(Spoken(slave, `“作为自由的${woman}，我要说——这是我作为自由的${woman}最后一次能说点什么的机会——对于一个邪恶的蓄奴寡头来说，你长得挺好看。”`));
			r.push(`${He} 说最后这句话时，${his} 嘴角带着一丝微笑，${his} 的声音里透着丰富的幽默感。`);
			r.push(Spoken(slave, `"要是我们上周在某个不错的派对上见过，我可能就向你搭讪了。不过我想现在说这个也没意义了。"`));
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He} 到来时为自己穿着${his}精美衣物而道歉。`);
			r.push(Spoken(slave, `"对不起，"`));
			r.push(`${he} 悲伤地道歉，`);
			r.push(Spoken(slave, `"但我想最后一次穿上我最好的那件。"`));
			r.push(`${He}叹了口气，挺起${his}的肩膀，明显让${himself}镇定下来。${He}正要慷慨陈词，一名买家的代理人却赶来把${him}匆匆带走。${His}脸色一沉，${he}琢磨着什么，大概是在准备一句非常刻薄的话，但还没等${he}说出口，那名代理人就把一个袋子套到了${his}头上，此后便再也听不到${he}的声音了。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
