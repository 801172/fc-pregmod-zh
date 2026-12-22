App.Events.recFSHedonisticDecadence = class recFSHedonisticDecadence extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSHedonisticDecadence > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 24, disableDisability: 1, race: "nonslave"});
		slave.origin = "$He把$himself卖给你，以逃离那些谴责$his生活方式的人。";
		generateSalonModifications(slave);
		slave.career = "a shut-in";
		setHealth(slave, jsRandom(-40, 20), undefined, undefined, undefined, 35);
		slave.devotion = random(35, 45);
		slave.trust = random(20, 25);
		if (slave.vagina > -1) {
			slave.vagina = 4;
		}
		slave.anus = 4;
		if (slave.ovaries === 1) {
			slave.preg = 0;
			slave.contraceptives = 1;
		}
		slave.weight = -15;
		slave.underArmHStyle = "bushy";
		slave.pubicHStyle = "bushy";
		slave.behavioralFlaw = "gluttonous";
		slave.sexualQuirk = "size queen";
		slave.piercing.tongue.weight = 2;
		slave.piercing.nipple.weight = 2;
		slave.piercing.nose.weight = 2;
		slave.piercing.ear.weight = 2;
		slave.piercing.lips.weight = 2;
		slave.piercing.vagina.weight = 2;
		slave.piercing.anus.weight = 2;
		slave.piercing.eyebrow.weight = 2;
		slave.piercing.navel.weight = 2;
		slave.piercing.corset.weight = 1;
		slave.piercing.areola.weight = 1;
		slave.clothes = "a slutty outfit";
		slave.shoes = "heels";
		slave.inflation = 3;
		slave.inflationType = "food";
		slave.inflationMethod = 1;
		SetBellySize(slave);
		const {
			He,
			his, he, him, girl
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这一位来自你自己的生态建筑内部，是一名有意永久居留的游客，哪怕这意味着被奴役。你让人把其带到办公室听取想法。一位大腹便便的${girl}摇摇摆摆地走进你的办公室，${his}鼓胀的腹部与${his}相对瘦削的身形形成鲜明对比。${He}微笑着，${his}的许多穿孔饰物随之相互碰撞作响，并拍了拍${his}的肚子。`);
		r.push(Spoken(slave, `“这是食物，不是孩子。我真的很喜欢待在你的生态建筑里，我是说，我在家也这样生活，但大家总是因为我吃得多又不肯挪窝去工作而挑我毛病。我也找不到情人，已经没人能满足我了……”`));
		r.push(`${He} 把${his}张开的屁眼暴露在你面前。`);
		r.push(Spoken(slave, `“我在玩具上做得太过火了。感觉太好了，我忍不住越用越大。意识到这一点后，我开始打穿孔、暴食，做任何能让我好受些的事。但来到这里后，我从未感到如此被接纳，每个人都随心所欲地享受着自己。所以求你了，让我留下吧，你想到的任何事我都会做。”`));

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
			r.push(`${He} 在${he}时欣喜若狂`);
			if (canHear(slave)) {
				r.push(`hears`);
			} else {
				r.push(`discovers`);
			}
			r.push(`${he}将被允许留下。即使${he}无法满足${his}的所有欲望，${his}的新生活也比${his}迅速终结的旧生活更受欢迎。${He}被揭露为${he}后，便被押往奴隶区——${he}把最后一点${his}的钱都花在了${his}这次来访上。`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`你告知${him}，${he}将留在你的生态建筑中，但不归你管辖。${He}已被一名喂食训练师买下，这名训练师对拥有巨大胃容量的苗条${girl}感兴趣，想让他们参加近来非常流行的进食比赛。${He}听到这个消息似乎欣喜若狂，`);
			r.push(Spoken(slave, `“填塞是我最喜欢的变态癖好之一……”`));
			r.push(`你打断${him}，并告知${him}，${his}目前的肚子与${his}新主人之前的冠军相比简直相形见绌。${He}应该做好被绑起来强行喂食的准备，直到${his}整个身体被奴隶食物填满为止。${He}紧张地咽了口唾沫，${he}被那位身材肥胖的采购代理押往${his}的新家。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
