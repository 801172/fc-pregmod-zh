App.Events.recFSRepopulationEfforts = class recFSRepopulationEfforts extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSRepopulationFocus > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const pram = {disableDisability: 1};
		if (V.pedoMode === 1) {
			pram.minAge = V.fertilityAge;
			pram.maxAge = 18;
			pram.ageOverridesPedoMode = 1;
		} else {
			pram.minAge = 14;
			pram.maxAge = 30;
		}
		const slave = GenerateNewSlave("XX", pram);
		slave.origin = "$He 把 $himself 卖给你，希望 $his 的身体能帮助延续人类。";
		slave.career = App.Data.Careers.General.young.random();
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(40, 60), undefined, undefined, 0, 0);
		slave.devotion = random(25, 35);
		slave.trust = random(20, 25);
		slave.vagina = 0;
		slave.trueVirgin = 1;
		slave.preg = 0;
		slave.pregType = 0;
		slave.fertKnown = 1;
		slave.fetish = "pregnancy";

		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {say} = getEnunciation(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于你的私人助理不得不采取极其残酷的手段来筛选。${HeA}只将那些真正至关重要的信息递到你面前。然而，有一类信息无论内容多么荒谬或低劣，总是能够毫无阻碍地穿越层层过滤，直达你手中——那就是那些自愿请求被奴役的卑微恳求。随着这个新世界的不断成形，这类请求已不再稀少，反而愈发频繁，仿佛无数卑微的躯体正渴望着被彻底支配与践踏。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(
			`这份申请很有意思，即便以那些想成为奴隶的人发来的信息标准来看也是如此。此人既没有生病，也未受虐待，而且说话直截了当。`,
			Spoken(slave, `"我听说过很多关于你的生态建筑希望在未来保全人类地位的事，"`),
			`${he} ${say}s.`,
			Spoken(slave, `“还有，嗯，我不知道你在那里对旧世界的关注有多密切，但那边正在分崩离析。人类的未来无疑寄托在生态建筑上，而你似乎是唯一专注于那个未来的人……因此，我想成为人类未来的母亲！请收留我，让我怀上孩子！我会尽我身体所能承载，怀上尽可能多的孩子！我的子宫、我的双腿、我的一切，都只为你而存在。让我跪在你面前，让你将种子种进我的身体，让我在每一次的交媾中尖叫、颤抖、流血，直到我的子宫被填满，直到我的身体因孕育你的后代而彻底屈服！”`)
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
			r.push(`当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${He} 沿途经过许多大腹便便的孕妇，几乎难以抑制兴奋的淫欲表情，当 ${he} greets you. When ${he} eagerly strips for inspection, ${his} pussy is visibly moist; it seems ${he} may be more into pregnancy than ${he} 透露出来。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当 ${he} arrives, ${he} 直接来到你的顶层公寓接受奴役。 ${He} 沿途经过许多大腹便便的孕妇，几乎难以抑制兴奋的淫欲表情，当 ${he} greets you. When ${he} eagerly strips for inspection, ${his} pussy is visibly moist; it seems ${he} may be more into pregnancy than ${he} let on. As a purchaser's agent appears to take ${him} away, ${he} asks if ${he}'仍会被人工受孕，代理人赞许地点了点头。 ${He} seems slightly disheartened that ${he} won't be yours, but ${he} accepts the fact that ${he}'对你的未来仍然有用。`;
		}
	}
};
