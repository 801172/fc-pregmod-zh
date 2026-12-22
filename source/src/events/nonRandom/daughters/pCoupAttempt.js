// cSpell:ignore pcaj

App.Events.PCoupAttempt = class PCoupAttempt extends App.Events.BaseEvent {
	execute(node) {
		let r = [];
		const traitor = getTraitor();
		const traitorActor = traitor.actor;
		const {
			He,
			him
		} = getPronouns(traitorActor ? traitorActor : {pronoun: App.Data.Pronouns.Kind.neutral});
		let pcaj;
		let traitorDeath;

		V.nextButton = "Continue";
		V.daughtersVictory = 1;
		const secExpUnits = App.Mods.SecExp.battle.activeUnits();

		if (traitorActor !== 0) {
			const weeks = traitor.weeks - 1;
			const pregWeeks = traitor.weeks - 1;
			traitor.weeks = 0;

			WombProgress(traitorActor, pregWeeks, pregWeeks); /* In all cases should be done */
			WombUpdatePregVars(traitorActor);
			if (WombBirthReady(traitorActor, traitorActor.pregData.normalBirth) > 0) { /* normal birth case, partial birthers not supported*/
				traitorActor.preg = 0;
				traitorActor.contraceptives = 1;
				traitorActor.counter.birthsTotal += WombBirthReady(traitorActor, traitorActor.pregData.normalBirth);
				WombFlush(traitorActor);
			} else { /* still pregnant slave */
				traitorActor.preg = WombMaxPreg(traitorActor); /* most ready fetus is a base*/
				traitorActor.pregWeek = WombMaxPreg(traitorActor); /* most ready fetus is a base*/
			}
			SetBellySize(traitorActor); /* In any case it's useful to do.*/

			if (traitorActor.bald !== 1) {
				if (traitorActor.hLength < 150) {
					traitorActor.hLength += weeks;
				}
			}
			ageSlaveWeeks(traitorActor, weeks);
		}
		const doubleAgent = ["agent", "trapper"].includes(traitor.type) ? 1 : 0;

		r.push(`半夜时分，一阵震动整个生态建筑的剧烈颠簸将你惊醒，伴随着远处传来的一声巨响。紧接着是生态建筑警报系统的尖啸，最后是一阵微弱的噼啪声，逐渐演变成持续不断的枪声。主电源中断，你在黑暗中摸索着来到靠应急备用电源运行的视频监视器前。自由之女在生态建筑中的同情者比你想象的还要多，他们武装精良，并且占据了出其不意的优势。`);
		if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
			r.push(`然而，${V.arcologies[0].name} 是一个无法被偷袭的社会，因为它的每一位公民都持有武器，并受过训练，能够即刻投身于罗马的防御。就在你竭力重新建立控制之时，你听到周围传来雷鸣般、无处不在的怒吼。你的公民们已经投入了战斗。`);
		}

		if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
			r.push(`然而，${V.arcologies[0].name} 有对你狂热忠诚、训练有素的帝国骑士守卫，他们中的许多人身着厚重战甲，几乎迫不及待地想要抓住这样的机会。你还没来得及喊出第一道命令，就已经能听到激烈战斗的声音。骑士们绝不是会被偷袭的人。`);
		}

		if (V.arcologies[0].FSAntebellumRevivalistLaw2 === 1) {
			r.push(`然而，${V.arcologies[0].name} 是一个每位公民拥有超过一百支枪械的社会，其中足够多的人早就渴望这样一刻。你还没来得及下达第一道命令，公民民兵就已经动员起来，涌上街头，渴望见血。`);
		}

		App.Events.addParagraph(node, r);
		r = [];

		if (V.hackerSupport === 0) {
			r.push(`生态建筑的许多系统都无法正常响应。看来自由之女对你系统的渗透十分彻底。你的安保系统还算能正常运作，但叛军得到了对灯光和门锁等设施的部分控制权的协助。`);
		} else {
			r.push(`看来你的便利网络战盟友正在产生效果。生态建筑的系统运作完美，除非叛军物理性地关闭它们。他们的战士被不合作的灯光、抗性的锁定系统，甚至${V.assistant.name}被选择性地部署的消防系统所阻碍，用以遮蔽视线。`);
		}

		App.Events.addParagraph(node, r);
		r = [];

		if (V.personalArms === 0) {
			r.push(`由于你既没有精良的武器，也没有坚固的护甲，你留在顶层公寓里，尽你所能协调防御。`);
		} else if (V.personalArms === 1) {
			r.push(`自由之女惊愕地看到你身着全套装甲，雷鸣般大步走出顶层公寓。你的外骨骼装载了声波防暴控制系统，甚至能让你俘虏敌人。`);
		} else {
			r.push(`自由之女惊愕地看到你身着全套装甲，雷鸣般大步走出顶层公寓。你的外骨骼装载了声波防暴控制系统，甚至能让你俘虏敌人。`);
			if (V.arcologyUpgrade.drones > 0) {
				r.push(`与此同时，你的安保无人机正忙着重新装填弹药，很快生态建筑中最主要的声音就变成了它们小口径枪械发出的撕裂般声响。其中几架仍保留着非致命武器，会俯冲而下，在可能的情况下制服目标。`);
			}
		}

		if (traitorActor !== 0 && (traitor.type === "trapper" || traitor.type === "agent")) {
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你偶尔会瞥见 ${traitorActor.slaveName} 在队伍中散播混乱。`);
			if (random(1, 100) > traitorActor.intelligence + traitorActor.intelligenceImplant) {
				traitorDeath = 1;
			}
		}

		App.Events.addParagraph(node, r);
		r = [];

		if (secExpUnits === 0 && V.mercenaries === 0 && V.arcologies[0].FSRomanRevivalistLaw === 0 && V.arcologies[0].FSNeoImperialistLaw1 === 0 && V.arcologies[0].FSAntebellumRevivalistLaw2 === 0) {
			r.push(`只有你独自在为保卫家园出力。`);
		} else if (V.mercenaries === 1) {
			r.push(`你的雇佣兵拼命守卫营房，但除此之外几乎无暇他顾。`);
		} else if (V.mercenaries === 3) {
			r.push(`你的雇佣兵们设法迅速投入了行动，但被困在街道上。他们不得不进行一场混乱的战斗以建立防线。只有防线稳定下来，他们才能向外推进。`);
		} else if (V.mercenaries === 5) {
			r.push(`你的${V.mercenariesTitle}分散进入生态建筑，如同中世纪的骑士对抗农民般不可战胜。他们对女儿们的统治如此绝对，以至于能够俘虏许多叛军。他们的盔甲常常允许他们接近武装的叛军，并手动解除他们的武装。`);
		}
		if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
			r.push(`随着危机到来又被度过，被武装成轻装兵的下层公民——配备较轻的武器和单兵装甲——开始清扫生态建筑，以确保无人逃脱。与此同时，被武装成重装兵的中层公民身着重甲，有条不紊地碾碎一处处武装抵抗。最难缠的叛军团伙则留给身着外骨骼装甲的三线兵对付。`);
		}
		if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
			r.push(`当叛军被你始终戒备的帝国骑士及其装备轻便却狂热坚定的卫兵所展现出的惊人组织化初步抵抗击退时，人们越来越清楚地意识到，你的生态建筑为应对这类事件做了多么充分的准备。即便火焰在家园的街道上肆虐，骑士们仍几乎不受打在厚重板甲上噼啪作响的炮火干扰，穿过叛军阵线向前攀行，用巨大的重型枪械倾泻爆炸性齐射，并以全息武器直接冲入近身肉搏。`);
		}
		if (V.arcologies[0].FSAntebellumRevivalistLaw2 === 1) {
			r.push(`当叛军被一群武装精良、热切得令人不安的市民逼退时，很明显许多民兵组织已经为这类袭击演练了一段时间。他们以秩序井然的班队穿过熟悉的走廊，身上胡乱混搭着实用装备和纯装饰性的物件，每名士兵或每个小队都穿着独特。他们利用主场优势伏击并趁入侵者阵型错乱时将其抓住，毫不留情地结果了他们。缴获战利品已经开始——被剥光衣服的战斗人员被链条拴着，跟在市民身后。`);
		}

		if (secExpUnits >= 4) {
			r.push(`你的`);
			if (secExpUnits >= 9) {
				r.push(`massive`);
			} else if (secExpUnits >= 7) {
				r.push(`huge`);
			} else if (secExpUnits >= 4) {
				r.push(`small`);
			}
			r.push(`私人军队迅速而高效地协助防御 ${V.arcologies[0].name}.`);
		}

		App.Events.addParagraph(node, r);
		r = [];

		const newSlaves = [];
		if ((secExpUnits / 2) + V.arcologies[0].FSRomanRevivalistLaw + V.arcologies[0].FSNeoImperialistLaw1 + V.arcologies[0].FSAntebellumRevivalistLaw2 + V.mercenaries + V.personalArms + V.hackerSupport + doubleAgent > 8) {
			r.push(`<span class="yellow">自由之女已被彻底击溃。</span>${V.arcologies[0].name} has been slightly damaged, but even as the last pockets of resistance are crushed, your citizens begin repairs themselves. The effect on your reputation is <span class="green"> 极其积极,</span> since your victory was insultingly easy and barely set the arcology's prosperity back at all. You also took a truly impressive bag of prisoners.`);
			V.daughtersVictory = 3;
			cashX(-2000, "war");
			cashX(forceNeg(Math.trunc(V.cash * 0.2)), "war");
			V.arcologies[0].prosperity = Math.trunc(V.arcologies[0].prosperity * 0.7);
			repX(2000, "war");
			for (let pca = 0; pca < 8; pca++) {
				let slave;
				if (random(0, 99) < V.seeDicks) {
					slave = GenerateNewSlave("XY", {minAge: 16, maxAge: 32, disableDisability: 1});
					generateSalonModifications(slave);
					slave.weight = random(-20, 30);
					slave.muscles = random(20, 80);
					slave.waist = random(10, 80);
				} else {
					slave = GenerateNewSlave("XX", {minAge: 16, maxAge: 32, disableDisability: 1});
					generateSalonModifications(slave);
					slave.weight = random(-50, 30);
					slave.muscles = random(0, 80);
					slave.waist = random(-20, 20);
				}
				slave.origin = "$He是一名被奴役的自由之女会成员。";
				newSlaves.push(slave);
			}
			addTrinket("一件带有自由之女标志的损坏的携板背心");
			r.push(IncreasePCSkills('warfare', 5));
		} else if (V.arcologies[0].FSRomanRevivalistLaw === 1 || V.arcologies[0].FSNeoImperialistLaw1 === 1 || V.arcologies[0].FSAntebellumRevivalistLaw2 === 1) {
			r.push(`<span class="yellow">自由之女会已被彻底消灭。</span> <span class="red">${V.arcologies[0].name} has been damaged,</span> and the repairs will be quite costly. However, the effect on your reputation is <span class="green"> 非常积极,</span> 因为尽管你的胜利来之不易，却使生态建筑的繁荣倒退了 <span class="red"> 相当多,</span> you did better than other arcology owners have done when faced with similar well-armed unrest. You also took a truly impressive bag of prisoners.`);
			V.daughtersVictory = 3;
			cashX(-5000, "war");
			cashX(forceNeg(Math.trunc(V.cash * 0.2)), "war");
			V.arcologies[0].prosperity = Math.trunc(V.arcologies[0].prosperity * 0.7);
			repX(1000, "war");
			if (V.seeDicks >= 50) {
				pcaj = 5;
			} else if (V.seeDicks > 0) {
				pcaj = 2;
			} else {
				pcaj = 0;
			}
			for (let pca = 0; pca <= pcaj; pca++) {
				const slave = GenerateNewSlave("XY", {minAge: 16, maxAge: 32, disableDisability: 1});
				generateSalonModifications(slave);
				slave.origin = "$He是一名被奴役的自由之女会成员。";
				slave.weight = random(-20, 30);
				slave.muscles = random(20, 80);
				slave.waist = random(10, 80);
				newSlaves.push(slave);
			}
			if (V.seeDicks < 50) {
				pcaj = 5;
			} else if (V.seeDicks < 100) {
				pcaj = 3;
			} else {
				pcaj = 0;
			}
			for (let pca = 0; pca <= pcaj; pca++) {
				const slave = GenerateNewSlave("XX", {minAge: 16, maxAge: 32, disableDisability: 1});
				generateSalonModifications(slave);
				slave.origin = "$He是一名被奴役的自由之女会成员。";
				slave.weight = random(-50, 30);
				slave.muscles = random(0, 80);
				slave.waist = random(-20, 20);
				newSlaves.push(slave);
			}
			addTrinket("一面自由之女的旗帜，曾悬挂在你生态建筑内他们的前沿指挥所中");
		} else {
			r.push(`<span class="yellow">自由之女已被击败。</span> <span class="red">${V.arcologies[0].name} is heavily damaged,</span> and the repairs will be very costly. The effect on your reputation is <span class="green"> 模糊但积极,</span> 因为尽管你赢了，你的胜利来之不易，却使生态建筑的繁荣倒退了 <span class="red"> 很远.</span>`);
			if (traitorActor !== 0 && !["agent", "trapper"].includes(traitor.type)) {
				r.push(`${traitorActor.slaveName} 在战斗中被杀。`);
				traitor.actor = 0;
				traitor.stats = {};
				traitor.type = 0;
			}
			V.daughtersVictory = 2;
			cashX(-10000, "war");
			cashX(forceNeg(Math.trunc(V.cash * 0.3)), "war");
			V.arcologies[0].prosperity = Math.trunc(V.arcologies[0].prosperity * 0.5);
			repX(500, "war");
			if (V.seeDicks >= 50) {
				pcaj = 3;
			} else if (V.seeDicks > 0) {
				pcaj = 1;
			} else {
				pcaj = 0;
			}
			for (let pca = 0; pca <= pcaj; pca++) {
				const slave = GenerateNewSlave("XY", {minAge: 16, maxAge: 32, disableDisability: 1});
				generateSalonModifications(slave);
				slave.origin = "$He是一名被奴役的自由之女会成员。";
				slave.weight = random(-20, 30);
				slave.muscles = random(20, 80);
				slave.waist = random(10, 80);
				newSlaves.push(slave);
			}
			if (V.seeDicks < 50) {
				pcaj = 3;
			} else if (V.seeDicks < 100) {
				pcaj = 2;
			} else {
				pcaj = 0;
			}
			for (let pca = 0; pca <= pcaj; pca++) {
				const slave = GenerateNewSlave("XX", {minAge: 16, maxAge: 32, disableDisability: 1});
				generateSalonModifications(slave);
				slave.origin = "$He是一名被奴役的自由之女会成员。";
				slave.weight = random(-50, 30);
				slave.muscles = random(0, 80);
				slave.waist = random(-20, 20);
				newSlaves.push(slave);
			}
			addTrinket("一个自由女儿的铜制臂章");
			r.push(IncreasePCSkills('warfare', 5));
		}
		if (V.personalArms > 0) {
			V.PC.skill.combat = Math.min(V.PC.skill.combat + 10, 100);
		}

		if (traitorActor !== 0 && traitorDeath !== 1) {
			if (["agent", "trapper"].includes(traitor.type)) {
				r.push(`${traitorActor.slaveName} 完成了交给的任务后，回到你身边效力 ${him}.`);
				traitorActor.assignment = Job.REST;
			} else if (traitor.type === "hostage") {
				r.push(`${traitorActor.slaveName} 跌跌撞撞地回到顶层公寓，浑身是伤、血迹斑斑，但还活着。`);
				traitorActor.assignment = Job.REST;
				setHealth(traitorActor, traitorActor.health.condition, traitorActor.health.condition - traitorActor.health.shortDamage + 80, traitorActor.health.longDamage, traitorActor.health.illness, traitorActor.health.tired);
			} else {
				r.push(`${traitorActor.slaveName} 被抓获，并已被送回你身边。`);
				traitorActor.assignment = "保持限制";
				setHealth(traitorActor, traitorActor.health.condition, traitorActor.health.condition - traitorActor.health.shortDamage + 80, traitorActor.health.longDamage, traitorActor.health.illness, traitorActor.health.tired);
				traitorActor.origin = "他曾是你的奴隶，但你释放了他，他为此发动了一次针对你的政变。失败后，他再次成为你的财产。";
			}
			restoreTraitor();
		} else if (traitorActor !== 0) {
			r.push(`${traitorActor.slaveName}'的尸体在死者中被发现。${He}死于破坏“女儿们”' efforts.`);
			traitor.actor = 0;
			traitor.stats = {};
			traitor.type = 0;
		}

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`立即出售你的囚犯`, sell, (traitorActor !== 0) ? `${traitorActor.slaveName} 不会出售。` : ""));
		choices.push(new App.Events.Result(`把你的囚犯交给那些遭受财产损失的人`, property, (traitorActor !== 0) ? `${traitorActor.slaveName} 不会出售。` : ""));
		choices.push(new App.Events.Result(`奴役你所有的囚犯`, enslaveAll));

		App.Events.addResponses(node, choices);

		function sell() {
			for (const slave of newSlaves) {
				const cost = slaveCost(slave);
				cashX(cost, "slaveTransfer");
			}
			return `囚犯被出售。`;
		}

		function property() {
			const frag = new DocumentFragment();
			let r = [];
			for (const slave of newSlaves) {
				const cost = slaveCost(slave);
				repX(Math.trunc(cost / 10), "war");
			}
			r.push(`Prisoners <span class="green">given away.</span>`);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function enslaveAll() {
			for (const slave of newSlaves) {
				newSlave(slave); /* skip New Slave Intro */
			}

			return `你干脆亲自把所有俘虏都奴役了。你会让他们为袭击你的生态建筑付出代价。`;
		}
	}
};
