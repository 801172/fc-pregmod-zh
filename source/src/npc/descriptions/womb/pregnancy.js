/**
 * @param {FC.SlaveState} slave
 * @param {DescType} [descType=DescType.NORMAL]
 * @returns {string}
 */
App.Desc.pregnancy = function(slave, descType = DescType.NORMAL) {
	const r = [];
	const {
		he, him, his, himself, He, His
	} = getPronouns(slave);
	let daddy;
	if (slave.pregSource > 0) {
		const lsd = findFather(slave.pregSource);
		if (lsd) {
			daddy = SlaveFullName(lsd);
		} else {
			daddy = "partner";
		}
	} else if (slave.pregSource in V.missingTable && V.showMissingSlaves) {
		daddy = V.missingTable[slave.pregSource].fullName;
	}

	if (slave.preg === -2 && slave.vagina < 0 && slave.mpreg === 0) {
		// TODO: write me
	} else if ((slave.preg <= -3) && (slave.ovaries === 1 || slave.mpreg === 1)) {
		r.push(`${He} is sterilized.`);
	} else if ((slave.preg <= -2) && (slave.ovaries === 1 || slave.mpreg === 1)) {
		r.push(`${He} is sterile.`);
	} else if ((slave.pregWeek < 0) && (slave.ovaries === 1 || slave.mpreg === 1)) {
		r.push(`${He} 正在从${his}最近的怀孕中恢复。`);
	} else if (slave.preg === 0 && slave.vagina > -1) {
		if (slave.readyOva > 30) {
			r.push(`${His}下腹部明显肿胀，${his}乳房更大且更敏感，${his}阴部肿胀并渗出液体。${He}极度需要${him}里的阴茎，让你想起发情的母狗。`);
		} else if (slave.readyOva > 20) {
			r.push(`${His}的下腹部明显肿胀，而 ${his}的阴道也肿胀并渗出液体。${He}已经非常准备好被播种了。`);
		} else if (slave.readyOva > 2) {
			r.push(`${His} 下腹部略微肿胀，${his} 阴道肿胀并渗出液体。${He} 已经准备好受孕。`);
		}
	} else if (slave.bellyPreg >= 1000000 && slave.pregKnown === 1) {
		r.push(`${He} <span class="pink">怀着不可思议的身孕</span>，怀有`);
		if (slave.preg >= slave.pregData.normalBirth * 1.375) {
			if (slave.pregType === 1) {
				r.push(`一个已完全长大的孩子。`);
			} else if (slave.pregType >= 10) {
				r.push(`${slave.pregType} 发育过大的婴儿。`);
			} else {
				r.push(`过于茂盛的${pregNumberName(slave.pregType, 2)}。`);
			}
			r.push(`${He}已经严重逾期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前就分娩，这个数字着实惊人。`);
		} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
			if (slave.pregType === 1) {
				r.push(`一个已完全长大的孩子。`);
			} else if (slave.pregType >= 10) {
				r.push(`${slave.pregType} 发育过大的婴儿。`);
			} else {
				r.push(`过于茂盛的${pregNumberName(slave.pregType, 2)}。`);
			}
			r.push(`${He}已经极度超期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前分娩。`);
		} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
			if (slave.pregType === 1) {
				r.push(`一个已完全长大的孩子。`);
			} else if (slave.pregType >= 10) {
				r.push(`${slave.pregType} 发育过大的婴儿。`);
			} else {
				r.push(`过于茂盛的${pregNumberName(slave.pregType, 2)}。`);
			}
			r.push(`${He}已经非常超期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前分娩。`);
		} else {
			r.push(`多得惊人的${slave.pregType}个婴儿。`);
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyPreg >= 750000 && slave.pregKnown === 1) {
		r.push(`${He} is`);
		if (slave.belly > (slave.pregAdaptation * 1000)) {
			r.push(`<span class="red">on the brink of bursting!</span> ${His} belly is painfully stretched and ${his} womb packed to capacity; the slightest provocation could cause ${him} to rupture.`);
		} else {
			r.push(`<span class="pink">怀着${slave.pregType}个婴儿，肚子大得令人难以置信</span>。`);
		}
		if (slave.preg >= slave.pregData.normalBirth * 1.375) {
			r.push(`${He}已经严重逾期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前就分娩，这个数字着实惊人。`);
		} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
			r.push(`${He}已经极度超期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前分娩。`);
		} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
			r.push(`${He}已经非常超期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前分娩。`);
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant >= 750000) {
		r.push(`${He} 看起来<span class="red">随时要生出来了！</span> ${His} 的腹部是`);
		if (slave.belly > (slave.pregAdaptation * 1000)) {
			r.push(`painfully`);
		} else {
			r.push(`frighteningly`);
		}
		r.push(`被${his}绷紧的${slave.bellyImplant}cc腹部植入物撑得拉伸。它已远超推荐容量，有破裂风险。`);
	} else if (slave.bellyPreg >= 600000 && slave.pregKnown === 1) {
		r.push(`${He} <span class="pink">处于危险孕期，</span> ${his}不堪重负的子宫里装满了`);
		fullBelly();
	} else if (slave.bellyImplant >= 600000) {
		r.push(`${He}看起来<span class="pink">危险地怀孕了。</span>${His}的腹部被${his}异常充盈的${slave.bellyImplant}cc腹部植入物极大地拉伸。`);
	} else if (slave.bellyPreg >= 450000 && slave.pregKnown === 1) {
		r.push(`${He} <span class="pink">挺着大得怪异的孕肚，</span>${his}的子宫里塞满了`);
		fullBelly();
	} else if (slave.bellyImplant >= 450000) {
		r.push(`${He}看起来<span class="pink">荒谬地怀孕了。</span>${His}的腹部被${his}充盈的${slave.bellyImplant}cc腹部植入物极大地拉伸。`);
	} else if (slave.bellyPreg >= 300000 && slave.pregKnown === 1) {
		r.push(`${He} <span class="pink">怀着荒诞至极的身孕</span>，怀有`);
		if (slave.preg >= slave.pregData.normalBirth * 1.375) {
			overgrownBaby1();
		} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
			overGrownBaby2();
		} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
			overgrownBaby3();
		} else {
			r.push(`${slave.pregType} children.`);
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant >= 300000) {
		r.push(`${He}看起来<span class="pink">荒谬地怀孕了。</span> ${His}不堪重负的中部被${his} ${slave.bellyImplant}cc的腹部植入物填满。`);
	} else if (slave.bellyPreg >= 120000 && slave.pregKnown === 1) {
		r.push(`${He} is`);
		if (slave.preg >= slave.pregData.normalBirth * 1.375) {
			r.push(`<span class="pink">怀孕得离谱</span>，怀有`);
			overgrownBaby1();
		} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
			r.push(`<span class="pink">怀孕得离谱</span>，怀有`);
			overGrownBaby2();
		} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
			r.push(`<span class="pink">怀孕得离谱</span>，怀有`);
			overgrownBaby3();
		} else if (slave.pregType > 9) {
			r.push(`<span class="pink">怀孕得离谱</span>，怀有`);
			manyChildren();
		} else {
			r.push(`<span class="pink">孕肚大得离谱：</span> ${he}的`);
			if (slave.pregType === 9) {
				r.push(`几乎准备好生下九胞胎了。`);
			} else {
				r.push(`即将分娩八胞胎。`);
			}
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant >= 120000) {
		r.push(`${He}看起来<span class="pink">淫秽地怀有八胞胎。</span> ${His}不堪重负的中部被${his} ${slave.bellyImplant}cc的腹部植入物填满。`);
	} else if (slave.bellyPreg >= 15000 && slave.pregKnown === 1) {
		r.push(`${He} is`);
		if (slave.bellyPreg >= 105000) {
			if (slave.preg >= slave.pregData.normalBirth * 1.375) {
				massivelyPregnantOvergrownBaby1();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
				massivelyPregnantOvergrownBaby2();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
				massivelyPregnantOvergrownBaby3();
			} else if (slave.pregType > 8) {
				massivelyPregnantManyChildren();
			} else {
				r.push(`<span class="pink">孕肚硕大：</span> ${he}的`);
				if (slave.pregType === 8) {
					r.push(`几乎准备好生下八胞胎了。`);
				} else {
					r.push(`即将分娩七胞胎。`);
				}
			}
		} else if (slave.bellyPreg >= 90000) {
			if (slave.preg >= slave.pregData.normalBirth * 1.375) {
				massivelyPregnantOvergrownBaby1();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
				massivelyPregnantOvergrownBaby2();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
				massivelyPregnantOvergrownBaby3();
			} else if (slave.pregType > 7) {
				massivelyPregnantManyChildren();
			} else {
				r.push(`<span class="pink">孕肚硕大：</span> ${he}的`);
				if (slave.pregType === 7) {
					r.push(`几乎就要生下七胞胎了。`);
				} else if (slave.pregType === 3) {
					r.push(`即将分娩三胞胎。`);
				} else if (slave.pregType === 4) {
					r.push(`即将分娩四胞胎。`);
				} else if (slave.pregType === 5) {
					r.push(`即将分娩五胞胎。`);
				} else {
					r.push(`即将分娩六胞胎。`);
				}
			}
		} else if (slave.bellyPreg >= 75000) {
			if (slave.preg >= slave.pregData.normalBirth * 1.375) {
				massivelyPregnantOvergrownBaby1();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
				massivelyPregnantOvergrownBaby2();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
				massivelyPregnantOvergrownBaby3();
			} else if (slave.pregType > 6) {
				massivelyPregnantManyChildren();
			} else {
				r.push(`<span class="pink">孕肚硕大：</span> ${he}的`);
				if (slave.pregType === 6) {
					r.push(`几乎就要生下六胞胎了。`);
				} else if (slave.pregType === 3) {
					r.push(`即将分娩三胞胎。`);
				} else {
					r.push(`即将分娩五胞胎。`);
				}
			}
		} else if (slave.bellyPreg >= 60000) {
			if (slave.preg >= slave.pregData.normalBirth * 1.375) {
				massivelyPregnantOvergrownBaby1();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
				massivelyPregnantOvergrownBaby2();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
				massivelyPregnantOvergrownBaby3();
			} else if (slave.pregType > 5) {
				massivelyPregnantManyChildren();
			} else {
				r.push(`<span class="pink">孕肚硕大：</span> ${he}的`);
				if (slave.pregType === 5) {
					r.push(`几乎就要生下五胞胎了。`);
				} else if (slave.pregType === 2) {
					r.push(`即将分娩双胞胎。`);
				} else if (slave.pregType === 3) {
					r.push(`即将分娩三胞胎。`);
				} else {
					r.push(`即将分娩四胞胎。`);
				}
			}
		} else if (slave.bellyPreg >= 45000) {
			if (slave.preg >= slave.pregData.normalBirth * 1.375) {
				massivelyPregnantOvergrownBaby1();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
				massivelyPregnantOvergrownBaby2();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
				massivelyPregnantOvergrownBaby3();
			} else if (slave.pregType > 4) {
				massivelyPregnantManyChildren();
			} else {
				r.push(`<span class="pink">孕肚硕大：</span> ${he}的`);
				if (slave.pregType === 4) {
					r.push(`几乎就要生下四胞胎了。`);
				} else if (slave.pregType === 2) {
					r.push(`即将分娩双胞胎。`);
				} else {
					r.push(`即将分娩三胞胎。`);
				}
			}
		} else if (slave.bellyPreg >= 30000) {
			if (slave.preg >= slave.pregData.normalBirth * 1.375) {
				massivelyPregnantOvergrownBaby1();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
				massivelyPregnantOvergrownBaby2();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
				massivelyPregnantOvergrownBaby3();
			} else if (slave.pregType > 3) {
				massivelyPregnantManyChildren();
			} else {
				r.push(`<span class="pink">孕肚硕大：</span> ${he}的`);
				if (slave.pregType === 3) {
					r.push(`几乎就要生下三胞胎了。`);
				} else if (WombGetFetalSizeSum(slave) < 30000) {
					r.push(`准备分娩了。`);
				} else {
					r.push(`即将分娩双胞胎。`);
				}
			}
		} else {
			if (slave.preg >= slave.pregData.normalBirth * 1.375) {
				massivelyPregnantOvergrownBaby1();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
				massivelyPregnantOvergrownBaby2();
			} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
				massivelyPregnantOvergrownBaby3();
			} else if (slave.pregType > 2) {
				massivelyPregnantManyChildren();
			} else {
				r.push(`<span class="pink">孕肚硕大：</span> ${he}的`);
				if (slave.pregType === 2) {
					r.push(`几乎就要生下双胞胎了。`);
				} else {
					r.push(`准备分娩了。`);
				}
			}
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant >= 105000) {
		r.push(`${He}看起来<span class="pink">极其怀孕着七胞胎。</span> ${His}大大隆起的中部被${his} ${slave.bellyImplant}cc的腹部植入物填满。`);
	} else if (slave.bellyImplant >= 90000) {
		r.push(`${He}看起来<span class="pink">怀有六胞胎，</span> ${His}圆润的腹部被${his} ${slave.bellyImplant}cc的腹部植入物填满。`);
	} else if (slave.bellyImplant >= 75000) {
		r.push(`${He}看起来<span class="pink">怀有五胞胎，</span> ${His}圆润的腹部被${his} ${slave.bellyImplant}cc的腹部植入物填满。`);
	} else if (slave.bellyImplant >= 60000) {
		r.push(`${He}看起来<span class="pink">怀有四胞胎，</span> ${His}圆润的腹部被${his} ${slave.bellyImplant}cc的腹部植入物填满。`);
	} else if (slave.bellyImplant >= 45000) {
		r.push(`${He}看起来<span class="pink">怀有三胞胎，肚子</span>。${His}明显隆起的腹部中植入了${his} ${slave.bellyImplant}cc的腹部植入物。`);
	} else if (slave.bellyImplant >= 30000) {
		r.push(`${He}看起来<span class="pink">怀有双胞胎，肚子</span>。${His}明显隆起的腹部中植入了${his} ${slave.bellyImplant}cc的腹部植入物。`);
	} else if (slave.bellyImplant >= 15000) {
		r.push(`${He}看起来<span class="pink">怀孕了，肚子</span>。${His}明显隆起的腹部中植入了${his} ${slave.bellyImplant}cc的腹部植入物。`);
	} else if (slave.bellyPreg >= 10000 && slave.pregKnown === 1) {
		r.push(`${He} is`);
		if (slave.pregType > 2) {
			r.push(`<span class="pink">怀孕非常严重，</span>尽管${his}怀孕${he}还处于早期阶段：${he}正在怀孕中`);
			manyChildren();
		} else {
			r.push(`<span class="pink">孕肚巨大：</span> ${he}的`);
			if (slave.pregType === 2) {
				r.push(`carrying twins.`);
			} else {
				r.push(`几乎快要临盆了。`);
			}
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant >= 10000) {
		r.push(`${He}看起来<span class="pink">怀孕非常严重。</span> ${He}明显隆起的腹部中装着${his} ${slave.bellyImplant}cc的腹部植入物。`);
	} else if (slave.bellyPreg >= 5000 && slave.pregKnown === 1) {
		r.push(`${He} is`);
		if (slave.pregType > 2) {
			r.push(`<span class="pink">怀孕非常严重，</span>尽管${his}怀孕${he}还处于早期阶段：${he}正在怀孕中`);
			manyChildren();
		} else {
			r.push(`<span class="pink">怀孕非常明显：</span>`);
			if (slave.pregType === 2) {
				r.push(`${he} 怀了双胞胎。`);
			} else {
				r.push(`${him}体内的婴儿正在迅速成长。`);
			}
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant >= 5000) {
		r.push(`${He}看起来<span class="pink">非常怀孕。</span> ${He}圆润的腹部中填充着${his} ${slave.bellyImplant}cc的腹部植入物。`);
	} else if (slave.bellyPreg >= 1500 && slave.pregKnown === 1) {
		r.push(`${He} is`);
		if (slave.pregType > 2) {
			r.push(`<span class="pink">明显怀孕了，</span>尽管${his}的怀孕${he}还很早：${he}正在怀孕`);
			manyChildren();
		} else {
			r.push(`<span class="pink">明显怀孕。</span>`);
		}
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant >= 1500) {
		r.push(`${He}看起来<span class="pink">明显怀孕了。</span> ${He}圆润的腹部是由${his} ${slave.bellyImplant}cc的腹部植入物造成的。`);
	} else if (slave.bellyPreg >= 100 && slave.pregKnown === 1) {
		r.push(`${He} <span class="pink">怀孕了</span>，刚开始显怀，不过一眼看去很难看出来。`);
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.bellyImplant > 0) {
		r.push(`${He} 体内有一个腹部植入物，不过目前只有区区 ${slave.bellyImplant} 立方厘米，还没让 ${his} 的肚子显得太圆。`);
	} else if (slave.bellyImplant === 0 && descType !== DescType.MARKET) {
		r.push(`${He}有一个腹部植入物，但里面完全是空的。`);
	} else if (slave.pregKnown === 1) {
		r.push(`${He} <span class="pink">怀孕了，</span>尽管还看不出来。`);
		r.push(App.Desc.superfetation(slave, descType));
	} else if (slave.preg > 0 && slave.pregKnown === 0) {
		if (visiblyPregnant(slave)) {
			r.push(`${His}的腹部<span class="pink">明显很大。</span>`);
		} else if (fertKnown(slave) && descType !== DescType.MARKET) {
			r.push(`${His} 的经期推迟了。`);
		}
	}
	if (slave.pregKnown === 1 && slave.preg + 5 <= slave.pregWeek && slave.preg <= slave.pregData.normalBirth + 2 && slave.bellyPreg >= 100) {
		r.push(`尽管已经怀孕 ${slave.pregWeek} 周，`);
		if (slave.broodmother > 0) {
			if (slave.broodmotherOnHold > 0) {
				r.push(`${he} 还将继续怀孕 ${slave.broodmotherCountDown} 周，同时 ${his} 其余由植入物引发的妊娠也将足月。`);
			} else {
				r.push(`${he} 会一直怀孕，直到 ${his} 的育母植入体被禁用。`);
			}
		} else if (slave.preg > slave.pregData.minLiveBirth && slave.preg + 10 <= slave.pregWeek) {
			r.push(`${his} 的孕期终于接近尾声。`);
		} else if (slave.preg + slave.pregData.normalBirth <= slave.pregWeek) {
			if (slave.preg === slave.pregWeek / 2) {
				r.push(`${he}竟然能被看成怀孕月份只有一半的女孩。`);
			} else if (slave.preg === slave.pregWeek / 4) {
				r.push(`${he}令人震惊地看起来像怀孕月份只有四分之一的女孩。`);
			} else {
				r.push(`令人震惊的是，${he}在${his}怀孕${ordinalSuffix(Math.round(slave.preg))}周时看起来仍只像个女孩。`);
			}
		} else if (slave.preg + (slave.pregData.normalBirth / 2) <= slave.pregWeek) {
			if (slave.preg === slave.pregWeek / 2) {
				r.push(`${he}出人意料地能被看成怀孕月份只有一半的女孩。`);
			} else if (slave.preg === slave.pregWeek / 4) {
				r.push(`${he}出人意料地看起来像怀孕月份只有四分之一的女孩。`);
			} else {
				r.push(`令人惊讶的是，${he}在${his}怀孕${ordinalSuffix(Math.round(slave.preg))}周时看起来仍只像个女孩。`);
			}
		} else if (slave.preg + (slave.pregData.normalBirth / 4) <= slave.pregWeek) {
			if (slave.preg === slave.pregWeek / 2) {
				r.push(`${he} 看起来就像是怀孕月份只有一半的女孩。`);
			} else if (slave.preg === slave.pregWeek / 4) {
				r.push(`${he} 看起来几乎像是怀孕月份只有四分之一大的女孩。`);
			} else {
				r.push(`${he}在怀孕${his} ${ordinalSuffix(Math.round(slave.preg))}周时看起来才像个女人。`);
			}
		} else {
			r.push(`${his} 的孕肚比预期的要小。`);
		}
	} else if (slave.pregKnown === 1 && slave.preg > slave.pregWeek && slave.preg <= slave.pregData.normalBirth + 2 && slave.bellyPreg >= 100) {
		if (slave.preg > slave.pregData.minLiveBirth && slave.preg >= slave.pregWeek + 10) {
			r.push(`尽管${he}才怀孕仅${slave.pregWeek}周，${his}的孕期却已到了尽头。`);
		} else if (slave.preg >= slave.pregWeek + (slave.pregData.normalBirth / 2.66)) {
			r.push(`尽管只怀孕了 ${slave.pregWeek} 周，`);
			if (slave.preg === slave.pregWeek * 2) {
				r.push(`${he}竟然能被看成怀孕月份是其两倍的女孩。`);
			} else if (slave.preg === slave.pregWeek * 4) {
				r.push(`${he}令人震惊地看起来像怀孕月份近四倍的女孩。`);
			} else {
				r.push(`${he}在怀孕${his} ${ordinalSuffix(Math.round(slave.preg))}周时惊人地看起来像个女孩。`);
			}
		} else if (slave.preg >= slave.pregWeek + (slave.pregData.normalBirth / 4)) {
			r.push(`尽管只怀孕了 ${slave.pregWeek} 周，`);
			if (slave.preg === slave.pregWeek * 2) {
				r.push(`${he} 出人意料地像是个怀孕月份是其两倍的女孩。`);
			} else if (slave.preg === slave.pregWeek * 4) {
				r.push(`${he}出人意料地看起来像怀孕月份近四倍的女孩。`);
			} else {
				r.push(`${he}在怀孕${his} ${ordinalSuffix(Math.round(slave.preg))}周时出人意料地看起来像个女孩。`);
			}
		} else if (slave.preg >= slave.pregWeek + (slave.pregData.normalBirth / 8)) {
			r.push(`尽管只怀孕了 ${slave.pregWeek} 周，`);
			if (slave.preg === slave.pregWeek * 2) {
				r.push(`${he} 看起来就像是怀孕月份有两倍的女孩。`);
			} else if (slave.preg === slave.pregWeek * 4) {
				r.push(`${he} 看起来几乎像是怀孕月份将近四倍大的女孩。`);
			} else {
				r.push(`${he} 看起来像怀孕 ${his} ${ordinalSuffix(Math.round(slave.preg))} 周的女人。`);
			}
		} else {
			r.push(`尽管只怀孕了${slave.pregWeek}周，${his}的孕肚却比预期更大。`);
		}
	}
	if (slave.pregKnown === 1 && descType !== DescType.MARKET) {
		const slaveWD = WombGetLittersData(slave);
		if (slave.geneticQuirks.superfetation === 2 && slaveWD.litters.length > 1) {
			if (V.pregnancyMonitoringUpgrade !== 1) {
				const sameFatherID = slaveWD.litterData[0][0].fatherID;
				const sameFather = slaveWD.litterData.every(l => l[0].fatherID === sameFatherID);
				r.push(`${His}的异期复孕导致了多次同时妊娠；`);
				if (!sameFather) {
					r.push(`检测报告显示了多个不同来源。`);
				} else {
					if (slaveWD.litterData[slaveWD.litters.length - 1][0].age <= slave.pregData.normalBirth / 8) {
						r.push(`她们都太年轻，还说不清父亲是谁。`);
					} else if (slave.pregSource === SID.LAB) {
						r.push(`他们全都是来自基因实验室的改造儿童。`);
					} else if (slave.pregSource === SID.PC) {
						r.push(`all of them yours.`);
					} else if (slave.pregSource === SID.CITIZEN) {
						r.push(`他们的父亲都是你的市民。`);
					} else if (slave.pregSource === SID.FORMERMASTER) {
						r.push(`他们全都是你以前主人的孩子。他可真是个忙碌的男人。`);
					} else if (slave.pregSource === SID.ARCOWNER) {
						r.push(`全都是另一位穹顶城市主人所生。`);
					} else if (slave.pregSource === SID.CLIENT) {
						r.push(`他们的父亲全都是你的一位客户。`);
					} else if (slave.pregSource === SID.ELITE) {
						r.push(`全都是社会精英所生。`);
					} else if (slave.pregSource === SID.FUTA) {
						r.push(`考虑到${he}的孕期进展以及${his}的经历，她们全都是扶她姐妹所生。`);
					} else if (slave.pregSource === SID.GENERIC) {
						r.push(`它们全都来源不明。`);
					} else if (slave.pregSource === slave.ID) {
						r.push(`全都是 ${his} 自己的。`);
					} else if (daddy) {
						r.push(`全都是 ${daddy} 的。`);
					} else {
						r.push(`他们全都出自一个不知名的父亲。`);
					}
				}
			}
		} else {
			if (slave.pregSource === SID.LAB) {
				r.push(`${His} womb contains`);
				if (slave.pregType > 1) {
					if (slave.pregType > 10) {
						r.push(`many`);
					}
					r.push(`modified children`);
				} else {
					r.push(`a modified child`);
				}
				r.push(`from the gene lab.`);
			} else if (slave.preg > slave.pregData.normalBirth / 8) {
				if (slave.pregSource === SID.PC) {
					r.push(`检查显示${his}的子宫内有`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many of`);
						}
						r.push(`your growing children.`);
					} else {
						r.push(`your growing child.`);
					}
				} else if (slave.pregSource === SID.CITIZEN) {
					r.push(`检查显示${his}的子宫内有`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many`);
						}
						r.push(`children`);
					} else {
						r.push(`a child`);
					}
					r.push(`生父是你的一位公民。`);
				} else if (slave.pregSource === SID.FORMERMASTER) {
					r.push(`检查显示${his}的子宫内有`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many`);
						}
						r.push(`children`);
					} else {
						r.push(`a child`);
					}
					r.push(`由你的前主人所生。他真是个相当忙碌的男人。`);
				} else if (slave.pregSource === SID.ARCOWNER) {
					r.push(`检查显示${his}的子宫内有`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many`);
						}
						r.push(`children`);
					} else {
						r.push(`a child`);
					}
					r.push(`由另一位生态建筑所有者所生。`);
				} else if (slave.pregSource === SID.CLIENT) {
					r.push(`检查显示${his}的子宫内有`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many`);
						}
						r.push(`children`);
					} else {
						r.push(`a child`);
					}
					r.push(`生父是你的一位客户。`);
				} else if (slave.pregSource === SID.ELITE) {
					r.push(`检查显示${his}的子宫内有`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many`);
						}
						r.push(`children`);
					} else {
						r.push(`a child`);
					}
					r.push(`由社会精英所生育。`);
				} else if (slave.pregSource === SID.FUTA) {
					r.push(`${His} womb contains`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many`);
						}
						r.push(`children`);
					} else {
						r.push(`a child`);
					}
					r.push(`考虑到${he}已怀孕这么久，以及${his}的过往，父亲是扶她姐妹们。`);
				} else if (slave.pregSource === SID.GENERIC) {
					r.push(`检测无法确定谁是孩子的父亲`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many`);
						}
						r.push(`children`);
					} else {
						r.push(`child`);
					}
					r.push(`在${his}的子宫里生长。`);
				} else if (slave.pregSource === slave.ID) {
					r.push(`检测显示是${he}对${himself}做了这种事。`);
				} else {
					r.push(`检查显示${his}的子宫内有`);
					if (slave.pregType > 1) {
						if (slave.pregType > 10) {
							r.push(`many of`);
						}
						if (daddy) {
							r.push(`${daddy}正在长大的孩子们。`);
						} else {
							r.push(`一个不知名父亲的成长中的孩子们。`);
						}
					} else {
						if (daddy) {
							r.push(`${daddy}正在长大的孩子。`);
						} else {
							r.push(`一个不知名父亲的成长中的孩子。`);
						}
					}
				}
			} else if (slave.partners.size === 1) {
				let daddy = slave.partners.values().next().value;

				if (daddy > 0) {
					if (daddy === slave.ID) {
						daddy = himself;
					} else {
						daddy = SlaveFullName(getSlave(daddy));
					}
				} else {
					let desc = new Map([
						[SID.GENERIC, `an unknown person`],
						[SID.PC, `you`],
						[SID.CITIZEN, `${V.arcologies[0].name}的公民之一`],
						[SID.FORMERMASTER, `your former Master`],
						[SID.ARCOWNER, `另一座生态建筑的主人`],
						[SID.ELITE, `社会精英的一员`],
						[SID.ANIMAL, `one of your pets`],
						[SID.FUTA, `a Futanari Sister`],
						[SID.RAPIST, `a rapist`],
						[SID.CLIENT, `a client`],
					]);
					daddy = desc.get(daddy);
				}

				r.push(`${His} ${slave.pregType > 1 ? `children were` : `child was`} fathered by ${daddy}.`);
			} else {
				r.push(`现在判断孩子的生父究竟是谁还为时过早，孩子正在${his}的子宫里孕育。`);
			}
		}
	}
	if (slave.pregKnown === 1) {
		if (slave.geneMods.rapidCellGrowth !== 1 && slave.bellyPreg >= 100000 && slave.belly > (slave.pregAdaptation * 3200) && (slave.bellyPreg >= 500000 || slave.wombImplant !== "restraint")) {
			r.push(`${He} 正经历<span class="red">极高风险妊娠${V.seeExtreme === 1 && V.dangerousPregnancy === 1 ? " and may burst" : ""}。</span>`);
		} else if ((slave.bellyPreg > (slave.pregAdaptation * 1000) || (slave.preg > slave.pregData.normalBirth / 2 && slave.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20))) && slave.geneMods.progenitor !== 1) {
			r.push(`${He} 正处于 <span class="red">高危妊娠</span>。`);
		}
	}

	if (slave.belly >= 10000) {
		r.push(`${His}的肚子<span class="coral">大到会碍事，</span>无论是日常事务还是性爱时都是如此。`);
	}
	return r.join(" ");

	function fullBelly() {
		if (slave.preg >= slave.pregData.normalBirth * 1.375) {
			overgrownBaby1();
		} else if (slave.preg >= slave.pregData.normalBirth * 1.25) {
			overGrownBaby2();
		} else if (slave.preg >= slave.pregData.normalBirth * 1.075) {
			overgrownBaby3();
		} else {
			r.push(`${slave.pregType} babies.`);
		}
		r.push(App.Desc.superfetation(slave, descType));
	}

	function massivelyPregnantOvergrownBaby1() {
		r.push(`<span class="pink">极度怀孕</span>，怀有`);
		overgrownBaby1();
	}

	function overgrownBaby1() {
		if (slave.pregType === 1) {
			r.push(`一个体型过大的婴儿。`);
		} else if (slave.pregType >= 10) {
			r.push(`${slave.pregType} 发育过大的婴儿。`);
		} else {
			r.push(`过于茂盛的${pregNumberName(slave.pregType, 2)}。`);
		}
		r.push(`${He}已经严重逾期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前就分娩，这个数字着实惊人。`);
	}

	function massivelyPregnantOvergrownBaby2() {
		r.push(`<span class="pink">极度怀孕</span>，怀有`);
		overGrownBaby2();
	}

	function overGrownBaby2() {
		if (slave.pregType === 1) {
			r.push(`一个体型过大的婴儿。`);
		} else if (slave.pregType >= 10) {
			r.push(`${slave.pregType} 发育过大的婴儿。`);
		} else {
			r.push(`过于茂盛的${pregNumberName(slave.pregType, 2)}。`);
		}
		r.push(`${He}已经极度超期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前分娩。`);
	}

	function massivelyPregnantOvergrownBaby3() {
		r.push(`<span class="pink">极度怀孕</span>，怀有`);
		overgrownBaby3();
	}

	function overgrownBaby3() {
		if (slave.pregType === 1) {
			r.push(`一个体型过大的婴儿。`);
		} else if (slave.pregType >= 10) {
			r.push(`${slave.pregType} 发育过大的婴儿。`);
		} else {
			r.push(`过于茂盛的${pregNumberName(slave.pregType, 2)}。`);
		}
		r.push(`${He}已经非常超期；${he}本该在${(slave.preg - slave.pregData.normalBirth)}周前分娩。`);
	}

	function massivelyPregnantManyChildren() {
		r.push(`<span class="pink">极度怀孕</span>，怀有`);
		manyChildren();
	}

	function manyChildren() {
		if (slave.pregType >= 50) {
			r.push(`数量多得离谱的孩子。`);
		} else if (slave.pregType >= 30) {
			r.push(`孩子实在太多了。`);
		} else if (slave.pregType >= 10) {
			r.push(`${slave.pregType} children.`);
		} else {
			r.push(`${pregNumberName(slave.pregType, 2)}.`);
		}
	}
};
