App.Events.recFSRomanRevivalist = class recFSRomanRevivalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSRomanRevivalist > random(1, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {minAge: 22, maxAge: 28, disableDisability: 1});
		slave.origin = "$He 将$himself交给你奴役，因为$he被罗马复兴的浪漫主义所吸引。";
		slave.devotion = random(-15, -5);
		slave.trust = random(5, 15);
		slave.career = "a student";
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(-10, 10), undefined, undefined, 0, 0);
		slave.face = random(-20, 0);
		slave.anus = 0;
		if (slave.vagina !== -1) {
			slave.vagina = 0;
		}
		slave.skill.vaginal = 0;
		slave.skill.anal = 0;
		slave.skill.oral = 0;
		slave.skill.whoring = 0;
		slave.skill.entertainment = 0;
		slave.intelligence = random(16, 95);
		slave.intelligenceImplant = 15;
		slave.teeth = "normal";

		const {
			He,
			his, he, him, himself, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自旧世界的一所大学。来电者是一位年轻的${woman}，解释说${he}正被沉重的学生债务所困，最近刚获得历史学位，而${he}似乎无法靠它找到有薪工作。${He}滔滔不绝地讲述${he}多么热爱古代历史，以及${he}听说了你在自由城市复兴古代文化的种种想法。${He}把加入你的家庭视作摆脱${his}困境的浪漫出路。显然，${he}只读了历史中田园诗般的部分，却不知怎的漏掉了盐矿和奴隶桨船。${He}不太漂亮，似乎也不善交际，但这很可能有附带的好处。${He}紧张地给你发来一份关于${himself}的完整档案。`);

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
			r.push(`${He}睁大眼睛到来，对历史风格${he}充满热情`);
			if (canSee(slave)) {
				r.push(`saw`);
			} else if (canHear(slave)) {
				r.push(`heard`);
			} else {
				r.push(`felt`);
			}
			r.push(`在进去的路上。${He}在整个奴役过程中紧张地吞咽着，最后甚至哭了一点。${He}脱衣很慢，而当${he}完成后，${he}用一只手臂遮住${his}不太丰满的乳房，用另一只手遮住${his}阴阜。看来${he}即将对身为家奴的现实有一次痛苦的醒悟。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} arrives with doubt already clouding ${his} eyes. It seems ${he} 初次见识了罗马复兴主义的现实，就在 ${his} way up the arcology to your villa. The violence it did to ${his} vision of Rome is deeply ironic; ${V.arcologies[0].name} is a fair reproduction of the decadence and vigor of imperial Rome. If ${he} 因奴隶在角斗中垂死的惨叫、或因外省囚犯被公开拍卖的景象而感到震惊，那正是 ${his} ignorance. When you cause a price placard to be affixed to ${his} chest so ${he} 可以送去拍卖时，其现实 ${his} future finally comes home to ${him}.`;
		}
	}
};
