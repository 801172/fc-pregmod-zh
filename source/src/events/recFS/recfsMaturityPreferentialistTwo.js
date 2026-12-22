App.Events.recFSMaturityPreferentialistTwo = class recFSMaturityPreferentialistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSMaturityPreferentialist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 36, maxAge: 55, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He 被 $his 的儿子卖给你，以便为他的生意筹集资金。";
		slave.boobs = random(4, 6)*200;
		slave.natural.boobs = slave.boobs - 200;
		slave.weight = 20;
		slave.height = random(130, 150);
		slave.face = random(15, 100);
		slave.butt = random(3, 4);
		slave.lips = 15;
		slave.devotion = random(25, 45);
		slave.trust = random(25, 45);
		slave.career = App.Data.Careers.General.educated.random();
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.intelligence = random(51, 95);
		slave.intelligenceImplant = 15;
		slave.teeth = "normal";
		slave.pubicHStyle = "waxed";
		slave.behavioralFlaw = "arrogant";
		slave.counter.birthsTotal = 1;
		const {
			His, He,
			his, he, him, himself, woman, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 3000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自一个中产阶级地区。打来电话的年轻男子似乎生意失败，正通过把气质端庄的母亲卖为奴隶来利用自己最后一项资产。奴役${him}会比平常更贵，但看起来很可能值得。从${his}儿子转发给你的档案来看，${he}既受过良好教育又聪明，这两点都彰显了${his}显赫的家世。更妙的是，${he}像美酒一样越陈越香，是一位身材娇小、曲线丰满的迷人美人，那张脸和胸部必定会让${girl}中比${his}年轻一半的人羡慕不已。${He}清楚眼前的处境，从屏幕角落探出头来说：`);
		r.push(Spoken(slave, `“我听说你欣赏成熟的 ${woman}；如果我要沦为奴隶，${(V.PC.title !== 0) ? "sir" : "ma'am"}，我希望看在你自己的份上，你知道如何对待像我这种水准的 ${woman}。”`));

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
			r.push(Spoken(slave, `"对不起，"`));
			r.push(`${he} 悲伤地道歉，`);
			r.push(Spoken(slave, `"但我想最后一次穿上我最好的那件。"`));
			r.push(`${He} 叹了口气，挺直 ${his} 的肩膀，明显让 ${himself} 坚定起来。`);
			r.push(Spoken(slave, `“我儿子把我卖给你真是个混蛋，就为了保住他那家没用的店。”`));
			r.push(`${He}说出最后这句时，${his}嘴角带着苦笑。`);
			r.push(Spoken(slave, `"至少他有眼光，把我卖给了像你这样品味高雅的人。毕竟，你确实买下了我。"`));
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			const frag = new DocumentFragment();
			r = [];
			r.push(`${He} 到来时为自己穿着${his}精美衣物而道歉。`);
			r.push(Spoken(slave, `"对不起，"`));
			r.push(`${he} 悲伤地道歉，`);
			r.push(Spoken(slave, `"但我想最后一次穿上我最好的那件。"`));
			r.push(`${He} 叹了口气，挺直 ${his} 的肩膀，明显让 ${himself} 坚定起来。`);
			r.push(Spoken(slave, `“我儿子把我卖给你真是个混蛋，就为了保住他那家没用的店。”`));
			r.push(`${He}说出最后这句时，${his}嘴角带着苦笑。`);
			r.push(Spoken(slave, `"至少他有眼光，把我卖给了像你这样品味高雅的人。毕竟，你确实买下了我。"`));
			r.push(`${He}正要开始另一番慷慨陈词，这时一名买家的代理人赶来把${him}匆匆带走。${His}脸色一沉，${he}盘算着什么，大概在准备一句极其刻薄的话，但还没等${he}说出口，代理人就把一个袋子套在${his}头上，之后便再也听不到${he}的声音了。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
