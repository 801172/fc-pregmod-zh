App.Events.recFSTransformationFetishistTwo = class recFSTransformationFetishistTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSTransformationFetishist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: 32, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$His丈夫为了逃债把$him卖为奴隶。";
		slave.career = "a trophy wife";
		slave.boobsImplant += random(5, 10)*200;
		slave.boobs += slave.boobsImplant;
		slave.boobsImplantType = "fillable";
		if (slave.boobsImplant / slave.boobs >= 0.90) {
			slave.boobShape = "spherical";
			slave.nipples = "flat";
		} else {
			slave.boobShape = "normal";
			slave.nipples = "tiny";
		}
		slave.areolae = 2;
		slave.buttImplant += random(2, 4);
		slave.butt += slave.buttImplant;
		slave.buttImplantType = "normal";
		slave.lipsImplant += random(15, 25);
		slave.lips += slave.lipsImplant;
		slave.face = Math.clamp(slave.face+20, -100, 100);
		slave.faceImplant += 40;
		slave.devotion = random(-100, -75);
		slave.trust = random(-45, -25);
		setHealth(slave, jsRandom(20, 60), normalRandInt(10, 3), normalRandInt(10, 3), 0, 20);
		slave.pubicHStyle = "waxed";
		slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy", "odd");

		const {
			His, He,
			his, he, him, himself, wife, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 1000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自一个异常富裕的地区。打电话的看起来像贵族的人似乎陷入了困境，他做了明智的事，通过将自己的战利品${wife}献出为奴，抢在债权人之前。奴役${him}会比平常更昂贵，但似乎很可能值得。${He}的年纪恰到好处，并且完全经过了外科医生的刀改造。事实上，${He}算得上是植入体女王。`);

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
			r.push(`${He} 毫不掩饰地穿着${his}精美衣物到来。`);
			r.push(Spoken(slave, `"我并不后悔，"`));
			r.push(`${he} 粗暴地说，`);
			r.push(Spoken(slave, `“但不管你喜不喜欢，我最后一次穿上我最好的那件。”`));
			r.push(`最终 ${he} 叹了口气，挺起 ${his} 的肩膀，并明显地让 ${himself} 振作起来。`);
			r.push(Spoken(slave, `“作为自由的${woman}，我要说——这是我作为自由的${woman}最后一次能说点什么的机会——对于一个邪恶的蓄奴寡头来说，你长得挺好看。”`));
			r.push(`${He}说最后这句话时，${his}丰润的嘴唇上挂着一丝微笑，${his}声音里带着苦涩的讽刺。`);
			r.push(Spoken(slave, `“要是我们上周在某个不错的派对上见过，我可能就向你搭讪了。至少你比我前夫是更好的选择。”`));
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He} 毫不掩饰地穿着${his}精美衣物到来。`);
			r.push(Spoken(slave, `"我并不后悔，"`));
			r.push(`${he} 粗暴地说，`);
			r.push(Spoken(slave, `“但不管你喜不喜欢，我最后一次穿上我最好的那件。”`));
			r.push(`最终，${he}叹了口气，挺起${his}的肩膀，明显让${himself}镇定下来。${He}正要高声说些什么，一名买家的代理人却赶来把${him}匆匆带走。${His}的脸色阴沉下来，${he}盘算着什么，大概是在准备一句极其尖刻的话，但还没等${he}说出口，代理人就把一个袋子套在${his}头上，此后便再也听不到${he}的声音了。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
