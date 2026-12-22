App.Events.recFSPastoralist = class recFSPastoralist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSPastoralist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const contractCost = sexSlaveContractCost();
		const pram = {disableDisability: 1};
		if (V.pedoMode === 1) {
			pram.minAge = V.fertilityAge;
			pram.maxAge = 21;
			pram.ageOverridesPedoMode = 1; /* Can lactate. */
		} else {
			pram.minAge = random(14, 16);
			pram.maxAge = 2 * pram.minAge;
		}
		const slave = GenerateNewSlave("XX", pram);
		generateSalonModifications(slave);
		slave.origin = "$He提供$himself作为自愿奴役的选项，选择你作为$his的新主人，因为你善待哺乳的女孩子。";
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 0);
		slave.devotion = random(-15, 15);
		slave.trust = random(5, 15);
		slave.preg = random(15, 30);
		slave.pregType = 1;
		slave.pregWeek = slave.preg;
		SetBellySize(slave);
		discoverPregnancy(slave, true);
		slave.lactation = 1;
		slave.lactationDuration = 2;
		slave.vagina = 1;
		slave.boobs += 200 * random(2, 5);
		const cost = slaveCost(slave) - contractCost;
		const {
			His, He,
			his, he, him, himself, woman
		} = getPronouns(slave);
		const {say} = getEnunciation(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");

		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(
			`这通电话来自一个公共电话亭，这通常意味着电话那头的人是个流浪汉，选择用奴隶身份取代无家可归的命运。这一次也不例外，但 ${woman} 看起来并不十分落魄；看来 ${his} 的处境应该只是最近才发生的。${He} 用一种令人窒息的悲痛语气请求被奴役，这种悲痛是大多数这类人最后自由时刻所经历的那种——仿佛灵魂被撕裂，身体在颤抖，眼中流露出被彻底剥夺一切的绝望。`,
			Spoken(slave, `"我怀孕了，"`),
			`${he}含泪${say}。`,
			Spoken(slave, `"我知道我没那么漂亮，${(V.PC.title !== 0) ? "sir" : "ma'am"}。但是，"`),
			`而${he}让${his}可观的胸部映入眼帘，`,
			Spoken(slave, `我胸部很大，而且我昨天开始泌乳了。我上网搜索了一下，看到你们给女人挤奶，${(V.PC.title !== 0) ? "sir" : "ma'am"}。这似乎比一直被强奸要好些。`)
		);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`奴役 ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`立即卖掉${him}`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`${He}把${himself}拖了进来，但随着奴化过程磨人地推进，${he}摆脱了${his}的消沉。${his}处境带来的巨大重压从${him}身上卸下了。你以前见过这种情形——那种扭曲的内在自由：当${his}知道自己的性命如今掌握在别人手中，而${he}所能做、也只需做的就是服从时，这种自由便随之而来。${His}作为自由${woman}对你说的最后的话是一句讽刺的陈述：当年${he}在学校因为${his}胸部的尺寸而被取笑时，${he}从没想到它们有一天会救了${him}。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He}把${himself}拖了进来，但随着奴化过程磨人地推进，${he}摆脱了${his}的消沉。当买主的代理人前来把${him}带走时，消沉又有卷土重来之势。${He}恳求知道${he}要被带去哪里，于是你告诉${him}，${he}要去奴隶奶牛场当奶牛。${He}听到这个词便畏缩了，但你指出${he}会受到良好的待遇，即便被使用也只是轻度使用，${he}听了似乎振作了些。`;
		}
	}
};
