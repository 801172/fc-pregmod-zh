/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.clothes = function saClothes(slave) {
	/** @type {string[]} */
	const r = [];

	const arcology = V.arcologies[0];

	const {
		He, His, he, him, his, hers, girl
	} = getPronouns(slave);

	updateAccessories(slave);
	if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
		clothingEffects(slave);
	}
	if (slave.collar !== "none") {
		collarEffects(slave);
	}
	if (slave.faceAccessory !== "none") {
		maskEffects(slave);
	}
	if (slave.mouthAccessory !== "none") {
		mouthEffects(slave);
	}
	chastityEffects(slave);
	if (slave.bellyAccessory !== "none") {
		bellyAccessories(slave);
	}
	if (hasAnyLegs(slave)) {
		legAccessories(slave);
	}
	if (slave.vagina >= 0) {
		vaginaAccessories(slave);
	}
	if (slave.buttplug !== "none") {
		analAccessories(slave);
	}

	return r.join(" ");

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function updateAccessories(slave) {
		if (slave.dick === 0) {
			slave.chastityPenis = 0;
			slave.dickAccessory = "none";
		}
		if (!hasAnyLegs(slave)) {
			slave.shoes = "none";
			slave.legAccessory = "none";
		}
		if (slave.vagina === -1) {
			slave.chastityVagina = 0;
			slave.vaginalAccessory = "none";
			slave.vaginalAttachment = "none";
		} else {
			if (dildoWidth(slave) === 0) {
				slave.vaginalAttachment = "none";
			}
		}
		if (slave.buttplug === "none") {
			slave.buttplugAttachment = "none";
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function chainMakesMasochist(slave) {
		if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 0) {
			r.push(`${His} chains pinch and constrict ${him} whenever ${he}'s used. ${He} 似乎能从这种不适中获得快感; ${he}'s a <span class="lightcoral">natural masochist.</span>`);
			slave.fetishKnown = 1;
		} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
			if (fetishChangeChance(slave) > jsRandom(0, 100)) {
				r.push(`${His}的锁链每当${he}被使用时都会夹紧并勒紧${him}。${He}学会尽管不适仍会高潮，随后<span class="lightcoral">因这种不适而高潮。</span>`);
				fetishChange(slave, Fetish.MASOCHIST, 10);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function harshMakesMasochist(slave) {
		if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 0) {
			r.push(`${His} outfit pinches and constricts ${him} whenever ${he}'s used. ${He} 似乎能从这种不适中获得快感; ${he}'s a <span class="lightcoral">natural masochist.</span>`);
			slave.fetishKnown = 1;
		} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
			if (fetishChangeChance(slave) > jsRandom(0, 100)) {
				r.push(`${His}的服装每当${he}被使用时都会夹紧并勒紧${him}。${He}学会尽管不适仍会高潮，随后<span class="lightcoral">因这种不适而高潮。</span>`);
				fetishChange(slave, Fetish.MASOCHIST, 10);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function humiliationLikesExposed(slave) {
		if (slave.fetishKnown === 0) {
			r.push(`${He}假装对${his}的极度暴露衣着感到尴尬，但似乎对此很兴奋。<span class="lightcoral">${He}迷恋羞辱。</span>`);
			slave.fetishKnown = 1;
		} else if (slave.fetishStrength > 60) {
			r.push(`${He}假装对${his}极其暴露的衣着感到尴尬，但<span class="hotpink">公开对此性兴奋。</span>`);
			slave.devotion += 2;
		} else {
			r.push(`${He}假装对${his}极其暴露的衣着感到尴尬，但<span class="hotpink">暗地里对此性兴奋。</span>`);
			slave.devotion += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function clothingEffects(slave) {
		if (App.Data.clothes.get(slave.clothes) && getExposure(slave) === 4) {
			if (slave.devotion >= -20) {
				if (slave.fetish === Fetish.HUMILIATION && slave.fetishKnown === 0) {
					r.push(`${He}假装对${his}的裸体感到尴尬，但似乎对此很兴奋。<span class="lightcoral">${He}迷恋羞辱。</span>`);
					slave.fetishKnown = 1;
				} else if (slave.fetish === Fetish.HUMILIATION && slave.fetishStrength > 60) {
					r.push(`${He} 假装对 ${his} 的裸体感到尴尬，但 <span class="hotpink"> 明显对此感到兴奋。</span>`);
					slave.devotion += 2;
				} else if (slave.fetish === Fetish.HUMILIATION) {
					r.push(`${He} 假装对 ${his} 的裸体感到尴尬，但 <span class="hotpink"> 秘密地对此感到兴奋。</span>`);
					slave.devotion += 1;
				} else if (slave.energy > 95) {
					r.push(`${His}的性欲如此强烈，以至于${he} <span class="hotpink">享受赤身裸体并随时待命。</span>`);
					slave.devotion += 1;
				}
			}
		}
		// humiliating clothing effects
		if (slave.fetishKnown === 0 || slave.fetish === Fetish.NONE) {
			if (getExposure(slave) === 3) {
				if (fetishChangeChance(slave) > jsRandom(0, 100)) {
					r.push(`令人惊讶的是，${he} 喜欢上了 ${his} 极其暴露的衣物，并从中获得了明显的快感。<span class="lightcoral">${He} 变成了一个羞辱恋物癖者！</span>`);
					fetishChange(slave, Fetish.HUMILIATION, 10);
				}
			}
		}

		if (App.Data.clothes.get(slave.clothes)) {
			if (App.Data.clothes.get(slave.clothes).harsh) {
				switch (slave.clothes) {
					case "a penitent nuns habit":
						r.push(`肉体的折磨${he}源于缓慢而痛苦地穿着${his}粗布麻衣<span class="hotpink">净化${his}心灵</span>，使其只保留虔诚的、<span class="gold">恐惧的</span>想法。这也<span class="health dec">不健康。</span>`);
						slave.devotion += 2;
						slave.trust -= 2;
						healthDamage(slave, 3);
						if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 0) {
							r.push(`${His} 皮肤擦伤让性爱成了一种痛苦的煎熬。 ${He} 似乎能从疼痛中获得快感; ${he}'s a <span class="lightcoral">natural masochist.</span>`);
							slave.fetishKnown = 1;
						} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
							if (fetishChangeChance(slave) > jsRandom(0, 100)) {
								r.push(`${His}被磨痛的皮肤让性爱成了一种痛苦的前景。${He}学会不顾疼痛地高潮，后来<span class="lightcoral">因为疼痛而高潮。</span>`);
								fetishChange(slave, Fetish.MASOCHIST, 10);
							}
						}
						break;
					case "uncomfortable straps":
						if (slave.devotion >= -20 && slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
							r.push(`${he} 戴着的不舒服的束带不断给 ${him} 带来一阵阵细微的疼痛，<span class="hotpink">撩拨着 ${him}。</span>`);
							slave.devotion += 2;
						} else if (slave.devotion <= 20 && slave.trust >= -50) {
							r.push(`${he} 戴着的不舒服的束带让 ${him} 保持 <span class="hotpink">顺从</span>，并且 <span class="gold">害怕。</span>`);
							slave.devotion += 1;
							slave.trust -= 1;
							if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 0) {
								r.push(`The straps pinch and constrict ${him} whenever ${he}'s used. ${He} 似乎能从这种不适中获得快感; ${he}'s a <span class="lightcoral">natural masochist.</span>`);
								slave.fetishKnown = 1;
							} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
								if (fetishChangeChance(slave) > jsRandom(0, 100)) {
									r.push(`每当使用${he}时，绑带都会夹紧并勒住${him}。${He}学会了不顾这种不适而高潮，随后又<span class="lightcoral">因为这种不适而高潮。</span>`);
									fetishChange(slave, Fetish.MASOCHIST, 10);
								}
							}
						} else {
							if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 0) {
								r.push(`${His} straps pinch and constrict ${him} whenever ${he}'s used. ${He} 似乎能从这种不适中获得快感; ${he}'s a <span class="lightcoral">natural masochist.</span>`);
								slave.fetishKnown = 1;
							} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
								if (fetishChangeChance(slave) > jsRandom(0, 100)) {
									r.push(`每当使用${he}时，${His}绑带都会夹紧并勒住${him}。${He}学会了不顾这种不适而高潮，随后又<span class="lightcoral">因为这种不适而高潮。</span>`);
									fetishChange(slave, Fetish.MASOCHIST, 10);
								}
							}
						}
						break;
					case "chains":
						if (slave.devotion >= -20 && slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
							r.push(`${he}戴着的锁链不断给${him}带来阵阵轻微刺痛，<span class="hotpink">撩拨着${him}。</span>`);
							slave.devotion += 2;
						} else if (slave.devotion <= 20 && slave.trust >= -50) {
							r.push(`${he}戴着的锁链让${him}保持<span class="hotpink">卑顺</span>又<span class="gold">恐惧。</span>`);
							slave.devotion += 1;
							slave.trust -= 1;
							chainMakesMasochist(slave);
						} else {
							chainMakesMasochist(slave);
						}
						break;
					case "restrictive latex":
						if (slave.devotion > 20 && slave.trust >= -50 && slave.fetish === Fetish.SUBMISSIVE) {
							if (slave.fetishKnown === 0) {
								r.push(`The latex ${he}'s wearing limits ${his} 世界听从你的输入与控制。 ${He} 似乎从失去控制中获得了快感; ${he}'s a <span class="lightcoral">total submissive.</span>`);
								slave.fetishKnown = 1;
							} else if (slave.fetishStrength > 60) {
								r.push(`作为一个顺从的${he}，<span class="hotpink">公开享受被禁锢在乳胶中。</span>`);
								slave.devotion += 2;
							} else {
								r.push(`${His} 的顺从倾向有助于${him} <span class="hotpink">享受被禁锢在乳胶中。</span>`);
								slave.devotion += 1;
							}
						} else if (slave.devotion < -20) {
							r.push(`乳胶${he}的穿着将${his}的世界限制为<span class="hotpink">你的输入与控制</span>，以及<span class="gold">对意外疼痛的恐惧</span>。`);
							slave.devotion += 1;
							slave.trust -= 1;
						}
						break;
					case "shibari ropes":
						if (slave.devotion > 20 && slave.trust >= -50 && slave.fetish === Fetish.SUBMISSIVE) {
							if (slave.fetishKnown === 0) {
								r.push(`The ropes ${he}'s wearing restrict ${him} and leave ${him} completely helpless. ${He} 似乎从失去控制中获得了快感; ${he}'s a <span class="lightcoral">natural submissive.</span>`);
								slave.fetishKnown = 1;
							} else if (slave.fetishStrength > 60) {
								r.push(`作为顺从的${he}，<span class="hotpink">公开喜欢把束缚绳当作衣服穿。</span>`);
								slave.devotion += 2;
							} else {
								r.push(`${His}的顺从倾向让${him} <span class="hotpink">乐于把束缚绳当作衣服穿。</span>`);
								slave.devotion += 1;
							}
						} else if (slave.devotion < -20) {
							r.push(`${he} 戴着的绳索无痛地限制 ${him}，使 ${him} <span class="hotpink">容易受到控制</span>，并且 <span class="gold">害怕。</span>`);
							slave.devotion += 1;
							slave.trust -= 1;
						}
						break;
					case "no clothing":
						if (slave.devotion > 20 && slave.trust >= -50 && slave.fetish === Fetish.SUBMISSIVE) {
							if (slave.fetishKnown === 0) {
								r.push(`${His} 完全不着衣物不断提醒着，对⟦0⟧的接触权由你掌控 ${his} 身体，无处可藏。 ${He} 似乎从失去控制中获得了快感; ${he}'s a <span class="lightcoral">total submissive.</span>`);
								slave.fetishKnown = 1;
							} else if (slave.fetishStrength > 60) {
								r.push(`作为顺从的${he}，<span class="hotpink">公开接受你对${his}身体的控制。</span>`);
								slave.devotion += 2;
							} else {
								r.push(`${His} 顺从倾向帮助 ${him} <span class="hotpink">享受被暴露。</span>`);
								slave.devotion += 1;
							}
						} else if (slave.devotion < -20) {
							r.push(`${His}的赤裸无时无刻不在提醒着，<span class="gold">无处可藏</span>，逃不开<span class="hotpink">您的目光</span>，也逃不开${his}的指派。`);
							slave.devotion += 1;
							slave.trust -= 1;
						}
						break;
					default:
						if (slave.devotion >= -20 && slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1) {
							r.push(`${he}穿着的这套服装不断给${him}带来轻微的阵痛，<span class="hotpink">撩拨着${him}。</span>`);
							slave.devotion += 2;
						} else if (slave.devotion <= 20 && slave.trust >= -50) {
							r.push(`${he}穿的这身装束让${him} <span class="hotpink">卑躬屈膝</span>，还<span class="gold">心存畏惧</span>`);
							slave.devotion += 1;
							slave.trust -= 1;
							harshMakesMasochist(slave);
						} else {
							harshMakesMasochist(slave);
						}
				}
			} else { // nice
				switch (slave.clothes) {
					case "an apron":
						if (slave.fetish === Fetish.SUBMISSIVE) {
							if (slave.fetishKnown === 0) {
								r.push(`${He}假装只为身上只穿一条围裙而难为情，但似乎很享受这身打扮招引别人掌控并利用${him}。<span class="lightcoral">${He}天生就是个顺从者。</span>`);
								slave.fetishKnown = 1;
							} else {
								r.push(`${He}假装只为身上只穿一条围裙而难为情，但<span class="hotpink">暗自享受</span>这身打扮招引男人把${him}压弯了腰，并把${him}摆回${his}该在的位置。`);
								slave.devotion += 1;
							}
						} else if (slave.fetish === Fetish.HUMILIATION) {
							humiliationLikesExposed(slave);
						} else if (slave.fetish === Fetish.PREGNANCY && (slave.bellyPreg >= 1500 || slave.bellyImplant >= 1500)) {
							if (slave.fetishKnown === 0) {
								r.push(`${He}假装只为仅有一条围裙遮掩${his}隆起的孕肚而难为情，但似乎乐在其中。<span class="lightcoral">${He}是个恋孕癖。</span>`);
								slave.fetishKnown = 1;
							} else if (slave.fetishStrength > 60) {
								r.push(`${He} <span class="hotpink">公开因${he}只在${his}上套着围裙时那副慈母模样而兴奋</span>`);
								if (slave.bellyPreg > 100) {
									r.push(`increasingly`);
								}
								r.push(`gravid frame.`);
								slave.devotion += 2;
							} else {
								r.push(`${He} <span class="hotpink">私下因${he}只在${his}上套着围裙时那种慈母般的感觉而兴奋</span>`);
								if (slave.bellyPreg > 100) {
									r.push(`increasingly`);
								}
								r.push(`gravid frame.`);
								slave.devotion += 1;
							}
						} else if (slave.devotion <= 20) {
							r.push(`${He} 对${he}穿着的漂亮围裙<span class="mediumorchid">不合时宜地感到自豪</span>，<span class="mediumaquamarine">正在增强${his}的信心。</span>`);
							slave.devotion -= 5;
							slave.trust += 3;
						} else {
							r.push(`${He} 对${he}穿着的漂亮围裙<span class="hotpink">感到自豪</span>，并<span class="mediumaquamarine">充满自信</span>。`);
							slave.devotion += 1;
							slave.trust += 1;
						}
						break;
					case "body oil":
						if (slave.sexualFlaw === SexualFlaw.SHAMEFAST) {
							r.push(`${He} <span class="mediumorchid">羞愧难当</span>，因为${he}除了油之外没有任何东西可以遮盖${his}的身体，也无法从浑身涂满油中获得快感。`);
							slave.devotion -= 3;
						} else if (slave.devotion < -20) {
							r.push(`${He}对给${his}身体涂抹油时那种感官过程感到<span class="mediumorchid">不合时宜地愉悦</span>。`);
							slave.devotion -= 3;
						} else {
							r.push(`${His}的<span class="mediumaquamarine">自信</span>和<span class="hotpink">忠诚</span>因每天早晨给${his}的身体抹油的感官过程而得到强化。`);
							slave.devotion += 1;
							slave.trust += 1;
						}
						break;
					case "slave rags":
						if (slave.sexualFlaw === SexualFlaw.SELFHATING) {
							r.push(`由于${he}作为一个人毫无价值，${he} <span class="devotion inc">乐意</span>穿戴同样一文不值的衣物。`);
							slave.devotion += 2;
						} else if (slave.fetish === Fetish.HUMILIATION) {
							if (slave.fetishKnown === 0) {
								r.push(`${He} 假装为穿着破衣烂衫而难堪，但似乎乐在其中。<span class="fetish gain">${He} 喜欢被羞辱。</span>`);
								slave.fetishKnown = 1;
							} else if (slave.fetishStrength > 60) {
								r.push(`${He}假装对穿着破旧衣物感到尴尬，但<span class="devotion inc">公开对此性兴奋。</span>`);
								slave.devotion += 2;
							} else {
								r.push(`${He}假装对穿着破旧衣物感到尴尬，但<span class="devotion inc">暗地里对此性兴奋。</span>`);
								slave.devotion += 1;
							}
						} else if (slave.devotion < -20) {
							r.push(`被迫只能穿破旧丢弃的烂布，不断提醒着<span class="trust dec">有多么不值钱</span>，${his}的生命就是如此。`);
							slave.trust -= 1;
						}
						break;
					default:
						if (slave.devotion <= 20) {
							if (App.Data.clothes.get(slave.clothes).exposure === 0) {
								r.push(`${He} is <span class="mediumorchid">inappropriately proud</span> of the modest clothes ${he}'s wearing; their decency <span class="mediumaquamarine">rapidly building ${his} confidence.</span>`);
								slave.trust += 7;
							} else if (App.Data.clothes.get(slave.clothes).exposure === 1) {
								r.push(`${He} is <span class="mediumorchid">inappropriately proud</span> of the nice clothes ${he}'s wearing; their relative decency <span class="mediumaquamarine">building ${his} confidence.</span>`);
								slave.trust += 5;
							} else if (App.Data.clothes.get(slave.clothes).exposure <= 3) {
								r.push(`${He}对${he}穿着的漂亮衣服<span class="mediumorchid">过分自豪</span>，<span class="mediumaquamarine">这增强了${his}的自信。</span>`);
								slave.trust += 3;
							}
							slave.devotion -= 5;
						} else if (slave.fetish === Fetish.BOOBS && slave.clothes === "a monokini") {
							if (slave.fetishKnown === 0) {
								r.push(`${He}假装对${his}连体比基尼如何把注意力吸引到${his}的胸部感到尴尬，但<span class="hotpink">似乎对此很兴奋。</span>`);
								slave.devotion += 1;
							} else if (slave.fetishStrength > 60) {
								r.push(`${He} 假装对 ${his} 明显暴露的乳房感到尴尬，但 <span class="hotpink"> 明显对此感到兴奋。</span>`);
								slave.devotion += 2;
							} else {
								r.push(`${He} 假装对 ${his} 明显暴露的乳房感到尴尬，但 <span class="hotpink"> 秘密地对此感到兴奋。</span>`);
								slave.devotion += 1;
							}
						} else if (slave.fetish === Fetish.HUMILIATION && getExposure(slave) === 3) {
							humiliationLikesExposed(slave);
						} else if (slave.dick > 0) {
							/* males have trouble with outfit block */ /* return to with crotch description overhaul */
							switch (slave.clothes) {
								case "attractive lingerie":
								case "attractive lingerie for a pregnant woman":
									r.push(`${He} 对 ${he} 穿着的漂亮内衣感到 <span class="hotpink">proud</span>，但 ${he} 总是不得不调整 ${his} 丁字裤来遮住 ${his} 阴茎。`);
									slave.devotion += 1;
									break;
								case "a string bikini":
								case "a nipple bikini":
									r.push(`${He} 对 ${he} 穿着的淫荡泳装感到 <span class="hotpink">proud</span>，但 ${he} 总是不得不调整 ${his} 系带比基尼泳裤，徒劳地试图遮住 ${his} 阴茎。`);
									slave.devotion += 1;
									break;
								default:
									r.push(`${He} 对 ${he} 穿着的漂亮衣服感到 <span class="hotpink">proud</span> 且 <span class="mediumaquamarine">confident</span>。`);
									slave.devotion += 1;
									slave.trust += 1;
							}
						} else {
							r.push(`${He} 对 ${he} 穿着的漂亮衣服感到 <span class="hotpink">proud</span> 且 <span class="mediumaquamarine">confident</span>。`);
							slave.devotion += 1;
							slave.trust += 1;
						}
				}
			}
		}

		// Chattel Religionist effects
		if (FutureSocieties.isActive('FSChattelReligionist', arcology)) {
			if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
				if (slave.clothes === "a fallen nuns habit" || slave.clothes === "a chattel habit" || slave.clothes === "a succubus outfit") {
					r.push(`${He} 因那身亵渎的服装<span class="hotpink">感到快意</span>，${he}'s 正穿着它，并乐得成为旧世界信仰明显的异端。`);
					slave.devotion += 1;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function collarEffects(slave) {
		if (slave.collar === "preg biometrics") {
			if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 1) {
				if (slave.preg < -1) {
					r.push(`${His} 项圈的显示暴露了关于 ${his} 子宫的各种个人信息，作为一个不孕妊娠癖者，这对 ${him} 而言 <span class="mediumorchid">crippling</span>。`);
					slave.devotion -= 3;
				} else {
					r.push(`${His}的项圈显示屏揭示了关于${his}子宫的各种私人信息，作为一个怀孕恋物癖者，这对${him}来说<span class="hotpink">令人愉悦</span>。`);
					slave.devotion += 1;
				}
			} else if (slave.fetish === Fetish.PREGNANCY && slave.fetishKnown === 0) {
				if (slave.preg < -1) {
					r.push(`${His}的项圈显示屏揭示了关于${his}子宫的各种私人信息，这几乎让${him}<span class="mediumorchid">精神崩溃</span>，把${him}描绘成一个不孕的<span class="lightcoral">怀孕恋物癖者。</span>`);
					slave.devotion -= 3;
				} else {
					r.push(`${His}的项圈显示屏揭示了关于${his}子宫的各种私人信息，<span class="hotpink">奇怪地令人兴奋</span> ${him}。看来${he}有<span class="lightcoral">怀孕恋物癖！</span>`);
					slave.devotion += 1;
				}
				slave.fetishKnown = 1;
			} else if (slave.fetish === Fetish.HUMILIATION && slave.fetishKnown === 1) {
				r.push(`${His}的项圈显示屏揭示了关于${his}子宫的各种私人信息，这完全是一种羞辱，而对${him}来说<span class="hotpink">令人愉悦</span>。`);
				slave.devotion += 1;
			} else if (slave.fetish === Fetish.HUMILIATION && slave.fetishKnown === 0) {
				r.push(`${His}的项圈显示屏揭示了关于${his}子宫的各种私人信息，这完全令人羞辱，却让${him}感到<span class="hotpink">莫名的愉悦</span>。${He}似乎有<span class="lightcoral">羞辱癖</span>！`);
				slave.devotion += 1;
				slave.fetishKnown = 1;
			} else if (slave.devotion < -20) {
				r.push(`${His}的项圈显示屏揭示了关于${his}生育能力的各种私人信息，使${him} <span class="mediumorchid">充满厌恶</span>，因为你把${his}子宫几乎视作财产，同时也<span class="gold">害怕</span>它将会`);
				if (slave.pregKnown === 1) {
					r.push(`一旦 ${his} 的孕期结束，就会立刻怀上一个不受欢迎的孩子。`);
				} else {
					r.push(`很快就会怀上不想要的孩子而腹部隆起。`);
				}
				slave.devotion -= 2;
				slave.trust -= 2;
			} else if (slave.devotion <= 20) {
				r.push(`${His}的项圈显示屏揭示了关于${his}子宫的各种私人信息，完全<span class="hotpink">贬低${him}</span>，并让${him} <span class="gold">害怕</span> ${his}新生命。`);
				slave.devotion += 1;
				slave.trust -= 2;
			} else if (slave.devotion > 20) {
				r.push(`${His}的项圈显示屏揭示了关于${his}子宫的各种私人信息，让${him} <span class="hotpink">充满自豪</span>，因为你认为${his}子宫值得关注。`);
				slave.devotion += 1;
			}
		} else if (slave.devotion <= 20) {
			if (slave.collar === "tight steel" || slave.collar === "cruel retirement counter") {
				r.push(`${he} 戴着的紧勒的金属项圈<span class="gold">提醒 ${him} 要害怕</span>，每当 ${he} 呼吸时。`);
				slave.trust -= 1;
			} else if (slave.collar === "uncomfortable leather" || slave.collar === "neck corset") {
				r.push(`${he} 戴着的不舒服的皮革项圈<span class="gold">提醒 ${him} 要害怕</span>，每当 ${he} 转动 ${his} 的头时。`);
				slave.trust -= 1;
			} else if (slave.collar === "shock punishment") {
				r.push(`${he} 戴着的电击项圈使 ${his} 频繁而应得的惩罚<span class="gold">立即、无法逃避，</span>并且<span class="mediumorchid">可怕。</span>`);
				slave.devotion -= 2;
				slave.trust -= 5;
				if (slave.devotion < -20 && slave.behavioralFlaw !== BehavioralFlaw.ODD) {
					r.push(`由于 ${he} 叛逆的 ${his} 生活几乎就是持续不断的电击折磨，${His} 的抵抗<span class="hotpink">被痛苦消磨殆尽</span>，并且 ${he} 已经被<span class="gold">彻底吓服，</span>但 ${he} 已经<span class="red">在情感上受到伤害</span>，因这段经历而到了这样的程度：进一步的电击折磨不太可能再对 ${him} 产生同样大的影响。`);
					slave.devotion += 10;
					slave.trust -= 10;
					slave.behavioralFlaw = BehavioralFlaw.ODD;
				}
			} else if (["dog collar", "狗项圈和一条皮带"].includes(slave.collar)) {
				r.push(`${He}戴的狗项圈<span class="mediumorchid">非人化</span>${him}，并让${him}<span class="gold">害怕</span>你其实没把${him}当人看。`);
				if (slave.collar === "狗项圈和一条皮带") {
					r.push(`从项圈上垂下的松散项圈妨碍了 ${him} 的日常任务。`);
				}
				slave.devotion -= 3;
				slave.trust -= 3;
			} else {
				r.push(`${He}对${he}戴着的漂亮项圈<span class="mediumorchid">过分自豪</span>，并且<span class="mediumaquamarine">自信满满</span>。`);
				slave.devotion -= 5;
				slave.trust += 3;
			}
		} else {
			if (slave.collar === "heavy gold" || slave.collar === "ancient Egyptian") {
				r.push(`${He}以<span class="mediumaquamarine">自信的姿态承受着${his}沉重金项圈的负担。</span>`);
				slave.trust += 1;
			} else if (slave.collar === "bowtie" || slave.collar === "neck tie") {
				r.push(`${he}戴的${slave.collar}和衬衫领让${him}充满<span class="mediumaquamarine">自信</span>，因为尽管它们遮住了可用于束缚${him}的更传统的奴隶项圈，但看上去并不像。`);
				slave.trust += 1;
			} else if (["nice retirement counter", "pretty jewelry", "satin choker", "silk ribbon", "stylish leather"].includes(slave.collar)) {
				r.push(`${he}戴着的可爱项圈让${him}充满<span class="mediumaquamarine">自信。</span>`);
				slave.trust += 1;
			} else if (slave.collar === "leather with cowbell") {
				if (slave.fetish === Fetish.BOOBS && slave.fetishStrength > 95) {
					r.push(`${He}<span class="hotpink">喜欢</span>${his}的奶牛项圈鼓励所有人去操${his}的乳房。`);
					slave.devotion += 1;
				} else if (slave.fetish === Fetish.BOOBS || slave.energy > 95) {
					r.push(`${He} <span class="hotpink">喜欢</span>${his}的奶牛项圈能鼓励所有人触摸${his}的乳房。`);
					slave.devotion += 1;
				}
			} else if (["dog collar", "狗项圈和一条皮带"].includes(slave.collar)) {
				if (slave.fetish === Fetish.SUBMISSIVE) {
					if (slave.fetishStrength > 95) {
						r.push(`${He} <span class="hotpink">loves</span> the dog collar ${he} is wearing; it encourages ${him} to be the best pet for you.`);
					} else {
						r.push(`${He} <span class="hotpink">likes</span> the dog collar ${he} is wearing; it encourages ${him} to be a good pet for you.`);
					}
					slave.devotion += 3;
				} else {
					r.push(`${he}戴着的狗项圈让${him} <span class="hotpink">温顺</span>。`);
					slave.devotion += 1;
				}
				if (slave.collar === "狗项圈和一条皮带") {
					if (slave.fetish === Fetish.HUMILIATION) {
						r.push(`${He}知道系在上面的牵引绳意味着你随时可以带${him}到外面散步，而${he}几乎无法掩饰${his}<span class="hotpink">兴奋</span>。`);
						slave.devotion += 1;
					} else {
						r.push(`系在它上面的项圈有时会碍事，但 ${he} 仍然忍受着。`);
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function maskEffects(slave) {
		if (slave.devotion <= 20) {
			if (slave.faceAccessory === "porcelain mask") {
				r.push(`${he}戴着的美丽瓷面具正慢慢侵蚀${his}的身份，迫使${him}<span class="hotpink">服从</span>你的意志。${He} <span class="gold">质疑</span>${he}是谁。`);
				slave.devotion++;
				slave.trust -= 2;
			} else if (slave.faceAccessory === "cat ears") {
				r.push(`${he}戴着的可爱猫耳正慢慢消磨${his}的尊严，迫使${him}<span class="hotpink">服从</span>你的意志。${He} <span class="gold">感觉</span>越来越像一个性对象。`);
				slave.devotion++;
				slave.trust -= 2;
			}
		} else {
			if (slave.faceAccessory === "porcelain mask") {
				if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 95) {
					r.push(`${He} <span class="hotpink">喜爱</span>${his}的面具如何让${him}对你而言足够美丽。`);
					slave.devotion += 1;
				} else if (slave.fetish === Fetish.SUBMISSIVE || slave.energy > 95) {
					r.push(`${He} <span class="hotpink">喜欢</span>${his}的面具如何让${him}对你而言足够美丽。`);
					slave.devotion += 1;
				}
			} else if (slave.faceAccessory === "cat ears") {
				if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 95) {
					r.push(`${He} <span class="hotpink">喜爱</span>${his}的猫耳如何让${him}对你而言格外可爱。`);
					slave.devotion += 1;
				} else if (slave.fetish === Fetish.SUBMISSIVE || slave.energy > 95) {
					r.push(`${He} <span class="hotpink">喜欢</span>${his}的猫耳如何让${him}对你而言格外可爱。`);
					slave.devotion += 1;
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function mouthEffects(slave) {
		if (slave.devotion <= 20) {
			if (slave.mouthAccessory === "dildo gag") {
				r.push(`${he}戴着的假阳具口塞<span class="gold">提醒着${him}要害怕</span>，每一次${he}都必须小心地通过${his}鼻子呼吸。`);
				slave.trust -= 1;
			} else if (slave.mouthAccessory === "ball gag") {
				r.push(`${he}戴着的球形口塞使${his}的嘴被塞满；由于${he}无法出声，这迫使${him}<span class="hotpink">服从</span>你的意志。每有一句被压抑的话，${He}<span class="gold">就</span>为${his}的安全感到害怕。`);
				slave.devotion++;
				slave.trust -= 2;
			} else if (slave.mouthAccessory === "ring gag") {
				r.push(`${he}戴着的环形口塞使${his}的嘴被撑大并流着口水。由于${he}无法清楚说话，这迫使${him}<span class="hotpink">服从</span>你的意志。每有一句被压抑的话，${He}<span class="gold">就</span>为${his}的安全感到害怕。`);
				slave.devotion++;
				slave.trust -= 2;
			} else if (slave.mouthAccessory === "bit gag") {
				r.push(`${he}戴着的不舒服的马衔口塞使${his}的嘴被固定住；由于${he}无法出声，这迫使${him}<span class="hotpink">服从</span>你的意志。每有一句被压抑的话，${He}<span class="gold">就</span>为${his}的安全感到害怕。`);
				slave.devotion++;
				slave.trust -= 2;
			} else if (slave.mouthAccessory === "massive dildo gag") {
				r.push(`${he}戴着的巨大假阳具口塞<span class="gold">吓坏了${him}</span>，${he}很快就要吞下同样尺寸的鸡巴。${He}能感觉到${his}的喉咙被那根巨大的假阳具撑开，<span class="mediumorchid">因为你</span>这样折磨${him}而心怀怨恨。`);
				slave.devotion -= 1;
				slave.trust -= 2;
			}
		} else {
			if (slave.mouthAccessory === "ball gag" || slave.mouthAccessory === "bit gag" || slave.mouthAccessory === "ring gag") {
				if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishStrength > 95) {
					r.push(`${He} <span class="hotpink">热爱</span> ${his}口塞迫使${him}保持沉默的样子。`);
					slave.devotion += 1;
				} else if (slave.fetish === Fetish.SUBMISSIVE || slave.energy > 95) {
					r.push(`${He} <span class="hotpink">喜欢</span> ${his}口塞迫使${him}保持沉默的样子。`);
					slave.devotion += 1;
				}
			}
		}
		if (slave.mouthAccessory === "dildo gag") {
			if (slave.skill.oral <= 10) {
				r.push(`被dildo堵住嘴的${he}，不得不越来越擅长吞咽东西到${his}喉咙里。`);
				r.push(slaveSkillIncrease('oral', slave, 5));
			}
		}
		if (slave.mouthAccessory === "massive dildo gag") {
			if (slave.skill.oral < 75) {
				r.push(`被如此巨大的 dildo 填满喉咙，${he}只能不断练习，让自己更擅长接受巨大的东西被塞进${his}的喉咙。`);
				r.push(slaveSkillIncrease('oral', slave, 5));
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function chastityEffects(slave) {
		if (slave.chastityVagina) {
			if (slave.devotion > 20) {
				if (slave.vagina === 0) {
					if (slave.fetish === Fetish.BUTTSLUT && slave.fetishStrength > 60 && canDoAnal(slave)) {
						if (slave.fetishKnown === 1) {
							r.push(`${He}真是个肛交荡妇，${he}<span class="hotpink">反常地自豪</span>于那条遮住${his}被冷落小穴的贞操带。`);
							slave.devotion += 1;
						} else {
							r.push(`${He} <span class="hotpink">似乎并不在意</span> ${his}的阴茎闲置着。`);
							slave.devotion += 1;
						}
					} else {
						r.push(`${He} <span class="mediumaquamarine">相信</span>，你使用${he}佩戴的贞操带是为了把${his}的童贞留给特别的人。`);
						slave.trust += 1;
					}
				} else {
					if (slave.energy > 60) {
						if (slave.fetish === Fetish.BUTTSLUT && slave.fetishStrength > 60 && canDoAnal(slave)) {
							if (slave.fetishKnown === 1) {
								r.push(`${He}是个如此下作的贱货，以至于${he}根本不在乎是否要禁止${his}的阴道`);
							} else {
								r.push(`${He}似乎喜欢${his}的贞操装置把所有鸡巴都导向${his}的后穴。`);
								slave.devotion += 1;
							}
						} else if (slave.energy > 95 && canDoAnal(slave)) {
							r.push(`${He} 是如此的淫荡，以至于让 ${his} 的肛门同时充当 ${his} 的阴道并不让 ${him} 感到困扰。`);
						} else {
							r.push(`${He} 有健康的性取向，并且怀念阴道性交，<span class="libido dec">使 ${his} 的性欲略微降低。</span>`);
							slave.energy -= 1;
						}
					}
				}
			}
		}
		if (slave.chastityPenis) {
			if (slave.devotion >= -20) {
				if (slave.energy > 40) {
					if (slave.hormoneBalance < 100) {
						if (slave.fetish === Fetish.BUTTSLUT && slave.fetishStrength > 60 && canDoAnal(slave)) {
							if (slave.fetishKnown === 1) {
								r.push(`${He}的屁股这么贱，以至于即使${he}的阴茎被锁在贞操笼里保持柔软且无法触碰，${his}也能顺利达到高潮。`);
							} else {
								r.push(`${He} 似乎没有${his}的鸡巴也照样爽得很。`);
							}
						} else if (slave.energy > 95) {
							r.push(`${His} 的性欲如此亢奋，以至于 ${he} 即使戴着贞洁锁，也经常能达到高潮`);
							if (slave.balls === 0 || slave.ballType === "sterile") {
								r.push(`阻止${him}或任何人触碰${his}柔软的阴茎；`);
							} else {
								r.push(`让${his}的阴茎保持柔软且未被触碰；`);
							}
							r.push(`几乎总在滴出一股前列腺液。`);
						} else if (slave.fetish === Fetish.MASOCHIST && slave.fetishStrength > 60 && canAchieveErection(slave)) {
							if (slave.fetishKnown === 1) {
								r.push(`${He}是个如此严重的受虐狂，甚至在${his}的贞操笼里半勃起时的疼痛都会让${him}更加兴奋，<span class="libido inc">略微提升${his}的性欲。</span>`);
								slave.energy++;
							} else {
								r.push(`${His}的贞操笼总是紧紧地勒在${his}半硬的阴茎上，痛苦不堪；这对${him}来说似乎很兴奋，结果只会让它更疼。`);
								slave.energy++;
							}
						} else if (slave.sexualFlaw === SexualFlaw.NEGLECT) {
							r.push(`${His} 柔软、受束缚的阴茎对 ${him} 来说无关紧要。${He} 在性爱中不需要释放。`);
						} else if (slave.balls > 0 && slave.ballType === "sterile") {
							r.push(`尽管${he}是个有着无用睾丸的软弱婊子，但${his}的鸡巴被贞操笼保护免受一切刺激，这多少降低了${his}对性交的享受，<span class="libido dec">略微降低${his}的性欲。</span>`);
							slave.energy -= 1;
						} else if (slave.balls === 0) {
							r.push(`尽管${he}是个没有蛋蛋的软弱婊子，但${his}的鸡巴被贞操笼保护免受一切刺激，这多少降低了${his}对性交的享受，<span class="libido dec">略微降低${his}的性欲。</span>`);
							slave.energy -= 1;
						} else {
							r.push(`${He} 有着健康的性欲，但 ${his} 贞操笼会让勃起变得非常不适，以此对其加以惩罚。${He} 往往宁可得不到释放，也不愿强行勃起，<span class="libido dec">从而降低了 ${his} 的性欲。</span>`);
							slave.energy -= 2;
							if (slave.devotion > 95) {
								r.push(`${He}对你如此忠诚，以至于${he}不会让这件事影响${his}对你的看法。`);
							} else {
								r.push(`在这一切不适之下，${He}的<span class="mediumorchid">有些怨恨</span>，并且<span class="gold">信任感大大降低</span>。`);
								slave.devotion -= 1;
								slave.trust -= 1;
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
	function bellyAccessories(slave) {
		if (slave.bellyAccessory === "an extreme corset") {
			if (slave.inflation > 0) {
				r.push(`${his}束身衣<span class="change negative">的压力使${him}无法继续往${his}胃里${slave.inflationType}填东西。</span>`);
				deflate(slave);
			}
			if (slave.belly >= 100000) {
				r.push(`${His}紧绷的束腰终于向${his}巨大的肚子屈服并崩开，解放了${his}的腹部。`);
				slave.bellyAccessory = "none";
			} else if (slave.bellyPreg >= 1500) {
				r.push(`紧身束腰<span class="orange">已导致${him}流产，</span>这<span class="health dec">损害了${his}的健康。</span>`);
				healthDamage(slave, 20);
				slave.preg = 0;
				if (rulesDemandContraceptives(slave, V.defaultRules)) {
					slave.contraceptives = 1;
				}
				TerminatePregnancy(slave);
				actX(slave, "miscarriages");
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion < -50) {
						r.push(`${He} <span class="mediumorchid">充满狂暴、吞噬一切的仇恨</span>和<span class="gold">恐惧。</span>尽管${he}知道${his}孩子注定要被送进奴隶孤儿院，但${he}似乎仍很在乎这个孩子，并把你看作杀害它的凶手。`);
						slave.devotion -= 25;
						slave.trust -= 25;
					} else if (slave.devotion < -20) {
						r.push(`${He} <span class="mediumorchid">被绝望而无法慰藉的悲痛</span>和<span class="gold">恐惧所折磨。</span>尽管${he}知道${his}孩子注定要被送进奴隶孤儿院，但${he}似乎仍很在乎这个孩子。`);
						slave.devotion -= 10;
						slave.trust -= 20;
					} else if (slave.devotion <= 20) {
						r.push(`${He} <span class="mediumorchid">被长久的悲伤</span>和<span class="gold">恐惧所吞噬。</span>尽管${he}知道${his}孩子注定要被送进奴隶孤儿院，但${he}似乎仍很在乎这个孩子。`);
						slave.devotion -= 5;
						slave.trust -= 5;
					} else if (slave.devotion <= 50) {
						r.push(`${He} 麻木地顺从。${He} 已被彻底驯服成奴隶，以至于连这种事也既不令人意外，也不令人动容。`);
					} else {
						r.push(`${He}对这一严峻的事态感到<span class="hotpink">高兴，</span>因为${he}如此顺从你的意愿。${He}还期待${he}现在能更好地做爱。`);
						slave.devotion += 4;
					}
				}
				if (slave.abortionTat > -1) {
					slave.abortionTat++;
					r.push(`孩子身上的临时纹身已被替换成了 ${his} ${ordinalSuffix(slave.abortionTat)} 划掉的婴儿图案。`);
					cashX(forceNeg(V.modCost), "slaveMod", slave);
				}
			} else {
				if (slave.waist <= -95) {
					r.push(`${His} 的腰细得离谱，以至于${his}的极端束腰不再对${him}产生进一步影响。`);
				} else {
					r.push(`<span class="lime">极端束腰使${his}的腰围变细。</span>`);
					slave.waist = Math.clamp(slave.waist - 5, -95, 100);
					if (slave.waist >= -40) {
						r.push(`它紧得<span class="health dec">不健康。</span>`);
						healthDamage(slave, 5);
						if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
							if (slave.devotion < -20) {
								r.push(`${He} <span class="hotpink">几乎连思考的气力都没有，</span>尽管${he}还有足够的力气去<span class="gold">恐惧。</span>`);
								slave.devotion += 2;
								slave.trust -= 2;
							}
							if (slave.fetish === Fetish.MASOCHIST) {
								r.push(`性交时，每一次呼吸都痛苦不堪。`);
								if (slave.fetishKnown === 0) {
									r.push(`尽管如此，${he}似乎能从疼痛中获得快感；${he}是个<span class="lightcoral">天生的受虐狂。</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`它只会增加${his}的快感，令${his}<span class="hotpink">的享受大增。</span>`);
									slave.devotion += 1;
									if (slave.fetishStrength <= 95) {
										r.push(`这种持续的痛苦 <span class="lightcoral">加深了 ${his} 的受虐倾向。</span>`);
										slave.fetishStrength += 2;
									}
								}
							} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
								if (fetishChangeChance(slave) > jsRandom(0, 100)) {
									r.push(`性爱过程中，每一次呼吸都痛苦不堪。${He}学会了顶着疼痛高潮，然后<span class="lightcoral">因为疼痛而高潮。</span>`);
									fetishChange(slave, Fetish.MASOCHIST, 10);
								}
							}
						}
					}
				}
			}
		} else if (slave.bellyAccessory === "a corset") {
			if (slave.inflation > 0) {
				r.push(`${his}束身衣<span class="change negative">的压力使${him}无法继续往${his}胃里${slave.inflationType}填东西。</span>`);
				deflate(slave);
			}
			if (slave.bellyPreg >= 1500) {
				r.push(`${His}的束腰让${his}日渐隆起的肚子舒适地凸出来，既不会危及${his}的孕期，也不对${his}的腰部产生任何作用。`);
			} else if (slave.belly >= 1500) {
				r.push(`${His} 紧身胸衣让 ${his} 圆润的腹部舒适地凸出，但不会对 ${his} 的腰部产生任何影响。`);
			} else {
				if (slave.waist <= -45) {
					r.push(`${His} 的腰细得连${his}的束腰都起不了作用。`);
				} else {
					r.push(`<span class="lime">束腰使${his}的腰变细。</span>`);
					slave.waist = Math.clamp(slave.waist - 3, -45, 100);
				}
			}
		} else if (slave.bellyAccessory === "a support band") {
			if (slave.belly > 10000) {
				r.push(`${His} 孕期托腹带减轻了 ${his} 后背的一些重量，但除此之外作用不大。`);
			}
		} else if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
			if (slave.weight > 130) {
				r.push(`${He}很难把${his}的假肚子绑在${his}巨大的肚子上，只能将其取下以免造成损伤。`);
				slave.bellyAccessory = "none";
			} else {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.sexualFlaw === SexualFlaw.BREEDER) {
						r.push(`${He} <span class="mediumorchid">憎恨</span>被迫假装怀孕而不是真正怀孕。`);
						slave.devotion -= 5;
					} else if (slave.devotion <= 20 && slave.trust >= -50 && slave.fetish === Fetish.PREGNANCY) {
						if (slave.fetishStrength > 60) {
							r.push(`作为怀孕恋物癖者，${he} <span class="hotpink">公开享受</span>戴着${his}的假肚子到处走动。`);
							slave.devotion += 2;
						} else {
							r.push(`${His} 对怀孕的兴趣有助于 ${him} <span class="hotpink">享受</span> 戴着假肚子。`);
							slave.devotion += 1;
						}
					} else if (slave.fetish === Fetish.PREGNANCY && slave.devotion > 50) {
						r.push(`${He}带着${his}假肚子，<span class="hotpink">自豪不已，</span>盼望着你给${him}一个${his}自己的孩子的那一天。`);
						slave.devotion += 1;
					} else if (slave.fetish === Fetish.PREGNANCY && slave.pregKnown === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) {
						r.push(`${he}戴着的假肚子<span class="mediumorchid">提醒着${him}</span>，${he}并没有怀上孩子。`);
						slave.devotion -= 1;
					} else if (slave.vagina === 0 && isFertile(slave, true) && !FutureSocieties.isActive('FSRepopulationFocus', arcology) && slave.devotion <= 20) {
						r.push(`戴着假肚子的 ${he} <span class="gold">担心</span> ${him} 你很快就会让 ${him} 怀上真正的孩子。`);
						slave.trust -= 1;
					}
					if (slave.bellyAccessory === "一个巨大的共情孕肚" && slave.fetish !== Fetish.PREGNANCY) {
						if (slave.devotion > 50) {
							r.push(`${His}双胞胎足月的大肚子沉重而笨拙，但${he}为你<span class="hotpink">自豪地</span>挺着它。`);
							slave.devotion += 1;
						} else {
							r.push(`${His}怀着足月双胞胎的肚子沉重而笨拙，${he} <span class="mediumorchid">厌恶</span>被迫挺着它。`);
							slave.devotion -= 1;
						}
					}
					if (slave.fetish === Fetish.PREGNANCY && slave.fetishStrength <= 95) {
						if (jsRandom(1, 100) >= 20) {
							r.push(`假装怀孕<span class="lightcoral">加深了${his}对怀孕的兴趣。</span>`);
							slave.fetishStrength += 4;
						} else if (slave.fetishStrength <= 40) {
							r.push(`这一周一直挺着假孕肚，让 ${him} 明白 ${he} <span class="coral">并不像 ${he} 以为的那样喜欢怀孕。</span>`);
							fetishChange(slave, Fetish.NONE, 10);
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
	function legAccessories(slave) {
		if (slave.shoes === "heels") {
			if (hasAnyNaturalLegs(slave)) {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion < -20) {
						r.push(`${He}<span class="mediumorchid">对被迫</span>穿高跟鞋感到不满。`);
						slave.devotion -= 2;
					}
				}
			} else {
				r.push(`${His} P-Limb`);
				if (hasBothLegs(slave)) {
					r.push(`legs work`);
				} else {
					r.push(`leg works`);
				}
				r.push(`穿高跟鞋也一样好，如同`);
				if (hasBothLegs(slave)) {
					r.push(`they do`);
				} else {
					r.push(`it does`);
				}
				r.push(`out of them.`);
			}
		} else if (slave.shoes === "boots") {
			if (hasAnyNaturalLegs(slave)) {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion < -20) {
						r.push(`${He} <span class="mediumorchid">厌恶被迫</span>穿高跟靴子。`);
						slave.devotion -= 2;
					}
				}
			} else {
				r.push(`${His} P-Limb`);
				if (hasBothLegs(slave)) {
					r.push(`legs work`);
				} else {
					r.push(`leg works`);
				}
				r.push(`穿靴子也一样好，如同`);
				if (hasBothLegs(slave)) {
					r.push(`they do`);
				} else {
					r.push(`it does`);
				}
				r.push(`out of them.`);
			}
		} else if (slave.shoes === "platform heels") {
			if (hasAnyNaturalLegs(slave)) {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion < -20) {
						r.push(`${He}<span class="mediumorchid">对被迫</span>穿厚底高跟鞋感到不满。`);
						slave.devotion -= 2;
					}
				}
			} else {
				r.push(`${His} P-Limb`);
				if (hasBothLegs(slave)) {
					r.push(`legs work`);
				} else {
					r.push(`leg works`);
				}
				r.push(`穿厚底鞋也一样好，如同`);
				if (hasBothLegs(slave)) {
					r.push(`they do`);
				} else {
					r.push(`it does`);
				}
				r.push(`out of them.`);
			}
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN && canWalk(slave) && slave.height < 160 && slave.devotion <= 20) {
				r.push(`${his}超高跟鞋带来的巨幅身高提升<span class="trust inc">增强了${his}的信心。</span>`);
				slave.trust++;
			}
		} else if (slave.shoes === "extreme heels") {
			if (hasAnyNaturalLegs(slave)) {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion < -20) {
						r.push(`${He} <span class="mediumorchid">讨厌被迫</span>穿 <span class="gold">痛苦不堪</span> 的高跟鞋。`);
						slave.devotion -= 2;
						slave.trust -= 2;
					} else if (slave.fetish === Fetish.MASOCHIST) {
						r.push(`穿着 ${his} 的超高跟鞋很难走路，但 ${he}`);
						if (slave.fetishKnown === 0) {
							r.push(`似乎享受每一步的痛苦；${he} 是个 <span class="lightcoral">天生的受虐狂。</span>`);
							slave.fetishKnown = 1;
						} else {
							r.push(`<span class="hotpink">感激</span> ${he} 所能迈出的每一个痛苦步伐。`);
							slave.devotion += 1;
						}
					} else {
						r.push(`${He} 一直 <span class="hotpink">小心谨慎</span> 且 <span class="gold">提心吊胆</span>，因为穿 ${his} 超高跟鞋走路很困难。`);
						slave.devotion += 1;
						slave.trust -= 1;
					}
					r.push(`它们的位置太高了，以至于有点<span class="health dec">不健康</span>`);
					if (hasBothLegs(slave)) {
						r.push(`${his} 双腿。`);
					} else {
						r.push(`${him}.`);
					}
					healthDamage(slave, 2);
				}
			} else {
				r.push(`${His} P-Limb`);
				if (hasBothLegs(slave)) {
					r.push(`legs work`);
				} else {
					r.push(`leg works`);
				}
				r.push(`穿超高跟鞋也一样自如，如同`);
				if (hasBothLegs(slave)) {
					r.push(`they do`);
				} else {
					r.push(`it does`);
				}
				r.push(`out of them.`);
			}
		} else if (slave.shoes === "extreme platform heels") {
			if (hasAnyNaturalLegs(slave)) {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.devotion < -20) {
						r.push(`${He} <span class="mediumorchid">对被迫</span>同时穿着<span class="gold">令人痛苦</span>的高跟鞋，并且还要踩在如此不稳固的高台上感到怨恨。`);
						slave.devotion -= 2;
						slave.trust -= 2;
					} else if (slave.fetish === Fetish.MASOCHIST) {
						r.push(`穿着 ${his} 的超高跟鞋很难走路，但 ${he}`);
						if (slave.fetishKnown === 0) {
							r.push(`似乎享受每一步的痛苦；${he} 是个 <span class="lightcoral">天生的受虐狂。</span>`);
							slave.fetishKnown = 1;
						} else {
							r.push(`<span class="hotpink">感激</span> ${he} 所能迈出的每一个痛苦步伐。`);
							slave.devotion += 1;
						}
					} else {
						r.push(`${He} 因穿着${his}极高的厚底高跟鞋行走困难，而一直<span class="hotpink">保持警觉</span>并<span class="gold">心怀恐惧</span>。`);
						slave.devotion += 1;
						slave.trust -= 1;
					}
					r.push(`它们的位置太高了，以至于有点<span class="health dec">不健康</span>`);
					if (hasBothLegs(slave)) {
						r.push(`${his} 双腿。`);
					} else {
						r.push(`${him}.`);
					}
					healthDamage(slave, 2);
				}
			} else {
				r.push(`${His} P-Limb`);
				if (hasBothLegs(slave)) {
					r.push(`legs work`);
				} else {
					r.push(`leg works`);
				}
				r.push(`穿高得吓人的厚底鞋也一样自如，如同`);
				if (hasBothLegs(slave)) {
					r.push(`they do`);
				} else {
					r.push(`it does`);
				}
				r.push(`从它们里面出来。如果说有什么不同，它们实际上可能更稳定。`);
			}
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN && canStand(slave) && slave.height < 160 && slave.devotion.isBetween(-19, 21)) {
				r.push(`${his}这荒唐的鞋履带来的身高暴增<span class="trust inc">让${him}站姿自信，</span>尽管${he}其实害怕迈出一步。`);
				slave.trust += 2;
			}
		} else if (slave.shoes === "pumps") {
			if (slave.heels === 1 && canStand(slave) && slave.fetish !== Fetish.MINDBROKEN) {
				r.push(`虽然${he}穿着${his}的高跟鞋勉强能站住，但${he}穿着它们连一步都走不了。`);
			}
		} else if (slave.shoes === "platform shoes") {
			if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN && canWalk(slave) && slave.height < 160 && slave.devotion <= 20) {
				r.push(`${his}的厚底鞋增加的高度让矮小的${girl} <span class="trust inc">信心大增。</span>`);
				slave.trust++;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function vaginaAccessories(slave) {
		const dildo = App.Data.vaginalAccessory.get(slave.vaginalAccessory) || V.customItem.vaginalAccessory.get(slave.vaginalAccessory);
		if (slave.vaginalAccessory !== "none") {
			if (dildo.width === 0) {
				r.push(`一直穿着 ${slave.vaginalAccessory}`);
				if (slave.devotion < 20) {
					r.push(`让 ${him} 习惯于性奴役，并且 <span class="hotpink"> 提高 ${his} 的顺从度。</span>`);
					slave.devotion += 2;
				} else {
					r.push(`提醒${him}${his}自己的本分，并<span class="hotpink">加深${his}对你的忠诚。</span>`);
					slave.devotion++;
				}
			} else if (dildo.width === 1) {
				if (slave.vagina < 1 && jsRandom(1, 100) > 50) {
					r.push(`持续在 ${his} 处女阴部佩戴假阴茎，使 <span class="lime"> 逐渐习惯被插入。</span>`);
					slave.vagina += 1;
				} else {
					r.push(`${His} 的阴道很容易容纳 ${he} 所需佩戴的 dildo。`);
				}
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.sexualFlaw === SexualFlaw.HATESPEN && jsRandom(1, 100) > 50) {
						r.push(`这个习惯<span class="green">减少了${his}对让${his}的阴道被填满的厌恶。</span>`);
						slave.sexualFlaw = SexualFlaw.NONE;
					}
				}
				if (dildo.length > 1) {
					if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
						r.push(`能够长时间持有这种大阴茎是<span class="hotpink">对于张扬尺寸女王的骄傲点。</span>`);
						slave.devotion += 2;
					} else {
						r.push(`它刺入${his}的子宫颈，给${him}带来极大的不适，使${him}稍微<span class="gold">不那么信任</span>你。`);
						slave.trust -= 1;
					}
				}
			} else if (dildo.width === 2) {
				if (slave.vagina < 3) {
					if (V.seeStretching === 1 && jsRandom(1, 4) === 1) {
						r.push(`持续在 ${his} 阴道 <span class="lime"> 戴着一个大阴茎假体，使其被拉伸。</span>`);
						slave.vagina += 1;
					} else {
						r.push(`大型假阴茎 ${he} 需要佩戴的尺寸对 ${his} 的阴道来说是个挑战，但阴茎具有韧性，所以 ${hers} 并未受到严重的影响。`);
					}
				} else {
					r.push(`${His} 的阴道容纳了 ${he} 所需佩戴的大 dildo。`);
				}
				if (slave.fuckdoll === 0) {
					if (slave.fetish !== Fetish.MINDBROKEN) {
						if (slave.vagina < 2) {
							if (dildo.length === 1) {
								r.push(`巨大的 dildo 插入 ${his} 紧密的阴道`);
								if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
									r.push(`对于爱炫耀的巨物女王来说，这是 <span class="hotpink">引以为傲的事</span>。`);
									slave.devotion += 2;
								} else {
									r.push(`<span class="hotpink">将${him}略微驯服为性奴</span>。`);
									slave.devotion += 1;
								}
								if (slave.vagina === 1) {
									r.push(`它每天都会让${his}紧绷的 cunt 变得酸痛，因此也会让${him}对你少一些<span class="gold">信任</span>。`);
									slave.trust -= 1;
								}
							} else {
								r.push(`${his} 紧密阴道里的大而长的 dildo`);
								if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
									r.push(`对于爱炫耀的巨物女王来说，这是 <span class="hotpink">引以为傲的事</span>。`);
									slave.devotion += 2;
								} else {
									r.push(`<span class="hotpink">让${him}略微屈服于性奴役</span>。它也刺入${his}的子宫颈，给${him}带来极大的不适，并使${him}稍微<span class="gold">不那么信任</span>你。`);
									slave.devotion += 1;
									slave.trust -= 1;
								}
								if (slave.vagina === 1) {
									r.push(`它每天都会让${his}紧绷的 cunt 变得酸痛，因此也会让${him}对你少一些<span class="gold">信任</span>。`);
									slave.trust -= 1;
								}
							}
						}
					}
				}
			} else if (dildo.width === 3) {
				if (dildo.length === 1) {
					if (slave.vagina < 4) {
						if (slave.fuckdoll === 0) {
							if (slave.fetish !== Fetish.MINDBROKEN) {
								if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
									r.push(`${He}将撑开${his}阴户的巨型假阳具视为<span class="lime">为最大的鸡巴所做的准备，</span>并<span class="hotpink">期待</span>把任何东西——鸡巴、手，真的什么都行——塞进${his}如今变得宽敞的屄里。`);
									slave.devotion += 4;
								} else if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
									r.push(`${He} 享受着被fuck ${his} 的阴道所带来的痛苦`);
									if (V.seeStretching === 1) {
										r.push(`<span class="lime">永久性拉伸</span>`);
									} else {
										r.push(`stretched`);
									}
									r.push(`被一个巨大的假阳具。痛苦与快感的可怕结合<span class="hotpink">击溃了${his}的意志</span>，却让${him}充满<span class="gold">恐惧。</span>`);
									slave.devotion += 5;
									slave.trust -= 5;
								} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
									r.push(`${He}屈服于被${his}的阴道折磨的痛苦中`);
									if (V.seeStretching === 1) {
										r.push(`<span class="lime">永久性拉伸</span>`);
									} else {
										r.push(`stretched`);
									}
									r.push(`被巨大的假阳具。任由你随心所欲地毁掉${his}洞<span class="hotpink">摧毁${his}意志</span>却让${him}充满<span class="gold">恐惧。</span>`);
									slave.devotion += 5;
									slave.trust -= 5;
								} else {
									r.push(`拥有${his}的阴道所带来的痛苦`);
									if (V.seeStretching === 1) {
										r.push(`<span class="lime">永久性拉伸</span>`);
									} else {
										r.push(`stretched`);
									}
									r.push(`被巨大的假阳具弄得${him}充满<span class="mediumorchid">怨恨</span>和<span class="gold">恐惧。</span>`);
									slave.devotion -= 5;
									slave.trust -= 5;
								}
							}
						}
						if (V.seeStretching === 1) {
							slave.vagina += 1;
						} else {
							r.push(`大型假阴茎 ${he} 需要佩戴的尺寸对 ${his} 的阴道来说是个挑战，但阴茎具有韧性，所以 ${hers} 并未受到严重的影响。`);
						}
					} else {
						r.push(`${His}的阴道宽敞，足以容纳${he}必须佩戴的巨大 dildo。`);
					}
				} else {
					if (slave.vagina < 4) {
						if (slave.fuckdoll === 0) {
							if (slave.fetish !== Fetish.MINDBROKEN) {
								if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
									r.push(`${He}想到那根巨大的假阳具撑开${his}阴户和腹部，把这当作<span class="lime">为最大的鸡巴所做的准备，</span>并且<span class="hotpink">期待</span>让任何东西——鸡巴、手、手臂，真正任何东西——进入${his}新近变得宽大的屄里。`);
									slave.devotion += 4;
								} else if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
									r.push(`${He} 享受着被fuck ${his} 的阴道所带来的痛苦`);
									if (V.seeStretching === 1) {
										r.push(`<span class="lime">永久性拉伸</span>`);
									} else {
										r.push(`stretched`);
									}
									r.push(`以及${his}子宫颈被巨大的假阳具刺穿。痛苦与快感这种可怕的结合<span class="hotpink">摧毁${his}意志</span>却让${him}充满<span class="gold">恐惧。</span>`);
									slave.devotion += 5;
									slave.trust -= 5;
								} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
									r.push(`${He}屈服于被${his}的阴道折磨的痛苦中`);
									if (V.seeStretching === 1) {
										r.push(`<span class="lime">永久性拉伸</span>`);
									} else {
										r.push(`stretched`);
									}
									r.push(`并且${his}的子宫颈被一根巨大的假阳具插入。随心所欲地毁掉${his}的穴和子宫颈，<span class="hotpink">摧毁了${his}的意志</span>，却让${him}充满<span class="gold">恐惧。</span>`);
									slave.devotion += 5;
									slave.trust -= 5;
								} else {
									r.push(`拥有${his}的阴道所带来的痛苦`);
									if (V.seeStretching === 1) {
										r.push(`<span class="lime">永久性拉伸</span>`);
									} else {
										r.push(`stretched`);
									}
									r.push(`并且${his}的子宫颈被一根巨大的假阳具插入，让${him}充满<span class="mediumorchid">怨恨</span>和<span class="gold">恐惧。</span>`);
									slave.devotion -= 5;
									slave.trust -= 5;
								}
							}
						}
						if (V.seeStretching === 1) {
							slave.vagina += 1;
						} else {
							r.push(`大型假阴茎 ${he} 需要佩戴的尺寸对 ${his} 的阴道来说是个挑战，但阴茎具有韧性，所以 ${hers} 并未受到严重的影响。`);
						}
					} else {
						r.push(`${His}的阴道宽敞，足以容纳${he}必须佩戴的巨大 dildo。`);
					}
				}
			}
			if (dildo.length > 1) {
				if ((slave.preg > slave.pregData.normalBirth / 10) && slave.pregKnown === 1) {
					if (jsRandom(1, 100) > 50) {
						r.push(`插入${his}子宫的假阳具<span class="orange">导致${him}流产，</span>从而<span class="health dec">损害${his}的健康。</span>`);
						healthDamage(slave, 20);
						slave.preg = 0;
						if (rulesDemandContraceptives(slave, V.defaultRules)) {
							slave.contraceptives = 1;
						}
						TerminatePregnancy(slave);
						actX(slave, "miscarriages");
						r.push(`${He} is`);
						if (slave.devotion < -50) {
							r.push(`<span class="mediumorchid">充满狂暴、吞噬一切的仇恨</span>和<span class="gold">恐惧。</span>尽管${he}知道${his}的孩子注定要被送进奴隶孤儿院，但${he}似乎很在乎它，并把你看作杀害它的凶手。`);
							slave.devotion -= 25;
							slave.trust -= 25;
						} else if (slave.devotion < -20) {
							r.push(`<span class="mediumorchid">被绝望而无法慰藉的悲痛</span>和<span class="gold">恐惧所折磨。</span>尽管${he}知道${his}婴儿注定要被送进奴隶孤儿院，看来${he}还是对它上了心。`);
							slave.devotion -= 10;
							slave.trust -= 20;
						} else if (slave.devotion <= 20) {
							r.push(`<span class="mediumorchid">被挥之不去的哀伤</span>和<span class="gold">恐惧所吞噬。</span>尽管${he}知道${his}婴儿注定要被送进奴隶孤儿院，看来${he}还是对它上了心。`);
							slave.devotion -= 5;
							slave.trust -= 5;
						} else if (slave.devotion <= 50) {
							r.push(`麻木地顺从。${He}已被奴隶生活彻底驯服，以至于连这也既不令人意外，也不令人动容。`);
						} else {
							r.push(`<span class="hotpink">对这一严峻的事态感到满意，</span>因为${he}如此顺从你的意愿。${He}还指望${he}现在能操得更好了。`);
							slave.devotion += 4;
						}
						if (slave.abortionTat > -1) {
							slave.abortionTat++;
							r.push(`孩子身上的临时纹身已被替换成了 ${his} ${ordinalSuffix(slave.abortionTat)} 划掉的婴儿图案。`);
							cashX(forceNeg(V.modCost), "slaveMod", slave);
						}
					}
				}
			}
		}
		if (slave.vaginalAttachment === "vibrator") {
			/* TODO: write effects here */
		}
	}


	/**
	 * @param {FC.SlaveState} slave
	 */
	function smallButtPlugEffects(slave) {
		if (slave.sexualFlaw === SexualFlaw.HATESANAL && jsRandom(1, 100) > 50) {
			r.push(`这<span class="green">让 ${him} 习惯于 ${his} 的屁眼被填满。</span>`);
			slave.sexualFlaw = SexualFlaw.NONE;
		}
		if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN && plugLength(slave) > 1) {
			r.push(`过长的肛塞深入${his}后穴的深处<span class="hotpink">让${him}高潮了，</span>因为${he}是个尺寸控。`);
			slave.devotion += 2;
		}
	}
	/**
	 * @param {FC.SlaveState} slave
	 */
	function largeButtPlugEffect(slave) {
		r.push(`${His} 的肛门能够容纳 ${he} 所需佩戴的大号塞子。`);
		if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
			r.push(`事实上，${he} <span class="hotpink">经常高潮</span>，即使在非性爱场合也是如此，因为肛塞<span class="libido inc">不断刺激</span> ${his}的后庭。`);
			slave.devotion += 1;
			slave.energy += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function analAccessories(slave) {
		const plugDiameter = plugWidth(slave);
		if (plugDiameter === 1) {
			if (["cat tail", "cow tail", "fox tail", "tail"].includes(slave.buttplugAttachment)) {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.anus < 1) {
						r.push(`在${his}未经开发的屁眼里持续佩戴尾塞<span class="lime">会将其撑开</span>，并且<span class="gold">是${his}臣服的持续羞辱性提醒。</span>`);
						slave.anus += 1;
						slave.trust -= 2;
					} else {
						r.push(`${His}的屁眼已经习惯了被插入，佩戴${his}带尾肛塞也不会影响它，不过它仍然充当着<span class="gold">对${his}臣服的持续羞辱性提醒。</span>`);
						slave.trust -= 2;
					}
					smallButtPlugEffects(slave);
				}
			} else {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.anus < 1) {
						r.push(`持续在${his}未经开发的屁眼里戴着肛塞，<span class="lime">会把它撑开。</span>`);
						slave.anus += 1;
					} else {
						r.push(`${His} 的肛门习惯于被插入，佩戴 ${his} 的肛塞不会影响它。`);
					}
					smallButtPlugEffects(slave);
				}
			}
		} else if (plugDiameter === 2) {
			if (["cat tail", "cow tail", "fox tail", "tail"].includes(slave.buttplugAttachment)) {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.anus < 2) {
						r.push(`${his}肛门里不适的带尾塞`);
						if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
							r.push(`<span class="hotpink">让${him}高潮，</span>因为${he}是个尺寸控，同时充当<span class="gold">对${his}臣服的持续羞辱性提醒。</span>`);
							slave.devotion += 2;
							slave.trust -= 2;
						} else {
							r.push(`<span class="hotpink">略微让${him}屈从于肛门奴役</span>，同时作为<span class="gold">${his}顺从的持续屈辱提醒。</span>`);
							slave.devotion += 1;
							slave.trust -= 2;
						}
						if (slave.anus < 1) {
							r.push(`它痛苦地撑开${his}紧致的花蕾，使${him}对你<span class="gold">不那么信任</span>。`);
							slave.trust -= 1;
						}
					}
				}
				if (slave.anus < 3) {
					if (V.seeStretching === 1 && (slave.anus < 1 || jsRandom(1, 2) === 1)) {
						r.push(`持续将大型带尾肛塞塞在${his}的屁股里，<span class="lime">会松弛${his}的括约肌。</span>`);
						slave.anus += 1;
					} else {
						r.push(`${he}被要求戴在${his}屁股里的大号带尾塞子将其撑到了极限，但在极少数取下塞子的时候，${his}的后穴仍会收紧。`);
					}
				} else {
					largeButtPlugEffect(slave);
				}
			} else {
				if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
					if (slave.anus < 2) {
						r.push(`${his}肛门里不舒服的塞子`);
						if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
							r.push(`<span class="hotpink">让${him}高潮了，</span>因为${he}是个尺寸控。`);
							slave.devotion += 2;
						} else {
							r.push(`<span class="hotpink">弄破 ${him} 的肛门奴隶</span> 稍微一点。`);
							slave.devotion += 1;
						}
						if (slave.anus < 1) {
							r.push(`它痛苦地撑开${his}紧致的花蕾，使${him}对你<span class="gold">不那么信任</span>。`);
							slave.trust -= 1;
						}
					}
				}
				if (slave.anus < 3) {
					if (V.seeStretching === 1 && (slave.anus < 1 || jsRandom(1, 2) === 1)) {
						r.push(`持续在${his}屁股里戴着大肛塞，<span class="lime">会令${his}括约肌松弛。</span>`);
						slave.anus += 1;
					} else {
						r.push(`${he}被要求塞在${his}屁股里的大塞子把那里撑到了极限，但在极少数拔出塞子的时候，${his}的后穴仍会收紧。`);
					}
				} else {
					largeButtPlugEffect(slave);
				}
			}
		} else if (plugDiameter === 3) {
			if (["cat tail", "cow tail", "fox tail", "tail"].includes(slave.buttplugAttachment)) {
				if (slave.anus < 4) {
					if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
						if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
							r.push(`${He}想到${he}必须戴在${his}屁股里的可怕巨大带尾塞子，将其视为<span class="lime">为迎接最大的鸡巴做准备，</span>而<span class="hotpink">期待</span>能够安全地承受它们未润滑的肛交。即便如此，从${his}身后垂下的尾巴仍是<span class="gold">${his}顺从的持续屈辱提醒。</span>`);
							slave.devotion += 4;
							slave.trust -= 5;
						} else if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
							r.push(`${He} 享受着被 ${his} 肛门括约肌折磨的痛苦。`);
							if (V.seeStretching === 1) {
								r.push(`<span class="lime">永久性扩张</span>`);
							} else {
								r.push(`stretched`);
							}
							r.push(`被一个巨大的带尾肛塞……，但无法忽视从塞子后方垂下的尾巴。肛门快感与屈辱的可怕结合<span class="hotpink">击碎了${his}的意志</span>，并让${him}充满<span class="gold">屈辱。</span>`);
							slave.devotion += 5;
							slave.trust -= 7;
						} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
							r.push(`${He} 屈服于肛门括约肌被 ${his} 痛苦地侵犯着`);
							if (V.seeStretching === 1) {
								r.push(`<span class="lime">永久性扩张</span>`);
							} else {
								r.push(`stretched`);
							}
							r.push(`被一个巨大的带尾肛塞……，以及尾巴从塞子后方垂下的羞耻。任由${his}的洞随你心意被如此屈辱地糟蹋，<span class="hotpink">击碎了${his}的意志</span>，并让${him}充满<span class="gold">屈辱。</span>`);
							slave.devotion += 5;
							slave.trust -= 7;
						} else {
							r.push(`拥有 ${his} 肛门括约肌的痛苦`);
							if (V.seeStretching === 1) {
								r.push(`<span class="lime">永久性扩张</span>`);
							} else {
								r.push(`stretched`);
							}
							r.push(`被巨大的带尾肛塞填满，使${him}充满<span class="mediumorchid">怨恨</span>和<span class="gold">羞辱。</span>`);
							slave.devotion -= 5;
							slave.trust -= 5;
						}
					}
					if (V.seeStretching === 1) {
						slave.anus += 1;
					} else {
						r.push(`在极少数拔出塞子的时候，${his}的后穴仍会收紧。`);
					}
				} else {
					r.push(`撑开的${His}肛门容纳着${he}必须佩戴的巨大带尾肛塞，除了让${him}想起${his}<span class="gold">羞辱之外几乎别无他用。</span>`);
					if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
						r.push(`事实上，${he} <span class="hotpink">经常高潮</span>，即使在非性爱场合也是如此，因为肛塞<span class="libido inc">不断刺激</span> ${his}的后庭。`);
						slave.devotion += 1;
						slave.energy += 1;
					}
				}
			} else {
				if (slave.anus < 4) {
					if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
						if (slave.sexualQuirk === SexualQuirk.SIZEQUEEN) {
							r.push(`${He}认为${he}不得不塞在${his}屁股里的可怕巨型肛塞是<span class="lime">为最大号鸡巴所做的准备，</span>并且<span class="hotpink">期待</span>能够安全地承受它们无润滑的肛交。`);
							slave.devotion += 4;
						} else if (slave.fetish === Fetish.MASOCHIST && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
							r.push(`${He} 享受着被 ${his} 肛门括约肌折磨的痛苦。`);
							if (V.seeStretching === 1) {
								r.push(`<span class="lime">永久性扩张</span>`);
							} else {
								r.push(`stretched`);
							}
							r.push(`被巨大的肛塞。痛苦与快感的可怕结合<span class="hotpink">击垮了${his}的意志</span>，却让${him}充满<span class="gold">恐惧。</span>`);
							slave.devotion += 5;
							slave.trust -= 5;
						} else if (slave.fetish === Fetish.SUBMISSIVE && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
							r.push(`${He} 屈服于肛门括约肌被 ${his} 痛苦地侵犯着`);
							if (V.seeStretching === 1) {
								r.push(`<span class="lime">永久性扩张</span>`);
							} else {
								r.push(`stretched`);
							}
							r.push(`被巨大的肛塞。随意毁坏${his}的穴口<span class="hotpink">击垮了${his}的意志</span>，却让${him}心中充满<span class="gold">恐惧。</span>`);
							slave.devotion += 5;
							slave.trust -= 5;
						} else {
							r.push(`拥有 ${his} 肛门括约肌的痛苦`);
							if (V.seeStretching === 1) {
								r.push(`<span class="lime">永久性扩张</span>`);
							} else {
								r.push(`stretched`);
							}
							r.push(`被巨大的肛塞塞满让${him}心中充满<span class="mediumorchid">怨恨</span>和<span class="gold">恐惧。</span>`);
							slave.devotion -= 5;
							slave.trust -= 5;
						}
					}
					if (V.seeStretching === 1) {
						slave.anus += 1;
					} else {
						r.push(`在极少数拔出塞子的时候，${his}的后穴仍会收紧。`);
					}
				} else {
					r.push(`${His} 裂开的肛门容纳着需要穿戴的巨大的插头 ${he}。`);
					if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
						r.push(`事实上，${he} <span class="hotpink">经常高潮</span>，即使在非性爱场合也是如此，因为肛塞<span class="libido inc">不断刺激</span> ${his}的后庭。`);
						slave.devotion += 1;
						slave.energy += 1;
					}
				}
			}
		}
		if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
			if (["cat tail", "cow tail", "fox tail", "tail"].includes(slave.buttplugAttachment)) {
				if (slave.fetish === Fetish.HUMILIATION && slave.fetishKnown === 0) {
					r.push(`${He} 对往⟦0⟧里插入尾巴的例行流程表现出出人意料的顺从 ${his} ass each morning; ${he} seems to <span class="lightcoral">naturally enjoy the humiliation.</span>`);
					slave.fetishKnown = 1;
				} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
					if (fetishChangeChance(slave) > jsRandom(0, 100)) {
						r.push(`慢慢地，${his}每天早晨在${his}的屁股里插入尾巴的羞耻感转变为秘密的享受，最后转变为<span class="lightcoral">对这种令人羞辱的配饰的公开兴奋。</span>`);
						fetishChange(slave, Fetish.HUMILIATION, 10);
					}
				}
			} else if (plugWidth(slave) > 0) {
				if (slave.fetish === Fetish.BUTTSLUT && slave.fetishKnown === 0) {
					r.push(`${He} 对例行塞入肛塞表现出出人意料的顺从 ${his} butt in the morning; ${he} seems to <span class="lightcoral">naturally enjoy anal stimulation.</span>`);
					slave.fetishKnown = 1;
				} else if (slave.fetish === Fetish.NONE || slave.fetishKnown === 0) {
					if (fetishChangeChance(slave) > jsRandom(0, 100)) {
						r.push(`渐渐地，${his}早上被肛塞塞进${his}后庭时的痛苦，转变成隐秘的快感，最终变成${his}肛门被填满时<span class="lightcoral">毫不掩饰的兴奋。</span>`);
						fetishChange(slave, Fetish.BUTTSLUT, 10);
					}
				}
			}
		}
	}
};
