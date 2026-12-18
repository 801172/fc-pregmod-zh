App.Events.RESSForbiddenMasturbation = class RESSForbiddenMasturbation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.rules.release.masturbation === 0,
				s => !App.Utils.hasNonassignmentSex(s),
				s => s.lusty > 0,
				s => s.devotion <= 95,
				s => s.trust >= -20,
				s => (s.chastityPenis !== 1 || s.dick === 0),
				hasAnyArms,
				hasAnyLegs,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const {hisA, himselfA, HisA} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
		const bellyAdj = bellyAdjective(eventSlave);
		const knees = hasBothLegs(eventSlave) ? "knees" : "knee";

		let offHand = "nothing";

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		if (V.assistant.personality > 0) {
			r.push(`来自${V.assistant.name}的警报，用${hisA}那悦耳动听的女人嗓音说道：“${properMaster()}，`, contextualIntro(V.PC, eventSlave, true), `正在手淫。哦，${he}在犯规，${properMaster()}！" ${HisA}的头像`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`挑逗地抚摸${hisA}的阴茎。`);
					break;
				case "shemale":
					r.push(`不安地移动，${hisA}的阴茎变得坚硬。`);
					break;
				case "amazon":
					r.push(`愤愤地来回踱步，${hisA}的骨制手镯叮当作响。`);
					break;
				case "businesswoman":
					r.push(`挑逗地舔着 ${hisA} 樱桃红的嘴唇。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`giggles uncontrollably.`);
					break;
				case "hypergoddess":
				case "goddess":
					r.push(`尽管${hisA}脸红了，还是不赞同地啧了一声。`);
					break;
				case "loli":
					r.push(`天真地凝视着这一幕。`);
					break;
				case "preggololi":
					r.push(`脸红着凝视这一幕，同时一只手抚摸着${hisA}的大肚子。`);
					break;
				case "angel":
					r.push(`遮住了${hisA}的脸，偶尔从${hisA}的手指间偷看。`);
					break;
				case "cherub":
					r.push(`正竭尽${hisA}所能移开视线，却不断回头瞥向这一幕。`);
					break;
				case "incubus":
					r.push(`正公开地对着这景象打手枪。`);
					break;
				case "succubus":
					r.push(`正抚摸着${himselfA}，这景象尽收眼底。`);
					break;
				case "imp":
					r.push(`在猛烈地抚摸 ${hisA}的 cunt 时悬停着。`);
					break;
				case "witch":
					r.push(`假装在读${hisA}的魔法书，但显然正从书页上方盯着看。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`几乎完美地模仿着${hisA}的动作。`);
					break;
				case "schoolgirl":
					r.push(`giggles nervously.`);
					break;
				default:
					r.push(`spins accusingly.`);
			}
		} else {
			r.push(`来自${V.assistant.name}的温和提醒：“${properMaster()}，`, contextualIntro(V.PC, eventSlave, true), `违反规则地进行自慰。"`);
		}
		r.push(`一段视频画面出现了。`);
		if (eventSlave.chastityVagina && eventSlave.chastityPenis === 1) {
			r.push(`在${his}的组合贞操装置中，${he}能做的只有狂暴的乳头-${eventSlave.nipples !== "fuckable" ? "rubbing" : "fisting"}`);
			if (hasBothArms(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`还有偷偷用手指探弄 ${his} 的肛门`);
				offHand = "anal";
			}
			r.push(r.pop() + `.`);
		} else if (eventSlave.chastityVagina && eventSlave.dick === 0) {
			r.push(`在${his}的贞操带中，${he}能做的只有狂暴的乳头-${eventSlave.nipples !== "fuckable" ? "rubbing" : "fisting"}`);
			if (hasBothArms(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`还有偷偷用手指探弄 ${his} 的肛门`);
				offHand = "anal";
			}
			r.push(r.pop() + `.`);
		} else if (eventSlave.chastityPenis === 1 && eventSlave.vagina === -1) {
			r.push(`在${his}的贞操笼中，${he}能做的只有狂暴的乳头-${eventSlave.nipples !== "fuckable" ? "rubbing" : "fisting"}`);
			if (hasBothArms(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`还有偷偷用手指探弄 ${his} 的肛门`);
				offHand = "anal";
			}
			r.push(r.pop() + `.`);
		} else if (eventSlave.dick > 0 && ((eventSlave.hormoneBalance >= 100) || (eventSlave.balls > 0 && eventSlave.ballType === "sterile") || (eventSlave.balls === 0))) {
			r.push(`由于 ${he} 阳痿`);
			if (eventSlave.balls === 0) {
				r.push(`由于${his}没有睾丸，`);
			} else if (eventSlave.ballType === "sterile") {
				r.push(`因为${his}那对无用的睾丸，`);
			} else {
				r.push(`from hormone treatment,`);
			}
			r.push(`${he}所能做的只是揉搓${his}柔软的鸡巴`);
			if (hasBothArms(eventSlave)) {
				if (canDoVaginal(eventSlave)) {
					r.push(`并偷偷地抚摸 ${his} 的阴道。`);
					offHand = "pussy";
				} else if (canDoAnal(eventSlave)) {
					r.push(`还有偷偷用手指探弄 ${his} 的肛门。`);
					offHand = "anal";
				} else {
					r.push(`并且一些${eventSlave.nipples !== "fuckable" ? `furious tweaking of ${his} nipples` : `furtive fingering of ${his} nipplecunts`}`);
					offHand = "nipples";
				}
			}
			r.push(r.pop() + `.`);
		} else if (!canAchieveErection(eventSlave) && eventSlave.dick > maxErectionSize(eventSlave)) {
			r.push(`由于${his}的阴茎需要大量的血液才能勃起，${he}正疯狂地按摩着这个半充血的怪物。`);
		} else if (!canAchieveErection(eventSlave) && eventSlave.dick > 0) {
			r.push(`由于 ${he} 硬不起来，${he} 只能揉搓 ${his} 软下来的阴茎`);
			if (hasBothArms(eventSlave)) {
				if (canDoVaginal(eventSlave)) {
					r.push(`并偷偷地抚摸 ${his} 的阴道。`);
					offHand = "pussy";
				} else if (canDoAnal(eventSlave)) {
					r.push(`还有偷偷用手指探弄 ${his} 的肛门。`);
					offHand = "anal";
				} else {
					r.push(`并且一些${eventSlave.nipples !== "fuckable" ? `furious tweaking of ${his} nipples` : `furtive fingering of ${his} nipplecunts`}`);
					offHand = "nipples";
				}
			}
			r.push(r.pop() + `.`);
		} else if (eventSlave.vagina === -1 && eventSlave.dick === 0) {
			r.push(`${He}拼命摩擦着${his}的会阴`);
			if (hasBothArms(eventSlave)) {
				if (canDoAnal(eventSlave)) {
					r.push(`一手拿着，另一手则按着${his}肛门，`);
					offHand = "anal";
				} else {
					r.push(`一只手，另一只手则是一个乳头，`);
					offHand = "nipples";
				}
			}
			r.push(`因为 ${he} 缺乏外生殖器。`);
		} else if (eventSlave.vagina === -1) {
			r.push(`${He} 正疯狂地自慰。`);
		} else if (eventSlave.clit >= 3) {
			r.push(`${He} 正疯狂地手淫 ${his} 的阴蒂阴茎。`);
		} else {
			r.push(`${He}正疯狂地擦亮${his}的珍珠。`);
		}
		r.push(`${He}选择在黑暗的角落里做这事，看起来${he}很匆忙；${he}显然知道这是被禁止的。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`${eventSlave.slaveName} 没听到你的`);
		if (canHear(eventSlave)) {
			r.push(`靠近直到你离得非常近。`);
		} else {
			r.push(`靠近，但很快意识到你的存在。`);
		}
		r.push(`${He}一惊，试图装出正常的样子。`);
		if (!canTalk(eventSlave)) {
			r.push(`${He} 紧张地打手势表示 ${he} 什么都没做。`);
		} else {
			r.push(Spoken(eventSlave, `我什么也没做，${(eventSlave.rudeTitle === 1) ? PoliteRudeTitle(eventSlave) : Master}！`), `${he} lies.`);
		}

		App.Events.addParagraph(node, r);
		const unknownOradvanceableFetish = eventSlave.fetishKnown !== 1 || eventSlave.fetishStrength <= 95;
		const responses = [new App.Events.Result(`让${him}赚取纾解`, relief)];
		if (eventSlave.fetish !== "cumslut" || unknownOradvanceableFetish) {
			responses.push(new App.Events.Result(`when ${he} sucks`, sucks));
		}
		if (eventSlave.fetish !== "boobs" || unknownOradvanceableFetish) {
			responses.push(new App.Events.Result(`during nipple play`, nipple));
		}
		if ((eventSlave.fetish !== "pregnancy" || unknownOradvanceableFetish) && eventSlave.belly >= 5000) {
			responses.push(new App.Events.Result(`一边抚摸 ${his} 的肚子`, belly));
		}
		if (canDoAnal(eventSlave) && eventSlave.fetish !== "buttslut" || unknownOradvanceableFetish) {
			responses.push(new App.Events.Result(`当 ${he} 被肛交时`, ass, (eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)));
		}
		if (eventSlave.fetish !== "humiliation" || unknownOradvanceableFetish) {
			responses.push(new App.Events.Result(`in public`, inPublic));
		}
		if (eventSlave.fetish !== "submissive" || unknownOradvanceableFetish) {
			responses.push(new App.Events.Result(`一边顺从地挨打屁股`, spanking));
		}
		if (eventSlave.fetish !== "masochist" || unknownOradvanceableFetish) {
			responses.push(new App.Events.Result(`while in pain`, pain));
		}

		if (responses.length > 1) {
			responses.splice(1, 0, new App.Events.Result(null, null, `Punish ${him}, but then let ${him} get off:`)); // Hack for providing a headline to certain responses
		}
		eventSlave.lusty = 0;
		App.Events.addResponses(node, responses);

		function relief() {
			r = [];

			r.push(`当你告诉${He}，${he}可以摸${himself}，只要${he}，${him}听说你不会因${him}违反规矩而惩罚${him}时，${He}大大松了一口气。`);
			if (eventSlave.belly >= 300000) {
				r.push(`俯身凑近${his} ${bellyAdj}的肚子`);
			} else {
				r.push(`穿上 ${his} ${knees}`);
			}
			r.push(`并为你口交。${He}做得还不错，一边还玩弄着${himself}。${He}已经学会了，只要${he}之后愿意吮吸阴茎，${he}就能逃脱违规的惩罚。${His}对你意志的抵抗<span class="devotion dec">增强了。</span>`);
			r.push(newRumor.weakness());
			eventSlave.devotion -= 5;
			seX(eventSlave, "oral", V.PC, "penetrative");
			return r;
		}

		function sucks() {
			r = [];
			if (V.PC.belly >= 10000) {
				if (eventSlave.belly >= 300000) {
					r.push(`你把${him}翻倒在${his} ${bellyAdj}上`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy,`);
					} else {
						r.push(`middle,`);
					}
					r.push(`尽力靠近${him}身边，`);
				} else if (eventSlave.belly >= 5000) {
					r.push(`你命令${him}在你身旁弯下腰，这样你的孕肚就不会那么妨碍你`);
				} else {
					r.push(`你向后靠，把${him}拉到你的膝盖上，置于你隆起的腹部下方`);
				}
			} else {
				if (eventSlave.belly >= 300000) {
					r.push(`你把${him}翻倒在${his} ${bellyAdj}上`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`middle`);
					}
				} else if (eventSlave.belly >= 5000) {
					r.push(`你张开双腿，让 ${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`bloated middle`);
					}
					r.push(`当你把${him}拉到你腿上时，房间`);
				} else {
					r.push(`你把${him}拉过来按在你的膝盖上`);
				}
			}
			r.push(`and spank ${his} ${eventSlave.skin} buttocks until they're warm to the touch. It's not a sexual punishment, it's too painful for that; by the end, ${eventSlave.slaveName} has cried ${himself} out and is limp in your hands. You pull ${him} up to face you and give ${him} your instructions: from now on, ${he} can come to you and ask to`);
			if (V.PC.dick !== 0 && V.PC.vagina !== -1) {
				r.push(`吹你并为你做阴蒂刺激，`);
			} else if (V.PC.dick !== 0) {
				r.push(`blow you,`);
			} else if (V.PC.vagina !== -1) {
				r.push(`并对你进行口交，`);
			}
			r.push(`并一边自慰一边让${he}做。${He}含着${his}的泪水点头，然后逃走了。不过一小时后，${he}找到了你，并请求`);
			if (V.PC.vagina !== -1) {
				r.push(`give you oral.`);
			} else {
				r.push(`suck your cock.`);
			}
			r.push(`当你装作无动于衷时，${he}卑微地哀求着。很快，${he}跪在${his} ${knees}上，带着羞耻微微哭泣，同时${he}疯狂地自慰。`);
			seX(eventSlave, "oral", V.PC, "penetrative", 5);
			if (eventSlave.fetish === "cumslut" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His} 享受`);
				if (V.PC.dick === 0) {
					r.push(`giving head`);
				} else {
					r.push(`sucking cock`);
				}
				r.push(`has increased.</span>`);
			} else if (eventSlave.fetish === "cumslut") {
				eventSlave.fetishKnown = 1;
				r.push(`<span class="fetish gain">${His} 享受`);
				if (V.PC.dick === 0) {
					r.push(`giving head`);
				} else {
					r.push(`sucking cock`);
				}
				r.push(`现在你已经看清了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetish = "cumslut";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				r.push(`在${he}意识到发生了什么之前，<span class="fetish gain">${he}已经因为想到`);
				if (V.PC.dick === 0) {
					r.push(`giving head.</span>`);
				} else {
					r.push(`sucking cock.</span>`);
				}
			}
			return r;
		}

		function nipple() {
			r = [];
			if (V.PC.belly >= 10000) {
				if (eventSlave.belly >= 300000) {
					r.push(`你把${him}翻倒在${his} ${bellyAdj}上`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy,`);
					} else {
						r.push(`middle,`);
					}
					r.push(`你尽力凑近${him}身旁，彻底地抚摸${him}，把${him}逼到快要高潮的痛苦边缘。就在${he}即将越过边缘的那一刻，刺激停止了，你把${him}翻过来，让${his}仰面躺着，将你沉重的孕身降到${his}的高度，开始玩弄${his}的乳头。`);
				} else if (eventSlave.belly >= 5000) {
					r.push(`你命令${him}在你身旁弯下腰，这样你的孕身就不会那么碍事，然后彻底地抚摸${him}，把${him}逼到快要高潮的痛苦边缘。就在${he}即将越过边缘的那一刻，刺激停止了，你把${him}拉直起身，开始玩弄${his}的乳头。`);
				} else {
					r.push(`你向后靠去，把${him}拉到膝上，置于你因怀孕而隆起的圆顶般腹部之下，仔细揉捏${him}，把${him}逼到痛苦难耐的高潮边缘。就在${he}即将越过边缘时，刺激停了下来，你把${him}拉直坐起，开始玩弄${his}的乳头。`);
				}
			} else {
				if (eventSlave.belly >= 300000) {
					r.push(`你把${him}翻倒在${his} ${bellyAdj}上`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`middle`);
					}
					r.push(`并仔细揉捏${him}，把${him}逼到痛苦难耐的高潮边缘。就在${he}即将越过边缘时，刺激停了下来，你把${him}拉进你的腿上，${his}的肚子将你的双腿撑开，然后开始玩弄${his}的乳头。`);
				} else if (eventSlave.belly >= 5000) {
					r.push(`你张开双腿，让 ${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`bloated middle`);
					}
					r.push(`你在房间里把${him}拉到你的腿上，仔细揉捏${him}，把${him}逼到痛苦难耐的高潮边缘。就在${he}即将越过边缘时，刺激停了下来，你把${him}拉进你的腿上，开始玩弄${his}的乳头。`);
				} else {
					r.push(`你把${him}拉下来按在你的膝上，仔细揉捏${him}，把${him}逼到痛苦难耐的高潮边缘。就在${he}即将越过边缘时，刺激停了下来，你把${him}拉进你的腿上，开始玩弄${his}的乳头。`);
				}
			}
			r.push(`${He}在禁欲的高潮中扭动并哭泣，因为乳头的刺激刚刚好足以让${him}保持高度的兴奋，却不给予任何缓解。你来回切换，直到${he}最终仅在乳头刺激下达到肌肉痉挛的高潮。`);
			seX(eventSlave, "mammary", V.PC, "penetrative");
			if (eventSlave.fetish === "boobs" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对乳房游戏的享受增加了。</span>`);
			} else if (eventSlave.fetish === "boobs") {
				eventSlave.fetishKnown = 1;
				r.push(`<span class="fetish gain">${His}对胸部游戏的享受现在对你来说是显而易见的。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetish = "boobs";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				r.push(`在${he}意识到发生了什么之前，<span class="fetish gain">${he}每次碰到${his}的胸部都会兴奋起来。</span>`);
			}
			return r;
		}

		function belly() {
			r= [];
			r.push(`你`);
			if (eventSlave.belly >= 300000) {
				r.push(`将${him}翻到${his}背上`);
			} else {
				r.push(`把${him}拉起来，坐到你腿上`);
			}
			r.push(`并抚摸 ${his} 的 ${bellyAdj}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnancy`);
			} else {
				r.push(`stomach`);
			}
			r.push(`彻底地，让${him}接近高潮的痛苦边缘。你感觉到${his}的腹部因${he}在你的抚慰下达到高潮而颤抖。你挑逗着${his}`);
			if (eventSlave.belly >= 10001) {
				r.push(`popped`);
			}
			r.push(`肚脐在 ${he} 从 ${his} 手淫结束后下到地面时`);
			if (eventSlave.fetish === "pregnancy" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对怀孕的享受增加了。</span>`);
			} else if (eventSlave.fetish === "pregnancy") {
				eventSlave.fetishKnown = 1;
				r.push(`<span class="fetish gain">${His}你现在已经清楚自己对怀孕的享受。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetish = "pregnancy";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				r.push(`在 ${he} 意识到发生什么之前，<span class="fetish gain">${he} 正在被激起`);
				if (eventSlave.pregKnown === 1) {
					r.push(`所有关于${his}怀孕的念头`);
				} else {
					r.push(`怀孕这个念头本身`);
				}
				r.push(r.pop() + `.</span>`);
			}
			return r;
		}

		function ass() {
			r= [];
			r.push(`你`);
			if (V.PC.belly >= 10000) {
				if (eventSlave.belly >= 300000) {
					r.push(`将${him}推倒在${his} ${bellyAdj}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy,`);
					} else {
						r.push(`middle,`);
					}
					r.push(`尽力靠近${him}身边，`);
				} else if (eventSlave.belly >= 5000) {
					r.push(`命令${him}在你身旁弯下腰，这样你的怀孕就不会那么妨碍你`);
				} else {
					r.push(`向后靠，把${him}拉到你的膝上，放在你隆起的腹部下方`);
				}
			} else {
				if (eventSlave.belly >= 300000) {
					r.push(`将${him}推倒在${his} ${bellyAdj}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`middle`);
					}
				} else if (eventSlave.belly >= 5000) {
					r.push(`张开双腿，给${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`bloated middle`);
					}
					r.push(`当你把${him}拉到你腿上时，房间`);
				} else {
					r.push(`把${him}拉下来按在你的膝上`);
				}
			}
			r.push(`and spank ${his} ${eventSlave.skin} buttocks until they're warm to the touch. It's not a sexual punishment, it's too painful for that; by the end, ${eventSlave.slaveName} has cried ${himself} out and is limp in your hands. You pull ${him} up to face you and give ${him} your instructions: from now on, ${he} 会来找你，求你对他施以粗暴的肛交 ${him}, and masturbate while ${he} takes`);
			if (V.PC.dick === 0) {
				r.push(`anal penetration.`);
			} else {
				r.push(`肉棒。`);
			}
			r.push(`${He} 流着 ${his} 的眼泪点了点头，然后逃走了。不过大约一小时后，${he} 找到了你，吞吞吐吐地请求你操 ${him} 的屁股。当你假装无动于衷时，${he} 向你献上 ${his} 的肛门，并卑微地乞求你插进去`);
			if (V.PC.dick === 0) {
				r.push(`a strap-on`);
			} else {
				r.push(`your cock`);
			}
			r.push(`上 ${his} 的屁股。很快，${he} 就四肢着地，带着混合的羞耻和肛门疼痛哭着，而 ${he} 则疯狂地自慰。`);
			r.push(VCheck.Anal(eventSlave, 5));
			if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对肛门的享受增加了。</span>`);
			} else if (eventSlave.fetish === "buttslut") {
				eventSlave.fetishKnown = 1;
				r.push(`<span class="fetish gain">${His}对肛交的享受现在对你来说已经很明显了。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetish = "buttslut";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				r.push(`在 ${he} 意识到发生什么之前，<span class="fetish gain">${he} 已经因为想到肛交而兴奋起来。</span>`);
			}
			return r;
		}

		function inPublic() {
			r= [];
			r.push(`你把${him}带出来`);
			if (App.Entity.facilities.club.established) {
				r.push(`到${App.Entity.facilities.club.nameCaps}`);
			} else {
				r.push(`onto the street`);
			}
			r.push(`and secure ${him} 直立着，一排振动器固定在各个 ${his} erogenous zones. There's a lot of them, and they're extremely powerful; when you test the setup, ${he} wriggles with the intensity of the stimulation, and is about to climax when you shut it down. Without telling ${him}, you slave the vibrators to a program originally designed for VIP security details. It uses the cameras scattered through the area to detect when passersby are looking at ${him}. The more eyes on ${him}, the stronger the vibrations.`);
			if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对羞辱的享受增加了。</span>`);
			} else if (eventSlave.fetish === "humiliation") {
				eventSlave.fetishKnown = 1;
				r.push(`<span class="fetish gain">${His}你现在已经清楚自己对羞辱的享受。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetish = "humiliation";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				r.push(`在${he}意识到发生了什么之前，<span class="fetish gain">${he}已经开始渴望受辱。</span>`);
			}
			return r;
		}

		function spanking() {
			r= [];
			r.push(`你告诉${him}，${he}挨打屁股的时候${he}可以让${himself}高潮，仅此而已：你没有让${him}献上${his}臀部，更没让${him}开始打屁股。${He}好一会儿都没弄明白，但没过多久${he}就卑微地乞求挨打，撅起${his}臀部，因兴奋和对疼痛的恐惧而颤抖。疼痛很快到来，手掌拍在皮肉上发出悦耳的脆响`);
			if (eventSlave.voice === 0) {
				r.push(`以及一声沙哑的闷哼，那是 ${he} 能发出的最大动静。`);
			} else {
				r.push(`以及一声痛苦的尖叫。`);
			}
			r.push(`${He} 激烈地自慰，但你是个经验丰富的打屁股高手，你反复地用足够的力度打 ${him}，以阻止其达到高潮。最终 ${he} 因为长时间的殴打而部分地射精，而不是尽管如此却没能射精。`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对顺从的享受增加了。</span>`);
			} else if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				eventSlave.fetishKnown = 1;
				r.push(`<span class="fetish gain">${His}你现在已经清楚自己对顺从的享受。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetish = "submissive";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				r.push(`在${he}意识到发生了什么之前，<span class="fetish gain">${he}开始将顺从于你与获得性高潮联系在一起。</span>`);
			}
			return r;
		}

		function pain() {
			r = [];
			r.push(`你命令 ${him} to`);
			if ((eventSlave.heels === 1 && shoeHeelCategory(eventSlave) === 0) || !canStand(eventSlave)) {
				r.push(`kneel`);
			} else if (shoeHeelCategory(eventSlave) > 1 || canMove(eventSlave)) {
				r.push(`teeter`);
			} else {
				r.push(`stand`);
			}
			if (hasBothArms(eventSlave)) {
				r.push(`with ${his} arms`);
			} else {
				r.push(`with ${his} arm`);
			}
			if (hasBothLegs(eventSlave)) {
				r.push(`在${his}头顶上方，${his}双腿张开着，`);
			} else {
				r.push(`在${his}头顶上方，${his}腿弯曲着，`);
			}
			r.push(`并告诉${him}，如果${he}移动或抵抗，${his}的惩罚将从头开始。`);
			if (eventSlave.chastityVagina || eventSlave.chastityPenis === 1) {
				if (offHand === "anal") {
					r.push(`${He} 正在触摸 ${his} 的乳头和屁股，所以你 flick 和折磨 ${his} 的乳头，并给 ${him} 一个严厉的打屁股。`);
				} else {
					r.push(`${He} 正在玩弄 ${his} 的乳头，所以你 flick 并折磨它们，享受 ${his} 的痛苦。`);
				}
			} else if (!canAchieveErection(eventSlave) && eventSlave.dick > 6) {
				r.push(`${He} 正在玩弄 ${his} 的巨大阴茎，所以你踢打并拍打这个肿胀的怪物，享受它抽搐的样子。`);
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				if (offHand === "anal") {
					r.push(`${He} 正在触摸 ${his} 软绵绵的阴茎和肛门，所以你抽打并折磨 ${his} 那个冒犯的阴茎，并给 ${him} 一顿严厉的鞭打。`);
				} else if (offHand === "pussy") {
					r.push(`${He} 正在触摸 ${his} 软弱的阴茎和阴道，所以你抽打并折磨 ${his} 令人反感的阴茎和阴唇。`);
				} else if (offHand === "nipples") {
					r.push(`${He} 正在玩弄 ${his} 软绵绵的阴茎和乳头，所以你抽打并折磨 ${his} 那个冒犯的阴茎，同时捏挤和扭动乳头。`);
				} else {
					r.push(`${He} 正在玩弄 ${his} 软弱的阴茎，所以你抽打并折磨 ${his} 无用的阴茎，享受 ${his} 的痛苦。`);
				}
			} else if (eventSlave.vagina === -1 && eventSlave.dick === 0) {
				if (offHand === "anal") {
					r.push(`${He}拼命地摩擦${his}的会阴和肛门，这是${he}剩下的最敏感部位，因此你反复拍打${him}的这部分，享受它痉挛的方式。`);
				} else if (offHand === "nipples") {
					r.push(`${He}拼命地摩擦${his}的会阴和乳头，这是${he}剩下的最敏感部位，因此你反复拍打${him}的这些部位，享受它们痉挛的方式。`);
				}
			} else if (eventSlave.vagina === -1 || eventSlave.clit >= 3) {
				r.push(`${He}在手淫，因此你强迫${him}变得${himself}坚硬作为惩罚，然后对${his}的冒犯成员进行一系列痛苦的拍打和轻拂。`);
			} else if (eventSlave.labia > 1) {
				r.push(`${His}丰满的阴唇泛着一层罪证般的水光，于是你拍打并弹弄它们，给${him}带来剧烈的痛苦。`);
			} else {
				r.push(`你朝${his}的阴阜狠狠扇了一连串耳光。`);
			}
			r.push(`你不得不重来了两次。到最后，${he}总算在所有这些刺激下高潮了，但${he}哭着，拼命保证未经你的允许绝不再碰${himself}。${His}对你的顺从<span class="devotion inc">增加了。</span>`);
			eventSlave.devotion += 4;
			if (eventSlave.fetish === "masochist" && eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength += 4;
				r.push(`<span class="fetish inc">${His}对疼痛的享受增加了。</span>`);
			} else if (eventSlave.fetish === "masochist") {
				eventSlave.fetishKnown = 1;
				r.push(`<span class="fetish gain">${His}你现在已经清楚自己对疼痛的享受。</span>`);
			} else if (random(1, 100) > 50) {
				eventSlave.fetish = "masochist";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 65;
				r.push(`还没等${he}反应过来，<span class="fetish gain">${he}一想到${his} ${getWrittenTitle(eventSlave)}殴打${him}就兴奋起来。</span>`);
			}
			return r;
		}
	}
};

