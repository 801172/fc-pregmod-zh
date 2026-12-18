// cSpell:ignore A-TRPH, RDST-D, priapismic

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.drugs = function(slave) {
	const r = [];
	const {he, him, his, himself, He, His} = getPronouns(slave);
	let ignoredRule;
	if (slave.fuckdoll === 0) {
		r.push(drugs());
		r.push(aphrodisiacs());
	}

	return r.join(" ");

	/**
	 * Builds description text for the slave's current drug effects (priapism, fertility, injections, etc.).
	 * @returns {string}
	 */
	function drugs() {
		const r = [];
		switch (slave.drugs) {
			case "priapism agents":
				if (slave.dick > 0 && slave.dick <= 10) {
					if (slave.chastityPenis === 1) {
						r.push(`${He} 只能因疼痛而痛苦地扭动，别无他法 ${his} priapismic erection trapped in ${his} chastity cage.`);
					} else {
						if (slave.dick > maxErectionSize(slave) + 2) {
							r.push(`${His} 由于异常勃起药物的作用，过大的阴茎痛苦地充血肿胀，处于半硬状态。`);
						} else if (slave.dick > maxErectionSize(slave)) {
							r.push(`${He} 因异常勃起药物而挺着痛苦且过大的勃起。`);
						} else {
							r.push(`${He} 因阴茎异常勃起药剂而挺着一根搏动、疼痛的勃起。`);
						}
					}
				}
				break;
			case "super fertility drugs":
				if (isFertile(slave, true) && slave.preg === 0) {
					r.push(`${He} is constantly dripping sexual fluids and ${his} breasts and belly are slightly swollen. The super fertility drugs have ${him} ready to be impregnated.`);
				}
				break;
			case "fertility drugs":
				if (isFertile(slave, true) && slave.preg === 0) {
					r.push(`${He} smells of sexual fluids and ${his} breasts are slightly swollen. The fertility drugs have ${him} ready to be impregnated.`);
				}
				break;
			case "intensive breast injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} tits uncomfortably.`);
				} else {
					r.push(`${He} squirms under the unfamiliar weight on ${his} 胸口。`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地撑胀着 ${his} 乳房，因为下方的乳腺组织和脂肪组织正在爆发性地增长。`);
				break;
			case "nipple enhancers":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} nipples uncomfortably.`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 乳房。`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地导致 ${his} body to expand ${his} nipples.`);
				break;
			case "hyper breast injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} tits uncomfortably.`);
				} else {
					r.push(`${He} squirms under the unfamiliar weight on ${his} 胸口。`);
				}
				r.push(`HA-HGH 一定在起作用，痛苦地撑胀着 ${his} 乳房，因为下方的乳腺组织和脂肪组织正在爆发性地增长。`);
				break;
			case "intensive butt injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} butt uncomfortably.`);
				} else {
					r.push(`${He} squirms against the unfamiliar weight on ${his} backside.`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地撑胀着 ${his} 臀部，因为下方的肌肉组织和脂肪组织正在爆发性地增长。`);
				break;
			case "hyper butt injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} butt uncomfortably.`);
				} else {
					r.push(`${He} squirms against the unfamiliar weight on ${his} backside.`);
				}
				r.push(`HA-HGH 一定在起作用，痛苦地撑胀着 ${his} 臀部，因为下方的肌肉组织和脂肪组织正在爆发性地增长。`);
				break;
			case "intensive clitoris enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} rubs ${his} clit uncomfortably.`);
				} else {
					r.push(`${He} squirms against the unfamiliar warmth in ${his} clit.`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地使其变长变粗 ${his} clit.`);
				break;
			case "intensive penis enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his}`);
					if (slave.dick > 0) {
						r.push(`dick`);
					} else {
						r.push(`clit`);
					}
					r.push(`uncomfortably.`);
				} else {
					r.push(`${He} squirms against the unfamiliar weight in ${his}`);
					if (slave.dick > 0) {
						r.push(`鸡巴。`);
					} else {
						r.push(`clit.`);
					}
				}
				r.push(`A-HGH 一定在起作用，痛苦地使其变长变粗 ${his}`);
				if (slave.dick > 0) {
					r.push(`鸡巴。`);
				} else {
					r.push(`clit.`);
				}
				break;
			case "intensive testicle enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} balls uncomfortably`);
				} else {
					r.push(`${He} 因其中的压力而扭动 ${his} balls`);
				}
				r.push(`当一滴精液在……顶端凝聚 ${his} dick. The A-HGH must be having an effect, painfully expanding ${his} testicles.`);
				break;
			case "hyper penis enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his}`);
					if (slave.dick > 0) {
						r.push(`dick`);
					} else {
						r.push(`clit`);
					}
					r.push(`uncomfortably.`);
				} else {
					r.push(`${He} squirms against the unfamiliar weight in ${his}`);
					if (slave.dick > 0) {
						r.push(`鸡巴。`);
					} else {
						r.push(`clit.`);
					}
				}
				r.push(`HA-HGH 肯定起作用了，痛苦地拉长并变粗 ${his}`);
				if (slave.dick > 0) {
					r.push(`鸡巴。`);
				} else {
					r.push(`clit.`);
				}
				break;
			case "hyper testicle enhancement":
				if (slave.balls < 20) {
					if (hasAnyArms(slave)) {
						r.push(`${He} massages ${his} balls uncomfortably`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} balls`);
					}
					r.push(`当精液从……的尖端滴落 ${his} dick. The HA-HGH must be having an effect, painfully expanding ${his} testicles.`);
				} else if (slave.balls >= 50) {
					if (hasAnyArms(slave)) {
						r.push(`${He} massages ${his} balls uncomfortably`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} balls`);
					}
					r.push(`当浓稠的精液从……的尖端如瀑布般倾泻而出 ${his} cock. The HA-HGH must be having an effect, painfully expanding ${his} testicles.`);
				} else if (slave.balls >= 37) {
					if (hasAnyArms(slave)) {
						r.push(`${He} massages ${his} balls uncomfortably`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} balls`);
					}
					r.push(`当精液从……的尖端自由流淌 ${his} cock, pooling under ${him}. HA-HGH 肯定起作用了，痛苦地膨胀 ${his} testicles.`);
				} else if (slave.balls >= 20) {
					if (hasAnyArms(slave)) {
						r.push(`${He} massages ${his} balls uncomfortably`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} balls`);
					}
					r.push(`as precum pools under ${him}. HA-HGH 肯定起作用了，痛苦地膨胀 ${his} testicles.`);
				}
				break;
			case "female hormone injections":
			case "male hormone injections":
				r.push(`${He} 看起来病得很重，很可能是极端激素注射的副作用。`);
				break;
			case "appetite suppressors":
				r.push(`Despite how little ${he} has been eating lately, ${his} 肚子几乎完全不咕咕叫了。`);
				break;
			case "penis atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} dick uncomfortably.`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 鸡巴。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} 鸡巴。`);
				break;
			case "testicle atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} balls uncomfortably.`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 睾丸。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} testicles.`);
				break;
			case "clitoris atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} clit uncomfortably.`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} clit.`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} clitoris.`);
				break;
			case "labia atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} pussy uncomfortably.`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} cunt.`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} labia.`);
				break;
			case "nipple atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} nipples uncomfortably.`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 乳房。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} nipples.`);
				break;
			case "lip atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} massages ${his} lips uncomfortably.`);
				} else {
					r.push(`${He} licks ${his} lips uncomfortably.`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致 ${his} body to atrophy ${his} 嘴唇上。`);
				break;
			case "breast redistributors":
				if (hasAnyArms(slave)) {
					r.push(`${He} pinches at the fat building on ${his} belly and lets off a sigh.`);
				} else {
					r.push(`${He} 在……身上不断增加的重压下扭动 ${his} 腹部。`);
				}
				r.push(`RDST-D 一定在起作用，正促使 ${his} body to redistribute ${his} breasts' adipose tissue to ${his} middle.`);
				break;
			case "butt redistributors":
				if (hasAnyArms(slave)) {
					r.push(`${He} pinches at the fat building on ${his} belly and lets off a sigh.`);
				} else {
					r.push(`${He} 在……身上不断增加的重压下扭动 ${his} 腹部。`);
				}
				r.push(`RDST-D 一定在起作用，正促使 ${his} body to redistribute ${his} buttock's adipose tissue to ${his} middle.`);
				break;
			case "sag-B-gone":
				r.push(`${His} breasts are shiny from the layer of anti-sag cream rubbed onto them. They might be a little perkier, or not.`);
				break;
			default:
		}
		return r.join(" ");
	}

	/**
	 * Builds description text for aphrodisiac effects and related behavior.
	 * @returns {string}
	 */
	function aphrodisiacs() {
		const r = [];
		if (slave.aphrodisiacs > 0 || slave.inflationType === "aphrodisiac") {
			if (slave.fetish === Fetish.MINDBROKEN) {
				ignoredRule = 1;
			} else if (disobedience(slave) !== 0) {
				ignoredRule = (disobedience(slave) >= jsRandom(1, 100)) ? 1 : 0;
			} else {
				ignoredRule = 0;
			}
			if (slave.inflationType === "aphrodisiac" || slave.aphrodisiacs > 1) {
				if (slave.inflationType === "aphrodisiac") {
					r.push(`${He}'s literally full of`);
				} else {
					r.push(`${He}'s swimming in`);
				}
				if (!hasAnyArms(slave)) {
					r.push(`aphrodisiacs, but is an amputee, so ${he} cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
					if (slave.inflationType === "aphrodisiac") {
						r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his} 内脏，进一步增强了它们的效果。`);
					} else {
						r.push(`${himself}.`);
					}
				} else if (slave.rules.release.masturbation === 0 && slave.rules.release.master === 0 && ignoredRule === 0) {
					r.push(`催情剂，但不被允许触摸 ${himself} nor beg you for release. ${He} 因极度的性挫败而扭动，拼命不想在面前违反规则`);
					if (slave.inflationType === "aphrodisiac") {
						r.push(`你，但只成功激起了其中所含的催情剂 ${his} gut, further strengthening their effects on ${him}.`);
					} else {
						r.push(`you.`);
					}
					if (canAchieveErection(slave)) {
						if (slave.chastityPenis) {
							r.push(`${His} cock agonizingly fills ${his} chastity cage, only adding to ${his} misery.`);
						} else {
							r.push(`${His} 阴茎痛苦地勃起，最轻微的接触都可能让它爆发。`);
						}
					}
				} else if (!canDoVaginal(slave) && !canDoAnal(slave) && (slave.dick === 0 || slave.chastityPenis) && slave.fetish === "boobs" && slave.boobs > 300) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						r.push(`aphrodisiacs and`);
						if (ignoredRule === 1) {
							r.push(`has disregarded ${his} masturbation restriction,`);
						} else {
							r.push(`is allowed to masturbate,`);
						}
						r.push(`so as ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you, ${he}`);
						if (slave.nipples === "fuckable") {
							r.push(`uses`);
							if (hasBothArms(slave)) {
								r.push(`both hands`);
							} else {
								r.push(`${his} hand`);
							}
							r.push(`to vigorously fist ${his} nipples.`);
						} else {
							r.push(`viciously gropes, kneads and milks ${his} 乳房，只是偶尔会停下来专注于 ${his} erect nipples.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you, ${he} desperately presents ${his} 胸部，希望你抓住 ${his} favorite body parts.`);
					}
				} else if (canDoAnal(slave) && slave.fetish === "buttslut") {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						r.push(`aphrodisiacs and`);
						if (ignoredRule === 1) {
							r.push(`has disregarded ${his} masturbation restriction,`);
						} else {
							r.push(`is allowed to masturbate,`);
						}
						r.push(`so as ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you ${he}`);
						if (slave.anus === 0) {
							r.push(`furiously rubs ${his} 处女的肛门及其下方敏感的会阴，拼命想要么得到 ${himself} off or entice you into giving ${him} what ${he} needs.`);
						} else {
							r.push(`uses`);
							if (slave.anus > 2) {
								if (hasBothArms(slave)) {
									r.push(`both hands,`);
								} else {
									r.push(`${his} entire fist,`);
								}
							} else {
								r.push(`several fingers`);
							}
							r.push(`to vigorously fuck ${his} favorite hole.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you, ${he} desperately presents ${his} 肛门，希望能引诱你给予 ${him} relief.`);
					}
				} else if (slave.vagina >= 0 && slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (!canDoVaginal(slave) && slave.chastityPenis) {
							if (canDoAnal(slave)) {
								r.push(`aphrodisiacs and`);
								if (ignoredRule === 1) {
									r.push(`has disregarded ${his} masturbation restriction,`);
								} else {
									r.push(`is allowed to masturbate,`);
								}
								r.push(`so as ${he}`);
								if (hasAnyLegs(slave)) {
									r.push(`stands`);
								} else {
									r.push(`sits`);
								}
								r.push(`before you ${he}`);
								if (slave.anus === 0) {
									if (hasBothArms(slave)) {
										r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 用另一只手触碰处女肛门及其下方敏感的会阴,`);
									} else {
										r.push(`furiously rubs ${his} 未经开发的肛门及其下方敏感的会阴,`);
									}
									r.push(`desperately trying to get ${himself} 高潮。`);
								} else {
									r.push(`uses`);
									if (slave.anus > 2) {
										r.push(`${his} 整只手，形成鸟喙形状,`);
									} else if (slave.anus > 1) {
										r.push(`two fingers`);
									} else {
										r.push(`a finger`);
									}
									r.push(`to fuck ${his} own ass.`);
								}
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`aphrodisiacs, but is wearing full chastity and cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his} gut, strengthening their effects even more`);
								} else {
									r.push(`${himself}.`);
								}
							}
						} else if (canDoVaginal(slave)) {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`before you ${he} fingers ${his} vagina with`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`one hand while ${he} fingers ${his} anus with the other.`);
								} else {
									r.push(`one hand while ${he} 另一只手玩弄着乳头。`);
								}
							} else {
								r.push(`${his} hand.`);
							}
						} else if (!slave.chastityPenis) {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`before you ${he} rubs ${his} shaft with`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`one hand while ${he} fingers ${his} anus with the other.`);
								} else {
									r.push(`both hands.`);
								}
							} else {
								r.push(`${his} hand.`);
							}
							if (canPenetrate(slave)) {
								r.push(`${His} cock is painfully erect.`);
							}
						} else {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`before you ${he} rubs ${his} shaft`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`and pussy with one hand while ${he} fingers ${his} anus with the other.`);
								} else {
									r.push(`one hand while ${he} fingers ${his} pussy with the other.`);
								}
							} else {
								r.push(`and pussy with ${his} hand.`);
							}
							if (canAchieveErection(slave)) {
								r.push(`${His} cock is painfully erect.`);
							} else {
								r.push(`${His} cock is painfully engorged.`);
							}
							if (slave.inflationType === "aphrodisiac") {
								r.push(`${His} frantic masturbation forces ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
							}
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you ${he} desperately presents ${his} open mouth, ${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts,`);
						} else {
							r.push(`chest,`);
						}
						if (canDoVaginal(slave) || !slave.chastityPenis) {
							if (!canDoAnal(slave)) {
								r.push(`and`);
							}
							r.push(`${his} crotch,`);
						}
						if (canDoAnal(slave)) {
							if (canDoVaginal(slave) || !slave.chastityPenis) {
								r.push(`and`);
							}
							r.push(`${his} anus`);
						}
						if (!canDoVaginal(slave) && !slave.chastityPenis && !canDoAnal(slave)) {
							r.push(`and ${his} chastity`);
						}
						r.push(`作为回报，希望有什么东西能诱使你给予 ${him} relief.`);
						if (slave.chastityPenis) {
							r.push(`${His} cock agonizingly fills ${his} chastity cage, only adding to ${his} misery.`);
						} else if (canAchieveErection(slave)) {
							r.push(`${His} 阴茎痛苦地勃起，最轻微的接触都可能让它爆发。`);
						} else {
							r.push(`${His} 阴茎胀痛地充血，轻轻一碰就仿佛要爆开。`);
						}
					}
				} else if (slave.vagina >= 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (!canDoVaginal(slave)) {
							if (canDoAnal(slave)) {
								r.push(`aphrodisiacs and`);
								if (ignoredRule === 1) {
									r.push(`has disregarded ${his} masturbation restriction,`);
								} else {
									r.push(`is allowed to masturbate,`);
								}
								r.push(`so as ${he}`);
								if (hasAnyLegs(slave)) {
									r.push(`stands`);
								} else {
									r.push(`sits`);
								}
								r.push(`before you ${he}`);
								if (slave.anus === 0) {
									if (hasBothArms(slave)) {
										r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 用另一只手触碰处女肛门及其下方敏感的会阴,`);
									} else {
										r.push(`furiously rubs ${his} 未经开发的肛门及其下方敏感的会阴,`);
									}
									r.push(`desperately trying to get ${himself} 高潮。`);
								} else {
									r.push(`uses`);
									if (slave.anus > 2) {
										r.push(`${his} 整只手，形成鸟喙形状,`);
									} else if (slave.anus > 1) {
										r.push(`two fingers`);
									} else {
										r.push(`a finger`);
									}
									r.push(`to fuck ${his} own ass.`);
								}
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`aphrodisiacs, but is wearing a chastity belt and cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his} 内脏，进一步增强了它们的效果。`);
								} else {
									r.push(`${himself}.`);
								}
							}
						} else {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`before you ${he} rubs ${his} clit with`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`one hand while ${he} fingers ${his} anus with the other.`);
								} else {
									r.push(`one hand while ${he} 另一只手玩弄着乳头。`);
								}
							} else {
								r.push(`${his} hand.`);
							}
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you ${he} desperately presents ${his} open mouth, ${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts,`);
						} else {
							r.push(`chest,`);
						}
						if (canDoVaginal(slave)) {
							if (!canDoAnal(slave)) {
								r.push(`and`);
							}
							r.push(`${his} crotch,`);
						}
						if (canDoAnal(slave)) {
							if (canDoVaginal(slave)) {
								r.push(`and`);
							}
							r.push(`${his} anus`);
						}
						if (!canDoVaginal(slave) && !slave.chastityAnus) {
							r.push(`and ${his} chastity belts`);
						}
						r.push(`作为回报，希望有什么东西能诱使你给予 ${him} relief.`);
					}
				} else if (slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (slave.chastityPenis) {
							if (canDoAnal(slave)) {
								r.push(`aphrodisiacs and`);
								if (ignoredRule === 1) {
									r.push(`has disregarded ${his} masturbation restriction,`);
								} else {
									r.push(`is allowed to masturbate,`);
								}
								r.push(`so as ${he}`);
								if (hasAnyLegs(slave)) {
									r.push(`stands`);
								} else {
									r.push(`sits`);
								}
								r.push(`before you ${he}`);
								if (slave.anus === 0) {
									if (hasBothArms(slave)) {
										r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 用另一只手触碰处女肛门及其下方敏感的会阴,`);
									} else {
										r.push(`furiously rubs ${his} 未经开发的肛门及其下方敏感的会阴,`);
									}
									r.push(`desperately trying to get ${himself} 高潮。`);
								} else {
									r.push(`uses`);
									if (slave.anus > 2) {
										r.push(`${his} 整只手，形成鸟喙形状,`);
									} else if (slave.anus > 1) {
										r.push(`two fingers`);
									} else {
										r.push(`a finger`);
									}
									r.push(`to fuck ${his} own ass.`);
								}
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`aphrodisiacs, but is wearing a chastity cage and cannot touch ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his} gut, strengthening their effects even more`);
								} else {
									r.push(`${himself}.`);
								}
							}
						} else {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`before you ${he} rubs ${his} shaft with`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`one hand while ${he} fingers ${his} anus with the other.`);
								} else {
									r.push(`both hands.`);
								}
							} else {
								r.push(`${his} hand.`);
							}
							if (canAchieveErection(slave)) {
								r.push(`${His} cock is painfully erect.`);
							} else {
								r.push(`${His} cock is painfully engorged.`);
							}
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you ${he} desperately presents ${his} open mouth, ${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts,`);
						} else {
							r.push(`chest,`);
						}
						if (!canDoAnal(slave)) {
							r.push(`and`);
						}
						r.push(`${his} crotch,`);
						if (canDoAnal(slave)) {
							r.push(`and ${his} anus`);
						}
						r.push(`作为回报，希望有什么东西能诱使你给予 ${him} relief.`);
						if (slave.chastityPenis) {
							r.push(`${His} chastity cage painfully squeezes ${his} 肉棒。`);
						} else if (canAchieveErection(slave)) {
							r.push(`${His} cock is painfully erect.`);
						} else {
							r.push(`${His} cock is painfully engorged.`);
						}
					}
				} else {
					// no tools
					r.push(`aphrodisiacs, has`);
					if (V.seeDicks > 0) {
						r.push(`no penis and`);
					}
					r.push(`no vagina, and`);
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (ignoredRule === 1) {
							r.push(`has disregarded ${his} masturbation restriction,`);
						} else {
							r.push(`is allowed to masturbate,`);
						}
						r.push(`so as ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`before you ${he}`);
						if (canDoAnal(slave)) {
							if (slave.anus === 0) {
								r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 处女肛门及其下方敏感的会阴，用另一只手，拼命试图让 ${himself} 高潮。`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`uses`);
								if (slave.anus > 2) {
									r.push(`${his} 整只手，形成鸟喙形状,`);
								} else if (slave.anus > 1) {
									r.push(`two fingers`);
								} else {
									r.push(`a finger`);
								}
								r.push(`to fuck ${his} own ass.`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							}
						} else if (slave.fetish === "boobs") {
							r.push(`furiously works ${his} rock-hard nipples.`);
						} else {
							r.push(`因极度的性挫败而扭动，拼命试图缓解 ${himself} despite ${his} anal chastity.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His} frantic attempts force ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
						}
					} else {
						if (canDoAnal(slave)) {
							r.push(`并且不允许自慰，所以 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`before you ${he} desperately presents ${his} asshole, hoping you'll fuck ${his} only real source of relief.`);
						} else {
							r.push(`并被锁上肛门贞操锁，以便 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`before you ${he} desperately presents ${his} 撅起臀部，希望引诱你将其取下 ${his} belt and taking ${him} right there.`);
						}
					}
				}
			} else {
				r.push(`${He}'s on`);
				if (!hasAnyArms(slave)) {
					r.push(`aphrodisiacs, but is an amputee, so ${he} cannot touch ${himself}. ${He} writhes with sexual frustration.`);
				} else if (slave.rules.release.masturbation === 0 && slave.rules.release.master === 0 && ignoredRule === 0) {
					r.push(`催情剂，但不被允许触摸 ${himself} 也不乞求你释放，以便 ${he} obeys your commands ${he} shifts ${his} weight uncomfortably.`);
					if (canAchieveErection(slave) && !slave.chastityPenis) {
						r.push(`${His} erect dick sways as ${he} does.`);
					}
				} else if (slave.vagina >= 0 && slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (!canDoVaginal(slave) && slave.chastityPenis) {
							r.push(`aphrodisiacs, but is wearing chastity and cannot touch ${himself}. ${He} writhes with sexual frustration as ${he} runs ${his}`);
							if (hasBothArms(slave)) {
								r.push(`hands`);
							} else {
								r.push(`hand`);
							}
							r.push(`across ${his} 身体。`);
						} else if (canDoVaginal(slave)) {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he} obeys your commands ${he} idly rubs ${his} pussy with`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his} hand.`);
							}
						} else if (!slave.chastityPenis) {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he} obeys your commands ${he} idly rubs ${his} shaft with`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his} hand.`);
							}
						} else {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he} obeys your commands ${he} idly rubs ${his} shaft`);
							if (hasBothArms(slave)) {
								r.push(`with one hand while ${he} fingers ${his} pussy with the other.`);
							} else {
								r.push(`and pussy with ${his} hand.`);
							}
						}
					} else {
						r.push(`催情剂，但不被允许触摸 ${himself}, so as ${he} obeys your commands ${he} shifts ${his} weight uncomfortably.`);
						if (canAchieveErection(slave) && !slave.chastityPenis) {
							r.push(`${His} erect dick sways as ${he} does.`);
						}
					}
				} else if (slave.vagina >= 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (!canDoVaginal(slave)) {
							r.push(`aphrodisiacs, but is wearing a chastity belt and cannot touch ${himself}. ${He} writhes with sexual frustration.`);
						} else {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he} obeys your commands ${he} idly rubs ${his} pussy with`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his} hand.`);
							}
						}
					} else {
						r.push(`催情剂，但不被允许触摸 ${himself}, so as ${he} obeys your commands ${he} shifts ${his} weight uncomfortably.`);
					}
				} else if (slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (slave.chastityPenis) {
							r.push(`aphrodisiacs, but is wearing a chastity cage and cannot touch ${himself}. ${He} writhes with sexual frustration.`);
						} else {
							r.push(`aphrodisiacs and`);
							if (ignoredRule === 1) {
								r.push(`has disregarded ${his} masturbation restriction,`);
							} else {
								r.push(`is allowed to masturbate,`);
							}
							r.push(`so as ${he} obeys your commands ${he} idly rubs ${his} shaft with`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his} hand.`);
							}
						}
					} else {
						r.push(`催情剂，但不被允许触摸 ${himself}, so as ${he} obeys your commands ${he} shifts ${his} weight uncomfortably.`);
						if (canAchieveErection(slave) && !slave.chastityPenis) {
							r.push(`${His} erect dick sways as ${he} does.`);
						}
					}
				} else {
					r.push(`aphrodisiacs, but has`);
					if (V.seeDicks > 0) {
						r.push(`no penis and`);
					}
					r.push(`no vagina no touch, so as ${he} obeys your commands ${he} shifts ${his} weight uncomfortably.`);
				}
			}
		}
		if (slave.addict.isBetween(0, 3)) {
			r.push(`${He} is a new <span class="cyan">aphrodisiac addict.</span>`);
		} else if (slave.addict.isBetween(0, 10)) {
			r.push(`${He} is a confirmed <span class="cyan">aphrodisiac addict.</span>`);
		} else if (slave.addict > 0) {
			r.push(`${He} is completely <span class="cyan">dependent on aphrodisiacs,</span> 而且你不太可能成功戒掉 ${him} off them.`);
		}
		return r.join(" ");
	}
};
