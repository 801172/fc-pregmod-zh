/**
 * @param {FC.GingeredSlave} slave
 * @param {FC.SlaveState} [slave2] recruiter slave, if present in the scene
 * @param {object} [obj]
 * @param {boolean} [obj.tankBorn]
 * @param {string} [obj.momInterest]
 * @param {string} [obj.dadInterest]
 * @returns {DocumentFragment}
 */
App.UI.newSlaveIntro = function(slave, slave2, {tankBorn = false, momInterest = "", dadInterest = ""} = {}) {
	let fcs = App.Entity.facilities;
	const desc = SlaveTitle(slave);
	const {title: Master} = getEnunciation(slave);
	const {
		His, He, his, him, he, girl, hers, himself, woman, daughter
	} = getPronouns(slave);
	const {woman: womanP, girl: girlP} = getPronouns(V.PC);
	const hands = (hasBothArms(slave)) ? "hands" : "hand";

	const el = new DocumentFragment();
	let r;
	let p;
	let span;
	let brandTarget = V.brandTarget.primary;
	let scarTarget = V.scarTarget.primary;
	let PC = V.PC;

	newSlave(slave);

	modSetup();

	if (!tankBorn) {
		el.append(inspect());
	}

	if (slave.beforeGingering) {
		slave = slave.beforeGingering; // cancel gingering proxy, if it's still attached
	}

	el.append(choices());

	App.Utils.updateUserButton(); // Make sure the user button is up to date, since V.nextButton may have changed since it was created.

	return el;

	/**
	 * 	use the secondary location if the primary mark target won't work for this slave
	 */
	function modSetup() {
		if (slave.dick === 0) {
			if (V.brandTarget.primary === "penis") {
				brandTarget = V.brandTarget.secondary;
			}
			if (V.scarTarget.primary === "penis") {
				scarTarget = V.scarTarget.secondary;
			}
		}
		if (slave.balls === 0 && slave.scrotum === 0) {
			if (["left testicle", "right testicle"].includes(V.brandTarget.primary)) {
				brandTarget = V.brandTarget.secondary;
			}
			if (["left testicle", "right testicle"].includes(V.scarTarget.primary)) {
				scarTarget = V.scarTarget.secondary;
			}
		}
		if (slave.earShape === "none") {
			if (["left ear", "right ear"].includes(V.brandTarget.primary)) {
				brandTarget = V.brandTarget.secondary;
			}
			if (["left ear", "right ear"].includes(V.scarTarget.primary)) {
				scarTarget = V.scarTarget.secondary;
			}
		}
		if (getLeftArmID(slave) !== 1) {
			if (["left upper arm", "left lower arm", "left wrist", "left hand"].includes(V.brandTarget.primary)) {
				brandTarget = V.brandTarget.secondary;
			}
			if (["left upper arm", "left lower arm", "left wrist", "left hand"].includes(V.scarTarget.primary)) {
				scarTarget = V.scarTarget.secondary;
			}
		}
		if (getRightArmID(slave) !== 1) {
			if (["right upper arm", "right lower arm", "right wrist", "right hand"].includes(V.brandTarget.primary)) {
				brandTarget = V.brandTarget.secondary;
			}
			if (["right upper arm", "right lower arm", "right wrist", "right hand"].includes(V.scarTarget.primary)) {
				scarTarget = V.scarTarget.secondary;
			}
		}
		if (getLeftLegID(slave) !== 1) {
			if (["left thigh", "left calve", "left ankle", "left foot"].includes(V.brandTarget.primary)) {
				brandTarget = V.brandTarget.secondary;
			}
			if (["left thigh", "left calve", "left ankle", "left foot"].includes(V.scarTarget.primary)) {
				scarTarget = V.scarTarget.secondary;
			}
		}
		if (getRightLegID(slave) !== 1) {
			if (["right thigh", "right calve", "right ankle", "right foot"].includes(V.brandTarget.primary)) {
				brandTarget = V.brandTarget.secondary;
			}
			if (["right thigh", "right calve", "right ankle", "right foot"].includes(V.scarTarget.primary)) {
				scarTarget = V.scarTarget.secondary;
			}
		}
	}

	function inspect() {
		const el = new DocumentFragment();
		r = [];
		p = document.createElement("p");

		p.append(`The legalities completed, `);
		span = document.createElement("span");
		span.classList.add('slave-name');
		span.textContent = SlaveFullName(slave);
		p.append(span);
		p.append(" ");

		if (!hasAnyLegs(slave)) {
			if (isAmputee(slave)) {
				r.push(`lies`);
			} else {
				r.push(`rests`);
			}
			r.push(`无助地躺在你的桌上，`);
		} else if (!canStand(slave)) {
			r.push(`跪在你的书桌前，`);
		} else {
			r.push(`站在你的书桌前，`);
		}
		if (slave.devotion < -50) {
			if (canSee(slave)) {
				r.push(`直视你的双眼`);
			} else {
				r.push(`directly facing you`);
			}
			r.push(`with defiance.`);
		} else if (slave.devotion < -20) {
			if (canSee(slave)) {
				r.push(`looking at`);
			} else {
				r.push(`facing`);
			}
			r.push(`you sullenly.`);
		} else if (slave.trust <= 50) {
			r.push(`staring`);
			if (canSee(slave)) {
				r.push(`at the ground`);
			} else {
				r.push(`blankly downwards`);
			}
			r.push(`in fear.`);
		} else if (slave.devotion <= 50) {
			r.push(`温顺地等待命令。`);
		} else if (canSmell(slave) && slave.career === "a breeding bull" && canGetPregnant(V.PC)) {
			r.push(`嗅着空气，并且`);
			if (canSee(slave)) {
				r.push(`staring`);
			} else {
				r.push(`pointing ${his} nose`);
			}
			r.push(`专注地凝视你的胯部。`);
		} else if (slave.origin === "$He为了逃避旧世界妓女艰难的生活而自愿沦为奴隶。") {
			r.push(`想知道你手下一名正在接客的${girl}会面临什么。`);
		} else if ((slave.origin === "$He 为了获得现代产前护理而接受了奴役。") || (slave.origin === "$He 因担心街头生活危及 $his 的孕期，将 $himself 卖为奴隶。")) {
			r.push(`希望你能立刻给 ${him} 现代医学治疗。`);
		} else if (slave.origin === "$He 接受了奴役，因为这是 $his 获得手术、将 $him 变成女人的唯一途径。") {
			r.push(`希望你立即安排 ${his} 的性别重置手术。`);
		} else if (slave.origin === "$He出于加入性自由社会的错误愿望而自愿为奴。") {
			r.push(`希望${he}做出了正确的决定，并稍作幻想，目光扫过${his}半硬的鸡巴。`);
		} else if (slave.origin === "$He 接受奴役，是为了获得比 $he 作为移民时更好的生存机会。") {
			r.push(`想知道作为性奴隶的生活会是怎样。`);
		} else if (slave.origin === "$He来找你，是为了逃避被卖给残酷的主人，此前$his制片人已将$his的债务告知了$him。") {
			r.push(`想知道${he}即使身为奴隶，是否还能继续为你的人民表演。`);
		} else {
			r.push(`害羞地看着你，脸红了。`);
		}

		if (slave.gingering) {
			let seed = "sale";
			if (slave.gingering.detected) {
				if (slave.gingering.detection === "slaver") {
					seed = "出售，正如你的奴隶贩运经验所揭示的";
				} else if (slave.gingering.detection === "mercenary") {
					seed = "出售，因为卖家面对你令人畏惧的声望承认了这一点";
				} else if (slave.gingering.detection === "force") {
					seed = "出售，因为卖家面对你致命的声望承认了这一点";
				} else {
					seed = "出售，正如你所怀疑的";
				}
			}

			if (slave.gingering.type === "antidepressant") {
				r.push(`${His} 的摄入毒理学检测显示${he}曾`);
				if (slave.gingering.detected) {
					r.push(`indeed`);
				}
				r.push(`被喂了抗抑郁药，好让 ${him} 在 ${seed} 面前显得没那么胆怯。${He} 的实际信任度远不如 ${he} 在市场上表现出的那样。`);
			} else if (slave.gingering.type === "depressant") {
				r.push(`${His} 的摄入毒理学检测显示${he}曾`);
				if (slave.gingering.detected) {
					r.push(`indeed`);
				}
				r.push(`给${him}服用了镇静剂，使${him}对${seed}来说不那么可恨。${He}远没有${he}在市场上表现出的那样顺从。`);
			} else if (slave.gingering.type === "stimulant") {
				r.push(`${His} 的摄入毒理学检测显示${he}曾`);
				if (slave.gingering.detected) {
					r.push(`indeed`);
				}
				r.push(`被喂了兴奋剂，好让 ${him} 在 ${seed} 面前显得更健康。${He} 的实际活力远不如 ${he} 在市场上表现出的那样。`);
			} else if (slave.gingering.type === "vasoconstrictor") {
				r.push(`${His} 的摄入毒理学检测显示${he}曾`);
				if (slave.gingering.detected) {
					r.push(`indeed`);
				}
				r.push(`被给予了一种血管收缩剂，让 ${his} 的阴茎看起来更女性化以适合 ${seed}。它比市场上看起来的更大，更容易变硬。`);
			} else if (slave.gingering.type === "vasodilator") {
				r.push(`${His} 的摄入毒理学检测显示${he}曾`);
				if (slave.gingering.detected) {
					r.push(`indeed`);
				}
				r.push(`给 ${him} 一种血管扩张剂，以让 ${seed} 有过度的勃起。${His} 的阴茎在市面上看起来比实际要大一些，而 ${he} 并不是一直都很坚硬。`);
			} else if (slave.gingering.type === "aphrodisiac") {
				r.push(`${His} 的摄入毒理学检测显示${he}曾`);
				if (slave.gingering.detected) {
					r.push(`indeed`);
				}
				r.push(`给${him}服用了催情剂，使其在${seed}内性欲高涨并对所有人产生性趣。${His}真正的性欲和性取向仍有待发现。`);
			} else {
				r.push(`仔细观察 ${his} 的肛门，发现 ${he} 的`);
				if (slave.gingering.detected) {
					r.push(`indeed`);
				}
				r.push(`被添加了刺激物，以使 ${him} 展示 ${his} 的臀部，当展示给 ${seed} 时。 ${He} 并不是真正的肛交爱好者。`);
			}
			slave = slave.beforeGingering; // cancel gingering proxy from here on.
		}

		if (V.seeRace === 1) {
			if (slave.overrideRace !== 1) {
				slave.origRace = slave.race;
			}
			if (slave.race !== slave.origRace) {
				r.push(`血液检测显示，${he}原本是${slave.origRace}，而不是${slave.race} ${(PC.skill.medicine >= 50 || PC.skill.slaving >= 50) ? `, just as you suspected` : ``}.`);
			}
		}
		if (slave.skin !== slave.origSkin) {
			if (slave.skin !== "sun tanned" && slave.skin !== "spray tanned") {
				r.push(`皮肤扫描显示，${his}的皮肤原本是${slave.origSkin}，而不是${slave.skin}${(PC.skill.medicine >= 75 || PC.skill.slaving >= 75) ? `, just as you suspected` : ``}.`);
			}
		}

		slave.oldDevotion = slave.devotion;
		slave.oldTrust = slave.trust;

		if (slave.vagina < 0) {
			slave.skill.vaginal = 0;
		}

		if (slave.piercing.nipple.weight > 0) {
			if (slave.nipples === "partially inverted" || slave.nipples === "flat") {
				slave.nipples = "cute";
			} else if (slave.nipples === "inverted") {
				slave.nipples = "puffy";
			}
		}

		if (slave.vagina > -1 && slave.dick === 0) {
			if (PC.dick === 0 && PC.boobs >= 300) {
				r.push(`${He}看着你，看到另一个女人，因此<span class="mediumaquamarine">稍微不那么害怕</span>你会强奸和虐待${him}。`);
				slave.trust += 4;
			}
		} else if (slave.career === "a Futanari Sister") {
			if (PC.dick !== 0 && PC.boobs >= 300 && PC.vagina !== -1) {
				if (V.TFS.schoolPresent === 1) {
					r.push(`${He}当然听说过你，毕竟你自己也是个双性人，而且还是修女们的慷慨赞助人。${He}觉得<span class="mediumaquamarine">非常幸运</span>，因为${he}将要成为你的奴隶，更不用说<span class="hotpink">几乎绝望</span>地想要和你发生关系。`);
					slave.devotion += 10;
					slave.trust += 10;
				} else {
					if (canSee(slave)) {
						r.push(`Seeing`);
					} else {
						r.push(`Learning`);
					}
					r.push(`你也是个双性人，${he}的<span class="mediumaquamarine">欣慰</span>，${he}将成为你的奴隶，更不用说<span class="hotpink">非常渴望</span>和你发生关系。`);
					slave.devotion += 5;
					slave.trust += 5;
				}
			}
		} else if ((slave.boobs > 400) && (slave.dick > 0)) {
			if (PC.dick !== 0 && ((PC.boobs >= 400) || (PC.vagina !== -1))) {
				r.push(`${He} 看向你，看到一个同为间性人的同伴，于是 <span class="mediumaquamarine">相当抱有希望</span>，觉得 ${he} 会为你找到一个有同情心的主人。`);
				slave.trust += 4;
			}
		}

		if ((slave.attrXX > 50) || (slave.energy > 95) && slave.behavioralFlaw !== "hates women" && slave.trust >= -20) {
			if (PC.boobs >= 400) {
				r.push(`${He}似乎觉得你很漂亮，更愿意<span class="hotpink">争取你的认可</span>，而不是${he}原本会做的那样。${He}在${he}认为你没注意的时候偷偷打量着你的胸部。`);
				slave.devotion += 4;
			}
		}

		if (slave.behavioralFlaw === "hates women" && slave.devotion <= 50) {
			if (PC.dick === 0 && PC.boobs >= 300) {
				r.push(`${He} 显然并不觉得你一开始就很有吸引力，并且<span class="mediumorchid">更不急于讨好你</span>，不如 ${he} 原本会有的那样热切。`);
				slave.devotion -= 5;
			}
		}

		if ((slave.attrXY > 50 || slave.energy > 95) && slave.behavioralFlaw !== "hates men" && slave.trust >= -20) {
			if (PC.dick !== 0 && PC.boobs < 300) {
				r.push(`${He}似乎觉得你很英俊，更愿意<span class="hotpink">争取你的认可</span>，而不是${he}原本会做的那样。${He}在${he}认为你没注意的时候偷偷打量着你的下体。`);
				slave.devotion += 4;
			}
		}

		if (slave.devotion >= -20) {
			if (slave.actualAge > 35) {
				if (PC.visualAge < 35) {
					if ((slave.behavioralFlaw !== "hates men" && PC.title === 1) || (slave.behavioralFlaw !== "hates women" && PC.title === 0)) {
						r.push(`${He}试图掩饰对你的年龄感到的${his}惊讶，不断偷瞄着${his}自己裸露的身体，然后又回到你身上，显然在疑惑这样一位<span class="hotpink"> gorgeous young ${womanP}'s</span>对像${him}这样年长的奴隶的兴趣。`);
						slave.devotion += 4;
					}
				}
			} else if (slave.actualAge < 25) {
				if (PC.visualAge >= 50) {
					if ((slave.behavioralFlaw !== "hates men" && PC.title === 1) || (slave.behavioralFlaw !== "hates women" && PC.title === 0)) {
						r.push(`${He}不断偷瞄着你的脸，可能在与${his}对你的年龄产生的感受做斗争。最终${he}似乎放松下来并接受了，带着一种<span class="hotpink">明显的兴奋</span>，对${his}自己愿意与一位年长者在一起感到欣喜。`);
						if (PC.title === 1) {
							r.push(`man.`);
						} else {
							r.push(`lady.`);
						}
						slave.devotion += 4;
					}
				}
			}
		}

		if (PC.pregKnown === 1) {
			if (PC.career === "escort") { // switch to .belly
				if (PC.belly >= 1000) {
					if (slave.fetish === "pregnancy") {
						if (slave.fetishKnown === 0) {
							r.push(`${He} 不断偷瞄你的`);
							if (PC.belly >= 120000) {
								r.push(`massive`);
							} else if (PC.belly >= 60000) {
								r.push(`giant`);
							} else if (PC.belly >= 15000) {
								r.push(`huge`);
							} else if (PC.belly >= 5000) {
								r.push(`big`);
							}
							r.push(`baby bump.`);
							if (canAchieveErection(slave)) {
								r.push(`${His} 的阴茎迅速变硬。`);
							}
							r.push(`你调皮地问${he}是否想什么时候试试，引得${girl}发出一阵高兴的尖叫。<span class="green">${He}是个恋孕癖！</span>`);
							slave.fetishKnown = 1;
						} else {
							r.push(`${He} 不断偷瞄你的`);
							if (PC.belly >= 120000) {
								r.push(`massive`);
							} else if (PC.belly >= 60000) {
								r.push(`giant`);
							} else if (PC.belly >= 15000) {
								r.push(`huge`);
							} else if (PC.belly >= 5000) {
								r.push(`big`);
							}
							r.push(`baby bump.`);
							if (canAchieveErection(slave)) {
								r.push(`${His} 的阴茎迅速变硬。`);
							}
							r.push(`当你检查${him}时，你小心地轻轻将怀孕的肚子擦过${him}。到结束时，${He}几乎充满了欲望，<span class="hotpink">迫切地想要取悦你</span>，这样${he}就能靠近那个肚子了。`);
							slave.devotion += 5;
						}
					} else {
						r.push(`你的怀孕对${him}来说很明显，这意味着两件事：你将不再能有效地管教${him}，导致${him}变得<span class="mediumorchid">更愿意违抗</span>，而且你将会变得要求多且渴望，甚至可能<span class="gold">使用武力让${him}做你想做的事</span>。`);
						slave.trust -= 10;
						slave.devotion -= 10;
					}
				}
			} else {
				if (PC.belly >= 1500) {
					if (slave.fetish === "pregnancy") {
						if (slave.fetishKnown === 0) {
							r.push(`${He} 不断偷瞄你的`);
							if (PC.belly >= 120000) {
								r.push(`massive`);
							} else if (PC.belly >= 60000) {
								r.push(`giant`);
							} else if (PC.belly >= 15000) {
								r.push(`huge`);
							} else if (PC.belly >= 5000) {
								r.push(`big`);
							}
							r.push(`baby bump.`);
							if (canAchieveErection(slave)) {
								r.push(`${His} 的阴茎迅速变硬。`);
							}
							r.push(`你调皮地问${he}是否想有时感受一下，这让${girl}发出了一阵高兴的尖叫。<span class="green">${He}是个受孕癖好者！</span>`);
							slave.fetishKnown = 1;
						} else {
							r.push(`${He} 不断偷瞄你的`);
							if (PC.belly >= 120000) {
								r.push(`massive`);
							} else if (PC.belly >= 60000) {
								r.push(`giant`);
							} else if (PC.belly >= 15000) {
								r.push(`huge`);
							} else if (PC.belly >= 5000) {
								r.push(`big`);
							}
							r.push(`baby bump.`);
							if (canAchieveErection(slave)) {
								r.push(`${His} 的阴茎迅速变硬。`);
							}
							r.push(`当你检查${him}时，你小心地轻轻将怀孕的肚子擦过${him}。到结束时，${He}几乎充满了欲望，<span class="hotpink">迫切地想要取悦你</span>，这样${he}就能靠近那个肚子了。`);
							slave.devotion += 5;
						}
					} else {
						r.push(`你的怀孕对${him}来说很明显，这意味着两件事：你将不再能有效地管教${him}，导致${him}变得<span class="mediumorchid">更愿意违抗</span>，而且你将会变得要求多且渴望，甚至可能<span class="gold">使用武力让${him}做你想做的事</span>。`);
						slave.trust -= 10;
						slave.devotion -= 10;
					}
				}
			}
		}

		if (PC.boobs >= 1400) {
			if (slave.fetish === "boobs") {
				if (slave.fetishKnown === 0) {
					r.push(`${He} 不断偷瞄你丰满的胸部${canAchieveErection(slave) ? `, ${his} dick rapidly hardening` : ``}. You stretch ${(canSee(slave)) ? `, giving ${him} a fantastic view of your breasts,` : ``} before circling around behind ${him} and cupping ${his} chest. Between your tits against ${his} 背后，还有你装出来的那副撩人的丰满 ${his} breasts will be, ${he} can't contain ${himself}; ${he} cums from overstimulation, completely pinning ${him} <span class="green">as a breast fetishist!</span>`);
					slave.fetishKnown = 1;
				} else {
					r.push(`${He} 不断偷瞄你丰满的胸部${(canAchieveErection(slave)) ? `, ${his} dick rapidly hardening` : ``}。当你检查${him}时，你小心翼翼地不断“不小心”用胸部蹭${him}，然后“绊倒”，让${his}的脸埋进你的胸口。到最后${He}几乎欲火焚身，并且<span class="hotpink">急切地想取悦你</span>，这样${he}就能靠近那对乳房。`);
					slave.devotion += 5;
				}
			}
		}

		if (V.enduringTrust > 20) {
			if (slave.trust >= -20) {
				r.push(`${He}注意到你顶层公寓周围的大多数奴隶${he}似乎都信任你，希望${he}也能<span class="mediumaquamarine">信任你，</span>。`);
				slave.trust += 1;
			}
		} else {
			if (slave.trust < 50) {
				r.push(`${He} 注意到 ${he} 在顶层公寓周围看到的大多数奴隶似乎都怕你，于是也开始 <span class="gold">怕你</span>。`);
				slave.trust -= 2;
			}
		}

		if (V.enduringDevotion > 20) {
			if (slave.devotion >= -20) {
				r.push(`${He} 看到大多数奴隶 ${he} 看到你豪宅周围的人都像你一样，希望 ${he} 能 <span class="hotpink"> 像你 </span> 一样 ${himself}。`);
				slave.devotion += 1;
			}
		} else {
			if (slave.devotion <= 50) {
				r.push(`${He} 看到大多数奴隶 ${he} 看到的在你豪宅周围的奴隶都讨厌你，开始 <span class="mediumorchid">讨厌你</span> 一点点 ${himself}。`);
				slave.devotion -= 2;
			}
		}

		if (PC.career === "escort" || PC.career === "prostitute" || (PC.career === "child prostitute" && PC.visualAge >= V.minimumSlaveAge)) {
			r.push(`${He} recognizes you as a whore, leading ${him} to <span class="defiant inc">fear you less;</span> however, ${his} views of you also leave ${him} less willing to <span class="mediumorchid">listen to you.</span>`);
			slave.devotion -= 10;
			slave.trust += 10;
		} else if (PC.career === "child prostitute") { // actually underage
			r.push(`${He} is <span class="devotion dec">disgusted to recognize such a young ${girlP} as a whore;</span> however, ${he} <span class="defiant inc">觉得没什么理由怕你。</span>`);
			slave.devotion -= 20;
			slave.trust += 20;
		} else if (PC.career === "servant" || PC.career === "handmaiden" || PC.career === "child servant") { // rework off clothes
			if (canSee(slave)) {
				r.push(`Seeing`);
			} else {
				r.push(`Having`);
			}
			r.push(`you in your`);
			if (PC.title === 0) {
				r.push(`maid's dress`);
			} else {
				r.push(`maid's outfit`);
			}
			r.push(`<span class="defiant inc">calms ${his} fears;</span> however, ${he} is unwilling to <span class="devotion dec">listen to a servant.</span>`);
			slave.devotion -= 3;
			slave.trust += 10;
		} else if (PC.career === "gang") {
			r.push(`${He} 从各种犯罪报道中认出了你，<span class="trust dec">让 ${him} 对在你手下生活会是什么样子充满恐惧</span>。`);
			slave.trust -= 10;
		} else if ((PC.career === "hoodlum" || PC.career === "street urchin") && canSee(slave)) { // switch to tat?
			r.push(`${He} 最初对被这样一个色彩斑斓的角色所拥有感到不屑一顾，<span class="trust dec">但 ${he} 很快就黯然失色了</span>，一旦 ${he} 看到你脖子上装饰的帮派标志。`);
			slave.trust -= 10;
		}

		if (canSee(slave)) {
			const intimidated = intimidationDegree(slave, PC);
			if (intimidated > 0) {
				r.push(`${He}觉得你的外表令人畏惧，让${him}在你身边<span class="trust dec">紧张不安</span>。`);
			} else if (intimidated < 0) {
				r.push(`你看起来并不怎么吓人，这让${him} <span class="trust inc">放松了对${his}的警惕。</span>`);
			}
			slave.trust += 2 * intimidated;
		}

		if (PC.rumor === "force") {
			if (slave.devotion <= 20) {
				if (slave.trust > 0) {
					r.push(`${He}似乎听说了关于你冷酷无情的传闻，<span class="gold">惊恐之下服从了。</span>`);
					slave.trust -= 25;
				} else if (slave.trust > -10) {
					r.push(`${He}似乎听说了关于你冷酷无情的传闻，<span class="gold">恐惧地服从了。</span>`);
					slave.trust -= 20;
				} else if (slave.trust >= -20) {
					r.push(`${He}似乎听说了关于你冷酷无情的传闻，<span class="gold">被吓得服从了。</span>`);
					slave.trust -= 15;
				}
			}
		} else if (PC.rumor === "diligence") {
			r.push(`${He} 看来已经听到了关于你品行的传闻，<span class="mediumaquamarine">对你的恐惧减少了</span>，而更 <span class="hotpink">愿意喜欢你</span>。`);
			slave.devotion += 5;
			slave.trust += 5;
		}

		if (slave.accent >= 3) {
			if (slave.trust > 20) {
				r.push(`在被奴役的过程中，${him} 很快意识到 ${he} 几乎无法理解足够的 ${V.language} 来听从命令。${He} 的 <span class="gold"> 被突然出现的危险吓坏了</span>，${he} 甚至无法做到 ${he} 被告诉的事情，即使 ${he} 想这么做。`);
				slave.trust -= 5;
			} else if (slave.devotion <= 20) {
				if (slave.intelligence + slave.intelligenceImplant > 50) {
					r.push(`${He} 几乎无法理解 ${V.language} 的语言，但 ${he} 聪明到足以理解发生在 ${him} 身上的每一件事。即使如此，<span class="mediumaquamarine"> 一些恐惧被推迟了，</span> 因为成为性奴隶的残酷现实对 ${him} 来说可能还不清楚。`);
					slave.trust += 10;
				} else if (slave.intelligence + slave.intelligenceImplant >= -15) {
					r.push(`${He} 几乎无法理解足够的 ${V.language} 来理解发生在 ${him} 身上的事。这种无能 <span class="mediumaquamarine"> 推迟了大量恐惧，</span> 因为 ${his} 精确的未来对 ${him} 来说还不明确。`);
					slave.trust += 10;
				} else {
					r.push(`${He} 几乎完全无法理解 ${V.language}，对 ${him} 正在发生的事情也几乎一无所知。这让 ${him} <span class="mediumaquamarine"> 不知道 ${he} 应该有多害怕，</span> 因为 ${he} 太愚蠢了，不被告诉的话根本无法明白。`);
					slave.trust += 25;
				}
			}
		}

		if (V.arcologies[0].FSSupremacist >= 50) {
			if (slave.origin === "你判处 $him 为奴，作为对违反当地种族隔离法律的惩罚。") {
				if (slave.race === V.arcologies[0].FSSupremacistRace) {
					r.push(`${He} <span class="gold">有理由担心${his}的安全</span>，因为你现在知道${he}只是${addA(slave.origRace)}在假装成你方穹顶城市的受宠种族。`);
					slave.trust -= 10;
				}
			} else if (slave.race === V.arcologies[0].FSSupremacistRace) {
				r.push(`${He}意识到${he}是您摩天大楼中受优待种族的成员，并<span class="mediumaquamarine">希望</span>这能换来${him}良好的待遇。`);
				slave.trust += 2;
			} else {
				r.push(`${He}意识到${he}并不是你摩天大楼中受优待的种族成员，而<span class="gold">担心</span>这会导致${him}遭受更多的虐待。`);
				slave.trust -= 4;
			}
		}

		if (V.arcologies[0].FSSubjugationist >= 50) {
			if (slave.origin === "你判处 $him 为奴，作为对违反当地种族隔离法律的惩罚。") {
				if (slave.origRace === V.arcologies[0].FSSubjugationistRace) {
					r.push(`${He} <span class="gold"> 正当担心 ${his} 的未来</span>，现在你知道 ${he} 是一个低于人类的 ${slave.origRace}，竟然还敢假装不是。`);
					slave.trust -= 10;
				}
			} else if (slave.race !== V.arcologies[0].FSSubjugationistRace) {
				r.push(`${He} 意识到 ${he} 并不是这里被认为低于人类的人之一，<span class="mediumaquamarine"> 希望</span> 这能让 ${him} 避免一些虐待。`);
				slave.trust += 2;
			} else {
				r.push(`${He} 意识到 ${he} 是这里被认为低于人类的人之一，<span class="gold"> 担心</span> ${he} 将无法避免被贬低。`);
				slave.trust -= 4;
			}
		}

		if (V.arcologies[0].FSIntellectualDependency >= 50) {
			if (slave.intelligence <= -50) {
				r.push(`${He}意识到你的摩天大楼价值观把愚蠢的奴隶视为低等，<span class="mediumaquamarine">希望</span> ${he}能适应${his}低下的智力。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSSlaveProfessionalism >= 50) {
			if (slave.intelligence + slave.intelligenceImplant >= 75) {
				r.push(`${He}意识到你的摩天大楼价值观重视智慧，<span class="mediumaquamarine">期待</span> ${his}的智力能证明${his}的价值。`);
				slave.trust += 2;
			} else if (slave.intelligence + slave.intelligenceImplant < 10) {
				r.push(`${He} 意识到你的生态建筑重视智力，并<span class="gold">担心</span> ${he} 不够聪明，跟不上社会的期望。`);
				slave.trust -= 4;
			}
		}

		if (V.arcologies[0].FSRepopulationFocus >= 50) {
			if (slave.pregKnown === 1) {
				r.push(`${He} 意识到你的生态建筑重视生育，而 <span class="mediumaquamarine"> 希望 </span> ${he} 因怀孕而受到温柔对待。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSRestart >= 50) {
			if (slave.pregKnown === 0) {
				r.push(`${He}认识到${his}在社会中的位置，并<span class="mediumaquamarine">感到高兴</span> ${he}没有怀孕。`);
				slave.trust++;
			}
		}

		if (V.arcologies[0].FSGenderRadicalist >= 50) {
			if (slave.dick > 0) {
				if (slave.anus > 0) {
					r.push(`${He}意识到你的摩天大楼接受有阴茎的女孩，而且如果${he}符合条件，${he}<span class="mediumaquamarine">希望</span>在这里能受到良好的对待。`);
					slave.trust += 2;
				} else {
					r.push(`${He} 意识到这里带阴茎的女孩会接受肛交，而 <span class="gold"> 担心 ${his} 的处女肛门。</span>`);
					slave.trust -= 4;
				}
			}
		}

		if (V.arcologies[0].FSGenderFundamentalist >= 50) {
			if (slave.dick === 0) {
				r.push(`${He} 意识到 ${he} 有机会在你的生态建筑中顺应性别角色，并 <span class="mediumaquamarine">希望</span> 通过这种方式避免虐待。`);
				slave.trust += 2;
			} else {
				r.push(`${He}意识到你的摩天大楼文化对像${him}这样的${girl}持贬低态度，而<span class="gold">担心</span>会导致${he}被滥用。`);
				slave.trust -= 4;
			}
		}

		if (V.arcologies[0].FSPaternalist >= 50) {
			r.push(`${He} 意识到你生态建筑里的市民都会照顾自己的奴隶，你尤其如此，于是 <span class="mediumaquamarine">希望</span> ${he} 在这里能过得好。`);
			slave.trust += 2;
		}

		if (V.arcologies[0].FSDegradationist >= 50) {
			r.push(`${He}意识到，对${him}来说，你的生态建筑很可能是一个无尽的地狱，并<span class="gold">惊恐万分。</span>`);
			slave.trust -= 5;
		}

		if (V.arcologies[0].FSBodyPurist >= 50) {
			if (slave.boobsImplant > 0 || slave.buttImplant > 0 || slave.waist < -95 || slave.lipsImplant > 0 || slave.faceImplant >= 30) {
				r.push(`${He}意识到你的摩天大楼不赞成像${hers}这样的身体改造，<span class="gold">担心</span>${he}会因此接受进一步的手术以净化${him}。`);
				slave.trust -= 4;
			} else {
				r.push(`${He}意识到你的摩天大楼综合体赞同像${hers}这样的自然身体，并<span class="mediumaquamarine">信任</span>，认为${he}将被允许保持原样。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSTransformationFetishist >= 50) {
			if (slave.boobsImplant > 0 || slave.buttImplant > 0 || slave.waist < -95 || slave.lipsImplant > 0 || slave.faceImplant >= 30) {
				r.push(`${He}意识到你的摩天大楼综合体赞同像${hers}这样的身体改造，并<span class="mediumaquamarine">信任</span>，认为${he}将因这些改造而受到重视。`);
				slave.trust += 2;
			} else {
				r.push(`${He}意识到你的摩天大楼综合体不赞同像${hers}这样的自然身体，并<span class="gold">害怕</span>，认为${he}很快就会成为整形外科医生的玩物。`);
				slave.trust -= 4;
			}
		}

		if (V.arcologies[0].FSMaturityPreferentialist >= 50) {
			if (slave.actualAge > 30) {
				r.push(`${He}意识到你的生态建筑看重年长的${girl}，并<span class="mediumaquamarine">希望</span>这里会更好。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSYouthPreferentialist >= 50) {
			if (slave.actualAge > 30) {
				r.push(`${He}意识到你的摩天大楼对年长的${girl}没什么用，<span class="gold">担心</span>${he}在这里会被虐待。`);
				slave.trust -= 4;
			} else if (slave.actualAge < 18) {
				/* begin is a child block */
				/* Set understands to 0 or 1 to reflect whether ${he} understands. */
				let understands = 0;
				if ((slave.origin === "$He在一所激进的奴隶学校长大，从很小的时候起就受到$him的调教，以至于$he从未经历过男性青春期。") || (slave.origin === "$He 在一所激进的奴隶学校中长大，该校从$him很小的时候起就对其使用药物和手术。") || (slave.origin === "$He 在一所激进的奴隶学校长大，以匹配 $his 的双胞胎。")) {
					understands = 1;
				} else if (isSexuallyPure(slave)) {
					if (slave.intelligence > jsRandom(0, 50)) {
						understands = 1;
					}
				} else {
					if (slave.intelligence > jsRandom(-50, 50)) {
						understands = 1;
					}
				}
				if (understands < 1) {
					r.push(`${He}听说你喜欢小一点的${girl}，<span class="mediumaquamarine">感到安心</span>，因为${he}误解了这意味着什么。`);
					slave.trust += 2;
				} else if (slave.sexualQuirk === "perverted") {
					r.push(`${He}听说你喜欢小一点的${girl}，<span class="mediumaquamarine">希望</span>匹配你的品味意味着${he}会得到良好的对待。`);
					slave.trust += 2;
				} else if ((slave.sexualQuirk === "size queen") && PC.dick !== 0) {
					r.push(`${He}听说你喜欢小${girl}s，一想到你的 dick 会有多大，<span class="hotpink">就忍不住${his}舔</span>${him}的嘴唇。`);
					slave.devotion += 2;
				} else if ((slave.sexualFlaw === "repressed") || (slave.sexualFlaw === "shamefast") || (slave.behavioralFlaw === "devout")) {
					r.push(`${He}听说你喜欢小${girl}s，<span class="gold">非常害怕</span>，因为${he}完全明白这意味着什么。`);
					slave.trust -= 5;
				} else if ((slave.sexualFlaw === "hates oral") || (slave.sexualFlaw === "hates anal") || (slave.sexualFlaw === "hates penetration") || (isSexuallyPure(slave) && (50 >= jsRandom(1, 100)))) {
					r.push(`${He}听说你喜欢小${girl}s，<span class="gold">担心</span>你可能会对${him}做些什么。`);
					slave.trust -= 4;
				} else {
					r.push(`${He}听说你喜欢小一点的${girl}，<span class="mediumaquamarine">希望</span>匹配你的品味意味着${he}会得到良好的对待。`);
					slave.trust += 2;
				}
				/* end is a child block */
			}
		}

		if (V.arcologies[0].FSPetiteAdmiration >= 50) {
			if (heightPass(slave)) {
				r.push(`${He}意识到你的生态建筑偏爱矮个奴隶，<span class="mediumaquamarine">希望</span>在这里的生活会不错。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSStatuesqueGlorification >= 50) {
			if (heightPass(slave)) {
				r.push(`${He}意识到你的生态建筑偏爱高个子，<span class="mediumaquamarine">希望</span> ${he}还能保留一些尊严。`);
				slave.trust += 2;
			} else {
				r.push(`${He}意识到你的摩天大楼更青睐高个子，而<span class="gold">anticipates</span> ${his}因身高不足而只能带来${him}无尽的折磨。`);
				slave.trust -= 4;
			}
		}

		if (V.arcologies[0].FSSlimnessEnthusiast >= 50) {
			if (slave.boobs < 500 && slave.butt < 3 && slave.weight <= 10 && slave.muscles <= 30) {
				r.push(`${He}意识到${he}拥有适合你弧ology的时尚身材，并<span class="mediumaquamarine">希望</span>这能为${him}赢得一些善意。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSAssetExpansionist >= 50) {
			if (slave.butt > 4 && slave.boobs > 800) {
				r.push(`${He}意识到${he}拥有适合你弧ology的时尚身材，并<span class="mediumaquamarine">希望</span>这能为${him}赢得一些善意。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSPastoralist >= 50) {
			if (slave.pregKnown === 1 || slave.lactation > 0) {
				r.push(`${He}意识到你的弧光城看重拥有母性体态的奴隶，而<span class="mediumaquamarine">希望</span> ${he}不会因为拥有这样的身体而成为低价值奴隶。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSPhysicalIdealist >= 50) {
			if (slave.muscles > 5) {
				r.push(`${He} 意识到肌肉在这里受人尊重，尽管 ${he} isn't truly swole, ${he}'s partway there; ${he} <span class="mediumaquamarine">hopes</span> ${he}'ll 会保持健康强壮。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSHedonisticDecadence >= 50) {
			if (slave.behavioralFlaw === "gluttonous") {
				r.push(`${He} 意识到这里更偏爱肥胖的奴隶，而作为一个贪吃鬼，已经迫不及待想<span class="mediumaquamarine">把 ${himself} 吃到反胃</span>。`);
				slave.trust += 2;
			} else if ((slave.weight > 130) && slave.behavioralFlaw !== "anorexic") {
				r.push(`${He}意识到这里更喜欢胖奴隶，而由于${he}已经相当肥胖了，${he} <span class="mediumaquamarine">希望</span> ${he}能很快适应这里。再加上如果自助餐厅是24小时营业的话。`);
				slave.trust += 2;
			} else if ((slave.weight > 10) && slave.behavioralFlaw !== "anorexic") {
				r.push(`${He} 意识到这里偏爱胖乎乎的奴隶，尽管 ${he} isn't truly fat, ${he}'s partway there; ${he} <span class="mediumaquamarine">hopes</span> ${he}'ll 会吃得饱、过得开心。`);
				slave.trust += 2;
			} else if (slave.behavioralFlaw === "anorexic") {
				r.push(`${He} 意识到在这里肥胖的奴隶更受欢迎，这意味着 ${he} 也会 <span class="gold">被养胖。</span>`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSChattelReligionist >= 50) {
			if (slave.intelligence + slave.intelligenceImplant < -50) {
				r.push(`${His} 天真的头脑自然而然地接受被告诉${his}作为奴隶的角色是正当的，并且${he}天真地<span class="mediumaquamarine">希望</span>你的摩天大楼的宗教会保护${him}免受伤害。`);
				slave.trust += 2;
			} else if (slave.intelligence + slave.intelligenceImplant > 50) {
				r.push(`${His}聪慧的头脑<span class="gold">畏惧</span>生活在一座奴隶制已具有宗教意义的生态建筑中的后果。`);
				slave.trust -= 4;
			}
		}

		if (V.arcologies[0].FSRomanRevivalist >= 50) {
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				r.push(`尽管${he}知道这并不是真正正宗的罗马复兴，${his}聪明的头脑理解罗马习俗对奴隶的潜在好处，并且${he}<span class="mediumaquamarine">希望</span>在你的摩天大楼中生活会以美德来管理。`);
				slave.trust += 2;
			}
		} else if (V.arcologies[0].FSAztecRevivalist >= 50) {
			if (slave.intelligenceImplant >= 15) {
				r.push(`尽管${he}知道这并不是真正正宗的古代阿兹特克复兴，${his}受过教育的头脑理解古代阿兹特克习俗对奴隶的潜在好处，并且${he}<span class="mediumaquamarine">希望</span>你的摩天大楼会尊重地使用${his}的奉献。`);
				slave.trust += 2;
			}
		} else if (V.arcologies[0].FSNeoImperialist >= 50) {
			if (slave.intelligenceImplant >= 15) {
				r.push(`虽然${he}对你们融合社会及其使用高科技来强制执行封建规范的做法持怀疑态度，但${his}受过教育的头脑认识到，一个严格以荣誉为基础的社会对奴隶可能有潜在的好处，并且${he} <span class="mediumaquamarine">hopes</span>你们的摩天大楼如果${he}表现出${his}服从，会公平对待${him}。`);
				slave.trust += 2;
			}
		} else if (V.arcologies[0].FSEgyptianRevivalist >= 50) {
			if (slave.intelligenceImplant >= 15) {
				r.push(`虽然${he}知道这并不是真正正宗的古埃及复兴，但${his}受过教育的头脑认识到，古埃及的风俗对奴隶可能有潜在的好处，并且${he} <span class="mediumaquamarine">hopes</span>你们的摩天大楼会很好地、尊重地利用${his}的知识。`);
				slave.trust += 2;
			}
		} else if (V.arcologies[0].FSEdoRevivalist >= 50) {
			if (slave.intelligenceImplant >= 15) {
				r.push(`虽然${he}知道这并不是真正正宗的封建日本复兴，但${his}受过教育的头脑认识到，传统日本的风俗对奴隶可能有潜在的好处，并且${he} <span class="mediumaquamarine">hopes</span>你们的摩天大楼会以一定程度的荣誉对待那些行为良好的人。`);
				slave.trust += 2;
			}
		} else if (V.arcologies[0].FSArabianRevivalist >= 50) {
			if (slave.intelligenceImplant >= 15) {
				r.push(`虽然${he}知道这并不是对旧哈里发国真正意义上的复原，但${his}受过教育的头脑理解旧阿拉伯法律和文化对奴隶可能带来的潜在好处，并且${he} <span class="mediumaquamarine">希望</span>你的摩天大楼已经吸收了足够的古老智慧，能够尊重奴隶。`);
				slave.trust += 2;
			}
		} else if (V.arcologies[0].FSChineseRevivalist >= 50) {
			if (slave.intelligenceImplant >= 15) {
				r.push(`虽然${he}知道这并不是对古代中国真正意义上的复原，但${his}受过教育的头脑理解古代儒家哲学对奴隶可能带来的潜在好处，并且${he} <span class="mediumaquamarine">希望</span>你的摩天大楼至少维持一些秩序和保守主义的假象。`);
				slave.trust += 2;
			}
		} else if (V.arcologies[0].FSAntebellumRevivalist >= 50) {
			if (slave.intelligenceImplant >= 15) {
				r.push(`虽然${he}知道这并不是对战前南方真正意义上的复原，但${his}受过教育的头脑理解南方习俗对奴隶可能带来的潜在好处，并且${he} <span class="mediumaquamarine">希望</span>你的摩天大楼会将${him}置于一个受珍视的位置。`);
				slave.trust += 2;
			}
		}

		if (V.arcologies[0].FSPaternalistLaw === 1) {
			r.push(`${He}`);
			if (canSee(slave)) {
				r.push(`saw`);
			} else if (canHear(slave)) {
				r.push(`overheard`);
			} else {
				r.push(`passed through`);
			}
			r.push(`在前往${his}顶层公寓的路上，你看到了很多关于你的生态穹顶及其社会的景象，对所有快乐健康的奴隶感到惊讶。${He} <span class="mediumaquamarine">开始信任</span>，认为${he}会成为他们的一员，并<span class="hotpink">期待见到</span>建造这个地方的人。`);
			slave.trust += 4;
			slave.devotion += 4;
		}

		if (canSee(slave) && V.eventResults.artifactsBought?.includes("chinese") && ["Chinese", "Taiwanese", "Mongolian", "Vietnamese"].includes(slave.nationality)) {
			r.push(`${He}凝视着那尊巨大的古老木雕——大慈大悲观世音菩萨像。据你所知，它其实没有任何超自然的力量，但${he}仍然因为这位“慈悲女神”就在身旁而感到<span class="trust inc">安心</span>。`);
			slave.trust += 2;
			if (slave.intelligence + slave.intelligenceImplant > 50) {
				if (V.arcologies[0].FSPaternalist >= 50) {
					r.push(`你似乎真心以观音的慈悲为怀，这让${him}<span class="devotion inc">更加喜欢你。</span>`);
					slave.devotion += 2;
				} else if (V.arcologies[0].FSDegradationist >= 50) {
					r.push(`不过，观音的尊位与你对奴隶明显缺乏同情心并不相符，${he} 开始认为你是 <span class="devotion dec">不忠且虚伪的。</span>`);
					slave.devotion -= 2;
				}
			}
		}

		if (slave.devotion < -50 && slave.rudeTitle !== 1) {
			if (jsRandom(-100, 0) >= slave.devotion) {
				slave.rudeTitle = 1;
				slave.custom.title = App.Data.misc.badNames.random();
				slave.custom.titleLisp = lispReplace(slave.custom.title);
			}
		}
		$(p).append(r.join(" "));
		$(el).append(p);
		return el;
	}

	function choices() {
		const el = new DocumentFragment();
		let p;
		let div;
		let linkArray = [];
		const hands = hasBothArms(slave) ? "arms" : "arm";
		const wrists = hasBothArms(slave) ? "wrists" : "wrist";
		const knees = hasBothLegs(slave) ? "knees" : "knee";
		const ankles = hasBothLegs(slave) ? "ankles" : "ankle";
		const feet = hasBothLegs(slave) ? "feet" : "foot";

		function introText(text) {
			if (text) {
				App.UI.DOM.appendNewElement("span", p, ", " + text, "note");
			}
		}

		/**
		 *
		 * @param {object} param0
		 * @param {string} [param0.linkName]
		 * @param {function(FC.SlaveState):string|DocumentFragment} [param0.result]
		 * @param {boolean} [param0.requirements]
		 * @param {string} [param0.note]
		 */
		function choice({linkName, result, requirements, note} = {}) {
			if (requirements === false) {
				return;
			}
			let span = document.createElement("span");
			span.append(
				App.UI.DOM.link(
					linkName,
					() => {
						jQuery("#introResult").empty().append(result(slave));
					}
				)
			);

			if (note) {
				App.UI.DOM.appendNewElement("span", span, ` ${note}`, "note");
			}

			linkArray.push(span);
		}

		if (slave.breedingMark === 1) {
			// TODO: this entire section is super weird and should be rewritten
			// el.append(`${He}深知${his}在人生中的职责，并俏皮地把${himself}摊开在你的书桌上，${his}双腿大张。不幸的是，在开始任何配种之前，必须先解开${he}的包裹，所以眼下，${he}扶正${himself}，让${his}朝你的胯部挪去，向你展示${he}究竟有多值这¤。`);
			// actX(slave, "oral");
		} else {
			if (V.rulesAssistantAuto === 0) {
				div = document.createElement("div");
				div.id = "rules";
				div.append(
					App.UI.DOM.link(
						"Apply default rules",
						() => {
							jQuery("#rules").empty().append(DefaultRules(slave));
						}
					)
				);
				if (slave.devotion <= 20) {
					div.append(` 由于${he}不服从，许多美容和手术选项将不会应用`);
				}
				el.append(div);
			}
			p = document.createElement("p");
			p.id = "introResult";
			el.append(p);
			App.UI.DOM.appendNewElement("span", p, `现在也许是个好时机，让${him}体验一下你性奴畜栏中的生活`, "note");

			switch (slave.origin) {
				case "$他为了逃离旧世界妓女的艰苦生活而自愿为奴。":
					introText(`而且既然${he}想离开旧世界……`);
					choice({
						linkName: `品牌${him}在${brandTarget}上介绍${him}作为奴隶妓女的生活`,
						result: function(slave) {
							const r = [];
							r.push(`你告诉 ${him} you'll be marking ${him} as one of your working ${girl}s. ${He} looks resigned as ${he} 跟着你来到身体改造工作室，并让你绑上 ${him} down with ${his} ${brandTarget} bare. ${He} understands what's coming. You've got ${him} positioned just right${canDoAnal(slave) ? `, so your cock slides up ${his} experienced asshole easily` : ``}. 你把烙铁凑近，让${he}能感受到散发的热量，这股热量甚至击穿了${his}麻木的外表，使${him}因恐惧而绷紧。当你靠近时，你落下烙印${canDoAnal(slave) ? `, making the poor whore cinch ${his} 括约肌在剧痛中紧紧收缩，将你推向高潮` : ``}. ${He}现在知道你知道如何<span class="gold">施加痛苦</span>，并且${he} <span class="mediumorchid">学会讨厌你</span>，即使${his} <span class="health dec">伤口</span>正在愈合。`);
							if (canDoAnal(slave)) {
								r.push(VCheck.Anal(slave, 1));
							}
							applyBrand();
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},
					});
					break;
				case "$他曾是你生态建筑中的一名骑士，直到你 $him stripped of $剥夺他的头衔，并因他残忍虐待下属公民而立即将其奴役 $his stature.":
					introText(`而且由于${he}曾是地位高贵的帝国骑士……`);
					choice({
						linkName: `在${brandTarget}上烙印${him}，以明确表明${his}奢华而显赫的生活已经结束`,
						result: function(slave) {
							const r = [];
							r.push(`前骑士站在你面前，怒视着你，而你却漫不经心地宣布，你将给${his} ${brandTarget}打上烙印，以标记${him}为你的财产。${He}是一个巨大的肌肉块，全部裸露在外，${his}眼中愤怒的光芒让人觉得${he}随时可能将你撕成两半。当被俘的${woman}试图用${his}最好的方式无声地恐吓你时，你笑了，然后靠近${his}，清楚地表明${his}的肌肉和力量已经无用了。在你的无人机护送下，你将前骑士带到身体改造工作室，绑住${him}，并花时间加热烙铁，然后突然猛烈地将它按在${his}的处女肌肤上，巨大的${woman}痛苦地尖叫起来。当${he}在绳索下扭动挣扎时，${he}第一次尝到了<span class="gold">真正的痛苦，</span>，而${he} <span class="mediumorchid">憎恨你</span>甚至比${he}之前更甚，当${his} <span class="health dec">伤口</span>愈合时。`);
							applyBrand();
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},
					});
					break;
				case "$他为了获得现代产前护理而自愿为奴。":
					introText(`而且既然${he}担心${his}的孩子……`);
					choice({
						linkName: `利用 ${his} 对 ${his} 怀孕的恐惧`,
						result: function(slave) {
							const r = [];
							r.push(`你将一支治疗注射器放在桌上，详细描述了它惊人的医疗能力，然后提到了它的极高成本。${His}在听到前半部分时露出欣喜的表情，但听到后半部分时又沮丧下来。你告诉${him}，如果${he}是个完美的性奴，${he}会得到${he}需要的一切，而且${he}可以从吸你阴茎开始。${He}小声咕哝了一下，${he}急忙把${his}怀孕的身体降到${his}膝盖处，但`);
							if (PC.dick > 0) {
								r.push(`works your cock`);
							} else if (PC.vagina > 0 && getPCPreferredHole() === "vagina") {
								r.push(`explores your vagina`);
							} else {
								r.push(`licks you to orgasm`);
							}
							r.push(`带着几乎绝望的热情。你温柔地抚摸着${his}的头发，就像${he}所做的那样，然后将治疗剂量注入${his}的肩膀。${He}低声用${his} <span class="hotpink">感激</span>你的阴茎，但<span class="gold">担心</span>${his}的怀孕。`);
							slave.devotion += 4;
							slave.trust -= 10;
							actX(slave, "oral");
							return r.join(" ");
						},
					});
					break;
				case "$He offered $将自己卖为奴隶，以逃避一个盲目的 $girl faces on the streets.":
					introText(`而且由于 ${he} 厌恶 ${his} 怀孕……`);
					choice({
						linkName: `Abort ${his} child`,
						result: function(slave) {
							const r = [];
							r.push(`你大声地将一支看起来无害的药物注射器放在桌上，让${him}思考了很长时间。然后，你明确地说明了刚才那个声音的来源：流产药。在理解了一瞬间后，${his}的情绪立刻好转了。${He}承诺<span class="hotpink">服从你，</span>`);
							if (PC.dick !== 0 && PC.vagina !== -1) {
								r.push(`吸你的鸡巴，把它塞进 ${his} 的阴道，塞进 ${his} 的肛门，舔你`);
							} else if (PC.dick !== 0) {
								r.push(`吸你的阴茎，把它插入${his}的阴道，再把它插入${his}的肛门，`);
							} else {
								r.push(`舔舐你，用${his}的阴道崇拜你，用${his}的臀部侍奉你，`);
							}
							r.push(`anything, as long as you <span class="mediumaquamarine">remove ${his} rape baby.</span> You observe that ${he}'会做所有这些事情，无论你决定对此如何处理 ${his} pregnancy, but for now, you'll let ${him} terminate it; ${he} needs all the nutrients for ${himself} right now. ${He} thanks you through ${his} tears.`);
							slave.devotion += 4;
							slave.trust += 3;
							TerminatePregnancy(slave);
							actX(slave, "abortions");
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},
					});
					break;
				case "$他为了获得更好的生存机会而接受了奴役，胜过 $he had as a migrant.":
					introText(`而且由于${he}正努力过得比移民生活更好……`);
					choice({
						linkName: `向${him}介绍肛交服务`,
						result: function(slave) {
							const r = [];
							// FIXME: tone here does not match VCheck – one will need to be tweaked or rewritten
							r.push(`你耐心地向那个害怕的处男肛门解释，自由之城的奴隶们是如何熟练地接受肛交的。${He}被允许以${his}自己的节奏进行，犹豫地从灌肠开始，到一根充分润滑的手指，再到一个小塞子。过了很久，${he}开始变得兴奋，你带${him}到沙发上依偎在一起。${He}因恐惧而僵硬，但你慢慢来，只是依偎了一会儿，然后温柔地将${him} sodomize。${He} <span class="hotpink">感谢</span>你是一个<span class="mediumaquamarine">仁慈的主人</span>，并且<span class="green">已经</span>学会了肛交的基本技巧。`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion += 4;
							slave.trust += 4;
							slave.anus += 1;
							slave.skill.anal += 10;
							return r.join(" ");
						},
					});

					choice({
						linkName: `用肛交疼痛来折磨${him}`,
						result: function(slave) {
							const r = [];
							r.push(`You haul ${him} wordlessly into the bathroom. In a few minutes ${he} finds ${himself} 顺从地站在你身后，肠道已经清理干净，被一个尺寸大得令人不适的肛塞撑开，等待你的下一个命令 ${his} virgin ass. Once it's been in long enough to prevent any damage, you push ${his} 将惊恐的身躯按在桌上，然后把它拔出来。 ${He} 在感受到……时，发出的尖叫更多是羞耻而非疼痛 ${his} 初次肛交，但没过多久你就开始猛烈地抽插 ${him} hard enough that all ${he} 能做的只有呻吟，并绝望地想着你什么时候才会结束对 ${his} poor little butt. You keep ${him} around all day; by night, ${his} asshole is well broken in and <span class="mediumorchid">so is ${his} spirit.</span> ${He} <span class="gold">fears</span> 你现在，知道这只是开始。`);
							slave.devotion -= 5;
							slave.trust -= 10;
							slave.anus += 1;
							r.push(VCheck.Anal(slave, 1));
							return r.join(" ");
						},
					});
					break;
				case "$为了免于饥饿，他乞求被奴役。":
					introText(`而且既然${he}奴役${himself}只为了一口饭吃……`);
					choice({
						linkName: `允许${him}塞满${himself}`,
						result: function(slave) {
							const r = [];
							r.push(`You point ${him} 走向最近的奴隶食物分配器并告诉 ${him} to drink as much as ${he} likes. ${He} <span class="hotpink">eagerly complies,</span> quickly bloating ${his} long-deprived belly; 在奴隶食物的精神活性作用、突然中止的 ${his} long fast, and the look of <span class="mediumaquamarine">slightly spaced-out contentment</span> on ${his} face as ${he} rubs ${his} 饱足的肚子，你有一种感觉，你正在目睹一个……的开端 <span class="red">overeating habit.</span>`);
							slave.devotion += 10;
							slave.trust += 10;
							if (slave.behavioralQuirk === "fitness") {
								slave.behavioralQuirk = "none";
							}
							slave.behavioralFlaw = "gluttonous";
							slave.inflation = 1;
							slave.inflationType = "food";
							slave.inflationMethod = 1;
							SetBellySize(slave);
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},

					});
					break;
				case "$He submitted to enslavement as $他获得变性手术的唯一途径 $him into a woman.":
					introText(`而且既然 ${he} 是来这里做手术的……`);
					choice({
						linkName: `给 ${him} 做 ${his} 手术`,
						result: function(slave) {
							const r = [];
							r.push(`当 ${he}`);
							if (canHear(slave)) {
								r.push(`hears`);
							} else {
								r.push(`learns`);
							}
							r.push(`${he} 将立即前往手术室，${he} 突然 <span class="hotpink"> 感激得流泪 </span>，并准备跑向你的办公桌拥抱你，但检查了 ${himself}。${He} 显然不想出错，不确定这样做是否合适。你通过拥抱 ${him} 解决了 ${his} 的困境。${He} <span class="mediumaquamarine"> 哭着依偎在你胸前 </span>，并承诺做你最好的奴隶。手术确实对 ${his} 的 <span class="health dec"> 健康 </span> 造成了一点影响。`);
							slave.devotion += 15;
							surgeryDamage(slave, 10);
							slave.trust += 10;
							slave.vagina = 0;
							slave.dick = 0;
							slave.balls = 0;
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},
					});
					choice({
						linkName: `按 ${he} 当前的状态使用 ${him}`,
						result: function(slave) {
							const r = [];
							r.push(`你宣布${he}必须通过努力才能获得${his}的手术——如果${he} ever 能获得的话。${He}只来得及震惊和背叛片刻，接着${he}就发现${his}的脸被塞进了你办公室沙发的垫子中。${He}挣扎着，愤怒不已，但只勉强避免了被 sodomize 的一刻。${His}的抵抗只会让${himself}更难受，因为你毫不留情地将${his}的肛门占为己有。到第三次你从后面插入${him}时，${he}已经学会了<span class="hotpink">放松并接受这一切。</span>`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion += 4;
							slave.anus += 1;
							return r.join(" ");
						},
					});
					break;
				case "$他出于加入一个性自由社会的错误渴望而自愿为奴。":
					introText(`而且既然${he}在寻找一个性开放的社会……`);
					choice({
						linkName: `让 ${him} 摒弃 ${his} 的愚蠢想法`,
						result: function(slave) {
							const r = [];
							r.push(`你从桌后起身，走近。${He}转身面对你，但你粗暴地把${him}转了过去。你把${him}拽得踮起脚尖，好站着使用${him}。当你把你的`);
							if (PC.dick !== 0) {
								r.push(`cock`);
							} else {
								r.push(`strap-on`);
							}
							r.push(`排成一行的${his} 小婊子 ${he} 开始挣扎和抗议，要求你用更舒服的姿势进行性行为。你告诉${him} 让${his} 这个妓女闭嘴，并在${he} 尝试继续说话时狠狠地给了他一巴掌。${His} 那些愚蠢的关于作为性奴隶生活的幻想 <span class="mediumorchid"> 被融化 </span>，伴随着一根硬邦邦的阴茎以粗暴的角度强行插入${his} 的屁股所带来的灼烧感。${He} 在你虐待${his} 的屁股时稍微萎靡了一些，之后${he} 哭泣着，${he} 跌跌撞撞地走向浴室清洗${his} 那个被操过的洞。当${he} 走出来时，${He} 已经恢复了${his} 的镇定，但当你告诉${him} 再次展示${his} 的屁股时，<span class="gold"> 却</span> 崩溃了。`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion -= 5;
							slave.trust -= 10;
							return r.join(" ");
						},
						get requirements() {
							return (canDoAnal(slave));
						}
					});
					choice({
						linkName: `Cruelly castrate ${him}`,
						result: function(slave) {
							const r = [];
							r.push(`你从书桌后起身，靠近过去，无言地掌控着 ${him} without touch, tempting and overawing ${him} until ${he}'s desperate with desire, ${his} prick stiff as iron. ${He} 心甘情愿地跟着你走进自动手术室，甚至允许你将他绑住 ${him} in, face-down, without comment. ${His} fuckhole welcomes your`);
							if (PC.dick !== 0) {
								r.push(`cock`);
							} else {
								r.push(`strap-on`);
							}
							r.push(`and ${he} 惊喜地喘息着。${He} 迅速地达到高潮，淫秽地将 ${his} 的精液滴落在手术室地板上。你继续与 ${him} 交合，但向前倾身对 ${him} 耳语，说那是 ${his} 最后一次勃起。${He} 完全困惑，什么也没说，但逐渐意识到围绕 ${his} 阴囊的麻木感意味着什么。${He} <span class="gold">screams with horror</span> 并 <span class="mediumorchid">sobs disconsolately</span>，当自动手术装置从 ${his} 被夹住的生殖器上脱离时，你也从 ${his} 身上脱离了。`);
							if (PC.dick !== 0) {
								r.push(`cum-filled`);
							} else {
								r.push(`wilting`);
							}
							r.push(`butthole。${He} 战战兢兢地和你一起回到你的办公室，甚至在没有被命令的情况下，就将 ${himself} 安排在沙发上，让 ${his} 的fuckhole准备好。阉割确实对 ${his} 的 <span class="health dec">health</span> 产生了一定影响。`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion -= 10;
							slave.trust -= -10;
							surgeryDamage(slave, 10);
							slave.balls = 0;
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},
						get requirements() {
							return ((slave.indentureRestrictions <= 0) && (V.seeExtreme === 1));
						}
					});
					break;
				case "$他请求被奴役，出于 naïve infatuation with you.":
					introText(`而且既然${he}已经对你痴迷……`);
					choice({
						linkName: `让${him}给你看看${he}的本事`,
						result: function(slave) {
							const r = [];
							let temp;
							if (slave.vagina === 1) {
								temp = jsRandom(1, 100);
							} else {
								temp = 0;
							}
							if (temp > 50) {
								r.push(VCheck.Vaginal(slave, 1));
							} else {
								r.push(VCheck.Anal(slave, 1));
							}
							r.push(`你告诉${him}，在你豪宅里工作的奴隶都必须取悦你，而${he}则必须让你印象深刻。${He}微笑着，甚至有点咯咯地笑起来，站起身来脱下${his}的衣服，花${his}的时间展示${his}那崭新的身体。${He}越来越放荡，展现出青春的欲望，沉浸在${his}的迷恋目光中。${He}慢慢地越来越绝望地想要诱惑你，于是你出于好奇，让${him}继续下去，看看${he}能走多远。${He}甚至到了躺在沙发上，把${his}的腿往后翘，张开${himself}，开始自慰的地步，而当这没能让你离开椅子时，${he}开始向你眨${his}眼睛`);
							if (temp > 50) {
								r.push(`pussy`);
							} else {
								r.push(`anus`);
							}
							r.push(`意味深长地。${He}显然很清楚许多男人喜欢什么，你走过去紧紧搂住${his}`);
							if (temp > 50) {
								r.push(`小穴。`);
							} else {
								r.push(`混蛋。`);
							}
							r.push(`你轻柔地做着，确保${he}享受${himself}，而${he}变得<span class="mediumaquamarine">非常充满希望</span>，认为${he}怀疑你是错误的，${he}真的可以<span class="hotpink">接近</span>那个${his}着迷的对象。${He}随后从沙发上跳起来，扭动着${his}屁股朝你示好，甚至在你回到工作中时朝你吹了一个吻。`);
							slave.devotion += 4;
							slave.trust += 4;

							return r.join(" ");
						},

						get requirements() {
							return (canDoAnal(slave) || canDoVaginal(slave));
						}
					});
					choice({
						linkName: `确保${he}知道${he}犯了错`,
						result: function(slave) {
							const r = [];
							r.push(`你告诉 ${him} 所有在你顶层公寓工作的奴隶都被期望取悦你，而且 ${he} nods eagerly. ${He} 脱掉衣服，直到你粗鲁地命令时才又开始显得犹豫 ${him} to hurry up. You order ${him} 与……一起趴到地上 ${his} face up, ${his} shoulders against the floor; ${he} does, and then you order ${him} to put ${his} legs over ${his} 头部。 ${He} looks puzzled but does, flipping ${himself} flexibly up until ${he}'正做着肩倒立，因……而弓着身子 ${his} crotch over ${his} face. You stand over ${him} and shove`);
							if (PC.dick !== 0) {
								r.push(`your cock`);
							} else {
								r.push(`a strap-on`);
							}
							r.push(`向下进入${his}的肛门。这是一个高级的肛交姿势，`);
							if (slave.anus > 0) {
								r.push(`尽管 ${he} 显然不是`);
							} else {
								r.push(`even for an`);
							}
							r.push(`处女肛门，这早已超出${him}的范围。${He}尽了${his}最大的努力，但眼泪开始划过${his}的脸颊。过了一会儿，你厌倦了这个姿势，将${him}翻转到${his}的背上，以狗式姿势抚摸${him}。这让你有机会在${his}的耳边低语，告诉${his}这些洞现在都是你的财产，可以使用、虐待，甚至出售。${He}<span class="mediumorchid">绝望地</span>哭泣${he}，明白<span class="gold">的${his}生活已经被抛弃了。</span>`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion -= 5;
							slave.trust -= 10;
							return r.join(" ");
						},
						get requirements() {
							return (canDoAnal(slave));
						}
					});
					break;
				case "$他请求被奴役，希望你能善待一位女同胞。":
					introText(`而且既然${he}想保护某个人……`);
					choice({
						linkName: `与 ${him} 建立联系`,
						result: function(slave) {
							const r = [];
							r.push(`你以闲聊的口吻询问${he}对女人有什么经验。${He}花了一会儿才明白你的意思，但一旦${he}明白过来，${he}就脸红了，说道：`);
							r.push(Spoken(slave, `“呃，我在学校里胡闹过一两次，但从那以后，我从来没有——”`));
							r.push(`然后安静下来，因为你在和${him}接吻。${He}感到惊讶，身体僵硬了一瞬间，但很快思考清楚，意识到${he}现在是你的了，随后${he}放松下来，让你随心所欲。你将${his}的界限推得相当远，不久之后，你就让${him}彻底臣服了`);
							if (hasBothLegs(slave)) {
								r.push(`on ${his} knees`);
							} else {
								r.push(`under your desk`);
							}
							r.push(`eating you out. ${He}'s badly discomfited but does ${his} best; ${he}'s <span class="mediumaquamarine">hopeful</span> that ${he} 能做到这一点，奴隶生活就不会那么糟了。`);
							slave.trust += 4;
							actX(slave, "oral");
							return r.join(" ");
						},
					});
					choice({
						linkName: `把${him}放到${his}的位置`,
						result: function(slave) {
							const r = [];
							r.push(`你站起身，命令${him}脱光。${He}犹豫着，盯着你，逐渐露出不安，直到${he}`);
							if (canSee(slave)) {
								r.push(`sees`);
							} else {
								r.push(`realizes`);
							}
							r.push(`你正踏入一个 strapon。${He}下意识地后退了一步，但${he}还没走多远，你就冲上前去，抓住${him}的喉咙，将${his}推回直到${he}跌坐在沙发上。你将假阴茎的头部拖过${his}的阴唇，${he}颤抖了一下，但你继续推进，告诉${him}你只会在${him}表现良好的时候在那里 fucking ${he}。当${he}表现糟糕时，你会从后面 fucking ${him}。`);
							if (hasBothEyes(slave)) {
								r.push(`${His} 双眼猛然睁开，${he}`);
							} else {
								r.push(`${He}`);
							}
							r.push(`试图挣扎，但你给了${him}一个警告的耳光，然后将自己推入${He}体内。<span class="mediumorchid">开始哭泣，更多是因为绝望而不是肛门的疼痛，明白</span>你和其他奴隶主一样，<span class="gold">更可能${him}虐待</span>而不是表现出同情。`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion -= 5;
							slave.trust -= 5;
							return r.join(" ");
						},
					});
					break;
				case "$He asked to be enslaved since $he felt you were $他成为更漂亮女人的唯一希望。":
					introText(`而且既然${he}迫切想成为更漂亮的女人`);
					choice({
						linkName: `先从纠正${hers}的嗓音开始`,
						result: function(slave) {
							const r = [];
							r.push(`You schedule ${him} for some vocal surgery. You have ${him} 第二天被带来接受检查，尽管 ${he}'s healing well, ${he}'s not to speak yet. ${He}'疼得足以让他遵守限制，但当 ${he} stands naked before your desk ${he} clearly wants to communicate something. You approach ${him} and place a finger on ${his} fake lips, shushing ${him}, and you tell ${him} you understand. You kiss ${him} and push ${him} backward until ${he} falls onto the couch; ${he} smiles <span class="mediumaquamarine">trustingly</span> and pulls ${his} legs apart and back, offering you ${his} 混蛋。 ${He} 勃起坚硬，明确表明 ${he}'s honestly <span class="hotpink">attracted to you,</span> and though ${he} still doesn't speak, ${he} 当你进入时，发出一声带着痛楚的细小欢愉嘶鸣 ${his} welcoming butt.`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion += 4;
							slave.trust += 4;
							slave.voice += 1;
							surgeryDamage(slave, 10);
							return r.join(" ");
						},
					});

					choice({
						linkName: `让${him}明白${he}必须靠自己去争取${his}的奖励`,
						result: function(slave) {
							const r = [];
							r.push(`你完成诱导后，进行了彻底的检查，记录下每个可以通过手术或药物改善${his}身体的部位。${He}明白你在做什么，几乎抑制不住${his}的兴奋，但你告诉${him}，${he}必须通过努力才能获得这些改善。${His}的脸垮了下来。你安抚${him}，说这不会像${he}过去需要工作多年的花费那样昂贵${himself}，但${he}需要尽快成为一个好奴隶，以便你为${him}投入资源。你让${him}先从一个粗暴的肛交开始，弯着腰趴在桌子上。${His}的屁股很紧，你毫不留情。${He}喘息并呻吟，但仍然接受了这一切，<span class="mediumaquamarine">信任</span>，相信${he}最终会因改造而得到奖励。`);
							r.push(VCheck.Anal(slave, 1));
							slave.trust += 10;
							return r.join(" ");
						},
						get requirements() {
							return canDoAnal(slave);
						}
					});
					break;
				case "$He was transformed and enslaved after $he fell into debt to you.":
					introText(`而且既然${he}欠你这么多债……`);
					choice({
						linkName: `向${him}介绍被性交`,
						result: function(slave) {
							const r = [];
							r.push(`You stand up, your`);
							if (PC.dick !== 0) {
								r.push(`erection`);
								if (PC.vagina !== -1) {
									r.push(`并位于其下方的阴道`);
								}
							} else {
								r.push(`strap-on`);
							}
							r.push(`突然出现在${him}面前，并用闲聊般的语气命令${him}`);
							if (hasAnyLegs(slave)) {
								r.push(`kneel`);
							} else {
								r.push(`get`);
							}
							r.push(`在沙发上，分开${his}的臀部。${his}新生活的真实本质瞬间压在${him}心头，${he}无法决定是逃跑、发怒还是哭泣。你解决了${his}的困境，替${him}解了围：抓住${him}，把${him}甩向沙发，用掌心熟练地抽打${his}的屁股，直到${he}服从。${He}抽泣着，${he}感受到${his} <span class="lime">肛门童贞被夺走</span>的灼烧感，知道${he}现在可以<span class="gold">随意使用</span>，并且如今要听凭一个已经表明自己<span class="mediumorchid">愿意强奸${his}肛门的人摆布。</span>`);
							r.push(VCheck.Anal(slave, 1));
							slave.devotion -= 5;
							slave.trust -= 5;
							slave.anus = 1;
							return r.join(" ");
						},
						get requirements() {
							return (canDoAnal(slave));
						}
					});
					break;
				case "$He offered $把自己作为奴隶交给你，以逃离无聊的生活。":
					introText(`而且由于 ${he} 实在太无聊了……`);
					choice({
						linkName: `确保${he}享受${his}第一次走后门`,
						result: function(slave) {
							const r = [];
							r.push(`你没有直接回答${his}关于${his}处女臀部的紧张问题，尽管你好奇${he}为何如此自私，作为自由城市派对的${girl}却未每晚放弃${his}的肛门。相反，你问${him}关于${himself}的事情，确保${he}学会如何正确回答来自${his} ${getWrittenTitle(slave)}的问题。${He}回答得很快，即使你把话题转向${his}的性经历，${he}也开始明显兴奋起来。不久之后，${he}发现${himself}坐在你腿上，与你接吻，同时${he}给你手淫。当${He}开始玩弄${his}的肛门时，${He}稍微僵硬了一下，但你慢慢来。很快${he}开始用一根手指，然后是两根，不久之后，${he}开始骑在你身上`);
							if (PC.dick !== 0) {
								r.push(`你的阴茎。`);
							} else {
								r.push(`a strap-on.`);
							}
							r.push(`${He}在${his} <span class="lime">第一次臀部性交时没有达到高潮，</span>但${he}正在学习<span class="mediumaquamarine">信任</span>你不会伤害${him}。`);
							r.push(VCheck.Anal(slave, 1));
							slave.trust += 10;
							slave.anus = 1;
							return r.join(" ");
						},
						get requirements() {
							return (canDoAnal(slave));
						}
					});
					break;
				case "$He sold $因担心街头生活危及自身而沦为奴隶 $his pregnancy.":
					introText(`而且既然${he}在这里保护${his}的孕期……`);
					choice({
						linkName: `确保${he}享受${his}的第一次肛交`,
						result: function(slave) {
							const r = [];
							r.push(`你向${him}介绍有关${his} ${getWrittenTitle(slave)}的服从和得体礼仪，然后在送${him}去做体检之前，${he}回到了你的房间，发现你在床上用平板电脑处理公务。${He}看起来有些怀疑，但当你让${him}上床时，${(PC.dick === 0) ? 服从了`, even after ${he} realizes you're wearing a strap-on` : ``}. 你关掉灯，从背后搂住 ${him} from behind, kissing ${his} neck and ears, cupping ${his} 肿胀的乳房，双手滑过 ${his} pregnant belly with its taut ${slave.skin} 皮肤。 ${He}'s awkward at first but ${his} body responds to the tenderness. Before long ${he}'s humping ${his} pussy back and forth against`);
							if (PC.dick !== 0) {
								r.push(`你的阴茎。`);
							} else {
								r.push(`the strap-on.`);
							}
							r.push(`你告诉 ${him} 不，不是那里，然后开始轻柔地`);
							if (PC.dick !== 0) {
								r.push(`your dickhead`);
							} else {
								r.push(`its tip`);
							}
							r.push(`up ${his} tight but relaxed ass. ${He}'s unsure of ${himself}, but you keep ${him} nice and relaxed. ${He} doesn't climax to ${his} <span class="lime">first buttsex,</span> but ${he} is learning to <span class="mediumaquamarine">trust</span> that you won't hurt ${him}.`);
							r.push(VCheck.Anal(slave, 1));
							slave.trust += 10;
							slave.anus = 1;
							return r.join(" ");
						},
						get requirements() {
							return (canDoAnal(slave));
						}
					});
					break;
				case "$He offered $把自己卖给你当奴隶，以逃离自由妓女的艰难生活。":
					introText(`and since ${he} 正试图逃离自由妓女的艰难生活。..`);
					choice({
						linkName: `Clean up ${his} whorish appearance`,
						result: function(slave) {
							const r = [];
							r.push(`${He}'当你把 ${him} 送去沙龙改造时完全不感到意外。经过数天的打理，${he}'又被带回来进行另一次检查; when ${he} arrives, you wordlessly point ${him} to a full length mirror. ${He}`);
							if (canSee(slave)) {
								r.push(`sees ${himself}`);
							} else {
								if (hasAnyArms(slave)) {
									r.push(`tenderly uses ${his} ${hands} and finds ${himself}`);
								} else {
									r.push(`stoically waits while you vividly describe ${his} new appearance. One`);
								}
							}
							r.push(`没有妓女式的发型、纹身或穿孔，一个传统意义上的漂亮 ${girl} 有着不明显的植入物和干净的外表。 ${He} gasps`);
							if (hasAnyArms(slave)) {
								r.push(`and covers ${his} mouth with a hand,`);
							} else {
								r.push(`but quickly closes ${his} mouth,`);
							}
							r.push(`然后突然大哭起来。 "Thank you, ${Master}," ${he} sobs. "I never would have thought."`);
							if (hasAnyArms(slave)) {
								r.push(`${He} reaches out to touch ${his} reflection.`);
							} else {
								r.push(`${He} pauses for just a moment.`);
							}

							if (canSee(slave)) {
								r.push(`"I look`);
							} else {
								r.push(`"I feel`);
							}
							r.push(`like a nice ${girl}." ${He} is <span class="hotpink">grateful to you</span> for`);
							if (canSee(slave)) {
								r.push(`showing ${him}`);
							} else {
								if (hasAnyArms(slave)) {
									r.push(`letting ${him} feel`);
								} else {
									r.push(`detailing`);
								}
							}
							r.push(`this new side of ${himself}, and has <span class="mediumaquamarine">begun to trust</span> 成为你的奴隶会比做一名自由妓女更少屈辱。`);
							slave.trust += 4;
							slave.devotion += 4;
							slave.boobs -= slave.boobsImplant;
							slave.boobsImplant = 0;
							slave.boobsImplantType = "none";
							if (slave.boobShape === "spherical") {
								slave.boobShape = "normal";
							}
							if (slave.nipples === "flat") {
								slave.nipples = "puffy";
							}
							slave.lips -= slave.lipsImplant;
							slave.lipsImplant = 0;
							slave.butt -= slave.buttImplant;
							slave.buttImplant = 0;
							slave.buttImplantType = "none";
							slave.piercing.lips.weight = 0;
							slave.piercing.tongue.weight = 0;
							slave.piercing.nose.weight = 0;
							slave.piercing.eyebrow.weight = 0;
							slave.piercing.navel.weight = 0;
							slave.piercing.nipple.weight = 0;
							slave.piercing.genitals.weight = 0;
							slave.piercing.genitals.smart = false;
							slave.hStyle = "neat";
							slave.custom.tattoo = " ";
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},
					});
					break;
				case "$He sold $为了逃离街头生活而自愿为奴。":
					introText(`and since ${he} 正试图逃离街头生活。..`);
					choice({
						linkName: `Show off ${his} tits`,
						result: function(slave) {
							const r = [];
							r.push(`你送出了 ${him} 被带出去清洗并纳入其中，但已经有 ${him} brought back afterward. You point out a clothes box on the couch and tell ${him} 穿上衣服，因为你正准备巡视俱乐部，而且 ${he}'将陪同你。${He}毫无异议地服从了，但惊愕地倒吸一口气，发现${he}'被给了一套细绳吊带比基尼。 ${He} 她犹豫地穿上它，却发现它的细绳下装不仅会往上勒进……之间 ${his} pussylips, it does not cover ${his} nipples at all: the strings part to either side of the nipples to let them stick through, bare. This can only generously be called clothing. ${He} 不过，她显然在心里叹了口气，还是接受了，随后顺从地跟在你身后, ${his} bare feet slapping along as ${his} big butt bounces and ${his} tits constantly fall out of ${his} strings.`);
							if (slave.sexualFlaw !== "shamefast") {
								r.push(`After a while, though, ${he} notices that ${he}'s getting a lot of very positive attention, and even starts to strut it a little. When you get back to the penthouse, you ask ${him} how ${he} felt. ${He} blushes. "Kinda hot, ${Master}" ${he} says, embarrassed.`);
								r.push(Spoken(slave, `"I didn't think an older ${girl} 像我这样的人会招来好多注目。"`));

								r.push(`You reach out to grope ${his} tits, and tell ${him} that with breasts like ${hers}, it's not surprising. ${He} <span class="hotpink">喜欢你</span>，因为你喜欢${his}的身体，并且有<span class=\""mediumaquamarine">begun to trust</span> that even though ${he}'s old, ${he} can find a place under you.`);
								slave.trust += 4;
								slave.devotion += 4;
							} else {
								r.push(`After a while, though, ${he} notices that ${he}'得到了很多非常正面的关注，但是 ${he} remains embarrassed. ${His} gait is clumsy and hesitant, and ${he} almost trips over ${himself} with mortification. When you get back to the penthouse, you ask ${him} how ${he} felt. ${He} blushes furiously. "T-terrible, ${Master}," ${he} says with feeling.`);
								r.push(Spoken(slave, `"P-please, I'll`));
								r.push(`<span class="hotpink">d-do anything you want</span> <span class="gold">`);
								r.push(Spoken(slave, `只要你别、别再让我那样做。`));
								r.push(r.pop() + `</span>)`);
								r.push(Spoken(slave, `Anything."`));
								r.push(`${He} 拼命地思索，显然是想出一个最卑微下贱的主意 ${he} 能。`);
								r.push(Spoken(slave, `"I'll b-be a whore! 只、只要我能在房间里做就行，你懂的。"`));
								slave.trust -= 4;
								slave.devotion += 4;
							}

							return r.join(" ");
						},
					});
					break;

				// Written by DrPill, coded by Boney M
				case "$他是由以下人物招募为你效力的 $his older sibling.":
					introText(`and since ${he} was recruited by ${his} older ${getPronouns(slave2).sister}...`);
					choice({
						get linkName() {
							const {sister2} = getPronouns(slave2).appendSuffix('2');
							return `Use ${his} big ${sister2} as an example`;
						},
						result: function(slave) {
							const r = [];
							const {He2, he2, his2, him2, sister2} = getPronouns(slave2).appendSuffix('2');
							const doOral = slave2.fetish === "cumslut" || slave2.anus === 0;
							r.push(`Your new slave appears`);
							if (slave.devotion < -10) {
								r.push(`reluctant to assume ${his} new duties.`);
							} else {
								r.push(`unsure what ${his} new duties are.`);
							}
							r.push(`You gesture towards ${slave2.slaveName}. ${He2} is`);
							if (slave2.intelligence + slave2.intelligenceImplant > 15) {
								r.push(`bright enough`);
							} else if ((adjustedPenSkill(slave2) + slave2.skill.vaginal + slave2.skill.anal + slave2.skill.oral) > 100) {
								r.push(`skilled enough`);
							} else {
								r.push(`obedient enough`);
							}
							r.push(`如果我理解得没错，你是说需要做个示范。 ${slave2.slaveName} starts things off with a`);
							if (slave2.skill.entertainment >= 100) {
								r.push(`masterful`);
							} else if (slave2.skill.entertainment > 10) {
								r.push(`skillful`);
							} else {
								r.push(`passable`);
							}
							r.push(`striptease, culminating in ${him2}`);
							if (!doOral) {
								r.push(`bending over`);
							} else {
								r.push(`kneeling`);
							}
							r.push(`in front of you. ${He2} eagerly moans as you enter ${him2}, begging for your seed`);
							if (slave2.energy > 95) {
								r.push(`like the slut ${he2} 是。`);
							} else if (slave2.skill.whoring > 30) {
								r.push(`like the whore ${he2} 是。`);
							} else if ((slave2.assignment === Job.MASTERSUITE) || (slave2.assignment === Job.FUCKTOY)) {
								r.push(`like the fucktoy ${he2} 是。`);
							} else {
								r.push(r.pop() + ".");
							}
							r.push(`As you finish, ${he2}`);
							if (doOral) {
								r.push(`opens ${his2} 嘴，细细品味着你的礼物，再一次感谢你 ${he2}'s 吞咽够了，能够再次开口说话了。`);
							} else if ((slave2.fetish === "buttslut") || (slave2.fetish === Fetish.SUBMISSIVE)) {
								r.push(`collapses on the floor with ${his2} 屁股高高翘起，感谢你为她作画 ${his2} hole white.`);
							} else {
								r.push(`thanks you.`);
							}
							r.push(`Witnessing this display of servitude from ${his} big ${sister2} <span class="hotpink">eases ${slave.slaveName} into ${his} new life,</span> and <span class="mediumaquamarine">gives ${him} hope</span> ${he} can find a place here.`);
							if (!doOral) {
								seX(slave2, "anal", V.PC, "penetrative");
							} else {
								seX(slave2, "oral", V.PC, "penetrative");
							}
							slave.devotion += 4;
							slave.trust += 4;
							return r.join(" ");
						},
					});
					break;
				case "$他是由以下人物招募为你效力的 $his younger sibling.":
					introText(`and since ${he} was recruited by ${his} younger ${getPronouns(slave2).sister}...`);
					choice({
						get linkName() {
							const {sister2} = getPronouns(slave2).appendSuffix('2');
							return `Use ${his} little ${sister2} as an example`;
						},
						result: function(slave) {
							const r = [];
							const {He2, he2, his2, him2, sister2} = getPronouns(slave2).appendSuffix('2');
							const doOral = slave2.fetish === "cumslut" || slave2.anus === 0;
							r.push(`Your new slave appears`);
							if (slave.devotion < -10) {
								r.push(`reluctant to assume ${his} new duties.`);
							} else {
								r.push(`unsure what ${his} new duties are.`);
							}
							r.push(`You gesture towards ${slave2.slaveName}. ${He2} is`);
							if (slave2.intelligence + slave2.intelligenceImplant > 15) {
								r.push(`bright enough`);
							} else if (((adjustedPenSkill(slave2) + slave2.skill.vaginal + slave2.skill.anal + slave2.skill.oral) > 100)) {
								r.push(`skilled enough`);
							} else {
								r.push(`obedient enough`);
							}
							r.push(`如果我理解得没错，你是说需要做个示范。 ${slave2.slaveName} starts things off with a`);
							if (slave2.skill.entertainment >= 100) {
								r.push(`masterful`);
							} else if (slave2.skill.entertainment > 10) {
								r.push(`skillful`);
							} else {
								r.push(`passable`);
							}
							r.push(`striptease, culminating in ${him2}`);
							if (!doOral) {
								r.push(`bending over`);
							} else {
								r.push(`kneeling`);
							}
							r.push(`in front of you. ${He2} eagerly moans as you enter ${him2}, begging for your seed`);
							if (slave2.energy > 95) {
								r.push(`like the slut ${he2} 是。`);
							} else if (slave2.skill.whoring > 30) {
								r.push(`like the whore ${he2} 是。`);
							} else if ((slave2.assignment === Job.MASTERSUITE) || (slave2.assignment === Job.FUCKTOY)) {
								r.push(`like the fucktoy ${he2} 是。`);
							} else {
								r.push(r.pop() + ".");
							}
							r.push(`As you finish, ${he2}`);
							if (doOral) {
								r.push(`opens ${his2} 嘴，细细品味着你的礼物，再一次感谢你 ${he2}'s 吞咽够了，能够再次开口说话了。`);
							} else if ((slave2.fetish === "buttslut") || (slave2.fetish === Fetish.SUBMISSIVE)) {
								r.push(`collapses on the floor with ${his2} 屁股高高翘起，感谢你为她作画 ${his2} hole white.`);
							} else {
								r.push(`thanks you.`);
							}
							r.push(`Witnessing this display of servitude from ${his} little ${sister2} <span class="hotpink">eases ${slave.slaveName} into ${his} new life,</span> and <span class="mediumaquamarine">gives ${him} hope</span> ${he} can find a place here.`);
							if (!doOral) {
								seX(slave2, "anal", V.PC, "penetrative");
							} else {
								seX(slave2, "oral", V.PC, "penetrative");
							}
							slave.devotion += 4;
							slave.trust += 4;
							return r.join(" ");
						},
					});
					break;
				case "$他是由以下人物招募为你效力的 $his twin.":
					introText(`and since ${he} was recruited by ${his} twin...`);
					choice({
						get linkName() {
							const {sister2} = getPronouns(slave2).appendSuffix('2');
							return `Use ${his} ${sister2} as an example`;
						},
						result: function(slave) {
							const r = [];
							const {He2, he2, his2, him2, sister2} = getPronouns(slave2).appendSuffix('2');
							const doOral = slave2.fetish === "cumslut" || slave2.anus === 0;
							r.push(`Your new slave appears`);
							if (slave.devotion < -10) {
								r.push(`reluctant to assume ${his} new duties.`);
							} else {
								r.push(`unsure what ${his} new duties are.`);
							}
							r.push(`You gesture towards ${slave2.slaveName}. ${He2} is`);
							if (slave2.intelligence + slave2.intelligenceImplant > 15) {
								r.push(`bright enough`);
							} else if (((adjustedPenSkill(slave2) + slave2.skill.vaginal + slave2.skill.anal + slave2.skill.oral) > 100)) {
								r.push(`skilled enough`);
							} else {
								r.push(`obedient enough`);
							}
							r.push(`如果我理解得没错，你是说需要做个示范。 ${slave2.slaveName} starts things off with a`);
							if (slave2.skill.entertainment >= 100) {
								r.push(`masterful`);
							} else if (slave2.skill.entertainment > 10) {
								r.push(`skillful`);
							} else {
								r.push(`passable`);
							}
							r.push(`striptease, culminating in ${him2}`);
							if (!doOral) {
								r.push(`bending over`);
							} else {
								r.push(`kneeling`);
							}
							r.push(`in front of you. ${He2} eagerly moans as you enter ${him2}, begging for your seed`);
							if (slave2.energy > 95) {
								r.push(`like the slut ${he2} 是。`);
							} else if (slave2.skill.whoring > 30) {
								r.push(`like the whore ${he2} 是。`);
							} else if ((slave2.assignment === Job.MASTERSUITE) || (slave2.assignment === Job.FUCKTOY)) {
								r.push(`like the fucktoy ${he2} 是。`);
							} else {
								r.push(r.pop() + ".");
							}
							r.push(`As you finish, ${he2}`);
							if (doOral) {
								r.push(`opens ${his2} 嘴，细细品味着你的礼物，再一次感谢你 ${he2}'s 吞咽够了，能够再次开口说话了。`);
							} else if ((slave2.fetish === "buttslut") || (slave2.fetish === Fetish.SUBMISSIVE)) {
								r.push(`collapses on the floor with ${his2} 屁股高高翘起，感谢你为她作画 ${his2} hole white.`);
							} else {
								r.push(`thanks you.`);
							}
							r.push(`Witnessing this display of servitude from ${his} twin ${sister2} <span class="hotpink">eases ${slave.slaveName} into ${his} new life,</span> and <span class="mediumaquamarine">gives ${him} hope</span> ${he} can find a place here.`);
							if (!doOral) {
								seX(slave2, "anal", V.PC, "penetrative");
							} else {
								seX(slave2, "oral", V.PC, "penetrative");
							}
							slave.devotion += 4;
							slave.trust += 4;
							return r.join(" ");
						},
					});
					break;
				case "$他是由以下人物招募为你效力的 $his parent.":
					introText(`and since ${he} was recruited by ${his} parent...`);
					choice({
						linkName: `Use ${his} parent as an example`,
						result: function(slave) {
							const r = [];
							const {He2, he2, his2, him2} = getPronouns(slave2).appendSuffix('2');
							const doOral = slave2.fetish === "cumslut" || slave2.anus === 0;
							r.push(`You gesture towards ${slave2.slaveName}. ${He2} is`);
							if (slave2.intelligence + slave2.intelligenceImplant > 15) {
								r.push(`bright enough`);
							} else if ((adjustedPenSkill(slave2) + slave2.skill.vaginal + slave2.skill.anal + slave2.skill.oral) > 100) {
								r.push(`skilled enough`);
							} else {
								r.push(`obedient enough`);
							}
							r.push(`如果我理解得没错，你是说需要做个示范。 ${slave2.slaveName} starts things off with a`);
							if (slave2.skill.entertainment >= 100) {
								r.push(`masterful`);
							} else if (slave2.skill.entertainment > 10) {
								r.push(`skillful`);
							} else {
								r.push(`passable`);
							}
							r.push(`striptease, culminating in ${him2}`);
							if (!doOral) {
								r.push(`bending over`);
							} else {
								r.push(`kneeling`);
							}
							r.push(`in front of you. ${He2} eagerly moans as you enter ${him2}, begging for your seed`);
							if (slave2.energy > 95) {
								r.push(`like the slut ${he2} 是。`);
							} else if (slave2.skill.whoring > 30) {
								r.push(`like the whore ${he2} 是。`);
							} else if ((slave2.assignment === Job.MASTERSUITE) || (slave2.assignment === Job.FUCKTOY)) {
								r.push(`like the fucktoy ${he2} 是。`);
							} else {
								r.push(r.pop() + ".");
							}
							r.push(`As you finish, ${he2}`);
							if (doOral) {
								r.push(`opens ${his2} 嘴，细细品味着你的礼物，再一次感谢你 ${he2}'s 吞咽够了，能够再次开口说话了。`);
							} else if ((slave2.fetish === "buttslut") || (slave2.fetish === Fetish.SUBMISSIVE)) {
								r.push(`collapses on the floor with ${his2} 屁股高高翘起，感谢你为她作画 ${his2} hole white.`);
							} else {
								r.push(`thanks you.`);
							}
							r.push(`Witnessing this display of servitude from ${his}`);
							if (slave.mother === slave2.ID) {
								r.push(`mother`);
							} else {
								r.push(`father`);
							}
							r.push(`<span class="hotpink">eases ${slave.slaveName} into ${his} new life,</span> and <span class="mediumaquamarine">gives ${him} hope</span> ${he} can find a place here.`);
							if (!doOral) {
								seX(slave2, "anal", V.PC, "penetrative");
							} else {
								seX(slave2, "oral", V.PC, "penetrative");
							}
							slave.devotion += 4;
							slave.trust += 4;
							return r.join(" ");
						},
					});
					break;
				case "$他是由以下人物招募为你效力的 $his child.":
					introText(`and since ${he} was recruited by ${his} ${getPronouns(slave2).daughter}...`);
					choice({
						get linkName() {
							const {daughter2} = getPronouns(slave2).appendSuffix('2');
							return `Use ${his} ${daughter2} as an example`;
						},
						result: function(slave) {
							const r = [];
							const {He2, he2, his2, him2, daughter2} = getPronouns(slave2).appendSuffix('2');
							const doOral = slave2.fetish === "cumslut" || slave2.anus === 0;
							r.push(`You gesture towards ${slave2.slaveName}. ${He2} is`);
							if (slave2.intelligence + slave2.intelligenceImplant > 15) {
								r.push(`bright enough`);
							} else if (((adjustedPenSkill(slave2) + slave2.skill.vaginal + slave2.skill.anal + slave2.skill.oral) > 100)) {
								r.push(`skilled enough`);
							} else {
								r.push(`obedient enough`);
							}
							r.push(`如果我理解得没错，你是说需要做个示范。 ${slave2.slaveName} starts things off with a`);
							if (slave2.skill.entertainment >= 100) {
								r.push(`masterful`);
							} else if (slave2.skill.entertainment > 10) {
								r.push(`skillful`);
							} else {
								r.push(`passable`);
							}
							r.push(`striptease, culminating in ${him2}`);
							if (!doOral) {
								r.push(`bending over`);
							} else {
								r.push(`kneeling`);
							}
							r.push(`in front of you. ${He2} eagerly moans as you enter ${him2}, begging for your seed`);
							if (slave2.energy > 95) {
								r.push(`like the slut ${he2} 是。`);
							} else if (slave2.skill.whoring > 30) {
								r.push(`like the whore ${he2} 是。`);
							} else if ((slave2.assignment === Job.MASTERSUITE) || (slave2.assignment === Job.FUCKTOY)) {
								r.push(`like the fucktoy ${he2} 是。`);
							} else {
								r.push(r.pop() + ".");
							}
							r.push(`As you finish, ${he2}`);
							if (doOral) {
								r.push(`opens ${his2} 嘴，细细品味着你的礼物，再一次感谢你 ${he2}'s 吞咽够了，能够再次开口说话了。`);
							} else if ((slave2.fetish === "buttslut") || (slave2.fetish === Fetish.SUBMISSIVE)) {
								r.push(`collapses on the floor with ${his2} 屁股高高翘起，感谢你为她作画 ${his2} hole white.`);
							} else {
								r.push(`thanks you.`);
							}
							r.push(`Witnessing this display of servitude from ${his} ${daughter2} <span class="hotpink">eases ${slave.slaveName} into ${his} new life,</span> and <span class="mediumaquamarine">gives ${him} hope</span> ${he} can find a place here.`);
							if (!doOral) {
								seX(slave2, "anal", V.PC, "penetrative");
							} else {
								seX(slave2, "oral", V.PC, "penetrative");
							}
							slave.devotion += 4;
							slave.trust += 4;
							return r.join(" ");
						},
					});
					break;
				default:
					if (slave.origin.includes("因企图强奸一名自由人而被奴役")) {
						introText(`and since ${he} tried to rape you...`);
						choice({
							linkName: `Show ${him} how a professional does it`,
							result: function(slave) {
								const r = [];
								r.push(`Judging from ${his} earlier, amateur attempt, it's clear ${slave.slaveName} is unfamiliar with the subtle nuances of a high-quality rape. You decide to clear your schedule for the rest of the day and teach ${him} yourself${PC.dick === 0 ? `, 当然，还要借助你那可靠的假阳具` : ``}. 一旦 ${he}'被按在您的书桌上俯身，并受到妥善的约束, ${his} lesson begins with you thrusting your`);
								if (PC.dick === 0) {
									r.push(`fake`);
								}
								r.push(`cock down ${his} ${canPenetrateThroat(V.PC) ? `沿${his}喉咙尽可能深入` : `尽可能深地插入 ${his} 的嘴里`}. 在接下来的几个小时里，你确保 ${he} 理解非自愿口交的细微之处${slave.vagina > -1 ? `, vaginal,` : ``} and anal intercourse as intimately as possible. When you're finally too tired to continue, you unshackle ${his} <span class="health dec">bruised and bloody body</span> and ask ${him} what ${he} learned. ${His} 嗓音因同样粗暴、已把人撑得大张的操干而嘶哑 ${his} <span class="lime">asshole</span> ${(slave.vagina > -1) ? `and <span class="lime">pussy</span>` : ``}, ${he} hesitantly replies that ${he} has <span class="hotpink">对真正的支配有了深刻的了解,</span> before fainting on the spot from a mixture of total exhaustion and pure terror. You've taught your student well.`);
								actX(slave, "oral", 15);
								slave.anus = 2;
								actX(slave, "anal", 15);
								if (slave.vagina > -1) {
									slave.vagina = 2;
									actX(slave, "vaginal", 15);
								}
								if (canPenetrate(PC)) {
									tryKnockMeUp(slave, 100, 0, PC);
								}
								slave.devotion += 100;
								return r.join(" ");
							},

						});
						choice({
							linkName: `Show ${him} that ${he} could have just asked`,
							result: function(slave) {
								const r = [];
								r.push(`你告诉 ${slave.slaveName} that while ${his} 之前试图操你的举动很让人受宠若惊, ${he} should know that one can catch more flies with honey. Ordering the confused slave to lean back over and onto your desk, you proceed to gently`);
								if (slave.dick > 0) {
									r.push(`stroke`);
								} else {
									r.push(`finger`);
								}
								r.push(`${him} until ${his} arousal overwhelms ${his} wariness of you. Once ${he}'终于放松下来，你爬到了……上面 ${him}, and gently ease`);
								if (PC.vagina > 0 && getPCPreferredHole() === "vagina" && canPenetrate(slave)) {
									r.push(`your pussy onto ${his} 肉棒。 ${He} 在你上下滑动身体时颤抖并轻声呻吟 ${his} shaft with steadily increasing speed. You keep your eyes locked on ${hers} all the while, as ${his} 表情从困惑转为接受，再转为狂喜，当 ${he} soon shoots ${his} seed up into you. Afterwards, you slip ${his} 渐渐变软的肉棒从你体内抽出，从……上爬下来 ${him}, 并留下疲惫不堪、不堪重负的奴隶${girl} on your desk as you attend to business elsewhere. You think ${he}'s <span class="orangered">going to like it here.</span>`);
									actX(slave, "penetrative");
									tryKnockMeUp(V.PC, 100, 0, slave);
								} else {
									r.push(`yourself into ${his}`);
									if (slave.vagina > -1) {
										r.push(`小穴。`);
									} else {
										r.push(`混蛋。`);
									}
									r.push(`${He} 颤抖着轻声呻吟，你不断抽送着你的`);
									if (PC.dick > 0) {
										r.push(`dick`);
									} else {
										r.push(`strap-on`);
									}
									r.push(`in and out of ${his} hole with steadily increasing intensity. You keep your eyes locked on ${hers} all the while, as ${his} 表情从困惑转为接受，再到狂喜，你很快便将种子射入 ${him}. Afterwards, you slip your`);
									if (PC.dick > 0) {
										r.push(`softening`);
									} else {
										r.push(`plastic`);
									}
									r.push(`cock out of ${him}, climb off of ${him}, 并留下疲惫不堪、不堪重负的奴隶${girl} on your desk as you attend to business elsewhere. You think ${he}'s <span class="orangered">going to like it here.</span>`);
									if (slave.vagina > -1) {
										r.push(VCheck.Vaginal(slave, 1));
										actX(slave, "vaginal");
										if (canPenetrate(PC)) {
											tryKnockMeUp(slave, 100, 0, PC);
										}
									} else {
										r.push(VCheck.Anal(slave, 1));
										actX(slave, "anal");
									}
								}
								slave.trust += 100;
								return r.join(" ");
							},
						});
					}
			}

			lineBreak();

			App.UI.DOM.appendNewElement("div", p, `Have ${him} changed...`, "note");

			if (slave.health.condition < -20) {
				choice({
					linkName: `Address ${his} medical issues`,
					result: function(slave) {
						const r = [];
						if (tankBorn) {
							r.push(`自从 ${he} 从培养槽里出来时健康状况相当糟糕,`);
						} else {
							r.push(`自从 ${he}'s in rough shape,`);
						}
						r.push(`you give ${him} a comprehensive medical exam with the help of the remote surgery. You apply care to <span class="health inc">address</span> 一些最突出的问题。`);
						if (tankBorn) {
							r.push(`After the checkup, ${he} happily <span class="mediumaquamarine">expresses ${his} thanks</span> for making ${him} feel better.`);
						} else {
							r.push(`Whatever gratitude ${he} 可能因及时获得医疗救治而怀有的感激，被对远程手术的恐惧和挥之不去的疑虑所抵消 (and accurate) feeling that ${he}'被当作牲畜一样对待，但${he}确实<span class="mediumaquamarine">开始燃起希望</span> ${he}'ll be well treated.`);
						}
						if (FutureSocieties.isActive('FSPaternalist')) {
							r.push(`社会 <span class="green">approves</span> 对你及时照料奴隶健康的挂念; 这推进了所有奴隶主都应照料好自己奴隶的理念。`);
							FutureSocieties.Change("Paternalist", 2);
						}
						improveCondition(slave, 10);
						slave.trust += 4;
						return r.join(" ");
					},
				});
			}

			lineBreak();

			if (slave.hStyle.indexOf("shaved") === -1) {
				choice({
					linkName: `Shave ${his} hair`,
					result: function(slave) {
						const r = [];
						if (tankBorn) {
							r.push(`You escort ${him} 到自动沙龙，手指穿过 ${his} long hair the entire way. ${He} sighs contently under your patting until you reach the salon. You strap ${him} 固定好，并把自动沙龙设置为剃毛。 ${He}`);
							if (canSee(slave)) {
								r.push(`looks around frantically`);
							} else {
								r.push(`trembles with fear`);
							}
							r.push(`as the manipulators with their buzzing shears descend menacingly. As they run quickly back and forth across ${his} head, ${he} begins to sob, obviously <span class="gold">fearing</span> the strange device. When ${he}`);
							if (canSee(slave)) {
								r.push(`catches sight of`);
							} else {
								r.push(`feels the air on`);
							}
							r.push(`${his} bald head, <span class="mediumorchid">${his} face twists with revulsion.</span> ${He} 似乎对此接受得不太好。`);
							slave.devotion -= 25;
							slave.trust -= 50;
						} else {
							r.push(`You seize ${him} by the hair and drag ${him} to the auto salon. ${He} 挣扎翻滚，但很快就慌忙跟上你，以缓解……的疼痛 ${his} scalp as ${he}'s dragged. You strap ${him} 固定好，并把自动沙龙设置为剃毛。 ${He}`);
							if (canSee(slave)) {
								r.push(`looks around frantically`);
							} else {
								r.push(`trembles with fear`);
							}
							r.push(`as the manipulators with their buzzing shears descend menacingly. As they run quickly back and forth across ${his} head, ${he} begins to sob, obviously <span class="gold">fearing</span> that ${his} new master is <span class="mediumorchid">一个享受屈辱与虐待的人。</span> ${He} 有强烈的迹象表明，服从是 ${his} only hope.`);
							slave.devotion -= 5;
							slave.trust -= 10;
						}
						slave.hStyle = "shaved";
						slave.hLength = 0;
						App.Events.refreshEventArt(slave);
						return r.join(" ");
					},
				});
			}
			lineBreak();

			if (slave.stampTat === 0) {
				choice({
					linkName: `Give ${him} a lewd tramp stamp`,
					result: function(slave) {
						const r = [];
						slave.stampTat = either("advertisements", "degradation", "rude words");
						r.push(`你`);
						if (slave.devotion > 20) {
							r.push(`bring ${him} 来到工作室，把顺从的`);
						} else {
							r.push(`drag ${him} 下到工作室，把不情愿的`);
						}
						r.push(`奴隶脸朝下绑在椅子上，然后挑选一个足够淫秽的图案来装饰 ${his} lower back. When the automated tattooing is done, a topical application of analgesics leaves ${him} with nothing more than a slight ache there. When`);
						if (canSee(slave)) {
							r.push(`allowed to stand,`);
							if (tankBorn) {
								r.push(`allowed to stand, ${he} immediately turns ${his} 回到工作室的一面全身镜前，扭过身去，盯着那幅刚好位于上方的图案看 ${his} 臀部。 ${He} wiggles ${his} 臀部，并咯咯笑着看图画随之移动。`);
							} else {
								r.push(`${he} immediately turns ${his} back to one of the studio'的全长镜子，并探身过来读 ${his} 屁股正上方的字迹。它'很难，因为当然，它是反的，而且 ${he} 一个字母一个字母地默念着这些词。`);
								if (slave.stampTat === "advertisements") {
									r.push(`${He} mouths, 'Fuck my ass!'`);
								} else if (slave.stampTat === "rude words") {
									r.push(`'Rear Entrance,' ${he} 默念着，然后明白了箭头向下指向……之间 ${his} buttocks.`);
								} else if (slave.stampTat === "degradation") {
									r.push(`费力地辨认华丽哥特式字体, ${he} slowly mouths, 'Anal Whore.'`);
								}
							}
						} else if (canHear(slave)) {
							if (tankBorn) {
								r.push(`你触摸了周围的皮肤区域 ${his} new tattoo, ${slave.slaveName}, apparently finding this ticklish, starts into an uncontrollable giggling fit that you are unable to snap ${him} out of for a few minutes.`);
							} else {
								r.push(`${he} sits back up, you tell ${him} calmly and bluntly what ${his} new tattoo says:`);
								if (slave.stampTat === "advertisements") {
									r.push(`"Fuck My Ass."`);
								} else if (slave.stampTat === "rude words") {
									r.push(`"Rear Entrance."`);
								} else if (slave.stampTat === "degradation") {
									r.push(`"Anal Whore."`);
								}
							}
						} else {
							r.push(`Judging by the expression on ${his} face, ${he}'要么准确地判断了指针在 ${his} skin or simply guessed correctly that ${his} new tattoo consists of`);
							if (slave.stampTat === "advertisements") {
								r.push(`直白的肛交广告。`);
							} else if (slave.stampTat === "rude words") {
								r.push(`嘲讽肛交的言论。`);
							} else if (slave.stampTat === "degradation") {
								r.push(`侮辱性的肛交邀请。`);
							}
						}

						if (tankBorn) {
							r.push(`看来 ${he} <span class="hotpink">enjoys it.</span>`);
							slave.devotion += 5;
						} else {
							if (slave.devotion > 20) {
								r.push(`${He} 意识到肛交即将成为 ${his} life. ${He} isn'对此并不惊讶，但它's a little stark, having ${his} 肛奴身份永久写在 ${his} lower back for anyone to see. Nevertheless, ${he} <span class="hotpink">resolves to do ${his} best.</span>`);
								slave.devotion += 5;
							} else {
								r.push(`${He} begins to cry softly. It'${he}不太可能没有't know, on some level, that ${he}'是一名性奴隶，而且大多数性奴隶都被期望接受肛交。${He}'s <span class="gold">frightened</span> to find, though, that it's 似乎对${his}的存在如此不可或缺，以至于它's worth tattooing right over ${his} bottom. ${He} continues to weep as you lead ${him} out, but <span class="hotpink">offers no real resistance.</span> ${He}'s just mourning ${his} 肛门前瞻性地阵缩。`);
								slave.devotion += 5;
								slave.trust -= 5;
							}
						}

						App.Events.refreshEventArt(slave);
						return r.join(" ");
					},
				});
			}

			choice({
				// TODO: tankBorn
				linkName: `Brand ${him} on the ${brandTarget}`,
				result: function(slave) {
					const r = [];
					r.push(`You drag ${him} 去身体改造工作室并绑住 ${him} down with ${his} ${brandTarget} clear and defenseless. ${He} doesn't understand what'好一阵子都不会来了，即使消毒剂正被涂在 ${his} 的 ${brandTarget} 上。${He} 可以't see the approaching brand,`);
					if (!canSee(slave)) {
						r.push(`of course,`);
					}
					r.push(`but eventually ${he} feels the radiated heat on ${his} skin and manages to get one inarticulate, wordless noise of terror out before the dreadful sizzling noise and the sweet smell of burning flesh. If ${he} didn't know ${he} was a slave before, <span class="mediumorchid">${he} does now,</span> and ${he}'s got the <span class="gold">agonizing</span> <span class="health dec">injury</span> to prove it.`);
					if (V.arcologies[0].FSSubjugationistRace === slave.race && V.arcologies[0].FSSubjugationist > 0) {
						r.push(`社会 <span class="green">approves</span> 关于你购买并给劣等品打上品牌的 ${slave.race} person; this advances the idea that ${slave.race} 人应当被奴役。`);
						FutureSocieties.Change("Subjugationist", 2);
					} else if ((V.arcologies[0].FSSupremacistRace === slave.race) && (V.arcologies[0].FSSupremacist > 0)) {
						r.push(`社会 <span class="red">disapproves</span> of your purchase and branding of ${addA(slave.race)} person; 这会降低对以下观点的支持： ${slave.race} people are superior.`);
						FutureSocieties.Change("Supremacist", -2);
					}
					applyBrand();
					App.Events.refreshEventArt(slave);
					return r.join(" ");
				},
			});

			if (slave.dick === 0 && slave.vagina > -1) {
				choice({
					linkName: `Give ${him} a smart clitoral piercing`,
					result: function(slave) {
						cashX(forceNeg(V.SPcost), "slaveMod", slave);
						slave.piercing.genitals.smart = true;
						slave.piercing.genitals.weight = 2;
						App.Events.refreshEventArt(slave);
						return `你抓住 ${him} to the body modification studio, strap ${him} down, pierce ${his} clit, and insert what appears to be a large stainless steel barbell piercing. It actually contains a device that can vibrate to give ${him} sexual stimulation or create subtle pain to suppress pleasure. It is connected wirelessly to the arcology, which can be given instructions to encourage or discourage sexual pleasure in specific situations. You run a quick test. On the oral setting, as soon as ${he} kneels in front of your crotch, ${he} gasps as the stimulation starts. On the anal setting, ${he} 当你的手指划过时发出呜咽声 ${his} 混蛋。`;
					},
					note: `This option costs ${cashFormat(V.SPcost)}`
				});
			} else {
				choice({
					linkName: `Give ${him} a smart frenulum piercing`,
					result: function(slave) {
						const r = [];
						cashX(forceNeg(V.SPcost), "slaveMod", slave);
						r.push(`你抓住 ${him} to the body modification studio, strap ${him} down, pierce ${his} frenulum, and insert what appears to be a large stainless steel barbell piercing. It actually contains a device that can vibrate to give ${him} sexual stimulation or create subtle pain to suppress pleasure. It is connected wirelessly to the arcology, which can be given instructions to encourage or discourage sexual pleasure in specific situations. You run a quick test. On the oral setting, as soon as ${he} kneels in front of your crotch, ${he} gasps as the stimulation starts. On the anal setting, ${he} 当你用手指划过时，会呜咽并硬如石头 ${his} 混蛋。`);
						slave.piercing.genitals.smart = true;
						slave.piercing.genitals.weight = 2;
						App.Events.refreshEventArt(slave);
						return r.join(" ");
					},
					note: `This option costs ${cashFormat(V.SPcost)}`
				});
			}

			lineBreak();
			if (slave.indentureRestrictions <= 0) {
				choice({
					linkName: `Whip ${him} until ${he} scars`,
					result: function(slave) {
						const r = [];
						App.Medicine.Modification.addScourged(slave);
						cashX(forceNeg(V.modCost), "slaveMod", slave); // Let's just bill once, for the whip and disinfectant.
						r.push(`You drag ${him} to the`);
						if (fcs.cellblock.established) {
							r.push(fcs.cellblock.name);
						} else {
							r.push(`body modification studio`);
						}
						r.push(`and`);
						if (!isAmputee(slave)) {
							r.push(`chain ${him} spread-eagled`);
						} else {
							r.push(`secure ${him}`);
						}
						r.push(`with ${his} face to the wall and ${his} naked back defenseless. ${He} 有一阵子不明白接下来会发生什么，即便消毒剂正从 ${his} neck`);
						if (hasAnyLegs(slave)) {
							r.push(`to ${his} ${knees}.`);
						} else {
							r.push(`down.`);
						}
						r.push(`${He} can't see you prepare the whip,`);
						if (!canSee(slave)) {
							r.push(`of course,`);
						}
						if (canHear(slave)) {
							r.push(`but almost jumps out of ${his} ${slave.skin} skin when you crack it behind ${him}.`);
						} else {
							r.push(`and in ${his} 处于失聪状态时，每一次打击都是毁灭性的突袭。`);
						}
						r.push(`${He} frantically`);
						if (!isAmputee(slave)) {
							r.push(`wrenches ${his}`);
							if (hasAnyArms(slave)) {
								r.push(hands);
								if (hasAnyLegs(slave)) {
									r.push(`and`);
								}
							}
							if (hasAnyLegs(slave)) {
								r.push(feet);
							}
							r.push(`as you work up and down ${his} exposed back and`);
							if (getLimbCount(slave)) {
								r.push(`limbs,`);
							} else {
								r.push(`limb,`);
							}
							r.push(`but is completely unable to get free.`);
						} else {
							r.push(`扭动挣扎，但失去了四肢便无力躲开卷曲的鞭子。`);
						}
						r.push(`如果 ${he} didn't know ${he} was a slave before, <span class="mediumorchid">${he} does now,</span> and ${he}'s got the <span class="gold">agonizing</span> <span class="health dec">injury</span> to prove it. What ${he} doesn't yet know is just how permanent this lashing's effects will be. The level of violence and the coating you used will leave ${him} 永远烙上奴隶的印记。`);
						if (V.arcologies[0].FSSubjugationistRace === slave.race && V.arcologies[0].FSSubjugationist > 0) {
							r.push(`社会 <span class="green">approves</span> 你购买并鞭打一名下等人的 ${slave.race} person; this advances the idea that ${slave.race} 人应当被奴役。`);
							FutureSocieties.Change("Subjugationist", 2);
						} else if ((V.arcologies[0].FSSupremacistRace === slave.race) && (V.arcologies[0].FSSupremacist > 0)) {
							r.push(`社会 <span class="red">disapproves</span> of your purchase and whipping of ${addA(slave.race)} person; 这会降低对以下观点的支持： ${slave.race} people are superior.`);
							FutureSocieties.Change("Supremacist", -2);
						}
						slave.devotion -= 5;
						slave.trust -= 10;
						healthDamage(slave, 10);
						App.Events.refreshEventArt(slave);
						return r.join(" ");
					},
					note: `This option costs ${cashFormat(V.modCost)}`
				});
				choice({
					linkName: `Scar ${him} on the ${scarTarget}`,
					result: function(slave) {
						const r = [];
						r.push(`You drag ${him} 去身体改造工作室并绑住 ${him} down with ${his} ${scarTarget} clear and defenseless. ${He} 好一阵子都不明白即将发生什么，即使消毒剂已被涂抹到 ${his} ${scarTarget}. You have a wide selection of tools to create scars, the trick is to keep the wound from healing correctly afterwards. Of course, ${he} has no way of knowing that the pain you are inflicting as you cut into ${his} 肉体上会留下如此永久的印记，但传达的基本信息是明确的: if ${he} didn't know ${he} was a slave before, <span class="mediumorchid">${he} does now,</span> and ${he}'s got the <span class="gold">agonizing</span> <span class="health dec">injury</span> to prove it.`);
						if (V.arcologies[0].FSSubjugationistRace === slave.race && V.arcologies[0].FSSubjugationist > 0) {
							r.push(`社会 <span class="green">approves</span> 你的购买以及对劣等者留下的伤疤 ${slave.race} person; this advances the idea that ${slave.race} 人应当被奴役。`);
							FutureSocieties.Change("Subjugationist", 2);
						} else if ((V.arcologies[0].FSSupremacistRace === slave.race) && (V.arcologies[0].FSSupremacist > 0)) {
							r.push(`社会 <span class="red">disapproves</span> of your purchase and scarring of ${addA(slave.race)} person; 这会降低对以下观点的支持： ${slave.race} people are superior.`);
							FutureSocieties.Change("Supremacist", -2);
						}
						App.Medicine.Modification.addScar(slave, scarTarget, V.scarDesign.primary);
						slave.devotion -= 5;
						slave.trust -= 10;
						healthDamage(slave, 10);
						App.Events.refreshEventArt(slave);
						return r.join(" ");
					},
				});
			}
			lineBreak();
			if (V.arcologies[0].FSHedonisticDecadence >= 50 && slave.behavioralFlaw === "anorexic" && slave.weight < 10) {
				choice({
					// TODO: tankBorn
					linkName: `Force-feed ${him}`,
					result(slave) {
						const r = [];
						r.push(`${He} is much too thin and seems to shirk any offered food, but there is an easy solution to that. If ${he} refuses to eat, ${he} can be made to. Pulling the reluctant slave to the feeders, binding ${him} 紧紧地绑在椅子上，并把软管接到奴隶食物喷嘴上，你让 ${him} a choice; 自愿吸软管，否则就强行塞下 ${his} 喉咙。 ${He} glares defiantly and keeps ${his} mouth firmly shut. You clamp down on ${his} nose, inevitably forcing ${him} to open ${his} mouth to breathe. In that moment, you shove the hose in and down ${his} throat, carefully directing it down into ${his} 胃里。 ${He} 打开水流时干呕, ${his} eyes filling with tears as ${he} 感觉到温热的食物顺着管子流入 ${his} 胃里。 ${He} sobs as ${his} belly steadily swells with unwelcome sustenance, ${his} 眼神恳求你，迫切想让你知道 ${he}'ll be good. You ignore ${him}, letting ${him} fill until ${his} belly is noticeably distended compared to ${his} thin frame. Once you feel ${he} 已经受够了，你把软管从 ${his} gut, spraying ${his} 过程中把食物弄到脸上，并告诉 ${him} it will go right back in if ${he} doesn't keep it all down. ${He} <span class="gold">nods fearfully,</span> 只要能不再经历那种事，做什么都行。 ${He} hobbles away once freed,`);
						r.push(`one hand covering ${his} retching mouth and the other clasping ${his} <span class="mediumorchid">hated, food-bloated middle.</span>`); // TODO: revise for hands
						slave.devotion -= 10;
						slave.trust -= 10;
						slave.inflation = 1;
						SetBellySize(slave);
						App.Events.refreshEventArt(slave); // temporarily inflate, refresh art, then deflate
						deflate(slave);
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.pregKnown === 1 && V.seeExtreme === 1) {
				choice({
					// TODO: tankBorn
					linkName: `Threaten ${his} pregnancy`,
					result(slave) {
						const r = [];
						r.push(`你把一个看似无害的药物注射器放在桌上， ${him}`);
						if (!canSee(slave)) {
							r.push(`blindly`);
						}
						r.push(`stare at it for a long moment. Then, you roll the cylinder slowly across the smooth surface, rotating it until its label comes into`);
						if (canSee(slave)) {
							r.push(`${his}`);
						} else {
							r.push(`your`);
						}
						r.push(`view. It depicts the silhouette of a pregnant woman, with a red "X" over it. Abortifacients. After`);
						if (!canSee(slave)) {
							r.push(`a short period`);
						} else {
							r.push(`an instant`);
						}
						r.push(`of horrified comprehension, ${he} flings ${himself} 在你脚边，哭泣、哀求、许诺。 ${He} pledges to <span class="hotpink">submit to you,</span>`);
						if (PC.dick !== 0) {
							if (PC.vagina !== -1) {
								r.push(`eat you out,`);
							}
							r.push(`suck your cock, take it in ${his} pussy, take it up ${his} ass,`);
						} else {
							r.push(`eat you out, worship you with ${his} pussy, serve you with ${his} ass,`);
						}
						r.push(`anything, as long as <span class="gold">you don't hurt ${his} baby.</span> You observe that ${he}'无论你决定如何处理 ${his} 的怀孕，我都会做所有这些事，但眼下，你'll keep ${him} as a pregnant slut. ${He} thanks you through ${his} tears.`);
						slave.devotion += 10;
						slave.trust -= 10;
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if ((V.arcologies[0].FSRestart >= 10) && (slave.preg !== -3) && (slave.ovaries > 0) && (slave.indentureRestrictions <= 0) && (V.seeExtreme === 1)) {
				choice({
					linkName: `Sterilize ${him}`,
					result(slave) {
						const r = [];
						r.push(`You drag ${him} to the remote surgery and strap ${him} face-up with ${his}`);
						if (slave.bellyPreg >= 1500) {
							r.push(`pregnant`);
						}
						r.push(`stomach bare. ${He} 好一阵子都不明白即将发生什么，甚至${(tankBorn) ? ` giggling` : ``} as ${his} 腹部被仔细清洁并消毒。 ${He} begins to panic at the`);
						if (canSee(slave)) {
							r.push(`sight`);
						} else if (canHear(slave)) {
							r.push(`sound`);
						} else {
							r.push(`touch`);
						}
						r.push(`逼近的手术机械臂，在它们切入时畏缩着 ${his}`);
						if (slave.bellyPreg >= 1500) {
							r.push(`rounded`);
						}
						r.push(`abdomen. ${He} squeals in horror as ${his}`);
						if (slave.preg > slave.pregData.normalBirth / 1.33) {
							r.push(`swollen womb, still moving with life,`);
						} else if (slave.bellyPreg >= 1500) {
							r.push(`pregnant womb`);
						} else {
							r.push(`womb`);
						}
						r.push(`and ovaries are extracted${canSee(slave) ? ` before ${his} eyes` : ``}.`);

						if (slave.fetish === "pregnancy" && slave.pregKnown === 1) {
							if ((slave.preg > slave.pregData.normalBirth / 1.6) && (canSee(slave))) {
								r.push(`${He} watches ${his} exposed womb with absolute terror in ${his} eyes. A small handprint bulges against the organ; ${he} sobs once before ${his} mind <span class="red">shatters at the sight.</span>`);
								applyMindbroken(slave);
							} else {
								r.push(`${He} will never carry another child, and`);
								if (tankBorn) {
									r.push(`and will <span class="mediumorchid">remember ${his} status</span> with every fucking ${he} receives. Your absolute power is rightfully <span class="gold">terrifying</span> to ${his} undeveloped mind.`);
								} else {
									r.push(`<span class="mediumorchid">deeply hates you</span> for snuffing out its life. Your absolute power over ${his} body is rightfully <span class="gold">terrifying.</span>`);
								}
								slave.trust = -100;
								slave.devotion = -100;
							}
						} else {
							r.push(`${He} will never`);
							if (slave.counter.birthsTotal > 0) {
								r.push(`again`);
							}
							r.push(`bear children, and will <span class="mediumorchid">remember ${his} status</span> with every fucking ${he} receives. Your absolute power over ${his} body is rightfully <span class="gold">terrifying.</span>`);
							slave.trust -= 20;
							slave.devotion -= 50;
						}
						r.push(`社会 <span class="green">approves</span> of your promptly rendering ${him} sterile; 这助长了只有精英才应生育的观念。`);
						FutureSocieties.Change("Eugenics", 1);
						if (slave.pregKnown === 1) {
							r.push(`由于你在此过程中扼杀了一条不值得活的生命，绝育更是 <span class="green">bigger impact.</span>`);
							FutureSocieties.Change("Eugenics", 2);
						}
						TerminatePregnancy(slave);
						slave.preg = -3;
						slave.ovaries = 0;
						actX(slave, "abortions");
						surgeryDamage(slave, 10);
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.balls > 0 && slave.vasectomy === 0 && slave.indentureRestrictions <= 1) {
				choice({
					// TODO: tankBorn
					linkName: `Snip ${his} vas deferens`,
					result(slave) {
						const r = [];
						r.push(`You drag ${him} to the remote surgery and strap ${him}`);
						if (slave.scrotum > 0) {
							r.push(`face-down with ${his}`);
							if (hasAnyLegs(slave)) {
								r.push(`${hasBothLegs(slave) ? `legs` : `leg`} spread.`);
							} else {
								r.push(`testicles exposed.`);
							}
							r.push(`${He} 有一阵子不明白即将发生什么，即使 ${his}`);
							if (slave.balls === 1) {
								r.push(`tiny balls`);
							} else if (slave.balls === 2) {
								r.push(`small balls`);
							} else if (slave.balls === 3) {
								r.push(`balls`);
							} else if (slave.balls === 4) {
								r.push(`big balls`);
							} else if (slave.balls === 5) {
								r.push(`lemon-sized balls`);
							} else if (slave.balls < 10) {
								r.push(`fist-sized balls`);
							} else {
								r.push(`hypertrophied balls`);
							}
							r.push(`被仔细清洁并消毒。 ${He} can't see the approaching surgical manipulators,`);
							if (!canSee(slave)) {
								r.push(`of course,`);
							}
							r.push(`but eventually ${he} 感到两侧有轻微的拉扯 ${his} 即使有局部麻醉，阴囊仍感到拉扯。`);
						} else {
							r.push(`You drag ${him} to the remote surgery and strap ${him} 仰面躺在手术台上。 ${He} 有一阵子不明白即将发生什么，即使 ${his} 裆部和下腹部被仔细清洁并消毒。`);
							if (!canSee(slave)) {
								r.push(`${He} 当然，看不见正在靠近的手术操作器，但最终 ${he} 感觉到两侧各有一阵轻微的刺痛， ${his} 阴阜处，即使有局部麻醉也依然如此。`);
							} else {
								r.push(`${He} 一看到手术操作器就僵住了，在它们滑入两侧时轻微地扭动身体 ${his} pubic mound.`);
							}
						}
						r.push(`${He} 在手术开始施用治疗剂之前，只来得及发出一声抗议的尖叫。 ${He} knows something was done to ${his} testicles and will <span class="mediumorchid">remember this act</span> with every load ${he} shoots. ${He} <span class="gold">can only imagine</span> 你可能还计划了哪些其他改造 ${him}.`);
						slave.vasectomy = 1;
						slave.devotion -= 5;
						surgeryDamage(slave, 10);
						slave.trust -= 5;
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if ((slave.balls > 0) && (slave.attrXY < 65) && (V.seeExtreme === 1)) {
				choice({
					// TODO: tankBorn
					linkName: `Threaten ${his} balls`,
					result(slave) {
						const r = [];
						r.push(`你问 ${him} how ${he} feels about taking cock up ${his} ass. A look of revulsion and fear crosses ${his} face, and ${he} 稍微后退远离你，下意识地保护着 ${his} bottom. Before ${he} 能做出任何回应，你告诉 ${him} 你早就怀疑如此，而且 ${he} has balls. ${He} looks confused at the apparently unrelated remarks until you explain that in your arcology, balls are a privilege. If ${he} won'要当个乖巧的小婊子，你'll take them away and turn ${him} into a bitch anyway. Only good ${girl}才能保住勃起，而且如果 ${he} isn'…不是一个好的${girl}，你'll make ${him} a good little ${girl} 带着一翘一翘的小婊子阴蒂。 ${He} begins to cry, <span class="gold">sobbing and sobbing</span> as ${he} promises to <span class="hotpink">be a good ${girl}.</span>`);
						slave.devotion += 10;
						slave.trust -= 10;
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.indentureRestrictions <= 0 && V.seeExtreme === 1) {
				if (slave.balls > 0) {
					choice({
						linkName: `Geld ${him}`,
						result(slave) {
							const r = [];
							r.push(`You drag ${him} to the remote surgery and strap ${him} face-down with ${his} legs spread. ${He} doesn't understand what's happening,`);
							if (tankBorn) {
								r.push(`但被流遍全身的快感逗得咯咯直笑 ${his} numb body.`);
							} else {
								r.push(`since the anesthetics totally deprive ${him} of any sensation.`);
							}
							r.push(`${He}'s 因<span class="health dec">外科恢复</span>而药效发作、昏昏欲睡，以至于${him}花了好一会儿才弄明白什么's happened. When ${he} does, ${his} poor mind scarcely processes the <span class="gold">horror</span> of what's happened.`);
							if (tankBorn) {
								r.push(`${He} 在接下来的一周里，心不在焉地试图找出哪里 ${his} balls went.`);
							} else {
								r.push(`${He} numbly carries on, terrified.`);
							}
							if (FutureSocieties.isActive('FSGenderRadicalist')) {
								r.push(`社会 <span class="green">approves</span> of your promptly gelding ${him}; 这推动了这样一种观念：所有社会地位低下的人都可以被变成女性。`);
								FutureSocieties.Change("Gender Radicalist", 2);
							}
							if (FutureSocieties.isActive('FSRestart') && slave.pubertyXY === 1) {
								r.push(`社会 <span class="green">approves</span> of your promptly gelding ${him}; 这助长了只有精英才应生育的观念。`);
								FutureSocieties.Change("Eugenics", 2);
							}
							slave.balls = 0;
							slave.scrotum = 0;
							surgeryDamage(slave, 10);
							slave.trust -= 50;
							App.Events.refreshEventArt(slave);
							return r.join(" ");
						},

					});
				}
				choice({
					// TODO: tankBorn
					linkName: `Remove ${his} genitalia`,
					result(slave) {
						const r = [];
						r.push(`You drag ${him} to the remote surgery and strap ${him} face-down with ${his} legs spread. ${He} doesn't understand what'正在发生，因为麻醉剂完全剥夺了${him}的任何感觉。${He}'s so drugged and drowsy with <span class="health dec">surgical recovery</span> that it takes a while for ${him} to figure out what'发生了。不过最终，${he} 意识到 ${he}'已经被降格为没有生殖器的状态: the only remaining feature of ${his} 新近变得光滑的腹股沟是一个小小的柔软孔洞, ${his} urethra.`);
						if (slave.scrotum > 0) {
							r.push(`${He} retains ${his} 这下面是阴囊，不过当然，如果你决定阉割，之后随时可以把它去掉 ${him}, too.`);
						}
						r.push(`${He} almost passes out from <span class="gold">sheer horror.</span> 相反, ${he} collapses and tries desperately to vomit. Fortunately, ${he} doesn'没什么要提的。${He}'只能无助地哭泣和干呕，随着 ${he} 开始消化刚才所经历之事带来的压力 ${his} parts cut off.`);
						if (FutureSocieties.isActive('FSRestart')) {
							r.push(`社会 <span class="green">approves</span> 你剥夺社会底层者的一切。`);
							FutureSocieties.Change("Eugenics", 3);
						}
						slave.chastityPenis = 0;
						slave.chastityVagina = 0;
						slave.dick = 0;
						slave.foreskin = 0;
						slave.ovaries = 0;
						slave.preg = -2;
						TerminatePregnancy(slave);
						actX(slave, "abortions");
						slave.vagina = -1;
						slave.skill.vaginal = 0;
						surgeryDamage(slave, 10);
						slave.trust = Math.clamp(slave.trust - 100, -100, 100);
						App.Events.refreshEventArt(slave);
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (hasAnyNaturalLegs(slave) && (slave.indentureRestrictions <= 0) && (V.seeExtreme === 1)) {
				choice({
					linkName: `Clip ${his} Achilles tendons`,
					result(slave) {
						const r = [];
						r.push(`You drag ${him} to the remote surgery and strap ${him} face-down with ${his} legs bare. ${He} doesn't understand what'已经持续了一阵，即使 ${his} 的小腿正被仔细清洁和消毒。${He} 可以't see the approaching surgical manipulators,`);
						if (!canSee(slave)) {
							r.push(`of course,`);
						}
						r.push(`but eventually ${he} feels a tugging at ${his} 即使有局部麻醉，小腿仍…… ${He} 在手术开始施用治疗剂之前，只来得及发出一声抗议的尖叫。 ${He} 现在需要穿特殊的高跟鞋才能行走，并且将`);
						if (tankBorn) {
							r.push(`<span class="gold">remember your power</span> with every <span class="health dec">painful</span> step ${he} takes. ${He} seems <span class="hotpink">inappropriately happy</span> 关于能穿上漂亮鞋子的时候 ${he} can no longer walk without them.`);
							slave.devotion += 5;
							slave.trust -= 5;
						} else {
							r.push(`<span class="mediumorchid">remember ${his} status</span> with every <span class="health dec">painful</span> step ${he} takes. ${He}'s barefoot, crawling, and <span class="gold">frightened</span> 暂时如此，直到你决定给予 ${him} heels — if you ever do.`);
							slave.devotion -= 5;
							slave.trust -= 20;
						}
						surgeryDamage(slave, 10);
						slave.heels = 1;
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.lactation !== 2 && slave.indentureRestrictions <= 0) {
				choice({
					// TODO: tankBorn
					linkName: `Implant ${him} with slow release lactation drugs`,
					result(slave) {
						const r = [];
						r.push(`你`);
						if (slave.devotion > 20) {
							r.push(`guide the compliant ${desc}`);
						} else {
							r.push(`have the ${desc} restrained and brought`);
						}
						r.push(`to the remote surgery. The procedure is quick and <span class="health dec">minimally invasive.</span>`);
						surgeryDamage(slave, 10);
						r.push(`一旦过程完成且麻醉消退 ${he} 开始感到体内压力上升 ${his}`);
						if (slave.boobs > 2000) {
							r.push(`gigantic udders.`);
						} else if (slave.boobs > 900) {
							r.push(`plentiful bosom.`);
						} else if (slave.boobs > 400) {
							r.push(`healthy breasts.`);
						} else {
							r.push(`small breasts.`);
						}
						r.push(`You then`);
						if (slave.devotion > 20) {
							r.push(`instruct ${him} to rest`);
						} else {
							r.push(`have ${him} restrained`);
						}
						r.push(`beside your desk until further notice. After a few hours ${his} 明显加剧的不适变得显而易见，白色液滴开始出现在 ${his} nipples and areola.`);
						if (slave.devotion > 20) {
							if (slave.fetish === "boobs") {
								if (slave.fetishKnown === 0) {
									if (V.servantMilkers === 1) {
										r.push(`You escort ${him} 前往顶层公寓中安装的众多挤奶器之一，并指示 ${him} 在使用时，乳头刺激与舒缓交织的感觉明显压倒了 ${him}, 随之而来的一连串高潮让 ${him} exhausted.`);
										r.push(`<span class="green">${He}'s a breast fetishist!</span>`);
										slave.fetishKnown = 1;
									} else {
										r.push(`You kneel behind ${him} and begin to gently massage ${his} swollen breasts. A steady stream of milk begins to erupt from each nipple, and the intense sensation of relief and stimulation overwhelms ${him}. It doesn't take long for ${him} 达到一连串高潮中的第一个，让 ${him} exhausted.`);
										r.push(`<span class="green">${He}'s a breast fetishist!</span>`);
										slave.fetishKnown = 1;
									}
								} else {
									if (V.servantMilkers === 1) {
										r.push(`You escort ${him} 前往顶层公寓中安装的众多挤奶器之一，并指示 ${him} 在使用时。 ${His} 乳房癖好使这种体验对 &他，随之而来的一连串高潮让 ${him} exhausted.`);
									} else {
										r.push(`You kneel behind ${him} and begin to gently massage ${his} swollen breasts. A steady stream of milk begins to erupt from each nipple. ${His} 乳房癖好使这种体验对 ${him}, 随之而来的一连串高潮让 ${him} exhausted.`);
									}
								}
								r.push(`After allowing ${him} 稍作休息，你吩咐 ${him} to report for ${his} first assignment. As ${he} leaves your office ${he} 已经能感觉到压力重新回到 ${his} 胸口。 <span class="hotpink">As far as ${he}'担心着${his}下一次挤奶't come soon enough.</span>`);
								slave.devotion += 5;
							} else {
								if (V.servantMilkers === 1) {
									r.push(`You escort ${him} 前往顶层公寓中安装的众多挤奶器之一，并指示 ${him} in its use. The sensation of relief is pleasant for ${him}, and ${he} moans softly as ${his} 乳房中的乳汁流入装置。`);
								} else {
									r.push(`You kneel behind ${him} and begin to gently massage ${his} swollen breasts. A steady stream of milk begins to erupt from each nipple, and the sensation of relief is pleasant for ${him}. ${He} 在你继续挤奶时轻声呻吟 ${his} 肿胀的乳房。`);
								}
								r.push(`Once drained, you instruct ${him} to report for ${his} first assignment. As ${he} leaves your office ${he} 已经能感觉到压力重新回到 ${his} 胸口。 ${He} appreciates that ${his} 下一次挤奶将会是脱离 ${his} regular duties. <span class="hotpink">这些间歇既能为你带来收益，又能令 ${him}.</span>`);
								slave.devotion += 4;
							}
						} else {
							if (slave.fetish === "boobs") {
								if (slave.fetishKnown === 0) {
									if (V.servantMilkers === 1) {
										r.push(`You escort ${him} 到顶层公寓里安装的众多挤奶器之一，并接上 ${him} to the device, leaving ${his} restraints in place. ${He} 在你启动装置时仍在挣扎，突如其来的舒缓感让 ${him} off guard. A primal moan erupts from the bottom of ${his} 喉咙深处迸发出来，而且你们俩都明显看出 ${he}'s 在 ${himself} 的情况下仍然享受着。${He} 在剩下的 ${his} milking 时间里试图隐藏显而易见的愉悦，但失败了 ${he}'s deriving from ${his} predicament.`);
										r.push(`<span class="green">${He}'s a breast fetishist!</span>`);
										slave.fetishKnown = 1;
									} else {
										r.push(`You kneel behind ${him} and begin to gently massage ${his} swollen breasts. A steady stream of milk begins to erupt from each nipple. The sensation overwhelms ${him} almost immediately, and ${his}`);
										if (hasBothArms(slave)) {
											r.push(`arms struggle`);
										} else {
											r.push(`body struggles`);
										}
										r.push(`against ${his} restraints as ${he} fights an impending orgasm. It's an amusing sight that goes on until ${he} is fully drained.`);
										r.push(`<span class="green">${He}'s a breast fetishist!</span>`);
										slave.fetishKnown = 1;
									}
								} else {
									if (V.servantMilkers === 1) {
										r.push(`You escort ${him} 到顶层公寓里安装的众多挤奶器之一，并接上 ${him} to the device, leaving ${his} restraints in place. ${His} breast fetish soon overcomes ${his} obvious disdain for ${his} situation, and ${he} 榨乳时涨红了脸，拼命抵抗着明显即将到来的高潮。`);
									} else {
										r.push(`You kneel behind ${him} and begin to gently massage ${his} swollen breasts. A steady stream of milk begins to erupt from each nipple. With a sharp intake of breath ${he} begins to squirm, and ${his} breast fetish soon has ${him} moaning and writhing as ${he} 强忍着剧烈的高潮，羞耻的泪水滚落而下 ${his} flushed cheeks.`);
									}
								}
								r.push(`As you summon`);
								if (V.HeadGirlID !== 0) {
									r.push(`your Head Girl`);
								} else {
									r.push(`another slave`);
								}
								r.push(`to escort the ${girl} to ${his} first assignment, ${he} slumps dejectedly in ${his} restraints. ${He} is torn between the knowledge that ${he} 对你来说不过是牲畜，以及那令人不安地意识到 <span class="hotpink">${he} might enjoy ${his} new life as a human cow.</span>`);
								slave.devotion += 4;
							} else {
								if (V.servantMilkers === 1) {
									r.push(`You escort ${him} 到顶层公寓里安装的众多挤奶器之一，并接上 ${him} to the device. ${He} struggles against ${his} 束缚装置，当你启动设备时，这让对方短暂停顿了一下，露出困惑的神情，而 ${his} breasts begin to drain. This only lasts a moment before ${he} returns to ${his} futile struggle, but ${his} milking continues regardless.`);
								} else {
									r.push(`You kneel behind ${him} and begin to gently massage ${his} swollen breasts. A steady stream of milk begins to erupt from each nipple as a look of confusion washes over ${his} features. ${He} then closes ${his} eyes tight and does ${his} 最好是无视正在发生的事，徒劳地试图否认 ${his} new reality, but you continue ${his} milking until ${he} is drained.`);
								}
								r.push(`As you summon`);
								if (V.HeadGirlID !== 0) {
									r.push(`your Head Girl`);
								} else {
									r.push(`another slave`);
								}
								r.push(`to escort the ${girl} to ${his} first assignment ${he} glares at you with disgust. ${His} resentment at the new burden you'给${him}套上的负担显而易见，而定期挤奶${he}'ll require will serve to remind ${him} of the <span class="gold">disturbing fact that ${he} 对你而言不过就是牲畜罢了。</span>`);
								slave.devotion -= 4;
							}
						}
						slave.lactation = 2;
						return r.join(" ");
					},

				});
			}
			lineBreak();

			App.UI.DOM.appendNewElement("div", p, `...or show ${him} 身为奴隶在这里是什么滋味`, "note");

			if (slave.fetish !== Fetish.MINDBROKEN) {
				/*
				choice({
					linkName: `Teach ${him} how to use ${his} throat`,
					result(slave) {
						const r = [];
						r.push(`TODO: write this`);
						return r.join(" ")
					},

				})
				*/

				choice({
					linkName: `Inseminate ${him}`,
					result(slave) {
						const r = [];
						r.push(`你`);
						if (tankBorn) {
							r.push(`lay the curious ${desc} across your desk`);
						} else if (slave.devotion > 20 || slave.trust < -20) {
							r.push(`lay the obedient ${desc} across your desk`);
						} else {
							r.push(`force the resistant ${desc} to lie atop your desk`);
						}
						r.push(`and gently`);
						if (PC.dick !== 0) {
							r.push(`slide your hard cock`);
						} else {
							r.push(`push a special strap-on`);
						}
						if (slave.vagina >= 0) {
							r.push(`inside ${his} womanhood.`);
						} else {
							r.push(`up ${his} 臀部。`);
						}
						r.push(`你抓住 ${him} with care, enjoying ${his} body`);
						if (slave.devotion > 20 || slave.trust < -20) {
							r.push(`and doing your best to give ${him} 也带来快感。`);
						} else {
							r.push(`without hurting ${him}.`);
						}
						if (PC.dick !== 0) {
							r.push(`You empty your balls inside ${him}, 尽可能深深地插入`);
						} else {
							r.push(`穿戴式假阳具内有一个模拟精液的储液囊，你把它注入给 ${him}`);
						}
						r.push(`as you climax. When ${he} feels the hot liquid jet into ${him},`);
						if (tankBorn) {
							r.push(`${he} 淫荡地呻吟着，放松下来，屈服于培育槽的教导。 ${He} 或许不是个受孕癖好者，但 ${he} is <span class="hotpink">willing to submit</span> to have ${his} 身体被当作你的容器，甚至可能逐渐享受其中。`);
							slave.devotion += 4;
							if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
								slave.fetish = "pregnancy";
								slave.fetishStrength = 20;
							}
						} else if (slave.devotion > 20) {
							if (slave.fetish === "pregnancy") {
								if (slave.fetishKnown === 0) {
									r.push(`${he} 因不习惯的快感而喘息，高潮如此强烈，以至于 ${he} 因……处的疼痛而轻轻哭出声 ${his} flexing abs. <span class="green">${He}'s an impregnation fetishist!</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`${he} climaxes, ${his} impregnation fetish displayed cutely on ${his} 脸上。`);
								}
								r.push(`As you let ${him} go, ${he} feels`);
								if (PC.dick !== 0) {
									r.push(`your`);
								} else {
									r.push(`the fake`);
								}
								r.push(`cum dripping out of ${him}, and ${he} <span class="hotpink">feels like your property.</span>`);
								slave.devotion += 5;
							} else {
								r.push(`${he} gasps and does ${his} 最好放松下来，接纳这股流淌。`);
								if (slave.fetishKnown === 0) {
									r.push(`看来 ${he}`);
								} else {
									r.push(`${He}`);
								}
								r.push(`isn't an impregnation fetishist, but ${he} is <span class="hotpink">willing to submit</span> to have ${his} 身体被当作你的容器。`);
								slave.devotion += 4;
							}
						} else {
							if (slave.fetish === "pregnancy") {
								if (slave.fetishKnown === 0) {
									r.push(`${he} 因一种变态的快感而颤抖，并不顾一切地达到了高潮 ${his} feelings about the situation. <span class="green">${He}'s an impregnation fetishist!</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`${he} climaxes, ${his} impregnation fetish forcing ${him} to feel pleasure ${his} 内心宁愿抗拒。`);
								}
								r.push(`As you let ${him} go, ${he} cries openly,`);
								if (PC.dick !== 0) {
									r.push(`your`);
								} else {
									r.push(`the fake`);
								}
								r.push(`cum dripping out of ${him}, and ${he} <span class="hotpink">feels like your property.</span>`);
								slave.devotion += 4;
							} else {
								r.push(`${he} 呻吟着略微挣扎，对这么快就被你的体液灌满感到厌恶。`);
								if (slave.fetishKnown === 0) {
									r.push(`看来 ${he}`);
								} else {
									r.push(`${He}`);
								}
								r.push(`isn't an impregnation fetishist, and is <span class="gold">afraid</span> that ${he}'只会被当作你的容器对待。`);
								slave.trust -= 4;
							}
						}
						r.push(VCheck.Simple(slave, 1));
						return r.join(" ");
					},

				});
			}

			if (V.seePreg !== 0 && canImpreg(slave, V.PC)) {
				choice({
					linkName: `Impregnate ${him}`,
					result(slave) {
						const el = new DocumentFragment();
						let r = [];
						if (tankBorn) {
							if (slave.readyOva > 0) {
								r.push(`你不需要进行检查就知道 ${he} is fertile; ${his} nethers are swollen with need and ${his} pussy dripping with desire${(slave.readyOva > 20) ? `, 而${his}的肚子里已经因为${his}子宫内孕育的受精卵数量而微微胀大了` : ``}. ${He} moans with pent-up lust as you <span class="virginity loss">deeply penetrate ${him}</span> and begin steadily thrusting. ${His} 紧致的阴道在你临近高潮时饥渴地按摩着你的阴茎，促使你将自己完全插入其中 ${him} before seeding the deepest reaches of ${his} 小穴。 ${He} <span class="devotion inc">passed out in ecstasy,</span> so you carry ${his} 把受精后的身体挪到沙发上恢复。 ${He} should make the connection once ${his} 腹部开始因孕育孩子而迅速隆起。`);
							} else {
								r.push(`你进行了一次仔细的医学检查以确认生育能力，然后强行 <span class="virginity loss">take the ${girl}'s 处女膜。</span> 每当你觉得可以的时候，你就把你的睾丸里的精液射入 ${his} 的阴道，只有在扫描确认卵子受精后，才允许 ${him} 离开。${He} 不't properly understand the scans, so ${he} just <span class="devotion inc">enjoyed ${his} first sexual experience;</span> ${he} 至少几个月内都不会意识到发生了什么，在此期间，会以为 ${he} is just getting fat. Though once ${his} child starts kicking, ${he} 可能会把性行为与怀孕联系起来。`);
							}
							slave.vagina = 1;
							slave.devotion += 4;
						} else {
							r.push(`你进行了仔细的医学检查以确认生育能力，然后`);
							if (slave.devotion > 20 || slave.trust < -20) {
								r.push(`lay the obedient ${desc} across your desk`);
							} else {
								r.push(`restrain the resistant ${desc} in your office with ${his} ass in the air`);
							}
							r.push(`and gently slide your hard cock`);
							if (slave.mpreg === 1) {
								r.push(`up ${his} 臀部。`);
							} else {
								r.push(`inside ${his} womanhood.`);
							}
							r.push(`你抓住 ${him} with care, enjoying ${his} body`);
							if (slave.devotion > 20 || slave.trust < -20) {
								r.push(`and doing your best to give ${him} 也带来快感。`);
							} else {
								r.push(`without hurting ${him}.`);
							}
							r.push(`You empty your balls inside ${him}, thrusting in as far as you can go as you climax. When ${he} feels the hot liquid jet into ${him},`);
							if (slave.devotion > 20) {
								if (slave.fetish === "pregnancy") {
									if (slave.fetishKnown === 0) {
										r.push(`${he} 因不习惯的快感而喘息，高潮如此强烈，以至于 ${he} 因……处的疼痛而轻轻哭出声 ${his} flexing abs. <span class="green">${He}'s an impregnation fetishist!</span>`);
										slave.fetishKnown = 1;
									} else {
										r.push(`${he} climaxes, ${his} impregnation fetish displayed cutely on ${his} 脸上。`);
									}
									r.push(`As you let ${him} go, ${he} feels your cum dripping out of ${him}, and ${he} <span class="hotpink">feels like your property.</span>`);
									slave.devotion += 5;
								} else {
									r.push(`${he} gasps and does ${his} 最好放松下来，接纳这股流淌。`);
									if (slave.fetishKnown === 0) {
										r.push(`看来 ${he}`);
									} else {
										r.push(`${He}`);
									}
									r.push(`isn't an impregnation fetishist, but ${he} is <span class="hotpink">willing to submit</span> to have ${his} 身体被当作你的容器。`);
									slave.devotion += 4;
								}
							} else {
								if (slave.fetish === "pregnancy") {
									if (slave.fetishKnown === 0) {
										r.push(`${he} 因一种变态的快感而颤抖，并不顾一切地达到了高潮 ${his} feelings about the situation. <span class="green">${He}'s an impregnation fetishist!</span>`);
										slave.fetishKnown = 1;
									} else {
										r.push(`${he} climaxes, ${his} impregnation fetish forcing ${him} to feel pleasure ${his} 内心宁愿抗拒。`);
									}
									r.push(`As you let ${him} go, ${he} 放声哭泣，你的精液正从 ${him}, and ${he} <span class="hotpink">feels like your property.</span>`);
									slave.devotion += 4;
								} else {
									r.push(`${he} 呻吟着略微挣扎，对这么快就被你的体液灌满感到厌恶。`);
									if (slave.fetishKnown === 0) {
										r.push(`看来 ${he}`);
									} else {
										r.push(`${He}`);
									}
									r.push(`isn't 是个受孕恋物癖者，并且 <span class="gold">害怕</span> ${he}'只会被当作你的容器对待。`);
									slave.trust -= 4;
								}
							}
							App.Events.addParagraph(el, r);

							r = [];
							r.push(`每当你觉得可以的时候，就把你的精液注入 ${his}`);
							if (slave.mpreg === 1) {
								r.push(`ass,`);
							} else {
								r.push(`cunt,`);
							}
							r.push(`only releasing ${him} 当扫描确认受精卵后，再去执行其他任务。`);
							if (slave.intelligence + slave.intelligenceImplant < -50) {
								r.push(`${He} didn'并不真正理解扫描结果，所以${he}只当那是捆绑式强迫性交；${he}不会'至少几周内都不会意识到发生了什么。`);
							} else if (slave.fetish === "pregnancy") {
								r.push(`${He} is thrilled to imagine ${he} might be pregnant.`);
							} else {
								r.push(`${He} 不确定这一切究竟是怎么回事，但 ${he} has ${his} suspicions.`);
							}
							if (slave.mpreg === 1) {
								r.push(VCheck.Anal(slave, 1));
							} else {
								r.push(VCheck.Vaginal(slave, 1));
							}
						}
						if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1) {
							r.push(`The Societal Elite <span class="green">disapprove</span> of this breach of eugenics.`);
							V.failedElite += 5;
						} else if (FutureSocieties.isActive('FSGenderFundamentalist') && slave.mpreg === 0) {
							r.push(`社会 <span class="green">approves</span> 你迅速将一名新奴隶安置在 ${him}; 这宣扬了所有奴隶都应为她们的主人孕育后代的观念。`);
							FutureSocieties.Change("Gender Fundamentalist", 2);
						} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
							r.push(`社会 <span class="red">is disgusted</span> by you promptly knocking up ${his} ass; 婴儿来自女人，而非男人。`);
							FutureSocieties.Change("Gender Fundamentalist", -2);
						}
						App.Events.addParagraph(el, r);

						tryKnockMeUp(slave, 100, 2, V.PC);
						return el;
					},
				});
			}
			lineBreak();
			if (slave.vagina === 0) {
				choice({
					// TODO: tankBorn
					get linkName() {
						return (tankBorn) ? `Take ${his} virginity` : `Tie ${him} up and take ${his} virginity`;
					},
					result(slave) {
						const r = [];
						if (tankBorn) {
							r.push(`You gently lead ${his} 顺从地将身体带到你办公桌旁的沙发边并分开 ${his} 双腿。 ${He} writhes and moans as you enter ${his} 处女的阴户，但在进入性爱的节奏之后, ${he} 热情地配合着动作，试图让感觉更加美妙。 ${He}'s almost sad when <span class="hotpink">${his} beloved partner</span> finishes, but <span class="mediumaquamarine">hopes</span> ${he}'很快又能和你做爱了。 <span class="lime">${His} 紧致的小穴已经被开发过了。</span>`);
							slave.devotion += 5;
							slave.trust += 5;
						} else if (slave.devotion < -10) {
							if (isAmputee(slave)) {
								r.push(`You secure ${his} 挣扎着、尖叫着的身体拖到你桌旁的沙发上 ${his} vagina exposed.`);
							} else {
								r.push(`You cuff ${his}`);
								if (hasAnyArms(slave)) {
									r.push(wrists);
									if (hasAnyLegs(slave)) {
										r.push(`and`);
									}
								}
								if (hasAnyLegs(slave)) {
									r.push(ankles);
								}
								r.push(`and secure ${his} 挣扎着、尖叫着的身体拖到你桌旁的沙发上 ${his} legs spread.`);
							}
							r.push(`${He} wriggles and protests as you take ${his} virginity. ${He}'确实以一种影响深远的方式进入了你的服务 ${his} impression of you <span class="mediumorchid">with hatred</span> and <span class="gold">fear.</span> <span class="lime">${His} 紧致的小穴已经被开发过了。</span>`);
							slave.devotion -= 5;
						} else {
							if (isAmputee(slave)) {
								r.push(`You secure ${his} 毫无抵抗的身体拖到你桌旁的沙发上 ${his} vagina exposed.`);
							} else {
								r.push(`You cuff ${his}`);
								if (hasAnyArms(slave)) {
									r.push(wrists);
									if (hasAnyLegs(slave)) {
										r.push(`and`);
									}
								}
								if (hasAnyLegs(slave)) {
									r.push(ankles);
								}
								r.push(`and secure ${his} 毫无抵抗的身体拖到你桌旁的沙发上 ${his} legs spread.`);
							}
							r.push(`${He} writhes and moans as you enter ${his} virgin pussy. You might not have even had to restrain ${him} 她，但被捆绑并夺去贞操会使 ${him} a message. ${He}'确实以一种影响深远的方式进入了你的服务 ${his} impression of you <span class="hotpink">with pain</span> and <span class="gold">fear.</span> <span class="lime">${His} 紧致的小穴已经被开发过了。</span>`);
							slave.devotion += 5;
						}
						r.push(VCheck.Vaginal(slave, 1));

						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.anus === 0) {
				choice({
					get linkName() {
						if (tankBorn) {
							return `Take ${his} anal virginity`;
						} else if (slave.devotion < -10) {
							return `Tie ${him} up and rape ${his} virgin ass`;
						} else {
							return `Tie ${him} up and break ${his} ass in`;
						}
					},

					result(slave) {
						const r = [];
						if (tankBorn) {
							r.push(`You gently lead ${his} 那无力反抗的身体瘫到书桌旁的沙发上，并摆好姿势 ${him} with ${his} rear in the air. ${He} writhes and moans as you enter ${his} 处女的肛门，但在进入性爱的节奏后, ${he} 热情地配合着动作，试图让感觉更加美妙。 ${He}'s almost sad when <span class="hotpink">${his} beloved partner</span> finishes, but <span class="mediumaquamarine">hopes</span> ${he}'很快又能和你做爱了。 <span class="lime">${His} 紧致的小肛门就已经被开发过了。</span>`);
							slave.devotion += 5;
							slave.trust += 5;
						} else {
							if (slave.devotion < -10) {
								if (isAmputee(slave)) {
									r.push(`You secure ${his} 挣扎着、尖叫着的身体拖到你桌旁的沙发上 ${his} butt sticking out.`);
								} else {
									r.push(`You cuff ${his}`);
									if (hasAnyArms(slave)) {
										r.push(wrists);
										if (hasAnyLegs(slave)) {
											r.push(`and`);
										}
									}
									if (hasAnyLegs(slave)) {
										r.push(ankles);
									}
									r.push(`and secure ${his} 挣扎着、尖叫着把身体拖到你办公桌旁的沙发上，好让 ${he}'跨坐在沙发靠背上，带着 ${his} butt sticking out.`);
								}
								r.push(`${He} wriggles and protests until ${he} feels the lubricated head of`);
								if (PC.dick !== 0) {
									r.push(`your dick`);
								} else {
									r.push(`a strap-on`);
								}
								r.push(`pushing against ${his} virgin butthole, at which point ${he} 拼命试图挣脱。 ${He} fails, but ${he} 不停地扭动着身体，哀求你把`);
								if (PC.dick !== 0) {
									r.push(`your cock`);
								} else {
									r.push(`the phallus`);
								}
								r.push(`out of ${his} 混蛋。 ${He}'确实以一种影响深远的方式进入了你的服务 ${his} impression of you <span class="mediumorchid">with hatred</span> and <span class="gold">fear.</span> <span class="lime">${His} 紧致的小屁股已经被调教开了。</span>`);
							} else {
								if (isAmputee(slave)) {
									r.push(`You secure ${his} 毫无抵抗的身体拖到你桌旁的沙发上 ${his} butt sticking out.`);
								} else {
									r.push(`You cuff ${his}`);
									if (hasAnyArms(slave)) {
										r.push(wrists);
										if (hasAnyLegs(slave)) {
											r.push(`and`);
										}
									}
									if (hasAnyLegs(slave)) {
										r.push(ankles);
									}
									r.push(`and secure ${his} 将不反抗的身体放到你书桌旁的沙发上，以便 ${he}'跨坐在沙发靠背上，带着 ${his} butt sticking out.`);
								}
								r.push(`${He} lies obediently still until ${he} 感觉到你龟头上润滑的顶端顶向 ${his} virgin butthole, at which point ${he} starts in surprise. When the pain of the buttfuck gets to be too much ${he} begs you to use ${his}`);
								if (slave.dick === 0) {
									r.push(`pussy`);
								} else {
									r.push(`mouth`);
								}
								r.push(`instead. ${He} 当你慢慢把你的阴茎一路推上去时，她倒吸一口气哭喊起来 ${his} 紧致的小屁股，转眼间你就填满 ${his} rectum with cum. ${He}'确实以一种影响深远的方式进入了你的服务 ${his} impression of you <span class="mediumorchid">with pain</span> and <span class="gold">fear.</span> <span class="lime">${His} 紧致的小屁股已经被调教开了。</span>`);
							}
							slave.devotion -= 5;
							slave.trust -= 10;
							slave.anus = 1;
						}

						r.push(VCheck.Anal(slave, 1));
						return r.join(" ");
					},

				});
			}

			lineBreak();
			if (slave.fetish !== Fetish.MINDBROKEN) {
				choice({
					linkName: `Break ${him} in publicly`,
					result(slave) {
						const r = [];
						r.push(`你`);
						if (tankBorn) {
							r.push(`escort the curious slave`);
						} else if (slave.devotion > 20 || slave.trust < -20) {
							r.push(`命令顺从的奴隶跟随你`);
						} else {
							r.push(`bring the resistant slave`);
						}
						r.push(`进入你顶层公寓下方的公共区域，推搡赤裸的 ${desc} over a convenient handrail, and stick`);
						if (PC.dick !== 0) {
							r.push(`your dick`);
						} else {
							r.push(`a strap-on`);
						}
						if (slave.vagina >= 0) {
							if (slave.vagina >= 3) {
								r.push(`inside ${his} 张开的屄，松得足以让粗暴对待也不会难受 ${him} physically.`);
							} else if (slave.vagina >= 2) {
								r.push(`inside ${his} 包容的阴户，足够宽容，粗暴插入也不会疼 ${him} physically.`);
							} else {
								r.push(`inside ${his} tight little pussy, making the poor ${girl} writhe with discomfort.`);
							}
						} else {
							if (slave.anus >= 3) {
								r.push(`inside ${his} 淫荡的肛门缝，早已习惯被操，粗暴对待也不在乎 ${him} physically.`);
							} else if (slave.anus >= 2) {
								r.push(`up ${his} 热情迎客的屁股，松弛得足以让粗暴的插入也不觉得疼 ${him} physically.`);
							} else {
								r.push(`up ${his} poor little butthole, making the poor ${girl} 因肛交疼痛而拼命挣扎。`);
							}
						}
						r.push(`你抓住 ${him}, hard, while passersby stare at ${him} as ${he} gets pounded over a rail.`);
						if (tankBorn) {
							r.push(`${He} 顺从地承受着操弄，同时一直`);
							if (canSee(slave)) {
								r.push(`observing`);
							} else if (canHear(slave)) {
								r.push(`overhearing`);
							} else {
								r.push(`imagining`);
							}
							r.push(`the passing spectators. ${He} 可能不是羞辱癖，但 ${he} is <span class="hotpink">willing to submit</span> 对于在公共场合被当作性奴使用，甚至可能逐渐变得享受其中。`);
							slave.devotion += 4;
							if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
								slave.fetish = "humiliation";
								slave.fetishStrength = 20;
							}
						} else if (slave.devotion > 20) {
							if (slave.fetish === "humiliation") {
								if (slave.fetishKnown === 0) {
									r.push(`${He} 在众人的注视下局促不安，满脸通红地 ${he} takes a fuck in the open. ${He} orgasms despite ${himself}; <span class="green">${he}'s a humiliation fetishist!</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`As a humiliation fetishist, ${he} 在众人的注视下兴奋起来，害羞地脸红着 ${he} takes a fuck in public.`);
								}
								r.push(`${He} 跟着你回到你的顶层公寓，漏着`);
								if (PC.dick !== 0) {
									r.push(`your cum,`);
								} else {
									r.push(`lube,`);
								}
								r.push(`<span class="hotpink">feeling like a slut.</span>`);
								slave.devotion += 5;
							} else {
								r.push(`${He} takes the fuck obediently, and does ${his} 极力不去理会那些注视的目光。`);
								if (slave.fetishKnown === 0) {
									r.push(`看来 ${he}`);
								} else {
									r.push(`${He}`);
								}
								r.push(`isn't a humiliation fetishist, but ${he} is <span class="hotpink">willing to submit</span> 被当众当作性奴隶使用。`);
								slave.devotion += 4;
							}
						} else {
							if (slave.fetish === "humiliation") {
								if (slave.fetishKnown === 0) {
									r.push(`${His} 挣扎逐渐减弱，因为众人的注视对……产生了极其羞耻的影响 ${him}. ${He} 达到高潮，随后开始哭泣，意识到刚才发生了什么; <span class="green">${he}'s a humiliation fetishist!</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`As a humiliation fetishist, ${he} can't stop ${himself} 因为在公共场合被操而兴奋。`);
								}
								r.push(`As you pull ${him} back towards your penthouse, ${he} leaks`);
								if (PC.dick !== 0) {
									r.push(`your cum`);
								} else {
									r.push(`lube`);
								}
								r.push(`and <span class="hotpink">feels like a slut.</span>`);
								slave.devotion += 4;
							} else {
								r.push(`${He} 不情愿地承受着操弄，一边哭泣一边 ${his} best to ignore the stares.`);
								if (slave.fetishKnown === 0) {
									r.push(`看来 ${he}`);
								} else {
									r.push(`${He}`);
								}
								r.push(`isn't a humiliation fetishist, and is <span class="gold">rapidly learning what it means</span> to be your sex slave.`);
								slave.trust -= 4;
							}
						}
						r.push(VCheck.Simple(slave, 1));
						if (slave.prestige > 0) {
							let some = 'Some';
							if (slave.prestige > 1) {
								some = 'Many';
							}
							if (slave.prestige > 2) {
								some = 'Most';
							}
							if (slave.prestige > 3) {
								some = 'Just about all';
							}
							r.push(`${some} 观看你这出小表演的市民中，有人认出了 ${him}, <span class="reputation inc">为你的声誉和地位增光添彩。</span>`);
							repX(slave.prestige	* 100, "event", slave);
						}

						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.devotion > 20) {
				choice({
					// TODO: tankBorn
					linkName: `Give ${him} a chance to impress`,
					result(slave) {
						const r = [];
						const num = jsRandom(1, 100);
						r.push(`${He} seems reasonably obedient, so you give ${him} a chance to impress. You remain seated and offer ${him} your`);
						if (PC.dick !== 0) {
							r.push(`half-erect cock`);
							if (PC.vagina !== -1) {
								r.push(`and ready pussy`);
							}
						} else {
							r.push(`因想到要驯服一个新婊子而兴奋得湿透的阴户`);
						}
						r.push(r.pop() + ".");
						r.push(`${He} comes over obediently and gets`);
						if (hasBothLegs(slave)) {
							r.push(`on ${his} knees.`);
						} else {
							r.push(`into position.`);
						}
						r.push(`${He} works hard and is clearly doing ${his} 竭尽全力去取悦，所以你让 ${him} finish you with ${his} 嘴。`);
						if (PC.dick !== 0) {
							if (num <= 20) {
								r.push(`${He}`);
								if (canSee(slave)) {
									r.push(`looks up at`);
								} else {
									r.push(`angles ${his} head towards`);
								}
								r.push(`you as ${he} swallows`);
							} else if (num <= 40) {
								r.push(`${He} 甚至不用吩咐就咽下你的精液`);
							} else if (num <= 60) {
								r.push(`${He} 慵懒地笑着，你的精液缓缓从 ${his} mouth and down ${his} chin`);
							} else if (num <= 80) {
								r.push(`${He} 竭力含住你的精液，结果弄得满处都是 ${his} face as a result`);
							} else {
								r.push(`${He} struggles to contain your seed with ${his} 嘴里，结果溅得满地都是`);
							}
						} else {
							r.push(`${He} worked ${his} tongue hard and did ${his} best`);
						}
						r.push(r.pop() + ".");
						r.push(`这天余下的时间你都在陪伴 ${him}`);
						if (hasAnyLegs(slave)) {
							r.push(`kneeling`);
						} else {
							r.push(`resting`);
						}
						r.push(`在椅子旁的垫子上。 ${He} 学会了服从，但也明白了你是 <span class="mediumaquamarine">fair</span> and <span class="hotpink">reasonable.</span>`);
						slave.devotion += 4;
						slave.trust += 4;
						actX(slave, "oral");
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.bellyPreg >= 5000) {
					choice({
						// TODO: tankBorn
						linkName: `Make sure ${he} 知道孕妇仍能享受性爱`,
						result(slave) {
							const r = [];
							r.push(`You introduce ${him} to obedience and proper manners regarding ${his} ${getWrittenTitle(slave)} before sending ${him} off for a physical. That night, ${he}'s 回到你的房间，发现你正躺在床上用平板电脑处理事务。 ${He} 面露疑虑，但在你的指示下还是服从了 ${him} to get into bed${PC.dick === 0 ? `, 即使 ${he} 发现你穿着 strapon` : ``}. 你关掉灯，从背后搂住 ${him} from behind, kissing ${his} neck and ears, cupping ${his} 肿胀的乳房，双手滑过 ${his} pregnant belly with its taut ${slave.skin} 皮肤。 ${He}'起初有些尴尬，但${his}的身体对这份温柔作出了回应。不久${he}'s humping ${his} pussy back and forth against`);
							if (PC.dick !== 0) {
								r.push(`你的阴茎。`);
							} else {
								r.push(`the strap-on.`);
							}
							r.push(`You begin to gently work`);
							if (PC.dick !== 0) {
								r.push(`your dickhead`);
							} else {
								r.push(`its tip`);
							}
							r.push(`up ${his} used pussy. ${He}'对${himself}不太确定，但你让${him}保持放松。经过几分钟温柔的温存后，${he}'……在你怀里只剩下一滩满足的软泥。 ${He} believes that ${he} can <span class="mediumaquamarine">trust</span> you won't harm ${him} or ${his} ${(slave.pregType === 1) ? `child` : `children`}.`);

							slave.trust += 5;
							r.push(VCheck.Vaginal(slave, 1));
							if (slave.fetish === Fetish.NONE && jsRandom(1, 100) > 60) {
								slave.fetish = "pregnancy";
								slave.fetishStrength = 10;
							}
							return r.join(" ");
						},

					});
					lineBreak();
				}

				if (slave.boobs > 300 && slave.lactation > 0) {
					choice({
						linkName: `Milk ${him}`,
						result(slave) {
							const r = [];
							r.push(`你`);
							if (tankBorn) {
								r.push(`pull the curious ${desc}`);
							} else {
								if (slave.devotion > 20 || slave.trust < -20) {
									r.push(`instruct the obedient ${desc}`);
								} else {
									r.push(`force the reluctant ${desc}`);
								}
								r.push(`to sit`);
							}
							r.push(`放在你面前的办公桌上，并呈出 ${his} chest. After a quick look, you extend an idle hand and begin to fondle ${his}`);
							if (slave.boobs > 2000) {
								r.push(`massive milky tits,`);
							} else if (slave.boobs > 400) {
								r.push(`healthy milky breasts,`);
							} else {
								r.push(`cute little milky boobs,`);
							}
							r.push(`continuing your work with your other hand. You quickly focus your fiddling on ${his} ${slave.nipples} nipples, the stimulation`);
							if (slave.nipples === "fuckable") {
								if (slave.devotion > 20) {
									r.push(`让它们在你的手指间迅速充血膨胀。`);
								} else {
									r.push(`缓慢地让它们在你的手指周围胀大，尽管 ${his} 感受。`);
								}
							} else {
								r.push(`bringing them`);
								if (slave.devotion > 20) {
									r.push(`quickly erect.`);
								} else {
									r.push(`slowly erect despite ${his} 感受。`);
								}
							}
							r.push(`当你对那两个隆起的状态感到满意后，你转而拉扯并挤压 ${his} breasts in a much different way, expertly putting pressure as to draw out the cream held within those swollen bags. You take your time to work as much out as you can, both for your own enjoyment and to judge your slave's character better.`);
							if (slave.devotion > 20) {
								r.push(`${He} <span class="hotpink">easily accepts</span> 你的命令和指示，足够忠诚，不会大惊小怪，尤其是对于这样简单的事情。`);
								slave.devotion += 4;
							} else {
								r.push(`${He} 预料着更糟糕的事情会立刻发生，当 ${he} realizes that ${he}'s 不过是你的桌面解压玩具，至少目前如此。 ${He} 体验着乳头刺激的寻常效果，但似乎 <span class="trust dec">somewhat frightened</span> 被如此彻底地非人化。`);
								slave.trust -= 4;
							}
							return r.join(" ");
						}
					});
					lineBreak();
				}


				choice({
					linkName: `Tease ${his} nipples`,
					result(slave) {
						const r = [];
						r.push(`你`);
						if (tankBorn) {
							r.push(`pull the curious ${desc}`);
						} else {
							if (slave.devotion > 20 || slave.trust < -20) {
								r.push(`instruct the obedient ${desc}`);
							} else {
								r.push(`force the reluctant ${desc}`);
							}
							r.push(`to lie`);
						}
						r.push(`atop your desk in front of you and go back to business. After a few minutes, you extend an idle hand and begin to fondle ${his}`);
						if (slave.boobs > 2000) {
							r.push(`massive tits,`);
						} else if (slave.boobs > 400) {
							r.push(`healthy breasts,`);
						} else {
							r.push(`cute little boobs,`);
						}
						r.push(`continuing your work with your other hand. You quickly focus your fiddling on ${his} ${slave.nipples} nipples, the stimulation`);
						if (slave.nipples === "fuckable") {
							if (slave.devotion > 20) {
								r.push(`使它们在你的手指周围迅速充血涨大。`);
							} else {
								r.push(`缓慢地让它们在你的手指周围胀大，尽管 ${his} 感受。`);
							}
						} else {
							r.push(`bringing them`);
							if (slave.devotion > 20) {
								r.push(`quickly erect.`);
							} else {
								r.push(`slowly erect despite ${his} 感受。`);
							}
						}
						if (tankBorn) {
							r.push(`${He} 接受你的抚摸，甚至因此兴奋起来，不过她可能并不是乳房恋物者 ${he} <span class="hotpink">certainly enjoys the attention.</span> By the feel of ${his} nipples between your fingers, ${he} 当然也有可能逐渐变成那样。`);
							const canLactate = slave.energy > 40; // TODO: this works because energy is only set by the reproductive upgrade. Maybe better to test something else?
							if (canLactate && slave.boobs > 400) {
								r.push(`一声响亮的呻吟和手中明显的湿润感很快将你的注意力吸引到 ${him}. 看来 <span class="green">${he} is lactating!</span>`);
								slave.lactation = 1;
								slave.lactationDuration = 2;
							}
							slave.devotion += 4;
							if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
								slave.fetish = "boobs";
								slave.fetishStrength = 20;
							}
						} else if (slave.devotion > 20) {
							if (slave.fetish === "boobs") {
								if (slave.fetishKnown === 0) {
									r.push(`The slave quickly becomes aroused. Before long, an orgasm convulses ${his} 整个身体，让你手下的女性肉体愉悦地颤动着。 <span class="green"> ${He}'s a breast fetishist!</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`${His} 对胸部的迷恋让这种挑逗对 ${him}, almost as good as a handjob. Before long, an orgasm convulses ${his} 整个身体，让你手下的女性肉体愉悦地颤动着。`);
								}
								r.push(`当你告诉 ${him} to go, ${he} 小心地从你的桌子上滚下来，以这样的方式让 <span class="hotpink">${his} nipples graze your cheek.</span>`);
								slave.devotion += 5;
							} else {
								r.push(`${He} 接受被当作桌面减压玩具来对待。 ${He}'的不是乳房癖好者，但${he}'s <span class="hotpink">willing to be used</span> as a sex object.`);
								slave.devotion += 4;
							}
						} else {
							if (slave.fetish === "boobs") {
								if (slave.fetishKnown === 0) {
									r.push(`The slave slowly becomes aroused despite ${his} reluctance. Soon, ${he} can no longer hide ${his} 情欲高涨，开始喘息，毫不掩饰地享受着这种快感。 <span class="green">${He}'s a breast fetishist!</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`The slave slowly becomes aroused despite ${his} reluctance. As a breast fetishist, playing with ${his} 乳头是克服 ${his} 对沦为性对象的轻微抗拒的绝佳方法。`);
								}
								r.push(`当你告诉 ${him} to go, ${he} gets off your desk gingerly, since ${he}'s almost painfully aroused. <span class="hotpink">${He} feels like quite a slut</span> 因为一点乳头挑逗就这么渴望被操。`);
								slave.devotion += 4;
							} else {
								r.push(`${He} 预料着更糟糕的事情会立刻发生，当 ${he} realizes that ${he}'s 不过是你的桌面解压玩具，至少目前如此。 ${He} 体验着乳头刺激的寻常效果，但似乎 <span class="gold">somewhat frightened</span> 被如此彻底地非人化。`);
								slave.devotion -= 4;
							}
						}

						return r.join(" ");
					},

				});
				lineBreak();
				if (tankBorn) {
					choice({
						linkName: `Give ${him} a cum shower`,
						result(slave) {
							// Written for tankBorn
							const r = [];
							r.push(`You seat the curious ${SlaveTitle(slave)} in the center of your office and order every slave available capable of getting hard to report to your office. Once everyone is assembled and erect, you order them to encircle the aroused ${girl} and shower ${him} in cum. As they begin${canAchieveErection(slave) ? ` (with ${slave.slaveName} stroking ${his} own erection too)` : ``},`);
							if (PC.dick !== 0 && PC.vagina !== -1) {
								r.push(`你开始用手指爱抚自己，同时和你的奴隶们一起手淫。`);
							} else if (PC.dick !== 0) {
								r.push(`你也加入了围圈手淫。`);
							} else {
								r.push(`你靠坐着，一边用手指爱抚自己一边观看这场表演。`);
							}
							r.push(`当第一股精液划过 ${his} face, ${he} 惊讶地倒吸一口气，让另一股精液有机会射入 ${his} gaping mouth. ${He} gags before licking ${his} lips and opening wide for the next load. After everyone has finished, ${slave.slaveName} is coated, head to`);
							if (!hasAnyLegs(slave)) {
								r.push(`hip,`);
							} else {
								r.push(`toe,`);
							}
							r.push(`in cum and <span class="hotpink">为成为众人瞩目的焦点而兴奋不已。</span> 不过 ${he} may not be a cumslut now, ${he} 确实有潜力成为其中之一。`);
							slave.devotion += 4;
							if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
								slave.fetish = "cumslut";
								slave.fetishStrength = 20;
							}
							return r.join(" ");
						},
					});
					lineBreak();

					choice({
						// Written for tankBorn
						linkName: `Bring in another slave and let ${him} have fun`,
						result(slave) {
							const r = [];
							const {
								hisU, himU, girlU
							} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
							r.push(`你叫来下一个路过的奴隶，将其绑住 ${hisU} hands and feet and present ${himU} to the curious new ${SlaveTitle(slave)}. You gesture towards the bound ${girlU}, signifying permission to do whatever ${he} pleases. Eagerly, ${slave.slaveName} begins exploring every`);
							if (V.showInches === 2) {
								r.push(`inch`);
							} else {
								r.push(`centimeter`);
							}
							r.push(`of ${hisU} body, paying close attention to ${hisU} nipples and ${hisU} holes, while you return to your work. It doesn't take long for you to be disrupted by a loud`);
							if (random(1, 100) > 50) {
								r.push(`moan emanating from the bound ${girlU}. Looking up, you see ${slave.slaveName}`);
								if (canPenetrate(slave)) {
									r.push(`fucking ${himU} hard and deep,`);
								} else {
									r.push(`licking ${hisU} cunt,`);
								}
								r.push(`精准地击中所有敏感之处，让那无助的 ${girlU} squirm with pleasure. Any plea for mercy results in a renewed effort to push the ${girlU} over the edge. ${slave.slaveName} is certainly <span class="hotpink">enjoying ${his} treat,</span> 而且看样子，说不定会成长为一个支配者！`);
								if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
									slave.fetish = "dom";
									slave.fetishStrength = 20;
								}
								seX(slave, canPenetrate(slave) ? "penetrative" : "oral", "slaves");
							} else {
								r.push(`scream of pain from the bound ${girlU}. Looking up, you see ${slave.slaveName}`);
								if (canPenetrateThroat(slave)) {
									r.push(`force ${his} cock deep down ${his} toy's throat`);
								} else if (canPenetrate(slave)) {
									r.push(`force ${his} cock into ${his} toy's mouth`);
								} else {
									r.push(`ram ${his} arm deep into ${his} toy's cunt`);
								}
								r.push(`causing the hapless ${girlU} to writhe in discomfort. Any plea for mercy results in even more intense torment. ${slave.slaveName} is certainly <span class="hotpink">enjoying ${his} treat,</span> 而且看样子，可能正在发展成一个施虐狂！`);
								if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
									slave.fetish = "sadist";
									slave.fetishStrength = 20;
								}
								if (canPenetrate(slave)) {
									seX(slave, "penetrative", "slaves");
								}
							}
							slave.devotion += 4;
							return r.join(" ");
						},
					});
					lineBreak();
				}
				if (PC.vagina !== -1 && slave.dick > 0 && canAchieveErection(slave)) {
					choice({
						get linkName() {
							return (tankBorn) ? `Dominate ${his} penis` : `Dominate ${his} penis and demonstrate ${his} place`;
						},
						result(slave) {
							const el = new DocumentFragment();
							let r = [];
							r.push(`As you inspect ${him}, you take note of ${his} fully`);
							if (slave.dick === 1) {
								r.push(`functional tiny dick.`);
							} else if (slave.dick === 2) {
								r.push(`functional cute dick.`);
							} else if (slave.dick === 3) {
								r.push(`functional dick.`);
							} else if (slave.dick === 4) {
								r.push(`functional big dick.`);
							} else if (slave.dick === 5) {
								r.push(`functional impressive dick.`);
							} else if (slave.dick === 6) {
								r.push(`functional huge dick.`);
							} else {
								r.push(`functional.`); // Old SC code only went to 6. I'm adding this to fix the period, but this needs writing assuming we can go beyond 6.
							}
							if (tankBorn) {
								r.push(`你温柔地开始抚摸 ${his} 的阴茎，对 ${his} 面上逐渐浮现的困惑和欲望露出微笑。`);
							} else {
								r.push(`你粗暴地将${him}推向墙边，开始抚摸${his}的 penis，看着${his}脸上逐渐浮现的恐慌表情，露出微笑。`);
							}
							if (slave.dick === 1) {
								r.push(`你嘲笑 ${him}，因为 ${his} 的小阴茎几乎填不满你的手掌。`);
							} else if (slave.dick === 2) {
								r.push(`你嘲笑${him}，看着${his}的小阴茎填满你的手掌。`);
							} else if (slave.dick === 3) {
								r.push(`你点头看着${him}，当${his}的阴茎填满你的手时。`);
							} else if (slave.dick === 4) {
								r.push(`你对${him}露出微笑，看着${his}的大阴茎填满你的手掌。`);
							} else if (slave.dick === 5) {
								r.push(`你对${him}咧嘴大笑，眼中带着危险的神色，同时把另一只手伸向${his}那令人印象深刻的鸡巴。`);
							} else if (slave.dick === 6) {
								r.push(`你带着施虐的笑意看着${him}，${his}硕大的阴茎填满了你的双手。`);
							}

							r.push(`当${he}开始因欲望而呻吟时，你紧紧抓住并迫使${him}倒在地上。你跨坐在${him}身上，将自己滴着水的阴部压在${his}的脸上${PC.dick !== 0 ? `, 你勃起的阴茎抵在 ${his} forehead` : ``}。当${he}急切地开始舔弄你时，你继续撸动玩具的肉棒。随着${his}阴茎开始抽动，预示着${his}即将到来的高潮，`);
							if (tankBorn && (overpowerCheck(slave, V.PC) < random(1, 100)) && slave.energy > 40) {
								r.push(`${he}把你推到背上，深深地插入你${PC.vagina === 0 ? `, painfully <span class="virginity loss">piercing your maidenhead</span> in the process` : ``}. Before you can kick ${him} off, ${he} thrusts twice and unloads ${his} 积压已久的高潮深深涌入你的阴道。 ${He} 带着灿烂的笑容抽了出来 ${his} face and a <span class="hotpink">deep love</span> for ${his} mate. You glower at ${him} 当精液从你被撑开的阴户中积聚; ${he} might not be a dom now, but ${he} may certainly become one.`);
								slave.devotion += 5;
								if (V.PC.vagina === 0) {
									V.PC.vagina = 1;
								}
								seX(slave, "penetrative", V.PC, "vaginal");
								V.rapedThisWeek = (V.rapedThisWeek || 0) + 1;
								if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
									slave.fetish = "dom";
									slave.fetishStrength = 20;
								}
								if (tryKnockMeUp(V.PC, 100, 0, slave)) {
									r.push(`你揉着肚子呻吟。你当时处于易孕期，现在很可能<span class="lime">已经相当有孕了。</span>`);
								}
								App.Events.addNode(el, r);
								r = [];
								const result2 = document.createElement("p");
								result2.id = "result2";
								el.append(result2);
								App.UI.DOM.appendNewElement(
									"div",
									result2,
									App.UI.DOM.link(
										`暂时算了`,
										() => {
											const r = [];
											r.push(`你心里想，最好还是直接把 ${him} on ${his} way for now. You quietly order ${slave.slaveName} 来到顶层公寓，而你则去洗漱 ${his} seed. You can't reasonably expect ${him} 以了解这一切的完整影响 ${he} did; ${he} can't exactly be considered an adult${(slave.physicalAge < 18) ? `, by any means` : ``}。确实，${girl}对你情绪的突然变化主要是感到困惑，但似乎相当确定这与<span class="orangered">${he}无关。</span>`);
											slave.trust += 20;
											jQuery("#result2").empty().append(r.join(" "));
										}
									)
								);

								App.UI.DOM.appendNewElement(
									"div",
									result2,
									App.UI.DOM.link(
										`教${him}明白${he}做错了什么`,
										() => {
											const r = [];
											r.push(`${His}的语言能力可能尚未发展，但坦克在抚养${him}时，将某些短语植入了${him}的脑海中。利用这些命令，你责备${him}的${his}无礼行为，并告诉${him}，只有你才能决定是否允许${he}这么做。${He} <span class="mediumorchid">垂下${his}的头，感到失望</span>，但理解了你的命令。${He}不知道为什么${he}被你的话所驱使，但内心深处${he} <span class="gold">害怕这意味着什么。</span>`);
											slave.devotion -= 5;
											slave.trust -= 5;
											jQuery("#result2").empty().append(r.join(" "));
										}
									)
								);

								App.UI.DOM.appendNewElement(
									"div",
									result2,
									App.UI.DOM.link(
										`Punish ${his} nuts`,
										() => {
											const r = [];
											r.push(`调整好自己，你狠狠地踢向${his}下垂的睾丸。${He}倒在地上<span class="mediumorchid">哭喊着背叛</span>，并<span class="gold">拼命试图保护${himself}免受你的伤害。</span>`);
											slave.devotion -= 25;
											slave.trust -= 50;
											jQuery("#result2").empty().append(r.join(" "));
										}
									)
								);

								App.UI.DOM.appendNewElement(
									"div",
									result2,
									App.UI.DOM.link(
										`用贞洁带惩罚${him}`,
										() => {
											const r = [];
											r.push(`你稳住身形，走到书桌前，拿出一个贞操笼。你把好奇的${girl}叫过来，挑逗${his}的生殖器，直到${he}放下${his}的戒心，把${his}的阴茎锁进装置里。${He} <span class="mediumorchid">因${his}的阴茎被紧紧箍住而不满地嚎叫</span>，而当${he}发现${he}无法将它取下时，<span class="gold">开始惊慌</span>。你打发${him}离开，去认清${his}的本分。`);
											slave.devotion -= 15;
											slave.trust -= 5;
											slave.chastityPenis = 1;
											App.Events.refreshEventArt(slave);
											jQuery("#result2").empty().append(r.join(" "));
										}
									)
								);

								if (V.seeExtreme === 1) {
									App.UI.DOM.appendNewElement(
										"div",
										result2,
										App.UI.DOM.link(
											`将${him}阉割作为惩罚`,
											() => {
												const r = [];
												r.push(`整理好自己，你抓住那个洋洋自得的奴隶，拖着${him}来到自动手术室，用${him}的双腿张开，将${his}绑在手术台上。${He}不明白发生了什么，但对穿过${his}麻木身体的快感咯咯笑起来。${He}因为<span class="health dec">surgical recovery</span>而昏昏欲睡，以至于很久之后${him}才意识到发生了什么。当${he}意识到时，${his}可怜的头脑几乎无法处理<span class="gold">horror</span>所发生的事情。${He}在接下来的一周里昏昏沉沉地寻找${his}的睾丸去了。`);
												if (FutureSocieties.isActive('FSGenderRadicalist')) {
													r.push(`社会<span class="green">赞成</span>你迅速阉割${him}；这推动了所有社会下层者都可以被变成女性的观念。`);
													FutureSocieties.Change("Gender Radicalist", 2);
												}
												if (FutureSocieties.isActive('FSRestart') && slave.pubertyXY === 1) {
													r.push(`社会<span class="green">赞同</span>你及时阉割${him}；这推动了只有精英才应繁衍后代的观念。`);
													FutureSocieties.Change("Eugenics", 2);
												}
												slave.devotion -= 25;
												slave.trust -= 50;
												slave.balls = 0;
												App.Events.refreshEventArt(slave);
												jQuery("#result2").empty().append(r.join(" "));
											}
										)
									);
								}
							} else {
								r.push(`你迅速绑住${his}阴茎的根部，阻止${his}释放。你将阴户磨蹭在${his}脸上，告诉${him}，这里将是你达到高潮的地方，而不是${him}。只有在你通过将${his}的脸浸入你的精液来完成新奴隶的仪式后，你才释放${his}的阴茎，并后退以避免即将到来的喷射。几下之后，你的手上就涂满了${his}的精液。你转身，命令疲惫的${girl}清理掉${his}的精液`);
								if (PC.dick !== 0) {
									r.push(`最后再对付 ${his} 抽动的阴茎`);
								}
								r.push(`${he} <span class="hotpink">温顺地顺从着，</span> 知道你如今是<span class="gold">主导的力量</span>在${his}生活中。`);
								slave.devotion += 5;
								slave.trust -= 3;
								App.Events.addNode(el, r);
							}
							return el;
						}
					});
				}

				if (PC.belly >= 3000 && hasAnyArms(slave)) {
					choice({
						// TODO: tankBorn
						get linkName() {
							return (tankBorn) ? `允许 ${him} 探索你的孕期` : `让${him}崇拜你的孕肚`;
						},
						result(slave) {
							const r = [];
							if (tankBorn) {
								r.push(`你向好奇的${girl}示意自己沉甸甸的孕肚，而当${he}靠近时，将它挺出`);
							} else {
								r.push(`你咄咄逼人地靠近${slave.slaveName}，强行将自己的孕身`);
							}
							r.push(`into ${his}`);
							if (slave.height > 175) {
								r.push(`stomach`);
							} else if (slave.height < 155) {
								r.push(`face`);
							} else {
								r.push(`chest`);
							}
							r.push(`直到${he}别无选择，只能`);
							if (tankBorn) {
								if (!hasBothArms(slave)) {
									r.push(`embrace`);
								} else {
									r.push(`将${his}的手臂环抱`);
								}
								r.push(`it. ${He} happily`);
								if (!hasBothArms(slave)) {
									r.push(`feels up`);
								} else {
									r.push(`用${his}的手抚过`);
								}
								r.push(`你的肚子，因愉悦而发出咕噜声，感受着紧绷和温暖。${He}第一次感受到${he}从你体内踢出时，惊呼着跳了回去，但<span class="hotpink">愉快地咯咯笑着</span>，帮你${him}重新调整位置。`);
								if (!hasBothLegs(slave)) {
									r.push(`起来。`);
								} else {
									r.push(`to ${his} 脚。`);
								}
								r.push(`${He}花很多时间把你的肚子和${his}自己的肚子作比较；${he}也许不是怀孕恋物癖者，但${he}很可能会变成其中一个。`);
								slave.devotion += 5;
								if (random(1, 100) > 40 && slave.fetish === Fetish.NONE) {
									slave.fetish = "pregnancy";
									slave.fetishStrength = 20;
								}
							} else {
								r.push(`被推倒在地。你站在${him}上方，俯视${him}，而${he}从你圆鼓鼓的腹部旁探出头来，你命令${him}崇拜你的孕肚。`);
								if (slave.fetish === "pregnancy") {
									r.push(`${He}急切地顺从着。${He}开始吸吮你突出的肚脐，然后用${his}舌头滑过你怀孕后紧绷而光滑的腹部。一旦${he}完成了对你的肚子的亲吻，${he}便将${himself}放在下面，开始处理你渴望的阴道。不久之后，${his}过于热情的努力让你因愉悦而颤抖，唤醒了你的${(PC.pregType === 1) ? `child` : `children`}. 一旦${he}让你达到高潮，${he}便又揉起你的肚子，安抚你躁动的${(PC.pregType === 1) ? `child` : `children`}而<span class="hotpink">则巩固${his}在你身下的位置</span>。`);
									slave.devotion += 15;
								} else {
									r.push(`${He} 在你胸口和脸上来回张望，不知所措。失去耐心后，你将一支乳霜管扔向 ${his}。${him} 战战兢兢地将乳霜涂抹在你被拉伸的皮肤上，漏掉了一些地方，这让你非常满意。出于理性，你强迫 ${He} 躺在 ${him} 背上，转身将你渴望的阴蒂直接压在 ${his} 的脸上。${his} 在你体重下挣扎着呼吸，开始绝望地舔舐你。在引导 ${he} 像 ${him} 一样按摩你的腹部后，你很快在 ${he} 的脸上高潮，然后轻轻从咳嗽的 ${his} 身上抬起。${girl} 现在 ${He} 理解了 <span class="hotpink"> 在生活中 ${his} 的位置 </span>，并且 <span class="gold"> 对于如果 </span> 想要生存，${he} 必须做些什么感到 ${he} 恐惧。`);
									slave.devotion += 5;
									slave.trust -= 5;
								}
							}

							return r.join(" ");
						},

					});
					if (PC.preg >= 28) {
						if (PC.pregMood === 2 && PC.vagina > 0 && canPenetrate(slave)) {
							choice({
								// TODO: tankBorn
								get linkName() {
									return (tankBorn) ? `教${him}如何满足怀孕的${womanP}` : `${He} 有阴茎，而你需要它`;
								},
								result(slave) {
									const r = [];
									if (tankBorn) {
										r.push(`你向好奇的${girl}示意自己沉甸甸的孕肚，而当${he}靠近时，将它挺出`);
									} else {
										r.push(`你咄咄逼人地接近 ${slave.slaveName}，强行让你怀孕`);
									}
									r.push(`directly into ${his}`);
									if (slave.height > 175) {
										r.push(`stomach`);
									} else if (slave.height < 155) {
										r.push(`face`);
									} else {
										r.push(`chest`);
									}
									if (tankBorn) {
										if (PC.pregMood === 2) {
											r.push(`把${him}打倒在地。`);
											if (canPenetrate(slave)) {
												r.push(`只需一次简单的抚摸，${him} 就会变得坚硬，因此你迅速骑上并开始骑乘 ${him}。${He} <span class="hotpink"> 快乐地 </span> 跑动着，${his} 的手在你腹部下方游走，而 ${he} 逐渐进入推挤你的节奏。在一段令人不满的短暂时间后，${he} 在你体内高潮。`);
											} else {
												r.push(`你迅速骑上 ${his} 的脸，强迫 ${him} 吃你。${He} <span class="hotpink"> 快乐地 </span> 跑动着，${his} 的手在你腹部下方游走，而 ${he} 逐渐进入穿透你的节奏。没过多久，可怜的 ${girl} 就喘不过气来并开始恐慌。`);
											}
											r.push(`叹了一口气，你将用过的${girl}扶正，让${he}抚摸你的肚子，希望能恢复足够的力气再来一次。${He}花了很多时间将你的肚子与${his}自己的肚子做比较，${he}可能并不是怀孕的癖好者，但看起来${he}可能会变成一个。`);
											slave.devotion += 5;
											if (canPenetrate(slave)) {
												actX(slave, "penetrative", 1);
											} else {
												actX(slave, "oral", 1);
											}
											if (random(1, 100) > 40 && slave.fetish === Fetish.NONE) {
												slave.fetish = "pregnancy";
												slave.fetishStrength = 20;
											}
										} else if (tankBorn && PC.pregMood === 1) {
											r.push(`直到${he}别无选择，只好用${his}的手臂环住它。${He}高兴地用${his}的手抚过你的肚子，因那紧绷与温暖而愉悦地轻声赞叹。当${he}第一次被来自你体内的踢动碰到时，${He}倒吸一口气向后跳开，但当你扶${him}重新用${his}的双脚站稳、将${him}拉进怀里并引${him}到沙发边时，<span class="hotpink">愉快地咯咯笑了起来</span>。你捏了捏自己的一只乳头，促使乳汁流出，并引诱`);
											if (slave.mother === SID.PC) {
												r.push(`你的${daughter}从${his}母亲身上吮乳。`);
											} else {
												r.push(`从你疼痛的乳房中吮吸的 ${girl}。`);
											}
											r.push(`${He} 急切地顺从，在你抚摸 ${his} 的头时大口吞咽。`);
											if (canPenetrate(slave)) {
												r.push(`不久，你感到有硬物顶着你的腿; it seems someone is getting turned on by all this. As you shift ${him} 另一侧乳房时，你伸手向下开始抚摸 ${his} erection. You can feel ${his} gulps become erratic as ${his} 阴茎在你手中开始搏动。 ${He} moans lewdly as ${he} 射了出来，但过程中确保不漏掉你的每一滴乳汁。`);
											}
											r.push(`一旦${he}吸干了你的乳汁，你就<span class="mediumaquamarine">依偎在${him}</span>身边，让${him}抚摸你的身体。${He}花了很多时间将你的肚子与${his}自己的肚子做比较，${he}可能并不是怀孕的癖好者，但看起来${he}可能会变成一个。`);
											slave.devotion += 15;
											slave.trust += 15;
											if (random(1, 100) > 40 && slave.fetish === Fetish.NONE) {
												slave.fetish = "pregnancy";
												slave.fetishStrength = 20;
											}
										}
									} else {
										r.push(`直到${he}别无选择，只能被推倒在地。你迅速跨坐在${his}的脸上，将自己渗出液体的阴道强行覆盖在${his}的嘴上，同时急切地抚摸着${his}的阴茎，直到它完全勃起。`);
										if (slave.fetish === "pregnancy") {
											r.push(`${He} 沮丧地发出一声叹息，因为你的怀孕的阴道离开了 ${his} 的触及范围，不过 ${his} 的不满很快就被你贪婪地将 ${his} 整个阴茎塞入你疼痛的阴道所取代。你无情地骑在 ${him} 身上，经常用你沉重的腹部拍打 ${him}。${He} 痛快地享受着每一刻，尤其是当 ${he} 感受到你的身体因 ${he} 放出 ${his} 的精液深入你体内而紧绷时。大多数奴隶都会恳求怜悯，但 ${he} <span class="hotpink"> 欣然服从 </span>，当你调整好自己开始第二轮时。你不知道自己是怎么了，但当你醒来时，你发现 ${he} 正在你的怀孕的身躯下安详地休息着。`);
											if (slave.fetishKnown === 0) {
												r.push(`看来${he}喜欢<span class="green">成为怀孕的${womanP}的玩物。</span>`);
												slave.fetishKnown = 1;
											} else {
												r.push(`你知道${he}有怀孕癖，而${his}脸上的表情证实了这一点。`);
											}
											r.push(`体内的一脚把你从思绪中惊醒；看来你的`);
											if (PC.pregType > 1) {
												r.push(`children agree`);
											} else {
												r.push(`child agrees`);
											}
											r.push(`你以后还得再骑一次。`);
											slave.devotion += 15;
										} else {
											r.push(`${He} coughs as your pregnant pussy vacates ${his} face, though ${his} 解脱只是短暂的，因为你贪婪地将自己猛地坐落到 ${his} waiting dick. You ride ${him} mercilessly, frequently smacking ${him} with your heavy belly. ${He} hates every minute of it, choosing to alternate between begging you to stop and just openly weeping. You cum hard as you watch the look on ${his} face as ${he} 不情愿地射入你的体内深处。 ${He} 在你继续强奸时发出抗议的喊叫 ${him}, but you don't care. All that matters is your satisfaction. This continues until you pass out from orgasmic exhaustion with ${him} still inside you. You are eventually awoken by ${his} 从你沉重的孕体下拼命挣扎着想要逃出; ${he} quickly regrets ${his} choices as you remount ${him} for one last go. ${He} now <span class="hotpink">better understands ${his} place as a toy</span> and is <span class="gold">terrified</span> of your insatiable lust.`);
											slave.devotion += 5;
											slave.trust -= 15;
										}
										actX(slave, "penetrative", 5);
										actX(slave, "oral");
									}
									return r.join(" ");
								},

							});
						} else if (PC.pregMood === 1 && PC.lactation > 0) {
							choice({
								// TODO: tankBorn
								get linkName() {
									return (tankBorn) ? `Nurse ${him}` : `带${him}到你的乳房`;
								},
								result(slave) {
									const r = [];
									if (tankBorn) {
										r.push(`你向好奇的${girl}招手，示意其靠近你沉重的孕腹；当${he}走近时，你直接把肚子顶向${his}。`);
										if (slave.height > 175) {
											r.push(`stomach`);
										} else if (slave.height < 155) {
											r.push(`face`);
										} else {
											r.push(`chest`);
										}
										r.push(`直到${he}别无选择，只好用${his}的手臂环住它。${He}高兴地用${his}的手抚过你的肚子，因那紧绷与温暖而愉悦地轻声赞叹。当${he}第一次被来自你体内的踢动碰到时，${He}倒吸一口气向后跳开，但当你扶${him}重新用${his}的双脚站稳、将${him}拉进怀里并引${him}到沙发边时，<span class="hotpink">愉快地咯咯笑了起来</span>。你捏了捏自己的一只乳头，促使乳汁流出，并引诱`);
										if (slave.mother === SID.PC) {
											r.push(`你的${daughter}从${his}母亲身上吮乳。`);
										} else {
											r.push(`从你疼痛的乳房中吮吸的 ${girl}。`);
										}
										r.push(`${He} 急切地顺从，在你抚摸 ${his} 的头时大口吞咽。`);
										if (canPenetrate(slave)) {
											r.push(`不久，你感到有硬物顶着你的腿; it seems someone is getting turned on by all this. As you shift ${him} 另一侧乳房时，你伸手向下开始抚摸 ${his} erection. You can feel ${his} gulps become erratic as ${his} 阴茎在你手中开始搏动。 ${He} moans lewdly as ${he} 射了出来，但过程中确保不漏掉你的每一滴乳汁。`);
										}
										r.push(`一旦${he}吸干了你的乳汁，你就<span class="mediumaquamarine">依偎在${him}</span>身边，让${him}抚摸你的身体。${He}花了很多时间将你的肚子与${his}自己的肚子做比较，${he}可能并不是怀孕的癖好者，但看起来${he}可能会变成一个。`);
										slave.devotion += 15;
										slave.trust += 15;
										if (random(1, 100) > 40 && slave.fetish === Fetish.NONE) {
											slave.fetish = "pregnancy";
											slave.fetishStrength = 20;
										}
									} else {
										r.push(`你平静地走向${slave.slaveName}，将${him}拉进一个安抚的怀抱，贴在你的`);
										if (PC.boobs >= 1400) {
											r.push(`enormous,`);
											if (PC.boobsImplant > 0) {
												r.push(`fake,`);
											}
											r.push(`milk-laden breasts.`);
										} else if (PC.boobs >= 1200) {
											r.push(`huge,`);
											if (PC.boobsImplant > 0) {
												r.push(`fake,`);
											}
											r.push(`milk-laden breasts.`);
										} else if (PC.boobs >= 1000) {
											r.push(`large,`);
											if (PC.boobsImplant > 0) {
												r.push(`fake,`);
											}
											r.push(`milk-laden breasts.`);
										} else if (PC.boobs >= 800) {
											r.push(`大而充满乳汁的乳房。`);
										} else if (PC.boobs >= 650) {
											r.push(`milk-laden breasts.`);
										} else if (PC.boobs >= 500) {
											r.push(`小而充满乳汁的乳房。`);
										} else if (PC.boobs >= 300) {
											r.push(`小巧、充满乳汁的乳房。`);
										} else {
											r.push(`milk swollen chest.`);
										}
										r.push(`${He}试图从${his}脸颊下湿润的地方扭动开，但你露出自己的乳头，并小心地将${his}的嘴引导到上面。`);
										if (slave.fetish === "pregnancy") {
											r.push(`慢慢地，${he}开始从你肿胀的乳房吸吮。你温柔地抚摸${his}的头部，试图抑制自己的愉悦——这是徒劳的，因为有一只手悄悄地伸向你的`); // TODO: handness
											if (PC.dick !== 0) {
												r.push(`正在勃起并热情地开始抽动。`);
											} else {
												r.push(`湿润的阴户热情地开始摩擦你的阴蒂。`);
											}
											r.push(`你紧紧地抱住你淫荡的 ${girl}，而 ${he} 用一只手抚摸着你的怀孕的腹部，另一只手则让你达到高潮。不久之后，你发现自己因欲望而扭动着臀部，这是一个信号，让你松开 ${him} 的乳头，这样 ${he} 就可以滑下你怀孕的腹部，完成对你的刺激。高兴地为 ${his} 怀孕的 ${getWrittenTitle(slave)} 服务，${he} 返回你的胸部，高兴地为你缓解因忽视而产生的压力。`);
											if (slave.fetishKnown === 0) {
												r.push(`从刚才那场表演来看，<span class="green">${he}很享受与怀孕的${womanP}在一起。</span>`);
												slave.fetishKnown = 1;
											} else {
												r.push(`你知道${he}有怀孕癖，而${his}渴望服侍怀孕的${womanP}，这证明了这一点。`);
											}
											r.push(`腹中的一记踢动将你从思绪中惊醒；当你伸手安抚你的${PC.pregType === 1 ? `child` : `children`}，你发现你的新奴隶 <span class="mediumaquamarine">已经对他们宠爱有加。</span> ${He}已经开始<span class="hotpink">理解${his}的地位。</span>`);
											slave.devotion += 15;
											slave.trust += 15;
										} else if (slave.fetish === "boobs") {
											r.push(`急切地，${he} 开始吮吸你肿胀的乳房。你轻柔地抚摸着 ${his} 的头，试图抑制自己的愉悦——但这是一次徒劳的努力，因为有一只手悄悄地伸向了你被忽视的乳房。${He} 轻柔地按摩它，小心不要过度刺激你的泌乳，而 ${he} 则贪婪地吸吮着你。${He} 没有浪费时间，立刻换到你的另一侧乳头，将 ${his} 的抚慰转移到刚刚离开的那一侧。当你的储备被耗尽时，你和 ${he} 都感到非常满足。你允许 ${him} 在你的胸部休息一会儿，然后才让 ${him} 离开 ${his}。`);
											if (slave.fetishKnown === 0) {
												r.push(`根据${his}的热情来看，<span class="green">${he}似乎很享受将${his}的嘴靠近一对乳房。</span>`);
												slave.fetishKnown = 1;
											} else {
												r.push(`你知道${he}有乳房癖，而${his}急于减轻一个哺乳中的${womanP}证明了这一点。`);
											}
											r.push(`腹中的一踢将你从思绪中惊醒；你拍了拍自己隆起的腹部，安抚着你的 ${(PC.pregType === 1) ? `child` : `children`}，你会确保给他们留些奶。${He}已经开始<span class="hotpink">理解${his}的地位</span>，甚至<span class="mediumaquamarine">开始对你建立信任</span>。`);
											slave.devotion += 15;
											slave.trust += 15;
										} else {
											r.push(`不情愿地，${he} 开始从你肿胀的乳房中吸吮。你温柔地抚摸 ${his} 的头，试图抑制自己的愉悦，但这是太强烈了。当 ${he} 吸吮得更深时，你开始发出舒缓的呻吟。起初 ${he} 紧张地`);
											if (canHear(slave)) {
												r.push(`the sound,`);
											} else {
												r.push(`你的身体在颤抖，`);
											}
											r.push(`因担心遭到惩罚，但很快意识到你并无<span class="mediumaquamarine">伤害${him}的意图。</span> ${He}允许你像对待${he}一样照顾${him}`);
											if (slave.father === SID.PC || slave.mother === SID.PC) {
												r.push(`a`);
											} else {
												r.push(`your`);
											}
											r.push(`孩子，小心地移动到你的另一只乳房，当第一只乳房的乳汁流干时。当 ${he} 喝奶时， ${he} 开始按摩你紧绷的腰部， ${his} 的触感柔软而温柔。当你们都完成后，你将 ${him}`);
											if (hasBothLegs(slave)) {
												r.push(`to ${his} feet`);
											} else {
												r.push(`成直立姿势`);
											}
											r.push(`and send ${him} on ${his} 方式。 <span class="hotpink">${He} 留下并伸出手扶你站起来。</span> You are surprised by this display; it might be obedience, but ${he} also may view you in your gravid state as someone weak. As ${he} helps you back to your desk, ${he} shoulders all of your weight. It would appear ${he} 目前正把你放在首位。`);
											slave.devotion += 5;
											slave.trust += 5;
										}
									}
									PC.lactationDuration = 2;

									return r.join(" ");
								},

							});
						}
					}
				}

				if (slave.belly + PC.belly <= 2000) {
					// got to be able to get close without bumps getting in the way
					if (PC.boobs >= 800 && ((slave.boobs <= PC.boobs - 200 && slave.boobs >= 300) || tankBorn)) {
						choice({
							// TODO: tankBorn
							get linkName() {
								return (tankBorn) ? `允许 ${him} 探索您丰满的胸部` : `让你丰满的胸部压过${his}那可怜的胸`;
							},
							result(slave) {
								const el = new DocumentFragment();
								let r = [];
								if (tankBorn) {
									r.push(`你向好奇的${girl}招手，让你丰满的胸部靠近，因为你注意到${he}是如何贪婪地`);
									if (canSee(slave)) {
										r.push(`eying`);
									} else {
										r.push(`focusing on`);
									}
									r.push(`他们。${He}急切地将${his}的手放在他们身上，开始挤压和按摩，很快便兴奋起来${himself}。${He}则密切注意着你的乳头，`);
									if (PC.lactation > 0) {
										r.push(`当乳汁开始从里面流出时，开心地尖叫起来。`);
										PC.lactationDuration = 2;
									} else {
										r.push(`当${he}发现里面没有奶时，不满地嘟囔。`);
									}
									if (tankBorn && (overpowerCheck(slave, V.PC) < random(1, 100)) && slave.muscles > 30 && slave.energy > 40 && canAchieveErection(slave)) {
										r.push(`突然，${he}把你推倒仰面朝天，开始热情地操弄你的胸部。还没等你把${him}推开，${he}就猛地一顶，把${his}积压已久的高潮深深射进你的乳沟，还溅了你一脸。${He}坐起身来，${his}脸上挂着灿烂的笑容，对你产生了一种<span class="hotpink">新的联系。</span> ${He} <span class="gold">又惊又惧地退缩了</span>，因为你的回应是扇了${him}一记耳光，以惩罚${his}的无礼。${He}也许看起来不像个支配者，但${he}可能会变成那样。`);
										slave.devotion += 5;
										slave.trust -= 5;
										if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
											slave.fetish = "dom";
											slave.fetishStrength = 20;
										}
										App.Events.addNode(el, r);
										const result2 = document.createElement("p");
										result2.id = "result2";
										App.UI.DOM.appendNewElement(
											"div",
											el,
											App.UI.DOM.link(
												`暂时算了`,
												() => {
													const r = [];
													r.push(`你心里想，最好还是直接把 ${him} on ${his} way for now. You quietly order ${slave.slaveName} 走进顶层公寓，而你则去拿毛巾擦掉 ${his} seed. You can't reasonably expect ${him} 以了解这一切的完整影响 ${he} did; ${he} can't exactly be considered an adult${(slave.physicalAge < 18) ? `, by any means` : ``}。确实，${girl}对你情绪的突然变化主要是感到困惑，但似乎相当确定这与<span class="orangered">${he}无关。</span>`);
													slave.trust += 25;
													jQuery("#result2").empty().append(r.join(" "));
												}
											)
										);

										App.UI.DOM.appendNewElement(
											"div",
											el,
											App.UI.DOM.link(
												`教${him}明白${he}做错了什么`,
												() => {
													const r = [];
													r.push(`${His}的语言能力可能尚未发育，但坦克在抚养${him}的过程中，将某些短语植入了${him}的脑海中。利用这些指令，你斥责${him}的${his}无礼行为，并告诉${him}，只有你才能决定是否允许${he}这么做。${He} <span class="hotpink">点头附和你的言语</span>，理解了一些概念，但更多的是出于<span class="gold">对你的恐惧</span>。`);
													slave.devotion += 5;
													slave.trust -= 5;
													jQuery("#result2").empty().append(r.join(" "));
												}
											)
										);

										App.UI.DOM.appendNewElement(
											"div",
											el,
											App.UI.DOM.link(
												`用贞洁带惩罚${him}`,
												() => {
													const r = [];
													r.push(`你整理好自己，走向书桌，拿出一个贞操笼。你把谨慎的${girl}叫过来，挑逗${his}的生殖器，直到${he}放松了${his}警惕，然后把${his}的阴茎锁进了装置里。${He} <span class="mediumorchid">因${his}阴茎被勒得太紧而不满地嚎叫</span>，并且<span class="gold">开始惊慌</span>，因为${he}发现自己${he}无法将它取下。你把${him}打发走，让${his}认清自己的地位。`);
													slave.devotion -= 15;
													slave.trust -= 5;
													slave.chastityPenis = 1;
													App.Events.refreshEventArt(slave);
													jQuery("#result2").empty().append(r.join(" "));
												}
											)
										);

										if (V.seeExtreme === 1) {
											App.UI.DOM.appendNewElement(
												"div",
												el,
												App.UI.DOM.link(
													`将${him}阉割作为惩罚`,
													() => {
														const r = [];
														r.push(`调整好自己，你抓住瑟瑟发抖的奴隶，拖着${him}来到自动手术室，用${his}的双腿张开，将${him}面朝下绑住。${He}不明白发生了什么，但对穿过${his}麻木身体的感官刺激发出咯咯的笑声。${He}因<span class="health dec">手术恢复</span>而如此昏昏欲睡，以至于${him}花了很长时间才意识到发生了什么。当${he}意识到时，${his}可怜的头脑几乎无法处理<span class="gold">恐怖</span>的遭遇。${He}在接下来的一周里昏昏沉沉地试图寻找${his}的睾丸去了。`);
														if (FutureSocieties.isActive('FSGenderRadicalist')) {
															r.push(`社会<span class="green">赞成</span>你迅速阉割${him}；这推动了所有社会下层者都可以被变成女性的观念。`);
															FutureSocieties.Change("Gender Radicalist", 2);
														}
														if (FutureSocieties.isActive('FSRestart')) {
															r.push(`社会<span class="green">赞同</span>你及时阉割${him}；这推动了只有精英才应繁衍后代的观念。`);
															FutureSocieties.Change("Eugenics", 2);
														}
														slave.devotion -= 25;
														slave.trust -= 50;
														slave.balls = 0;
														App.Events.refreshEventArt(slave);
														jQuery("#result2").empty().append(r.join(" "));
													}
												)
											);
										}
									} else {
										r.push(`突然，${he}把${his}的头埋进你的胸沟，让你失去平衡跌倒在地。当你试图站稳时，你注意到${he}已经睡在你柔软的乳房上。叹了口气，你让自己舒服地躺下，直到${he}结束${his}的午睡。当`);
										if (canSee(slave)) {
											r.push(`${he}醒来时${he}第一眼看到的是你的脸，`);
										} else {
											r.push(`他醒来时仍被你的胸口包裹着，`);
										}
										r.push(`你们之间建立起<span class="hotpink">持久的纽带</span>。${He}开心地回到你的乳房上依偎，甚至在你还没来得及扶起${him}并送走${him}之前。如果非要猜测的话，${He}似乎正在成为一个乳房迷恋者。`);
										slave.devotion += 5;
										if (random(1, 100) > 40 && slave.fetish === Fetish.NONE) {
											slave.fetish = "boobs";
											slave.fetishStrength = 20;
										}
										App.Events.addNode(el, r);
									}
								} else {
									r.push(`你迅速脱掉衬衫，靠近${slave.slaveName}。你抓住${him}，当${he}试图后退时，你将${his}的乳房直接拉入你自己的。两组`);
									if (canSee(slave)) {
										r.push(`眼睛锁定在那对乳房上，`);
									} else {
										r.push(`乳房互相挤压着，`);
									}
									r.push(`or they would have, had yours not utterly eclipsed their rival. Scoffing, you release the confused ${girl} and walk away; leaving ${him} cupping ${his} own breasts and feeling uncertain about ${himself}. ${He} 陷入对自身究竟多么渺小的沉思，以及多么 <span class="hotpink">lesser</span> than ${his} ${getWrittenTitle(slave)} ${he} 是。`);
									if (slave.fetish === "boobs") {
										if (slave.fetishKnown === 0) {
											r.push(`当你乳房接触时，你注意到一件事：${his}乳头`);
											if (slave.nipples === "fuckable") {
												r.push(`tightened around yours.`);
											} else {
												r.push(`got very hard.`);
											}
											r.push(`<span class="green">看起来像是${he}是个胸部癖好者！</span>`);
											slave.fetishKnown = 1;
										}
									}
									slave.devotion += 5;
									App.Events.addNode(el, r);
								}
								return el;
							},
						});
					}

					if (canAchieveErection(slave) && canSee(slave) && PC.dick >= 4 && PC.dick > slave.dick && slave.trust >= -20) {
						if (slave.energy > 95 || (slave.attrXX > 50 && slave.behavioralFlaw !== "hates women" && PC.boobs >= 400) || (slave.attrXY > 50 && slave.behavioralFlaw !== "hates men" && PC.boobs < 300) || (PC.belly >= 1500 && slave.fetish === "pregnancy") || (PC.boobs >= 1400 && slave.fetish === "pregnancy")) {
							choice({
								// TODO: tankBorn
								linkName: `给 ${him} 看真正的勃起是什么样子`,
								result(slave) {
									const el = new DocumentFragment();
									let p;
									const r = [];

									$(el).append(`${His}的兴奋显而易见，${he}正在勃起，但${he}对尺寸还有很多要学习的地方。你掏出自己的阴茎，靠近${slave.slaveName}，抓住${him}，把他拉得足够近，让你们的勃起部位相触。双方的目光都锁定在交叉的剑上，或者说更准确地说，是你的剑和${his}的匕首上。你给困惑的${girl}足够的时间去理解真正的阴茎是什么样子，然后你<span class="hotpink">彻底地阉割</span> ${him}。`);
									slave.devotion += 5;

									p = document.createElement("p");
									p.id = "introResult2";
									p.append(App.UI.DOM.link(
										`按下 ${his} 的头`,
										() => {
											r.push(`你把手放在${his}的头上，引导${him}`);
											if (slave.fetish === "cumslut") {
												r.push(`downwards, right onto your penis. As you slip deeper into ${his} ${canPenetrateThroat(V.PC) ? `throat` : `mouth`}，你发现 ${him} 正贪婪地吮吸着你的鸡巴，像个毒瘾发作的瘾君子在寻找下一口。${He} 把你睾丸里的每一滴都吸干，然后你才抽出来。${He} 舔掉龟头上残留的最后一点，又张大嘴，<span class="hotpink">恳求你再来一次。</span> <span class="green">你手头可真是个精液狂魔。</span>`);
												slave.fetishKnown = 1;
											} else {
												r.push(`向下。${He}盯着你的阴茎，然后犹豫地将其放入${his}的口中。`);
												if (slave.skill.oral >= 100) {
													r.push(`而且几乎把你的生命力吸干；按理说，${he}可能一直都知道${he}在做什么。`);
												} else if (slave.skill.oral > 60) {
													r.push(`并给了你一个相当令人惊讶的口交；看来 ${he} 在 ${his} 的路上已经很顺利了。`);
												} else if (slave.skill.oral > 30) {
													r.push(`并给你一个令人难忘的口交；在你的拥有下，${he}将学会如何正确地吸吮阴茎。`);
												} else {
													r.push(`并给你一个糟糕的口交；在你的拥有下，${he} 会得到大量练习。`);
												}
												r.push(`只有当${he}吞下了你所有的精液后，你才允许${him}清理${himself}并<span class="hotpink">反思${he}刚刚做了什么。</span>`);
											}
											slave.devotion += 5;
											actX(slave, "oral");
											jQuery("#introResult2").empty().append(r.join(" "));
										}
									));
									el.append(p);
									return el;
								},

							});
						}
					}
				}

				if ((slave.accent >= 3) && (slave.anus < 2) && (slave.intelligence + slave.intelligenceImplant <= 50) && (slave.devotion < 10) && (canSee(slave))) {
					choice({
						// TODO: tankBorn
						linkName: `跨越语言障碍，迫使理解${his}的处境`,
						result(slave) {
							const r = [];
							r.push(`对${V.language}的理解最多只是初级的，因此很难说${he}是否完全明白${his}即将面临的未来。你决定让${him}参与这个秘密，站起身来，用手势引起${his}的注意。你先指向${him}，然后指向你的左手，将其做成一个洞的形状。接着，你用左手指向自己，再指向右手，将食指和中指伸直并拢。然后，你用左手的洞和右手的阴茎，用力地将后者插入前者，动作明显只让右手感到愉悦。${He}目不转睛地盯着，当理解的神情出现在${his}脸上时，<span class="gold">${he}开始哭泣。</span>`);
							if (slave.vagina > -1) {
								r.push(`${He} 模棱两可地，几乎带着希望地指向 ${his} 的阴道，但你摇了摇头，强调你左手那圆形、类似肛门的形状。${He} 哭得更厉害了。`);
							} else {
								r.push(`${He}萎靡下来，不自觉地将${his}的双腿并拢，试图保护${his}的肛门，以免成为${his} ${getWrittenTitle(slave)}关注的目标。`);
							}
							slave.trust -= 10;

							return r.join(" ");
						},

					});
				}

				if (slave.inflation === 0 && hasAnyArms(slave) && canTaste(slave) && V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
					choice({
						// TODO: tankBorn
						linkName: `给 ${him} 一块奴隶食物饼干`,
						result(slave) {
							const r = [];
							r.push(`你从桌子里端出一大盘特制饼干，放到${him}面前，并邀请${him}吃一些。${He}看看盘子又看看你，不知道该如何理解这一发展，但最终还是拿起一块，然后`);
							if (slave.behavioralFlaw === "gluttonous") {
								r.push(`把它塞进${his}的嘴里。${He}被味道惊得差点呛到，随后贪婪地伸手去拿另一个。`);
							} else if (slave.behavioralFlaw === "anorexic") {
								r.push(`轻咬了一口边缘。${He} 尝到味道后惊讶地倒吸一口气，随即贪婪地把整块塞进 ${his} 嘴里，又伸手去拿另一块。`);
							} else {
								r.push(`咬了一口。${He}被这味道惊得倒吸一口气，然后贪婪地把整块塞进${his}嘴里，又伸手去拿另一块。`);
							}
							r.push(`几分钟内，${he} 就吃光了盘子里的最后一块饼干。${he} 还没来得及为饼干全没了而撅嘴，你就又放上了两盘`);
							if (canSmell(slave)) {
								r.push(`under ${his} nose.`);
							} else {
								r.push(`in front of ${him}.`);
							}
							r.push(`${He} 立刻朝它们冲去，`);
							if (slave.behavioralFlaw === "gluttonous") {
								r.push(`毫不在意${his}胀大的肚子撞到你的书桌，继续塞满${himself}。`);
							} else if (slave.behavioralFlaw === "anorexic") {
								r.push(`却在 ${his} 鼓胀的肚子前惊得后退`);
								if (slave.belly >= 1000) {
									r.push(`比你预想的更早到达你的办公桌。`);
								} else {
									r.push(`推入你的书桌。`);
								}
								r.push(`${He}不舒服地摸索着它，随后被那种成瘾物质征服，又回去塞${himself}了。`);
							} else {
								r.push(`几乎没有注意到${his}胀大的肚子`);
								if (slave.belly >= 1000) {
									r.push(`比以往垂得更沉，`);
								} else {
									r.push(`撞上你的书桌，`);
								}
								r.push(`然后继续往${himself}里塞东西。`);
							}
							r.push(`等${he}完事时，${his}的肚子`);
							if (slave.belly >= 1000) {
								r.push(`正明显地起伏着。你能清楚地看到${his}的肚子形成明显的一团，压在${his}肿胀的腹部上方。`);
							} else {
								r.push(`大得惊人。你能清楚地看到${his}鼓胀的胃位于${him}体内那一大团食物的顶部。`);
							}
							r.push(`${He} 瘫倒在${his}的屁股上，大声打嗝。`);
							if (FutureSocieties.isActive('FSDegradationist')) {
								r.push(`没过多久，掺了东西的食物就发挥了作用。 ${He} groans loudly and clutches ${his} bulging midriff, ${his} 由于经过改造的奴隶食物，身体陷入极度痛苦。 ${He} rolls onto ${his} back and does everything ${he} 竭尽全力安抚体内不断滋长的骚动 ${him}. 你知道这不会有任何好处，但还是 ${he} doesn't. ${He}'ll spend however long it takes ${his} 身体痛苦地消化着食物; ${he}'ll regret ever touching the stuff. But you know better, ${his} growing addiction will have ${him} 一有机会就狼吞虎咽，但就目前而言，所有 ${he} can do is <span class="mediumorchid">blame you</span> and <span class="gold">curse your trickery.</span>`);
								slave.devotion -= 20;
								slave.trust -= 20;
							} else {
								if (slave.behavioralFlaw === "gluttonous") {
									r.push(`${He} <span class="mediumaquamarine">happily pats ${his} full belly;</span> ${he}'s going to <span class="hotpink">like it here.</span>`);
									slave.devotion += 10;
									slave.trust += 10;
								} else if (slave.behavioralFlaw === "anorexic") {
									r.push(`只有那时，${he}才恢复镇定，意识到${he}做了什么。${He} <span class="mediumorchid"> bursts into tears</span>，而${he}则揉着${his}令人作呕的饱胀肚子。${He}怒视着你，却发现自己正玩弄着更多的食物。${He}开始<span class="gold">tremble</span>，当${he}意识到你竟然如此轻易地对${him}做了这一切。你确信${he}最终会改变${his}的调子，因为你知道${he}将无法抗拒偷偷享用甜点的诱惑。`);
									slave.devotion -= 10;
									slave.trust -= 10;
								} else {
									r.push(`${He} <span class="hotpink"> happily pats ${his} full belly,</span>，然后恢复${his}的理智，意识到${he}做了什么。${He}开始<span class="gold">tremble</span>，当${him}意识到你竟然如此轻易地操控了${him}。`);
									slave.devotion += 5;
									slave.trust -= 10;
								}
							}
							r.push(`考虑到奴隶零食随手可得以及${his}对它们日益增长的瘾，除非你强迫${him}停下，否则${he}很可能会一直把${himself}塞得满满的。`);
							if (slave.bellyPreg >= 1500 || slave.bellyImplant >= 1500) {
								slave.inflation = 1;
							} else {
								slave.inflation = 2;
							}
							slave.inflationType = "food";
							slave.inflationMethod = 1;
							SetBellySize(slave);
							App.Events.refreshEventArt(slave);

							return r.join(" ");
						},

					});
				}
			}

			lineBreak();
			choice({
				linkName: `Spank ${him}`,
				result(slave) {
					const r = [];
					r.push(`你`);
					if (slave.devotion > 20 || slave.trust < -20) {
						r.push(`lay the ${(tankBorn) ? `curious` : `obedient`} ${desc} across your knees`);
					} else {
						r.push(`强迫抗拒的 ${desc} 趴在你的膝盖上`);
					}
					r.push(`并以纵情的手抚过${his}`);
					if (slave.butt > 6) {
						r.push(`jiggling`);
					} else if (slave.butt > 3) {
						r.push(`delightfully big`);
					} else if (slave.butt > 1) {
						r.push(`cute`);
					} else {
						r.push(`skinny`);
					}
					r.push(`臀部，享受着${he}在 ${(tankBorn) ? `unfamiliar` : `extreme vulnerability of ${his}`}体位。${He} 感觉到你把手收回时姿势的变化，于是`);
					if (slave.devotion > 20 || slave.trust < -20) {
						r.push(`无法阻止${himself}扭动`);
					} else {
						r.push(`struggles desperately`);
					}
					r.push(`就在你的手掌拍上${his}的屁股之前的一瞬间。`);
					if (tankBorn) {
						r.push(`${He} 惊讶地倒吸一口气，但没有反对，也没有试图逃跑。 ${He} 接受了打屁股，把它当作一场游戏，并用……挑衅你的手 ${his} rear; by the end, ${he} may even be starting to enjoy it. You're not particularly harsh, and ${he} 在你打腻了之后站起身来 ${his} bottom <span class="hotpink">with a smile</span> on ${his} 脸上。`);
						slave.devotion += 4;
						if (random(1, 100) > 60 && slave.fetish === Fetish.NONE) {
							slave.fetish = "masochist";
							slave.fetishStrength = 20;
						}
					} else if (slave.devotion > 20) {
						if (slave.fetish === "masochist") {
							if (slave.fetishKnown === 0) {
								r.push(`${He}因震惊而倒吸一口凉气，你感觉到${his}整个身体在你大腿上僵硬起来，而${he}则试图弄清楚刚刚发生了什么。每一次抽打，${he}都变得越来越兴奋，直到${he}最终达到高潮。<span class="green">${He}是个痛觉受虐狂！</span>`);
								slave.fetishKnown = 1;
							} else {
								r.push(`${He} 带着内疚的愉悦呻吟，每次抽打都让疼痛从 ${his} 的臀部扩散开来，仿佛沿着 ${his} 的臀部环绕至 ${his} 的双腿之间。不久之后，${he} 达到了颤抖的高潮。`);
							}
							r.push(`${He}非常小心地起身，却可爱地咬住${his}的嘴唇，<span class="hotpink">感到一种奇怪的满足。</span>`);
							slave.devotion += 5;
						} else {
							r.push(`${He} 咬牙忍受着疼痛，但没有反抗或试图逃跑。${He} 顺从地接受着抽打。你并没有特别严厉，${he} 在你打累了${his}的屁股后，<span class="hotpink">没有怨恨地</span>站了起来。`);
							slave.devotion += 4;
						}
					} else {
						if (slave.fetish === "masochist") {
							if (slave.fetishKnown === 0) {
								r.push(`${He} 发出一声深深的震惊的喘息，你感觉到 ${his} 整个人在你的大腿上僵硬地绷紧，${he} 尝试弄清楚刚刚发生了什么。${He} 开始哭泣，而 ${he} 意识到，${his} 的屁股被打时竟然变得 ${him} 情欲高涨。<span class="green">${He} 是个痛觉受虐狂！</span>`);
								slave.fetishKnown = 1;
							} else {
								r.push(`${He} 不情愿地发出愉悦的呻吟，每次被打时，疼痛从 ${his} 的臀部放射出去，仿佛环绕着 ${his} 的臀部，汇聚在 ${his} 的双腿之间。${He} 并没有达到高潮，但感受到的愉悦远比 ${he} 愿意承认的要多。`);
							}
							r.push(`When you let ${him} up, ${he}'s sobbing, more from humiliation than pain. However, ${he} <span class="hotpink">submits</span> to an uncomfortable groping of ${his} 臀部，因打屁股而暖得令人愉悦。`);
							slave.devotion += 4;
						} else {
							r.push(`${He} 因疼痛而惊呼，开始试图从你身上爬开，直到你用另一只手按住 ${him}。${He} 不情愿地接受了剩下的打屁股。你并没有特别严厉，当 ${he} 疲劳后停止抽打 ${his} 的屁股时，<span class="gold"> 因羞辱而感到害怕，而不是因为疼痛。</span>`);
							slave.trust -= 4;
						}
					}

					return r.join(" ");
				},

			});
			lineBreak();

			if (hasAnyArms(slave)) {
				choice({
					// TODO: tankBorn
					linkName: `绑住${him}，给${him}一顿痛打`,
					result(slave) {
						const r = [];
						r.push(`你铐住了${his}的手腕${hasBothArms(slave) ? 's' : ''}`);
						r.push(`并把手铐绑在天花板的钩子上，让${he}被迫踮起脚尖。你反思到有时老方法才是最好的，于是拿起鞭子抽打${him}。这是柔软的皮革，你也有一定的技巧，所以${his}的皮肤没有破损，但你抽打${his}的臀部，每一次抽打都引出一声尖叫。过了一会儿，疼痛对${him}来说变得麻木了，${he}在${his}的束缚中瘫软下来，发出呜咽声。你转而抽打${his}的乳头，让${him}重新发出嚎叫，${he}踮着脚尖跳舞，试图躲避。`);
						if (slave.dick !== 0) {
							r.push(`最后你用鞭子抽打${his}的阴茎，让${him}哭喊着求饶。`);
						}
						if (tankBorn) {
							r.push(`${His} 第一次真正认识你，深深烙印在心; now ${he} <span class="gold">deeply fears you</span> and <span class="mediumorchid">hates being around you.</span>`);
							slave.devotion -= 50;
							slave.trust -= 100;
						} else {
							r.push(`如果${he}在猜测${his}的新主人是什么样的，现在${he} <span class="gold">知道了。</span> ${He}会记住<span class="mediumorchid">你能对${him}做什么。</span>`);
							slave.devotion -= 5;
							slave.trust -= 10;
						}

						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (slave.anus !== 0) {
				if (slave.vagina > 0) {
					choice({
						// TODO: tankBorn
						linkName: `用机器刺激${his}的孔洞`,
						result(slave) {
							const r = [];
							r.push(`${He}的任何地方都不是处女，所以你必须采取更极端的手段，以提供相当于处女膜破裂的适当入门级别的性虐待。你把你新奴隶绑在`);
							if (hasAnyArms(slave)) {
								r.push(hands);
								if (hasAnyLegs(slave)) {
									r.push(`and`);
								}
							}
							if (hasBothLegs(slave)) {
								r.push(`knees`);
							} else if (hasAnyLegs(slave)) {
								r.push(`knee`);
							}
							r.push(`并从储藏室里拿出一台性机器。它覆盖在${him}上，而${he}在下面低声呻吟`);
							if (hasAllLimbs(slave)) {
								r.push(`all fours,`);
							} else {
								r.push(`the floor,`);
							}
							r.push(`并且你调整活塞，使 dildo 的尖端插入 ${his} 的每个孔中。必要时你添加润滑剂，`);
							if (V.assistant.personality <= 0) {
								r.push(`但其余的时间对${him}来说都是单调的机械式虐待。`);
							} else {
								r.push(`但对${him}来说，其余的时间都是由你那声音迷人的个人助理程序控制的机器性虐待。你的助理是一位精致的性折磨者，确保体验永远不会造成伤害，总是令人难以承受。${He}持续不断地进行言语侮辱，而${he}则在工作。`);
							}
							r.push(`Any resistance to you is <span class="mediumorchid">worn down</span> and replaced with a germ of <span class="gold">fear.</span> <span class="lime">奴隶的孔穴被很好地撑开了。</span>`);
							slave.devotion -= 5;
							slave.trust -= 10;
							actX(slave, "vaginal");
							actX(slave, "anal");
							slave.anus += 1;
							slave.vagina += 1;

							return r.join(" ");
						},

					});
				} else if (slave.vagina === -1) {
					choice({
						// TODO: tankBorn
						linkName: `用机器刺激${his}的肛门`,
						result(slave) {
							const r = [];
							r.push(`${He}不是处女，所以你必须采取更极端的手段，才能提供相当于处女膜破裂的性虐待程度。你将新奴隶绑在`);
							if (hasAnyArms(slave)) {
								r.push(hands);
								if (hasAnyLegs(slave)) {
									r.push(`and`);
								}
							}
							if (hasBothLegs(slave)) {
								r.push(`knees`);
							} else if (hasAnyLegs(slave)) {
								r.push(`knee`);
							}
							r.push(`并从储藏室里拿出一台性机器。它覆盖在${him}上，而${he}在下面低声呻吟`);
							if (hasAllLimbs(slave)) {
								r.push(`all fours,`);
							} else {
								r.push(`the floor,`);
							}
							r.push(`并调整活塞，使 dildo 的尖端插入 ${his} 的肛门。你必要时会添加润滑剂，`);
							if (V.assistant.personality <= 0) {
								r.push(`但其余的时间对${him}来说都是单调的机械式虐待。`);
							} else {
								r.push(`但对${him}来说，其余的时间都是由你那声音迷人的个人助理程序控制的机器性虐待。你的助理是一位精致的性折磨者，确保体验永远不会造成伤害，总是令人难以承受。${He}持续不断地进行言语侮辱，而${he}则在工作。`);
							}
							r.push(`任何对你的抵抗都会被<span class="mediumorchid">磨灭</span>，并被<span class="gold">恐惧</span>的种子所取代。<span class="lime">奴隶的肛门被很好地扩张了。</span>`);
							// Written and coded by Boney M
							slave.devotion -= 5;
							slave.trust -= 10;
							actX(slave, "anal");
							slave.anus += 1;

							return r.join(" ");
						},

					});
				}
			}
			lineBreak();
			if (canTalk(slave) && !isAmputee(slave)) {
				choice({
					linkName: `让${him}当一天的办公室摆设`,
					result(slave) {
						const r = [];
						r.push(`You cuff ${his}`);
						if (hasAnyArms(slave)) {
							r.push(wrists);
							if (hasAnyLegs(slave)) {
								r.push(`and`);
							}
						}
						if (hasAnyLegs(slave)) {
							r.push(`${ankles}, bend`);
						} else {
							r.push(r.pop() + `, bend`);
						}
						if (getLimbCount(slave) === 4) {
							r.push(`all four limbs`);
						} else if (getLimbCount(slave) === 3) {
							r.push(`all three limbs`);
						} else if (getLimbCount(slave) === 2) {
							r.push(`both limbs`);
						} else {
							r.push(`${his} limb`);
						}
						r.push(`在 ${him} 身后，将他们绑在一起，并用绳子将 ${him} 吊到天花板上。 ${He} 像性奴吊灯一样挂在那儿${(slave.boobs >= 650) ? `, 每当……乳房便以迷人的姿态摇曳 ${he} struggles` : ``}。你时不时放 ${him} 下来伸展 ${his} 酸痛的`);
						if ((!hasAnyArms(slave) && !hasBothLegs(slave)) || (!hasBothArms(slave) && !hasAnyLegs(slave))) {
							r.push(`limb,`);
						} else {
							r.push(`limbs,`);
						}
						r.push(`但每当你重新挂上装饰时，你都会添加一些带有小铃铛的夹子：首先是鼻子，然后是乳头，最后是`);
						if (slave.dick !== 0) {
							r.push(`dickhead.`);
						} else {
							r.push(`pussylips.`);
						}
						r.push(`一天结束时，你的工作伴随着清脆的铃声，以及<span class="gold">痛苦的求饶</span>声，用的是${his}语。`);
						if (slave.voice === 3) {
							r.push(`high, girlish`);
						} else if (slave.voice === 2) {
							r.push(`feminine`);
						} else {
							r.push(`deep`);
						}
						if (tankBorn) {
							r.push(`${He} <span class="hotpink">似乎认为这是一场游戏</span>，并且因为和${him}一起玩而<span class="mediumaquamarine">更加信任你</span>。`);
							slave.devotion += 5;
							slave.trust += 10;
						} else {
							r.push(`声音。${He}会记住<span class="mediumorchid">你能对${him}做什么。</span>`);
							slave.devotion -= 5;
							slave.trust -= 10;
						}
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (cumSlaves().length > 3) {
				choice({
					// TODO: tankBorn
					linkName: `将${him}填满精液`,
					result(slave) {
						const r = [];
						r.push(`你牢牢束缚住你的新奴隶${(V.dairyRestraintsSetting > 1) ? ` in a milking stall` : ``}。用手指快速检查一下 ${his} 的各个孔洞，让你能明智地从一批中空的阳具中挑出合适的，将它们推进你无助的新奴隶的嘴里，`);
						actX(slave, "oral");
						if (slave.vagina > 0) {
							r.push(`vagina,`);
							actX(slave, "vaginal");
						}
						if (slave.anus > 0) {
							r.push(`并挤进${his}的屁股，`);
							actX(slave, "anal");
						}
						r.push(`毫无余地。`);
						r.push(`你的选择被连接到长管上，你带着恶魔般的笑容转动阀门。管线里流动着混合了你其他奴隶体液的白色液体，你最新的奴隶开始被填满。`);
						if (slave.devotion > 20) {
							if (slave.fetish === "cumslut") {
								if (slave.fetishKnown === 0) {
									r.push(`${He}似乎真的渴望尽可能多地容纳${he}的液体。<span class="green">${He}是个爱射精的狂热者！</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`${He}带着内疚的愉悦呻吟着，感觉${his}的肌肉疼痛，${his}的躯干膨胀。不久之后，${he}达到了颤抖的高潮。`);
								}
								r.push(`当你释放${him}时，${he}艰难地向上摆动，但<span class="hotpink">${he}似乎非常乐意</span>暂时保持插入状态。`);
								slave.devotion += 5;
							} else {
								if (!hasBothEyes(slave)) {
									r.push(`${His} face swells`);
								} else {
									r.push(`${His} eyes swell`);
								}
								r.push(`伴随着震惊，但${he}没有退缩也没有发出声音。当${he}似乎已经足够饱满时，你关闭了阀门，决定暂时让${him}保持插入状态。${He}摇摇晃晃地<span class="hotpink">离开了，似乎</span>对这种待遇没有明显的怨恨。`);
								slave.devotion += 4;
							}
						} else {
							if (slave.fetish === "cumslut") {
								if (slave.fetishKnown === 0) {
									if (!hasBothEyes(slave)) {
										r.push(`${His} face swells`);
									} else {
										r.push(`${His} eyes swell`);
									}
									r.push(`伴随着对所发生事情的深刻恐惧，当${he}意识到${his}身体因精液而膨胀时，开始流泪，因为这会让${him}变得兴奋。<span class="green">${He}竟然是一位恋精癖者！</span>`);
									slave.fetishKnown = 1;
								} else {
									r.push(`${He} 带着内疚的愉悦呻吟，感到 ${his} 的肌肉酸痛，${his} 的躯干膨胀。${He} 并不会因为 ${his} 的 "餐食" 而达到高潮，但感受到的愉悦远比 ${he} 愿意承认的要多。`);
								}
								r.push(`当你放开 ${him} 时，${he} 正在哭泣，更多是因为羞辱而不是不适。然而，${he} <span class="hotpink">submit</span> 于对 ${his} 胀气的腹部进行了一次不舒服的抚摸，这腹部因充气而令人愉悦地紧绷。你决定让 ${him} 保持插入状态几个小时，进一步向 ${him} 强调 ${his} 的命运已不在 ${his} 的掌控之中。`);
								slave.devotion += 4;
							} else {
								r.push(`${He}惊恐地倒抽一口气，开始疯狂地挣扎，试图挣脱${his}的束缚。然而，随着液体到达${him}，${he}似乎认命了，将${himself}交付给了${his}的命运。等${he}达到你喜欢的充盈程度，你就放开了${him}，<span class="gold">恐惧</span>，更多是因为羞辱而非胀满。${He}以${he}所能的最快速度一瘸一拐地去履行${his}新职责，赶在你拔掉${him}之前。算了！`);
								slave.trust -= 4;
							}
						}
						r.push(`${His}的第一天注定会很充实！`);
						slave.inflation = 1;
						SetBellySize(slave);
						App.Events.refreshEventArt(slave); // temporarily inflate, refresh art, then deflate
						deflate(slave);

						return r.join(" ");
					},

				});
			}
			lineBreak();
			if (hasAnyArms(slave)) {
				choice({
					linkName: `给 ${him} 戴上电击项圈，并强迫 ${him} 强奸 ${himself}`,
					result(slave) {
						const r = [];
						slave.collar = "shock punishment";
						r.push(`你给${him}戴上了一个电击项圈。它的作用并非立刻显而易见，至少直到你用最低功率档测试它，让${him}跳了起来，${(tankBorn) ? 看着你`in terror` : `fearfully`}。当你把一根巨大的假阳具扔给${him}，并命令${him}强奸${himself}时，这种担忧就更严重了。${He}难以置信地瞪着你，直到你给${him}一记更强的电击，专横地命令${him}去`);
						if (slave.vagina > 0) {
							r.push(`捡起来砸 ${his} 自己的 pussy。<span class="mediumorchid">${(tankBorn) ? `Uncertain` : `不情愿地`}，</span> ${he}颤抖着伸手向下，对准${himself}，缓缓将那根大得令人不适的阳具推进${his}的女性私处。${He}开始操${himself}。再用力点，你命令道。${he}畏缩着，更快地抽弄${his}的屄。再用力点，你重复道，又给${him}一记电击。<span class="gold">${He}开始哭泣，</span>却还是服从了，把那根巨大的假鸡巴来回抽插，真正地强奸着${himself}。`);
							actX(slave, "vaginal");
						} else if (slave.anus > 0) {
							r.push(`捡起它，猛干 ${his} 自己的屁股。<span class="mediumorchid">${(tankBorn) ? `Uncertain` : `不情愿地`},</span> ${he}颤抖着伸手向下，对准${himself}坐了下去，慢慢地把已经润滑过的阴茎塞进${his}的肛门。对${his}的屁股来说它大得令人不适，但${he}还是能应付，并开始缓缓地鸡奸${himself}。再用力点，你命令道。${he}龇牙咧嘴地更快地抽插${his}的肛门。再用力，你重复道，又给了${him}一次电击。<span class="gold">${He}开始哭喊，</span>但还是服从了，把那根巨大的假阳具来回抽送，实实在在地肛交${himself}。`);
							actX(slave, "anal");
						} else {
							r.push(`抱起${himself}然后把${himself}的脸按在你的胯下。<span class="mediumorchid">${(tankBorn) ? `Uncertain` : `不情愿地`},</span> ${he}颤抖着伸手向下，对准${himself}坐了下去，慢慢吞下这根大得令人不适的阳具。由于${his}的呕吐反射发作，${He}不得不重来了好几次，但${he}最终还是把它整根吞了进去。再用力点，你命令道。${he}恐惧地翻着眼睛，把它抽出来几`);
							if (V.showInches === 2) {
								r.push(`inches`);
							} else {
								r.push(`centimeters`);
							}
							r.push(`并再次将它塞进${his}的喉咙里。更用力点，你重复道，给${him}又来了一次电击。<span class="gold">${He}开始哭泣并干呕，</span>但还是服从了，将那巨大的假阴茎来回抽插，真的骚扰着${himself}。`);
							actX(slave, "oral");
						}
						if (tankBorn) {
							slave.trust -= 100;
							slave.devotion -= 50;
						} else {
							slave.trust -= 10;
							slave.devotion -= 5;
						}
						return r.join(" ");
					},

				});
			}
			lineBreak();
			if ((V.dairy > 0) && (V.dairyRestraintsSetting > 1) && (V.seeExtreme === 1)) {
				App.UI.DOM.appendNewElement("div", p, `……在工业乳牛场`, "note");
				choice({
					linkName: `用工业奶牛场威胁${him}`,
					result(slave) {
						const r = [];
						const {hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
						r.push(`你告诉${him}，当个好${girl}符合${his}的利益。`);
						if (tankBorn) {
							r.push(`${He} 开心地笑了，把这当成了赞美。你指向 ${him} 身后；${he} 转过身，`);
						} else {
							r.push(`${He}没有立刻反应，也许在想你是否认为如此老套的话真能产生影响，但随后你`);
							if (canSee(slave)) {
								r.push(`point at`);
							} else {
								r.push(`direct ${him} towards`);
							}
							r.push(`${him}身后的一块壁挂屏幕。${He}转过身，`);
						}
						r.push(`并看到了来自工业乳品厂的直播画面。`);
						if (canSee(slave)) {
							r.push(`${He}目不转睛地盯着一排交错的身体，这些身体与机器紧密相拥，亲密程度远超任何恋人所能企及。温柔起伏的乳房群让${his}既着迷又恐惧，直到其中一台机器恰好在此时选择循环其使用者的肛门保湿方案。`);
						} else if (canHear(slave)) {
							r.push(`${He} 入迷地听着机器收集居民体液的稳定节奏。被束缚的奴隶们闷声的呻吟和哀嚎让 ${his} 既着迷又感到恐惧，直到其中一台机器恰好在此时开始为它的使用者循环肛门润滑程序。`);
						} else {
							r.push(`对于像${slave.slaveName}这样毫无意义的奴隶来说，这样的广播通常是毫无意义的，但你已经采取了预防措施来照顾这样的奴隶。墙壁屏幕连接到供暖、空调和喷淋系统，以准确复制工业奴隶乳制品工厂的氛围，因此当机器恰好在这个时候循环其占用者的肛门润滑方案时，${he}会完全沉浸在场景中。`);
						}
						r.push(`它将马匹般大小的阴茎从奴隶的肛门中抽出，留下${hisU}张着嘴，轻轻跳动着，等待着无尽的肛交再次开始。${slave.slaveName}发出一声巨大的抽泣，转向你，<span class="gold">恐惧充满了${him}</span>，而${he}承诺要<span class="hotpink">做一个乖巧的${girl}。</span>`);
						slave.devotion += 10;
						slave.trust -= 10;
						return r.join(" ");
					},

				});

				if ((slave.lactation > 0 || ((V.dairySlimMaintainUpgrade === 0 || V.dairySlimMaintain === 0) && (slave.boobs > 300 || slave.dick === 0 || V.dairyImplantsSetting === 1) && V.dairyImplantsSetting !== 2)) || (slave.balls > 0)) {
					if (V.dairyPrepUpgrade === 1 && App.Entity.facilities.dairy.hasFreeSpace) {
						choice({
							linkName: `将 ${him} 直接送往工业乳品厂`,
							result(slave) {
								const r = [];
								slave.choosesOwnAssignment = 0;
								slave.anus = Math.clamp(slave.anus, 3, 4);
								if (slave.vagina > -1) {
									slave.vagina = Math.clamp(slave.vagina, 3, 4);
								}
								actX(slave, "anal", 10);
								assignJob(slave, Job.DAIRY);

								r.push(`你命令`);
								if (V.HeadGirlID === 0) {
									r.push(`another slave`);
								} else {
									r.push(S.HeadGirl.slaveName);
								}
								r.push(`以便让${slave.slaveName}在${V.dairyName}那里安顿下来。这个新奴隶并不真正知道${V.dairyName}是什么，而${he}也不知道在那里被安置意味着什么。如果${he}知道你之所以能如此轻率地将${him}送到那里，仅仅是因为它配备了特殊的准备阴茎，它会抓住${him}，`);
								if (slave.vagina > -1) {
									r.push(`无情地fuck ${his}的阴道和肛门，直到两者都张开，`);
								} else {
									r.push(`用手指反复捅 ${his} 的肛门，直到它张开成一个巨大的洞`);
								}
								r.push(`然后将 ${him} 交给巨大的机械阴茎持续地进行性交， ${he} 可能会抵抗。但 ${he} 不会，所以 ${he} 也不会。`);

								return r.join(" ");
							},

						});
					}
					if (App.Entity.facilities.dairy.hasFreeSpace) {
						choice({
							linkName: `为工业乳品厂调教${him}`,
							result(slave) {
								const r = [];
								slave.choosesOwnAssignment = 0;
								slave.anus = Math.clamp(slave.anus, 3, 4);
								if (slave.vagina > -1) {
									slave.vagina = Math.clamp(slave.vagina, 3, 4);
									actX(slave, "vaginal", 10);
								}
								actX(slave, "anal", 10);
								assignJob(slave, Job.DAIRY);

								r.push(`Making use of`);
								if (tankBorn) {
									r.push(`${his} blissful ignorance,`);
								} else if (slave.trust < -20 || slave.devotion > 20) {
									r.push(`${his} obedience,`);
								} else {
									r.push(`the compliance systems,`);
								}
								r.push(`你将${him}按在办公室的一把椅子上，摆出一个近似于${he}在${V.dairyName}中将要占据的姿势。然后你给${him}戴上一个面具，就像那里机器所使用的那种，接着打开它，看着奴隶在突然涌入的艳丽硬核色情内容下，挣扎着对抗${his}的束缚。最后，你加上了一个丁丁堵嘴器，既是为了模仿将要喂给${him}的丁丁，也是为了让你的办公室保持相对安静。之后，你一整天都使用${his}的脆弱之处`);
								if (slave.vagina > -1) {
									r.push(`holes`);
								} else {
									r.push(`asshole`);
								}
								r.push(`作为释放你性能量的出口。你并不温柔；事实上，整个练习的重点就是盯着${him}看。到傍晚时，${he}已经被操得如此彻底，以至于当${he}猛烈撞击时，已经不再挣扎`);
								if (PC.dick !== 0) {
									r.push(`your huge cock`);
								} else {
									r.push(`a huge strap-on`);
								}
								r.push(`在${him}里进进出出，所以你不得不发挥创意，把手指也一并滑进去`);
								if (PC.dick !== 0) {
									r.push(`yourself`);
								} else {
									r.push(`it`);
								}
								r.push(`真正地将 ${him} 吹飞。一旦这变得太容易，你开始添加 strapon 以实现双重刺激。`);
								if (slave.vagina > -1) {
									r.push(`and triple`);
								}
								r.push(`穿透。到了夜晚，${he}已经准备好接受${V.dairyName}巨大的阴茎，而你感到无聊，于是将${him}判处了${his}的命运。${He}可能对${he}如何度过${his}这一天有一些看法，但${he}很可能明天就忘记了，毕竟有前臂粗的丁丁在${his}的喉咙里进进出出${(slave.vagina > -1) ? `, cunt,` : ``} and asshole.`);

								return r.join(" ");
							},

						});
					}
				}
			}
			lineBreak();
			if (V.dairyPiping === 1) {
				if (((V.cumPipeline > 88 && V.cumPipeline !== 0) || V.arcologies[0].FSPastoralistLaw === 1) && slave.bellyPreg < 1500 && slave.inflation === 0 && slave.bellyImplant < 1500) {
					choice({
						// TODO: tankBorn
						linkName: `给${him}所有${he}能喝的精液`,
						result(slave) {
							const el = new DocumentFragment();
							let r = [];
							r.push(`You securely restrain your new slave; for both ${his} own safety and so ${he} can't object to ${his} meal. You reassure ${him}, and order ${him} to`);
							if (hasAnyEyes(slave)) {
								r.push(`闭上${his}的眼睛，`);
							}
							r.push(`张大嘴等着吃好东西。`);
							if (canSee(slave)) {
								r.push(`由于${his}满足地闭着眼睛，`);
							} else {
								r.push(`Blind as ${he} is,`);
							}
							r.push(`${he}没有看到你伸手去拿位于你豪宅各处的阴茎尖端喂食管之一。在${he}意识到发生了什么之前，你已经强行将阴茎管插入${his}张开的嘴中，并固定在${his}的头部，导致${his}全身紧绷`);
							if (slave.devotion <= 20) {
								r.push(`in panic`);
							}
							r.push(`又一次。`);

							App.UI.DOM.appendNewElement("p", el, r.join(" "));
							r = [];
							r.push(`你暂停下来检查水龙头，确认它已设置为喷射模式，然后打开阀门，释放出稳定的水流。输送管猛地撞向${his}的脸，浓稠的白色液体迅速向下涌向无助的奴隶。`);
							if (slave.devotion > 20) {
								if (slave.fetish === "cumslut") {
									if (slave.fetishKnown === 0) {
										r.push(`令人惊异的是，一旦${he}从那股新鲜精液的冲击中缓过神来，${he}似乎真心渴望容纳${he}所能容纳的尽可能多的液体，满足地舒展到${his}的合理极限。<span class="green">${He}是个精液恋物癖！</span>`);
										slave.fetishKnown = 1;
									} else {
										r.push(`${His}的腹部逐渐膨胀，从几个月的明显怀孕，到"在自助餐厅待得太久"，直到它终于停止摇晃，变得紧绷，并将 ${his} 的肚脐推成外翻的。你的母牛不仅因为重量和不断增加的压力而呻吟，还因为内疚而呻吟。不久之后，${he} 达到了颤抖的高潮。`);
									}
									r.push(`你慢慢地抚摸着${his}咕嘟咕嘟的胃部，然后关闭阀门，解开${his}的束缚，留下你<span class="hotpink">非常满意</span>的精液气球，去享受${his}的餐食。你一定会确保从你的精液奴隶那里留出足够的精液，让${him}喝得${himself}愚蠢至极，而当你回头一看，发现${him}正兴奋地用手淫着${his}充满精液的胃部。${He}大概打算一直让${himself}充满到极限，这对你来说也无所谓。`);
									slave.devotion += 5;
								} else {
									if (!hasBothEyes(slave)) {
										r.push(`${His} face swells`);
									} else {
										r.push(`${His} eyes swell`);
									}
									r.push(`带着恐惧，但${he}没有退缩也没有发出声音。${His}的肚子也膨胀起来，从明显怀孕几个月的大小，膨胀到‘在自助餐厅待得太久’的程度，直到它终于停止摇晃，变得紧绷，并将${his}的肚脐推成了外凸的形状。你满意地关闭了阀门，决定让${him}去思考${his}充满精液的中段。时间流逝。${His}`);
									if (canSee(slave)) {
										r.push(`双眼失神，`);
									} else {
										r.push(`失明的面容显得疏离，`);
									}
									r.push(`但是 ${he} 缓慢地容忍你抚摸 ${his} 的肚子 <span class="hotpink">，似乎并没有明显的怨恨。</span> 你会确保暂时保持 ${him} 这样的状态。`);
									slave.devotion += 4;
								}
							} else {
								if (slave.fetish === "cumslut") {
									if (slave.fetishKnown === 0) {
										if (!hasBothEyes(slave)) {
											r.push(`${His} face tenses`);
										} else {
											r.push(`${His} eyes swell`);
										}
										r.push(`在意识到是什么持续不断地给 ${him} 带来无法抗拒的压力时，感到深深的恐惧，而 ${he} 开始流泪，因为 ${he} 意识到 ${his} 快速膨胀的身体正在 ${him} 变得兴奋。<span class="green">${He} 是一个恋精癖者！</span>`);
										slave.fetishKnown = 1;
									} else {
										r.push(`${His} 的肚子从几个月看似怀孕的膨胀，到"在自助餐厅待得太久"，最终停止摇晃，变得紧绷，并将 ${his} 的肚脐推成了外凸的形状。你的奶牛不仅因为重量和迅速增加的压力而呻吟，还因为内疚而呻吟。${He} 并不是因为 ${his} 贪婪的"一顿饭"而达到高潮，但感受到的愉悦远比 ${he} 愿意承认的要多。`);
									}
									r.push(`时间流逝，唯一能标记它的只有${his}腰围的缓慢增长和${him}内部的咕噜声。然而，${he} <span class="hotpink"> submits </span>到${his}充满液体的膨胀胃部的不适触摸，这个胃部因${his}大量精液的饮食而令人愉悦地紧绷。你决定明确表示，如果一滴精液离开${his}食道，${he}将再次受到水管的惩罚，进一步向${him}强调${his}的命运已不在${his}的掌控之中。`);
									slave.devotion += 4;
								} else {
									r.push(`${He}惊恐地倒抽一口气，开始拼命挣扎着对抗${his}束缚，`);
									if (slave.voice !== 0) {
										r.push(`惊慌中挣扎着想尖叫。`);
									} else {
										r.push(`${his} 整个身体都渴望着尖叫。`);
									}
									r.push(`然而，当液体到达${him}时，${he}似乎感到绝望并接受了${himself}注定的${his}命运。随着${his}的腹部膨胀，你发现自己将${him}先后与一个暴饮暴食者、一些你见过的较胖市民、一个大肚子的孕妇，以及一个即将爆裂的水球作比较。你停止了流动，将手放在${his}起伏的腹部上。${His} <span class="gold"> terrified </span>的呼吸和遥远的表情显然源于痛苦，而非欲望，但此时此刻，${him}也清楚地知道谁才是这里的主宰。你无意让${his}的胃部排空，将为${him}保留足够的精液，以保持其膨胀至服从的状态。`);
									slave.trust -= 4;
								}
							}
							slave.inflation = 3;
							slave.inflationType = "cum";
							slave.inflationMethod = 1;
							SetBellySize(slave);
							App.Events.refreshEventArt(slave);

							return r.join(" ");
						},

					});
				}
				lineBreak();
				if (((V.milkPipeline > 88 && V.milkPipeline !== 0) || V.arcologies[0].FSPastoralistLaw === 1) && slave.bellyPreg < 1500 && slave.inflation === 0 && slave.bellyImplant < 1500) {
					choice({
						// TODO: tankBorn
						linkName: `让${him}喝光${he}能喝下的所有奶`,
						result(slave) {
							const el = new DocumentFragment();
							let r = [];
							r.push(`You securely restrain your new slave; for both ${his} own safety and so ${he} can't object to ${his} meal. You reassure ${him}, and order ${him} to`);
							if (hasAnyEyes(slave)) {
								r.push(`闭上${his}的眼睛，`);
							}
							r.push(`张大嘴等着吃好东西。`);
							if (canSee(slave)) {
								r.push(`由于${his}满足地闭着眼睛，`);
							} else {
								r.push(`Blind as ${he} is,`);
							}
							r.push(`${he}没有看到你伸手去拿位于你豪宅各处的阴茎尖端喂食管之一。在${he}意识到发生了什么之前，你已经强行将阴茎管插入${his}张开的嘴中，并固定在${his}的头部，导致${his}全身紧绷`);
							if (slave.devotion <= 20) {
								r.push(`in panic`);
							}
							r.push(`又一次。`);
							App.UI.DOM.appendNewElement("p", el, r.join(" "));
							r = [];

							r.push(`你停下来检查龙头，确认它设定为牛奶，然后打开阀门，释放出稳定的液流。喂食器顶着${his}的脸猛冲，乳白色的液体向下涌向无助的奴隶。`);
							if (slave.behavioralFlaw === "gluttonous") {
								if (!hasBothEyes(slave)) {
									r.push(`${His} face swells`);
								} else {
									r.push(`${His} eyes swell`);
								}
								r.push(`带着恐惧，但${he}没有退缩或发出声音。${His}的腹部也膨胀起来，从看似怀孕几个月，到"在自助餐厅待得太久"，直到最终停止摇晃，变得紧绷，并将${his}的肚脐推成外翻的形状。满意后，你关闭了阀门，决定让${him}独自思考${his}充满乳汁的腹部。时间流逝。${His}`);
								if (canSee(slave)) {
									r.push(`双眼失神，`);
								} else {
									r.push(`失明的面容显得疏离，`);
								}
								r.push(`但是 ${he} 缓慢地容忍你抚摸 ${his} 的肚子 <span class="hotpink">，似乎并没有明显的怨恨。</span> 你会确保暂时保持 ${him} 这样的状态。`);
								slave.devotion += 5;
							} else {
								r.push(`${He}惊恐地倒抽一口气，开始拼命挣扎着对抗${his}束缚，`);
								if (slave.voice !== 0) {
									r.push(`惊慌中挣扎着想尖叫。`);
								} else {
									r.push(`${his} 整个身体都渴望着尖叫。`);
								}
								r.push(`然而，当液体到达${him}时，${he}似乎感到绝望并放弃了${himself}，将${his}的命运交给了他人。随着${his}的肚子逐渐膨胀，你发现自己开始将${him}与一个暴饮暴食的人做比较，然后是那些你见过的体型较胖的市民，接着是一个巨大的怀孕肚子，最后是一个随时可能破裂的水气球。你停止了流动，将手放在${his}剧烈起伏的肚子上。${His} <span class="gold">terrified</span>的呼吸和遥远的表情显然源于痛苦，而非欲望，但此时此刻，${him}也清楚地知道谁才是这里的主导者。你几乎没有让${his}的肚子排空的打算，将会准备足够的牛奶，让${him}保持膨胀以屈服。`);
								slave.trust -= 3;
							}
							slave.inflation = 3;
							slave.inflationType = "milk";
							slave.inflationMethod = 1;
							SetBellySize(slave);
							App.Events.refreshEventArt(slave);

							return r.join(" ");
						},

					});
				}
			}
			lineBreak();
			if (V.arcade > 0 && V.seeExtreme === 1 && slave.indentureRestrictions <= 0) {
				App.UI.DOM.appendNewElement("div", p, "...in the Arcade", "note");
				choice({
					linkName: `用街机威胁${him}`,
					result(slave) {
						const r = [];
						const {girlU, himU} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
						r.push(`你告诉${him}，做个乖顺的${girl}符合${his}的最大利益。`);
						if (tankBorn) {
							r.push(`${He} 开心地笑了，把这当作赞美。你`);
						} else {
							r.push(`${He}没有立刻反应，也许在想你是否认为如此老套的话真能产生影响，但随后你`);
						}
						if (canSee(slave)) {
							r.push(`point at`);
						} else {
							r.push(`direct ${him} towards`);
						}
						r.push(`${him}身后有一块壁挂屏幕。${He}转过身，看到来自${V.arcadeName}的实时画面。`);
						if (canSee(slave)) {
							r.push(`${He} 盯着墙上那排从阴茎高度伸出来的屁股，还没完全明白 ${he} 看到的是什么。接着 ${he} 注意到有市民正在其中两个屁股前卖力抽送，于是 ${he} 明白了。`);
						} else if (canHear(slave)) {
							r.push(`${He}听着肉体相击的湿润声响，还没完全意识到${he}听到的是什么。接着${he}分辨出你的市民们一边猛干一边发出的呻吟和喘息，${he}明白了。`);
						} else {
							r.push(`对于像${slave.slaveName}这样麻木无知的奴隶来说，这样的广播通常毫无意义，但你已经采取了预防措施来照顾这类奴隶。墙壁屏幕与供暖、空调和喷淋系统相连，以便准确模拟站在一排被束缚的公共性奴面前的感觉，因此${him}眼前的场景含义不会被错过。`);
						}
						if (tankBorn) {
							r.push(`随着 ${he}`);
							if (canSee(slave)) {
								r.push(`watches,`);
							} else if (canHear(slave)) {
								r.push(`listens,`);
							} else {
								r.push(`stands there,`);
							}
							r.push(`兴奋起来，先是其中一位市民，然后是另一位市民完成并走开。第一位游戏厅囚犯的`);
							if (V.seeDicks !== 100) {
								r.push(`pussy`);
							} else {
								r.push(`butt`);
							}
							r.push(`一直显得疼痛，直到${V.arcadeName}的系统覆盖${himU}进行快速清洁，而第二个囚犯的屁眼`);
							if (V.seeDicks !== 0) {
								r.push(`显然经历了严重使用，因为可怜的 ${girlU}没有阴道来分散负担。`);
							} else {
								r.push(`松弛到机器不得不清理它滴落在地板上的精液。`);
							}
							r.push(`${slave.slaveName}发出一声欢呼，转向你，<span class="hotpink">热切地期待着${he}有一天能去${V.arcadeName}玩耍，与那些洞穴互动。</span> 看来${he}误解了重点。`);
							// TODO: This devotion and trust is copied from the old tw, and is the same as the normal scene, but doesn't seem cheery?
							slave.devotion += 10;
							slave.trust -= 10;
						} else {
							r.push(`随着 ${he}`);
							if (canSee(slave)) {
								r.push(`watches,`);
							} else if (canHear(slave)) {
								r.push(`listens,`);
							} else {
								r.push(`stands there,`);
							}
							r.push(`terrified, first one citizen and then the other finishes and steps away. The first arcade inmate's`);
							if (V.seeDicks !== 100) {
								r.push(`pussy`);
							} else {
								r.push(`butt`);
							}
							r.push(`is left looking sore until ${V.arcadeName}'的系统覆盖${himU}以进行快速清洁，而第二名囚犯's asshole`);
							if (V.seeDicks !== 0) {
								r.push(`显然已经被严重使用过，因为那可怜的 ${girlU} 没有可以分担负荷的阴道。`);
							} else {
								r.push(`is loose enough that the machines have to clean up the cum it drools onto the floor.`);
							}
							r.push(`${slave.slaveName} 发出一声重重的抽泣，转向你, <span class="gold">fear suffusing ${him}</span> as ${he} promises to <span class="hotpink">be a good ${girl}.</span>`);
							slave.devotion += 10;
							slave.trust -= 10;
						}
						return r.join(" ");
					},

				});

				if (App.Entity.facilities.arcade.hasFreeSpace || V.arcadeUpgradeFuckdolls > 1) {
					choice({
						linkName: `Send ${him} straight to the Arcade`,
						result(slave) {
							const r = [];
							assignJob(slave, "be confined in the arcade");
							r.push(`你命令`);
							if (V.HeadGirlID === 0) {
								r.push(`another slave`);
							} else {
								r.push(S.HeadGirl.slaveName);
							}
							r.push(`to get ${slave.slaveName} set up in ${V.arcadeName}. 新奴隶不知道什么 ${V.arcadeName} is, not really, and ${he} 也不知道被安置在那里意味着什么。 ${He}'会被关在一个狭小的空间里，与${he}所受的屈辱相差无几's suffered already. It'只有当束缚装置锁定到位时，${he}才'll understand ${his} doom. ${His} 嘴将被强行撬开，呈现在……的一侧墙面上 ${V.arcadeName}, and ${his} 屁股将从另一侧伸出, ${his} 两端的孔洞可供公众发泄。 ${He}'可能直到第一个龟头进入前，都不愿相信真相 ${his} mouth${(slave.vagina > -1) ? `, parts ${his} pussylips,` : ``} or presses against ${his} poor anus.`);
							if (!App.Entity.facilities.arcade.hasFreeSpace) {
								r.push(`Mere`);
								if (V.showInches === 2) {
									r.push(`yards`);
								} else {
									r.push(`meters`);
								}
								r.push(`away, preparations to convert the least appealing Arcade slave into a Fuckdoll begin. As ${slave.slaveName} is broken in by ${his} first customers, ${he}'s blissfully unaware that ${he}'s ${V.arcade} 让新奴隶免遭同样的命运。`);
							}

							return r.join(" ");
						},

					});
				}
			}
			lineBreak();
			p.append(newChild());
		}

		IncreasePCSkills('trading', 0.1);
		if (PC.skill.slaving < 100 && jsRandom(PC.skill.slaving, 100) > 50) {
			IncreasePCSkills('slaving', 0.5);
		} else {
			IncreasePCSkills('slaving', 0.1);
		}

		return el;

		function lineBreak() {
			if (linkArray.length > 0) {
				App.UI.DOM.appendNewElement("div", p, App.UI.DOM.generateLinksStrip(linkArray));
			}
			linkArray = [];
		}

		function applyBrand() {
			if (
				(V.brandDesign.primary === "a racial slur") && // Oh no, will this slur make sense...
				(V.brandDesign.secondary) && // They actually set a backup, so we can care
				(
					(FutureSocieties.isActive('FSSupremacist') && slave.race !== V.arcologies[0].FSSupremacistRace) ||
					(FutureSocieties.isActive('FSSubjugationist') && slave.race === V.arcologies[0].FSSubjugationistRace)
				)
			) {
				// Slur made no sense, use the backup
				App.Medicine.Modification.addBrand(slave, brandTarget, V.brandDesign.secondary);
			} else {
				App.Medicine.Modification.addBrand(slave, brandTarget, V.brandDesign.primary);
			}
			slave.devotion -= 5;
			slave.trust -= 10;
			healthDamage(slave, 10);
		}
	}

	function newChild() {
		let linkArray;
		let p = document.createElement("p");
		if (tankBorn) {
			let interestLine;
			if ((momInterest === "boobs") || (dadInterest === "boobs")) {
				interestLine = document.createElement("div");
				linkArray = [];
				r = [];
				r.push(`You noticed ${his} interest in ${his}`);
				if (momInterest === "boobs" && dadInterest === "boobs") {
					r.push(`parents'`);
				} else if (momInterest === "boobs") {
					r.push(`mother's`);
				} else {
					r.push(`father's`);
				}
				r.push(`massive breasts when ${he} was around them.`);
				p.append(r.join(" "));
				if (slave.geneMods.NCS === 0) {
					if (slave.boobs >= 4000 && V.arcologies[0].FSAssetExpansionistResearch === 1) {
						linkArray.push(
							App.UI.DOM.link(
								`Start ${him} 服用一疗程的超强丰胸药物`,
								() => {
									slave.devotion += 25;
									slave.trust += 20;
									slave.boobs += 500;
									slave.drugs = "hyper breast injections";
									App.Events.refreshEventArt(slave);
									jQuery("#introResult").empty().append(
										`${He} squeals in protest as you inject ${his} 不过，乳房已经接受了第一剂 HA-HGH ${he} changes ${his} 到当天结束时再调整一次 ${he} realizes ${his} breasts are bigger. By the end of the week, ${he}'s <span class="hotpink">deliriously happy</span> over ${his} swollen chest and <span class="mediumaquamarine">hopes</span> 你会让它们长得更大。`
									);
								}
							)
						);
					} else if (slave.boobs < 4000) {
						linkArray.push(
							App.UI.DOM.link(
								`Start ${him} 接受乳房增大药物治疗方案`,
								() => {
									slave.devotion += 15;
									slave.trust += 10;
									slave.boobs += 200;
									slave.drugs = "breast injections";
									App.Events.refreshEventArt(slave);
									jQuery("#introResult").empty().append(
										`${He} squeals in protest as you inject ${his} 不过，乳房倒是用上了第一剂 A-HGH ${he} changes ${his} 本周结束前调整一次 ${he} realizes ${his} 乳房比以前更大了。 ${He}'s <span class="hotpink">deliriously happy</span> that ${his} chest is swelling and <span class="mediumaquamarine">hopes</span> 你会让它们变得更大。`
									);
								}
							)
						);
					} else {
						linkArray.push(
							App.UI.DOM.makeElement("span", `${His} 乳房已经大到基础生长药物不会产生足够明显效果来满足需求了 ${his} curiosity.`)
						);
					}
				}
				if (slave.boobs >= 1000 && V.arcologies[0].FSTransformationFetishistResearch === 1) {
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`Implant a heaving pair of 4000cc fillable implants in ${his} chest`,
							() => {
								slave.devotion += 25;
								slave.trust += 20;
								slave.boobs += 4000;
								slave.boobsImplant += 4000;
								slave.boobsImplantType = "advanced fillable";
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 10);
								if (slave.boobsImplant / slave.boobs >= 0.90) {
									slave.boobShape = "spherical";
									slave.nipples = "flat";
								} else {
									slave.boobShape = "normal";
								}
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} new ridiculous fake tits. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} 自己那对巨乳垂挂在 ${his} stretched chest and <span class="mediumaquamarine">hopes</span> 你打算让它们变得更大，尽管 ${he} is already struggling to keep upright. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`Implant a pair of engorged 7500cc string implants in ${his} chest`,
							() => {
								slave.devotion += 25;
								slave.trust += 25;
								slave.boobs += 7500;
								slave.boobsImplant += 7500;
								slave.boobsImplantType = "string";
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 10);
								if (slave.boobsImplant / slave.boobs >= 0.90) {
									slave.boobShape = "spherical";
									slave.nipples = "flat";
								} else {
									slave.boobShape = "normal";
								}
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} new ridiculous fake tits. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} own pair of monster breasts straining ${his} chest and <span class="mediumaquamarine">bounces cheerfully</span> when ${he}`);
								if (canHear(slave)) {
									r.push(`hears`);
								} else {
									r.push(`discovers`);
								}
								r.push(`they'll keep growing, despite ${his} near inability to stay upright. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
				} else if (slave.boobs < 1000) {
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`Implant a pair of 1000cc fillable implants in ${his} chest`,
							() => {
								slave.devotion += 15;
								slave.trust += 10;
								slave.boobs += 1000;
								slave.boobsImplant += 1000;
								slave.boobsImplantType = "fillable";
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 10);
								if (slave.boobsImplant / slave.boobs >= 0.90) {
									slave.boobShape = "spherical";
									slave.nipples = "flat";
								} else {
									slave.boobShape = "normal";
								}
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} new fake balloons. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} 自己的一对大乳房垂挂在 ${his} chest and <span class="mediumaquamarine">hopes</span> you have plans to make them even bigger. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));

					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`Implant a heavy pair of 1500cc string implants in ${his} chest`,
							() => {
								slave.devotion += 15;
								slave.trust += 15;
								slave.boobs += 1500;
								slave.boobsImplant += 1500;
								slave.boobsImplantType = "string";
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 10);
								if (slave.boobsImplant / slave.boobs >= 0.90) {
									slave.boobShape = "spherical";
									slave.nipples = "flat";
								} else {
									slave.boobShape = "normal";
								}
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} new fake balloons. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} 自己的一对大乳房垂挂在 ${his} chest and <span class="mediumaquamarine">bounces cheerfully</span> when ${he}`);
								if (canHear(slave)) {
									r.push(`hears`);
								} else {
									r.push(`discovers`);
								}
								r.push(`they'll keep growing. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
				} else {
					r.push(
						App.UI.DOM.makeElement("span", `${His} 乳房已经太大了，基础植入物不会产生足够明显的效果来满足 ${his} curiosity.`)
					);
				}
				p.append(App.UI.DOM.generateLinksStrip(linkArray));
				p.append(interestLine);
			}

			if (momInterest === "belly" || dadInterest === "belly") {
				interestLine = document.createElement("div");
				linkArray = [];
				r = [];
				r.push(`You noticed ${his} interest in ${his}`);
				if (momInterest === "belly" && dadInterest === "belly") {
					r.push(`parents'`);
				} else if (momInterest === "belly") {
					r.push(`mother's`);
				} else {
					r.push(`father's`);
				}
				r.push(`rounded middle when ${he} was around them.`);
				interestLine.append(r.join(" "));
				if (isItemAccessible.entry("a huge empathy belly", "bellyAccessory")) {
					linkArray.push(
						App.UI.DOM.link(
							`Give ${him} a big fake belly to wear`,
							() => {
								slave.devotion += 15;
								slave.trust += 15;
								slave.bellyAccessory = "a huge empathy belly";
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`你告诉 ${him} to cover ${his} 眼睛，等你为……去取些东西 ${him}. 拖回你能拿到的最大号共感腹带，你把它套在 ${him}, eliciting a grunt of discomfort. You order ${him} to open ${his} eyes and look ${himself} over. ${He}'s <span class="hotpink">deliriously happy</span> at ${his} huge belly and <span class="mediumaquamarine">bounces cheerfully</span> when ${he}`);
								if (canHear(slave)) {
									r.push(`hears`);
								} else {
									r.push(`discovers`);
								}
								r.push(`${he} can keep it. ${He} 这一天余下的时间里不停撞到东西，费力适应悬挂在 ${his} front.`);
								jQuery("#introResult").empty().append(r.join(" "));
							}
						)
					);
				}
				if (V.arcologies[0].FSTransformationFetishistResearch === 1) {
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`Put ${him} 进入医学昏迷并植入一个 200000cc belly implant in ${his} abdomen`,
							() => {
								slave.devotion += 25;
								slave.trust += 25;
								slave.bellyImplant = 200000;
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 50);
								SetBellySize(slave);
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes from ${his} induced coma, ${he} nearly faints at the`);
								if (canSee(slave)) {
									r.push(`sight`);
								} else {
									r.push(`feeling`);
								}
								r.push(`of ${his} immense middle. ${He}'s <span class="hotpink">deliriously happy</span> at ${his} hugeness and <span class="mediumaquamarine">squirms happily</span> when ${he}`);
								if (canHear(slave)) {
									r.push(`hears`);
								} else {
									r.push(`discovers`);
								}
								r.push(`你可以让它变得更大，尽管它已经几乎和 ${he} is and pins ${him} to the bed ${he} lies upon. As it was an invasive surgery, <span class="health dec">${his} 健康受到了很大影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
				}
				linkArray.push(optionWithNote(
					App.UI.DOM.link(
						`Implant a 2000cc belly implant in ${his} abdomen`,
						() => {
							slave.devotion += 15;
							slave.trust += 15;
							slave.bellyImplant = 2000;
							cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
							surgeryDamage(slave, 10);
							SetBellySize(slave);
							App.Events.refreshEventArt(slave);
							const r = [];
							r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
							if (hasAnyArms(slave)) {
								r.push(`keep ${his} ${hands} off`);
							} else {
								r.push(`stop shaking around`);
							}
							r.push(`${his} new bulbous middle. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} own round belly and <span class="mediumaquamarine">bounces cheerfully</span> when ${he}`);
							if (canHear(slave)) {
								r.push(`hears`);
							} else {
								r.push(`discovers`);
							}
							r.push(`you can make it bigger. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
							jQuery("#introResult").empty().append(r.join(" "));
						}), `This option costs ${cashFormat(V.surgeryCost)}`
				));
				p.append(interestLine);
				p.append(App.UI.DOM.generateLinksStrip(linkArray));
			}

			if ((slave.geneMods.NCS === 0) && ((momInterest === "dick") || (dadInterest === "dick"))) {
				interestLine = document.createElement("div");
				linkArray = [];
				r = [];
				r.push(`You noticed ${his} interest in ${his}`);
				if (momInterest === "dick" && dadInterest === "dick") {
					r.push(`parents'`);
				} else if (momInterest === "dick") {
					r.push(`mother's`);
				} else {
					r.push(`father's`);
				}
				r.push(`enormous cock while ${he} was around them.`);
				interestLine.append(r.join(" "));
				if (slave.dick < 1) {
					App.UI.DOM.makeElement("span", `${He} has no dick of ${his} 自己的，所以你几乎做不了什么来满足 ${his} curiosity.`);
				} else if (slave.dick >= 10 && V.arcologies[0].FSAssetExpansionistResearch === 1) {
					linkArray.push(
						App.UI.DOM.link(
							`Start ${him} 正在接受超强阴茎增长药物的疗程`,
							() => {
								slave.devotion += 25;
								slave.trust += 20;
								slave.dick += 3;
								slave.drugs = "hyper penis enhancement";
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`${He} squeals in protest as you inject ${his} 不过，阴茎已经接受了首剂 HA-HGH ${he} changes ${his} 到当天结束时再调整一次 ${he} realizes ${his} dick feels heavier. By the end of the week, ${he}'s <span class="hotpink">deliriously happy</span> over ${his} meaty cock and <span class="mediumaquamarine">hopes</span> 你会让它长得更大。`);
								jQuery("#introResult").empty().append(r.join(" "));
							}
						)
					);
				} else if (slave.dick < 10) {
					linkArray.push(
						App.UI.DOM.link(
							`Start ${him} 按照阴茎增大药物的疗程`,
							() => {
								slave.devotion += 15;
								slave.trust += 10;
								slave.dick += 1;
								slave.drugs = "penis enhancement";
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`${He} squeals in protest as you inject ${his} 不过，鸡巴已接受第一剂 A-HGH ${he} changes ${his} 本周结束前调整一次 ${he} realizes ${his} 阴茎感觉比之前更沉了。 ${He}'s <span class="hotpink">deliriously happy</span> that ${his} penis is steadily growing and <span class="mediumaquamarine">hopes</span> you'll make it even larger.`);
								jQuery("#introResult").empty().append(r.join(" "));
							}
						)
					);
				} else {
					r.push(
						App.UI.DOM.makeElement("span", `${His} 阴茎已经太大了，基础生长药物不会产生足够明显的效果来满足 ${his} curiosity.`)
					);
				}
				p.append(interestLine);
				p.append(App.UI.DOM.generateLinksStrip(linkArray));
			}

			if ((slave.geneMods.NCS === 0) && ((momInterest === "balls") || (dadInterest === "balls"))) {
				interestLine = document.createElement("div");
				linkArray = [];
				r = [];
				r.push(`You noticed ${his} interest in ${his}`);
				if (momInterest === "balls" && dadInterest === "balls") {
					r.push(`parents'`);
				} else if (momInterest === "balls") {
					r.push(`mother's`);
				} else {
					r.push(`father's`);
				}
				r.push(`pendulous testicles while ${he} was around them.`);
				interestLine.append(r.join(" "));
				if (slave.balls < 1) {
					App.UI.DOM.makeElement("span", `${He} has no balls of ${his} 自己的，所以你几乎做不了什么来满足 ${his} curiosity.`);
				} else if (slave.balls >= 6 && V.arcologies[0].FSAssetExpansionistResearch === 1) {
					linkArray.push(
						App.UI.DOM.link(
							`Start ${him} 正在接受超强睾丸生长药物疗程`,
							() => {
								slave.devotion += 25;
								slave.trust += 20;
								slave.balls += 10;
								slave.drugs = "hyper testicle enhancement";
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`${He} squeals in protest as you inject ${his} 不过，睾丸已经接受了第一剂 HA-HGH ${he} changes ${his} 到当天结束时再调整一次 ${he} realizes ${his} nuts feel heavier. By the end of the week, ${he}'s <span class="hotpink">deliriously happy</span> over ${his} swollen balls and <span class="mediumaquamarine">hopes</span> 你会让它们长得更大。`);
								jQuery("#introResult").empty().append(r.join(" "));
							}
						)
					);
				} else if (slave.balls < 6) {
					linkArray.push(
						App.UI.DOM.link(
							`Start ${him} 正在服用促进睾丸生长的药物疗程`,
							() => {
								slave.devotion += 15;
								slave.trust += 10;
								slave.balls += 1;
								slave.drugs = "testicle enhancement";
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`${He} squeals in protest as you inject ${his} 不过，睾丸倒是注射了第一剂A-HGH ${he} changes ${his} 本周结束前调整一次 ${he} realizes ${his} 蛋蛋感觉比以前更沉重、更胀满了。 ${He}'s <span class="hotpink">deliriously happy</span> that ${his} balls are steadily swelling and <span class="mediumaquamarine">hopes</span> 你会让它们变得更大。`);
								jQuery("#introResult").empty().append(r.join(" "));
							}
						)
					);
				} else {
					r.push(
						App.UI.DOM.makeElement("span", `${His} balls are already so huge that basic growth drugs will not have a noticeable enough effect to sate ${his} curiosity.`)
					);
				}
				p.append(interestLine);
				p.append(App.UI.DOM.generateLinksStrip(linkArray));
			}

			if ((momInterest === "hips") || (dadInterest === "hips")) {
				interestLine = document.createElement("div");
				linkArray = [];
				r = [];
				r.push(`You noticed ${his} interest in ${his}`);
				if (momInterest === "hips" && dadInterest === "hips") {
					r.push(`parents'`);
				} else if (momInterest === "hips") {
					r.push(`mother's`);
				} else {
					r.push(`father's`);
				}
				r.push(`door jamming hips while ${he} was around them.`);
				interestLine.append(r.join(" "));
				if (slave.hips === 2 && V.surgeryUpgrade === 1) {
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`Surgically widen ${his} hips`,
							() => {
								slave.devotion += 15;
								slave.trust += 15;
								slave.hips += 1;
								slave.hipsImplant = 1;
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 40);
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} wide hips, especially since ${he} 搞不懂该怎么带着他们翻身。 ${He}'s <span class="hotpink">deliriously happy</span> that ${he} is ridiculously wide and <span class="mediumaquamarine">wiggles ${his} door-jammers cheerfully</span> at you whenever ${he} gets the chance. Since the surgery was invasive, <span class="health dec">${his} 健康受到了很大影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
				} else if (slave.hips < 2) {
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`Surgically widen ${his} hips`,
							() => {
								slave.devotion += 15;
								slave.trust += 15;
								slave.hips += 1;
								slave.hipsImplant = 1;
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 40);
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} wide hips. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} is wider than ever and <span class="mediumaquamarine">wiggles ${his} hips cheerfully</span> at you whenever ${he} gets the chance. Since the surgery was invasive, <span class="health dec">${his} 健康受到了很大影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
				} else {
					r.push(
						App.UI.DOM.makeElement("span", `你的手术室没有配备加宽设备 ${his} hips further.`)
					);
				}
				p.append(interestLine);
				p.append(App.UI.DOM.generateLinksStrip(linkArray));
			}

			if ((momInterest === "butt") || (dadInterest === "butt")) {
				interestLine = document.createElement("div");
				linkArray = [];
				r = [];
				r.push(`You noticed ${his} interest in ${his}`);
				if (momInterest === "butt" && dadInterest === "butt") {
					r.push(`parents'`);
				} else if (momInterest === "butt") {
					r.push(`mother's`);
				} else {
					r.push(`father's`);
				}
				r.push(`ever-jiggling ass while ${he} was around them.`);
				interestLine.append(r.join(" "));
				if (slave.geneMods.NCS === 0) {
					if (slave.butt >= 10 && V.arcologies[0].FSAssetExpansionistResearch === 1) {
						linkArray.push(
							App.UI.DOM.link(
								`Start ${him} 正在接受超强丰臀药物疗程`,
								() => {
									slave.devotion += 25;
									slave.trust += 20;
									slave.butt += 3;
									slave.drugs = "hyper butt injections";
									App.Events.refreshEventArt(slave);
									const r = [];
									r.push(`${He} squeals in protest as you inject ${his} 不过臀部在首次注射 HA-HGH 后 ${he} changes ${his} 到当天结束时再调整一次 ${he} realizes ${his} butt is larger than ever. By the end of the week, ${he}'s <span class="hotpink">deliriously happy</span> over ${his} swollen rear and <span class="mediumaquamarine">hopes</span> 你会让它长得更大。`);
									jQuery("#introResult").empty().append(r.join(" "));
								},
							)
						);
					} else if (slave.butt < 10) {
						linkArray.push(
							App.UI.DOM.link(
								`Start ${him} 正在接受丰臀药物疗程`,
								() => {
									slave.devotion += 15;
									slave.trust += 10;
									slave.butt += 1;
									slave.drugs = "butt injections";
									App.Events.refreshEventArt(slave);
									const r = [];
									r.push(`${He} squeals in protest as you inject ${his} 不过，是在屁股上注射第一剂A-HGH就是了 ${he} changes ${his} 本周结束前调整一次 ${he} realizes ${his} butt is bigger than before. ${He}'s <span class="hotpink">deliriously happy</span> that ${his} rear is swelling and <span class="mediumaquamarine">hopes</span> you'll make it even larger.`);
									jQuery("#introResult").empty().append(r.join(" "));
								},
							)
						);
					} else {
						r.push(
							App.UI.DOM.makeElement("span", `${His} butt is already so huge that basic growth drugs will not have a noticeable enough effect to sate ${his} curiosity.`)
						);
					}
				}
				if (slave.butt >= 6 && V.arcologies[0].FSTransformationFetishistResearch === 1) {
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`为其植入一对丰满的可填充植入物 ${his} rear`,
							() => {
								slave.devotion += 25;
								slave.trust += 20;
								slave.butt += 8;
								slave.buttImplant += 8;
								slave.buttImplantType = "advanced fillable";
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 10);
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} new ridiculous fake ass, not that ${he} has much choice, since it has ${him} pinned to the bed. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} 自己那一对巨大的臀瓣从……鼓胀膨出 ${his} bottom and <span class="mediumaquamarine">hopes</span> 你打算让它们变得更大，尽管 ${he} is already struggling to escape from under them. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
				} else if (slave.butt < 6) {
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`植入一对可填充的植入物于 ${his} rear`,
							() => {
								slave.devotion += 15;
								slave.trust += 10;
								slave.butt += 2;
								slave.buttImplant += 2;
								slave.buttImplantType = "fillable";
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 10);
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} new fake bottom. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} 自己的一对大屁股垂挂在 ${his} rear and <span class="mediumaquamarine">hopes</span> you have plans to make them even bigger. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
					linkArray.push(optionWithNote(
						App.UI.DOM.link(
							`向体内植入一对重型绳状植入物 ${his} rear`,
							() => {
								slave.devotion += 15;
								slave.trust += 15;
								slave.butt += 3;
								slave.buttImplant += 3;
								slave.buttImplantType = "string";
								cashX(forceNeg(V.surgeryCost), "slaveSurgery", slave);
								surgeryDamage(slave, 10);
								App.Events.refreshEventArt(slave);
								const r = [];
								r.push(`You escort ${him} to the remote surgery, strap ${him} in, and put ${him} under. When ${he} awakes, ${he} can't`);
								if (hasAnyArms(slave)) {
									r.push(`keep ${his} ${hands} off`);
								} else {
									r.push(`stop shaking around`);
								}
								r.push(`${his} new fake bottom. ${He}'s <span class="hotpink">deliriously happy</span> that ${he} has ${his} 自己的一对大屁股垂挂在 ${his} rear and <span class="mediumaquamarine">bounces them cheerfully</span> when ${he}`);
								if (canHear(slave)) {
									r.push(`hears`);
								} else {
									r.push(`discovers`);
								}
								r.push(`they'll keep growing. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`);
								jQuery("#introResult").empty().append(r.join(" "));
							}), `This option costs ${cashFormat(V.surgeryCost)}`
					));
				} else {
					r.push(
						App.UI.DOM.makeElement("span", `${His} butt is already so large that basic implants will not have a noticeable enough effect to sate ${his} curiosity.`)
					);
				}
				p.append(interestLine);
				p.append(App.UI.DOM.generateLinksStrip(linkArray));
			}
		}
		return p;
	}

	/**
	 * @param {HTMLAnchorElement} link
	 * @param {string} note
	 */
	function optionWithNote(link, note) {
		const f = new DocumentFragment();
		f.append(link, " ");
		App.Events.addNode(f, [note], "span", "note");
		return f;
	}
};
