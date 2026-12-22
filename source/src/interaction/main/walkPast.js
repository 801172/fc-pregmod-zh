// cSpell:ignore pantsed

globalThis.walkPast = (function() {
	// core string variables
	let t;

	// selection variables
	let target;
	let partnerSlave;

	/** generate a walkPast vignette
	 * @param {FC.SlaveState} activeSlave
	 * @param {string} [fixedTarget] - if set, force target to this value
	 * @returns {DocumentFragment} - vignette
	 */
	function walkPast(activeSlave, fixedTarget) {
		let output = "";
		let partner = "";

		if (totalRelatives(activeSlave) > 0 && ((fixedTarget === "fRelation") || (!fixedTarget && jsRandom(1, 100) > 80))) {
			partner = "relation";
		} else if (activeSlave.relationship > 0 && ((fixedTarget === "fRelation") || (!fixedTarget && jsRandom(1, 100) > 70))) {
			partner = "relationship";
		} else if (activeSlave.rivalry !== 0 && hasAllLimbs(activeSlave) && ((fixedTarget === "fRival") || (!fixedTarget && jsRandom(1, 100) > 70))) {
			partner = "rivalry";
		} else {
			partner = "";
		}

		// return if we insist on a relation or rival but we didn't find one above
		if (["fRelation", "fRival"].includes(fixedTarget) && !partner) {
			return new DocumentFragment();
		}

		const seed = jsRandom(1, 100);

		// loverSlave outputs for both slaves, but other paths require primeSlave output first
		if (partner !== "relationship" || !App.Utils.hasPartnerSex(activeSlave)) {
			output += primeSlave(activeSlave, seed);
		}

		if (partner === "rivalry") {
			output += rivalSlave(activeSlave, seed);
		} else if (partner === "relationship" && App.Utils.hasPartnerSex(activeSlave)) {
			output += loverSlave(activeSlave);
		} else if (partner === "relationship" || partner === "relation") {
			output += relatedSlave(activeSlave, partner);
		} else {
			switch (fixedTarget) {
				case "fLips":
					output += lipWatch(activeSlave);
					break;
				case "fBoobs":
					output += boobWatch(activeSlave);
					break;
				case "fButt":
					output += buttWatch(activeSlave);
					break;
				case "fAnus":
					output += anusWatch(activeSlave);
					break;
				case "fVagina":
					if (activeSlave.belly < 150000) {
						if (activeSlave.vagina >= 0) {
							output += `<br><span class="note">Vagina scene available:</span> ${vaginaWatch(activeSlave)}`;
						}
					}
					if (activeSlave.belly >= 1500) {
						output += `<br><span class="note">Belly scene available:</span> ${bellyWatch(activeSlave)}`;
					}
					break;
				case "fDick":
					if (activeSlave.belly < 150000) {
						if (activeSlave.dick > 0 && (V.policies.sexualOpenness === 1 || activeSlave.toyHole === "dick")) {
							output += dickWatch(activeSlave);
						} else {
							return new DocumentFragment();
						}
					}
					break;
				case "fSuckDick":
					if (activeSlave.belly < 150000) {
						if (activeSlave.dick > 0 && !activeSlave.chastityPenis && (V.policies.sexualOpenness === 1 || activeSlave.toyHole === "dick") && V.experimental.interactions) {
							output += suckDickWatch(activeSlave);
						} else {
							return new DocumentFragment();
						}
					}
					break;
				default: { // invalid or unspecified fixed target
					let watchArray = [];
					if (activeSlave.fuckdoll === 0) {
						watchArray.push(boobWatch);
					}
					if (activeSlave.belly < 150000) {
						if (activeSlave.dick > 0 && (V.policies.sexualOpenness === 1 || activeSlave.toyHole === "dick")) {
							watchArray.push(dickWatch);
							if (!activeSlave.chastityPenis && V.experimental.interactions) {
								watchArray.push(suckDickWatch);
							}
						}
						if (activeSlave.vagina >= 0) {
							watchArray.push(vaginaWatch);
						}
					}
					if (activeSlave.belly >= 1500) {
						watchArray.push(bellyWatch);
					}
					if (activeSlave.chastityAnus === 0) {
						watchArray.push(anusWatch);
					}
					watchArray.push(buttWatch);
					watchArray.push(lipWatch);
					output += jsEither(watchArray)(activeSlave);
				}
			}
		}

		const {
			him, his, He,
		} = getPronouns(activeSlave);

		let links = [];
		const executeWalkpast = (passage, ...args) => {
			$(linkSpan).empty().append(App.Interact[passage](activeSlave, ...args));
		};
		if (activeSlave.fuckdoll === 0) {
			if (target === "fButt" && activeSlave.chastityAnus) {
				output += ` 如果你想与以下对象进行肛交： ${him} you must order ${him} to remove ${his} chastity belt.`;
				links.push(App.UI.DOM.link(`Grope ${his} rear instead`, executeWalkpast, ["fondleButt"]));
			} else if (target === "fVagina" && activeSlave.chastityVagina) {
				output += ` 如果你想与以下对象进行普通性交： ${him} you must order ${him} to remove ${his} chastity belt.`;
			} else if (target === "fRelation" || target === "fRival") {
				links.push(App.UI.DOM.link(`Summon them both`, executeWalkpast, [target, partnerSlave]));
			} else if (activeSlave.assignment === Job.CONFINEMENT) {
				links.push(App.UI.DOM.link(`Have ${him} brought out of ${his} cell`, executeWalkpast, [target]));
			} else if (activeSlave.assignment === Job.DAIRY && V.dairyRestraintsSetting > 1) {
				output += ` ${He} is strapped into a milking machine and cannot leave ${V.dairyName}.`;
			} else {
				if ([Job.ARCADE, Job.CELLBLOCK, Job.ATTENDANT, Job.DJ, Job.MADAM, Job.MILKMAID, Job.TEACHER, Job.STEWARD, Job.WARDEN, Job.AGENT, Job.CONCUBINE, Job.AGENTPARTNER, Job.HEADGIRLSUITE, Job.CLUB, Job.MASTERSUITE, Job.CONFINEMENT, Job.GLORYHOLE, Job.QUARTER, Job.BROTHEL, Job.DAIRY].includes(activeSlave.assignment)) {
					links.push(App.UI.DOM.link(`Have ${him} take a break and come up`, executeWalkpast, [target]));
				} else {
					links.push(App.UI.DOM.link(`Call ${him} over`, executeWalkpast, [target]));
				}
			}
		} else {
			switch (target) {
				case "fVagina":
					links.push(App.UI.DOM.link(`Fuck ${him}`, executeWalkpast, ["fFuckdollVaginal"]));
					break;
				case "fButt":
				case "fAnus":
					links.push(App.UI.DOM.link(`Fuck ${him}`, executeWalkpast, ["fFuckdollAnal"]));
					break;
				default:
					links.push(App.UI.DOM.link(`Fuck ${him}`, executeWalkpast, ["fFuckdollOral"]));
			}
		}

		if (V.debugMode && passage() !== "Walk Past List") {
			links.push(App.UI.DOM.passageLink("Show all walk past scenes", "Walk Past List"));
		}

		const frag = new DocumentFragment();
		$(frag).append(output + ' ');
		const linkSpan = App.UI.DOM.appendNewElement("span", frag, App.UI.DOM.generateLinksStrip(links));
		return frag;
	}

	/** Generate walkpast for the main slave we're looking at
	 * @param {FC.SlaveState} activeSlave
	 * @param {number} seed
	 * @returns {string}
	 */
	function primeSlave(activeSlave, seed) {
		let r = `${activeSlave.slaveName} `;
		r += walkPasts(activeSlave, seed);
		t = "";

		return r;
	}

	/** Generate walkpast for the rival of the slave we're looking at
	 * @param {FC.SlaveState} activeSlave
	 * @param {number} seed
	 * @returns {string}
	 */
	function rivalSlave(activeSlave, seed) {
		partnerSlave = getSlave(activeSlave.rivalryTarget);
		let r = "";

		const {
			he, his,
		} = getPronouns(activeSlave);

		if (partnerSlave !== undefined) { /* potential problem point */
			r += " Meanwhile, ";
			if (activeSlave.rivalry >= 3) {
				r += `${partnerSlave.slaveName}, whom ${he} hates, `;
			} else if (activeSlave.rivalry >= 2) {
				r += `${his} rival ${partnerSlave.slaveName} `;
			} else {
				r += `${partnerSlave.slaveName}, whom ${he} dislikes, `;
			}
			r += walkPasts(partnerSlave, 100 - seed);

			target = "fRival";
		}

		return r + ` `;
	}

	/** Generate walkpast for the lover of the slave we're looking at
	 * @param {FC.SlaveState} activeSlave
	 * @returns {string}
	 */
	function loverSlave(activeSlave) {
		t = "";
		partnerSlave = getSlave(activeSlave.relationshipTarget);
		const fuckSeed = jsRandom(1, 100);
		const seed = jsRandom(1, 100);
		const name = activeSlave.slaveName;
		const race = (V.seeRace ? activeSlave.race : "");

		const {
			he, him, his, himself, boy,
			He, His,
		} = getPronouns(activeSlave);

		if (partnerSlave !== undefined) {
			const {
				he2, him2, his2, himself2,
			} = getPronouns(partnerSlave).appendSuffix("2");
			const partnerName = partnerSlave.slaveName;
			const race2 = (V.seeRace ? partnerSlave.race : "");
			const activeSlaveRel = relationshipTerm(activeSlave);
			const partnerSlaveRel = relationshipTerm(partnerSlave);

			t += `${name} 和 ${partnerName} 是 `;
			if (!isSlaveAvailable(partnerSlave)) {
				if (partnerSlave.assignment === Job.DAIRY && V.dairyRestraintsSetting >= 2) {
					t += `尽力维持他们的关系，让${partnerName}成为${V.dairyName}的一部分。`;
				} else if (partnerSlave.assignment === Job.AGENT && activeSlave.assignment !== Job.AGENTPARTNER) {
					t += `通过视频通话彼此叙旧。代你管理生态城也有其好处。`;
				} else if (partnerSlave.assignment === Job.AGENTPARTNER || activeSlave.assignment === Job.AGENTPARTNER) {
					const arc = V.arcologies.find((a) => (a.leaderID === partnerSlave.ID || a.leaderID === activeSlave.ID));
					t += `在 ${arc.name} 的顶层公寓里彼此随意取乐。${V.assistant.name} 热心地把他们活动的实时画面放到了你办公室的一块大屏幕上。`;
				} else if (partnerSlave.assignment === Job.ARCADE) {
					t += `尽力维持关系，而${partnerName}对${V.arcadeName}来说不过是个洞。`;
				} else {
					t += `在你把 ${partnerName} 打得奄奄一息时，仍竭力维持某种关系。`;
				}
			} else if (seed >= 66) { /* SEXY TIMES */
				let fuckSpot = "";
				if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
					fuckSpot = `在${partnerName}的套房里`;
				} else if (activeSlave.rules.living === "luxurious") {
					fuckSpot = `在她们共用的漂亮小房间里`;
				} else {
					fuckSpot = `在奴隶宿舍里当众`;
				}

				const thirdWheelAllowed = (activeSlave.rules.release.slaves === 1) && (partnerSlave.rules.release.slaves === 1);
				if (thirdWheelAllowed && (activeSlave.fetish === "dom" || activeSlave.fetish === "sadist") && canPenetrate(activeSlave) && (partnerSlave.fetish === "dom" || partnerSlave.fetish === "sadist") && canPenetrate(partnerSlave)) {
					t += `双插另一个奴隶。他们隔着身下奴隶的肩膀面对面，`;
					if (canSee(activeSlave) && canSee(partnerSlave)) {
						t += `彼此对视着 `;
					} else {
						t += `locking lips `;
					}
					t += `在每一次看似享受和爱的表现中，因为对他们来说，将阴茎插入另一个奴隶的阴道内摩擦就是健康的性活动。${partnerName}在下面，用${him2}将受害者压在${partnerName}身上，${name}的阴茎已经完全插入她的阴道，以便${himself}也能被强迫插入。他们享受过度刺激的女孩的挣扎。`;
				} else if (activeSlave.energy > 95) {
					t += `与${fuckSpot}进行大声的性行为。${name}如此沉迷于性，以至于${he}总是想要，而${partnerName}则尽${his2}所能帮助${his2} ${activeSlaveRel}达到高潮。`;
					if (canPenetrate(activeSlave) && fuckSeed > 50) {
						if (canDoVaginal(partnerSlave)) {
							if (partnerSlave.vagina === 0 && hasBothLegs(partnerSlave)) {
								t += `${name} 在 ${partnerName} 的腿之间有 ${his} 个阴茎，并且正在享受热情的腿部按摩。`;
							} else if (partnerSlave.vagina === 0) {
								t += `${name} 在 ${partnerName} 的阴唇之间有 ${his} 个阴茎，并且正在热情地调戏 ${his} 的处女恋人。`;
							} else if (fuckSeed > 90 && hasBothLegs(partnerSlave)) {
								t += `${name}让${partnerName}跪在${his2}的膝盖上，并热情地以狗式姿势fuck ${his2}的阴道。`;
							} else if (fuckSeed > 80 && !isAmputee(activeSlave)) {
								t += `${name}将${partnerName}推到墙上，并从后面狠狠地操了${his2}的阴道。`;
							} else if (fuckSeed > 70) {
								t += `${partnerName} 让 ${name} 躺在 ${his} 背上，正热情地在 ${his} 的鸡巴上上下弹动。`;
							} else if (fuckSeed > 60) {
								t += `${name} 把 ${partnerName} 放在 ${his2} 的背上，热情地以传教士姿势与 ${his2} 的阴道交配。`;
							} else {
								t += `${name} 正热情地操弄 ${partnerName} 的阴道。`;
							}
						} else if (canDoAnal(partnerSlave)) {
							if (partnerSlave.anus === 0) {
								t += `${name}的${his} cock夹在${partnerName}的屁股之间，热情地在${his2}的后臀上进行着热狗式插入。`;
							} else if (fuckSeed > 90 && hasBothLegs(partnerSlave)) {
								t += `${name}让${partnerName}跪在${his2}的膝盖上，并热情地以狗式姿势 fucking ${his2}的屁股。`;
							} else if (fuckSeed > 80 && !isAmputee(activeSlave)) {
								t += `${name}将${partnerName}推到墙上，并从后面狠狠地操了${his2}的屁股。`;
							} else if (fuckSeed > 70) {
								t += `${partnerName} 让 ${name} 躺在 ${his} 背上，正热情地在 ${his} 的鸡巴上上下弹动。`;
							} else if (fuckSeed > 60) {
								t += `${name}把${partnerName}放在${his2}的肚子上，并热情地与${his2}的臀部发生性关系。`;
							} else {
								t += `${name} 正热情地操 ${partnerName} 的屁股。`;
							}
						} else if (partnerSlave.boobs > 800) {
							t += `${name}把${partnerName}放在${his2}的背上，并热情地与${his2}的乳房发生性关系。`;
						} else {
							t += `${name}有${partnerName}的脸对着${his}的裆部，并且热情地殴打${his2} ${canPenetrateThroat(activeSlave) ? `throat` : `mouth`}.`;
						}
					} else if (activeSlave.dick > 0 && fuckSeed > 50) {
						t += `${partnerName} 用 ${his2} 的嘴唇包裹着 ${name} 的阴茎，热情地为 ${him} 吸吮。`;
					} else if (canDoVaginal(activeSlave) && fuckSeed > 30) {
						if (canPenetrate(partnerSlave) && activeSlave.vagina > 0) {
							t += `${partnerName} 正热情地操弄 ${name} 的阴道。`;
						} else if (canDoVaginal(partnerSlave)) {
							t += `它们热情地互相夹紧并玩弄彼此的乳房。`;
						} else {
							t += `${partnerName}热情地舔着${name}的阴道。`;
						}
					} else if (canDoAnal(activeSlave) && activeSlave.anus > 0 && fuckSeed > 10) {
						if (canPenetrate(partnerSlave)) {
							t += `${partnerName} 正热情地操 ${name} 的屁股。`;
						} else if (hasAnyArms(partnerSlave)) {
							t += `${partnerName} 正热情地把拳头塞进 ${name} 的屁股。`;
						} else {
							t += `${partnerName} 正兴奋地用 dildo 痛击 ${name} 的屁股。`;
						}
					} else {
						t += `${partnerName} 正热情地用 ${his2} 的舌头让 ${name} 达到高潮。`;
					}
				} else if (activeSlave.fetishStrength > 60 && activeSlave.fetishKnown === 1 && activeSlave.fetish !== Fetish.NONE) {
					switch (activeSlave.fetish) {
						case "boobs":
							if (fuckSeed > 60 && (activeSlave.lactation > 0 || partnerSlave.lactation > 0)) {
								t += `与 ${fuckSpot} 有性意味地依偎。 `;
								if (fuckSeed > 80 && partnerSlave.lactation > 0) {
									t += `${name} 喜欢 ${partnerName} 乳房的奶质感， ${his} 的嘴唇正缠绕着一个乳头。`;
									if (hasAnyArms(partnerSlave)) {
										t += `${partnerName} 被留下，充满欲望地呻吟，调弄 ${his2} 自由的乳头，直到 ${his2} ${activeSlaveRel} 喝满 ${his}。`;
									} else {
										t += `${partnerName} 被留下充满欲望地呻吟扭动，直到 ${his2} ${activeSlaveRel} 喝饱了 ${his}，然后移向 ${his2} 另一个乳头。`;
									}
								} else {
									t += `${name} 爱被 ${his} 吸吮乳房，而且 ${partnerName} 的嘴唇缠绕着乳头。`;
									if (hasAnyArms(activeSlave)) {
										t += `${partnerName}被紧紧抱住，直到${his2}的${activeSlaveRel}被完全清空。`;
									} else {
										t += `${partnerName} 知道 ${his2} ${activeSlaveRel} 不能给 ${himself} 挤奶，并对此表示感激。`;
									}
								}
							} else if (fuckSeed > 30 && ((canPenetrate(activeSlave) && partnerSlave.nipples === "fuckable") || (canPenetrate(partnerSlave) && activeSlave.nipples === "fuckable"))) {
								t += `与${fuckSpot}进行大声的性交。${name}喜欢 `;
								if (fuckSeed > 45 && (canPenetrate(activeSlave) && partnerSlave.nipples === "fuckable")) {
									t += `利用${partnerName}可被玩弄的胸部。当${he}在揉搓时，${partnerName}胸部的颤动令人着迷。`;
								} else {
									t += `${partnerName}的鸡巴在${his}可操的乳房里感觉多么好。当${his} ${partnerSlaveRel}操${him}时，${name}的乳房中流动的律动令人催眠。`;
								}
							} else {
								t += `以较为性的方式依偎着${fuckSpot}。${name}喜欢拥有 `;
								if (activeSlave.boobs >= partnerSlave.boobs) {
									t += `${his} 的乳房被触摸和按摩，所以 ${partnerName} 照顾 ${his2} ${activeSlaveRel} 的胸部。`;
									if (!hasAnyArms(activeSlave) && !hasAnyArms(partnerSlave)) {
										t += `由于他们都没有四肢，他们互相帮助进入一个位置，使他们都能轻松地吸吮和亲吻对方的胸部。`;
									} else if (!hasAnyArms(partnerSlave)) {
										t += `由于${partnerName}是截肢者，${name}将${him2}撑在${his}的肚子上，这样${he}就能轻松地吸吮和蹭蹭。`;
									} else if (hasAnyArms(activeSlave)) {
										t += `${name} 抓住 ${partnerName} 以确保 ${his2} 的头部位于 ${his} 的胸部中央。`;
									} else {
										t += `他们在床上依偎着， ${partnerName} 形成大勺子，让 ${he2} 能够绕到后面玩弄 ${name} 的乳房。`;
									}
								} else {
									t += `一对诱人的乳房可以欣赏，所以 ${he} 将 ${his} 的注意力集中在 ${partnerName} 更大的胸部上。`;
									if (!hasAnyArms(activeSlave) && !hasAnyArms(partnerSlave)) {
										t += `由于他们都没有四肢，他们互相帮助进入一个位置，使他们都能轻松地吸吮和亲吻对方的胸部。`;
									} else if (!hasAnyArms(activeSlave)) {
										t += `由于${name}是截肢者，${partnerName}将${him}撑在${his2}的肚子上，这样${he}就能让${himself}在${his2}的胸部感到舒适。`;
									} else if (hasAnyArms(partnerSlave)) {
										t += `${partnerName} 抓住 ${name} 以确保 ${his} 的头部位于 ${his2} 的胸部中央。`;
									} else {
										t += `他们在床上依偎着， ${activeSlave} 形成大勺子，让 ${he} 能够绕到后面玩弄 ${partnerName} 的乳房。`;
									}
								}
							}
							break;
						case "buttslut":
							t += `having loud buttsex ${fuckSpot}. ${name} 是如此沉迷于肛交，以至于 ${he} 总是想要，而 ${partnerName} 则尽 ${his2} 所能去让 ${his2} ${activeSlaveRel} 满意。`;
							if (activeSlave.anus > 0 && canDoAnal(activeSlave)) {
								t += `${name} is `;
								if (hasBothLegs(activeSlave)) {
									t += `${his}双膝跪在${partnerName}面前，含住 `;
								} else {
									t += `在${partnerName}面前撅起屁股，承受`;
								}
								if (canPenetrate(partnerSlave)) {
									t += `${his2} 抬高臀部。`;
									if (activeSlave.anus > 1) {
										if (partnerSlave.dick > 4) {
											t += `${name} 明显享受着被一个足够大的阴茎从后面插入，让 ${him} 再次感到紧绷。`;
										} else if (partnerSlave.dick > 2) {
											t += `${name} 松弛的肛门轻松地接纳了 ${partnerName} 的阴茎。`;
										} else {
											t += `${name} 几乎感觉不到 ${partnerName} 的小鸡巴就在那里，但心意最重要。`;
										}
									} else {
										if (partnerSlave.dick > 4) {
											t += `${name}喘着粗气，因承受${his} ${partnerSlaveRel}巨大的阴茎而痛苦地扭动着。${partnerName}正尽${his2}所能温柔地对待。`;
										} else if (partnerSlave.dick > 2) {
											t += `${name} 正在因 ${his} 紧致的臀部被 ${his} ${partnerSlaveRel} 的大棒子拉伸而产生混合的痛苦与愉悦。`;
										} else {
											t += `${name}'s tight anus and ${partnerName}'s little dick work well together; ${name} can take it easily, and ${partnerName} 能操到一个即使对……来说也很紧的洞 ${him2}.`;
										}
									}
								} else if (partnerSlave.dick > 1) {
									if (!hasAnyArms(partnerSlave)) {
										t += `舔肛，因为 ${his} ${partnerSlaveRel} 没有手臂，而且 `;
									} else {
										t += `一个手指插入，因为 ${his} ${partnerSlaveRel} 是 `;
									}
									if (partnerSlave.dick > 6) {
										t += `too big to fit.`;
									} else {
										t += `impotent.`;
									}
									if (hasAnyArms(partnerSlave)) {
										if (activeSlave.anus > 2) {
											t += `或者更准确地说，是一个拳头插入，因为这样才能满足 ${his2} ${activeSlaveRel} 那个巨大的空洞。`;
										} else if (activeSlave.anus > 1) {
											t += ` ${partnerName}正用三根手指撑开${his2} ${activeSlaveRel}的屁眼。`;
										} else {
											t += ` ${partnerName} 正在用两个手指轻轻地 fuck ${his2} ${activeSlaveRel} 紧绷的肛门。`;
										}
									}
								} else if (partnerSlave.clit > 3) {
									t += `${his2} 肛门上抬。`;
									if (activeSlave.anus > 1) {
										t += `${name} 几乎感觉不到 ${partnerName} 那非传统的阳具在里面，但心意最重要。`;
									} else {
										t += `${name}'s tight anus and ${partnerName}'s clitdick work well together; ${name} can take it easily, and ${partnerName} 可以操一个紧裹着的洞 ${his2} sensitive rod tight.`;
									}
								} else {
									t += `一个穿戴式假阳具插进屁股里，后入式。${partnerName}正在使用一个 `;
									if (partnerSlave.anus > 2) {
										t += `用巨大的假阳具满足${his} ${activeSlaveRel}张大的洞。`;
									} else if (partnerSlave.anus > 1) {
										t += `用尺寸可观的假阳具扩张${his} ${activeSlaveRel}的屁眼。`;
									} else {
										t += `小假阴茎用来温柔地fuck ${his} ${activeSlaveRel}的紧致肛门。`;
									}
								}
							} else if (canDoAnal(activeSlave)) {
								t += `由于${name}是处男，${partnerName}正在用嘴舔${his2}的${activeSlaveRel}，而${his2}显然在享受${himself}。`;
							} else {
								t += `由于 ${name} 的肛门禁止触碰，${partnerName} 只是在玩弄过度刺激的 ${boy} 的后庭。`;
							}
							break;
						case "cumslut":
							t += `分享口腔愉悦 ${fuckSpot}。${name} 如此沉迷于口腔快感，以至于 ${he} 经常想要，而 ${partnerName} 当然也不介意接受这么多的亲吻和爱抚。`;
							if (((activeSlave.chastityPenis !== 1 && activeSlave.dick > 0) || canDoVaginal(activeSlave)) && ((partnerSlave.chastityPenis !== 1 && partnerSlave.dick > 0) || canDoVaginal(partnerSlave))) {
								t += `他们正舒服地躺下做69式，`;
								if (partnerSlave.chastityPenis !== 1 && partnerSlave.dick > 0) {
									if (canPenetrate(partnerSlave)) {
										t += `与 ${name} 饥饿地吸吮 ${his} ${partnerSlaveRel} 的勃起的阴茎。`;
									} else if (partnerSlave.dick > 7 && hasAnyArms(activeSlave)) {
										t += `与${name}贪婪地吸吮${his} ${partnerSlaveRel}的肥硕阴茎。${He}尽可能地挤压着这头巨大的怪物，努力挤出${he}一大把${his2}的精液。`;
									} else if (partnerSlave.anus > 0 && canDoAnal(partnerSlave) && partnerSlave.prostate > 0 && hasAnyArms(activeSlave)) {
										t += `与${name}贪婪地吸吮${his} ${partnerSlaveRel}的软弱阴茎。${He}将手指伸入可怜的无能${partnerName}的肛门，刺激${his2}的前列腺，以便${he2}能为${him}射精。`;
									} else if (partnerSlave.scrotum > 0 && hasAnyArms(activeSlave)) {
										t += `与 ${name} 饥饿地吸吮 ${his} ${partnerSlaveRel} 松软的阴茎。${He} 正按摩 ${his2} 的睾丸，以便 ${he2} 能为 ${him} 射精。`;
									} else if (hasAnyArms(activeSlave)) {
										t += `与${name}贪婪地吸吮${his} ${partnerSlaveRel}软弱的阴茎。${He}用手指按摩着可怜的无能${partnerName}的会阴，希望能刺激${him2}，让${he2}为${him}射精。`;
									} else {
										t += `用 ${name} 饥饿地吸吮着 ${his} ${partnerSlaveRel} 软绵绵的阴茎，希望能从 ${he} 那里引诱出点什么。`;
									}
								} else if (partnerSlave.balls > 0) {
									t += `与${name}贪婪地吸吮着${his} ${partnerSlaveRel}大腿根部的那个小孔，那里${he2}喷射出精液。`;
								} else {
									t += `而${name}目前正通过急切地舔弄${his} ${partnerSlaveRel}的珍珠，来满足${his}的口部固着。`;
								}
							} else if ((partnerSlave.chastityPenis !== 1 && partnerSlave.dick > 0) || canDoVaginal(partnerSlave)) {
								t += `${name}让${his}的脸对着${partnerName}的胯间，并且正 `;
								if (partnerSlave.chastityPenis !== 1 && partnerSlave.dick > 0) {
									if (canPenetrate(partnerSlave)) {
										t += `贪婪地吮吸 ${his} ${partnerSlaveRel}的勃起的阴茎。`;
									} else if (partnerSlave.dick > 7 && hasAnyArms(activeSlave)) {
										t += `贪婪地吸吮${his} ${partnerSlaveRel}的肥硕阴茎。${He}尽可能地挤压着这头巨大的怪物，努力挤出${he}一大把${his2}的精液。`;
									} else if (partnerSlave.anus > 0 && canDoAnal(partnerSlave) && partnerSlave.prostate > 0 && hasAnyArms(activeSlave)) {
										t += `饥渴地吸吮着${his} ${partnerSlaveRel}软弱的阴茎。${He}把一根手指伸进可怜的无能的${partnerName}的屁股里，刺激${his2}的前列腺，这样${he2}就可以为${him}射精。`;
									} else if (partnerSlave.scrotum > 0 && hasAnyArms(activeSlave)) {
										t += `饥渴地吸吮着${his} ${partnerSlaveRel}软绵绵的阴茎。${He}正在按摩${his2}的睾丸，以便${he2}能为${him}射精。`;
									} else if (hasAnyArms(activeSlave)) {
										t += `饥渴地吸吮着${his} ${partnerSlaveRel}软绵绵的阴茎。${He}用手指按摩着可怜的${partnerName}无力的会阴，希望能刺激${him2}，以便${he2}能为${him}射精。`;
									} else {
										t += `贪婪地吸吮 ${his} ${partnerSlaveRel} 松软的阴茎，希望 ${he} 能够激发一些反应。`;
									}
								} else if (partnerSlave.balls > 0) {
									t += `贪婪地吸吮 ${his} ${partnerSlaveRel} 阴部上的小孔，那是 ${he2} 喷射精液的地方。`;
								} else {
									t += `正热切地舔弄${his} ${partnerSlaveRel}的珍珠，暂时满足${his}的口部癖好。`;
								}
							} else if (partnerSlave.balls > 0) {
								t += `${name} 正急切地舔着 ${his} ${partnerSlaveRel} 最近的一次精液。`;
							} else if (activeSlave.balls > 0) {
								t += `${name} 正在与 ${his} ${partnerSlaveRel} 亲吻，就在 ${he2} 刚刚舔光了所有 ${his} 的精液，想要与 ${him} 分享之后。`;
							} else {
								t += `他们唇齿相接，正热情地亲热。`;
							}
							break;
						case "submissive":
							t += `与${fuckSpot}摔跤。${name}如此顺从，以至于${he}希望一直被迫在性方面满足${partnerName}，所以${he2}尽${his2}所能，把${he}所喜爱的持续支配给予${his2} ${activeSlaveRel}。`;
							if (canPenetrate(partnerSlave) && fuckSeed > 50) {
								if (canDoVaginal(activeSlave)) {
									if (activeSlave.vagina === 0) {
										t += `${partnerName} 正用 ${his2} 的勃起部位沿着 ${name} 的处女阴部摩擦，并强迫 ${him} 展现 ${he} 多么想要它。`;
									} else if (fuckSeed > 90 && hasBothLegs(activeSlave)) {
										t += `${partnerName} 在 ${his} 的膝盖上压着 ${name}，强行以狗仔式姿势插入 ${his} 的狗洞，同时对着 ${his2} 这个 ${activeSlaveRel} 的贱女人倾泻着爱的辱骂。`;
									} else if (fuckSeed > 80 && !isAmputee(activeSlave) && hasAnyArms(partnerSlave)) {
										t += `${partnerName}把${name}推到墙上，从后面操${his}的屄，同时向${his2}这个${activeSlaveRel}贱货倾泻充满爱意的辱骂。`;
									} else if (fuckSeed > 70) {
										t += `${partnerName}正在${his2}背上，并强迫${name}骑着${his2}的 dick，同时对着${his2}这个 bitch 般的 ${activeSlaveRel} 下着满是爱意的侮辱性言语。`;
									} else if (fuckSeed > 60 && activeSlave.belly < 500 && hasAnyLegs(partnerSlave)) {
										t += `${partnerName}把${name}放在${his}的背上，并困在交配压板中，这正是一个${activeSlaveRel} bitch应有的位置。`;
									} else {
										t += `${partnerName} 正在强迫 ${himself2} 把东西塞进 ${name} 的阴道，同时对着 ${his2} 这个该死的 ${activeSlaveRel} 喷洒着爱的侮辱。`;
									}
								} else if (canDoAnal(activeSlave)) {
									if (activeSlave.anus === 0) {
										t += `${partnerName} 正在围绕 ${his2} 的 erection 的尖端环绕 ${name} 的处女肛门打转，并强迫 ${him} 展现 ${he} 多么想要它。`;
									} else if (fuckSeed > 90 && hasBothLegs(activeSlave)) {
										t += `${partnerName} 让 ${name} 跪在 ${his} 的膝盖上，并强行以狗式姿势 fucking ${his} 的屁股，同时对 ${his2} 这个 bitch 的 ${activeSlaveRel} 倾泻着爱的侮辱。`;
									} else if (fuckSeed > 80 && !isAmputee(activeSlave) && hasAnyArms(partnerSlave)) {
										t += `${partnerName} 把 ${name} 推到墙边，并从背后 fucking ${his} 的屁股，同时对 ${his2} 这个 bitch 的 ${activeSlaveRel} 倾泻着爱的侮辱。`;
									} else if (fuckSeed > 70) {
										t += `${partnerName} 在 ${his2} 背上，并强迫 ${name} 用 ${his2} 的 dick 肛交，同时对着 ${his2} 这个 ${activeSlaveRel} 的贱人 raining loving insults。`;
									} else if (fuckSeed > 60) {
										t += `${partnerName} 已经将 ${name} 面朝下按在地上，${him} 被困在 ${his2} 的体重下，而 ${he2} 正在 fucking ${his2} 的 ass。`;
									} else {
										t += `${partnerName} 正在强迫 ${himself2} 把 ${name} 插入到 ${his2} 你这个 ${activeSlaveRel} 的屁股里，同时对着 ${his2} 你这个 ${activeSlaveRel} 女人倾泻着爱的侮辱。`;
									}
								} else if (activeSlave.boobs > 800) {
									t += `${partnerName}把${name}放在${his}的背上，并强行与${his}的乳房发生性关系。`;
								} else {
									t += `${partnerName}有${name}的脸对着${his2}的裆部并强行撞击${his} ${canPenetrateThroat(activeSlave) ? `throat` : `mouth`}.`;
								}
							} else if (partnerSlave.dick > 0 && fuckSeed > 50) {
								t += `${name}让${his}的双唇裹住${partnerName}的阴茎，并且正在承受${canPenetrateThroat(partnerSlave) ? `deepthroating` : `facefucking`} from ${him2}.`;
							} else if (canDoVaginal(partnerSlave) && fuckSeed > 30) {
								if (canPenetrate(activeSlave)) {
									if (partnerSlave.vagina === 0 && hasAnyLegs(partnerSlave)) {
										t += `${partnerName} 的脚踩在 ${name} 膨胀的阴茎上，缓慢而有条不紊地让 ${him} 一直处在即将射精的边缘，而 ${he} 则恳求 ${him2} 继续。`;
									} else if (partnerSlave.vagina === 0) {
										t += `${partnerName} 正用 ${his2} 的处女阴部沿着 ${name} 的勃起部位摩擦，并强迫 ${him} 展现 ${he} 多么迫切地想要插入 ${him2}。当然，这不会发生，${name} 也知道这一点。`;
									} else if (fuckSeed > 45 && hasBothArms(activeSlave)) {
										t += `${partnerName} 正强迫 ${name} 将 ${him2} 举过头顶，而 ${he2} 正被 ${his2} 他妈的 ${activeSlaveRel} 老子狠狠地操着。`;
									} else if (fuckSeed > 40 && !isAmputee(activeSlave) && hasAnyArms(partnerSlave)) {
										t += `${partnerName} 将 ${name} 押在墙上，并强行将 ${his} 的阴茎插入 ${his2} 的阴道中。`;
									} else if (fuckSeed > 35) {
										t += `${partnerName} 把 ${name} 放在 ${his} 背上，并骑着 ${his} 的鸡巴，同时对着 ${his2} 他妈的 ${activeSlaveRel} 倾泻着满口的爱的侮辱。`;
									} else {
										t += `${partnerName} 把 ${name} 放在 ${his} 背上，并强行让 ${his} 的鸡巴在反向的 missionary 位姿中进入自己，同时对着 ${his2} 他妈的 ${activeSlaveRel} 倾泻着满口的爱的侮辱。`;
									}
								} else if (canDoVaginal(activeSlave)) {
									t += `${partnerName} 正在剪裁 ${name}，同时对着 ${his2} 个 bitch 的 ${activeSlaveRel} 喷洒着爱的侮辱。`;
								} else {
									t += `${partnerName} 正在舔 ${name} 的阴道，而 ${he2} 正在对 ${his2} 这个该死的 ${activeSlaveRel} 下着充满爱意的侮辱。`;
								}
							} else if (canDoAnal(partnerSlave) && fuckSeed > 10) {
								if (canPenetrate(activeSlave)) {
									if (partnerSlave.anus === 0 && hasAnyLegs(partnerSlave)) {
										t += `${partnerName} 的脚踩在 ${name} 膨胀的阴茎上，缓慢而有条不紊地让 ${him} 一直处在即将射精的边缘，而 ${he} 则恳求 ${him2} 继续。`;
									} else if (partnerSlave.vagina === 0) {
										t += `${partnerName} 正在用 ${his2} 的处女肛门摩擦 ${name} 阴茎的顶端，并强迫 ${him} 展现 ${he} 多么渴望将它插入 ${him2} 的欲望。当然，这不会发生，${name} 很清楚这一点。`;
									} else if (fuckSeed > 20 && hasBothArms(activeSlave)) {
										t += `${partnerName} 正在强迫 ${name} 将 ${him2} 举起来，而 ${he2} 正被 ${his2} 那个 ${activeSlaveRel} 肛交。`;
									} else if (fuckSeed > 10 && !isAmputee(activeSlave) && hasAnyArms(partnerSlave)) {
										t += `${partnerName}把${name}按在${him2}身后的墙上，并强行将${his}的阴茎从肛门插入。`;
									} else {
										t += `${partnerName} 的 ${name} 在 ${his} 的背上，同时 ${partnerName} 正在 ${his} 的阴茎上骑着，并对 ${his2} 这个 ${activeSlaveRel} 的贱女人倾泻着爱的侮辱。`;
									}
								} else if (hasAnyArms(partnerSlave)) {
									t += `${partnerName} 正在将手插入 ${name} 的臀部，同时对 ${his2} 这个卑贱的 ${activeSlaveRel} 倾泻着爱的侮辱。`;
								} else {
									t += `${partnerName}用一个假阴茎猛烈地fuck着${name}的屁股，同时对${his2} bitch的${activeSlaveRel}倾倒着爱的侮辱。`;
								}
							} else {
								t += `${partnerName} 正强迫 ${name} 使用 ${his} 的舌头让 ${him2} 达到高潮。`;
							}
							break;
						case "dom":
							t += `摔跤 ${fuckSpot}。${name} 对其他奴隶如此强势，以至于 ${he} 更愿意拿 ${he} 想要的东西，而 ${partnerName} 则尽 ${his2} 所能，把 ${his2} ${activeSlaveRel} 送给 ${he} 爱上的那场战斗。`;
							if (canPenetrate(activeSlave) && fuckSeed > 50) {
								if (canDoVaginal(partnerSlave)) {
									if (partnerSlave.vagina === 0) {
										t += `${name} has ${partnerName} pinned to the ground with ${his} dick lined up with {his2} 处女的小穴。 ${partnerName} is struggling and pleading with ${him} not to take it like this.`;
									} else if (fuckSeed > 90 && hasBothLegs(activeSlave)) {
										t += `${name} has ${partnerName} on ${his} knees and is forcibly fucking ${his2} pussy doggy style while {he2} struggles to get away.`;
									} else if (fuckSeed > 80 && hasAnyArms(activeSlave) && !isAmputee(partnerSlave)) {
										t += `${name}把${partnerName}推到墙上，从后面fuck着${his}的阴道，而{he2}努力挣扎着想要逃脱。`;
									} else if (fuckSeed > 70 && hasAnyArms(activeSlave)) {
										t += `${name}在${his}背上，强迫${partnerName}骑着${his}的 dick，同时紧紧抓住${his2}的臀部。`;
									} else if (fuckSeed > 60 && partnerSlave.belly < 500 && hasAnyLegs(activeSlave)) {
										t += `${name} 在 ${his2} 背上压着 ${partnerName}，并将其困在交配压板中。${partnerName} 正在挣扎，并恳求 ${him} 不要让 ${him2} 怀孕。`;
									} else {
										t += `${name}正在将${himself}强行塞入${partnerName}的阴道，而{he2}努力想要挣脱。`;
									}
								} else if (canDoAnal(partnerSlave)) {
									if (partnerSlave.anus === 0) {
										t += `${name} 正在用 ${his} 的阴茎尖端环绕 ${partnerName} 的处女肛门。${partnerName} 正在挣扎，并恳求 ${him} 不要这样强行进入。`;
									} else if (fuckSeed > 90 && hasBothLegs(activeSlave)) {
										t += `${name} has ${partnerName} on ${his2} knees and is forcibly fucking ${his2} ass doggy style while {he2} struggles to get away.`;
									} else if (fuckSeed > 80 && hasAnyArms(activeSlave) && !isAmputee(partnerSlave)) {
										t += `${name}把${partnerName}推到墙上，从后面fuck着${his2}的屁股，而{he2}努力挣扎着想要逃脱。`;
									} else if (fuckSeed > 70 && hasBothArms(activeSlave)) {
										t += `${name} 在 ${his} 背上，强迫 ${partnerName} 骑在 ${his} 的阴茎上进行肛交，同时牢牢抓住 ${his2} 的臀部。`;
									} else if (fuckSeed > 60) {
										t += `${name}把${partnerName}脸朝下推倒在地，使${him2}被困在${his}的重量之下，同时${he}操${his2}的屁股。`;
									} else {
										t += `${name}正强行把${himself}塞进${partnerName}的屁股里，而{he2}挣扎着想要逃开。`;
									}
								} else if (partnerSlave.boobs > 800) {
									t += `${name}把${partnerName}放在${his2}的背上，并强行与${his2}的乳房发生性关系。`;
								} else {
									t += `${name}有${partnerName}的脸对着${his}的下体，并强行撞击${his2} ${canPenetrateThroat(activeSlave) ? `throat` : `mouth`}.`;
								}
							} else if (activeSlave.dick > 0 && fuckSeed > 50) {
								t += `${name} 是 ${canPenetrateThroat(activeSlave) ? `deepthroating` : `facefucking`} ${partnerName} as ${he2} struggles to breath.`;
							} else if (canDoVaginal(activeSlave) && fuckSeed > 30) {
								if (canPenetrate(partnerSlave) && activeSlave.vagina !== 0) {
									if (fuckSeed > 45 && hasBothArms(partnerSlave)) {
										t += `${name} 正强迫 ${partnerName} 将 ${him} 举过头顶，而 ${he} 却在从一个不情愿的伴侣那里享受着猛烈的阴道性交。`;
									} else if (fuckSeed > 40 && hasAnyArms(activeSlave) && !isAmputee(partnerSlave)) {
										t += `${name} 将 ${partnerName} 押在墙上，并强行将 ${his2} 的阴茎插入 ${his} 的阴道中。`;
									} else if (fuckSeed > 35) {
										t += `${name} 的 ${partnerName} 在 ${his2} 的背上，同时骑着 ${his2} 的 dick，而 ${he2} 正试图将 ${him} 摔下去。`;
									} else {
										t += `${name} 的 ${partnerName} 在 ${his2} 的背上，${name} 正强行让 ${his} 的阴茎在反向传教士姿势中插入，而 ${he2} 则努力避免在 ${his2} 的强奸者身上射精。`;
									}
								} else if (canDoVaginal(activeSlave) && activeSlave.vagina !== 0) {
									t += `${name}正用双腿夹住挣扎的${partnerName}。`;
								} else {
									t += `${name} 跨坐在 ${partnerName} 的脸上，强迫 ${him2} 舔 ${him} 的逼。`;
								}
							} else if (canDoAnal(activeSlave) && canPenetrate(partnerSlave) && fuckSeed > 10 && activeSlave.anus !== 0) {
								if (fuckSeed > 20 && hasBothArms(activeSlave)) {
									t += `${name} 正强迫 ${partnerName} 将 ${him} 举过头顶，而 ${he} 则从一个不愿接受的伴侣那里享受着美妙的肛交。`;
								} else if (fuckSeed > 10 && hasAnyArms(activeSlave) && !isAmputee(partnerSlave)) {
									t += `${name}把${partnerName}按在墙上，正强行将${his2}的阴茎插入${his}的肛门。`;
								} else {
									t += `${name}让${partnerName}趴在${his2}背上，从肛门骑乘${his2}的阴茎，而${he2}则试图把${him}甩下去。`;
								}
							} else {
								let useStrapOn = false;
								t += `${name} 骑在 ${partnerName} 身上接受口交，不过随着 ${name} 强行施力，这更像是粗暴的颜面骑乘 `;
								if (canPenetrate(activeSlave)) {
									t += `${his} cock `;
								} else if (activeSlave.clit >= 3) {
									t += `${his} clit `;
								} else {
									useStrapOn = true;
									t += `a strap-on `;
								}
								if (useStrapOn || canPenetrateThroat(activeSlave)) {
									t += `顺着${partnerName}的喉咙而下。`;
								} else {
									t += `进入 ${partnerName} 的嘴里。`;
								}
							}
							break;
						case "sadist":
							t += `玩痛苦游戏 ${fuckSpot}。${name} 喜欢伤害其他奴隶，甚至 ${his} 的朋友，而 ${partnerName} 则尽可能地服从 ${his} 的痛苦折磨，无论 ${name} 是劝诱还是强迫 ${him2} 去做。`;
							if (hasAnyArms(activeSlave) && hasAnyLegs(activeSlave)) {
								t += `${name} 将 ${partnerName} 抬到 ${his} 膝盖上，并有条不紊地抽打 ${his2} ${race2} 的屁股。`;
							} else if (hasAnyArms(activeSlave)) {
								t += `${name} 把 ${partnerName} 按在地上，正有条不紊地抽打 ${his2} ${race2} 的屁股。`;
							} else if (hasAnyLegs(activeSlave)) {
								t += `${name} 将 ${partnerName} 抬到 ${his} 膝盖上，并有条不紊地用嘴叼着一根藤条抽打 ${his2} ${race2} 的屁股。`;
							} else {
								t += `${name} 将 ${partnerName} 抛在地上，并有条不紊地用嘴叼着一根藤条抽打 ${his2} ${race2} 的屁股。即使没有四肢，${name} 也找到了办法。`;
							}
							break;
						case "masochist":
							t += `正在玩疼痛游戏 ${fuckSpot}。 ${name} 喜欢被伤害，所以 ${partnerName} 经常通过打屁股、拍打、捏掐以及更奇特的虐待方式来满足 ${him}。`;
							if (hasAnyArms(partnerSlave) && hasAnyLegs(partnerSlave)) {
								t += `${partnerName} 把 ${name} 拖到 ${his2} 膝盖上，正有条不紊地抽打 ${his} 的 ${race} 臀部。`;
							} else if (hasAnyArms(partnerSlave)) {
								t += `${partnerName} 把 ${name} 按在地上，正有条不紊地抽打 ${his} ${race} 的屁股。`;
							} else if (hasAnyLegs(partnerSlave)) {
								t += `${partnerName}把${name}按在${his}的膝盖上，用嘴里叼着的枝条有条不紊地抽打${his}的${race}屁股。`;
							} else {
								t += `${partnerName}把${name}按在地上，用嘴里叼着的枝条有条不紊地抽打${his}的${race}屁股。一个没有四肢的${activeSlaveRel}并不会阻止${name}按${he}渴望的方式被折腾。`;
							}
							break;
						case "humiliation":
							t += `进行公开可见的性行为 `;
							if (activeSlave.rules.living === "luxurious") {
								t += `在她们共用的那间舒适小房间的门口。`;
							} else if (activeSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
								t += `in ${name}'s suite.`;
							} else {
								t += `在奴隶宿舍附近的走廊里。`;
							}
							t += `${name} 假装在其他奴隶面前讨厌被 fucking ${him}，但 ${partnerName} 知道 ${his2} ${activeSlaveRel} 喜欢这种轻微的羞辱。${partnerName}`;
							if (((canDoVaginal(activeSlave) && activeSlave.vagina > 0) || (canDoAnal(activeSlave) && activeSlave.anus > 0)) && fuckSeed > 50) {
								t += `让 ${his2} 的背靠在门框上，${name} 坐在 ${his2} 的腿上，这样 ${he} 就可以在经过的奴隶面前脸红，而 ${he} 懦懦地骑在 ${partnerName} 的 `;
								if (partnerSlave.dick > 0 && canPenetrate(partnerSlave)) {
									t += `cock `;
								} else {
									t += `strap-on `;
								}
								if (activeSlave.vagina > 0 && canDoVaginal(activeSlave) && (fuckSeed > 60 || !canDoAnal(activeSlave) || activeSlave.anus === 0)) {
									t += `in ${his} 小穴。`;
								} else {
									t += `up ${his} 臀部。`;
								}
							} else if (activeSlave.dick === 1 && hasAnyArms(partnerSlave) && fuckSeed > 40) {
								t += `在公开场合把${name}那可怜的小鸡鸡扯出来，让${he}感到羞愧和颤抖，路过的奴隶们都能看到${he}有多么的渺小。`;
							} else if (activeSlave.dick === 1 && fuckSeed > 20) {
								t += `让${name}在公开场合给${him2}口交，这样${he}就会在经过的奴隶们面前羞愧难当、浑身发抖，让他们看到${he}是个多么下作的妓女。`;
							} else {
								t += `在公开场合给${name}口交，让${he}因过往奴隶看到${him}高潮时而脸红颤抖。`;
							}
							break;
						case "pregnancy":
							t += `与${fuckSpot}进行亲密性交。${name}的 `;
							if (activeSlave.belly >= 5000) {
								t += `中部严重圆凸， `;
							} else if (activeSlave.belly >= 1500) {
								t += `中部相当肿胀， `;
							} else {
								t += `繁殖的冲动正在肆虐，`;
							}
							t += ` 而${partnerName}尽${his2}所能让${his2} ${activeSlaveRel}满意。`;
							if (canPenetrate(activeSlave) && fuckSeed > 70) {
								if (canDoVaginal(partnerSlave) && partnerSlave.vagina > 0 && fuckSeed > 90) {
									if (partnerSlave.belly >= 5000) {
										t += `${partnerName} is `;
										if (partnerSlave.bellyPreg >= 1500) {
											t += `heavily pregnant `;
										} else {
											t += `hugely gravid `;
										}
										t += `${himself2} `;
										if (activeSlave.belly >= 5000) {
											if (hasAnyLegs(activeSlave) && hasAllLimbs(partnerSlave)) {
												t += `于是 ${name} 让 ${him2} 四肢着地，${he} 从后面 fucking ${him2}，同时把 ${his} 的肚子放在 ${his} 爱的背上。`;
											} else {
												t += `所以${he2}正尽${he2}所能与${name}交缠在一起，两人合在一起的肚子互相挤压着。`;
											}
										} else {
											t += `>如此 ${he2} 便将 ${name} 放在 ${his} 背上，好让 ${he2} 能一边乘骑 ${him} 一边`;
											if (hasAnyArms(activeSlave)) {
												t += `让 ${him} 抚摸 ${his2} 颤动的肚子。`;
											} else {
												t += `让 ${him} 满脸都是肚子。`;
											}
										}
									} else if (partnerSlave.belly === 0) {
										t += `${partnerName}被${name}按在${his2}的背上`;
										if (activeSlave.belly >= 5000) {
											t += `的肚子，因为${he}正尽${his}最大努力想让${him2}怀上孩子。`;
										} else {
											t += ` 在交配压制中，${he} 正竭尽 ${his} 全力想让 ${him2} 怀上孩子。`;
										}
									} else {
										if (activeSlave.belly >= 5000) {
											t += `${partnerName} 在 ${his} 背上装了 ${name}，这样 ${he2} 就可以骑着 ${him}，同时尽情关注 ${his} 可爱的肚子。`;
										} else {
											t += `${name} 在 ${his2} 背上放了 ${partnerName}，这样 ${he} 就可以在 lavishing attention on ${his2} 膨胀的肚子的同时 fuck ${him2}。`;
										}
									}
								} else if (canDoAnal(partnerSlave) && partnerSlave.anus > 0 && fuckSeed > 80) {
									if (partnerSlave.belly >= 5000) {
										t += `${partnerName} is `;
										if (partnerSlave.bellyPreg >= 1500) {
											t += `heavily pregnant `;
										} else {
											t += `hugely gravid `;
										}
										t += `${himself2} `;
										if (activeSlave.belly >= 5000) {
											if (hasAnyLegs(activeSlave) && hasAllLimbs(partnerSlave)) {
												t += `所以 ${name} 让 ${him2} 四脚朝天，${he} 在 ${his2} 背上休息着 ${his} 肚子，同时 ${his2} 操 ${his2} 的屁股。`;
											} else {
												t += `所以${he2}尽可能地与${he2}缠绕在一起，以便${name}在${his}的腹部推入${his2}的背部进行肛交。`;
											}
										} else {
											t += `所以${he2}让${name}趴在${his}的背上，这样${he2}就可以在${him}的背上进行肛交，同时`;
											if (hasAnyArms(activeSlave)) {
												t += `让 ${him} 抚摸 ${his2} 颤动的肚子。`;
											} else {
												t += `让 ${him} 满脸都是肚子。`;
											}
										}
									} else if (partnerSlave.belly === 0) {
										if (activeSlave.belly >= 5000) {
											t += `${partnerName}让${name}趴在${his}的背上，这样${he2}就可以在${him}的背上进行肛交，同时用${his2}的臀部挑逗${his}的腹部。`;
										} else {
											t += `${partnerName}被${name}按在${his2}的肚子上，而${he}则努力试图${his}去肛门受孕。`;
										}
									} else {
										if (activeSlave.belly >= 5000) {
											t += `${partnerName} 在 ${his} 背上装了 ${name}，这样 ${he2} 就可以一边调戏 ${his} 宝贵的肚子，一边从 ${him} 后面骑上。`;
										} else {
											t += `${name} 在 ${his2} 背上戴着 ${partnerName}，这样 ${he} 就可以一边调戏 ${his2} 鼓胀的肚子，一边从后面肛交 ${him2}。`;
										}
									}
								} else if (partnerSlave.boobs >= 2000 && partnerSlave.belly >= 10000 && fuckSeed > 75) {
									t += `${name}正在享受${his}的阴茎夹在${partnerName}的乳房和腹部之间的感觉。`;
								} else {
									if (activeSlave.belly >= 5000) {
										t += `${name} is squirming under the sensations of ${partnerName}'s lips around ${his} dick and {his2} head against ${his} underbelly.`;
									} else {
										t += `${partnerName}正拼命试图通过从${him}体内吸出一股又一股精液来平息${name}的性欲。`;
									}
								}
							} else if (canDoVaginal(activeSlave) && fuckSeed > 30) {
								if (canPenetrate(partnerSlave) && activeSlave.vagina > 0 && activeSlave.preg === 0 && activeSlave.ovaries === 1) { // impreg
									if (partnerSlave.belly >= 5000) {
										t += `${partnerName} is `;
										if (partnerSlave.bellyPreg >= 1500) {
											t += `heavily pregnant `;
										} else {
											t += `hugely gravid `;
										}
										t += `${himself2}, 但${name}不能抱怨隆起的头颅顶着${him}，因为${he2}热情地试图通过在${him}里放一个婴儿来满足${his}的欲望。`;
									} else {
										t += `${partnerName}把${name}按在${his}背上，形成交配姿势，而${he2}热情地试图通过在${him}里放一个婴儿来满足${his}的欲望。`;
									}
								} else {
									if (fuckSeed > 50) { // vanilla
										if (canPenetrate(partnerSlave) && activeSlave.vagina !== 0) {
											if (partnerSlave.belly >= 5000) {
												t += `${partnerName} is `;
												if (partnerSlave.bellyPreg >= 1500) {
													t += `heavily pregnant `;
												} else {
													t += `hugely gravid `;
												}
												t += `${himself2} `;
												if (activeSlave.belly >= 5000) {
													t += `所以 ${he2} 在 ${his} 一侧有 ${name}，这样 ${he2} 就可以尽可能地用他们的腹部互相阻挡，去 fuck ${his} 的 pussy，就像 ${he2} 一样。`;
												} else {
													t += `所以 ${he2} 在 ${his} 背上放了 ${name}，这样 ${he2} 就可以尽可能地用 ${his2} 肚子挡住 ${his} 的屁股，以最好的方式 fuck ${he2}。`;
												}
											} else if (activeSlave.belly >= 5000) {
												t += `${name} 正在沉重地在 ${partnerName} 的坚硬阴茎上跳跃，而 ${he2} 则努力支撑着 ${his} 怀孕的身躯。`;
											} else {
												t += `${partnerName} 把 ${name} 按在 ${his} 背上，用交配的姿势压着，${he2} 忠实地把另一股精液射进 ${his} 疼痛的阴道里。`;
											}
										} else if (partnerSlave.dick > 0 && activeSlave.belly < 500) {
											t += `${partnerName} 正在让 ${his2} 软弱的阴茎达到高潮，并确保每一滴都进入 ${name} 的阴道。`;
										} else {
											if (partnerSlave.belly >= 5000) {
												t += `${partnerName} is `;
												if (partnerSlave.bellyPreg >= 1500) {
													t += `heavily pregnant `;
												} else {
													t += `hugely gravid `;
												}
												t += `${himself2} `;
												if (activeSlave.belly >= 5000) {
													t += `于是 ${he2} 与 ${name} 肚皮贴着肚皮亲热。`;
												} else {
													t += `于是 ${he2} 与 ${name} 面对面亲热。`;
												}
											} else if (activeSlave.belly >= 5000) {
												t += `${partnerName}在挑逗${his2}爱人的大肚子。`;
											} else {
												t += `${name}和${partnerName}都假装自己大腹便便，相互依偎着。`;
											}
										}
									} else if (canDoVaginal(partnerSlave) && fuckSeed > 40) { // scissor
										if (partnerSlave.belly >= 5000) {
											t += `${partnerName} is `;
											if (partnerSlave.bellyPreg >= 1500) {
												t += `heavily pregnant `;
											} else {
												t += `hugely gravid `;
											}
											t += `${himself2} `;
											if (activeSlave.belly >= 5000) {
												t += `所以${he2}和${name}正尽最大努力磨镜，尽管不断膨胀的身体碍手碍脚。`;
											} else {
												t += `所以${name}正品味着${his2}的肚脐描摹${his}的缝隙的感觉。`;
											}
										} else {
											t += `${name} and ${partnerName} `;
											if (activeSlave.vagina > 0 && partnerSlave.vagina > 0) {
												t += `被锁在一起并共用一个双头 dildo。`;
											} else {
												t += `are enthusiastically tribbing.`;
											}
										}
									} else { // oral
										if (partnerSlave.belly >= 5000) {
											t += `${partnerName} is `;
											if (partnerSlave.bellyPreg >= 1500) {
												t += `heavily pregnant `;
											} else {
												t += `hugely gravid `;
											}
											t += `${himself2} `;
											if (activeSlave.belly >= 5000) {
												if (activeSlave.dick > 0 && fuckSeed > 25) {
													t += `so ${he2} has to try ${his2} hardest to suck ${name}'s dick with ${his2} belly hindering ${his2} movements; something ${name} 极其享受，仅次于那种感觉 ${his2} head brushing against ${his} underbelly.`;
												} else {
													t += `so ${he2} has to try ${his2} hardest to orally service ${name} with ${his2} belly in the way; something ${name} 极其享受，仅次于那种感觉 ${his2} head brushing against ${his} underbelly.`;
												}
											} else {
												if (activeSlave.dick > 0 && fuckSeed > 25) {
													t += `so ${he2} has to try ${his2} hardest to suck ${name}'s dick with ${his2} belly hindering ${his2} movements; something ${name} enjoys tremendously.`;
												} else {
													t += `so ${he2} has to try ${his2} hardest to orally service ${name} with ${his2} belly in the way; something ${name} enjoys tremendously.`;
												}
											}
										} else if (activeSlave.belly >= 5000) {
											if (activeSlave.dick > 0 && fuckSeed > 25) {
												t += `${partnerName} 让 ${name} 躺在 ${his} 自己的怀孕肚子下，这样 ${he2} 就可以悠闲地吸 ${his} 的阴茎，同时用 ${his} 敏感的下腹部轻轻摩擦 ${him} 来逗弄 ${him}。`;
											} else {
												t += `${partnerName} 把 ${name} 按在 ${his} 自己的 gravidity 下，这样 ${he2} 就可以悠闲地吃掉 ${him}，同时通过轻触 ${him} 敏感的腹部来取笑 ${his}。`;
											}
										} else {
											if (activeSlave.dick > 0 && fuckSeed > 25) {
												t += `${partnerName}正拼命试图通过从${him}体内吸出一股又一股精液来平息${name}的性欲。`;
											} else {
												t += `${name} 在 ${partnerName} 舌头带来的感官刺激下扭动，而 ${he2} 正卖力地试图平复 ${his} 的性欲。`;
											}
										}
									}
								}
							} else if (canDoAnal(activeSlave) && canPenetrate(partnerSlave) && fuckSeed > 10) {
								if (activeSlave.anus > 0 && activeSlave.preg === 0 && activeSlave.mpreg === 1) { // impreg
									if (partnerSlave.belly >= 5000) {
										t += `${partnerName} is `;
										if (partnerSlave.bellyPreg >= 1500) {
											t += `heavily pregnant `;
										} else {
											t += `hugely gravid `;
										}
										t += `${himself2}, 但${name}似乎并不介意隆起的头颅顶着${his}的背部，因为${he2}正热切地试图通过在${him}里放一个婴儿来满足${his}的欲望。`;
									} else {
										t += `${partnerName} 在 ${his} 肚子上钉住了 ${name}，而 ${he2} 狂热地试图通过在 ${him} 里放一个婴儿来满足 ${his} 的欲望。`;
									}
								} else if (activeSlave.anus === 0) {
									if (partnerSlave.belly >= 5000) {
										t += `${partnerName} is `;
										if (partnerSlave.bellyPreg >= 1500) {
											t += `heavily pregnant `;
										} else {
											t += `hugely gravid `;
										}
										t += `${himself2} `;
										if (activeSlave.belly >= 5000) {
											t += `于是 ${he2} 与 ${name} 肚皮贴着肚皮亲热。`;
										} else {
											t += `于是 ${he2} 与 ${name} 面对面亲热。`;
										}
									} else if (activeSlave.belly >= 5000) {
										t += `${partnerName}在挑逗${his2}爱人的大肚子。`;
									} else {
										t += `${name}和${partnerName}都假装自己大腹便便，相互依偎着。`;
									}
								} else {
									if (partnerSlave.belly >= 5000) {
										t += `${partnerName} is `;
										if (partnerSlave.bellyPreg >= 1500) {
											t += `heavily pregnant `;
										} else {
											t += `hugely gravid `;
										}
										t += `${himself2} `;
										if (activeSlave.belly >= 5000) {
											t += `所以${he2}让${name}在${his}这边，这样${he2}就可以尽可能地用${he2}的方式去${his}的屁股。`;
										} else {
											t += `所以${he2}让${name}在${his}的前面，这样${he2}就可以尽可能地用${he2}的方式去${his}的屁股，而${his2}的肚子挡在中间。`;
										}
									} else if (activeSlave.belly >= 5000) {
										t += `${name}正重重地在${partnerName}的勃起阴茎上跳跃，而${he2}努力地满足${his2}怀孕的伴侣的肛交需求。`;
									} else {
										t += `${partnerName}把${name}牢牢地钉在${his}的前面，${he2}则忠实地犁着${his}急需的肛门，试图满足${his}无尽的欲望。`;
									}
								}
							} else { // oral
								if (partnerSlave.belly >= 5000) {
									t += `${partnerName} is `;
									if (partnerSlave.bellyPreg >= 1500) {
										t += `heavily pregnant `;
									} else {
										t += `hugely gravid `;
									}
									t += `${himself2} `;
									if (activeSlave.belly >= 5000) {
										if (activeSlave.dick > 0 && fuckSeed > 5) {
											t += `so ${he2} has to try ${his2} hardest to suck ${name}'s dick with ${his2} belly hindering ${his2} movements; something ${name} 极其享受，仅次于那种感觉 ${his2} head brushing against ${his} underbelly.`;
										} else {
											t += `so ${he2} has to try ${his2} hardest to orally service ${name} with ${his2} belly in the way; something ${name} 极其享受，仅次于那种感觉 ${his2} head brushing against ${his} underbelly.`;
										}
									} else {
										if (activeSlave.dick > 0 && fuckSeed > 5) {
											t += `so ${he2} has to try ${his2} hardest to suck ${name}'s dick with ${his2} belly hindering ${his2} movements; something ${name} enjoys tremendously.`;
										} else {
											t += `so ${he2} has to try ${his2} hardest to orally service ${name} with ${his2} belly in the way; something ${name} enjoys tremendously.`;
										}
									}
								} else if (activeSlave.belly >= 5000) {
									if (activeSlave.dick > 0 && fuckSeed > 5) {
										t += `${partnerName} 让 ${name} 躺在 ${his} 自己的怀孕肚子下，这样 ${he2} 就可以悠闲地吸 ${his} 的阴茎，同时用 ${his} 敏感的下腹部轻轻摩擦 ${him} 来逗弄 ${him}。`;
									} else {
										t += `${partnerName} 把 ${name} 按在 ${his} 自己的 gravidity 下，这样 ${he2} 就可以悠闲地吃掉 ${him}，同时通过轻触 ${him} 敏感的腹部来取笑 ${his}。`;
									}
								} else {
									if (activeSlave.dick > 0 && fuckSeed > 5) {
										t += `${partnerName}正拼命试图通过从${him}体内吸出一股又一股精液来平息${name}的性欲。`;
									} else {
										t += `${name} 在 ${partnerName} 舌头带来的感官刺激下扭动，而 ${he2} 正卖力地试图平复 ${his} 的性欲。`;
									}
								}
							}
							break;
						default:
							t += `与 ${fuckSpot} 进行亲密性行为。`;
							break;
					}
				} else if (!activeSlave.need || activeSlave.energy < 20) {
					t += `只是在床上相拥而卧。自从${name}`;
					if (activeSlave.energy < 20) {
						t += `in sexually frigid, `;
					} else {
						t += `在工作中被狠狠羞辱，`;
					}
					t += `${partnerName}明白${he}真正想从${him2}那里得到的是情感亲密。他们安静地依偎着，彼此给予无声的安慰和陪伴。`;
				} else if (canPenetrate(activeSlave) && (partnerSlave.vagina > 0) && canDoVaginal(partnerSlave) && hasAllLimbs(partnerSlave) && (activeSlave.belly + partnerSlave.belly < 10000)) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，以传教士姿势做爱。${partnerName}用${his2}的腿缠绕着${name}的腰部，${his2}的双臂环抱着${him}的胸部，正在`;
					if (canSee(partnerSlave)) {
						t += `深深望进 ${his} 的双眼`;
					} else {
						t += `渴望地凝视着${his}的脸 `;
					}
					t += `当${he2}享受被${his2} ${activeSlaveRel}的阴茎插入到${his2}的女性生殖器中的美妙感觉。`;
				} else if (activeSlave.clit > 2 && canDoVaginal(activeSlave) && partnerSlave.vagina > 0 && canDoVaginal(partnerSlave) && hasAllLimbs(partnerSlave) && (activeSlave.belly + partnerSlave.belly < 10000)) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，以传教士姿势做爱。${partnerName}用${his2}的腿缠绕着${name}的腰部，${his2}的双臂环抱着${him}的胸部，正在`;
					if (canSee(partnerSlave)) {
						t += `深深望进 ${his} 的双眼`;
					} else {
						t += `渴望地凝视着${his}的脸 `;
					}
					t += `as ${he2} 享受着 ${his2} ${activeSlaveRel} 巨大的阴蒂在 ${his2} 阴道中的美妙感觉。`;
				} else if (activeSlave.dick > 1 && canPenetrate(activeSlave) && canDoAnal(partnerSlave) && partnerSlave.anus > 0 && hasBothArms(activeSlave) && activeSlave.belly < 10000) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，在依偎的姿势下进行温柔的肛交。${name}正在享受${partnerName}的屁股，并尽${his}最大的努力确保${his} ${partnerSlaveRel}享受被肛交的感觉。${He}正在啃咬${his} ${partnerSlaveRel}的`;
					if (partnerSlave.earShape !== "none") {
						t += `ears and `;
					}
					t += `脖子，一只手托着乳房，另一只手轻柔地刺激着${him2}。`;
				} else if (activeSlave.clit > 2 && canDoAnal(partnerSlave) && partnerSlave.anus > 0 && hasAnyArms(partnerSlave) && hasAnyLegs(activeSlave)) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，成功进行了阴蒂肛交。${partnerName}面朝下，${his2}的屁股朝上，尽可能地张开${his2}的臀部，让${his2} ${activeSlaveRel}有机会蹲在${him2}上，用${his}巨大的、勃起的阴蒂插入其中。${name}无法用力推入，但这一令人震惊的淫秽行为已经足够让两人感到兴奋。`;
				} else if (canPenetrate(activeSlave) && hasBothLegs(partnerSlave) && hasBothArms(activeSlave) && activeSlave.belly < 10000) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，在${name}温柔地抚摸${his}的阴茎时，两人正依偎在一起，${partnerName}的双腿紧紧地靠在一起。由于${partnerName}还是处女，这已经是他们能接近插入式性交的最近距离了，但${name}仍然享受着${partnerName}的身体，并尽${his}最大的努力确保${his} ${partnerSlaveRel}享受${himself2}。${He}正在轻咬${his} ${partnerSlaveRel}的`;
					if (partnerSlave.earShape !== "none") {
						t += `ears and `;
					}
					t += `脖子，一只手托着乳房，另一只手轻柔地刺激着${him2}。`;
				} else if (activeSlave.clit > 2 && canDoVaginal(activeSlave) && hasBothLegs(partnerSlave)) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，让${partnerName}跪在${his2}的膝盖上，面对着${name}。从${partnerName}的背后看，似乎${he2}正在给${his2} ${activeSlaveRel}一个热情但传统的口交。只有在近距离观察时，才会发现这个口交有多么不寻常：${name}的阴蒂如此巨大，以至于${his} ${partnerSlaveRel}可以像吸吮阴茎一样吸吮${him}。`;
				} else if (partnerSlave.vagina > 0 && canDoVaginal(partnerSlave) && hasAllLimbs(partnerSlave) && (activeSlave.belly + partnerSlave.belly < 10000)) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，以传教士姿势做爱。${partnerName}用${his2}的腿缠绕着${name}的腰部，${his2}的双臂环抱着${him}的胸部，正在`;
					if (canSee(partnerSlave)) {
						t += `深深望进 ${his} 的双眼`;
					} else {
						t += `渴望地凝视着${his}的脸 `;
					}
					t += `当${he2}享受着${his2} ${activeSlaveRel}用strap-on fucking ${him2}的感觉时。`;
				} else if (partnerSlave.anus > 0 && canDoAnal(partnerSlave) && hasBothArms(activeSlave) && activeSlave.belly < 10000) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}，在依偎的同时进行温柔的肛交。${name}正在享受用 strapon 渗入${partnerName}的肛门，并尽${his}最大的努力确保${his} ${partnerSlaveRel}享受被肛交的感觉。${He}正在轻咬${his} ${partnerSlaveRel}的`;
					if (partnerSlave.earShape !== "none") {
						t += `ears and `;
					}
					t += `脖子，一只手托着乳房，另一只手轻柔地刺激着${him}。`;
				} else if (hasAnyArms(partnerSlave) && hasAnyArms(activeSlave)) {
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}, 正在享受互相手淫。`;
				} else if (isAmputee(partnerSlave)) {
					t += `just cuddling `;
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}. ${name} 正在使用 ${partnerName} 无肢的躯干作为枕头，${partnerName} 看起来似乎很享受，从 ${his2} 满意的表情可以看出。`;
				} else {
					t += `just cuddling `;
					if (partnerSlave.ID === V.HeadGirlID && V.HGSuite === 1) {
						t += `in bed `;
					} else if (activeSlave.rules.living === "luxurious") {
						t += `in bed `;
					} else {
						t += `在 ${name} 的铺盖卷上 `;
					}
					t += `${fuckSpot}。他们安静地躺着，彼此给予无声的安慰和陪伴。`;
				}
			} else if (seed >= 33) { /* CUDDLE TIME */
				if (activeSlave.energy > 95 && fuckSeed > 70) {
					t += `两人躺在床上。${partnerName} 某种程度上已经让 ${his2} ${activeSlaveRel} 精疲力尽，性满足的 nympho 卷缩着，${his} 的头枕在 ${partnerName} 的胸口，轻声打鼾。${partnerName} 正温柔地微笑着看着 ${him}。`;
				} else if (activeSlave.fetish !== Fetish.NONE && fuckSeed > 50) {
					switch (activeSlave.fetish) {
						case "boobs":
							t += `一起睡在床上。${name}正用着${partnerName}的 `;
							if (partnerSlave.boobs > 10000) {
								t += `enormous breasts`;
							} else if (partnerSlave.boobs > 2000) {
								t += `huge boobs`;
							} else if (partnerSlave.boobs > 300) {
								t += `healthy tits`;
							} else {
								t += `flat chest`;
							}
							if (activeSlave.fetishKnown) {
								t += `, which ${he} loves,`;
							}
							t += ` as a pillow.`;
							break;
						case "buttslut":
							t += `一起睡在床上。${partnerName}趴着睡，因此${name}可以使用${his2} `;
							if (partnerSlave.butt > 8) {
								t += `massive rear`;
							} else if (partnerSlave.butt > 5) {
								t += `huge posterior`;
							} else if (partnerSlave.butt > 2) {
								t += `big butt`;
							} else if (partnerSlave.butt > 1) {
								t += `trim behind`;
							} else {
								t += `skinny ass`;
							}
							if (activeSlave.fetishKnown) {
								t += `, which ${he} loves,`;
							}
							t += ` as a pillow.`;
							break;
						case "cumslut":
							t += `两人一起在床上睡觉。${name} 正用身体环绕着 ${his} ${partnerSlaveRel}，${his} 的头依偎在 ${partnerName} 的旁边，${his}`;
							if (activeSlave.lips > 95) {
								t += `massive `;
							} else if (activeSlave.lips > 70) {
								t += `pillowlike `;
							} else if (activeSlave.lips > 40) {
								t += `plush `;
							} else if (activeSlave.lips > 10) {
								t += `pretty `;
							} else {
								t += `thin `;
							}
							t += `亲吻 ${him2} 入睡后，嘴唇湿润。`;
							break;
						case "submissive":
						case "masochist":
						case "humiliation":
							t += `一起躺在床上睡觉。${name}正被${his} ${partnerSlaveRel}从背后抱着，安详地微笑着。`;
							break;
						case "dom":
						case "sadist":
							t += `一起睡在床上。${name} 正从背后搂着 ${his} ${partnerSlaveRel}，占有欲十足`;
							if (hasAnyArms(activeSlave)) {
								t += `, 即使在 ${his} 睡觉时，也有一只专属于 ${partnerName} 的手 `;
								if (partnerSlave.balls > 0) {
									t += `balls`;
								} else if (partnerSlave.dick > 0) {
									if (!canAchieveErection(partnerSlave)) {
										t += `soft `;
									}
									t += `cock`;
								} else if (partnerSlave.vagina > -1) {
									t += `pussy`;
								} else {
									t += `body`;
								}
							}
							t += `.`;
							break;
						case "pregnancy":
							t += `一起睡在床上。`;
							if (activeSlave.belly >= 5000 && partnerSlave.belly >= 5000) {
								t += `他们圆滚滚的肚子挡在中间，使他们尽可能贴紧彼此。`;
							} else if (activeSlave.belly >= 5000) {
								t += `${name} 正用勺子姿势搂着 ${his} ${partnerSlaveRel}，${his} 圆润的肚子贴着 ${his2} 的背部。`;
							} else if (partnerSlave.belly >= 5000) {
								t += `${name}占有欲十足地从背后搂着${his} ${partnerSlaveRel}`;
								if (hasAnyArms(activeSlave)) {
									t += `, 即使在 ${his} 睡觉时，也有一只专属于 ${partnerName} 的手放在肚子上`;
								}
								t += `.`;
							} else {
								t += `${name} 正被 ${his} ${partnerSlaveRel} 从背后搂着，被抱住时安详地微笑着。`;
							}
							break;
					}
				} else if (partnerSlave.dick > 6 && hasAnyArms(activeSlave) && fuckSeed > 30) {
					t += `一起在床上睡觉。${name}依偎在${partnerName}身边，用一只手轻轻搂着${his} ${partnerSlaveRel}巨大而柔软的阴茎。`;
				} else if (activeSlave.height > partnerSlave.height + 10) {
					t += `一起睡在床上，较高的${name}蜷缩着环抱着${his}小小的${partnerSlaveRel}。`;
				} else if (partnerSlave.height > activeSlave.height + 10) {
					t += `一起睡在床上，较矮的${name}蜷缩在${his}的${partnerSlaveRel}下。`;
				} else if (isAmputee(activeSlave)) {
					t += `一起睡在床上；${partnerName}把${his2}无肢的${activeSlaveRel}当作枕头。`;
				} else if (hasAnyArms(activeSlave) && hasAnyArms(partnerSlave)) {
					t += `一起躺在床上休息，睡梦中牵着手。`;
				} else {
					t += `一起静静地睡在床上。`;
				}
			} else { /* TOGETHER TIME */
				if (fuckSeed > 75 && activeSlave.behavioralQuirk !== "none") {
					switch (activeSlave.behavioralQuirk) {
						case "confident":
							t += `一起吃完一顿饭。${name} `;
							if (canTalk(activeSlave) && canHear(partnerSlave)) {
								t += `正为${his} ${partnerSlaveRel}讲完一个故事，${his}清晰自信的声音回荡着，${he}则讲述着一件轻慢之事。`;
							} else {
								t += `正对${his}${partnerSlaveRel}吹嘘，${partnerName}点头赞同。`;
							}
							break;
						case "cutting":
							t += `一起处理他们的杂务。${name} `;
							if (canTalk(activeSlave) && canHear(partnerSlave)) {
								t += `正在对您的另一名奴隶说些尖酸刻薄的话，${his} ${partnerSlaveRel}对此宽容地表示赞同。`;
							} else {
								t += `正让${his} ${partnerSlaveRel}清楚${his}对你的另一名奴隶的想法。`;
							}
							break;
						case "funny":
							if (canTalk(partnerSlave) && canSee(partnerSlave)) {
								t += `一起料理家务。${name}刚刚无意中制造了些闹剧式的幽默，${his} ${partnerSlaveRel}正对${his}的滑稽举动笑得不能自已。`;
							} else {
								t += `准备睡觉。${name} 逗得 ${his} ${partnerSlaveRel} 咯咯笑 `;
								if (canTalk(partnerSlave)) {
									t += `silently `;
								} else {
									t += `helplessly `;
								}
								t += `with ${his} antics.`;
							}
							break;
						case "fitness":
							t += `just waking up. `;
							if (hasBothLegs(activeSlave)) {
								t += `${name} 正在做 ${his} 早上的拉伸运动，而 ${his} ${partnerSlaveRel} 正懒洋洋地坐在 ${his} 的脚上帮忙。`;
							} else {
								t += `${name}正在做${his}晨练，而${his} ${partnerSlaveRel}正睡眼惺忪地坐在旁边，提供精神支持。`;
							}
							break;
						case "insecure":
							t += `刚醒来。${name}正在穿衣，这时${his} ${partnerSlaveRel} `;
							if ((canTalk(partnerSlave) && canHear(activeSlave)) || (hasAnyArms(partnerSlave) && canSee(activeSlave))) {
								t += `称赞${him}；${name}脸红了，并给了${partnerName}一个吻。`;
							} else {
								t += `${he2} 展现出对 ${his} 身体有多么喜爱；${name} 红着脸，给了 ${partnerName} 一个吻。`;
							}
							break;
						case "sinful":
							t += `刚醒来。${name}似乎在祈祷，但从${his} ${partnerSlaveRel}的 `;
							if (canTalk(activeSlave) && canHear(partnerSlave)) {
								t += `无声的欢愉中，${he} 似乎替换进了一些淫秽的词语。`;
							} else if (canSee(partnerSlave)) {
								t += `无声的欢愉中，${he} 似乎加入了一些淫秽的动作。`;
							} else {
								t += `脸红着，${he} 似乎偶尔会替补参与淫秽行为。`;
							}
							break;
						case "advocate":
							if (canTalk(activeSlave)) {
								t += `一起开始用餐。第三个训练得没那么好的奴隶向${name}问了一个天真的问题，结果得到了一番热情的奴隶教条。${His} ${partnerSlaveRel}宽容地微笑着。`;
							} else {
								t += `刚刚醒来。${name}正在盘算如何更好地让新奴隶相信她们做出了正确的选择。${His} ${partnerSlaveRel}则只是宽容地收拾整理，偶尔提个主意。`;
							}
							break;
						case "adores men":
							if (canSee(activeSlave) && (canSee(partnerSlave) || canHear(partnerSlave))) {
								t += `一起分享一顿饭。${name} 正对路过的男孩们发出调情的叫声，而 ${his} ${partnerSlaveRel} 每次 ${he2} 被抓到时，都会轻轻推 ${him} 的肋骨。`;
							} else {
								t += `正在准备睡觉。${name} 正向 ${his} ${partnerSlaveRel} 展示 ${he} 多么迷恋男人，而 ${he2} 则点头附和。`;
								if (partnerSlave.genes === "XX") {
									t += `tolerantly.`;
								} else {
									t += `appreciatively.`;
								}
							}
							break;
						case "adores women":
							if (canSee(activeSlave) && (canSee(partnerSlave) || canHear(partnerSlave))) {
								t += `一起分享一顿饭。${name} 正在对路过的女孩发出调情的言语，而 ${his} ${partnerSlaveRel} 每次 ${he2} 被抓住时都会用肘部轻轻推 ${him}。`;
							} else {
								t += `正在准备睡觉。${name} 正向 ${his} ${partnerSlaveRel} 展示 ${he} 多么喜爱女士，而 ${he2} 则点头附和。`;
								if (partnerSlave.genes === "XY") {
									t += `tolerantly.`;
								} else {
									t += `appreciatively.`;
								}
							}
							break;
					}
				} else if (fuckSeed > 50) {
					if ((activeSlave.actualAge >= partnerSlave.actualAge + 10) && canTalk(partnerSlave) && canHear(activeSlave)) {
						t += `一起整理房间。${partnerName} 正在谈论 ${his2} 的一天，而 ${name} 则安静地听着，温柔地微笑着看着 ${his} ${partnerSlaveRel} 的唠叨。`;
					} else if ((partnerSlave.actualAge >= activeSlave.actualAge + 10) && canTalk(activeSlave) && canHear(partnerSlave)) {
						t += `一起整理他们的房间。${name}正喋喋不休地说着${his}那天的事，而${partnerName}静静地听着，对${his2} ${activeSlaveRel}的絮叨露出宠溺的微笑。`;
					} else if (hasAnyArms(activeSlave) && !canTalk(activeSlave) && canSee(partnerSlave)) {
						t += `getting ready for bed. ${name} is using gestures to tell ${his} ${partnerSlaveRel} about ${his} day; ${partnerName} is very patient and does ${his2} best to follow.`;
					} else if (canTalk(activeSlave) && canTalk(partnerSlave) && canHear(activeSlave) && canHear(partnerSlave)) {
						t += `一起整理他们的房间。${name}和${partnerName}正聊着无关紧要的琐事。`;
					} else if (canSee(activeSlave) && canSee(partnerSlave) && hasAnyArms(activeSlave) && hasAnyArms(partnerSlave)) {
						t += `正准备上床睡觉。${name}和${partnerName}飞快地互相打着手势，聊着各自的一天。`;
					} else {
						t += `准备上床睡觉。${name}和${his} ${partnerSlaveRel}、${partnerName}正相互依偎着，只是享受着彼此的温暖。`;
					}
				} else if (fuckSeed > 25) {
					t += `利用一些空闲时间`;
					if (!canWalk(activeSlave) && canWalk(partnerSlave)) {
						if (canSee(activeSlave) && canSee(partnerSlave)) {
							t += `watch the weather; ${partnerName} helped ${his2} ${activeSlaveRel} to a window so ${he} could look out with ${him2}.`;
						} else {
							t += `get some fresh air; ${partnerName} helped ${his2} ${activeSlaveRel} to a balcony so ${he} could enjoy the breeze with ${him2}.`;
						}
					} else if (!canWalk(partnerSlave) && canWalk(activeSlave)) {
						if (canSee(activeSlave) && canSee(partnerSlave)) {
							t += `watch the weather; ${name} helped ${his} ${partnerSlaveRel} to a window so ${he2} could look out with ${him}.`;
						} else {
							t += `get some fresh air; ${name} helped ${his} ${partnerSlaveRel} to a balcony so ${he2} could enjoy the breeze with ${him}.`;
						}
					} else {
						t += `在顶层公寓的阳台之一上休息，享受天气。`;
					}
				} else {
					if (V.cockFeeder === 1) {
						t += `一起进餐；他们选择了彼此相邻的分配器，正吸溜吸溜地吃着。`;
					} else if (V.suppository === 1) {
						t += `一起服用他们的药物；他们选择了挨着彼此的fuckmachines并`;
						if (canTalk(activeSlave) && canTalk(partnerSlave) && canHear(activeSlave) && canHear(partnerSlave)) {
							t += `在被肛交时轻声聊天。`;
						} else {
							t += `享受他们互相的肛交。`;
						}
					} else {
						t += `一起安静地吃饭。`;
					}
				}
			}
			/* CLOSE SEXY/CUDDLE/TOGETHER TIME */

			target = "fRelation";
		} else {
			t += ` Lover not found!`;
		}

		return t + ` `;
	}

	/** Generate walkpast for a relative or relationship partner of the slave we're looking at
	 * @param {FC.SlaveState} activeSlave
	 * @param {"relation"|"relationship"} partner which kind of partner are we looking for?
	 * @returns {string}
	 */
	function relatedSlave(activeSlave, partner) {
		let r = "";
		const fuckSeed = jsRandom(1, 100);

		const {His} = getPronouns(activeSlave);

		if (partner === "relation") {
			partnerSlave = randomRelatedSlave(activeSlave);
		} else {
			partnerSlave = getSlave(activeSlave.relationshipTarget);
		}

		if (partnerSlave !== undefined) { /* potential problem point */
			r += ` ${His} `;
			if (partner === "relation") {
				r += `${relativeTerm(activeSlave, partnerSlave)} `;
			} else {
				r += `${relationshipTerm(activeSlave)} `;
			}
			r += `${partnerSlave.slaveName} `;
			r += walkPasts(partnerSlave, fuckSeed);

			target = "fRelation";
		} else {
			r += ` Expected ${partner} partner not found!`;
		}

		return r + ` `;
	}

	/** Generate walkpast for a given slave
	 * @param {FC.SlaveState} slave
	 * @param {number} seed
	 * @returns {string}
	 */
	function walkPasts(slave, seed) {
		let fcs = App.Entity.facilities;
		const {
			he, him, his, himself,
			He,
		} = getPronouns(slave);
		t = "";
		const race = (V.seeRace ? slave.race : "");

		switch (slave.assignment) {
			case Job.AGENT:
				t += `is shaping society in ${his} assigned arcology.`;
				break;
			case Job.AGENTPARTNER:
				t += `is helping ${his} lover shape society in ${his} assigned arcology.`;
				break;
			case Job.DAIRY:
				if (V.dairyRestraintsSetting > 1) {
					t += `被绑在一台挤奶机上，在 ${V.dairyName}, `;
					if (slave.ovaries === 1 && V.dairyPregSetting > 0 && jsRandom(1, 2) === 2) {
						if (isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave)) {
							t += `并在机器将又一注精液强行注入时痛得龇牙咧嘴 ${his} womb. As you watch, ${his} ${race} 胃部随着精液的灌入而不断隆起。`;
						} else {
							t += `giving you a good view of ${his} ${race} 身体和沉重的肚子出现在直播画面中。`;
						}
					} else if (slave.lactation > 0) {
						if (slave.balls > 0 && jsRandom(1, 2) === 1) {
							if (slave.dick > 0) {
								if (seed > 50) {
									t += `and is having ${his} cock sucked dry. As you watch, `;
									if (slave.scrotum) {
										t += `${his} balls tighten `;
									} else {
										t += `${he} begins to thrust harder `;
									}
									if (V.dairyStimulatorsSetting > 0) {
										t += `as the phallus up ${his} butt `;
									} else {
										t += `as the suction to ${his} dick `;
									}
									t += `forces ${him} 接近又一次射精。`;
								} else {
									t += `随着机器吸吮而痛得直皱眉头 ${his} 阴茎酸痛，但你能清楚地看到 ${his} ${race} body on the feeds.`;
								}
							} else {
								if (seed > 50) {
									t += `and is having ${his} balls sucked dry. As you watch, `;
									if (slave.scrotum) {
										t += `${his} scrotum tightens `;
									} else {
										t += `${he} begins to thrust harder `;
									}
									if (V.dairyStimulatorsSetting) {
										t += `as the phallus up ${his} butt `;
									} else {
										t += `as the suction against ${his} crotch `;
									}
									t += `forces ${him} 接近又一次渗漏的射精。`;
								} else {
									t += `随着机器吸吮而痛得直皱眉头 ${his} 睾丸空空如也，但你能清楚地看到 ${his} ${race} body on the feeds.`;
								}
							}
						} else {
							if (seed > 50) {
								t += `and is having ${his} 乳房被吸空了，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							} else {
								t += `and is recovering after having ${his} 乳房被吸干了，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							}
						}
					} else if (slave.balls > 0) {
						if (slave.dick > 0) {
							if (seed > 50) {
								t += `and is having ${his} cock sucked dry. As you watch, `;
								if (slave.scrotum) {
									t += `${his} balls tighten `;
								} else {
									t += `${he} begins to thrust harder `;
								}
								if (V.dairyStimulatorsSetting > 0) {
									t += `as the phallus up ${his} butt `;
								} else {
									t += `as the suction to ${his} dick `;
								}
								t += `forces ${him} 接近又一次射精。`;
							} else {
								t += `随着机器吸吮而痛得直皱眉头 ${his} 阴茎酸痛，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							}
						} else {
							if (seed > 50) {
								t += `and is having ${his} balls sucked dry. As you watch, `;
								if (slave.scrotum) {
									t += `${his} scrotum tightens `;
								} else {
									t += `${he} begins to thrust harder `;
								}
								if (V.dairyStimulatorsSetting) {
									t += `as the phallus up ${his} butt `;
								} else {
									t += `as the suction against ${his} crotch `;
								}
								t += `forces ${him} 接近又一次渗漏的射精。`;
							} else {
								t += `随着机器吸吮而痛得直皱眉头 ${his} 睾丸空空如也，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							}
						}
					} else {
						t += `and is massaging ${his} 乳房酸痛无奶，但你能清楚地看到 ${his} ${race} body on the feeds.`;
					}
				} else {
					t += `is working in ${V.dairyName}, `;
					if (slave.lactation > 0) {
						if (slave.balls > 0 && jsRandom(1, 2) === 1) {
							if (slave.dick > 0) {
								if (seed > 50) {
									t += `and is having ${his} cock milked. As you watch, `;
									if (slave.scrotum) {
										t += `${his} balls tighten `;
									} else {
										t += `${he} begins to thrust harder `;
									}
									if (V.dairyStimulatorsSetting > 0) {
										t += `as the phallus up ${his} butt `;
									} else {
										t += `as the suction to ${his} dick `;
									}
									t += `brings ${him} 离大量射精更近了。`;
								} else {
									t += `and is massaging ${his} 阴茎酸痛肿胀，但你能清楚地看到 ${his} ${race} body on the feeds.`;
								}
							} else {
								if (seed > 50) {
									t += `and is having ${his} balls drained. As you watch, `;
									if (slave.scrotum) {
										t += `${his} scrotum tightens `;
									} else {
										t += `${he} begins to thrust harder `;
									}
									if (V.dairyStimulatorsSetting) {
										t += `as the phallus up ${his} butt `;
									} else {
										t += `as the suction against ${his} crotch `;
									}
									t += `brings ${him} 更接近大量潮喷。`;
								} else {
									t += `and is massaging ${his} 蛋蛋酸痛，但你能清楚地看到 ${his} ${race} body on the feeds.`;
								}
							}
						} else {
							if (seed > 50) {
								t += `and is having ${his} 乳房被挤奶，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							} else {
								t += `and is massaging ${his} 乳房酸痛，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							}
						}
					} else if (slave.balls > 0) {
						if (slave.dick > 0) {
							if (seed > 50) {
								t += `and is having ${his} cock milked. As you watch, `;
								if (slave.scrotum) {
									t += `${his} balls tighten `;
								} else {
									t += `${he} begins to thrust harder `;
								}
								if (V.dairyStimulatorsSetting) {
									t += `as the phallus up ${his} butt `;
								} else {
									t += `as the suction to ${his} dick `;
								}
								t += `brings ${him} 离大量射精更近了。`;
							} else {
								t += `and is massaging ${his} 阴茎酸痛肿胀，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							}
						} else {
							if (seed > 50) {
								t += `and is having ${his} balls drained. As you watch, `;
								if (slave.scrotum) {
									t += `${his} scrotum tightens `;
								} else {
									t += `${he} begins to thrust harder `;
								}
								if (V.dairyStimulatorsSetting) {
									t += `as the phallus up ${his} butt `;
								} else {
									t += `as the suction against ${his} crotch `;
								}
								t += `brings ${him} 更接近大量潮喷。`;
							} else {
								t += `and is massaging ${his} 蛋蛋酸痛，但你能清楚地看到 ${his} ${race} body on the feeds.`;
							}
						}
					} else {
						t += `and is massaging ${his} 乳房酸痛无奶，但你能清楚地看到 ${his} ${race} body on the feeds.`;
					}
				}
				break;
			case Job.BROTHEL:
				t += `is working in ${V.brothelName}, and is `;
				if (Beauty(slave) > 100 && jsRandom(1, 2) === 1) {
					if (seed > 80) {
						if (canDoAnal(slave) || canDoVaginal(slave)) {
							t += `riding one customer's dick while ${he} gives another a blowjob.`;
						} else {
							t += `深喉吞下两位顾客的鸡巴。`;
						}
					} else if (seed > 60 && hasAnyArms(slave)) {
						t += `一边吮吸一位顾客的阴茎，一边给另一位顾客手淫。`;
					} else if (seed > 40) {
						t += `一边舔弄一位顾客的阴部，一边让另一位 `;
						if (canDoAnal(slave) || canDoVaginal(slave)) {
							t += `uses a strap-on on ${him}.`;
						} else {
							t += `teases ${his} 臀部。`;
						}
					} else if (seed > 20) {
						if (canDoAnal(slave) || canDoVaginal(slave)) {
							t += `getting pounded by `;
						} else {
							t += `amusing `;
						}
						t += `two women wearing strap-ons.`;
					} else {
						if (canDoAnal(slave) || canDoVaginal(slave)) {
							t += `being double penetrated by `;
						} else {
							t += `using ${his} body to please `;
						}
						t += `a pair of customers.`;
					}
				} else if (seed > 80) {
					if (canDoAnal(slave) || canDoVaginal(slave)) {
						t += `pleasing `;
					} else {
						t += `riding `;
					}
					t += `a customer's dick.`;
				} else if (seed > 60) {
					t += `sucking a customer's cock.`;
				} else if (seed > 40) {
					t += `pleasuring a customer's cunt.`;
				} else if (seed > 20) {
					t += `被一个戴着假阳具的女人猛烈抽插。`;
				} else {
					t += `being held down and `;
					if (canDoAnal(slave)) {
						t += `buttfucked `;
					} else {
						t += `raped `;
					}
					t += `by a customer.`;
				}
				t += ` You have a voyeuristic view of ${his} ${race} body on the feeds.`;
				break;
			case Job.CLUB:
				t += `is working in ${V.clubName}, `;
				if (seed > 50) {
					t += `displaying ${his} ${race} 身体，陪伴市民，并与任何表现出兴趣的人调情。`;
				} else {
					t += `或者说就在它旁边，带了一位显要市民回到隐秘的房间，好让他使用 ${his} ${race} 身体。`;
				}
				break;
			case Job.QUARTER:
				if (seed > 50) {
					t += `正在擦洗顶层公寓的地板，直到另一名奴隶请求口交服务。`;
				} else {
					t += `正在擦洗顶层公寓的地板。`;
				}
				break;
			case Job.MASTERSUITE:
				if (slave.fuckdoll > 0) {
					t += `waiting for use in ${V.masterSuiteName}, 旁边是一个装满其他性玩具的展示柜。`;
				} else if (V.masterSuiteUpgradeLuxury === 1) {
					if (seed > 50) {
						t += `正坐在大床上，位于 ${V.masterSuiteName}, awaiting your return.`;
					} else {
						t += `is beautifying ${himself} in ${V.masterSuiteName} so ${he}'你回来时会很漂亮。`;
					}
				} else if (V.masterSuiteUpgradeLuxury === 2) {
					t += `is in ${V.masterSuiteName}'s fuckpit, `;
					if (seed > 80) {
						t += `with a pair of ${his} fellow fucktoys industriously sucking on ${his} nipples.`;
					} else if (seed > 60) {
						if ((slave.anus > 0 && canDoAnal(slave)) || (slave.vagina > 0 && canDoVaginal(slave))) {
							t += `taking double penetration from `;
						} else {
							t += `being spitroasted by `;
						}
						t += `a pair of ${his} fellow fucktoys.`;
					} else if (seed > 40) {
						if (canPenetrate(slave)) {
							t += `with ${his} dick inside `;
						} else if (slave.dick > 0 && slave.chastityPenis !== 1) {
							t += `getting ${his} soft dick sucked by `;
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							t += `getting eaten out by `;
						} else {
							t += `making out with `;
						}
						t += `a fellow fucktoy.`;
					} else if (seed > 20) {
						if (slave.vagina > 0 && canDoVaginal(slave)) {
							t += `getting pounded `;
						} else if (slave.anus > 0 && canDoAnal(slave)) {
							t += `getting ${his} ass pounded `;
						} else if (canDoVaginal(slave) || canDoAnal(slave)) {
							t += `getting eaten out `;
						} else if (canPenetrateThroat(slave)) {
							t += `getting deepthroated `;
						} else {
							t += `getting sucked off `;
						}
						t += `by a fellow fucktoy.`;
					} else {
						t += `正在为另一名性玩具口交。`;
					}
				} else {
					if (slave.energy > 95) {
						t += `正在等待你蹂躏的同时，与你其他的宠物热情地交欢 ${him}.`;
					} else {
						t += `正在与你的其他几个玩具闲散地交欢，等待你的宠幸。`;
						if (slave.fetishKnown === 1) {
							switch (slave.fetish) {
								case "buttslut":
									if (canDoAnal(slave) && slave.anus > 0) {
										t += `${He}'s happily taking a strap-on up ${his} asspussy.`;
									} else {
										t += `${He}'s happily got another slave between ${his} buttcheeks.`;
									}
									break;
								case "cumslut":
									t += `${He}'正愉快地为另一名奴隶口交。`;
									break;
								case "dom":
									t += `${He}'s pinning another slave down while ${he} fucks her.`;
									break;
								case "submissive":
									t += `${He}'正任由另一名奴隶对自己为所欲为 ${him}.`;
									break;
								case "sadist":
									if (hasBothArms(slave)) {
										t += `${He}'一边用手打另一个奴隶的屁股，一边用手指玩弄她。`;
									} else if (hasAnyArms(slave)) {
										t += `${He}'一边用手指玩弄另一个奴隶，一边用 ${his} teeth.`;
									} else {
										t += `${He}'痛苦地挑逗另一个奴隶的乳头，用 ${his} teeth.`;
									}
									break;
								case "masochist":
									t += `Another slave is spanking ${him} 同时尽情猥亵她能碰到的一切。`;
									break;
								case "boobs":
									t += `${He} 让一个奴隶吸吮她的每一个 ${his} nipples`;
									if (hasBothArms(slave)) {
										t += ` while ${he} gives each a handjob.`;
									} else if (hasAnyArms(slave)) {
										t += ` while ${he} gives one a handjob.`;
									} else {
										t += `.`;
									}
									break;
								case "pregnancy":
									if (slave.belly >= 5000) {
										t += `${He}'s sighing contentedly as ${his} 圆润的肚子正被情色地揉抚。`;
									} else if (canPenetrate(slave)) {
										t += `${He}'正愉快地扮演让奴隶${he}怀孕's fucking.`;
									} else if ((slave.anus > 0 && canDoAnal(slave)) || (slave.vagina > 0 && canDoVaginal(slave))) {
										t += `${He}'正愉快地扮演着受孕生子的角色，对象是 ${he} gets fucked.`;
									} else {
										t += `${He}'正愉快地扮演着大腹便便的孕妇。`;
									}
							}
						}
					}
				}
				break;
			/*
	case Job.BODYGUARD:
		t += `is standing discreetly behind your left shoulder, watching for threats.`;
		break
	*/
			case Job.CONFINEMENT:
				t += `被关押着，但你能清楚地看到 ${his} ${race} body on the feed from ${his} cell.`;
				break;
			case Job.CELLBLOCK:
				t += `is confined in ${fcs.cellblock.name}, but you have a fine view of ${his} ${race} body on the feed from ${his} cell.`;
				break;
			case Job.ARCADE:
			case Job.GLORYHOLE:
				t += `is confined in `;
				if (slave.assignment === Job.ARCADE) {
					t += `${V.arcadeName}; `;
				} else {
					t += `a glory hole; `;
				}
				if (seed > 80 && (canDoAnal(slave) || canDoVaginal(slave))) {
					t += `${his} 臀部被抬到肉棒的高度，一位顾客正在享用 ${his} fuckhole.`;
				} else if (seed > 60) {
					t += `${his} 嘴巴被撑开在肉棒的高度，一位顾客正在抽插 ${his} 喉咙。`;
				} else if (seed > 40) {
					t += `a woman is abusing ${him} with a couple of dildos.`;
				} else if (seed > 20 && canDoAnal(slave)) {
					t += `a customer is harshly using ${his} defenseless anus.`;
				} else {
					t += `a customer is cruelly spanking ${his} helpless butt.`;
				}
				break;
			case Job.MADAM:
				t += `is managing ${V.brothelName}: ${he} 正在确保所有顾客都满意，所有妓女都在卖力干活。`;
				break;
			case Job.CONCUBINE:
				if (jsRandom(1, 2) === 1) {
					t += `is looking after ${himself}; ${he} spends many hours every day on ${his} beauty regimen.`;
				} else {
					t += `正在检查你的后宫成员的外表，确保每个人看起来都完美无缺。`;
				}
				break;
			case Job.WARDEN:
				t += `is looking after the cells: ${he} is `;
				if (seed > 50) {
					t += `强迫一名抗拒的奴隶为其口交 ${him}.`;
				} else {
					t += `抽打一名叛逆奴隶的臀部。`;
				}
				break;
			case Job.HEADGIRLSUITE:
				if (V.HeadGirlID !== 0) {
					t += `正在让人打扫女班长套房，同时 ${S.HeadGirl.slaveName} is out working.`;
				} else {
					t += `确保女班长套房为你的下一任女班长准备妥当。`;
				}
				break;
			case Job.STEWARD:
				t += `is managing the house servants in ${App.Entity.facilities.servantsQuarters.name}: ${he} 监督干活的奴隶并惩罚任何不守规矩的人。`;
				break;
			case Job.TEACHER:
				t += `is teaching classes in ${V.schoolroomName}: ${he} 正带领奴隶学生进行死记硬背式的诵读。`;
				break;
			case Job.ATTENDANT:
				t += `is seeing to the guests in ${V.spaName}: ${he} 正轻柔地给一名疲惫的奴隶涂肥皂。`;
				break;
			case Job.DJ:
				if (seed > 50) {
					t += `is right where ${he} belongs, in the DJ booth in ${V.clubName} ${he} leads. ${He}'s 随着节拍跳动以炫耀 ${his} `;
					if (slave.boobs > 300) {
						t += `tits.`;
					} else {
						t += `goods.`;
					}
				} else {
					t += `is taking the lead on ${V.clubName}'s floor: ${he} 迎接新来的人，俏皮地与他们调情，并巧妙地引导他们走向精选的荡妇。`;
				}
				break;
			case Job.MILKMAID:
				t += `is working in ${V.dairyName}, looking after your stock.`;
				break;
			default: /* WALKPASTS START HERE */
				if (slave.heels === 1 && canWalk(slave)) {
					t += `迈着细碎摇摆的步子走过你的办公桌 ${he} 为了继续前行而必须迈出的 ${his} surgically altered legs. ${He} is on ${his} way to `;
				} else if (["heels", "platform heels", "pumps"].includes(slave.shoes) && canWalk(slave)) {
					t += `迈着摇曳的步子走过你的桌旁 ${he} must take in ${his} high heels. ${He} is on ${his} way to `;
				} else if (slave.shoes === "boots" && canWalk(slave)) {
					t += `以受……鼓舞的自信步伐从你的办公桌旁走过 ${his} high heeled boots. ${He} is on ${his} way to `;
				} else if (["extreme heels", "extreme platform heels"].includes(slave.shoes) && canWalk(slave)) {
					t += `迈着细碎摇摆的步子走过你的办公桌 ${he} must take in ${his} ridiculous heels. ${He} is on ${his} way to `;
				} else if (slave.heels === 1 && canMove(slave)) {
					t += `crawls past your desk on `;
					if (hasBothArms(slave) && hasBothLegs(slave)) {
						t += `all fours, `;
					} else {
						t += `the ground, `;
					}
					t += `since ${he} has not been allowed the heels ${he} needs to walk upright. ${He} is on ${his} way to `;
				} else if (!hasAnyLegs(slave)) {
					t += `被你的另一名奴隶抬着经过你的办公桌。 ${He} is on ${his} way to `;
				} else if (!canWalk(slave)) {
					if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							t += `wheels past your desk on ${his} way to `;
						} else {
							t += `crawls past your desk on `;
							if (hasBothArms(slave) && hasBothLegs(slave)) {
								t += `all fours, `;
							} else {
								t += `the ground, `;
							}
							t += `since ${he} has expanded past the point of being able to walk. ${He} is on ${his} way to `;
						}
					} else {
						t += `在你的另一个奴隶的搀扶下，从你的办公桌前经过。 ${He} is on ${his} way to `;
					}
				} else {
					t += `walks past your desk on ${his} way to `;
				}
				if (slave.inflation > 0 && jsRandom(1, 100) > 70) {
					if (slave.inflationMethod === 1) {
						t += `gorge ${himself} with ${slave.inflationType}; `;
					} else if (slave.inflationMethod === 2) {
						t += `fill ${his} rear with `;
						switch (slave.inflationType) {
							case "water":
							case "milk":
							case "cum":
							case "food":
							case "urine":
								t += `${slave.inflationType}; `;
								break;
							default:
								t += `${slave.inflationType}s; `;
								break;
						}
					} else if (slave.inflationMethod === 3) {
						if (slave.inflationType === "milk") {
							t += `suckle from ${his} assigned nipple until ${he} is sufficiently filled with milk; `;
						} else {
							t += `suck ${his} assigned dick until ${he} is sufficiently filled with cum; `;
						}
					}
				} else {
					switch (slave.assignment) {
						case Job.REST:
							if (seed > 50) {
								t += `bed; `;
							} else {
								t += `eat; `;
							}
							break;
						case Job.MILKED:
							if (seed > 50) {
								if (slave.lactation) {
									t += `milk ${his} overfull ${race} tits; `;
								} else {
									t += `empty ${his} aching balls; `;
								}
							} else {
								if (slave.lactation) {
									t += `drain ${his} milky ${race} udders; `;
								} else {
									t += `relieve ${his} heavy balls; `;
								}
							}
							break;
						case Job.WHORE:
							if (seed > 50) {
								t += `sell ${his} ${race} body; `;
							} else {
								t += `ply ${his} trade as a whore; `;
							}
							break;
						case Job.PUBLIC:
							if (seed > 50) {
								t += `serve the public; `;
							} else {
								t += `be a public slut; `;
							}
							break;
						case Job.SPA:
							t += `relax in ${V.spaName}; `;
							break;
						case Job.FUCKTOY:
							t += `在你身旁等待，等着你来操 ${him}; `;
							break;
						case Job.SUBORDINATE:
							t += `service your other slaves; `;
							break;
						case Job.HOUSE:
							t += `clean up after your other slaves; `;
							break;
						case Job.SCHOOL:
							t += `attend classes `;
							if (!S.Schoolteacher) {
								t += `in ${V.schoolroomName}; `;
							} else {
								t += `under ${S.Schoolteacher.slaveName}, perhaps literally; `;
							}
							break;
						case Job.CLASSES:
							t += `attend classes with ${V.assistant.name}; `;
							break;
						case Job.HEADGIRL:
							t += `oversee your other slaves; `;
							break;
						case Job.RECRUITER:
							t += `use ${his} connections to recruit slaves; `;
							break;
						default:
							t += `${slave.assignment}; `;
							break;
					}
				} /* end inflation blurb */
				if (slave.fetish === Fetish.MINDBROKEN) {
					t += `${he} 甚至都不看你一眼，当 ${he} goes mindlessly to ${his} next task.`;
				} else if (slave.devotion < -50) {
					t += `${he} 朝你坐着的地方投来纯粹憎恨的目光，当 ${he} passes.`;
				} else if (slave.devotion < -20) {
					t += `${he} cannot keep the loathing from ${his} face as ${he} passes.`;
				} else if (slave.devotion <= 20) {
					t += `${he} 迅速走过，显然希望避开你。`;
				} else if (slave.devotion <= 50) {
					t += `${he} rushes by, hurrying to ${his} next task.`;
				} else {
					t += `as ${he} passes ${he} 向你投来爱慕的目光。`;
				}
				break;
		}

		return t + ` `;
	}

	/** Generate boob text for a given slave
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function boobWatch(slave) {
		const pronouns = getPronouns(slave);
		const {
			he, him, his,
			His,
		} = pronouns;

		target = "fBoobs";

		const breasts = (slave.boobs < 300) ? `flat chest` : `breasts`;

		t += ` ${App.Desc.boobs(slave)} `;
		switch (slave.clothes) {
			case "uncomfortable straps":
				if (slave.boobs < 300) {
					t += `The rings constantly rub against ${his} chest and force ${his} nipples to stick out.`;
				} else {
					t += `The strap over ${his} 双乳挤压着柔软的肉，每个乳晕周围都有乳环 `;
					if (slave.nipples === "fuckable") {
						t += `forces them open.`;
					} else {
						t += `forces them to stick out.`;
					}
				}
				break;
			case "shibari ropes":
				t += `The ropes binding ${his} chest `;
				if (slave.boobs < 300) {
					t += `shift slightly with every step, since ${he} 没有乳房来将它们固定住。`;
				} else {
					t += `dig into the soft flesh as ${he} moves.`;
				}
				break;
			case "attractive lingerie for a pregnant woman":
				if (slave.boobs < 300) {
					t += `The bulge of ${his} ${slave.nipples} 紧绷的丝绸下能看见乳头。`;
				} else {
					t += `${His} silken bra causes ${his} 双乳在它们周围隆起。`;
				}
				break;
			case "a maternity dress":
				t += `${His} low cut dress `;
				if (slave.boobs < 300) {
					t += `was made with breasts in mind; every stop ${he} 冒着滑落并走光的风险 ${his} ${slave.nipples} nipples.`;
				} else {
					t += `露出大片乳沟，而且设计得容易拉下。`;
				}
				break;
			case "stretch pants and a crop-top":
				if (slave.boobs < 300) {
					t += `${His} 平坦的胸部是阅读的完美画布 ${his} crop-top.`;
				} else {
					t += `${His} crop-top tightly clings to ${his} 胸部，并随它们一起移动。 ${His} 晃动的乳沟让人分心，看不清上面的字 ${his} tits.`;
				}
				break;
			case "restrictive latex":
				if (slave.boobs < 300) {
					t += `${His} 胸部的平坦让你的目光直接落到 ${his} exposed nipples.`;
				} else {
					t += `${His} tits stick out through ${his} latex outfit.`;
				}
				break;
			case "attractive lingerie":
				t += `${His} 漂亮的白色蕾丝胸罩有着用心的剪裁，得体地露出 ${his} nipples stick through.`;
				break;
			case "kitty lingerie":
				t += `${His} lingerie's cleavage window proudly displays ${his} `;
				if (slave.boobs < 300) {
					t += `flat chest.`;
				} else {
					t += `ample valley.`;
				}
				break;
			case "a succubus outfit":
				t += `${His} succubus outfit presents this sex demon's ${breasts}, inviting a damning fondle.`;
				break;
			case "a slutty maid outfit":
				t += `${His} maid outfit covers ${his} ${breasts} 搭配一件薄白衬衫，设计上便于拉下。`;
				break;
			case "a nice maid outfit":
				t += `${His} maid outfit covers ${his} ${breasts} 端庄地，提供了将其脱下的有趣差事 ${him}.`;
				break;
			case "a monokini":
				t += `The straps of ${his} monokini cross in the center of ${his} chest, leaving the rest of ${his} ${breasts} naked.`;
				break;
			case "a cybersuit":
				t += `${His} 赛博紧身衣足够紧，能凸显 `;
				if (slave.boobs < 300) {
					t += `just how flat ${he} 是。`;
				} else {
					t += `every contour of ${his} 胸口。`;
				}
				break;
			case "a tight Imperial bodysuit":
				t += `${His} 紧身的帝国赛博紧身衣绷得够紧，足以展现 `;
				if (slave.boobs < 300) {
					t += `just how flat ${he} 是。`;
				} else {
					t += `every contour of ${his} 胸口。`;
				}
				break;
			case "a string bikini":
				t += `${His} string bikini covers only ${his} nipples, leaving the remainder of ${his} ${breasts} naked.`;
				break;
			case "a nipple bikini":
				t += `${His} bikini covers only ${his} nipples, leaving the remainder of ${his} ${breasts} naked.`;
				if (slave.boobs >= 850 && slave.boobsImplant / slave.boobs < .50) {
					t += ` 由于全部重量都由顶端支撑，它们呈现出一种有趣的吊床般的形状，每次动作都仿佛随时会挣脱出来。`;
				}
				break;
			case "a scalemail bikini":
				t += `${His} scalemail bikini covers `;
				if (slave.boobs < 300) {
					t += `all of ${his} flat chest.`;
				} else if (slave.boobs < 700) {
					t += `${his} breasts entirely.`;
				} else if (slave.boobs < 1500) {
					t += `much of ${his} 胸部，同时依然突显着它们。`;
				} else {
					t += `the front of ${his} 乳房。`;
				}
				break;
			case "striped panties":
				t += `${His} cute panties covers only ${his} crotch, leaving ${his} ${breasts} bare.`;
				break;
			case "clubslut netting":
				t += `随着 ${he} 动作时，覆盖其上的网眼织物 ${his} chest slips back and forth across ${his} nipples.`;
				break;
			case "a cheerleader outfit":
				t += `随着 ${he} moves, `;
				if (slave.boobs < 300) {
					t += `the tight fabric rubs across ${his} obvious nipples.`;
				} else {
					t += `${his} chest threatens to fall out of ${his} cheerleader top.`;
				}
				break;
			case "an apron":
				t += `随着 ${he} moves, ${his} apron `;
				if (slave.boobs < 300) {
					t += `threatens to bounce off ${his} flat chest and expose ${his} nipples.`;
				} else {
					t += `能很好地展现两侧的 ${his} 乳房。`;
				}
				break;
			case "overalls":
				t += `随着 ${he} moves, ${his} overalls `;
				if (slave.boobs < 300) {
					t += `threaten to slide off ${his} flat chest and expose ${his} nipples.`;
				} else {
					t += `能绝佳地展现……的两侧 ${his} 乳房。`;
				}
				break;
			case "cutoffs and a t-shirt":
				if (slave.boobs < 300) {
					t += `${His} non-existent breasts are bare under ${his} t-shirt; 不过你其实也分辨不出来，因为它们完全不会动。`;
				} else {
					t += `${His} tits are bare under ${his} T恤，因此动作会撩人地暗示出它们的起伏。`;
				}
				break;
			case "spats and a tank top":
				if (slave.boobs < 300) {
					t += `${His} flat chest makes ${his} 贴身的背心看起来像是紧裹着一根管子。`;
				} else {
					t += `${His} breasts bounce slightly under ${his} tank top as ${he} moves.`;
				}
				break;
			case "a slutty outfit":
				t += `For today's slutty outfit ${he}'s chosen a `;
				if (jsRandom(1, 100) > 50) {
					t += `手帕式上衣，偶尔会松开， `;
					if (slave.boobs < 300) {
						t += `reveals ${his} flat chest.`;
					} else {
						t += `spills ${his} breasts out naked.`;
					}
				} else {
					t += `halter top cut so low that `;
					if (slave.boobs < 300) {
						t += `it occasionally slips down ${his} 平坦的胸口，露出一颗乳头。`;
					} else {
						t += `${his} breasts occasionally pop out.`;
					}
				}
				break;
			case "a slave gown":
				t += `${His} 华丽的连衣裙有着精心的剪裁，得体地露出 ${his} ${(slave.boobs < 300) ? "non-existent " : ""}乳房。`;
				break;
			case "slutty business attire":
				t += `${His} 西装外套和衬衫的领口够低，能露出大片 `;
				if (slave.boobs < 300) {
					t += `boob, or they would, had ${he} had any.`;
				} else {
					t += `boob.`;
				}
				break;
			case "nice business attire":
				t += `${His} 西装外套和衬衫很商务，但脱起来也很容易。`;
				break;
			case "a halter top dress":
				t += `${His} 美丽的挂脖连衣裙几乎像是围绕着 ${his} 身体。`;
				break;
			case "an evening dress":
				t += `${His} 性感晚礼服剪裁得凸显 ${his} ${breasts}.`;
				break;
			case "a ball gown":
				t += `${His} 华美的丝绸舞会礼服剪裁得凸显 ${his} ${breasts}.`;
				break;
			case "a slutty nurse outfit":
				t += `${His} jacket presents ${his} ${(slave.boobs < 300) ? "nipples" : "breasts"} to be ogled.`;
				break;
			case "a schoolgirl outfit":
				t += `${His} blouse lewdly displays ${his} `;
				if (slave.boobs < 300) {
					t += `${slave.nipples} nipples.`;
				} else {
					t += `乳房。`;
				}
				break;
			case "a kimono":
				t += `${His} kimono is clearly designed to accentuate ${his} ${breasts}.`;
				break;
			case "a hijab and abaya":
			case "a niqab and abaya":
				t += `${His} abaya covers ${his} ${breasts} totally.`;
				break;
			case "a thong":
			case "a skimpy loincloth":
			case "boyshorts":
			case "cutoffs":
			case "panties":
			case "leather pants":
			case "jeans":
			case "sport shorts":
				t += `自从 ${he}'s wearing nothing but ${slave.clothes}, ${his} ${(slave.boobs < 300) ? "non-existent " : ""}breasts are delightfully naked.`;
				break;
			case "a hijab and blouse":
				t += `${His} blouse and overshirt keep ${his} ${breasts} concealed.`;
				break;
			case "a huipil":
				t += `${His} huipil `;
				if (slave.boobs < 300) {
					t += `daintily covers ${his} ${slave.nipples} nipples and flat chest.`;
				} else {
					t += `hugs the curves of ${his} 乳房。`;
				}
				break;
			case "battledress":
				if (slave.boobs < 300) {
					t += `随着 ${he} moves, you can occasionally spot ${his} lack of undergarments.`;
				} else {
					t += `${His} 背心与运动胸罩只起支撑作用，并不显身材 ${his} 乳房。`;
				}
				break;
			case "a fallen nuns habit":
				t += `${His} slutty nun outfit leaves ${his} ${(slave.boobs < 300) ? "flat " : ""}tits sinfully bare.`;
				break;
			case "a chattel habit":
				t += `${His} chattel habit leaves ${his} ${(slave.boobs < 300) ? "flat " : ""}tits virtuously bare.`;
				break;
			case "a penitent nuns habit":
				t += `${His} habit chafes ${his} 使乳头受到如此剧烈的摩擦，若是能 ${him} to have it stripped off ${him}.`;
				break;
			case "a comfortable bodysuit":
				t += `${His} 紧身衣紧得足以凸显 `;
				if (slave.boobs < 300) {
					t += `just how flat ${he} 是。`;
				} else {
					t += `every contour of ${his} 胸口。`;
				}
				break;
			case "a latex catsuit":
				t += `${His} 乳胶紧身衣紧绷得足以尽显身材 `;
				if (slave.boobs < 300) {
					t += `just how flat ${he} 是。`;
				} else {
					t += `every contour of ${his} 胸口。`;
				}
				break;
			case "a military uniform":
			case "a police uniform":
			case "a schutzstaffel uniform":
			case "a mounty outfit":
			case "a red army uniform":
				t += `${His} 制服的束腰外衣和衬衫很正式，但脱下来也相当容易。`;
				break;
			case "a confederate army uniform":
				t += `${His} 制服很正式，但脱下来也相当容易。`;
				break;
			case "battlearmor":
				t += `${His} 战斗装甲要脱下来需要费相当大的功夫。`;
				break;
			case "Imperial Plate":
				t += `${His} 超重型帝国板甲要完全脱下来得花上整整几分钟。`;
				break;
			case "a nice nurse outfit":
				t += `${His} 护士服很实用，但也挺容易脱掉的。`;
				break;
			case "a mini dress":
				t += `${His} 迷你连衣裙紧得足以显露 `;
				if (slave.boobs < 300) {
					t += `just how flat ${he} 是。`;
				} else {
					t += `every contour of ${his} 胸口。`;
				}
				break;
			case "a leotard":
				if (slave.boobs < 300) {
					t += `${His} leotard draws the eye straight to ${his} 明显的乳头，因为它实在没什么别的可炫耀的了。`;
				} else {
					t += `${His} 紧身连体衣紧得不仅勾勒出 ${his} breasts, but shows off ${his} nipples as well.`;
				}
				break;
			case "a bunny outfit":
				if (slave.boobs < 300) {
					t += `With no breasts to speak of, ${his} 无肩带束腰睡衣看起来相当放荡。`;
				} else {
					t += `${His} strapless corset teddy presents ${his} 胸部，同时还能显得有几分优雅。`;
				}
				break;
			case "harem gauze":
				t += `${His} ${(slave.boobs < 300) ? "non-existent " : ""}隔着覆盖乳房的薄纱，乳房清晰可见。`;
				break;
			case "slutty jewelry":
				if (slave.boobs < 300) {
					t += `The light chain across ${his} 不存在的胸部是唯一遮着的地方 ${his} chest capable of moving separately from ${him}.`;
				} else {
					t += `The light chain under ${his} 乳房更突显出它们自然的晃动。`;
				}
				break;
			case "a bimbo outfit":
				if (slave.boobs < 300) {
					t += `With no breasts to speak of, ${his} exposed lingerie gives ${his} slutty appearance unique flare.`;
				} else {
					t += `要暴露出来实在是太容易了 ${his} 乳房，前提是它们不会先自己弹出来。`;
				}
				break;
			case "a courtesan dress":
				if (slave.boobs < 300) {
					t += `With no breasts to speak of, ${his} 紧身胸衣看上去仍然相当淫荡。`;
				} else {
					t += `The thin material that covers ${his} 胸部让它们有充足的空间晃动和弹跳，随着 ${he} moves.`;
				}
				break;
			case "slave rags":
				if (slave.boobs < 300) {
					t += `由于几乎没什么乳房可言，这些破布实际上提供了 ${him} some modesty.`;
				} else {
					t += `破布几乎起不到支撑或遮羞作用，所以没什么能阻止你盯着看 ${his} breasts as ${he} moves.`;
				}
				break;
			case "a slutty magical girl costume":
				if (slave.boobs < 300) {
					t += `${His} bodysuit draws the eye straight to ${his} 明显的乳头，因为它实在没什么别的可炫耀的了。`;
				} else {
					t += `${His} 连体衣紧得不仅贴合 ${his} breasts, but shows off ${his} nipples as well.`;
				}
				break;

			// needs improvement
			case "a klan robe":
				t += `${His} robe covers ${his} ${breasts} totally.`;
				break;
			case "a burqa":
				t += `${His} burqa covers ${his} ${breasts} totally.`;
				break;
			case "a tube top and thong":
			case "a tube top":
			case "leather pants and a tube top":
				t += `${His} tube top covers ${his} ${breasts} totally.`;
				break;
			case "a button-up shirt and panties":
			case "a button-up shirt":
			case "a t-shirt":
			case "a t-shirt and thong":
			case "an oversized t-shirt and boyshorts":
			case "an oversized t-shirt":
			case "a t-shirt and jeans":
			case "sport shorts and a t-shirt":
			case "a t-shirt and panties":
				t += `${His} shirt covers ${his} ${breasts} totally.`;
				break;
			case "a bra":
			case "a striped bra":
			case "striped underwear":
			case "a sports bra":
			case "sport shorts and a sports bra":
				t += `${His} bra covers ${his} ${breasts} totally.`;
				break;
			case "a tank-top":
			case "a tank-top and panties":
				t += `${His} tank-top covers ${his} ${breasts} totally.`;
				break;
			case "a sweater":
			case "a sweater and panties":
			case "a sweater and cutoffs":
				t += `${His} sweater covers ${his} ${breasts} totally.`;
				break;
			case "a slutty klan robe":
				t += `${His} robe partially covers ${his} ${breasts}.`;
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
				t += `${His} pony outfit partially covers ${his} ${breasts}.`;
				break;
			case "leather pants and pasties":
			case "panties and pasties":
			case "pasties":
				t += `${His} pasties cover nothing more than ${his} nipples.`;
				break;
			case "a one-piece swimsuit":
				t += `${His} 泳衣紧得足以展现 `;
				if (slave.boobs < 300) {
					t += `just how flat ${he} 是。`;
				} else {
					t += `every contour of ${his} 胸口。`;
				}
				break;
			case "a hanbok":
				t += `${His} hanbok covers ${his} ${breasts} totally.`;
				break;
			case "a gothic lolita dress":
				t += `${His} dress covers ${his} ${breasts} totally.`;
				break;
			case "a burkini":
				t += `${His} burkini clings to the shape of ${his} ${breasts}.`;
				break;
			case "a slutty schutzstaffel uniform":
				t += `${His} 制服的束腰外衣和衬衫很正式，但脱下来也相当容易。`;
				break;
			case "a long qipao":
				t += `${His} 优雅的旗袍只需轻轻一拉就能脱下。`;
				break;
			case "a dirndl":
				t += `${His} 阿尔卑斯传统连衣裙只需轻轻一拉就能脱下。`;
				break;
			case "lederhosen":
				t += `${His} 皮短裤脱下的速度可能比穿上还快。`;
				break;
			case "a biyelgee costume":
				t += `${His} 这套服装几乎不费吹灰之力就能脱下。`;
				break;
				// ends needs work block

			// WIP
			case "a superhero outfit":
			case "a streetwear outfit":
			case "a leather outfit":
			case "a tribal outfit":
			case "a tropical outfit":
			case "a valkyrie outfit":
			case "a coat and corset":
			case "a babydoll":
			case "a baroque dress":
			case "a country outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a red priestess outfit":
			case "an eastern european outfit":
			case "a wedding dress":
			case "an armored dress":
			case "a frilly bikini":
			case "a samba outfit":
			case "a cardigan":
			case "a turtleneck and miniskirt":
				t += `${His} 这身装扮留给人很大的想象空间。`;
				break;
			// ends WIP block

			case "no clothing":
				if (slave.chastityAnus === 1 || slave.chastityVagina === 1 || slave.chastityPenis === 1) {
					t += `自从 ${he}'只戴着一只贞操带, ${his} ${(slave.boobs < 300) ? "non-existent " : ""}breasts are delightfully naked.`;
				} else {
					t += `${His} naked `;
					if (slave.boobs < 300) {
						t += `flat chest and exposed nipples`;
					} else {
						t += `breasts`;
					}
					t += ` catch your eye.`;
				}
				break;
			default: // for outfits with exposed breasts that aren't worth having a unique description for
				t += `${His} naked `;
				if (slave.boobs < 300) {
					t += `平坦的胸部和暴露的乳头`;
				} else {
					t += `breasts`;
				}
				t += ` catch your eye.`;
		}

		return t;
	}

	/** Generate butt text for a given slave
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function buttWatch(slave) {
		const {
			he, him, his, boy,
			He, His,
		} = getPronouns(slave);

		target = "fButt";

		t += App.Desc.butt(slave);
		t += ` `;
		switch (slave.clothes) {
			case "a Fuckdoll suit":
				t += `${His} 套装专门设计用来鼓励使用 ${his} 后部孔洞。`;
				break;
			case "uncomfortable straps":
				t += `一条带子从${his}之间穿过 `;
				if (hasBothLegs(slave)) {
					t += `双腿，使${his}的步态别扭地摇摆。`;
				} else if (hasAnyLegs(slave)) {
					t += `臀部和沿着 ${his} 的会阴，压着 ${his} 的生殖器。`;
				} else {
					t += `腿残肢，抵着${his}的生殖器。`;
				}
				break;
			case "shibari ropes":
				if (hasBothLegs(slave)) {
					t += `绳索绑住${his}的腿，使${his}的步态笨拙摇摆。`;
				} else if (!hasAnyLegs(slave)) {
					t += `一根绳子穿过${his}的腿残端，压在${his}的生殖器上。`;
				} else {
					t += `一根绳子沿着 ${his} 的会阴运行，压在 ${his} 的生殖器上。`;
				}
				break;
			case "attractive lingerie for a pregnant woman":
				t += `随着 ${he} 移动，${his} 丝绸内裤显得十分诱人。`;
				break;
			case "a maternity dress":
				t += `${His} 连衣裙遮住了 ${his} 的臀部，但很容易掀起。`;
				break;
			case "stretch pants and a crop-top":
				t += `${His}弹力裤紧紧贴在${his}的臀部，随着${he} `;
				if (slave.butt > 10) {
					t += `动作。上面点缀的文字或许会吸引你的目光，但那一大片颤动的臀缝实在更令人分心。`;
				} else {
					t += `动作；${his}臀部上的字给了你充足的借口去盯着看。`;
				}
				break;
			case "restrictive latex":
				if (slave.clothingBaseColor) {
					t += `作为乳胶海洋中仅有的几座岛屿，${his}的孔洞十分引人注目。`;
				} else {
					t += `作为黑色乳胶海洋中为数不多的岛屿，${his} 的孔洞格外引人注目。`;
				}
				break;
			case "a fallen nuns habit":
				t += `${His}穿着荡妇修女的服装诱惑着罪恶。`;
				break;
			case "a chattel habit":
				t += `${His} 的畜奴服是为无需脱下即可性交而设计的。`;
				break;
			case "a penitent nuns habit":
				t += `${His} 的习惯磨砺着 ${him}，如此残酷以至于即使 ${he} 之后大概会变得一团糟，也许 ${him} 会感到如释重负，甚至想要把它扯下来。`;
				break;
			case "kitty lingerie":
				t += `当${he}移动时，${his}漂亮猫咪内裤的细绳诱人地摇摆着。`;
				break;
			case "attractive lingerie":
				t += `随着 ${he} 移动，${his} 内衣美妙地紧贴 ${his} 的臀部。`;
				break;
			case "a succubus outfit":
				t += `${His} 美杜莎装的尾巴高高掀起 ${his} 的裙摆，邀请着一场致命的强奸。`;
				break;
			case "a slutty maid outfit":
				t += `${His}的女仆裙裁得极短，稍微一动就会让人瞥见${his}的屁股。`;
				break;
			case "a nice maid outfit":
				t += `${His}女仆裙的剪裁保守，但很容易掀起。`;
				break;
			case "a monokini":
				t += `${His}连体泳衣贴合${his}臀部的尺寸和形状。`;
				break;
			case "an apron":
				t += `${His}的围裙让${his}的臀部完全暴露。`;
				break;
			case "overalls":
				t += `${His}背带裤紧贴在${his}臀部上。`;
				break;
			case "a cybersuit":
				t += `${His}的连体衣醒目地展现出${his}臀部的曲线。`;
				break;
			case "a tight Imperial bodysuit":
				t += `${His} 赛博紧身衣突出展现了 ${his} 臀部的弧度。`;
				break;
			case "a string bikini":
				t += `当${he}移动时，${his}的丝质内衣让${his}整个臀部裸露并显得诱人。`;
				break;
			case "a nipple bikini":
				t += `当${he}移动时，${his}的内衣几乎让${his}整个臀部裸露并显得诱人。`;
				break;
			case "a scalemail bikini":
				t += `当 ${he} 移动时，${his} 鳞片内衣几乎让 ${his} 整个臀部裸露并显得诱人。`;
				break;
			case "striped panties":
			case "a button-up shirt and panties":
			case "a sweater and panties":
			case "a tank-top and panties":
			case "panties":
			case "a t-shirt and panties":
			case "panties and pasties":
			case "striped underwear":
				t += `${His} 可爱的内裤突出展现了 ${his} 臀部的曲线。`;
				break;
			case "boyshorts":
			case "an oversized t-shirt and boyshorts":
				t += `当${he}时，${His}的平角短裤紧紧贴住${his}的臀部`;
				if (slave.butt > 5) {
					t += `动作。它被如此丰满的臀部撑满，你忍不住盯着看。`;
				} else {
					t += `moves.`;
				}
				break;
			case "clubslut netting":
				t += `当${he}移动时，${his}的夜店荡妇网衣也随${him}移动，不留任何想象空间。`;
				break;
			case "a cheerleader outfit":
				t += `随着${he}走动，${his}的百褶啦啦队裙挑逗地上下弹跳。`;
				break;
			case "cutoffs and a t-shirt":
				t += `随着 ${he} 移动，${his} 的剪边短裤紧贴着 ${his} 的臀部。`;
				break;
			case "spats and a tank top":
				t += `${His} 的绑腿凸显出 ${his} 臀部的每一道曲线。`;
				break;
			case "a slutty outfit":
				t += `对于今天的荡妇装，${he}选择了 `;
				if (jsRandom(1, 100) > 50 && hasAnyLegs(slave)) {
					t += `瑜伽裤薄得近乎透明，${he}的一切都清晰可见。`;
				} else {
					t += `一条短得离谱的迷你裙，${his} 的屁股整个露在裙子后面，从正面偶尔还能瞥见 ${his} 的私密部位。`;
				}
				break;
			case "a slave gown":
				if (hasAnyLegs(slave)) {
					t += `${His}华丽的裙子剪裁别致，开衩从${his}脚踝一路延伸到${his}臀部上方，把整条腿都露了出来。`;
				} else {
					t += `${His}华丽的裙子专为${his}无肢的体形设计，但没有腿来撑住它，几乎无法遮住${he}所拥有的一切的轮廓。`;
				}
				break;
			case "a halter top dress":
				t += `${His}漂亮的挂脖连衣裙似乎紧贴着${his}的臀部勾勒出线条。`;
				break;
			case "an evening dress":
				t += `${His} 性感的晚礼服为 ${him} 量身剪裁，突出了 ${his} 的臀部曲线。`;
				break;
			case "a ball gown":
				t += `${His}华丽的丝绸舞会礼服量身贴合${him}，并勾勒出${his}臀部的曲线。`;
				break;
			case "a slutty nurse outfit":
				t += `${His}紧身裙衬托出${his}的臀部。`;
				break;
			case "a schoolgirl outfit":
				if (slave.anus === 0) {
					t += `这所学校${boy}显然需要失去${his}的肛膜处女膜。`;
				} else if (slave.vagina === 0) {
					t += `This school${boy} clearly takes it up the ass; that way, ${he} 可以保持处女之身，而且，呃，完全纯洁无瑕。`;
				} else {
					t += `这所学校${boy}显然被人从后面干了。`;
				}
				break;
			case "a kimono":
				t += `${His}的和服端庄地遮住${his} `;
				if (slave.butt > 5) {
					t += `在身后，尽管无法掩盖它那庞大的轮廓。`;
				} else {
					t += `behind.`;
				}
				break;
			case "a hijab and abaya":
			case "a niqab and abaya":
				t += `${His}的阿巴亚长袍完全遮住${his} `;
				if (slave.butt > 5) {
					t += `在身后，尽管无法掩盖它那巨大的尺寸。`;
				} else {
					t += `behind.`;
				}
				break;
			case "a klan robe":
				t += `${His}的长袍完全遮住${his} `;
				if (slave.butt > 5) {
					t += `在身后，尽管无法掩盖它那巨大的尺寸。`;
				} else {
					t += `behind.`;
				}
				break;
			case "a burqa":
				t += `${His} 罩袍完全遮住 ${his} `;
				if (slave.butt > 7) {
					t += `在身后，尽管无法掩盖它那离谱的尺寸。`;
				} else {
					t += `behind.`;
				}
				break;
			case "a burkini":
				if (slave.butt > 6) {
					t += `${His} 的布基尼反而凸显出 ${his} 臀部那荒诞的尺寸。`;
				} else {
					t += `${His}布基尼端庄地遮住${his}臀部。`;
				}
				break;
			case "a hijab and blouse":
				t += `${His}的裙子端庄地遮住${his} `;
				if (slave.butt > 5) {
					t += `在身后，尽管无法掩盖它那巨大的尺寸。`;
				} else {
					t += `behind.`;
				}
				break;
			case "cutoffs":
			case "sport shorts and a t-shirt":
			case "sport shorts":
			case "a sweater and cutoffs":
			case "sport shorts and a sports bra":
				t += `${His} 短裤很好地贴合了${his}臀部和屁股的曲线。`;
				break;

			case "a police uniform":
			case "a t-shirt and jeans":
			case "leather pants":
			case "jeans":
			case "leather pants and a tube top":
			case "leather pants and pasties":
				if (slave.butt > 1) {
					t += `${His} 的裤子被 ${his} 臀部的曲线撑得饱满。`;
				} else {
					t += `${His} 裤子得体地遮住了 ${his} 臀部。`;
				}
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
				t += `${His}的皮革服装紧紧勾勒出${his}胯部与臀部的曲线。`;
				break;
			case "a skimpy loincloth":
				t += `${His} 的缠腰布仅部分遮住 ${his} 的屁股，经常露出下面的赤裸肌肤。`;
				break;
			case "a gothic lolita dress":
				t += `${His} 连衣裙很容易被掀起，以便触及${his}的臀部。`;
				break;
			case "a hanbok":
				t += `${His} 韩服很容易掀起，足以触及 ${his} `;
				if (slave.butt > 7) {
					t += `臀部，而它在布料下的摆动确实很诱人。`;
				} else {
					t += `后面。`;
				}
				break;
			case "a one-piece swimsuit":
				t += `${His}的泳装展现出${his}臀部诱人的曲线，简直是在恳求你伸手抚过其上。`;
				break;
			case "battledress":
				t += `${His}的工装裤并没有特别衬托出${his}的臀部。`;
				break;
			case "nice business attire":
				t += `${His} 迷人的裙子却紧得足以勾勒出 ${his} 的臀部。`;
				break;
			case "slutty business attire":
				t += `${His} 的裙子太短了，几乎不需要掀起来。`;
				break;
			case "a comfortable bodysuit":
				t += `${His}连体衣展现出${his}臀部的曲线。`;
				break;
			case "a latex catsuit":
				t += `${His}的乳胶紧身衣展现出${his}臀部的曲线。`;
				break;
			case "a military uniform":
			case "a red army uniform":
				t += `${His}的制服裙却依然紧得足以显露出${his}的臀部。`;
				break;
			case "a confederate army uniform":
			case "a schutzstaffel uniform":
				t += `${His}的制服长裤却依然紧得足以显露出${his}的臀部。`;
				break;
			case "a slutty schutzstaffel uniform":
				t += `${His}的制服超短裙尽管如此依然紧得足以展现${his}臀部的诱人曲线。`;
				break;
			case "a long qipao":
				t += `${His} 的优雅连衣裙展现出 ${his} 所有的曲线。`;
				break;
			case "battlearmor":
				t += `${His} 紧身的战斗装甲还是紧得足以展现 ${his} 的臀部。`;
				break;
			case "Imperial Plate":
				t += `${His} 超重型帝国板甲只在厚重甲板下隐约显出 ${his} 臀部的痕迹。`;
				break;
			case "a mounty outfit":
				t += `${His} 的制服长裤紧得足以凸显${his}的臀部。`;
				break;
			case "a dirndl":
				t += `${His}裙子展现出${his}臀部柔软的曲线。`;
				break;
			case "lederhosen":
				t += `${His}的短裤紧紧贴合${his}臀部的股沟。`;
				break;
			case "a biyelgee costume":
				t += `${His} 戏服裙的薄料展现出 ${his} 的臀部。`;
				break;
			case "a nice nurse outfit":
				t += `${His}护士裤端庄地遮住${his}臀部。`;
				break;
			case "a mini dress":
				t += `${His} 迷你裙展现出 ${his} 臀部的曲线。`;
				break;
			case "a leotard":
				t += `${His} 的紧身连衣裤让${his}的臀部毫无遮掩，风光无限。`;
				break;
			case "a bunny outfit":
				t += `${His}的连体内衣遮住了${his}的臀部，但紧身缎面衬托出了它的曲线。`;
				break;
			case "harem gauze":
				t += `${His}的臀部透过覆盖其上的薄纱清晰可见。`;
				break;
			case "a toga":
				t += `${His} 出色的臀部被 ${his} 托加长袍的轻薄材质衬托出来。`;
				break;
			case "a huipil":
				t += `${His} 的惠皮尔上衣太短，${his} 的屁股露了出来。`;
				break;
			case "slutty jewelry":
				t += `${His} 轻链腰带凸显了${his}臀部。`;
				break;
			case "a thong":
			case "a tube top and thong":
			case "a t-shirt and thong":
			case "a slutty klan robe":
			case "a bimbo outfit":
				t += `${He}努力让${his}丁字裤不卡进${his}臀缝，但随着${his}的动作，它很快又滑了回去。`;
				break;
			case "an oversized t-shirt":
				t += `${His}的宽松T恤遮住了${his}的臀部，但很容易就能掀起来。`;
				break;
			case "a courtesan dress":
				t += `构成${his}裙子的交叠层片被设计成便于分开。`;
				break;
			case "slave rags":
				t += `${His} 破布简直是在乞求被撕掉。`;
				break;
			case "a slutty magical girl costume":
				if (slave.butt > 5) {
					t += `${His} 的紧身衣神奇地消失在 ${his} 的屁股缝深处。`;
				} else if (slave.butt > 2) {
					t += `${His}的连体衣勾勒出${his}臀瓣内侧的轮廓。`;
				} else {
					t += `${His}连体衣紧贴${his}臀部的轮廓。`;
				}
				break;
			// WIP
			case "a superhero outfit":
			case "a streetwear outfit":
			case "a leather outfit":
			case "a tribal outfit":
			case "a tropical outfit":
			case "a valkyrie outfit":
			case "a coat and corset":
			case "a babydoll":
			case "a baroque dress":
			case "a country outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a red priestess outfit":
			case "an eastern european outfit":
			case "a wedding dress":
			case "an armored dress":
			case "a frilly bikini":
			case "a samba outfit":
			case "a cardigan":
			case "a turtleneck and miniskirt":
				t += `${His}服装留给人的想象空间很大。`;
				break;
			// ends WIP block
			default:
				// "a bra" "a button-up shirt" "a sweater" "a tank-top" "a tube top" "a striped bra" "a sports bra" "a t-shirt" "pasties"
				if (slave.chastityAnus && slave.chastityVagina) {
					t += `${His} 的贞操装置保护${his}的孔洞免受插入。`;
				} else if (slave.chastityAnus) {
					t += `${His}贞操带保护${his}后部免受插入。`;
				} else {
					t += `你用眼睛打量着 ${his} 光溜溜的臀部。`;
				}
		}

		return t;
	}

	/** Generate belly text for a given slave
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function bellyWatch(slave) {
		const {
			he, him, his,
			He, His, boy
		} = getPronouns(slave);

		target = "fVagina";

		// Desc belly if large enough
		t += ` `;
		t += App.Desc.belly(slave);
		t += ` `;
		// Needs to be redone!
		if (slave.inflation === 0) {
			if (slave.bellyImplant < 2000) {
				if (slave.belly >= 600000) {
					switch (slave.clothes) {
						// case "an extreme corset": // FIXME: corsets are not clothes
						// 	t += `${His}束身衣勉强裹住${his}庞大的肚子。`;
						// 	break;
						case "chains":
							t += `${His}巨大的肚子在${his}紧绷的锁链之间鼓起。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}极其巨大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的肚子从${his}绳索之间鼓出来。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}巨大的肚子让${him}在紧身乳胶衣下看起来像个巨大的气球；${his}凸出的肚脐打破了平滑感。`;
							break;
						case "a nice nurse outfit":
							t += `${He}决定成为产科病房，从${he}挺着的巨大而蠕动的孕肚来看。`;
							break;
						case "a maternity dress":
							t += `${His}的紧身连衣裙被${his}巨大的腹部撑得紧绷。`;
							break;
						case "a nice maid outfit":
							t += `${His}巨大的肚子仅被一条围裙遮住。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 巨大的肚子撑紧了 ${his} 的修女服；看上去简直罪孽深重。`;
							break;
						case "a ball gown":
							t += `你的目光被 ${his} 引人注目的丝质舞会礼服吸引到 ${his} 巨大蠕动的孕肚上。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和巨大无比的孕肚让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}硕大的肚子淫荡地撑满了${his}的紧身衣。你发誓能看到${his}个婴儿在贴身布料下踢动。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的飞艇正摇摇晃晃地经过。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His} 巨大的肚子把 ${his} 阿巴亚长袍顶得鼓出。`;
							break;
						case "a klan robe":
							t += `${His} 巨大的肚子撑起了${his}长袍。`;
							break;
						case "a burqa":
							t += `${His} 巨大的肚子把 ${his} 布卡罩袍顶得鼓出。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 巨大的腹部完全裸露着。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 巨大的肚子撑起了${his}衬衫。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His} 巨大的肚子撑出了 ${his} 背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 巨大的肚子撑起了${his}毛衣。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 巨大的肚子把 ${his} 连衣裙顶得鼓出。`;
							break;
						case "a hanbok":
							t += `${His} 巨大的肚子撑起了${his}韩服。`;
							break;
						case "a one-piece swimsuit":
							t += `${His} 巨大的肚子撑起了${his}泳装。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His} 巨大的肚子把 ${his} 皮装撑得紧绷。`;
							break;
						case "a burkini":
							t += `${His}布基尼紧贴着${his}巨大的肚子。`;
							break;
						case "a hijab and blouse":
							t += `${His} 巨大的肚子撑紧了 ${his} 朴素衣服的布料。`;
							break;
						case "a leotard":
							t += `${His}庞大的肚子淫荡地撑开着${his}的紧身连衣裤。你发誓能看见${his}的宝宝在布料下踢动。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍可怜巴巴地垂在${his}巨大肚子的两侧。`;
							break;
						case "a huipil":
							t += `${His} 的孕肚大得惊人，维皮尔衫几乎遮不住它。`;
							break;
						case "a courtesan dress":
							t += `${his}裙下持续不断的动作吸引了你的目光。`;
							break;
						case "a slutty magical girl costume":
							t += `${His} 巨大的肚子淫靡地撑满 ${his} 紧身衣，从两侧溢了出来。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}裸露的巨大而蠕动的孕肚吸引了你的目光。`;
					}
				} else if (slave.belly >= 300000) {
					switch (slave.clothes) {
						// case "an extreme corset": //FIXME: Corsets are not clothes
						// 	t += `${His}束身衣难以包裹${his}巨大的肚子。`;
						// 	break;
						case "chains":
							t += `${His}巨大的肚子从${his}紧绷的锁链之间鼓出来。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}庞大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的肚子从${his}的绳索之间鼓出来。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的巨大肚子让${him}在紧身乳胶衣下看起来像个气球；${his}凸出的肚脐打破了平滑感。`;
							break;
						case "a nice nurse outfit":
							t += `${His}巨大的肚子让${him}看起来更像产科病房的病人，而不是护士。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}巨大的肚子被${his}丝质背心温柔地衬托着。`;
							break;
						case "a maternity dress":
							t += `${His}的宽松连衣裙被${his}的巨型肚子完全撑满。`;
							break;
						case "a nice maid outfit":
							t += `${His}的女仆装难以包住${his}的巨腹；${his}凸出的肚脐在${his}围裙下清晰可见。`;
							break;
						case "a penitent nuns habit":
							t += `${His}巨大的肚子塞满了${his}修女服，看起来简直罪孽深重。`;
							break;
						case "a halter top dress":
							t += `${His} 巨大的肚子塞满了 ${his} 的挂脖连衣裙，裙子几乎包不住它。`;
							break;
						case "an evening dress":
							t += `${His}巨大的肚子填满了${his}的晚礼服，礼服几乎难以容纳。`;
							break;
						case "a ball gown":
							t += `你的目光被 ${his} 紧绷的华丽丝质舞会礼服吸引到 ${his} 巨大的孕肚上。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和巨型孕肚让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}巨大的肚子淫荡地撑满了${his}的紧身衣。你发誓能看到${his}个婴儿在贴身布料下踢动。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的自行车正摇摇晃晃地经过。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His} 巨大的腹部塞满了${his}长袍。`;
							break;
						case "a klan robe":
							t += `${His} 巨大的腹部塞满了${his}长袍。`;
							break;
						case "a burqa":
							t += `${His} 巨大的肚子撑起了${his}罩袍。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 巨大的腹部完全裸露着。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 巨大的肚子撑起了${his}衬衫。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His} 巨大的肚子撑出了 ${his} 背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 巨大的肚子撑起了${his}毛衣。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 巨大的肚子撑起了${his}连衣裙。`;
							break;
						case "a hanbok":
							t += `${His} 巨大的肚子撑起了${his}韩服。`;
							break;
						case "a one-piece swimsuit":
							t += `${His}的巨腹把${his}泳装撑得鼓出来。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His} 巨大的肚子把 ${his} 皮装撑得紧绷。`;
							break;
						case "a burkini":
							t += `${His}布基尼紧贴着${his}巨大的肚子。`;
							break;
						case "a hijab and blouse":
							t += `${His}巨大的肚子把${his}端庄的衣裳撑得紧绷。`;
							break;
						case "a leotard":
							t += `${His}巨大的肚子淫荡地撑开着${his}的紧身连衣裤。你发誓能看见${his}的宝宝在布料下踢动。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍垂在${his}巨大肚子的两侧。`;
							break;
						case "a huipil":
							t += `${His} 的孕肚如此巨大，惠皮尔罩衫勉强只能盖到 ${his} 的凸出肚脐的一半位置。`;
							break;
						case "a courtesan dress":
							t += `${His}的巨大肚子淫荡地撑满了${his}的连衣裙。你发誓能看到${his}的婴儿在薄薄的布料下踢动。`;
							break;
						case "a slutty magical girl costume":
							t += `${His} 巨大的肚子淫靡地撑满 ${his} 紧身衣，从两侧溢了出来。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}赤裸的巨大孕肚吸引了你的目光。`;
					}
				} else if (slave.weight > 190) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His}庞大的肚腩在紧身衣下光滑诱人。`;
							break;
						case "conservative clothing":
							t += `${His} 保守的衣物根本遮不住${his}硕大而晃动的肚子。`;
							break;
						case "chains":
							t += `${His} 巨大的肚子在 ${his} 紧绷的锁链周围淫荡地晃动。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}巨大的肚腩上。`;
							break;
						case "uncomfortable straps":
							t += `${His} 巨大的肚子在 ${his} 紧绷的绑带周围淫荡地晃动。`;
							break;
						case "shibari ropes":
							t += `${His} 巨大的肚子在 ${his} 紧绷的绳索周围淫荡地晃动。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}巨大的肚子在${his}紧绷的乳胶衣下宛如一个大沙滩球。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 硕大肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His}快要撑破的迷你裙随着${he}的动作，将${his}巨大的肚腩上的每一丝颤动都显露出来。`;
							break;
						case "a nice maid outfit":
							t += `当${he}移动时，${his}紧绷的女仆装里几乎看不到任何晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的硕大肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he}一动，${His}的夜店骚货网眼衫便随着${his}巨大的肚腩淫荡地晃动。时不时又有一处绷断，让一圈肥肉弹了出来；看着颇为有趣。`;
							break;
						case "a cheerleader outfit":
							t += `${His}巨大的肚子随着${his}的每个动作自顾自地欢快晃动。`;
							break;
						case "a slave gown":
							t += `${His}庞大晃动的肚腩被${his}的长袍轻轻摩挲着。`;
							break;
						case "an apron":
							t += `${His} 围裙搁在${his}巨大的肚腩上，${he}移动时肚腩随之晃动。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和硕大而晃动的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的胖妞颤巍巍地走过，穿着${his}不合身的衣服，正是容易被欺负的对象。`;
							break;
						case "a kimono":
							t += `${His}巨大的肚子每动一下都快要从${his}的和服里蹦出来。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His}巨大的肚子在${his}塞得满满的阿巴亚长袍里已没有活动的余地。`;
							break;
						case "a klan robe":
							t += `${His}巨大的肚子在${his}塞得满满的长袍里已没有活动的余地。`;
							break;
						case "a burqa":
							t += `${His}巨大的肚子在${his}塞得满满的布卡里已没有活动的余地。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 巨大的腹部完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His}巨大的肚子把${his}衬衫撑得鼓起。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His}巨大的肚子把${his}背心撑得凸起。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His}巨大的肚子把${his}毛衣撑得鼓起。`;
							break;
						case "a gothic lolita dress":
							t += `${His}巨大的肚子把${his}连衣裙撑得鼓起。`;
							break;
						case "a hanbok":
							t += `${His}巨大的肚子把${his}韩服撑得鼓起。`;
							break;
						case "a one-piece swimsuit":
							t += `${His}巨大的肚子把${his}泳衣撑得鼓起。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His}巨大的肚子把${his}皮装撑得厉害。`;
							break;
						case "a burkini":
							t += `${His}的布基尼紧贴着${his}巨大肚腩上的层层褶皱。`;
							break;
						case "a hijab and blouse":
							t += `${His}巨大的肚子从${his}裙子的上缘溢出来。`;
							break;
						case "a halter top dress":
							t += `${His}紧绷的挂脖连衣裙随着${he}的动作，将${his}巨大肚腹的每一丝晃动都显露出来。每一个细微动作都可能撑破${his}的缝线，让那团柔软的肉彻底暴露在外。`;
							break;
						case "an evening dress":
							t += `${His} 紧绷的晚礼服在${he} 移动时显露出${his} 巨大肚腹的每一丝晃动。每一个细微动作都仿佛要撑破${his} 的缝线，让那团柔软的肉解放出来。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}巨大的肚子吸引，而${his}那身华丽的丝绸舞会礼服更衬得它格外显眼。每一点轻微动作都可能让它弹出来，晃动着完全暴露在所有人眼前。`;
							break;
						case "a leotard":
							t += `${his}紧身衣的紧绷面料随着${he}的动作，显现出${his}巨大肚腹的每一丝晃动。${his}身体两侧有一对小小的凸起，那是它们从紧身衣裂开的接缝中挤出来的。`;
							break;
						case "a bunny outfit":
							t += `${He}穿着${his}兔女郎装，真是一道引人注目的风景。${his}巨大肚子的前部被${his}不堪重负的泰迪内衣固定住，但其余部分则随着${his}的每一个动作淫荡地晃动着。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}庞大的肚腩被${his}的丝质背心轻轻勾勒出轮廓。`;
							break;
						case "a maternity dress":
							t += `${His} 原本宽松的连衣裙被 ${his} 巨大的肚子撑得鼓起。`;
							break;
						case "a courtesan dress":
							t += `${His}巨大的肚子随着${he}移动在薄布下晃动。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的窄身连体衣被${his}的巨腹撑得鼓起，大部分都从两侧溢出。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}赤裸晃动的硕大肚子吸引了你的目光。`;
					}
				} else if (slave.belly >= 10000 || (slave.bellyAccessory === "a huge empathy belly") || (slave.bellyAccessory === "a large empathy belly")) {
					switch (slave.clothes) {
						case "conservative clothing":
							t += `${His}紧身的衬衫凸显出${his}巨大的肚子。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}巨大的肚子被${his}丝质背心温柔地衬托着。`;
							break;
						case "a maternity dress":
							t += `${His}的宽松连衣裙被${his}的巨腹完全撑满。`;
							break;
						case "chains":
							t += `${His}巨大的腹部在${his}紧绷的锁链间凸出。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}巨大的肚子上。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}硕大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的腹部从${his}的绳索间鼓出。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的巨大肚子在${his}的紧身乳胶衣下看起来像个大沙滩球；${his}凸出的肚脐打破了平滑感。`;
							break;
						case "a long qipao":
							t += `${His}巨大的腹部快要撑破${his}的连衣裙。`;
							break;
						case "battlearmor":
							t += `${His}巨大的腹部勉强被${his}的盔甲裹住。`;
							break;
						case "Imperial Plate":
							t += `即使隔着 ${his} 庞大的帝国装甲，${his} 巨大的腹部仍很明显。`;
							break;
						case "a dirndl":
							t += `${His} 巨大的肚子几乎要把 ${his} 连衣裙的系带撑开。`;
							break;
						case "lederhosen":
							t += `${His} 巨大的肚子几乎要把 ${his} 短裤的纽扣撑爆。`;
							break;
						case "a biyelgee costume":
							t += `${His}巨大的腹部快要撑破${his}的连衣裙。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a mounty outfit":
							t += `${His} 巨大的肚子几乎要把 ${his} 上衣的纽扣撑爆。`;
							break;
						case "a confederate army uniform":
							t += `${His}巨大的肚子几乎要把${his}军装外套的纽扣撑掉。`;
							break;
						case "a nice nurse outfit":
							t += `${His}的巨大肚子撑紧了${his}的护士服上衣，让${him}看起来更像产科病房的病人而不是护士。`;
							break;
						case "a mini dress":
							t += `${His}的巨腹几乎要把${his}的超短连衣裙撑破。`;
							break;
						case "a slutty maid outfit":
							t += `${His} 巨大的肚子被一件薄白衬衫部分遮住。`;
							break;
						case "a nice maid outfit":
							t += `${His} 的巨大肚子几乎要把 ${his} 的女仆装撑裂；${his} 凸出的肚脐在 ${his} 的围裙下若隐若现。`;
							break;
						case "a penitent nuns habit":
							t += `${His}巨大的肚子把${his}修女服撑得鼓起，看起来简直罪孽深重。`;
							break;
						case "clubslut netting":
							t += `${His}的巨腹几乎要把${his}的夜店荡妇网眼装撕破。`;
							break;
						case "a cheerleader outfit":
							t += `${His} 巨大的肚子被 ${his} 啦啦队上衣部分遮住。`;
							break;
						case "a halter top dress":
							t += `${His} 巨大的肚子撑满了 ${his} 的挂脖连衣裙，接缝绷紧，几乎包不住它。`;
							break;
						case "an evening dress":
							t += `${His}巨大的肚子撑满了${his}的晚礼服，接缝紧绷着快要包不住。`;
							break;
						case "a ball gown":
							t += `你的目光落在${his}巨大的孕肚上，被${his}华丽的丝绸舞会礼服所吸引。`;
							break;
						case "a slave gown":
							t += `${His}巨大的腹部被${his}的长裙轻柔地摩挲着。`;
							break;
						case "nice business attire":
							t += `${His} 巨大的肚子几乎要把 ${his} 夹克的纽扣撑爆。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和超大孕肚让${him}看起来像个肚皮舞娘。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍为${his}肿胀的肚子留出了充足的空间。`;
							break;
						case "a huipil":
							t += `${His}的孕肚大得让维皮尔衫甚至远远够不到${his}凸出的肚脐。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}的巨腹淫靡地塞满${his}紧身衣。`;
							if ((slave.bellyAccessory !== "a huge empathy belly") && (slave.bellyAccessory !== "a large empathy belly")) {
								t += ` 你发誓你能看到${his}的婴儿在紧身材质下踢动。`;
							}
							break;
						case "a schoolgirl outfit":
							t += `${His}巨大的肚子只被${his}衬衫遮住了一部分。`;
							break;
						case "a kimono":
							t += `${His}的和服端庄地遮住${his}巨腹的两侧。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His}巨大的肚子把${his}阿巴亚长袍撑得鼓起。`;
							break;
						case "a klan robe":
							t += `${His} 巨大的腹部撑起了 ${his} 长袍。`;
							break;
						case "a burqa":
							t += `${His} 巨大的腹部撑起了 ${his} 罩袍。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His}巨大的肚子完全裸露在外。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 硕大的肚子把${his}的衬衫撑得鼓鼓的。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His}巨大的腹部顶起${his}的背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 硕大的肚子把${his}的毛衣撑得鼓鼓的。`;
							break;
						case "a gothic lolita dress":
							t += `${His}的巨腹顶起${his}连衣裙。`;
							break;
						case "a hanbok":
							t += `${His}的巨腹顶起${his}韩服。`;
							break;
						case "a one-piece swimsuit":
							t += `${His} 硕大的肚子把${his}的泳衣撑得鼓鼓的。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His}巨大的腹部将${his}的皮装撑得很开。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着${his}的巨大肚子。`;
							break;
						case "a hijab and blouse":
							t += `${His} 端庄的衣物难以遮住 ${his} 巨大的肚子。`;
							break;
						case "a leotard":
							t += `${His}的巨腹淫靡地撑紧${his}连体衣。`;
							if ((slave.bellyAccessory !== "a huge empathy belly") && (slave.bellyAccessory !== "a large empathy belly")) {
								t += ` 你发誓你能看到${his}的婴儿在紧身材质下踢动。`;
							}
							break;
						case "a chattel habit":
							t += `${His}巨大的肚子把${his}前方的布条挤到了${his}一侧。`;
							break;
						case "a bunny outfit":
							t += `${His}的巨腹几乎要把${his}的泰迪熊撑破，侧面的缝线已经裂开。`;
							break;
						case "a courtesan dress":
							t += `${His}巨大的肚子在${he}移动时几乎要撑破${his}束腰的骨架。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}紧窄的连体衣几乎包不住${his}巨大的肚子；显然有什么东西曾对这个魔法${boy}为所欲为。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}赤裸的巨大孕肚吸引了你的目光。`;
					}
				} else if (slave.weight > 160) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His}硕大的肚子在紧身衣下光滑诱人。`;
							break;
						case "conservative clothing":
							t += `${His} 保守的衣物根本遮不住${his}巨大而晃动的肚子。`;
							break;
						case "chains":
							t += `${His}巨大的肚子在${his}紧绷的锁链周围淫荡地晃动着。`;
							break;
						case "a slutty qipao":
							t += `${his} 旗袍的前襟搭在${his}巨大的肚腩上。`;
							break;
						case "uncomfortable straps":
							t += `${His}巨大的肚子在${his}紧绷的带子周围淫荡地晃动着。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的肚子在${his}紧绷的绳子周围淫荡地晃动着。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}硕大的肚子在${his}紧身乳胶衣下活像个沙滩球。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a confederate army uniform":
							t += `每当${his}那巨大的肚子晃动，${his}紧绷外套上的纽扣都随时可能崩飞。`;
							break;
						case "a long qipao":
							t += `${His}巨大晃动的肚子几乎要撑破${his}的裙子。`;
							break;
						case "battlearmor":
							t += `${His}硕大颤动的肚子几乎包不住，快要撑出${his}护甲。`;
							break;
						case "Imperial Plate":
							t += `即使隔着${his}那厚重无比的帝国盔甲，你发誓自己不知怎地仍能看到${his}那淫猥的肚腩在晃动。`;
							break;
						case "a mounty outfit":
							t += `${His}巨大晃动的肚子几乎要把${his}束腰外衣上的纽扣崩掉。`;
							break;
						case "a dirndl":
							t += `${His}巨大晃动的肚子几乎要把${his}连衣裙上的系带崩开。`;
							break;
						case "lederhosen":
							t += `${His}巨大晃动的肚子几乎要把${his}短裤上的纽扣崩掉。`;
							break;
						case "a biyelgee costume":
							t += `${His}巨大晃动的肚子几乎要撑破${his}的裙子。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 巨大肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His} 紧绷的迷你裙随着 ${he} 的动作展现出 ${his} 巨大肚腩的每一次晃动。`;
							break;
						case "a nice maid outfit":
							t += `随着${he}的动作，可以看到${his}的女仆裙里有明显的晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的巨大肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的巨大肚腩淫荡地晃动。`;
							break;
						case "a cheerleader outfit":
							t += `${His}的巨大肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
							break;
						case "a slave gown":
							t += `${His}肥硕松软的肚子被${his}长袍轻柔地抚过。`;
							break;
						case "nice business attire":
							t += `${His}巨大的肚子在${his}紧绷的夹克下毫无活动空间。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和巨大而晃动的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的胖子颤巍巍地走过，穿着${his}不合身的衣服，正是容易被欺负的对象。`;
							break;
						case "a kimono":
							t += `每当 ${he} 移动时，透过 ${his} 的和服都能看到大量晃动。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `每当 ${he} 移动时，透过 ${his} 的阿拉伯长袍都能看到大量晃动。`;
							break;
						case "a klan robe":
							t += `每当 ${he} 移动时，透过 ${his} 的长袍都能看到大量晃动。`;
							break;
						case "a burqa":
							t += `${he}一动，就能透过${his}的布卡看到些许晃动。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 晃动的腹部完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `每当 ${he} 移动时，透过 ${his} 的衬衫都能看到晃动的肉。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `每当${he}动起来时，透过${his}背心能看到颤动的皮肉。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `每当${he}移动时，透过${his}毛衣都能看到颤动的肉。`;
							break;
						case "a gothic lolita dress":
							t += `每当 ${he} 移动时，透过 ${his} 的连衣裙都能看到晃动的肉。`;
							break;
						case "a hanbok":
							t += `每当 ${he} 移动时，透过 ${his} 的韩服都能看到晃动的肉。`;
							break;
						case "a one-piece swimsuit":
							t += `每当${he}移动时，透过${his}泳装都能看到颤动的肉。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `每当${he}动起来时，透过${his}皮装能看到颤动的皮肉。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着 ${his} 巨大颤动的肚腩的褶皱和层层赘肉。`;
							break;
						case "a hijab and blouse":
							t += `每当${he}移动时，都能看到${His}巨大的肚腹在${his}裙子和衬衫下晃动着。`;
							break;
						case "a halter top dress":
							t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}巨大肚子的每一丝晃动都展露无遗。`;
							break;
						case "an evening dress":
							t += `${His}被撑紧的晚礼服随着${he}移动，显出${his}巨大肚腩的每一次晃动。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}巨大的肚腩上。`;
							break;
						case "a leotard":
							t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
							break;
						case "a chattel habit":
							t += `随着 ${he} 移动，${His} 巨大的肚子在垂于 ${his} 身前的布条周围晃动着。`;
							break;
						case "a bunny outfit":
							t += `${He}是穿着${his}兔装的一道风景。${His}的泰迪熊不仅遮住了${his}巨大的肚子，还把你的目光引向那里，尽管它随着${his}的每一个动作而晃动。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}硕大的肚子被${his}丝质背心温柔地衬托着。`;
							break;
						case "a maternity dress":
							t += `${His}宽松连衣裙被${his}巨型肚子撑得鼓起。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}极度肥胖的肚子裸露在外。`;
							} else {
								t += `${slave.slaveName}极其肥胖的腹部从${his}背带裤的两侧鼓出来。`;
							}
							break;
						case "a courtesan dress":
							t += `${His}的许多厚褶皱随着${his}的动作在薄布下晃动。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的紧身连体衣被${his}的巨大肚腹撑得鼓起，还有相当一部分从两侧溢出来。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 巨大、赤裸、晃动的肚腩吸引了你的目光。`;
					}
				} else if (slave.weight > 130) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His} 的大肚腩被紧身乳胶完美地抚平。`;
							break;
						case "conservative clothing":
							t += `${His}保守的衣着根本无法让${his}那巨大而晃动的肚腩安静下来。`;
							break;
						case "chains":
							t += `${His}的大肚子在${his}紧绷的锁链间淫荡地晃动。`;
							break;
						case "a huipil":
							t += `${His}的刺绣罩衫随着${his}的大肚子一起晃动。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}的大肚子上。`;
							break;
						case "uncomfortable straps":
							t += `${His}的大肚子在${his}紧绷的绑带间淫荡地晃动。`;
							break;
						case "shibari ropes":
							t += `${His}的大肚子在${his}紧绷的绳带间淫荡地晃动。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的大肚子在${his}紧身乳胶衣下毫无活动空间。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a mounty outfit":
						case "a confederate army uniform":
							t += `${his}紧绷夹克上的纽扣勉强挡不住${his}硕大晃动的肚子。`;
							break;
						case "a long qipao":
							t += `${His}紧绷的旗袍随着${he}的动作，将${his}大肚腩上的每一丝颤动都显露出来。`;
							break;
						case "battlearmor":
							t += `${His} 大肚腩让${his}盔甲淫靡地晃动。`;
							break;
						case "Imperial Plate":
							t += `${His}肥胖的肚子使${his}的超重型盔甲在行动时微微晃动。`;
							break;
						case "a dirndl":
							t += `${His} 当 ${he} 移动时，连衣裙随着 ${his} 的大肚腩一起晃动。`;
							break;
						case "lederhosen":
							t += `${His} 背带随着${he}的动作和${his}大肚子一起晃动。`;
							break;
						case "a biyelgee costume":
							t += `${His}被撑紧的比耶勒格舞服随着${he}移动，显出${his}大肚腩的每一次晃动。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 大肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His}紧绷的迷你裙随着${he}的动作，将${his}大肚腩上的每一丝颤动都显露出来。`;
							break;
						case "a slutty maid outfit":
							t += `${His}的大肚子勉强被一件薄白衬衫遮住，衬衫随着每个动作欢快地晃动。`;
							break;
						case "a nice maid outfit":
							t += `当${he}移动时，可以看到${his}的女仆装内微微晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的大肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的大肚腩淫荡地晃动。`;
							break;
						case "a cheerleader outfit":
							t += `${His}的大肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
							break;
						case "a slave gown":
							t += `${His} 颤巍巍的大肚腩被 ${his} 的长袍轻轻拂过。`;
							break;
						case "nice business attire":
							t += `在 ${his} 夹克下可以看到 ${his} 大肚子的明显晃动。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和又大又晃的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `${His}的大肚腩部分被${his}的衬衫遮住，那肚腩随着每个动作欢快地晃动。`;
							break;
						case "a kimono":
							t += `每当${he}移动时，透过${his}的和服都能看到明显的晃动。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `每当${he}移动时，透过${his}的阿巴亚长袍都能看到明显的晃动。`;
							break;
						case "a klan robe":
							t += `每当${he}移动时，透过${his}的长袍都能看到明显的晃动。`;
							break;
						case "a burqa":
							t += `每当${he}移动时，都能透过${his}的布尔卡看到些许晃动。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 晃动的腹部完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `每当${he}移动时，都能透过${his}的衬衫看到些许晃动。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `每当${he}移动时，透过${his}背心都能看到轻微的晃动。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `每当${he}移动时，都能透过${his}的毛衣看到些许晃动。`;
							break;
						case "a gothic lolita dress":
							t += `每当${he}移动时，都能透过${his}的连衣裙看到些许晃动。`;
							break;
						case "a hanbok":
							t += `每当${he}移动时，都能透过${his}的韩服看到些许晃动。`;
							break;
						case "a one-piece swimsuit":
							t += `每当${he}移动时，都能透过${his}的泳衣看到些许晃动。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `每当 ${he} 移动时，透过 ${his} 的皮革服装都能看到轻微的晃动。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着 ${his} 又大又晃的肚子形状。`;
							break;
						case "a hijab and blouse":
							t += `当${he}移动时，常能看到${His}的大肚腩在${his}的裙子和衬衫下晃动。`;
							break;
						case "a halter top dress":
							t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}大肚腩的每一丝晃动都展露无遗。`;
							break;
						case "an evening dress":
							t += `${His}被撑紧的晚礼服随着${he}移动，显出${his}大肚腩的每一次晃动。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}的大肚腩上。`;
							break;
						case "a leotard":
							t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
							break;
						case "an apron":
							t += `随着${he}走动，${his}的围裙晃动着，一如${his}的大肚子在颤动。`;
							break;
						case "a bunny outfit":
							t += `${He} 穿着 ${his} 兔女郎装，十分惹眼。${His} 连体衣不仅收束着 ${his} 的大肚子，还把你的目光直接吸引到那里。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His} 的大肚腩被 ${his} 的丝绸背心柔和地勾勒出来。`;
							break;
						case "a maternity dress":
							t += `${His}宽松连衣裙被${his}大肚子撑得鼓起。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}的大胖肚子裸露在外。`;
							} else {
								t += `${slave.slaveName}肥大的肚子从${his}背带裤里挤了出来。`;
							}
							break;
						case "a courtesan dress":
							t += `${His}许多褶皱随着${his}的动作在薄布下晃动。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的窄身连体衣在${his}的大肚子周围鼓起，一部分正从两侧溢出来。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 赤裸硕大、晃动的肚腩吸引了你的目光。`;
					}
				} else if (slave.bellyPreg >= 5000 || (slave.bellyAccessory === "a medium empathy belly")) {
					switch (slave.clothes) {
						case "conservative clothing":
							t += `${His}紧身的衬衫凸显出${his}大肚子。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His} 的大肚子被 ${his} 的丝绸背心柔和地勾勒出来。`;
							break;
						case "a maternity dress":
							t += `${His}的宽松连衣裙被${his}的大肚子撑得鼓鼓的。`;
							break;
						case "chains":
							t += `${His} 大肚子从${his}紧身链条之间鼓出。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}的大肚子上。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}的大肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}的大肚子从${his}的绳索之间鼓出来。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的大肚子在${his}紧身乳胶衣下像个沙滩球；${his}鼓出的肚脐破坏了平滑感。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a mounty outfit":
						case "a confederate army uniform":
							t += `${His}的大肚子把${his}夹克的纽扣绷紧了。`;
							break;
						case "a long qipao":
							t += `${His}紧绷的旗袍随着${he}的动作，将${his}大肚子上的每一丝颤动都显露出来。`;
							break;
						case "battlearmor":
							t += `${His} 大肚子让${his}盔甲淫靡地晃动。`;
							break;
						case "Imperial Plate":
							t += `${His}肥胖的肚子使${his}的超重型盔甲在行动时微微晃动。`;
							break;
						case "a dirndl":
							t += `${His} 当 ${he} 移动时，连衣裙随着 ${his} 的大肚子一起晃动。`;
							break;
						case "lederhosen":
							t += `${His} 背带随着${he}的动作和${his}大肚子一起晃动。`;
							break;
						case "a biyelgee costume":
							t += `${His}被撑紧的比耶勒格舞服随着${he}移动，显出${his}大肚子的每一次晃动。`;
							break;
						case "a nice nurse outfit":
							t += `${His}的大肚子撑紧了${his}的护士服上衣，让${him}看起来更像产科病房的病人而不是护士。`;
							break;
						case "a mini dress":
							t += `${His}的大肚子紧绷着${his}的迷你裙。`;
							break;
						case "a slutty maid outfit":
							t += `${His} 的大肚子被一件薄白衬衫部分遮住。`;
							break;
						case "a nice maid outfit":
							t += `${His} 的大肚子撑紧了 ${his} 的女仆装；${his} 凸出的肚脐在 ${his} 的围裙下清晰可见。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的大肚子撑鼓了 ${his} 的长袍；看起来真是淫靡至极。`;
							break;
						case "clubslut netting":
							t += `${His} 的大肚子将${his}夜店荡妇网眼装撑得紧绷。`;
							break;
						case "a cheerleader outfit":
							t += `${His} 的大肚子被 ${his} 的啦啦队上衣部分遮住。`;
							break;
						case "a halter top dress":
							t += `${His}的大肚子撑满了${his}的挂脖连衣裙。`;
							break;
						case "an evening dress":
							t += `${His} 大肚子撑满了${his}晚礼服。`;
							break;
						case "a ball gown":
							t += `你的目光落在${his}大大的孕肚上，被${his}华丽的丝绸舞会礼服所吸引。`;
							break;
						case "a slave gown":
							t += `${His}的大肚子被${his}的长袍轻轻抚过。`;
							break;
						case "nice business attire":
							t += `${His}的大肚子把${his}夹克的纽扣绷紧了。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和硕大的孕肚让${him}看起来像个肚皮舞娘。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍为${his}肿胀的肚子留出了充足的空间。`;
							break;
						case "a huipil":
							t += `${His} 孕肚大得连罩衫都遮不到 ${his} 凸出的肚脐。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}的大肚子撑满了${his}紧身衣。`;
							if (slave.bellyAccessory !== "a medium empathy belly") {
								t += ` 你发誓你能看到${his}的婴儿在紧身材质下踢动。`;
							}
							break;
						case "a schoolgirl outfit":
							t += `${His} 的大肚子只被 ${his} 的衬衫部分遮住。`;
							break;
						case "a kimono":
							t += `${His} 的和服端庄地遮住了${his}的大肚子。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His}的大肚子把${his}长袍撑了起来。`;
							break;
						case "a klan robe":
							t += `${His}的大肚子把${his}长袍撑了起来。`;
							break;
						case "a burqa":
							t += `${His} 大肚子轻轻顶着${his}罩袍。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His}的大肚子完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 的大肚子把${his}衬衫撑得鼓了起来。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His} 大肚子撑起${his}背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 的大肚子把${his}毛衣撑得鼓了起来。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 的大肚子把${his}连衣裙撑得鼓了起来。`;
							break;
						case "a hanbok":
							t += `${His} 的大肚子把${his}韩服撑得鼓了起来。`;
							break;
						case "a one-piece swimsuit":
							t += `${His} 的大肚子把${his}泳衣撑得鼓了起来。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His} 大肚子把${his}皮装撑得极大的。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着${his}的大肚子。`;
							break;
						case "a hijab and blouse":
							t += `${He} 难以把${his}裙子拉过${his}的大肚子。`;
							break;
						case "a leotard":
							t += `${His}的大肚子撑紧了${his}体操服。`;
							if (slave.bellyAccessory !== "a medium empathy belly") {
								t += ` 你发誓你能看到${his}的婴儿在紧身材质下踢动。`;
							}
							break;
						case "a chattel habit":
							t += `${His}的大肚子把${his}前面的布条挤向${his}一侧。`;
							break;
						case "a bunny outfit":
							t += `${His}的大肚子撑紧了${his}的泰迪装；侧面的缝线已显出磨损迹象。`;
							break;
						case "a courtesan dress":
							t += `${His} 大肚子随着${his}的动作优雅地摇摆。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}窄小的紧身衣被${his}的大肚子撑得鼓胀；显然有什么东西对这个魔法${boy}为所欲为了。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 赤裸的孕肚吸引了你的目光。`;
					}
				} else if (slave.weight >= 95) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His} 套装专为便于使用${his}洞而设计。`;
							break;
						case "conservative clothing":
							t += `${His}紧绷的衬衫随着${he}的动作，将${his}肥肚腩上的每一丝颤动都显露出来。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His} 肥硕的肚子被 ${his} 的丝绸背心轻轻衬托着。`;
							break;
						case "a maternity dress":
							t += `${His}宽松连衣裙被${his}肥肚子撑得鼓起。`;
							break;
						case "chains":
							t += `${His}肥硕的肚子在${his}紧绷的锁链之间淫荡地晃动。`;
							break;
						case "a slutty qipao":
							t += `当${he}移动时，${his}旗袍的前部搭在${his}肥硕的肚子上，并随之晃动。`;
							break;
						case "uncomfortable straps":
							t += `${His}肥硕的肚子在${his}紧绷的带子之间淫荡地晃动。`;
							break;
						case "shibari ropes":
							t += `${His}肥硕的肚子在捆绑的绳索之间淫荡地晃动。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His} 肥硕的肚子在 ${his} 紧身乳胶衣下几乎毫无活动空间。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a mounty outfit":
						case "a confederate army uniform":
							t += `${his}紧绷夹克上的纽扣几乎挡不住${his}肥胖晃动的肚子。`;
							break;
						case "a long qipao":
							t += `${His}连衣裙勉强包裹住${his}肥胖而晃动的肚子。`;
							break;
						case "battlearmor":
							t += `${His} 的护甲几乎包不住 ${his} 肥胖、颤动的肚腩。`;
							break;
						case "Imperial Plate":
							t += `${His}肥胖的肚子使${his}的超重型盔甲在行动时微微晃动。`;
							break;
						case "a dirndl":
							t += `${His}连衣裙勉强包裹住${his}肥胖而晃动的肚子。`;
							break;
						case "lederhosen":
							t += `${His}的短裤和吊带勉强兜住${his}肥胖晃动的肚腩。`;
							break;
						case "a biyelgee costume":
							t += `${His}连衣裙勉强包裹住${his}肥胖而晃动的肚子。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 肥肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His}紧绷的迷你裙随着${he}的动作，将${his}肥肚腩上的每一丝颤动都显露出来。`;
							break;
						case "a slutty maid outfit":
							t += `${His}的肥肚子被一件薄白衬衫遮住了一部分，那衬衫随着每个动作欢快地晃动。`;
							break;
						case "a nice maid outfit":
							t += `当${he}移动时，可以看到${his}的女仆装内微微晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的肥肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的肥肚腩淫荡地晃动。`;
							break;
						case "a cheerleader outfit":
							t += `${His}的肥肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
							break;
						case "a halter top dress":
							t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}肥肚子的每一丝晃动都展露无遗。`;
							break;
						case "an evening dress":
							t += `${His}被撑紧的晚礼服随着${he}移动，显出${his}肥胖肚腩的每一次晃动。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}肥胖的肚腩上。`;
							break;
						case "a slave gown":
							t += `${His}肥胖松软的肚子被${his}长袍轻柔地抚过。`;
							break;
						case "nice business attire":
							t += `在${his}的夹克下可以看到${his}肥肚子的轻微晃动。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和肥胖晃动的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a toga":
							t += `${His}的托加长袍随着${his}胖乎乎的身体在里面移动而宽松地左右摇摆。`;
							break;
						case "a huipil":
							t += `${His} 轻薄的维皮尔衫遮不住 ${his} 丰满的身材，除非 ${he} 站着一动不动。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `${His}肥胖的肚腩被${his}的衬衫部分遮住，衬衫随着每一个动作欢快地晃动。`;
							break;
						case "a kimono":
							t += `${he}一动，就能透过${his}的和服看到轻微晃动。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${he}一动，就能透过${his}的阿巴亚长袍看到轻微晃动。`;
							break;
						case "a klan robe":
							t += `${His}的长袍遮住了${his}肥胖肚腩的晃动。`;
							break;
						case "a burqa":
							t += `${His} 布尔卡遮住了 ${his} 肥胖肚腩的晃动。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 肥胖的肚子随意晃动着。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 衬衫多少遮住了${his}肥肚子晃动的样子。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His} 的背心几乎遮不住${his}肥胖肚腩的晃动。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 毛衣多少遮住了${his}肥肚子晃动的样子。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 连衣裙多少遮掩了 ${his} 肥胖肚腩的晃动。`;
							break;
						case "a hanbok":
							t += `${His} 韩服多少遮掩了 ${his} 肥肚子的晃动。`;
							break;
						case "a one-piece swimsuit":
							t += `${His} 泳衣几乎遮不住${his}肥肚子晃动的样子。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His}的皮革服装在一定程度上遮住了${his}肥胖肚子的晃动。`;
							break;
						case "a burkini":
							t += `${His} 布基尼紧贴着 ${his} 肥胖肚腩的轮廓。`;
							break;
						case "a hijab and blouse":
							t += `${His}朴素的裙子和上衣因${his}肥大的肚子而鼓起。`;
							break;
						case "an apron":
							t += `${His} 围裙多少遮住了${his}晃动着的肥胖肚腩。`;
							break;
						case "a leotard":
							t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
							break;
						case "a chattel habit":
							t += `${His} 的肥肚子随着 ${he} 的动作，在垂于 ${his} 身前的那条布带周围晃动。`;
							break;
						case "a bunny outfit":
							t += `${He}穿着${his}兔女郎装，真是道风景。${his}肥硕肚子的前部被${his}泰迪熊挡住，但其余部分随着${his}每一个动作都淫荡地晃动着。`;
							break;
						case "a courtesan dress":
							t += `${His}的肚子在${his}连衣裙的薄布下颤动着。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的紧身连体衣勉强兜住${his}的肚腩。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 赤裸、晃动着的肥胖肚腩吸引了你的目光。`;
					}
				} else if (slave.bellyPreg >= 1500 || (slave.bellyAccessory === "a small empathy belly")) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His} 套装专为便于使用${his}洞而设计。`;
							break;
						case "conservative clothing":
							t += `${His} 的衬衫因${his}日渐隆起的肚子而鼓出。`;
							break;
						case "chains":
							t += `${His}日渐隆起的腹部在${his}紧绷的锁链间凸出。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}渐隆的腹部上。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}渐渐变大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}日益隆起的腹部从${his}的绳索间鼓出。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His} 日渐隆起的肚子在 ${his} 紧身乳胶衣下鼓起。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a mounty outfit":
						case "a confederate army uniform":
							t += `${His}渐大的肚子顶起${his}制服上衣。`;
							break;
						case "a long qipao":
							t += `${His} 渐大的腹部撑起了${his}连衣裙。`;
							break;
						case "battlearmor":
							t += `${His} 渐大的腹部撑起了${his}盔甲。`;
							break;
						case "Imperial Plate":
							t += `你能隐约看到${his}日渐隆起的腹部在${his}的超重型装甲下鼓起。`;
							break;
						case "a dirndl":
							t += `${His} 渐大的腹部撑起了${his}连衣裙。`;
							break;
						case "lederhosen":
							t += `${His}日渐隆起的肚子把${his}皮短裤撑得鼓起。`;
							break;
						case "a biyelgee costume":
							t += `${His} 渐大的腹部撑起了${his}连衣裙。`;
							break;
						case "a nice nurse outfit":
							t += `${His}渐渐隆起的肚子透过${his}手术服上衣清晰可见。`;
							break;
						case "a mini dress":
							t += `${His} 日渐隆起的肚子撑得 ${his} 紧身迷你裙鼓起。`;
							break;
						case "a slutty maid outfit":
							t += `${His} 日渐隆起的肚子撑得 ${his} 薄白衬衫鼓起。`;
							break;
						case "a nice maid outfit":
							t += `${His}日渐隆起的腹部被${his}的女仆装遮住。`;
							break;
						case "a penitent nuns habit":
							t += `${His}日渐隆起的肚子把${his}修女服撑得鼓起。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}渐渐隆起的肚子被${his}丝质背心温柔地衬托着。`;
							break;
						case "a maternity dress":
							t += `${His} 的宽松连衣裙遮住了${his}日渐隆起的肚子。`;
							break;
						case "clubslut netting":
							t += `${His}日渐隆起的腹部撑满了${his}夜店骚货网眼衣。`;
							break;
						case "a cheerleader outfit":
							t += `${His} 渐大的肚子从 ${his} 啦啦队上衣下露了出来。`;
							break;
						case "a halter top dress":
							t += `${His} 日渐隆起的肚子撑得 ${his} 吊带连衣裙鼓起。`;
							break;
						case "an evening dress":
							t += `${His}渐大的肚子顶起${his}晚礼服。`;
							break;
						case "a ball gown":
							t += `你的目光落在${his}日渐隆起的孕肚上，被${his}华丽的丝绸舞会礼服所吸引。`;
							break;
						case "a slave gown":
							t += `${His}日渐隆起的腹部被${his}的长裙轻柔地摩挲着。`;
							break;
						case "nice business attire":
							t += `${His}渐大的肚子顶起${his}西装外套。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和日渐隆起的孕肚让${him}看起来像个肚皮舞娘。`;
							break;
						case "a toga":
							t += `${His}的托加袍非常宽松，几乎看不出${his}渐大的肚子。`;
							break;
						case "a huipil":
							t += `${His}渐大的肚子可从${his}的罩衫两侧看到。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}日渐隆起的肚子撑满了${his}连体衣。`;
							break;
						case "a schoolgirl outfit":
							t += `${His}日渐隆起的腹部从${his}的衬衫下摆露出一角。`;
							break;
						case "a kimono":
							t += `${His} 的和服端庄地遮住了${his}日渐隆起的肚子。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His}渐大的肚子轻轻撑起${his}阿巴亚长袍。`;
							break;
						case "a burqa":
							t += `${His}布尔卡遮住${his}日渐隆起的肚子。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His}日渐隆起的肚子完全裸露在外。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His}衬衫遮住了${his}日渐隆起的肚子。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His} 的背心遮住了 ${his} 日渐隆起的肚子。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His}毛衣遮住了${his}日渐隆起的小腹。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 连衣裙遮住了${his}渐大的腹部。`;
							break;
						case "a hanbok":
							t += `${His}韩服遮住了${his}日渐隆起的肚子。`;
							break;
						case "a one-piece swimsuit":
							t += `${His}泳装遮住了${his}日渐隆起的小腹。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His} 的皮装遮住了${his}日渐隆起的肚子。`;
							break;
						case "a klan robe":
							t += `${His}长袍遮住了${his}日渐隆起的肚子。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼端庄地遮盖着${his}日渐隆起的肚子。`;
							break;
						case "a hijab and blouse":
							t += `${His}日渐隆起的腹部轻轻顶在${his}朴素的衣物上。`;
							break;
						case "a leotard":
							t += `${His}日渐隆起的肚子撑满了${his}紧身连体衣。`;
							break;
						case "a chattel habit":
							t += `${His}渐大的肚子在${his}前方的布条下显露出来。`;
							break;
						case "a bunny outfit":
							t += `${His}日渐隆起的肚子撑满了${his}连体内衣。`;
							break;
						case "a courtesan dress":
							t += `${His} 几乎看不出的孕肚撑起了${his}连衣裙。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的窄身连体衣紧紧贴着${his}日渐隆起的肚子；是不是有什么东西对这只魔法${boy}为所欲为了？`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 几乎看不出的孕肚吸引了你的目光。`;
					}
				} else {
					if (slave.weight >= 30) {
						t += `当${he}动起来时，可以看到${his}圆胖的肚子上有轻微的晃动。`;
					}
				}
			} else { /* implant descriptions */
				if (slave.bellyImplant >= 32000) {
					switch (slave.clothes) {
						// case "an extreme corset": //FIXME: Corsets are not clothes
						// 	t += `${His}束身衣勉强裹住${his}庞大的肚子。`;
						// 	break;
						case "chains":
							t += `${His}巨大的肚子在${his}紧绷的锁链之间鼓起。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}极其巨大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的肚子从${his}绳索之间鼓出来。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}巨大的肚子让${him}在紧身乳胶衣下看起来像个巨大的气球；${his}凸出的肚脐打破了平滑感。`;
							break;
						case "a nice nurse outfit":
							t += `${He}已经决定要当产科病房了，从${he}挺着的那只巨腹来看。`;
							break;
						case "a maternity dress":
							t += `${His}的紧身连衣裙被${his}巨大的腹部撑得紧绷。`;
							break;
						case "a nice maid outfit":
							t += `${His}巨大的肚子仅被一条围裙遮住。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 巨大的肚子撑紧了 ${his} 的修女服；看上去简直罪孽深重。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}引人注目的丝绸舞会礼服吸引到${his}巨大的肚子上。`;
							break;
						case "harem gauze":
							t += `${His} 丝绸服装和巨大的肚子让 ${him} 看起来像个肚皮舞者。`;
							break;
						case "a comfortable bodysuit":
							t += `${His} 巨大的肚子淫靡地撑满了 ${his} 紧身衣。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的飞艇正摇摇晃晃地经过。`;
							break;
						case "a monokini":
							t += `${His} 的连体泳衣仅遮住 ${his} 巨大肚子的下四分之一。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 植入物填充的腹部一半暴露在外。`;
							} else {
								t += `${slave.slaveName}背带裤的前襟几乎遮不住${his}那塞满植入物的巨大孕肚的一半。`;
							}
							break;
						case "an apron":
							t += `${His}围裙只遮住了${his}巨大肚子的极小一部分。`;
							break;
						case "a cybersuit":
							t += `${His} 巨大的肚子淫靡地撑紧了 ${his} 紧身衣。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His} 赛博紧身衣被 ${his} 庞大的肚子淫荡地撑开。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His} 巨大的肚子把 ${his} 阿巴亚长袍顶得鼓出。`;
							break;
						case "a klan robe":
							t += `${His} 巨大的肚子撑起了${his}长袍。`;
							break;
						case "a burqa":
							t += `${His} 巨大的肚子把 ${his} 布卡罩袍顶得鼓出。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 巨大的腹部完全裸露着。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 巨大的肚子撑起了${his}衬衫。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His} 巨大的肚子撑出了 ${his} 背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 巨大的肚子撑起了${his}毛衣。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 巨大的肚子把 ${his} 连衣裙顶得鼓出。`;
							break;
						case "a hanbok":
							t += `${His} 巨大的肚子撑起了${his}韩服。`;
							break;
						case "a one-piece swimsuit":
							t += `${His} 巨大的肚子撑起了${his}泳装。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His} 巨大的肚子把 ${his} 皮装撑得紧绷。`;
							break;
						case "a burkini":
							t += `${His}布基尼紧贴着${his}巨大的肚子。`;
							break;
						case "a hijab and blouse":
							t += `${His} 巨大的肚子撑紧了 ${his} 朴素衣服的布料。`;
							break;
						case "a leotard":
							t += `${His} 巨大的肚子淫靡地撑紧了 ${his} 连体衣。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍可怜巴巴地垂在${his}巨大肚子的两侧。`;
							break;
						case "a huipil":
							t += `${His} 紧绷的腹部如此巨大，惠皮尔衫几乎遮不住多少。`;
							break;
						case "a courtesan dress":
							t += `${His} 巨大的肚子淫靡地撑紧了 ${his} 连衣裙。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}紧身连体衣淫荡地紧裹着${his}巨大的肚子。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}裸露的巨大肚子吸引了你的目光。`;
					}
				} else if (slave.bellyImplant >= 16000) {
					switch (slave.clothes) {
						// case "an extreme corset": // FIXME: Corsets are not clothes
						// 	t += `${His}束身衣难以包裹${his}巨大的肚子。`;
						// 	break;
						case "chains":
							t += `${His}巨大的肚子从${his}紧绷的锁链之间鼓出来。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}庞大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的肚子从${his}的绳索之间鼓出来。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的巨大肚子让${him}在紧身乳胶衣下看起来像个气球；${his}凸出的肚脐打破了平滑感。`;
							break;
						case "a nice nurse outfit":
							t += `${His}巨大的肚子让${him}看起来更像产科病房的病人，而不是护士。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}巨大的肚子被${his}丝质背心温柔地衬托着。`;
							break;
						case "a maternity dress":
							t += `${His}的宽松连衣裙被${his}的巨型肚子完全撑满。`;
							break;
						case "a nice maid outfit":
							t += `${His}的女仆装难以包住${his}的巨腹；${his}凸出的肚脐在${his}围裙下清晰可见。`;
							break;
						case "a penitent nuns habit":
							t += `${His}巨大的肚子塞满了${his}修女服，看起来简直罪孽深重。`;
							break;
						case "a halter top dress":
							t += `${His} 巨大的肚子塞满了 ${his} 的挂脖连衣裙，裙子几乎包不住它。`;
							break;
						case "an evening dress":
							t += `${His}巨大的肚子填满了${his}的晚礼服，礼服几乎难以容纳。`;
							break;
						case "a ball gown":
							t += `你的目光落在${his}巨大的肚子上，被${his}费力包裹的华丽丝绸舞会礼服所吸引。`;
							break;
						case "harem gauze":
							t += `${His} 丝绸服装和庞大的肚子让 ${him} 看起来像个肚皮舞者。`;
							break;
						case "a comfortable bodysuit":
							t += `${His} 巨大的肚子淫靡地填满了${his}紧身衣。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的自行车正摇摇晃晃地经过。`;
							break;
						case "a monokini":
							t += `${His}连体泳衣只遮住${his}巨大肚子的下半部分。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 植入物填充的腹部大部分暴露在外。`;
							} else {
								t += `${slave.slaveName}的背带裤被${his}塞满植入物的巨大肚子绷得紧紧的。`;
							}
							break;
						case "an apron":
							t += `${His}围裙勉强遮住${his}巨大肚子的大部分。`;
							break;
						case "a cybersuit":
							t += `${His} 巨大的肚子淫靡地撑紧了${his}紧身衣。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His} 赛博紧身衣被 ${his} 巨型肚子淫荡地撑开。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His} 巨大的腹部塞满了${his}长袍。`;
							break;
						case "a burqa":
							t += `${His} 巨大的肚子撑起了${his}罩袍。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 巨大的腹部完全裸露着。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 巨大的肚子撑起了${his}衬衫。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His} 巨大的肚子撑出了 ${his} 背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 巨大的肚子撑起了${his}毛衣。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 巨大的肚子撑起了${his}连衣裙。`;
							break;
						case "a hanbok":
							t += `${His} 巨大的肚子撑起了${his}韩服。`;
							break;
						case "a one-piece swimsuit":
							t += `${His}的巨腹把${his}泳装撑得鼓出来。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His} 巨大的肚子把 ${his} 皮装撑得紧绷。`;
							break;
						case "a burkini":
							t += `${His}布基尼紧贴着${his}巨大的肚子。`;
							break;
						case "a hijab and blouse":
							t += `${His}巨大的肚子把${his}端庄的衣裳撑得紧绷。`;
							break;
						case "a leotard":
							t += `${His} 巨大的肚子淫靡地撑紧了${his}连体衣。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍垂在${his}巨大肚子的两侧。`;
							break;
						case "a huipil":
							t += `${His}的肚子巨大无比，绣花罩衫勉强只盖到${his}凸出肚脐的一半。`;
							break;
						case "a courtesan dress":
							t += `${His} 巨大的肚子淫靡地填满了${his}连衣裙。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}紧身连体衣淫荡地紧裹着${his}巨型肚子。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}裸露的硕大肚子吸引了你的目光。`;
					}
				} else if (slave.weight > 190) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His}庞大的肚腩在紧身衣下光滑诱人。`;
							break;
						case "conservative clothing":
							t += `${His} 保守的衣物根本遮不住${his}硕大而晃动的肚子。`;
							break;
						case "chains":
							t += `${His} 巨大的肚子在 ${his} 紧绷的锁链周围淫荡地晃动。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}巨大的肚腩上。`;
							break;
						case "uncomfortable straps":
							t += `${His} 巨大的肚子在 ${his} 紧绷的绑带周围淫荡地晃动。`;
							break;
						case "shibari ropes":
							t += `${His} 巨大的肚子在 ${his} 紧绷的绳索周围淫荡地晃动。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}巨大的肚子在${his}紧绷的乳胶衣下宛如一个大沙滩球。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 硕大肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His}快要撑破的迷你裙随着${he}的动作，将${his}巨大的肚腩上的每一丝颤动都显露出来。`;
							break;
						case "a monokini":
							t += `${His}巨大的肚子从${his}连体泳衣的前襟溢出来。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}的巨大乳房将${his}的工装裤撑得如此之开，以至于${his}巨大的肥胖腹部大部分暴露在外。`;
							} else {
								t += `${slave.slaveName}极其肥胖的肚子从${his}背带裤两侧溢出来。`;
							}
							break;
						case "an apron":
							t += `${His} 围裙搁在${his}巨大的肚腩上，${he}移动时肚腩随之晃动。`;
							break;
						case "a cybersuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His}的赛博紧身衣被${his}巨大而晃动的肚腩淫靡地撑开，随着${he}移动而颤抖。`;
							break;
						case "a nice maid outfit":
							t += `当${he}移动时，${his}紧绷的女仆装里几乎看不到任何晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的硕大肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he}一动，${His}的夜店骚货网眼衫便随着${his}巨大的肚腩淫荡地晃动。时不时又有一处绷断，让一圈肥肉弹了出来；看着颇为有趣。`;
							break;
						case "a cheerleader outfit":
							t += `${His}巨大的肚子随着${his}的每个动作自顾自地欢快晃动。`;
							break;
						case "a slave gown":
							t += `${His}庞大晃动的肚腩被${his}的长袍轻轻摩挲着。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和硕大而晃动的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的胖妞颤巍巍地走过，穿着${his}不合身的衣服，正是容易被欺负的对象。`;
							break;
						case "a kimono":
							t += `${His}巨大的肚子每动一下都快要从${his}的和服里蹦出来。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His}巨大的肚子在${his}塞得满满的阿巴亚长袍里已没有活动的余地。`;
							break;
						case "a klan robe":
							t += `${His}巨大的肚子在${his}塞得满满的长袍里已没有活动的余地。`;
							break;
						case "a burqa":
							t += `${His}巨大的肚子在${his}塞得满满的布卡里已没有活动的余地。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 巨大的腹部完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His}巨大的肚子在${his}衬衫下晃动。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His}巨大的肚子在${his}背心下晃动。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His}巨大的肚子在${his}毛衣下晃动。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 巨大的肚子在${his}的连衣裙下晃动。`;
							break;
						case "a hanbok":
							t += `${His} 巨大的肚子在${his}的韩服下晃动。`;
							break;
						case "a one-piece swimsuit":
							t += `${His}巨大的肚子在${his}泳衣下晃动。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His}巨大的肚子在${his}皮装下晃动。`;
							break;
						case "a burkini":
							t += `${His}的布基尼紧贴着${his}巨大肚腩上的层层褶皱。`;
							break;
						case "a hijab and blouse":
							t += `${His}巨大的肚子从${his}裙子的上缘溢出来。`;
							break;
						case "a halter top dress":
							t += `${His}紧绷的挂脖连衣裙随着${he}的动作，将${his}巨大肚腹的每一丝晃动都显露出来。每一个细微动作都可能撑破${his}的缝线，让那团柔软的肉彻底暴露在外。`;
							break;
						case "an evening dress":
							t += `${His} 紧绷的晚礼服在${he} 移动时显露出${his} 巨大肚腹的每一丝晃动。每一个细微动作都仿佛要撑破${his} 的缝线，让那团柔软的肉解放出来。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}巨大的肚子吸引，而${his}那身华丽的丝绸舞会礼服更衬得它格外显眼。每一点轻微动作都可能让它弹出来，晃动着完全暴露在所有人眼前。`;
							break;
						case "a leotard":
							t += `${his}紧身衣的紧绷面料随着${he}的动作，显现出${his}巨大肚腹的每一丝晃动。${his}身体两侧有一对小小的凸起，那是它们从紧身衣裂开的接缝中挤出来的。`;
							break;
						case "a bunny outfit":
							t += `${He}穿着${his}兔女郎装，真是一道引人注目的风景。${his}巨大肚子的前部被${his}不堪重负的泰迪内衣固定住，但其余部分则随着${his}的每一个动作淫荡地晃动着。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}庞大的肚腩被${his}的丝质背心轻轻勾勒出轮廓。`;
							break;
						case "a maternity dress":
							t += `${His} 原本宽松的连衣裙被 ${his} 巨大的肚子撑得鼓起。`;
							break;
						case "a courtesan dress":
							t += `${His}巨大的肚子随着${he}移动在薄布下晃动。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的窄身连体衣被${his}的巨腹撑得鼓起，大部分都从两侧溢出。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}赤裸晃动的硕大肚子吸引了你的目光。`;
					}
				} else if (slave.bellyImplant >= 8000) {
					switch (slave.clothes) {
						case "conservative clothing":
							t += `${His}紧身的衬衫凸显出${his}巨大的肚子。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}巨大的肚子被${his}丝质背心温柔地衬托着。`;
							break;
						case "a maternity dress":
							t += `${His}的宽松连衣裙被${his}的巨腹完全撑满。`;
							break;
						case "chains":
							t += `${His}巨大的腹部在${his}紧绷的锁链间凸出。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}巨大的肚子上。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}硕大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的腹部从${his}的绳索间鼓出。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的巨大肚子在${his}的紧身乳胶衣下看起来像个大沙滩球；${his}凸出的肚脐打破了平滑感。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
							t += `${His} 巨大的肚子几乎要把 ${his} 上衣的纽扣撑爆。`;
							break;
						case "a confederate army uniform":
							t += `${His}巨大的肚子几乎要把${his}军装外套的纽扣撑掉。`;
							break;
						case "a long qipao":
							t += `${his}旗袍的前襟搭在${his}巨大的肚子上。`;
							break;
						case "battlearmor":
							t += `${His}紧身的盔甲凸显出${his}巨大的腹部。`;
							break;
						case "Imperial Plate":
							t += `${His}巨大的肚子从${his}超重型装甲的前方鼓出。`;
							break;
						case "a mounty outfit":
							t += `${His} 巨大的肚子几乎要把 ${his} 制服的纽扣撑爆。`;
							break;
						case "a dirndl":
							t += `${His}的宽松连衣裙被${his}的巨腹完全撑满。`;
							break;
						case "lederhosen":
							t += `${His} 巨大的肚子几乎要把 ${his} 短裤的纽扣撑爆。`;
							break;
						case "a biyelgee costume":
							t += `${His}的宽松连衣裙被${his}的巨腹完全撑满。`;
							break;
						case "a nice nurse outfit":
							t += `${His}的巨大肚子撑紧了${his}的护士服上衣，让${him}看起来更像产科病房的病人而不是护士。`;
							break;
						case "a mini dress":
							t += `${His}的巨腹几乎要把${his}的超短连衣裙撑破。`;
							break;
						case "a slutty maid outfit":
							t += `${His} 巨大的肚子被一件薄白衬衫部分遮住。`;
							break;
						case "a nice maid outfit":
							t += `${His} 的巨大肚子几乎要把 ${his} 的女仆装撑裂；${his} 凸出的肚脐在 ${his} 的围裙下若隐若现。`;
							break;
						case "a penitent nuns habit":
							t += `${His}巨大的肚子把${his}修女服撑得鼓起，看起来简直罪孽深重。`;
							break;
						case "clubslut netting":
							t += `${His}的巨腹几乎要把${his}的夜店荡妇网眼装撕破。`;
							break;
						case "a cheerleader outfit":
							t += `${His} 巨大的肚子被 ${his} 啦啦队上衣部分遮住。`;
							break;
						case "a halter top dress":
							t += `${His} 巨大的肚子撑满了 ${his} 的挂脖连衣裙，接缝绷紧，几乎包不住它。`;
							break;
						case "an evening dress":
							t += `${His}巨大的肚子撑满了${his}的晚礼服，接缝紧绷着快要包不住。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}硕大的肚子上。`;
							break;
						case "a slave gown":
							t += `${His}巨大的腹部被${his}的长裙轻柔地摩挲着。`;
							break;
						case "nice business attire":
							t += `${His} 巨大的肚子几乎要把 ${his} 夹克的纽扣撑爆。`;
							break;
						case "harem gauze":
							t += `${His} 丝绸服装和硕大的肚子让 ${him} 看起来像个肚皮舞者。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}的巨腹淫靡地塞满${his}紧身衣。`;
							break;
						case "a schoolgirl outfit":
							t += `${His}巨大的肚子只被${his}衬衫遮住了一部分。`;
							break;
						case "a monokini":
							t += `${His} 连体泳衣仅遮住 ${his} 巨大肚子的下四分之三。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}的巨乳将${his}的工装裤撑得如此之开，以至于${his}巨大的隆起腹部几乎完全暴露出来。`;
							} else {
								t += `${slave.slaveName}极度鼓胀的腹部把${his}背带裤的布料撑得紧绷。`;
							}
							break;
						case "a cybersuit":
							t += `${His}的巨腹淫靡地撑紧${his}紧身衣。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His} 赛博紧身衣被 ${his} 硕大的肚子淫荡地撑开。`;
							break;
						case "a kimono":
							t += `${His}的和服端庄地遮住${his}巨腹的两侧。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His}巨大的肚子把${his}阿巴亚长袍撑得鼓起。`;
							break;
						case "a klan robe":
							t += `${His} 巨大的腹部撑起了 ${his} 长袍。`;
							break;
						case "a burqa":
							t += `${His} 巨大的腹部撑起了 ${his} 罩袍。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His}巨大的肚子完全裸露在外。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His}的巨腹淫靡地撑紧${his}衬衫。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His}巨大的腹部淫靡地撑开${his}的背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His}的巨腹淫靡地撑紧${his}毛衣。`;
							break;
						case "a gothic lolita dress":
							t += `${His}的巨腹淫靡地撑紧${his}连衣裙。`;
							break;
						case "a hanbok":
							t += `${His}的巨腹淫靡地撑紧${his}韩服。`;
							break;
						case "a one-piece swimsuit":
							t += `${His}的巨腹淫靡地撑紧${his}泳装。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His}巨大的腹部淫靡地撑开${his}的皮装。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着${his}的巨大肚子。`;
							break;
						case "a hijab and blouse":
							t += `${His} 端庄的衣物难以遮住 ${his} 巨大的肚子。`;
							break;
						case "a leotard":
							t += `${His}的巨腹淫靡地撑紧${his}连体衣。`;
							break;
						case "an apron":
							t += `${His}的围裙被${his}巨大的肚子撑满。`;
							break;
						case "a chattel habit":
							t += `${His}巨大的肚子把${his}前方的布条挤到了${his}一侧。`;
							break;
						case "a bunny outfit":
							t += `${His}的巨腹几乎要把${his}的泰迪熊撑破，侧面的缝线已经裂开。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍为${his}肿胀的肚子留出了充足的空间。`;
							break;
						case "a huipil":
							t += `${His}的肚子太大，衣裙甚至连${his}凸出的肚脐都够不到。`;
							break;
						case "a courtesan dress":
							t += `${His}巨大的肚子在${he}移动时几乎要撑破${his}束腰的骨架。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}紧身连体衣淫荡地紧裹着${his}硕大的肚子。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}裸露的大肚子吸引了你的目光。`;
					}
				} else if (slave.weight > 160) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His}硕大的肚子在紧身衣下光滑诱人。`;
							break;
						case "conservative clothing":
							t += `${His} 保守的衣物根本遮不住${his}巨大而晃动的肚子。`;
							break;
						case "chains":
							t += `${His}巨大的肚子在${his}紧绷的锁链周围淫荡地晃动着。`;
							break;
						case "a slutty qipao":
							t += `${his} 旗袍的前襟搭在${his}巨大的肚腩上。`;
							break;
						case "a long qipao":
							t += `${his} 旗袍的前襟搭在${his}巨大的肚腩上。`;
							break;
						case "battlearmor":
							t += `${His}紧身的盔甲凸显出${his}巨大的肚腩。`;
							break;
						case "Imperial Plate":
							t += `${His}巨大的肚子从${his}的超重型盔甲前方鼓出。`;
							break;
						case "a mounty outfit":
							t += `${His} 巨大的肚子几乎要把 ${his} 上衣的纽扣撑爆。`;
							break;
						case "a dirndl":
							t += `${His}的宽松连衣裙被${his}的巨大肚腩完全撑满。`;
							break;
						case "lederhosen":
							t += `${His} 巨大的肚子几乎要把 ${his} 短裤上的纽扣撑爆。`;
							break;
						case "a biyelgee costume":
							t += `${His}的宽松连衣裙被${his}的巨大肚腩完全撑满。`;
							break;
						case "uncomfortable straps":
							t += `${His}巨大的肚子在${his}紧绷的带子周围淫荡地晃动着。`;
							break;
						case "shibari ropes":
							t += `${His}巨大的肚子在${his}紧绷的绳子周围淫荡地晃动着。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}硕大的肚子在${his}紧身乳胶衣下活像个沙滩球。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a confederate army uniform":
							t += `每当${his}那巨大的肚子晃动，${his}紧绷外套上的纽扣都随时可能崩飞。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 巨大肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His} 紧绷的迷你裙随着 ${he} 的动作展现出 ${his} 巨大肚腩的每一次晃动。`;
							break;
						case "a monokini":
							t += `${His} 连体泳衣勉强兜住 ${his} 巨大的肚子。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}极度肥胖的肚子裸露在外。`;
							} else {
								t += `${slave.slaveName}极其肥胖的腹部从${his}背带裤的两侧鼓出来。`;
							}
							break;
						case "an apron":
							t += `${His} 的围裙完全遮不住 ${his} 巨大肚腩的晃动，尤其当 ${he} 移动时。`;
							break;
						case "a cybersuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His}的赛博紧身衣被${his}巨大的肚子淫荡地撑开，随着${he}的动作颤动着。`;
							break;
						case "a nice maid outfit":
							t += `随着${he}的动作，可以看到${his}的女仆裙里有明显的晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的巨大肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的巨大肚腩淫荡地晃动。`;
							break;
						case "a cheerleader outfit":
							t += `${His}的巨大肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
							break;
						case "a slave gown":
							t += `${His}肥硕松软的肚子被${his}长袍轻柔地抚过。`;
							break;
						case "nice business attire":
							t += `${His}巨大的肚子在${his}紧绷的夹克下毫无活动空间。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和巨大而晃动的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `学校的胖子颤巍巍地走过，穿着${his}不合身的衣服，正是容易被欺负的对象。`;
							break;
						case "a kimono":
							t += `每当 ${he} 移动时，透过 ${his} 的和服都能看到大量晃动。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `每当 ${he} 移动时，透过 ${his} 的阿拉伯长袍都能看到大量晃动。`;
							break;
						case "a klan robe":
							t += `每当${he}走动时，透过${his}长袍可以看到些许晃动。`;
							break;
						case "a burqa":
							t += `${he}一动，就能透过${his}的布卡看到些许晃动。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 晃动的腹部完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `每当${he}走动时，透过${his}衬衫可以看到些许晃动。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `当${he}动起来时，透过${his}的背心可以看到些许晃动。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `每当${he}走动时，透过${his}毛衣可以看到些许晃动。`;
							break;
						case "a gothic lolita dress":
							t += `${he}一动，就能透过${his}的连衣裙看到些许晃动。`;
							break;
						case "a hanbok":
							t += `${he}一动，就能透过${his}的韩服看到些许晃动。`;
							break;
						case "a one-piece swimsuit":
							t += `每当${he}走动时，透过${his}泳衣可以看到些许晃动。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `当${he}动起来时，透过${his}的皮衣可以看到些许晃动。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着 ${his} 巨大颤动的肚腩的褶皱和层层赘肉。`;
							break;
						case "a hijab and blouse":
							t += `每当${he}移动时，都能看到${His}巨大的肚腹在${his}裙子和衬衫下晃动着。`;
							break;
						case "a halter top dress":
							t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}巨大肚子的每一丝晃动都展露无遗。`;
							break;
						case "an evening dress":
							t += `${His}被撑紧的晚礼服随着${he}移动，显出${his}巨大肚腩的每一次晃动。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}巨大的肚腩上。`;
							break;
						case "a leotard":
							t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
							break;
						case "a chattel habit":
							t += `随着 ${he} 移动，${His} 巨大的肚子在垂于 ${his} 身前的布条周围晃动着。`;
							break;
						case "a bunny outfit":
							t += `${He}是穿着${his}兔装的一道风景。${His}的泰迪熊不仅遮住了${his}巨大的肚子，还把你的目光引向那里，尽管它随着${his}的每一个动作而晃动。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His}硕大的肚子被${his}丝质背心温柔地衬托着。`;
							break;
						case "a maternity dress":
							t += `${His}宽松连衣裙被${his}巨型肚子撑得鼓起。`;
							break;
						case "a courtesan dress":
							t += `${His}的许多厚褶皱随着${his}的动作在薄布下晃动。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的紧身连体衣被${his}的巨大肚腹撑得鼓起，还有相当一部分从两侧溢出来。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 巨大、赤裸、晃动的肚腩吸引了你的目光。`;
					}
				} else if (slave.weight > 130) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His} 的大肚腩被紧身乳胶完美地抚平。`;
							break;
						case "conservative clothing":
							t += `${His}保守的衣着根本无法让${his}那巨大而晃动的肚腩安静下来。`;
							break;
						case "chains":
							t += `${His}的大肚子在${his}紧绷的锁链间淫荡地晃动。`;
							break;
						case "a huipil":
							t += `${His}的刺绣罩衫随着${his}的大肚子一起晃动。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}的大肚子上。`;
							break;
						case "uncomfortable straps":
							t += `${His}的大肚子在${his}紧绷的绑带间淫荡地晃动。`;
							break;
						case "shibari ropes":
							t += `${His}的大肚子在${his}紧绷的绳带间淫荡地晃动。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的大肚子在${his}紧身乳胶衣下毫无活动空间。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a confederate army uniform":
							t += `${his}紧绷夹克上的纽扣勉强挡不住${his}硕大晃动的肚子。`;
							break;
						case "a long qipao":
							t += `${His}紧绷的旗袍随着${he}的动作，将${his}大肚腩上的每一丝颤动都显露出来。`;
							break;
						case "battlearmor":
							t += `${His}紧绷的盔甲随着${he}的动作，将${his}大肚腩上的每一丝颤动都显露出来。`;
							break;
						case "Imperial Plate":
							t += `${His} 超重型盔甲还不够厚重，遮不住 ${his} 大肚腩的晃动。`;
							break;
						case "a mounty outfit":
							t += `${his}紧绷夹克上的纽扣勉强挡不住${his}硕大晃动的肚子。`;
							break;
						case "a dirndl":
							t += `${His} 撑紧的阿尔卑斯连衣裙随着 ${he} 的动作展现出 ${his} 大肚腩的每一次晃动。`;
							break;
						case "lederhosen":
							t += `${his}紧绷短裤上的纽扣勉强挡不住${his}硕大晃动的肚子。`;
							break;
						case "a biyelgee costume":
							t += `${His} 撑紧的服装随着 ${he} 的动作展现出 ${his} 大肚腩的每一次晃动。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 大肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His}紧绷的迷你裙随着${he}的动作，将${his}大肚腩上的每一丝颤动都显露出来。`;
							break;
						case "a monokini":
							t += `${His} 的大肚腩撑开了 ${his} 连体泳衣的面料。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}的大胖肚子裸露在外。`;
							} else {
								t += `${slave.slaveName}肥大的肚子从${his}背带裤里挤了出来。`;
							}
							break;
						case "an apron":
							t += `随着${he}走动，${his}的围裙晃动着，一如${his}的大肚子在颤动。`;
							break;
						case "a cybersuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His} 的赛博紧身衣被 ${his} 的大肚子淫荡地撑开，随着 ${he} 的动作颤巍巍地晃动着。`;
							break;
						case "a slutty maid outfit":
							t += `${His}的大肚子勉强被一件薄白衬衫遮住，衬衫随着每个动作欢快地晃动。`;
							break;
						case "a nice maid outfit":
							t += `当${he}移动时，可以看到${his}的女仆装内微微晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的大肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的大肚腩淫荡地晃动。`;
							break;
						case "a cheerleader outfit":
							t += `${His}的大肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
							break;
						case "a slave gown":
							t += `${His} 颤巍巍的大肚腩被 ${his} 的长袍轻轻拂过。`;
							break;
						case "nice business attire":
							t += `在 ${his} 夹克下可以看到 ${his} 大肚子的明显晃动。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和又大又晃的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `${His}的大肚腩部分被${his}的衬衫遮住，那肚腩随着每个动作欢快地晃动。`;
							break;
						case "a kimono":
							t += `每当${he}移动时，透过${his}的和服都能看到明显的晃动。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `每当${he}移动时，透过${his}的阿巴亚长袍都能看到明显的晃动。`;
							break;
						case "a klan robe":
							t += `每当${he}移动时，都能透过${his}的长袍看到些许晃动。`;
							break;
						case "a burqa":
							t += `每当${he}移动时，都能透过${his}的布尔卡看到些许晃动。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 晃动的腹部完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `每当${he}移动时，都能透过${his}的衬衫看到些许晃动。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `每当${he}移动时，透过${his}背心都能看到轻微的晃动。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `每当${he}移动时，都能透过${his}的毛衣看到些许晃动。`;
							break;
						case "a gothic lolita dress":
							t += `每当${he}移动时，都能透过${his}的连衣裙看到些许晃动。`;
							break;
						case "a hanbok":
							t += `每当${he}移动时，都能透过${his}的韩服看到些许晃动。`;
							break;
						case "a one-piece swimsuit":
							t += `每当${he}移动时，都能透过${his}的泳衣看到些许晃动。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `每当 ${he} 移动时，透过 ${his} 的皮革服装都能看到轻微的晃动。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着 ${his} 又大又晃的肚子形状。`;
							break;
						case "a hijab and blouse":
							t += `当${he}移动时，常能看到${His}的大肚腩在${his}的裙子和衬衫下晃动。`;
							break;
						case "a halter top dress":
							t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}大肚腩的每一丝晃动都展露无遗。`;
							break;
						case "an evening dress":
							t += `${His}被撑紧的晚礼服随着${he}移动，显出${his}大肚腩的每一次晃动。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}的大肚腩上。`;
							break;
						case "a leotard":
							t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
							break;
						case "a bunny outfit":
							t += `${He} 穿着 ${his} 兔女郎装，十分惹眼。${His} 连体衣不仅收束着 ${his} 的大肚子，还把你的目光直接吸引到那里。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His} 的大肚腩被 ${his} 的丝绸背心柔和地勾勒出来。`;
							break;
						case "a maternity dress":
							t += `${His}宽松连衣裙被${his}大肚子撑得鼓起。`;
							break;
						case "a courtesan dress":
							t += `${His}许多褶皱随着${his}的动作在薄布下晃动。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的窄身连体衣在${his}的大肚子周围鼓起，一部分正从两侧溢出来。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 赤裸硕大、晃动的肚腩吸引了你的目光。`;
					}
				} else if (slave.bellyImplant >= 4000) {
					switch (slave.clothes) {
						case "conservative clothing":
							t += `${His}紧身的衬衫凸显出${his}大肚子。`;
							break;
						case "chains":
							t += `${His} 大肚子从${his}紧身链条之间鼓出。`;
							break;
						case "a slutty qipao":
							t += `${his}旗袍的前襟搭在${his}的大肚子上。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}的大肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}的大肚子从${his}的绳索之间鼓出来。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}的大肚子在${his}紧身乳胶衣下像个沙滩球；${his}鼓出的肚脐破坏了平滑感。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a confederate army uniform":
							t += `${His}的大肚子把${his}夹克的纽扣绷紧了。`;
							break;
						case "a long qipao":
							t += `${his}旗袍的前襟搭在${his}的大肚子上。`;
							break;
						case "battlearmor":
							t += `${His}紧绷的盔甲凸显出${his}大肚子。`;
							break;
						case "Imperial Plate":
							t += `${His}的大肚子让${his}的超重型护甲前部微微鼓起。`;
							break;
						case "a mounty outfit":
							t += `${His} 的大肚子几乎要把 ${his} 长上衣的纽扣撑飞。`;
							break;
						case "a dirndl":
							t += `${His}的宽松连衣裙被${his}的大肚子完全撑满。`;
							break;
						case "lederhosen":
							t += `${His} 的大肚子几乎要把 ${his} 短裤的纽扣撑飞。`;
							break;
						case "a biyelgee costume":
							t += `${His}的宽松连衣裙被${his}的大肚子完全撑满。`;
							break;
						case "a nice nurse outfit":
							t += `${His}的大肚子撑紧了${his}的护士服上衣，让${him}看起来更像产科病房的病人而不是护士。`;
							break;
						case "a mini dress":
							t += `${His}的大肚子紧绷着${his}的迷你裙。`;
							break;
						case "a monokini":
							t += `${His} 连体泳衣被 ${his} 的大肚子撑得鼓起来。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}植入物填充的腹部裸露在外。`;
							} else {
								t += `${slave.slaveName}的背带裤因${his}被植入物撑满的腹部而明显鼓起。`;
							}
							break;
						case "an apron":
							t += `${His}的围裙被${his}大肚子撑得圆鼓鼓的。`;
							break;
						case "a cybersuit":
							t += `${His}的大肚子撑紧了${his}紧身衣。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His} 赛博紧身衣被 ${his} 的大肚子淫荡地撑开。`;
							break;
						case "a slutty maid outfit":
							t += `${His} 的大肚子被一件薄白衬衫部分遮住。`;
							break;
						case "a nice maid outfit":
							t += `${His} 的大肚子撑紧了 ${his} 的女仆装；${his} 凸出的肚脐在 ${his} 的围裙下清晰可见。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的大肚子撑鼓了 ${his} 的长袍；看起来真是淫靡至极。`;
							break;
						case "clubslut netting":
							t += `${His} 的大肚子将${his}夜店荡妇网眼装撑得紧绷。`;
							break;
						case "a cheerleader outfit":
							t += `${His} 的大肚子被 ${his} 的啦啦队上衣部分遮住。`;
							break;
						case "a halter top dress":
							t += `${His}的大肚子撑满了${his}的挂脖连衣裙。`;
							break;
						case "an evening dress":
							t += `${His} 大肚子撑满了${his}晚礼服。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}的大肚子上。`;
							break;
						case "a slave gown":
							t += `${His}的大肚子被${his}的长袍轻轻抚过。`;
							break;
						case "nice business attire":
							t += `${His}的大肚子把${his}夹克的纽扣绷紧了。`;
							break;
						case "harem gauze":
							t += `${His} 丝绸服装和大肚子让 ${him} 看起来像个肚皮舞者。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}的大肚子撑满了${his}紧身衣。`;
							break;
						case "a schoolgirl outfit":
							t += `${His} 的大肚子只被 ${his} 的衬衫部分遮住。`;
							break;
						case "a kimono":
							t += `${His} 的和服端庄地遮住了${his}的大肚子。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His}的大肚子把${his}长袍撑了起来。`;
							break;
						case "a klan robe":
							t += `${His} 大肚子轻轻顶着${his}长袍。`;
							break;
						case "a burqa":
							t += `${His} 大肚子轻轻顶着${his}罩袍。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His}的大肚子完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 大肚子轻轻撑起${his}衬衫。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His}的大肚子轻轻顶出${his}的背心。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 大肚子轻轻撑起${his}毛衣。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 大肚子轻轻撑起${his}连衣裙。`;
							break;
						case "a hanbok":
							t += `${His} 大肚子轻轻撑起${his}韩服。`;
							break;
						case "a one-piece swimsuit":
							t += `${His} 大肚子轻轻撑起${his}泳装。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His}的大肚子轻轻顶着${his}的皮装。`;
							break;
						case "a burkini":
							t += `${His} 的布基尼紧贴着${his}的大肚子。`;
							break;
						case "a hijab and blouse":
							t += `${He} 难以把${his}裙子拉过${his}的大肚子。`;
							break;
						case "a leotard":
							t += `${His}的大肚子撑紧了${his}体操服。`;
							break;
						case "a chattel habit":
							t += `${His}的大肚子把${his}前面的布条挤向${his}一侧。`;
							break;
						case "a bunny outfit":
							t += `${His}的大肚子撑得${his}的泰迪连体睡衣紧绷，侧面的缝线已显出磨损的痕迹。`;
							break;
						case "a toga":
							t += `${His}宽松的长袍为${his}肿胀的肚子留出了充足的空间。`;
							break;
						case "a huipil":
							t += `${His} 孕肚大得连罩衫都遮不到 ${his} 凸出的肚脐。`;
							break;
						case "a courtesan dress":
							t += `${His} 大肚子随着${his}的动作优雅地摇摆。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}紧身连体衣淫荡地紧裹着${his}大肚子。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His}裸露的腹部吸引了你的目光。`;
					}
				} else if (slave.weight >= 95) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His} 套装专为便于使用${his}洞而设计。`;
							break;
						case "conservative clothing":
							t += `${His}紧绷的衬衫随着${he}的动作，将${his}肥肚腩上的每一丝颤动都显露出来。`;
							break;
						case "chains":
							t += `${His}肥硕的肚子在${his}紧绷的锁链之间淫荡地晃动。`;
							break;
						case "a slutty qipao":
							t += `当${he}移动时，${his}旗袍的前部搭在${his}肥硕的肚子上，并随之晃动。`;
							break;
						case "uncomfortable straps":
							t += `${His}肥硕的肚子在${his}紧绷的带子之间淫荡地晃动。`;
							break;
						case "shibari ropes":
							t += `${His}肥硕的肚子在捆绑的绳索之间淫荡地晃动。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His} 肥硕的肚子在 ${his} 紧身乳胶衣下几乎毫无活动空间。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
						case "a mounty outfit":
						case "a confederate army uniform":
							t += `${his}紧绷夹克上的纽扣几乎挡不住${his}肥胖晃动的肚子。`;
							break;
						case "a long qipao":
							t += `${His}被撑紧的旗袍随着${he}移动，显出${his}肥胖晃动的肚腩的每一次抖动。`;
							break;
						case "battlearmor":
							t += `${His} 紧绷的装甲随着${he}的动作，显露出${his}脂肪的每一丝颤动和晃动的大肚子。`;
							break;
						case "Imperial Plate":
							t += `${His} 超重型盔甲还不够厚重，遮不住 ${his} 大肚腩的晃动。`;
							break;
						case "a dirndl":
							t += `${His}被撑紧的迪恩德尔裙随着${he}移动，显出${his}肥胖晃动的肚腩的每一次抖动。`;
							break;
						case "lederhosen":
							t += `${his}紧绷短裤上的纽扣勉强挡不住${his}肥胖晃动的肚子。`;
							break;
						case "a biyelgee costume":
							t += `${His}被撑紧的服装随着${he}移动，显出${his}肥胖晃动的肚腩的每一次抖动。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 肥肚子一同晃动。`;
							break;
						case "a mini dress":
							t += `${His}紧绷的迷你裙随着${he}的动作，将${his}肥肚腩上的每一丝颤动都显露出来。`;
							break;
						case "a monokini":
							t += `${His}的连体泳衣紧贴着${his}肥胖肚子的尺寸和形状。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}巨大的胸部将${his}的工装裤撑得如此之开，以至于${his}肥胖的腹部裸露在外。`;
							} else {
								t += `${slave.slaveName}的肥肚子从${his}的背带裤两侧鼓出来。`;
							}
							break;
						case "an apron":
							t += `${His} 围裙多少遮住了${his}晃动着的肥胖肚腩。`;
							break;
						case "a cybersuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His} 的赛博格紧身衣被 ${his} 肥胖的肚腩淫荡地撑得紧绷，随着 ${he} 的动作不住颤动。`;
							break;
						case "a slutty maid outfit":
							t += `${His}的肥肚子被一件薄白衬衫遮住了一部分，那衬衫随着每个动作欢快地晃动。`;
							break;
						case "a nice maid outfit":
							t += `当${he}移动时，可以看到${his}的女仆装内微微晃动。`;
							break;
						case "a penitent nuns habit":
							t += `${His} 的习惯丝毫无法阻止 ${his} 的肥肚子随着 ${he} 的动作在粗布上晃动。`;
							break;
						case "clubslut netting":
							t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的肥肚腩淫荡地晃动。`;
							break;
						case "a cheerleader outfit":
							t += `${His}的肥肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
							break;
						case "a halter top dress":
							t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}肥肚子的每一丝晃动都展露无遗。`;
							break;
						case "an evening dress":
							t += `${His}被撑紧的晚礼服随着${he}移动，显出${his}肥胖肚腩的每一次晃动。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}肥胖的肚腩上。`;
							break;
						case "a slave gown":
							t += `${His}肥胖松软的肚子被${his}长袍轻柔地抚过。`;
							break;
						case "nice business attire":
							t += `在${his}的夹克下可以看到${his}肥肚子的轻微晃动。`;
							break;
						case "harem gauze":
							t += `${His}丝绸服饰和肥胖晃动的肚腩让${him}看起来像个肚皮舞娘。`;
							break;
						case "a comfortable bodysuit":
							t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
							break;
						case "a schoolgirl outfit":
							t += `${His}肥胖的肚腩被${his}的衬衫部分遮住，衬衫随着每一个动作欢快地晃动。`;
							break;
						case "a kimono":
							t += `${he}一动，就能透过${his}的和服看到轻微晃动。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${he}一动，就能透过${his}的阿巴亚长袍看到轻微晃动。`;
							break;
						case "a klan robe":
							t += `${His}的长袍遮住了${his}肥胖肚腩的晃动。`;
							break;
						case "a burqa":
							t += `${His} 布尔卡遮住了 ${his} 肥胖肚腩的晃动。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 晃动的腹部完全裸露。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `每当${he}动起来时，透过${his}衬衫勉强能看到颤动的皮肉。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `每当${he}动起来，透过${his}背心几乎看不见颤动的肉。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `每当${he}动起来时，透过${his}毛衣勉强能看到颤动的皮肉。`;
							break;
						case "a gothic lolita dress":
							t += `每当${he}动起来时，透过${his}连衣裙勉强能看到颤动的皮肉。`;
							break;
						case "a hanbok":
							t += `每当${he}动起来时，透过${his}韩服勉强能看到颤动的皮肉。`;
							break;
						case "a one-piece swimsuit":
							t += `每当${he}动起来时，透过${his}泳装勉强能看到颤动的皮肉。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `每当${he}动起来，透过${his}皮衣几乎看不见颤动的肉。`;
							break;
						case "a burkini":
							t += `${His} 布基尼紧贴着 ${his} 肥胖肚腩的轮廓。`;
							break;
						case "a hijab and blouse":
							t += `${His}朴素的裙子和上衣因${his}肥大的肚子而鼓起。`;
							break;
						case "a leotard":
							t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
							break;
						case "a chattel habit":
							t += `${His} 的肥肚子随着 ${he} 的动作，在垂于 ${his} 身前的那条布带周围晃动。`;
							break;
						case "a bunny outfit":
							t += `${He}穿着${his}兔女郎装，真是道风景。${his}肥硕肚子的前部被${his}泰迪熊挡住，但其余部分随着${his}每一个动作都淫荡地晃动着。`;
							break;
						case "a toga":
							t += `${His}的托加长袍随着${his}胖乎乎的身体在里面移动而宽松地左右摇摆。`;
							break;
						case "a huipil":
							t += `${His} 轻薄的维皮尔衫遮不住 ${his} 丰满的身材，除非 ${he} 站着一动不动。`;
							break;
						case "a courtesan dress":
							t += `${His}的肚子在${his}连衣裙的薄布下颤动着。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}的紧身连体衣勉强兜住${his}的肚腩。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 赤裸、晃动着的肥胖肚腩吸引了你的目光。`;
					}
				} else if (slave.bellyImplant >= 2000) {
					switch (slave.clothes) {
						case "a Fuckdoll suit":
							t += `${His} 套装专为便于使用${his}洞而设计。`;
							break;
						case "conservative clothing":
							t += `${His} 的衬衫因${his}鼓胀的肚子而隆起。`;
							break;
						case "chains":
							t += `${His}鼓胀的肚子在${his}紧缚的锁链之间鼓起。`;
							break;
						case "a slutty qipao":
							t += `${his} 旗袍的前襟覆在 ${his} 隆起的大肚子上。`;
							break;
						case "a long qipao":
							t += `${his} 旗袍的前襟覆在 ${his} 隆起的大肚子上。`;
							break;
						case "battlearmor":
							t += `${his}盔甲的前部搁在${his}隆起的大肚子上。`;
							break;
						case "Imperial Plate":
							t += `${his}盔甲的前部搁在${his}隆起的大肚子上。`;
							break;
						case "a mounty outfit":
							t += `${his} 束腰上衣的前襟搭在 ${his} 隆起的大肚子上。`;
							break;
						case "a dirndl":
							t += `${his}连衣裙的前襟搭在${his}胀大的肚子上方。`;
							break;
						case "lederhosen":
							t += `${his}吊带的前端垂在${his}胀大的腹部一侧。`;
							break;
						case "a biyelgee costume":
							t += `${his}服装的前襟搭在${his}鼓胀的腹部上。`;
							break;
						case "uncomfortable straps":
							t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}胀大的肚子在带子周围鼓出。`;
							break;
						case "shibari ropes":
							t += `${His}膨胀的肚子从${his}绳索之间鼓出来。`;
							break;
						case "a latex catsuit":
						case "restrictive latex":
							t += `${His}鼓胀的肚子在${his}紧身乳胶衣下鼓起。`;
							break;
						case "a military uniform":
						case "a schutzstaffel uniform":
						case "a slutty schutzstaffel uniform":
						case "a red army uniform":
							t += `${His} 胀大的肚子撑起了 ${his} 制服上衣。`;
							break;
						case "a confederate army uniform":
							t += `${His} 胀大的肚子撑起了 ${his} 军装外套。`;
							break;
						case "a nice nurse outfit":
							t += `${His} 鼓胀的肚子透过 ${his} 的洗手衣清晰可见。`;
							break;
						case "a mini dress":
							t += `${His}鼓胀的肚子撑起${his}紧身迷你裙。`;
							break;
						case "a monokini":
							t += `${His}单件式比基尼被${his}胀大的肚子顶得鼓起。`;
							break;
						case "overalls":
							if (slave.boobs > (slave.belly + 250)) {
								t += `${slave.slaveName}较大的乳房将${his}的工装裤撑得如此之开，以至于${his}植入物填充的腹部裸露在外。`;
							} else {
								t += `${slave.slaveName}因植入物而圆鼓鼓的腹部把${his}背带裤的前襟撑得圆鼓鼓的。`;
							}
							break;
						case "an apron":
							t += `${His}的围裙被${his}鼓胀的肚子撑得圆鼓鼓的。`;
							break;
						case "a cybersuit":
							t += `${His}膨胀的腹部撑满了${his}紧身连体衣。`;
							break;
						case "a tight Imperial bodysuit":
							t += `${His} 赛博紧身衣被 ${his} 鼓胀的肚子淫荡地撑开。`;
							break;
						case "a slutty maid outfit":
							t += `${His}鼓胀的肚子撑起${his}薄薄的白色衬衫。`;
							break;
						case "a nice maid outfit":
							t += `${His}膨胀的肚子被${his}女仆装遮住。`;
							break;
						case "a penitent nuns habit":
							t += `${His}膨胀的腹部顶起了${his}修女服。`;
							break;
						case "attractive lingerie for a pregnant woman":
							t += `${His} 鼓胀的肚子被 ${his} 的丝绸背心轻轻衬托着。`;
							break;
						case "a maternity dress":
							t += `${His} 的宽松连衣裙遮住了${his}胀大的肚子。`;
							break;
						case "clubslut netting":
							t += `${His}鼓胀的肚子撑满了${his}夜店骚货网眼衣。`;
							break;
						case "a cheerleader outfit":
							t += `${His} 鼓胀的肚子从 ${his} 啦啦队上衣下露出来。`;
							break;
						case "a halter top dress":
							t += `${His}鼓胀的肚子顶起${his}挂脖连衣裙。`;
							break;
						case "an evening dress":
							t += `${His} 胀大的肚子撑起了 ${his} 晚礼服。`;
							break;
						case "a ball gown":
							t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}膨胀的肚子上。`;
							break;
						case "a slave gown":
							t += `${His}膨胀的肚子被${his}长裙轻轻抚过。`;
							break;
						case "nice business attire":
							t += `${His} 胀大的肚子撑起了 ${his} 西装外套。`;
							break;
						case "harem gauze":
							t += `${His} 丝绸服装和鼓起的肚子让 ${him} 看起来像个肚皮舞者。`;
							break;
						case "a comfortable bodysuit":
							t += `${His}膨胀的腹部撑满了${his}紧身连体衣。`;
							break;
						case "a schoolgirl outfit":
							t += `${His}膨胀的肚子从${his}衬衫下露出来。`;
							break;
						case "a kimono":
							t += `${His} 的和服端庄地遮住了${his}胀大的肚子。`;
							break;
						case "a hijab and abaya":
						case "a niqab and abaya":
							t += `${His} 胀大的肚子轻轻顶起 ${his} 阿巴亚长袍。`;
							break;
						case "a klan robe":
							t += `${His} 的长袍完全遮住了 ${his} 隆起的肚子。`;
							break;
						case "a burqa":
							t += `${His} 的罩袍完全遮住了${his}鼓胀的肚子。`;
							break;
						case "a bra":
						case "a skimpy loincloth":
						case "a slutty klan robe":
						case "a sports bra":
						case "a striped bra":
						case "a thong":
						case "a tube top":
						case "a tube top and thong":
						case "boyshorts":
						case "cutoffs":
						case "jeans":
						case "leather pants":
						case "leather pants and a tube top":
						case "leather pants and pasties":
						case "panties":
						case "panties and pasties":
						case "pasties":
						case "sport shorts":
						case "sport shorts and a sports bra":
						case "striped underwear":
						case "slave rags":
							t += `${His} 膨胀的腹部完全裸露着。`;
							break;
						case "a button-up shirt and panties":
						case "a button-up shirt":
						case "a police uniform":
						case "a t-shirt":
						case "a t-shirt and jeans":
						case "a t-shirt and panties":
						case "a t-shirt and thong":
						case "an oversized t-shirt":
						case "an oversized t-shirt and boyshorts":
						case "sport shorts and a t-shirt":
							t += `${His} 的衬衫完全遮住了 ${his} 隆起的肚子。`;
							break;
						case "a tank-top":
						case "a tank-top and panties":
							t += `${His}背心完全遮住了${his}隆起的小腹。`;
							break;
						case "a sweater":
						case "a sweater and panties":
						case "a sweater and cutoffs":
							t += `${His} 的毛衣完全遮住了 ${his} 隆起的肚子。`;
							break;
						case "a gothic lolita dress":
							t += `${His} 连衣裙完全遮住了 ${his} 胀大的肚子。`;
							break;
						case "a hanbok":
							t += `${His}的韩服完全遮掩了${his}鼓胀的肚子。`;
							break;
						case "a one-piece swimsuit":
							t += `${His} 的泳装完全遮住了 ${his} 隆起的肚子。`;
							break;
						case "a nice pony outfit":
						case "a slutty pony outfit":
							t += `${His}的皮装完全遮住了${his}鼓胀的腹部。`;
							break;
						case "a burkini":
							t += `${His} 胀大的肚子让 ${his} 布基尼微微隆起。`;
							break;
						case "a hijab and blouse":
							t += `${His}膨胀的肚子轻轻撑圆${his}衬衫和裙子。`;
							break;
						case "a leotard":
							t += `${His} 膨胀的腹部塞满了${his}紧身衣。`;
							break;
						case "a chattel habit":
							t += `${His} 鼓胀的肚子在${his}身前的布条下显露出来。`;
							break;
						case "a bunny outfit":
							t += `${His} 膨胀的腹部塞满了${his}连体睡衣。`;
							break;
						case "a toga":
							t += `${His}的托加袍非常宽松，几乎看不出${his}胀大的肚子。`;
							break;
						case "a huipil":
							t += `${His} 鼓胀的肚子从${his}惠皮尔衫两侧露了出来。`;
							break;
						case "a courtesan dress":
							t += `${His} 胀大的肚子撑满了 ${his} 连衣裙。`;
							break;
						case "a slutty magical girl costume":
							t += `${His}紧身连体衣被${his}膨胀的肚子撑得鼓起。`;
							break;
						// WIP
						case "a superhero outfit":
						case "a streetwear outfit":
						case "a leather outfit":
						case "a tribal outfit":
						case "a tropical outfit":
						case "a valkyrie outfit":
						case "a coat and corset":
						case "a babydoll":
						case "a baroque dress":
						case "a country outfit":
						case "a cocktail dress":
						case "an ice queen outfit":
						case "a magical girl costume":
						case "a sundress":
						case "a red priestess outfit":
						case "an eastern european outfit":
						case "a wedding dress":
						case "an armored dress":
						case "a frilly bikini":
						case "a samba outfit":
						case "a cardigan":
						case "a turtleneck and miniskirt":
							t += `${His}服装留给人的想象空间很大。`;
							break;
						// ends WIP block
						default:
							t += `${His} 微微隆起的肚子吸引了你的目光。`;
					}
				}
			}
		} else { /* inflation descriptions */
			if (slave.weight > 190) {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						t += `${His}庞大的肚腩在紧身衣下光滑诱人。`;
						break;
					case "conservative clothing":
						t += `${His} 保守的衣物根本遮不住${his}硕大而晃动的肚子。`;
						break;
					case "chains":
						t += `${His} 巨大的肚子在 ${his} 紧绷的锁链周围淫荡地晃动。`;
						break;
					case "a slutty qipao":
						t += `${his}旗袍的前襟搭在${his}巨大的肚腩上。`;
						break;
					case "uncomfortable straps":
						t += `${His} 巨大的肚子在 ${his} 紧绷的绑带周围淫荡地晃动。`;
						break;
					case "shibari ropes":
						t += `${His} 巨大的肚子在 ${his} 紧绷的绳索周围淫荡地晃动。`;
						break;
					case "a latex catsuit":
					case "restrictive latex":
						t += `${His}巨大的肚子在${his}紧绷的乳胶衣下宛如一个大沙滩球。`;
						break;
					case "a nice nurse outfit":
						t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 硕大肚子一同晃动。`;
						break;
					case "a mini dress":
						t += `${His}快要撑破的迷你裙随着${he}的动作，将${his}巨大的肚腩上的每一丝颤动都显露出来。`;
						break;
					case "a monokini":
						t += `${His} 巨大的肚子从 ${his} 连体泳衣的上缘溢出来，随着 ${he} 的动作晃荡。`;
						break;
					case "overalls":
						if (slave.boobs > (slave.belly + 250)) {
							t += `${slave.slaveName}的巨大乳房将${his}的工装裤撑得如此之开，以至于${his}巨大的肥胖腹部大部分暴露在外。`;
						} else {
							t += `${slave.slaveName}极其肥胖的肚子从${his}背带裤两侧溢出来。`;
						}
						break;
					case "an apron":
						t += `${His} 围裙搁在${his}巨大的肚腩上，${he}移动时肚腩随之晃动。`;
						break;
					case "a cybersuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
						break;
					case "a tight Imperial bodysuit":
						t += `${His}赛博格紧身衣被${his}巨大的肚子淫荡地撑开，随着${he}的动作而晃动。`;
						break;
					case "a nice maid outfit":
						t += `当${he}移动时，${his}紧绷的女仆装里几乎看不到任何晃动。`;
						break;
					case "a penitent nuns habit":
						t += `${His} 的习惯丝毫无法阻止 ${his} 的硕大肚子随着 ${he} 的动作在粗布上晃动。`;
						break;
					case "clubslut netting":
						t += `${he}一动，${His}的夜店骚货网眼衫便随着${his}巨大的肚腩淫荡地晃动。时不时又有一处绷断，让一圈肥肉弹了出来；看着颇为有趣。`;
						break;
					case "a cheerleader outfit":
						t += `${His}巨大的肚子随着${his}的每个动作自顾自地欢快晃动。`;
						break;
					case "a slave gown":
						t += `${His}庞大晃动的肚腩被${his}的长袍轻轻摩挲着。`;
						break;
					case "harem gauze":
						t += `${His}丝绸服饰和硕大而晃动的肚腩让${him}看起来像个肚皮舞娘。`;
						break;
					case "a comfortable bodysuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
						break;
					case "a schoolgirl outfit":
						t += `学校的胖妞颤巍巍地走过，穿着${his}不合身的衣服，正是容易被欺负的对象。`;
						break;
					case "a kimono":
						t += `${His}巨大的肚子每动一下都快要从${his}的和服里蹦出来。`;
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						t += `${His}巨大的肚子在${his}塞得满满的阿巴亚长袍里已没有活动的余地。`;
						break;
					case "a klan robe":
						t += `${His}巨大的肚子在${his}塞得满满的长袍里已没有活动的余地。`;
						break;
					case "a burqa":
						t += `${His}巨大的肚子在${his}塞得满满的布卡里已没有活动的余地。`;
						break;
					case "a bra":
					case "a skimpy loincloth":
					case "a slutty klan robe":
					case "a sports bra":
					case "a striped bra":
					case "a thong":
					case "a tube top":
					case "a tube top and thong":
					case "boyshorts":
					case "cutoffs":
					case "jeans":
					case "leather pants":
					case "leather pants and a tube top":
					case "leather pants and pasties":
					case "panties":
					case "panties and pasties":
					case "pasties":
					case "sport shorts":
					case "sport shorts and a sports bra":
					case "striped underwear":
					case "slave rags":
						t += `${His}硕大晃动的肚子完全裸露着。`;
						break;
					case "a button-up shirt and panties":
					case "a button-up shirt":
					case "a police uniform":
					case "a t-shirt":
					case "a t-shirt and jeans":
					case "a t-shirt and panties":
					case "a t-shirt and thong":
					case "an oversized t-shirt":
					case "an oversized t-shirt and boyshorts":
					case "sport shorts and a t-shirt":
						t += `${his}衬衫的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
						break;
					case "a tank-top":
					case "a tank-top and panties":
						t += `${his} 背心紧绷的材质在 ${he} 移动时显现出 ${his} 巨大肚腩的每一次颤动。`;
						break;
					case "a sweater":
					case "a sweater and panties":
					case "a sweater and cutoffs":
						t += `${his}毛衣的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
						break;
					case "a gothic lolita dress":
						t += `${his}连衣裙的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
						break;
					case "a hanbok":
						t += `${his}韩服的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
						break;
					case "a one-piece swimsuit":
						t += `${his}泳衣的紧绷面料在${he}移动时显露出${his}那硕大肚子的每一丝晃动。`;
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						t += `${his} 皮装紧绷的材质在 ${he} 移动时显现出 ${his} 巨大肚腩的每一次颤动。`;
						break;
					case "a burkini":
						t += `${His}的布基尼紧贴着${his}巨大肚腩上的层层褶皱。`;
						break;
					case "a hijab and blouse":
						t += `${His}巨大的肚子从${his}裙子的上缘溢出来。`;
						break;
					case "a halter top dress":
						t += `${His}紧绷的挂脖连衣裙随着${he}的动作，将${his}巨大肚腹的每一丝晃动都显露出来。每一个细微动作都可能撑破${his}的缝线，让那团柔软的肉彻底暴露在外。`;
						break;
					case "an evening dress":
						t += `你的目光被${his}性感晚礼服下的${his}巨大肚子吸引。每一个细微动作都可能让它弹出来、晃动着完全暴露在众人眼前。`;
						break;
					case "a ball gown":
						t += `你的目光被${his}巨大的肚子吸引，而${his}那身华丽的丝绸舞会礼服更衬得它格外显眼。每一点轻微动作都可能让它弹出来，晃动着完全暴露在所有人眼前。`;
						break;
					case "a leotard":
						t += `${his}紧身衣的紧绷面料随着${he}的动作，显现出${his}巨大肚腹的每一丝晃动。${his}身体两侧有一对小小的凸起，那是它们从紧身衣裂开的接缝中挤出来的。`;
						break;
					case "a bunny outfit":
						t += `${He}穿着${his}兔女郎装，真是一道引人注目的风景。${his}巨大肚子的前部被${his}不堪重负的泰迪内衣固定住，但其余部分则随着${his}的每一个动作淫荡地晃动着。`;
						break;
					case "attractive lingerie for a pregnant woman":
						t += `${His}庞大的肚腩被${his}的丝质背心轻轻勾勒出轮廓。`;
						break;
					case "a maternity dress":
						t += `${His} 原本宽松的连衣裙被 ${his} 巨大的肚子撑得鼓起。`;
						break;
					case "a courtesan dress":
						t += `${His}巨大的肚子随着${he}移动在薄布下晃动。`;
						break;
					case "a slutty magical girl costume":
						t += `${His}的窄身连体衣被${his}的巨腹撑得鼓起，大部分都从两侧溢出。`;
						break;
					// WIP
					case "a superhero outfit":
					case "a streetwear outfit":
					case "a leather outfit":
					case "a tribal outfit":
					case "a tropical outfit":
					case "a valkyrie outfit":
					case "a coat and corset":
					case "a babydoll":
					case "a baroque dress":
					case "a country outfit":
					case "a cocktail dress":
					case "an ice queen outfit":
					case "a magical girl costume":
					case "a sundress":
					case "a red priestess outfit":
					case "an eastern european outfit":
					case "a wedding dress":
					case "an armored dress":
					case "a frilly bikini":
					case "a samba outfit":
					case "a cardigan":
					case "a turtleneck and miniskirt":
						t += `${His}服装留给人的想象空间很大。`;
						break;
					// ends WIP block
					default:
						t += `${His}赤裸晃动的硕大肚子吸引了你的目光。`;
				}
			} else if (slave.inflation === 3) {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						t += `${His} 套装专为便于使用${his}洞而设计。`;
						break;
					case "conservative clothing":
						t += `${His}紧绷的衬衫凸显出${his}紧实、晃荡的腹部。`;
						break;
					case "attractive lingerie for a pregnant woman":
						t += `${His} 紧绷、晃荡的肚子被${his}丝绸背心轻柔地勾勒出来。`;
						break;
					case "a maternity dress":
						t += `${His}宽松的连衣裙被${his}紧绷晃荡的肚子完全撑满。`;
						break;
					case "chains":
						t += `${His}紧实、晃荡的腹部从${his}紧绷的锁链之间鼓出来。`;
						break;
					case "a slutty qipao":
						t += `${his}旗袍的前襟搭在${his}紧绷、晃动的肚子上。`;
						break;
					case "uncomfortable straps":
						t += `一只钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}紧绷、晃荡的腹部在钢环周围鼓出。`;
						break;
					case "shibari ropes":
						t += `${His}紧绷、晃荡的肚子从${his}的绳索之间鼓出来。`;
						break;
					case "a latex catsuit":
					case "restrictive latex":
						t += `${His}紧绷、晃荡的肚子在${his}紧身乳胶衣下看起来像一个大沙滩球；${his}凸出的肚脐打破了平滑感。`;
						break;
					case "a military uniform":
					case "a schutzstaffel uniform":
					case "a slutty schutzstaffel uniform":
					case "a red army uniform":
					case "a mounty outfit":
						t += `${His}紧绷、晃荡的肚子眼看就要把${his}束腰外衣的纽扣撑飞。${His}的肚子从纽扣间鼓出来。`;
						break;
					case "a confederate army uniform":
						t += `${His}紧绷、晃荡的肚子眼看就要把${his}夹克的纽扣撑飞。${His}的肚子从纽扣间鼓出来。`;
						break;
					case "a long qipao":
						t += `${His} 连衣裙被 ${his} 紧绷晃荡的肚子完全撑满。`;
						break;
					case "battlearmor":
						t += `${His}紧绷、晃荡的肚子被${his}的盔甲紧紧框住。`;
						break;
					case "Imperial Plate":
						t += `${His} 的超重型盔甲被${his}紧绷晃荡的肚子撑得微微鼓起。`;
						break;
					case "a dirndl":
						t += `${His}宽松的连衣裙被${his}紧绷晃荡的肚子完全撑满。`;
						break;
					case "lederhosen":
						t += `${His}紧绷、晃荡的肚子眼看就要把${his}短裤的纽扣撑飞。${His}的肚子从纽扣上方鼓出来。`;
						break;
					case "a biyelgee costume":
						t += `${His}宽松的连衣裙被${his}紧绷晃荡的肚子完全撑满。`;
						break;
					case "a nice nurse outfit":
						t += `${His}紧绷晃荡的肚子撑紧${his}的护士服上衣，让${him}看起来更像产科病房的病人而不是护士。`;
						break;
					case "a mini dress":
						t += `${His} 紧绷、晃荡的肚子几乎要撑破 ${his} 迷你裙。`;
						break;
					case "a slutty maid outfit":
						t += `${His} 紧绷晃荡的肚子被一件薄白衬衫部分遮住。`;
						break;
					case "a nice maid outfit":
						t += `${His}绷紧、晃荡的肚子眼看就要把${his}的女仆装撑裂；${his}凸出的肚脐在${his}的围裙下清晰可见。`;
						break;
					case "a penitent nuns habit":
						t += `${His} 紧绷、晃荡的肚子把${his}修女袍撑得鼓鼓的；看上去极为罪恶。`;
						break;
					case "clubslut netting":
						t += `${His}紧绷、晃荡的肚子眼看就要撑破${his}的俱乐部荡妇网衣。${His}的肚子淫靡地从网眼中鼓出来。`;
						break;
					case "a cheerleader outfit":
						t += `${His} 紧绷晃荡的肚子被${his}的啦啦队上衣部分遮住。`;
						break;
					case "a halter top dress":
						t += `${His} 紧绷晃荡的肚子撑满了 ${his} 的挂脖连衣裙，缝线紧绷着快要包不住它。${His} 的肚子从缝隙间鼓了出来。`;
						break;
					case "an evening dress":
						t += `你的目光被${his}性感的晚礼服吸引到${his}紧绷、晃荡的肚子上。`;
						break;
					case "a ball gown":
						t += `你的目光落在${his}紧绷、晃荡的肚子上，被${his}华丽的丝绸舞会礼服所吸引。`;
						break;
					case "a slave gown":
						t += `${His}紧绷、晃荡的肚子被${his}的长袍轻轻抚过。`;
						break;
					case "nice business attire":
						t += `${His}紧绷、晃荡的肚子眼看就要把${his}夹克的纽扣撑飞。${His}的肚子从纽扣之间鼓出来。`;
						break;
					case "harem gauze":
						t += `${His}的丝绸衣裳和绷紧、晃荡的肚子让${him}看起来像个肚皮舞娘。那会是一场好戏。`;
						break;
					case "a comfortable bodysuit":
						t += `${His}绷紧、晃荡的肚子淫靡地撑满了${his}的紧身衣。贴身的布料随着${his}体内的内容物淫秽地颤动着。`;
						break;
					case "a schoolgirl outfit":
						t += `${His} 紧绷、晃荡的肚子只被${his}衬衫遮住了一部分。`;
						break;
					case "a kimono":
						t += `${His} 和服端庄地遮住 ${his} 紧绷、晃荡的肚子两侧。`;
						break;
					case "a monokini":
						t += `${His}的单片泳衣无法完全遮住${his}紧绷、晃荡的肚子。`;
						break;
					case "overalls":
						if (slave.boobs > (slave.belly + 250)) {
							t += `${slave.slaveName}的巨乳将${his}的工装裤撑得如此之开，以至于${his}巨大的隆起腹部几乎完全暴露出来。`;
						} else {
							t += `${slave.slaveName}极度鼓胀的腹部把${his}背带裤的布料撑得紧绷。`;
						}
						break;
					case "an apron":
						t += `${His}围裙艰难地裹住${his}紧绷、晃荡的肚子。`;
						break;
					case "a cybersuit":
						t += `${His}绷紧、晃荡的肚子淫靡地撑紧了${his}的紧身衣。贴身的布料随着${his}体内的内容物淫秽地颤动着。`;
						break;
					case "a tight Imperial bodysuit":
						t += `${His}的赛博紧身衣被${his}紧绷、晃荡的肚子淫靡地撑开，随着${he}移动，${his}体内的内容物使它淫秽地晃动。`;
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						t += `${His} 紧绷、晃荡的肚子把 ${his} 的阿拉伯长袍撑了起来。`;
						break;
					case "a klan robe":
						t += `${His}紧绷、晃荡的肚子顶住了${his}长袍。`;
						break;
					case "a burqa":
						t += `${His}紧绷、晃荡的肚子顶住了${his}罩袍。`;
						break;
					case "a bra":
					case "a skimpy loincloth":
					case "a slutty klan robe":
					case "a sports bra":
					case "a striped bra":
					case "a thong":
					case "a tube top":
					case "a tube top and thong":
					case "boyshorts":
					case "cutoffs":
					case "jeans":
					case "leather pants":
					case "leather pants and a tube top":
					case "leather pants and pasties":
					case "panties":
					case "panties and pasties":
					case "pasties":
					case "sport shorts":
					case "sport shorts and a sports bra":
					case "striped underwear":
					case "slave rags":
						t += `${His} 紧绷、晃荡的肚子完全裸露着。`;
						break;
					case "a button-up shirt and panties":
					case "a button-up shirt":
					case "a police uniform":
					case "a t-shirt":
					case "a t-shirt and jeans":
					case "a t-shirt and panties":
					case "a t-shirt and thong":
					case "an oversized t-shirt":
					case "an oversized t-shirt and boyshorts":
					case "sport shorts and a t-shirt":
						t += `${His}紧绷、晃荡的肚子顶住了${his}衬衫。`;
						break;
					case "a tank-top":
					case "a tank-top and panties":
						t += `${His}紧实、晃荡的腹部顶在${his}的背心上。`;
						break;
					case "a sweater":
					case "a sweater and panties":
					case "a sweater and cutoffs":
						t += `${His}紧绷、晃荡的肚子顶住了${his}毛衣。`;
						break;
					case "a gothic lolita dress":
						t += `${His}紧绷、晃荡的肚子顶住了${his}连衣裙。`;
						break;
					case "a hanbok":
						t += `${His}紧绷、晃荡的肚子顶住了${his}韩服。`;
						break;
					case "a one-piece swimsuit":
						t += `${His}紧绷、晃荡的肚子顶住了${his}泳衣。`;
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						t += `${His}紧实、晃荡的腹部顶在${his}的皮装上。`;
						break;
					case "a burkini":
						t += `${His}的布基尼费力地遮盖着${his}紧绷、晃荡的肚子。`;
						break;
					case "a hijab and blouse":
						t += `${His}的浅色衬衫被明显撑开，以遮盖${his}紧绷、晃荡的肚子。`;
						break;
					case "a leotard":
						t += `${His}绷紧、晃荡的肚子淫靡地撑紧了${his}的紧身连体衣。贴身的布料随着${his}体内的内容物淫秽地颤动着。`;
						break;
					case "a chattel habit":
						t += `${His}紧绷、晃荡的肚子将${his}正面的布条推到了${his}一侧。`;
						break;
					case "a bunny outfit":
						t += `${His} 紧绷晃荡的肚子快要撑破 ${his} 的泰迪熊睡衣，侧边的缝线已经裂开。${His} 的肚子正从缝隙里鼓出来。`;
						break;
					case "a toga":
						t += `${His}宽松的长袍为${his}紧绷晃荡的肚子留出了充足的空间。`;
						break;
					case "a huipil":
						t += `${His}紧绷、晃荡的肚子大得连惠皮尔衫都完全遮不住。`;
						break;
					case "a courtesan dress":
						t += `${His}紧绷、晃荡的肚子撑满了${his}连衣裙。`;
						break;
					case "a slutty magical girl costume":
						t += `${His}的窄紧身衣几乎包不住${his}紧绷、晃荡的肚子；显然有什么东西对这个魔法${boy}为所欲为了。`;
						break;
					// WIP
					case "a superhero outfit":
					case "a streetwear outfit":
					case "a leather outfit":
					case "a tribal outfit":
					case "a tropical outfit":
					case "a valkyrie outfit":
					case "a coat and corset":
					case "a babydoll":
					case "a baroque dress":
					case "a country outfit":
					case "a cocktail dress":
					case "an ice queen outfit":
					case "a magical girl costume":
					case "a sundress":
					case "a red priestess outfit":
					case "an eastern european outfit":
					case "a wedding dress":
					case "an armored dress":
					case "a frilly bikini":
					case "a samba outfit":
					case "a cardigan":
					case "a turtleneck and miniskirt":
						t += `${His}服装留给人的想象空间很大。`;
						break;
					// ends WIP block
					default:
						t += `${His} 赤裸、紧绷、晃荡的肚子吸引了你的目光。`;
				}
			} else if (slave.weight > 160) {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						t += `${His}硕大的肚子在紧身衣下光滑诱人。`;
						break;
					case "conservative clothing":
						t += `${His} 保守的衣物根本遮不住${his}巨大而晃动的肚子。`;
						break;
					case "chains":
						t += `${His}巨大的肚子在${his}紧绷的锁链周围淫荡地晃动着。`;
						break;
					case "a slutty qipao":
						t += `${his} 旗袍的前襟搭在${his}巨大的肚腩上。`;
						break;
					case "uncomfortable straps":
						t += `${His}巨大的肚子在${his}紧绷的带子周围淫荡地晃动着。`;
						break;
					case "shibari ropes":
						t += `${His}巨大的肚子在${his}紧绷的绳子周围淫荡地晃动着。`;
						break;
					case "a latex catsuit":
					case "restrictive latex":
						t += `${His}硕大的肚子在${his}紧身乳胶衣下活像个沙滩球。`;
						break;
					case "a military uniform":
					case "a schutzstaffel uniform":
					case "a slutty schutzstaffel uniform":
					case "a red army uniform":
					case "a confederate army uniform":
						t += `每当${his}那巨大的肚子晃动，${his}紧绷外套上的纽扣都随时可能崩飞。`;
						break;
					case "a long qipao":
						t += `${His} 连衣裙被 ${his} 巨大晃动的肚子完全撑满。`;
						break;
					case "battlearmor":
						t += `${His}硕大颤动的肚子被${his}护甲紧紧箍住。`;
						break;
					case "Imperial Plate":
						t += `${His} 的超重型盔甲被${his}紧绷晃荡的肚子紧紧撑出轮廓。`;
						break;
					case "a mounty outfit":
						t += `${His}巨大晃动的肚子快要把${his}束腰外衣的扣子蹦开了。${His}的肚子从扣子之间鼓了出来。`;
						break;
					case "a dirndl":
						t += `${His}宽松的连衣裙被${his}巨大晃动的肚子完全撑满。`;
						break;
					case "lederhosen":
						t += `${His}巨大晃动的肚子快要把${his}短裤的扣子蹦开了。${His}的肚子从短裤上方鼓了出来。`;
						break;
					case "a biyelgee costume":
						t += `${His}宽松的连衣裙被${his}巨大晃动的肚子完全撑满。`;
						break;
					case "a nice nurse outfit":
						t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 巨大肚子一同晃动。`;
						break;
					case "a mini dress":
						t += `${His} 紧绷的迷你裙随着 ${he} 的动作展现出 ${his} 巨大肚腩的每一次晃动。`;
						break;
					case "a monokini":
						t += `${His} 巨大的肚子让 ${his} 的连体泳衣随着 ${he} 的动作一并晃动。`;
						break;
					case "overalls":
						if (slave.boobs > (slave.belly + 250)) {
							t += `${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}极度肥胖的肚子裸露在外。`;
						} else {
							t += `${slave.slaveName}极其肥胖的腹部从${his}背带裤的两侧鼓出来。`;
						}
						break;
					case "an apron":
						t += `${His} 的围裙完全遮不住 ${his} 巨大肚腩的晃动，尤其当 ${he} 移动时。`;
						break;
					case "a cybersuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
						break;
					case "a tight Imperial bodysuit":
						t += `${His}的赛博紧身衣被${his}巨大的肚子淫荡地撑开，随着${he}的动作颤动着。`;
						break;
					case "a nice maid outfit":
						t += `随着${he}的动作，可以看到${his}的女仆裙里有明显的晃动。`;
						break;
					case "a penitent nuns habit":
						t += `${His} 的习惯丝毫无法阻止 ${his} 的巨大肚子随着 ${he} 的动作在粗布上晃动。`;
						break;
					case "clubslut netting":
						t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的巨大肚腩淫荡地晃动。`;
						break;
					case "a cheerleader outfit":
						t += `${His}的巨大肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
						break;
					case "a slave gown":
						t += `${His}肥硕松软的肚子被${his}长袍轻柔地抚过。`;
						break;
					case "nice business attire":
						t += `${His}巨大的肚子在${his}紧绷的夹克下毫无活动空间。`;
						break;
					case "harem gauze":
						t += `${His}丝绸服饰和巨大而晃动的肚腩让${him}看起来像个肚皮舞娘。`;
						break;
					case "a comfortable bodysuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
						break;
					case "a schoolgirl outfit":
						t += `学校的胖子颤巍巍地走过，穿着${his}不合身的衣服，正是容易被欺负的对象。`;
						break;
					case "a kimono":
						t += `每当 ${he} 移动时，透过 ${his} 的和服都能看到大量晃动。`;
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						t += `每当 ${he} 移动时，透过 ${his} 的阿拉伯长袍都能看到大量晃动。`;
						break;
					case "a klan robe":
						t += `每当${he}走动时，透过${his}长袍可以看到些许晃动。`;
						break;
					case "a burqa":
						t += `${he}一动，就能透过${his}的布卡看到些许晃动。`;
						break;
					case "a bra":
					case "a skimpy loincloth":
					case "a slutty klan robe":
					case "a sports bra":
					case "a striped bra":
					case "a thong":
					case "a tube top":
					case "a tube top and thong":
					case "boyshorts":
					case "cutoffs":
					case "jeans":
					case "leather pants":
					case "leather pants and a tube top":
					case "leather pants and pasties":
					case "panties":
					case "panties and pasties":
					case "pasties":
					case "sport shorts":
					case "sport shorts and a sports bra":
					case "striped underwear":
					case "slave rags":
						t += `${His} 晃动的腹部完全裸露。`;
						break;
					case "a button-up shirt and panties":
					case "a button-up shirt":
					case "a police uniform":
					case "a t-shirt":
					case "a t-shirt and jeans":
					case "a t-shirt and panties":
					case "a t-shirt and thong":
					case "an oversized t-shirt":
					case "an oversized t-shirt and boyshorts":
					case "sport shorts and a t-shirt":
						t += `每当 ${he} 移动时，都能透过 ${his} 的衬衫看到少量晃动的肉体。`;
						break;
					case "a tank-top":
					case "a tank-top and panties":
						t += `每当${he}移动时，透过${his}的背心可以看到少量晃动的肉体。`;
						break;
					case "a sweater":
					case "a sweater and panties":
					case "a sweater and cutoffs":
						t += `每当 ${he} 移动时，都能透过 ${his} 的毛衣看到少量晃动的肉体。`;
						break;
					case "a gothic lolita dress":
						t += `每当 ${he} 移动时，都能透过 ${his} 的连衣裙看到少量晃动的肉体。`;
						break;
					case "a hanbok":
						t += `每当 ${he} 移动时，都能透过 ${his} 的韩服看到少量晃动的肉体。`;
						break;
					case "a one-piece swimsuit":
						t += `透过${his}的泳装，每当${he}动起来时都能看到些许晃动的皮肉。`;
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						t += `每当${he}移动时，透过${his}的皮革服装可以看到少量晃动的肉体。`;
						break;
					case "a burkini":
						t += `${His} 的布基尼紧贴着 ${his} 巨大颤动的肚腩的褶皱和层层赘肉。`;
						break;
					case "a hijab and blouse":
						t += `每当${he}移动时，都能看到${His}巨大的肚腹在${his}裙子和衬衫下晃动着。`;
						break;
					case "a halter top dress":
						t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}巨大肚子的每一丝晃动都展露无遗。`;
						break;
					case "an evening dress":
						t += `你的目光被 ${his} 性感晚礼服吸引，落在 ${his} 的巨大肚子上。`;
						break;
					case "a ball gown":
						t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}巨大的肚腩上。`;
						break;
					case "a leotard":
						t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那巨大肚子的每一丝晃动。`;
						break;
					case "a chattel habit":
						t += `随着 ${he} 移动，${His} 巨大的肚子在垂于 ${his} 身前的布条周围晃动着。`;
						break;
					case "a bunny outfit":
						t += `${He}是穿着${his}兔装的一道风景。${His}的泰迪熊不仅遮住了${his}巨大的肚子，还把你的目光引向那里，尽管它随着${his}的每一个动作而晃动。`;
						break;
					case "attractive lingerie for a pregnant woman":
						t += `${His}硕大的肚子被${his}丝质背心温柔地衬托着。`;
						break;
					case "a maternity dress":
						t += `${His}宽松连衣裙被${his}巨型肚子撑得鼓起。`;
						break;
					case "a courtesan dress":
						t += `${His}的许多厚褶皱随着${his}的动作在薄布下晃动。`;
						break;
					case "a slutty magical girl costume":
						t += `${His}的紧身连体衣被${his}的巨大肚腹撑得鼓起，还有相当一部分从两侧溢出来。`;
						break;
					// WIP
					case "a superhero outfit":
					case "a streetwear outfit":
					case "a leather outfit":
					case "a tribal outfit":
					case "a tropical outfit":
					case "a valkyrie outfit":
					case "a coat and corset":
					case "a babydoll":
					case "a baroque dress":
					case "a country outfit":
					case "a cocktail dress":
					case "an ice queen outfit":
					case "a magical girl costume":
					case "a sundress":
					case "a red priestess outfit":
					case "an eastern european outfit":
					case "a wedding dress":
					case "an armored dress":
					case "a frilly bikini":
					case "a samba outfit":
					case "a cardigan":
					case "a turtleneck and miniskirt":
						t += `${His}服装留给人的想象空间很大。`;
						break;
					// ends WIP block
					default:
						t += `${His} 巨大、赤裸、晃动的肚腩吸引了你的目光。`;
				}
			} else if (slave.weight > 130) {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						t += `${His} 的大肚腩被紧身乳胶完美地抚平。`;
						break;
					case "conservative clothing":
						t += `${His}保守的衣着根本无法让${his}那巨大而晃动的肚腩安静下来。`;
						break;
					case "chains":
						t += `${His}的大肚子在${his}紧绷的锁链间淫荡地晃动。`;
						break;
					case "a huipil":
						t += `${His}的刺绣罩衫随着${his}的大肚子一起晃动。`;
						break;
					case "a slutty qipao":
						t += `${his}旗袍的前襟搭在${his}的大肚子上。`;
						break;
					case "uncomfortable straps":
						t += `${His}的大肚子在${his}紧绷的绑带间淫荡地晃动。`;
						break;
					case "shibari ropes":
						t += `${His}的大肚子在${his}紧绷的绳带间淫荡地晃动。`;
						break;
					case "a latex catsuit":
					case "restrictive latex":
						t += `${His}的大肚子在${his}紧身乳胶衣下毫无活动空间。`;
						break;
					case "a military uniform":
					case "a schutzstaffel uniform":
					case "a red army uniform":
					case "a mounty outfit":
					case "a confederate army uniform":
						t += `${his}紧绷夹克上的纽扣勉强挡不住${his}硕大晃动的肚子。`;
						break;
					case "a long qipao":
						t += `${his}旗袍的前襟搭在${his}的大肚子上。`;
						break;
					case "battlearmor":
						t += `${His}的大肚子在${his}紧身护甲下毫无活动空间。`;
						break;
					case "Imperial Plate":
						t += `${His}的大肚子把${his}的超重型护甲前部顶得鼓了出来。`;
						break;
					case "a dirndl":
						t += `${his}紧身连衣裙的前襟搭在${his}的大肚子上。`;
						break;
					case "lederhosen":
						t += `${his}紧绷短裤上的纽扣勉强挡不住${his}硕大晃动的肚子。`;
						break;
					case "a biyelgee costume":
						t += `${his}服装的前部搭在${his}的大肚子上。`;
						break;
					case "a nice nurse outfit":
						t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 大肚子一同晃动。`;
						break;
					case "a mini dress":
						t += `${His}紧绷的迷你裙随着${he}的动作，将${his}大肚腩上的每一丝颤动都显露出来。`;
						break;
					case "a monokini":
						t += `${His}的连体泳装拼命阻止${his}的大肚子在${he}移动时晃动。`;
						break;
					case "an apron":
						t += `随着${he}走动，${his}的围裙晃动着，一如${his}的大肚子在颤动。`;
						break;
					case "a cybersuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
						break;
					case "a tight Imperial bodysuit":
						t += `${His} 的赛博紧身衣被 ${his} 的大肚子淫荡地撑开，随着 ${he} 的动作颤巍巍地晃动着。`;
						break;
					case "a slutty maid outfit":
						t += `${His}的大肚子勉强被一件薄白衬衫遮住，衬衫随着每个动作欢快地晃动。`;
						break;
					case "a nice maid outfit":
						t += `当${he}移动时，可以看到${his}的女仆装内微微晃动。`;
						break;
					case "a penitent nuns habit":
						t += `${His} 的习惯丝毫无法阻止 ${his} 的大肚子随着 ${he} 的动作在粗布上晃动。`;
						break;
					case "clubslut netting":
						t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的大肚腩淫荡地晃动。`;
						break;
					case "a cheerleader outfit":
						t += `${His}的大肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
						break;
					case "a slave gown":
						t += `${His} 颤巍巍的大肚腩被 ${his} 的长袍轻轻拂过。`;
						break;
					case "nice business attire":
						t += `在 ${his} 夹克下可以看到 ${his} 大肚子的明显晃动。`;
						break;
					case "harem gauze":
						t += `${His}丝绸服饰和又大又晃的肚腩让${him}看起来像个肚皮舞娘。`;
						break;
					case "a comfortable bodysuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
						break;
					case "a schoolgirl outfit":
						t += `${His}的大肚腩部分被${his}的衬衫遮住，那肚腩随着每个动作欢快地晃动。`;
						break;
					case "a kimono":
						t += `每当${he}移动时，透过${his}的和服都能看到明显的晃动。`;
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						t += `每当${he}移动时，透过${his}的阿巴亚长袍都能看到明显的晃动。`;
						break;
					case "a klan robe":
						t += `每当${he}移动时，都能透过${his}的长袍看到些许晃动。`;
						break;
					case "a burqa":
						t += `每当${he}移动时，都能透过${his}的布尔卡看到些许晃动。`;
						break;
					case "a bra":
					case "a skimpy loincloth":
					case "a slutty klan robe":
					case "a sports bra":
					case "a striped bra":
					case "a thong":
					case "a tube top":
					case "a tube top and thong":
					case "boyshorts":
					case "cutoffs":
					case "jeans":
					case "leather pants":
					case "leather pants and a tube top":
					case "leather pants and pasties":
					case "panties":
					case "panties and pasties":
					case "pasties":
					case "sport shorts":
					case "sport shorts and a sports bra":
					case "striped underwear":
					case "slave rags":
						t += `${His} 晃动的腹部完全裸露。`;
						break;
					case "a button-up shirt and panties":
					case "a button-up shirt":
					case "a police uniform":
					case "a t-shirt":
					case "a t-shirt and jeans":
					case "a t-shirt and panties":
					case "a t-shirt and thong":
					case "an oversized t-shirt":
					case "an oversized t-shirt and boyshorts":
					case "sport shorts and a t-shirt":
						t += `每当 ${he} 移动时，都能透过 ${his} 的衬衫看到少量晃动的肉体。`;
						break;
					case "a tank-top":
					case "a tank-top and panties":
						t += `每当${he}移动时，透过${his}的背心可以看到少量晃动的肉体。`;
						break;
					case "a sweater":
					case "a sweater and panties":
					case "a sweater and cutoffs":
						t += `每当 ${he} 移动时，都能透过 ${his} 的毛衣看到少量晃动的肉体。`;
						break;
					case "a gothic lolita dress":
						t += `每当 ${he} 移动时，都能透过 ${his} 的连衣裙看到少量晃动的肉体。`;
						break;
					case "a hanbok":
						t += `每当 ${he} 移动时，都能透过 ${his} 的韩服看到少量晃动的肉体。`;
						break;
					case "a one-piece swimsuit":
						t += `透过${his}的泳装，每当${he}动起来时都能看到些许晃动的皮肉。`;
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						t += `每当${he}移动时，透过${his}的皮革服装可以看到少量晃动的肉体。`;
						break;
					case "a burkini":
						t += `${His} 的布基尼紧贴着 ${his} 又大又晃的肚子形状。`;
						break;
					case "a hijab and blouse":
						t += `当${he}移动时，常能看到${His}的大肚腩在${his}的裙子和衬衫下晃动。`;
						break;
					case "a halter top dress":
						t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}大肚腩的每一丝晃动都展露无遗。`;
						break;
					case "an evening dress":
						t += `你的目光被 ${his} 性感晚礼服吸引，落在 ${his} 的大肚子上。`;
						break;
					case "a ball gown":
						t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}的大肚腩上。`;
						break;
					case "a leotard":
						t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那大肚子的每一丝晃动。`;
						break;
					case "a bunny outfit":
						t += `${He} 穿着 ${his} 兔女郎装，十分惹眼。${His} 连体衣不仅收束着 ${his} 的大肚子，还把你的目光直接吸引到那里。`;
						break;
					case "attractive lingerie for a pregnant woman":
						t += `${His} 的大肚腩被 ${his} 的丝绸背心柔和地勾勒出来。`;
						break;
					case "a maternity dress":
						t += `${His}宽松连衣裙被${his}大肚子撑得鼓起。`;
						break;
					case "overalls":
						if (slave.boobs > (slave.belly + 250)) {
							t += `${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}的大胖肚子裸露在外。`;
						} else {
							t += `${slave.slaveName}肥大的肚子从${his}背带裤里挤了出来。`;
						}
						break;
					case "a courtesan dress":
						t += `${His}许多褶皱随着${his}的动作在薄布下晃动。`;
						break;
					case "a slutty magical girl costume":
						t += `${His}的窄身连体衣在${his}的大肚子周围鼓起，一部分正从两侧溢出来。`;
						break;
					// WIP
					case "a superhero outfit":
					case "a streetwear outfit":
					case "a leather outfit":
					case "a tribal outfit":
					case "a tropical outfit":
					case "a valkyrie outfit":
					case "a coat and corset":
					case "a babydoll":
					case "a baroque dress":
					case "a country outfit":
					case "a cocktail dress":
					case "an ice queen outfit":
					case "a magical girl costume":
					case "a sundress":
					case "a red priestess outfit":
					case "an eastern european outfit":
					case "a wedding dress":
					case "an armored dress":
					case "a frilly bikini":
					case "a samba outfit":
					case "a cardigan":
					case "a turtleneck and miniskirt":
						t += `${His}服装留给人的想象空间很大。`;
						break;
					// ends WIP block
					default:
						t += `${His} 赤裸硕大、晃动的肚腩吸引了你的目光。`;
				}
			} else if (slave.inflation === 2) {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						t += `${His} 套装专为便于使用${his}洞而设计。`;
						break;
					case "conservative clothing":
						t += `${His}紧绷的衬衫凸显出${his}圆润、晃荡的腹部。`;
						break;
					case "chains":
						t += `${His} 圆润晃荡的腹部从 ${his} 紧缚的锁链间鼓出。`;
						break;
					case "a slutty qipao":
						t += `${his}旗袍的前襟搭在${his}圆润、晃动的肚子上。`;
						break;
					case "uncomfortable straps":
						t += `一只钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}圆润、晃荡的腹部在钢环周围鼓出。`;
						break;
					case "attractive lingerie for a pregnant woman":
						t += `${His} 圆润、晃荡的肚子被${his}丝绸背心轻柔地勾勒出来。`;
						break;
					case "a maternity dress":
						t += `${His}的宽松连衣裙被${his}圆滚滚、晃荡作响的肚子撑起。`;
						break;
					case "shibari ropes":
						t += `${His}圆滚滚、晃荡的肚子从${his}的绳索之间鼓出。`;
						break;
					case "a latex catsuit":
					case "restrictive latex":
						t += `${His}圆滚滚、晃荡的肚子在${his}的紧身乳胶衣下看起来像个沙滩球；${his}凸出的肚脐打破了平滑感。`;
						break;
					case "a military uniform":
					case "a schutzstaffel uniform":
					case "a slutty schutzstaffel uniform":
					case "a red army uniform":
					case "a mounty outfit":
					case "a confederate army uniform":
						t += `${His}圆滚滚、晃荡的肚子绷紧了${his}夹克上的纽扣。肚子从纽扣之间微微凸出。`;
						break;
					case "a long qipao":
						t += `${his}旗袍的前襟搭在${his}圆润、晃动的肚子上。`;
						break;
					case "battlearmor":
						t += `${His}圆滚滚、晃荡的肚子从${his}的盔甲下鼓出。`;
						break;
					case "Imperial Plate":
						t += `${His} 的超重型盔甲被${his}圆鼓晃荡的肚子撑得微微鼓起。`;
						break;
					case "a dirndl":
						t += `${his}传统连衣裙的前襟搭在${his}圆滚滚、晃荡的肚子上。`;
						break;
					case "lederhosen":
						t += `${His}圆滚滚、晃荡的肚子绷紧了${his}短裤上的纽扣。肚子从纽扣上方微微凸出。`;
						break;
					case "a biyelgee costume":
						t += `${his}服装的前襟搭在${his}圆滚滚、晃荡的肚子上。`;
						break;
					case "a nice nurse outfit":
						t += `${His}圆滚滚、晃荡的肚子紧绷着${his}的护士服上衣，让${him}看起来更像产科病房的病人而不是护士。`;
						break;
					case "a mini dress":
						t += `${His} 圆润晃荡的腹部紧绷着 ${his} 迷你裙。`;
						break;
					case "a slutty maid outfit":
						t += `${His} 圆润晃荡的肚子被一件薄白衬衫部分遮住。`;
						break;
					case "a nice maid outfit":
						t += `${His} 圆鼓鼓、晃荡的肚子绷紧了 ${his} 的女仆装；${his} 凸出的肚脐从 ${his} 围裙下露了出来。`;
						break;
					case "a penitent nuns habit":
						t += `${His} 圆润、晃荡的肚子把${his}修女袍撑得鼓鼓的；看上去极为罪恶。`;
						break;
					case "clubslut netting":
						t += `${His}圆滚滚、晃荡的肚子撑紧了${his}的夜店骚货网眼装。`;
						break;
					case "a cheerleader outfit":
						t += `${His} 圆润晃荡的肚子被 ${his} 啦啦队上衣部分遮盖。`;
						break;
					case "a halter top dress":
						t += `${His}圆滚滚、晃荡的肚子撑满了${his}的挂脖连衣裙。`;
						break;
					case "an evening dress":
						t += `${His} 圆润晃荡的腹部撑满了 ${his} 晚礼服。`;
						break;
					case "a ball gown":
						t += `你的目光落在${his}圆滚滚、晃荡的肚子上，被${his}华丽的丝绸舞会礼服所吸引。`;
						break;
					case "a slave gown":
						t += `${His}圆滚滚、晃荡的肚子被${his}的礼服轻轻抚触。`;
						break;
					case "nice business attire":
						t += `${His}圆滚滚、晃荡的肚子绷紧了${his}夹克上的纽扣。肚子从纽扣之间微微凸出。`;
						break;
					case "harem gauze":
						t += `${His}的丝质服饰和圆滚滚、晃荡的肚子让${him}看起来像肚皮舞娘。那一定很有看头。`;
						break;
					case "a comfortable bodysuit":
						t += `${His} 圆滚滚、晃荡作响的肚子塞满了 ${his} 紧身连体衣。${him} 体内液体的每次晃动都十分明显。`;
						break;
					case "a schoolgirl outfit":
						t += `${His} 圆润、晃荡的肚子只被${his}衬衫遮住了一部分。`;
						break;
					case "a kimono":
						t += `${His}的和服端庄地遮掩着${his}圆鼓鼓、晃荡的腹部。`;
						break;
					case "a monokini":
						t += `${His} 连体泳衣勉强遮住 ${his} 圆滚滚、晃荡的肚子。`;
						break;
					case "overalls":
						if (slave.boobs > (slave.belly + 250)) {
							t += `${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 摇晃的 ${slave.inflationType} 填充的腹部暴露在外。`;
						} else {
							t += `${slave.slaveName}的背带裤被${his}因充满${slave.inflationType}而颤动的肚子撑得明显弯曲。`;
						}
						break;
					case "a cybersuit":
						t += `${His} 圆滚滚、晃荡作响的肚子塞满了 ${his} 紧身连体衣。${him} 体内液体的每次晃动都十分明显。`;
						break;
					case "a tight Imperial bodysuit":
						t += `${His} 赛博紧身衣被${his}圆润晃荡的肚子淫靡地撑开。`;
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						t += `${His} 圆鼓鼓、晃荡的肚子把 ${his} 的阿拉伯长袍撑了起来。`;
						break;
					case "a klan robe":
						t += `${His}圆滚滚、晃荡的肚子顶着${his}的长袍。`;
						break;
					case "a burqa":
						t += `${His}圆滚滚、晃荡的肚子顶着${his}的罩袍。`;
						break;
					case "a bra":
					case "a skimpy loincloth":
					case "a slutty klan robe":
					case "a sports bra":
					case "a striped bra":
					case "a thong":
					case "a tube top":
					case "a tube top and thong":
					case "boyshorts":
					case "cutoffs":
					case "jeans":
					case "leather pants":
					case "leather pants and a tube top":
					case "leather pants and pasties":
					case "panties":
					case "panties and pasties":
					case "pasties":
					case "sport shorts":
					case "sport shorts and a sports bra":
					case "striped underwear":
					case "slave rags":
						t += `${His} 圆鼓鼓、晃荡的肚子完全裸露着。`;
						break;
					case "a button-up shirt and panties":
					case "a button-up shirt":
					case "a police uniform":
					case "a t-shirt":
					case "a t-shirt and jeans":
					case "a t-shirt and panties":
					case "a t-shirt and thong":
					case "an oversized t-shirt":
					case "an oversized t-shirt and boyshorts":
					case "sport shorts and a t-shirt":
						t += `${His}圆滚滚、晃荡的肚子顶着${his}的衬衫。`;
						break;
					case "a tank-top":
					case "a tank-top and panties":
						t += `${His} 圆润晃荡的腹部顶着 ${his} 背心。`;
						break;
					case "a sweater":
					case "a sweater and panties":
					case "a sweater and cutoffs":
						t += `${His}圆滚滚、晃荡的肚子顶着${his}的毛衣。`;
						break;
					case "a gothic lolita dress":
						t += `${His}圆滚滚、晃荡的肚子顶着${his}的连衣裙。`;
						break;
					case "a hanbok":
						t += `${His}圆滚滚、晃荡的肚子顶着${his}的韩服。`;
						break;
					case "a one-piece swimsuit":
						t += `${His}圆滚滚、晃荡的肚子顶着${his}的泳装。`;
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						t += `${His} 圆润晃荡的腹部顶着 ${his} 皮衣。`;
						break;
					case "a burkini":
						t += `${His} 的布基尼遮盖着${his}圆润晃动的肚子。`;
						break;
					case "a hijab and blouse":
						t += `${His}的薄衬衫被撑开，以遮盖${his}圆滚滚、晃荡的肚子。`;
						break;
					case "a leotard":
						t += `${His} 圆滚滚、晃荡作响的肚子撑紧了 ${his} 紧身连衣裤。${him} 体内液体的每次晃动都十分明显。`;
						break;
					case "a chattel habit":
						t += `${His}圆滚滚、晃荡的肚子把${his}身前的那条布推向了${his}的一侧。`;
						break;
					case "a bunny outfit":
						t += `${His}圆滚滚、晃荡作响的肚子把${his}的泰迪装撑得紧绷，侧面的接缝已显出磨损的迹象。`;
						break;
					case "a toga":
						t += `${His}宽松的长袍为${his}圆润晃荡的肚子留出了充足的空间。`;
						break;
					case "a huipil":
						t += `${His} 圆滚滚、晃荡的肚子大得维皮尔衫几乎遮不住。`;
						break;
					case "a courtesan dress":
						t += `${His}圆滚滚、晃荡的肚子随着${his}的动作优雅地摇晃。`;
						break;
					case "a slutty magical girl costume":
						t += `${His}紧窄的连体衣被${his}圆鼓鼓、晃荡作响的肚子撑得鼓起；显然有什么东西曾对这个魔法${boy}为所欲为。`;
						break;
					// WIP
					case "a superhero outfit":
					case "a streetwear outfit":
					case "a leather outfit":
					case "a tribal outfit":
					case "a tropical outfit":
					case "a valkyrie outfit":
					case "a coat and corset":
					case "a babydoll":
					case "a baroque dress":
					case "a country outfit":
					case "a cocktail dress":
					case "an ice queen outfit":
					case "a magical girl costume":
					case "a sundress":
					case "a red priestess outfit":
					case "an eastern european outfit":
					case "a wedding dress":
					case "an armored dress":
					case "a frilly bikini":
					case "a samba outfit":
					case "a cardigan":
					case "a turtleneck and miniskirt":
						t += `${His}服装留给人的想象空间很大。`;
						break;
					// ends WIP block
					default:
						t += `${His} 赤裸、圆润、晃荡的肚子吸引了你的目光。`;
				}
			} else if (slave.weight >= 95) {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						t += `${His} 套装专为便于使用${his}洞而设计。`;
						break;
					case "conservative clothing":
						t += `${His}紧绷的衬衫随着${he}的动作，将${his}肥肚腩上的每一丝颤动都显露出来。`;
						break;
					case "chains":
						t += `${His}肥硕的肚子在${his}紧绷的锁链之间淫荡地晃动。`;
						break;
					case "a slutty qipao":
						t += `当${he}移动时，${his}旗袍的前部搭在${his}肥硕的肚子上，并随之晃动。`;
						break;
					case "uncomfortable straps":
						t += `${His}肥硕的肚子在${his}紧绷的带子之间淫荡地晃动。`;
						break;
					case "shibari ropes":
						t += `${His}肥硕的肚子在捆绑的绳索之间淫荡地晃动。`;
						break;
					case "a latex catsuit":
					case "restrictive latex":
						t += `${His} 肥硕的肚子在 ${his} 紧身乳胶衣下几乎毫无活动空间。`;
						break;
					case "a military uniform":
					case "a schutzstaffel uniform":
					case "a slutty schutzstaffel uniform":
					case "a red army uniform":
					case "a mounty outfit":
					case "a confederate army uniform":
						t += `${his}紧绷夹克上的纽扣几乎挡不住${his}肥胖晃动的肚子。`;
						break;
					case "a long qipao":
						t += `当${he}移动时，${his}旗袍的前部搭在${his}肥硕的肚子上，并随之晃动。`;
						break;
					case "battlearmor":
						t += `${His}护甲几乎挡不住${his}肥胖、颤动的肚腩。`;
						break;
					case "Imperial Plate":
						t += `即使是${his}的超重型护甲，也难以束缚${his}那明显隆起、颤动的肥肚子。`;
						break;
					case "a dirndl":
						t += `当${he}移动时，${his}迪恩德尔裙的前部搭在${his}肥硕的肚子上，并随之晃动。`;
						break;
					case "lederhosen":
						t += `${his}紧绷短裤上的纽扣几乎挡不住${his}肥胖晃动的肚子。`;
						break;
					case "a biyelgee costume":
						t += `当${he}移动时，${his}服装的前部搭在${his}肥硕的肚子上，并随之晃动。`;
						break;
					case "a nice nurse outfit":
						t += `${His} 手术服上衣随着 ${he} 移动，与 ${his} 肥肚子一同晃动。`;
						break;
					case "a mini dress":
						t += `${His}紧绷的迷你裙随着${he}的动作，将${his}肥肚腩上的每一丝颤动都显露出来。`;
						break;
					case "a monokini":
						t += `${His}的肥肚子从${his}连体泳衣里鼓出来，这件泳衣阻止${him}在${he}移动时晃动。`;
						break;
					case "overalls":
						if (slave.boobs > (slave.belly + 250)) {
							t += `${slave.slaveName}巨大的胸部将${his}的工装裤撑得如此之开，以至于${his}肥胖的腹部裸露在外。`;
						} else {
							t += `${slave.slaveName}的肥肚子从${his}的背带裤两侧鼓出来。`;
						}
						break;
					case "an apron":
						t += `${His} 围裙多少遮住了${his}晃动着的肥胖肚腩。`;
						break;
					case "a cybersuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
						break;
					case "a tight Imperial bodysuit":
						t += `${His} 的赛博格紧身衣被 ${his} 肥胖的肚腩淫荡地撑得紧绷，随着 ${he} 的动作不住颤动。`;
						break;
					case "a slutty maid outfit":
						t += `${His}的肥肚子被一件薄白衬衫遮住了一部分，那衬衫随着每个动作欢快地晃动。`;
						break;
					case "a nice maid outfit":
						t += `当${he}移动时，可以看到${his}的女仆装内微微晃动。`;
						break;
					case "a penitent nuns habit":
						t += `${His} 的习惯丝毫无法阻止 ${his} 的肥肚子随着 ${he} 的动作在粗布上晃动。`;
						break;
					case "clubslut netting":
						t += `${he} 移动时，${His} 的夜店荡妇网衣随着 ${his} 的肥肚腩淫荡地晃动。`;
						break;
					case "a cheerleader outfit":
						t += `${His}的肥肚子被${his}的啦啦队上衣遮住了一部分，那上衣随着每个动作欢快地晃动。`;
						break;
					case "a halter top dress":
						t += `${His}被撑紧的挂脖连衣裙随着${he}的动作，将${his}肥肚子的每一丝晃动都展露无遗。`;
						break;
					case "an evening dress":
						t += `${His}被撑紧的晚礼服随着${he}移动，显出${his}肥胖肚腩的每一次晃动。`;
						break;
					case "a ball gown":
						t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}肥胖的肚腩上。`;
						break;
					case "a slave gown":
						t += `${His}肥胖松软的肚子被${his}长袍轻柔地抚过。`;
						break;
					case "nice business attire":
						t += `在${his}的夹克下可以看到${his}肥肚子的轻微晃动。`;
						break;
					case "harem gauze":
						t += `${His}丝绸服饰和肥胖晃动的肚腩让${him}看起来像个肚皮舞娘。`;
						break;
					case "a comfortable bodysuit":
						t += `${his}紧身衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
						break;
					case "a schoolgirl outfit":
						t += `${His}肥胖的肚腩被${his}的衬衫部分遮住，衬衫随着每一个动作欢快地晃动。`;
						break;
					case "a kimono":
						t += `${he}一动，就能透过${his}的和服看到轻微晃动。`;
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						t += `${he}一动，就能透过${his}的阿巴亚长袍看到轻微晃动。`;
						break;
					case "a klan robe":
						t += `${His}的长袍遮住了${his}肥胖肚腩的晃动。`;
						break;
					case "a burqa":
						t += `${His} 布尔卡遮住了 ${his} 肥胖肚腩的晃动。`;
						break;
					case "a bra":
					case "a skimpy loincloth":
					case "a slutty klan robe":
					case "a sports bra":
					case "a striped bra":
					case "a thong":
					case "a tube top":
					case "a tube top and thong":
					case "boyshorts":
					case "cutoffs":
					case "jeans":
					case "leather pants":
					case "leather pants and a tube top":
					case "leather pants and pasties":
					case "panties":
					case "panties and pasties":
					case "pasties":
					case "sport shorts":
					case "sport shorts and a sports bra":
					case "striped underwear":
					case "slave rags":
						t += `${His} 肥胖的肚子随意晃动着。`;
						break;
					case "a button-up shirt and panties":
					case "a button-up shirt":
					case "a police uniform":
					case "a t-shirt":
					case "a t-shirt and jeans":
					case "a t-shirt and panties":
					case "a t-shirt and thong":
					case "an oversized t-shirt":
					case "an oversized t-shirt and boyshorts":
					case "sport shorts and a t-shirt":
						t += `${His} 衬衫多少遮住了${his}肥肚子晃动的样子。`;
						break;
					case "a tank-top":
					case "a tank-top and panties":
						t += `${His} 的背心几乎遮不住${his}肥胖肚腩的晃动。`;
						break;
					case "a sweater":
					case "a sweater and panties":
					case "a sweater and cutoffs":
						t += `${His} 毛衣多少遮住了${his}肥肚子晃动的样子。`;
						break;
					case "a gothic lolita dress":
						t += `${His} 连衣裙多少遮掩了 ${his} 肥胖肚腩的晃动。`;
						break;
					case "a hanbok":
						t += `${His} 韩服多少遮掩了 ${his} 肥肚子的晃动。`;
						break;
					case "a one-piece swimsuit":
						t += `${His} 泳衣几乎遮不住${his}肥肚子晃动的样子。`;
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						t += `${His}的皮革服装在一定程度上遮住了${his}肥胖肚子的晃动。`;
						break;
					case "a burkini":
						t += `${His} 布基尼紧贴着 ${his} 肥胖肚腩的轮廓。`;
						break;
					case "a hijab and blouse":
						t += `${His}朴素的裙子和上衣因${his}肥大的肚子而鼓起。`;
						break;
					case "a leotard":
						t += `${his}紧身连体衣的紧绷面料在${he}移动时显露出${his}那肥肚子的每一丝晃动。`;
						break;
					case "a chattel habit":
						t += `${His} 的肥肚子随着 ${he} 的动作，在垂于 ${his} 身前的那条布带周围晃动。`;
						break;
					case "a bunny outfit":
						t += `${He}穿着${his}兔女郎装，真是道风景。${his}肥硕肚子的前部被${his}泰迪熊挡住，但其余部分随着${his}每一个动作都淫荡地晃动着。`;
						break;
					case "a toga":
						t += `${His}的托加长袍随着${his}胖乎乎的身体在里面移动而宽松地左右摇摆。`;
						break;
					case "a huipil":
						t += `${His} 轻薄的维皮尔衫遮不住 ${his} 丰满的身材，除非 ${he} 站着一动不动。`;
						break;
					case "a courtesan dress":
						t += `${His}的肚子在${his}连衣裙的薄布下颤动着。`;
						break;
					case "a slutty magical girl costume":
						t += `${His}的紧身连体衣勉强兜住${his}的肚腩。`;
						break;
					// WIP
					case "a superhero outfit":
					case "a streetwear outfit":
					case "a leather outfit":
					case "a tribal outfit":
					case "a tropical outfit":
					case "a valkyrie outfit":
					case "a coat and corset":
					case "a babydoll":
					case "a baroque dress":
					case "a country outfit":
					case "a cocktail dress":
					case "an ice queen outfit":
					case "a magical girl costume":
					case "a sundress":
					case "a red priestess outfit":
					case "an eastern european outfit":
					case "a wedding dress":
					case "an armored dress":
					case "a frilly bikini":
					case "a samba outfit":
					case "a cardigan":
					case "a turtleneck and miniskirt":
						t += `${His}服装留给人的想象空间很大。`;
						break;
					// ends WIP block
					default:
						t += `${His} 赤裸、晃动着的肥胖肚腩吸引了你的目光。`;
				}
			} else if (slave.inflation === 1) {
				switch (slave.clothes) {
					case "a Fuckdoll suit":
						t += `${His} 套装专为便于使用${his}洞而设计。`;
						break;
					case "conservative clothing":
						t += `${His} 的衬衫因${his}鼓胀的肚子而隆起。`;
						break;
					case "chains":
						t += `${His}鼓胀的肚子在${his}紧缚的锁链之间鼓起。`;
						break;
					case "a slutty qipao":
						t += `${his} 旗袍的前襟覆在 ${his} 隆起的大肚子上。`;
						break;
					case "uncomfortable straps":
						t += `一个钢环套在${his}的肚脐周围，由紧绷的带子固定。${His}胀大的肚子在带子周围鼓出。`;
						break;
					case "shibari ropes":
						t += `${His}膨胀的肚子从${his}绳索之间鼓出来。`;
						break;
					case "a latex catsuit":
					case "restrictive latex":
						t += `${His}鼓胀的肚子在${his}紧身乳胶衣下鼓起。`;
						break;
					case "a military uniform":
					case "a schutzstaffel uniform":
					case "a slutty schutzstaffel uniform":
					case "a red army uniform":
					case "a mounty outfit":
						t += `${His} 胀大的肚子撑起了 ${his} 制服上衣。`;
						break;
					case "a confederate army uniform":
						t += `${His}膨胀的腹部顶起了${his}制服。`;
						break;
					case "a long qipao":
						t += `${his} 旗袍的前襟覆在 ${his} 隆起的大肚子上。`;
						break;
					case "battlearmor":
						t += `${His}膨胀的腹部顶起了${his}盔甲。`;
						break;
					case "Imperial Plate":
						t += `${His} 的超重型装甲被 ${his} 膨胀的肚子微微撑起。`;
						break;
					case "a dirndl":
						t += `${his}连衣裙的前襟搭在${his}胀大的肚子上方。`;
						break;
					case "lederhosen":
						t += `${His}膨胀的腹部顶起了${his}皮短裤。`;
						break;
					case "a biyelgee costume":
						t += `${his}服装的前襟搭在${his}鼓胀的腹部上。`;
						break;
					case "a nice nurse outfit":
						t += `${His} 鼓胀的肚子透过 ${his} 的洗手衣清晰可见。`;
						break;
					case "a mini dress":
						t += `${His}鼓胀的肚子撑起${his}紧身迷你裙。`;
						break;
					case "a slutty maid outfit":
						t += `${His}鼓胀的肚子撑起${his}薄薄的白色衬衫。`;
						break;
					case "a nice maid outfit":
						t += `${His}膨胀的肚子被${his}女仆装遮住。`;
						break;
					case "a penitent nuns habit":
						t += `${His}膨胀的腹部顶起了${his}修女服。`;
						break;
					case "attractive lingerie for a pregnant woman":
						t += `${His} 鼓胀的肚子被 ${his} 的丝绸背心轻轻衬托着。`;
						break;
					case "a maternity dress":
						t += `${His} 的宽松连衣裙遮住了${his}胀大的肚子。`;
						break;
					case "clubslut netting":
						t += `${His}鼓胀的肚子撑满了${his}夜店骚货网眼衣。`;
						break;
					case "a cheerleader outfit":
						t += `${His} 鼓胀的肚子从 ${his} 啦啦队上衣下露出来。`;
						break;
					case "a halter top dress":
						t += `${His}鼓胀的肚子顶起${his}挂脖连衣裙。`;
						break;
					case "an evening dress":
						t += `${His} 胀大的肚子撑起了 ${his} 晚礼服。`;
						break;
					case "a ball gown":
						t += `你的目光被${his}华丽的丝绸舞会礼服吸引到${his}膨胀的肚子上。`;
						break;
					case "a slave gown":
						t += `${His}膨胀的肚子被${his}长裙轻轻抚过。`;
						break;
					case "nice business attire":
						t += `${His} 胀大的肚子撑起了 ${his} 西装外套。`;
						break;
					case "harem gauze":
						t += `${His} 丝绸服装和鼓起的肚子让 ${him} 看起来像个肚皮舞者。`;
						break;
					case "a comfortable bodysuit":
						t += `${His}膨胀的腹部撑满了${his}紧身连体衣。`;
						break;
					case "a schoolgirl outfit":
						t += `${His}膨胀的肚子从${his}衬衫下露出来。`;
						break;
					case "a kimono":
						t += `${His} 的和服端庄地遮住了${his}胀大的肚子。`;
						break;
					case "a monokini":
						t += `${His}单件式比基尼勉强遮住${his}膨胀的肚子。`;
						break;
					case "overalls":
						if (slave.boobs > (slave.belly + 250)) {
							t += `${slave.slaveName}的大乳房将${his}的工装裤撑得如此之开，以至于${his}${slave.inflationType}-肿胀的腹部暴露在外。`;
						} else {
							t += `${slave.slaveName}因${slave.inflationType}而肿胀的肚子把${his}背带裤的前襟撑得鼓鼓的。`;
						}
						break;
					case "a cybersuit":
						t += `${His}膨胀的腹部撑满了${his}紧身连体衣。`;
						break;
					case "a tight Imperial bodysuit":
						t += `${His} 赛博紧身衣被 ${his} 鼓胀的肚子淫荡地撑开。`;
						break;
					case "a hijab and abaya":
					case "a niqab and abaya":
						t += `${His} 胀大的肚子轻轻顶起 ${his} 阿巴亚长袍。`;
						break;
					case "a klan robe":
						t += `${His} 的长袍完全遮住了 ${his} 隆起的肚子。`;
						break;
					case "a burqa":
						t += `${His} 的罩袍完全遮住了${his}鼓胀的肚子。`;
						break;
					case "a bra":
					case "a skimpy loincloth":
					case "a slutty klan robe":
					case "a sports bra":
					case "a striped bra":
					case "a thong":
					case "a tube top":
					case "a tube top and thong":
					case "boyshorts":
					case "cutoffs":
					case "jeans":
					case "leather pants":
					case "leather pants and a tube top":
					case "leather pants and pasties":
					case "panties":
					case "panties and pasties":
					case "pasties":
					case "sport shorts":
					case "sport shorts and a sports bra":
					case "striped underwear":
					case "slave rags":
						t += `${His} 膨胀的腹部完全裸露着。`;
						break;
					case "a button-up shirt and panties":
					case "a button-up shirt":
					case "a police uniform":
					case "a t-shirt":
					case "a t-shirt and jeans":
					case "a t-shirt and panties":
					case "a t-shirt and thong":
					case "an oversized t-shirt":
					case "an oversized t-shirt and boyshorts":
					case "sport shorts and a t-shirt":
						t += `${His} 的衬衫完全遮住了 ${his} 隆起的肚子。`;
						break;
					case "a tank-top":
					case "a tank-top and panties":
						t += `${His}背心完全遮住了${his}隆起的小腹。`;
						break;
					case "a sweater":
					case "a sweater and panties":
					case "a sweater and cutoffs":
						t += `${His} 的毛衣完全遮住了 ${his} 隆起的肚子。`;
						break;
					case "a gothic lolita dress":
						t += `${His} 连衣裙完全遮住了 ${his} 胀大的肚子。`;
						break;
					case "a hanbok":
						t += `${His}的韩服完全遮掩了${his}鼓胀的肚子。`;
						break;
					case "a one-piece swimsuit":
						t += `${His} 的泳装完全遮住了 ${his} 隆起的肚子。`;
						break;
					case "a nice pony outfit":
					case "a slutty pony outfit":
						t += `${His}的皮装完全遮住了${his}鼓胀的腹部。`;
						break;
					case "a burkini":
						t += `${His} 胀大的肚子让 ${his} 布基尼微微隆起。`;
						break;
					case "a hijab and blouse":
						t += `${His}膨胀的肚子轻轻撑圆${his}衬衫和裙子。`;
						break;
					case "a leotard":
						t += `${His} 膨胀的腹部塞满了${his}紧身衣。`;
						break;
					case "a chattel habit":
						t += `${His} 鼓胀的肚子在${his}身前的布条下显露出来。`;
						break;
					case "a bunny outfit":
						t += `${His} 膨胀的腹部塞满了${his}连体睡衣。`;
						break;
					case "a toga":
						t += `${His}的托加袍非常宽松，几乎看不出${his}胀大的肚子。`;
						break;
					case "a huipil":
						t += `${His} 鼓胀的肚子从${his}惠皮尔衫两侧露了出来。`;
						break;
					case "a courtesan dress":
						t += `${His} 胀大的肚子让 ${his} 连衣裙微微隆起。`;
						break;
					case "a slutty magical girl costume":
						t += `${His}的窄身连体衣紧紧贴着${his}膨胀的肚子；是不是有什么东西对这只魔法${boy}为所欲为了？`;
						break;
					// WIP
					case "a superhero outfit":
					case "a streetwear outfit":
					case "a leather outfit":
					case "a tribal outfit":
					case "a tropical outfit":
					case "a valkyrie outfit":
					case "a coat and corset":
					case "a babydoll":
					case "a baroque dress":
					case "a country outfit":
					case "a cocktail dress":
					case "an ice queen outfit":
					case "a magical girl costume":
					case "a sundress":
					case "a red priestess outfit":
					case "an eastern european outfit":
					case "a wedding dress":
					case "an armored dress":
					case "a frilly bikini":
					case "a samba outfit":
					case "a cardigan":
					case "a turtleneck and miniskirt":
						t += `${His}服装留给人的想象空间很大。`;
						break;
					// ends WIP block
					default:
						t += `${His}膨胀的腹部吸引了你的目光。`;
				}
			}
		}

		return t;
	}

	/** Generate vagina text for a given slave
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function vaginaWatch(slave) {
		const {
			he, him, his,
			He, His,
		} = getPronouns(slave);

		target = "fVagina";
		// Desc dick and vag
		t += App.Desc.crotch(slave);
		t += ` `;
		t += App.Desc.vagina(slave);
		t += ` `;
		switch (slave.clothes) {
			case "a Fuckdoll suit":
				t += `${His} 套装专为便于使用${his}洞而设计。`;
				break;
			case "uncomfortable straps":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且在她们之间，那枚巨大的环套在${his}的两性生殖器上，闪闪发光。`;
				} else if (slave.dick !== 0) {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且环绕在 ${his} 阴茎基部的戒指在他们之间闪闪发光。`;
				} else {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且在她们之间，环绕着 ${his} 阴道的戒指闪闪发光。`;
				}
				break;
			case "shibari ropes":
				t += `${His} 绳索紧紧勒着 `;
				if (hasBothLegs(slave)) {
					t += `between ${his} legs, `;
				} else {
					t += `along ${his} perineum, `;
				}
				t += `当${he}移动时紧贴${him}。`;
				break;
			case "restrictive latex":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}的阴茎和阴道从乳胶中一个大洞里突出来。`;
				} else if (slave.dick !== 0) {
					t += `${His} 的阴茎从乳胶中的一处破洞中伸出来。`;
				} else {
					t += `作为……之海中仅有的岛屿之一 `;
					if (!(slave.clothingBaseColor)) {
						t += `black `;
					}
					t += `乳胶，${his}的阴道非常引人注目。`;
				}
				break;
			case "attractive lingerie for a pregnant woman":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}那条漂亮的内裤完全无法约束${his}那巨大的阴茎和睾丸，它们肆无忌惮地弹动着，嘲弄着${his}那可爱的外表。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}漂亮的内裤完全无法束缚${his}巨大的阴茎，它在嘲弄${his}美丽外表的同时，肆意地摇晃着。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}漂亮的内裤努力抑制着${his}的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 漂亮的内裤优雅地遮盖着 ${his} 的女性私处。`;
				}
				break;
			case "kitty lingerie":
				if (slave.dick > 5) {
					t += `当${he}移动时，${his}巨大的阴茎从${his}的内裤顶部凸现出来。`;
				} else if (slave.dick > 3) {
					t += `当 ${he} 移动时，${his} 大阴茎在 ${his} 的内裤中鼓起。`;
				} else if ((slave.dick > 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}的丝绸内裤优雅地覆盖着${his}的双性生殖器。`;
				} else if (slave.dick > 0) {
					t += `当 ${he} 移动时，${his} 丝绸内裤优雅地覆盖着 ${his} 的阴茎。`;
				} else if (slave.dick !== -1) {
					t += `随着 ${he} 移动，${his} 丝绸内裤优雅地遮盖着 ${his} 的女性私处。`;
				} else {
					t += `当${he}移动时，${his}的丝绸内裤优雅地覆盖着${his}的空虚阴部。`;
				}
				break;
			case "a maternity dress":
				if (slave.dick > 2) {
					t += `随着${he}移动，某个东西不时顶起${his}连衣裙的前部。`;
				} else {
					t += `${His}宽松的连衣裙完全看不出里面藏着什么。`;
				}
				break;
			case "stretch pants and a crop-top":
				if (slave.dick > 2) {
					t += `随着${he}移动，某个东西不时顶起${his}裤子的前部。`;
				} else {
					t += `${His}紧身裤几乎不给人留想象空间。`;
				}
				break;
			case "attractive lingerie":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}漂亮的g-string完全无法约束${his}巨大的阴茎和睾丸，它们淫荡地弹跳着，嘲弄着${his}可爱的外表。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}那条漂亮的丁字裤完全无法束缚住${his}那巨大的阴茎，它在${his}可爱的外表前肆意摇晃着，显得格外淫秽。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}漂亮的丁字裤努力地试图束缚住${his}的两性生殖器。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}漂亮的丁字裤难以抑制${his}的阴茎。`;
				} else {
					t += `随着${he}移动，${his}漂亮的丁字裤优雅地遮住${his}的女性部位。`;
				}
				break;
			case "a slutty maid outfit":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `${His} 的围裙前面剪得非常短。${His} 的鸡鸡和睾丸太大，以至于 ${he} 从 ${his} 的围裙下摆露了出来。`;
				} else if (slave.dick > 4) {
					t += `${His}的围裙前面裁得很短。${His}的阴茎太大了，下半截都垂在${his}衣服外面。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的围裙前面剪得非常短，露出 ${his} 悬垂的阴茎，偶尔还隐约露出一些别的东西。`;
				} else if (slave.dick !== 0) {
					t += `${His} 的围裙前面剪得非常短，经常露出 ${his} 悬垂的阴茎。`;
				} else {
					t += `${His}的围裙前摆裁得很短，偶尔会露出${his}的私处。`;
				}
				break;
			case "a nice maid outfit":
				if (slave.dick > 4) {
					t += `随着${he}走动，某个巨大的东西顶在${his}的围裙前方隆起。`;
				} else if (slave.dick > 1) {
					t += `随着${he}移动，某个东西顶着${his}围裙的前部。`;
				} else {
					t += `${His}围裙完全看不出其后藏着什么。`;
				}
				break;
			case "a hijab and abaya":
			case "a niqab and abaya":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器使 ${his} 的阿巴亚前部隆起，随着 ${he} 的移动。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器完全被 ${his} 的阿巴亚遮住了。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎在 ${he} 移动时使 ${his} 的阿巴亚前部鼓起。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎完全被 ${his} 阿巴亚遮住了。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 阴道完全被 ${his} 阿巴亚遮住了。`;
				} else {
					t += `${His} 的无特征生殖器完全被 ${his} 的阿巴亚遮住了。`;
				}
				break;
			case "a klan robe":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器使 ${his} 的长袍在前方隆起，随着 ${he} 的移动。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器完全被 ${his} 的长袍遮住了。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎在 ${he} 移动时使 ${his} 的长袍前部鼓起。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎完全被 ${his} 长袍遮住了。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 阴道被 ${his} 的长袍完全遮住了。`;
				} else {
					t += `${His} 的无特征生殖器完全被 ${his} 的长袍遮住了。`;
				}
				break;
			case "overalls":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的工作服前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的工装裤。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的工装裤前部露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的工装裤中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}背带裤紧勒着${his}阴唇。`;
				} else {
					t += `${His} 工装裤紧贴着 ${his} 无特色的阴部。`;
				}
				break;
			case "a monokini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的比基尼前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的比基尼。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的单件泳衣前部露出来，当 ${he} 移动时。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的比基尼中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 连体泳衣在 ${he} 移动时紧贴着 ${his} 的阴唇。`;
				} else {
					t += `${His} 的比基尼紧贴着 ${his} 无特色的生殖器区域，随着 ${he} 的动作而贴合。`;
				}
				break;
			case "an apron":
				if (slave.dick > 4) {
					t += `${he}移动时，${His}阴茎有时会在${his}的围裙上顶出鼓包。`;
				} else if ((slave.dick > 0) && (slave.vagina > -1)) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的两性生殖器。`;
				} else if (slave.dick > 0) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的阴茎。`;
				} else if (slave.vagina > -1) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 无特征的阴部。`;
				} else {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的阴道。`;
				}
				break;
			case "a cybersuit":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的连体衣前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的身体服。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的身体服前面露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的连体泳衣中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}的连体衣在${he}移动时紧贴着${his}的阴唇。`;
				} else {
					t += `当 ${he} 移动时，${His} 连体衣紧贴着 ${his} 毫无特征的裆部。`;
				}
				break;
			case "a tight Imperial bodysuit":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的连体衣前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的身体服。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的身体服前面露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的连体泳衣中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}的连体衣在${he}移动时紧贴着${his}的阴唇。`;
				} else {
					t += `当 ${he} 移动时，${His} 连体衣紧贴着 ${his} 毫无特征的裆部。`;
				}
				break;
			case "a string bikini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}丁字裤完全无法束缚住${his}的两性生殖器。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}的丁字裤难以抑制${his}的双性生殖器。`;
				} else if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}的丁字裤完全无法约束${his}巨大的阴茎，偶尔还会给${his}巨大的睾丸带来一阵刺痛。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}丁字裤完全无法束缚住${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}那条非常白色的丁字裤努力地试图控制住${his}的阴茎，这使得${his}的淫荡程度随着阴茎的逃脱而增加。`;
				} else {
					t += `随着${he}移动，${his}的丁字裤勒进${his}的阴唇之间。`;
				}
				break;
			case "a nipple bikini":
				if (slave.dick > 4) {
					t += `当${he}移动时，${his}比基尼下装完全无法束缚住${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，你的目光会被${his}比基尼泳裤上的凸起吸引。`;
				} else if (slave.vagina !== 0) {
					t += `随着 ${he} 移动，${his} 比基尼泳裤恰到好处地贴合着 ${his} 的阴唇。`;
				} else {
					t += `随着${he}移动，${his}的比基尼下装顺滑地遮住${his}毫无特征的胯部。`;
				}
				break;
			case "a scalemail bikini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}鳞片铠甲的底裤无法遮掩${his}的双性生殖器。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}鳞片铠甲的底裤无法遮掩${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 鳞片铠甲底裤覆盖了 ${his} 的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 的鳞甲下装遮掩了一切。`;
				}
				break;
			case "striped panties":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}可爱的内裤无法遮掩${his}的双性生殖器。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}可爱的内裤无法遮掩${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 可爱的内裤遮住了 ${his} 的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 可爱的内裤遮掩了一切。`;
				}
				break;
			case "clubslut netting":
				if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 的光秃的阴茎在 ${his} 的网中摆动，穿过它的洞。`;
				} else if (slave.vagina !== -1) {
					t += `当${he}移动时，${his}裸露的阴道从${his}的网状物中洞口处诱惑着。`;
				} else {
					t += `当 ${he} 移动时，${his} 网状织物展示了 ${his} 无特征的阴部。`;
				}
				break;
			case "a cheerleader outfit":
				if (slave.dick !== 0) {
					t += `随着${he}的动作，${his}的短百褶啦啦队裙被某个东西向前弹起 `;
					if (hasBothLegs(slave)) {
						t += `between ${his} 双腿。`;
					} else {
						t += `at ${his} crotch.`;
					}
				} else {
					t += `随着${he}走动，${his}的短百褶啦啦队裙展示着${his}的臀部。`;
				}
				break;
			case "cutoffs and a t-shirt":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `${his} 的毛边短裤前面鼓起一大包。`;
				} else if (slave.dick > 1) {
					t += `在${his}剪短裤的前端有一处鼓起。`;
				} else {
					t += `${His}毛边短裤诱人地遮住${his}前部。`;
				}
				break;
			case "spats and a tank top":
				if (slave.dick > 4) {
					t += `${His}的紧身裤有一个引人注目的大凸起，在${he}走动时看起来很不舒服。`;
				} else if (slave.dick > 1) {
					t += `当${he}动起来时，有东西在${his}紧身裤的紧绷处鼓起。`;
				} else {
					t += `${His}紧身短裤紧贴着${his}的裆部，随着${he}移动。`;
				}
				break;
			case "a slutty outfit":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `为了今天的性感装扮，${he}选择了破洞的牛仔短裤，那些破洞诱人的暗示着${he}非常不寻常 `;
					if (hasBothLegs(slave)) {
						t += `between the legs.`;
					} else {
						t += `down there.`;
					}
				} else if (slave.dick > 2) {
					t += `今天放荡的装扮中，${he}选择了破洞的牛仔短裤，短得让${his}的大阴茎偶尔会露出来并摇晃着自由摆动。`;
				} else if (slave.dick !== 0) {
					t += `为了今天的贱女装扮，${he}选择了破洞的牛仔短裤，这些破洞诱人的暗示着${he}拥有除了阴道之外的东西 `;
					if (hasBothLegs(slave)) {
						t += `between the legs.`;
					} else {
						t += `down there.`;
					}
				} else {
					t += `为了今天的性感装扮，${he}选择了紧身的破洞短裤，以至于${he}的阴毛非常明显。`;
				}
				break;
			case "a slave gown":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He} 穿着一件专为截肢者设计的可爱“连衣裙”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 奢华的连衣裙几乎无法遮掩想象；毫无疑问 ${his} 的阴毛裸露在裙下，而 ${his} 的阴茎则撑起了布料，随着 ${he} 的动作起伏.`;
				} else if (slave.dick !== 0) {
					t += `${His}的华丽连衣裙几乎没有留下什么想象空间；当${he}移动时，${his}的阴茎撑起了布料。`;
				} else {
					t += `${His}华丽的连衣裙几乎不给想象力留下空间；可以肯定的是，${his}的阴道在裙子下是裸露的`;
				}
				break;
			case "a halter top dress":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“美丽吊带上衣连衣裙”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 美丽的吊带装几乎完美地围绕着 ${him}，但 ${his} 的阴茎随着 ${he} 的移动而撑起了布料。`;
				} else if (slave.dick !== 0) {
					t += `${His} 美丽的吊带装几乎完美地围绕着 ${him}；但 ${his} 的阴茎随着 ${he} 的移动而撑起了布料。`;
				} else {
					t += `${His} 漂亮的挂脖连衣裙几乎是紧贴 ${him} 的身形雕塑而成。`;
				}
				break;
			case "an evening dress":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“性感晚礼服”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}性感晚礼服几乎完美地贴合着${him}，但${his}的阴茎撑起了布料，随着${he}的移动而起伏。`;
				} else if (slave.dick !== 0) {
					t += `${His}性感晚礼服几乎完美地贴合着${him}；但${his}的阴茎撑起了布料，随着${he}的移动。`;
				} else {
					t += `${His} 性感的晚礼服几乎是贴合 ${him} 的身形雕琢而成。`;
				}
				break;
			case "a ball gown":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“华美丝绸舞会礼服”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}华丽的丝绸礼服披在${him}身上，但${his}的阴茎随着${he}的移动撑开了布料`;
				} else if (slave.dick !== 0) {
					t += `${His}华丽的丝绸礼服披在${him}身上；但${his}的阴茎随着${he}的移动撑开了布料`;
				} else {
					t += `${His}华美的丝绸舞会礼服裹在${him}身上。`;
				}
				break;
			case "slutty business attire":
				if (slave.dick > 4) {
					t += `随着${he}走动，某个巨大的东西把${his}的短裙前方撑起。`;
				} else if (slave.dick > 1) {
					t += `当${he}移动时，有东西抵在${his}短裙的前面。`;
				} else {
					t += `${His} 短裙完全看不出后面藏着什么。`;
				}
				break;
			case "a fallen nuns habit":
				if (slave.dick > 0) {
					t += `${His}的荡妇修女装让${his}的阴茎可以肆无忌惮地摇晃。`;
				} else {
					t += `${His} 的荡妇修女装让 ${his} 的阴道完全且亵渎地裸露出来。`;
				}
				break;
			case "a chattel habit":
				t += `${His} 的奴隶服立刻醒目地表明 ${his} 的性身份，令人鼓舞。`;
				break;
			case "a penitent nuns habit":
				if (slave.dick > 0) {
					t += `${He}带着痛苦的谨慎挪动，拼命避免${his}粗糙的修女服把${his}的阴茎磨破。`;
				} else {
					t += `${He} 以痛苦的谨慎移动，拼命试图让 ${his} 粗糙的习惯不要磨得 ${his} 的阴部生疼。`;
				}
				break;
			case "nice business attire":
				if (slave.dick > 4) {
					t += `随着${he}移动，某个巨大的东西顶起了${his}裙子的前部。`;
				} else if (slave.dick > 1) {
					t += `随着${he}移动，某个东西顶着${his}裙子的前部。`;
				} else {
					t += `不同寻常的是，${his} 那件商务风格的裙子完全看不出背后有什么。`;
				}
				break;
			case "a slutty nurse outfit":
				t += `${His}紧身裙前面总是快要往上滑。`;
				break;
			case "a schoolgirl outfit":
				t += `${His}的女生校裙太短了，前面随时都会往上缩。`;
				break;
			case "a kimono":
				t += `${His} 腰带端庄地遮住了 ${his} 前部。`;
				break;
			case "a burqa":
				t += `${His} 的罩袍在${he}移动时微微飘动。`;
				break;
			case "a bra":
			case "a button-up shirt":
			case "a sweater":
			case "a tank-top":
			case "a tube top":
			case "a striped bra":
			case "a sports bra":
			case "a t-shirt":
			case "an oversized t-shirt":
				t += `${His} 的服装让 ${his} 的生殖器裸露且可见。`;
				break;
			case "a button-up shirt and panties":
			case "a slutty klan robe":
			case "a sweater and panties":
			case "a tank-top and panties":
			case "an oversized t-shirt and boyshorts":
			case "a t-shirt and jeans":
			case "boyshorts":
			case "cutoffs":
			case "leather pants and pasties":
			case "leather pants":
			case "panties":
			case "sport shorts and a t-shirt":
			case "a t-shirt and panties":
			case "panties and pasties":
			case "striped underwear":
			case "sport shorts and a sports bra":
			case "jeans":
			case "a sweater and cutoffs":
			case "leather pants and a tube top":
			case "sport shorts":
				t += `${His} 的衣物紧贴着 ${his} 的生殖器轮廓。`;
				break;
			case "a gothic lolita dress":
				t += `${His} 连衣裙的下摆垂到 ${his} 大腿中部。`;
				break;
			case "a hanbok":
				t += `${His} 韩服随着${he}的动作微微飘荡。`;
				break;
			case "a one-piece swimsuit":
				t += `${His}的泳衣紧贴着${his}生殖器的轮廓。`;
				break;
			case "a police uniform":
				t += `${His}的裤子紧贴着${his}生殖器的轮廓。`;
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
				t += `${His} 的皮革服装紧紧贴合 ${his} 生殖器的轮廓。`;
				break;
			case "a skimpy loincloth":
				t += `${His} 的简陋腰布经常露出 ${his} 裸露的生殖器。`;
				break;
			case "a burkini":
				t += `${His}的保守泳装包括一件长及${his}大腿中部的上衣。`;
				break;
			case "a hijab and blouse":
				t += `${His} 的长裙随着${he}的动作飘动。`;
				break;
			case "battledress":
				t += `${His} 工装裤实用但不好看。`;
				break;
			case "a comfortable bodysuit":
				if (slave.dick !== 0) {
					t += `${His} 的紧身衣展现出每一处 `;
					if (V.showInches === 2) {
						t += `inch `;
					} else {
						t += `centimeter `;
					}
					t += `当${he}移动时${his}的阴茎。`;
				} else {
					t += `${His}的连体衣在${he}移动时展示出${his}的女性私处。`;
				}
				break;
			case "a leotard":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${He}的${his} erection被紧紧地藏在${his} leotard的紧身材料下，竖直向上隆起。`;
				} else if (slave.dick > 0) {
					t += `${his}紧身衣的紧绷材质在${he}移动时紧贴${his}柔软的性器，使其显得更小。`;
				} else {
					t += `${his}紧身衣的薄裆片在${he}移动时偶尔会往上滑入${his}的阴唇之间。`;
				}
				break;
			case "a bunny outfit":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${He}不自在地扭动着，好像${his}连体内衣的剪裁不太适合${he}前面的状况。`;
				} else if (slave.dick > 0) {
					t += `${His} 泰迪睡衣剪裁得当，足以尽量淡化 ${he} 并非天生女性这一事实。`;
				} else {
					t += `当 ${he} 移动时，${his} 兔子装的缎面材质只微微露出诱人的阴毛。`;
				}
				break;
			case "harem gauze":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器通过覆盖它们的薄纱清晰可见。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎透过覆盖它的薄纱清晰可见。`;
				} else {
					t += `${His} 肉体显然可以通过覆盖它的薄纱清晰地看到。`;
				}
				break;
			case "pasties":
				t += `${His} 的裆部遮羞贴随着 ${him} 移动，十分惹眼。`;
				break;
			case "slutty jewelry":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的轻链腰带在 ${his} 的腹部挂着一个淫秽的装饰物；每走一步，它的重量都会将它拉向 ${his} 的两性生殖器。`;
				} else if (slave.dick !== 0) {
					t += `${His} 轻型锁链腰带在 ${his} 肚子上有一个淫秽的装饰物；它的重量使它随着每一步向下拉向 ${his} 阴茎的基部。`;
				} else {
					t += `${His}的轻链条腰带在${his}的肚子上方挂着一个淫秽的小饰物；每走一步，它的重量都会把它向下拉向${his}的阴阜。`;
				}
				break;
			case "a t-shirt and thong":
			case "a thong":
			case "a tube top and thong":
				t += `你能清楚地看到 ${his} `;
				if (slave.dick > 5) {
					t += `丁字裤和从里面露出来的巨大阴茎。`;
				} else if (slave.dick > 3) {
					t += `通和那条逃脱了束缚的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `随着${he}的动作，丁字裤鼓胀起来。`;
				} else {
					t += `随着${he}移动的丁字裤。`;
				}
				break;
			case "a bimbo outfit":
				t += `${His}的迷你裙短得会把目光直接引向${his} `;
				if (slave.dick > 5) {
					t += `丁字裤和从里面露出来的巨大阴茎。`;
				} else if (slave.dick > 3) {
					t += `通和那条逃脱了束缚的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `bulging thong.`;
				} else {
					t += `exposed thong.`;
				}
				break;
			case "a courtesan dress":
				t += `${He}简直是在乞求被摊开，好让${his}的裙子能够“绽放”。`;
				break;
			case "slave rags":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${His} 件破布无法遮掩 ${his} 的勃起，并已滑到一侧。`;
				} else if (slave.dick > 5) {
					t += `${His} 的破布太短，无法遮住 ${his} 的阴茎，目光自然被吸引到那里。`;
				} else {
					t += `${His}的破布常常滑到一边，露出一瞥${his}的`;
					if ((slave.dick !== 0) && (slave.vagina !== -1)) {
						t += `hermaphroditic genitalia.`;
					} else if (slave.dick !== 0) {
						t += `penis.`;
					} else if (slave.vagina !== -1) {
						t += `小穴。`;
					} else {
						t += `featureless crotch.`;
					}
				}
				break;
			case "a slutty magical girl costume":
				t += `在 ${his} 的裙子下，${his} 的紧身衣紧紧包裹着 ${his} `;
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `两性生殖器，展示每一个细节。`;
				} else if (slave.dick !== 0) {
					t += `阴茎，展示每一个细节。`;
				} else if (slave.vagina !== -1) {
					t += `阴道，展示每一个细节。`;
				} else {
					t += `featureless crotch.`;
				}
				break;
			// WIP
			case "a superhero outfit":
			case "a streetwear outfit":
			case "a leather outfit":
			case "a tribal outfit":
			case "a tropical outfit":
			case "a valkyrie outfit":
			case "a coat and corset":
			case "a babydoll":
			case "a baroque dress":
			case "a country outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a red priestess outfit":
			case "an eastern european outfit":
			case "a wedding dress":
			case "an armored dress":
			case "a frilly bikini":
			case "a samba outfit":
			case "a cardigan":
			case "a turtleneck and miniskirt":
				t += `${His}服装留给人的想象空间很大。`;
				break;
			// ends WIP block
			default:
				if (slave.chastityVagina) {
					t += `${His}贞操带保护${him}免受常规性交。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `你清楚地看到 ${his} 的阴茎和阴道：现代手术的奇迹之作。`;
				} else if (slave.dick !== 0) {
					t += `你看到了 ${his} 的阴茎。`;
				} else {
					t += `你看到了 ${his} 的阴道。`;
				}
		}
		if (dildoLength(slave) > 1) {
			t += `随着${he}的每一次动作，${his}的 dildo 移动，从${his}的胃部隆起。`;
			if (plugLength(slave) > 1) {
				t += `在它旁边，由于${his}额外长的肛塞而造成第二个隆起。`;
			}
		} else if (plugLength(slave) > 1) {
			t += `随着${he}的每一次动作，${his}的臀 plug 移动，从${his}的胃部隆起。`;
		}

		return t;
	}

	/** Generate dick text for a given slave focused on penetrative sex
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function dickWatch(slave) {
		const {
			he, him, his,
			He, His,
		} = getPronouns(slave);

		target = "fDick";
		// Desc dick and vag
		t += App.Desc.crotch(slave);
		t += ` `;
		t += App.Desc.dick(slave);
		t += ` `;
		switch (slave.clothes) {
			case "a Fuckdoll suit":
				t += `${His} 套装专为便于使用${his}洞而设计。`;
				break;
			case "uncomfortable straps":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且在她们之间，那枚巨大的环套在${his}的两性生殖器上，闪闪发光。`;
				} else if (slave.dick !== 0) {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且环绕在 ${his} 阴茎基部的戒指在他们之间闪闪发光。`;
				} else {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且在她们之间，环绕着 ${his} 阴道的戒指闪闪发光。`;
				}
				break;
			case "shibari ropes":
				t += `${His} 绳索紧紧勒着 `;
				if (hasBothLegs(slave)) {
					t += `between ${his} legs, `;
				} else {
					t += `along ${his} perineum, `;
				}
				t += `当${he}移动时紧贴${him}。`;
				break;
			case "restrictive latex":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}的阴茎和阴道从乳胶中一个大洞里突出来。`;
				} else if (slave.dick !== 0) {
					t += `${His} 的阴茎从乳胶中的一处破洞中伸出来。`;
				} else {
					t += `作为……之海中仅有的岛屿之一 `;
					if (!(slave.clothingBaseColor)) {
						t += `black `;
					}
					t += `乳胶，${his}的阴道非常引人注目。`;
				}
				break;
			case "attractive lingerie for a pregnant woman":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}那条漂亮的内裤完全无法约束${his}那巨大的阴茎和睾丸，它们肆无忌惮地弹动着，嘲弄着${his}那可爱的外表。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}漂亮的内裤完全无法束缚${his}巨大的阴茎，它在嘲弄${his}美丽外表的同时，肆意地摇晃着。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}漂亮的内裤努力抑制着${his}的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 漂亮的内裤优雅地遮盖着 ${his} 的女性私处。`;
				}
				break;
			case "kitty lingerie":
				if (slave.dick > 5) {
					t += `当${he}移动时，${his}巨大的阴茎从${his}的内裤顶部凸现出来。`;
				} else if (slave.dick > 3) {
					t += `当 ${he} 移动时，${his} 大阴茎在 ${his} 的内裤中鼓起。`;
				} else if ((slave.dick > 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}的丝绸内裤优雅地覆盖着${his}的双性生殖器。`;
				} else if (slave.dick > 0) {
					t += `当 ${he} 移动时，${his} 丝绸内裤优雅地覆盖着 ${his} 的阴茎。`;
				} else if (slave.dick !== -1) {
					t += `随着 ${he} 移动，${his} 丝绸内裤优雅地遮盖着 ${his} 的女性私处。`;
				} else {
					t += `当${he}移动时，${his}的丝绸内裤优雅地覆盖着${his}的空虚阴部。`;
				}
				break;
			case "a maternity dress":
				if (slave.dick > 2) {
					t += `随着${he}移动，某个东西不时顶起${his}连衣裙的前部。`;
				} else {
					t += `${His}宽松的连衣裙完全看不出里面藏着什么。`;
				}
				break;
			case "stretch pants and a crop-top":
				if (slave.dick > 2) {
					t += `随着${he}移动，某个东西不时顶起${his}裤子的前部。`;
				} else {
					t += `${His}紧身裤几乎不给人留想象空间。`;
				}
				break;
			case "attractive lingerie":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}漂亮的g-string完全无法约束${his}巨大的阴茎和睾丸，它们淫荡地弹跳着，嘲弄着${his}可爱的外表。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}那条漂亮的丁字裤完全无法束缚住${his}那巨大的阴茎，它在${his}可爱的外表前肆意摇晃着，显得格外淫秽。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}漂亮的丁字裤努力地试图束缚住${his}的两性生殖器。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}漂亮的丁字裤难以抑制${his}的阴茎。`;
				} else {
					t += `随着${he}移动，${his}漂亮的丁字裤优雅地遮住${his}的女性部位。`;
				}
				break;
			case "a slutty maid outfit":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `${His} 的围裙前面剪得非常短。${His} 的鸡鸡和睾丸太大，以至于 ${he} 从 ${his} 的围裙下摆露了出来。`;
				} else if (slave.dick > 4) {
					t += `${His}的围裙前面裁得很短。${His}的阴茎太大了，下半截都垂在${his}衣服外面。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的围裙前面剪得非常短，露出 ${his} 悬垂的阴茎，偶尔还隐约露出一些别的东西。`;
				} else if (slave.dick !== 0) {
					t += `${His} 的围裙前面剪得非常短，经常露出 ${his} 悬垂的阴茎。`;
				} else {
					t += `${His}的围裙前摆裁得很短，偶尔会露出${his}的私处。`;
				}
				break;
			case "a nice maid outfit":
				if (slave.dick > 4) {
					t += `随着${he}走动，某个巨大的东西顶在${his}的围裙前方隆起。`;
				} else if (slave.dick > 1) {
					t += `随着${he}移动，某个东西顶着${his}围裙的前部。`;
				} else {
					t += `${His}围裙完全看不出其后藏着什么。`;
				}
				break;
			case "a hijab and abaya":
			case "a niqab and abaya":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器使 ${his} 的阿巴亚前部隆起，随着 ${he} 的移动。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器完全被 ${his} 的阿巴亚遮住了。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎在 ${he} 移动时使 ${his} 的阿巴亚前部鼓起。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎完全被 ${his} 阿巴亚遮住了。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 阴道完全被 ${his} 阿巴亚遮住了。`;
				} else {
					t += `${His} 的无特征生殖器完全被 ${his} 的阿巴亚遮住了。`;
				}
				break;
			case "a klan robe":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器使 ${his} 的长袍在前方隆起，随着 ${he} 的移动。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器完全被 ${his} 的长袍遮住了。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎在 ${he} 移动时使 ${his} 的长袍前部鼓起。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎完全被 ${his} 长袍遮住了。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 阴道被 ${his} 的长袍完全遮住了。`;
				} else {
					t += `${His} 的无特征生殖器完全被 ${his} 的长袍遮住了。`;
				}
				break;
			case "overalls":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的工作服前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的工装裤。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的工装裤前部露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的工装裤中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}背带裤紧勒着${his}阴唇。`;
				} else {
					t += `${His} 工装裤紧贴着 ${his} 无特色的阴部。`;
				}
				break;
			case "a monokini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的比基尼前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的比基尼。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的单件泳衣前部露出来，当 ${he} 移动时。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的比基尼中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 连体泳衣在 ${he} 移动时紧贴着 ${his} 的阴唇。`;
				} else {
					t += `${His} 的比基尼紧贴着 ${his} 无特色的生殖器区域，随着 ${he} 的动作而贴合。`;
				}
				break;
			case "an apron":
				if (slave.dick > 4) {
					t += `${he}移动时，${His}阴茎有时会在${his}的围裙上顶出鼓包。`;
				} else if ((slave.dick > 0) && (slave.vagina > -1)) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的两性生殖器。`;
				} else if (slave.dick > 0) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的阴茎。`;
				} else if (slave.vagina > -1) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 无特征的阴部。`;
				} else {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的阴道。`;
				}
				break;
			case "a cybersuit":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的连体衣前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的身体服。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的身体服前面露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的连体泳衣中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}的连体衣在${he}移动时紧贴着${his}的阴唇。`;
				} else {
					t += `当 ${he} 移动时，${His} 连体衣紧贴着 ${his} 毫无特征的裆部。`;
				}
				break;
			case "a tight Imperial bodysuit":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的连体衣前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的身体服。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的身体服前面露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的连体泳衣中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}的连体衣在${he}移动时紧贴着${his}的阴唇。`;
				} else {
					t += `当 ${he} 移动时，${His} 连体衣紧贴着 ${his} 毫无特征的裆部。`;
				}
				break;
			case "a string bikini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}丁字裤完全无法束缚住${his}的两性生殖器。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}的丁字裤难以抑制${his}的双性生殖器。`;
				} else if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}的丁字裤完全无法约束${his}巨大的阴茎，偶尔还会给${his}巨大的睾丸带来一阵刺痛。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}丁字裤完全无法束缚住${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}那条非常白色的丁字裤努力地试图控制住${his}的阴茎，这使得${his}的淫荡程度随着阴茎的逃脱而增加。`;
				} else {
					t += `随着${he}移动，${his}的丁字裤勒进${his}的阴唇之间。`;
				}
				break;
			case "a nipple bikini":
				if (slave.dick > 4) {
					t += `当${he}移动时，${his}比基尼下装完全无法束缚住${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，你的目光会被${his}比基尼泳裤上的凸起吸引。`;
				} else if (slave.vagina !== 0) {
					t += `随着 ${he} 移动，${his} 比基尼泳裤恰到好处地贴合着 ${his} 的阴唇。`;
				} else {
					t += `随着${he}移动，${his}的比基尼下装顺滑地遮住${his}毫无特征的胯部。`;
				}
				break;
			case "a scalemail bikini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}鳞片铠甲的底裤无法遮掩${his}的双性生殖器。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}鳞片铠甲的底裤无法遮掩${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 鳞片铠甲底裤覆盖了 ${his} 的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 的鳞甲下装遮掩了一切。`;
				}
				break;
			case "striped panties":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}可爱的内裤无法遮掩${his}的双性生殖器。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}可爱的内裤无法遮掩${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 可爱的内裤遮住了 ${his} 的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 可爱的内裤遮掩了一切。`;
				}
				break;
			case "clubslut netting":
				if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 的光秃的阴茎在 ${his} 的网中摆动，穿过它的洞。`;
				} else if (slave.vagina !== -1) {
					t += `当${he}移动时，${his}裸露的阴道从${his}的网状物中洞口处诱惑着。`;
				} else {
					t += `当 ${he} 移动时，${his} 网状织物展示了 ${his} 无特征的阴部。`;
				}
				break;
			case "a cheerleader outfit":
				if (slave.dick !== 0) {
					t += `随着${he}的动作，${his}的短百褶啦啦队裙被某个东西向前弹起 `;
					if (hasBothLegs(slave)) {
						t += `between ${his} 双腿。`;
					} else {
						t += `at ${his} crotch.`;
					}
				} else {
					t += `随着${he}走动，${his}的短百褶啦啦队裙展示着${his}的臀部。`;
				}
				break;
			case "cutoffs and a t-shirt":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `${his} 的毛边短裤前面鼓起一大包。`;
				} else if (slave.dick > 1) {
					t += `在${his}剪短裤的前端有一处鼓起。`;
				} else {
					t += `${His}毛边短裤诱人地遮住${his}前部。`;
				}
				break;
			case "spats and a tank top":
				if (slave.dick > 4) {
					t += `${His}的紧身裤有一个引人注目的大凸起，在${he}走动时看起来很不舒服。`;
				} else if (slave.dick > 1) {
					t += `当${he}动起来时，有东西在${his}紧身裤的紧绷处鼓起。`;
				} else {
					t += `${His}紧身短裤紧贴着${his}的裆部，随着${he}移动。`;
				}
				break;
			case "a slutty outfit":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `为了今天的性感装扮，${he}选择了破洞的牛仔短裤，那些破洞诱人的暗示着${he}非常不寻常 `;
					if (hasBothLegs(slave)) {
						t += `between the legs.`;
					} else {
						t += `down there.`;
					}
				} else if (slave.dick > 2) {
					t += `今天放荡的装扮中，${he}选择了破洞的牛仔短裤，短得让${his}的大阴茎偶尔会露出来并摇晃着自由摆动。`;
				} else if (slave.dick !== 0) {
					t += `为了今天的贱女装扮，${he}选择了破洞的牛仔短裤，这些破洞诱人的暗示着${he}拥有除了阴道之外的东西 `;
					if (hasBothLegs(slave)) {
						t += `between the legs.`;
					} else {
						t += `down there.`;
					}
				} else {
					t += `为了今天的性感装扮，${he}选择了紧身的破洞短裤，以至于${he}的阴毛非常明显。`;
				}
				break;
			case "a slave gown":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He} 穿着一件专为截肢者设计的可爱“连衣裙”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 奢华的连衣裙几乎无法遮掩想象；毫无疑问 ${his} 的阴毛裸露在裙下，而 ${his} 的阴茎则撑起了布料，随着 ${he} 的动作起伏.`;
				} else if (slave.dick !== 0) {
					t += `${His}的华丽连衣裙几乎没有留下什么想象空间；当${he}移动时，${his}的阴茎撑起了布料。`;
				} else {
					t += `${His}华丽的连衣裙几乎不给想象力留下空间；可以肯定的是，${his}的阴道在裙子下是裸露的`;
				}
				break;
			case "a halter top dress":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“美丽吊带上衣连衣裙”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 美丽的吊带装几乎完美地围绕着 ${him}，但 ${his} 的阴茎随着 ${he} 的移动而撑起了布料。`;
				} else if (slave.dick !== 0) {
					t += `${His} 美丽的吊带装几乎完美地围绕着 ${him}；但 ${his} 的阴茎随着 ${he} 的移动而撑起了布料。`;
				} else {
					t += `${His} 漂亮的挂脖连衣裙几乎是紧贴 ${him} 的身形雕塑而成。`;
				}
				break;
			case "an evening dress":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“性感晚礼服”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}性感晚礼服几乎完美地贴合着${him}，但${his}的阴茎撑起了布料，随着${he}的移动而起伏。`;
				} else if (slave.dick !== 0) {
					t += `${His}性感晚礼服几乎完美地贴合着${him}；但${his}的阴茎撑起了布料，随着${he}的移动。`;
				} else {
					t += `${His} 性感的晚礼服几乎是贴合 ${him} 的身形雕琢而成。`;
				}
				break;
			case "a ball gown":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“华美丝绸舞会礼服”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}华丽的丝绸礼服披在${him}身上，但${his}的阴茎随着${he}的移动撑开了布料`;
				} else if (slave.dick !== 0) {
					t += `${His}华丽的丝绸礼服披在${him}身上；但${his}的阴茎随着${he}的移动撑开了布料`;
				} else {
					t += `${His}华美的丝绸舞会礼服裹在${him}身上。`;
				}
				break;
			case "slutty business attire":
				if (slave.dick > 4) {
					t += `随着${he}走动，某个巨大的东西把${his}的短裙前方撑起。`;
				} else if (slave.dick > 1) {
					t += `当${he}移动时，有东西抵在${his}短裙的前面。`;
				} else {
					t += `${His} 短裙完全看不出后面藏着什么。`;
				}
				break;
			case "a fallen nuns habit":
				if (slave.dick > 0) {
					t += `${His}的荡妇修女装让${his}的阴茎可以肆无忌惮地摇晃。`;
				} else {
					t += `${His} 的荡妇修女装让 ${his} 的阴道完全且亵渎地裸露出来。`;
				}
				break;
			case "a chattel habit":
				t += `${His} 的奴隶服立刻醒目地表明 ${his} 的性身份，令人鼓舞。`;
				break;
			case "a penitent nuns habit":
				if (slave.dick > 0) {
					t += `${He}带着痛苦的谨慎挪动，拼命避免${his}粗糙的修女服把${his}的阴茎磨破。`;
				} else {
					t += `${He} 以痛苦的谨慎移动，拼命试图让 ${his} 粗糙的习惯不要磨得 ${his} 的阴部生疼。`;
				}
				break;
			case "nice business attire":
				if (slave.dick > 4) {
					t += `随着${he}移动，某个巨大的东西顶起了${his}裙子的前部。`;
				} else if (slave.dick > 1) {
					t += `随着${he}移动，某个东西顶着${his}裙子的前部。`;
				} else {
					t += `不同寻常的是，${his} 那件商务风格的裙子完全看不出背后有什么。`;
				}
				break;
			case "a slutty nurse outfit":
				t += `${His}紧身裙前面总是快要往上滑。`;
				break;
			case "a schoolgirl outfit":
				t += `${His}的女生校裙太短了，前面随时都会往上缩。`;
				break;
			case "a kimono":
				t += `${His} 腰带端庄地遮住了 ${his} 前部。`;
				break;
			case "a burqa":
				t += `${His} 的罩袍在${he}移动时微微飘动。`;
				break;
			case "a bra":
			case "a button-up shirt":
			case "a sweater":
			case "a tank-top":
			case "a tube top":
			case "a striped bra":
			case "a sports bra":
			case "a t-shirt":
			case "an oversized t-shirt":
				t += `${His} 的服装让 ${his} 的生殖器裸露且可见。`;
				break;
			case "a button-up shirt and panties":
			case "a slutty klan robe":
			case "a sweater and panties":
			case "a tank-top and panties":
			case "an oversized t-shirt and boyshorts":
			case "a t-shirt and jeans":
			case "boyshorts":
			case "cutoffs":
			case "leather pants and pasties":
			case "leather pants":
			case "panties":
			case "sport shorts and a t-shirt":
			case "a t-shirt and panties":
			case "panties and pasties":
			case "striped underwear":
			case "sport shorts and a sports bra":
			case "jeans":
			case "a sweater and cutoffs":
			case "leather pants and a tube top":
			case "sport shorts":
				t += `${His} 的衣物紧贴着 ${his} 的生殖器轮廓。`;
				break;
			case "a gothic lolita dress":
				t += `${His} 连衣裙的下摆垂到 ${his} 大腿中部。`;
				break;
			case "a hanbok":
				t += `${His} 韩服随着${he}的动作微微飘荡。`;
				break;
			case "a one-piece swimsuit":
				t += `${His}的泳衣紧贴着${his}生殖器的轮廓。`;
				break;
			case "a police uniform":
				t += `${His}的裤子紧贴着${his}生殖器的轮廓。`;
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
				t += `${His} 的皮革服装紧紧贴合 ${his} 生殖器的轮廓。`;
				break;
			case "a skimpy loincloth":
				t += `${His} 的简陋腰布经常露出 ${his} 裸露的生殖器。`;
				break;
			case "a burkini":
				t += `${His}的保守泳装包括一件长及${his}大腿中部的上衣。`;
				break;
			case "a hijab and blouse":
				t += `${His} 的长裙随着${he}的动作飘动。`;
				break;
			case "battledress":
				t += `${His} 工装裤实用但不好看。`;
				break;
			case "a comfortable bodysuit":
				if (slave.dick !== 0) {
					t += `${His} 的紧身衣展现出每一处 `;
					if (V.showInches === 2) {
						t += `inch `;
					} else {
						t += `centimeter `;
					}
					t += `当${he}移动时${his}的阴茎。`;
				} else {
					t += `${His}的连体衣在${he}移动时展示出${his}的女性私处。`;
				}
				break;
			case "a leotard":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${He}的${his} erection被紧紧地藏在${his} leotard的紧身材料下，竖直向上隆起。`;
				} else if (slave.dick > 0) {
					t += `${his}紧身衣的紧绷材质在${he}移动时紧贴${his}柔软的性器，使其显得更小。`;
				} else {
					t += `${his}紧身衣的薄裆片在${he}移动时偶尔会往上滑入${his}的阴唇之间。`;
				}
				break;
			case "a bunny outfit":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${He}不自在地扭动着，好像${his}连体内衣的剪裁不太适合${he}前面的状况。`;
				} else if (slave.dick > 0) {
					t += `${His} 泰迪睡衣剪裁得当，足以尽量淡化 ${he} 并非天生女性这一事实。`;
				} else {
					t += `当 ${he} 移动时，${his} 兔子装的缎面材质只微微露出诱人的阴毛。`;
				}
				break;
			case "harem gauze":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器通过覆盖它们的薄纱清晰可见。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎透过覆盖它的薄纱清晰可见。`;
				} else {
					t += `${His} 肉体显然可以通过覆盖它的薄纱清晰地看到。`;
				}
				break;
			case "pasties":
				t += `${His} 的裆部遮羞贴随着 ${him} 移动，十分惹眼。`;
				break;
			case "slutty jewelry":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的轻链腰带在 ${his} 的腹部挂着一个淫秽的装饰物；每走一步，它的重量都会将它拉向 ${his} 的两性生殖器。`;
				} else if (slave.dick !== 0) {
					t += `${His} 轻型锁链腰带在 ${his} 肚子上有一个淫秽的装饰物；它的重量使它随着每一步向下拉向 ${his} 阴茎的基部。`;
				} else {
					t += `${His}的轻链条腰带在${his}的肚子上方挂着一个淫秽的小饰物；每走一步，它的重量都会把它向下拉向${his}的阴阜。`;
				}
				break;
			case "a t-shirt and thong":
			case "a thong":
			case "a tube top and thong":
				t += `你能清楚地看到 ${his} `;
				if (slave.dick > 5) {
					t += `丁字裤和从里面露出来的巨大阴茎。`;
				} else if (slave.dick > 3) {
					t += `通和那条逃脱了束缚的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `随着${he}的动作，丁字裤鼓胀起来。`;
				} else {
					t += `随着${he}移动的丁字裤。`;
				}
				break;
			case "a bimbo outfit":
				t += `${His}的迷你裙短得会把目光直接引向${his} `;
				if (slave.dick > 5) {
					t += `丁字裤和从里面露出来的巨大阴茎。`;
				} else if (slave.dick > 3) {
					t += `通和那条逃脱了束缚的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `bulging thong.`;
				} else {
					t += `exposed thong.`;
				}
				break;
			case "a courtesan dress":
				t += `${He}简直是在乞求被摊开，好让${his}的裙子能够“绽放”。`;
				break;
			case "slave rags":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${His} 件破布无法遮掩 ${his} 的勃起，并已滑到一侧。`;
				} else if (slave.dick > 5) {
					t += `${His} 的破布太短，无法遮住 ${his} 的阴茎，目光自然被吸引到那里。`;
				} else {
					t += `${His}的破布常常滑到一边，露出一瞥${his}的`;
					if ((slave.dick !== 0) && (slave.vagina !== -1)) {
						t += `hermaphroditic genitalia.`;
					} else if (slave.dick !== 0) {
						t += `penis.`;
					} else if (slave.vagina !== -1) {
						t += `小穴。`;
					} else {
						t += `featureless crotch.`;
					}
				}
				break;
			case "a slutty magical girl costume":
				t += `在 ${his} 的裙子下，${his} 的紧身衣紧紧包裹着 ${his} `;
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `两性生殖器，展示每一个细节。`;
				} else if (slave.dick !== 0) {
					t += `阴茎，展示每一个细节。`;
				} else if (slave.vagina !== -1) {
					t += `阴道，展示每一个细节。`;
				} else {
					t += `featureless crotch.`;
				}
				break;
			// WIP
			case "a superhero outfit":
			case "a streetwear outfit":
			case "a leather outfit":
			case "a tribal outfit":
			case "a tropical outfit":
			case "a valkyrie outfit":
			case "a coat and corset":
			case "a babydoll":
			case "a baroque dress":
			case "a country outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a red priestess outfit":
			case "an eastern european outfit":
			case "a wedding dress":
			case "an armored dress":
			case "a frilly bikini":
			case "a samba outfit":
			case "a cardigan":
			case "a turtleneck and miniskirt":
				t += `${His}服装留给人的想象空间很大。`;
				break;
			// ends WIP block
			default:
				if (slave.chastityVagina) {
					t += `${His}贞操带保护${him}免受常规性交。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `你清楚地看到 ${his} 的阴茎和阴道：现代手术的奇迹之作。`;
				} else if (slave.dick !== 0) {
					t += `你看到了 ${his} 的阴茎。`;
				} else {
					t += `你看到了 ${his} 的阴道。`;
				}
		}
		if (dildoLength(slave) > 1) {
			t += `随着${he}的每一次动作，${his}的 dildo 移动，从${his}的胃部隆起。`;
			if (plugLength(slave) > 1) {
				t += `在它旁边，由于${his}额外长的肛塞而造成第二个隆起。`;
			}
		} else if (plugLength(slave) > 1) {
			t += `随着${he}的每一次动作，${his}的臀 plug 移动，从${his}的胃部隆起。`;
		}

		return t;
	}

	/** Generate dick text for a given slave focused on oral sex
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function suckDickWatch(slave) {
		const {
			he, him, his,
			He, His,
		} = getPronouns(slave);

		target = "fSuckDick";
		// Desc dick and vag
		t += App.Desc.crotch(slave);
		t += ` `;
		t += App.Desc.dick(slave);
		t += ` `;
		switch (slave.clothes) {
			case "a Fuckdoll suit":
				t += `${His}套装专门设计用来鼓励使用${his}的孔洞和阴茎。`;
				break;
			case "uncomfortable straps":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且在她们之间，那枚巨大的环套在${his}的两性生殖器上，闪闪发光。`;
				} else if (slave.dick !== 0) {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且环绕在 ${his} 阴茎基部的戒指在他们之间闪闪发光。`;
				} else {
					t += `A strap passes `;
					if (hasBothLegs(slave)) {
						t += `between ${his} legs, `;
					} else {
						t += `along ${his} perineum, `;
					}
					t += `并且在她们之间，环绕着 ${his} 阴道的戒指闪闪发光。`;
				}
				break;
			case "shibari ropes":
				t += `${His} 绳索紧紧勒着 `;
				if (hasBothLegs(slave)) {
					t += `between ${his} legs, `;
				} else {
					t += `along ${his} perineum, `;
				}
				t += `当${he}移动时紧贴${him}。`;
				break;
			case "restrictive latex":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}的阴茎和阴道从乳胶中一个大洞里突出来。`;
				} else if (slave.dick !== 0) {
					t += `${His} 的阴茎从乳胶中的一处破洞中伸出来。`;
				} else {
					t += `作为……之海中仅有的岛屿之一 `;
					if (!(slave.clothingBaseColor)) {
						t += `black `;
					}
					t += `乳胶，${his}的阴道非常引人注目。`;
				}
				break;
			case "attractive lingerie for a pregnant woman":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}那条漂亮的内裤完全无法约束${his}那巨大的阴茎和睾丸，它们肆无忌惮地弹动着，嘲弄着${his}那可爱的外表。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}漂亮的内裤完全无法束缚${his}巨大的阴茎，它在嘲弄${his}美丽外表的同时，肆意地摇晃着。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}漂亮的内裤努力抑制着${his}的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 漂亮的内裤优雅地遮盖着 ${his} 的女性私处。`;
				}
				break;
			case "kitty lingerie":
				if (slave.dick > 5) {
					t += `当${he}移动时，${his}巨大的阴茎从${his}的内裤顶部凸现出来。`;
				} else if (slave.dick > 3) {
					t += `当 ${he} 移动时，${his} 大阴茎在 ${his} 的内裤中鼓起。`;
				} else if ((slave.dick > 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}的丝绸内裤优雅地覆盖着${his}的双性生殖器。`;
				} else if (slave.dick > 0) {
					t += `当 ${he} 移动时，${his} 丝绸内裤优雅地覆盖着 ${his} 的阴茎。`;
				} else if (slave.dick !== -1) {
					t += `随着 ${he} 移动，${his} 丝绸内裤优雅地遮盖着 ${his} 的女性私处。`;
				} else {
					t += `当${he}移动时，${his}的丝绸内裤优雅地覆盖着${his}的空虚阴部。`;
				}
				break;
			case "a maternity dress":
				if (slave.dick > 2) {
					t += `随着${he}移动，某个东西不时顶起${his}连衣裙的前部。`;
				} else {
					t += `${His}宽松的连衣裙完全看不出里面藏着什么。`;
				}
				break;
			case "stretch pants and a crop-top":
				if (slave.dick > 2) {
					t += `随着${he}移动，某个东西不时顶起${his}裤子的前部。`;
				} else {
					t += `${His}紧身裤几乎不给人留想象空间。`;
				}
				break;
			case "attractive lingerie":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}漂亮的g-string完全无法约束${his}巨大的阴茎和睾丸，它们淫荡地弹跳着，嘲弄着${his}可爱的外表。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}那条漂亮的丁字裤完全无法束缚住${his}那巨大的阴茎，它在${his}可爱的外表前肆意摇晃着，显得格外淫秽。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}漂亮的丁字裤努力地试图束缚住${his}的两性生殖器。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}漂亮的丁字裤难以抑制${his}的阴茎。`;
				} else {
					t += `随着${he}移动，${his}漂亮的丁字裤优雅地遮住${his}的女性部位。`;
				}
				break;
			case "a slutty maid outfit":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `${His} 的围裙前面剪得非常短。${His} 的鸡鸡和睾丸太大，以至于 ${he} 从 ${his} 的围裙下摆露了出来。`;
				} else if (slave.dick > 4) {
					t += `${His}的围裙前面裁得很短。${His}的阴茎太大了，下半截都垂在${his}衣服外面。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的围裙前面剪得非常短，露出 ${his} 悬垂的阴茎，偶尔还隐约露出一些别的东西。`;
				} else if (slave.dick !== 0) {
					t += `${His} 的围裙前面剪得非常短，经常露出 ${his} 悬垂的阴茎。`;
				} else {
					t += `${His}的围裙前摆裁得很短，偶尔会露出${his}的私处。`;
				}
				break;
			case "a nice maid outfit":
				if (slave.dick > 4) {
					t += `随着${he}走动，某个巨大的东西顶在${his}的围裙前方隆起。`;
				} else if (slave.dick > 1) {
					t += `随着${he}移动，某个东西顶着${his}围裙的前部。`;
				} else {
					t += `${His}围裙完全看不出其后藏着什么。`;
				}
				break;
			case "a hijab and abaya":
			case "a niqab and abaya":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器使 ${his} 的阿巴亚前部隆起，随着 ${he} 的移动。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器完全被 ${his} 的阿巴亚遮住了。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎在 ${he} 移动时使 ${his} 的阿巴亚前部鼓起。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎完全被 ${his} 阿巴亚遮住了。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 阴道完全被 ${his} 阿巴亚遮住了。`;
				} else {
					t += `${His} 的无特征生殖器完全被 ${his} 的阿巴亚遮住了。`;
				}
				break;
			case "a klan robe":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器使 ${his} 的长袍在前方隆起，随着 ${he} 的移动。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器完全被 ${his} 的长袍遮住了。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎在 ${he} 移动时使 ${his} 的长袍前部鼓起。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎完全被 ${his} 长袍遮住了。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 阴道被 ${his} 的长袍完全遮住了。`;
				} else {
					t += `${His} 的无特征生殖器完全被 ${his} 的长袍遮住了。`;
				}
				break;
			case "overalls":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的工作服前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的工装裤。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的工装裤前部露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的工装裤中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}背带裤紧勒着${his}阴唇。`;
				} else {
					t += `${His} 工装裤紧贴着 ${his} 无特色的阴部。`;
				}
				break;
			case "a monokini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的比基尼前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的比基尼。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的单件泳衣前部露出来，当 ${he} 移动时。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的比基尼中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His} 连体泳衣在 ${he} 移动时紧贴着 ${his} 的阴唇。`;
				} else {
					t += `${His} 的比基尼紧贴着 ${his} 无特色的生殖器区域，随着 ${he} 的动作而贴合。`;
				}
				break;
			case "an apron":
				if (slave.dick > 4) {
					t += `${he}移动时，${His}阴茎有时会在${his}的围裙上顶出鼓包。`;
				} else if ((slave.dick > 0) && (slave.vagina > -1)) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的两性生殖器。`;
				} else if (slave.dick > 0) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的阴茎。`;
				} else if (slave.vagina > -1) {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 无特征的阴部。`;
				} else {
					t += `${His} 的围裙如果 ${he} 移动太快，会暴露 ${his} 的阴道。`;
				}
				break;
			case "a cybersuit":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的连体衣前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的身体服。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的身体服前面露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的连体泳衣中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}的连体衣在${he}移动时紧贴着${his}的阴唇。`;
				} else {
					t += `当 ${he} 移动时，${His} 连体衣紧贴着 ${his} 毫无特征的裆部。`;
				}
				break;
			case "a tight Imperial bodysuit":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器从${his}的连体衣前部鼓出来，当${he}移动时。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的两性生殖器有时会随着 ${he} 的动作鼓起 ${his} 的身体服。`;
				} else if (slave.dick > 4) {
					t += `${His} 的阴茎从 ${his} 的身体服前面露出来，随着 ${he} 的移动。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${His}的阴茎有时会从${his}的连体泳衣中鼓起。`;
				} else if (slave.vagina !== -1) {
					t += `${His}的连体衣在${he}移动时紧贴着${his}的阴唇。`;
				} else {
					t += `当 ${he} 移动时，${His} 连体衣紧贴着 ${his} 毫无特征的裆部。`;
				}
				break;
			case "a string bikini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}丁字裤完全无法束缚住${his}的两性生殖器。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}的丁字裤难以抑制${his}的双性生殖器。`;
				} else if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `当${he}移动时，${his}的丁字裤完全无法约束${his}巨大的阴茎，偶尔还会给${his}巨大的睾丸带来一阵刺痛。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}丁字裤完全无法束缚住${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，${his}那条非常白色的丁字裤努力地试图控制住${his}的阴茎，这使得${his}的淫荡程度随着阴茎的逃脱而增加。`;
				} else {
					t += `随着${he}移动，${his}的丁字裤勒进${his}的阴唇之间。`;
				}
				break;
			case "a nipple bikini":
				if (slave.dick > 4) {
					t += `当${he}移动时，${his}比基尼下装完全无法束缚住${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当${he}移动时，你的目光会被${his}比基尼泳裤上的凸起吸引。`;
				} else if (slave.vagina !== 0) {
					t += `随着 ${he} 移动，${his} 比基尼泳裤恰到好处地贴合着 ${his} 的阴唇。`;
				} else {
					t += `随着${he}移动，${his}的比基尼下装顺滑地遮住${his}毫无特征的胯部。`;
				}
				break;
			case "a scalemail bikini":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}鳞片铠甲的底裤无法遮掩${his}的双性生殖器。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}鳞片铠甲的底裤无法遮掩${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 鳞片铠甲底裤覆盖了 ${his} 的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 的鳞甲下装遮掩了一切。`;
				}
				break;
			case "striped panties":
				if ((slave.dick > 4) && (slave.vagina !== -1)) {
					t += `当${he}移动时，${his}可爱的内裤无法遮掩${his}的双性生殖器。`;
				} else if (slave.dick > 4) {
					t += `当${he}移动时，${his}可爱的内裤无法遮掩${his}巨大的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 可爱的内裤遮住了 ${his} 的阴茎。`;
				} else {
					t += `随着 ${he} 移动，${his} 可爱的内裤遮掩了一切。`;
				}
				break;
			case "clubslut netting":
				if (slave.dick !== 0) {
					t += `当 ${he} 移动时，${his} 的光秃的阴茎在 ${his} 的网中摆动，穿过它的洞。`;
				} else if (slave.vagina !== -1) {
					t += `当${he}移动时，${his}裸露的阴道从${his}的网状物中洞口处诱惑着。`;
				} else {
					t += `当 ${he} 移动时，${his} 网状织物展示了 ${his} 无特征的阴部。`;
				}
				break;
			case "a cheerleader outfit":
				if (slave.dick !== 0) {
					t += `随着${he}的动作，${his}的短百褶啦啦队裙被某个东西向前弹起 `;
					if (hasBothLegs(slave)) {
						t += `between ${his} 双腿。`;
					} else {
						t += `at ${his} crotch.`;
					}
				} else {
					t += `随着${he}走动，${his}的短百褶啦啦队裙展示着${his}的臀部。`;
				}
				break;
			case "cutoffs and a t-shirt":
				if ((slave.dick > 4) && (slave.balls > 3)) {
					t += `${his} 的毛边短裤前面鼓起一大包。`;
				} else if (slave.dick > 1) {
					t += `在${his}剪短裤的前端有一处鼓起。`;
				} else {
					t += `${His}毛边短裤诱人地遮住${his}前部。`;
				}
				break;
			case "spats and a tank top":
				if (slave.dick > 4) {
					t += `${His}的紧身裤有一个引人注目的大凸起，在${he}走动时看起来很不舒服。`;
				} else if (slave.dick > 1) {
					t += `当${he}动起来时，有东西在${his}紧身裤的紧绷处鼓起。`;
				} else {
					t += `${His}紧身短裤紧贴着${his}的裆部，随着${he}移动。`;
				}
				break;
			case "a slutty outfit":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `为了今天的性感装扮，${he}选择了破洞的牛仔短裤，那些破洞诱人的暗示着${he}非常不寻常 `;
					if (hasBothLegs(slave)) {
						t += `between the legs.`;
					} else {
						t += `down there.`;
					}
				} else if (slave.dick > 2) {
					t += `今天放荡的装扮中，${he}选择了破洞的牛仔短裤，短得让${his}的大阴茎偶尔会露出来并摇晃着自由摆动。`;
				} else if (slave.dick !== 0) {
					t += `为了今天的贱女装扮，${he}选择了破洞的牛仔短裤，这些破洞诱人的暗示着${he}拥有除了阴道之外的东西 `;
					if (hasBothLegs(slave)) {
						t += `between the legs.`;
					} else {
						t += `down there.`;
					}
				} else {
					t += `为了今天的性感装扮，${he}选择了紧身的破洞短裤，以至于${he}的阴毛非常明显。`;
				}
				break;
			case "a slave gown":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He} 穿着一件专为截肢者设计的可爱“连衣裙”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 奢华的连衣裙几乎无法遮掩想象；毫无疑问 ${his} 的阴毛裸露在裙下，而 ${his} 的阴茎则撑起了布料，随着 ${he} 的动作起伏.`;
				} else if (slave.dick !== 0) {
					t += `${His}的华丽连衣裙几乎没有留下什么想象空间；当${he}移动时，${his}的阴茎撑起了布料。`;
				} else {
					t += `${His}华丽的连衣裙几乎不给想象力留下空间；可以肯定的是，${his}的阴道在裙子下是裸露的`;
				}
				break;
			case "a halter top dress":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“美丽吊带上衣连衣裙”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 美丽的吊带装几乎完美地围绕着 ${him}，但 ${his} 的阴茎随着 ${he} 的移动而撑起了布料。`;
				} else if (slave.dick !== 0) {
					t += `${His} 美丽的吊带装几乎完美地围绕着 ${him}；但 ${his} 的阴茎随着 ${he} 的移动而撑起了布料。`;
				} else {
					t += `${His} 漂亮的挂脖连衣裙几乎是紧贴 ${him} 的身形雕塑而成。`;
				}
				break;
			case "an evening dress":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“性感晚礼服”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}性感晚礼服几乎完美地贴合着${him}，但${his}的阴茎撑起了布料，随着${he}的移动而起伏。`;
				} else if (slave.dick !== 0) {
					t += `${His}性感晚礼服几乎完美地贴合着${him}；但${his}的阴茎撑起了布料，随着${he}的移动。`;
				} else {
					t += `${His} 性感的晚礼服几乎是贴合 ${him} 的身形雕琢而成。`;
				}
				break;
			case "a ball gown":
				if (isAmputee(slave) && (slave.vagina !== -1)) {
					t += `${He}穿着一件专为截肢者设计的“华美丝绸舞会礼服”。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}华丽的丝绸礼服披在${him}身上，但${his}的阴茎随着${he}的移动撑开了布料`;
				} else if (slave.dick !== 0) {
					t += `${His}华丽的丝绸礼服披在${him}身上；但${his}的阴茎随着${he}的移动撑开了布料`;
				} else {
					t += `${His}华美的丝绸舞会礼服裹在${him}身上。`;
				}
				break;
			case "slutty business attire":
				if (slave.dick > 4) {
					t += `随着${he}走动，某个巨大的东西把${his}的短裙前方撑起。`;
				} else if (slave.dick > 1) {
					t += `当${he}移动时，有东西抵在${his}短裙的前面。`;
				} else {
					t += `${His} 短裙完全看不出后面藏着什么。`;
				}
				break;
			case "a fallen nuns habit":
				if (slave.dick > 0) {
					t += `${His}的荡妇修女装让${his}的阴茎可以肆无忌惮地摇晃。`;
				} else {
					t += `${His} 的荡妇修女装让 ${his} 的阴道完全且亵渎地裸露出来。`;
				}
				break;
			case "a chattel habit":
				t += `${His} 的奴隶服立刻醒目地表明 ${his} 的性身份，令人鼓舞。`;
				break;
			case "a penitent nuns habit":
				if (slave.dick > 0) {
					t += `${He}带着痛苦的谨慎挪动，拼命避免${his}粗糙的修女服把${his}的阴茎磨破。`;
				} else {
					t += `${He} 以痛苦的谨慎移动，拼命试图让 ${his} 粗糙的习惯不要磨得 ${his} 的阴部生疼。`;
				}
				break;
			case "nice business attire":
				if (slave.dick > 4) {
					t += `随着${he}移动，某个巨大的东西顶起了${his}裙子的前部。`;
				} else if (slave.dick > 1) {
					t += `随着${he}移动，某个东西顶着${his}裙子的前部。`;
				} else {
					t += `不同寻常的是，${his} 那件商务风格的裙子完全看不出背后有什么。`;
				}
				break;
			case "a slutty nurse outfit":
				t += `${His}紧身裙前面总是快要往上滑。`;
				break;
			case "a schoolgirl outfit":
				t += `${His}的女生校裙太短了，前面随时都会往上缩。`;
				break;
			case "a kimono":
				t += `${His} 腰带端庄地遮住了 ${his} 前部。`;
				break;
			case "a burqa":
				t += `${His} 的罩袍在${he}移动时微微飘动。`;
				break;
			case "a bra":
			case "a button-up shirt":
			case "a sweater":
			case "a tank-top":
			case "a tube top":
			case "a striped bra":
			case "a sports bra":
			case "a t-shirt":
			case "an oversized t-shirt":
				t += `${His} 的服装让 ${his} 的生殖器裸露且可见。`;
				break;
			case "a button-up shirt and panties":
			case "a slutty klan robe":
			case "a sweater and panties":
			case "a tank-top and panties":
			case "an oversized t-shirt and boyshorts":
			case "a t-shirt and jeans":
			case "boyshorts":
			case "cutoffs":
			case "leather pants and pasties":
			case "leather pants":
			case "panties":
			case "sport shorts and a t-shirt":
			case "a t-shirt and panties":
			case "panties and pasties":
			case "striped underwear":
			case "sport shorts and a sports bra":
			case "jeans":
			case "a sweater and cutoffs":
			case "leather pants and a tube top":
			case "sport shorts":
				t += `${His} 的衣物紧贴着 ${his} 的生殖器轮廓。`;
				break;
			case "a gothic lolita dress":
				t += `${His} 连衣裙的下摆垂到 ${his} 大腿中部。`;
				break;
			case "a hanbok":
				t += `${His} 韩服随着${he}的动作微微飘荡。`;
				break;
			case "a one-piece swimsuit":
				t += `${His}的泳衣紧贴着${his}生殖器的轮廓。`;
				break;
			case "a police uniform":
				t += `${His}的裤子紧贴着${his}生殖器的轮廓。`;
				break;
			case "a nice pony outfit":
			case "a slutty pony outfit":
				t += `${His} 的皮革服装紧紧贴合 ${his} 生殖器的轮廓。`;
				break;
			case "a skimpy loincloth":
				t += `${His} 的简陋腰布经常露出 ${his} 裸露的生殖器。`;
				break;
			case "a burkini":
				t += `${His}的保守泳装包括一件长及${his}大腿中部的上衣。`;
				break;
			case "a hijab and blouse":
				t += `${His} 的长裙随着${he}的动作飘动。`;
				break;
			case "battledress":
				t += `${His} 工装裤实用但不好看。`;
				break;
			case "a comfortable bodysuit":
				if (slave.dick !== 0) {
					t += `${His} 的紧身衣展现出每一处 `;
					if (V.showInches === 2) {
						t += `inch `;
					} else {
						t += `centimeter `;
					}
					t += `当${he}移动时${his}的阴茎。`;
				} else {
					t += `${His}的连体衣在${he}移动时展示出${his}的女性私处。`;
				}
				break;
			case "a leotard":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${He}的${his} erection被紧紧地藏在${his} leotard的紧身材料下，竖直向上隆起。`;
				} else if (slave.dick > 0) {
					t += `${his}紧身衣的紧绷材质在${he}移动时紧贴${his}柔软的性器，使其显得更小。`;
				} else {
					t += `${his}紧身衣的薄裆片在${he}移动时偶尔会往上滑入${his}的阴唇之间。`;
				}
				break;
			case "a bunny outfit":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${He}不自在地扭动着，好像${his}连体内衣的剪裁不太适合${he}前面的状况。`;
				} else if (slave.dick > 0) {
					t += `${His} 泰迪睡衣剪裁得当，足以尽量淡化 ${he} 并非天生女性这一事实。`;
				} else {
					t += `当 ${he} 移动时，${his} 兔子装的缎面材质只微微露出诱人的阴毛。`;
				}
				break;
			case "harem gauze":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His}的两性生殖器通过覆盖它们的薄纱清晰可见。`;
				} else if (slave.dick !== 0) {
					t += `${His} 阴茎透过覆盖它的薄纱清晰可见。`;
				} else {
					t += `${His} 肉体显然可以通过覆盖它的薄纱清晰地看到。`;
				}
				break;
			case "pasties":
				t += `${His} 的裆部遮羞贴随着 ${him} 移动，十分惹眼。`;
				break;
			case "slutty jewelry":
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `${His} 的轻链腰带在 ${his} 的腹部挂着一个淫秽的装饰物；每走一步，它的重量都会将它拉向 ${his} 的两性生殖器。`;
				} else if (slave.dick !== 0) {
					t += `${His} 轻型锁链腰带在 ${his} 肚子上有一个淫秽的装饰物；它的重量使它随着每一步向下拉向 ${his} 阴茎的基部。`;
				} else {
					t += `${His}的轻链条腰带在${his}的肚子上方挂着一个淫秽的小饰物；每走一步，它的重量都会把它向下拉向${his}的阴阜。`;
				}
				break;
			case "a t-shirt and thong":
			case "a thong":
			case "a tube top and thong":
				t += `你能清楚地看到 ${his} `;
				if (slave.dick > 5) {
					t += `丁字裤和从里面露出来的巨大阴茎。`;
				} else if (slave.dick > 3) {
					t += `通和那条逃脱了束缚的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `随着${he}的动作，丁字裤鼓胀起来。`;
				} else {
					t += `随着${he}移动的丁字裤。`;
				}
				break;
			case "a bimbo outfit":
				t += `${His}的迷你裙短得会把目光直接引向${his} `;
				if (slave.dick > 5) {
					t += `丁字裤和从里面露出来的巨大阴茎。`;
				} else if (slave.dick > 3) {
					t += `通和那条逃脱了束缚的阴茎。`;
				} else if (slave.dick !== 0) {
					t += `bulging thong.`;
				} else {
					t += `exposed thong.`;
				}
				break;
			case "a courtesan dress":
				t += `${He}简直是在乞求被摊开，好让${his}的裙子能够“绽放”。`;
				break;
			case "slave rags":
				if ((slave.dick > 0) && canAchieveErection(slave)) {
					t += `${His} 件破布无法遮掩 ${his} 的勃起，并已滑到一侧。`;
				} else if (slave.dick > 5) {
					t += `${His} 的破布太短，无法遮住 ${his} 的阴茎，目光自然被吸引到那里。`;
				} else {
					t += `${His}的破布常常滑到一边，露出一瞥${his}的`;
					if ((slave.dick !== 0) && (slave.vagina !== -1)) {
						t += `hermaphroditic genitalia.`;
					} else if (slave.dick !== 0) {
						t += `penis.`;
					} else if (slave.vagina !== -1) {
						t += `小穴。`;
					} else {
						t += `featureless crotch.`;
					}
				}
				break;
			case "a slutty magical girl costume":
				t += `在 ${his} 的裙子下，${his} 的紧身衣紧紧包裹着 ${his} `;
				if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `两性生殖器，展示每一个细节。`;
				} else if (slave.dick !== 0) {
					t += `阴茎，展示每一个细节。`;
				} else if (slave.vagina !== -1) {
					t += `阴道，展示每一个细节。`;
				} else {
					t += `featureless crotch.`;
				}
				break;
			// WIP
			case "a superhero outfit":
			case "a streetwear outfit":
			case "a leather outfit":
			case "a tribal outfit":
			case "a tropical outfit":
			case "a valkyrie outfit":
			case "a coat and corset":
			case "a babydoll":
			case "a baroque dress":
			case "a country outfit":
			case "a cocktail dress":
			case "an ice queen outfit":
			case "a magical girl costume":
			case "a sundress":
			case "a red priestess outfit":
			case "an eastern european outfit":
			case "a wedding dress":
			case "an armored dress":
			case "a frilly bikini":
			case "a samba outfit":
			case "a cardigan":
			case "a turtleneck and miniskirt":
				t += `${His}服装留给人的想象空间很大。`;
				break;
			// ends WIP block
			default:
				if (slave.chastityVagina) {
					t += `${His}贞操带保护${him}免受常规性交。`;
				} else if ((slave.dick !== 0) && (slave.vagina !== -1)) {
					t += `你清楚地看到 ${his} 的阴茎和阴道：现代手术的奇迹之作。`;
				} else if (slave.dick !== 0) {
					t += `你看到了 ${his} 的阴茎。`;
				} else {
					t += `你看到了 ${his} 的阴道。`;
				}
		}
		if (dildoLength(slave) > 1) {
			t += `随着${he}的每一次动作，${his}的 dildo 移动，从${his}的胃部隆起。`;
			if (plugLength(slave) > 1) {
				t += `在它旁边，由于${his}额外长的肛塞而造成第二个隆起。`;
			}
		} else if (plugLength(slave) > 1) {
			t += `随着${he}的每一次动作，${his}的臀 plug 移动，从${his}的胃部隆起。`;
		}
		t += `You lick your lips.`;

		return t;
	}

	/** Generate anus text for a given slave
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function anusWatch(slave) {
		const {
			he, him, his, boy,
			He, His,
		} = getPronouns(slave);

		target = "fAnus";

		t += App.Desc.anus(slave);
		if (slave.chastityAnus === 0) {
			t += ` `;
			switch (slave.clothes) {
				case "a Fuckdoll suit":
					t += `${His} 套装专门设计用来鼓励使用 ${his} 后部孔洞。`;
					break;
				case "uncomfortable straps":
					t += `套在${his}肛门上的环正诱人地招引着。`;
					break;
				case "shibari ropes":
					t += `在 ${his} 臀部之间的绳子随着 ${he} 的移动，淫秽地压在 ${his} 的肛门上。`;
					break;
				case "restrictive latex":
					if (slave.clothingBaseColor) {
						t += `作为乳胶海洋中仅有的几座岛屿，${his}的孔洞十分引人注目。`;
					} else {
						t += `作为黑色乳胶海洋中为数不多的岛屿，${his} 的孔洞格外引人注目。`;
					}
					break;
				case "a fallen nuns habit":
					t += `${His} 卖淫修女服装让 ${his} 的肛门裸露并可供肛交罪行使用。`;
					break;
				case "a chattel habit":
					t += `${His} 财产习惯用一块布条覆盖了 ${his} 的肛门，但它的设计是便于提起的。`;
					break;
				case "a penitent nuns habit":
					t += `${His}的修女服把${his}的屁股磨得如此厉害，以至于把它撩起来粗暴地肛交对${him}来说大概反倒是一种解脱。`;
					break;
				case "attractive lingerie":
					if (slave.anus > 1 && !hasAnyLegs(slave)) {
						t += `${His} 漂亮的丁字裤经常遮不住 ${his} 的大肛门。`;
						break;
					} else if (slave.anus > 1) {
						t += `当${he}移动时，${his}漂亮的丁字裤常常遮不住${his}的大屁眼。`;
						break;
					} else {
						t += `随着${he}的动作，${his}的可爱丁字裤把你的注意力吸引到${his}的臀部上。`;
					}
					break;
				case "a succubus outfit":
					t += `${His} 魅魔装的尾巴把 ${his} 的裙子后摆高高挑起，招引着一次要命的肛交。`;
					break;
				case "a nice maid outfit":
					t += `${His}长长的女仆裙得先撩开，才能碰到${his}的屁股。`;
					break;
				case "a slutty maid outfit":
					t += `${His} 短女仆裙一掀就能露出 ${his} 光裸的臀部。`;
					break;
				case "a slutty nurse outfit":
					t += `随着${he}移动，${His}的紧身裙很好地衬托出${his}的臀部。`;
					break;
				case "a schoolgirl outfit":
					if (slave.anus === 0) {
						t += `这所学校${boy}显然需要失去${his}的肛膜处女膜。`;
					} else if (slave.vagina === 0) {
						t += `This school${boy} clearly takes it up the ass; that way, ${he} 可以保持处女之身，而且，呃，完全纯洁无瑕。`;
					} else {
						t += `这所学校${boy}显然被人从后面干了。`;
					}
					break;
				case "a kimono":
					t += `虽然${his}的和服可能端庄地遮住了${his}的臀部，但你知道${his}的屁眼在下面毫无遮挡。`;
					break;
				case "attractive lingerie for a pregnant woman":
					t += `${His}丝绸内裤简直是在求人撕掉。`;
					break;
				case "a maternity dress":
					t += `${His}的裙子很容易被掀过${his}的臀部，露出${his}后门。`;
					break;
				case "stretch pants and a crop-top":
					t += `${He} 很容易被扒下裤子，露出 ${his} 光裸的臀部。`;
					break;
				case "a hijab and abaya":
				case "a niqab and abaya":
					t += `虽然 ${his} 的长袍完全遮住了 ${his} 的后面，但可以轻松掀起，露出 ${his} 的屁眼。`;
					break;
				case "a klan robe":
					t += `虽然${his}的长袍完全遮住了${his}的臀部，但掀起后可以露出${his}的肛门。`;
					break;
				case "a burqa":
					t += `虽然${his}的罩袍完全遮住了${his}的臀部，但掀起后可以露出${his}的肛门。`;
					break;
				case "an oversized t-shirt":
					t += `${His} T恤可能过于宽大，但几乎遮不住${his}的屁眼。`;
					break;
				case "a tube top and thong":
				case "a thong":
				case "a t-shirt and thong":
					if (slave.anus > 1 && !hasAnyLegs(slave)) {
						t += `${His}的丁字裤经常遮不住${his}的大屁眼。`;
						break;
					} else if (slave.anus > 1) {
						t += `随着${he}走动，${his}的丁字裤常常遮不住${his}的大屁眼。`;
						break;
					} else {
						t += `随着${he}移动，${his}的丁字裤将你的注意力引向${his}的臀部。`;
					}
					break;
				case "a bra":
				case "a button-up shirt":
				case "a sweater":
				case "a tank-top":
				case "a tube top":
				case "a striped bra":
				case "a slutty klan robe":
				case "a sports bra":
				case "a t-shirt":
				case "pasties":
					t += `${His} 服装暴露了 ${his} 光裸的屁股和毫无防备的屁眼。`;
					break;
				case "an oversized t-shirt and boyshorts":
				case "boyshorts":
					t += `${His} 的平角短裤紧得足以隐约显出 ${his} 的肛门。`;
					break;
				case "a button-up shirt and panties":
				case "a sweater and panties":
				case "a tank-top and panties":
				case "panties":
				case "a t-shirt and panties":
				case "panties and pasties":
				case "striped underwear":
					t += `${His} 紧贴的内裤可以被拨到一边，露出${his}的肛门。`;
					break;
				case "cutoffs":
				case "sport shorts and a t-shirt":
				case "sport shorts":
				case "a sweater and cutoffs":
				case "sport shorts and a sports bra":
					t += `${His} 短裤几乎在恳求被拉下以露出 ${his} 裸露的屁股.`;
					break;
				case "a police uniform":
				case "a t-shirt and jeans":
				case "leather pants":
				case "jeans":
				case "leather pants and a tube top":
				case "leather pants and pasties":
					t += `${His}裤子几乎在恳求被拉下，以露出${his}光着的屁股.`;
					break;
				case "a nice pony outfit":
				case "a slutty pony outfit":
					t += `${His}皮衣几乎像是为${his}的屁股量身雕塑的，不过要碰到${his}的屁眼还得把它解开。`;
					break;
				case "a skimpy loincloth":
					t += `${His}的缠腰布隐约透出${his}光裸的屁股和屁眼。`;
					break;
				case "a gothic lolita dress":
					t += `${His} 连衣裙很容易掀起，露出 ${his} 的肛门。`;
					break;
				case "a hanbok":
					t += `${His}的韩服可以轻松掀起，露出${his}的屁眼。`;
					break;
				case "a one-piece swimsuit":
					t += `${His}泳装紧贴${his}臀部，但 `;
					if (slave.butt > 3) {
						t += `${his} 的屁股太大，不容易把它拨到一边去够到 ${his} 的肛门。`;
					} else {
						t += `可以轻易拉到一边，露出 ${his} 的肛门。`;
					}
					break;
				case "a burkini":
					t += `${His}布基尼端庄地遮住${his}后部。`;
					break;
				case "a hijab and blouse":
					t += `${His}端庄的裙子可以轻易掀起，露出${his}的肛门。`;
					break;
				case "battledress":
					t += `${His}的疲劳裤并不怎么衬托${his}的臀部，但很容易就能拉下来。`;
					break;
				case "a monokini":
					t += `${his} 连体泳衣的下半部分简直像是为贴合 ${his} 的臀部而塑形的。`;
					break;
				case "a cybersuit":
					t += `当${his}的臀部随着${his}的动作自然摆动时，${his}紧身连体衣隐约透出${his}的屁眼。`;
					break;
				case "a tight Imperial bodysuit":
					t += `随着 ${his} 的臀部自然而然地配合 ${his} 的动作，${his} 紧身的赛博义体紧身衣隐约透出 ${his} 的屁眼。`;
					break;
				case "a string bikini":
					if (slave.anus > 1) {
						t += `当${he}移动时，${his}的大屁眼在${his}的小丁字裤后面清晰可见。`;
					} else {
						t += `随着${he}的动作，${his}的迷你丁字裤把你的注意力吸引到${his}的臀部上。`;
					}
					break;
				case "a nipple bikini":
					t += `${His} 的比基尼泳裤遮住了他的肛门，但很容易拨到一边。`;
					break;
				case "a scalemail bikini":
					t += `${His}鳞甲下装吸引了对${his}臀瓣的注意，同时遮住了${his}后穴。`;
					break;
				case "striped panties":
					t += `${His}可爱的内裤吸引了人们对${his}臀瓣的注意，同时遮住了${his}后穴。`;
					break;
				case "clubslut netting":
					t += `当${he}移动时，${his}网衣上正对着${his}屁眼的开口显得十分诱人。`;
					break;
				case "a cheerleader outfit":
					t += `随着${he}走动，${his}的短百褶啦啦队裙展示着${his}的臀部。`;
					break;
				case "cutoffs and a t-shirt":
					t += `随着 ${he} 移动，${his} 紧身牛仔短裤衬托出 ${his} 的臀部。`;
					break;
				case "spats and a tank top":
					t += `${His} 的绑腿凸显出 ${his} 臀部的每一道曲线。`;
					break;
				case "a slutty outfit":
					t += `对于今天的荡妇装，${he}选择了 `;
					if (slave.butt > 5) {
						t += `一条带拉链的皮裙，可以随时方便地接触${his}的臀部。`;
					} else {
						t += `鱼网袜上有一个洞开在 ${his} 的肛门上方，这样 ${he} 可以在不移除或损坏 ${his} 衣服的情况下被施暴。`;
					}
					break;
				case "a slave gown":
					t += `${His}华丽的裙子几乎不给人留下想象空间；毫无疑问，${his}的屁股在裙子下面光着。`;
					break;
				case "a halter top dress":
					t += `${His} 连衣裙会滑上${his}的臀部，露出${his}的后门。`;
					break;
				case "an evening dress":
					t += `${His} 连衣裙会滑上${his}的臀部，露出${his}的后门。`;
					break;
				case "a ball gown":
					t += `${His} 的舞会礼服及其衬裙很容易被掀起来，露出 ${his} 的屁股。`;
					break;
				case "slutty business attire":
					t += `${His} 短裙很容易滑上去，露出${his}屁眼。`;
					break;
				case "nice business attire":
					t += `${His}的保守裙子可以被撩过${his}的臀部，露出${his}的肛门。`;
					break;
				case "a comfortable bodysuit":
					t += `${His}的连体衣让人注意到${his}被紧紧包裹的后门。`;
					break;
				case "a latex catsuit":
					t += `${His}乳胶紧身衣的裆部拉链方便进入${his}的后门。`;
					break;
				case "a military uniform":
					t += `${His} 的制服裙可以被撩到${his}的臀部上方，露出${his}的屁眼。`;
					break;
				case "a confederate army uniform":
				case "a schutzstaffel uniform":
					t += `${His}的制服裤可以轻松褪下，露出${his}的屁眼。`;
					break;
				case "a slutty schutzstaffel uniform":
					t += `${His}的制服迷你裙可以轻易地撩过${his}的臀部，露出${his}的肛门。`;
					break;
				case "a red army uniform":
					t += `${His} 的制服裙可以被撩到${his}的臀部上方，露出${his}的屁眼。`;
					break;
				case "a long qipao":
					t += `${His} 连衣裙可以撩过 ${his} 的臀部，露出 ${his} 的屁眼。`;
					break;
				case "battlearmor":
					t += `${His}的盔甲让${his}紧包的后门格外惹眼。`;
					break;
				case "Imperial Plate":
					t += `${His}的超重型装甲不知怎地反而凸显了${his}紧致、重甲覆盖的后庭的装甲弧线。你想你可以只收回后面的装甲板。`;
					break;
				case "a mounty outfit":
					t += `${His}的制服长裤可以从${his}的胯部滑下，露出${his}的屁眼。`;
					break;
				case "a dirndl":
					t += `${His} 连衣裙很容易掀起，以便触及 ${his} 光裸的屁股。`;
					break;
				case "lederhosen":
					t += `${His}的紧身短裤可以从${his}的胯部滑下，露出${his}的屁眼。`;
					break;
				case "a biyelgee costume":
					t += `${His} 的服装很容易被掀起，以接触到 ${his} 光秃秃的屁股。`;
					break;
				case "a nice nurse outfit":
					t += `${His} 的护士裤可以轻松褪下，露出 ${his} 的屁眼。`;
					break;
				case "a mini dress":
					t += `${His}的迷你裙很容易被往上拉，露出${his}的屁眼。`;
					break;
				case "an apron":
					t += `${His}的围裙让${his}的屁眼完全暴露。`;
					break;
				case "overalls":
					t += `${His} 背带裤完全遮住了 ${his} 肛门。`;
					break;
				case "a leotard":
					t += `当${his}的臀部随着${his}的动作自然摆动时，${his}紧身连体服隐约透出${his}的肛门。`;
					break;
				case "a bunny outfit":
					t += `${His} 毛茸茸的白色棉尾兔引起了 ${his} 臀部的注意，不可避免地让人联想到肛门。`;
					break;
				case "harem gauze":
					t += `${His} 的屁股透过覆盖其上的薄纱清晰可见。`;
					break;
				case "a toga":
					t += `${His}的托加长袍太透明了，遮不住${his}的股沟，看起来非常诱人。`;
					break;
				case "a huipil":
					t += `${His} 的头饰很容易被掀起，以接触到 ${his} 光秃秃的屁股。`;
					break;
				case "slutty jewelry":
					t += `${His}的轻链腰带每走一步都快要陷进${his}的臀缝里。`;
					break;
				case "a bimbo outfit":
					t += `${His} 短得伤风败俗的迷你裙让 ${his} 的屁股露在外面，引人垂涎。`;
					break;
				case "a courtesan dress":
					t += `随着 ${he} 移动，你透过花瓣瞥见 ${his} 的臀部若隐若现，撩人心弦。`;
					break;
				case "slave rags":
					t += `${His} 的破布简直就是在求着被撕掉，露出 ${his} 的屁眼。`;
					break;
				case "a slutty magical girl costume":
					t += `透过${his}的紧身衣，你能看清${his}肛门的每一处细节。`;
					break;
				// WIP
				case "a superhero outfit":
				case "a streetwear outfit":
				case "a leather outfit":
				case "a tribal outfit":
				case "a tropical outfit":
				case "a valkyrie outfit":
				case "a coat and corset":
				case "a babydoll":
				case "a baroque dress":
				case "a country outfit":
				case "a cocktail dress":
				case "an ice queen outfit":
				case "a magical girl costume":
				case "a sundress":
				case "a red priestess outfit":
				case "an eastern european outfit":
				case "a wedding dress":
				case "an armored dress":
				case "a frilly bikini":
				case "a samba outfit":
				case "a cardigan":
				case "a turtleneck and miniskirt":
					t += `${His}服装留给人的想象空间很大。`;
					break;
				// ends WIP block
				default:
					if (slave.chastityVagina) {
						t += `${His} 的贞操带使${his}的屁股依然可用。`;
					} else if (slave.race === "catgirl") {
						t += `${his} 的尾巴在 ${his} 臀缝顶端上方来回摆动，将目光吸引到 ${his} 摇曳的猫科臀部上。`;
					} else {
						t += `你用眼睛打量着 ${his} 光溜溜的屁股。`;
					}
			}
		}

		t += ` `;

		return t;
	}

	/** Generate lip/mouth text for a given slave
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function lipWatch(slave) {
		const {
			he, him, his,
			His,
		} = getPronouns(slave);

		t += App.Desc.face(slave);
		t += ` `;
		t += App.Desc.mouth(slave);
		t += ` `;
		switch (slave.collar) {
			case "uncomfortable leather":
				t += `${His}不舒服的皮项圈让${him}不时吞咽并舔${his}的嘴唇，使${he}看起来像是在主动口交，尽管${he}只是在试图缓解不适。`;
				break;
			case "tight steel":
			case "cruel retirement counter":
				t += `${His}紧绷的钢制项圈让${him}不断吞咽并舔舐${his}的嘴唇，看起来像是${he}在提供口交，尽管${he}只是试图缓解不适。`;
				break;
			case "preg biometrics":
				t += `${His}的项圈将${his}的子宫情况暴露无遗，让目光直直落到${his}的肚子上，随后又被引回${his}的脖子。`;
				break;
			case "shock punishment":
				t += `${His} 电击项圈威胁性地贴在 ${his} 喉间，随时能迫使 ${him} 做任何你希望的事。`;
				break;
			case "neck corset":
				t += `${His}贴合的颈部束腰使${his}呼吸浅短，并让${his}头部姿势僵硬地保持直立。`;
				break;
			case "stylish leather":
				t += `${His} 时尚的皮革项圈既是一种时尚宣言，也微妙地表明 ${his} 已被奴役。`;
				break;
			case "satin choker":
				t += `${His}优雅的缎面颈圈既是时尚宣言，也微妙地暗示着${his}被奴役的身份。`;
				break;
			case "silk ribbon":
				t += `${His}精致贴合的丝带既是一种时尚宣言，也微妙地表明${his}已被奴役。`;
				break;
			case "heavy gold":
				t += `${His} 沉重的金项圈把注意力吸引到 ${his} 嘴唇的色欲颓靡上。`;
				break;
			case "pretty jewelry":
			case "nice retirement counter":
				t += `${His} 的漂亮项链几乎称不上是项圈，但它足够奴性，暗示着它所环绕的喉咙是可以享用的。`;
				break;
			case "bell collar":
				t += `${His}的小铃铛在${he}每次移动时欢快地叮当作响，消解了任何优雅或庄重。`;
				break;
			case "leather with cowbell":
				t += `每当 ${he} 移动时，${His} 的牛铃便欢快地叮当作响，瞬间驱散任何优雅或庄重。`;
				break;
			case "bowtie":
				t += `${His}的黑色领结与${his}的白色衣领形成对比，将视线引向${his}的脖颈和脸。`;
				break;
			case "neck tie":
				t += `${His}的领带让人想起旧世界的生意，尽管${his}的身体让人想起世上最古老的行业。`;
				break;
			case "ancient Egyptian":
				t += `${His} 的 项圈 项圈随着${he}的动作熠熠生辉，闪烁着奢华与性感的光芒。`;
				break;
			default:
				if (slave.clothes === "a Fuckdoll suit") {
					t += `${His} 套装专门设计用来鼓励使用 ${his} 面部孔洞。`;
				} else {
					t += `${His} unadorned `;
					if (slave.race === "catgirl") {
						t += `嘴唇和下方威胁性的獠牙构成了一个刺激而危险的目标。`;
					} else if (V.PC.dick !== 0) {
						t += `喉咙正等着被粗大的肉棒塞满。`;
					} else {
						t += `嘴唇只是渴望被一个 cunt 赋予关注。`;
					}
				}
		}
		switch (slave.mouthAccessory) {
			case "dildo gag":
				t += `${His} 的戒指 gag 会让 ${him} 准备好提供口交服务，只要移除固定在 ${his} 喉咙上的那根强大的 dildo。`;
				break;
			case "massive dildo gag":
				t += `你的眼睛被${his}喉咙中巨大的假阴茎引起的明显肿胀所吸引，尽管现在${his}的嘴巴只适合最大的阴茎。`;
				break;
			case "ball gag":
				t += `${His} 口球撑开 ${his} 的下颌，塞满 ${his} 的嘴，令人不适。`;
				break;
			case "bit gag":
				t += `${His} bit gag uncomfortably keeps ${him} from closing ${his} jaw; 口水明显积聚在……的嘴角 ${his} mouth, where the rod forces back ${his} cheeks.`;
				break;
			case "ring gag":
				t += `${His} ring gag uncomfortably keeps ${him} from closing ${his} mouth; drool visibly pools around ${his} tongue, and trickles down ${his} chin unless ${he} can keep ${his} head back.`;
				break;
		}

		switch (slave.faceAccessory) {
			case "porcelain mask":
				t += `${His}漂亮的瓷面具遮住了${his}的脸以及任何不雅的面部特征。`;
				break;
		}

		if (jsRandom(1, 3) === 1) {
			target = "fKiss";
		} else {
			target = "fLips";
		}

		return t;
	}

	return walkPast;
})();
