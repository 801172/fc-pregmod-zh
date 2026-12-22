App.Events.PSlaveMedic = class PSlaveMedic extends App.Events.BaseEvent {
	execute(node) {
		let r = [];

		V.nextButton = "Continue";

		const minAge = (V.pedoMode === 1) ? V.minimumSlaveAge : 18;
		const maxAge = (V.pedoMode === 1) ? 25 : 42;

		const genParam = {minAge: minAge, maxAge: maxAge, disableDisability: 1};
		let slave;
		if (V.seeDicks >= 100) {
			slave = GenerateNewSlave("XY", genParam);
			slave.dick = 5;
			slave.foreskin = 0;
			slave.balls = 3;
			slave.scrotum = 3;
			slave.butt = 3;
			slave.attrXY = 70;
			slave.skill.penetrative = 35;
		} else {
			slave = GenerateNewSlave("XX", genParam);
			slave.vagina = 2;
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.ovaries = 1;
			slave.skill.vaginal = 35;
		}
		if (V.pedoMode === 1) {
			slave.sexualQuirk = "caring";
			slave.intelligenceImplant = 15;
			if (slave.physicalAge >= 12) {
				slave.teeth = "cosmetic braces";
			}
			if (V.seeDicks < 100) {
				slave.hips = 1;
				slave.boobs = 2000;
				slave.boobShape = "perky";
				slave.geneticQuirks.macromastia = 2;
				slave.butt = 4;
				slave.voice = 3;
			} else {
				slave.geneticQuirks.wellHung = 2;
			}
		} else {
			slave.anusTat = "bleached";
			slave.height = random(165, 190);
			slave.intelligenceImplant = 30;
			slave.teeth = "normal";
			if (V.seeDicks < 100) {
				slave.boobs += 400;
				slave.natural.boobs = slave.boobs;
				slave.butt += 1;
				slave.stampTat = either("flowers", "部落图案");
			}
		}
		slave.origin = "$He 是在照料一次对自由城市失败袭击中的伤员时被俘的。";
		slave.career = "a nurse";
		slave.custom.desc = "$He 在 $him 身上隐约显出一丝疲惫，但也有力量：那是幸存者的力量。";
		slave.sexualFlaw = "none";
		slave.behavioralFlaw = "none";
		slave.devotion = random(30, 40);
		slave.trust = slave.devotion - 20;
		slave.oldDevotion = slave.devotion;
		slave.muscles = random(20, 50);
		slave.skill.oral = 35;
		slave.skill.anal = 15;
		slave.skill.whoring = 0;
		slave.skill.entertainment = 15;
		slave.intelligence = random(51, 95);
		slave.anus = 2;
		slave.hStyle = "neat";
		slave.hLength = 35;
		setHealth(slave, jsRandom(20, 40));
		if (V.mercenaries >= 3) {
			slave.counter.publicUse += 39;
		} else {
			slave.counter.publicUse += 13;
		}

		App.Events.drawEventArt(node, slave);
		const {
			He,
			he, his, him, himself, girl,
		} = getPronouns(slave);

		if (V.pedoMode === 1 && V.seeDicks < 100) {
			r.push(`你总是抓住每一个机会去探望你的手下雇佣兵。当然，你定期与他们那位满脸皱纹、满脸沧桑的队长会面，但不打招呼地突然造访、去了解他们，纯粹是为了自保。他们越喜欢你，在决定如何为你冒险时，就越可能不只是考虑薪水。当你走进他们的休息室时，空气中弥漫着汗水与烟草的味道，混杂着血腥气与体液的腥甜，仿佛整个房间都在低语着你的名字。`);
			if (V.barracks) {
				r.push(`barracks,`);
			} else {
				r.push(`主要生活区域，`);
			}
			r.push(`you see ${slave.slaveName} 跪在一名大部分盔甲已被脱下的雇佣兵身旁。 ${He}'s the ${aNational(slave.nationality)} nurse they captured and enslaved, and ${he} 似乎在……方面做得相当不错 ${his} 新生活。 ${He} 似乎在检查那名男子侧腹一处小伤口的缝合线。 "Don't squirm!" ${he} says with an annoyed tone. "等我检查完这个，就帮你弄出来。" He chuckles and holds still; ${he} 重新包扎伤口，站起身，脱下衣服 ${his} tank top, allowing ${his} huge tits to swing free. ${He}'s quite young, but ${his} ${slave.skin} body is appealingly curvy. As ${he} 一条腿跨过坐着的雇佣兵, ${he} continues, "Please sit still and let me do the work. You need to take it easy for a day or two or you'll pop those sutures." Using ${his} hands, ${he} gently caresses his stiff prick with ${his} 柔软如枕的乳房，引得一声闷哼。 ${He}'s a strong ${girl}, 并取悦他，同时不让任何 ${his} weight rest on his body at all. When he climaxes, ${he} leans in to clean him with ${his} 嘴，然后动身去清洗 ${his} 乳沟。`);
		} else {
			r.push(`你总是抓住每一个机会去探望你的雇佣兵。当然，你也会定期与他们那满脸皱纹、满脸沧桑的队长会面，但突然造访、去了解他们，完全是出于自我保护的考虑。他们越喜欢你，当你需要他们为你冒险时，他们就越是可能不仅仅只考虑薪水，而是会更愿意为你付出一切。`);

			r.push(`当你进入他们的休息室时`);
			if (V.barracks) {
				r.push(`barracks,`);
			} else {
				r.push(`主要生活区域，`);
			}
			r.push(`you see ${slave.slaveName} 俯身在一个大部分盔甲已被脱下的雇佣兵身上。 ${He}'s the ${aNational(slave.nationality)} nurse they captured and enslaved, and ${he} 似乎在……方面做得相当不错 ${his} 新生活。 ${He} 似乎在检查那名男子侧腹一处小伤口的缝合线。 "Don't squirm," ${he} says quietly. "等我检查完这个，就帮你弄出来。" He chuckles and holds still; ${he} 重新包扎伤口，站起身，脱下衣服 ${his} fatigue pants.`);
			if (V.pedoMode === 1) {
				r.push(`${He}相当年轻、灵巧，并且深谙如何摆弄${his}那令人印象深刻的资本，同时不让它碰到${his}的电荷。`);
			} else {
				r.push(`${He}已不再年轻，但${his}的${slave.skin}双腿还算漂亮。`);
			}
			r.push(`当 ${he} 一条腿跨过坐着的佣兵时，${he} 继续说道：“请坐着别动，让我来。你需要轻松一两天，否则会把缝线崩开。” ${he} 用手引导 ${himself} 坐到他硬挺的阴茎上，引得一声闷哼。${He} 是个强壮的 ${girl}，骑乘时完全不让 ${his} 的任何重量压在他的髋部上。当他高潮时，${he} 跪下用 ${his} 的嘴清理他，然后去清洗。`);
		}

		App.Events.addParagraph(node, r);

		const lowBid = 10000;
		const highBid = 25000;
		const choices = [];
		if (V.cash > lowBid) {
			choices.push(new App.Events.Result(`以 ${him} 提供 ${cashFormat(lowBid)}`, offerLow));
			if (V.cash > highBid) {
				choices.push(new App.Events.Result(`为 ${him} 提供非常慷慨的 ${cashFormat(highBid)}`, offerHigh));
			} else {
				choices.push(new App.Events.Result(null, null, `连慷慨的 ${cashFormat(highBid)} 出价都付不起`));
			}
		} else {
			choices.push(new App.Events.Result(null, null, `连低廉的 ${cashFormat(lowBid)} 出价都付不起`));
		}

		App.Events.addResponses(node, choices);

		function offerLow() {
			return `雇佣兵对你出的价钱大笑。"无意冒犯，${properTitle()}，但不行。就算我想代表大家以那个价钱卖掉 ${him}，我的哥们也会为此杀了我。${He} 很受欢迎，那位 ${slave.slaveName}。"`;
		}

		function offerHigh() {
			let r = [];
			cashX(-highBid, "slaveTransfer", slave);
			r.push(`"嗯，"雇佣兵说。"${He}很受欢迎，但为了这个，我们可能能买两个 ${him}。训练几个新护士可能会很有趣。让我问问那些男孩和女孩。"他对着头盔说了几分钟，然后转身面对你。"成交了。享受吧，${he}是个好操。"`);
			r.push(App.UI.newSlaveIntro(slave));
			return r;
		}
	}
};
