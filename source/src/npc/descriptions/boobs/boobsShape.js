/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.boobsShape = function(slave) {
	const r = [];
	const {
		he, him, his, He, His
	} = getPronouns(slave);
	if (V.showImplantEffects === 1) {
		if (slave.fuckdoll > 0) {
			if (slave.boobs > 250) {
				r.push(`它的乳房自然形状完全无关紧要，因为这套服装迫使它们`);
				if (slave.boobs > 5000) {
					r.push(`变成一个巨大的球形。`);
				} else if (slave.boobs > 1000) {
					r.push(`into an orb shape.`);
				} else {
					r.push(`像强力聚拢胸罩一样向上挺出。`);
				}
			}
		} else {
			let showBoobShape = false;
			// Only used in implant related text.
			let implantType = slave.boobsImplantType === "string" ? "engorged string"
				: slave.boobsImplantType === "normal" ? "breast"
					: "fillable breast";
			if (slave.boobShape === "spherical") {
				if (slave.boobs > 12000) {
					r.push(`They anchor ${him} when ${he}'s face-down, pin ${him} when ${he}'s on ${his} 向后，并在……时把仅剩的一点皮肉绷紧 ${he} is upright. ${His} ${slave.boobsImplant} cc ${implantType} implants are extremely obvious; 由于几乎没有天然乳房组织支撑，它们几乎难以被认出是……的一部分 ${his} 身体。`);
				} else if (slave.boobs > 6000) {
					r.push(`它们是巨大的、被拉伸的肉球，沉重地压在 ${his} 腹部和彼此之上，极其明显; 由于几乎没有天然乳房组织支撑 ${his} ${slave.boobsImplant} cc ${implantType} 植入体，看起来像一对过度膨胀的气球附着在 ${his} 胸口。`);
				} else if (slave.boobs > 4000) {
					r.push(`它们是绷紧皮肉构成的坚实圆球，沉重地倚靠在 ${his} 胸口和彼此身上，极其显眼; 由于几乎没有天然乳房组织支撑 ${his} ${slave.boobsImplant} cc ${implantType} 植入体，看起来像一对过度膨胀的气球附着在 ${his} 胸口。`);
				} else if (slave.boobs > 2000) {
					r.push(`它们又大又圆，非常显眼；由于几乎没有天然的乳房组织来支撑${his} ${slave.boobsImplant} cc ${implantType}的植入物，它们看起来像是附着在${his}胸部的两个气球。`);
				} else if (slave.boobs > 1000) {
					r.push(`它们又大又圆，沉重地垂挂在 ${his} 胸口。 ${His} ${slave.boobsImplant} cc ${implantType} implants are extremely obvious; 由于几乎没有天然乳腺组织支撑，看起来像一对垒球粘在 ${him}.`);
				} else if (slave.boobs > 500) {
					r.push(`它们异常圆润，由于几乎没有天然的乳房组织来支撑 ${his} ${slave.boobsImplant} cc ${implantType} 植入物，它们看起来像是附着在 ${his} 胸部上，而不是胸部的一部分。`);
				} else {
					r.push(`它们圆润好看，自然垂落。`); // This shouldn't be reachable
				}
			} else if (slave.boobsImplant > 0 && slave.boobsImplant <= 400) {
				if (slave.boobsImplant / slave.boobs < 0.25) {
					r.push(`${He} has ${slave.boobsImplant}cc breast implants. They don't change much, since they are buried in as much boob as they are.`);
					if (slave.boobs > 1000) {
						showBoobShape = true;
					}
				} else if (slave.boobs > 800) {
					r.push(`${He} has ${slave.boobsImplant}cc 隆胸假体。 ${His} 乳房看起来相当自然，但考虑到其大小，它们比预期更抗地心引力。`);
				} else if (slave.boobs > 300) {
					r.push(`${He} has ${slave.boobsImplant}cc 隆胸假体。 ${His} 乳房看起来相当自然，但考虑到其大小，它们比预期更挺翘。`);
				} else {
					r.push(`${He} has ${slave.boobsImplant}cc 隆胸假体。 ${His} 乳房看起来相当自然，主要是因为它们很小。`);
				}
			} else if (slave.boobsImplant > 0 && slave.boobsImplant <= 600) {
				if (slave.boobsImplant / slave.boobs < 0.25) {
					r.push(`${He} has ${slave.boobsImplant}cc breast implants. They don't change much, since they are buried in as much boob as they are.`);
					if (slave.boobs > 1000) {
						showBoobShape = true;
					}
				} else if (slave.boobs > 800) {
					r.push(`${He} has ${slave.boobsImplant} cc 隆胸假体。 ${His} implants are well done, but ${his} 乳房如此完美且抗地心引力，明显是人造的。`);
				} else {
					r.push(`${He} has ${slave.boobsImplant} cc 隆胸假体。 ${His} implants are well done, but ${his} 乳房圆润挺拔得一看就是人工的。`);
				}
			} else if (slave.boobsImplant > 600) {
				r.push(`${He} has ${slave.boobsImplant} cc`);
				if (slave.boobsImplant / slave.boobs >= 0.75) {
					r.push(`${implantType} implants. They are extremely obvious; 由于几乎没有天然乳腺组织支撑，它们看起来就像一对系在 ${his} 胸口。`);
				} else if (slave.boobsImplant / slave.boobs >= 0.50) {
					r.push(`${implantType} 假体，从圆润程度上一眼就能看出来 ${his} fake tits.`);
				} else if (slave.boobsImplant / slave.boobs >= 0.25) {
					r.push(`${implantType} 假体，从不自然的尺寸上一眼就能看出来 ${his} boobs.`);
				} else {
					r.push(`${implantType} 假体，但它们所占的比例太小， ${his} 胸部上，除非触摸，否则根本看不出来。`);
				}
			} else {
				showBoobShape = true;
			}
			if (showBoobShape) {
				switch (slave.boobShape) {
					case "perky":
						if (slave.boobs > 12000) {
							r.push(`当 ${he}'s on ${his} 背部，它们天生的挺翘仍能从它们遮挡的方式中看出来 ${his} head and shoulders.`);
						} else if (slave.boobs > 5000) {
							r.push(`它们天生的挺翘帮助它们撑住了巨大的体积，让它们看起来就像一对普通的、只是极其巨大的胸部，已经长得比 ${his} head without changing shape.`);
						} else if (slave.boobs > 2500) {
							r.push(`它们是柔软的肉球，沉重地压在 ${his} chest and each other. They remain naturally perky, defying gravity.`);
						} else if (slave.boobs > 1000) {
							r.push(`尽管尺寸很大，它们仍有些挺翘，带有 ${his} nipples pointing slightly upward.`);
						} else if (slave.boobs > 500) {
							r.push(`They're full and perky, and ${his} nipples point upward.`);
						} else if (slave.boobs > 250) {
							r.push(`They're perky, and ${his} nipples point upward.`);
						} else {
							r.push(`They're very minimal.`);
						}
						break;
					case "downward-facing":
						if (slave.boobs > 12000) {
							r.push(`它们天生朝下的形状使它们成为方便的垫子，当 ${he}'s face-down, naturally placing ${him} in a kneeling position.`);
						} else if (slave.boobs > 5000) {
							r.push(`它们是巨大的柔软肉垫，被重力以及它们所贴靠的 ${his} stomach and each other. Naturally downward-facing, they are so big that ${his} nipples point directly down.`);
						} else if (slave.boobs > 2500) {
							r.push(`它们是柔软的肉球，沉重地压在 ${his} stomach and each other. Since they are naturally downward-facing, most of their mass rests low.`);
						} else if (slave.boobs > 1000) {
							r.push(`They're not attractively shaped, with ${his} 乳头下垂的程度超出了它们本应有的 ${his} breast size.`);
						} else if (slave.boobs > 500) {
							r.push(`They're not attractively shaped, with ${his} nipples pointing down.`);
						} else if (slave.boobs > 250) {
							r.push(`They're not attractively shaped, with ${his} nipples pointing down despite ${his} small breasts.`);
						} else {
							r.push(`They're very minimal.`);
						}
						break;
					case "torpedo-shaped":
						if (slave.boobs > 12000) {
							r.push(`它们天生呈鱼雷形，这可以从它们比一般情况更凸出的样子看出来`);
							if (V.showInches === 2) {
								r.push(`yard`);
							} else {
								r.push(`meter`);
							}
							r.push(`in front of ${him} when ${he} sits up.`);
						} else if (slave.boobs > 5000) {
							r.push(`They're huge promontories of soft flesh. Their natural torpedo shape remains to a certain extent, ${his} 摇摆的乳房从身体向外延伸出惊人的距离 ${his} 胸口。`);
						} else if (slave.boobs > 2500) {
							r.push(`它们是柔软的肉球，沉重地压在 ${his} chest and each other. Their natural torpedo shape is distorted by their weight.`);
						} else if (slave.boobs > 1000) {
							r.push(`他们'尽管尺寸很大，却呈明显的鱼雷形，从 ${his} 的胸前长长地突出来，并在 ${he} 时淫荡地摇晃's naked.`);
						} else if (slave.boobs > 500) {
							r.push(`他们'非常像鱼雷的形状，从${his}胸前伸出老远，${he}一动它便可爱地晃来晃去's naked.`);
						} else if (slave.boobs > 250) {
							r.push(`尽管尺寸不大，它们仍呈明显的鱼雷形，向外突出了一段距离 ${his} 胸口。`);
						} else {
							r.push(`They're very minimal.`);
						}
						break;
					case "wide-set":
						if (slave.boobs > 12000) {
							r.push(`They are naturally wide-set, which can be seen in the way they stick out more than a`);
							if (V.showInches === 2) {
								r.push(`yard`);
							} else {
								r.push(`meter`);
							}
							r.push(`to either side of ${him} when ${he}'s face-down.`);
						} else if (slave.boobs > 5000) {
							r.push(`它们是巨大的柔软肉枕，天生的宽间距形状不知怎么使它们在体量巨大的情况下仍不会相碰。`);
						} else if (slave.boobs > 2500) {
							r.push(`它们是柔软血肉构成的圆球，天生的宽间距形状遮蔽了 ${his}`);
							if (hasAnyArms(slave)) {
								r.push(`upper`);
								if (hasBothArms(slave)) {
									r.push(`arms.`);
								} else {
									r.push(`arm.`);
								}
							} else {
								r.push(`arm stumps.`);
							}
							r.push(`尽管尺寸很大，它们自然垂放时却没有天生的乳沟。`);
						} else if (slave.boobs > 1000) {
							r.push(`它们间距宽阔，重量使每个乳头都朝外偏离 ${his} sternum.`);
						} else if (slave.boobs > 500) {
							r.push(`它们间距宽阔，每个乳头都朝外偏离 ${his} sternum.`);
						} else if (slave.boobs > 250) {
							r.push(`They're wide-set, with each nipple pointing somewhat sideways.`);
						} else {
							r.push(`They're very minimal.`);
						}
						break;
					case "saggy":
						if (slave.boobs > 12000) {
							r.push(`它们天生下垂的形态使它们成为一个方便的靠垫，当 ${he}'s face-down, naturally placing ${him} in a kneeling position.`);
						} else if (slave.boobs > 5000) {
							r.push(`它们是大团柔软的肉垫，下垂超过 ${his} navel. ${His} 乳头长在它们的底部，被上方沉重的乳房肉压得朝向地面。`);
						} else if (slave.boobs > 2500) {
							r.push(`它们是柔软的肉球，下垂几乎到 ${his} navel. ${His} 乳头位于其底部，因上方乳房的重量而朝向地面。`);
						} else if (slave.boobs > 1000) {
							r.push(`They're heavy and saggy, pointing ${his} nipples at the ground.`);
						} else if (slave.boobs > 500) {
							r.push(`They're not attractively shaped, with ${his} nipples pointing down.`);
						} else if (slave.boobs > 250) {
							r.push(`They're not attractively shaped, with ${his} nipples pointing down despite ${his} small breasts.`);
						} else {
							r.push(`They're very minimal.`);
						}
						break;
					default:
						if (slave.boobs > 12000) {
							r.push(`They anchor ${him} when ${he}'脸朝下，并在 ${he} 时按住 ${him}'s on ${his} back.`);
						} else if (slave.boobs > 5000) {
							r.push(`它们是巨大的柔软肉垫，被重力以及它们所贴靠的 ${his} 腹部以及彼此之间。`);
						} else if (slave.boobs > 2500) {
							r.push(`它们是柔软的肉球，沉重地压在 ${his} 胸部彼此相碰。`);
						} else if (slave.boobs > 1000) {
							r.push(`它们柔软而圆润，沉重地压在 ${his} 胸部彼此相碰。`);
						} else if (slave.boobs > 500) {
							r.push(`它们又软又好，自然地贴在 ${his} 胸口。`);
						} else if (slave.boobs > 250) {
							r.push(`They're nicely rounded and rest naturally.`);
						} else {
							r.push(`They're very minimal.`);
						}
				}
			}
			if (slave.boobsImplant > 0) {
				if (FutureSocieties.isActive('FSTransformationFetishist')) {
					r.push(`They are about ${Math.floor((slave.boobsImplant / slave.boobs) * 100)}% implant.`);
				}
			}
		}

		if (V.arcologies[0].FSTransformationFetishist > 20) {
			const boobThreshold = FutureSocieties.isActive('FSSlimnessEnthusiast') ? 400 : 600;
			if (slave.boobs >= boobThreshold) {
				if (slave.boobs >= 10000) {
					if (slave.boobsImplant / slave.boobs < .75) {
						r.push(`${His} breasts are <span class="red">disgustingly natural</span> for their size.`);
					} else {
						r.push(`${His} breasts are <span class="green">obviously implants,</span> as they should be.`);
					}
				} else if (slave.boobs >= 2000) {
					if (slave.boobsImplant / slave.boobs < .50) {
						r.push(`${His} breasts are <span class="red">disgustingly natural</span> for their size.`);
					} else {
						r.push(`${His} breasts are <span class="green">obviously implants,</span> as they should be.`);
					}
				} else if (slave.boobs >= 1000) {
					if (slave.boobsImplant / slave.boobs < .25) {
						r.push(`${His} breasts are <span class="red">disgustingly natural</span> for their size.`);
					} else {
						r.push(`${His} breasts are <span class="green">obviously implants,</span> as they should be.`);
					}
				} else {
					if (slave.boobsImplant / slave.boobs < .10) {
						r.push(`${His} breasts are <span class="red">disgustingly natural</span> for their size.`);
					} else {
						r.push(`${His} breasts are <span class="green">obviously implants,</span> as they should be.`);
					}
				}
			}
		}
	}
	return r.join(" ");
};
