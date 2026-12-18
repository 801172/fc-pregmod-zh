/**
 * @param {FC.GingeredSlave} slave
 * @param {boolean} [skills=true] If true then we describe how skilled the slave is, otherwise we omit it.
 * @returns {string}
 */
App.Desc.vagina = function(slave, skills = true) {
	const r = [];
	const {
		he, him, his, himself, He, His
	} = getPronouns(slave);

	if (slave.dick > 0) {
		if (slave.vagina > -1) {
			r.push(`${His}`);
			if (slave.genes === "XX" || slave.prestigeDesc && slave.prestigeDesc.includes("natural-born hermaphrodite")) {
				r.push(`beautifully natural`);
			} else if (slave.ovaries === 1) {
				r.push(`finely crafted`);
			} else {
				r.push(`artificial`);
			}
			r.push(`阴道位于${his}阴茎的基部下方，`);
			if (slave.fuckdoll > 0) {
				r.push(`就在紧身衣的材质停下，露出${his}前穴之后。`);
			} else if ((slave.scrotum > 3) && (slave.balls <= slave.scrotum)) {
				r.push(`尽管它几乎完全被${his}下垂的阴囊遮住。`);
			} else if ((slave.scrotum > 1) && (slave.balls > 0)) {
				r.push(`其上半部分被 ${his} 个球体遮住。`);
			} else if (canAchieveErection(slave)) {
				r.push(`并无缝融入 ${his} 的柱身。`);
			} else {
				if (slave.dick > 3) {
					r.push(`尽管它几乎完全被${his}柔软的阴茎肉遮住。`);
				} else {
					r.push(`这对它来说相当于一个柔软的小阴茎阴蒂。`);
				}
			}
			if (slave.clit === 0) {
				r.push(`${his} 阴茎的基部位于正常女性阴蒂的位置。`);
			}
		}
	}

	if (slave.vagina > -1) {
		if (slave.vagina === 0) {
			r.push(`${He}是一个<span class="lime">处女。</span> ${His}的阴部很新鲜，`);
		} else if (slave.vagina === 1) {
			r.push(`${His}的阴道紧致且诱人，`);
		} else if (slave.vagina === 2) {
			r.push(`${His} 肉体相当紧,`);
		} else if (slave.vagina === 3) {
			r.push(`${His} 脚踝很松,`);
		} else if (slave.vagina >= 10) {
			r.push(`${His} 的阴道因数百次分娩而彻底毁坏。一个人可以轻松地将手臂伸入其中，而 ${he} 现在甚至难以通过阴道性交获得快感。 ${His} 的阴道深不可测，`);
		} else if (slave.vagina > 3) {
			r.push(`${His} 阴道极其深邃，`);
		}

		if (slave.labia === 0) {
			r.push(`with minimal`);
		} else if (slave.labia === 1) {
			r.push(`with big puffy`);
		} else if (slave.labia === 2) {
			r.push(`with huge`);
		} else {
			r.push(`with huge dangling`);
		}

		if (V.seeRace === 1) {
			if (slave.geneticQuirks.albinism === 2) {
				r.push(`${slave.albinismOverride.skin} 阴唇。`);
			} else if (slave.race === "white") {
				r.push(`pink pussylips.`);
			} else if (slave.race === "asian") {
				r.push(`深色的 ${slave.race} 阴唇。`);
			} else if (slave.race === "middle eastern") {
				r.push(`深色的 ${slave.race} 阴唇。`);
			} else if (slave.race === "latina") {
				r.push(`深色的 ${slave.race} 阴唇。`);
			} else if (slave.race === "black") {
				r.push(`深色的 ${slave.race} 阴唇。`);
			} else {
				r.push(`${slave.skin} pussylips.`);
			}
		} else {
			r.push(`${slave.skin} pussylips.`);
		}

		if (slave.vagina > -1) {
			if (slave.vaginaLube === 0) {
				if (slave.vagina > 0 && !(slave.chastityVagina)) {
					r.push(`${He} 分泌的自然润滑液很少，因此 ${he} 被`);
					if (slave.fuckdoll === 0) {
						r.push(`需要保留${himself}`);
					} else {
						r.push(`is kept`);
					}
					r.push(`人工润滑，供任何人使用 ${his} 的阴道。`);
				} else {
					r.push(`${He} 几乎没有自然的湿润。`);
				}
				if (slave.prostate !== 0) {
					if (slave.dick === 0) {
						r.push(`与之形成鲜明对比的是，${he}却被赋予了一个功能正常的前列腺。它当然连接着${his}的尿道，因此尽管${his}感到干燥，${he}还是会喷射液体。`);
						if (slave.balls > 0) {
							r.push(`semen`);
						} else {
							r.push(`fluid`);
						}
						r.push(`when ${he} orgasms.`);
						if (slave.prostate > 2) {
							r.push(`由于其中嵌入了植入物，那次喷溅更像是一次爆发；${he} 会浸湿 ${himself} 以及 ${him} 附近的任何人。`);
						}
					}
				}
			} else if (slave.vaginaLube < 2) {
				if (slave.assignment === Job.DAIRY && V.dairyPregSetting > 1) {
					r.push(`该假阴茎的射精物中含有一种药物，会导致大量且持续的阴道润滑，使其能够与${him}发生性关系，尽管其体积巨大。多余的女性体液会从${him}滴落，并流入收集槽中。`);
				} else if ((slave.aphrodisiacs > 0) || (slave.inflationType === "aphrodisiac")) {
					r.push(`催情剂让他们`);
					if (slave.aphrodisiacs > 1 || (slave.inflationType === "aphrodisiac" && slave.inflation >= 2)) {
						r.push(`sopping`);
					}
					r.push(`wet.`);
				} else if (slave.energy > 95) {
					r.push(`身为花痴，${he}几乎总是湿的。`);
				} else if ((slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从${he}有多湿来判断，${he}大概正在幻想着`);
					switch (slave.fetish) {
						case "buttslut":
							r.push(`being buttfucked.`);
							break;
						case "cumslut":
							r.push(`being facefucked.`);
							break;
						case "humiliation":
							r.push(`being humiliated.`);
							break;
						case "submissive":
							r.push(`submission.`);
							break;
						case "dom":
							r.push(`dominating someone.`);
							break;
						case "sadist":
							r.push(`hurting someone.`);
							break;
						case "masochist":
							r.push(`pain.`);
							break;
						case "pregnancy":
							if (slave.pregKnown) {
								r.push(`having another`);
								if (slave.pregType > 1) {
									r.push(`brood`);
								} else {
									r.push(`child`);
								}
								r.push(`after this one.`);
							} else {
								r.push(`getting pregnant.`);
							}
							break;
						case "boobs":
							r.push(`boobs.`);
							break;
						default:
							r.push(`getting fucked.`);
							break;
					}
				} else if (slave.devotion > 50) {
					r.push(`作为忠实的性奴隶，${he}毫不费力地让${himself}为${his} ${getWrittenTitle(slave)}保持湿润。`);
				} else if (slave.devotion > 20) {
					r.push(`作为一个顺从的性奴，${he}尽${his}所能让${himself}保持湿润，以满足${his}的${getWrittenTitle(slave)}。`);
				}
				if (slave.prostate !== 0) {
					if (slave.dick === 0) {
						r.push(`奇怪的是，${he}被赋予了一个功能正常的前列腺。当然，它连接到了${his}的尿道，`);
						if (slave.balls > 0) {
							r.push(`这与 ${his} 的睾丸结合，使 ${his} 在每次高潮时喷出大量液体和精液。`);
						} else {
							r.push(`当${he}高潮时，${he}如此地喷射出大量液体。`);
						}
						if (slave.prostate > 2) {
							r.push(`由于植入物嵌入其中；那股涌出的液体更像是洪水。与${him}相处时必须频繁更换衣物，因为${he}会将你、${himself}以及${he}正在被插入的东西都浸湿。`);
						}
					}
				}
			} else {
				if (slave.assignment === Job.DAIRY && V.dairyPregSetting > 1) {
					r.push(`这个假阴茎射出的精液含有一种促进阴道润滑的药物，这对${him}产生了显著的影响，因为${he}在这方面已经非常出色。每当假阴茎插入${him}时，都会发出湿漉漉的声音，而女性的高潮则流入了${him}下方的收集槽中。阴道的气味令人难以忍受。`);
				} else if ((slave.aphrodisiacs > 0) || (slave.gingering && slave.gingering.type === "vasodilator") || (slave.inflationType === "aphrodisiac")) {
					r.push(`春药和 ${his} 自然产生大量女性润滑液的结合正在产生巨大影响。${His} 的阴道完全被女性润滑液覆盖，而 ${he} 的气味则强烈地散发着湿润、干净的阴道味道。`);
				} else if (slave.energy > 95) {
					r.push(`${He} 的阴道天生湿润，再加上 ${his} 的性欲亢奋，简直湿透了。${He} 散发着干净的女性性兴奋的气味。`);
				} else if ((slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`${His} 自然湿润的阴道几乎滴落女性润滑液，而 ${he} 的气味散发着干净的女性性兴奋。${He} 可能正在幻想`);
					switch (slave.fetish) {
						case "buttslut":
							r.push(`being buttfucked.`);
							break;
						case "cumslut":
							r.push(`being facefucked.`);
							break;
						case "humiliation":
							r.push(`being humiliated.`);
							break;
						case "submissive":
							r.push(`submission.`);
							break;
						case "dom":
							r.push(`dominating someone.`);
							break;
						case "sadist":
							r.push(`hurting someone.`);
							break;
						case "masochist":
							r.push(`pain.`);
							break;
						case "pregnancy":
							if (slave.pregKnown === 1) {
								r.push(`growing rounder.`);
							} else {
								r.push(`getting pregnant.`);
							}
							break;
						case "boobs":
							r.push(`boobs.`);
							break;
						default:
							r.push(`getting fucked.`);
					}
				} else if (slave.devotion > 50) {
					r.push(`${His}的阴道几乎总是湿漉漉的，但你靠近她让${him}几乎要滴下来了。`);
				} else if (slave.devotion > 20) {
					r.push(`${His}的阴道几乎总是湿漉漉的，你靠近她并没有改变这一点。`);
				} else {
					r.push(`${His} 的阴道几乎总是湿漉漉的，不管 ${his} 的感受如何。`);
				}
				if (slave.prostate !== 0) {
					if (slave.dick === 0) {
						r.push(`奇怪的是，${he}被赋予了一个功能正常的前列腺。当然，它连接到了${his}的尿道，`);
						if (slave.balls > 0) {
							r.push(`这与 ${his} 的睾丸结合，使 ${his} 在每次高潮时喷出不合理的液体和精液量。`);
						} else {
							r.push(`这意味着当${he}达到高潮时，${he}会喷出不合理的大量液体。`);
						}
						if (slave.prostate > 2) {
							r.push(`植入了植入物后，那股喷涌简直惊人。${him}周围的一切都有被溅到的风险。和${him}在一起时，换洗衣物必不可少，事后清理的用品也同样必备。`);
						}
					}
				}
			}
		}
		if (slave.vaginalAccessory !== "none") {
			r.push(App.Desc.vaginalAccessory(slave));
		}
	}

	if ((slave.ovaries > 0 || slave.mpreg > 0) && slave.ovaryAge < 0) {
		r.push(`${His}的卵巢已被基因改造的克隆体取代，只要${he}还活着，它们就会继续产生新的卵子。`);
	}

	if (slave.ovaImplant !== 0) {
		switch (slave.ovaImplant) {
			case "fertility":
				r.push(`${His} 卵巢上连接着一对植入物，以促进`);
				if (slave.preg < -1) {
					r.push(`排卵期，不过这对${him}没什么好处`);
				} else {
					r.push(`ovulation.`);
				}
				break;
			case "sympathy":
				r.push(`${His}的卵巢上附着一对相连的植入物，因此当一侧排卵时，另一侧也会同时排卵。`);
				break;
			case "asexual":
				r.push(`${his}的一个卵巢已经被替换为一个人工制造的精子囊，用于受精${he}所产的任何卵子。`);
				break;
		}
	}

	if (slave.geneMods.progenitor === 1) {
		r.push(`${He}接受过基因治疗，以增强${his}生育能力。`);
		if (canGetPregnant(slave, true, true)) {
			r.push(`${His}的身体非常渴望那件事发生，而按它让自己保持待命状态的速度，除非得到它想要的东西，否则提前绝经不可避免。`);
		} else if (slave.preg > 0 && slave.pregKnown) {
			r.push(`现在${his}的身体内有了生命在成长，它很可能会一直保留它，直到完全准备好为止。`);
		}
	}

	if (slave.dick === 0 && slave.balls === 0 && slave.vagina < 0 && V.arcologies[0].FSRestart > 60) {
		r.push(`社会乐见${his}完全无法生育。`);
	}

	if (slave.dick === 0) {
		if (slave.clit > 0) {
			if (slave.foreskin === 0) {
				if (slave.clit === 1) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂相当大且明显坚硬。`);
					} else {
						r.push(`${His} 阴蒂相当大。`);
					}
					r.push(`${His}没有兜帽，使其更加显眼。`);
				} else if (slave.clit === 2) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂巨大且明显勃起。`);
					} else {
						r.push(`${His} 阴茎很大。`);
					}
					r.push(`${His}缺乏包皮罩，加上其尺寸，意味着${he}无法穿任何衣服而不持续受到刺激。`);
				} else if (slave.clit === 3) {
					if (slave.devotion > 50) {
						r.push(`${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。`);
					} else {
						r.push(`${His} 的阴蒂巨大，几乎像一个假阴茎。`);
					}
				} else if (slave.clit === 4) {
					if (slave.devotion > 50) {
						r.push(`${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`);
					} else {
						r.push(`${His} 的阴蒂已经达到了普通阴茎的大小。`);
					}
				} else {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法完全勃起。`);
					} else {
						r.push(`${His}的阴蒂巨大，已经达到了大 penis 的大小。`);
					}
				}
			} else if (slave.foreskin === 1) {
				if (slave.clit === 1) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂相当大且明显坚硬。`);
					} else {
						r.push(`${His} 阴蒂相当大。`);
					}
					r.push(`${His} 的阴蒂包皮被拉得很薄，试图覆盖它。`);
				} else if (slave.clit === 2) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂巨大且明显勃起。`);
					} else {
						r.push(`${His} 阴茎很大。`);
					}
					r.push(`${His} 小兜帽已无法完全遮盖它，${his} 阴蒂的大部分始终暴露在外。`);
				} else if (slave.clit === 3) {
					if (slave.devotion > 50) {
						r.push(`${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。`);
					} else {
						r.push(`${His} 的阴蒂巨大，几乎像一个假阴茎。`);
					}
					r.push(`${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`);
				} else if (slave.clit === 4) {
					if (slave.devotion > 50) {
						r.push(`${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`);
					} else {
						r.push(`${His} 的阴蒂已经达到了普通阴茎的大小。`);
					}
					r.push(`${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`);
				} else {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法完全勃起。`);
					} else {
						r.push(`${His}的阴蒂巨大，已经达到了大 penis 的大小。`);
					}
					r.push(`${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`);
				}
			} else if (slave.foreskin === 2) {
				if (slave.clit === 1) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂相当大且明显坚硬。`);
					} else {
						r.push(`${His} 阴蒂相当大。`);
					}
					r.push(`它完全被兜帽遮住了。`);
				} else if (slave.clit === 2) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂巨大且明显勃起。`);
					} else {
						r.push(`${His} 阴茎很大。`);
					}
					r.push(`它的兜帽被撑得紧绷，勉强遮住它。`);
				} else if (slave.clit === 3) {
					if (slave.devotion > 50) {
						r.push(`${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。`);
					} else {
						r.push(`${His} 的阴蒂巨大，几乎像一个假阴茎。`);
					}
					r.push(`它大得兜帽只能盖住一半。`);
				} else if (slave.clit === 4) {
					if (slave.devotion > 50) {
						r.push(`${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`);
					} else {
						r.push(`${His} 的阴蒂已经达到了普通阴茎的大小。`);
					}
					r.push(`${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`);
				} else {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法完全勃起。`);
					} else {
						r.push(`${His}的阴蒂巨大，已经达到了大 penis 的大小。`);
					}
					r.push(`${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`);
				}
			} else if (slave.foreskin === 3) {
				if (slave.clit === 1) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂相当大且明显坚硬。`);
					} else {
						r.push(`${His} 阴蒂相当大。`);
					}
					r.push(`然而，覆盖它的罩子也相当大，使得刺激变得困难。`);
				} else if (slave.clit === 2) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂巨大且明显勃起。`);
					} else {
						r.push(`${His} 阴茎很大。`);
					}
					r.push(`${His} 大兜帽完全遮住了它。`);
				} else if (slave.clit === 3) {
					if (slave.devotion > 50) {
						r.push(`${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。`);
					} else {
						r.push(`${His} 的阴蒂巨大，几乎像一个假阴茎。`);
					}
					r.push(`${His} 大大的兜帽遮住了 ${his} 阴蒂的大部分，即使在兴奋时也只露出尖端。`);
				} else if (slave.clit === 4) {
					if (slave.devotion > 50) {
						r.push(`${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`);
					} else {
						r.push(`${His} 的阴蒂已经达到了普通阴茎的大小。`);
					}
					r.push(`即使 ${his} 大的兜帽也无法遮住它，导致超过一半的阴蒂暴露在外。`);
				} else {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法完全勃起。`);
					} else {
						r.push(`${His}的阴蒂巨大，已经达到了大 penis 的大小。`);
					}
					r.push(`${His}的阴蒂罩无法再容纳它，已经滑回，导致${his}的阴蒂一直暴露在外`);
				}
			} else {
				if (slave.clit === 1) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂相当大且明显坚硬。`);
					} else {
						r.push(`${His} 阴蒂相当大。`);
					}
					r.push(`然而，覆盖着它的大而厚的包皮使任何刺激都变得困难。`);
				} else if (slave.clit === 2) {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂巨大且明显勃起。`);
					} else {
						r.push(`${His} 阴茎很大。`);
					}
					r.push(`然而，覆盖着它的大而厚的包皮使任何刺激都变得困难。`);
				} else if (slave.clit === 3) {
					if (slave.devotion > 50) {
						r.push(`${His}的阴蒂巨大，由于兴奋而勃起，骄傲地突出在外。`);
					} else {
						r.push(`${His} 的阴蒂巨大，几乎像一个假阴茎。`);
					}
					r.push(`与它尺寸相配的是覆盖其上的厚兜帽。`);
				} else if (slave.clit === 4) {
					if (slave.devotion > 50) {
						r.push(`${His} 阴蒂已经达到了普通阴茎的大小。它挺立着，但由于缺乏勃起组织，无法达到阴茎那样的硬度。`);
					} else {
						r.push(`${His} 的阴蒂已经达到了普通阴茎的大小。`);
					}
					r.push(`${His} 大型兜帽覆盖了其一半以上，增强了其类似阴茎的外观。`);
				} else {
					if (slave.devotion > 50) {
						r.push(`${His} 的阴蒂非常巨大，已经达到了一个大阴茎的大小。它只是半硬，因为缺乏勃起组织，所以永远无法达到完全勃起。`);
					} else {
						r.push(`${His}的阴蒂巨大，已经达到了大 penis 的大小。`);
					}
					r.push(`即使是它宽大的兜帽也遮不住，一半以上都露在外面。`);
				}
			}
		}
	}

	r.push(App.Desc.mods(slave, "vagina"));
	r.push(App.Desc.mods(slave, "genitals"));

	if (slave.fuckdoll === 0) {
		if (slave.rules.release.masturbation === 1) {
			if ((slave.aphrodisiacs > 0 || slave.inflationType === "aphrodisiac") && slave.drugs !== "priapism agents") {
				if ((slave.aphrodisiacs > 1) || (slave.inflationType === "aphrodisiac" && slave.inflation > 1)) {
					if (slave.dick !== 0 && slave.hormoneBalance >= 100 && (!hasAnyArms(slave))) {
						r.push(`超大剂量的催情剂与让${him}保持疲软的激素共同作用，使${him}陷入极度性挫败的状态；${he}的`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`不自觉地用${his}的屁股摩擦着任何在${him}旁边的东西，以获得肛交刺激和`);
						}
						r.push(`把${his}的阴茎顶着${he}在没手没脚的情况下能勉强骑上去的任何东西抽动。`);
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.balls > 0) && slave.ballType === "sterile" && (!hasAnyArms(slave))) {
						r.push(`极端的催情剂剂量，加上让${him}保持疲软的化学阉割，使${him}处于极度性挫折的状态；${he}的`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`不自觉地用${his}的屁股摩擦着任何在${him}旁边的东西，以获得肛交刺激和`);
						}
						r.push(`将${his}疲软的阴茎蹭向${he}在没有四肢的情况下勉强能骑上去的东西。`);
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.balls === 0) && (!hasAnyArms(slave))) {
						r.push(`极端的催情剂剂量，加上让${him}保持疲软的睾丸缺失，使${him}处于极度性挫折的状态；${he}的`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`不自觉地用${his}的屁股摩擦着任何在${him}旁边的东西，以获得肛交刺激和`);
						}
						r.push(`将${his}疲软的阴茎蹭向${he}在没有四肢的情况下勉强能骑上去的东西。`);
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.hormoneBalance >= 100)) {
						r.push(`极端剂量的催情药与让${him}保持疲软的激素相结合，使${him}处于极度性沮丧的状态；${he}正在揉搓${his}疲软的阴茎。`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`心不在焉且无意识地用 ${his} 的臀部摩擦着 ${him} 身边的任何东西以获得肛门刺激。`);
						} else {
							r.push(`distractedly.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.balls === 0)) {
						r.push(`极量催情剂，再加上让${him}保持疲软的睾丸缺失，使${him}陷入极度性苦闷的状态；${he}正揉搓着${his}疲软的阴茎`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`心不在焉且无意识地用 ${his} 的臀部摩擦着 ${him} 身边的任何东西以获得肛门刺激。`);
						} else {
							r.push(`distractedly.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && !canAchieveErection(slave)) {
						r.push(`极端剂量的春药加上${his}无法勃起的能力，使${him}处于极度的性挫败状态；${he}正在摩擦${his}软弱的阴茎`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`心不在焉且无意识地用 ${his} 的臀部摩擦着 ${him} 身边的任何东西以获得肛门刺激。`);
						} else {
							r.push(`distractedly.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if (slave.dick !== 0) {
						r.push(`强烈的春药剂量使${his}的阴茎痛苦地勃起，并使其头部滴落精液。`);
					}
				} else {
					if (slave.dick !== 0 && slave.hormoneBalance >= 100 && (!hasAnyArms(slave))) {
						r.push(`催情剂加上让 ${him} 保持疲软的激素，使 ${him} 性欲受挫；${he} 的`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`无意识地用${his}的屁股蹭着${him}旁边的任何东西，并且`);
						}
						r.push(`把${his}的阴茎顶着${he}在没手没脚的情况下能勉强骑上去的任何东西抽动。`);
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.balls > 0) && slave.ballType === "sterile" && (!hasAnyArms(slave))) {
						r.push(`春药加上让${him}保持疲软的化学阉割，使${him}性欲受挫；${he}的`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`无意识地用${his}的屁股蹭着${him}旁边的任何东西，并且`);
						}
						r.push(`把${his}的阴茎顶着${he}在没手没脚的情况下能勉强骑上去的任何东西抽动。`);
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.balls === 0) && (!hasAnyArms(slave))) {
						r.push(`催情剂，再加上使 ${him} 保持疲软的睾丸缺失，让 ${him} 欲求不满；${he} 的`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`无意识地用${his}的屁股蹭着${him}旁边的任何东西，并且`);
						}
						r.push(`把${his}的阴茎顶着${he}在没手没脚的情况下能勉强骑上去的任何东西抽动。`);
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.hormoneBalance >= 100)) {
						r.push(`春药与让${him}保持疲软的激素共同作用，让${him}性欲受挫；${he}正摸着${his}疲软的阴茎`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`心不在焉、无意识地把${his}的屁股蹭向${him}身旁的任何东西。`);
						} else {
							r.push(`distractedly.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					} else if ((slave.dick !== 0) && (slave.balls === 0)) {
						r.push(`催情剂加上让${him}保持疲软的缺少睾丸，使${him}性欲受挫；${he}正在触摸${his}软垂的鸡巴。`);
						if ((slave.fetish === "buttslut") || ((slave.sexualFlaw !== "hates anal") && (slave.counter.anal > 9))) {
							r.push(`心不在焉、无意识地把${his}的屁股蹭向${him}身旁的任何东西。`);
						} else {
							r.push(`distractedly.`);
						}
						if (slave.inflationType === "aphrodisiac") {
							r.push(`${His}的努力迫使${his}鼓胀的腹部晃动起来，搅动${his}肠道中含有的催情物质，并进一步增强其效果。`);
						}
					}
				}
			}
		}
	}

	if (skills) {
		if (slave.fuckdoll > 0) {
			if (slave.vagina > 0) {
				r.push(`${His} front hole`);
				if (slave.fuckdoll <= 45) {
					r.push(`在 ${he} 被束缚用于强奸时最为有用。`);
				} else {
					r.push(`will massage`);
					if (V.PC.dick !== 0) {
						r.push(`cocks`);
					} else {
						r.push(`anything`);
					}
					r.push(`一声令下便放了进去。`);
					if (slave.fuckdoll <= 85) {
						r.push(`${He} 甚至能够骑乘`);
						if (V.PC.dick !== 0) {
							r.push(`鸡巴。`);
						} else {
							r.push(`a strap-on.`);
						}
					}
				}
			}
		} else {
			let skillBoth = slave.vagina >= 0 && slave.dick === 0 && (canPenetrate(slave) || penetrativeSocialUse(slave) >= 40) ? `</span> ${(slave.skill.vaginal > 10 && slave.skill.penetrative > 10) || (slave.skill.vaginal <= 10 && slave.skill.penetrative <= 10) ? "and" : "but"} ${he} is` : `.</span>`;
			if (slave.vagina === -1) {
				if (V.seeDicks < 100 && slave.anus !== 0) {
					r.push(`由于 ${he} 缺少阴道，所以 ${he} 负责`);
					if (V.seeRace === 1) {
						r.push(`${his} ${slave.race}`);
					} else {
						r.push(`the`);
					}
					r.push(`ass instead.`);
				}
			} else if (slave.skill.vaginal >= 100) {
				r.push(`${He} 是一名 <span class="skill">常规性爱大师${skillBoth}`);
			} else if (slave.skill.vaginal > 60) {
				r.push(`${He} 是一名 <span class="skill">常规性爱专家${skillBoth}`);
			} else if (slave.skill.vaginal > 30) {
				r.push(`${He} <span class="skill">擅长普通性爱${skillBoth}`);
			} else if (slave.skill.vaginal > 10) {
				r.push(`${He} <span class="skill">具备常规性爱的基础知识${skillBoth}`);
			} else {
				r.push(`${He} 不擅长阴道性交${skillBoth}`);
			}
			if (slave.dick === 0) {
				if (canPenetrate(slave)) {
					if (slave.skill.penetrative >= 100) {
						r.push(`一个<span class="skill">插入式性爱大师。</span>`);
					} else if (slave.skill.penetrative > 60) {
						r.push(`一个<span class="skill">精通插入式性爱的专家。</span>`);
					} else if (slave.skill.penetrative > 30) {
						r.push(`<span class="skill">擅长插入他人。</span>`);
					} else if (slave.skill.penetrative > 10) {
						r.push(`<span class="skill">能够进行基本的插入式性交。</span>`);
					} else {
						if (penetrativeSocialUse(slave) >= 40) {
							r.push(`不知道如何插入他人。`);
						} else {
							r.push(`不擅长使用 ${his} ${clitDesc(slave)} 进行穿透。`);
						}
					}
				} else if (penetrativeSocialUse(slave) >= 40 && slave.vagina >= 0) {
					if (slave.skill.penetrative >= 100) {
						r.push(`一个<span class="skill">插入式性爱大师</span>`);
					} else if (slave.skill.penetrative > 60) {
						r.push(`一位<span class="skill">精通插入式性爱的专家</span>`);
					} else if (slave.skill.penetrative > 30) {
						r.push(`<span class="skill">擅长插入他人</span>`);
					} else if (slave.skill.penetrative > 10) {
						r.push(`<span class="skill">能够进行基本的插入式性交</span>`);
					} else {
						r.push(`不知道如何插入他人`);
					}
					r.push(`使用玩具${hasAnyArms(slave) ? ` or ${his} fingers` : ""}.`);
				}
			}
		}
	}

	r.push(App.Desc.mods(slave, "pubic mound"));

	const pubertyAge = Math.min(slave.pubertyAgeXX, slave.pubertyAgeXY);

	if (slave.race === "catgirl") {
		if (slave.pubicHStyle === "hairless" || slave.pubicHStyle === "bald" || slave.pubicHStyle === "waxed" || slave.pubicHStyle === "shaved") {
			r.push(`${His} ${slave.skin} 的阴部毛发丝滑，与 ${his} 其余毛发难以区分。`);
		} else if (slave.pubicHStyle === "in a strip") {
			r.push(`${He}在${his}胯部上方有一道可爱的${slave.pubicHColor}毛。`);
		} else if (slave.pubicHStyle === "neat") {
			r.push(`${He}在${his}胯部上方有一小片整齐的${slave.pubicHColor}毛发。`);
		} else if (slave.pubicHStyle === "bushy" || slave.pubicHStyle === "前面浓密，后面修剪整齐") {
			r.push(`${His} ${slave.pubicHColor}的毛发在${his}胯部周围格外浓密。`);
		} else if (slave.pubicHStyle === "very bushy") {
			r.push(`${He}的${his}胯部周围长着名副其实的一丛${slave.pubicHColor}毛发，一直向外蔓延到${his}的大腿。`);
		}
	} else if (slave.physicalAge < pubertyAge - 2) {
		r.push(`${He}性发育太不成熟，还没有阴毛。`);
	} else if (slave.pubicHStyle === "hairless") {
		r.push(`${He}天生光滑无毛。`);
	} else if (slave.pubicHStyle === "bald") {
		r.push(`${He}不再能长出阴毛，${him}因此变得光洁无毛。`);
	} else if (slave.pubicHStyle === "waxed") {
		if (slave.fuckdoll > 0 || (slave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1)) {
			r.push(`${His} 的阴毛已被剃除，以防摩擦。`);
		} else {
			r.push(`${He}体毛已蜡除，光滑细腻。`);
		}
	} else if (slave.physicalAge < pubertyAge - 1) {
		r.push(`${He} 有几缕稀疏的阴毛。`);
	} else if (slave.physicalAge < pubertyAge) {
		r.push(`${He} 即将进入青春期，在 ${his} 上方有一小片 ${slave.pubicHColor} 阴毛`);
		if (slave.dick > 0) {
			r.push(`肉棒。`);
		} else if (slave.vagina === -1) {
			r.push(`smoothness.`);
		} else {
			r.push(`小穴。`);
		}
	} else if (slave.pubicHStyle === "in a strip") {
		r.push(`${His} ${slave.pubicHColor}的阴毛被蜡除成${his}上方的一条窄带`);
		if (slave.dick > 0) {
			r.push(`肉棒。`);
		} else if (slave.vagina === -1) {
			r.push(`smoothness.`);
		} else {
			r.push(`小穴。`);
		}
	} else if (slave.pubicHStyle === "neat") {
		r.push(`${His} ${slave.pubicHColor}的阴毛被蜡除成${his}上方的一块整洁毛斑`);
		if (slave.dick > 0) {
			r.push(`肉棒。`);
		} else if (slave.vagina === -1) {
			r.push(`smoothness.`);
		} else {
			r.push(`小穴。`);
		}
	} else if (slave.pubicHStyle === "前面浓密，后面修剪整齐") {
		r.push(`${His} ${slave.pubicHColor} 的阴毛在 ${his} 上方自然生长成一丛`);
		if (slave.dick > 0) {
			r.push(`肉棒。`);
		} else if (slave.vagina === -1) {
			r.push(`smoothness.`);
		} else {
			r.push(`小穴。`);
		}
	} else if (slave.pubicHStyle === "bushy") {
		r.push(`${His} ${slave.pubicHColor} 的阴毛在 ${his} 上方自然生长成一丛`);
		if (slave.dick > 0) {
			r.push(`肉棒。`);
		} else if (slave.vagina === -1) {
			r.push(`smoothness.`);
		} else {
			r.push(`小穴。`);
		}
	} else if (slave.pubicHStyle === "very bushy") {
		r.push(`${His} ${slave.pubicHColor} 的阴毛在 ${his} 上方形成浓密的一丛`);
		if (slave.dick > 0) {
			r.push(`cock`);
		} else if (slave.vagina === -1) {
			r.push(`smoothness`);
		} else {
			r.push(`pussy`);
		}
		r.push(`一路延伸到${his}的肚脐。`);
	}

	return r.join(" ");
};
