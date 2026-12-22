App.Events.recFSPetiteAdmirationTwo = class recFSPetiteAdmirationTwo extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSPetiteAdmiration > random(1, 100) ? 1 : 0;
	}
	execute(node) {
		let r = [];
		const slave = GenerateNewSlave("XX", {
			minAge: 30, maxAge: 36, ageOverridesPedoMode: 1, disableDisability: 1
		});
		slave.career = "a porn star";
		generateSalonModifications(slave);
		slave.origin = "$He 将$himself交给你奴役，因为$he觉得你的巨构城市会是个不错的养老之地。";
		slave.natural.height = random(90, 100);
		slave.height = slave.natural.height;
		slave.geneticQuirks.dwarfism = 2;
		slave.boobsImplant += random(4, 6)*200;
		slave.boobs += slave.boobsImplant;
		slave.boobsImplantType = "string";
		if (slave.boobsImplant / slave.boobs >= 0.90) {
			slave.boobShape = "spherical";
			slave.nipples = "flat";
		} else {
			slave.boobShape = "normal";
		}
		slave.buttImplant += 2;
		slave.butt += slave.buttImplant;
		slave.buttImplantType = "normal";
		slave.hips = 2;
		slave.lips = 60;
		slave.lipsImplant = 10;
		slave.face = Math.clamp(slave.face+40, -100, 100);
		slave.faceShape = "sensual";
		slave.devotion = random(40, 65);
		slave.trust = random(45, 65);
		setHealth(slave, jsRandom(20, 40), undefined, undefined, 0, 0);
		slave.anus = 2;
		slave.vagina = 2;
		slave.weight = random(-20, 20);
		slave.piercing.genitals.weight = 1;
		slave.piercing.tongue.weight = 1;
		slave.piercing.ear.weight = 1;
		slave.skill.vaginal = 100;
		slave.skill.oral = 100;
		slave.skill.anal = 100;
		slave.skill.whoring = 100;
		slave.skill.entertainment = 100;
		slave.pubicHStyle = "waxed";
		slave.underArmHStyle = "waxed";
		slave.behavioralFlaw = "arrogant";
		slave.sexualFlaw = "none";

		const {
			He,
			his, he, him
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = 3000;
		const cost = slaveCost(slave) - contractCost;
		const {say} = getEnunciation(slave);
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`打电话的人在体型上相当不寻常，甚至显得明显不自然，因为他们是个侏儒，却有着按比例来说极其巨大的植入体。${He}把${his}双臂交叉在${his}胸前，并鉴于${his}的体型开始了一段颇为傲慢的长篇大论。`);
		r.push(Spoken(slave, `“别以为可以叫我侏儒，这可是百分之百的矮小<i>和</i>丰满身材，你不同意吗？”`));
		r.push(`${He} 向后一挺并抓住 ${his} 肥大的臀部，${his} 衬衫在这个过程中几乎要撑破。`);
		r.push(Spoken(slave, `“你眼前看到的这一切，只要你好好开口就全是你的了。你看，我这辈子过得挺苦的，”`));
		r.push(`${he} 一边 ${say}s，一边做吸吮阴茎的动作，`);
		r.push(Spoken(slave, `“而且我正打算退休后享清福。据我所知，像我这样的明星，不如就在${V.arcologies[0].name}为我立一座基座，好让所有人都能沐浴在我曲线玲珑的光辉之下。”`));
		r.push(`${He} 一分为二，直视 ${his} 剃净的阴道。`);
		r.push(Spoken(slave, `"那不如你请我进去，好让我可以欢迎 <i>你</i> 呢？"`));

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
			r.push(`${He} 毫不掩饰地穿着${his}精美衣物到来。`);
			r.push(Spoken(slave, `"我并不后悔，"`));
			r.push(`${he} 悄悄地说，`);
			r.push(Spoken(slave, `“但这套衣服能凸显我的好身材。”`));
			r.push(`最终${he}叹了口气，动手把${his}的胸部从紧绷的连衣裙里挤出来。`);
			r.push(Spoken(slave, `“那么，我们先做什么呢？我确定我知道一些能让你也脸红的招数，性感宝贝。”`));
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			const frag = new DocumentFragment();
			r = [];
			cashX(cost, "slaveTransfer");
			r.push(`${He} 毫不掩饰地穿着${his}精美衣物到来。`);
			r.push(Spoken(slave, `“我不后悔，”${he} 娇羞地说，`));
			r.push(Spoken(slave, `“但这套衣服能凸显我的好身材。”`));
			r.push(`最终${he}叹了口气，动手把${his}的胸部从紧绷的连衣裙里挤出来。`);
			r.push(Spoken(slave, `“那么，我们先做什么呢？我确定我知道一些能让你也脸红的招数，性感宝贝。”`));
			r.push(`当购买者的代理人似乎要把${him}带走时，${he}嗤之以鼻，并追问是谁买下了${him}。你告诉${him}，是一位繁育者，打算培育出完美的奴性矮人种族。`);
			r.push(Spoken(slave, `“哦，绝对不行！你知道我花了多少心血来塑造这具身体吗！？你以为我会让哪个混蛋用孩子把它毁掉？！你可以滚去操——”`));
			r.push(`被塞进袋子里，扛在特工肩上，${he}就此消失，再也见不到了。`);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};

