// cSpell:ignore lewds

/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.recruitGirls = function recruitGirls(slave) {
	/** @type {string[]} */
	let r = [];

	const arcology = V.arcologies[0];
	const targetArcology = V.arcologies.find((s) => s.direction === arcology.influenceTarget);

	const arcologyInfo = new App.Utils.Arcology(arcology);
	const targetArcologyInfo = targetArcology ? new App.Utils.Arcology(targetArcology) : null;

	const totalInt = slave.intelligence + slave.intelligenceImplant;
	const slavesLength = slaveCount();

	const {
		he, him, his, himself, girl, woman, women, He, His,
	} = getPronouns(slave);

	const idleTarget = calcIdleTarget();
	physicalAdjustments(slave);
	if (slave.health.tired > 80) {
		tooTired();
	} else if (V.recruiterTarget === "other arcologies") {
		influenceNeighbor(slave);
	} else if (slavesLength < idleTarget) {
		recruiting(slave);
	} else {
		idlePublicity(slave);
	}

	return r.join(" ");

	/** Get club ads bonus for Edo Revivalist recruitment
	 * @returns {number}
	 */
	function getClubAdsBonus() {
		let seed = 0;
		const sluts = App.Entity.facilities.club.employees();
		if (V.clubDecoration !== "standard" && sluts.length > 1) {
			const adMgr = new App.Ads.AdManager("club");
			sluts.forEach((s) => adMgr.tallySlave(s));
			for (const cat of App.Ads.getAllCategories()) {
				// protip: spend money on *accurate* ads, whether or not they match societal preferences
				if (adMgr.varietyBonus(cat) === 1 || adMgr.slavesMatchAds(cat)) {
					seed++;
				}
			}
		}
		return seed;
	}

	/**
	 * @returns {number}
	 */
	function calcIdleTarget() {
		if (V.recruiterIdleRule === "number") {
			return V.recruiterIdleNumber;
		} else if (V.recruiterIdleRule === "facility") {
			return App.Utils.recruiterFacilitySpace();
		} else {
			return Infinity;
		}
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function physicalAdjustments(slave) {
		if (slave.lactation && arcologyInfo.fsActive('FSPastoralist')) {
			slave.lactationDuration = 2;
			slave.boobs -= slave.boobsMilk;
			slave.boobsMilk = 0;
		}
		tired(slave);
	}

	function tooTired() {
		r.push(`用这一周从疲劳中恢复，并`);
		if (V.recruiterTarget === "other arcologies") {
			if (targetArcology !== undefined) {
				r.push(`最好准备好操纵${targetArcology.name}的文化。`);
			} else {
				r.push(`意识到你并未将邻近的生态建筑列为文化影响的目标，使${his}的委派毫无意义。`);
				if (V.oldRecruiterTarget) {
					V.recruiterTarget = clone(V.oldRecruiterTarget);
					r.push(`<span class="noteworthy">${He}重新开始招募${V.recruiterTarget}。</span>`);
					delete V.oldRecruiterTarget;
				}
			}
		} else if (slavesLength < idleTarget) {
			r.push(`最好准备好操纵${V.recruiterTarget}使其沦为奴隶。`);
		} else {
			r.push(`准备方法来更好地支持你的文化方向。`);
		}
		V.recruiterIOUs++;
	}

	/**
	 * @param {FC.ReportSlave} slave
	 */
	function influenceNeighbor(slave) {
		if (targetArcology !== undefined) {
			r.push(`担任驻${targetArcology.name}的性爱大使，这主要意味着${he}以${his}官方身份前往那里，并与当地显要公民发生具有文化影响力的性关系。`);

			const oldRepIncome = hashSum(V.lastWeeksRepIncome);
			r.push(He, App.SlaveAssignment.serveThePublic(slave));
			const netRecruiterEntertainmentIncome = hashSum(V.lastWeeksRepIncome) - oldRepIncome;
			const influence = Math.clamp(netRecruiterEntertainmentIncome * 0.01, 1, 3 + V.recruiterIOUs);
			V.recruiterIOUs = 0;

			if (arcologyInfo.fsActive('FSSubjugationist')) {
				if (targetArcologyInfo.fsActive('FSSubjugationist')) {
					if (arcology.FSSubjugationistRace === targetArcology.FSSubjugationistRace) {
						r.push(`${He} 推进其种族一致的`);
						if (slave.race === targetArcology.FSSubjugationistRace) {
							r.push(`臣服主义，${he} 对此再合适不过，因为 ${he} 是 ${addA(slave.race)} 奴隶 ${himself}。`);
							targetArcology.FSSubjugationist++;
						} else {
							r.push(`Subjugationism.`);
						}
						targetArcology.FSSubjugationist += influence;
					} else {
						r.push(`${He} 挑战其种族不匹配的`);
						if (slave.race !== targetArcology.FSSubjugationistRace) {
							r.push(`征服主义，${he}非常适用，因为${he}是${addA(slave.race)}的奴隶。`);
							targetArcology.FSSubjugationist--;
						} else {
							r.push(`Subjugationism.`);
						}
						targetArcology.FSSubjugationist -= influence;
					}
				} else if (targetArcologyInfo.fsActive('FSSupremacist') && arcology.FSSubjugationistRace === targetArcology.FSSupremacistRace) {
					r.push(`${He} 向其对立的一方发起挑战`);
					if (slave.race === targetArcology.FSSubjugationistRace) {
						r.push(`至上主义，${he} 对此再合适不过，因为 ${he} 是 ${addA(slave.race)} 奴隶 ${himself}。`);
						targetArcology.FSSupremacist--;
					} else {
						r.push(`Supremacism.`);
					}
					targetArcology.FSSupremacist -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSSupremacist')) {
				if (targetArcologyInfo.fsActive('FSSupremacist')) {
					if (arcology.FSSupremacistRace === targetArcology.FSSupremacistRace) {
						r.push(`${He} 推进其种族一致的`);
						if (slave.race !== targetArcology.FSSupremacistRace) {
							r.push(`至上主义，${he} 对此再合适不过，因为 ${he} 是 ${addA(slave.race)} 奴隶 ${himself}。`);
							targetArcology.FSSupremacist++;
						} else {
							r.push(`Supremacism.`);
						}
						targetArcology.FSSupremacist += influence;
					} else {
						r.push(`${He} 挑战其种族不匹配的`);
						if (slave.race === targetArcology.FSSupremacistRace) {
							r.push(`至上主义，${he}非常适用，因为${he}是${addA(slave.race)}的奴隶。`);
							targetArcology.FSSupremacist--;
						} else {
							r.push(`Supremacism.`);
						}
						targetArcology.FSSupremacist -= influence;
					}
				} else if (targetArcologyInfo.fsActive('FSSubjugationist') && arcology.FSSupremacistRace === targetArcology.FSSubjugationistRace) {
					r.push(`${He} 向其对立的一方发起挑战`);
					if (slave.race !== targetArcology.FSSupremacistRace) {
						r.push(`臣服主义，${he} 对此再合适不过，因为 ${he} 是 ${addA(slave.race)} 奴隶 ${himself}。`);
						targetArcology.FSSubjugationist--;
					} else {
						r.push(`Subjugationism.`);
					}
					targetArcology.FSSubjugationist -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSGenderRadicalist')) {
				if (targetArcologyInfo.fsActive('FSGenderRadicalist')) {
					r.push(`${He}在那里通过与任何人发生性关系并被任何人发生性关系来推进性别激进主义`);
					if (canDoAnal(slave) && canPenetrate(slave)) {
						r.push(`自愿的，这正好适合${he}，因为${he}完全有能力从`);
						if (slave.prostate > 0) {
							r.push(`prostate stimulation`);
						} else {
							r.push(`anal sex`);
						}
						r.push(`在fuck某人肛门时。`);
						targetArcology.FSGenderRadicalist++;
					} else {
						r.push(`willing.`);
					}
					targetArcology.FSGenderRadicalist += influence;
				} else if (targetArcologyInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`${He}在那里通过与任何人发生性关系并被任何人发生性关系来挑战性别原教旨主义`);
					if (canDoAnal(slave) && canPenetrate(slave)) {
						r.push(`自愿的，这正好适合${he}，因为${he}完全有能力从`);
						if (slave.prostate > 0) {
							r.push(`prostate stimulation`);
						} else {
							r.push(`anal sex`);
						}
						r.push(`在fuck某人肛门时。`);
						targetArcology.FSGenderFundamentalist--;
					} else {
						r.push(`willing.`);
					}
					targetArcology.FSGenderFundamentalist -= influence;
				}
			} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
				if (targetArcologyInfo.fsActive('FSGenderFundamentalist')) {
					r.push(`${He} 在当地通过表现得纯良而浪漫，推进了性别原教旨主义`);
					if (slave.genes === GenderGenes.FEMALE && slave.vagina > -1 && !slave.dick && !slave.scrotum) {
						r.push(`${girl}，这对${he}来说再合适不过，因为${he}是个正经的${woman}，身材就是为传教士体位而生的。`);
						targetArcology.FSGenderFundamentalist++;
					} else {
						r.push(`${girl}.`);
					}
					targetArcology.FSGenderFundamentalist += influence;
				} else if (targetArcologyInfo.fsActive('FSGenderRadicalist')) {
					r.push(`${He} 通过表现得纯良而浪漫，在当地挑战性别激进主义`);
					if (slave.genes === GenderGenes.FEMALE && slave.vagina > -1 && !slave.dick && !slave.scrotum) {
						r.push(`${girl}，这对${he}来说再合适不过，因为${he}是个正经的${woman}，身材就是为传教士体位而生的。`);
						targetArcology.FSGenderRadicalist--;
					} else {
						r.push(`${girl}.`);
					}
					targetArcology.FSGenderRadicalist -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSPaternalist')) {
				if (targetArcologyInfo.fsActive('FSPaternalist')) {
					r.push(`${He}以对性的${his}热情推进了那里的父权主义`);
					if (slave.energy > 95 && slave.trust > 50) {
						r.push(`奴隶制，${he} 对此再合适不过，因为 ${he} 是个轻信的慕男狂，除了做性奴隶之外根本不可能找到幸福。`);
						targetArcology.FSPaternalist++;
					} else {
						r.push(`slavery.`);
					}
					targetArcology.FSPaternalist += influence;
				} else if (targetArcologyInfo.fsActive('FSDegradationist')) {
					r.push(`${He} 在那里以 ${his} 对性的热情挑战堕落主义`);
					if (slave.energy > 95 && slave.trust > 50) {
						r.push(`奴隶制，${he} 对此再合适不过，因为 ${he} 是个轻信的慕男狂，除了做性奴隶之外根本不可能找到幸福。`);
						targetArcology.FSDegradationist--;
					} else {
						r.push(`slavery.`);
					}
					targetArcology.FSDegradationist -= influence;
				}
			} else if (arcologyInfo.fsActive('FSDegradationist')) {
				if (targetArcologyInfo.fsActive('FSDegradationist')) {
					r.push(`${He}通过以最屈辱的方式接受公众使用，推进了那里的堕落主义`);
					if (slave.energy > 95 && slave.trust < -50) {
						r.push(`方式，而${he}正适合这种方式，因为${he}是个受惊的女色情狂，对${he}渴望的性释放而言，恐惧是必不可少的成分。`);
						targetArcology.FSDegradationist++;
					} else {
						r.push(`ways.`);
					}
					targetArcology.FSDegradationist += influence;
				} else if (targetArcologyInfo.fsActive('FSPaternalist')) {
					r.push(`${He}通过以最屈辱的方式接受公众使用，挑战了那里的家长主义`);
					if (slave.energy > 95 && slave.trust < -50) {
						r.push(`方式，而${he}正适合这种方式，因为${he}是个受惊的女色情狂，对${he}渴望的性释放而言，恐惧是必不可少的成分。`);
						targetArcology.FSPaternalist--;
					} else {
						r.push(`ways.`);
					}
					targetArcology.FSPaternalist -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSIntellectualDependency')) {
				if (targetArcologyInfo.fsActive('FSIntellectualDependency')) {
					r.push(`${He}通过表现得永不满足来推进那里的智力依赖`);
					if (slave.energy > 95 && slave.attrXX > 95 && slave.attrXY > 95) {
						r.push(`派对 ${girl}，${he} 再适合不过了，因为 ${he} 几乎不会拒绝和任何人亲热。`);
						targetArcology.FSIntellectualDependency++;
					} else {
						r.push(`party ${girl}.`);
					}
					targetArcology.FSIntellectualDependency += influence;
				} else if (targetArcologyInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`${He} 在那里以贪得无厌的表现挑战奴隶职业主义`);
					if (slave.energy > 95 && slave.attrXX > 95 && slave.attrXY > 95) {
						r.push(`派对 ${girl}，${he} 再适合不过了，因为 ${he} 几乎不会拒绝和任何人亲热。`);
						targetArcology.FSSlaveProfessionalism--;
					} else {
						r.push(`party ${girl}.`);
					}
					targetArcology.FSSlaveProfessionalism -= influence;
				}
			} else if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
				if (targetArcologyInfo.fsActive('FSSlaveProfessionalism')) {
					r.push(`${He}通过向当地奴隶演示新技术，提升了那里的奴隶专业水平，让他们能`);
					if (totalInt > 95) {
						r.push(`学习，${he}最适合不过了，因为${he}足够聪明，能把${his}的知识传授给任何愿意倾听的人。`);
						targetArcology.FSSlaveProfessionalism++;
					} else {
						r.push(`learn.`);
					}
					targetArcology.FSSlaveProfessionalism += influence;
				} else if (targetArcologyInfo.fsActive('FSIntellectualDependency')) {
					r.push(`${He} 通过向当地奴隶演示新技术来挑战那里的智力依赖，以便`);
					if (totalInt > 95) {
						r.push(`学习，${he}最适合不过了，因为${he}足够聪明，能把${his}的知识传授给任何愿意倾听的人。`);
						targetArcology.FSIntellectualDependency--;
					} else {
						r.push(`learn.`);
					}
					targetArcology.FSIntellectualDependency -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSBodyPurist')) {
				if (targetArcologyInfo.fsActive('FSBodyPurist')) {
					r.push(`${He}在那里通过大量不加修饰的公开表现推进身体纯净主义`);
					if (isPure(slave)) {
						r.push(`裸露，这正好是 ${he} 所擅长的，因为 ${he} 是一个天然的美人。`);
						targetArcology.FSBodyPurist++;
					} else {
						r.push(`nudity.`);
					}
					targetArcology.FSBodyPurist += influence;
				} else if (targetArcologyInfo.fsActive('FSTransformationFetishist')) {
					r.push(`${He}在那里以大量不加修饰的公开来挑战变形恋物癖`);
					if (isPure(slave)) {
						r.push(`裸露，这正好是 ${he} 所擅长的，因为 ${he} 是一个天然的美人。`);
						targetArcology.FSTransformationFetishist--;
					} else {
						r.push(`nudity.`);
					}
					targetArcology.FSTransformationFetishist -= influence;
				}
			} else if (arcologyInfo.fsActive('FSTransformationFetishist')) {
				if (targetArcologyInfo.fsActive('FSTransformationFetishist')) {
					r.push(`${He} 在那里用很多下流的公众行为推进变形癖。`);
					if (isSurgicallyImproved(slave)) {
						r.push(`裸露，这正好适合 ${he}，因为 ${he} 是一个充满塑料的淫荡性娃娃。`);
						targetArcology.FSTransformationFetishist++;
					} else {
						r.push(`nudity.`);
					}
					targetArcology.FSTransformationFetishist += influence;
				} else if (targetArcologyInfo.fsActive('FSBodyPurist')) {
					r.push(`${He} 在那里用很多下流的公众行为挑战身体纯粹主义。`);
					if (isSurgicallyImproved(slave)) {
						r.push(`裸露，这正好适合 ${he}，因为 ${he} 是一个充满塑料的淫荡性娃娃。`);
						targetArcology.FSBodyPurist--;
					} else {
						r.push(`nudity.`);
					}
					targetArcology.FSBodyPurist -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSYouthPreferentialist')) {
				if (targetArcologyInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`${He} 通过偏袒更年轻的人，在当地推进年轻偏好主义`);
					if (slave.visualAge < 25) {
						r.push(`追求者，而且恰如其分地，因为 ${himself} 既友善又年轻。`);
						targetArcology.FSYouthPreferentialist++;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSYouthPreferentialist += influence;
				} else if (targetArcologyInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`${He} 通过偏袒更年轻的人，在当地挑战成熟偏好主义`);
					if (slave.visualAge < 25) {
						r.push(`追求者，而且恰如其分地，因为 ${himself} 既友善又年轻。`);
						targetArcology.FSMaturityPreferentialist--;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSMaturityPreferentialist -= influence;
				}
			} else if (arcologyInfo.fsActive('FSMaturityPreferentialist')) {
				if (targetArcologyInfo.fsActive('FSMaturityPreferentialist')) {
					r.push(`${He}在那里通过偏袒更成熟者来推进成熟偏好主义`);
					if (slave.visualAge > 35) {
						r.push(`追求者，还恰如其分地是位MILF ${himself}。`);
						targetArcology.FSMaturityPreferentialist++;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSMaturityPreferentialist += influence;
				} else if (targetArcologyInfo.fsActive('FSYouthPreferentialist')) {
					r.push(`${He}在那里通过偏爱更成熟的人来挑战青春偏好主义`);
					if (slave.visualAge > 35) {
						r.push(`追求者，还恰如其分地是位MILF ${himself}。`);
						targetArcology.FSYouthPreferentialist--;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSYouthPreferentialist -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSPetiteAdmiration')) {
				if (targetArcologyInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`${He}在那里通过偏袒高得多的人来推进娇小崇拜`);
					if (heightPass(slave)) {
						r.push(`追求者，还恰如其分地是个可爱矮小的${himself}。`);
						targetArcology.FSPetiteAdmiration++;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSPetiteAdmiration += influence;
				} else if (targetArcologyInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`${He}在那里通过偏爱高得多的人来挑战雕像般崇拜`);
					if (slave.visualAge < 25) {
						r.push(`求婚者，而 ${himself} 身材矮小，进一步拉大了体型差距。`);
						targetArcology.FSStatuesqueGlorification--;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSStatuesqueGlorification -= influence;
				}
			} else if (arcologyInfo.fsActive('FSStatuesqueGlorification')) {
				if (targetArcologyInfo.fsActive('FSStatuesqueGlorification')) {
					r.push(`${He} 通过偏袒高个子，在当地推进高挑身材崇拜`);
					if (heightPass(slave)) {
						r.push(`追求者，而且身为高大的${himself}，倒也恰如其分。`);
						targetArcology.FSStatuesqueGlorification++;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSStatuesqueGlorification += influence;
				} else if (targetArcologyInfo.fsActive('FSPetiteAdmiration')) {
					r.push(`${He} 通过偏袒高个子，在当地挑战娇小崇拜`);
					if (heightPass(slave)) {
						r.push(`追求者，而且身为高大的${himself}，倒也恰如其分。`);
						targetArcology.FSPetiteAdmiration--;
					} else {
						r.push(`suitors.`);
					}
					targetArcology.FSPetiteAdmiration -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
				if (targetArcologyInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`${He}在那里通过向${his}表达对轻盈优雅者的欣赏来推进苗条风尚`);
					if (slave.boobs < 500 && slave.butt < 3) {
						r.push(`伴侣，还因为${himself}是个身姿轻盈的瘦弱女孩。`);
						targetArcology.FSSlimnessEnthusiast++;
					} else {
						r.push(`partners.`);
					}
					targetArcology.FSSlimnessEnthusiast += influence;
				} else if (targetArcologyInfo.fsActive('FSAssetExpansionist')) {
					r.push(`${He}通过表现出${his}对纤细优雅的欣赏，在那里挑战资产扩张主义`);
					if (slave.boobs < 500 && slave.butt < 3) {
						r.push(`伴侣，还因为${himself}是个身姿轻盈的瘦弱女孩。`);
						targetArcology.FSAssetExpansionist--;
					} else {
						r.push(`partners.`);
					}
					targetArcology.FSAssetExpansionist -= influence;
				}
			} else if (arcologyInfo.fsActive('FSAssetExpansionist')) {
				if (targetArcologyInfo.fsActive('FSAssetExpansionist')) {
					r.push(`${He} 在那里通过展示 ${his} 对拥有健康胸部和`);
					if (slave.butt > 4 && slave.boobs > 800) {
						r.push(`臀部，以及${himself}那令人垂涎的丰满身材。`);
						targetArcology.FSAssetExpansionist++;
					} else {
						r.push(`臀部。`);
					}
					targetArcology.FSAssetExpansionist += influence;
				} else if (targetArcologyInfo.fsActive('FSSlimnessEnthusiast')) {
					r.push(`${He} 通过展示对拥有健康胸部和 ${his} 的伴侣的欣赏，挑战了瘦削狂热`);
					if (slave.butt > 4 && slave.boobs > 800) {
						r.push(`臀部，以及${himself}那令人垂涎的丰满身材。`);
						targetArcology.FSSlimnessEnthusiast--;
					} else {
						r.push(`臀部。`);
					}
					targetArcology.FSSlimnessEnthusiast -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSPastoralist')) {
				if (targetArcologyInfo.fsActive('FSPastoralist')) {
					r.push(`${He}通过尽可能淫荡地喝下大量牛奶，推进了那里的田园主义`);
					if (slave.lactation) {
						r.push(`可能的，或者完全不给${himself}挤奶，从而导致${his}的乳房在性交时喷出乳汁，无论${he}在移动还是毫无缘由。`);
						targetArcology.FSPastoralist++;
					} else {
						r.push(`possible.`);
					}
					targetArcology.FSPastoralist += influence;
				} else if (targetArcologyInfo.fsActive('FSCummunism')) {
					r.push(`${He}通过尽可能淫荡地喝下大量牛奶，挑战了那里的精产主义`);
					if (slave.lactation) {
						r.push(`可能的，或者完全不给${himself}挤奶，从而导致${his}的乳房在性交时喷出乳汁，无论${he}在移动还是毫无缘由。`);
						targetArcology.FSCummunism--;
					} else {
						r.push(`possible.`);
					}
					targetArcology.FSCummunism -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
				if (targetArcologyInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`${He}通过在其中的锻炼推进了那里的体格理想主义`);
					if (slave.muscles >= 50 && arcology.FSPhysicalIdealistLaw === 0) {
						r.push(`公开地、在公众场合进行高难度性爱，并通过公开记录的自我提升之旅来改善 ${his} 本已令人印象深刻的肌肉。`);
						targetArcology.FSPhysicalIdealist++;
					} else if (slave.muscles >= 20 && slave.muscles <= 50 && arcology.FSPhysicalIdealistLaw === 1) {
						r.push(`公开地，在公众场合进行体力消耗巨大的性爱马拉松，并在有公开记录的自我提升之旅中改善${his}本已惊人的耐力。`);
						targetArcology.FSPhysicalIdealist++;
					} else {
						r.push(`公开场合并且身体上`);
						if (arcology.FSPhysicalIdealistLaw === 1) {
							r.push(`exhausting`);
						} else {
							r.push(`challenging`);
						}
						r.push(`sex in public.`);
					}
					targetArcology.FSPhysicalIdealist += influence;
				} else if (targetArcologyInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`${He} 在那里通过锻炼挑战享乐主义颓废`);
					if (slave.muscles >= 50 && arcology.FSPhysicalIdealistLaw === 0) {
						r.push(`公开地、在公众场合进行高难度性爱，并通过公开记录的自我提升之旅来改善 ${his} 本已令人印象深刻的肌肉。`);
						targetArcology.FSHedonisticDecadence--;
					} else if (slave.muscles >= 20 && slave.muscles <= 50 && arcology.FSPhysicalIdealistLaw === 1) {
						r.push(`公开地，在公众场合进行体力消耗巨大的性爱马拉松，并在有公开记录的自我提升之旅中改善${his}本已惊人的耐力。`);
						targetArcology.FSHedonisticDecadence--;
					} else {
						r.push(`公开场合并且身体上`);
						if (arcology.FSPhysicalIdealistLaw === 1) {
							r.push(`exhausting`);
						} else {
							r.push(`challenging`);
						}
						r.push(`sex in public.`);
					}
					targetArcology.FSHedonisticDecadence -= influence;
				}
			} else if (arcologyInfo.fsActive('FSHedonisticDecadence')) {
				if (targetArcologyInfo.fsActive('FSHedonisticDecadence')) {
					r.push(`${He} 通过让 ${his} 时刻埋头大吃、一只手伸在 ${his} 的裤子里，并在 ${him} 兴致来时邀请靠近 ${him} 的任何人来一场速战速决，从而在那里助长了享乐主义的颓废。`);
					if (App.Data.misc.paraphiliaList.includes(slave.sexualFlaw)) {
						r.push(`${He}自豪地展现${his}的性癖好，并确保每个人都知道${he}喜欢什么以及${he}喜欢怎样的方式。`);
						targetArcology.FSHedonisticDecadence++;
					}
					targetArcology.FSHedonisticDecadence += influence;
				} else if (targetArcologyInfo.fsActive('FSPhysicalIdealist')) {
					r.push(`${He} 通过让 ${his} 时刻埋头大吃、一只手伸在 ${his} 的裤子里，并在 ${him} 兴致来时邀请靠近 ${him} 的任何人来一场速战速决，从而在那里挑战了肉体理想主义。`);
					if (App.Data.misc.paraphiliaList.includes(slave.sexualFlaw)) {
						r.push(`${He}自豪地展现${his}的性癖好，并确保每个人都知道${he}喜欢什么以及${he}喜欢怎样的方式。`);
						targetArcology.FSPhysicalIdealist--;
					}
					targetArcology.FSPhysicalIdealist -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSRepopulationFocus')) {
				if (targetArcologyInfo.fsActive('FSRepopulationFocus')) {
					r.push(`${He}在那里通过向${his}表达对生育力旺盛的伴侣的欣赏来推进鼓励生育主义`);
					if (slave.belly >= 10000) {
						r.push(`figures, and by`);
						if (slave.bellyPreg >= 8000) {
							r.push(`身怀六甲的${himself}。`);
						} else {
							r.push(`自豪地托着${his}大大鼓起的腹部。`);
						}
						targetArcology.FSRepopulationFocus++;
					} else {
						r.push(`figures.`);
					}
					targetArcology.FSRepopulationFocus += influence;
				} else if (targetArcologyInfo.fsActive('FSRestart')) {
					r.push(`${He} 借此挑战优生学，表现出 ${his} 对身材丰腴、生育力强的伴侣的欣赏，特别是那些未获得`);
					if (slave.belly >= 10000) {
						r.push(`society, and by`);
						if (slave.bellyPreg >= 8000) {
							r.push(`自豪地展示${his}无痕的孕肚。`);
						} else {
							r.push(`自豪地托着${his}极度膨胀、毫无印记的腹部。`);
						}
						targetArcology.FSRestart--;
					} else {
						r.push(`society.`);
					}
					targetArcology.FSRestart -= influence;
				}
			} else if (arcologyInfo.fsActive('FSRestart')) {
				if (targetArcologyInfo.fsActive('FSRestart')) {
					r.push(`${He}通过祝贺上层阶级夫妇、同时完全无视其他人，推进了那里的优生主义`);
					if (slave.belly < 1500 && !canGetPregnant(slave, !fertKnown(slave))) {
						r.push(`此外，还通过炫耀${his}没有孩子`);
						if (slave.pregKnown === 1) {
							r.push(`身体（尽管 ${he} 隐瞒了 ${his} 自己的怀孕）。`);
						} else {
							r.push(`身体。`);
						}
						targetArcology.FSRestart++;
					} else {
						r.push(`else.`);
					}
					targetArcology.FSRestart += influence;
				} else if (targetArcologyInfo.fsActive('FSRepopulationFocus')) {
					r.push(`${He}在那里通过严厉评判${he}所见的每一个怀孕女孩来挑战“繁衍主义”，同时大力赞扬高`);
					if (slave.belly < 1500 && !canGetPregnant(slave, !fertKnown(slave))) {
						r.push(`阶层，并通过炫耀 ${his} 未生育的`);
						if (slave.pregKnown === 1) {
							r.push(`身体（尽管 ${he} 隐瞒了 ${his} 自己的怀孕）。`);
						} else {
							r.push(`身体。`);
						}
						targetArcology.FSRepopulationFocus--;
					} else {
						r.push(`class.`);
					}
					targetArcology.FSRepopulationFocus -= influence;
				}
			}
			if (arcologyInfo.fsActive('FSChattelReligionist')) {
				if (targetArcologyInfo.fsActive('FSChattelReligionist')) {
					r.push(`${He}在那里通过持续不断的公开崇拜——既有性方面的，也有`);
					if (slave.devotion > 95 && totalInt > 95) {
						r.push(`传统的，并通过创作 ${his} 自己的一系列关于你性能力和魅力的灵修作品。`);
						targetArcology.FSChattelReligionist++;
					} else {
						r.push(`traditional.`);
					}
					targetArcology.FSChattelReligionist += influence;
				}
			}
			if (arcologyInfo.fsActive('FSRomanRevivalist')) {
				if (targetArcologyInfo.fsActive('FSRomanRevivalist')) {
					r.push(`${He} 通过积极参与日常公共罗马活动，推动了那里的罗马复兴主义。`);
					if (canTalk(slave) && totalInt > 95) {
						r.push(`生活，${he}对此再合适不过，因为${he}拥有足够的智慧，在与市民交谈时坚持${his}己见。`);
						targetArcology.FSRomanRevivalist++;
					} else {
						r.push(`life.`);
					}
					targetArcology.FSRomanRevivalist += influence;
				}
			} else if (arcologyInfo.fsActive('FSNeoImperialist')) {
				if (targetArcologyInfo.fsActive('FSNeoImperialist')) {
					r.push(`${He}以生态建筑群的标准衡量优雅与魅力，在当地推进了新帝国主义`);
					if (canTalk(slave) && totalInt > 95) {
						r.push(`精英，用 ${his} 犀利的机智就任何富有贵族最喜欢的话题——他们自己的社会重要性——优雅地说服他们。`);
						targetArcology.FSNeoImperialist++;
					} else {
						r.push(`elites.`);
					}
					targetArcology.FSNeoImperialist += influence;
				}
			} else if (arcologyInfo.fsActive('FSAztecRevivalist')) {
				if (targetArcologyInfo.fsActive('FSAztecRevivalist')) {
					r.push(`${He}通过积极参与更血腥的，在那里推进阿兹特克复兴主义。`);
					if (slave.skill.combat > 60) {
						r.push(`眼镜，${he} 戴正合适，因为 ${he} 见血的经验足够多，能让它看起来不错。`);
						targetArcology.FSAztecRevivalist++;
					} else {
						r.push(`spectacles.`);
					}
					targetArcology.FSAztecRevivalist += influence;
				}
			} else if (arcologyInfo.fsActive('FSEgyptianRevivalist')) {
				if (targetArcologyInfo.fsActive('FSEgyptianRevivalist')) {
					r.push(`${He}通过在一轮又一轮无休止的奢靡享乐中扮演${his}的角色，在当地推进了埃及复兴主义`);
					if (App.Utils.hasFamilySex(slave)) {
						r.push(`娱乐活动，而${he}非常适合这个，因为人人都知道${he}到头来会回家和血亲做爱。`);
						targetArcology.FSEgyptianRevivalist++;
					} else {
						r.push(`entertainments.`);
					}
					targetArcology.FSEgyptianRevivalist += influence;
				}
			} else if (arcologyInfo.fsActive('FSEdoRevivalist')) {
				if (targetArcologyInfo.fsActive('FSEdoRevivalist')) {
					r.push(`${He}在那里通过巧妙融合性诱惑与优雅的`);
					if (slave.skill.entertainment > 95) {
						r.push(`得体礼仪，${he}非常适合此道，因为没有哪个奴隶能声称比${him}更善于招待绅士访客。`);
						targetArcology.FSEdoRevivalist++;
					} else {
						r.push(`propriety.`);
					}
					targetArcology.FSEdoRevivalist += influence;
				}
			} else if (arcologyInfo.fsActive('FSArabianRevivalist')) {
				if (targetArcologyInfo.fsActive('FSArabianRevivalist')) {
					r.push(`${He}通过帮助公民改善其奴隶的性`);
					if (slave.fetishKnown && (slave.fetish === Fetish.SADIST || slave.fetish === Fetish.DOM)) {
						r.push(`技能，这正好是${he}的强项，因为${he}天生就占优势，而且最喜欢 fucking ${his} 的下等人。`);
						targetArcology.FSArabianRevivalist++;
					} else {
						r.push(`skills.`);
					}
					targetArcology.FSArabianRevivalist += influence;
				}
			} else if (arcologyInfo.fsActive('FSChineseRevivalist')) {
				if (targetArcologyInfo.fsActive('FSChineseRevivalist')) {
					r.push(`${He}通过帮助市民改善其奴隶的风水，在当地推进了中国复兴主义`);
					if (totalInt > 110) {
						r.push(`安排，而这正是${he}最适合的，因为${he}拥有做出真正贡献的智慧和学识。`);
						targetArcology.FSChineseRevivalist++;
					} else {
						r.push(`arrangements.`);
					}
					targetArcology.FSChineseRevivalist += influence;
				}
			} else if (arcologyInfo.fsActive('FSAntebellumRevivalist')) {
				if (targetArcologyInfo.fsActive('FSAntebellumRevivalist')) {
					r.push(`${He}通过帮助市民让他们的奴隶更随和、更富娱乐性，在当地推进了南方旧制复兴主义，`);
					if (slave.skill.entertainment > 95) {
						r.push(`这正适合${he}，因为${he}可是个相当出色的表演者${himself}。`);
						targetArcology.FSAntebellumRevivalist++;
					} else if (slave.behavioralQuirk === BehavioralQuirk.FUNNY) {
						r.push(`这对${he}来说再合适不过，因为${he}很有幽默感。`);
						targetArcology.FSAntebellumRevivalist++;
					} else {
						r.push(`但 ${his} 的表现确实有待提高。`);
					}
					targetArcology.FSAntebellumRevivalist += influence;
				}
			}
		} else {
			r.push(`被指派为他方生态建筑群的性爱大使，但你尚未将任何邻近的生态建筑群定为文化影响力的目标，因此这项指派毫无意义。`);
			if (V.oldRecruiterTarget) {
				V.recruiterTarget = clone(V.oldRecruiterTarget);
				r.push(`<span class="yellow">${He}回去招募${V.recruiterTarget}了。</span>`);
				delete V.oldRecruiterTarget;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function recruiting(slave) {
		let progress = random(0, 1);

		r.push(`利用你的网络资源和一些<span class="cash">微薄资金</span>，说服来自旧世界的${V.recruiterTarget}移民过来接受自愿奴役。`);

		if (V.recruiterIOUs > 0) {
			progress += V.recruiterIOUs;
			V.recruiterIOUs = 0;
		}

		if (slave.devotion > 95) {
			r.push(`${His}对你的极度忠诚使${him}完全令人信服。`);
			progress += 2;
		} else if (slave.devotion > 50) {
			r.push(`${His} 对您的忠诚为 ${him} 增添了信念。`);
			progress += 1;
		} else {
			r.push(`${His}对你不够专一的感情让${him}缺乏信念。`);
		}

		if (App.Data.Careers.Leader.recruiter.includes(slave.career)) {
			r.push(`${He}在${he}成为奴隶之前就有招募经验。`);
			progress += 2;
		} else if (slave.skill.recruiter >= Constant.MASTERED_XP) {
			r.push(`${He} 曾为你工作，具有招募经验。`);
			progress += 2;
		} else if (slave.skill.recruiter > 120) {
			r.push(`${He}拥有足够的招募经验，可以开始加以运用。`);
			progress += 1;
		}
		if (slave.skill.recruiter < Constant.MASTERED_XP) {
			const skillIncrease = random(1, 3 + Math.floor(slave.devotion / 15) + Math.floor((totalInt) / 15));
			r.push(slaveSkillIncrease('recruiter', slave, skillIncrease));
		}

		if (totalInt > 50) {
			r.push(`${His}的智慧使${him}能巧妙地诱捕潜在的奴隶。`);
			progress += 1;
		}

		if (slave.skill.entertainment >= 100) {
			r.push(`${He}拥有说服任何目标所需的娱乐技巧。`);
			progress += 2;
		} else if (slave.skill.entertainment > 60) {
			r.push(`${He}拥有足以吸引大多数目标的娱乐专长。`);
			progress += 1.5;
		} else if (slave.skill.entertainment > 30) {
			r.push(`${He}具备必要的娱乐技能，能成功与${his}目标调情逗趣。`);
			progress += 1;
		} else if (slave.skill.entertainment > 10) {
			r.push(`${His}平庸的娱乐技巧丝毫无法说服${his}的目标。`);
		} else {
			r.push(`${His}完全缺乏娱乐技能，严重妨碍了${his}的努力。`);
			progress -= 1;
		}

		if (slave.bellyPreg >= 300000) {
			r.push(`${His}巨大且过度充盈的子宫不利于${his}招募奴隶的努力。它会让人恐惧自己变成不过是个装满婴儿的袋子。`);
			progress -= 3;
		}

		const clubSlaves = App.Utils.sortedEmployees(App.Entity.facilities.club);
		if (V.clubUpgradePDAs === 1 && clubSlaves.length > 0) {
			r.push(`${V.clubName}中的奴隶们把${him}在人群中工作时听来的提示转告给${him}，为其提供帮助。`);
			clubSlaves.forEach(() => progress += 0.5);
		}

		if (V.recruiterTarget === "desperate whores") {
			if (S.Recruiter.counter.publicUse > 200) {
				r.push(`作为一个经验丰富的 slut，当${he}说做你的奴隶妓女会比在街上拉客更安全、更健康时，${he}从经验中说话。`);
				progress += 1;
			} else {
				r.push(`${He}尽${his}所能说服他们，成为你的奴隶妓女比在街头拉客更安全、更健康。`);
			}
		} else if (V.recruiterTarget === "expectant mothers") { // now you can ginger too
			if ((S.Recruiter.belly >= 1500 || App.Data.misc.fakeBellies.includes(S.Recruiter.bellyAccessory) && S.Recruiter.weight < 130) || S.Recruiter.belly >= 100000) {
				if (S.Recruiter.preg > S.Recruiter.pregData.normalBirth / 8) {
					r.push(`由于${he}的${himself}明显怀孕，${he}在${he}说自由城市医学能保障她们及其孕期安全健康时，说得很有权威。`);
				} else {
					r.push(`由于${he}看起来明显怀孕了，当${he}说自由之城的医学能保障她们及其胎儿安全健康时，${he}更有说服力。`);
				}
				progress += 1;
			} else {
				r.push(`${He} 竭尽${his}所能，让他们相信自由之城的医术能保障他们及其胎儿的安全与健康。`);
			}
		} else if (V.recruiterTarget === "young migrants") {
			if (S.Recruiter.health.condition >= 80 && S.Recruiter.face > 10) {
				r.push(`${His}可爱的面容和焕发的健康大有说服力，让他们相信成为你的奴隶意味着更好的生活。`);
				progress += 1;
			} else {
				r.push(`${He}尽${his}所能说服他们，成为你的奴隶意味着更好的生活。`);
			}
		} else if (V.recruiterTarget === "dissolute sissies") {
			if (S.Recruiter.dick > 1 && canAchieveErection(S.Recruiter) && !S.Recruiter.chastityPenis) {
				r.push(`${He} 咯咯笑并炫耀着 ${his} 的勃起，这让说服他们相信你的男奴们享受着性满足的生活变得轻而易举。`);
				progress += 1;
			} else {
				r.push(`${He} 尽${his}所能让他们相信，你那些长着阴茎的奴隶过着性满足的生活。`);
			}
		} else if (V.recruiterTarget === "reassignment candidates") {
			if (((S.Recruiter.balls > 0 && S.Recruiter.ovaries === 0 && S.Recruiter.genes === GenderGenes.FEMALE) || (S.Recruiter.ovaries === 1 && S.Recruiter.scrotum === 0 && S.Recruiter.genes === GenderGenes.MALE)) && S.Recruiter.face > 10) { // turn into appearance checks!
				r.push(`${He}展示${his}漂亮的脸蛋，并描述${his}在你照管下的特殊生理状况，使他们相信你会把他们变成快乐的小奴隶女孩。`);
				progress += 1;
			} else {
				r.push(`${He} 尽${his}最大的努力，让他们相信你会把他们变成快乐的小奴隶女孩。`);
			}
		} else if (V.recruiterTarget === "recent divorcees") {
			if (S.Recruiter.devotion + S.Recruiter.trust >= 175) {
				r.push(`${His}对你的全心奉献在很大程度上让他们相信，你会比他们以前的伴侣为他们提供多得多。`);
				progress += 1;
			} else {
				r.push(`${He}尽${his}最大努力说服他们，你会给予支持。`);
			}
		}

		if (slave.rules.living !== "luxurious") {
			r.push(`如果${he}能炫耀奢华的生活水准，${He}会更有效。`);
			progress -= 1;
		}

		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
		progress *= pMod;
		if (pMod < 1) {
			const loss = Math.floor((1 - pMod) * 100);
			r.push(`由于 ${his} 的兼职工作，${he} 的效率降低了 ${loss}%。`);
		}
		V.recruiterProgress += progress;

		if (V.recruiterProgress > 7) {
			r.push(`${He}有几个非常合适的人选，可能很快就会让其中一个同意被奴役。`);
		} else if (V.recruiterProgress > 3) {
			r.push(`${He}有一些可发展的对象，但还需要更多时间才能让他们同意被奴役。`);
		} else {
			r.push(`${He}目前还没有真正合适的人选，还需多做工作才能让人同意被奴役。`);
		}

		if (slave.rules.living === "luxurious") {
			r.push(`持续获此信任担任该职位 <span class="devotion inc">会提升 ${his} 对你的忠诚度</span>，并促使 ${him} 转而 <span class="trust inc">信任你。</span>`);
			slave.devotion += 4;
			slave.trust += 4;
		} else {
			r.push(`持续获此信任担任该职位 <span class="devotion inc">会略微提升 ${his} 对你的忠诚度，</span> 不过 ${he} 心存些许疑虑，因为 ${he} 不被允许拥有一间 ${his} 自己的房间，好让 ${him} 与其他奴隶区分开来。`);
			slave.devotion += 1;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 *
	 */
	function idlePublicity(slave) {
		// submitted by FireDrops

		let FSmatch = 0; // FSmatch means recruiter's appearance displays FS ideas
		let FSdefend = 0; // FSdefend is intelligence-based advocation for your FS
		const FSIntMod = Math.floor(totalInt / 32);
		let seed = 0;
		const modScore = SlaveStatsChecker.modScore(slave);

		r.push(`tries to maintain ${his} 潜在对象的网络，但未向任何人承诺一个位置，在 ${arcology.name}, since you already control`);
		if (slavesLength > idleTarget) {
			r.push(`more sex slaves than`);
		} else {
			r.push(`as many sex slaves as`);
		}
		r.push(`${his} assigned goal.`);

		seed -= (6 - (6 * slave.skill.entertainment / 100));
		seed -= (3 - (3 * slave.face / 100));
		if (totalInt < -15) {
			seed = Math.min(seed, totalInt / 10);
		}
		if (seed < 0) {
			// catches overload from very high entertainment
			V.recruiterProgress += seed / 10;
		}
		V.recruiterProgress = Math.max(V.recruiterProgress, 0);

		if (totalInt > 15) {
			if (slave.skill.entertainment >= 100) {
				r.push(`${His} 对调情和交谈的熟练掌握持续引诱他们,`);
				if (slave.face > 95) {
					r.push(`and with ${his} nearly perfect face they instinctively trust ${him}.`);
				} else {
					r.push(`although ${he} might have done better still if ${he} were prettier.`);
				}
			} else {
				r.push(`${He} uses what conversation skill ${he} 必须让他们对奴役保持兴趣,`);
				if (slave.face > 40) {
					r.push(`而能想到自己竟能与这样的美人同住一个屋檐下，这念头也让人心里舒坦。`);
				} else {
					r.push(`but ${his} face isn't attractive enough to hold their attention.`);
				}
			}
		} else {
			r.push(`Unfortunately ${he}'s just not smart enough to manage such a delicate balance and some potential slaves inevitably drift away.`);
		}

		r.push(`${He} uses ${his} extra time and <span class="cash">recruitment allowance</span> 本周参观生态建筑，并比平时更积极地在你的家族社交媒体账号上发帖, <span class="reputation inc">building up your reputation.</span>`);

		/**
		 * Conditional push:
		 * if V.showEWM is set, is a function that pushes the arguments into r
		 * otherwise is a function that just silently consumes the arguments
		 * @type {function(...string): void}
		 */
		const pushEWM = V.showEWM === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID)) ? (...str) => r.push(...str) : () => {};

		seed = 10;
		if (slave.skill.entertainment > 10) {
			if (slave.face > 40) {
				if (slave.skill.entertainment >= 100) {
					pushEWM(`${His} 出众的容貌与天生的艺术才华令巨构城市惊叹，让许多人一见倾心。`);
				} else if (slave.skill.entertainment > 60) {
					pushEWM(`${His} good looks draw quite an audience; ${he} entertains them reasonably well.`);
				} else if (slave.skill.entertainment > 30) {
					pushEWM(`${His} 这张脸对某一类人群颇有吸引力，他们多半是在寻找性爱录像，而非优质娱乐内容。`);
				}
				seed += slave.face * slave.skill.entertainment / 30;
			} else {
				if (slave.skill.entertainment >= 100) {
					pushEWM(`所有`);
				} else if (slave.skill.entertainment > 60) {
					pushEWM(`Many`);
				} else if (slave.skill.entertainment > 30) {
					pushEWM(`Some`);
				} else {
					pushEWM(`A few`);
				}
				pushEWM(`of ${his} 更机智的台词会被人点赞并转发，但 ${his} 这张脸实在难以吸引多少目光。`);
				seed += slave.skill.entertainment / 30;
			}
		} else {
			pushEWM(`不少人报名观看 ${his} feeds, but unsubscribe due to ${his} amateur presentation.`);
		}
		if (totalInt > 15) {
			pushEWM(`${He} 对热门话题发表深思熟虑的评论。`);
			seed += FSIntMod;
		} else {
			pushEWM(`${He} 缺乏构思深刻言论的智慧; a lot the time ${he} merely +1s what others have said.`);
		}
		if (V.studio && slave.porn.viewerCount >= 10000 && slave.porn.prestige > 0) {
			pushEWM(`${His} 来自弧庄色情作品的粉丝群大幅推高 ${his} followers count.`);
			seed += slave.porn.prestige * 3;
		}

		/** @type {string[]} */
		const FSstrings = [];

		/** Conditional push for FS match strings (which will get concatenated to r AFTER the FS match/defend summary)
		 * @type {function(...string): void}
		 */
		const pushFS = V.showEWM === 1 || (V.favSeparateReport === 1 && V.favorites.includes(slave.ID)) ? (...str) => FSstrings.push(...str) : () => {};

		if (V.recruiterIOUs > 0) {
			seed += V.recruiterIOUs;
			FSdefend += V.recruiterIOUs;
			V.recruiterIOUs = 0;
		}

		if (arcologyInfo.fsActive('FSSupremacist')) {
			if (totalInt > 50) {
				seed += 2;
				FSdefend++;
				arcology.FSSupremacist += 0.01 * V.FSSingleSlaveRep * FSIntMod;
				if (slave.race !== arcology.FSSupremacistRace) {
					pushFS(`${He} patiently explains how ${slave.race} ${girl}s like ${himself} 受益于其正当的坚定引导 ${arcology.FSSupremacistRace} masters.`);
					arcology.FSSupremacist += 0.01 * V.FSSingleSlaveRep;
				} else {
					pushFS(`${He} makes the clear case for ${arcology.FSSupremacistRace} superiority, although as an enslaved ${slave.race} ${woman} ${his} words are a bit hollow.`);
				}
			} else if (slave.race !== arcology.FSSupremacistRace) {
				pushFS(`The dumb ${slave.race} bitch can't even repeat ${his} Supremacist indoctrination properly.`);
			} else {
				pushFS(`${He} flubs ${his} 台词糟糕到没人会相信 ${arcology.FSSupremacistRace} people make better leaders.`);
			}
		}
		if (arcologyInfo.fsActive('FSSubjugationist')) {
			if (totalInt > 50) {
				seed += 2;
				FSdefend++;
				arcology.FSSubjugationist += 0.01 * V.FSSingleSlaveRep * FSIntMod;
				if (slave.race === arcology.FSSubjugationistRace) {
					pushFS(`It's always a pleasure to hear ${addA(slave.race)} 奴隶承认了所有那些过失， ${his} 这类需要加以管教的。`);
					arcology.FSSubjugationist += 0.01 * V.FSSingleSlaveRep;
				}
			} else if (slave.race !== arcology.FSSupremacistRace) {
				pushFS(`The dumb ${slave.race} bitch can't even repeat ${his} Supremacist indoctrination properly.`);
			} else {
				pushFS(`${He} flubs ${his} 台词糟糕到没人会相信 ${arcology.FSSupremacistRace} people make better leaders.`);
			}
		}
		if (arcologyInfo.fsActive('FSGenderRadicalist')) {
			if (slave.dick > 0 && (slave.balls < 1 || slave.boobs > 400)) {
				if (slave.anus > 0 && canDoAnal(slave)) {
					pushFS(`${His} 公开展示娘化伪娘用肛交能达到多强烈的高潮 — 每天在不同的室内阳台上 — draw plenty of attention.`);
					seed += 4;
				} else {
					pushFS(`${He} 通过欢快地炫耀吸引了一点注意 ${his}`);
					if (slave.balls < 1) {
						pushFS(`soft bitch-clit`);
					} else {
						pushFS(`intersex anatomy`);
					}
					pushFS(`在你生态建筑的公共大道上,`);
					if (!canDoAnal(slave)) {
						pushFS(`since ${he} can't take it any further.`);
					} else {
						pushFS(`being careful not to risk ${his} virgin backdoor.`);
					}
					seed += 1;
				}
				FSmatch++;
				arcology.FSGenderRadicalist += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`${He} 只是没有合适的身体部位组合，来亲身展示你那由急切、长着少女阴茎的臀奴组成的乌托邦。`);
			}
		} else if (arcologyInfo.fsActive('FSGenderFundamentalist')) {
			if (slave.balls < 1 && slave.dick < 1 && slave.vagina >= 0) {
				if (arcologyInfo.fsActive('FSRestart')) {
					pushFS(`${He} posts plenty of seductive photos emphasizing ${his} feminine curves, including lewds showing off ${his} 天然阴道，为你提倡天然女性的运动带来更多关注。`);
					seed += 1;
				} else if (slave.bellyPreg >= 1500 || App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
					if (slave.bellyPreg >= 1500) {
						pushFS(`${He} 毫不羞耻地裸体直播产科健康检查，并承诺会一直播出类似画面，直到分娩时也照播不误。`);
						seed += 4;
					} else {
						pushFS(`With some discreet editing, ${he} uploads fake ultrasounds to match ${his} 塑料孕肚，为你的生育宣传带来更多一点关注。`);
						seed += 1;
					}
				} else if (slave.vagina >= 0) {
					pushFS(`${He} posts plenty of seductive photos emphasizing ${his} feminine curves, including lewds showing off ${his} 天然阴道，为你提倡天然女性的运动带来更多关注。`);
				}
				FSmatch++;
				arcology.FSGenderFundamentalist += 0.01 * V.FSSingleSlaveRep;
			} else if (slave.balls < 1 && slave.dick < 1) { // null - no vagina and also no dick or balls
				pushFS(`${He} tries to post photos emphasizing ${his} feminine curves, although ${his} attempts to tastefully conceal ${his} 缺少女性生殖器会被一些观众注意到。`);
			} else { // masculine - has dick or balls
				pushFS(`关于女性在家中天然顺从主人这一话题，你的招募者若能……会更有说服力 ${he} didn't keep readjusting ${his} junk.`);
			}
		}
		if (arcologyInfo.fsActive('FSPaternalist')) {
			if (slave.devotion + slave.trust > 150 || slave.relationship === -3) {
				if (slave.intelligenceImplant >= 15) {
					pushFS(`All week ${he} shares original poetry in which ${his} love for you shines `);
					if (slave.health.condition > 40) {
						pushFS(`through, and ${his} 健康的身体在每次现场亮相中都光彩照人。`);
						seed += 1;
					} else {
						pushFS(`through.`);
					}
					seed += 1;
					arcology.FSPaternalist += 0.02 * V.FSSingleSlaveRep;
				} else {
					pushFS(`尽管 ${he} clearly adores ${his} ${getWrittenTitle(slave)},`);
					if (slave.health.condition > 40) {
						pushFS(`with ${his} perfect health visibly manifesting your care,`);
						seed += 1;
					}
					pushFS(`未受过教育的奴隶难以充分且有条理地表达 ${his} affection.`);
					arcology.FSPaternalist += 0.01 * V.FSSingleSlaveRep;
				}
				seed += 1;
				FSdefend++;
			} else {
				pushFS(`${His} 对你善举的赞扬缺少个人情谊的特殊温度，因此并不怎么打动人。`);
			}
		} else if (arcologyInfo.fsActive('FSDegradationist')) {
			if (totalInt > 50) {
				pushFS(`通常情况下，你会惩罚表现出独立思考的奴隶，但当 ${slave.slaveName}`);
				if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
					pushFS(`goes public in all ${his} 用花哨浮华、改装堆砌的荣光，捍卫奴隶主随意处置其财产的法律权利, ${he}'s earned a brief reprieve.`);
					seed += 1;
					FSmatch++;
					arcology.FSDegradationist += 0.01 * V.FSSingleSlaveRep;
				} else {
					pushFS(`捍卫所有者随心所欲使用其财产的权利, ${he}'s earned some consideration: perhaps you could "reward" ${him} 再加上一个额外的穿孔或一个放荡的新纹身。`);
				}
				seed += 1;
				FSdefend++;
				arcology.FSDegradationist += 0.01 * V.FSSingleSlaveRep * FSIntMod;
			} else {
				if (modScore.total > 15 || (modScore.piercing > 8 && modScore.tat > 5)) {
					pushFS(`Just the sight of ${slave.slaveName}'s provocatively decorated body entices ${his} online "friends" to share multiple scenarios for raping ${him}, 虽然这份荣誉浪费在这个愚蠢的肉便器身上。`);
					seed += 1;
					FSmatch++;
					arcology.FSDegradationist += 0.01 * V.FSSingleSlaveRep;
				} else {
					pushFS(`${He} 不够聪明，理解不了那种巨型建筑里奴隶洞存在的唯一目的就是被强奸的原始诱惑，也不 ${his} 身体已经退化得足够严重，足以用来做广告宣传了。`);
				}
			}
		}
		if (arcologyInfo.fsActive('FSIntellectualDependency')) {
			if (arcology.FSIntellectualDependencyLawBeauty === 1 && bimboScore(slave) >= 6) {
				if (slave.energy > 95) {
					if (totalInt < -50) {
						pushFS(`${His} 这一周都在和其他无脑美女竞争，而当比赛不可避免地转向性爱时，还通常能让围观者大饱眼福。`);
						seed += 3;
					} else {
						pushFS(`本周的软色情写真拍摄明显展现了一位无脑美女，尽管感觉这组照片被倾注了过多心思。`);
					}
					seed += 1;
					FSmatch++;
					arcology.FSIntellectualDependency += 0.01 * V.FSSingleSlaveRep;
				} else {
					pushFS(`而 ${he} 可能外表像个无脑美人, ${he} 却缺乏与之相称的性欲。`);
				}
				seed += 1;
			} else if (slave.energy > 95) {
				if (totalInt < -50) {
					pushFS(`${His} 这一周都在生态建筑里漫无目的地游荡，令任何能与之共度时光的人欣喜不已 ${him} with ${his} simple ways.`);
					seed += 3;
				} else {
					pushFS(`${He} 展现出赤裸的欲望，但缺少无脑美人常见的其他特质，妨碍了 ${his} efforts.`);
				}
				seed += 1;
				FSmatch++;
				arcology.FSIntellectualDependency += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`${He} 只是没有通宵狂欢的精力。`);
			}
		} else if (arcologyInfo.fsActive('FSSlaveProfessionalism')) {
			if (slave.accent <= 1) {
				if (totalInt > 50) {
					if (totalInt > 95) {
						if (slave.skill.entertainment + slave.skill.whoring + slave.skill.oral + slave.skill.anal + slave.skill.vaginal + slave.skill.penetrative >= 400) {
							pushFS(`Each week ${he} hosts ${his} 自己的研讨会，演示新颖刺激的性技巧，其中有些甚至是 ${his} own creation.`);
							seed += 1;
						} else {
							pushFS(`${He} uses ${his} 聪明的头脑，用来展示一个奴隶真正能做到什么，但 ${he} 缺乏实用技能，能做到的终究有限。`);
						}
						seed += 2;
						FSdefend++;
						arcology.FSSlaveProfessionalism += 0.01 * V.FSSingleSlaveRep * FSIntMod;
					} else if (slave.skill.entertainment + slave.skill.whoring + slave.skill.oral + slave.skill.anal + slave.skill.vaginal + slave.skill.penetrative >= 400) {
						pushFS(`${He} participates in a weekly article showcasing skills every slave needs. However, only being able to recite learned information limits ${him}.`);
						seed += 1;
					} else {
						pushFS(`${He} attempts to be a sexual trendsetter, but is neither smart nor skilled enough to achieve anything of interest.`);
					}
					seed += 1;
					FSmatch++;
					arcology.FSSlaveProfessionalism += 0.01 * V.FSSingleSlaveRep;
				} else {
					pushFS(`${He} 不够聪明，解释不了职业奴隶究竟是什么，也说不清它与受过训练的奴隶有何区别。`);
				}
			} else {
				pushFS(`${His} inability to speak ${V.language} properly makes ${him} a relatively poor spokes${woman} for trained slaves.`);
			}
		}
		if (arcologyInfo.fsActive('FSBodyPurist')) {
			if (slave.piercing.corset.weight === 0 && modScore.piercing < 3 && modScore.tat < 2) {
				if (slave.boobsImplant === 0 && slave.buttImplant === 0 && slave.waist >= -95) {
					pushFS(`${He} 在本周发布的一组可爱而富有艺术感的色情照片画廊中展现出纯粹的性感，呈现了每一分天然的 ${V.showInches === 2 ? `inch` : `centimeter`} of ${his} 身体。`);
				} else if (slave.boobsImplant === 0 && slave.buttImplant === 0) {
					pushFS(`本周的软色情写真令人赏心悦目: only ${his} unnatural waistline mars ${his} 美，而这很难怪罪到模特身上。`);
				} else {
					pushFS(`${His} 无瑕的肌肤在本周的色情摄影棚图集中闪耀着艺术光彩，但……的形状 ${his} 曲线明显过于人工化。`);
				}
				if (slave.boobsImplant === 0) {
					seed += 1;
				}
				if (slave.buttImplant === 0) {
					seed += 1;
				}
				if (slave.waist >= -95) {
					seed += 1;
				}
				seed += 1;
				FSmatch++;
				arcology.FSBodyPurist += 0.01 * V.FSSingleSlaveRep;
			} else if (slave.boobsImplant === 0 && slave.buttImplant === 0 && slave.waist >= -95) {
				pushFS(`${His} 最近的写真集勉强能看: you can hardly see the ${woman} beneath ${his} blatant body art.`);
			} else {
				pushFS(`${He} is burdened by the knowledge that ${his} 大幅改动不符合你对纯净的理想，而且导致未能出席预定的拍摄。`);
			}
		} else if (arcologyInfo.fsActive('FSTransformationFetishist')) {
			if (slave.boobsImplant > 0 && slave.buttImplant > 0 && slave.lipsImplant > 0) {
				if (slave.waist < -95 || slave.teeth === "pointy" || slave.teeth === "fangs" || !hasAllNaturalLimbs(slave) || (slave.vagina > -1 && slave.dick > 6)) {
					pushFS(`在弧城各商家举办的一系列巧妙策划的宣传活动，微妙地聚焦于 ${his} 每一场中的超自然生理机能。`);
					seed += 4;
				} else {
					if (V.seeExtreme === 1) {
						pushFS(`${His} 增强的身体固然有其吸引力，但当你回顾本周的宣传总结时，你开始怀疑是否 ${he} could be still more extremely <span style="italic">transformed<span>.`);
					} else if (slave.vagina > -1 && slave.dick > 0) {
						pushFS(`${His} 特殊的身体在本周的宣传巡游中脱颖而出; and if ${his} 扶她肉棒要是能长到超出自然尺寸，那才真能起到宣传作用 ${his} improved state.`);
					} else if (V.seeDicks > 0) {
						pushFS(`${He} 在本周生态建筑企业的宣传活动中看起来很棒，总是摆姿势炫耀 ${his} enhancements. Now if only there were something to graft on that would take ${him} beyond implants to genuine <span style="italic">transformation<span>.`);
					} else {
						// game settings prohibit greater transformations
						pushFS(`在生态建筑各处企业中，一系列精心策划的宣传活动巧妙地聚焦于……的美 ${his} 植入物。`);
					}
					seed += 2;
				}
				FSmatch++;
				arcology.FSTransformationFetishist += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`"Boobs, butts, and blowjobs": it's the plastic surgeon'的信条，而看待这一周's 的宣传片提醒你，你'你冷落了你的招募者's augmentations.`);
			}
		}
		if (arcologyInfo.fsActive('FSYouthPreferentialist')) {
			if (slave.physicalAge < 30) {
				pushFS(`${His} 每晚的视频直播闪耀着青春的活力。`);
				seed += 4;
				FSmatch++;
				arcology.FSYouthPreferentialist += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`As an older slave, ${he} 没有足够的精力直播到深夜。`);
			}
		} else if (arcologyInfo.fsActive('FSMaturityPreferentialist')) {
			if (slave.actualAge >= 30) {
				pushFS(`${He} 定期制作视频博客，讲述年长奴隶在经济、医疗乃至情感方面的保障 ${women}.`);
				seed += 4;
				FSmatch++;
				arcology.FSMaturityPreferentialist += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`${He} 在⟦0⟧中使用了太多年轻人的俚语，而且话题跳来跳去 ${his} video blogs, making them difficult for ${his} audience to follow.`);
			}
		}
		if (arcologyInfo.fsActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				pushFS(`${He} takes advantage of ${his} short stature to shock and amaze ${his} 通过在非同寻常的地方做爱来吸引粉丝。`);
				seed += 4;
				FSmatch++;
				arcology.FSPetiteAdmiration += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`当⟦0⟧时，很难凸显出身高差 ${he} stands as tall`);
				if (slave.height >= 185) {
					pushFS(`as, or taller than,`);
				}
				pushFS(`as most citizens.`);
			}
		} else if (arcologyInfo.fsActive('FSStatuesqueGlorification')) {
			if (heightPass(slave)) {
				pushFS(`${His} 拍摄时全都使用全景相机，以便更好地捕捉 ${his} 身高，同时赋予他们独特的格调。`);
				seed += 4;
				FSmatch++;
				arcology.FSStatuesqueGlorification += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`${He}'……实在太短，公众根本不会在意。`);
			}
		}
		if (arcologyInfo.fsActive('FSRepopulationFocus')) {
			if (slave.preg > slave.pregData.normalBirth / 1.33) {
				pushFS(`${He} 习惯让公众抚摸并感受内部的动静 ${his} baby-filled belly.`);
				if (slave.pregType >= 30) {
					seed += 5;
				} else if (slave.pregType >= 10) {
					seed += 4;
				} else {
					seed += 3;
				}
				FSmatch++;
				arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep;
			} else if (slave.preg > slave.pregData.normalBirth / 2) {
				pushFS(`${He} 习惯让公众抚摸和享受 ${his} baby rounded belly.`);
				if (slave.pregType >= 30) {
					seed += 4;
				} else if (slave.pregType >= 10) {
					seed += 3;
				} else {
					seed += 2;
				}
				FSmatch++;
				arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep;
			} else if (slave.counter.births > 0) {
				pushFS(`Any time ${he} stars in an erotic photo shoot, ${he} 总是确保随后进行，希望是阳性的，妊娠测试——虽然 ${he} makes sure to hype up ${his} 观众报名成为那个让其怀孕的人 ${him} 显现出来，如果检测结果呈阴性的话。`);
				seed += 1;
				FSmatch++;
				arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`${His} efforts would have more impact if ${his} womb wasn't so empty. Disappointing to any who would want to see ${him} pregnant.`);
			}
			if (totalInt > 50) {
				pushFS(`${He} 足够聪明，不仅会重复你的人口复兴目标，还会加以拓展。`);
				FSdefend++;
				arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep;
			} else if (slave.counter.births > 3) {
				pushFS(`${He} uses ${his} 利用自己作为母亲的经历作为筹码，说服处女相信做母亲很美好。`);
				FSdefend++;
				arcology.FSRepopulationFocus += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`Being both unintelligent and inexperienced, ${his} 试图强调怀孕的喜悦，只会显得像是一个喜欢大肚子的人，无论肚子因何而起。`);
			}
		} else if (arcologyInfo.fsActive('FSRestart')) {
			if (slave.bellyPreg >= 1500 && slave.breedingMark === 1 && V.propOutcome === 1) {
				pushFS(`${He} prominently displays ${his} 怀孕，以及其上烙下的、象征体内正孕育着更优秀孩子的印记 ${him}. ${His} audience is enamored by ${his} distinct status.`);
				seed += 4;
				FSmatch++;
				arcology.FSRestart += 0.01 * V.FSSingleSlaveRep;
			} else if (slave.breedingMark === 1 && V.propOutcome === 1) {
				pushFS(`${He} prominently displays the mark branded over ${his} 子宫，但若下方没有怀孕的隆起曲线，效果也就有限。`);
				seed += 1;
			} else if (slave.bellyPreg < 100) {
				if (slave.dick > 0 && slave.balls === 0) {
					pushFS(`${He} 确保穿着紧身衣物来展示……的凸起 ${his} 阴茎，以及最值得注意的是其下没有睾丸，在所有 ${his} photo shoots.`);
					seed += 4;
					FSmatch++;
					arcology.FSRestart += 0.01 * V.FSSingleSlaveRep;
				} else if ((slave.ovaries === 0 && slave.mpreg === 0) || slave.preg < -1) {
					pushFS(`${He} frequently livestreams massive orgies involving ${himself} 在中央，确保总是接着 ${his} negative pregnancy tests.`);
					seed += 2;
					FSmatch++;
					arcology.FSRestart += 0.01 * V.FSSingleSlaveRep;
				} else if (slave.chastityVagina || slave.chastityPenis) {
					pushFS(`In all ${his} public appearances, ${his} 衣着的选择总是开裆的，让 ${his} 贞操装置成为唯一保护 ${his} modesty.`);
					seed += 1;
					FSmatch++;
					arcology.FSRestart += 0.01 * V.FSSingleSlaveRep;
				} else {
					pushFS(`${His} 对绝育和优生学缺乏投入，会赶走潜在的听众。`);
				}
			} else {
				pushFS(`没人在乎臃肿的垃圾有什么可说。`);
			}
		}
		if (arcologyInfo.fsActive('FSSlimnessEnthusiast')) {
			if (slave.boobs < 500 && slave.butt < 3 && slave.weight <= 10 && slave.muscles <= 30) {
				pushFS(`${His} trim body gives ${him} a cute, ${girl}-每张自拍都透着邻家般的性感，即便是在远高于他人家门的顶层公寓里拍的也是如此。`);
				seed += 4;
				FSmatch++;
				arcology.FSSlimnessEnthusiast += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`${He} shares a lot of selfies of ${his} activities in your penthouse, but ${his} 丰满的身形往往会掩盖其中的细节。`);
			}
		} else if (arcologyInfo.fsActive('FSAssetExpansionist')) {
			if (slave.boobs > 2000 || slave.butt > 7 || slave.balls > 4 || slave.dick > 8) {
				pushFS(`As the saying goes, "有料就摇起来，" and no one can doubt ${slave.slaveName} has it after a "citizen" posts an "unauthorized" wristcam video of ${his} 巨大的身段绕着钢管舞杆摆动。`);
				seed += 4;
				FSmatch++;
				arcology.FSAssetExpansionist += 0.01 * V.FSSingleSlaveRep;
			} else {
				pushFS(`Although ${he} tries hard, none of ${his} 这些部位吸引着真正的尺寸癖好者。`);
			}
		}
		if (arcologyInfo.fsActive('FSPastoralist')) {
			if (V.dairy) {
				if (App.Entity.facilities.dairy.employeesIDs().size > 0 && FSIntMod > ((V.dairyRestraintsSetting + 1) * 30) && V.dairyRestraintsSetting < 2) {
					if (slave.lactation > 0) {
						pushFS(`${He} schedules VR tours of ${V.dairyName} 为了推广你的放养实践与优质产品: the highlight each time is when ${he} hooks ${his} 自己的乳头接入挤奶器，并带来 ${himself} to orgasm.`);
						seed += 1;
						FSmatch++;
					} else {
						pushFS(`${He} narrates a virtual reality tour of ${V.dairyName}, 解释你的人道散养做法如何造就高品质产品。`);
					}
					seed += 3;
					FSdefend++;
					arcology.FSPastoralist += 0.01 * V.FSSingleSlaveRep;
				} else if (slave.lactation > 0) {
					pushFS(`${His} VR 上传内容中包含一段短片，内容是 ${him} milking ${himself} in ${V.dairyName}; ${he} 直接喷进一个老式桶里，无视身后那些复杂的工业机器 ${him}.`);
					seed += 1;
					FSmatch++;
				} else if (V.dairyRestraintsSetting >= 2) {
					pushFS(`Your dairy is too heavily industrialized to promote socially.`);
				} else {
					pushFS(`${He} ignores ${V.dairyName}, since ${he} 想不出任何推广它的点子。`);
				}
			} else {
				pushFS(`${He} can't really promote Pastoralist ideals when ${his} 主人甚至还没有承诺建造乳品厂。`);
			}
		}
		if (arcologyInfo.fsActive('FSPhysicalIdealist')) {
			let pass = false;
			if (slave.muscles >= 50 && arcology.FSPhysicalIdealistLaw === 0) {
				pushFS(`${He} asks another slave to photo-document ${his} time in the gym this week: naked, of course, to show off ${his} 肌肉线条令人印象深刻，而在某些姿势下 ${he} 几乎像是在与器械做爱。`);
				pass = true;
			} else if (slave.muscles >= 20 && slave.muscles <= 50 && arcology.FSPhysicalIdealistLaw === 1) {
				pushFS(`${He} asks another slave to photo-document ${his} time on the track this week: naked, of course, to show off ${his} 运动中的身体紧致完美。`);
				pass = true;
			} else if (slave.muscles > 40 && slave.health.condition > 80) {
				pushFS(`${He} asks another slave to photo-document ${his} time in the gym this week: 当然赤身裸体，以展示自己多么 ${he} 保持着这么好的身材，在某些姿势下 ${he} 几乎像是在与器械做爱。`);
				pass = true;
			} else {
				pushFS(`${He} tries documenting ${his} 锻炼计划，但实在无聊透顶，因为 ${he} 却没练出像样的肌肉来展示。`);
			}
			if (pass) {
				seed += 4;
				FSmatch++;
				arcology.FSPhysicalIdealist += 0.01 * V.FSSingleSlaveRep;
			}
		} else if (arcologyInfo.fsActive('FSHedonisticDecadence')) {
			if (arcology.FSHedonisticDecadenceResearch === 1 && !arcologyInfo.fsActive('FSDegradationist')) {
				pushFS(`每当 ${he} meets a prospect, ${he} 确保带上一些你特制的奴隶食物 ${him} to show them they won't miss much from their prior lives. It rarely fails to make an impact.`);
				seed += 2;
				FSmatch++;
			}
			if (slave.weight > 95 || (slave.fetishStrength >= 95 && slave.weight > 10)) {
				pushFS(`${He} frequently`);
				if (slave.fetishStrength >= 95) {
					pushFS(`makes public appearances where ${he} demonstrates the strength of ${his} 恋物癖，并邀请观众协助满足 ${his} desires.`);
				} else {
					pushFS(`livestreams ${himself} 放松并自慰，确保吸引注意力 ${his} lush curves and how comfortable ${his} life is.`);
				}
				seed += 2;
				FSmatch++;
				arcology.FSHedonisticDecadence += 0.01 * V.FSSingleSlaveRep;
			}
			if (slave.weight > 10 && slave.health.condition > 80) {
				pushFS(`尽管 ${his} weight, ${he} 几乎洋溢着健康与快乐，有助于缓解人们对奴隶在你统治下所享受的过度生活方式的潜在担忧。`);
				seed += 2;
				FSdefend++;
			}
		}
		const clothes = App.Data.clothes.get(slave.clothes);
		if (arcologyInfo.fsActive('FSChattelReligionist')) {
			if (totalInt > 15 && (slave.devotion > 95 || slave.trust > 95)) {
				if (arcology.FSChattelReligionistLaw2 !== 1) {
					if (ChattelReligionistClothingPass(slave.clothes)) {
						pushFS(`Clad in ${his} holy garb, ${slave.slaveName} 向中庭布道，有力地诉诸新道德，其中 ${his} 对你启示的绝对信仰显而易见。`);
						seed += 2;
					} else if (arcologyInfo.fsActive('FSNeoImperialist') && slave.clothes === "a tight Imperial bodysuit") {
						pushFS(`${He} 以伪宗教的方式雄辩地论述等级制度与高贵血统的重要性，身着 ${his} form-fitting bodysuit; 大多数听众的目光落在 ${his} tightly-outlined chest and how ${his} 乳头在电子紧身衣下明显凸起，你那印在坚硬乳突上的纹章比言语更具说服力。`);
						seed += 1;
					} else if (arcologyInfo.fsActive('FSNeoImperialist') && slave.clothes === "Imperial Plate") {
						pushFS(`${He} 发表了一番冗长的演讲，以伪宗教的方式论述等级制度与高贵血统的重要性，宣扬贵族统治的神圣权利，同时以 ${his} ultra-heavy Imperial plate.`);
						seed += 1;
					} else if (arcologyInfo.fsActive('FSRomanRevivalist') && slave.clothes === "a toga") {
						pushFS(`${He} 在中庭布道，发表了一篇充满力量与信仰的演讲，支持新的国教及其先知皇帝——诸神的后裔。`);
						seed += 1;
					} else {
						pushFS(`${He} 走向中庭，发表一场有力的、基于信仰的呼吁，号召所有人加入新的道德秩序，不过有一位冷嘲热讽的旁观者发出嘘声 ${him} about ${his} style of dress.`);
					}
				} else {
					if (clothes.exposure > 3) {
						pushFS(`${He} 几乎一丝不挂地在中庭布道，身上只有上帝赐予他的东西。 ${His} 对你启示的绝对信仰是毋庸置疑的，而且 ${he} wins many converts.`);
						seed += 2;
					} else if (ChattelReligionistClothingPass(slave.clothes)) {
						pushFS(`Clad in ${his} holy garb (which leaves ${him} attractively exposed), ${slave.slaveName} 向中庭布道，有力地诉诸新道德，其中 ${his} 对你启示的绝对信仰显而易见。`);
						seed += 1;
					} else {
						// no free pass for any other clothing if you're going the Holy Nudist route, sorry
						pushFS(`${He}前往中庭，发表了一场强有力的、基于信仰的演讲，呼吁所有人加入新的道德秩序，不过当${he}身着全套衣服却为神圣裸体主义辩护时，${he}引来了人群的一阵轻笑。`);
					}
				}
				seed += 1;
				FSdefend++;
				arcology.FSChattelReligionist += 0.01 * V.FSSingleSlaveRep * FSIntMod;
			} else if (totalInt > 15) {
				pushFS(`${His} 的关于新宗教道德的讲座内容详尽，但令人难以忍受地枯燥：全是条列式的经文，缺乏能打动未开化心灵的情感。`);
			} else if (slave.devotion > 95 || slave.trust > 95) {
				pushFS(`尽管${he}把${his}对你的信念写在${his}隐喻的袖子上，${he}却无法振作起理智论据来反驳旧世界落后宗教的尖声叫嚷。`);
			} else {
				pushFS(`${He} 作为新宗教教团的传教者很不成功，因为 ${his} 的个人理解和遵行仍然不足。`);
			}
		} else if (arcologyInfo.fsActive('FSNull')) {
			pushFS(`${His}的贡献只是${arcology.name}媒体开放自由中的众多声音之一，`);
			if (slave.skill.entertainment > 10) {
				pushFS(`但与其领导层相关的一切通常都广受好评。`);
			} else {
				pushFS(`所以 ${his} 本周生疏的表演几乎激不起任何波澜。`);
			}
			seed += ((slave.skill.entertainment / 30) * arcology.FSNull / 10);
		}
		if (arcologyInfo.fsActive('FSRomanRevivalist')) {
			if (clothes.fs && clothes.fs.loves && clothes.fs.loves.has("FSRomanRevivalist")) {
				if (slave.face > 10 && slave.counter.pitKills > 0) {
					pushFS(`${He}讲述${his}作为重生永恒之城第一公民的美丽而致命的女角斗士-<span style="italic">斜杠</span>-爱奴的功绩，令观众兴奋不已。`);
					// protip: it doesn't have to be YOUR pit
					seed += 5;
					FSmatch++;
					arcology.FSRomanRevivalist += 0.02 * V.FSSingleSlaveRep;
				} else if (slave.face > 10) {
					pushFS(`${His} 雕像般的美貌恰如其分地颂扬了重生的永恒之城的光辉，但 ${he} still lacks the edge of <span style="italic">bloodthirstiness</span> 这让这里的生活如此激动人心。`);
				} else if (slave.counter.pitKills > 0) {
					pushFS(`尽管 ${his} 角斗士战斗的历史是高尚的，当与 ${his} 质朴无华相融合时，它既会吸引嗜血之徒，也同样会令胆小者心生畏惧。`);
				} else {
					pushFS(`${He} 听起来像一位历史导游; 如果您的招募者以一位宛若雕像、且可能致命的新罗马统治者情妇的形象出现，会有更多有价值的公民涌向新罗马。`);
				}
				seed += 1;
			} else {
				pushFS(`Dressed as ${he} 身穿蛮族服饰，新罗马的公民会无视 ${him}.`);
			}
		} else if (arcologyInfo.fsActive('FSNeoImperialist')) {
			if (slave.clothes === "a tight Imperial bodysuit") {
				if (slave.face > 10 && slave.skill.entertainment >= 60) {
					pushFS(`${He} thrills the watching audience with ${his} 容姿绝美、魅力非凡，表现得正像一个得体的帝国奴隶应有的样子——顺从、动人，且格外专注。`);
					seed += 5;
					FSmatch++;
					arcology.FSNeoImperialist += 0.02 * V.FSSingleSlaveRep;
				} else if (slave.face > 10) {
					pushFS(`${His} beauty captivates the watching audience, although ${he} 在实际与它们交谈时显得有些笨拙、不优雅。`);
				} else if (slave.skill.entertainment >= 60) {
					pushFS(`尽管 ${he} 表现得像个完美的帝国奴隶，专注而顺从, ${his} 端正的五官也难以引来多少关注，尽管这只是表面功夫。`);
				} else {
					pushFS(`${He} 给人留下的印象既乏味又毫无吸引力; the emblazoned crest on ${his} 胸部似乎更像是这个口吃、相貌平平的奴隶身上的嘲讽标记。`);
				}
				seed += 1;
			} else if (slave.clothes === "Imperial Plate") {
				if (slave.counter.pitKills > 0) {
					pushFS(`在 ${his} ultra-heavy Imperial Plate, ${he} mystifies and captivates the audience with ${his} 流传着他在竞技场中胜利与征服的传说，给人留下一位令人敬畏又略感恐惧的正统帝国骑士的印象。`);
					seed += 5;
					FSmatch++;
					arcology.FSNeoImperialist += 0.02 * V.FSSingleSlaveRep;
				} else {
					pushFS(`The high-tech nature of ${his} 帝国板甲及其极其厚重的装甲更多是吓跑潜在的新兵，而非吸引他们，尤其是在没有任何真正的英勇事迹可以讲给驻足倾听者的情况下。`);
				}
				seed += 1;
			} else {
				pushFS(`Without clear markings to identify ${him} as an Imperial slave, ${his} 这些尝试对推广帝国社会收效甚微。`);
			}
		} else if (arcologyInfo.fsActive('FSEgyptianRevivalist')) {
			if (totalRelatives(slave) > 0) {
				const recruiterRelation = randomRelatedAvailableSlave(slave);
				if (recruiterRelation) {
					const relationType = relativeTerm(slave, recruiterRelation);
					if (slave.energy > 60 || slave.sexualQuirk === SexualQuirk.TEASE || slave.sexualQuirk === SexualQuirk.PERVERT) {
						if (recruiterRelation.energy > 60 || recruiterRelation.sexualQuirk === SexualQuirk.TEASE || recruiterRelation.sexualQuirk === SexualQuirk.PERVERT) {
							pushFS(`${slave.slaveName} and ${his} ${relationType} ${recruiterRelation.slaveName} 合作拍摄一系列短片广告，展示他们 `);
							if (canWalk(slave) || canWalk(recruiterRelation)) {
								pushFS(`walking and`);
							}
							pushFS(`playing in your arcology's public spaces. A little `);
							if (hasAnyArms(slave) || hasAnyArms(recruiterRelation)) {
								pushFS(`hand on the ass`);
							} else {
								pushFS(`cuddling`);
							}
							pushFS(`这里一点点，那里双唇几乎相触，足以撩拨你古埃及人对乱伦的敏感神经，又不会触犯太多旧世界审查者的禁忌。`);
							seed += 6;
							FSmatch++;
							arcology.FSEgyptianRevivalist += 0.02 * V.FSSingleSlaveRep;
						} else if (slave.relationshipTarget === recruiterRelation.ID) {
							pushFS(`尽管他们的乱伦关系在这里并不受谴责, ${his} ${relationType} ${recruiterRelation.slaveName} 太害羞了，不敢在世人面前付诸行动。`);
						} else {
							pushFS(`The Ancient Egyptian sensibility of your arcology features slave incest, but your recruiter can't convince ${his} shy ${relationType} 为了宣传而配合。`);
						}
					} else if (slave.relationshipTarget === recruiterRelation.ID) {
						pushFS(`尽管 ${he} shares a properly incestuous relationship with ${his} ${relationType}, ${he} 太害羞了，不好意思在全世界的镜头前展示。`);
					} else {
						pushFS(`你的生态建筑的古埃及风格以奴隶乱伦为特色，但 ${he}'s太害羞了，连做做样子都不肯 ${his} ${relationType} for publicity.`);
					}
				} else {
					pushFS(`One idea that comes up while brainstorming is to act out Ancient Egyptian incest with a family member, but all of them are confined and unavailable.`);
				}
			} else {
				pushFS(`你的埃及复兴主义最显著的特征之一，是对奴隶乱伦持开放乃至期待的态度，但 ${he} 在你的家庭中没有任何近亲同住。`);
			}
		} else if (arcologyInfo.fsActive('FSEdoRevivalist')) {
			if (V.clubDecoration !== "standard" && App.Entity.facilities.club.employeesIDs().size > 1) {
				if (getClubAdsBonus() >= 3) {
					pushFS(`The candid, POV-style videos of ${slave.slaveName} 和你的常规荡妇一起跳舞、亲热、口交，在 ${V.clubName}'s ${V.clubDecoration} 氛围获得了大量好评。`);
					seed += 6;
					FSmatch++;
					arcology.FSEdoRevivalist += 0.02 * V.FSSingleSlaveRep;
				} else {
					pushFS(`${He} enjoys ${himself} when ${he} films in ${V.clubName}, 但是那里的荡妇们获得的关注不足以让这次到访提升你的公众形象; 俱乐部可能需要更广泛的营销吸引力。`);
				}
			} else if (V.club === 0) {
				pushFS(`${He}'想将 ${his} 的个人档案与你的文化复兴结合起来，但那里'你的生态建筑里没有明确的地方可以集中 ${his} attention.`);
			} else if (App.Entity.facilities.club.employeesIDs().size <= 1) {
				pushFS(`${He} travels down to ${V.clubName} for some POV video footage, but ${he} 找不到足够可靠的舞伴。`);
			} else {
				pushFS(`${He} gets some hot POV-style footage when ${he} 在你的夜总会里拍摄，但其氛围毫无特别之处，与任何其他生态建筑中的任何其他酒吧都别无二致。`);
			}
		} else if (arcologyInfo.fsActive('FSArabianRevivalist')) {
			if (V.masterSuiteDecoration === "Arabian Revivalist" && V.masterSuiteUpgradeLuxury > 0 && App.Utils.masterSuiteAverages().energy > 60) {
				if (App.Entity.facilities.masterSuite.employeesIDs().size >= 3) {
					pushFS(`An exposé that "拉开窗帘" 关于你精心打造的主卧室，在几名后宫奴隶拖着 ${him} into`);
					if (V.masterSuiteUpgradeLuxury === 1) {
						pushFS(`four-way action with their ${properMaster()}`);
					} else {
						pushFS(`a fuckpit daisy chain`);
					}
					pushFS(`另一个则接手了拍摄。`);
					seed += 6;
					FSmatch++;
					arcology.FSArabianRevivalist += 0.02 * V.FSSingleSlaveRep;
				} else {
					pushFS(`${He} 制作了一段关于你精心打造的主套房的短视频随笔，但那些未被丰腴奴隶身体填满的空旷空间却未能给人留下深刻印象。`);
				}
			} else if (V.masterSuiteUpgradeLuxury === 0) {
				// covers if suite is not built as well
				pushFS(`${He} 想要描绘你豪华卧室的奢靡颓废，但现实与复兴派梦想中旧日奢华后宫相比却显得寒酸破旧。`);
			} else if (V.masterSuiteDecoration !== "Arabian Revivalist") {
				pushFS(`${He} thinks that "Pulling Back the Curtain" 可以成为一个曝光报道的好标题é 关于你奢华卧室的，但事实证明那里并没有用阿拉伯风格的帷幔装饰。`);
			} else {
				pushFS(`${He} 制作了一段关于你精致主卧套间的短视频随笔，但期间并没有发生任何性事 ${he} films.`);
			}
		} else if (arcologyInfo.fsActive('FSChineseRevivalist')) {
			if (totalInt > 15 && V.HeadGirlID !== 0 && V.BodyguardID !== 0 && V.HGSuite > 0) {
				if ((S.HeadGirl.skill.entertainment / 30) + (S.HeadGirl.intelligenceImplant / 10) + S.HeadGirl.prestige >= 4) {
					if (S.Bodyguard.prestige >= 1) {
						pushFS(`${He} 恭敬地记录了由首席女仆打理你帝国宫廷事务的情形 ${S.HeadGirl.slaveName} and Bodyguard ${S.Bodyguard.slaveName}. 这篇文章解释了中国复兴派礼仪中的若干要点，新来的奴隶或造访禁忌顶层公寓的访客可能会在这些地方无意中出错。`);
						FSmatch++;
					} else {
						pushFS(`${He} interviews your Head Girl about points of protocol and household administration for broadcast to the arcology. Your Bodyguard, ${S.Bodyguard.slaveName}, 不习惯出名，更愿意留在镜头之外。`);
					}
				} else if (S.HeadGirl.intelligenceImplant < 15) {
					pushFS(`${He} 剪辑一部关于维系你家庭的复兴派礼仪的播出纪录片，并在此过程中发现由于女仆长缺乏正规教育而出现的虽小却恼人的疏漏。`);
				} else {
					pushFS(`${He} 播出一部关于你中华帝国式家庭内部生活的纪录片，但女仆长的片段效果平淡: ${S.HeadGirl.slaveName} 需要在镜头前工作方面积累更多经验。`);
				}
				seed += (Math.min(((S.HeadGirl.skill.entertainment / 30) + (S.HeadGirl.intelligenceImplant / 10) + S.HeadGirl.prestige), 4) + Math.min(S.Bodyguard.prestige, 1));
				FSdefend++;
				arcology.FSChineseRevivalist += 0.03 * V.FSSingleSlaveRep;
			} else if (V.HeadGirlID === 0 || V.BodyguardID === 0) {
				pushFS(`${He} can't document the benefits of your Imperial Chinese administration because of unfilled posts in its leadership.`);
			} else if (totalInt <= 15) {
				pushFS(`Your household is a well-run model for the arcology at large, but your recruiter doesn't completely understand its intricate Revivalist protocols and can't explain it for the masses.`);
			} else {
				pushFS(`${He} 从不考虑推广你家的复兴主义规程，因为你不够重视你的女班长，不愿给予相应礼遇 ${him} 一座位于你围墙内的独立公寓。`);
			}
		} else if (arcologyInfo.fsActive('FSAztecRevivalist')) {
			if (arcologyInfo.fsActive('FSPaternalist')) {
				if (slave.health.condition >= 80 && slave.bellyPreg < 1500 && slave.trust + slave.devotion >= 175) {
					pushFS(`${He} 允许自愿的公众成员 <span class="health dec">spill ${his} blood</span> in tribute to the gods.`);
					healthDamage(slave, 2);
					FSmatch++;
					seed += 5;
					arcology.FSAztecRevivalist += 0.02 * V.FSSingleSlaveRep;
				} else if (slave.trust + slave.devotion < 175) {
					pushFS(`${He} 愿意参与放血，但公众觉得这不可信。`);
				} else if (slave.bellyPreg >= 1500) {
					pushFS(`${He} is willing to take part in bloodletting, but the public absolutely refuses to do such a thing to a pregnant ${girl}.`);
				} else {
					pushFS(`${He} 愿意参与放血，但公众认为强求一个身体并非绝对健康的人这样做是不对的。`);
				}
			} else {
				if (slave.health.condition >= -20 && slave.trust + slave.devotion >= 175) {
					pushFS(`${He} practices public displays of <span class="health dec">bloodletting,</span> both on ${himself} and those willing, impressing onlookers with ${his} devotion to the gods.`);
					healthDamage(slave, 2);
					FSmatch++;
					seed += 5;
					arcology.FSAztecRevivalist += 0.02 * V.FSSingleSlaveRep;
				} else if (slave.trust + slave.devotion < 175) {
					pushFS(`${He} 愿意参与放血，但你没有理由信任 ${him} with the tools required.`);
				} else {
					pushFS(`${He} is willing to take part in bloodletting, but you can't allow ${him} to do so in ${his} poor health.`);
				}
			}
			if (totalInt > 15) {
				pushFS(`${He} puts ${his} mind to work as ${he} 与市民一同向各位神明祈祷。`);
				FSdefend++;
				seed += 1;
			} else {
				pushFS(`${His} 对真正信仰之好处的拙劣宣扬令众人不禁怀疑是否 ${he} 是下一个献祭对象。`);
			}
		} else if (arcologyInfo.fsActive('FSAntebellumRevivalist')) {
			if (slave.skill.entertainment > 95 && App.Entity.facilities.servantsQuarters.employeesIDs().size > 5 && (slave.behavioralQuirk === BehavioralQuirk.FUNNY || totalInt > 50)) {
				pushFS(`${He} 制作了一段迷人的小视频，带你参观一尘不染的庄园，并在她穿行于庭院时巧妙地指挥大批仆人，让他们始终显得忙碌或随时准备服务。`);

				let decorationScore = 0;
				const activeFacilities = Object.values(App.Entity.facilities).filter(f => f.isDecorated && f.established && f.isInPenthouse);
				for (const facility of activeFacilities) {
					if (facility.decoration !== "Antebellum Revivalist") {
						decorationScore++;
					}
				}

				if (0.67 >= (decorationScore / activeFacilities.length)) {
					pushFS(`观众能清楚地看出你对那个时代的风格与建筑的执着，即便是心存疑虑的人也不会怀疑你的真实性。`);
					seed += 3;
				} else if ( 0.33 >= (decorationScore / activeFacilities.length)) {
					pushFS(`南北战争前的装饰有助于塑造南方贵族的形象。`);
					seed += 1;
				} else {
					pushFS(`大多数观众印象深刻，但有些人显然觉得你的室内装饰与战前风格不一致。`);
				}

				FSmatch++;
				seed += 5;
				arcology.FSAntebellumRevivalist += 0.02 * V.FSSingleSlaveRep;
			} else if (slavesLength < 10) {
				pushFS(`${He} 想炫耀一下你的顶层公寓来吸引关注，但在镜头前根本掩饰不住它有多空荡。`);
			} else if (!App.Entity.facilities.servantsQuarters.established) {
				pushFS(`${He} 如果没有一批仆人来招待任何潜在的访客，推销南方好客之道这个点子总觉得不太对劲。`);
			} else if (App.Entity.facilities.servantsQuarters.employeesIDs().size <= 1) {
				pushFS(`${He} worries she might embarrass you if ${he} 无意中说漏了你的仆人有多么少。`);
			} else {
				pushFS(`${He} can't seem create anything entertaining enough that really sells the idea of your household.`);
			}
		}

		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
		seed *= pMod;
		if (pMod < 1) {
			pushFS(`Some part of ${his} day is taken up by ${his} part-time job, making ${him} <span class="reputation dec">less effective.</span>`);
		}

		repX(Math.trunc(seed * 5), "futureSocieties", slave);

		// the summary lines always show, regardless of showEWM
		if (FSmatch > 0) {
			r.push(`${His} 个人形象与你的社会理念相契合，成就你正在建设的未来 <span class="positive">more popular.</span>`);
		}
		if (FSdefend > 0) {
			r.push(`${He} is able to smartly`);
			if (arcologyInfo.fsActive('FSPaternalist')) {
				r.push(`answer`);
			} else {
				r.push(`deflect`);
			}
			r.push(`废奴主义者嘲讽你的生态城对`);
			if (arcologyInfo.fsActive('FSPaternalist')) {
				r.push(`contracted sex workers,`);
			} else {
				r.push(`chattel,`);
			}
			r.push(`<span class="positive">confirming your ideals</span> 在一些意志动摇的人心中。`);
		}

		// concatenate the FS match/defend strings *after* the summary
		r = r.concat(FSstrings);
	}
};
