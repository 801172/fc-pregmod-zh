App.Events.recFSSlaveProfessionalism = class recFSSlaveProfessionalism extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSSlaveProfessionalism > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {minAge: 18, maxAge: 30, disableDisability: 1});
		slave.career = "a porn star";
		generateSalonModifications(slave);
		slave.origin = "$He在意识到$his的职业生涯已结束后，将$himself送去自愿为奴。";
		slave.boobsImplant += random(4, 6)*200;
		slave.boobs += slave.boobsImplant;
		slave.boobsImplantType = "fillable";
		slave.boobShape = "normal";
		slave.lips = 60;
		slave.face = Math.clamp(slave.face+20, -100, 100);
		slave.devotion = random(20, 45);
		slave.trust = random(25, 65);
		slave.intelligence = random(75, 100);
		slave.intelligenceImplant = 15;
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.anus = 2;
		slave.vagina = 2;
		slave.weight = random(-40, 10);
		slave.piercing.genitals.weight = 1;
		slave.piercing.tongue.weight = 1;
		slave.piercing.nipple.weight = 1;
		slave.piercing.nose.weight = 1;
		slave.piercing.ear.weight = 1;
		slave.skill.vaginal = 100;
		slave.skill.oral = 100;
		slave.skill.anal = 100;
		slave.skill.whoring = 100;
		slave.skill.entertainment = 100;
		slave.behavioralFlaw = "none";
		slave.sexualFlaw = "none";
		slave.pubicHStyle = "waxed";
		slave.underArmHStyle = "waxed";
		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const {say} = getEnunciation(slave);
		const contractCost = 3000;
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一封很有意思，即便以那些想成为奴隶的人发来的信息标准来看也是如此。此人既没有生病，也没有受虐待，言谈聪明而直率。`);
		r.push(Spoken(slave, `"我听说过很多关于${V.arcologies[0].name}重视经验的事，"`));
		r.push(`${he} ${say}s.`);
		r.push(Spoken(slave, `“而且，人们早就看够了我那张屁股在视频里晃来晃去，钱也快被榨干了。如果我真的要沦为奴隶，那最好是由一个能真正利用我这多年来在各种场合积累的特殊技能的人来拥有我。否则，我的本事就白白浪费了。当然，你也许会干脆把我塞进个木箱里，然后就完事了。不过人生嘛，有时候就像一场赌局，而我的系统告诉我，这次我赢定了。”`));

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
			r.push(`当${he}到来时，${he}优雅地走进来，一边以一场色情表演展示${his}的才艺，一边脱得露出${his}赤裸的胴体。显然${he}在你的注视下感到些许宽慰，但${he}对自由城市了解得足够多，知道${he}很可能会继续${his}的性劳动生涯。只不过这一次，${he}会更因${his}的才艺而非${his}的身体而受到赏识。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `当${he}到来时，${he}优雅地走进来，在你来得及阻止${him}之前就开始脱衣。当一名买家的代理人到来要把${him}带走时，${his}脸上浮现出越来越明显的担忧神色。${He}绝望地看着你，恳求知道是谁买下了${him}。你让${him}知道${he}在这里仍有一个拥护者，而他们不会让这个机会溜走。${He}似乎为此欣喜若狂。`;
		}
	}
};
