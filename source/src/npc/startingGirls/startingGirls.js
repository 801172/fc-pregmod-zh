// cSpell:ignore coarsify

/** Generate a new slave for the starting girls passage
 * @param {Partial<InstanceType<typeof GenerateNewSlavePram>>} [params]
 * @returns {FC.SlaveState}
 */
App.StartingGirls.generate = function(params) {
	let slave = GenerateNewSlave(null, params);
	setHealth(slave, 0, 0, 0, 0, 0);
	slave.devotion = 0;
	slave.trust = 0;
	slave.sexualQuirk = "none";
	slave.behavioralQuirk = "none";
	slave.fetishKnown = 1;
	slave.canRecruit = 0;
	slave.weekAcquired = 0;
	slave.origin = "$auto";

	// We do not really need to call coarsifySlaveValues() here since it will be called by cleanup(),
	// but leaving this here allows generate() to be used elsewhere if we want.
	return App.StartingGirls.coarsifySlaveValues(slave);
};

/** Fit slave's numerical values to the checkpoints defined in App.Data.StartingGirls.
 * @param {FC.SlaveState} slave
 * @returns {FC.SlaveState}
 */
App.StartingGirls.coarsifySlaveValues = function(slave) {
	// map wide range attributes to presets
	/**
	 * Maps a numerical value to the corresponding preset
	 *
	 * @param {number} value
	 * @param {Array<startingGirlsOptionsPreset>} presets
	 * @returns {number}
	 * @throws RangeError
	 */
	function mapValue(value, presets) {
		for (const entry of presets) {
			if ((entry.extreme === undefined || entry.extreme === V.seeExtreme) &&
				value < entry.max) {
				return entry.value;
			}
		}
		throw new RangeError(`${typeof value} ${value} 不包含在给定集合中。`);
	}

	slave.weight = mapValue(slave.weight, App.Data.StartingGirls.weight);
	slave.muscles = mapValue(slave.muscles, App.Data.StartingGirls.muscles);
	slave.waist = mapValue(slave.waist, App.Data.StartingGirls.waist);
	slave.face = mapValue(slave.face, App.Data.StartingGirls.face);
	slave.lips = mapValue(slave.lips, App.Data.StartingGirls.lips);
	slave.intelligence = mapValue(slave.intelligence, App.Data.StartingGirls.intelligence);
	slave.fetishStrength = mapValue(slave.fetishStrength, App.Data.StartingGirls.fetishStrength);
	slave.attrXY = mapValue(slave.attrXY, App.Data.StartingGirls.attr);
	slave.attrXX = mapValue(slave.attrXX, App.Data.StartingGirls.attr);
	slave.energy = mapValue(slave.energy, App.Data.StartingGirls.energy);
	slave.skill.oral = mapValue(slave.skill.oral, App.Data.StartingGirls.skill);
	slave.skill.anal = mapValue(slave.skill.anal, App.Data.StartingGirls.skill);
	slave.skill.vaginal = mapValue(slave.skill.vaginal, App.Data.StartingGirls.skill);
	slave.skill.penetrative = mapValue(slave.skill.penetrative, App.Data.StartingGirls.skill);
	slave.skill.whoring = mapValue(slave.skill.whoring, App.Data.StartingGirls.skill);
	slave.skill.entertainment = mapValue(slave.skill.entertainment, App.Data.StartingGirls.skill);
	slave.skill.combat = mapValue(slave.skill.combat, App.Data.StartingGirls.skill);

	slave.prestige = mapValue(slave.prestige, App.Data.StartingGirls.prestige);

	return slave;
};

/** Make sure user-entered values aren't crazy for starting girls
 * @param {FC.SlaveState} slave
 */
App.StartingGirls.cleanup = function(slave) {
	slave.actualAge = Math.clamp(slave.actualAge, V.minimumSlaveAge, V.retirementAge - 1) || 18;
	slave.physicalAge = slave.actualAge;
	slave.visualAge = slave.actualAge;
	slave.ovaryAge = slave.actualAge;
	// weekAcquired is allowed to be any week up to their birth, not their minimumSlaveAge birthday.
	// This follows the practice with infants in the Nursery, where weekAcquired is the week they entered your de facto control,
	// regardless of whether they could be legally enslaved at that time.
	slave.weekAcquired = Math.clamp(slave.weekAcquired, -Math.min(V.PC.actualAge*52 + V.PC.birthWeek, slave.actualAge*52 + slave.birthWeek), 0);

	// What determines genetic male-versus-female is the presence or absence of a Y chromosome.
	// XXY and XYY result in a male, while X or XXX result in a female.
	// For the moment, this logic does not actually use the fact that the presets are enumerated
	// in App.Data.StartingGirlsNonNumericPresets.genes.
	// This hardcoded conditional allows us to collapse all the more exotic genes into the best match.
	// But if, later, genes other than XX and XY are permitted, then we'll want something cruder that
	// actually references App.Data.StartingGirlsNonNumericPresets.genes to stay in sync,
	// as in coarsifySlaveValues().
	if (slave.genes.includes("Y")) {
		slave.genes = App.Data.StartingGirlsNonNumericPresets.genes[1].value;
	} else {
		slave.genes = App.Data.StartingGirlsNonNumericPresets.genes[0].value;
	}

	slave.oldDevotion = slave.devotion;
	slave.oldTrust = slave.trust;
	if (slave.indenture >= 0) {
		slave.indenture = Math.clamp(slave.indenture, 26, 208) || 26;
	}

	slave.natural.height = Math.clamp(slave.natural.height, 85, 274) || 140;
	slave.height = Math.clamp(slave.height, 85, 274) || 140;
	slave.boobs = Math.clamp(Math.trunc(slave.boobs / 50) * 50, 0, 50000) || 200;
	slave.natural.boobs = Math.clamp(Math.trunc(slave.natural.boobs / 10) * 10, 100, 10000) || 200;
	slave.hLength = Math.clamp(slave.hLength, 0, 500) || 40;

	slave = App.StartingGirls.coarsifySlaveValues(slave);

	if (slave.balls === 0) {
		slave.scrotum = 0;
	}
	if (slave.vagina === -1) {
		slave.vaginaLube = 0;
	}
	if (slave.preg > 0) {
		WombForceFatherID(slave, slave.pregSource);
	}
	if (slave.ovaries === 0) {
		slave.preg = 0;
		slave.contraceptives = 0;
		slave.pregType = 0;
		slave.pregSource = SID.GENERIC;
		slave.pregWeek = 0;
		slave.pregKnown = 0;
		slave.belly = 0;
		slave.bellyPreg = 0;
	}
	if (slave.analArea < slave.anus) {
		slave.analArea = slave.anus;
	}

	// automatically activate puberty-activated quirks for postpubescent slaves
	if (slave.pubertyXX === 1) {
		for (const [key, data] of App.Data.geneticQuirks) {
			if (data.pubertyActivated && slave.geneticQuirks[key] === 3) {
				slave.geneticQuirks[key] = 2;
			}
		}
	}

	if (slave.counter.birthsTotal > 0) {
		if (slave.pubertyXX < 1) {
			slave.counter.birthsTotal = 0;
		}
		slave.counter.birthsTotal = Math.clamp(slave.counter.birthsTotal, 0, ((slave.physicalAge - slave.pubertyAgeXX) * 50));
	}

	if (slave.anus <= 0) {
		slave.skill.anal = 0;
	} else if (slave.anus <= 1) {
		slave.skill.anal = Math.min(slave.skill.anal, 35);
	} else if (slave.anus > 2) {
		slave.skill.anal = Math.max(slave.skill.anal, 15);
	}

	if (slave.vagina <= 0) {
		slave.skill.vaginal = 0;
	} else if (slave.vagina <= 1) {
		slave.skill.vaginal = Math.min(slave.skill.vaginal, 35);
	} else if (slave.vagina > 2) {
		slave.skill.vaginal = Math.max(slave.skill.vaginal, 15);
	}

	if (slave.dick > 0 && slave.physicalAge >= slave.pubertyAgeXY + 2 && slave.skill.penetrative <= 10) {
		slave.skill.penetrative = 15;
	}
};

/** Apply starting girl PC career bonus
 * @param {FC.SlaveState} slave
 */
App.StartingGirls.applyCareerBonus = function(slave) {
	function applySexSkillBonus() {
		let seed = 2;
		if (slave.skill.oral < 60) {
			slave.skill.oral += 20;
			seed--;
		}
		if ((slave.skill.vaginal < 60) && (slave.vagina > -1) && ((slave.vagina > 0) || (slave.skill.vaginal <= 10))) {
			slave.skill.vaginal += 20;
			seed--;
		}
		if ((seed > 0) && (slave.skill.anal < 60) && ((slave.anus > 0) || (slave.skill.anal <= 10))) {
			slave.skill.anal += 20;
			seed--;
		}
		if ((seed > 0) && (slave.skill.penetrative < 60) && ((canPenetrate(slave) || slave.skill.penetrative <= 10))) {
			slave.skill.penetrative +=20;
		}
	}

	switch (V.PC.career) {
		case "capitalist":
		case "entrepreneur":
		case "business kid":
			if (slave.skill.whoring < 60) {
				slave.skill.whoring += 20;
			}
			break;
		case "mercenary":
		case "recruit":
		case "child soldier":
			if (slave.devotion > 20) {
				slave.trust += 10;
			} else {
				slave.trust -= 10;
			}
			break;
		case "slaver":
		case "slave overseer":
		case "slave tender":
			slave.devotion += 10;
			break;
		case "medicine":
		case "medical assistant":
		case "nurse":
			slave.boobs += 600;
			slave.boobsImplant += 600;
			slave.boobsImplantType = "normal";
			slave.butt += 2;
			slave.buttImplant += 2;
			slave.buttImplantType = "normal";
			slave.lips += 10;
			slave.lipsImplant += 10;
			slave.waist = -55;
			break;
		case "celebrity":
		case "rising star":
		case "child star":
			if (slave.skill.entertainment < 60) {
				slave.skill.entertainment += 20;
			}
			break;
		case "servant":
		case "handmaiden":
		case "child servant":
			slave.trust += 10;
			slave.devotion += 10;
			break;
		case "gang":
		case "hoodlum":
		case "street urchin":
			improveCondition(slave, 5);
			if (slave.skill.combat < 60) {
				slave.skill.combat += 20;
			}
			break;
		case "BlackHat":
		case "hacker":
		case "script kiddy":
			slave.intelligence += 40;
			if (slave.intelligence > 100) {
				slave.intelligence = 100;
			}
			break;
		case "escort":
		case "prostitute":
		case "child prostitute":
			if (slave.skill.entertainment < 60) {
				slave.skill.entertainment += 20;
			}
			if (slave.skill.whoring < 60) {
				slave.skill.whoring += 20;
			}
			applySexSkillBonus();
			break;
		case "wealth":
		case "trust fund":
		case "rich kid":
			applySexSkillBonus();
			break;
		case "engineer":
		case "construction":
		case "worksite helper":
			// slave bonus disabled for these careers
			break;
		default:
			slave.devotion += 10;
			if (slave.skill.whoring < 60) {
				slave.skill.whoring += 20;
			}
			if (slave.skill.entertainment < 60) {
				slave.skill.entertainment += 20;
			}
			applySexSkillBonus();
	}
};

/** Randomize things the player doesn't know about the slave
 * @param {FC.SlaveState} slave
 */
App.StartingGirls.randomizeUnknowns = function(slave) {
	if (slave.attrKnown === 0) {
		slave.attrXX = random(0, 100);
		slave.attrXY = random(0, 100);
		slave.energy = random(1, 90);
	}
	if (slave.fetish !== Fetish.MINDBROKEN && slave.fetishKnown === 0) {
		slave.fetishStrength = random(0, 90);
		slave.fetish = either("boobs", "buttslut", "cumslut", "dom", "humiliation", "masochist", "none", "none", "none", "none", "none", "none", "none", "none", "none", "none", "pregnancy", "sadist", "submissive");
	}
};

/** Generate a pipe-separated list of slaves with a given mother or father
 * @param {string} parent - "mother" or "father"
 * @param {number} id - parent's slave ID
 * @returns {string}
 */
App.StartingGirls.listOfSlavesWithParent = function(parent, id) {
	if (id === 0) {
		return "";
	}
	let slaveNames = [];
	if (V.PC[parent] === id) {
		slaveNames.push("你");
	}
	const slavesWithParent = getSlaves().filter((s) => s[parent] === id);
	slaveNames = slaveNames.concat(slavesWithParent.map((s) => s.slaveName));
	return slaveNames.join(" | ");
};

/** Render the family tree with an uncommitted slave
 * @param {FC.HumanState} slave
 * @returns {Element}
 */
App.StartingGirls.uncommittedFamilyTree = function(slave) {
	/** @type {FC.HumanState[]} */
	let tSlaves = getSlaves().filter(s => s.ID !== slave.ID).asArray(); // exclude the unedited copy of this slave, if it exists
	return renderFamilyTree(tSlaves.concat([slave]), slave.ID);
};

/**
 * @param {FC.SlaveState} slave
 */
App.StartingGirls.playerOrigin = function(slave) {
	/** @type {{origin: string, weekAcquired?: number, tattoo?: string, nonPCpregSource?: number}} */
	const data = {origin: "", weekAcquired: undefined};
	if (slave.mother === SID.PC || slave.father === SID.PC) {
		// Not *all* of the autogenerated origins for your own child have you keeping them from birth, but most do.
		data.weekAcquired = -slave.actualAge*52 - slave.birthWeek;
	}
	switch (V.PC.career) {
		case "wealth":
		case "trust fund":
		case "rich kid":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "你把身体押在一手稳赢的牌上，结果却输了。原来你居然能操自己，而且不仅如此，还能把自己搞怀孕。";
				data.tattoo = "$He有小小的纹身在$his后颈上，是一手输掉的牌。";
			} else if (slave.mother === SID.PC) {
				data.origin = "你押注自己的身体在稳赢的牌局上，却输了。九个月后，你的$daughter出生了。";
				data.tattoo = "$He有小小的纹身在$his后颈上，是一手输掉的牌。";
			} else if (slave.father === SID.PC) {
				data.origin = "你赢了一场与$his母亲的性邂逅，她是在牌局上赢钱后生下了他，这场赌博最终成了你的负担。";
				data.tattoo = "他的后颈上有一个小小的纹身，是一手臭牌。";
			} else {
				data.origin = "你赢了$him在牌局上，这是你成为生态建筑主人之前、作为闲散富人生活的一段纪念。";
				data.tattoo = "$He有小小的纹身在$his后颈上，图案是一手赢牌的纸牌。";
				data.weekAcquired = random(-104, -1);
			}
			break;
		case "capitalist":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "为了巩固对两性自我生育的投资，你参与了一项成功的试验。九个月后，你的$daughter出生了。";
			} else if (slave.mother === SID.PC) {
				data.origin = "有时在商业交易中利用自己的身体会带来回报，而有时你最终会背上孩子的负担。 $He 就是后者的结果。";
			} else if (slave.father === SID.PC) {
				data.origin = "为了敲定一笔生意，一位客户要求你让她怀孕。 $He 是那段露水情缘的最终产物。";
			} else {
				data.origin = "你获得了在你身为成功风险投资家的职业生涯末期怀上了$him。";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "他的后颈上纹着一个著名的公司标志。";
			break;
		case "entrepreneur":
		case "business kid":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "为了有机会获得对两性自我生育的投资，你参与了一项成功的试验。九个月后，你的$daughter出生了。";
			} else if (slave.mother === SID.PC) {
				data.origin = "有时在商业交易中利用自己的身体会带来回报，而有时你最终会背上孩子的负担。 $He 就是后者的结果。";
			} else if (slave.father === SID.PC) {
				data.origin = "为了敲定一笔生意，一位客户要求你让她怀孕。 $He 是那段露水情缘的最终产物。";
			} else {
				data.origin = "你 acquired 在你身为崭露头角的企业家的职业生涯末期怀上了$him。";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "$He把你的生意标志纹在了$his后颈上。";
			break;
		case "mercenary":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "毒品与酒精混合起来，效力可能十分强劲；那之后的夜晚有时很难记起。不用说，一旦你的肚子开始因$him而隆起，你就不得不暂时转做佣兵团的文职工作。";
			} else if (slave.mother === SID.PC) {
				data.origin = "毒品与酒精混合起来，效力可能十分强劲；那之后的夜晚有时很难记起。不用说，一旦你的肚子开始因$him而隆起，你就不得不暂时转做佣兵团的文职工作。";
			} else if (slave.father === SID.PC) {
				data.origin = "任务结束后的一次妓院之行，在多年后带来了意想不到的惊喜。";
				data.weekAcquired = -slave.actualAge*52 - slave.birthWeek + random(92, 196);
			} else {
				data.origin = "你在他作为知名私人军事承包商的职业生涯最后阶段获得了他。";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "他颈后有一个私人军事公司纹章的小纹身。";
			break;
		case "recruit":
		case "child soldier":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "毒品与酒精混合起来，效力可能十分强劲；随之而来的那个夜晚有时很难记住。不用说，一旦你的肚子开始因他而膨胀，你进一步晋升的机会便变得相当渺茫。";
			} else if (slave.mother === SID.PC) {
				data.origin = "毒品与酒精混合起来，效力可能十分强劲；随之而来的那个夜晚有时很难记起。不用说，一旦你的肚子开始因他而膨胀，你进一步晋升的机会便变得相当渺茫。";
			} else if (slave.father === SID.PC) {
				data.origin = "任务结束后的一次妓院之行，在多年后带来了意想不到的惊喜。";
				data.weekAcquired = -slave.actualAge*52 - slave.birthWeek + random(92, 196);
			} else {
				data.origin = "你 acquired 在你作为雇佣兵的职业生涯最后阶段，$him";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "他颈后有一个私人军事公司纹章的小纹身。";
			break;
		case "slaver":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "你从未想过自己有能力让自己怀孕，但任务结束后多年来自我取悦的行为竟然造就了 $him.";
			} else if (slave.mother === SID.PC) {
				data.origin = "一次新鲜的捕获曾制服了你，并对你为所欲为。你将$him作为痛苦的提醒，让你永不再放松警惕。";
			} else if (slave.father === SID.PC) {
				data.origin = "你的奴役小队曾把几名女孩留作泄欲玩具; you sired $him in your favorite.";
			} else {
				data.origin = "你奴役生涯的最后阶段，你亲自留着$him";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "他把你那枚小小的奴役徽记纹在了左耳后方。";
			break;
		case "slave overseer":
		case "slave tender":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "你从未想过自己能让自己受孕，但多年来对着被驯服的奴隶自慰的经历证明并非如此。";
			} else if (slave.mother === SID.PC) {
				data.origin = "一次新的捕获曾一度压制你并对你为所欲为。你保留$him作为痛苦的提醒，让你时刻提防身后。";
			} else if (slave.father === SID.PC) {
				data.origin = "你所属的奴役团伙成员被期望参与奴隶驯服。有时像$him这样的意外会发生。这次就发生在你身上。";
			} else {
				data.origin = "你得以保留$him作为你离开奴隶团伙时的临别礼物。";
				data.weekAcquired = 0;
			}
			data.tattoo = "他身上纹着你曾为之工作的那个组织的小小的奴役徽记，位于左耳后方。";
			break;
		case "engineer":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "你孕育了$him，是在一位对你的工作印象深刻、奖赏你一个你永远难忘之夜的生态建筑业主之后。";
			} else if (slave.mother === SID.PC) {
				data.origin = "你孕育$him，是在一位对你的工作印象深刻、奖赏你一个你永远难忘之夜的男性生态建筑业主之后。";
			} else if (slave.father === SID.PC) {
				data.origin = "你孕育$him，是在一位对你的工作印象深刻、奖赏你一个你永远难忘之夜的女生态建筑业主之后。";
			} else {
				data.origin = "你收到$him作为一位对你的工作印象深刻的生态建筑业主所赠的礼物。";
				data.weekAcquired = random(-104, -1);
			}
			data.tattoo = "他把你以前那家生态建筑工程公司的几何标志激光纹在后颈上。";
			break;
		case "construction":
		case "worksite helper":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "你因为一连串女人拒绝你的搭讪，于是把 $him 繁殖在了自己身上。";
			} else if (slave.mother === SID.PC) {
				data.origin = "你是在任务圆满完成、与同事们一起庆祝的时候，受孕了 $him。";
			} else if (slave.father === SID.PC) {
				data.origin = "一声挑逗的口哨演变成一场性爱欢闹，九个月后带来了意想不到的惊喜。";
			} else {
				data.origin = "你收到了 $him 作为礼物，酬谢你为建筑公司带来的所有工作。";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "他后颈上激光纹着你曾合作过的建筑公司的标志。";
			break;
		case "medicine":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "$He是在一次成功的雌雄同体自我繁殖实验后受孕的。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He是在你职业生涯早期一次失败的避孕实验后受孕的。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He是你要与一名可爱护士婚外情的产物，这名护士曾在不止一个方面帮助过你。";
			} else {
				data.origin = "你留下了 $him after $his 主人没有支付你为他做手术的账单 $him.";
				data.weekAcquired = random(-104, -1);
			}
			data.tattoo = "他把你的个人符号纹在了脖子的背面：肉眼看不见，但在医学影像上却清晰可见。";
			break;
		case "medical assistant":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "$He是在一次成功的雌雄同体自我繁殖实验后受孕的。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He 是一场失败代孕计划的产物。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He是 you 与一位共事过的可爱护士私情的结晶。";
			} else {
				data.origin = "你得以留下 $him，因为 $he被当作不受欢迎的抵债品交给了诊所。";
				data.weekAcquired = random(-52, -1);
			}
			data.tattoo = "他背上纹着你曾工作过的诊所的标志，纹在脖子上：肉眼看不见，但在医学影像上却清晰可见。";
			break;
		case "nurse":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "$He是在对雌雄同体自我繁殖进行一些自我实验后受孕的。";
			} else if (slave.mother === SID.PC) {
				data.origin = "当你决定摆弄 IFV 工具时，$He 在你的子宫里扎根了。";
			} else if (slave.father === SID.PC) {
				data.origin = "你提供了 $his 受孕所需的精子，但客户在孩子出生后反悔了，所以你主动提出照顾 $him.";
			} else {
				data.origin = "你得以留下 $him，因为 $he被当作不受欢迎的抵债品交给了诊所。";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "他背上纹着你曾工作过的诊所的标志，纹在脖子上：肉眼看不见，但在医学影像上却清晰可见。";
			break;
		case "celebrity":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "$He 是在一夜狂欢和一场醉酒打赌后怀上的。 $He 几乎毁了你的职业生涯。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He 是在一夜狂欢和避孕套破裂后怀上的。 $He 差点毁了你的职业生涯。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He 是在一夜狂欢和避孕套破裂后怀上的。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else {
				data.origin = "$He 是你明星生涯时期的骨肉皮之一。";
				data.weekAcquired = random(-208, -1);
				data.tattoo = "他的后背纹着你的签名，周围环绕着爱心，纹在 $his neck. $He got the tattoo when $he was still free.";
			}
			break;
		case "rising star":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "一位选角经纪人告诉你，想要主角就得去操自己。你照做了，但由此导致的怀孕迫使你只能当群众演员。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else if (slave.mother === SID.PC) {
				data.origin = "一位导演提出用你的身体换取主角。你照做了，但由此导致的怀孕迫使你只能当群众演员。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈部。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He 是在一夜狂欢和避孕套破裂后受孕的。作为额外的好处，你让怀孕的姑娘不再与你争夺角色。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else {
				data.origin = "$He 是你明星生涯时期的骨肉皮之一。";
				data.weekAcquired = random(-104, -1);
				data.tattoo = "他的后背纹着你的签名，周围环绕着爱心，纹在 $his neck. $He got the tattoo when $he was still free.";
			}
			break;
		case "child star":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "一个下流的选角经纪人让你操自己来换取一个重要角色。你照做了，但由此导致的怀孕毁了你的机会。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else if (slave.mother === SID.PC) {
				data.origin = "一个下流的导演提出，只要你和他上床就给你一个重要角色。不用说，一个怀孕的年轻女孩可拿不到多少角色。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else if (slave.father === SID.PC) {
				data.origin = "你的一位年长粉丝得到了见你的机会。你给她的东西远超她的预期。";
				data.tattoo = "$He 的后背纹着你的签名，周围环绕着爱心，纹在 $his 颈后。";
			} else {
				data.origin = "$He当时是你当红时期的一个狂热粉丝。";
				data.weekAcquired = random(-52, -1);
				data.tattoo = "他的后背纹着你的签名，周围环绕着爱心，纹在 $his neck. $He got the tattoo when $he was still free.";
			}
			break;
		case "escort":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "一位客户支付了你一大笔信用点，就为了证明你确实能操自己。 $He 就是那个收益丰厚的夜晚的产物。";
				data.tattoo = "他身上纹着你的专属徽记，位置在左胸。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He 是与一位客户无保护措施的性行为所致。他支付了你一大笔钱，让你享受他的孩子在你体内成长的过程。";
				data.tattoo = "$He has the number of times 你怀着他时，他父亲射在了你体内 $him tattooed down $his back.";
			} else if (slave.father === SID.PC) {
				data.origin = "他是你与一名客户无保护性行为的结果。多年后，他的母亲追踪到你，逼迫你收留他。";
				data.weekAcquired = -slave.actualAge*52 - slave.birthWeek + random(92, 196);
				data.tattoo = "他怒气冲冲地把你的名字纹在了右肩。";
			} else {
				data.origin = "$He曾是一名同行陪侍，很受你欢迎。";
				data.weekAcquired = random(-104, -1);
				data.tattoo = "$He身上纹着你的专属徽记，位置在$his左胸。$He在与你合演色情片后纹了这个纹身。";
			}
			data.nonPCpregSource = SID.CLIENT;
			break;
		case "prostitute":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "一位顾客付给你一大笔信用点，为了证明你真的能操自己。 $He 是那一夜的产物。";
				data.tattoo = "他身上纹有你的身份号码，纹在右胸。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He 是与一位顾客发生无保护措施的性行为后怀孕的结果。在妓院里，使用避孕措施是完全可选的。";
				data.tattoo = "他身上纹有你的身份号码，纹在右胸。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He 是一次与客人发生无保护性行为的结果。 多年后，$His 母亲追踪到了你 $his birth to force $him upon you.";
				data.weekAcquired = -slave.actualAge*52 - slave.birthWeek + random(92, 196);
				data.tattoo = "他怒气冲冲地把你的名字纹在了右肩。";
			} else {
				data.origin = "$He是一名同为妓女的同行，你经常和$him同住。";
				data.weekAcquired = random(-52, -1);
				data.tattoo = "$He $his ID number tattooed on $his left breast.";
			}
			data.nonPCpregSource = SID.CLIENT;
			break;
		case "child prostitute":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "一位顾客付给你一大笔信用点，为了证明你真的能操自己。 $He 是那一晚的结果，令所有人惊讶。";
				data.tattoo = "他身上纹有你的身份号码，纹在右胸。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He 是与一位顾客发生无保护措施的性行为导致的。看来你并不是太年轻就怀孕了。";
				data.tattoo = "他身上纹有你的身份号码，纹在右胸。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He 是一次与客人发生无保护性行为的结果。 $His 母亲把你的孩子遗弃在妓院门口。";
				data.tattoo = "他身上纹有你的身份号码，纹在右胸。";
			} else {
				if (slave.actualAge >= V.PC.actualAge + 10) {
					data.origin = "$He曾是一名同行性工作者，对你而言就像父母一样。";
				} else {
					data.origin = "$He曾是一名未成年的同行性工作者，你经常和$him一起玩耍。";
				}
				data.weekAcquired = random(-26, -1);
				data.tattoo = "$He $his ID number tattooed on $his left breast.";
			}
			data.nonPCpregSource = SID.CLIENT;
			break;
		case "gang":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "$He 是一次大买卖之后彻夜吸毒和无保护性行为的结果。当时喝了不少酒，才勉强接受了自己醉醺醺地把自己搞怀孕了这个事实。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He 是在大赚一笔后，一夜吸毒和未采取保护措施性行为的结果。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He 是你所弄怀孕的其中一个性玩具生下的孩子。";
			} else {
				data.origin = "你俘虏了$him是在你向拱顶都市过渡期间";
				data.weekAcquired = 0;
			}
			data.tattoo = "他身上纹着你从前帮派的标记，纹在脖子上。";
			break;
		case "hoodlum":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "喝醉后拿自己身上哪些洞能塞进什么、不能塞进什么来打赌，这种事可没法向因此出生的孩子解释。";
			} else if (slave.mother === SID.PC) {
				data.origin = "不得不用性来换取恩惠并不罕见，而在 $his 情况，你最终得到的远比你预想的多。";
			} else if (slave.father === SID.PC) {
				data.origin = "鉴于所有那些随意的无保护性行为，你当上爸爸也不足为奇。";
			} else {
				data.origin = "你在他向生态建筑过渡期间，把$him从帮派手中……";
				data.weekAcquired = 0;
			}
			data.tattoo = "他身上纹着你曾混过的帮派的标志，纹在脖子上。";
			break;
		case "street urchin":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "为了从帮派那里得到任何好处，你常常不得不满足他们的要求。当他们成功让你为了他们把自己搞怀孕时，可真是笑翻了。";
			} else if (slave.mother === SID.PC) {
				data.origin = "在后巷里消磨时光、做爱并不罕见，而在没有任何防护措施的情况下，你最终发现自己怀上了孩子。";
			} else if (slave.father === SID.PC) {
				data.origin = "在后巷里消磨时光、做爱并不罕见，但在没有任何防护措施的情况下，怀孕的事时有发生。";
			} else {
				data.origin = "你带走了$him，而不是让$him在街头流浪。";
				data.weekAcquired = 0;
			}
			data.tattoo = "他身上纹着你曾交往过的帮派的标志，纹在脖子上。";
			break;
		case "servant":
		case "handmaiden":
		case "child servant":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "你已故的主人喜欢以创造性的方法使用他的仆人。他用你的精子使你受孕，九个月后，你的$daughter出生了。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He 是你已故主人的另一名仆从。 $He 他在你的子宫里待了九个月，拜你的主人所赐。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He是你的已故主人的另一名仆人。你的主人允许你让$his的母亲怀孕。";
			} else if (V.PC.vagina !== -1) {
				data.origin = "他是你已故主人的另一名仆从。 $He 帮助你生下了 $his 的孩子。";
			} else {
				data.origin = "$He 是你已故主人的另一名仆从。";
			}
			// If the late Master's death date is recorded anywhere, this should match to that.
			data.weekAcquired = random(-26, -1);
			data.tattoo = "$He 的主人印记在 $his 左胸上。";
			data.nonPCpregSource = SID.FORMERMASTER;
			break;
		case "BlackHat":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "$He是在显示器光芒和750转/分风扇的安抚嗡鸣下，大捞一笔后尽情庆祝一夜的结果。要接受自己醉醺醺地把自己搞怀孕这件事，可花了不少酒。";
			} else if (slave.mother === SID.PC) {
				data.origin = "$He是一名入侵者暴力破解你的防火墙、使你的快感传感器过载，并让一个损坏的数据包溜进来所造成的结果。你灌了些烈酒迅速清空自己的内存和缓存，却完全不知道是谁把$him种进了你的子宫。";
			} else if (slave.father === SID.PC) {
				data.origin = "$He是通过一桩换取安全数据访问权的交易而出生的。九个月后，你的$daughter出生了。";
			} else {
				data.origin = "$He曾是一名案件官，失联后被你抓获。";
				data.weekAcquired = random(-26, -1);
			}
			data.tattoo = "$He 把你以前的数字名片纹在了 $his 的脖子上。";
			break;
		case "hacker":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "你是在看了自己获取的一些私人视频后，才有了自慰的想法。要接受醉酒后让自己怀孕的念头，需要喝不少酒。";
			} else if (slave.mother === SID.PC) {
				data.origin = "原本想搞一场有利可图的骗局，结果你却和池塘里更大的鱼发生了关系。$He就是那次幽会的结果。";
			} else if (slave.father === SID.PC) {
				data.origin = "一点数据操作，突然你就成了代替 $his 原本父亲的精子捐赠者。多年后 $he 找到了 $his 条路来到你面前。";
				data.weekAcquired = random(-208, -1);
			} else {
				data.origin = "$He是你转入地下后想要让其闭嘴的人。";
				data.weekAcquired = random(-52, -1);
			}
			data.tattoo = "$He把你的加密网名纹在了$his脖子上。";
			break;
		case "script kiddy":
			if (slave.mother === SID.PC && slave.father === SID.PC) {
				data.origin = "仅仅因为你在网上看到过，并不意味着你应该去尝试。你试了，现在你既是骄傲的母亲又是骄傲的父亲。";
			} else if (slave.mother === SID.PC) {
				data.origin = "你在掩盖行踪时有点马虎，让一个受冒犯的对手追踪到了你。由此引发的对峙倒不算太不愉快，但接下来的几年简直是地狱。";
			} else if (slave.father === SID.PC) {
				data.origin = "你想看看自己能多轻易地骗某个女孩相信你很有名。结果那场性爱让你染上了$daughter。";
			} else {
				data.origin = "$He是个倒霉的傻瓜，被你骗得把自己变成了奴隶。";
				data.weekAcquired = random(-52, -1);
			}
			data.tattoo = "$He把您的网络昵称纹在了$his的脖子上。";
			break;
		default:
			data.origin = "你在牌局上赢下了$him，这是你成为弧区所有者之前作为闲散富人生活的一件纪念品。";
			data.weekAcquired = random(-104, -1);
			data.tattoo = "$He在$his的后颈上纹着一座生态建筑的剪影。";
	}
	if (slave.fetish === Fetish.MINDBROKEN) {
		if (!isAmputee(slave)) {
			data.origin = "你带著 $him 进入了弧形都市的思维崩溃者，不过是个行走的、可供玩弄的洞穴集合罢了。";
		} else {
			data.origin = "你把$him精神崩溃地带进生态建筑，她几乎只是个肉便器。";
		}
	}

	return {
		preview: data.origin,
		apply: updateSlave,
	};

	function updateSlave() {
		slave.origin = data.origin;
		if (data.weekAcquired !== undefined) {
			slave.weekAcquired = data.weekAcquired;
		}
		slave.custom.tattoo = data.tattoo;
		if (data.nonPCpregSource && slave.preg > 0 && slave.pregSource !== SID.PC) {
			slave.pregSource = data.nonPCpregSource;
		}
	}
};

/**
 * @param {object} option
 * @param {Array<startingGirlsOptionsPreset>} set
 * @param {boolean} showTextbox
 */
App.StartingGirls.addSet = function(option, set, showTextbox) {
	set.forEach((preset) => {
		if (preset.extreme === undefined || preset.extreme === V.seeExtreme) {
			option.addValue(preset.name, preset.value);
			if (preset.style) {
				option[preset.style]();
			}
		}
	});
	if (showTextbox) {
		option.showTextBox();
	}
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} cheat
 * @returns {DocumentFragment}
 */
App.StartingGirls.physical = function(slave, cheat = false) {
	const el = new DocumentFragment();
	const options = new App.UI.OptionsGroup();
	let option;

	option = options.addOption("状况", "condition", slave.health)
		.addValueList([["不健康", -40], ["健康", 0], ["非常健康", 40], ["极其健康", 80], ["异常健康", 100]]);
	if (cheat) {
		option.showTextBox();
		options.addOption("短期损伤", "shortDamage", slave.health).showTextBox();
		options.addOption("长期损伤", "longDamage", slave.health).showTextBox();
		options.addOption("疾病", "illness", slave.health)
			.addValueList([
				["未患病", 0],
				["身体略有不适", 1],
				["轻微疾病", 2],
				["患病", 3],
				["重病", 4],
				["危重疾病", 5],
			]);
		options.addOption("疲劳", "tired", slave.health).showTextBox();

		options.addOption("催情药成瘾", "addict", slave).showTextBox();
		options.addOption("化学物质蓄积", "chem", slave).showTextBox();
		options.addOption("激素平衡", "hormoneBalance", slave)
			.addValueList([
				["极度男性化", -400],
				["极其男性化", -300],
				["高度男性化", -200],
				["非常男性化", -100],
				["男性", -20],
				["中性", 0],
				["女性", 20],
				["非常女性化", 100],
				["高度女性化", 200],
				["极其女性化", 300],
				["极度女性化", 400],
			])
			.showTextBox().pulldown();
	}

	options.addOption(`自然成年身高：${heightToEitherUnit(slave.natural.height)}`, "height", slave.natural).showTextBox({unit: "cm"})
		.addRange(145, 150, "<", "Petite")
		.addRange(155, 160, "<", "Short")
		.addRange(165, 170, "<", "Average")
		.addRange(180, 185, "<", "Tall")
		.addRange(190, 185, ">=", "非常高");
	option = options.addCustomOption(`自然成年平均身高为 ${heightToEitherUnit(Height.mean(slave.nationality, slave.race, slave.genes, 20))}`)
		.addButton(
			"Make average",
			() => resyncSlaveHeight(slave),
			""
		);
	if (cheat || slave.geneticQuirks.dwarfism === 2) {
		option.addButton(
			"Make dwarf",
			() => slave.natural.height = Height.random(slave, {limitMult: [-4, -1], spread: 0.15}),
			""
		);
	}
	if (cheat || slave.geneticQuirks.gigantism === 2) {
		option.addButton(
			"Make giant",
			() => slave.natural.height = Height.random(slave, {limitMult: [3, 10], spread: 0.15}),
			""
		);
	}
	options.addOption(`当前身高：${heightToEitherUnit(slave.height)}`, "height", slave).showTextBox({unit: "cm"})
		.addRange(Height.forAge(145, slave), Height.forAge(150, slave), "<", `对于年龄来说娇小`)
		.addRange(Height.forAge(155, slave), Height.forAge(160, slave), "<", "对于年龄来说较矮")
		.addRange(Height.forAge(165, slave), Height.forAge(170, slave), "<", "年龄平均身高")
		.addRange(Height.forAge(180, slave), Height.forAge(185, slave), "<", "年龄偏高")
		.addRange(Height.forAge(190, slave), Height.forAge(185, slave), ">=", "年龄很高");
	options.addCustomOption(`${slave.physicalAge} 岁者的平均身高为 ${heightToEitherUnit(Height.mean(slave))}`)
		.addButton(
			"根据成年身高按年龄缩放",
			() => slave.height = Height.forAge(slave.natural.height, slave),
			""
		);

	if (cheat) {
		options.addOption("身高植入物", "heightImplant", slave)
			.addValueList([
				["-10 厘米", -1],
				["无", 0],
				["+10 厘米", 1],
			]);
	}

	option = options.addOption("体重", "weight", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.weight, cheat);

	option = options.addOption("肌肉", "muscles", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.muscles, cheat);

	option = options.addOption("腰围", "waist", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.waist, cheat);

	if (V.seeExtreme === 1) {
		if (cheat) {
			options.addOption("假肢接口", "PLimb", slave)
				.addValueList([
					["无", 0],
					["基础", 1],
					["高级", 2],
					["四足", 3],
				]);
		}

		for (const limb of ["arm", "leg"]) {
			for (const side of ["left", "right"]) {
				if (slave[limb][side]) {
					option = options.addOption(`${capFirstChar(side)} ${limb}：存在`, "type", slave[limb][side]);
					option.addValue("自然", 1);
					option.customButton("Amputate",
						() => {
							slave[limb][side] = null;
						},
						""
					);
					if (cheat ) {
						if (slave.PLimb.isBetween(0, 3)) {
							option.addValueList([
								["简易义肢", 2],
								["高级：性", 3],
								["高级：美容", 4],
								["高级：战斗", 5],
							]);
						}
						if (slave.PLimb.isBetween(1, 3)) {
							option.addValue("赛博格", 6);
						}
						if (slave.PLimb === 3) {
							option.addValueList([
								["猫科：结构", 7],
								["犬科：结构", 8],
								["猫科：战斗", 9],
								["犬科：战斗", 10],
							]);
						}
					}
				} else {
					options.addCustomOption(`${capFirstChar(side)} ${limb}：已截肢`)
						.addButton("Restore",
							() => {
								if (limb === "arm") {
									slave[limb][side] = new App.Entity.ArmState();
								} else {
									slave[limb][side] = new App.Entity.LegState();
								}
							},
							""
						);
				}
			}
		}
	}

	if (cheat) {
		options.addOption("义尾接口", "PTail", slave)
			.addValue("无", 0).off().addCallback(()=>{
				slave.tail = "none";
				slave.tailShape = "none";
			})
			.addValue("已安装", 1).on();
		if (slave.PTail) {
			options.addOption("尾巴用途", "tail", slave)
				.addValueList([
					["无", "none"],
					["模块化", "mod"],
					["性", "sex"],
					["战斗", "combat"],
					["毒刺", "stinger"],
				]);

			options.addOption("尾巴形状", "tailShape", slave)
				.addValueList([
					["无", "none"],
					["猫", "cat"],
					["豹", "leopard"],
					["虎", "tiger"],
					["美洲豹", "jaguar"],
					["狮子", "lion"],
					["狗", "dog"],
					["狼", "wolf"],
					["胡狼", "jackal"],
					["狐狸", "fox"],
					["九尾狐", "kitsune"],
					["狸猫", "tanuki"],
					["浣熊", "raccoon"],
					["兔子", "rabbit"],
					["松鼠", "squirrel"],
					["马", "horse"],
					["鸟", "bird"],
					["凤凰", "phoenix"],
					["孔雀", "peacock"],
					["渡鸦", "raven"],
					["天鹅", "swan"],
					["绵羊", "sheep"],
					["奶牛", "cow"],
					["瞪羚", "gazelle"],
					["鹿", "deer"],
					["魅魔", "succubus"],
					["龙", "dragon"],
				]);
			options.addOption("尾巴颜色", "tailColor", slave)
				.addValue (`与主要发色相符（${slave.hColor}）`, slave.hColor)
				.addValue("白色", "white").off()
				.addComment(`更丰富的着色选项可在“沙龙”标签页中找到`);
		}
	}

	if (cheat) {
		options.addOption("义体背部接口", "PBack", slave)
			.addValue("无", 0).off().addCallback(()=>{
				slave.appendages = "none";
				slave.wingsShape = "none";
			})
			.addValue("已安装", 1).on();
		if (slave.PBack) {
			options.addOption("附肢类型", "appendages", slave)
				.addValueList([
					["无", "none"],
					["模块化", "mod"],
					["飞行", "flight"],
					["性", "sex"],
					["战斗：猎鹰", "falcon"],
					["战斗：蛛形", "arachnid"],
					["战斗：海怪", "kraken"],
				]);

			options.addOption("翅膀形状", "wingsShape", slave)
				.addValueList([
					["无", "none"],
					["天使", "angel"],
					["炽天使", "seraph"],
					["恶魔", "demon"],
					["龙", "dragon"],
					["凤凰", "phoenix"],
					["鸟", "bird"],
					["仙子", "fairy"],
					["蝴蝶", "butterfly"],
					["飞蛾", "moth"],
					["昆虫", "insect"],
					["邪恶", "evil"],
				]);
			options.addOption("附肢颜色", "appendagesColor", slave)
				.addValue (`与主要发色相符（${slave.hColor}）`, slave.hColor)
				.addValue("白色", "white").off()
				.addComment(`更丰富的着色选项可在“沙龙”标签页中找到`);
		}
	}

	el.append(options.render());
	return el;
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} cheat
 * @returns {DocumentFragment}
 */
App.StartingGirls.upper = function(slave, cheat = false) {
	const el = new DocumentFragment();
	const options = new App.UI.OptionsGroup();
	let option;

	option = options.addOption("面部外观", "faceShape", slave);
	for (const [key, shape] of App.Medicine.Modification.faceShape) {
		if (shape.hasOwnProperty("requirements") && !shape.requirements) {
			continue;
		}
		option.addValue(capFirstChar(key), key);
	}
	option = options.addOption("面部吸引力", "face", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.face, cheat);

	if (cheat) {
		options.addOption("面部植入物", "faceImplant", slave)
			.addValueList([
				["无", 0],
				["细微改善", 15],
				["明显改动", 35],
				["大幅改造", 65],
				["恐怖谷", 100],
			])
			.showTextBox();
	}
	option = options.addOption("自然瞳色", "origColor", slave.eye)
		.showTextBox();
	for (const color of App.Medicine.Modification.eyeColor.map(color => color.value)) {
		option.addValue(capFirstChar(color), color);
	}
	option.addGlobalCallback(() => resetEyeColor(slave))
		.pulldown();

	/** @type {("left"|"right")[]} */
	const sides = ["left", "right"];
	for (const side of sides) {
		if (slave.eye[side]) { // has eye
			let option = options.addOption(`${capFirstChar(side)} 视力`, "vision", slave.eye[side]);
			option.addValueList([["正常", 2], ["近视", 1]]);
			if (V.seeExtreme === 1) {
				option.addValue("失明", 0);
			} else {
				if (slave.eye[side].vision === 0) {
					slave.eye[side].vision = 2;
				}
			}
			if (cheat) {
				option = options.addOption(`${capFirstChar(side)} 眼睛类型`, "type", slave.eye[side])
					.addValueList([
						["正常", 1, () => eyeSurgery(slave, side, "normal")],
						["玻璃", 2, () => eyeSurgery(slave, side, "glass")],
					]);
				option.addValue("赛博格", 3, () => eyeSurgery(slave, side, "cybernetic"));
				if (V.seeExtreme === 1) {
					option.customButton("Remove eye", () => eyeSurgery(slave, side, "remove"), "");
				}
			}
			option = options.addOption(`${capFirstChar(side)} 瞳孔形状`, "pupil", slave.eye[side])
				.showTextBox();
			for (const color of App.Medicine.Modification.eyeShape.map(shape => shape.value)) {
				option.addValue(capFirstChar(color), color);
			}
			option.pulldown();

			option = options.addOption(`${capFirstChar(side)} 巩膜颜色`, "sclera", slave.eye[side])
				.showTextBox();
			for (const color of App.Medicine.Modification.eyeColor.map(color => color.value)) {
				option.addValue(capFirstChar(color), color);
			}
			option.pulldown();
		} else {
			option = options.addCustomOption(`缺失 ${side} 眼睛`)
				.addButton("Restore natural", () => eyeSurgery(slave, side, "normal"));
			if (cheat) {
				option.addButton("Cybernetic", () => eyeSurgery(slave, side, "cybernetic"));
			}
		}
	}
	if (cheat) {
		options.addOption("耳形", "earShape", slave)
			.addValueList([
				["正常", "normal"],
				["耳洞", "holes"],
				["无/平滑", "none"],
				["受损", "damaged"],
				["尖形", "pointy"],
				["精灵式", "elven"],
				["兽人式", "orcish"],
				["奶牛", "cow"],
				["绵羊", "sheep"],
				["瞪羚", "gazelle"],
				["鹿", "deer"],
				["鸟", "bird"],
				["龙", "dragon"],
			]);

		options.addOption("顶部耳朵", "earT", slave)
			.addValueList([
				["无", "none"],
				["猫", "cat"],
				["豹", "leopard"],
				["虎", "tiger"],
				["美洲豹", "jaguar"],
				["狮子", "lion"],
				["狗", "dog"],
				["狼", "wolf"],
				["胡狼", "jackal"],
				["狐狸", "fox"],
				["浣熊", "raccoon"],
				["兔子", "rabbit"],
				["松鼠", "squirrel"],
				["马", "horse"],
			]);
		options.addOption("顶部耳朵颜色", "earTColor", slave)
			.addValue (`与主要发色相符（${slave.hColor}）`, slave.hColor)
			.addValue("无毛", "hairless").off()
			.addComment(`沙龙标签页中提供更丰富的染色选项，只要这里未选择无毛即可`);
	}

	option = options.addOption("听力", "hears", slave);
	option.addValueList([["正常", 0], ["重听", -1]]);
	if (V.seeExtreme === 1) {
		option.addValue("失聪", -2);
	} else if (slave.hears === -2) {
		slave.hears = -1;
	}
	if (cheat) {
		options.addOption("耳朵植入物", "earImplant", slave)
			.addValue("已植入", 1).on()
			.addValue("无", 0).off();
		if (slave.earT !== "none") {
			const choice = {
				do: (slave.earTNatural === 1) ? 2 : (slave.earImplant === 1) ? 1 : 0
			};
			const changeEarT = (value) => {
				if (value === 0) {
					slave.earImplant = 0;
					slave.earTNatural = 0;
				} else if (value === 1) {
					slave.earImplant = 1;
					slave.earTNatural = 0;
				} else if (value === 2) {
					slave.earImplant = 0;
					slave.earTNatural = 1;
				}
			};
			option = options.addOption("耳尖类型", "do", choice)
				.addValue("自然", 2)
				.addCallback(() => changeEarT(2))
				.addValue("通过植入物生效", 1)
				.addCallback(() => changeEarT(1))
				.addValue("无功能", 0)
				.addCallback(() => changeEarT(0));
		}
	}

	option = options.addOption("嘴唇", "lips", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.lips, cheat);

	if (cheat) {
		options.addOption("嘴唇植入物", "lipsImplant", slave)
			.addValueList([
				["无", 0],
				["正常", 10],
				["大", 20],
				["巨大", 30],
			]).showTextBox();
	}

	options.addOption("声音", "voice", slave)
		.addValueList([["无声", 0], ["低沉", 1], ["正常", 2], ["高亢", 3]]);

	if (V.seeExtreme === 1) {
		options.addOption("嗅觉能力", "smells", slave)
			.addValueList([["正常", 0], ["无", -1]]);

		options.addOption("味觉能力", "tastes", slave)
			.addValueList([["正常", 0], ["无", -1]]);
	}

	if (slave.voice !== 0) {
		options.addOption(V.language, "accent", slave)
			.addValueList([
				["无口音", 0],
				[`好听的${aNational(slave.nationality)}口音`, 1],
				[`浓重的${aNational(slave.nationality)}口音`, 2],
				["不流利", 3]
			]);
	}

	option = options.addOption("牙齿", "teeth", slave)
		.addValueList([
			["歪斜", "crooked"],
			["有缝隙", "gapped"],
			["牙套", "straightening braces"]
		]);

	if (slave.physicalAge >= 12) {
		option.addValue("整齐", "normal");
	} else if (slave.physicalAge >= 6) {
		option.addValue("成年与儿童混合", "mixed");
	} else {
		option.addValue("婴儿", "baby");
	}
	if (cheat) {
		option.addValueList([
			["尖形", "pointy"],
			["尖牙", "fangs"],
			["尖牙", "fang"],
			["尖牙", "fangs"],
			["美容牙套", "cosmetic braces"],
			["可移除", "removable"]
		]);
	}

	options.addOption("乳房", "boobs", slave).showTextBox({unit: "CCs"})
		.addRange(200, 200, "<=", "平坦（AA罩杯）")
		.addRange(300, 300, "<=", "较小（A罩杯）")
		.addRange(400, 400, "<=", "中等（B罩杯）")
		.addRange(500, 500, "<=", "健康（C罩杯）")
		.addRange(800, 800, "<=", "较大（DD罩杯）")
		.addRange(1200, 1200, "<=", "非常大（G杯）")
		.addRange(2050, 2050, "<=", "巨大（K杯）")
		.addRange(3950, 3950, "<=", "巨大无比（Q杯）")
		.addRange(6000, 6000, "<=", "Monstrous")
		.addRange(8000, 6000, ">", "科学实验");

	options.addOption("遗传乳房大小", "boobs", slave.natural).showTextBox({unit: "CCs"})
		.addRange(200, 200, "<=", "Flat (AA-cup)")
		.addRange(300, 300, "<=", "Small (A-cup)")
		.addRange(400, 400, "<=", "Medium (B-cup)")
		.addRange(500, 500, "<=", "Healthy (C-cup)")
		.addRange(800, 800, "<=", "Large (DD-cup)")
		.addRange(1200, 1200, "<=", "Very Large (G-cup)")
		.addRange(2050, 2050, "<=", "Huge (K-cup)")
		.addRange(3950, 3950, "<=", "Massive (Q-cup)")
		.addRange(6000, 6000, "<=", "Monstrous")
		.addRange(8000, 6000, ">", "Science Experiment");

	options.addOption("乳房植入物类型", "boobsImplantType", slave)
		.addValueList([
			["无", "none", () => slave.boobsImplant = 0],
			["正常", "normal", () => slave.boobsImplant = slave.boobsImplant || 200],
			["字符串", "string", () => slave.boobsImplant = slave.boobsImplant || 200],
			["可填充", "fillable", () => slave.boobsImplant = slave.boobsImplant || 200],
			["高级可填充", "advanced fillable", () => slave.boobsImplant = slave.boobsImplant || 200],
			["超级可填充", "hyper fillable", () => slave.boobsImplant = slave.boobsImplant || 200],
		]);

	if (slave.boobsImplantType !== "none") {
		options.addOption("乳房植入物体积", "boobsImplant", slave).showTextBox({unit: "CCs"})
			.addValue("无", 0)
			.addRange(200, 200, "<=", "Flat (AA-cup)")
			.addRange(300, 300, "<=", "Small (A-cup)")
			.addRange(400, 400, "<=", "Medium (B-cup)")
			.addRange(500, 500, "<=", "Healthy (C-cup)")
			.addRange(800, 800, "<=", "Large (DD-cup)")
			.addRange(1200, 1200, "<=", "Very Large (G-cup)")
			.addRange(2050, 2050, "<=", "Huge (K-cup)")
			.addRange(3950, 3950, "<=", "Massive (Q-cup)")
			.addRange(6000, 6000, "<=", "Monstrous")
			.addRange(8000, 6000, ">", "Science Experiment")
			.addGlobalCallback(() => slave.boobs = Math.max(slave.boobs, slave.boobsImplant))
			.addComment(`增加乳房体积以产生最终的乳房尺寸。`);
	}

	option = options.addOption("自然形状", "boobShape", slave)
		.addValueList([
			["正常", "normal"],
			["挺拔", "perky"],
			["下垂", "saggy"],
			["鱼雷形", "torpedo-shaped"],
			["朝下", "downward-facing"],
			["间距宽", "wide-set"],
		]);
	if (slave.boobsImplant / slave.boobs >= 0.90) {
		option.addValue("球形", "spherical");
	}

	options.addOption("泌乳", "lactation", slave)
		.addValue("人工", 2, () => slave.lactationDuration = 2)
		.addValue("自然", 1, () => slave.lactationDuration = 2)
		.addValue("无", 0);

	options.addOption("泌乳适应", "lactationAdaptation", slave).showTextBox();

	option = options.addOption("乳头", "nipples", slave)
		.addValueList([
			["巨大", "huge"],
			["肿胀", "puffy"],
			["内陷", "inverted"],
			["部分内陷", "partially inverted"],
			["极小", "tiny"],
			["可爱", "cute"],
			["可插入", "fuckable"],
		]);
	if (slave.boobsImplant / slave.boobs >= 0.90) {
		option.addValue("扁平", "Cute");
	}
	if (cheat) {
		option.addValue("可插入", "fuckable");
	}

	options.addOption("乳晕", "areolae", slave)
		.addValueList([["正常", 0], ["大", 1], ["宽", 2], ["巨大", 3], ["巨大", 4]]);

	options.addOption("肩部", "shoulders", slave)
		.addValueList([["非常窄", -2], ["窄", -1], ["女性", 0], ["宽", 1], ["非常宽", 2]]);
	options.addOption("肩部植入物", "shouldersImplant", slave)
		.addValueList([["严重收窄", -2], ["收窄", -1], ["未改造", 0], ["已加宽", 1], ["大幅加宽", 2]]);


	el.append(options.render());
	return el;
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} cheat
 * @returns {DocumentFragment}
 */
App.StartingGirls.lower = function(slave, cheat = false) {
	const el = new DocumentFragment();
	const {he} = getPronouns(slave);
	const options = new App.UI.OptionsGroup();
	let option;

	if (cheat) {
		options.addOption("腹部植入物", "bellyImplant", slave)
			.addValueList([
				["无植入物", -1],
				["已植入但未填充", 0],
				["看起来像怀孕初期", 1500],
				["看起来怀孕", 5000],
				["看起来孕肚巨大", 10000],
				["看起来足月", 15000],
				["怀孕到非人程度", 150000],
				["超级怀孕", 300000],
			]).showTextBox();

		options.addOption("腹部液体", "bellyFluid", slave).showTextBox({unit: "MLs"})
			.addValue("空", 0)
			.addRange(100, 100, "<=", "Bloated")
			.addRange(2000, 2000, "<=", "明显膨胀")
			.addRange(5000, 5000, "<=", "非常饱胀")
			.addRange(10000, 10000, "<=", "快要爆开");

		options.addOption("腹部下垂", "bellySag", slave).showTextBox();

		options.addOption("内脏破裂", "burst", slave)
			.addValue("正常", 0).off()
			.addValue("爆裂", 1).on();
	}

	option = options.addOption("胯部", "hips", slave)
		.addValueList([["非常窄", -2], ["窄", -1], ["正常", 0], ["宽", 1], ["非常宽", 2]]);
	if (cheat) {
		option.addValue("异常宽阔", 3);
	}
	options.addOption("胯部植入物", "hipsImplant", slave)
		.addValueList([["严重收窄", -2], ["收窄", -1], ["未改造", 0], ["已加宽", 1], ["大幅加宽", 2]]);

	option = options.addOption("臀部", "butt", slave)
		.addValueList([["扁平", 0], ["小", 1], ["丰满", 2], ["大", 3], ["巨大", 4], ["巨大", 5], ["巨大", 6], ["巨大", 7]]);
	if (cheat) {
		option.showTextBox();
	}

	if (cheat) {
		options.addOption("臀部植入物类型", "buttImplantType", slave)
			.addValueList([
				["无", "none"],
				["正常", "normal"],
				["字符串", "string"],
				["可填充", "fillable"],
				["高级可填充", "advanced fillable"],
				["超级可填充", "hyper fillable"],
			]);

		options.addOption("臀部植入物尺寸", "buttImplant", slave).showTextBox()
			.addValue("无", 0)
			.addValue("植入物", 1)
			.addValue("大号植入物", 2)
			.addValue("可填充植入物", 3)
			.addRange(8, 8, "<=", "高级可填充植入物")
			.addRange(9, 9, ">=", "超高填充植入物");
	}

	const oldAnus = slave.anus;
	options.addOption("肛门", "anus", slave)
		.addValue("未开发", 0, () => {
			slave.analArea = 1;
		})
		.addValue("正常", 1, () => {
			slave.analArea = Math.clamp(slave.analArea + (1 - oldAnus), 1, 3);
		})
		.addValue("经验丰富", 2, () => {
			slave.analArea = Math.clamp(slave.analArea + (2 - oldAnus), 2, 4);
		})
		.addValue("洞开", 3, () => {
			slave.analArea = Math.clamp(slave.analArea + (3 - oldAnus), 3, 5);
		});

	if (slave.anus > 0) {
		let comment;
		if (slave.analArea <= slave.anus) {
			comment = "最近被撑大到了当前尺寸。";
		} else if (slave.analArea - slave.anus === 1) {
			comment = "已适应当前尺寸。";
		} else {
			comment = "Very broad.";
		}
		options.addOption("肛门外表", "analArea", slave)
			.addValueList([
				["近期被撑大", slave.anus],
				["已适应当前尺寸", slave.anus + 1],
				["非常宽", slave.anus + 2],
			]).addComment(comment);
	}

	options.addOption("阴道", "vagina", slave)
		.addValue("无阴道", -1, () => {
			slave.preg = 0;
			slave.contraceptives = 0;
			WombFlush(slave);
			slave.belly = 0;
			slave.bellyPreg = 0;
			slave.pubertyXX = 0;
			slave.pubertyAgeXX = V.fertilityAge;
			slave.ovaries = 0;
		})
		.addValue("未开发", 0, () => {
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.belly = 0;
			slave.bellyPreg = 0;
			slave.ovaries = 1;
			slave.mpreg = 0;
		})
		.addValue("正常", 1, () => {
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.belly = 0;
			slave.bellyPreg = 0;
			slave.ovaries = 1;
			slave.mpreg = 0;
		})
		.addValue("经验丰富", 2, () => {
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.belly = 0;
			slave.bellyPreg = 0;
			slave.ovaries = 1;
			slave.mpreg = 0;
		})
		.addValue("洞开", 3, () => {
			slave.preg = 0;
			slave.contraceptives = 1;
			slave.belly = 0;
			slave.bellyPreg = 0;
			slave.ovaries = 1;
			slave.mpreg = 0;
		});

	if (slave.vagina > -1) {
		if (slave.dick === 0) {
			option = options.addOption("阴蒂", "clit", slave)
				.addValueList([["正常", 0, () => slave.foreskin = 1],
					["大", 1,  () => slave.foreskin = 2],
					["巨大", 2,  () => slave.foreskin = 3]
				]);
			if (cheat) {
				option.addValueList([["巨大", 3,  () => slave.foreskin = 4],
					["巨大", 4,  () => slave.foreskin = 5],
					["那不是阴茎！", 5,  () => slave.foreskin = 6]
				]).showTextBox();
			}
			option = options.addOption("阴蒂包皮", "foreskin", slave);
			if (slave.foreskin > 0) {
				slave.foreskin = slave.clit + 1;
			}
			if (V.seeCircumcision === 1) {
				option.addValue("已环切", 0);
				option.addValue("未环切", slave.clit + 1);
			}
			if (cheat) {
				option.showTextBox();
			}
		}

		options.addOption("阴唇", "labia", slave)
			.addValueList([["正常", 0], ["大", 1], ["巨大", 2], ["巨大下垂", 3]]);

		options.addOption("阴道湿润度", "vaginaLube", slave)
			.addValueList([["干燥", 0], ["正常", 1], ["过多", 2]]);

		if (cheat) {
			options.addOption("卵巢", "ovaries", slave)
				.addValue("是", 1).on()
				.addValue("不", 0).off();
		}
	}

	if (cheat && slave.vagina < 0) {
		options.addOption("肛门怀孕", "mpreg", slave)
			.addValue("已安装", 1).on()
			.addValue("不", 0).off();
	}

	if (V.seePreg !== 0 && (slave.mpreg !== 0 || slave.vagina > -1)) {
		/* This is only shown if slave has vagina */
		options.addOption("青春期", "pubertyXX", slave)
			.addValue("青春期前", 0, () => {
				slave.pubertyAgeXX = V.fertilityAge;
				slave.belly = 0;
				slave.bellyPreg = 0;
				WombFlush(slave);
			}).addValue("青春期后", 1);

		options.addOption("女性青春期年龄", "pubertyAgeXX", slave).showTextBox();

		if (slave.pubertyXX === 1) {
			option = options.addOption("怀孕", "preg", slave);
			if (V.seeHyperPreg === 1 && cheat) {
				option.addValue("胀得快要撑破", 43, () => {
					slave.pregType = 150;
					slave.pregWeek = 43;
					slave.pregKnown = 1;
					slave.belly = 2700000;
					slave.bellyPreg = 2700000;
					slave.pubertyXX = 1;
					slave.contraceptives = 0;
				});
				if (slave.preg === 43) {
					option.addComment("极端超多胎妊娠！");
				}
			}
			option.addValue("完全填满", 42, () => {
				slave.pregType = 8;
				slave.pregWeek = 42;
				slave.pregKnown = 1;
				slave.belly = 120000;
				slave.bellyPreg = 120000;
				slave.pubertyXX = 1;
				slave.contraceptives = 0;
			}).addValue("快要临盆", 40, () => {
				slave.pregType = 1;
				slave.pregWeek = 40;
				slave.pregKnown = 1;
				slave.belly = 15000;
				slave.bellyPreg = 15000;
				slave.pubertyXX = 1;
				slave.contraceptives = 0;
			}).addValue("高级", 34, () => {
				slave.pregType = 1;
				slave.pregWeek = 34;
				slave.pregKnown = 1;
				slave.belly = 10000;
				slave.bellyPreg = 10000;
				slave.pubertyXX = 1;
				slave.contraceptives = 0;
			}).addValue("显怀", 27, () => {
				slave.pregType = 1;
				slave.pregWeek = 27;
				slave.pregKnown = 1;
				slave.belly = 5000;
				slave.bellyPreg = 5000;
				slave.pubertyXX = 1;
				slave.contraceptives = 0;
			}).addValue("早期", 12, () => {
				slave.pregType = 1;
				slave.pregWeek = 12;
				slave.pregKnown = 1;
				slave.belly = 100;
				slave.bellyPreg = 100;
				slave.pubertyXX = 1;
				slave.contraceptives = 0;
			}).addValue("无", 0, () => {
				slave.pregType = 0;
				slave.belly = 0;
				slave.bellyPreg = 0;
				slave.pregSource = SID.GENERIC;
				slave.pregWeek = 0;
				slave.pregKnown = 0;
				WombFlush(slave);
			}).addValue("不育", -2, () => {
				slave.pregType = 0;
				slave.belly = 0;
				slave.bellyPreg = 0;
				slave.pregSource = SID.GENERIC;
				slave.pregWeek = 0;
				slave.pregKnown = 0;
				slave.contraceptives = 0;
				WombFlush(slave);
			});
			if (cheat) {
				option.addValue("已绝育", -3, () => {
					slave.pregType = 0;
					slave.belly = 0;
					slave.bellyPreg = 0;
					slave.pregSource = SID.GENERIC;
					slave.pregWeek = 0;
					slave.pregKnown = 0;
					slave.contraceptives = 0;
					WombFlush(slave);
				});
			}

			if (V.policies.contraceptivesBan === 0 && isFertile(slave, true)) {
				if (slave.preg === 0 && (cheat || V.policies.contraceptivesBan === 0)) {
					options.addOption("避孕药", "contraceptives", slave)
						.addValue("是", 1, () => {
							slave.pregType = 0;
							slave.belly = 0;
							slave.bellyPreg = 0;
							slave.pregSource = SID.GENERIC;
							slave.pregWeek = 0;
							slave.pregKnown = 0;
							slave.readyOva = 0;
							WombFlush(slave);
						}).on()
						.addValue("不", 0).off();
				}
			}

			options.addOption("生育次数", "birthsTotal", slave.counter).showTextBox().addComment(`${he} 已经生育过多少次，不一定是在归你所有期间。`);
			if (cheat) {
				options.addOption("婴儿数量", "pregType", slave).showTextBox();
				options.addOption("妊娠适应", "pregAdaptation", slave).showTextBox();
			}
		}

		if (cheat && slave.ovaries) {
			options.addOption("卵子植入物", "ovaImplant", slave)
				.addValueList([
					["无", 0],
					["生育力", "fertility"],
					["同情", "sympathy"],
					["无性恋", "asexual"],
				]);
		}
		App.Interact.ActorEdit.fetusFatherSelector(slave, options, cheat);
		App.Interact.ActorEdit.fetusCount(slave, options);
	}

	if (V.seeDicks !== 0 || V.makeDicks === 1) {
		option = options.addOption("阴茎", "dick", slave)
			.addValue("无", 0, () => {
				slave.balls = 0;
				slave.pubertyXY = 0;
				slave.pubertyAgeXY = V.potencyAge;
				slave.skill.penetrative = 0;
			})
			.addValue("极小", 1, () => slave.clit = 0)
			.addValue("小", 2, () => slave.clit = 0)
			.addValue("正常", 3, () => slave.clit = 0)
			.addValue("大", 4, () => slave.clit = 0)
			.addValue("巨大", 5, () => slave.clit = 0);
		if (cheat) {
			option
				.addValue("巨大", 6, () => slave.clit = 0)
				.addValue("更巨大", 7, () => slave.clit = 0)
				.addValue("巨大", 8, () => slave.clit = 0)
				.addValue("骇人巨大", 9, () => slave.clit = 0)
				.addValue("大麦克巨无霸", 10, () => slave.clit = 0)
				.pulldown().showTextBox();
		}

		if (slave.dick > 0) {
			option = options.addOption("包皮", "foreskin", slave);
			if (V.seeCircumcision === 1) {
				option.addValue("已环切", 0);
			} else if (slave.foreskin === 0) {
				slave.foreskin = 3;
			}
			option.addValueList([["极小", 1], ["小", 2], ["正常", 3], ["大", 4], ["巨大", 5]]);
			if (cheat) {
				option.showTextBox();
			}
		}

		option = options.addOption("睾丸", "balls", slave)
			.addValue("无", 0, () => {
				slave.pubertyXY = 0;
				slave.pubertyAgeXY = V.potencyAge;
				slave.scrotum = 0;
			}).addValueList([["退化", 1], ["小", 2], ["正常", 3], ["大", 4], ["巨大", 5]]);
		if (cheat) {
			option.addValueList([
				["巨大", 6],
				["更巨大", 7],
				["巨大", 8],
				["骇人巨大", 9],
				["大麦克巨无霸", 10],
			]).pulldown().showTextBox();
		}

		options.addOption("男性青春期年龄", "pubertyAgeXY", slave).showTextBox();

		if (slave.balls > 0) {
			option = options.addOption("阴囊", "scrotum", slave)
				.addValueList([["无", 0], ["极小", 1], ["小", 2], ["正常", 3], ["大", 4], ["巨大", 5]]);
			if (cheat) {
				option.addValueList([
					["巨大", 6],
					["更巨大", 7],
					["巨大", 8],
					["骇人巨大", 9],
					["大麦克巨无霸", 10],
				]).pulldown().showTextBox();
			}

			options.addOption("男性青春期", "pubertyXY", slave)
				.addValue("青春期前", 0, () => slave.pubertyAgeXY = V.potencyAge)
				.addValue("青春期后", 1);
			options.addOption("化学去势", "ballType", slave)
				.addValue("是", "sterile").on()
				.addValue("不", "human").off();
			options.addOption("输精管结扎", "vasectomy", slave)
				.addValue("是", 1).on()
				.addValue("不", 0).off();
		}
	}

	option = options.addOption("前列腺", "prostate", slave)
		.addValueList([
			["无前列腺", 0],
			["有前列腺", 1]
		]);
	if (cheat) {
		option.addValueList([
			["前列腺过度活跃", 2],
			["过度活跃的改造前列腺", 3],
		]).pulldown();
	}

	el.append(options.render());
	return el;
};

/* non-persistent global data */
App.StartingGirls.careerFilter = "Any";

/** @type {Map<string, function(string): boolean>} */
App.StartingGirls.careerBonusFilters = (function() {
	/**
	 * @param {object} obj
	 * @param {string} key
	 * @returns {[string, function(string): boolean]}
	 */
	const categoryToFilterElement = (obj, key) => {
		return [capFirstChar(key), c => obj[key].includes(c)];
	};

	const nonBonusCategories = ["veryYoung", "young", "educated", "uneducated"];
	const generalBonusCats = Object.keys(App.Data.Careers.General).filter(c => !nonBonusCategories.includes(c));
	const leadershipBonusCats = Object.keys(App.Data.Careers.Leader);
	const bonusCategories = new Map([
		["Any", () => true],
		...generalBonusCats.map(key => categoryToFilterElement(App.Data.Careers.General, key)),
		...leadershipBonusCats.map(key => categoryToFilterElement(App.Data.Careers.Leader, key)),
	]);

	return bonusCategories;
})();

App.StartingGirls.makeCareerFilterPulldown = function() {
	const frag = new DocumentFragment();
	frag.append(`按所需加成筛选：`);

	const options = [];
	for (const cat of App.StartingGirls.careerBonusFilters.keys()) {
		options.push({key: cat, name: cat});
	}
	frag.append(App.UI.DOM.makeSelect(options, App.StartingGirls.careerFilter, cat => {
		App.StartingGirls.careerFilter = cat;
		App.UI.reload();
	}));

	return frag;
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} cheat
 * @returns {DocumentFragment}
 */
App.StartingGirls.profile = function(slave, cheat = false) {
	const el = new DocumentFragment();
	let options = new App.UI.OptionsGroup();
	let option;
	const {His, him} = getPronouns(slave);

	options.addOption("本名", "birthName", slave).showTextBox();
	options.addOption("奴隶名", "slaveName", slave).showTextBox();
	options.addOption("本姓", "birthSurname", slave).showTextBox();
	options.addOption("奴隶姓", "slaveSurname", slave).showTextBox();

	option = options.addOption("职业", "career", slave).showTextBox();
	/** @type {Array<string>} */
	let careers;
	let text;
	if (slave.actualAge < 16) {
		text = "very young";
		careers = App.Data.Careers.General.veryYoung;
	} else {
		if (V.AgePenalty === 1) {
			if (slave.actualAge <= 24) {
				text = "young";
				careers = App.Data.Careers.General.young;
			} else if (slave.intelligenceImplant >= 15) {
				text = "educated";
				careers = App.Data.Careers.General.educated;
			} else {
				text = "uneducated";
				careers = App.Data.Careers.General.uneducated;
			}
		} else {
			if (slave.intelligenceImplant >= 15) {
				text = "educated";
				careers = App.Data.Careers.General.educated;
			} else if (slave.actualAge <= 24) {
				text = "young";
				careers = App.Data.Careers.General.young;
			} else {
				text = "uneducated";
				careers = App.Data.Careers.General.uneducated;
			}
		}
	}

	careers = careers.filter(App.StartingGirls.careerBonusFilters.get(App.StartingGirls.careerFilter));

	const niceCareers = new Map();
	for (const career of careers) {
		const nice = capFirstChar(App.Utils.removeArticles(career));
		niceCareers.set(nice, career);
	}
	for (const career of [...niceCareers.keys()].sort()) {
		option.addValue(career, niceCareers.get(career));
	}

	const optionComment = ` 可用的职业取决于年龄和教育。目前影响最大的是 ${him} 身为 ${text}。`;
	option.addComment(App.UI.DOM.combineNodes(App.StartingGirls.makeCareerFilterPulldown(), optionComment)).pulldown();

	const indenture = {active: slave.indenture > -1};

	options.addOption("法律身份", "active", indenture)
		.addValue("奴隶", false, () => {
			slave.indenture = -1;
			slave.indentureRestrictions = 0;
		})
		.addValue("契约仆役", true, () => {
			slave.indenture = 52;
		});

	if (slave.indenture > -1) {
		options.addOption("剩余周数", "indenture", slave).showTextBox();

		options.addOption("契约限制", "indentureRestrictions", slave)
			.addValueList([["无", 0], ["保护性", 1], ["限制性", 2]]);
	}

	options.addOption("年龄", "actualAge", slave).showTextBox()
		.customButton("将特征与年龄重新同步", () => resyncSlaveToAge(slave), "")
		.customButton("仅将身高与年龄重新同步", () => resyncSlaveHeight(slave), "")
		.addComment("如果年龄发生显著变化，建议重新同步");
	if (cheat) {
		options.addOption("生理年龄", "physicalAge", slave).showTextBox();
		options.addOption("外观年龄", "visualAge", slave).showTextBox();
		options.addOption("卵巢年龄", "ovaryAge", slave).showTextBox();
		options.addOption("年龄植入体", "ageImplant", slave)
			.addValue("已安装", 1).on()
			.addValue("未安装", 0).off();
	}

	options.addOption("距生日的周数", "birthWeek", slave).showTextBox();

	options.addOption("基因", "genes", slave)
		// App.Data.StartingGirlsNonNumericPresets is not actually serving a function here per se.
		// It'只在这里使用，以便 App.Data.StartingGirlsNonNumericPresets.genes 不会't later
		// accidentally get out of sync with the options enumerated here.
		.addValue(App.Data.StartingGirlsNonNumericPresets.genes[0].name, App.Data.StartingGirlsNonNumericPresets.genes[0].value, () => {
			// These are not part of cleanup() because these *can* be manually changed under the Lower tab.
			slave.dick = 0;
			slave.balls = 0;
			slave.scrotum = 0;
			slave.prostate = 0;
			slave.clit = 0;
			slave.pubertyXY = 0;
			slave.pubertyAgeXY = V.potencyAge;
			slave.pubertyXX = (slave.pubertyAgeXX < slave.physicalAge ? 1 : 0);
			slave.vagina = Math.max(0, slave.vagina);
			slave.boobs = Math.max(500, slave.boobs);
			slave.shoulders = either(-2, -1, 0);
			slave.hips = either(-2, -1, 0);
		}).addValue(App.Data.StartingGirlsNonNumericPresets.genes[1].name, App.Data.StartingGirlsNonNumericPresets.genes[1].value, () => {
			slave.dick = 3;
			slave.vagina = -1;
			WombFlush(slave);
			slave.belly = 0;
			slave.bellyPreg = 0;
			slave.pubertyXY = (slave.pubertyAgeXY < slave.physicalAge ? 1 : 0);
			slave.pubertyXX = 0;
			slave.pubertyAgeXX = V.fertilityAge;
			slave.ovaries = 0;
			slave.boobs = 100;
			slave.balls = 3;
			slave.scrotum = 3;
			slave.prostate = 1;
			slave.shoulders = either(0, 1, 2);
			slave.hips = either(0, 1, 2);
		});

	option = options.addOption("声望", "prestige", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.prestige, false);
	if (slave.prestige > 0 && !cheat) {
		const r = [];
		r.push("初始奴隶会因声望而承受极大的成本惩罚。该奴隶的");
		if (slave.actualAge >= 25) {
			if (slave.actualAge > 35) {
				r.push("advanced");
			}
			r.push("年龄会降低惩罚。");
		} else {
			r.push("年纪尚轻仍需支付全额罚金。");
		}
		option.addComment(`<span class="warning">${r.join(" ")}</span>`);
	}

	options.addOption(`${His}的国籍是`, "nationality", slave).showTextBox()
		.addValueList(App.Data.misc.nationalityChoices)
		.pulldown();

	if (V.seeRace === 1) {
		if (cheat) {
			options.addOption(`${His} 原本的族裔是`, "origRace", slave)
				.showTextBox().pulldown()
				.addValueList(Array.from(App.Data.misc.filterRaces, (k => [k[1], k[0]])));
			options.addOption(`${His} 目前的族裔是`, "race", slave)
				.showTextBox().pulldown()
				.addComment("如果与原种族不同，奴隶将被描述为经过手术改造。")
				.addValueList(Array.from(App.Data.misc.filterRaces, (k => [k[1], k[0]])));
		} else {
			options.addOption(`${His}的族裔是`, "origRace", slave)
				.showTextBox().pulldown()
				.addValueList(Array.from(App.Data.misc.filterRaces, (k => [k[1], k[0]])))
				.addGlobalCallback(() => slave.race = slave.origRace);
		}
	}

	el.append(options.render());
	App.UI.DOM.appendNewElement("h3", el, "可选自定义");
	options = new App.UI.OptionsGroup();

	if (slave.origin !== "$auto") {
		option = options.addOption("出身故事", "origin", slave);
		if (!cheat) {
			option.customButton("使用自动生成的出身背景", () => slave.origin = "$auto", "");
		}
		option.showTextBox({large: true, forceString: true})
			.addComment("使用完整、首字母大写并带标点符号的句子。");
		// Technically, slave.weekAcquired can have gameplay effects in some cases,
		// but technically, slave.origin can also have gameplay effects in some cases.
		// Both of them *usually* won't.
		options.addOption("拥有起始周", "weekAcquired", slave).showTextBox();
	} else {
		const origin = this.playerOrigin(slave).preview;
		options.addOption("出身故事", "origin", slave)
			.customButton("Customize", () => this.playerOrigin(slave).apply(), "")
			.addComment(origin === "" ? "No origin available" : pronounsForSlaveProp(slave, origin));
	}

	if (slave.prestige) {
		options.addOption("声望描述", "prestigeDesc", slave)
			.showTextBox({large: true, forceString: true})
			.addComment("请使用完整、首字母大写并带标点的句子。");
	}
	options.addOption("描述", "desc", slave.custom).showTextBox({large: true})
		.addComment("请使用完整、首字母大写并带标点的句子。");
	options.addOption("标签", "label", slave.custom).showTextBox().addComment("使用简短短语");
	if (V.imageChoice === 4 || V.imageChoice === 6) {
		options.addOption("美术种子", "artSeed", slave.natural).showTextBox({large: true})
			.customButton("Randomize", () => slave.natural.artSeed = random(0, 10 ** 14), "")
			.addComment(`WebGL 和 AI 艺术渲染器使用艺术种子来设置细微的面部和身体参数。如果你不喜欢这个奴隶的外貌，可以更改它。`);
	}

	el.append(options.render());
	return el;
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} cheat
 * @returns {DocumentFragment}
 */
App.StartingGirls.mental = function(slave, cheat = false) {
	const el = new DocumentFragment();
	const options = new App.UI.OptionsGroup();
	let option;
	let r;

	option = options.addOption("智力", "intelligence", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.intelligence, cheat);

	options.addOption("教育", "intelligenceImplant", slave)
		.addValueList([["未受教育", 0], ["受过教育", 15], ["受过良好教育", 30]]);

	option = options.addOption("忠诚", "devotion", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.devotion, cheat);
	if (slave.devotion > 20 && !cheat) {
		r = [];
		r.push("初始奴隶会");
		if (slave.devotion > 50) {
			r.push("极高时成本惩罚严重");
		} else {
			r.push("在虔诚度较高时");
		}
		r.push("产生额外的费用惩罚。此奴隶的");
		if (slave.actualAge >= 25) {
			if (slave.actualAge > 35) {
				r.push("advanced");
			}
			r.push("年龄会减少惩罚。");
		} else {
			r.push("年纪尚轻需要支付全额罚金。");
		}
		option.addComment(`<span class="warning">${r.join(" ")}</span>`);
	}

	option = options.addOption("信任", "trust", slave);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.trust, cheat);

	const rollRandomFetish = () => either("boobs", "buttslut", "cumslut", "dom", "humiliation", "masochist", "pregnancy", "sadist", "submissive", "none", "none", "none", "none", "none", "none", "none", "none", "none", "none");

	options.addOption("恋物癖", "fetishKnown", slave)
		.addValue("未知", 0, () => {
			if (!cheat) {
				slave.fetish = rollRandomFetish();
			}
		})
		.addValue("已知", 1);
	if (slave.fetishKnown === 1 || cheat) {
		option = options.addOption("恋物癖", "fetish", slave)
			.addValueList([["无", "none"], ["顺从", "submissive"], ["支配", "dom"], ["精液荡妇", "cumslut"], ["羞辱", "humiliation"],
				["肛交荡妇", "buttslut"], ["乳房", "boobs"], ["怀孕", "pregnancy"], ["施虐狂", "sadist"], ["受虐狂", "masochist"]]);
		if (V.seeExtreme === 1) {
			option.addValue("心智崩溃", "mindbroken", () => {
				slave.fetishStrength = 10;
				slave.sexualFlaw = "none";
				slave.sexualQuirk = "none";
				slave.behavioralFlaw = "none";
				slave.behavioralQuirk = "none";
			});
		}
		if (slave.fetish !== Fetish.NONE && slave.fetish !== Fetish.MINDBROKEN) {
			option = options.addOption("性癖强度", "fetishStrength", slave);
			App.StartingGirls.addSet(option, App.Data.StartingGirls.fetishStrength, cheat);
		}
	}

	options.addOption("性取向", "attrKnown", slave)
		.addValue("未知", 0).off()
		.addValue("已知", 1, () => {
			if (!cheat) {
				slave.attrXX = App.Data.StartingGirls.attr.random().value;
				slave.attrXY = App.Data.StartingGirls.attr.random().value;
				slave.energy = App.Data.StartingGirls.energy.random().value;
			}
		}).on();
	if (slave.attrKnown === 1 || cheat) {
		option = options.addOption("对男性的吸引力", "attrXY", slave);
		App.StartingGirls.addSet(option, App.Data.StartingGirls.attr, cheat);
		option = options.addOption("对女性的吸引力", "attrXX", slave);
		App.StartingGirls.addSet(option, App.Data.StartingGirls.attr, cheat);
		option = options.addOption("性欲", "energy", slave);
		App.StartingGirls.addSet(option, App.Data.StartingGirls.energy, cheat);
	}

	if (slave.fetish !== Fetish.MINDBROKEN) {
		options.addOption("行为缺陷", "behavioralFlaw", slave)
			.addValueList([["无", "none"], ["傲慢", "arrogant"], ["刻薄", "bitchy"], ["古怪", "odd"], ["厌恶男性", "hates men"],
				["厌恶女性", "hates women"], ["厌食的", "anorexic"], ["暴食的", "gluttonous"], ["虔诚的", "devout"],
				["解放的", "liberated"]]);

		options.addOption("行为怪癖", "behavioralQuirk", slave)
			.addValueList([["无", "none"], ["自信的", "confident"], ["尖刻的", "cutting"], ["风趣的", "funny"],
				["喜爱男性", "adores men"], ["喜爱女性", "adores women"], ["缺乏安全感", "insecure"], ["健身", "fitness"],
				["罪孽深重", "sinful"], ["拥护者", "advocate"]]);

		options.addOption("性方面的缺陷", "sexualFlaw", slave)
			.addValueList([["无", "none"], ["讨厌口交", "hates oral"], ["讨厌肛交", "hates anal"],
				["讨厌插入", "hates penetration"], ["压抑的", "repressed"], ["羞怯的", "shamefast"], ["冷漠的", "apathetic"],
				["粗俗的", "crude"], ["爱评判的", "judgemental"], ["性理想主义", "idealistic"]]);

		options.addOption("性怪癖", "sexualQuirk", slave)
			.addValueList([["无", "none"], ["口部", "gagfuck queen"], ["肛门", "painal queen"], ["插入", "strugglefuck queen"],
				["变态", "perverted"], ["挑逗", "tease"], ["体贴", "caring"], ["毫不退缩", "unflinching"], ["尺寸控", "size queen"],
				["浪漫", "romantic"]]);
	}

	el.append(options.render());

	return el;
};

/**
 * @param {FC.SlaveState} slave
 * @param {boolean} cheat
 * @returns {HTMLDivElement}
 */
App.StartingGirls.skills = function(slave, cheat = false) {
	const options = new App.UI.OptionsGroup();

	let option = options.addOption("口交", "oral", slave.skill);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, cheat);

	option = options.addOption("肛交", "anal", slave.skill);
	if (slave.anus === 0 && !cheat) {
		option.addComment("肛门处女无法被赋予肛交技能。");
	} else {
		App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, cheat);
	}

	option = options.addOption("阴道性交", "vaginal", slave.skill);
	if (slave.vagina === 0 && !cheat) {
		option.addComment("处女不能获得阴道技能。");
	} else if (slave.vagina === -1) {
		option.addComment("必须拥有阴道才能具备阴道技能。");
	} else {
		App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, cheat);
	}

	option = options.addOption("插入式性交", "penetrative", slave.skill);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, cheat);
	if (penetrativeSocialUse() < 20) {
		options.addComment("插入技巧通常被认为没有价值。");
	}

	option = options.addOption("卖淫", "whoring", slave.skill);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, cheat);

	option = options.addOption("娱乐", "entertainment", slave.skill);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, cheat);

	option = options.addOption("战斗", "combat", slave.skill);
	App.StartingGirls.addSet(option, App.Data.StartingGirls.skill, cheat);

	// skill warning
	const totalSkill = slave.skill.whoring + slave.skill.entertainment + slave.skill.vaginal +
		slave.skill.penetrative + slave.skill.anal + slave.skill.oral + slave.skill.combat;

	if (totalSkill > 200 && !cheat) {
		let comment = ["Starting slaves incur"];
		if (totalSkill > 400) {
			comment.push("因高度……而承受的严重成本惩罚");
		} else {
			comment.push("作为……的额外费用惩罚");
		}
		comment.push("熟练。此奴隶的");
		if (slave.actualAge >= 25) {
			if (slave.actualAge > 35) {
				comment.push("advanced");
			}
			comment.push("age decreases the penalty.");
		} else {
			comment.push("年纪尚轻需要支付全额罚金。");
		}
		options.addComment(`<span class="warning">${comment.join(" ")}</span>`);
	}

	return options.render();
};

/**
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.StartingGirls.finalize = function(slave) {
	const el = new DocumentFragment();
	const cost = startingSlaveCost(slave);

	let r = [];
	r.push(`如果生效，你的<span class="skill player">职业加成</span>将给予这名奴隶`);
	if (isPCCareerInCategory("capitalist")) {
		r.push(`一级免费的<span class="cyan">卖淫技能。</span>`);
	} else if (isPCCareerInCategory("mercenary")) {
		if (slave.devotion > 20) {
			r.push(`<span class="mediumaquamarine">+10 trust.</span>`);
		} else {
			r.push(`<span class="gold">+10 fear.</span>`);
		}
	} else if (isPCCareerInCategory("slaver")) {
		r.push(`<span class="hotpink">+10 devotion.</span>`);
	} else if (isPCCareerInCategory("medicine")) {
		r.push(`free <span class="lime">basic implants.</span>`);
	} else if (isPCCareerInCategory("celebrity")) {
		r.push(`一级免费的<span class="cyan">娱乐技能。</span>`);
	} else if (isPCCareerInCategory("escort")) {
		r.push(`两项中各获得一个免费等级 <span class="cyan">性技能，</span> 一个免费等级的 <span class="cyan">卖淫技能，</span> 和一个免费等级的 <span class="cyan">娱乐技能。</span>`);
	} else if (isPCCareerInCategory("servant")) {
		r.push(`<span class="mediumaquamarine">+10 trust</span> and <span class="hotpink">+10 devotion.</span>`);
	} else if (isPCCareerInCategory("gang")) {
		r.push(`<span class="green">+5健康</span>和一级免费的<span class="cyan">战斗技能。</span>`);
	} else if (isPCCareerInCategory("wealth")) {
		r.push(`两项中各获得一个免费等级 <span class="cyan">sex skills.</span>`);
	} else if (isPCCareerInCategory("BlackHat")) {
		r.push(`one free level of <span class="cyan">intelligence.</span>`);
	} else if (isPCCareerInCategory("engineer")) {
		r.push(`没有好处。`);
	} else {
		r.push(`<span class="hotpink">+10忠诚度，</span>一级免费的<span class="cyan">卖淫技能</span>和<span class="cyan">娱乐技能，</span>以及两级免费的<span class="cyan">性技能。</span>`);
	}
	App.Events.addNode(el, r, "div");

	const options = new App.UI.OptionsGroup();
	options.addOption("应用职业加成：", "applyCareerBonus", V.temp)
		.addValue("启用", 1).on()
		.addValue("禁用", 0).off();
	el.appendChild(options.render());

	if (V.cash >= cost) {
		const addGirl = () => {
			cashX(forceNeg(cost), "slaveTransfer", slave);
			if (V.temp.applyCareerBonus) {
				if (_.isArray(V.temp.careerBonusNeeded)) {
					V.temp.careerBonusNeeded.push(slave.ID);
				} else {
					V.temp.careerBonusNeeded = [slave.ID];
				}
			}
			App.StartingGirls.cleanup(slave);
			App.Verify.slaveState(`<起始女孩 ID ${slave.ID}>`, slave, "none");
			if (slave.pregSource === SID.PC) {
				V.PC.counter.slavesKnockedUp++;
			}
			// Make newSlave keep certain changes
			slave.overrideHColor = 1;
			slave.overrideArmHColor = 1;
			slave.overrideBrowHColor = 1;
			slave.overrideSkin = 1;

			newSlave(clone(slave));
		};

		if (V.cash - cost >= minimumSlaveCost() / (isPCCareerInCategory("slaver") ? 2 : 1)) {
			// Starting slaves cost half if isPCCareerInCategory("slaver") as detailed in startingGirlsPassage.js.
			// The special division in this if-check can be removed if a later reorg of slaveCostJS.js causes the slaver career bonus
			// to be reflected in minimumSlaveCost() as the gang career bonus is, but that would likely be annoying to
			// do, and wouldn't affect anything except this.
			// (Of course, the player can always click "掌控你的生态建筑" if they cannot afford V.temp.activeSlave,
			// so it's not super-important to keep this conditional updated to prevent the link appearing if the player
			// cannot actually afford another slave.)
			const {him} = getPronouns(slave);
			App.UI.DOM.appendNewElement("div", el,
				App.UI.DOM.link(
					`添加这个奴隶，并使用 ${him} 作为下一个奴隶的模板`,
					() => {
						addGirl();
						slave.ID = generateSlaveID();
						nationalityToName(slave);
						App.StartingGirls.randomizeUnknowns(slave);
						slave.mother = SID.GENERIC;
						slave.father = SID.GENERIC;
						WombFlush(slave);
					},
					[],
					"Starting Girls"
				)
			);
			App.UI.DOM.appendNewElement("div", el,
				App.UI.DOM.link(
					`添加此奴隶，并随机生成下一个奴隶`,
					() => {
						addGirl();
						V.temp.activeSlave = this.generate();
					},
					[],
					"Starting Girls"
				)
			);
		}
		App.UI.DOM.appendNewElement("div", el,
			App.UI.DOM.link(
				`添加此奴隶，并接管生态建筑`,
				() => {
					addGirl();
				},
				[],
				"Acquisition"
			)
		);
	} else {
		App.UI.DOM.appendNewElement("p", el, `无法支付${cashFormat(cost)}的费用`, "red");
	}
	return el;
};

App.StartingGirls.stats = function(slave) {
	const el = new DocumentFragment();
	const options = new App.UI.OptionsGroup();
	const counters = Object.keys(new App.Entity.SlaveActionCountersState()).sort((a, b) => a.localeCompare(b, undefined, {sensitivity: 'base'}));
	const titles = new Map([
		["birthsTotal", "Total births"],
		["laborCount", "Labor count"],
		["publicUse", "Public use"],
		["pitKills", "Pit kills"],
		["pitWins", "Pit wins"],
		["pitLosses", "Pit losses"],
		["slavesFathered", "Slaves fathered"],
		["PCChildrenFathered", "PC's children fathered"],
		["slavesKnockedUp", "Slaves knocked up"],
		["PCKnockedUp", "Times knocked up PC"],
		["bestiality", "Bestiality"],
		["timesBred", "Times Bred"],
		["PCChildrenBeared", "PC's children carried"]
	]);
	options.addOption("将所有计数器设为0", "counter", slave).customButton("Reset", () => slave.counter = new App.Entity.SlaveActionCountersState(), "");
	for (const key of counters) {
		const title = titles.get(key) || capFirstChar(key);
		options.addOption(title, key, slave.counter)
			.addValue("无", 0).off().showTextBox();
	}
	el.append(options.render());
	return el;
};

/** @param {FC.SlaveState} slave */
App.StartingGirls.genes = function(slave) {
	/** @param {keyof FC.GeneticQuirks} quirk */
	function permitQuirk(quirk) {
		const whitelist = ["heterochromia"];  // normally restricted, but allowed for starting girls
		const blacklist = ["hyperFertility", "superfetation", "gigantomastia", "progeria", "neoteny"]; // normally permitted, but not for starting girls
		const quirkObj = App.Data.geneticQuirks.get(quirk);
		return whitelist.includes(quirk) || (!quirkObj.restricted && !blacklist.includes(quirk));
	}

	const el = new DocumentFragment();
	el.append(App.UI.SlaveInteract.geneticQuirks(slave, true, permitQuirk));
	return el;
};
