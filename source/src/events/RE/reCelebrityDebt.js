App.Events.RECelebrityAddictionDebt = class RECelebrityAddictionDebt extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always return valid
	}

	execute(node) {
		const slave = newCelebrityAddict();
		const {him, his, he} = getPronouns(slave);

		slave.prestigeDesc = `$He 曾经是 ${slave.actualAge < 16 ? "a child actress" : "an actress"}，主演过几部近期大片，数百万人都喜欢在随手能找到的任何屏幕上观看。`;
		slave.origin = `$He曾是一名著名的${slave.actualAge < 16 ? "child " : ""}女演员，直到$his的毒瘾使$him深陷债务，$his经纪人便在拍卖会上把$him卖给了你。`;

		App.Events.drawEventArt(node, slave, "no clothing");

		node.append(eventText());

		function eventText() {
			let t = new SpacedTextAccumulator();

			t.push(`放纵的生活很危险，尤其是身边没有人能真正对你说不的时候。手握金钱与权力，你几乎没有一天不被诱惑去放纵。`);
			t.push(`当你的私人助理告知你一场备受瞩目的奴隶拍卖会时，你再次想起了这个事实。`);
			t.push(slave.slaveName);
			t.push(`曾经是一部著名电影`);
			if (V.diversePronouns && slave.pronoun === App.Data.Pronouns.Kind.male) {
				t.push(`actor.`);
			} else {
				t.push(`actress.`);
			}
			t.push(`直到${his}的催情药瘾压倒了${him}。${his}深陷毒瘾、债台高筑，其人生正被拍卖给任何想要的人。你的私人助理估计拍卖成交价在¤30,000到¤50,000之间。不用说，拥有${him}会非常有声望。`);

			t.toParagraph();

			const choices = [];
			if (V.cash < 15000) {
				choices.push(new App.Events.Result(null, null, `不幸的是，你没有足够的资金在这场特定的拍卖中保持竞争力。`));
			} else {
				choices.push(new App.Events.Result(`Attend the Auction`, attendAuction));
			}
			App.Events.addResponses(t.container(), choices);

			return t.container();
		}

		function newCelebrityAddict() {
			const slave = GenerateNewSlave(undefined, {
				minAge: 10,
				maxAge: 30,
				ageOverridesPedoMode: true,
				disableDisability: 1
			});

			slave.career = slave.actualAge < 16 ? "a child actress" : "an actress";
			slave.prestige = 2;

			slave.devotion = random(-80, -60);
			slave.trust = random(-60, -50);

			// famous non-porn actor/actress should have a conventional build, and would be able to get breast reductions, even with macro/gigantomastia
			if (slave.genes === "XY") {
				slave.boobs = Math.clamp(slave.boobs, 100, 200);
			} else if (slave.actualAge < 13) {
				slave.boobs = Math.clamp(slave.boobs, 100, 300);
			} else if (slave.actualAge < 16) {
				slave.boobs = Math.clamp(slave.boobs, 100, 500);
			} else {
				slave.boobs = Math.clamp(slave.boobs, 100, 2000);
			}

			slave.health.condition = random(-75, -30);
			slave.health.longDamage = 20;
			slave.weight = random(-40, 20);

			// slave has unusually high odds of pFace, with a very high .face score and possibility of plastic surgery otherwise
			slave.geneticQuirks.pFace = either(0, 0, 0, 1, 1, 2);
			slave.geneticQuirks.uFace = 0;
			if (slave.geneticQuirks.pFace > 0) {
				slave.face = 100;
			} else {
				slave.face = random(25, 100);
			}
			// only apply plastic surgery when it would have an effect, and never to child actors
			if (slave.actualAge >= 16 && slave.face <= 80) {
				const plasticSurgeries = random(0, Math.floor((100 - slave.face) / 20));
				if (plasticSurgeries > 0) {
					slave.face = Math.min(slave.face + (20 * plasticSurgeries), 100);
					slave.faceImplant = either(5, 10, 15, 20) * plasticSurgeries;
				}
			}

			if (slave.visualAge < 16) {
				slave.faceShape = "cute";
			}

			slave.lips = random(0, 70);

			if (slave.teeth === "crooked" || slave.teeth === "gapped") {
				slave.teeth = "normal";
			}

			if (slave.vagina > -1) {
				if (slave.actualAge > 14) {
					slave.vagina = random(3);
				} else {
					slave.vagina = 0;
				}
			}
			slave.anus = slave.actualAge > 14 ? 3 : 0;

			if (slave.vagina > 0) {
				slave.skill.vaginal = random(31, 70);
			}
			slave.skill.oral = random(31, 70);
			if (slave.dick > 0) {
				slave.skill.penetrative = jsRandom(31, 70);
			}
			if (slave.anus !== 0) {
				slave.skill.anal = random(31, 70);
			}
			slave.skill.entertainment = 75;
			slave.skill.combat = 0;
			slave.addict = 20;
			slave.intelligence = random(-50, 80);
			slave.intelligenceImplant = Math.clamp(((slave.actualAge > 16) + (slave.actualAge > 24) + (slave.intelligence > 0) + (slave.intelligence > 50) + random(-2, 1)), 0, 2) * 15;
			slave.energy = 100;
			slave.behavioralFlaw = either("arrogant", "bitchy");

			if (slave.pubertyXX > 0 && slave.vagina > 0 && random(0, 100) >= 20) {
				slave.preg = random(1, 35);
				slave.pregWeek = slave.preg;
				slave.pregType = either(1, 1, 1, 1, 1, 2, 2, 3);
				slave.pregSource = either(SID.ARCOWNER, SID.CITIZEN, SID.GENERIC);
				SetBellySize(slave);
			}

			slave.slaveCost = random(30000, 50000);

			// Lowers actual cost of slave depending on how good the PC is at trading
			slave.slaveCost -= V.PC.skill.trading * 100;

			return slave;
		}

		function attendAuction() {
			const t = new SpacedTextAccumulator();
			if (V.cash < slave.slaveCost) {
				t.push(`你尽可能把钱用到极致，但尽管竭尽全力，还是被人出价超过。那名奴隶被${his}众多粉丝中的一人带回了家，而你空手而归。`);
			} else {
				cashX(-slave.slaveCost, "slaveTransfer", slave);

				t.push(`It's a rough auction; a number of rabid fans stretch their wallets as thin as they will go, but in the end, yours stretches further. You return to your penthouse and eagerly await the delivery of your prize.`);
				t.push(`当 ${he} arrives at your penthouse, ${he}'s shoved stark naked into your office by a manager who's clearly got better things to do. It's obvious that ${his} health is failing rapidly; 靠得这么近，你能清楚地看到成瘾正在侵蚀的痕迹 ${him}. 医疗护理应该足以维持 ${him} alive with a little effort, though. Unsurprisingly, instead of asking you for help, ${he} 要求你拿出最强的催情药，还没完全意识到这与之前有多大不同 ${his} new situation is from ${his} old one. It's going to take a lot of work to turn the addiction-riddled mess in front of you into even a halfway decent sex slave.`);

				t.toParagraph();

				t.push(App.UI.newSlaveIntro(slave));
			}
			t.toParagraph();
			return t.container();
		}
	}
};
