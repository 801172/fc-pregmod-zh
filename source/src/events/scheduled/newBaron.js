App.Events.SENewBaron = class SENewBaron extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() >= 40,
			() => V.arcologies[0].prosperity > 80,
			() => V.arcologies[0].FSNeoImperialistLaw2 === 1,
			() => V.newBaron !== 1,
			() => App.Events.effectiveWeek() >= V.imperialEventWeek + 3
		];
	}

	execute(node) {
		V.newBaron = 1;
		V.imperialEventWeek = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`${V.arcologies[0].name}正在繁荣发展。新市民涌向你的大门，用新的商品、奴隶和欲望充实市场和住宅。尽管熙熙攘攘的电车上每一位新市民和访客都为你的口袋带来更多钱，也带来了新官僚体系的挑战。你最初任命来微管理各区的男爵们一直英勇地努力管理日益庞大的人群，但已经非常明显，即使男爵们拒绝承认，也需要在他们尊贵的行列中增添新成员，来管理你不断扩张的生态建筑。`]);

		App.Events.addParagraph(node, [`任命新男爵绝非可以轻率对待之事; 它无疑是你方舟城中最令人垂涎的头衔，成群的市民与百万富翁对你的收件箱和聚会穷追不舍，以暗示和影射的方式巧妙地展示自己的资历，因为男爵们拥有自由城市中最富有的万亿富翁也无法拥有的东西 – security. The golden band of office of an Imperial Baron brings with it a penthouse, a sense of nobility, and a guaranteed sector of people to rule; so long as the arcology continues to exist, the Barons will rule in your name, free from worries about petty market fluctuations and slave prices. Short of your personal intervention or the total collapse of the arcology, nothing can unseat a Baron once they're appointed.`]);

		App.Events.addParagraph(node, [`上层阶级对这种保障的渴望让你处于一个有趣的位置。你有几十名可以授予头衔的公民，他们来自你多元化的生态城，拥有各种技能和专长；任何被授予贵族头衔的人必定会表示感激。你心中——以及等待中的精英们心中——唯一真正的问题是，你打算提拔谁。`]);

		const choices = [];
		choices.push(new App.Events.Result(`任命一名富有的高管`, executive));
		choices.push(new App.Events.Result(`任命一位称职的官僚`, bureaucrat));
		choices.push(new App.Events.Result(`任命一名资深骑士`, veteran));
		App.Events.addResponses(node, choices);

		function executive() {
			cashX(5000, "event");
			V.arcologies[0].prosperity -= 1;
			return `你从忠诚的高管中挑选了一位——此人是弧ology内超富有的商人，靠贩卖人体发了财——来担任新男爵领的男爵。这个身材肥胖、外表毫不威慑的男人，用肥肉和昂贵西装掩盖着锐利如刀的头脑；当你向等候的精英人群宣布决定时，他咧嘴大笑，露出满口牙齿。走完手续、把代表他职位象征的金环交给他之后，他用力握着你的手，依然带着狡黠的笑容。第二天，新上任的男爵给你送来一盘昂贵的礼物和外国糖果，外加<span class="green">一笔巨额直接存款打入你的银行账户。</span> 不过你不禁觉得，这样一只狡猾的狐狸可能会利用他的新权力在他的男爵领里<span class="red">垄断市场</span>。`;
		}

		function bureaucrat() {
			V.arcologies[0].prosperity += 3;
			return `你在行政机构下层中挑选了一位无足轻重但颇有能力的官僚，她是让一切按时运转的基石会计之一。这位骨瘦如柴的女人显然很惊讶，你竟会选她而不是更富有、更有影响力的精英，但她还是满怀喜悦地接受了金环。尽管她可能不会引起任何人的侧目，但你完全可以肯定，她会<span class="green">让你的生态建筑保持高效繁荣</span>——毕竟，如果它崩溃了，她那“有保障的”男爵领也会随之消失。`;
		}

		function veteran() {
			repX(+2500, "event");
			V.arcologies[0].prosperity += 1;
			return `你从你的帝国骑士中挑选了一人，那是个伤痕累累、肌肉发达的男人，宽阔的胸膛上佩着玫瑰与鹰纹章，如同紫心勋章。这位饱经风霜的士兵对你的决定有些意外，但几乎立刻恢复镇定，带着伤疤覆盖的笑容接受了男爵的金色绶带。这位前骑士以出人意料的热情投入新职责，并很快证明自己是<span class="green">极受欢迎的人物</span>，平民们将这位满身伤痕、体格健壮的人物既视为你的生态建筑中尽职尽责会得到回报的证明，也视为真正的帝国贵族应有的榜样——尚武、自信，决斗中几乎不可战胜。`;
		}
	}
};
