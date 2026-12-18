App.Events.recPaternalistSwanSong = class recPaternalistSwanSong extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
			() => V.arcologies[0].FSPaternalistDecoration === 100,
			() => V.minimumSlaveAge <= 14,
			() => V.week >= 100,
			() => (V.swanSong === undefined || V.swanSong === 0)
		];
	}

	get eventName() {
		return "Paternalist Swansong";
	}

	execute(node) {
		const slave = makeSlave();
		const {He, he, his, him} = getPronouns(slave);
		let r = [];

		V.swanSong = 1;
		r.push(`生态建筑里的日子并非每天都平静，而今天肯定比往常更有活力。看起来有一大群人正聚集在`);
		if (V.terrain !== "oceanic") {
			r.push(`从正门延伸出去的道路，一支豪华车队正驶入。你的生态建筑也无法免受外界旧世界影响，而中央车辆里那个人`);
		} else if (V.terrain === "oceanic") {
			r.push(`从正门延伸出的运河中，一支小型豪华游艇船队正驶入其中。你的生态城也无法免受旧世界外部影响，而中央游艇上的人`);
		}
		r.push(`而恰好就有这样一股力量。最近，一位年轻的音乐神童席卷了旧世界和自由城市。其日渐上升的人气赢得了相当多的追随者，也引起了一些权贵人士的注意。你查看今晚市民的活动日程，果然，这位神童今晚将举行现场音乐会。你吩咐${V.assistant.name}为你架设演出直播，以免打断你的工作。几个小时后，这位年轻艺术家在满座观众前登台。其演唱了最新热门曲目和几首粉丝喜爱的作品，但人群突然安静下来，打断了你的文书工作。你看直播画面，只见这位艺术家站在那里，脸上神情阴沉，泪水顺着脸颊流下，身体抽动着，显然正不时因抽泣而颤抖。其匆匆鞠了一躬便跑下舞台，随后直播信号被切断。你耸耸肩——艺术家也会有崩溃的时候——然后继续手头的工作。出乎意料的是，${V.assistant.name}插话告诉你，有一位不速之客到了。你让人将其带进来，惊讶地发现来人正是那位年轻且明显痛苦不堪的神童。`);
		r.push(Spoken(slave, `"我的制作人让我来这里。; they say I have taken on enough of a debt to be enslaved. I heard that slaves seem to be treated well here and thought that, just maybe, if I convinced them to let my final performance be here, I would have a chance at a better life than at another arcology owned by a crueler master. Please, would you consider taking me in?"`));

		App.Events.addParagraph(node, r);

		const contractCost = 10000;
		const cost = slaveCost(slave) - contractCost;
		const responses = [];
		if (V.cash >= contractCost) {
			responses.push(new App.Events.Result(`Enslave ${him}`, enslave));
		} else {
			responses.push(new App.Events.Result(null, null, `你缺乏奴役${him}所需的资金`));
		}
		responses.push(new App.Events.Result(`Sell ${him} immediately`, sell, `这将带来${cashFormat(cost)}`));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addResponses(node, responses);

		/** @returns {DocumentFragment} */
		function enslave() {
			const el = new DocumentFragment();
			let r = [];
			cashX(forceNeg(contractCost), "slaveTransfer", slave);
			r.push(`${He} 因你买下 ${him} 而再三感谢你，${he} 是真心实意的。${He} 很庆幸被一位仁慈的主人买下，并承诺只要你愿意，随时为你献上私人表演。`);
			V.swanSong = 2;
			App.Events.queueEvent(3, new App.Events.SETheSirenStrikesBack([slave.ID]));
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		/** @returns {DocumentFragment} */
		function sell() {
			const el = new DocumentFragment();
			let r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He} thanks you profusely for purchasing ${him} 还没等你来得及纠正 ${him}, a purchaser's agent arrives to take ${him} away. ${He} looks at you in terror, beginning to sob at having trusted you. You place a hand on ${his} shoulder and reassure ${him}; ${he} has many fans in ${V.arcologies[0].name} that would love to treat ${him} with the kindness ${he} 应得的，而你确保那一群人中最好的一位买下了 ${his} contract. ${He} 听到你的话后眼前一亮，在经纪人讲述所有准备工作时微笑着离开了顶层公寓 ${his} new owner has set up for ${him}.`);
			App.Events.addNode(el, r);
			return el;
		}

		/** @returns {FC.SlaveState} */
		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.minAge = 10;
			pram.maxAge = 14;
			pram.disableDisability = 1;
			pram.race = "nonslave";
			const slave = GenerateNewSlave(null, pram);
			slave.origin = "$He来找你，是为了逃避被卖给残酷的主人，此前$his制片人已将$his的债务告知了$him。";
			slave.career = "a musician";
			slave.devotion = random(30, 100);
			slave.trust = random(30, 100);
			setHealth(slave, jsRandom(0, 100), 0, 0, 0, jsRandom(10, 30));
			if (slave.face < 15) {
				slave.face = random(15, 35);
			}
			slave.anus = 0;
			slave.vagina = 1;
			slave.skill.vaginal = 0;
			slave.skill.oral = 0;
			slave.skill.anal = 0;
			slave.skill.penetrative = 0;
			slave.piercing.ear.weight = 0;
			slave.piercing.nose.weight = 0;
			slave.piercing.eyebrow.weight = 0;
			slave.piercing.navel.weight = 0;
			slave.behavioralFlaw = "none";
			slave.hStyle = "neat";
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.intelligenceImplant = 15;
			slave.intelligence = 100;
			slave.prestige = 3;
			slave.prestigeDesc = "$He 曾是闻名旧世界和自由城市的年轻音乐神童。";
			slave.accent = 1;
			return slave;
		}
	}
};
