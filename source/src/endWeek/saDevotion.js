/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.devotion = function saDevotion(slave) {
	/** @type {string[]} */
	const r = [];

	const PC = V.PC;

	const {
		He, His, he, him, his, himself
	} = getPronouns(slave);
	const playerPronouns = getPronouns(V.PC);

	const gettingPersonalAttention = getPersonalAttention(slave.ID, "training") && !onBedRest(V.PC, true);

	if (slave.fetish === Fetish.MINDBROKEN) {
		mindbreakDevotion(slave);
	} else if (slave.fuckdoll !== 0) {
		fuckdollDevotion(slave);
	} else {
		hostageDevotion(slave);
		playerPregnancyThoughts(slave);
		if (slave.devotion <= 95) {
			slaveryResistance(slave);
		}
		FSImpacts(slave);
		if (slave.bodySwap > 0 && slave.origBodyOwnerID > 0) {
			bodySwapThoughts(slave);
		}
		retirementThoughts(slave);
		if (assignmentVisible(slave) && slave.assignment !== Job.FUCKTOY && V.personalAttention.task === PersonalAttention.SEX && (V.PC.dick > 0 || V.PC.vagina >= 0 || (slave.toyHole === ToyHole.DICK || V.policies.sexualOpenness === 1) && canPenetrate(slave)) && !onBedRest(V.PC, true)) {
			sexualAttentionThoughts(slave);
		}
		collectiveSpirit(slave);
		statCrossovers(slave);
		statRebounding(slave);
		devotionReport(slave);
		finalChanges(slave);
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mindbreakDevotion(slave) {
		r.push(`<span class="red">${His}的心智已经彻底崩坏，所以${his}的经历不会对${his}的情绪状态产生持久影响。</span>`);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function fuckdollDevotion(slave) {
		r.push(`${He}被禁锢在一套服装中，这套服装将${his}对外部世界的感知限制为服装本身发出的音调指令，以及插入${his}中的东西`);
		if (slave.vagina > -1) {
			r.push(`mouth, vagina,`);
		} else {
			r.push(`mouth`);
		}
		r.push(`and anus.`);
		if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
			r.push(`${His}的自我憎恨<span class="trust dec">无法消除日益增长的恐惧</span>，这种恐惧源于${his}残存的一丝自保本能。`);
			slave.trust -= 5;
		} else if (slave.trust > 50) {
			r.push(`${He}仍希望你能让${him}脱掉${his}束缚服，好让${he}重新成为你的乖奴隶，但<span class="trust dec">恐惧与疑虑正一分一秒地蔓延开来</span>。而且这些情绪还不少。`);
		} else {
			r.push(`除了……无事可做`);
			if (slave.fuckdoll <= 60) {
				r.push(`猜想${he}是否即将被使用，`);
			} else {
				r.push(`迫切希望${he}很快会被使用，`);
			}
			r.push(`${he}反复想着<span class="trust dec">可怕的恐惧</span>，即这种黑暗的生存将永无止境。`);
		}
		slave.trust -= 10;
		if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
			r.push(`${He}从${his}内心深处知道${he}活该如此，<span class="devotion dec">这虽减缓了却未能阻止${his}陷入抑郁。</span>`);
			slave.devotion += 5;
		} else if (slave.devotion > 50) {
			r.push(`${He}陷入<span class="devotion dec">执念般的抑郁</span>之中，思忖着${he}究竟做了什么才配得上这样的命运。`);
		} else {
			r.push(`在${he}被使用的间隙，沉默与黑暗中，${he}无事可做，只能<span class="devotion dec">恨你。</span>`);
		}
		slave.devotion -= 10;
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hostageDevotion(slave) {
		if (slave.origin === "你在成为生态城领主之前就认识 $him；你的对手曾试图利用 $him 来操纵你，但你救出了 $him." && slave.newGamePlus === 0 && V.rival.FS.name !== "Slave Professionalism" && V.rival.FS.name !== "Intellectual Dependency") {
			let hostageSatisfied = false;
			if (V.rival.FS.name === "Eugenics" && ((slave.pregType > (V.seeHyperPreg !== 1 ? 0 : 4) && slave.pregKnown) || slave.pregWeek < 0)) {
				hostageSatisfied = true;
			} else if (V.rival.FS.name === "Gender Radicalism" && slave.relationship === -3 && slave.trust > 50 && (slave.counter.anal === 0 || !canDoAnal(slave))) {
				hostageSatisfied = true;
			} else if (V.rival.FS.name === "Gender Fundamentalism" && (slave.toyHole === ToyHole.ASS || slave.toyHole === ToyHole.DICK)) {
				hostageSatisfied = true;
			} else if (V.rival.FS.name === "Body Purism" && slave.boobsImplant >= 30000 && slave.buttImplant > 7 && slave.lipsImplant >= 20) {
				hostageSatisfied = true;
			} else if (V.rival.FS.name === "Slimness Enthusiasm" && slave.boobs >= 50000 && slave.butt > 15) {
				hostageSatisfied = true;
			} else if (V.rival.FS.name === "Physical Idealism" && (((slave.diet === Diet.FATTEN || slave.diet === Diet.CALORIC || (slave.inflation > 1 && slave.inflationType === InflationLiquid.FOOD)) && slave.rules.living === "luxurious" && (slave.rules.rest === "permissive" || slave.rules.rest === "mandatory") && slave.rules.relationship === "permissive" && slave.rules.release.masturbation === 1 && slave.rules.release.slaves === 1) || (!onBedRest(V.PC, true) && ["ravish", "ravished"].includes(getPersonalAttentionType(slave.ID))))) { // not at all confusing
				hostageSatisfied = true;
			} else if (V.rival.FS.name === "Petite Admiration") {
				if (V.rival.duration <= 20) {
					if (V.PC.height >= slave.height + 30 && (slave.relationship === -3 || (!onBedRest(V.PC, true) && ["ravish", "ravished"].includes(getPersonalAttentionType(slave.ID))))) { // is 30 a good number?
						hostageSatisfied = true;
					}
					// else clause for a lover later
				} else {
					// empty for now
				}
			} else if (V.rival.FS.name === "Statuesque Glorification") {
				if (V.rival.duration <= 20) {
					if (V.PC.height - 30 <= slave.height && (slave.relationship === -3 || (!onBedRest(V.PC, true) && ["ravish", "ravished"].includes(getPersonalAttentionType(slave.ID))))) { // is 30 a good number?
						hostageSatisfied = true;
					}
					// else clause for a lover later
				} else {
					// empty for now
				}
			}
			// TODO: "Youth Preferentialism" "Maturity Preferentialism" "Racial Subjugationism" "Cummunism"? Mostly just want their lover taken along, so that'd need to be set up in pHostageAcquisition.
			// NOTE: "Eugenics" "Degradationism" "Transformation Fetishism" "Asset Expansionism" "Pastoralism" "Hedonistic Decadence" would want you to subject your other slaves to their whim.
			if (V.rival.duration <= 10 || V.rival.FS.name === "Racial Supremacism" || V.rival.FS.name === "Paternalism") {
				r.push(`你 <span class="trust inc">saved ${slave.slaveName} from a living nightmare</span> under your rival's rule. ${He} <span class="devotion inc">tries ${his} best to adapt to ${his} savior's wishes.</span>`);
				slave.devotion += 10;
				slave.trust += 10;
			} else if (hostageSatisfied) {
				r.push(`Since you are <span class="trust inc">indulging</span> ${slave.slaveName}'s desires, ${he}`);
				if (slave.devotion <= 10) {
					r.push(`<span class="devotion inc">likes you more.</span>`);
					slave.devotion += 5;
				} else {
					r.push(`愿意容忍你对以下对象的拥有权： ${him}.`);
				}
				slave.trust += 5;
			} else if (V.rival.duration > 20 && slave.devotion <= 20) {
				if (gettingPersonalAttention) {
					r.push(`You took everything from ${slave.slaveName} and <span class="devotion dec">${he} hates you for it.</span> Since you won't give ${him} what ${he} wants, ${he} <span class="defiant inc">continues to defy you.</span> 既然你在为以下对象注入如此浓厚的个人色彩： ${his} care, ${he} can't find it in ${him} to rebel as strongly.`);
					slave.devotion -= 5;
					slave.trust += 5;
				} else {
					r.push(`You took everything from ${slave.slaveName} and <span class="devotion dec">${he} hates you for it.</span> Since you won't give ${him} what ${he} wants, ${he} <span class="defiant inc">continues to defy you</span> no matter the repercussions.`);
					slave.devotion -= 25;
					slave.trust += 25;
				}
				// TODO: Add undermining if unbroken. Harassment of slaves, destruction of property, insulting citizens, etc. Vignettes might be ideal for this, sans slave harassment?
				// slave harassment will go under saRelationships.
			} else if (V.rival.duration > 10 && slave.devotion <= 20) {
				if (gettingPersonalAttention) {
					r.push(`${He} is <span class="trust dec">horrified by you.</span> Your rival taught ${him} 大量关于你生态建筑中奴隶生活的内容，并沉溺于 ${his} deepest fantasies. ${slave.slaveName} considers being your pet <span class="devotion dec">a fate worse than death.</span> 既然你在为以下对象注入如此浓厚的个人色彩： ${his} care, maybe you aren't the monster ${he} thought you were. ${He} can't find it in ${him} 同样地憎恨和惧怕你。`);
					slave.devotion -= 3;
					slave.trust -= 3;
				} else {
					r.push(`${He} is <span class="trust dec">horrified by you.</span> Your rival taught ${him} 大量关于你生态建筑中奴隶生活的内容，并沉溺于 ${his} deepest fantasies. ${slave.slaveName} considers being your pet <span class="devotion dec">a fate worse than death.</span>`);
					slave.devotion -= 15;
					slave.trust -= 15;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function playerPregnancyThoughts(slave) {
		if (PC.preg > PC.pregData.normalBirth * .66) {
			if (slave.devotion > 60) {
				if (PC.pregMood === 2) {
					r.push(`${He} is devoted to you and does ${his} 最好能满足你那苛刻的、受荷尔蒙驱使的性欲，无论你想从 ${him}. ${His} efforts to give ${himself} you to <span class="devotion inc">further ${his} submission</span> 对你。`);
					slave.devotion += 2;
				} else if (PC.pregMood === 1) {
					r.push(`${He} is devoted to you and tries ${his} best to accommodate your needs and desires. Your hormonal mothering <span class="trust inc">leaves ${him} slightly more trusting</span> 对你。`);
					slave.trust += 2;
				} else {
					r.push(`${He} is devoted to you and tries ${his} 最好满足怀孕带来的任何需求与欲望。`);
				}
			} else {
				if (PC.pregMood === 2) {
					r.push(`${He} is <span class="trust dec">horrified</span> of your aggressive sexual advances, forcing ${him} to <span class="devotion inc">bend to your will</span> 否则就会遭到荷尔蒙旺盛的孕妇的惩罚 ${playerPronouns.woman}.`);
					slave.devotion += 4;
					slave.trust -= 4;
				} else if (PC.pregMood === 1) {
					r.push(`${He} happily <span class="devotion dec">takes advantage</span> 出于荷尔蒙催生的善意，尽管你的关怀 <span class="trust inc">builds ${his} trust in you.</span>`);
					slave.devotion -= 4;
					slave.trust += 4;
				} else {
					r.push(`${He} 注意到你孕态隆起的体形，并 <span class="devotion dec">begins testing just how much ${he} can get away with</span> while ${he} 能。`);
					slave.devotion -= 3;
				}
			}
			if (canPenetrate(slave) && PC.vagina > 0 && random(20, 99) < PC.energy) {
				r.push(`有时你的渴望太过强烈， ${he} finds ${himself} 被命令当场操你,`);
				if ((slave.rules.release.master === 1 && slave.trust >= -20) || disobedience(slave) > random(0, 99)) {
					if (slave.rules.release.master === 1 && slave.trust >= -20) {
						r.push(`which ${he} dutifully performs`);
					} else {
						r.push(`which ${he} eagerly does`);
					}
					if (PC.pregMood === 2) {
						r.push(`performs, even if "once" quickly becomes "more".`);
						seX(PC, "vaginal", slave, "penetrative", 3);
						PC.deferredNeed -= 10;
					} else {
						r.push(`performs.`);
						seX(PC, "vaginal", slave, "penetrative", 1);
						PC.deferredNeed -= 5;
					}
					tryKnockMeUp(PC, 2, 0, slave); // for superfetation shenanigans
				} else {
					if (slave.rules.release.master === 1 && slave.trust < -20) {
						r.push(`but ${he} finds ${himself} <span class="devotion dec">humiliated</span> when ${he} fails to get it up for you.`);
						slave.devotion -= 2;
					} else {
						r.push(`but ${he} 不敢违反你定的规矩 ${him}.`);
					}
				}
			}
		}
		if (slave.counter.PCKnockedUp > 0) {
			const pregCountFactor = (slave.counter.PCKnockedUp * 5);
			if ((slave.devotion < -20 && slave.trust >= -20)) {
				r.push(`${He} got you pregnant`);
				if (slave.counter.PCKnockedUp > 1) {
					r.push(`more than once`);
				}
				r.push(`and ${he} knows it. This is a <span class="devotion dec">huge boost to ${his} ego</span> and gives ${him} a slight edge on you.`);
				slave.devotion -= pregCountFactor;
				if (slave.counter.PCChildrenFathered > 0) {
					r.push(`Even better; you gave birth to ${his} child${slave.counter.PCChildrenFathered > 1 ? "ren" : ""}. 为了 ${him}, ${he} 是主导者，而你只是个等着被配种的母狗。 ${He} could create a scandal if ${he} started running ${his} mouth, something ${he} lords over you every chance ${he} gets under the assumption that <span class="defiant inc">you'll try to appease ${him} to keep ${him} quiet.</span>`);
					slave.devotion -= (5 + pregCountFactor);
					slave.trust += (5 + pregCountFactor);
				}
			} else if (slave.devotion > 20 && slave.trust > 50 && PC.pregSource === slave.ID) {
				r.push(`${He} knocked you up`);
				if (slave.counter.PCKnockedUp > 1) {
					r.push(r.pop() + ",");
					r.push(`more than once,`);
				}
				r.push(`and you've chosen to keep ${his} child${PC.pregType > 1 ? "ren" : ""}. This is thrilling for ${him}, since ${he} must hold <span class="trust inc">some value</span> to you. Personally, you could do with ${him} 对你过度保护一点就好了。`);
				slave.trust += pregCountFactor;
				if (slave.counter.PCChildrenFathered > 0) {
					r.push(`Since you've beared child${slave.counter.PCChildrenFathered > 1 ? "ren" : ""} for ${him} already, you've created a <span class="devotion inc">lasting bound</span> with ${him}. You may not see ${him} 作为你的爱人，但你的行为已使这一关系更加稳固，并且 ${he} 非常乐意满足任何欲望 ${his} mate may have.`);
					slave.devotion += (5 + pregCountFactor);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function slaveryResistance(slave) {
		if (slave.devotion <= 20) {
			const intimidated = intimidationDegree(slave, PC);
			if (intimidated >= 5) {
				r.push(`${He} 觉得你极具威慑力，忍不住会 <span class="trust dec">involuntarily cower</span> when you are near.`);
			} else if (intimidated > 0) {
				r.push(`${He} finds you intimidating, putting ${him} <span class="trust dec">on edge</span> around you.`);
			} else if (intimidated <= -5) {
				r.push(`${He} finds you completely benign and <span class="trust inc">feels little threat</span> from you.`);
			} else if (intimidated < 0) {
				r.push(`${He} doesn't find you very intimidating, allowing ${him} <span class="trust inc">to relax</span> around you.`);
			}
			slave.trust -= 1 * intimidated;
		}
		if (slave.devotion <= 20 && slave.devotion >= -50) {
			if (slave.trust > 20 && slave.devotion <= -20) {
				r.push(`${slave.slaveName} 不喜欢你，并且认为你不会惩罚 ${him} severely; ${his} <span class="devotion dec">regard for you is severely reduced</span> by this lack of respect.`);
				slave.devotion -= 4;
			} else if (slave.trust >= -20) {
				r.push(`${slave.slaveName} neither likes nor fears you, and ${his} <span class="devotion dec">regard for you is reduced</span> by this lack of respect.`);
				slave.devotion -= 2;
			}
		}
		const effectiveInt = (slave.intelligence + slave.intelligenceImplant);
		if (effectiveInt > 95) {
			if (gettingPersonalAttention) {
				r.push(`${slave.slaveName}'s <span class="intelligent">brilliant mind</span> 强烈抗拒奴役，但既然你在给予 ${him} 你能够弥补的个人关注 ${his} genius.`);
			} else {
				if (slave.trust < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">brilliant mind</span> strongly resists slavery, but ${he} fears you deeply enough that ${he} consciously forces ${himself} 出于自保而服从。`);
				} else if (slave.trust > 20 && slave.devotion < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">brilliant mind</span> strongly <span class="devotion dec">rejects</span> being your slave and encourages ${him} to further <span class="defiant inc">undermine you.</span>`);
					slave.devotion -= 3;
					slave.trust += 2;
				} else {
					r.push(`${slave.slaveName}'s <span class="intelligent">brilliant mind</span> strongly <span class="devotion dec">resists</span> slavery and encourages ${him} to <span class="trust dec">fear you.</span>`);
					slave.devotion -= 2;
					slave.trust -= 2;
				}
			}
		} else if (effectiveInt > 50) {
			if (gettingPersonalAttention) {
				r.push(`${slave.slaveName}'s <span class="intelligent">highly acute mind</span> 天生抗拒奴役，但既然你给予 ${him} 你能够弥补的个人关注 ${his} intelligence.`);
			} else {
				if (slave.trust < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">highly acute mind</span> naturally resists slavery, but ${he} fears you deeply enough that ${he} consciously forces ${himself} 出于自保而服从。`);
				} else if (slave.trust > 20 && slave.devotion < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">highly acute mind</span> naturally <span class="devotion dec">rejects</span> being your slave and encourages ${him} to further <span class="defiant inc">work against you.</span>`);
					slave.devotion -= 2;
					slave.trust += 1;
				} else {
					r.push(`${slave.slaveName}'s <span class="intelligent">highly acute mind</span> naturally <span class="devotion dec">resists</span> slavery and encourages ${him} to <span class="trust dec">fear you.</span>`);
					slave.devotion -= 2;
					slave.trust -= 2;
				}
			}
		} else if (effectiveInt > 15) {
			if (gettingPersonalAttention) {
				r.push(`${slave.slaveName}'s <span class="intelligent">intelligent mind</span> 天生抗拒奴役，但既然你给予 ${him} 你能够弥补的个人关注 ${his} cleverness.`);
			} else {
				if (slave.trust < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">intelligent mind</span> naturally resists slavery, but ${he} fears you deeply enough that ${he} consciously forces ${himself} 出于自保而服从。`);
				} else {
					r.push(`${slave.slaveName}'s <span class="intelligent">intelligent mind</span> naturally <span class="devotion dec">resists</span> slavery.`);
					slave.devotion -= 2;
				}
			}
		} else if (effectiveInt < -95) {
			r.push(`${slave.slaveName}'s <span class="stupid">moronic mind</span> naturally <span class="devotion inc">accepts</span> slavery, and ${he}'s imbecile enough to instinctively <span class="trust inc">trust you</span> to know what's best for ${him}.`);
			slave.devotion += 2;
			slave.trust += 2;
		} else if (effectiveInt < -50) {
			r.push(`${slave.slaveName}'s <span class="stupid">idiotic mind</span> naturally <span class="devotion inc">accepts</span> slavery, and ${he}'蠢到会本能地 <span class="trust inc">信任你</span> 知道什么's best.`);
			slave.devotion += 1;
			slave.trust += 1;
		} else if (effectiveInt < -15) {
			r.push(`${slave.slaveName}'s <span class="stupid">unintelligent mind</span> naturally <span class="devotion inc">accepts</span> slavery.`);
			slave.devotion += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function FSImpacts(slave) {
		if (V.arcologies[0].FSPaternalistLaw === 1) {
			r.push(`你的生态建筑中完全家长制的社会鼓励 ${him} to <span class="trust inc">trust you.</span>`);
			slave.trust += 1;
		} else if (V.arcologies[0].FSPaternalist >= random(1, 120)) {
			r.push(`你的生态建筑中的家长制文化鼓励 ${him} to <span class="trust inc">trust you.</span>`);
			slave.trust += 1;
		}
		if (V.arcologies[0].FSChattelReligionistLaw === 1) {
			r.push(`你作为神权拱城先知的地位鼓舞着 ${him} to <span class="trust inc">trust you.</span>`);
			slave.trust += 1;
		} else if (V.arcologies[0].FSChattelReligionist >= random(1, 120)) {
			r.push(`Your arcology's omnipresent religion encourages ${him} to <span class="trust inc">trust you.</span>`);
			slave.trust += 1;
		}
		if (FutureSocieties.isActive('FSRestart')) {
			if (slave.bellyPreg >= 1500 && slave.devotion <= 20) {
				if (slave.breedingMark === 1) {
					r.push(`The mark prominently displayed across ${his} pregnant swell fills ${him} with an <span class="trust inc">undue sense of pride.</span>`);
					slave.trust += 5;
				} else {
					r.push(`在一个厌恶奴隶繁育的社会里，显怀会让你充满 ${him} with <span class="trust dec">fear</span> for ${himself} and ${his} unborn child.`);
					slave.trust -= 10;
				}
			} else if (slave.pregKnown === 1 && slave.devotion <= 20) {
				r.push(`在一个厌恶奴隶繁育的社会里，怀孕会让你充满 ${him} with <span class="trust dec">worry</span> that you'll harm ${him} or ${his} unborn child.`);
				slave.trust -= 5;
			}
		}
		if (V.arcologies[0].FSChattelReligionistCreed === 1) {
			if (V.nicaea.focus === "slaves") {
				r.push(`The creed of ${V.nicaea.name} <span class="devotion inc">focuses on slaves</span> and is repeated constantly all around ${him}.`);
				slave.devotion += V.nicaea.power;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function bodySwapThoughts(slave) {
		if (getSlave(slave.origBodyOwnerID) === undefined) {
			slave.origBodyOwnerID = 0;
			if (slave.devotion > 20) {
				r.push(`${slave.slaveName} is somewhat saddened to see ${his} body leave forever.`);
			} else if (slave.devotion >= -50) {
				r.push(`${slave.slaveName} is <span class="devotion dec">disturbed</span> to find ${his} body is gone for good, damaging ${his} <span class="trust dec">ability to trust you.</span>`);
				slave.devotion -= 30;
				slave.trust -= 30;
			} else {
				r.push(`${slave.slaveName} is <span class="devotion dec">deeply upset</span> that ${he}'ll never see ${his} body again. With so little left, ${he} 很容易借……来复仇 <span class="defiant inc">completely rejecting your ownership of ${him}.</span>`);
				slave.devotion -= 50;
				slave.trust = 100;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function retirementToCitizenIsSoonThoughts(slave) {
		r.push(`${He} 知道距离……还有不到一年 ${his} 从性奴役中退休并获得公民身份。`);
		if (slave.devotion > 95) {
			r.push(`自从 ${he} loves you, ${he} 对此前景百感交集，但 ${he} 更愿意将其视为你照顾 ${him}. It's ${his} favorite subject, and ${his} strong feelings about it`);
			if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`advances paternalistic ideals and <span class="reputation inc">improves your reputation.</span>`);
				FutureSocieties.Change("Paternalist", 2);
			} else {
				r.push(`<span class="reputation inc">improves your reputation.</span>`);
				repX(V.FSSingleSlaveRep * 2, "retirement", slave);
			}
		} else if (slave.devotion >= -20) {
			r.push(`The prospect of manumission <span class="devotion inc">encourages ${him} to submit to slavery</span> and <span class="trust inc">encourages ${him} to be optimistic.</span>`);
			slave.devotion += 2;
			slave.trust += 2;
		} else {
			r.push(`The prospect of manumission encourages ${him} to <span class="trust inc">tolerate anything.</span>`);
			slave.trust += 2;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function retirementToCitizenThoughts(slave) {
		r.push(`${His} 从性奴役中退休并获得公民身份的日子即将到来。`);
		if (slave.devotion > 95) {
			r.push(`自从 ${he} loves you, ${he} 对此前景百感交集，但 ${he} 更愿意将其视为你照顾 ${him}. 这个`);
			if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`advances paternalistic ideals and <span class="reputation inc">improves your reputation.</span>`);
				FutureSocieties.Change("Paternalist", 2);
			} else {
				r.push(`<span class="reputation inc">improves your reputation.</span>`);
				repX(V.FSSingleSlaveRep, "retirement", slave);
			}
		} else if (slave.devotion >= -20) {
			r.push(`The prospect of manumission <span class="devotion inc">cheers ${him} up</span> and <span class="trust inc">makes ${him} optimistic.</span>`);
			slave.devotion += 1;
			slave.trust += 1;
		} else {
			r.push(`获得解放的前景有助于让人忍受奴隶身份带来的屈辱 <span class="trust inc">weigh lightly</span> on ${him}.`);
			slave.trust += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cruelRetirementIsSoonThoughts(slave) {
		if (slave.devotion > 95) {
			r.push(`自从 ${he} loves you, ${he} 不过，她拼命不去想这件事 ${he} 偶尔会无缘无故地突然哭起来。`);
		} else if (slave.devotion > 20) {
			r.push(`To put it mildly, <span class="trust dec">${he} is terrified.</span>`);
			slave.trust -= 3;
		} else {
			r.push(`${He} is filled with <span class="trust dec">terror</span> and <span class="devotion dec">horror.</span>`);
			slave.devotion -= 3;
			slave.trust -= 3;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cruelRetirementThoughts(slave) {
		if (slave.devotion > 95) {
			r.push(`自从 ${he} loves you, ${he} 不过，她尽量不去想这件事 ${he} occasionally seems preoccupied.`);
		} else if (slave.devotion > 20) {
			r.push(`The prospect <span class="trust dec">scares ${him}.</span>`);
			slave.trust -= 2;
		} else {
			r.push(`The prospect <span class="trust dec">scares</span> and <span class="devotion dec">disgusts ${him}.</span>`);
			slave.devotion -= 2;
			slave.trust -= 2;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function retirementByFateThoughts(slave) {
		const relevantAge = V.policies.retirement.physicalAgePolicy === 0 ? slave.actualAge : slave.physicalAge;
		const expectedTime = V.retirementAge - relevantAge;

		if (expectedTime > 5) {
			return;
		}

		if (V.policies.retirement.fate === "citizen") {
			if (expectedTime < 2) {
				retirementToCitizenIsSoonThoughts(slave);
			} else {
				retirementToCitizenThoughts(slave);
			}
		} else if (V.policies.retirement.fate === "bioreactor") {
			if (expectedTime < 2) {
				r.push(`${He} knows that it'距离${his}永久纳入生态建筑还有不到一年's milk production systems.`);
				cruelRetirementIsSoonThoughts(slave);
			} else {
				r.push(`${He} knows that ${his} 她离被永久纳入生态建筑群的产奶系统已经不远了。`);
				cruelRetirementThoughts(slave);
			}
		} else if (V.policies.retirement.fate === "arcade") {
			if (expectedTime < 2) {
				r.push(`${He} 知道距离……还有不到一年 ${he} 将被永久封存在一件只留有阴茎孔洞的紧身衣中。`);
				cruelRetirementIsSoonThoughts(slave);
			} else {
				r.push(`${He} knows that ${his} 作为性爱玩偶的最终命运已不远矣。`);
				cruelRetirementThoughts(slave);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function retirementThoughts(slave) {
		if (slave.indenture > -1) {
			if (slave.indenture <= 52) {
				r.push(`${He} 知道距离……还有不到一年 ${his} indenture ends.`);
				if (slave.devotion > 95) {
					r.push(`自从 ${he} loves you, ${he} 对这一前景心情复杂。`);
				} else if (slave.devotion >= -20) {
					r.push(`The prospect of freedom <span class="devotion inc">encourages ${him} to submit to your orders</span> and <span class="trust inc">encourages ${him} to be optimistic.</span>`);
					slave.devotion += 2;
					slave.trust += 2;
				} else {
					r.push(`The prospect of freedom encourages ${him} to <span class="trust inc">tolerate anything.</span>`);
					slave.trust += 2;
				}
			} else {
				r.push(`The fact that ${he} 是契约仆役，而非永久奴隶，从未真正远离 ${his} 心思。`);
				if (slave.devotion > 95) {
					r.push(`自从 ${he} loves you, ${he} 对最终获得自由心情复杂。`);
				} else if (slave.devotion >= -20) {
					r.push(`The prospect of eventual freedom <span class="devotion inc">cheers ${him} up</span> and <span class="trust inc">makes ${him} optimistic.</span>`);
					slave.devotion += 1;
					slave.trust += 1;
				} else {
					r.push(`获得最终自由的希望，反而让奴隶身份的屈辱 <span class="trust inc">weigh lightly</span> on ${him}.`);
					slave.trust += 1;
				}
			}
			if (slave.devotion <= 20) {
				if (slave.indentureRestrictions >= 2) {
					r.push(`${He}'s also <span class="trust inc">able to rely on the protection</span> of ${his} indenture.`);
					slave.trust += 1;
				} else if (slave.indentureRestrictions >= 1) {
					r.push(`${He}'s also <span class="trust inc">able to trust the restrictions</span> that ${his} indenture places on ${his} treatment.`);
					slave.trust += 1;
				}
			}
		} else if (V.seeAge === 1) {
			retirementByFateThoughts(slave);
			if (V.policies.retirement.fate === "citizen") {
				if (slave.devotion <= 95 || slave.trust <= 95) {
					if (V.policies.retirement.sex > 0) {
						if (slave.counter.oral + slave.counter.anal + slave.counter.vaginal + slave.counter.penetrative + slave.counter.mammary >= V.policies.retirement.sex * 0.8) {
							if (slave.devotion >= -20) {
								r.push(`${He}'s <span class="devotion inc">more obedient</span> and <span class="trust inc">more tolerant,</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He} does ${his} best to <span class="trust inc">stay strong,</span>`);
								slave.trust += 1;
							}
							r.push(`since ${he} knows that ${his} 自由只差几千根鸡巴的距离。`);
						}
					}
					if (V.policies.retirement.milk > 0) {
						if (slave.counter.milk >= V.policies.retirement.milk * 0.8) {
							if (slave.devotion >= -20) {
								r.push(`${He}'s <span class="devotion inc">more obedient</span> and <span class="trust inc">more tolerant,</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He} does ${his} best to <span class="trust inc">stay strong,</span>`);
								slave.trust += 1;
							}
							r.push(`since ${he} knows ${he} will be free if ${his} 乳房能多挤出一点奶水。`);
						}
					}
					if (V.policies.retirement.cum > 0) {
						if (slave.counter.cum >= V.policies.retirement.cum * 0.8) {
							if (slave.devotion >= -20) {
								r.push(`${He}'s <span class="devotion inc">more obedient</span> and <span class="trust inc">more tolerant,</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He} does ${his} best to <span class="trust inc">stay strong,</span>`);
								slave.trust += 1;
							}
							r.push(`since ${he} knows ${he} will be free if ${his} 肉棒能多喷出一点精液。`);
						}
					}
					if (V.policies.retirement.births > 0) {
						if (slave.counter.births >= V.policies.retirement.births * 0.6) {
							if (slave.devotion >= -20) {
								r.push(`${He}'s <span class="devotion inc">more obedient</span> and <span class="trust inc">more tolerant,</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He} does ${his} best to <span class="trust inc">stay strong,</span>`);
								slave.trust += 1;
							}
							r.push(`since ${he} knows ${he} 只需再成功孕育几次就能获得自由。`);
						}
					}
					if (V.policies.retirement.kills > 0) {
						if (slave.counter.pitKills >= V.policies.retirement.kills * 0.6) {
							if (slave.devotion >= -20) {
								r.push(`${He}'s <span class="devotion inc">more obedient</span> and <span class="trust inc">more tolerant,</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He} does ${his} best to <span class="trust inc">stay strong,</span>`);
								slave.trust += 1;
							}
							r.push(`since ${he} 知道在坑里再多杀一点就能赢 ${his} freedom.`);
						}
					}
					if (V.policies.retirement.income > 0) {
						if ((slave.lifetimeCashIncome - slave.lifetimeCashExpenses) >= V.policies.retirement.income * 0.6) {
							if (slave.devotion >= -20) {
								r.push(`${He}'s <span class="devotion inc">more obedient</span> and <span class="trust inc">more tolerant,</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He} does ${his} best to <span class="trust inc">stay strong,</span>`);
								slave.trust += 1;
							}
							r.push(`since ${he} knows ${he} can soon buy ${his} freedom if ${he} continues earning.`);
						}
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function sexualAttentionThoughts(slave) {
		if (V.debugMode) {
			r.push(`${App.EndWeek.saVars.freeSexualEnergy}`);
		}
		if (App.EndWeek.saVars.freeSexualEnergy > 0) {
			if (App.EndWeek.saVars.freeSexualEnergy === 3) {
				r.push(`${He} 从你那里得到很多性关注,`);
				if (isPlayerLusting()) {
					r.push(`since you're constantly aroused,`);
				} else {
					r.push(`因为你根本没有足够多的专属性玩具供你消遣,`);
				}
				r.push(`and this <span class="devotion inc">`);
				if (slave.devotion > 50) {
					r.push(`intensifies ${his} love for you.</span>`);
				} else {
					r.push(`forces ${him} to get used to sex slavery.</span>`);
				}
			} else if (App.EndWeek.saVars.freeSexualEnergy === 2) {
				r.push(`${He} 从你那里得到一些性关注，因为你没有足够多的专属性玩具供你消遣，而这 <span class="devotion inc">`);
				if (slave.devotion > 50) {
					r.push(`builds ${his} closeness to you.</span>`);
				} else {
					r.push(`gets ${him} 习惯于做你的性奴。</span>`);
				}
			} else {
				r.push(`${He} 偶尔从你那里得到一些性方面的关注，因为你几乎没有足够的专属玩物来供自己消遣, <span class="devotion inc">`);
				if (slave.devotion > 50) {
					r.push(`making ${him} feel closer to you.</span>`);
				} else {
					r.push(`keeping ${him} aware ${he}'s 是你的性奴。</span>`);
				}
			}
			slave.devotion += App.EndWeek.saVars.freeSexualEnergy;
			if (PC.dick > 0) {
				seX(slave, "oral", PC, "penetrative", App.EndWeek.saVars.freeSexualEnergy);
			} else {
				seX(slave, "oral", PC, "vaginal", App.EndWeek.saVars.freeSexualEnergy);
			}
			if (canDoVaginal(slave)) {
				if (slave.vagina > 0 && (canPenetrate(PC) || PC.clit >= 3)) {
					seX(slave, "vaginal", PC, "penetrative", App.EndWeek.saVars.freeSexualEnergy);
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(slave, App.EndWeek.saVars.freeSexualEnergy, 0, PC);
					}
				} else if (V.PC.dick === 0 && slave.dick === 0) {
					seX(slave, "vaginal", PC, "vaginal", App.EndWeek.saVars.freeSexualEnergy);
					if (slave.balls > 0) {
						tryKnockMeUp(PC, App.EndWeek.saVars.freeSexualEnergy, 0, slave);
					}
					if (PC.balls > 0) {
						tryKnockMeUp(slave, App.EndWeek.saVars.freeSexualEnergy, 0, PC);
					}
				}
			}
			if (canDoAnal(slave) && slave.anus > 0 && (canPenetrate(PC) || PC.clit >= 3)) {
				seX(slave, "anal", PC, "penetrative", App.EndWeek.saVars.freeSexualEnergy);
				if (PC.balls > 0 && slave.mpreg === 1) {
					tryKnockMeUp(slave, App.EndWeek.saVars.freeSexualEnergy, 1, PC);
				}
			}
			if (slave.boobs > 500) {
				if (PC.dick > 0 || PC.clit >= 3) {
					seX(slave, "mammary", PC, "penetrative", App.EndWeek.saVars.freeSexualEnergy);
				} else {
					seX(slave, "mammary", PC, "vaginal", App.EndWeek.saVars.freeSexualEnergy);
				}
			}
			if ((slave.toyHole === ToyHole.DICK || V.policies.sexualOpenness === 1) && (canPenetrate(slave) || slave.clit >= 3)) {
				if (getPCPreferredHole() === "vagina" && PC.vagina > 0) {
					seX(slave, "penetrative", PC, "vaginal", App.EndWeek.saVars.freeSexualEnergy);
					tryKnockMeUp(PC, App.EndWeek.saVars.freeSexualEnergy, 0, slave);
				} else if (PC.anus > 0) {
					seX(slave, "penetrative", PC, "anal", App.EndWeek.saVars.freeSexualEnergy);
					tryKnockMeUp(PC, App.EndWeek.saVars.freeSexualEnergy, 1, slave);
				}
				newRumor.penetrative();
			}
			V.PC.deferredNeed -= App.EndWeek.saVars.freeSexualEnergy * 2;
			if (V.PC.energy < 100) {
				V.PC.energy += .1;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function collectiveSpirit(slave) {
		if (slaveCount() > 3) {
			let collectiveTrustEffect = 0;
			let collectiveDevotionEffect = 0;
			if (V.enduringDevotion > 50) {
				if (slave.devotion >= -20) {
					if (slave.devotion <= 20) {
						collectiveDevotionEffect = 1;
						slave.devotion += 1;
						if (assignmentVisible(slave)) {
							slave.devotion += 1;
						}
					}
				}
			} else if (V.enduringDevotion <= 0) {
				if (slave.devotion <= 20) {
					collectiveDevotionEffect = -1;
					slave.devotion -= 1;
					if (assignmentVisible(slave)) {
						slave.devotion -= 1;
					}
				}
			}
			if (V.enduringTrust > 50) {
				if (slave.trust >= -20) {
					if (slave.trust <= 20) {
						collectiveTrustEffect = 1;
						slave.trust += 1;
						if (assignmentVisible(slave)) {
							slave.trust += 1;
						}
					}
				}
			} else if (V.enduringTrust <= 0) {
				if (slave.trust <= 20) {
					collectiveTrustEffect = -1;
					slave.trust -= 1;
					if (assignmentVisible(slave)) {
						slave.trust -= 1;
					}
				}
			}
			if (collectiveDevotionEffect === 1) {
				if (collectiveTrustEffect === 1) {
					r.push(`自从 ${he}'s ambivalent and fearful, the <span class="devotion inc">collective devotion</span> <span class="trust inc">and trust</span> of your slaves affect ${him} slightly.`);
				} else if (collectiveTrustEffect === 0) {
					r.push(`自从 ${he}'s ambivalent about you, the <span class="devotion inc">collective devotion</span> your slaves feel for you affects ${him} slightly.`);
				} else {
					r.push(`自从 ${he}'s ambivalent about you, the <span class="devotion inc">collective devotion</span> your slaves feel for you affects ${him} slightly, but their <span class="trust dec">general fear</span> affects ${him} too.`);
				}
			} else if (collectiveDevotionEffect === 0) {
				if (collectiveTrustEffect === 1) {
					r.push(`自从 ${he}'s fearful of you, the <span class="trust inc">collective trust</span> your slaves place in you affects ${him} slightly.`);
				} else if (collectiveTrustEffect === -1) {
					r.push(`自从 ${he} doesn't trust you, the <span class="trust dec">collective fear</span> your slaves feel for you affects ${him} slightly.`);
				}
			} else {
				if (collectiveTrustEffect === 1) {
					r.push(`这 <span class="devotion dec">collective anger</span> your slaves feel reinforces ${his} own feelings, but their <span class="trust inc">collective trust</span> also affects ${him} slightly.`);
				} else if (collectiveTrustEffect === 0) {
					r.push(`这 <span class="devotion dec">collective anger</span> your slaves feel reinforces ${his} own feelings.`);
				} else {
					r.push(`这 <span class="devotion dec">collective anger</span> <span class="trust dec">and fear</span> your slaves feel reinforce ${his} own feelings.`);
				}
			}
		}
		if (assignmentVisible(slave)) {
			if (V.arcade !== 0 || (V.dairy !== 0 && V.dairyRestraintsSetting >= 2)) {
				if (slave.devotion <= 95) {
					r.push(`${He} knows about`);
					if (V.arcade !== 0) {
						if (V.dairy !== 0 && V.dairyRestraintsSetting >= 2) {
							r.push(`${V.arcadeName} and ${V.dairyName},`);
						} else {
							r.push(`${V.arcadeName},`);
						}
					} else {
						r.push(`${V.dairyName},`);
					}
					r.push(`and <span class="trust dec">fears</span> that you might send ${him} there.`);
					slave.trust -= 1;
				} else {
					r.push(`${He} 知道你其他的某些奴隶会遭遇可怕的工业命运，但 ${he} loves you so much that ${he} 尽量不去想这件事。`);
				}
			}
			if (App.EndWeek.saVars.slaveTortured !== "none") {
				if (!getPersonalAttention(slave.ID, "torture")) {
					if (canSee(slave) && slave.assignment === Job.FUCKTOY) {
						if (slave.fetish === Fetish.SADIST) {
							r.push(`${He} has <span class="devotion inc">fun</span> watching you spend your free time brutalizing a helpless slave. On the other hand, that ${he} could be next was a <span class="trust dec">little worrying.</span>`);
							slave.devotion++;
							slave.trust -= 5;
						} else {
							if (App.EndWeek.saVars.slaveTortured === "broken") {
								r.push(`被迫看着你残忍地折磨一个无助的奴隶 <span class="trust dec">frightens</span> ${him} 非常深。`);
								slave.trust -= 5;
							} else {
								r.push(`${He} is <span class="trust dec">horrified</span> 不得不看着你对另一个奴隶施加如此暴行。`);
								slave.trust -= 10;
							}
						}
					} else if (App.EndWeek.saVars.slaveTortured !== "broken" && App.EndWeek.saVars.slaveTortured !== "mute" && canHear(slave)) {
						if (App.EndWeek.saVars.slaveTortured === "self hating") {
							if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
								r.push(`${He} can't help but feel a <span class="devotion dec">little jealous</span> 奴隶在你的办公室里被活活打死的`);
								slave.devotion -= 2;
							} else {
								r.push(`What ${(slave.hears === -1) ? "little" : ""} ${he} 他听到从你的办公室里传出来的 <span class="devotion dec">deeply unsettling;</span> 一个遭受如此摧残的奴隶不该如此绝望地乞求更多。`);
								if (slave.hears === -1) {
									slave.devotion -= 5;
								} else {
									slave.devotion -= 10;
								}
							}
						} else if (slave.fetish === Fetish.SADIST) {
							r.push(`从你的办公室里传出的惊恐声响，给人一种如此 <span class="devotion inc">delightfully sadistic</span> ambiance to your penthouse.`);
							slave.devotion++;
						} else if (App.EndWeek.saVars.slaveTortured === "love") {
							r.push(`一个深信不疑的奴隶被残忍殴打时发出的凄厉惨叫在顶层公寓中回荡，足以让人惊骇至极 ${him}.`);
							if (slave.hears === -1) {
								r.push(`If only ${he} 能听出实际情况有多糟糕。`);
								slave.trust -= 10;
							} else {
								slave.trust -= 15;
							}
						} else if (App.EndWeek.saVars.slaveTortured === "normal") {
							r.push(`从你办公室传出的惊恐声响不断 ${him} <span class="trust dec">perpetually on edge.</span>`);
							if (slave.hears === -1) {
								r.push(`If only ${he} 能听出它们实际上有多糟。`);
								slave.trust -= 5;
							} else {
								slave.trust -= 10;
							}
						}
					}
				}
			}
		}
		if (getRumors("penetrative") > 2) {
			if ((canPenetrate(slave) || slave.clit >= 3) && V.policies.sexualOpenness === 0) {
				if (slave.toyHole !== ToyHole.DICK && slave.skill.penetrative > 60) {
					r.push(`有传言说你喜欢被奴隶上，而且`);
					if (slave.devotion < -50) {
						r.push(r.pop() + ",");
						r.push(`since ${he} is aware of ${his} skill at fucking, ${he} hopes that at some point <span class="defiant inc">you will submit to ${his} ${slave.clit >= 3 ? "clit" : "dick"}</span> and allow ${him} to <span class="devotion dec">vent ${his} anger by ${PC.vagina === -1 ? "buggering" : "screwing"} you mercilessly.</span>`);
						slave.devotion -= 5;
						slave.trust += 5;
					} else if (slave.devotion < 20 && slave.trust > 20) {
						r.push(`${he} is certain that at some point <span class="trust inc">you will come to ${him} 为了这一辈子难得一遇的性爱。</span>`);
						slave.trust += 5;
					} else if (slave.trust < -20) {
						r.push(`${he} is <span class="trust dec">terrified</span> 以至于某天你会决定去侵犯 ${his} penis because of ${his} penetrative skill.`);
						slave.trust -= 2;
					} else if (slave.devotion > 95) {
						r.push(r.pop() + ",");
						r.push(`although you aren't doing it with ${him}, ${he} worships you anyway.`);
					} else if (slave.devotion <= 20) {
						r.push(`<span class="trust inc">${he} is relieved</span> that you haven't chosen ${him} to be your sex toy.`);
						slave.trust++;
					} else {
						r.push(`${he} doesn't understand <span class="devotion dec">why you don't let ${him} ${PC.vagina === -1 ? "sodomize" : "fuck"} you</span> too.`);
						slave.devotion -= 2;
					}
				} else if (slave.toyHole === ToyHole.DICK) {
					if (slave.devotion > 95 && slave.trust > 50) {
						r.push(`<span class="trust dec">${He} feels guilty</span> 因为自己可能是围绕你的流言的源头。`);
						slave.trust -= 5;
					} else if (slave.devotion < -50) {
						r.push(`${He} considers <span class="trust inc">you ${his} bitch</span> and <span class="devotion dec">认为你理应承受围绕你的流言。</span>`);
						slave.trust += 5;
						slave.devotion -= 5;
					} else if (slave.devotion < -20 && slave.trust > 20) {
						r.push(`${He} just loves <span class="trust inc">you submiting to ${his} ${slave.clit >= 3 ? "clit" : "dick"}</span> and <span class="devotion dec">享受成为某些流言的源头</span> about you.`);
						slave.trust += 2;
						slave.devotion -= 2;
					} else if (slave.trust < 20) {
						r.push(`${He} is <span class="trust dec">worried</span> that you will blame ${him} 关于围绕你的谣言。`);
						slave.trust -= 2;
					} else {
						r.push(`${He} 假装对你周围的谣言一无所知，因为 <span class="trust inc">${he} is proud</span> 被允许进入你的身体。`);
						slave.trust += 2;
					}
				}
			}
		}
		if (V.rapedThisWeek) {
			r.push(`你的一些奴隶私下议论说你被强奸了。`);
			if (slave.devotion <= -20) {
				if (slave.fetish === Fetish.PREGNANCY && canImpreg(V.PC, slave, true, true)) {
					r.push(`${He} 幻想自己能够做到 ${himself} and <span class="trust inc">put ${slave.counter.PCKnockedUp ? "another" : "a"} bastard in your womb.</span>`);
				} else if (slave.fetish === Fetish.DOM || slave.fetish === Fetish.SADIST) {
					r.push(`${He} 幻想自己能够做到 ${himself}, slowly <span class="trust inc">subduing and dominating you</span> under his power.`);
				} else {
					r.push(`${He} feels more <span class="trust inc">encouraged to challenge you</span> if given the opportunity.`);
				}
				slave.trust += 10;
			} else if (slave.devotion <= 20) {
				r.push(`<span class="trust inc">${His} confidence increases</span> because ${he} thinks <span class="devotion dec">${he} 能够利用你的弱点。</span>`);
				slave.devotion -= 5;
				slave.trust +=5;
			} else if (slave.trust <= 50) {
				r.push(`${He} feels <span class="trust dec">vulnerable</span> because <span class="devotion dec">${his} ${getWrittenTitle(slave)} can't even protect ${playerPronouns.himself}.</span>`);
				slave.devotion -=5;
				slave.trust -=5;
			} else {
				r.push(`${He} 深知被侵犯是什么滋味，并且 <span class="devotion inc">${he} empathizes with you.</span>`);
				slave.devotion++;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function statCrossovers(slave) {
		if (slave.trust >= -20) {
			if (slave.devotion > 95) {
				if (slave.trust <= 20) {
					r.push(`${slave.slaveName} loves you, so ${he} finds ${himself} <span class="trust inc">fearing you a little less.</span>`);
					slave.trust += 1;
				} else if (slave.trust <= 50) {
					r.push(`${slave.slaveName} loves you, so ${he} finds ${himself} <span class="trust inc">trusting you a little more.</span>`);
					slave.trust += 1;
				}
			} else if (slave.devotion > 60) {
				if (slave.trust <= 20) {
					r.push(`${slave.slaveName} is devoted to you, so ${he} finds ${himself} <span class="trust inc">fearing you a little less.</span>`);
					slave.trust += 1;
				}
			} else if (slave.devotion < -50) {
				if (slave.trust > 20) {
					r.push(`${slave.slaveName} 恨你，但也不怕你, <span class="defiant inc">bolstering ${his} 不服从。</span>`);
					slave.trust += 5;
				} else {
					r.push(`${slave.slaveName} hates you, so ${he} finds ${himself} <span class="trust dec">trusting you a little less.</span>`);
					slave.trust -= 2;
				}
			}
		}
		if (slave.trust > 95) {
			if (slave.devotion < -20) {
				r.push(`${slave.slaveName} feels no threat from you, so ${he} finds it easy to <span class="devotion dec">express ${his} hatred of you.</span>`);
				slave.devotion -= 10;
			} else if (slave.devotion <= 20) {
				r.push(`${slave.slaveName} trusts you implicitly, so ${he} finds ${himself} <span class="devotion inc">hating you a little less.</span>`);
				slave.devotion += 1;
			} else if (slave.devotion <= 50) {
				r.push(`${slave.slaveName} trusts you implicitly, so ${he} finds ${himself} <span class="devotion inc">liking you a little more.</span>`);
				slave.devotion += 1;
			}
		} else if (slave.trust > 50) {
			if (slave.devotion < -20) {
				r.push(`${slave.slaveName} 觉得你没有威胁，因此很容易 ${him} to <span class="devotion dec">defy you.</span>`);
				slave.devotion -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`${slave.slaveName} trusts you, so ${he} finds ${himself} <span class="devotion inc">hating you a little less.</span>`);
				slave.devotion += 1;
			}
		} else if (slave.trust < -50) {
			if (slave.devotion >= -20) {
				if (slave.devotion <= 50) {
					r.push(`${slave.slaveName} is so terrified of you that ${he} tries desperately to avoid punishment, <span class="devotion inc">这种情感有时与忠诚难以区分。</span>`);
					slave.devotion += 2;
				}
			}
		} else if (slave.trust < -20) {
			if (slave.devotion > 20) {
				if (slave.devotion <= 50) {
					r.push(`${slave.slaveName} 怕你，但还没到真正恐惧的地步，所以 ${he} feels safe in <span class="devotion dec">憎恨身为你的性奴隶最糟糕的那些部分。</span>`);
					slave.devotion -= 2;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function statRebounding(slave) {
		if (slave.tankBaby > 0) {
			if (slave.devotion <= 95) {
				r.push(`The tank's imprinting systems left a <span class="devotion inc">deep, subconscious`);
				if (slave.tankBaby === 2) {
					r.push(`need`);
				} else {
					r.push(`desire`);
				}
				r.push(`</span> to serve ${his} owner.`);
				slave.devotion += 2;
			}
		} else if (V.menstruation) {
			if (isMenstruating(slave)) {
				r.push(`${He} has been acting moody this week;`);
				if (slave.devotion < slave.oldDevotion) {
					r.push(`<span class="devotion dec">每一点小小的怠慢都会被无限放大。</span>`);
					slave.devotion -= Math.trunc((slave.oldDevotion - slave.devotion) / 2);
				} else if (slave.trust > slave.oldTrust) {
					r.push(`${he} <span class="trust inc">哪怕最微不足道的支持举动也会紧紧抓住不放。</span>`);
					slave.trust += Math.trunc((slave.oldTrust - slave.trust) / 2);
				} else {
					r.push(`你成功走过了这片情感雷区。`);
				}
			}
		}
		if (slave.sexualQuirk === SexualQuirk.UNFLINCHING) {
			if (slave.devotion <= 95) {
				if (slave.devotion < slave.oldDevotion) {
					r.push(`${His} unflinching nature leads ${him} 去忘掉一些不愉快的事情 ${he}'s experienced this week, <span class="devotion inc">reducing their impact on ${his} feelings about you.</span>`);
					slave.devotion += Math.trunc((slave.oldDevotion - slave.devotion) / 2);
				}
			}
		} else if (slave.health.tired > 30) {
			if (slave.devotion <= 50) {
				if (slave.devotion < slave.oldDevotion) {
					r.push(`对⟦0⟧做过的一些不那么令人愉快的事 ${him} this week slip ${his} tired mind, <span class="devotion inc">reducing their impact on ${his} feelings about you.</span>`);
					slave.devotion += Math.trunc((slave.oldDevotion - slave.devotion) / 4);
				}
			}
		}
		if (slave.health.tired > 30) {
			if (slave.trust >= -50) {
				if (slave.trust < slave.oldTrust) {
					r.push(`在 ${his} tired state, ${he} begins to recall things as <span class="trust dec">比实际情况更糟。</span>`);
					slave.trust -= Math.trunc((slave.oldTrust - slave.trust) / 2);
				}
			}
		}

		// CAPS ON DEVOTION GAIN
		if (slave.tankBaby === 1) {
			r.push(`The incubation facility conditioned ${his} mind for total subservience to ${his} owner; ${he} cannot resist ${his} progress.`);
		} else if (slave.tankBaby === 2) {
			r.push(`The incubation facility conditioned ${his} mind for total reverence of ${his} owner; ${he} cannot resist ${his} progress.`);
		} else if (slave.devotion >= -20) {
			if (slave.devotion >= (slave.oldDevotion + 5)) {
				if (V.arcologies[0].FSChattelReligionist >= random(1, 100)) {
					r.push(`The natural resilience of ${his} 心灵被⟦0⟧中无处不在的信仰与奴役的结合所征服 ${V.arcologies[0].name}, and ${he} does not resist ${his} 沿着通往完全臣服的道路前进。`);
				} else if (gettingPersonalAttention) {
					r.push(`${He} 本周对你产生了如此多的敬意，以至于 ${his} 自然的反应是稍有反弹，但既然你给予了 ${him} 个人关注，你的魅力气场阻止了这一点。`);
				} else if (slave.devotion < 95) {
					r.push(`So many things served to drive ${him} into subservience this week that ${his} mind <span class="devotion dec">rebounds a little.</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				}
			}
		} else {
			if (slave.devotion >= (slave.oldDevotion + 5)) {
				if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
					r.push(`不过 ${he} made progress this week, <span class="devotion dec">it is limited by ${his} arrogance.</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				} else if (slave.behavioralFlaw === BehavioralFlaw.BITCHY && canTalk(slave)) {
					r.push(`不过 ${he} made progress this week, <span class="devotion dec">it is limited by the independence ${he} 通过冷嘲热讽重新获得。</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				} else if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
					r.push(`不过 ${he} made progress this week, <span class="devotion dec">it is limited by the independence ${he} regains through reliance on ${his} faith.</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				} else if (slave.behavioralFlaw === BehavioralFlaw.LIBERATED) {
					r.push(`不过 ${he} made progress this week, <span class="devotion dec">it is limited by the independence ${he} retains due to ${his} 认为这是错误的道德信念。</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				}
			}
		}

		// CAPS ON TRUST GAIN
		const trustCap = slave.oldTrust + 5;
		if (slave.tankBaby === 1) {
			r.push(`Any natural doubts ${he} has are overcome by ${his} conditioning in the incubation facility; ${he} cannot resist trusting ${his} owner.`);
		} else if (slave.trust >= trustCap) {
			if (slave.trust >= -20) {
				if (slave.devotion < -20 && slave.trust > 20) {
					r.push(`Any doubts ${he} harbors are overcome by ${his} faith in ${himself}, and ${he} 决定认定你毫无威胁。`);
				} else if (V.arcologies[0].FSChattelReligionist >= random(1, 100)) {
					r.push(`Any natural doubts ${he} harbors are overcome by ${his} belief in Chattel Religionism, and ${he} does not resist ${his} 在通往完全信任你的道路上取得了进展。`);
				} else if (gettingPersonalAttention) {
					r.push(`${He} 本周对你产生了如此多的信任，以至于 ${his} natural reaction is to doubt ${himself}, but since you're giving ${him} personal attention, ${he} decides to trust ${his} understanding of your will.`);
				} else if (slave.trust < 95) {
					r.push(`${He} 本周对你产生了如此多的信任，以至于 ${he} <span class="trust dec">draws back a little</span> out of self-doubt.`);
					slave.trust = trustCap;
				}
			} else if (slave.behavioralFlaw === BehavioralFlaw.ODD && slave.collar !== "shock punishment") {
				r.push(`不过 ${he} made progress this week, <span class="trust dec">it is limited by ${his} preoccupation with ${his} own oddities.</span>`);
				slave.trust = trustCap;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function devotionReport(slave) {
		let energyPlus = 0;

		if (slave.devotion > 100 && slave.trust > 100) {
			r.push(`${His} perfect devotion and trust <span class="reputation inc">improve your reputation.</span>`);
			repX(10 * (slave.devotion - 100), "slavesViewOfPC", slave);
			repX(10 * (slave.trust - 100), "slavesViewOfPC", slave);
			if (slave.energy <= 50 && App.Utils.sexAllowed(slave, PC)) {
				energyPlus += Math.trunc((slave.trust + slave.devotion) - 200);
			}
			slave.devotion = 100;
			slave.trust = 100;
		} else {
			if (slave.devotion > 100) {
				if (slave.trust < 100 && slave.trust > 20) {
					slave.trust += Math.trunc((slave.devotion - 100) * 5) / 10;
				} else if (slave.energy <= 50 && App.Utils.sexAllowed(slave, PC)) {
					energyPlus += Math.trunc(slave.devotion - 100);
				} else {
					r.push(`${His} extreme devotion <span class="reputation inc">improved your reputation.</span>`);
					repX(10 * (slave.devotion - 100), "slavesViewOfPC", slave);
				}
				slave.devotion = 100;
			} else if (slave.devotion > 95) {
				slave.devotion = 100;
			} else if (slave.devotion < -95) {
				slave.devotion = -100;
			}
			if (slave.trust > 100) {
				if (slave.devotion < 100 && slave.devotion > 20) {
					slave.devotion += Math.trunc(slave.trust - 100);
				} else if (slave.devotion < -20) {
					r.push(`${His} blatant disregard for your rule <span class="reputation dec">damages your reputation.</span>`);
					repX(-30 * (slave.trust - 100), "slavesViewOfPC", slave);
				} else if (slave.energy <= 50 && App.Utils.sexAllowed(slave, PC)) {
					energyPlus += Math.trunc(slave.trust - 100);
				} else {
					r.push(`${His} extreme trust <span class="reputation inc">improved your reputation.</span>`);
					repX(10 * (slave.trust - 100), "slavesViewOfPC", slave);
				}
				slave.trust = 100;
			} else if (slave.trust > 95) {
				slave.trust = 100;
			} else if (slave.trust < -95) {
				slave.trust = -100;
			}
		}
		if (energyPlus > 0) {
			r.push(`${His} confidence in ${his} sexuality <span class="libido inc">improved ${his} low sex drive.</span>`);
			slave.energy += energyPlus;
		}
		if (slave.devotion > 95) {
			r.push(`${slave.slaveName}'s <span class="devotion worship">worshipfulness is beyond improvement,</span> and ${his}`);
		} else if (slave.devotion > 50) {
			if (slave.devotion > slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="devotion accept">devotion increased</span> and ${his}`);
			} else if (slave.devotion === slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="devotion ambivalent">devotion did not change</span> and ${his}`);
			} else {
				r.push(`${slave.slaveName}'s <span class="devotion resistant">devotion dropped</span> and ${his}`);
			}
		} else if (slave.devotion >= -20) {
			if (slave.devotion > slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="devotion inc">regard for you increased</span> and ${his}`);
			} else if (slave.devotion === slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="noteworthy">regard for you did not change</span> and ${his}`);
			} else {
				r.push(`${slave.slaveName}'s <span class="devotion dec">regard for you dropped</span> and ${his}`);
			}
		} else {
			if (slave.devotion > slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="devotion inc">resistance dropped</span> and ${his}`);
			} else if (slave.devotion === slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="noteworthy">resistance did not change</span> and ${his}`);
			} else {
				r.push(`${slave.slaveName}'s <span class="devotion dec">resistance increased</span> and ${his}`);
			}
		}
		if (slave.devotion < -20) {
			if (slave.trust > 95) {
				r.push(`<span class="defiant full">对你的恐惧已不复存在。</span>`);
			} else if (slave.trust > 20) {
				if (slave.trust > 20 && slave.trust > slave.oldTrust) {
					r.push(`<span class="defiant inc">fear of you</span> dropped this week.`);
				} else if (slave.trust > 20 && slave.trust === slave.oldTrust) {
					r.push(`<span class="noteworthy">fear did not change</span> this week.`);
				} else {
					r.push(`<span class="improvement">fear increased</span> this week.`);
				}
			} else {
				if (slave.trust > slave.oldTrust) {
					r.push(`<span class="mediumaquamarine">fear dropped</span> this week.`);
				} else if (slave.trust === slave.oldTrust) {
					r.push(`<span class="noteworthy">fear did not change</span> this week.`);
				} else {
					r.push(`<span class="trust dec">fear increased</span> this week.`);
				}
			}
		} else {
			if (slave.trust > 95) {
				r.push(`<span class="trust prof-trusting">trust in you is total.</span>`);
			} else if (slave.trust > 20) {
				if (slave.trust > 20 && slave.trust > slave.oldTrust) {
					r.push(`<span class="trust inc">trust improved</span> this week.`);
				} else if (slave.trust > 20 && slave.trust === slave.oldTrust) {
					r.push(`<span class="noteworthy">trust did not change</span> this week.`);
				} else {
					r.push(`<span class="trust dec">trust dropped</span> this week.`);
				}
			} else {
				if (slave.trust > slave.oldTrust) {
					r.push(`<span class="trust inc">fear dropped</span> this week.`);
				} else if (slave.trust === slave.oldTrust) {
					r.push(`<span class="noteworthy">fear did not change</span> this week.`);
				} else {
					r.push(`<span class="trust dec">fear increased</span> this week.`);
				}
			}
		}

		if (slave.devotion > 50 && slave.oldDevotion <= 50) {
			r.push(`<span class="positive">${He} has gone from accepting ${his} 地位提升至对你全心奉献！</span>`);
			slave.devotion += 1;
		} else if (slave.devotion > 20 && slave.oldDevotion <= 20) {
			r.push(`<span class="positive">${He} 对你的态度已从无所谓转变为接受你对她的所有权 ${him}!</span>`);
			slave.devotion += 1;
		} else if (slave.devotion >= -20 && slave.oldDevotion < -20) {
			r.push(`<span class="positive">${He} 对你的态度已从厌恶转变为无所谓！</span>`);
			slave.devotion += 1;
		} else if (slave.devotion >= -50 && slave.oldDevotion < -50) {
			r.push(`<span class="positive">${He} 对你的态度已从憎恨转变为仅仅是厌恶！</span>`);
			slave.devotion += 1;
		}

		if (slave.devotion < -20) {
			if (slave.trust > 50 && slave.oldTrust <= 50) {
				r.push(`<span class="warning">${He} 对你的态度已从小心翼翼转变为公然反抗！</span>`);
				slave.trust++;
			} else if (slave.trust > 20 && slave.oldTrust <= 20) {
				r.push(`<span class="noteworthy">${He} 对你的态度已从害怕转变为仅仅是对你小心翼翼！</span>`);
				slave.trust++;
			} else if (slave.trust >= -20 && slave.oldTrust < -20) {
				r.push(`<span class="noteworthy">${He} 已经从害怕你变成了仅仅畏惧你！</span>`);
				slave.trust++;
			} else if (slave.trust >= -50 && slave.oldTrust < -50) {
				r.push(`<span class="noteworthy">${He} 已经从极度恐惧变成了仅仅害怕你！</span>`);
				slave.trust++;
			}
		} else {
			if (slave.trust > 50 && slave.oldTrust <= 50) {
				r.push(`<span class="positive">${He} 已经从在你身边小心翼翼变成了信任你！</span>`);
				slave.trust += 1;
			} else if (slave.trust > 20 && slave.oldTrust <= 20) {
				r.push(`<span class="positive">${He} 对你的态度已从害怕转变为仅仅是对你小心翼翼！</span>`);
				slave.trust += 1;
			} else if (slave.trust >= -20 && slave.oldTrust < -20) {
				r.push(`<span class="positive">${He} 已经从害怕你变成了仅仅畏惧你！</span>`);
				slave.trust += 1;
			} else if (slave.trust >= -50 && slave.oldTrust < -50) {
				r.push(`<span class="positive">${He} 已经从极度恐惧变成了仅仅害怕你！</span>`);
				slave.trust += 1;
			}
		}

		if (slave.trust < -20 && slave.oldTrust >= -20) {
			if (slave.devotion <= 20) {
				r.push(`<span class="positive">${He} 已经从仅仅畏惧你变成了主动害怕你！</span>`);
				slave.trust -= 2;
			}
		}
		if (V.debugMode) {
			r.push(`(Devotion: ${slave.devotion - slave.oldDevotion}; Trust: ${slave.trust - slave.oldTrust})`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function finalChanges(slave) {
		// done stealthily to make the slave's progression seem natural
		if (slave.rudeTitle === 1 && slave.devotion >= -50) {
			slave.custom.title = "";
			slave.custom.titleLisp = "";
			slave.rudeTitle = 0;
		}
	}
};
