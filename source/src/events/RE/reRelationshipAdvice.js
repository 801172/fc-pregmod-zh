App.Events.RERelationshipAdvice = class RERelationshipAdvice extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canWalk,
			canTalk,
			canSee,
			(s) => s.assignment !== Job.QUARTER,
			(s) => s.relationship >= 2,
			(s) => s.relationship < 5,
			(s) => s.devotion > 20,
			(s) => s.trust >= -20
		]];
	}

	execute(node) {
		const r = [];

		const slave = getSlave(this.actors[0]);
		const relSlave = getSlave(slave.relationshipTarget);

		const {
			He,
			he, his, him, himself, girl
		} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);

		const {
			He2,
			he2, his2, him2, hers2, woman2, wife2, girl2,
		} = getPronouns(relSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [slave, relSlave], "no clothing");

		r.push(
			App.UI.DOM.slaveDescriptionDialog(slave),
			`正站着接受检查。${He}是个乖${girl}，正在配合，但${he}似乎心不在焉。你无视了一会儿，最终还是按捺不住好奇，直截了当地问${him}怎么回事。`,
			Spoken(slave, `“对不起，${Master}，”`),
			`${he}`
		);
		if (SlaveStatsChecker.checkForLisp(slave)) {
			r.push(`lisps,`);
		} else {
			r.push(`mutters,`);
		}
		r.push(
			`biting ${his} lip.`,
			Spoken(slave, `"It's`),
			App.UI.DOM.combineNodes(
				App.UI.DOM.slaveDescriptionDialog(relSlave, Spoken(slave, relSlave.slaveName)),
				`."`
			),
		);
		r.push(`${He}犹豫了，于是你催促${him}，问${he}是否在${his}方面有困难`);
		if (slave.relationship === 2) {
			r.push(`friend.`);
		} else if (slave.relationship === 3) {
			r.push(`friend with benefits.`);
		} else if (slave.relationship === 4) {
			r.push(`lover.`);
		}
		r.push(
			`${He} 迅速地摇了摇${his}的头，表示拒绝。`,
			Spoken(slave, `"不、不是，${Master}，只是——"`),
			`${He} 又沉默下来，红着脸盯着`
		);
		if (!canSee(slave)) {
			r.push(`blankly`);
		}
		r.push(`在 ${his} 英尺处。你恍然大悟，问 ${him} 是否`);
		if (slave.relationship === 2) {
			r.push(`${he} 想和 ${relSlave.slaveName} 不止于朋友关系。`);
		} else if (slave.relationship === 3) {
			r.push(`${he} 想把感情带入与 ${relSlave.slaveName} 的关系中，而不是只保持友好和性关系。`);
		} else if (slave.relationship === 4) {
			r.push(`${he}想让${relSlave.slaveName}成为名正言顺的${woman2}。`);
		}
		r.push(`${He} 迅速点了点${his}的头，仍盯着看`);
		if (!canSee(slave)) {
			r.push(`blankly`);
		}
		r.push(`在 ${his} 英尺处。${He} 紧紧闭上${his}的眼睛，等待你对当前情况表态。`);
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`Break them up`, breakUp));
		choices.push(new App.Events.Result(`Build ${his} confidence`, confidence));
		choices.push(new App.Events.Result(`把另一个${girl2}带进来`, bringIn));
		App.Events.addResponses(node, choices);

		function breakUp() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你用冷淡的语气承认自己对这所学校${girl}的荒唐事感到恼火，并告诉${him}${he}不要再和${relSlave.slaveName}来往。${He}无法阻止${his}的眼睛<span class="devotion dec">震惊而恐惧地抬起来看向你，</span>但${he}立刻又垂下目光，泪水迅速涌出。你打发${him}离开，${he}转身要走，却因痛苦而心神大乱，${he}被${his}自己的脚绊倒，赤裸的${slave.skin}肉体啪地摔在地板上。他们的关系<span class="relationship dec">已经结束。</span>`);

			slave.devotion -= 5;
			slave.relationship = 0;
			slave.relationshipTarget = 0;
			relSlave.relationship = 0;
			relSlave.relationshipTarget = 0;

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function confidence() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你用温和的语气告诉${him}，你赞许${his}与${relSlave.slaveName}的关系。${He}抬起${his}下巴，带着<span class="devotion inc">愈发崇拜</span>的神情看着你，你指出${relSlave.slaveName}能有${him}是多么幸运。你告诉${him}，你不打算亲自干预，但你认为${he}确实应该追求这段关系，他们很适合彼此，而且你相信${relSlave.slaveName}也有同样的感觉。${He}甜甜地向你道谢，然后撒腿跑开，急着去告诉${his}`);
			if (slave.relationship === 2) {
				r.push(`sexy friend`);
			} else if (slave.relationship === 3) {
				r.push(`friend with benefits`);
			} else if (slave.relationship === 4) {
				r.push(`dear lover`);
			}
			r.push(`${he}对${him2}的感受。`);
			if (slave.relationship === 2) {
				r.push(`下次你看到他们在一起时，他们看起来最近似乎睡得少了些，但<span class="relationship">似乎总忍不住对彼此动手动脚。</span> ${slave.slaveName}趁${relSlave.slaveName}没注意时，无声地用口型向你道谢。`);
			} else if (slave.relationship === 3) {
				r.push(`下次你看到他们在一起时，他们正<span class="relationship">在早餐时牵着手，</span>看起来几乎有些羞愧，却没有松开。${slave.slaveName}趁${relSlave.slaveName}没注意时，无声地对你说了声谢谢。`);
			} else if (slave.relationship === 4) {
				r.push(`${He} 又跑了回来，一个快乐的 ${relSlave.slaveName}`);
				if (canWalk(relSlave)) {
					r.push(`带着${him}跑进来。`);
				} else {
					r.push(`由${his2}的情人搀扶进来。`);
				}
				r.push(`你<span class="relationship">庄严地为他们证婚</span>，他们紧紧相拥，把彼此抱得很近。${slave.slaveName}越过${his}${wife2}的肩膀面向你，${he}无声地、含泪用口型向你道谢。`);
			}

			slave.devotion += 5;
			slave.relationship += 1;
			relSlave.relationship += 1;

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function bringIn() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你让${slave.slaveName}等着，并把${relSlave.slaveName}叫到你的办公室。${slave.slaveName}看起来很害怕，但试图掩饰${his}的情绪，对${his}露出愉快的问候。`);
			if (slave.relationship === 2) {
				r.push(`friend`);
			} else if (slave.relationship === 3) {
				r.push(`friend with benefits`);
			} else if (slave.relationship === 4) {
				r.push(`lover`);
			}
			r.push(
				`当${he2}进来时。${relSlave.slaveName}对${him}足够了解，能察觉到${his}内心的不安，便问${him}怎么了。${slave.slaveName}畏缩了一下，绝望地看向你，但你只是朝${him}点头，让${him}说出来。两次欲言又止后，${he}终于说道，`,
				Spoken(slave, `"${relSlave.slaveName}，我真的很想`)
			);

			if (slave.relationship === 2) {
				if (slave.fetish === "buttslut") {
					r.push(
						Spoken(slave, `to fuck your butt."`),
						`${relSlave.slaveName} 看起来松了口气，原来不过如此，而 ${agrees()}`,
					);
					r.push(`${He2}亲吻${slave.slaveName}，随后把${his2}的臀部贴着${slave.slaveName}的胯部磨蹭。`);
				} else if (slave.fetish === "cumslut") {
					if (relSlave.dick === 0) {
						r.push(`to eat you out."`);
					} else {
						r.push(`to blow you."`);
					}
					r.push(`${relSlave.slaveName} 看起来松了口气，原来只是这样，并且 ${agrees()} ${He2}`);
					if (relSlave.dick === 0) {
						r.push(`offers ${his2} pussy`);
					} else {
						r.push(`把${his2}的鸡巴甩向${slave.slaveName}`);
					}
					r.push(`comically.`);
				} else if (slave.fetish === "humiliation") {
					r.push(
						Spoken(slave, `在公共场合 fucking 你。"`),
						` ${relSlave.slaveName}似乎松了口气，原来不过如此，而${agrees()}`
					);
				} else if (slave.fetish === "masochist") {
					r.push(
						Spoken(slave, `你伤害我。真的，狠狠地伤害我。”`),
						` ${relSlave.slaveName} 看起来松了一口气，认为这不过是小事一桩，而 ${agrees()} ${He2} 试着捏了捏 ${slave.slaveName} 的乳头。`
					);
				} else if (slave.fetish === "sadist") {
					r.push(
						Spoken(slave, `to hold you down."`),
						` ${relSlave.slaveName}见只是这样，松了口气，${agrees()} ${He2} ${canWalk(relSlave) ? "steps in close" : "wiggles closer"}对${slave.slaveName}，`
					);
					if (hasAnyArms(relSlave)) {
						r.push(`把 ${slave.slaveName} 的 ${hasBothArms(slave) ? "hands, and places them" : "hand, and places it"} 绕到 ${his2} 自己的喉咙上。`);
					} else {
						r.push(`并伸出${his2}的脖子给${slave.slaveName}`);
					}
				} else if (slave.fetish === "dom") {
					r.push(
						Spoken(slave, `to be your top."`),
						` ${relSlave.slaveName}见只是这样，松了口气，${agrees()} ${He2}悄悄凑到${slave.slaveName}身边，顺从地仰望着${him}。`
					);
				} else if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(
						Spoken(slave, `to be your bottom."`),
						` ${relSlave.slaveName}看起来松了口气，原来不过如此，说道：${agrees()} `
					);
					if (hasAnyArms(relSlave)) {
						r.push(`${He2}用${his2}${hasBothArms(relSlave) ? "hands" : "hand"}捧住${slave.slaveName}的脸`);
					} else {
						r.push(`${He2} leans in`);
					}
					r.push(`并且强势地亲吻${him}。`);
				} else if (slave.fetish === "boobs") {
					r.push(
						Spoken(slave, `用你的阴茎插入她的乳房。"`),
						`${relSlave.slaveName} 看起来松了口气，原来只是这样，并说道，${agrees()}`
					);
					if (hasAnyArms(relSlave)) {
						r.push(`${He2} 拿起 ${slave.slaveName} 的`);
						if (hasBothArms(slave)) {
							r.push(`双手，把它们放在`);
						} else {
							r.push(`hand and places it`);
						}
						r.push(`正好在 ${his2} 的乳房上。`);
					} else {
						r.push(`${He2} 把 ${his2} 的乳房伸出来给 ${slave.slaveName} 看，并且没有失望。`);
					}
				} else {
					r.push(
						Spoken(slave, `to fuck you."`),
						` ${relSlave.slaveName}似乎松了口气，原来不过如此，而${agrees()}`
					);
					if (hasAnyArms(relSlave)) {
						r.push(`${He2} 拿起 ${slave.slaveName} 的`);
						if (hasBothArms(slave)) {
							r.push(`双手，把它们放在`);
						} else {
							r.push(`hand and places it`);
						}
						r.push(`正好在 ${his2} 的乳房上。`);
					} else {
						r.push(`${He2} 把 ${his2} 的乳房伸出来给 ${slave.slaveName} 看，并且没有失望。`);
					}
				}
				r.push(`${slave.slaveName}突然大笑起来。他们现在是<span class="relationship">炮友。</span>`);
			} else if (slave.relationship === 3) {
				r.push(
					Spoken(slave, `不-不想成为你的${girl}朋友。"`),
					`${He} 深吸一口气。`,
					Spoken(slave, `"It's fun, just`)
				);
				if (slave.fetish === "buttslut") {
					r.push(`fucking your butt.`);
				} else if (slave.fetish === "cumslut") {
					if (relSlave.dick === 0) {
						r.push(`eating you out.`);
					} else {
						r.push(`blowing you.`);
					}
				} else if (slave.fetish === "humiliation") {
					r.push(`在公共场合 fucking 你。`);
				} else if (slave.fetish === "masochist") {
					r.push(`having you hurt me.`);
				} else if (slave.fetish === "sadist") {
					r.push(`holding you down.`);
				} else if (slave.fetish === "dom") {
					r.push(`topping you.`);
				} else if (slave.fetish === Fetish.SUBMISSIVE) {
					r.push(`being your bottom.`);
				} else if (slave.fetish === "boobs") {
					r.push(`fucking your boobs.`);
				} else {
					r.push(`与你发生性关系。`);
				}
				r.push(
					Spoken(slave, `但是我——我真的很喜欢你。"`),
					` ${relSlave.slaveName}看起来松了口气，并且`
				);
				if (relSlave.voice !== 0) {
					r.push(
						`says,`,
						Spoken(slave, `"我也真的很喜欢你。而且你真的很可爱！我很乐意做你的${girl2}朋友。"`),
						`${He2}`
					);
				} else {
					r.push(`lovingly`);
				}
				if (hasAnyArms(relSlave)) {
					r.push(`把${slave.slaveName}的手握在${hers2}里，然后`);
				}
				r.push(`亲吻了${him}的脸颊。${slave.slaveName}紧紧抱住${relSlave.slaveName}，把${him2}挤得发出一声轻叫。他们现在是<span class="relationship">恋人。</span>`);
			} else if (slave.relationship === 4) {
				r.push(
					`- " ${He} stops ${himself}.`,
					Spoken(slave, `“不，我想把这件事做好。”`)
				);
				if (hasAnyArms(relSlave)) {
					r.push(`${He}牵起${relSlave.slaveName}的手，然后单膝跪下。`);
				} else {
					r.push(`${He}单膝跪下，向${relSlave.slaveName}伸出${his}的手。`);
				}
				r.push(`在片刻不解的震惊之后，${relSlave.slaveName}开始哭泣。`,
					Spoken(slave, `"你愿意和我结婚吗？"`),
					`${relSlave.slaveName}转向你，并`
				);
				if (!canTalk(relSlave)) {
					r.push(`wordlessly`);
				}
				r.push(`问你是否可以；你 ${canSee(relSlave) ? "nod" : "affirm"}，然后 ${he2} 转回 ${slave.slaveName}。`);
				if (!canTalk(relSlave)) {
					r.push(`${He2}心不在焉地比划着，表示${slave.slaveName}在犯傻，还说${he2}当然会和${him}结婚，因为${he2}爱${him}。`);
				} else {
					r.push(Spoken(slave, `"我、我当然会嫁给你，傻${girl}。我爱你。"`));
				}
				r.push(`${slave.slaveName}跳起来，把${relSlave.slaveName}紧紧抱在怀里，透过${his}的泪水疯狂地亲吻${him2}。你<span class="relationship">为他们主持婚礼</span>，神情庄重，他们紧紧相拥，彼此贴近。${slave.slaveName}越过${his} ${wife2}的肩膀面对你，${he}无声地用口型向你道谢。`);
			}
			r.push(`如果${slave.slaveName}对你有过疑虑，<span class="trust inc">这些疑虑已经消除了。</span>`);

			slave.trust += 10;
			slave.relationship += 1;
			relSlave.relationship += 1;

			App.Events.addParagraph(frag, r);
			return frag;

			function agrees() {
				const r = [];
				if (relSlave.voice !== 0) {
					r.push(
						`says,`,
						Spoken(relSlave, `"Okay!"`)
					);
				} else {
					r.push(`nods.`);
				}
				return r.join(" ");
			}
		}
	}
};

