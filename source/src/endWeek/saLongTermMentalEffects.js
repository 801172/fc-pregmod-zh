/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.longTermMentalEffects = function saLongTermMentalEffects(slave) {
	const r = [];

	const {
		he, him, his, himself, girl, He, His,
	} = getPronouns(slave);

	if (slave.fetish === Fetish.MINDBROKEN) {
		applyMindbroken(slave);
	} else if (slave.fuckdoll === 0) {
		asexualOvariesBurnout(slave);
		sexualAttraction(slave);
		if (slave.behavioralQuirk !== BehavioralQuirk.NONE) {
			behavioralQuirkEffects(slave);
		}
		if (slave.sexualQuirk !== SexualQuirk.NONE) {
			sexualQuirkEffects(slave);
		}
		if (slave.fetishKnown === 1) {
			fetishEffects(slave);
		}
		if (slave.behavioralFlaw !== BehavioralFlaw.NONE) { // Moved out of .fetishKnown for the devout block to be more prominent.
			behavioralFlawEffects(slave);
		}
		if (slave.sexualFlaw !== SexualFlaw.NONE) {
			sexualFlawEffects(slave);
			paraphiliaImpacts(slave);
		}
		if (slave.energy > 95) {
			nymphoDevotionGain(slave);
		}
		careerEffects(slave);
	}
	r.push(App.SlaveAssignment.saSmartPiercingEffects(slave));
	if (slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0) {
		organicFetishDevelopments(slave);
		if (slave.fetishKnown !== 0 && slave.fetish !== Fetish.NONE) {
			paraphiliaAcquisition(slave);
		}
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function asexualOvariesBurnout(slave) {
		if (slave.ovaImplant === OvaryImplantType.ASEXUAL && isFertile(slave) && (slave.preg === 0 || (slave.preg >= 0 && slave.geneticQuirks.superfetation === 2))) {
			r.push(`频繁的内部射精和伴随的高潮由${his}卵巢改造引起，使${him}始终保持性满足。`);
			if (slave.energy >= 10 && (slave.attrXY >= 10 || slave.attrXX >= 10)) {
				r.push(`然而，持续的自慰既 <span class="stat drop">损害了 ${he} 觉得有吸引力的东西</span>，又 <span class="libido dec">让性爱变得不那么令人满足。</span>`);
				slave.energy -= 10;
				slave.attrXY = Math.clamp(slave.attrXY - 10, 0, 100);
				slave.attrXX = Math.clamp(slave.attrXX - 10, 0, 100);
			} else if (slave.energy >= 10) {
				r.push(`不过，持续的自慰<span class="libido dec">使性爱变得不那么令人满足。</span>`);
				slave.energy -= 10;
			} else if (slave.attrXY >= 10 || slave.attrXX >= 10) {
				r.push(`然而，持续的自慰<span class="stat drop">扭曲了${he}觉得有吸引力的对象。</span>`);
				slave.attrXY = Math.clamp(slave.attrXY - 10, 0, 100);
				slave.attrXX = Math.clamp(slave.attrXX - 10, 0, 100);
			}
			slave.need = 0;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function sexualAttraction(slave) {
		let t = [];
		if (slave.attrXY <= 35) {
			if (slave.energy >= 20) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					if (slave.fetishKnown === 1) {
						t.push(`最近，${he}一直在幻想臣服于高大强壮的男人。${His}对与男人性交的厌恶<span class="positive">有所缓和。</span>`);
					}
					slave.attrXY += 3;
				} else if (slave.fetish === Fetish.BUTTSLUT) {
					if (slave.fetishKnown === 1) {
						t.push(`最近，${he} 一直在重新考虑 ${his} 对被男人鸡奸的不情愿。${His} 对与男人性爱的反感 <span class="positive">有所缓和。</span>`);
					}
					slave.attrXY += 3;
				} else if (slave.fetish === Fetish.PREGNANCY) {
					if (slave.fetishKnown === 1) {
						t.push(`最近，${he}一直幻想着被搞大肚子。${His}对与男人做爱的厌恶<span class="positive">有所缓和。</span>`);
					}
					slave.attrXY += 3;
				}
				if (slave.behavioralQuirk === BehavioralQuirk.ADORESMEN) {
					t.push(`${He} 喜欢与男人共度时光，并开始 <span class="positive"> 重新考虑 ${his} 不愿被男人操的意愿。</span>`);
					slave.attrXY += 3;
				}
				if (slave.dick > 0) {
					if (slave.energy >= 40) {
						if (slave.counter.anal > 0 && canDoAnal(slave)) {
							t.push(`每当${he}在${his}屁股里插着一根鸡巴的情况下射精时，${his} <span class="positive">对与男性发生性关系的抗拒就会被消磨掉一些。</span>`);
							slave.attrXY += 3;
						}
					}
				}
				if (slave.devotion > random(1, 100)) {
					t.push(`你弧城中的氛围如此无处不在地充满性意味，以至于${he} <span class="positive">重新考虑${his}不愿与男人发生性关系的想法。</span>`);
					slave.attrXY += 3;
				}
			} else {
				t.push(`${His}性欲低下，限制了${his}性征的自然发育。`);
			}
			if (slave.devotion >= -20) {
				if (slave.genes === GenderGenes.MALE) {
					switch (random(1, 5)) {
						case 1:
							if (slave.piercing.nose.weight) {
								t.push(`${He} 被 ${his} 迷住了`);
								if (slave.piercing.nose.weight > 1) {
									t.push(`性感的鼻环，不自觉地认为${himself}比<span class="positive">更漂亮，更适合接受性行为。</span>`);
								} else {
									t.push(`漂亮的鼻子小穿孔，感觉<span class="positive">更像个小姑娘了。</span>`);
								}
								slave.attrXY += 1;
							}
							break;
						case 2:
							if (slave.piercing.eyebrow.weight) {
								t.push(`${His}`);
								if (slave.piercing.eyebrow.weight > 1) {
									t.push(`带有羞辱意味的眉钉让 ${him} 觉得 <span class="positive">没那么不愿意接受处于下位了。</span>`);
								} else {
									t.push(`可爱的眉钉让 ${him} 感觉 <span class="positive">更像个女孩子。</span>`);
								}
								slave.attrXY += 1;
							}
							break;
						case 3:
							if (slave.piercing.lips.weight) {
								t.push(`${He} 有点喜欢 ${his} `);
								if (slave.piercing.lips.weight > 1) {
									t.push(`带着淫荡的唇环，似乎 <span class="positive"> 不太受 ${his} 嘴作为 fuckhole 的想法困扰。</span>`);
								} else {
									t.push(`漂亮的小唇钉，感觉<span class="positive">${he}有一张好看的嘴。</span>`);
								}
								slave.attrXY += 1;
							}
							break;
						case 4:
							if (slave.piercing.navel.weight) {
								t.push(`${He} sometimes`);
								if (canSee(slave)) {
									t.push(`stares at`);
								} else {
									t.push(`considers`);
								}
								t.push(`${his}`);
								if (slave.piercing.navel.weight > 1) {
									t.push(`脐带缠绕着，来回转动以让它移动，不自觉地 <span class="positive">习惯于 ${his} 可被玩弄的身体。</span>`);
								} else {
									t.push(`小巧的女性肚脐穿刺，而且似乎觉得<span class="positive">${his}的下半身挺好看的。</span>`);
								}
								slave.attrXY += 1;
							}
							break;
						case 5:
							if (slave.piercing.ear.weight) {
								if (canSee(slave)) {
									t.push(`每天早上，${he} 都会被镜中 ${his} 少女般的倒影迎接，`);
									if (slave.piercing.ear.weight > 1) {
										t.push(`其放荡的耳环让 ${him} <span class="positive"> 感觉更加容易被性侵。</span>`);
									} else {
										t.push(`还配有漂亮的穿环耳朵，<span class="positive">像个乖巧的奴隶女孩。</span>`);
									}
								} else {
									t.push(`${His}的女性化耳洞让${him}感到 `);
									if (slave.piercing.ear.weight > 1) {
										t.push(`<span class="positive">像个热情的妓女。</span>`);
									} else {
										t.push(`<span class="positive">喜欢可爱的女孩。</span>`);
									}
								}
								slave.attrXY += 1;
							}
							break;
					}
				}
			}
		} else if (slave.attrXY <= 65) {
			if (slave.energy >= 40) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}最近发现${himself}喜欢看高大强壮的男人玩弄其他奴隶。${He}现在<span class="positive">更受男性吸引。</span>`);
					}
					slave.attrXY += 3;
				} else if (slave.fetish === Fetish.BUTTSLUT) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}开始幻想鸡巴被塞进${his}屁股里，即使根本没有鸡巴塞进${his}屁股里。${He}现在<span class="positive">更受男性吸引。</span>`);
					}
					slave.attrXY += 3;
				} else if (slave.fetish === Fetish.PREGNANCY) {
					if (slave.fetishKnown === 1) {
						t.push(`${His}对怀孕的幻想变得非常生动；${he}爱${slave.counter.vaginal === 0 ? `the idea of` : ``} 热烈的精液喷射到 ${him} 身上。${He} 现在对男人 <span class="positive"> 更加有吸引力了。</span>`);
					}
					slave.attrXY += 3;
				}
				if (slave.behavioralQuirk === BehavioralQuirk.ADORESMEN) {
					t.push(`${He}喜欢和男人共度时光，现在<span class="positive">更被男人吸引了。</span>`);
					slave.attrXY += 3;
				}
				if (slave.dick > 0) {
					if (slave.energy >= 60) {
						if (slave.counter.anal > 0) {
							t.push(`每当${he}因为感受到一根鸡巴深深插入${him}体内的感觉而射精时，${his} <span class="positive">对男性的冷漠就会减弱。</span>`);
							slave.attrXY += 3;
						}
					}
				}
				if (slave.devotion > random(1, 200)) {
					t.push(`你的生态建筑中的氛围如此普遍地充满性意味，以至于${he}已经<span class="positive">更被男人吸引。</span>`);
					slave.attrXY += 3;
				}
			} else {
				t.push(`${His}低下的性欲限制了${his}性取向的自然发展。`);
			}
		} else if (slave.attrXY <= 85) {
			if (slave.energy >= 60) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}现在只要看到男人，就会幻想如果他按住${him}会是什么感觉。${He}现在对男人<span class="positive">更兴奋了。</span>`);
					}
					slave.attrXY += 3;
				} else if (slave.fetish === Fetish.BUTTSLUT) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}一看到男人，就会尽${his}所能，把他的硬阴茎插进${him}。${He}现在对男人<span class="positive">更兴奋了。</span>`);
					}
					slave.attrXY += 3;
				} else if (slave.fetish === Fetish.PREGNANCY) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}一看到男人，就会尽${his}所能，让他滚烫的精液进入${his}的身体。${He}现在对男人<span class="positive">更兴奋了。</span>`);
					}
					slave.attrXY += 3;
				}
				if (slave.dick > 0) {
					if (slave.energy >= 80) {
						if (slave.counter.anal > 0) {
							t.push(`${He}常常在阴茎开始插入${him}时就开始达到高潮，<span class="positive">加深了${his}对男人的欲望。</span>`);
							slave.attrXY += 3;
						}
					}
				}
				if (slave.behavioralQuirk === BehavioralQuirk.ADORESMEN) {
					t.push(`${He}非常享受与男人共处的时间，以至于任何互动都变成调情；${he}现在对男人的欲望变得<span class="positive">更加强烈。</span>`);
					slave.attrXY += 3;
				}
			} else {
				t.push(`${His} 平均性欲水平限制了 ${his} 性欲的进一步自然发展。`);
			}
		} else {
			if (slave.energy < 40) {
				t.push(`${His} 性欲低下 <span class="stat drop">减弱了 ${his} 对男性的强烈迷恋。</span>`);
				slave.attrXY -= 5;
			}
		}
		if (slave.attrXX <= 35) {
			if (slave.energy >= 20) {
				if (slave.fetish === Fetish.DOM) {
					if (slave.fetishKnown === 1) {
						t.push(`最近，${he}一直在幻想，把${himself}强行施加在${him}周围那些可爱女人身上会是什么感觉。${His}对与女人发生性关系的厌恶感<span class="positive">缓和了。</span>`);
					}
					slave.attrXX += 3;
				} else if (slave.fetish === Fetish.SADIST) {
					if (slave.fetishKnown === 1) {
						t.push(`最近，${he}一直在幻想虐待一名弱小女奴会是什么感觉。${His}对与女人性交这一想法的厌恶<span class="positive">缓和了。</span>`);
					}
					slave.attrXX += 3;
				} else if (slave.fetish === Fetish.BOOBS) {
					if (slave.fetishKnown === 1) {
						t.push(`最近，${he} 总是幻想其他女孩的胸部。${His} 对与女性发生性关系的想法感到厌恶，但 <span class="positive"> 的厌恶逐渐减轻了。</span>`);
					}
					slave.attrXX += 3;
				}
				if (slave.behavioralQuirk === BehavioralQuirk.ADORESWOMEN) {
					t.push(`${He}喜欢和女人相处，并开始<span class="positive">重新考虑${his}不愿与女人发生性关系这件事。</span>`);
					slave.attrXX += 3;
				}
				if (canAchieveErection(slave)) {
					if (slave.energy >= 40) {
						if (slave.counter.penetrative > 0) {
							t.push(`能够与另一个女孩发生性关系是罕见而特别的，而且${he} <span class="positive">开始重视能够与女性发生性关系这件事。</span>`);
							slave.attrXX += 3;
						}
					}
				}
				if (slave.devotion > random(1, 100)) {
					t.push(`你弧城中的氛围如此无处不在地充满性意味，以至于${he} <span class="positive">重新考虑${his}不愿与女人发生性关系的想法。</span>`);
					slave.attrXX += 3;
				}
			} else {
				if (slave.attrXX > 35) {
					t.push(`${His}性欲低下，限制了${his}性征的自然发育。`);
				}
			}
		} else if (slave.attrXX <= 65) {
			if (slave.energy >= 40) {
				if (slave.fetish === Fetish.DOM) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}发现${himself}正享受着`);
						if (canSee(slave)) {
							t.push(`sight`);
						} else {
							t.push(`idea`);
						}
						t.push(`最近有大量女性奴隶被迫进行性交。 ${He} 现在对女性更加 <span class="positive"> 吸引。</span>`);
					}
					slave.attrXX += 3;
				} else if (slave.fetish === Fetish.SADIST) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}开始幻想，一个女孩在努力挣脱${him}时会是什么感受。${He}现在<span class="positive">对女人更有兴趣了。</span>`);
					}
					slave.attrXX += 3;
				} else if (slave.fetish === Fetish.BOOBS) {
					if (slave.fetishKnown === 1) {
						t.push(`${His} 对胸部的幻想变得非常生动。${He} 现在对女性更加 <span class="positive">。</span>`);
					}
					slave.attrXX += 3;
				}
				if (slave.behavioralQuirk === BehavioralQuirk.ADORESWOMEN) {
					t.push(`${He}喜欢和女人共度时光，现在<span class="positive">更受女人吸引了。</span>`);
					slave.attrXX += 3;
				}
				if (canAchieveErection(slave)) {
					if (slave.energy >= 60) {
						if (slave.counter.penetrative > 0) {
							t.push(`<span class="positive">${His}对女人的冷漠</span>，在${he}获准把${his}的阴茎插进其中一个女人体内的特殊场合中逐渐被消磨。`);
							slave.attrXX += 3;
						}
					}
				}
				if (slave.devotion > random(1, 200)) {
					t.push(`你的生态建筑中的氛围无处不在充满性意味，以至于${he}已经<span class="positive">更受女性吸引。</span>`);
					slave.attrXX += 3;
				}
			} else {
				if (slave.attrXX > 65) {
					t.push(`${His}低下的性欲限制了${his}性取向的自然发展。`);
				}
			}
		} else if (slave.attrXX <= 85) {
			if (slave.energy >= 60) {
				if (slave.fetish === Fetish.DOM) {
					if (slave.fetishKnown === 1) {
						t.push(`${He} 看到女人就忍不住想支配她。 ${He} 现在对女人的兴奋感 <span class="positive"> 更强了。</span>`);
					}
					slave.attrXX += 3;
				} else if (slave.fetish === Fetish.SADIST) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}一看到女人，就会尽${his}所能想办法让规则允许${him}虐待那个可怜的女孩。${He}现在<span class="positive">更容易被女人激起性欲。</span>`);
					}
					slave.attrXX += 3;
				} else if (slave.fetish === Fetish.BOOBS) {
					if (slave.fetishKnown === 1) {
						t.push(`${He}一见到女人，就会尽${his}最大努力去得到${his}`);
						if (!hasAnyArms(slave)) {
							t.push(`face between`);
						} else {
							t.push(`${(hasBothArms(slave)) ? `hands` : `hand`} on`);
						}
						t.push(`她的乳房。${He} 现在<span class="positive">更被女性所吸引。</span>`);
					}
					slave.attrXX += 3;
				} else if (slave.fetish === Fetish.PREGNANCY && canAchieveErection(slave)) {
					if (slave.fetishKnown === 1) {
						t.push(`${He} 一见到女人，就忍不住盘算着要把 ${his} 的种子种进她的子宫。${He} 现在被女人 <span class="positive">更加撩起了性欲。</span>`);
					}
					slave.attrXX += 3;
				}
				if (slave.behavioralQuirk === BehavioralQuirk.ADORESWOMEN) {
					t.push(`${He}非常享受与女人共处的时间，以至于任何互动都变成调情；${he}现在对女人的欲望变得<span class="positive">更加强烈。</span>`);
					slave.attrXX += 3;
				}
				if (canAchieveErection(slave)) {
					if (slave.energy >= 80) {
						if (slave.counter.penetrative > 0) {
							t.push(`${He} 珍视那些能让 ${he} 射进女孩体内的特殊时刻，<span class="positive">这培养了 ${his} 对女人的欲望。</span>`);
							slave.attrXX += 3;
						}
					}
				}
			} else {
				if (slave.attrXX > 85) {
					t.push(`${His} 平均性欲水平限制了 ${his} 性欲的进一步自然发展。`);
				}
			}
		} else {
			if (slave.energy < 40) {
				t.push(`${His} 性欲低下 <span class="stat drop">减弱了 ${his} 对女性的强烈迷恋。</span>`);
				slave.attrXX -= 5;
			}
		}
		if (slave.energy > 95) {
			if (slave.attrXX < 100) {
				if (slave.attrXY < 100) {
					t.push(`${His} 的慕男狂症对 ${his} 的性欲有着缓慢却不可阻挡的影响，<span class="positive">增加了 ${his} 对所有人的吸引力。</span>`);
					slave.attrXY += 3;
					slave.attrXX += 3;
				} else {
					t.push(`${His} 的慕男狂症对 ${his} 的性欲有着缓慢却不可阻挡的影响，<span class="positive">加深了 ${his} 对女人小穴的渴求，</span> 因为 ${he} 已经对男人着了迷。`);
					slave.attrXX += 3;
				}
			} else if (slave.attrXY < 100) {
				t.push(`${His}慕男狂对${his}的性欲有着缓慢但不可阻挡的影响，<span class="positive">增加了${his}对阴茎的渴望，</span>因为${he}已经对女人痴迷不已。`);
				slave.attrXY += 3;
			}
		}
		if (slave.attrKnown === 1) {
			r.push(t.join(' '));
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function behavioralQuirkEffects(slave) {
		if (slave.behavioralFlaw !== BehavioralFlaw.NONE) {
			switch (slave.behavioralFlaw) {
				case BehavioralFlaw.ARROGANT:
					if (slave.behavioralQuirk === BehavioralQuirk.CONFIDENT) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.BITCHY:
					if (slave.behavioralQuirk === BehavioralQuirk.CUTTING) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.ODD:
					if (slave.behavioralQuirk === BehavioralQuirk.FUNNY) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.HATESMEN:
					if (slave.behavioralQuirk === BehavioralQuirk.ADORESWOMEN) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.HATESWOMEN:
					if (slave.behavioralQuirk === BehavioralQuirk.ADORESMEN) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.GLUTTONOUS:
					if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.ANOREXIC:
					if (slave.behavioralQuirk === BehavioralQuirk.INSECURE) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.DEVOUT:
					if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
				case BehavioralFlaw.LIBERATED:
					if (slave.behavioralQuirk === BehavioralQuirk.ADVOCATE) {
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
					break;
			}
		}
		if (slave.behavioralQuirk === BehavioralQuirk.FITNESS) {
			if (slave.energy < 70) {
				r.push(`${His}身体上的超常表现和${his}日益增长的运动能力<span class="positive">提高了${his}的性欲。</span>`);
				slave.energy += 1;
			}
		}
		if (slave.fetishStrength <= 95) {
			switch (slave.behavioralQuirk) {
				case BehavioralQuirk.CONFIDENT:
					if (slave.fetish === Fetish.DOM) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}的自信与从容<span class="fetish inc">提升了${his}的支配力</span>。`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case BehavioralQuirk.CUTTING:
					if (slave.fetish === Fetish.DOM) {
						if (slave.fetishKnown === 1) {
							r.push(`${His} 贬低伴侣的意愿<span class="fetish inc">会提高${his}的支配感。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case BehavioralQuirk.FUNNY:
					if (slave.fetish === Fetish.MASOCHIST) {
						if (slave.fetishKnown === 1) {
							r.push(`将痛苦作为发泄所有潜藏在 ${his} 滑稽的外表 <span class="fetish inc"> 后面的心理困扰的出口，会增加 ${his} 的受虐倾向.</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case BehavioralQuirk.ADORESMEN:
					if (slave.fetish === Fetish.PREGNANCY) {
						if (slave.fetishKnown === 1) {
							r.push(`${His} 对男性陪伴的喜爱 <span class="fetish inc">加深了 ${his} 的怀孕癖好。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case BehavioralQuirk.ADORESWOMEN:
					if (slave.fetish === Fetish.BOOBS) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}对女性陪伴的热爱已经让<span class="fetish inc">提升了${his}的胸部癖好。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case BehavioralQuirk.INSECURE:
					if (slave.fetish === Fetish.SUBMISSIVE) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}对他人认可的渴望<span class="fetish inc">增加了${his}的顺从。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case BehavioralQuirk.SINFUL:
					if (slave.fetish === Fetish.HUMILIATION) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}对罪孽的愉悦<span class="fetish inc">增加了${his}对羞辱的渴望。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case BehavioralQuirk.ADVOCATE:
					if (slave.fetish === Fetish.SUBMISSIVE) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}坚信奴隶制是正确的<span class="fetish inc">增强了${his}顺从的意愿。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
			}
			if (!slave.piercing.genitals.smart) {
				if (fetishChangeChance(slave) > random(0, 100)) {
					switch (slave.behavioralQuirk) {
						case BehavioralQuirk.CONFIDENT:
							if (slave.fetish !== Fetish.DOM) {
								r.push(`${His}的自信和从容影响了${his}的性观念。<span class="fetish gain">${He}现在是一名支配者了！</span>`);
								slave.fetish = Fetish.DOM;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case BehavioralQuirk.CUTTING:
							if (slave.fetish !== Fetish.SADIST) {
								r.push(`${His}贬低伴侣的意愿让${him}在床上更具攻击性。<span class="fetish gain">${He}现在是一名施虐狂了！</span>`);
								slave.fetish = Fetish.SADIST;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case BehavioralQuirk.FUNNY:
							if (slave.fetish !== Fetish.MASOCHIST) {
								r.push(`痛苦成为了所有潜藏在${his}有趣外表之下的心理困扰的发泄口。<span class="fetish gain">${He}现在成了一个自虐狂！</span>`);
								slave.fetish = Fetish.MASOCHIST;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case BehavioralQuirk.ADORESMEN:
							if (slave.fetish !== Fetish.PREGNANCY && slave.fetish !== Fetish.CUMSLUT) {
								if (slave.ovaries === 1 || slave.mpreg === 1) {
									r.push(`${His}对男人的好感已经变成了被搞大肚子的幻想。<span class="fetish gain">${He}是个怀孕恋物癖者！</span>`);
									slave.fetish = Fetish.PREGNANCY;
									slave.fetishKnown = 1;
									slave.fetishStrength = 65;
								} else {
									r.push(`${His} 对男性的欣赏已经变成了对阴茎、睾丸以及更重要的是从中出来的东西的迷恋。<span class="fetish gain">${He} 现在成了一个射精迷！</span>`);
									slave.fetish = Fetish.CUMSLUT;
									slave.fetishKnown = 1;
									slave.fetishStrength = 65;
								}
							}
							break;
						case BehavioralQuirk.ADORESWOMEN:
							if (slave.fetish !== Fetish.PREGNANCY && slave.fetish !== Fetish.BOOBS) {
								if (canPenetrate(slave)) {
									r.push(`${His}对女人的好感已经变成了让她们怀孕的幻想。<span class="fetish gain">${He}是个让人怀孕的恋物癖者！</span>`);
									slave.fetish = Fetish.PREGNANCY;
									slave.fetishKnown = 1;
									slave.fetishStrength = 65;
								} else {
									r.push(`${His} 对女性的欣赏已经变成了对乳房的癖好。<span class="fetish gain">${He} 是个胸部癖好者！</span>`);
									slave.fetish = Fetish.BOOBS;
									slave.fetishKnown = 1;
									slave.fetishStrength = 65;
								}
							}
							break;
						case BehavioralQuirk.INSECURE:
							if (slave.fetish !== Fetish.SUBMISSIVE) {
								r.push(`${He} 极度渴望得到他人的认可，以至于 ${he} 变得愿意顺从一切。<span class="fetish gain">${He} 现在是顺从者了！</span>`);
								slave.fetish = Fetish.SUBMISSIVE;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case BehavioralQuirk.SINFUL:
							if (slave.fetish !== Fetish.HUMILIATION) {
								r.push(`${He} 得知 ${he} 最喜欢被人看到做一些亵渎神明的事。<span class="fetish gain">${He} 现在是羞辱恋物者了！</span>`);
								slave.fetish = Fetish.HUMILIATION;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case BehavioralQuirk.ADVOCATE:
							if (slave.fetish !== Fetish.SUBMISSIVE) {
								r.push(`${His} 认为奴役是正确的这一信念渗透进了 ${his} 的性取向。<span class="fetish gain">${He} 现在是顺从者了！</span>`);
								slave.fetish = Fetish.SUBMISSIVE;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function sexualQuirkEffects(slave) {
		if (slave.sexualFlaw !== SexualFlaw.NONE) {
			switch (slave.sexualFlaw) {
				case SexualFlaw.HATESORAL:
					if (slave.sexualQuirk === SexualQuirk.GAGFUCK) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.HATESANAL:
					if (slave.sexualQuirk === SexualQuirk.PAINAL) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.HATESPEN:
					if (slave.sexualQuirk === SexualQuirk.STRUGGLE) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.SHAMEFAST:
					if (slave.sexualQuirk === SexualQuirk.TEASE) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.IDEAL:
					if (slave.sexualQuirk === SexualQuirk.ROMANTIC) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.REPRESSED:
					if (slave.sexualQuirk === SexualQuirk.PERVERT) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.APATHETIC:
					if (slave.sexualQuirk === SexualQuirk.CARING) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.CRUDE:
					if (slave.sexualQuirk === SexualQuirk.UNFLINCHING) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
				case SexualFlaw.JUDGEMENT:
					if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
						slave.sexualFlaw = SexualFlaw.NONE;
					}
					break;
			}
		}
		if (slave.fetishStrength <= 95) {
			switch (slave.sexualQuirk) {
				case SexualQuirk.GAGFUCK:
					if (slave.fetish === Fetish.CUMSLUT) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}渴望被粗暴深喉的急切<span class="fetish inc">加深了${his}对口交的执念。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case SexualQuirk.PAINAL:
					if (slave.fetish === Fetish.BUTTSLUT) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}渴望被粗暴地肛交，使<span class="fetish inc">的肛门成瘾症状得到了${his}的加剧。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case SexualQuirk.STRUGGLE:
					if (slave.fetish === Fetish.MASOCHIST) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}渴望被粗暴地强奸的欲望已经让<span class="fetish inc">提升了${his}的受虐倾向。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case SexualQuirk.TEASE:
					if (slave.fetish === Fetish.HUMILIATION) { // swap me to exhib
						if (slave.fetishKnown === 1) {
							r.push(`${he} 在 ${he} 炫耀 ${himself} 时感到的兴奋，加深了 <span class="fetish inc"> 的 ${his} 羞辱恋物癖。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case SexualQuirk.ROMANTIC:
					if (slave.fetish === Fetish.PREGNANCY) {
						if (slave.fetishKnown === 1) {
							r.push(`${His} 浪漫主义具有 <span class="fetish inc">先进的 ${his} 繁殖恋物癖。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case SexualQuirk.PERVERT:
					if (slave.fetish === Fetish.HUMILIATION) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}想要被人看到做禁忌之事的欲望<span class="fetish inc">加深了${his}的羞辱癖。</span>`);
						}
						slave.fetishStrength += 4;
					}
					if (slave.energy < 94) {
						r.push(`${He} 如此变态，以至于 ${him} 周围的堕落 <span class="libido inc">提高了 ${his} 的性欲。</span>`);
						slave.energy += 1;
					}
					break;
				case SexualQuirk.CARING:
					if (slave.fetish === Fetish.SUBMISSIVE) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}体贴的天性<span class="fetish inc">提高了${his}的顺从度</span>。`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case SexualQuirk.UNFLINCHING:
					if (slave.fetish === Fetish.MASOCHIST) {
						if (slave.fetishKnown === 1) {
							r.push(`${His} 毫不退缩的天性<span class="fetish inc">提升了${his}的受虐倾向。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
				case SexualQuirk.SIZEQUEEN:
					if (slave.fetish === Fetish.BUTTSLUT) {
						if (slave.fetishKnown === 1) {
							r.push(`${His}的女王体型倾向已经<span class="fetish inc">加强了${his}对成为肛交妓女的奉献。</span>`);
						}
						slave.fetishStrength += 4;
					}
					break;
			}
			if (!slave.piercing.genitals.smart) {
				if (fetishChangeChance(slave) > random(0, 100)) {
					switch (slave.sexualQuirk) {
						case SexualQuirk.GAGFUCK:
							if (slave.fetish !== Fetish.CUMSLUT) {
								r.push(`${His}对于被粗暴深喉的意愿已经变成了真正的期待。<span class="fetish gain">${He}现在是个吞精荡妇了！</span>`);
								slave.fetish = Fetish.CUMSLUT;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.PAINAL:
							if (slave.fetish !== Fetish.BUTTSLUT) {
								r.push(`${His}对于被粗暴肛交的意愿已经变成了真正的期待。<span class="fetish gain">${He}现在是个肛奴了！</span>`);
								slave.fetish = Fetish.BUTTSLUT;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.STRUGGLE:
							if (slave.fetish !== Fetish.MASOCHIST) {
								r.push(`${His}对于被粗暴使用的意愿已经变成了真正的期待。<span class="fetish gain">${He}现在是个受虐狂了！</span>`);
								slave.fetish = Fetish.MASOCHIST;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.TEASE:
							if (slave.fetish !== Fetish.HUMILIATION) { // exhib
								r.push(`${he} 在 ${he} 炫耀 ${himself} 时感到的兴奋，已经加深为对当众被操的癖好。<span class="fetish gain">${He} 是个受辱癖者！</span>`);
								slave.fetish = Fetish.HUMILIATION;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.ROMANTIC:
							if (slave.fetish !== Fetish.PREGNANCY) {
								r.push(`${His} 的浪漫情怀已变成关于安定下来并生个孩子的幻想。<span class="fetish gain">${He} 是个怀孕癖！</span>`);
								slave.fetish = Fetish.PREGNANCY;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.PERVERT:
							if (slave.fetish !== Fetish.HUMILIATION) {
								r.push(`${His}的变态一面已转变为渴望被看到做禁忌之事。<span class="fetish gain">${He}是个羞辱癖！</span>`);
								slave.fetish = Fetish.HUMILIATION;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.CARING:
							if (slave.fetish !== Fetish.SUBMISSIVE) {
								r.push(`${His}体贴的天性已成熟为一种臣服的需求。<span class="fetish gain">${He}是个顺从者！</span>`);
								slave.fetish = Fetish.SUBMISSIVE;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.UNFLINCHING:
							if (slave.fetish !== Fetish.MASOCHIST) {
								r.push(`${He} 如此不为所动，以至于 ${he} 只得寻找足够极端的性爱来激起 ${him} 的兴奋。<span class="fetish gain">${He} 是个受虐狂！</span>`);
								slave.fetish = Fetish.MASOCHIST;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
						case SexualQuirk.SIZEQUEEN:
							if (slave.fetish !== Fetish.BUTTSLUT) {
								r.push(`${He} 是个十足的尺寸控，以至于 ${he} 断定 ${he} 更喜欢能让 ${him} 感觉最大的阴茎。<span class="fetish gain">${He} 是个屁股荡妇！</span>`);
								slave.fetish = Fetish.BUTTSLUT;
								slave.fetishKnown = 1;
								slave.fetishStrength = 65;
							}
							break;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function fetishEffects(slave) {
		if (slave.fetish !== Fetish.NONE) {
			if (slave.fetishStrength <= 75) {
				if (slave.devotion > 50) {
					if (slave.trust > 50) {
						r.push(`${He} 有自信去追求令 ${him} 愉悦的事，<span class="fetish inc">提高了 ${his} 的性癖程度。</span>`);
						slave.fetishStrength += 4;
					}
				}
			}
			if (slave.fetishStrength > 10) {
				if (slave.trust < -20) {
					r.push(`${He} 太害怕，不敢追求令 ${him} 愉悦的事，<span class="fetish loss">降低了 ${his} 的性特质。</span>`);
					slave.fetishStrength -= 4;
				} else if (slave.devotion < -20) {
					r.push(`${He} 对 ${his} 的性奴生活如此不满，以至于 <span class="fetish loss">${his} 对不寻常性行为的兴趣降低。</span>`);
					slave.fetishStrength -= 4;
				} else if (slave.trust <= 50) {
					r.push(`${He} 缺乏自信去追求令 ${him} 愉悦的事，<span class="fetish loss">降低了 ${his} 的性癖程度。</span>`);
					slave.fetishStrength -= 2;
				} else if (slave.devotion <= 50) {
					r.push(`${He}对身为性奴隶并不完全自在，<span class="fetish loss">削弱了${his}对变态性爱的兴趣。</span>`);
					slave.fetishStrength -= 2;
				}
				if (slave.fetish === Fetish.BUTTSLUT) {
					if (slave.prostate === 0) {
						if (slave.vagina === -1) {
							if (slave.trust >= -20) {
								r.push(`${He}认为${his}的肛门是${his}主要性器官，但${he}缺少前列腺或G点，无法被插进${his}后穴的鸡巴从内部刺激，<span class="fetish loss">这降低了${his}欣赏肛交的能力。</span>`);
								slave.fetishStrength -= 4;
							}
						}
					}
				}
			}
			if (slave.fetishStrength <= 5) {
				r.push(`<span class="fetish loss">${He}已对${his}的性癖完全失去兴趣，现在在性方面很普通。</span>`);
				slave.fetish = Fetish.NONE;
				slave.fetishStrength = 0;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function behavioralFlawEffects(slave) {
		if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT && FutureSocieties.isActive('FSChattelReligionist')) {
			if (slave.devotion <= 20) {
				if (slave.trust < -20) {
					r.push(`${He}内心<span class="trust dec">惊恐</span>，因为${He}生活在${he}眼中一个强大且敌视${his}旧世界信仰的神权社会里。`);
					slave.trust -= Math.trunc(V.arcologies[0].FSChattelReligionist / 25);
				} else {
					r.push(`${He} 对畜奴宗教主义充满<span class="devotion dec">仇恨与厌恶</span>，${he} 认为它是异端且错误的。`);
					slave.devotion -= Math.trunc(V.arcologies[0].FSChattelReligionist / 35);
				}
			} else if (slave.devotion <= 50) {
				if (slave.trust > 20) {
					r.push(`${He}正经历相当大的精神痛苦，因为${he}在服从与坚信畜奴宗教主义是异端且错误之间左右为难。这<span class="trust dec">妨碍了${his}接受${his}在奴隶社会中的</span>位置。`);
					slave.trust -= Math.trunc(V.arcologies[0].FSChattelReligionist / 25);
				} else {
					r.push(`${He} 在畜奴宗教与 ${his} 的旧世界信仰之间痛苦地左右为难，但 ${he} 正尽 ${his} 所能把这些精神问题暂时搁置。`);
				}
			} else {
				r.push(`${He}经历了一次宗教顿悟，如今在${his}的思想、${his}的心灵和${his}中接受了畜奴宗教主义`);
				if (slave.vagina > -1) {
					r.push(`womanhood.`);
				} else {
					r.push(`肛门。`);
				}
				r.push(`<span class="flaw break">${He}已堕入罪恶，</span>恶毒地急于违背${he}所抛弃的信仰。${He}现在明白，${he}迄今为止所遭受的一切，都是一场必要的、由神意安排的考验，目的是让${him}作为神圣的性奴隶归入真正的信仰，<span class="trust inc">极大地提升了${his}对你的信任。</span>`);
				slave.behavioralQuirk = BehavioralQuirk.SINFUL;
				slave.behavioralFlaw = BehavioralFlaw.NONE;
				if (slave.trust < -30) {
					slave.trust = -10;
				} else {
					slave.trust += 20;
				}
			}
		} else if (slave.behavioralQuirk === BehavioralQuirk.NONE && slave.fetishKnown === 1) {
			if (slave.fetishStrength + slave.devotion + slave.trust > random(1, 500)) {
				if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${His} 的臣服需求 <span class="flaw break">把 ${his} 的傲慢软化为自信。</span>`);
						SoftenBehavioralFlaw(slave);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.BITCHY) {
					if (slave.fetish === Fetish.HUMILIATION) {
						r.push(`${His}需要被羞辱，已经把<span class="flaw break">软化了${his}的 bitchiness 变成了擅长机智应对的癖好。</span>`);
						SoftenBehavioralFlaw(slave);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN) {
					if (slave.fetish === Fetish.PREGNANCY && (slave.ovaries === 1 || slave.mpreg === 1)) {
						r.push(`${He} dislikes men, but fetishizes pregnancy; ${he} comes around, and decides that <span class="flaw break">${he} needs a man to knock ${him} 起来。</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESMEN;
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.fetish === Fetish.BOOBS) {
						r.push(`${He}讨厌男人，却痴迷于乳房，<span class="flaw break">将${his}对男人的仇恨转化为对女人的爱。</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESWOMEN;
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.attrXY > 85) {
						r.push(`${He}不喜欢男人的陪伴，但喜欢他们的阴茎；${he}学会了<span class="flaw break">享受与接受阴茎带来的男性存在感。</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESMEN;
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He}讨厌男人，而且有持续的需求；女人是显而易见的答案，<span class="flaw break">把${his}对男人的憎恨培养成对女性陪伴的喜爱。</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESWOMEN;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN) {
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`${He} dislikes women, but fetishizes pregnancy; ${he} comes around, and decides that <span class="flaw break">${he} loves pregnant girls.</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESWOMEN;
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.fetish === Fetish.CUMSLUT) {
						r.push(`${He}不喜欢女人，而且确实有口欲固着；吃鸡巴是显而易见的答案，<span class="flaw break">将${his}对女人的憎恨转化为对男人的喜爱。</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESMEN;
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.attrXX > 85) {
						r.push(`${He}不喜欢女人的陪伴，但喜欢fuck她们；${he}学会了<span class="flaw break">享受与接受阴道带来的女性存在感。</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESWOMEN;
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He}不喜欢女人，而且需求不断；男人显然是答案，<span class="flaw break">这让${his}把对女人的憎恨转化成了对男性气质的热爱。</span>`);
						slave.behavioralQuirk = BehavioralQuirk.ADORESMEN;
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
					if (slave.energy > 95) {
						r.push(`${His}对不断性爱的需求已经<span class="flaw break">将${his}的虔诚软化成对亵渎的渴望。</span>`);
						SoftenBehavioralFlaw(slave);
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.LIBERATED) {
					if (slave.fetish === Fetish.MASOCHIST) {
						r.push(`${His}潜意识里被虐待的需求，<span class="flaw break">已将${his}解放的理念转变成鼓吹奴隶制的能力。</span>`);
						SoftenBehavioralFlaw(slave);
					}
				}
			}
		} else if (slave.fetishKnown === 1) {
			if (slave.fetishStrength + slave.devotion + slave.trust > random(1, 500)) {
				if (slave.behavioralFlaw === BehavioralFlaw.ARROGANT) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${His}的傲慢很可能是${his}潜意识中顺从需求的反映，而这种需求被性奴役极大地满足了，以至于<span class="flaw break">${he}不再需要表现得傲慢。</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.BITCHY) {
					if (slave.fetish === Fetish.HUMILIATION) {
						r.push(`${His}的刻薄很可能是${his}渴望被当众羞辱的性需求之反映，这种需求被性奴役如此满足，以至于<span class="flaw break">${he}不再需要出言侮辱</span>来获得${he}潜意识中所需的屈辱。`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESMEN) {
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`${He} 不喜欢与男性相处，却对怀孕有恋物癖; ${he} decides that men, those hunky impregnators, can't be <i>that</i> bad, and <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.fetish === Fetish.BOOBS) {
						r.push(`${He} 不喜欢男人陪伴，钟爱胸部; ${he} finds that ${he} 不介意和哥们儿一起色眯眯地盯着胸部看，而且 <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.attrXY > 85) {
						r.push(`${He} 讨厌男人的陪伴，但喜欢他们的鸡巴; ${he} 如果它能得到什么，就会习惯于忍受男性特质 ${him} the dick, and <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He} 厌恶男人的陪伴，且性需求不断; ${he} 承受不起缩小可选范围，而且 <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.HATESWOMEN) {
					if (slave.fetish === Fetish.PREGNANCY) {
						r.push(`${He} 不喜欢女人的陪伴，却对怀孕有恋物癖; ${he} 认定那些有着母性般的臀部与肥沃阴部的女人不可能 <i>that</i> bad, and <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.fetish === Fetish.CUMSLUT) {
						r.push(`${He} 不喜欢女人的陪伴，且有严重的口部固恋; ${he} 认定那些拥有柔软可吻双唇的女人不可能是 <i>that</i> bad, and <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.attrXX > 85) {
						r.push(`${He} 不喜欢女性作伴，但喜欢和她们做爱; ${he} 习惯了为了和女孩上床而忍受她们，并且 <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He} 不喜欢与女性为伴，并且需求不断; ${he} 承受不起缩小可选范围，而且 <span class="flaw break">gets over ${his} hatred.</span>`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.DEVOUT) {
					if (slave.energy > 95) {
						r.push(`${He}最终化解了${his}内心的两难——即${he}自幼所受的信仰与${his}想要当荡妇的强烈需求之间的冲突——${he}决定宁愿做一个罪人。<span class="flaw break">${He}不再虔诚</span>地信仰${his}旧宗教了。`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
				} else if (slave.behavioralFlaw === BehavioralFlaw.LIBERATED) {
					if (slave.fetish === Fetish.MASOCHIST) {
						r.push(`${His}在被奴役前认为${he}理应享有权利与尊重的信念，在${he}如此喜爱被殴打和虐待的事实面前逐渐消退。<span class="flaw break">${He}不再是一个现代、解放的${girl}，</span>并且把${his}作为性奴隶的身份视为理所当然。`);
						slave.behavioralFlaw = BehavioralFlaw.NONE;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function sexualFlawEffects(slave) {
		if (slave.fetishStrength + slave.devotion + slave.trust > random(1, 500)) {
			if (slave.sexualQuirk === SexualQuirk.NONE) {
				if (slave.sexualFlaw === SexualFlaw.HATESANAL) {
					if (slave.piercing.anus.weight) {
						r.push(`${his}会阴穿孔给${him}最私密的部位带来持续刺激，这有助于${him}缓解${his}对肛交的心理障碍，<span class="flaw break">将${his}对肛交的憎恶软化为对肛交疼痛的渴求。</span> ${He}在被${he}操屁眼时仍然会挣扎，但${he}无论如何都会因此兴奋。`);
						SoftenSexualFlaw(slave);
					} else if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
						r.push(`${His}对东西进入${his}屁眼的性迷恋<span class="flaw break">将${his}对肛交的憎恶软化为对肛交疼痛的渴求。</span> ${He}在被${he}操屁眼时仍然会挣扎，但${he}无论如何都会因此兴奋。`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`身为色情狂，${he}欣赏变态性爱，所以${he} <span class="flaw break">将${his}对肛交的憎恶软化为对肛交疼痛的渴求。</span> ${He}在被${he}操屁眼时仍然会挣扎，但${he}无论如何都会因此兴奋。`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
					if (slave.piercing.tongue.weight) {
						r.push(`${He}忍不住一直吮吸${his}的舌钉，而${he}克服了${his}对口交的心理障碍，<span class="flaw break">将${his}对口交的憎恶软化为愿意被粗暴地深喉操干。</span> ${He}仍然会干呕，不过现在这种干呕是种享受。`);
						SoftenSexualFlaw(slave);
					} else if (slave.fetish === Fetish.CUMSLUT && slave.fetishKnown === 1) {
						r.push(`${He}若想得到${his}心爱的精液，就得吞咽阴茎，因此${he} <span class="flaw break">将${his}对口交的厌恶软化为愿意被粗暴地深喉。</span> ${He}仍会干呕，但如今这干呕是舒服的。`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`${He}对性的需求如此强烈，${he}常常不得不用口交来鼓励${his}的伴侣，因此${he} <span class="flaw break">将${his}对口交的厌恶软化为愿意被粗暴地深喉。</span> ${He}仍会干呕，但如今这干呕是舒服的。`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.HATESPEN) {
					if (slave.piercing.vagina.weight) {
						r.push(`${His}的阴部穿孔让${him}习惯于这样的观念：那是一个操穴，而不是${his}珍贵的女性特质，<span class="flaw break">将${his}对插入的厌恶软化为对虐待式性爱的渴求。</span> ${He}仍会哭泣，但${he}会在${he}哭泣时达到高潮。`);
						SoftenSexualFlaw(slave);
					} else if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
						r.push(`${His}对肛交插入的性迷恋，<span class="flaw break">将${his}对插入的厌恶软化为对虐待式性爱的渴求。</span> ${He}仍会哭泣，但${he}会在${he}哭泣时达到高潮。`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`作为一个女色情狂，${he}欣赏变态性爱，因此${he} <span class="flaw break">将${his}对插入的憎恶软化为对虐待式性交的渴望。</span> ${He}仍然哭泣，但${he}在${he}哭泣时达到高潮。`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1) {
						r.push(`${His}顺从的潜意识驱力<span class="flaw break">将${his}的性冷淡软化为对${his}伴侣需求的持续关怀。</span>`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`${He}对性的需求如此强烈，以至于${he}在床上再也无法冷漠，<span class="flaw break">将${his}的性冷淡软化为关心如何让${his}伴侣保持性兴奋。</span>`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.CRUDE) {
					if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
						r.push(`${He}需要避免在肛交时发出不性感的声音，才能成为足够有吸引力的肛交伙伴，满足${his}的后门需求，<span class="flaw break">将${his}的粗俗软化为愿意做任何事。</span>`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`${He} 太需要性了，以至于 ${he} 再也承受不起让伴侣反感的代价，而 <span class="flaw break"> 将 ${his} 的性粗俗软化为愿意做任何事的意愿。</span>`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.JUDGEMENT) {
					if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1) {
						r.push(`${His} 潜意识信念认为 ${he} 一文不值，<span class="flaw break"> 将 ${his} 爱评判的行为软化为渴望被最大的鸡巴操。</span>`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`${He} 太需要性了，以至于 ${he} 再也无法挑三拣四，而 <span class="flaw break"> 将 ${his} 爱评判的行为软化为对粗大鸡巴的喜爱，不过 ${he} 现在全都喜欢了。</span>`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.SHAMEFAST) {
					if (slave.fetish === Fetish.HUMILIATION && slave.fetishKnown === 1) { // exhib
						r.push(`${He} 断定躲藏不会让 ${him} 得到 ${he} 渴望的羞辱，而 <span class="flaw break"> 将 ${his} 的羞怯软化为愿意挑逗。</span>`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`${He} 决定，藏藏掖掖并不能让 ${him} 得到足够的性爱，于是 <span class="flaw break"> 把 ${his} 的羞怯软化成了一种乐于挑逗的意愿。</span>`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.IDEAL) {
					if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1) {
						r.push(`${His}对服从的胃口已经<span class="flaw break">把${his}对性的天真想法软化，使之能在性奴隶的生活中找到浪漫</span>。`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`${His}对性的胃口已经<span class="flaw break">把${his}对性的天真想法软化，使之能在不断的性交漩涡中找到某种浪漫</span>。`);
						SoftenSexualFlaw(slave);
					}
				} else if (slave.sexualFlaw === SexualFlaw.REPRESSED) {
					if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
						r.push(`${He} 从小就被教导说，好的 ${girl} 不会让鸡巴插进自己那好 ${girl} 的肛门里，但 ${he} 刚刚决定 ${he} 更愿意做一个坏的 ${girl}，并且 <span class="flaw break"> 已经把 ${his} 的压抑软化成了对鸡巴插进 ${his} 后庭这种变态</span> 的兴奋。`);
						SoftenSexualFlaw(slave);
					} else if (slave.fetish === Fetish.CUMSLUT && slave.fetishKnown === 1) {
						r.push(`${He} 从小就被教导说，好的 ${girl} 不会把自己那好 ${girl} 的嘴凑到别人的私处上，但 ${he} 刚刚决定 ${he} 更愿意做一个坏的 ${girl}，并且 <span class="flaw break"> 已经把 ${his} 的压抑软化成了对鸡巴插进 ${his} 喉咙这种变态</span> 想法的兴奋。`);
						SoftenSexualFlaw(slave);
					} else if (slave.energy > 95) {
						r.push(`${He} 从小就被教导说，好的 ${girl} 不会高高兴兴地操任何会动的东西，但 ${he} 刚刚决定 ${he} 更愿意做一个坏的 ${girl}，并且 <span class="flaw break"> 已经把 ${his} 的压抑软化成了对沉溺于性瘾这种变态</span> 的兴奋。`);
						SoftenSexualFlaw(slave);
					}
				}
			} else {
				if (slave.sexualFlaw === SexualFlaw.HATESANAL) {
					if (slave.piercing.anus.weight) {
						r.push(`${his} 会阴穿孔对 ${him} 最私密部位产生的持续刺激，有助于 ${him} 缓解 ${his} 对肛交的顾虑，因此 <span class="flaw break">${his} 先前对肛交的犹豫便消失了。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
						r.push(`${His} 对异物进入 ${his} 屁眼的性迷恋压过了 ${his} 声称的厌恶肛交，于是 <span class="flaw break">${his} 先前对肛交的犹豫烟消云散。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`身为色情狂，${he} 并不真正在意 ${he} 被操的是哪个洞，于是 <span class="flaw break">${his} 先前对肛交的犹豫烟消云散。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.HATESORAL) {
					if (slave.piercing.tongue.weight) {
						r.push(`${He} 吮吸 ${his} 舌钉停不下来，于是 <span class="flaw break">${he} 克服了 ${his} 对口交的心理障碍。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.fetish === Fetish.CUMSLUT && slave.fetishKnown === 1) {
						r.push(`${He}不口交就得不到${his}心爱的精液，所以<span class="flaw break">${he}强行克服了${his}强烈的咽反射。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He}太需要性爱了，${he}常常不得不靠口交来取悦${his}的伴侣，所以<span class="flaw break">${he}强行克服了${his}强烈的咽反射。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.HATESPEN) {
					if (slave.piercing.vagina.weight) {
						r.push(`${His}的阴部穿刺让${him}逐渐接受了它只是个操穴、而非${his}珍贵女性特质的想法，因此<span class="flaw break">${his}先前对挨操的犹豫消失了。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
						r.push(`${He}对被肛交的变态性感到着迷，所以<span class="flaw break">${his}之前对被强奸的犹豫已经消失。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1 && (slave.ovaries === 1 || slave.mpreg === 1)) {
						r.push(`指望在没有被插入的情况下怀孕是不合理的，所以<span class="flaw break">${his}之前对被性交的犹豫已经消失。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He}需要性就像${he}需要空气一样，所以<span class="flaw break">${his}先前对挨操的犹豫消失了。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.APATHETIC) {
					if (slave.fetish === Fetish.DOM && slave.fetishKnown === 1) {
						r.push(`${He} 太喜欢在上面了，<span class="flaw break">${he} 再也无法忍受在床上偷懒。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He} 渴求性爱到这种地步，<span class="flaw break">${he} 再也不能无动于衷地等着别人来操 ${him} 了。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.CRUDE) {
					if (slave.energy > 95) {
						r.push(`${He} 对性的需求如此强烈，以至于 <span class="flaw break">${he} 再也承受不起把伴侣恶心到放弃性交的后果。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.JUDGEMENT) {
					if (slave.energy > 95) {
						r.push(`${He}太需要性爱了，以至于<span class="flaw break">${he}再也无法承受因评判潜在伴侣而令他们失去兴趣。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.SHAMEFAST) {
					if (slave.fetish === Fetish.HUMILIATION && slave.fetishKnown === 1) { // split with exhib
						r.push(`${His} 羞怯如今不过是一种伪装; <span class="flaw break">${he}'s decided ${he} 真的很喜欢在公共场合被操。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He} 非常需要性，以至于 <span class="flaw break">${he} 再也无法因为公开性交而感到尴尬。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.IDEAL) {
					if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1) {
						r.push(`${He} 一直以为自己总能拒绝性爱，但 <span class="flaw break">${he} 终于意识到 ${he} 并不想被询问。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`尽管 ${him} 很难承认，${he} 仍认识到 ${his} 自己愿意在别人不主动提供时从其他奴隶那里获取性爱，并且 <span class="flaw break">接受了一个奴隶色情狂不能顾虑同意这类琐事。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				} else if (slave.sexualFlaw === SexualFlaw.REPRESSED) {
					if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1) {
						r.push(`${He} 从小被教导说，好的 ${girl} 不会让鸡巴插进他们那好的 ${girl} 肛门，但 <span class="flaw break">${he} 刚刚决定 ${he} 更愿意做一个坏 ${girl}。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.fetish === Fetish.CUMSLUT) {
						r.push(`${He}从小就被教导，好的${girl}不会把自己${girl}的好嘴放到别人的私处上，但<span class="flaw break">${he}刚刚认定${he}更喜欢当个坏${girl}。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					} else if (slave.energy > 95) {
						r.push(`${He}从小就被教导，好的${girl}不会乐呵呵地跟任何活物乱搞，但<span class="flaw break">${he}刚刚认定${he}更喜欢当个坏${girl}。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 *
	 */
	function paraphiliaImpacts(slave) {
		switch (slave.sexualFlaw) {
			case SexualFlaw.CUMADDICT:
				if (slave.fetish !== Fetish.CUMSLUT) {
					if (slave.fetishStrength > 60) {
						r.push(`${His}的精液成瘾<span class="fetish loss">让${him}对${his}目前的性癖失去兴趣，</span>而性身份认同的冲突给${him} <span class="devotion dec">带来一些痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His} 可卡因成瘾 <span class="fetish gain">迫使 ${him} 回到口腔固着。</span>`);
						slave.fetish = Fetish.CUMSLUT;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His}的精液成瘾<span class="fetish inc">迫使${him}回到${his}过去那种卑贱精液荡妇的生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if ([Job.ARCADE, Job.CLUB, Job.PUBLIC, Job.WHORE, Job.GLORYHOLE, Job.BROTHEL].includes(slave.assignment)) {
					r.push(`${His} 的性癖在工作时通过 ${he} 能吮吸到多少根鸡巴而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (V.PC.dick !== 0 && slave.toyHole === ToyHole.MOUTH && [Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${His}的性癖通过与你的持续口交得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.inflation !== 0 && slave.inflationType === InflationLiquid.CUM) {
					r.push(`${His} 的癖好通过让 ${his} 的身体因精液而肿胀得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.dietCum === 1) {
					r.push(`${His}的性癖通过${he}所吃的食物得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.dietCum === 2) {
					r.push(`你别墅里的其他奴隶被${his}对人类精液的无法满足的渴望所困扰，这被${his}的大量精液饮食所鼓励。`);
					slave.paraphiliaSatisfied = 1;
				} else if (V.feeder !== 0) {
					r.push(`${His} 的性癖通过 ${he} 进食的方式得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.DAIRY && V.dairyFeedersSetting > 0) {
					// something involving cum production
				} else {
					r.push(`${He} 看起来觉得 ${he} 没有得到足够的精液，这让精液成瘾者 <span class="devotion dec"> 感到沮丧和焦虑。</span>`);
					slave.devotion -= 2;
					slave.paraphiliaSatisfied = -1;
				}
				break;
			case SexualFlaw.ANALADDICT:
				if (slave.fetish !== Fetish.BUTTSLUT) {
					if (slave.fetishStrength > 60) {
						r.push(`${His}肛交成瘾<span class="fetish loss">使${him}对${his}现有性癖失去兴趣，</span>而性身份认同的冲突给${him}造成<span class="devotion dec">一些痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His} 对肛门的成瘾 <span class="fetish gain"> 强迫 ${him} 回到对肛交的强烈偏好。</span>`);
						slave.fetish = Fetish.BUTTSLUT;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His}肛交成瘾<span class="fetish inc">迫使${him}回到${his}过去那种卑贱的屁股奴生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if ([Job.ARCADE, Job.CLUB, Job.PUBLIC, Job.WHORE, Job.GLORYHOLE, Job.BROTHEL].includes(slave.assignment)) {
					r.push(`${His}的性癖因工作时有多少根鸡巴被塞进${his}的屁股里而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.toyHole === ToyHole.ASS && [Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${His} 的癖好通过与你持续的肛交得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (V.suppository !== 0) {
					r.push(`${His} 性偏好通过 ${he} 服药的方式得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (plugWidth(slave) > 2) {
					r.push(`${His} 的性癖通过 ${he} 戴在 ${his} 屁股里的巨大肛塞得到了满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.DAIRY && V.dairyStimulatorsSetting > 0) {
					// major ass drilling
				} else {
					r.push(`${He}似乎觉得${he}被肛交的次数还不够，这让沉迷于肛交的<span class="devotion dec">感到沮丧和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				if (slave.prostate === 0) {
					if (slave.vagina === -1) {
						if (random(1, 5) === 1) {
							r.push(`由于${he}没有前列腺，也没有可被插入${his}屁股的阴茎刺激的G点，${his}<span class="flaw break">纯粹心理上的肛交成瘾便自行消退，</span>而${he}<span class="fetish loss">开始考虑其他性方面的追求。</span>`);
							slave.sexualQuirk = SexualQuirk.NONE;
							slave.fetishStrength -= 20;
						}
					}
				}
				break;
			case SexualFlaw.ATTENTION:
				if (slave.fetish !== Fetish.HUMILIATION) { // exhib?
					if (slave.fetishStrength > 60) {
						r.push(`当个爱博关注的骚货<span class="fetish inc">使${him}对${his}现有性癖失去兴趣，</span>而性身份认同的冲突给${him}造成<span class="devotion dec">一些痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His}对暴露的成瘾<span class="fetish gain">迫使${him}重新倾向于羞辱癖。</span>`);
						slave.fetish = Fetish.HUMILIATION;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His} 对暴露的成瘾<span class="fetish inc">迫使${him}回到${his}过去那种身为卑贱受辱妓女的生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if (slave.porn.feed === 1 && slave.porn.viewerCount >= 10000) {
					r.push(`${His}的性癖因${his}色情作品的观看次数而得到满足，众多观众无疑正对着${his}的日常生活自娱自乐。`);
					slave.paraphiliaSatisfied = 1;
				} else if ([Job.WHORE, Job.PUBLIC, Job.BROTHEL, Job.CLUB, Job.DJ].includes(slave.assignment)) {
					r.push(`${His}的异常性癖通过${he}在工作中被公开性交的频率得到了满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.RECRUITER && V.recruiterTarget === "other arcologies" && V.arcologies[0].influenceTarget !== -1) {
					r.push(`${His} 的性癖因 ${he} 作为性大使所获得的巨大关注而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.TEACHER && V.schoolroom >= 20) {
					r.push(`${His} 的性癖因 ${his} 担任性指导教练的工作而得到满足；足够多的目光正紧盯着 ${his} 的课程。`);
					slave.paraphiliaSatisfied = 1;
				} else if (App.Data.clothes.get(slave.clothes).exposure >= 4) {
					r.push(`${His}的偏执癖好通过${his}的裸体得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else {
					r.push(`${He} 看起来似乎并不觉得 ${he} 被公开强奸足够，让这个爱出风头的 <span class="devotion dec"> 感到沮丧和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				break;
			case SexualFlaw.BREASTEXP:
				if (slave.fetish !== Fetish.BOOBS) {
					if (slave.fetishStrength > 60) {
						r.push(`身为乳房膨胀的狂热爱好者，<span class="fetish inc">使${him}对${his}当前的性癖失去兴趣，</span>而性身份认同的冲突让${him} <span class="devotion dec">感到些许痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His} 对乳房增长的成瘾 <span class="fetish gain"> 强迫 ${him} 回到对乳房的迷恋。</span>`);
						slave.fetish = Fetish.BOOBS;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His} 对乳房增长的成瘾<span class="fetish loss">迫使${him}回到${his}过去那种作为乳交卑贱荡妇的生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
					r.push(`生活在一个公开排斥 ${his} 性癖的社会中，<span class="devotion dec">在精神和情感上摧残</span> ${him}。`);
					slave.devotion -= 10;
				} else if (FutureSocieties.isActive('FSAssetExpansionist')) {
					r.push(`生活在一个颂扬 ${his} 性癖的社会中，<span class="devotion inc">让 ${him} 永远处于狂喜之中。</span>`);
					slave.devotion += 5;
				}
				if (slave.drugs === Drug.INTENSIVEBREAST || slave.drugs === Drug.HYPERBREAST) {
					r.push(`${His}的恋物癖让${him}感到<span class="trust inc">满足，如果这意味着像这样扩张乳房，成为性奴隶</span>。`);
					slave.trust += 2;
					slave.paraphiliaSatisfied = 1;
				} else if (slave.drugs === Drug.GROWBREAST) {
					r.push(`${His}的恋物癖使得向胸部注射非常满足${him}。`);
					slave.paraphiliaSatisfied = 1;
				} else if ([Job.MILKED, Job.DAIRY].includes(slave.assignment) && slave.lactation > 0) {
					r.push(`${His} 的性癖因 ${his} 作为奶牛的工作而得到满足；${he} 能感觉到 ${his} 的乳房因乳汁而胀大。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.geneticQuirks.gigantomastia === 2 && slave.geneticQuirks.macromastia === 2 && V.geneticMappingUpgrade > 0) {
					r.push(`${His} 的偏恋癖通过知道 ${his} 的遗传异常会令 ${his} 的乳房在 ${his} 的一生中持续生长而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (V.geneticMappingUpgrade > 0 && (slave.geneticQuirks.gigantomastia === 2 || slave.geneticQuirks.macromastia === 2)) {
					r.push(`${His} 隐秘癖好因知晓 ${his} 基因异常将使 ${his} 的乳房比 ${his} 的头部更大而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.geneticQuirks.gigantomastia === 2) {
					r.push(`${His} 的性倒错因 ${his} 胸部不断生长的奇特倾向而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.health.condition < 0) {
					r.push(`${His}的性癖因${his}身体欠佳而有所缓和；${he}知道${he}现在承受不了扩张。`);
					// paraphilia neither satisfied nor dissatisfied
				} else {
					r.push(`${He}觉得${his}的乳房正在可怕地缩小，让这个成长成瘾者<span class="devotion dec">感到沮丧和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				break;
			case SexualFlaw.ABUSIVE:
				if (slave.fetish !== Fetish.DOM) {
					if (slave.fetishStrength > 60) {
						r.push(`对性虐待他人的成瘾<span class="fetish inc">使${him}对${his}当前的性癖失去兴趣，</span>而性身份认同的冲突让${him} <span class="devotion dec">感到些许痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His}对性暴力的成瘾<span class="fetish gain">迫使${him}重新倾向于性支配。</span>`);
						slave.fetish = Fetish.DOM;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His}需要强迫他人取悦${him}，<span class="fetish loss">迫使${him}回到${his}过去作为彻底支配者的生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if (slave.assignment === Job.HEADGIRL) {
					r.push(`${His} 的性癖因 ${his} 担任你的首席女奴而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.WARDEN) {
					r.push(`${His}的性癖通过${his}担任你的女典狱长的工作得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.STEWARD) {
					r.push(`${His}的性癖通过${his}担任空乘的工作得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.TEACHER) {
					r.push(`${His}的性癖通过${his}担任教师的工作得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (canMove(slave) && (slave.rules.release.slaves === 1 || App.Utils.hasFamilySex(slave)) && V.universalRulesConsent === 0) {
					r.push(`${His} 的性癖让压制并强暴其他奴隶变得非常令人满足。`);
					slave.paraphiliaSatisfied = 1;
				} else {
					r.push(`${He}很少有机会沉溺于${his}想要在${he}操弄他们时按住他人的需求，使${him} <span class="devotion dec">抑郁和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				break;
			case SexualFlaw.MALICIOUS:
				if (slave.fetish !== Fetish.SADIST) {
					if (slave.fetishStrength > 60) {
						r.push(`沉迷于他人的性痛苦，<span class="fetish inc">使${him}对${his}当前的恋物癖失去兴趣，</span>而性身份的冲突给${him} <span class="devotion dec">带来一些痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His}对性折磨他人的成瘾<span class="fetish gain">迫使${him}重新倾向于施虐癖。</span>`);
						slave.fetish = Fetish.SADIST;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His}需要成为唯一享受性爱的人，<span class="fetish loss">迫使${him}回到${his}过去作为彻底性施虐狂的生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if (slave.assignment === Job.HEADGIRL) {
					r.push(`${His} 的性癖因 ${his} 担任你的首席女奴而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.WARDEN) {
					r.push(`${His}的性癖通过${his}担任你的女典狱长的工作得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (canMove(slave) && (slave.rules.release.slaves === 1 || App.Utils.hasFamilySex(slave)) && V.universalRulesConsent === 0) {
					r.push(`${His} 性偏好让压制并残暴强奸其他奴隶变得非常令人满足。`);
					slave.paraphiliaSatisfied = 1;
				} else {
					r.push(`${He}很少有机会满足${his}让别人承受性折磨的需求，使${him} <span class="devotion dec">抑郁和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				break;
			case SexualFlaw.SELFHATING: {
				if (slave.fetish !== Fetish.MASOCHIST) {
					if (slave.fetishStrength > 60) {
						r.push(`${His}的性自我厌恶<span class="fetish inc">使${him}对${his}当前的性癖失去兴趣，</span>而性身份的冲突使${him} <span class="devotion dec">有些痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His}的性自我厌恶<span class="fetish gain">迫使${him}重新回到受虐倾向。</span>`);
						slave.fetish = Fetish.MASOCHIST;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His}的性自我厌恶<span class="fetish loss">迫使${him}回到${his}过去那种彻底的受虐狂生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				const dom = (slave.assignment === Job.SUBORDINATE && slave.subTarget > 0) ? getSlave(slave.subTarget) : null;
				if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting >= 2) {
					r.push(`${His}的癖好通过 ${his}悲惨的生活得到了满足，作为有用液体的生产者和机器强奸的容器。`);
					slave.paraphiliaSatisfied = 1;
				} else if ([Job.ARCADE, Job.GLORYHOLE].includes(slave.assignment)) {
					r.push(`${His} 的性癖因 ${his} 作为供无穷无尽的鸡巴取用的无助肉洞的悲惨生活而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (dom && [SexualFlaw.ABUSIVE, SexualFlaw.MALICIOUS].includes(dom.sexualFlaw)) {
					r.push(`${His}的性癖因${he}不断受到来自${his}支配者的虐待而得到满足，${dom.slaveName}。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.trust < -50) {
					r.push(`${His}的性癖通过${his}持续的恐惧得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else {
					r.push(`${He}似乎觉得${he}被对待得不够差，这让自恨的贱人<span class="devotion dec">感到沮丧和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				break;
			}
			case SexualFlaw.NEGLECT:
				if (slave.fetish !== Fetish.SUBMISSIVE) {
					if (slave.fetishStrength > 60) {
						r.push(`${His}的性自我忽视<span class="fetish inc">使${him}对${his}当前的性癖失去兴趣，</span>而性身份的冲突使${him} <span class="mediumorchid">有些痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His}的性自我忽视<span class="fetish gain">迫使${him}重新回到顺从。</span>`);
						slave.fetish = Fetish.SUBMISSIVE;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His}对自身性需求的忽视<span class="fetish loss">迫使${him}回到${his}过去作为完全顺从者的生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if ([Job.ARCADE, Job.CLUB, Job.PUBLIC, Job.WHORE, Job.GLORYHOLE, Job.BROTHEL, Job.QUARTER, Job.ATTENDANT, Job.MILKMAID].includes(slave.assignment)) {
					r.push(`${His} 的性癖得到了满足，因为 ${he} 在工作中被期望满足他人的性需求。`);
					slave.paraphiliaSatisfied = 1;
				} else if ([Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${His} 的性癖得到了满足，因为 ${he} 在工作中被期望满足你的性需求。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.assignment === Job.SUBORDINATE) {
					r.push(`${His}的性癖因${he}需要满足其他奴隶的性需求而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else {
					r.push(`${He}似乎觉得${he}在满足他人性需求方面还不够，使${him} <span class="devotion dec">感到抑郁和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				break;
			case SexualFlaw.BREEDER:
				if (slave.fetish !== Fetish.PREGNANCY) {
					if (slave.fetishStrength > 60) {
						r.push(`${His}的繁殖执念<span class="fetish inc">使${him}对${his}当前的性癖失去兴趣，</span>而性身份认同的冲突给${him} <span class="devotion dec">带来一些痛苦。</span>`);
						slave.fetishStrength -= 5;
						slave.devotion -= 3;
					} else {
						r.push(`${His} 的繁殖执念 <span class="fetish gain"> 强迫 ${him} 回到对受孕的欣赏。</span>`);
						slave.fetish = Fetish.PREGNANCY;
					}
				} else {
					if (slave.fetishStrength <= 95) {
						r.push(`${His}的繁殖执念<span class="fetish loss">迫使${him}回到${his}过去作为卑贱的受孕妓女的生活。</span>`);
						slave.fetishStrength += 5;
						slave.devotion -= 3;
					}
				}
				if (FutureSocieties.isActive('FSRestart')) {
					r.push(`生活在一个排斥${his}性癖的社会中`);
					if (slave.breedingMark === 1 && V.propOutcome === 1) {
						r.push(`would have mentally and emotionally crippled ${him}; but as a designated breeder, ${he} can't help but <span class="devotion inc">love ${his} role</span> in society.`);
						slave.devotion++;
					} else {
						r.push(`<span class="devotion dec">在精神和情感上摧残</span> ${him}。`);
						slave.devotion -= 10;
					}
				} else if (FutureSocieties.isActive('FSRepopulationFocus')) {
					r.push(`生活在一个颂扬 ${his} 性癖的社会中，<span class="devotion inc">让 ${him} 永远处于狂喜之中。</span>`);
					slave.devotion += 5;
				}
				if (slave.broodmother > 0 && slave.pregKnown === 1) {
					r.push(`${He} 知道 ${he} 会一直怀孕，直到 ${his} 身体撑不住，而 <span class="devotion inc">${he} 再高兴不过了。</span>`);
					slave.paraphiliaSatisfied = 1;
					slave.devotion += 5;
				} else if (slave.pregControl === GestationDrug.LABOR && slave.preg >= slave.pregData.normalBirth) {
					r.push(`在分娩抑制药物的作用下，${he} 知道 ${he} 会一直怀孕，直到你决定允许 ${his} 分娩。<span class="devotion inc">${He} 再高兴不过了。</span>`);
					slave.paraphiliaSatisfied = 1;
					slave.devotion += 5;
				} else if (slave.pregType >= 10 && slave.pregKnown === 1) {
					r.push(`${His} 不断加剧的超级怀孕助长了 ${his} 的性倒错癖好，而 <span class="devotion inc"> 满足了 ${his} 最深层的幻想。</span>`);
					slave.paraphiliaSatisfied = 1;
					slave.devotion += 3;
				} else if (slave.pregKnown === 1) {
					r.push(`${His}的性癖因${his}怀孕而得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (canGetPregnant(slave, !fertKnown(slave)) && V.PC.dick !== 0 && slave.toyHole === ToyHole.PUSSY && slave.mpreg !== 1 && [Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${His} 的癖好通过与你持续的无保护阴道性交得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (canGetPregnant(slave, !fertKnown(slave)) && V.PC.dick !== 0 && slave.toyHole === ToyHole.ASS && slave.mpreg === 1 && [Job.CONCUBINE, Job.FUCKTOY, Job.MASTERSUITE].includes(slave.assignment)) {
					r.push(`${His} 的癖好通过与你持续的无保护肛交得到满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (slave.bellyImplant >= 60000) {
					r.push(`${His} 的性癖好被 ${his} 过度充盈的腹部植入物所满足。`);
					slave.paraphiliaSatisfied = 1;
				} else if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
					r.push(`${He} <span class="devotion dec">厌恶</span>被迫假装怀孕。`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 3;
				} else if (slave.pregWeek < 0) {
					r.push(`${His}的性癖因${his}最近的怀孕而暂时得到满足，不过${he}仍焦急地数着日子，盼着${he}能再次怀孕。`);
					slave.paraphiliaSatisfied = 1;
				} else {
					r.push(`${He} 并没有怀孕，这让繁殖者妓女 <span class="devotion dec"> 感到沮丧和焦虑。</span>`);
					slave.paraphiliaSatisfied = -1;
					slave.devotion -= 2;
				}
				break;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function nymphoDevotionGain(slave) {
		if (slave.attrKnown === 1) {
			if (slave.devotion < -20) {
				r.push(`${He}很难接受这一点，但围绕着${him}的性生活<span class="devotion inc">对一名慕男狂来说颇具诱惑。</span>`);
			} else if (slave.devotion <= 50) {
				r.push(`<span class="devotion inc">${His} 对${his}作为性奴隶的生活的接受会更快</span>，这取决于${he}对${his}最喜爱的活动是否容易获得有多满意。`);
			} else {
				r.push(`<span class="devotion inc">${He}喜欢做你的淫荡荡妇。</span>`);
			}
			slave.devotion += 2;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function careerEffects(slave) {
		switch (slave.career) {
			case "a slave":
				r.push(`${He} 当奴隶太久，久到 ${he} 几乎记不得曾为 ${himself} 做过决定，而且 <span class="devotion inc"> 感到</span> 自然而然地被 ${his} ${getWrittenTitle(slave)} 吸引。`);
				slave.devotion += 1;
				break;
			case "a dairy slave":
				r.push(`${He} <span class="devotion inc">很感激</span>你救了${him}，使其免于变成没有思想的`);
				if (slave.trust < 50) {
					r.push(`奶牛，尽管${he}仍有${his}的疑虑。`);
				} else {
					r.push(`cow.`);
				}
				slave.devotion += 2;
				break;
			case "a Fuckdoll":
				r.push(`${He} 曾经是一个Fuckdoll，这让 ${him} <span class="devotion inc"> 本能地愿意服从。</span>`);
				slave.devotion += 5;
				break;
			case "a cum dump":
			case "a meat toilet":
				r.push(`${He} 被训练得只不过是一个供人操的温暖肉洞，使 ${him} <span class="devotion inc">顺从</span> 且 <span class="trust inc">心甘情愿。</span>`);
				slave.devotion += 2;
				slave.trust += 1;
				break;
			case "a dairy cow":
				r.push(`${His} 的精神调教 <span class="devotion inc">使 ${him} 变得</span> 温顺，并且 <span class="trust inc">信任。</span>`);
				slave.trust += 1;
				slave.devotion += 1;
				if (slave.lactation === 0) {
					r.push(`然而，${he}因${his}干瘪的乳房而感到<span class="trust dec">陷入极度恐慌</span>。`);
					slave.trust -= 10;
				} else if (slave.pregKnown === 0 && slave.bellyImplant < 1500) {
					r.push(`然而，${he} <span class="trust dec">陷入恐慌状态</span>，担心 ${his} 的乳汁会在 ${he} 未能尽快再次怀孕的情况下干涸。`);
					slave.trust -= 2;
				}
				break;
			case "a breeding bull":
				r.push(`${His} 的精神调教 <span class="devotion inc">使 ${him} 变得</span> 温顺，并且 <span class="trust inc">信任。</span>`);
				slave.trust += 1;
				slave.devotion += 1;
				if (!canAchieveErection(slave)) {
					r.push(`然而，因为 ${his} 无法勃起，${he} <span class="trust dec">陷入了极度恐慌的状态</span>。`);
					slave.trust -= 10;
				} else if (!canPenetrate(slave)) {
					r.push(`然而，${he}对${he}再也无法骑上并插别人感到<span class="devotion dec">失望</span>。`);
					slave.devotion -= 2;
				}
				break;
			case "a slave since birth":
				if (slave.tankBaby > 0) {
					r.push(`培养槽的印刻给${him}留下了持久的印象；在内心深处，${he}`);
					if (slave.tankBaby === 2) {
						r.push(`<span class="devotion inc">知道必须服从你</span>，否则<span class="trust dec">坏事就会发生，</span>`);
						slave.devotion += 3;
						slave.trust -= 3;
					} else {
						r.push(`<span class="devotion inc">知道您必须被服从</span>，并且<span class="trust inc">值得信赖，</span>`);
						slave.devotion += 3;
						slave.trust += 3;
					}
					r.push(`即使${he}不明白为什么。`);
				}
				break;
			case "a breeder":
				if (slave.pregKnown === 1 && FutureSocieties.isActive('FSRepopulationFocus')) {
					r.push(`${His} 的生活过去一直围绕着不断怀孕展开，如今也没有改变。然而，身边围绕着快乐且挺着大肚子的孕妇，让 ${him} <span class="devotion inc">略微更能接受</span> ${his} 的命运，并 <span class="trust inc">希望</span> ${his} 训练有素的身体会对你有用。`);
					slave.trust += 1;
					slave.devotion += 1;
				} else if (slave.pregControl === GestationDrug.FAST) {
					r.push(`${His} 的生活曾围绕着一直怀孕这件事打转，如今也没有任何改变。`);
					if (!canSee(slave)) {
						r.push(`${He} 能感觉到 ${his} 的腹部以 ${he} 认为不自然的速度隆起，这让 <span class="trust dec">感到恐惧${him}。</span>`);
					} else {
						r.push(`${He} <span class="trust dec">惊恐地看着</span> ${his} 的腹部在 ${his} 眼前明显隆起。`);
					}
					r.push(`${He} <span class="devotion inc">随着 ${his} 子宫内的压力增加而愈发顺从</span>。`);
					slave.trust -= 10;
					slave.devotion += 5;
				} else if (slave.pregKnown === 1 || slave.pregWeek < 0) {
					r.push(`${His} 的生活过去一直围绕着不断怀孕展开，如今也没有改变。${He} <span class="trust dec">担心</span> ${his} 的一生都将围绕着怀孕，并且 <span class="devotion inc">愈发顺从</span> ${his} 的命运。`);
					slave.trust -= 1;
					slave.devotion += 1;
				} else {
					r.push(`${He}记得${his}的子宫曾经尽可能频繁地被孩子撑大，如今<span class="devotion inc">心怀感激</span>、<span class="trust inc">倍感庆幸</span>的是，${he}不再只是用来被操到怀孕的肉块了。`);
					slave.trust += 1;
					slave.devotion += 1;
				}
				break;
			case "a bioreactor":
				if (V.dairyRestraintsSetting < 2 || slave.assignment !== Job.DAIRY && slave.assignment !== Job.MILKED) {
					r.push(`${He}还记得自己曾经是活生生的、会呼吸的、喷着乳汁的，`);
					if (isFertile(slave, true) && (V.dairyPregUpgrade > 0)) {
						r.push(`baby-filled,`);
					}
					if (slave.balls !== 0) {
						r.push(`cum-squirting,`);
					}
					r.push(`塞满药物的工业设备，而<span class="devotion inc">心怀感激</span>、<span class="trust inc">倍感庆幸</span>的是，${he}不再是那样了。`);
					slave.trust += 1;
					slave.devotion += 1;
				}
				break;
			case "a Futanari Sister":
				if (V.masterSuiteUpgradeLuxury === 2) {
					if (slave.assignment === Job.MASTERSUITE) {
						r.push(`作为曾经的扶她修女，${V.masterSuiteName}的性爱坑让${him}感到如同回家一般，${he}<span class="trust inc">完全没有离开的意愿。</span>`);
						slave.trust += 1;
					} else {
						r.push(`${He}知道${V.masterSuiteName}有一处性爱坑，和${he}当年作为扶她修女时享用了多年的那处十分相似，于是<span class="devotion inc">尽${his}最大努力</span>做个乖女孩，希望您有朝一日能把${him}送到那里去。`);
						slave.devotion += 1;
					}
				}
				break;
			default:
				if (slave.trust >= -50) {
					if (App.Data.Careers.General.grateful.includes(slave.career)) {
						r.push(`${He}还记得在${he}成为奴隶之前，${his}的生活有多么艰难，而且`);
						if (slave.trust > 50) {
							r.push(`<span class="trust inc">因为改善了它而对你多了一点信任</span>。`);
						} else if (slave.trust >= -20) {
							r.push(`<span class="trust inc">因此对你多了一点信任</span>。`);
						} else {
							r.push(`<span class="trust inc">因此对你少了一点恐惧</span>。`);
						}
						slave.trust += 1;
					}
				}
				if (slave.devotion >= -50) {
					if (App.Data.Careers.General.menial.includes(slave.career)) {
						r.push(`${He} 在 ${he} 成为奴隶之前经常听命于人，并且下意识地`);
						if (slave.trust > 50) {
							r.push(`<span class="devotion inc">更乐意服从了。</span>`);
						} else if (slave.trust >= -20) {
							r.push(`<span class="devotion inc">稍微更听话一些。</span>`);
						} else {
							r.push(`<span class="devotion inc">对命令稍微不那么抗拒了</span>。`);
						}
						slave.devotion += 1;
					}
				}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function organicFetishDevelopments(slave) {
		if (slave.assignment === Job.MILKED || slave.assignment === Job.DAIRY) {
			if (slave.lactation > 0) {
				if (slave.fetishStrength <= 95) {
					if (slave.fetish !== Fetish.BOOBS) {
						if (fetishChangeChance(slave) > random(0, 100)) {
							r.push(`由于${he}的${his}泌乳乳头一直被吸奶器不断爱抚，<span class="fetish gain">${he}开始以新的方式享受乳头刺激。</span>`);
							slave.fetish = Fetish.BOOBS;
							slave.fetishKnown = 1;
							slave.fetishStrength = 10;
						}
					} else if (slave.fetishStrength <= 95) {
						if (slave.fetishKnown === 1) {
							r.push(`由于${he}的${his}泌乳乳头一直被吸奶器不断爱抚，<span class="fetish inc">${he}对乳头刺激的性依赖愈发加深。</span>`);
						}
						slave.fetishStrength += 4;
					}
				}
			}
			if (slave.balls > 0 || slave.prostate !== 0) {
				if (slave.fetishStrength <= 95) {
					if (slave.fetish !== Fetish.BUTTSLUT) {
						if (fetishChangeChance(slave) > random(0, 100)) {
							r.push(`由于${he}的${his}前列腺一直被刺激以促使${him}射精，<span class="fetish gain">${he}开始期待肛门的插入。</span>`);
							slave.fetish = Fetish.BUTTSLUT;
							slave.fetishKnown = 1;
							slave.fetishStrength = 10;
						}
					} else {
						if (slave.fetishKnown === 1) {
							r.push(`由于${he}的${his}前列腺一直被刺激以促使${him}射精，<span class="fetish inc">${he}对${his}屁眼被插入的性依赖愈发加深。</span>`);
						}
						slave.fetishStrength += 4;
					}
				}
			}
		}
		if (slave.heels === 1) {
			if (shoeHeelCategory(slave) === 0) {
				if (slave.fetish !== Fetish.SUBMISSIVE) {
					if (slave.career === "a dairy cow" || slave.career === "a breeding bull") {
						r.push(`${He}将${himself}视作动物，因此十分满足`);
						if (hasAllLimbs(slave)) {
							r.push(`四肢着地行走。`);
						} else {
							r.push(`在地上爬行。`);
						}
					} else {
						if (fetishChangeChance(slave) > random(0, 100)) {
							r.push(`作为性奴生活在`);
							if (hasAllLimbs(slave)) {
								r.push(`all fours`);
							} else {
								r.push(`the ground`);
							}
							r.push(`<span class="fetish gain">使${him}成为性方面的顺从者。</span>`);
							slave.fetish = Fetish.SUBMISSIVE;
							slave.fetishKnown = 1;
							slave.fetishStrength = 65;
						}
					}
				} else {
					if (slave.fetishKnown === 1) {
						r.push(`作为性奴生活在`);
						if (hasAllLimbs(slave)) {
							r.push(`all fours`);
						} else {
							r.push(`the floor`);
						}
						r.push(`<span class="fetish inc">使${him}更深地陷入顺从。</span>`);
					}
					slave.fetishStrength += 4;
				}
			}
		}
		if (!slave.piercing.genitals.smart || [SmartPiercingSetting.OFF, SmartPiercingSetting.NONE, SmartPiercingSetting.ALL, SmartPiercingSetting.MEN, SmartPiercingSetting.WOMEN, SmartPiercingSetting.ANTIMEN, SmartPiercingSetting.ANTIWOMEN].includes(slave.clitSetting)) {
			if (canDoAnal(slave)) {
				if (slave.vagina > -1 && !canDoVaginal(slave)) {
					if (slave.fetishStrength <= 95) {
						if (fetishChangeChance(slave) > random(0, 100)) {
							if (slave.assignment === Job.PUBLIC || slave.assignment === Job.CLUB) {
								if (slave.fetish !== Fetish.BUTTSLUT) {
									r.push(`由于大量性方面的关注集中在${his}肛门上，<span class="fetish gain">${he}逐渐将肛交视为${his}性生活的核心。</span>`);
									slave.fetish = Fetish.BUTTSLUT;
									slave.fetishKnown = 1;
									slave.fetishStrength = 10;
								} else if (slave.fetish === Fetish.BUTTSLUT && slave.fetishStrength <= 95) {
									if (slave.fetishKnown === 1) {
										r.push(`如此多的性关注集中在${his}的肛门上，使<span class="fetish inc">${his}对肛交的热爱增加。</span>`);
									}
									slave.fetishStrength += 4;
								}
							} else if (slave.assignment === Job.WHORE || slave.assignment === Job.BROTHEL) {
								if (slave.fetish !== Fetish.BUTTSLUT) {
									r.push(`由于${his}肛门不断被出售供人使用，<span class="fetish gain">${he}逐渐将肛交视为${his}性生活的核心。</span>`);
									slave.fetish = Fetish.BUTTSLUT;
									slave.fetishKnown = 1;
									slave.fetishStrength = 10;
								} else {
									if (slave.fetishKnown === 1) {
										r.push(`由于${his}的肛门经常被出售使用，<span class="fetish inc">${his}对肛交的热爱增加了。</span>`);
									}
									slave.fetishStrength += 4;
								}
							}
						}
					}
				} else if (slave.vagina === -1) {
					if (slave.prostate !== 0) {
						if (slave.fetishStrength <= 95) {
							if (fetishChangeChance(slave) > random(0, 90)) {
								if (slave.assignment === Job.PUBLIC || slave.assignment === Job.CLUB) {
									if (slave.fetish !== Fetish.BUTTSLUT) {
										r.push(`由于${his}大多数性高潮是由与公民肛交时的前列腺刺激引起的，<span class="fetish gain">${he}逐渐将${his}屁眼视为${his}主要性器官。</span>`);
										slave.fetish = Fetish.BUTTSLUT;
										slave.fetishKnown = 1;
										slave.fetishStrength = 10;
									} else {
										if (slave.fetishKnown === 1) {
											r.push(`经过与一位市民的阴茎插入 ${his} 臀部并经历多次前列腺高潮后，<span class="fetish inc">${his} 对肛交的热爱增加。</span>`);
										}
										slave.fetishStrength += 4;
									}
								} else if (slave.assignment === Job.WHORE || slave.assignment === Job.BROTHEL) {
									if (slave.fetish !== Fetish.BUTTSLUT) {
										r.push(`由于${his}大多数性高潮是由与顾客肛交时的前列腺刺激引起的，<span class="fetish gain">${he}逐渐将${his}屁眼视为${his}主要性器官。</span>`);
										slave.fetish = Fetish.BUTTSLUT;
										slave.fetishKnown = 1;
										slave.fetishStrength = 10;
									} else {
										if (slave.fetishKnown === 1) {
											r.push(`在与一位顾客的阴茎插入 ${his} 臀部经历了许多次前列腺高潮后，<span class="fetish inc">${his} 对肛交的热爱增加了。</span>`);
										}
										slave.fetishStrength += 4;
									}
								}
							}
						}
					}
				}
			}
			if (slave.rules.release.masturbation === 1) {
				if (slave.balls > 0) {
					if (slave.drugs === Drug.GROWTESTICLE || slave.drugs === Drug.INTENSIVETESTICLE || slave.drugs === Drug.HYPERTESTICLE) {
						if (fetishChangeChance(slave) > random(0, 100)) {
							if (slave.fetish !== Fetish.CUMSLUT) {
								r.push(`在自慰时，${he}起初对${his}药物增强的射精感到惊讶，但随后被唤起性欲。在反复用那些东西覆盖${himself}之后，<span class="fetish gain">${he}成了精液恋物癖者。</span>`);
								slave.fetish = Fetish.CUMSLUT;
								slave.fetishKnown = 1;
								slave.fetishStrength = 10;
							} else {
								if (slave.fetishKnown === 1) {
									r.push(`${His}的自慰过程主要变成了${him}将大量精液射进${his}自己的嘴里。<span class="fetish inc">${His}的射精成瘾加深了。</span>`);
								}
								slave.fetishStrength += 4;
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
	function paraphiliaAcquisition(slave) {
		let FSApproves = 0;
		if (slave.fetishStrength > random(80, 180)) {
			switch (slave.fetish) {
				case Fetish.SUBMISSIVE:
					if (slave.sexualFlaw !== SexualFlaw.NEGLECT) {
						if (slave.energy < 80) {
							if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB, Job.GLORYHOLE, Job.ARCADE].includes(slave.assignment)) {
								r.push(`从事性工作让${him}越来越深地陷入顺从，${he}也越来越不关注${his}自己的快感。<span class="paraphilia gain">${He}变得在性方面忽视自己，</span>只关心让别人满足。`);
								slave.sexualFlaw = SexualFlaw.NEGLECT;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His}的催情剂成瘾让${him}依赖顺从。<span class="paraphilia gain">${He}变得在性方面忽视自己，</span>只关心让别人满足。`);
								slave.sexualFlaw = SexualFlaw.NEGLECT;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
				case Fetish.CUMSLUT:
					if (slave.sexualFlaw !== SexualFlaw.CUMADDICT) {
						if (slave.dietCum > 0) {
							r.push(`除了是个痴迷口交的精液荡妇之外，${he}还会吃下${his}食物里的精液，使得`);
							if (canTaste(slave)) {
								r.push(`taste`);
							} else {
								r.push(`texture`);
							}
							r.push(`对 ${him} 来说无处不在。 <span class="paraphilia gain">${He} 已经心理上对精液上瘾了。</span>`);
							slave.sexualFlaw = SexualFlaw.CUMADDICT;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.inflation !== 0 && slave.inflationType === InflationLiquid.CUM) {
							r.push(`除了是痴迷口交的精液奴外，${he} 还必须时刻让 ${his} 的肚子被精液撑得胀满，使 ${his} 的生活围绕着灌满精液展开。<span class="paraphilia gain">${He} 会对精液产生心理成瘾。</span>`);
							slave.sexualFlaw = SexualFlaw.CUMADDICT;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (V.cockFeeder !== 0) {
							r.push(`除了是一个口瘾严重的精液奴隶，${he}通过吸吮阴茎进食。<span class="paraphilia gain">${He}已经对精液产生了心理上的依赖。</span>`);
							slave.sexualFlaw = SexualFlaw.CUMADDICT;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His} 的催情剂成瘾使 ${him} 依赖口部刺激。<span class="paraphilia gain">${He} 会对精液产生心理成瘾。</span>`);
								slave.sexualFlaw = SexualFlaw.CUMADDICT;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
				case Fetish.BUTTSLUT:
					if (slave.sexualFlaw !== SexualFlaw.ANALADDICT) {
						if (slave.energy > 80) {
							if (slave.anus > 0) {
								if (slave.prostate > 0) {
									r.push(`${He} 有强烈的性欲，而不断因前列腺刺激达到高潮，使 ${him} 越来越深地陷入 ${his} 作为无助肛交奴的身份。<span class="paraphilia gain">${He} 会对被肛交产生心理成瘾。</span>`);
									slave.sexualFlaw = SexualFlaw.ANALADDICT;
									slave.fetishStrength = 100;
									FSApproves = 1;
								} else if (slave.chastityVagina) {
									r.push(`${He} 有强烈的性欲，而由于 ${his} 的阴部不能碰，${he} 越来越深地陷入 ${his} 作为无助肛交奴的身份。<span class="paraphilia gain">${He} 会对被肛交产生心理成瘾。</span>`);
									slave.sexualFlaw = SexualFlaw.ANALADDICT;
									slave.fetishStrength = 100;
									FSApproves = 1;
								}
							}
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His} 催情药成瘾使 ${him} 依赖持续的肛交来获得满足。<span class="paraphilia gain">${He} 在心理上对被人操屁股上瘾了。</span>`);
								slave.sexualFlaw = SexualFlaw.ANALADDICT;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
				case Fetish.HUMILIATION:
					if (slave.sexualFlaw !== SexualFlaw.ATTENTION) {
						if ([Job.PUBLIC, Job.WHORE, Job.BROTHEL, Job.CLUB].includes(slave.assignment)) {
							r.push(`作为公共性工作者为 ${him} 带来了大量美妙的羞辱感，${he} 越来越不在意性本身，而是更在意让人脸红。<span class="paraphilia gain">${He} 变成了一个渴望关注的人。</span>`);
							slave.sexualFlaw = SexualFlaw.ATTENTION;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His} 对催情药成瘾使 ${him} 依赖被注视来获得高潮。<span class="paraphilia gain">${He} 变成了一个渴望关注的人。</span>`);
								slave.sexualFlaw = SexualFlaw.ATTENTION;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
				case Fetish.BOOBS:
					if (slave.sexualFlaw !== SexualFlaw.BREASTEXP) {
						const boobSize = App.Medicine.fleshSize(slave, 'boobs');
						if (slave.drugs === Drug.GROWBREAST || slave.drugs === Drug.INTENSIVEBREAST) {
							r.push(`${He} 喜爱 ${his} 的乳房，感受它们对药物注射产生反应，开始比单纯的性更能吸引 ${him}。<span class="paraphilia gain">${His} 的性认同如今被 ${his} 隆起的胸部所主导。</span>`);
							slave.sexualFlaw = SexualFlaw.BREASTEXP;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.drugs === Drug.HYPERBREAST) {
							r.push(`${He}喜爱 ${his}的胸部，而看着它们因超剂量注射而不断胀大，对 ${him}的吸引力开始超过单纯的性。<span class="paraphilia gain">${His}的性认同如今已被 ${his} 不断胀大的胸部所主导。</span>`);
							slave.sexualFlaw = SexualFlaw.BREASTEXP;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.geneticQuirks.gigantomastia === 2 && boobSize >= 25000) {
							r.push(`${He} 热爱 ${his} 的乳房，并测量它们的`);
							if (V.geneticMappingUpgrade > 0) {
								r.push(`巨乳症带来的每周增长`);
							} else {
								r.push(`mysterious weekly growth`);
							}
							r.push(`${him}开始觉得这比单纯的性更具吸引力。<span class="paraphilia gain">${His}的性认同如今已被 ${his} 不断胀大的胸部所主导。</span>`);
							slave.sexualFlaw = SexualFlaw.BREASTEXP;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.hormoneBalance >= 100 && slave.boobs < 1000) {
							r.push(`${He}喜爱 ${his}的胸部，而感受它们在雌激素作用下不断生长，对 ${him}的吸引力开始超过单纯的性。<span class="paraphilia gain">${His}的性认同如今已被 ${his} 不断胀大的胸部所主导。</span>`);
							slave.sexualFlaw = SexualFlaw.BREASTEXP;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His}的催情剂成瘾使 ${him} 依赖 ${his}的胸部来缓解。<span class="paraphilia gain">${His}的性认同如今已被 ${his} 不断胀大的胸部所主导。</span>`);
								slave.sexualFlaw = SexualFlaw.BREASTEXP;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
				case Fetish.SADIST:
					if (slave.sexualFlaw !== SexualFlaw.MALICIOUS) {
						if (slave.ID === V.WardenessID) {
							r.push(`作为女看守，${he}变得<span class="paraphilia gain">对施加痛苦与折磨产生了性瘾。</span>`);
							slave.sexualFlaw = SexualFlaw.MALICIOUS;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His}的催情剂成瘾使${him}依赖贬低其他奴隶来获得快感。${He}变得<span class="paraphilia gain">对施加痛苦与折磨产生性成瘾。</span>`);
								slave.sexualFlaw = SexualFlaw.MALICIOUS;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
				case Fetish.DOM:
					if (slave.sexualFlaw !== SexualFlaw.ABUSIVE) {
						if (V.HeadGirlID !== 0) {
							if (V.HGSeverity >= 0) {
								if (slave.ID === V.HeadGirlID) {
									r.push(`作为女奴长，${he}被提供了大量行为不端的奴隶供其进行性支配。${He}变得越来越急切，直到${he}主动<span class="paraphilia gain">进行性虐待，从将${himself}强加于其他奴隶的快感中获得满足。</span>`);
									slave.sexualFlaw = SexualFlaw.ABUSIVE;
									slave.fetishStrength = 100;
									FSApproves = 1;
								}
							}
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His}的催情剂成瘾使${him}依赖他人的痛苦来获得快感。${He}变得<span class="paraphilia gain">性虐待成性，从将${himself}强加于其他奴隶的快感中获得满足。</span>`);
								slave.sexualFlaw = SexualFlaw.ABUSIVE;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
				case Fetish.MASOCHIST:
					if (slave.sexualFlaw !== SexualFlaw.SELFHATING) {
						if (!getPersonalAttention(slave.ID, "torture") || App.EndWeek.saVars.slaveTortured === "none") { // exception handled in personalAttention
							if ([Job.GLORYHOLE, Job.ARCADE].includes(slave.assignment)) {
								r.push(`被判为公共肉便器后，${his}的受虐倾向变得愈发阴暗，转化为对${his}作为人类性玩具生活的性享受。<span class="paraphilia gain">${He}已陷入真正的自我憎恨。</span>`);
								slave.sexualFlaw = SexualFlaw.SELFHATING;
								slave.fetishStrength = 100;
								FSApproves = 1;
							} else if (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting >= 2) {
								r.push(`被固定在挤奶机温柔而带有侵入感的怀抱里，${his}的受虐倾向愈发阴暗，演变为对${his}作为人体工厂的生活产生性方面的欣赏。<span class="paraphilia gain">${He}已堕入真正的自我厌恶。</span>`);
								slave.sexualFlaw = SexualFlaw.SELFHATING;
								slave.fetishStrength = 100;
								FSApproves = 1;
							} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
								if (slave.addict > 2) {
									r.push(`${His}的催情药成瘾使${him}依赖性自残。<span class="paraphilia gain">${He}已堕入真正的自我厌恶。</span>`);
									slave.sexualFlaw = SexualFlaw.SELFHATING;
									slave.fetishStrength = 100;
									FSApproves = 1;
								}
							}
						}
					}
					break;
				case Fetish.PREGNANCY:
					if (slave.sexualFlaw !== SexualFlaw.BREEDER) {
						if (slave.preg >= slave.pregData.normalBirth * .75 && slave.geneticQuirks.uterineHypersensitivity === 2) {
							r.push(`${he}从${his}子宫内的活动中感受到的持续快感，使${him}在性方面更关注怀孕本身，而非受孕。<span class="paraphilia gain">${He}已痴迷于繁殖。</span>`);
							slave.sexualFlaw = SexualFlaw.BREEDER;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.preg >= 37 && slave.broodmother > 0) {
							if (slave.broodmother === 2) {
								r.push(`${He} 几乎充满生机，不断地生育，`);
							} else {
								r.push(`${He} 腹中塞满了孩子，每周都会带来新生命，无论有没有一次好的性交，`);
							}
							r.push(`导致 ${him} 更多地关注怀孕本身，而不是受孕。<span class="paraphilia gain">${He} 已经沉迷于繁殖。</span>`);
							slave.sexualFlaw = SexualFlaw.BREEDER;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.bellyPreg > 100 && slave.pregKnown === 1 && slave.pregSource === SID.PC && slave.breedingMark === 1 && V.propOutcome === 1 && slave.devotion > 75) {
							r.push(`${He}已被标记为你后代的孕育者，并随着你的孩子${slave.pregType > 1 ? "ren" : ""}一天天变大。${He}不过是你孩子们的容器，因此<span class="paraphilia gain">已痴迷于孕育他们。</span>`);
							slave.sexualFlaw = SexualFlaw.BREEDER;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.bellyPreg >= 120000) {
							r.push(`${He}充满了生命，以至于${he}开始对怀孕比对受孕投入多得多的性关注。<span class="paraphilia gain">${He}已经沉迷于配种。</span>`);
							slave.sexualFlaw = SexualFlaw.BREEDER;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.counter.births > 10) {
							r.push(`${He}被配种得太多了，以至于${he}开始对怀孕和受孕投入同样多的性关注。<span class="paraphilia gain">${He}已经沉迷于配种。</span>`);
							slave.sexualFlaw = SexualFlaw.BREEDER;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.assignment === Job.DAIRY && V.dairyPregSetting >= 2 && slave.pregKnown === 1) {
							r.push(`随着${his}的女性器官被精液和生育药物灌满，${his}的怀孕癖好加深为真正的变态。<span class="paraphilia gain">${He}已经沉迷于配种。</span>`);
							slave.sexualFlaw = SexualFlaw.BREEDER;
							slave.fetishStrength = 100;
							FSApproves = 1;
						} else if (slave.aphrodisiacs > 0 || slave.inflationType === InflationLiquid.APHRO) {
							if (slave.addict > 2) {
								r.push(`${His}的催情药瘾让${him}依赖于${his}的怀孕幻想。<span class="paraphilia gain">${He}已经沉迷于配种。</span>`);
								slave.sexualFlaw = SexualFlaw.BREEDER;
								slave.fetishStrength = 100;
								FSApproves = 1;
							}
						}
					}
					break;
			}
		}
		if (FSApproves) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`允许 ${him} 沉迷于 ${his} 恋物癖到痴迷的程度会推动享乐主义，并且 <span class="reputation inc">提升你的声望。</span>`);
				FutureSocieties.Change("Hedonistic", 2);
			}
		}
	}
};
