App.Events.recRacerWinner = class recRacerWinner extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "赛车胜利者";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him, girl, woman} = getPronouns(slave);
		let r = [];

		r.push(`早上来到办公桌前，你看到助理标记了一条有趣的新闻，让你查看。看起来，奴隶赛跑联赛的月度决赛是在昨天举行的。你按下键盘上的一个按钮，查看了排名，然后选择播放比赛结束的视频——一个非常漂亮的年轻女子率先冲过终点线，紧接着是另外六个奴隶。这是一场相当精彩的表演，因为当然，他们全都赤裸着身子——或者说几乎如此，因为除了小号的乳房外，运动文胸是必需品。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`无论你的前任有什么过错，当初奴隶竞速联盟刚起步时，他支持它无疑做了一件非常正确的事。如今，你的许多居民经常观看正在进行的比赛——而在组织者日程中的特别赛事期间，生态建筑里明确占多数的人也会把观看比赛算进安排。民众绝对的最爱是“维斯塔利亚追猎”：十二名处女沿着赛道被阳具硕大的扶她追赶。任何落后的人很快就会在众目睽睽之下被夺走童贞，就在赛道上。她们的处女膜被撕裂的瞬间，鲜血沿着大腿流下，伴随着撕心裂肺的尖叫，成为观众们津津乐道的谈资。只有最快的人才能在被扑倒并狠狠干上一顿之前抵达终点线。这相当冒险，因为奴隶珍贵的处女之身就这样被牺牲掉，但当然，成功抵达的人会为他们的主人赢得大笔奖金。你刚切换频道，想看看这场行动的重播，镜头正掠过参赛者那十分惹眼的队列，这时你的通讯器响了，有来电。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`仿佛是命运的安排，打电话来的是当地赛道的主人，他想向你提出一笔交易。原来他想把自己的一名极有名望的处女赛跑选手卖给你。${He}已经连续三年蝉联该赛道的冠军，是奴隶${girl}短跑选手中的处女女王……所以这个男人决定在${his}人气正旺时卖掉${him}，以实现利润最大化，而不是在下一场大赛中冒险蒙受损失。这是一项属于年轻${woman}的运动，随着新秀正在接受训练，他觉得是时候给`);
		if (slave.actualAge >= 20) {
			r.push(`年轻人`);
		} else if (slave.actualAge >= 13) {
			r.push(`teenaged`);
		} else {
			r.push(`pre-teen`);
		}
		r.push(`奴隶${girl}有了新用途。当然，许多有意向的买家都想买下${him}，但出于尊重，他先来找你。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `年轻的${woman}非常漂亮，身材也很高挑，只是胸部略显平平。凭借${he}在${his}赛车生涯中赢得的名气，如果让${he}去做妓女，会引来相当多的兴趣。${him}的价格自然反映了这一点——你怀疑自己很难以低于${cashFormat(10000)}的价格买到。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 10000;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`奴役 ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		App.Events.addResponses(node, responses);

		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`与赛道主人一番讨价还价后，你们终于谈妥了一个不错的价格。他吩咐手下把${girl}带到你面前后，你们俩聊了些生意上的事，你还受邀去主人的包厢观看下一场大赛。不一会儿，卫兵带进来那名处女运动员，她穿着一件可爱又暴露的白色连衣裙，凸显出${his}的纯洁与处女之身。在你的命令下，${he}爽快地脱下它，让薄薄的布料落在地上，然后接受生物特征扫描，将${him}登记为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: Math.min(21, Math.max(11, V.minimumSlaveAge) + 3),
				maxAge: 24,
				disableDisability: 1
			});
			slave.origin = "$He在被卖给你之前是奴隶竞速中著名的处子跑者。";
			slave.prestige = 2;
			slave.prestigeDesc = "多年来，$he以$his的处女之身完好无损，在一场又一场比赛中获胜，令奴隶女孩竞速的观众们欣喜不已。";
			slave.devotion = random(15, 25);
			slave.trust = random(10, 20);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 0);
			slave.face = random(20, 60);
			slave.skill.vaginal = 0;
			slave.skill.anal = random(0, 15);
			slave.skill.oral = random(0, 15);
			slave.skill.whoring = 0;
			slave.boobs = either(100, 200, 300);
			slave.vagina = 0;
			slave.trueVirgin = 1;
			slave.ovaries = 1;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.natural.height = random(180, 200);
			slave.height = Height.forAge(slave.natural.height, slave);
			slave.shoulders = random(-1, 1);
			slave.hips = -1;
			slave.butt = 0;
			slave.anus = 0;
			slave.weight = 0;
			slave.muscles = 50;
			slave.intelligence = random(-15, 50);
			slave.skill.entertainment = 35;
			slave.career = "an athlete";
			slave.fetish = "pregnancy";
			slave.behavioralFlaw = "arrogant";
			slave.behavioralQuirk = "fitness";
			slave.sexualQuirk = "tease";
			slave.sexualFlaw = "none";
			return slave;
		}
	}
};
