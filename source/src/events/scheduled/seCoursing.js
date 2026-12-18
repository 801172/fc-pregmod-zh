App.Events.SECoursing = class SECoursing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.LurcherID !== 0,
			() => V.policies.coursingAssociation === 1,
			() => (Math.trunc(V.week / 4) === (V.week / 4)),
			() => V.coursed === 0
		];
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];
		V.coursed = 1;
		let caught = false;
		let phallus;

		const activeLurcher = getSlave(V.LurcherID);
		const {
			He, His,
			he, him, himself, his, wife, woman
		} = getPronouns(activeLurcher);

		/** @type {Array<"housewife" | "heavily pregnant" | "virgin" | "disobedient young" | "huge balled" | "feminized" | "disobedient young dickgirl" | "starved" | "discarded whore" | "athlete">} */
		const possibleOrigins = [];
		if (V.seeDicks !== 100) {
			possibleOrigins.push("housewife");
			if (V.seePreg !== 0) {
				possibleOrigins.push("heavily pregnant");
			}
			possibleOrigins.push("virgin");
			possibleOrigins.push("disobedient young");
			possibleOrigins.push("discarded whore");
		}
		if (V.seeDicks !== 0) {
			possibleOrigins.push("huge balled");
			possibleOrigins.push("feminized");
			possibleOrigins.push("disobedient young dickgirl");
		}
		possibleOrigins.push("starved");
		if (random(1, 3) === 1) { // "把如此能干的奴隶当作兔女郎登记非常不寻常"; three times less likely compared to others
			possibleOrigins.push("athlete");
		}

		const hares = [
			genHare(1),
			genHare(2),
			genHare(3)
		];

		App.Events.drawEventArt(node, activeLurcher, "no clothing");

		r.push(`该去参加追猎了。你会见追猎协会的同僚，自动维护无人机则清理广场并铺好草皮，大家就近期事件进行了一番高雅的讨论`);
		if (V.PC.refreshmentType === 0) {
			r.push(`超过一个${V.PC.refreshment}。`);
		} else if (V.PC.refreshmentType === 1) {
			r.push(`一边喝着几杯${V.PC.refreshment}。`);
		} else if (V.PC.refreshmentType === 2) {
			r.push(`一边吃着几盘${V.PC.refreshment}。`);
		} else if (V.PC.refreshmentType === 3) {
			r.push(`一边吸着几口${V.PC.refreshment}。`);
		} else if (V.PC.refreshmentType === 4) {
			r.push(`一边喝着几杯${V.PC.refreshment}。`);
		} else if (V.PC.refreshmentType === 5) {
			r.push(`一边吃着几把${V.PC.refreshment}。`);
		} else if (V.PC.refreshmentType === 6) {
			r.push(`在 ${V.PC.refreshment} 的标签页上。`);
		} else {
			r.push(`over.`);
		}
		r.push(`一旦场地准备就绪，当天的野兔就会被带出并沿着广场的一侧排成一行，赤裸裸地被锁链束缚。你和其他成员会仔细观看这个过程，因为你们将无法从他们身上获得比通过观察所能学到的更多信息。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`规则已经向野兔们解释清楚了：如果他们能不被释放出来的lurchers抓住并强奸，成功到达广场的另一边，他们就会被释放。`);

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你牵着你的猎犬 ${activeLurcher.slaveName} 出去，像野兔一样赤裸着身子。`);

		if (activeLurcher.dick > 0) {
			if (canPenetrate(activeLurcher) && activeLurcher.energy > 60 && activeLurcher.devotion > 20) {
				if (activeLurcher.dick > 4) {
					r.push(`${He}'s sporting an enormous half-erection, which has already been heavily lubricated to prevent permanent damage to the hares' holes. As you bring ${him} up to the mark, ${he} 抓住它的根部，开始把它拍打在 ${his} thigh, hard. The hares look around to see what the wet smacking noise is, and are understandably frightened; one of them begins to beg openly. Your fellow competitors <span class="reputation inc">think this is hilarious.</span>`);
					repX(150, "event", activeLurcher);
					phallus = "huge dick";
				} else {
					r.push(`${He}准备尽${his}最大努力。由于${he}正专注于眼前抓捕的挑战，而不是强奸这一次要挑战，${he}还没硬起来，但${he}对让${his}的鸡巴沾湿的前景并非无动于衷。${his}顶端正形成一滴前液。`);
					phallus = "dick";
				}
			} else if (activeLurcher.tail === "sex") {
				r.push(`尽管${his}的阴茎今天实在没法实施性侵犯，${his}那根铲形尖端的快感尾巴却来回扫动，还滴着润滑液。对潜伏者来说，这是一种不寻常的器具，而<span class="reputation inc">令</span>围观的观众着迷。`);
				repX(150, "event", activeLurcher);
				phallus = "tail";
			} else if (!canAchieveErection(activeLurcher)) {
				r.push(`显然 ${he} 不可能勃起，所以 ${he} 的一只手拿着一个润滑过的假阴茎。根据规则，这在技术上是被允许的，但你的其他竞争者和围观 <span class="reputation dec"> 的人群认为这是不好的举止。</span>`);
				repX(-50, "event", activeLurcher);
				phallus = "dildo";
			} else if (activeLurcher.energy <= 60 || activeLurcher.devotion <= 20) {
				r.push(`${He}看起来很紧张，显然并不觉得这种情形令人兴奋。${He}知道${he}要抓住并强奸一名奴隶，但可能硬得不够，无法好好完成这件事。你的其他竞争者和聚集起来观看<span class="reputation dec">的人群</span>对${his}缺乏斗志不为所动。`);
				repX(-50, "event", activeLurcher);
				phallus = "fingers";
			} else {
				r.push(`${His}的阴茎并不适合用于性侵犯，所以${he}手里拿着一个润滑过的假阴茎。根据规则，这在技术上是被允许的，但你的其他竞争者和围观人群<span class="reputation dec">认为这是不好的举止。</span>`);
				repX(-50, "event", activeLurcher);
				phallus = "dildo";
			}
		} else if (activeLurcher.clit > 1 && activeLurcher.energy > 60 && activeLurcher.devotion > 20) {
			r.push(`${He}正轻轻自慰，你把${him}带到位，${his}巨大的阴蒂充血变硬。你的其他参赛者和聚集的观众<span class="reputation inc">看得入迷，</span>意识到${he}打算用它试图强奸。`);
			repX(150, "event", activeLurcher);
			phallus = "clit";
		} else if (activeLurcher.tail === "sex") {
			r.push(`${His}的铲形尖端快感尾巴正来回摆动，滴着润滑液，仿佛${he}已经在为它寻找目标了。对于潜猎者来说，这是一种不寻常的工具，而且它<span class="reputation inc">迷住了</span>围观的观众。`);
			repX(150, "event", activeLurcher);
			phallus = "tail";
		} else if (V.seeDicks !== 0) {
			r.push(`${He}一只手握着一根润滑过的假阳具，因为${he}缺少属于${his}自己的天然阳具。从规则上讲这是允许的，但你的其他参赛者和前来围观的观众<span class="reputation dec">认为这有失体面。</span>`);
			repX(-50, "event", activeLurcher);
			phallus = "dildo";
		} else {
			r.push(`${He} 正拿着一个润滑过的假阴茎。当你把 ${him} 带到标记处时，${he} 开始因为紧张和渴望开始而用它拍打 ${his} 的大腿。野兔们环顾四周，看看那湿漉漉的拍打声来自哪里，显然感到害怕；其中一只开始公开哭泣。`);
			phallus = "dildo";
		}

		if (canSee(activeLurcher)) {
			r.push(`${activeLurcher.slaveName}疑惑地看着你，不知道${he}该去追逐并猥亵哪一只兔子。`);
		} else {
			r.push(`${activeLurcher.slaveName}疑惑地看着你，想知道${he}该去追赶并骚扰那些叮当作响的铃铛中的哪一个。`);
		}
		App.Events.addParagraph(node, r);

		const table = App.UI.DOM.appendNewElement("table", node, null, "invisible");
		for (const hare of hares) {
			table.append(hare.row);
		}

		/**
		 * @param {number} num
		 * @returns {hareResults}
		 */
		function genHare(num) {
			let r = [];
			const row = App.UI.DOM.makeElement("tr");
			let hareSpeed = 10;
			const origin = possibleOrigins.pluck(); /* select random origin and remove from list to avoid using same origin multiple times */
			let slave;
			let sportType;
			if (origin === "virgin") {
				slave = GenerateNewSlave("XX", {maxAge: 20, disableDisability: 1});
				setHealth(slave, jsRandom(30, 50));
				generateSalonModifications(slave);
				slave.anus = 1;
				slave.vagina = 0;
				actX(slave, "anal");
				if (slave.pubertyXX > 0) {
					slave.preg = 0;
					slave.contraceptives = 1;
				}
				slave.ovaries = 1;
				slave.skill.vaginal = 0;
				slave.skill.penetrative = 0;
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.weight = random(-50, 50);
			} else if (origin === "heavily pregnant") {
				slave = GenerateNewSlave("XX", {
					minAge: V.fertilityAge, maxAge: 24, disableDisability: 1, ageOverridesPedoMode: 1
				});
				setHealth(slave, jsRandom(30, 50));
				slave.anus = 1;
				slave.vagina = 1;
				actX(slave, "vaginal");
				slave.preg = random(30, 40);
				slave.pregType = 1;
				slave.pregWeek = slave.preg;
				SetBellySize(slave);
				discoverPregnancy(slave, true);
				slave.ovaries = 1;
				slave.skill.vaginal = 15;
				slave.skill.penetrative = 0;
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.weight = random(-20, 100);
			} else if (origin === "housewife") {
				slave = GenerateNewSlave("XX", {minAge: 35, maxAge: 39, disableDisability: 1});
				setHealth(slave, jsRandom(30, 50));
				slave.boobs += 800;
				slave.boobsImplant += 800;
				slave.boobsImplantType = "normal";
				slave.butt += 1;
				slave.buttImplant += 1;
				slave.buttImplantType = "normal";
				slave.face = 55;
				slave.faceImplant += 20;
				slave.anus = 1;
				slave.vagina = 1;
				actX(slave, "anal");
				slave.preg = 0;
				slave.contraceptives = 1;
				slave.ovaries = 1;
				slave.skill.vaginal = 35;
				slave.skill.oral = 100;
				slave.skill.anal = 15;
				slave.skill.whoring = 35;
				slave.career = either("a housewife", "a trophy wife");
				slave.weight = random(-50, 100);
			} else if (origin === "disobedient young") {
				slave = GenerateNewSlave("XX", {maxAge: 25, disableDisability: 1});
				setHealth(slave, jsRandom(30, 50));
				generateSalonModifications(slave);
				slave.anus = 1;
				slave.vagina = 1;
				actX(slave, "anal");
				if (slave.pubertyXX > 0) {
					slave.preg = 0;
					slave.contraceptives = 1;
				}
				slave.ovaries = 1;
				slave.skill.vaginal = 15;
				slave.skill.oral = 15;
				slave.skill.anal = 15;
				slave.skill.whoring = 15;
				slave.sexualFlaw = either("hates anal", "hates oral", "hates penetration", "idealistic");
				slave.behavioralFlaw = either("arrogant", "bitchy", "hates men");
				slave.energy = 10;
				slave.fetish = "none";
				slave.muscles = random(20, 50);
				slave.weight = random(-20, 20);
			} else if (origin === "disobedient young dickgirl") {
				slave = GenerateNewSlave("XY", {maxAge: 25, disableDisability: 1});
				setHealth(slave, jsRandom(30, 50));
				generateSalonModifications(slave);
				slave.anus = 2;
				actX(slave, "anal");
				slave.dick = random(2, 4);
				slave.balls = random(2, 4);
				slave.skill.oral = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.skill.penetrative = 15;
				slave.sexualFlaw = either("hates oral", "hates anal", "hates penetration");
				slave.behavioralFlaw = either("arrogant", "bitchy", "hates men");
				slave.attrXY = 0;
				slave.attrXX = 70;
				slave.fetish = "none";
				slave.muscles = random(20, 50);
				slave.weight = random(-20, 50);
			} else if (origin === "huge balled") {
				slave = GenerateNewSlave("XY", {maxAge: 25, disableDisability: 1});
				setHealth(slave, jsRandom(30, 50));
				generateSalonModifications(slave);
				slave.anus = 1;
				actX(slave, "anal");
				slave.balls = 5;
				slave.scrotum = 5;
				slave.dick = random(3, 5);
				slave.skill.oral = 0;
				slave.skill.penetrative = 0;
				slave.skill.anal = 0;
				slave.skill.whoring = 0;
				slave.weight = random(-50, 100);
			} else if (origin === "feminized") {
				slave = GenerateNewSlave("XY", {maxAge: 25, disableDisability: 1});
				setHealth(slave, jsRandom(30, 50));
				generateSalonModifications(slave);
				slave.boobs += 800;
				slave.boobsImplant += 800;
				slave.boobsImplantType = "fillable";
				slave.butt += 1;
				slave.buttImplant += 1;
				slave.buttImplantType = "normal";
				slave.face = Math.clamp(slave.face + 20, -100, 100);
				slave.faceImplant += 20;
				slave.anus = 3;
				actX(slave, "anal");
				slave.balls = random(0, 1);
				slave.scrotum = slave.balls;
				slave.dick = random(1, 2);
				slave.skill.penetrative = 15;
				slave.skill.oral = 15;
				slave.skill.anal = 35;
				slave.skill.whoring = 15;
				slave.attrXY = 100;
				slave.attrXX = 0;
				slave.weight = random(-100, 200);
			} else if (origin === "starved") {
				slave = GenerateNewSlave(null, {disableDisability: 1});
				generateSalonModifications(slave);
				slave.weight = random(-90, -30);
				slave.waist = jsRandom(-55, -10);
				slave.butt -= 1;
				slave.health.tired = jsRandom(50, 95);
				if (slave.boobs > 200 && random(1, 4) >= 2) { // unlikely to keep big boobs
					slave.boobs = jsRandom(100, 200);
				}
				setHealth(slave, jsRandom(-80, 20));
				App.Medicine.Modification.addScar(slave, "back", "whip", 2);
				slave.muscles = jsRandom(-10, 15);
				if (random(1, 3) === 1) {
					slave.behavioralFlaw = "gluttonous";
				}
				hareSpeed -= 2;
			} else if (origin === "discarded whore") {
				slave = GenerateNewSlave('XX', {minAge: 32, disableDisability: 1});
				generateSalonModifications(slave);
				slave.career = "a prostitute";
				slave.health.tired = jsRandom(20, 80);
				setHealth(slave, jsRandom(-80, 20));
				slave.anus = random(1, 3);
				slave.skill.oral = random(15, 60);
				slave.skill.anal = random(15, 60);
				slave.skill.whoring = random(30, 90);
				slave.boobsImplant = random(0, 4)*200;
				slave.boobs += slave.boobsImplant;
				if (slave.boobsImplant > 0) {
					slave.boobsImplantType = "normal";
				}
				slave.buttImplant = random(0, 4);
				slave.butt += slave.buttImplant;
				if (slave.buttImplant > 0) {
					slave.buttImplantType = "normal";
				}
				slave.addict = random(0, 20);
				slave.lipsImplant = either(0, 10);
				slave.lips += slave.lipsImplant;
				slave.piercing.lips.weight = random(0, 1);
				slave.piercing.tongue.weight = random(0, 1);
				slave.piercing.ear.weight = 1;
				slave.piercing.nose.weight = random(0, 1);
				slave.piercing.eyebrow.weight = random(0, 1);
				slave.piercing.genitals.weight = random(0, 1);
				slave.piercing.nipple.weight = 1;
				slave.anus = 2;
				slave.vagina = 2;
				slave.pubicHStyle = "waxed";
				slave.boobsTat = either("advertisements", "degradation", "rude words", 0);
				slave.buttTat = either("advertisements", "degradation", "rude words", 0);
				slave.lipsTat = either("advertisements", "degradation", "rude words", "permanent makeup", 0, 0, 0, 0);
				slave.anusTat = either("bleached", "bleached", "degradation", "rude words");
				slave.legsTat = either("advertisements", "degradation", "rude words", 0);
				slave.stampTat = either("advertisements", "degradation", "flowers", "rude words", "tribal patterns");
			} else if (origin === "athlete") {
				slave = GenerateNewSlave(null, {maxAge: 27, disableDisability: 1});
				slave.natural.height = Height.randomAdult(slave, {skew: 1, limitMult: [0.5, 2.5]}); // inspired by volleyball players from aid event
				slave.height = Height.forAge(slave.natural.height, slave);
				sportType = either("tennis player", "volleyball player", "basketball player", "soccer player", "runner", "gymnast", "swimmer");
				slave.career = "a student athlete";
				slave.skill.entertainment = random(15, 35);
				slave.prestige = either(1, 1, 2);
				slave.prestigeDesc = `$He曾经是一名${slave.prestige > 1 ? "very" : "somewhat"}成功的${sportType}。`;
				generateSalonModifications(slave);
				setHealth(slave, jsRandom(20, 60), 0, 0, undefined, 90);
				slave.muscles = random(20, 50);
				slave.weight = random(-10, 5);
				slave.waist = random(-40, 0);
				if (slave.ovaries === 1) { // if generating a female slave
					slave.boobs = random(2, 5) * 100;
					slave.natural.boobs = slave.boobs;
				}
				slave.butt = random(1, 2);
				hareSpeed += random(2, 3);
			}
			const {
				He2, His2,
				he2, his2, him2
			} = getPronouns(slave).appendSuffix("2");
			if (V.seeImages && V.seeReportImages) {
				App.UI.DOM.appendNewElement("div", row, App.Art.SlaveArtElement(slave, 0, 0), ["imageRef", "smlImg"]);
			}
			r.push(`这 ${ordinalSuffix(num)}`);
			if (origin === "virgin") {
				r.push(`是一位年轻迷人的${slave.race} <span class="pink">${SlaveTitle(slave)}，</span>，并且为了公平起见，在${his2}的阴部和${his2}的下背部画有V形符号。${He2}是<span class="pink">双重处女。</span>`);
				if (!canSee(activeLurcher)) {
					r.push(`为照顾你失明的猎犬，一只铃铛被系在 ${his2} 的脖子上。`);
				}
			} else if (origin === "heavily pregnant") {
				r.push(`是${addA(slave.race)} <span class="pink">${SlaveTitle(slave)}</span>，年轻健康，但<span class="pink">已身怀重孕。</span> ${He2}大概是被选来当兔子的，要么是开玩笑，要么是因为有人讨厌${him2}。`);
				if (!canSee(activeLurcher)) {
					r.push(`为了配合你的失明灵缇犬，一个铃铛被系在 ${his2} 凸出的肚脐上。`);
				}
			} else if (origin === "housewife") {
				r.push(`是${addA(slave.race)} <span class="pink">${SlaveTitle(slave)},</span>不再年轻，但以一种虚假的方式还算有吸引力。${He2}显然哭过，而且很可能最近才从舒适的生活中沦为奴隶，就像<span class="pink">家庭${wife}或花瓶${wife}那样。</span>`);
				if (!canSee(activeLurcher)) {
					r.push(`为照顾你失明的猎犬，一只铃铛被系在 ${his2} 的脖子上。`);
				}
			} else if (origin === "disobedient young") {
				r.push(`是${slave.race} <span class="pink">${SlaveTitle(slave)},</span>，年轻健壮，比${his2}的野兔同伴更加警觉机敏。${He2}在这里可能是个<span class="pink">不听话的奴隶</span>，因为${he2}很难训练。`);
				if (!canSee(activeLurcher)) {
					r.push(`为照顾你失明的猎犬，一只铃铛被系在 ${his2} 的脖子上。`);
				}
			} else if (origin === "disobedient young dickgirl") {
				r.push(`是${slave.race} <span class="pink">${SlaveTitle(slave)}</span>，年轻强壮，保留着${his2}阴茎和睾丸，神情坚定。也许${he2}是个<span class="pink">抗拒调教的扶她</span>，很难被调教成乖女孩。`);
				if (!canSee(activeLurcher)) {
					r.push(`为了适应你的盲眼拉车犬，一个铃铛被系在了${his2}的阴茎上。`);
				}
			} else if (origin === "huge balled") {
				r.push(`是${addA(slave.race)} <span class="pink">${SlaveTitle(slave)}</span>，其显著特征是一个下垂的阴囊和一对<span class="pink">巨大的睾丸。</span>这个累赘会撞上${his2}的大腿，当${he2}被准备好时。`);
				if (!canSee(activeLurcher)) {
					r.push(`为了配合你的失明灵缇犬，一个铃铛被系在 ${his2} 粗大的睾丸周围。`);
				}
			} else if (origin === "feminized") {
				r.push(`是${addA(slave.race)} <span class="pink">${SlaveTitle(slave)}</span>，长着小小的鸡巴，已被<span class="pink">严重女性化，</span>却显得惊恐万分，对奴役生活非常陌生。${His2}假奶子和娘娘腔的举止一定来自${his2}在${he2}成为奴隶之前的生活。`);
				if (!canSee(activeLurcher)) {
					r.push(`为照顾你失明的猎犬，一只铃铛被系在 ${his2} 的脖子上。`);
				}
			} else if (origin === "starved") {
				r.push(`是一个<span class="pink">消瘦</span>的${slave.race} <span class="pink">${SlaveTitle(slave)}。</span> ${He2}看起来${he2}在比赛前被饿了好几周。看来${his2}前任主人要么急于甩掉${him2}，要么只是让这种状态的奴隶充当兔子参赛，开个残忍的玩笑。`);
				if (!canSee(activeLurcher)) {
					r.push(`为了配合你的失明灵缇犬，一个铃铛被系在 ${his2} 纤细的腰上。`);
				}
			} else if (origin === "discarded whore") {
				r.push(`是${addA(slave.race)} <span class="pink">${SlaveTitle(slave)}。</span> ${His2}的纹身表明${he2}是<span class="pink">一个被频繁使用的妓女。</span>看来${his2}前任主人决定用这种方式结束${his2}的职业生涯。`);
				if (!canSee(activeLurcher)) {
					r.push(`为了适应你的盲人蹒跚者，一个铃铛被固定在 ${his2} 的乳头穿刺上。`);
				}
			} else if (origin === "athlete") {
				r.push(`is ${addA(slave.race)} <span class="pink">${SlaveTitle(slave)}.</span> ${He2} has`);
				if (["tennis player", "volleyball player", "basketball player", "soccer player"].includes(sportType)) {
					r.push(`数字${random(6, 99)}被涂在${his2}裸露的皮肤上，模仿着${sportType}制服，`);
				} else {
					r.push(`${his2} 的皮肤被弄得生疼，以模仿 ${sportType} 的制服，`);
				}
				r.push(`暗示 ${he2} 是 <span class="pink">一名前运动员。</span> 让如此能干的奴隶作为兔女郎参赛非常不寻常；抓住 ${him2} 会很有声望，但也很困难。`);
				if (!canSee(activeLurcher)) {
					r.push(`为照顾你失明的猎犬，一只铃铛被系在 ${his2} 的脖子上。`);
				}
			}

			slave.origin = `你的猎犬${activeLurcher.slaveName}在追猎中抓获了$him；$he是${origin === "athlete" ? "an" : "a"}${origin}野兔。`;
			slave.devotion = random(-45, -25);
			slave.trust = random(-60, -75);
			slave.oldDevotion = slave.devotion;

			if (slave.physicalAge >= 100) {
				r.push(`${He2} 实在非常老了，绝没有可能自己死掉，不过去对付 ${him2} 似乎是个坏主意。`);
				hareSpeed -= 5;
			} else if (slave.physicalAge >= 75) {
				r.push(`${He2} 年纪很大，应该很容易抓到。`);
				hareSpeed -= 4;
			} else if (slave.physicalAge >= 50) {
				r.push(`${He2} 年老而行动迟缓。`);
				hareSpeed -= 3;
			}
			if (slave.weight > 190) {
				r.push(`${He2} 几乎全是脂肪，没有奴隶；${he2} 半预期着像一个喂得过饱的妓女保龄球一样滚着 ${his2} 走向终点。`);
				hareSpeed -= 5;
			} else if (slave.weight > 160) {
				r.push(`${He2} 是一个灾难性肥胖的奴隶妓女，可能滚动着逃跑比奔跑着逃跑更有可能成功。`);
				hareSpeed -= 3;
			} else if (slave.weight > 95) {
				r.push(`${He2}是个胖得离谱的奴隶妓女，身上有大量可供抓握的肉；${his2}持续的摇晃将会是一道令人瞩目的风景。`);
				hareSpeed -= 2;
			} else if (slave.weight > 30) {
				r.push(`${He2}胖得足以让${his2}的体重拖慢${his2}的速度。`);
				hareSpeed -= 1;
			} else if (slave.weight < -95) {
				r.push(`${He2} 太瘦了，${he2} 的身体恐怕不够强健，快不起来。`);
				hareSpeed -= 1;
			}
			if (slave.muscles > 50) {
				r.push(`${He2}肌肉太过发达，${he2}大概比${he2}只是体格健壮时的${he2}还要慢。`);
				hareSpeed -= 1;
			} else if (slave.muscles > 30) {
				r.push(`${He2}身材相当紧实，一旦${he2}跟上节奏，这会让${him2}占据优势。`);
				hareSpeed += 1;
			} else if (slave.muscles <= 5) {
				r.push(`${He2}很虚弱，${his2}的双腿看不出任何肌肉紧实的迹象。`);
				hareSpeed -= 1;
			}
			if (slave.height >= 185) {
				r.push(`${He2}个子够高，${his2}的身高很可能会拖慢${him2}的速度。`);
				hareSpeed -= 1;
			} else if (slave.height < 150) {
				r.push(`${He2}个子很矮，${his2}的短腿很可能会拖慢${him2}的速度。`);
				hareSpeed -= 2;
			}
			if (slave.boobs >= 2000) {
				r.push(`${He2}有荒谬的大胸，这将摧毁${he2}任何逃跑的机会。`);
				hareSpeed -= 2;
			} else if (slave.boobs >= 800) {
				r.push(`${He2}有巨大的乳房，这会让${him2}难以剧烈奔跑。`);
				hareSpeed -= 1;
			}
			if (slave.butt >= 6) {
				r.push(`${He2}有着巨大的臀部，这对${his2}的步态没有帮助。`);
				hareSpeed -= 1;
			}
			if (slave.dick >= 5) {
				r.push(`${His2}的大阴茎将会残酷地四处弹动。`);
				hareSpeed -= 1;
			}
			if (slave.balls >= 5 && slave.scrotum > 0) {
				r.push(`${His2} 球可能会疼得足够厉害，赤身裸体地跑，足以减慢 ${him2} 的速度。`);
				hareSpeed -= 1;
			}
			if (slave.belly >= 60000) {
				r.push(`${He2}怀孕得如此巨大，${he2}能走到任何地方都算走运了。`);
				hareSpeed -= 10;
			} else if (slave.belly >= 10000) {
				r.push(`${His2} 的孕肚可能会让 ${him2} 完全跑不动。`);
				hareSpeed -= 5;
			} else if (slave.belly >= 5000) {
				r.push(`${He2}明显有孕在身，可能会谨慎行事，对奔跑没有把握。`);
				hareSpeed -= 3;
			} else if (slave.belly >= 1500) {
				r.push(`${his2}的腹部微微隆起，很可能是早期怀孕，这会分散${him2}的注意力。`);
				hareSpeed -= 1;
			}
			if (slave.health.tired > 90) {
				r.push(`${He2}显然已经累了，很可能很快就会被抓住。`);
				hareSpeed -= 5;
			} else if (slave.health.tired > 60) {
				r.push(`${He2}看起来相当疲惫，这会让${him2}起跑时慢下来。`);
				hareSpeed -= 2;
			} else if (slave.health.tired > 30) {
				r.push(`${He2} 似乎有点疲惫，这会拖慢 ${his2} 的加速。`);
				hareSpeed -= 1;
			}
			if (slave.addict > 5) {
				r.push(`${He2}面色苍白、焦躁不安，表现出明显的戒断症状。`);
				hareSpeed -= 1;
			}
			if (V.debugMode) {
				r.push(`(Harespeed: ${hareSpeed})`);
			}
			/**
			 * @typedef hareResults
			 * @property {FC.SlaveState} slave
			 * @property {number} number
			 * @property {string} origin
			 * @property {number} speed
			 * @property {HTMLTableRowElement} row
			 */

			/** @type {hareResults} */
			const result = {
				slave: slave, number: num, origin: origin, speed: hareSpeed, row: row
			};
			r.push(App.UI.DOM.makeElement("div", App.UI.DOM.link(
				`${ordinalSuffixWords(num)}野兔`,
				() => {
					jQuery(node).empty().append(coursingRace(result));
				}
			), ['indent']));
			App.Events.addNode(row, r);
			return result;
		}
		/**
		 * @param {object} hare
		 * @returns {DocumentFragment}
		 */
		function coursingRace(hare) {
			const result = new DocumentFragment();
			let r = [];
			let His2;
			let his2;
			let him2;
			let himself2;
			let He2;
			let he2;
			let woman2;
			let girl2;

			({
				He2, His2,
				he2, his2, him2, himself2, woman2, girl2
			} = getPronouns(hare.slave).appendSuffix("2")); // If you add to this, please add to the slower hare too.

			App.Events.drawEventArt(result, [activeLurcher, hare.slave], "no clothing");
			r.push(`你把手放在项圈的快速释放扣上，`);
			if (canHear(activeLurcher)) {
				r.push(`把指令悄悄说给${his}听，不让其他参赛者或他们的猎犬听到。`);
			} else {
				r.push(`轻轻地把${him}指向目标野兔，不让其他参赛者或他们的猎犬看见。`);
			}
			r.push(`然后，你轻轻将 ${him} 向下推入 ${his} 的起始蹲姿。裁判触发了兔子的释放装置，几只`);
			if (V.showInches === 2) {
				r.push(`yards`);
			} else {
				r.push(`meters`);
			}
			r.push(`在你和${activeLurcher.slaveName}面前，你立刻松开了你那只猎犬的${his}牵绳。`);

			let lurcherSpeed = 10;
			if (activeLurcher.devotion > 50) {
				r.push(`${He}渴望为你好好表现，立刻就开始行动。`);
				lurcherSpeed += 2;
			} else if (activeLurcher.trust < -20) {
				r.push(`${He} 害怕让你失望，立刻脱掉了衣服。`);
				lurcherSpeed += 1;
			} else if (activeLurcher.devotion < -20) {
				r.push(`${He} 对此感到厌恶，迟迟不愿开始。`);
				lurcherSpeed -= 1;
			} else {
				r.push(`${He}对此有点犹豫，但还算是相当尽兴。`);
			}
			if (V.AgePenalty !== 0) {
				if (activeLurcher.physicalAge >= 100) {
					r.push(`当 ${he} 全速蹒跚前行时，人群爆发出刺耳的笑声。`);
					lurcherSpeed -= 5;
				} else if (activeLurcher.physicalAge >= 85) {
					r.push(`人群对那位完全不在${his}舒适区的老${woman}哄堂大笑。`);
					lurcherSpeed -= 3;
				} else if (activeLurcher.physicalAge >= 70) {
					r.push(`${He} 不像 ${he} 以前那样年轻了。`);
					lurcherSpeed -= 1;
				}
			}
			if (activeLurcher.health.condition > 60) {
				r.push(`${His} 焕发的健康让 ${him} 得以全力施为。`);
				lurcherSpeed += 1;
			} else if (activeLurcher.health.condition < 0) {
				r.push(`${His}健康不佳使${him}行动迟缓。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.health.tired > 90) {
				r.push(`${He} 筋疲力尽，几乎睁不开眼；关于 ${he} 能沿着跑道跑多远，场边已经开始下注了。`);
				lurcherSpeed -= 5;
			} else if (activeLurcher.health.tired > 60) {
				r.push(`${He}疲惫不堪，削弱了${he}达到${his}最高速度所需的力量。`);
				lurcherSpeed -= 2;
			} else if (activeLurcher.health.tired > 30) {
				r.push(`${He} 很疲惫，可能起步较慢。`);
				lurcherSpeed -= 1;
			}
			if (!canSee(activeLurcher)) {
				r.push(`${His}失明使${him}对${his}的落脚点保持谨慎，令${his}最初几步缓慢而不稳。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.weight > 190) {
				r.push(`${He}胖得${his}跑起来不过是上气不接下气的摇摆步。`);
				lurcherSpeed -= 5;
			} else if (activeLurcher.weight > 160) {
				r.push(`${him}花了好一阵子才让${his}的肥屁股达到${his}（相当可怜的）最高速度，如果那也算最高速度的话。`);
				lurcherSpeed -= 3;
			} else if (activeLurcher.weight > 95) {
				r.push(`要让 ${his} 那肥硕的屁股达到 ${his} 的最高速度，${him} 得花上一阵子，如果那也算最高速度的话。`);
				lurcherSpeed -= 2;
			} else if (activeLurcher.weight > 30) {
				r.push(`${him}需要花上一会儿，才能让${his}胖乎乎的身体进入状态。`);
				lurcherSpeed -= 1;
			} else if (activeLurcher.weight < -95) {
				r.push(`${He}太瘦了，${he}缺乏活力，没法跑得很好。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.muscles > 50) {
				r.push(`${He}肌肉发达，但活动范围受限，无法自由行动。`);
				lurcherSpeed -= 1;
			} else if (activeLurcher.muscles > 30) {
				r.push(`${He}很健壮，一旦${he}达到${his}的速度，就能很好地保持住。`);
				lurcherSpeed += 1;
			} else if (activeLurcher.muscles <= 5) {
				r.push(`${He}身体柔软，没走几步就拼命喘起气来。`);
				lurcherSpeed -= 1;
			} else if (activeLurcher.muscles <= -30) {
				r.push(`${He}非常虚弱，光是走到起跑线就拼命喘着气。`);
				lurcherSpeed -= 4;
			} else if (activeLurcher.muscles <= -95) {
				r.push(`${He}身体虚弱，连走路都勉强，更不用说奔跑了。`);
				lurcherSpeed -= 20;
			}
			if (activeLurcher.height >= 185) {
				r.push(`${His}的步子很长——事实上太长了：${his}的长腿拖慢了${his}的步态。`);
				lurcherSpeed -= 1;
			} else if (activeLurcher.height < 150) {
				r.push(`${His}的步幅太短，但这已经是${his}小短腿能做到的极限了。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.boobs >= 2000) {
				r.push(`${His} 的裸露乳房剧烈晃动，破坏了 ${his} 跑步的尝试。`);
				lurcherSpeed -= 2;
			} else if (activeLurcher.boobs >= 800) {
				r.push(`${His}的大胸脯充满活力地弹动，看起来很不错，但妨碍了${his}的速度。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.butt >= 6) {
				r.push(`尽管${his}臀部大得碍事，${He}仍尽${his}最大努力让${his}双脚保持轻盈。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.dick >= 5) {
				r.push(`${His}的阴茎上下剧烈晃动；${he}尽${his}所能去忽视它，但它确实挡住了去路。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.balls >= 5) {
				r.push(`当你看着${him}离开时，${his}的睾丸拍打在${his}的大腿上，${he}痛得倒吸一口气。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.preg >= activeLurcher.pregData.normalBirth) {
				r.push(`${He}似乎很害怕${his}的羊水会破，如果${he}试图动得太快。`);
				lurcherSpeed -= 10;
			} else if (activeLurcher.belly >= 120000) {
				r.push(`${He}几乎无法移动${himself}，更不用说用${his}巨大的力量去追逐什么了。`);
				if (activeLurcher.bellyImplant > 100) {
					r.push(`belly implant`);
				} else {
					r.push(`pregnant belly`);
				}
				r.push(`in the way.`);
				lurcherSpeed -= 20;
			} else if (activeLurcher.belly >= 60000) {
				r.push(`${He} 带着 ${his}，几乎只能蹒跚挪步`);
				if (activeLurcher.bellyImplant > 100) {
					r.push(`enormous belly implant.`);
				} else {
					r.push(`enormously pregnant belly.`);
				}
				lurcherSpeed -= 10;
			} else if (activeLurcher.belly >= 10000 && activeLurcher.bellyFluid < 2000) {
				r.push(`${He} 带着${his}巨大的……几乎无法蹒跚前行`);
				if (activeLurcher.bellyImplant > 100) {
					r.push(`belly implant.`);
				} else {
					r.push(`pregnant belly.`);
				}
				lurcherSpeed -= 5;
			} else if (activeLurcher.bellyPreg >= 5000) {
				r.push(`${He} 怀孕时似乎不愿真正跑动。`);
				lurcherSpeed -= 3;
			} else if (activeLurcher.bellyImplant >= 5000) {
				r.push(`${His}的大肚子植入物妨碍了${his}奔跑的能力`);
				lurcherSpeed -= 2;
			} else if (activeLurcher.belly >= 1500) {
				r.push(`${He} 一只手放在 ${his} 微微隆起的腹部上，${he} 奔跑着。`);
				lurcherSpeed -= 1;
			}
			if (activeLurcher.bellyFluid >= 10000) {
				r.push(`${His}极度膨胀、装满${activeLurcher.inflationType}的肚子又紧又痛，迫使${him}只能缓慢摇摆着挪步。`);
				lurcherSpeed -= 5;
			} else if (activeLurcher.bellyFluid >= 5000) {
				r.push(`${His}胀大、被${activeLurcher.inflationType}填满的肚子不停地晃动着，使奔跑变得极为困难。`);
				lurcherSpeed -= 4;
			} else if (activeLurcher.bellyFluid >= 2000) {
				r.push(`${His} 鼓胀的${activeLurcher.inflationType}肚子既不舒服又沉重，拖慢了${him}。`);
				lurcherSpeed -= 2;
			}

			if (lurcherSpeed > 10) {
				r.push(`${His}的速度变化令人印象深刻。`);
			} else if (lurcherSpeed > 8) {
				r.push(`${He} 跑得相当快。`);
			} else if (lurcherSpeed > 6) {
				r.push(`总的来说，${he}运行缓慢。`);
			} else if (lurcherSpeed > 4) {
				r.push(`总的来说，${he}勉强能小跑一阵。`);
			} else {
				r.push(`总的来说，${he} 几乎只能踉跄地跟在兔子后面。`);
			}

			if (hare.speed >= lurcherSpeed) {
				if (hare.origin === "virgin") {
					r.push(`The virgin, however,`);
				} else if (hare.origin === "heavily pregnant") {
					r.push(`尽管有 ${his2} 的怀孕，这只母兔`);
				} else if (hare.origin === "housewife") {
					r.push(`尽管有${his2}假乳房，但野兔`);
				} else if (hare.origin === "disobedient young") {
					r.push(`然而，那个健壮的年轻奴隶，`);
				} else if (hare.origin === "disobedient young dickgirl") {
					r.push(`然而，那个强壮的年轻奴隶，`);
				} else if (hare.origin === "huge balled") {
					r.push(`尽管 ${his2} 的阴囊滑稽可笑，野兔`);
				} else if (hare.origin === "feminized") {
					r.push(`尽管 ${his2} 有假乳房和夸张的女性步伐，但这只hare`);
				} else if (hare.origin === "starved") {
					r.push(`尽管 ${his2} 骨瘦如柴，野兔`);
				} else if (hare.origin === "athlete") {
					r.push(`然而，那个健壮的年轻奴隶，`);
				} else {
					r.push(`The hare, however,`);
				}
				if (hare.speed > lurcherSpeed) {
					r.push(`immediately pulls away.`);
				} else {
					r.push(`设法保持 ${his2} 微弱的领先优势。`);
				}
				r.push(`意识到${he}不可能追上${his}指定的目标，${activeLurcher.slaveName}`);
				if (canSee(activeLurcher)) {
					r.push(`四处寻找一只跑得慢些的野兔。`);
				} else {
					r.push(`侧耳倾听附近是否有铃声。`);
				}

				// Secondary target
				const slowHare = hares.find(h => h.speed < hare.speed);
				if (slowHare) {
					hare = slowHare;
					({
						He2, His2,
						he2, his2, him2, himself2, woman2, girl2
					} = getPronouns(hare.slave).appendSuffix("2"));
					if (canSee(activeLurcher)) {
						r.push(`看到 ${hare.origin} 的野兔速度较慢，`);
					} else {
						r.push(`听到附近 ${hare.origin} 兔子的铃铛声，`);
					}
					r.push(`${he}反而转向${him2}。`);
					if (hare.speed >= lurcherSpeed) {
						r.push(`${He}对${his}的新目标也好不到哪去；${his}的课程已经结束。`);
					} else if (random(1, 2) === 1) {
						r.push(`然而，${his}的一个竞争对手潜伏者也有同样的想法，并试图绊倒${him}。`);
						if (!canSee(activeLurcher)) {
							r.push(`由于未能预见，${he} 轰然倒下；${his} 的课程就此结束。`);
						} else if (activeLurcher.skill.combat > 60) {
							r.push(`${He}轻蔑地挡开了这次攻击，并追上了${his}个新目标。`);
							caught = true;
						} else if (activeLurcher.tail === "combat") {
							r.push(`${He} lashes out at ${his} competitor with ${his} combat tail; ${his} rival stumbles in surprise, and ${he} easily catches up to ${his} new target.`);
							caught = true;
						} else if (activeLurcher.muscles > 30) {
							r.push(`${He}咬牙发力完成这次尝试，追上了${his}的新目标。`);
							caught = true;
						} else {
							r.push(`${He} 轰然倒下；${his} 的课程结束了。`);
						}
					} else {
						r.push(`${He} 设法超过了${his}的新目标。`);
						caught = true;
					}
				} else {
					r.push(`${He}一筹莫展，因为每只兔子都比他那只${hare.origin}兔子跑得快。`);
				}
			} else {
				r.push(`${He}迅速超过了那只${hare.origin}野兔。`);
				caught = true;
			}

			if (V.debugMode) {
				r.push(`（潜伏者的速度：${lurcherSpeed}，野兔的速度：${hare.speed}）`);
			}

			App.Events.addParagraph(result, r);
			r = [];

			if (caught === true) {
				if (hare.origin === "heavily pregnant") {
					r.push(`${His} 的猎物不愿被扑倒，大概是因为害怕 ${his2} 的孩子，${activeLurcher.slaveName} 一靠近就把 ${himself2} 甩下。`);
					if (!canSee(activeLurcher)) {
						r.push(`${He2}尖叫起来，因为${he2}看见${activeLurcher.slaveName}正准备扑向${him2}，惊动了那只失明的猎犬，让它知道${his}猎物已经投降了。`);
					}
				} else if (!canSee(activeLurcher) && random(1, 3) === 1) {
					r.push(`${His}的猎物利用了${his}视力不佳的弱点，诱骗${activeLurcher.slaveName}朝错误的方向潜入。当${he}上升到${his}英尺时，奴隶已经太晚了，无法再次扑击。${activeLurcher.slaveName}的路线已经结束。`);
					caught = false;
				} else if (activeLurcher.skill.combat > 60) {
					r.push(`${His}的擒抱技巧娴熟：${he}将${his}猎物缠住并拽倒${him2}，顺势压在挣扎的身体上。`);
				} else if (activeLurcher.muscles > 30) {
					r.push(`${He}足够魁梧，${he}单凭蛮力就能制服${his}的猎物；这种方法虽笨拙，效果却不差。`);
				} else if (hare.origin === "virgin") {
					if (random(1, 3) === 1) {
						r.push(`然而，年轻的奴隶成功躲开了${his}笨拙的擒抱，在${he}穿过广场前已没有空间再扑一次。${activeLurcher.slaveName}的课程结束了。`);
						caught = false;
					} else {
						r.push(`${His} 的擒抱动作很笨拙，但那个年轻奴隶还是踉跄着倒下了。`);
					}
				} else if (hare.origin === "housewife") {
					if (random(1, 4) === 1) {
						r.push(`然而，这个被宠坏的奴隶展现出惊人的敏捷，一路躲过${activeLurcher.slaveName}笨拙的擒抱尝试，穿过广场。${His}的过程结束了。`);
						caught = false;
					} else {
						r.push(`${His} 的擒抱动作很笨拙，但那个胸大无脑的浪女还是倒下了。`);
					}
				} else if (hare.origin === "feminized") {
					if (random(1, 4) === 1) {
						r.push(`那个懦弱的婊子表现出惊人的敏捷性，避开了${activeLurcher.slaveName}笨拙的擒抱，一路穿过广场。${His}的课程结束了。`);
						caught = false;
					} else {
						r.push(`${His} 的攻击不熟练，但那个娘娘腔的贱人却发出一声惨叫倒下了。`);
					}
				} else if (hare.origin === "huge balled") {
					if (random(1, 4) === 1) {
						r.push(`尽管${his2}的阴囊晃来晃去，这名奴隶仍展现出惊人的敏捷，躲开了${activeLurcher.slaveName}笨拙的扑抓，一路穿过广场。${His}的课程结束了。`);
						caught = false;
					} else {
						r.push(`${His}的擒抱很不熟练，但奴隶还是倒下了；当${his2}的睾丸被两人合在一起的体重压住时，${his2}痛得尖叫。`);
					}
				} else if (hare.origin === "disobedient young" || hare.origin === "disobedient young dickgirl") {
					if (random(1, 2) === 1) {
						r.push(`然而，这名意志坚定的年轻奴隶躲开了${his}笨拙的扑抓，一路穿过广场。${activeLurcher.slaveName}的课程结束了。`);
						caught = false;
					} else {
						r.push(`${His}的擒抱很不熟练，但那个意志坚定的奴隶运气不好，还是绊了一下摔倒了。`);
					}
				} else if (hare.origin === "starved") {
					if (random(1, 4) === 1) {
						r.push(`尽管${his2}状态不稳，这名奴隶仍展现出惊人的敏捷，躲开了${activeLurcher.slaveName}笨拙的扑抓，一路穿过广场。${His}的课程结束了。`);
						caught = false;
					} else {
						r.push(`${His} 的擒抱动作并不熟练，但那名饥饿的奴隶还是倒下了，筋疲力尽到几乎昏厥。`);
					}
				} else if (hare.origin === "athlete") {
					if (random(1, 3) > 1) {
						r.push(`训练有素的奴隶不出所料地躲开了${activeLurcher.slaveName}笨拙的扑抱，一路逃过了整个广场。${His}的课程结束了。`);
						caught = false;
					} else {
						r.push(`${His}的擒抱很不熟练，但那个健壮的奴隶还是绊倒了，真是幸运的一扑！`);
					}
				} else { // placeholder for possible new origins
					if (random(1, 2) === 1) {
						r.push(`${His}的擒抱很不熟练，奴隶挣脱了。`);
						caught = false;
					} else {
						r.push(`${His}的擒抱动作很笨拙，但奴隶还是倒下了。`);
					}
				}
			}

			let sexType = "anal";
			if (caught === true) { // Caught may have changed, check again.
				r.push(`野兔知道，一旦${his2}的膝盖触到场地，${his2}重获自由的机会便已消失。${He2}开始哭泣`);
				if (phallus === "huge dick") {
					r.push(`然后尖叫起来，因为${activeLurcher.slaveName}`);
					if (hare.origin === "virgin") {
						r.push(`强奸${his2}的处子后庭。猎犬必须操这个奴隶，才能替你占有${him2}，而${he}知道，处女的屄比处女的后庭更有价值。${He}必须非常小心，因为${his}的鸡巴大得足以让后庭处女严重受伤，但尽管${his}小心翼翼，动静还是大得吓人。`);
					} else if (hare.origin === "heavily pregnant") {
						r.push(`操${his2}的屄。正如${his2}的肚子所证明的，${he2}不是处女，但猎犬的鸡巴大得足以顶到${his2}的子宫颈。${His2}的尖叫越来越高，变成凄厉的嘶喊，${he2}正承受着这种体内的折磨。`);
						sexType = "vaginal";
					} else if (hare.origin === "housewife") {
						r.push(`操${him2}的屁股。像${him2}这样被豢养的${woman2}，大概对献出${his2}的后穴来取悦鸡巴并不陌生，但${he2}显然不习惯如此骇人的鸡巴。猎犬完事后留下${him2}绝望地抽泣，一股新射的精液从${his2}的后门渗出来。`);
					} else if (hare.origin === "feminized") {
						r.push(`正在从${him2}的屁股操入。高音尖叫引起人群中的一些讨论。如果奴隶不想让巨大的阴茎进入${his2}娇小的肛门，为什么${he2}会彻底将${himself2}女性化？一个谜。`);
					} else if (hare.origin === "huge balled") {
						r.push(`在${him2}的屁股上进行性交。这个混血儿以狗的姿势猛烈地撞击${him2}，每一次长而缓慢的推拉几乎将${his}巨大的阴茎完全抽出${his}受害者的可怜屁股，然后再重新插回去。奴隶的睾丸随着每一次撞击摩擦着田野。`);
					} else if (hare.origin === "disobedient young" || hare.origin === "disobedient young dickgirl") {
						r.push(`操${him2}的屁股。${He2}从未停止挣扎，不过这并不能充分证明${He2}的抵抗丝毫未减。毕竟，猎犬的鸡巴太大了，即使${he2}不需要被驯服，${he2}大概也会拼命想把它从${his2}的后穴里弄出来。`);
					} else if (hare.origin === "starved") {
						r.push(`操进${him2}的屁眼。${He2}很快就停止了挣扎，奔跑已使其筋疲力尽。猎犬的鸡巴巨大，${he2}除了哭什么也做不了，${he2}在几近因疲惫而昏厥与${activeLurcher.slaveName}粗壮的阴茎蹂躏${his2}肛门所带来的疼痛之间挣扎着。`);
					} else if (hare.origin === "discarded whore") {
						r.push(`用 dildo 从 ${his2} 的肛门插入。 ${He2} 很快停止挣扎并接受了 ${his2} 的命运，但那家伙的阴茎太大， ${he2} 仍然难以承受，尽管显然在肛交方面经验丰富。`);
					} else if (hare.origin === "athlete") {
						r.push(`操进${him2}的屁眼。${He2}始终不停挣扎，拼命希望能设法逃脱。${activeLurcher.slaveName}巨大的鸡巴蹂躏${his2}的屁眼，只会加剧失去自由的痛苦——那份自由已从${him2}身边溜走。`);
					} else {
						r.push(`用 ${his} 巨大的阴茎从后面插入 ${him2} 的肛门。`);
					}
				} else if (phallus === "dick") {
					r.push(`as ${activeLurcher.slaveName}`);
					if (hare.origin === "virgin") {
						r.push(`刺入${his2}从未被开垦过的肛门。猎犬必须操这个奴隶，才能为你把${him2}占为己有，而${he}清楚，处女的骚逼比处女的肛门更值钱。你看到${his}的背因过度刺激而绷紧，${he}正体验着强暴肛门处女的罕见快感。`);
					} else if (hare.origin === "heavily pregnant") {
						r.push(`使用${his2}的骚逼。猎犬把奴隶拉直，好让${he}能托住${his2}怀孕的肚子，与此同时${he}操着${him2}。当${he2}达到高潮时，${he}尽${he}所能深深地挺进，尽管再多的精液也不会让这个奴隶更怀孕。`);
						sexType = "vaginal";
					} else if (hare.origin === "housewife") {
						r.push(`fucks ${him2} in the ass. ${His2} 眼泪似乎更多源于失望，而非肛门的疼痛; a kept ${woman2} like ${him2} 大概已经不止一次被肛交了 ${he2} didn't want.`);
					} else if (hare.origin === "feminized") {
						r.push(`在${him2}的肛门里进行性交。呻吟声引起了一些人群的讨论。如果奴隶不想让${his2}的娇小肛门插入阴茎，为什么${he2}会彻底将${himself2}女性化？一个谜团。`);
					} else if (hare.origin === "huge balled") {
						r.push(`使用 ${his2} 的肛门。他们背对着你，这种结合采取了通常的叠放对称形式，就像一个阴茎女孩在 fucking 另一个阴茎女孩，不过底部的丰满睾丸随着肛交的节奏来回摆动，引人注目。`);
					} else if (hare.origin === "disobedient young" || hare.origin === "disobedient young dickgirl") {
						r.push(`从后面操${him2}的屁眼。${He2}从未停止挣扎，这有力地证明了这名奴隶反抗${his2}命运的决意丝毫未减。${He2}今天之前大概已经被肛奸过不止一次，但${he2}反抗得就像这是第一次。`);
					} else if (hare.origin === "starved") {
						r.push(`从 ${him2} 的肛门进入。${He2} 被困在几乎晕倒的疲惫和 ${activeLurcher.slaveName} 的阴茎对 ${his2} 肛门的摧残之间的痛苦中。`);
					} else if (hare.origin === "discarded whore") {
						r.push(`很好地 fucking ${his2}的常用肛门。${He2}很快停止挣扎并接受${his2}的命运。${He2}显然有肛交经验。`);
					} else if (hare.origin === "athlete") {
						r.push(`在${him2}的肛门里进行性交。${He2}从未停止挣扎，绝望地希望可以设法逃脱。肛交强奸只会增加失去自由的痛苦。`);
					} else {
						r.push(`正在 fucking ${him2} 的屁股。`);
					}
				} else if (phallus === "clit") {
					r.push(`as ${activeLurcher.slaveName}`);
					if (hare.origin === "virgin") {
						r.push(`将${himself}在野兔身上磨蹭，好让${his}的假阴茎状阴蒂插入${his}受害者的处女屁眼。猎犬必须操这名奴隶才能为你占有${him2}，而${he}知道处女的阴道比处女的菊蕾更有价值。你看到${his}的背因过度刺激而绷紧，${his}那巨大的阴蒂滑进了奴隶的屁眼。`);
					} else if (hare.origin === "heavily pregnant") {
						r.push(`将${himself}在野兔身上磨蹭，好让${his}的假阴茎状阴蒂插入${his}受害者的阴道。猎犬必须把野兔按倒、分开双腿，才能将${his}巨大的阴蒂塞进奴隶体内，但${he}还是做到了，你看到${his}的背绷紧，${his}的假阴茎——按阴茎的标准算小，却敏感得多——滑了进去。`);
						sexType = "vaginal";
					} else if (hare.origin === "housewife") {
						r.push(`将${himself}磨蹭在野兔身上，让${his}伪阴茎状的阴蒂进入${his}受害者的阴道。奴隶似乎不知道该如何应对这种情况。被一个巨大的阴蒂强奸对${him2}来说可能是一种全新的体验，但其实并不疼。${He2}闭上${his2}的眼睛，明显试图假装那是一个小阴茎。`);
						sexType = "vaginal";
					} else if (hare.origin === "feminized") {
						r.push(`将${himself}抵在兔子玩具上摩擦，让${his}假阴茎阴蒂插入${his}受害者的久经锻炼的肛门。奴隶震惊地绷紧身体。${He2}显然被往${his2}少女般的屁眼里塞过各式各样的东西，但看来这是${his2}第一次被阴蒂操。`);
					} else if (hare.origin === "huge balled") {
						r.push(`${himself}磨蹭着hare，将${his}伪阴茎状的阴蒂插入${his}受害者的肛门。奴隶震惊地僵住。尽管按阴蒂的标准来说它很大，但伪阴茎并不足以让肛交变得痛苦，但性别角色的极端倒置弥补了这一点，从奴隶的恐怖中可以看出。`);
					} else if (hare.origin === "disobedient young" || hare.origin === "disobedient young dickgirl") {
						r.push(`将${himself}抵在兔子玩具上摩擦，让${his}假阴茎阴蒂插入${his}受害者的屁眼。奴隶从未停止挣扎，这有力地证明了奴隶反抗${his2}命运的决心丝毫未减。${He2}大概被大得多的阴茎肛交过，但${he2}依然在反抗。`);
					} else if (hare.origin === "starved") {
						r.push(`用${his}假阴茎阴蒂操${him2}的屁眼。${He2}在精疲力竭几乎昏厥与${activeLurcher.slaveName}的阴蒂蹂躏${his2}屁股的疼痛之间挣扎。`);
					} else if (hare.origin === "discarded whore") {
						r.push(`猛烈地fuck ${his2}那已被使用过的肛门。这妓女因震惊而僵硬。${He2}显然在${his2}的肛门中塞入过各种各样的东西，但显然这是${his2}第一次被阴蒂fuck。`);
					} else if (hare.origin === "athlete") {
						r.push(`用${his}假阴茎阴蒂操${him2}的屁眼。${He2}从未停止挣扎，拼命希望以某种方式逃脱。${activeLurcher.slaveName}的假阴茎阴蒂插在${his2}屁股里，只是更增添了${he2}差点获得却又失去自由的痛苦。`);
					} else {
						r.push(`用 ${his} 假阴茎状的阴蒂从后面插入 ${him2} 的肛门。`);
					}
				} else if (phallus === "dildo") {
					sexType = "none";
					r.push(`as ${activeLurcher.slaveName}`);
					if (hare.origin === "virgin") {
						r.push(`将 ${his} 的 dildo 插入奴隶的处女肛门。这个混蛋必须 fucking 奴隶以将 ${him2} 据为己有，而 ${he} 知道处女的阴道比处女的肛门更有价值。这个 dildo 大小适中，润滑良好，但可怜的奴隶仍然因肛门疼痛而尖叫。`);
					} else if (hare.origin === "heavily pregnant") {
						r.push(`将 ${his} 的 dildo 插入奴隶肥沃的阴道中。为了保住 ${his2} 的孩子，奴隶尽 ${he2} 所能地顺从。受到启发，你的 lurcher 轻抚 ${him2}，制造出一种令人作呕的伪爱怀孕性行为，吸引着人群的注意。`);
					} else if (hare.origin === "housewife") {
						r.push(`把 ${his} 假阳具推入奴隶的屁股。像 ${him2} 这样被包养的 ${woman2} 不太可能对性玩具感到陌生，但从 ${his2} 的反应来看，${he2} 可能更喜欢把它们放进 ${his2} 的屄里。`);
					} else if (hare.origin === "feminized") {
						r.push(`将${his}的假阴茎推入奴隶的娘娘腔中。奴隶的哀鸣引起了一些人群的讨论。为什么一个${girl2}，一个将${himself2}彻底女性化的人，会对某物被塞入${his2}的后部阴道有任何问题？这真是个谜。`);
					} else if (hare.origin === "huge balled") {
						r.push(`把 ${his} 假阳具推入奴隶的屁股。${he} 知道 ${he} 应该尽 ${his} 最大努力制造一场好戏，便用一只手抓住奴隶悬垂的睾丸，挤压它们以迫使 ${his} 的屁股做个乖巧的小肛门婊子，然后刺激它们，直到奴隶达到可耻的肛门高潮。`);
					} else if (hare.origin === "disobedient young" || hare.origin === "disobedient young dickgirl") {
						r.push(`把 ${his} 假阳具推入奴隶的屁股。奴隶从未停止挣扎，这有力地证明奴隶反抗 ${his2} 命运的决心仍未消减。${He2} 大概已经被往 ${his2} 不听话的肛门里塞过好几根假阳具，但看起来 ${he2} 决心什么都不学。`);
					} else if (hare.origin === "starved") {
						r.push(`将${his}的 dildo 推入奴隶的肛门。${He2}在几乎晕倒的疲惫和大玩具撕裂${his2}肛门的疼痛之间挣扎。`);
					} else if (hare.origin === "discarded whore") {
						r.push(`把 ${his} 假阳具推入那个被用得很多的屁股。${He2} 很快停止挣扎并接受 ${his2} 命运。${He2} 显然以前已经被往 ${his2} 的洞里塞过各种各样的玩具。`);
					} else if (hare.origin === "athlete") {
						r.push(`用 dildo 从 ${him2} 的肛门插入。 ${He2} 从未停止挣扎，绝望地希望以某种方式逃脱； ${his2} 的肛门里的 dildo 只是增加了失去自由的痛苦。`);
					} else {
						r.push(`用 dildo 贯穿${his2}的肛门。`);
					}
				} else if (phallus === "tail") {
					r.push(`as ${activeLurcher.slaveName}`);
					if (hare.origin === "virgin") {
						r.push(`把${his}情趣尾上润滑良好的尖端推入奴隶的处女肛门。潜伏者必须操这个奴隶才能为你占有${him2}，而${he}知道处女的阴户比处女的玫瑰花蕾更值钱。${His}的尾巴不太粗，${he}也慷慨地使用了润滑功能，但可怜的奴隶还是因肛门的疼痛而尖叫起来。`);
					} else if (hare.origin === "heavily pregnant") {
						r.push(`将${his}的快感尾巴尖端推入奴隶多产的屄中。为了保住${his2}的孩子，奴隶尽${he2}所能地配合。你的猎犬会意，轻柔地爱抚${him2}，同时${his}灵活的尾巴探寻${his2}的G点，好让${him2}高潮。`);
						sexType = "vaginal";
					} else if (hare.origin === "housewife") {
						r.push(`将 ${his} 快感尾的尖端推入奴隶的屁股。像 ${him2} 这样被豢养的 ${woman2} 大概对性玩具并不陌生，但被一条尾巴操屁股对 ${him2} 来说很可能是全新的体验。`);
					} else if (hare.origin === "feminized") {
						r.push(`将${his}的愉悦尾巴尖端推入奴隶的娘娘腔中。奴隶因震惊而僵住。${He2}显然在${his2}的娘娘腔中被推入过各种各样的东西，但显然这是${his2}第一次被尾巴性交。`);
					} else if (hare.origin === "huge balled") {
						r.push(`将${his}欢愉尾的尖端推入奴隶的屁股。奴隶震惊地绷紧了身体。无论${he2}对肛塞玩具有多少经验，一条尾巴在${his2}肠道里蠕动并顶压${his2}前列腺，必定是一种新奇的体验。为了渲染这场面，${activeLurcher.slaveName}用双手按摩${his2}的睾丸，刺激它们直到野兔达到可耻的肛交高潮。`);
					} else if (hare.origin === "disobedient young" || hare.origin === "disobedient young dickgirl") {
						r.push(`将${his}欢愉尾的尖端推入奴隶的屁股。奴隶从未停止挣扎，这有力地证明了奴隶反抗${his2}命运的决心丝毫未减。${He2}以前可能被塞过东西进${his2}的屁股，但一条尾巴不请自来地钻进${his2}肠道，是不会轻易被忘记的。`);
					} else if (hare.origin === "starved") {
						r.push(`将 ${his} 快感尾的尖端推入奴隶的屁股。${He2} 已精疲力竭，无力挣扎，只能惊恐而难以置信地看着那根奇异的触手状附肢在 ${his2} 体内越钻越深。`);
					} else if (hare.origin === "discarded whore") {
						r.push(`将${his}的愉悦尾巴尖推入妓女那被反复使用过的肛门中，迫使这个可怜的东西因震惊而僵硬。${He2}显然曾将各种各样的东西塞入${his2}的肛门，但显然，这是${his2}第一次被尾巴 fucking。`);
					} else if (hare.origin === "athlete") {
						r.push(`将 ${his} 快感尾的尖端推入奴隶的屁股。${He2} 不停地挣扎，拼命希望以某种方式逃脱。一条尾巴钻进 ${his2} 的屁股，只让自由溜走带来的痛苦更甚。`);
					} else {
						r.push(`将${his}快感尾的尖端推入奴隶的肛门。`);
						r.push(either(`被尾巴操屁股对 ${him2} 来说很可能是一次全新的体验。`, `一条尾巴不请自来地钻入${his2}肠道，这种经历可不容易忘记。`));
					}
				} else {
					r.push(`就在 ${activeLurcher.slaveName} 对 ${him2} 犹豫不决时。潜伏者意识到 ${he} 无法勃起。为了竭力避免失败，${he}`);
					sexType = "none";
					if (hare.origin === "virgin") {
						r.push(`将两根手指插入奴隶的处女屁股。${He}必须与奴隶发生关系以声称${him2}属于你，而${he}知道处女的阴道比处女的玫瑰花苞更有价值。`);
					} else if (hare.origin === "heavily pregnant") {
						r.push(`放弃了，开始用手指插入怀孕的 ${girl2}。为了保护 ${his2} 的孩子，奴隶尽 ${he2} 最大努力配合，这导致了 ${his2} 努力顺从与施虐者努力让过程变得痛苦之间的较量。这逐渐演变成了一场哭泣着的阴道手指插入的场景。`);
					} else if (hare.origin === "housewife") {
						r.push(`将两根手指捅进奴隶的屁股。像${him2}这样被包养的${woman2}，对这种肛交玩乐大概不会陌生，但${he2}似乎并不怎么喜欢。${He2}尽${his2}所能放松，但很明显，${he2}并不喜欢${his2}的屁眼被手指插弄。`);
					} else if (hare.origin === "feminized") {
						r.push(`把${his}的手指往奴隶那软塌塌的屁股里顶。那里的肉松垮得厉害，根本没能达到预期的效果。担心${he}必须做出某种反应，施虐者把${his}整个拳头都塞了进去，发出一阵痛苦的哀嚎。`);
					} else if (hare.origin === "huge balled") {
						r.push(`把两根手指塞进奴隶的屁眼里。为了找点事做来掩盖${his}的无能，这个潜行者抓住奴隶悬垂的睾丸，把其中一颗塞进${his2}松垮的屁股里。这引发了一声痛苦而惊讶的尖叫，随后是一场漫长的挣扎，要把另一颗也塞进去。`);
					} else if (hare.origin === "disobedient young" || hare.origin === "disobedient young dickgirl") {
						r.push(`把两根手指插进奴隶的屁股。奴隶始终不停挣扎，结果不过是一场漫长的摔跤，其中一方的手指还插在另一方的肛门里，除此之外再无更有趣的事。`);
					} else if (hare.origin === "athlete") {
						r.push(`把几根手指塞进奴隶的屁股里。${He2}从未停止挣扎，拼命希望不知怎么逃开。被那个夺走${him2}的${his2}自由机会的人用手指侵入，只会让屈辱更甚。`);
					} else {
						r.push(`把几根手指插进奴隶的屁股里。`);
					}
					r.push(`人群对这场令人失望的表演无动于衷。`);
				}
				if (activeLurcher.fetishKnown === 1 && activeLurcher.fetishStrength > 60) {
					if (activeLurcher.fetish === "sadist" || activeLurcher.fetish === "dom") {
						r.push(`<span class="hotpink">生活中最美好的事物，</span>在你看来`);
						if (activeLurcher.fetish === "sadist") {
							r.push(`sadistic lurcher?`);
						} else {
							r.push(`dominant lurcher?`);
						}
						if (hare.origin === "virgin") {
							r.push(`为了肛交一个处女的肛门，以及`);
							if (canHear(activeLurcher)) {
								r.push(`hear`);
							} else {
								r.push(`feel`);
							}
							r.push(`肛门疼痛的尖叫声。`);
						} else if (hare.origin === "heavily pregnant") {
							r.push(`猥亵怀孕的妓女，以及`);
							if (canHear(activeLurcher)) {
								r.push(`hear`);
							} else {
								r.push(`see`);
							}
							r.push(`${him2} 害怕得抽泣。`);
						} else if (hare.origin === "housewife") {
							r.push(`为了强奸一个傲慢的贱人，以及`);
							if (canHear(activeLurcher)) {
								r.push(`hear`);
							} else {
								r.push(`see`);
							}
							r.push(`${him2} 因肛门疼痛而哭泣。`);
						} else if (hare.origin === "feminized") {
							r.push(`为了强奸一个娘娘腔的肛门阴道，以及`);
							if (canHear(activeLurcher)) {
								r.push(`hear`);
							} else {
								r.push(`see`);
							}
							r.push(`${him2} squeal.`);
						} else if (hare.origin === "huge balled") {
							r.push(`虐待毫无防备的睾丸，让它们的主人尖叫。`);
						} else if (hare.origin === "starved") {
							r.push(`将一个精疲力竭的受害者强奸到${his2}的身体完全崩溃。`);
						} else {
							r.push(`强奸挣扎的受害者，以及`);
							if (canTaste(activeLurcher)) {
								r.push(`taste`);
							} else {
								r.push(`drink`);
							}
							r.push(`${his2} 挫败的泪水。`);
						}
						activeLurcher.devotion += 5;
						hare.slave.health.tired += 10; // slave gets tired with sadist/dom lurcher
					} else if (activeLurcher.fetish === "pregnancy" && hare.slave.belly >= 1500) {
						r.push(`你的潜伏者<span class="hotpink">欣喜若狂</span>，竟有幸追捕并强奸一名怀孕的`);
						if (hare.slave.age < 25) {
							r.push(`${girl2}.`);
						} else {
							r.push(`${woman2}.`);
						}
						activeLurcher.devotion += 5;
					}
				}
				if (sexType !== "none") {
					seX(hare.slave, sexType, activeLurcher, "penetrative");
				}
				if (hare.speed < 5) {
					r.push(`你新获得的奴隶原本就没什么希望赢得${his2}自由，所以${he}只能希望你不会太虐待${him}`);
				} else {
					r.push(`你新获得的奴隶因${he2}未能挣得${his2}的自由而<span class="devotion dec">悲痛欲绝</span>，`);
					hare.slave.devotion -= (hare.origin === "athlete" ? 20 : 10);
				}
				r.push(`当<span class="reputation inc">人群为你的获胜猎犬欢呼</span>时。`);
				repX((hare.origin === "athlete" ? 200 : 100), "event", activeLurcher);
				newSlave(hare.slave);/* skip New Slave Intro */
			} else {
				if (activeLurcher.devotion > 50) {
					r.push(`${He}让${his}沮丧地回到你身边，低垂着${his}头。`);
				} else {
					r.push(`${He} 让 ${his} 慢慢走回你身边，同时尽 ${his} 最大努力装出悔过的样子。`);
				}
				const {hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
				r.push(`在广场的另一边，一只兔子成功赢得了${hisU}的自由，随之而来的是胜利的尖叫和喜悦的泪水。这种欢快的声音与另一种截然不同的尖叫声以及肉体相撞的拍打声奇怪地混合在一起，因为一个更成功的lurcher正在强奸${hisU}的俘虏。`);
			}
			App.Events.addParagraph(result, r);
			return result;
		}
	}
};
