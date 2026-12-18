App.Events.recRacerDgChaser = class recRacerDgChaser extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "Racer Dickgirl Chaser";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, hers, girl} = getPronouns(slave);
		let r = [];

		r.push(`早上来到办公桌前，你看到助理标记了一条有趣的新闻，让你查看。看起来，奴隶赛跑联赛的月度决赛是在昨天举行的。你按下键盘上的一个按钮，查看了排名，然后选择播放比赛结束的视频——一个非常漂亮的年轻女子率先冲过终点线，紧接着是另外六个奴隶。这是一场相当精彩的表演，因为当然，他们全都赤裸着身子——或者说几乎如此，因为除了小号的乳房外，运动文胸是必需品。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`无论你的前任有什么缺点，他当初在奴隶赛车联盟刚起步时予以支持，无疑做了一件非常正确的事。如今，你的许多居民经常观看比赛——在组织者节目单上的特别活动中，这个数字还会上升到生态建筑里的明显多数。民众绝对最爱的项目是“维斯塔尔狩猎”：十几名处女被阳具硕大的扶她沿着赛道追赶。任何落后的人很快就会在赛道上、以最公开的方式被夺走童贞。只有最快的人才能不被按倒猛干而冲过终点线。风险不小，奴隶宝贵的童贞就这样被牺牲掉，但当然，成功跑到终点的人会为主人赢得大笔奖金。你刚切换过去看这场比赛的录像回放，看到镜头掠过参赛者那排十分诱人的身影，这时你的通讯器响起了来电。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`命运使然，打电话来的是本地赛道的老板，想跟你做笔交易。原来他想把自己的一名阳具女孩以相当合理的价格卖给你。当你询问原因时，那人答道：“嗯，${he} 凭 ${hers} 那根大阳具确实很讨观众喜欢，不过……有点倔。你知道，${he} 在同时抢一个处女时打了另一个女孩。${He} 一直让队里其他人分心，所以我觉得最好让 ${him} 离开，再引进新人。”随后他发给你 ${his} 档案供你审阅，里面还有不少 ${him} 在赛道上“实战”的视频——既有奔跑，也有性交。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `这个扶她确实体格出众，身材高大，在赛道上速度很快，而且有一根硕大的阴茎。${He} 因参加比赛而有些声望，但考虑到控制方面的问题，你大概可以稍微讲价，以 ${cashFormat(5000)} 得到 ${him}。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 5000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`与赛道老板一番谈判后，你终于谈妥了一个好价钱。他吩咐手下把 ${girl} 带到你这里后，你们俩聊了些生意上的事，你还受邀去老板的包厢观看下一场大赛。不久后，卫兵带进来那名阳具女孩运动员，她只穿了一件长浴袍，${his} 脸上带着些许愠色。看来 ${he} 是从 ${his} 前主人的住处被直接带来的，连警告或穿衣服的机会都没有。他肯定很想让 ${him} 尽快离开他的赛跑队伍。在你的命令下，${he} 把浴袍从 ${his} 肩上推下，让它落在地上，然后接受生物识别扫描，登记 ${him} 为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {minAge: 19, maxAge: 22, disableDisability: 1});
			slave.origin = "$He在被卖给你之前，曾在奴隶赛跑中追逐扶她。";
			slave.prestige = 1;
			slave.prestigeDesc = "许多人记得$him是因为在奴隶女孩比赛中，$he在抓住她们后将$his的阴茎插入了无数跑者的阴道中。";
			slave.devotion = random(-15, 10);
			slave.trust = random(-20, 10);
			setHealth(slave, jsRandom(30, 50), undefined, undefined, 0, 0);
			slave.shoulders = random(1, 2);
			slave.face = random(20, 60);
			slave.skill.vaginal = 0;
			slave.skill.anal = random(0, 15);
			slave.skill.oral = random(0, 15);
			slave.skill.penetrative = jsRandom(50, 70);
			slave.skill.whoring = 0;
			slave.boobs = random(1, 4) * 100;
			slave.vagina = -1;
			slave.ovaries = 0;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.anus = 0;
			slave.dick = random(4, 5);
			slave.balls = random(3, 4);
			slave.scrotum = slave.balls;
			slave.natural.height = random(180, 200);
			slave.height = Height.forAge(slave.natural.height, slave);
			slave.weight = 0;
			slave.muscles = 50;
			slave.intelligence = random(-50, 50);
			slave.career = "an athlete";
			slave.fetish = "dom";
			slave.behavioralFlaw = "arrogant";
			slave.behavioralQuirk = "fitness";
			slave.sexualQuirk = "perverted";
			slave.sexualFlaw = "judgemental";
			return slave;
		}
	}
};
