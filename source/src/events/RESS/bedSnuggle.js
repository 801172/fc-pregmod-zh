// cSpell:ignore frot

App.Events.RESSBedSnuggle = class RESSBedSnuggle extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => [Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(s.assignment),
				s => s.devotion > 50,
				s => s.trust > 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, woman, girl, himself
		} = getPronouns(eventSlave);
		const {say} = getEnunciation(eventSlave);
		const {hisA, girlA, womanA, loliA} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
		const belly = bellyAdjective(eventSlave);

		let womanTerm = "kid";
		if (eventSlave.physicalAge > 30) {
			womanTerm = woman;
		} else if (eventSlave.physicalAge > 18) {
			womanTerm = girl;
		} else if (eventSlave.physicalAge > 12) {
			womanTerm = "teen";
		}

		App.Events.drawEventArt(node, eventSlave, "no clothing");


		let r = [];
		r.push(`${capFirstChar(V.assistant.name)} 在清晨唤醒你，`);
		if (V.assistant.personality <= 0) {
			r.push(`${hisA} voice`);
		} else {
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${hisA} 怪物${girlA} 化身的妩媚嗓音`);
					break;
				case "shemale":
					r.push(`${hisA} 人妖化身甜腻的声音`);
					break;
				case "amazon":
					r.push(`${hisA} 亚马逊化身有力的声音`);
					break;
				case "businesswoman":
					r.push(`${hisA} 商务${womanA} 化身的自信嗓音`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`${hisA} 仙子化身可爱的声音`);
					break;
				case "schoolgirl":
					r.push(`${hisA} 学校${girlA} 化身的活泼嗓音`);
					break;
				case "loli":
				case "preggololi":
					r.push(`${hisA} ${loliA} 化身稚嫩的声音`);
					break;
				case "angel":
					r.push(`${hisA} 天使化身天籁般的声音`);
					break;
				case "cherub":
					r.push(`${hisA} 小天使化身欢快的声音`);
					break;
				case "incubus":
					r.push(`${hisA} 梦魔化身强势的声音`);
					break;
				case "succubus":
					r.push(`${hisA} 魅魔化身妩媚的声音`);
					break;
				case "imp":
					r.push(`${hisA} 小恶魔化身调皮的声音`);
					break;
				case "witch":
					r.push(`${hisA} 女巫化身狂妄的声音`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${hisA}化身断断续续的声音`);
					break;
				default:
					r.push(`${hisA} voice`);
			}
		}
		r.push(`轻轻呼唤你的名字。当你恢复意识时，你意识到有个重量压在你的`);
		if (V.PC.boobs >= 1400) {
			r.push(`除了你丰满的乳房外的胸部。`);
		} else {
			r.push("胸口。");
		}
		r.push(contextualIntro(V.PC, eventSlave, true, false, true));
		r.push(`已经依偎在你身边${his}睡觉了。${He}是赤裸的，你也是；在你的顶层公寓里，每个人都赤裸入睡。床单垂到你们的臀部，露出你们上半身的裸露肌肤。`);
		if (!hasAnyArms(eventSlave)) {
			r.push(`${He} 已经蠕动着钻入 ${his}`);
			if (isAmputee(eventSlave)) {
				r.push(`limbless`);
			} else {
				r.push(`armless`);
			}
			r.push(`躯干夹在你的手臂下，`);
		} else {
			r.push(`${He} 有一只手臂搭在你的`);
			if (V.PC.boobs >= 300) {
				r.push(`胸部，就在你乳房的下方，`);
			} else if (V.PC.title === 1) {
				r.push(`manly chest`);
			} else {
				r.push(`flat chest,`);
			}
		}
		r.push(`而且正把你的肩膀当枕头。你能感觉到${his}温热的气息拂过`);
		if (V.PC.boobs >= 300 || V.PC.title === 0) {
			r.push(`你那边的乳头，它在你的注视下缓慢变硬。`);
		} else {
			r.push(`你发达的胸肌。`);
		}
		if (eventSlave.boobs > 4000) {
			r.push(`${His}惊人的乳房位于你的肋骨两侧，其中一个是一个沉重的块状物在你的胸部，另一个则被困在${his}`);
		} else if (eventSlave.boobs > 1200) {
			r.push(`${His} 的大乳房在你之间形成一个温暖柔软的团块`);
		} else {
			r.push(`${His}柔软的胸部温暖地贴在你的肋部。`);
		}
		if (eventSlave.belly >= 10000) {
			r.push(r.pop() + `, beneath them, ${his} ${belly}`);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`pregnant`);
			}
			r.push(`belly rests`);
			if (V.PC.belly >= 1500) {
				r.push(`贴着你自己的孕肚，`);
			} else {
				r.push(`落在你平坦的腹部上，`);
			}
		}
		r.push(`而在更下方，还有另一处温暖的所在，${he}的`);
		if (!hasAnyLegs(eventSlave)) {
			r.push(`让 ${his} 无腿骨盆正靠在你的 ${eventSlave.height <= V.PC.height ? "hip" : "thigh"} 上。`);
		} else {
			r.push(`straddling your thigh.`);
		}
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`"${properTitle()}，" ${V.assistant.name} 再次喊道，"你`);
		if (V.assistant.personality <= 0) {
			r.push(`把这个时间设为起床闹钟。`);
		} else {
			r.push(`让我在这个时间叫醒你。`);
		}
		r.push(`你有个商务会议马上就要开始了。”你开始从${eventSlave.slaveName}身下滑出来，但${womanTerm}正以${his}的睡姿紧贴着你，随着你身体的暖意开始从${him}身边移开。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result("Make the meeting", meeting),
			new App.Events.Result("从你所在的地方呼叫", call),
			new App.Events.Result("Go back to sleep", sleep),
			new App.Events.Result("在床上度过一天", bed),
		]);

		function meeting() {
			r = [];

			let meetingBonus = Math.trunc(V.cash / 10000 * 1000);
			if (meetingBonus > 5000) {
				meetingBonus = 5000;
			} else if (meetingBonus < 1000) {
				meetingBonus = 1000;
			}
			r.push(`你做完这个动作，继续过你的一天。${He}钻进床上你身体躺过的温暖之处，这其实是${his}精神状态的极好迹象。这表明${his}的梦境心智对你的`);
			if (canSmell(eventSlave)) {
				r.push(`存在感，甚至气味。`);
			} else {
				r.push(`presence.`);
			}
			r.push(`你赶上了会议，安慰自己说，你并不缺乏机会去`);
			if (V.PC.dick !== 0) {
				r.push(`stick your dick in`);
			} else {
				r.push(`have sex with`);
			}
			r.push(`${eventSlave.slaveName}。这个商业机会结果 <span class="cash inc">相当有利可图；</span> 你很庆幸自己没有错过它。`);
			cashX(meetingBonus, "event", eventSlave);
			return r;
		}

		function call() {
			r = [];

			let meetingBonus = Math.trunc(V.cash / 10000) * 1000;
			if (meetingBonus > 5000) {
				meetingBonus = 5000;
			} else if (meetingBonus < 1000) {
				meetingBonus = 1000;
			}
			r.push(`你告诉${V.assistant.name}让你的商业联系人知道你将通过远程出席参加会议。安装在你上方的摄像头紧紧聚焦在你的脸上，看起来你正在放松，但隐藏了你身上披着一个赤裸的${womanTerm}的事实。会议时间足够长，你的对话者最终意识到有些事情不太对劲，尤其是当${he}醒来并开始昏昏欲睡地`);
			if (V.PC.dick !== 0) {
				r.push(`sucking your dick`);
				if (V.PC.vagina !== -1) {
					r.push(`and`);
				}
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			if (V.PC.vagina !== -1) {
				r.push(`eating you out`);
				seX(eventSlave, "oral", V.PC, "vaginal");
			}
			r.push(r.pop() + `，都在画面之外。他们<span class="reputation dec">略显恼火</span>，因为开会时做爱仍算是一种小失礼，但你<span class="cash inc">敲定了交易</span>，而${eventSlave.slaveName}<span class="devotion inc">非常高兴</span>你竟会重新安排自己的事务，腾出时间来`);
			if (V.PC.dick !== 0) {
				r.push(`${his} 的一次口交。`);
			} else {
				r.push(`与${him}口交。`);
			}

			cashX(meetingBonus, "event", eventSlave);
			repX(forceNeg(50), "event", eventSlave);
			eventSlave.devotion += 4;
			return r;
		}

		function sleep() {
			r = [];
			const frag = document.createDocumentFragment();
			let didAnal = false;
			let didVaginal = false;

			r.push(`你让${V.assistant.name}取消预约，在床伴沉睡的头顶落下一吻，然后自己也回到睡梦中，身旁依偎着温暖赤裸的${womanTerm}，带来无与伦比的舒适。${capFirstChar(V.assistant.name)}调低了房间温度，并吩咐另一名奴隶悄悄给你和${eventSlave.slaveName}盖上几条暖毯。几个小时后，当你终于醒来，效果奇妙无比。你窝在一小片温暖舒适的岛屿中，一个只属于你和你的奴隶的放松小宇宙。${He}比你醒得早，但为了不打扰你而一动不动。`);
			if (canSee(eventSlave)) {
				r.push(`从${his} ${App.Desc.eyesColor(eventSlave)}那慵懒满足的神情来看，当${he}对上你醒来的目光时，${he}并不介意等待。<span class="devotion inc">${He}在你睁开眼时就已经看着你的脸了。</span>`);
			} else {
				r.push(`从${his}脸上平静的神情来看，当${he}对上你醒来的目光时，${he}并不介意等待。<span class="devotion inc">${He}在你睁开眼时就已经看着你的脸，沉浸在你呼吸那舒缓的${canHear(eventSlave) ? "sounds" : "motions"}中。</span>`);
			}
			App.Events.addParagraph(frag, r);
			r = [];

			r.push(`既然你醒着，${he} 翻滚到 ${his} 脸上，然后再翻过去，让 ${his} 背对着`);
			if (eventSlave.butt > 5) {
				r.push(`massive ass`);
			} else if (eventSlave.butt > 2) {
				r.push(`healthy rear`);
			} else {
				r.push(`butt`);
			}
			r.push(`抵着你，确保在整个过程中将${his} ${eventSlave.nipples}的乳头拖拽在你身上。你接受了邀请，从后面搂住${him}，`);
			// PC height stuff here!
			if (eventSlave.height >= 185) {
				r.push(`你们的身体很契合，因为 ${he} 和你一样高。`);
			} else if (eventSlave.height >= 160) {
				r.push(`${his}的身体恰好嵌在你更宽大的身躯怀抱中。`);
			} else {
				r.push(`${his}娇小的身体完全嵌在你的怀抱里。`);
			}
			if (eventSlave.muscles > 30) {
				r.push(`${His} muscles`);
			} else {
				r.push(`${His} softness`);
			}
			r.push(`和暖意唤醒了你的欲望，而${he}感到`);
			if (V.PC.dick !== 0) {
				r.push(`你的坚硬的阴茎开始抵住`);
				if (!hasBothLegs(eventSlave)) {
					r.push(`${his}的会阴。${He}挪动着身体，让${himself}沿着它`);
					if (V.PC.vagina !== -1) {
						r.push(`沿着阴茎的轴心滑到阴户开始的地方`);
					} else {
						r.push("茎身的抚弄。");
					}
				} else {
					r.push(`${his}双腿之间的部位。${He}挪了挪身子，让你的阴茎滑进双腿之间，并伸手向下按摩龟头。`);
				}
			} else {
				r.push(`热量在${his}的臀部上积聚。`);
				if (!hasAnyArms(eventSlave)) {
					r.push(`${He}尽${his}所能磨蹭着你，因为${he}没有手，无法爱抚你。`);
				} else {
					r.push(`${He} 悄悄把手伸到 ${himself} 身后，抚摸你的私处，并开始轻柔地`);
					if (hasBothArms(eventSlave)) {
						r.push(`用另一个人自慰`);
					} else {
						r.push(`grind against you.`);
					}
				}
			}
			if (V.PC.dick !== 0) {
				if (eventSlave.vagina > 0 && eventSlave.anus > 0 && canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
					r.push(`${He} 开始沿着你的阴茎更向前、向后移动，使龟头先是顶住 ${his} 的肛门，随后向前滑动，依偎在 ${his} 的阴唇之间。面对 ${his} 无声的询问，你轻咬 ${his} 的耳朵，告诉 ${him} 这是 ${his} 的选择。${He} 转过 ${his} 的上半身，`);
					if (canSee(eventSlave)) {
						r.push(`惊讶地凝视着你`);
					} else {
						r.push(`好让你看到${his}的惊讶`);
					}
					r.push(`迟疑片刻，然后微笑着在你脸颊上轻啄一下。`);
					if ((eventSlave.fetish === "buttslut") && (eventSlave.fetishKnown === 1)) {
						r.push(`${He}将${himself}稍微提起来，然后缓慢地将${his}的肛门括约肌滑动到你的阴茎周围，直到你完全坐在${his}的屁股上。你们共享着充满爱意的肛交。`);
						didAnal = true;
					} else {
						r.push(`${He} 把 ${himself} 向上提起，让你的龟头最后挑逗性地顶了顶 ${his} 的臀部，然后翘起 ${his} 的臀部，将你的阴茎滑入 ${his} 湿透的阴道。你们做爱`);
						didVaginal = true;
					}
				} else if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
					r.push(`${He} 翘起 ${his} 的臀部，使你的阴茎紧贴着 ${his} 湿透的阴道。面对 ${his} 无声的询问，你轻咬 ${his} 的耳朵，告诉 ${him} 这是 ${his} 的选择。${He} 转过 ${his} 的上半身，`);
					if (canSee(eventSlave)) {
						r.push(`惊讶地凝视着你`);
					} else {
						r.push(`好让你看到${his}的惊讶`);
					}
					r.push(`迟疑片刻，然后微笑着在你脸颊上轻啄一下。`);
					if (eventSlave.fetish === "pregnancy" && eventSlave.fetishKnown === 1 && isFertile(eventSlave, !fertKnown(eventSlave)) && !isMenstruating(eventSlave)) {
						r.push(`${He}推着你，直到你完全插入到${his}的阴道里。${He}已经准备好受孕，需要你的孩子在${him}。你们开始做爱`);
					} else if (eventSlave.vagina > 2) {
						r.push(`${He}很容易将你的阴茎滑入${his}松弛的阴道。你们开始做爱`);
					} else {
						r.push(`${He}将${himself}稍微提起，然后温柔地将你的阴茎滑入${his}紧绷的阴道中。你们开始做爱。`);
					}
					didVaginal = true;
				} else if (eventSlave.anus > 0 && canDoAnal(eventSlave)) {
					r.push(`${He} 开始沿着你的阴茎更向前移动，使龟头顶住 ${his} 的肛门。面对 ${his} 无声的询问，你轻咬 ${his} 的耳朵，告诉 ${him} 这是 ${his} 的选择。${He} 转过 ${his} 的上半身，`);
					if (canSee(eventSlave)) {
						r.push(`惊讶地凝视着你`);
					} else {
						r.push(`好让你看到${his}的惊讶`);
					}
					r.push(`迟疑片刻，然后微笑着在你脸颊上轻啄一下。`);
					if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1) {
						r.push(`${He}将${himself}稍微提起来，然后缓慢地将${his}的肛门括约肌滑动到你的阴茎周围，直到你完全坐在${his}的屁股上。你们共享着充满爱意的肛交。`);
						didAnal = true;
					} else if (eventSlave.anus > 2) {
						r.push(`${He}将${himself}稍微提起来一点，然后轻松地将你的阴茎滑入到${his}松弛的直肠中。你们共享着充满爱意的肛交`);
						didAnal = true;
					} else {
						r.push(`${He} 决定不肛交，并且`);
						if (!hasBothLegs(eventSlave)) {
							r.push(`以摩擦满足 ${himself}`);
						} else {
							r.push(`${his}并拢大腿，好让你可以摩擦${him}。`);
						}
						r.push(`After making love`);
					}
				} else {
					r.push(`你`);
					if (!hasBothLegs(eventSlave)) {
						r.push(`grind against ${him}`);
					} else {
						r.push(`frot ${him}`);
					}
				}
			} else {
				r.push(`你绕到 ${him} 身后，用每只手照顾一个乳头，然后将注意力扩展到整个乳房上`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`它们完全僵硬。`);
				} else {
					r.push(`它们已经在你手指周围收紧。`);
				}
				r.push(`在共度温柔缠绵之后`);
			}
			r.push(`一段时间，直到你感觉到 ${he} 即将到达高潮。毫无警告地，你掀开被子的边缘，让一股凉风吹向 ${his} 的前面和`);
			if (eventSlave.dick > 0) {
				r.push(`正好在 ${his} 的阴茎上。`);
			} else {
				r.push(`across ${him}`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`hard`);
				} else {
					r.push(`engorged`);
				}
				r.push(`nipples.`);
			}
			r.push(`${He}因突然的过度刺激而喘息，然后非常强烈地达到高潮，向你扭动`);
			if (!canTalk(eventSlave)) {
				r.push(`与其说是惊呼，不如说是在喘息。`);
			} else {
				r.push(`并一遍又一遍地${say}着“哦”。`);
			}
			if (V.PC.dick !== 0) {
				r.push(`${He} 夹紧你的阴茎，`);
				if (V.PC.vagina !== -1) {
					r.push(`如此激烈，以至于你能感受到血液涌向你的阴道，`);
				}
			} else {
				r.push(`${He} 更用力地摩擦你的阴道，`);
			}
			r.push(`反过来让你高潮，然后翻身在你唇上印下一个全心全意的吻。`);
			eventSlave.devotion += 4;
			if (didAnal) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function bed() {
			r = [];
			let didAnal = false;
			let didVaginal = false;

			r.push(`如果你必须一直遵守规则，那在无政府自由意志主义天堂里当个富有的巨头又有什么意义？你让 ${V.assistant.name} 取消约会。然后，你叫醒你的床伴，并`);
			if (V.PC.dick !== 0) {
				r.push(`get a blowjob`);
				seX(eventSlave, "oral", V.PC, "penetrative");
				if (V.PC.vagina !== -1) {
					r.push(`并给予你的阴蒂一些关注`);
					seX(eventSlave, "oral", V.PC, "vaginal");
				}
			} else {
				r.push(`让${him}为你口交`);
				seX(eventSlave, "oral", V.PC, "vaginal");
			}
			r.push(`在床单下，你透过卧室的玻璃墙欣赏着绚丽刺眼的日出。当太阳升起，你已经`);
			if (V.PC.dick !== 0) {
				r.push(`把你的精液射${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`},`);
			} else {
				r.push(`climaxed twice,`);
			}
			r.push(`你再次把茫然的${girl}拉到身边，把床单盖在你们两人身上，打开墙屏，并问${him}有没有什么${he}想`);
			if (canSee(eventSlave)) {
				r.push(`watch.`);
			} else if (canHear(eventSlave)) {
				r.push(`listen to.`);
			} else {
				r.push(`put on.`);
			}
			r.push(`${He}难以置信地笑了笑，但在你鼓励${him}之后，${he}<span class="trust inc">找回了${his}自信</span>，并承认有一部关于奴隶生活的《自由都市》连续剧是${he}喜欢的。你放上它，和${him}一起看了三集。剧情极其乏味，但有很多露骨的性爱场面来增添趣味，而且所有女演员都相当养眼。${eventSlave.slaveName}全程舒适地依偎着你，`);
			if (canSee(eventSlave)) {
				r.push(`watching raptly`);
			} else if (canHear(eventSlave)) {
				r.push(`listening intently`);
			} else {
				r.push(`enjoying your company`);
			}
			r.push(`并${his}尽全力解释你错过的那些俗套透顶的剧情。你让人送来一顿饭，`);
			if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				r.push(`fuck ${him},`);
				didVaginal = true;
			} else if (eventSlave.anus > 0 && canDoAnal(eventSlave)) {
				r.push(`fuck ${his} butt,`);
				didAnal = true;
			} else {
				r.push(`fuck ${him},`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			r.push(`然后一起淋浴并小睡片刻。恢复精神后，你决定去体验生态建筑群的夜生活，并告诉${him}，${he}会陪你一起去。${He}兴奋地赶忙准备。美好的一天。`);
			eventSlave.trust += 4;
			if (didAnal) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			return r;
		}
	}
};
