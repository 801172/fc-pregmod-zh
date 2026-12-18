App.Interact.fSlaveSlaveDickChoosePartner = class extends App.Interact.BaseChoosePartnerRenderer {
	constructor(slave) {
		super(slave);
		this.intro = `选择将要骑乘 ${this.slave.slaveName} 的奴隶。`;
		this.execute = App.Interact.fSlaveSlaveDick;
	}

	eligible(candidate) {
		/* amp-amp scene is not written */
		return isSlaveAvailable(candidate) && canDoVaginal(candidate) && canStand(candidate);
	}

	renderDetail(candidate, container) {
		if (canImpreg(candidate, this.slave)) {
			App.UI.DOM.appendNewElement("span", container, ` Fertile`, ["green"]);
		}
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {FC.SlaveState} rapist
 * @returns {DocumentFragment}
 */
App.Interact.fSlaveSlaveDick = function(slave, rapist) {
	const el = new DocumentFragment();
	let r = [];
	const {
		He, His,
		he, his, him, himself, hers
	} = getPronouns(slave);

	const {
		He2,
		he2, his2, him2, himself2, hers2
	} = getPronouns(rapist).appendSuffix("2");
	let bottomDrugged;
	let incestMood;

	let dickSize;
	if (slave.dick) {
		if (slave.dick === 1) {
			dickSize = "tiny";
		} else if (slave.dick === 2) {
			dickSize = "tiny";
		} else if (slave.dick === 3) {
			dickSize = "average";
		} else if (slave.dick === 4) {
			dickSize = "big";
		} else if (slave.dick === 5) {
			dickSize = "huge";
		} else if (slave.dick === 6) {
			dickSize = "gigantic";
		} else if (slave.dick === 7) {
			dickSize = "titanic";
		} else if (slave.dick === 8) {
			dickSize = "absurd";
		} else if (slave.dick >= 9) {
			dickSize = "inhuman";
		}
	}

	const isIncest = areRelated(slave, rapist);

	r.push(`你看看那个被绑住的阴茎玩具。`);

	if (slave.fetish === Fetish.MINDBROKEN && slave.career !== "a dairy cow" && slave.career !== "a breeding bull") {
		r.push(`既然 ${slave.slaveName} 精神已经崩溃，束缚除了营造氛围之外没有任何作用。`);
	} else if (slave.devotion > 50) {
		r.push(`既然 ${slave.slaveName} 忠心耿耿，对 ${his} 的束缚更多是为了展示，而非实际用途。`);
	} else if (slave.devotion > 20) {
		r.push(`${slave.slaveName}顺从但并不忠诚，因此${his}的束缚很牢固，这是为了${his}好。`);
	} else {
		r.push(`${slave.slaveName}不太可能自愿服从，已被牢牢绑住，无法挪动超过`);
		if (V.showInches === 2) {
			r.push(`an inch.`);
		} else {
			r.push(`a centimeter.`);
		}
	}

	if (isAmputee(slave)) {
		r.push(`${His}无肢的躯干躺在床上，等待着${rapist.slaveName}。`);
	} else if (tooBigBelly(slave)) {
		r.push(`${His}的巨腹会限制${rapist.slaveName}把${him}纳入体内的体位数量。`);
	} else if (tooBigBreasts(slave)) {
		r.push(`${his} 的乳房重量将 ${him} 无助地压在原地`);
	} else if (tooBigButt(slave)) {
		r.push(`${His}巨大的屁股将 ${his}的骨盆进一步向上推，看起来就像 ${he}在试图 fucking 空气。`);
	} else if (tooBigDick(slave)) {
		r.push(`${His} 的巨大阴茎显然会是个挑战。`);
	} else if (tooBigBalls(slave)) {
		r.push(`${His}巨大的睾丸在这个姿势下可能会有点碍事。`);
	} else if (tooFatSlave(slave)) {
		r.push(`${His} 巨大的肚腩几乎要把${his}吞没。`);
		if (slave.clit >= 4) {
			r.push(`massive clit.`);
		} else {
			r.push(`${dickSize} 肉棒。`);
		}
	}

	if (slave.fetish === Fetish.MINDBROKEN && slave.career !== "a dairy cow" && slave.career !== "a breeding bull") {
		if (slave.energy > 40) {
			r.push(`${slave.slaveName}`);
			r.push(`精神已经崩溃，但有尚可使用的性欲。稍加刺激后，${he}就能进入状态，而${his}本人不会有任何进一步的反应。`);
		} else {
			r.push(`${slave.slaveName}`);
			r.push(`精神崩溃，且${his}的低性欲阻止了${his}`);
			if (slave.clit >= 4) {
				r.push(`massive clit`);
			} else {
				r.push(`${dickSize} penis`);
			}
			r.push(`无法勃起。大量血管扩张剂解决了这个问题，你认为你看到 ${his} 的脸因疼痛而抽搐，但没有进一步的反应。`);
		}
	} else if (slave.fetish === Fetish.MINDBROKEN && slave.career === "a dairy cow") {
		if (slave.energy > 40) {
			r.push(`作为一头性欲旺盛的好奶牛，${slave.slaveName}只需稍加抚摸就会${his}`);
			if (slave.clit >= 4) {
				r.push(`massive clit`);
			} else {
				r.push(`${dickSize} penis`);
			}
			r.push(`勃起。当你松手时，${he} 用一副悲伤的表情发出一声渴望的哞叫，请求你继续下去。`);
		} else {
			r.push(`${slave.slaveName} 可能是一头牛，但 ${his} 极低的性欲让 ${his} 即使被频繁抚摸也大多保持柔软。你给 ${him} 注射血管扩张剂，这样 ${his}`);
			if (slave.clit >= 4) {
				r.push(`massive clit`);
			} else {
				r.push(`${dickSize} cock`);
			}
			r.push(`变得勃起，而${he}因不适而发出哞声，并挣扎着对抗${his}的束缚。`);
			bottomDrugged = 1;
		}
	} else if (slave.fetish === Fetish.MINDBROKEN && slave.career === "a breeding bull") {
		r.push(`${slave.slaveName}，作为一头好公牛，被绑住时就已经勃起了。看来 ${he} 已经知道 ${him} 马上会发生什么。也许牧场的人一直在采样他们的公牛？`);
	} else {
		if (slave.devotion >= -20) {
			if (slave.energy > 40) {
				if (slave.fetishKnown === 1) {
					if (slave.fetish === Fetish.SUBMISSIVE) {
						r.push(`${slave.slaveName}`);
						r.push(`是个公认的顺从者，${he} 被命令躺下接受束缚几秒后，${his}`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} cock`);
						}
						r.push(`已经勃起。${He} 知道 ${he} 将会被使用，无法隐藏 ${his} 的兴奋。`);
					} else if (slave.fetish === "dom") {
						r.push(`${slave.slaveName} 是出了名的支配者，在 ${his} 之前需要一些刺激`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} cock`);
						}
						r.push(`变得坚硬。尽管知道${he}将被使用，${he}仍无法掩饰${his}想要体验另一方感受的好奇心。`);
					} else if (slave.fetish === "masochist") {
						r.push(`${slave.slaveName} 几乎因被紧紧绑住而兴奋起来，身上带着`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} erection`);
						}
						r.push(`一旦你完成。${His}的乳头也变得坚硬，而${he}则挣扎着对抗${his}的束缚，让它们更深地陷入${him}中。`);
					} else if (slave.fetish === "sadist") {
						r.push(`${slave.slaveName} 是个虐待狂，它把 ${himself} 放在 ${he} 完全不想被放在的位置才能达到高潮。很明显 ${he} 很快不会被激发出欲望，所以你给 ${him} 注射血管扩张剂，这样 ${his}`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} cock`);
						}
						r.push(`变得勃起并希望${he}至少能从这次被支配的经历中学到一些东西。`);
						bottomDrugged = 1;
					} else if (slave.fetish === "humiliation") {
						r.push(`${slave.slaveName}喜欢被羞辱，被命令赤裸地躺在床上被绑住后，因${his}而变得满脸通红，充满兴奋。`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} cock`);
						}
						r.push(`因即将被当作玩具使用而兴奋得阵阵悸动。`);
					} else if (slave.fetish === "pregnancy" && FutureSocieties.isActive('FSRepopulationFocus') && canPenetrate(slave)) {
						r.push(`${slave.slaveName} 放下对怀孕的思考，在你的摩天大楼中，大多数女性都怀孕或处于生育期。${He} 知道某人的阴道很快就会围绕着 ${his} ${dickSize} 的阴茎，显然沉浸在 ${his} 的幻想中，而 ${his} 的阴茎则勃起颤动。`);
					}
				} else if (slave.attrXX > 65) {
					r.push(`${slave.slaveName} 有良好的性欲，喜欢阴道，即使在 ${he} 的 ${his} 完全被束缚之前也是如此。`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} cock`);
					}
					r.push(`因期待而悸动不已。`);
				} else {
					r.push(`尽管${his}有充分的性欲，但由于${slave.slaveName}对 pussy 没有兴趣，所以${he}在${his}之前需要一些手动刺激。`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} cock`);
					}
					r.push(`stands erect.`);
				}
			} else {
				if (slave.attrXX > 65) {
					r.push(`${slave.slaveName} 并不以 ${his} 高的性欲著称，但因为 ${he} 喜欢阴道，只要稍微挑逗一下 ${his} 就会起作用。`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} cock`);
					}
					r.push(`erect and ready.`);
				} else {
					r.push(`${slave.slaveName} 性欲不高，而且对女奴隶也没有兴趣。在 ${his} 根部注射一剂血管扩张剂`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} cock`);
					}
					r.push(`使${him}迅速进入痛苦的准备状态，而不自然的疼痛让${him}挣扎着拉扯${his}的束缚。`);
					bottomDrugged = 1;
				}
			}
		} else {
			if (slave.energy > 60) {
				if (slave.attrXX > 65) {
					r.push(`虽然${slave.slaveName}不喜欢当奴隶，但${his}强烈的性欲和对阴道的喜爱让${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} erection`);
					}
					r.push(`尽管${his}有负面情绪，仍准备好做爱。`);
				} else {
					r.push(`${slave.slaveName}不喜欢当奴隶，也不被女人吸引，但${his}性欲高涨，只需简单挑逗就能让${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} cock`);
					}
					r.push(`准备好做爱。`);
				}
			} else {
				r.push(`${slave.slaveName} 不喜欢当奴隶，而由于性欲不高，${he} 能够抵抗刺激并保持阴茎柔软。一小剂血管扩张剂改变了这种情况，${he} 咬牙忍受痛苦，徒劳地挣扎着对抗 ${his} 的束缚，而 ${his}`);
				if (slave.clit >= 4) {
					r.push(`massive clit`);
				} else {
					r.push(`${dickSize} cock`);
				}
				r.push(`becomes painfully hard.`);
				bottomDrugged = 1;
			}
		}
	}

	App.Events.addParagraph(el, r);
	r = [];

	r.push(`你把${rapist.slaveName}叫进房间。`);

	App.Events.addParagraph(el, r);
	r = [];

	if (slave.fetish === Fetish.MINDBROKEN && slave.career !== "a dairy cow" && slave.career !== "a breeding bull") {
		r.push(`${slave.slaveName}甚至没有注意到`);
		if (isIncest) {
			if (slave.father === rapist.ID && slave.mother === rapist.ID) {
				r.push(`那个既是${his}母亲又是${his}父亲的奴隶，`);
			} else if (rapist.mother === slave.ID || rapist.father === slave.ID) {
				r.push(`${his} 自己的 ${relativeTerm(slave, rapist)}，`);
			} else if (slave.mother === rapist.ID) {
				r.push(`${his} own mother,`);
			} else if (slave.father === rapist.ID) {
				r.push(`让${him}受孕的奴隶，`);
			} else {
				r.push(`${his} ${relativeTerm(slave, rapist)},`);
			}
		} else {
			r.push(`the other slave,`);
		}
		r.push(`只是静静地躺着。`);
	} else if (slave.fetish === Fetish.MINDBROKEN && (slave.career === "a dairy cow" || slave.career === "a breeding bull")) {
		if (isIncest) {
			r.push(`${slave.slaveName}简单的头脑甚至不承认${rapist.slaveName}是`);
			if (slave.father === rapist.ID && slave.mother === rapist.ID) {
				r.push(`那个既是${his}母亲又是${his}父亲的奴隶，`);
			} else if (rapist.mother === slave.ID || rapist.father === slave.ID) {
				r.push(`${his} 自己的 ${relativeTerm(slave, rapist)}，`);
			} else if (slave.mother === rapist.ID) {
				r.push(`${his} own mother,`);
			} else if (slave.father === rapist.ID) {
				r.push(`让${him}受孕的奴隶，`);
			} else {
				r.push(`${his} ${relativeTerm(slave, rapist)},`);
			}
		} else {
			r.push(`${slave.slaveName}`);
			if (canSee(slave)) {
				r.push(`sees`);
			} else if (canHear(slave)) {
				r.push(`hears`);
			} else {
				r.push(`dimly acknowledges`);
			}
			r.push(`这个新来者，以${his}简单的头脑`);
		}
		r.push(`${he}只知道他们有一个阴道和${his}`);
		if (slave.clit >= 4) {
			r.push(`swollen clit`);
		} else {
			r.push(`${dickSize} penis`);
		}
		r.push(`已经竖起。自然地，${he}似乎相当渴望将它们组合在一起。`);
		incestMood = "Bottom";
	} else {
		r.push(`${slave.slaveName} 完全赤裸且`);
		if (canSee(slave)) {
			r.push(`looking up at`);
		} else {
			r.push(`waiting in front of`);
		}
		if (isIncest) {
			if (slave.father === rapist.ID && slave.mother === rapist.ID) {
				r.push(`那个既是${his}母亲又是${his}父亲的奴隶，`);
			} else if (rapist.mother === slave.ID || rapist.father === slave.ID) {
				r.push(`${his} 自己的 ${relativeTerm(slave, rapist)}，`);
			} else if (slave.mother === rapist.ID) {
				r.push(`${his} own mother,`);
			} else if (slave.father === rapist.ID) {
				r.push(`让${him}受孕的奴隶，`);
			} else {
				r.push(`${his} ${relativeTerm(slave, rapist)},`);
			}
			if (slave.sexualQuirk === "perverted" || slave.behavioralQuirk === "sinful") {
				incestMood = "Bottom";
				r.push(`无法隐藏${his}对即将到来的强烈兴奋`);
				if (rapist.sexualQuirk === "perverted") {
					r.push(`perverted`);
				} else {
					r.push(`sinful`);
				}
				r.push(`act.`);
				if (canSee(slave)) {
					r.push(`${His} 的眼睛紧盯着 ${rapist.slaveName} 的阴道，而`);
				}
				r.push(`${rapist.slaveName}能听到${him}期待地呻吟${(!canSee(slave)) ? ", which surprises the blind slave" : ""}。`);
			} else if (slave.relationshipTarget === rapist.ID && slave.relationship > 2) {
				incestMood = "二者";
				r.push(`但既然她们已经处于性关系中，${he}只是露出放松的微笑，而${he}则等着${rapist.slaveName}骑上${him}。`);
			} else {
				if (slave.devotion > 95) {
					incestMood = "Bottom";
					r.push(`但${his}对奴役的深深接受意味着${he}渴望取悦你，`);
					if (slave.clit >= 4) {
						r.push(`离开 ${his} 巨大的阴唇充血.`);
					} else {
						r.push(`让${his}${dickSize}的阴茎滴出前列腺液。`);
					}
				} else if (slave.devotion > 60) {
					r.push(`并且明显在保持${himself}坚硬和承认乱伦之间挣扎。一小剂血管扩张剂加上${his}强烈的取悦你的欲望，应该能让${his}保持`);
					if (slave.clit >= 4) {
						r.push(`clit`);
					} else {
						r.push(`penis`);
					}
					r.push(`愿意尝试${rapist.slaveName}。`);
					incestMood = "BottomFragile";
				} else {
					if (!bottomDrugged) {
						r.push(`而当${him}明白过来，${rapist.slaveName}才是要骑上${him}的那一方时，${his}`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} penis`);
						}
						r.push(`退缩了。直接注射血管扩张剂改变了这一点，让 ${him} 重新恢复准备状态，令 ${his} 感到恐惧。`);
						bottomDrugged = 1;
					} else {
						r.push(`而令${his}恐惧的是，${he}被注射的药物让${his}一直`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} penis`);
						}
						r.push(`ready and waiting.`);
					}
				}
			}
		} else {
			if (slave.relationshipTarget === rapist.ID) {
				r.push(`${his} ${relationshipTerm(rapist)},`);
				if (slave.relationship > 2) {
					r.push(`但既然她们已经处于性关系中，${he}只是露出放松的微笑，而${he}则等着${rapist.slaveName}骑上${him}。`);
				} else if (slave.partners.has(rapist.ID)) {
					r.push(`但由于他们以前已经做过，${he}只是露出放松的微笑，而${he}则等着${rapist.slaveName}骑上${him}。`);
				} else {
					r.push(`是 ${he} 还没有发生过性关系的人。${He} 紧张地微笑，而 ${he} 则等待着 ${rapist.slaveName} 骑上 ${him}。`);
				}
			} else if (slave.rivalryTarget === rapist.ID) {
				r.push(`${his} ${rivalryTerm(rapist)}, ${rapist.slaveName}.`);
				if (slave.partners.has(rapist.ID)) {
					r.push(`它们过去已经发生过性关系，从 ${his} 的反应来看，是不情愿的。一个`);
				} else {
					r.push(`${He}不太喜欢接下来要发生的事，但一个`);
				}
				r.push(`直接注射血管扩张剂解决了这个问题，迫使 ${him} 进入兴奋状态，令 ${his} 十分懊恼。`);
			} else if (slave.origBodyOwnerID === rapist.ID) {
				r.push(`${rapist.slaveName}，寄居在 ${his} 原本的身体里。`);
				if (slave.sexualQuirk === "perverted") {
					r.push(`${He}够变态，竟会因为被${his}自己的形态骑上身而兴奋，`);
					if (slave.clit >= 4) {
						r.push(`离开 ${his} 巨大的阴唇充血.`);
					} else {
						r.push(`让${his}${dickSize}的阴茎滴出前列腺液。`);
					}
				} else if (slave.devotion > 95) {
					r.push(`${His} 对奴役的深度接受意味着${he}渴望取悦你，`);
					if (slave.clit >= 4) {
						r.push(`离开 ${his} 巨大的阴唇充血，`);
					} else {
						r.push(`让${his}${dickSize}的阴茎滴出前列腺液，`);
					}
					r.push(`尽管操弄自己身体的感觉很奇怪。`);
				} else if (slave.devotion > 60) {
					r.push(`${He} 显然在努力保持 ${himself} 的坚硬，同时承认 ${he} 被期望去 fuck ${his} 前任的身体。一小剂量的血管扩张剂和 ${his} 非常令人印象深刻的想要取悦你的欲望应该能让 ${his} 保持状态`);
					if (slave.clit >= 4) {
						r.push(`clit`);
					} else {
						r.push(`penis`);
					}
					r.push(`at attention.`);
				} else {
					if (!bottomDrugged) {
						r.push(`一旦${him}清楚地意识到"${he}"将是骑上${him}的那个人，${his}`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} penis`);
						}
						r.push(`退缩了。直接注射血管扩张剂改变了这一点，让 ${him} 重新恢复准备状态，令 ${his} 感到恐惧。`);
						bottomDrugged = 1;
					} else {
						r.push(`令 ${his} 自己恐惧的是，${he} 被注射的药物使 ${his} 一直保持下去`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} penis`);
						}
						r.push(`ready and waiting.`);
					}
				}
			} else {
				r.push(`${his} chosen partner.`);
				if (slave.devotion > 95) {
					r.push(`${His} 对奴役的深度接受意味着${he}渴望取悦你，`);
					if (slave.clit >= 4) {
						r.push(`离开 ${his} 巨大的阴唇充血，`);
					} else {
						r.push(`让${his}${dickSize}的阴茎滴出前列腺液，`);
					}
					r.push(`渴望${rapist.slaveName}。`);
				} else if (slave.devotion > 60) {
					r.push(`${He}足够渴望取悦你，以至于${his}`);
					if (slave.clit >= 4) {
						r.push(`clit`);
					} else {
						r.push(`penis`);
					}
					r.push(`正立正等待着${rapist.slaveName}。`);
				} else {
					if (!bottomDrugged) {
						r.push(`一旦${him}清楚地意识到${rapist.slaveName}将是骑乘${him}的那个人，${his}`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} penis`);
						}
						r.push(`退缩萎缩。直接注射血管扩张剂可以改变这一点，让${him}恢复到应有的硬度。`);
						bottomDrugged = 1;
					} else {
						r.push(`令 ${his} 自己恐惧的是，${he} 被注射的药物使 ${his} 一直保持下去`);
						if (slave.clit >= 4) {
							r.push(`massive clit`);
						} else {
							r.push(`${dickSize} penis`);
						}
						r.push(`ready and waiting.`);
					}
				}
			}
		}
	}

	App.Events.addParagraph(el, r);
	r = [];

	if (rapist.fetish === Fetish.MINDBROKEN && rapist.career !== "a dairy cow" && rapist.career !== "a breeding bull") {
		r.push(`${rapist.slaveName}茫然地盯着，需要特意引导才能跨坐到${slave.slaveName}身上。`);
		if (isIncest) {
			r.push(`当然，${he2}甚至没有意识到即将发生的乱伦。`);
		}
		if (slave.fetish === Fetish.MINDBROKEN && slave.career !== "a dairy cow" && slave.career !== "a breeding bull") {
			r.push(`由于两个奴隶基本上都成了植物人，这场性爱演示正变得相当刻意。该有的部位都在，但演员们不会为这场表演贡献多少。`);
		}
	} else if (rapist.fetish === Fetish.MINDBROKEN && (rapist.career === "a dairy cow")) {
		r.push(`${rapist.slaveName} 看到`);
		if (slave.clit >= 4) {
			r.push(`massive clit`);
		} else {
			r.push(`${dickSize} penis`);
		}
		r.push(`准备就绪并等待，很快就明白了${he2}为何而来。${He2}在你阻止${him2}并轻拍${his2}的屁股之前，就先吃掉了${his2}。几秒钟的思考后，${he2}跨坐在${slave.slaveName}的臀部上，发出一声‘哞’。`);
		if (isIncest) {
			r.push(`自然，既然${he2}认为${he2}是一头奶牛，乱伦对${him2}来说毫无意义。`);
		}
	} else if (rapist.fetish === Fetish.MINDBROKEN && (rapist.career === "a breeding bull")) {
		r.push(`${rapist.slaveName} 看到`);
		if (slave.clit >= 4) {
			r.push(`massive clit`);
		} else {
			r.push(`${dickSize} penis`);
		}
		r.push(`已经准备好并等待着，但还不太清楚该如何处理它。毕竟，${He2} 被教导在思考时使用 ${his2} 的阴茎。花了好几分钟才让 ${him2} 有意识地跨坐在 ${slave.slaveName} 的臀部上，意图让 ${his2} 的阴道被穿透。`);
		if (isIncest) {
			r.push(`自然地，由于${he2}认为${he2}是一头繁殖公牛，乱伦对${him2}来说毫无意义。`);
		}
	} else {
		r.push(`${rapist.slaveName} sees`);
		if (isIncest) {
			if (rapist.father === slave.ID && rapist.mother === slave.ID) {
				r.push(`那个既是${his2}母亲又是${his2}父亲的奴隶`);
			} else if (slave.mother === rapist.ID || slave.father === rapist.ID) {
				r.push(`${his2}自己的${relativeTerm(rapist, slave)}`);
			} else if (rapist.mother === slave.ID) {
				r.push(`${his2} own mother`);
			} else if (rapist.father === slave.ID) {
				r.push(`让${him2}受孕的奴隶`);
			} else {
				r.push(`${his2} ${relativeTerm(rapist, slave)}`);
			}
			r.push(`tied to the bed,`);
			if (rapist.sexualQuirk === "perverted" || rapist.behavioralQuirk === "sinful") {
				if (incestMood === "Bottom") {
					r.push(`并且无法隐藏 ${his2}`);
					if (rapist.sexualQuirk === "perverted") {
						r.push(`perverted`);
					} else {
						r.push(`sinful`);
					}
					r.push(`他们交换眼神时激起的兴奋感。`);
					incestMood = "二者";
				} else {
					incestMood = "Top";
					r.push(`并对他们震惊的表情感到异常兴奋，`);
					if (rapist.sexualQuirk === "perverted") {
						r.push(`perverted`);
					} else {
						r.push(`sinful`);
					}
					r.push(`incest to come.`);
				}
			} else if (rapist.relationshipTarget === slave.ID && rapist.relationship > 2) {
				r.push(`并不由自主地舔了舔 ${his2} 的嘴唇。`);
			} else {
				if (rapist.devotion > 95) {
					if (incestMood === "Bottom") {
						r.push(`以及 ${his} 明显的欲望。由于 ${he2} 是你完美的奴隶， ${his2} 的阴道很快就会因兴奋而泛红。`);
						incestMood = "二者";
					} else {
						incestMood = "Top";
						r.push(`以及 ${his} 焦虑的表情。 ${rapist.slaveName} 看起来很兴奋，并决心向 ${him} 展示一个合格奴隶应有的表现。`);
					}
				} else if (rapist.devotion > 60) {
					if (incestMood === "BottomFragile") {
						incestMood = "";
					}
					r.push(`在弄清楚他们和 ${he2} 一样只是表面准备好的之后，决定 ${himself2} 忘记他们之间的关系，以保持兴奋。`);
				} else {
					r.push(`而且无法掩饰掠过 ${his2} 脸上的惊恐表情。你向 ${him2} 保证，这正是 ${he2} 必须做的事。`);
					if (incestMood === "Bottom") {
						r.push(`令${his2}愈发厌恶的是，${he2}能看出${slave.slaveName}的`);
						if (slave.clit >= 4) {
							r.push(`erect clit`);
						} else {
							r.push(`${dickSize} erection`);
						}
						r.push(`尽管是血亲，仍表现出真实的兴奋`);
					} else {
						r.push(`${He2}或许可以从以下事实中得到慰藉：……的主人`);
						if (slave.clit >= 4) {
							r.push(`erect clit`);
						} else {
							r.push(`${dickSize} erection`);
						}
						r.push(`被展示出来时似乎也不怎么兴奋。`);
					}
				}
			}
		} else {
			if (slave.relationshipTarget === rapist.ID) {
				r.push(`${his} ${relationshipTerm(rapist)}`);
			} else if (slave.rivalryTarget === rapist.ID) {
				r.push(`${his} ${rivalryTerm(rapist)}`);
			} else if (slave.origBodyOwnerID === rapist.ID) {
				r.push(`${his} former body`);
			} else {
				r.push(`${slave.slaveName}`);
			}
			r.push(`tied to the bed,`);
			if ((rapist.relationshipTarget === slave.ID && rapist.relationship > 2) || rapist.rivalryTarget === slave.ID) {
				r.push(`并不由自主地舔了舔 ${his2} 的嘴唇。`);
			} else {
				if (rapist.devotion > 95) {
					if (incestMood === "Bottom") {
						r.push(`以及 ${his2} 明显的欲望。由于 ${he2} 是你完美的奴隶， ${his2} 的阴道很快就会因兴奋而泛红。`);
						incestMood = "二者";
					} else {
						incestMood = "Top";
						r.push(`以及 ${his} 焦虑的表情。 ${rapist.slaveName} 看起来很兴奋，并决心向 ${him} 展示一个合格奴隶应有的表现。`);
					}
				} else if (rapist.devotion > 20) {
					if (incestMood === "BottomFragile") {
						incestMood = "";
					}
					r.push(`在意识到她们和${he2}一样只是表面上有所准备之后，${himself2}决心试着让它变得愉快。`);
				} else {
					r.push(`而且无法掩饰掠过 ${his2} 脸上的惊恐表情。你向 ${him2} 保证，这正是 ${he2} 必须做的事。`);
					if (incestMood === "Bottom") {
						r.push(`令${his2}愈发厌恶的是，${he2}能看出${slave.slaveName}的`);
						if (slave.clit >= 4) {
							r.push(`erect clit`);
						} else {
							r.push(`${dickSize} erection`);
						}
						r.push(`尽管${his2}不愿意，却展示了真实的兴奋。`);
					} else {
						r.push(`${He2}或许可以从以下事实中得到慰藉：……的主人`);
						if (slave.clit >= 4) {
							r.push(`erect clit`);
						} else {
							r.push(`${dickSize} erection`);
						}
						r.push(`被展示出来时似乎也不怎么兴奋。`);
					}
				}
			}
		}

		if (incestMood === "Top" || incestMood === "二者" || !(isIncest)) {
			if (rapist.fetishKnown === 1) {
				if (rapist.fetish === Fetish.SUBMISSIVE) {
					r.push(`${rapist.slaveName}通常更喜欢在某个有`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} cock`);
					}
					r.push(`就像那样，这在${his2}的表情中很明显。知道${he2}是奉某人的命令骑乘，几乎是唯一能迎合${his2}癖好的细节。`);
				} else if (rapist.fetish === "dom") {
					r.push(`${rapist.slaveName}无法掩饰${his2}那霸道的笑容，对着`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} cock`);
					}
					r.push(`被绑起来并呈递给${him2}。对${him2}来说，处于上位并掌控一切才能达到高潮，而你刚刚给了${him2}一个很好的人类阴茎来主宰。`);
				} else if (rapist.fetish === "masochist") {
					r.push(`${rapist.slaveName} 通常更喜欢成为被虐待的一方，从 ${his2} 失望的反应中可以看出这一点，当 ${he2} 考虑着那`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} erection`);
					}
					r.push(`tied before ${him2}. 也许 ${he2} can delude ${himself2} 误以为这是针对⟦0⟧的否认扮演游戏 ${himself2} 并享受这具人肉假阳具，或者也许并不。`);
				} else if (rapist.fetish === "sadist") {
					r.push(`${rapist.slaveName} 是个虐待狂，看到一个人造阴茎绑在城镇上供 ${him2} 滥用和享受，让 ${him2} 几乎兴奋得喘不过气来。${he2} 对你充满虔诚的狂喜表情清楚地表明，${he2} 会享受 ${himself2}，不管过程如何`);
					if (slave.clit >= 4) {
						r.push(`massive clit's`);
					} else {
						r.push(`${dickSize} cock's`);
					}
					r.push(`owner feels.`);
				} else if (rapist.fetish === "humiliation") {
					r.push(`${rapist.slaveName} 通常喜欢被羞辱，而你知道 ${he2} 希望在这里能交换一下角色。尽管如此，让 ${his2} ${getWrittenTitle(rapist)} 命令 ${him2} 去取下 ${himself2} 身下 ${him2} 的人类假阴茎，这在性方面还是相当刺激的。`);
				}
			}
		}
	}

	App.Events.addParagraph(el, r);
	r = [];

	if (slave.devotion < -20 && rapist.devotion < -20) {
		r.push(`既然你有两个被束缚的奴隶，那么所有的工作都得由你来完成。由于${slave.slaveName}已经躺在了床上，你将${rapist.slaveName}的阴蒂摆到合适的位置。这两个奴隶在你抽打${rapist.slaveName}的屁股并承诺要给${him2}更多的同样待遇，直到${he2}开始行动之前，都不会再有任何动作。${rapist.slaveName}开始非常缓慢地将${himself2}向下压，每次${slave.slaveName}的阴茎触碰到${his2}的女性部位时，都会退回来。在观看这令人悲伤的表演一段时间后，你抓住${him2}的臀部，将${him2}猛地压到${slave.slaveName}身上，用一次令人尖叫的动作将${him2}完全插入。`);
		if (rapist.vagina === 0) { /* losing virginity */
			if (rapist.devotion > 20) {
				r.push(`${rapist.slaveName} 没有评论就接受了你的命令，并将 ${his2} 的处女阴户放在 ${slave.slaveName} 准备好的位置上。`);

				if (slave.clit >= 4) {
					r.push(`massive clit.`);
				} else {
					r.push(`${dickSize} 鸡巴。`);
				}
				r.push(`<span class="devotion inc">${rapist.slaveName} 因此被进一步奴役 </span>，通过这种应用 ${his2} 身体的方式，自然地 <span class="lime"> 会在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 10;
			} else if (rapist.devotion >= -20) {
				r.push(`${rapist.slaveName} 显然对失去……的想法很不高兴 ${his2} pearl of great price to ${slave.slaveName}; this probably isn't what ${he2} imagined ${his2} 第一次真正的性爱会是什么样。 ${He2} fears ${he2} might get pregnant. Nevertheless, <span class="devotion inc">${he} is further broken to slavery</span> by this application of ${his2} body, which naturally <span class="lime">breaks in ${his2} 小穴。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 4;
			} else {
				r.push(`正如你所预料的，${rapist.slaveName} 拒绝给予 ${slave.slaveName} ${his2} 处女膜。然而，由于 ${rapist.slaveName} 被束缚，${his2} 的抵抗只表现为 <span class="mediumorchid"> 恐怖的泪水 </span> 和 <span class="trust dec"> 害怕的恳求。</span> 自然地，这种残酷的行为 <span class="lime"> 在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion -= 5;
				rapist.trust -= 5;
			}
			if (rapist.mother === slave.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his} 的眼睛睁大，${he} 感受到柔软的阴道褶皱——正是 ${his} ${relativeTerm(slave, rapist)} 的——拥抱着 ${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} ${relativeTerm(slave, rapist)} 的阴道里。`);
				}
			} else if (slave.mother === rapist.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his}的眼睛睁大了，${he}感受到柔软的阴唇——正是${his}母亲的——温柔地拥抱${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} 母亲的阴道中。`);
				}
			}
		}/* closes losing virginity */
		r.push(`之后 ${rapist.slaveName} 似乎更配合了，你只需偶尔用电击刺激他们，让他们保持更快的节奏。两个奴隶都怨恨你逼他们做的事，并因此害怕你。`);
	} else if (rapist.fetish === "sadist" && rapist.fetishStrength > 20 && slave.devotion < -20) {
		r.push(`你告诉咧嘴笑着的${rapist.slaveName}，${slave.slaveName}的`);
		if (slave.clit >= 4) {
			r.push(`massive clit`);
		} else {
			r.push(`${dickSize} dick`);
		}
		r.push(`就是 ${hers2}。奴隶生活已经影响到了 ${rapist.slaveName}，以至于 ${he2} 非常渴望为了 ${his2} 的愉悦而伤害和强奸另一个奴隶。`);
		if (rapist.vagina === 0) { /* losing virginity */
			if (rapist.devotion > 20) {
				r.push(`${rapist.slaveName} 没有评论就接受了你的命令，并将 ${his2} 的处女阴户放在 ${slave.slaveName} 准备好的位置上。`);

				if (slave.clit >= 4) {
					r.push(`massive clit.`);
				} else {
					r.push(`${dickSize} 鸡巴。`);
				}
				r.push(`<span class="devotion inc">${rapist.slaveName} 因此被进一步奴役 </span>，通过这种应用 ${his2} 身体的方式，自然地 <span class="lime"> 会在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 10;
			} else if (rapist.devotion >= -20) {
				r.push(`${rapist.slaveName} 显然对失去……的想法很不高兴 ${his2} pearl of great price to ${slave.slaveName}; this probably isn't what ${he2} imagined ${his2} 第一次真正的性爱会是什么样。 ${He2} fears ${he2} might get pregnant. Nevertheless, <span class="devotion inc">${he} is further broken to slavery</span> by this application of ${his2} body, which naturally <span class="lime">breaks in ${his2} 小穴。</span>`);

				rapist.vagina = 1;
				rapist.devotion += 4;
			} else {
				r.push(`正如你所预料的，${rapist.slaveName} 拒绝给予 ${slave.slaveName} ${his2} 处女膜。然而，由于 ${rapist.slaveName} 被束缚，${his2} 的抵抗只表现为 <span class="mediumorchid"> 恐怖的泪水 </span> 和 <span class="trust dec"> 害怕的恳求。</span> 自然地，这种残酷的行为 <span class="lime"> 在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion -= 5;
				rapist.trust -= 5;
			}
			if (rapist.mother === slave.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his} 的眼睛睁大，${he} 感受到柔软的阴道褶皱——正是 ${his} ${relativeTerm(slave, rapist)} 的——拥抱着 ${his}`);

					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} ${relativeTerm(slave, rapist)} 的阴道里。`);
				}
			} else if (slave.mother === rapist.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his}的眼睛睁大了，${he}感受到柔软的阴唇——正是${his}母亲的——温柔地拥抱${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} 母亲的阴道中。`);
				}
			}
		}/* closes losing virginity */

		r.push(`${He2} 立刻开始和 ${him} 玩耍，拍打、捏掐并舔舐 ${his} 的乳房，同时在粗壮的阴茎上跳跃。偶尔 ${he2} 会停下来，通过痛苦地挤压和拍打敏感的阴茎来拒绝让 ${slave.slaveName} 射精。到这次会面结束时，${slave.slaveName} 被虐待和压抑的阴茎已经向满足的 ${rapist.slaveName} 射出了数次巨大而痛苦的精液，让 ${him} 躺在床上，因恐怖和 <span class="health dec"> 极度的疲惫而颤抖，</span> 而 ${rapist.slaveName} 则趁机继续痛苦地折磨 ${him}。`);

		healthDamage(slave, 10);
		seX(slave, "penetrative", rapist, "vaginal", 3);
	} else if (slave.devotion < -20) {
		r.push(`由于你的阴茎奴隶被束缚住了，你命令 ${rapist.slaveName} 跪在床铺上，趴在 ${slave.slaveName} 上，然后将 ${his2} 的阴道摆好位置。${slave.slaveName} 不合作，所以你用棍棒和拍打 ${him}，直到 ${he} 开始急切地将 ${his} 的阴茎插入 ${rapist.slaveName}。`);
		if (rapist.vagina === 0) { /* losing virginity */
			if (rapist.devotion > 20) {
				r.push(`${rapist.slaveName} 没有评论就接受了你的命令，并将 ${his2} 的处女阴户放在 ${slave.slaveName} 准备好的位置上。`);
				if (slave.clit >= 4) {
					r.push(`massive clit.`);
				} else {
					r.push(`${dickSize} 鸡巴。`);
				}
				r.push(`<span class="devotion inc">${rapist.slaveName} 因此被进一步奴役 </span>，通过这种应用 ${his2} 身体的方式，自然地 <span class="lime"> 会在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 10;
			} else if (rapist.devotion >= -20) {
				r.push(`${rapist.slaveName} 显然对失去……的想法很不高兴 ${his2} pearl of great price to ${slave.slaveName}; this probably isn't what ${he2} imagined ${his2} 第一次真正的性爱会是什么样。 ${He2} fears ${he2} might get pregnant. Nevertheless, <span class="devotion inc">${he} is further broken to slavery</span> by this application of ${his2} body, which naturally <span class="lime">breaks in ${his2} 小穴。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 4;
			} else {
				r.push(`正如你所预料的，${rapist.slaveName} 拒绝给予 ${slave.slaveName} ${his2} 处女膜。然而，由于 ${rapist.slaveName} 被束缚，${his2} 的抵抗只表现为 <span class="mediumorchid"> 恐怖的泪水 </span> 和 <span class="trust dec"> 害怕的恳求。</span> 自然地，这种残酷的行为 <span class="lime"> 在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion -= 5;
				rapist.trust -= 5;
			}
			if (rapist.mother === slave.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his} 的眼睛睁大，${he} 感受到柔软的阴道褶皱——正是 ${his} ${relativeTerm(slave, rapist)} 的——拥抱着 ${his}`);

					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} ${relativeTerm(slave, rapist)} 的阴道里。`);
				}
			} else if (slave.mother === rapist.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his}的眼睛睁大了，${he}感受到柔软的阴唇——正是${his}母亲的——温柔地拥抱${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} 母亲的阴道中。`);
				}
			}
		}/* closes losing virginity */
		r.push(`不久之后，${slave.slaveName}就达到了高潮。${He}憎恨你让${him}所做的事情，并因此害怕你。`);
	} else if (rapist.fetish === "dom" && rapist.fetishStrength > 20 && rapist.devotion > 20) {
		r.push(`你告诉好色的${rapist.slaveName}，${slave.slaveName}的`);

		if (slave.clit >= 4) {
			r.push(`massive clit`);
		} else {
			r.push(`${dickSize} dick`);
		}
		r.push(`是所有${hers2}。奴隶生活已经如此影响了${rapist.slaveName}，以至于${he2}非常渴望为了${his2}的愉悦而强奸另一个奴隶。`);
		if (rapist.vagina === 0) {
			r.push(`无需进一步的指示，${rapist.slaveName}将${his2}的处女阴部放在${slave.slaveName}等待的……`);
			if (slave.clit >= 4) {
				r.push(`clit-dick,`);
			} else {
				r.push(`${dickSize} dick,`);
			}
			r.push(`缓慢地刺入 ${himself2}，并挑逗 ${his2} 被束缚的受害者。这个行为 <span class="lime"> 在 ${his2} 的阴道中 </span>。`);
			rapist.vagina = 1;
			rapist.fetishStrength += 1;
		}
		r.push(`${He2} 立刻开始与 ${him} 玩耍，抚摸、捏弄并舔舐，同时在粗壮的阴茎上跳动。偶尔 ${he2} 会停下来，拒绝让 ${slave.slaveName} 达到高潮，逗弄 ${him}，并完全享受着 ${his2} 主导的角色。`);
		if (slave.dick > 0) {
			if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`到课程结束时， ${slave.slaveName}被虐待的阴茎已经射出大量精液进入 ${rapist.slaveName}欢迎的阴道中。 ${He}很高兴被支配。`);
			} else {
				r.push(`到课程结束时，${slave.slaveName}被虐待和压抑的阴茎射出了一大团精液，令${his}感到恐惧和怨恨，射进了${rapist.slaveName}那幸福满足的体内。`);
			}
		}
	} else if (rapist.energy > 95 && rapist.devotion > 20) {
		r.push(`你告诉好色的${rapist.slaveName}，${slave.slaveName}的`);

		if (slave.clit >= 4) {
			r.push(`massive clit`);
		} else {
			r.push(`${dickSize} dick`);
		}
		r.push(`全部都是${hers}。奴隶的生活已经影响到了${rapist.slaveName}，以至于${he2}非常渴望强奸另一个奴隶，仅仅为了这种变态的新奇感。`);
		if (rapist.vagina === 0) { /* losing virginity */
			if (rapist.devotion > 20) {
				r.push(`${rapist.slaveName} 没有评论就接受了你的命令，并将 ${his2} 的处女阴户放在 ${slave.slaveName} 准备好的位置上。`);
				if (slave.clit >= 4) {
					r.push(`massive clit.`);
				} else {
					r.push(`${dickSize} 鸡巴。`);
				}
				r.push(`<span class="devotion inc">${rapist.slaveName} 因此被进一步奴役 </span>，通过这种应用 ${his2} 身体的方式，自然地 <span class="lime"> 会在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 10;
			} else if (rapist.devotion >= -20) {
				r.push(`${rapist.slaveName} 显然对失去……的想法很不高兴 ${his2} pearl of great price to ${slave.slaveName}; this probably isn't what ${he2} imagined ${his2} 第一次真正的性爱会是什么样。 ${He2} fears ${he2} might get pregnant. Nevertheless, <span class="devotion inc">${he} is further broken to slavery</span> by this application of ${his2} body, which naturally <span class="lime">breaks in ${his2} 小穴。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 4;
			} else {
				r.push(`正如你所预料的，${rapist.slaveName} 拒绝给予 ${slave.slaveName} ${his2} 处女膜。然而，由于 ${rapist.slaveName} 被束缚，${his2} 的抵抗只表现为 <span class="mediumorchid"> 恐怖的泪水 </span> 和 <span class="trust dec"> 害怕的恳求。</span> 自然地，这种残酷的行为 <span class="lime"> 在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion -= 5;
				rapist.trust -= 5;
			}
			if (rapist.mother === slave.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his} 的眼睛睁大，${he} 感受到柔软的阴道褶皱——正是 ${his} ${relativeTerm(slave, rapist)} 的——拥抱着 ${his}`);

					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} ${relativeTerm(slave, rapist)} 的阴道里。`);
				}
			} else if (slave.mother === rapist.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his}的眼睛睁大了，${he}感受到柔软的阴唇——正是${his}母亲的——温柔地拥抱${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} 母亲的阴道中。`);
				}
			}
		}/* closes losing virginity */

		r.push(`${He2} 骑在无助的 ${slave.slaveName} 身上，经历几次喷射的高潮。 ${slave.vagina > -1 ? `In the short breaks between them, ${he2} teases ${his} 小穴。 ` : ``}疗程结束时，${rapist.slaveName}的屄里滴着精液，${his2}显然满足而幸福。${slave.slaveName}疲惫地躺在${him2}身旁的床上，整个经历让${him}彻底筋疲力尽。`);
		seX(slave, "penetrative", rapist, "vaginal", 3);
	} else if (slave.devotion <= 20 || rapist.devotion <= 20) {
		r.push(`你把 ${slave.slaveName} 扔到床上，告诉 ${rapist.slaveName} 继续下去。`);
		if (rapist.vagina === 0) { /* losing virginity */
			if (rapist.devotion > 20) {
				r.push(`${rapist.slaveName} 没有评论就接受了你的命令，并将 ${his2} 的处女阴户放在 ${slave.slaveName} 准备好的位置上。`);
				if (slave.clit >= 4) {
					r.push(`massive clit.`);
				} else {
					r.push(`${dickSize} 鸡巴。`);
				}
				r.push(`<span class="devotion inc">${rapist.slaveName} 因此被进一步奴役 </span>，通过这种应用 ${his2} 身体的方式，自然地 <span class="lime"> 会在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 10;
			} else if (rapist.devotion >= -20) {
				r.push(`${rapist.slaveName} 显然对失去……的想法很不高兴 ${his2} pearl of great price to ${slave.slaveName}; this probably isn't what ${he2} imagined ${his2} 第一次真正的性爱会是什么样。 ${He2} fears ${he2} might get pregnant. Nevertheless, <span class="devotion inc">${he2} is further broken to slavery</span> by this application of ${his2} body, which naturally <span class="lime">breaks in ${his2} 小穴。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 4;
			} else {
				r.push(`正如你所预料的，${rapist.slaveName} 拒绝给予 ${slave.slaveName} ${his2} 处女膜。然而，由于 ${rapist.slaveName} 被束缚，${his2} 的抵抗只表现为 <span class="mediumorchid"> 恐怖的泪水 </span> 和 <span class="trust dec"> 害怕的恳求。</span> 自然地，这种残酷的行为 <span class="lime"> 在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion -= 5;
				rapist.trust -= 5;
			}
			if (rapist.mother === slave.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his} 的眼睛睁大，${he} 感受到柔软的阴道褶皱——正是 ${his} ${relativeTerm(slave, rapist)} 的——拥抱着 ${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} ${relativeTerm(slave, rapist)} 的阴道里。`);
				}
			} else if (slave.mother === rapist.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his}的眼睛睁大了，${he}感受到柔软的阴唇——正是${his}母亲的——温柔地拥抱${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} 母亲的阴道中。`);
				}
			}
		}/* closes losing virginity */
		r.push(`他们机械地进行性交，带着翻腾的情绪凝视着彼此的眼睛。他们似乎达成了某种非语言的理解，明白必须完成这件事，而当他们结束并分开时，彼此之间并没有真正的不开心。当他们清理自己并离开时，你注意到${rapist.slaveName}似乎更加渴望地看着${slave.slaveName}。`);
	} else if (slave.devotion <= 50 || rapist.devotion <= 50) {
		r.push(`你命令${slave.slaveName}和${rapist.slaveName}继续干下去。`);
		if (rapist.vagina === 0) { /* losing virginity */
			if (rapist.devotion > 20) {
				r.push(`${rapist.slaveName} 没有评论就接受了你的命令，并将 ${his2} 的处女阴户放在 ${slave.slaveName} 准备好的位置上。`);
				if (slave.clit >= 4) {
					r.push(`massive clit.`);
				} else {
					r.push(`${dickSize} 鸡巴。`);
				}
				r.push(`<span class="devotion inc">${rapist.slaveName} 因此被进一步奴役 </span>，通过这种应用 ${his2} 身体的方式，自然地 <span class="lime"> 会在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 10;
			} else if (rapist.devotion >= -20) {
				r.push(`${rapist.slaveName} 显然对失去……的想法很不高兴 ${his2} pearl of great price to ${slave.slaveName}; this probably isn't what ${he2} imagined ${his2} 第一次真正的性爱会是什么样。 ${He2} fears ${he2} might get pregnant. Nevertheless, <span class="devotion inc">${he} is further broken to slavery</span> by this application of ${his2} body, which naturally <span class="lime">breaks in ${his2} 小穴。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 4;
			} else {
				r.push(`正如你所预料的，${rapist.slaveName} 拒绝给予 ${slave.slaveName} ${his2} 处女膜。然而，由于 ${rapist.slaveName} 被束缚，${his2} 的抵抗只表现为 <span class="mediumorchid"> 恐怖的泪水 </span> 和 <span class="trust dec"> 害怕的恳求。</span> 自然地，这种残酷的行为 <span class="lime"> 在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion -= 5;
				rapist.trust -= 5;
			}
			if (rapist.mother === slave.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his} 的眼睛睁大，${he} 感受到柔软的阴道褶皱——正是 ${his} ${relativeTerm(slave, rapist)} 的——拥抱着 ${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} ${relativeTerm(slave, rapist)} 的阴道里。`);
				}
			} else if (slave.mother === rapist.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his}的眼睛睁大了，${he}感受到柔软的阴唇——正是${his}母亲的——温柔地拥抱${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} 母亲的阴道中。`);
				}
			}
		}/* closes losing virginity */
		r.push(`起初，他们机械地进行性交，带着翻腾的情绪凝视着彼此的眼睛。最终，他们开始享受这种亲密行为，发现彼此之间的愉悦令人感到安慰。他们结束性交，重新过着奴隶的生活，这种亲密的光芒逐渐减弱，与${slave.slaveName}一起变得柔和。`);
		if (slave.clit >= 4) {
			r.push(`massive clit`);
		} else {
			r.push(`${dickSize} dick`);
		}
		r.push(`并带着 ${rapist.slaveName} 膀胱中充满精液的阴道内容物滴落而去。你注意到 ${rapist.slaveName} 正更加渴望地看着 ${slave.slaveName}。`);
	} else {
		r.push(`两个奴隶急切地投入到性事中。`);
		if (rapist.vagina === 0) { /* losing virginity */
			if (rapist.devotion > 20) {
				r.push(`${rapist.slaveName} 没有评论就接受了你的命令，并将 ${his2} 的处女阴户放在 ${slave.slaveName} 准备好的位置上。`);
				if (slave.clit >= 4) {
					r.push(`massive clit.`);
				} else {
					r.push(`${dickSize} 鸡巴。`);
				}
				r.push(`<span class="devotion inc">${rapist.slaveName} 因此被进一步奴役 </span>，通过这种应用 ${his2} 身体的方式，自然地 <span class="lime"> 会在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 10;
			} else if (rapist.devotion >= -20) {
				r.push(`${rapist.slaveName} 显然对失去……的想法很不高兴 ${his2} pearl of great price to ${slave.slaveName}; this probably isn't what ${he2} imagined ${his2} 第一次真正的性爱会是什么样。 ${He2} fears ${he2} might get pregnant. Nevertheless, <span class="devotion inc">${he} is further broken to slavery</span> by this application of ${his2} body, which naturally <span class="lime">breaks in ${his2} 小穴。</span>`);
				rapist.vagina = 1;
				rapist.devotion += 4;
			} else {
				r.push(`正如你所预料的，${rapist.slaveName} 拒绝给予 ${slave.slaveName} ${his2} 处女膜。然而，由于 ${rapist.slaveName} 被束缚，${his2} 的抵抗只表现为 <span class="mediumorchid"> 恐怖的泪水 </span> 和 <span class="trust dec"> 害怕的恳求。</span> 自然地，这种残酷的行为 <span class="lime"> 在 ${his2} 阴道中破裂。</span>`);
				rapist.vagina = 1;
				rapist.devotion -= 5;
				rapist.trust -= 5;
			}
			if (rapist.mother === slave.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his} 的眼睛睁大，${he} 感受到柔软的阴道褶皱——正是 ${his} ${relativeTerm(slave, rapist)} 的——拥抱着 ${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} ${relativeTerm(slave, rapist)} 的阴道里。`);
				}
			} else if (slave.mother === rapist.ID) {
				if (slave.counter.penetrative === 0) {
					r.push(`${slave.slaveName}`);
					r.push(`喘息着，${his}的眼睛睁大了，${he}感受到柔软的阴唇——正是${his}母亲的——温柔地拥抱${his}`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`for the first time.`);
				} else {
					r.push(`${slave.slaveName}的呼吸随着${his}而加快`);
					if (slave.clit >= 4) {
						r.push(`massive clit`);
					} else {
						r.push(`${dickSize} dick`);
					}
					r.push(`消失在 ${his} 母亲的阴道中。`);
				}
			}
		}/* closes losing virginity */
		r.push(`${rapist.slaveName} 愉快地骑着${slave.slaveName}，后者偶尔向上挺动${his} 的臀部。过了一会儿，当${rapist.slaveName} 俯身进行热烈的亲吻时，你走过来并`);
		if (canDoAnal(rapist) && rapist.anus > 0) {
			r.push(`用你的……插入${rapist.slaveName}空闲的肛门`);
			if (V.PC.dick !== 0) {
				r.push(`鸡巴。`);
			} else {
				r.push(`strap-on.`);
			}
			r.push(`在双重插入的额外刺激下，${he}不成体统地高潮了。两人瘫成一堆疲惫而满足的奴隶肉体。`);
			seX(rapist, "anal", V.PC, "penetrative", 1);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(rapist, 5, 1, V.PC);
			}
		} else if (canDoVaginal(slave)) {
			r.push(`穿透 ${slave.slaveName} 的自由阴道`);
			if (V.PC.dick !== 0) {
				r.push(`鸡巴。`);
			} else {
				r.push(`strap-on.`);
			}
			r.push(`通过同时刺激紧致的阴道和被束缚时被插入的双重刺激，${he}不堪地硬了起来。两人瘫倒在一堆疲惫而满足的奴隶肉体上。`);
			r.push(VCheck.Vaginal(slave, 1));
		} else if (canDoAnal(slave)) {
			r.push(`用你的……插入 ${slave.slaveName} 空闲的屁眼`);
			if (V.PC.dick !== 0) {
				r.push(`鸡巴。`);
			} else {
				r.push(`strap-on.`);
			}
			r.push(`通过同时刺激紧致的阴道和被束缚时被插入的双重刺激，${he}不堪地硬了起来。两人瘫倒在一堆疲惫而满足的奴隶肉体上。`);
			r.push(VCheck.Anal(slave, 1));
		} else {
			r.push(`将 ${his2} 的脸拉到你的裆部。所有这些插入都让你变得兴奋，而这里没有可以插的空洞，所以只能进行一点口交。没过多久，你们三个人就精疲力尽地瘫成了一堆满足的肉体。`);
			seX(rapist, "oral", V.PC, "penetrative", 1);
		}
	}

	/* Friendship/lust? */
	if (([2].includes(slave.relationship) && slave.relationshipTarget === rapist.ID) && ([2].includes(rapist.relationship) && rapist.relationshipTarget === slave.ID)) {
		r.push(`你让${slave.slaveName}的阴茎与${rapist.slaveName}的阴道亲密接触了一段时间，这是这两个朋友以前从未分享过的事情。最终，你确定他们之间的关系更进一步，成为了<span class="lightgreen">有好处的友谊。</span>`);
		slave.relationship++;
		rapist.relationship++;
	}

	/* pregnancy test */
	if (canPenetrate(slave)) {
		tryKnockMeUp(rapist, 25, 0, slave);
	}

	/* save changes */
	seX(slave, "penetrative", rapist, "vaginal", 1);

	App.Events.addParagraph(el, r);

	return el;
};
