App.Events.PPeacekeepersIntro = class PPeacekeepersIntro extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => peacekeepersCanBeEstablished(),
			() => V.peacekeepers.state === 1,
		];
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";

		Object.assign(V.peacekeepers, {
			generalName: generateSurname("American", "white", true) || "Lemons", strength: 20, attitude: 0, undermining: 0, influenceAnnounced: 0, tastes: "", state : 2
		});
		if (V.continent === "Africa" || V.continent === "Western Europe") {
			V.peacekeepers.generalName = generateSurname("French", "white", true) || "Lemons";
		} else if (V.continent === "Asia" || V.continent === "Australia") {
			V.peacekeepers.generalName = generateSurname("Chinese", "asian", true) || "Lemons";
		} else if (V.continent === "Central Europe" || V.continent === "Scandinavia") {
			V.peacekeepers.generalName = generateSurname("German", "white", true) || "Lemons";
		} else if (V.continent === "Eastern Europe") {
			V.peacekeepers.generalName = generateSurname("Russian", "white", true) || "Lemons";
		} else if (V.continent === "Southern Europe") {
			V.peacekeepers.generalName = generateSurname("Italian", "南欧", true) || "Lemons";
		} else if (V.continent === "Brazil") {
			V.peacekeepers.generalName = generateSurname("Brazilian", "white", true) || "Lemons";
		} else if (V.continent === "Japan") {
			V.peacekeepers.generalName = generateSurname("Japanese", "asian", true) || "Lemons";
		}

		r.push(`邻近失败国家军队袭击自由城市后的余波日益严峻。不过从你的角度来看，局势也并非没有好处。首先，无助难民的供应从未如此充足。自由城市对入侵者的胜利是`);
		if (V.invasionVictory > 2) {
			r.push(`几乎完全是一边倒。战斗有点像维多利亚时代的帝国士兵用机枪扫射手持长矛的原住民战士。那片地区任何还有意攻击自由城的人都已经死得差不多了。`);
			V.peacekeepers.attitude += 5;
		} else {
			r.push(`战斗很艰苦，但死的大多是进攻方。现代武器很强大，尤其是在防御时，那个地区也没兴趣再重演一遍实验。`);
		}
		r.push(`不过，那里仍有足够的武器和绝望的人，足以让匪盗和军阀割据或多或少无限期地持续下去。`);

		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`让这片地区退回霍布斯式的荒野，对你和自由城里的同僚来说也许不算太恼人，但对一个旧世界国家而言，家旁边变成这样可不是好事。而且仍有一些旧世界国家，既拥有投射力量的能力，也怀有强烈的意愿。在接连发生一系列令人作呕的恶性事件后，传言开始在暗处流传：这一带残存的最强大旧世界国家，将派遣一支维和部队前来稳定局势。这是一个充满讽刺与虚伪的时代，传言始终只是传言，直到某一天，${V.assistant.name}突然宣布你接到了一位将级军官的临时来电——是真正的将级军官，而不是什么戏子或冒牌货。事实上，来人正是${V.peacekeepers.generalName}将军。旧世界最具活力、最冷酷无情的军事领袖之一，他的名字在战场上如同刀锋般令人战栗。`]);
		r = [];

		r.push(`"再过几个小时，"将军说，"我的国家将宣布向你自由城市旁边的无政府地区派遣维和部队。" 这听起来应该像是一种威胁，但并非如此。将军的身体语言挺拔而军事化，但并不令人感到威胁。他继续说道："我想明确说明。我们打算稳定该地区。我们对你的自由城市没有敌意，我看不到我们的利益为何会冲突的理由。" 尽管他直接表达了这些话，但你却看不出他是在念稿。`);
		if (V.PC.skill.warfare >= 100 && V.invasionVictory > 2) {
			r.push(`“以战士对战士的身份说，你保卫城市的表现真他妈出色。看到坚强的人在自由城市过得好，真是件好事。”`);
			V.peacekeepers.attitude += 5;
		} else {
			r.push(`“祝贺你在最近这场胜利中发挥的作用。我联系你是因为你能办成事。你看起来像是我或许能合作的人。”`);
		}
		r.push(`他摊开双手。“我目前还没有什么可建议的。但如果我看到一个对双方都有利的机会，我可不想第一次找你就是为了谈这个。”`);

		App.Events.addParagraph(node, r);
		App.Events.addParagraph(node, [`他说话时，你和${V.assistant.name}偷偷打量着他的表情、语气和每一个微小的肢体动作，试图确认他话语的真实性。他确实没有撒谎，你也得承认他说得没错，你的利益短期内确实不会直接受到影响。但即便如此，这仍是一个令人不安的发展。${V.peacekeepers.generalName}将军将掌握数千名士兵和大量军事装备，由他那精明干练的手下指挥，而且他的基地就在自由城的隔壁，几乎能随时调动。他或许不会越权，不会轻易打破维和任务的界限，但这并不代表他的那些文职上司——那些躲在办公室里的官僚们——不会突然心血来潮，下令让他采取行动。更糟糕的是，自由城的居民对旧世界的强权几乎毫无好感，一旦这个消息传开，势必激起民众的强烈不满，甚至引发骚乱。然而，另一方面，${V.peacekeepers.generalName}将军之所以能在这些动荡的年代中脱颖而出，很大程度上正是因为他在规则的边缘游走，甚至不惜踩过界。如果他发现眼前这位野心勃勃的生态建筑主人，恰好能成为他实现目标的工具，他恐怕不会犹豫太久——他一定会抓住这个机会，即使这意味着要踩着别人的脊背前行。`]);
		App.Events.addResponses(node, [
			new App.Events.Result(`告诉他你反对旧世界干涉自由城的势力范围`, disapprove),
			new App.Events.Result(`礼貌回应，但不要让自己作出承诺`, noncommittal),
			new App.Events.Result(`分享该地区的情报，作为进一步合作的基础`, agree)
		]);

		function disapprove() {
			V.peacekeepers.attitude -= 10;
			repX(5000, "event");
			return `你告诉他，你认为那片区域如今已落入自由城的势力范围，而且你对旧世界的干涉行为深感不满。“有意思，”他冷淡地说道，嘴角微微上扬，仿佛在玩味你的态度。“维持真正的势力范围需要真正强大的力量投射，而你所谓的自由城，是否有这样的实力，还有待观察。”他停顿片刻，眼神中透出一丝轻蔑，“不过在那之前，我们还得继续完成我们的任务。”他微微点头，带着一丝讽刺的意味，随后挂断了通话。你那强硬捍卫自由城日益扩张的影响力之举迅速传开， <span class="reputation inc">令你的声望大幅提升，甚至在某些圈子中，你被视作一个真正不可忽视的存在。</span>`;
		}

		function noncommittal() {
			return `你礼貌地回应，表示你始终愿意听取商业提议，并且会不带先入之见地处理每种情况。${V.peacekeepers.generalName} 将军明白这其中的言外之意，也明白你还不愿意作出任何明确的承诺。他表示理解，并在结束通话前以同样的尊重回应你。`;
		}

		function agree() {
			V.peacekeepers.attitude += 5;
			return `你立刻将那份关于该地区的情报档案发送给他，只隐去了最敏感的部分。当他看到数据通过链接不断涌入时，眼睛微微睁大，瞳孔中闪过一丝震惊。他还未开口道谢，你就送上诚挚的祝愿，希望他的任务能圆满成功，同时暗示你愿意在将来合作，共同推动整个地区的稳定与繁荣。他迅速调整情绪，勉强恢复了冷静，嘴上说着感谢，但语气中透着防备，显然不愿轻易承诺任何事。`;
		}
	}
};
