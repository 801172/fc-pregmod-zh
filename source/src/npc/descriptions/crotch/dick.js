/**
 * @param {FC.GingeredSlave} slave
 * @param {DescType} [descType=DescType.NORMAL]
 * @param {boolean} [skills=true] If true then we describe how skilled the slave is, otherwise we omit it.
 * @returns {string}
 */
App.Desc.dick = function(slave, descType = DescType.NORMAL, skills = true) {
	const r = [];
	const {
		he, him, his, himself, girl, He, His
	} = getPronouns(slave);
	if (slave.dick > 0) {
		switch (slave.dick) {
			case 10:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`awe-inspiring,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`awe-inspiring`);
					}
					r.push(`阴茎大约有${dickToEitherUnit(slave.dick)}长,`);
				} else {
					r.push(`${He} has an`);
					if (V.seeCircumcision === 1) {
						r.push(`awe-inspiring,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`awe-inspiring`);
					}
					r.push(`penis,`);
				}
				r.push(`现代生长激素治疗的真正杰作，`);
				break;
			case 9:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`monstrous,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`monstrous`);
					}
					if (canAchieveErection(slave)) {
						r.push(`勃起时，阴茎大约有${dickToEitherUnit(slave.dick)}长，`);
					} else {
						r.push(`阴茎大约有${dickToEitherUnit(slave.dick)}长,`);
					}
				} else {
					r.push(`${He} has a`);
					if (V.seeCircumcision === 1) {
						r.push(`monstrous,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`monstrous`);
					}
					r.push(`penis,`);
				}
				r.push(`一件现代药理学的艺术品，`);
				break;
			case 8:
				if (V.showDickCMs === 1) {
					r.push(`${His} truly`);
					if (V.seeCircumcision === 1) {
						r.push(`imposing,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`imposing`);
					}
					if (canAchieveErection(slave)) {
						r.push(`阴茎在勃起时大约 ${dickToEitherUnit(slave.dick)} 长，`);
					} else {
						r.push(`阴茎长度大约为${dickToEitherUnit(slave.dick)}，当它完全勃起时，`);
					}
				} else {
					r.push(`${He} has a truly`);
					if (V.seeCircumcision === 1) {
						r.push(`imposing,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`imposing`);
					}
					r.push(`penis,`);
				}
				r.push(`明显是现代生长激素的产物，`);
				break;
			case 7:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`massive,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`massive`);
					}
					if (canAchieveErection(slave)) {
						r.push(`阴茎在勃起时大约 ${dickToEitherUnit(slave.dick)} 长，`);
					} else {
						r.push(`阴茎长度大约为${dickToEitherUnit(slave.dick)}，当它完全勃起时，`);
					}
				} else {
					r.push(`${He} has a`);
					if (V.seeCircumcision === 1) {
						r.push(`massive,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`massive`);
					}
					r.push(`penis,`);
				}
				r.push(`比阴茎自然生长能达到的尺寸更大，`);
				break;
			case 6:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`enormous,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`enormous`);
					}
					r.push(`penis`);
					if (canAchieveErection(slave)) {
						r.push(`大约${dickToEitherUnit(slave.dick)}长，当`);
					} else {
						r.push(`若真能变成，大约会有${dickToEitherUnit(slave.dick)}长。`);
					}
					r.push(`erect,`);
				} else {
					r.push(`${He} has an`);
					if (V.seeCircumcision === 1) {
						r.push(`enormous,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`enormous`);
					}
					r.push(`penis,`);
				}
				r.push(`足以与世界最大的天然阴茎匹敌，`);
				break;
			case 5:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`huge,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`huge`);
					}
					r.push(`penis`);
					if (canAchieveErection(slave)) {
						r.push(`当长度超过${dickToEitherUnit(slave.dick)}时`);
					} else {
						r.push(`若真能变成，大约会有${dickToEitherUnit(slave.dick)}长。`);
					}
					r.push(`erect,`);
				} else {
					r.push(`${He} has a`);
					if (V.seeCircumcision === 1) {
						r.push(`huge,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`huge`);
					}
					r.push(`penis,`);
				}
				r.push(`大到在性方面带来不便，`);
				break;
			case 4:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`large,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`large`);
					}
					r.push(`penis`);
					if (canAchieveErection(slave)) {
						r.push(`大约${dickToEitherUnit(slave.dick)}长，当`);
					} else {
						r.push(`若真能变成，大约会有${dickToEitherUnit(slave.dick)}长。`);
					}
					r.push(`erect,`);
				} else {
					r.push(`${He} has a`);
					if (V.seeCircumcision === 1) {
						r.push(`large,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`large`);
					}
					r.push(`penis,`);
				}
				r.push(`大到足以成为男性的骄傲，`);
				break;
			case 3:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`average-sized,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`average-sized`);
					}
					r.push(`penis`);
					if (canAchieveErection(slave)) {
						r.push(`大约${dickToEitherUnit(slave.dick)}长，当`);
					} else {
						r.push(`若真能变成，大约会有${dickToEitherUnit(slave.dick)}长。`);
					}
					r.push(`erect,`);
				} else {
					r.push(`${He} has an`);
					if (V.seeCircumcision === 1) {
						r.push(`average-sized,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`average-sized`);
					}
					r.push(`penis,`);
				}
				break;
			case 2:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`small,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`small`);
					}
					r.push(`penis`);
					if (canAchieveErection(slave)) {
						r.push(`大约${dickToEitherUnit(slave.dick)}长，当`);
					} else {
						r.push(`若真能变成，大约会有${dickToEitherUnit(slave.dick)}长。`);
					}
					r.push(`erect,`);
				} else {
					r.push(`${He} has a`);
					if (V.seeCircumcision === 1) {
						r.push(`small,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`small`);
					}
					r.push(`penis,`);
				}
				r.push(`小到足以成为男性的尴尬之源，`);
				break;
			case 1:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					}
					r.push(`micropenis`);
					if (canAchieveErection(slave)) {
						r.push(`当长度小于${dickToEitherUnit(slave.dick)}时`);
					} else {
						r.push(`若能变成，长度将不到${dickToEitherUnit(slave.dick)}`);
					}
					r.push(`erect,`);
				} else {
					r.push(`${He} has`);
					if (V.seeCircumcision === 1) {
						if (slave.foreskin > 0) {
							r.push(`an uncut`);
						} else {
							r.push(`a circumcised`);
						}
					} else {
						r.push(`a`);
					}
					r.push(`micropenis,`);
				}
				break;
			default:
				if (V.showDickCMs === 1) {
					r.push(`${His}`);
					if (V.seeCircumcision === 1) {
						r.push(`mind-shattering,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`mind-shattering`);
					}
					r.push(`阴茎大约有${dickToEitherUnit(slave.dick)}长,`);
				} else {
					r.push(`${He} has a`);
					if (V.seeCircumcision === 1) {
						r.push(`mind-shattering,`);
						if (slave.foreskin > 0) {
							r.push(`uncut`);
						} else {
							r.push(`circumcised`);
						}
					} else {
						r.push(`mind-shattering`);
					}
					r.push(`penis,`);
				}
				r.push(`现代生长激素治疗的真正杰作，`);
				break;
		}

		if (slave.scrotum === 0) {
			if (slave.vagina > -1) {
				r.push(`并且就在 ${his} 阴道上方。`);
			} else {
				r.push(`并且只停留在光滑敏感的皮肤上方，直到`);
				switch (slave.anus) {
					case 0:
						r.push(`${his}处女屁眼那细小的褶皱。`);
						break;
					case 1:
						r.push(`${his} 紧致的小玫瑰花蕾。`);
						break;
					case 2:
						r.push(`由 ${his} 后面的阴道形成的垂直缝隙的底部。`);
						break;
					case 3:
						r.push(`由 ${his} 淫秽的后臀阴道形成的柔软裂口的底部。`);
						break;
					default:
						r.push(`${his}张开的肛门边缘。`);
						break;
				}
			}
		} else {
			switch (slave.balls) {
				case 10:
					r.push(`而且 ${he} 有一对超乎常人的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，近${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 9:
					r.push(`而且 ${he} 有一对泰坦般巨大的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 8:
					r.push(`而且 ${he} 有一对巨大无比的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 7:
					r.push(`而且 ${he} 有一对怪物般巨大的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 6:
					r.push(`而且 ${he} 有一对极其巨大的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 5:
					r.push(`而且 ${he} 有一对硕大的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 4:
					r.push(`并且${he}有一对大的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 3:
					r.push(`而且 ${he} 有一对大小普通的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 2:
					r.push(`而且 ${he} 有一对小巧的`);
					if (V.showDickCMs === 1) {
						r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
					} else {
						r.push(`testicles.`);
					}
					break;
				case 1:
					r.push(`而${his}的睾丸小得已经缩进${his}的腹腔里。`);
					break;
				case 0:
					if (slave.dick === 2) {
						r.push(`而且 ${he} 没有睾丸。`);
					} else if (slave.dick === 1) {
						r.push(`并且 ${he} 缺少睾丸：${his} 的残余阴茎在功能上是一个大而柔软的阴蒂。`);
					} else {
						r.push(`但 ${he} 没有睾丸。`);
					}
					break;
				default:
					r.push(`而${he}有一对肥大、明显不自然的睾丸，`);
					if (V.showDickCMs === 1) {
						r.push(`约${ballsToEitherUnit(slave.balls)}长，`);
					}
					r.push(`现代生长激素治疗的真正杰作。`);
					break;
			}
			if (slave.fuckdoll === 0 && slave.balls > 0 && slave.scrotum > 0) {
				ballsVariant1();
			}
		}

		if (slave.fuckdoll === 0) {
			if (slave.mpreg === 1 && canAchieveErection(slave) && slave.bellyPreg >= 10000 && slave.prostate > 0) {
				r.push(`${His}巨大的怀孕始终压迫着${his}的前列腺，使${him}始终保持勃起并不断流出精液`);
			} else if ((slave.assignment === Job.DAIRY) && (V.dairyStimulatorsSetting > 1) && canAchieveErection(slave)) {
				if (slave.dick > maxErectionSize(slave) + 2) {
					r.push(`${He} 的身体尽管有 dildo 从 ${his} 的肛门喷出的药物，但因为 ${his} 的阴茎太大，所以依旧柔软。`);
					if (V.maxErectionSizeOption === 0) {
						r.push(`才能硬起来。那柔软的怪物`);
					} else {
						r.push(`用于让${his}的身体站立起来。柔软且不成比例大小的`);
					}
					r.push(`怪物的存在只是为了将精液注入收集槽中。`);
				} else if (slave.dick > maxErectionSize(slave)) {
					r.push(`${He}的硬度只有一半，尽管有 dildo 向 ${his} 的肛门喷射药物，而 ${he} 一定感觉非常虚弱，因为即使这样也需要消耗 ${his} 很多血液量。`);
				} else {
					r.push(`由 dildo 射出的药物进入 ${his} 的肛门，使 ${his} 几乎一直处于坚硬状态，只有在射精后 ${him} 才会变软。`);
				}
				r.push(`当你观看时，机器检测到${his}的睾丸已准备好排空。它一直摩擦${his}的屁股，直到精液使从接收器头部延伸出来的透明管道变白，该接收器覆盖着${his}的阴茎。`);
			} else if (slave.chastityPenis === 1) {
				r.push(App.Desc.dickAccessory(slave));
			} else if (slave.drugs === "priapism agents") {
				if (slave.dick > maxErectionSize(slave) + 2) {
					r.push(`${He}的痛苦难以忍受，尽管${his}的阴茎尺寸很大，但已经濒临失去意识，因为要达到这种程度，需要消耗大量${his}的血液体积，这是非常危险的。`);
				} else if (slave.dick > maxErectionSize(slave)) {
					r.push(`${He}的阴茎痛苦地勃起，或者说，以那个尺寸的阴茎而言，已经勃起了，而${he}一定感觉非常虚弱，因为即使如此，也需要大量的${his}血液量。`);
				} else {
					r.push(`${He}的阴茎痛苦地勃起。`);
				}
			} else if (slave.dick > maxErectionSize(slave) + 2) {
				r.push(`${He} 太巨大了，以至于 ${his} 的心血管系统根本无法产生任何勃起的迹象。`);
				if (slave.dick > 8) {
					r.push(`${His} 的阴茎是一个柔软、敏感的巨石`);
					if (slave.dick * 6 > slave.height) {
						r.push(`比${his}的身体还大，`);
					} else if ((slave.dick * 6) > (slave.height / 2)) {
						r.push(`${his}一条腿的粗细，`);
					} else {
						r.push(`${his}一只手臂的粗细，`);
					}
					if (!hasAnyLegs(slave) && ((slave.dick * 6) > (slave.height / 2))) {
						r.push(`或者说，如果 ${he} 拥有其中任何一项的话就会如此。`);
					} else if (!hasAnyArms(slave) && ((slave.dick * 6) <= (slave.height / 2))) {
						r.push(`或者说，如果 ${he} 拥有其中任何一项的话就会如此。`);
					} else {
						r.push(`垂着头`);
						if (hasAnyLegs(slave)) {
							if (slave.dick > 9) {
								r.push(`below`);
							} else if (hasBothLegs(slave)) {
								r.push(`between`);
							} else {
								r.push(`next to`);
							}
							r.push(`${his}`);
							if (hasBothLegs(slave)) {
								r.push(`knees.`);
							} else {
								r.push(`knee.`);
							}
						} else {
							r.push(`far below ${his}`);
							if (isAmputee(slave)) {
								r.push(`limb`);
							} else {
								r.push(`leg`);
							}
							r.push(`less torso.`);
						}
					}
				}
				if (slave.prostate > 2) {
					r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
				} else if (slave.prostate > 1) {
					r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
				}
			} else if (slave.gingering && slave.gingering.type === "vasodilator") {
				r.push(`${He}的阴茎痛苦地勃起。`);
				if (slave.prostate > 2) {
					r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
				} else if (slave.prostate > 1) {
					r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
				}
			} else if ((slave.aphrodisiacs > 1) || (slave.inflationType === "aphrodisiac" && slave.inflation >= 2)) {
				r.push(`这些春药让${his}的阴茎痛苦不堪`);
				if (slave.drugs === "hormone blockers" || !(slave.balls > 0 ? slave.hormoneBalance < 100 : slave.hormoneBalance <= -100) || slave.ballType === "sterile") {
					r.push(`坚硬，尽管 ${his} 通常无法达到勃起。`);
				} else {
					r.push(`硬。`);
				}
				if (slave.prostate > 2) {
					r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
				} else if (slave.prostate > 1) {
					r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
				}
			} else if ((slave.balls > 0) && slave.ballType === "sterile") {
				r.push(`由于 ${he} 已经被化学阉割，${his} 的阴茎变软了。`);
				if (slave.energy > 95) {
					r.push(`${He}如此好色，即便如此，${his}疲软的阴茎顶端仍渗出一滴前列腺液。`);
				}
			} else if (slave.balls === 0) {
				r.push(`自从 ${he}`);
				if (slave.genes === "XY") {
					r.push(`has been gelded,`);
				} else {
					r.push(`lacks testicles,`);
				}
				r.push(`${his} 的鸡软.`);
				if (slave.energy > 95) {
					r.push(`${He}如此好色，即便如此，${his}疲软的阴茎顶端仍渗出一滴前列腺液。`);
				}
			} else if ((slave.dick > 0) && (slave.hormoneBalance >= 100)) {
				r.push(`由于${his}的身体被女性荷尔蒙淹没，${his}的阴茎变得柔软。`);
				if (slave.devotion > 75) {
					r.push(`尽管如此，${he}对你如此忠诚，以至于靠近你都会让${him}性奋。${His}疲软的阴茎尖端渗出一滴前液。`);
				} else if ((slave.drugs === "testicle enhancement") || (slave.drugs === "hyper testicle enhancement")) {
					r.push(`不幸的是，这名可怜的奴隶，${he} 还在服用会导致精液过度分泌的药物。由于 ${his} 的柔软阴茎使得 ${him} 难以正常射精，${he} 几乎因不适而疯狂，${his} 的阴茎头正在不断流出过多的前列腺液。`);
				}
			} else if (slave.dick > maxErectionSize(slave)) {
				if (slave.dick > 6) {
					r.push(`${His} 的阴茎正在试探人类心血管系统能让阴茎勃起的极限：最好的 ${he} 能做到的也只是半硬，软得不足以真正插入任何东西。如果 ${he} 某种方式能完全勃起，实际上 ${he} 能安全插入的孔洞也寥寥无几。`);
				} else {
					r.push(`${His} 的阴茎正在试探 ${his} 心血管系统能维持勃起的极限：${he} 最多只能达到半硬状态，这种硬度不足以真正进行性交。即使 ${he} 某种方式完全勃起，血压的下降也会限制 ${his} 的性能力，无论如何。`);
				}
				if (slave.prostate > 2) {
					r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
				} else if (slave.prostate > 1) {
					r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
				}
			} else if (slave.dick > 1) {
				if (slave.aphrodisiacs > 0 || slave.inflationType === "aphrodisiac") {
					r.push(`这些春药让${his}的阴茎兴奋`);
					if (!canAchieveErection(slave)) {
						r.push(`坚硬，尽管 ${his}通常无法达到勃起`);
					} else {
						r.push(`硬。`);
					}
					if (slave.prostate > 2) {
						r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
					} else if (slave.prostate > 1) {
						r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
					}
				} else if (slave.energy > 95) {
					r.push(`身为花痴，${he} 几乎一直硬着。`);
					if (slave.prostate > 2) {
						r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
					} else if (slave.prostate > 1) {
						r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
					}
				} else if ((slave.fetish === "buttslut") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}大概正在幻想被人操肛门。`);
				} else if ((slave.fetish === "cumslut") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}大概正在幻想被人操脸。`);
				} else if ((slave.fetish === "humiliation") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}大概正在幻想被羞辱。`);
				} else if ((slave.fetish === Fetish.SUBMISSIVE) && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}大概在幻想臣服。`);
				} else if ((slave.fetish === "dom") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}大概正在幻想支配某人。`);
				} else if ((slave.fetish === "masochist") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}大概在幻想疼痛。`);
				} else if ((slave.fetish === "sadist") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}大概正在幻想伤害某人。`);
				} else if ((slave.fetish === "pregnancy") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					if (canGetPregnant(slave, true, true)) {
						r.push(`从 ${he} 有多努力判断`);
						if (slave.prostate > 1) {
							r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
						} else if (slave.prostate > 0) {
							r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
						} else {
							r.push(`is,`);
						}
						r.push(`${he} 大概正在幻想挺着巨大的孕肚。`);
					} else {
						r.push(`从 ${he} 有多努力判断`);
						if (slave.prostate > 1) {
							r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
						} else if (slave.prostate > 0) {
							r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
						} else {
							r.push(`is,`);
						}
						r.push(`${he} 大概正在幻想让别人怀孕。`);
					}
				} else if ((slave.fetish === "boobs") && (slave.fetishStrength > 60) && (slave.fetishKnown === 1)) {
					r.push(`从 ${he} 有多努力判断`);
					if (slave.prostate > 1) {
						r.push(`是，并且从 ${his} 阴茎尖端不断渗出的前液，`);
					} else if (slave.prostate > 0) {
						r.push(`是，并且从 ${his} 阴茎尖端正在形成的一小滴前液，`);
					} else {
						r.push(`is,`);
					}
					r.push(`${he}可能正在幻想胸部。`);
				} else if (slave.devotion > 50) {
					r.push(`作为忠实的性奴隶，${he}毫不费力地让${himself}为${his} ${getWrittenTitle(slave)}保持勃起。`);
					if (slave.prostate > 2) {
						r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
					} else if (slave.prostate > 1) {
						r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
					}
				} else if (slave.devotion > 20) {
					r.push(`作为一只顺从的性奴，${he} 会尽 ${his} 所能保持 ${himself} 的坚硬，以满足 ${his} 的 ${getWrittenTitle(slave)}。`);
					if (slave.prostate > 2) {
						r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum drips from the tip of ${his} cock; ${his} artificially hyperactive prostate keeps ${him} that way.`);
					} else if (slave.prostate > 1) {
						r.push(`${He}的精液在${his}的阴茎尖端形成了一串液体；${his}的人工过度活跃的前列腺让${him}一直处于这种状态。`);
					}
				} else {
					r.push(`从${his}阴茎的柔软程度来看，${he}并不觉得${his}的处境令人兴奋。`);
				}
			} else {
				r.push(`你一眼看不出${he}是硬是软，不过两者大小本来也没差多少。`);
				if (slave.prostate > 2) {
					r.push(`在 ${his} 的裆部上方，由于 ${his} 的前列腺植入物，略微隆起；这种隆起使得 ${his} 的阴茎相比之下看起来更小。`);
				}
			}

			if (!isVirile(slave)) {
				if (slave.vasectomy === 1) {
					r.push(`${He}因为${his}做了输精管切除术，所以射出的精液中没有精子。`);
				} else if (slave.ballType === "sterile") {
					r.push(`${He} 不再产生精子，因此 ${his} 的射精失去了效力。`);
				} else if (slave.pubertyXY !== 1 && slave.balls > 0) {
					r.push(`虽然 ${he} 会射精，但 ${his} 的睾丸尚未成熟到足以为其添加精子。`);
				} else if (slave.prostate > 0) {
					r.push(`${He}没有睾丸，因此${his}的精液天生缺乏活力。`);
				} else {
					r.push(`${He} 既没有睾丸也没有前列腺，所以当 ${he} 达到高潮时，几乎没有什么东西会流出。`);
				}
			}

			if (slave.physicalAge <= 3) {
				if (slave.dick >= 15) {
					if (slave.fuckdoll > 0) {
						r.push(`对于 Fuckdoll 来说，拥有巨大阴茎的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者都有。`);
					} else {
						if (canWalk(slave)) {
							r.push(`${His} 的阴茎非常巨大，以至于 ${him} 难以移动。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它。`);
							} else if (slave.muscles > 30) {
								r.push(`${He} 几乎无法移动 ${his} 的 penis，通常以 ${he} 能想到的任何方式携带它行走。`);
							} else if (slave.muscles > 5) {
								r.push(`${He} 需要帮助才能移动 ${his} 的阴茎，并且每当 ${he} 能够时，都会试图将它放在地上休息。`);
							} else {
								r.push(`${He} 无法自行走到 ${his} 英尺处，且更倾向于保持坐姿，这样 ${his} 巨大的阴茎就不会让 ${him} 那么沉重。`);
							}
						} else {
							r.push(`${His}的阴茎几乎和${his}的躯干一样大，使${him}大约是半个阴茎。`);
						}
						if (slave.dick >= 20) {
							if (V.dickAccessibility === 1) {
								r.push(`幸好对${him}来说，这间顶层公寓已经适应了日常生活的需要，还配有鸡`);
							} else {
								if (descType === DescType.MARKET) {
									r.push(`${He}'ll have`);
								} else {
									r.push(`${He} has`);
								}
								r.push(`住在你的顶层公寓里有些不便，因为这里并不是为有阴茎的${girl}设计的`);
							}
							r.push(`比它们本身还大。`);
						}
					}
				}
			} else { // Below is planned to be split like this: if (slave.physicalAge <= 12) else if (slave.physicalAge > 12)
				if (slave.dick >= 30) {
					if (slave.fuckdoll > 0) {
						r.push(`对于 Fuckdoll 来说，拥有巨大阴茎的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者都有。`);
					} else {
						if (canWalk(slave)) {
							r.push(`${His} 的阴茎非常巨大，以至于 ${him} 难以移动。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它。`);
							} else if (slave.muscles > 30) {
								r.push(`${He} 几乎无法移动 ${his} 的 penis，通常以 ${he} 能想到的任何方式携带它行走。`);
							} else if (slave.muscles > 5) {
								r.push(`${He} 需要帮助才能移动 ${his} 的阴茎，并且每当 ${he} 能够时，都会试图将它放在地上休息。`);
							} else {
								r.push(`${He} 无法自行走到 ${his} 英尺处，且更倾向于保持坐姿，这样 ${his} 巨大的阴茎就不会让 ${him} 那么沉重。`);
							}
						} else {
							r.push(`${His}的阴茎几乎和${his}的躯干一样大，使${him}大约是半个阴茎。`);
						}
						if (slave.dick >= 30) {
							if (V.dickAccessibility === 1) {
								r.push(`幸好对${him}来说，这间顶层公寓已经适应了日常生活的需要，还配有鸡`);
							} else {
								if (descType === DescType.MARKET) {
									r.push(`${He}'ll have`);
								} else {
									r.push(`${He} has`);
								}
								r.push(`在你的顶层公寓里生活很麻烦，因为这里并不是为长着阴茎的${girl}设计的`);
							}
							r.push(`比它们本身还大。`);
						}
					}
				}
			}

			if (slave.balls >= 50) {
				r.push(`${His} 的睾丸又大又敏感，${he} 几乎无法移动而不让一阵战栗顺着 ${his} 的身体蔓延。需要极大的自制力才能避免在各个方向喷射出大量精液。`);
			} else if (slave.balls >= 37) {
				r.push(`${His}持续不断的精液混合前液流在${he}走过的任何地方都留下了一团糟。`);
				if (canAchieveErection(slave)) {
					r.push(`连同${his}的阴茎一起去了`);
					if (hasAnyLegs(slave)) {
						r.push(`and`);
						if (hasBothLegs(slave)) {
							r.push(`legs`);
						} else {
							r.push(`leg`);
						}
					}
					r.push(`每当 ${he} 阴茎勃起时。`);
				} else {
					r.push(`goes.`);
				}
			} else if (slave.balls >= 25) {
				r.push(`从${his}的阴茎尖端流出的持续不断的液体中，现在有一部分变成了白色，这证明了${his}那巨大的睾丸能产生多少精液，以及它们多么渴望释放。`);
			} else if (slave.balls >= 10) {
				r.push(`${He} 精液分泌如此之多，以至于 ${his} 的阴茎无法控制地在 ${he} 走动时不断滴出前列腺液，在 ${him} 身后留下一串水滴。`);
			}

			if (slave.prostate > 2) {
				r.push(`${His}的精液有一种明显的清澈感，因为${his}过度受刺激的前列腺产生了大量前列腺液。`);
			}
			if (isVirile(slave)) {
				if (slave.geneMods.livestock === 1) {
					r.push(`${His} 的精液量 ${slave.prostate < 2 ? "incredibly thick" : "noticeably thicker"}，这要归功于 ${his} 的基因改造。`);
					if (slave.geneMods.aggressiveSperm === 1) {
						r.push(`把它全部射出来也需要费一番力气，这似乎比普通的射精更令人愉悦。${He} 必须格外警惕地在 ${himself} 之后清理干净，以免`);
						if (!V.seePreg) {
							r.push(`如果不看就坐下，你会遭遇一个糟糕的意外。`);
						} else if (canGetPregnant(V.PC) && canImpreg(V.PC, slave) && (V.PC.mpreg === 1 || V.PC.vagina >= 0)) {
							r.push(`你在${he}来过的某个地方坐下，突然发现自己怀上了孩子。`);
						} else {
							r.push(`一团迷失的 ${his} 精液莫名其妙地遇到了一个肥沃的阴道，给你带来一大堆麻烦。`);
						}
						if (V.seePreg && canGetPregnant(slave, !fertKnown(slave)) && canImpreg(slave, slave, !fertKnown(slave)) && (slave.mpreg === 1 || slave.vagina >= 0)) {
							r.push(`有些 ${his} 的精子最终会到达 ${his} 的子宫，因此迟早 ${he} 会怀上 ${his} 自己的孩子。`);
						}
					}
				} else if (slave.geneMods.aggressiveSperm === 1) {
					r.push(`${His} 基因治疗已降低了 ${his} 负荷的密度，但其体积缓慢通过 ${his} 尿道的状况似乎比典型的射精更令人愉悦。${He} 需要格外警惕在 ${himself} 之后进行清洁，以免`);
					if (!V.seePreg) {
						r.push(`如果不看就坐下，你会遭遇一个糟糕的意外。`);
					} else if (canGetPregnant(V.PC) && canImpreg(V.PC, slave) && (V.PC.mpreg === 1 || V.PC.vagina >= 0)) {
						r.push(`你在${he}来过的某个地方坐下，突然发现自己怀上了孩子。`);
					} else {
						r.push(`一团迷失的 ${his} 精液莫名其妙地遇到了一个肥沃的阴道，给你带来一大堆麻烦。`);
					}
					if (V.seePreg && canGetPregnant(slave, !fertKnown(slave)) && canImpreg(slave, slave, !fertKnown(slave)) && (slave.mpreg === 1 || slave.vagina >= 0)) {
						r.push(`有些 ${his} 的精子最终会到达 ${his} 的子宫，因此迟早 ${he} 会怀上 ${his} 自己的孩子。`);
					}
				}
			}

			if (slave.physicalAge <= 3) {
				massiveTesticles1();
			} else if (slave.physicalAge <= 12) {
				if (slave.balls >= 50) {
					if (slave.fuckdoll > 0) {
						r.push(`对于 Fuckdoll 来说，拥有巨大的睾丸所带来的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者兼有。`);
					} else {
						if (canWalk(slave)) {
							r.push(`${His} 的睾丸过于巨大，${him} 移动起来都很困难。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它们。`);
							} else if (slave.muscles > 30) {
								r.push(`${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。`);
							} else if (slave.muscles > 5) {
								r.push(`${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。`);
							} else {
								r.push(`${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。`);
							}
						} else if (canMove(slave)) {
							r.push(`${His} 的睾丸如此巨大，以至于 ${him} 完全难以移动。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，把${his}睾丸拖在${him}身后。`);
							} else if (slave.muscles > 30) {
								r.push(`${He}几乎抬不动${his}的睾丸，而且觉得把它们拖到哪儿都很累。`);
							} else if (slave.muscles > 5) {
								r.push(`${He}需要协助才能让${his}睾丸离开地面，并且只要${he}能做到，就尽量避免移动它们。`);
							} else {
								r.push(`${He}需要帮助才能把${his}的睾丸抬离地面，而且几乎只能勉强把它们拖在${him}身后。`);
							}
						} else if (slave.balls >= 100) {
							r.push(`${His} 的睾丸每个几乎都和${him}一样大，使${him}大部分都是睾丸。`);
						} else {
							r.push(`${His}的每颗睾丸都几乎和${his}的躯干一样大，使${his}的体重有相当一部分是睾丸。`);
						}
						if (slave.balls > 90) {
							if (V.ballsAccessibility === 1) {
								r.push(`对${him}来说幸运的是，顶层公寓已适应日常生活，配有球`);
							} else {
								if (descType === DescType.MARKET) {
									r.push(`${He}'ll have`);
								} else {
									r.push(`${He} has`);
								}
								r.push(`在你的顶层公寓里生活很麻烦，因为这里并不是为长着睾丸的${girl}设计的`);
							}
							r.push(`比标准门道更宽。`);
						}
					}
				}
			} else if (slave.physicalAge > 12) {
				massiveTesticles2();
			}

			if (slave.foreskin > 0) {
				if (slave.foreskin - slave.dick < -1) {
					r.push(`${His}的龟头太大了，不适合${his}的包皮，这可能是因为最近阴茎增长，包皮还没来得及伸展以适应。`);
					if (canAchieveErection(slave) && ((slave.devotion > 20) || (slave.aphrodisiacs > 0) || (slave.gingering && slave.gingering.type === "vasodilator") || (slave.inflationType === "aphrodisiac") || (slave.drugs === "priapism agents"))) {
						r.push(`皮肤被拉伸得不舒服，露出的一点勃起的阴茎头因被挤压得太紧而呈现出愤怒的颜色。`);
					} else if (canAchieveErection(slave)) {
						r.push(`${He} 目前没有勃起，但勃起可能会让 ${him} 非常不舒服。`);
					} else {
						r.push(`幸运的是，对 ${him} 而言，${he} 无法勃起，因此这只会让 ${him} 感到不舒服。`);
					}
				} else if (slave.foreskin - slave.dick === -1) {
					r.push(`${His} 的包皮被 ${his} 的龟头拉伸了，可能是由于最近阴茎增长，它还没来得及适应。`);
					if (canAchieveErection(slave) && ((slave.devotion > 20) || (slave.aphrodisiacs > 0) || (slave.gingering && slave.gingering.type === "vasodilator") || (slave.inflationType === "aphrodisiac") || (slave.drugs === "priapism agents"))) {
						r.push(`${His} 阴茎勃起让那里的皮肤绷紧了。`);
					} else if (canAchieveErection(slave)) {
						r.push(`${He} 目前没有竖起，但勃起可能会让 ${him} 稍微感到不舒服。`);
					} else {
						r.push(`幸运的是，对 ${him} 而言，${he} 无法勃起，所以这种状态看起来只是有些奇怪。`);
					}
				} else if (slave.foreskin - slave.dick === 1) {
					r.push(`${His}的包皮似乎太大了，不适合${his}的阴茎，这可能是由于最近的阴茎萎缩所致。`);
					if (canAchieveErection(slave) && ((slave.devotion > 20) || (slave.aphrodisiacs > 0) || (slave.gingering && slave.gingering.type === "vasodilator") || (slave.inflationType === "aphrodisiac") || (slave.drugs === "priapism agents"))) {
						r.push(`${His} 的 erection 无法完全收回，不过它足够松弛，以至于看起来并不难受。`);
					} else if (canAchieveErection(slave)) {
						r.push(`${He}目前没有竖起，使得${his}的阴茎看起来萎缩了。`);
					} else {
						r.push(`${He}硬不起来，使${his}的龟头看起来干瘪萎缩。`);
					}
				} else if (slave.foreskin - slave.dick > 1) {
					r.push(`${His} 的包皮对 ${his} 的阴茎来说太大了，可能是最近阴茎萎缩导致的。`);
					if (canAchieveErection(slave) && ((slave.devotion > 20) || (slave.aphrodisiacs > 0) || (slave.gingering && slave.gingering.type === "vasodilator") || (slave.inflationType === "aphrodisiac") || (slave.drugs === "priapism agents"))) {
						r.push(`${His}的勃起完全无法收回，尽管它足够松弛，看起来并不难受。但高潮时，很可能会流出一滩液体。`);
					} else if (canAchieveErection(slave)) {
						r.push(`${He} 目前没有勃起，因此多余的皮肤无力地垂落在 ${his} 的龟头下方。`);
					} else {
						r.push(`${He} 无法勃起，因此多余的皮肤无力地垂在 ${his} 龟头旁。`);
					}
				}
			}
			if (slave.dick <= 3) {
				if (slave.balls > 5) {
					r.push(`${His} 的阴茎足够小，以至于在软的时候不会垂到 ${his} 巨大的阴囊底部。`);
				}
			} else if (slave.dick <= 2) {
				if (slave.balls > 4) {
					r.push(`${His}的阴茎太小了，以至于在软的时候，它甚至不会垂到${his}巨大的阴囊底部。`);
				}
			} else if (slave.dick <= 1) {
				if (slave.balls > 3) {
					r.push(`${His}的阴茎太小，几乎无法从${his}丰满的阴囊中突出。`);
				}
			}
		}
	} else if (slave.vagina === -1) {
		// NULL

		if (slave.scrotum === 0) {
			r.push(`${He} has`);
			if (V.seeDicks > 0) {
				r.push(`no penis and`);
			}
			r.push(`没有阴道，只有光滑的${slave.skin}皮肤上一个小小的洞`);
			if (hasAnyLegs(slave)) {
				r.push(`between ${his} 双腿。`);
			} else {
				r.push(`在${his}髋部下方。`);
			}
		} else {
			r.push(`${He} has`);
			if (V.seeDicks > 0) {
				r.push(`no penis and`);
			}
			r.push(`没有阴道，只有一个小小的孔`);
			ballSize();
			if (slave.fuckdoll === 0 && slave.balls > 0 && slave.scrotum > 0) {
				let scrotalFullness = slave.scrotum - slave.balls;
				if (slave.balls > 90) {
					if (scrotalFullness < -1) {
						r.push(`${His}可怜的阴囊被灌得过满，痛苦难当，看起来随时会爆裂。${He}一定时刻都在疼痛中。`);
					} else if (scrotalFullness === -1) {
						r.push(`${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`);
					} else if (scrotalFullness === 0) {
						r.push(`${His}舒适的阴囊让它们能巨大地下垂。`);
						if (hasBothLegs(slave)) {
							r.push(`between ${his} 双腿。`);
						} else {
							r.push(`from ${his}`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso`);
						}
					} else {
						r.push(`它们的重量和体积把${his}的阴囊向下拉扯，以至于它们`);
						if (hasAnyLegs(slave)) {
							r.push(`沿地板拖动`);
						} else {
							r.push(`悬挂在远离${his}的地方`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso`);
						}
					}
				} else if (slave.balls >= 20) {
					if (scrotalFullness < -1) {
						r.push(`${His} 可怜的阴囊被痛苦地撑得又满又紧。${He} 一定处于持续的痛苦中。`);
					} else if (scrotalFullness === -1) {
						r.push(`${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`);
					} else if (scrotalFullness === 0) {
						r.push(`${His}舒适的阴囊让它们能巨大地下垂。`);
						if (hasBothLegs(slave)) {
							r.push(`between ${his} 双腿。`);
						} else {
							r.push(`from ${his}`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso.`);
						}
					} else {
						r.push(`其重量和体型将${his}阴囊向下拉伸，使其垂吊着`);
						if (hasAnyLegs(slave)) {
							r.push(`to ${his}`);
							if (hasBothLegs(slave)) {
								r.push(`knees.`);
							} else {
								r.push(`knee.`);
							}
						} else {
							r.push(`离${his}相当远`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso.`);
						}
					}
				} else if (slave.balls > 5) {
					if (scrotalFullness < -1) {
						r.push(`${His} 可怜的阴囊胀得太满，每一条小血管都清晰可见。${He} 一定痛苦不堪。`);
					} else if (scrotalFullness === -1) {
						r.push(`紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。`);
					} else if (scrotalFullness === 0) {
						r.push(`${His}舒适的阴囊让它们能巨大地下垂。`);
						if (hasBothLegs(slave)) {
							r.push(`between ${his} 双腿。`);
						} else {
							r.push(`from ${his}`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso.`);
						}
					} else {
						r.push(`他们的体重将 ${his} 的阴囊向下拉长了，使其垂荡`);
						if (hasAnyLegs(slave)) {
							r.push(`halfway to ${his}`);
							if (hasBothLegs(slave)) {
								r.push(`knees.`);
							} else {
								r.push(`knee.`);
							}
						} else {
							r.push(`与${his}保持一些距离`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso.`);
						}
					}
				} else if (slave.balls > 3) {
					if (scrotalFullness < -1) {
						r.push(`它们对${his}小小的阴囊来说太大了，阴囊被紧紧绷在每个蛋上。`);
					} else if (scrotalFullness === -1) {
						r.push(`紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。`);
					} else if (scrotalFullness === 0) {
						r.push(`${His}柔软的阴囊让它们舒适地垂放。`);
						if (hasAnyLegs(slave)) {
							r.push(`between ${his}`);
							if (hasBothLegs(slave)) {
								r.push(`双腿。`);
							} else {
								r.push(`leg and stump.`);
							}
						} else {
							r.push(`beneath ${his}`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso.`);
						}
					} else {
						r.push(`${He} 有一个松弛下垂的阴囊，使他们可以晃动`);
						if (hasBothLegs(slave)) {
							r.push(`between ${his} 双腿。`);
						} else {
							r.push(`from ${his}`);
							if (isAmputee(slave)) {
								r.push(`limbless`);
							}
							r.push(`torso.`);
						}
					}
				} else if (slave.balls > 1) {
					if (scrotalFullness < 0) {
						r.push(`它们的阴囊非常紧缩，紧紧包住睾丸，使那里只呈现出一个柔软的小凸起。`);
					} else if (scrotalFullness === 0) {
						r.push(`${His}舒适的小阴囊让它们得以柔软地安放。`);
					} else {
						r.push(`他们几乎被${his}巨大柔软的阴囊吞没，那阴囊因缺乏适当填充而起皱。`);
					}
				} else {
					if (scrotalFullness === 0) {
						r.push(`${He} 有柔软的小小阴囊痕迹。`);
					} else {
						r.push(`他们让${his}的阴囊变得柔软而空荡。`);
					}
				}
			}
			if (slave.physicalAge <= 3) {
				massiveTesticles1();
			} else if (slave.physicalAge <= 12) {
				if (slave.balls >= 50) {
					if (slave.fuckdoll > 0) {
						r.push(`对于 Fuckdoll 来说，拥有巨大的睾丸所带来的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者兼有。`);
					} else {
						if (canWalk(slave)) {
							r.push(`${His} 的睾丸过于巨大，${him} 移动起来都很困难。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它们。`);
							} else if (slave.muscles > 30) {
								r.push(`${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。`);
							} else if (slave.muscles > 5) {
								r.push(`${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。`);
							} else {
								r.push(`${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。`);
							}
						} else if (canMove(slave)) {
							r.push(`${His} 的睾丸如此巨大，以至于 ${him} 完全难以移动。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，把${his}睾丸拖在${him}身后。`);
							} else if (slave.muscles > 30) {
								r.push(`${He}几乎抬不动${his}的睾丸，而且觉得把它们拖到哪儿都很累。`);
							} else if (slave.muscles > 5) {
								r.push(`${He}需要协助才能让${his}睾丸离开地面，并且只要${he}能做到，就尽量避免移动它们。`);
							} else {
								r.push(`${He}需要帮助才能把${his}的睾丸抬离地面，而且几乎只能勉强把它们拖在${him}身后。`);
							}
						} else if (slave.balls >= 100) {
							r.push(`${His}的睾丸每个都几乎和${him}一样大，让${him}差不多主要就是睾丸了。`);
						} else {
							r.push(`${His}的睾丸每个几乎和${his}的躯干一样大，使${him}身体大部分都是睾丸。`);
						}
						if (slave.balls > 90) {
							if (V.ballsAccessibility === 1) {
								r.push(`对${him}来说幸运的是，顶层公寓已适应日常生活，配有球`);
							} else {
								if (descType === DescType.MARKET) {
									r.push(`${He}'ll have`);
								} else {
									r.push(`${He} has`);
								}
								r.push(`住在你的顶层公寓里有些不便，因为这里并不是为有睾丸的${girl}设计的`);
							}
							r.push(`比标准门道更宽。`);
						}
					}
				}
			} else if (slave.physicalAge > 12) {
				massiveTesticles2();
			}
			if (slave.prostate > 2) {
				r.push(`${his}胯部上方因${his}的前列腺植入物而微微隆起。一股前列腺液不断从洞口滴流而出；${his}人工过度活跃的前列腺让${him}一直如此。`);
			} else if (slave.prostate > 1) {
				r.push(`${He}的洞口挂着一串前列腺液；${his}人为过度活跃的前列腺让${him}一直如此。`);
			}
			if (slave.aphrodisiacs > 0 || slave.inflationType === "aphrodisiac") {
				r.push(`春药让${him}欲火焚身，以至于有`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`少量前列腺液凝结在`);
				}
				r.push(`the hole.`);
			} else if (slave.energy > 95) {
				r.push(`作为一个性瘾者，${he} 几乎总是有一个`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`the hole.`);
			} else if (slave.fetishKnown === 0) {
				// TODO: write me
			} else if (slave.fetishStrength <= 60) {
				// TODO: write me
			} else if (slave.fetish === "buttslut") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着被肛交。`);
			} else if (slave.fetish === "cumslut") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着被操嘴。`);
			} else if (slave.fetish === "humiliation") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着被羞辱。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 可能正在幻想臣服。`);
			} else if (slave.fetish === "dom") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着支配某人。`);
			} else if (slave.fetish === "masochist") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 可能正在幻想疼痛。`);
			} else if (slave.fetish === "sadist") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着伤害某人。`);
			} else if (slave.fetish === "pregnancy") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he}大概正幻想着让某个人怀孕。`);
			} else if (slave.fetish === "boobs") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`这个洞，${he}大概在幻想胸部。`);
			}
			if (slave.prostate > 2) {
				r.push(`这个洞通常几乎看不见，当${he}达到高潮并从这里射出大量 cumshot 时，这令人完全震惊。`);
			} else if (slave.balls !== 0) {
				r.push(`这个洞通常几乎看不见，当${he}高潮并从这里射精时，会让人感到非常惊讶。`);
			} else if (slave.prostate !== 0) {
				r.push(`这个洞通常几乎看不见，不过当${he}达到高潮时，它会渗出一些水样的液体。`);
			}
			if (slave.balls >= 50) {
				r.push(`${His} 的睾丸又大又敏感，以至于 ${he} 几乎无法移动而不停下来让寒意顺着 ${his} 身体蔓延。需要极大的控制力才能避免将内容物以大股喷射到 ${his} 的睾丸上。`);
			} else if (slave.balls >= 37) {
				r.push(`${His}持续不断的精液混合的前列腺液从 ${his}的睾丸流下，在 ${he}走动时到处留下污渍。`);
			} else if (slave.balls >= 25) {
				r.push(`从洞中不断流出的液体中，现在有一部分变白了，这是对${his}巨大睾丸产生大量精液以及它们渴望释放的证明。`);
			} else if (slave.balls >= 10) {
				r.push(`${He} 精液分泌如此之多，以至于 ${his} 的阴茎无法控制地在 ${he} 走动时不断滴出前列腺液，在 ${him} 身后留下一串水滴。`);
			}
			if (slave.prostate > 2) {
				r.push(`${His}的精液有一种明显的清澈感，因为${his}过度受刺激的前列腺产生了大量前列腺液。`);
			}
			if (isVirile(slave)) {
				if (slave.geneMods.livestock === 1) {
					r.push(`${His} 的精液量 ${slave.prostate < 2 ? "incredibly thick" : "noticeably thicker"}，这要归功于 ${his} 的基因改造。`);
					if (slave.geneMods.aggressiveSperm === 1) {
						r.push(`把它全部射出来也需要费一番力气，这似乎比普通的射精更令人愉悦。${He} 必须格外警惕地在 ${himself} 之后清理干净，以免`);
						if (!V.seePreg) {
							r.push(`如果不看就坐下，你会遭遇一个糟糕的意外。`);
						} else if (canGetPregnant(V.PC) && canImpreg(V.PC, slave) && (V.PC.mpreg === 1 || V.PC.vagina >= 0)) {
							r.push(`你在${he}来过的某个地方坐下，突然发现自己怀上了孩子。`);
						} else {
							r.push(`一团迷失的 ${his} 精液莫名其妙地遇到了一个肥沃的阴道，给你带来一大堆麻烦。`);
						}
						if (V.seePreg && canGetPregnant(slave, !fertKnown(slave)) && canImpreg(slave, slave, !fertKnown(slave)) && (slave.mpreg === 1 || slave.vagina >= 0)) {
							r.push(`有些 ${his} 的精子最终会到达 ${his} 的子宫，因此迟早 ${he} 会怀上 ${his} 自己的孩子。`);
						}
					}
				} else if (slave.geneMods.aggressiveSperm === 1) {
					r.push(`${His} 基因治疗已降低了 ${his} 负荷的密度，但其体积缓慢通过 ${his} 尿道的状况似乎比典型的射精更令人愉悦。${He} 需要格外警惕在 ${himself} 之后进行清洁，以免`);
					if (!V.seePreg) {
						r.push(`如果不看就坐下，你会遭遇一个糟糕的意外。`);
					} else if (canGetPregnant(V.PC) && canImpreg(V.PC, slave) && (V.PC.mpreg === 1 || V.PC.vagina >= 0)) {
						r.push(`你在${he}来过的某个地方坐下，突然发现自己怀上了孩子。`);
					} else {
						r.push(`一团迷失的 ${his} 精液莫名其妙地遇到了一个肥沃的阴道，给你带来一大堆麻烦。`);
					}
					if (V.seePreg && canGetPregnant(slave, !fertKnown(slave)) && canFemImpreg(slave, slave, !fertKnown(slave)) && (slave.mpreg === 1 || slave.vagina >= 0)) {
						r.push(`有些 ${his} 的精子最终会到达 ${his} 的子宫，因此迟早 ${he} 会怀上 ${his} 自己的孩子。`);
					}
				}
			}
			if (!isVirile(slave)) {
				if (slave.vasectomy === 1) {
					r.push(`${He}因为${his}做了输精管切除术，所以射出的精液中没有精子。`);
				} else if (slave.ballType === "sterile") {
					r.push(`${He} 不再产生精子，因此 ${his} 的射精失去了效力。`);
				} else if (slave.pubertyXY !== 1) {
					r.push(`虽然 ${he} 会射精，但 ${his} 的睾丸尚未成熟到足以为其添加精子。`);
				}
			}
		}
	} else if (slave.balls > 0) {
		// vagina + balls

		if (slave.scrotum !== 0) {
			r.push(`${He}没有阴茎，只有一个小小的孔在`);
			ballSize();
			if (slave.fuckdoll === 0 && slave.balls > 0 && slave.scrotum > 0) {
				ballsVariant1();
			}
			if (slave.physicalAge <= 3) {
				massiveTesticles1();
			} else if (slave.physicalAge <= 12) {
				if (slave.balls >= 50) {
					if (slave.fuckdoll > 0) {
						r.push(`对于 Fuckdoll 来说，拥有巨大的睾丸所带来的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者兼有。`);
					} else {
						if (canWalk(slave)) {
							r.push(`${His} 的睾丸过于巨大，${him} 移动起来都很困难。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它们。`);
							} else if (slave.muscles > 30) {
								r.push(`${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。`);
							} else if (slave.muscles > 5) {
								r.push(`${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。`);
							} else {
								r.push(`${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。`);
							}
						} else if (canMove(slave)) {
							r.push(`${His} 的睾丸如此巨大，以至于 ${him} 完全难以移动。`);
							if (slave.muscles > 95) {
								r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，把${his}睾丸拖在${him}身后。`);
							} else if (slave.muscles > 30) {
								r.push(`${He}几乎抬不动${his}的睾丸，而且觉得把它们拖到哪儿都很累。`);
							} else if (slave.muscles > 5) {
								r.push(`${He}需要协助才能让${his}睾丸离开地面，并且只要${he}能做到，就尽量避免移动它们。`);
							} else {
								r.push(`${He}需要帮助才能把${his}的睾丸抬离地面，而且几乎只能勉强把它们拖在${him}身后。`);
							}
						} else if (slave.balls >= 100) {
							r.push(`${His} 的睾丸每个几乎都和${him}一样大，使${him}大部分都是睾丸。`);
						} else {
							r.push(`${His}的睾丸每个都几乎和${his}躯干一样大，使${him}主要都是睾丸。`);
						}
						if (slave.balls > 90) {
							if (V.ballsAccessibility === 1) {
								r.push(`对${him}来说幸运的是，顶层公寓已适应日常生活，配有球`);
							} else {
								if (descType === DescType.MARKET) {
									r.push(`${He}'ll have`);
								} else {
									r.push(`${He} has`);
								}
								r.push(`在你的顶层公寓里生活很麻烦，因为这里并不是为长着睾丸的${girl}设计的`);
							}
							r.push(`比标准门道更宽。`);
						}
					}
				}
			} else if (slave.physicalAge > 12) {
				massiveTesticles2();
			}
			if (slave.prostate > 2) {
				r.push(`The area above ${his} 胯部微微隆起，源于 ${his} prostate implant. A constant dribble of precum streams from the hole and down ${his} testicles; ${his} artificially hyperactive prostate keeps ${him} that way.`);
			} else if (slave.prostate > 1) {
				r.push(`${He}的洞口垂下一串前液，淌到${his}的睾丸上；${his}人为过度活跃的前列腺让${him}一直如此。`);
			}
			if (slave.aphrodisiacs > 0 || slave.inflationType === "aphrodisiac") {
				r.push(`春药让${him}欲火焚身，以至于有`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`少量前列腺液凝结在`);
				}
				r.push(`the hole.`);
			} else if (slave.energy > 95) {
				r.push(`作为一个性瘾者，${he} 几乎总是有一个`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`the hole.`);
			} else if (slave.fetishKnown === 0) {
				// TODO: write me
			} else if (slave.fetishStrength <= 60) {
				// TODO: write me
			} else if (slave.fetish === "buttslut") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着被肛交。`);
			} else if (slave.fetish === "cumslut") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着被操嘴。`);
			} else if (slave.fetish === "humiliation") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着被羞辱。`);
			} else if (slave.fetish === Fetish.SUBMISSIVE) {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 可能正在幻想臣服。`);
			} else if (slave.fetish === "dom") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着支配某人。`);
			} else if (slave.fetish === "masochist") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 可能正在幻想疼痛。`);
			} else if (slave.fetish === "sadist") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he} 大概正幻想着伤害某人。`);
			} else if (slave.fetish === "pregnancy") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`那个洞，${he}大概正幻想着让某个人怀孕。`);
			} else if (slave.fetish === "boobs") {
				r.push(`Judging by the`);
				if (slave.prostate > 1) {
					r.push(`不断有前列腺液从`);
				} else {
					r.push(`一小滴前液正凝在`);
				}
				r.push(`这个洞，${he}大概在幻想胸部。`);
			}
			if (slave.prostate > 2) {
				r.push(`这个洞通常几乎看不见，当${he}达到高潮并从这里射出大量 cumshot 时，这令人完全震惊。`);
			} else if (slave.balls !== 0) {
				r.push(`这个洞通常几乎看不见，当${he}高潮并从这里射精时，会让人感到非常惊讶。`);
			} else if (slave.prostate !== 0) {
				r.push(`这个洞通常几乎看不见，不过当${he}达到高潮时，它会渗出一些水样的液体。`);
			}
			if (slave.balls >= 50) {
				r.push(`${His} 的睾丸又大又敏感，以至于 ${he} 几乎无法移动而不停下来让寒意顺着 ${his} 身体蔓延。需要极大的控制力才能避免将内容物以大股喷射到 ${his} 的睾丸上。`);
			} else if (slave.balls >= 37) {
				r.push(`${His}持续不断的精液混合的前列腺液从 ${his}的睾丸流下，在 ${he}走动时到处留下污渍。`);
			} else if (slave.balls >= 25) {
				r.push(`从洞中不断流出的液体中，现在有一部分变白了，这是对${his}巨大睾丸产生大量精液以及它们渴望释放的证明。`);
			} else if (slave.balls >= 10) {
				r.push(`${He} 精液分泌如此之多，以至于 ${his} 的阴茎无法控制地在 ${he} 走动时不断滴出前列腺液，在 ${him} 身后留下一串水滴。`);
			}
			if (slave.prostate > 2) {
				r.push(`${His}的精液有一种明显的清澈感，因为${his}过度受刺激的前列腺产生了大量前列腺液。`);
			}
			if (isVirile(slave)) {
				if (slave.geneMods.livestock === 1) {
					r.push(`${His} 的精液量 ${slave.prostate < 2 ? "incredibly thick" : "noticeably thicker"}，这要归功于 ${his} 的基因改造。`);
					if (slave.geneMods.aggressiveSperm === 1) {
						r.push(`把它全部射出来也需要费一番力气，这似乎比普通的射精更令人愉悦。${He} 必须格外警惕地在 ${himself} 之后清理干净，以免`);
						if (!V.seePreg) {
							r.push(`如果不看就坐下，你会遭遇一个糟糕的意外。`);
						} else if (canGetPregnant(V.PC) && canImpreg(V.PC, slave) && (V.PC.mpreg === 1 || V.PC.vagina >= 0)) {
							r.push(`你在${he}来过的某个地方坐下，突然发现自己怀上了孩子。`);
						} else {
							r.push(`一团迷失的 ${his} 精液莫名其妙地遇到了一个肥沃的阴道，给你带来一大堆麻烦。`);
						}
						if (V.seePreg && canGetPregnant(slave, !fertKnown(slave)) && canImpreg(slave, slave, !fertKnown(slave)) && (slave.mpreg === 1 || slave.vagina >= 0)) {
							r.push(`有些 ${his} 的精子最终会到达 ${his} 的子宫，因此迟早 ${he} 会怀上 ${his} 自己的孩子。`);
						}
					}
				} else if (slave.geneMods.aggressiveSperm === 1) {
					r.push(`${His} 基因治疗已降低了 ${his} 负荷的密度，但其体积缓慢通过 ${his} 尿道的状况似乎比典型的射精更令人愉悦。${He} 需要格外警惕在 ${himself} 之后进行清洁，以免`);
					if (!V.seePreg) {
						r.push(`如果不看就坐下，你会遭遇一个糟糕的意外。`);
					} else if (canGetPregnant(V.PC) && canImpreg(V.PC, slave) && (V.PC.mpreg === 1 || V.PC.vagina >= 0)) {
						r.push(`你在${he}来过的某个地方坐下，突然发现自己怀上了孩子。`);
					} else {
						r.push(`一团迷失的 ${his} 精液莫名其妙地遇到了一个肥沃的阴道，给你带来一大堆麻烦。`);
					}
					if (V.seePreg && canGetPregnant(slave, !fertKnown(slave)) && canFemImpreg(slave, slave, !fertKnown(slave)) && (slave.mpreg === 1 || slave.vagina >= 0)) {
						r.push(`由于每次 ${he} 射精时，一些 ${his} 的精子会渗入到 ${his} 的阴道中，迟早 ${he} 会怀上 ${his} 自己的孩子。`);
					}
				}
			}
		} else {
			if (slave.prostate > 2) {
				r.push(`由于 ${his} 前列腺植入物，${his} 胯部上方的区域微微隆起。`);
			}
		}
	}

	if (slave.prostate === 0) {
		if (slave.dick > 0 || slave.balls > 0) {
			if (slave.genes === "XY") {
				r.push(`虽然外表看不出来，但 ${his} 的前列腺已被切除，`);
			} else {
				r.push(`${He} 没有前列腺，`);
			}
			r.push(`使 ${his} 的射精次数减少`);
			if (slave.anus !== 0) {
				r.push(`身体并减少在肛交过程中${he}感受到的刺激。`);
			} else {
				r.push(`身体。`);
			}
		}
	}

	r.push(App.Desc.mods(slave, "dick"));
	if (skills) {
		penetrativeSkillDesc();
	}

	return r.join(" ");

	function ballsVariant1() {
		const scrotalFullness = slave.scrotum - slave.balls;
		if (slave.balls > 90) {
			if (scrotalFullness < -1) {
				r.push(`${His}可怜的阴囊被灌得过满，痛苦难当，看起来随时会爆裂。${He}一定时刻都在疼痛中。`);
			} else if (scrotalFullness === -1) {
				r.push(`${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`);
			} else if (scrotalFullness === 0) {
				r.push(`${His}舒适的阴囊让它们能巨大地下垂。`);
				if (hasBothLegs(slave)) {
					r.push(`between ${his} 双腿。`);
				} else {
					r.push(`from ${his}`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			} else {
				r.push(`它们的重量和体积把${his}的阴囊向下拉扯，以至于它们`);
				if (hasAnyLegs(slave)) {
					r.push(`沿地板拖动。`);
				} else {
					r.push(`悬挂在远离${his}的地方`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			}
		} else if (slave.balls >= 20) {
			if (scrotalFullness < -1) {
				r.push(`${His} 可怜的阴囊被痛苦地撑得又满又紧。${He} 一定处于持续的痛苦中。`);
			} else if (scrotalFullness === -1) {
				r.push(`${His}可怜的阴囊被灌得太满，每一根细小的血管都清晰可见。${He}一定时刻都在不适中。`);
			} else if (scrotalFullness === 0) {
				r.push(`${His}舒适的阴囊让它们能巨大地下垂。`);
				if (hasBothLegs(slave)) {
					r.push(`between ${his} 双腿。`);
				} else {
					r.push(`from ${his}`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			} else {
				r.push(`其重量和体型将${his}阴囊向下拉伸，使其垂吊着`);
				if (hasAnyLegs(slave)) {
					r.push(`to ${his}`);
					if (hasBothLegs(slave)) {
						r.push(`knees.`);
					} else {
						r.push(`knee.`);
					}
				} else {
					r.push(`离${his}相当远`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			}
		} else if (slave.balls > 5) {
			if (scrotalFullness < -1) {
				r.push(`${His} 可怜的阴囊胀得太满，每一条小血管都清晰可见。${He} 一定痛苦不堪。`);
			} else if (scrotalFullness === -1) {
				r.push(`紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。`);
			} else if (scrotalFullness === 0) {
				r.push(`${His}舒适的阴囊让它们能巨大地下垂。`);
				if (hasBothLegs(slave)) {
					r.push(`between ${his} 双腿。`);
				} else {
					r.push(`from ${his}`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			} else {
				r.push(`他们的体重将 ${his} 的阴囊向下拉长了，使其垂荡`);
				if (hasAnyLegs(slave)) {
					r.push(`halfway to ${his}`);
					if (hasBothLegs(slave)) {
						r.push(`knees.`);
					} else {
						r.push(`knee.`);
					}
				} else {
					r.push(`与${his}保持一些距离`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			}
		} else if (slave.balls > 3) {
			if (scrotalFullness < -1) {
				r.push(`它们对${his}小小的阴囊来说太大了，阴囊被紧紧绷在每个蛋上。`);
			} else if (scrotalFullness === -1) {
				r.push(`紧绷的阴囊将它们固定在${his}根部，几乎不允许它们活动。`);
			} else if (scrotalFullness === 0) {
				r.push(`${His}柔软的阴囊让它们舒适地垂放。`);
				if (hasBothLegs(slave)) {
					r.push(`between ${his} 双腿。`);
				} else {
					r.push(`beneath ${his}`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			} else {
				r.push(`${He} 有一个松弛下垂的阴囊，使他们可以晃动`);
				if (hasBothLegs(slave)) {
					r.push(`between ${his} 双腿。`);
				} else {
					r.push(`from ${his}`);
					if (isAmputee(slave)) {
						r.push(`limbless`);
					}
					r.push(`torso.`);
				}
			}
		} else if (slave.balls > 1) {
			if (scrotalFullness < 0) {
				r.push(`它们的阴囊非常紧缩，紧紧包住睾丸，使那里只呈现出一个柔软的小凸起。`);
			} else if (scrotalFullness === 0) {
				r.push(`${His}舒适的小阴囊让它们得以柔软地安放。`);
			} else {
				r.push(`他们几乎被${his}巨大柔软的阴囊吞没，那阴囊因缺乏适当填充而起皱。`);
			}
		} else {
			if (scrotalFullness === 0) {
				r.push(`${He} 有柔软的小小阴囊痕迹。`);
			} else {
				r.push(`他们让${his}的阴囊变得柔软而空荡。`);
			}
		}
	}

	function massiveTesticles1() {
		if (slave.balls >= 25) {
			if (slave.fuckdoll > 0) {
				r.push(`对于 Fuckdoll 来说，拥有巨大的睾丸所带来的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者兼有。`);
			} else {
				if (canWalk(slave)) {
					r.push(`${His} 的睾丸过于巨大，${him} 移动起来都很困难。`);
					if (slave.muscles > 95) {
						r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它们。`);
					} else if (slave.muscles > 30) {
						r.push(`${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。`);
					} else if (slave.muscles > 5) {
						r.push(`${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。`);
					} else {
						r.push(`${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。`);
					}
				} else if (canMove(slave)) {
					r.push(`${His} 的睾丸如此巨大，以至于 ${him} 完全难以移动。`);
					if (slave.muscles > 95) {
						r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，把${his}睾丸拖在${him}身后。`);
					} else if (slave.muscles > 30) {
						r.push(`${He}几乎抬不动${his}的睾丸，而且觉得把它们拖到哪儿都很累。`);
					} else if (slave.muscles > 5) {
						r.push(`${He}需要协助才能让${his}睾丸离开地面，并且只要${he}能做到，就尽量避免移动它们。`);
					} else {
						r.push(`${He}需要帮助才能把${his}的睾丸抬离地面，而且几乎只能勉强把它们拖在${him}身后。`);
					}
				} else if (slave.balls >= 100) {
					r.push(`${His}的每个睾丸都使${him}相形见绌，让${him}几乎全是睾丸。`);
				} else {
					r.push(`${His} 的每颗睾丸都比 ${his} 的躯干还大，使 ${him} 几乎完全由睾丸构成。`);
				}
				if (slave.balls > 90) {
					if (V.ballsAccessibility === 1) {
						r.push(`对${him}来说幸运的是，顶层公寓已适应日常生活，配有球`);
					} else {
						if (descType === DescType.MARKET) {
							r.push(`${He}'ll have`);
						} else {
							r.push(`${He} has`);
						}
						r.push(`在你的顶层公寓里生活很麻烦，因为这里并不是为长着睾丸的${girl}设计的`);
					}
					r.push(`比标准门道更宽。`);
				}
			}
		}
	}

	function massiveTesticles2() {
		if (slave.balls > 70) {
			if (slave.fuckdoll > 0) {
				r.push(`对于 Fuckdoll 来说，拥有巨大的睾丸所带来的困难大大减少，因为 ${he} 几乎总是被束缚、静止不动，或者两者兼有。`);
			} else {
				if (canWalk(slave)) {
					r.push(`${His} 的睾丸过于巨大，${him} 移动起来都很困难。`);
					if (slave.muscles > 95) {
						r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，用${his}手臂支撑着它们。`);
					} else if (slave.muscles > 30) {
						r.push(`${He}几乎无法独自靠${his}双脚站稳，通常走路时只能以${he}所能的任何方式托着${his}睾丸。`);
					} else if (slave.muscles > 5) {
						r.push(`${He}需要搀扶才能站到${his}双脚上，只要${he}做得到，就会尽量把${his}巨大的睾丸搁在地上。`);
					} else {
						r.push(`${He} 无法独自用 ${his} 双脚站起，更愿意保持坐着，这样 ${his} 巨大的睾丸就不会把 ${him} 压得那么沉。`);
					}
				} else if (canMove(slave)) {
					r.push(`${His} 的睾丸如此巨大，以至于 ${him} 完全难以移动。`);
					if (slave.muscles > 95) {
						r.push(`不过，${he}体格如此强壮，${he}费点力气还是能应付，把${his}睾丸拖在${him}身后。`);
					} else if (slave.muscles > 30) {
						r.push(`${He}几乎抬不动${his}的睾丸，而且觉得把它们拖到哪儿都很累。`);
					} else if (slave.muscles > 5) {
						r.push(`${He}需要协助才能让${his}睾丸离开地面，并且只要${he}能做到，就尽量避免移动它们。`);
					} else {
						r.push(`${He}需要帮助才能把${his}的睾丸抬离地面，而且几乎只能勉强把它们拖在${him}身后。`);
					}
				} else if (slave.balls >= 100) {
					r.push(`合起来，${his} 的睾丸几乎和 ${him} 一样大，使 ${him} 大约有半个睾丸大。`);
				} else {
					r.push(`合在一起，${his}的睾丸几乎和${his}的躯干一样大，使${him}大约只有半个睾丸大小。`);
				}
				if (slave.balls > 90) {
					if (V.ballsAccessibility === 1) {
						r.push(`对${him}来说幸运的是，顶层公寓已适应日常生活，配有球`);
					} else {
						if (descType === DescType.MARKET) {
							r.push(`${He}'ll have`);
						} else {
							r.push(`${He} has`);
						}
						r.push(`在你的顶层公寓里生活很麻烦，因为这里并不是为长着睾丸的${girl}设计的`);
					}
					r.push(`比标准门道更宽。`);
				}
			}
		}
	}

	function ballSize() {
		switch (slave.balls) {
			case 0:
				r.push(`光滑的${slave.skin}皮肤。`);
				break;
			case 1:
				r.push(`阴囊只留下一丝柔软的痕迹，因为${his}的睾丸太小，已经缩回${his}的腹腔里。`);
				break;
			case 2:
				r.push(`a small pair of`);
				if (V.showDickCMs === 1) {
					r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
				} else {
					r.push(`testicles.`);
				}
				break;
			case 3:
				r.push(`an average pair of`);
				if (V.showDickCMs === 1) {
					r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
				} else {
					r.push(`testicles.`);
				}
				break;
			case 4:
				r.push(`a big pair of`);
				if (V.showDickCMs === 1) {
					r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
				} else {
					r.push(`testicles.`);
				}
				break;
			case 5:
				r.push(`a huge pair of`);
				if (V.showDickCMs === 1) {
					r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
				} else {
					r.push(`testicles.`);
				}
				break;
			case 6:
				r.push(`一对巨大且明显不自然的`);
				if (V.showDickCMs === 1) {
					r.push(`睾丸，约${ballsToEitherUnit(slave.balls)}长。`);
				} else {
					r.push(`testicles.`);
				}
				break;
			default:
				r.push(`一对肥大、明显不自然的睾丸，`);
				if (V.showDickCMs === 1) {
					r.push(`约${ballsToEitherUnit(slave.balls)}长，`);
				}
				r.push(`现代生长激素治疗的真正杰作。`);
				break;
		}
	}

	function penetrativeSkillDesc() {
		if (slave.fuckdoll > 0) {
			if (canPenetrate(slave) && (V.policies.sexualOpenness || slave.toyHole === "dick")) {
				if (V.PC.vagina > 0 || V.PC.anus > 0) {
					r.push(`Riding`);
				} else {
					r.push(`Playing with`);
				}
				r.push(`${his} dick`);
				if (slave.fuckdoll <= 65) { // 55?
					r.push(`大多结果是你做了所有的工作，前提是${he}还能保持勃起。`);
				} else {
					r.push(`为使用者提供多种速度和体位选择，持久不衰。`);
				}
			}
		} else if (slave.dick > 0 && canPenetrate(slave)) { // penetrative skill description for clit is in vagina.js
			if (slave.skill.penetrative >= 100) {
				r.push(`${He} <span class="skill">是插入性爱大师。</span>`);
			} else if (slave.skill.penetrative > 60) {
				r.push(`${He} 是<span class="skill">插入式性行为方面的高手。</span>`);
			} else if (slave.skill.penetrative > 30) {
				r.push(`${He} <span class="skill">擅长插入他人。</span>`);
			} else if (slave.skill.penetrative > 10) {
				if (canPenetrate(slave) || slave.clit >= 3 || penetrativeSocialUse(slave) >= 40) {
					r.push(`${He} <span class="skill">能够进行基本的插入式性行为。</span>`);
				}
			} else {
				if (canPenetrate(slave)) {
					r.push(`${He}不擅长用${his}的阴茎进行插入。`);
				} else if (penetrativeSocialUse(slave) >= 40) {
					r.push(`${He}对如何进行插入式性交一无所知。`);
				}
			}
		} else if ((slave.vagina === -1 && penetrativeSocialUse(slave) >= 40) || slave.dick > 0) {
			if (slave.skill.penetrative >= 100) {
				r.push(`${He} <span class="skill">是插入性爱大师</span>`);
			} else if (slave.skill.penetrative > 60) {
				r.push(`${He} 是<span class="skill">插入式性行为方面的高手</span>`);
			} else if (slave.skill.penetrative > 30) {
				r.push(`${He} <span class="skill">擅长插入他人</span>`);
			} else if (slave.skill.penetrative > 10) {
				r.push(`${He} <span class="skill">能够进行基本的插入式性行为</span>`);
			} else {
				r.push(`${He}完全不懂如何插入他人`);
			}
			r.push(`使用玩具${hasAnyArms(slave) ? ` or ${his} fingers` : ""}.`);
		}
	}
};
