App.Events.SENicaeaPreparation = class SENicaeaPreparation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.nicaea.held !== 1,
			() => FutureSocieties.isActive('FSChattelReligionist'),
			() => V.nicaea.preparation === 1,
			() => V.nicaea.eventWeek !== V.week
		];
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";
		V.nicaea.preparation = 0;
		V.nicaea.eventWeek = V.week;

		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		if (V.nicaea.involvement === -1) {
			r.push(`你大力反对成立宗教会议来为畜奴宗教主义确立统一教义，这一反对获得了成功，但并非没有代价。这场激烈的争论<span class="red">让你失去了朋友，也损害了你在宗教同侪中的声誉</span>——那些人本希望看到畜奴宗教主义者更加团结；而正如这类白热化的争论中常见的那样，你从赞同你的人那里获得的影响力和声誉，抵不过你在那些认为你在阻碍进步的人那里失去的。此外，也并非所有市民都赞同你。几位有分量的市民因此离开了${V.arcologies[0].name}，<span class="red">损害了它的经济繁荣。</span> 同时，畜奴宗教主义者也首次在此产生了严重分歧。<span class="red">在你的生态建筑中全面接纳蓄奴神权政体一事已被推迟。</span> 多数市民仍然赞同并参与其中，但重建需要时间。`);
			V.arcologies[0].prosperity -= 5;
			V.arcologies[0].FSChattelReligionist *= 0.6;
			repX(-4000, "event");
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`但你确实赢了。畜奴宗教将保留为一个自由而开放的信仰，接纳任何愿意宣称自己认为拥有奴隶是神圣的奴隶主。那些反对你的人会永远记得你——那个阻止畜奴宗教发展成为一股强大势力的生态建筑所有者；而那些与你站在同一立场的人则会记得你——那个让畜奴宗教保持原本开放、欢迎姿态的生态建筑所有者。你毫不怀疑，后一种观点如今已经占据主导地位，并将随着局势的进一步稳定，彻底成为主流。经历了这一切之后，任何人在短期内提出再次召开畜奴宗教会议的呼吁，都不可能获得认真的回应。`);
		} else {
			r.push(`你这一周忙得不可开交，正为即将到来的${V.nicaea.name}紧锣密鼓地做准备。活动本身的策划其实倒还容易。现代生态建筑本身就专为举办大型活动而设计，更何况你手头还有一大堆人可以随时差遣。再说，${V.assistant.name}的标准功能之一就是活动策划，这对你来说简直是天赐的便利。而${HeA}则会帮你处理好一切繁琐的细节——比如招待那些有钱、有权、又特爱坚持己见的人，让你能心无旁骛地把精力放在最重要的事情上。`);
			if (V.HeadGirlID !== 0) {
				const {He, his} = getPronouns(S.HeadGirl);
				r.push(`${S.HeadGirl.slaveName}也帮了大忙。${He}尽${his}所能，比平时更彻底地监管你的其他奴隶，为你腾出宝贵的时间。`);
			}
			if (S.Concubine) {
				r.push(`当然，${S.Concubine.slaveName}总是在你需要时帮你放松。`);
			}
			App.Events.addParagraph(node, r);

			App.Events.addParagraph(node, [`你必须做出的第一个重大选择关乎议会席位。有些畜奴宗教信徒你不得不邀请；他们如此显赫，如果不邀请他们，议会的决定将毫无分量。但这并不意味着你没有操纵受邀名单以增强你在议会中影响力的空间。要选择性地邀请那些有声望、能支撑出席率的畜奴宗教信徒奴隶主并不难，你知道他们在信仰理念上与你的想法一致——而且你清楚地知道，他们那些湿漉漉的、被鞭打过的身体，以及被锁链缠绕的腰肢，都将成为你操控他们思想的工具。另一方面，以完全公正的方式管理议会席位，无疑会有助于让议会达成一致的任何信条获得接受。`]);

			App.Events.addResponses(node, [
				new App.Events.Result(`公正分配议会席位`, impartially),
				new App.Events.Result(`邀请与你观点一致的畜奴宗教信徒`, agree)
			]);

			function impartially() {
				return `你公正地分配席位，竭尽所能确保所有动产宗教信徒都将议会视为权威。`;
			}

			function agree() {
				V.nicaea.power -= 1;
				V.nicaea.influence += 1;
				return `你尽力邀请那些你希望会赞同你的畜奴宗教信徒，同时尽量不让自己所做的事太过明显。`;
			}

			App.Events.addParagraph(node, [
				`其次，你需要决定是否打算在议会开始前展开一场拉票活动。没有什么能阻止你在受邀者到来之前向他们表达自己的观点。不过，要真正动摇他们的心意，你就得彻底地施展你的影响力，把所有手段都用上。这些人都是有权有势、难以招架的家伙，哪怕你只想争取其中哪怕一个，你也必须毫不保留地动用自由城市的全部政治资本，不计代价地去讨好、去贿赂、去威胁。你不是没有可以动用的人情，事实上，你手上还握着不少可以随时召唤的筹码，只是你得决定是否真的愿意付出这么大的代价。`
			]);

			App.Events.addResponses(node, [
				new App.Events.Result(`依靠你的名望`, prominence),
				new App.Events.Result(`将声望转化为权力`, leverage, "这将消耗大量声望")
			]);

			function prominence() {
				return `你决定不必耗费宝贵的声誉力量。你已经足够显赫，应该无需特殊手段也能达成目标。`;
			}

			function leverage() {
				V.nicaea.influence += 1;
				repX((V.rep * 0.5) - V.rep, "event");
				return `这样的机会不会再有第二次。<span class="red">你动用了所有人情。</span>之后你得重建自己的声誉。`;
			}

			App.Events.addParagraph(node, [
				`最后，你可以用金钱去影响议会。每个可能接受席位的人都是腰缠万贯之徒，所以即便是你，也无力用金钱去收买他们的选票；而且，许多与会者都是那种在涉及动产宗教主义的未来这样的重大议题上，哪怕只是有人试图以金钱贿赂他们，都会感到极度羞辱与愤怒的人。然而，你却可以尽可能地奢华地招待议会，将这场会议变成一场盛大的宗教节日，让所有市民以及任何想要前来参观的动产宗教主义信徒都参与其中。你所营造的节日氛围，理应能够强化你在议会中的地位，让他们在醉生梦死、感官迷醉的状态下，对你俯首帖耳。`
			]);
			const festivalCost = 50000;
			App.Events.addResponses(node, [
				new App.Events.Result(`只要主持议会`, just),
				new App.Events.Result(`举办一场节日庆典，正好赶在他们抵达时`, festival, `这将花费 ${cashFormat(festivalCost)}`)
			]);

			function just() {
				return `议会不需要许多不那么重要的人在附近大声享乐带来的干扰，因此你决定不扩大活动规模。`;
			}

			function festival() {
				V.nicaea.influence += 1;
				cashX(-festivalCost, "event");
				return `善行将传播动产宗教复兴的喜悦，并使你在议会中更具影响力。你计划作为活动的一部分举办一场公共节庆。`;
			}
		}
	}
};
