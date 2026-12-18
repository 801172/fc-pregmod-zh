App.Events.recFSAztecRevivalist = class recFSAztecRevivalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSAztecRevivalist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {minAge: 22, maxAge: 28, disableDisability: 1});
		slave.origin = "$He 把 $himself 交给你奴役，因为 $he 需要感受到更高的使命。";
		slave.devotion = random(25, 50);
		slave.trust = random(25, 50);
		slave.career = "a merchant";
		setHealth(slave, jsRandom(-20, 20), undefined, undefined, 0, 0);
		slave.face = random(-20, 0);
		slave.anus = 0;
		if (slave.vagina !== -1) {
			slave.vagina = 0;
		}
		slave.skill.vaginal = 1;
		slave.skill.anal = 1;
		slave.skill.oral = 1;
		slave.skill.whoring = 0;
		slave.skill.entertainment = 0;
		slave.intelligence = random(16, 95);
		slave.intelligenceImplant = 15;
		slave.teeth = "normal";

		const {
			His, He,
			his, he, him, himself, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`电话来自一个旧世界的贸易殖民地。来电者是一名${woman}，${he}谦卑地解释自己厌倦了那些不信神的人以及糟糕的环境，并表示有意加入旧帝国。${He}可能只知道宣传视频中所描绘的惊人建筑和军事成就。尽管献祭奴隶和给奴隶套上项圈并非秘密，但大多数人从未了解你所做之事的真正内情。尽管如此，${he}极其情愿，甚至到了${he}差点不小心把${himself}签给你的地步。${His}的档案显示在你面前，等待你的回应。`);

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const choices = [];

		if (V.cash >= contractCost) {
			choices.push(new App.Events.Result(`Enslave ${him}`, enslave, `这将花费${cashFormat(contractCost)}`));
			choices.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金。`));
		}
		App.Events.addResponses(node, choices);

		function enslave() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`${He} 到来，惊叹于`);
			if (canSee(slave)) {
				r.push(`all the sights`);
			} else {
				r.push(`everything`);
			}
			r.push(`${he}穿过这里来到你的住处。${He}大概没看到什么太过分的事，但${he}很快就会看到。感觉到你的目光落在${his}的身体上，${he}迅速抛开对${his}过去生活的所有恐惧，褪去${his}的衣物，彻底臣服于你。只有时间能证明${he}是否做错了。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} arrives so terrified, ${he} can't stop shaking and won't acknowledge most of your commands. It seems ${he} realized what really goes on in this arcology. The blood and gruesome mutilation is very far from ${he} envisioned for ${his} future; ${V.arcologies[0].name} 是对伴随阿兹特克人的死亡瘴气的逼真再现。 ${He}'目前过于震惊，尚未意识到等待着他的是什么 ${him}. Whether good or bad, ${he} can't back out. ${He}'s yours.`;
		}
	}
};
