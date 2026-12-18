App.Events.REFullBed = class REFullBed extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => fuckSlavesLength() >= 2,
		];
	}

	actorPrerequisites() {
		const req = [
			s => s.devotion > 50,
			s => s.fuckdoll === 0,
			s => ["please you", "在主套房中服务", "be your Concubine"].includes(s.assignment),
			s => s.rules.release.master === 1,
			canMove,
		];

		return [
			req,
			req,
		];
	}

	execute(node) {
		let bedSlaves = this.actors.map(getSlave);

		const {
			He, he, his, him, girl
		} = getPronouns(bedSlaves[0]);

		const {
			He2, he2, his2, him2
		} = getPronouns(bedSlaves[1]).appendSuffix('2');

		let virgin0 = (bedSlaves[0].mpreg === 1 && bedSlaves[0].anus === 0) || (bedSlaves[0].mpreg === 0 && bedSlaves[0].vagina === 0);
		let virgin1 = (bedSlaves[1].mpreg === 1 && bedSlaves[1].anus === 0) || (bedSlaves[1].mpreg === 0 && bedSlaves[1].vagina === 0);

		App.Events.drawEventArt(node, bedSlaves.slice(0, 2), "no clothing");

		let t = [
			`你享有被一群忠贞的性奴隶服侍的奢侈。今晚就寝之时，${bedSlaves[0].slaveName}和${contextualIntro(bedSlaves[0], bedSlaves[1])}陪着你，于是她们脱光衣服钻进被窝，一左一右躺到你身旁。她们依偎在你的双臂下，各自把头枕在你的肩上，`
		];
		if (hasAnyArms(bedSlaves[0]) && hasAnyArms(bedSlaves[1])) {
			if (V.PC.boobs > 1000) {
				t.push(`一只手在你的乳房下，`);
			} else if (V.PC.boobs > 500) {
				t.push(`一只手在你的乳房下，`);
			} else {
				t.push(`一只手放在你的胸口，`);
			}
		}
		if (bedSlaves[1].boobs > 300 && bedSlaves[0].boobs > 300) {
			t.push(`他们的乳房贴着你的侧腹，`);
		}
		if (bedSlaves[1].belly > 5000 && bedSlaves[0].belly > 5000) {
			t.push(`他们隆起的小腹贴着你的，`);
		} else if (bedSlaves[1].weight > 95 && bedSlaves[0].weight > 95) {
			t.push(`他们柔软的小腹贴着你的，`);
		}
		t.push(`以及他们双腿间的温暖贴着你的髋部。`);
		App.Events.addParagraph(node, t);

		t = [
			`今天异常轻松，你并不是特别累。`,
		];
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result("每只手各牵一个奴隶", eachhand),
			(bedSlaves[0].bellyPreg >= 5000 && bedSlaves[1].bellyPreg >= 5000 && V.PC.dick !== 0) ? new App.Events.Result("Fondle their pregnancies", fondlePreg) : new App.Events.Result(),
			(canImpreg(bedSlaves[0], V.PC, !fertKnown(bedSlaves[0])) && canImpreg(bedSlaves[1], V.PC), !fertKnown(bedSlaves[1])) ? new App.Events.Result("通过造娃让自己筋疲力尽", babymaking, fuckNote()) : new App.Events.Result(),
			new App.Events.Result("掀开床单扭打", pullsheets),
		]);

		function eachhand() {
			const frag = document.createDocumentFragment();

			let t = [
				`你用每只手环抱着一个奴隶，开始抚摸他们的身体。他们更靠近你，乳头变硬，臀部摩擦着你。随着你的手越来越低，抚摸并按摩着他们的臀部，他们开始亲吻你的`
			];
			if (V.PC.boobs > 300) {
				t.push(`breasts`);
			} else {
				t.push(`chest`);
			}
			t.push(`他们爱慕的脸庞紧贴其上，并向下伸手`);
			if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
				t.push(`朝你的阴茎和阴道方向。`);
			} else if (V.PC.vagina !== -1) {
				t.push(`to your pussy.`);
			} else if (V.PC.dick !== 0) {
				t.push(`for your member.`);
			} else if (V.PC.scrotum !== 0) {
				t.push(`for your balls.`);
			} else {
				t.push(`朝向你光滑的胯部。`);
			}
			t.push(`手艺更娴熟的那位开始轻轻抚摸你，而另一位则轻柔地按摩你的`);
			if (V.PC.scrotum > 0) {
				t.push(`testicles.`);
			} else {
				t.push(`mons.`);
			}
			if (canDoVaginal(bedSlaves[1]) && canDoVaginal(bedSlaves[0]) && ((bedSlaves[0].vagina > 0 && bedSlaves[1].vagina > 0) || (bedSlaves[0].clit > 0 && bedSlaves[1].clit > 0))) {
				if (bedSlaves[0].vagina > 0 && bedSlaves[1].vagina > 0) {
					t.push(`当你将两个手指滑入他们的阴道时，他们同时僵硬了一下，但随即放松并开始更加努力地为你服务。他们一个接一个地达到高潮，阴道紧贴着你插入的手指，然后迫不及待地开始清洁`);
				} else {
					t.push(`当你捏住每个阴蒂时，他们同时僵硬，但立即放松并开始更加努力地为你工作。你通过操控使她们一个接一个地达到高潮，然后急切地开始清洁`);
				}
				actX(bedSlaves[0], "vaginal");
				actX(bedSlaves[1], "vaginal");
			} else if (canDoAnal(bedSlaves[1]) && canDoAnal(bedSlaves[0])) {
				t.push(`当你用两个手指钩住他们的肛门时，他们同时僵硬了一下，但随即放松并开始更加努力地为你服务。他们一个接一个地达到高潮，臀部紧贴着你插入的手指，然后迫不及待地开始清洁`);
				actX(bedSlaves[0], "anal");
				actX(bedSlaves[1], "anal");
			} else if (bedSlaves[1].dick > 0 && bedSlaves[1].chastityPenis === 0 && bedSlaves[0].dick > 0 && bedSlaves[0].chastityPenis === 0) {
				t.push(`当你们各自抓住阴茎时，他们同时僵硬了一下，但随即放松并开始更用力地帮你。你们因你的操控相继射精，然后迫不及待地开始清理。`);
				actX(bedSlaves[0], "penetrative");
				actX(bedSlaves[1], "penetrative");
			} else {
				t.push(`当你的手变得更加大胆时，他们僵住了，但立刻放松下来，并开始更加努力地工作。你通过操控让他们一个接一个地达到高潮，然后迫不及待地开始清理。`);
				/** @type {FC.SlaveActs} */
				let hole;
				bedSlaves.forEach(s => {
					if (canDoVaginal(s)) {
						hole = "vaginal";
					} else if (canDoAnal(s)) {
						hole = "anal";
					} else if (s.dick > 0 && s.chastityPenis === 0) {
						hole = "penetrative";
					} else {
						hole = "mammary";
					}
					actX(s, hole);
				});
			}
			t.push(`你用嘴在你高潮时。他们已经变得 <span class="devotion inc">更加忠诚于你。</span>`);
			bedSlaves[0].devotion += 4;
			bedSlaves[1].devotion += 4;
			App.Events.addParagraph(frag, t);

			return frag;
		}

		function fondlePreg() {
			const frag = document.createDocumentFragment();

			let t = [
				`你双臂分别环抱着一个奴隶，开始用手抚摸他们的身体，注意力集中在他们隆起的怀孕腹部上。他们向你靠得更近，乳头变得坚硬，臀部则摩擦着你。当他们移动时，你勃起的阴茎夹在他们怀孕的腹部之间，给了你一个主意。将手臂移到他们背部下方，你将他们拉近，让他们覆盖在你勃起的阴茎上，并开始用他们紧绷的腹部来取乐。他们很快明白过来，互相靠近，将你的阴茎夹在中间。一旦他们开始摩擦，而你也开始撞击，围绕你的皮肤很快就被预射液覆盖。当他们感受到你的阴茎变得紧张时，朝你微笑，最后猛地一推，你的精液便覆盖了他们的腹部。他们喜欢你发现了一种享受他们身体的新方式，并因此变得<span class="devotion inc">更加忠诚于你。</span>`
			];

			App.Events.addParagraph(frag, t);
			bedSlaves.forEach(s => (s.devotion += 5));

			return frag;
		}

		function babymaking() {
			const frag = document.createDocumentFragment();

			let t = [
				`毫无预兆地，你翻身压在 ${bedSlaves[0].slaveName} 身上，把鸡巴直接插进 ${his}`,
			];
			if (bedSlaves[0].mpreg === 1) {
				t.push(`${bedSlaves[0].anus === 0 ? "virgin " : ""}肛门。`);
			} else {
				t.push(`${bedSlaves[0].vagina === 0 ? "virgin " : ""}婊子。`);
			}
			t.push(`等惊讶消退、快感袭来，${he}便环住${his}`);
			if (hasAnyArms(bedSlaves[0])) {
				t.push(`arm${hasBothArms(bedSlaves[0]) ? `s` : ""}`);
			} else {
				t.push(`leg${hasBothLegs(bedSlaves[0]) ? `s` : ""}`);
			}
			t.push(`围着你，沉浸在你的关注中。${bedSlaves[1].slaveName}觉得被冷落，便滑过去挑逗${his2}那不断挺动的床伴。靠近呻吟着的${girl}，`);
			if (hasAnyArms(bedSlaves[1])) {
				t.push(`${he2} 抓住 ${his} 弹跳的胸部，却只摸到你的阴茎深深插入 ${him} 的感觉。`);
			} else {
				t.push(`${he2} 向着 ${his} 摆动的乳房靠近，却感受到你的阴茎深深插入 ${him} 的体内。`);
			}
			if (canSee(bedSlaves[1])) {
				t.push(`${He2} 看着，因欲望而睁大眼睛，`);
			} else {
				t.push(`${He2} 停下，因欲望而张大嘴，`);
			}
			t.push(`正如你的阴茎在 ${his} 的下腹部剧烈起伏。你确保在你射精前给 ${him2} 一个展示，尽可能深地插入。 ${He2} 对此感到`);
			if (canSee(bedSlaves[1])) {
				t.push(`sight`);
			} else {
				t.push(`sensation`);
			}
			if (hasAnyArms(bedSlaves[1])) {
				t.push(`并带来 ${his2} 的手`);
			} else {
				t.push(`并带来 ${his2} 的脸颊`);
			}
			t.push(`正好撞上那股肉块，感觉到你在${bedSlaves[0].slaveName}体内深处射精。`);
			if (V.PC.balls >= 30) {
				t.push(`${He2} ${bedSlaves[1].voice !== 0 ? "squeaks" : "gasps"}震惊不已，${he2}感觉到${bedSlaves[0].slaveName}的肚子在${his2} ${hasAnyArms(bedSlaves[1]) ? "hand" : "face"}下因你巨大的量而鼓起。`);
				if (hasBothArms(bedSlaves[1])) {
					t.push(`${He2} 快速用 ${his2} 另一只手按摩它，因为正在高潮的 cumballoon 因愉悦而扭动着。`);
				} else {
					t.push(`${He2}嗅着它，而正在高潮的精液气球在愉悦中扭动。`);
				}
			} else if (V.PC.balls >= 14) {
				t.push(`${He2} ${bedSlaves[1].voice !== 0 ? "squeaks" : "gasps"}惊讶不已，${he2}感觉到${bedSlaves[0].slaveName}的肚子在${his2} ${hasAnyArms(bedSlaves[1]) ? "hand" : "face"}下因你巨大的量而微微鼓起。`);
			} else if (V.PC.balls >= 9) {
				t.push(`${He2}惊叹于${his2} ${hasAnyArms(bedSlaves[1]) ? "hand" : "face"}下那负载竟如此之大。`);
			}
			t.push(`你`);
			if (canSee(bedSlaves[1])) {
				t.push(`招手示意${him2}躺下`);
			} else if (canHear(bedSlaves[1])) {
				t.push(`命令${him2}躺下`);
			} else {
				t.push(`push ${him2}`);
			}
			t.push(`在精疲力竭的${girl}身旁躺下，并分开${his2}的腿${hasBothLegs(bedSlaves[1]) ? `s` : ""} 用于 ${his2} 播种。当你进入 ${him2} 时，${bedSlaves[0].slaveName} 俯身将 ${him2} 拉入一个深吻。你确保自己不会太快泄出下一发，而是细细品味那些即将成为母亲的人互相亲热的景象，但你撑不了太久，就会射满 ${bedSlaves[1].slaveName} 的`);
			if (bedSlaves[1].mpreg === 1) {
				t.push(`${bedSlaves[1].anus === 0 ? "once virgin " : ""}肛门`);
			} else {
				t.push(`${bedSlaves[1].vagina === 0 ? "once virgin " : ""} 的阴道`);
			}
			t.push(`用你强健的宝贝`);
			if (V.PC.balls >= 30) {
				t.push(`揉捏直到${his2}的胃部膨胀并因精液而摇晃。`);
			} else if (V.PC.balls >= 14) {
				t.push(`猛烈抽插，直到${his2}的子宫被精液灌满。`);
			} else {
				t.push(`batter.`);
			}
			t.push(`你与他们两人轮流交合，直到两人昏过去。`);
			if (hasAnyArms(bedSlaves[0]) && hasAnyArms(bedSlaves[1])) {
				t.push(`with a hand on`);
			} else {
				t.push(`pressed against`);
			}
			t.push(`the other's`);
			if (V.PC.balls >= 30) {
				t.push(`massively bloated`);
			} else if (V.PC.balls >= 14) {
				t.push(`bloated`);
			} else if (V.PC.balls >= 9) {
				t.push(`swollen`);
			}
			t.push(`腹部和阴茎的液体从被彻底种满的洞中汇聚。你滑回她们之间，好好享受这应得的`);
			if (V.PC.balls >= 30) {
				t.push(`睡觉，她们的腰身枕在你身上，她们充满精液的子宫是你阳刚之气的证明。`);
			} else if (V.PC.balls >= 14) {
				t.push(`睡觉，她们的腰身靠在你身上，她们充满精液的子宫是你阳刚之气的证明。`);
			} else {
				t.push(`sleep.`);
			}

			bedSlaves.forEach(s => {
				s.devotion += 3;
				s.trust += 3;
			});

			const outcomeSlave1 = tryKnockMeUp(bedSlaves[0], 100, bedSlaves[0].mpreg, V.PC);
			t.push(`${bedSlaves[0].slaveName} is <span class="devotion inc">honored to ${fertKnown(bedSlaves[0]) && outcomeSlave1 ? `be bred by you` : `bear your children`} </span> and <span class="trust inc">snuggles even closer.</span>`);
			if (virgin0) {
				t.push(`你的所作所为已经<span class="lime">夺走了${his}的${bedSlaves[0].mpreg === 1 ? "anal " : ""}童贞。</span> <span class="devotion inc">${He}再开心不过了。</span>`);
				bedSlaves[0].devotion += 10;
			}
			if (bedSlaves[0].mpreg === 1) {
				VCheck.Anal(bedSlaves[0], 3);
			} else {
				VCheck.Vaginal(bedSlaves[0], 3);
			}

			const outcomeSlave2 = tryKnockMeUp(bedSlaves[1], 100, bedSlaves[1].mpreg, V.PC);
			t.push(`${bedSlaves[1].slaveName} is <span class="devotion inc">thrilled to ${fertKnown(bedSlaves[1]) && outcomeSlave2 ? `carry` : `be potentially carrying`} 你的孩子</span> 和 <span class="trust inc"> 欢快地拥抱了${him2}里的礼物。</span>`);
			if (virgin1) {
				t.push(`你的努力已经<span class="lime">夺走了${his}的${bedSlaves[1].mpreg === 1 ? "anal " : ""}童贞。</span><span class="devotion inc">${He} 再高兴不过了。</span>`);
				bedSlaves[1].devotion += 10;
			}
			if (bedSlaves[1].mpreg === 1) {
				VCheck.Anal(bedSlaves[1], 3);
			} else {
				VCheck.Vaginal(bedSlaves[1], 3);
			}


			App.Events.addParagraph(frag, t);

			return frag;
		}

		function fuckNote() {
			if (virgin0 || virgin1) {
				return `此选项会在任何可受孕的孔穴中破处`;
			}
			return null;
		}

		function pullsheets() {
			const frag = document.createDocumentFragment();

			let t = [
				`毫无预兆地，你把床单猛地拉到最上面，并固定在床头。当你先抓住一个、再抓住另一个，又摸又挠时，她们咯咯直笑。${bedSlaves[1].slaveName} 和 ${bedSlaves[0].slaveName} 也领会了玩闹的兴致，在床单下柔软的黑暗里四处摸索。你正`
			];
			if (V.PC.dick !== 0) {
				t.push(`rock hard`);
				if (V.PC.vagina !== 0) {
					t.push(`and`);
				}
			}
			if (V.PC.vagina !== -1) {
				t.push(`soaking wet`);
			}
			t.push(`转眼间，你便与两名赤裸的奴隶扭打在一起，并开始与你能够抓住并控制的第一个奴隶发生性关系。当`);
			if (V.PC.dick === 0) {
				t.push(`finish with ${him},`);
			} else {
				t.push(`come inside ${him},`);
			}
			t.push(`you`);
			if (canWalk(bedSlaves[0])) {
				t.push(`释放${him}和${he}滑出床铺去洗澡；当${he}重新回到床单下，干净而清爽时，你已经快要忍不住要进行性交了`);
			} else {
				t.push(`把${his}无助的身体从床上抬到浴室；当${he}爬回床单下，干净而清爽时，你几乎要忍不住去fuck了。`);
			}
			t.push(`对方。你与他们两人轮番发生关系，直到所有人都精疲力尽地堆在一起睡着了。他们变得更加信任你。<span class="trust inc">still more trusting of you.</span>`);

			bedSlaves.forEach(s => {
				s.trust += 4;
				SimpleSexAct.Player(s, 3);
			});

			App.Events.addParagraph(frag, t);

			return frag;
		}
	}
};
