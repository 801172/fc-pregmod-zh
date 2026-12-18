App.Events.REFIMasochist = class REFIMasochist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => App.Events.qualifiesForREFIeventSlave(s)
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "masochist"),
				s => (s.anus > 0 && canDoAnal(s)) || (s.vagina > 0 && canDoVaginal(s))
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {He2, he2, his2, him2} = getPronouns(subSlave).appendSuffix("2");
		const {title: master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");
		const subBelly = bellyAdjective(subSlave);
		const domBelly = bellyAdjective(eventSlave);


		if (canDoAnal(subSlave) && subSlave.anus > 0) {
			seX(subSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)){
				tryKnockMeUp(subSlave, 5, 1, V.PC);
			}
		} else {
			seX(subSlave, "vaginal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(subSlave, 5, 0, V.PC);
			}
		}

		let t = [];
		if (subSlave.belly >= 1500) {
			t.push(`你有`);
			t.push(contextualIntro(V.PC, subSlave, true));
			t.push(`躺在你的办公桌上，同时满足你自己的消遣和${his2}的受虐癖好。${He2}让${his2}的身体平贴在桌面上，但并未束缚，并被告知${he2}绝不能从桌面上起身，也不能将${his2}的身体向任一侧倾斜。随后你让${his2}数抽打的次数，并开始用一条皮革抽打${his2}的${subBelly}腹部`);
			if (subSlave.pregKnown === 1) {
				t.push(`使用器械时，小心不要对${his2}的怀孕造成任何持久伤害。`);
			} else {
				t.push("instrument.");
			}
			t.push(`不久之后，${he2}所承受的痛苦便超出了人体所能支撑而不产生不自主抽动的极限，于是你告诉${him2}，每当${he2}这样不自主地动一次，就把计数往回退一下。终于，${he2}完成了规定的击打次数，颤抖着、啜泣着躺倒，一遍又一遍地向你道谢，直到${he2}再次绷紧，在`);
			if (canDoAnal(subSlave) && subSlave.anus > 0) {
				t.push(`一种灼烧般的`);
				if (V.PC.dick) {
					t.push(`cock`);
				} else {
					t.push(`dildo`);
				}
				t.push(`拉伸 ${his2} 肛门括约肌。你并不温柔，粗暴的肛交结合 ${his2} 烧灼的皮肤在你拍打它时持续保持 ${his2} 高强度的疼痛。`);
			} else {
				t.push(`突然感到一阵`);
				if (V.PC.dick) {
					t.push(`cock`);
				} else {
					t.push(`dildo`);
				}
				t.push(`狠狠地撞击着${his2}的阴道。你并不温柔，粗暴的性交结合着${his2}被激怒的皮肤因你撞击它而产生的灼烧感，持续着${his2}的剧烈疼痛。`);
			}
			t.push(`你扼住${his2}脖子的手只会增添${his2}的快感。`);
		} else {
			t.push(`你有`);
			t.push(contextualIntro(V.PC, subSlave, true));
			t.push(`被按在你的书桌上时，你同时满足着自己的乐趣和${his2}的受虐倾向。${He2}让${his2}的身体平贴在桌面上，但并不加以束缚，并且已被告知${he2}绝不能从桌面上抬起。随后你让${him2}数着击打次数，开始抽打${his2}`);
			if (subSlave.butt <= 0) {
				t.push(`flat`);
			} else if (subSlave.butt <= 1) {
				t.push(`small`);
			} else if (subSlave.butt <= 2) {
				t.push(`round`);
			} else if (subSlave.butt <= 3) {
				t.push(`curvy`);
			} else if (subSlave.butt <= 4) {
				t.push(`huge`);
			} else if (subSlave.butt <= 5) {
				t.push(`enormous`);
			} else if (subSlave.butt <= 6) {
				t.push(`gigantic`);
			} else if (subSlave.butt <= 7) {
				t.push(`ridiculous`);
			} else if (subSlave.butt <= 10) {
				t.push(`immense`);
			} else if (subSlave.butt <= 14) {
				t.push(`inhuman`);
			} else if (subSlave.butt <= 20) {
				t.push(`absurdly massive`);
			}
			t.push(`不久之后，${he2}所承受的痛苦便超出了人体所能支撑而不产生不自主抽动的极限，于是你告诉${him2}，每当${he2}这样不自主地动一次，就把计数往回退一下。终于，${he2}完成了规定的击打次数，颤抖着、啜泣着躺倒，一遍又一遍地向你道谢，直到${he2}再次绷紧，在`);
			if (canDoAnal(subSlave) && subSlave.anus > 0) {
				t.push(`一种灼烧般的`);
				if (V.PC.dick) {
					t.push(`cock`);
				} else {
					t.push(`dildo`);
				}
				t.push(`拉伸 ${his2} 肛门括约肌。你并不温柔，粗暴的肛交结合 ${his2} 灼烧的臀部，当你拍打自己时`);
				if (subSlave.butt < 2) {
					t.push(`it`);
				} else {
					t.push(`them`);
				}
				t.push(`使${his2}保持高度疼痛。`);
			} else {
				t.push(`突然感到一阵`);
				if (V.PC.dick) {
					t.push(`cock`);
				} else {
					t.push(`dildo`);
				}
				t.push(`狠狠地插入到${his2}的阴道中。你并不温柔，粗暴的性爱结合着${his2}被火灼烧般的臀部，当你拍打自己时`);
				if (subSlave.butt < 2) {
					t.push(`it`);
				} else {
					t.push(`them`);
				}
				t.push(`使${his2}保持高度疼痛。`);
			}
		}
		t.push(`在你完成并${he2}后`);
		if (canMove(subSlave)) {
			t.push(`leaves`,);
		} else {
			t.push(`is taken away,`);
		}
		t.push(`wincing in agony`);
		if (subSlave.belly >= 1500) {
			t.push(`and short of breath`);
		}
		t.push(`但带着一种遥不可及的释放神情，你注意到`);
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
		t.push(`看来在你殴打……的时候，${he}从旁经过`);
		t.push(contextualIntro(eventSlave, subSlave));
		t.push(`and found the`);
		if (canSee(eventSlave)) {
			t.push(`sight`);
		} else {
			t.push(`sounds`);
		}
		t.push(`相当引人入胜。可以选择鼓励这种迷恋，或者暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`把${him}变成另一个疼痛妓女`, turn, virginityWarning()),
			new App.Events.Result(`暂时引导${him}远离疼痛执念`, steer),
		]);

		function virginityWarning() {
			if (canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			} else if (!canDoAnal(eventSlave) && canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			}
			return null;
		}

		function turn() {
			t = [];
			if (!canTalk(eventSlave)) {
				if (eventSlave.accent >= 3) {
					t.push(`由于${he}的${V.language}说得不够好，无法应付`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`对象且没有手，这需要漫长而令人沮丧的时间`);
					} else {
						t.push(`对象，${he}被迫做出令人愉悦的羞辱性手势`);
					}
					t.push(`传达${his}想被虐待的欲望。`);
				} else if (eventSlave.voice === 0) {
					t.push(`${He}'s`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`又哑又没有手，所以 ${him} 要花很长、很令人沮丧的时间才能表达出 ${he} 想要`);
					} else {
						t.push(`是哑巴，所以 ${he} 用手势询问`);
					}
					t.push(`你也要伤害${him}。`);
				} else {
					t.push(`${He} 无法形成`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`话语，而且没有手，所以${him}要花很长、令人沮丧的时间来传达${he}想要`);
					} else {
						t.push(`言语，所以${he}用手势来询问`);
					}
					t.push(`你也要伤害${him}。`);
				}
			} else {
				if (eventSlave.lips > 70) {
					t.push(`${He} 用${his}那专门吸屌的厚嘴唇问道，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					t.push(`${He} 透过${his}显眼的口部穿孔问道，`);
				} else {
					t.push(`${He} asks,`);
				}
				t.push(Spoken(eventSlave, `“${capFirstChar(master)}，你——你能伤害我吗？就像那样？”`));
			}
			t.push(`你让${him}说得更明确些，于是${he}又试了一次：`);
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he} 扭动着 ${himself} 挪到一个位置，好让 ${he} 能把 ${his} 截肢者的屁股轻轻拍在椅腿上。`);
			} else if (!canTalk(eventSlave)) {
				t.push(`${he} 转过身，开始粗暴地打 ${himself} 的屁股。`);
			} else {
				t.push(Spoken(eventSlave, `“请打我，${master}！”`));
			}
			t.push(`You shove ${him}`);
			if (eventSlave.belly >= 300000) {
				t.push(`over ${his} ${domBelly}`);
				if (eventSlave.bellyPreg >= 2000) {
					t.push(`pregnant`);
				}
				t.push(`belly,`);
			} else if (eventSlave.belly >= 1500) {
				t.push(`到${his} ${hasBothLegs(eventSlave) ? "knees" : "knee"}上，`);
			} else {
				t.push(`over the desk,`);
			}
			t.push(`你的手抚过${his}的屁股，那屁股因期待和恐惧而颤抖，你问${he}是否想让你打${him}。${He}几乎要控制不住${himself}了，因这种挑逗而颤抖，但还没等${he}回答，你就用另一只手打向${his}`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`caged dick.`);
			} else if (eventSlave.dick > 0) {
				t.push(`cockhead.`);
			} else if (eventSlave.vagina > -1 && canDoVaginal(eventSlave)) {
				t.push(`pussylips.`);
			} else if (eventSlave.belly >= 1500) {
				t.push(`distended middle.`);
			} else if (eventSlave.vagina > -1) {
				t.push(`贞操带嵌入${his}阴唇。`);
			} else if (eventSlave.scrotum > 1) {
				t.push(`testicles.`);
			} else {
				t.push(`smooth crotch.`);
			}
			t.push(`当${he}在痛苦中扭动时，你告诉${him}要习惯它。${He}现在是一个爱痛的 slut，无论有没有后悔。`);
			if (canDoAnal(eventSlave)) {
				if (eventSlave.anus === 0) {
					t.push(`${He} 尚未恢复，${he} 便感到更急迫的疼痛，来自`);
					if (V.PC.dick !== 0) {
						t.push(`你的 dick 暴虐地<span class="lime">夺取${his}的肛门处女膜，</span>`);
					} else {
						t.push(`一个巨大的 dildo <span class="lime"> 正在偷取 ${his} 的处女肛门，</span>`);
					}
					t.push(`接着是粗暴的肛交,`);
					eventSlave.anus = 1;
				} else {
					t.push(`${He} 还没有恢复，而 ${he} 已经感受到更紧迫的粗暴肛交带来的痛苦。`);
				}
				t.push(VCheck.Anal(eventSlave, 1));
			} else if (canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0) {
					t.push(`${He} 尚未恢复，${he} 便感到更急迫的疼痛，来自`);
					if (V.PC.dick !== 0) {
						t.push(`你的鸡巴粗暴地<span class="lime">夺走${him}的${his}童贞，</span>`);
					} else {
						t.push(`一个巨大的 dildo <span class="lime">偷走 ${his} 的童贞，</span>`);
					}
					t.push(`随后是粗暴的性爱，`);
					eventSlave.vagina = 1;
				} else {
					t.push(`${He} 尚未恢复，${he} 便感到更急迫的疼痛，来自`);
					if (V.PC.dick !== 0) {
						t.push(`your dick`);
					} else {
						t.push(`an enormous dildo`);
					}
					t.push(`撞击着${his}的子宫颈，`);
				}
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(`${He}尚未恢复，${he}就感到`);
				switch (eventSlave.mouthAccessory) {
					case "dildo gag":
					case "massive dildo gag":
						t.push(`在从 ${his} 喉咙中抽出 strapon gag 前的解脱感`);
						break;
					case "ball gag":
					case "bit gag":
					case "ring gag":
						t.push(`你在之前解开${his}的口塞`);
						break;
				}
				t.push(`以及那更加急迫的疼痛，来自`);
				if (V.PC.dick !== 0 && canPenetrateThroat(V.PC)) {
					t.push(`你的鸡巴尽可能深地捅进${his}的喉咙，`);
				} else {
					t.push(`一个巨大的假阴茎迫使 ${his} 张开嘴，并沿着 ${his} 的喉咙滑入，`);
				}
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			t.push(`然后叠加了粗暴的打屁股、夹乳头和`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`cock torment.`);
			} else if (eventSlave.dick > 0) {
				t.push(`dick abuse.`);
			} else if (eventSlave.vagina > -1 && canDoVaginal(eventSlave)) {
				t.push(`clit torture.`);
			} else if (eventSlave.belly >= 1500) {
				t.push(`stomach abuse.`);
			} else if (eventSlave.vagina > -1) {
				t.push(`chastity assault.`);
			} else if (eventSlave.scrotum > 1) {
				t.push(`ball crushing.`);
			} else {
				t.push(`urethral torment.`);
			}
			t.push(`<span class="devotion inc">${He}对你更加忠诚了，</span><span class="fetish gain">${he}开始从疼痛中获得快感。</span>`);
			eventSlave.devotion += 4;
			eventSlave.fetish = "masochist";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			return t;
		}

		function steer() {
			t = [];
			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在 ${he}能表达 ${his}对疼痛游戏的兴趣之前叫来 ${eventSlave.slaveName}，和`);
			if (canDoVaginal(eventSlave) || (eventSlave.dick > 0 && !(eventSlave.chastityPenis))) {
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
			t.push(`小心地让${his}的体验保持纯粹的愉悦。你会留意${him}，经过这次纠正，<span class="devotion inc">${he}会变得更加顺从你。</span>`);
			eventSlave.devotion += 4;

			return t;
		}
	}
};
