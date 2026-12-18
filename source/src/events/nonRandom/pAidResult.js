App.Events.pAidResult = class pAidResult extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return []; // always run if queued
	}

	execute(node) {
		let r = [];
		V.eventResults.aid = 2;
		V.nationHate += 2;
		r.push(`你通过垂直起降飞行器的监控画面看着它降落`);
		if (V.eventResults.aidTarget === "volleyballTeam") {
			r.push(`beside`);
		} else {
			r.push(`onto the roof of`);
		}
		r.push(`the`);
		if (V.eventResults.aidTarget === "convent") {
			r.push(`剩余女性所在的修道院`);
		} else if (V.eventResults.aidTarget === "school") {
			r.push(`女子学校，其剩余的学生和校长`);
		} else if (V.eventResults.aidTarget === "housewives") {
			r.push(`家庭主妇团体领袖的宅邸`);
		} else if (V.eventResults.aidTarget === "maternity") {
			r.push(`产科病房里剩下的病人`);
		} else if (V.eventResults.aidTarget === "conversion") {
			r.push(`宗教性性取向矫治营，其收容者与所有者`);
		} else if (V.eventResults.aidTarget === "gradeSchool") {
			r.push(`school whose students`);
		} else if (V.eventResults.aidTarget === "volleyballTeam") {
			r.push(`bus whose athletes`);
		} else if (V.eventResults.aidTarget === "seizedMission") {
			r.push(`建造被强奸的传教士`);
		}
		r.push(`你承诺营救${(V.eventResults.aidTarget === "seizedMission") ? ` were holed up in` : ``}. 它的侧门收回，让逃生者们带着自己的私人物品匆忙登机。他们一上机并系好安全带，涡扇发动机便轰鸣起来，飞行器平稳地从屋顶升起，灼热的喷流将屋顶点燃。待它完全转入平飞后，真正的计划开始实施。在一个精心挑选的时刻，每个座位内隐藏的注射器刺入乘客的臀部，将他们击晕。整个过程天衣无缝，药物根据每个人登机时给垂直起降飞行器增加的重量，针对其身体精确调配。这避免了使用气体或飞镖制服群体时可能出现的剂量过量或不足。乘客们整齐划一地瘫倒在将他们固定在座位上的安全束带上。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`当飞行器降落在你的顶层公寓停机坪时，那些试图逃跑的人仍然昏迷不醒。这让对他们进行奴役的过程在体力上颇为费力，不过也确实减少了通常的抱怨；幸运的是，你预留了必要的信用点，用来掩盖这场合法性存疑的奴役。等他们醒来时，他们将与生态建筑中的任何其他新奴隶毫无区别。然而，这起事件的传言仍有可能泄露出去。你的垂直起降飞行器进出首都一事很可能已被注意到并遭人议论。`);
		App.Events.addParagraph(node, r);
		r = [];
		const newSlaves = [];
		let slave;
		if (V.eventResults.aidTarget === "convent") {
			slave = GenerateNewSlave("XX", {minAge: 30, maxAge: 42, disableDisability: 1});
			slave.origin = "$He曾是你所奴役的一个女性宗教团体的首领。";
			slave.career = "a nun";
			slave.devotion = -20;
			slave.trust = random(-90, -75);
			setHealth(slave, jsRandom(-10, 10), undefined, undefined, undefined, 0);
			slave.face = 15;
			slave.anus = 0;
			slave.vagina = 0;
			slave.weight = random(20, 140);
			slave.attrXX = random(60, 90);
			slave.attrXY = random(10, 50);
			slave.energy = random(60, 80);
			slave.skill.vaginal = 0;
			slave.skill.penetrative = 65;
			slave.skill.oral = 35;
			slave.skill.anal = 0;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 0;
			slave.pubicHStyle = "bushy";
			slave.fetish = "dom";
			slave.behavioralFlaw = "devout";
			slave.sexualFlaw = "repressed";
			slave.sexualQuirk = "perverted";
			newSlaves.push(slave);
			const {His} = getPronouns(slave);
			r.push(`无论如何，你奴役了一群不错的人。首领年纪偏大，但并不难看。${His}女孩们更年轻，而且大概有各种令人愉快的压抑倾向可供操纵。`);
			for (let i = 0; i < 3; i++) {
				slave = GenerateNewSlave("XX", {minAge: 18, maxAge: 24});
				slave.origin = "$He曾是你所奴役的一个女性宗教团体中的新成员。";
				slave.career = "a nun";
				slave.devotion = random(-90, -75);
				slave.trust = -20;
				setHealth(slave, jsRandom(-10, 10), undefined, undefined, undefined, 20);
				slave.anus = 0;
				slave.vagina = 0;
				slave.weight = random(-20, -100);
				slave.attrXX = random(10, 50);
				slave.attrXY = random(10, 50);
				slave.energy = random(5, 20);
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 15;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.pubicHStyle = "bushy";
				slave.behavioralFlaw = "devout";
				slave.sexualFlaw = "repressed";
				newSlaves.push(slave);
			}
		} else if (V.eventResults.aidTarget === "school") {
			slave = GenerateNewSlave("XX", {minAge: 26, maxAge: 42, disableDisability: 1});
			slave.origin = "$He曾是一所女子学校的校长，你奴役了该校的残余人员。$he被奴役时，在$his的物品中发现了一根穿戴式假阳具和大量人体润滑剂。";
			slave.intelligence = random(16, 80);
			slave.intelligenceImplant = 15;
			slave.teeth = "normal";
			slave.career = "a principal";
			slave.devotion = -20;
			slave.trust = random(-90, -75);
			setHealth(slave, jsRandom(-10, 10), undefined, undefined, undefined, 0);
			slave.anus = 1;
			slave.vagina = 1;
			slave.weight = random(20, 80);
			slave.attrXX = random(60, 90);
			slave.attrXY = random(10, 50);
			slave.energy = random(60, 80);
			slave.skill.vaginal = 15;
			slave.skill.penetrative = 15;
			slave.skill.oral = 15;
			slave.skill.anal = 15;
			slave.skill.whoring = 0;
			slave.skill.entertainment = 15;
			slave.pubicHStyle = "waxed";
			slave.fetish = "dom";
			slave.behavioralFlaw = either("arrogant", "bitchy", "hates men", "hates men", "liberated");
			slave.sexualFlaw = "shamefast";
			newSlaves.push(slave);
			const {his} = getPronouns(slave);
			r.push(`不管怎样，你奴役了一群不错的人。校长年纪偏大，作为一所女子学校的女校长，她似乎对${his}外貌格外关注。而且不知为何，学校的制服裙子后面似乎相当短。`);
			for (let i = 0; i < 3; i++) {
				slave = GenerateNewSlave("XX", {maxAge: 18, disableDisability: 1});
				slave.origin = "$He曾是一所女子学校的学生，你奴役了该校的残余人员。";
				slave.career = "a student";
				generateSalonModifications(slave);
				slave.devotion = random(-90, -75);
				slave.trust = -20;
				setHealth(slave, jsRandom(-10, 10), undefined, undefined, undefined, 10);
				slave.anus = 1;
				slave.vagina = either(0, 0, 1);
				slave.weight = random(-50, 0);
				slave.attrXX = 70;
				slave.attrXY = random(10, 70);
				slave.energy = random(50, 70);
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 0;
				slave.skill.anal = 15;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.fetish = "buttslut";
				slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy");
				slave.sexualFlaw = either("hates oral", "idealistic", "shamefast");
				newSlaves.push(slave);
			}
		} else if (V.eventResults.aidTarget === "maternity") {
			for (let i = 0; i < 4; i++) {
				const pram = {mature: 0, disableDisability: 1, ageOverridesPedoMode: 1};
				if (V.pedoMode === 1) {
					pram.minAge = V.fertilityAge;
				} else {
					pram.minAge = 20;
					pram.maxAge = 39;
				}
				slave = GenerateNewSlave("XX", pram);
				slave.origin = "$He 是你从受威胁的旧世界医院撤离 $him 时奴役的一名孕妇。";
				slave.career = "a housewife";
				slave.devotion = random(-90, -75);
				slave.trust = -20;
				slave.preg = random(28, 40);
				slave.pregType = either(1, 1, 1, 1, 1, 1, 2);
				slave.pregWeek = slave.preg;
				SetBellySize(slave);
				discoverPregnancy(slave);
				setHealth(slave, jsRandom(-10, 10), undefined, undefined, undefined, 50);
				slave.vagina = random(1, 3);
				slave.boobs += 100 * random(0, 2);
				slave.lactation = 1;
				slave.lactationDuration = 2;
				slave.nipples = either("cute", "inverted", "partially inverted", "puffy");
				newSlaves.push(slave);
			}
			r.push(`无论如何，你奴役了一群不错的家伙。孕妇们各不相同，唯一共同点是她们隆起的大肚子。她们中也没有人情况真正严重，尽管怀着孕，她们应该能较好地适应奴隶生活。`);
		} else if (V.eventResults.aidTarget === "gradeSchool") {
			r.push(`无论如何，你奴役了一群不错的人。这些女孩年龄相仿，年轻且健康。她们的青春与活力应该会让她们颇受欢迎。`);
			for (let i = 0; i < 4; i++) {
				const pram = {disableDisability: 1, ageOverridesPedoMode: 1};
				if (V.minimumSlaveAge <= 7) {
					pram.minAge = 7;
					pram.maxAge = 10;
				} else if (V.minimumSlaveAge <= 11) {
					pram.minAge = 11;
					pram.maxAge = 14;
				} else if (V.minimumSlaveAge <= 15) {
					pram.minAge = 15;
					pram.maxAge = 18;
				} else {
					pram.minAge = 18;
					pram.maxAge = 18;
				}
				slave = GenerateNewSlave(null, pram);
				slave.origin = "$He 是你从一所受威胁的旧世界小学撤离 $him 时奴役的学生。";
				slave.career = "a student";
				generateSalonModifications(slave);
				slave.devotion = random(-90, -75);
				slave.trust = random(-90, -75);
				setHealth(slave, jsRandom(-10, 10), undefined, undefined, 0, jsRandom(40, 70));
				newSlaves.push(slave);
			}
		} else if (V.eventResults.aidTarget === "conversion") {
			r.push(`无论如何，你奴役了一群不错的人。某些宗教团体一直抱着一个可笑的妄想，认为可以通过祈祷改变性取向。以你的经验，激素、药物和服从训练要有效得多。`);
			slave = GenerateNewSlave("XY", {disableDisability: 1, minAge: 26, maxAge: 42});
			slave.origin = "$He曾是一个宗教取向矫正营的主人，你奴役了该营的残余人员。";
			slave.career = "a business owner";
			slave.devotion = -20;
			slave.trust = random(-90, -75);
			setHealth(slave, jsRandom(-10, 10), undefined, undefined, undefined, 0);
			slave.anus = random(2, 3);
			slave.weight = random(20, 80);
			slave.attrXX = random(10, 50);
			slave.attrXY = 90;
			slave.energy = random(30, 80);
			slave.skill.oral = random(50, 100);
			slave.skill.penetrative = random(50, 100);
			slave.skill.anal = random(50, 100);
			slave.skill.whoring = 0;
			slave.skill.entertainment = random(15, 40);
			slave.pubicHStyle = "waxed";
			slave.fetish = either("submissive", "cumslut", "buttslut");
			slave.fetishStrength = random(60, 90);
			slave.behavioralFlaw = either("arrogant", "bitchy", "hates women", "odd", "liberated");
			slave.sexualFlaw = either("repressed", "shamefast");
			newSlaves.push(slave);
			for (let i = 0; i < 3; i++) {
				slave = GenerateNewSlave("XY", {disableDisability: 1, minAge: 16, maxAge: 18});
				slave.origin = "$He曾是宗教取向矫正营的一名囚犯，你奴役了该营的残余人员。";
				slave.career = "a student";
				slave.devotion = random(-90, -75);
				slave.trust = -20;
				setHealth(slave, jsRandom(-10, 10), undefined, undefined, undefined, 20);
				slave.anus = 1;
				slave.weight = random(-50, 0);
				slave.attrXX = random(10, 50);
				slave.attrXY = random(60, 90);
				slave.energy = random(30, 70);
				slave.skill.oral = random(15, 40);
				slave.skill.penetrative = random(15, 40);
				slave.skill.anal = random(15, 40);
				slave.skill.whoring = 0;
				slave.skill.entertainment = 0;
				slave.fetish = "buttslut";
				slave.behavioralFlaw = either("anorexic", "bitchy", "devout", "odd");
				slave.sexualFlaw = either("apathetic", "repressed", "shamefast");
				newSlaves.push(slave);
			}
		} else if (V.eventResults.aidTarget === "volleyballTeam") {
			r.push(`无论如何，你奴役了一群不错的姑娘。她们身体健康、体格结实，而且刚过成年不久，这很可能就是任何走下大巴的人都会被迅速掳走的原因。她们的青春与活力应该会让她们相当受欢迎，而她们处理球类的经验同样如此。`);
			for (let i = 0; i < 4; i++) {
				slave = GenerateNewSlave("XX", {
					disableDisability: 1, ageOverridesPedoMode: 1, minAge: 18, maxAge: 18
				});
				slave.natural.height = Height.randomAdult(slave, {skew: 1, limitMult: [0.5, 2.5]});
				slave.height = Height.forAge(slave.natural.height, slave);
				slave.origin = "$He 是一名排球运动员，你在从一辆抛锚的公交车上疏散 $him 时将其奴役。";
				slave.career = "a student athlete";
				generateSalonModifications(slave);
				slave.devotion = random(-90, -75);
				slave.trust = random(-90, -75);
				setHealth(slave, jsRandom(20, 60), 0, 0, undefined, 90);
				slave.muscles = random(20, 40);
				slave.weight = random(-10, 5);
				slave.waist = random(-40, 0);
				slave.boobs = random(3, 5) * 100;
				slave.natural.boobs = slave.boobs;
				slave.butt = random(1, 2);
				newSlaves.push(slave);
			}
		} else if (V.eventResults.aidTarget === "seizedMission") {
			/* leader */
			let pram = new GenerateNewSlavePram();
			pram.mature = 0;
			pram.disableDisability = 1;
			pram.ageOverridesPedoMode = 1;
			pram.race = "white";
			if (V.pedoMode === 1) {
				pram.minAge = 18;
				pram.maxAge = 24;
			} else {
				pram.minAge = 25;
				pram.maxAge = 39;
			}
			let missLeader = GenerateNewSlave("XX", pram);
			missLeader.origin = "$He 曾是被征服传教区的修女首领。一旦被占领，$he 就被降格为 $his 黑色主人的精液倾倒器。";
			missLeader.career = "a nun";
			missLeader.intelligence = random(16, 80);
			missLeader.intelligenceImplant = 15;
			missLeader.devotion = 40;
			missLeader.trust = random(0, 40);
			setHealth(missLeader, jsRandom(-50, 10), normalRandInt(15, 3), undefined, undefined, 60);
			missLeader.anus = 3;
			missLeader.vagina = 5;
			missLeader.weight = random(-80, -20);
			missLeader.muscles = random(-20, 0);
			missLeader.waist = random(-40, 0);
			missLeader.attrXY = random(0, 10);
			missLeader.energy = random(0, 20);
			missLeader.skill.vaginal = 50;
			missLeader.skill.oral = 75;
			missLeader.skill.anal = 25;
			missLeader.pubicHStyle = "bushy";
			missLeader.underArmHStyle = "bushy";
			missLeader.preg = random(15, 25);
			missLeader.pregType = 1;
			missLeader.pregWeek = missLeader.preg;
			SetBellySize(missLeader);
			discoverPregnancy(missLeader);
			WombFatherRace(missLeader, "black");
			missLeader.counter.birthsTotal = 3;
			missLeader.bellySag = 5;
			missLeader.bellySagPreg = 5;
			missLeader.boobs += 100 * random(1, 3);
			missLeader.lactation = 1;
			missLeader.lactationDuration = 2;
			missLeader.boobShape = "saggy";
			missLeader.nipples = "huge";
			newSlaves.push(missLeader);

			/* preggo */
			if (V.pedoMode === 1) {
				pram.minAge = 16;
				pram.maxAge = 18;
			} else {
				pram.minAge = 18;
				pram.maxAge = 24;
			}
			slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He曾是一名在被摧毁的修道院里的修女。一旦被占有，$he就沦为了$his位黑人主人的精液倾倒处。";
			slave.career = "a nun";
			slave.intelligenceImplant = 15;
			slave.devotion = 30;
			slave.trust = random(-20, 20);
			setHealth(slave, jsRandom(-60, -10), normalRandInt(15, 3), undefined, undefined, 40);
			slave.anus = 3;
			slave.vagina = 4;
			slave.weight = random(-90, -20);
			slave.muscles = random(-50, -20);
			slave.waist = random(-40, 0);
			slave.attrXY = random(0, 10);
			slave.energy = random(0, 20);
			slave.skill.vaginal = 50;
			slave.skill.oral = 75;
			slave.skill.anal = 25;
			slave.pubicHStyle = "bushy";
			slave.underArmHStyle = "bushy";
			slave.preg = random(30, 35);
			slave.pregType = 1;
			slave.pregWeek = slave.preg;
			SetBellySize(slave);
			discoverPregnancy(slave);
			WombFatherRace(slave, "black");
			slave.counter.birthsTotal = 3;
			slave.bellySag = 5;
			slave.bellySagPreg = 5;
			slave.boobs += 100 * random(0, 2);
			slave.lactation = 1;
			slave.lactationDuration = 2;
			slave.boobShape = "saggy";
			slave.nipples = either("cute", "puffy");
			newSlaves.push(slave);

			/* post preggo */
			if (V.pedoMode === 1) {
				pram.minAge = 16;
				pram.maxAge = 18;
			} else {
				pram.minAge = 19;
				pram.maxAge = 22;
			}
			slave = GenerateNewSlave("XX", pram);
			slave.origin = "$He曾是一名在被摧毁的修道院里的修女。一旦被占有，$he就沦为了$his位黑人主人的精液倾倒处。";
			slave.career = "a nun";
			slave.devotion = 50;
			slave.trust = random(0, 50);
			setHealth(slave, jsRandom(-90, -50), normalRandInt(15, 3), undefined, undefined, 80);
			slave.anus = 3;
			slave.vagina = 5;
			slave.weight = random(-90, -60);
			slave.muscles = random(-70, -20);
			slave.waist = random(-10, 0);
			slave.attrXY = random(0, 10);
			slave.energy = random(0, 20);
			slave.skill.vaginal = 50;
			slave.skill.oral = 75;
			slave.skill.anal = 25;
			slave.pubicHStyle = "bushy";
			slave.underArmHStyle = "bushy";
			slave.preg = 0;
			slave.pregWeek = -3;
			slave.counter.birthsTotal = 2;
			slave.bellySag = 5;
			slave.bellySagPreg = 5;
			slave.boobs += 100 * random(1, 3);
			slave.lactation = 1;
			slave.lactationDuration = 1;
			slave.boobsMilk = 200;
			slave.boobs += slave.boobsMilk;
			slave.boobShape = "saggy";
			slave.nipples = either("cute", "puffy");
			newSlaves.push(slave);

			/* young preggo*/
			if (V.minimumSlaveAge < V.fertilityAge) {
				if (V.minimumSlaveAge < 8) {
					pram.minAge = 8;
					pram.maxAge = 8;
				} else {
					pram.minAge = V.fertilityAge;
					pram.maxAge = V.fertilityAge;
				}
			} else {
				if (V.fertilityAge < 8) {
					pram.minAge = 8;
					pram.maxAge = 8;
				} else {
					pram.minAge = V.minimumSlaveAge;
					pram.maxAge = V.minimumSlaveAge;
				}
			}
			const missLoli = GenerateNewSlave("XX", pram);
			missLoli.origin = "$He 曾是一个被摧毁的使命中使用的玩物。$He 只不过是 $his 黑色主人的精液倾倒器。";
			missLoli.career = "an orphan";
			missLoli.devotion = -20;
			missLoli.trust = random(-100, -80);
			setHealth(missLoli, jsRandom(-90, -70), normalRandInt(25, 3), undefined, undefined, 100);
			missLoli.anus = 3;
			missLoli.vagina = 5;
			missLoli.pubertyXX = 1;
			missLoli.weight = random(-100, -60);
			missLoli.muscles = random(-100, -80);
			missLoli.waist = random(-40, -10);
			missLoli.attrXY = random(0, 10);
			missLoli.energy = random(0, 20);
			missLoli.skill.vaginal = 75;
			missLoli.skill.oral = 75;
			missLoli.skill.anal = 50;
			missLoli.pubicHStyle = "bushy";
			missLoli.underArmHStyle = "bushy";
			missLoli.preg = 40;
			missLoli.pregType = 1;
			missLoli.pregWeek = missLoli.preg;
			SetBellySize(missLoli);
			discoverPregnancy(missLoli);
			WombFatherRace(missLoli, "black");
			missLoli.counter.birthsTotal = 0;
			missLoli.bellySag = 5;
			missLoli.bellySagPreg = 5;
			if (missLoli.boobs < 300) {
				missLoli.boobs = 400;
			} else {
				missLoli.boobs += 100;
			}
			missLoli.lactation = 1;
			missLoli.lactationDuration = 2;
			missLoli.boobShape = either("perky", "torpedo-shaped");
			missLoli.nipples = either("cute", "puffy");
			newSlaves.push(missLoli);

			const {he, his, him} = getPronouns(missLeader);
			const {he2, his2, him2, girl2} = getPronouns(missLoli).appendSuffix("2");
			r.push(`无论如何，你已经奴役了一群不错的人。这些女人会很好地适应清洁工作，她们早已习惯被强奸和虐待，因此应该能相对顺利地过渡到奴隶生活。领导者比其他人年长一些，从 ${his} 乳房的下垂程度和 ${his} 肿胀腹部上的妊娠纹来看，很明显她已经怀孕过好几次了；显然 ${he} 腹中孕育着一个强奸所生的婴儿 ${him}。接下来的两人年纪较小，但情况也不好；其中一个怀孕非常严重，另一个则显示出最近分娩的迹象。最后一个则最引人注目；`);
			if (V.minimumSlaveAge < 8 && V.fertilityAge < 8) {
				r.push(`${he2}只是个小小的${girl2}，却怀得大得惊人。首领担心${his2}的安危是对的；${he2}绝无可能挺过分娩。`);
			} else if (V.fertilityAge < 18 && V.minimumSlaveAge < 18) {
				r.push(`${he2}完全没有准备好怀上像${he2}这样大的肚子。首领担心${his2}的安危是对的；分娩对${him2}来说将是一场苦战。`);
			} else {
				r.push(`${his2} 的肚子已经下沉，${he2} 显然没有怀孕经验。首领担心${his2} 的安危是对的；${his2} 的身体不适合分娩。`);
			}
		} else {
			r.push(`无论如何，你奴役了一群不错的女人。她们似乎是在郊区社区里被迫自谋生路时抱团在一起的。她们比许多奴隶年长，但似乎曾有过富有的丈夫；她们长相符合传统审美，生活优渥，因此身体很健康。`);
			for (let i = 0; i < 4; i++) {
				slave = GenerateNewSlave("XX", {disableDisability: 1, minAge: 26, maxAge: 42});
				slave.origin = "$He 曾是一位富有的家庭主妇，你在 $he 逃离社会崩溃时奴役了 $He。";
				slave.career = "a housewife";
				slave.devotion = -20;
				slave.trust = random(-10, 10);
				setHealth(slave, jsRandom(30, 50), 0, 0, 0);
				slave.anus = 1;
				slave.vagina = random(1, 2);
				slave.weight = random(-20, 20);
				slave.boobs += 100 * random(0, 3);
				slave.butt += random(0, 2);
				slave.attrXX = random(10, 50);
				slave.attrXY = random(60, 90);
				slave.energy = random(20, 80);
				slave.skill.vaginal = 15;
				slave.skill.oral = 15;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.entertainment = 15;
				slave.behavioralFlaw = either("anorexic", "arrogant", "bitchy", "liberated");
				slave.sexualFlaw = either("apathetic", "hates anal", "hates oral", "idealistic", "shamefast");
				newSlaves.push(slave);
			}
		}
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`立即出售你的俘虏`, sell),
			new App.Events.Result(`Enslave them all`, enslave),
		]);
		return node;

		function sell() {
			for (const s of newSlaves) {
				cashX(slaveCost(s), "slaveTransfer");
			}
			return `囚犯<span class="green">已售出。</span>`;
		}

		function enslave() {
			for (const s of newSlaves) {
				newSlave(s); // skip New Slave Intro — TODO: use Bulk Slave Intro
			}
			return `你干脆把所有逃亡者都收为奴隶。从长远来看，这些奴隶足以弥补你所付出的代价。`;
		}
	}
};
