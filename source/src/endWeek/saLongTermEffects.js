/**
 * @param {FC.ReportSlave} slave
 * @returns {DocumentFragment}
 */
App.SlaveAssignment.longTermEffects = function saLongTermEffects(slave) {
	const r = [];

	const gigantomastiaMod = getMastiaMod(slave);
	const rearQuirk = slave.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const uterineHypersensitivityMod = slave.geneticQuirks.uterineHypersensitivity === 2 ? 2 : 1;
	const oldEnergy = slave.energy;

	const {
		he, him, his, himself, He, His,
	} = getPronouns(slave);

	if (slave.fuckdoll > 0) {
		fuckdollConversion(slave);
	}
	if (hasSurgeryRule(slave, V.defaultRules) && slave.useRulesAssistant === 1 && slave.indentureRestrictions < 2 && V.cash > 0) {
		r.push(rulesAutosurgery(slave));
	}
	r.push(App.SlaveAssignment.clothes(slave));
	r.push(App.SlaveAssignment.longTermMentalEffects(slave));
	piercingEffects(slave);
	if (slave.lactation >= 2 || (slave.lactation > 0 && slave.lactationAdaptation >= 100)) {
		heavyLactationEffects(slave);
	}
	implantEffects(slave);
	if (slave.diet === Diet.MUSCLE) { // Why is this here? Probably something to do with hormones.
		muscleBuildingEffects(slave);
	}
	if (slave.aphrodisiacs > random(0, 2)) {
		aphrodisiacEffects(slave);
	}
	hormoneBalance(slave); // includes App.SlaveAssignment.hormonesEffects()
	if (slave.pubertyXX === 0 || slave.pubertyXY === 0) {
		puberty(slave);
	}
	r.push(App.SlaveAssignment.pregnancy(slave));
	if (slave.bellyFluid >= 1500) {
		r.push(App.SlaveAssignment.inflation(slave));
		inflationEffects(slave);
	}
	bellySagging(slave);
	bellyImplantStuff(slave);
	if (slave.fetish !== Fetish.MINDBROKEN) {
		mindbreak(slave);
		if (slave.fuckdoll === 0) {
			mentalTension(slave);
			if (!canTalk(slave)) {
				noTalkingFixesFlaws(slave);
			}
			if (slave.breedingMark === 1 && V.propOutcome === 1) {
				breedingMark(slave);
			}
			solidSlaveFoodEffects(slave);
		}
	}
	r.push(App.SlaveAssignment.saSocialEffects(slave).report());
	if (slave.fuckdoll === 0) { // swap to fuckdoll suit in the future
		brandEffects(slave);
		if (slave.fetish !== Fetish.MINDBROKEN) {
			disabilityEffects(slave);
		}
	}
	r.push(App.SlaveAssignment.longTermPhysicalEffects(slave));
	anaphrodisiacEffects(slave, oldEnergy); // must come after all .energy gains!
	if (slave.accent > 0 && slave.fetish !== Fetish.MINDBROKEN) {
		languageLearning(slave);
	}
	if (slave.prestige > 0) {
		prestige(slave);
	}
	pornEffects(slave);
	age(slave);
	if (FutureSocieties.isActive('FSRestart')) {
		pregnancyCheck(slave);
	}
	if (slave.preg > slave.pregData.normalBirth / 8) {
		mainLaborTriggers(slave);
	}
	endWeekHealthDamage(slave); // contained in healthFunctions.js
	slaveDeath(slave);
	if ((slave.hStyle !== "shaved" && slave.hStyle !== "buzzcut" && slave.hStyle !== "trimmed" && slave.hStyle !== "pixie cut" && slave.hStyle !== "bob cut") && slave.bald !== 1 && slave.haircuts === 0) {
		hairGrowth(slave);
	}

	const frag = document.createDocumentFragment();
	$(frag).append(...App.Events.spaceSentences(r));
	return frag;

	/**
	 * Calculate current total base of the slave's boobs, since it'll be changing throughout the passage
	 * @param {FC.SlaveState} slave
	 *
	 */
	function boobSize(slave) {
		return App.Medicine.fleshSize(slave, 'boobs');
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function fuckdollConversion(slave) {
		if (slave.fuckdoll >= 100) {
			r.push(`${He} 完全适应了穿着Fuckdoll服装的生活。`);
		} else {
			if (slave.fuckdoll <= 5) {
				r.push(`This is ${his} 作为活体性玩具的第一周。 ${He} is <span class="devotion dec">utterly terrified</span> 因为想到余生都要度过 ${his} life like this. ${He} is <span class="fuckdoll">forced to adapt</span> to life as a Fuckdoll. ${He} must remain still, and do ${his} 最好配合任何引导你的人 ${him} by touch. When ${he} obeys commands relayed by ${his} suit, ${he} is rewarded with orgasms; when ${he} does not, ${he} is punished with pain.`);
				slave.trust -= 10;
				if (slave.skill.entertainment > 50) {
					r.push(`${He} <span class="stat drop">在完全禁闭的巨大压力下开始忘记${his}的娱乐技巧</span>。`);
					slave.skill.entertainment = 50;
				}
			} else if (slave.fuckdoll <= 15) {
				r.push(`这是${his}作为活体性玩具的第二周。${His}套装继续对${his}进行活体性玩具训练，<span class="fuckdoll">迫使${him}接受${he}所遭受的任何对待</span>。尽管套装在一定程度上能够抵抗不可接受的动作，并且内置镣铐可将玩具固定在任意想要的姿势，但如果${he}试图做出任何抵抗，性偶现在会受到严厉惩罚。`);
				if (slave.skill.whoring > 50) {
					r.push(`${He} <span class="stat drop">失去了${his}优雅的宫廷礼仪，</span>因为${he}现在唯一需要记住的就是如何被使用。`);
					slave.skill.whoring = 50;
				}
			} else if (slave.fuckdoll <= 25) {
				r.push(`这周 ${he} <span class="fuckdoll">学习最基础的指令</span> ${his} 服饰能传递的那些，用于简单姿势的指令。`);
				if (isAmputee(slave)) {
					r.push(`这些非常简单，因为${he}缺少四肢。`);
				} else {
					r.push(`一个命令让${him}保持站立，但将${his}的臀部翘起，以提供${his}的后洞。另一个命令则要求${him}立刻趴下`);
					if (hasAllLimbs(slave)) {
						r.push(`on all fours`);
					} else {
						r.push(`to the floor`);
					}
					r.push(`并且弓起 ${his} 的背，同时献上 ${his} 的脸洞和`);
					if (slave.vagina > -1) {
						r.push(`lower holes.`);
					} else {
						r.push(`rear hole.`);
					}
				}
				if (slave.behavioralQuirk !== BehavioralQuirk.NONE) {
					r.push(`除了使用之外没有任何刺激，${he} <span class="stat drop">很快就忘记了过去是什么让 ${his} 的行为显得特别。</span>`);
					slave.behavioralQuirk = BehavioralQuirk.NONE;
				}
				if (slave.career !== "a Fuckdoll") {
					r.push(`${His}的程序性记忆已在很大程度上被音调指令覆盖；<span class="noteworthy">${his}唯一有意义的职业经历如今是作为活体性玩具的职业。</span>`);
					slave.career = "a Fuckdoll";
				}
			} else if (slave.fuckdoll <= 35) {
				r.push(`本周 ${he} <span class="fuckdoll">学习更高级的姿势指令。</span>`);
				if (!hasAnyLegs(slave)) {
					r.push(`这些仍然相当简单，因为${he}缺乏`);
					if (isAmputee(slave)) {
						r.push(`limbs.`);
					} else {
						r.push(`双腿。`);
					}
				} else {
					r.push(`${He} 练习穿着这套服装必不可少的高跟鞋保持平衡，并学会站着从腰部一路弯下去，同时保持 ${his}`);
					if (!hasBothLegs(slave)) {
						r.push(`leg`);
					} else {
						r.push(`legs`);
					}
					r.push(`直直地，把${his}脸上的孔洞和${his}`);
					if (slave.vagina > -1) {
						r.push(`lower holes`);
					} else {
						r.push(`rear hole`);
					}
					r.push(`在方便的腰部高度。`);
				}
				if (slave.sexualQuirk !== SexualQuirk.NONE) {
					r.push(`${His}的性生活现在只包括进入${his}孔洞的东西。${He}学会渴望任何形式的利用，因为没有别的东西能打断无尽的无聊。${He} <span class="red">很快忘记了曾经让${his}的性倾向与众不同的东西。</span>`);
					slave.sexualQuirk = SexualQuirk.NONE;
				}
			} else if (slave.fuckdoll <= 45) {
				r.push(`本周${he} <span class="fuckdoll">从${his}套装学会了基本性指令</span>。通常，如果有东西插入${his}`);
				if (slave.vagina > -1) {
					r.push(`holes,`);
				} else {
					r.push(`lower hole,`);
				}
				r.push(`${he}要放松。如果给出具体指令，${he}会被训练有节奏地收紧`);
				if (slave.vagina > -1) {
					r.push(`${his} holes,`);
				} else {
					r.push(`the hole,`);
				}
				r.push(`按摩着里面的东西。`);
				if (slave.skill.vaginal > 25) {
					r.push(`通过训练这种简单的动作，<span class="stat drop">很快教会了${him}忽略${his}的阴道才能。</span>`);
					slave.skill.vaginal = 25;
				}
				if (slave.skill.anal > 25) {
					r.push(`${He}被迫以${he}所能达到的最大力度使用${his}的括约肌，${he}<span class="stat drop">很快就忘掉了所有肛门上的讲究。</span>`);
					slave.skill.anal = 25;
				}
			} else if (slave.fuckdoll <= 55) {
				r.push(`本周，${he}<span class="fuckdoll">从${his}的套装中学到了更多基本性爱指令</span>。通常，如果有东西插入${his}的喉咙，${he}应当放松并接受口交抽插。如果给出了具体指令，${he}会被教导以${he}所能做到的最大力度吸吮，否则将受到惩罚。`);
				if (slave.skill.oral > 25) {
					r.push(`被训练得如此用力地吸吮，<span class="stat drop">会迅速抹去${his}更细腻的口部习惯。</span>`);
					slave.skill.oral = 25;
				}
				if (slave.behavioralFlaw !== BehavioralFlaw.NONE) {
					r.push(`${He}现在为了避免惩罚而服从${his}的套装已经太久，以至于<span class="flaw break">${he}失去了任何以独特方式违规胡闹的倾向。</span>`);
					slave.behavioralFlaw = BehavioralFlaw.NONE;
				}
			} else if (slave.fuckdoll <= 65) {
				r.push(`本周 ${he} <span class="fuckdoll">receives training for finer arousal control</span> from ${his} suit. ${He} 现在可以在使用前先热身，以使 ${him} as desperate as possible; or ${he} 可以被加热后任其受苦。`);
				if (slave.fetishStrength > 50) {
					r.push(`${He}现在对任何刺激都如此渴求，以至于${he}<span class="fetish loss">开始忘记曾经是什么唤起了${him}。</span>${He}现在想要${he}能得到的一切。`);
					slave.fetishStrength = 50;
				}
				if (slave.sexualFlaw !== SexualFlaw.NONE) {
					r.push(`${He}受过训练，能彻底机械地服从，<span class="flaw break">完全消除了${his}的性方面缺陷。</span>`);
					slave.sexualFlaw = SexualFlaw.NONE;
				}
				if (canAchieveErection(slave)) {
					r.push(`${He} 被训练成在命令下勃起，能够忍受被 ${his} 的阴茎骑乘任意长时间，按要求射精，或在被命令时克制不射精。`);
					if (slave.skill.penetrative > 25) {
						r.push(`由于${his}的鸡巴如今只是这套装束的普通配件，${he} <span class="stat drop">很快就丧失了${he}曾经拥有的细腻技巧。</span>`);
						slave.skill.penetrative = 25;
					}
				}
			} else if (slave.fuckdoll <= 75) {
				r.push(`本周，${he} <span class="fuckdoll">开始从${his}套装那里学习更高级的指令</span>。${He}学会了一条指令，命令${him}在插入式性爱中扮演更主动的角色。当这条指令下达时，${he}必须抵着任何……与${himself}交合`);
				if (V.PC.dick !== 0) {
					r.push(`cocks`);
				} else {
					r.push(`phalli`);
				}
				r.push(`目前在${him}里面的，尽${he}所能地用力。`);
				if (slave.fetish !== Fetish.NONE && slave.fetish !== Fetish.MINDBROKEN) {
					r.push(`${He} <span class="fetish loss">完全不再保留任何性偏好</span>。${He}只想被插入。`);
					slave.fetish = Fetish.NONE;
					slave.fetishStrength = 0;
				}
				if (slave.intelligence + slave.intelligenceImplant > 50) {
					r.push(`${He}曾经极为聪慧，但把${his}的全部心智能力都集中在简单的音调指令上，<span class="stat drop">使${his}的智力变得迟钝。</span>`);
					slave.intelligence -= 30;
				}
			} else if (slave.fuckdoll <= 85) {
				r.push(`这周 ${he} <span class="fuckdoll">从 ${his} 的西装那里学习一些更高级的指令。</span>`);
				if (isAmputee(slave)) {
					r.push(`如果将${his}无四肢的躯干放在肉棒上并下达命令，${he}要尽${his}所能上下套弄。`);
				} else {
					r.push(`${He}学会了一条特殊指令：${he}要缓缓蹲下，将${himself}套在${him}下方的任何阳具上。一旦${his}的洞被填满，${he}就要上下颠动，用${his}的洞榨取那根阳具。`);
				}
				if (slave.skill.entertainment > 15) {
					r.push(`对于${him}来说，已经<span class="stat drop">没有娱乐，也没有优雅</span>了。${He}甚至听不到${his}孔洞发出的淫靡声响。`);
					slave.skill.entertainment = 15;
				}
				if (slave.skill.whoring > 15) {
					r.push(`${He}<span class="stat drop">完全不记得任何卖淫</span>的事情。${He}几乎记不起除了被强奸之外的任何事情。`);
					slave.skill.whoring = 15;
				}
				if (slave.intelligence + slave.intelligenceImplant > 15) {
					r.push(`在这种治疗的压力下，${His} <span class="stat drop"> 的心智持续退化 </span>。`);
					slave.intelligence -= 40;
				}
				if (slave.intelligenceImplant !== 0) {
					r.push(`教育对${his}的新技能毫无用处，因此它<span class="stat drop">白白浪费了。</span>`);
					slave.intelligenceImplant = 0;
				}
			} else if (slave.fuckdoll <= 95) {
				r.push(`本周，${he} <span class="fuckdoll">开始${his}最终的改造</span>，变成完美的活体性玩具。${His}套装开始主动惩罚任何可检测到的精神活动，只要${him}不服从命令或没有被使用。`);
				if (slave.intelligence > -50) {
					r.push(`${He}曾经还算聪明，但这种治疗带来的巨大压力<span class="stat drop">压制了${his}连贯思考的能力。</span>`);
					slave.intelligence = -50;
				}
			}
			slave.fuckdoll = Math.clamp(slave.fuckdoll + 10, 0, 100);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function piercingEffects(slave) {
		let masochistic = 0;
		if (slave.piercing.vagina.weight > 1) {
			if (slave.vagina > -1 && slave.labia < 2 && random(1, 100) > 90) {
				r.push(`${his} 阴唇穿刺饰品的重量<span class="change positive">将 ${his} 的阴唇稍微拉长了一些。</span>`);
				slave.labia += 1;
			}
		}
		if (slave.piercing.nipple.weight === 1) {
			if (slave.nipples === NippleShape.TINY) {
				if (random(1, 100) > 95) {
					r.push(`${His}穿环让${his}的乳头一直保持半硬，而<span class="change positive">${his}的乳头已经有些拉长。</span>`);
					slave.nipples = NippleShape.CUTE;
				}
			} else if (slave.nipples === NippleShape.PARTIAL) {
				if (random(1, 100) > 70) {
					r.push(`${His} 个穿刺使 ${his} 个乳头一直处于半硬状态，这会导致 <span class="change positive"> 永久性突出。</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果它们还挺可爱的。`);
						slave.nipples = NippleShape.CUTE;
					} else {
						r.push(`原来它们又漂亮又蓬松。`);
						slave.nipples = NippleShape.PUFFY;
					}
					masochistic = 1;
				} else {
					r.push(`被${his}的穿刺物撑开并突出的${his}的乳头让人感到不舒服，这使${he}`);
					masochistic = 2;
				}
			} else if (slave.nipples === NippleShape.INVERTED) {
				if (random(1, 100) > 90) {
					r.push(`${His}的穿刺始终保持 ${his}的乳头半硬，最终 <span class="change positive">永久地突出它们。</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果它们大得惊人。`);
						slave.nipples = NippleShape.HUGE;
					} else {
						r.push(`原来它们又漂亮又蓬松。`);
						slave.nipples = NippleShape.PUFFY;
					}
					masochistic = 1;
				} else {
					r.push(`让${his}的乳头被${his}的穿刺突出地固定着是非常不舒服的，这使${he}`);
					masochistic = 2;
				}
			} else if (slave.nipples === NippleShape.FLAT) {
				if (random(1, 100) > 90) {
					r.push(`${His} 穿刺不断拉扯着 ${his} 的乳头，最终 <span class="change positive"> 防止这些脂肪小突起再次变平。</span>`);
					slave.nipples = NippleShape.HUGE;
				}
			}
		} else if (slave.piercing.nipple.weight === 2) {
			if (slave.nipples === NippleShape.TINY) {
				if (random(1, 100) > 80) {
					r.push(`${He}的乳头上穿满了金属，重量把乳头<span class="change positive">坠得又长又松。</span>`);
					slave.nipples = NippleShape.CUTE;
				}
			} else if (slave.nipples === NippleShape.PARTIAL) {
				if (random(1, 100) > 50) {
					r.push(`${He} 的乳房上装满了金属，以至于 ${his} 的乳头因为重量 <span class="change positive"> 永远突出。</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果它们还挺可爱的。`);
						slave.nipples = NippleShape.CUTE;
					} else {
						r.push(`原来它们又漂亮又蓬松。`);
						slave.nipples = NippleShape.PUFFY;
					}
					masochistic = 1;
				} else {
					r.push(`被${his}的穿刺物撑开并突出的${his}的乳头让人感到不舒服，这使${his}`);
					masochistic = 2;
				}
			} else if (slave.nipples === NippleShape.INVERTED) {
				if (random(1, 100) > 70) {
					r.push(`${He} 的乳房上装满了金属，以至于 ${his} 的乳头因为重量 <span class="change positive"> 永远突出。</span>`);
					if (random(1, 2) === 1) {
						r.push(`结果它们大得惊人。`);
						slave.nipples = NippleShape.HUGE;
					} else {
						r.push(`原来它们又漂亮又蓬松。`);
						slave.nipples = NippleShape.PUFFY;
					}
					masochistic = 1;
				} else {
					r.push(`让${his}的乳头被${his}的穿刺突出地固定着是非常不舒服的，这使${he}`);
					masochistic = 2;
				}
			} else if (slave.nipples === NippleShape.FLAT) {
				if (random(1, 100) > 50) {
					r.push(`${He}的胸部有这么多金属，以至于重量最终让${his}的乳头被<span class="change positive">拉伸开了。</span>`);
					slave.nipples = NippleShape.HUGE;
				}
			}
		}
		if (masochistic === 1) {
			if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
				r.push(`这是<span class="devotion inc">一段漫长且极其不适的经历，而${he}却对此感到兴奋。</span>`);
				slave.devotion += 4;
			} else {
				r.push(`这是<span class="devotion dec">一段漫长且极其不适的经历。</span>`);
				slave.devotion -= 4;
			}
		} else if (masochistic === 2) {
			if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
				r.push(`<span class="devotion inc">会对此兴奋。</span>`);
				slave.devotion += 2;
			} else {
				r.push(`<span class="devotion dec">憎恨。</span>`);
				slave.devotion -= 2;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function heavyLactationEffects(slave) {
		if (slave.nipples !== NippleShape.HUGE && slave.nipples !== NippleShape.FUCKABLE) {
			if (slave.nipples === NippleShape.TINY) {
				if (random(1, 100) > 70) {
					r.push(`拥有${his}大量乳汁生产被迫通过${his}细小的乳头<span class="change positive">拉伸并使其膨胀。</span>`);
					slave.nipples = NippleShape.CUTE;
				}
			} else if (slave.nipples === NippleShape.CUTE) {
				if (random(1, 100) > 80) {
					r.push(`${He} 的泌乳量非常大，以至于 ${his} 永久肿胀的乳头逐渐习惯了持续不断的乳汁流动。它们 <span class="change positive"> 变得肿胀 </span> 并且充满乳汁。`);
					slave.nipples = NippleShape.PUFFY;
				}
			} else if (slave.nipples === NippleShape.PARTIAL || slave.nipples === NippleShape.INVERTED) {
				if (random(1, 100) > 80) {
					r.push(`${He}的乳汁分泌得如此旺盛，以至于${his}肿胀的乳头几乎从未退回到内陷状态。泌乳已经<span class="change positive">永久性地使它们突出，</span>让它们变得肿胀而饱满。`);
					slave.nipples = NippleShape.PUFFY;
				}
			} else if (slave.nipples === NippleShape.FLAT) {
				if (random(1, 100) > 50) {
					r.push(`${He}的乳汁分泌得如此旺盛，以至于${his}肿胀的乳头几乎从未有机会恢复平坦。泌乳已经<span class="change positive">永久性地使它们膨胀，</span>让它们变得异常巨大。`);
					slave.nipples = NippleShape.HUGE;
				}
			} else {
				if (random(1, 100) > 90) {
					r.push(`泌乳已经<span class="change positive">将${his}的乳头</span>胀大到荒唐的尺寸，使${his}作为奶牛的身份显而易见，即使${his}胸前的水龙头没有喷涌乳汁。`);
					slave.nipples = NippleShape.HUGE;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function implantEffects(slave) {
		let implantsSwellBoobs = 0;
		const rapidCellGrowthMod = slave.geneMods.rapidCellGrowth ? 60 : 0;
		if (slave.boobsImplantType === SizingImplantType.STRING) {
			r.push(`${His} 字符植入物吸收液体，<span class="change positive">缓慢膨胀${his}乳房。</span>`);
			slave.boobsImplant += 50;
			slave.boobs += 50;
			const effect = random(1, 10);
			if (slave.boobs > 50000) {
				r.push(`由于它们已经大到 ${his} 身体所能承受的极限，便从中抽取了一些血清。`);
				slave.boobs -= 100;
				slave.boobsImplant -= 100;
			} else if (slave.boobsImplant > 25000 && effect >= 2) {
				r.push(`随着它们的生长，它们<span class="health dec">极大地刺激</span>${his}乳房的组织。`);
				healthDamage(slave, 20);
			} else if (slave.boobsImplant > 15000 && effect >= 3) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 10);
			} else if (slave.boobsImplant > 10000 && effect >= 4) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 10);
			} else if (slave.boobsImplant > 8000 && effect >= 5) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 10);
			} else if (slave.boobsImplant > 6000 && effect >= 6) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 10);
			} else if (slave.boobsImplant > 4500 && effect >= 7) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 10);
			} else if (slave.boobsImplant > 3000 && effect >= 8) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 7);
			} else if (slave.boobsImplant > 2000 && effect >= 9) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 5);
			} else if (slave.boobsImplant > 1000 && effect > 9) {
				r.push(`随着它们的成长，<span class="health dec">irritate</span>着${his}乳房的组织。`);
				healthDamage(slave, 3);
			}
		}
		if (slave.boobsImplant >= slave.boobs + slave.boobsMilk && slave.boobsImplant > 0) {
			/* catch in case breast implants get larger than boobs */
			r.push(`${His}的乳腺组织自然地<span class="change positive">拉伸和生长</span>，以更好地适应${his}的植入物`);
			slave.boobs = slave.boobsImplant + slave.boobsMilk + 10;
		} else if (slave.boobsImplant > 1000) {
			if (slave.boobs - slave.boobsImplant < 1000) {
				if (random(1, 100) > 60 - rapidCellGrowthMod) {
					implantsSwellBoobs = 1;
				}
			}
		} else if (slave.boobsImplant > 600) {
			if (slave.boobs - slave.boobsImplant < 500) {
				if (random(1, 100) > 60 - rapidCellGrowthMod) {
					implantsSwellBoobs = 1;
				}
			}
		} else if (slave.boobsImplant > 0) {
			if (slave.boobs - slave.boobsImplant < 300) {
				if (random(1, 100) > 60 - rapidCellGrowthMod) {
					implantsSwellBoobs = 1;
				}
			}
		}
		if (implantsSwellBoobs === 1) {
			if (slave.geneMods.rapidCellGrowth) {
				r.push(`${His}的改良乳腺组织<span class="change positive">拉伸并生长</span>，以适应${his}的植入物。`);
			} else {
				r.push(`${His}的乳腺组织自然地 <span class="change positive">伸展并生长 </span>以更好地适应 ${his}的植入物。`);
			}
			slave.boobs += 50;
		}
		if (slave.buttImplantType === "string") {
			r.push(`${His} 串状植入物吸收液体，<span class="change positive">使${his}的屁股缓慢膨胀。</span>`);
			slave.buttImplant += .25;
			slave.butt += .25;
			if (slave.butt + slave.buttImplant > 10 && slave.buttImplant > 1) {
				r.push(`由于它们大到${his}身体所能承受的程度，会从中抽取一些血清。`);
				slave.butt -= 1;
				slave.buttImplant -= 1;
			}
			const effect = random(1, 8);
			if (slave.buttImplant > 7 && effect >= 2) {
				r.push(`随着它们生长，它们会<span class="health dec">强烈刺激</span>${his}的脸颊组织。`);
				healthDamage(slave, 20);
			} else if (slave.buttImplant > 6 && effect >= 2) {
				r.push(`随着它们生长，它们会<span class="health dec">强烈刺激</span>${his}的脸颊组织。`);
				healthDamage(slave, 20);
			} else if (slave.buttImplant > 5 && effect >= 3) {
				r.push(`随着它们生长，它们会<span class="health dec">刺激</span>${his}脸颊的组织。`);
				healthDamage(slave, 10);
			} else if (slave.buttImplant > 4 && effect >= 4) {
				r.push(`随着它们生长，它们会<span class="health dec">刺激</span>${his}脸颊的组织。`);
				healthDamage(slave, 10);
			} else if (slave.buttImplant > 3 && effect >= 5) {
				r.push(`随着它们生长，它们会<span class="health dec">刺激</span>${his}脸颊的组织。`);
				healthDamage(slave, 5);
			} else if (slave.buttImplant > 2 && effect >= 6) {
				r.push(`随着它们生长，它们会<span class="health dec">刺激</span>${his}脸颊的组织。`);
				healthDamage(slave, 5);
			} else if (slave.buttImplant > 1 && effect >= 7) {
				r.push(`随着它们生长，它们会<span class="health dec">刺激</span>${his}脸颊的组织。`);
				healthDamage(slave, 3);
			} else if (slave.buttImplant > 0 && effect > 7) {
				r.push(`随着它们生长，它们会<span class="health dec">刺激</span>${his}脸颊的组织。`);
				healthDamage(slave, 3);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function muscleBuildingEffects(slave) {
		if (slave.muscles > 30) {
			if (slave.face - slave.faceImplant > 10 && random(1, 100) > 90 && slave.drugs === Drug.STEROID) {
				r.push(`${his}体内因${his}高强度、类固醇强化的训练而产生的所有激素<span class="change negative">使${his}的面部稍微硬朗了一些。</span>`);
				slave.face -= 5;
			}
			if (boobSize(slave) > 250) {
				if (random(1, 100) > 95) {
					r.push(`${his}体内因${his}高强度训练而产生的所有激素<span class="change negative">使${his}的乳房略微缩小。</span>`);
					slave.boobs -= 50;
				}
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function aphrodisiacEffects(slave) {
		let Effects = [];
		if (V.aphrodisiacUpgradeRefine !== 1) {
			if (slave.dick > 1 && slave.geneticQuirks.wellHung !== 2) {
				Effects.push("DickShrink");
			}
			if (slave.balls > 1) {
				Effects.push("BallsShrink");
			}
			if (slave.clit > 0 && slave.geneticQuirks.wellHung !== 2) {
				Effects.push("ClitSmaller");
			}
			if (slave.voice.isBetween(0, 3)) {
				Effects.push("VoiceHigher");
			}
			if (slave.vagina !== -1 && slave.ovaries !== 0 && slave.vaginaLube < 2) {
				Effects.push("VaginaWetter");
			}
			let rearQuirkDivider = rearQuirk === 0 ? 1 : rearQuirk;
			if (((slave.butt - slave.buttImplant) < 2 + rearQuirk) && (slave.geneMods.NCS === 0 || (random(1, 100) > 75 / rearQuirkDivider))) {
				Effects.push("ButtBigger");
			}
			if ((boobSize(slave) < 500 * gigantomastiaMod) && ((slave.geneMods.NCS === 0) || (random(1, 100) > 75 / gigantomastiaMod))) {
				Effects.push("BoobsBigger");
			}
			if (slave.face - slave.faceImplant <= 10) {
				Effects.push("FaceSofter");
			}
			if (slave.faceShape === FaceShape.MASC) {
				Effects.push("FaceSofterAndrogynous");
			} else if (slave.faceShape === FaceShape.ANDRO && slave.geneticQuirks.androgyny !== 2) {
				Effects.push("FaceNormal");
			}
		}
		if (slave.devotion <= 20) {
			Effects.push("Devoted");
		}
		if (slave.trust <= 20) {
			Effects.push("Trusting");
		}
		if (slave.attrXY < 95) {
			Effects.push("MaleAttracted");
		}
		if (slave.attrXX < 95) {
			Effects.push("FemaleAttracted");
		}
		if (slave.geneticQuirks.galactorrhea === 2 && random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
			slave.inappropriateLactation = 1;
		}
		if (Effects.length > 0) {
			switch (Effects.random()) {
				case "DickShrink":
					if (slave.geneMods.NCS === 1 && slave.dick > 2 && random(1, 100) > 25) {
						r.push(`对激素类催情剂的依赖与${his} <span class="ncs">NCS</span>相结合，使<span class="change negative">${his}的阴茎缩小得更加稚童化。</span>`);
						slave.dick -= 1;
					} else {
						r.push(`对激素类催情剂的依赖使<span class="change negative">${his}的阴茎萎缩。</span>`);
					}
					slave.dick -= 1;
					break;
				case "BallsShrink":
					if (slave.geneMods.NCS === 1 && slave.balls > 2 && random(1, 100) > 25) {
						r.push(`对激素类催情剂的依赖与${his} <span class="ncs">NCS</span>相结合，使<span class="change negative">${his}的睾丸缩小得更加稚童化。</span>`);
						slave.balls -= 1;
					} else {
						r.push(`对激素类催情剂的依赖使<span class="change negative">${his}的睾丸萎缩。</span>`);
					}
					slave.balls -= 1;
					break;
				case "VoiceHigher":
					r.push(`对激素类催情剂的依赖使<span class="change positive">${his}的声音更高、更女性化。</span>`);
					slave.voice += 1;
					break;
				case "VaginaWetter":
					r.push(`对基于荷尔蒙的春药的依赖使<span class="change positive">${his}的阴道产生更多自然润滑剂。</span>`);
					slave.vaginaLube += 1;
					break;
				case "ButtBigger":
					r.push(`对激素类催情剂的依赖使<span class="change positive">${his}臀部的天然尺寸增大。</span>`);
					slave.butt += 1;
					break;
				case "BoobsBigger":
					r.push(`对基于荷尔蒙的春药的依赖使<span class="change positive">的自然尺寸增加。${his}的胸部</span>`);
					slave.boobs += 100;
					break;
				case "FaceSofter":
					r.push(`对激素类催情剂的依赖使<span class="change positive">${his}的面部轮廓变得柔和、更加性感。</span>`);
					r.push(faceIncrease(slave, 10));
					break;
				case "FaceSofterAndrogynous":
					r.push(`对激素类催情剂的依赖使<span class="change positive">${his}的面容变得柔和，呈现出中性化。</span>`);
					slave.faceShape = FaceShape.ANDRO;
					break;
				case "FaceNormal":
					r.push(`对激素类催情剂的依赖使<span class="change positive">${his}的面容变得柔和，呈现出女性化。</span>`);
					slave.faceShape = FaceShape.NORMAL;
					break;
				case "ClitSmaller":
					if (slave.geneMods.NCS === 1 && slave.clit > 1 && random(1, 100) > 50) {
						r.push(`对激素类催情药的依赖与${his} <span class="ncs">NCS</span>相结合，使<span class="change negative">${his}的阴蒂缩小得更加幼态。</span>`);
						slave.clit -= 1;
					} else {
						r.push(`对基于荷尔蒙的春药的依赖使<span class="change negative">${his}阴蒂显著缩小。</span>`);
					}
					slave.clit -= 1;
					break;
				case "Devoted":
					r.push(`激素作用让${him}变得稍微更<span class="devotion inc">温顺。</span>`);
					slave.devotion += 1;
					break;
				case "Trusting":
					r.push(`激素作用让${him}变得稍微更<span class="trust inc">信任他人。</span>`);
					slave.trust += 1;
					break;
				case "MaleAttracted":
					r.push(`对激素类催情药的依赖，使${him}变得<span class="improvement">更受男性的吸引。</span>`);
					slave.attrXY += 3;
					break;
				case "FemaleAttracted":
					r.push(`对激素类催情剂的依赖使${him}变得<span class="improvement">对女性更加着迷。</span>`);
					slave.attrXX += 3;
					break;
				default:
					r.push(`错误：无效的催情剂成瘾效果：${Effects}`);
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function hormoneBalance(slave) {
		if (slave.diet === Diet.FEMALE) {
			slave.hormoneBalance += 4;
		} else if (slave.diet === Diet.FUTA) {
			if (slave.hormoneBalance > 0) {
				slave.hormoneBalance -= 8;
			} else if (slave.hormoneBalance < 0) {
				slave.hormoneBalance += 8;
			}
		} else if (slave.diet === Diet.MALE) {
			slave.hormoneBalance -= 4;
		}
		if (slave.drugs === Drug.FERTILITY) {
			slave.hormoneBalance += 4;
		} else if (slave.drugs === Drug.HORMONEFEMALE) {
			slave.hormoneBalance += 20;
		} else if (slave.drugs === Drug.HORMONEMALE) {
			slave.hormoneBalance -= 20;
		} else if (slave.drugs === Drug.GROWTESTICLE) {
			slave.hormoneBalance -= 4;
		} else if (slave.drugs === Drug.STEROID) {
			slave.hormoneBalance -= 4;
		} else if (slave.drugs === Drug.SUPERFERTILITY) {
			slave.hormoneBalance += 8;
		} else if (slave.drugs === Drug.HYPERTESTICLE) {
			slave.hormoneBalance -= 12;
		}
		if (slave.hormones === 1) {
			slave.hormoneBalance += 4;
		} else if (slave.hormones === 2) {
			slave.hormoneBalance += 12;
		} else if (slave.hormones === -1) {
			slave.hormoneBalance -= 4;
		} else if (slave.hormones === -2) {
			slave.hormoneBalance -= 12;
		}
		if (V.hormoneUpgradePower === 1) {
			if (slave.hormones === 1) {
				slave.hormoneBalance += 2;
			} else if (slave.hormones === 2) {
				slave.hormoneBalance += 6;
			} else if (slave.hormones === -1) {
				slave.hormoneBalance -= 2;
			} else if (slave.hormones === -2) {
				slave.hormoneBalance -= 6;
			}
		}
		if (slave.drugs === Drug.HORMONEENHANCE) {
			if (slave.hormones === 1) {
				slave.hormoneBalance += 4;
			} else if (slave.hormones === 2) {
				slave.hormoneBalance += 12;
			} else if (slave.hormones === -1) {
				slave.hormoneBalance -= 4;
			} else if (slave.hormones === -2) {
				slave.hormoneBalance -= 12;
			} else {
				slave.drugs = Drug.NONE;
				r.push(`${He} 未使用激素，因此 ${he} 已停用激素增强剂。`);
			}
			if (V.hormoneUpgradePower === 1) {
				if (slave.hormones === 1) {
					slave.hormoneBalance += 1;
				} else if (slave.hormones === 2) {
					slave.hormoneBalance += 3;
				} else if (slave.hormones === -1) {
					slave.hormoneBalance -= 1;
				} else if (slave.hormones === -2) {
					slave.hormoneBalance -= 3;
				}
			}
		}
		/* NCS helps primary sexual maturity */
		if (slave.geneMods.NCS === 1) {
			if (slave.genes === GenderGenes.FEMALE && slave.hormoneBalance > 0 && slave.pubertyXX === 0) {
				slave.hormoneBalance = Math.clamp(slave.hormoneBalance * 1.5, -400, 400);
			} else if (slave.genes === GenderGenes.MALE && slave.hormoneBalance < 0 && slave.pubertyXY === 0) {
				slave.hormoneBalance = Math.clamp(slave.hormoneBalance * 1.5, -400, 400);
			} else if ((slave.ovaries === 1 || slave.mpreg === 1) && slave.pubertyXX === 0) {
				slave.hormoneBalance += 20;
			} else if (slave.balls > 0 && slave.pubertyXY === 0) {
				slave.hormoneBalance -= 20;
			} else if (slave.genes === GenderGenes.FEMALE) {
				slave.hormoneBalance += 5;
			} else if (slave.genes === GenderGenes.MALE) {
				slave.hormoneBalance -= 5;
			}
		}
		/* androgyny really wants to sit around 0 and will fight changes to do so */
		if (slave.geneticQuirks.androgyny === 2) {
			if (slave.hormoneBalance > 6) {
				slave.hormoneBalance -= 10;
			} else if (slave.hormoneBalance < -6) {
				slave.hormoneBalance += 10;
			}
		}
		let supp = 0;
		if (slave.drugs !== Drug.HORMONEBLOCK) {
			r.push(App.SlaveAssignment.hormonesEffects(slave));
		} else if (slave.drugs === Drug.HORMONEBLOCK) {
			r.push(`${he}正在服用的激素阻断剂会抑制${his}激素，无论其是否天然。`);
			if (slave.energy > 20) {
				r.push(`${His} 的性欲也同样`);
				supp = 1;
				slave.energy--;
			}
			if (supp === 1) {
				if ((slave.attrXX !== 50 || slave.attrXY !== 50) && slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					r.push(`<span class="stat drop">受到抑制，</span>以及${he}<span class="stat drop">觉得具有性吸引力的东西。</span>不过这也未必是坏事，如果${he}觉得某种性行为令人反感的话。`);
				} else {
					r.push(`<span class="stat drop">被压制。</span>`);
				}
			} else if ((slave.attrXX !== 50 || slave.attrXY !== 50) && slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
				r.push(`${His}的<span class="stat drop">性趣味也被药物抑制，</span>不过如果${he}觉得某类性行为令人反感，这或许不是坏事。`);
			}
			if (slave.attrXX > 50) {
				slave.attrXX--;
			} else if (slave.attrXX < 50) {
				slave.attrXX++;
			}
			if (slave.attrXY > 50) {
				slave.attrXY--;
			} else if (slave.attrXY < 50) {
				slave.attrXY++;
			}
			if (slave.hormoneBalance > 0) {
				slave.hormoneBalance -= 5;
			} else if (slave.hormoneBalance < 0) {
				slave.hormoneBalance += 5;
			}
		}

		if (slave.genes === GenderGenes.FEMALE) {
			if ((slave.ovaries === 1 || slave.mpreg === 1) && slave.pubertyXX > 0) {
				if (slave.balls > 0 && slave.ballType !== "sterile" && slave.pubertyXY > 0) {
					if (slave.hormoneBalance > 20) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance - 20) / 40);
					} else if (slave.hormoneBalance < 20) {
						slave.hormoneBalance += Math.ceil((20 - slave.hormoneBalance) / 40);
					}
				} else {
					if (slave.hormoneBalance > 60) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance - 60) / 40);
					} else if (slave.hormoneBalance < 60) {
						slave.hormoneBalance += Math.ceil((60 - slave.hormoneBalance) / 40);
					}
				}
			} else {
				if (slave.balls > 0 && slave.ballType !== "sterile" && slave.pubertyXY > 0) {
					if (slave.hormoneBalance > -20) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance + 20) / 40);
					} else if (slave.hormoneBalance < -20) {
						slave.hormoneBalance += Math.ceil((-20 - slave.hormoneBalance) / 40);
					}
				} else {
					if (slave.hormoneBalance > 20) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance - 20) / 40);
					} else if (slave.hormoneBalance < 20) {
						slave.hormoneBalance += Math.ceil((20 - slave.hormoneBalance) / 40);
					}
				}
			}
		} else if (slave.genes === GenderGenes.MALE) {
			if ((slave.ovaries === 1 || slave.mpreg === 1) && slave.pubertyXX > 0) {
				if (slave.balls > 0 && slave.ballType !== "sterile" && slave.pubertyXY > 0) {
					if (slave.hormoneBalance > 20) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance - 20) / 40);
					} else if (slave.hormoneBalance < 20) {
						slave.hormoneBalance += Math.ceil((20 - slave.hormoneBalance) / 40);
					}
				} else {
					if (slave.hormoneBalance > 40) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance - 40) / 40);
					} else if (slave.hormoneBalance < 40) {
						slave.hormoneBalance += Math.ceil((40 - slave.hormoneBalance) / 40);
					}
				}
			} else {
				if (slave.balls > 0 && slave.ballType !== "sterile" && slave.pubertyXY > 0) {
					if (slave.hormoneBalance > -40) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance + 40) / 40);
					} else if (slave.hormoneBalance < -40) {
						slave.hormoneBalance += Math.ceil((-40 - slave.hormoneBalance) / 40);
					}
				} else {
					if (slave.hormoneBalance > 20) {
						slave.hormoneBalance -= Math.ceil((slave.hormoneBalance - 20) / 40);
					} else if (slave.hormoneBalance < 20) {
						slave.hormoneBalance += Math.ceil((20 - slave.hormoneBalance) / 40);
					}
				}
			}
		}
		slave.hormoneBalance = Math.clamp(slave.hormoneBalance, -500, 500);
		if (slave.geneticQuirks.galactorrhea === 2 && random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
			slave.inappropriateLactation = 1;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function puberty(slave) {
		if (V.precociousPuberty === 1) {
			let earlyPubertyFlag = 0;
			let precocious = 0;
			if (slave.physicalAge < slave.pubertyAgeXX && (slave.ovaries === 1 || slave.mpreg === 1) && slave.pubertyXX === 0) { // Female type
				/* Just having NCS speeds precocious Puberty, but also hormonal puberty affects are
				* increased while secondary growth is suppressed
				*/
				if (slave.geneMods.NCS === 1) {
					precocious -= 0.8;
				}
				if (slave.diet === Diet.FEMALE || slave.diet === Diet.FUTA) {
					precocious -= 0.1;
				} else if (slave.diet === Diet.FERTILITY) {
					precocious -= 0.1;
				}
				if (slave.drugs === Drug.FERTILITY) {
					precocious -= 0.1;
				} else if (slave.drugs === Drug.HORMONEFEMALE) {
					precocious -= 1;
				} else if (slave.drugs === Drug.HORMONEMALE) {
					precocious += 1;
				} else if (slave.drugs === Drug.GROWTESTICLE) {
					precocious += 0.1;
				} else if (slave.drugs === Drug.STEROID) {
					precocious += 0.2;
					if (boobSize(slave) > 100 && random(1, 100) < 30 / gigantomastiaMod && gigantomastiaMod < 3) {
						if (slave.geneMods.NCS === 1 && boobSize(slave) > 300 && random(1, 100) > 25 * gigantomastiaMod) {
							r.push(`激素效应与${his} <span class="ncs">NCS</span>共同作用，使<span class="change negative">${his}的乳房缩小。</span>`);
							slave.boobs -= 50 / Math.floor(gigantomastiaMod);
							slave.energy += 1;
						} else {
							r.push(`${He} 感觉到 <span class="change negative">异常的平静感</span> 在 ${his} 腹部和乳房中。`);
						}
						slave.boobs -= 50 / Math.floor(gigantomastiaMod);
					}
					if (slave.geneMods.NCS === 0) {
						if (slave.clit < 2 && slave.vagina !== -1 && slave.dick === 0 && random(1, 100) < 10) {
							r.push(`${He}在${his}的阴蒂上感受到<span class="change positive">不寻常的温暖感</span>。`);
							slave.clit += 1;
						}
					}
				} else if (slave.drugs === Drug.SUPERFERTILITY) {
					precocious -= 0.5;
					if (slave.geneMods.NCS === 0) {
						r.push(`${He}感到<span class="change positive">一种不寻常的温暖感觉</span>在${his}的腹部和乳房中。`);
						if (boobSize(slave) < 400 * gigantomastiaMod && random(1, 100) < 30) {
							r.push(`${His}的乳房感觉<span class="change positive">沉重、炽热且敏感。</span>`);
							slave.boobs += 50;
							if (random(1, 100) < 10 && slave.boobShape !== BreastShape.PERKY && slave.boobShape !== BreastShape.SPHERICAL && slave.breastMesh !== 1) {
								slave.boobShape = BreastShape.PERKY;
							}
						}
						if (slave.hips < 2 && random(1, 100) < 10 * uterineHypersensitivityMod) {
							r.push(`${He} 感到 ${his} 的骨盆处有 <span class="change positive">轻微的奇异疼痛</span>。`);
							slave.hips += 1;
						}
						if (slave.butt < 4 && random(1, 100) < 10 + (5 * rearQuirk)) {
							r.push(`${He} 感到 ${his} 的臀部上有 <span class="change positive">一种奇异的重量</span>。`);
							slave.butt += 1;
						}
						if (slave.labia < 2 && slave.vagina !== -1 && random(1, 100) < 10) {
							r.push(`${He} 感到 ${his} 的阴唇有 <span class="change positive">一种异样的柔软触痛</span>。`);
							slave.labia += 1;
						}
					}
				} else if (slave.drugs === Drug.HYPERTESTICLE) {
					precocious += .5;
				}
				if (slave.hormones === 1) {
					precocious -= 0.1;
				} else if (slave.hormones === 2) {
					precocious -= 0.2;
				} else if (slave.hormones === -1) {
					precocious += 0.2;
				} else if (slave.hormones === -2) {
					precocious += 0.4;
				}
				if (slave.drugs === Drug.HORMONEENHANCE) {
					if (slave.hormones === 1) {
						precocious -= 0.1;
					} else if (slave.hormones === 2) {
						precocious -= 0.2;
					} else if (slave.hormones === -1) {
						precocious += 0.1;
					} else if (slave.hormones === -2) {
						precocious += 0.2;
					}
				} else if (slave.drugs === Drug.HORMONEBLOCK) {
					precocious += 1;
				}
				if (slave.geneticQuirks.neoteny >= 2) {
					precocious += 0.1;
				}
				if (slave.geneMods.NCS === 1) {
					precocious *= 2;
				}
				if (slave.geneticQuirks.progeria === 2) {
					precocious -= 10;
				}
				slave.pubertyAgeXX += precocious;
				if (slave.physicalAge < slave.pubertyAgeXX && slave.physicalAge > slave.pubertyAgeXX - 3 && slave.pubertyAgeXX < V.fertilityAge) {
					if (slave.geneMods.NCS === 0) {
						r.push(`${His}的身体出现了<span class="puberty">青春期提前</span>的迹象。`);
					} else {
						r.push(`常规扫描确认${his}的身体正走向<span class="puberty">青春期早期，</span>尽管并未真正显现出第二性征的迹象。`);
					}
					earlyPubertyFlag = 1;
				}
			}
			if (slave.physicalAge < slave.pubertyAgeXY && slave.balls >= 1 && slave.pubertyXY === 0) { // Male type
				precocious = 0;
				/* Just having NCS speeds precocious Puberty, but also hormonal puberty affects are increased while secondary growth is suppressed */
				if (slave.geneMods.NCS === 1) {
					precocious -= 0.8;
				}
				if (slave.diet === Diet.MALE || slave.diet === Diet.FUTA) {
					precocious -= 0.1;
				}
				if (slave.drugs === Drug.FERTILITY) {
					precocious += 0.2;
				} else if (slave.drugs === Drug.HORMONEFEMALE) {
					precocious += 1;
				} else if (slave.drugs === Drug.HORMONEMALE) {
					precocious -= 1;
				} else if (slave.drugs === Drug.GROWTESTICLE) {
					precocious -= 0.1;
				} else if (slave.drugs === Drug.STEROID) {
					precocious -= 0.2;
				} else if (slave.drugs === Drug.HYPERTESTICLE) {
					precocious -= 0.5;
					if (slave.geneMods.NCS === 0) {
						r.push(`${He}在${his}的 groin 感受到一种 <span class="change positive">不寻常的温暖感觉 </span>。`);
						if (slave.dick.isBetween(0, 4) && random(1, 100) < 30) {
							r.push(`${His} 阴茎感觉 <span class="change positive">沉重、炽热且过于敏感。</span>`);
							slave.dick += 1;
						}
						if (slave.balls < 4 && random(1, 100) < 30) {
							r.push(`${His}的睾丸感觉<span class="change positive">沉重、胀满且过度敏感。</span>`);
							slave.balls += 1;
						}
					}
				} else if (slave.drugs === Drug.SUPERFERTILITY) {
					precocious -= 1;
					if (slave.geneMods.NCS === 0) {
						r.push(`${He} 感觉到 <span class="change positive"> 不寻常的温暖感</span> 在 ${his} 的乳房中。`);
						if (boobSize(slave) < 400 * gigantomastiaMod && random(1, 100) < 30 && gigantomastiaMod < 3) {
							r.push(`${His} 的胸部感觉 <span class="change positive">hot 且敏感。</span>`);
							slave.boobs += 50;
							if (random(1, 100) < 10 && slave.boobShape !== BreastShape.PERKY && slave.boobShape !== BreastShape.SPHERICAL && slave.breastMesh !== 1) {
								slave.boobShape = BreastShape.PERKY;
							}
						}
						if (slave.hips < 2 && random(1, 100) < 10 * uterineHypersensitivityMod) {
							r.push(`${He} 感到 ${his} 的骨盆处有 <span class="change positive">轻微的奇异疼痛</span>。`);
							slave.hips += 1;
						}
						if (slave.butt < 4 && random(1, 100) < 10 + (5 * rearQuirk)) {
							r.push(`${He} 感到 ${his} 的臀部后方有 <span class="change positive">一种奇异的重量</span>。`);
							slave.butt += 1;
						}
					}
					if (slave.dick > 1 && random(1, 100) < 30) {
						if (slave.geneMods.NCS === 1 && slave.dick > 2 && random(1, 100) > 25) {
							r.push(`激素效应与${his} <span class="ncs">NCS</span>共同作用，使<span class="change negative">${his}的阴茎缩小。</span>`);
							slave.dick -= 1;
						} else {
							r.push(`${He} 感觉到 <span class="change negative"> 不寻常的轻盈感</span> 在 ${his} 的阴茎中。`);
						}
						slave.dick -= 1;
					}
					if (slave.balls > 1 && random(1, 100) < 30) {
						if (slave.geneMods.NCS === 1 && slave.balls > 2 && random(1, 100) > 25) {
							r.push(`激素效果与 ${his} <span class="ncs">NCS</span> 协同作用，导致 <span class="change negative">${his} 的睾丸缩小。</span>`);
							slave.balls -= 1;
						} else {
							r.push(`${He} 感到 ${his} 的阴囊处有 <span class="change negative">一种异样的空虚感</span>。`);
						}
						slave.balls -= 1;
					}
				}
				if (slave.hormones === 1) {
					precocious += 0.2;
				} else if (slave.hormones === 2) {
					precocious += 0.4;
				} else if (slave.hormones === -1) {
					precocious -= 0.1;
				} else if (slave.hormones === -2) {
					precocious -= 0.2;
				}
				if (slave.drugs === Drug.HORMONEENHANCE) {
					if (slave.hormones === 1) {
						precocious += 0.1;
					} else if (slave.hormones === 2) {
						precocious += 0.2;
					} else if (slave.hormones === -1) {
						precocious -= 0.1;
					} else if (slave.hormones === -2) {
						precocious -= 0.2;
					}
				} else if (slave.drugs === Drug.HORMONEBLOCK) {
					precocious += 1;
				}
				if (slave.geneticQuirks.neoteny >= 2) {
					precocious += 0.1;
				}
				if (slave.geneMods.NCS === 1) {
					precocious *= 2;
				}
				if (slave.geneticQuirks.progeria === 2) {
					precocious -= 10;
				}
				slave.pubertyAgeXY += precocious;
				if (slave.physicalAge < slave.pubertyAgeXY && slave.physicalAge > slave.pubertyAgeXY - 3 && slave.pubertyAgeXY < V.potencyAge && earlyPubertyFlag !== 1) {
					if (slave.geneMods.NCS === 0) {
						r.push(`${His}的身体出现了<span class="puberty">青春期提前</span>的迹象。`);
					} else {
						r.push(`常规扫描确认${his}的身体正走向<span class="puberty">青春期早期，</span>尽管并未真正显现出第二性征的迹象。`);
					}
				}
			}
		}
		/* puberty - not announced for allowing surprise pregnancy */
		if (slave.ovaries === 1 || slave.mpreg === 1) {
			if (slave.pubertyXX === 0) {
				if (slave.physicalAge >= slave.pubertyAgeXX) {
					slave.pubertyXX = 1;
					if (slave.geneticQuirks.gigantomastia === 3 && random(1, 100) < slave.hormoneBalance) {
						slave.geneticQuirks.gigantomastia = 2;
					}
					if (slave.geneticQuirks.macromastia === 3 && random(1, 100) < slave.hormoneBalance) {
						slave.geneticQuirks.macromastia = 2;
					}
					if (slave.geneticQuirks.galactorrhea === 3) {
						slave.geneticQuirks.galactorrhea = 2;
						if (random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
							slave.inappropriateLactation = 1;
						}
					}
				}
				if (V.menstruation === 1) {
					slave.fertPeak = 1;
				}
			}
		}
		if (slave.balls > 0 && slave.ballType !== "sterile") {
			if (slave.pubertyXY === 0) {
				if (slave.physicalAge >= slave.pubertyAgeXY) {
					slave.pubertyXY = 1;
					if (slave.geneticQuirks.galactorrhea === 3) {
						slave.geneticQuirks.galactorrhea = 2;
						if (random(1, 100) < slave.hormoneBalance && slave.lactation === 0) {
							slave.inappropriateLactation = 1;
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
	function inflationEffects(slave) {
		if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
			r.push(`${He}难以让${himself}一直装满`);
			switch (slave.inflationType) {
				case InflationLiquid.CUM:
				case InflationLiquid.FOOD:
				case InflationLiquid.MILK:
				case InflationLiquid.URINE:
				case InflationLiquid.WATER:
					r.push(slave.inflationType);
					break;
				default:
					r.push(`${slave.inflationType}s`);
			}
			r.push(`假肚子的重量压在 ${his} 肿胀的胃上，迫使它被取下。`);
			slave.bellyAccessory = "none";
		}
		if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
			if (slave.bellyFluid >= 10000) {
				if (slave.fetish !== Fetish.MASOCHIST && slave.sexualFlaw !== SexualFlaw.SELFHATING) {
					r.push(`被液体撑得如此膨胀，对${him}来说<span class="devotion dec">非常不舒服</span>。`);
					slave.devotion -= 3;
				}
				if (slave.fetish === Fetish.NONE && fetishChangeChance(slave) > random(0, 100)) {
					r.push(`如此圆润沉重的肚子让${him}<span class="fetish gain">开始幻想自己怀孕。</span>`);
					slave.fetish = Fetish.PREGNANCY;
					slave.fetishStrength = 10;
					slave.fetishKnown = 1;
				}
			} else if (slave.bellyFluid >= 1500) {
				if (slave.fetish === Fetish.HUMILIATION) {
					r.push(`不得不${canWalk(slave) ? `walk` : `lounge`} around with a belly full of`);
					switch (slave.inflationType) {
						case InflationLiquid.CUM:
						case InflationLiquid.FOOD:
						case InflationLiquid.MILK:
						case InflationLiquid.URINE:
						case InflationLiquid.WATER:
							r.push(slave.inflationType);
							break;
						default:
							r.push(`${slave.inflationType}s`);
					}
					r.push(`完全令人羞辱，而且`);
					if (slave.fetishKnown === 0) {
						r.push(`${he} 沉醉于这种关注。<span class="fetish gain">${He} 是个羞辱癖！</span>`);
						slave.fetishKnown = 1;
					} else {
						r.push(`${he} <span class="devotion inc">非常喜欢它。</span>`);
						slave.devotion += 2;
						if (slave.fetishStrength < 100) {
							r.push(`所有落在${his}隆起腹部的目光<span class="fetish inc">都进一步加深了${his}的恋物癖</span>。`);
							slave.fetishStrength++;
						}
					}
				} else {
					r.push(`不得不${canWalk(slave) ? `walk` : `lounge`} around with a belly full of`);
					switch (slave.inflationType) {
						case InflationLiquid.CUM:
						case InflationLiquid.FOOD:
						case InflationLiquid.MILK:
						case InflationLiquid.URINE:
						case InflationLiquid.WATER:
							r.push(slave.inflationType);
							break;
						default:
							r.push(`${slave.inflationType}s`);
					}
					r.push(`是<span class="devotion dec">完全羞辱性的。</span>`);
					slave.devotion -= 2;
					if (fetishChangeChance(slave) > random(0, 100)) {
						r.push(`然而，所有目光都落在 ${him} 和 ${his} 晃动的中段 <span class="fetish gain">让 ${him} 开始渴望被羞辱。</span>`);
						slave.fetish = Fetish.HUMILIATION;
						slave.fetishStrength = 10;
						slave.fetishKnown = 1;
					}
				}
			}
			const seed = random(1, 100);
			switch (slave.inflationType) {
				case InflationLiquid.CUM:
				case InflationLiquid.MILK:
					if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk === BehavioralQuirk.NONE && seed > 70) {
						r.push(`整个星期都用 ${slave.inflationType} 填满 ${his} 的肠胃 <span class="flaw gain">驱使 ${him} 走向暴食。</span>`);
						slave.behavioralFlaw = BehavioralFlaw.GLUTTONOUS;
					} else if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk === BehavioralQuirk.NONE && seed > 40) {
						if (slave.inflationType === InflationLiquid.CUM && slave.fetish === Fetish.CUMSLUT) {
							// cumsluts don't do this
						} else {
							r.push(`Filling ${his} guts with ${slave.inflationType} all week <span class="flaw gain">drives ${him} to hate eating and food.</span>`);
							slave.behavioralFlaw = BehavioralFlaw.ANOREXIC;
						}
					}
					break;
				case InflationLiquid.FOOD:
					if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk !== BehavioralQuirk.FITNESS && seed > 70) {
						r.push(`Stuffing ${his} face with food all week <span class="flaw gain">drives ${him} to gluttony.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.GLUTTONOUS;
					} else if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk !== BehavioralQuirk.FITNESS && seed > 40) {
						r.push(`Stuffing ${his} face with food all week <span class="flaw gain">drives ${him} to hate eating.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.ANOREXIC;
					}
					break;
			}
		}

		if (slave.bellyFluid >= 10000 && V.seeExtreme === 1 && slave.health.health <= -100 && slave.geneMods.rapidCellGrowth !== 1) {
			r.push(`${He} feels an <span class="health dec">unusual intense pain</span> in ${his} bloated belly.`);
			burst(slave);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function bellySagging(slave) {
		if (slave.belly >= 1000000) {
			if (slave.bellySag < 50) {
				slave.bellySag += 1;
				if (slave.preg > 0) {
					slave.bellySagPreg += 1;
				}
			} else if (slave.preg > 0 && slave.bellySagPreg < 50) {
				slave.bellySagPreg += 1;
			}
			if (slave.pregControl === GestationDrug.FAST) {
				slave.bellySag += 5;
				slave.bellySagPreg += 5;
			}
			if (slave.geneMods.rapidCellGrowth === 1) {
				slave.bellySag += 3;
				if (slave.preg > 0) {
					slave.bellySagPreg += 3;
				}
			}
		} else if (slave.belly >= 750000) {
			if (slave.bellySag < 30) {
				slave.bellySag += 0.7;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.7;
				}
			} else if (slave.preg > 0 && slave.bellySagPreg < 30) {
				slave.bellySagPreg += 0.7;
			}
			if (slave.pregControl === GestationDrug.FAST) {
				slave.bellySag += 2;
				slave.bellySagPreg += 2;
			}
			if (slave.geneMods.rapidCellGrowth === 1) {
				slave.bellySag += 1;
				if (slave.preg > 0) {
					slave.bellySagPreg += 1;
				}
			}
		} else if (slave.belly >= 600000) {
			if (slave.bellySag < 20) {
				slave.bellySag += 0.5;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.5;
				}
			} else if (slave.preg > 0 && slave.bellySagPreg < 20) {
				slave.bellySagPreg += 0.5;
			}
			if (slave.pregControl === GestationDrug.FAST) {
				slave.bellySag += 1;
				slave.bellySagPreg += 1;
			}
			if (slave.geneMods.rapidCellGrowth === 1) {
				slave.bellySag += 1;
				if (slave.preg > 0) {
					slave.bellySagPreg += 1;
				}
			}
		} else if (slave.belly >= 450000) {
			if (slave.bellySag < 15) {
				slave.bellySag += 0.4;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.4;
				}
			} else if (slave.preg > 0 && slave.bellySagPreg < 15) {
				slave.bellySagPreg += 0.4;
			}
			if (slave.pregControl === GestationDrug.FAST) {
				slave.bellySag += 0.6;
				slave.bellySagPreg += 0.6;
			}
			if (slave.geneMods.rapidCellGrowth === 1) {
				slave.bellySag += 0.5;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.5;
				}
			}
		} else if (slave.belly >= 300000) {
			if (slave.bellySag < 10) {
				slave.bellySag += 0.3;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.3;
				}
			} else if (slave.preg > 0 && slave.bellySagPreg < 10) {
				slave.bellySagPreg += 0.3;
			}
			if (slave.pregControl === GestationDrug.FAST) {
				slave.bellySag += 0.5;
				slave.bellySagPreg += 0.5;
			}
			if (slave.geneMods.rapidCellGrowth === 1) {
				slave.bellySag += 0.5;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.5;
				}
			}
		} else if (slave.belly >= 100000) {
			if (slave.bellySag < 10) {
				slave.bellySag += 0.2;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.2;
				}
			} else if (slave.preg > 0 && slave.bellySagPreg < 10) {
				slave.bellySagPreg += 0.2;
			}
			if (slave.pregControl === GestationDrug.FAST) {
				slave.bellySag += 0.3;
				slave.bellySagPreg += 0.3;
			}
			if (slave.geneMods.rapidCellGrowth === 1) {
				slave.bellySag += 0.3;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.3;
				}
			}
		} else if (slave.bellyPreg >= 10000 || slave.bellyImplant >= 10000) {
			if (slave.bellySag < 5) {
				slave.bellySag += 0.1;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.1;
				}
			} else if (slave.preg > 0 && slave.bellySagPreg < 5) {
				slave.bellySagPreg += 0.1;
			}
			if (slave.pregControl === GestationDrug.FAST) {
				slave.bellySag += 0.2;
				slave.bellySagPreg += 0.2;
			}
			if (slave.geneMods.rapidCellGrowth === 1) {
				slave.bellySag += 0.2;
				if (slave.preg > 0) {
					slave.bellySagPreg += 0.2;
				}
			}
		}
		if (slave.bellySagPreg > slave.bellySag) {
			slave.bellySagPreg = slave.bellySag;
		}

		if (slave.bellySag > 0 && slave.belly < 1500 && slave.geneMods.rapidCellGrowth !== 1) {
			if (slave.muscles > 95) {
				if (random(1, 100) > 1) {
					r.push(`${His} stretched, extreme muscles <span class="change positive">firm up readily</span> after`);
					if (slave.bellySagPreg > 0) {
						r.push(`${his} pregnancy.`);
						slave.bellySag -= 0.5;
						slave.bellySagPreg -= 0.5;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
							slave.bellySagPreg = 0;
						}
					} else {
						r.push(`长时间被严重撑胀。`);
						slave.bellySag -= 0.5;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
						}
					}
				}
			} else if (slave.muscles >= 30) {
				if (random(1, 100) > 20) {
					r.push(`${His} stretched, muscular belly <span class="change positive">firms up</span> after`);
					if (slave.bellySagPreg > 0) {
						r.push(`${his} pregnancy.`);
						slave.bellySag -= 0.4;
						slave.bellySagPreg -= 0.4;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
							slave.bellySagPreg = 0;
						}
					} else {
						r.push(`长时间被严重撑胀。`);
						slave.bellySag -= 0.4;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
						}
					}
				}
			} else if (slave.muscles >= 5) {
				if (random(1, 100) > 40) {
					r.push(`${His} stretched, toned belly <span class="change positive">firms up</span> after`);
					if (slave.bellySagPreg > 0) {
						r.push(`${his} pregnancy.`);
						slave.bellySag -= 0.3;
						slave.bellySagPreg -= 0.3;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
							slave.bellySagPreg = 0;
						}
					} else {
						r.push(`长时间被严重撑胀。`);
						slave.bellySag -= 0.3;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
						}
					}
				}
			} else {
				if (random(1, 100) > 60) {
					r.push(`${His} belly <span class="change positive">regains some firmness</span> after`);
					if (slave.bellySagPreg > 0) {
						r.push(`${his} pregnancy.`);
						slave.bellySag -= 0.2;
						slave.bellySagPreg -= 0.2;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
							slave.bellySagPreg = 0;
						}
					} else {
						r.push(`长时间被严重撑胀。`);
						slave.bellySag -= 0.2;
						if (slave.bellySag < 0) {
							slave.bellySag = 0;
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
	function bellyImplantStuff(slave) {
		if (slave.bellyImplant >= 5000) {
			if (slave.fuckdoll === 0) {
				if (slave.fetish !== Fetish.MINDBROKEN) {
					if ((slave.fetish === Fetish.NONE || slave.fetishStrength <= 10) && slave.devotion > 20 && random(1, 100) > 85) {
						r.push(`Having an implant simulating pregnancy drives ${him} to <span class="fetish gain">开始幻想自己真的怀孕了。</span>`);
						slave.fetish = Fetish.PREGNANCY;
						slave.fetishStrength = 10;
						slave.fetishKnown = 1;
					}
				}
			}
		} else if (slave.bellyImplant >= 1500) {
			if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
				r.push(`${His} implant rounded belly renders ${his} fake one moot.`);
				slave.bellyAccessory = "none";
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mindbreak(slave) {
		if (slave.trust < -95) {
			if (slave.devotion < -50) {
				if (V.week - slave.weekAcquired > 9) {
					if (slave.fuckdoll > 50) {
						r.push(`除了性用途之外被剥夺一切刺激，时间之长已超出人类心智所能承受, <span class="mindbreak">${he} has been irretrievably broken.</span>`);
						applyMindbroken(slave);
					} else if (!getPersonalAttention(slave.ID, "torture") || App.EndWeek.saVars.slaveTortured === "none") {  // exception handled in personalAttention
						if (random(1, 5) === 1) {
							r.push(`${He} 被当作性奴隶使用了太久，已经如此绝望，以至于 ${his} 身为奴隶的未来除了折磨别无其他，以至于 ${his} mind finally slips. <span class="mindbreak">${He} has been irretrievably broken.</span>`);
							applyMindbroken(slave);
						} else {
							r.push(`${He}'是如此不快乐和恐惧，以至于极度压力对 ${his} mind and body are unpredictable. This week,`);
							switch (random(1, 4)) {
								case 1:
									r.push(`<span class="devotion dec">${his} 对性奴役的仇恨不断自我强化。</span>`);
									slave.devotion -= 5;
									break;
								case 2:
									r.push(`<span class="health dec">${his} mental state was bad for ${his} health.</span>`);
									healthDamage(slave, 5);
									break;
								case 3:
									r.push(`<span class="change negative">${his} 面容又憔悴了一些。</span>`);
									slave.face -= 2;
									break;
								default:
									r.push(`${he} 设法熬了过来，没有留下持久伤害。`);
							}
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
	function mentalTension(slave) {
		const pcTraining = V.personalAttention.task === PersonalAttention.TRAINING && !onBedRest(V.PC, true);
		const attentionObjective = V.personalAttention.slaves?.find((s) => s.ID === slave.ID)?.objective;

		if (slave.behavioralFlaw === BehavioralFlaw.NONE) {
			if (slave.trust < -20 && slave.devotion <= 50) {
				if (random(1, 100) > 100 + slave.trust) {
					const effect = random(1, 4);
					r.push(`Being so afraid so constantly drives ${him} to find solace in`);
					if (pcTraining && ["build devotion", "health", "soften behavioral flaw", "soften sexual flaw", "learn skills"].includes(attentionObjective)) {
						r.push(`your attention. Relying on you for <span class="devotion inc">emotional support</span> strengthens ${his} <span class="trust inc">bond</span> with ${getWrittenTitle(slave)}.`);
						slave.devotion++;
						slave.trust++;
					} else if (effect === 1) {
						r.push(`self-denial. <span class="flaw gain">${He} has developed anorexia.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.ANOREXIC;
					} else if (effect === 2) {
						r.push(`stress eating. <span class="flaw gain">${He}'s now a nervous glutton.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.GLUTTONOUS;
					} else if (effect === 3) {
						r.push(`the scraps of prayer and superstition ${he} can remember from ${his} life before ${he} was a slave. <span class="flaw gain">${He}'s now religious.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.DEVOUT;
					} else {
						r.push(`现代哲学与教育的残存 ${he} can remember from ${his} life before ${he} was a slave. <span class="flaw gain">${He} feels mentally liberated.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.LIBERATED;
					}
				}
			}
		}
		if (slave.sexualFlaw === SexualFlaw.NONE) {
			if (slave.devotion < -20) {
				if (random(1, 500) > 500 + slave.devotion) {
					const effect = random(1, 6);
					r.push(`Being so angry at ${his} life as a sex slave has`);
					if (pcTraining && ["build devotion", "health", "soften behavioral flaw", "soften sexual flaw", "learn skills"].includes(attentionObjective)) {
						r.push(`forced ${him} to face ${his} problems with you. Lending ${him} support makes it <span class="devotion inc">a little more tolerable.</span>`);
						slave.devotion++;
					} else if (effect === 1) {
						r.push(`driven ${him} into <span class="flaw gain">sexual apathy.</span>`);
						slave.sexualFlaw = SexualFlaw.APATHETIC;
					} else if (effect === 2) {
						r.push(`convinced ${him} that the conservative parts of ${his} upbringing were right: sex is evil. <span class="flaw gain">${He}'s now repressed.</span>`);
						slave.sexualFlaw = SexualFlaw.REPRESSED;
					} else if (effect === 3) {
						r.push(`given ${him} a dread of being nude. <span class="flaw gain">${He}'s now shamefast.</span>`);
						slave.sexualFlaw = SexualFlaw.SHAMEFAST;
					} else if (effect === 4) {
						r.push(`deprived ${him} 维持性吸引乃至清洁的任何动机。 <span class="flaw gain">${He}'s now crude.</span>`);
						slave.sexualFlaw = SexualFlaw.CRUDE;
					} else if (effect === 5) {
						r.push(`driven ${him} 在高标准中寻求庇护。 <span class="flaw gain">${He}'s now judgemental.</span>`);
						slave.sexualFlaw = SexualFlaw.JUDGEMENT;
					} else {
						r.push(`convinced ${him} that sex is only this way here. Convinced that sexual slavery is wrong, <span class="flaw gain">${He}'s become sexually idealistic.</span>`);
						slave.sexualFlaw = SexualFlaw.IDEAL;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function noTalkingFixesFlaws(slave) {
		if (slave.behavioralFlaw === BehavioralFlaw.BITCHY) {
			r.push(`如果 ${he} has anything bitchy to say, <span class="green">no one can tell,</span> since ${he} can't talk.`);
		}
		if (slave.behavioralQuirk === BehavioralQuirk.CUTTING) {
			r.push(`如果 ${he} has anything witty to say, <span class="red">no one can tell,</span> since ${he} can't talk.`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function breedingMark(slave) {
		if (slave.devotion < -20) {
			r.push(`${He} 视社会精英的印记 <span class="devotion dec">with disgust</span> as it brands ${him} 不过是你的繁殖母狗。`);
			slave.devotion -= 10;
		} else if (slave.devotion <= 50) {
			r.push(`${He} 带有社会精英的印记，作为……的标志 ${his} superiority. As such, ${he} <span class="devotion dec">behaves like a spoiled child</span> and tries to have everything ${his} 方式。`);
			slave.devotion -= 5;
			if (slave.behavioralFlaw === BehavioralFlaw.NONE && slave.behavioralQuirk !== BehavioralQuirk.CONFIDENT) {
				r.push(`${He} has become <span class="flaw gain">quite arrogant.</span>`);
				slave.behavioralFlaw = BehavioralFlaw.ARROGANT;
			}
		} else {
			r.push(`${He} 带有社会精英的印记 <span class="devotion inc">with pride.</span> It signals that ${he} is yours, and yours alone, drawing ${him} ever closer to ${his} beloved ${getWrittenTitle(slave)}.`);
			slave.devotion += 10;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function solidSlaveFoodEffects(slave) {
		if (FutureSocieties.isActive('FSHedonisticDecadence')) {
			if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
				if (!FutureSocieties.isActive('FSDegradationist')) {
					if (slave.onDiet !== 1) {
						if (!canTaste(slave)) {
							r.push(`${His} 缺乏品味使 ${him} 基本上对成瘾性的奴隶零食免疫，因为 ${he} 不会被它们的美味所诱惑。`);
						} else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
							r.push(`${He} can't stop ${himself} from eating the <span class="devotion inc">addictive, delicious</span> 整个生态建筑中随处可得的奴隶零食。 ${He} knows they are fattening and <span class="trust dec">starts obsessing</span> even more about ${his} weight, appearance and how others view ${him}.`);
							slave.trust -= 3;
							if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
								slave.weight++;
							}
							slave.devotion++;
						} else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
							r.push(`${He} 讨厌这种美味奴隶零食随处可得，以及它们如何诱惑 ${him} 远离健康的生活方式，但常常 <span class="devotion inc">finds ${himself} absentmindedly snacking on them.</span>`);
							if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
								r.push(`The more ${his} <span class="change positive">waistline grows,</span> the <span class="trust dec">less ${he} finds ${himself} trusting you.</span>`);
								slave.trust--;
								slave.devotion++;
								slave.weight++;
							} else {
								r.push(`${He} finds that no matter how many ${he} eats, ${he} never gains weight, a detail ${he} is <span class="trust inc">thankful</span> for.`);
								slave.trust++;
								slave.devotion++;
							}
						} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
							r.push(`${He} <span class="devotion inc">loves</span> 美味的奴隶零食的供应情况，以及如何 ${he} can keep ${his} mouth filled at <span class="devotion inc">nearly all times.</span>`);
							if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
								r.push(`自从 ${his} 多亏了你的食物供应，肚子总是吃得饱饱的, ${he} <span class="trust inc">trusts you to keep ${him} sated,</span> though ${his} constant gorging has a <span class="change positive">huge impact on ${his} waistline.</span>`);
								slave.trust++;
								slave.devotion += 3;
								slave.weight += 3;
							} else {
								r.push(`自从 ${his} 多亏了你的食物供应，肚子总是吃得饱饱的, ${he} <span class="trust inc">trusts you to keep ${him} sated.</span> Since the food is fat free, ${his} waistline is spared ${his} bad habits.`);
								slave.trust++;
								slave.devotion += 3;
							}
						} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
							r.push(`${He} 讨厌美味的奴隶零食如此唾手可得，以及如何 ${he} <span class="devotion inc">can't stop eating them.</span>`);
							if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
								r.push(`这 <span class="change positive">more ${his} waistline grows,</span> the <span class="trust dec">more horrifying ${his} body becomes to ${him}.</span>`);
								slave.trust -= 5;
								slave.devotion++;
								slave.weight++;
							} else {
								r.push(`${He} finds that no matter how many ${he} eats, ${he} never gains weight, a detail ${he} is <span class="trust inc">thankful</span> for, even if ${he} is disgusted by ${his} actions.`);
								slave.trust++;
								slave.devotion++;
							}
						} else {
							r.push(`${He} <span class="devotion inc">loves</span> 美味的奴隶零食的供应情况，以及 <span class="trust inc">trusts you more</span> 因为它们如此容易获得。`);
							if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
								r.push(`${He} 被这种奢华分心，以至于 ${he} doesn't notice the <span class="change positive">weight ${he} is gaining.</span>`);
								slave.weight++;
							}
							slave.trust++;
							slave.devotion++;
						}
					} else {
						// no treats for you
						if (!canTaste(slave)) {
							r.push(`${He} 没有吃奴隶点心的许可，这 ${he} has no real opinion over, as ${he} 也缺乏品尝它们的品味。`);
						} else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
							r.push(`${He} is <span class="trust inc">relieved</span> ${he} 不必担心吃点心和发胖，因为 ${his} ${getWrittenTitle(slave)} is carefully directing ${him}.`);
							slave.trust++;
						} else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
							r.push(`${He} is <span class="trust inc">thankful</span> that ${he} isn'不允许吃这些零食。${He}'s 曾看到别人尝了一个，结果就开始大口往嘴里塞。`);
							slave.trust++;
						} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
							r.push(`${He} <span class="devotion dec">resents</span> not being allowed to stuff ${his} 像其他奴隶一样面对这些诱人的美食 ${he} sees.`);
							slave.devotion -= 2;
						} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
							r.push(`${He} <span class="devotion inc">is relieved</span> that ${he} 不必吃这些美食，并且 <span class="trust inc">thankful</span> for your apparent consideration.`);
							slave.trust++;
							slave.devotion += 2;
						} else {
							r.push(`${He}`);
							if (canSee(slave)) {
								r.push(`sees`);
							} else {
								r.push(`knows`);
							}
							r.push(`其他奴隶多么享受这些美味点心，并且 <span class="devotion dec">resents</span> 不被允许享用它们，觉得你这样做是为了 <span class="trust dec">spite ${him}.</span>`);
							slave.devotion--;
							slave.trust--;
						}
					}
				} else {
					if (slave.onDiet !== 1) {
						r.push(`这些零食被设计得既会引发胃痉挛，又极易成瘾。 ${He} cannot stop ${himself} from eating them, but ${he} can <span class="trust dec">fear</span> your cruelty as ${his} <span class="devotion inc">will steadily erodes</span> from the concentrated aphrodisiacs in ${his} food.`);
						slave.devotion += 2;
						slave.trust -= 3;
					} else {
						r.push(`The treats are designed to cause stomach cramps alongside being extremely addictive. Since ${he} is not permitted to eat them, <span class="trust inc">${he} breathes a sigh of relief,</span> though ${he} 完全清楚那些不如 ${him}. ${He} <span class="devotion inc">tries ${his} best to be obedient</span> 希望不必承受那种痛苦，但 ${his} 的努力与这些食物催情剂的效果相比黯然失色。`);
						slave.devotion++;
						slave.trust++;
					}
				}
			} else {
				if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
					r.push(`看着市民们把奴隶塑造成自己理想中的样子，这让 ${him} with <span class="trust inc">relief</span> that someone will find ${him} attractive; that or make ${him} so.`);
					slave.trust++;
				} else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
					r.push(`看着市民和其他奴隶都躺在那儿偷懒不锻炼，真让人失望 ${him}. ${He} <span class="trust dec">fears</span> that ${he}'也会被阻止锻炼，变得软弱起来。`);
					slave.trust -= 2;
				} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
					r.push(`身处一个欢迎暴饮暴食的社会，这让 ${him} <span class="trust inc">feel right at home.</span>`);
					slave.trust += 2;
				} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
					r.push(`${He} 光看着你的社会大吃大喝，就觉得自己也胖了。 ${He} <span class="trust dec">fears</span> that ${he}'很快也会变成一头臃肿的肥猪。`);
					slave.trust -= 5;
				}
			}
		} else if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
			if (!FutureSocieties.isActive('FSDegradationist')) {
				if (slave.onDiet !== 1) {
					if (!canTaste(slave)) {
						r.push(`${His} 缺乏品味使 ${him} 基本上对成瘾性的奴隶零食免疫，因为 ${he} 不会被它们的美味所诱惑。`);
					} else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
						r.push(`${He} can't stop ${himself} from eating the <span class="devotion inc">addictive, delicious</span> 整个生态建筑中随处可得的奴隶零食。 ${He}`);
						if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
							r.push(`knows`);
						} else {
							r.push(`believes`);
						}
						r.push(`they are fattening and <span class="trust dec">starts obsessing</span> even more about ${his} weight, appearance and how others view ${him}.`);
						slave.trust -= 3;
						if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
							slave.weight++;
						}
						slave.devotion++;
					} else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
						r.push(`${He} 讨厌这种美味奴隶零食随处可得，以及它们如何诱惑 ${him} 远离健康的生活方式，但常常 <span class="devotion inc">finds ${himself} absentmindedly snacking on them.</span>`);
						if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
							r.push(`The more ${his} <span class="change positive">waistline grows,</span> the <span class="trust dec">less ${he} finds ${himself} trusting you.</span>`);
							slave.trust--;
							slave.devotion++;
							slave.weight++;
						} else {
							r.push(`${He} finds that no matter how many ${he} eats, ${he} never gains weight, a detail ${he} is <span class="trust inc">thankful</span> for.`);
							slave.trust++;
							slave.devotion++;
						}
					} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
						r.push(`${He} <span class="devotion inc">loves</span> 美味的奴隶零食的供应情况，以及如何 ${he} can keep ${his} mouth filled at <span class="devotion inc">nearly all times.</span>`);
						if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
							r.push(`自从 ${his} 多亏了你的食物供应，肚子总是吃得饱饱的, ${he} <span class="trust inc">trusts you to keep ${him} sated,</span> though ${his} constant gorging has a <span class="change positive">huge impact on ${his} waistline.</span>`);
							slave.trust++;
							slave.devotion += 3;
							slave.weight += 3;
						} else {
							r.push(`自从 ${his} 多亏了你的食物供应，肚子总是吃得饱饱的, ${he} <span class="trust inc">trusts you to keep ${him} sated.</span> Since the food is fat free, ${his} waistline is spared ${his} bad habits.`);
							slave.trust++;
							slave.devotion += 3;
						}
					} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
						r.push(`${He} 讨厌美味的奴隶零食如此唾手可得，以及如何 ${he} <span class="devotion inc">can't stop eating them.</span>`);
						if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
							r.push(`这 <span class="change positive">more ${his} waistline grows,</span> the <span class="trust dec">more horrifying ${his} body becomes to ${him}.</span>`);
							slave.trust -= 5;
							slave.devotion++;
							slave.weight++;
						} else {
							r.push(`${He} finds that no matter how many ${he} eats, ${he} never gains weight, a detail ${he} is <span class="trust inc">thankful</span> for, even if ${he} is disgusted by ${his} actions.`);
							slave.trust++;
							slave.devotion++;
						}
					} else {
						r.push(`${He} <span class="devotion inc">loves</span> 美味的奴隶零食的供应情况，以及 <span class="trust inc">trusts you more</span> 因为它们如此容易获得。`);
						if (V.arcologies[0].FSHedonisticDecadenceDietResearch === 0) {
							r.push(`${He} 被这种奢华分心，以至于 ${he} doesn't notice the <span class="change positive">weight ${he} is gaining.</span>`);
							slave.weight++;
						}
						slave.trust++;
						slave.devotion++;
					}
				} else {
					// no treats for you
					if (!canTaste(slave)) {
						r.push(`${He} 没有吃奴隶点心的许可，这 ${he} has no real opinion over, as ${he} 也缺乏品尝它们的品味。`);
					} else if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
						r.push(`${He} is <span class="trust inc">relieved</span> ${he} 不必担心吃点心和发胖，因为 ${his} ${getWrittenTitle(slave)} is carefully directing ${him}.`);
						slave.trust++;
					} else if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
						r.push(`${He} is <span class="trust inc">thankful</span> that ${he} isn'不允许吃这些零食。${He}'s 曾看到别人尝了一个，结果就开始大口往嘴里塞。`);
						slave.trust++;
					} else if (slave.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
						r.push(`${He} <span class="devotion dec">resents</span> not being allowed to stuff ${his} 像另一个那样面对诱人的美食`);
						if (canSee(slave)) {
							r.push(`slaves ${he} sees.`);
						} else {
							r.push(`奴隶。`);
						}
						slave.devotion -= 2;
					} else if (slave.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
						r.push(`${He} <span class="devotion inc">is relieved</span> that ${he} 不必吃下那美食，并且 <span class="trust inc">thankful</span> for your apparent consideration.`);
						slave.trust++;
						slave.devotion += 2;
					} else {
						r.push(`${He}`);
						if (canSee(slave)) {
							r.push(`sees`);
						} else {
							r.push(`knows`);
						}
						r.push(`其他奴隶多么享受这些美味点心，并且 <span class="devotion dec">resents</span> 不被允许享用它们，觉得你这样做是为了 <span class="trust dec">spite ${him}.</span>`);
						slave.devotion--;
						slave.trust--;
					}
				}
			} else {
				if (slave.onDiet !== 1) {
					r.push(`这些零食被设计得既会引发胃痉挛，又极易成瘾。 ${He} cannot stop ${himself} from eating them, but ${he} can <span class="trust dec">fear</span> your cruelty as ${his} <span class="devotion inc">will steadily erodes</span> from the concentrated aphrodisiacs in ${his} food.`);
					slave.devotion += 2;
					slave.trust -= 3;
				} else {
					r.push(`The treats are designed to cause stomach cramps alongside being extremely addictive. Since ${he} is not permitted to eat them, <span class="trust inc">${he} breathes a sigh of relief,</span> though ${he} 完全清楚那些不如 ${him}. ${He} <span class="devotion inc">tries ${his} best to be obedient</span> 希望不必承受那种痛苦，但 ${his} 与食物催情剂的效果相比，这些努力相形见绌。`);
					slave.devotion++;
					slave.trust++;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function brandEffects(slave) {
		const brands = App.Medicine.Modification.brandRecord(slave);
		if (!jQuery.isEmptyObject(brands)) {
			if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
				r.push(`自从 ${he} 是在公开场合，你的烙印对抗 ${slave.skin} skin of ${his} ${Object.keys(brands)[0]} <span class="reputation inc">slightly increases your reputation</span> as a slaveowner.`);
				repX(5, "futureSocieties", slave);
				switch (slave.assignment) {
					case Job.BROTHEL:
						getSlaveStatisticData(slave, V.facility.brothel).rep += 5;
						break;
				}
			}
			if (V.rep > 10000) {
				r.push(`${His} 烙印被视为对以下内容的轻微增强： ${his} 美貌，因为你非常受人喜爱。`);
			} else if (V.rep < 5000) {
				r.push(`${His} 烙印被视为……上的小瑕疵 ${his} 美貌，因为你不太受人喜爱。`);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function disabilityEffects(slave) {
		let visionFlag = 0;
		if (getBestVision(slave) === 0) {
			if (slave.hears <= -2) {
				if (slave.devotion > 50) {
					r.push(`尽管 ${he} is blind and deaf, ${he} 对你足够忠诚，愿意允许 ${himself} to lower ${his} guard. ${He} becomes <span class="trust inc">trusting</span> of your ability to keep ${him} safe.`);
					slave.trust += 5;
				} else if (slave.devotion > 20) {
					r.push(`自从 ${he}'s 失明、失聪，正处于忠诚的边缘, ${he} becomes <span class="devotion inc">more reliant</span> 在你身上，但也开始变得 <span class="trust inc">less fearful</span> of the world around ${him}.`);
					slave.devotion += 5;
					slave.trust += 3;
				} else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${He} may be blind and deaf, but ${he} knows nobody would dare harm ${him} under your watch, <span class="trust inc">building ${his} trust</span> in you.`);
					slave.trust += 2;
				} else if (slave.devotion >= -20) {
					r.push(`${His} blindness and deafness forces ${him} to <span class="devotion inc">entirely rely</span> on your mercy. However, it only <span class="trust inc">amplifies ${his} fear</span> as ${he} has only`);
					if (canSmell(slave)) {
						r.push(`the smell of arousal`);
					} else {
						r.push(`a stumbling sense of touch`);
					}
					r.push(`以警告即将到来的威胁。`);
					slave.devotion += 10;
					slave.trust -= 30;
				} else {
					r.push(`Being blind and deaf forces ${him} to <span class="devotion inc">completely rely</span> on your mercy. It does nothing to stem <span class="trust dec">the horror</span> ${he} faces being unable to sense the world around ${him}.`);
					slave.devotion += 20;
					slave.trust -= 50;
				}
			} else if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs")) {
				if (slave.devotion > 50) {
					r.push(`尽管 ${he} is blind and unable to properly hear, ${he} 对你足够忠诚，愿意允许 ${himself} to lower ${his} guard. ${He} becomes <span class="trust inc">trusting</span> of your ability to keep ${him} safe.`);
					slave.trust += 4;
				} else if (slave.devotion > 20) {
					r.push(`自从 ${he}'s 失明、重听，且即将全心奉献, ${he} becomes <span class="devotion inc">more reliant</span> 在你身上，但也开始变得 <span class="trust inc">less fearful</span> of the world around ${him}.`);
					slave.devotion += 4;
					slave.trust += 2;
				} else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${He} 可能失明且听力不佳，但 ${he} knows nobody would dare harm ${him} under your watch, <span class="trust inc">building ${his} trust</span> in you.`);
					slave.trust += 2;
				} else if (slave.devotion >= -20) {
					r.push(`${His} blindness and trouble hearing forces ${him} to <span class="devotion inc">rely</span> on your mercy. However, it only <span class="trust dec">amplifies ${his} fear</span> as ${he} 竭力倾听任何可能威胁到 ${him}.`);
					slave.devotion += 7;
					slave.trust -= 20;
				} else {
					r.push(`既失明又听力严重受损会迫使 ${him} to <span class="devotion inc">rely</span> on your mercy. It does nothing to stem <span class="trust dec">the terrible sounds</span> ${he} struggles to hear.`);
					slave.devotion += 10;
					slave.trust -= 25;
				}
			} else {
				if (slave.devotion > 50) {
					r.push(`尽管 ${he} is blind, ${he} 对你足够忠诚，愿意允许 ${himself} to lower ${his} guard. ${He} becomes <span class="trust inc">trusting</span> of your ability to keep ${him} safe.`);
					slave.trust += 3;
				} else if (slave.devotion > 20) {
					r.push(`自从 ${he}'s失明，正处于奉献的边缘, ${he} becomes slightly <span class="devotion inc">more reliant,</span> but also begins to be <span class="trust inc">less fearful</span> of what ${he} 看不见。`);
					slave.devotion += 3;
					slave.trust += 1;
				} else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${He} may be blind, but ${he} knows nobody would dare harm ${him} under your watch, <span class="trust inc">building ${his} trust</span> in you.`);
					slave.trust += 2;
				} else if (slave.devotion >= -20) {
					r.push(`${His} blindness forces ${him} to <span class="devotion inc">rely</span> on your mercy. However, it only <span class="trust dec">amplifies ${his} fear</span> as ${he} has severely limited capabilities to defend ${himself}.`);
					slave.devotion += 5;
					slave.trust -= 10;
				} else {
					r.push(`Being blind forces ${him} to <span class="devotion inc">completely rely</span> on your mercy. It does nothing to stem <span class="trust dec">the terror</span> ${he} faces constantly being unable to tell what will happen to ${him}.`);
					slave.devotion += 10;
					slave.trust -= 25;
				}
			}
			visionFlag = -2;
		} else if (getBestVision(slave) === 1) {
			if (!canSeePerfectly(slave)) {
				if (slave.devotion > 50) {
					r.push(`${His} 视力可能有些模糊，但这并不妨碍 ${his} devotion to you.`);
				} else if (slave.devotion > 20) {
					r.push(`自从 ${he}'s on the cusp of devotion, ${his} blurred vision makes ${him} <span class="devotion inc">slightly more submissive,</span> since ${he} can't always see what's happening to ${him}.`);
					slave.devotion += 1;
				} else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
					r.push(`${His} blurred vision <span class="devotion inc">reduces ${his} distaste for ${his} life slightly,</span> since ${his} fuzzy vision allows ${him} to ignore the details of everyone ${he}'s expected to fuck.`);
					slave.devotion += 1;
				} else {
					r.push(`${His} blurred vision tends to make ${him} <span class="trust dec">a little more fearful,</span> since ${he} can never tell what's about to happen to ${him}.`);
					slave.trust -= 1;
				}
				visionFlag = -1;
			}
		} else if (getBestVision(slave) === 2) {
			if (!canSeePerfectly(slave)) {
				if (slave.devotion > 50) {
					r.push(`${He} 忍受由……引起的视力模糊所带来的困扰 ${his} eyewear.`);
				} else if (slave.devotion > 20) {
					r.push(`自从 ${he}'s即将献身，由……引起的视线模糊 ${his} eyewear actually makes ${him} <span class="devotion inc">slightly more submissive.</span>`);
					slave.devotion += 1;
				} else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
					r.push(`The blurred vision induced by ${his} eyewear actually <span class="devotion inc">reduces ${his} distaste for ${his} life slightly,</span> since ${his} fuzzy vision allows ${him} to ignore the details of everyone ${he}'s expected to fuck.`);
					slave.devotion += 1;
				} else {
					r.push(`The blurred vision induced by ${his} eyewear actually <span class="devotion dec">infuriates ${him}.</span>`);
					slave.devotion -= 1;
				}
				visionFlag = -1;
			}
		}
		if (visionFlag === -1) {
			if (slave.hears === -2) {
				if (slave.devotion > 50) {
					r.push(`自从 ${he} is also deaf, ${he} begins to <span class="trust inc">rely</span> on you to give ${him} the feedback ${his} body does cannot.`);
					slave.trust += 3;
				} else if (slave.devotion > 20) {
					r.push(`自从 ${he} is also deaf, ${he} becomes <span class="devotion inc">very reliant</span> on you, but also begins to <span class="trust inc">trust</span> you to convey what ${his} body does not.`);
					slave.devotion += 3;
					slave.trust += 3;
				} else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`自从 ${he} is also deaf, ${he} views you as ${his} <span class="trust inc">blurry guardian.</span>`);
					slave.trust += 5;
				} else if (slave.devotion >= -20) {
					r.push(`自从 ${he} is also deaf, ${he} <span class="trust dec">descends into paranoia</span> 因为每一个模糊的轮廓都可能对你怀有恶意 ${him}.`);
					slave.trust -= 20;
				} else {
					r.push(`自从 ${he} is also deaf, ${he} <span class="trust dec">delves into the depths of paranoia</span> 因为每一个模糊的轮廓都可能对你怀有恶意 ${him}. ${He} becomes increasingly <span class="devotion dec">hateful</span> to those around ${him} 以期抵御威胁。`);
					slave.trust -= 30;
					slave.devotion -= 10;
				}
			} else if (slave.hears === -1) {
				if (slave.earwear !== "hearing aids") {
					if (slave.devotion > 50) {
						r.push(`${His} hearing may be muddled too, but ${he} doesn't let it bother ${him}.`);
					} else if (slave.devotion > 20) {
						r.push(`自从 ${he} is also hard of hearing, ${he} is forced into <span class="devotion inc">very submissive state,</span> though <span class="trust dec">worrying thoughts</span> begin to plague ${his} 心思。`);
						slave.devotion += 3;
						slave.trust -= 3;
					} else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
						r.push(`自从 ${he} is also hard of hearing, ${he} 很难理解伴侣想从 ${him}, often causing them to <span class="trust dec">get forceful</span> with ${him}.`);
						slave.trust -= 5;
					} else {
						r.push(`自从 ${he} is also hard of hearing, <span class="trust dec">${he} becomes increasingly paranoid</span> since ${he} can barely discern other's intent any more.`);
						slave.trust -= 5;
					}
				}
			} else if (slave.hears === 0) {
				if (slave.earwear === "muffling ear plugs") {
					if (slave.devotion > 50) {
						r.push(`${He} 容忍由⟦0⟧引起的听觉模糊所带来的烦扰 ${his} ear plugs.`);
					} else if (slave.devotion > 20) {
						r.push(`自从 ${his} hearing is also muffled, ${he} is forced into <span class="devotion inc">very submissive state,</span> though <span class="trust dec">worrying thoughts</span> begin to plague ${his} 心思。`);
						slave.devotion += 3;
						slave.trust -= 3;
					} else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
						r.push(`自从 ${his} hearing is also muffled, ${he} 很难理解伴侣想从 ${him}, often causing them to <span class="trust dec">get forceful</span> with ${him}.`);
						slave.trust -= 5;
					} else {
						r.push(`The muffled hearing induced by ${his} ear plugs <span class="devotion dec">infuriates ${him}</span> with ${his} vision problems.`);
						slave.devotion -= 5;
					}
				}
			}
		} else if (visionFlag !== -2) {
			if (slave.hears === -2) {
				if (slave.devotion > 50) {
					r.push(`尽管 ${he} is deaf, ${he} 对你足够忠诚，愿意允许 ${himself} to lower ${his} guard. ${He} becomes <span class="trust inc">trusting</span> of your ability to watch ${his} back.`);
					slave.trust += 1;
				} else if (slave.devotion > 20) {
					r.push(`自从 ${he}'耳朵失聪，且正处在献身边缘的, ${he} becomes slightly <span class="devotion inc">more reliant,</span> but also begins to be <span class="trust inc">less fearful</span> 对视线之外潜伏之物的`);
					slave.devotion += 1;
					slave.trust += 1;
				} else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${He} 可能耳聋，但没人能悄悄靠近 ${him} while ${he} is with you, <span class="trust inc">developing the trust</span> that you have ${his} back.`);
					slave.trust += 2;
				} else if (slave.devotion >= -20) {
					r.push(`${His} deafness forces ${him} to <span class="trust dec">distrust everyone</span> 因为视线之外的一切都是潜在的威胁，对 ${him}.`);
					slave.trust -= 10;
				} else {
					r.push(`Being deaf forces ${him} to <span class="trust dec">fear</span> everything ${he} can't see. At any moment, something could jump on ${his} back and force ${him} into position.`);
					slave.trust -= 25;
				}
			} else if (slave.hears === -1) {
				if (slave.earwear !== "hearing aids") {
					if (slave.devotion > 50) {
						r.push(`${His} 听力可能有些模糊，但这并不妨碍 ${his} devotion to you.`);
					} else if (slave.devotion > 20) {
						r.push(`自从 ${he}'s on the cusp of devotion, ${his} muffled hearing makes ${him} <span class="devotion inc">slightly more submissive,</span> since ${he} can't always hear what's going on around ${him}.`);
						slave.devotion += 1;
					} else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
						r.push(`${His} muffled hearing <span class="devotion inc">reduces ${his} distaste for ${his} life slightly,</span> since ${his} impaired hearing allows ${him} 无视周围所有人令人作呕的评论 ${him}.`);
						slave.devotion += 1;
					} else {
						r.push(`${His} muffled hearing tends to make ${him} <span class="trust dec">a little more fearful,</span> since ${he} can never tell what people are saying about ${him}.`);
						slave.trust -= 1;
					}
				}
			} else if (slave.hears === 0) {
				if (slave.earwear === "muffling ear plugs") {
					if (slave.devotion > 50) {
						r.push(`${He} 容忍由⟦0⟧引起的听觉模糊所带来的烦扰 ${his} ear plugs.`);
					} else if (slave.devotion > 20) {
						r.push(`自从 ${he}'正处于忠诚的边缘，由⟦0⟧引起的沉闷听觉 ${his} ear plugs actually makes ${him} <span class="devotion inc">slightly more submissive.</span>`);
						slave.devotion += 1;
					} else if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
						r.push(`The muffled hearing induced by ${his} ear plugs actually <span class="devotion inc">reduces ${his} distaste for ${his} life slightly,</span> since ${his} impaired hearing allows ${him} 无视周围所有人令人作呕的评论 ${him}.`);
						slave.devotion += 1;
					} else {
						r.push(`The muffled hearing induced by ${his} ear plugs <span class="devotion dec">irritates ${him}.</span>`);
						slave.devotion -= 1;
					}
				}
			}
		}
		if (slave.muscles < -95) {
			if (slave.devotion > 50) {
				r.push(`${He} knows ${he} 近乎无助，但对你足够忠诚，以至于允许 ${himself} to lower ${his} guard. ${He} becomes <span class="trust inc">trusting</span> of your ability to keep ${him} safe.`);
				slave.trust += 3;
			} else if (slave.devotion > 20) {
				r.push(`自从 ${he}'近乎无助且处于忠诚的边缘, ${he} becomes slightly <span class="devotion inc">more reliant,</span> but also begins to be <span class="trust inc">less fearful</span> of what could happen to ${him}.`);
				slave.devotion += 3;
				slave.trust += 1;
			} else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
				r.push(`${He} 可能身体虚弱且脆弱，但 ${he} knows nobody would dare harm ${him} under your watch, <span class="trust inc">building ${his} trust</span> in you.`);
				slave.trust += 2;
			} else if (slave.devotion >= -20) {
				r.push(`${His} frailty forces ${him} to <span class="devotion inc">rely</span> on your mercy. However, it only <span class="trust dec">amplifies ${his} fear</span> as ${he} has no chance of defending ${himself}.`);
				slave.devotion += 5;
				slave.trust -= 10;
			} else {
				r.push(`Being frail and near helpless forces ${him} to <span class="devotion inc">heavily rely</span> on your mercy. It does nothing to stem <span class="trust dec">the terror</span> ${he} 不断面对，知道无论任何人想对⟦0⟧做什么 ${him}, there is nothing ${he} can do to stop it.`);
				slave.devotion += 10;
				slave.trust -= 25;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function languageLearning(slave) {
		let minWeeks;
		if (slave.rules.speech === "restrictive") {
			minWeeks = 30;
		} else if (slave.rules.speech === "accent elimination") {
			minWeeks = 15;
		} else if (slave.rules.speech === "language lessons") {
			minWeeks = 10;
		} else {
			minWeeks = 20;
		}
		minWeeks -= Math.trunc((slave.intelligence + slave.intelligenceImplant) / 10);
		if (slave.voice === 0 || slave.lips > 95) {
			// can't speak, but slowly picks up language
			minWeeks += 30;
		} else if (SlaveStatsChecker.checkForLisp(slave)) {
			// moderate speech impediment
			minWeeks += 15;
		}
		if (slave.accent === 4) {
			minWeeks += 40;
		}
		// For starting slaves, this assumes language learning started at the same time as the arcology.
		// In principle, if the lingua franca is the PC's mother tongue, language learning could be assumed to have started earlier.
		// But in that case we would probably want to convert accent to a float that ticks down a little at a time.
		const weeksLearningLinguaFranca = V.week - Math.max(0, slave.weekAcquired);
		if (slave.accent >= 4) {
			if (weeksLearningLinguaFranca > minWeeks - 5) {
				slave.accent -= 1;
				if (slave.rules.speech === "language lessons") {
					slave.rules.speech = "accent elimination";
				}
				if (slave.voice === 0 || slave.lips > 95) {
					r.push(`${He} has managed to pick up enough ${V.language} that <span class="improvement">${he} could now barely get ${his} point across.</span> 如果 ${he} were able to talk, that is.`);
				} else {
					r.push(`${He} has managed to pick up enough ${V.language} that <span class="improvement">${he} can now barely get ${his} point across.</span> ${His} 口音很糟糕，但至少是个开始。`);
				}
			}
		} else if (slave.accent >= 3) {
			if (weeksLearningLinguaFranca > minWeeks) {
				slave.accent -= 1;
				if (slave.voice === 0 || slave.lips > 95) {
					r.push(`${He} has managed to pick up enough ${V.language} that <span class="improvement">${he}'现在能听懂大部分 ${he} hears.</span>`);
				} else {
					r.push(`${He} has managed to pick up enough ${V.language} that <span class="improvement">${he}'现在这门语言说得相当流利。</span> ${His} accent is quite heavy, but ${he} can make ${himself} understood.`);
				}
			}
		} else if (canTalk(slave)) {
			if (slave.accent === 2) {
				if (weeksLearningLinguaFranca > 5 + minWeeks) {
					slave.accent -= 1;
					r.push(`${He} 已经听过并说过大量 ${V.language} as your slave. <span class="improvement">${His} 口音已减弱为一种悦耳的异域风味。</span>`);
				}
			} else if (slave.accent === 1 && slave.rules.speech === "accent elimination") {
				if (weeksLearningLinguaFranca > 10 + minWeeks) {
					slave.accent -= 1;
					r.push(`${He} does ${his} best to speak proper, unaccented ${V.language}, as encouraged by the rules. <span class="improvement">${His} 口音已减弱到几乎听不出来的程度。</span>`);
					slave.rules.speech = "restrictive";
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function prestige(slave) {
		r.push(`Merely owning such a prestigious slave <span class="reputation inc">helps your reputation.</span>`);
		repX((250 * slave.prestige), "prestigiousSlave", slave);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function pornEffects(slave) {
		if (slave.porn.prestige === 3) {
			r.push(`${He} 是人们一想到就会联想到的妓女 ${slave.porn.fameType} porn. ${His} omnipresence on the internet <span class="reputation inc">boosts ${his} owner's reputation.</span>`);
			repX((750 * slave.porn.prestige), "porn", slave);
			const donations = Math.floor(slave.porn.viewerCount / (random(13, 20))) + (random(-5000, 5000));
			if (donations > 0) {
				r.push(`若干礼物和捐款，总计 <span class="cash inc">${cashFormat(donations)}</span> were also sent to ${him}, among other things.`);
				cashX(donations, "porn", slave);
			}
		} else if (slave.porn.feed > 0) {
			r.push(App.SlaveAssignment.porn(slave));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function age(slave) {
		if (V.seeAge !== 0) {
			if (slave.birthWeek >= 51) {
				r.push(`${His} birthday was this`);
				if (V.seeAge === 1) {
					r.push(`week; ${he} turned ${num(slave.physicalAge + 1)}.`);
				} else {
					r.push(`week.`);
				}
				if (slave.fuckdoll > 0 || slave.fetish === Fetish.MINDBROKEN) {
					r.push(`${He} did not know.`);
				} else if (slave.devotion > 50) {
					r.push(`${He} did not notice.`);
				} else if (V.week - slave.weekAcquired > 50) {
					r.push(`${He} remembered it only dimly.`);
				} else {
					r.push(`${He} 记得这件事，但没人在意。`);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function pregnancyCheck(slave) {
		if (slave.breedingMark === 1 && V.propOutcome === 1 && V.eugenicsFullControl !== 1) {
			if (slave.preg > slave.pregData.normalBirth / 13.33 || slave.pregKnown === 1) {
				if (slave.pregSource !== SID.PC && slave.pregSource !== SID.ELITE) {
					r.push(`${slave.slaveName}'s weekly health checkup revealed ${he} 怀了一个不被接受的孩子。 <span class="elites loss">它的生命已被终止，你已被罚款 ${cashFormat(100000)}, 而且你在精英阶层中的声望已严重受损。</span>`);
					TerminatePregnancy(slave);
					actX(slave, "abortions");
					cashX(-100000, "fines", slave);
					V.failedElite += 150;
					if (slave.abortionTat > -1) {
						r.push(`But hey, ${he} gets a tattoo signifying ${his} abortion. Was it worth it?`);
						slave.abortionTat++;
						cashX(forceNeg(V.modCost), "slaveMod", slave);
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mainLaborTriggers(slave) {
		if (slave.pregControl !== GestationDrug.LABOR && slave.assignment !== Job.BABY_FACTORY) {
			if (slave.broodmother < 1) {
				if (WombBirthReady(slave, slave.pregData.normalBirth * 1.075) > 0) {
					// check for really ready fetuses - 43 weeks - max, overdue
					startLabor(slave);
				} else if (WombBirthReady(slave, slave.pregData.normalBirth) > 0 && (random(1, 100) > 50)) {
					// check for really ready fetuses - 40 weeks - normal
					startLabor(slave);
				} else if (WombBirthReady(slave, slave.pregData.normalBirth / 1.1111) > 0 && (random(1, 100) > 90) && slave.geneMods.progenitor !== 1) {
					// check for really ready fetuses - 36 weeks minimum
					startLabor(slave);
				}
			} else {
				if (WombBirthReady(slave, 37)) {
					// broodmothers are always ready at 37 weeks
					startLabor(slave);
				}
			}
		}
		if (V.dangerousPregnancy === 1 && !isInLabor(slave)) {
			let miscarriage = 0;
			if (((slave.assignment !== Job.DAIRY || V.dairyRestraintsSetting < 2) && slave.pregAdaptation < 500 && slave.broodmother < 1) || (slave.preg > slave.pregData.normalBirth / 2 && slave.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2))) {
				let miscarriageChance = -10;
				miscarriageChance += ((slave.bellyPreg / 1000) - slave.pregAdaptation);
				// this could use to not be linear
				if (slave.inflation > 0) {
					miscarriageChance += 10;
				}
				miscarriageChance -= (slave.curatives === 1 ? 100 : 0);
				if (slave.health.health < -20) {
					miscarriageChance -= (slave.health.health);
					if (slave.trust < -20) {
						miscarriageChance -= (slave.trust / 2);
					}
				} else if (slave.health.health > 80) {
					miscarriageChance -= (slave.health.health / 10);
				}
				if (slave.physicalAge > 60) {
					miscarriageChance += (slave.physicalAge - 60);
				}
				if (slave.weight < -50) {
					miscarriageChance -= slave.weight;
				}
				if (V.masterSuitePregnancySlaveLuxuries === 1 && (slave.assignment === Job.MASTERSUITE || slave.assignment === Job.CONCUBINE)) {
					miscarriageChance -= 300;
				} else if (slave.assignment === Job.REST) {
					miscarriageChance -= 100;
				} else if (slave.assignment === Job.SPA) {
					miscarriageChance -= 50;
				} else if (slave.assignment === Job.CLINIC) {
					if (S.Nurse) {
						miscarriageChance -= 200;
					} else {
						miscarriageChance -= 150;
					}
				}
				if (slave.bellyAccessory === "a support band") {
					miscarriageChance -= 30;
				}
				if (slave.pregControl === GestationDrug.SLOW) {
					miscarriageChance -= 100;
				} else if (slave.pregControl === GestationDrug.LABOR) {
					miscarriageChance -= 10000;
				} else if (slave.pregControl === GestationDrug.FAST) {
					if (miscarriageChance > 0) {
						miscarriageChance *= 2;
					}
				}
				if (slave.preg > slave.pregData.normalBirth / 2 && slave.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2)) {
					if (slave.bellyPreg > 50000) {
						miscarriageChance = 100;
					}
				}
				if (miscarriageChance > random(0, 100) && slave.geneMods.progenitor !== 1) { // Progenitor refuses to miscarry or give birth early.
					const chance = random(1, 100);
					if (slave.preg >= slave.pregData.normalBirth / 1.33) {
						startLabor(slave);
						miscarriage = 1;
					} else if (slave.preg > slave.pregData.normalBirth / 1.48) {
						slave.prematureBirth = 1;
						startLabor(slave);
						miscarriage = 1;
					} else if (slave.preg > slave.pregData.normalBirth / 1.6 && chance > 10) {
						slave.prematureBirth = 1;
						startLabor(slave);
						miscarriage = 1;
					} else if (slave.preg > slave.pregData.normalBirth / 1.73 && chance > 40) {
						slave.prematureBirth = 1;
						startLabor(slave);
						miscarriage = 1;
					} else if (slave.preg > slave.pregData.normalBirth / 1.81 && chance > 75) {
						slave.prematureBirth = 1;
						startLabor(slave);
						miscarriage = 1;
					} else {
						r.push(`${His} overwhelmed body has <span class="miscarriage">forced ${him} to miscarry,</span> possibly saving ${his} life.`);
						slave.preg = 0;
						if (rulesDemandContraceptives(slave, V.defaultRules)) {
							slave.contraceptives = 1;
						}
						if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
							if (slave.sexualFlaw === SexualFlaw.BREEDER) {
								r.push(`${He} is <span class="devotion dec">filled with violent, all-consuming hatred</span> at ${himself} 因未能足月妊娠，而你因纵容此事发生。`);
								if (slave.pregType > 4) {
									r.push(`一次性失去如此多的孩子 <span class="mindbreak">彻底击垮了这位悲痛欲绝的配种者的心智。</span>`);
									applyMindbroken(slave);
								} else {
									r.push(`${He} cares little for what punishment awaits ${his} actions.`);
									slave.devotion -= 25 * slave.pregType;
								}
							} else if (slave.devotion < -50) {
								r.push(`${He} is <span class="devotion dec">filled with violent, consuming hatred</span> and <span class="trust dec">fear.</span> 尽管 ${he} knew ${his}`);
								if (slave.pregType > 1) {
									r.push(`babies were`);
								} else {
									r.push(`baby was`);
								}
								r.push(`看来很可能会被送进奴隶孤儿院 ${he} cared for`);
								if (slave.pregType > 1) {
									r.push(`them`);
								} else {
									r.push(`it`);
								}
								r.push(`并把损失归咎于你。`);
								slave.devotion -= 25;
								slave.trust -= 25;
							} else if (slave.devotion < -20) {
								r.push(`${He} is <span class="devotion dec">afflicted by desperate, inconsolable grief</span> and <span class="trust dec">horror.</span> 尽管 ${he} knew ${his}`);
								if (slave.pregType > 1) {
									r.push(`babies were`);
								} else {
									r.push(`baby was`);
								}
								r.push(`看来很可能会被送进奴隶孤儿院 ${he} cared for`);
								if (slave.pregType > 1) {
									r.push(`她们。`);
								} else {
									r.push(`it.`);
								}
								slave.devotion -= 10;
								slave.trust -= 20;
							} else if (slave.fetish === Fetish.PREGNANCY) {
								r.push(`${He} is <span class="devotion dec">filled with deep regret</span> and <span class="trust dec">fear.</span>`);
								if (slave.fetishKnown === 1) {
									r.push(`对怀孕癖好者来说，这样终止妊娠比真正分娩还要痛苦得多。`);
								} else {
									r.push(`It appears ${he} was more attached to ${his} baby bump than ${he} 表露出来，也因此更加痛苦。`);
								}
								const fetishModifier = slave.fetishStrength / 2;
								slave.devotion -= fetishModifier;
								slave.trust -= fetishModifier;
							} else if (slave.devotion <= 20) {
								r.push(`${He} is <span class="devotion dec">consumed by enduring sorrow</span> and <span class="trust dec">horror.</span> 尽管 ${he} knew ${his}`);
								if (slave.pregType > 1) {
									r.push(`babies were`);
								} else {
									r.push(`baby was`);
								}
								r.push(`看来很可能会被送进奴隶孤儿院 ${he} cared for`);
								if (slave.pregType > 1) {
									r.push(`她们。`);
								} else {
									r.push(`it.`);
								}
								slave.devotion -= 5;
								slave.trust -= 5;
							} else if (slave.devotion <= 50) {
								r.push(`${He} is dully obedient. ${He} 已被奴隶生活彻底磨垮，以至于连这也既不令人惊讶，也不令人动容。`);
							} else {
								r.push(`${He} is <span class="devotion dec">disappointed by this development</span> and <span class="trust dec">afraid</span> of your reaction. By failing to carry to term, ${he} has failed your will.`);
								slave.devotion -= 10;
								slave.trust -= 10;
							}
						}
						TerminatePregnancy(slave);
						actX(slave, "abortions");
						if (slave.abortionTat > -1) {
							slave.abortionTat++;
							r.push(`孩子的临时纹身已被替换为 ${his} ${ordinalSuffix(slave.abortionTat)} crossed out infant.`);
							cashX(forceNeg(V.modCost), "slaveMod", slave);
						}
						miscarriage = 1;
					}
				}
			}
			if (V.seeExtreme === 1) {
				if (miscarriage !== 1 && slave.bellyPreg >= 100000 && slave.geneMods.rapidCellGrowth !== 1) {
					// If she can't relieve the pressure that way, will she hold?
					if (slave.bellyPreg >= 500000 || slave.wombImplant !== "restraint") {
						if ((slave.belly > (slave.pregAdaptation * 3200)) || slave.bellyPreg >= 500000) {
							let burstChance = -80;
							burstChance += ((slave.belly / 1000) - slave.pregAdaptation);
							// this could use to not be linear
							if (slave.health.health < -20) {
								burstChance -= (slave.health.health);
							} else if (slave.health.health > 80) {
								burstChance -= (slave.health.health / 10);
							}
							if (slave.weight < 0) {
								burstChance -= slave.weight;
							}
							burstChance -= slave.bellySag;
							burstChance -= slave.muscles;
							if (slave.bellyAccessory === "a support band") {
								burstChance -= 10;
							}
							if (slave.pregControl === GestationDrug.SLOW) {
								burstChance -= 20;
							}
							if (slave.assignment === Job.CLINIC) {
								if (S.Nurse) {
									burstChance -= 100;
								} else {
									burstChance -= 30;
								}
							} else if (slave.assignment === Job.DAIRY && V.dairyPregSetting === 3) {
								burstChance -= 250;
							}
							if (slave.pregControl === GestationDrug.FAST) {
								if (burstChance > 0) {
									burstChance *= 4;
								}
							}
							if (burstChance > random(0, 100)) {
								burst(slave);
							} else {
								r.push(`持续的<span class="health dec">`);
								if (slave.geneticQuirks.uterineHypersensitivity === 2) {
									r.push(`painful orgasms`);
								} else {
									r.push(`sharp pains`);
								}
								r.push(`</span> 来自 ${his} 子宫强烈表明 <span class="health dec">${his} 的身体正开始崩溃。</span>`);
							}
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
	function slaveDeath(slave) {
		let deathSeed;
		if (burstCheck(slave)) {
			// already scheduled for a different kind of death
		} else {
			if (slave.health.health <= -90 && slave.assignment !== Job.CLINIC) {
				deathSeed = (slave.health.health - slave.physicalAge - (slave.chem * 2) - (slave.addict * 2));
				if (slave.weight < -50 || slave.weight > 95) {
					deathSeed -= 100;
				}
				if (slave.weight > 190) {
					deathSeed -= 100;
				}
				if (slave.aphrodisiacs > 0) {
					deathSeed -= (75 * slave.aphrodisiacs);
				}
				if (slave.inflationType === InflationLiquid.APHRO) {
					deathSeed -= (100 * slave.inflation);
				}
				if (slave.curatives === 1) {
					deathSeed += 200;
				}
				if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
					deathSeed -= 200;
				}
				if (random(1, 1000) > (400 + deathSeed)) {
					planDeath(slave, "lowHealth");
				}
				if ((slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) && random(1, 1000) > (200 + deathSeed)) {
					planDeath(slave, "overdosed");
				}
			}
			if (V.seeAge === 1) {
				deathSeed = ((slave.health.health * 2) - (slave.physicalAge * 2) - (slave.assignment === Job.CLINIC && S.Nurse && V.clinicUpgradeFilters >= 1 ? slave.chem : (slave.chem * 4)) - (slave.addict * 3));
				if (slave.physicalAge >= Math.max((70 + (slave.health.health / 5) - (slave.addict) - (slave.chem / 20)), 50) && random(1, 1000) > 800 + deathSeed) {
					planDeath(slave, "oldAge");
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function hairGrowth(slave) {
		if (slave.hLength < 150) {
			slave.hLength += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {number} oldEnergy
	 */
	function anaphrodisiacEffects(slave, oldEnergy) {
		const maxEnergyGain = Math.round((75 - oldEnergy) / 9.3);
		if (slave.aphrodisiacs === -1 && slave.energy - oldEnergy > maxEnergyGain) {
			r.push(`抑欲剂<span class="libido dec">限制${his}的性欲。</span>`);
			slave.energy = oldEnergy + maxEnergyGain;
		}
	}
};
