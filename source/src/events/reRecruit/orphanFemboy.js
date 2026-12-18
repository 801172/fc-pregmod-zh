App.Events.recOrphanFemboy = class recOrphanFemboy extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 0
		];
	}

	get eventName() {
		return "Orphan Femboy";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, him, himself} = getPronouns(slave);
		const title = (V.PC.title !== 0) ? `Sir` : `Ma'am`;
		let r = [];

		r.push(`一封关于在弧区孤儿院举办“开放参观日”的邀请函出现在你的收件箱里，促使你在日程中腾出些时间前去看看。这家机构由一家活跃于众多自由城市的善意非营利组织运营，确实收容了不少孤儿（既有本地的，也有从旧世界的混乱中拯救出来的），在教育和为他们寻找新家方面做得非常出色。不过，考虑到时局如此，经营这里的人终究还是抱有一种……现实的态度。因此，为了让孤儿院维持下去，那些一直未被收养、直到成年的人会被卖为奴隶。在法律上，这种做法很容易安排，因为任何孤儿的生命债务都会随着年岁逐年累积，几乎自动就让他们超过了可被奴役的界限。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`知道等待自己的是什么，设施里的教师会相应地训练学生，并试图向即将年满十八岁的人灌输服从与接受。临时带到你面前的这个年轻人据说是个好学生，对课程也接受得很快。他至今未被收养的原因很明显——这个十八岁的少年身材相对矮小，面容又过于漂亮阴柔，无法吸引想给家里添个男孩的人。但对你来说，他正合用途。稍加训练，这个少年就会成为极好的扶她。你走近他，对这个即将成为奴隶的少年问了几句，发现他紧张但相当服从命令。为试探他的底线，你让他在原地立刻脱下裤子，露出他身上有一处一点也不小——他的阴茎。当你问他觉得自己成为扶她怎么样时，他起初哑口无言，在你逼视下才结结巴巴地说出，`);
		r.push(Spoken(slave, `"我——呃，我会尽力的，${title.toLowerCase()}！"`));
		r.push(App.UI.DOM.makeElement("span", `满意之后，你不再管他，并与一名管理员简短讨论，管理员将这名年轻人——或者更确切地说是扶他——的要价定为${cashFormat(1500)}。`, "note"));

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

		App.Events.addParagraph(node, r);
		const contractCost = 1500;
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
			r.push(`你在智能手机上点了几下转账，然后让人把你新买下的财产带到你的顶层公寓。面对被实际出售的整个过程，${slave.slaveName}看起来确实相当害怕，但${he}还是顺从地遵照你的指示脱光衣服，让${himself}接受生物识别扫描并登记为你的财产。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XY", {
				minAge: 18, maxAge: 18,
				ageOverridesPedoMode: 1, disableDisability: 1
			});
			generateSalonModifications(slave);
			slave.origin = "$He 一直在孤儿院生活到成年，随后 $he 被卖给了你。";
			slave.devotion = random(10, 40);
			slave.trust = random(-25, 0);
			setHealth(slave, jsRandom(10, 40), undefined, undefined, undefined, 0);
			slave.face = random(20, 60);
			if (slave.faceShape === "masculine") {
				slave.faceShape = "cute";
			}
			slave.skill.vaginal = 0;
			slave.skill.anal = 15;
			slave.skill.oral = 35;
			slave.skill.entertainment = 0;
			slave.skill.penetrative = 0;
			slave.skill.whoring = 15;
			slave.boobs = 200;
			slave.dick = random(3, 4);
			slave.balls = random(2, 3);
			slave.scrotum = slave.balls;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.natural.height = random(140, 170);
			slave.height = Height.forAge(slave.natural.height, slave);
			slave.hips = random(-1, 0);
			slave.butt = 1;
			slave.anus = 1;
			slave.weight = random(-80, -20);
			slave.waist = random(-40, 0);
			slave.muscles = 0;
			slave.shoulders = random(-1, 0);
			slave.intelligence = random(-50, 50);
			slave.career = "an orphan";
			slave.fetish = "humiliation";
			slave.behavioralQuirk = either("adores men", "adores women", "funny", "insecure");
			slave.sexualQuirk = either("caring", "gagfuck queen", "strugglefuck queen", "tease", "unflinching");
			return slave;
		}
	}
};
