App.Events.SEPlayerBirth = class SEPlayerBirth extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.labor === 1
		];
	}

	execute(node) {
		/** @type {boolean} */
		let playerDead;
		let PCDegree = 0;
		let pregTypeDecrement = WombReserveCount(V.PC, "incubator");
		let pregTypeDecrementNursery = WombReserveCount(V.PC, "incubator");
		let concubinePresent;
		let seed;

		let identicalChildGen; // TODO: remove me

		/* expand me with new variables to behave like slave birth */
		let badBirth;
		if (V.PC.counter.birthsTotal === 0) {
			badBirth = 30 + (V.PC.pregType * 4);
		} else {
			badBirth = 10;
		}
		let wounded = 0;
		const birthed = WombBirth(V.PC, 35);
		/** @type {number} count of live babies after birth */
		let curBabies = birthed.length;
		/** @type {number} currently not used - it's just for future improvements. */
		let stillBirth = V.PC.womb.length;


		let gender;
		if (curBabies === 1) {
			if (birthed[0].genetics.gender === "XX") {
				gender = "XX";
			} else {
				gender = "XY";
			}
		}

		/* Difference in code below:
		 * curBabies - count of live babies after birth
		 * V.PC.pregType = all babies in PC.
		 * I assume that dead fetuses do not count to reputation, etc., and PC manages to hide them. This mainly for future possibilities, or early birth triggers.
		 * PC will not support partial birth - even if she happens to be pregnant at different stages at once, undeveloped babies will be dead as result.
		 * stillBirth currently not used - it's just for future improvements. */
		V.PC.preg = 0;
		V.PC.pregKnown = 0;
		V.PC.labor = 0;
		V.PC.counter.birthsTotal += curBabies;

		/* setting the tallies for each type of child born */
		let others = 0;
		let self = 0;
		let citizens = 0;
		let oldMaster = 0;
		let arcOwner = 0;
		let clients = 0;
		let elite = 0;
		let lab = 0;
		let futaS = 0;
		let rapists = 0;
		let slavesLength = 0;
		let babies = [];
		for (const baby of birthed) {
			if (baby.fatherID === SID.GENERIC) {
				others++;
				babies.push("某个家伙");
			} else if (baby.fatherID === SID.PC) {
				self++;
				babies.push("你自己的");
			} else if (baby.fatherID === SID.CITIZEN) {
				citizens++;
				babies.push("一个弧形生态建筑公民");
			} else if (baby.fatherID === SID.FORMERMASTER) {
				oldMaster++;
				babies.push("你的主人");
			} else if (baby.fatherID === SID.ARCOWNER) {
				arcOwner++;
				babies.push("另一位弧形生态城所有者");
			} else if (baby.fatherID === SID.CLIENT) {
				clients++;
				babies.push("你的客户");
			} else if (baby.fatherID === SID.ELITE) {
				elite++;
				babies.push("社会精英");
			} else if (baby.fatherID === SID.LAB) {
				lab++;
				babies.push("designer");
			} else if (baby.fatherID === SID.FUTA) {
				futaS++;
				babies.push("一个跨性别姐妹");
			} else if (baby.fatherID === -SID.RAPIST) {
				rapists++;
				babies.push("a rapist");
			} else {
				const babyDaddy = getSlave(baby.fatherID);
				if (babyDaddy) {
					slavesLength++;
					babies.push(String(babyDaddy.slaveName));
					actX(babyDaddy, "PCChildrenFathered");
				} else {
					others++;
					babies.push("某个家伙");
				}
			}
		}
		const babiesReduced = removeDuplicates(babies);

		let r = new SpacedTextAccumulator(node);

		if ((elite > 0 || self > 0) && FutureSocieties.isActive('FSRestart')) { /* for simplicity's sake, not going to allow other embryos to be added during an elite pregnancy */
			r.push(`由于你身怀六甲，怀着`);
			if (elite + self >= 2) {
				r.push(`children`);
			} else {
				r.push(`a child`);
			}
			r.push(`作为社会精英的一员，你很快被带到了这座弧形建筑中最好的诊所。在短暂的镇静后，你醒来时发现自己的肚子不再隆起，里面的孩子已经不见了；除此之外，还有一张写明你下一位育种伴侣的便条，以及一份通知，称 ${cashFormat(50000)} 已经添加到你的账户中。社会精英们对新加入的成员感到 <span class="green">非常高兴</span>。你只是希望你能看到你的`);
			if (curBabies === 1) {
				r.push(`little`);
				if (gender === "XX") {
					r.push(`girl`);
				} else {
					r.push(`boy`);
				}
				r.push(`在他们带走之前`);
				if (gender === "XX") {
					r.push(`her`);
				} else {
					r.push(`him`);
				}
			} else {
				r.push(`婴儿，在他们把孩子们带走之前`);
			}
			r.push(`带离去接受培养成为`);
			if (curBabies > 1) {
				r.push(`正式成员`);
			} else {
				r.push(`一名正式成员`);
			}
			r.push(`未来世界的一部分。`);
			V.PC.counter.birthElite += elite;
			if (V.PC.ovaryAge >= 47 && V.playerAging === 2) {
				r.push(`你年纪太大了，不适合再要孩子；你感觉`);
				if (curBabies > 1) {
					r.push(`they`);
				} else {
					r.push(`this`);
				}
				r.push(`可能是你最后的机会。`);
				V.PC.preg = -2;
			}
			r.toParagraph();
		} else {
			r.push(`当你坐在桌前规划一天的事务时，<span class="lime">你的羊水破了，</span>彻底浸湿了你的下身和为你服务的奴隶。你`);
			if (V.PC.belly >= 60000) {
				r.push(`努力`);
			}
			r.push(`费力地撑起疲惫的身体，并通知 ${V.assistant.name} 该是时候了，于是开始前往`);
			if (V.masterSuite !== 0 && V.masterSuiteUpgradePregnancy === 1) {
				r.push(`${V.masterSuiteName}，因为你已经把它重新设计，以便容纳怀孕的奴隶。你应该能在那里既奢华又私密地分娩。`);
			} else if (V.clinic !== 0) {
				r.push(`${V.clinicName}；你所需要的一切分娩设施都可以在那里找到。虽然你不知道在那里能得到多少隐私。`);
			} else if (V.masterSuite !== 0) {
				r.push(`${V.masterSuiteName}，因为你希望在即将到来的分娩中尽可能舒适。你应该能在那里相对私密地分娩。`);
			} else {
				r.push(`你的床，因为你希望在即将到来的分娩中尽可能舒适。你应该能在那里完全私密地分娩。`);
			}
			r.toParagraph();
			const {
				His2, He2,
				his2, he2, him2
			} = getPronouns(S.Concubine ? S.Concubine : {pronoun: App.Data.Pronouns.Kind.plural}).appendSuffix("2");
			if (V.PC.belly < 100000) {
				if (S.Concubine) {
					concubinePresent = 1;
				}
				r.push(`在感觉像是经历了`);
				if (V.showInches === 2) {
					r.push(`mile`);
				} else {
					r.push(`kilometer`);
				}
				r.push(`终于，你摇摇晃晃地步入了目的地，发现`);
				if (S.Nurse) {
					const {he} = getPronouns(S.Nurse);
					r.push(`<span class="pink">${S.Nurse.slaveName}</span> 正在等待着你，${he} 需要一位能干的助产士来为你接生。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`将 ${his2} ${hasBothArms(S.Concubine) ? "arms" : "arm"} 包裹起来`);
						} else {
							r.push(`靠向`);
						}
						r.push(`从你背后靠近你，让你知道 ${he2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.BodyguardID !== 0) {
					const {he, his} = getPronouns(S.Bodyguard);
					r.push(`<span class="pink">${S.Bodyguard.slaveName}</span>正在等你。自从${he}意识到${he}一直在保护`);
					if (V.PC.pregType > 1) {
						r.push(`many,`);
					} else {
						r.push(`two,`);
					}
					r.push(`${he} 确保 ${his} 助产士的本领已经磨练得炉火纯青，以确保 ${he} 能够保护你和你尚未出生的 ${onlyPlural(V.PC.pregType, 'child', 'children')} 免受任何危险。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`将 ${his2} ${hasBothArms(S.Concubine) ? "arms" : "arm"} 包裹起来`);
						} else {
							r.push(`靠向`);
						}
						r.push(`从你背后靠近你，让你知道 ${he2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.HeadGirlID !== 0) {
					const {He, he} = getPronouns(S.HeadGirl);
					r.push(`<span class="pink">${S.HeadGirl.slaveName}</span>正在等你。${He}承诺会尽${he}所能来帮助你。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`将 ${his2} ${hasBothArms(S.Concubine) ? "arms" : "arm"} 包裹起来`);
						} else {
							r.push(`靠向`);
						}
						r.push(`从你背后靠近你，让你知道 ${he2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (concubinePresent === 1) {
					r.push(`<span class="pink">${S.Concubine.slaveName}</span> 正在等待着你。${He2} 相信，如果有什么的话，${he2} 至少能在你分娩时安慰你。`);
				} else {
					r.push(`它看起来相当空旷。至少 ${V.assistant.name} 知道你在哪里，以便出了任何差错。`);
				}
			} else {
				if (S.Concubine) {
					if (!canWalk(S.Concubine)) {
						concubinePresent = 2;
					} else {
						concubinePresent = 1;
					}
				}
				r.push(`你勉强走到走廊一半，就感觉到众多孩子中的第一个落到了产道口的位置。你试图继续往前走，但当它硬挤过你的骨盆、将其撑得更宽时，你被迫倒在了地上。幸运的是，顶层公寓里到处都是储藏室和壁橱，于是你拖着正在分娩的身体钻进了最近的一间。幸运的是，${V.assistant.name}悄悄地把`);
				if (S.Nurse) {
					const {he, him} = getPronouns(S.Nurse);
					r.push(`<span class="pink">${S.Nurse.slaveName}</span>交给你，随附${he}交付你的${(V.PC.pregType > 1) ? "children" : "child"}所需的一切。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>跟在${him}后面冲了进来，绕到你身后，然后`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`将 ${his2} ${hasAnyArms(S.Concubine) ? "arms" : "arm"} 包裹起来`);
						} else {
							r.push(`蹭着`);
						}
						r.push(`你的子宫收缩剧烈。${He2} 会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.BodyguardID !== 0) {
					const {He, he, his, him} = getPronouns(S.Bodyguard);
					r.push(`<span class="pink">${S.Bodyguard.slaveName}</span> 到你的位置。自 ${he} 发现 ${he} 不仅在保护你，也在保护你孕育的生命，${he} 就确保自己不断磨练 ${his} 助产士的本领，以确保 ${he} 能够保护你和你尚未出生的 ${(V.PC.pregType > 1) ? "children" : "child"} 免受任何危险。${He} 为在你需要时没能陪在身边而连连道歉 ${him} 最多；${he} 想确保一切都已为你的到来准备妥当。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>跟在${him}后面冲了进来，绕到你身后，然后`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`将 ${his2} ${hasAnyArms(S.Concubine) ? "arms" : "arm"} 包裹起来`);
						} else {
							r.push(`蹭着`);
						}
						r.push(`你的子宫收缩剧烈。${He2} 会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.HeadGirlID !== 0) {
					const {He, he, him} = getPronouns(S.HeadGirl);
					r.push(`<span class="pink">${S.HeadGirl.slaveName}</span> 到你的位置。${He} 承诺会尽 ${he} 所能帮助你。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>跟在${him}后面冲了进来，绕到你身后，然后`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`将 ${his2} ${hasAnyArms(S.Concubine) ? "arms" : "arm"} 包裹起来`);
						} else {
							r.push(`蹭着`);
						}
						r.push(`你的子宫收缩剧烈。${He2} 会在你分娩时陪在你身边安慰你。`);
					}
				} else if (concubinePresent === 1) {
					r.push(`<span class="pink">${S.Concubine.slaveName}</span> 到你的位置。 ${He2} believes, if anything, that ${he2} 至少能在你分娩时安慰你。`);
				} else {
					r.push(`你爬进的房间里有一台摄像机。至少 ${V.assistant.name} 知道你在哪里，以便出了任何差错。`);
				}
			}
			r.toParagraph();
			r.push(`你调整好姿势准备分娩，放松身体，直到你的身体催促你开始向下用力，把孩子推向这个世界。`);
			if (concubinePresent === 1) {
				r.push(`${S.Concubine.slaveName} 在你身旁安顿下来，一只手安抚着你因宫缩而痛苦不堪的腹部，另一只手`);
				if (V.PC.dick !== 0) {
					r.push(`抚摸着你逐渐变硬的阴茎。`);
				} else {
					r.push(`挑逗着你逐渐变硬的阴蒂。`);
				}
			}
			if (badBirth > random(1, 100)) { /* shits going wrong */
				if (S.Nurse) {
					const {he, his} = getPronouns(S.Nurse);
					r.push(`你不停地用力，可孩子就是不出来。`);
					if (concubinePresent === 1) {
						r.push(`${S.Concubine.slaveName}开始按摩你怀孕的腹部${canTalk(S.Concubine) ? ", 一边在你耳边低声说着鼓励的话" : ""}直到 ${S.Nurse.slaveName}赶走了 ${him2}，这样 ${he} 可以接手，把这个孩子从你身体里接出来。`);
					}
					r.push(`${S.Nurse.slaveName}对此早有准备，调整了你的姿势和节奏，不久便抱着你的 <span class="lime">new baby`);
					if (gender === "XX") {
						r.push(`girl`);
					} else {
						r.push(`boy`);
					}
					r.push(`</span> 在 ${his}的臂弯里。`);
					if (V.PC.pregType >= 8) {
						r.push(`但你远未结束；你紧绷隆起的腹部里还怀着另一个 ${num(V.PC.pregType - 1)} 婴儿。当下一个孩子开始向下移动时，你呻吟着；这会持续一阵子。如果 ${S.Nurse.slaveName} 不在这里，你和你的孩子们恐怕早已丧命。`);
					} else if (V.PC.pregType >= 4) {
						r.push(`但你远未结束；你紧绷如穹顶的腹部里还住着另外 ${num(V.PC.pregType - 1)} 个婴儿。当下一个孩子开始向下移动时，你呻吟着；你'll be at this for a while. 如果 ${S.Nurse.slaveName} 不在这里，你和你的孩子们恐怕早已丧命。`);
					} else if (V.PC.pregType === 3) {
						r.push(`但你还没结束；你肿胀的腹部里还住着另一对婴儿。当下一个孩子开始向下移动时，你呻吟着；如果 ${S.Nurse.slaveName} 不在这里，你和你的孩子们恐怕早已丧命。`);
					} else if (V.PC.pregType === 2) {
						r.push(`但你还没结束；你圆润的腹部里还住着另一个婴儿。当他们开始向下移动时，你呻吟着；如果 ${S.Nurse.slaveName} 不在这里，你和你的孩子们恐怕早已丧命。`);
					}
				} else if (V.BodyguardID !== 0) {
					const {he, his} = getPronouns(S.Bodyguard);
					r.push(`你不停地用力，可孩子就是不出来。`);
					if (concubinePresent === 1) {
						r.push(`${S.Concubine.slaveName} shifts to massaging your gravid middle${canTalk(S.Concubine) ? ", 一边在你耳边低声说着鼓励的话" : ""}. ${He2} 开始担心 ${his2} 的恋人虚弱地出现在 ${him2}. ${S.Bodyguard.slaveName} 快速拉住 ${him2} 从你身边退开，担心着最坏的情况。`);
					}
					r.push(`${S.Bodyguard.slaveName} 读到过这种可能性，想尽一切办法 ${he} 能够哄你的孩子出来。随着时间的推移， ${he} 注意到你的意识开始因疲惫而消退。担心你们的安危，并迫切想要救你， ${he} draws ${his} 将剑从鞘中拔出，双手因方才的一切而颤抖 ${he} 正准备采取行动。小心地， ${he} 切开你的下腹部，让你的宝宝-`);
					if (V.PC.pregType < 3) {
						r.push(`filled`);
					} else if (V.PC.pregType < 5) {
						r.push(`stuffed`);
					} else if (V.PC.pregType < 8) {
						r.push(`packed`);
					} else {
						r.push(`bursting`);
					}
					r.push(`子宫从切口处脱出。${his}竭尽全力，${he}切开你的子宫，把你的${onlyPlural(V.PC.pregType, 'child', 'children')}拉出来`);
					r.push(`从你身上，并切断脐带${(V.PC.pregType > 1) ? "s all at once" : ""}.`);
					r.toParagraph();
					r.push(`一段时间后，你在偏僻的手术室里醒来，腹部极度酸痛; you quickly realize you're no longer round with child. As you try to rise, ${S.Bodyguard.slaveName} stops you; ${he} 将你抱起，带你去恢复室，然后轻轻地将你放在温暖的床上，为你掖好被角，匆匆离开了房间。在你还没来得及呼喊之前， ${he}返回时携带`);
					if (curBabies === 1) {
						r.push(`<span class="lime">your baby`);
						if (gender === "XX") {
							r.push(`girl`);
						} else {
							r.push(`boy`);
						}
						r.push(`</span>`);
					} else if (curBabies < 6) {
						r.push(`<span class="lime">你的新生儿${pregNumberName(curBabies, 2)}</span>`);
					} else {
						r.push(`一个放着<span class="lime">你的新生儿${pregNumberName(curBabies, 2)}</span>的大摇篮`);
					}
					r.push(`在 ${his} 的臂弯中。`);
					wounded = 1;
				} else if (V.HeadGirlID !== 0) {
					const {he, his, him} = getPronouns(S.HeadGirl);
					r.push(`你不停地用力，可孩子就是不出来。`);
					if (concubinePresent === 1) {
						r.push(`${S.Concubine.slaveName} shifts to massaging your gravid middle${canTalk(S.Concubine) ? "，同时在你耳边低声说着鼓励的话" : ""}. ${He2} begins to worry as ${his2} lover weakens in front of ${him2}. ${S.HeadGirl.slaveName} quickly pulls ${him2} to`);
						if (hasBothLegs(S.Concubine)) {
							r.push(`${his2} feet`);
						} else {
							r.push(`upright`);
						}
						r.push(`并命令${him2}帮${him}把你抬到偏远的地方`);
						if (!canWalk(S.Concubine)) {
							r.push(`surgery; in ${his}冲向，${he}完全忘记了`);
							if (tooBigBreasts(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}的乳房将${him2}压在床上`);
							} else if (tooBigBelly(S.Concubine)) {
								r.push(`${S.Concubine.slaveName} 的怀孕使 ${him2} 无法动弹`);
							} else if (tooBigDick(S.Concubine)) {
								r.push(`${S.Concubine.slaveName} 那玩意儿那么大，根本走不了路`);
							} else if (tooBigButt(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}的屁股把${him2}按在了床上`);
							} else if (tooBigBalls(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}'的睾丸像巨大的锚一样`);
							} else if (tooFatSlave(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}太胖了，床现在成了${his2}的家`);
							} else {
								r.push(`${S.Concubine.slaveName}无法行走。`);
							}
						} else {
							r.push(`surgery.`);
						}
					} else {
						r.push(`${S.HeadGirl.slaveName} 注意到你的痛苦，把你抱到偏僻的手术室${(V.PC.pregType >= 8) ? ", a daunting task given your extreme gravidity" : ""}.`);
					}
					r.toParagraph();
					r.push(`一段时间后，你在恢复室里醒来${(concubinePresent > 0) ? `, ${S.Concubine.slaveName} beside you` : ""}, your stomach extremely sore; a quick glance at the prominent scar tells you everything you need to know. Seeing you're awake, ${S.HeadGirl.slaveName}引起了你的注意。在 ${his}手臂`);
					if (curBabies === 1) {
						r.push(`is <span class="lime">your baby`);
						if (gender === "XX") {
							r.push(`girl,</span>`);
						} else {
							r.push(`boy,</span>`);
						}
						if (S.HeadGirl.lactation > 0) {
							r.push(`开心地从${his}的乳房吸奶，`);
						}
					} else {
						r.push(`are <span class="lime">你的新生儿 ${pregNumberName(curBabies, 2)},</span>`);
						if (S.HeadGirl.lactation > 0) {
							r.push(`开心地从${his}的乳房吸奶，`);
						}
					}
					r.push(`活着，而且很好。`);
					wounded = 1;
				} else if (concubinePresent === 1) {
					r.push(`你不停地用力，可孩子就是不出来。`);
					if (canWalk(S.Concubine)) {
						r.push(`惊慌失措地， ${S.Concubine.slaveName} 把你带到偏远的手术室。`);
					} else {
						r.push(`你昏迷前记得的最后一件事是 ${S.Concubine.slaveName}'s惊恐的表情。`);
					}
					r.toParagraph();
					r.push(`过了一段时间，你在恢复室里醒来，腹部极度酸痛; a quick glance at the prominent scar tells you everything you need to know. A content sigh comes from beside you; ${S.Concubine.slaveName} 依偎在你身旁，一同打着盹`);
					if (curBabies === 1) {
						r.push(`<span class="lime">your baby`);
						if (gender === "XX") {
							r.push(`girl`);
						} else {
							r.push(`boy`);
						}
						r.push(`</span> in ${his2} arms.`);
						if (S.Concubine.lactation > 0) {
							r.push(`你的孩子成功弄出了一只 ${S.Concubine.slaveName}'的乳房，正急切地吮吸着那溢着奶水的乳头。`);
						}
					} else {
						r.push(`<span class="lime">your newborn ${pregNumberName(curBabies, 2)}</span> in ${his2} arms.`);
						if (S.Concubine.lactation > 0) {
							r.push(`你的孩子们设法解开了${S.Concubine.slaveName}的乳房，正急切地吮吸着它们那溢着奶水的乳头。`);
						}
					}
					if (!canWalk(S.Concubine)) {
						if (tooBigBreasts(S.Concubine)) {
							r.push(`你不知道${he2}是如何在${his2}的乳房阻止${him2}行走${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}的情况下把你带到这里来的，但你温柔地抚摸了那对乳房以示感谢。`);
						} else if (tooBigBelly(S.Concubine)) {
							r.push(`你不知道${he2}是如何在${he2}身孕如此沉重，${he2}不能行走${(V.PC.pregType >= 8) ? "，尤其是考虑到你的孕期如此沉重" : ""}的情况下把你带到这里来的，但你温柔地抚摸了那挺紧的乳峰以示感谢。`);
						} else if (tooBigDick(S.Concubine)) {
							r.push(`你不知道${he2}是如何在${his2}的阴茎阻止${him2}行走${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}的情况下把你带到这里来的，但你温柔地抚摸了那根肉棒以示感谢。`);
						} else if (tooBigButt(S.Concubine)) {
							r.push(`你不知道${he2}是如何在${his2}的屁股阻止${him2}行走${(V.PC.pregType >= 8) ? "，尤其是考虑到你的孕期如此沉重" : ""}的情况下把你带到这里来的，但你温柔地抚摸了那晃动的巨乳以示感谢。`);
						} else if (tooBigBalls(S.Concubine)) {
							r.push(`你不知道${he2}是如何在${his2}的睾丸阻止${him2}行走${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}的情况下把你带到这里来的，但你温柔地抚摸了那对乳房以示感谢。${He2}以一个颤抖和一大片湿痕作为回报，湿痕蔓延在${his2}的裆部。`);
						} else if (tooFatSlave(S.Concubine)) {
							r.push(`你不知道${he2}是如何在${he2}如此肥胖导致${he2}无法行走${(V.PC.pregType >= 8) ? "，尤其是考虑到你的孕期如此沉重" : ""}的情况下把你带到这里来的，但你给了${his2}柔软的躯体，作为感谢，轻轻爱抚。`);
						} else if (!hasAnyLegs(S.Concubine)) {
							r.push(`你不知道${he2}是如何在${he2}没有腿可以行走${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}的情况下把你带到这里来的，但你给了${his2}残肢，作为感谢，轻轻爱抚。`);
						} else {
							r.push(`你不知道${he2}是如何把你带到这里来的，因为${he2}无法走${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}，但无论如何你都心怀感激。`);
						}
					}
					wounded = 1;
				} else {
					r.push(`你不停地用力，可孩子就是不出来。<span class="red">Something is wrong,</span> 但你仍然坚持着。`);
					playerDead = true;
					V.temp.gameover = "分娩并发症";
					V.nextButton = "必须继续尝试！";
					V.nextLink = "Gameover";
					App.Utils.scheduleSidebarRefresh();
				}
			} else {
				if (S.Nurse) {
					r.push(`在${S.Nurse.slaveName}的指导下，分娩对你来说轻而易举。`);
					if (V.PC.pregType === 1) {
						if (concubinePresent === 1) {
							r.push(`或者，如果${S.Concubine.slaveName}没有在孩子降临人世的那一刻将你推向剧烈的高潮，事情本该如此。`);
							if (V.PC.balls >= 9) {
								r.push(`一次高潮导致了${S.Concubine.slaveName}，${S.Nurse.slaveName}，以及你的新生儿被精液喷洒。`);
							}
						}
						r.push(`${S.Nurse.slaveName}剪断脐带，把你孩子裹好，递给你 <span class="lime">你的新宝宝`);
						if (gender === "XX") {
							r.push(`女孩。</span>`);
						} else {
							r.push(`boy.</span>`);
						}
					} else {
						if (concubinePresent === 1) {
							r.push(`或者本来会是这样，如果 ${S.Concubine.slaveName} 没有在你第一个孩子降生之际把你推向强烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`一次高潮导致了${S.Concubine.slaveName}，${S.Nurse.slaveName}，以及你的新生儿被精液喷洒。`);
							}
							r.push(`但事情还没结束：你还没从高潮中缓过神来，下一个婴儿就滑进了你的产道`);
							if (V.PC.pregType >= 3) {
								r.push(`运河，后面紧跟着的是`);
								if (V.PC.pregType === 3) {
									r.push(`last,`);
								} else {
									r.push(`next,`);
								}
							} else {
								r.push(`canal`);
							}
							r.push(`并立即将你推回高潮的边缘。几分钟后，在${num(curBabies)}个孩子和${num(curBabies)}一阵阵强烈的高潮之后，你几乎失去了意识。${S.Concubine.slaveName}在你恢复意识时，滑到你身后依偎着你。`);
						} else {
							r.push(`随着一个孩子出生，你意识到`);
							if (V.PC.pregType >= 6) {
								r.push(`你还有${num(V.PC.pregType - 1)}更多要走。`);
							} else if (V.PC.pregType === 5) {
								r.push(`你紧绷圆隆的腹部里还怀着四个。`);
							} else if (V.PC.pregType === 4) {
								r.push(`你肿胀的腹部里还怀着三个。`);
							} else if (V.PC.pregType === 3) {
								r.push(`你肿胀的腹部里还怀着一对。`);
							} else if (V.PC.pregType === 2) {
								r.push(`你圆润的腹部里还怀着一个。`);
							}
							r.push(`你呻吟着，`);
							if (V.PC.pregType >= 3) {
								r.push(`下一个孩子开始它的`);
							} else {
								r.push(`他们开始`);
							}
							r.push(`下降；你会花上一阵子。有${S.Nurse.slaveName}在旁边，你一点也不担心。`);
						}
						r.push(`${S.Nurse.slaveName}剪断脐带，包好你的孩子，然后递给你<span class="lime">你的新${pregNumberName(curBabies, 2)}。</span>`);
					}
				} else if (V.BodyguardID !== 0) {
					const {his} = getPronouns(S.Bodyguard);
					r.push(`随着 ${S.Bodyguard.slaveName} 的守护，你感到足够安全，可以放松警惕，专注于生产。一旦你放松下来，你感觉到孩子开始沿着产道缓缓下降。不久之后，你顺利完成了生产，没有任何困难。`);
					if (V.PC.pregType === 1) {
						if (concubinePresent === 1) {
							r.push(`或者，如果 ${S.Concubine.slaveName} 没有在孩子降临人世的那一刻将你推向剧烈的高潮，事情就会是这样。`);
							if (V.PC.balls >= 9) {
								r.push(`一次高潮导致了 ${S.Concubine.slaveName},${S.Bodyguard.slaveName}，以及你的新生儿被精液喷洒。`);
							}
						}
						r.push(`${S.Bodyguard.slaveName}用${his}刀片剪断脐带，把<span class="lime">你的新生婴儿递给你`);
						if (gender === "XX") {
							r.push(`女孩。</span>`);
						} else {
							r.push(`boy.</span>`);
						}
					} else {
						if (concubinePresent === 1) {
							r.push(`或者，如果 ${S.Concubine.slaveName} 没有在孩子降临人世的那一刻将你推向剧烈的高潮，事情就会是这样。`);
							if (V.PC.balls >= 9) {
								r.push(`一次高潮导致了${S.Concubine.slaveName}，${S.Bodyguard.slaveName}，以及你的新生儿被精液喷洒。`);
							}
							r.push(`但事情还没结束；你还没从高潮中恢复过来，下一个婴儿就滑进了你的产道`);
							if (V.PC.pregType >= 3) {
								r.push(`运河，后面紧跟着的是`);
								if (V.PC.pregType === 3) {
									r.push(`last,`);
								} else {
									r.push(`next,`);
								}
							} else {
								r.push(`canal`);
							}
							r.push(`并立刻将你推回高潮的边缘。几分钟后，经历了${num(curBabies)}个孩子和${num(curBabies)}次强烈的高潮，让你几乎失去意识，几近恐慌 ${S.Bodyguard.slaveName}。${S.Concubine.slaveName}在你恢复意识时，滑到你身后依偎着你。`);
						} else {
							r.push(`随着一个孩子出生，你意识到`);
							if (V.PC.pregType >= 6) {
								r.push(`你还有${num(V.PC.pregType - 1)}更多要走。`);
							} else if (V.PC.pregType === 5) {
								r.push(`你紧绷圆隆的腹部里还怀着四个。`);
							} else if (V.PC.pregType === 4) {
								r.push(`你肿胀的腹部里还怀着三个。`);
							} else if (V.PC.pregType === 3) {
								r.push(`你肿胀的腹部里还怀着一对。`);
							} else if (V.PC.pregType === 2) {
								r.push(`你圆润的腹部里还怀着一个。`);
							}
							r.push(`你呻吟着，`);
							if (V.PC.pregType >= 3) {
								r.push(`下一个孩子开始它的`);
							} else {
								r.push(`他们开始`);
							}
							r.push(`下降；你将要经历一段时间。有${S.Bodyguard.slaveName}在身边，你感到完全安全。`);
						}
						r.push(`${S.Bodyguard.slaveName}用${his}刀片剪断脐带，把<span class="lime">你的新${pregNumberName(curBabies, 2)}递给你。</span>`);
					}
				} else if (V.HeadGirlID !== 0) {
					r.push(`随着 ${S.HeadGirl.slaveName} 一切所需都已备齐，等待着，分娩顺利进行，毫无波折。`);
					if (V.PC.pregType === 1) {
						if (concubinePresent === 1) {
							r.push(`或者，如果${S.Concubine.slaveName}没有在孩子降临人世的那一刻将你推向剧烈的高潮，事情本该如此。`);
							if (V.PC.balls >= 9) {
								r.push(`一次高潮导致了${S.Concubine.slaveName},${S.HeadGirl.slaveName}，以及你的新生儿被精液喷洒。`);
							}
						}
						r.push(`${S.HeadGirl.slaveName}剪断脐带，把你的孩子裹好，递给你<span class="lime">你的新婴儿`);
						if (gender === "XX") {
							r.push(`女孩。</span>`);
						} else {
							r.push(`boy.</span>`);
						}
					} else {
						if (concubinePresent === 1) {
							r.push(`或者本来会是这样，如果 ${S.Concubine.slaveName} 没有在你第一个孩子降生之际把你推向强烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`一次高潮导致了${S.Concubine.slaveName},${S.HeadGirl.slaveName}，以及你的新生儿被精液喷洒。`);
							}
							r.push(`但事情还没结束：你还没从高潮中缓过神来，下一个婴儿就滑进了你的产道`);
							if (V.PC.pregType >= 3) {
								r.push(`运河，后面紧跟着的是`);
								if (V.PC.pregType === 3) {
									r.push(`last,`);
								} else {
									r.push(`next,`);
								}
							} else {
								r.push(`canal`);
							}
							r.push(`并立即将你推回高潮的边缘。几分钟后，在${num(curBabies)}个孩子和${num(curBabies)}一阵阵强烈的高潮之后，你几乎失去了意识。${S.Concubine.slaveName}在你恢复意识时，滑到你身后依偎着你。`);
						} else {
							r.push(`随着一个孩子出生，你意识到`);
							if (V.PC.pregType >= 6) {
								r.push(`你还有${num(V.PC.pregType - 1)}更多要走。`);
							} else if (V.PC.pregType === 5) {
								r.push(`你紧绷圆隆的腹部里还怀着四个。`);
							} else if (V.PC.pregType === 4) {
								r.push(`你肿胀的腹部里还怀着三个。`);
							} else if (V.PC.pregType === 3) {
								r.push(`你肿胀的腹部里还怀着一对。`);
							} else if (V.PC.pregType === 2) {
								r.push(`你圆润的腹部里还怀着一个。`);
							}
							r.push(`你呻吟着，`);
							if (V.PC.pregType >= 3) {
								r.push(`下一个孩子开始它的`);
							} else {
								r.push(`他们开始`);
							}
							r.push(`下降；你得花些时间。有了${S.HeadGirl.slaveName}周围的一切，你知道都在掌控之中。`);
						}
						r.push(`${S.HeadGirl.slaveName}剪断脐带，包好你的孩子，然后递给你<span class="lime">你的新 ${pregNumberName(curBabies, 2)}.</span>`);
					}
				} else if (concubinePresent === 1) {
					r.push(`${S.Concubine.slaveName}一边安抚你的神经，一边驱使你达到高潮。效果相当不错，你的孩子伴随着一次特别强烈的高潮迅速降生。你伸手向下，把<span class="lime">你的新生婴儿拉向自己`);
					if (gender === "XX") {
						r.push(`girl`);
					} else {
						r.push(`boy`);
					}
					r.push(`</span>抱入你的怀中，而${S.Concubine.slaveName}则急切地用${his2}舌头"清洁"你的下身。`);
					if (V.PC.pregType > 1) {
						r.push(`${His2} 过度刺激你很快让 ${him2} 舔着第二个孩子露出的头顶。 ${He2} 勤勉地摆弄着你，直到你所有的孩子都出生，确保你彻底精疲力竭; 既是因为分娩，也是因为 ${his2} 的照料。`);
						if (canPenetrate(S.Concubine) && canImpreg(V.PC, S.Concubine)) {
							r.push(`${S.Concubine.slaveName}`);
							if (canSee(S.Concubine)) {
								r.push(`eyes`);
							} else {
								r.push(`faces`);
							}
							r.push(`你张开的阴户饥渴地张着，${his2}的勃起因期待而晃动。但你现在太累了，${he2}也看出来了。`);
						}
						r.push(`${He2}帮助你收集你的${onlyPlural(V.PC.pregType, 'child', 'children')}，`);
						if (S.Concubine.lactation > 0) {
							r.push(`${his2}和`);
						}
						r.push(`你的乳房，希望你能奖励 ${him2} 当你恢复时。`);
					}
				} else {
					r.push(`你不停地用力推，你的孩子慢慢从你的身体里向外移动。你用尽最后一丝力气向下使劲，终于把孩子从身体里解放出来。你喘着气，抱起<span class="lime">你的新生婴儿`);
					if (gender === "XX") {
						r.push(`girl`);
					} else {
						r.push(`boy`);
					}
					r.push(`</span>`);
					if (V.PC.pregType > 1) {
						r.push(`另一次宫缩将你的下一个孩子送入了产道。`);
					} else {
						r.push(`然后陷入了应得的休息之中。`);
					}
					if (V.PC.pregType >= 2) {
						r.push(`你挣扎着生出第二个`);
						if (V.PC.pregType >= 3) {
							r.push(`婴儿，心里很清楚第三个很快就会接着出生`);
							if (V.PC.pregType >= 4) {
								r.push(`然后是第四位`);
							}
						} else {
							r.push(`baby.`);
						}
						if (V.PC.pregType >= 5) {
							r.push(`你畏惧将要生下第五个的挑战 `);
							if (V.PC.pregType >= 6) {
								r.push(`一个，并为第六个忧心自己的健康`);
							} else {
								r.push(`one.`);
							}
						}
						if (V.PC.pregType >= 7) {
							r.push(`到那时你几乎已经神志不清`);
							if (V.PC.pregType >= 8) {
								r.push(`它来到最后${num(V.PC.pregType - 6)}; your efforts to push them out are falling flat. You're just too tired. With one final push, you feel the first crown then exit your ruined pussy; the second`);
								if (V.PC.pregType >= 9) {
									r.push(`剩下的也纷纷`);
								} else {
									r.push(`follows`);
								}
								r.push(`紧紧地，终于让你松了一口气。`);
							} else {
								r.push(`they are all born; you still look pregnant. It dawns on you as your cervix stretches wide; you forgot one.`);
							}
						}
						r.push(`你是`);
						if (V.PC.pregType >= 6) {
							r.push(`thoroughly`);
						}
						r.push(`当你把……生出来时，已经筋疲力尽 ${pregNumberName(curBabies, 2)},`);
						if (V.PC.pregType >= 8) {
							r.push(`甚至无法`);
						} else {
							r.push(`勉强能够`);
						}
						r.push(`把他们聚集到你的胸前。幸运的是，${V.assistant.name} 召来了几名忠心的奴隶协助你；你被人搀扶着回到床上，随后独自与你的孩子们建立联系。`);
					}
				}
			}

			r.toParagraph();
			if (!playerDead) {
				V.PC.counter.birthOther += others;
				V.PC.counter.birthSelf += self;
				V.PC.counter.birthCitizen += citizens;
				V.PC.counter.birthMaster += oldMaster;
				V.PC.counter.birthArcOwner += arcOwner;
				V.PC.counter.birthClient += clients;
				V.PC.counter.birthElite += elite;
				V.PC.counter.birthLab += lab;
				V.PC.counter.birthFutaSis += futaS;
				V.PC.counter.birthDegenerate += slavesLength;
				V.PC.counter.birthRape = (V.PC.counter.birthRape || 0) + rapists;
				V.PC.counter.birthFutaSis += futaS;

				if (curBabies === 1) {
					let p = 0;
					if (birthed[p].genetics.race === V.PC.origRace) {
						PCDegree++;
					}
					if (birthed[p].genetics.hColor === V.PC.hColor) {
						PCDegree++;
					}
					if (birthed[p].genetics.skin === V.PC.skin) {
						PCDegree++;
					}
					if (birthed[p].genetics.eyeColor === V.PC.eye.origColor) {
						PCDegree++;
					}

					r.push(`你那小小的`);
					if (gender === "XX") {
						r.push(`girl`);
					} else {
						r.push(`boy`);
					}
					if (V.PC.pregSource === SID.PC) {
						r.push(`长得和你一模一样，事实上，这种相似简直不可思议。既然`);
						if (gender === "XX") {
							r.push(`she`);
						} else {
							r.push(`he`);
						}
						r.push(`与你的基因完全相同,`);
						if (gender === "XX") {
							r.push(`she'll`);
						} else {
							r.push(`he'll`);
						}
						r.push(`在……时可能看起来和你几乎一模一样`);
						if (gender === "XX") {
							r.push(`she's`);
						} else {
							r.push(`he's`);
						}
						r.push(`你的年龄。`);
					} else if (PCDegree === 4) {
						r.push(`looks just like you;`);
						if (gender === "XX") {
							r.push(`she`);
						} else {
							r.push(`he`);
						}
						r.push(`很可能会长得与你本人极为相似。`);
					} else if (birthed[p].genetics.eyeColor === V.PC.eye.origColor) {
						r.push(`让你可爱的 ${V.PC.eye.origColor} 目光。`);
					} else if (PCDegree > 0) {
						r.push(`有几分像你，足以`);
						if (gender === "XX") {
							r.push(`she'll`);
						} else {
							r.push(`he'll`);
						}
						r.push(`能被辨认为你的。`);
					} else {
						r.push(`looks nothing like you; it's hard to believe`);
						if (gender === "XX") {
							r.push(`她是你的女儿`);
						} else {
							r.push(`他是你的儿子`);
						}
					}

					if (birthed[0].reserve === "incubator") {
						r.push(`<span class="pink">You set`);
						if (gender === "XX") {
							r.push(`her`);
						} else {
							r.push(`him`);
						}
						r.push(`aside for incubation.</span>`);
						if (tankSlaveCount() < V.incubator.capacity) {
							if (birthed[0].noticeData.child !== undefined) {
								// tank settings are supposed to be applied at birth, but ovum.noticeData.child is created at conception
								// the code block below re-applies it at birth
								/** @type {object} */
								const incubatorSetting = ("tankSetting" in birthed[0]) ? birthed[0].tankSetting : (birthed[0].noticeData.child.genes === "XX" ? V.incubator.femaleSetting : V.incubator.maleSetting);
								if (incubatorSetting.imprint === "terror") {
									birthed[0].noticeData.child.origin = "$He，他就在一台老旧的培养槽中被条件化，陷入无意识的恐惧。";
									birthed[0].noticeData.child.tankBaby = 2;
								} else if (incubatorSetting.imprint === "trust") {
									birthed[0].noticeData.child.origin = "$He，他就在一台老旧的培养槽中被条件化，形成信任的顺从。";
									birthed[0].noticeData.child.tankBaby = 1;
								} else {
									birthed[0].noticeData.child.origin = "$His，他的大脑一片空白。";
									applyMindbroken(birthed[0].noticeData.child, birthed[0].noticeData.child.intelligence);
									birthed[0].noticeData.child.tankBaby = 3;
								}

								App.Facilities.Incubator.newChild(birthed[0].noticeData.child, incubatorSetting);
							} else {
								App.Facilities.Incubator.newChild(generateChild(V.PC, birthed[0], true), birthed[0].tankSetting);
							}
						}
					} else if (birthed[0].reserve === "nursery") {
						r.push(`<span class="pink">You set`);
						if (gender === "XX") {
							r.push(`her`);
						} else {
							r.push(`him`);
						}
						r.push(`aside for incubation.</span>`);
						if (infantCount() < V.nurseryCribs) {
							App.Facilities.Nursery.newChild(generateChild(V.PC, birthed[0]));
						}
					}
					birthed.shift();
				} else if (curBabies > 1) {
					let firstChild = 1;
					for (let p = 0; p < curBabies; p++) {
						PCDegree = 0;
						if (birthed[0].genetics.race === V.PC.origRace) { // TODO: Fixme "0" is from TW; error?
							PCDegree++;
						}
						if (birthed[p].genetics.hColor === V.PC.hColor) {
							PCDegree++;
						}
						if (birthed[p].genetics.skin === V.PC.skin) {
							PCDegree++;
						}
						if (birthed[p].genetics.eyeColor === V.PC.eye.origColor) {
							PCDegree++;
						}

						if (firstChild === 1) {
							r.push(`你的第一个`);
							firstChild = 0;
						} else {
							r.push(`下一个`);
						}
						r.push(`little`);
						if (birthed[p].genetics.gender === "XX") {
							r.push(`girl`);
						} else {
							r.push(`boy`);
						}
						if (identicalChildGen === 1) { // TODO: fixme: completely unique variable. -_-
							r.push(`looks exactly like the previous; they're identical twins.`);
						} else if (V.PC.pregSource === SID.PC) {
							r.push(`看起来完全像`);
							if (p === 0) {
								r.push(`你，事实上，这种相似简直不可思议。既然`);
								if (birthed[p].genetics.gender === "XX") {
									r.push(`she`);
								} else {
									r.push(`he`);
								}
								r.push(`与你的基因完全相同,`);
								if (birthed[p].genetics.gender === "XX") {
									r.push(`she'll`);
								} else {
									r.push(`he'll`);
								}
								r.push(`在……时可能看起来和你几乎一模一样`);
								if (birthed[p].genetics.gender === "XX") {
									r.push(`she's`);
								} else {
									r.push(`he's`);
								}
								r.push(`你的年龄。`);
							} else {
								r.push(`you.`);
							}
							r.push(`你的每一个孩子都是这副模样; 有点难以把他们区分开来。`);
						} else if (PCDegree === 4) {
							r.push(`looks just like you;`);
							if (birthed[p].genetics.gender === "XX") {
								r.push(`she`);
							} else {
								r.push(`he`);
							}
							r.push(`很可能会长得与你本人极为相似。`);
						} else if (birthed[p].genetics.eyeColor === V.PC.eye.origColor) {
							r.push(`让你可爱的 ${V.PC.eye.origColor} 目光。`);
						} else if (PCDegree > 0) {
							r.push(`有几分像你，足以`);
							if (birthed[p].genetics.gender === "XX") {
								r.push(`she'll`);
							} else {
								r.push(`he'll`);
							}
							r.push(`能被辨认为你的。`);
						} else {
							r.push(`looks nothing like you; it's hard to believe`);
							if (birthed[p].genetics.gender === "XX") {
								r.push(`她是你的女儿`);
							} else {
								r.push(`他是你的儿子`);
							}
						}
						if (birthed[p].reserve === "incubator") {
							r.push(`<span class="pink">You set`);
							if (birthed[p].genetics.gender === "XX") {
								r.push(`her`);
							} else {
								r.push(`him`);
							}
							r.push(`aside for incubation.</span>`);
							if (tankSlaveCount() < V.incubator.capacity) {
								App.Facilities.Incubator.newChild(generateChild(V.PC, birthed[p], true), birthed[p].tankSetting);
							}
							birthed.splice(birthed[p], 1);
							p--;
							curBabies--;
						} else if (birthed[p].reserve === "nursery") {
							r.push(`<span class="pink">You set`);
							if (birthed[p].genetics.gender === "XX") {
								r.push(`her`);
							} else {
								r.push(`him`);
							}
							r.push(`被单独留下在顶层公寓里抚养。</span>`);
							if (infantCount() < V.nurseryCribs) {
								App.Facilities.Nursery.newChild(generateChild(V.PC, birthed[p]));
							}
							birthed.splice(birthed[p], 1);
							p--;
							curBabies--;
						}
					}

					r.push(`总的来说，你带来了一群健康的`);
					if (babiesReduced.length > 2) {
						for (let spb = 0; spb < babiesReduced.length; spb++) {
							if (spb < babiesReduced.length - 1) {
								r.push(`${babiesReduced[spb]},`);
							} else {
								r.push(`和${babiesReduced[spb]}'s`);
							}
						}
					} else if (babiesReduced.length > 1) {
						r.push(`${babiesReduced[0]} and ${babiesReduced[1]}'s`);
					} else {
						if (babiesReduced[0] !== "your own" && babiesReduced[0] !== "designer") {
							r.push(`${babiesReduced[0]}'s`);
						} else {
							r.push(babiesReduced[0]);
						}
					}
					r.push(`将婴儿带入世界。`);
				}


				if (V.PC.pregSource > 0 && curBabies > 0) {
					const pb = findFather(V.PC.pregSource);
					if (pb) {
						newRumor.birth(10);
						if (V.arcologies[0].FSRestartDecoration === 100 && V.eugenicsFullControl !== 1) {
							r.push(`消息在你的同侪中迅速传开，说你生下了`);
							if (curBabies > 1) {
								r.push(`低阶层婴儿`);
							} else {
								r.push(`一个低阶层的孩子`);
							}
							r.push(`<span class="red">彻底摧毁了你在精英阶层中的地位。</span>`);
							V.failedElite += 200;
						} else if (V.arcologies[0].FSChattelReligionistLaw === 1) {
							r.push(`有传言说先知生下了一个奴隶的 ${(curBabies > 1) ? "children" : "child"}.`);
							if (FutureSocieties.isActive('FSSupremacist')) {
								if (pb.race !== V.arcologies[0].FSSupremacistRace) {
									r.push(`传闻说你的孩子${curBabies > 1 ? `ren were` : ` was`} not ${V.arcologies[0].FSSupremacistRace}. 既然先知认为生下这样一个孩子是合适的，社会便将其视为一种征兆， <span class="red">拒绝${V.arcologies[0].FSSupremacistRace}的统治.</span>`);
									V.arcologies[0].FSSupremacist -= 120;
								}
							}
							if (FutureSocieties.isActive('FSSubjugationist')) {
								if (pb.race === V.arcologies[0].FSSubjugationistRace) {
									r.push(`此外，先知的子宫生下了${V.arcologies[0].FSSubjugationistRace} ${(curBabies > 1) ? "children" : "a child"}，这无疑是<span class="red">拒绝${V.arcologies[0].FSSubjugationistRace}奴役的征兆。</span>`);
									V.arcologies[0].FSSubjugationist -= 120;
								}
							}
						} else {
							r.push(`谣言传开，说你的孩子${curBabies > 1 ? `ren were` : ` was`} fathered by a slave, <span class="red">harming your lasting reputation.</span>`);
							if (FutureSocieties.isActive('FSSupremacist')) {
								if (pb.race !== V.arcologies[0].FSSupremacistRace) {
									r.push(`此外，有消息说你的孩子${curBabies > 1 ? `ren were` : ` was`} not ${V.arcologies[0].FSSupremacistRace}, <span class="red">进一步损害了你持久的名誉。</span>`);
								}
							}
							if (FutureSocieties.isActive('FSSubjugationist')) {
								if (pb.race === V.arcologies[0].FSSubjugationistRace) {
									r.push(`此外，还有一个恶毒的谣言，说你生下了 ${V.arcologies[0].FSSubjugationistRace} ${(curBabies > 1) ? "children" : "a child"}, <span class="red">毁掉了你长久以来的声誉。</span>`);
								}
							}
						}
					}
				}

				/* -------------------- Now curBabies counts live, birthed babies who haven't been placed in the incubator. */
				curBabies = birthed.length;

				if (curBabies > 0) {
					r.toParagraph();
					r.push(`现在你面临一个决定：该如何处置你的`);
					if (pregTypeDecrement > 0) {
						r.push(`remaining`);
					} else {
						r.push(`new`);
					}
					r.push(`${(curBabies > 1) ? "children" : "child"}。你实在太忙，没空继续`);
					if (curBabies > 1) {
						r.push(`them`);
					} else {
						r.push(`it`);
					}
					r.push(`你自己，但你可以<span class="orange">把他们送到寄宿学校抚养，直到他们成年后成为你的继承人。</span> 其他选项包括将他们送到<span class="orange">成为奴隶孤儿院里的奴隶，</span>送到<span class="orange">一所公民学校，</span>与弧塔的其他年轻人平等地一同抚养长大，或者送到<span class="orange">由私人抚养，</span>由专家照料和辅导。`);
					if (V.arcologies[0].FSRepopulationFocus > 40) {
						r.push(`当然，还有<span class="orange">繁育学校，</span>在那里你的`);
						if (curBabies === 1) {
							if (gender === "XX") {
								r.push(`女儿将被教导母性的喜悦，直到她大约`);
								if (V.minimumSlaveAge > V.fertilityAge) {
									r.push(`${V.minimumSlaveAge}`);
								} else {
									r.push(`${V.fertilityAge}`);
								}
								r.push(`岁时，她将怀上第一个孩子。`);
							} else {
								r.push(`儿子将被教导，他的职责是让每一个他看到的、肚子还没隆起的女奴怀孕。`);
							}
						} else {
							if (gender === "XX") {
								r.push(`女儿们会学习为人母的喜悦，直到她们大约`);
								if (V.minimumSlaveAge > V.fertilityAge) {
									r.push(`${V.minimumSlaveAge}`);
								} else {
									r.push(`${V.fertilityAge}`);
								}
								r.push(`岁，届时她们将首次被受孕。`);
								if (curBabies > 1) {
									r.push(`他们说多胎会在家族中遗传，所以你的女儿们应该会成长为相当能生育的繁育者。`);
								}
							} else {
								r.push(`儿子们会被教导：把每一个还没有显怀的奴隶女孩都肏到怀孕，是他们的责任。`);
							}
						}
					}
					if (V.policies.cash4Babies === 1) {
						seed = random(1, 10);
						r.push(`另外，由于<span class="orange">贩卖奴隶婴儿是合法的，</span>你的孩子应该值不少钱 ¤ 在拍卖会上。`);
					}
					if (((V.eliteFail > 0 || V.eugenicsFullControl > 0) && V.PC.pregSource === SID.PC) || V.PC.pregSource === SID.ELITE) {
						r.push(`社会精英应该期待<span class="orange">养育他们。</span>`);
					}
					if (V.PC.pregSource === SID.FUTA) {
						r.push(`扶她姐妹会很乐意<span class="orange">收留他们。</span>`);
					}

					r.toParagraph();

					App.UI.DOM.appendNewElement("p", node, `要选哪个？`);

					const choices = [
						new App.Events.Result(`寄宿学校`, boarding),
						new App.Events.Result(`奴隶孤儿院`, orphanage),
						new App.Events.Result(`公民学校`, citizenSchool),
						new App.Events.Result(`私人抚养`, privateSchool),
					];
					if (V.arcologies[0].FSRepopulationFocus > 40) {
						choices.push(new App.Events.Result(`繁育学校`, breeding));
					}
					if (V.policies.cash4Babies === 1) {
						choices.push(new App.Events.Result(`拍卖他们`, auction));
					}
					if (((V.eliteFail > 0 || V.eugenicsFullControl > 0) && V.PC.pregSource === SID.PC) || V.PC.pregSource === SID.ELITE) {
						choices.push(new App.Events.Result(`社会精英`, eliteRaise));
					}
					if (V.PC.pregSource === SID.FUTA) {
						choices.push(new App.Events.Result(`扶她姐妹`, futa));
					}

					App.Events.addResponses(node, choices);
				}

				if (V.PC.ovaryAge >= 47 && V.playerAging === 2) {
					// <br>
					r.push(`你年纪太大了，不适合再要孩子; 你感觉这可能是你的最后一次。`);
					V.PC.preg = -2;
				}

				if (wounded === 1) {
					r.push(`事情不太按计划发展，让你<span class="health dec">虚弱又受伤。</span> 你'你需要几周时间才能从这场磨难中恢复过来，重新站起来。`);
					healthDamage(V.PC, 40);
				}
				r.toParagraph();
			}/* closes gaveBirth*/
		}/* closes SE*/

		/* belly sag is a thing now, USE IT! */
		badBirth = 0;
		WombFlush(V.PC);
		if (V.PC.geneticQuirks.fertility + V.PC.geneticQuirks.hyperFertility >= 4) {
			V.PC.pregWeek = -2;
		} else if (V.PC.geneticQuirks.hyperFertility === 2) {
			V.PC.pregWeek = -3;
		} else {
			V.PC.pregWeek = -4;
		}
		V.PC.belly = getPregBellySize(V.PC);

		function boarding() {
			return "你决定把他们送走，由别人代替你抚养。";
		}

		function orphanage() {
			V.slaveOrphanageTotal += curBabies;
			return `你决定把他们送到奴隶孤儿院，培养成 ${V.minimumSlaveAge} and sold. Perhaps you'll even see them again, though you are unlikely to recognize them if you do.`;
		}

		function citizenSchool() {
			V.citizenOrphanageTotal += curBabies;
			return "你已决定把他们送进公民学校，培养成未来的公民。也许你还会再见到他们，但即使见到，你也很可能认不出来。";
		}

		function privateSchool() {
			V.privateOrphanageTotal += curBabies;
			return `你决定让他们被私下抚养。或许你甚至会再次见到他们，尽管你们之间不太可能有任何联系。至少你知道他们已经被妥善抚养。`;
		}

		function breeding() {
			V.breederOrphanageTotal += curBabies;
			return `你决定让他们被培养成合格的繁殖者。或许你甚至会再次见到他们，尽管以它们专为繁衍而改造的身体，你多半认不出它们。`;
		}

		function auction() {
			cashX((1000 * seed * curBabies), "babyTransfer");
			return `你将 ${(curBabies > 1) ? "children" : "child"}送去与其他尊贵的奴隶一起拍卖。你孩子的最高出价为<span class="yellowgreen">${cashFormat(1000 * seed * curBabies)}.</span>"`;
		}

		function eliteRaise() {
			const r = [];
			r.push(`你已决定将它们赠予社会精英阶层，培养成`);
			if (curBabies > 1) {
				r.push(`正式成员`);
			} else {
				r.push(`一名正式成员`);
			}
			r.push(`未来世界的一部分。`);
			return r.join(" ");
		}

		function futa() {
			return `你决定把她们送给扶她姐妹会抚养，让她们长大后加入其中。她们非常乐意承担你这份赠礼的全部费用——尤其是在她们已经回赠你一份礼物之后。`;
		}
	}
};
