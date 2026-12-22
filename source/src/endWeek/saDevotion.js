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
			r.push(`嘴巴、阴道，`);
		} else {
			r.push(`mouth`);
		}
		r.push(`和肛门。`);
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
		if (slave.origin.includes("他在你成为生态城领主之前就认识你；你的对手曾试图利用他来操控你，但你救了他。") && slave.newGamePlus === 0 && V.rival.FS.name !== "Slave Professionalism" && V.rival.FS.name !== "Intellectual Dependency") {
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
			// TODO: "青年偏好主义" "成熟偏好主义" "种族奴役主义" "Cummunism"? Mostly just want their lover taken along, so that'd need to be set up in pHostageAcquisition.
			// NOTE: "Eugenics" "Degradationism" "身体改造恋物癖" "资产扩张主义" "Pastoralism" "享乐颓废主义" would want you to subject your other slaves to their whim.
			if (V.rival.duration <= 10 || V.rival.FS.name === "Ethnic Supremacy" || V.rival.FS.name === "Paternalism") {
				r.push(`你 <span class="trust inc">拯救了 ${slave.slaveName}从你对手统治下的活生生的噩梦</span>中。${He} <span class="devotion inc">试图 ${his} 最好地适应 ${his} 救世主的愿望。</span>`);
				slave.devotion += 10;
				slave.trust += 10;
			} else if (hostageSatisfied) {
				r.push(`既然你<span class="trust inc">沉溺于</span>${slave.slaveName}的欲望，${he}`);
				if (slave.devotion <= 10) {
					r.push(`<span class="devotion inc">likes you more.</span>`);
					slave.devotion += 5;
				} else {
					r.push(`愿意容忍你对以下对象的拥有权： ${him}.`);
				}
				slave.trust += 5;
			} else if (V.rival.duration > 20 && slave.devotion <= 20) {
				if (gettingPersonalAttention) {
					r.push(`你夺走了 ${slave.slaveName} 和 <span class="devotion dec">${he} 因此憎恨你。</span> 既然你不愿意给予 ${him} 什么 ${he}想要的，${he} <span class="defiant inc">继续反抗你。</span> 既然你在为以下对象注入如此浓厚的个人色彩： ${his} 关心 ${he} 无法在 ${him} 内心找到足够的力量去强烈反抗。`);
					slave.devotion -= 5;
					slave.trust += 5;
				} else {
					r.push(`你夺走了${slave.slaveName}的一切，<span class="devotion dec">${he}因此憎恨你。</span>既然你不肯给${him}${he}想要的东西，${he}<span class="defiant inc">便会继续违抗你</span>，无论后果如何。`);
					slave.devotion -= 25;
					slave.trust += 25;
				}
				// TODO: Add undermining if unbroken. Harassment of slaves, destruction of property, insulting citizens, etc. Vignettes might be ideal for this, sans slave harassment?
				// slave harassment will go under saRelationships.
			} else if (V.rival.duration > 10 && slave.devotion <= 20) {
				if (gettingPersonalAttention) {
					r.push(`${He} 是 <span class="trust dec">被你吓坏了。</span> 你的对手教${him} 大量关于你生态建筑中奴隶生活的内容，并沉溺于 ${his} 最深的幻想。 ${slave.slaveName} considers being your pet <span class="devotion dec">a fate worse than death.</span> 既然你在为以下对象注入如此浓厚的个人色彩： ${his} 关心，也许你并不是那个怪物 ${he}以为你是。${He} 无法在 ${him} 同样地憎恨和惧怕你。`);
					slave.devotion -= 3;
					slave.trust -= 3;
				} else {
					r.push(`${He} 是 <span class="trust dec">被你吓坏了。</span> 你的对手教${him} 大量关于你生态建筑中奴隶生活的内容，并沉溺于 ${his} 最深的幻想。 ${slave.slaveName}认为成为你的宠物<span class="devotion dec">是一种比死亡更糟糕的命运。</span>`);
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
					r.push(`${He} 致力于你并做 ${his} 最好能满足你那苛刻的、受荷尔蒙驱使的性欲，无论你想从 ${him}. ${His} 努力给予 ${himself} 帮助你前往 <span class="devotion inc">further ${his} 提交</span> 对你。`);
					slave.devotion += 2;
				} else if (PC.pregMood === 1) {
					r.push(`${He} 致力于你并努力 ${his} 以满足你的需求和欲望。你的荷尔蒙母性 <span class="trust inc">留下 ${him} 稍微更信任</span> 对你。`);
					slave.trust += 2;
				} else {
					r.push(`${He} 致力于你并努力 ${his} 最好满足怀孕带来的任何需求与欲望。`);
				}
			} else {
				if (PC.pregMood === 2) {
					r.push(`${He} 是 <span class="trust dec">震惊</span> 于你激进的性暗示，迫使 ${him} to <span class="devotion inc">屈从于你的意志</span> 否则就会遭到荷尔蒙旺盛的孕妇的惩罚 ${playerPronouns.woman}.`);
					slave.devotion += 4;
					slave.trust -= 4;
				} else if (PC.pregMood === 1) {
					r.push(`${He} 愉快地<span class="devotion dec">利用</span> 出于荷尔蒙催生的善意，尽管你的关怀 <span class="trust inc">建立${his} 对你的信任.</span>`);
					slave.devotion -= 4;
					slave.trust += 4;
				} else {
					r.push(`${He} 注意到你孕态隆起的体形，并 <span class="devotion dec">开始测试你究竟可以容忍到何种程度 ${he} 可以</span>而 ${he} 能。`);
					slave.devotion -= 3;
				}
			}
			if (canPenetrate(slave) && PC.vagina > 0 && random(20, 99) < PC.energy) {
				r.push(`有时你的渴望太过强烈， ${he}找到${himself} 被命令当场操你,`);
				if ((slave.rules.release.master === 1 && slave.trust >= -20) || disobedience(slave) > random(0, 99)) {
					if (slave.rules.release.master === 1 && slave.trust >= -20) {
						r.push(`哪个 ${he} 勤勉地执行`);
					} else {
						r.push(`哪个 ${he} 欣然接受`);
					}
					if (PC.pregMood === 2) {
						r.push(`执行，即使 "once" 很快变成 "more"。`);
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
						r.push(`但${he}发现，当${he}无法为你勃起时，${himself}<span class="devotion dec">感到羞辱</span>。`);
						slave.devotion -= 2;
					} else {
						r.push(`但 ${he} 不敢违反你定的规矩 ${him}.`);
					}
				}
			}
		}
		if (slave.counter.PCKnockedUp > 0) {
			const pregCountFactor = (slave.counter.PCKnockedUp * 5);
			if ((slave.devotion < -20 && slave.trust >= -20)) {
				r.push(`${He}让你怀孕了`);
				if (slave.counter.PCKnockedUp > 1) {
					r.push(`不止一次`);
				}
				r.push(`而${he}也心知肚明。这<span class="devotion dec">极大地提升了${his}的自尊</span>，并让${him}对你略占上风。`);
				slave.devotion -= pregCountFactor;
				if (slave.counter.PCChildrenFathered > 0) {
					r.push(`更棒的是；你生下了 ${his}孩子${slave.counter.PCChildrenFathered > 1 ? "ren" : ""}. 为了 ${him}, ${he} 是主导者，而你只是个等着被配种的母狗。 ${He}可能会引发丑闻，如果 ${he}开始跑动 ${his}嘴巴，某样东西 ${he}在每次机会上统治你 ${he}假设<span class="defiant inc">你会试图安抚 ${him}以保持 ${him}安静.</span>`);
					slave.devotion -= (5 + pregCountFactor);
					slave.trust += (5 + pregCountFactor);
				}
			} else if (slave.devotion > 20 && slave.trust > 50 && PC.pregSource === slave.ID) {
				r.push(`${He} 怀孕了`);
				if (slave.counter.PCKnockedUp > 1) {
					r.push(r.pop() + ",");
					r.push(`不止一次，`);
				}
				r.push(`并选择保留 ${his}孩子${PC.pregType > 1 ? "ren" : ""}。这对 ${him}, 自从 ${he}来说令人激动。你一定认为<span class="trust inc">某些价值</span>很重要。就个人而言，你可能需要 ${him} 对你过度保护一点就好了。`);
				slave.trust += pregCountFactor;
				if (slave.counter.PCChildrenFathered > 0) {
					r.push(`既然你已经生育了孩子${slave.counter.PCChildrenFathered > 1 ? "ren" : ""} 因为 ${him} 已经，你已经与 <span class="devotion inc">持久绑定</span> ${him}. You may not see ${him} 作为你的爱人，但你的行为已使这一关系更加稳固，并且 ${he} 非常乐意满足任何欲望 ${his}，但你的配偶可能看到。`);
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
				r.push(`${He} 觉得你极具威慑力，忍不住会 <span class="trust dec">不由自主地蜷缩</span> when you are near.`);
			} else if (intimidated > 0) {
				r.push(`${He}觉得你很可怕，使${him}在你身边<span class="trust dec">紧张不安</span>。`);
			} else if (intimidated <= -5) {
				r.push(`${He}觉得你完全无害，<span class="trust inc">几乎感受不到来自你的威胁</span>。`);
			} else if (intimidated < 0) {
				r.push(`${He}并不觉得你很可怕，这让${him}在你身边<span class="trust inc">放松下来</span>。`);
			}
			slave.trust -= 1 * intimidated;
		}
		if (slave.devotion <= 20 && slave.devotion >= -50) {
			if (slave.trust > 20 && slave.devotion <= -20) {
				r.push(`${slave.slaveName} 不喜欢你，并且认为你不会惩罚 ${him} 严重； ${his} <span class="devotion dec">对你的敬意严重降低</span> by this lack of respect.`);
				slave.devotion -= 4;
			} else if (slave.trust >= -20) {
				r.push(`${slave.slaveName}既不喜欢也不害怕你，而这种缺乏尊重使${his}<span class="devotion dec">对你的敬意降低</span>。`);
				slave.devotion -= 2;
			}
		}
		const effectiveInt = (slave.intelligence + slave.intelligenceImplant);
		if (effectiveInt > 95) {
			if (gettingPersonalAttention) {
				r.push(`${slave.slaveName}'s <span class="intelligent">卓越的头脑</span> 强烈抗拒奴役，但既然你在给予 ${him} 你能够弥补的个人关注 ${his} 天才。`);
			} else {
				if (slave.trust < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">卓越智慧</span>强烈抵制奴隶制，但 ${he} 深深地害怕你到 ${he} 有意识地施加 ${himself} 出于自保而服从。`);
				} else if (slave.trust > 20 && slave.devotion < -20) {
					r.push(`${slave.slaveName}的<span class="intelligent">聪慧头脑</span>强烈<span class="devotion dec">排斥</span>成为你的奴隶，并促使${him}进一步<span class="defiant inc">削弱你。</span>`);
					slave.devotion -= 3;
					slave.trust += 2;
				} else {
					r.push(`${slave.slaveName}的<span class="intelligent">聪慧头脑</span>强烈<span class="devotion dec">抗拒</span>奴役，并促使${him}<span class="trust dec">畏惧你。</span>`);
					slave.devotion -= 2;
					slave.trust -= 2;
				}
			}
		} else if (effectiveInt > 50) {
			if (gettingPersonalAttention) {
				r.push(`${slave.slaveName}'s <span class="intelligent">高度敏锐的头脑</span> 天生抗拒奴役，但既然你给予 ${him} 你能够弥补的个人关注 ${his} 智力。`);
			} else {
				if (slave.trust < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">highly acute mind</span> naturally resists slavery, but ${he} 深深地害怕你到 ${he} 有意识地施加 ${himself} 出于自保而服从。`);
				} else if (slave.trust > 20 && slave.devotion < -20) {
					r.push(`${slave.slaveName}的<span class="intelligent">极为敏锐的头脑</span>自然而然地<span class="devotion dec">拒绝</span>成为你的奴隶，并促使${him}进一步<span class="defiant inc">与你作对。</span>`);
					slave.devotion -= 2;
					slave.trust += 1;
				} else {
					r.push(`${slave.slaveName}的<span class="intelligent">高度敏锐的头脑</span>天然<span class="devotion dec">抗拒</span>奴役，并促使${him} <span class="trust dec">畏惧你。</span>`);
					slave.devotion -= 2;
					slave.trust -= 2;
				}
			}
		} else if (effectiveInt > 15) {
			if (gettingPersonalAttention) {
				r.push(`${slave.slaveName}'s <span class="intelligent">聪明的头脑</span>天生抗拒奴役，但既然你给予 ${him} 你能够弥补的个人关注 ${his} 聪明才智。`);
			} else {
				if (slave.trust < -20) {
					r.push(`${slave.slaveName}'s <span class="intelligent">intelligent mind</span> naturally resists slavery, but ${he} 深深地害怕你到 ${he} 有意识地施加 ${himself} 出于自保而服从。`);
				} else {
					r.push(`${slave.slaveName}的<span class="intelligent">聪慧头脑</span>天然<span class="devotion dec">抗拒</span>奴役。`);
					slave.devotion -= 2;
				}
			}
		} else if (effectiveInt < -95) {
			r.push(`${slave.slaveName}的<span class="stupid">愚钝头脑</span>天然<span class="devotion inc">接受</span>奴役，而且${he}愚蠢到会本能地<span class="trust inc">信任你</span>，认为你知道什么对${him}最好。`);
			slave.devotion += 2;
			slave.trust += 2;
		} else if (effectiveInt < -50) {
			r.push(`${slave.slaveName}'s <span class="stupid">愚钝头脑</span>天然<span class="devotion inc">接受</span>奴役，而且 ${he}'蠢到会本能地 <span class="trust inc">信任你</span> 知道什么's best.`);
			slave.devotion += 1;
			slave.trust += 1;
		} else if (effectiveInt < -15) {
			r.push(`${slave.slaveName}的<span class="stupid">不聪慧的头脑</span>天然<span class="devotion inc">接受</span>奴役。`);
			slave.devotion += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function FSImpacts(slave) {
		if (V.arcologies[0].FSPaternalistLaw === 1) {
			r.push(`你的生态建筑中完全家长制的社会鼓励 ${him} to <span class="trust inc">信任你</span>.`);
			slave.trust += 1;
		} else if (V.arcologies[0].FSPaternalist >= random(1, 120)) {
			r.push(`你的生态建筑中的家长制文化鼓励 ${him} to <span class="trust inc">信任你</span>.`);
			slave.trust += 1;
		}
		if (V.arcologies[0].FSChattelReligionistLaw === 1) {
			r.push(`你作为神权拱城先知的地位鼓舞着 ${him} to <span class="trust inc">信任你</span>.`);
			slave.trust += 1;
		} else if (V.arcologies[0].FSChattelReligionist >= random(1, 120)) {
			r.push(`你的生态建筑中无处不在的宗教促使${him} <span class="trust inc">信任你。</span>`);
			slave.trust += 1;
		}
		if (FutureSocieties.isActive('FSRestart')) {
			if (slave.bellyPreg >= 1500 && slave.devotion <= 20) {
				if (slave.breedingMark === 1) {
					r.push(`醒目地展示在${his}隆起的孕肚上的印记使${him}满怀一种<span class="trust inc">过度的自豪感。</span>`);
					slave.trust += 5;
				} else {
					r.push(`在一个厌恶奴隶繁育的社会里，显怀会让你充满 ${him} with <span class="trust dec">恐惧</span> for ${himself}和 ${his}未出生的孩子。`);
					slave.trust -= 10;
				}
			} else if (slave.pregKnown === 1 && slave.devotion <= 20) {
				r.push(`在一个厌恶奴隶繁育的社会里，怀孕会让你充满 ${him} with <span class="trust dec">担忧</span> that you'll harm ${him} or ${his}未出生的孩子。`);
				slave.trust -= 5;
			}
		}
		if (V.arcologies[0].FSChattelReligionistCreed === 1) {
			if (V.nicaea.focus === "slaves") {
				r.push(`${V.nicaea.name}的<span class="devotion inc">教义侧重于奴隶</span>，并在${him}各处不断被重复。`);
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
				r.push(`${slave.slaveName}看到${his}的身体永远离去，有些伤心。`);
			} else if (slave.devotion >= -50) {
				r.push(`${slave.slaveName}发现${his}的身体永远消失了，感到<span class="devotion dec">不安</span>，损害了${his} <span class="trust dec">信任你的能力。</span>`);
				slave.devotion -= 30;
				slave.trust -= 30;
			} else {
				r.push(`${slave.slaveName} is <span class="devotion dec">极度不安</span> that ${he}'ll never see ${his} 重新拥有身体。所剩无几， ${he} 很容易借……来复仇 <span class="defiant inc">completely rejecting your ownership of ${him} 喝。</span>`);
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
			r.push(`自从 ${he}爱你， ${he} 对此前景百感交集，但 ${he} 更愿意将其视为你照顾 ${him}. 它是 ${his} 最喜欢的科目，和 ${his}对此有强烈的感觉`);
			if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`提倡家长式理念，并<span class="reputation inc">提升你的声誉。</span>`);
				FutureSocieties.Change("Paternalist", 2);
			} else {
				r.push(`<span class="reputation inc">improves your reputation.</span>`);
				repX(V.FSSingleSlaveRep * 2, "retirement", slave);
			}
		} else if (slave.devotion >= -20) {
			r.push(`获释的前景<span class="devotion inc">鼓励${him}服从奴役</span>，并<span class="trust inc">鼓励${him}保持乐观。</span>`);
			slave.devotion += 2;
			slave.trust += 2;
		} else {
			r.push(`获释的前景鼓励${him}去<span class="trust inc">忍受一切。</span>`);
			slave.trust += 2;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function retirementToCitizenThoughts(slave) {
		r.push(`${His} 从性奴役中退休并获得公民身份的日子即将到来。`);
		if (slave.devotion > 95) {
			r.push(`自从 ${he}爱你， ${he} 对此前景百感交集，但 ${he} 更愿意将其视为你照顾 ${him}. 这个`);
			if (FutureSocieties.isActive('FSPaternalist')) {
				r.push(`提倡家长式理念，并<span class="reputation inc">提升你的声誉。</span>`);
				FutureSocieties.Change("Paternalist", 2);
			} else {
				r.push(`<span class="reputation inc">improves your reputation.</span>`);
				repX(V.FSSingleSlaveRep, "retirement", slave);
			}
		} else if (slave.devotion >= -20) {
			r.push(`获释的前景<span class="devotion inc">使${him}振奋</span>，并<span class="trust inc">使${him}乐观。</span>`);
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
			r.push(`自从 ${he}爱你， ${he} 不过，她拼命不去想这件事 ${he} 偶尔会无缘无故地突然哭起来。`);
		} else if (slave.devotion > 20) {
			r.push(`总而言之，<span class="trust dec">${he}感到非常害怕。</span>`);
			slave.trust -= 3;
		} else {
			r.push(`${He}充满了<span class="trust dec">恐惧</span>和<span class="devotion dec">惊骇。</span>`);
			slave.devotion -= 3;
			slave.trust -= 3;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function cruelRetirementThoughts(slave) {
		if (slave.devotion > 95) {
			r.push(`自从 ${he}爱你， ${he} 不过，她尽量不去想这件事 ${he}偶尔似乎心事重重。`);
		} else if (slave.devotion > 20) {
			r.push(`The prospect <span class="trust dec">scares ${him} 喝。</span>`);
			slave.trust -= 2;
		} else {
			r.push(`这一前景<span class="trust dec">吓到</span>，并<span class="devotion dec">令${him}厌恶。</span>`);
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
				r.push(`${He}知道它距离${his}永久纳入生态建筑还有不到一年's milk production systems.`);
				cruelRetirementIsSoonThoughts(slave);
			} else {
				r.push(`${He}知道 ${his} 她离被永久纳入生态建筑群的产奶系统已经不远了。`);
				cruelRetirementThoughts(slave);
			}
		} else if (V.policies.retirement.fate === "arcade") {
			if (expectedTime < 2) {
				r.push(`${He} 知道距离……还有不到一年 ${he} 将被永久封存在一件只留有阴茎孔洞的紧身衣中。`);
				cruelRetirementIsSoonThoughts(slave);
			} else {
				r.push(`${He}知道 ${his} 作为性爱玩偶的最终命运已不远矣。`);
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
				r.push(`${He} 知道距离……还有不到一年 ${his}契约结束。`);
				if (slave.devotion > 95) {
					r.push(`自从 ${he}爱你， ${he} 对这一前景心情复杂。`);
				} else if (slave.devotion >= -20) {
					r.push(`自由的前景<span class="devotion inc">鼓励${him}服从你的命令</span>，并<span class="trust inc">鼓励${him}保持乐观。</span>`);
					slave.devotion += 2;
					slave.trust += 2;
				} else {
					r.push(`自由的希望促使${him}<span class="trust inc">忍受一切。</span>`);
					slave.trust += 2;
				}
			} else {
				r.push(`的事实是 ${he} 是契约仆役，而非永久奴隶，从未真正远离 ${his} 心思。`);
				if (slave.devotion > 95) {
					r.push(`自从 ${he}爱你， ${he} 对最终获得自由心情复杂。`);
				} else if (slave.devotion >= -20) {
					r.push(`最终获得自由的希望 <span class="devotion inc">使 ${him} 振作起来</span>，并 <span class="trust inc">让 ${him} 感到乐观。</span>`);
					slave.devotion += 1;
					slave.trust += 1;
				} else {
					r.push(`获得最终自由的希望，反而让奴隶身份的屈辱 <span class="trust inc">weigh lightly</span> on ${him}.`);
					slave.trust += 1;
				}
			}
			if (slave.devotion <= 20) {
				if (slave.indentureRestrictions >= 2) {
					r.push(`${He}也<span class="trust inc">能依靠</span>来自${his}契约奴役的保护。`);
					slave.trust += 1;
				} else if (slave.indentureRestrictions >= 1) {
					r.push(`${He}也<span class="trust inc">能够相信</span>${his}契约奴役对${his}待遇施加的限制。`);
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
								r.push(`${He}<span class="devotion inc">更顺从</span>且<span class="trust inc">更宽容，</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He}做${his} 最好<span class="trust inc">保持坚强,</span>`);
								slave.trust += 1;
							}
							r.push(`自从 ${he}知道 ${his} 自由只差几千根鸡巴的距离。`);
						}
					}
					if (V.policies.retirement.milk > 0) {
						if (slave.counter.milk >= V.policies.retirement.milk * 0.8) {
							if (slave.devotion >= -20) {
								r.push(`${He}<span class="devotion inc">更顺从</span>且<span class="trust inc">更宽容，</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He}做${his} 最好<span class="trust inc">保持坚强,</span>`);
								slave.trust += 1;
							}
							r.push(`自从 ${he}知道${he} will be free if ${his} 乳房能多挤出一点奶水。`);
						}
					}
					if (V.policies.retirement.cum > 0) {
						if (slave.counter.cum >= V.policies.retirement.cum * 0.8) {
							if (slave.devotion >= -20) {
								r.push(`${He}<span class="devotion inc">更顺从</span>且<span class="trust inc">更宽容，</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He}做${his} 最好<span class="trust inc">保持坚强,</span>`);
								slave.trust += 1;
							}
							r.push(`自从 ${he}知道${he} will be free if ${his} 肉棒能多喷出一点精液。`);
						}
					}
					if (V.policies.retirement.births > 0) {
						if (slave.counter.births >= V.policies.retirement.births * 0.6) {
							if (slave.devotion >= -20) {
								r.push(`${He}<span class="devotion inc">更顺从</span>且<span class="trust inc">更宽容，</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He}做${his} 最好<span class="trust inc">保持坚强,</span>`);
								slave.trust += 1;
							}
							r.push(`自从 ${he}知道${he} 只需再成功孕育几次就能获得自由。`);
						}
					}
					if (V.policies.retirement.kills > 0) {
						if (slave.counter.pitKills >= V.policies.retirement.kills * 0.6) {
							if (slave.devotion >= -20) {
								r.push(`${He}<span class="devotion inc">更顺从</span>且<span class="trust inc">更宽容，</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He}做${his} 最好<span class="trust inc">保持坚强,</span>`);
								slave.trust += 1;
							}
							r.push(`自从 ${he} 知道在坑里再多杀一点就能赢 ${his}自由。`);
						}
					}
					if (V.policies.retirement.income > 0) {
						if ((slave.lifetimeCashIncome - slave.lifetimeCashExpenses) >= V.policies.retirement.income * 0.6) {
							if (slave.devotion >= -20) {
								r.push(`${He}<span class="devotion inc">更顺从</span>且<span class="trust inc">更宽容，</span>`);
								slave.devotion += 1;
								slave.trust += 1;
							} else {
								r.push(`${He}做${his} 最好<span class="trust inc">保持坚强,</span>`);
								slave.trust += 1;
							}
							r.push(`因为${he}知道${he}很快就能买回${his}自由，只要${he}继续挣钱。`);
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
					r.push(`由于你总是处于兴奋状态，`);
				} else {
					r.push(`因为你根本没有足够多的专属性玩具供你消遣,`);
				}
				r.push(`and this <span class="devotion inc">`);
				if (slave.devotion > 50) {
					r.push(`加剧${his} 对你的爱.</span>`);
				} else {
					r.push(`迫使${him}逐渐习惯性奴役。</span>`);
				}
			} else if (App.EndWeek.saVars.freeSexualEnergy === 2) {
				r.push(`${He} 从你那里得到一些性关注，因为你没有足够多的专属性玩具供你消遣，而这 <span class="devotion inc">`);
				if (slave.devotion > 50) {
					r.push(`建立 ${his} 与你的亲密关系.</span>`);
				} else {
					r.push(`获得 ${him} 习惯于做你的性奴。</span>`);
				}
			} else {
				r.push(`${He} 偶尔从你那里得到一些性方面的关注，因为你几乎没有足够的专属玩物来供自己消遣, <span class="devotion inc">`);
				if (slave.devotion > 50) {
					r.push(`让 ${him}感觉更接近你。</span>`);
				} else {
					r.push(`保持 ${him}知情 ${he}'s 是你的性奴。</span>`);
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
					r.push(`自从 ${he}'s 模棱两可且恐惧，<span class="devotion inc">集体奉献</span> <span class="trust inc">和信任</span>你的奴隶会影响 ${him}一点。`);
				} else if (collectiveTrustEffect === 0) {
					r.push(`自从 ${he}'s 对你模棱两可，<span class="devotion inc">集体奉献</span>你的奴隶对你的情感会影响 ${him}一点。`);
				} else {
					r.push(`自从 ${he}'s 对你模棱两可，<span class="devotion inc">集体奉献</span>你的奴隶对你的情感会影响 ${him}略微，但他们的<span class="trust dec">普遍恐惧</span>会影响${him}也会影响。`);
				}
			} else if (collectiveDevotionEffect === 0) {
				if (collectiveTrustEffect === 1) {
					r.push(`自从 ${he}对你感到恐惧，你奴隶们对你的<span class="trust inc">集体信任</span>会影响${him}一点。`);
				} else if (collectiveTrustEffect === -1) {
					r.push(`自从 ${he}不信任你，你奴隶们对你感到的<span class="trust dec">集体恐惧</span>会影响${him}一点。`);
				}
			} else {
				if (collectiveTrustEffect === 1) {
					r.push(`这<span class="devotion dec">集体愤怒</span>你的奴隶们感到的会加强${his}自己的感受，但他们的<span class="trust inc">集体信任</span>也会影响${him}一点。`);
				} else if (collectiveTrustEffect === 0) {
					r.push(`这<span class="devotion dec">集体愤怒</span>你的奴隶们感到的会加强${his}自己的感受。`);
				} else {
					r.push(`这<span class="devotion dec">集体愤怒</span><span class="trust dec">和恐惧</span>你的奴隶们感到的会加强${his}自己的感受。`);
				}
			}
		}
		if (assignmentVisible(slave)) {
			if (V.arcade !== 0 || (V.dairy !== 0 && V.dairyRestraintsSetting >= 2)) {
				if (slave.devotion <= 95) {
					r.push(`${He} 知道`);
					if (V.arcade !== 0) {
						if (V.dairy !== 0 && V.dairyRestraintsSetting >= 2) {
							r.push(`${V.arcadeName}和 ${V.dairyName},`);
						} else {
							r.push(`${V.arcadeName},`);
						}
					} else {
						r.push(`${V.dairyName},`);
					}
					r.push(`而且<span class="trust dec">害怕</span>你可能会把${him}送到那里。`);
					slave.trust -= 1;
				} else {
					r.push(`${He} 知道你其他的某些奴隶会遭遇可怕的工业命运，但 ${he} 爱你到如此程度，以至于 ${he} 尽量不去想这件事。`);
				}
			}
			if (App.EndWeek.saVars.slaveTortured !== "none") {
				if (!getPersonalAttention(slave.ID, "torture")) {
					if (canSee(slave) && slave.assignment === Job.FUCKTOY) {
						if (slave.fetish === Fetish.SADIST) {
							r.push(`${He}<span class="devotion inc">觉得</span>看着你花空闲时间虐待一个无助的奴隶很有趣。另一方面，${he}可能是下一个，这<span class="trust dec">有点令人担忧。</span>`);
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
								r.push(`什么 ${(slave.hears === -1) ? "little" : ""} ${he} 他听到从你的办公室里传出来的 <span class="devotion dec">令人极度不安;</span> 一个遭受如此摧残的奴隶不该如此绝望地乞求更多。`);
								if (slave.hears === -1) {
									slave.devotion -= 5;
								} else {
									slave.devotion -= 10;
								}
							}
						} else if (slave.fetish === Fetish.SADIST) {
							r.push(`从你的办公室里传出的惊恐声响，给人一种如此 <span class="devotion inc">令人愉快地残忍</span> 的氛围，弥漫在你的公寓里。`);
							slave.devotion++;
						} else if (App.EndWeek.saVars.slaveTortured === "love") {
							r.push(`一个深信不疑的奴隶被残忍殴打时发出的凄厉惨叫在顶层公寓中回荡，足以让人惊骇至极 ${him}.`);
							if (slave.hears === -1) {
								r.push(`如果只${he} 能听出实际情况有多糟糕。`);
								slave.trust -= 10;
							} else {
								slave.trust -= 15;
							}
						} else if (App.EndWeek.saVars.slaveTortured === "normal") {
							r.push(`从你办公室传出的惊恐声响不断 ${him} <span class="trust dec">总是提心吊胆。</span>`);
							if (slave.hears === -1) {
								r.push(`如果只${he} 能听出它们实际上有多糟。`);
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
						r.push(`因为${he}知道${his}做爱的本领，${he}希望有朝一日<span class="defiant inc">你会屈服于${his} ${slave.clit >= 3 ? "clit" : "dick"}</span>，并允许${him}<span class="devotion dec">发泄${his}怒火，借${PC.vagina === -1 ? "buggering" : "screwing"}你无情地。</span>`);
						slave.devotion -= 5;
						slave.trust += 5;
					} else if (slave.devotion < 20 && slave.trust > 20) {
						r.push(`${he}确信在某个时刻<span class="trust inc">你会来到${him} 为了这一辈子难得一遇的性爱。</span>`);
						slave.trust += 5;
					} else if (slave.trust < -20) {
						r.push(`${he} 是 <span class="trust dec">惊恐</span> 以至于某天你会决定去侵犯 ${his} penis because of ${his}插刺技巧。`);
						slave.trust -= 2;
					} else if (slave.devotion > 95) {
						r.push(r.pop() + ",");
						r.push(`尽管你没有和${him}做那事，${he}仍然崇拜你。`);
					} else if (slave.devotion <= 20) {
						r.push(`<span class="trust inc">${he}松了一口气</span>，因为你没有选择${him}做你的性玩具。`);
						slave.trust++;
					} else {
						r.push(`${he}不明白<span class="devotion dec">为什么你不让${him}${PC.vagina === -1 ? "sodomize" : "fuck"}也</span>你。`);
						slave.devotion -= 2;
					}
				} else if (slave.toyHole === ToyHole.DICK) {
					if (slave.devotion > 95 && slave.trust > 50) {
						r.push(`<span class="trust dec">${He}感到内疚</span>，因为自己可能是围绕你的流言的源头。`);
						slave.trust -= 5;
					} else if (slave.devotion < -50) {
						r.push(`${He} considers <span class="trust inc">你 ${his} bitch</span> and <span class="devotion dec">认为你理应承受围绕你的流言。</span>`);
						slave.trust += 5;
						slave.devotion -= 5;
					} else if (slave.devotion < -20 && slave.trust > 20) {
						r.push(`${He} just loves <span class="trust inc">you submiting to ${his} ${slave.clit >= 3 ? "clit" : "dick"}</span> and <span class="devotion dec">享受成为某些流言的源头</span> about you.`);
						slave.trust += 2;
						slave.devotion -= 2;
					} else if (slave.trust < 20) {
						r.push(`${He} 担心你<span class="trust dec">会责怪</span> ${him} 关于围绕你的谣言。`);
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
					r.push(`${He} 幻想自己能够做到 ${himself} 和 <span class="trust inc">放 ${slave.counter.PCKnockedUp ? "another" : "a"} 子宫里的私生子.</span>`);
				} else if (slave.fetish === Fetish.DOM || slave.fetish === Fetish.SADIST) {
					r.push(`${He} 幻想自己能够做到 ${himself}, 慢慢地<span class="trust inc">征服并支配你</span>在他的力量之下。`);
				} else {
					r.push(`${He}感到<span class="trust inc">更受鼓舞</span>，如果有机会挑战你。`);
				}
				slave.trust += 10;
			} else if (slave.devotion <= 20) {
				r.push(`<span class="trust inc">${His} 自信增加</span>因为 ${he} 认为<span class="devotion dec">${he} 能够利用你的弱点。</span>`);
				slave.devotion -= 5;
				slave.trust +=5;
			} else if (slave.trust <= 50) {
				r.push(`${He}感到<span class="trust dec">脆弱</span>，因为<span class="devotion dec">${his} ${getWrittenTitle(slave)}连${playerPronouns.himself}都保护不了。</span>`);
				slave.devotion -=5;
				slave.trust -=5;
			} else {
				r.push(`${He} 深知被侵犯是什么滋味，并且 <span class="devotion inc">${he} 理解你。</span>`);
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
					r.push(`${slave.slaveName}爱你，所以${he}觉得${himself}<span class="trust inc">没那么害怕你了。</span>`);
					slave.trust += 1;
				} else if (slave.trust <= 50) {
					r.push(`${slave.slaveName} 爱你，因此 ${he} 觉得 ${himself} <span class="trust inc">更信任你了一点。</span>`);
					slave.trust += 1;
				}
			} else if (slave.devotion > 60) {
				if (slave.trust <= 20) {
					r.push(`${slave.slaveName} 对你忠心耿耿，因此 ${he} 觉得 ${himself} <span class="trust inc">对你的畏惧少了一点。</span>`);
					slave.trust += 1;
				}
			} else if (slave.devotion < -50) {
				if (slave.trust > 20) {
					r.push(`${slave.slaveName} 恨你，但也不怕你, <span class="defiant inc">bolstering ${his} 不服从。</span>`);
					slave.trust += 5;
				} else {
					r.push(`${slave.slaveName} 恨你，因此 ${he} 觉得 ${himself} <span class="trust dec">对你的信任少了一点。</span>`);
					slave.trust -= 2;
				}
			}
		}
		if (slave.trust > 95) {
			if (slave.devotion < -20) {
				r.push(`${slave.slaveName} 感觉不到你的威胁，因此 ${he} 很容易 <span class="devotion dec">表达 ${his}对你的憎恨。</span>`);
				slave.devotion -= 10;
			} else if (slave.devotion <= 20) {
				r.push(`${slave.slaveName} 无条件信任你，因此 ${he} 觉得 ${himself} <span class="devotion inc">对你的憎恨少了一点。</span>`);
				slave.devotion += 1;
			} else if (slave.devotion <= 50) {
				r.push(`${slave.slaveName} 无条件信任你，因此 ${he} 觉得 ${himself} <span class="devotion inc">更喜欢你了一点。</span>`);
				slave.devotion += 1;
			}
		} else if (slave.trust > 50) {
			if (slave.devotion < -20) {
				r.push(`${slave.slaveName} 觉得你没有威胁，因此很容易 ${him} 与 <span class="devotion dec">违抗你.</span>`);
				slave.devotion -= 5;
			} else if (slave.devotion <= 20) {
				r.push(`${slave.slaveName} 信任你，因此 ${he} 觉得 ${himself} <span class="devotion inc">对你的憎恨少了一点。</span>`);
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
				r.push(`培养槽的印刻系统留下了一种 <span class="devotion inc">深层的、潜意识的`);
				if (slave.tankBaby === 2) {
					r.push(`need`);
				} else {
					r.push(`desire`);
				}
				r.push(`</span> 服务 ${his} 所有者。`);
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
					r.push(`${His}不屈不挠的本性引导${him} 去忘掉一些不愉快的事情 ${he}'s experienced this week, <span class="devotion inc">reducing their impact on ${his}对你的感觉.</span>`);
					slave.devotion += Math.trunc((slave.oldDevotion - slave.devotion) / 2);
				}
			}
		} else if (slave.health.tired > 30) {
			if (slave.devotion <= 50) {
				if (slave.devotion < slave.oldDevotion) {
					r.push(`对做过的一些不那么令人愉快的事 ${him} 本周滑动 ${his}疲惫的头脑，<span class="devotion inc">减少其影响于${his} feelings about you.</span>`);
					slave.devotion += Math.trunc((slave.oldDevotion - slave.devotion) / 4);
				}
			}
		}
		if (slave.health.tired > 30) {
			if (slave.trust >= -50) {
				if (slave.trust < slave.oldTrust) {
					r.push(`在 ${his} 疲劳状态， ${he}开始回忆起的事情比<span class="trust dec">实际情况更糟。</span>`);
					slave.trust -= Math.trunc((slave.oldTrust - slave.trust) / 2);
				}
			}
		}

		// CAPS ON DEVOTION GAIN
		if (slave.tankBaby === 1) {
			r.push(`孵化设施对${his}的思维进行了彻底服从${his} owner; ${he}的思维无法抵抗${his}的进步。`);
		} else if (slave.tankBaby === 2) {
			r.push(`The incubation facility conditioned ${his}的思维进行了彻底崇敬${his} owner; ${he} cannot resist ${his} progress.`);
		} else if (slave.devotion >= -20) {
			if (slave.devotion >= (slave.oldDevotion + 5)) {
				if (V.arcologies[0].FSChattelReligionist >= random(1, 100)) {
					r.push(`的自然韧性${his} 心灵被中无处不在的信仰与奴役的结合所征服 ${V.arcologies[0].name}, and ${he}不会抵抗${his} 沿着通往完全臣服的道路前进。`);
				} else if (gettingPersonalAttention) {
					r.push(`${He} 本周对你产生了如此多的敬意，以至于 ${his} 自然的反应是稍有反弹，但既然你给予了 ${him} 个人关注，你的魅力气场阻止了这一点。`);
				} else if (slave.devotion < 95) {
					r.push(`本周有太多事情驱使 ${him} 屈服顺从，以至于 ${his} 的内心 <span class="devotion dec">回弹了一些。</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				}
			}
		} else {
			if (slave.devotion >= (slave.oldDevotion + 5)) {
				if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
					r.push(`不过 ${he} 本周取得了进展，<span class="devotion dec">但受到 ${his} 骄傲.</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				} else if (slave.behavioralFlaw === BehavioralFlaw.BITCHY && canTalk(slave)) {
					r.push(`不过 ${he} 本周取得了进展，<span class="devotion dec">但受到独立性的限制 ${he} 通过冷嘲热讽重新获得。</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				} else if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
					r.push(`不过 ${he} made progress this week, <span class="devotion dec">it is limited by the independence ${he} 通过依赖于 ${his} 信仰.</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				} else if (slave.behavioralFlaw === BehavioralFlaw.LIBERATED) {
					r.push(`不过 ${he} made progress this week, <span class="devotion dec">it is limited by the independence ${he} 由于 ${his} 认为这是错误的道德信念。</span>`);
					slave.devotion = (slave.oldDevotion + 5);
				}
			}
		}

		// CAPS ON TRUST GAIN
		const trustCap = slave.oldTrust + 5;
		if (slave.tankBaby === 1) {
			r.push(`任何自然的疑虑 ${he} 都被克服了 ${his} conditioning in the incubation facility; ${he} 无法抗拒地信任 ${his} owner.`);
		} else if (slave.trust >= trustCap) {
			if (slave.trust >= -20) {
				if (slave.devotion < -20 && slave.trust > 20) {
					r.push(`任何疑虑 ${he} 都被克服了 ${his} 对 ${himself}, and ${he} 决定认定你毫无威胁。`);
				} else if (V.arcologies[0].FSChattelReligionist >= random(1, 100)) {
					r.push(`Any natural doubts ${he} harbors are overcome by ${his} 对人畜宗教主义的信念，和 ${he} does not resist ${his} 在通往完全信任你的道路上取得了进展。`);
				} else if (gettingPersonalAttention) {
					r.push(`${He} 本周对你产生了如此多的信任，以至于 ${his}自然的反应是怀疑${himself},但既然你给予${him}个人的关注, ${he}决定信任${his}对你的意志的理解。`);
				} else if (slave.trust < 95) {
					r.push(`${He} 本周对你产生了如此多的信任，以至于 ${he}<span class="trust dec">因自我怀疑而退缩了一点</span>。`);
					slave.trust = trustCap;
				}
			} else if (slave.behavioralFlaw === BehavioralFlaw.ODD && slave.collar !== "shock punishment") {
				r.push(`不过 ${he}本周有所进展, <span class="trust dec">但它受到 ${his}分心于 ${his} 你独特的特质。</span>`);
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
			r.push(`${His} 完美的忠诚与信任 <span class="reputation inc">提升了你的声望。</span>`);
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
					r.push(`${His} 极度的忠诚 <span class="reputation inc">提升了你的声望。</span>`);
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
					r.push(`${His} 公然无视你的统治 <span class="reputation dec">损害了你的声望。</span>`);
					repX(-30 * (slave.trust - 100), "slavesViewOfPC", slave);
				} else if (slave.energy <= 50 && App.Utils.sexAllowed(slave, PC)) {
					energyPlus += Math.trunc(slave.trust - 100);
				} else {
					r.push(`${His} 极度的信任 <span class="reputation inc">提升了你的声望。</span>`);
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
			r.push(`${His} 对 ${his} 性能力的信心 <span class="libido inc">改善了 ${his} 的低性欲。</span>`);
			slave.energy += energyPlus;
		}
		if (slave.devotion > 95) {
			r.push(`${slave.slaveName}'s <span class="devotion worship">虔诚已无可提升，</span>且 ${his}`);
		} else if (slave.devotion > 50) {
			if (slave.devotion > slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="devotion accept">忠诚增加</span>，并且 ${his}`);
			} else if (slave.devotion === slave.oldDevotion) {
				r.push(`${slave.slaveName} 的 <span class="devotion ambivalent">忠诚没有变化</span>，并且 ${his}`);
			} else {
				r.push(`${slave.slaveName}'s <span class="devotion resistant">忠诚下降</span>，并且 ${his}`);
			}
		} else if (slave.devotion >= -20) {
			if (slave.devotion > slave.oldDevotion) {
				r.push(`${slave.slaveName} 的 <span class="devotion inc">对你的好感增加</span>，并且 ${his}`);
			} else if (slave.devotion === slave.oldDevotion) {
				r.push(`${slave.slaveName}的<span class="noteworthy">对你的好感没有变化</span>，并且${his}`);
			} else {
				r.push(`${slave.slaveName}的<span class="devotion dec">对你的好感下降</span>，并且${his}`);
			}
		} else {
			if (slave.devotion > slave.oldDevotion) {
				r.push(`${slave.slaveName}'s <span class="devotion inc">抗拒下降</span>，并且 ${his}`);
			} else if (slave.devotion === slave.oldDevotion) {
				r.push(`${slave.slaveName}的<span class="noteworthy">抗拒没有变化</span>，并且${his}`);
			} else {
				r.push(`${slave.slaveName}'s <span class="devotion dec">抗性增加</span>和 ${his}`);
			}
		}
		if (slave.devotion < -20) {
			if (slave.trust > 95) {
				r.push(`<span class="defiant full">对你的恐惧已不复存在。</span>`);
			} else if (slave.trust > 20) {
				if (slave.trust > 20 && slave.trust > slave.oldTrust) {
					r.push(`<span class="defiant inc">对你的恐惧</span>本周下降了。`);
				} else if (slave.trust > 20 && slave.trust === slave.oldTrust) {
					r.push(`<span class="noteworthy">的恐惧</span>本周没有变化。`);
				} else {
					r.push(`<span class="improvement">fear increased</span> this week.`);
				}
			} else {
				if (slave.trust > slave.oldTrust) {
					r.push(`<span class="mediumaquamarine">fear dropped</span> this week.`);
				} else if (slave.trust === slave.oldTrust) {
					r.push(`<span class="noteworthy">的恐惧</span>本周没有变化。`);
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
					r.push(`<span class="noteworthy">的信任</span>本周没有变化。`);
				} else {
					r.push(`<span class="trust dec">trust dropped</span> this week.`);
				}
			} else {
				if (slave.trust > slave.oldTrust) {
					r.push(`<span class="trust inc">fear dropped</span> this week.`);
				} else if (slave.trust === slave.oldTrust) {
					r.push(`<span class="noteworthy">的恐惧</span>本周没有变化。`);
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
			r.push(`(虔诚: ${slave.devotion - slave.oldDevotion}; Trust: ${slave.trust - slave.oldTrust})`);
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
