/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.rivalries = function saRivalries(slave) {
	/** @type {string[]} */
	const r = [];

	let changed = false;

	const {
		he, him, his
	} = getPronouns(slave);

	if (canStartRivalry(slave)) {
		if (isSlaveAvailable(slave) && slave.assignment !== Job.CONFINEMENT) {
			generateRivalry(slave);
		}
	} else if (slave.rivalry) {
		existingRivalry(slave);
	}
	if (slave.rivalry) {
		rivalryValidation(slave);
	}

	return r.join(" ");


	/** Can this slave possibly get a new rival?
	 * @param {FC.SlaveState} slave
	 * @returns {boolean}
	 */
	function canStartRivalry(slave) {
		const headstrong = (slave.devotion < jsRandom(20, 100)) && (slave.trust > jsRandom(-100, -20));
		const distant = (slave.assignment === Job.AGENTPARTNER || slave.assignment === Job.AGENT);
		return (slave.rivalry === 0 && slave.fetish !== Fetish.MINDBROKEN && slave.fuckdoll === 0 && !distant && headstrong);
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function generateRivalry(slave) {
		let foundRival = 0;

		for (const potentialRival of getSlaves().values()) {
			if (canStartRivalry(potentialRival) && potentialRival.ID !== slave.ID && potentialRival.ID !== slave.relationshipTarget) {
				if (potentialRival.origBodyOwnerID === slave.ID && potentialRival.devotion > 0 && slave.devotion < -30) {
					r.push(`${slave.slaveName} 憎恶 ${SlaveFullName(potentialRival)} 利用 <span class="em">${his}</span> 的身体来为你谋利，并且一有机会 ${he} 就表现得再清楚不过。<span class="rivalry inc">他们开始互相讨厌。</span>`);
					foundRival = 1;
				}
				if (foundRival !== 1 && slave.behavioralFlaw !== BehavioralFlaw.NONE) {
					switch (slave.behavioralFlaw) {
						case BehavioralFlaw.ARROGANT:
							if (potentialRival.intelligence > slave.intelligence + slave.intelligenceImplant) {
								r.push(`${slave.slaveName} 是个傲慢的婊子，而 ${SlaveFullName(potentialRival)} 确实比 ${he} 聪明，${he} 当然无法忍受。<span class="rivalry inc">他们开始互相讨厌。</span>`);
								foundRival = 1;
							}
							break;
						case BehavioralFlaw.BITCHY:
							if (potentialRival.behavioralFlaw === BehavioralFlaw.ODD) {
								r.push(`${slave.slaveName} 有点婊气，而可怜又古怪的 ${SlaveFullName(potentialRival)} 成了 ${his} 霸凌的现成靶子。<span class="rivalry inc">他们开始互相讨厌。</span>`);
								foundRival = 1;
							}
							break;
						case BehavioralFlaw.ODD:
							if (potentialRival.behavioralFlaw === BehavioralFlaw.BITCHY) {
								r.push(`${slave.slaveName}相当古怪。${SlaveFullName(potentialRival)}是个有点刻薄的女人，经常因此欺负${him}。<span class="rivalry inc">双方开始互相厌恶。</span>`);
								foundRival = 1;
							}
							break;
						case BehavioralFlaw.HATESMEN:
							if (potentialRival.attrXX > 35) {
								if (potentialRival.faceShape === FaceShape.MASC || potentialRival.faceShape === FaceShape.ANDRO) {
									if (potentialRival.muscles > 10) {
										if (potentialRival.vagina > -1) {
											r.push(`${slave.slaveName}讨厌男人，而可怜的阳刚${SlaveFullName(potentialRival)}尽管有女性生殖器什么的，还是实在让${him}烦透了。<span class="rivalry inc">双方开始互相厌恶。</span>`);
											foundRival = 1;
										} else {
											r.push(`${slave.slaveName}讨厌男人，而可怜的阳刚${SlaveFullName(potentialRival)}实在让${him}烦透了。<span class="rivalry inc">双方开始互相厌恶。</span>`);
											foundRival = 1;
										}
									}
								}
							}
							break;
						case BehavioralFlaw.HATESWOMEN:
							if (potentialRival.attrXY > 35) {
								if (potentialRival.faceShape !== FaceShape.MASC) {
									if (potentialRival.muscles <= 30) {
										if (potentialRival.vagina > -1) {
											r.push(`${slave.slaveName}讨厌女人，而阴柔的${SlaveFullName(potentialRival)}身上有种东西实在让${him}烦透了。<span class="rivalry inc">双方开始互相厌恶。</span>`);
											foundRival = 1;
										} else {
											r.push(`${slave.slaveName} 厌恶女性，而 ${SlaveFullName(potentialRival)} 身上某种女性化的特质实在让 ${him} 难以忍受，尽管可怜的 ${potentialRival.slaveName} 根本算不上完全的女性。<span class="rivalry inc">他们开始互相厌恶。</span>`);
											foundRival = 1;
										}
									}
								}
							}
							break;
						case BehavioralFlaw.GLUTTONOUS:
							if (potentialRival.behavioralFlaw === BehavioralFlaw.ANOREXIC) {
								r.push(`爱吃的${slave.slaveName}受不了${SlaveFullName(potentialRival)}那种矫揉造作的厌食。<span class="rivalry inc">他们开始彼此厌恶。</span>`);
								foundRival = 1;
							} else if (potentialRival.weight < -30) {
								r.push(`${slave.slaveName}热爱食物，受不了${SlaveFullName(potentialRival)}的严重消瘦。<span class="rivalry inc">他们开始彼此厌恶。</span>`);
								foundRival = 1;
							}
							break;
						case BehavioralFlaw.ANOREXIC:
							if (potentialRival.behavioralFlaw === BehavioralFlaw.GLUTTONOUS) {
								r.push(`${slave.slaveName}患有厌食症，无法忍受${SlaveFullName(potentialRival)}令人作呕的暴食。<span class="rivalry inc">他们开始彼此厌恶。</span>`);
								foundRival = 1;
							} else if (potentialRival.weight > 95) {
								r.push(`${slave.slaveName}患有厌食症，无法忍受${SlaveFullName(potentialRival)}那庞大的体型。<span class="rivalry inc">他们开始彼此厌恶。</span>`);
								foundRival = 1;
							}
							break;
						case BehavioralFlaw.DEVOUT:
							if (potentialRival.behavioralFlaw === BehavioralFlaw.LIBERATED) {
								r.push(`${slave.slaveName} 虔诚，若 ${he} 自由的话或许会被视为相当保守，${slave.slaveName} 无法忍受 ${SlaveFullName(potentialRival)} 令人反感的性别解放。<span class="rivalry inc">他们开始互相厌恶。</span>`);
								foundRival = 1;
							}
							break;
						case BehavioralFlaw.LIBERATED:
							if (potentialRival.behavioralFlaw === BehavioralFlaw.DEVOUT) {
								r.push(`${slave.slaveName} 思想解放，若 ${he} 自由的话或许会被视为相当开明，${slave.slaveName} 无法忍受 ${SlaveFullName(potentialRival)} 偏执的宗教信仰。<span class="rivalry inc">他们开始互相厌恶。</span>`);
								foundRival = 1;
							}
							break;
					}
				}
				if (foundRival !== 1 && potentialRival.assignment === slave.assignment) {
					if (jsRandom(0, 1) === 1) {
						r.push(`${slave.slaveName} 和 ${SlaveFullName(potentialRival)} 在她们相处时见面过多`);
						switch (potentialRival.assignment) {
							case Job.HOUSE:
							case Job.QUARTER:
								r.push(`work as servants`);
								break;
							case Job.SUBORDINATE:
								r.push(`准备去服侍你的其他奴隶`);
								break;
							case Job.GLORYHOLE:
								r.push(`在附近的 glory hole 工作`);
								break;
							case Job.CELLBLOCK:
								r.push(`被关在附近的牢房里`);
								break;
							case Job.FUCKTOY:
								r.push(`等着你使用它们`);
								break;
							default:
								r.push(potentialRival.assignment);
						}
						r.push(`而<span class="rivalry inc">开始互相讨厌。</span>`);
						foundRival = 1;
					}
				}
				if (foundRival === 1) {
					// needed to break the loop if the case statement picked a rival.
					// might as well use it to condense all the rival sets too.
					slave.rivalry = 1;
					slave.rivalryTarget = potentialRival.ID;
					potentialRival.rivalry = 1;
					potentialRival.rivalryTarget = slave.ID;
					break;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} rival
	 */
	function reduce(slave, rival) {
		rival.rivalry--;
		slave.rivalry--;
		if (slave.rivalry === 0) {
			rival.rivalryTarget = 0;
			slave.rivalryTarget = 0;
		}
		changed = true;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} rival
	 */
	function increase(slave, rival) {
		rival.rivalry++;
		slave.rivalry++;
		changed = true;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} rival
	 */
	function reconcile(slave, rival) {
		rival.rivalry = 0;
		rival.rivalryTarget = 0;
		slave.rivalry = 0;
		slave.rivalryTarget = 0;
		changed = true;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function existingRivalry(slave) {
		const rival = getSlave(slave.rivalryTarget);
		let roll = jsRandom(0, 100);
		changed = false;

		if (rival === undefined) {
			r.push(`<span class="red">错误，未找到 rivalryTarget。</span>`);
		} else {
			if (slave.fuckdoll) {
				r.push(`${slave.slaveName} 是活生生的性玩具，不是人，它<span class="rivalry dec">无法与 ${SlaveFullName(rival)} 保持任何真正有意义的竞争关系</span>。`);
				reconcile(slave, rival);
			} else if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`由于 ${slave.slaveName} 精神崩溃，${he} <span class="rivalry dec">无法真正与 ${SlaveFullName(rival)} 保持任何有意义的竞争</span>。`);
				reconcile(slave, rival);
			} else if (rival.ID === slave.relationshipTarget && slave.relationship > 3) {
				r.push(`由于${slave.slaveName}和${slave.slaveName}处于稳定的性关系中，他们<span class="rivalry dec">无法真正维持任何有意义的竞争；</span>大多数争执都以一场快速的仇恨性交告终。`);
				reconcile(slave, rival);
			} else {
				if (slave.need) {
					if (V.universalRulesConsent === 0) {
						if (App.Utils.sexAllowed(slave, rival)) {
							if (slave.fetishKnown) {
								if (slave.fetish === Fetish.SADIST) {
									r.push(`${slave.slaveName} is horny and sadistic, so ${he} rapes ${his} rival ${SlaveFullName(rival)} every chance ${he} gets; this <span class="devotion inc">thrills</span> ${slave.slaveName}, but ${rival.slaveName} is <span class="trust dec">frightened</span> that you let it happen.`);
									slave.need = 0;
									slave.devotion += 3;
									rival.trust -= 3;
									if (slave.rivalry < 3) {
										r.push(`当然，这<span class="rivalry inc">加剧了她们之间的竞争。</span>`);
										increase(slave, rival);
									}
									SimpleSexAct.Slaves(rival, slave, 5);
								} else if (slave.fetish === Fetish.DOM) {
									r.push(`${slave.slaveName} is horny and dominant, so ${he} forces ${his} rival ${SlaveFullName(rival)} to submit to ${him} whenever ${he} can; this <span class="devotion inc">thoroughly satisfies</span> ${slave.slaveName}, but ${rival.slaveName} is <span class="devotion dec">angered</span> that you let it happen.`);
									slave.need = 0;
									slave.devotion += 3;
									rival.devotion -= 3;
									if (slave.rivalry < 3) {
										r.push(`当然，这<span class="rivalry inc">加剧了她们之间的竞争。</span>`);
										increase(slave, rival);
									}
									SimpleSexAct.Slaves(rival, slave, 5);
								}
							}
						}
					}
				}
				if (!changed && roll > 50) {
					if (rival.fetish === slave.fetish) {
						r.push(`${slave.slaveName}和${SlaveFullName(rival)}有共同的性趣，而在生态建筑的性氛围中，彼此的吸引力让<span class="rivalry dec">难以维持他们对对方的厌恶</span>。`);
						reduce(slave, rival);
					}
					if (roll > 80 && slave.rivalry > 0) {
						if (!changed && rival.trust < -20) {
							if (slave.trust < -20) {
								r.push(`由于${slave.slaveName}和${SlaveFullName(rival)}都害怕你，他们合作以<span class="rivalry dec">克服他们的争执，</span>因为这会给他们两人都带来惩罚。`);
								reduce(slave, rival);
							}
						}
						if (!changed && rival.devotion > 50) {
							if (slave.devotion > 50) {
								r.push(`由于${slave.slaveName}和${SlaveFullName(rival)}都忠于你，他们齐心协力<span class="rivalry dec">化解彼此间的仇怨，</span>因为这妨碍了他们的职责。`);
								reduce(slave, rival);
							}
						}
						if (roll > 90 && slave.rivalry > 0) {
							if (!changed && slave.energy > 95) {
								r.push(`${slave.slaveName} 对 ${SlaveFullName(rival)} 指望甚高，并尽 ${he} 所能去 <span class="rivalry dec"> 修补两人之间的分歧。</span>`);
								reduce(slave, rival);
							}
							if (!changed && slave.attrXX > 85) {
								if (rival.vagina > -1 || rival.faceShape !== FaceShape.MASC) {
									r.push(`${slave.slaveName} 对 ${SlaveFullName(rival)} 指望甚高，并尽 ${he} 所能去 <span class="rivalry dec"> 修补两人之间的分歧。</span>`);
									reduce(slave, rival);
								}
							}
							if (!changed && slave.attrXY > 85) {
								if (canAchieveErection(rival) || rival.faceShape === FaceShape.MASC) {
									r.push(`${slave.slaveName} 对 ${SlaveFullName(rival)} 指望甚高，并尽 ${he} 所能去 <span class="rivalry dec"> 修补两人之间的分歧。</span>`);
									reduce(slave, rival);
								}
							}
							if (!changed && rival.assignment !== slave.assignment) {
								if (slave.subTarget !== rival.ID && rival.subTarget !== slave.ID) {
									r.push(`分开一段时间后，${slave.slaveName}和${SlaveFullName(rival)}<span class="rivalry dec">没那么讨厌对方了。</span>`);
									reduce(slave, rival);
								}
							}
						}
					}
				}
				if (!changed && areRelated(slave, rival)) {
					if (roll > 70 && slave.rivalry < 3) {
						r.push(`${slave.slaveName}和${SlaveFullName(rival)} <span class="rivalry inc">延续着他们的家族宿怨。</span>`);
						increase(slave, rival);
					} else if (roll > 40 && slave.rivalry > 0) {
						r.push(`${slave.slaveName}和${SlaveFullName(rival)}<span class="rivalry dec">修补了他们的家庭关系。</span>`);
						reduce(slave, rival);
					}
				}
				if (!changed && rival.origBodyOwnerID === slave.ID) {
					if (slave.rivalry < 3) {
						r.push(`${slave.slaveName} <span class="rivalry inc">拒绝接受${SlaveFullName(rival)}对${his}前身体的控制，</span>使他们的竞争关系更加恶化。`);
						increase(slave, rival);
					}
				} else if (!changed && roll > (slave.devotion - slave.trust + 10)) {
					if (slave.rivalry < 3) {
						r.push(`${slave.slaveName} <span class="rivalry inc">只要${he}有机会就和${SlaveFullName(rival)}</span>争吵，使他们之间的竞争关系更加恶化。`);
						increase(slave, rival);
					}
				} else if (!changed && roll < (slave.devotion - slave.trust - 10) && slave.rivalry > 0) {
					r.push(`${slave.slaveName}尽${his}所能对${SlaveFullName(rival)}友好，并成功<span class="rivalry dec">缓和了他们之间的小摩擦.</span>`);
					reduce(slave, rival);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function rivalryValidation(slave) {
		// This will be obsoleted with multiple rivals system
		const rival = getSlave(slave.rivalryTarget);
		if (rival !== undefined && slave.ID !== rival.rivalryTarget) {
			rival.rivalry = 0;
			rival.rivalryTarget = 0;
			slave.rivalry = 0;
			slave.rivalryTarget = 0;
		}
	}
};
