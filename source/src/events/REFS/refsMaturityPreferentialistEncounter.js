App.Events.refsMaturityPreferentialistEncounter = class refsMaturityPreferentialistEncounter extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSMaturityPreferentialist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
		];
	}

	execute(node) {
		const cost = 500;
		const enslaveCost = 10000;
		const slave = GenerateNewSlave("XX", {
			minAge: 36, maxAge: 42, ageOverridesPedoMode: 1, disableDisability: 1, race: "nonslave"
		});
		slave.origin = "$He是在你买下$his债务时被你奴役的。";
		slave.devotion = random(-90, -75);
		slave.trust = random(-45, -25);
		setHealth(slave, jsRandom(10, 20));
		slave.counter.birthsTotal = 2;
		/* Plush */
		slave.boobs = random(7, 11) * 100;
		slave.natural.boobs = slave.boobs - 300;
		slave.hips = random(1, 2);
		slave.butt = slave.hips + 2;
		slave.weight = random(10, 40);
		slave.waist = random(-10, 10);
		slave.muscles = Math.min(slave.muscles, 30);
		slave.clothes = "conservative clothing";

		const {
			He, His,
			he, his, him, woman
		} = getPronouns(slave);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`你频繁地从顶层公寓走出，深入整个生态建筑的内部，这使你经常与来自各个社会阶层的市民近距离接触。毕竟，他们自己在${V.arcologies[0].name}的高墙内也有着属于自己的生活，那生活充满了汗水、欲望与屈辱，每一天都在这密不透风的墙壁中重复上演。`]);

		App.Events.addParagraph(node, [`在这次外出中，你碰巧遇到了一位容貌姣好的市民和${his}的两个成年儿子。从${his}朴素的衣着和明显没有化妆来看，很容易看出${he}并不是这座生态建筑里的富裕居民。${He}很快认出了你，并低下${his}头向你崇高的地位表示敬意，${(V.PC.visualAge < 35) ? `${his} 因一位年轻的生态建筑所有者竟对像这样的老市民感兴趣，尴尬又困惑，双颊泛红 ${him}.` : `${his} 因面前站着一位生态建筑所有者而面露敬畏。 ${him}.`}`]);

		const choices = [];
		choices.push(new App.Events.Result(`让他们通过`, ignore));
		if (V.cash >= cost) {
			choices.push(new App.Events.Result(`晚餐时操 ${him}`, pay, `这将花费${cashFormat(cost)}。`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏晋升所需的资金 ${him}.`));
		}
		choices.push(new App.Events.Result(`操纵${him}与你发生性关系`, fuck));
		App.Events.addResponses(node, choices);

		function ignore() {
			repX(500, "event");
			return `你优雅地侧身让开并低下头，同时向那位年长的 ${woman} that you intend to allow ${him} to pass you. ${He} seems taken aback by your geniality, especially given the gulf in social standing between the two of you, and seems disproportionately flustered by your small show of civility. Nonetheless, ${he} is struck by ${his} 与你偶遇，并且不停地向所有人讲述这件事 ${his} friends, and soon <span class="reputation inc">这则轶事牢牢抓住了 ${V.arcologies[0].name}'s mature, female citizens.</span>`;
		}

		function pay() {
			repX(2500, "event");
			cashX(-cost, "event");
			return `你花了一会儿工夫才说服那位年长的 ${woman} and ${his} 儿子们，你并不是在跟他们开什么残酷的玩笑，但一旦你这么做了 ${he} enthusiastically agrees to be your companion for the evening. With a mature lady on your arm for the rest of the night, and ${his} 儿子们保持恭敬的距离跟在你们两人身后，你带着 ${V.arcologies[0].name} by storm amidst a flurry of speculative whispers and contemplative rumors. Later that night, you conclude your date with a pleasant meal at one of ${V.arcologies[0].name}'s choicest restaurants with fine dining and even finer conversation. To the credit of ${his} 儿子们，当你${(V.PC.dick === 0) ? ` don a strap-on and` : ""} take their mother over the dinner table. When you part ways, the older ${woman} is clearly smitten with you — 所以难怪到了第二天，你们相遇的故事已经 <span class="reputation inc">spread across ${V.arcologies[0].name} like wildfire.</span>`;
		}

		function fuck() {
			slave.clothes = "no clothing";
			App.Events.refreshEventArt(slave);

			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [`只需片刻，${V.assistant.name} 就能揭开这位市民的财务记录以及其中堆积如山的债务，而你只需再花片刻工夫，就能威逼那些惊恐的年长女人与你同床，威胁要买下全部 ${his} 债务并立即奴役 ${him}。${His} 的儿子们因可能失去亲爱的母亲而吓得乖乖听话，便识趣地在这次会面期间躲得远远的。`]);

			App.Events.addParagraph(frag, [`一旦你们两人退到私人套房，你便轻易地将这位成熟的市民的衣服脱下，就像人们脱去礼物的包装纸一样。在赤裸的 ${his} 身体丰满得恰到好处，臀部宽大，乳房坚挺而富有母性，一抹淡淡的红晕泛在 ${his} 耻辱的、丰润的脸颊上。尽管 ${him} 被你性征服的处境，从 ${he} 的声音听来，似乎挺享受被操的 ${his} 激烈的呻吟声 — 像 ${him} 这样的市民往往确实如此，因为对奴隶的性顺从对一位显要公民来说会是毁灭性的丑闻，更不用说……中的一员了 ${his} 社会地位的降低。`]);
			const choices = [];
			if (V.cash >= (enslaveCost)) {
				choices.push(new App.Events.Result(`之后奴役 ${him}`, enslave, `购买 ${his} 的未偿债务将花费 ${cashFormat(enslaveCost)}。`));
			} else {
				choices.push(new App.Events.Result(null, null, `你缺少奴役所需的资金 ${him}.`));
			}
			App.Events.addResponses(frag, choices);

			repX(1500, "event");
			return frag;

			function enslave() {
				cashX(-enslaveCost, "event", slave);
				return [
					`After ${he} regains ${his} 从与你共度春宵的迷离中回过神来，那个年长的 ${woman} slips on ${his} 衣着朴素，试图不引人注意地悄悄溜出你的私人套间。 ${He} 勉强走出房门，却被一整排发着光的墙面显示屏挡住去路，每一块屏幕都显示着你购买 ${his} considerable debt and subsequent enslavement of ${him} on the basis of that debt. Tears begin to stream down ${his} weathered cheeks as ${he} sinks to ${hasBothLegs(slave) ? `${his} knees` : "地板"}, ${his} 希望能穿过那广阔的 ${his} 没有奴役的长寿如今化为泡影。`,
					App.UI.newSlaveIntro(slave)
				];
			}
		}
	}
};
