// cSpell:ignore infantilize, girliness

/**
 * @param {FC.ReportSlave} slave
 * @returns {DocumentFragment}
 */
App.SlaveAssignment.liveWithHG = function saliveWithHG(slave) {
	const el = new DocumentFragment();
	/** @type {string[]} */
	const r = [];

	const {
		he, him, his, himself, girl, He, wife
	} = getPronouns(slave);
	const {
		he2, him2, his2, himself2, He2, His2, wife2
	} = getPronouns(S.HeadGirl).appendSuffix("2");

	const arcology = V.arcologies[0];
	const arcologyInfo = new App.Utils.Arcology(arcology);

	let oralUse = 0;
	let analUse = 0;
	let vaginalUse = 0;
	let mammaryUse = 0;
	let penetrativeUse = 0;
	let cervixPump = 0;

	// these three get set first, but we save the output for later
	const dietText = HGSetsDiet(slave, S.HeadGirl);
	const hormoneText = V.HGSuiteHormones !== 0 ? HGSetsHormones(slave, S.HeadGirl) : [];
	const drugText = HGSetsDrugs(slave, S.HeadGirl);

	HGSetsLivingConditions(slave, S.HeadGirl);
	slaveAssistsHG(slave, S.HeadGirl);
	HGSlaveTreatment(slave, S.HeadGirl);
	slaveHGRelations(slave, S.HeadGirl);
	HGTrainsSlave(slave, S.HeadGirl);
	if (canPenetrate(S.HeadGirl)) { // Clit pen/strap-on won't stretch
		HGStretchesHoles(slave, S.HeadGirl);
	}
	if (V.seePreg !== 0) {
		HGManagesPregnancy(slave, S.HeadGirl);
	}
	if (slave.devotion > 50) {
		HGCausesFetish(slave, S.HeadGirl);
	}
	HGSexualSatiation(slave, S.HeadGirl);
	HGManagesTiredness(slave, S.HeadGirl);
	HGDressesSlave(slave, S.HeadGirl);
	if (S.HeadGirl.energy > 95) {
		narcissistHG(slave, S.HeadGirl);
	}
	r.push(...dietText, ...hormoneText, ...drugText);
	if (V.HGSuiteSurgery !== 0 && slave.indentureRestrictions < 1) {
		HGArrangesSurgery(slave, S.HeadGirl);
	}
	HGEnjoyment(slave, S.HeadGirl);
	App.Events.addNode(el, r);

	slaveReport(slave, el);
	return el;

	/** @returns {1 | 2 | 3 | 4} */
	function getHGTastes() {
		if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
			return 1;
		} else if (arcologyInfo.fsActive('FSRepopulationFocus')) {
			return 4;
		} else if (arcologyInfo.fsActive('FSBodyPurist')) {
			return 1;
		} else if (arcologyInfo.fsActive('FSDegradationist')) {
			return 3;
		} else if (arcologyInfo.fsActive('FSAssetExpansionist')) {
			return 3;
		} else if (arcologyInfo.fsActive('FSTransformationFetishist')) {
			return 3;
		}
		return 2;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 * @returns {string[]}
	 */
	function HGSetsDiet(slave, HG) {
		const t = [];
		if ((arcology.FSRepopulationFocusPregPolicy === 1 || (!arcologyInfo.fsActive('FSRestart') && HG.fetish === Fetish.PREGNANCY)) && canImpreg(slave, HG, true) && V.dietFertility === 1) {
			t.push(`${HG.slaveName}认为${slave.slaveName}的肚子可以再大一些`);
			if (arcology.FSRepopulationFocusPregPolicy) {
				t.push(`自从怀孕以来 ${girl}s 在你的生态建筑中风靡一时`);
			}
			if (slave.diet !== Diet.FERTILITY) {
				t.push(`并指派 ${him} 促进排卵的饮食。`);
				slave.diet = Diet.FERTILITY;
			} else {
				t.push(`并让${him}保持${his}生育饮食。`);
			}
		} else if ((slave.weight < 130 && arcology.FSHedonisticDecadence >= 20) || (slave.weight < -10)) {
			t.push(`${HG.slaveName}认为${slave.slaveName}可以稍微增加点体重`);
			if (arcology.FSHedonisticDecadence >= 20) {
				t.push(`自从丰腴以来 ${girl}s 在你的生态建筑中风靡一时`);
			}
			if (slave.diet !== Diet.FATTEN) {
				t.push(`并指派 ${him}一种增肥饮食 ${him} 起来。`);
				slave.diet = Diet.FATTEN;
			} else {
				t.push(`并让${him}保持${his}增肥饮食。`);
			}
		} else if (slave.weight > 30 && !arcologyInfo.fsActive('FSHedonisticDecadence')) {
			t.push(`${HG.slaveName}认为${slave.slaveName}有点太胖了`);
			if (slave.diet !== Diet.RESTRICTED) {
				t.push(`并让${him}节食。`);
				slave.diet = Diet.RESTRICTED;
			} else {
				t.push(`并让${him}保持${his}饮食。`);
			}
		} else if (((slave.muscles <= 95 && ((arcology.FSPhysicalIdealist > 0 && arcology.FSPhysicalIdealistLaw === 0) || (HG.fetish === Fetish.SUBMISSIVE || HG.fetish === Fetish.MASOCHIST))) || (slave.muscles <= 45 && (!arcologyInfo.fsActive('FSPhysicalIdealist') && arcology.FSPhysicalIdealistLaw === 1)) || slave.muscles <= 5) && !isAmputee(slave)) {
			t.push(`${HG.slaveName}认为 ${slave.slaveName}`);
			if (HG.fetish === Fetish.SUBMISSIVE && HG.fetishKnown === 1) {
				t.push(`可以拥有更大的肌肉，以便更好地支配 ${him2}在床上 `);
			} else if (HG.fetish === Fetish.MASOCHIST && HG.fetishKnown === 1) {
				t.push(`可以拥有更大的肌肉，以便更好地打屁股 ${him2}`);
			} else if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
				t.push(`可以拥有更大的肌肉，以支持你的社会目标`);
			} else {
				t.push(`需要一点肌肉`);
			}
			if (slave.diet !== Diet.MUSCLE) {
				t.push(`并让${him}进行高强度锻炼。`);
				slave.diet = Diet.MUSCLE;
			} else {
				t.push(`并让${him}继续锻炼。`);
			}
		} else if (slave.balls > 0 && HG.fetish === Fetish.CUMSLUT && V.cumProDiet === 1) {
			t.push(`${HG.slaveName}`);
			if (HG.fetishKnown === 1) {
				t.push(`喜欢精液，`);
			} else {
				t.push(`似乎对射精感到有趣，`);
			}
			t.push(`so ${he2}`);
			if (slave.diet !== Diet.CUM) {
				t.push(`puts`);
				slave.diet = Diet.CUM;
			} else {
				t.push(`keeps`);
			}
			t.push(`${slave.slaveName}正在采用旨在让${him}射精更猛烈、更有力的饮食。`);
		} else {
			t.push(`${HG.slaveName}认为${slave.slaveName}目前的状态很好`);
			if (slave.diet !== Diet.HEALTHY) {
				t.push(`并让${him}保持正常饮食。`);
				slave.diet = Diet.HEALTHY;
			} else {
				t.push(`并让${him}保持${his}健康的饮食。`);
			}
		}
		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 * @returns {string[]}
	 */
	function HGSetsHormones(slave, HG) {
		const t = [];
		// Room for expansion
		if (slave.indentureRestrictions > 1) {
			t.push(`${HG.slaveName} 放置 ${slave.slaveName}由于女性荷尔蒙，自从 ${he2}期待 ${him} 扮演顺从的女性化伴侣。`);
			slave.hormones = 1;
		} else {
			t.push(`${HG.slaveName} 放置 ${slave.slaveName}在大量使用女性荷尔蒙，因为@${he2}期待 ${him} 扮演顺从的女性化伴侣。`);
			slave.hormones = 2;
		}
		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 * @returns {string[]}
	 */
	function HGSetsDrugs(slave, HG) {
		const t = [];
		if (V.HGSuiteDrugs !== 0) {
			if (slave.health.condition < 60) {
				t.push(`${HG.slaveName}给予@${slave.slaveName}治疗药物，因为@${he2} 想要一个光彩照人的健康生活伴侣。`);
				slave.curatives = 2;
			}
			// default state, unless the HG decides she needs (and can have) something else
			slave.drugs = Drug.NONE;
			if (slave.indentureRestrictions < 2) {
				if (slave.lips <= 20) {
					t.push(`${HG.slaveName}给予@${slave.slaveName}唇部注射，因为@${he2} 想要用丰满诱人的嘴唇为其口交。`);
					slave.drugs = Drug.GROWLIP;
				} else if (arcology.FSSlaveProfessionalismResearch === 1 && V.HGSuiteEquality !== 0 && canImproveIntelligence(slave)) {
					t.push(`${HG.slaveName}给予@${slave.slaveName}精神兴奋剂，因为@${him} 变得更聪明对他们双方都有好处，当 ${he}负责。`);
					slave.drugs = Drug.PSYCHOSTIM;
				} else if (HG.fetish === Fetish.BUTTSLUT && arcology.FSAssetExpansionistResearch === 1 && slave.butt < 18) {
					t.push(`${HG.slaveName}给予@${slave.slaveName}臀部注射，因为@${he2} 从未想过能操到这么大的屁股 ${his} 是。`);
					slave.drugs = Drug.HYPERBUTT;
				} else if (HG.fetish === Fetish.BUTTSLUT && arcology.FSAssetExpansionistResearch === 1 && slave.butt < 8) {
					t.push(`${HG.slaveName}给${slave.slaveName}注射丰臀针，因为${he2}喜欢在${he2}操屁股时有个舒服的肉垫。`);
					slave.drugs = Drug.GROWBUTT;
				} else if (HG.fetish === Fetish.CUMSLUT && arcology.FSAssetExpansionistResearch === 1 && slave.balls < 100 && slave.balls > 0 && slave.dick > 0) {
					t.push(`${HG.slaveName}给${slave.slaveName}注射超强睾丸针，因为${he2}`);
					if (HG.fetishKnown === 1) {
						t.push(`想要在精液之河里畅游。`);
					} else {
						t.push(`喜欢看精液的量能有多大 ${slave.slaveName}可以吹气。`);
					}
					slave.drugs = Drug.HYPERTESTICLE;
				} else if (HG.fetish === Fetish.CUMSLUT && slave.balls < 10 && slave.balls > 0 && slave.dick > 0) {
					t.push(`${HG.slaveName}给${slave.slaveName}注射睾丸素，因为${he2}想让${slave.slaveName}射出更多精液。`);
					slave.drugs = Drug.GROWTESTICLE;
				} else if ((HG.fetish === Fetish.MASOCHIST || HG.fetish === Fetish.SUBMISSIVE) && canImproveHeight(slave)) {
					t.push(`${HG.slaveName}`);
					if (HG.fetishKnown === 1) {
						t.push(`潜意识里需要被最高大、最强壮的人伤害 ${girl} 可能，`);
					} else {
						t.push(`觉得${slave.slaveName}太矮了，`);
					}
					t.push(`因此${he2}给${slave.slaveName}注射生长刺激剂，让${him}长得更高。`);
					slave.drugs = Drug.GROWTHSTIM;
				} else if (HG.fetish === Fetish.BOOBS && slave.boobs < 15000) {
					t.push(`${HG.slaveName}给予@${slave.slaveName}`);
					if (arcology.FSAssetExpansionistResearch === 1) {
						slave.drugs = Drug.HYPERBREAST;
					} else {
						slave.drugs = Drug.GROWBREAST;
					}
					t.push(`${slave.drugs},`);
					if (HG.fetishKnown === 1) {
						t.push(`自从 ${he2}'担心胸部不存在“太大”这回事。`);
					} else {
						t.push(`渴望看看到底能有多少胸部 ${slave.slaveName} 能处理。`);
					}
				} else if (canImpreg(slave, HG, true) && !arcologyInfo.fsActive('FSRestart') && (getHGTastes() === 4 || HG.fetish === Fetish.PREGNANCY)) {
					t.push(`${HG.slaveName}给${slave.slaveName}服用助孕剂，因为${he2}想看到${slave.slaveName}怀上孩子。`);
					slave.drugs = Drug.FERTILITY;
				} else if (arcology.FSRepopulationFocusPregPolicy === 1 && canImpreg(slave, HG, true)) {
					t.push(`${HG.slaveName}给予@${slave.slaveName} 生育强化剂，因为怀孕很受欢迎，而且 ${he2} 想要 ${slave.slaveName} 看起来性感。`);
					slave.drugs = Drug.FERTILITY;
				} else if (getHGTastes() > 1) {
					// need to consider things here
					if (slave.lips <= 70) {
						t.push(`${HG.slaveName}给${slave.slaveName}注射丰唇针，因为${he2}认为${slave.slaveName}的嘴唇应该大得让${he}几乎无法说话。`);
						slave.drugs = Drug.GROWLIP;
					} else if (slave.boobs > (125 * Math.pow(slave.butt, 2))) {
						t.push(`${HG.slaveName} 给 ${slave.slaveName} 打臀部针剂，因为 ${he2} 喜欢曲线，认为 ${slave.slaveName} 的屁股最需要改善。`);
						slave.drugs = Drug.GROWBUTT;
					} else {
						t.push(`${HG.slaveName} 给 ${slave.slaveName} 打胸部针剂，因为 ${he2} 喜欢曲线，认为 ${slave.slaveName} 的胸部最需要改善。`);
						slave.drugs = Drug.GROWBREAST;
					}
				}
			}
		} else {
			if (slave.health.condition < 90) {
				t.push(`${HG.slaveName} 给 ${slave.slaveName} 使用治疗药物，因为 ${his2} 的助手还能更健康。`);
				slave.curatives = 2;
			}
		}
		return t;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGSetsLivingConditions(slave, HG) {
		// Room for expansion
		if (slave.rules.living !== "luxurious") {
			slave.rules.living = "luxurious";
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function slaveAssistsHG(slave, HG) {
		if (slave.devotion > 20) {
			if (App.EndWeek.saVars.HGSlaveSuccess) {
				r.push(`照顾你的女学生会主席 ${SlaveFullName(HG)} 在家和性方面，使 ${him2} 能够投入更多 ${his2} 该去照顾你的其他奴隶了。`);
			} else {
				r.push(`做${his} 最好照顾好你的首席女孩 ${SlaveFullName(HG)} 在家务和性方面，但腾不出多少 ${his2} 本周的时间。`);
			}
		} else if (slave.trust < -20) {
			if (App.EndWeek.saVars.HGSlaveSuccess) {
				r.push(`服从班长 ${SlaveFullName(HG)} 在家和性方面，使 ${him2} 能够投入更多 ${his2} 该去照顾你的其他奴隶了。`);
			} else {
				r.push(`试图照顾你的女班长 ${SlaveFullName(HG)} 在家务和性方面，但腾不出多少 ${his2} 本周的时间。`);
			}
		} else {
			if (App.EndWeek.saVars.HGSlaveSuccess) {
				r.push(`抵抗班长 ${SlaveFullName(HG)}'的家务与性用途，但仍能使 ${him2} 能够投入更多 ${his2} 该去照顾你的其他奴隶了。`);
			} else {
				r.push(`抵抗班长 ${SlaveFullName(HG)}'用于家务和性用途，而且不't free up much of ${his2} 本周的时间。`);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGSlaveTreatment(slave, HG) {
		if (HG.fetish === Fetish.SADIST && HG.fetishStrength > 60) {
			if (HG.fetishKnown === 1) {
				r.push(`自从 ${HG.slaveName} 是一个虐待狂，可怜的 ${slave.slaveName} 过着充满恐惧与痛苦的生活。`);
			} else {
				r.push(`既然有一个属于 ${his2} 自己的玩具可以弄坏，${HG.slaveName} <span class="fetish gain">将 ${his2} 施虐的一面</span>发泄在可怜的 ${slave.slaveName} 身上。`);
				HG.fetishKnown = 1;
			}
			if (slave.energy > 95) {
				r.push(`尽管很艰难，${he} 还是设法在作为受虐奴隶时找到了 <span class="devotion inc">性满足</span>。`);
				slave.devotion += 4;
				slave.need = 0;
			} else if (slave.fetish === Fetish.MASOCHIST) {
				if (slave.fetishKnown === 1) {
					if (slave.fetishStrength > 95) {
						r.push(`${He} 在作为受虐奴隶时找到了深切的 <span class="devotion inc">性满足</span>。`);
						slave.devotion += 4;
					} else {
						r.push(`这迫使 ${him} 在 <span class="fetish inc">更深的受虐倾向</span> 中寻求慰藉。`);
						slave.fetishStrength += 4;
					}
				} else {
					r.push(`说来奇怪， ${he}似乎觉得这很有趣；<span class="fetish gain">${he}'s a natural masochist.</span>`);
					slave.fetishKnown = 1;
				}
				slave.need = 0;
			} else if (slave.devotion < -20) {
				r.push(`这迅速让 ${him} 心中充满 <span class="devotion dec">仇恨</span> 和 <span class="trust dec">恐惧。</span>`);
				slave.devotion -= 10;
				slave.trust -= 10;
			} else if (slave.devotion > 20) {
				r.push(`这让 ${him} 心中充满 <span class="devotion dec">怨恨</span> 和 <span class="trust dec">恐惧。</span>`);
				slave.devotion -= 5;
				slave.trust -= 5;
			}
		} else if (slave.devotion < -20) {
			if (slave.trust >= -20) {
				r.push(`自从 ${he}尚未服从，${HG.slaveName} <span class="trust dec">惩罚</span> ${him}持续地，训练 ${him} 要么做一个像样的助手，要么承受痛苦。`);
				slave.trust -= 5;
			} else {
				r.push(`自从 ${he}尚未被适当地打破至奴隶状态，${HG.slaveName}训练${him}以成为<span class="devotion inc">服从的</span>或承受痛苦。`);
				slave.devotion += 5;
			}
		} else if (slave.devotion <= 20) {
			r.push(`自从 ${he}尚未训练良好，${HG.slaveName}指导${him}<span class="devoting inc">训练</span>${him} 要成为一个合格的助手。`);
			slave.devotion += 4;
		} else if (slave.devotion <= 50) {
			r.push(`自从 ${he} 还不是一位忠实的奴隶， ${HG.slaveName} 与 ${him}<span class="devotion inc">训练</span>${him} 要成为一个好的助手。`);
			slave.devotion += 2;
		} else {
			r.push(`自从 ${he} 是一位忠实的助手， ${HG.slaveName}<span class="devotion inc">表扬</span> 和鼓励${him}.`);
			slave.devotion += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function slaveHGRelations(slave, HG) {
		if (HG.rivalry !== 0 && HG.rivalryTarget === slave.ID) {
			r.push(`${HG.slaveName} <span class="rivalry dec">解决了 ${him2} 与 ${slave.slaveName} 之间的竞争</span>，主要是靠每当 ${he} 惹麻烦时就狠狠惩罚 ${slave.slaveName} 这一权宜之计。`);
			HG.rivalry = 0;
			HG.rivalryTarget = 0;
			slave.rivalry = 0;
			slave.rivalryTarget = 0;
		} else if (HG.relationship === 0) {
			if (areRelated(slave, HG) && V.seeIncest === 1) {
				r.push(`${HG.slaveName}`);
				if (HG.devotion > 95) {
					r.push(`对奴隶制的种种反常已如此习以为常，以至于 ${he2} <span class="devotion inc">享受</span> 由 ${his2}`);
					HG.devotion += 1;
				} else if (HG.sexualQuirk === SexualQuirk.PERVERT) {
					r.push(`如此变态，以至于 ${he2} <span class="devotion inc">享受</span> 由 ${his2} 提供性服务的前景`);
					HG.devotion += 1;
				} else if (HG.behavioralQuirk === BehavioralQuirk.SINFUL) {
					r.push(`如此罪孽深重，以至于 ${he2} 毫无怨言地接受来自 ${his2} 的性服务`);
				} else if (HG.devotion > 60) {
					r.push(`如此忠于你，以至于 ${he2} 接受……的前景`);
				} else {
					r.push(`is somewhat <span class="devotion dec">disturbed</span> 被来自……提供性服务的前景 ${his2}`);
					HG.devotion -= 2;
				}
				r.push(`${relativeTerm(HG, slave)}. ${slave.slaveName}`);
				if (slave.devotion > 95) {
					r.push(`对奴隶制的种种反常已如此习以为常，以至于 ${he} <span class="devotion inc">享受</span> 为 ${his}`);
					slave.devotion += 1;
				} else if (slave.sexualQuirk === SexualQuirk.PERVERT) {
					r.push(`如此变态，以至于 ${he} <span class="devotion inc">享受</span> 为 ${his} 提供性服务的念头`);
					slave.devotion += 1;
				} else if (slave.behavioralQuirk === BehavioralQuirk.SINFUL) {
					r.push(`罪孽深重到 ${he} 毫无怨言地接受以性服务 ${his}`);
				} else if (slave.devotion > 60) {
					r.push(`如此忠于你，以至于 ${he} 接受为 ${his} 提供性服务的前景`);
				} else if (slave.devotion > 40) {
					r.push(`对为 ${his}对提供性服务的前景感到有些 <span class="devotion dec">不安</span>`);
					slave.devotion -= 2;
				} else if (slave.devotion > 20) {
					r.push(`对性服务${his}的前景感到<span class="devotion dec">不安</span>`);
					slave.devotion -= 4;
				} else if (slave.devotion >= -20) {
					r.push(`对性服务${his}的前景感到<span class="devotion dec">强烈不安</span>`);
					slave.devotion -= 5;
				} else {
					r.push(`对性服务${his}的前景感到<span class="devotion dec">厌恶</span>`);
					slave.devotion -= 10;
				}
				r.push(`${relativeTerm(slave, HG)}.`);
			}
			if (HG.rules.relationship !== 'restrictive' && slave.rules.relationship !== 'restrictive') {
				if (slave.relationship === 0 && slave.devotion > 20) {
					r.push(`${slave.slaveName}经常见到${HG.slaveName}，并尽${his}最大努力<span class="relationship">成为${his2}的朋友。</span>`);
					HG.relationship = 1;
					HG.relationshipTarget = slave.ID;
					slave.relationship = 1;
					slave.relationshipTarget = V.HeadGirlID;
				} else if (slave.relationship === -2 && slave.devotion > 20 && slave.devotion < 50) {
					r.push(`${slave.slaveName}看到 ${HG.slaveName}看到的不仅仅是 ${he} 看见你，并开始对你热络起来 ${him2}而不是你，<span class="relationship">成为${his2}朋友.</span>`);
					HG.relationship = 1;
					HG.relationshipTarget = slave.ID;
					slave.relationship = 1;
					slave.relationshipTarget = V.HeadGirlID;
				} else if (slave.relationship !== 5 && slave.relationship > 0 && slave.relationshipTarget !== V.HeadGirlID) {
					const friend = getSlave(slave.relationshipTarget);
					r.push(`${slave.slaveName}作为${HG.slaveName}的母狗，知道${friend.slaveName}无法与首席女孩竞争，因此<span class="relationship dec">两人的关系逐渐淡化。</span>`);
					slave.relationship = 0;
					slave.relationshipTarget = 0;
					friend.relationship = 0;
					friend.relationshipTarget = 0;
				}
			}
		} else {
			if (HG.relationshipTarget === slave.ID) {
				if (areRelated(HG, slave) && V.seeIncest === 0) {
					if (HG.rules.relationship !== 'restrictive' && slave.rules.relationship !== 'restrictive') {
						if (slave.relationship < 2) {
							r.push(`自从 ${HG.slaveName}和 ${slave.slaveName}已经是朋友，他们<span class="trust inc">感激</span>你允许他们成为朋友。在共处了这么久之后，他们很快开始认为彼此是<span class="relationship">最好的朋友。</span>`);
							slave.trust += 1;
							HG.trust += 1;
							HG.relationship = 2;
							HG.relationshipTarget = slave.ID;
							slave.relationship = 2;
							slave.relationshipTarget = V.HeadGirlID;
						} else {
							r.push(`自从 ${HG.slaveName}和 ${slave.slaveName}已经是最好的朋友，他们<span class="devotion inc">享受</span>在一起度过时光，并且<span class="trust inc">感激</span>你的允许。`);
							slave.trust += 2;
							slave.devotion += 2;
							HG.trust += 2;
							HG.devotion += 2;
						}
					}
				} else {
					if (HG.rules.relationship === 'permissive' && slave.rules.relationship === 'permissive') {
						if (slave.relationship <= 2) {
							r.push(`自从 ${HG.slaveName}和 ${slave.slaveName}已经是朋友，他们<span class="trust inc">感激</span>你允许他们成为朋友。在共处了几个夜晚之后，他们开始认为彼此是<span class="relationship">有好处的朋友。</span>`);
							slave.trust += 1;
							HG.trust += 1;
							HG.relationship = 3;
							HG.relationshipTarget = slave.ID;
							slave.relationship = 3;
							slave.relationshipTarget = V.HeadGirlID;
						} else if (slave.relationship <= 3) {
							r.push(`自从 ${HG.slaveName}和 ${slave.slaveName}已经是恋人，他们都<span class="devotion inc">享受</span>一起生活，并且<span class="trust inc">感激</span>你允许他们一起生活。在共同生活了几天之后，他们的情感也更加亲密，开始认为彼此是<span class="relationship">恋人。</span>`);
							slave.trust += 2;
							slave.devotion += 2;
							HG.trust += 2;
							HG.devotion += 2;
							HG.relationship = 4;
							HG.relationshipTarget = slave.ID;
							slave.relationship = 4;
							slave.relationshipTarget = V.HeadGirlID;
						} else if (slave.relationship <= 4) {
							if (HG.fetishStrength <= 60 && HG.fetish === Fetish.SADIST && slave.fetish !== Fetish.MASOCHIST) {
								if (HG.fetishKnown === 1) {
									r.push(`由于他们的关系非常虐待性，只有 ${HG.slaveName} <span class="devotion inc">享受</span>一起生活与${slave.slaveName}.`);
								} else {
									r.push(`结果发现两人的关系<span class="fetish gain">相当虐待，</span>因此只有${HG.slaveName}能从与${slave.slaveName}同居中获得任何<span class="devotion inc">享受</span>。`);
								}
								HG.devotion += 3;
								slave.devotion -= 5;
								slave.trust -= 5;
							} else {
								r.push(`自从 ${HG.slaveName}和 ${slave.slaveName}是恋人，他们<span class="devotion inc">享受</span>同居生活，并对您鼓励这件事<span class="trust inc">感激</span>。`);
								HG.devotion += 3;
								slave.devotion += 3;
								HG.trust += 2;
								slave.trust += 2;
							}
						} else {
							r.push(`自从 ${HG.slaveName}和 ${slave.slaveName}是`);
							if (wife === wife2) {
								r.push(`奴隶妻子，`);
							} else {
								r.push(`married,`);
							}
							r.push(`他们<span class="devotion inc">享受</span>同居生活，并<span class="trust inc">感激</span>你对此的鼓励。`);
							HG.devotion += 4;
							slave.devotion += 4;
							HG.trust += 3;
							slave.trust += 3;
						}
					}
				}

				HG.relationship = slave.relationship;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGTrainsSlave(slave, HG) {
		if (slave.fetish !== Fetish.MINDBROKEN) {
			let skillIncrease = 6 + Math.floor(slave.devotion / 30) + Math.floor((slave.intelligence + slave.intelligenceImplant) / 32);
			if (slave.skill.oral <= 30) {
				r.push(`${HG.slaveName} 希望回到家时能有个巧舌如簧的人，所以 ${he2}训练${slave.slaveName}'的口技。`);
				r.push(slaveSkillIncrease('oral', slave, skillIncrease));
			} else if (slave.vagina > 0 && canDoVaginal(slave) && slave.skill.vaginal <= 30) {
				r.push(`${HG.slaveName} 想要 ${his2} 个人性奴能熟练使用 ${his} pussy as possible, so ${he2}训练${slave.slaveName}'的阴道技巧。`);
				r.push(slaveSkillIncrease('vaginal', slave, skillIncrease));
			} else if (((HG.vagina > 0 && canDoVaginal(HG)) || (HG.anus > 0 && canDoAnal(HG))) && slave.dick > 0 && canPenetrate(slave) && slave.skill.penetrative <= 30) {
				r.push(`${HG.slaveName} 想要 ${his2} 个人性奴能熟练使用 ${his} dick as possible, so ${he2}训练${slave.slaveName}'s penetrative skills.`);
				r.push(slaveSkillIncrease('penetrative', slave, skillIncrease));
			} else if (slave.anus > 0 && canDoAnal(slave) && slave.skill.anal <= 30) {
				r.push(`${HG.slaveName} 想要 ${his2} 个人性奴成为熟练的后庭荡妇，所以 ${he2}训练${slave.slaveName}'s anal skills.`);
				r.push(slaveSkillIncrease('anal', slave, skillIncrease));
			} else if (slave.skill.entertainment <= 30) {
				r.push(`${HG.slaveName}希望${his2}偶尔的空闲时间能得到消遣，因此${he2}训练${slave.slaveName}的娱乐技能。`);
				r.push(slaveSkillIncrease('entertainment', slave, skillIncrease));
			} else if (slave.sexualFlaw !== SexualFlaw.NONE) {
				r.push(`${HG.slaveName}对${slave.slaveName}的性缺陷感到恼火，所以${he2}<span class="flaw break">训练</span>${him}改掉这些缺陷。`);
				slave.sexualFlaw = SexualFlaw.NONE;
			} else if (slave.behavioralFlaw !== BehavioralFlaw.NONE) {
				r.push(`${HG.slaveName}对${slave.slaveName}的缺陷感到烦躁，所以${he2}<span class="flaw break">训练</span>${him}改掉这些缺陷。`);
				slave.behavioralFlaw = BehavioralFlaw.NONE;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGStretchesHoles(slave, HG) {
		if (canDoVaginal(slave)) {
			if (slave.vagina === 0) {
				r.push(`${HG.slaveName} <span class="devotion inc">爱</span> <span class="virginity loss">接受</span> ${slave.slaveName}'s 的童贞，并且一周里大部分时间都在色眯眯地盯着 ${his2}征服 complacently.`);
				slave.vagina = 1;
				HG.devotion += 4;
			} else if (V.seeStretching === 1) {
				if (slave.vagina === 1) {
					if (HG.dick > 4 && HG.energy > 95) {
						r.push(`${HG.slaveName} 有着如此旺盛的性欲和如此巨大的鸡巴，以至于 ${his2} 持续不断的敲击声 ${slave.slaveName} <span class="change positive">减轻</span>贫困${girl}'的阴道。`);
						slave.vagina += 1;
					} else if (HG.dick > 5) {
						r.push(`正在服务 ${HG.slaveName}'s monster cock <span class="change positive">松开</span>${slave.slaveName}'的阴道。`);
						slave.vagina += 1;
					}
				} else if (slave.vagina === 2) {
					if (HG.dick > 5 && HG.energy > 95) {
						r.push(`${HG.slaveName} 有着如此旺盛的性欲和如此骇人的巨根，以至于 ${his2} 持续不断的敲击声 ${slave.slaveName} <span class="change positive">减轻</span>贫困${girl}'的阴道。`);
						slave.vagina += 1;
					}
				} else if (slave.vagina === 3) {
					if (HG.dick > 5 && HG.energy > 95 && random(1, 100) > 80) {
						r.push(`${HG.slaveName} 有着如此旺盛的性欲和如此骇人的巨根，以至于 ${his2} 持续不断的敲击声 ${slave.slaveName}'s loose pussy inevitably leaves it <span class="change positive">gaping.</span>`);
						slave.vagina += 1;
					}
				}
			}
		}
		if (canDoAnal(slave)) {
			if (slave.anus === 0) {
				r.push(`${HG.slaveName} <span class="devotion inc">享受</span> <span class="virginity loss">进行</span> ${slave.slaveName}'s 的肛门童贞，并且一周里大部分时间都在乱摸 ${his2}征服的屁股占有欲。`);
				slave.anus = 1;
				HG.devotion += 4;
			} else if (V.seeStretching === 1) {
				if (slave.anus === 1) {
					if (HG.dick > 4 && HG.energy > 95) {
						r.push(`${HG.slaveName}利用${slave.slaveName}的肛门来发泄${his2}的性瘾。被如此巨大的鸡巴持续强行肛交<span class="change positive">使</span>${his}的括约肌松弛。`);
						slave.anus += 1;
					} else if (HG.dick > 5) {
						r.push(`拿起 ${HG.slaveName}'s 巨大的阴茎插入<span class="change positive">loosens</span>${slave.slaveName}'s anal sphincter.`);
						slave.anus += 1;
					}
				} else if (slave.anus === 2) {
					if (HG.dick > 5 && HG.energy > 95) {
						r.push(`${HG.slaveName} 使用 ${slave.slaveName}'的肛门来释放${his2}的性瘾。来自女班长的持续肛交's monster cock <span class="change positive">loosens</span>${his} 肛门。`);
						slave.anus += 1;
					}
				} else if (slave.anus === 3) {
					if (HG.dick > 5 && HG.energy > 95 && random(1, 100) > 80) {
						r.push(`${HG.slaveName} 使用 ${slave.slaveName}'s 松弛的肛门释放${his2}的性成瘾。来自女主人的持续肛交's monster cock eventually leaves it <span class="change positive">gaping.</span>`);
						slave.anus += 1;
					}
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGManagesPregnancy(slave, HG) {
		if (HG.fetish === Fetish.PREGNANCY && canImpreg(slave, HG, !fertKnown(slave)) && slave.pregKnown === 0) {
			if (!FutureSocieties.isActive('FSRestart', arcology)) {
				const slaveOutcome = tryKnockMeUp(slave, 100, 2, HG);
				r.push(`${HG.slaveName} 立即 ${fertKnown(slave) && slaveOutcome ? `<span class="pregnant">使受孕</span>` : `attempts to impregnate`} `);
				if (HG.fetishKnown === 1) {
					r.push(`${slave.slaveName}, 令你的学生会长感到非常<span class="devotion inc">满意.</span> ${slave.slaveName} 这一周经常被人按住，随时被射在里面 ${his} 上司还有多余的精液。`);
					HG.devotion += 4;
				} else {
					r.push(`${slave.slaveName}。${His2}的渴望完全暴露了${his2}隐藏的<span class="fetish gain">怀孕癖好。</span>`);
					HG.fetishKnown = 1;
				}

				if (HG.fetishStrength > 70 && canImpreg(HG, slave, !fertKnown(HG))) {
					const hgOutcome = tryKnockMeUp(HG, 100, 2, slave);
					r.push(`不出所料，${he2}屈从于${his2}自己的欲望，也接纳了${slave.slaveName}的精液，直到${he2}${fertKnown(HG) && hgOutcome ? `<span class="pregnant">也怀孕了</span>` : `可能也怀孕了`}.`);
				}
			} else if (HG.fetishKnown === 1) {
				r.push(`${HG.slaveName} 明智到根本不会考虑让……怀孕 ${slave.slaveName}.`);
			}
		} else if (HG.fetish === Fetish.PREGNANCY && canImpreg(HG, slave, !fertKnown(HG)) && HG.pregKnown === 0) {
			if (!FutureSocieties.isActive('FSRestart', arcology) && HG.fetishStrength > 70) {
				const outcome = tryKnockMeUp(HG, 100, 2, slave);
				r.push(`${HG.slaveName} 立即 ${fertKnown(HG) && outcome ? `<span class="pregnant">使${himself2}怀孕</span>` : `试图让${himself2}怀孕`} with ${slave.slaveName}'s`);
				if (HG.fetishKnown === 1) {
					r.push(`精液，令你的首席女孩感到<span class="devotion inc">相当满意</span>。`);
					HG.devotion += 4;
				} else {
					r.push(`种子。 ${His2} <span class="devotion inc">自豪</span> over ${his2} 对怀孕的渴望完全暴露了 ${his2} 隐藏而强大的 <span class="fetish gain">怀孕癖好.</span>`);
					HG.fetishKnown = 1;
					HG.devotion += 4;
				}
			} else if (HG.fetishKnown === 1) {
				r.push(`${HG.slaveName} 明智到根本不会考虑被……搞大肚子 ${slave.slaveName}.`);
			}
		} else if (arcology.FSRepopulationFocusPregPolicy === 1 && canImpreg(slave, HG, !fertKnown(slave)) && slave.pregKnown === 0) {
			const outcome = tryKnockMeUp(slave, 100, 2, HG);
			r.push(`${HG.slaveName} 毫不迟疑地追逐当下潮流，急忙 ${fertKnown(slave) && outcome ? ` <span class="pregnant">使怀孕</span>` : `try to impregnate`} ${slave.slaveName}.`);
		} else if (slave.pregKnown === 1) {
			if (slave.breedingMark === 1) {
				r.push(`自从 ${slave.slaveName} 被标记为繁殖奴隶， ${HG.slaveName} 感觉这是 ${his2} 保护 ${his} 怀孕安全的职责。`);
			} else if (slave.pregSource === SID.PC) {
				r.push(`自从 ${slave.slaveName} 正在怀你的孩子${slave.pregType > 1 ? "ren" : ""}, ${HG.slaveName} 感觉 ${he2}已被指派负责照顾 ${his} 怀孕安全的职责。`);
			} else if (HG.fetish === Fetish.PREGNANCY) {
				r.push(`${HG.slaveName}`);
				if (slave.geneticQuirks.superfetation === 2 && V.geneticMappingUpgrade !== 0 && (slave.pregSource === V.HeadGirlID || FutureSocieties.isActive('FSRepopulationFocus'))) {
					const outcome = tryKnockMeUp(slave, 100, 2, HG);
					r.push(`利用${slave.slaveName}的异常生育能力来`);
					if (HG.fetishKnown === 1) {
						r.push(`<span class="${outcome ? 'pregnant' : ''}">再添加一个婴儿</span>到 ${his}不断增长的收藏中。`);
					} else {
						r.push(`通过以下方式推进你的目标`);
						if (slave.bellyPreg > 10000) {
							r.push(`将<span class="${outcome ? 'pregnant' : ''}">另一个孩子</span>塞进 ${his}日益饱满的子宫。`);
						} else {
							r.push(`种植<span class="${outcome ? 'pregnant' : ''}">另一个孩子</span>在 ${him}.`);
						}
					}
				} else {
					if (HG.fetishKnown === 1) {
						if (slave.bellyPreg > 500) {
							r.push(`很享受${slave.slaveName}隆起的孕肚，这给了${him2}充分的理由让${his}继续怀孕。`);
						} else {
							r.push(`让${slave.slaveName}一直怀孕，以便${he2}能细细品味${his}的成长。`);
						}
					} else {
						r.push(`对……格外关注 ${slave.slaveName}'s 怀孕。`);
					}
				}
			} else if (arcology.FSRepopulationFocusPregPolicy === 0 && !FutureSocieties.isActive('FSRepopulationFocus', arcology) && V.HGSuiteDrugs === 1) {
				if (slave.preg > slave.pregData.normalBirth - 2 && slave.preg > slave.pregData.minLiveBirth && slave.broodmother === 0 && !isInLabor(slave)) {
					r.push(`${HG.slaveName} 对塞满不想要的孽种的荡妇毫无兴趣，所以 ${he2} 立即给 ${slave.slaveName} 使用催产剂，让 ${him} 恢复状态。`);
					induce(slave);
					startLabor(slave);
				} else if (V.HGSuiteAbortion) {
					r.push(`${HG.slaveName} 立即流产在 ${slave.slaveName} 中生长的胎儿，因为 ${he2} 更倾向于 ${his2} ${girl}没有怀着别人的孩子，也没有被 ${his2} 自己不想要的后代。`);
					TerminatePregnancy(slave);
					actX(slave, "abortions");
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGCausesFetish(slave, HG) {
		if (fetishChangeChance(slave) > random(0, 100) && HG.fetishKnown === 1 && HG.fetishStrength > 60 && slave.fetish !== Fetish.MINDBROKEN) {
			if (HG.fetish === Fetish.SUBMISSIVE) {
				if (slave.fetish !== Fetish.DOM) {
					r.push(`${slave.slaveName} 逐渐适应了 ${HG.slaveName}'被性支配的需求，并开始 <span class="fetish gain">享受成为支配者</span> 在套房之内。`);
					slave.fetish = Fetish.DOM;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.DOM) {
				if (slave.fetish !== Fetish.SUBMISSIVE) {
					r.push(`${slave.slaveName} 慢慢习惯了被绑起来定期操弄，并接受了这就是 ${HG.slaveName} 对 ... 的性吸引力${him} 表达了出来。${He} 开始 <span class="fetish gain">享受成为被支配者</span>，尤其是对 ...${HG.slaveName}.`);
					slave.fetish = Fetish.SUBMISSIVE;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.BOOBS) {
				if (slave.fetish !== Fetish.BOOBS) {
					r.push(`${HG.slaveName}对${slave.slaveName}的胸部倾注了太多关注，以至于${slave.slaveName}真的开始<span class="fetish gain">对乳房产生恋物癖</span>了。`);
					slave.fetish = Fetish.BOOBS;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.PREGNANCY) {
				if (slave.fetish !== Fetish.PREGNANCY) {
					r.push(`${slave.slaveName}和 ${HG.slaveName} 花这么多时间谈论怀孕和生育，以至于 ${slave.slaveName} 真的也开始<span class="fetish gain">对怀孕产生恋物癖</span>了。`);
					slave.fetish = Fetish.PREGNANCY;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.CUMSLUT) {
				if (slave.fetish !== Fetish.CUMSLUT) {
					r.push(`${slave.slaveName} 参与了足够多的 ${HG.slaveName}'的cum游戏，${he}可以't help but <span class="fetish gain">享受口交</span> ${himself}.`);
					slave.fetish = Fetish.CUMSLUT;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.HUMILIATION) {
				if (slave.fetish !== Fetish.HUMILIATION) {
					r.push(`${slave.slaveName}与${HG.slaveName}在公共场合做爱太多，以至于${he}真的开始<span class="fetish gain">享受羞辱</span> ${himself}了。`);
					slave.fetish = Fetish.HUMILIATION;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.BUTTSLUT) {
				if (slave.fetish !== Fetish.BUTTSLUT) {
					if (canDoAnal(slave)) {
						r.push(`${slave.slaveName} takes ${HG.slaveName}'s`);
						if (canPenetrate(HG)) {
							r.push(`dick`);
						} else if (HG.clit > 3 && canDoVaginal(HG)) {
							r.push(`clit`);
						} else {
							r.push(` strapon 和 dildo`);
						}
						r.push(`频繁地使用${his}可怜的肛门，以至于${he}开始<span class="fetish gain">享受肛交</span> ${himself}。`);
					} else {
						r.push(`${HG.slaveName}对${slave.slaveName}的臀部倾注了太多关注，因为${he2}无法使用它，以至于${slave.slaveName}真的开始<span class="fetish gain">对臀部产生恋物癖</span>了。`);
					}
					slave.fetish = Fetish.BUTTSLUT;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.MASOCHIST) {
				if (slave.fetish !== Fetish.SADIST) {
					r.push(`${slave.slaveName} 起初对被要求造成……感到震惊 ${HG.slaveName} 疼痛，但 ${he} 慢慢开始理解这种安排坦诚的性本质。 ${He} starts to <span class="fetish gain">享受造成疼痛,</span> since ${HG.slaveName} 显然非常享受这一切。`);
					slave.fetish = Fetish.SADIST;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else if (HG.fetish === Fetish.SADIST) {
				if (slave.fetish !== Fetish.MASOCHIST) {
					r.push(`${HG.slaveName} 喜欢在床上玩粗暴，所以没过多久就 ${slave.slaveName} 开始难以 <span class="fetish gain">区分痛苦与愉悦</span>。`);
					slave.fetish = Fetish.MASOCHIST;
					slave.fetishKnown = 1;
					slave.fetishStrength = 10;
				}
			} else {
				if (canDoAnal(slave) || canDoVaginal(slave)) {
					if (slave.fetish !== Fetish.NONE) {
						r.push(`${slave.slaveName} 经常穿戴 ${HG.slaveName} 的`);
						if (canPenetrate(HG)) {
							r.push(`dick`);
						} else if (HG.clit > 3 && canDoVaginal(HG)) {
							r.push(`clit`);
						} else {
							r.push(`strap-on`);
						}
						r.push(`以传教士体位，在些许前戏之后、就寝之前; ${he} 真心享受这种充满尊重的做爱，并开始 <span class="fetish gain">享受普通性爱</span> ${himself}.`);
						slave.fetish = Fetish.NONE;
						slave.fetishKnown = 1;
						slave.fetishStrength = 10;
					}
				}
			}
		}
		if (HG.attrKnown === 1) {
			if (HG.attrXX > 85 && slave.attrXX > 65 && slave.attrXX <= 85) {
				r.push(`${slave.slaveName}和 ${HG.slaveName} 花很多时间咯咯笑着争论你的其他奴隶中谁最漂亮 (typically followed by giggling sex) that ${slave.slaveName} 真的开始 <span class="improvement">恋物化女孩</span> 太。`);
				slave.attrXX += 2;
				slave.attrKnown = 1;
			}
			if (HG.attrXY > 85 && slave.attrXY > 65 && slave.attrXY <= 85) { // needs male slave support
				r.push(`${slave.slaveName}和 ${HG.slaveName} 兴致勃勃地争论哪些男性市民、扶她和奴隶男孩最可爱 (typically followed by`);
				if (canDoAnal(slave) || canDoVaginal(slave)) {
					r.push(`${HG.slaveName} 用 strapon 和 ${his2} 的 ${girl}toy 交配`);
					if (!canPenetrateAny(HG)) {
						r.push(`（使用 strapon）`);
					} else {
						r.push(`senseless)`);
					}
				} else {
					r.push(`（咯咯笑着做爱）`);
				}
				r.push(`以至于${slave.slaveName}真的开始<span class="improvement">对男孩产生恋物癖</span>了。`);
				slave.attrXY += 2;
				slave.attrKnown = 1;
			}
			if (HG.energy > 95 && slave.energy <= 95) {
				r.push(`${slave.slaveName} 与  有非常愉快的性经历 ${HG.slaveName} 以至于 <span class="libido inc">${his} 性欲正逐渐增强。</span>`);
				slave.energy += 2;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function mediumUse(slave, HG) {
		oralUse += 4;
		if (canDoAnal(slave)) {
			analUse += 3;
			checkSlavePreg(3, 1);
		} else if (slave.boobs >= 500) {
			mammaryUse += 3;
		} else {
			oralUse += 3;
		}
		if (slave.vagina > 0 && canDoVaginal(slave)) {
			vaginalUse += 3;
			checkSlavePreg(3, 0);
		} else if (canDoAnal(slave)) {
			analUse += 3;
			checkSlavePreg(3, 1);
		} else {
			oralUse += 3;
		}
		seX(slave, canDoVaginal(slave)
			? "vaginal"
			: canDoAnal(slave)
				? "anal"
				: "oral",
		HG, "penetrative", 10);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGSexualSatiation(slave, HG) {
		let penTool = 'strap-on';
		if (canPenetrate(HG)) {
			penTool = dickDesc(HG);
		} else if (HG.clit > 3 && canDoVaginal(HG)) {
			penTool = clitDesc(HG);
		}
		if (HG.energy > 95) {
			r.push(`${slave.slaveName} 花大量时间被操，随便哪个洞或缝隙都行 ${HG.slaveName} 决定把  推入 ${his2}`);
			r.push(penTool);
			r.push(`进入下一个。`);
			oralUse += 5;
			if (canDoAnal(slave)) {
				analUse += 5;
				checkSlavePreg(5, 1);
			} else if (slave.boobs >= 500) {
				mammaryUse += 5;
			} else {
				oralUse += 5;
			}
			if (slave.vagina > 0 && canDoVaginal(slave)) {
				vaginalUse += 5;
				checkSlavePreg(5, 0);
			} else if (canDoAnal(slave)) {
				analUse += 5;
				checkSlavePreg(5, 1);
			} else {
				oralUse += 5;
			}
			seX(slave, canDoVaginal(slave)
				? "vaginal"
				: canDoAnal(slave)
					? "anal"
					: "oral",
			HG, "penetrative", 15);
		} else if (HG.fetish === Fetish.SUBMISSIVE && HG.fetishKnown === 1) {
			r.push(`${HG.slaveName} 与  之间游走于危险边缘 ${slave.slaveName}. 他们摸索出一种性生活，在其中 ${HG.slaveName} 负责，但 ${slave.slaveName} 主动掌控了性关系： ${slave.slaveName} 为  服务 ${his} superior by taking ${him2} firmly.`);
			mediumUse(slave, HG);
		} else if (HG.fetish === Fetish.DOM && HG.fetishKnown === 1) {
			r.push(`${slave.slaveName} 为  服务 ${HG.slaveName} as ${his2} 在性与道德上低人一等，夺取女班长的`);
			r.push(penTool);
			r.push(`在${his}的所有洞中。尽管面对如此顺从的伴侣并非必要，${slave.slaveName}还是经常被绑起来使用。`);
			mediumUse(slave, HG);
		} else if (HG.fetish === Fetish.HUMILIATION && HG.fetishKnown === 1) { // swap for exhibitionism in the future
			r.push(`${HG.slaveName}是如此严重的暴露狂，以至于${slave.slaveName}发现${himself}正在拿走${HG.slaveName}的`);
			r.push(penTool);
			r.push(`在公共场合经常。`);
			mediumUse(slave, HG);
		} else if (HG.fetish === Fetish.BOOBS && HG.fetishKnown === 1) {
			r.push(`${HG.slaveName} is such a boob fetishist that ${slave.slaveName} sometimes wonders whether ${HG.slaveName} 认为套房里有四个阴蒂: 她们两人之间的四个乳头。`);
			oralUse += 4;
			mammaryUse += 6;
			seX(slave, "mammary", HG, "penetrative", 10);
		} else if (HG.fetish === Fetish.BUTTSLUT && HG.fetishKnown === 1) {
			r.push(`${HG.slaveName} takes a dominant sexual role with ${slave.slaveName}; ${he2} 沉浸于${his2}`);
			if (canDoAnal(slave)) {
				r.push(`通过不断肛交${slave.slaveName}来沉迷于肛交。`);
			} else {
				r.push(`通过不断骚扰和使用来满足对臀部的痴迷 ${slave.slaveName}'s buttcheeks as a sex toy`);
			}
			r.push(`在佩戴震动塞${himself2}的同时。`);
			if (canDoAnal(slave)) {
				analUse += 10;
				seX(slave, "anal", HG, "penetrative", 10);
				checkSlavePreg(10, 1);
			}
		} else if (HG.fetish === Fetish.CUMSLUT && HG.fetishKnown === 1) {
			r.push(`${HG.slaveName} takes a dominant sexual role with ${slave.slaveName}; ${he2} 沉浸于${his2} 对口交的执念，频繁进行口交。 ${He2} 的确适用于${his2} 嘴到 ${slave.slaveName} 当 ${he2} gets the chance, but ${slave.slaveName}主要负责吃苦头。`);
			seX(slave, "oral", HG, "penetrative", 20);
			seX(HG, "oral", slave, "penetrative", 10);
		} else if (HG.fetish === Fetish.MASOCHIST && HG.fetishKnown === 1) {
			r.push(`${HG.slaveName} 仔细构建 ${his2} sexual games with ${slave.slaveName} 以取悦 ${his2} 在性爱中强烈需要身体上的疼痛，但不造成伤害 ${his2} 领导力。通常， ${slave.slaveName} 残酷折磨 ${HG.slaveName}直到 ${he2}'已经相当满足，然后粗暴地`);
			if (canDoAnal(slave)) {
				r.push(`buttfuck`);
			} else {
				r.push(`facefucking`);
			}
			r.push(`来自被激怒的${HG.slaveName}的`);
			r.push(penTool);
			r.push(`以恢复它们的相对位置。`);
			if (canDoAnal(slave)) {
				analUse += 10;
				checkSlavePreg(10, 1);
			} else {
				oralUse += 10;
			}
			seX(slave, canDoVaginal(slave)
				? "vaginal"
				: canDoAnal(slave)
					? "anal"
					: "oral",
			HG, "penetrative", 10);
		} else if (HG.fetish === Fetish.SADIST && HG.fetishKnown === 1) {
			r.push(`${slave.slaveName} 为  服务 ${HG.slaveName} as ${his2} 充当性发泄的工具，承受女班长的`);
			r.push(penTool);
			r.push(`每当${he2}需要满足${his2}的施虐冲动时，就粗暴地使用${his}的所有洞。`);
			mediumUse(slave, HG);
		} else if (HG.attrXX > 65) {
			r.push(`${HG.slaveName}期望${slave.slaveName}在性方面表现得像女孩子，而${slave.slaveName}花大量时间`);
			if (hasBothLegs(slave)) {
				r.push(`在${his}的膝盖上。`);
			} else {
				r.push(`维护 ${him2}.`);
			}
			oralUse += 6;
			if (canDoAnal(slave)) {
				analUse++;
				checkSlavePreg(1, 1);
			} else if (slave.boobs >= 500) {
				mammaryUse++;
			} else {
				oralUse++;
			}
			if (slave.vagina > 0 && canDoVaginal(slave)) {
				vaginalUse++;
				checkSlavePreg(1, 0);
			} else if (canDoAnal(slave)) {
				analUse++;
				checkSlavePreg(1, 1);
			} else {
				oralUse++;
			}
			seX(slave, canDoVaginal(slave)
				? "vaginal"
				: canDoAnal(slave)
					? "anal"
					: "oral",
			HG, "penetrative", 8);
		} else {
			r.push(`${HG.slaveName}在与${slave.slaveName}的性关系中扮演主导角色，主要是接受`);
			if (canPenetrateAny(HG) && (canDoVaginal(slave) || canDoAnal(slave))) {
				r.push(`口交，并以传教士体位操${him}。`);
			} else if (slave.boobs >= 300) {
				r.push(`口头和猥亵${his} 乳房。`);
			} else {
				r.push(`oral.`);
			}
			oralUse += 4;
			if (canDoAnal(slave)) {
				analUse += 3;
				checkSlavePreg(3, 1);
			} else if (slave.boobs >= 300) {
				mammaryUse += 3;
			} else {
				oralUse += 3;
			}
			if (slave.vagina > 0 && canDoVaginal(slave)) {
				vaginalUse += 3;
				checkSlavePreg(3, 0);
			} else if (canDoAnal(slave)) {
				analUse += 3;
				checkSlavePreg(3, 1);
			} else if (slave.boobs >= 300) {
				mammaryUse += 3;
			} else {
				oralUse += 3;
			}
			seX(slave, canDoVaginal(slave)
				? "vaginal"
				: canDoAnal(slave)
					? "anal"
					: "oral",
			HG, "penetrative", 15);
		}

		if (slave.cervixImplant === 1 || slave.cervixImplant === 3) {
			cervixPump += 20 * vaginalUse;
		}
		if (slave.cervixImplant === 2 || slave.cervixImplant === 3) {
			cervixPump += 20 * analUse;
		}

		if (slave.need) {
			if (slave.fetishKnown) {
				switch (slave.fetish) {
					case Fetish.MASOCHIST:
					case Fetish.SUBMISSIVE:
						if (analUse + vaginalUse > 0) {
							r.push(`成为某人的顺从玩物真的让${slave.slaveName}很满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.DOM:
					case Fetish.SADIST:
						if (penetrativeUse > 0) {
							r.push(`能占据上位十分难得，而且真的让人满足 ${slave.slaveName}.`);
							slave.need = 0;
						}
						break;
					case Fetish.CUMSLUT:
						if (oralUse > 0) {
							r.push(`成为某人的口交玩物真的让${slave.slaveName}很满足。`);
							slave.need = 0;
						}
						break;
					case Fetish.BUTTSLUT:
						if (analUse > 0) {
							r.push(`拥有 ${his} 屁眼充当别人的玩物真的让人满足 ${slave.slaveName}.`);
							slave.need = 0;
						}
						break;
					case Fetish.PREGNANCY:
						if (vaginalUse > 0 && slave.mpreg === 0) {
							r.push(`拥有 ${his} 小穴充当别人的玩物真的让人满足 ${slave.slaveName}.`);
							slave.need = 0;
						} else if (analUse > 0 && slave.mpreg === 1) {
							r.push(`拥有 ${his} 屁眼充当别人的玩物确实让人满足 ${slave.slaveName}.`);
							slave.need = 0;
						}
						break;
					case Fetish.HUMILIATION:
						r.push(`让其他所有奴隶都看到 ${him} 处于如此屈辱的角色中确实让人满足 ${slave.slaveName}.`);
						slave.need = 0;
						break;
					case Fetish.BOOBS:
						r.push(`拥有 ${his} 乳房被用于性事，帮助缓解了一些 ${his} 欲望，尽管远不如 ${he}可能很喜欢。`);
						slave.need -= mammaryUse * 5;
						break;
				}
			}
		}

		slave.need -= ((vaginalUse + penetrativeUse + analUse) * 5);
		HG.need = 0;

		if (cervixPump > 0) {
			r.push(`${slave.slaveName} 通知 ${his}`);
			if (slave.cervixImplantTarget === "all") {
				r.push(`<span class="change positive">body swelling</span>`);
			} else if (slave.cervixImplantTarget === "TnA") {
				r.push(`<span class="change positive">tits and ass grow</span>`);
			} else if (slave.cervixImplantTarget === "mombod") {
				r.push(`<span class="change positive">belly and breasts swell</span>`);
			} else if (slave.cervixImplantTarget === "bottomHeavy") {
				r.push(`<span class="change positive">butt and belly growing</span>`);
			} else if (slave.cervixImplantTarget === "boobsImplant") {
				r.push(`<span class="change positive">boobs grow</span>`);
			} else if (slave.cervixImplantTarget === "buttImplant") {
				r.push(`<span class="change positive">butt grow</span>`);
			} else {
				r.push(`<span class="change positive">belly swell</span>`);
			}
			r.push(`after`);
			if (slave.cervixImplant === 1) {
				r.push(`vaginal`);
			} else if (slave.cervixImplant === 2) {
				r.push(`anal`);
			}
			r.push(`整周都有性行为。`);
			cervixPumpFillsImplant(slave, cervixPump);
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGManagesTiredness(slave, HG) {
		// room for expansion
		if (slave.health.tired > 60) {
			r.push(`${HG.slaveName}看出${he}正变得筋疲力尽，就给${him}安排了较轻的任务，以免${he}垮掉。`);
		}
		tired(slave);
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGDressesSlave(slave, HG) {
		if (HG.energy > 95) {
			r.push(`${HG.slaveName} 保留 ${slave.slaveName} 裸体 so ${he2} 不必浪费时间撕扯 ${his}脱掉衣服。`);
			slave.clothes = "no clothing";
		} else if (slave.devotion <= 20) {
			r.push(`${HG.slaveName}让${slave.slaveName}保持着一种折磨人的习惯，因为${he}仍然固守着${his}的尊严并保持反抗。`);
			slave.clothes = "a penitent nuns habit";
		} else if (HG.fetishKnown === 1) {
			if (HG.fetish === Fetish.SUBMISSIVE) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName} 穿着淫荡的权力套装，因为 ${he2}被能力所吸引。`);
				slave.clothes = "slutty business attire";
			} else if (HG.fetish === Fetish.MASOCHIST) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName}`);
				if (isItemAccessible.entry("battledress", "clothes")) {
					r.push(`穿着战斗服，因为 ${he2} 喜欢被士兵强奸的幻想 ${girl}.`);
					slave.clothes = "battledress";
				} else {
					r.push(`穿着锁子甲比基尼，因为${he2} 喜欢被发情的野蛮人强奸的幻想。`);
					slave.clothes = "a scalemail bikini";
				}
			} else if (HG.fetish === Fetish.DOM) {
				r.push(`${HG.slaveName}让${slave.slaveName}打扮成学校${girl}的样子`);
				if (slave.physicalAge > 16) {
					r.push(`使 ${his2} 婴儿化`);
				} else {
					r.push(`为了彰显${his2}对${his2}这个年轻顺从者的权威。`);
				}
				slave.clothes = "a schoolgirl outfit";
			} else if (HG.fetish === Fetish.BOOBS) {
				r.push(`.${HG.slaveName}让${slave.slaveName}一直穿着系带比基尼，因为${he2}喜欢看那对奶子。`);
				slave.clothes = "a string bikini";
			} else if (HG.fetish === Fetish.CUMSLUT) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName}穿着紧身乳胶，因为${he2}喜欢它如何引起对${his} 嘴。`);
				slave.clothes = "restrictive latex";
			} else if (HG.fetish === Fetish.HUMILIATION) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName}穿着屈辱的束缚装，因为${he2} 也喜欢看别人脸红。`);
				slave.clothes = "uncomfortable straps";
			} else if (HG.fetish === Fetish.SADIST) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName} 穿着羞辱性的束缚装备，因为它可以轻易收紧以造成相当大的痛苦。`);
				slave.clothes = "uncomfortable straps";
			} else if (HG.fetish === Fetish.BUTTSLUT) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName}只穿着性感的手镯，因为${he2}喜欢穿${him} 翘起来，但想让那屁股光着。`);
				slave.clothes = "slutty jewelry";
			} else if (HG.fetish === Fetish.PREGNANCY) {
				if (isItemAccessible.entry("一个巨大的共情腹部", "bellyAccessory", slave) === true) {
					r.push(`${HG.slaveName}让${slave.slaveName}一直戴着假孕肚，因为${he2}喜欢${his2}${girl}怀着孩子。`);
					slave.bellyAccessory = "a large empathy belly";
				}
				if (slave.preg > 0 && slave.pregKnown === 1 && slave.pregSource === V.HeadGirlID) {
					r.push(`${HG.slaveName}让怀孕的${slave.slaveName}打扮成风骚女仆，因为${he2}希望${him}看起来既有母性又性感可操，而${he2}幻想着再次把${him}操到怀孕。`);
				} else {
					r.push(`${HG.slaveName}让${slave.slaveName}打扮成风骚女仆，因为${he2}希望${him}看起来既有母性又性感可操，而${he2}幻想着让${his}怀上孩子。`);
				}
				slave.clothes = "a slutty maid outfit";
			} else if (HG.attrXX > 85) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName} 穿着漂亮的内衣，因为女孩和女性气质会让他兴奋 ${him2} on.`);
				slave.clothes = "attractive lingerie";
			} else if (HG.attrXY > 85 && slave.dick > 0) {
				r.push(`${HG.slaveName} 保留 ${slave.slaveName} 穿着淫荡的网眼衣，开了一个洞供 ${his} 用来穿过的棍子，因为 ${he2} 喜欢光着。`);
				slave.clothes = "clubslut netting";
			} else {
				r.push(`${HG.slaveName}让${slave.slaveName}打扮成风骚女仆，因为${he2}喜欢在${he}照看他们的套房时看到${his}的身子。`);
				slave.clothes = "a slutty maid outfit";
			}
		} else {
			r.push(`${HG.slaveName}让${slave.slaveName}打扮成风骚女仆，因为${he2}喜欢在${he}照看他们的套房时看到${his}的身子。`);
			slave.clothes = "a slutty maid outfit";
		}
		slave.devotion += 1;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function narcissistHG(slave, HG) {
		if (HG.bald !== 1 && HG.hLength > 0) {
			if (slave.bald !== 1) {
				if (!hasHColorRule(slave, V.defaultRules)) {
					if (slave.hColor !== HG.hColor) {
						r.push(`${HG.slaveName} 染发 ${slave.slaveName} 的头发 ${HG.hColor}, 就像 ${his2} 自己的，因为慕男狂总伴随着自恋。`);
						slave.hColor = HG.hColor;
					}
				}
				if (!hasHStyleRule(slave, V.defaultRules)) {
					if (slave.hStyle !== HG.hStyle) {
						r.push(`${HG.slaveName} 的发型 ${slave.slaveName} 的头发就像 ${his2} 自己的，因为慕男狂总伴随着自恋。`);
						slave.hStyle = HG.hStyle;
						slave.hLength = HG.hLength;
					}
				}
			} else {
				if (!hasHColorRule(slave, V.defaultRules)) {
					if (slave.hColor !== HG.hColor) {
						r.push(`${HG.slaveName} changes ${slave.slaveName} 的假发到 ${HG.hColor}, just like ${his2} 自己的头发，因为慕男狂总伴随着自恋。`);
						slave.hColor = HG.hColor;
					}
				}
				if (!hasHStyleRule(slave, V.defaultRules)) {
					if (slave.hStyle !== HG.hStyle) {
						r.push(`${HG.slaveName} changes ${slave.slaveName}'的发型要看起来就像 ${his2} 自己的头发，因为慕男狂总伴随着自恋。`);
						slave.hStyle = HG.hStyle;
						slave.hLength = HG.hLength;
					}
				}
			}
		}

		if (!hasEyeColorRule(slave, V.defaultRules)) {
			/* HG wants sub slave to have same eye color as her */
			/* make sure the sub slave has both eyes, missing ones are replaced with glass */
			if (!hasLeftEye(slave)) {
				eyeSurgery(slave, "left", "glass");
			}
			if (!hasRightEye(slave)) {
				eyeSurgery(slave, "right", "glass");
			}

			/* get eye colors, HG can be expected to have at least one working eye due to job requirements */
			const left = hasLeftEye(HG) ? getLeftEyeColor(HG) : getRightEyeColor(HG);
			const right = hasRightEye(HG) ? getRightEyeColor(HG) : left;

			/* make sure the slave has the same eye color as the HG */
			if (getLeftEyeColor(slave) !== left) {
				setEyeColor(slave, left, "left");
				r.push(`${HG.slaveName}`);
				if (getLeftEyeType(slave) === 3) {
					r.push(`changes`);
				} else {
					r.push(`gives`);
				}
				r.push(`${slave.slaveName} ${left}`);
				if (getLeftEyeType(slave) === 3) {
					r.push(`镜片，`);
				} else if (getLeftEyeType(slave) === 2) {
					r.push(`玻璃眼，`);
				} else {
					r.push(`隐形眼镜，`);
				}
				r.push(`以匹配 ${his2} 自己的左眼，因为淫狂症总是伴随着自恋。`);
			}
			if (getRightEyeColor(slave) !== right) {
				setEyeColor(slave, right, "right");
				r.push(`${HG.slaveName}`);
				if (getRightEyeType(slave) === 3) {
					r.push(`changes`);
				} else {
					r.push(`gives`);
				}
				r.push(`${slave.slaveName} ${right}`);
				if (getLeftEyeType(slave) === 3) {
					r.push(`镜片，`);
				} else if (getLeftEyeType(slave) === 2) {
					r.push(`玻璃眼，`);
				} else {
					r.push(`隐形眼镜，`);
				}
				r.push(`to match ${his2} 自己的右眼，因为淫狂症总是伴随着自恋。`);
			}
		}
	}

	/** Allow the HG to set RA surgery rules based on her tastes, for immediate application
	 * @returns {FC.RA.RuleSurgerySettings}
	 */
	function getHGSurgeryTargets() {
		const thisSurgery = App.RA.newRule.surgery();
		switch (getHGTastes()) {
			case 1:
				thisSurgery.lactation = 0;
				thisSurgery.cosmetic = 1;
				thisSurgery.faceShape = FaceShape.CUTE;
				thisSurgery.lips = App.Utils.makeRange(10, 10);
				thisSurgery.butt = App.Utils.makeRange(0, 0);
				thisSurgery.boobs = App.Utils.makeRange(0, 0);
				thisSurgery.holes = 0;
				break;
			case 2:
				thisSurgery.lactation = 0;
				thisSurgery.cosmetic = 1;
				thisSurgery.faceShape = FaceShape.CUTE;
				thisSurgery.lips = App.Utils.makeRange(60, 60);
				thisSurgery.butt = App.Utils.makeRange(4, 4);
				thisSurgery.accent = 0;
				thisSurgery.boobs = App.Utils.makeRange(1200, 1200);
				thisSurgery.holes = 0;
				break;
			case 3:
				thisSurgery.lactation = 0;
				thisSurgery.cosmetic = 1;
				thisSurgery.faceShape = FaceShape.CUTE;
				thisSurgery.lips = App.Utils.makeRange(95, 95);
				thisSurgery.butt = App.Utils.makeRange(8, 8);
				thisSurgery.boobs = App.Utils.makeRange(10000, 10000);
				thisSurgery.holes = 2;
				break;
			case 4:
				thisSurgery.lactation = 1;
				thisSurgery.cosmetic = 1;
				thisSurgery.faceShape = FaceShape.CUTE;
				thisSurgery.lips = App.Utils.makeRange(10, 10);
				thisSurgery.hips = 3;
				thisSurgery.butt = App.Utils.makeRange(0, 0);
				thisSurgery.boobs = App.Utils.makeRange(0, 0);
				thisSurgery.holes = 0;
				break;
			default:
				throw Error("意外的 HG 味道");
		}
		return thisSurgery;
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGArrangesSurgery(slave, HG) {
		if (!FutureSocieties.isActive('FSBodyPurist', arcology)) {
			r.push(`${HG.slaveName}给${V.assistant.name}发去字条，说明${he2}想对${slave.slaveName}做哪些手术改造。`);
			r.push(rulesAutosurgery(slave, getHGSurgeryTargets()));
		}
		if (HG.fetishKnown === 1) {
			if (HG.fetish === Fetish.SADIST && HG.fetishStrength > 95 && V.seeExtreme === 1 && slave.fetish !== Fetish.MINDBROKEN) {
				if (slave.health.condition > 40) {
					if (hasAnyNaturalLimbs(slave) && slave.devotion < -20) {
						let frag = `${HG.slaveName} 决定从其身上榨取极致的施虐快感 ${slave.slaveName}，并指挥自动手术仪对<span class="health dec">截肢 ${his}`;
						if (hasAnyArms(slave)) {
							frag += `手臂${hasBothArms(slave) ? "s" : ""}`;
							if (hasAnyLegs(slave)) {
								frag += ` and`;
							}
						}
						if (hasAnyLegs(slave)) {
							frag += `腿${hasBothLegs(slave) ? "s" : ""}`;
						}
						frag += `.</span> ${He2}在允许给${him}在注射镇静剂之前，<span class="trust dec">向啜泣的奴隶描述了整个过程</span>，<span class="devotion dec">极为详尽地</span>仔细道来。`;
						r.push(frag);
						slave.devotion -= 20;
						slave.trust -= 20;
						removeLimbs(slave, "all");
						surgeryDamage(slave, 40);
					}
					if (slave.balls > 0 && slave.devotion <= 50) {
						r.push(`${HG.slaveName} 决定享受一番仅此一次的施虐快感，并仔细地捆住 ${slave.slaveName}直至 ${he}完全无法动弹。 ${HG.slaveName}安置`);
						if (canSee(slave)) {
							r.push(`一面镜子，好让惊恐的${girl}能看见${his}自己的裆部，`);
						} else {
							r.push(`${him} 以便让惊恐的 ${girl} can sense what part of ${his} 即便在麻醉状态下，身体仍被摆弄着,`);
						}
						r.push(`躲在 ${him}, 并仔细地对 ${him}在整个 <span class="health dec"> 去势过程 </span> 中 ${slave.slaveName} 那里被麻醉了，感觉不到残酷的肛交强奸，但 ${his} 滥用者反复地达到高潮 ${him} <span class="trust dec"> 哭泣 </span> 的 `);
						if (canSee(slave)) {
							r.push(`sight`);
						} else {
							r.push(`减弱的感觉`);
						}
						r.push(`of <span class="devotion dec">同时被阉割和强奸。</span>`);
						slave.devotion -= 20;
						slave.trust -= 20;
						slave.balls = 0;
						slave.scrotum = 0;
						surgeryDamage(slave, 20);
					}
				}
				if (slave.devotion < -90) {
					r.push(`${HG.slaveName} 对 ${slave.slaveName} 的抗议表示厌烦，${HG.slaveName} 是一个伤害 ${him} 这样做的怪物，${his} complaints that ${he} deserves better. ${HG.slaveName} 认定虐待起来同样有趣，而且麻烦少得多 ${slave.slaveName} 一旦 ${he}'s mindbroken, and sends ${him}正在为<span class="mindbreak">进行化学脑白质切除术.</span>`);
					applyMindbroken(slave);
					surgeryDamage(slave, 20);
				}
			} else if (HG.fetish === Fetish.DOM && HG.fetishStrength > 60 && V.seeExtreme === 1 && slave.fetish !== Fetish.MINDBROKEN && slave.devotion <= 50) {
				if (slave.health.condition > 40) {
					if (slave.heels === 0 && hasAnyNaturalLegs(slave)) {
						r.push(`${HG.slaveName} is not satisfied with ${slave.slaveName}'的顺从，并指示自动手术去 <span class="health dec">clip ${his} 跟腱.</span> 一旦奴隶从手术中恢复, ${HG.slaveName} 还把套房里的所有鞋子都拿走，这样 ${slave.slaveName} 被迫像乖巧的小婊子一样爬行。 ${slave.slaveName} 是 <span class="devotion dec">愤怒</span> 且 <span class="trust dec">害怕</span>。`);
						slave.devotion -= 5;
						slave.trust -= 5;
						slave.heels = 1;
						slave.shoes = "none";
						surgeryDamage(slave, 20);
					}
					if (slave.balls > 0 && canDoAnal(slave)) {
						r.push(`${HG.slaveName} 认为这不利于 ${slave.slaveName} 才能硬起来，并送 ${him} 在 中拥有 ${his} <span class="health dec">移除睾丸</span>。${slave.slaveName} 恐怖万分，但 ${HG.slaveName} 使用 ${his} 以如此执着而无情的劲头对待肛门，以至于这可怜的被阉割者没多少时间哀悼。 ${slave.slaveName} 被 <span class="trust dec">吓坏了</span>。${his} 作为纯粹承受肛交者的新角色。`);
						slave.trust -= 10;
						slave.balls = 0;
						surgeryDamage(slave, 20);
					}
				}
			} else if (HG.energy > 95) {
				if (slave.health.condition > 40 && slave.heels === 0 && hasAnyNaturalLegs(slave) && slave.devotion <= 50 && slave.fetish !== Fetish.MINDBROKEN) {
					r.push(`${HG.slaveName} 想要一个乖巧的小骚货，一直 ${his}撅着屁股，并指示自动手术 <span class="health dec">剪断 ${slave.slaveName}'的跟腱.</span> 一旦奴隶从手术中恢复, ${HG.slaveName} 展示 ${slave.slaveName} 配上一双超高的新高跟鞋，让她像个乖巧的小荡妇一样摇摇晃晃地走来走去。 ${slave.slaveName} is <span class="devotion dec">angry</span> and <span class="trust dec">frightened.</span>`);
					slave.devotion -= 5;
					slave.trust -= 5;
					slave.heels = 1;
					slave.shoes = "extreme heels";
					surgeryDamage(slave, 20);
				}
			} else if (HG.fetish === Fetish.MASOCHIST) {
				if (slave.health.condition > 40 && slave.heightImplant === 0 && slave.height < 185 && hasAllLimbs(slave)) {
					r.push(`${HG.slaveName} 潜意识里需要被最高大、最强壮的人伤害 ${girl} 尽可能，并指示自动手术延长 ${slave.slaveName}的胳膊和腿骨来制作 ${him} 一点<span class="change positive">更高。</span>`);
					slave.heightImplant = 1;
					slave.height += 10;
					surgeryDamage(slave, 20);
				}
			} else if (HG.fetish === Fetish.SUBMISSIVE) {
				if (slave.health.condition > 40 && slave.heightImplant === 0 && slave.height < 185 && hasAllLimbs(slave)) {
					r.push(`${HG.slaveName} 想要被最大、最强壮的 ${girl} 尽可能，并指示自动手术延长 ${slave.slaveName}'s arm and leg bones to make ${him} a little <span class="change positive">taller.</span>`);
					slave.heightImplant = 1;
					slave.height += 10;
					surgeryDamage(slave, 20);
				}
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 * @param {FC.SlaveState} HG
	 */
	function HGEnjoyment(slave, HG) {
		if (V.HGSuiteEquality !== 0) {
			if (slave.devotion > 50) {
				r.push(`${HG.slaveName}和 ${slave.slaveName} <span class="devotion inc">真的很感激</span> 平等的、轮流担任女班长的制度，以及 <span class="noteworthy">在周末交换位置。</span>`);
				HG.devotion += 1;
				slave.devotion += 1;
			} else {
				r.push(`${slave.slaveName} 不是一个合格的女班长人选，所以 ${HG.slaveName} 暂时保留这个职位。`);
			}
		} else {
			const hgEnjoyment = V.HGSuiteSurgery + V.HGSuiteDrugs + V.HGSuiteHormones;
			if (hgEnjoyment > 2) {
				r.push(`你的女班长 <span class="devotion inc">真的很享受</span> 被赋予完全的自由来定制 ${his2} 自己的 bitch。`);
				HG.devotion += 5;
			} else if (hgEnjoyment === 2) {
				r.push(`你的女班长 <span class="devotion inc">享受</span> 被赋予自由来定制 ${his2}非常自己的${girl}.`);
				HG.devotion += 3;
			} else if (hgEnjoyment === 1) {
				r.push(`你的女班长 <span class="devotion inc">appreciates</span> 被给予一些自由来定制${his2}自己的仆人。`);
				HG.devotion += 1;
			}
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 * @param {DocumentFragment} el
	 */
	function slaveReport(slave, el) {
		if (V.showEWD !== 0 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID))) {
			const partTime = App.SlaveAssignment.PartTime.saPartTime(slave);
			if (partTime.length > 0) {
				App.Events.addNode(el, partTime, "div", "indent");
			}
			/* App.SlaveAssignment.choosesOwnClothes(slave) */
			App.Events.addNode(el, App.SlaveAssignment.individualSlaveReport(slave), "div", "indent");
			App.Events.addNode(el, [App.SlaveAssignment.devotion(slave)], "div", "indent");
		} else {
			App.SlaveAssignment.PartTime.saPartTime(slave);
			/* App.SlaveAssignment.choosesOwnClothes(slave) */
			App.SlaveAssignment.individualSlaveReport(slave);
			App.SlaveAssignment.devotion(slave);
		}
	}

	/**
	 * @param {number} chance
	 * @param {0 | 1 | 2} hole
	 */
	function checkSlavePreg(chance, hole) {
		if (canPenetrate(S.HeadGirl) && tryKnockMeUp(slave, chance, hole, S.HeadGirl)) {
			r.push(`<span class="pregnant">${He} has become pregnant.</span>`);
		}
	}
};
