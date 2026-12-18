App.Events.RESSObedientBitchy = class RESSObedientBitchy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				canSee,
				s => s.behavioralFlaw === "bitchy",
				s => s.devotion > 20,
				s => s.trust >= -20
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`是个像样的奴隶，已经被相当彻底地驯服于你的意志，总体上很顺从。然而，${he}仍保留着一张刻薄的嘴。尽管${he}已经学会——${his}为此付出了相当大的代价——不把${his}的无礼冲着你来，${he}仍然会辱骂你的其他奴隶；更糟的是，还会对${he}遇到的公众出言讥讽。你已经为此下过功夫，但问题仍未解决。然而今天，${he}越界了。你当时正在办公室里与一位受人尊敬的女奴隶药品批发商谈生意。那女人四十多岁快五十了，虽然她算是个整容成瘾者，却任由头发变成了得体的铁灰色。${eventSlave.slaveName}经过你的办公室时，大声评论她看起来有多老，对`);
		if (canStand(eventSlave)) {
			t.push(`another slave.`);
		} else {
			t.push(`${his} aide.`);
		}
		t.push(`女商人眼中闪过一丝怒意。`);

		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result("向她道歉并提出把这婊子借给她", loan),
			new App.Events.Result("提出在你们两人之间将这个贱人吐出来", spitroast, analVirginWarning()),
			V.arcade > 0
				? new App.Events.Result(`判处 ${him} 在拱廊一个月`, arcade)
				: new App.Events.Result()
		]);

		function loan() {
			t = [];

			t.push(`当你把${eventSlave.slaveName}叫过来，并告知${him}你和这位女商人已经决定让${eventSlave.slaveName}今晚陪她过夜时，女商人的怒火变成了恶意的期待。此刻你打量自己的生意伙伴，发现她身上有某些施虐狂的特征。${eventSlave.slaveName}也注意到了，开始${eventSlave.bellyPreg >= 1500 ? 哭`and shield ${his} pregnancy` : ""} 商人承诺不会有"永久性伤害"。${eventSlave.slaveName}在凌晨时分被粗鲁地送回。${His}的背部和臀部被精心鞭打，直到伤害的边缘，留下愤怒的痕迹遍布${his} ${eventSlave.skin}的皮肤。${His}的嘴巴张开，仿佛${he}一直在做着口交。`);
			if (eventSlave.vagina !== -1) {
				t.push(`${His} pussy,`);
			} else if (eventSlave.dick === 0) {
				t.push(`${His}羞耻的无毛生殖器，带着它的小孔，`);
			} else {
				t.push(`${His} dick,`);
			}
			t.push(`肛门、${eventSlave.belly >= 10000 ? "popped navel," : ""}甚至${his}乳头都有受折磨的痕迹。以后每当${he}想说什么刻薄话时，<span class="hotpink">${he}就会想起这份疼痛，并闭上${his}嘴。</span>`);

			eventSlave.behavioralFlaw = "none";
			seX(eventSlave, "oral", "public", "penetrative", 5);

			return t;
		}

		function spitroast() {
			t = [];

			t.push(`女商人缓缓露出笑容，把手伸进${his}的钱包，因为你告诉${eventSlave.slaveName}，你和女商人将一起惩罚${him}。当女商人从${his}的包里掏出一根巨大的假阳具时，${eventSlave.slaveName}睁大了眼睛。随着女商人开始用它拍打${eventSlave.slaveName}的臀部，惊讶变成了恐惧，而你`);
			if (!isAmputee(eventSlave)) {
				if (eventSlave.belly >= 300000) {
					t.push(`把${him}推到${his} ${belly}腹部上。`);
				} else {
					t.push(`把${him}向下拉到${hasAllLimbs(eventSlave) ? "all fours." : "the ground."}上`);
				}
			} else {
				t.push("把你的贱兮兮的小性玩具安排在你和你的客人之间。");
			}
			t.push(`这位女商人显然想要${his}的屁股，所以你${!canDoAnal(eventSlave) ? `quickly unfasten ${his} anal chastity. You` : ""} ${PC.vagina !== -1 ? `ride ${eventSlave.slaveName}'s face` : `facefuck ${eventSlave.slaveName}`} roughly as ${eventSlave.slaveName} takes a painful anal raping from the huge dildo. The businesswoman winks at you companionably and extracts squeals from ${eventSlave.slaveName} that feel especially delicious ${PC.vagina !== -1 ? "against your cunt" : "along your dick"}.`);
			if (canMove(eventSlave)) {
				t.push(`${eventSlave.slaveName} collapses ${eventSlave.belly >= 5000 ? `and rolls onto ${his} side` : ""} after a long punishment fuck;`);
			} else {
				t.push(`${eventSlave.slaveName} ends the day a sore toy;`);
			}
			t.push(`${his} <span class="hotpink">submission</span> to you and <span class="gold">fear of you</span> have both increased.`);

			if (eventSlave.anus === 0) {
				t.push(`The businesswoman considered ${his} <span class="lime">anal cherry</span> a <span class="green">respectable offer.</span>`);
				eventSlave.anus++;
				repX(500, "event", eventSlave);
			}

			eventSlave.devotion += 3;
			eventSlave.trust -= 3;
			seX(eventSlave, "anal", "public", "penetrative");
			seX(eventSlave, "oral", PC, "penetrative");
			return t;
		}

		function arcade() {
			t = [];

			t.push(`${eventSlave.slaveName} screams and begs when ${he} realizes what ${his} 愚蠢的惩罚便是如此，但你顽固不化。`);
			if (eventSlave.muscles > 30) {
				t.push(`${His} 强壮的身躯必须被镇静下来，才能幽禁在拱廊中。`);
			} else if (eventSlave.weight >= 190) {
				t.push(`${He} is so massively fat that immuring ${him} 在拱廊里是一场挣扎，即使 ${he} isn't trying to.`);
			} else if (eventSlave.belly >= 120000) {
				t.push(`${He} is so enormously gravid that immuring ${him} 在拱廊里很麻烦，尽管 ${his} ${belly} middle limits ${his} ability to struggle.`);
			} else if (eventSlave.weight >= -10) {
				t.push(`${His} desperate struggles make immuring ${him} in the arcade difficult.`);
			} else if (eventSlave.belly >= 1500) {
				t.push(`${His} ${eventSlave.bellyPreg >= 3000 ? "pregnant" : `${belly}`} 身体使其略难装入 ${him} 妥善地进入束缚装置，以便幽禁在拱廊中。`);
			} else if (eventSlave.muscles < -15) {
				t.push(`${His} weak body makes immuring ${him} 在街机厅里，简直易如反掌。`);
			} else {
				t.push(`${His} thin form makes immuring ${him} 在街机厅里，简直易如反掌。`);
			}
			t.push(`After ${he}'被妥善禁锢后，唯一能表明 ${his} discomfiture is a slight movement of ${his} ${eventSlave.skin} butt as ${he} wriggles desperately against ${his} restraints.`);

			assignJob(eventSlave, "被关在拱廊里");
			eventSlave.sentence = 4;
			return t;
		}

		function analVirginWarning() {
			if (eventSlave.anus === 0) {
				return "此选项将夺走肛膜处女膜并忽略肛膜贞洁";
			}
		}
	}
};
