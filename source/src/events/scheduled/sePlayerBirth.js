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
				babies.push("some guy");
			} else if (baby.fatherID === SID.PC) {
				self++;
				babies.push("your own");
			} else if (baby.fatherID === SID.CITIZEN) {
				citizens++;
				babies.push("an arcology citizen");
			} else if (baby.fatherID === SID.FORMERMASTER) {
				oldMaster++;
				babies.push("your Master");
			} else if (baby.fatherID === SID.ARCOWNER) {
				arcOwner++;
				babies.push("another arcology owner");
			} else if (baby.fatherID === SID.CLIENT) {
				clients++;
				babies.push("your client");
			} else if (baby.fatherID === SID.ELITE) {
				elite++;
				babies.push("the Societal Elite");
			} else if (baby.fatherID === SID.LAB) {
				lab++;
				babies.push("designer");
			} else if (baby.fatherID === SID.FUTA) {
				futaS++;
				babies.push("a Futanari Sister");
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
					babies.push("some guy");
				}
			}
		}
		const babiesReduced = removeDuplicates(babies);

		let r = new SpacedTextAccumulator(node);

		if ((elite > 0 || self > 0) && FutureSocieties.isActive('FSRestart')) { /* for simplicity's sake, not going to allow other embryos to be added during an elite pregnancy */
			r.push(`Since you are heavily pregnant with`);
			if (elite + self >= 2) {
				r.push(`children`);
			} else {
				r.push(`a child`);
			}
			r.push(`of the Societal Elite, you are quickly taken to the finest clinic the arcology has to offer. After a quick sedation, you awake to find your belly no longer round with child; 除此之外，还有一张写明你下一位育种伴侣的便条，以及一份通知，称 ${cashFormat(50000)} has been added to your account. The Societal Elite are <span class="green">very pleased</span> at their new addition to the ranks. You just wish you could have seen your`);
			if (curBabies === 1) {
				r.push(`little`);
				if (gender === "XX") {
					r.push(`girl`);
				} else {
					r.push(`boy`);
				}
				r.push(`before they took`);
				if (gender === "XX") {
					r.push(`her`);
				} else {
					r.push(`him`);
				}
			} else {
				r.push(`babies before they took them`);
			}
			r.push(`away to be raised into`);
			if (curBabies > 1) {
				r.push(`proper members`);
			} else {
				r.push(`a proper member`);
			}
			r.push(`of the future world.`);
			V.PC.counter.birthElite += elite;
			if (V.PC.ovaryAge >= 47 && V.playerAging === 2) {
				r.push(`你年纪太大了，不适合再要孩子; you feel like`);
				if (curBabies > 1) {
					r.push(`they`);
				} else {
					r.push(`this`);
				}
				r.push(`may be your last.`);
				V.PC.preg = -2;
			}
			r.toParagraph();
		} else {
			r.push(`当你坐在桌前规划一天的事务时, <span class="lime">your water breaks,</span> thoroughly soaking your crotch and the slave servicing it. You`);
			if (V.PC.belly >= 60000) {
				r.push(`struggle to`);
			}
			r.push(`费力地撑起疲惫的身体，并通知 ${V.assistant.name} 该是时候了，于是开始前往`);
			if (V.masterSuite !== 0 && V.masterSuiteUpgradePregnancy === 1) {
				r.push(`${V.masterSuiteName}, since you had it redesigned to accommodate pregnant slaves. You should be able to give birth in both luxury and privacy there.`);
			} else if (V.clinic !== 0) {
				r.push(`${V.clinicName}; everything you'需要分娩的地方可以在那里找到。虽然你不'不知道你在那里能得到多少隐私。`);
			} else if (V.masterSuite !== 0) {
				r.push(`${V.masterSuiteName}, since you'd like to be as comfortable as possible for the upcoming birth. You should be able to give birth in relative privacy there.`);
			} else {
				r.push(`your bed, since you'd like to be as comfortable as possible for the upcoming birth. You should be able to give birth in complete privacy there.`);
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
				r.push(`After what feels like a`);
				if (V.showInches === 2) {
					r.push(`mile`);
				} else {
					r.push(`kilometer`);
				}
				r.push(`终于，你摇摇晃晃地步入了目的地，发现`);
				if (S.Nurse) {
					const {he} = getPronouns(S.Nurse);
					r.push(`<span class="pink">${S.Nurse.slaveName}</span> waiting for you with everything ${he} 需要一位能干的助产士来为你接生。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`wraps ${his2} ${hasBothArms(S.Concubine) ? "arms" : "arm"} around`);
						} else {
							r.push(`leans into`);
						}
						r.push(`you from behind, letting you know ${he2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.BodyguardID !== 0) {
					const {he, his} = getPronouns(S.Bodyguard);
					r.push(`<span class="pink">${S.Bodyguard.slaveName}</span> waiting for you. Ever since ${he} realized ${he} was protecting for`);
					if (V.PC.pregType > 1) {
						r.push(`many,`);
					} else {
						r.push(`two,`);
					}
					r.push(`${he} made sure to hone ${his} 助产士的本领，以确保 ${he} could protect you and your unborn ${onlyPlural(V.PC.pregType, 'child', 'children')} from any dangers.`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`wraps ${his2} ${hasBothArms(S.Concubine) ? "arms" : "arm"} around`);
						} else {
							r.push(`leans into`);
						}
						r.push(`you from behind, letting you know ${he2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.HeadGirlID !== 0) {
					const {He, he} = getPronouns(S.HeadGirl);
					r.push(`<span class="pink">${S.HeadGirl.slaveName}</span> is waiting for you. ${He} promises to do everything ${he} can to help you.`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`wraps ${his2} ${hasBothArms(S.Concubine) ? "arms" : "arm"} around`);
						} else {
							r.push(`leans into`);
						}
						r.push(`you from behind, letting you know ${he2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (concubinePresent === 1) {
					r.push(`<span class="pink">${S.Concubine.slaveName}</span> is waiting for you. ${He2} believes, if anything, that ${he2} 至少能在你分娩时安慰你。`);
				} else {
					r.push(`it quite empty. At least ${V.assistant.name} 知道你在哪里，以便出了任何差错。`);
				}
			} else {
				if (S.Concubine) {
					if (!canWalk(S.Concubine)) {
						concubinePresent = 2;
					} else {
						concubinePresent = 1;
					}
				}
				r.push(`You barely make it half-way down the hall before you feel the first of your many children drop into position at the entrance to your birth canal. You try to keep going, but as it forces its way through your pelvis, spreading it wider, you're forced to the ground. Fortunately the penthouse is littered with supply rooms and closets, so you drag your laboring body into the nearest one instead. Fortunately, ${V.assistant.name} discretely directs`);
				if (S.Nurse) {
					const {he, him} = getPronouns(S.Nurse);
					r.push(`<span class="pink">${S.Nurse.slaveName}</span> to you with everything ${he}'ll need to deliver your ${(V.PC.pregType > 1) ? "children" : "child"}.`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span> bursts in after ${him} and circles around behind you before`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`wrapping ${his2} ${hasAnyArms(S.Concubine) ? "arms" : "arm"} around`);
						} else {
							r.push(`nuzzling against`);
						}
						r.push(`your contraction wracked middle. ${He2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.BodyguardID !== 0) {
					const {He, he, his, him} = getPronouns(S.Bodyguard);
					r.push(`<span class="pink">${S.Bodyguard.slaveName}</span> to your location. Ever since ${he} realized ${he} 不仅在保护你，也在保护你孕育的生命, ${he} made sure to hone ${his} 助产士的本领，以确保 ${he} could protect you and your unborn ${(V.PC.pregType > 1) ? "children" : "child"} from any dangers. ${He} 为在你需要时没能陪在身边而连连道歉 ${him} most; ${he} 想确保一切都已为你的到来准备妥当。`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span> bursts in after ${him} and circles around behind you before`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`wrapping ${his2} ${hasAnyArms(S.Concubine) ? "arms" : "arm"} around`);
						} else {
							r.push(`nuzzling against`);
						}
						r.push(`your contraction wracked middle. ${He2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (V.HeadGirlID !== 0) {
					const {He, he, him} = getPronouns(S.HeadGirl);
					r.push(`<span class="pink">${S.HeadGirl.slaveName}</span> 到你的位置。 ${He} promises to do everything ${he} can to help you.`);
					if (concubinePresent === 1) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span> bursts in after ${him} and circles around behind you before`);
						if (hasAnyArms(S.Concubine)) {
							r.push(`wrapping ${his2} ${hasAnyArms(S.Concubine) ? "arms" : "arm"} around`);
						} else {
							r.push(`nuzzling against`);
						}
						r.push(`your contraction wracked middle. ${He2}'会在你分娩时陪在你身边安慰你。`);
					}
				} else if (concubinePresent === 1) {
					r.push(`<span class="pink">${S.Concubine.slaveName}</span> 到你的位置。 ${He2} believes, if anything, that ${he2} 至少能在你分娩时安慰你。`);
				} else {
					r.push(`a camera on the room you crawled into. At least ${V.assistant.name} 知道你在哪里，以便出了任何差错。`);
				}
			}
			r.toParagraph();
			r.push(`你调整好姿势准备分娩，放松身体，直到你的身体催促你开始向下用力，把孩子推向这个世界。`);
			if (concubinePresent === 1) {
				r.push(`${S.Concubine.slaveName} 在你身旁安顿下来，一只手安抚着你因宫缩而痛苦不堪的腹部，另一只手`);
				if (V.PC.dick !== 0) {
					r.push(`stroking your hardening dick.`);
				} else {
					r.push(`teasing your stiffening clit.`);
				}
			}
			if (badBirth > random(1, 100)) { /* shits going wrong */
				if (S.Nurse) {
					const {he, his} = getPronouns(S.Nurse);
					r.push(`你不停地用力，可孩子就是不出来。`);
					if (concubinePresent === 1) {
						r.push(`${S.Concubine.slaveName} shifts to massaging your gravid middle${canTalk(S.Concubine) ? ", 一边在你耳边低声说着鼓励的话" : ""} until ${S.Nurse.slaveName} shoos ${him2} away so ${he} 可以接手，把这个孩子从你身体里接出来。`);
					}
					r.push(`${S.Nurse.slaveName} 对此早有准备，调整了你的姿势和节奏，不久便抱着你的 <span class="lime">new baby`);
					if (gender === "XX") {
						r.push(`girl`);
					} else {
						r.push(`boy`);
					}
					r.push(`</span> in ${his} arms.`);
					if (V.PC.pregType >= 8) {
						r.push(`But you're far from done; 你紧绷隆起的腹部里还怀着另一个 ${num(V.PC.pregType - 1)} infants. You moan as the next child begins its descent; you'这会持续一阵子。如果${S.Nurse.slaveName}不'不在这里，你和你的孩子们恐怕早已丧命。`);
					} else if (V.PC.pregType >= 4) {
						r.push(`But you aren'远未结束；你紧绷如穹顶的腹部里还住着另外${num(V.PC.pregType - 1)}个婴儿。当下一个孩子开始向下移动时，你呻吟着；你'll be at this for a while. If ${S.Nurse.slaveName} 不在这里，你和你的孩子们恐怕早已丧命。`);
					} else if (V.PC.pregType === 3) {
						r.push(`But you aren't done; your swollen belly still houses another pair of infants. You moan as the next child begins its descent; if ${S.Nurse.slaveName} 不在这里，你和你的孩子们恐怕早已丧命。`);
					} else if (V.PC.pregType === 2) {
						r.push(`But you aren't done; your rounded belly still houses another infant. You moan as they begin their decent; if ${S.Nurse.slaveName} 不在这里，你和你的孩子们恐怕早已丧命。`);
					}
				} else if (V.BodyguardID !== 0) {
					const {he, his} = getPronouns(S.Bodyguard);
					r.push(`你不停地用力，可孩子就是不出来。`);
					if (concubinePresent === 1) {
						r.push(`${S.Concubine.slaveName} shifts to massaging your gravid middle${canTalk(S.Concubine) ? ", 一边在你耳边低声说着鼓励的话" : ""}. ${He2} begins to worry as ${his2} lover weakens in front of ${him2}. ${S.Bodyguard.slaveName} quickly pulls ${him2} 从你身边退开，担心着最坏的情况。`);
					}
					r.push(`${S.Bodyguard.slaveName} 读到过这种可能性，想尽一切办法 ${he} can to coax your child out. As time passes, ${he} notices your consciousness begin to fade as exhaustion kicks in. Fearing for your lives, and desperate to save you, ${he} draws ${his} 将剑从鞘中拔出，双手因方才的一切而颤抖 ${he} is about to do. Carefully, ${he} 切开你的下腹部，让你的宝宝-`);
					if (V.PC.pregType < 3) {
						r.push(`filled`);
					} else if (V.PC.pregType < 5) {
						r.push(`stuffed`);
					} else if (V.PC.pregType < 8) {
						r.push(`packed`);
					} else {
						r.push(`bursting`);
					}
					r.push(`womb to pop out through the incision. Doing ${his} best, ${he} cuts open your uterus, pulls your ${onlyPlural(V.PC.pregType, 'child', 'children')}`);
					r.push(`从你身上，并切断脐带${(V.PC.pregType > 1) ? "s all at once" : ""}.`);
					r.toParagraph();
					r.push(`一段时间后，你在偏僻的手术室里醒来，腹部极度酸痛; you quickly realize you're no longer round with child. As you try to rise, ${S.Bodyguard.slaveName} stops you; ${he} hefts you into a bridal carry and takes you to a recovery room, before gently placing you into a warm bed, tucking you in, and hurrying out of the room. Before you can call out, ${he} returns carrying`);
					if (curBabies === 1) {
						r.push(`<span class="lime">your baby`);
						if (gender === "XX") {
							r.push(`girl`);
						} else {
							r.push(`boy`);
						}
						r.push(`</span>`);
					} else if (curBabies < 6) {
						r.push(`<span class="lime">your newborn ${pregNumberName(curBabies, 2)}</span>`);
					} else {
						r.push(`a big bassinet containing <span class="lime">your newborn ${pregNumberName(curBabies, 2)}</span>`);
					}
					r.push(`in ${his} arms.`);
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
						r.push(`and orders ${him2} to help ${him} carry you to the remote`);
						if (!canWalk(S.Concubine)) {
							r.push(`surgery; in ${his} rush, ${he} completely forgot`);
							if (tooBigBreasts(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}'s breasts have ${him2} pinned to the bed`);
							} else if (tooBigBelly(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}'s pregnancy renders ${him2} immobile`);
							} else if (tooBigDick(S.Concubine)) {
								r.push(`${S.Concubine.slaveName} 那玩意儿那么大，根本走不了路`);
							} else if (tooBigButt(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}'s butt pins ${him2} to the bed`);
							} else if (tooBigBalls(S.Concubine)) {
								r.push(`${S.Concubine.slaveName}'的睾丸像巨大的锚一样`);
							} else if (tooFatSlave(S.Concubine)) {
								r.push(`${S.Concubine.slaveName} is so fat, the bed is ${his2} home now`);
							} else {
								r.push(`${S.Concubine.slaveName} can't walk.`);
							}
						} else {
							r.push(`surgery.`);
						}
					} else {
						r.push(`${S.HeadGirl.slaveName} 注意到你的痛苦，把你抱到偏僻的手术室${(V.PC.pregType >= 8) ? "，鉴于你处于极度妊娠状态，这是一项艰巨的任务" : ""}.`);
					}
					r.toParagraph();
					r.push(`一段时间后，你在恢复室里醒来${(concubinePresent > 0) ? `, ${S.Concubine.slaveName} beside you` : ""}, your stomach extremely sore; a quick glance at the prominent scar tells you everything you need to know. Seeing you're awake, ${S.HeadGirl.slaveName} catches your attention. In ${his} arms`);
					if (curBabies === 1) {
						r.push(`is <span class="lime">your baby`);
						if (gender === "XX") {
							r.push(`girl,</span>`);
						} else {
							r.push(`boy,</span>`);
						}
						if (S.HeadGirl.lactation > 0) {
							r.push(`happily nursing from ${his} breast,`);
						}
					} else {
						r.push(`are <span class="lime">your newborn ${pregNumberName(curBabies, 2)},</span>`);
						if (S.HeadGirl.lactation > 0) {
							r.push(`happily nursing from ${his} breasts,`);
						}
					}
					r.push(`alive and well.`);
					wounded = 1;
				} else if (concubinePresent === 1) {
					r.push(`你不停地用力，可孩子就是不出来。`);
					if (canWalk(S.Concubine)) {
						r.push(`In a panic, ${S.Concubine.slaveName} 把你带到偏远的手术室。`);
					} else {
						r.push(`你昏迷前记得的最后一件事是 ${S.Concubine.slaveName}'s look of panic.`);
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
							r.push(`Your children have managed to free ${S.Concubine.slaveName}'的乳房，正急切地吮吸着它们那溢着奶水的乳头。`);
						}
					}
					if (!canWalk(S.Concubine)) {
						if (tooBigBreasts(S.Concubine)) {
							r.push(`You don't know how ${he2} managed to get you here when ${his2} breasts prevent ${him2} from walking${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}, 但你温柔地抚摸了那对乳房以示感谢。`);
						} else if (tooBigBelly(S.Concubine)) {
							r.push(`You don't know how ${he2} managed to get you here when ${he2}'身孕如此沉重，${he2}能't walk${(V.PC.pregType >= 8) ? "，尤其是考虑到你的孕期如此沉重" : ""}, 但你温柔地抚摸了那挺紧的乳峰以示感谢。`);
						} else if (tooBigDick(S.Concubine)) {
							r.push(`You don't know how ${he2} managed to get you here when ${his2} dick prevents ${him2} from walking${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}, 但你温柔地抚摸了那根肉棒以示感谢。`);
						} else if (tooBigButt(S.Concubine)) {
							r.push(`You don't know how ${he2} managed to get you here when ${his2} ass prevent ${him2} from walking${(V.PC.pregType >= 8) ? "，尤其是考虑到你的孕期如此沉重" : ""}, 但你温柔地抚摸了那晃动的巨乳以示感谢。`);
						} else if (tooBigBalls(S.Concubine)) {
							r.push(`You don't know how ${he2} managed to get you here when ${his2} balls prevent ${him2} from walking${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}, 但你温柔地抚摸了那对乳房以示感谢。 ${He2} 以一个颤抖和一大片湿痕作为回报，湿痕蔓延在 ${his2} crotch.`);
						} else if (tooFatSlave(S.Concubine)) {
							r.push(`You don't know how ${he2} managed to get you here when ${he2}'s so fat ${he2} can't walk${(V.PC.pregType >= 8) ? "，尤其是考虑到你的孕期如此沉重" : ""}, but you give ${his2} 柔软的躯体，作为感谢，轻轻爱抚。`);
						} else if (!hasAnyLegs(S.Concubine)) {
							r.push(`You don't know how ${he2} managed to get you here when ${he2} has no legs to walk on${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}, but you give ${his2} 残肢，作为感谢，轻轻爱抚。`);
						} else {
							r.push(`You don't know how ${he2} managed to get you here, since ${he2} can'无法走${(V.PC.pregType >= 8) ? ", 尤其是考虑到你怀孕时身子那么沉" : ""}，但你're thankful either way.`);
						}
					}
					wounded = 1;
				} else {
					r.push(`你不停地用力，可孩子就是不出来。 <span class="red">Something is wrong,</span> but you keep persisting.`);
					playerDead = true;
					V.temp.gameover = "birth complications";
					V.nextButton = "Have to keep trying!";
					V.nextLink = "Gameover";
					App.Utils.scheduleSidebarRefresh();
				}
			} else {
				if (S.Nurse) {
					r.push(`Under ${S.Nurse.slaveName}'s的指导，分娩对你来说轻而易举。`);
					if (V.PC.pregType === 1) {
						if (concubinePresent === 1) {
							r.push(`Or it would have been, had ${S.Concubine.slaveName} 没有在孩子降临人世的那一刻将你推向剧烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`An orgasm that resulted in ${S.Concubine.slaveName}, ${S.Nurse.slaveName}, 以及你的新生儿被精液喷洒。`);
							}
						}
						r.push(`${S.Nurse.slaveName} 剪断脐带，把你的孩子裹好，递给你 <span class="lime">your new baby`);
						if (gender === "XX") {
							r.push(`女孩。</span>`);
						} else {
							r.push(`boy.</span>`);
						}
					} else {
						if (concubinePresent === 1) {
							r.push(`Or it would have been, had ${S.Concubine.slaveName} 没有在你第一个孩子降生之际把你推向强烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`An orgasm that resulted in ${S.Concubine.slaveName},${S.Nurse.slaveName}, 以及你的新生儿被精液喷洒。`);
							}
							r.push(`But it isn't over: 你还没来得及从高潮中缓过来，下一个婴儿就滑进了你的产道`);
							if (V.PC.pregType >= 3) {
								r.push(`canal, followed closely by the`);
								if (V.PC.pregType === 3) {
									r.push(`last,`);
								} else {
									r.push(`next,`);
								}
							} else {
								r.push(`canal`);
							}
							r.push(`and immediately pushes you back over the edge. In minutes, after ${num(curBabies)} children and ${num(curBabies)} 一阵阵强烈的高潮之后，你几乎失去了意识。 ${S.Concubine.slaveName} 在你恢复意识时，滑到你身后依偎着你。`);
						} else {
							r.push(`With one out, you realize`);
							if (V.PC.pregType >= 6) {
								r.push(`you still have ${num(V.PC.pregType - 1)} more to go.`);
							} else if (V.PC.pregType === 5) {
								r.push(`你紧绷圆隆的腹部里还怀着四个。`);
							} else if (V.PC.pregType === 4) {
								r.push(`你肿胀的腹部里还怀着三个。`);
							} else if (V.PC.pregType === 3) {
								r.push(`你肿胀的腹部里还怀着一对。`);
							} else if (V.PC.pregType === 2) {
								r.push(`你圆润的腹部里还怀着一个。`);
							}
							r.push(`You moan as`);
							if (V.PC.pregType >= 3) {
								r.push(`the next child begins its`);
							} else {
								r.push(`they begin their`);
							}
							r.push(`descent; you'会花上一阵子。有${S.Nurse.slaveName}在旁边，你不可't worried at all.`);
						}
						r.push(`${S.Nurse.slaveName} 剪断脐带，包好你的孩子，然后递给你 <span class="lime">your new ${pregNumberName(curBabies, 2)}.</span>`);
					}
				} else if (V.BodyguardID !== 0) {
					const {his} = getPronouns(S.Bodyguard);
					r.push(`随着 ${S.Bodyguard.slaveName} watching over you, you feel safe enough to let your guard down and focus on giving birth. Once you are relaxed, you feel your child begin to inch down your birth canal. Before long you've completed the job without any trouble.`);
					if (V.PC.pregType === 1) {
						if (concubinePresent === 1) {
							r.push(`Or it would have, had ${S.Concubine.slaveName} 没有在孩子降临人世的那一刻将你推向剧烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`An orgasm that resulted in ${S.Concubine.slaveName},${S.Bodyguard.slaveName}, 以及你的新生儿被精液喷洒。`);
							}
						}
						r.push(`${S.Bodyguard.slaveName} cuts the cord with ${his} blade, and hands you <span class="lime">your new baby`);
						if (gender === "XX") {
							r.push(`女孩。</span>`);
						} else {
							r.push(`boy.</span>`);
						}
					} else {
						if (concubinePresent === 1) {
							r.push(`Or you would have, had ${S.Concubine.slaveName} 没有在孩子降临人世的那一刻将你推向剧烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`An orgasm that resulted in ${S.Concubine.slaveName}, ${S.Bodyguard.slaveName}, 以及你的新生儿被精液喷洒。`);
							}
							r.push(`But it isn't over; 你还没来得及从高潮中缓过来，下一个婴儿就滑进了你的产道 `);
							if (V.PC.pregType >= 3) {
								r.push(`canal, followed closely by the`);
								if (V.PC.pregType === 3) {
									r.push(`last,`);
								} else {
									r.push(`next,`);
								}
							} else {
								r.push(`canal`);
							}
							r.push(`and immediately pushes you back over the edge. In minutes, after ${num(curBabies)} children and ${num(curBabies)} 强烈的高潮让你几乎失去意识，几近恐慌 ${S.Bodyguard.slaveName}. ${S.Concubine.slaveName} 在你恢复意识时，滑到你身后依偎着你。`);
						} else {
							r.push(`With one out, you realize`);
							if (V.PC.pregType >= 6) {
								r.push(`you still have ${num(V.PC.pregType - 1)} more to go.`);
							} else if (V.PC.pregType === 5) {
								r.push(`你紧绷圆隆的腹部里还怀着四个。`);
							} else if (V.PC.pregType === 4) {
								r.push(`你肿胀的腹部里还怀着三个。`);
							} else if (V.PC.pregType === 3) {
								r.push(`你肿胀的腹部里还怀着一对。`);
							} else if (V.PC.pregType === 2) {
								r.push(`你圆润的腹部里还怀着一个。`);
							}
							r.push(`You moan as`);
							if (V.PC.pregType >= 3) {
								r.push(`the next child begins its`);
							} else {
								r.push(`they begin their`);
							}
							r.push(`descent; you'll be at this for a while. With ${S.Bodyguard.slaveName} 在身边，你感到完全安全。`);
						}
						r.push(`${S.Bodyguard.slaveName} cuts the cords with ${his} blade, and hands you <span class="lime">your new ${pregNumberName(curBabies, 2)}.</span>`);
					}
				} else if (V.HeadGirlID !== 0) {
					r.push(`随着 ${S.HeadGirl.slaveName} 一切所需都已备齐，等待着，分娩顺利进行，毫无波折。`);
					if (V.PC.pregType === 1) {
						if (concubinePresent === 1) {
							r.push(`Or it would have been, had ${S.Concubine.slaveName} 没有在孩子降临人世的那一刻将你推向剧烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`An orgasm that resulted in ${S.Concubine.slaveName},${S.HeadGirl.slaveName}, 以及你的新生儿被精液喷洒。`);
							}
						}
						r.push(`${S.HeadGirl.slaveName} 剪断脐带，把你的孩子裹好，递给你 <span class="lime">your new baby`);
						if (gender === "XX") {
							r.push(`女孩。</span>`);
						} else {
							r.push(`boy.</span>`);
						}
					} else {
						if (concubinePresent === 1) {
							r.push(`Or it would have been, had ${S.Concubine.slaveName} 没有在你第一个孩子降生之际把你推向强烈的高潮。`);
							if (V.PC.balls >= 9) {
								r.push(`An orgasm that resulted in ${S.Concubine.slaveName},${S.HeadGirl.slaveName}, 以及你的新生儿被精液喷洒。`);
							}
							r.push(`But it isn't over: 你还没来得及从高潮中缓过来，下一个婴儿就滑进了你的产道`);
							if (V.PC.pregType >= 3) {
								r.push(`canal, followed closely by the`);
								if (V.PC.pregType === 3) {
									r.push(`last,`);
								} else {
									r.push(`next,`);
								}
							} else {
								r.push(`canal`);
							}
							r.push(`and immediately pushes you back over the edge. In minutes, after ${num(curBabies)} children and ${num(curBabies)} 一阵阵强烈的高潮之后，你几乎失去了意识。 ${S.Concubine.slaveName} 在你恢复意识时，滑到你身后依偎着你。`);
						} else {
							r.push(`With one out, you realize`);
							if (V.PC.pregType >= 6) {
								r.push(`you still have ${num(V.PC.pregType - 1)} more to go.`);
							} else if (V.PC.pregType === 5) {
								r.push(`你紧绷圆隆的腹部里还怀着四个。`);
							} else if (V.PC.pregType === 4) {
								r.push(`你肿胀的腹部里还怀着三个。`);
							} else if (V.PC.pregType === 3) {
								r.push(`你肿胀的腹部里还怀着一对。`);
							} else if (V.PC.pregType === 2) {
								r.push(`你圆润的腹部里还怀着一个。`);
							}
							r.push(`You moan as`);
							if (V.PC.pregType >= 3) {
								r.push(`the next child begins its`);
							} else {
								r.push(`they begin their`);
							}
							r.push(`descent; you'll be at this for a while. With ${S.HeadGirl.slaveName} 周围的一切，你知道都在掌控之中。`);
						}
						r.push(`${S.HeadGirl.slaveName} 剪断脐带，包好你的孩子，然后递给你 <span class="lime">your new ${pregNumberName(curBabies, 2)}.</span>`);
					}
				} else if (concubinePresent === 1) {
					r.push(`${S.Concubine.slaveName} alternates between calming your nerves and driving your to orgasm. It works fairly well, as your child rapidly enters the world alongside a particularly powerful climax. You reach down and draw <span class="lime">your new baby`);
					if (gender === "XX") {
						r.push(`girl`);
					} else {
						r.push(`boy`);
					}
					r.push(`</span> into your arms, while ${S.Concubine.slaveName} shifts to eagerly "clean" your crotch with ${his2} tongue.`);
					if (V.PC.pregType > 1) {
						r.push(`${His2} over-stimulation of you quickly has ${him2} 舔着第二个孩子露出的头顶。 ${He2} 勤勉地摆弄着你，直到你所有的孩子都出生，确保你彻底精疲力竭; both from the birth and from ${his2} ministrations.`);
						if (canPenetrate(S.Concubine) && canImpreg(V.PC, S.Concubine)) {
							r.push(`${S.Concubine.slaveName}`);
							if (canSee(S.Concubine)) {
								r.push(`eyes`);
							} else {
								r.push(`faces`);
							}
							r.push(`your spread pussy hungrily as ${his2} erection bobs with anticipation. But you're too tired right now and ${he2} realizes it.`);
						}
						r.push(`${He2} helps gather your ${onlyPlural(V.PC.pregType, 'child', 'children')} to`);
						if (S.Concubine.lactation > 0) {
							r.push(`${his2} and`);
						}
						r.push(`你的乳房，希望你能奖励 ${him2} when you recover.`);
					}
				} else {
					r.push(`You keep pushing and pushing, your child slowly working its way from your body. With the last of your strength, you bear down, freeing your child from your body at last. Panting, you gather <span class="lime">your new baby`);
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
						r.push(`You struggle to pass the second `);
						if (V.PC.pregType >= 3) {
							r.push(`婴儿，心里很清楚第三个很快就会接着出生`);
							if (V.PC.pregType >= 4) {
								r.push(`and a fourth after that`);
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
								r.push(`it comes to the final ${num(V.PC.pregType - 6)}; your efforts to push them out are falling flat. You're just too tired. With one final push, you feel the first crown then exit your ruined pussy; the second`);
								if (V.PC.pregType >= 9) {
									r.push(`and the rest follow`);
								} else {
									r.push(`follows`);
								}
								r.push(`紧紧地，终于让你松了一口气。`);
							} else {
								r.push(`they are all born; you still look pregnant. It dawns on you as your cervix stretches wide; you forgot one.`);
							}
						}
						r.push(`You are`);
						if (V.PC.pregType >= 6) {
							r.push(`thoroughly`);
						}
						r.push(`当你把……生出来时，已经筋疲力尽 ${pregNumberName(curBabies, 2)},`);
						if (V.PC.pregType >= 8) {
							r.push(`unable to even`);
						} else {
							r.push(`barely able to`);
						}
						r.push(`gather them to your chest. Fortunately, ${V.assistant.name} 唤来几名忠心的奴隶协助你; 你在别人的搀扶下回到床上，随后独自与你的孩子们建立联系。`);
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

					r.push(`Your little`);
					if (gender === "XX") {
						r.push(`girl`);
					} else {
						r.push(`boy`);
					}
					if (V.PC.pregSource === SID.PC) {
						r.push(`looks exactly like you, in fact, the resemblance seems uncanny. Since`);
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
						r.push(`your age.`);
					} else if (PCDegree === 4) {
						r.push(`looks just like you;`);
						if (gender === "XX") {
							r.push(`she`);
						} else {
							r.push(`he`);
						}
						r.push(`很可能会长得与你本人极为相似。`);
					} else if (birthed[p].genetics.eyeColor === V.PC.eye.origColor) {
						r.push(`has your lovely ${V.PC.eye.origColor} 目光。`);
					} else if (PCDegree > 0) {
						r.push(`有几分像你，足以`);
						if (gender === "XX") {
							r.push(`she'll`);
						} else {
							r.push(`he'll`);
						}
						r.push(`be recognizable as yours.`);
					} else {
						r.push(`looks nothing like you; it's hard to believe`);
						if (gender === "XX") {
							r.push(`she's your daughter`);
						} else {
							r.push(`he's you son`);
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
									birthed[0].noticeData.child.origin = "$从出生起，他就在一台老旧的培养槽中被条件化，陷入无意识的恐惧。";
									birthed[0].noticeData.child.tankBaby = 2;
								} else if (incubatorSetting.imprint === "trust") {
									birthed[0].noticeData.child.origin = "$从出生起，他就在一台老旧的培养槽中被条件化，形成信任的顺从。";
									birthed[0].noticeData.child.tankBaby = 1;
								} else {
									birthed[0].noticeData.child.origin = "$除了最基本的机能之外，他的大脑一片空白。";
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
							r.push(`Your first`);
							firstChild = 0;
						} else {
							r.push(`The next`);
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
							r.push(`looks exactly like`);
							if (p === 0) {
								r.push(`you, in fact, the resemblance seems uncanny. Since`);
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
								r.push(`your age.`);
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
							r.push(`has your lovely ${V.PC.eye.origColor} 目光。`);
						} else if (PCDegree > 0) {
							r.push(`有几分像你，足以`);
							if (birthed[p].genetics.gender === "XX") {
								r.push(`she'll`);
							} else {
								r.push(`he'll`);
							}
							r.push(`be recognizable as yours.`);
						} else {
							r.push(`looks nothing like you; it's hard to believe`);
							if (birthed[p].genetics.gender === "XX") {
								r.push(`she's your daughter`);
							} else {
								r.push(`he's your son`);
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
								r.push(`and${babiesReduced[spb]}'s`);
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
					r.push(`babies into the world.`);
				}


				if (V.PC.pregSource > 0 && curBabies > 0) {
					const pb = findFather(V.PC.pregSource);
					if (pb) {
						newRumor.birth(10);
						if (V.arcologies[0].FSRestartDecoration === 100 && V.eugenicsFullControl !== 1) {
							r.push(`消息在你的同侪中迅速传开，说你生下了`);
							if (curBabies > 1) {
								r.push(`low class infants`);
							} else {
								r.push(`a low class child`);
							}
							r.push(`<span class="red">彻底摧毁了你在精英阶层中的地位。</span>`);
							V.failedElite += 200;
						} else if (V.arcologies[0].FSChattelReligionistLaw === 1) {
							r.push(`有传言说先知生下了一个奴隶的 ${(curBabies > 1) ? "children" : "child"}.`);
							if (FutureSocieties.isActive('FSSupremacist')) {
								if (pb.race !== V.arcologies[0].FSSupremacistRace) {
									r.push(`Word is that your child${curBabies > 1 ? `ren were` : ` was`} not ${V.arcologies[0].FSSupremacistRace}. 既然先知认为生下这样一个孩子是合适的，社会便将其视为一种征兆， <span class="red">reject ${V.arcologies[0].FSSupremacistRace} supremacy.</span>`);
									V.arcologies[0].FSSupremacist -= 120;
								}
							}
							if (FutureSocieties.isActive('FSSubjugationist')) {
								if (pb.race === V.arcologies[0].FSSubjugationistRace) {
									r.push(`In addition, The Prophet's womb bore ${V.arcologies[0].FSSubjugationistRace} ${(curBabies > 1) ? "children" : "a child"}, surely a sign to <span class="red">reject ${V.arcologies[0].FSSubjugationistRace} subjugation.</span>`);
									V.arcologies[0].FSSubjugationist -= 120;
								}
							}
						} else {
							r.push(`Rumors spread that your child${curBabies > 1 ? `ren were` : ` was`} fathered by a slave, <span class="red">harming your lasting reputation.</span>`);
							if (FutureSocieties.isActive('FSSupremacist')) {
								if (pb.race !== V.arcologies[0].FSSupremacistRace) {
									r.push(`Furthermore, word is that your child${curBabies > 1 ? `ren were` : ` was`} not ${V.arcologies[0].FSSupremacistRace}, <span class="red">进一步损害了你持久的名誉。</span>`);
								}
							}
							if (FutureSocieties.isActive('FSSubjugationist')) {
								if (pb.race === V.arcologies[0].FSSubjugationistRace) {
									r.push(`此外，还有一个恶毒的谣言，说你生下了 ${V.arcologies[0].FSSubjugationistRace} ${(curBabies > 1) ? "children" : "a child"}, <span class="red">devastating your lasting reputation.</span>`);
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
					r.push(`${(curBabies > 1) ? "children" : "child"}. You're far too busy to keep`);
					if (curBabies > 1) {
						r.push(`them`);
					} else {
						r.push(`it`);
					}
					r.push(`yourself, but you could <span class="orange">把他们送到寄宿学校抚养，直到他们成年后成为你的继承人。</span> Other options include sending them to <span class="orange">成为奴隶孤儿院里的奴隶,</span> sending them to <span class="orange">a citizen school,</span> 与弧塔的其他年轻人平等地一同抚养长大，或者送到 <span class="orange">raised privately,</span> 由专家照料和辅导。`);
					if (V.arcologies[0].FSRepopulationFocus > 40) {
						r.push(`Of course, there are also the <span class="orange">breeding schools,</span> where your`);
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
						r.push(`Alternatively, since it is <span class="orange">legal to sell slave babies,</span> 你的孩子应该值不少钱 ¤ at auction.`);
					}
					if (((V.eliteFail > 0 || V.eugenicsFullControl > 0) && V.PC.pregSource === SID.PC) || V.PC.pregSource === SID.ELITE) {
						r.push(`The Societal Elite should look forward <span class="orange">to raising them.</span>`);
					}
					if (V.PC.pregSource === SID.FUTA) {
						r.push(`The Futanari Sisters would happily <span class="orange">take them in.</span>`);
					}

					r.toParagraph();

					App.UI.DOM.appendNewElement("p", node, `What will it be?`);

					const choices = [
						new App.Events.Result(`Boarding School`, boarding),
						new App.Events.Result(`Slave Orphanage`, orphanage),
						new App.Events.Result(`Citizen School`, citizenSchool),
						new App.Events.Result(`Privately Raised`, privateSchool),
					];
					if (V.arcologies[0].FSRepopulationFocus > 40) {
						choices.push(new App.Events.Result(`Breeding School`, breeding));
					}
					if (V.policies.cash4Babies === 1) {
						choices.push(new App.Events.Result(`Auction Them`, auction));
					}
					if (((V.eliteFail > 0 || V.eugenicsFullControl > 0) && V.PC.pregSource === SID.PC) || V.PC.pregSource === SID.ELITE) {
						choices.push(new App.Events.Result(`Societal Elite`, eliteRaise));
					}
					if (V.PC.pregSource === SID.FUTA) {
						choices.push(new App.Events.Result(`Futanari Sisters`, futa));
					}

					App.Events.addResponses(node, choices);
				}

				if (V.PC.ovaryAge >= 47 && V.playerAging === 2) {
					// <br>
					r.push(`你年纪太大了，不适合再要孩子; 你感觉这可能是你的最后一次。`);
					V.PC.preg = -2;
				}

				if (wounded === 1) {
					r.push(`Things didn'事情不太按计划发展，让你<span class="health dec">虚弱又受伤。</span> 你'你需要几周时间才能从这场磨难中恢复过来，重新站起来。`);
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
			return "You have decided to send them to a citizen school to become a future citizen. Perhaps you'll even see them again, though you are unlikely to recognize them if you do.";
		}

		function privateSchool() {
			V.privateOrphanageTotal += curBabies;
			return `You have decided to send them to be privately raised. Perhaps you'甚至会再见到他们，尽管这's unlikely that there will be any connection between you. At least you'll know they've been properly reared.`;
		}

		function breeding() {
			V.breederOrphanageTotal += curBabies;
			return `You have decided to send them to be raised into a proper breeder. Perhaps you'甚至会再见到他们，尽管这'以它们专为繁衍而改造的身体，你多半认不出它们。`;
		}

		function auction() {
			cashX((1000 * seed * curBabies), "babyTransfer");
			return `You send the ${(curBabies > 1) ? "children" : "child"} to be sold at auction amongst other prestigious slaves. The winning bid for your offspring came in at <span class="yellowgreen">${cashFormat(1000 * seed * curBabies)}.</span>"`;
		}

		function eliteRaise() {
			const r = [];
			r.push(`你已决定将它们赠予社会精英阶层，培养成`);
			if (curBabies > 1) {
				r.push(`proper members`);
			} else {
				r.push(`a proper member`);
			}
			r.push(`of the future world.`);
			return r.join(" ");
		}

		function futa() {
			return `你决定把她们送给扶她姐妹会抚养，让她们长大后加入其中。她们非常乐意承担你这份赠礼的全部费用——尤其是在她们已经回赠你一份礼物之后。`;
		}
	}
};
