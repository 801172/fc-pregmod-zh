App.Events.recFSEdoRevivalist = class recFSEdoRevivalist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.FSAnnounced === 1,
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		return V.arcologies[0].FSEdoRevivalist > random(1, 100) ? 1 : 0;
	}

	execute(node) {
		let r = [];
		const slave = GenerateNewSlave(null, {maxAge: 24, disableDisability: 1, race: "nonslave"});
		slave.origin = "$He把$himself送给你做奴隶，因为$he对中世纪日本文化的看法天真得令人作呕。";
		slave.devotion = random(-15, -5);
		slave.trust = random(5, 15);
		slave.career = "a student";
		generateSalonModifications(slave);
		setHealth(slave, jsRandom(-20, 0), undefined, undefined, 0, 0);
		slave.face = random(-60, 10);
		slave.weight = random(20, 100);
		slave.vagina = 0;
		slave.trueVirgin = 1;
		slave.skill.vaginal = 0;
		slave.skill.whoring = 0;
		slave.skill.entertainment = 0;
		slave.intelligence = random(-50, 50);
		slave.intelligenceImplant = 15;
		if (slave.physicalAge >= 12) {
			slave.teeth = "normal";
		}
		slave.behavioralFlaw = either("gluttonous", "liberated");
		slave.sexualFlaw = either("apathetic", "idealistic", "none", "none", "shamefast");

		const {
			He,
			his, he, him, himself, woman
		} = getPronouns(slave);
		const {HeA} = getPronouns(assistant.pronouns().main).appendSuffix("A");
		const contractCost = sexSlaveContractCost();
		const cost = slaveCost(slave) - contractCost;
		r.push(`作为新自由城市世界的一位知名巨头，你收到的信息如此之多，以至于${V.assistant.name}不得不相当严厉地筛选它们。${HeA}只让最重要的信息传到你这里。不过，有一类信息无论内容如何总能通过，那就是自愿为奴的请求。随着新世界逐渐成形，这类请求已不像从前那般罕见，反而越来越多，几乎每天都有成百上千的奴隶主向你提交申请，渴望成为你的奴仆，甘愿被你鞭打、凌辱、羞辱，甚至在你面前跪下舔舐自己的汗水和泪水。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`来电者是一位年轻的${woman}，他努力阻止${himself}将生硬的日本俚语夹杂在${his}那令人尴尬的社交絮语中。就你能理解的${his}胡言乱语而言，${he}似乎从某处得到了一个滑稽的、浪漫化的封建日本版本，并且愿意为了加入你的复兴主义摩天大楼而接受奴役。无论谁在传播这些废话，你欠他一个人情；这个农奴即将迎来一场极其难堪的醒悟。`);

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
			r.push(`${He} arrives with doubt already clouding ${his} eyes. It seems ${he} 路过该生态建筑中一家颇为下流的酒吧时 ${his} way up to your penthouse; 那些喧闹的顾客大口灌着廉价清酒、对穿着松散和服的妓女动手动脚的景象，似乎并不属于 ${his} expectations. As the enslavement process winds on, ${he} 本能地开始四下张望寻找逃路，随后慢慢瘫倒进 ${himself} as ${he} realizes there is none.`);
			App.Events.addParagraph(frag, r);
			frag.appendChild(App.UI.newSlaveIntro(slave));
			return frag;
		}

		function sell() {
			cashX(cost, "slaveTransfer");
			return `${He} arrives with doubt already clouding ${his} eyes. It seems ${he} 路过该生态建筑中一家颇为下流的酒吧时 ${his} way up to your penthouse; 那些喧闹的顾客大口灌着廉价清酒、对穿着松散和服的妓女动手动脚的景象，似乎并不属于 ${his} expectations. When a buyer's agent arrives to take charge of ${his} low-value body, ${he} 勉强挤出最后一句蹩脚的日语 (a childish insult) before he bags ${him}. 袋子里的人痉挛般地挣扎着，直到他用指节狠狠顶中其腰部，把袋子甩到肩上扛了出去，并朝你露出同情的苦笑。`;
		}
	}
};
