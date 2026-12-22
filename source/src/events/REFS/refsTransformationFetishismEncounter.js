App.Events.refsTransformationFetishismEncounter = class refsTransformationFetishismEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSTransformationFetishist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 1000;
		const enslaveCost = 10000;
		const slave = GenerateNewSlave("XX", {maxAge: 22, disableDisability: 1, race: "nonslave"});
		slave.origin = "$He被你奴役，因为你向$him收取了过高的手术费用。";
		slave.devotion = random(-70, -55);
		slave.trust = random(-45, -25);
		setHealth(slave, jsRandom(10, 20), jsRandom(10, 20));
		slave.boobs += 600;
		slave.boobsImplant = 600;
		slave.boobsImplantType = "normal";
		slave.butt++;
		slave.buttImplant = 1;
		slave.buttImplantType = "normal";
		slave.lips += 10;
		slave.lipsImplant = 10;
		slave.clothes = "conservative clothing";

		const {
			He,
			he, his, him, himself, woman
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`由于${V.arcologies[0].name}接纳了身体改造癖，生态城的各条步行街和购物区周围开始涌现出许多整形诊所、美容手术机构和其他改造类生意。这些诊所里，医生们用手术刀和注射器将顾客的肉体切割、拉伸、重塑，甚至在他们的皮肤下植入金属与硅胶，以满足那些渴望彻底改变外貌的人的欲望。${V.arcologies[0].name}的市民们兴致勃勃地接受了改变身体的想法——不过，并非所有人都只因为这股风潮正流行就急于效仿。`]);

		App.Events.addParagraph(node, [`在一次特别的外出中，你遇到一位市民站在一家外科诊所外，若有所思地盯着一张海报，上面宣传着该机构提供的各种整形手术。这位市民的表情略显惆怅，与上方${him}那张亮着硅胶乳房、丰满的蜂窝状嘴唇和假臀部的海报显得格格不入。从${his}未加修饰的外表和简单的衣着来看，${he}很可能不是这座弧形建筑中较为富裕的居民，因此无法将${his}的身体塑造成${his}内心所渴望的样子。`]);

		const choices = [];
		choices.push(new App.Events.Result(`继续走`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`支付 ${his} 的治疗费用`, pay, `这将花费 ${cashFormat(cost)}。`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏晋升${him}所需的资金。`));
		}
		choices.push(new App.Events.Result(`提出远程手术中提升${him}的条件，以换取性交`, fuck));
		App.Events.addResponses(node, choices);

		function ignore() {
			return `这位公民无法实现${his}梦想，这很不幸，但自由城邦就是如此。有赢家，也有输家。`;
		}

		function pay() {
			repX(5000, "event");
			cashX(-cost, "event");
			return `你得花点功夫才让${woman}相信你不是在跟${him}开某种残忍的玩笑，但一旦你做到这点，${he}几乎欢喜得尖叫起来，你带${him}穿过诊所大门，并宣布打算自掏腰包，让你忠诚的公民接受彻底改变人生的改造手术。当你再次见到${him}时，对方正躺在轮床上，被${he}推出手术室，${his}的病号服因${his}新胸部的尺寸而从${his}胸前鼓起。${he}顶着肿胀的嘴唇向你滔滔不绝地说，${he}终于成为名副其实的胸大无脑美人感觉有多棒，还说${he}要告诉${he}在${V.arcologies[0].name} <span class="reputation inc">操过的每一位公民，他们得感谢你给了${his}新的身体。</span>`;
		}

		function fuck() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`你向这名公民表明了自己的身份，等惯常的震惊和难以置信消退后，这名公民迅速同意了你的提议。${He} 跟着你回到顶层公寓，你在那里告知 ${V.assistant.name}，这名公民将在远程手术中接受全套改造，包括从头到脚的彻底重塑与改造。当这名公民穿过手术室的门时，${he} 转过身，露出一丝嘲讽的微笑，然后用沾满血迹的手指向你弹了个飞吻，仿佛在嘲笑你的卑微与顺从。`]);

			App.Events.addParagraph(frag, [`当这名公民后来被送到你的私人套房履行${his}那部分协议时，${he}真可谓是完美无脑荡妇的化身。${his}急切地赶来感谢你，因为你把${him}从${his}平淡庸俗的外表中改造出来；${he}显然忘了给${himself}穿上衣服，所以你能欣赏${his}紧实的新乳房、丰满的屁股和蜂蜇般的双唇——从${he}进门的那一刻起。尽管刚做完手术，${he}仍是个极妙的性伴侣，热情投入——像${him}这样的公民通常如此，因为被奴隶插入无异于社会性自杀。`]);
			const choices = [];
			if (V.cash >= (enslaveCost)) {
				choices.push(new App.Events.Result(`之后奴役 ${him}`, enslave, `购买${his}的未偿债务将花费${cashFormat(enslaveCost)}。`));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
			}
			App.Events.addResponses(frag, choices);

			repX(1500, "event");
			return frag;

			function enslave() {
				newSlave(slave);
				cashX(-enslaveCost, "event", slave);
				return `当你的新玩伴在床上酣睡时，你与${V.assistant.name}商议今天所做手术的费用。通过一些巧妙的账目操作，你结清了这名公民的其他未偿债务，然后安排向${him}收取一笔超出${his}经济能力的费用，作为今天对${him}实施手术的款项。当然，这并非你们原先约定的内容，但${his}在没有正式合同的情况下接受昂贵手术，实属错误。当${he}醒来时，尽管${he}会保留${his}新的无脑性感身体，${he}将只是你顶层公寓里的又一名奴隶。`;
			}
		}
	}
};
