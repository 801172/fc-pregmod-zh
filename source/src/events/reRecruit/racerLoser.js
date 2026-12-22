App.Events.recRacerLoser = class recRacerLoser extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "赛车失败者";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him, girl, woman} = getPronouns(slave);
		let r = [];

		r.push(`早上来到办公桌前，你看到助理标记了一条有趣的新闻，让你查看。看起来，奴隶赛跑联赛的月度决赛是在昨天举行的。你按下键盘上的一个按钮，查看了排名，然后选择播放比赛结束的视频——一个非常漂亮的年轻女子率先冲过终点线，紧接着是另外六个奴隶。这是一场相当精彩的表演，因为当然，他们全都赤裸着身子——或者说几乎如此，因为除了小号的乳房外，运动文胸是必需品。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`无论你的前任有什么缺点，他当初在奴隶赛车联盟刚起步时予以支持，无疑做了一件非常正确的事。如今，你的许多居民经常观看比赛——在组织者节目单上的特别活动中，这个数字还会上升到生态建筑里的明显多数。民众绝对最爱的项目是“维斯塔尔狩猎”：十二名处女被那些阴茎硕大、体毛浓密的女奴沿着赛道追赶，每一名女奴都拥有着令人垂涎的巨根，肌肉虬结，汗水淋漓。任何落后的人很快就会被这些女奴按倒在地，撕开她们的裙摆，露出那丰满的臀部，然后在赛道上、以最公开、最羞辱的方式被夺走童贞，阴茎被狠狠地插入阴道，伴随着撕裂声和惨叫。只有最快的人才能不被按倒猛干而冲过终点线，哪怕途中被女奴们撕扯、殴打、甚至咬破阴茎，也要咬牙坚持，直到终点。风险不小，奴隶宝贵的童贞就这样被牺牲掉，但当然，成功跑到终点的人会为主人赢得大笔奖金。你刚切换过去看这场比赛的录像回放，看到镜头掠过参赛者那排十分诱人的身影，那些处女的双腿被束缚在赛道上，阴毛被剃得干干净净，白嫩的皮肤上沾满了汗水和阴道分泌物，而那些女奴则舔舐着她们的臀部，露出狰狞的笑容。这时你的通讯器响起了来电。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`命运使然，打电话来的是本地赛道的老板，想跟你做笔交易。原来他想把自己一位颇有名气的处女赛跑者卖给你。当你问他原因时，他有些惊讶你居然还不知道——原来，年轻的 ${woman} 在昨天的比赛中被一名特别积极的追赶者抓住了，对方把 ${him} 摔倒在地，并用粗大的阳具夺走了 ${his} 的童贞。虽然像 ${him} 这样优秀的运动员通常仍会在他的队伍里有一席之地，但赛道的驻场医生 ${slave.pregKnown === 1 ? `just confirmed` : `suspects`} ${he}怀孕了。堕胎是绝无可能的——因为粉丝们会把这视作可耻的作弊，违背了处女竞速赛的初衷——所以主人现在想在${his}的名气消退之前把${him}卖掉。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `年轻的${woman}非常漂亮，身材也很高挑，只是胸部略显平平。凭借${he}在${his}赛车生涯中赢得的适度名气以及这段生涯轰动的结局，如果让${he}去做妓女，会引来更多的兴趣。由于${he}已不再是处女，${slave.pregKnown === 1 ? `pregnant` : `possibly pregnant`}，而且并未真正受过性行为训练，你大概可以讨价还价一番，以${cashFormat(5000)}的价格得到${him}。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 5000;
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
			r.push(`与赛道主人一番谈判后，你们终于商定了一个好价钱。他吩咐手下把${girl}带给你之后，你们俩聊了些生意上的事，你还受邀前往主人的包厢观看下一场大赛。不久之后，守卫们带进来那位年轻运动员，她穿着一件可爱却又暴露的白色连衣裙，那是处女赛跑者——或者说，在${his}的情况下是前处女——用来“展示”的服装。在你的命令下，${he}顺从地脱下它，让薄薄的布料落在地上，随后接受了生物特征扫描，将${him}登记为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.disableDisability = 1;
			if (V.pedoMode === 1) {
				pram.minAge = V.fertilityAge;
				pram.ageOverridesPedoMode = 1;
			} else {
				pram.minAge = Math.max(11, V.fertilityAge);
				pram.maxAge = 21;
			}
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He被卖给你之前，曾是奴隶赛跑中的处女赛跑者。";
			slave.prestige = 1;
			slave.prestigeDesc = "在$his短暂但非常有前途的奴隶赛车生涯之后——期间$he以处女之身完成了几场比赛——许多人仍深情地记得曾幻想占有$him.";
			slave.devotion = random(15, 25);
			slave.trust = random(15, 25);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 10);
			slave.face = random(20, 60);
			slave.skill.vaginal = 0;
			slave.skill.anal = random(0, 15);
			slave.skill.oral = random(0, 15);
			slave.skill.whoring = 0;
			slave.boobs = random(1, 4) * 100;
			slave.vagina = 1;
			slave.labia = 1;
			slave.ovaries = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.natural.height = random(180, 200);
			slave.height = Height.forAge(slave.natural.height, slave);
			slave.hips = -1;
			slave.butt = 0;
			slave.anus = 0;
			slave.weight = 0;
			slave.muscles = 20;
			slave.shoulders = 0;
			slave.intelligence = random(-50, 50);
			slave.skill.entertainment = 15;
			slave.career = "an athlete";
			slave.fetish = "submissive";
			slave.behavioralFlaw = "anorexic";
			slave.behavioralQuirk = "fitness";
			slave.sexualQuirk = "tease";
			slave.sexualFlaw = "none";
			slave.trueVirgin = 1;
			slave.preg = 1;
			slave.pregWeek = 1;
			slave.pregType = 1;
			WombImpregnate(slave, slave.pregType, slave.pregSource, 1);
			discoverPregnancy(slave);
			return slave;
		}
	}
};
