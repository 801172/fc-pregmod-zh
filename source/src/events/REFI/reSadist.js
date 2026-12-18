App.Events.REFISadist = class REFISadist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => App.Events.qualifiesForREFIeventSlave(s)
			],
			[ // and subslave
				s => App.Events.qualifiesForREFIsubSlave(s, "sadist"),
				hasAnyArms,
				s => canHear(s) || canSee(s)
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {He2, he2, his2, him2} = getPronouns(subSlave).appendSuffix("2");
		const {HeU, himU, girlU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
		const {title: master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		actX(subSlave, "penetrative");

		let t = [];
		t.push(`你在办公室里，看着`);
		t.push(contextualIntro(V.PC, subSlave, true));
		t.push(`用马鞭抽打另一名奴隶。这几乎已成为日常，因为如果${he2}不被允许找机会满足${his2}的施虐倾向，${he2}就可能会越界攻击你的其他奴隶。这名奴隶`);
		if (hasBothLegs(subSlave)) {
			t.push(`at ${his2} feet`);
		} else {
			t.push(`before ${him2}`);
		}
		t.push(`已经颤抖成一团，不过你已经给 ${subSlave.slaveName} 下了严格指示，不要在 ${girlU} 身上留下任何永久痕迹。这名奴隶此前不服管教，因此你决定让 ${subSlave.slaveName} 惩罚 ${himU}。${HeU} 畏缩了一下，因为 ${he2} 正慢慢把马鞭贴着 ${girlU} 的肩膀拖过，而你尽力掩饰那几乎要忍不住露出的浅笑。又用马鞭抽了大约一分钟后，你告诉 ${subSlave.slaveName} 这越来越无聊了，换个花样。${He2} 冲你露出邪恶的笑容，然后给了`);
		if (subSlave.dick > 0 && canAchieveErection(subSlave)) {
			t.push(`${his2} cock`);
		} else {
			t.push(`${he2} 穿戴的假阳具`);
		}
		t.push(`揉了几下，然后毫不客气地把它塞进${his2}受害者的屁眼。这一次你无法掩饰笑容，因为可怜的${girlU}发出一声尖叫，而门口的一声轻响引起了你的注意。令你惊讶的是，你看到`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`在你办公室门口。你把 ${him} 叫了进来。`);

		App.Events.addParagraph(node, t);
		t = [];
		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if ((eventSlave.dick > 0) && (eventSlave.chastityPenis === 1)) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.hormoneBalance >= 100)) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.balls === 0)) {
			t.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，但${he}的${his}疲软器官上仍挂着一串前液。`);
		} else if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎挺立着，像一根桅杆。`);
			} else if (eventSlave.dick > 2) {
				t.push(`${he}正表现出令人印象深刻的勃起。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 小小的阴茎坚硬如石。`);
			}
		} else if (eventSlave.dick > 7) {
			t.push(`${he}有一串前列腺液从${his}勃起的阴茎上流下。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${he}有一串前列腺液从${his}疲软的阴茎上流下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显充血。`);
		} else if (eventSlave.vagina > -1) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${his}的阴唇上泛着光泽。`);
		} else if (eventSlave.balls > 0) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`从${his}毫无特征的裆部流出一股明显的预精液。`);
		} else {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${him}周围弥漫着明显的情欲气息。`);
		}
		t.push(`看来 ${he} 经过时`);
		t.push(contextualIntro(eventSlave, subSlave));
		t.push(`正在殴打 ${girlU}，并发现了`);
		if (canSee(eventSlave)) {
			t.push(`sight`);
		} else {
			t.push(`sounds`);
		}
		t.push(`相当引人入胜。可以选择鼓励这种迷恋，或者暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}体会施加痛苦有多愉快`, turn),
			new App.Events.Result(`暂时引导${him}摆脱对施加痛苦的执念`, steer),
		]);

		function turn() {
			t = [];
			if (!canTalk(eventSlave)) {
				if (eventSlave.accent >= 3) {
					t.push(`由于${he}的${V.language}说得不够好，无法应付`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`对象且没有手，这需要漫长而令人沮丧的时间`);
					} else {
						t.push(`对象，${he}被迫使用手势`);
					}
					t.push(`表达${his}想要虐待某人的欲望。`);
				} else if (eventSlave.voice === 0) {
					t.push(`${He}'s`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`又哑又没有手，所以 ${him} 要花很长、很令人沮丧的时间才能表达出 ${he} 想要`);
					} else {
						t.push(`是哑巴，所以 ${he} 用手势询问`);
					}
					t.push(`也伤害到某人。`);
				} else {
					t.push(`${He} 无法形成`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`话语，而且没有手，所以${him}要花很长、令人沮丧的时间来传达${he}想要`);
					} else {
						t.push(`言语，所以${he}用手势来询问`);
					}
					t.push(`也伤害到某人。`);
				}
			} else {
				if (eventSlave.lips > 70) {
					t.push(`${He} 用${his}那专门吸屌的厚嘴唇问道，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					t.push(`${He} 透过${his}显眼的口部穿孔问道，`);
				} else {
					t.push(`${He} asks,`);
				}
				t.push(Spoken(eventSlave, `“${capFirstChar(master)}，我——我能伤害别人吗？就像那样？”`));
			}
			t.push(`你让${him}说得更明确些，于是${he}又试了一次：`);
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he} 扭动着 ${himself} 挪到一个位置，好让 ${he} 能把 ${his} 截肢者的屁股轻轻拍在椅腿上。`);
			} else if (!canTalk(eventSlave)) {
				t.push(`${he} 转过身，开始粗暴地打 ${himself} 的屁股。`);
			} else {
				t.push(Spoken(eventSlave, `"Please let me beat someone, ${master}!"`));
			}
			t.push(`你叫来另一名奴隶，让 ${himU} 跪在地上，屁股撅起。然后你把一条皮制九尾鞭递给 ${him}，告诉 ${him} 赶紧动手，否则 ${he} 就会取代另一名奴隶的位置。你注意到 ${his} 脸上的悔意，便告诉 ${him} 要习惯这一切。${his} 的职责之一如今就是制造痛苦，不管是否心有不忍。`);

			if (!hasAnyArms(eventSlave)) {
				t.push(`当唯一的握持方式是用嘴咬住时，使用细枝鞭实在很别扭，因此 ${him} 试了好几次，${he} 才逼出奴隶第一声痛苦的抽气。${He} 很快就掌握了窍门，让 ${girlU} 一声接一声地倒吸凉气，直到 ${he} 终于结结实实地抽下一鞭，打得 ${his} 玩具流出血来，并发出一声痛苦的尖叫。${He} 失去了 ${his} 对鞭柄的握持，再也忍不住那`);
				if (canTalk(eventSlave)) {
					t.push(`malicious laugh`);
				} else {
					t.push(`silent laugh`);
				}
				t.push(`显露出${his}施虐的一面。`);
			} else {
				t.push(`${him} 挥了好几下，才逼出奴隶第一声痛苦的抽气，但 ${he} 一旦做到，就好像 ${he} 在 ${his} 的整个一生中都在做这种事。一声接一声的抽气从扭动着的 ${girlU} 身上逸出，直到 ${he} 抽出一记真正精妙的鞭打，打得 ${his} 玩具流出血来，并发出一声痛苦的尖叫。`);
				if (canTalk(eventSlave)) {
					t.push(`Malicious laughter`);
				} else {
					t.push(`Silent laughter`);
				}
				t.push(`开始从${his}唇间逸出，与此同时${he}被正式引见给${him}内心的施虐狂。`);
			}
			t.push(`<span class="devotion inc">${He}对你更加忠诚了，</span>而<span class="fetish gain">${he}开始从施加痛苦中获得快感。</span>`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "sadist";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function steer() {
			t = [];
			t.push(`好奴隶会根据主人的 whims 而不是他们愚蠢的倾向而感到兴奋。你在 ${eventSlave.slaveName} 被叫来之前就叫 ${he} 说话，表达 ${his} 对施加痛苦的兴趣，`);
			if (canDoVaginal(eventSlave) || (eventSlave.dick > 0 && eventSlave.chastityPenis === 0)) {
				t.push(`and let ${him} masturbate while`);
				if (V.PC.dick === 0) {
					t.push(`eating you out,`);
					seX(eventSlave, "oral", V.PC, "vaginal");
				} else {
					t.push(`sucking you off,`);
					seX(eventSlave, "oral", V.PC, "penetrative");
				}
			} else {
				t.push(`和 ${him} 一起玩直到 ${he} 达到高潮`);
				if (V.PC.dick === 0) {
					t.push(`舔弄着你，同时`);
					seX(eventSlave, "oral", V.PC, "vaginal");
				} else {
					t.push(`一边为你口交，一边`);
					seX(eventSlave, "oral", V.PC, "penetrative");
				}
			}
			t.push(`小心确保${he}只会带来快感。你会留意${him}，经过这次纠正，<span class="devotion inc">${he}会对你更加顺从。</span>`);
			eventSlave.devotion += 4;
			return t;
		}
	}
};
