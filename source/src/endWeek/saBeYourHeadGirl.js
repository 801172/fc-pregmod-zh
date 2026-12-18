/**
 * @param {FC.ReportSlave} slave
 * @returns {DocumentFragment}
 */
App.SlaveAssignment.beYourHeadGirl = function saBeYourHeadGirl(slave) {
	/** @type {(string|HTMLElement|DocumentFragment)[]} */
	const r = [];

	const arcology = V.arcologies[0];

	const {
		he, him, his, himself, He, His,
	} = getPronouns(slave);

	updateHGState(slave);
	jobPreface(slave);
	theHGLife(slave);
	if (V.personalAttention.task === PersonalAttention.SUPPORT_HG && !onBedRest(V.PC, true)) {
		playerHelpsHG(slave);
	}
	if (V.HGFormality === 0) {
		HGFormality(slave);
	}
	jobEffects(slave);
	if (slave.prestige === 0) {
		prestigeGain(slave);
	}
	cleanupVars(slave);

	return App.Events.makeNode(r);

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function updateHGState(slave) {
		V.HGTimeInGrade += 1;
		if (V.HGSuite === 1) {
			slave.rules.living = "luxurious";
		}
		slave.rules.rest = "restrictive";
		tired(slave);
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function jobPreface(slave) {
		if (arcology.FSEgyptianRevivalistLaw === 0) {
			r.push(`帮助管理你的其他奴隶。${He}在他们尝试但失败时帮助他们，并在他们不尝试失败时惩罚他们。`);
		} else {
			r.push(`担任你的配偶。尽管${he}仍是你的奴隶，${his}的地位却几乎不低于公民。${He} <span class="green">会像妾室一样为你的声望做出贡献</span>，而且${he}对${him}寄予的<span class="mediumaquamarine">信任</span><span class="hotpink">心知肚明</span>。`);
			slave.devotion += 1;
			slave.trust += 1;
			App.SlaveAssignment.pleaseYou(slave);
			if (slave.relationship > 4) {
				if (slave.relationshipTarget === V.ConcubineID) {
					const concubine = S.Concubine;
					if (areRelated(concubine, slave)) {
						const concubinePronouns = getPronouns(concubine);
						if (concubine.mother === slave.ID || concubine.father === slave.ID) {
							r.push(`你的妾室是你配偶的${concubinePronouns.daughter}-${concubinePronouns.wife}。说真的，${arcology.name}对你心怀仰慕，<span class="green">就如孩子对父亲一般。</span>`);
							repX(1000, "headGirl", slave);
						} else if (slave.mother === V.ConcubineID) {
							r.push(`你的妾室是你配偶的母-${concubinePronouns.wife}。确实，${arcology.name}仰慕你，<span class="green">如同孩子仰慕父亲。</span>`);
							repX(1000, "headGirl", slave);
						} else if (slave.father === V.ConcubineID) {
							r.push(`你的妾室是你配偶的父-${concubinePronouns.wife}。确实，${arcology.name}仰慕你，<span class="green">如同孩子仰慕父亲。</span>`);
							repX(1000, "headGirl", slave);
						} else {
							switch (areSisters(slave, concubine)) {
								case 1:
									r.push(`你的妾室是你配偶的双胞胎-${concubinePronouns.wife}。确实，${arcology.name}仰慕你，<span class="green">如同孩子仰慕父亲。</span>`);
									repX(1000, "headGirl", slave);
									break;
								case 2:
									r.push(`你的妾室是你正妻的${concubinePronouns.sister}-${concubinePronouns.wife}。的确，${arcology.name}对你心怀敬仰，<span class="green">就像孩子敬仰父亲一样。</span>`);
									repX(1000, "headGirl", slave);
									break;
								case 3:
									r.push(`你的妾室是你正妻的半血亲${concubinePronouns.sister}-${concubinePronouns.wife}。的确，${arcology.name}对你心怀敬仰，<span class="green">就像孩子敬仰父亲一样。</span>`);
									repX(1000, "headGirl", slave);
									break;
								default:
									r.push(`<span style="bold">出错了！把这个发到错误报告里！</span> 这<span class="red">不是</span>应有的样子。`);
									repX(500, "headGirl", slave);
							}
						}
					}
				} else {
					if (totalRelatives(slave) > 0) {
						const relation = getSlave(slave.relationshipTarget);
						const relationPronouns = getPronouns(relation);
						if (relation.mother === slave.ID || relation.father === slave.ID) {
							r.push(`你的配偶有一个 ${relationPronouns.daughter}-${relationPronouns.wife}。这<span class="green">理应如此。</span>`);
							repX(500, "headGirl", slave);
						} else if (slave.mother === relation.ID) {
							r.push(`你的配偶有一位母亲-${relationPronouns.wife}。这<span class="green">理所应当。</span>`);
							repX(500, "headGirl", slave);
						} else if (slave.father === relation.ID) {
							r.push(`你的配偶有一位父亲-${relationPronouns.wife}。这<span class="green">理所应当。</span>`);
							repX(500, "headGirl", slave);
						} else {
							switch (areSisters(slave, relation)) {
								case 1:
									r.push(`你的配偶有一位双胞胎-${relationPronouns.wife}。这<span class="green">理所应当。</span>`);
									repX(500, "headGirl", slave);
									break;
								case 2:
									r.push(`你的配偶有一个 ${relationPronouns.sister}-${relationPronouns.wife}。这<span class="green">理应如此。</span>`);
									repX(500, "headGirl", slave);
									break;
								case 3:
									r.push(`你的配偶有一半 ${relationPronouns.sister}-${relationPronouns.wife} 血统。这 <span class="green">正该如此。</span>`);
									repX(500, "headGirl", slave);
									break;
							}
						}
					}
				}
			}
		}
		if (App.EndWeek.saVars.HGEnergy === 0) {
			r.push(`${He}注意到${his} <span class="health dec">疲劳妨碍了</span>对你奴隶的训练，因此${he}本周将${his}注意力集中在${himself}上，以<span class="health inc">纠正这一情况。</span>`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * */
	function theHGLife(slave) {
		if (V.HGTimeInGrade > 12) {
			if (V.HGSuite === 1) {
				r.push(`Being continually trusted with this position <span class="hotpink">increases ${his} devotion to you,</span> and encourages ${him} to <span class="mediumaquamarine">trust you in turn;</span> ${he}'s also <span class="hotpink">grateful</span> for ${his} nice suite, which makes ${him} 自由城邦中为奴隶提供待遇最好的地方之一。`);
				slave.devotion += 4;
				slave.trust += 4;
			} else if (slave.rules.living === "luxurious") {
				r.push(`持续被委以此职位<span class="hotpink">会提升${his}对你的忠诚</span>，并促使${him}转而<span class="mediumaquamarine">信任你。</span>`);
				slave.devotion += 4;
				slave.trust += 4;
			} else {
				r.push(`持续被信任担任这个职位<span class="hotpink">略微增加了${his}对你的忠诚，</span>尽管${he}心存疑虑，因为${he}不被允许拥有${his}自己的房间来将${him}与其他奴隶区分开。`);
				slave.devotion += 1;
			}
		} else {
			if (V.HGSuite === 1) {
				r.push(`${He}的<span class="mediumaquamarine">感激</span>是因为${his}漂亮的套房，这使${him}成为自由城市中待遇最好的奴隶之一。`);
				slave.trust += 4;
			} else if (slave.rules.living !== "luxurious" && slave.devotion <= 50) {
				r.push(`鉴于${his}崇高的地位，${he}<span class="mediumorchid">心存疑虑</span>，质疑${his}对你的价值，因为${he}不被允许拥有${his}自己的房间来将${him}与其他奴隶区分开。`);
				slave.devotion -= 2;
			}
		}
		if (slave.rules.living !== "luxurious") {
			r.push(`${His}的职责<span class="red">在身心上都很消耗人，</span>尤其是仅凭着`);
			if (slave.rules.living === "normal") {
				r.push(`bed`);
			} else {
				r.push(`cot`);
			}
			r.push(`在奴隶宿舍里等着 ${him}。`);
		}
		if (App.SlaveAssignment.PartTime.efficiencyModifier(slave) < 1) {
			r.push(`${His} 的兼职工作占用了管理奴隶的时间。`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function playerHelpsHG(slave) {
		r.push(`你这周正与${him}合作，和${V.assistant.name}一起腾出${his}的一些时间，好让${he}能针对更多需要个别关注的奴隶。`);
		if (slave.trust > 95) {
			r.push(`${He}如此信任你，以至于${he}可以充当你的得力右手，让${him}以惊人的效率监管你的奴隶。`);
		} else {
			r.push(`这种安排<span class="mediumaquamarine">增进了你们之间的信任</span>。`);
			slave.trust += 2;
		}
		if (slave.health.tired > 30) {
			r.push(`这也减轻了${his}疲惫肩膀上的负担。`);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function HGFormality(slave) {
		if (slave.trust > 95) {
			r.push(`每隔一段时间，当你独自一人时，${he}会称呼你${properTitle()}。${He}将你允许其这样做视为神圣之事，并<span class="hotpink">因此爱你。</span>`);
			slave.devotion += 1;
		} else {
			r.push(`你允许在私下里不拘礼节<span class="mediumorchid">让${him}</span>有点困惑，因为${he}还没有完全自信到能坦然接受这个想法。`);
			slave.devotion -= 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function jobEffects(slave) {
		if (slave.fetishKnown === 1) {
			if (slave.fetish === Fetish.DOM) {
				if (slave.fetishKnown === 1 && slave.fetishStrength <= 95) {
					r.push(`让所有奴隶敬仰并服从${him}会促进${his} <span class="lightcoral">支配倾向。</span>`);
					slave.fetishStrength += 4;
				}
			} else if (fetishChangeChance(slave) > jsRandom(0, 100)) {
				r.push(`让所有奴隶敬仰并服从${him}会影响${his}的性取向，使${him}变得颇有几分<span class="lightcoral">女施虐狂的架势。</span>`);
				fetishChange(slave, Fetish.DOM, 20);
			} else if (slave.fetishStrength <= jsRandom(20, 60)) {
				r.push(`${he}所见所历的性事花样繁多，<span class="pink">拓宽了${his}的性趣</span>，并使${him}倾向于在性事中扮演支配角色。`);
				slave.fetishStrength -= 4;
			}
		} else {
			if (slave.fetish === Fetish.DOM) {
				r.push(`让所有奴隶都敬仰并服从 ${him} clearly excites ${him}; <span class="lightcoral">${he}'s a natural dom!</span>`);
				slave.fetishKnown = 1;
			} else if (fetishChangeChance(slave) > jsRandom(0, 100)) {
				r.push(`让所有奴隶敬仰并服从${him}会影响${his}的性取向，使${him}变得颇有几分<span class="lightcoral">女施虐狂的架势。</span>`);
				fetishChange(slave, Fetish.DOM, 20);
			}
		}

		if (slave.rules.lactation === "induce") {
			r.push(`${He}将乳腺刺激纳入${his}的奴隶训练方案中，试图让${his}为你泌乳。`);
			r.push(induceLactation(slave, 3));
			if (slave.lactation === 1) {
				slave.rules.lactation = "maintain";
			}
		} else if (slave.rules.lactation === "maintain") {
			r.push(`正确的哺乳和挤奶技巧是${his}奴隶训练计划中的重要部分，既为了保持${his}的乳汁流动，也为了防止不断增加的压力干扰${his}的工作。`);
			slave.lactationDuration = 2;
			slave.boobs -= slave.boobsMilk;
			slave.boobsMilk = 0;
		}

		if (slave.dick > 0 && V.universalRulesImpregnation === "HG" && canPenetrate(slave)) {
			r.push(`${He} 觉得${his}随意使奴隶受孕的职责在性方面令人满足。`);
			slave.need = 0;
		} else if (slaveCount() > 5) {
			r.push(`很少有一天不会让${him}在你的奴隶中找到发泄${his}性欲望的途径。`);
			slave.need = 0;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function prestigeGain(slave) {
		if (V.HGTimeInGrade + ((slave.intelligence + slave.intelligenceImplant) / 10) + (slave.devotion / 10) + (slave.trust / 10) > 50) {
			r.push(`${slave.slaveName}作为你的首席女奴，长期尽职尽责地服务，以至于你的许多市民已经将${his}的话视为你意志的延伸而加以倚重；他们相信，若${he}做了某事，那是因为你信任${him}去做。<span class="green">${He}凭借${his}自身的本事赢得了声望，这对一个奴隶而言是了不起的成就！</span>`);
			slave.prestige += 1;
			slave.prestigeDesc = `许多公民敬重$his作为你的首席女孩长期而能干的服务。`;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function cleanupVars(slave) {
		if (!App.Data.Careers.Leader.HG.includes(slave.career) && slave.skill.headGirl < Constant.MASTERED_XP) {
			const skillIncrease = jsRandom(1, 3 + Math.floor(slave.devotion / 15) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 15));
			r.push(slaveSkillIncrease('headGirl', slave, skillIncrease));
		}
		slave.health.tired = Math.clamp(slave.health.tired, 0, 1000);
	}
};
