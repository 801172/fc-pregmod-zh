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
						r.push(`${He} 只能因疼痛而痛苦地扭动，别无他法 ${his}勃起的阴茎被困在@${his} 处女牢笼。`);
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
					r.push(`${He} 不断滴落性液，${his} 的乳房和腹部微微肿胀。超强生育药物已经让 ${him} 准备好受孕。`);
				}
				break;
			case "fertility drugs":
				if (isFertile(slave, true) && slave.preg === 0) {
					r.push(`${He} 身上有性液的气味，${his} 的乳房微微肿胀。生育药物已经让 ${him} 准备好受孕。`);
				}
				break;
			case "intensive breast injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不舒服地按摩 ${his} 的胸部。`);
				} else {
					r.push(`${He} 在不熟悉的重量下扭动着 ${his} 胸口。`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地撑胀着@${his} 乳房，因为下方的乳腺组织和脂肪组织正在爆发性地增长。`);
				break;
			case "nipple enhancers":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的乳头。`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 乳房。`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地导致@${his} 身体要扩张 ${his} 乳头。`);
				break;
			case "hyper breast injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不舒服地按摩 ${his} 的胸部。`);
				} else {
					r.push(`${He} 在不熟悉的重量下扭动着 ${his} 胸口。`);
				}
				r.push(`HA-HGH 一定在起作用，痛苦地撑胀着@${his} 乳房，因为下方的乳腺组织和脂肪组织正在爆发性地增长。`);
				break;
			case "intensive butt injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的臀部。`);
				} else {
					r.push(`${He} 因 ${his} 臀部上陌生的重量而扭动。`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地撑胀着@${his} 臀部，因为下方的肌肉组织和脂肪组织正在爆发性地增长。`);
				break;
			case "hyper butt injections":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的臀部。`);
				} else {
					r.push(`${He} 因 ${his} 臀部上陌生的重量而扭动。`);
				}
				r.push(`HA-HGH 一定在起作用，痛苦地撑胀着@${his} 臀部，因为下方的肌肉组织和脂肪组织正在爆发性地增长。`);
				break;
			case "intensive clitoris enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地摩擦 ${his} 的阴蒂。`);
				} else {
					r.push(`${He} 因 ${his} 阴蒂中陌生的温热而扭动。`);
				}
				r.push(`A-HGH 一定在起作用，痛苦地使其变长变粗${his} 阴蒂。`);
				break;
			case "intensive penis enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} 按摩 ${his}`);
					if (slave.dick > 0) {
						r.push(`dick`);
					} else {
						r.push(`clit`);
					}
					r.push(`uncomfortably.`);
				} else {
					r.push(`${He} 因 ${his} 中陌生的重量而扭动`);
					if (slave.dick > 0) {
						r.push(`鸡巴。`);
					} else {
						r.push(`clit.`);
					}
				}
				r.push(`A-HGH 一定在起作用，痛苦地使其变长变粗${his}`);
				if (slave.dick > 0) {
					r.push(`鸡巴。`);
				} else {
					r.push(`clit.`);
				}
				break;
			case "intensive testicle enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的睾丸。`);
				} else {
					r.push(`${He} 因其中的压力而扭动 ${his} 睾丸`);
				}
				r.push(`当一滴精液在……顶端凝聚 ${his}阴茎。A-HGH一定开始起作用了，痛苦地扩张着@${his} 精囊。`);
				break;
			case "hyper penis enhancement":
				if (hasAnyArms(slave)) {
					r.push(`${He} 按摩 ${his}`);
					if (slave.dick > 0) {
						r.push(`dick`);
					} else {
						r.push(`clit`);
					}
					r.push(`uncomfortably.`);
				} else {
					r.push(`${He} 因 ${his} 中陌生的重量而扭动`);
					if (slave.dick > 0) {
						r.push(`鸡巴。`);
					} else {
						r.push(`clit.`);
					}
				}
				r.push(`HA-HGH 肯定起作用了，痛苦地拉长并变粗@${his}`);
				if (slave.dick > 0) {
					r.push(`鸡巴。`);
				} else {
					r.push(`clit.`);
				}
				break;
			case "hyper testicle enhancement":
				if (slave.balls < 20) {
					if (hasAnyArms(slave)) {
						r.push(`${He} 不适当地按摩 ${his} 的睾丸。`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} 睾丸`);
					}
					r.push(`当精液从……的尖端滴落 ${his}阴茎。HA-生长激素 一定起作用了，痛苦地膨胀着@${his} 精囊。`);
				} else if (slave.balls >= 50) {
					if (hasAnyArms(slave)) {
						r.push(`${He} 不适当地按摩 ${his} 的睾丸。`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} 睾丸`);
					}
					r.push(`当浓稠的精液从……的尖端如瀑布般倾泻而出 ${his}阴茎。HA-生长激素 一定起作用了，痛苦地膨胀着@${his} 精囊。`);
				} else if (slave.balls >= 37) {
					if (hasAnyArms(slave)) {
						r.push(`${He} 不适当地按摩 ${his} 的睾丸。`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} 睾丸`);
					}
					r.push(`当精液从……的尖端自由流淌 ${his}阴茎，积聚在 ${him}. HA-HGH 肯定起作用了，痛苦地膨胀@${his} 精囊。`);
				} else if (slave.balls >= 20) {
					if (hasAnyArms(slave)) {
						r.push(`${He} 不适当地按摩 ${his} 的睾丸。`);
					} else {
						r.push(`${He} 因其中的压力而扭动 ${his} 睾丸`);
					}
					r.push(`随着精液积聚在 ${him}. HA-HGH 肯定起作用了，痛苦地膨胀@${his} 精囊。`);
				}
				break;
			case "female hormone injections":
			case "male hormone injections":
				r.push(`${He} 看起来病得很重，很可能是极端激素注射的副作用。`);
				break;
			case "appetite suppressors":
				r.push(`尽管 ${he}最近吃得很少， ${his} 肚子几乎完全不咕咕叫了。`);
				break;
			case "penis atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的阴茎。`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 鸡巴。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致${his} 使身体萎缩 ${his} 鸡巴。`);
				break;
			case "testicle atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的睾丸。`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 睾丸。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致${his} 使身体萎缩 ${his} 精囊。`);
				break;
			case "clitoris atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的阴蒂。`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 阴蒂。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致${his} 使身体萎缩 ${his} 阴蒂。`);
				break;
			case "labia atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的阴道。`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 阴道。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致${his} 使身体萎缩 ${his} 阴唇。`);
				break;
			case "nipple atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不适当地按摩 ${his} 的乳头。`);
				} else {
					r.push(`${He} 因其中的不适而扭动 ${his} 乳房。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致${his} 使身体萎缩 ${his} 乳头。`);
				break;
			case "lip atrophiers":
				if (hasAnyArms(slave)) {
					r.push(`${He} 不自在地按摩 ${his} 的嘴唇。`);
				} else {
					r.push(`${He} 不自在地舔 ${his} 的嘴唇。`);
				}
				r.push(`A-TRPH 一定在起作用，正痛苦地导致${his} 使身体萎缩 ${his} 嘴唇上。`);
				break;
			case "breast redistributors":
				if (hasAnyArms(slave)) {
					r.push(`${He} 捏了捏 ${his} 腹部逐渐堆积的脂肪，叹了口气。`);
				} else {
					r.push(`${He} 在……身上不断增加的重压下扭动 ${his} 腹部。`);
				}
				r.push(`RDST-D 一定在起作用，正促使${his} 使身体重新分配 ${his}乳房的脂肪组织转移到 ${his} 中间。`);
				break;
			case "butt redistributors":
				if (hasAnyArms(slave)) {
					r.push(`${He} 捏了捏 ${his} 腹部逐渐堆积的脂肪，叹了口气。`);
				} else {
					r.push(`${He} 在……身上不断增加的重压下扭动 ${his} 腹部。`);
				}
				r.push(`RDST-D 一定在起作用，正促使${his} 使身体重新分配 ${his}臀部的脂肪组织转移到 ${his} 中间。`);
				break;
			case "sag-B-gone":
				r.push(`${His} 的乳房因涂了一层抗下垂霜而泛着光泽。它们可能稍微挺了一点，也可能没有。`);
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
					r.push(`${He}里简直满是`);
				} else {
					r.push(`${He}里满是`);
				}
				if (!hasAnyArms(slave)) {
					r.push(`春药，但他是截肢者，所以 ${he} 无法触碰 ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
					if (slave.inflationType === "aphrodisiac") {
						r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his} 内脏，进一步增强了它们的效果。`);
					} else {
						r.push(`${himself}.`);
					}
				} else if (slave.rules.release.masturbation === 0 && slave.rules.release.master === 0 && ignoredRule === 0) {
					r.push(`催情剂，但不被允许触摸 ${himself} 也不会恳求你释放他。 ${He} 因极度的性挫败而扭动，拼命不想在面前违反规则`);
					if (slave.inflationType === "aphrodisiac") {
						r.push(`你，但只成功激起了其中所含的催情剂 ${his} 肠道，进一步增强其对 ${him}.`);
					} else {
						r.push(`you.`);
					}
					if (canAchieveErection(slave)) {
						if (slave.chastityPenis) {
							r.push(`${His} 的阴茎痛苦地塞满了 ${his} 的贞操笼，只是让 ${his} 的痛苦雪上加霜。`);
						} else {
							r.push(`${His} 阴茎痛苦地勃起，最轻微的接触都可能让它爆发。`);
						}
					}
				} else if (!canDoVaginal(slave) && !canDoAnal(slave) && (slave.dick === 0 || slave.chastityPenis) && slave.fetish === "boobs" && slave.boobs > 300) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						r.push(`春药和`);
						if (ignoredRule === 1) {
							r.push(`已忽视 ${his} 的自慰限制，`);
						} else {
							r.push(`被允许自慰，`);
						}
						r.push(`以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你面前，${he}`);
						if (slave.nipples === "fuckable") {
							r.push(`uses`);
							if (hasBothArms(slave)) {
								r.push(`双手`);
							} else {
								r.push(`${his} 手`);
							}
							r.push(`用力握紧${his}的乳头。`);
						} else {
							r.push(` 狂暴地抚摸、揉捏和挤压 ${his} 乳房，只是偶尔会停下来专注于 ${his}竖起乳头。`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你面前，${he}绝望地呈上${his} 胸部，希望你抓住 ${his} 最喜欢的身体部位。`);
					}
				} else if (canDoAnal(slave) && slave.fetish === "buttslut") {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						r.push(`春药和`);
						if (ignoredRule === 1) {
							r.push(`已忽视 ${his} 的自慰限制，`);
						} else {
							r.push(`被允许自慰，`);
						}
						r.push(`以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你${he}之前`);
						if (slave.anus === 0) {
							r.push(`疯狂地摩擦${his} 处女的肛门及其下方敏感的会阴，拼命想要么得到 ${himself} 摆脱或引诱你主动给予 ${him}什么${he}需要。`);
						} else {
							r.push(`uses`);
							if (slave.anus > 2) {
								if (hasBothArms(slave)) {
									r.push(`双手，`);
								} else {
									r.push(`${his}整个拳头，`);
								}
							} else {
								r.push(`几根手指`);
							}
							r.push(`用力插入${his}最喜欢的洞。`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你面前，${he}绝望地呈上${his} 肛门，希望能引诱你给予 ${him}缓解。`);
					}
				} else if (slave.vagina >= 0 && slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (!canDoVaginal(slave) && slave.chastityPenis) {
							if (canDoAnal(slave)) {
								r.push(`春药和`);
								if (ignoredRule === 1) {
									r.push(`已忽视 ${his} 的自慰限制，`);
								} else {
									r.push(`被允许自慰，`);
								}
								r.push(`以便 ${he}`);
								if (hasAnyLegs(slave)) {
									r.push(`stands`);
								} else {
									r.push(`sits`);
								}
								r.push(`在你${he}之前`);
								if (slave.anus === 0) {
									if (hasBothArms(slave)) {
										r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 用另一只手触碰处女肛门及其下方敏感的会阴,`);
									} else {
										r.push(`疯狂地摩擦${his} 未经开发的肛门及其下方敏感的会阴,`);
									}
									r.push(` 绝望地试图得到 ${himself} 高潮。`);
								} else {
									r.push(`uses`);
									if (slave.anus > 2) {
										r.push(`${his} 整只手，形成鸟喙形状,`);
									} else if (slave.anus > 1) {
										r.push(`两根手指`);
									} else {
										r.push(`a finger`);
									}
									r.push(`插入${his}自己的屁股。`);
								}
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`春药，但穿着完整的贞洁装置且无法触碰 ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his}肠道，进一步增强其效果`);
								} else {
									r.push(`${himself}.`);
								}
							}
						} else if (canDoVaginal(slave)) {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`以便 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`在您 ${he} 用一只手的手指 ${his} 的阴道，同时`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`${he} 用另一只手的手指 ${his} 的肛门之前。`);
								} else {
									r.push(`一只手，而 ${he} 另一只手玩弄着乳头。`);
								}
							} else {
								r.push(`${his}的手。`);
							}
						} else if (!slave.chastityPenis) {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`以便 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`在你面前，${he}用……摩擦${his}的肉棒`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`${he} 用另一只手的手指 ${his} 的肛门之前。`);
								} else {
									r.push(`双手。`);
								}
							} else {
								r.push(`${his}的手。`);
							}
							if (canPenetrate(slave)) {
								r.push(`${His} 的阴茎痛苦地勃起。`);
							}
						} else {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`以便 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`在你面前，${he} 摩擦着 ${his} 的阴茎`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`一只手揉弄小穴，同时${he}用另一只手抠弄${his}的肛门。`);
								} else {
									r.push(`用一只手，同时${he}用另一只手抠弄${his}的小穴。`);
								}
							} else {
								r.push(`和阴道，用 ${his} 的手。`);
							}
							if (canAchieveErection(slave)) {
								r.push(`${His} 的阴茎痛苦地勃起。`);
							} else {
								r.push(`${His} 的阴茎痛苦地肿胀。`);
							}
							if (slave.inflationType === "aphrodisiac") {
								r.push(`${His}狂乱的自慰迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
							}
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你面前，${he}绝望地张开${his}的嘴，${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts,`);
						} else {
							r.push(`chest,`);
						}
						if (canDoVaginal(slave) || !slave.chastityPenis) {
							if (!canDoAnal(slave)) {
								r.push(`and`);
							}
							r.push(`${his}阴部，`);
						}
						if (canDoAnal(slave)) {
							if (canDoVaginal(slave) || !slave.chastityPenis) {
								r.push(`and`);
							}
							r.push(`${his} 肛门 `);
						}
						if (!canDoVaginal(slave) && !slave.chastityPenis && !canDoAnal(slave)) {
							r.push(`和 ${his} 的贞操`);
						}
						r.push(`作为回报，希望有什么东西能诱使你给予 ${him}缓解。`);
						if (slave.chastityPenis) {
							r.push(`${His} 的阴茎痛苦地塞满了 ${his} 的贞操笼，只是让 ${his} 的痛苦雪上加霜。`);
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
								r.push(`春药和`);
								if (ignoredRule === 1) {
									r.push(`已忽视 ${his} 的自慰限制，`);
								} else {
									r.push(`被允许自慰，`);
								}
								r.push(`以便 ${he}`);
								if (hasAnyLegs(slave)) {
									r.push(`stands`);
								} else {
									r.push(`sits`);
								}
								r.push(`在你${he}之前`);
								if (slave.anus === 0) {
									if (hasBothArms(slave)) {
										r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 用另一只手触碰处女肛门及其下方敏感的会阴,`);
									} else {
										r.push(`疯狂地摩擦${his} 未经开发的肛门及其下方敏感的会阴,`);
									}
									r.push(` 绝望地试图得到 ${himself} 高潮。`);
								} else {
									r.push(`uses`);
									if (slave.anus > 2) {
										r.push(`${his} 整只手，形成鸟喙形状,`);
									} else if (slave.anus > 1) {
										r.push(`两根手指`);
									} else {
										r.push(`a finger`);
									}
									r.push(`插入${his}自己的屁股。`);
								}
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`春药，但穿着贞洁带且无法触碰 ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his} 内脏，进一步增强了它们的效果。`);
								} else {
									r.push(`${himself}.`);
								}
							}
						} else {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`以便 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`在你面前，${he}用……摩擦${his}的阴蒂`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`${he} 用另一只手的手指 ${his} 的肛门之前。`);
								} else {
									r.push(`一只手，而 ${he} 另一只手玩弄着乳头。`);
								}
							} else {
								r.push(`${his}的手。`);
							}
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你面前，${he}绝望地张开${his}的嘴，${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts,`);
						} else {
							r.push(`chest,`);
						}
						if (canDoVaginal(slave)) {
							if (!canDoAnal(slave)) {
								r.push(`and`);
							}
							r.push(`${his}阴部，`);
						}
						if (canDoAnal(slave)) {
							if (canDoVaginal(slave)) {
								r.push(`and`);
							}
							r.push(`${his} 肛门 `);
						}
						if (!canDoVaginal(slave) && !slave.chastityAnus) {
							r.push(`和 ${his} 的贞操带`);
						}
						r.push(`作为回报，希望有什么东西能诱使你给予 ${him}缓解。`);
					}
				} else if (slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (slave.chastityPenis) {
							if (canDoAnal(slave)) {
								r.push(`春药和`);
								if (ignoredRule === 1) {
									r.push(`已忽视 ${his} 的自慰限制，`);
								} else {
									r.push(`被允许自慰，`);
								}
								r.push(`以便 ${he}`);
								if (hasAnyLegs(slave)) {
									r.push(`stands`);
								} else {
									r.push(`sits`);
								}
								r.push(`在你${he}之前`);
								if (slave.anus === 0) {
									if (hasBothArms(slave)) {
										r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 用另一只手触碰处女肛门及其下方敏感的会阴,`);
									} else {
										r.push(`疯狂地摩擦${his} 未经开发的肛门及其下方敏感的会阴,`);
									}
									r.push(` 绝望地试图得到 ${himself} 高潮。`);
								} else {
									r.push(`uses`);
									if (slave.anus > 2) {
										r.push(`${his} 整只手，形成鸟喙形状,`);
									} else if (slave.anus > 1) {
										r.push(`两根手指`);
									} else {
										r.push(`a finger`);
									}
									r.push(`插入${his}自己的屁股。`);
								}
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`春药，但穿着贞洁笼且无法触碰 ${himself}. ${He} 因极度的性挫败而扭动，拼命试图缓解`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${himself}, 但只是搅动了其中所含的催情剂 ${his}肠道，进一步增强其效果`);
								} else {
									r.push(`${himself}.`);
								}
							}
						} else {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`以便 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`在你面前，${he}用……摩擦${his}的肉棒`);
							if (hasBothArms(slave)) {
								if (canDoAnal(slave) && slave.anus > 0) {
									r.push(`${he} 用另一只手的手指 ${his} 的肛门之前。`);
								} else {
									r.push(`双手。`);
								}
							} else {
								r.push(`${his}的手。`);
							}
							if (canAchieveErection(slave)) {
								r.push(`${His} 的阴茎痛苦地勃起。`);
							} else {
								r.push(`${His} 的阴茎痛苦地肿胀。`);
							}
						}
					} else {
						r.push(`催情剂，并且不被允许自慰，以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你面前，${he}绝望地张开${his}的嘴，${his}`);
						if (slave.boobs >= 300) {
							r.push(`breasts,`);
						} else {
							r.push(`chest,`);
						}
						if (!canDoAnal(slave)) {
							r.push(`and`);
						}
						r.push(`${his}阴部，`);
						if (canDoAnal(slave)) {
							r.push(`和 ${his} 的肛门`);
						}
						r.push(`作为回报，希望有什么东西能诱使你给予 ${him}缓解。`);
						if (slave.chastityPenis) {
							r.push(`${His}贞洁笼痛苦地挤压 ${his} 肉棒。`);
						} else if (canAchieveErection(slave)) {
							r.push(`${His} 的阴茎痛苦地勃起。`);
						} else {
							r.push(`${His} 的阴茎痛苦地肿胀。`);
						}
					}
				} else {
					// no tools
					r.push(`兴奋剂，拥有`);
					if (V.seeDicks > 0) {
						r.push(`没有阴茎和`);
					}
					r.push(`没有阴道，以及`);
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (ignoredRule === 1) {
							r.push(`已忽视 ${his} 的自慰限制，`);
						} else {
							r.push(`被允许自慰，`);
						}
						r.push(`以便 ${he}`);
						if (hasAnyLegs(slave)) {
							r.push(`stands`);
						} else {
							r.push(`sits`);
						}
						r.push(`在你${he}之前`);
						if (canDoAnal(slave)) {
							if (slave.anus === 0) {
								r.push(`一只手玩弄着乳头，同时狂乱地摩擦 ${his} 处女肛门及其下方敏感的会阴，用另一只手，拼命试图让 ${himself} 高潮。`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							} else {
								r.push(`uses`);
								if (slave.anus > 2) {
									r.push(`${his} 整只手，形成鸟喙形状,`);
								} else if (slave.anus > 1) {
									r.push(`两根手指`);
								} else {
									r.push(`a finger`);
								}
								r.push(`插入${his}自己的屁股。`);
								if (slave.inflationType === "aphrodisiac") {
									r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
								}
							}
						} else if (slave.fetish === "boobs") {
							r.push(`狂热地工作${his}坚硬的乳头。`);
						} else {
							r.push(`因极度的性挫败而扭动，拼命试图缓解 ${himself} 尽管 ${his} 肛门贞洁。`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His} 疯狂的尝试迫使 ${his} 鼓胀的腹部淫荡地晃动着，搅起其中所含的催情剂 ${his} 肠道内的催情剂，进一步增强其效果。`);
						}
					} else {
						if (canDoAnal(slave)) {
							r.push(`并且不允许自慰，所以 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`在你面前，${he}绝望地献上${his}的屁眼，希望你能操${his}，那是唯一的真正解脱。`);
						} else {
							r.push(`并被锁上肛门贞操锁，以便 ${he}`);
							if (hasAnyLegs(slave)) {
								r.push(`stands`);
							} else {
								r.push(`sits`);
							}
							r.push(`在你 ${he}绝望地呈上${his} 撅起臀部，希望引诱你将其取下 ${his}贞洁带并取下 ${him} 就在那里。`);
						}
					}
				}
			} else {
				r.push(`${He}'s on`);
				if (!hasAnyArms(slave)) {
					r.push(`春药作用下，但${he}是截肢者，因此无法触碰${himself}。${He}因性欲受挫而扭动。`);
				} else if (slave.rules.release.masturbation === 0 && slave.rules.release.master === 0 && ignoredRule === 0) {
					r.push(`催情剂，但不被允许触摸 ${himself} 也不乞求你释放，以便 ${he}服从你的命令${he} 移动 ${his} 不自在地调整体重。`);
					if (canAchieveErection(slave) && !slave.chastityPenis) {
						r.push(`${His}坚挺的阴茎随着${he}的动作摇摆。`);
					}
				} else if (slave.vagina >= 0 && slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (!canDoVaginal(slave) && slave.chastityPenis) {
							r.push(`春药作用下，但戴着贞操装置，无法触碰${himself}。${He}因性欲受挫而扭动，同时${he}抚弄${his}`);
							if (hasBothArms(slave)) {
								r.push(`hands`);
							} else {
								r.push(`hand`);
							}
							r.push(` 跨越 ${his} 身体。`);
						} else if (canDoVaginal(slave)) {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`所以当${he}服从你的命令时，${he}漫不经心地用……摩擦${his}的小穴`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his}的手。`);
							}
						} else if (!slave.chastityPenis) {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`所以当${he}服从你的命令时，${he}漫不经心地用……摩擦${his}的肉棒`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his}的手。`);
							}
						} else {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`所以当${he}服从你的命令时，${he}漫不经心地摩擦${his}的肉棒`);
							if (hasBothArms(slave)) {
								r.push(`用一只手，同时${he}用另一只手抠弄${his}的小穴。`);
							} else {
								r.push(`和阴道，用 ${his} 的手。`);
							}
						}
					} else {
						r.push(`催情剂，但不被允许触摸 ${himself}, so as ${he}服从你的命令${he} 移动 ${his} 不自在地调整体重。`);
						if (canAchieveErection(slave) && !slave.chastityPenis) {
							r.push(`${His}坚挺的阴茎随着${he}的动作摇摆。`);
						}
					}
				} else if (slave.vagina >= 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (!canDoVaginal(slave)) {
							r.push(`春药作用下，但戴着贞操带，无法触碰${himself}。${He}因性欲受挫而扭动。`);
						} else {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`所以当${he}服从你的命令时，${he}漫不经心地用……摩擦${his}的小穴`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his}的手。`);
							}
						}
					} else {
						r.push(`催情剂，但不被允许触摸 ${himself}, so as ${he}服从你的命令${he} 移动 ${his} 不自在地调整体重。`);
					}
				} else if (slave.dick > 0) {
					if (slave.rules.release.masturbation === 1 || ignoredRule === 1) {
						if (slave.chastityPenis) {
							r.push(`春药作用下，但戴着贞操笼，无法触碰${himself}。${He}因性欲受挫而扭动。`);
						} else {
							r.push(`春药和`);
							if (ignoredRule === 1) {
								r.push(`已忽视 ${his} 的自慰限制，`);
							} else {
								r.push(`被允许自慰，`);
							}
							r.push(`所以当${he}服从你的命令时，${he}漫不经心地用……摩擦${his}的肉棒`);
							if (hasBothArms(slave)) {
								r.push(`一只手，另一只手捏着乳头。`);
							} else {
								r.push(`${his}的手。`);
							}
						}
					} else {
						r.push(`催情剂，但不被允许触摸 ${himself}, so as ${he}服从你的命令${he} 移动 ${his} 不自在地调整体重。`);
						if (canAchieveErection(slave) && !slave.chastityPenis) {
							r.push(`${His}坚挺的阴茎随着${he}的动作摇摆。`);
						}
					}
				} else {
					r.push(`有春药，但拥有`);
					if (V.seeDicks > 0) {
						r.push(`没有阴茎和`);
					}
					r.push(`没有阴道就不能触碰，所以当${he}服从你的命令时，${he}不适地挪动${his}的身体重心。`);
				}
			}
		}
		if (slave.addict.isBetween(0, 3)) {
			r.push(`${He}是一个新的<span class="cyan">春药成瘾者.</span>`);
		} else if (slave.addict.isBetween(0, 10)) {
			r.push(`${He}已被确认为<span class="cyan">春药成瘾者.</span>`);
		} else if (slave.addict > 0) {
			r.push(`${He}完全依赖<span class="cyan">春药，</span>而且你不太可能成功戒掉${him}关掉它们。`);
		}
		return r.join(" ");
	}
};
