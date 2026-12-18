App.Events.recFSMaturityPreferentialist = class recFSMaturityPreferentialist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSMaturityPreferentialist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {
			minAge: V.retirementAge-4, maxAge: V.retirementAge-2, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.origin = "$He在认定你是$his作为奴隶过上好生活的最佳希望后，将$himself交给你奴役。";
		setHealth(slave, jsRandom(40, 60), undefined, undefined, 0, 0);
		slave.devotion = random(25, 45);
		slave.trust = random(25, 45);
		slave.muscles = 20;
		slave.face = random(0, 20);
		slave.anus = random(2, 3);
		if (slave.vagina !== -1) {
			slave.vagina = random(2, 3);
		}
		slave.weight = 20;
		slave.boobs += 50*random(1, 10);
		slave.butt += random(0, 2);
		slave.lips += random(5, 15);
		slave.skill.entertainment = 35;
		slave.skill.anal = 35;
		slave.skill.oral = 35;
		slave.behavioralFlaw = "none";
		slave.sexualFlaw = "none";
		slave.energy = random(80, 90);
		const {
			He,
			his, he, him, himself, woman, women
		} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这一份确实罕见。这是一份个人档案，你强忍住去查看${V.assistant.name}是不是出了故障、误交了一份求职申请的冲动。档案中描绘的那位美丽年长${woman}附上了一份简历，列出了${his}的技能，还精心挑选了一组照片：${him}化着精致妆容、穿着时尚商务裙的得体照片，以及完全赤裸的对镜自拍，连瑕疵也一览无余。出于好奇，你拨打了视频电话，对方立刻接听。看来，${he}早已预料到的“个人境况”正迫使${him}接受奴役。不过，${He}提前几周就得到了消息，似乎利用这段时间找到了一位能善待${women}（${his}岁）的生态建筑业主，然后尽可能让${himself}显得更有吸引力，希望你能留下${him}。`);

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
			r.push(`当 ${he} 到来时，你再次为之倾倒。${He} 选择身穿黑色蕾丝内衣亮相，踩着高跟鞋走进你的办公室，散发着精心拿捏的性感。`);
			r.push(Spoken(slave, `"${Master},"`));
			r.push(`${he} purrs,`);
			r.push(Spoken(slave, `"我已经竭尽全力准备成为一个好奴隶了。可以让我展示给您看吗？"`));
			r.push(`你相当好奇地点了点头。${He}开始缓慢而熟练地脱衣。`);
			r.push(Spoken(slave, `“嗯，${Master}，我有一个月时间。所以我尽力把身材练好了。”`));
			r.push(`${He}用${his}的手沿着${his}紧实的腹部往下抚摩，手指勾进${his}丁字裤下。`);
			r.push(Spoken(slave, `"我练习过脱衣舞。我练习过口交。"`));
			r.push(`${He} 慢慢转身，露出一个令人印象深刻的大型肛塞，它舒适地嵌在 ${his} 的臀部之间。`);
			r.push(Spoken(slave, `"我甚至练习过肛交。"`));
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} 以及买方的经纪人同时到达。 ${He} 优雅地接受这次失败，并尽力配合他 ${he} 能。 ${He} 带着一丝希望，向你投来一个询问的眼神; you take pity, and tell ${him} ${he} won't be going far. ${He}'即将受雇于这座生态建筑中较好的熟女妓院之一。 ${He}'明天会被操十次，没错，但 ${he}'ll be well treated when ${he} doesn't have dicks in ${him}.`;
		}
	}
};
