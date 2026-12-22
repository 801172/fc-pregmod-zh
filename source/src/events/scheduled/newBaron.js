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

		App.Events.addParagraph(node, [`${V.arcologies[0].name}正在繁荣发展。成群的新市民如潮水般涌向你的大门，将市场与住宅填得满满当当，新的商品、奴隶和欲望在街道上肆意流淌。尽管电车轨道上熙熙攘攘的人群和每一位新来的访客都为你的口袋注入了滚滚财富，但随之而来的，是越来越复杂的官僚体系带来的挑战。你最初任命的那些男爵们，原本负责微管理各区事务，如今却已疲于应对日益膨胀的人口数量。他们虽然仍在努力维持秩序，但显然已力不从心。即使他们不愿承认，你也能察觉到——他们那庄严的行列中，已经迫切需要一位新的成员加入，以应对你那日益扩张的生态建筑所带来的混乱与欲望。`]);

		App.Events.addParagraph(node, [`任命新男爵绝非可以轻率对待之事；它无疑是你方舟城中最令人垂涎的头衔，成群的市民与百万富翁对你的收件箱和聚会穷追不舍，以暗示和影射的方式巧妙地展示自己的资历，因为男爵们拥有自由城市中最富有的万亿富翁也无法拥有的东西 – 安全。帝国男爵的金色官职带给人一个顶层公寓，一种贵族的感觉，以及一个保证的人群区域供其统治；只要方舟建筑持续存在，男爵们就会以你的名义统治，无需担心琐碎的市场波动和奴隶价格。除非你亲自干预或方舟建筑完全崩溃，否则一旦任命，男爵就无法被推翻。`]);

		App.Events.addParagraph(node, [`上层阶级对这种保障的渴望让你处于一个有趣的位置。你有几十名可以授予头衔的公民，他们来自你多元化的生态城，拥有各种技能和专长；任何被授予贵族头衔的人必定会用最卑微的姿态表达感激，甚至可能跪在地上，用沾满唾液的嘴唇亲吻你的靴子。你心中——以及等待中的精英们心中——唯一真正的问题是，你打算提拔谁。`]);

		const choices = [];
		choices.push(new App.Events.Result(`任命一名富有的高管`, executive));
		choices.push(new App.Events.Result(`任命一位称职的官僚`, bureaucrat));
		choices.push(new App.Events.Result(`任命一名资深骑士`, veteran));
		App.Events.addResponses(node, choices);

		function executive() {
			cashX(5000, "event");
			V.arcologies[0].prosperity -= 1;
			return `你从忠诚的高管中挑选了一位——此人是方舟内超富有的商人，靠贩卖人体发了财——来担任新男爵领的男爵。这个身材肥胖、外表毫不威慑的男人，用肥肉和昂贵西装掩盖着锐利如刀的头脑；当你向等候的精英人群宣布决定时，他咧嘴大笑，露出满口牙齿。走完手续、把代表他职位象征的金环交给他之后，他用力握着你的手，依然带着狡黠的笑容。第二天，新上任的男爵给你送来一盘昂贵的礼物和外国糖果，外加<span class="green">一笔巨额直接存款打入你的银行账户。</span> 不过你不禁觉得，这样一只狡猾的狐狸可能会利用他的新权力在他的男爵领里<span class="red">垄断市场</span>。`;
		}

		function bureaucrat() {
			V.arcologies[0].prosperity += 3;
			return `你在行政机构的底层挑选了一位无足轻重但能力出众的官僚，她是让整座城市运转如常的基石会计之一。这位瘦骨嶙峋的女人显然对你的选择感到震惊——你竟会选中她，而不是那些更富有、更有权势的精英。但她仍然满脸欣喜地接受了那枚闪耀的金环。尽管她或许不会引起任何人的注意，但你清楚地知道，她一定会<span class="green">让你的生态建筑高效运转，繁荣昌盛，甚至不惜牺牲自己的一切来维持这座钢铁与混凝土的巨构不倒</span>——毕竟，如果它崩塌了，她那“有保障的”男爵领也会随之化为虚无。`;
		}

		function veteran() {
			repX(+2500, "event");
			V.arcologies[0].prosperity += 1;
			return `你从你的帝国骑士中挑选了一人，那是个伤痕累累、肌肉虬结的男人，宽阔的胸膛上佩着玫瑰与鹰纹章，如同一颗紫红色的心脏般突兀地镶嵌在皮肤上。这位满脸风霜的士兵对你的决定略显震惊，但几乎立刻就恢复了镇定，嘴角挂着一道狰狞的疤痕，带着一抹讥讽的笑意，接受了男爵的金色绶带。这位前骑士以令人震惊的热情投入到新的职责中，很快便证明自己是<span class="green">极受欢迎的人物</span>，平民们看着这位满身伤痕、肌肉隆起的身躯，既将其视为你在生态建筑中尽职尽责必将得到回报的象征，也视其为真正的帝国贵族应有的典范——狂暴、傲慢、在决斗中几乎不可战胜，他的每一次挥剑都伴随着血腥的飞溅，他的每一次喘息都带着野兽般的低吼，他的每一寸肌肉都在诉说着无尽的暴力与支配。`;
		}
	}
};
