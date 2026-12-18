/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.dimensions = function(slave) {
	const r = [];
	const {he, him, his, himself, He, His} = getPronouns(slave);

	r.push(height());

	r.push(`and`);

	r.push(weight());

	if ((slave.natural.height > slave.height + 3) && (V.geneticMappingUpgrade === 1 || V.cheatMode !== 0) && V.showPotentialSizes === 1) {
		r.push(potentialHeight());
	}

	if (slave.hips > 2) {
		r.push(`${His}的臀部宽得不切实际；很明显是被人工撑宽的。`);
	}

	r.push(App.Desc.waist(slave));

	r.push(FS());
	r.push(travel());

	r.push(App.Desc.heightImplant(slave));

	r.push(muscles());
	r.push(App.Desc.arms(slave));

	return r.join(" ");

	/**
	 * Builds height description (average/petite/short/tall + optional cm).
	 * @returns {string}
	 */
	function height() {
		const averageHeight = Height.mean(slave);
		const age = slave.physicalAge < 16 ? ` for ${his} age` : ``;
		const legs = !hasAnyLegs(slave) ? `, or would be if ${he} had legs,` : ``;
		const r = [];

		r.push("is");

		if (slave.height <= (averageHeight + 5) && slave.height >= (averageHeight - 5)) {
			r.push(`中等身高的${age}`);
		} else if (slave.height < (averageHeight - 15)) {
			r.push(`petite${age}`);
		} else if (slave.height < (averageHeight - 5)) {
			r.push(`short${age}`);
		} else if (slave.height > (averageHeight + 15)) {
			r.push(`very tall${age}`);
		} else if (slave.height > (averageHeight + 5)) {
			r.push(`tall${age}`);
		}
		if (V.showHeightCMs === 1) {
			r.push(`在${heightToEitherUnit(slave.height)}${legs}`);
		}
		return r.join(" ");
	}

	/**
	 * Builds potential future height text when genetic mapping is shown.
	 * @returns {string}
	 */
	function potentialHeight() {
		const legs = !hasAnyLegs(slave) ? `, that is if ${he} had legs.` : `.`;
		const showHeight = (V.showHeightCMs === 1) ? ` 最高至 ${heightToEitherUnit(slave.natural.height - slave.height)}` : "";
		return `${He}预计会${showHeight}更高${legs}`;
	}

	/**
	 * Builds weight description (fat/curvy/skinny tiers and society tags).
	 * @returns {string}
	 */
	function weight() {
		const r = [];
		if (slave.weight > 190) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(either(`perfectly curvy.`, `perfectly plush.`));
			} else {
				r.push(`<span class="red">${either(`dangerously fat`, `dangerously overweight`, `extremely obese`)}.</span>`);
			}
		} else if (slave.weight > 160) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(either(`spectacularly curvy.`, `spectacularly plush.`));
			} else {
				r.push(`<span class="red">${either(`extremely fat`, `extremely overweight`, `very obese`)}.</span>`);
			}
		} else if (slave.weight > 130) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(either(`amazingly curvy.`, `amazingly plush.`));
			} else {
				r.push(`<span class="red">${either(`obese`, `very fat`, `very overweight`)}.</span>`);
			}
		} else if (slave.weight > 95) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				if (slave.hips > 1) {
					r.push(`${either(`extremely curvy`, `extremely plush`)}, ${his} huge hips complementing ${his} plushness perfectly.`);
				} else {
					r.push(`${either(`extremely curvy`, `extremely plush`)}.`);
				}
			} else if (slave.hips > 1) {
				r.push(`${either(`extremely curvy`, `extremely plush`)}, but ${his} 巨大的臀部让额外的体重在@上显得迷人 ${him}.`);
			} else {
				r.push(`<span class="red">${either(`carrying a lot of extra weight`, `fat`, `overweight`)}.</span>`);
			}
		} else if (slave.weight > 30) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				if (slave.hips > 1) {
					r.push(`${either(`quite curvy`, `very plush`)}, ${his} motherly hips adding to ${his} soft appeal.`);
				} else {
					r.push(`${either(`quite curvy`, `very plush`)}.`);
				}
			} else if (slave.hips > 1) {
				r.push(`${either(`quite curvy`, `very plush`)}, but ${his} 母性的臀部让额外的体重在@上显得迷人 ${him}.`);
			} else {
				r.push(`<span class="red">${either(`carrying extra weight`, `chubby`)}.</span>`);
			}
		} else if (slave.weight > 10) {
			r.push(either(`nicely plush.`, `pleasingly curvy.`));
		} else if (slave.weight >= -10) {
			r.push(either(`a healthy weight.`, `对${his}的体型而言颇具吸引力的体重。`, `不胖也不瘦。`));
		} else if (slave.weight >= -30) {
			r.push(either(`appealingly skinny.`, `pleasingly thin.`));
		} else if (slave.weight >= -95) {
			if (slave.hips > 1) {
				r.push(`${either(`quite skinny`, `very thin`)}, but ${his} wide hips make the gap between ${his} thighs very noticeable.`);
			} else if (slave.hips < -1) {
				r.push(`${either(`quite skinny`, `very thin`)}, but ${his} trim hips make ${him} look like a model.`);
			} else {
				r.push(`<span class="red">${either(`rail thin`, `too skinny`, `underweight`)}.</span>`);
			}
		} else {
			r.push(`<span class="red">${either(`dangerously skinny`, `emaciated`)}.</span>`);
		}
		return r.join(" ");
	}

	/**
	 * Builds Future Societies / arcology reaction to height and weight (statuesque, petite, feminine ideal).
	 * @returns {string}
	 */
	function FS() {
		const r = [];

		if (FutureSocieties.isActive('FSStatuesqueGlorification')) {
			const shoesHeight = shoeHeight(slave);
			if (heightPass(slave)) {
				r.push(`${He} 身高足够`);
				if (shoesHeight > 0) {
					r.push(`在${his} ${heightToEitherUnit(shoesHeight)} ${slave.shoes}中`);
				}
				r.push(`达到社会严苛的品味标准。`);
			} else {
				r.push(`${He} 未能达到社会严苛的`);
				if (shoesHeight > 0) {
					r.push(`即使有 ${his} ${heightToEitherUnit(shoesHeight)} ${slave.shoes} 尝起来也`);
				} else {
					r.push(`tastes.`);
				}
			}
		} else if (FutureSocieties.isActive('FSPetiteAdmiration')) {
			if (heightPass(slave)) {
				r.push(`社会认为${him}矮得可爱。`);
			} else if (slave.height >= 170) {
				r.push(`社会认为${him}高得令人反感。`);
			}
		}

		if (V.arcologies[0].FSGenderFundamentalistLawBeauty + V.arcologies[0].FSGenderRadicalistLawBeauty > 0) {
			if (!FutureSocieties.isActive('FSHedonisticDecadence') && V.arcologies[0].FSPhysicalIdealistStrongFat === 0) {
				if (slave.weight > 130) {
					r.push(`${He} 太胖了，不符合时尚的女性理想。`);
				} else if (slave.weight > 30) {
					r.push(`${He}太胖了，不符合时尚的女性理想身材。`);
				} else if (slave.weight < -30) {
					r.push(`${He}太瘦削了，不符合时尚的女性理想身材。`);
				}
			} else {
				if (slave.weight > 130) {
					r.push(`${He} 太胖了，不符合时尚的女性理想。`);
				} else if (slave.weight < -30) {
					r.push(`${He}太瘦削了，不符合时尚的女性理想身材。`);
				}
			}
		} else if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) {
			if (!FutureSocieties.isActive('FSHedonisticDecadence') && V.arcologies[0].FSPhysicalIdealistStrongFat === 0) {
				if (slave.weight > 30) {
					r.push(`${He} 太胖了，不符合时尚的女性理想。`);
				} else if (slave.weight > 10) {
					r.push(`${He}太胖了，不符合时尚的女性理想身材。`);
				}
			} else {
				if (slave.weight > 60) {
					r.push(`${He} 太胖了，不符合时尚的女性理想。`);
				} else if (slave.weight > 30) {
					r.push(`${He}太胖了，不符合时尚的女性理想身材。`);
				}
			}
		} else if (V.arcologies[0].FSHedonisticDecadenceLaw2 === 1) {
			if (slave.weight <= 95) {
				r.push(`${He}太瘦了，不符合时尚的女性理想身材。`);
			} else if (slave.weight <= 10) {
				r.push(`${He} 太瘦了，不符合时尚的女性理想。`);
			}
		}
		return r.join(" ");
	}

	/**
	 * Builds description of mobility difficulty when very heavy.
	 * @returns {string}
	 */
	function travel() {
		const r = [];
		if (canWalk(slave)) {
			if ((slave.weight > (170 + (slave.muscles / 5)) && slave.physicalAge >= 18) ||
				(slave.weight > (110 + (slave.muscles / 20)) && slave.physicalAge <= 3) ||
				(slave.weight > (140 + (slave.muscles / 15)) && slave.physicalAge <= 12) ||
				(slave.weight > (165 + (slave.muscles / 10)) && slave.physicalAge < 18)) {
				r.push(`${He} 太胖了，${him} 难以移动。`);
				if (slave.muscles > 95) {
					r.push(`不过，${he} 的体格如此强壮，${he} 虽然费些力气，但还是能应付得来，只是 ${he} 常常不得不停下来休息。`);
				} else if (slave.muscles > 30) {
					r.push(`${He}无人搀扶时几乎走不到 ${his} 英尺远，而且通常要靠着物体行走，以帮助减轻身体负担。`);
				} else if (slave.muscles > 5) {
					r.push(`${He}需要协助才能用${his}双脚站立，还常常倚靠东西来减轻体重。因为这个习惯，许多家具都早早报废了。`);
				} else {
					r.push(`${He} 无法独自走到 ${his} 英尺远的地方，并且 ${he} 会尽可能地保持坐着。`);
				}
			}
		}
		return r.join(" ");
	}

	/**
	 * Builds muscle/build description and optional society reaction.
	 * @returns {string}
	 */
	function muscles() {
		const r = [];
		r.push(`${He} is`);
		if (slave.muscles > 95) {
			r.push(`<span class="pink">肌肉极其发达，</span>胸肌轮廓分明，臀部强壮有力，还有巨大的`);
			if (slave.weight > 95) {
				r.push(`隐藏在脂肪层下的陷阱。`);
			} else {
				r.push(`traps.`);
			}
		} else if (slave.muscles > 50) {
			r.push(`<span class="pink">相当肌肉发达，</span>腹肌线条分明，肩膀强壮，还有轮廓分明的`);
			if (slave.weight > 95) {
				r.push(`背阔肌藏在一层脂肪之下。`);
			} else {
				r.push(`lats.`);
			}
		} else if (slave.muscles > 30) {
			r.push(`<span class="pink">体格健壮，</span>却又不失女性柔美，腹肌线条分明，强壮而匀称的`);
			if (slave.weight > 95) {
				r.push(`肌肉隐藏在脂肪层之下。`);
			} else {
				r.push(`muscles.`);
			}
		} else if (slave.muscles > 5) {
			r.push(`<span class="pink">体格健壮，</span>却仍显女性气质，只有隐约可见的`);
			if (slave.weight > 30) {
				r.push(`肌肉隐藏在脂肪层之下。`);
			} else {
				r.push(`muscles.`);
			}
		} else if (slave.muscles > -6) {
			r.push(`<span class="pink">柔软而富有女性气质，</span>看不出明显肌肉。`);
		} else if (slave.muscles > -31) {
			r.push(`<span class="pink">相当虚弱，</span>几乎没有肌肉。`);
		} else if (slave.muscles > -96) {
			r.push(`<span class="pink">非常虚弱；</span> ${he}连日常事务都难以应付。`);
		} else {
			r.push(`<span class="red">虚弱；</span> ${he}几乎撑不住${himself}了。`);
		}

		if (V.arcologies[0].FSGenderFundamentalistLawBeauty + V.arcologies[0].FSGenderRadicalistLawBeauty + V.arcologies[0].FSSlimnessEnthusiastLaw > 0 && !FutureSocieties.isActive('FSPhysicalIdealist') && V.arcologies[0].FSHedonisticDecadenceStrongFat === 0) {
			if (V.arcologies[0].FSPhysicalIdealistLaw > 0 && slave.muscles > 50) {
				r.push(`${He} 肌肉过于发达，不符合时尚的女性理想。`);
			} else if (slave.muscles > 30) {
				r.push(`${He} 肌肉过于发达，不符合时尚的女性理想。`);
			}
		}
		return r.join(" ");
	}
};
