// cSpell:ignore unintimidating

App.Events.refsDeadBaron = class refsDeadBaron extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSNeoImperialist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.arcologies[0].FSNeoImperialistLaw2 === 1,
			() => V.newBaron === 1,
		];
	}

	execute(node) {
		App.Events.addParagraph(node, [`虽然现代医学让超级富豪们活得如此长久，以至于有人窃窃私语说你已长生不老，但没有人能真正永生。最近，你的一位帝国男爵去世了，据说是自然原因，但总有可能是那些在等级制度中稍低一等的阴暗、不择手段的精英们加速了他的死亡——如果是这样的话，你的骑士们很快就会查明罪魁祸首。无论原因是什么，你现在在贵族等级制度中出现了一个空缺，而正如往常一样，总有无数饥渴、野心勃勃的精英们渴望填补这个位置。`]);

		App.Events.addParagraph(node, [`通常，这一职位是世袭的；男爵的成年子女——那些合法婚生而非与奴隶所生的子女——期望按长幼顺序继承头衔。然而，这只是先例，并非实际法典；按照你制定的法律，前任男爵死后，你可以将头衔授予任何你中意的人。你无疑可以选择把爵位授予别人而不是男爵的子女……不过这样做毫无疑问会激怒那些有影响力的从男爵，他们期望自己的家族继续保有这一显赫地位，甚至不惜用皮鞭抽打、用铁链锁住任何胆敢挑战他们血统与地位的人。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`任命男爵的长子`, son),
			new App.Events.Result(`改为任命一位富有的高管`, executive),
			new App.Events.Result(`改为任命一位称职的官僚`, bureaucrat),
			new App.Events.Result(`改为任命一位资深骑士`, knight),
		]);

		function son() {
			repX(500, "event");
			return `你以最冷淡的方式宣布，男爵的长子将如预期般继承爵位。这一宣布没有激起任何惊讶，却让那些渴望权力的低级贵族们感到深深的失望，他们原本以为男爵的死也许会给他们一个机会，去夺取那个荣耀的爵位。那个满脸得意的年轻贵族接过父亲的饰带，嘴角带着嘲讽的微笑，他说道，他的家族 <span class="reputation inc">非常感激</span>你坚持传统，用这个头衔来回报他们家族对你的忠诚。`;
		}

		function executive() {
			cashX(5000, "event");
			V.arcologies[0].prosperity -= 1;
			cashX(-2000, "event");
			repX(-2000, "event");
			return `你从忠实的高管中挑选了一人担任新的男爵——那是一位在生态建筑内靠贩卖人口发家致富的超级富商。这个身材肥胖、其貌不扬的男人，把精明锐利的头脑藏在肥肉和昂贵西装之下；当你向等候的精英人群宣布决定时，他笑得满口是牙。在你走完程序，把代表其官职的金色环带交给他之后，他用力握住你的手，仍然带着狡黠的笑容。那些被夺走头衔的从男爵怒不可遏，竭力阻挠仪式；而从他们家族手中夺走爵位的决定，在如今对自己家族未来感到不安的男爵们中引发了<span class="reputation dec">恐惧和担忧</span>。第二天，新上任的男爵送来一盘昂贵的礼物和异国糖果，并附上一笔<span class="cash inc">打入你银行账户的巨额直接存款。</span>不过，你不禁觉得这样一只狡猾的狐狸可能会利用他的新权力来<span class="prosperity dec">垄断市场</span>。`;
		}

		function bureaucrat() {
			V.arcologies[0].prosperity += 3;
			cashX(-2000, "event");
			repX(-2000, "event");
			return `你从行政体系下层挑选了一名无足轻重但颇有才干的官僚，她是让列车准点运行的基石会计之一。这个骨瘦如柴的女人显然对你选择她而非更富有、更有影响力的精英感到惊讶，但仍满怀喜悦地接受了金环。愤怒的从男爵们被剥夺了头衔，竭力阻挠仪式，而从其家族夺走头衔的决定，在如今对自己家族未来感到不安的男爵们中引发了<span class="reputation dec">恐惧与担忧</span>。尽管她可能不会引人注目，但你可以肯定她会<span class="prosperity inc">让你的生态建筑保持高效繁荣</span>——毕竟，如果它垮了，她“板上钉钉”的男爵爵位也会随之消失。`;
		}

		function knight() {
			repX(+2500, "event");
			V.arcologies[0].prosperity++;
			cashX(-2000, "event");
			repX(-2000, "event");
			return `你挑选了一名帝国骑士，一个伤痕累累、肌肉发达的男人，宽阔的胸膛上佩着玫瑰与鹰的纹章，如同紫心勋章。这位饱经风霜的士兵对你的决定有些吃惊，但几乎立刻恢复镇定，带着伤疤覆盖的得意笑容接受了男爵的金环。愤怒的从男爵们被剥夺了头衔，竭力阻挠仪式，而从其家族夺走头衔的决定，在如今对自己家族未来感到不安的男爵们中引发了<span class="reputation dec">恐惧与担忧</span>。这位前骑士以惊人的热情投入新职责，并迅速证明自己是个<span class="reputation inc">极受平民欢迎的人物</span>，平民们把这位伤痕累累、体格健壮的人物既看作在你的生态建筑中尽职会得到回报的证明，也看作一名合格帝国贵族应有的典范——尚武、自信，且在决斗中几乎不可战胜。`;
		}
	}
};
