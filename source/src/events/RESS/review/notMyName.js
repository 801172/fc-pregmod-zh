App.Events.RESSNotMyName = class RESSNotMyName extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => canDoAnal(s),
				s => s.anus > 0,
				s => s.slaveName !== s.birthName,
				s => s.birthName !== "",
				s => s.devotion <= 20,
				s => s.trust >= -20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const arms = hasBothArms(eventSlave) ? "arms" : "arm";

		App.Events.drawEventArt(node, eventSlave);

		const birthName = Spoken(eventSlave, eventSlave.birthName);
		const slaveName = Spoken(eventSlave, eventSlave.slaveName);

		let r = [];
		r.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		r.push(`尚未被你的意志驯服。以你对待奴隶的经验，你一直料到${him}会找机会行使${his}残余的独立性。你没等多久。一天，你给${him}下达了一些无关紧要的命令，很自然地用${his}奴隶名${eventSlave.slaveName}来称呼${him}。${He}回答道`);
		if (eventSlave.lips > 70) {
			r.push(`尖刻地透过 ${his} 吮吸阴茎的嘴唇，`);
		} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
			r.push(`尖刻地透过 ${his} 穿了许多环的嘴唇，`);
		} else {
			r.push(`waspishly,`);
		}
		r.push(
			Spoken(eventSlave, `"${Master}，我叫 ${birthName}。"`),
			`${He}咬紧${his}牙关并`
		);
		if (canSee(eventSlave)) {
			r.push(`设法迎上你的目光而不退缩。`);
		} else {
			r.push(`以挑衅的目光迎上你的怒视。`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`用痛苦根除这种愚蠢行为`, extirpate),
			new App.Events.Result(`允许 ${him} 恢复 ${his} 本名`, allow),
			new App.Events.Result(`允许${him}恢复${his}的本名，但要让这成为公开的羞辱`, humiliate, `这可能会影响${his}的性取向。`),
			V.arcade > 0
				? 	new App.Events.Result(`判处 ${him} 在拱廊一个月`, arcade)
				: 	new App.Events.Result(),
		]);

		function extirpate() {
			r = [];
			r.push(`你抓住${him}，开始捆绑${him}，以便进行适当的惩罚。${eventSlave.slaveName}起初并没有在身体上反抗你。${He}发现${himself}被绑着，俯身趴在你的书桌上，脸朝下，${his} ${arms}被锁在${him}后面`);
			if (eventSlave.belly >= 1500) {
				r.push(`and ${his} ${belly}`);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
				r.push(`肚子垂在边缘外`);
			}
			r.push(r.pop() + ".");
			r.push(`${He} 在你插入你的`);
			if (V.PC.dick > 0) {
				r.push(`cock`);
			} else {
				r.push(`strap-on`);
			}
			r.push(`into ${his}`);
			if (eventSlave.anus === 1) {
				r.push(`poor little anus,`);
			} else if (eventSlave.anus === 2) {
				r.push(`whore's butt,`);
			} else {
				r.push(`gaping rear end,`);
			}
			r.push(`但${his}真正的剧痛始于你将${his} ${arms}置于无法挣脱的关节锁中并稍稍施压。这不会损伤${him}，但轻易就能造成${he}无法承受的疼痛。${He}在${his}的束缚中扭来扭去，尖叫着，并用${his}的肛环不由自主地把你夹得很舒服。你要求${him}背诵连祷文`,
				Spoken(eventSlave, `“我叫${slaveName}！”，`),
				`用交替的命令和痛苦的纠正指导${him}，直到${he}用${his}最大的嗓门尖叫出每一个字，化作无休止的哀号。${His}的尖叫声随着${he}感受到你无情使用${his}的屁股所带来的灼烧感而起伏不定，但${he}拼命用${his}的肺呼喊，以尽力避免${he}所能避免的疼痛。当你达到高潮并解开${his}的束缚后，你让${him}最后一次重复${his}的名字，同时${he}僵硬地揉搓${his}被虐待的${arms}和肛门。${He}照做了，<span class="trust dec">毫不犹豫。</span>`);
			eventSlave.trust -= 5;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function allow() {
			r = [];
			r.push(`You calmly and charitably tell ${him} that that's acceptable; ${he} can be ${eventSlave.birthName} again. ${He} 有理智去担心，但 ${he} soon finds that ${his} fears are unjustified. You offer no condition or "catch" with this bit of generosity; it seems all ${he} really had to do was ask. You usher the stunned ${SlaveTitle(eventSlave)} 走出你的办公室，前往 ${his} duties before ${he} can even offer a perfunctory "thanks". 在接下来的一周里，很明显，虽然 ${eventSlave.slaveName} — no, ${eventSlave.birthName} — is <span class="devotion dec">现在不知道该怎么看待你,</span> it's clear that ${he} is at least <span class="trust inc">less afraid of you.</span>`);
			r.push(newRumor.weakness());
			eventSlave.trust += 15;
			eventSlave.devotion -= 5;
			eventSlave.slaveName = eventSlave.birthName;
			return r;
		}


		function humiliate() {
			r = [];
			r.push(`You calmly and charitably tell ${him} that that's acceptable; ${he} can be ${eventSlave.birthName} again. ${He} 有头脑感到担忧，并且 ${he} soon finds that ${his} fears are not unjustified. You bring ${him} out to`);
			if (V.club) {
				r.push(V.clubName);
			} else {
				r.push(`a public club,`);
			}
			r.push(
				`并平静地解释说，${he}有两个选择：${he}要么向陌生人介绍${himself}的姓名，并为他们免费口交，要么${he}被鞭打，直到${he}向陌生人介绍${himself}的姓名并为他们免费口交。${His}的嘴唇微微颤抖，但${he}还是踉跄着走向附近一群当地名流，犹豫地呜咽道，`,
				Spoken(eventSlave, `“你、你好，我叫${slaveName}……我能给你口交吗，求你了？”`),
				`她们笑了，完全明白状况，向你<span class="reputation inc">感激地挥了挥手</span>，而她们的首领正把${him}按到${his}的膝盖上。这一周余下的时间里，${he}不是履行${his}的职责、睡觉，就是在告诉陌生人${his}的名字后为他们口交。尽管${he}已重新使用${his}本名，但这<span class="trust dec">对${him}来说已不再是任何独立的来源</span>。`
			);
			repX(500, "event", eventSlave);
			eventSlave.trust -= 5;
			eventSlave.slaveName = eventSlave.birthName;
			seX(eventSlave, "oral", "public", "penetrative", 50);
			V.oralTotal += 50;
			if (random(1, 100) > 50) {
				r.push(`这段经历让${him}对羞辱产生了<span class="fetish gain">兴趣。</span>`);
				eventSlave.fetishStrength = 10;
				eventSlave.fetish = "humiliation";
				eventSlave.fetishKnown = 1;
			}
			return r;
		}

		function arcade(){
			r = [];
			r.push(`${eventSlave.slaveName} 高声尖叫并恳求，当 ${he} 意识到 ${his} 的惩罚是什么时，但你顽固不化。`);
			if (eventSlave.muscles > 30) {
				r.push(`${His} 强大的形体必须被镇静，才能关押在拱廊中。`);
			} else if (eventSlave.weight >= 190) {
				r.push(`${He} 胖得惊人，以至于即使 ${he} 不反抗，把 ${him} 关进拱廊里也很费劲。`);
			} else if (eventSlave.belly >= 120000) {
				r.push(`${He} is so enormously gravid that immuring ${him} 在拱廊里很麻烦，尽管 ${his} ${belly} middle limits ${his} ability to struggle.`);
			} else if (eventSlave.weight >= -10) {
				r.push(`${His} 的拼命挣扎使得把 ${him} 关在街机厅里变得困难。`);
			} else if (eventSlave.belly >= 1500) {
				r.push(`${His}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(belly);
				}
				r.push(`身体让${him}很难被恰当地装进拱廊中用于禁闭的束缚装置里。`);
			} else if (eventSlave.muscles < -15) {
				r.push(`${His} 虚弱的身体让把 ${him} 关进街机厅变得轻而易举。`);
			} else {
				r.push(`${His} 瘦弱的身形让把 ${him} 关进街机厅变得轻而易举。`);
			}
			r.push(`After ${he}'被妥善禁锢后，唯一能表明 ${his} discomfiture is a slight movement of ${his} ${eventSlave.skin} butt as ${he} wriggles desperately against ${his} restraints.`);
			assignJob(eventSlave, "被关在拱廊里");
			eventSlave.sentence = 4;
			return r;
		}
	}
};
