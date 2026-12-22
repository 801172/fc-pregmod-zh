App.Events.recFSIntellectualDependency = class recFSIntellectualDependency extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSIntellectualDependency > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {minAge: V.minimumSlaveAge, maxAge: 20, disableDisability: 1});
		slave.career = "a shut-in";
		slave.origin = "$He 是被 $his 筋疲力尽的母亲卖给你的，她已无力继续应对 $his 的精神障碍。";
		slave.accent = 3;
		slave.intelligence = -100;
		slave.intelligenceImplant = 0;
		slave.face = Math.clamp(slave.face+20, -100, 100);
		slave.devotion = random(-100, -50);
		slave.trust = random(-100, -80);
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 0);
		slave.weight = random(-10, 90);
		slave.behavioralFlaw = "odd";
		slave.canRecruit = 0;

		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 2000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自一个中产阶级社区。打电话的那位面容疲惫的女士似乎有一个有特殊需求的孩子，再也无力继续提供${he}所需的照料。让${him}悄然进入${V.arcologies[0].name}并就此消失，会是解决这一局面的便利方式。你的社会对智力迟缓者的偏好，给了他们一个看似合理的借口来安抚抛弃自己孩子的良心，同时也给了${him}一个家，让${he}能在那里茁壮成长。`);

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
			r = [];
			r.push(`${he}到来时，${he}被直接带到你的顶层公寓接受奴役。${He}带着热切的惊奇神情，${he}感受着${V.arcologies[0].name}正在成形的新社会这头壮丽巨兽的景象与声响。奴役过程要求${him}赤身裸体，当然，事情进展得正如${his}的母亲所暗示的那样“顺利”。等你把${him}的衣服脱光时，${he}已经昏倒在你的地板上，${his}光裸的屁股高高翘起。在尝过性的滋味，并接受一堂服从课之后，${he}就会完全融入。`);
			r.push(App.UI.newSlaveIntro(slave));
			return r;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${he}到来时，${he}被直接带到你的顶层公寓接受奴役。${He}带着热切的惊奇神情，${he}感受着${V.arcologies[0].name}正在成形的新社会这头壮丽巨兽的景象与声响。然而，购买方代理人的袋子滑落罩在${his}头上，败坏了${his}的心情。${he}鼓起${his}所有的力气拔腿就跑，撞上已经关上的门，瘫成一团，留下咒骂的代理人把${him}搬走。`;
		}
	}
};
