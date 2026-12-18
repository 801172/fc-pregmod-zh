App.Events.recOrphanRebelliousFemale = class recOrphanRebelliousFemale extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.seeDicks !== 100
		];
	}

	get eventName() {
		return "Orphan Rebellious Female";
	}

	execute(node) {
		const slave = makeSlave();
		const {he, his, him, woman} = getPronouns(slave);
		let r = [];

		r.push(`一封关于在弧区孤儿院举办“开放参观日”的邀请函出现在你的收件箱里，促使你在日程中腾出些时间前去看看。这家机构由一家活跃于众多自由城市的善意非营利组织运营，确实收容了不少孤儿（既有本地的，也有从旧世界的混乱中拯救出来的），在教育和为他们寻找新家方面做得非常出色。不过，考虑到时局如此，经营这里的人终究还是抱有一种……现实的态度。因此，为了让孤儿院维持下去，那些一直未被收养、直到成年的人会被卖为奴隶。在法律上，这种做法很容易安排，因为任何孤儿的生命债务都会随着年岁逐年累积，几乎自动就让他们超过了可被奴役的界限。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`知道将要面对什么，设施里的教师确实会相应地训练学生，并试图向那些即将满十八岁的人灌输服从与接受，但总有一些人听不进这些课程。在刚成年的孤儿中引起你注意的那个年轻${woman}就是这种情况……据各方说法，${he}相当固执，真的不会让${his}意志屈从于任何人——例如早已以某种方式失去了${his}童贞。不过，对于一个喜欢驯服奴隶的人来说，一个价格相当低的年轻奴隶或许值得投资……`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(App.UI.DOM.makeElement("span", `与一名管理员简短讨论后，年轻的 ${woman} 的要价被定为 ${cashFormat(1500)}。`, "note"));

		App.Events.addParagraph(node, r);

		node.append(App.Desc.longSlave(slave, {market: "generic"}));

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
			r.push(`你在智能手机上点了几下完成转账，让人把新到手的货色带到你的顶层公寓。${slave.slaveName} 阴沉着脸回应脱衣的命令，于是只得由卫兵协助把 ${his} 衣服从 ${him} 身上剥下来，接着这名年轻的 ${woman} 在 ${he} 被扫描并登记为你的财产时伸出了 ${his} 舌头。`);
			App.Events.addNode(el, r);
			el.appendChild(App.UI.newSlaveIntro(slave));
			return el;
		}

		function makeSlave() {
			const slave = GenerateNewSlave("XX", {
				minAge: 18,
				maxAge: 18,
				ageOverridesPedoMode: 1,
				disableDisability: 1
			});
			generateSalonModifications(slave);
			slave.origin = "$He 一直在孤儿院生活到成年，随后 $he 被卖给了你。";
			slave.devotion = random(-45, -25);
			slave.trust = random(-25, 0);
			setHealth(slave, jsRandom(10, 40), undefined, undefined, undefined, 0);
			slave.face = random(-30, 30);
			slave.skill.vaginal = 15;
			slave.skill.anal = 15;
			slave.skill.oral = 15;
			slave.skill.entertainment = 0;
			slave.skill.whoring = 15;
			slave.boobs = random(4, 8) * 100;
			slave.natural.boobs = slave.boobs;
			slave.vagina = 1;
			slave.vaginaLube = 1;
			slave.labia = 2;
			slave.ovaries = 1;
			slave.pubicHStyle = "waxed";
			slave.underArmHStyle = "waxed";
			slave.hips = random(-1, 2);
			slave.butt = random(1, 3);
			slave.anus = 1;
			slave.weight = random(-80, 20);
			slave.muscles = random(0, 40);
			slave.shoulders = random(-1, 2);
			slave.intelligence = random(-50, 50);
			slave.career = "an orphan";
			slave.fetish = "pregnancy";
			slave.behavioralFlaw = either("bitchy", "hates men", "hates women");
			slave.sexualFlaw = either("apathetic", "crude", "hates anal", "hates oral", "judgemental");
			return slave;
		}
	}
};
