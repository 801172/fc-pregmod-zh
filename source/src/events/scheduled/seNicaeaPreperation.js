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

		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		if (V.nicaea.involvement === -1) {
			r.push(`你大力反对成立宗教会议来为畜奴宗教主义确立统一教义，这一反对获得了成功，但并非没有代价。这场激烈的争论<span class="red">让你失去了朋友，也损害了你在宗教同侪中的声誉</span>——那些人本希望看到畜奴宗教主义者更加团结；而正如这类白热化的争论中常见的那样，你从赞同你的人那里获得的影响力和声誉，抵不过你在那些认为你在阻碍进步的人那里失去的。此外，也并非所有市民都赞同你。几位有分量的市民因此离开了${V.arcologies[0].name}，<span class="red">损害了它的经济繁荣。</span> 同时，畜奴宗教主义者也首次在此产生了严重分歧。<span class="red">在你的生态建筑中全面接纳蓄奴神权政体一事已被推迟。</span> 多数市民仍然赞同并参与其中，但重建需要时间。`);
			V.arcologies[0].prosperity -= 5;
			V.arcologies[0].FSChattelReligionist *= 0.6;
			repX(-4000, "event");
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`但你确实赢了。畜奴宗教将保留为一个自由而开放的信仰，接纳任何愿意宣称自己认为拥有奴隶是神圣的奴隶主。反对你的人会记住你是那位阻止畜奴宗教发展成一股巨大力量的生态建筑所有者；赞同你的人则会记住你是那位让畜奴宗教保持一如既往的欢迎与开放的生态建筑所有者。你毫不怀疑，后一种看法现在占主导地位，并且随着局势稳定下来，还会成为主流。经历了这一切之后，任何人在短期内呼吁再召开一次畜奴宗教会议，都不可能得到认真对待。`);
		} else {
			r.push(`你正忙着为即将到来的${V.nicaea.name}做准备，这一周十分忙碌。活动本身的策划倒是简单。现代生态建筑本就是为举办大型活动而设计的，何况你手头还有大量人手可供差遣。再者，${V.assistant.name}的标准功能之一就是活动策划。${HeA}会帮你打理招待一群富有、有权势又固执己见的人所涉及的千头万绪，让你专注于最重要的事情。`);
			if (V.HeadGirlID !== 0) {
				const {He, his} = getPronouns(S.HeadGirl);
				r.push(`${S.HeadGirl.slaveName}也帮了大忙。${He}尽${his}所能，比平时更彻底地监管你的其他奴隶，为你腾出宝贵的时间。`);
			}
			if (S.Concubine) {
				r.push(`当然，${S.Concubine.slaveName}总是在你需要时帮你放松。`);
			}
			App.Events.addParagraph(node, r);

			App.Events.addParagraph(node, [`你必须做出的第一个重大选择关乎议会席位。有些畜奴宗教信徒你不得不邀请；他们如此显赫，如果不邀请他们，议会的决定将毫无分量。但这并不意味着你没有操纵受邀名单以增强你在议会中影响力的空间。要选择性地邀请那些有声望、能支撑出席率的畜奴宗教信徒奴隶主并不难，你知道他们在信仰理念上与你的想法一致。另一方面，以完全公正的方式管理议会席位，无疑会有助于让议会达成一致的任何信条获得接受。`]);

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
				`其次，你需要决定是否打算在议会开始前展开一场拉票活动。没有什么能阻止你在受邀者到来之前向他们表达自己的观点。不过，要动摇他们，你就得真正施展影响力。这些人都是有权有势的人物，哪怕只希望争取其中一人，你也必须毫不保留地动用自由城市的政治资本。不过，你也不是没有人情可动用。`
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
				`最后，你可以用金钱影响议会。每个可能接受席位的人都很富有，所以即便是你也没有足够财力去买选票，而且许多与会者都是那种在涉及动产宗教主义未来这样重要的话题上，任何贿赂他们的企图都会让他们感到冒犯的人。不过，你可以尽可能奢华地招待议会，并把它同时变成所有公民以及任何想来参观的动产宗教主义信徒的宗教节日。你创造的节日氛围应该能巩固你在议会中的地位。`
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
