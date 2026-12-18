App.Events.refsYouthPreferentialistEncounter = class refsYouthPreferentialistEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSYouthPreferentialist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 500;
		const enslaveCost = 10000;
		const slave = GenerateNewSlave("XX", {maxAge: 22, disableDisability: 1, race: "nonslave"});
		slave.origin = "$He是在你买下$his债务时被你奴役的。";
		slave.devotion = random(-55, 0);
		slave.trust = random(-45, 0);
		/* Girlish */
		if (slave.boobs > 450) {
			slave.boobs = random(6, 9) * 50;
			slave.natural.boobs = slave.boobs;
		}
		slave.hips = random(-2, -1);
		slave.butt = random(0, 2);
		slave.weight = Math.min(slave.weight, 10);
		slave.waist = Math.min(slave.waist, 0);
		slave.muscles = Math.min(slave.muscles, 30);
		slave.clothes = "conservative clothing";

		const {
			He,
			he, his, him, woman, girl, daughter
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`你走出顶层公寓、进入整个生态建筑的出行，常常让你与各社会阶层的公民近距离接触。毕竟，他们自己在${V.arcologies[0].name}的高墙之内也有自己的生活。`]);

		let womanTerm = `little ${girl}`;
		if (slave.physicalAge > 19) {
			womanTerm = `young ${woman}`;
		} else if (slave.physicalAge > 12) {
			womanTerm = `teen`;
		} else if (slave.physicalAge > 9) {
			womanTerm = `pre-teen`;
		}
		App.Events.addParagraph(node, [`在这次外出中，你碰巧遇到一位年轻性感的${womanTerm}，由${his}父亲陪同。从${his}朴素的衣着和粗糙的妆容来看，很明显${he}并非这座生态建筑中的富裕居民。${He}很快认出了你，并因你的高贵地位而低下${his}头，${(V.PC.visualAge >= 50) ? `${his} 因一位年迈的生态建筑城主对一名年轻之人的青睐而羞喜交加，双颊泛起红晕 ${girl} like ${him}.` : `${his} 因面前站着一位生态建筑所有者而面露敬畏。 ${him}.`}`]);

		const choices = [];
		choices.push(new App.Events.Result(`Let them pass`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`Fuck ${him} over dinner`, pay, `This will cost ${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏必要的资金来接收 ${him} on a date.`));
		}
		choices.push(new App.Events.Result(`Manipulate ${him} into having sex with you`, fuck));
		App.Events.addResponses(node, choices);

		function ignore() {
			repX(500, "event");
			return `你优雅地退到一旁，低下头，同时向那 ${girl} that you intend to allow ${him} to pass you. ${He} 似乎对你的和善感到意外，尤其是考虑到你们二人之间悬殊的社会地位，最后只得由 ${his} father. Nonetheless, ${he} is struck by ${his} 与你偶遇，并且不停地向所有人讲述这件事 ${his} friends, soon <span class="reputation inc">这则轶事牢牢抓住了 ${V.arcologies[0].name}'s youthful, female citizens.</span>`;
		}

		function pay() {
			repX(2500, "event");
			cashX(-cost, "event");
			return `你花了一点时间才说服这位年轻的 ${girl} and ${his} 父亲，你并不是在跟他们开什么残忍的玩笑，但一旦你这么做 ${he} enthusiastically agrees to be your companion for the evening. With a pretty young thing on your arm for the rest of the night, and ${his} 父亲保持着恭敬的距离跟在你们两人身后，你带着 ${V.arcologies[0].name} by storm amidst a flurry of speculative whispers and contemplative rumors. Later that night, you conclude your date with a pleasant meal at one of ${V.arcologies[0].name}'s choicest restaurants with fine dining and even finer conversation. To the credit of ${his} 父亲，他礼貌地继续吃晚饭，当你……时连眼皮都不眨一下${(V.PC.dick === 0) ? ` don a strap-on and` : ''} take his ${num(slave.physicalAge)}-year-old ${daughter} over the dinner table. When you part ways, the young ${girl} is clearly smitten with you — 所以难怪到了第二天，你们相遇的故事已经 <span class="reputation inc">spread across ${V.arcologies[0].name} like wildfire.</span>`;
		}

		function fuck() {
			slave.clothes = "no clothing";
			App.Events.refreshEventArt(slave);

			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`It only takes a moment for ${V.assistant.name} 只需片刻就能揭开父亲的财务记录和其中堆积如山的债务，再只需片刻就能威逼惊恐的父亲允许他的 ${num(slave.physicalAge)}-year-old ${daughter} 以买下他们全部债务并立即将其奴役相威胁，与你同床 ${him}.`]);

			App.Events.addParagraph(frag, [`你们两人退入私人套房后，你剥下 ${girl}'s clothes off as easily as one might shed a gift of its wrapping. In the nude ${his} 身体带着一种雅致的青春气息，臀部窄小，双乳紧实，一抹淡淡的红晕泛在 ${his} shamefaced, rosy cheeks. Despite the circumstances of your sexual conquest of ${him}, ${he} 从声音听来，似乎挺享受被操的 ${his} frenzied moans — citizens like ${him} 往往确实如此，因为对奴隶的性顺从对一位显要公民来说会是毁灭性的丑闻，更不用说……中的一员了 ${his} diminished social stature.`]);
			const choices = [];
			if (V.cash >= (enslaveCost)) {
				choices.push(new App.Events.Result(`Enslave ${him} afterwards`, enslave, `Purchasing ${his} outstanding debts will cost ${cashFormat(enslaveCost)}.`));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺少奴役所需的资金 ${him}.`));
			}
			App.Events.addResponses(frag, choices);

			repX(1500, "event");
			return frag;

			function enslave() {
				cashX(-enslaveCost, "event", slave);
				return [
					`After ${he} regains ${his} bearings from your sexual encounter, the ${girl} slips on ${his} 衣着朴素，试图不引人注意地悄悄溜出你的私人套间。 ${He} 勉强走出房门，却被一整排发着光的墙面显示屏挡住去路，每一块屏幕都显示着你购买 ${his} 父亲欠下的巨额债务，以及随后对……的奴役 ${him} on the basis of that debt. Tears begin to stream down ${his} cheeks as ${he} sinks to ${hasBothLegs(slave) ? `${his} knees` : "the floor"}, ${his} 长寿而无奴役的希望如今已化为泡影。`,
					App.UI.newSlaveIntro(slave)
				];
			}
		}
	}
};
