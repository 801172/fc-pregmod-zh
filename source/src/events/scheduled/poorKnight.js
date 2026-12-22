App.Events.SEPoorKnight = class SEPoorKnight extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() >= 37,
			() => V.arcologies[0].FSNeoImperialistLaw1 === 1,
			() => V.arcologies[0].FSNeoImperialistLaw2 === 1,
			() => V.poorKnight !== 1,
			() => App.Events.effectiveWeek() >= V.imperialEventWeek + 3,
		];
	}

	execute(node) {
		V.poorKnight = 1;
		V.imperialEventWeek = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`你从那些富有的男爵们无聊的闲谈中听闻了关于某位公民的传言，这个名字这几日一直在人们口中反复出现。在邻近生态建筑的一位富商来访期间，据传这名商人是在你手下某位格外自大的骑士怂恿下——那骑士竟称农民不过是“毫无思想的玩物”——让他的卫兵为了取乐而殴打你们的下层百姓，还当众猥亵了一名年轻女孩，将他们当作奴隶般羞辱与虐待。`]);

		App.Events.addParagraph(node, [`这名商人和你自己麾下的骑士们的残酷胡闹持续了几个小时，附近的卫兵都假装没看见，也没有把他们的所作所为报告给你，直到一名叫瓦伦丁的工厂做工的农民在市场里走到他们面前，要求他们住手。当商人的卫兵试图抓捕他时，尽管你不清楚具体细节，但他似乎不知怎么地击倒了全部五人，尽管他既没有武器也没有盔甲。在场的骑士当即向他挑战，要求脱去盔甲一对一决斗，结果也被这名农民当着围观市场的面打翻在地。`]);

		App.Events.addParagraph(node, [`这个“瓦伦丁”是个安静如山般魁梧的男人，很快就成了你农民中的地方英雄。你已听到要求封他为骑士的请愿，公众几乎立刻开始把他视为一位勇敢反抗你们等级森严的帝国社会种种不公的斗士。另一方面，你的男爵们私下嘀咕说他是煽动者，是个显然忘记了自己处于金字塔底层身份的农民，而且除了因他的无礼而惩罚他之外，做任何事都必定会导致暴乱和动荡。这样的人无疑会是一位自豪而能干的帝国骑士，但封他为骑士无疑会被视为纵容下层阶级的自由权利，而让一个肮脏、不洗澡的农民成为骑士，简直是闻所未闻。`]);

		const festiveCost = 5000;
		const quietCost = 500;
		const choices = [];
		if (V.cash >= festiveCost) {
			choices.push(new App.Events.Result(`在盛大庆典上封他为骑士`, festival, `Costs ${cashFormat(festiveCost)}.`));
		} else {
			choices.push(new App.Events.Result(null, null, `负担不起一场盛大的庆典。`));
		}
		if (V.cash >= quietCost) {
			choices.push(new App.Events.Result(`在安静的仪式上封他为骑士`, quiet, `Costs ${cashFormat(quietCost)}.`));
		} else {
			choices.push(new App.Events.Result(null, null, `连一场安静的仪式都办不起。也许，呃，瓦伦丁能借你几个¤？`));
		}
		choices.push(new App.Events.Result(`因他袭击你的贵宾而对他施以鞭刑`, floggingMeat));
		App.Events.addResponses(node, choices);

		function festival() {
			cashX(-festiveCost, "event");
			V.arcologies[0].prosperity -= 2;
			repX(5000, "event");
			return `你举行了一场盛大的公开仪式来表明自己对这个问题的立场，就在瓦伦丁击败一群粗野的外国暴徒和一名过于自负的骑士的那个集市上，授予他专属私人公寓、纹章和一套帝国铠甲。成群结队的农民挤满了仪式的每一寸地方，<span class="green">高呼着你的名字</span>，并为瓦伦丁爵士欢庆，以此表明技艺和勇气比社会地位更重要。几天后，怒不可遏的外国商人给你发来消息，发誓<span class="red">再也不回你的生态建筑，</span>而男爵们则抱怨那些疯狂跳舞庆祝的农民<span class="red">损害了你的权威。</span>`;
		}

		function quiet() {
			cashX(-quietCost, "event");
			V.arcologies[0].prosperity -= 1;
			repX(2000, "event");
			return `你悄悄授予那位勇敢的农民一套帝国板甲和一套属于他自己的公寓，仪式私下举行，只有你的几位男爵和骑士出席。许多旁观的寡头似乎对这名满身油污的魁梧男子跻身他们神圣的行列极为不满，但还是礼貌地鼓掌祝贺。就连几天前被他打败、至今还带着乌青眼眶的那位自命不凡的骑士，也在你让他以瓦伦丁爵士的身份起身后，拍了拍他的背，祝贺他打了一场“配得上真正男子汉的”战斗。你的决定很快传到农民耳中，他们<span class="green">庆祝</span>因荣誉而获得的奖赏，但随后你收到那位外国商人的消息，他怒不可遏，认为你竟奖赏这种无礼之举，并声称他会<span class="red">为你提高价格。</span>`;
		}

		function floggingMeat() {
			repX(-2000, "event");
			V.arcologies[0].prosperity += 1;
			return `你让那个傲慢的农民在集市上被鞭打几个小时，因为他打了商人的卫兵。他安静地接受惩罚，没有抗议，将他肌肉发达的背部交给鞭子的抽打，而你的男爵们则点头同意你的决定。围观的农民们对你的对待方式感到 <span class="red">震惊</span>，但一天后你收到商人发来的消息，他表示下次他来你的摩天大楼时，会给你一个 <span class="green">大幅折扣</span>，以感谢你将那个傲慢的混蛋置于我们之下。`;
		}
	}
};
