/**
 * @param {FC.SlaveState} slave
 * @param {DescType} [descType=DescType.NORMAL]
 * @returns {string}
 */
App.Desc.belly = function(slave, descType = DescType.NORMAL) {
	const r = [];
	const {
		he, him, his, himself, girl, He, His, loli
	} = getPronouns(slave);
	const isBellyHeavy =
		(slave.belly >= 100000 + (slave.muscles * 500) && slave.physicalAge <= 3) ||
		(slave.belly >= 200000 + (slave.muscles * 800) && slave.physicalAge <= 12) ||
		(slave.belly >= 300000 + (slave.muscles * 1000) && slave.physicalAge < 18) ||
		(slave.belly >= 400000 + (slave.muscles * 2000));
	const isBellyFluidLargest = (slave.bellyFluid >= slave.bellyPreg && slave.bellyFluid >= slave.bellyImplant);
	const pregnancyText = slave.pregKnown === 0 ? `unconfirmed pregnancy` : `pregnancy`;

	r.push(flesh());

	r.push(ruin());

	r.push(mpreg());

	r.push(fashion());

	r.push(marksAndMods());

	return r.join(" ");

	function ruin() {
		const r = [];
		if (slave.belly < 1500) {
			if (slave.bellySagPreg > 1 || slave.bellySagPreg === -1) {
				if (FutureSocieties.isActive('FSRepopulationFocus')) {
					r.push(`虽然大多数社会会觉得${his}松弛、因怀孕而毁掉的肚子毫无吸引力，但你那个以繁衍人口为重的社会只把${him}视为两次怀孕之间的生育者。`);
				} else {
					r.push(`社会认为${his}因怀孕而毁掉的腹部非常没有吸引力。`);
				}
			} else if (slave.bellySag > 1) {
				r.push(`社会觉得${his}毁掉的胃很不讨喜。`);
			}
		}
		return r.join(" ");
	}

	function mpreg() {
		const r = [];
		if (slave.mpreg === 1 && slave.belly < 100 && slave.weight < 10 && slave.bellySag === 0 && slave.genes === "XY") {
			r.push(`${He}的${his}腹部略有弧度，这对男性奴隶来说很不寻常。`);
		}
		return r.join(" ");
	}

	function fashion() {
		const isBreeder = slave.breedingMark === 1 && V.propOutcome === 1;
		const r = [];
		if (V.showClothing === 1 && descType !== DescType.MARKET) {
			if (descType !== DescType.SURGERY) {
				r.push(accessory());

				r.push(clothing());

				if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
					if (slave.weight > 190) {
						r.push(`你光鲜苗条的社会对${his}可怕臃肿的身体感到极其震惊。`);
					} else if (slave.weight > 160) {
						r.push(`你时尚苗条的社会认为${his}臃肿得令人作呕的身体很恶心。`);
					} else if (slave.weight > 130) {
						r.push(`你时尚苗条的社会认为${his}极度臃肿的身体很恶心。`);
					} else if (slave.weight > 95) {
						r.push(`你所在的光鲜苗条社会认为${his}臃肿的身体令人恶心。`);
					} else if (slave.weight > 30) {
						r.push(`你所在的光鲜苗条社会认为${his}松弛的身体不堪入目。`);
					}
				}
				const bellyText = slave.pregKnown === 0 ? `belly` : `pregnant belly`;
				if (FutureSocieties.isActive('FSRepopulationFocus')) {
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`你以繁殖为中心的社会发现${his}难以理解，尽管${slave.inflationType}无法生育，但那充满液体的、极度肿胀的、充满${his}的腹部却几乎成为时尚的巅峰。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`你以繁殖为中心的社会对${his}难以理解，尽管${his}无法生育，但其极度肿胀、植入物填充的腹部却几乎成为时尚的巅峰。`);
						} else {
							r.push(`你以繁殖为中心的社会认为${his}难以理解的、极度肿胀的${bellyText}是时尚理想的完美实现。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`你以繁殖为中心的社会发现，尽管${his}无法生育，但${his}巨大的、充满${slave.inflationType}的腹部非常时尚。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`你以繁殖为中心的社会发现 ${his} 那个充满巨大植入物的腹部非常时尚，尽管 ${his} 无法生育。`);
						} else {
							r.push(`你以繁殖为中心的社会认为${his}单一体的${bellyText}几乎完美地实现了时尚的理想。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						r.push(`你以繁殖为中心的社会将${his}巨大的隆起${bellyText}视为时尚的巅峰。`);
					} else if (slave.bellyPreg >= 300000) {
						r.push(`你以繁殖为中心的社会认为${his}巨大的${bellyText}极其时尚。`);
					} else if (slave.bellyPreg >= 15000) {
						r.push(`你以繁殖为中心的社会认为${his}巨大的${bellyText}非常时尚。`);
					} else if (slave.bellyPreg >= 10000) {
						r.push(`你以繁殖为中心的社会认为${his}巨大的${bellyText}非常时尚。`);
					} else if (slave.bellyPreg >= 5000) {
						r.push(`你以繁殖为中心的社会认为 ${his} ${bellyText} 是时尚的。`);
					} else if (slave.bellyPreg >= 1500) {
						r.push(`你的以繁殖为中心的社会认为${slave.pregKnown === 0 ? `${his} slightly swollen belly` : `a developing pregnancy`}  very fashionable.`);
					}
				} else if (V.arcologies[0].FSRepopulationFocusPregPolicy === 1 && slave.bellyPreg >= 1500 && slave.pregKnown === 1) {
					r.push(`多亏了你引领潮流的政策，社会认为${his}的孕肚很时尚。`);
				} else if (FutureSocieties.isActive('FSRestart')) {
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`你痴迷优生学的社会将${his}深不可测、过度肿胀、装满${slave.inflationType}的肚子视为同样深不可测的堕落。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`你这个痴迷优生学的社会认为 ${his} 难以理解的、极度膨胀的、充满植入物的肚子同样难以理解地堕落。`);
						} else {
							r.push(`你痴迷优生学的社会将${his}深不可测、过度肿胀的${bellyText}视为时尚理想的完美对立面。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`你痴迷于优生学的社会认为${his}那塞满${slave.inflationType}的巨石般肚子绝对是堕落至极。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`你那痴迷优生学的社会认为 ${his} 那塞满植入物、巨石般的腹部绝对堕落。`);
						} else {
							r.push(`你痴迷优生学的社会将${his}浑然一体的${bellyText}视为时尚理想的近乎完美对立面。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						r.push(`你痴迷于优生学的社会认为${his}那巨大鼓胀的${bellyText}是堕落的典型。`);
					} else if (slave.bellyPreg >= 300000) {
						r.push(`你那个痴迷优生学的社会认为${his}巨大的${bellyText}完全是堕落。`);
					} else if (slave.bellyPreg >= 15000 && slave.pregKnown === 1) {
						if (isBreeder && slave.pregSource === SID.PC) {
							r.push(`你那痴迷优生学的社会很高兴 ${he} 正丰腴地怀着你的孩子。`);
						} else if (isBreeder && slave.pregSource === SID.ELITE) {
							r.push(`你痴迷于优生学的社会很高兴${he}怀着一个精英孩子，已到临产之时。`);
						} else {
							r.push(`你那个痴迷优生学的社会认为${his}的巨大孕肚极其恶心。`);
						}
					} else if (slave.bellyPreg >= 10000 && slave.pregKnown === 1) {
						if (isBreeder && slave.pregSource === SID.PC) {
							r.push(`你那痴迷优生学的社会很高兴 ${he} 正沉甸甸地怀着你的孩子。`);
						} else if (isBreeder && slave.pregSource === SID.ELITE) {
							r.push(`你痴迷于优生学的社会很高兴${he}怀着一个精英孩子，身子沉重。`);
						} else {
							r.push(`你那个痴迷优生学的社会认为${his}的大孕肚极其恶心。`);
						}
					} else if (slave.bellyPreg >= 5000 && slave.pregKnown === 1) {
						if (isBreeder && slave.pregSource === SID.PC) {
							r.push(`你那痴迷优生学的社会很高兴 ${he} 的肚子已因你的孩子而胀大。`);
						} else if (isBreeder && slave.pregSource === SID.ELITE) {
							r.push(`你痴迷于优生学的社会很高兴${he}的肚子因怀着一个精英孩子而鼓胀。`);
						} else {
							r.push(`你那个痴迷优生学的社会觉得${his}的孕肚令人恶心。`);
						}
					} else if (slave.bellyPreg >= 1500 && slave.pregKnown === 1) {
						if (isBreeder && slave.pregSource === SID.PC) {
							r.push(`你那痴迷优生学的社会很高兴 ${he} 的肚子正因你的孩子而隆起。`);
						} else if (isBreeder && slave.pregSource === SID.ELITE) {
							r.push(`你痴迷于优生学的社会很高兴${he}的肚子因怀着一个精英孩子而隆起。`);
						} else {
							r.push(`你那个痴迷优生学的社会认为 ${his} 怀孕是一种侮辱。`);
						}
					}
				}
			} else {
				r.push(`${slave.slaveName}的腹部裸露着，准备接受手术。`);
			}
		}
		return r.join(" ");
	}

	function flesh() {
		const market = (descType === DescType.MARKET);
		const r = [];
		if (slave.belly >= 1000000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} 肿胀得无法用任何合理语言形容，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${he}被如今完全填满${his}身体的蠕动着的一大堆婴儿淹没了。${He}已经沦为一个子宫，只附着少量小${girl}的残余痕迹。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`${he}不过是一个子宫，上面附着一个${loli}。${He}努力不让自己被那团比${his}身体还庞大的蠕动婴儿淹没。`);
					if (!market) {
						r.push(`${He}需要多名奴隶来搬动${him}，并在${his}日常事务中协助${him}。`);
					}
				} else {
					r.push(`而且 ${he} 不过是一个连着一个 ${girl} 的子宫。${He} 在身体上根本无法让 ${his} 无边无际的腹部长时间离开地面，甚至可能完全做不到。`);
					if (hasAnyNaturalLegs(slave)) {
						r.push(`${He}需要多名奴隶来`);
						if (!hasBothLegs(slave)) {
							r.push(`stand up`);
						} else {
							r.push(`到达 ${his} 脚`);
						}
						r.push(`并帮助 ${him} 处理 ${his} 的日常事务。`);
					}
					r.push(`${His}异常庞大的体型大大限制了${he}能做什么，以及能对${him}做什么。`);
					if (canWalk(slave)) {
						r.push(`令人惊讶的是，${he}在这种状态下仍能移动${himself}。`);
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱被拉平，${his} 的柔软变得坚硬。尽管如此紧绷，你仍能清楚地看到那些被兄弟姐妹挤在 ${his} 子宫壁上的婴儿的丑陋轮廓。${His} 的子宫如此狭窄，它们在压力下几乎无法扭动，令人难以理解 ${he} 是如何变得如此充盈的。`);
				} else {
					r.push(`尽管被撑得紧绷，你仍能清楚看到那些畸形的胎儿身影，被兄弟姐妹挤在${his}的子宫壁上。${His}的子宫如此拥挤，他们在压力下几乎无法扭动，${he}竟能长到这么大真是个奇迹。`);
				}
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					r.push(`谁也说不准${his}的身体还能在${pregnancyText}上成功推进到什么程度。`);
					if (slave.pregKnown === 1 && slave.preg < 30) {
						r.push(`更糟的是，${he}还远未到足月。如果${he}能完好地完成它，那将是个奇迹。`);
					}
				} else {
					r.push(`难以置信的是, ${he}似乎不受 ${his}令人作呕的臃肿； ${his} 身体如此适应孕育孩子，以至于即使在 ${his}当前尺寸， ${his} ${pregnancyText}可以被认为健康。`);
					if (slave.pregKnown === 1 && slave.preg < 30) {
						r.push(`尽管${he}还远未到足月。如果${he}能设法把${his}的幼崽完好无损地带到这个世界上，那将是个奇迹。`);
					}
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his}的上腹部有一道几乎察觉不到的弧度，那是胃里装满${slave.inflationType}的结果。`);
					} else {
						r.push(`${His} 因为 ${his} 肠道里全是 ${slave.inflationType}，肚子只是稍微鼓大了一点。`);
					}
				}
			} else {
				r.push(`${He} 远远超出了建议上限，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${he}被如今填满${his}身体、绷得紧紧的大块植入体淹没了。${He}已经沦为一个气球，只附着少量小${girl}的残余痕迹。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而且 ${he} 不过是一个下流地过度填充的植入物，还连着一个 ${loli}。${He} 挣扎着不让自己被那团比 ${his} 身体还庞大的紧绷物淹没。`);
					if (!market) {
						r.push(`${He}需要多名奴隶来搬动${him}，并在${his}日常事务中协助${him}。`);
					}
				} else {
					r.push(`而${he}不过是一个装得过满的植入物，还连着一个${girl}。${He}在身体上无法让${his}无边无际的腹部长时间离开地面，甚至根本做不到。`);
					if (hasAnyNaturalLegs(slave)) {
						r.push(`${He}需要多名奴隶来`);
						if (!hasBothLegs(slave)) {
							r.push(`stand up`);
						} else {
							r.push(`到达 ${his} 脚`);
						}
						r.push(`并帮助 ${him} 处理 ${his} 的日常事务。`);
					}
					r.push(`${His}异常庞大的体型大大限制了${he}能做什么，以及能对${him}做什么。`);
					if (canWalk(slave)) {
						r.push(`令人惊讶的是，${he}在这种状态下仍能移动${himself}。`);
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱被拉平，${his} 的柔软与坚硬。${He} 膨胀得如此厉害，你可以清楚地看到 ${his} 体内植入物透过 ${his} 的皮肤。它如此充盈，内部没有任何运动的迹象，甚至无法将手伸入其中。令人惊讶的是，${him} 和 ${his} 的植入物竟然能够维持这么久的结合。`);
				} else {
					r.push(`${He}是如此充盈，你可以清楚地透过${his}的皮肤看到${his}身体内的植入物。它如此饱满，内部没有任何运动的迹象，甚至无法将手伸入其中。令人惊讶的是，${him}和${his}的植入物竟然能够维持这么久的结合。`);
				}
				r.push(`${him}和${his}的植入物竟能膨胀到如此尺寸，实在令人难以置信。`);
				if (slave.belly <= (slave.pregAdaptation * 1000)) {
					r.push(`难以置信的是, ${he}似乎不受 ${his}令人作呕的臃肿； ${his} 身体如此适应孕育孩子，以至于即使在 ${his}当前体积， ${he} 身体上具备变得更大的能力。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his}的上腹部有一道几乎察觉不到的弧度，那是胃里装满${slave.inflationType}的结果。`);
					} else {
						r.push(`${His} 因为 ${his} 肠道里全是 ${slave.inflationType}，肚子只是稍微鼓大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 750000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He}`);
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					r.push(`${slave.pregKnown === 0 ? `looks` : `is`} close to bursting,`);
				} else {
					r.push(`应该接近${his}的容量了，`);
				}
				if (slave.physicalAge <= 3) {
					r.push(`而 ${he} 被淹没在蠕动的一团婴儿之下，那些婴儿`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`可能会撑破${his}的身体。`);
					} else {
						r.push(`填充 ${his} 身体。`);
					}
					r.push(`${He}已经沦为一个被撑到极限的子宫，别无其他。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而且${he}不过是`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`一个即将破裂的子宫，附有${loli}。${He}努力不让自己在那群蠕动、即将撕裂${his}身体的婴儿下消失。`);
					} else {
						r.push(`一个塞得过满的子宫，还附着一个 ${loli}。${He} 挣扎着不让自己被填满 ${his} 身体的扭动婴儿群淹没。`);
					}
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身形能保持${his}`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`勉强把肚子抬离地面；但只持续了一瞬。${He}选择不常这样做，因为${his}的子宫已经达到极限，最好不要再被猛撞到地板上。`);
					} else {
						r.push(`把盈满生命的肚子抬离地面；但只持续了一瞬。${He}选择不常尝试这个，因为${his}的住户很可能会用一阵猛踢来表达不满。`);
					}
				} else if (slave.height < 150) {
					r.push(`而且${he}不过是`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`一个正在破裂的子宫，上面附着一个${girl}。${He}在蠕动攒动的婴儿群下挣扎着保持可见，这些婴儿眼看就要撑破${his}的身体。`);
					} else {
						r.push(`一个塞得过满的子宫，还连着一个${girl}。${He}在挤满${his}身体的扭动婴儿堆下挣扎着不让自己被淹没。`);
					}
				} else if (slave.muscles > 90) {
					r.push(`以及 ${his} 肌肉发达的身体`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`勉强抑制住`);
					} else {
						r.push(`perfectly handles`);
					}
					r.push(`${his} 的肚子大得像一整块巨石，不过 ${he} 还是没法正常活动。`);
				} else {
					r.push(`而且${he}不过是`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`一个正在破裂的子宫，附带着${girl}。`);
					} else {
						r.push(`一个塞得过满的子宫，附着一个${girl}。`);
					}
					r.push(`${He} 身体上无法让 ${his} 紧绷的肚子离开地面。`);
				}
				if (slave.physicalAge > 12) {
					if (canWalk(slave)) {
						r.push(`令人惊讶的是，被扶到${his}脚上后，${he}尽管有${his}的体型，仍能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊讶的是，${he}的力量足够强大，如果被扶着先让${his}站稳，${he}能够保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`尽管这可能令人不快，${he}仍然能够慢慢地拖着${himself}沿地面移动。`);
						}
					} else if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱被拉平，${his} 的柔软变得坚硬。尽管如此紧绷，你仍能清楚地看到被兄弟姐妹挤压在 ${his} 子宫壁上的婴儿的丑陋轮廓。${His} 的子宫如此狭窄，它们在压力下几乎无法扭动，而 ${he} 能够长到这么大简直是个奇迹。`);
				} else {
					r.push(`尽管已被撑得紧绷，你仍能清楚地看到那些被兄弟姐妹挤到${his}子宫壁上的婴儿怪异的轮廓。${His}的子宫如此拥挤，在压力下他们几乎完全无法扭动，而${he}竟还能孕育到这种程度，真是个奇迹`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`硕大；哪怕最轻微的挑逗都可能让 ${him} 爆开。`);
					} else {
						r.push(`large.`);
					}
				}
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					if (slave.pregKnown === 1 && slave.preg < 30) {
						r.push(`更糟的是，${he}甚至远未到足月。如果${he}能完好地完成${his} ${pregnancyText}，那将是个奇迹。`);
					}
				} else {
					r.push(`难以置信的是, ${he}似乎不受 ${his}令人作呕的臃肿； ${his} 身体如此适应孕育孩子，以至于即使在 ${his}当前尺寸， ${his} ${pregnancyText}可以被认为健康。`);
					if (slave.pregKnown === 1 && slave.preg < 30) {
						r.push(`尽管${he}还远未到足月。如果${he}能设法把${his}的幼崽完好无损地带到这个世界上，那将是个奇迹。`);
					}
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He}`);
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					r.push(`is at ${his}限制，`);
				} else {
					r.push(`应该接近${his}的极限了，`);
				}
				if (slave.physicalAge <= 3) {
					r.push(`而${he}被那紧绷着、随时会破裂的植入物肿块遮没，那`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`几乎要撑破${his}的身体。`);
					} else {
						r.push(`彻底填满了${his}的身体。`);
					}
					r.push(`${He}已经沦为一个被撑到极限的气球，别无其他。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${he}不过是一个随时会破裂的植入体，还附带着${loli}。${He}挣扎着不让自己被那紧绷鼓胀的团块淹没，那`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`几乎要撑破${his}的身体。`);
					} else {
						r.push(`填满 ${his} 身体。`);
					}
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身形能保持${his}`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`straining`);
					}
					r.push(`使腹部离开地面；但只持续了片刻。${He}决定不常这样做，因为${his}植入物已到极限，经不起再被摔在地板上。`);
				} else if (slave.height < 150) {
					r.push(`而${he}不过是一个随时会破裂的植入物，附有${girl}。${He}挣扎着不被那紧绷的团块遮住，那团块`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`几乎要撑破${his}的身体。`);
					} else {
						r.push(`填满 ${his} 身体。`);
					}
				} else if (slave.muscles > 90) {
					r.push(`以及 ${his} 肌肉发达的身体`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`勉强抑制住`);
					} else {
						r.push(`perfectly handles`);
					}
					r.push(`${his} 的肚子大得像一整块巨石，不过 ${he} 还是没法正常活动。`);
				} else {
					r.push(`而 ${he} 只不过是一个随时会破裂的植入体，上面还连着一个 ${girl}。${He} 的身体已经无法保持 ${his}`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`straining`);
					}
					r.push(`肚子离开地面。`);
				}
				if (slave.physicalAge > 12) {
					if (canWalk(slave)) {
						r.push(`令人惊讶的是，被扶到${his}脚上后，${he}尽管有${his}的体型，仍能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊讶的是，${he}的力量足够强大，如果被扶着先让${his}站稳，${he}能够保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`尽管这可能令人不快，${he}仍然能够慢慢地拖着${himself}沿地面移动。`);
						}
					} else if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱被拉平，${his} 的柔软与坚硬。${He} 膨胀得如此厉害，你可以清楚地看到 ${his} 体内植入物透过 ${his} 的皮肤。它如此充盈，内部没有任何运动的迹象，甚至无法将手伸入其中。令人惊讶的是，${him} 和 ${his} 的植入物竟然能够维持这么久的结合。`);
				} else {
					r.push(`${He}是如此充盈，你可以清楚地透过${his}的皮肤看到${his}身体内的植入物。它如此饱满，内部没有任何运动的迹象，甚至无法将手伸入其中。令人惊讶的是，${him}和${his}的植入物竟然能够维持这么久的结合。`);
				}
				if (slave.belly <= (slave.pregAdaptation * 1000)) {
					r.push(`难以置信的是, ${he}似乎不受 ${his}令人作呕的臃肿； ${his} 身体如此适应孕育孩子，以至于即使在 ${his}当前体积， ${he}在生理上能够变得更大，即使植入物不能。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 600000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} dangerously pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而且 ${he} 淹没在构成 ${his} 身体大部分的那团蠕动着的婴儿之中。${He} 已沦为一个紧绷的子宫。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${he}不过是一个子宫，还附带着${loli}。${He}必须小心，别被${his}自己颤动的身躯压垮。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.muscles >= 75) {
					r.push(`而${his}肌肉发达的身体勉强让${him}能应付${his}巨大的肚子。`);
					if (canWalk(slave)) {
						r.push(`${He} 迈着缓慢而笨重的摇摆步子，正适合${his}体型和体重的${girl}。`);
					} else if (canStand(slave)) {
						r.push(`${He}光是挺着这么沉的肚子站着就累得够呛。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`尽管${his}的尺寸和重量，${he}只需很少的帮助就能达到${his}英尺，但仍必须使用带轮子的支架来支撑${his}的中部，当${he}必须在任何地方行走时。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，但尽管${his}体型和体重如此，${his}仍能独自上下轮椅。`);
							}
						} else {
							r.push(`令人惊叹的是，${he}的力量足以在${he}爬行时托住${his}的肚子，不让它拖到地上。`);
						}
					} else {
						r.push(`然而，这并不能阻止它把${him}彻底定住。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯勉强让${his}庞然巨肚不碰到地面；当然，这需要相当大的努力。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 的力量足够强大，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					} else {
						r.push(`一项因过于笨重而令你动弹不得、最终毫无意义的才能。`);
					}
				} else if (slave.height < 150) {
					r.push(`而${he}不过是一个子宫，还附带着${girl}。${He}必须小心，别被${his}自己颤动的身躯压垮。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 的力量足够强大，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`由于其沉重的分量，拖着这团东西前行几乎不可能。`);
						}
					} else {
						if (!market) {
							r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
						}
					}
				} else {
					r.push(`而${he}不过是个附带${girl}的子宫。虽然${he}勉强能把${his}那巨大的肚子从地上抬起，但这需要相当费力，而且很快又会落回原处。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 的力量足够强大，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					} else {
						r.push(`一项因过于笨重而令你动弹不得、最终毫无意义的才能。`);
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱被拉平，${his} 的柔软变得紧实。尽管如此紧绷，${his} 的腹部仍然明显隆起并扭动，因为里面有许多宝宝在扭动 ${him}。${His} 的子宫如此充盈，以至于可以看到宝宝们被挤压到 ${his} 的子宫上方，`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`如果${he}长得更大，${he} 有破裂的风险。`);
					} else {
						r.push(`不过${his}的身体几乎没有表现出受此困扰的迹象。`);
					}
				} else {
					r.push(`尽管被绷得紧紧的，${his}的肚子仍明显鼓胀着，并因${him}体内所有扭动的婴儿而蠕动。${His}的子宫如此充盈，你能看到婴儿们被挤在${his}的子宫壁上，`);
					if (slave.belly > (slave.pregAdaptation * 1000)) {
						r.push(`如果${he}长得更大，${he} 有破裂的风险。`);
					} else {
						r.push(`不过${his}的身体几乎没有表现出受此困扰的迹象。`);
					}
				}
				if (slave.pregKnown === 1 && slave.preg < 30) {
					r.push(`从${he}的怀孕进度来看，${he}显然怀了数量多得离谱的孩子。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来快要临盆了，`);
				if (slave.physicalAge <= 3) {
					r.push(`${he}被构成${his}身体大部分的极度过度填充的植入物吞没。${He}已经沦为一个绷紧的气球。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`${he}不过是一个极度过度填充的植入物，上面附着一个${loli}。${He}必须小心不要被${his}自己紧绷的躯体压扁。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.muscles >= 75) {
					r.push(`而${his}肌肉发达的身体勉强让${him}能应付${his}巨大的肚子。`);
					if (canWalk(slave)) {
						r.push(`${He} 迈着缓慢而笨重的摇摆步子，正适合${his}体型和体重的${girl}。`);
					} else if (canStand(slave)) {
						r.push(`${He}光是挺着这么沉的肚子站着就累得够呛。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`尽管${his}的尺寸和重量，${he}只需很少的帮助就能达到${his}英尺，但仍必须使用带轮子的支架来支撑${his}的中部，当${he}必须在任何地方行走时。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，但尽管${his}体型和体重如此，${his}仍能独自上下轮椅。`);
							}
						} else {
							r.push(`令人惊叹的是，${he}的力量足以在${he}爬行时托住${his}的肚子，不让它拖到地上。`);
						}
					} else {
						r.push(`然而，这并不能阻止它把${him}彻底定住。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯勉强让${his}庞然巨肚不碰到地面；当然，这需要相当大的努力。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 的力量足够强大，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					} else {
						r.push(`一项因过于笨重而令你动弹不得、最终毫无意义的才能。`);
					}
				} else if (slave.height < 150) {
					r.push(`${he}不过是一个极度过度填充的植入物，上面附着一个${girl}。${He}必须小心不要被${his}自己紧绷的躯体压扁。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 的力量足够强大，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`由于其沉重的分量，拖着这团东西前行几乎不可能。`);
						}
					} else {
						if (!market) {
							r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
						}
					}
				} else {
					r.push(`而${he}不过是一个被塞得过满的巨大植入体，上面还连着一个${girl}。${he}勉强能把${his}那巨大的肚子从地上抬起，但需要费很大力气，而且很快又会落回原处。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 的力量足够强大，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					} else {
						r.push(`一项因过于笨重而令你动弹不得、最终毫无意义的才能。`);
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱被拉平，${his} 的柔软变得坚硬。${He} 膨胀得如此厉害，可以清楚地看到 ${his} 体内植入物透过 ${his} 的皮肤。它如此充盈，内部没有任何运动的迹象。`);
				} else {
					r.push(`${He}被灌得太满了，你甚至能透过${his}的皮肤清楚地看出${his}体内的植入物。它涨得如此之满，里面的东西一动不动。`);
				}
				if (slave.belly > (slave.pregAdaptation * 1000)) {
					r.push(`${him}与${his}植入物如果任一被继续填充，都有破裂的风险。`);
				} else {
					r.push(`虽然${his}的植入物可能有破裂的风险，但${his}的身体没有表现出难以支撑它的迹象。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 450000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} immensely pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而${he}不过是一个连着${loli}的子宫。${He}必须小心，别被${his}自己的体重压垮。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}年轻的身躯被${his}怀孕撑得怪异地臃肿。${He}无法让${his}巨大的肚子离开地面，并在一场必败的战斗中挣扎着不被它压住。`);
					if (!market) {
						r.push(`当${he}必须去某处时，${He}需要协助才能移动。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯勉强让${his}巨大的肚子不碰到地面；当然，这需要相当大的努力。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 足够强壮，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					}
				} else if (slave.height < 150) {
					r.push(`而 ${his} 小小的身材被 ${his} ${pregnancyText} 完全压倒。${He} 无法让 ${his} 巨大的腹部离开地面，与之进行着一场注定失败的斗争。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 足够强壮，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					}
				} else if (slave.muscles > 30) {
					r.push(`而${his}健壮的身体勉强让${him}能应付${his}巨大的肚子。`);
					if (canWalk(slave)) {
						r.push(`${He} 迈着缓慢而笨重的摇摆步子，正适合${his}体型和体重的${girl}。`);
					} else if (canStand(slave)) {
						r.push(`${His} 的腿光是站着承受如此沉重的肚子，就已经得到了充分锻炼。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`尽管 ${his} 的体型和重量，${he} 无需任何帮助就能站到 ${his} 的脚边，但仍然必须使用轮式支架来支撑 ${his} 的腰部，当 ${he} 必须行走时。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，但尽管${his}体型和体重如此，${his}仍能独自上下轮椅。`);
							}
						} else {
							r.push(`令人惊叹的是，${he}的力量足以在${he}爬行时托住${his}的肚子，不让它拖到地上。`);
						}
					}
				} else {
					r.push(`而 ${he} 在 ${his} ${pregnancyText} 面前相形见绌。虽然 ${he} 勉强能让 ${his} 巨大的肚子不碰到地面，但要做到这一点需要付出相当大的努力。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 足够强壮，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱都被拉平了。${His} ${pregnancyText} 被一层越来越薄的脂肪覆盖，除了隆起的上部，那里的 ${his} 脂肪最薄。在那个相当大的区域，你可以勉强看到许多婴儿的肚子 ${his} 鼓起。`);
				} else {
					r.push(`${He}怀孕得厉害，你几乎能看出${his}肚子里鼓起许多胎儿。`);
				}
				if (slave.pregKnown === 1 && slave.preg < 30) {
					r.push(`从${he}的怀孕进度来看，${he}显然怀了数量多得离谱的孩子。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来孕肚极其庞大，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${he}不过是一个塞得过满的植入体，还附带着${loli}。${He}必须小心，别被${his}自己的庞大身躯压垮。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}年轻的身材被${his}过度充盈的植入物撑得畸形臃肿。${He}无法让${his}巨大的肚子离开地面，并竭力避免被它压住，但这是一场必败之战。`);
					if (!market) {
						r.push(`当${he}必须去某处时，${He}需要协助才能移动。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯勉强让${his}巨大的肚子不碰到地面；当然，这需要相当大的努力。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 足够强壮，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					}
				} else if (slave.height < 150) {
					r.push(`而${his}娇小的身形在${his}过度充盈的植入物面前完全显得渺小。${He}无法让${his}巨大的肚子离开地面，并竭力避免被它压住，但这是一场必败之战。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 足够强壮，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					}
				} else if (slave.muscles > 30) {
					r.push(`而${his}健壮的身体勉强让${him}能应付${his}巨大的肚子。`);
					if (canWalk(slave)) {
						r.push(`${He} 迈着缓慢而笨重的摇摆步子，正适合${his}体型和体重的${girl}。`);
					} else if (canStand(slave)) {
						r.push(`${His} 的腿光是站着承受如此沉重的肚子，就已经得到了充分锻炼。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`尽管 ${his} 的体型和重量，${he} 无需任何帮助就能站到 ${his} 的脚边，但仍然必须使用轮式支架来支撑 ${his} 的腰部，当 ${he} 必须行走时。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，但尽管${his}体型和体重如此，${his}仍能独自上下轮椅。`);
							}
						} else {
							r.push(`令人惊叹的是，${he}的力量足以在${he}爬行时托住${his}的肚子，不让它拖到地上。`);
						}
					}
				} else {
					r.push(`而且 ${he} 在 ${his} 过度填充的植入物前显得渺小。虽然 ${he} 勉强能让 ${his} 巨大的肚子不碰到地面，但这样做需要费相当大的力气。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，一旦被扶到${his}英尺，${he}尽管有${his}的体型，仍然能摇摇摆摆地走动。`);
					} else if (canStand(slave)) {
						r.push(`令人惊叹的是，${he} 足够强壮，只要先扶 ${his} 双脚站稳，${he} 就能保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He} 需要大量帮助才能用 ${his} 双脚站起，并且当 ${he} 必须走动时，会用一个带轮子的支架支撑 ${his} 的腰腹。`);
							} else {
								r.push(`${He} 在 ${he} 必须前往某处时使用轮椅，并且需要相当大的帮助才能进出轮椅。`);
							}
						} else {
							r.push(`这东西既笨拙又沉重，拖拽起来正变得越来越困难。`);
						}
					}
				}
				if (slave.weight > 190) {
					r.push(`${His} 肥胖的腹部被拉伸到极限，以至于 ${his} 的褶皱都被拉平了。${His} 的中部覆盖着一层越来越薄的脂肪，除了隆起的上部，那里的 ${his} 脂肪最薄。在那个相当大的区域，你可以隐约看到植入物在 ${his} 肚子上隆起。`);
				} else {
					r.push(`${He}太满了，几乎能透过${his}的皮肤看清${his}体内的植入物。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 300000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} 怀着硕大无比的肚子，远超任何正常孕期，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${he}几乎呈球形。${His}那幼童般的身形被${his}的孕肚完全比了下去，${he}能做的只有靠在上面。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${he}与其说是${girl}，不如说是一肚子。${He}几乎没法让${his}巨大的肚子不碰到地面。`);
					if (!market) {
						r.push(`当${he}必须去某处时，${He}需要协助才能移动。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯使${his}庞大的肚子没有拖到地面。`);
					if (canWalk(slave)) {
						r.push(`${He}迈着夸张的摇摆步，试图在如此别扭的隆起下保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`从${his}身体延伸出如此巨大的肿块，几乎不可能爬行，因此${he}不得不拖着${himself}在${his}一侧，如果${he}需要去某处的话。`);
						}
					}
				} else if (slave.height < 150) {
					r.push(`而${he}与其说是${girl}，不如说是一肚子。${He}几乎没法让${his}巨大的肚子不碰到地面。`);
					if (canWalk(slave)) {
						r.push(`${He}迈着夸张的摇摆步，试图在如此别扭的隆起下保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`从${his}身体延伸出如此巨大的肿块，几乎不可能爬行，因此${he}不得不拖着${himself}在${his}一侧，如果${he}需要去某处的话。`);
						}
					}
				} else if (slave.muscles > 30) {
					r.push(`而${his}健美的身体让${him}通常能勉强承受${his}过大的肚子。`);
				} else {
					r.push(`而且${he}比起${girl}来更像是肚子。虽然${he}能让${his}巨大的肚子不碰到地面，但这需要费很大力气。`);
					if (canWalk(slave)) {
						r.push(`${He}迈着夸张的摇摆步，试图在如此别扭的隆起下保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`从${his}身体延伸出如此巨大的肿块，几乎不可能爬行，因此${he}不得不拖着${himself}在${his}一侧，如果${he}需要去某处的话。`);
						}
					}
				}
				if (slave.weight > 190) {
					r.push(`${His}巨大的腹部被拉伸得相当厉害，以至于${his}的褶皱都被拉平了。${His}的${pregnancyText}被厚厚的脂肪层覆盖，除了隆起的上部，那里${his}的脂肪最薄。`);
				}

				if (slave.pregKnown === 1 && slave.preg < 30) {
					r.push(`从${he}的怀孕进度来看，${he}显然怀了数量多得离谱的孩子。`);
				}

				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 的肚子大得惊人，${he} 让任何正常怀孕都相形见绌，`);
				if (slave.physicalAge <= 3) {
					r.push(`而且 ${he} 几乎呈球形。${His} 那幼儿般的身形在 ${his} 的植入体面前完全相形见绌，${he} 能做的只有靠在它上面。`);
					if (!market) {
						r.push(`${He} 需要多名奴隶来搬运 ${his} 这样的大块头，当 ${he} 必须去某处时。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${he}与其说是${girl}，不如说是一肚子。${He}几乎没法让${his}巨大的肚子不碰到地面。`);
					if (!market) {
						r.push(`当${he}必须去某处时，${He}需要协助才能移动。`);
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯使${his}庞大的肚子没有拖到地面。`);
					if (canWalk(slave)) {
						r.push(`${He}迈着夸张的摇摆步，试图在如此别扭的隆起下保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`从${his}身体延伸出如此巨大的肿块，几乎不可能爬行，因此${he}不得不拖着${himself}在${his}一侧，如果${he}需要去某处的话。`);
						}
					}
				} else if (slave.height < 150) {
					r.push(`而${he}与其说是${girl}，不如说是一肚子。${He}几乎没法让${his}巨大的肚子不碰到地面。`);
					if (canWalk(slave)) {
						r.push(`${He}迈着夸张的摇摆步，试图在如此别扭的隆起下保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`从${his}身体延伸出如此巨大的肿块，几乎不可能爬行，因此${he}不得不拖着${himself}在${his}一侧，如果${he}需要去某处的话。`);
						}
					}
				} else if (slave.muscles > 30) {
					r.push(`而${his}健美的身体让${him}通常能勉强承受${his}过大的肚子。`);
				} else {
					r.push(`而且${he}比起${girl}来更像是肚子。虽然${he}能让${his}巨大的肚子不碰到地面，但这需要费很大力气。`);
					if (canWalk(slave)) {
						r.push(`${He}迈着夸张的摇摆步，试图在如此别扭的隆起下保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`从${his}身体延伸出如此巨大的肿块，几乎不可能爬行，因此${he}不得不拖着${himself}在${his}一侧，如果${he}需要去某处的话。`);
						}
					}
				}
				if (slave.weight > 190) {
					r.push(`${His}极其肥大的肚子被撑得相当厉害，以至于${his}的褶皱都被拉平了。${His}的中部覆盖着厚厚一层脂肪，只有${his}脂肪最薄的上部鼓胀出来。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 150000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} 肚子大得惊人，远超一般怀孕的规模，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}的肚子把${him}压在地上。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被人扶着${his}脚先着地，${he}仍然能够行走，尽管${his}幼童般的体型被${his}巨大的怀孕状态所压倒。`);
					} else if (canStand(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被帮助着${his}脚先着地，${he}能够保持直立，尽管${his}幼童般的身形被${his}巨大的怀孕状态所压倒。`);
					} else {
						r.push(`${His}幼儿般的身形在${his}怀孕的肚子面前显得矮小，无论${he}怎么努力，${he}甚至都拖不动那个过大的东西。`);
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而且${he}挺着${his}过大的肚子，几乎动弹不得。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被帮助着${his}脚先着地，${he}能够勉强行走。`);
					} else if (canStand(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被帮助着${his}脚先着地，${he}能够勉强保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${He}挺着从${him}身上鼓出的巨大肚子，几乎连爬都爬不动。${he}竭尽全力才避免被迫拖着${himself}前行。`);
						}
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯勉强撑得住${his}过大、鼓面般紧绷的肚子。`);
					if (canWalk(slave)) {
						r.push(`${He}夸张地扭摆着走路，试图在${his}身前垂着这么个笨拙的鼓包时保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${His}的长四肢让${him}在顶着这么大的肚子爬行时更有优势，如果这算得上安慰的话。`);
						}
					}
				} else if (slave.height < 150) {
					r.push(`而且${he}挺着${his}过大的肚子，几乎动弹不得。`);
					if (canWalk(slave)) {
						r.push(`${He}夸张地扭摆着走路，试图在${his}身前垂着这么个笨拙的鼓包时保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`从${his}身体延伸出如此巨大的肿块，几乎不可能爬行，因此${he}不得不拖着${himself}在${his}一侧，如果${he}需要去某处的话。`);
						}
					}
				} else if (slave.muscles > 30) {
					r.push(`而${his}健美的身体让${him}能不太费力地承载${his}过大的肚子。`);
				} else {
					r.push(`而且${he}挺着${his}过大的肚子，几乎动弹不得。`);
					if (canWalk(slave)) {
						r.push(`${He}夸张地扭摆着走路，试图在${his}身前垂着这么个笨拙的鼓包时保持平衡。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his}的背高高弓起，试图支撑${his}腹部可观的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${He}挺着从${him}身上鼓出的巨大肚子，几乎连爬都爬不动。${he}竭尽全力才避免被迫拖着${himself}前行。`);
						}
					}
				}
				if (slave.weight > 190) {
					r.push(`${His}巨大的肥胖腹部被显著拉伸； ${his} 褶皱因紧绷而几乎被拉平。 ${His} ${pregnancyText} 被厚厚的一层脂肪覆盖着，只有上方隆起的那部分例外，那里 ${his}脂肪最薄。`);
				}
				if (slave.pregKnown === 1) {
					if (slave.preg < slave.pregData.normalBirth / 1.33) {
						r.push(`从${he}的怀孕进度来看，${he}显然怀了数量多得离谱的孩子。`);
					} else if (slave.preg > slave.pregData.normalBirth * 1.05) {
						if (slave.pregType === 1) {
							r.push(`${His} 的子宫里怀着一个巨大无比的胎儿。它已经长得太大，${he} 永远无法把它生下来。`);
						} else if (slave.pregType === 2) {
							r.push(`${His}的子宫里怀着一对巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
						} else if (slave.pregType === 3) {
							r.push(`${His}的子宫里怀着三个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
						} else if (slave.pregType === 4) {
							r.push(`${His}的子宫里怀着四个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
						} else if (slave.pregType === 5) {
							r.push(`${His}的子宫里怀着五个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
						} else if (slave.pregType === 6) {
							r.push(`${His} 的子宫里怀着六个超大的婴儿。他们已经长得太大，${he} 永远无法把他们生下来。`);
						} else if (slave.pregType === 7) {
							r.push(`${His} 的子宫里怀着七个超大的婴儿。他们已经长得太大，${he} 永远无法把他们生下来。`);
						} else if (slave.pregType === 8) {
							r.push(`${His}的子宫里怀着八个过大的婴儿。${him}几乎不可能把他们生下来。`);
						}
					}
				}

				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He}看起来肚子大得惊人，远超一般怀孕，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}的肚子把${him}压在地上。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被帮助着${his}脚先着地，${he}仍然能够行走，尽管${his}幼童般的体型被${his}巨大的植入物所压倒。`);
					} else if (canStand(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被帮助着${his}脚先着地，${he}仍然能够保持直立，尽管${his}幼童般的体型被${his}巨大的植入物所压倒。`);
					} else {
						r.push(`${His}幼儿般的身形在${his}植入物面前显得矮小，无论${he}怎么努力，${he}甚至都拖不动那个过大的东西。`);
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而且${he}挺着${his}过大的肚子，几乎动弹不得。`);
					if (canWalk(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被帮助着${his}脚先着地，${he}能够勉强行走。`);
					} else if (canStand(slave)) {
						r.push(`令人印象深刻的是，${he}足够强壮，如果被帮助着${his}脚先着地，${he}能够勉强保持直立。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${He}挺着从${him}身上鼓出的巨大肚子，几乎连爬都爬不动。${he}竭尽全力才避免被迫拖着${himself}前行。`);
						}
					}
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯勉强撑得住${his}过大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而且${he}挺着${his}过大的肚子，几乎动弹不得。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}健美的身体让${him}能不太费力地承载${his}过大的肚子。`);
				} else {
					r.push(`而且${he}挺着${his}过大的肚子，几乎动弹不得。`);
				}
				if (slave.weight > 190) {
					r.push(`${His}巨大的肥肚子被撑得相当厉害；${his}的褶皱几乎被拉平。${His}的腹部覆盖着厚厚一层脂肪，除了隆起的上半部分，那里${his}的脂肪最薄。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 120000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} massively pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而且 ${his} 巨大的肚子跟 ${he} 整个人一样大。`);
					if (canWalk(slave)) {
						r.push(`从${his}中间垂着如此别扭的鼓包，${He}几乎只能蹒跚而行。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his} 背部严重弓起，试图支撑 ${his} 肚子的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${He}肚子被${him}撑得如此巨大，几乎连爬都爬不动。${he}得拼尽全力才不至于被它弄得动弹不得。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大的肚子几乎和${he}一样大。`);
					if (canWalk(slave)) {
						r.push(`从${his}中间垂着如此别扭的鼓包，${He}几乎只能蹒跚而行。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his} 背部严重弓起，试图支撑 ${his} 肚子的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${He}挺着从${him}鼓出的巨大肚子，几乎无法爬行，肚子还蹭着地面。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`而且，当${his}又大又肥的肚子配上${his}被填满的子宫时，简直庞大得惊人。`);
				} else if (slave.height >= 185) {
					r.push(`但 ${his} 高大的身架很好地承载了 ${his} 撑得过满的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大的肚子在${his}可怜的小身板上显得无比庞大。`);
				} else if (slave.muscles > 30) {
					r.push(`但 ${his} 强壮的身架很好地承载了 ${his} 沉重的大肚子。`);
				} else {
					r.push(`而${his}极度膨胀的肚子从${his}前方远远凸出，并从${his}两侧宽宽地鼓出。`);
				}
				if (slave.pregKnown === 1) {
					if (slave.preg < 40) {
						r.push(`从${he}的怀孕进度来看，${he}显然怀了数量多得离谱的孩子。`);
					} else if (slave.preg < 42) {
						r.push(`${He}显然已足月，怀的是八胞胎。`);
					} else if (slave.pregType === 1) {
						r.push(`${His} 的子宫里怀着一个巨大无比的胎儿。它已经长得太大，${he} 永远无法把它生下来。`);
					} else if (slave.pregType === 2) {
						r.push(`${His}的子宫里怀着一对巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 3) {
						if (WombGetFetalSizeSum(slave) < 105000) {
							r.push(`${His} 的子宫里怀着三个体型过大的孩子，还有名副其实的一大股羊水。`);
						} else {
							r.push(`${His}的子宫里怀着三个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
						}
					} else if (slave.pregType === 4) {
						r.push(`${His}的子宫里怀着四个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 5) {
						r.push(`${His}的子宫里怀着五个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 6) {
						r.push(`${His}的子宫里怀着六个过大的婴儿。${him}几乎不可能把他们生下来。`);
					} else if (slave.pregType === 7) {
						r.push(`${His}的子宫里怀着七个过大的婴儿。${him}几乎不可能把他们生下来。`);
					}
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来已足月，怀了八胞胎，`);
				if (slave.physicalAge <= 3) {
					r.push(`而且 ${his} 巨大的肚子跟 ${he} 整个人一样大。`);
					if (canWalk(slave)) {
						r.push(`从${his}中间垂着如此别扭的鼓包，${He}几乎只能蹒跚而行。`);
					} else if (canStand(slave)) {
						r.push(`${He} 站着，${his} 背部严重弓起，试图支撑 ${his} 肚子的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${He}挺着从${him}鼓出的巨大肚子，几乎无法爬行，肚子还蹭着地面。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大的肚子几乎和${he}一样大。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`而${his}又大又肥的肚子，配上${his}饱满的植入物，简直大得惊人。`);
				} else if (slave.height >= 185) {
					r.push(`但 ${his} 高大的身架很好地承载了 ${his} 撑得过满的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大的肚子在${his}可怜的小身板上显得无比庞大。`);
				} else if (slave.muscles > 30) {
					r.push(`但 ${his} 强壮的身架很好地承载了 ${his} 沉重的大肚子。`);
				} else {
					r.push(`而${his}极度膨胀的肚子从${his}前方远远凸出，并从${his}两侧宽宽地鼓出。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 105000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} enormously pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}子宫完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、紧绷如鼓的肚子淫靡地占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不太明显。只有顶部的结实感暴露了${his} ${pregnancyText}。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.pregKnown === 1) {
					if (slave.preg < 40) {
						r.push(`从${he}的孕期来看，${he}显然不止怀了七个。`);
					} else if (slave.preg < 42) {
						if (slave.pregType === 3) {
							r.push(`${He}看上去像是足月怀了七胞胎，但实际上只怀了三个，还有多到离谱的羊水。`);
						} else {
							r.push(`${He}显然已足月，怀的是七胞胎。`);
						}
					} else if (slave.pregType === 1) {
						r.push(`${His} 的子宫里怀着一个巨大无比的胎儿。它已经长得太大，${he} 永远无法把它生下来。`);
					} else if (slave.pregType === 2) {
						r.push(`${His}的子宫里怀着一对巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 3) {
						if (WombGetFetalSizeSum(slave) < 105000) {
							r.push(`${His} 的子宫里怀着三个未出生的孩子，还有名副其实的一大股羊水。`);
						} else {
							r.push(`${His}的子宫里怀着三个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
						}
					} else if (slave.pregType === 4) {
						r.push(`${His}的子宫里怀着四个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 5) {
						r.push(`${His}的子宫里装着五个巨大的未出生胎儿。${him}几乎不可能把它们生下来。`);
					} else if (slave.pregType === 6) {
						r.push(`${His}的子宫里怀着六个过大的婴儿。${him}几乎不可能把他们生下来。`);
					}
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来已足月，怀了七胞胎，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}植入物完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不明显。只有${his}腹部上方的紧实感和晃动时的坠重感，才稍微暗示有什么东西把它向外顶起。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 90000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} enormously pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}子宫完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、紧绷如鼓的肚子淫靡地占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不太明显。只有顶部的结实感暴露了${his} ${pregnancyText}。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.pregKnown === 1) {
					if (slave.preg < 40) {
						r.push(`考虑到${he}已经进行到这一步，${he}显然不止六个。`);
					} else if (slave.preg < 42) {
						r.push(`${He} 显然已足月，怀有六胞胎。`);
					} else if (slave.pregType === 1) {
						r.push(`${His} 的子宫里怀着一个巨大无比的胎儿。它已经长得太大，${he} 永远无法把它生下来。`);
					} else if (slave.pregType === 2) {
						r.push(`${His}的子宫里怀着一对巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 3) {
						r.push(`${His}的子宫里怀着三个巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 4) {
						r.push(`${His}的子宫里装着四个巨大的未出生胎儿。${him}几乎不可能把它们生下来。`);
					} else if (slave.pregType === 5) {
						r.push(`${His}的子宫里怀着五个过大的婴儿。${him}几乎不可能把他们生下来。`);
					}
				}

				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来已足月，怀了六胞胎，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}植入物完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不明显。只有${his}腹部上方的紧实感和晃动时的坠重感，才稍微暗示有什么东西把它向外顶起。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 75000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} enormously pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}子宫完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、紧绷如鼓的肚子淫靡地占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不太明显。只有顶部的结实感暴露了${his} ${pregnancyText}。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.pregKnown === 1) {
					if (slave.preg < 40) {
						if (slave.pregType === 3) {
							r.push(`${His}的子宫被羊水撑得如此过度充盈，就像一个水气球；${he}胀得如此厉害，很难相信${he}只怀了三胞胎。`);
						} else {
							r.push(`考虑到${he}已经到了这个阶段，${he}显然怀了不止五个。`);
						}
					} else if (slave.preg < 42) {
						if (slave.pregType === 3) {
							r.push(`${He}看上去像是足月怀了五胞胎，但实际上只怀了三个，还有多到离谱的羊水。`);
						} else {
							r.push(`${He}显然已足月，怀的是五胞胎。`);
						}
					} else if (slave.pregType === 1) {
						r.push(`${His} 的子宫里怀着一个巨大无比的胎儿。它已经长得太大，${he} 永远无法把它生下来。`);
					} else if (slave.pregType === 2) {
						r.push(`${His}的子宫里怀着一对巨大的未出生孩子。他们已经长得太大，${he}永远无法将他们生下来。`);
					} else if (slave.pregType === 3) {
						r.push(`${His}的子宫里装着三个巨大的未出生胎儿。${him}几乎不可能把它们生下来。`);
					} else if (slave.pregType === 4) {
						r.push(`${His}的子宫里怀着四个过大的婴儿。${him}几乎不可能把他们生下来。`);
					}
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来已足月，怀了五胞胎，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}植入物完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不明显。只有${his}腹部上方的紧实感和晃动时的坠重感，才稍微暗示有什么东西把它向外顶起。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 60000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} enormously pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}子宫完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、紧绷如鼓的肚子淫靡地占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不太明显。只有顶部的结实感暴露了${his} ${pregnancyText}。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.pregKnown === 1) {
					if (slave.preg < 40) {
						if (slave.pregType === 3) {
							r.push(`${His}的子宫大部分被多余的羊水充满，掩盖了${he}只怀了三胞胎的事实。`);
						} else {
							r.push(`考虑到${he}已经进展到这个程度，${he}显然怀的不止四个。`);
						}
					} else if (slave.preg < 42) {
						if (slave.pregType === 2) {
							r.push(`${He}看上去像是足月怀了四胞胎，但实际上只怀了两个，还有多到离谱的羊水。`);
						} else if (slave.pregType === 3) {
							r.push(`${He} 看起来像是足月怀了四胞胎，但实际上只怀着三个，以及多得离谱的羊水。`);
						} else {
							r.push(`${He}显然已足月，怀的是四胞胎。`);
						}
					} else if (slave.pregType === 1) {
						r.push(`${His} 的子宫里怀着一个巨大无比的胎儿。它已经长得太大，${he} 永远无法把它生下来。`);
					} else if (slave.pregType === 2) {
						r.push(`${His}的子宫里怀着一对巨大的未出生孩子。${him}几乎没有可能把他们生下来。`);
					} else if (slave.pregType === 3) {
						r.push(`${His}的子宫里怀着三个过大的婴儿。${him}几乎不可能把他们生下来。`);
					}
				}

				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来已足月，怀了四胞胎，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}植入物完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不明显。只有${his}腹部上方的紧实感和晃动时的坠重感，才稍微暗示有什么东西把它向外顶起。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 45000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} enormously pregnant,`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}子宫完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、紧绷如鼓的肚子淫靡地占据了${his}可怜的小身板。`);
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不太明显。只有顶部的结实感暴露了${his} ${pregnancyText}。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.pregKnown === 1) {
					if (slave.preg < 40) {
						if (slave.pregType === 3) {
							r.push(`${His} 的子宫大部分被过多的羊水充满，掩盖了${he}正怀着三胞胎的事实。`);
						} else {
							r.push(`考虑到${he}的孕期已经这么长了，${he}怀的显然不止三个。`);
						}
					} else if (slave.preg < 42) {
						if (slave.pregType === 2) {
							r.push(`${He}看上去像是足月怀了三胞胎，但实际上只怀了两个，还有多到离谱的羊水。`);
						} else {
							r.push(`${He} 显然已足月，怀有三胞胎。`);
						}
					} else if (slave.pregType === 1) {
						r.push(`${His}的子宫里怀着一个巨大的未出生孩子。${him}几乎不可能把他生下来。`);
					} else if (slave.pregType === 2) {
						r.push(`${His}的子宫里怀着一对过大的婴儿。${him}几乎不可能把他们生下来。`);
					}
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			} else {
				r.push(`${He} 看起来已足月，怀了三胞胎，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}植入物完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不明显。只有${his}腹部上方的紧实感和晃动时的坠重感，才稍微暗示有什么东西把它向外顶起。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 30000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				if (slave.pregKnown === 1 || visiblyPregnant(slave)) {
					r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} enormously pregnant,`);
					if (slave.physicalAge <= 3) {
						r.push(`而${his}孩童般的身体被${his}子宫完全填满，使${him}看起来像个充气过度的充气娃娃。`);
						if (canWalk(slave)) {
							r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
						} else if (canStand(slave)) {
							r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
						} else if (canMove(slave)) {
							if (slave.rules.mobility === "permissive") {
								if (hasBothLegs(slave)) {
									r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
								} else {
									r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
								}
							} else {
								r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
							}
						}
					} else if (slave.physicalAge <= 12) {
						r.push(`而${his}巨大、紧绷如鼓的肚子淫靡地占据了${his}可怜的小身板。`);
					} else if (slave.weight > 190) {
						r.push(`但${he}实在太胖了，所以并不太明显。只有顶部的结实感暴露了${his} ${pregnancyText}。`);
					} else if (slave.height >= 185) {
						r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
					} else if (slave.height < 150) {
						r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
					} else if (slave.muscles > 30) {
						r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
					} else {
						r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
					}
					if (slave.pregKnown === 1) {
						if (slave.preg < 40) {
							r.push(`考虑到${he}的孕期已经这么久了，${he}怀的显然不止两个。`);
						} else if (slave.preg < 42) {
							if (slave.pregType === 1) {
								r.push(`${He}看上去像是足月怀了双胞胎，但实际上只怀了一个，还有多到离谱的羊水。`);
							} else {
								r.push(`${He} 显然已足月，怀有双胞胎。`);
							}
						} else if (slave.pregType === 1) {
							if (WombGetFetalSizeSum(slave) < 30000) {
								r.push(`${He} 真的快要生了；${his} 唯一的孩子周围羊水那么多，${his} 的羊水还没破简直是个奇迹。`);
							} else {
								r.push(`${His}的子宫里怀着一个巨大的单胎。${him}几乎不可能将它生下来。`);
							}
						}
					}

					if (slave.bellyFluid >= 1500) {
						if (slave.inflationMethod === 2) {
							r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
						} else {
							r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
						}
					}
				}
			} else {
				r.push(`${He} 看起来已足月，怀了双胞胎，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}植入物完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`${he} 爬行时，${His} 的肚子压在地板上。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不明显。只有${his}腹部上方的紧实感和晃动时的坠重感，才稍微暗示有什么东西把它向外顶起。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 15000) {
			if (isBellyFluidLargest) {
				// TODO: write me
			} else if (slave.bellyPreg > 0) {
				if (slave.pregKnown === 1 || visiblyPregnant(slave)) {
					r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} enormously pregnant,`);
					if (slave.physicalAge <= 3) {
						r.push(`而${his}孩童般的身体被${his}子宫完全填满，使${him}看起来像个充气过度的充气娃娃。`);
						if (canWalk(slave)) {
							r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
						} else if (canStand(slave)) {
							r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
						} else if (canMove(slave)) {
							if (slave.rules.mobility === "permissive") {
								if (hasBothLegs(slave)) {
									r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
								} else {
									r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
								}
							} else {
								r.push(`当${he}爬行时，${His}肚子沉甸甸地垂着，肚脐轻蹭着地板。`);
							}
						}
					} else if (slave.physicalAge <= 12) {
						r.push(`而${his}巨大、紧绷如鼓的肚子淫靡地占据了${his}可怜的小身板。`);
					} else if (slave.weight > 190) {
						r.push(`但${he}实在太胖了，所以并不明显。只有顶部的紧实暴露了${his} ${pregnancyText}。`);
					} else if (slave.height >= 185) {
						r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
					} else if (slave.height < 150) {
						r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
					} else if (slave.muscles > 30) {
						r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
					} else {
						r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
					}
					if (slave.pregKnown === 1) {
						if (slave.preg < 33) {
							if (WombGetFetalSizeSum(slave) < 15000 && slave.pregType === 1) {
								r.push(`尽管 ${his} 体型如此，${he} 只怀了一个孩子；${his} 子宫的其余部分充满了异常多的羊水。`);
							} else {
								r.push(`${he} 已经这么大了，${he} 显然是怀了多胞胎。`);
							}
						} else {
							r.push(`${He} 显然已经足月。`);
						}
					}

					if (slave.bellyFluid >= 1500) {
						if (slave.inflationMethod === 2) {
							r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
						} else {
							r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
						}
					}
				}
			} else {
				r.push(`${He} 看起来孕肚巨大，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}孩童般的身体被${his}植入物完全填满，使${him}看起来像个充气过度的充气娃娃。`);
					if (canWalk(slave)) {
						r.push(`${His}走起路来更像是笨拙的摇摆，因为${he}正努力支撑着挂在${his}腹部下方的重量。`);
					} else if (canStand(slave)) {
						r.push(`${He} 与 ${his} 站在一起，${his} 向后弓起背，以便更好地支撑 ${his} 腹部的重量。`);
					} else if (canMove(slave)) {
						if (slave.rules.mobility === "permissive") {
							if (hasBothLegs(slave)) {
								r.push(`${He}需要协助才能站到${his}的脚上，并且在${he}必须走动时用带轮支架支撑${his}腰部。`);
							} else {
								r.push(`${He}在${he}必须去某处时使用轮椅，并且需要帮助才能上下轮椅。`);
							}
						} else {
							r.push(`当${he}爬行时，${His}肚子沉甸甸地垂着，肚脐轻蹭着地板。`);
						}
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.weight > 190) {
					r.push(`但${he}实在太胖了，所以并不明显。只有${his}腹部上方的紧实感和晃动时的坠重感，才稍微暗示有什么东西把它向外顶起。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}巨大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}巨大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}巨大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}巨大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 10000) {
			if (isBellyFluidLargest) {
				r.push(`${His}腹部因${slave.inflationType}而极度膨胀，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}幼儿般的身体完全被${his}胀大的内脏填满了。`);
					if (canWalk(slave)) {
						r.push(`${He}几乎只能蹒跚而行，看起来像个充气过度的充气娃娃。`);
					} else {
						r.push(`${He} 极像过度膨胀的充气娃娃。`);
					}
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}庞大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.weight > 130) {
					r.push(`但${he}太胖了，所以看不出来。`);
				} else if (slave.height >= 185) {
					r.push(`但${his}高大的身躯很好地承受着${his}庞大、鼓面般紧绷的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}庞大、鼓面般紧绷的肚子占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}匀称的身体很好地撑起了${his}庞大、鼓面般紧绷的肚子。`);
				} else {
					r.push(`而${his}硕大、鼓胀如鼓的腹部占据了${his}的身躯。`);
				}
			} else if (slave.bellyPreg > 0) {
				if (slave.pregKnown === 1 || visiblyPregnant(slave)) {
					r.push(`${He} ${slave.pregKnown === 0 ? `looks` : `is`} heavily pregnant,`);
					if (slave.physicalAge <= 3) {
						r.push(`而${his}怀孕的肚子几乎和${his}幼儿般的身体一样大。`);
					} else if (slave.physicalAge <= 12) {
						r.push(`而且 ${his} 怀孕的肚子淫靡地占据着 ${his} 可怜娇小的身躯。`);
					} else if (slave.weight > 130) {
						r.push(`但 ${he} 太胖了，所以并不明显。只有顶端的硬度暴露了 ${his} ${pregnancyText}。`);
					} else if (slave.height >= 185) {
						r.push(`但 ${his} 高大的身架很好地承载了 ${his} 孕肚。`);
					} else if (slave.height < 150) {
						r.push(`而${his}孕态十足的腹部占据了${his}可怜的小身板。`);
					} else if (slave.muscles > 30) {
						r.push(`而${his}健美的身体很好地承载着${his}孕态十足的腹部。`);
					} else {
						r.push(`而且 ${his} 怀孕的肚子主导了 ${his} 的身材。`);
					}
					if (slave.pregKnown === 1) {
						if (slave.preg < 20) {
							r.push(`考虑到${he}在${his}孕期还没过半时就已经如此巨大；${he}显然生了太多孩子。`);
						} else if (slave.preg < 30) {
							r.push(`${he} 已经这么大了，${he} 显然是怀了多胞胎。`);
						}
					}

					if (slave.bellyFluid >= 1500) {
						if (slave.inflationMethod === 2) {
							r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
						} else {
							r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
						}
					}
				}
			} else {
				r.push(`${He} 看起来孕肚沉重，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}鼓胀的肚子几乎和${his}幼儿般的身体一样大。`);
				} else if (slave.physicalAge <= 12) {
					r.push(`而且 ${his} 鼓胀的肚子淫靡地占据着 ${his} 可怜娇小的身躯。`);
				} else if (slave.weight > 130) {
					r.push(`但 ${he} 太胖了，所以并不明显。只有 ${his} 腹部上方的紧实感以及晃动时的重量感，才稍微暗示出有些不对劲。`);
				} else if (slave.height >= 185) {
					r.push(`但 ${his} 高大的身架很好地承载了 ${his} 鼓胀的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}膨胀的腹部占据了${his}可怜的小身板。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}健美的身体很好地承载着${his}膨胀的腹部。`);
				} else {
					r.push(`而且 ${his} 鼓胀的肚子主导了 ${his} 的身材。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 5000) {
			if (isBellyFluidLargest) {
				r.push(`${He} 因${slave.inflationType}而鼓胀得厉害，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}肿胀的肚子几乎和${his}幼儿般的身体一样大。`);
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}肿胀的肚子在${his}小身板上十分显眼。`);
				} else if (slave.weight > 130) {
					r.push(`但${he}太胖了，所以看不出来。`);
				} else if (slave.height >= 185) {
					r.push(`但 ${his} 高大的身架很好地承载了 ${his} 肿胀的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}肿胀的肚子在${his}小身板上十分显眼。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}健美的身体很好地承载着${his}隆起的腹部。`);
				} else {
					r.push(`而${his}肿胀的肚子在${his}小身板上十分显眼。`);
				}
			} else if (slave.bellyPreg > 0) {
				if (slave.pregKnown === 1 || visiblyPregnant(slave)) {
					if (slave.pregKnown === 0) {
						r.push(`${He}看起来怀孕了，`);
					} else {
						r.push(`${He} 明显怀孕了，`);
					}
					if (slave.physicalAge <= 3) {
						r.push(`而${his}圆滚滚的肚子占去了${his}幼儿般身体的大部分。`);
					} else if (slave.physicalAge <= 12) {
						r.push(`而${his}圆滚滚的肚子在${his}小身板上十分显眼。`);
					} else if (slave.weight > 130) {
						r.push(`但${he}太胖了，所以看不出来。`);
					} else if (slave.height >= 185) {
						r.push(`但 ${his} 高大的身架很好地承载了 ${his} 圆润的腰腹。`);
					} else if (slave.height < 150) {
						r.push(`而${his}圆滚滚的肚子在${his}小身板上十分显眼。`);
					} else if (slave.muscles > 30) {
						r.push(`而${his}健美的身体很好地承载着${his}圆润的腹部。`);
					} else {
						r.push(`而且 ${his} 圆润的肚子在 ${his} 的身躯上很惹眼。`);
					}
					if (slave.bellyFluid >= 1500) {
						if (slave.inflationMethod === 2) {
							r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
						} else {
							r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
						}
					}
				}
			} else {
				r.push(`${He}看起来怀孕了，`);
				if (slave.physicalAge <= 3) {
					r.push(`而${his}肿胀的肚子占据了${his}幼态的身体。`);
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}肿胀的肚子在${his}小身板上十分显眼。`);
				} else if (slave.weight > 130) {
					r.push(`但${he}太胖了，所以看不出来。`);
				} else if (slave.height >= 185) {
					r.push(`但 ${his} 高大的身架很好地承载了 ${his} 肿胀的肚子。`);
				} else if (slave.height < 150) {
					r.push(`而${his}肿胀的肚子在${his}小身板上十分显眼。`);
				} else if (slave.muscles > 30) {
					r.push(`而${his}健美的身体很好地承载着${his}隆起的腹部。`);
				} else {
					r.push(`而且 ${his} 肿胀的肚子在 ${his} 的身躯上很惹眼。`);
				}
				if (slave.bellyFluid >= 1500) {
					if (slave.inflationMethod === 2) {
						r.push(`${his} 的上腹部有明显的弧度，那是肚子里装满了 ${slave.inflationType} 的结果。`);
					} else {
						r.push(`${His}的肚子因为${his}肠道里的所有${slave.inflationType}而鼓得更大了一点。`);
					}
				}
			}
		} else if (slave.belly >= 1500) {
			if (isBellyFluidLargest) {
				r.push(`${He} 明显因${slave.inflationType}而肿胀，`);
				if (slave.physicalAge <= 3) {
					r.push(`而且 ${his} 晃荡的肚子在 ${his} 幼童般的身体上显得淫秽不堪。`);
				} else if (slave.physicalAge <= 10) {
					r.push(`而且 ${his} 晃荡的肚子在 ${his} 娇小的身躯上显得巨大。`);
				} else if (slave.weight > 95) {
					r.push(`但${he}足够肥胖，所以看不出来。`);
				} else if (slave.height < 150) {
					r.push(`而且 ${his} 晃荡的肚子在 ${his} 娇小的身躯上显得巨大。`);
				} else if (slave.weight <= -10) {
					r.push(`${his}瘦削的身形使${his}晃荡的肚子非常显眼。`);
				} else {
					r.push(`让${his}的肚子呈现明显的弧度。`);
				}
				if (slave.bellySag > 0) {
					r.push(`${His}肿胀的腹部微微撑满了${his}被拉得过紧的腰腹部位。`);
				}
			} else if (slave.bellyPreg > 0) {
				if (slave.pregKnown === 1 || visiblyPregnant(slave)) {
					if (slave.pregKnown === 0) {
						r.push(`${He} 看起来浮肿，可能怀孕了，`);
					} else {
						r.push(`${He} 明显怀孕了，`);
					}
					if (slave.physicalAge <= 3) {
						r.push(`而且 ${his} 隆起的肚子在 ${his} 幼童般的身体上显得淫秽不堪。`);
					} else if (slave.physicalAge <= 10) {
						r.push(`而${his}隆起的肚子在${his}娇小的身板上已经显得很大了。`);
					} else if (slave.weight > 95) {
						r.push(`但${he}足够肥胖，所以看不出来。`);
					} else if (slave.height < 150) {
						r.push(`而${his}隆起的肚子在${his}娇小的身板上已经显得很大了。`);
					} else if (slave.weight < -10) {
						r.push(`${his}瘦削的身形使${his}鼓胀的肚子非常显眼。`);
					} else {
						r.push(`的 ${slave.pregKnown === 0 ? `potential ` : ``}${his}体内孕育的生命开始让${his}的肚子隆起。`);
					}
					if (slave.bellySag > 0) {
						r.push(`${His} 新的 ${pregnancyText} 将 ${his} 被过度撑大的中段的下垂程度降低了。`);
					}
				}
			} else {
				r.push(`${He}看起来腹部鼓胀，`);
				if (slave.physicalAge <= 3) {
					r.push(`而且 ${his} 肿胀的肚子在 ${his} 幼童般的身体上显得淫秽不堪。`);
				} else if (slave.physicalAge <= 12) {
					r.push(`而${his}肿胀的肚子在${his}娇小的身板上已经显得很大了。`);
				} else if (slave.weight > 95) {
					r.push(`但${he}足够肥胖，所以看不出来。`);
				} else if (slave.height < 150) {
					r.push(`而${his}肿胀的肚子在${his}娇小的身板上已经显得很大了。`);
				} else if (slave.weight < -10) {
					r.push(`${his}瘦削的身形使${his}胀大的肚子非常显眼。`);
				} else {
					r.push(`植入物刚刚开始在${his}的腹部明显鼓起。`);
				}
				if (slave.bellySag > 0) {
					r.push(`${His}肿胀的腹部微微撑满了${his}被拉得过紧的腰腹部位。`);
				}
			}
		} else if (slave.belly >= 100) {
			if (isBellyFluidLargest) {
				r.push(`${His} 腹部微微胀起`);
				if (slave.physicalAge <= 3) {
					r.push(`而且在${his}稚气的身体上明显得令人难堪。`);
				} else if (slave.physicalAge <= 10) {
					r.push(`而且在 ${his} 年轻的身形上十分明显。`);
				} else if (slave.weight > 95) {
					r.push(`但${he}相当肥胖，所以不仔细看并不明显。`);
				} else if (slave.height < 150) {
					r.push(`而且在 ${his} 娇小的身形上十分明显。`);
				} else if (slave.weight < -10) {
					r.push(`而${his}纤细的身形让这一点非常明显。`);
				} else {
					r.push(`但并不十分明显。`);
				}
			} else if (slave.bellyPreg > 0) {
				if (slave.pregKnown === 1 || visiblyPregnant(slave)) {
					r.push(`${His} 腹部略微圆润`);
					if (slave.physicalAge <= 3) {
						r.push(`而且在${his}稚气的身体上明显得令人难堪。`);
					} else if (slave.physicalAge <= 10) {
						r.push(`而且在 ${his} 年轻的身形上十分明显。`);
					} else if (slave.weight > 95) {
						r.push(`但${he}相当肥胖，所以不仔细看并不明显。`);
					} else if (slave.height < 150) {
						r.push(`而且在 ${his} 娇小的身形上十分明显。`);
					} else if (slave.weight < -10) {
						r.push(`而${his}纤细的身形让这一点非常明显。`);
					} else {
						r.push(`但并不十分明显。`);
					}
					if (slave.bellySag > 0) {
						r.push(`随着${his}的腰腹鼓起，${His}的肚子似乎下垂得稍微轻了些。`);
					}
				}
			} else {
				r.push(`${His} 腹部微微胀起`);
				if (slave.physicalAge <= 3) {
					r.push(`而且在${his}稚气的身体上明显得令人难堪。`);
				} else if (slave.physicalAge <= 10) {
					r.push(`而且在 ${his} 年轻的身形上十分明显。`);
				} else if (slave.weight > 95) {
					r.push(`但${he}相当肥胖，所以不仔细看并不明显。`);
				} else if (slave.height < 150) {
					r.push(`而且在 ${his} 娇小的身形上十分明显。`);
				} else if (slave.weight < -10) {
					r.push(`而${his}纤细的身形让这一点非常明显。`);
				} else {
					r.push(`但并不十分明显。`);
				}
				if (slave.bellySag > 0) {
					r.push(`随着${his}的腰腹鼓起，${His}的肚子似乎下垂得稍微轻了些。`);
				}
			}
		} else if (slave.bellySagPreg > 20) {
			r.push(`${His}`);
			if (slave.geneMods.rapidCellGrowth !== 1) {
				r.push(`stretch mark streaked`);
			} else {
				r.push(`overstretched`);
			}
			r.push(`在如此长时间被如此多孩子撑大后，腹部严重下垂。`);
		} else if (slave.bellySag > 20) {
			r.push(`${His}`);
			if (slave.geneMods.rapidCellGrowth !== 1) {
				r.push(`stretch mark streaked`);
			} else {
				r.push(`overstretched`);
			}
			r.push(`在长时间膨胀后，腹部严重下垂。`);
		} else if ((slave.assignment === Job.DAIRY) && (V.dairyFeedersSetting + V.dairyStimulatorsSetting > 2)) {
			r.push(`${His}的胃被从${his}喉咙灌下、从${his}臀部灌入的营养和水分撑得痛苦不堪。`);
		} else if (slave.weight > 190) {
			if (slave.muscles > 95) {
				r.push(`${His}巨大的腹肌被${his}过度的脂肪所掩盖。事实上，${he}胖得如此严重，以至于${his}的肚脐也被深埋在${his}腹部的褶皱之中。多个又厚又大的脂肪块沿着其两侧延伸至${his}松软的背部。`);
			} else if (slave.muscles > 30) {
				r.push(`${His}腹肌被掩埋在${his}令人难以置信的脂肪； ${he}胖得 ${his} 肚脐也深深陷在一处褶皱中 ${his} 腹部。多条粗壮的肉卷沿着两侧延伸至 ${his}松软的背部。`);
			} else {
				r.push(`${He} carries a tremendous amount of ${his}体重压在 ${his}腹部； ${he}'s so massively fat that ${his} 肚脐深深陷进……的褶皱中 ${his} 腹部。多条粗壮的肉卷沿着两侧延伸至 ${his}松软的背部。`);
			}
			if (slave.bellySag > 1) {
				r.push(`${His} 极其肥大的肚子下垂着`);
				if (slave.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`from being`);
				if (slave.bellySagPreg > 1) {
					r.push(`因${his}过度怀孕而被撑得又长又满，`);
				} else {
					r.push(`膨胀了这么久，`);
				}
				r.push(`不过很难分辨，因为它总在那压垮人的重量和庞大体积下下垂。`);
			} else if (slave.physicalAge > 35) {
				r.push(`${His}无比肥胖的肚子开始显出老态，比平时下垂得厉害得多；不过这也很难看出来，因为它一直被那压人的重量和庞大的体积拽得下垂。`);
			}
		} else if (slave.weight > 160) {
			if (slave.muscles > 95) {
				r.push(`${His}巨大的腹肌被一层额外厚的脂肪所掩盖。事实上，${he}胖得如此之大，以至于${his}的肚脐被深深地埋在${his}腹部的一个褶皱中。几块厚厚的脂肪沿着它的两侧延伸到${his}松软的背部。`);
			} else if (slave.muscles > 30) {
				r.push(`${His} 腹肌被硕大柔软的肚子遮住了; ${he}胖得 ${his} 肚脐深埋在……的褶皱里 ${his} 腹部。几条粗壮的卷轴沿着其两侧延伸至 ${his}松软的背部。`);
			} else {
				r.push(`${He} carries a huge amount of ${his}体重压在 ${his}腹部； ${he}胖得 ${his} 肚脐深埋在……的褶皱里 ${his} 腹部。几条粗壮的卷轴沿着其两侧延伸至 ${his}松软的背部。`);
			}
			if (slave.bellySag > 1) {
				r.push(`${His} 巨大肥硕的肚子下垂着`);
				if (slave.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`from being`);
				if (slave.bellySagPreg > 1) {
					r.push(`因${his}过度怀孕而被撑得又长又满，`);
				} else {
					r.push(`膨胀了这么久，`);
				}
				r.push(`尽管它已经因尺寸和重量而下垂。`);
			} else if (slave.physicalAge > 35) {
				r.push(`${His}巨大的肥肚子开始显老态，下垂得很厉害。`);
			}
		} else if (slave.weight > 130) {
			if (slave.muscles > 95) {
				r.push(`${His}巨大的腹肌被一层厚厚的脂肪所掩盖。事实上，${he}胖得如此之大，以至于${his}的肚脐被埋在${his}腹部的一个褶皱中。这个褶皱从${his}的肚脐延伸到${his}的背部。`);
			} else if (slave.muscles > 30) {
				r.push(`${His} 腹肌被巨大松软的肚子遮住了; ${he}'s so fat that ${his} 肚脐埋在一道褶皱里 ${his} 腹部。这条褶皱从 ${his} 转身 ${his} 返回。`);
			} else {
				r.push(`${He} carries a lot of ${his}体重压在 ${his}腹部； ${he}'s so fat that ${his} 肚脐埋在一道褶皱里 ${his} 腹部。这条褶皱从 ${his} 转身 ${his} 返回。`);
			}
			if (slave.bellySag > 1) {
				r.push(`${His} 又大又肥的肚子下垂`);
				if (slave.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`from being`);
				if (slave.bellySagPreg > 1) {
					r.push(`因${his}过度怀孕而被撑得又长又满。`);
				} else {
					r.push(`膨胀了这么久。`);
				}
			} else if (slave.physicalAge > 35) {
				r.push(`${His}又大又肥的肚子开始显老，略微下垂。`);
			}
		} else if (slave.weight > 95) {
			if (slave.muscles > 95) {
				r.push(`${His}巨大的腹肌被厚厚一层脂肪遮住。事实上，${he}胖得连${his}肚脐都埋在了${his}腹部的褶皱里。`);
			} else if (slave.muscles > 30) {
				r.push(`${His} 的腹肌藏在一大团柔软的肚子后面；${he}'s 胖得 ${his} 的肚脐都埋在了 ${his} 腹部的褶皱里。`);
			} else {
				r.push(`${He} carries a lot of ${his}体重压在 ${his}腹部； ${he}'s so fat that ${his} 肚脐埋在一道褶皱里 ${his} 腹部。`);
			}
			if (slave.bellySag > 1) {
				r.push(`${His} 的肥肚子下垂着`);
				if (slave.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`from being`);
				if (slave.bellySagPreg > 1) {
					r.push(`因${his}过度怀孕而被撑得又长又满。`);
				} else {
					r.push(`膨胀了这么久。`);
				}
			} else if (slave.physicalAge > 35) {
				r.push(`${His} 肥胖的肚子开始显老，有些下垂了。`);
			}
		} else if (slave.weight > 30) {
			if (slave.muscles > 30) {
				r.push(`${His}的腹肌足够发达，以至于在${his}圆润厚实的肚子后面仍${slave.muscles > 95 ? "clearly" : "subtly"}可见。`);
			} else if (slave.muscles > 5) {
				r.push(`${He}够健壮，能很好地承受${his}额外体重，让${his}微胖的肚子显得柔软诱人。`);
			} else {
				r.push(`${His}圆润的小腹柔软又舒服，稍稍遮住了${his}腰部的曲线。`);
			}
			if (slave.bellySag > 1) {
				r.push(`However, it sags`);
				if (slave.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`from being`);
				if (slave.bellySagPreg > 1) {
					r.push(`因${his}过度怀孕而被撑得又长又满。`);
				} else {
					r.push(`膨胀了这么久。`);
				}
			}
		} else if (slave.weight > 10) {
			if (slave.muscles > 30) {
				r.push(`${His} 分明的腹肌只被女性的腹部脂肪略微模糊了线条。`);
			} else if (slave.muscles > 5) {
				r.push(`${He} 身材健美却又柔软，${his}紧实的腹肌衬托着${his}女性化的腹部。`);
			} else {
				r.push(`${His} 腹部柔软舒适。`);
			}
			if (slave.bellySag > 1) {
				r.push(`However, it sags`);
				if (slave.bellySag >= 10) {
					r.push(`considerably`);
				}
				r.push(`from being`);
				if (slave.bellySagPreg > 1) {
					r.push(`因${his}过度怀孕而被撑得又长又满。`);
				} else {
					r.push(`膨胀了这么久。`);
				}
			}
		} else if (slave.weight >= -10) {
			if (slave.muscles > 30) {
				r.push(`${His}的腹肌随着${he}的动作起伏，每一块都在${his}的腹部皮肤下轮廓分明。`);
			} else if (slave.muscles > 5) {
				r.push(`${He}的腰腹线条紧实，预示着良好的耐力。`);
			} else {
				r.push(`${He} 有着女性化的腹部，只带有一丝柔软。`);
			}
			if (slave.bellySag > 1) {
				r.push(`然而，它因为……而明显下垂`);
				if (slave.bellySagPreg > 1) {
					r.push(`因${his}过度怀孕而被撑得又长又满。`);
				} else {
					r.push(`膨胀了这么久。`);
				}
			}
		} else if (slave.weight >= -30) {
			if (slave.muscles > 30) {
				if (slave.bellySag > 1) {
					r.push(`${His}曾经可笑地分明的腹肌松弛下垂`);
					if (slave.bellySag >= 10) {
						r.push(`considerably`);
					}
					r.push(`因为被${his}这么多孩子撑得如此之久、如此之满。`);
				} else {
					r.push(`${His}那夸张的腹肌随着${he}的动作起伏，每一条肌纹和血管都在${his}腹部皮肤下清晰可见。`);
				}
			} else if (slave.muscles > 5) {
				if (slave.bellySag > 1) {
					r.push(`${His}曾经紧实的腹部松弛下垂`);
					if (slave.bellySag >= 10) {
						r.push(`considerably`);
					}
					r.push(`from being`);
					if (slave.bellySagPreg > 1) {
						r.push(`因${his}过度怀孕而被撑得又长又满。`);
					} else {
						r.push(`膨胀了这么久。`);
					}
				} else {
					r.push(`${His} 纤细的腰腹部凸显出${his}的腹肌，隐约展现出六块腹肌。`);
				}
			} else {
				if (slave.bellySag > 1) {
					r.push(`${He} 曾经拥有模特般的腰腹，然而现在却松弛下垂`);
					if (slave.bellySag >= 10) {
						r.push(`considerably`);
					}
					r.push(`from being`);
					if (slave.bellySagPreg > 1) {
						r.push(`因${his}过度怀孕而被撑得又长又满。`);
					} else {
						r.push(`膨胀了这么久。`);
					}
				} else {
					r.push(`${He}有着模特般的腰腹，没有一丝赘肉或肌肉线条。`);
				}
			}
		} else {
			if (slave.muscles > 5) {
				if (slave.bellySag > 1) {
					r.push(`${He} 有腹肌，但松弛下垂`);
					if (slave.bellySag >= 10) {
						r.push(`considerably`);
					}
					r.push(`from being`);
					if (slave.bellySagPreg > 1) {
						r.push(`因${his}过度怀孕而被撑得又长又满。`);
					} else {
						r.push(`膨胀了这么久。`);
					}
				} else {
					r.push(`${His}的腹肌清晰可见，就这样绷在${his}消瘦的骨架上。`);
				}
			} else {
				if (slave.bellySag > 1) {
					r.push(`${His} 消瘦的腹部`);
					if (slave.bellySag >= 10) {
						r.push(`extremely`);
					}
					r.push(`被撑开；这是过于……的结果`);
					if (slave.bellySagPreg > 1) {
						r.push(`pregnant`);
					} else {
						r.push(`distended`);
					}
					r.push(`for too long.`);
				} else {
					r.push(`${His} 消瘦的腹部完全平坦。`);
				}
			}
		}
		return r.join(" ");
	}

	function clothing() {
		const r = [];
		const clothing = App.Data.clothes.get(slave.clothes);
		if (clothing && clothing.desc && "belly" in clothing.desc) {
			r.push(clothing.desc.belly(slave));
		} else {
			switch (slave.clothes) {
				case "a Fuckdoll suit":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的套装没有腹部空间，因为这是给${his}那难以想象的、极度膨胀、装满${slave.inflationType}的肚子提供所需空间的唯一方式。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的西装没有腹部部分，因为这是给${his}那难以想象的、极度膨胀的、充满植入物的肚子提供所需空间的唯一方式。`);
						} else {
							if (slave.preg > slave.pregData.normalBirth / 1.17) {
								r.push(`${slave.slaveName}套装的前部由透明弹性塑料制成，被撑得很薄，同时支撑着${his}那难以想象的、极度膨胀的孕肚。套装最前端的一个洞让${his}凸出的肚脐鼓出来。${his}无数孩子的活动清晰可见。`);
							} else {
								r.push(`${slave.slaveName} 的衣服没有腹部设计，因为这是唯一能给 ${his} 那巨石般的孕肚提供所需空间、让它不祥地挪动和隆起的方式。`);
							}
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的套装没有腹部部分，因为这是给${his}庞大无比、塞满${slave.inflationType}的肚子所需空间的唯一办法。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣没有腹部，因为这是给${his}那塞满植入物、浑然一体的肚子腾出所需空间的唯一办法。`);
						} else {
							if (slave.preg > slave.pregData.normalBirth / 1.17) {
								r.push(`${slave.slaveName}的套装旨在小心托住并加固${his}庞大如山的孕肚，形成一个气势逼人、凹凸不平的穹顶，顶端是${his}凸出的肚脐。随着${his}的胎儿争夺空间，它明显移动并搏动。`);
							} else {
								r.push(`${slave.slaveName} 的衣服没有腹部设计，因为这是唯一能给 ${his} 那巨石般的孕肚提供所需空间、让它不祥地挪动和隆起的方式。`);
							}
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨型肚子从衣服上一个巨大的开口中鼓了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那巨大的植入物肚子从服装上一个巨大的洞口中鼓出来。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被允许从服装上一个巨大的开口鼓出来，给${his}扭动的胎儿留出成长空间。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的庞大肚子被允许从服装上的一个大洞中凸出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的庞大肚子从衣服上的大洞里鼓了出来。`);
						} else {
							if (slave.preg > 34) {
								r.push(`${slave.slaveName}的套装经过设计，能小心托住并加固${his}巨大的孕肚，形成一座以${his}凸出肚脐为顶的威严穹隆。可以感觉到其中传来轻微的起伏。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚从紧身衣上一个巨大的开口处鼓出。`);
							}
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装满${slave.inflationType}的巨大肚子从衣服上的一个大洞中鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的、装满植入物的肚子从制服上一个巨大的破洞中鼓了出来。`);
						} else {
							if (slave.preg > slave.pregData.normalBirth / 1.17) {
								r.push(`${slave.slaveName}的套装经过精心设计，稳稳托住${his}硕大的孕肚，形成一个气势逼人的圆顶，顶端是${his}凸出的肚脐。`);
							} else {
								r.push(`${slave.slaveName}硕大的孕肚从套装上的一个大洞中挺了出来。`);
							}
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被允许从服装上的一个大洞中凸出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子从衣服上的大洞里鼓了出来。`);
						} else {
							if (slave.preg > slave.pregData.normalBirth / 1.17) {
								r.push(`${slave.slaveName}的套装经过设计，悉心托住${his}巨大的孕肚，形成由${his}凸出肚脐封顶的高耸圆顶。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚从紧身衣上一个巨大的开口处鼓出。`);
							}
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被允许从服装上的一个大洞中凸出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子从衣服上的大洞里鼓了出来。`);
						} else {
							if (slave.preg > slave.pregData.normalBirth / 1.17) {
								r.push(`${slave.slaveName}的套装经过设计，悉心托住${his}巨大的孕肚，形成由${his}凸出肚脐封顶的坚实圆顶。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚从紧身衣上一个巨大的开口处鼓出。`);
							}
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}填满${slave.inflationType}的巨大肚子从服装的大洞里鼓了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子被容许从西装的一个大洞里鼓出来。`);
						} else {
							if (slave.preg > slave.pregData.normalBirth / 1.17) {
								r.push(`${slave.slaveName}的西装设计得恰好能托住${his}巨大的孕肚，形成一座坚实的圆顶，顶端是${his}外凸的肚脐。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚从套装上的一个大洞里鼓了出来。`);
							}
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥胖的肚子被套装无情地挤压，形成一个紧实的乳胶球体，几乎没有任何松软的余地。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚从套装上的一个大洞里鼓了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}填满${slave.inflationType}的巨大肚子从服装的大洞里鼓了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子被容许从西装的一个大洞里鼓出来。`);
						} else {
							if (slave.preg > slave.pregData.normalBirth / 1.17) {
								r.push(`${slave.slaveName}的西装设计得恰好能托住${his}巨大的孕肚，形成一座坚实的圆顶，顶端是${his}外凸的肚脐。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚从套装上的一个大洞里鼓了出来。`);
							}
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚从紧身衣上一个巨大的开口中鼓了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子从套装上的一个大洞里鼓了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的大肚子从服装上的一个大洞中鼓出来。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚从紧身衣上一个巨大的开口中鼓了出来。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子被衣服残忍地勒紧。紧身乳胶凸显了${his}脂肪褶皱。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子被紧身衣无情地勒着。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚从衣服的洞里鼓了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}颤动着的、塞满${slave.inflationType}的肚子从制服的一个破洞中鼓了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的肚子从套装的一处破洞里鼓了出来。`);
						} else {
							r.push(`${slave.slaveName}的孕肚从衣服的洞里鼓了出来。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥硕的肚子被紧身衣残忍地勒紧。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕腹被紧身衣紧紧勒住，形成明显的凸起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那因${slave.inflationType}而肿胀的肚子被这套衣服紧紧勒住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}被植入物撑圆的肚子几乎需要${him}换上一件开洞的套装，好让肚子从中露出来。`);
						} else {
							r.push(`${slave.slaveName}日益增长的怀孕将很快需要${him}换成一套带有开口的服装，以便让${his}的腹部露出来。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆滚滚的肚子被紧身衣紧紧勒住。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}肚脐下方紧绷的布料呈现出明显的弧度。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的西装紧贴着${his}的腹部，凸显出${his}线条分明的腹肌。`);
					}
					break;
				case "conservative clothing":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房将${his}的宽松的毛衣推开，远离${his}深不可测、极度肿胀、充满${slave.inflationType}的腹部，但几乎无法掩盖其庞大的体积，因为它们在两者之间淫荡地膨胀。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}难以想象的、极度肿胀的、充满${slave.inflationType}的腹部给${his}挣扎的宽松的毛衣增加了更多的负担，它在${his}的乳房之间淫荡地膨胀。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}无法想象的、极度肿胀的、充满${slave.inflationType}的腹部淫秽地分开${his}的乳房，为膨胀的肿块腾出空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}难以想象的、过度鼓胀的、塞满${slave.inflationType}的肚子上，让这团隆起的巨物获得它所需的空间。`);
							} else {
								r.push(`${slave.slaveName}的上衣搭在${his}那深不可测、极度肿胀、被${slave.inflationType}撑满的肚子上，让这鼓胀的庞然大物得到它所需的空间。`);
							}
							r.push(`${He}没有扣上${his}的裤子，因为${him}根本不可能够到它们。`);
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的宽松的毛衣远离${his}那难以理解的、极度膨胀的、充满植入物的腹部，但它们几乎无法掩盖其庞大的体积，因为其淫秽地膨胀在两者之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}难以想象的、极度肿胀的植入物填充的腹部给${his}正在挣扎的宽松的毛衣带来了更大的压力，它淫秽地在${his}的乳房之间膨胀。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}难以想象的、极度肿胀的植入物填充的腹部淫秽地分开${his}遮掩不严的乳房，为这个膨胀的肿块腾出它要求的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}那深不可测、极度肿胀、塞满植入物的肚腹上，给这团隆起的巨物留出它要求的空间。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}难以想象、极度膨胀、塞满植入物的肚子上，让这团隆起的庞然大物得到它所需的空间。`);
							}
							r.push(`${He}没有扣上${his}的裤子，因为${him}根本不可能够到它们。`);
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的宽松的毛衣远离${his}那难以理解的、极度膨胀的怀孕腹部，但它们几乎无法掩盖其庞大的体积，因为其淫荡地膨胀在两者之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}无法理解的、极度膨胀的怀孕腹部给${his}努力挣扎的宽松的毛衣带来了更大的负担，毛衣在${his}的乳房之间淫秽地扩张。${his}的族群所做的每一个动作都威胁着要让${his}的乳房移位。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}难以想象的、极度肿胀的怀孕腹部淫秽地分开${his}遮掩不严的乳房，为这个膨胀的肿块腾出它迫切需要的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}那深不可测、极度肿胀的孕肚上，给这团隆起的巨物留出迫切需要的空间。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}难以想象、极度膨胀的孕肚上，让这团隆起的庞然大物得到它迫切需要的空间。`);
							}
							r.push(`${He}的左边${his}裤子松开了，因为${his}的子宫占据了如此多的空间，以至于${he}再也没有希望把扣子系上，而且无论如何，即使布料轻轻触碰${his}的腹部，也会因为压力而感到几乎难以忍受。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的宽松的毛衣远离${his}那充满${slave.inflationType}的庞大腹部，但它们对隐藏其令人印象深刻的庞大身躯几乎无能为力，因为其淫秽地膨胀在两者之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的腹部给${his}挣扎的宽松的毛衣带来了更大的负担，它淫秽地膨胀在${his}的乳房之间。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的腹部淫荡地挤开${his}勉强遮盖的乳房，展现出它所要求的膨胀的块状物。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}巨石般塞满${slave.inflationType}的肚子上，让这鼓胀的庞然大物占据了它所需的空间。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}那塞满${slave.inflationType}的庞然巨肚上，让这隆起的巨物得到它所需的空间。`);
							}
							r.push(`${He}没有扣上${his}的裤子，因为${him}根本不可能够到它们。`);
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房让 ${his}宽松的的毛衣远离${his}单块的植入物填充的肚子，但它们几乎无法掩盖其庞大的质量，因为${his}的肚子 肆意 膨胀在它们之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}庞大的植入物填充的腹部给${his}挣扎着穿上的宽松的毛衣增加了更多负担，它在${his}的乳房之间淫秽地膨胀开来。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部淫荡地分开${his}覆盖不好的乳房，允许它所要求的隆起质量。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}装满植入物的硕大肚子上，让这团鼓胀的巨物得到它所需的空间。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}塞满植入物、庞然如山的肚子上，让这团隆起的巨物得到它所需的舒展空间。`);
							}
							r.push(`${He}没有扣上${his}的裤子，因为${him}根本不可能够到它们。`);
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName} 巨大的乳房让 ${his}的 宽松的 毛衣远离${his} 巨大的怀孕腹部，但它们几乎无法掩盖其庞大的体积，因为它们淫秽地膨胀在两者之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部给${his}努力挣扎的宽松的毛衣带来了更大的负担，毛衣在${his}的乳房之间淫秽地扩张。${his}的族群所做的每一个动作都威胁着要让${his}的乳房移位。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部粗俗地分开${his}那遮掩不严的乳房，为这个鼓胀的肿块腾出它迫切需要的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}硕大无比的孕肚上，让这团鼓胀的巨物得到它迫切寻求的空间。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}庞然如山的孕肚上，让这团隆起的巨物得到它迫切需要的舒展空间。`);
							}
							r.push(`${He}的左${his}裤子松开了，因为${his}的子宫无法承受这种压力，而且${his}的孩子也没有给${him}机会去尝试。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的宽松的毛衣远离${his}巨大的、充满${slave.inflationType}的腹部，但几乎无法掩盖其体积，因为它强行挤在它们之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的腹部给${his}正在挣扎的宽松的毛衣带来了更大的压力，它被迫在${his}的乳房之间挤出。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的腹部部分遮掩了${his}的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}无比巨大的、装满${slave.inflationType}的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的上衣覆在${his}塞满${slave.inflationType}的泰坦般巨腹上。`);
							}
							r.push(`${He}没有扣上${his}的裤子，因为${him}根本不可能把它们扣上。`);
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房让 ${his}宽松的的毛衣远离${his}泰坦尼克号的植入物填充的肚子，但它们几乎无法掩盖其尺寸，因为${his}的肚子强行挤在它们之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部给${his}挣扎的宽松的毛衣带来了更大的负担，它强行挤在${his}的乳房之间。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部遮住了${his}那覆盖不好的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}的装满植入物的巨型肚子上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}装满植入物的巨大肚子上。`);
							}
							r.push(`${He}没有扣上${his}的裤子，因为${him}根本不可能把它们扣上。`);
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的宽松的毛衣远离${his}巨大的怀孕腹部，但几乎无法掩盖其尺寸和形状，因为它强行挤在它们之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕肚子给${his}挣扎着的宽松的毛衣增加了更多压力，毛衣被迫挤在${his}的胸部之间。${his}的族群所做的每一个动作都威胁着要挤开${his}的乳房。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部部分遮住了${his}糟糕覆盖的胸部，让蠕动的肿块自由鼓起。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}无比巨大的孕肚上，让蠕动的一团自由鼓出。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}巨大的孕肚上，任由那团蠕动的隆起自由鼓出。`);
							}
							r.push(`${He}解开了${his}的裤子，因为${his}被塞满的子宫迫切需要多出来的空间。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的宽松的毛衣远离${his}巨大的、充满${slave.inflationType}的腹部，但它们几乎无法掩盖其体积，因为腹部强行挤在它们之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的腹部给${his}正在挣扎的宽松的毛衣带来了更大的压力，它被迫在${his}的乳房之间挤出。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的充满${slave.inflationType}的腹部部分遮住了${his}遮掩不好的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}庞大的、装满${slave.inflationType}的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的上衣搭在${his}被${slave.inflationType}塞得硕大无比的肚子上。`);
							}
							r.push(`${He}松开了${his}的裤子，给那惊人的球体腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房让 ${his}宽松的的毛衣远离${his}巨大的植入物填充的肚子，但它们几乎无法掩盖其尺寸，因为 ${his}的肚子强行挤在它们之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的填充假体腹部给 ${his}正在努力穿着的宽松的毛衣增加了更多负担，迫使它在${his} 的乳房之间挤出空间。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName} 的巨大植入物填充的腹部使 ${his} 覆盖不好的乳房分开。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}的装满植入物的庞大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}装满植入物的庞大肚子之上。`);
							}
							r.push(`${He}松开了${his}的裤子，给那惊人的球体腾出更多空间。`);
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName} 巨大的乳房让 ${his}的 宽松的 毛衣远离${his} 巨大的怀孕腹部，但它们几乎无法掩盖其体积，因为它们强行夹在两者之间。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部给${his}挣扎着穿上的宽松的毛衣增加了更多负担，迫使毛衣挤在${his}的乳房之间。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName} 超大的怀孕肚子遮住了 ${his} 覆盖不好的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}巨大的孕肚上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫覆在${his}硕大无比的孕肚上。`);
							}
							r.push(`${He} 解开了${his}的裤子，给${his}过于充盈的子宫更多空间。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的宽松的毛衣远离${his}巨大的${slave.inflationType}填充的腹部，但它们几乎无法掩盖其尺寸。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的腹部给${his}正在挣扎的宽松的毛衣带来了更大的压力，它被迫在${his}的乳房之间挤出。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的充满${slave.inflationType}的腹部部分遮住了${his}遮掩不好的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}硕大的、装满${slave.inflationType}的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的上衣盖在${his}塞满${slave.inflationType}的庞大肚子上。`);
							}
							r.push(`${He}松开了${his}的裤子，给那沉甸甸的圆球腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的宽松的毛衣远离${his}巨大的植入物填充的腹部，但几乎无法隐藏其尺寸。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部给${his}挣扎的宽松的毛衣带来了更大的负担，它强行挤在${his}的乳房之间。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName} 的巨大植入物填充的腹部使 ${his} 覆盖不好的乳房分开。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}的装满植入物的硕大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}装满植入物的硕大肚子之上。`);
							}
							r.push(`${He}松开了${his}的裤子，给那沉甸甸的圆球腾出更多空间。`);
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his}的 宽松的 毛衣远远地推离${his} 巨大的怀孕肚子，但对隐藏其大小几乎无能为力。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部给${his}挣扎着穿上的宽松的毛衣增加了更多负担，迫使毛衣挤在${his}的乳房之间。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}的巨大怀孕肚子遮盖了${his}遮掩不好的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}庞大隆起的孕肚上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫覆在${his}庞大沉重的孕肚上。`);
							}
							r.push(`${He} 解开了${his}的裤子，给沉甸甸的隆起更多空间。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的宽松的毛衣远离${his}巨大的、装满${slave.inflationType}的肚子，让坚硬的圆顶分开${his}的乳房。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的 ${slave.inflationType} 充满植入物的肚子挤压着 ${his} 巨大的乳房，并给 ${his}正在挣扎的宽松的毛衣增加了更多的负担。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的${slave.inflationType}填充的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}巨大的、装满${slave.inflationType}的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的上衣搭在${his}被${slave.inflationType}塞得巨大的肚子上。`);
							}
							r.push(`${He}松开了${his}的裤子，给那被撑得紧绷的圆顶腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName} 巨大的乳房让 ${his}的 宽松的 毛衣远离${his} 巨大的填充假体腹部，使坚实的圆顶分开 ${his} 的乳房。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的植入物填充的腹部将 ${his} 的巨大乳房分开，并给 ${his}正在挣扎的宽松的毛衣带来更大的压力。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的植入物填充的肚子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}的装满植入物的巨大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}装满植入物的巨型肚子之上。`);
							}
							r.push(`${He}松开了${his}的裤子，给那被撑得紧绷的圆顶腾出更多空间。`);
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的宽松的毛衣远离${his}巨大的怀孕腹部，使坚硬的腹部分开${his}的乳房。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部挤开${his}巨大的乳房，给${his}正在挣扎的宽松的毛衣增加了更多负担。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}巨大的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}巨大的孕肚上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫覆在${his}巨大的孕肚上。`);
							}
							r.push(`${He}松开了${his}的裤子，给那紧绷的圆顶腾出更多空间。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的宽松的毛衣远离${his}巨大的${slave.inflationType}充满的腹部，让圆润的穹顶分开${his}的乳房。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的 ${slave.inflationType} 充满植入物的肚子挤压着 ${his} 巨大的乳房，并给 ${his}正在挣扎的宽松的毛衣增加了更多的负担。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的${slave.inflationType}填充的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}巨大的、装满${slave.inflationType}的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的上衣搭在${his}被${slave.inflationType}塞得巨大的肚子上。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的宽松的毛衣远离${his}巨大的植入物填充的腹部，让圆润的穹顶在${his}的乳房之间分开。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的植入物填充的腹部将 ${his} 的巨大乳房分开，并给 ${his}正在挣扎的宽松的毛衣带来更大的压力。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的植入物填充的肚子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}的装满植入物的巨大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫搭在${his}装满植入物的巨型肚子之上。`);
							}
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的宽松的毛衣远离${his}巨大的怀孕腹部，使坚硬的腹部分开${his}的乳房。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部挤开${his}巨大的乳房，给${his}正在挣扎的宽松的毛衣增加了更多负担。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}巨大的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣搭在${his}巨大的孕肚上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫覆在${his}巨大的孕肚上。`);
							}
							r.push(`${He} 解开了${his}的裤子，给紧实的隆起更多空间。`);
						}
					} else if (slave.belly >= 45000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使得${his}的宽松的毛衣无法遮住${his}巨大的、充满${slave.inflationType}的腹部，尽管它们本身做得很好，能够很好地隐藏它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的${slave.inflationType}充满的腹部几乎被${his}巨大的胸部和宽松的毛衣遮住。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的${slave.inflationType}填充的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣再也包不住${his}被${slave.inflationType}填满的孕肚，只能搭在肚子上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫再也容不下${his}装满${slave.inflationType}的孕肚，只能搭在上面。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房让${his}的宽松的毛衣无法遮住${his}巨大的植入物填充的腹部，尽管它们本身做得很好。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部和宽松的毛衣遮住。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的植入物填充的肚子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣再也包不住${his}塞满植入物的孕肚，只能搭在肚子上方。`);
							} else {
								r.push(`${slave.slaveName}的上衣再也包不住${his}装满假体的孕肚，只能搭在肚子上。`);
							}
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的巨大怀孕肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}巨大的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣再也包不住${his}巨大的孕肚，只能搭在肚子上。`);
							} else {
								r.push(`${slave.slaveName}的衬衫再也包不住${his}的巨大孕肚，只能搭在肚子上方。`);
							}
						}
					} else if (slave.weight > 190) {
						if (slave.boobs > 24000) {
							r.push(`${slave.slaveName}巨大的乳房让${his}的宽松的毛衣无法遮住${his}巨大的肥胖腹部；即使如此，它们自己也几乎无法遮住。`);
						} else if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 极其肥胖的肚子让${his}本就吃力的超大号毛衣更加紧绷。`);
						} else if (slave.boobs > 8000) {
							r.push(`${slave.slaveName}的 宽松的 乳房与${his}的极大胖肚子一起垂挂着。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的毛衣紧紧绷在${his}极度肥胖的肚子上半部。下半部则任其自由晃动。`);
						} else {
							r.push(`${slave.slaveName}的衬衫被绷得紧紧的，只够遮住${his}极其肥硕的肚子上部；其余部分则任由它自由晃动。`);
						}
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的巨大怀孕肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}巨大的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}巨大的孕肚绷得紧紧的；下摆勉强只够到${his}凸出的肚脐。`);
							} else {
								r.push(`${slave.slaveName}的上衣被${his}巨大的孕肚绷得紧紧的，下摆几乎够不到${his}凸出的肚脐。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使得${his}的宽松的毛衣无法遮住${his}巨大的、充满${slave.inflationType}的腹部，尽管它们本身做得很好，能够很好地隐藏它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的${slave.inflationType}充满的腹部几乎被${his}巨大的胸部和宽松的毛衣遮住。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的${slave.inflationType}填充的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}装满${slave.inflationType}的巨大肚子撑得紧绷；几乎遮不到${his}凸出的肚脐。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}那塞满${slave.inflationType}的巨大肚子撑得紧绷；下摆勉强够到${his}凸出的肚脐。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房让${his}的宽松的毛衣无法遮住${his}巨大的植入物填充的腹部，尽管它们本身做得很好。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部和宽松的毛衣遮住。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的植入物填充的肚子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}装满植入物的巨大肚子绷得紧紧的；它勉强才够到${his}外凸的肚脐。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}塞满植入物的巨大肚子绷紧，几乎够不到${his}凸出的肚脐。`);
							}
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的巨大怀孕肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}巨大的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}巨大的孕肚绷得紧紧的；下摆勉强只够到${his}凸出的肚脐。`);
							} else {
								r.push(`${slave.slaveName}的上衣被${his}巨大的孕肚绷得紧紧的，下摆几乎够不到${his}凸出的肚脐。`);
							}
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的大怀孕肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的大怀孕肚子被${his}巨大的胸部和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}巨大的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}硕大的孕肚撑得紧绷，肚子的下缘从毛衣底下露出一点。${His}凸出的肚脐在面料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName} 的衬衫被 ${his} 大大的孕肚撑得紧绷，肚子下缘从衣服底下露了出来。${His} 凸出的肚脐在 ${his} 衬衫上顶出一个小帐篷。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的巨大肿胀肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的隆起肚子被${his}巨大的胸部和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}极度肿胀的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}极度肿胀的腹部撑得紧绷，肚子的下缘从毛衣底下露出一点。${His}凸出的肚脐在面料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName} 的衬衫被 ${his} 极度肿胀的肚子撑得紧绷，肚子下缘从衣服底下露了出来。${His} 凸出的肚脐在 ${his} 衬衫上顶出一个小帐篷。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的宽松的毛衣无法遮住${his}巨大的植入物填充的腹部，尽管它们很好地隐藏了它自己。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大乳房植入物腹部被 ${his}巨大的乳房和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}巨大的植入物填充的肚子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}塞满植入物的饱满腹部撑得紧绷，腹部下缘从毛衣底下露出来。${His}凸出的肚脐在布料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}塞满植入物的大肚子绷得紧紧的，肚子的下缘从衣摆下露了出来。${His}凸出的肚脐在${his}衣服上顶起一个小帐篷。`);
							}
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的大怀孕肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的大怀孕肚子被${his}巨大的胸部和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}巨大的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}硕大的孕肚撑得紧绷，肚子的下缘从毛衣底下露出一点。${His}凸出的肚脐在面料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName} 的衬衫被 ${his} 大大的孕肚撑得紧绷，肚子下缘从衣服底下露了出来。${His} 凸出的肚脐在 ${his} 衬衫上顶出一个小帐篷。`);
							}
						}
					} else if (slave.weight > 160) {
						if (slave.boobs > 24000) {
							r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的巨大肥胖肚子，尽管它们本身很好地隐藏了它。`);
						} else if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}巨大的肥胖腹部几乎被${his}巨大的乳房和过大的毛衣遮住了。`);
						} else if (slave.boobs > 8000) {
							r.push(`${slave.slaveName}的 宽松的 乳房与${his}的巨大胖肚子一起垂挂着。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的毛衣紧紧绷在${his}极其肥胖的肚腹上，肚腹下缘从毛衣底下垂露出来。`);
						} else {
							r.push(`${slave.slaveName}的衬衫紧裹在${his}极其肥胖的肚子上半部；其余部分则自由晃动。`);
						}
					} else if (slave.weight > 130) {
						if (slave.boobs > 24000) {
							r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的大肚子，尽管它们本身很好地隐藏了它。`);
						} else if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}的肥胖腹部被${his}巨大的胸部和过大的毛衣所遮盖。`);
						} else if (slave.boobs > 8000) {
							r.push(`${slave.slaveName}的 宽松的 乳房与${his}的大胖肚子一起垂挂着。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的毛衣紧紧绷在${his}硕大肥胖的肚子上，肚子下缘从毛衣底下垂出来，自由晃动。`);
						} else {
							r.push(`${slave.slaveName}的衬衫紧紧包住${his}肥胖大肚子的大部分；其余部分则得以自由晃动。`);
						}
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的 宽松的 毛衣无法覆盖${his}怀孕的腹部，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}怀孕的腹部被${his}巨大的胸部和过大的毛衣所遮盖。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的毛衣远离了${his}怀孕的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}的孕肚撑得紧绷。${His}凸出的肚脐在布料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}孕肚绷得紧紧的。${His}凸出的肚脐在${his}衬衫上顶出一个小帐篷。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的宽松的毛衣无法遮住${his}摇晃的、充满${slave.inflationType}的腹部，尽管它们本身做得很好，隐藏了这一点。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}摇晃的${slave.inflationType}填充的腹部被${his}巨大的胸部和宽松的毛衣遮住。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}摇晃的${slave.inflationType}填充的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}那晃动的、塞满${slave.inflationType}的腹部绷得紧紧的。${His}凸出的肚脐在布料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}摇晃的${slave.inflationType}充满的腹部拉紧了。${His}突出的肚脐在${his}的衬衫上形成一个小帐篷。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的植入物填充的肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}植入物填充的肚子被${his}巨大的胸部和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}植入物填充的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}塞满植入物的肚腹撑得紧绷。${His}凸出的肚脐在布料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName}的上衣被${his}被植入物撑满的肚子拉得紧绷。${His}凸出的肚脐在${his}衬衫上顶出一个小帐篷。`);
							}
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的 宽松的 毛衣无法覆盖${his}怀孕的腹部，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}怀孕的腹部被${his}巨大的胸部和过大的毛衣所遮盖。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的毛衣远离了${his}怀孕的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}的孕肚撑得紧绷。${His}凸出的肚脐在布料上顶出一个小帐篷。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}孕肚绷得紧紧的。${His}凸出的肚脐在${his}衬衫上顶出一个小帐篷。`);
							}
						}
					} else if (slave.weight > 95) {
						if (slave.boobs > 24000) {
							r.push(`${slave.slaveName}的巨大乳房使${his}的 宽松的 毛衣无法覆盖${his}肥胖的腹部，尽管它们本身很好地隐藏了它。`);
						} else if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}的肥胖腹部被${his}巨大的胸部和过大的毛衣所遮盖。`);
						} else if (slave.boobs > 8000) {
							r.push(`${slave.slaveName}的 宽松的 乳房和 ${his}的肥胖肚子自由下垂。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的毛衣紧紧绷在${his}肥胖的肚子上，肚子下缘从毛衣下方露出。`);
						} else {
							r.push(`${slave.slaveName}的衬衫紧紧绷在${his}肥胖的肚子上，肚子的下缘从衬衫底下露了出来。`);
						}
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的小怀孕肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的小怀孕肚子被${his}巨大的胸部和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}小的怀孕腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}的小孕肚顶起。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}微微隆起的孕肚撑得鼓起。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的宽松的毛衣无法遮住${his}的${slave.inflationType}肿胀的腹部，尽管它们很好地隐藏了它自己。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的 ${slave.inflationType} 肿胀的腹部被 ${his}巨大的乳房和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}过于丰满的乳房让${his}的毛衣远离了${his}${slave.inflationType}肿胀的肚子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}的因${slave.inflationType}而肿胀的肚子撑得鼓起。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}因${slave.inflationType}而肿胀的肚子撑起。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}巨大的乳房阻止了${his}的 宽松的 毛衣覆盖${his}的植入物圆润的肚子，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}植入物使肚子变得圆润，被${his}巨大的胸部和过大的毛衣遮住了。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣远离${his}植入物隆起的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}植入物撑圆的肚子顶起。`);
							} else {
								r.push(`${slave.slaveName}的衬衫被${his}因植入物而浑圆的腹部撑得鼓起。`);
							}
						} else {
							if (slave.boobs > 24000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的 宽松的 毛衣无法覆盖${his}逐渐隆起的腹部，尽管它们本身很好地隐藏了它。`);
							} else if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}逐渐隆起的腹部被${his}巨大的胸部和过大的毛衣所遮盖。`);
							} else if (slave.boobs > 8000) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的毛衣远离了${his}正在增长的腹部。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的毛衣被${his}日渐隆起的肚子撑得鼓起。`);
							} else {
								r.push(`${slave.slaveName} 的衬衫因${his}日渐隆起的肚子而鼓起。`);
							}
						}
					} else if (slave.weight > 30) {
						if (slave.boobs > 24000) {
							r.push(`${slave.slaveName}的巨大乳房使${his}的 宽松的 毛衣无法覆盖${his}圆润的腹部，尽管它们本身很好地隐藏了它。`);
						} else if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}的丰满腹部被${his}巨大的乳房和宽松的毛衣所遮盖。`);
						} else if (slave.boobs > 8000) {
							r.push(`${slave.slaveName}巨大的乳房让${his}的毛衣远离了${his}丰满的腹部。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的毛衣被${his}圆鼓鼓的肚子撑得鼓起。`);
						} else {
							r.push(`${slave.slaveName} 的衬衫被${his}胖乎乎的肚子撑得鼓起。`);
						}
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的裤子系在${his}微微隆起的小腹下方。`);
					} else if (slave.muscles > 30) {
						if (slave.boobs > 24000) {
							r.push(`${slave.slaveName}的巨大乳房使${his}的 宽松的 毛衣无法覆盖${his}肌肉发达的腹肌，尽管它们本身不幸地暴露了它们。`);
						} else if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}紧实的腹部被${his}巨大的胸部和过大的毛衣所遮盖。`);
						} else if (slave.boobs > 8000) {
							r.push(`${slave.slaveName}巨大的胸部让${his}的毛衣忙于展示${his}紧实的腹部。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的毛衣完全遮住了${his}分明的腹肌。`);
						} else {
							r.push(`${slave.slaveName}线条分明的腹肌透过${his}衬衫几乎隐约可见。`);
						}
					}
					break;
				case "chains":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}无法想象的、极度肿胀的、${slave.inflationType}充满的腹部被紧紧的锁链缠绕着。尽管锁链被拉得非常紧，但它们完全无法陷入${his}腹部坚硬的球体中，只是在上面滑动，并随着${his}的每一次动作刺激${his}的肌肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那深不可测、过度膨胀、填满植入物的肚子被紧紧的铁链缠绕着。尽管链条被拉得再紧，它们也完全无法陷进${his}结实的球状腹部，只是在上面滑动，并随着${his}的每一次动作搅动着${his}的皮肉。`);
						} else {
							r.push(`${slave.slaveName}那难以想象的、极度膨胀的孕肚被紧紧的铁链缠绕着。它鼓胀得如此厉害，以至于整个胎儿的轮廓都能看见，紧贴在铁链两侧，有时甚至与铁链重叠，皮肉相互摩擦；${him}体内的每一次动静都令人痛苦难忍。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 那巨大如石、填满 ${slave.inflationType} 的肚子被紧紧缠绕的锁链捆住。锁链几乎无法陷入那坚实的圆腹，只会让 ${his} 的肉体更加躁动。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大无比、塞满植入物的肚子被紧实的锁链缠绕。锁链几乎陷不进这紧实的球体，只会把${his}的肉搅得更受刺激。`);
						} else {
							r.push(`${slave.slaveName}那怀孕的庞然巨物般肚子被紧锁的锁链缠绕着。锁链穿行在${his}未出生孩子的身形之间，肚子痛苦地鼓胀着；${him}体内的每一次胎动都极其痛苦。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨大的、塞满${slave.inflationType}的肚子被紧束的锁链缠绕着。锁链几乎无法陷入这过度充盈的圆球，只能让它痛苦地微微鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子被紧锁的链条缠绕。肚子痛苦地几乎鼓不出来，因为链条勉强陷入这个过度充盈的球体。`);
						} else {
							r.push(`${slave.slaveName}那庞大的孕肚被紧勒的锁链缠绕。锁链在${his}未出生的孩子之间穿行，腹部痛苦地鼓起；${him}体内的每一次动弹都痛不欲生。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨型肚子被紧勒的锁链缠绕。锁链尽可能深地勒进紧绷的皮肉，使肚子痛苦地鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨大肚子被紧链缠绕。链条尽可能深地勒进绷紧的皮肉，使肚子痛苦地鼓胀。`);
						} else {
							r.push(`${slave.slaveName}那怀孕的庞大肚子被紧锁的锁链缠绕着。锁链穿行在${his}未出生孩子的身形之间，肚子痛苦地鼓胀着；${him}体内的每一次胎动都极其痛苦。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那装满${slave.inflationType}的巨大腹部被紧绷的锁链缠绕着。锁链深深勒进绷紧的皮肉，使腹部痛苦地鼓胀着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨大腹部被紧紧的铁链缠绕。铁链深陷进绷紧的皮肉，使其痛苦地鼓胀着。`);
						} else {
							r.push(`${slave.slaveName}那怀孕的庞大肚子被紧锁的锁链缠绕着。锁链深深勒进绷紧的皮肉，肚子痛苦地鼓胀着，而${him}体内的每一次胎动都会带来更多折磨。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}灌满的巨大肚子缠着紧勒的锁链。锁链深陷紧绷的皮肉，肚子痛苦地向外鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子被紧缠的锁链缠绕。锁链深深勒进绷紧的皮肉，使肚子痛苦地鼓胀着。`);
						} else {
							r.push(`${slave.slaveName}那怀孕的巨大肚子被紧锁的锁链缠绕着。锁链深深勒进绷紧的皮肉，肚子痛苦地鼓胀着，而${him}体内的每一次胎动都会带来更多折磨。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}灌满的巨大肚子缠着紧勒的锁链。锁链深陷紧绷的皮肉，肚子愤怒地向外鼓胀。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子被紧缠的锁链缠绕。锁链深深勒进绷紧的皮肉，使肚子愤怒地鼓胀着。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被紧束的锁链缠绕着。锁链深深勒进紧绷的皮肉，使肚子痛苦地鼓起。`);
						}
					} else if (slave.belly >= 60000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、装满${slave.inflationType}的肚子被痛苦地紧捆着锁链。锁链深深勒进${his}疼痛的皮肤，肚子愤懑地鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子被勒得剧痛般紧的锁链缠住。锁链深深陷入${his}疼痛的皮肤，使肚子愤懑地鼓胀出来。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被勒得极紧的锁链缠绕。锁链深深勒进${his}疼痛的皮肤，使肚子胀得发怒，并令${him}痛苦不堪。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的锁链几乎埋没在${his}极其肥胖的肚子里。唯一能看出它们存在的迹象，是锁链周围形成的深深肉沟。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚被铁链紧紧缠绕。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨大的、填满${slave.inflationType}的肚子被链条紧紧缠住，使它愤怒地鼓起，也让${him}不适地扭动。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的、装满植入物的肚子被锁链紧紧缠住，挤得它愤懑地鼓起，也让${him}不适地扭动。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被锁链紧紧缠绕，使它愤怒地鼓胀起来，也让${him}不适地扭动着身体。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}大大的孕肚被锁链紧紧缠绕着。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子被锁链紧紧缠绕，使其愤怒地鼓胀。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而硕大的肚子被链条紧紧缠绕，鼓得狰狞。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚被链条紧紧缠绕，勒得鼓鼓囊囊地凸起。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的锁链深深勒进${his}极其肥胖的肚子里。从正面几乎看不见；${his}两侧的赘肉完全将它们包裹住了。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的链条深深陷入${his}肥大的肚子；大部分末端都被${his}的赘肉吞没了。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚被锁链紧紧缠绕。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那装满${slave.inflationType}、晃来晃去的肚子被锁链紧紧缠住，使其愤愤地鼓胀出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}充满植入物的肚子被锁链紧紧缠绕，使其愤怒地鼓胀。`);
						} else {
							r.push(`${slave.slaveName} 的孕肚被锁链紧紧缠绕，使其愤怒地鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的链条深深陷入${his}肥胖的肚子，有几条甚至消失在${his}肉褶下。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的小孕肚被锁链紧紧缠绕。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而胀起的肚子被锁链紧紧缠住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓的肚子被铁链紧紧缠绕。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的腹部被锁链紧紧缠绕着。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的锁链陷入${his}圆胖的肚子，使${his}腰侧出现明显的褶皱。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的紧身链条使${his}下腹部的小隆起显得格外明显。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的紧身锁链凸显出${his}分明的腹肌。`);
					}
					break;
				case "Western clothing":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那难以理解的、极度肿胀的、充满${slave.inflationType}的腹部，因此${he}将下部的纽扣解开，让${his}的腹部有空间从${his}的身体中突出。${He}已经变得如此宽大，剩下的纽扣再也无法扣在一起，${he}现在不得不通过用一大块布料缠绕${his}的服装并覆盖在${his}的腹部和逐渐变形的肋骨之间来固定这套服装。此外，${he}还解开了${his}的裤子，为${his}那过度膨胀的中部腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那难以理解的、极度肿胀的、充满植入物的腹部，因此${he}将下部的纽扣解开，让${his}的腹部有空间从${his}的身体中突出。${He}已经变得如此宽大，剩下的纽扣再也无法扣在一起，${he}现在不得不通过用一大块布料缠绕${his}的服装并覆盖在${his}的腹部和逐渐变形的肋骨之间来固定这套服装。此外，${he}还解开了${his}的裤子，为${his}那过度膨胀的中部腾出更多空间。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那难以理解的、极度肿胀的怀孕腹部，因此${he}将下部的纽扣解开，让${his}的腹部有空间从${his}的身体中突出。${He}已经变得如此宽大，剩下的纽扣再也无法扣在一起，${he}现在不得不通过用一大块布料缠绕${his}的服装并覆盖在${his}的腹部和逐渐变形的肋骨之间来固定这套服装。此外，${he}还解开了${his}的裤子，为${his}那过度膨胀的子宫腾出更多空间。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那充满${slave.inflationType}的庞大腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体中突出。${He}已经变得如此宽大，剩下的纽扣几乎要绷开。此外，${he}的左${his}裤带松开了，为${his}那臃肿的中部腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那充满植入物的庞大腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体中突出。${He}已经变得如此宽大，剩下的纽扣几乎要绷开。此外，${he}的左${his}裤带松开了，为${his}那臃肿的中部腾出更多空间。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那怀孕的庞大腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体中突出。${He}已经变得如此宽大，剩下的纽扣几乎要绷开。此外，${he}的左${his}裤带松开了，为${his}那臃肿的子宫腾出更多空间。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大且充满${slave.inflationType}的腹部，因此${he}将底部的纽扣解开，让${his}的腹部大大突出于${his}的身体之外。剩下的纽扣努力地试图控制${his}不断增大的腰围。此外，${he}的左${his}裤腿也解开，为${his}臃肿的中部腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大且充满植入物的腹部，因此${he}将底部的纽扣解开，让${his}的腹部大大突出于${his}的身体之外。剩下的纽扣努力地试图控制${his}不断增大的腰围。此外，${he}的左${his}裤腿也解开，为${his}臃肿的中部腾出更多空间。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大且怀孕的腹部，因此${he}将底部的纽扣解开，让${his}的腹部大大突出于${his}的身体之外。剩下的纽扣努力地试图控制${his}不断增大的腰围。此外，${he}的左${his}裤腿也解开，为${his}臃肿的子宫腾出更多空间。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大且充满${slave.inflationType}的腹部，因此${he}将底部的纽扣解开，让${his}的腹部从${his}的身体中突出。剩下的纽扣努力地试图控制${his}日益膨胀的腰围。此外，${he}的左${his}裤腿也解开，为${his}充满的腹部腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大且充满植入物的腹部，因此${he}将底部的纽扣解开，让${his}的腹部从${his}的身体中突出。剩下的纽扣努力地试图控制${his}日益膨胀的腰围。此外，${he}的左${his}裤腿也解开，为${his}充满的腹部腾出更多空间。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大且怀孕的腹部，因此${he}将底部的纽扣解开，让${his}的腹部从${his}的身体中突出。剩下的纽扣努力地试图控制${his}日益膨胀的腰围。此外，${he}的左${his}裤腿也解开，为${his}充满的子宫腾出更多空间。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那因${slave.inflationType}充满而鼓胀的腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体上大幅突出。剩下的纽扣努力地试图控制${his}不断增大的腰围。此外，${he}的左${his}裤腿也解开，为${his}那过度膨胀的中部腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那因植入物充满而鼓胀的腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体上大幅突出。剩下的纽扣努力地试图控制${his}不断增大的腰围。此外，${he}的左${his}裤腿也解开，为${his}那过度膨胀的中部腾出更多空间。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}那因怀孕而鼓胀的腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体上大幅突出。剩下的纽扣努力地试图控制${his}不断增大的腰围。此外，${he}的左${his}裤腿也解开，为${his}那过度膨胀的子宫腾出更多空间。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大装满${slave.inflationType}的腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体中突出。此外，${he}的左${his}裤腿未系紧，以给${his}过度膨胀的中部更多空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大植入物填充的腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体中突出。此外，${he}的左${his}裤腿未系紧，以给${his}过度膨胀的中部更多空间。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大怀孕的腹部，因此${he}将下部的纽扣解开，让${his}的腹部从${his}的身体中突出。此外，${he}的左${his}裤腿未系紧，以给${his}过度膨胀的子宫更多空间。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大装满${slave.inflationType}的腹部，因此${he}将下部的纽扣解开，让${his}的腹部露在外面。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法在${his}填满植入物的巨大肚子上合拢，所以${he}敞开了下面的扣子，让${his}肚子露在外面。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大的怀孕腹部，因此${he}将下部的纽扣解开，让${his}的腹部露在外面。此外，${he}的左${his}裤腿未系紧，以给${his}充满的子宫更多空间。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的法兰绒衬衫无法在${his}极其肥胖的肚子上扣合，因此${he}让底部纽扣敞开着，任其自由垂挂、晃动。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的法兰绒衬衫扣不上${his}巨大的孕肚，所以${he}敞着下面的扣子，任由${his}的肚子垂在外面。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法扣上${his}巨大装满${slave.inflationType}的腹部，因此${he}将下部的纽扣解开，让${his}的腹部露在外面。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法在${his}填满植入物的庞大肚子上合拢，所以${he}敞开了下面的扣子，让${his}肚子露在外面。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫扣不上${his}巨大的孕肚，所以${he}敞着下面的扣子，任由${his}的肚子垂在外面。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的法兰绒衬衫扣不上${his}隆起的大孕肚，所以${he}敞着下面的扣子，任由${his}的肚子垂在外面。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫扣不上${his}胀得巨大的肚子，所以${he}敞着下面的扣子，任由${his}的肚子垂在外面。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫无法在${his}填满植入物的肥大肚子上合拢，所以${he}敞开了下面的扣子，让${his}肚子露在外面。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫扣不上${his}隆起的大孕肚，所以${he}敞着下面的扣子，任由${his}的肚子垂在外面。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的法兰绒衬衫扣不上${his}巨大的肥肚，所以${he}敞着下面的扣子，任它自由晃动。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的法兰绒衬衫扣不上${his}肥大的肚子，所以${he}敞着下面的扣子，任其自由垂落。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的法兰绒衬衫纽扣在${his}的孕肚上绷得紧紧的。一小片${his}下腹从绷紧的布料下露出来，这件不堪重负的衣服常常败下阵来，向上缩起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}法兰绒衬衫的纽扣在${his}颤动的、灌满${slave.inflationType}的肚子上绷得紧紧的。这件苦苦支撑的衣服经常败下阵来，往上滑起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的法兰绒衬衫纽扣被 ${his} 塞满植入物的肚子绷得紧紧的。一块 ${his} 下腹从紧绷的布料下露出来，这件不堪重负的衣服还经常向上滑脱、败下阵来。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫纽扣在${his}的孕肚上绷得紧紧的。一小片${his}下腹从绷紧的布料下露出来，这件不堪重负的衣服常常败下阵来，向上缩起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的法兰绒衬衫因${his}肥胖的腹部而紧绷，${his}的纽扣之间鼓起脂肪，${his}的下腹部也从${his}的衬衫下垂出来。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的法兰绒衬衫被${his}微隆的孕肚撑得鼓起来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的法兰绒衬衫被${his}${slave.inflationType}胀大的肚子撑得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的法兰绒衬衫被${his}因植入物而圆隆的肚子撑得鼓起来。`);
						} else {
							r.push(`${slave.slaveName}的法兰绒衬衫被${his}日渐隆起的肚子撑得鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的法兰绒衬衫被${his}圆胖的肚子撑得鼓起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的皮裤系在${his}微微隆起的小腹下方。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}线条分明的腹肌偶尔从${his}法兰绒衬衫下露出来。`);
					}
					break;
				case "body oil":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那深不可测、过度膨胀、塞满${slave.inflationType}的腹部覆着一层特殊油脂的光泽，用来防止妊娠纹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那深不可测、过度膨胀、装满植入物的肚子上覆着一层特殊油脂的光泽，用来预防妊娠纹。`);
						} else {
							r.push(`${slave.slaveName}那深不可测、过度肿胀的孕肚上泛着一层特殊油脂的光泽，这种油是为了防止妊娠纹。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨石般装满${slave.inflationType}的肚子覆着一层特殊油光，用于防止妊娠纹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大无朋的植入物撑大的肚子表面覆着一层用于防止妊娠纹的特殊油脂，泛着光泽。`);
						} else {
							r.push(`${slave.slaveName}硕大无比的孕肚上覆着一层泛着光泽的特殊油脂，用来防止妊娠纹。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那填满${slave.inflationType}的庞大肚腹上泛着一层特制油脂的光泽，用来防止妊娠纹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨型肚子上覆着一层专为防止妊娠纹而涂的特殊油。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚上涂着一层闪闪发光、用于防止妊娠纹的特殊油。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的硕大肚子表面覆着一层特殊油脂的光泽，用来防止妊娠纹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的庞大肚子覆盖着一层旨在防止妊娠纹的特殊油脂光泽。`);
						} else {
							r.push(`${slave.slaveName}庞大的孕肚上覆着一层用于防止妊娠纹的特殊油光。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的庞大腹部上覆着一层防止妊娠纹的特制油光。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的植入物撑大的肚子表面覆着一层用于防止妊娠纹的特殊油脂，泛着光泽。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚上泛着一层专为防止妊娠纹而涂抹的特殊油光。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子表面覆着一层特殊油脂的光泽，用来防止妊娠纹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子上覆盖着一层旨在防止妊娠纹的特殊油脂光泽。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚上覆着一层用于防止妊娠纹的特殊油光。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}巨大肥胖的肚子上覆着一层泛着光泽的特殊油脂，用来防止妊娠纹。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚上泛着一层油光。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大腹部上覆着一层防止妊娠纹的特制油光。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}填满植入物的巨大肚子上覆盖着一层防止妊娠纹的特殊油脂，泛着光泽。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚泛着一层特殊油脂的光泽，这种油用于预防妊娠纹。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}怀孕的大肚子覆着一层油光。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度鼓胀的腹部上泛着一层油光。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的大肚子上涂着一层用于防止妊娠纹的特殊油脂，泛着光泽。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚上覆着一层专为防止妊娠纹而涂的特殊油膏，泛着光泽。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子上泛着一层用于预防妊娠纹的特殊油脂光泽。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子上覆着一层专为防止妊娠纹而涂的特殊油膏，泛着光泽。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚上覆着一层油光。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}撑得颤动的肚子泛着一层油光。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的肚子泛着一层专为防止妊娠纹而涂抹的特殊油光。`);
						} else {
							r.push(`${slave.slaveName}的孕肚上泛着一层专为防止妊娠纹而涂抹的特殊油光。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子泛着一层油光。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微隆的孕肚上泛着一层油光。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}撑得鼓胀的肚子上泛着一层油光。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓鼓的腹部上泛着一层油光。`);
						} else {
							r.push(`${slave.slaveName}越来越大的肚子泛着一层油光。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子覆着一层油光。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`光线从${slave.slaveName}下腹油光上的反射，清晰地凸显出其隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}线条分明的腹肌上覆着一层迷人的油光。`);
					}
					break;
				case "a toga":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的托加袍露出${his}的腰腹，好让${his}那深不可测、极度肿胀、填满${slave.inflationType}的肚腹得到它要求的空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍裸露出${his}腰腹，让${his}深不可测、极度膨胀且塞满植入物的肚子占据它所需的空间。`);
						} else {
							r.push(`${slave.slaveName}的托加长袍露出${his}的腹部，让${his}深不可测、过度膨胀的孕肚得到它迫切需要的空间。${His}的胎儿很享受这种自由。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的托加袍露出${his}腹部，给${his}塞满${slave.inflationType}的巨大肚子腾出它所需的空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的托加袍露出 ${his} 的腰腹，让 ${his} 那塞满植入物的庞然巨腹得到它所需的空间。`);
						} else {
							r.push(`${slave.slaveName}的长袍露出${his}的腹部，好让${his}那庞大的孕肚得到迫切需要的空间。${His}的孩子们很欣赏这种自由。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的托加袍露出 ${his} 的腰腹，让 ${his} 那被 ${slave.inflationType} 撑得巨大的肚子沉甸甸地下垂。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍露出${his}的腰腹，让${his}那塞满植入物的巨大肚子沉甸甸地垂下。`);
						} else {
							r.push(`${slave.slaveName}的托加袍敞开${his}的腰腹，为${his}庞大的孕肚留出空间。${His}的孩子们很喜欢这片空地，开心地扭动着。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的托加袍露出 ${his} 的腰腹，让 ${his} 那被 ${slave.inflationType} 撑得巨大的肚子沉甸甸地下垂。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍露出${his}的腰腹，让${his}那塞满植入物的巨大肚子沉甸甸地垂下。`);
						} else {
							r.push(`${slave.slaveName}的托加袍露出${his}腹部，给${his}硕大的孕肚腾出空间。${His}的孩子们很喜欢这片空间。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的托加袍露出 ${his} 的腰腹，让 ${his} 那塞满 ${slave.inflationType} 的巨大肚子自由鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍露出${his}的腰腹，让${his}那塞满植入物的硕大肚子自由鼓出。`);
						} else {
							r.push(`${slave.slaveName}的长袍露出${his}的腹部，好为${his}巨大的孕肚留出空间。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的托加长袍露出${his}的腹部，让${his}巨大的、充满${slave.inflationType}的腹部从${his}的身体上突出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍裸露出${his}腰腹，让${his}塞满植入物的巨型肚子远远凸出${his}身体。`);
						} else {
							r.push(`${slave.slaveName}的托加袍露出${his}腹部，好让${his}巨大的孕肚远远挺出${his}身体。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的托加袍紧绷在${his}巨大的、装满${slave.inflationType}的肚子周围。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍被${his}的装满植入物的巨大肚子撑得紧绷。`);
						} else {
							r.push(`${slave.slaveName}的托加袍被${his}巨大的孕肚撑得紧绷。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的托加长袍露出${his}腰腹，让${his}那颗硕大肥胖的肚子自由垂着。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的托加袍紧紧裹住${his}庞大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的托加袍紧紧贴住${his}硕大的、装满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍紧紧裹住${his}因植入物而鼓胀的巨大腹部。`);
						} else {
							r.push(`${slave.slaveName}的托加袍紧紧裹住${his}庞大的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的托加袍因${his}的大孕肚而大幅鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的托加袍因${his}的极度肿胀的肚子而大幅鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的托加袍被${his}大而装满植入物的肚子撑得大幅鼓起。`);
						} else {
							r.push(`${slave.slaveName}的托加袍因${his}的大孕肚而大幅鼓起。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的长袍被${his}极其肥胖的肚子撑到了极限。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的托加袍因${his}的肥大肚子而大幅鼓起。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚使${his}托加袍的前襟显得圆鼓。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 颤抖着的、装满${slave.inflationType}的肚子将${his}的托加长袍前襟撑得圆鼓鼓的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的腹部把${his}托加长袍的前襟撑得圆鼓鼓的。`);
						} else {
							r.push(`${slave.slaveName}的孕肚使${his}托加袍的前襟显得圆鼓。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的托加袍被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的小孕肚微微撑起${his}托加袍。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 因 ${slave.inflationType} 而肿胀的肚子微微顶起 ${his} 托加袍。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物隆起的腹部让${his}托加长袍微微鼓起。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的肚子微微撑起了${his}托加袍。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的托加长袍遮住了${his}圆胖的肚子。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的托加长袍遮住了${his}分明的腹肌。`);
					}
					break;
				case "a huipil":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的惠皮尔上衣温顺地搭在${his}难以想象的、极度肿胀的、塞满${slave.inflationType}的肚子上，它的作用完全被这庞大的一团夺走了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的胡皮尔上衣温顺地搭在${his}深不可测、极度膨胀、塞满植入物的肚子上，其作用已被那庞大的体积完全取代。`);
						} else {
							r.push(`${slave.slaveName}的维皮尔衫温顺地搭在${his}深不可测、极度膨胀的孕肚上，其作用完全被这庞大的孕腹夺去了。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的维皮尔衫温顺地搭在${his}塞满${slave.inflationType}的磐石般巨大的腹部上，其作用完全被这沉重的躯体夺去了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的惠皮尔上衣温顺地搭在${his}庞然巨物般填满植入物的肚子上，它的作用完全被这团沉重的肉块取代了。`);
						} else {
							r.push(`${slave.slaveName}的惠皮尔罩衫温顺地搭在${his}厚重如巨石的孕肚上，它的作用完全被这团孕肚夺去。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的维皮尔衫温顺地搭在${his}塞满${slave.inflationType}的泰坦般巨大的腹部上，其作用完全被这沉重的躯体夺去了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的惠皮尔上衣温顺地搭在${his}巨型填满植入物的肚子上，它的作用完全被这团沉重的肉块取代了。`);
						} else {
							r.push(`${slave.slaveName}的惠皮尔罩衫温顺地搭在${his}无比巨大的孕肚上，它的作用完全被这团孕肚夺去。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的维皮尔衫温顺地搭在${his}塞满${slave.inflationType}的巨大腹部上，其作用完全被这沉重的躯体夺去了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的惠皮尔上衣温顺地搭在${his}填满植入物的巨大肚子上，它的作用完全被这团沉重的肉块取代了。`);
						} else {
							r.push(`${slave.slaveName}的惠皮尔罩衫温顺地搭在${his}巨大的孕肚上，它的作用完全被这团孕肚夺去。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的维皮尔衫温顺地搭在${his}塞满${slave.inflationType}的庞大腹部上，其作用完全被这沉重的躯体夺去了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的惠皮尔上衣温顺地搭在${his}巨大的填满植入物的肚子上，它的作用完全被这团沉重的肉块取代了。`);
						} else {
							r.push(`${slave.slaveName}的惠皮尔罩衫温顺地搭在${his}庞大的孕肚上，它的作用完全被这团孕肚夺去。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子掀起了${his}的惠皮尔上衣，不过肚子本身垂得够低，能遮住${his}的裆部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子撑起了${his}的惠皮尔罩衫，不过它本身垂得足够低，遮住了${his}的胯部。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚撑起了${his}的维皮尔上衣，不过肚子本身垂得够低，遮住了${his}的胯部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子将${his}的胡伊皮尔上衣顶起，不过这件上衣本身也刚好大到足以遮住${his}的羞处。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满巨大植入物的肚子掀起了${his}的惠皮尔上衣，不过肚子本身刚好大到能遮住${his}的羞处。`);
						} else {
							r.push(`${slave.slaveName}怀孕的巨大肚子撑起了${his}的惠皮尔罩衫，不过它本身刚好大到足以遮住${his}的羞处。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的胡皮尔上衣温顺地搭在${his}极为肥大的肚子上，尽管它本身大到足以取而代之。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚顶起${his}的惠皮尔罩衫，将${his}的胯部暴露在众人眼前。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大、填满${slave.inflationType}的肚子掀起${his}惠皮尔上衣，将${his}胯部暴露在众人眼前。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子顶起了${his}的惠皮尔，将${his}的胯部暴露在众人眼前。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚顶起${his}的惠皮尔罩衫，将${his}的胯部暴露在众人眼前。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚将${his}惠皮尔罩衫顶起，使${his}胯部暴露在众人眼前。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子顶起${his}的惠皮尔罩衫，将${his}的胯部暴露在众人眼前。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的大肚子顶起了${his}的罩衫，让${his}的胯部暴露在众目睽睽之下。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚将${his}惠皮尔罩衫顶起，使${his}胯部暴露在众人眼前。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥大的肚子顶起了${his}的惠皮尔上衣，垂得刚好遮住${his}的胯部。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子顶起了${his}韦皮尔上衣，却还不足以遮住${his}羞耻之处。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}怀孕的肚子顶起了${his}的罩衫。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装满${slave.inflationType}的肚子晃动着掀起了${his}胡皮尔衫。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的肚子撑起了${his}胡伊皮尔罩衫。`);
						} else {
							r.push(`${slave.slaveName}怀孕的肚子顶起了${his}的罩衫。`);
						}
						r.push(`它垂下的长度刚好勉强遮住${his}的胯部。`);
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的惠皮尔上衣被${his}肥大的肚子顶起，因此根本遮不住${his}的身体。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的小孕肚在${his}的胡伊皮尔罩衫下微微隆起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而胀起的肚子在${his}惠皮尔罩衫下微微鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓的肚子在${his}胡皮尔衫下微微隆起。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的腹部在${his}的惠皮尔上衣下微微鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的胡伊皮尔罩衫遮住了${his}圆胖的小肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的罩衫遮住了${his}小腹上微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的惠皮尔上衣遮住了${his}分明的腹肌。`);
					}
					break;
				case "a slutty qipao":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${His} 的旗袍侧边开衩。然而，它只是搭在 ${his} 那巨石般、装满 ${slave.inflationType} 的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 旗袍侧面开衩。但它只是搭在 ${his} 巍然如山、塞满植入物的肚子上。`);
						} else {
							r.push(`${His}的旗袍侧面开衩。然而，它只是搭在${his}硕大无朋的孕肚上。${His}的身体需要成长的空间。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${His} 的旗袍侧边开衩。然而，它只是搭在 ${his} 那泰坦般巨大、装满 ${slave.inflationType} 的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 旗袍侧面开衩。但它只是搭在 ${his} 无比巨大、塞满植入物的肚子上。`);
						} else {
							r.push(`${His}的旗袍侧面开衩。然而，它只是搭在${his}无比巨大的孕肚上。${His}的身体需要成长的空间。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${His} 的旗袍侧边开衩。然而，它只是搭在 ${his} 那装满 ${slave.inflationType} 的巨型肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 旗袍侧面开衩。但它只是搭在 ${his} 巨大、塞满植入物的肚子上。`);
						} else {
							r.push(`${His}的旗袍侧面开衩。然而，它只是搭在${his}巨大的孕肚上。${His}的身体很感激有成长的空间。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${His} 的旗袍侧边开衩。然而，它只是搭在 ${his} 那装满 ${slave.inflationType} 的庞大肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 旗袍侧面开衩。但它只是搭在 ${his} 硕大、塞满植入物的肚子上。`);
						} else {
							r.push(`${His} 旗袍侧边开衩，却只是搭在 ${his} 硕大无比的孕肚上。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${His} 的旗袍侧边开衩。然而，它只是搭在 ${his} 那装满 ${slave.inflationType} 的巨大肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His}的旗袍侧面开了衩。然而，它只是搭在${his}塞满植入物的巨腹上。`);
						} else {
							r.push(`${His} 旗袍侧边开衩，却只是搭在 ${his} 巨大的孕肚上。`);
						}
					} else if (slave.belly >= 45000) {
						if (isBellyFluidLargest) {
							r.push(`${His} 的旗袍侧边开衩。然而，它只是搭在 ${his} 那装满 ${slave.inflationType} 的硕大肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 旗袍侧面开衩。但它只是搭在 ${his} 庞大、塞满植入物的肚子上。`);
						} else {
							r.push(`${His} 旗袍侧边开衩，却只是搭在 ${his} 庞大的孕肚上。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${His}的旗袍侧面开衩。然而，它只遮住了${his}那装满${slave.inflationType}的巨大肚子的上四分之一。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His}旗袍侧面开衩。然而，它只遮住${his}那装满植入物的巨大肚子的上四分之一。`);
						} else {
							r.push(`${His}的旗袍侧面开衩，但只遮住${his}巨大孕肚的上四分之一。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${His} 旗袍侧边开衩，却只是搭在 ${his} 极其肥胖的肚子上。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${His} 旗袍侧面开衩。但它只遮住 ${his} 巨大孕肚的一半。`);
						} else if (isBellyFluidLargest) {
							r.push(`${His}的旗袍侧面开衩。然而，它只遮住${his}那装满${slave.inflationType}的巨大肚子的一半。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 的旗袍侧边开衩。然而，它只遮住了 ${his} 那装满植入物的硕大肚子的一半。`);
						} else {
							r.push(`${His} 旗袍侧面开衩。但它只遮住 ${his} 巨大孕肚的一半。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${His}的旗袍侧边开衩。然而，它几乎遮不住${his}怀孕后的大肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${His}的旗袍侧边开衩。然而，它几乎遮不住${his}极度肿胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 旗袍侧边开衩，却勉强遮住 ${his} 塞满假体的大肚子。`);
						} else {
							r.push(`${His}的旗袍侧边开衩。然而，它几乎遮不住${his}怀孕后的大肚子。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${His} 旗袍侧面开衩。但它只遮住 ${his} 极其肥胖的肚子的一半。`);
					} else if (slave.weight > 130) {
						r.push(`${His}的旗袍侧边开衩。然而，它几乎遮不住${his}又大又肥的肚子。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${His} 的旗袍侧面开衩。然而，它只遮住了 ${his} 的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${His} 旗袍侧面开衩。但它只遮住 ${his} 晃动着、装满 ${slave.inflationType} 的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His}的旗袍侧边开衩。然而，它仅能遮住${his}塞满植入物的肚子。`);
						} else {
							r.push(`${His} 的旗袍侧面开衩。然而，它只遮住了 ${his} 的孕肚。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${His}的旗袍侧面开衩。然而，它只盖住${his}的肥肚子，让肚子自由垂着。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${His} 旗袍侧面开衩。前襟被 ${his} 微微隆起的孕肚顶起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${His}的旗袍侧面开衩。前襟被${his}因${slave.inflationType}而胀大的肚子顶得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${His} 旗袍侧面开衩。前襟被 ${his} 因植入物而圆鼓鼓的肚子顶起。`);
						} else {
							r.push(`${His} 旗袍侧边开衩，前襟被 ${his} 渐大的肚子顶了起来。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${His} 旗袍侧边开衩，前襟被 ${his} 圆胖的肚子顶了起来。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${His}的旗袍侧面开衩，偶尔能瞥见${his}下腹那一小片隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${His}的旗袍侧边开衩，诱人地露出一瞥${his}线条分明的腹肌。`);
					}
					break;
				case "uncomfortable straps":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}奴隶装束上紧得令人痛苦的绑带沿着${his}庞大的、装满${slave.inflationType}的肚子表面延伸。绑带连接到环绕${his}凸出肚脐的钢环上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束上那令人痛苦的紧绑带沿着${his}巨大、塞满植入物的腹部表面勒过。绑带连接到一个环绕${his}外凸肚脐的钢环上。`);
						} else {
							r.push(`${slave.slaveName} 的奴隶装紧带勒进 ${his} 庞大无比的孕肚，迫使皮肉和胎儿在缝隙间痛苦地鼓出。带子连接到一个环绕 ${his} 凸出肚脐的钢环。${him} 内的每一次动作都令人剧痛难忍。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的奴隶装束上紧得令人痛苦的束带勉强勒进${his}那填满${slave.inflationType}的巨大腹部。束带连着一个钢环，环绕着${his}凸出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}奴隶装束上紧得令人痛苦的绑带勉强勒进${his}塞满植入物的庞大肚子。绑带连接着一个环绕${his}凸出肚脐的钢环。`);
						} else {
							r.push(`${slave.slaveName} 的奴隶装紧带勒进 ${his} 无比巨大的孕肚，迫使皮肉和胎儿在缝隙间痛苦地鼓出。带子连接到一个环绕 ${his} 凸出肚脐的钢环。${him} 内的每一次动作都令人剧痛难忍。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的奴隶装束上那些紧得令人痛苦的带子几乎勒进${his}巨大的、充满${slave.inflationType}的腹部，迫使皮肉痛苦地从缝隙中鼓出。带子连接到一个钢环，环住${his}凸出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}奴隶装的绑带紧得令人痛苦，几乎勒进${his}巨大、填满植入物的肚子，迫使肉从缝隙中痛苦地鼓出。绑带连接着一个环绕${his}凸出肚脐的钢环。`);
						} else {
							r.push(`${slave.slaveName} 的奴隶装紧带勒进 ${his} 巨大的孕肚，迫使皮肉和胎儿在缝隙间痛苦地鼓出。带子连接到一个环绕 ${his} 凸出肚脐的钢环。${him} 内的每一次动作都令人剧痛难忍。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}奴隶装的绑带紧得令人痛苦，勒进${his}极其巨大、填满${slave.inflationType}的肚子，迫使肉从缝隙中痛苦地鼓出。绑带连接着一个环绕${his}凸出肚脐的钢环。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束上那些紧得令人痛苦的带子勒进${his}塞满植入物的庞大肚子，把皮肉从缝隙中挤得痛苦地鼓出来。带子连接着一枚环绕${his}凸出肚脐的钢环。`);
						} else {
							r.push(`${slave.slaveName}的奴隶装束中紧绷的肩带紧紧压在${his}巨大的怀孕腹部上，迫使肉体痛苦地从缝隙中鼓出。肩带连接到一个环绕着${his}爆开的肚脐的钢环上。在${him}的每一次动作都会给${him}带来更多的痛苦。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}奴隶装的绑带紧得令人痛苦，勒进${his}巨大、填满${slave.inflationType}的肚子，迫使肉从缝隙中痛苦地鼓出。绑带连接着一个环绕${his}凸出肚脐的钢环。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束上那些紧得令人痛苦的带子勒进${his}塞满植入物的巨腹，把皮肉从缝隙中挤得痛苦地鼓出来。带子连接着一枚环绕${his}凸出肚脐的钢环。`);
						} else {
							r.push(`${slave.slaveName}的奴隶装紧绷的肩带紧紧压着${his}巨大的怀孕腹部，迫使肉体痛苦地从缝隙中鼓胀出来。肩带连接到一个环绕着${his}突出的肚脐的钢环上。在${him}内部的每一次动作都会给${him}带来更多的痛苦。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}奴隶装的绑带紧得令人痛苦，勒进${his}巨大、填满${slave.inflationType}的肚子，迫使肉从缝隙中痛苦地鼓出。绑带连接着一个环绕${his}凸出肚脐的钢环。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束上那些紧得令人痛苦的带子勒进${his}塞满植入物的巨腹，把皮肉从缝隙中挤得痛苦地鼓出来。带子连接着一枚环绕${his}凸出肚脐的钢环。`);
						} else {
							r.push(`${slave.slaveName}的奴隶装束上令人痛苦地紧绷的绑带勒进${his}巨大的孕肚，迫使皮肉痛苦地从缝隙中鼓出。绑带连接到一个环绕${his}凸出肚脐的钢环上。`);
						}
					} else if (slave.belly >= 60000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的奴隶装束上那些紧得令人痛苦的带子勒进${his}被${slave.inflationType}塞得满满的巨腹，把皮肉从缝隙中挤出来。带子连接着一枚环绕${his}凸出肚脐的钢环。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束上令人痛苦地紧绷的绑带勒进${his}装满植入物的巨大肚子，迫使皮肉从缝隙中溢出。绑带连接到一个环绕${his}凸出肚脐的钢环上。`);
						} else {
							r.push(`${slave.slaveName}的奴隶装束上紧得令人痛苦的束带勒进${his}巨大的孕肚，把皮肉从缝隙间挤出来。束带连接着一个钢环，钢环套在${his}凸出的肚脐上。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的奴隶装束的带子几乎埋进了${his}极其肥胖的肚子里。它们存在的唯一迹象，是周围形成的深深肉沟。带子连接着${his}肚脐周围的一个钢环；不过它存在的唯一证据，是横跨${his}中部的一道异常深的褶皱。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的奴隶装绷紧的带子勒进${his}的巨大孕肚。带子连接着一个环绕${his}凸出肚脐的钢环。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的奴隶装紧绷的肩带压在${his}巨大的${slave.inflationType}充满的腹部上，导致肉体从缝隙中溢出，并让${him}感到不适地扭动。肩带连接到一个环绕着${his}突出的肚脐的钢环上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束上紧绷的带子勒进${his}装满植入物的巨大肚子，使皮肉从缝隙中挤出，${him}也因不适而扭动。带子连接到一个环绕${his}凸出肚脐的钢环上。`);
						} else {
							r.push(`${slave.slaveName}的奴隶装束上紧绷的带子勒进${his}巨大的孕肚，使皮肉从缝隙中挤出，${him}不适地扭动。带子连接到一个钢环，环住${his}凸出的肚脐。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的奴隶装绷紧的带子勒进${his}的大孕肚。带子连接着一个环绕${his}凸出肚脐的钢环。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的奴隶装束紧绷的带子勒进${his}极度肿胀的腹部，使皮肉从缝隙中挤出。带子连接着一个钢环，环绕着${his}凸出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束上紧绷的束带勒进${his}塞满植入物的饱满腹部，把皮肉从缝隙间挤出来。束带连接着一个钢环，钢环套在${his}凸出的肚脐上。`);
						} else {
							r.push(`${slave.slaveName}的奴隶装束紧绷的带子勒进${his}硕大的孕肚，使皮肉从缝隙中挤出。带子连接着一个钢环，环绕着${his}凸出的肚脐。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}奴隶装的系带深深陷入${his}极其肥胖的腹部。从正面几乎看不到它们；${his}两侧的赘肉将它们完全吞没。系带连接着一个钢环，钢环勉强撑开遮住${his}肚脐的褶皱，让肚脐难得一见天日。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}奴隶装的绑带深深勒进${his}又大又肥的肚子里；大多数最终被${his}的肉褶吞没。绑带连接着一个钢环，钢环撑开遮住${his}肚脐的肉褶，让它能再次露出来。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}奴隶装的紧绷束带勒进${his}的孕肚。束带连接着一个环绕${his}凸出肚脐的钢环。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的奴隶装束上紧绷的绑带勒进${his}晃动的、装满${slave.inflationType}的肚子，导致皮肉从缝隙中溢出。绑带连接到一个环绕${his}凸出肚脐的钢环上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装束紧绷的带子勒进${his}塞满植入物的腹部，使皮肉从缝隙中挤出。带子连接着一个钢环，环绕着${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}奴隶装的紧绷束带勒进${his}的孕肚。束带连接着一个环绕${his}凸出肚脐的钢环。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}奴隶装束的系带深深勒进${his}肥胖的肚子，有几根甚至没入${his}褶皱之下。系带连接着一个钢环，钢环分开遮住${his}肚脐的褶皱，让它重新露出来。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的奴隶装紧绷的带子勒进了${his}微微隆起的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的奴隶装紧绷的带子勒进${his}${slave.inflationType}肿胀的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的奴隶装紧绷的带子勒进了${his}因植入物而圆隆的肚子。`);
						} else {
							r.push(`${slave.slaveName}奴隶装的紧绷带子勒进${his}渐渐变大的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}奴隶装的带子陷进${his}圆胖的腹部，在${his}身体两侧勒出明显的褶皱。带子连着一个钢环，钢环已陷进${his}肚脐周围的皮肉里。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}奴隶装的系带绕过${his}下腹的小隆起上下两侧，将其清晰凸显出来。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的奴隶装束绑带交叉穿过${his}轮廓分明的腹肌之间。`);
					}
					break;
				case "shibari ropes":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}难以想象的、极度肿胀且装满${slave.inflationType}的肚子被绳子紧紧捆住；绳子根本不可能陷进这个胀大的球体，也几乎绕不住它。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那深不可测、过度膨胀、塞满植入物的腹部被绳索紧紧捆住；绳索根本不可能陷进那臃肿的球体里，几乎连一圈都绕不过来。`);
						} else {
							r.push(`${slave.slaveName}那难以想象的、过度膨胀的孕肚被绳索紧紧捆住。绳索穿行在${his}未出生胎儿的形体之间，使肚子愤怒地鼓胀起来，而绳索几乎都快绕不住它了。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨型腹部被绳索紧紧绑住；绳索根本不可能陷进这个膨胀的球体。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨石般装满植入物的肚子被绳子紧紧捆住；绳子根本不可能陷进这膨胀的球体。`);
						} else {
							r.push(`${slave.slaveName}那硕大的孕肚被绳索紧紧束缚。绳索勒在${his}个未出生胎儿的轮廓之间，肚子愤怒地鼓胀着。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨型肚子被绳子紧紧捆住；绳子几乎陷不进那胀大的圆球。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那巨大的植入物肚子被绳索紧紧捆住；绳子几乎陷不进那膨胀的球体。`);
						} else {
							r.push(`${slave.slaveName}无比巨大的孕肚被绳子紧紧捆住；血肉和孩子愤怒地从绳索间鼓出。${His}的孩子们在紧缚下不停挪动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的庞大肚子被绳子紧紧捆住；绳子几乎陷不进那膨胀的球体。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的庞大肚子被绳子紧紧捆住；绳子几乎陷不进那胀圆的球体。`);
						} else {
							r.push(`${slave.slaveName}庞大的孕肚被绳子紧紧捆住；肉和胎儿从绳缝间气鼓鼓地挤出。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、塞满${slave.inflationType}的肚子被绳索紧紧捆住；皮肉从绳索之间凶狠地鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子被绳索紧紧捆住；皮肉从绳索间鼓胀挤出。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被绳子紧紧捆住；皮肉从绳索间愤怒地鼓出。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被绳子紧紧捆住；肉从绳缝间气鼓鼓地挤出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大、填满植入物的肚子被绳索紧紧捆住；皮肉从绳缝间愤然鼓出。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被绳索紧紧勒住；皮肉从绳索之间愤怒地鼓出。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的束缚绳几乎埋进了${his}极其肥胖的肚子里。唯一能看出它们存在的迹象，是绳子周围形成的深深肉沟。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚被绳子紧紧绑住。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被绳索紧紧勒住；皮肉从绳索间愤愤地挤出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子被绳索紧紧捆住；皮肉从绳索之间鼓胀出来。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被绳索紧紧勒住；皮肉从绳索之间愤怒地鼓出。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}大大的孕肚被绳子紧紧缠绑着。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子被绳索紧紧勒住。皮肉从缝隙间淫靡地鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装填假体而鼓起的大肚子被绳子紧紧捆住；肉从绳缝间愤愤地鼓出来。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚被绳索紧紧捆住；皮肉从绳缝间愤怒地鼓出。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的捆绑绳深深勒进${his}极其肥胖的肚子里。从正面几乎看不到绳子；${his}身体两侧的赘肉完全把它们包住了。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的束缚绳深深陷入${his}肥胖的大肚子里；大部分被${his}的赘肉吞没。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚被绳子紧紧绑住。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}颤动着的、塞满${slave.inflationType}的肚子被绳子紧紧捆住，从绳索缝隙间淫荡地鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的肚子被绳索紧紧勒住；皮肉从绳索之间愤怒地鼓出。`);
						} else {
							r.push(`${slave.slaveName}的孕肚被绳子紧紧勒住；皮肉从绳缝间愤然鼓出。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的捆绳深深勒进${his}的肥肚皮，有几根甚至消失在${his}的肉褶之下。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微隆的孕肚被绳子紧紧捆住。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 被 ${slave.inflationType} 撑大的肚子被绳子紧紧绑住，迫使它从缝隙中鼓出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而隆起的腹部被绳子紧紧勒住；皮肉从绳缝间鼓出。`);
						} else {
							r.push(`${slave.slaveName}渐大的肚子被绳子紧紧捆住；皮肉从绳缝间鼓出。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的捆绑绳索深深勒进${his}胖乎乎的肚子，在${his}两侧勒出明显的肉褶。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的束缚绳从${his}下腹的小隆起上下绕过，将其清晰地凸显出来。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的缚绳穿行在${his}撕裂的腹肌之间。`);
					}
					break;
				case "a latex catsuit":
				case "restrictive latex":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的腹部极大地扩张了${his}的乳胶装，让${him}看起来就像一个即将爆裂的充气天气球。只有${his}突出的肚脐从${his}腹部的前面伸出来，打破了无尽的光滑。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的植入物充满的巨腹极大地撑开了${his}的乳胶服，使${him}看起来像一个即将爆裂的过度充气的气象气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了无尽的光滑性。`);
						} else {
							r.push(`${slave.slaveName}巨石般庞大的孕肚把${his}的乳胶紧身衣撑得极度鼓胀，使${him}看起来像一只过度充气、布满凸起、濒临爆裂的气象气球。${His}凸出的肚脐和清晰可辨的腹中住户破坏了平滑感`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨型${slave.inflationType}充满的腹部极大地膨胀了${his}的乳胶服，使得${him}看起来像一个过度充气的气象气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了整体的平滑感。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨型植入物充满的腹部极大地撑开了${his}的乳胶服，使${him}看起来像一个过度充气的气象气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑性。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚将${his}乳胶套装撑得大幅鼓胀，使${him}看起来像一只充气过度的、表面布满凸起的气象气球。${His}凸出的肚脐和鼓出的胎儿打破了光滑感。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大${slave.inflationType}充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个气象气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个气象气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个气象气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大${slave.inflationType}充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个即将爆裂的充气过度的沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个即将爆裂的充气过度的沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个即将爆裂的充气过度的沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大${slave.inflationType}充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个过度充气的沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个过度充气的沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个过度充气的沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大${slave.inflationType}充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个大沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物充满的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个大沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个大沙滩球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						}
					} else if (slave.belly >= 60000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大${slave.inflationType}充满的腹部极大地膨胀了${his}的乳胶服装，使${him}看起来像一个即将爆裂的充气过度的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物充满的腹部极大地膨胀了${his}的乳胶服装，使${him}看起来像一个即将爆裂的充气过度的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕的腹部极大地膨胀了${his}的乳胶服装，使${him}看起来像一个即将爆裂的充气过度的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥胖的肚子大幅撑起了${his}乳胶衣。${He}看起来像一个过度充气、随时会爆的气球。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的巨大怀孕的腹部极大地膨胀了${his}的乳胶服装，使${him}看起来像一个即将爆裂的充气过度的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大${slave.inflationType}充满的腹部极大地膨胀了${his}的乳胶服装，使${him}看起来像一个即将爆裂的充气过度的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物充满的腹部极大地膨胀了${his}的乳胶服装，使${him}看起来像一个即将爆裂的充气过度的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕的腹部极大地膨胀了${his}的乳胶服装，使${him}看起来像一个即将爆裂的充气过度的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了这种平滑感。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大怀孕肚子极大地扩张了${his}的乳胶服，使${him}看起来像一个快要到达极限的过度充气的气球。只有${his}爆开的肚脐从${his}的肚子前面突出来，打破了光滑的表面。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大肿胀肚子极大地扩张了${his}的乳胶服，使${him}看起来像一个随时可能爆炸的过度充气的气球。只有${his}爆开的肚脐从${his}的肚子前面突出来，打破了光滑的表面。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的大植入物填充的肚子极大地扩张了${his}的乳胶服，使${him}看起来像一个快要到达极限的过度充气的气球。只有${his}爆开的肚脐从${his}的肚子前面突出来，打破了光滑的表面。`);
						} else {
							r.push(`${slave.slaveName}的大怀孕肚子极大地扩张了${his}的乳胶服，使${him}看起来像一个快要到达极限的过度充气的气球。只有${his}爆开的肚脐从${his}的肚子前面突出来，打破了光滑的表面。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子把${his}乳胶衣撑得鼓胀。${He}看起来像个充气过度的气球。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子把${his}乳胶紧身衣撑得鼓胀不堪。${He}看起来像个过度充气的气球。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的怀孕腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个过度充气的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}摇晃的${slave.inflationType}填充的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个过度充气的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物填充的腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个过度充气的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						} else {
							r.push(`${slave.slaveName}的怀孕腹部极大地膨胀了${his}的乳胶服，使${him}看起来像一个过度充气的气球。只有${his}爆开的肚脐从${his}的腹部突出，打破了光滑的外观。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子被${his}的乳胶衣压紧，看起来圆润光滑。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚在${his}乳胶紧身衣下明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那因${slave.inflationType}而肿胀的肚子在${his}的乳胶衣下高高鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓的肚子在${his}的乳胶紧身衣下大幅鼓起。`);
						} else {
							r.push(`${slave.slaveName}渐大的肚子在${his}乳胶紧身衣下明显鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆胖的肚子在${his}乳胶衣下相当显眼，不过${he}可能有的褶皱都被它抚平了。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 肚脐下方的紧身乳胶衣上有一道清晰的弧线。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的乳胶服紧紧裹住${his}的腹部，以展示${his}分明的腹肌。`);
					}
					break;
				case "a schutzstaffel uniform":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那被${slave.inflationType}填满的巨石般庞大的肚子从${his}敞开的束腰外衣和内衣中剧烈鼓出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的巨石般隆起的肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那巨石般庞大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满植入物、如巨石般庞大的腹部从${his}敞开的上衣和内衫间猛烈鼓出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}如巨石般的、装满植入物的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的如巨石般庞大的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那巨大的孕肚从${his}敞开的外衣和内衣中惊人地鼓出，为${his}的新兵们提供了他们所需的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本不可能扣在${his}巨大的孕肚上。它充分利用了可以向各个方向鼓出的自由；${his}的新成员正占据着能占到的每一寸空间。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和衬衣半敞着，因为根本不可能把扣子扣在${his}那巨大的孕肚上。它充分利用了向各个方向鼓出的自由；${his}新兵尽可能多地占据空间。`);
							}
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨大肚子沉甸甸地垂在${his}敞开的外衣和内衫之外。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的无比巨大的肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那泰坦般巨大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那装满植入物的巨大肚子沉甸甸地垂在${his}敞开的长袍和内衣外。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}泰坦般的、装满植入物的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的泰坦般巨大的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大无比的孕肚沉甸甸地从${his}敞开的外衣和内衫里垂出来，为${his}的新兵腾出了所需的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本不可能在${his}硕大无比的孕肚上扣上。它尽情享受着自由垂落的宽松，${his}新来的货色在里面快活地扭动。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}巨大的孕肚上。它充分利用了这份自由，沉沉地垂着，${his}新成员们开心地扭动着。`);
							}
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满${slave.inflationType}的硕大肚子从${his}敞开的上衣和内衣里沉甸甸地垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的庞大肚子。`);
							} else {
								r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为根本不可能把纽扣扣在${his}塞满${slave.inflationType}的巨型肚子上。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满植入物的肚子沉甸甸地从${his}敞开的长上衣和衬衣中垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的庞大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的无比巨大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}无比巨大的孕肚沉沉地从${his}敞开的上衣和内衣里垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那无比巨大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}极为巨大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的、装满${slave.inflationType}的肚子从${his}敞开的上衣和衬衣中垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的硕大肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那巨大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满植入物的巨大肚子从${his}敞开的外衣和汗衫下露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的硕大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的硕大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的孕肚从${his}敞开的外衣和内衣中垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那硕大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}庞大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}被${slave.inflationType}撑得巨大的肚子从${his}敞开的上衣和内衣里垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为根本不可能把纽扣扣在${his}塞满${slave.inflationType}的巨大肚子上。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}被植入物撑得巨大的肚子从${his}敞开的上衣和内衣间露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的巨大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的巨大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的孕肚从${his}敞开的上衣和内衬里垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那巨大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}巨大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的巨大 ${slave.inflationType} 填充的腹部使 ${his} 巨大的乳房分开。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半敞着，因为${his}巨大的${slave.inflationType}充盈的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为${his}那装满${slave.inflationType}的巨大肚子已经让${his}颗纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 超大的植入物填充的肚子遮住了 ${his} 巨大的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心敞开着一半，因为${his}巨大的植入物填充的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的上衣。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}塞满植入物的巨大肚子战胜了${his}纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的巨大多孕肚子撕裂了${his}巨大的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半开，因为${his}巨大的怀孕腹部已经战胜了它的纽扣，并加入了${his}的乳房，统治了${his}的长袍。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}巨大的孕肚战胜了${his}的纽扣。`);
							}
						}
					} else if (slave.belly >= 45000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半敞着，因为${his}硕大的${slave.inflationType}充盈的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为${his}那装满${slave.inflationType}的庞大肚子已经让${his}颗纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心敞开着一半，因为${his}巨大的植入物填充的腹部战胜了纽扣，与${his}的乳房一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}塞满植入物的硕大肚子战胜了${his}纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半开，因为${his}巨大的怀孕腹部已经战胜了它的纽扣，并加入了${his}的乳房，统治了${his}的长袍。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}硕大的孕肚战胜了${his}的纽扣。`);
							}
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫几乎合不拢，竭力包裹着${his}塞满${slave.inflationType}的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的外衣半敞着，因为${his}那装满${slave.inflationType}的庞大肚子已经让${his}颗制服纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣勉强合拢，费力地裹住${his}装满植入物的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣半敞着，因为${his}塞满植入物的硕大肚子战胜了${his}制服的纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣勉强合拢，费力地包裹着${his}巨大的孕腹。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣半敞着，因为${his}硕大的孕肚战胜了${his}制服的纽扣。`);
							}
						}
					} else if (slave.weight > 190) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}极度肥胖的肚子几乎被${his}巨大的乳房遮住，反过来又遮住了${his}的裤子。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣半敞着，因为${his}极其肥胖的肚子战胜了${his}的扣子。衣服松垂着，遮住了${his}的长裤。`);
						} else {
							r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为${his}极其肥胖的肚子战胜了${his}的纽扣。衣摆松垂，遮住了${his}的长裤。`);
						}
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}巨大的孕肚。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚眼看就要把${his}制服外套的纽扣撑掉。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着，勉力容纳${his}巨大而充满${slave.inflationType}的肚子。`);
							} else {
								r.push(`${slave.slaveName}巨大、填满${slave.inflationType}的肚子几乎要把${his}制服外套的扣子撑飞。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}塞满植入物的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}塞满植入物的巨大肚子几乎要把${his}制服外套的纽扣崩开。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}巨大的孕肚。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚眼看就要把${his}制服外套的纽扣撑掉。`);
							}
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}明显隆起的孕肚。`);
							} else {
								r.push(`${slave.slaveName}的大孕肚把${his}制服的夹克撑得很大。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的极度肿胀的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}极度肿胀的腹部。`);
							} else {
								r.push(`${slave.slaveName}极其鼓胀的肚子把${his}制服的夹克撑得很开。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的大植入物填充的肚子被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}塞满植入物的大肚子。`);
							} else {
								r.push(`${slave.slaveName}植入物填满的大肚子大大撑开${his}制服的夹克。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}明显隆起的孕肚。`);
							} else {
								r.push(`${slave.slaveName}的大孕肚把${his}制服的夹克撑得很大。`);
							}
						}
					} else if (slave.weight > 160) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 的巨大肥胖腹部被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫勉强裹住${his}极其肥大的肚子，肥肉从不堪重负的纽扣间挤出来。汗衫下摆从${his}可怜的上衣底下露出来，遮住了${his}长裤的腰头。`);
						} else {
							r.push(`${slave.slaveName}肥大的肚子把${his}的制服外套撑得鼓胀，外套下摆从肚子底下垂出来，遮住了${his}长裤的腰部。`);
						}
					} else if (slave.weight > 130) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 的大肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}的大肥肚，肚子下缘从汗衫下露出来，垂在${his}长裤的腰头上。`);
						} else {
							r.push(`${slave.slaveName}的大肥肚子明显撑起了${his}制服的夹克，夹克下摆仅从肚子下面露出一小截，垂在${his}长裤的腰头上。`);
						}
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣绷紧着包裹${his}孕肚。`);
							} else {
								r.push(`${slave.slaveName}的孕肚把${his}制服的外套明显撑鼓。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}摇晃的${slave.inflationType}填充的腹部被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着，勉力容纳${his}晃动着的、充满${slave.inflationType}的肚子。`);
							} else {
								r.push(`${slave.slaveName}塞满${slave.inflationType}、晃动的肚子明显撑鼓了${his}制服的夹克。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物填充的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}因植入物而鼓胀的腹部。`);
							} else {
								r.push(`${slave.slaveName}装满植入物的肚子明显撑起了${his}制服的夹克。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣绷紧着包裹${his}孕肚。`);
							} else {
								r.push(`${slave.slaveName}的孕肚把${his}制服的外套明显撑鼓。`);
							}
						}
					} else if (slave.weight > 95) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣勉强遮住${his}肥胖的肚子，肚子底部从衣摆下露了出来。`);
						} else {
							r.push(`${slave.slaveName}肥胖的肚子被${his}制服外套遮住，外套下摆只勉强从肚子下面露出一小截。`);
						}
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的小而怀孕的腹部被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心遮住了${his}微微隆起的小孕肚。`);
							} else {
								r.push(`${slave.slaveName}的制服覆盖着${his}微微隆起的小孕肚。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的${slave.inflationType}肿胀的肚子被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣遮住${his}因${slave.inflationType}而鼓胀的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服遮住${his}因${slave.inflationType}而鼓胀的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物使腹部圆润，被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬遮住了${his}因植入物而圆润的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服覆盖着${his}因植入物而浑圆的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 逐渐隆起的肚子被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫遮住了${his}日渐隆起的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服遮住了${his}日渐隆起的肚子。`);
							}
						}
					} else if (slave.weight > 30) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣遮住${his}圆润的肚子，肚子的底部只勉强从衣摆下露出一点。`);
						} else {
							r.push(`${slave.slaveName}的制服遮住${his}圆润的肚子，肚子的底部只勉强从衣摆下露出一点。`);
						}
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}略微肿胀的腹部可以在${his}巨大的乳房下隐约看到。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫紧紧贴住${his}下腹微微的隆起。`);
						} else {
							r.push(`${slave.slaveName}的束腰外衣在腰部看起来有点紧。`);
						}
					} else if (slave.muscles > 30) {
						if (slave.boobs > 12000) {
							r.push(`在${his}巨大的乳房下，可以隐约看到${slave.slaveName}撕裂的腹肌。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衬几乎遮不住${his}分明的腹肌。`);
						} else {
							r.push(`${slave.slaveName}分明的腹肌完全藏在${his}制服下。`);
						}
					}
					break;
				case "a slutty schutzstaffel uniform":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那被${slave.inflationType}填满的巨石般庞大的肚子从${his}敞开的束腰外衣和内衣中剧烈鼓出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的巨石般隆起的肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那巨石般庞大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满植入物、如巨石般庞大的腹部从${his}敞开的上衣和内衫间猛烈鼓出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}如巨石般的、装满植入物的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的如巨石般庞大的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那巨大的孕肚从${his}敞开的外衣和内衣中惊人地鼓出，为${his}的新兵们提供了他们所需的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本不可能扣在${his}巨大的孕肚上。它充分利用了可以向各个方向鼓出的自由；${his}的新成员正占据着能占到的每一寸空间。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和衬衣半敞着，因为根本不可能把扣子扣在${his}那巨大的孕肚上。它充分利用了向各个方向鼓出的自由；${his}新兵尽可能多地占据空间。`);
							}
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨大肚子沉甸甸地垂在${his}敞开的外衣和内衫之外。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的无比巨大的肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那泰坦般巨大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那装满植入物的巨大肚子沉甸甸地垂在${his}敞开的长袍和内衣外。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}泰坦般的、装满植入物的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的泰坦般巨大的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大无比的孕肚沉甸甸地从${his}敞开的外衣和内衫里垂出来，为${his}的新兵腾出了所需的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本不可能在${his}硕大无比的孕肚上扣上。它尽情享受着自由垂落的宽松，${his}新来的货色在里面快活地扭动。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}巨大的孕肚上。它充分利用了这份自由，沉沉地垂着，${his}新成员们开心地扭动着。`);
							}
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满${slave.inflationType}的硕大肚子从${his}敞开的上衣和内衣里沉甸甸地垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的庞大肚子。`);
							} else {
								r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为根本不可能把纽扣扣在${his}塞满${slave.inflationType}的巨型肚子上。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满植入物的肚子沉甸甸地从${his}敞开的长上衣和衬衣中垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的庞大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的无比巨大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}无比巨大的孕肚沉沉地从${his}敞开的上衣和内衣里垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那无比巨大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}极为巨大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的、装满${slave.inflationType}的肚子从${his}敞开的上衣和衬衣中垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的硕大肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那巨大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满植入物的巨大肚子从${his}敞开的外衣和汗衫下露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的硕大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的硕大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的孕肚从${his}敞开的外衣和内衣中垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那硕大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}庞大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}被${slave.inflationType}撑得巨大的肚子从${his}敞开的上衣和内衣里垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为根本不可能把纽扣扣在${his}塞满${slave.inflationType}的巨大肚子上。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}被植入物撑得巨大的肚子从${his}敞开的上衣和内衣间露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的巨大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的巨大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的孕肚从${his}敞开的上衣和内衬里垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那巨大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}巨大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的巨大 ${slave.inflationType} 填充的腹部使 ${his} 巨大的乳房分开。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半敞着，因为${his}巨大的${slave.inflationType}充盈的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为${his}那装满${slave.inflationType}的巨大肚子已经让${his}颗纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 超大的植入物填充的肚子遮住了 ${his} 巨大的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心敞开着一半，因为${his}巨大的植入物填充的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的上衣。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}塞满植入物的巨大肚子战胜了${his}纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的巨大多孕肚子撕裂了${his}巨大的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半开，因为${his}巨大的怀孕腹部已经战胜了它的纽扣，并加入了${his}的乳房，统治了${his}的长袍。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}巨大的孕肚战胜了${his}的纽扣。`);
							}
						}
					} else if (slave.belly >= 45000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半敞着，因为${his}硕大的${slave.inflationType}充盈的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为${his}那装满${slave.inflationType}的庞大肚子已经让${his}颗纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心敞开着一半，因为${his}巨大的植入物填充的腹部战胜了纽扣，与${his}的乳房一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}塞满植入物的硕大肚子战胜了${his}纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半开，因为${his}巨大的怀孕腹部已经战胜了它的纽扣，并加入了${his}的乳房，统治了${his}的长袍。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}硕大的孕肚战胜了${his}的纽扣。`);
							}
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫几乎合不拢，竭力包裹着${his}塞满${slave.inflationType}的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的外衣半敞着，因为${his}那装满${slave.inflationType}的庞大肚子已经让${his}颗制服纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣勉强合拢，费力地裹住${his}装满植入物的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣半敞着，因为${his}塞满植入物的硕大肚子战胜了${his}制服的纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣勉强合拢，费力地包裹着${his}巨大的孕腹。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣半敞着，因为${his}硕大的孕肚战胜了${his}制服的纽扣。`);
							}
						}
					} else if (slave.weight > 190) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}极度肥胖的肚子几乎被${his}巨大的乳房遮住，反过来又遮住了${his}的迷你裙。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣半敞着，因为${his}极其肥胖的肚子战胜了${his}的扣子。衣服松垂着，遮住了${his}的迷你裙。`);
						} else {
							r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为${his}极其肥胖的肚子战胜了${his}的纽扣。衣摆松垂，遮住了${his}的迷你裙。`);
						}
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}巨大的孕肚。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚眼看就要把${his}制服外套的纽扣撑掉。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着，勉力容纳${his}巨大而充满${slave.inflationType}的肚子。`);
							} else {
								r.push(`${slave.slaveName}巨大、填满${slave.inflationType}的肚子几乎要把${his}制服外套的扣子撑飞。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}塞满植入物的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}塞满植入物的巨大肚子几乎要把${his}制服外套的纽扣崩开。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}巨大的孕肚。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚眼看就要把${his}制服外套的纽扣撑掉。`);
							}
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}明显隆起的孕肚。`);
							} else {
								r.push(`${slave.slaveName}的大孕肚把${his}制服的夹克撑得很大。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的极度肿胀的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}极度肿胀的腹部。`);
							} else {
								r.push(`${slave.slaveName}极其鼓胀的肚子把${his}制服的夹克撑得很开。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的大植入物填充的肚子被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}塞满植入物的大肚子。`);
							} else {
								r.push(`${slave.slaveName}植入物填满的大肚子大大撑开${his}制服的夹克。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}明显隆起的孕肚。`);
							} else {
								r.push(`${slave.slaveName}的大孕肚把${his}制服的夹克撑得很大。`);
							}
						}
					} else if (slave.weight > 160) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 的巨大肥胖腹部被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫勉强裹住${his}极其肥大的肚子，肥肉从不堪重负的纽扣间挤出来。汗衫下摆从${his}可怜的上衣底下露出来，遮住了${his}迷你裙的腰头。`);
						} else {
							r.push(`${slave.slaveName}肥大的肚子把${his}的制服外套撑得鼓胀，外套下摆从肚子底下垂出来，遮住了${his}超短裙的腰部。`);
						}
					} else if (slave.weight > 130) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 的大肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}的大肥肚，肚子下缘从汗衫下露出来，垂在${his}迷你裙的腰头上。`);
						} else {
							r.push(`${slave.slaveName}的大肥肚子明显撑起了${his}制服的夹克，夹克下摆仅从肚子下面露出一小截，垂在${his}迷你裙的腰头上。`);
						}
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣绷紧着包裹${his}孕肚。`);
							} else {
								r.push(`${slave.slaveName}的孕肚把${his}制服的外套明显撑鼓。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}摇晃的${slave.inflationType}填充的腹部被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着，勉力容纳${his}晃动着的、充满${slave.inflationType}的肚子。`);
							} else {
								r.push(`${slave.slaveName}塞满${slave.inflationType}、晃动的肚子明显撑鼓了${his}制服的夹克。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物填充的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}因植入物而鼓胀的腹部。`);
							} else {
								r.push(`${slave.slaveName}装满植入物的肚子明显撑起了${his}制服的夹克。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣绷紧着包裹${his}孕肚。`);
							} else {
								r.push(`${slave.slaveName}的孕肚把${his}制服的外套明显撑鼓。`);
							}
						}
					} else if (slave.weight > 95) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣勉强遮住${his}肥胖的肚子，肚子底部从衣摆下露了出来。`);
						} else {
							r.push(`${slave.slaveName}肥胖的肚子被${his}制服外套遮住，外套下摆只勉强从肚子下面露出一小截。`);
						}
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的小而怀孕的腹部被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心遮住了${his}微微隆起的小孕肚。`);
							} else {
								r.push(`${slave.slaveName}的制服覆盖着${his}微微隆起的小孕肚。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的${slave.inflationType}肿胀的肚子被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣遮住${his}因${slave.inflationType}而鼓胀的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服遮住${his}因${slave.inflationType}而鼓胀的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物使腹部圆润，被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬遮住了${his}因植入物而圆润的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服覆盖着${his}因植入物而浑圆的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 逐渐隆起的肚子被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫遮住了${his}日渐隆起的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服遮住了${his}日渐隆起的肚子。`);
							}
						}
					} else if (slave.weight > 30) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣遮住${his}圆润的肚子，肚子的底部只勉强从衣摆下露出一点。`);
						} else {
							r.push(`${slave.slaveName}的制服遮住${his}圆润的肚子，肚子的底部只勉强从衣摆下露出一点。`);
						}
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}略微肿胀的腹部可以在${his}巨大的乳房下隐约看到。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫紧紧贴住${his}下腹微微的隆起。`);
						} else {
							r.push(`${slave.slaveName}的束腰外衣在腰部看起来有点紧。`);
						}
					} else if (slave.muscles > 30) {
						if (slave.boobs > 12000) {
							r.push(`在${his}巨大的乳房下，可以隐约看到${slave.slaveName}撕裂的腹肌。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衬几乎遮不住${his}分明的腹肌。`);
						} else {
							r.push(`${slave.slaveName}分明的腹肌完全藏在${his}制服下。`);
						}
					}
					break;
				case "a military uniform":
				case "a red army uniform":
				case "a mounty outfit":
				case "a confederate army uniform":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那被${slave.inflationType}填满的巨石般庞大的肚子从${his}敞开的束腰外衣和内衣中剧烈鼓出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的巨石般隆起的肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那巨石般庞大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满植入物、如巨石般庞大的腹部从${his}敞开的上衣和内衫间猛烈鼓出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}如巨石般的、装满植入物的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的如巨石般庞大的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那巨大的孕肚从${his}敞开的外衣和内衣中惊人地鼓出，为${his}的新兵们提供了他们所需的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本不可能扣在${his}巨大的孕肚上。它充分利用了可以向各个方向鼓出的自由；${his}的新成员正占据着能占到的每一寸空间。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和衬衣半敞着，因为根本不可能把扣子扣在${his}那巨大的孕肚上。它充分利用了向各个方向鼓出的自由；${his}新兵尽可能多地占据空间。`);
							}
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨大肚子沉甸甸地垂在${his}敞开的外衣和内衫之外。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的无比巨大的肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那泰坦般巨大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那装满植入物的巨大肚子沉甸甸地垂在${his}敞开的长袍和内衣外。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}泰坦般的、装满植入物的肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的泰坦般巨大的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大无比的孕肚沉甸甸地从${his}敞开的外衣和内衫里垂出来，为${his}的新兵腾出了所需的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本不可能在${his}硕大无比的孕肚上扣上。它尽情享受着自由垂落的宽松，${his}新来的货色在里面快活地扭动。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}巨大的孕肚上。它充分利用了这份自由，沉沉地垂着，${his}新成员们开心地扭动着。`);
							}
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满${slave.inflationType}的硕大肚子从${his}敞开的上衣和内衣里沉甸甸地垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的庞大肚子。`);
							} else {
								r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为根本不可能把纽扣扣在${his}塞满${slave.inflationType}的巨型肚子上。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满植入物的肚子沉甸甸地从${his}敞开的长上衣和衬衣中垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的庞大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的无比巨大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}无比巨大的孕肚沉沉地从${his}敞开的上衣和内衣里垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那无比巨大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}极为巨大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 巨大的、装满${slave.inflationType}的肚子从${his}敞开的上衣和衬衣中垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的硕大肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为扣子根本不可能扣上${his}那巨大的、塞满${slave.inflationType}的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}塞满植入物的巨大肚子从${his}敞开的外衣和汗衫下露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的硕大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的硕大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的孕肚从${his}敞开的外衣和内衣中垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那硕大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}庞大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}被${slave.inflationType}撑得巨大的肚子从${his}敞开的上衣和内衣里垂出。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心半敞着，因为扣子根本扣不上${his}那塞满${slave.inflationType}的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为根本不可能把纽扣扣在${his}塞满${slave.inflationType}的巨大肚子上。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}被植入物撑得巨大的肚子从${his}敞开的上衣和内衣间露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫半敞着，因为扣子根本没法扣在${his}装满植入物的巨大肚子上。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为扣子根本不可能扣过${his}那填满植入物的巨大肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的孕肚从${his}敞开的上衣和内衬里垂露出来。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫半敞着，因为${his}那巨大的孕肚让纽扣根本扣不上。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为根本不可能把扣子扣在${his}巨大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的巨大 ${slave.inflationType} 填充的腹部使 ${his} 巨大的乳房分开。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半敞着，因为${his}巨大的${slave.inflationType}充盈的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为${his}那装满${slave.inflationType}的巨大肚子已经让${his}颗纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 超大的植入物填充的肚子遮住了 ${his} 巨大的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心敞开着一半，因为${his}巨大的植入物填充的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的上衣。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}塞满植入物的巨大肚子战胜了${his}纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的巨大多孕肚子撕裂了${his}巨大的乳房。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半开，因为${his}巨大的怀孕腹部已经战胜了它的纽扣，并加入了${his}的乳房，统治了${his}的长袍。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}巨大的孕肚战胜了${his}的纽扣。`);
							}
						}
					} else if (slave.belly >= 45000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半敞着，因为${his}硕大的${slave.inflationType}充盈的腹部战胜了纽扣，与${his}的胸部一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的外衣和内衫半敞着，因为${his}那装满${slave.inflationType}的庞大肚子已经让${his}颗纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心敞开着一半，因为${his}巨大的植入物填充的腹部战胜了纽扣，与${his}的乳房一起统治着${his}的外衣。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}塞满植入物的硕大肚子战胜了${his}纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的衬衣半开，因为${his}巨大的怀孕腹部已经战胜了它的纽扣，并加入了${his}的乳房，统治了${his}的长袍。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣和内衣半敞着，因为${his}硕大的孕肚战胜了${his}的纽扣。`);
							}
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫几乎合不拢，竭力包裹着${his}塞满${slave.inflationType}的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的外衣半敞着，因为${his}那装满${slave.inflationType}的庞大肚子已经让${his}颗制服纽扣败下阵来。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣勉强合拢，费力地裹住${his}装满植入物的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣半敞着，因为${his}塞满植入物的硕大肚子战胜了${his}制服的纽扣。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣勉强合拢，费力地包裹着${his}巨大的孕腹。`);
							} else {
								r.push(`${slave.slaveName}的束腰外衣半敞着，因为${his}硕大的孕肚战胜了${his}制服的纽扣。`);
							}
						}
					} else if (slave.weight > 190) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}极度肥胖的肚子几乎被${his}巨大的乳房遮住，反过来又遮住了${his}的裙子。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣半敞着，因为${his}极其肥胖的肚子战胜了${his}的扣子。衣服松垂着，遮住了${his}的裙子。`);
						} else {
							r.push(`${slave.slaveName}的长上衣和汗衫半敞着，因为${his}极其肥胖的肚子战胜了${his}的纽扣。衣摆松垂，遮住了${his}的裙子。`);
						}
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}巨大的孕肚。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚眼看就要把${his}制服外套的纽扣撑掉。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子几乎被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着，勉力容纳${his}巨大而充满${slave.inflationType}的肚子。`);
							} else {
								r.push(`${slave.slaveName}巨大、填满${slave.inflationType}的肚子几乎要把${his}制服外套的扣子撑飞。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填充的腹部几乎被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}塞满植入物的巨大肚子。`);
							} else {
								r.push(`${slave.slaveName}塞满植入物的巨大肚子几乎要把${his}制服外套的纽扣崩开。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部几乎被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}巨大的孕肚。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚眼看就要把${his}制服外套的纽扣撑掉。`);
							}
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}明显隆起的孕肚。`);
							} else {
								r.push(`${slave.slaveName}的大孕肚把${his}制服的夹克撑得很大。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的极度肿胀的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}极度肿胀的腹部。`);
							} else {
								r.push(`${slave.slaveName}极其鼓胀的肚子把${his}制服的夹克撑得很开。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的大植入物填充的肚子被${his}巨大的胸部遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}塞满植入物的大肚子。`);
							} else {
								r.push(`${slave.slaveName}植入物填满的大肚子大大撑开${his}制服的夹克。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}明显隆起的孕肚。`);
							} else {
								r.push(`${slave.slaveName}的大孕肚把${his}制服的夹克撑得很大。`);
							}
						}
					} else if (slave.weight > 160) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 的巨大肥胖腹部被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫勉强裹住${his}极其肥大的肚子，肥肉从不堪重负的纽扣间挤出来。汗衫下摆从${his}可怜的上衣底下露出来，遮住了${his}裙子的腰头。`);
						} else {
							r.push(`${slave.slaveName}肥大的肚子把${his}的制服外套撑得鼓胀，外套下摆从肚子底下垂出来，遮住了${his}裙子的腰部。`);
						}
					} else if (slave.weight > 130) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 的大肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫紧绷着包裹${his}的大肥肚，肚子下缘从汗衫下露出来，垂在${his}裙子的腰头上。`);
						} else {
							r.push(`${slave.slaveName}的大肥肚子明显撑起了${his}制服的夹克，夹克下摆仅从肚子下面露出一小截，垂在${his}裙子的腰头上。`);
						}
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣绷紧着包裹${his}孕肚。`);
							} else {
								r.push(`${slave.slaveName}的孕肚把${his}制服的外套明显撑鼓。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}摇晃的${slave.inflationType}填充的腹部被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的汗衫紧绷着，勉力容纳${his}晃动着的、充满${slave.inflationType}的肚子。`);
							} else {
								r.push(`${slave.slaveName}塞满${slave.inflationType}、晃动的肚子明显撑鼓了${his}制服的夹克。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物填充的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衣紧绷着，勉强包裹住${his}因植入物而鼓胀的腹部。`);
							} else {
								r.push(`${slave.slaveName}装满植入物的肚子明显撑起了${his}制服的夹克。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣绷紧着包裹${his}孕肚。`);
							} else {
								r.push(`${slave.slaveName}的孕肚把${his}制服的外套明显撑鼓。`);
							}
						}
					} else if (slave.weight > 95) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣勉强遮住${his}肥胖的肚子，肚子底部从衣摆下露了出来。`);
						} else {
							r.push(`${slave.slaveName}肥胖的肚子被${his}制服外套遮住，外套下摆只勉强从肚子下面露出一小截。`);
						}
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的小而怀孕的腹部被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的背心遮住了${his}微微隆起的小孕肚。`);
							} else {
								r.push(`${slave.slaveName}的制服覆盖着${his}微微隆起的小孕肚。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的${slave.inflationType}肿胀的肚子被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬衣遮住${his}因${slave.inflationType}而鼓胀的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服遮住${his}因${slave.inflationType}而鼓胀的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物使腹部圆润，被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衬遮住了${his}因植入物而圆润的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服覆盖着${his}因植入物而浑圆的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 逐渐隆起的肚子被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的内衫遮住了${his}日渐隆起的肚子。`);
							} else {
								r.push(`${slave.slaveName}的制服遮住了${his}日渐隆起的肚子。`);
							}
						}
					} else if (slave.weight > 30) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衣遮住${his}圆润的肚子，肚子的底部只勉强从衣摆下露出一点。`);
						} else {
							r.push(`${slave.slaveName}的制服遮住${his}圆润的肚子，肚子的底部只勉强从衣摆下露出一点。`);
						}
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}略微肿胀的腹部可以在${his}巨大的乳房下隐约看到。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的汗衫紧紧贴住${his}下腹微微的隆起。`);
						} else {
							r.push(`${slave.slaveName}的束腰外衣在腰部看起来有点紧。`);
						}
					} else if (slave.muscles > 30) {
						if (slave.boobs > 12000) {
							r.push(`在${his}巨大的乳房下，可以隐约看到${slave.slaveName}撕裂的腹肌。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的内衬几乎遮不住${his}分明的腹肌。`);
						} else {
							r.push(`${slave.slaveName}分明的腹肌完全藏在${his}制服下。`);
						}
					}
					break;
				case "a nice nurse outfit":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}难以置信的、极度膨胀的、${slave.inflationType}充盈的腹部使${his}未被遮盖的胸部分开。此外，${he}的左${his}裤子松开了，以给${his}过度充盈的腹部腾出更多空间，让它悬垂得更加巨大。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}那无法理解的、极度膨胀的、${slave.inflationType}填充的腹部。此外，${he}的左${his}裤子松开，以给${his}那过度膨胀的腹部腾出更多空间，使其悬垂得更加明显。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}那无法理解的、极度膨胀的、${slave.inflationType}填充的腹部上方。此外，${he}的左${his}裤子松开，以给${his}那过度膨胀的腹部腾出更多空间，使其悬垂得更加明显。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那无法理解的、极度膨胀的、植入物填充的腹部使${his}的未遮盖的乳房分开。此外，${he}的左${his}裤子松开，以给${his}那过度膨胀的植入物腾出更多空间，使其悬垂得更加明显。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}那难以理解的、极度膨胀的、充满植入物的腹部。此外，${he}的左${his}裤子解开，以给${his}那充满植入物的腹部腾出更多空间，让它悬垂得更加明显。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地覆盖在${his}那难以理解的、极度膨胀的、充满植入物的腹部上。此外，${he}的左${his}裤子解开，以给${his}那充满植入物的腹部腾出更多空间，让它悬垂得更加明显。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那难以理解的、极度膨胀的怀孕腹部使${his}的乳房暴露出来。此外，${he}的左${his}裤子解开，以给${his}那充满的子宫腾出它迫切需要的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}那无法理解的、极度膨胀的怀孕腹部。此外，${he}的左${his}裤子解开，以给${his}那充满的子宫提供急需的空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}那无法理解的、极度膨胀的怀孕腹部之上。此外，${he}的左${his}裤子解开，以给${his}那充满的子宫提供急需的空间。`);
							}
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那巨大的、充满${slave.inflationType}的腹部遮住了${his}未被覆盖的乳房。此外，${he}的左${his}裤子解开，以给${his}那极度膨胀的腹部提供更多空间来悬挂。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的手术服上衣远离${his}那充满${slave.inflationType}的庞大腹部。此外，${he}的左${his}裤子松开，为${his}那充满的腹部腾出更多空间，使其悬垂得更加明显。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地覆盖在${his}那充满${slave.inflationType}的庞大腹部上。此外，${he}的左${his}裤子松开，为${his}那充满的腹部腾出更多空间，使其悬垂得更加明显。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那充满植入物的庞大腹部使${his}的未遮盖的胸部分开。此外，${he}的左${his}裤子松开，为${his}那充满植入物的腹部腾出更多空间，使其悬垂得更加明显。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的手术服上衣远离${his}充满植入物的庞大腹部。此外，${he}的左${his}裤子解开，以给${his}充满植入物的腹部腾出更多空间，使其悬挂得非常明显。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地覆盖在${his}充满植入物的庞大腹部上。此外，${he}的左${his}裤子解开，以给${his}充满植入物的腹部腾出更多空间，使其悬挂得非常明显。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}充满植入物的怀孕腹部使${his}未遮盖的胸部分开。此外，${he}的左${his}裤子解开，以给${his}充满植入物的子宫腾出它迫切需要的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}那巨大的怀孕腹部。此外，${he}的左${his}裤子松开，以给${his}那充满的子宫提供急需的空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}那巨大的怀孕腹部之上。此外，${he}的左${his}裤子松开，以给${his}那充满的子宫提供急需的空间。`);
							}
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那巨大的${slave.inflationType}充满的腹部使${his}的裸露乳房分开。此外，${he}的左${his}裤子松开，以给${his}那充满的腹部提供更多空间，使其沉重地垂下。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的手术服上衣远离${his}那巨大的、充满${slave.inflationType}的腹部。此外，${he}的左${his}裤子松开，为${his}那臃肿的腹部腾出更多空间，使其沉重地垂下。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地覆盖在${his}那巨大的、充满${slave.inflationType}的腹部上。此外，${he}的左${his}裤子松开，为${his}那臃肿的腹部腾出更多空间，使其沉重地垂下。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}那充满植入物的巨大腹部使${his}的未遮盖的胸部分开。此外，${he}的左${his}裤子松开，为${his}那臃肿的植入物腾出更多空间，使其沉重地垂下。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的手术服上衣远离${his}充满巨大植入物的腹部。此外，${he}的左${his}裤子解开，以给${his}充满植入物的腹部更多空间垂挂。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}充满巨大植入物的腹部上方。此外，${he}的左${his}裤子解开，以给${his}充满植入物的腹部更多空间垂挂。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部使${his}未遮盖的胸部分开。此外，${he}的左${his}裤子解开，以给${his}充满的子宫所需的空间膨胀。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}巨大怀孕的腹部。此外，${he}的左${his}裤子解开，以给${his}充满的子宫提供膨胀所需的空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}巨大怀孕的腹部上方。此外，${he}的左${his}裤子解开，以给${his}充满的子宫提供膨胀所需的空间。`);
							}
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的${slave.inflationType}充满的腹部使${his}未遮盖的乳房分开。此外，${he}的左${his}裤子解开，以给${his}充满的腹部提供更多空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的擦洗顶部远离${his}巨大的${slave.inflationType}充满的腹部。此外，${he}的左${his}裤子解开，以给${his}膨胀的腹部更多空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣顶部温顺地位于${his}巨大的${slave.inflationType}充满的腹部上方。此外，${he}的左${his}裤子解开，以给${his}膨胀的腹部更多空间。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物充满的腹部使${his}未覆盖的胸部分开。此外，${he}的左${his}裤子解开，以给${his}膨胀的植入物更多空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}巨大的植入物填充的腹部。此外，${he}的左${his}裤子解开，以给${his}充满植入物的腹部更多空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}巨大的植入物填充的腹部上方。此外，${he}的左${his}裤子解开，以给${his}充满植入物的腹部更多空间。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部使${his}未覆盖的乳房分开。此外，${he}的左${his}裤子解开，以给${his}充满的子宫更多空间来生长。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}巨大的怀孕腹部。此外，${he}的左${his}裤子松开，以给${his}充满的子宫提供所需的空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}巨大的怀孕腹部上方。此外，${he}的左${his}裤子松开，以给${his}充满的子宫更多的空间来扩张。`);
							}
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的${slave.inflationType}充满的腹部使${his}未覆盖的乳房分开。此外，${he}的左${his}裤子松开，以给${his}充满的腹部更多的空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大胸部使${his}的手术服上衣远离${his}充满${slave.inflationType}的庞大腹部。此外，${he}的左${his}裤子松开，以给${his}的腹部提供更多空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}充满${slave.inflationType}的庞大腹部上方。此外，${he}的左${his}裤子松开，以给${his}的腹部提供更多空间。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}充满植入物的庞大腹部使${his}的未覆盖的胸部分开。此外，${he}的左${his}裤子松开，以给${his}的充满植入物的腹部提供更多空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}充满植入物的庞大腹部。此外，${he}的左${his}裤子解开，以给${his}充满植入物的部位更多空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}充满植入物的庞大腹部上方。此外，${he}的左${his}裤子解开，以给${his}充满植入物的部位更多空间。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕腹部使${his}未遮盖的乳房分开。此外，${he}的左${his}裤子解开，以给${his}充满的子宫更多空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的巨大乳房使${his}的手术服上衣远离${his}巨大的怀孕腹部。此外，${he}的左${his}裤子松开，以给${his}充满的子宫更多空间。`);
							} else {
								r.push(`${slave.slaveName}的手术服上衣温顺地位于${his}巨大的怀孕腹部上方。此外，${he}的左${his}裤子松开，以给${his}充满的子宫更多空间。`);
							}
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的${slave.inflationType}充满的腹部从${his}巨大的乳房之间探出。${He}发现由于${his}的腹部挡路，无法系紧${his}裤子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}'这身护士服若能遮住一半以上，倒也算得上保守 ${his} 胸部; ${his} 巨人 ${slave.inflationType}-饱胀的肚子从下方垂出来，从……处高高鼓起 ${his}解开的裤子。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，不过${his}巨大的${slave.inflationType}充满的腹部从${his}的上衣下露出来，迫使${him}不得不解开${his}裤子的扣子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的植入物填满的腹部从${his}巨大的胸部之间露了出来。${He}发现由于${his}的腹部挡着，无法系上${his}的裤子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住超过一半的${his}的乳房，就可以称为保守；${his}巨大的植入物填充的腹部从下面露出来，从${his}松开的裤子中鼓胀而出。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，不过${his}巨大的植入物填满的腹部从${his}的上衣下露了出来，迫使${him}不得不解开${his}的裤子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的巨大怀孕肚子从${his}巨大的乳房之间露出来。此外，${he}的左${his}裤子松开了，以给${his}充满的子宫腾出更多空间。`);
							} else if (slave.boobs > 4000) {
								r.push(`如果${slave.slaveName}的护士装能遮住更多［数字］个${his}的乳房，那就可以称之为保守；${his}巨大的怀孕腹部从下面露出来，从${his}松开的裤子中鼓胀而出。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，不过${his}巨大的怀孕肚子从${his}上衣下露出来，迫使${him}不得不松开${his}裤子。`);
							}
						}
					} else if (slave.weight > 190) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}极度肥胖的肚子部分被${his}巨大的乳房遮住；反过来，它又遮住了${his}的裤子。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的乳房，或许可以称得上保守；但${his}巨大的肥胖腹部却从衣服下垂出来，遮住了${his}的裤子。`);
						} else {
							r.push(`${slave.slaveName}的工作服上衣温顺地搭在${his}极其肥硕的腹部上。`);
						}
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕肚子稍微分开${his}巨大的乳房。${He}发现由于${his}的肚子挡着，无法系紧${his}裤子。`);
							} else if (slave.boobs > 4000) {
								r.push(`如果${slave.slaveName}的护士装能遮住更多［数字］个${his}的乳房，那就可以称之为保守；${his}巨大的怀孕腹部从下面露出来，从${his}松开的裤子中鼓胀而出。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，不过${his}巨大的怀孕肚子从${his}上衣下露出来，迫使${him}不得不解开${his}裤子的扣子。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的${slave.inflationType}充满的肚子稍微分开${his}巨大的乳房。${He}发现由于${his}肚子的阻碍，无法系上${his}裤子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}'这身护士服若能遮住一半以上，倒也算得上保守 ${his} 胸部; ${his} 巨大的 ${slave.inflationType}-饱胀的肚子从下方垂出来，从……处鼓起 ${his}解开的裤子。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，不过${his}巨大的${slave.inflationType}充满的肚子从${his}上衣下露出来，迫使${him}不得不解开${his}裤子的扣子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的巨大植入物填充的腹部略微分开${his}巨大的乳房。${He}发现由于${his}的腹部挡着，无法系紧${his}的裤子。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，或许可以称得上保守；但${his}巨大的植入物填充的腹部却从下面露了出来，从${his}松开的裤子中鼓鼓地露出来。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，尽管${his}巨大的植入物填充的腹部从${his}的上衣下露出来，迫使${him}不得不解开${his}的裤子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的怀孕肚子稍微分开${his}巨大的乳房。${He}发现由于${his}的肚子挡着，无法系紧${his}裤子。`);
							} else if (slave.boobs > 4000) {
								r.push(`如果${slave.slaveName}的护士装能遮住更多［数字］个${his}的乳房，那就可以称之为保守；${his}巨大的怀孕腹部从下面露出来，从${his}松开的裤子中鼓胀而出。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，不过${his}巨大的怀孕肚子从${his}上衣下露出来，迫使${him}不得不解开${his}裤子的扣子。`);
							}
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，或许可以称得上保守；${his}隆起的怀孕肚子从下面露出来，拉扯着${his}裤子上的纽扣。`);
							} else {
								r.push(`${slave.slaveName}的护士服几乎算得上保守，尽管${his}的大孕肚从${his}上衣下摆垂露出来，把${his}裤子上的纽扣绷得紧紧的。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的极度肿胀的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住超过一半的${his}的胸部，或许可以称得上保守；${his}巨大的隆起腹部从下面露出来，遮住了${his}的裤子。`);
							} else {
								r.push(`${slave.slaveName}的护士服几乎算得上保守，不过${his}极度肿胀的肚子从${his}上衣下耷拉出来，遮住了${his}长裤。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}巨大的充满植入物的腹部被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住超过一半的${his}的乳房，就可以称为保守；${his}巨大的植入物填充的腹部从下面露出来，拉紧了${his}裤子上的纽扣。`);
							} else {
								r.push(`${slave.slaveName}的护士服几乎算得上保守，但${his}因植入物而鼓胀的巨大肚子从${his}上衣下摆垂露出来，把${his}裤子上的纽扣绷得紧紧的。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的大怀孕腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，或许可以称得上保守；${his}隆起的怀孕肚子从下面露出来，拉扯着${his}裤子上的纽扣。`);
							} else {
								r.push(`${slave.slaveName}的护士服几乎算得上保守，尽管${his}的大孕肚从${his}上衣下摆垂露出来，把${his}裤子上的纽扣绷得紧紧的。`);
							}
						}
					} else if (slave.weight > 160) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}巨大的肥胖腹部大部分被${his}巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的乳房，或许可以称得上保守；但${his}巨大的肥胖腹部却从衣服下垂出来，遮住了${his}的裤子。`);
						} else {
							r.push(`${slave.slaveName}的护士服几乎算得上保守，不过${his}极其肥胖的肚子从${his}上衣下自由垂出，遮住了${his}长裤。`);
						}
					} else if (slave.weight > 130) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 的大肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，就可以被称为保守；但${his}硕大的肥胖腹部却从衣服下垂出来，遮住了${his}的裤子。`);
						} else {
							r.push(`${slave.slaveName}的护士服几乎算得上保守，不过${his}肥大的肚子从${his}上衣下自由垂出，遮住了${his}长裤。`);
						}
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，或许可以称得上保守；但${his}怀孕的腹部却从下面露了出来，略微遮住了${his}的裤子。`);
							} else {
								r.push(`${slave.slaveName}的护士服几乎算得上保守，只是${his}孕肚从${his}上衣下鼓出，略微遮住了${his}裤子。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}摇晃的${slave.inflationType}填充的腹部被${his}巨大的胸部所遮盖。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}'这身护士服若能遮住一半以上，倒也算得上保守 ${his} 胸部; ${his} 摆动的 ${slave.inflationType}-饱胀的肚腹从下方凸出，略微遮住 ${his} 裤子。`);
							} else {
								r.push(`${slave.slaveName}的护士装几乎很保守，尽管${his}摇晃的${slave.inflationType}-填充物从${his}的上衣下露出来，略微遮住了${his}的裤子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物填充的腹部被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的乳房，或许可以称得上保守；但${his}植入物填充的腹部却从衣服下垂出来，略微遮住了${his}的裤子。`);
							} else {
								r.push(`${slave.slaveName}的护士服几乎算得上保守，尽管${his}那塞满植入物的腹部从${his}上衣下方垂出，略微遮住了${his}的长裤。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的怀孕肚子被${his}的巨大乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，或许可以称得上保守；但${his}怀孕的腹部却从下面露了出来，略微遮住了${his}的裤子。`);
							} else {
								r.push(`${slave.slaveName}的护士服几乎算得上保守，只是${his}孕肚从${his}上衣下鼓出，略微遮住了${his}裤子。`);
							}
						}
					} else if (slave.weight > 95) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，就可以称之为保守；${his}肥胖的腹部则从下面露出来，遮住了${his}的裤子。`);
						} else {
							r.push(`${slave.slaveName}的护士服几乎算得上保守，只是${his}肥胖的肚子从${his}上衣下自由垂出，遮住了${his}裤子。`);
						}
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的小而怀孕的腹部被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住一半以上的${his}的乳房，就可以称为保守；${his}的小怀孕腹部完全暴露出来。`);
							} else {
								r.push(`${slave.slaveName} 的护士服几乎算得上保守，它完全遮住了${his}小小的孕肚。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName}的${slave.inflationType}肿胀的肚子被${his}巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，或许可以称为保守；而${his}那${slave.inflationType}-肿胀的腹部则完全暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的护士装近乎保守，完全遮住了${his}因${slave.inflationType}而鼓胀的腹部。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 的植入物使腹部圆润，被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住一半以上的${his}的乳房，就可以称为保守；${his}植入物圆润的腹部完全暴露出来。`);
							} else {
								r.push(`${slave.slaveName} 的护士服几乎算得上保守，它完全遮住了${his}被植入物撑圆的肚子。`);
							}
						} else {
							if (slave.boobs > 12000) {
								r.push(`${slave.slaveName} 逐渐隆起的肚子被 ${his} 巨大的乳房遮住了。`);
							} else if (slave.boobs > 4000) {
								r.push(`${slave.slaveName}的护士装如果能遮住超过一半的${his}的乳房，就可以被称为保守；但${his}正在增长的腹部完全暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的护士服近乎保守，完全遮住了${his}日渐隆起的肚子。`);
							}
						}
					} else if (slave.weight > 30) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName} 胖乎乎的肚子被 ${his} 巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的护士装如果能遮住超过一半的${his}的乳房，就可以称为保守；${his}的丰满腹部完全暴露出来，垂挂在${his}裤子的腰部上方。`);
						} else {
							r.push(`${slave.slaveName}的护士服几乎算得上保守，它完全遮住了${his}圆胖的腹部；不过也确实遮住了${his}长裤的顶部。`);
						}
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}略微肿胀的腹部被${his}巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName}的护士装如果能遮住${his}超过一半的胸部，或许可以称得上保守；但${his}略微肿胀的腹部清晰可见，从${his}的裤子上探出头来。`);
						} else {
							r.push(`${slave.slaveName}的护士服几乎算得上保守，不过${his}的裤子系得稍低，${his}的工作上衣紧紧贴着${his}下腹的微微隆起。`);
						}
					} else if (slave.muscles > 30) {
						if (slave.boobs > 12000) {
							r.push(`${slave.slaveName}的撕裂的腹肌大多被${his}巨大的乳房遮住了。`);
						} else if (slave.boobs > 4000) {
							r.push(`${slave.slaveName} 的护士装如果能遮住 ${his} 的乳房超过一半，就可以被称为保守；但 ${his} 被撕裂的腹肌完全暴露在所有人面前。`);
						} else {
							r.push(`${slave.slaveName}的护士服几乎算得上保守，不过几乎能透过${his}手术服上衣看出${his}分明的腹肌。`);
						}
					}
					break;
				case "a mini dress":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙是特别为如此危险地怀孕的${girl}量身定制的。它紧紧贴合${his}那巨大的、充满${slave.inflationType}的腹部，并将目光引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的迷你连衣裙专为容纳如此危险地大腹便便的 ${girl} 而定做。它紧紧贴在 ${his} 巨石般塞满植入物的肚子上，把视线直接引向 ${his} 凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙是特别为如此危险地怀孕的${girl}量身定制的。它紧紧贴合${his}那巨大的怀孕腹部，将目光引向${his}突出的肚脐、${him}体内生命明显的隆起，以及${his}紧绷腹部中每一次轻微的抽动。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙是特别为如此荒谬地怀孕的${girl}量身定制的。它紧紧贴合${his}那庞大的、充满${slave.inflationType}的腹部，并将目光引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的迷你连衣裙专为容纳如此荒谬地大腹便便的 ${girl} 而定做。它紧紧贴在 ${his} 泰坦般巨大且塞满植入物的肚子上，把视线直接引向 ${his} 凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙是特别为如此荒谬地怀孕的${girl}量身定制的。它紧紧贴合着${his}巨大怀孕的腹部，吸引目光聚焦于${his}突出的肚脐、${him}内部生命隆起的部分，以及${his}内部每一次踢动和扭动所造成的紧绷中部。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙是特别为如此极度怀孕的${girl}量身定制的。它紧紧贴合${his}巨大无比的${slave.inflationType}充满的腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的迷你连衣裙专为容纳如此严重怀孕的 ${girl} 而定做。它紧紧贴在 ${his} 巨型且塞满植入物的肚子上，把视线直接引向 ${his} 凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙是特别为如此巨大怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦于${his}突出的肚脐、${him}内生命轮廓，以及${his}内不断挣扎扭动的每一次踢动。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大且充满${slave.inflationType}的腹部，并将目光引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的迷你连衣裙专为容纳如此极度怀孕的 ${girl} 而定做。它紧紧贴在 ${his} 庞大且塞满植入物的肚子上，把视线直接引向 ${his} 凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，将目光引向${his}突出的肚脐，并清楚地显示出${his}鼓胀的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大且充满${slave.inflationType}的腹部，并将目光引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的迷你连衣裙专为容纳如此极度怀孕的 ${girl} 而定做。它紧紧贴在 ${his} 巨大且塞满植入物的肚子上，把视线直接引向 ${his} 凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦于${his}突出的肚脐，并清楚地展示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}充满${slave.inflationType}的巨大腹部，并将目光引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你连衣裙经过特别剪裁，适合如此大腹便便的${girl}。它紧紧贴住${his}被植入物填满的硕大腹部，将目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦于${his}突出的肚脐，并清楚地展示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的迷你裙勉强包裹${his}极其肥胖的肚子，清楚显出${his}所有褶皱和赘肉。肥肉从${his}接缝处不断扩大的裂口中挤出来；这越来越麻烦，因为这套衣服必须频繁重新缝补。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}硕大的孕肚上，还时常上滑到足以露出${his}私处的位置。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}巨大、塞满${slave.inflationType}的肚子上，还常常卷得足够高，露出${his}的私处。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}装满植入物的巨大肚子上，还经常向上滑得足够高，露出${his}的私处。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}硕大的孕肚上，还时常上滑到足以露出${his}私处的位置。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的迷你连衣裙紧紧贴在${his}硕大的孕肚上，让裙子看起来比实际短得多。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你连衣裙勉强贴在${his}极度肿胀的肚子上，让裙子看起来比实际短得多。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙勉强贴在${his}装满植入物的大肚子上，让裙子看起来比实际短得多。`);
						} else {
							r.push(`${slave.slaveName}的迷你连衣裙紧紧贴在${his}硕大的孕肚上，让裙子看起来比实际短得多。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的迷你裙勉强贴在${his}极其肥胖的肚子上，清楚显出${his}所有的褶皱和赘肉层。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}大肥肚上，清楚显出${his}所有的褶皱和赘肉层。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的迷你连衣裙紧紧贴在${his}怀孕的肚子上。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的超短连衣裙紧紧贴在${his}因充满${slave.inflationType}而颤动的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}装满植入物的肚子上。`);
						} else {
							r.push(`${slave.slaveName}的迷你连衣裙紧紧贴在${his}怀孕的肚子上。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的迷你裙紧贴在${his}肥肚子上，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}微微隆起的孕肚上。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你连衣裙紧紧贴在${his}因${slave.inflationType}而胀大的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}因植入物而圆鼓的肚子上。`);
						} else {
							r.push(`${slave.slaveName}的迷你连衣裙紧紧贴在${his}日渐隆起的肚子上。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的迷你裙紧贴在${his}微胖的肚子上，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的迷你连衣裙紧紧贴着${his}的肚子，清楚显出${his}肚脐下方微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的迷你连衣裙紧紧贴着${his}线条分明的腹肌，清晰展现出${his}六块腹肌。`);
					}
					break;
				case "lederhosen":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衣是特别定制的，以适应如此危险怀孕的${girl}。它紧紧贴合${his}那巨大的、充满${slave.inflationType}的腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣经过特别剪裁，适合如此危险地怀着身孕的${girl}。它紧紧贴住${his}被植入物填满的整块巨腹，将目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的衬衣是特别定制的，以适应如此危险怀孕的${girl}。它紧紧贴合${his}那巨大的怀孕腹部，将目光引向${his}突出的肚脐、${him}体内正在生长的生命的明显隆起，以及${his}紧绷腹部中的每一次轻微抽动。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衣是特别定制的，以适应如此荒谬怀孕的${girl}。它紧紧贴合${his}那庞大的、充满${slave.inflationType}的腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣经过特别剪裁，以适应肚子大得离谱的${girl}。它紧紧贴在${his}无比庞大、装满植入物的肚子上，把视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的衬衣是特别定制的，以适应${girl}那荒谬地怀孕的身躯。它紧紧贴合着${his}巨大隆起的怀孕腹部，吸引着目光聚焦于${his}突出的肚脐、${him}内部生命隆起的部分，以及${his}内部每一次踢动和扭动所造成的紧张中部。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衣是特别定制的，以适应如此极度怀孕的${girl}。它紧紧贴合${his}巨大且${slave.inflationType}充盈的腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣经过特别剪裁，以适应腹部大得惊人的${girl}。它紧紧贴在${his}极其巨大、装满植入物的肚子上，把视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的衬衣是特别为如此巨大怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦于${his}突出的肚脐、${him}内生命轮廓，以及${his}内不断挣扎扭动的每一次踢动。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衣是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大而充满${slave.inflationType}的腹部，将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣经过特别剪裁，以适应如此巨大孕肚的${girl}。它紧紧贴在${his}庞大、装满植入物的肚子上，把视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的衬衣是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大而怀孕的腹部，将目光引向${his}突出的肚脐，并清楚地显示出${his}鼓胀的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衣是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大而充满${slave.inflationType}的腹部，将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣经过特别剪裁，以适应如此巨大孕肚的${girl}。它紧紧贴在${his}装满植入物的巨大肚子上，把视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的衬衣是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，将目光引向${his}突出的肚脐，并清楚地显示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衣是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}充满${slave.inflationType}的巨大腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣经过特别剪裁，以贴合如此孕态十足的${girl}。它紧贴着${his}塞满植入物的巨大肚子，将视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的衬衣是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，将目光引向${his}突出的肚脐，并清楚地显示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的束腰外衣紧绷着，勉强包住${his}极其肥大的肚子，清晰显出所有${his}褶皱和赘肉。肥肉从${his}接缝处不断扩大的裂口中挤出来；这越来越麻烦，因为这套衣服必须频繁重新缝合。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴在${his}巨大的孕肚上，还经常往上卷得足够高，露出${his}私处。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的外衣紧紧贴在${his}被${slave.inflationType}填满的巨大肚子上，还经常向上卷起，露出${his}的私处。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴着${his}那塞满植入物的巨大肚子，还经常向上卷起很远，露出${his}的私处。`);
						} else {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴在${his}巨大的孕肚上，还经常往上卷得足够高，露出${his}私处。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴在${his}隆起的大孕肚上，显得比实际短了许多。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的束腰外衣勉强贴在${his}极度肿胀的肚子上，使它看起来比实际短得多。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的上衣几乎包不住${his}那塞满植入物的巨大肚子，使上衣看起来比实际短得多。`);
						} else {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴在${his}隆起的大孕肚上，显得比实际短了许多。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName} 的束腰外衣勉强贴在 ${his} 那极其肥胖的肚子上，清楚显出 ${his} 所有的褶皱和肉层。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName} 的束腰外衣紧紧贴在 ${his} 那肥大的肚子上，清楚显出 ${his} 所有的褶皱和肉层。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的束腰外衣紧贴着${his}孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴着${his}装满${slave.inflationType}、晃动的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴住${his}因植入物而鼓胀的腹部。`);
						} else {
							r.push(`${slave.slaveName}的束腰外衣紧贴着${his}孕肚。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的长袍紧贴${his}肥胖的肚子，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴住${his}微微隆起的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的短上衣紧紧贴在${his}因${slave.inflationType}而肿胀的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰外衣紧紧贴住${his}因植入物而圆隆的腹部。`);
						} else {
							r.push(`${slave.slaveName}的束腰外衣紧贴着${his}渐大的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的长袍紧贴${his}圆胖的肚子，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的外衣紧紧贴着${his}的肚子，清楚显出${his}肚脐下方微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的束腰外衣紧贴着${his}撕裂般的腹肌，清晰展现出${his}六块腹肌。`);
					}
					break;
				case "a long qipao":
				case "a biyelgee costume":
				case "a dirndl":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的礼服是特别定制的，以适应如此危险地怀孕的${girl}。它紧紧贴合${his}那巨大的、充满${slave.inflationType}的腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙经过特别剪裁，适合如此危险地怀着身孕的${girl}。它紧紧贴住${his}被植入物填满的整块巨腹，将目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的礼服是特别定制的，以适应如此危险地怀孕的${girl}。它紧紧贴合${his}那巨大的怀孕腹部，将目光引向${his}突出的肚脐、${him}体内生命明显的隆起，以及${his}紧绷腹部中每一次轻微的抽动。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的礼服是特别定制的，以适应如此荒谬地怀孕的${girl}。它紧紧贴合${his}那庞大的、充满${slave.inflationType}的腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙经过特别剪裁，适合大得离谱地怀着身孕的${girl}。它紧紧贴住${his}被植入物填满的无比巨大腹部，将目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的礼服是特别为如此荒谬地怀孕的${girl}量身定制的。它紧紧贴合${his}巨大隆起的怀孕腹部，吸引目光聚焦于${his}突出的肚脐、${him}内部生命隆起的部分，以及${his}内部每一次踢动和扭动所造成的腹部紧张感。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的礼服是特别为如此极度怀孕的${girl}量身定制的。它紧紧贴合${his}巨大无比的、充满${slave.inflationType}的腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙经过特别剪裁，适合大腹便便到惊人程度的${girl}。它紧紧贴住${his}被植入物填满的硕大腹部，将目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的礼服是特别为如此巨大怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦于${his}突出的肚脐、${him}内生命轮廓，以及${his}内不断挣扎扭动的每一次踢动。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的礼服是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大且充满${slave.inflationType}的腹部，并将目光引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙经过特别剪裁，适合肚子大得惊人的${girl}。它紧紧贴住${his}被植入物填满的庞大腹部，将目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的礼服是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大怀孕的腹部，将目光引向${his}突出的肚脐，并清楚地显示出${his}鼓胀的腹部里每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的礼服是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大且充满${slave.inflationType}的腹部，并将目光引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙经过特别剪裁，适合肚子大得惊人的${girl}。它紧紧贴住${his}被植入物填满的巨大腹部，将目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的礼服是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，将目光引向${his}突出的肚脐，并清楚地展示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的礼服是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}充满${slave.inflationType}的巨大腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙经过特别剪裁，以贴合如此孕态十足的${girl}。它紧贴着${his}塞满植入物的巨大肚子，将视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的礼服是特别为如此怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，将目光引向${his}突出的肚脐，并清楚地展示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的连衣裙紧绷着，勉强包住${his}极其肥大的肚子，清晰显出所有${his}褶皱和赘肉。肥肉从${his}接缝处不断扩大的裂口中挤出来；这越来越麻烦，因为这套衣服必须频繁重新缝合。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}巨大的孕肚上，还经常向上卷起，露出${his}的私处。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙紧紧贴着${his}被${slave.inflationType}灌满的巨大肚子，还常常上滑到足以露出${his}私处。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}塞满植入物的巨大肚子上，还经常往上滑得足够高，露出${his}私处。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}巨大的孕肚上，还经常向上卷起，露出${his}的私处。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}怀孕的大肚子上，使它看起来比实际短得多。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙勉强贴在${his}极度肿胀的肚子上，使它看起来比实际短得多。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙勉强贴在${his}塞满巨大植入物的肚子上，使裙子看起来比实际短得多。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}怀孕的大肚子上，使它看起来比实际短得多。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的连衣裙勉强贴在${his}极其肥胖的肚子上，清楚显出${his}所有褶皱和赘肉。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的连衣裙紧贴在${his}肥大的肚子上，清楚显出${his}所有褶皱和赘肉。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的连衣裙紧贴在${his}怀孕的腹部上。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}晃动的、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的裙子紧贴着${his}塞满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙紧贴在${his}怀孕的腹部上。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}肥胖的肚子上，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的裙子紧贴着${his}微隆的小孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}${slave.inflationType}胀大的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的裙子紧贴着${his}植入物撑圆的肚子。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙紧贴在${his}日渐隆起的腹部上。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的连衣裙紧紧贴在${his}微胖的肚子上，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的连衣裙紧紧裹住${his}的肚子，清楚显现出${his}肚脐下方微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的裙子紧紧贴合${his}线条分明的腹肌，清晰展现${his}六块腹肌。`);
					}
					break;
				case "battlearmor":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`传统战斗装甲在面对${slave.slaveName}那无法理解的、极度肿胀的、充满${slave.inflationType}的腹部时将毫无用处。相反，${he}穿戴的装甲更适于保护一辆工业油罐车而非人类，配有专门设计的内部机械框架，旨在将物理打击的冲击力从${his}那危险高压的${slave.inflationType}中转移开，并配有特殊接口以优化移动辅助设备的价值。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`传统战斗装甲在${slave.slaveName}那深不可测、极度膨胀、塞满植入物的腹部上毫无用处。相反，${he}穿着的装甲更适合保护工业罐车而非人类，配有内部机械框架，旨在将物理打击的冲击从${his}危险加压的植入物上引开，并有特殊接口以优化行动辅助装置的价值。`);
						} else {
							r.push(`传统战斗装甲对${slave.slaveName}那深不可测、极度膨胀的孕肚毫无用处。相反，${he}穿着的装甲更适合保护工业油罐车，而不是人类，配有内部机械框架，旨在将物理打击的冲击从${his}处于危险高压状态的子宫和无数蠕动中的孩子身上引开，还有特殊接口以最大化辅助移动设备的价值。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的装甲是专门为其危险怀孕的${girl}量身定制的。它紧紧贴合${his}那巨大的、充满${slave.inflationType}的腹部，将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得如此危险的${girl}。它紧紧贴住${his}塞满植入物的硕大肚子，把目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的装甲是专门为其危险怀孕的${girl}量身定制的。它紧紧贴合${his}那巨大的怀孕腹部，将目光引向${his}突出的肚脐、${him}体内生命明显的隆起，以及${his}紧绷腹部中每一次轻微的抽动。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲是特别为如此夸张怀孕的${girl}量身打造的。它紧紧贴合${his}巨大无比的${slave.inflationType}充满的腹部，将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得离谱的${girl}。它紧紧贴住${his}塞满植入物的无比巨大肚子，把目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的盔甲是特别为如此夸张怀孕的${girl}量身打造的。它紧紧贴合${his}巨大无比的怀孕腹部，将目光引向${his}突出的肚脐、${him}内部生命成长的隆起，以及${his}内部每一次踢动和扭动所造成的紧张腹部。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲是特别为如此极度怀孕的${girl}量身打造的。它紧紧贴合${his}巨大无比的${slave.inflationType}充满的腹部，将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得极其巨大的${girl}。它紧紧贴住${his}塞满植入物的极大肚子，把目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的盔甲是特别为如此巨大怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦于${his}突出的肚脐、${him}内生命轮廓以及${his}紧张的中部每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲是特别为如此极度怀孕的${girl}量身定制的。它紧紧贴合${his}充满${slave.inflationType}的巨大腹部，并将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得极大的${girl}。它紧紧贴住${his}塞满植入物的庞大肚子，把目光直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的盔甲是特别为如此极度怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦于${his}突出的肚脐，并清晰地展示${his}隆起中部每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲是特别为如此怀孕的${girl}量身打造的。它紧紧贴合${his}巨大而充满${slave.inflationType}的腹部，将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得极大的${girl}。在超重型护甲之下，只勉强显出${his}塞满${his}的庞大肚子的一丝轮廓。`);
						} else {
							r.push(`${slave.slaveName}的盔甲是特别为如此怀孕的${girl}量身打造的。它紧紧贴合${his}巨大的怀孕腹部，将目光引向${his}突出的肚脐，并清楚地显示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲是特别为如此怀孕的${girl}量身打造的。它紧紧贴合${his}巨大而充满${slave.inflationType}的腹部，将目光直接引向${his}突出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲经过特别裁剪，以适应如此大腹便便的${girl}。它紧紧贴合${his}那巨大的、装满植入物的肚子，并把视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的盔甲是特别为这样怀孕的${girl}量身定制的。它紧紧贴合${his}巨大的怀孕腹部，吸引目光聚焦在${his}突出的肚脐，并清楚地展示出${his}隆起的腹部中每一次踢动和扭动。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的盔甲紧绷着，勉强包住${his}极其肥大的肚子，清晰显出所有${his}褶皱和赘肉。肥肉从${his}接缝处不断扩大的裂口中挤出来；这越来越麻烦，因为这套装备必须频繁重新缝合。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的盔甲紧紧贴在${his}巨大的孕肚上，还经常上滑到足以露出${his}私处的程度。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲紧紧贴在${his}巨大的、被${slave.inflationType}填满的肚子上，还经常上移得足够高，露出${his}的私处。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲紧紧贴在${his}塞满植入物的巨大肚子上，并且经常上移得足以露出${his}私处。`);
						} else {
							r.push(`${slave.slaveName}的盔甲紧紧贴在${his}巨大的孕肚上，还经常上滑到足以露出${his}私处的程度。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的盔甲紧紧贴在${his}的大孕肚上，使它看起来比实际短得多。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲勉强绷在${his}极度肿胀的肚子上，使它看起来比实际短得多。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲勉强贴在${his}塞满植入物的巨大肚子上，使盔甲显得比实际短得多。`);
						} else {
							r.push(`${slave.slaveName}的盔甲紧紧贴在${his}的大孕肚上，使它看起来比实际短得多。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的盔甲勉强贴在${his}极其肥胖的肚子上，清晰地显出${his}所有褶皱和赘肉。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的盔甲紧紧贴在${his}肥胖的大肚子上，清晰地显出${his}所有褶皱和赘肉。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的护甲紧紧贴在${his}怀孕的腹部上。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲紧紧贴着${his}那晃动的、装满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲紧紧贴着${his}装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}的护甲紧紧贴在${his}怀孕的腹部上。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的装甲紧紧贴在${his}肥胖的腹部上，清楚地显出每一道褶皱和肉卷。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的盔甲紧紧贴着${his}微微凸起的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲紧紧贴在${his}因${slave.inflationType}而胀大的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲紧紧贴着${his}因植入物而隆起的肚子。`);
						} else {
							r.push(`${slave.slaveName}的护甲紧紧贴在${his}隆起的腹部上。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的装甲紧紧贴在${his}微胖的腹部上，清楚地显出每一道褶皱和肉卷。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的盔甲紧紧贴在${his}的腹部，清楚显出${his}肚脐下方轻微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的盔甲紧紧贴着${his}线条分明的腹肌，清晰展现出${his}六块腹肌。`);
					}
					break;
				case "Imperial Plate":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`普通的帝国板甲在${slave.slaveName}无法估量的、极度肿胀的、充满${slave.inflationType}的腹部上毫无用处。相反，${he}穿戴的盔甲更适合保护一台工业车辆而非人类，配有专门设计的内部机械框架，旨在将物理打击的冲击力从${his}危险加压的${slave.inflationType}转移开，并配有特殊接口以优化移动辅助设备的价值。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`标准帝国板甲根本无法抵御 ${slave.slaveName} 那令人作呕、肿胀得几乎要爆开、塞满了各种植入物的腹部。相反，${he} 穿着的是一套专为保护重型工业机械而设计的装甲，其内部的机械框架能够将所有外来的撞击力量巧妙地引导开，避开 ${his} 那个被高压液体撑得鼓胀、随时可能破裂的植入物。装甲上还配备了各种特殊接口，用以最大化地利用那些辅助行动的装置，让这个臃肿不堪的躯体仍能勉强维持移动。`);
						} else {
							r.push(`普通的帝国板甲根本无法抵御${slave.slaveName}那令人作呕、肿胀得仿佛即将爆裂的怀孕腹部。因此，${he}穿戴的铠甲更像是为一台工业车辆设计的，而非人类，其内部嵌有复杂的机械骨架，专门用来将外力的冲击从${his}那充满高压、几乎要撑破的子宫和成群蠕动、不断扭动的胎儿身上转移开。铠甲还配备了特殊的接口，确保各种移动辅助装置能最大限度地发挥效用，让那些不断挣扎、发出哭声的胎儿在母亲体内被牢牢束缚，无法动弹，只能忍受着母亲腹部每一次因外力撞击而剧烈震颤带来的痛苦。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得如此危险的${girl}。在超重型护甲之下，只勉强显出${his}塞满${slave.inflationType}的硕大肚子的一丝轮廓。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲经过专门裁剪，以适配如此危险地怀孕的${girl}。在超重型盔甲下，它仅隐约显露出${his}肿胀腹部的痕迹。`);
						} else {
							r.push(`${slave.slaveName} 的盔甲是专门定制的，以贴合如此危险地怀孕的${girl}。在超重型盔甲下，仅能隐约看出${his} 那巨大孕肚的一点轮廓。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得离谱的${girl}。在超重型护甲之下，只勉强显出${his}塞满${slave.inflationType}的无比巨大肚子的一丝轮廓。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲经过特别裁剪，以适应如此荒诞般大腹便便的${girl}。它仅隐约显露出超重盔甲下${his}那泰坦般巨大的、装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}的盔甲经过特别裁剪，以适应如此荒诞般大腹便便的${girl}。它仅隐约显露出超重盔甲下${his}那泰坦般巨大的孕肚${him}。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得极其巨大的${girl}。在超重型护甲之下，只勉强显出${his}塞满${slave.inflationType}的极大肚子的一丝轮廓。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲经过特别裁剪，以适应如此极其大腹便便的${girl}。它仅隐约显露出超重盔甲下${his}那巨大的、装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName} 的盔甲是专门定制的，以贴合怀孕得极其沉重的${girl}。在超重型盔甲下，仅能隐约看出${his} 那硕大无比的孕肚的一点轮廓。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得极大的${girl}。它紧紧贴住${his}塞满植入物的巨大肚子，把目光直接引向${slave.inflationType}凸出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲经过特别裁剪，以适应如此极度大腹便便的${girl}。它仅隐约显露出超重盔甲下${his}那硕大的、装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName} 的盔甲是专门定制的，以贴合怀孕得如此沉重的${girl}。在超重型盔甲下，仅能隐约看出${his} 那庞大孕肚的一点轮廓。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的护甲经过专门裁剪，以贴合怀得极大的${girl}。在超重型护甲之下，只勉强显出${his}塞满${slave.inflationType}的巨大肚子的一丝轮廓。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲经过特别裁剪，以适应如此极度大腹便便的${girl}。它仅隐约显露出超重盔甲下${his}那巨大的、装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName} 的盔甲是专门定制的，以贴合怀孕得如此沉重的${girl}。在超重型盔甲下，仅能隐约看出${his} 那巨型孕肚的一点轮廓。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲经过特别裁剪，以适应如此大腹便便的${girl}。它仅隐约显露出超重盔甲下${his}那巨大的、装满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的盔甲是专门定制的，以贴合怀孕得如此沉重的${girl}。在超重型盔甲下，仅能隐约看出${his} 那塞满植入物的巨大肚子的一点轮廓。`);
						} else {
							r.push(`${slave.slaveName}的盔甲经过专门裁剪，以适配如此怀孕的${girl}。在超重型盔甲下，它仅隐约显露出${his}巨大孕肚的痕迹。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的盔甲紧绷着，勉强包住${his}极其肥大的肚子，清晰显出所有${his}褶皱和赘肉。肥肉从${his}接缝处不断扩大的裂口中挤出来；这越来越麻烦，因为这套装备必须频繁重新缝合。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的盔甲仅能隐约显出超重型盔甲下${his}巨大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的超重型盔甲下仅隐约露出${his}塞满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲在超重型盔甲之下仅仅隐约露出一丝${his}那塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的盔甲仅能隐约显出超重型盔甲下${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的盔甲只勉强显出一丝${his}大孕肚，使盔甲看起来比实际短得多。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲勉强绷在${his}极度肿胀的肚子上，使它看起来比实际短得多。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲勉强贴在${his}塞满植入物的巨大肚子上，使盔甲显得比实际短得多。`);
						} else {
							r.push(`${slave.slaveName}的盔甲只勉强显出一丝${his}大孕肚，使盔甲看起来比实际短得多。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的盔甲勉强贴在${his}极其肥胖的肚子上，清晰地显出${his}所有褶皱和赘肉。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的盔甲仅隐约露出${his}肥胖大肚子的一丝痕迹，却清楚显出${his}所有褶皱和肉层。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的盔甲只隐约显出${his}怀孕的肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的装甲仅仅隐约显露出${his}颤动的、填满${slave.inflationType}的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的护甲下几乎隐约透出一丝${his}那填满植入物的腹部。`);
						} else {
							r.push(`${slave.slaveName}的盔甲只隐约显出${his}怀孕的肚子。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的盔甲仅能隐约显出${his}肥胖肚子的轮廓，每一道褶皱和赘肉都清晰可见。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的盔甲仅隐约显露出${his}微微隆起的小孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的盔甲勉强显出${his}因${slave.inflationType}而肿胀的肚子的些许轮廓。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的盔甲勉强透出一丝${his}因植入体而圆隆的腹部。`);
						} else {
							r.push(`${slave.slaveName}的盔甲只隐约显出${his}微微隆起的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的超重型盔甲只能勉强看出${his}底下圆胖的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 的超重型盔甲只能勉强看出厚重甲板下 ${his} 肚子的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的超重型装甲也无法掩盖${his}那线条分明的腹肌，暗示着工业厚板下藏着强健的${his}六块腹肌。`);
					}
					break;
				case "kitty lingerie":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大无比、塞满${slave.inflationType}的肚子完全遮住了${his}的丝绸内裤，并充分利用毫无束缚这一点，鼓得极其夸张。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的庞然巨肚完全遮住了${his}的丝绸内裤，并充分利用没有束缚的自由，极其夸张地鼓出来。`);
						} else {
							r.push(`${slave.slaveName}那巨石般隆起的孕肚完全遮住了${his}丝绸内裤。${His}裸露的腹部中段为${his}孩子们提供了他们急需的继续生长的空间。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨大肚子完全遮住了${his}的丝绸内裤，并充分利用毫无束缚这一点，鼓得极其巨大。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那填满植入物的巨大肚子完全遮住了${his}的丝绸内裤，并趁着毫无束缚大肆鼓起。`);
						} else {
							r.push(`${slave.slaveName}硕大无比的孕肚完全遮住了${his}丝绸内裤。${His}孩子们非常喜欢${his}裸露腹部所给予的空间，在狭窄的禁锢中快乐地扭动着。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}灌满${slave.inflationType}的庞大肚子完全遮住${his}丝绸内裤，并充分利用自由沉沉垂下。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大无比、塞满植入物的肚子完全遮住了${his}的丝绸内裤，并充分利用自由垂坠的优势，沉甸甸地垂下。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}的丝绸内裤。${His}的孩子们很喜欢${his}露出的腹部所带来的空间。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、塞满${slave.inflationType}的肚子完全遮住了${his}的丝绸内裤，并充分利用这份自由，沉甸甸地垂着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子完全遮住了${his}丝绸内裤，并充分利用自由，沉甸甸地垂着。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}丝绸内裤，并充分利用这份自由尽情隆起。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大、填满${slave.inflationType}的肚子遮住了${his}丝绸内裤，并从${his}身体上沉重地鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的、装满植入物的肚子遮住了${his}的丝绸内裤，沉甸甸地从${his}身体上鼓出。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚遮住了${his}的丝绸内裤，并沉甸甸地从${his}的身体上凸出。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥胖的腹部遮住了${his}丝绸内裤。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚几乎遮住了${his}丝绸内裤。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装满${slave.inflationType}的巨大肚子几乎遮住了${his}丝绸内裤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}填满植入物的巨大肚子几乎遮住了${his}的丝质内裤。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚几乎遮住了${his}丝绸内裤。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚遮住了${his}丝绸内裤的大半。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那装满${slave.inflationType}的大肚子遮住了${his}丝绸内裤的大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物填满的大肚子遮住${his}丝绸内裤的大部分。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚遮住了${his}丝绸内裤的大半。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥大的肚子遮住了${his}丝质内裤的上缘。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}又大又肥的肚子遮住了${his}丝绸内裤的上缘。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚遮住了${his}真丝内裤上的猫耳布料装饰。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那被${slave.inflationType}撑满的肚子挡住了${his}丝绸内裤上的布制猫耳。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的腹部遮住了${his}丝绸内裤上的布制猫耳。`);
						} else {
							r.push(`${slave.slaveName}的孕肚遮住了${his}真丝内裤上的猫耳布料装饰。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子遮住了${his}丝绸内裤上的布制猫耳。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微隆的孕肚在${his}丝绸内裤上方鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而胀起的肚子搭在${his}丝绸内裤上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓的肚子在${his}丝绸内裤上方隆起。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的腹部从${his}的丝绸内裤上方鼓出。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的小腹悬在${his}的丝绸内裤上方。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 的丝质内裤正好位于${his}下腹微微隆起处的下方。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}结实的腹肌醒目地展露在众人眼前。`);
					}
					break;
				case "a monokini":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大无比、塞满${slave.inflationType}的肚子从${his}的单件泳衣上方鼓出来，泳衣已被这团隆起完全推下去。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`连体泳衣被肚子的重量完全推了下去，${slave.slaveName}装满植入物的庞然巨肚从${his}的连体泳衣上方鼓出。`);
						} else {
							r.push(`${slave.slaveName}的连体泳衣将${his}庞大隆起的孕肚里每一次踢动和翻动都展露无遗。${His}庞大扭动的肚子从泳衣上缘鼓出来，泳衣已被这团重量压了下去。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那填满${slave.inflationType}的庞大肚腹把${his}连体泳衣的前襟压了下去，让${his}的肚腹大半裸露在外。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨型肚子把${his}单肩泳衣的前襟压了下去，让${his}肚子大半裸露在外。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚把${his}连体泳衣的前襟压了下去，使${his}肚子大半裸露在外。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体泳衣只能遮住${his}那塞满${slave.inflationType}的巨大腹部的一小部分，腹部搁在泳衣上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体泳衣只能遮住${his}装满植入物的巨大肚子的一小部分，肚子搁在泳衣上方。`);
						} else {
							r.push(`${slave.slaveName}的连体泳衣只能遮住${his}巨大孕肚的一小部分，孕肚搭在泳衣上方。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体泳衣展现出${his}巨大的、塞满${slave.inflationType}的肚子有多么庞大。泳衣已被推到${his}凸出的肚脐下方很远的位置。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的单片泳衣展现出${his}塞满植入物的庞大肚子的庞然体积。泳衣已被挤到${his}凸起肚脐远下方的位置。`);
						} else {
							r.push(`${slave.slaveName}的单片泳衣展现出${his}庞大孕肚里的每一次踢动和胎动。泳衣已被挤到${his}凸起肚脐远下方的位置。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的单片泳衣展现出${his}塞满${slave.inflationType}的巨大肚子的庞然体积。泳衣已被挤到${his}凸起肚脐下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的单片泳装凸显出${his}那塞满植入物、硕大无比的腹部。泳衣已被褪到${his}外凸的肚脐下方。`);
						} else {
							r.push(`${slave.slaveName}的连体泳衣展现着${his}巨大孕肚里的每一次胎动。泳衣已被推到${his}外凸的肚脐下方。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体泳衣展现出${his}硕大的、塞满${slave.inflationType}的肚子有多么庞大。泳衣已被推到${his}凸出的肚脐正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的单片泳衣展现出${his}塞满植入物的巨大肚子的庞然体积。泳衣已被挤到${his}凸起肚脐的正下方。`);
						} else {
							r.push(`${slave.slaveName}的单片泳衣展现出${his}巨大孕肚里的每一次踢动和胎动。泳衣已被挤到${his}凸起肚脐的正下方。`);
						}
					} else if (slave.weight > 190) {
						r.push(`. ${slave.slaveName}的连体泳衣展现出${his}巨大肥肚里每一丝晃动和颤动。面料紧紧贴在${his}深深的褶皱和赘肉上，这些肉从服装上缘溢了出来。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的单件泳衣展现出${his}大孕肚的弧线。泳衣已被往下推到${his}凸出的肚脐上方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的连体泳衣遮住${his}颤抖的、装满${slave.inflationType}的肚子不到一半。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体泳衣遮不住${his}塞满植入物的肚子的一半。`);
						} else {
							r.push(`${slave.slaveName}的单片泳衣展现出${his}硕大孕肚里的每一次踢动和胎动。泳衣已被挤到${his}凸起肚脐的正上方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的连体泳衣只遮住了${his}孕肚的一半。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的单件泳衣只遮住了${his}因充满${slave.inflationType}而颤动的肚子的一半。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体泳衣只遮住了${his}因植入物而饱满的腹部的一半。`);
						} else {
							r.push(`${slave.slaveName}的连体泳衣只遮住了${his}孕肚的一半。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的连体泳衣紧紧贴在${his}极其肥胖的肚子上，清晰显出那团赘肉的每一道褶皱、每一层堆叠和每一次晃动。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的连体泳衣紧贴在${his}肥大的肚子上，清晰展现每一道褶皱和赘肉。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的连体泳衣遮住了${his}孕肚的大部分。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体泳衣遮住了${his}${slave.inflationType}隆起的小腹大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体泳衣遮住了${his}因植入物而鼓起的肚子的大部分。`);
						} else {
							r.push(`${slave.slaveName}的连体泳衣遮住了${his}孕肚的大部分。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的连体泳衣紧紧贴在${his}肥胖的腹部上，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的连体泳衣完全遮住了${his}微微隆起的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体泳衣盖住了${his}整个因${slave.inflationType}而胀起的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体泳衣完全遮住了${his}因植入物而鼓起的肚子。`);
						} else {
							r.push(`${slave.slaveName}的连体泳衣完全遮住了${his}日益隆起的腹部。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName} 的连体泳衣紧贴着${his}丰满的肚子，清晰地显露出每一道褶皱和赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的连体泳衣被${his}的肚子微微撑圆。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的连体泳衣遮住了${his}结实腹肌的大部分。`);
					}
					break;
				case "an apron":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 放弃了系 ${his} 围裙带子的尝试，任由这件带褶边的衣物松松垮垮地搭在 ${his} 那如巨石般、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由那件花边围裙松松地搭在${his}被植入物撑得像巨石般庞大的肚子上。`);
						} else {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由这件带花边的衣服随意搭在${his}如巨石般隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 放弃了系 ${his} 围裙带子的尝试，任由这件带褶边的衣物松松垮垮地搭在 ${his} 那无比巨大的、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由那件花边围裙松松地搭在${his}被植入物撑得像泰坦般巨大的肚子上。`);
						} else {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由这件带花边的衣服随意搭在${his}泰坦般巨大的孕肚上。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 放弃了系 ${his} 围裙带子的尝试，任由这件带褶边的衣物松松垮垮地搭在 ${his} 那庞大的、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由那件花边围裙松松地搭在${his}被植入物撑得庞大的肚子上。`);
						} else {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由这件带花边的衣服随意搭在${his}硕大无比的孕肚上。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 放弃了系 ${his} 围裙带子的尝试，任由这件带褶边的衣物松松垮垮地搭在 ${his} 那沉甸甸的、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由那件花边围裙松松地搭在${his}被植入物撑得极其肥硕的肚子上。`);
						} else {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由这件带花边的衣服随意搭在${his}极其庞大的孕肚上。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 放弃了系 ${his} 围裙带子的尝试，任由这件带褶边的衣物松松垮垮地搭在 ${his} 那巨大的、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由那件花边围裙松松地搭在${his}被植入物撑得巨大的肚子上。`);
						} else {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由这件带花边的衣服随意搭在${his}巨大的孕肚上。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 放弃了系 ${his} 围裙带子的尝试，任由这件带褶边的衣物松松垮垮地搭在 ${his} 那硕大的、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由那件花边围裙松松地搭在${his}被植入物撑得硕大的肚子上。`);
						} else {
							r.push(`${slave.slaveName}已经放弃系${his}围裙的带子，任由这件带花边的衣服随意搭在${his}庞大的孕肚上。`);
						}
					} else if (slave.weight > 190) {
						r.push(`由于${his}极为肥胖的肚子，${slave.slaveName}围裙的系带难以保持系紧。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`由于${his}巨大的孕肚，${slave.slaveName}围裙的系带难以保持系紧。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}塞满${slave.inflationType}的巨大肚子，${slave.slaveName}围裙的系带难以系牢。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}塞满植入物而鼓起的肚子，${slave.slaveName}围裙的系带难以保持系紧。`);
						} else {
							r.push(`由于${his}巨大的孕肚，${slave.slaveName}围裙的系带难以保持系紧。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的围裙被从${his}的身体上顶开，原因是${his}的大孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的围裙被${his}那因${slave.inflationType}而极度肿胀的肚子从${his}的身体上顶开。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的围裙被${his}塞满植入物的巨大腹部推离${his}的身体。`);
						} else {
							r.push(`${slave.slaveName}的围裙被从${his}的身体上顶开，原因是${his}的大孕肚。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的围裙被从${his}的身体上顶开，原因是${his}极其肥胖的肚子。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的围裙被${his}肥大的肚子撑满。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName} 的围裙被 ${his} 怀孕的肚子撑得鼓鼓的。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的围裙被${his}晃动的、塞满${slave.inflationType}的肚子撑得鼓鼓的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的围裙被${his}塞满植入物的肚子撑满。`);
						} else {
							r.push(`${slave.slaveName} 的围裙被 ${his} 怀孕的肚子撑得鼓鼓的。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName} 的围裙被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的围裙被${his}微微隆起的孕肚撑得圆鼓鼓的。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的围裙被${his}因${slave.inflationType}而肿胀的肚子撑得圆鼓鼓的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的围裙被${his}因植入物而隆起的肚子撑得圆鼓鼓的。`);
						} else {
							r.push(`${slave.slaveName}的围裙被${his}日渐隆起的肚子撑得鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName} 的围裙被 ${his} 圆润的肚子撑得圆鼓鼓的。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 的围裙被${his}肚子微微撑圆。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName} 的围裙完全遮住${his}肌肉分明的腹肌。`);
					}
					break;
				case "a hijab and abaya":
				case "a niqab and abaya":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的帐篷般阿巴亚长袍仍被${his}巨石般塞满${slave.inflationType}的肚子撑得紧绷。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那件帐篷般的阿巴亚长袍仍被${his}巨石般塞满植入物的肚子撑得紧绷。`);
						} else {
							r.push(`${slave.slaveName}那帐篷般宽大的阿巴亚长袍，仍因${his}庞然孕肚的惊人尺寸而绷得紧紧的。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍只有对布料做大幅延伸，才勉强能遮住${his}那巨大的、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍只有经过大幅延展，才勉强遮住${his}塞满植入物、极其庞大的肚子。`);
						} else {
							r.push(`${slave.slaveName}的长袍只有经过大幅加长布料，才勉强遮住${his}庞大无比的孕肚。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的阿巴亚长袍垂盖在${his}巨大的、填满${slave.inflationType}的腹部两侧。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的阿巴亚长袍垂落在${his}塞满植入物的巨大肚子两侧。`);
						} else {
							r.push(`${slave.slaveName}的长袍垂落在${his}巨大的孕肚两侧。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍被大幅加长，以确保${his}那巨大的、塞满${slave.inflationType}的肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍被大幅加长，以确保完全遮住${his}塞满植入物、硕大无比的肚子。`);
						} else {
							r.push(`${slave.slaveName}的长袍被大幅加长，以确保完全遮住${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍被大幅加宽，以确保${his}那巨大的、塞满${slave.inflationType}的肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍被大幅加宽，以确保完全遮住${his}塞满植入物、巨大无比的肚子。`);
						} else {
							r.push(`${slave.slaveName}的长袍被大幅加宽，以确保完全遮住${his}硕大的孕肚。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍紧绷在${his}那塞满${slave.inflationType}的巨大肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的阿巴亚长袍完全紧贴在${his}那装满植入物的巨大肚子上。`);
						} else {
							r.push(`${slave.slaveName}的长袍紧贴在${his}巨大的孕肚上，绷得没有一丝褶皱。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的长袍紧绷着，勉强裹住${his}极其肥胖的肚子。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的长袍紧绷着，勉强裹住${his}巨大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的阿巴亚长袍紧绷着，勉力裹住${his}塞满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的阿巴亚长袍紧绷着，勉强包裹住${his}那装满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的长袍紧绷着，勉强裹住${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName} 的阿巴亚长袍被${his}孕肚撑满。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的阿巴亚长袍被${his}因${slave.inflationType}而胀起的肚子撑满。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的长袍被 ${his} 塞满植入物的肚子撑满。`);
						} else {
							r.push(`${slave.slaveName} 的阿巴亚长袍被${his}孕肚撑满。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的阿巴亚长袍被${his}极其肥大的肚子撑满。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的阿巴亚长袍被${his}又大又肥的肚子撑满。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName} 的长袍被 ${his} 怀孕的肚子撑得鼓鼓的。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍被${his}那颤巍巍的、装满${slave.inflationType}的肚子撑得鼓鼓的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍被${his}塞满植入物的肚子撑得鼓鼓的。`);
						} else {
							r.push(`${slave.slaveName} 的长袍被 ${his} 怀孕的肚子撑得鼓鼓的。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName} 的长袍被 ${his} 肥胖的肚子撑得鼓鼓的。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName} 的长袍因${his}孕肚而鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的长袍被 ${his} 因 ${slave.inflationType} 而肿胀的肚子撑得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的阿巴亚长袍因${his}被植入物撑圆的肚子而鼓起。`);
						} else {
							r.push(`${slave.slaveName} 的长袍因${his}日渐隆起的肚子而鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName} 的阿巴亚长袍被${his}圆胖的肚子微微撑起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 的阿巴亚长袍被${his}肚子微微撑圆。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName} 的长袍完全遮住${his}肌肉分明的腹肌。`);
					}
					break;
				case "a klan robe":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍被${his}那巨大无比、被${slave.inflationType}撑得鼓胀的肚子撑得如此之薄，讽刺的是，现在穿起来反而舒服多了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的睡袍被${his}巨大且塞满植入物的肚子撑得薄如蝉翼，讽刺的是现在穿起来舒服多了。`);
						} else {
							r.push(`${slave.slaveName}的长袍被${his}巨大的孕肚撑得如此之薄，讽刺的是现在穿起来反而舒服多了。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍被撑得紧绷，勉强遮住${his}因${slave.inflationType}而鼓胀得无比巨大的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的长袍被撑得极薄，才勉强遮住${his}填满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName} 的长袍被撑得极薄，才勉强遮住${his}巨大鼓胀的孕肚。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}长袍的厚重布料开始摩擦${his}被${slave.inflationType}撑得巨大的腹部的敏感皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}长袍的厚重布料开始磨擦${his}被植入物填满的巨大腹部上的敏感皮肤。`);
						} else {
							r.push(`${slave.slaveName}长袍的厚重布料开始摩擦${his}巨大孕肚的敏感皮肤。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍经过多次加长，才能妥善遮住${his}装满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍经过了多次加长，以便妥善遮住${his}装满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的长袍经过多次加长，以便妥善遮住${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍绷得紧紧的，勉强遮住${his}装满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍紧绷着，勉强遮住${his}塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的长袍绷得紧紧的，勉强遮住${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}长袍的厚重布料紧贴在${his}那塞满${slave.inflationType}的巨大肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍厚重布料紧绷在${his}塞满植入物的巨大肚子上。`);
						} else {
							r.push(`${slave.slaveName}长袍的厚重布料紧绷在${his}巨大的孕肚上。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的长袍被${his}极其肥胖的肚子明显顶出。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的长袍被${his}硕大的孕肚撑得满满当当。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍被${his}装满${slave.inflationType}的巨大肚子撑得鼓鼓的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍被${his}塞满植入物的巨大肚子撑得满满当当。`);
						} else {
							r.push(`${slave.slaveName}的长袍被${his}硕大的孕肚撑得满满当当。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的长袍被${his}怀孕的大肚子明显撑圆。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍被${his}极度肿胀的肚子明显撑圆。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍被${his}塞满植入物的巨大肚子明显撑圆了。`);
						} else {
							r.push(`${slave.slaveName}的长袍被${his}怀孕的大肚子明显撑圆。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥硕的肚子顶起了${his}的长袍。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子将${his}的长袍微微顶起。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`由于 ${his} 怀孕的肚子，${slave.slaveName} 的长袍中部微微隆起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍中部微微隆起，多亏了${his}那塞满${slave.inflationType}的晃动的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍中部微微隆起，这要归功于${his}塞满植入物的腹部。`);
						} else {
							r.push(`由于 ${his} 怀孕的肚子，${slave.slaveName} 的长袍中部微微隆起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥大的肚子勉强蹭到${his}的长袍。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的长袍被${his}怀孕的肚子撑得鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的长袍没有显出${his}被${slave.inflationType}撑胀的肚子的迹象。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的长袍看不出${his}因植入物而浑圆的腹部痕迹。`);
						} else {
							r.push(`${slave.slaveName}的长袍看不出${his}渐渐隆起的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的长袍完全遮住了${his}圆鼓鼓的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的长袍完全遮住了${his}的肚子。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的长袍完全遮住了${his}的腹肌。`);
					}
					break;
				case "a burqa":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍被${his}那巨石般庞大、被${slave.inflationType}撑得鼓胀的肚子撑得很薄，讽刺的是现在穿着反倒舒服多了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍被${his}塞满植入物的庞大肚子撑得极薄，讽刺的是如今穿着反而舒服多了。`);
						} else {
							r.push(`${slave.slaveName}的罩袍被${his}庞大孕肚撑得如此之薄，讽刺的是现在穿起来反而舒服多了。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍被拉得极薄，才勉强遮住${his}被${slave.inflationType}撑得硕大无比的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍被${his}装满植入物的巨大肚子撑得单薄紧绷。`);
						} else {
							r.push(`${slave.slaveName}的罩袍被${his}巨大鼓胀的孕肚撑得单薄紧绷。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}罩袍的厚重布料开始摩擦${his}被${slave.inflationType}撑得巨大的腹部的敏感皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}罩袍的厚重布料开始磨擦${his}被植入物填满的巨大腹部上的敏感皮肤。`);
						} else {
							r.push(`${slave.slaveName}布尔卡的重布料开始摩擦${his}巨大孕肚的敏感皮肤。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍经过了多次加长，以便恰当地遮住${his}塞满${slave.inflationType}的庞大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍经过多次加长，以便妥善遮住${his}塞满植入物、硕大无比的肚子。`);
						} else {
							r.push(`${slave.slaveName}的罩袍经过了多次加长，才能妥善遮住${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍勉强遮挡着${his}装满${slave.inflationType}的巨型肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍绷紧着勉强遮住${his}植入物填满的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的罩袍紧绷着，勉强遮住${his}硕大的孕肚。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}布尔卡罩袍的厚重布料紧贴在${his}那塞满${slave.inflationType}的巨大肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍厚重布料紧绷在${his}塞满植入物的巨大肚子上。`);
						} else {
							r.push(`${slave.slaveName}罩袍的厚重布料紧绷在${his}巨大的孕肚上。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的罩袍被${his}极其肥胖的肚子大大顶出。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的罩袍被${his}巨大的孕肚撑满。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍被${his}装满${slave.inflationType}的巨大肚子撑得鼓鼓囊囊。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍被${his}植入物填满的巨大肚子撑起。`);
						} else {
							r.push(`${slave.slaveName}的罩袍被${his}巨大的孕肚撑满。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的罩袍被${his}怀孕的大肚子明显顶得圆鼓鼓的。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍被${his}巨大肿胀的肚子明显顶得圆鼓鼓的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍被${his}装满植入物的巨大肚子明显撑圆了。`);
						} else {
							r.push(`${slave.slaveName}的罩袍被${his}怀孕的大肚子明显顶得圆鼓鼓的。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥硕的肚子顶起了${his}的布卡罩袍。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子将${his}的罩袍微微顶起。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`由于 ${his} 怀孕的肚子，${slave.slaveName} 的罩袍中部微微隆起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍中部微微隆起，多亏了${his}那塞满${slave.inflationType}的晃动的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍中部微微隆起，这要归功于${his}塞满植入物的腹部。`);
						} else {
							r.push(`由于 ${his} 怀孕的肚子，${slave.slaveName} 的罩袍中部微微隆起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥大的肚子勉强蹭到${his}的布卡。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName} 的长袍因${his}孕肚而鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的罩袍看不出${his}${slave.inflationType}而肿胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的罩袍完全看不出${his}因植入物而浑圆的肚子。`);
						} else {
							r.push(`${slave.slaveName}的罩袍看不出${his}肚子变大的迹象。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的罩袍完全遮住了${his}圆胖的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的罩袍完全遮住了${his}腹部。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的罩袍完全遮住了${his}腹肌。`);
					}
					break;
				case "a nice pony outfit":
				case "a slutty pony outfit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}服装的下摆紧绷地覆在${his}那巨大而塞满${slave.inflationType}的腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的服装下摆紧绷地覆在${his}巨大而塞满植入物的肚子上。`);
						} else {
							r.push(`${slave.slaveName}服装的下摆紧绷在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的服装被大幅加长，只为遮住${his}装满${slave.inflationType}的庞大肚子的绝大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衣服被大幅加长，才勉强遮住${his}巨大无比的植入物撑大的肚子的大部分。`);
						} else {
							r.push(`${slave.slaveName}的服装被加长了许多，只为遮住${his}庞大无比的孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装束上的外衣根本遮不住${his}那被${slave.inflationType}撑得巨大的肚子下缘，所以${his}的裤子被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装束中的束腰上衣根本遮不住${his}那因植入物而巨大鼓起的肚子的下缘，因此${his}的裤子已被加宽，好补上这块缺口。`);
						} else {
							r.push(`${slave.slaveName}服装的上衣不可能遮住${his}巨大孕肚的下缘，所以${his}的裤子已经加宽以补足遮盖。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的服装已经被大大放宽，以覆盖${his}巨大的、充满${slave.inflationType}的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的服装已经被大大地改大了，以遮盖 ${his} 膨胀的植入物充满的腹部。`);
						} else {
							r.push(`${slave.slaveName} 的服装已经被大大地改大了，以遮盖 ${his} 膨胀的怀孕腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 服装的裤子已被加长，延伸到 ${his} 凸出的肚脐，以确保 ${his} 装满 ${slave.inflationType} 的巨大肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的这套服装的裤子已经加长到${his}凸出的肚脐处，以确保${his}巨大、塞满植入物的肚子被完全遮住。`);
						} else {
							r.push(`${slave.slaveName}服装的裤子已经加长到${his}凸出的肚脐，以确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 服装的下摆因 ${his} 巨大且充满 ${slave.inflationType} 的腹部而垂到胯部高度。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 服装的下摆因 ${his} 塞满植入物的巨大腹部而垂到裆部高度。`);
						} else {
							r.push(`${slave.slaveName}的服装下摆因${his}巨大的孕肚而垂至胯部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的装扮正绷紧着包裹${his}极其肥胖的腹部。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}服装的布料被顶到刚好在${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}套装的布料被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的腹部，${slave.slaveName}服装的布料被推高到刚好低于${his}胯部的位置。`);
						} else {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}服装的布料被顶到刚好在${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的服装布料因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大、${slave.inflationType}肿胀的肚子，${slave.slaveName}的服装面料被微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}套装的布料被${his}那塞满植入物的巨大肚子微微顶起。`);
						} else {
							r.push(`${slave.slaveName}的服装布料因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的装扮被${his}极为肥胖的腹部撑满。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的装扮被${his}肥大肥胖的腹部撑满。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的衣服因${his}孕肚而明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的装束被${his}因${slave.inflationType}充盈而晃动的肚子明显撑鼓。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的服装因${his}因植入物而鼓起的肚子而明显隆起。`);
						} else {
							r.push(`${slave.slaveName}的衣服因${his}孕肚而明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的服装被${his}肥胖的肚子顶得鼓鼓的。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的衣服因${his}孕肚而微微鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的装扮因${his}${slave.inflationType}隆起的小腹而微微鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的服装被${his}因植入物而隆起的肚子微微撑起。`);
						} else {
							r.push(`${slave.slaveName}的衣服因${his}日益隆起的腹部而微微鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的服装被${his}肉乎乎的肚子微微撑圆。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的衣服因${his}腹部而微微鼓起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的装扮几乎看不出${his}腹肌的轮廓。`);
					}
					break;
				case "a tube top and thong":
				case "a bra":
				case "a thong":
				case "a tube top":
				case "a striped bra":
				case "striped underwear":
				case "a skimpy loincloth":
				case "a slutty klan robe":
				case "a sports bra":
				case "boyshorts":
				case "cutoffs":
				case "leather pants and pasties":
				case "leather pants":
				case "panties":
				case "panties and pasties":
				case "pasties":
				case "sport shorts and a sports bra":
				case "jeans":
				case "leather pants and a tube top":
				case "sport shorts":
				case "a nipple bikini":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的服装下摆完全露出了${his}巨大如磐石、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}服装的下摆完全露出了${his}巨大隆起的装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}服装的下摆完全露出了${his}硕大无比的孕肚。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的装扮完全露出了${his}巨大的、满是${slave.inflationType}的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的服装完全露出了${his}因植入物而鼓起的硕大肚子。`);
						} else {
							r.push(`${slave.slaveName}的衣服完全露出了${his}巨大无比的孕肚。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装扮中的长衫完全露出了${his}那塞满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装束中的短袍完全露出了${his}塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的上衣完全露出了${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的服装完全露出了 ${his} 塞满 ${slave.inflationType} 的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的装束完全露出了${his}塞满植入物的巨大腹部。`);
						} else {
							r.push(`${slave.slaveName} 的服装完全露出${his}硕大的孕肚。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的装扮完全露出${his}凸出的肚脐，确保${his}装满${slave.inflationType}的巨大肚子完全可见。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的服装完全露出${his}外凸的肚脐，使${his}装满植入物的巨大肚子一览无余。`);
						} else {
							r.push(`${slave.slaveName}的服装完全露出${his}凸出的肚脐，确保${his}巨大的孕肚一览无余。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的服装下摆完全露出了${his}塞满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}服装的下摆完全露出了${his}装满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}服装的下摆完全露出了${his}巨大的孕肚。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的装扮正绷紧着包裹${his}极其肥胖的腹部。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}衣服的布料完全露出了${his}的巨大孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}服装的布料完全露出了${his}塞满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的服装面料完全露出了${his}塞满植入物的巨大腹部。`);
						} else {
							r.push(`${slave.slaveName}衣服的布料完全露出了${his}的巨大孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}衣服的布料完全露出了${his}的大孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}服装的布料完全露出了${his}因${slave.inflationType}而胀得极大的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的服装面料完全露出了${his}塞满植入物的巨大腹部。`);
						} else {
							r.push(`${slave.slaveName}衣服的布料完全露出了${his}的大孕肚。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的衣服完全露出了${his}极为肥胖的腹部。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的衣服完全露出了${his}肥大的腹部。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的服装完全露出了${his}怀孕的肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的装扮完全露出了${his}颤动的、满是${slave.inflationType}的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衣服完全露出了${his}植入物填充的腹部。`);
						} else {
							r.push(`${slave.slaveName}的服装完全露出了${his}怀孕的肚子。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的服装完全露出了${his}肥胖的肚子。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的服装完全露出了${his}怀孕的肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的服装完全露出了${his}因${slave.inflationType}而胀大的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衣服完全露出了${his}植入物隆起的腹部。`);
						} else {
							r.push(`${slave.slaveName}的服装完全露出了${his}日渐隆起的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的服装完全露出了${his}圆鼓鼓的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的服装完全露出了${his}腹部。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的服装完全露出了${his}的腹肌。`);
					}
					break;
				case "a one-piece swimsuit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}泳衣的下摆紧绷地覆在${his}那巨大而塞满${slave.inflationType}的腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}泳衣的下摆紧绷地覆在${his}巨大而塞满植入物的肚子上。`);
						} else {
							r.push(`${slave.slaveName}泳衣的下摆紧绷在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的泳衣被大幅加长，刚好能遮住${his}那填满${slave.inflationType}的庞大肚腹的大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的泳衣被特意加长了许多，才勉强遮住${his}塞满植入物的巨型肚子。`);
						} else {
							r.push(`${slave.slaveName}的泳装被加长了许多，只为遮住${his}庞大无比的孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的泳衣根本无法遮住${his}那被${slave.inflationType}撑得巨大的肚子的下缘，因此${his}的泳衣被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的泳装根本遮不住${his}塞满植入物的巨大腹部的下侧，所以${his}的泳装被加宽以作弥补。`);
						} else {
							r.push(`${slave.slaveName}的泳衣根本遮不住${his}巨大孕肚的下侧，所以${his}泳衣被加宽以补上遮不住的部分。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的泳衣已经被大大地改大了，以遮盖 ${his} 膨胀的 ${slave.inflationType} 充满的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的比基尼已经被大大地改大了，以遮住${his}巨大的植入物填充的腹部。`);
						} else {
							r.push(`${slave.slaveName}的比基尼已经被大大地改大了，以遮住${his}巨大的怀孕腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的泳衣已经加长到${his}凸出的肚脐，以确保${his}巨大的、塞满${slave.inflationType}的肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的泳衣已经加长，延伸到${his}凸出的肚脐处，以确保完全遮住${his}那因植入物而巨大的肚子。`);
						} else {
							r.push(`${slave.slaveName}的泳衣被加长到能够覆盖${his}外凸的肚脐，确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 泳装的下摆因 ${his} 巨大且充满 ${slave.inflationType} 的腹部而垂到胯部高度。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}巨大的、塞满植入物的肚子，${slave.slaveName}的泳衣下摆垂到了裆部高度。`);
						} else {
							r.push(`${slave.slaveName}的泳衣下摆因${his}巨大的孕肚而垂至胯部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的泳衣紧绷着，勉强包住${his}极其肥胖的肚子。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}泳衣的布料被顶到刚好在${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}泳装的布料被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的腹部，${slave.slaveName}泳衣的布料被推高到刚好低于${his}胯部的位置。`);
						} else {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}泳衣的布料被顶到刚好在${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的泳衣布料因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大、${slave.inflationType}肿胀的肚子，${slave.slaveName}的泳衣面料被微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的泳衣布料被${his}那塞满植入物的巨大肚子微微顶起。`);
						} else {
							r.push(`${slave.slaveName}的泳衣布料因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的泳衣被${his}极其肥胖的肚子撑得鼓鼓的。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的泳衣被${his}大而肥的肚子撑得鼓鼓的。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的泳衣因${his}孕肚而明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的泳衣被${his}装满${slave.inflationType}、晃动的肚子明显顶得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的泳衣因${his}的填满植入物的肚子而明显鼓起。`);
						} else {
							r.push(`${slave.slaveName}的泳衣因${his}孕肚而明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的泳装被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的泳衣因${his}孕肚而微微鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的泳衣因${his}被${slave.inflationType}胀大的肚子而微微鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的泳衣因${his}的植入物撑圆的肚子而微微鼓起。`);
						} else {
							r.push(`${slave.slaveName}的泳衣因${his}渐大的肚子而微微鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的泳衣被${his}的胖乎乎的肚子撑得微微圆起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的泳衣因${his}肚子而略显圆润。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的泳衣几乎显出${his}腹肌的轮廓。`);
					}
					break;
				case "a sweater":
				case "a sweater and cutoffs":
				case "a sweater and panties":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}毛衣的下摆紧绷地覆在${his}那巨大而塞满${slave.inflationType}的腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}毛衣的下摆紧绷地覆在${his}巨大而塞满植入物的肚子上。`);
						} else {
							r.push(`${slave.slaveName}毛衣的下摆紧绷在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的毛衣被大幅加长，刚好能遮住${his}那填满${slave.inflationType}的庞大肚腹的大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的毛衣被大幅加长，才勉强遮住${his}巨大无比的植入物撑大的肚子的大部分。`);
						} else {
							r.push(`${slave.slaveName}的毛衣被加长了许多，只为遮住${his}庞大无比的孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的毛衣根本无法遮住${his}那被${slave.inflationType}撑得巨大的肚子的下缘，因此${his}的毛衣被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的毛衣根本遮不住${his}塞满植入物的巨大腹部的下侧，所以${his}的毛衣被加宽以作弥补。`);
						} else {
							r.push(`${slave.slaveName}的毛衣根本遮不住${his}巨大孕肚的下侧，所以${his}毛衣被加宽以补上遮不住的部分。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的毛衣已经被大大地改大了，以遮住${his}巨大的${slave.inflationType}填充的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的毛衣已经被大大地改大了，以遮住${his}巨大的植入物填充的腹部。`);
						} else {
							r.push(`${slave.slaveName}的毛衣已经被大大地改大了，以遮住${his}巨大的怀孕腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的毛衣已经加长到${his}凸出的肚脐，以确保${his}巨大的、塞满${slave.inflationType}的肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的毛衣已被加长到能够盖住${his}凸出的肚脐，以确保${his}那塞满植入物的巨大腹部被完全遮住。`);
						} else {
							r.push(`${slave.slaveName}的毛衣被加长到能够覆盖${his}外凸的肚脐，确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 毛衣的下摆因 ${his} 巨大且充满 ${slave.inflationType} 的腹部而垂到胯部高度。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}巨大的、塞满植入物的肚子，${slave.slaveName}的毛衣下摆垂到了裆部高度。`);
						} else {
							r.push(`${slave.slaveName}的毛衣下摆因${his}巨大的孕肚而垂至胯部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的毛衣紧绷着，勉强包住${his}极其肥胖的肚子。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}毛衣的布料被顶到刚好在${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}毛衣的布料被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的腹部，${slave.slaveName}毛衣的布料被推高到刚好低于${his}胯部的位置。`);
						} else {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}毛衣的布料被顶到刚好在${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的毛衣布料因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大、${slave.inflationType}肿胀的肚子，${slave.slaveName}的毛衣面料被微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的毛衣布料被${his}那塞满植入物的巨大肚子微微顶起。`);
						} else {
							r.push(`${slave.slaveName}的毛衣布料因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的毛衣被${his}极其肥胖的肚子撑得鼓鼓的。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的毛衣被${his}肥大的腹部撑得满满当当。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的毛衣被${his}的孕肚撑得明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的毛衣被${his}装满${slave.inflationType}、晃动的肚子明显顶得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的毛衣因${his}的装满植入物的肚子而明显鼓起。`);
						} else {
							r.push(`${slave.slaveName}的毛衣被${his}的孕肚撑得明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的毛衣被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的毛衣被${his}的孕肚微微撑起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的毛衣被${his}因${slave.inflationType}而鼓起的腹部微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的毛衣因${his}的植入物撑圆的肚子而微微鼓起。`);
						} else {
							r.push(`${slave.slaveName}的毛衣被${his}渐渐隆起的肚子微微撑起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的毛衣被${his}的胖乎乎的肚子撑得微微圆起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的毛衣被${his}的肚子撑得略微圆鼓。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的毛衣几乎勾勒不出${his}腹肌的轮廓。`);
					}
					break;
				case "a police uniform":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}制服衬衫的下摆紧绷地横覆在${his}那如巨石般塞满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}制服衬衫的下摆紧贴在${his}装满植入物的庞大腹部上。`);
						} else {
							r.push(`${slave.slaveName}制服衬衫的下摆紧绷地覆在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的制服衬衫被大幅加长，才勉强遮住${his}那塞满${slave.inflationType}的无比巨大的肚子的大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的制服衬衫被大幅加长，好遮住${his}那泰坦般的、装满植入物的肚子的大半。`);
						} else {
							r.push(`${slave.slaveName}的制服衬衫被加长了许多，仅仅是为了遮住${his}那巨大无比的孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}制服上的衬衫根本遮不住${his}那被${slave.inflationType}撑得巨大的肚子下缘，所以${his}的裤子被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}制服里的衬衫根本无法遮住${his}装满植入物、硕大无比的大肚子下缘，因此${his}的裤子被加宽，以补上短缺的布料。`);
						} else {
							r.push(`${slave.slaveName}的制服衬衫根本遮不住${his}巨大孕肚的下侧，所以${his}的裤子被加宽以作弥补。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}制服的衬衫已经被大大地改大了，以遮住${his}巨大的${slave.inflationType}填充的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}制服的衬衫已经被大大地改大，以遮盖${his}巨大的植入物填充的腹部。`);
						} else {
							r.push(`${slave.slaveName}制服的衬衫已经被大大地改大，以遮盖${his}巨大的怀孕腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}制服的裤子已加长到${his}外凸的肚脐处，以确保${his}那塞满${slave.inflationType}的巨大肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}制服的裤子已经加长到能够盖住${his}鼓出的肚脐，以确保${his}那装满植入物的巨大肚子被完全遮住。`);
						} else {
							r.push(`${slave.slaveName}制服裤子的裤腰已经加长到${his}凸出的肚脐处，以确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`由于${his}那装满${slave.inflationType}的巨大肚子，${slave.slaveName}制服衬衫的下摆垂到了胯部位置。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的肚子，${slave.slaveName}制服衬衫的下摆垂到胯部高度。`);
						} else {
							r.push(`${slave.slaveName} 制服衬衫的下摆因 ${his} 巨大的孕肚而垂到胯部高度。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的制服紧绷着包裹${his}硕大肥胖的肚子。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`由于${his}巨大的孕肚，${slave.slaveName}制服的衬衫被推到${his}胯部正下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大且充满${slave.inflationType}的肚子，${slave.slaveName}制服的衬衫被向上推到了${his}胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}塞满植入物的巨大肚子，${slave.slaveName}制服的衬衫被顶到了${his}胯部正下方。`);
						} else {
							r.push(`由于${his}巨大的孕肚，${slave.slaveName}制服的衬衫被推到${his}胯部正下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`由于 ${his} 隆起的大孕肚，${slave.slaveName} 制服的衬衫被微微顶起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的制服衬衫因${his}那因${slave.inflationType}而高高隆起的肚子而微微上移。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}制服的衬衫因为${his}塞满植入物的巨大肚子而微微上推。`);
						} else {
							r.push(`由于 ${his} 隆起的大孕肚，${slave.slaveName} 制服的衬衫被微微顶起。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的制服被${his}极其肥大的肚子撑得鼓鼓的。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的制服被${his}肥大的肚子撑得鼓鼓的。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的制服因${his}孕肚而明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的制服因${his}晃动着的、充满${slave.inflationType}的肚子而明显鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的制服被${his}因植入物而鼓胀的腹部明显撑起。`);
						} else {
							r.push(`${slave.slaveName}的制服因${his}孕肚而明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的制服被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的制服因${his}孕肚而微微鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的制服被${his}因${slave.inflationType}而肿胀的肚子微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的制服被${his}因植入物而圆隆的腹部微微撑起。`);
						} else {
							r.push(`${slave.slaveName}的制服因${his}渐大的肚子而微微鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的制服因${his}微胖的腹部而略显圆润。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的制服因${his}肚子而略显圆润。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的制服几乎显不出${his}腹肌的轮廓。`);
					}
					break;
				case "a hanbok":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}韩服的下摆紧绷地覆在${his}那巨大而塞满${slave.inflationType}的腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}韩服的裙摆紧绷地覆在${his}巨大而塞满植入物的肚子上。`);
						} else {
							r.push(`${slave.slaveName}韩服的下摆紧绷在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的韩服被大幅加长，才勉强遮住${his}塞满${slave.inflationType}的巨大肚子的大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的韩服被加长了许多，才勉强遮住${his}填满植入物的巨大腹部的大部分。`);
						} else {
							r.push(`${slave.slaveName}的韩服被加长了许多，只为遮住${his}巨大孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的韩服根本无法遮住${his}那被${slave.inflationType}撑得巨大的肚子的下缘，因此${his}的韩服被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的韩服根本遮不住${his}塞满植入物的巨大腹部的下侧，所以${his}的韩服被加宽以作弥补。`);
						} else {
							r.push(`${slave.slaveName}的韩服根本遮不住${his}巨大孕肚的下侧，所以${his}韩服被加宽以补上遮不住的部分。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}韩服已经被大大地改大，以遮盖${his}巨大的${slave.inflationType}填充的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 韩服已经被大大地改大了，以遮盖 ${his} 肥大的植入物充满的腹部。`);
						} else {
							r.push(`${slave.slaveName} 韩服已经被大大地改大了，以遮盖 ${his} 肥大的怀孕腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的韩服已加长至${his}外凸的肚脐处，以确保${his}装满${slave.inflationType}的巨大肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的韩服已经加长到能盖住${his}凸出的肚脐，以确保${his}巨大的、塞满植入物的肚子被完全遮住。`);
						} else {
							r.push(`${slave.slaveName}的韩服已被加长到能够盖住${his}凸出的肚脐，以确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 韩服的下摆因 ${his} 巨大且充满 ${slave.inflationType} 的腹部而垂到胯部高度。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 韩服的下摆因 ${his} 塞满植入物的巨大腹部而垂到裆部高度。`);
						} else {
							r.push(`${slave.slaveName}的韩服下摆因${his}巨大的孕肚而垂至胯部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的韩服紧绷着，勉强裹住${his}巨大肥硕的肚子。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}韩服的布料被顶到刚好在${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}韩服的布料被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的腹部，${slave.slaveName}韩服的布料被推高到刚好低于${his}胯部的位置。`);
						} else {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}韩服的布料被顶到刚好在${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的韩服布料因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大、${slave.inflationType}肿胀的肚子，${slave.slaveName}的韩服面料被微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的韩服布料被${his}那塞满植入物的巨大肚子微微顶起。`);
						} else {
							r.push(`${slave.slaveName}的韩服布料因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的韩服被${his}极其肥大的肚子撑得鼓鼓的。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的韩服被${his}又大又肥的肚子撑得鼓鼓的。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的韩服因${his}怀孕的腹部而明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的韩服因${his}装满${slave.inflationType}的晃动肚子而明显鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的韩服被${his}塞满植入物的肚子明显顶起。`);
						} else {
							r.push(`${slave.slaveName}的韩服因${his}怀孕的腹部而明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的韩服被${his}肥胖的肚子顶得鼓鼓的。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的韩服因${his}怀孕的腹部而微微鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的韩服被${his}${slave.inflationType}胀大的肚子微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的韩服被${his}因植入物而圆隆的肚子轻轻顶起。`);
						} else {
							r.push(`${slave.slaveName}的韩服因${his}日渐隆起的腹部而微微鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的韩服被${his}圆胖的肚子撑得略显圆鼓。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的韩服被${his}的腹部撑得微微圆鼓。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的韩服几乎显不出${his}腹肌的轮廓。`);
					}
					break;
				case "a gothic lolita dress":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}连衣裙的下摆紧绷地覆在${his}那巨大而塞满${slave.inflationType}的腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}连衣裙的下摆紧绷地覆在${his}巨大而塞满植入物的肚子上。`);
						} else {
							r.push(`${slave.slaveName}连衣裙的下摆紧绷在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙被大幅加长，才勉强遮住${his}塞满${slave.inflationType}的巨大肚子的大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙被大幅加长，只为遮住${his}塞满植入物的巨大肚子的大部分。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙被加长了很多，才勉强遮住${his}巨大孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙根本无法遮住${his}那被${slave.inflationType}撑得巨大的肚子的下缘，因此${his}的连衣裙被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙根本遮不住${his}塞满植入物的巨大腹部的下侧，所以${his}的连衣裙被加宽以作弥补。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙根本遮不住${his}巨大孕肚的下侧，所以${his}连衣裙被加宽以补上遮不住的部分。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 裙子已经被大大地改大了，以遮盖 ${his} 肥大的 ${slave.inflationType}-充满的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙已经被大大地改大，以遮盖${his}充满植入物的庞大腹部。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙已经被大大地改大，以遮盖${his}怀孕的庞大腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙已加长至${his}凸出的肚脐处，以确保${his}被${slave.inflationType}灌满的巨大肚子完全被遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙已加长到${his}凸出的肚脐处，以确保${his}塞满植入物的巨大肚子被完全遮住。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙已经加长到能盖住${his}凸出的肚脐，以确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 连衣裙的下摆因 ${his} 巨大且充满 ${slave.inflationType} 的腹部而垂到胯部高度。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 连衣裙的下摆因 ${his} 塞满植入物的巨大腹部而垂到裆部高度。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙下摆因${his}巨大的孕肚而垂至胯部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的连衣裙紧绷着，几乎包不住${his}极其肥大的肚子。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}连衣裙的布料被顶到刚好在${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}连衣裙的布料被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的腹部，${slave.slaveName}连衣裙的布料被推高到刚好低于${his}胯部的位置。`);
						} else {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}连衣裙的布料被顶到刚好在${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的连衣裙布料因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大、${slave.inflationType}肿胀的肚子，${slave.slaveName}的连衣裙面料被微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙布料被${his}那塞满植入物的巨大肚子微微顶起。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙布料因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的连衣裙被${his}巨大肥硕的肚子撑满了。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的连衣裙被${his}又大又肥的肚子撑满了。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的连衣裙被${his}的孕肚撑得明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙被${his}晃动的、装满${slave.inflationType}的肚子撑得明显鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的裙子因${his}塞满植入物的肚子而明显鼓起。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙被${his}的孕肚撑得明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的连衣裙被${his}肥胖的肚子顶得鼓鼓的。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的连衣裙因${his}怀孕的腹部而微微隆起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连衣裙被${his}${slave.inflationType}胀大的肚子微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的裙子因${his}植入物撑圆的肚子而微微鼓起。`);
						} else {
							r.push(`${slave.slaveName}的连衣裙因${his}日渐隆起的腹部而微微鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的裙子被${his}圆滚滚的肚子微微撑起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的连衣裙被${his}的腹部撑得微微圆鼓。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的连衣裙几乎显不出${his}腹肌的轮廓。`);
					}
					break;
				case "a tank-top":
				case "a tank-top and panties":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}背心的下摆紧绷地覆在${his}那巨大而塞满${slave.inflationType}的腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 背心的下摆紧绷地横跨 ${his} 塞满植入物的庞大腹部。`);
						} else {
							r.push(`${slave.slaveName}背心的下摆紧绷在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的背心被加长了很多，只为了遮住 ${his} 巨大的、装满 ${slave.inflationType} 的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心被大幅加长，仅仅为了遮住${his}那巨大的、塞满植入物的肚子的大部分。`);
						} else {
							r.push(`${slave.slaveName} 的背心被加长了许多，只是为了遮住 ${his} 巨大孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}背心根本无法遮住${his}那被${slave.inflationType}撑得巨大的肚子的下缘，因此${his}的裤子被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}背心根本遮不住${his}塞满植入物的巨大腹部的下侧，所以${his}裤子被加宽来弥补。`);
						} else {
							r.push(`那件${slave.slaveName}背心根本遮不住${his}巨大孕肚的下侧，所以${his}裤子被加宽以补上遮不住的部分。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心已经被大大地改大，以遮盖${his}充满${slave.inflationType}的庞大腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 背心已经被大大地改大了，以遮住 ${his} 腹部里装满植入物的庞大肚子。`);
						} else {
							r.push(`${slave.slaveName} 背心已经被大大地改大了，以遮住 ${his} 腹部里怀孕的庞大肚子。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心式裤装已经加长到${his}凸出的肚脐处，以确保${his}被${slave.inflationType}撑得巨大的肚子完全被遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心式裤子已经加长到${his}凸出的肚脐处，以确保${his}巨大的、装满植入物的肚子被完全遮住。`);
						} else {
							r.push(`${slave.slaveName}的背心式长裤已经加长到${his}凸出的肚脐处，以确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 背心的下摆因 ${his} 巨大且充满 ${slave.inflationType} 的腹部而垂到胯部高度。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 背心的下摆因 ${his} 塞满植入物的巨大腹部而垂到裆部高度。`);
						} else {
							r.push(`由于${his}巨大的孕肚，${slave.slaveName}背心的下摆垂到了裆部位置。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的背心被${his}极其肥大的肚子撑得紧绷绷的。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}背心的布料被顶到刚好在${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}背心的布料被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的腹部，${slave.slaveName}背心的布料被推高到刚好低于${his}胯部的位置。`);
						} else {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}背心的布料被顶到刚好在${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}背心的布料因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大、${slave.inflationType}肿胀的肚子，${slave.slaveName}背心的面料被微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}背心的布料被${his}那塞满植入物的巨大肚子微微顶起。`);
						} else {
							r.push(`${slave.slaveName}背心的布料因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的背心被${his}极其肥大的肚子撑满。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的背心被${his}又大又肥的肚子撑满。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName} 的背心被${his}孕肚明显撑起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心因${his}晃动的、装满${slave.inflationType}的肚子而明显鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的背心因 ${his} 塞满植入物的肚子而明显鼓起。`);
						} else {
							r.push(`${slave.slaveName} 的背心被${his}孕肚明显撑起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName} 的背心被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName} 的背心被${his}孕肚微微撑起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的背心被 ${his} 因 ${slave.inflationType} 而隆起的腹部轻轻撑起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的背心因 ${his} 被植入物撑圆的肚子而微微鼓起。`);
						} else {
							r.push(`${slave.slaveName} 的背心被${his}日渐隆起的肚子微微撑起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName} 的背心被 ${his} 圆润的肚子微微撑起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 的背心被${his}肚子微微撑圆。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName} 的背心勉强显出 ${his} 腹肌的轮廓。`);
					}
					break;
				case "a button-up shirt and panties":
				case "a button-up shirt":
				case "a t-shirt":
				case "a t-shirt and thong":
				case "an oversized t-shirt and boyshorts":
				case "an oversized t-shirt":
				case "sport shorts and a t-shirt":
				case "a t-shirt and jeans":
				case "a t-shirt and panties":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}衬衫的下摆紧绷地覆在${his}那巨大而塞满${slave.inflationType}的腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}衬衫的下摆紧绷地覆在${his}巨大而塞满植入物的肚子上。`);
						} else {
							r.push(`${slave.slaveName}衬衫的下摆紧绷在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫被大幅加长，只为遮住${his}装满${slave.inflationType}的庞大肚子的绝大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫被大幅加长，才勉强遮住${his}巨大无比的植入物撑大的肚子的大部分。`);
						} else {
							r.push(`${slave.slaveName}的衬衫被加长了许多，只为遮住${his}庞大无比的孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫根本不可能遮住${his}塞满${slave.inflationType}的巨大肚子的下缘，因此${his}的裤子已被加宽，以填补余量。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫根本遮不住${his}巨大的塞满植入物的肚子的下缘，所以${his}的裤子被加宽来弥补。`);
						} else {
							r.push(`${slave.slaveName}的衬衫根本遮不住${his}巨大的孕肚下缘，所以${his}裤子已被放宽，以补上遮不住的部分。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 衬衫已经被大大地改大了，以遮住 ${his} 腹部里装满 ${slave.inflationType} 的庞大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫已经被大大地改大了，以遮住${his}充满植入物的庞大腹部。`);
						} else {
							r.push(`${slave.slaveName}的衬衫已经被大大地改大了，以遮住${his}怀孕的庞大腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫裤子已被加长，延伸到${his}凸出的肚脐，以确保${his}塞满${slave.inflationType}的巨大肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫裤子已经加长，延伸到${his}凸出的肚脐，以确保${his}塞满植入物的巨大肚子被完全遮住。`);
						} else {
							r.push(`${slave.slaveName}衬衫的裤子已经加长到${his}凸出的肚脐，以确保${his}巨大的孕肚被完全遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 衬衫的下摆因 ${his} 巨大且充满 ${slave.inflationType} 的腹部而垂到胯部高度。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}巨大的、塞满植入物的肚子，${slave.slaveName}的衬衫下摆垂到了裆部高度。`);
						} else {
							r.push(`${slave.slaveName}的衬衫下摆因${his}巨大的孕肚而垂至胯部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的衬衫绷得紧紧的，勉强裹住${his}极其肥硕的腹部。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`由于${his}巨大的孕肚，${slave.slaveName}衬衫的下摆被顶起到刚好位于${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫下摆被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}装满植入物的巨大肚子，${slave.slaveName}衬衫的下摆被顶起到刚好在${his}胯部下方。`);
						} else {
							r.push(`由于${his}巨大的孕肚，${slave.slaveName}衬衫的下摆被顶起到刚好位于${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的衬衫下摆因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 衬衫的下摆因 ${his} 因 ${slave.inflationType} 而极度肿胀的腹部而微微上推。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 衬衫的下摆因 ${his} 塞满植入物的巨大腹部而微微上推。`);
						} else {
							r.push(`${slave.slaveName}的衬衫下摆因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的衬衫被${his}极其肥大的腹部撑得满满当当。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的衬衫被${his}肥大的腹部撑得满满当当。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的衬衫被${his}的孕肚撑得明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫因${his}装满${slave.inflationType}、晃动的肚子而明显鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫因${his}塞满植入物的肚子而明显鼓起。`);
						} else {
							r.push(`${slave.slaveName}的衬衫被${his}的孕肚撑得明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的衬衫被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的衬衫被${his}的孕肚微微撑起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫被${his}因${slave.inflationType}而鼓起的腹部微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫因${his}植入物撑圆的肚子而微微鼓起。`);
						} else {
							r.push(`${slave.slaveName}的衬衫被${his}渐渐隆起的肚子微微撑起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的衬衫因${his}圆胖的肚子而微微撑圆。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的衬衫被${his}的肚子撑得略微圆鼓。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的衬衫几乎勾勒不出${his}腹肌的轮廓。`);
					}
					break;
				case "a burkini":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 布基尼长上衣的下摆紧绷地覆在 ${his} 因 ${slave.inflationType} 而鼓胀的巨大腹部上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}布基尼长袍的下摆紧绷地横在${his}因塞满植入物而格外硕大的腹部上。`);
						} else {
							r.push(`${slave.slaveName}布基尼长上衣的下摆紧绷地覆在${his}巨大隆起的孕肚上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的布基尼长袍已被大幅加长，仅是为了遮住${his}巨大无比、灌满${slave.inflationType}的肚子的大部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的布基尼外袍已经大幅加长，只为遮住${his}塞满植入物的庞大腹部的大部分。`);
						} else {
							r.push(`${slave.slaveName}的布基尼长罩衫已被大幅加长，只为遮住${his}巨大无比的孕肚的大部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}布基尼的外衣根本遮不住${his}那被${slave.inflationType}撑得巨大的肚子下缘，所以${his}的裤子被加宽以弥补不足。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}布基尼的长衫根本无法遮住${his}装满植入物、硕大无比的大肚子下缘，因此${his}的裤子被加宽，以补上短缺的布料。`);
						} else {
							r.push(`${slave.slaveName}的布基尼外衣不可能遮住${his}巨大孕肚的下缘，所以${his}的裤子已经加宽以补足遮盖。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的布基尼上衣已经被大大地改大了，以遮住${his}充满${slave.inflationType}的庞大腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的布基尼长袍已经被大大地改大，以遮盖${his}巨大的植入物填充的腹部。`);
						} else {
							r.push(`${slave.slaveName}的布基尼长袍已经被大大地改大，以遮盖${his}巨大的怀孕腹部。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的布基尼长裤已经加长到 ${his} 外凸的肚脐处，以确保 ${his} 那巨大的、装满${slave.inflationType}的肚子被完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的布基尼裤装已经加长到${his}凸出的肚脐处，以确保${his}被植入物撑得巨大的肚子完全被遮住。`);
						} else {
							r.push(`${slave.slaveName}的布基尼裤装已加长至${his}凸出的肚脐处，以确保${his}巨大的孕肚完全被遮住。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`由于${his}那装满${slave.inflationType}的巨大肚子，${slave.slaveName}的布基尼长上衣下摆垂到了胯部的位置。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的肚子，${slave.slaveName}布基尼长袍的下摆垂至胯部高度。`);
						} else {
							r.push(`${slave.slaveName} 的布尔基尼泳装上衣下摆因 ${his} 巨大的孕肚而垂到胯部高度。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的布基尼紧绷着，勉强裹住${his}巨大肥厚的肚子。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}布基尼泳装的布料被顶到刚好在${his}胯部下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}布基尼的布料被${his}装满${slave.inflationType}的巨大肚子顶起，一直推到${his}的胯部正下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`由于${his}因植入物而巨大的腹部，${slave.slaveName}布尔基尼泳衣的布料被推高到刚好低于${his}胯部的位置。`);
						} else {
							r.push(`因${his}巨大的孕肚，${slave.slaveName}布基尼泳装的布料被顶到刚好在${his}胯部下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的布基尼布料因${his}明显隆起的孕肚而微微上移。`);
						} else if (isBellyFluidLargest) {
							r.push(`由于${his}巨大、${slave.inflationType}肿胀的肚子，${slave.slaveName}的布基尼面料被微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的布基尼布料被${his}那塞满植入物的巨大肚子微微顶起。`);
						} else {
							r.push(`${slave.slaveName}的布基尼布料因${his}明显隆起的孕肚而微微上移。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的布基尼被${his}极为肥硕的肚子撑满。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的布基尼被${his}肥大的肚子撑满。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的布基尼被${his}的孕肚撑得明显鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的布基尼被${his}颤动的、填满${slave.inflationType}的肚子明显顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的布基尼因${his}装满植入物的肚子而明显鼓起。`);
						} else {
							r.push(`${slave.slaveName}的布基尼被${his}的孕肚撑得明显鼓起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName} 的布基尼被${his}肥胖的肚子撑得鼓起。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的布基尼因${his}的孕肚而微微鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的布基尼被${his}${slave.inflationType}胀大的肚子微微顶起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的布基尼因${his}因植入物而隆起的肚子而微微鼓起。`);
						} else {
							r.push(`${slave.slaveName}的布基尼因${his}日渐隆起的腹部而微微鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的布基尼被${his}圆滚滚的肚子微微撑起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的布基尼被${his}的腹部微微撑圆。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的布基尼几乎显不出${his}腹肌的轮廓。`);
					}
					break;
				case "a hijab and blouse":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 小心确保 ${his} 的裙子不会从 ${his} 那因 ${slave.inflationType} 而肿胀的庞然巨腹上滑落。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}小心确保${his}的裙子不会从${his}因植入物而庞大无比的肚子上滑落。`);
						} else {
							r.push(`${slave.slaveName}小心地确保${his}的裙子不会从${his}巨石般巨大的孕肚上滑落。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 小心确保 ${his} 的裙子不会从 ${his} 那装满 ${slave.inflationType} 的泰坦般巨大的肚子上滑落。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}小心确保${his}的裙子不会从${his}因植入物而无比巨大的肚子上滑落。`);
						} else {
							r.push(`${slave.slaveName}小心确保${his}的裙子不会从${his}因怀孕而高高隆起的巨大肚子上滑落。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 小心确保 ${his} 的裙子不会从 ${his} 那巨大的、装满 ${slave.inflationType} 的肚子上滑落。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}小心确保${his}的裙子不会从${his}因植入物而巨大的肚子上滑落。`);
						} else {
							r.push(`${slave.slaveName}小心地确保${his}的裙子不会从${his}巨大的孕肚上滑落。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 小心确保 ${his} 的裙子不会从 ${his} 那因 ${slave.inflationType} 而胀得硕大的肚子上滑落。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}小心确保${his}的裙子不会从${his}因植入物而硕大的肚子上滑落。`);
						} else {
							r.push(`${slave.slaveName}小心地确保${his}的裙子不会从${his}硕大的孕肚上滑落。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`由于${his}那因${slave.inflationType}而肿胀的巨大肚子，${slave.slaveName}的裙子舒适地搭在${his}凸出的肚脐上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`多亏了${his}装满植入物的巨大肚子，${slave.slaveName}的裙子舒适地搭在${his}凸出的肚脐上方。`);
						} else {
							r.push(`多亏了 ${his} 巨大的孕肚，${slave.slaveName} 的裙子舒适地搭在 ${his} 凸出的肚脐上。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的裙子改装上了一条宽大的松紧带，以容纳${his}装满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的裙子加装了一条宽大的松紧带，以容纳${his}装满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的裙子改装上了一条宽大的松紧带，以容纳${his}巨大的孕肚。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}肥硕的大肚子从${his}裙子的两侧溢出来。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的衬衫绷得紧紧的，勉强裹住${his}硕大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫绷得紧紧的，几乎包不住${his}装满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫紧绷着，勉强裹住${his}塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的衬衫绷得紧紧的，勉强裹住${his}硕大的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}费力地想把${his}的裙子拉上去，好裹住${his}的大孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}费力地想把${his}的裙子拉上去，好裹住${his}极度肿胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}费力地拉${his}的裙子，想让它套住${his}塞满植入物的巨大腹部。`);
						} else {
							r.push(`${slave.slaveName}费力地想把${his}的裙子拉上去，好裹住${his}的大孕肚。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥大的肚子遮住了${his}裙子的上沿。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}又大又肥的肚子几乎遮住了${his}裙子的上缘。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的裙子被${his}的孕肚微微压下去。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的裙子被${his}颤抖的、装满${slave.inflationType}的肚子稍稍压下。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的裙子被${his}塞满植入物的肚子微微往下推。`);
						} else {
							r.push(`${slave.slaveName}的裙子被${his}的孕肚微微压下去。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的衬衫和裙子被${his}的肥肚子撑得鼓鼓的。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的衬衫和裙子因${his}的孕肚而鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫和裙子被${his}${slave.inflationType}而膨胀的肚子撑得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的上衣和裙子被${his}因植入物而隆起的肚子撑得鼓起。`);
						} else {
							r.push(`${slave.slaveName}的衬衫和裙子因${his}日渐隆起的肚子而鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的上衣和裙子因${his}微胖的肚子而微微鼓起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的上衣和裙子被${his}的肚子撑得微微圆隆。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的衬衫和裙子完全遮住了${his}结实的腹肌。`);
					}
					break;
				case "attractive lingerie":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨大如磐石般塞满${slave.inflationType}的肚子完全遮住了${his}的蕾丝丁字裤，并趁着它毫无束缚，鼓胀得无比巨大。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大无比、塞满植入物的肚子完全遮住了${his}的蕾丝丁字裤，并充分利用毫无束缚这一点，鼓得极其夸张。`);
						} else {
							r.push(`${slave.slaveName}庞大无比的孕肚完全遮住了${his}的蕾丝丁字裤。${His}裸露的腹部给了${his}的孩子们急需的继续生长的空间。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那颗被${slave.inflationType}塞得满满、无比巨大的肚子完全遮住了${his}的蕾丝丁字裤，并充分利用它毫无束缚的特点，剧烈地向外鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子完全遮住了${his}的蕾丝丁字裤，并充分利用毫无束缚这一点，鼓得极其巨大。`);
						} else {
							r.push(`${slave.slaveName}那庞大的孕肚完全遮住了${his}的蕾丝丁字裤。${His}的孩子们十分感激${his}露出的腹部所提供的空间，在狭窄的束缚中开心地扭动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}灌满的巨型肚子完全遮住了${his}蕾丝丁字裤，并尽情享受自由，沉甸甸地垂挂着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子完全遮住了${his}的蕾丝丁字裤，并充分利用这份自由，沉甸甸地垂着。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}的蕾丝丁字裤。${His}的孩子们很享受${his}露出的腹部所提供的空间。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那被${slave.inflationType}撑得巨大的肚子完全遮住了${his}的蕾丝丁字裤，并趁着无拘无束沉甸甸地垂着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子完全遮住了${his}的蕾丝丁字裤，并充分利用这份自由，沉甸甸地垂着。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}蕾丝丁字裤，并充分利用自由，大幅鼓起。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子完全遮住了${his}蕾丝丁字裤，并从${his}身体上沉重地凸出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子完全遮住了${his}的蕾丝丁字裤，并从${his}的身体上沉甸甸地鼓出来。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}蕾丝丁字裤，并从${his}身体上沉重地鼓出。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}肥硕无比的肚子完全遮住了${his}的蕾丝丁字裤。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}的蕾丝丁字裤。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子完全遮住了${his}蕾丝丁字裤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子完全遮住了${his}蕾丝丁字裤。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}的蕾丝丁字裤。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}大大的孕肚遮住了${his}的蕾丝丁字裤。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的蕾丝丁字裤紧紧勒住${his}极度膨大的肚子根部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的大肚子遮住了${his}蕾丝丁字裤。`);
						} else {
							r.push(`${slave.slaveName}大大的孕肚遮住了${his}的蕾丝丁字裤。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子遮住了${his}蕾丝丁字裤。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子遮住了${his}的蕾丝丁字裤。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的蕾丝丁字裤紧紧贴着${his}孕肚的底部。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装满${slave.inflationType}的肚腩晃动着遮住了${his}的蕾丝丁字裤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的蕾丝丁字裤紧紧勒住${his}填满植入物的肚子根部。`);
						} else {
							r.push(`${slave.slaveName}的蕾丝丁字裤紧紧贴着${his}孕肚的底部。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥硕的肚子遮住了${his}的蕾丝丁字裤。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚鼓在${his}蕾丝丁字裤上方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那因${slave.inflationType}而肿胀的肚子搁在${his}的蕾丝丁字裤上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓的肚子从${his}的蕾丝丁字裤上方鼓出。`);
						} else {
							r.push(`${slave.slaveName}渐大的肚子从${his}蕾丝丁字裤上方鼓出来。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子搭在${his}蕾丝丁字裤上方，遮住了裤腰顶部。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的蕾丝丁字裤正好位于${his}小腹微微隆起下方，使其完全显露。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}结实的腹肌醒目地展露在众人眼前。`);
					}
					break;
				case "a succubus outfit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的孕肚远远顶出${his}的束腰，束腰勉强系在肚子之上，在不断增加的压力下绷得快要散开。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的庞大肚子远远鼓出${his}束腰；束腰只在肚子上方勉强系住，并因${him}的惊人尺寸而绷得几乎要散开。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚远远顶出${his}的束腰，束腰勉强系在肚子之上，在不断增加的压力下绷得快要散开。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子远远鼓出${his}的束腰，${he}已尽其所能，也只能在肚子上方勉强系住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那填满植入物的巨大肚子远远鼓出${his}的束腰，而${he}已尽力把束腰上方勉强系住。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚远远顶出${his}的束腰，${he}已尽力将肚子上方的束腰勉强系上。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}灌满的巨型肚子远远挺出${his}束腰之外，束腰已被${he}尽可能紧地系在肚子上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子远远凸出${his}的束腰，而${he}已尽力在肚子上方系紧束腰。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚从${his}的束腰中远远挺出，而${he}已尽力把束腰系在它上方。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、塞满${slave.inflationType}的肚子凸出${his}的束腰，而${he}已尽力在肚子上方系紧束腰。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子从${his}束腰中凸出，${he}已尽其所能将束腰系在肚子上方。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚从${his}束腰中鼓出，${he}已尽其所能将束腰在孕肚上方系紧。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的孕肚从${his}的束腰中凸出，${he}已尽最大努力在肚子上方系紧束腰。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}怀孕且装满植入物的肚子从${his}束腰中凸出，${he}已尽其所能将束腰系在肚子上方。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚从${his}的紧身胸衣里鼓出来，${he}只能尽量把胸衣在它上方系紧。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥胖的肚子从${his}束腰中垂出，${he}已尽其所能将束腰在其上方系紧。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚从${his}束腰中挺出，束腰已在肚子上方尽${he}所能地系紧。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、塞满${slave.inflationType}的肚子凸出${his}的束腰，而${he}已尽力在肚子上方系紧束腰。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子从${his}的束腰中挺出，而${he}已尽力把束腰系在它上方。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚从${his}束腰中挺出，束腰已在肚子上方尽${he}所能地系紧。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚从${his}的束腰中凸出，${he}已尽最大努力在肚子上下两侧系紧束腰。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子凸出${his}的束腰，而${he}已尽力在肚子的上方和下方系紧束腰。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的大肚子从${his}的束腰里鼓出来，${he}已尽其所能把束腰在肚子上方和下方系好。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚从${his}的束腰中凸出，${he}已尽最大努力在肚子上下两侧系紧束腰。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子从${his}的束腰中垂出来，而${he}已尽力在肚子的上方和下方系紧束腰。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}又大又肥的肚子从${his}的束腰中垂出，束腰在肚子上下两侧系紧，让肚子自由垂挂。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚从${his}束腰中挺出，束腰在孕肚上下方系带。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}晃动着的填满${slave.inflationType}的肚子从${his}的束腰里鼓了出来，束腰在它的上方和下方分别系着带子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的肚子从${his}的束腰中凸出来，束腰在肚子上方和下方都系了带。`);
						} else {
							r.push(`${slave.slaveName}的孕肚从${his}束腰中挺出，束腰在孕肚上下方系带。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥胖的肚子从${his}的束腰中鼓了出来，束腰在肚子上方和下方系紧，任由肚子松垂。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚从${his}的束胸衣中探出，束胸衣在肚子上方和下方都系着带子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 被 ${slave.inflationType} 撑大的肚子从 ${his} 的束腰中露出来，束腰在它上下都系紧了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓鼓的肚子从${his}的束腰中露出来，束腰在肚子上方和下方都系了带。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的孕肚从${his}束腰中探出，束腰在肚子上方和下方都系着带子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆胖的肚子从${his}束腰中探出来，束腰在肚子上方和下方系紧，好让它自由垂着。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的下腹从${his}束腰下微微鼓出，束腰只在肚子上方系紧以避免不适。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}分明的腹肌被${his}束腰完全遮住。`);
					}
					break;
				case "a slutty maid outfit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装完全遮不住${his}那庞然巨物般、充满${slave.inflationType}的肚子，但服装里有一件薄白衬衫，温顺地搭在${his}的胃部上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙完全遮不住${his}那塞满植入物的庞大肚子，但这套服装包括一件薄薄的白色衬衫，温顺地搭在${his}的腹部上方。`);
						} else {
							r.push(`${slave.slaveName}的女仆装完全遮不住${his}那硕大隆起的孕肚，不过这套服装配有一件薄薄的白衬衫，温顺地覆在${his}紧绷的肚腹上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装完全遮不住${his}那泰坦般、充满${slave.inflationType}的肚子，但服装里有一件薄白衬衫，温顺地搭在${his}的胃部上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装完全遮不住${his}那装满植入物的巨大肚子，不过这套服装配有一件薄薄的白色衬衫，服帖地搭在${his}的腹部上。`);
						} else {
							r.push(`${slave.slaveName}的女仆装完全遮不住${his}那巨大的孕肚，但这套衣服配有一件薄薄的白色衬衫，温顺地搭在${his}隆起的腹部上。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装完全遮不住${his}那充满${slave.inflationType}的巨大肚子，但服装里有一件薄白衬衫，温顺地搭在${his}的胃部上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装完全无法遮住${his}塞满植入物的巨大肚子，但这套服装包含一件薄白衬衫，只能温顺地搭在${his}的肚子上。`);
						} else {
							r.push(`${slave.slaveName}的女仆装完全无法遮住${his}巨大的孕肚，但这套服装包含一件薄白衬衫，只能温顺地搭在${his}蠕动着的肚子上。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装完全遮不住${his}那充满${slave.inflationType}的庞大肚子，但服装里有一件薄白衬衫，温顺地搭在${his}的胃部上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装根本遮不住${his}那装满植入物的巨大腹部，但整套服装里有一件薄白衬衫，服帖地搭在${his}的腹部上。`);
						} else {
							r.push(`${slave.slaveName}的女仆装完全无法遮住${his}巨大的孕肚，但套装包含一件薄白色衬衫，温顺地搭在${his}腹部上方。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装无法遮住${his}塞满${slave.inflationType}的巨大肚子，但套装包含一件薄白色衬衫，温顺地搭在${his}腹部上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装遮不住${his}填满植入物的巨大肚子，但整套服装包括一件薄白衬衫，服帖地搭在${his}肚子上。`);
						} else {
							r.push(`${slave.slaveName}的女仆装无法遮住${his}巨大的孕肚，不过这身装扮配有一件薄薄的白色衬衫，温顺地搭在${his}的肚子上。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙无法遮住${his}巨大的、充满${slave.inflationType}的腹部，但服装包括一件薄白衬衫，也同样什么都遮不住。它温顺地搭在${his}的肚子上，几乎起不到作用。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙遮不住${his}巨大、填满植入物的肚子，但服装包括一件薄白衬衫，同样什么都遮不住。它温顺地搭在${his}的肚子顶部，几乎毫无作用。`);
						} else {
							r.push(`${slave.slaveName}的女仆装遮不住${his}巨大的孕肚，而配套的薄白衬衫也早已完全穿不下了，只能勉强搭在${his}的肚子上，起不到什么作用。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的女仆装根本遮不住${his}那臃肿至极的腹部，但这套服装却附带一件单薄的白色衬衣，当它被撑开时，勉强能遮住${his}上腹部的一小部分，而下面那团肥肉则在布料下不断扭动，时而滑出束缚，露出油腻的皮肤，随着每一次呼吸，那柔软的肉块都像是在亵渎布料的边缘，不断挣扎着想要逃脱。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的女仆装遮不住${his}巨大的孕肚，但这套服装包括一件薄白衬衫；衬衫被撑开后，也只勉强遮住${his}肚子的一半。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙无法遮盖${his}巨大的${slave.inflationType}填充的腹部，但这套服装包括一件薄薄的白色衬衫，当被拉伸时，只能勉强遮住${his}的半边腹部。${He}几乎无法阻止它频繁地向上滑动，然而。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙遮不住${his}塞满植入物的巨大肚子，但这套服装包括一件薄白衬衫，被撑开后也只能遮住${his}胃部的一半。然而，${He}几乎无法阻止它频繁地继续往上滑。`);
						} else {
							r.push(`${slave.slaveName}的女仆装遮不住${his}巨大的孕肚，但这套服装包括一件薄白衬衫，撑开后也只能遮住${his}肚子的一半。然而，${He}几乎无法阻止它经常一路往上滑。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的女仆装无法遮住${his}的大孕肚，但这套服装包含一件薄白衬衫，被撑开时勉强能裹住${his}的肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装遮不住${his}那极度膨胀的肚子，但服装里有一件薄白衬衫，拉紧时勉强能包住${his}膨胀的胃部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装遮不住${his}那充满植入物的大肚子，但服装里有一件薄白衬衫，拉紧时勉强能包住${his}的胃部。`);
						} else {
							r.push(`${slave.slaveName} 的女仆装遮不住 ${his} 的大孕肚，但这套服装包括一件薄白衬衫，拉扯之后也勉强包住 ${his} 的胃部。然而，${He} 几乎无法阻止它频繁往上滑。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的女仆裙无法遮住${his}巨大肥胖的腹部，但这套服装包括一件薄薄的白色衬衫，当被拉伸时，勉强能包裹住${his}的腹部。${He}几乎无法阻止它随着${he}的移动而向上滑动。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的女仆装遮不住${his}又大又肥的肚子，但这套服装配有一件薄白衬衫，绷紧之后好歹能兜住${his}的腹部。不过，它几乎无法阻止那团肉晃动。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的女仆裙没能遮住${his}的孕肚，但这套服装配有一件薄白衬衫，紧紧贴着${his}的肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装无法遮住${his}晃动的、塞满${slave.inflationType}的肚子，但套装包含一件薄白色衬衫，紧紧贴合${his}胀大的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装遮不住${his}塞满植入物的肚子，但这套服装配有一件薄白衬衫，紧紧裹住${his}的肚子。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙没能遮住${his}的孕肚，但这套服装配有一件薄白衬衫，紧紧贴着${his}的肚子。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的女仆装遮不住${his}肥胖的肚子，但这套服装配有一件薄白衬衫，勉强把${his}的肚腩兜住。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的女仆装被${his}微凸的孕肚撑得略微鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装被${his}因${slave.inflationType}而肿胀的肚子微微撑起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装被${his}因植入物而圆鼓鼓的腹部微微撑起。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙被${his}渐渐变大的肚子微微撑起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的女仆裙被${his}圆胖的肚子微微撑起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的女仆装绷得很紧，显出了${his}下腹的微微弧度。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的女仆装完全遮住了${his}精壮的腹肌，但紧得足以隐约显出六块腹肌。`);
					}
					break;
				case "a nice maid outfit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙几乎算是保守的，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧地贴合着${his}那巨大的、装满${slave.inflationType}的腹部，尽管它无法掩盖${his}突出的肚脐，从前面探出头来，并突显出${he}的庞大。${His}的围裙无法承受其宽度，仅仅勉强覆盖了${his}腹部的中间部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙几乎算是保守的，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧地贴合着${his}那巨大的、植入物填充的腹部，尽管它无法掩盖${his}突出的肚脐，从前面探出头来，并突显出${he}的庞大。${His}的围裙无法承受其宽度，仅仅勉强覆盖了${his}腹部的中间部分。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}那巨大的怀孕腹部，但并未遮掩${his}突出的肚脐和隆起的腹部，也未掩盖${he}已经变得多么庞大。${His}的围裙无法承受其宽度，仅仅覆盖了${his}腹部的中部。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}那巨大的、充满${slave.inflationType}的腹部，但并未遮掩${his}突出的肚脐，从前面突出，也引起了人们对${he}体型庞大程度的关注。${His}的围裙无法承受其宽度，仅仅覆盖了${his}腹部的中部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}那巨大的植入物充满的腹部，但并未遮掩${his}突出的肚脐，从前面突出，也引起了人们对${he}体型庞大程度的关注。${His}的围裙无法承受其宽度，仅仅覆盖了${his}腹部的中部。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大隆起的腹部，但并未遮掩${his}突出的肚脐和鼓胀的腹部，也未掩盖${he}已变得多么庞大。${His}的围裙无法承受其宽度，只能遮住${his}腹部的中间部分。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大且${slave.inflationType}充满的腹部，但并未遮掩${his}突出的肚脐，从前面突出来，并突显出${he}已变得多么庞大。${His}的围裙无法承受其宽度，只能遮住${his}腹部的中间部分。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大植入物充满的腹部，但并未遮掩${his}突出的肚脐，从前面突出来，并突显出${he}已变得多么庞大。${His}的围裙无法承受其宽度，只能遮住${his}腹部的中间部分。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大隆起的怀孕腹部，但并未遮掩${his}突出的肚脐，从前面探出，也突显了${he}已经有多大了。${His}的围裙无法遮住其宽度，只能覆盖${his}隆起的中部。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大且${slave.inflationType}充满的腹部，但并未遮掩${his}突出的肚脐，从前面探出，也突显了${he}已经有多大了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大植入物充满的腹部，但并未遮掩${his}突出的肚脐，从前面探出，也突显了${he}已经有多大了。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大的怀孕腹部，尽管它无法掩盖${his}突出的肚脐，从前面探出，也突显了${he}已经有多大了。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大的${slave.inflationType}充满的腹部，尽管它无法掩盖${his}突出的肚脐，从前面探出，也突显了${he}已经有多大了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别定制，以应对像${him}这样怀孕的奴隶。它紧紧贴合${his}巨大的植入物充满的腹部，尽管它无法掩盖${his}突出的肚脐，从前面探出，也突显了${he}已经有多大了。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守，尽管它已被特别裁剪以适应像${him}这样怀孕的奴隶。它紧紧地包裹着${his}巨大的怀孕腹部，但对${his}突出的肚脐却无能为力，肚脐从前面突出来，也突显出${he}已经变得多么庞大。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它勉强遮住${his}那道劈开充满${slave.inflationType}肚子的巨大接缝，却无法遮住${his}从正面顶出的凸肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它勉强遮住${his}那因塞满植入物而巨大、几乎撑裂接缝的肚子，却遮不住${his}那从正面顶出的凸肚脐。`);
						} else {
							r.push(`${slave.slaveName}的女仆裙几乎显得保守。它勉强遮住了${his}巨大的怀孕腹部，但无法隐藏${his}突出的肚脐，从前面突出来。如果${he}再继续长大，${he}就有可能在接缝处撕裂${his}的服装。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的女仆装几乎算得上保守，勉强包住${his}极其肥胖的肚子。接缝紧绷在${his}晃动的肉团上。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它完全遮住了${his}硕大的孕肚，不过遮不住${his}凸出的肚脐，从正面顶了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它完全遮住了${his}硕大的、塞满${slave.inflationType}的肚子，不过无法遮住${his}凸出的肚脐从前方顶出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它完全遮住了${his}塞满植入物的巨大肚子，却藏不住${his}从正面顶出的凸起肚脐。`);
						} else {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它完全遮住了${his}硕大的孕肚，不过遮不住${his}凸出的肚脐，从正面顶了出来。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它完全遮住了${his}大大的孕肚，不过遮不住${his}凸出的肚脐，从正面顶了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆裙几乎算得上保守。它完全遮住了${his}巨大肿胀的肚子，却丝毫掩盖不了其大小和形状。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它完全遮住了${his}塞满植入物的硕大肚子，却藏不住${his}从正面顶出的凸起肚脐。`);
						} else {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守。它完全遮住了${his}大大的孕肚，不过遮不住${his}凸出的肚脐，从正面顶了出来。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的女仆装几乎算是保守的；它把${his}那硕大肥胖的肚子完全遮住，却丝毫掩盖不了它有多大、多么松软晃荡。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的女仆装几乎算得上保守；它把${his}又大又肥的肚子完全遮住了，却丝毫掩盖不了那肚子有多大、晃得有多厉害。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的女仆裙几乎算得上保守；它完全遮住了${his}的孕肚，却丝毫掩盖不了肚子有多大。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守；它完全遮住了${his}那晃动的、装满${slave.inflationType}的肚子，却丝毫掩盖不了它的大小和晃动。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守；它完全遮住了${his}塞满植入物的肚子，却丝毫无法掩饰它有多么巨大。`);
						} else {
							r.push(`${slave.slaveName}的女仆装几乎算得上保守；它完全遮住了${his}怀孕的肚子，却丝毫无法掩饰它已经变得有多大。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的女仆装几乎算得上保守；它完全遮住了${his}肥胖的肚子，但丝毫掩盖不了它有多大。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的女仆装近乎保守，完全遮住了${his}小肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的女仆装近乎保守；完全遮住了${his}因${slave.inflationType}而鼓胀的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的女仆装几乎算得上保守；它完全遮住了${his}被植入物撑圆的肚子。`);
						} else {
							r.push(`${slave.slaveName}的女仆装近乎保守，完全遮住了${his}日渐隆起的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的女仆装近乎保守，完全遮住了${his}圆润的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的女仆装近乎保守，完全遮住了${his}日渐隆起的肚子。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的女仆装近乎保守，完全遮住了${his}线条分明的腹肌。`);
					}
					break;
				case "a fallen nuns habit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，完全露出${his}如山般巍然的、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开着，完全露出${his}如巨石般鼓胀、装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开垂着，完全露出${his}硕大无比的孕肚。${His}的孩子们非常感激这份自由，尽管里面仍然相当拥挤。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，完全露出${his}巨人般的、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开着，完全露出${his}泰坦般巨大的植入物肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着，完全露出${his}巨大的孕肚。${His}的孩子们很享受这份自由。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，完全露出${his}庞大无比的、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开着，完全露出${his}装满植入物的硕大肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}硕大无比的孕肚。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，完全露出${his}巨大的、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开着，完全露出${his}装满植入物的庞大肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，完全露出${his}巨型塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开着，完全露出${his}装满植入物的巨型肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}巨大的孕肚。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，任由${his}极其肥硕的肚子垂在外面。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}硕大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，完全露出${his}硕大的、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开着，完全露出${his}装满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}硕大的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}大孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}极度肿胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服的束腰敞开着，完全露出${his}装满植入物的大肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}大孕肚。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，任由${his}极为肥胖的肚子垂在外面。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，任由${his}硕大肥胖的肚子垂在外面。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的乳胶修女服束腰完全敞开垂着，彻底露出${his}孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}乳胶修女服的束腰敞开着，完全露出${his}颤动着的、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的乳胶修女服束腰敞开着垂下，完全露出${his}填满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}的乳胶修女服束腰完全敞开垂着，彻底露出${his}孕肚。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的乳胶修女服的束腰勉强绷在${his}肥胖的肚子上，赘肉从每个开口挤出来。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}乳胶修女服的束腰艰难地裹住${his}微微隆起的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的乳胶修女服的束腰艰难地束缚着${his}被${slave.inflationType}撑大的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}乳胶修女服的束腰艰难地裹住${his}被植入物撑圆的肚子。`);
						} else {
							r.push(`${slave.slaveName}乳胶修女服的束腰勉力束住${his}日渐隆起的腹部。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}乳胶修女服的束腰紧压着${his}微胖的肚子，把赘肉从下方挤了出来。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的乳胶修女服束腰不适地挤压着${his}下腹的微微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}乳胶修女服里的束腰紧紧裹着${his}紧实的腹肌。`);
					}
					break;
				case "a penitent nuns habit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨石般、塞满植入物的大肚子把${his}的修女服撑到了极限，看起来简直大逆不道。粗布更加刺激了${his}紧绷又极为敏感的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那巨石般、塞满植入物的大肚子把${his}的修女服撑到了极限，看起来简直大逆不道。粗布更加刺激了${his}紧绷又极为敏感的皮肤。`);
						} else {
							r.push(`${slave.slaveName}'s 巨大的怀孕腹部伸展 ${his}习惯到了极限，看起来简直亵渎神明。粗糙的布料加剧了${his}拉伸，非常敏感的皮肤；更糟糕的是，因为${his} 痛苦导致 ${his} 让婴儿们尽可能地在里面扭动 ${his} 狭窄的子宫。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那填满植入物的巨大肚子撑紧了${his}的修女服，看上去简直亵渎至极。粗糙的布料刺激着${his}过度紧绷、非常敏感的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那填满植入物的巨大肚子撑紧了${his}的修女服，看上去简直亵渎至极。粗糙的布料刺激着${his}过度紧绷、非常敏感的皮肤。`);
						} else {
							r.push(`${slave.slaveName}的巨大型怀孕腹部拉伸了${his}习惯并看起来绝对亵渎神明。粗糙的布料加剧了${his}过于紧绷，非常敏感的皮肤；更糟糕的是，因为${his} 痛苦导致 ${his}的婴儿开始扭动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子完全撑满了${his}的修女服，看起来极其亵渎。粗布刺激着${his}那宽阔、紧绷、敏感的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子完全撑满了${his}的修女服，看起来极其亵渎。粗布刺激着${his}那宽阔、紧绷、敏感的皮肤。`);
						} else {
							r.push(`${slave.slaveName}的巨型怀孕腹部完全填满了${his}习惯的同时看起来绝对亵渎神明。粗糙的布料加剧了${his} 宽松、紧致、敏感的皮肤；尤其因为 ${his} 痛苦导致 ${his}的婴儿开始扭动。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子把${his}的修女服撑得满满的，看起来绝对亵渎。粗糙的布料刺激着${his}宽阔、紧绷、敏感的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子把${his}的修女服撑得满满的，看起来绝对亵渎。粗糙的布料刺激着${his}宽阔、紧绷、敏感的皮肤。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚塞满了${his}修女服，看起来绝对亵渎。粗糙的布料刺激着${his}宽阔、紧绷、敏感的皮肤。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}穿着修女服，顶着如此巨大的、装满植入物的肚子，看起来简直亵渎神明。粗糙的布料刺激着${his}敏感且被过度撑开的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}穿着修女服，顶着如此巨大的、装满植入物的肚子，看起来简直亵渎神明。粗糙的布料刺激着${his}敏感且被过度撑开的皮肤。`);
						} else {
							r.push(`${slave.slaveName}穿着修女服，顶着如此巨大的孕肚，看上去简直亵渎神明。粗糙的布料刺激着${his}敏感且被过度撑开的皮肤。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}肥硕无比的肚子把${his}修女服撑得满满当当。多余的皮肤再加上${his}过度的晃动，让粗糙的布料格外磨人，毫不留情。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}穿着修女服，挺着如此巨大的孕肚，看上去简直大逆不道。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}穿着修女服，肚子被${slave.inflationType}撑得巨大又晃动，看起来简直亵渎神明。粗糙的布料刺激着${his}敏感而绷紧的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}穿着修女服，塞满植入物的巨大肚子让${slave.slaveName}显得极其亵渎。粗布刺激着${his}敏感而绷紧的皮肤。`);
						} else {
							r.push(`${slave.slaveName}挺着如此巨大的孕肚穿着修女服，看起来简直大逆不道。粗糙的布料刺激着${his}敏感而绷紧的皮肤。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}穿着修女服，挺着这么大的孕肚，看上去简直大逆不道。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}挺着如此肿胀的巨大肚子穿着修女服，看起来简直大逆不道。粗糙的布料刺激着${his}敏感而绷紧的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}穿着修女服，挺着被植入物撑得如此巨大的肚子，看上去简直亵渎神明。粗糙的布料刺激着${his}敏感且被撑开的皮肤。`);
						} else {
							r.push(`${slave.slaveName}挺着这么大的孕肚穿着修女服，看起来简直大逆不道。粗糙的布料刺激着${his}敏感而绷紧的皮肤。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子把${his}的修女服撑得满满的。多余的皮肤加上${his}过度的晃动，让粗糙的布料格外令人难受。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}又大又肥的肚子撑满了${his}的修女服。多余的皮肤加上${his}过度的晃动，让粗糙的布料格外令人难受。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName} 穿着修女服、挺着孕肚，看起来完全是亵渎。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}穿着修女服，肚子里装满${slave.inflationType}并晃动着，看上去简直亵渎神明。粗糙的布料刺激着${his}敏感且被撑开的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 穿着修女服，腹部满是植入物，看起来绝对亵渎。粗糙的布料刺激着 ${his} 敏感绷紧的皮肤。`);
						} else {
							r.push(`${slave.slaveName}穿着修女服、挺着孕肚，看起来简直大逆不道。粗糙的布料刺激着${his}敏感而绷紧的皮肤。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子撑满了${his}的修女服。粗布有许多额外绷出的皮肤可供摩擦刺激。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的修女服被${his}微隆的孕肚轻轻顶起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的修女服被${his}因${slave.inflationType}而肿胀的肚子轻轻顶起。粗布刺激${his}敏感的皮肤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的修女服被${his}因植入物而圆鼓的肚子微微撑起。粗糙的布料刺激着${his}敏感的皮肤。`);
						} else {
							r.push(`${slave.slaveName}的修女服在${his}渐大的肚子上微微鼓起。粗糙的布料刺激着${his}敏感的皮肤。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的修女袍从${his}胖乎乎的腹部微微鼓起。粗布充分利用了多出来的表面积。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的修女服或许能遮住${his}修女服微微隆起的部分，但粗糙的布料让${him}完全察觉到它的存在。`);
					} else if (slave.muscles > 30) {
						r.push(`未找到${slave.slaveName}的竞争目标“${his}” `);
					}
					break;
				case "a Santa dress":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的裙子腰带已经无法环绕${his}那庞大且充满${slave.inflationType}的腹部，更不用说${his}整个身体了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的裙子腰带再也无法环绕住${his}那充满植入物的庞大腹部，更不用说${his}整个身体了。`);
						} else {
							r.push(`${slave.slaveName}的裙子腰带再也无法环绕住${his}那怀孕的庞大腹部，更不用说${his}整个身体了。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 连衣裙的下摆因 ${his} 因 ${slave.inflationType} 而鼓胀的巨型腹部而变得紧绷。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连衣裙下摆因${his}装满植入物的巨大腹部而绷紧。`);
						} else {
							r.push(`${slave.slaveName}连衣裙的下摆因${his}无比巨大的孕肚而绷得紧紧的。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}连衣裙上的毛边因被${his}巨大的、塞满${slave.inflationType}的肚子撑开而显得破烂不堪。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}连衣裙上的毛边因被${his}巨大、塞满植入物的肚子撑开而显得参差不齐。`);
						} else {
							r.push(`${slave.slaveName}连衣裙上的毛皮镶边被${his}巨大的孕肚撑得破烂不堪。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}连衣裙的厚布料被${his}塞满${slave.inflationType}的巨大肚子撑得变薄。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 连衣裙的厚布料被 ${his} 装满植入物的巨大肚子撑得很薄。`);
						} else {
							r.push(`${slave.slaveName}连衣裙的厚实布料被${his}巨大的孕肚撑得又薄又紧。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}连衣裙的腰带被直接粘在了衣服上，而不是试着真正环绕${his}灌满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}连衣裙的腰带是直接粘在裙子上的，而不是真的试图环绕${his}塞满植入物的巨大腹部。`);
						} else {
							r.push(`${slave.slaveName}连衣裙的腰带被直接粘在了裙子上，而不是真的去环绕${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨大且装满${slave.inflationType}的肚子的下缘正把${his}连衣裙的腰带撑到快要断裂。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而巨大的肚子下缘正把${his}连衣裙的腰带撑到断裂边缘。`);
						} else {
							r.push(`${slave.slaveName} 巨大孕肚的下缘正把 ${his} 连衣裙的腰带撑到快要断裂的程度。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName} 极其肥胖的肚子凸显了${his}节日礼服的设计，同时将其撑得紧绷。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName} 的皮带只能勉强围住${his}巨大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的皮带勉强才能围住${his}那被${slave.inflationType}填满的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的皮带只能勉强围住${his}塞满植入物的巨大腹部。`);
						} else {
							r.push(`${slave.slaveName} 的皮带只能勉强围住${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的腰带正勉强试图完全围住${his}的大孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的腰带难以完全围住${his}因${slave.inflationType}而巨大肿胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的腰带正艰难地试图完全围住 ${his} 塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的腰带正勉强试图完全围住${his}的大孕肚。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子凸显了${his}节日礼服的设计，却把它撑得严重变形。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}又大又肥的肚子把${his}腰上的皮带撑开了。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName} 连衣裙上的腰带已经松开，以容纳 ${his} 怀孕腹部明显的隆起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}裙子上的腰带已经松开，以容纳${his}装满${slave.inflationType}的肚子晃动时形成的明显隆起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}连衣裙上的腰带已被放松，以容纳${his}因植入物而明显隆起的肚子。`);
						} else {
							r.push(`${slave.slaveName} 连衣裙上的腰带已经松开，以容纳 ${his} 怀孕腹部明显的隆起。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子从${his}腰间的皮带四周鼓了出来。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}连衣裙的腰带搭在${his}怀孕隆起的小腹上方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 连衣裙的腰带位于 ${his} 因 ${slave.inflationType} 而肿胀的腹部那平缓凸起之上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}裙装的腰带搭在${his}因植入物而圆鼓的腹部柔和隆起之上。`);
						} else {
							r.push(`${slave.slaveName}连衣裙的腰带搭在${his}日渐隆起的小腹上方。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的裙子被${his}圆滚滚的肚子微微撑起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的连衣裙被${his}的腹部撑得微微圆鼓。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}连衣裙的布料足够厚，能遮住${his}腹肌的轮廓。`);
					}
					break;
				case "overalls":
				case "overalls and flannel":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房让${his}的工装裤远离${his}难以理解的、极度肿胀的、充满${slave.inflationType}的腹部，但它们几乎无法掩盖其庞大的身躯，因为其淫秽地从紧绷的衣物后方膨胀出来。`);
							} else {
								r.push(`${slave.slaveName}的背带裤只能遮住${his}那深不可测、极度膨胀、塞满${slave.inflationType}的腹部中央相对较小的一条区域。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨石般的乳房将${his}的工装裤挡开，远离${his}那难以理解的、极度膨胀的、植入物填充的腹部，但它们几乎无法掩盖其庞大的身躯，随着紧绷的衣物从后面淫秽地膨胀开来。`);
							} else {
								r.push(`${slave.slaveName}的背带裤只能遮住${his}深不可测、过度膨胀、装满植入物的肚子中央相对较小的一条。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大乳房将${his}的工装裤推开，远离${his}深不可测、极度肿胀的怀孕腹部，但几乎无法掩盖其庞大的体积，因为它们从被拉伸的衣物后面淫荡地膨胀。`);
							} else {
								r.push(`${slave.slaveName}的背带裤只能遮住${his}深不可测、极度膨胀的孕肚中央相对很小的一条。`);
							}
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大胸部将${his}的工装裤从${his}那充满${slave.inflationType}的庞大腹部推开，但这些工装裤并不能掩盖其庞大的身躯，它淫荡地膨胀着，从紧绷的衣物后方显露出来。`);
							} else {
								r.push(`${slave.slaveName} 的背带裤在${his}巨石般巨大的、装满${slave.inflationType}的肚子的敏感皮肤上勒出凹痕。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大乳房将${his}的工装裤推开，远离${his}巨大的植入物填充的腹部，但几乎无法掩盖其庞大的体积，因为它们从被过度拉伸的衣物后面淫荡地膨胀。`);
							} else {
								r.push(`${slave.slaveName}的背带裤在${his}塞满植入物的硕大肚子的敏感皮肤上勒出凹痕。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大乳房将${his}的工装裤从${his}那隆起的怀孕腹部推开，但几乎无法掩盖其庞大的身躯，它淫荡地从紧绷的衣物后方膨胀开来。`);
							} else {
								r.push(`${slave.slaveName}的背带裤勒进${his}巨石般孕肚的敏感皮肤。`);
							}
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大乳房将${his}的工装裤从${his}巨大的、充满${slave.inflationType}的腹部推开，但这些工装裤几乎无法掩盖其庞大的体积，因为它们从被拉伸的衣物后方溢出。`);
							} else {
								r.push(`${slave.slaveName}的背带裤费力地压着${his}因${slave.inflationType}充盈而巨硕的肚子。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大胸部将${his}的工装裤从${his}巨大的植入物填充的腹部推开，但这些工装裤被拉伸得紧紧贴着身体，几乎无法掩盖其庞大的体积。`);
							} else {
								r.push(`${slave.slaveName}的背带裤用力挤压着${his}巨大的、被植入物撑满的腹部。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大乳房将${his}的工装裤推开，远离${his}巨大的怀孕腹部，但几乎无法掩盖其体积和形状，因为它们从拉伸的衣物后面溢出。`);
							} else {
								r.push(`${slave.slaveName}的背带裤试图压住${his}巨大的孕肚，却让那团蠕动的隆起自由鼓出。`);
							}
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨大乳房将${his}的工装裤推开，远离${his}巨大的充满${slave.inflationType}的腹部，但几乎无法掩盖其体积，因为它们从紧绷的衣物后面鼓胀而出。`);
							} else {
								r.push(`${slave.slaveName}的背带裤顶着${his}巨大的、满是${slave.inflationType}的腹部。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤向外推，远离${his}巨大的植入物填充的腹部，但它们几乎无法掩盖其体积，因为腹部从紧身的衣物下鼓了出来。`);
							} else {
								r.push(`${slave.slaveName}的背带裤紧顶着${his}因植入物而鼓起的巨大肚子。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的胸部将${his}的工装裤向外推，远离${his}巨大的怀孕腹部，但它们几乎无法掩盖其体积，因为腹部从紧绷的衣物后方鼓了出来。`);
							} else {
								r.push(`${slave.slaveName}的背带裤紧绷在${his}巨大的孕肚上。`);
							}
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤推开，远离${his}巨大的${slave.inflationType}填充的腹部，但它们几乎无法掩盖其尺寸。`);
							} else {
								r.push(`${slave.slaveName}的背带裤前襟勉强只能遮住${his}巨大、充满${slave.inflationType}的肚子的四分之一。`);
							}
							r.push(`${He}松开了${his}的裤子，给那沉甸甸的圆球腾出更多空间。`);
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}庞大的乳房将${his}的工装裤推开，远离${his}巨大的植入物填充的腹部，但几乎无法隐藏其尺寸。`);
							} else {
								r.push(`${slave.slaveName}的背带裤前襟几乎只能遮住${his}那塞满植入物的巨大肚子的四分之一。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤推离 ${his} 巨大的怀孕肚子，但对隐藏其大小几乎无能为力。`);
							} else {
								r.push(`${slave.slaveName}背带裤的前襟几乎遮不住${his}那硕大孕肚的四分之一。`);
							}
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 巨大的 ${slave.inflationType} 充满植入物的肚子略微暴露在外。`);
							} else {
								r.push(`${slave.slaveName}装满${slave.inflationType}的巨型肚子把${his}的背带裤布料撑得紧绷。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}巨大的植入式腹部略微暴露出来。`);
							} else {
								r.push(`${slave.slaveName}装满植入物的巨大肚子撑紧了${his}背带裤的布料。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}巨大的怀孕腹部略微暴露在外。`);
							} else {
								r.push(`${slave.slaveName}巨大的孕肚把${his}背带裤的布料绷得紧紧的。`);
							}
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 巨大的 ${slave.inflationType} 充满植入物的肚子部分暴露在外。`);
							} else {
								r.push(`${slave.slaveName}背带裤的前襟勉强只能遮住${his}那塞满${slave.inflationType}的巨大肚子的三分之一。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 植入物填充的腹部部分暴露在外。`);
							} else {
								r.push(`${slave.slaveName}背带裤的前襟几乎遮不住${his}那塞满植入物的巨大肚子的三分之一。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤顶得如此之远，以至于${his}巨大的怀孕腹部部分暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤前部勉强遮住${his}巨大孕肚的三分之一。`);
							}
							r.push(`${He} 解开了${his}的裤子，给紧实的隆起更多空间。`);
						}
					} else if (slave.belly >= 45000) {
						if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 巨大的 ${slave.inflationType} 充满植入物的肚子一半暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤前襟几乎遮不住${his}那巨大的、塞满${slave.inflationType}的孕肚的一半。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 植入物填充的腹部一半暴露在外。`);
							} else {
								r.push(`${slave.slaveName}背带裤的前襟几乎遮不住${his}那塞满植入物的巨大孕肚的一半。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}巨大的怀孕腹部一半暴露在外。`);
							} else {
								r.push(`${slave.slaveName}背带裤的前襟几乎遮不住${his}巨大孕肚的一半。`);
							}
						}
					} else if (slave.weight > 190) {
						if (slave.boobs > (slave.belly + 250)) {
							r.push(`${slave.slaveName}的巨大乳房将${his}的工装裤撑得如此之开，以至于${his}巨大的肥胖腹部大部分暴露在外。`);
						} else {
							r.push(`${slave.slaveName}极其肥胖的肚子从${his}背带裤两侧溢出来。`);
						}
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤顶得如此之远，以至于${his}巨大的怀孕腹部大部分暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤被${his}巨大的孕肚撑得紧绷。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 巨大的 ${slave.inflationType} 充满植入物的肚子大部分暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤被${his}充满${slave.inflationType}的巨大肚子绷得紧紧的。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 植入物填充的腹部大部分暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤被${his}塞满植入物的巨大肚子绷得紧紧的。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤顶得如此之远，以至于${his}巨大的怀孕腹部大部分暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤被${his}巨大的孕肚撑得紧绷。`);
							}
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 肥硕的怀孕腹部几乎完全暴露在外。`);
							} else {
								r.push(`${slave.slaveName}怀孕的大肚子撑开${his}背带裤的布料。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的巨乳将${his}的工装裤撑得如此之开，以至于${his}巨大的隆起腹部几乎完全暴露出来。`);
							} else {
								r.push(`${slave.slaveName}极度鼓胀的腹部把${his}背带裤的布料撑得紧绷。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 大而充满植入物的肚子几乎完全暴露在外。`);
							} else {
								r.push(`${slave.slaveName}装满植入物的巨大肚子撑起了${his}的背带裤布料。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 肥硕的怀孕腹部几乎完全暴露在外。`);
							} else {
								r.push(`${slave.slaveName}怀孕的大肚子撑开${his}背带裤的布料。`);
							}
						}
					} else if (slave.weight > 160) {
						if (slave.boobs > (slave.belly + 250)) {
							r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}极度肥胖的肚子裸露在外。`);
						} else {
							r.push(`${slave.slaveName}极其肥胖的腹部从${his}背带裤的两侧鼓出来。`);
						}
					} else if (slave.weight > 130) {
						if (slave.boobs > (slave.belly + 250)) {
							r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}的大胖肚子裸露在外。`);
						} else {
							r.push(`${slave.slaveName}肥大的肚子从${his}背带裤里挤了出来。`);
						}
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的胸部将${his}的工装裤撑得如此之开，以至于${his}怀孕的腹部裸露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤被${his}的孕肚撑出明显弧度。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName} 巨大的乳房将 ${his} 的工装裤撑得如此之开，以至于 ${his} 摇晃的 ${slave.inflationType} 填充的腹部暴露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤被${his}因充满${slave.inflationType}而颤动的肚子撑得明显弯曲。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的乳房将${his}的工装裤撑得如此之开，以至于${his}植入物填充的腹部裸露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤因${his}被植入物撑满的腹部而明显鼓起。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的胸部将${his}的工装裤撑得如此之开，以至于${his}怀孕的腹部裸露在外。`);
							} else {
								r.push(`${slave.slaveName}的背带裤被${his}的孕肚撑出明显弧度。`);
							}
						}
					} else if (slave.weight > 95) {
						if (slave.boobs > (slave.belly + 250)) {
							r.push(`${slave.slaveName}巨大的胸部将${his}的工装裤撑得如此之开，以至于${his}肥胖的腹部裸露在外。`);
						} else {
							r.push(`${slave.slaveName}的肥肚子从${his}的背带裤两侧鼓出来。`);
						}
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}较大的乳房将${his}的工装裤撑得如此之开，以至于${his}小而怀孕的腹部裸露在外。`);
							} else {
								r.push(`${slave.slaveName}微隆的孕肚把${his}背带裤的前襟撑得鼓了起来。`);
							}
						} else if (isBellyFluidLargest) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}的大乳房将${his}的工装裤撑得如此之开，以至于${his}${slave.inflationType}-肿胀的腹部暴露在外。`);
							} else {
								r.push(`${slave.slaveName}因${slave.inflationType}而肿胀的肚子把${his}背带裤的前襟撑得鼓鼓的。`);
							}
						} else if (slave.bellyImplant > 0) {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}较大的乳房将${his}的工装裤撑得如此之开，以至于${his}植入物填充的腹部裸露在外。`);
							} else {
								r.push(`${slave.slaveName}因植入物而圆鼓鼓的腹部把${his}背带裤的前襟撑得圆鼓鼓的。`);
							}
						} else {
							if (slave.boobs > (slave.belly + 250)) {
								r.push(`${slave.slaveName}巨大的胸部将${his}的工装裤撑得如此之开，以至于${his}逐渐隆起的腹部裸露在外。`);
							} else {
								r.push(`${slave.slaveName}越来越大的肚子让${his}背带裤的前襟鼓了起来。`);
							}
						}
					} else if (slave.weight > 30) {
						if (slave.boobs > (slave.belly + 250)) {
							r.push(`${slave.slaveName}的大乳房把${his}的工装裤撑得如此之开，以至于${his}圆润的肚子暴露在外。`);
						} else {
							r.push(`${slave.slaveName}胖乎乎的肚子从${his}背带裤两侧露了出来。`);
						}
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						if (slave.boobs > (slave.belly + 250)) {
							r.push(`${slave.slaveName}的大乳房把${his}的工装裤撑得如此之开，以至于${his}圆润的肚子暴露在外。`);
						} else {
							r.push(`${slave.slaveName}的背带裤因${his}的腹部而呈现出轻微的弧度。`);
						}
					} else if (slave.muscles > 30) {
						if (slave.boobs > (slave.belly + 250)) {
							r.push(`${slave.slaveName}的大乳房把${his}的工装裤撑得如此之开，以至于${his}撕裂的腹肌暴露在外。`);
						} else {
							r.push(`${slave.slaveName}棱角分明的腹肌从${his}背带裤两侧露了出来。`);
						}
					}
					break;
				case "a string bikini":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的肚子巨大得如同一整块巨石，${his}的系带比基尼大部分都被其庞大的体积完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的肚子庞大得如同一整块巨石，以至于${his}细绳比基尼的大部分都被其巨大体积完全遮没。`);
						} else {
							r.push(`${slave.slaveName}的孕肚巨大如石，${his}细绳比基尼的大部分都被紧绷的肚腹完全遮住。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的肚子庞大无比，${his}的系带比基尼大部分都被其庞大的体积完全遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的肚子如此泰坦般巨大，以至于${his}细绳比基尼的大部分都被其巨大体积完全遮没。`);
						} else {
							r.push(`${slave.slaveName}的孕肚硕大惊人，${his}的系带比基尼几乎完全被这团塞满生命的隆起所掩盖。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那被${slave.inflationType}撑满的肚子如此巨大，以至于${his}系带比基尼的大部分都被其体积完全遮住了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的腹部巨大无比，${his}细绳比基尼的大部分都被其体积完全遮没。`);
						} else {
							r.push(`${slave.slaveName}的孕肚巨大无比，${his}细绳比基尼的大部分都被这充满生命的肉团完全遮蔽。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那被${slave.inflationType}撑满的肚子如此庞大，以至于${his}系带比基尼的大部分都被其体积完全遮住了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的腹部庞大无比，${his}细绳比基尼的大部分都被其体积完全遮没。`);
						} else {
							r.push(`${slave.slaveName}的孕肚巨大无比，${his}的系带比基尼几乎完全被这团孕育生命的隆起所掩盖。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}灌满${slave.inflationType}的巨大肚子把${his}细带比基尼挤到两边，并垂得足够低，遮住${his}裆部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子把${his}的细绳比基尼挤向两边，并垂得足够低，遮住了${his}的胯部。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚把${his}的细绳比基尼挤向两边，并垂得够低，能遮住${his}的裆部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥胖的肚子遮住了${his}细带比基尼的大部分。仅能看到的部分也有被${his}的赘肉褶皱吞没的危险。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚把${his}的系带比基尼撑向两边。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}撑得巨大的肚子把${his}系带比基尼撑向两边。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子把${his}细绳比基尼撑向两边。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚把${his}的系带比基尼撑向两边。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}怀孕的大肚子把${his}的细绳比基尼撑向两边。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度鼓胀的腹部把${his}的系带比基尼撑向两边。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的大肚子把${his}的细绳比基尼挤向两边。`);
						} else {
							r.push(`${slave.slaveName}怀孕的大肚子把${his}的细绳比基尼撑向两边。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子把${his}系带比基尼分向两边，眼看就要遮住${his}的比基尼下装。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的大肥肚子把${his}的细绳比基尼撑向两边。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚将${his}系带比基尼挤向两侧。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 颤抖着的、装满${slave.inflationType}的肚子将${his}的细绳比基尼撑向两侧。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的腹部把${his}的系带比基尼撑向两边。`);
						} else {
							r.push(`${slave.slaveName}的孕肚将${his}系带比基尼挤向两侧。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子把${his}的系带比基尼撑向两边。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚从${his}比基尼的细带之间凸了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}撑得鼓胀的肚子从${his}比基尼的系带之间凸了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}被植入物撑圆的肚子从${his}比基尼的细绳之间凸出来。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的肚子从${his}比基尼的系带间凸了出来。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子从${his}比基尼的系带间鼓出。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的系带比基尼勉强绕过${his}下腹的微微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的细绳比基尼紧贴着${his}棱角分明的腹肌。`);
					}
					break;
				case "a scalemail bikini":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大无比、塞满${slave.inflationType}的肚子完全遮住了${his}的鳞甲比基尼，并充分利用毫无束缚这一点，鼓得极其夸张。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的庞然巨肚完全遮住了${his}的鳞甲比基尼，并充分利用没有束缚的自由，极其夸张地鼓出来。`);
						} else {
							r.push(`${slave.slaveName}那怀孕的庞大腹部完全遮住了${his}的鳞片比基尼。${His}暴露的腹部为${his}的孩子提供了他们迫切需要继续生长的空间。他们经常因为摩擦而扭动，结果又让${him}更多地摩擦鳞片。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨大肚子完全遮住了${his}的鳞甲比基尼，并充分利用毫无束缚这一点，鼓得极其巨大。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那填满植入物的巨大肚子完全遮住了${his}的鳞甲比基尼，并趁着毫无束缚大肆鼓起。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}鳞甲比基尼。${His}孩子们非常喜欢${his}裸露的腹部所提供的空间，在狭窄的拘禁里开心地扭动，只是有时会因摩擦而气恼地扭动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}灌满${slave.inflationType}的庞大肚子完全遮住${his}鳞甲比基尼，并充分利用自由沉沉垂下。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大无比、塞满植入物的肚子完全遮住了${his}的鳞甲比基尼，并充分利用自由垂坠的优势，沉甸甸地垂下。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}鳞甲比基尼。${His}的孩子们很感激${his}裸露的腹部提供的空间，但希望能免去偶尔的摩擦不适。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、塞满${slave.inflationType}的肚子完全遮住了${his}的鳞甲比基尼，并充分利用这份自由，沉甸甸地垂着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子完全遮住了${his}鳞甲比基尼，并充分利用自由，沉甸甸地垂着。`);
						} else {
							r.push(`${slave.slaveName}庞大的孕肚完全遮住了${his}鳞甲比基尼，并充分利用自由空间大幅鼓出。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子完全遮住了${his}的鳞甲比基尼，并从${his}的身体上沉甸甸地鼓出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大、填满植入物的肚子完全遮住了${his}鳞甲比基尼，并从${his}身体上沉重地鼓出。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}蕾丝鳞甲比基尼，并从${his}身体上沉重地鼓出。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}巨大肥胖的肚子遮住了${his}鳞甲比基尼，但不断的摩擦提醒着${him}它的存在。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚迫使${his}鳞甲比基尼扣在它下方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子迫使${his}的鳞甲比基尼在下方系紧。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物撑得巨大的肚子迫使${his}鳞甲比基尼扣在它下方。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚迫使${his}鳞甲比基尼扣在它下方。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚把${his}鳞甲比基尼撑得鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子把${his}的鳞甲比基尼往下挤，沉甸甸地压在其上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物填满的大肚子大大顶出${his}的鳞甲比基尼。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚把${his}鳞甲比基尼撑得鼓起。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子遮住了${his}鳞甲比基尼，但持续的摩擦提醒着${him}它的存在。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子遮住了${his}的鳞甲比基尼，但持续的摩擦让${him}意识到它的存在。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚把${his}鳞甲比基尼撑得凸出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那装满${slave.inflationType}、晃来晃去的肚子把${his}的鳞甲比基尼往下挤，并在比基尼上方凸出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}充满植入物的肚子撑起了${his}鳞甲比基尼。`);
						} else {
							r.push(`${slave.slaveName}的孕肚把${his}鳞甲比基尼撑得凸出来。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子遮住了${his}鳞甲比基尼，但持续的摩擦提醒着${him}它的存在。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的小孕肚在${his}比基尼下凸出。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而胀起的肚子从${his}紧身比基尼下鼓出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物隆起的腹部在${his}比基尼下凸出。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的肚子在${his}比基尼下鼓出来。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆胖的肚子搁在${his}比基尼上方，遮住它的上缘，并摩擦着鳞甲。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的鳞甲比基尼不舒服地摩擦着${his}的小腹，并引人注意到那微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}线条分明的腹肌醒目地展露在众人眼前，与${his}的鳞甲比基尼完美相衬。`);
					}
					break;
				case "striped panties":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大无比、塞满${slave.inflationType}的肚子完全遮住了${his}可爱的内裤，并充分利用毫无束缚这一点，鼓得极其夸张。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的庞然巨肚完全遮住了${his}的可爱内裤，并充分利用没有束缚的自由，极其夸张地鼓出来。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部完全遮住了${his}可爱的小内裤。${His}暴露的腹部为${his}的孩子提供了他们迫切需要继续成长的空间。他们经常因为摩擦而扭动，结果只会让${him}更加摩擦到布料上。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的巨大肚子完全遮住了${his}可爱的内裤，并充分利用毫无束缚这一点，鼓得极其巨大。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那填满植入物的巨大肚子完全遮住了${his}可爱的内裤，并趁着毫无束缚大肆鼓起。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}可爱的内裤。${His}的孩子们非常喜欢${his}露出的腹部所提供的空间，在狭窄的束缚中快乐地扭动，除非他们愤怒地顶着布料扭动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}灌满${slave.inflationType}的庞大肚子完全遮住${his}可爱的内裤，并充分利用自由沉沉垂下。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大无比、塞满植入物的肚子完全遮住了${his}的可爱内裤，并充分利用自由垂坠的优势，沉甸甸地垂下。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}可爱的内裤。${His}的孩子们很感激${his}裸露的腹部提供的空间，但希望能免去偶尔的摩擦不适。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、塞满${slave.inflationType}的肚子完全遮住了${his}可爱的内裤，并充分利用这份自由，沉甸甸地垂着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大肚子完全遮住了${his}可爱的内裤，并充分利用自由，沉甸甸地垂着。`);
						} else {
							r.push(`${slave.slaveName}庞大的孕肚完全遮住了${his}可爱内裤，并充分利用自由空间大幅鼓出。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子完全遮住了${his}可爱的内裤，并从${his}的身体上沉甸甸地鼓出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大、填满植入物的肚子完全遮住了${his}可爱的内裤，并从${his}身体上沉重地鼓出。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}可爱的内裤，从${his}身上高高隆起。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥硕的肚子遮住了${his}可爱的内裤，但不断的摩擦提醒着${him}它的存在。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚迫使${his}可爱的内裤在肚下被撑紧。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子迫使${his}可爱的内裤在其下方被撑紧。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物撑得巨大的肚子迫使${his}可爱内裤在下方绷紧。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚迫使${his}可爱的内裤在肚下被撑紧。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚把${his}可爱的内裤撑得鼓出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子把${his}可爱的内裤往下挤，沉甸甸地压在其上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物填满的大肚子大大顶出${his}可爱的内裤。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚把${his}可爱的内裤撑得鼓出来。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥大的肚子遮住了${his}的可爱内裤，但布料不断的摩擦让${him}意识到它的存在。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子遮住了${his}可爱的内裤，但布料不断的摩擦提醒着${him}它的存在。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚把${his}可爱的内裤撑得凸出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那装满${slave.inflationType}、晃来晃去的肚子把${his}可爱的内裤往下挤，并在内裤上方凸出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}充满植入物的肚子撑起了${his}可爱内裤。`);
						} else {
							r.push(`${slave.slaveName}的孕肚把${his}可爱的内裤撑得凸出来。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子遮住了${his}可爱的内裤，但布料不断的摩擦提醒着${him}它就在那里。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的小孕肚在${his}内裤下凸出。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 因 ${slave.inflationType} 而肿胀的肚子从 ${his} 内裤下鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物隆起的腹部在${his}内裤下凸出。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的肚子在${his}内裤下鼓出来。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆胖的肚子搁在${his}内裤上方，遮住它的上缘，并摩擦着布料。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}可爱的内裤不舒服地摩擦着${his}的下腹，并让人注意到那里微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}线条分明的腹肌醒目地展露在众人眼前，与${his}可爱的内裤完美相衬。`);
					}
					break;
				case "clubslut netting":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大腹部装满了${slave.inflationType}，如此庞大以至于需要一种特殊的俱乐部奴隶网状物，配有大面积的额外网眼，专门设计用来容纳${girl}的${his}围度。这件过度的衣物紧紧地贴合着${his}腹部的曲线。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的由植入物填满的巨大肚子实在太大，需要一件特殊的俱乐部妓女网衣，其额外网眼区域专门用来容纳${girl}、围度为 ${his} 的身躯。这件过度的衣物紧紧裹住 ${his} 腰腹的曲线。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部已经膨胀到如此程度，以至于需要一种特殊的俱乐部奴隶网状物，配有大面积的额外网眼，专门设计用来容纳${girl}的${his}围度。这件过度的衣物紧紧地贴合着${his}腹部的曲线，以及${his}尚未出生的孩子在表面造成的每一个凸起和凹陷。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨大的、装满${slave.inflationType}的肚子实在太大了，需要一种特殊的俱乐部荡妇网衣，其前方还附有一大片额外网眼。这件加长衣物被撑到了极限，试图包住${his}鼓胀的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的由植入物填满的肚子无比巨大，需要一件特殊的俱乐部荡妇网衣，其前部附有大面积额外网眼。这件加长衣物被撑到极限，试图包住${his} 鼓起的腰腹。`);
						} else {
							r.push(`${slave.slaveName}巨硕的怀孕腹部已经膨胀到需要一件特制的俱乐部荡妇网衣，其前部缝接了一大片额外的网眼布料。这件加长的衣物被${his}极度膨胀的腹部和${his}尚未出生的胎儿不断在网眼中挤压出的隆起撑得几乎撕裂，每一道缝隙都渗出黏腻的体液，散发出令人作呕的腥臭。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那装满${slave.inflationType}的巨大肚子大到需要一件特制的夜店荡妇网衣，在前部附加一大片额外网眼。加长后的衣物被${his}鼓起的腰腹完全撑满。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的植入物填充腹部如此之大，以至于需要一件特殊的俱乐部荡妇网衣，其前方附有一大片额外网眼。这件加长衣物被${his}隆起的腹部完全填满。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚已经长得如此之大，以至于需要一件特殊的俱乐部荡妇网衣，其前方附有一大片额外网眼。这件加长衣物被${his}过度膨大的孕腹完全填满。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}塞得满满的大肚子实在太大，以至于需要一件特制的夜店荡妇网衣，其正面附加了一大片额外的网纱。这件加长的衣物绷紧包裹着${his}鼓胀的腰腹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 塞满植入物的庞大肚子大到需要一种特殊的俱乐部荡妇网衣，其前方附有一大片额外网纱。这件加长衣物环绕拉伸着 ${his} 鼓胀的腰腹。`);
						} else {
							r.push(`${slave.slaveName} 巨大的孕肚已经大到需要一种特殊的俱乐部荡妇网衣，其前方附有一大片额外网纱。这件加长衣物环绕拉伸着 ${his} 过度孕育的腰腹。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大腹部实在太大了，以至于${his}的夜店荡妇网衣需要在正面加一大片额外网布。新加长后的衣物紧贴着${his}圆滚滚的腰腹曲线。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那装满植入物的巨大肚子大到需要${his}的夜店荡妇网衣在前部额外加一大片网眼。新加长的衣物紧贴着${his}腰腹的圆润曲线。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚已经长得太大，以至于需要${his}俱乐部荡妇网衣在前部增加一大片额外网眼。新加长的衣物紧贴着${his}过度膨大的孕腹。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`. ${slave.slaveName}的俱乐部荡妇网衣被${his}巨大的、装满${slave.inflationType}的肚子撑到了极限。网衣在${his}腰间勒得太紧，肉体都从网眼里鼓了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的俱乐部荡妇网眼衣被${his}那充满植入物的巨大肚子撑到了快要破裂的程度。它紧紧勒住${his}的腰腹，以至于肉从网眼中挤出。`);
						} else {
							r.push(`${slave.slaveName}的夜店荡妇网衣被${his}巨大的孕肚撑到了极限。它在${his}腰间绷得太紧，以至于皮肉从网眼中鼓出来。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的夜店荡妇网眼装被${his}极其肥胖的肚子渴望更多空间而撑到濒临破裂。肥肉从网眼中大量鼓出，整片褶皱都被绷紧的材质紧紧勒住。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的夜店骚货网衣被${his}巨大的孕肚撑得大幅拉伸。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的夜店荡妇网衣被${his}塞满${slave.inflationType}的巨大肚子撑得大大张开。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夜店骚货网衣被${his}装满植入物的巨大肚子撑得大幅拉伸。`);
						} else {
							r.push(`${slave.slaveName}的夜店骚货网衣被${his}巨大的孕肚撑得大幅拉伸。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的夜店骚货网衣紧紧贴着${his}大孕肚的曲线。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的夜店荡妇网衣紧紧贴着${his}塞满${slave.inflationType}的大肚子的弧线。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夜店荡妇网衣紧紧贴住${his}塞满植入物的大肚子曲线。`);
						} else {
							r.push(`${slave.slaveName}的夜店骚货网衣紧紧贴着${his}大孕肚的曲线。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的俱乐部荡妇网衣被${his}极其肥胖的肚子大幅撑开，迫使赘肉从网眼中挤出，拼命寻找更多空间。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的夜店荡妇网衣被${his}又大又肥的肚子撑开，肥肉被迫从网眼中挤出来。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的夜店荡妇网衣被${his}的孕肚撑开。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的夜店骚货网衣被${his}装满${slave.inflationType}、晃动不停的肚子撑紧了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夜店骚货网衣被${his}塞满植入物的肚子撑开。`);
						} else {
							r.push(`${slave.slaveName}的夜店荡妇网衣被${his}的孕肚撑开。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的夜店荡妇网衣被${his}肥肚子撑紧，赘肉从网眼间挤出来。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的夜店荡妇网衣紧贴着${his}微隆的小孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的夜店骚货网衣紧贴在${his}${slave.inflationType}胀大的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夜店荡妇网衣紧贴着${his}因植入物而隆起的肚子。`);
						} else {
							r.push(`${slave.slaveName}的俱乐部荡妇网衣紧贴着${his}日渐隆起的腹部。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的夜店荡妇网衣贴在${his}胖乎乎的肚子上，将赘肉轻轻挤过网眼。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的夜店荡妇网衣紧贴着${his}的身形，使${his}下腹的微微隆起相当显眼。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}线条分明的腹肌从${his}夜店荡妇网衣的网眼中透出来。`);
					}
					break;
				case "a cheerleader outfit":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}难以理解的、极度肿胀的、${slave.inflationType}充满的腹部裸露出来。${He}如此庞大，以至于仅${he}就足以作为金字塔的底座。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣使${his}难以想象的、极度肿胀且塞满植入物的肚子裸露在外。${He}的肚子如此庞大，仅${he}一人就需要用来组成金字塔的底座。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}深不可测、极度胀大的孕肚完全裸露，清楚地表明这位啦啦队员不仅满怀学校精神、随时要爆发，还正准备为世界带来一整班的${his}新生。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}那塞满${slave.inflationType}的庞大肚子裸露在外。${He}实在太大了，预计${he}单凭${his}自己就能成为金字塔的绝佳底座。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}那充满巨型植入物的腹部裸露出来。${He}如此庞大，以至于预计${he}单凭${his}自己的力量就能成为金字塔的绝佳基座。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}庞大孕肚完全裸露，清楚表明这名啦啦队员的校园精神已经饱满得快要撑破。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}硕大无比的、装满${slave.inflationType}的肚子裸露在外，令观众惊叹${his}的助威表演究竟会是什么样。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}塞满植入物的庞然巨腹完全裸露，观众无不惊叹${his}的助威动作会是何等模样。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}无比巨大的孕肚完全裸露，清楚地表明这位啦啦队员洋溢着满满的校园精神。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}巨大无比的、装满${slave.inflationType}的肚子裸露在外，令观众惊叹${his}的助威表演究竟会是什么样。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}塞满植入物的巨型肚子完全裸露，观众惊叹于${his}的助威动作该是何等景象。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}巨大无比的孕肚裸露在外，清楚表明这名啦啦队员曾为两支队伍的所有人加油助威。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}那充满${slave.inflationType}的巨大肚子裸露在外，让观众不禁想知道这样一位大腹便便的${girl}究竟是如何留在队里的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣使${his}塞满植入物的巨大肚子裸露在外，让观众不禁怀疑如此怀孕的${girl}究竟是如何留在队里的。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣让${his}硕大的孕肚完全裸露，清楚表明这名啦啦队员已被整个队伍搞大了肚子。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣无法套过${his}那充满${slave.inflationType}的巨大肚子，让观众不禁想知道这样一位大腹便便的${girl}究竟该如何表演。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣无法套过${his}塞满植入物的巨大肚子，让观众不禁怀疑如此怀孕的${girl}究竟该如何表演。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣无法套过${his}巨大的孕肚，于是有传言散播开来，说${he}正在组建一支${his}自己的队伍。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣已经无法套过${his}那被${slave.inflationType}填满的巨大肚子，观众只能怜悯金字塔下层的女孩们。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣拉不过${his}被植入物撑得巨大的肚子，让观众不禁同情金字塔下层的女孩们。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣无法套过${his}巨大的孕肚，观众只能同情那些不得不托起${his}沉甸甸孕身的女孩。`);
						}
					} else if (slave.belly >= 60000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣拉不过${his}巨大的、装满${slave.inflationType}的肚子，让观众不禁怀疑${he}究竟还怎么表演。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣怎么也套不过${his}塞满植入物的巨大肚子，观众不禁怀疑${he}究竟要怎么表演。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣拉不过${his}巨大的孕肚，让人一眼就明白${he}为何还能留在啦啦队。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的啦啦队上衣搭在${his}极其肥胖的肚子上，完全无法承受那晃动柔软的肉团，并清楚表明这位啦啦队员已经${himself}了。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的啦啦队上衣向上滑动，几乎覆盖${his}巨大怀孕的肚子，而 ${his}的肚子显然仍然在队伍中。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣向上滑动，露出${his}巨大且充满${slave.inflationType}的腹部，仅仅遮住了最上方的部分，让观众们以为${he}是个荡妇。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的拉拉队上衣向上滑动，露出${his}巨大且充满植入物的腹部，仅仅遮住了顶部，让观众以为${he}是个荡妇。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣向上滑动，几乎覆盖${his}巨大怀孕的肚子，而 ${his}的肚子显然仍然在队伍中。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的拉拉队队长上衣向上滑动，遮住了${his}隆起的怀孕腹部，只遮住顶部，其余部分暴露在外，以展示这位拉拉队队长的浪荡。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的啦啦队上衣被${his}极度胀大的肚子顶了上去，只盖住肚子的上端，其余部分全都露在外面，让人不由惊叹${he}昨晚究竟挨了多少炮。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣向上滑到${his}充满植入物的腹部，只遮住了顶部，而其余部分则暴露在外，使这位啦啦队员看起来像个巨大的妓女。`);
						} else {
							r.push(`${slave.slaveName}的拉拉队队长上衣向上滑动，遮住了${his}隆起的怀孕腹部，只遮住顶部，其余部分暴露在外，以展示这位拉拉队队长的浪荡。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的啦啦队上衣几乎遮不住${his}极其肥大的肚子。其余部分随着每个动作自由晃荡抖动，遮住${his}的裙子，让所有人都知道这位啦啦队员多么需要节食。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName} 的啦啦队上衣遮住了 ${his} 又大又肥的肚子的上半部分。然而下半部分自由垂挂，随着每个动作晃动，遮住了 ${his} 的裙子，也让所有人知道这位啦啦队员多么需要节食。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的啦啦队上衣遮住了大部分${his}怀孕的腹部，但腹部底部露出来，显示出这个啦啦队员有多么放荡。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的拉拉队上衣遮住了${his}大部分摇晃的、充满${slave.inflationType}的腹部，底部微微露出，让这位拉拉队队员看起来像个荡妇。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的啦啦队上衣遮住了大部分${his}植入物填充的腹部，底部微微露出，让这位啦啦队员看起来像个荡妇。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣遮住了大部分${his}怀孕的腹部，但腹部底部露出来，显示出这个啦啦队员有多么放荡。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName} 的啦啦队上衣遮住了 ${his} 肥肚的大部分。然而它的下摆却露了出来，盖住了 ${his} 的裙子，也让所有人看出这位啦啦队员多么需要节食。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的啦啦队上衣轻轻从${his}小而怀孕的腹部鼓起，显示出这个啦啦队员多么放荡。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的啦啦队上衣轻轻鼓起，从 ${his} 的 ${slave.inflationType} 膨胀的腹部中露出，使得 ${him} 看起来很像妓女。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的啦啦队上衣轻轻从 ${his} 植入物隆起的腹部鼓起，使 ${him} 看起来放荡。`);
						} else {
							r.push(`${slave.slaveName}的啦啦队上衣轻轻从${his}逐渐隆起的腹部鼓起，显示出这个啦啦队员有多么放荡。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的啦啦队上衣经常向上卷起，露出${his}圆胖的肚子，让它松垂下来并遮住${his}裙子的腰部。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的啦啦队上衣紧得足以让人注意到${his}下腹的微微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}结实的腹肌透过${his}啦啦队上衣隐约可见。`);
					}
					break;
				case "cutoffs and a t-shirt":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的裸露的上腹部完全暴露了${his}巨大而${slave.inflationType}充满的腹部。${his}的短裤按钮已经爆炸，不过${his}腹部的大小使得这一点难以察觉。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}裸露的腰腹完全暴露出${his}那庞然巨物般、充满植入物的肚子。${his}牛仔短裤的纽扣已经崩掉，不过${his}肚子的尺寸让人无法分辨。`);
						} else {
							r.push(`${slave.slaveName}露出的腰腹完全暴露了${his}硕大无比的孕肚。${his}牛仔短裤的扣子已经崩飞，不过${his}肚子的尺寸让人根本看不出来。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而鼓胀的庞大巨肚利用${his}露出的腹部和未系上的牛仔裤，从${his}的身体上大幅凸出。`);
						} else {
							r.push(`${slave.slaveName}硕大的孕肚借着${his}露出的腰腹和未扣上的牛仔裤，从${his}身体上大大地凸了出来。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大无比、塞满植入物的肚子利用${his}露出的腹部和未系上的牛仔裤，从${his}的身体上大幅挺出。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚借着${his}露出的腰腹和未扣上的牛仔裤，从${his}的身体上大幅挺出。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的庞大腹部借着${his}露出的腹部和未扣上的牛仔裤，沉重地垂挂在${his}身上。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚利用${his}裸露的腰腹和未扣上的牛仔裤，沉甸甸地垂在${his}身体上。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子占据了${his}裸露的腹部，使任何拉上${his}裤门襟的努力都徒劳无功。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚占据了${his}裸露的腰腹，使任何拉上${his}裤门襟的努力都白费。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥大的肚子任其自由晃动，从${his}解开的牛仔裤中溢出来。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}裸露的腹部和未扣上的牛仔裤充分显露了${his}巨大的孕肚。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}露出的腰腹和未系扣的牛仔裤醒目地展示${his}植入物撑得巨大的肚子。`);
						} else {
							r.push(`${slave.slaveName}裸露的腹部和未扣上的牛仔裤充分显露了${his}饱满成熟的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}裸露的腹部和未扣上的牛仔裤充分显露了${his}硕大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}裸露的腰腹和未系扣的牛仔裤完全展现出${his}极度膨胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}露出的腰腹和未系扣的牛仔裤充分展示${his}植入物撑大的大肚子。`);
						} else {
							r.push(`${slave.slaveName}裸露的腹部和未扣上的牛仔裤充分显露了${his}的孕晚期。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子自在地晃动着，垂在${his}未系扣的牛仔裤上。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}又大又肥的肚子任其自由晃动，从${his}没系扣的牛仔裤里溢出来。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}露出的腹部和没系扣的牛仔裤将${his}的孕肚展露无遗。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}裸露的腰腹和未系扣的牛仔裤将${his}晃动的、充满${slave.inflationType}的肚子完全展现出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}裸露的腰腹和未系扣的牛仔裤完全展现出${his}装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}露出的腹部和没系扣的牛仔裤将${his}的孕肚展露无遗。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子任其垂着，盖在${his}的牛仔裤上。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的牛仔裤没有系上，好给${his}微微隆起的孕肚留出空间。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的牛仔裤没有系扣，好给${his}${slave.inflationType}肿胀的肚子留出空间。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的牛仔裤没有系上，好给${his}被植入物撑圆的肚子留出空间。`);
						} else {
							r.push(`${slave.slaveName}的牛仔裤没有系上，好给${his}日渐隆起的腹部留出空间。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子自由地垂在${his}牛仔裤的裤腰外。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的牛仔裤没有扣上，显出${his}下腹的微微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}露出的腰腹完全展现出${his}棱角分明的腹肌。`);
					}
					break;
				case "a slutty outfit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的充满植入物的腹部极大地增加了${his}的荡妇外观。`);
						} else {
							r.push(`${slave.slaveName}巨大的怀孕腹部清楚地表明了${he}是个无边界的荡妇。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的植入物填充的腹部真的增添了${his}的荡妇气质。`);
						} else {
							r.push(`${slave.slaveName}巨大的怀孕腹部清楚地表明了${he}是个巨大的荡妇。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的充满植入物的腹部确实增加了${his}的荡妇外观。`);
						} else {
							r.push(`${slave.slaveName}巨大的怀孕肚子清楚地表明，这个荡妇经常发生关系。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的充满植入物的腹部确实增加了${his}的荡妇外观。`);
						} else {
							r.push(`${slave.slaveName}巨大的怀孕肚子清楚地表明，这个荡妇经常发生关系。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的巨大植入物填充的腹部增添了 ${his} 妓女般的外表。`);
						} else {
							r.push(`${slave.slaveName}巨大的怀孕腹部清楚地表明这个妓女经常发生关系。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName} 让 ${his} 极其肥胖的肚子自由下垂，随着每一个细微的动作摇晃，让 ${him} 看起来像个巨大的荡妇。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的巨大怀孕肚子增加了${his}的荡妇外表。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的巨大植入物填充的腹部增添了 ${his} 妓女般的外表。`);
						} else {
							r.push(`${slave.slaveName}巨大的怀孕增加了${his}的荡妇外表。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName} 肥大的怀孕肚子增添了 ${his} 妓女般的外表。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的巨大肿胀肚子增加了${his}的荡妇外表。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的大植入物填充的腹部增添了 ${his} 妓女般的外表。`);
						} else {
							r.push(`${slave.slaveName} 肥大的怀孕肚子增添了 ${his} 妓女般的外表。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName} 让 ${his} 肥硕的腹部自由下垂晃动，随着 ${he} 的移动，使 ${him} 看起来像个巨大的妓女。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}让${his}的大胖肚子自由晃动，随着${he}的移动，让${him}看起来特别放荡。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的怀孕增加了${his}的荡妇外表。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}摇晃的充满${slave.inflationType}的腹部增加了${his}的荡妇外观。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的植入物填充的肚子增加了${his}的荡妇外表。`);
						} else {
							r.push(`${slave.slaveName}的怀孕增加了${his}的荡妇外表。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName} 让 ${his} 肥硕的肚子自由下垂，使 ${him} 看起来格外放荡。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的小怀孕肚子增加了${his}的荡妇外表。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的 ${slave.inflationType} 肿胀的腹部增添了 ${his} 妓女般的外表。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的植入物使肚子圆润，增加了${his}的荡妇外表。`);
						} else {
							r.push(`${slave.slaveName}日益增长的怀孕增加了${his}的荡妇外表。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的圆滚滚的肚子可以公然晃动，让${him}看起来特别放荡。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的荡妇装束突出了${his}下腹部的轻微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的荡妇装展示了${his}的荡妇腹肌。`);
					}
					break;
				case "a bimbo outfit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的庞然巨腹遮住了${his}的迷你裙，几乎撑不起${his}的丁字裤。`);
						} else {
							r.push(`${slave.slaveName}巨大的怀孕腹部遮盖了${his}的迷你裙和丁字裤，清楚地表明这个傻瓜会高兴地一直做爱，直到${he}爆炸。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 那塞满植入物的庞大肚子盖过了 ${his} 超短裙，几乎没剩下什么能撑住 ${his} 丁字裤。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全盖过了${his}的迷你裙和丁字裤，清楚表明这个荡妇把性看得远比什么都重要。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大、填满植入物的肚子盖过了${his}超短裙，几乎没剩什么能撑住${his}丁字裤。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚盖过了${his}的迷你裙和丁字裤，清楚表明这个无脑尤物根本不懂得节制。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子遮住了${his}的迷你裙，让${his}的丁字裤几乎无从提起。`);
						} else {
							r.push(`${slave.slaveName}硕大的孕肚从正面完全盖住了${his}的超短裙和丁字裤，明明白白地表明这个无脑女人不懂避孕。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨大肚子迫使${his}的丁字裤细带紧紧贴住肚子的弧度，肚子垂得足够低，完全遮住了${his}的超短裙。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚迫使${his}丁字裤细带紧紧贴住它的弧度，孕肚垂得足够低，把${his}超短裙完全遮住。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的丁字裤带和迷你裙被${his}极其肥胖的肚子埋住了。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的迷你裙被${his}巨大的孕肚压在下面。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙被${his}装满植入物的巨大肚子压在下面，${his}丁字裤的细带被迫沿着其曲线贴合。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙被${his}巨大的孕肚压住，${his}丁字裤的细带也被迫紧贴其曲线。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的迷你裙搁在${his}大孕肚的下缘。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子把${his}的迷你裙挤到一边，沉重地垂在${his}的腰腹上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙落在${his}塞满植入物的巨大肚子下缘。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙搁在${his}大孕肚的下缘。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的丁字裤带子埋在${his}极其肥胖的肚子里，那肚子淫荡地垂挂在${his}迷你裙上。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的丁字裤带子深深勒进${his}肥大的肚子，那肚子淫荡地溢出${his}迷你裙。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的迷你裙搭在${his}孕肚的下缘。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙勒进${his}颤动的、装满${slave.inflationType}的肚子，肚子上半部从裙边溢出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙搁在${his}塞满植入物的肚子下缘。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙搭在${his}孕肚的下缘。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的丁字裤细带勒进${his}肥硕的肚子，淫靡地垂搭在${his}的迷你裙上。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的迷你裙不断从${his}微微隆起的孕肚上滑落。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的迷你裙勒进${his}因${slave.inflationType}而胀大的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的迷你裙不断从${his}因植入物而隆起的肚子上滑落。`);
						} else {
							r.push(`${slave.slaveName}的迷你裙不断从${his}日益隆起的腹部滑下。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆胖的肚子从${his}丁字裤的细带间鼓出来，并垂在${his}超短裙上方。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的迷你裙明显被${his}下腹的微微隆起顶得鼓了起来。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的丁字裤带子完美勾勒出${his}的腹肌。`);
					}
					break;
				case "a courtesan dress":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰试图托住而非束紧${his}塞满植入物的硕大肚子，但${his}人造孕肚的庞大体型把束腰撑得张开，露出下面变薄的布料。`);
						} else {
							r.push(`${slave.slaveName}的束腰试图安抚而非束缚${his}巨大怀孕的腹部，但${his}过度充盈的子宫体积庞大，迫使肋骨张开，使得${his}腹部上许多扭动的隆起有空间从${his}裙子逐渐变薄的布料中溢出。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰试图托住而非束紧${his}塞满植入物的无比巨大肚子，但${his}人造孕肚的巨大体积把束腰的肋骨撑开，露出下面单薄的布料。`);
						} else {
							r.push(`${slave.slaveName}的束腰试图安抚而非束缚${his}巨大无比怀孕的腹部，但${his}过度充盈的子宫体积庞大，迫使肋骨张开，使得${his}孩子们的隆起有空间从${his}裙子稀薄的布料中溢出。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰托住而非勒住${his}那充满植入物的巨大肚子，但${his}人造隆起的庞大体型迫使肋骨向外扩张，露出下面的薄布。`);
						} else {
							r.push(`${slave.slaveName}的束腰是在承托而非勒紧${his}巨大的孕腹，但${his}被填满的子宫体积实在太大，把肋骨撑得很开，露出下面的薄布和凹凸不平的皮肤。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰托住而非勒住${his}那充满植入物的巨大肚子，但${his}人造隆起的庞大体型迫使肋骨向外扩张，露出下面的薄布。`);
						} else {
							r.push(`${slave.slaveName}的束腰并非束缚，而是托住${his}巨大的孕肚，但${his}丰饶圆腹的庞大体型仍将束腰的支撑条撑开，露出下面的薄布。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰托着而非勒着${his}塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的束腰托着而非勒紧${his}硕大的孕肚。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的束腰托住而非勒紧${his}极其肥胖的肚子，不过束腰的肋条仍在丰腴的肉体上压出深深的沟壑。`);
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰托着而非勒着${his}塞满植入物的庞大肚子。`);
						} else {
							r.push(`${slave.slaveName}的束腰托着而非勒紧${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚把${his}束腰的骨架撑得紧绷。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的巨大腹部撑紧了${his}束腰的鱼骨撑。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚把${his}束腰的骨架撑得紧绷。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}大大的孕肚被${his}紧身胸衣的骨架小心地托住。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度鼓胀的腹部在${his}束腰的鱼骨撑下绷得紧紧的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的大肚子被${his}紧身胸衣的撑条紧紧箍住。`);
						} else {
							r.push(`${slave.slaveName}大大的孕肚被${his}紧身胸衣的骨架小心地托住。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子撑紧了${his}束腰的撑条，挤出丰腴柔软皮肉的深深沟壑。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子绷紧了${his}束腰的撑条，挤出深深的软肉沟壑。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚被${his}束身衣的骨条小心轻抚着。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}装满${slave.inflationType}、晃晃悠悠的肚子被${his}束腰的支撑骨紧紧箍住，逼得它从缝隙间气鼓鼓地凸出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物填充的肚子被${his}束腰的骨架轻柔地环抱。`);
						} else {
							r.push(`${slave.slaveName}的孕肚被${his}束身衣的骨条小心轻抚着。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥胖的肚子将${his}束腰的骨架撑得鼓起，挤出柔软的肉沟。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的束腰被${his}微微隆起的孕肚撑得鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那因${slave.inflationType}而鼓胀的腹部从${his}束腰的肋条之间凸出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的束腰被${his}因植入物而浑圆的腹部撑得鼓起。`);
						} else {
							r.push(`${slave.slaveName}的束腰被${his}日渐隆起的孕肚撑得鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子从${his}束腰的撑条间鼓出。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}肿胀的下腹微微顶起了${his}束腰的下缘。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}分明的腹肌被${his}束腰完全遮住。`);
					}
					break;
				case "slutty business attire":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}无法想象的、极度膨胀的、充满${slave.inflationType}的腹部从${his}的西装外套和衬衫前襟中垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子由紧绷的肩带勉强固定着，因为${his}的庞大体积很快就会让${him}摆脱这件压迫性的衣物。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}无法理解的、极度膨胀的、植入物填充的腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子由紧绷的肩带勉强固定着，因为${his}的巨大体积即将让${him}摆脱这件压迫性的衣物。`);
						} else {
							r.push(`${slave.slaveName}无法理解的、极度膨胀的怀孕腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子由紧绷的肩带勉强固定着，因为${his}的巨大体积即将让${him}摆脱这件压迫性的衣物。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨石般庞大、塞满${slave.inflationType}的肚子从${his}的西装外套和衬衫前方挺露出来，因为${he}根本不可能把它们合上。${His}的裙子只用带子松松地拢在一起，因为${his}体型庞大，${he}必定会撑破这件可怜衣服上的任何接缝。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大、充满植入物的腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上，尤其是${his}腹部内部的压力如此之大。${His}的裙子由皮带松散地固定在一起，因为${his}的巨大体积保证了${he}会撕裂这件可怜的衣物的任何缝线。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上，尤其是${his}狭窄子宫内部的压力如此之大。${His}的裙子由皮带松散地固定在一起，因为${his}的巨大体积保证了${he}会撕裂这件可怜的衣物的任何缝线。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子被沉重的腹部压了下来，但${his}过度膨胀的腹部却吸引了注意力，使${his}暴露的私处不再那么显眼。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上，况且${his}那吵闹的一群孩子也不会容忍这种情况。${His}的裙子被沉重的腹部压了下来，但${his}过度膨胀的子宫却吸引了注意力，使${his}暴露的私处不再那么显眼。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子被沉重的腹部压了下来，但${his}过度膨胀的腹部却吸引了注意力，使${his}暴露的私处不再那么显眼。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部从${his}的西装外套和衬衫前襟垂挂出来，因为${he}根本无法将它们合上。${His}的裙子被这沉重的腹部压得向下移，但${his}那过度膨胀的子宫却吸引了所有注意力，使${his}暴露的私处无人注意。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的腹部从${his}的西装外套和衬衫前襟垂挂出来，因为${he}根本无法将它们合上。${His}的裙子被这沉重的腹部压得如此之低，几乎遮不住${his}的私处，尽管${his}那膨胀的腹部已经很好地掩盖了这一点。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部从${his}的西装外套和衬衫前襟垂挂出来，因为${he}根本无法将它们合上。${His}的裙子被这沉重的腹部压得如此之低，几乎遮不住${his}的私处，尽管${his}那怀孕膨胀的腹部已经很好地掩盖了这一点。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上。${He}如此膨胀，${his}的裙子被迫低得惊人地垂在${his}膨胀的腹部下方。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上。${He}已经变得如此巨大，${his}的裙子被迫低得惊人地垂在${his}怀孕的隆起下方。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName} 极其肥大的肚子从 ${his} 西装外套和衬衫的前襟鼓了出来，${he} 根本不可能把它们合上。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚垂在${his}西装外套和衬衫的前襟外，因为${he}根本没法把它们扣上。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨大肚子从${his}的西装外套和衬衫前襟垂出来，因为${he}根本没法把它们扣上。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚垂在${his}西装外套和衬衫的前襟外，因为${he}根本没法把它们扣上。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚从${his}西装外套和衬衫前面垂露出来，因为${he}根本没法把它们扣上。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大肿胀的肚子从${his}的西装外套和衬衫前襟鼓出来，因为${he}根本没法把它们扣上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 装满植入物的大肚子从 ${his} 西装外套和衬衫的前襟露出来，因为 ${he} 根本没法把它们扣上。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚从${his}西装外套和衬衫前面垂露出来，因为${he}根本没法把它们扣上。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子垂在${his}西装外套和衬衫的前襟外，因为${he}根本没法把它们扣上。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName} 又大又肥的肚子把 ${his} 的西装外套和衬衫纽扣绷得紧紧的，连上半部分都勉强塞不住。其余部分则悬在 ${his} 裙子外自由垂着。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚把${his}西装外套和衬衫的纽扣绷得紧紧的。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}、颤巍巍的肚子把${his}西装外套和衬衫的纽扣绷得紧紧的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物填充的肚子绷紧${his}西装外套和衬衫的纽扣。`);
						} else {
							r.push(`${slave.slaveName}的孕肚把${his}西装外套和衬衫的纽扣绷得紧紧的。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥胖的肚子撑紧了${his}西装外套和衬衫的纽扣，肚子的下缘只从衣服下勉强露出来。`);
					} else if (((slave.belly >= 1500) || (slave.bellyAccessory ==="a small empathy belly"))) {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚撑起${his}的西装外套和衬衫。孕肚从它们的下摆下方微微探出。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而胀大的肚子撑鼓了${his}西装外套和衬衫。它从衣服下摆微微探出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}被植入物撑圆的肚子把${his}的西装外套和衬衫撑得鼓鼓的。它从下摆处微微露了出来。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的肚子撑鼓了${his}西装外套和衬衫。肚子从衣服下摆微微露出。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子撑满了${his}西装外套和衬衫。它从下摆处微微露出来。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的西装外套和衬衫在${his}小腹处绷得很紧。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}解开了${his}西装外套和衬衫底部的几颗扣子，好让${his}分明的腹肌显露出来。`);
					}
					break;
				case "nice business attire":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}无法想象的、极度肿胀的、充满${slave.inflationType}的腹部从${his}特别定制的衬衫和外套前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子敞开着，以给${him}尽可能多的空间，让${his}膨胀的腹部遮住${his}的羞耻。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}无法理解的、极度膨胀的、植入物填充的腹部从${his}特制的衬衫和夹克前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子敞开着，为${him}提供尽可能多的空间，让${his}膨胀的腹部遮住${his}的羞耻。`);
						} else {
							r.push(`${slave.slaveName}无法理解的、极度膨胀的怀孕腹部从${his}特制的衬衫和夹克前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子敞开着，为${him}提供尽可能多的空间，让${his}怀孕的隆起遮住${his}的羞耻。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的庞大身躯，${slave.inflationType}填满的腹部从${his}特制的衬衫和外套前部垂挂出来，因为${he}无论如何都无法将它们合上。${His}的裙子由几条带子松松地固定在一起，因为${his}的巨大体积保证了${he}会撕裂这件可怜的衣物的任何缝线。${His}的裙子敞开着，但${his}膨胀的腹部却将人们的注意力从这一点上转移开了。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大、植入物填充的胃部从${his}特制的衬衫和夹克前部垂挂出来，因为${he}根本无法将它们合上，尤其是${his}腹部内部的压力如此之大。${His}的裙子敞开着，但${his}膨胀的腹部吸引了所有注意力，掩盖了这一事实。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部从${his}特制的衬衫和夹克前部垂挂出来，因为${he}根本无法将它们合上，尤其是${his}狭窄的子宫内部压力如此之大。${His}的裙子敞开着，但${his}隆起的腹部吸引了所有注意力，掩盖了这一事实。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那巨大的、填满植入物的肚子从${his}专门定制的衬衫和外套前襟鼓出来，${he}根本不可能把它们合上。${His}的裙子只靠绷紧的带子松松地连在一起，因为${his}的庞大体型保证了${he}会撑破任何合身衣物的接缝。`);
						} else {
							r.push(`${slave.slaveName}那巨大的孕肚从${his}专门定制的衬衫和外套前襟鼓出来，${he}根本不可能把它们合上，不过${his}那群吵闹的孩子也不会容忍这一点。${His}的裙子只靠绷紧的带子松松地连在一起，因为${his}的庞大体型保证了${he}会撑破任何合身衣物的接缝。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那巨大的、填满植入物的肚子从${his}专门定制的衬衫和外套前襟鼓出来，${he}根本不可能把它们合上。${His}的裙子只靠带子松松地连在一起，因为${his}的庞大体型保证了${he}会撑破任何合身衣物的接缝。`);
						} else {
							r.push(`${slave.slaveName}那巨大的孕肚从${his}专门定制的衬衫和外套前襟鼓出来，${he}根本不可能把它们合上。${His}的裙子只靠带子松松地连在一起，因为${his}的庞大体型保证了${he}会撑破任何合身衣物的接缝。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大、填满植入物的肚子从${his}特制衬衫和外套的前襟鼓出，因为${he}根本不可能将它们合拢。${His}的裙子仅靠束带松松地拢在一起，因为${his}的庞大体型保证${he}会撑爆任何正规衣物的接缝。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部从${his}特制的衬衫和夹克前面露出来，因为${he}根本无法让这些衣物合上。${His}的裙子由皮带松散地固定着，因为${his}的巨大体积保证了${he}任何合身的衣物都会被撑破。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的腹部从${his}特制的衬衫和夹克前面垂出，因为${him}根本无法将它们合上。${He}的肚子非常膨胀，${his}的孕妇裙已经拉到了极限。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕肚子从${his}特制的衬衫和夹克前面露出来，因为${him}无法将它们系上。${He}已经长得这么大了，${his}的孕妇裙已经拉到了极限。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}肥硕无比的肚子从${his}特制的衬衫和外套前方垂出来，因为${him}根本没办法把它们扣上。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的巨大怀孕肚子从${his}特制的衬衫和夹克前面露出来，因为${him}无法将它们系上。${His}的孕妇裙虽然很合${him}的身。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的肚子从${his}特制的衬衫和夹克前面露出来，因为${him}无法将它们系上。${His}的孕妇裙虽然很合${him}的身。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕肚子从${his}特制的衬衫和夹克前面露出来，因为${him}无法将它们系上。${His}的孕妇裙虽然很合${him}的身。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}怀孕的大肚子绷紧${his}特制剪裁的衬衫和夹克。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度鼓胀的腹部撑紧了${his}特别定制的衬衫和外套。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的大肚子把${his}特制的衬衫和外套撑得紧绷。`);
						} else {
							r.push(`${slave.slaveName}怀孕的大肚子绷紧${his}特制剪裁的衬衫和夹克。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的腹部撑紧了${his}特别定制的衬衫和外套。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}剪裁合身的衬衫和外套竟然很适合${his}的大肥肚，但完全无法遮掩${his}的肚子有多大。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚在${his}特别定制的衬衫和外套下显得很好看。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}、颤巍巍的肚子在${his}特制的衬衫和外套里显得很好看。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}植入物填充的肚子在${his}特别定制的衬衫和外套里很好看。`);
						} else {
							r.push(`${slave.slaveName}的孕肚在${his}特别定制的衬衫和外套下显得很好看。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}定制的衬衫和外套很适合${his}肥胖的肚子，但完全无法掩盖${his}的肚腹有多大。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微凸的孕肚在${his}定制的衬衫和外套下鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}被${slave.inflationType}撑得肿胀的肚子在${his}剪裁合体的衬衫和外套下隆起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓鼓的腹部在${his}定制的衬衫和外套下鼓出。`);
						} else {
							r.push(`${slave.slaveName}越来越大的肚子在${his}剪裁合体的衬衫和外套下鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子撑满了${his}合身的衬衫和外套。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的西装外套和衬衫在${his}下腹处有点紧。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}结实的腹肌完全被${his}西装外套遮住。`);
					}
					break;
				case "harem gauze":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的宫女装采用足够多的薄纱面料，仿佛能填满沙阿的宫殿，并经过特别剪裁，披覆在${his}难以想象的、过度膨胀的、充满${slave.inflationType}的腹部上，凸显其大小和形状。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫少女装设计上用了足以填满苏丹宫殿的薄纱，经过特别剪裁，披覆在${his}难以想象、极度肿胀、填满植入物的肚子上，并凸显其大小和形状。`);
						} else {
							r.push(`${slave.slaveName}的后宫侍女装用了足以铺满沙阿宫殿的薄纱，经过特别剪裁，能披覆在${his}深不可测、极度膨胀的孕肚上，并凸显其规模，以及当${his}的腹部因${his}无数孩子的胎动而摇晃时那如海潮般的起伏。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的后宫女郎装经过特别剪裁，能垂覆在${his}庞然巨物般的、装满${slave.inflationType}的肚子上，并凸显其大小与形状。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫女郎装经过特别剪裁，能垂覆在${his}庞然巨物般的、装满植入物的肚子上，并性感地凸显其大小与形状。`);
						} else {
							r.push(`${slave.slaveName}的后宫佳丽装经过专门裁剪，以垂覆在${his}硕大无比的孕肚上，并性感地凸显其尺寸以及${his}众多未出生胎儿的活动。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫女郎装经过特别剪裁，能垂覆在${his}硕大无比的、装满植入物的肚子上，并性感地凸显其大小与形状。`);
						} else {
							r.push(`${slave.slaveName}的后宫佳丽装经过专门裁剪，以垂覆在${his}巨大无比的孕肚上，并性感地凸显其尺寸以及${his}众多未出生胎儿的活动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫女郎装经过特别剪裁，能垂覆在${his}巨大的、装满植入物的肚子上，并性感地凸显其大小与形状。`);
						} else {
							r.push(`${slave.slaveName}的后宫少女装经过特别剪裁，可以披覆在${his}巨大的孕肚上，并性感地凸显其大小和形状。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫侍女装性感地凸显出${his}塞满植入物的巨大肚子，以及移动它时那独特的动作。`);
						} else {
							r.push(`${slave.slaveName}的后宫舞娘装性感地凸显出${his}巨大的孕肚，以及移动它所需的那种独特动作。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}塞满植入物的巨大肚子，以及${he}带着它做出的宽幅动作。`);
						} else {
							r.push(`${slave.slaveName}的后宫女子装束性感地凸显了${his}巨大的孕肚以及${he}带着它做出的宽幅动作。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}塞满植入物的庞大肚子，以及${he}带着它做出的宽幅动作。`);
						} else {
							r.push(`${slave.slaveName}的后宫女子装束性感地凸显了${his}庞大的孕肚以及${he}带着它做出的宽幅动作。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的后宫侍女装性感地凸显出${his}极为肥大的肚子，让${his}大片赘肉的每一次晃动都出奇地诱人。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}巨大的孕肚。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的宠妃装性感地凸显出${his}装满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的舞娘套装性感地凸显出${his}沉重的孕肚。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}又大又圆的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}极其鼓胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的宠妃装性感地凸显出${his}装满植入物的硕大肚子。`);
						} else {
							r.push(`${slave.slaveName}的舞娘套装性感地凸显出${his}孕晚期的大肚子。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的后宫侍女装性感地凸显出${his}极其肥大的肚子，让${his}多余赘肉的每一次晃动都出奇地诱人。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}肥大的肚子，让${his}身上每一处晃动都显得出奇地诱人。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的舞娘套装性感地凸显出${his}孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的宠妃装性感地凸显出${his}装满${slave.inflationType}而晃动的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}填满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}的后宫侍女装性感地凸显出${his}的孕态。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的舞娘套装性感地凸显出${his}肥肚子。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}微微隆起的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的宠妃装性感地凸显出${his}因${slave.inflationType}而肿胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的后宫少女装性感地凸显出${his}因植入物而圆鼓鼓的腰腹。`);
						} else {
							r.push(`${slave.slaveName}的舞娘套装性感地凸显出${his}渐大的孕肚。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的舞娘套装性感地凸显出${his}圆胖的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的肚皮舞娘装束性感地凸显${his}下腹的微微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的宫女装性感地凸显了${his}分明的腹肌。`);
					} else if (slave.muscles > 5) {
						r.push(`${slave.slaveName}的宫女装性感地凸显了${his}紧实的腹部。`);
					}
					break;
				case "a comfortable bodysuit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣不知怎么勉强拉伸包住${his}巨大如整块、塞满${slave.inflationType}的肚子，平滑地绷过${his}被压力压平的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣不知怎么竟勉强绷在${his}那巨大如山、被植入物撑满的肚子上，并在${his}被压平的肚脐上拉得平滑。`);
						} else {
							r.push(`${slave.slaveName} 的紧身衣不知怎么勉强拉伸覆盖住${his} 巨大的孕肚，平滑地绷在${his} 被压平的肚脐上，也随着${his} 许多蠕动孩子的动作起伏。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣紧绷在${his}塞满植入物的超巨型肚子上，将目光直接引向其光滑表面上的小凸起，也就是${his}被压平的肚脐。`);
						} else {
							r.push(`${slave.slaveName} 的连体衣紧绷地裹过 ${his} 无比巨大的孕肚，把视线引向 ${his} 逐渐平展的肚脐，以及填满 ${him} 的生命蠕动出的鼓包。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的连体衣紧绷地裹过 ${his} 庞大的、装满植入物的肚子，把视线直接引向光滑表面上那个渐渐平复的凸起——${his} 肚脐。`);
						} else {
							r.push(`${slave.slaveName} 的连体衣紧绷地裹过 ${his} 庞大的孕肚，把视线引向 ${his} 凸出的肚脐，以及 ${him} 体内那个生命蠕动出的轮廓。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的连体衣紧绷地覆过 ${his} 沉甸甸的、装满植入物的肚子，把视线直接引向光滑表面上唯一的凸起——${his} 肚脐。`);
						} else {
							r.push(`${slave.slaveName} 的连体衣紧绷地覆过 ${his} 沉甸甸的孕肚，把视线直接引向光滑表面上出现的每一个凸起。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣绷在${his}塞满植入物的巨大肚子上，将视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧绷在${his}巨大的孕肚上，将视线吸引到${his}凸出的肚脐，并清楚显现${his}隆起腹部内的每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 60000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣绷在${his}塞满植入物的硕大肚子上，将视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧绷在${his}硕大的孕肚上，将视线吸引到${his}凸出的肚脐，并清楚显现${his}隆起腹部内的每一次踢动和扭动。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的连体衣紧紧贴在${his}肥硕无比的肚子上，展现出其中的每一道褶皱、赘肉和晃动。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的紧身衣紧紧裹住${his}大大的孕肚。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣紧紧贴住${his}塞满植入物的巨大肚子，展现出${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的连体衣紧紧贴在${his}巨大的孕肚上，显露出${his}凸出的肚脐以及${his}宝宝们的任何动静。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}大大的孕肚，显露出${his}凸出的肚脐。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧包裹着${his}极度肿胀的肚子，展现出${his}臃肿的身形，以及${his}饱胀胃部每一次晃动。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣紧紧裹住${his}装满植入物的大肚子，醒目地凸显出${his}外凸的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}隆起的怀孕肚子，展现出${his}突出的肚脐，以及${his}宝宝${slave.pregType > 1 ? "ies make" : "y makes"}的任何动作。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的连体衣紧紧贴在${his}极其肥胖的肚子上，展现出其中的每一道褶皱、赘肉和晃动。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的连体紧身衣紧紧贴在${his}肥胖的大肚子上，显现出上面的每一道褶皱和赘肉。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}的孕肚，展现出${his}凸出的肚脐。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}摇晃的${slave.inflationType}充满的肚子，展现出${his}的膨胀以及${his}内容物每一次的运动。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣紧紧贴住${his}塞满植入物的肚子，醒目地展现出${his}被撑平的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}怀孕的腹部，展现出${his}平坦的肚脐以及任何${his}宝宝${slave.pregType > 1 ? "ies make" : "y makes"}的动静。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的连体衣紧紧裹住${his}的肥肚子，每一道褶皱和肉圈都显露无遗。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}微微隆起的小孕肚，显露出${his}日趋成熟的身形。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体衣紧紧贴住${his}被${slave.inflationType}撑得鼓胀的肚子，展现出${his}臃肿身躯。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}因植入物而圆润的肚子，显露出${his}肿胀的身形。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}日渐隆起的肚子，展现出${his}日渐成熟的身体。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的连体衣紧紧裹住${his}微胖的肚子，每一道褶皱和肉圈都显露无遗。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的连体衣紧紧裹住${his}的肚子，清楚显现出${his}肚脐下方微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}线条分明的腹肌，清晰展现出${his}六块腹肌。`);
					}
					break;
				case "a slutty nurse outfit":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的夹克甚至无法完全盖住${his}那难以想象的、极度肿胀的、充满${slave.inflationType}的腹部，迫使${him}用一根红色丝带在${his}的乳房下方将${his}护士的夹克固定住。另一根丝带完成了${his}的裙子，尽管${his}的巨大体型似乎随时可能破坏这一策略。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克甚至无法勉强合上${his}那难以想象的、极度肿胀的、植入物填充的腹部，迫使${him}用一根红色丝带在${his}的乳房下方将${his}护士夹克固定住。另一根丝带完成了${his}的裙子，尽管${his}的巨大体型似乎威胁着就连这一策略也会被打破。`);
						} else {
							r.push(`${slave.slaveName}的夹克甚至无法勉强合上${his}那难以想象的、极度膨胀的怀孕腹部，迫使${him}用一根红色丝带在${his}的乳房下将${his}护士的夹克固定住。另一根丝带完成了${his}的裙子，尽管${his}的巨大体型似乎随时都可能破坏这一策略。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的夹克甚至无法合上${his}那庞大、装满${slave.inflationType}的腹部，因此${him}不得不在${his}护士夹克下用一根红色丝带将${his}的乳房固定住。另一根丝带完成了${his}的裙子，因为${his}的巨大体积保证了${he}任何衣物的缝线都会被撑破。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的外套甚至完全无法合拢在${his}巨大、填满植入物的肚子上，${him}只能用一条红丝带在${his}双乳下方把${his}护士外套系在一起。另一条丝带则用来系住${his}的裙子，因为${his}的庞大体型注定${he}会撑爆这件可怜衣物的接缝。`);
						} else {
							r.push(`${slave.slaveName}的外套甚至完全无法合拢在${his}巨大隆起的孕肚上，${him}只能用一条红丝带在${his}双乳下方把${his}护士外套系在一起。另一条丝带则用来系住${his}的裙子，因为${his}的庞大体型注定${he}会撑爆这件可怜衣物的接缝。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克根本无法合上${his}那装满巨大植入物的庞大腹部，迫使${him}用一根红色丝绸丝带将${his}护士的夹克在${his}的乳房下方系住。${His}的裙子被沉重的腹部压得向下移，但${his}那臃肿的腹部却转移了人们对${his}暴露的私处的注意力。`);
						} else {
							r.push(`${slave.slaveName}的夹克根本无法合上${his}那巨大的怀孕腹部，迫使${him}用一根红色丝绸丝带将${his}护士的夹克在${his}的乳房下方系住。${His}的裙子被那庞大的腹部压得向下移，但${his}那充满胎儿的子宫却转移了人们对${his}暴露的私处的注意力。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克根本无法合上${his}那装满巨大植入物的巨大型腹部，迫使${him}用一根红色丝绸丝带将${his}护士的夹克在${his}的乳房下方系住。${His}的裙子被沉重的腹部压得向下移，但${his}那臃肿的腹部却转移了人们对${his}暴露的私处的注意力。`);
						} else {
							r.push(`${slave.slaveName}的夹克根本无法合上${his}巨大的怀孕腹部，迫使${him}用一根红色丝绸丝带在${his}的乳房下方将${his}护士的夹克固定住。${His}的裙子被这沉重的躯体向下推，但${his}充满的子宫吸引了注意力，使${his}暴露的私处不再显眼。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克根本无法合上${his}巨大的植入物填充的腹部，迫使${him}用一根红色丝绸丝带在${his}的乳房下方将${his}护士的夹克固定住。${His}的裙子被这沉重的躯体推得如此之低，几乎遮不住${his}的私处，尽管${his}膨胀的腹部弥补了这一点。`);
						} else {
							r.push(`${slave.slaveName}的夹克根本无法合上${his}巨大的怀孕腹部，迫使${him}用一根红色丝绸丝带在${his}的乳房下方将${his}护士的夹克固定住。${His}的裙子被这沉重的躯体推得如此之低，几乎遮不住${his}的私处，尽管${his}怀孕的隆起弥补了这一点。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克甚至无法完全合上${his}巨大且充满植入物的腹部，让${him}只能依靠一颗紧绷的纽扣来维持${his}衣着的完整。${He}的体型如此臃肿，${his}的裙子被迫低得惊人地低垂在${his}膨胀的腹部下方。`);
						} else {
							r.push(`${slave.slaveName}的夹克甚至无法完全合上${his}巨大且怀孕的腹部，让${him}只能依靠一颗紧绷的纽扣来维持${his}衣着的完整。${He}的体型已经变得如此庞大，${his}的裙子被迫低得惊人地低垂在${his}隆起的腹部下方。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}极度肥胖的肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}的巨大怀孕肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克甚至无法完全覆盖${his}那充满植入物的庞大腹部，只留下${him}在${his}胸部下方的纽扣完好无损。`);
						} else {
							r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}的巨大怀孕肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}的大怀孕肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}极度肿胀的肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克甚至无法覆盖${his}那装满植入物的大肚子，只留下${him}下面的纽扣在${his}的乳房下方扣上。`);
						} else {
							r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}的大怀孕肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}的极度肥胖的肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的夹克甚至无法接近覆盖${his}的大肚子，只留下${him}下面${his}的乳房的纽扣完成。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的外套勉强合拢在${his}孕肚上，纽扣眼看就要绷开。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的外套勉强扣在${his}颤动着的、塞满${slave.inflationType}的肚子上，纽扣眼看就要崩开。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的外套勉强扣在${his}塞满植入物的肚子上，纽扣随时可能崩开。`);
						} else {
							r.push(`${slave.slaveName}的外套勉强合拢在${his}孕肚上，纽扣眼看就要绷开。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的夹克勉强扣在${his}肥胖的肚子上，把大量赘肉从下摆和绷紧的纽扣之间挤了出来。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的夹克被${his}微微隆起的孕肚撑得鼓起，肚子从下方露了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的外套被${his}因${slave.inflationType}而鼓胀的肚子撑得鼓起，肚皮从下方露了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的夹克被${his}因植入物而圆鼓鼓的肚子撑得鼓起，肚子从下方露了出来。`);
						} else {
							r.push(`${slave.slaveName}的外套被${his}渐大的肚子撑得鼓起，肚子从下面探了出来。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的夹克被${his}微胖的肚子撑得鼓起，从下摆探了出来，垂在${his}腰间，搭在${his}的裙子上。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 把 ${his} 的裙子穿得稍低一些，因为 ${his} 的下腹微微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的夹克紧紧裹着${his}结实的腹肌，稍一动作就可能让纽扣飞出去。`);
					}
					break;
				case "a schoolgirl outfit":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的上衣搭在${his}那难以估量、极度膨胀、装满${slave.inflationType}的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫仅仅覆盖在${his}难以想象的、极度肿胀且充满植入物的腹部上。${His}的裙子勉强围绕着${him}和${his}的庞大身躯，而${him}的压迫性衣物很快将被这巨大的身躯摆脱。`);
						} else {
							r.push(`${slave.slaveName}的上衣搭在${his}难以想象的极度膨胀孕肚上，展示着${his}滥交所造就的惊人成果。${his}紧绷的裙子在如此多晃动推挤之下竟还能保持完整，实在令人称奇。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的上衣覆在${his}塞满${slave.inflationType}的巨石般肚腹上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫躺在${his}巨大而植入物满满的腹部上。${His}的裙子被沉重的躯体压了下来，但${his}臃肿的腹部却吸引了注意力，使${his}暴露的私处不再显眼。`);
						} else {
							r.push(`${slave.slaveName}的衬衫躺在${his}巨大而怀孕的腹部上，展示了${his}放纵的惊人成果。${His}的裙子被沉重的躯体压了下来，但即将成为上流社会的她却吸引了注意力，使${his}暴露的私处不再显眼。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫躺在${his}巨大而植入物满满的腹部上，展示了${his}放纵的成果。${His}的裙子被沉重的躯体压了下来，但${his}臃肿的腹部却吸引了注意力，使${his}暴露的私处不再显眼。`);
						} else {
							r.push(`${slave.slaveName}的衬衫躺在${his}巨大怀孕的腹部上，展示出${his}放荡的成果。${His}的裙子被这庞大的身躯压得向下，但即将成为阶级的${his}暴露的私处却吸引了注意。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的腹部从${his}的西装外套和衬衫前部垂挂出来，因为${he}根本不可能将它们合上。${His}的裙子被沉重的腹部压了下来，但${his}过度膨胀的腹部却吸引了注意力，使${his}暴露的私处不再那么显眼。`);
						} else {
							r.push(`${slave.slaveName}的衬衫躺在${his}巨大怀孕的腹部上，展示出${his}放荡的成果。${His}的裙子被这庞大的身躯压得向下，但即将成为阶级的${his}暴露的私处却吸引了注意。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫温顺地躺在${his}充满植入物的巨大腹部上。${His}的裙子被这庞大的身躯压得如此之低，几乎遮不住${his}的私处，尽管${his}膨胀的腹部却掩盖了这一点。`);
						} else {
							r.push(`${slave.slaveName}的衬衫温顺地搭在${his}巨大的怀孕腹部上。${His}的裙子被这沉重的腹部压得极低，几乎遮不住${his}的私处，尽管${his}的放荡行为所带来的结果足以弥补这一点。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫温顺地搭在${his}那塞满植入物的巨大肚子上，而它本身又把${his}的裙子压得低得伤风败俗。`);
						} else {
							r.push(`${slave.slaveName} 的衬衫温顺地搭在 ${his} 巨大的孕肚上，而它本身又把 ${his} 裙子逼到低得伤风败俗的位置，炫耀着 ${his} 滥交的成果。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫再也无法覆盖住${his}那巨大且充满植入物的腹部，而它本身又迫使${his}的裙子危险地低垂，让${him}看起来就像一个学校里的荡妇。`);
						} else {
							r.push(`${slave.slaveName}的衬衫再也无法覆盖住${his}巨大怀孕的肚子，而它本身又迫使${his}的裙子危险地低垂，让${him}看起来就像一个学校里的荡妇。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的上衣搭在${his}极其肥胖的肚子上，宽松地垂在${his}裙子外面。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的衬衫勉强遮住……的顶部${his} 巨大的孕肚，而它本身又迫使 ${his} 裙子危险地低垂，露出 ${him} 看起来就像个校园荡妇。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的衬衫勉强遮住……的顶部${his} 塞满植入物的巨大肚子，而它本身又迫使 ${his} 裙子危险地低垂，露出 ${him} 看起来就像个校园荡妇。`);
						} else {
							r.push(`${slave.slaveName}的衬衫勉强遮住……的顶部${his} 巨大的孕肚，而它本身又迫使 ${his} 裙子危险地低垂，露出 ${him} 看起来就像个校园荡妇。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName} 的衬衫向上滑到 ${his} 大大的怀孕腹部，同时将 ${his} 的裙子往下压，使 ${him} 看起来特别像妓女。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的衬衫向上滑到 ${his} 大而充满植入物的肚子上，同时将 ${his} 的裙子往下压，让 ${him} 看起来特别像一个荡妇。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的衬衫向上滑到 ${his} 极其肿胀的腹部，同时将 ${his} 的裙子往下压，使 ${him} 看起来特别像妓女。`);
						} else {
							r.push(`${slave.slaveName} 的衬衫向上滑到 ${his} 大大的怀孕腹部，同时将 ${his} 的裙子往下压，使 ${him} 看起来特别像妓女。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的上衣被${his}极其肥大的肚子顶上去，松垮地垂着，盖在${his}裙子上。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的上衣被${his}肥大肚子的肚子顶上去，松垮地垂着，盖在${his}裙子上。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的衬衫向上滑到${his}怀孕的腹部，同时将${his}的裙子往下拉，让${him}看起来特别放荡。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的衬衫随着${his}摇晃的、装满${slave.inflationType}的腹部向上滑动，露出${him}的私处，显得格外放荡，随着${his}裙子的下摆摇摆不定。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的衬衫向上滑到 ${his} 植入物填充的腹部，同时将 ${his} 的裙子往下压，使 ${him} 看起来特别像妓女。`);
						} else {
							r.push(`${slave.slaveName}的衬衫向上滑到${his}怀孕的腹部，同时将${his}的裙子往下拉，让${him}看起来特别放荡。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的衬衫被${his}的肥肚皮顶了上去，松松垮垮地垂着，盖在${his}的裙子上。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName} 的衬衫因 ${his} 小小的怀孕腹部而鼓起。它从底部探出头来，使 ${him} 看起来特别像妓女。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 的衬衫因 ${his} ${slave.inflationType} 肿胀的肚子而鼓起。它从底部探出头来，让 ${him} 看起来特别像一个荡妇。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的衬衫因 ${his} 植入物隆起的腹部而鼓起。它从底部探出头来，使 ${him} 看起来特别像妓女。`);
						} else {
							r.push(`${slave.slaveName}的衬衫鼓胀着${his}日益增长的腹部。它从底部探出头来，让${him}看起来特别放荡。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的上衣被${his}肉嘟嘟的肚子撑得鼓鼓的。肚子从下摆探出，垂在${his}裙子的腰头之上。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的裙子在${his}腰腹处有点紧。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的衬衫短得恰到好处，撩人地露出下方结实的腹肌。`);
					}
					break;
				case "a kimono":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}'s 难以想象的、极度肿胀的， ${slave.inflationType}-充满的腹部大得惊人，以至于世界上最大的腰带也无法环绕它。因此， ${he} 留下 ${his} 和服敞开着；并非因为 ${he} 能够实际地将它折叠起来。它堆积在 ${him} 当 ${he} 静止于 ${his} 腹部惊人的质量周围，导致 ${him} 由于……而像一位静憩的艺伎 ${his} 不动之中。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}'s 不可思议的、极度肿胀的、植入物填充的腹部大得惊人，以至于世界上最大的腰带也无法环绕它。因此， ${he} 留下 ${his} 和服敞开着；并非因为 ${he} 能够实际地将它折叠起来。它堆积在 ${him} 当 ${he} 静止于 ${his} 腹部惊人的质量周围，导致 ${him} 由于……而像一位静憩的艺伎 ${his} 不动之中。`);
						} else {
							r.push(`${slave.slaveName}'s 不可思议的、极度肿胀的怀孕状态大得惊人，以至于世界上最大的腰带也无法环绕它。因此， ${he} 留下 ${his} 和服敞开着；并非因为 ${he} 能够实际地将它折叠起来。它堆积在 ${him} 当 ${he} 静止于 ${his} 肚子的惊人膨胀，使 ${him} 宛如一位静卧的艺伎，在起伏的肉海之上摇曳。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}'s 巨大的， ${slave.inflationType}-填饱的肚子大得惊人，根本没有任何办法 ${his} 让腰带缠绕其上系好 ${his} 和服。因此， ${he} 留下 ${his} 和服敞开着；并非因为 ${he} 能够实际地将它折叠起来。它堆积在 ${him} 当 ${he} 靠在 ${his} 肚子惊人的质量。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}'的巨石般、塞满植入物的肚子无比庞大，根本没有办法 ${his} 让腰带缠绕其上系好 ${his} 和服。因此， ${he} 留下 ${his} 和服敞开着；并非因为 ${he} 能够实际地将它折叠起来。它堆积在 ${him} 当 ${he} 靠在 ${his} 肚子惊人的质量。`);
						} else {
							r.push(`${slave.slaveName}'的巨石般怀孕的肚子无比庞大，根本没有办法 ${his} 让腰带缠绕其上系好 ${his} 和服。因此， ${he} 留下 ${his} 和服敞开着；并非因为 ${he} 能够实际地将它折叠起来。它堆积在 ${him} 当 ${he} 靠在 ${his} 肚子惊人的质量。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}无比巨大的塞满植入物的肚子把${his}和服撑开，因为这样的鼓胀根本无法合拢，只能优雅地遮住${his}两侧。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚撑开了${his}的和服，因为根本无法在如此汹涌的隆起上合拢衣襟，只能优雅地遮住${his}的两侧。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨型肚子撑开了${his}和服，因为无法将如此鼓胀的隆起裹住，只能让它优雅地遮住${his}两侧。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚撑开了${his}的和服，因为如此鼓胀的隆起根本无法合拢，和服便优雅地覆在${his}两侧。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大腹部撑开了${his}和服，使和服优雅地遮住腹部两侧。`);
						} else {
							r.push(`${slave.slaveName} 巨大的孕肚将${his}和服撑开，只让它优雅地遮住两侧。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那充满植入物的巨大肚子战胜了${his}的和服；${he}已经大腹便便到根本无法把衣服妥善裹在${himself}身上。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚战胜了${his}的和服；${he}已经怀孕到根本无法再让这件衣服妥帖地裹住${himself}的地步。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子考验着${his}和服的极限；再大一点，${he}就根本无法把它合拢包住${his}庞大的腹部。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚考验着${his}和服的极限；再大一些，${he}就根本无法把它合拢在${his}孕肚上。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}'的极其肥胖的肚子勉强被 ${his} 和服上； ${his} 腰带沉入 ${his} 柔软的中段，它竭力想要保持 ${his}和服已关闭。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的巨大孕肚撑满了${his}的和服；${his}的腰带系在隆起上方，方便${his}。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}填满植入物的巨大肚子撑满了${his}的和服；${his}的腰带系在隆起上方，方便${his}。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚撑满了${his}和服；${his}腰带系在隆起上方，以方便${his}。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚被${his}和服端庄地遮盖着，尽管无法掩盖它有多大。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的腹部被${his}和服端庄地遮盖着，尽管仍藏不住它有多大。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那被植入物撑满的大肚子被${his}和服端庄地遮住，尽管无法掩盖它有多大。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚被${his}和服端庄地遮盖着，尽管无法掩盖它有多大。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的腹部被${his}和服端庄地遮盖着，尽管仍藏不住它有多大。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥胖的大肚子被${his}和服端庄地遮盖着，尽管无法掩盖它究竟有多大。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚被${his}和服端庄地遮住。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}塞满${slave.inflationType}、晃动的肚子被${his}和服端庄地遮住。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的肚子被${his}的和服端庄地遮住。`);
						} else {
							r.push(`${slave.slaveName}的孕肚被${his}和服端庄地遮住。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥硕的肚子被${his}的和服端庄地遮掩着。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚被${his}和服端庄地遮住。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那因${slave.inflationType}而肿胀的肚子被${his}的和服端庄地遮掩着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而圆鼓的肚子被${his}的和服端庄地遮住。`);
						} else {
							r.push(`${slave.slaveName}渐大的肚子被${his}和服端庄地遮盖着。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆滚滚的肚子被${his}的和服端庄地遮掩着。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的和服遮住了${his}下腹部的轻微胀气。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}分明的腹肌被${his}和服端庄地遮住。`);
					}
					break;
				case "battledress":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心搁在从${his}不堪重负的工装裤里鼓出的深不可测、过度膨胀、塞满${slave.inflationType}的腹部上方，让${him}错误地看起来像是准备生下一支军队的人。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心搭在${his}被植入物撑得异常肿胀、充满脂肪的军裤上，${him}看起来假模假样地像是准备生出一支军队的人。`);
						} else {
							r.push(`${slave.slaveName}的背心覆在${his}撑不住的军装裤里鼓出的深不可测、过度膨胀的孕肚上，让${him}看起来像是准备生出一支军队的人。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心搁在从${his}不堪重负的工装裤里鼓出的庞然、塞满${slave.inflationType}的腹部上方，让${him}错误地看起来像是准备生下一整团士兵的人。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心搁在从${his}不堪重负的军装下鼓出的、被植入物填满的整块巨腹上，让${him}错误地看起来像是要生下一整个团的士兵。`);
						} else {
							r.push(`${slave.slaveName}的背心覆在${his}撑不住的军装裤里鼓出的巨石般孕肚上，让${him}看起来像是准备生出一整团士兵的人。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心搭在${his}宽松的军装上，军装因${his}臃肿的腹部而显得松垮，腹部里塞满了各种植入物，为了给${his}过度填充的植入物留出空间，军装的扣子都没系紧。${He}显然觉得在床上和${his}敌人战斗比在战场上更有效率。`);
						} else {
							r.push(`${slave.slaveName}的背心搭在${his}宽松的军装上，军装因${his}臃肿的腹部而显得松垮，腹部里塞满了各种植入物，为了给${his}过度填充的子宫留出空间，军装的扣子都没系紧。${He}显然觉得在床上和${his}敌人战斗比在战场上更有效率。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心搭在从${his}工装裤里鼓出的、装满植入物的巨大肚子上；工装裤没有扣上，好给${his}过度充盈的植入物更多空间。${He}显然在床上待的时间比在野外多。`);
						} else {
							r.push(`${slave.slaveName}的背心搭在从${his}工装裤中鼓出的巨大孕肚上；${his}的工装裤没有扣上，好给${his}过度充盈的子宫更多空间。${He}显然待在床上的时间比在外勤时更多。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心放在由植入物撑起的隆起腹部上方，而${his}的作战服未系紧，让${him}看起来像是和所有当地人发生过关系的人。`);
						} else {
							r.push(`${slave.slaveName}的背心位于从${his}解开的军装中鼓起的巨大怀孕腹部上方，让${him}看起来像是和所有当地人发生过关系的人。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心搭在从${his}未扣上的军裤中鼓出的巨大充满植入物的肚子上，让人清楚谁是排里最受宠的新兵。`);
						} else {
							r.push(`${slave.slaveName}的背心搁在从${his}未扣上的军装裤里鼓出的巨大孕肚上，让人一眼就明白谁是小队里最受宠的新兵。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的背心搭在${his}臃肿的腹部上，腹部垂落在${his}的军装上。${he}显然在基础训练中就已彻底放纵了${his}的作风。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的背心搭在从${his}未系扣的军裤中鼓出的巨大孕肚上，让${him}看起来就像是在岸上休假时玩得太过火的人。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心覆在${his}未系紧的军装裤里鼓出的塞满植入物的巨大腹部上，让${him}看起来像是在岸上休假时玩得太尽兴的人。`);
						} else {
							r.push(`${slave.slaveName}的背心搭在从${his}未系扣的军裤中鼓出的巨大孕肚上，让${him}看起来就像是在岸上休假时玩得太过火的人。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的背心甚至几乎遮不住${his}大孕肚的顶部，让${him}看起来像是在岸上休假时玩得太疯的人。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心几乎连从${his}未扣上的工装裤里鼓出的极度肿胀腹部的上缘都遮不住，让${him}看起来像是在上岸休假时玩得太尽兴的人。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心几乎遮不住${his}那因填充假体而隆起的大肚子，让${him}看起来就像在岸上休假时玩得太尽兴的人。`);
						} else {
							r.push(`${slave.slaveName}的背心甚至几乎遮不住${his}大孕肚的顶部，让${him}看起来像是在岸上休假时玩得太疯的人。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的背心搭在${his}极其肥胖的肚腹上，让人人都以为${he}是靠给${his}口交才一路混过基础训练的。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的背心搭在${his}大肥肚上，让人怀疑这名新兵是怎么通过基础训练的。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的背心向上卷起，露出${his}怀孕的肚子，让${him}看起来像是在岸上休假时玩得太疯了。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心向上卷起，${his}晃动着塞满${slave.inflationType}的肚子，让${him}看起来像是在上岸休假时玩得太尽兴的人。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心向上滑到${his}塞满植入物的肚子上，让${him}看起来像是在上岸休假时玩得太过了。`);
						} else {
							r.push(`${slave.slaveName}的背心向上卷起，露出${his}怀孕的肚子，让${him}看起来像是在岸上休假时玩得太疯了。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的背心搭在${his}肥胖的肚子上，让所有人都纳闷这名新兵是怎么通过基础训练的。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的背心盖住${his}微微隆起的小孕肚，让${him}看起来像是休假期里玩得太过火的人。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的背心盖住${his}因${slave.inflationType}而胀大的肚子上部，让${him}看起来像是在上岸休假时玩得太疯的人。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的背心遮住了${his}因植入物而隆起的腹部上方，使${him}看起来像是在岸上休假时玩得太过火的人。`);
						} else {
							r.push(`${slave.slaveName}的背心盖住${his}逐渐变大的肚子上半部，让${him}看起来像是在岸上休假时玩得太疯了。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的背心只盖住了${his}圆润肚子的上半部分，让${him}看起来像是最近一直很懒散。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的作训裤在${his}腰腹处有点紧。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的背心露出了${his}的肚子，清晰展现出结实的六块腹肌。`);
					}
					break;
				case "a halter top dress":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙是专门设计来衬托极度怀孕的身形的，即使她们只是假装怀孕。其材质紧紧贴合${his}塞满植入物的巨大腹部，同时留出一个菱形开口，展示${his}凸出的肚脐以及周围大片裸露的肌肤。`);
						} else {
							r.push(`${slave.slaveName}的漂亮挂脖上衣连衣裙专为衬托极度怀孕的身形而设计。其面料紧贴${his}巨大孕肚内生命的隆起，同时提供一个菱形窗口，展示${his}凸出的肚脐及其周围大片皮肤，而这些皮肤现在被${his}的几个同样从开口处突出的子嗣顶住。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那条诱人的挂脖连衣裙专为凸显那巨大如怀孕的孕肚而设计，即使只是假装怀孕。它的面料紧紧裹住${his}那塞满植入物的庞大腹部，紧紧贴合着肌肤，同时在腹部中央留出一个钻石形状的开口，露出${his}那鼓胀的肚脐，周围皮肤因紧绷而泛红，仿佛随时会破裂，散发出令人垂涎的体液气息。`);
						} else {
							r.push(`${slave.slaveName}'s beautiful halter top dress is specially designed to flatter the hugely gravid. Its material tightly clings to the bulges of life within ${his} 巨大无比的孕肚，同时以菱形镂空展示 ${his} 凸出的肚脐以及其周围大片肌肤，考虑到它被撑得如此之满 ${he} 被撑得如此之满，因而总是偏离中心，这都多亏了 ${his}喧闹的族群。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那条漂亮的挂脖连衣裙专为衬托孕肚极大的身形而设计，即使只是假装怀孕。它的面料紧紧贴着${his}塞满植入物的庞大肚子，几乎将那具隆起的腹部勒出深深的红痕，同时留出一个菱形开口，露出${his}那鼓胀得几乎要爆开的肚脐，周围皮肤被撑得通红，仿佛下一秒就会裂开，流淌出黏稠的体液。`);
						} else {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙专为衬托极度怀孕的身形而设计。其面料紧紧贴合${his}巨大的孕肚，同时留出一个菱形开口，展示${his}凸出的肚脐以及周围大片肌肤，那片肌肤常随着${his}胎儿的动作而起伏。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那条性感的挂脖连衣裙专为凸显那夸张的怀孕假象而设计，即便只是在假装。其材质紧贴着${his}那塞满植入物、鼓胀如球的巨大腹部，裙身上特意留出一个钻石形状的开口，露出${his}那隆起的肚脐以及周围被拉伸得发红的皮肤，仿佛随时会裂开一般。`);
						} else {
							r.push(`${slave.slaveName} 的漂亮挂脖连衣裙专为衬托极其沉重的孕肚而设计。其面料紧紧贴在 ${his} 巨大的孕肚上，同时留出一个菱形开口，展示 ${his} 凸出的肚脐及其周围大片肌肤。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的漂亮挂脖连衣裙专为衬托极度怀孕的身形而设计，即使她们只是假装怀孕。其面料紧贴 ${his} 因植入物而巨大的腹部，同时留出一个菱形窗口来展示 ${his} 凸出的肚脐及周围皮肤。`);
						} else {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙是专为衬托巨大孕肚而设计的。它的材质紧紧包裹着${his}巨大的孕肚，同时留出一个菱形窗口来展示${his}凸出的肚脐和周围的皮肤。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙专为衬托巨大孕肚而设计，即便只是假孕也不例外。面料紧贴${his}因植入物而隆起的巨大腹部，同时留出菱形镂空，展示${his}外凸的肚脐。`);
						} else {
							r.push(`${slave.slaveName} 漂亮的挂脖连衣裙专为衬托极度怀孕的身形而设计。面料紧紧包裹着 ${his} 巨大的孕肚，同时留出一个菱形开口来展示 ${his} 凸出的肚脐。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}极其肥大的肚子撑得紧绷。每一道褶皱、折痕、肉卷和动作都在裙下清晰可见。接缝绷得紧紧的，竭力阻挡着推挤过来的肉潮。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}巨大的孕肚撑得紧绷绷的。${His}凸出的肚脐明显地从裙子正面顶了出来。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}美丽的挂脖连衣裙被${his}塞满植入物的巨大肚子撑得紧绷。${His}凸出的肚脐明显地从裙子前方顶出。`);
						} else {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}巨大的孕肚撑得紧绷绷的。${His}凸出的肚脐明显地从裙子正面顶了出来。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}的大孕肚撑得鼓鼓的。${His}凸出的肚脐明显地从裙子正面顶了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}巨大肿胀的肚子撑得淫靡地鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}美丽的挂脖连衣裙被${his}塞满植入物的巨大肚子撑满。${His}凸出的肚脐明显地从裙子前方顶出。`);
						} else {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}的大孕肚撑得鼓鼓的。${His}凸出的肚脐明显地从裙子正面顶了出来。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}极其肥胖的肚子撑满。每一道褶皱、每一层赘肉和每个动作都在裙下清晰可见。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}又大又肥的肚子撑满。每一道褶皱、每一层赘肉都在裙子里清晰可见。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}的孕肚撑满。${His}凸出的肚脐明显地从${his}裙子正面顶了出来。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}晃动的、装满${slave.inflationType}的肚子撑得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}塞满植入物的肚子撑得鼓鼓的。${His}凸出的肚脐明显顶出在${his}连衣裙前方。`);
						} else {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}的孕肚撑满。${His}凸出的肚脐明显地从${his}裙子正面顶了出来。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}美丽的挂脖连衣裙被${his}肥胖的肚子撑满。每一道褶皱、折痕和赘肉都清晰可见。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}微微隆起的小孕肚撑得饱满。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his} ${slave.inflationType}胀大的肚子撑得鼓鼓的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}因植入物而圆润的肚子撑得饱满。`);
						} else {
							r.push(`${slave.slaveName}漂亮的挂脖连衣裙被${his}日渐隆起的肚子撑得饱满。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}美丽的挂脖连衣裙被${his}圆胖的肚子撑满。每一道褶皱、折痕和赘肉都清晰可见。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}漂亮的挂脖连衣裙因${his}下腹隆起而微微鼓出。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}漂亮的挂脖连衣裙紧贴${his}线条分明的腹肌，清楚展现出下方的六块腹肌。`);
					}
					break;
				case "an evening dress":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那件性感的晚礼服专为衬托孕肚极大的身形而设计，即使只是假装怀孕。它的面料紧紧贴着${his}塞满植入物的庞然巨肚，几乎将那团隆起的肉块勒得喘不过气来，同时留出一个菱形开口，露出${his}那突兀隆起的肚脐，周围皮肤因过度拉伸而泛红，仿佛随时会裂开，暴露出里面的血肉和植入物。`);
						} else {
							r.push(`${slave.slaveName}的情色晚礼服专为衬托极度隆起的孕腹而设计。其面料紧紧贴附在${his}巨大孕肚内生命的隆起上，同时留出一个菱形窗口，展示${his}凸出的肚脐及其周围大片肌肤；如今这处开口正被${his}的几个同样卡在缝隙中探出的子嗣撑住。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服专为衬托极度隆腹者而设计，即使她们只是假装怀孕。其面料紧贴${his}塞满植入物的庞大腹部，同时留出一个菱形开口，展示${his}外凸的肚脐及其周围大片肌肤。`);
						} else {
							r.push(`${slave.slaveName}'s sensual evening dress is specially designed to flatter the hugely gravid. Its material tightly clings to the bulges of life within ${his} 巨大无比的孕肚，同时以菱形镂空展示 ${his} 凸出的肚脐以及其周围大片肌肤，考虑到它被撑得如此之满 ${he} 被撑得如此之满，因而总是偏离中心，这都多亏了 ${his}喧闹的族群。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服专为凸显那极度膨胀的腹部而设计，哪怕只是假装怀孕。面料紧紧裹住${his}那塞满植入物的巨腹，紧贴肌肤，几乎将每一寸隆起都展现无遗。裙子特意在腹部中央开了一道钻石形状的窗口，露出${his}那鼓胀突出的肚脐，以及其周围被撑开的、泛着光泽的肌肤，仿佛随时会因过度膨胀而破裂。`);
						} else {
							r.push(`${slave.slaveName}的性感晚礼服是专为衬托极度怀孕的身形而设计的。它的材质紧贴着${his}巨大的孕肚，同时留出一个菱形开口来展示${his}凸出的肚脐以及周围一大片皮肤，那片皮肤会随着${his}腹中胎儿的动作而起伏。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服专为衬托极度怀孕的身形而设计，即使只是假装怀孕。其材质紧紧贴合${his}塞满植入物的大肚子，同时留出一个菱形窗口，展示${his}凸出的肚脐及其周围大片肌肤。`);
						} else {
							r.push(`${slave.slaveName}性感的晚礼服专为衬托极度膨大的孕腹而设计。面料紧紧贴合${his}巨大的孕肚，同时留出菱形镂空，展露${his}外凸的肚脐及周围大片肌肤。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服是专为衬托巨大孕腹而设计的，哪怕她们只是假装怀孕。其材质紧紧贴合${his}装满植入物的巨大肚子，同时留出一个菱形窗口，展示${his}凸出的肚脐和周围肌肤。`);
						} else {
							r.push(`${slave.slaveName}的性感晚礼服专为衬托极度怀孕的身形而设计。面料紧紧包裹${his}巨大的孕肚，同时留出菱形开口，展示${his}凸出的肚脐及周围皮肤。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服专为衬托大腹便便者而设计，即使她们只是假装怀孕。其面料紧紧包裹${his}装满植入物的巨大肚子，同时留出一个菱形窗口来展示${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的性感晚礼服专为衬托大腹便便到惊人程度的体态而设计。它的面料紧紧包裹${his}巨大的孕肚，同时开出一个菱形窗口来展示${his}凸出的肚脐。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}性感的晚礼服被${his}极其肥胖的肚子撑得紧绷。每一道折痕、褶皱、赘肉和动作都在衣料下清晰可见。缝线紧绷着，试图挡住推挤它们的肉潮。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}性感的晚礼服被${his}巨大的孕肚撑得紧绷。${His}凸出的肚脐明显顶在礼服正面。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服被${his}因植入物而鼓胀的巨肚绷紧。${His}外凸的肚脐明显顶出了裙面。`);
						} else {
							r.push(`${slave.slaveName}性感的晚礼服被${his}巨大的孕肚撑得紧绷。${His}凸出的肚脐明显顶在礼服正面。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}性感的晚礼服被${his}硕大的孕肚撑满。${His}凸出的肚脐明显顶在礼服正面。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的性感晚礼服因${his}极度肿胀的肚子而淫靡地鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服被${his}因植入物而鼓胀的大肚子撑满。${His}外凸的肚脐明显顶出了裙面。`);
						} else {
							r.push(`${slave.slaveName}性感的晚礼服被${his}硕大的孕肚撑满。${His}凸出的肚脐明显顶在礼服正面。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的性感晚礼服被${his}硕大肥胖的肚子撑满。每一道褶皱、每一层赘肉和每一次晃动都清晰可见。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的性感晚礼服被${his}肥大的腹部填满。每一道褶皱、折叠和赘肉都清晰可见。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的性感晚礼服被${his}的孕肚填满。${His}凸出的肚脐明显地从${his}裙子前方顶出。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的性感晚礼服被${his}装满${slave.inflationType}、晃荡着的肚子顶得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服被${his}塞满植入物的肚子撑满。${His}凸出的肚脐明显顶穿了${his}礼服的前襟。`);
						} else {
							r.push(`${slave.slaveName}的性感晚礼服被${his}的孕肚填满。${His}凸出的肚脐明显地从${his}裙子前方顶出。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的性感晚礼服被${his}肥胖的肚子撑满。每一道褶皱、折痕和肉卷都在衣料下清晰可见。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的性感晚礼服被${his}微微隆起的孕肚撑满了。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的性感晚礼服因${his}被${slave.inflationType}撑胀的肚子而鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的性感晚礼服被${his}因植入物而圆隆的肚子撑满了。`);
						} else {
							r.push(`${slave.slaveName}的性感晚礼服被${his}渐渐变大的肚子撑满。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的性感晚礼服被${his}圆润的肚子撑满。每一道褶皱、折痕和肉卷都在衣料下清晰可见。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName} 性感的晚礼服因${his}下腹的隆起而微微鼓起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的性感晚礼服紧裹着${his}线条分明的腹肌，清晰展现下面的六块腹肌。`);
					}
					break;
				case "a ball gown":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服已被重新裁剪，以适应${his}巨大、塞满${slave.inflationType}的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服已围绕${his}庞大而塞满植入物的肚子重新改裁，既贴合${his}惊人的尺寸，又确保所有目光都锁定在它上面。`);
						} else {
							r.push(`${slave.slaveName}那件华丽的丝质舞会礼服已依照${his}巍然的孕肚重新剪裁，既容纳${his}的庞大，也充分表明${he}体内究竟充盈着多少生命。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过重新剪裁，露出${his}塞满植入物的庞然巨腹，同时让它得到应有的瞩目。`);
						} else {
							r.push(`${slave.slaveName}那件华丽的丝质舞会礼服经过改裁，露出${his}硕大的孕肚，同时把注意力从${he}被撑得多么过分上引开。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服经过重新剪裁，露出${his}塞满植入物的巨大腹部，同时仍保持其美丽。`);
						} else {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过重新裁剪，露出${his}巨大的孕肚，同时仍保持着它的美感。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过剪裁，本可容纳隆起的腹部，但${his}巨大的植入物填充腹部将其撑到了极限。礼服紧绷着，紧紧包裹住从${his}身前延伸出的庞大躯体。`);
						} else {
							r.push(`${slave.slaveName}的华丽丝绸舞裙是为极度怀孕的${girl}量身定制的，但${his}巨大的怀孕使它达到了极限。它紧贴着${his}明显的孕肚，清晰地展示出${him}内部每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过剪裁，不仅能包裹${his}巨大的、装满植入物的肚子，还能让人注意到它那惊人的尺寸。`);
						} else {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过特别剪裁，不仅能包裹${his}巨大的孕肚，还能凸显其大小、形状和细微动静。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那件华丽的丝质舞会礼服经过剪裁，不仅包裹住${his}塞满植入物的巨大肚子，还凸显其尺寸与形状。`);
						} else {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过剪裁，不仅能包裹${his}巨大的孕肚，还能凸显其大小与形状。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}华丽的丝绸舞会礼服虽然经过裁剪，却仍紧绷着包裹${his}极其肥胖的肚子，但依然吸引人们注意它以及所有细微的曲线和动态。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服经过剪裁，不仅能贴合${his}巨大的孕肚，还能吸引人们将注意力投向它。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过剪裁，不仅能贴合${his}塞满植入物的巨大肚子，还能吸引视线。`);
						} else {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服经过剪裁，不仅能贴合${his}巨大的孕肚，还能吸引人们将注意力投向它。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服经过剪裁，不仅能贴合${his}大大的孕肚，还能吸引人们将注意力投向它。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服经过剪裁，不仅能贴合${his}极度肿胀的肚子，还能吸引人们将注意力投向它。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过剪裁，不仅能贴合${his}塞满植入物的大肚子，还能吸引视线。`);
						} else {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服经过剪裁，不仅能贴合${his}大大的孕肚，还能吸引人们将注意力投向它。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过裁剪，不仅能容纳${his}极其肥胖的肚子，还能吸引人们注意它以及所有细微的曲线和动态。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过特别剪裁，不仅能贴合${his}肥大的肚子，还能凸显肚子及其所有细微曲线。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过裁剪，不仅合${his}的孕肚，还刻意凸显它。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过剪裁，不仅贴合${his}被${slave.inflationType}灌满、晃晃悠悠的肚子，还刻意吸引人们的目光。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服经过剪裁，不仅能贴合${his}塞满植入物的肚子，还能吸引人们将注意力投向它。`);
						} else {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过裁剪，不仅合${his}的孕肚，还刻意凸显它。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过裁剪，不仅合${his}的肥肚子，还刻意凸显它。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服剪裁得引人注目于${his}的小孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}华丽的丝绸舞会礼服经过剪裁，旨在引人注意${his}${slave.inflationType}鼓胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服剪裁得将目光引向${his}圆润的腰腹。`);
						} else {
							r.push(`${slave.slaveName}华美的丝绸舞会礼服剪裁得将目光引向${his}日渐隆起的孕肚。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}华美的丝绸舞会礼服剪裁得将目光引向${his}微胖的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}华丽的丝绸舞会礼服剪裁得恰好包裹住${his}肚脐下方微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}华美的丝绸舞会礼服剪裁得将目光引向${his}线条分明的腹肌。`);
					}
					break;
				case "slutty jewelry":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的手镯由一条长金链连到${his}凸出肚脐上的环。随着${his}晃动着${slave.inflationType}胀大的肚子，金链移动时叮当作响。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的手镯通过十几条长长的金链连接到${his}凸出肚脐上的环。链条随着${his}的动作移动时发出金属般的叮当声。`);
						} else {
							r.push(`${slave.slaveName} 的手镯由十几条长金链连接到 ${his} 凸出的肚脐上的一只环。当 ${his} 的多胞胎中最外侧的成员在 ${his} 子宫的狭窄空间里活动时，金链发出金属般的叮当声。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的手镯通过十几条长长的金链连接到${his}凸出肚脐上的环。链条随着${his}的动作移动时发出金属般的叮当声。`);
						} else {
							r.push(`${slave.slaveName}的手镯由十几条长金链连到${his}凸出肚脐上的环。${his}腹中蠕动的一群胎儿不断牵动金链，发出金属的叮当声。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的手镯用几条长长的金链连接到${his} 凸出的肚脐上的环。链条随着${his} 的动作移动时发出金属般的叮当声。`);
						} else {
							r.push(`${slave.slaveName}的手镯由几条长金链连到套在${his}凸出肚脐上的环。当${his}蠕动的婴儿带动链条时，链条发出金属般的叮当声。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 的手镯用一条长长的金链连接到${his} 凸出的肚脐上的环。链条随着${his} 的动作移动时发出金属般的叮当声。`);
						} else {
							r.push(`${slave.slaveName} 的手镯用一条长长的金链连接到${his} 凸出的肚脐上的环。链条随着${his} 的动作移动时发出金属般的叮当声。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的手镯中有几条细长链子，垂挂在${his}因植入物而巨大的肚子上。`);
						} else {
							r.push(`${slave.slaveName}的臂镯中有数条细长链子，垂挂在${his}硕大的孕肚上。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName} 的手镯包括多条细长的链子，穿过${his} 深深的脂肪褶皱连接到${his} 的肚脐。它们勉强避免被${his} 极其肥胖的肚子吞没。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的臂镯中有数条细长链子，垂挂在${his}巨大的孕肚上。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的手镯中有几条细长链子，垂挂在${his}因植入物而硕大的肚子上。`);
						} else {
							r.push(`${slave.slaveName}的臂镯中有数条细长链子，垂挂在${his}巨大的孕肚上。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的手镯上系着一条细长的链子，垂在${his}凸出的肚脐上方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的手镯中有一条细长的链子，经常随着${his}那塞满${slave.inflationType}、晃动的肚子一起弹跳。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的手镯上系着一条细长的链子，垂在${his}凸出的肚脐上方。`);
						} else {
							r.push(`${slave.slaveName}的臂镯中有一条细长链子，搭在${his}胀得巨大的孕肚上。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的手镯上连着多条细长链条，穿过${his}深陷的脂肪褶皱，一直垂到${his}肚脐。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的手镯上带有细长的链子，穿过${his}的脂肪褶皱。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的手镯上系着一条细长的链子，垂在${his}凸出的肚脐上方。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的手镯中有一条细长的链子，经常随着${his}那塞满${slave.inflationType}、晃动的肚子一起弹跳。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的手镯上系着一条细长的链子，垂在${his}凸出的肚脐上方。`);
						} else {
							r.push(`${slave.slaveName}的手镯上系着一条细长的链子，垂在${his}凸出的肚脐上方。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的手镯上带有细长的链子，沿着${his}的脂肪褶皱延伸。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的臂镯中有一条细长链子，横搭在${his}微微隆起的小孕肚上。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的手镯中有一条细长链子，横搭在${his}因${slave.inflationType}而肿胀的肚子上。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的手镯中有一条细长的链子，横搭在${his}因植入物而圆鼓的腹部上。`);
						} else {
							r.push(`${slave.slaveName}的手镯上系着一条细长的链子，横搭在${his}渐渐隆起的肚子上。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的手镯中有一条细长的链子，横搭在${his}圆胖的肚子上，正好位于${his}形成的赘肉褶皱上方。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的手镯上连着一条细长的链子，搭在${his}下腹微微隆起处。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的手镯中有三条细长的链子，分别横跨${his}的各组腹肌。`);
					}
					break;
				case "a leotard":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣前面已经撑裂，展示出${his}塞满${slave.inflationType}的庞然巨腹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}特制的连体衣被拉伸到极限，试图容纳${his}那充满巨型植入物的腹部，紧紧贴合着能覆盖的部分，突出地展示了${his}鼓起的肚脐。${his}怀孕的腹部两侧完全暴露在这件被压垮的服装之下，${his}鼓胀的中部巨大体积似乎随时会将薄薄的氨纶从${his}裆部撕裂开来。`);
						} else {
							r.push(`${slave.slaveName}特制的连体衣被拉伸到极限，试图容纳${his}那充满巨型植入物的怀孕腹部。面料紧紧贴合着能覆盖的部分，突出地展示了${his}鼓起的肚脐、孩子填满${his}子宫的明显隆起，以及每一次他们的抽动。${his}怀孕的腹部两侧完全暴露在这件被压垮的服装之下，${his}被填满的中部巨大体积似乎随时会将氨纶从${his}裆部撕裂开来，若不是它自己已经隐藏了它本身。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}特制的连体衣几乎无法容纳${his}那充满巨型植入物的腹部，清晰地展示了${his}鼓起的肚脐。面料紧紧贴合着${his}怀孕腹部的中心，而${his}两侧则完全暴露在外。`);
						} else {
							r.push(`${slave.slaveName}特制的连体衣几乎无法包裹住${his}巨大隆起的怀孕腹部，将内部每一次踢动和扭动都清晰地展现出来。面料紧紧贴合着${his}突出的肚脐和${his}尚未出生的婴儿隆起，但只覆盖了${his}怀孕部位的中心，而${his}较为凸起的两侧则完全暴露在外。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}特别剪裁的紧身连衣裤凸显出${his}被植入物填满的巨大腹部的弧度。面料紧紧贴着${his}凸出的肚脐，两侧则露出大片肌肤。`);
						} else {
							r.push(`${slave.slaveName}特别定制的紧身连衣裤凸显了${his}巨大孕腹的弧线，同时展现出腹中的每一次踢动与活动。面料紧贴${his}外凸的肚脐和许多顶在${his}皮肤上的淡淡轮廓，两侧则露出大片肌肤。`);
						}
					} else if (slave.bellyPreg >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}特别剪裁的紧身连衣裤凸显出${his}被植入物填满的庞大腹部的弧度。面料紧紧贴着${his}凸出的肚脐，两侧则露出大片肌肤。`);
						} else {
							r.push(`${slave.slaveName}特别剪裁的紧身衣凸显出${his}庞大孕肚的弧度，同时展现出里面每一次踢动和活动。面料紧紧贴在${his}凸出的肚脐上，两侧露出大量皮肤。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}特别定制的紧身连体衣凸显了${his}塞满植入物的巨大腹部的弧度。面料紧紧贴住${his}凸出的肚脐，如今两侧只露出一点皮肤。`);
						} else {
							r.push(`${slave.slaveName}特别剪裁的紧身衣凸显出${his}巨大孕肚的弧度，展现出里面每一次踢动和活动。面料紧紧贴在${his}凸出的肚脐上，而两侧现在只露出一点皮肤。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣被拉伸到极限，努力包裹住${his}巨大的植入物填充的腹部，紧紧贴合着它所能覆盖的部分，并突出地展示出${his}突出的肚脐。${his}怀孕部位的两侧完全暴露在这件被压垮的衣物之下，而${his}隆起的中部巨大尺寸甚至威胁着要将这件薄薄的氨纶从${his}裆部撕裂开来。`);
						} else {
							r.push(`${slave.slaveName}的连体衣被拉伸到极限，努力包裹住${his}巨大的怀孕腹部。面料紧紧贴合着它所能覆盖的部分，突出地展示出${his}突出的肚脐和其下每一次踢动和扭动。${his}怀孕部位的两侧完全暴露在这件被压垮的衣物之下，而${his}隆起的中部巨大尺寸甚至威胁着要将这件薄薄的氨纶从${his}裆部撕裂开来。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣几乎无法包裹住${his}巨大充满植入物的腹部，清楚地展示了${his}突出的肚脐。材质紧紧贴合在${his}怀孕的腹部中央，使${his}两侧完全暴露出来。`);
						} else {
							r.push(`${slave.slaveName}的紧身连体衣几乎无法包裹住${his}巨大怀孕的腹部，展示了其中每一次踢动和扭动。材质紧紧贴合在${his}突出的肚脐上，但只覆盖了${his}怀孕腹部的中央，使${his}两侧完全暴露出来。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName} 的紧身连衣裤展现出 ${his} 巨大肥胖腹部里的每一次扭动和颤动。布料紧紧贴在 ${his} 柔软的肉团上，在它实际能遮住的那一小部分上形成一道深沟，而其余部分则自由地从两侧溢出来。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣勾勒出${his}巨大孕肚的曲线。布料紧紧贴在${his}外凸的肚脐上，两侧露出大片肌肤。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣凸显出${his}塞满植入物的巨大肚子的弧线。面料紧贴${his}凸出的肚脐，两侧露出大片肌肤。`);
						} else {
							r.push(`${slave.slaveName}紧身连体衣凸显出${his}巨大孕肚的曲线，同时展现出腹中每一次踢动和活动。布料紧紧贴在${his}凸出的肚脐上，侧面露出大片皮肤。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣勾勒出${his}大孕肚的曲线。布料紧紧贴在${his}外凸的肚脐上，两侧露出大片肌肤。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣不舒服地顶住${his}极度肿胀的肚子，把很大一部分肚子从衣服两侧挤了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣凸显出${his}塞满植入物的大肚子的弧线。面料紧贴${his}凸出的肚脐，两侧露出大片肌肤。`);
						} else {
							r.push(`${slave.slaveName}紧身连体衣凸显出${his}大孕肚的曲线，同时展现出腹中每一次踢动和活动。布料紧紧贴在${his}凸出的肚脐上，侧面露出大片皮肤。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的紧身连体衣紧紧贴在${his}极其肥胖的肚子上，清晰地展现出它所包裹的那一小部分肉体的每一道褶皱、每一层赘肉和每一个动作。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的紧身连体衣紧紧贴在${his}肥大的肚子上，清楚地勾勒出每一道褶皱和赘肉，它们从两侧溢了出来。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣展示出${his}孕肚的弧线。面料紧贴${his}凸出的肚脐，同时从逐渐变宽的缝隙中露出些许肌肤。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣紧贴${his}那晃动的、塞满${slave.inflationType}的肚子，迫使它比原本稍微扁平一些。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连衣裤展示出${his}被植入物填满的腹部的弧度。面料紧紧贴着${his}凸出的肚脐，同时在逐渐撑开的缝隙间露出一丝肌肤。`);
						} else {
							r.push(`${slave.slaveName}紧身连体衣展现出${his}孕肚的曲线，显出腹中每一次踢动和活动。布料紧紧贴在${his}凸出的肚脐上，同时从逐渐变宽的缝隙中露出一丝肌肤。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的紧身连体衣紧紧贴着${his}肥胖的肚子，清楚地显现出从两侧溢出的每一道褶皱和肉卷。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的紧身连衣裤因${his}的小孕肚而鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连衣裤被${his}被${slave.inflationType}胀大的肚子撑得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连衣裤因${his}的植入物撑圆的肚子而鼓起。`);
						} else {
							r.push(`${slave.slaveName}的紧身舞衣因${his}渐大的肚子而鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的紧身连体舞衣紧贴${his}圆胖的肚子，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的紧身连体舞衣紧贴着${his}的肚子，清楚显出${his}肚脐下方微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的紧身连体舞衣紧裹${his}线条分明的腹肌，清晰展现它们每一个有力的动作。`);
					}
					break;
				case "a cybersuit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣不知怎么勉强裹住${his}巨大而塞满${slave.inflationType}的肚子，在${his}被撑平的肚脐上绷得紧紧的。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣不知怎么勉强套在${his}那庞大且塞满植入物的肚子上，被${his}因压力而压平的肚脐撑得紧绷。`);
						} else {
							r.push(`${slave.slaveName}的紧身连体衣不知怎么竟勉强套过了${his}庞大的孕肚，在${his}被压力压扁的肚脐上绷得紧紧的，却因填满${him}的许多扭动胎儿而鼓起。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣绷在${his}巨大的充满植入物的肚子上，把目光直接引向其光滑表面上那个小凸起——${his}被撑平的肚脐。`);
						} else {
							r.push(`${slave.slaveName}紧身连体衣紧绷在${his}无比巨大的孕肚上，把目光引向${his}逐渐变平的肚脐，以及充满${him}体内的蠕动隆起。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}紧身连体衣紧绷在${his}巨大的塞满植入物的肚子上，把目光直接引向光滑表面那处逐渐平复的凸起——${his}的肚脐。`);
						} else {
							r.push(`${slave.slaveName}紧身连体衣紧绷在${his}巨大的孕肚上，把目光引向${his}突出的肚脐，以及${him}体内蠕动着的生命轮廓。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}紧身连体衣紧绷在${his}庞大的塞满植入物的肚子上，把目光直接引向其光滑表面上唯一的凸起——${his}的肚脐。`);
						} else {
							r.push(`${slave.slaveName}紧身连体衣紧绷在${his}庞大的孕肚上，把目光直接引向其光滑表面出现的每一处隆起。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣包裹着${his}塞满植入物的巨大肚腹，把视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身连体衣紧绷在${his}巨大的孕肚上，将视线吸引到${his}凸出的肚脐，清晰地显现出${his}鼓胀腹部里的每一次踢动和扭动。`);
						}
					} else if (slave.belly >= 60000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣包裹着${his}塞满植入物的硕大肚腹，把视线直接引向${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}紧身的连体衣绷在${his}巨大的孕肚上，将视线吸引到${his}凸出的肚脐上，并清楚地显现出${his}鼓胀腹中的每一次踢动和蠕动。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的紧身连体衣展现出${his}硕大肥胖的肚子里每一次扭动和震颤。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣凸显出${his}巨大孕肚的弧度。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣紧贴着${his}塞满植入物的巨大肚子，醒目地凸显出${his}外凸的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身连体衣贴合在${his}巨大的怀孕腹部上，展示了${his}突出的肚脐以及${his}胎儿${slave.pregType > 1 ? "ies make" : "y makes"}的任何动作。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣凸显出${his}大孕肚的弧度。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣紧贴着${his}极度鼓胀的肚子，展现出${his}臃肿的身形和${his}满是食物的胃部的每一次晃动。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身连体衣紧贴着${his}塞满植入物的硕大肚子，醒目地凸显出${his}外凸的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身连体衣展现出${his}大孕肚里每一次踢动和活动。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的紧身连体衣紧紧贴着${his}极度肥硕的肚子，清晰地展现出这团肉里的每一道褶皱、肉卷和晃动。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的紧身连体衣紧紧贴在${his}肥大的肚子上，清楚显出每一道褶皱和肉层。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣勾勒出${his}孕肚的弧度。布料紧紧贴在${his}凸出的肚脐上。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴着${his}摇晃的${slave.inflationType}充满的肚子，展现出${his}的膨胀以及${his}内容物每一次的运动。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣紧紧贴住${his}塞满植入物的肚子，醒目地展现出${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身连体衣展现出${his}孕肚内的每一丝动静。布料紧紧贴在${his}逐渐变平的肚脐上。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的紧身连体衣紧紧裹住${his}肥硕的肚子，清楚显出每一道褶皱和层层赘肉。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣凸显出${his}小巧的肚子。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣紧贴${his}因${slave.inflationType}而鼓胀的肚子，显出${his}浮肿的身躯。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣紧贴着${his}因植入物而隆起的腹部，展现出${his}肿胀的身体。`);
						} else {
							r.push(`${slave.slaveName}的紧身连体衣凸显出${his}渐大的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的紧身连体衣紧贴${his}圆胖的肚子，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的紧身连体衣紧贴着${his}的肚子，清楚显出${his}肚脐下方微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的紧身衣紧贴着${his}撕裂般的腹肌，清晰展现出${his}六块腹肌。`);
					}
					break;
				case "a tight Imperial bodysuit":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣在${his}那深不可测、极度膨胀、充满${slave.inflationType}的肚子上淫靡地撑开，在紧身衣下不堪入目地鼓胀成一团巨大而骇人的被拉伸的肉块。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣在${his}那深不可测、极度膨胀、充满植入物的肚子上淫靡地撑开，在紧身衣下不堪入目地鼓胀成一团巨大而极度膨胀的被拉伸的肉块。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣在${his}难以想象、极度膨胀的孕肚上淫靡地撑开，在贴身的衣物下鼓胀成一团巨大、隆起、被拉伸的肉体。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣不知怎么勉强拉伸包住${his}巨大如整块、塞满${slave.inflationType}的肚子，平滑地绷过${his}被压力压平的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣不知怎么竟勉强绷在${his}那巨大如山、被植入物撑满的肚子上，并在${his}被压平的肚脐上拉得平滑。`);
						} else {
							r.push(`${slave.slaveName} 的紧身衣不知怎么勉强拉伸覆盖住${his} 巨大的孕肚，平滑地绷在${his} 被压平的肚脐上，也随着${his} 许多蠕动孩子的动作起伏。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧裹住衣下${his}被${slave.inflationType}灌满的庞大肚子，透过紧绷的面料显露出${his}凸出的肚脐。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴在${his}巨大无比、塞满植入物的肚子上，透过贴身面料显出${his}凸出的肚脐。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧紧贴合${his}高高隆起的巨大孕腹，显露出${his}凸出的肚脐，以及${his}蠕动的胎儿带来的所有动静。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧包裹着${his}极为沉重的孕腹。透过紧贴的面料，清晰显露出${his}被${slave.inflationType}灌满的巨型肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴在${his}硕大的孕肚上。透过这层贴身面料，可以清楚看到${his}塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧紧包裹着${his}极为沉重的孕腹。透过贴身面料，${his}无比巨大的孕肚清晰可见。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴合着${his}巨大隆起的孕腹。透过紧绷的面料，清晰显露出${his}被${slave.inflationType}灌满的庞大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴在${his}极度怀孕的肚子上。透过贴身面料清晰显示出${his}塞满植入物的庞大肚子。`);
						} else {
							r.push(`${slave.slaveName}的连体衣紧紧贴在${his}硕大的孕肚上，显露出${his}凸出的肚脐以及${his}宝宝们的任何动静。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴合着${his}巨大隆起的孕腹。透过紧绷的面料，清晰勾勒出${his}被${slave.inflationType}灌满的硕大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴在${his}极度怀孕的肚子上。透过贴身面料清晰显示出${his}塞满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣紧紧包裹着${his}高高隆起的孕腹。透过贴身面料，${his}无比巨大的孕肚清晰可见。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣紧紧贴在${his}怀孕的肚子上。透过贴身面料清晰显示出${his}塞满${slave.inflationType}的巨大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣紧紧包裹着${his}隆起的孕腹。透过贴身的面料，${his}塞满植入物的巨大腹部清晰可见。`);
						} else {
							r.push(`${slave.slaveName}的连体衣紧紧贴在${his}隆起的孕腹上。透过紧身材质清楚展现出${his}巨大的孕肚。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的连体衣紧紧贴在${his}肥硕无比的肚子上，展现出其中的每一道褶皱、赘肉和晃动。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的紧身衣透过贴身面料清晰地展现出${his}巨大的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体衣透过紧身材质清晰展现出${his}塞满${slave.inflationType}的硕大肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣透过贴身面料清晰展现出${his}装满植入物的巨大肚子。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣透过贴身面料清晰地展现出${his}巨大的孕肚。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的连体衣清晰展现出${his}的大孕肚，使它看起来比实际短得多。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体衣勉强绷在${his}极度肿胀的肚子上，使它看起来比实际短得多。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体衣勉强贴在${his}塞满植入物的巨大肚子上，使连体衣显得比实际短得多。`);
						} else {
							r.push(`${slave.slaveName}的连体衣清晰展现出${his}的大孕肚，使它看起来比实际短得多。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的连体衣勉强贴在${his}极其肥大的肚子上，透过紧身布料清楚地显出${his}所有的褶皱和赘肉层。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}的连体衣清楚展现出${his}肥胖的大肚子，透过紧身材质清楚显出${his}所有褶皱和肉层。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName} 的紧身衣清晰展现出${his}孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体衣透过紧身材质清晰展现出${his}塞满${slave.inflationType}、晃动不休的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣透过贴身面料清晰地展现出${his}装满植入物的肚子。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣透过贴身布料清晰显出${his}怀孕的肚子。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的连体衣清晰展现出${his}肥胖的肚子，紧身面料让每一道褶皱和赘肉都一览无余。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的紧身衣透过贴身面料清晰地展现出${his}微微隆起的孕肚。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身衣清楚地显现出${his}因${slave.inflationType}而肿胀的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣透过贴身面料清晰地展现出${his}被植入物撑圆的肚子。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣透过贴身布料清晰显出${his}逐渐隆起的肚子。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的紧身衣在贴身布料下清晰显出${his}微胖的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的连体衣紧贴肌肤，勉强清楚地勾勒出${his}肚子的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的紧身衣清晰展现出${his}强健核心的每一道线条，透过贴身面料显出轮廓优美的六块腹肌。`);
					}
					break;
				case "a chattel habit":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条上有一个菱形开口，好让${his}的肚脐露出来，希望能防止布料滑向${his}那装满植入物、巨大无比的肚子一侧。然而，由于${his}的肚脐已经开始被拉平，反而是张力起到了这个作用。`);
						} else {
							r.push(`沿着${his}前方的布条上有一个菱形的孔，${his}的肚脐可以从中探出，以防止布料滑向${his}那隆起的怀孕腹部的一侧。然而，由于${his}的肚脐已经开始变平，紧张的绷带和${his}尚未出生的众多胎儿的隆起部分现在负责完成这项工作。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条上有一个菱形开口，供${his}肚脐探出，防止布料滑向${his}塞满植入物的无比巨大腹部一侧，不过布料本身的张力已经足够管用了。`);
						} else {
							r.push(`垂在${his}身前的那条布带上有一个菱形开口，让${his}的肚脐从中穿出，从而防止布料滑向${his}庞大无比的孕肚的一侧；不过这可挡不住${his}的子嗣们去尝试。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条上有一个菱形开口，正好让${his}的肚脐探出，以免布料滑向${his}那塞满植入物的巨腹一侧，不过布料本身已经绷得紧紧的，几乎要裂开，紧紧勒住那膨胀的腹部，仿佛要将那柔软而饱满的肉块撕开一般。`);
						} else {
							r.push(`垂在${his}身前的那条布带上有一个菱形开口，让${his}的肚脐从中穿出，从而防止布料滑向${his}巨型孕肚的一侧；不过这可挡不住${his}的子嗣们去尝试。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条上有一个菱形开口，正好让${his}那突出的肚脐探出，防止布料滑向${his}那塞满植入物的庞大腹部一侧，不过布料本身的张力已经足够紧紧勒住那鼓胀的腹部，甚至让皮肤在紧绷中渗出一层薄汗，每一寸肌肉都因压迫而微微颤抖。`);
						} else {
							r.push(`垂在${his}身前的那条布带上有一个菱形开口，让${his}的肚脐从中穿出，从而防止布料滑向${his}硕大孕肚的一侧；不过这可挡不住${his}的孩子们去尝试。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条上有一个菱形孔洞，让${his}的肚脐穿出来，防止布料滑到${his}塞满植入物的巨大肚子一侧。`);
						} else {
							r.push(`垂在${his}身前的那条布带上有一个菱形开口，让${his}的肚脐从中穿出，从而防止布料滑向${his}巨大孕肚的一侧；不过这可挡不住${his}的孩子们去尝试。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条上有一个菱形孔洞，让${his}的肚脐穿出来，防止布料滑到${his}塞满植入物的庞大肚子一侧。`);
						} else {
							r.push(`垂在${his}身前的那条布上有一个菱形开口，让${his}的肚脐露出来，从而防止布料滑到${his}巨大孕肚的一侧。`);
						}
					} else if (slave.weight > 190) {
						r.push(`从 ${his} 前方垂下的布条已经深深陷入 ${his} 巨大肥胖的腹部，以至于完全被吞没了。唯一能表明它存在的，是周围溢出脂肪形成的深沟。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`垂在${his}身前的那条布上有一个菱形开口，让${his}的肚脐露出来，从而防止布料滑到${his}巨大孕肚的一侧。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条上有一个菱形孔洞，让${his}的肚脐穿出来，防止布料滑到${his}塞满植入物的庞大肚子一侧。`);
						} else {
							r.push(`垂在${his}身前的那条布上有一个菱形开口，让${his}的肚脐露出来，从而防止布料滑到${his}巨大孕肚的一侧。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`垂在${his}身前的布条被${his}隆起的大孕肚分到一侧。`);
						} else if (isBellyFluidLargest) {
							r.push(`垂在${his}身前的布条被${his}极度肿胀的肚子分到一侧。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`从${his}身前垂下的布条被${his}那装满植入物的大肚子分开到一边。`);
						} else {
							r.push(`垂在${his}身前的布条被${his}隆起的大孕肚分到一侧。`);
						}
					} else if (slave.weight > 160) {
						r.push(`从${his}身前垂下的布条深深陷入${his}极其肥胖的肚子。`);
					} else if (slave.weight > 130) {
						r.push(`从${his}身前垂下的布条常被${his}那肥大的肚子挤到一边。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`垂在${his}身前的布条常被${his}怀孕的肚子挤到一边。`);
						} else if (isBellyFluidLargest) {
							r.push(`顺着${his}身前垂下的那条布常被${his}那塞满${slave.inflationType}的晃动的肚子挤到一边。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`从${his}身前垂下的布条常被${his}那装满植入物的肚子挤到一边。`);
						} else {
							r.push(`垂在${his}身前的布条常被${his}怀孕的肚子挤到一边。`);
						}
					} else if (slave.weight > 95) {
						r.push(`沿着${his}身前垂下的布条轻轻陷进${his}肥胖的肚子里。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`沿着${his}身前垂下的布条被${his}微微隆起的孕肚顶了出来。`);
							r.push(`${slave.slaveName}的迷你裙紧紧贴在${his}微微隆起的孕肚上。`);
						} else if (isBellyFluidLargest) {
							r.push(`垂在 ${his} 身前的布条被 ${his} 因 ${slave.inflationType} 而肿胀的腹部顶出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`沿着${his}身前垂下的布条被${his}因植入物而隆起的腹部顶了出来。`);
						} else {
							r.push(`从${his}身前垂下的布条被${his}日渐隆起的肚子顶起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`从${his}身前垂下的布条被${his}圆胖的肚子顶起。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`垂在 ${his} 身前的布条端庄地覆在 ${his} 肚脐下方微微隆起处。`);
					} else if (slave.muscles > 30) {
						r.push(`沿着${his}身前垂下的布条，醒目地展示着${his}棱角分明的腹肌。`);
					}
					break;
				case "a bunny outfit": // WIP belly overhaul point
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体内衣在试图包裹${his}那庞大且塞满${slave.inflationType}的肚子时撑破了，肚子从破洞里垂了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体内衣专为容纳肿胀得离谱的${girl}而设计，前襟留有一道开口，让${his}被植入物填满的整块巨腹向外鼓出。`);
						} else {
							r.push(`${slave.slaveName}的连体内衣专为容纳${girl}如此大得离谱的孕肚而设计，前襟留有一道开口，让${his}整块巨大的孕腹不受控制地鼓出来。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体睡衣经过特别设计，以容纳如此肿胀得离谱的${girl}，并在前方留有开口，让${his}塞满植入物的巨大肚子从中鼓出。`);
						} else {
							r.push(`${slave.slaveName}的连体睡衣经过特别设计，以容纳如此孕态夸张的${girl}，并在前方留有开口，让${his}巨大的孕肚从中溢出。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体睡衣经过特别设计，以容纳如此极度肿胀的${girl}，并在前方留有开口，让${his}塞满植入物的庞大肚子从中鼓出。`);
						} else {
							r.push(`${slave.slaveName}的泰迪式连体内衣专为容纳${girl}如此庞大孕态的躯体而设计，前方留有开口，供${his}巨大的孕肚从中鼓出。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体睡衣经过特别设计，以容纳如此肿胀不堪的${girl}，并在前方留有开口，让${his}塞满植入物的巨大肚子从中鼓出。`);
						} else {
							r.push(`${slave.slaveName}的泰迪式连体内衣专为容纳${girl}如此巨大孕态的躯体而设计，前方留有开口，供${his}硕大的孕肚从中鼓出。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体内衣专门在前方留出开口，好让${his}因植入物而鼓胀的巨肚从里面鼓出来。`);
						} else {
							r.push(`${slave.slaveName}的连体睡衣在前方特意设计了一个开口，让${his}巨大的孕肚从中鼓出来。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体内衣经过精心裁制，以包裹${his}那塞满植入物的巨大肚子，却只是更加凸显${he}变得有多大。`);
						} else {
							r.push(`${slave.slaveName}的连体内衣经过精心裁制，以包裹${his}那巨大的孕肚，却只是更加凸显${he}有多么巨大且饱满。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的定制连体内衣被${his}巨大的肥肚撑到了极限。${His}的赘肉从边缘凸出，而剩余的遮盖部分只是让人注意到${his}的褶皱、赘肉和各种晃动。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的连体内衣被${his}巨大的孕肚撑到了极限。${His}凸出的肚脐明显顶穿了紧绷的布料。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体内衣被${his}巨大且塞满植入物的肚子撑到了极限。${His}凸出的肚脐明显顶穿了紧绷的布料。`);
						} else {
							r.push(`${slave.slaveName}的连体内衣被${his}巨大的孕肚撑到了极限。${His}凸出的肚脐明显顶穿了紧绷的布料。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的泰迪睡衣被${his}隆起的大孕肚撑满。${His}凸出的肚脐明显顶穿了布料。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体内衣被${his}极度胀大的肚子撑满，被迫明显鼓出。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体睡衣被${his}塞满植入物的肥大肚腹撑得鼓鼓的。${His}凸出的肚脐明显顶穿了布料。`);
						} else {
							r.push(`${slave.slaveName}的泰迪睡衣被${his}隆起的大孕肚撑满。${His}凸出的肚脐明显顶穿了布料。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}定制的连体衣被${his}极其肥胖的肚子撑得紧绷。它勉强包裹住那团肉，同时引人注意到${his}的褶皱、赘肉和细微的动作。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}最近开始穿一件能容纳${his}大胖肚子的连体内衣。它完全包住那团赘肉，同时凸显${his}的褶皱和层层肉卷。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的连体内衣被${his}的孕肚撑满。${His}凸出的肚脐醒目地从布料中顶出。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的连体内衣紧紧勒在${his}那晃动的、塞满${slave.inflationType}的肚子上，十分不适，迫使布料围绕着晃荡的隆起拉伸。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体内衣被${his}装满植入物的肚子撑满。${His}外凸的肚脐醒目地从布料中顶出。`);
						} else {
							r.push(`${slave.slaveName}的连体内衣被${his}的孕肚撑满。${His}凸出的肚脐醒目地从布料中顶出。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的连体衣被${his}肥胖的肚子撑开。${His}的赘肉从边缘凸出，完全遮不住${his}的褶皱和赘肉。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的连体内衣被${his}微微隆起的孕肚撑得鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的泰迪睡衣被${his}的因${slave.inflationType}而鼓胀的肚子撑得鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的连体睡衣因${his}被植入物撑圆的肚子而鼓起。`);
						} else {
							r.push(`${slave.slaveName}的连体内衣被${his}日渐隆起的肚子撑得鼓起。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的泰迪装被${his}圆润的肚子撑得紧绷，丝毫无法遮掩${his}层层赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的连体内衣在${his}下腹处鼓起，让${him}看起来有点腹胀。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的连体内衣经过精心剪裁，以突出${his}的六块腹肌并完全展现${his}线条分明的腹肌。`);
					}
					break;
				case "attractive lingerie for a pregnant woman":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那无法理解的、极度肿胀的、充满${slave.inflationType}的腹部完全遮住了${his}的丝绸内裤。${His}的丝绸背心性感地勾勒出${his}的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那深不可测、极度肿胀、装满植入物的肚子完全遮住了${his}的丝绸内裤，并充分利用毫无束缚的条件向各个方向猛烈鼓出。${His}的丝绸背心性感地勾勒出${his}无边无际的腹部仅有的那一点轮廓。`);
						} else {
							r.push(`${slave.slaveName}那难以想象的、极度肿胀的孕肚完全遮住了${his}的丝绸内裤，而${his}的丝绸背心则性感地勾勒出这团隆起中它所剩无几的部分。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨大如磐石般塞满${slave.inflationType}的肚子完全遮住了${his}的蕾丝丁字裤，并趁着它毫无束缚，鼓胀得无比巨大。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨石般填满植入物的肚子完全遮住了${his}的丝质内裤，并充分利用其不受束缚的特点猛烈鼓出。${His}的丝质背心性感地勾勒出${his}无边无际的腰腹中它仅能包住的那一小部分。`);
						} else {
							r.push(`${slave.slaveName}那隆起的怀孕腹部完全遮住了${his}的丝绸内裤，而${his}的丝绸背心则性感地勾勒出它所能触及的隆起部分。${His}暴露的中段为${his}的孩子提供了他们迫切需要的空间，以继续成长。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}泰坦般巨大、填满植入物的肚子完全遮住${his}的丝质内裤，并充分利用不受束缚的特点大量鼓出。${His}的丝质背心性感地勾勒出${his}庞大腰腹中它勉强能包住的那一小部分。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部完全遮住了${his}的丝绸内裤，而${his}的丝绸背心性感地勾勒出隆起的腹部。${His}的孩子们非常珍惜${his}暴露的腹部中间给予的空间，他们在狭小的范围内快乐地扭动着。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 塞满植入物的巨大肚子完全遮住了 ${his} 的丝质内裤，并充分利用自由垂坠的优势。${His} 的丝质背心性感地勾勒出 ${his} 庞大腰腹仅剩的少许轮廓。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部完全遮住了${his}的丝绸内裤，而${his}的丝绸背心性感地勾勒出尽可能多的部分。${His}的孩子们欣赏${his}暴露的腹部中间给予的空间。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子完全遮住了${his}的丝质内裤，并尽情享受自由、沉沉垂下。${His}的丝质背心性感地勾出${his}庞大腰腹所能露出的轮廓。`);
						} else {
							r.push(`${slave.slaveName} 巨大的孕肚完全遮住了 ${his} 的丝绸内裤，并充分利用这份自由沉重地鼓出来。${His} 的丝绸背心性感地勾勒出 ${his} 庞大腰腹能露出的部分。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的巨大植入物填充的腹部完全遮住了${his}的丝绸内裤，并从${his}的身体中重重地隆起。${His}的丝绸背心性感地勾勒出${his}沉重的腹部中间。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕肚子完全遮住了${his}的丝质内裤，并从${his}的身体上隆起。${His}的丝质背心性感地勾勒出${his}丰满的腰部。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}极其肥硕的肚子完全遮住了${his}的丝质内裤。${His}的丝质背心费力地想性感地勾勒出${his}那巨大而颤巍巍的肚腩，却在它面前显得渺小。`);
					} else if (slave.belly >= 15000 || (slave.bellyAccessory ==="a huge empathy belly")) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}填满植入物的巨大肚子完全遮住了${his}的丝绸内裤。${His}的丝绸背心性感地衬托出${his}笨重的腹部。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全遮住了${his}丝绸内裤。${His}丝绸背心性感地勾勒出${his}沉重的肚子。`);
						}
					} else if (slave.belly >= 10000 || (slave.bellyAccessory ==="a large empathy belly")) {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的大孕肚完全遮住了${his}的丝绸内裤。${His}的丝绸背心性感地勾勒出${his}沉重的腰腹。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的肚子完全遮住了${his}丝绸内裤。${His}丝绸背心性感地衬托出${his}起伏的肚子。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}填满植入物的巨大肚子完全遮住了${his}的丝绸内裤。${His}的丝绸背心性感地衬托出${his}沉重的腹部。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚完全遮住了${his}的丝绸内裤。${His}的丝绸背心性感地勾勒出${his}沉重的腰腹。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子遮住了${his}的丝绸内裤。${His}的丝绸背心性感地衬托出${his}沉重且不停晃动的肚腩。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥大的肚子遮住了${his}的丝绸内裤。${His}的丝绸背心性感地勾勒出${his}沉甸甸、晃动的肚腩。`);
					} else if (slave.belly >= 5000 || (slave.bellyAccessory ==="a medium empathy belly")) {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚遮住了${his}丝绸内裤。${His}丝绸背心性感地勾勒出${his}沉甸甸的腰腹。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}摇晃的${slave.inflationType}充盈的肚子遮住了${his}的丝质内裤。${His}的丝质背心性感地勾勒出${his}沉重的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的肚子遮住了${his}的丝绸内裤。${His}的丝绸背心性感地衬托着${his}沉甸甸的腹部。`);
						} else {
							r.push(`${slave.slaveName}的孕肚遮住了${his}丝绸内裤。${His}丝绸背心性感地勾勒出${his}沉甸甸的腰腹。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子大到足以遮住${his}的内裤。${His}的丝绸背心性感地勾勒出${his}沉甸甸、晃动的肚子。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚位于${his}丝绸内裤上方。${His}丝绸背心性感地勾勒出${his}母性身姿。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的${slave.inflationType}肿胀的肚子位于${his}的丝质内裤上方。${His}的丝质背心性感地勾勒出${his}圆润的腰部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而隆起的肚子搁在${his}丝质内裤上方。${His}丝质背心性感地勾勒出${his}臃肿的身形。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的肚子搁在${his}丝绸内裤上方。${His}丝绸背心性感地勾勒出${his}日渐丰腴的身形。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子压在${his}丝绸内裤上方，几乎只勉强垂在裤腰外。${His}丝绸背心性感地勾勒出${his}柔软的腹部。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的丝绸内裤刚好贴在${his}下腹微微隆起之下，但${his}的配套背心把注意力从那里引开了。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}结实的腹肌被${his}丝质背心性感地衬托出来。`);
					}
					break;
				case "a maternity dress":
					if (slave.belly >= 1000000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName} 难以想象的、过度膨胀的、装满 ${slave.inflationType} 的肚子太大，尽管 ${his} 的连衣裙专为衬托孕肚而设计，仍因尺寸过大而无法将其容纳。裙子堆叠在 ${his} 的肚子上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}难以想象、极度膨胀、塞满植入物的腹部实在太大了，以至于${his}的裙子虽然专为衬托孕肚而设计，却仍因尺寸过大而无法完全包住。裙子堆叠在${his}腹部上方。`);
						} else {
							r.push(`${slave.slaveName}难以想象、极度膨胀的孕肚实在太大了，以至于${his}的裙子虽然专为衬托孕肚而设计，却仍因肚子实在太大而无法完全包住。裙子堆叠在${his}蠕动的肚腹上方。`);
						}
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那巨石般、装满${slave.inflationType}的肚子实在太大，以至于${his}的连衣裙虽然是专为衬托孕态而设计，却因尺寸太大而无法完全容纳。裙子只能堆在${his}肚子上方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}'的庞大、植入物填充的腹部伸展${his} 一旦松开，连衣裙便到了它的极限。它特别定制，既保守又能突出丰满的腰身，但 ${he} 已使其显得不足； ${he} 其实根本没法把它完全拉过来 ${his} 巨大的体积。连衣裙常常堆积在顶部 ${his} 肚子那里，除非有好心人愿意搭把手，帮它一路拽到底。`);
						} else {
							r.push(`${slave.slaveName}'s 巨大的怀孕腹部伸展 ${his} 一旦松动，连衣裙将达到其极限。它特别定制，既保守又能衬托怀孕的身形，但 ${he} 已使其显得不足； ${he} 其实根本没法把它完全拉过来 ${his} 极度的怀孕感。连衣裙常常堆积在上方 ${his} 肚子那里，除非有好心人愿意搭把手，帮它一路拽到底。`);
						}
					} else if (slave.belly >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的塞满植入物的腹部把${his}原本宽松的连衣裙撑成了更贴身的衣服。它经过特别裁剪，既端庄又能引人注意${his}异常庞大的腰腹。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚将${his}原本宽松的连衣裙撑成更贴身的衣着，凸显出${his}凸出的肚脐，以及充满${him}的许多生命鼓包。即便达到${his}异常尺寸，其特殊剪裁仍能让它保持端庄。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子完全填满了${his}曾经宽松的连衣裙。这件裙子经过特别剪裁，既端庄得体，又能将注意力吸引到${his}异常庞大的腹部。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚完全撑满了${his}曾经宽松的连衣裙。裙子经过特别剪裁，既得体，又引人注意${his}异常的怀孕。`);
						}
					} else if (slave.belly >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨大腹部撑满了${his}曾经宽松的连衣裙。这条裙子经过特别剪裁，既端庄得体，又能将注意力吸引到${his}那壮观的腹部上。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚撑满了${his}曾经宽松的连衣裙。这条裙子专门剪裁得端庄，却又引人注意${his}惊人的怀孕体态。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨大肚子撑满了${his}的宽松连衣裙。裙子经过特别剪裁，既得体，又引人注意${his}膨胀的腰腹。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚撑满了${his}宽松连衣裙。裙子经过特别剪裁，既端庄又能让人注意到${his}充分隆起的孕态。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}无比肥胖的肚子撑满了${his}的宽松连衣裙。这件衣服专为既端庄又能引人注意渐大的孕肚而裁，不过对庞大而晃荡的肚腩同样适用。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚撑满了${his}宽松的连衣裙。这条裙子经过特别裁剪，既显得端庄，又能让人注意到${his}怀孕的身形。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨大肚子撑满了${his}的宽松连衣裙。裙子经过特别剪裁，既得体，又引人注意${his}膨胀的腰腹。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚撑满了${his}宽松连衣裙。裙子经过特别剪裁，既端庄又能让人注意到${his}孕晚期的身形。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}怀孕的大肚子撑满了${his}宽松的连衣裙。这条裙子经过特别剪裁，既端庄得体，又能引人注目于${his}怀孕的身形。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}巨大肿胀的肚子撑满了${his}的宽松连衣裙。这条裙子专门剪裁得端庄，却又引人注意${his}圆鼓鼓的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 装满植入物的大肚子撑满了 ${his} 宽松的连衣裙。这件裙子经过特别剪裁，既端庄，又能吸引人注意 ${his} 隆起的中段。`);
						} else {
							r.push(`${slave.slaveName}的大孕肚撑满了${his}宽松的连衣裙。这条裙子经过特别剪裁，既端庄又能让人注意到${his}明显的孕态。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName} 极其肥大的肚子撑满了 ${his} 宽松的连衣裙。这条裙子经过特别剪裁，既端庄又能引人注意日渐隆起的孕肚，不过用来衬托巨大松软的肚子也同样合适。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName} 又大又肥的肚子撑满了 ${his} 宽松的连衣裙。这条裙子经过特别剪裁，既端庄又能引人注意日渐隆起的孕肚，不过用来衬托硕大松软的肚子也同样合适。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚撑满了${his}的宽松连衣裙。这条裙子经过特别剪裁，既端庄又能引人注意${his}日渐明显的孕态。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}晃动的、塞满${slave.inflationType}的肚子撑满了${his}宽松连衣裙。裙子经过特别剪裁，既端庄，又能把注意力引向${his}肿胀的腰腹。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的肚子撑满了${his}的宽松连衣裙。这条裙子专门剪裁得端庄，却又引人注意${his}圆滚滚的腰腹。`);
						} else {
							r.push(`${slave.slaveName}的孕肚撑满了${his}的宽松连衣裙。这条裙子经过特别剪裁，既端庄又能引人注意${his}日渐明显的孕态。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的肥肚子撑满了${his}的宽松连衣裙。这件衣服专为既端庄又能引人注意渐大的孕肚而裁，不过对大而晃荡的肚腩同样适用。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的孕肚在${his}宽松连衣裙下十分明显。裙子特意剪裁得端庄，却又能引人注意${his}的孕态。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而肿胀的肚子在${his}宽松连衣裙下很明显。这件裙子经过特别剪裁，既端庄，又能把注意力引向${his}膨胀的腹部。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而隆起的肚子在${his}宽松的连衣裙下颇为显眼。这件裙子经过特别剪裁，既端庄又能引人注意到${his}鼓胀的腰腹。`);
						} else {
							r.push(`${slave.slaveName}日渐隆起的肚子在${his}宽松连衣裙下很明显。裙子经过特别剪裁，既端庄又能让人注意到${his}孕早期的身形。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子在${his}宽松连衣裙下很明显。裙子经过特别剪裁，既端庄又能让人注意到${his}圆胖的肚子。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}宽松的连衣裙完全遮住了${his}肚脐下那一点微微的隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的宽松连衣裙完全遮住了${his}结实的腹肌。`);
					}
					break;
				case "stretch pants and a crop-top":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的庞然巨腹充分利用${his}裸露的腰腹，毫无拘束地垂着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大无朋的植入物撑大的肚子充分利用${his}裸露的腰腹，从${his}身体上极大地鼓出。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部充分利用${his}暴露的腰部，从${his}的身体上隆起。${His}的孩子们不断扭动，试图利用${his}身体上减少的限制。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨型肚子充分利用${his}裸露的腰腹，沉重地垂挂在${his}身体上。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部充分利用${his}暴露的腰部，从${his}的身体上垂挂下来。${His}的孩子们非常欣赏${his}暴露的中段所给予的空间，并在狭小的范围内快乐地扭动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}填满植入物的巨大肚子充分利用了${his}露出的腰腹，沉重地垂在${his}身上。`);
						} else {
							r.push(`${slave.slaveName}那怀孕的庞大肚子充分利用${his}裸露的腰腹，沉重地垂挂在${his}身体上。${His}的孩子们很感激这个拥挤的家周围没有束缚。`);
						}
					} else if (slave.bellyPreg >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的植入物撑大的肚子充分利用${his}裸露的腰腹，沉甸甸地垂在${his}身体上。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用${his}裸露的腰腹，沉甸甸地垂在${his}身体前方，给${his}的孩子们留出充足空间继续生长。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大且填满植入物的肚子借着${his}露出的腰腹沉重地从${his}身体鼓出，同时把${his}弹力裤压得很低。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用了${his}露出的腰腹，从${his}的身体沉重地鼓出，同时把${his}的紧身裤往下推。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}那极其肥硕的腹部充分利用了${his}裸露的腰腹，自由地垂坠晃动着，同时遮住了${his}的弹力裤。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚充分利用了${his}露出的腹部，自由垂挂，遮住了${his}弹力裤。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子充分利用${his}露出的腹部自由垂下，遮住了${his}的弹力裤。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用了${his}露出的腹部，自由垂挂，遮住了${his}弹力裤。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚充分利用${his}裸露的腹部自由垂挂，并遮住${his}弹力裤。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的腹部充分利用了${his}露出的腹部，自由鼓出，遮住了${his}弹力裤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}被植入物撑满的大肚子充分利用了${his}露出的腹部，自由地垂着，并遮住了${his}弹力裤。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用${his}裸露的腹部自由垂挂，并遮住${his}弹力裤。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子充分利用${his}裸露的腰腹，自由地下垂晃动，同时遮住了${his}的弹力裤。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥胖的大肚子充分利用${his}裸露的腹部自由垂挂，并遮住${his}弹力裤。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚充分利用${his}露出的腹部自由隆起，并略微遮住${his}弹力裤。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}晃动的、填满${slave.inflationType}的肚子借着${his}露出的腰腹尽情鼓起，并略微遮住${his}的弹力裤。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的肚子充分利用了${his}裸露的腹部，自由地鼓起，并略微遮住了${his}弹力裤。`);
						} else {
							r.push(`${slave.slaveName}的孕肚充分利用${his}露出的腹部自由隆起，并略微遮住${his}弹力裤。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥大的肚子充分利用了${his}裸露的腹部，自由垂挂并遮住了${his}弹力裤。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的小孕肚尽情占据${his}裸露的腹部，自在鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而肿胀的肚子借着${his}裸露的腹部尽情鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而隆起的腹部充分利用${his}裸露的腰腹，自由地鼓出。`);
						} else {
							r.push(`${slave.slaveName}渐大的肚子充分利用${his}露出的腰腹自由鼓出。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}圆胖的肚子充分利用${his}露出的腰腹自由垂着，并遮住${his}弹力裤的上沿。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的弹力裤正好扣在${his}小腹微微隆起下方，使其完全显露。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}结实的腹肌醒目地展露在众人眼前。`);
					}
					break;
				case "spats and a tank top":
					if (slave.boobs > 1200) {
						r.push(`${slave.slaveName}的上衣目前无法遮盖${his}`);
						if (slave.belly >= 1000000) {
							if (isBellyFluidLargest) {
								r.push(`大得难以想象、极度膨胀、装满${slave.inflationType}的腹部`);
							} else if (slave.bellyImplant > 0) {
								r.push(`难以想象的巨大、过度膨胀、塞满植入物的肚子`);
							} else {
								r.push(`高深莫测、极度胀大的孕肚`);
							}
						} else if (slave.belly >= 750000) {
							if (isBellyFluidLargest) {
								r.push(`巨石般充满${slave.inflationType}的腹部`);
							} else if (slave.bellyImplant > 0) {
								r.push(`塞满植入物的单体腹部`);
							} else {
								r.push(`monolithic pregnant belly`);
							}
						} else if (slave.bellyPreg >= 600000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`塞满植入物的巨大腹部`);
							} else {
								r.push(`titanic pregnancy`);
							}
						} else if (slave.bellyPreg >= 450000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`塞满植入物的硕大腹部`);
							} else {
								r.push(`gigantic pregnancy`);
							}
						} else if (slave.bellyPreg >= 300000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`植入物填满的巨大腹部`);
							} else {
								r.push(`massive pregnancy`);
							}
						} else if (slave.belly >= 120000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`塞满植入物的巨大腹部`);
							} else {
								r.push(`giant pregnancy`);
							}
						} else if (slave.belly >= 30000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`塞满植入物的巨大腹部`);
							} else {
								r.push(`huge pregnancy`);
							}
						} else if (slave.weight > 190) {
							r.push(`massively fat belly`);
						} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.bellyAccessory ==="a huge empathy belly") {
								r.push(`huge pregnancy`);
							} else if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`塞满植入物的巨大腹部`);
							} else {
								r.push(`huge pregnancy`);
							}
						} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
							if (slave.bellyAccessory ==="a large empathy belly") {
								r.push(`big pregnancy`);
							} else if (isBellyFluidLargest) {
								r.push(`hugely swollen belly`);
							} else if (slave.bellyImplant > 0) {
								r.push(`装满植入物的大肚子`);
							} else {
								r.push(`big pregnancy`);
							}
						} else if (slave.weight > 160) {
							r.push(`hugely fat belly`);
						} else if (slave.weight > 130) {
							r.push(`big fat belly`);
						} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.bellyAccessory ==="a medium empathy belly") {
								r.push(`pregnant belly`);
							} else if (isBellyFluidLargest) {
								r.push(`晃动着装满${slave.inflationType}的肚子`);
							} else if (slave.bellyImplant > 0) {
								r.push(`implant-filled belly`);
							} else {
								r.push(`pregnant belly`);
							}
						} else if (slave.weight > 95) {
							r.push(`fat belly`);
						} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
							if (slave.bellyAccessory ==="a small empathy belly") {
								r.push(`small pregnant belly`);
							} else if (isBellyFluidLargest) {
								r.push(`${slave.inflationType}-肿胀的腹部`);
							} else if (slave.bellyImplant > 0) {
								r.push(`implant-rounded belly`);
							} else {
								r.push(`growing pregnancy`);
							}
						} else if (slave.weight > 30) {
							r.push(`chubby belly`);
						} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
							r.push(`slightly swollen belly`);
						} else if (slave.muscles > 30) {
							r.push(`ripped abs`);
						}
						if (slave.boobs > 4000) {
							r.push(`通过 ${his} 巨大的乳房，让它们休息在上面。`);
						} else {
							r.push(`由于${his}的大乳房，使得它完全暴露在视线中。`);
						}
						if (slave.belly >= 30000) {
							r.push(`从正面很难看出来，但有一双鞋罩正勇敢地紧裹着${his}孕腹的底部。`);
						} else if (slave.weight > 95) {
							r.push(`从正面很难看出来，但那层肥肉下面藏着一副鞋套。`);
						}
					} else {
						if (slave.belly >= 1000000) {
						// wip
						} else if (slave.belly >= 750000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣根本别想遮住${his}庞大无比的肚子，只能搭在上面，而${his}的紧身裤则在无边的重量下苦苦支撑着不掉下来。`);
							} else {
								r.push(`${slave.slaveName}的上衣根本无法遮住${his}整块巨大的孕肚，只能搭在上面；而${his}的腿套则在众多不断移动的鼓包威胁下苦苦支撑，难以留在原位。`);
							}
						} else if (slave.belly >= 600000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣根本盖不住${his}巨型肚子，只能搭在上面，而${his}的紧身裤只能在沉重的肚腹下方自生自灭。`);
							} else {
								r.push(`${slave.slaveName}的上衣甚至没法尝试遮住${his}无比巨大的孕肚，只能搭在它上面；而${his}的腿套则只能自求多福，独自承受里面蠕动生命发起的一波波冲击。`);
							}
						} else if (slave.belly >= 450000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣根本盖不住${his}硕大的肚子，只能搭在上面，而${his}的紧身裤只能在沉重的肚腹下方自生自灭。`);
							} else {
								r.push(`${slave.slaveName}的上衣甚至没法尝试遮住${his}巨大的孕肚，只能搭在它上面；而${his}的腿套则只能自求多福，独自承受里面蠕动生命发起的一波波冲击。`);
							}
						} else if (slave.bellyPreg >= 300000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣根本盖不住${his}庞大的肚子，只能搭在上面，而${his}的紧身裤只能在沉重的肚腹下方自生自灭。`);
							} else {
								r.push(`${slave.slaveName}的上衣根本盖不住${his}硕大的孕肚，只能搭在上面，而${his}的紧身裤只能在不安分的大肚子下方自生自灭。`);
							}
						} else if (slave.belly >= 120000) {
							if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣此刻正徒劳可笑地试图遮住${his}那淫靡鼓胀的肚子。${His}的紧身裤也勉强应付不了${his}惊人的体量。`);
							} else {
								r.push(`${slave.slaveName}的上衣目前正可笑地试图遮住${his}那淫靡而鼓胀的孕肚。${His}的短裤也勉强应付着${his}惊人的体量。`);
							}
						} else if (slave.weight > 190) {
							r.push(`${slave.slaveName} 的上衣无法遮住 ${his} 那极其肥胖的肚子，只能搭在上面。`);
						} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
							if (slave.bellyAccessory ==="a huge empathy belly") {
								r.push(`${slave.slaveName}的上衣目前正可笑地试图遮住${his}淫靡鼓胀的孕肚，连其体积的四分之一都几乎遮不住，而${his}的紧身裤只勉强提到腹部底端。`);
							} else if (isBellyFluidLargest) {
								// TODO: write me
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣目前正可笑地试图遮住${his}淫靡鼓胀的腹部，连其体积的四分之一都几乎遮不住，而${his}的紧身裤只勉强提到腹部底端。`);
							} else {
								r.push(`${slave.slaveName}的上衣目前正可笑地试图遮住${his}淫靡鼓胀的孕肚，连其体积的四分之一都几乎遮不住，而${his}的紧身裤只勉强提到腹部底端。`);
							}
						} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
							if (slave.bellyAccessory ==="a large empathy belly") {
								r.push(`${slave.slaveName}的上衣目前正可笑地试图遮住${his}淫靡鼓胀的孕肚，却连其体积的一半都勉强盖不住；而${his}的腿套最高也只能提到它的下缘。`);
							} else if (isBellyFluidLargest) {
								r.push(`${slave.slaveName}的上衣和紧身裤根本遮不住${his}极度肿胀的肚子，只能让它淫靡地凸露在外。`);
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣目前正可笑地试图遮住${his}淫靡鼓胀的腹部，却连其体积的一半都勉强盖不住；而${his}的腿套最高也只能提到它的下缘。`);
							} else {
								r.push(`${slave.slaveName}的上衣目前正可笑地试图遮住${his}淫靡鼓胀的孕肚，却连其体积的一半都勉强盖不住；而${his}的腿套最高也只能提到它的下缘。`);
							}
						} else if (slave.weight > 160) {
							r.push(`${slave.slaveName}的上衣兜不住${his}极其肥胖的肚腹，只能让它松垮地垂着，并遮住了${his}的鞋罩。`);
						} else if (slave.weight > 130) {
							r.push(`${slave.slaveName}的上衣兜不住${his}肥大的肚腹，只能让它松垮地垂着，并遮住了${his}的鞋罩。`);
						} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
							if (slave.bellyAccessory ==="a medium empathy belly") {
								r.push(`${slave.slaveName}的上衣无法完全遮住${his}的大怀孕，使${him}看起来特别放荡，因为${his}的长筒袜只拉到其底部。`);
							} else if (isBellyFluidLargest) {
								r.push(`${slave.slaveName}的上衣只勉强遮住${his}那晃动的、塞满${slave.inflationType}的肚子。${His}的护腿只到肚子底部。`);
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣无法完全遮住${his}塞满植入物的肚子，使肚子从${his}紧身裤外鼓出来。`);
							} else {
								r.push(`${slave.slaveName}的上衣无法完全遮住${his}的大怀孕，使${him}看起来特别放荡，因为${his}的长筒袜只拉到其底部。`);
							}
						} else if (slave.weight > 95) {
							r.push(`${slave.slaveName}的上衣无法完全包住${his}肥大的肚子，让一部分肚子松垂在外，并把${his}的鞋罩遮得看不见。`);
						} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
							if (slave.bellyAccessory ==="a small empathy belly") {
								r.push(`${slave.slaveName}的上衣因${his}微微隆起的孕肚而鼓起，底部露出了一些。`);
							} else if (isBellyFluidLargest) {
								r.push(`${slave.slaveName}的上衣无法完全遮住${his}被${slave.inflationType}撑大的肚子，任其松垂，并微微把${his}的鞋罩向下推。`);
							} else if (slave.bellyImplant > 0) {
								r.push(`${slave.slaveName}的上衣被${his}因植入物而浑圆的肚子撑起，肚子从下摆探出。`);
							} else {
								r.push(`${slave.slaveName}的上衣因${his}日渐隆起的孕肚而鼓胀，底部露出了一些。`);
							}
						} else if (slave.weight > 30) {
							r.push(`${slave.slaveName}的上衣被${his}圆胖的肚子撑得鼓起，还露出一部分。`);
						} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
							r.push(`${slave.slaveName}的护腿在${his}小腹周围有点紧。`);
						} else if (slave.muscles > 30) {
							r.push(`${slave.slaveName}轮廓分明的腹肌常常从${his}的上衣下露出来。`);
						}
					}
					break;
				case "slave rags":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那塞满${slave.inflationType}的庞然巨腹充分利用${his}裸露的腰腹，毫无拘束地垂着。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}硕大无朋的植入物撑大的肚子充分利用${his}裸露的腰腹，从${his}身体上极大地鼓出。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部充分利用${his}暴露的腰部，从${his}的身体上隆起。${His}的孩子们不断扭动，试图利用${his}身体上减少的限制。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}那塞满植入物的巨型肚子充分利用${his}裸露的腰腹，沉重地垂挂在${his}身体上。`);
						} else {
							r.push(`${slave.slaveName}的巨大怀孕腹部充分利用${his}暴露的腰部，从${his}的身体上垂挂下来。${His}的孩子们非常欣赏${his}暴露的中段所给予的空间，并在狭小的范围内快乐地扭动。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}填满植入物的巨大肚子充分利用了${his}露出的腰腹，沉重地垂在${his}身上。`);
						} else {
							r.push(`${slave.slaveName}那怀孕的庞大肚子充分利用${his}裸露的腰腹，沉重地垂挂在${his}身体上。${His}的孩子们很感激这个拥挤的家周围没有束缚。`);
						}
					} else if (slave.bellyPreg >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}巨大的植入物撑大的肚子充分利用${his}裸露的腰腹，沉甸甸地垂在${his}身体上。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用${his}裸露的腰腹，沉甸甸地垂在${his}身体前方，给${his}的孩子们留出充足空间继续生长。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName} 塞满植入物的巨大肚子充分利用了 ${his} 裸露的腰腹，从 ${his} 身体上沉重地鼓出来，同时快要把系着 ${his} 遮羞布的磨损细绳绷断。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用${his}露出的腰腹，从${his}的身体上沉沉地鼓出来，同时那根系着${his}遮羞布的磨损细绳眼看就要被绷断。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}那极其肥硕的腹部充分利用了${his}裸露的腰腹，自由地垂坠晃动着，同时遮住了${his}的遮羞布。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚充分利用了${his}露出的腹部，自由垂挂，遮住了${his}遮羞布。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}塞满植入物的巨大肚子充分利用${his}露出的腹部自由垂下，遮住了${his}的遮羞布。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用了${his}露出的腹部，自由垂挂，遮住了${his}遮羞布。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}巨大的孕肚充分利用${his}裸露的腹部自由垂挂，并遮住${his}遮羞布。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}极度肿胀的腹部充分利用了${his}露出的腹部，自由鼓出，遮住了${his}遮羞布。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}被植入物撑满的大肚子充分利用了${his}露出的腹部，自由地垂着，并遮住了${his}遮羞布。`);
						} else {
							r.push(`${slave.slaveName}巨大的孕肚充分利用${his}裸露的腹部自由垂挂，并遮住${his}遮羞布。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}极其肥胖的肚子充分利用${his}裸露的腰腹，自由地下垂晃动，同时遮住了${his}的遮羞布。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName}肥胖的大肚子充分利用${his}裸露的腹部自由垂挂，并遮住${his}遮羞布。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的孕肚充分利用${his}露出的腹部自由隆起，并略微遮住${his}遮羞布。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}那颤动的、装满${slave.inflationType}的肚子，趁着${his}裸露的腹部肆意鼓起，还稍稍遮住了${his}的遮羞布。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}装满植入物的肚子充分利用了${his}裸露的腹部，自由地鼓起，并略微遮住了${his}遮羞布。`);
						} else {
							r.push(`${slave.slaveName}的孕肚充分利用${his}露出的腹部自由隆起，并略微遮住${his}遮羞布。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}肥大的肚子充分利用了${his}裸露的腹部，自由垂挂并遮住了${his}遮羞布。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}微微隆起的小孕肚尽情占据${his}裸露的腹部，自在鼓起。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}因${slave.inflationType}而肿胀的肚子借着${his}裸露的腹部尽情鼓起。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}因植入物而隆起的腹部充分利用${his}裸露的腰腹，自由地鼓出。`);
						} else {
							r.push(`${slave.slaveName}渐大的肚子充分利用${his}露出的腰腹自由鼓出。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}胖乎乎的肚子充分利用了${his}裸露的腹部，自由垂挂并遮住了${his}遮羞布。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}的遮裆布正好垂在${his}下腹微微隆起的下方，使其完全暴露无遗。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}结实的腹肌醒目地展露在众人眼前。`);
					}
					break;
				case "a slutty magical girl costume":
					if (slave.belly >= 1000000) {
					// WIP//
					} else if (slave.belly >= 750000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣被${his}巨大植入物充满的腹部撑到极限。材料紧紧贴着还能覆盖的部分，突出显示了${his}爆开的肚脐，只覆盖了${his}腹部的中心，而${his}宽广的两侧则完全暴露出来。${His}的裙子仍然奇迹般地环绕着这庞大的身躯，暗示这种变化可能是${his}完全发育后的形态。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣被${his}巨大怀孕的腹部撑到极限。材料紧紧贴着还能覆盖的部分，突出显示了${his}爆开的肚脐和填充${his}子宫的胎儿明显的隆起，只覆盖了${his}腹部的中心，而${his}膨胀的两侧则完全暴露出来。${His}的裙子仍然奇迹般地环绕着这庞大而不规则的身躯，暗示这种变化可能是${his}完全发育后的形态。`);
						}
					} else if (slave.bellyPreg >= 600000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣在${his}巨大植入物充满的腹部压力下几乎要破裂。材料紧紧贴着还能覆盖的部分，突出显示了${his}爆开的肚脐，只覆盖了${his}腹部的中心，而${his}两侧则完全暴露出来。${His}的裙子仍然奇迹般地环绕着这沉重的身躯，暗示这种变化可能是命中注定的。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣在${his}巨大怀孕的腹部下显得岌岌可危，材料紧紧贴合着还能覆盖的部分，突显出${his}突出的肚脐和${his}尚未出生的婴儿的隆起，但只遮住了${his}腹部的中心，而${his}较为凹凸的两侧则完全暴露出来。${His}的裙子仍然以某种方式紧紧地环绕着这庞大的腹部，暗示着这种转变或许是命中注定的。`);
						}
					} else if (slave.belly >= 450000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣开始难以抵挡${his}巨大植入物填充的腹部，紧紧贴合着还能覆盖的部分，并突显出${his}突出的肚脐。${his}腹部的两侧完全暴露在衣物之下，而${his}的裙子则努力地试图环绕${his}庞大的体积。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣开始难以抵挡${his}巨大的怀孕腹部，紧紧贴合着还能覆盖的部分，并突显出${his}突出的肚脐和多个隐约的轮廓在${his}皮肤下推挤。${His}的裙子努力地试图环绕${his}庞大的体积，当${his}的腹部开始扭动时，甚至有断裂的危险。`);
						}
					} else if (slave.bellyPreg >= 300000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣以惊人的程度拉伸，以容纳${his}充满植入物的巨大腹部，紧紧贴合所能覆盖的部分，并突出显示${his}突出的肚脐。${his}怀孕的两侧完全暴露在衣物之下，而${his}的裙子随意地围绕着这令人印象深刻的隆起拉伸，仿佛这种转变是命中注定的。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣以惊人的程度拉伸，以容纳${his}巨大的怀孕腹部，同时展示内部每一次踢动和动作。材料紧紧贴合所能覆盖的部分，突出显示${his}突出的肚脐以及其下每一次踢动和扭动。${his}怀孕的两侧完全暴露在衣物之下，而${his}的裙子随意地围绕着这令人印象深刻的隆起拉伸，仿佛这种转变是命中注定的。`);
						}
					} else if (slave.belly >= 150000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣令人印象深刻地拉伸，以容纳${his}充满植入物的巨大腹部，紧紧贴合所能覆盖的部分，并突出显示${his}突出的肚脐。${his}怀孕的两侧完全暴露在衣物之下，而${his}的裙子随意地围绕着隆起拉伸，仿佛这种转变是预料之中的。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣令人印象深刻地拉伸以容纳${his}巨大的怀孕腹部。面料紧紧贴合所能覆盖的部分，突出显示${his}突出的肚脐以及其下每一次踢动和扭动。${his}怀孕的两侧完全暴露在衣物之下，而${his}的裙子则随意地围绕着隆起部分伸展，仿佛这种转变早已被预料到。`);
						}
					} else if (slave.belly >= 120000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣拉伸以容纳${his}巨大的植入物填充的腹部，紧紧贴合所能覆盖的部分，并突出显示${his}突出的肚脐。${his}怀孕的两侧完全暴露在衣物之下，而${his}的裙子则随意地围绕着隆起部分伸展，仿佛这种转变早已被预料到。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣拉伸以容纳${his}巨大的怀孕腹部。面料紧紧贴合所能覆盖的部分，突出显示${his}突出的肚脐以及其下每一次踢动和扭动。${his}怀孕的两侧完全暴露在衣物之下，而${his}的裙子则随意地围绕着隆起部分伸展，仿佛这种转变早已被预料到。`);
						}
					} else if (slave.belly >= 30000) {
						if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣贴合着${his}巨大植入物填充的腹部曲线，清晰地展示了${his}突出的肚脐。材质紧紧贴合${his}怀孕的腹部中心，完全暴露了${his}两侧，而${his}的裙子则环绕着隆起的部分，仿佛预示着${he}将变得沉重怀孕。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣贴合着${his}巨大怀孕的腹部曲线，展示了内部每一次踢动和扭动。材质紧紧贴合${his}突出的肚脐，但只覆盖了${his}怀孕腹部的中心，完全暴露了${his}两侧，而${his}的裙子则环绕着隆起的部分，仿佛预示着${he}将变得沉重怀孕。`);
						}
					} else if (slave.weight > 190) {
						r.push(`${slave.slaveName}的紧身衣勾勒出${his}巨大肥胖腹部里的每一丝晃动和颤动。布料紧紧贴在${his}柔软的肉团上，在实际能遮住的少许部分形成一道深沟，而其余部分则从两侧溢出，只靠陷进肉里的${his}裙子勉强约束。`);
					} else if (slave.belly >= 15000 || slave.bellyAccessory ==="a huge empathy belly") {
						if (slave.bellyAccessory ==="a huge empathy belly") {
							r.push(`${slave.slaveName}的紧身衣突出了${his}巨大怀孕腹部的曲线。材质紧紧贴合${his}突出的肚脐，并通过两侧展示了大量肌肤。${His}的裙子环绕着隆起的部分，仿佛预示着${he}将变得沉重怀孕。`);
						} else if (isBellyFluidLargest) {
							// TODO: write me
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣突显出${his}巨大植入物填充的腹部曲线。材质紧紧贴合${his}突出的肚脐，并通过两侧展现出大量肌肤。${His}的裙子环绕着隆起的腹部，仿佛早已预料到${he}会变得又大又圆。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣突显出${his}巨大的怀孕腹部，同时展现出内部每一次踢动和动作。材质紧紧贴合${his}突出的肚脐，并通过两侧展现出大量肌肤。${His}的裙子环绕着隆起的腹部，仿佛早已预料到${he}会变得怀有重孕。`);
						}
					} else if (slave.belly >= 10000 || slave.bellyAccessory ==="a large empathy belly") {
						if (slave.bellyAccessory ==="a large empathy belly") {
							r.push(`${slave.slaveName}的紧身衣突显出${his}大而怀孕的腹部。材质紧紧贴合${his}突出的肚脐，并通过两侧展现出大量肌肤。${His}的裙子环绕着隆起的腹部，仿佛${he}从未有机会调整它。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}紧窄的连体衣不适地挤压着${his}极度肿胀的肚子，把大量腹部从衣物两侧挤了出来。${His}的裙子裹住那个装满${slave.inflationType}的气球，淫靡地让它上下也都鼓了出来。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身衣凸显出${his}丰满的植入物腹部的曲线。材质紧紧贴合${his}突出的肚脐，并通过两侧露出大量肌肤。${His}的裙子围绕着隆起部分展开，仿佛${he}从未有机会调整它。`);
						} else {
							r.push(`${slave.slaveName}的紧身衣凸显出${his}丰满的怀孕腹部，同时展现出内部每一次踢动和动作。材质紧紧贴合${his}突出的肚脐，并通过两侧露出大量肌肤。${His}的裙子围绕着隆起部分展开，仿佛${he}从未有机会调整它。`);
						}
					} else if (slave.weight > 160) {
						r.push(`${slave.slaveName}的紧身衣紧紧贴在${his}极其肥大的肚子上，清晰显出它实际包住的少量赘肉中的每一道褶皱、每一层赘肉和每一丝晃动。${His}的裙子则深深陷入丰腴的皮肉中。`);
					} else if (slave.weight > 130) {
						r.push(`${slave.slaveName} 的紧身连体衣紧紧贴在 ${his} 又大又肥的肚子上，清晰展现出每一道褶皱和赘肉如何从两侧溢出，而 ${his} 的裙子则深深陷进丰腴的肉里。`);
					} else if (slave.belly >= 5000 || slave.bellyAccessory ==="a medium empathy belly") {
						if (slave.bellyAccessory ==="a medium empathy belly") {
							r.push(`${slave.slaveName}的紧身连体衣凸显出${his}孕肚的弧度。${His}的裙子绕在肚脐正下方的隆起处。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣裹住${his}晃动的、装满${slave.inflationType}的肚子，逼得它比本来略扁一些。${His}的裙子环裹着隆起的胀腹，就在肚脐下方。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的窄身连体衣勾勒出${his}塞满植入物的肚子的弧度。${His}的裙子裹在肚脐正下方的隆起处。`);
						} else {
							r.push(`${slave.slaveName} 的紧身连体衣展现出 ${his} 孕肚的弧度，连里面的每一次胎动都清晰可见。${His} 的裙子环绕在肚脐下方的隆起处，遮住的部分越来越少。`);
						}
					} else if (slave.weight > 95) {
						r.push(`${slave.slaveName}的紧身窄连体衣紧紧贴在${his}肥胖的肚子上，清楚显出从两侧溢出的每一道褶皱和肉卷，而${his}裙子则陷进了丰腴的皮肉里。`);
					} else if (slave.belly >= 1500 || slave.bellyAccessory ==="a small empathy belly") {
						if (slave.bellyAccessory ==="a small empathy belly") {
							r.push(`${slave.slaveName}的紧身窄连体衣被${his}的微微隆起的孕肚顶得鼓起。${His}的裙子被撑得离${his}身体更远，遮住的反而更少。`);
						} else if (isBellyFluidLargest) {
							r.push(`${slave.slaveName}的紧身连体衣被${his}因${slave.inflationType}而胀大的肚子撑得鼓起，而${his}裙子微微陷入其中。`);
						} else if (slave.bellyImplant > 0) {
							r.push(`${slave.slaveName}的紧身窄连体衣被${his}的因植入物而撑圆的肚子顶得鼓起。${His}的裙子被撑得离${his}身体更远，遮住的反而更少。`);
						} else {
							r.push(`${slave.slaveName}的窄身连体衣被${his}日渐隆起的肚子撑得鼓起。${His}的裙子被${his}的身体越推越远，遮住的部分也更少了。`);
						}
					} else if (slave.weight > 30) {
						r.push(`${slave.slaveName}的紧身连体衣贴在${his}圆胖的腹部上，清晰显出每一道褶皱和赘肉。`);
					} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
						r.push(`${slave.slaveName}窄小的连体衣贴在${his}肚子上，清晰显出${his}裙子上方的微微隆起。`);
					} else if (slave.muscles > 30) {
						r.push(`${slave.slaveName}的紧身连体衣紧裹着${his}线条分明的腹肌，清晰展现它们每一次有力的动作。`);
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
					break;
			}
		}

		return r.join(" ");
	}

	function accessory() {
		const r = [];
		switch (slave.bellyAccessory) {
			case "an extreme corset":
				if (slave.belly >= 1000000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}'s 难以想象的、极度肿胀的， ${slave.inflationType}-filled belly makes a mockery of ${his}束身衣；它只能靠定制的系带固定，即便如此，也更像是紧贴在${his} 比包裹得更靠后 ${his} 胃里。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}那难以想象的、过度膨胀的、塞满植入物的肚子让${his}的束腰沦为笑柄；它只能靠特制的系带勉强维系，即便如此，与其说是裹在${his}的肚子上，不如说是贴在${his}的背上。`);
					} else {
						r.push(`${slave.slaveName}深不可测、极度膨胀的孕肚让${his}束腰成了笑话；尽管如此，即使这件衣物即将崩开的系带只施加了轻微压力，也让${his}塞得紧实的子宫濒临破裂。${His}的胎儿在压力下拼命扭动。`);
					}
				} else if (slave.belly >= 750000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}那被${slave.inflationType}灌得巨大无比的肚子，让${his}撑破${his}束腰的举动形同笑话；这可怜的东西只剩最后几根纤维了。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}那塞满植入物的巨型腹部让${his}被撑破的${his}束腰形同笑话；这可怜的东西只剩最后几根纤维相连了。`);
					} else {
						r.push(`${slave.slaveName}那巨大如石的孕肚在${his}束腰剩余的压迫下濒临破裂，尽管束腰本身也几乎撑不住了；两者总有一方要先崩溃。${His}的胎儿们在压力下拼命扭动。`);
					}
				} else if (slave.belly >= 600000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的庞大巨肚让${his}的束身衣成了笑话；两者之中终有一个会胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的庞大肚腹让${his}的束腰成了笑话；两者迟早会分出胜负。`);
					} else {
						r.push(`${slave.slaveName}泰坦般巨大的孕肚让${his}的束腰形同笑话，尽管它仍被痛苦地紧束着；两者之一最终会胜出。${His}的腹中胎儿在已经狭窄的空间里因压力而愤怒扭动。`);
					}
				} else if (slave.belly >= 450000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}被${slave.inflationType}灌满的巨型肚子痛苦地撑扯着${his}束腰，几乎要将其撑爆；两者最终必有一个胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的巨大肚子痛苦地绷紧${his}的束腰，几乎要把它撑破；两者最终总有一方会胜出。`);
					} else {
						r.push(`${slave.slaveName}庞大无比的孕肚被挤压得痛苦不堪，眼看就要从${his}束身衣中爆开；两者总有一方要胜出。`);
					}
				} else if (slave.belly >= 300000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}那被${slave.inflationType}撑得巨大的肚子痛苦地绷紧${his}的束腰，眼看就要把它撑破；两者终有一方会胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}那塞满植入物的巨大腹部痛苦地撑紧了${his}的束腰，几乎要将其撑破；两者终有一方会胜出。`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚被痛苦地挤压，撑紧了${his}束腰；两者总有一个要胜出。`);
					}
				} else if (slave.belly >= 150000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}灌满${slave.inflationType}的巨大肚子把${his}束腰撑得紧绷，眼看就要撑破；两者最终总有一个会占上风。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的巨大肚子撑得${his}的束腰紧绷，眼看就要撑破；两者最终总有一个会胜出。`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚痛苦地撑紧${his}束腰，威胁着要么将其撑破，要么牺牲其中的生命；两者必有一方胜出。`);
					}
				} else if (slave.belly >= 120000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被${his}的束腰痛苦地挤压着；两者迟早会有一方胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满巨大植入物的肚子被${his}的紧身胸衣痛苦地挤压着；两者迟早有一个会撑不住。`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚被${his}束腰痛苦地挤压着，令${him}极度煎熬；两者总有一个要胜出。`);
					}
				} else if (slave.belly >= 30000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被${his}的束腰痛苦地压紧；两者最终总有一个会胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的巨大腹部被${his}束腰痛苦地挤压着；两者终有一方会胜出。`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚被${his}的束腰痛苦地挤压，令${him}痛苦不堪；两者必有一方胜出。`);
					}
				} else if (slave.weight > 190) {
					r.push(`${slave.slaveName}巨大的肚腩几乎未被${his}束腰压缩，${his}的脂肪从紧绷面料的每道缝隙中鼓出。`);
				} else if (slave.belly >= 15000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被${his}的束腰痛苦地压紧；两者最终总有一个会胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的巨大腹部被${his}束腰痛苦地挤压着；两者终有一方会胜出。`);
					} else {
						r.push(`${slave.slaveName}的巨大孕肚被${his}的束腰痛苦地挤压着；两者最终会有一方胜出。`);
					}
				} else if (slave.belly >= 10000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}极度肿胀的肚子被${his}束腰紧紧压住，导致它上下鼓出；束腰和肚子总有一方最终会胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的巨大肚子被${his}紧身胸衣紧紧压住；两者迟早会有一方胜出。`);
					} else {
						r.push(`${slave.slaveName}的大孕肚被${his}的束腰紧紧压住；最终总有一方会胜出。`);
					}
				} else if (slave.weight > 160) {
					r.push(`${slave.slaveName}巨大的肚子被${his}的束腰紧紧压住，${his}的脂肪从绷紧面料之间的每道缝隙里鼓出来。`);
				} else if (slave.weight > 130) {
					r.push(`${slave.slaveName}巨大的肚腩被${his}的束腰紧紧压住，${his}的肥肉从紧绷布料间的每道缝隙中鼓出来。`);
				} else if (slave.belly >= 5000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}那晃动的、充满${slave.inflationType}的肚子被${his}的束腰紧紧压住，导致它从上下两端鼓出；迟早有一方会胜出。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}填满植入物的肚子被${his}的束腰紧紧挤压着；两者最终会有一方胜出。`);
					} else {
						r.push(`${slave.slaveName}的孕肚被${his}束腰紧紧压住；两者迟早有一个会胜出。`);
					}
				} else if (slave.weight > 95) {
					r.push(`${slave.slaveName}的大肚腹被${his}束腰紧紧勒住，${his}脂肪从任何能找到的缝隙中鼓出。`);
				} else if (slave.belly >= 1500) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}因${slave.inflationType}而肿胀的腹部被${his}的束腰紧紧挤压，给${him}造成痛苦。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}因植入物而圆隆的肚子被${his}束腰紧紧压住，令${him}感到不适。`);
					} else {
						r.push(`${slave.slaveName}日渐隆起的肚子被${his}束腰紧紧压住，令${him}十分难受。`);
					}
				} else if (slave.weight > 30) {
					r.push(`${slave.slaveName}胖乎乎的肚子被${his}的紧身胸衣紧紧勒住，${his}的赘肉从任何能找到的缝隙里鼓出来。`);
				} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
					r.push(`${slave.slaveName}的肚子被${his}束腰紧紧勒住，让${him}有些难受。`);
				}
				break;
			case "a corset":
				if (slave.belly >= 1000000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName} 的束腰穿在 ${his} 难以想象的、过度膨胀的、装满 ${slave.inflationType} 的肚子上显得十分可笑。它漂浮在 ${his} 的肚子上方，看起来更像一件迷你外套的下半截，而非它原本设计成的衣物。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}的束腰穿在${his}难以想象、极度膨胀、塞满植入物的腹部上显得十分可笑。它浮在${his}肚腹上方，看起来更像是迷你外套的下半截，而不像它原本被设计成的那件衣物。`);
					} else {
						r.push(`${slave.slaveName}的束腰在${his}难以想象的极度膨胀的孕肚上显得十分可笑。它浮在${his}腹部上方，几乎毫无用处，随着${his}无数胎儿踢动扭动而上下晃动。`);
					}
				} else if (slave.belly >= 750000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName} 的束腰几乎无法发挥作用，因为 ${his} 巨大的、装满 ${slave.inflationType} 的肚子妨碍了它。它恼人地勒进 ${his} 已经紧绷的胃部。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName} 的束腰几乎无法发挥作用，因为 ${his} 巨大的、装满植入物的肚子妨碍了它。它恼人地勒进 ${his} 已经紧绷的胃部。`);
					} else {
						r.push(`${slave.slaveName} 的束腰几乎无法发挥作用，因为 ${his} 巨大的肚子妨碍了它。它恼人地勒进 ${his} 已经紧绷的胃部，弄得 ${his} 的胎儿不停地扭动。`);
					}
				} else if (slave.belly >= 600000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}的束腰试图勒住${his}的腰腹，却任由${his}塞满${slave.inflationType}的巨大肚子垂在外面，看起来十分滑稽。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}的紧身胸衣试图束住${his}的腰腹，却让${his}塞满巨大植入物的肚子垂在外面，看起来十分可笑。`);
					} else {
						r.push(`${slave.slaveName}的束腰试图勒住${his}的腰腹，却任由${his}巨大的肚子垂在外面自由扭动，看起来十分滑稽。`);
					}
				} else if (slave.belly >= 450000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}的束身衣艰难地勒着${his}的腰腹，却被${his}塞满${slave.inflationType}的庞大肚子彻底压过。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}的束腰勉强束住${his}腰身，却被${his}巨大、填满植入物的肚子压得难以支撑。`);
					} else {
						r.push(`${slave.slaveName}的束腰勉强束住${his}的腰身，却被${his}巨大的肚子压得难以支撑。`);
					}
				} else if (slave.belly >= 300000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}的紧身胸衣勉强束住${his}的腰腹，却给${his}塞满${slave.inflationType}的巨大肚子留出了它所需的余地。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}的束腰艰难地束住${his}的腰部，同时给${his}塞满植入物的庞大肚子留出它需要的空间。`);
					} else {
						r.push(`${slave.slaveName}的束腰费力地束住${his}的中段，同时还得给${his}硕大的肚子留出它所需的空间。`);
					}
				} else if (slave.belly >= 150000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}的束腰在${his}塞满${slave.inflationType}的硕大肚子周围紧绷着。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}的束腰在${his}塞满植入物的巨腹周围绷得紧紧的。`);
					} else {
						r.push(`${slave.slaveName}的束腰在${his}巨大的肚子周围绷得紧紧的。`);
					}
				} else if (slave.belly >= 120000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子把${his}的束腰撑开了。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}因巨大植入物而胀大的肚子撑开了${his}束腰`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚撑开了${his}的束胸衣。`);
					}
				} else if (slave.weight > 190) {
					r.push(`${slave.slaveName}的束腰在${his}肥硕的大肚子周围绷得紧紧的。`);
				} else if (slave.belly >= 15000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子从${his}束腰里舒适地鼓出来。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}装满植入物的巨大肚子舒适地从${his}束腰中鼓出。`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚舒适地从${his}的束腰里鼓出来。`);
					}
				} else if (slave.belly >= 10000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}极其鼓胀的肚子舒适地从${his}的束腰里鼓出来。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}植入物填满的大肚子舒服地从${his}的束腰中鼓出。`);
					} else {
						r.push(`${slave.slaveName}的大孕肚舒适地从${his}束腰中鼓出来。`);
					}
				} else if (slave.weight > 160) {
					r.push(`${slave.slaveName}巨大的肚子从${his}束腰专为容纳孕肚而设计的开口处垂露出来。`);
				} else if (slave.weight > 130) {
					r.push(`${slave.slaveName}巨大的肚子从${his}束腰专为容纳孕肚而设计的开口处垂露出来。`);
				} else if (slave.belly >= 5000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}、晃动的肚子从${his}束腰里舒适地垂出来。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}装满植入物的肚子舒服地从${his}的束腰里鼓了出来。`);
					} else {
						r.push(`${slave.slaveName}的孕肚舒适地从${his}的束腰中鼓出。`);
					}
				} else if (slave.weight > 95) {
					r.push(`${slave.slaveName}的大肚子从${his}束腰的开口处垂出来，这个开口是为容纳孕肚而设计的。`);
				} else if (slave.belly >= 1500) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}因${slave.inflationType}而肿胀的腹部被${his}的束腰轻轻挤压，令${him}感到不适。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}因植入物而圆鼓的肚子舒适地撑圆了${his}束腰。`);
					} else {
						r.push(`${slave.slaveName}日渐隆起的腹部将${his}的束胸衣撑出舒适的圆弧。`);
					}
				} else if (slave.weight > 30) {
					r.push(`${slave.slaveName}圆胖的肚子被${his}束腰压挤，${his}的赘肉从上下两端鼓出来。`);
				} else if (slave.bellyPreg >= 100 || slave.bellyImplant >= 100) {
					r.push(`${slave.slaveName} 因 ${his} 敏感的腹部受到轻微按压而感到些许不适。`);
				}
				break;
			case "a medium empathy belly":
				if (slave.weight > 160) {
					r.push(`在${his}巨大的肚腩之下，${slave.slaveName}的共情肚几乎看不出来。`);
				} else if (slave.weight > 130) {
					r.push(`在${his}硕大的肚腩之下，${slave.slaveName}的共情肚几乎看不出来。`);
				}
				break;
			case "a small empathy belly":
				if (slave.weight > 160) {
					r.push(`在${his}巨大的肚腩之下，${slave.slaveName}的共情肚几乎看不出来。`);
				} else if (slave.weight > 130) {
					r.push(`在${his}硕大的肚腩之下，${slave.slaveName}的共情肚几乎看不出来。`);
				} else if (slave.weight > 95) {
					r.push(`${slave.slaveName}小小的共情肚在${his}大肚腩上几乎看不出来。`);
				}
				break;
			case "a support band":
				if (slave.belly >= 1000000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName} 那深不可测、过度膨胀、塞满 ${slave.inflationType} 的肚子被同样超大号的支撑带托住`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}那深不可测、过度膨胀、塞满植入物的肚子被一条同样超大的支撑带托住`);
					} else {
						r.push(`${slave.slaveName}难以想象的极度膨胀的孕腹被同样超大号的支撑带托住`);
					}
					r.push(`竭尽全力减轻 ${his} 身体承受的负担。`);
				} else if (slave.belly >= 750000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的硕大肚子绷紧了${his}的巨大支撑带`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}巨石般塞满植入物的肚子把${his}巨大的支撑带绷得紧紧的。`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚紧绷地抵着${his}宽大的支撑带`);
					}
					r.push(`因为它正艰难地维持着${his}身体的完整。`);
				} else if (slave.belly >= 600000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}装满${slave.inflationType}的巨型腹部被${his}巨大的支撑带托住，`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的硕大肚子被${his}巨大的支撑带托住，`);
					} else {
						r.push(`${slave.slaveName}庞大无比的孕肚被${his}巨大的托腹带兜托着，`);
					}
					r.push(`减轻了携带它的一部分负担，并有助于让东西保持原位。`);
				} else if (slave.belly >= 450000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}被${slave.inflationType}撑得无比巨大的肚子紧绷着${his}超大号支撑带`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的巨型肚子把${his}超大号托腹带撑得紧绷`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚绷紧了${his}超大号支撑带`);
					}
					r.push(`因为它尽职地缓解${his}身体上的压力。`);
				} else if (slave.belly >= 300000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大腹部由${his}特大号支撑带托住，`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName} 巨大的、填满植入物的肚子被${his}超大号支撑带托住，`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚被${his}超大支撑带托住，`);
					}
					r.push(`大大减轻了背负它所带来的负担。`);
				} else if (slave.belly >= 150000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}巨大的、充满${slave.inflationType}的肚子被${his}特大号支撑带托住，`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}植入物撑得巨大的肚子被${his}超大号支撑带托住，`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚被${his}超大号托腹带托住，`);
					}
					r.push(`大大减轻了背负它所带来的负担。`);
				} else if (slave.belly >= 120000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}装满${slave.inflationType}的巨大肚子绷紧了${his}支撑带`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}塞满植入物的巨大肚子把${his}托腹带绷得紧紧的。`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚绷紧了${his}托腹带`);
					}
					r.push(`因为它尽职地缓解${his}身体上的压力。`);
				} else if (slave.belly >= 30000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被${his}托腹带托住，`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}装满植入物的巨大肚子被${his}支撑带托住，`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚被${his}的托腹带托着，`);
					}
					r.push(`大大减轻了背负它所带来的负担。`);
				} else if (slave.weight > 190) {
					r.push(`${slave.slaveName}巨大的肚子被${his}支撑带托住，外观相当平滑，也减轻了${his}身前的部分重量。`);
				} else if (slave.belly >= 15000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}的巨大肚子被${his}托腹带托住，`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}装满植入物的巨大肚子被${his}支撑带托住，`);
					} else {
						r.push(`${slave.slaveName}巨大的孕肚被${his}的托腹带托着，`);
					}
					r.push(`减轻${his}背部的负担。`);
				} else if (slave.belly >= 10000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}极其鼓胀的肚子被${his}的托腹带托着，`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}植入物填满的大肚子被${his}的支撑带托住，`);
					} else {
						r.push(`${slave.slaveName}的大孕肚被${his}托腹带托住，`);
					}
					r.push(`减轻${his}背部的负担。`);
				} else if (slave.weight > 160) {
					r.push(`${slave.slaveName}的巨大肚腩被${his}的支撑带托住，显得相当平滑。`);
				} else if (slave.weight > 130) {
					r.push(`${slave.slaveName}的大肚子被${his}托腹带托住，看上去相当平滑。`);
				} else if (slave.belly >= 5000) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}塞满${slave.inflationType}、晃动的肚子被${his}托腹带托住。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}装满植入物的肚子被${his}的托腹带托住。`);
					} else {
						r.push(`${slave.slaveName}的孕肚由${his}托腹带托着。`);
					}
					r.push(`不过，这起不了多大作用。`);
				} else if (slave.weight > 95) {
					r.push(`${slave.slaveName}的大肚子被${his}托腹带托住，看上去相当平滑。`);
				} else if (slave.belly >= 1500) {
					if (isBellyFluidLargest) {
						r.push(`${slave.slaveName}那因${slave.inflationType}而肿胀的肚子被${his}的支撑带托住。`);
					} else if (slave.bellyImplant > 0) {
						r.push(`${slave.slaveName}因植入物而圆鼓的肚子被${his}的托腹带托住。`);
					} else {
						r.push(`${slave.slaveName}渐大的肚子被${his}托腹带托住。`);
					}
					r.push(`不过，这起不了多大作用。`);
				} else if (slave.weight > 30) {
					r.push(`${slave.slaveName}胖乎乎的腹部被${his}支撑带托住，止住了任何晃动，使其外观平滑。`);
				} else {
					r.push(`${slave.slaveName}的托腹带围在${his}的肚子上，几乎不起作用。`);
				}
		}
		return r.join(" ");
	}

	function marksAndMods() {
		const r = [];
		if (slave.fuckdoll === 0) {
			if (App.Data.misc.fakeBellies.includes(slave.bellyAccessory)) {
				switch (slave.bellyAccessory) {
					case "a huge empathy belly":
						r.push(`${He}戴着一个精心雕塑的硅胶孕肚，仿照一位怀有双胞胎的足月孕妇的腹部。`);
						break;
					case "a large empathy belly":
						r.push(`${He}戴着一个精心塑形的硅胶孕肚，仿照足月孕妇的肚子制作。`);
						break;
					case "a medium empathy belly":
						r.push(`${He}戴着一个精心雕塑的硅胶孕肚，仿照一位处于${his}孕中期的孕妇。`);
						break;
					case "a small empathy belly":
						r.push(`${He}戴着一个精心雕塑的硅胶孕肚，仿照一位处于${his}孕早期的孕妇。`);
						break;
				}
				if (V.showBodyMods === 1) {
					if (slave.piercing.navel.weight === 1) {
						r.push(`${His} 假肚脐上戴着一颗简单的脐钉。`);
					} else if (slave.piercing.navel.weight === 2) {
						r.push(`${His}的假肚脐上穿了一个大环。`);
						if (slave.clothes === "slutty jewelry") {
							r.push(`上面垂着一段镀金链条。`);
						} else {
							r.push(`上面垂着一小段链条。`);
						}
					}
				}
			} else {
				if (V.showBodyMods === 1) {
					if (slave.piercing.navel.weight === 1) {
						r.push(`${His}的肚脐上有一个朴素的`);
						if (slave.weight > 130) {
							r.push(`饰钉，不过它已经消失在${his}柔软的褶皱中。`);
						} else {
							r.push(`stud.`);
						}
					} else if (slave.piercing.navel.weight === 2) {
						r.push(`${His}的肚脐上穿了一个大`);
						if (slave.weight > 130) {
							r.push(`一枚戒指勉强从遮住${his}肚脐的脂肪褶中伸出来。`);
						} else {
							r.push(`ring.`);
						}
						if (slave.belly >= 10000) {
							r.push(`上面挂着一口沉重的钟。`);
							if (slave.bellyPreg >= 10000) {
								r.push(`每当${his}时就会响起`);
								if (slave.pregType > 1) {
									r.push(`babies`);
									if (slave.pregType > 10) {
										r.push(`踢，这种情况很常见。`);
									} else {
										r.push(`kick.`);
									}
								} else {
									r.push(`baby kicks.`);
								}
							}
						} else if (slave.clothes === "slutty jewelry") {
							r.push(`上面垂着一段镀金链条。`);
						} else {
							r.push(`上面垂着一小段链条。`);
						}
					}
					if (slave.bellyTat !== 0) {
						if (slave.belly >= 300000) {
							if (slave.bellyTat === "a heart") {
								r.push(`在${his}凸起的肚脐周围纹着一颗心，不过被${his}撑得巨大，几乎难以辨认`);
								if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
									r.push(`pregnancy.`);
								} else {
									r.push(`胃里。`);
								}
							} else if (slave.bellyTat === "a star") {
								r.push(`在${his}凸起的肚脐周围纹着一颗星，不过被${his}撑得巨大，几乎难以辨认`);
								if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
									r.push(`pregnancy.`);
								} else {
									r.push(`胃里。`);
								}
							} else if (slave.bellyTat === "a butterfly") {
								r.push(`在${his}凸起的肚脐周围纹着一只蝴蝶，不过被${his}撑得巨大，几乎难以辨认`);
								if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
									r.push(`pregnancy.`);
								} else {
									r.push(`胃里。`);
								}
							}
						} else if (slave.belly >= 150000) {
							if (slave.bellyTat === "a heart") {
								r.push(`一颗心形纹身环绕着${his}外凸的肚脐，不过它被${his}的巨大撑得有些变形`);
								if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
									r.push(`pregnancy.`);
								} else {
									r.push(`胃里。`);
								}
							} else if (slave.bellyTat === "a star") {
								r.push(`一颗星纹在${his}凸起的肚脐周围，不过被${his}的庞大撑得相当开`);
								if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
									r.push(`pregnancy.`);
								} else {
									r.push(`胃里。`);
								}
							} else if (slave.bellyTat === "a butterfly") {
								r.push(`一只蝴蝶纹在${his}凸起的肚脐周围，不过被${his}巨大的撑得有些拉伸变形了`);
								if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
									r.push(`pregnancy.`);
								} else {
									r.push(`胃里。`);
								}
							}
						} else if (slave.weight > 190 && slave.belly < 150000) {
							r.push(`${He}在${his}肚脐周围有一处纹身，但由于${his}层层赘肉，根本看不出纹的是什么。`);
						} else if (slave.belly >= 10000) {
							if (slave.bellyTat === "a heart") {
								r.push(`${his} 凸出的肚脐周围纹着一颗心，只有在 ${he} 大腹便便或足月时才能真正看到。`);
							} else if (slave.bellyTat === "a star") {
								r.push(`${his} 凸出的肚脐周围纹着一颗星星，只有在 ${he} 大腹便便或足月时才能真正看到。`);
							} else if (slave.bellyTat === "a butterfly") {
								r.push(`${his} 凸出的肚脐周围纹着一只蝴蝶，只有在 ${he} 大腹便便或足月时才能真正看到。`);
							}
						} else if (slave.belly >= 5000 || slave.weight <= 190) {
							r.push(`${He}在${his}的肚脐周围有一处几乎辨认不出的纹身，等${he}再长大一点，它应该就会完全显现出来。`);
						} else if (slave.belly >= 1500) {
							r.push(`${He}的${his}肚脐周围有一处难以辨认的纹身，随着${his}圆润的腹部略微拉伸。`);
						} else {
							r.push(`${He} 在${his}肚脐周围有一处难以辨认的纹身。`);
						}
					}
					if (slave.birthsTat > 0) {
						if (slave.birthsTat > 1) {
							r.push(`${He}的${his}腹部装饰着一系列${slave.birthsTat}婴儿形状的纹身；每成功一次就有一个`);
							if (slave.pregKnown === 1) {
								r.push(`怀孕，以及针对 ${his} 当前怀孕的临时一项。`);
							} else {
								r.push(`pregnancy.`);
							}
						} else {
							r.push(`${He} 有一颗婴儿形状的单个`);
							if (slave.pregKnown === 1) {
								r.push(`纹身，还有一个临时纹身，`);
							} else {
								r.push(`tattoo`);
							}
							r.push(`装饰着${his} 胃里。`);
						}
					} else if (slave.birthsTat === 0 && slave.abortionTat === -1 && slave.pregKnown === 1) {
						r.push(`${He} 有一个婴儿形状的临时纹身，装饰着${his}的腹部。`);
					}
					if (slave.abortionTat > 0) {
						if (slave.abortionTat > 1) {
							r.push(`${He} 有一系列${slave.abortionTat}被划掉的婴儿形状`);
							if (slave.pregKnown === 1) {
								r.push(`纹身，还有一个未划掉的纹身，`);
							} else {
								r.push(`tattoos`);
							}
							r.push(`装饰着${his}的腹部；${he}每失败一次怀孕，便有一个。`);
						} else {
							r.push(`${He} 有一个被划掉的、婴儿形状的`);
							if (slave.pregKnown === 1) {
								r.push(`纹身，还有一个未划掉的纹身，`);
							} else {
								r.push(`tattoo`);
							}
							r.push(`装饰着${his} 胃里。`);
						}
					} else if (slave.abortionTat === 0 && slave.birthsTat === -1 && slave.pregKnown === 1) {
						r.push(`${He} 有一个婴儿形状的临时纹身，装饰着${his}的腹部。`);
					}
				}
				if (slave.breedingMark === 1) {
					if (V.propOutcome === 1) {
						r.push(`社会精英们指定 ${him} 为生育者的标记醒目地展示在 ${his} 下腹部，位于 ${his} 肚脐下方。`);
					} else {
						r.push(`一个诱人的纹身醒目地展示在${his}的下腹部、${his}肚脐下方，催促着${him}被配种。`);
					}
				}
				if (isBellyHeavy) {
					if (canMove(slave)) {
						r.push(`${His}`);
						if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
							r.push(`pregnancy`);
						} else {
							r.push(`stomach`);
						}
						r.push(`过于庞大，以至于${him}难以正常活动。`);
						if (slave.muscles > 95) {
							r.push(`不过，${he}体格如此强壮，${he}只要加把劲就能应付，使用${his}`);
							if (hasBothArms(slave)) {
								r.push(`arms`);
							} else if (hasAnyArms(slave)) {
								r.push(`arm`);
							} else {
								r.push(`rippling back muscles`);
							}
							r.push(`在日常事务中支撑它。`);
						} else if (slave.muscles > 30) {
							r.push(`${He}勉强才能完成日常事务，通常移动起来`);
							if (hasAnyArms(slave)) {
								if (hasBothArms(slave)) {
									r.push(`${his} 的双臂放在 ${his} 的腹部下方`);
								} else {
									r.push(`${his} 的手臂放在 ${his} 的腹部下方`);
								}
								r.push(`以帮助承受它的重量。`);
							} else {
								r.push(`因 ${his} 肚子的重量而弓着背。`);
							}
						} else if (slave.muscles > 5) {
							r.push(`${He} 行动需要协助，常常倚靠东西来减轻身体负担。`);
						} else {
							r.push(`${He} 需要频繁的协助，并尽 ${he} 所能尽量保持坐着。`);
						}
					} else if (slave.belly >= 750000) {
						r.push(`它使 ${his} 的躯干相形见绌，使 ${him} 成为 ${his} 腹部的退化附属物。`);
					} else {
						r.push(`它足有${his}的躯干那么大，使${him}的肚子至少占了一半。`);
					}
					if (slave.assignment !== Job.BABY_FACTORY && slave.assignment !== Job.ARCADE && (slave.assignment !== Job.DAIRY || V.dairyRestraintsSetting < 2) && slave.belly >= 300000) {
						if (V.pregAccessibility === 1) {
							r.push(`对${him}来说幸运的是，顶层公寓已适应日常生活，配有`);
							if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
								r.push(`pregnant`);
							}
							r.push(`belly`);
						} else {
							if (descType === DescType.MARKET) {
								r.push(`${He}'将会有`);
							} else {
								r.push(`${He}有`);
							}
							r.push(`住在你的顶层公寓里会有麻烦，因为该公寓并非为带有……的 ${girl} 而设计`);
							if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
								r.push(`pregnancies`);
							} else {
								r.push(`bellies`);
							}
						}
						r.push(`比标准门道更宽。`);
					}
				}
			}
		} else {
			if (slave.piercing.navel.weight > 0 && V.showBodyMods === 1) {
				if (slave.belly >= 10000) {
					if (slave.piercing.navel.weight === 1) {
						r.push(`${His}凸出的肚脐上戴着一枚简单的脐钉。`);
					} else if (slave.piercing.navel.weight === 2) {
						r.push(`${His} 凸出的肚脐上穿了一个大环。`);
					}
					r.push(`它很引人注目，因为${his}的大部分穿孔都被制服遮住了。`);
				} else {
					r.push(`${His} 的肚脐穿孔穿透了泳衣的布料。`);
				}
			}
			if (isBellyHeavy) {
				r.push(`身为极其……的种种困难`);
				if (slave.bellyPreg >= 3000 && slave.pregKnown === 1) {
					r.push(`pregnant`);
				} else {
					r.push(`swollen`);
				}
				r.push(`对于一个 fuckdoll 来说，这些能力大大降低，因为它几乎总是被束缚、静止，或两者皆有。`);
			}
		}
		return r.join(" ");
	}
};
