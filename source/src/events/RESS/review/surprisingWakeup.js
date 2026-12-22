App.Events.RESSSurprisingWakeup = class RESSSurprisingWakeup extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish === Fetish.MINDBROKEN,
				s => s.kindness !== undefined && s.kindness >= 100,
				s => (isSlaveAvailable(s) && canWalk(s)) || ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(s.assignment)),
				s => s.relationship === -3,
				s => random(1, 200) < s.kindness || V.cheatMode === 1,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, girl, wife
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		const r = new SpacedTextAccumulator(node);
		r.push(`你正熟睡时被某人急切地唤醒`);
		if (PC.dick !== 0) {
			r.push(`吸你的 dick。`);
		} else {
			r.push(`吃你。`);
		}
		r.push(
			`你的奴隶们都懂得不该打扰你，更不用说主动了，但当你掀开被单，露出……的笑容时，你震惊不已`,
			contextualIntro(PC, eventSlave, true)
		);
		r.addToLast(`.`);
		if (!canTalk(eventSlave)) {
			r.push(`${He}立刻停下，向你露出感激的微笑，然后马上又继续取悦你。`);
		} else {
			r.push(
				`${He}皱着眉从你身上抽离。`,
				Spoken(eventSlave, `“对不起，${Master}，”`),
				`${he}抱歉地${say}。`,
				Spoken(eventSlave, `"只是，你一直对我这么好。我觉得这样做才是对的。"`),
				`${He}把${his}的头低回你的胯间。`
			);
		}
		r.toParagraph();
		r.push(`${He}曾被精神摧毁，但似乎因为对你深深的爱而摆脱了那种状态。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`允许${him}继续`, permit),
			new App.Events.Result(`拥抱${him}`, embrace),
			new App.Events.Result(`强暴${him}`, rape, virginityWarning()),
			new App.Events.Result(`因叫醒你惩罚${him}`, punish),
		]);

		function virginityWarning() {
			if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (canDoAnal(eventSlave) && eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function permit() {
			const r = new SpacedTextAccumulator();
			r.push(`你没什么可抱怨的，感觉真的很棒。你不知道这项技能藏在${his}残破心智的何处，但很高兴看到它得到充分利用。`);
			if (PC.dick !== 0) {
				r.push(`就在你即将高潮时，${he}将你的整个阴茎完全吞入喉中${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}，勤勉地吞下每一滴精液。`);
			} else {
				r.push(`即使你愉快地扭动着，${he}依然认真地用${his}的舌头舔舐着你的阴蒂和阴道，确保你每一刻都不缺少愉悦。`);
			}
			r.push(`你并不是每天都能这样达到高潮，而当${he}温柔地看著你时，你用仍然坚硬的${him}去刺激它。`);
			if (PC.dick !== 0) {
				r.push(`cock`);
			} else {
				r.push(`clit`);
			}
			r.push(`第二轮开始。`);
			r.push(`${He}<span class="green">不再精神崩溃</span>，而且不管出于什么扭曲的原因，<span class="devotion inc">都深深地、真诚地爱着</span>，并<span class="trust inc">信任</span>你。`);
			eventSlave.devotion = 90;
			eventSlave.oldDevotion = 90;
			eventSlave.trust = 90;
			eventSlave.oldTrust = 90;
			eventSlave.sexualQuirk = "caring";
			eventSlave.fetish = "none";
			eventSlave.fetishKnown = 1;
			const gp = getGenePoolRecord(eventSlave);
			eventSlave.intelligence = gp.intelligence;
			if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`社会<span class="reputation inc">强烈赞同</span> ${eventSlave.slaveName}恢复理智，这推进了关于开明奴隶所有制的理想。`);
				V.arcologies[0].FSPaternalist += 0.01*V.FSSingleSlaveRep;
				repX(10*V.FSSingleSlaveRep*(V.arcologies[0].FSPaternalist/V.FSLockinLevel), "futureSocieties");
			}
			seX(eventSlave, "oral", PC, "penetrative", 2);
			eventSlave.kindness = 0;
			r.toParagraph();
			return r.container();
		}

		function embrace() {
			const r = new SpacedTextAccumulator();
			r.push(`你轻轻抓住${his}的脸，深深望进${his}的${App.Desc.eyesColor(eventSlave)}。`);
			if (canSee(eventSlave)) {
				r.push(`他们充满活力，与平时的沉闷截然不同。`);
			} else {
				r.push(`他们一如既往地乏味，但这不是${his}的错。${His}在表演时的面部表情已经说明了一切。`);
			}
			r.push(`你将你的${wife}紧紧搂入怀中——${him}回到你身边，已经是最好的馈赠；${he}此刻无需再做任何事。你将被子拉上，将两人裹得严严实实，开始昏昏欲睡，嘴角带着笑意，感受着那具温热的身躯越来越紧地贴在你身上，肌肤相贴的触感让你忍不住轻颤，仿佛每一寸肌肤都在回应着你的占有与渴望。`);
			r.push(`${He} <span class="green">不再心智崩溃</span>，得益于你的照料，<span class="devotion inc">深深地、真诚地爱着</span>并<span class="trust inc">信任</span>你。`);
			eventSlave.devotion = 100;
			eventSlave.oldDevotion = 100;
			eventSlave.trust = 100;
			eventSlave.oldTrust = 100;
			eventSlave.sexualQuirk = "romantic";
			eventSlave.fetish = "none";
			eventSlave.fetishKnown = 1;
			const gp = getGenePoolRecord(eventSlave);
			eventSlave.intelligence = gp.intelligence;
			if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`社会<span class="reputation inc">强烈赞同</span>${eventSlave.slaveName}在爱的力量下恢复理智，这推进了开明奴隶所有制的理想。`);
				V.arcologies[0].FSPaternalist += 0.01*V.FSSingleSlaveRep;
				repX(10*V.FSSingleSlaveRep*(V.arcologies[0].FSPaternalist/V.FSLockinLevel), "futureSocieties");
			}
			eventSlave.kindness = 0;
			r.toParagraph();
			return r.container();
		}

		function rape() {
			const fuckSlaves = fuckSlavesLength();
			const r = new SpacedTextAccumulator();
			r.push(`光是被口交可不够。你轻松制服了受惊的${SlaveTitle(eventSlave)}，并`);
			if (canDoVaginal(eventSlave)) {
				r.push(`把 ${him} 翻到 ${his} 的背上。`);
				if (PC.dick !== 0) {
					r.push(`你野蛮地强奸了${him}，强迫自己深入到${him}体内，然后用你的精液涂抹${his}的内部。你留下颤抖的${girl}渗出液体，而你则重新变得舒适。`);
					if (eventSlave.vagina === 0) {
						r.push(`${His}曾经的处女阴部现在<span class="lime">略微张开</span>，在你享受之后。`);
						eventSlave.vagina++;
					}
				} else {
					r.push(`你穿上手边最大的 strapon，粗暴地强奸了${him}，在过程中粗鲁地抚摸着${his}的乳房。一旦你对刺激感到满意，你用力深入地插入最后一次，只为了彻底享受，结果却发现 strapon 坚硬地卡在了${his}的阴道里。你耸耸肩，这不关你的事。`);
					if (eventSlave.vagina === 0) {
						r.push(`${His} 曾经贞洁的阴户，如今在被你享用后 <span class="lime">被彻底撑开</span>。你注视着 ${his} 的身体挣扎着将假阳具从 ${him} 中挤出，直到它随着一声湿闷的声响终于脱出。`);
						eventSlave.vagina++;
					}
				}
				r.push(`${He} 没有从这个姿势挪动，对你的戳弄也几乎没有反应；看来 ${his} 的心智仍然很脆弱，等你醒来时，${he} 很可能又会恢复成 ${his} 平时那副空白的样子。`);
				seX(eventSlave, "vaginal", PC, "penetrative");
				if (canPenetrate(PC)) {
					tryKnockMeUp(eventSlave, 5, 0, V.PC);
				}
			} else if (canDoAnal(eventSlave)) {
				r.push(`迫使 ${his} 的屁股抬到空中。`);
				if (PC.dick !== 0) {
					r.push(`你狠狠地对${him}进行肛交，强烈地射精到${his}痉挛的肛门中，同时确保保留最后一股精液来涂抹在${his}的背上。`);
					if (eventSlave.anus === 0) {
						r.push(`${His} 曾经贞洁的洞现在在你享用之后 <span class="lime">微微张开</span>。`);
						eventSlave.anus++;
					}
				} else {
					r.push(`你穿上手边最大的 strapon，粗暴地插入 ${him} 的肛门，一只手将 ${his} 的脸按在床单上，另一只手则粗暴地抚摸 ${his} 的乳房。当你对刺激感到满意后，你最后一次用力深入插入，只为了确保 dildo 坚定地留在 ${his} 的肛门中。你耸耸肩，这不关你的事。`);
					if (eventSlave.anus === 0) {
						r.push(`${His}曾经的处女洞现在被<span class="lime">彻底拉伸</span>了，因为你在享受之后。你看着${his}的身体努力将阴茎从肛门中推出，直到它终于软软地发出一声闷响推出。`);
						eventSlave.anus++;
					}
				}
				r.push(`${He} 没有从这个姿势挪动，对你的戳弄也几乎没有反应；看来 ${his} 的心智仍然很脆弱，等你醒来时，${he} 很可能又会恢复成 ${his} 平时那副空白的样子。`);
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 1, V.PC);
				}
				seX(eventSlave, "anal", PC, "penetrative");
			} else {
				r.push(`把${his}的头猛地撞向你的胯部。`);
				if (PC.dick !== 0) {
					r.push(`你狠狠地朝${him}的脸部进行面部性交，强烈地射精${canPenetrateThroat(V.PC) ? `down ${his} gagging throat` : `into ${his} spasming throat`}，同时确保留下最后一股来涂满${his}的脸。`);
				} else {
					r.push(`当 ${he} 退缩时，你抓起一根穿戴式假阳具，强行塞进 ${his} 的嘴里，然后把它固定在自己身上。就位后，你凶狠地抽插 ${him} 的嘴，直到你满足。当 ${he} 挣扎着恢复 ${his} 呼吸时，你拨动释放开关，露出它其实是一根喷射假阳具，用假精液涂满 ${his} 的脸。`);
				}
				r.push(`${He} 向后倒下，倒在 ${he} 躺着的地方，一动不动。看来 ${his} 的心智依旧脆弱，当你醒来时，${he} 大概又会变回 ${his} 往常那副空洞的模样。`);
				seX(eventSlave, "oral", PC, "penetrative");
			}
			r.push(`你把毯子拉回身上，把${him}推下床；你早上再处理${him}`);
			if (fuckSlaves > 1) {
				if (V.masterSuiteUpgradeLuxury === 2) {
					r.addToLast(`, 而这很可能意味着得把 ${his} 被玩坏的身子从淫窟群交里拖出来`);
				} else {
					r.addToLast(`, 前提是你其他的某个玩物没有先找上 ${him}`);
				}
			}
			r.addToLast(`.`);
			if (fuckSlaves > 1 && V.masterSuiteUpgradeLuxury === 2) {
				if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					if (eventSlave.anus < 3) {
						eventSlave.anus++;
					}
					seX(eventSlave, "anal", PC, "penetrative", fuckSlaves*2);
				}
				if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					if (eventSlave.vagina < 3) {
						eventSlave.anus++;
					}
					seX(eventSlave, "vaginal", PC, "penetrative", fuckSlaves*2);
				}
				seX(eventSlave, "oral", PC, "penetrative", fuckSlaves*2);
			} else if (fuckSlaves > 1) {
				if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					seX(eventSlave, "anal", PC, "penetrative", fuckSlaves*2);
				} else if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					seX(eventSlave, "vaginal", PC, "penetrative", fuckSlaves*2);
				} else {
					seX(eventSlave, "oral", PC, "penetrative", fuckSlaves*2);
				}
			}
			eventSlave.kindness = -100;
			r.toParagraph();
			return r.container();
		}

		function punish() {
			const fuckSlaves = fuckSlavesLength();
			const r = new SpacedTextAccumulator();
			r.push(`你一下子把被子掀开，随手反手一记 ${SlaveTitle(eventSlave)} for waking you. ${He} falls to your side, where ${he} lays, unmoving. It seems ${his} mind was still fragile, ${he}'ll likely be back to ${his} usual blank self when you awake. You pull the blanket back over yourself; you'll deal with ${him} in the morning`);
			if (fuckSlaves > 1) {
				if (V.masterSuiteUpgradeLuxury === 2) {
					r.addToLast(`, 而这很可能意味着得把 ${his} 被玩坏的身子从淫窟群交里拖出来`);
				} else {
					r.addToLast(`, 前提是你其他的某个玩物没有先找上 ${him}`);
				}
			}
			r.addToLast(`.`);
			if (fuckSlaves > 1 && V.masterSuiteUpgradeLuxury === 2) {
				if (canDoAnal(eventSlave) &&eventSlave.anus >0) {
					if (eventSlave.anus < 3) {
						eventSlave.anus++;
					}
					seX(eventSlave, "anal", PC, "penetrative", fuckSlaves*2);
				}
				if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					if (eventSlave.vagina < 3) {
						eventSlave.vagina++;
					}
					seX(eventSlave, "vaginal", PC, "penetrative", fuckSlaves*2);
				}
				seX(eventSlave, "oral", PC, "penetrative", fuckSlaves*2);
			} else if (fuckSlaves > 1) {
				if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					seX(eventSlave, "anal", PC, "penetrative", fuckSlaves);
				} else if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					seX(eventSlave, "vaginal", PC, "penetrative", fuckSlaves);
				} else {
					seX(eventSlave, "oral", PC, "penetrative", fuckSlaves);
				}
			}
			eventSlave.kindness = -100;
			r.toParagraph();
			return r.container();
		}
	}
};
