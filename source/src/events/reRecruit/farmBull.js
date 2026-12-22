App.Events.recFarmBull = class recFarmBull extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "农场公牛";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him,
		} = getPronouns(slave);
		let r = [];

		r.push(`你正百无聊赖地处理着一堆枯燥的行政文件，突然，一名信使闯入你的办公室，将一个装满文件的公文包放在桌上。你打开它，想看看是谁这么有闲心亲自送文件过来，结果发现是自由城市农民协会（FCFA）选中了你的拱顶都市，作为他们下一届半定期大会的举办地。届时，业内重量级人物将齐聚一堂，展示最新的发展成果。听起来像是会议和贸易展的结合，但协会已经租下了你领地中层的大型会议中心，租期整整超过一周。这势必会大大刺激当地经济，让整个区域热闹非凡。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`从所有传单和附加信息来看，协会主席对自由城市是如何运作的非常了解……这使他直接向你推广他的组织。不仅如此——为了讨好你，他还附上了奴隶的记录，包括一个以几乎荒谬的低价购买他自己的马厩中温顺的繁殖公牛（一个阴茎女）的提议。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `查看 ${his} 的属性和附带的视频后，你发现这个扶她健康且得到了妥善照料，配得上作为无数奶牛的珍贵繁育者。${He} 已经繁育了无数后代，如果挤 ${his} 的鸡巴，还能产出相当多的精液。算上登记等费用，也只需 ${cashFormat(2500)} 就能买下 ${him}，并把 ${him} 加入你自己的奴隶队伍。`, ["note"]));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		const contractCost = 2500;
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
			r.push(`在视频通话告诉协会主席你接受 ${slave.slaveName} 的出价时，你被一位能言善辩的说话者勾住了注意力，最终你同意成为他们大会的贵宾。谁知道呢，奴隶养殖业的新发展也许真的值得一学，而获得新奴隶的愉悦感即使无聊也会让你觉得值得。在很短的准备时间里，你刚买下的那个阴茎女孩被带到你的公寓，而 ${he} 顺从地脱下衣服，露出那具布满鞭痕和烙印的身体，双腿微张，跪在地板上，准备接受你的检查，一根相当巨大的阴茎在 ${his} 的双腿之间摇晃，湿漉漉的分泌物顺着大腿滑落，散发出腥臭的气味。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.maxAge = 15;
			pram.disableDisability = 1;
			if (V.pedoMode === 1) {
				pram.minAge = V.potencyAge;
				pram.ageOverridesPedoMode = 1;
			} else {
				pram.minAge = 21;
			}
			const slave = GenerateNewSlave("XY", pram);
			slave.origin = "$He 曾是奴隶主农民马厩里的一头种公牛，后来被卖给你。";
			slave.devotion = random(25, 50);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 0);
			slave.face = random(-30, 30);
			slave.skill.vaginal = 0;
			slave.skill.anal = 35;
			slave.skill.oral = 15;
			slave.skill.penetrative = 65;
			slave.skill.entertainment = 0;
			slave.skill.whoring = 0;
			slave.boobs = 0;
			slave.vagina = -1;
			slave.vaginaLube = 1;
			slave.labia = 1;
			slave.ovaries = -1;
			slave.dick = random(4, 5);
			slave.balls = random(3, 4);
			slave.scrotum = slave.balls;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = random(1, 2);
			slave.butt = random(2, 5);
			slave.anus = 2;
			slave.weight = random(-80, 20);
			slave.muscles = random(10, 50);
			slave.shoulders = random(1, 2);
			slave.intelligence = random(-95, 50);
			slave.piercing.nose.weight = 2;
			slave.career = "a slave";
			slave.fetish = "pregnancy";
			slave.behavioralQuirk = "adores women";
			slave.sexualQuirk = "size queen";
			return slave;
		}
	}
};
