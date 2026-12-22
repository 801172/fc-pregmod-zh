App.Events.recFarmCow = class recFarmCow extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100,
			() => V.seePreg !== 0
		];
	}

	get eventName() {
		return "农场奶牛";
	}

	execute(node) {
		const slave = makeSlave();
		const {
			He,
			he, his, him, woman,
		} = getPronouns(slave);
		let r = [];

		r.push(`你正百无聊赖地处理着一堆枯燥的行政文件，突然，一名信使闯入你的办公室，将一个装满文件的公文包放在桌上。你打开它，想看看是谁这么有闲心亲自送文件过来，结果发现是自由城市农民协会（FCFA）选中了你的拱顶都市，作为他们下一届半定期大会的举办地。届时，业内重量级人物将齐聚一堂，展示最新的发展成果。听起来像是会议和贸易展的结合，但协会已经租下了你领地中层的大型会议中心，租期整整超过一周。这势必会大大刺激当地经济，让整个区域热闹非凡。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`从所有传单和附加信息来看，协会的主席对自由城市是如何运作的非常了解……这使他直接向你推广自己的组织。不仅如此——为了讨好你，他还附上了一份奴隶的记录，包括一个以几乎荒谬的低价购买他本人马厩中温顺的挤奶牛的提议。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `查看 ${his} 的属性和附带的视频后，你发现这个 ${woman} 健康且得到了妥善照料，配得上作为珍贵的产奶者。${He} 已经是三个孩子的母亲，又怀上了一个，使 ${his} 的泌乳完全是自然的。算上登记等费用，也只需 ${cashFormat(2500)} 就能买下 ${him}，并把 ${him} 加入你自己的奴隶队伍。`, "note"));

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
			r.push(`你通过视频通话告诉协会主席，你接受 ${slave.slaveName} 的要价，结果被卷入了与这位能言善辩者的交谈，最后你同意担任他们大会的荣誉嘉宾。谁知道呢，奴隶养殖业的新发展说不定还真值得了解；而获得一名新奴隶的乐趣，即便最后内容无聊，也会让你觉得不虚此行。没过多久，你刚买下的 ${woman} 就被带到你的顶层公寓，${he} 顺从地脱光衣服，露出那具白皙修长的身体，双膝微屈，双手高举过头顶，等待你用目光和指尖细细地检查每一个部位，仿佛这具身体就只是为了取悦你而存在。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const pram = new GenerateNewSlavePram();
			pram.maxAge = 30;
			pram.disableDisability = 1;
			if (V.pedoMode === 1) {
				pram.minAge = V.fertilityAge + 4;
				pram.ageOverridesPedoMode = 1;
			} else {
				pram.minAge = 24;
			}
			const slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He 在被卖给你之前，是某蓄奴农场主牲口棚里的一头奶牛。";
			slave.devotion = random(25, 50);
			slave.trust = random(25, 50);
			setHealth(slave, jsRandom(30, 60), undefined, undefined, 0, 0);
			slave.face = random(-30, 30);
			slave.skill.vaginal = 15;
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			slave.skill.entertainment = 0;
			slave.skill.whoring = 0;
			slave.boobs = random(8, 20) * 100;
			slave.vagina = 2;
			slave.vaginaLube = 1;
			slave.labia = 2;
			slave.ovaries = 1;
			slave.lactation = 1;
			slave.lactationDuration = 2;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = random(0, 2);
			slave.butt = random(2, 5);
			slave.anus = 2;
			slave.weight = random(-80, 20);
			slave.muscles = random(0, 15);
			slave.shoulders = random(0, 2);
			slave.intelligence = random(-95, 50);
			slave.piercing.nose.weight = 2;
			slave.career = "a slave";
			slave.fetish = "pregnancy";
			slave.behavioralQuirk = "advocate";
			slave.sexualQuirk = "caring";
			slave.preg = 15;
			slave.pregType = either(1, 2);
			slave.pregWeek = slave.preg;
			SetBellySize(slave);
			discoverPregnancy(slave, true);
			slave.counter.birthsTotal += 3;
			return slave;
		}
	}
};
