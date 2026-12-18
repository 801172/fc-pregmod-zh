App.Events.RESSBondageGear = class RESSBondageGear extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion < -20,
				s => s.trust >= -20,
				s => s.clothes === "uncomfortable straps",
				canMove,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, His, his, him, himself} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";
		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push(`有一天，你看见了`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		if (!canWalk(eventSlave)) {
			t.push(`crawling`);
		} else if (shoeHeelCategory(eventSlave) > 1) {
			t.push(`tottering`);
		} else if (eventSlave.belly >= 10000) {
			t.push(`waddling`);
		} else {
			t.push(`walking`);
		}
		t.push(`赤裸裸地暴露在周围。这是不可接受的，因为${he}已被命令穿戴令人羞辱且不舒服的束缚装备。当被质问时，`);
		if (!canTalk(eventSlave)) {
			if (!hasAnyArms(eventSlave)) {
				t.push(`${he} 尽力通过各种头部动作和面部表情，向 ${his} 传达 ${he} 不愿穿这些衣服的意思`);
				if (eventSlave.bellyPreg >= 5000) {
					t.push(`表情，包括几次朝向${his}圆润腹部的示意。`);
				} else {
					t.push("expressions.");
				}
			} else {
				t.push(`${he}用手势表达${his}对${his}衣物的尴尬，依次用${his}${hands}遮住${his}的乳头、裆部和肛门，并恳求给${his}衣服来起到同样的遮盖作用。`);
				if (eventSlave.bellyPreg >= 5000) {
					t.push(`${He}还带着担忧的神情指了指${his}圆润的肚子。`);
				}
			}
		} else {
			t.push(`${he} ${say}s 恐惧地，`);
			if (eventSlave.bellyPreg >= 5000) {
				t.push(Spoken(eventSlave, `“对不起，${Master}，但那些东西实在太羞人了！我也担心${eventSlave.pregType > 1 ? "babies'" : "baby's"}的安全。”`));
			} else {
				t.push(Spoken(eventSlave, `"对不起，${Master}，但那些东西实在太让人难为情了！"`));
			}
		}

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`Let ${him} go naked`, naked),
			new App.Events.Result(`迫使 ${him} 在 ${his} 带子和公开裸露之间做出选择`, publicNude),
			(eventSlave.buttplug === "none" && (eventSlave.vagina < 0 || (eventSlave.vaginalAccessory === "none" && eventSlave.vaginalAttachment === "none")))
				? new App.Events.Result(`向 ${his} 的装备中添加性玩具`, dildos, (eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			(V.arcade > 0)
				? new App.Events.Result(`判处 ${him} 在拱廊一个月`, arcade)
				: new App.Events.Result(),

		]);

		function naked() {
			t = [];
			if (!canWalk(eventSlave)) {
				t.push(`${He} 高高兴兴地离开你的办公室，`);
			} else {
				t.push(`${He} 高兴地蹦跳着离开，`);
			}
			t.push(`为摆脱你订购的衣服而欣喜若狂 ${him} to wear. ${His} obedience to you <span class="devotion dec">has decreased,</span> as has <span class="trust inc">${his} fear</span> 对你。`);
			eventSlave.devotion -= 5;
			eventSlave.trust += 4;
			return t;
		}

		function publicNude() {
			t = [];
			t.push(`你告诉 ${him} that you understand, and that ${he} can go naked; ${he} looks thrilled until you ${canHear(eventSlave) ? "tell" : "inform"} ${him} ${he}'ll be ${canWalk(eventSlave) ? "walking" : `dragging ${himself} down`} every hallway in ${V.arcologies[0].name} today, nude. Before ${he} can protest, you add that ${his} only other option is to put ${his} 重新穿上合适的衣服，做个乖巧的小婊子。`);
			if (eventSlave.fetish === "humiliation") {
				t.push(`${He} <span class="devotion inc">欣然接受了替代方案，</span>`);
				if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					t.push(`${his} dick hardening`);
				} else if (eventSlave.dick > 0) {
					t.push(`${his} 阴茎渗着前液`);
				} else if (eventSlave.vagina > 0) {
					t.push(`${his} pussy moistening`);
				} else {
					t.push(`${his} nipples`);
					if (eventSlave.nipples !== "fuckable") {
						t.push(`hardening`);
					} else {
						t.push(`swelling`);
					}
				}
				t.push(`with anticipation.`);
				eventSlave.devotion += 4;
				eventSlave.clothes = "no clothing";
				if (eventSlave.fetishKnown === 0) {
					t.push(`这不是你预期的反应；原来 ${he} 有<span class="fetish gain">羞辱癖。</span>`);
					eventSlave.fetishKnown = 1;
				}
			} else {
				t.push(`${He} 打了个寒颤，<span class="trust dec">急忙重新系好${his}的带子。</span>`);
				eventSlave.trust -= 5;
			}
			return t;
		}

		function dildos() {
			t = [];
			t.push(`你告诉${him}你理解了，并且会给${him}弄些新衣服。${He}兴奋不已，但当${he}${canSee(eventSlave) ? "sees" : "finds"}发现新衣服其实是同一款奴隶束缚装备的变体，只是多了朝内的假阳具供${his}使用时，${his}的喜悦变成了恐惧`);
			if (eventSlave.vagina > -1) {
				t.push(`pussy and`);
			}
			t.push(`混蛋。`);
			if (eventSlave.anus === 0 && eventSlave.vagina === 0 && canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				t.push(`你在给${him}穿上衣服前停顿了一下；把童贞浪费在塞子上没什么道理。你`);
				if (V.PC.dick !== 0) {
					t.push(`自己抚摸以达到勃起`);
				} else {
					t.push(`don a strap-on`);
				}
				t.push(`并让 ${him} 弯下腰，选择从 ${his} 紧密的阴道开始。`);
				t.push(VCheck.Both(eventSlave, 1));
			} else if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				t.push(`在给${him}穿衣服之前你停顿了一下；没有理由浪费${his}的肛门处女膜去插一个塞子。你 `);
				if (V.PC.dick !== 0) {
					t.push(`自己抚摸以达到勃起`);
				} else {
					t.push(`don a strap-on`);
				}
				t.push(`并让 ${him}弯下腰，然后进入 ${his}紧缩的肛门。`);
				t.push(VCheck.Anal(eventSlave, 1));
			} else if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				t.push(`你在给${him}穿衣服前停顿了一下；没什么理由把${his}的童贞浪费在塞子上。你`);
				if (V.PC.dick !== 0) {
					t.push(`自己抚摸以达到勃起`);
				} else {
					t.push(`don a strap-on`);
				}
				t.push(` 和让 ${him} 弯下腰，然后慢慢进入 ${his} 紧紧的阴道。`);
				t.push(VCheck.Vaginal(eventSlave, 1));
			}
			t.push(`在余下的一周里，${he}${canWalk(eventSlave) ? "walks" : "crawls"}笨拙地四处走动，找不到舒服的姿势`);
			if (eventSlave.belly >= 1500) {
				t.push(`between`);
			} else {
				t.push(`since`);
			}
			t.push(`${his}`);
			if (V.seeRace === 1) {
				t.push(`${eventSlave.race}`);
			}
			t.push(`body`);
			if (eventSlave.belly < 1500) {
				t.push(`is`);
			}
			if (eventSlave.belly >= 1500) {
				t.push(`被${his}自己的衣物刺入，绑带勒进${his} ${belly}圆润的腹部`);
			} else {
				t.push(`被${his}自己的衣物刺入。`);
			}
			t.push(`<span class="devotion inc">${He}变得更加顺从。</span>`);
			eventSlave.devotion += 4;
			return t;
		}

		function arcade() {
			t = [];
			t.push(`${eventSlave.slaveName} ${canTalk(eventSlave) ? "screams and " : ""}在${he}意识到${his}的惩罚时恳求，但你态度坚决。`);
			if (eventSlave.muscles > 30) {
				t.push(`${His} 强大的形体必须被镇静，才能关押在拱廊中。`);
			} else if (eventSlave.weight >= 190) {
				t.push(`${He} 胖得惊人，以至于即使 ${he} 不反抗，把 ${him} 关进拱廊里也很费劲。`);
			} else if (eventSlave.belly >= 120000) {
				t.push(`${He}的孕肚大得惊人，把${him}禁锢在拱廊里成了件麻烦事，尽管${his} ${belly}的腰腹限制了${his}挣扎的能力。`);
			} else if (eventSlave.weight >= -10) {
				t.push(`${His} 的拼命挣扎使得把 ${him} 关在街机厅里变得困难。`);
			} else if (eventSlave.belly >= 1500) {
				t.push(`${His}`);
				if (eventSlave.bellyPreg >= 3000) {
					t.push(`pregnant`);
				} else {
					t.push(belly);
				}
				t.push(`身体让${him}很难被恰当地装进拱廊中用于禁闭的束缚装置里。`);
			} else if (eventSlave.muscles < -15) {
				t.push(`${His} 虚弱的身体让把 ${him} 关进街机厅变得轻而易举。`);
			} else {
				t.push(`${His} 瘦弱的身形让把 ${him} 关进街机厅变得轻而易举。`);
			}
			t.push(`${he}被妥善禁锢后，${his}不适的唯一迹象就是${his} ${eventSlave.skin}的臀部微微一动，因为${he}正拼命地在${his}束缚中扭动。`);
			assignJob(eventSlave, "被关在拱廊里");
			eventSlave.sentence = 4;
			return t;
		}
	}
};
