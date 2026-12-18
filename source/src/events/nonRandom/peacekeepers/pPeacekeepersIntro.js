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
			V.peacekeepers.generalName = generateSurname("Italian", "southern european", true) || "Lemons";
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
		App.Events.addParagraph(node, [`让这片地区退回霍布斯式的荒野，对你和自由城里的同僚来说也许不算太恼人，但对一个旧世界国家而言，家旁边变成这样可不是好事。而且仍有一些旧世界国家既有能力也有意愿投射力量。在一连串恶性事件之后，传言开始出现：这一带残存的最强大旧世界国家将派遣一支维和部队来稳定局势。这是个愤世嫉俗的时代，传言也始终只是传言，直到有一天${V.assistant.name}宣布你接到一位将级军官的临时来电。事实上，是${V.peacekeepers.generalName}将军。旧世界最具活力的军事领袖之一。`]);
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
		App.Events.addParagraph(node, [`他说话时，你和${V.assistant.name}暗中核实了他的说法。他似乎在说实话，而且他说得对，你的利益不会立刻受到影响。尽管如此，这是一个令人担忧的事态。${V.peacekeepers.generalName}将军将拥有数千名士兵和大量军事装备，由他干练地指挥，而且差不多就在自由城隔壁。他可能并不打算逾越其维和授权的界限，但这并不能保证他在国内的文职上级不会决定命令他这么做。更糟的是，自由城的政治几乎一致敌视旧世界强权；这会引发公众不满。另一方面，${V.peacekeepers.generalName}将军在这些艰难时期能够取得成功，很大程度上是因为他愿意变通规则。如果他看到有机会与一位雄心勃勃的生态建筑所有者合作以推进自己的目标，他很可能会抓住这个机会。`]);
		App.Events.addResponses(node, [
			new App.Events.Result(`告诉他你反对旧世界干涉自由城的势力范围`, disapprove),
			new App.Events.Result(`礼貌回应，但不要让自己作出承诺`, noncommittal),
			new App.Events.Result(`分享该地区的情报，作为进一步合作的基础`, agree)
		]);

		function disapprove() {
			V.peacekeepers.attitude -= 10;
			repX(5000, "event");
			return `你告诉他，你认为那片区域如今属于自由城的势力范围，并且你不赞成旧世界的干涉。“有意思，”他不置可否地说。“维持真正的势力范围需要真正的力量投射。你的自由城是否具备这一点，还有待观察。与此同时，我们会继续执行我们的任务。”他恭敬地微微点头，结束了通话。你直言捍卫自由城日益增长的影响力一事传开了，<span class="reputation inc">大大提升了你的声望。</span>`;
		}

		function noncommittal() {
			return `你礼貌地回应，表示你始终愿意听取商业提议，并且会不带先入之见地处理每种情况。${V.peacekeepers.generalName} 将军明白这其中的言外之意，也明白你还不愿意作出任何明确的承诺。他表示理解，并在结束通话前以同样的尊重回应你。`;
		}

		function agree() {
			V.peacekeepers.attitude += 5;
			return `你立即把关于该地区的情报档案转发给他，只略去了最敏感的条目。看到数据通过链接传来，他的眼睛微微睁大。还没等他道谢，你就祝愿他的任务圆满成功，并表示愿意今后合作，促进整个地区的稳定与繁荣。他恢复镇定，表达了感谢，但没有把话说得太满。`;
		}
	}
};
