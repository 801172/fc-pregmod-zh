/**
 * Displays a detailed description of the infant
 * @param {FC.InfantState} child
 * @returns {string}
 */
App.Facilities.Nursery.LongInfantDescription = function(child) {
	const PC = V.PC;
	const arcology = V.arcologies[0];
	const weeksOwned = V.week - child.weekAcquired;

	let r = ``;
	let age;
	let title;
	/** @type {FC.Zeroable<FC.HumanState> | -1} */
	let father = 0;
	let fatherPC = 0;
	/** @type {FC.Zeroable<FC.HumanState> | -1} */
	let mother = 0;
	let motherPC = 0;

	const {he, his, He} = getPronouns(child);

	if (child.father === SID.PC && child.mother === SID.PC) {
		father = PC;
		fatherPC = 1;
		mother = PC;
		motherPC = 1;
	} else {
		if (child.father === SID.PC) {
			father = PC;
			fatherPC = 1;
			mother = getSlave(child.mother);
		} else if (child.mother === SID.PC) {
			father = getSlave(child.father);
			mother = PC;
			motherPC = 1;
		} else {
			if (child.father > 0) { /* Fathered by a current slave */
				father = getSlave(child.father);
			} else if (child.father < 0) { /* Fathered by a missing slave */
				father = -1;
			}
			if (child.father > 0) { /* Mothered by a current slave */
				mother = getSlave(child.mother);
			} else if (child.mother < 0) { /* Mothered by a missing slave */
				mother = -1;
			}
		}
	}

	// TODO: add infant art here

	r += `&nbsp;&nbsp;&nbsp;&nbsp; `;

	r += `<span id="childName" class="slave name simple">${SlaveFullName(child)}</span> `;

	if (jsDef(child.custom)) {
		if (child.custom.label) {
			r += ` (<span class="custom-label">${child.custom.label}</span>) `;
		}
	}

	if (child.actualAge > 0) {
		age = `${num(child.actualAge)} 岁`;
		if (child.actualAge > 1) {
			title = `toddler`;
		} else {
			title = `baby`;
		}
	} else {
		if (weeksOwned > 4) {
			age = `${num(Math.trunc(weeksOwned / 4))}个月大`;
			title = `baby`;
		} else {
			if (weeksOwned <= 1) {
				age = ``;
				title = `newborn`;
			} else {
				age = `${num(weeksOwned)}周大`;
				title = `baby`;
			}
		}
	}

	r += ` is a ${age} <strong><span class="coral">${title}.</span></strong> ${He} was born in ${arcology.name} ${weeksOwned > 4 ? weeksOwned < 9 ? `about a month` : `${num(Math.trunc(weeksOwned / 4))} months` : weeksOwned <= 1 ? `last week` : `${num(weeksOwned)} weeks`}${weeksOwned > 1 ? ` ago` : ``}`;

	if (jsDef(child.counter)) {
		const oral = child.counter.oral;
		const vaginal = child.counter.vaginal;
		const anal = child.counter.oral;
		const mammary = child.counter.mammary;
		const penetrative = child.counter.penetrative;
		const total = oral + vaginal + anal + mammary + penetrative;

		if (total > 0) {
			r += ` 并且已经被操了 ${num(total)} 次，包括 `;
			if ((vaginal + anal + mammary + penetrative) > 0) {
				if (vaginal > 0) {
					r += `${num(vaginal)} vanilla, `;
				}
				if (anal > 0) {
					r += `${num(anal)} anal, `;
				}
				if (mammary > 0) {
					r += `${num(mammary)} mammary `;
				}
				if (penetrative > 0) {
					r += `${num(penetrative)} penetrating, `;
				}
				r += ` and `;
			}
			r += `${num(oral)} 次口交性经历。 `;
		} else {
			if (weeksOwned >= 1) {
				r += ` and `;
			} else {
				r += `. ${He} `;
			}

			r += `几乎没有或完全没有性经验 `;
			if (child.weekAcquired !== 0) {
				r += `as your slave `;
			} else {
				r += `在你的新生态建筑中 `;
			}
			r += `yet. `;

			let sortedCounts = [];
			sortedCounts.push(
				{type: "oral", value: oral},
				{type: "vaginal", value: vaginal},
				{type: "anal", value: anal},
				{type: "mammary", value: mammary},
				{type: "penetrative", value: penetrative}
			);
			sortedCounts = sortedCounts.sort(function(a, b) {	// sorts the counts from largest to smallest
				return b.value - a.value;
			});

			if (sortedCounts[0].type === "oral") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `值得注意的是，这意味着${he}已经吸出了某物`;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `每小时超过一次 `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `大约每小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `大约每两小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `大约每三小时一次 `;
					} else {
						r += `大约每四小时一次 `;
					}
					r += ` ${he}清醒着度过。 `;
				}
			} else if (sortedCounts[0].type === "vaginal") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `令人惊讶的是，这意味着${his}的阴道已经被操过`;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `每小时超过一次 `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `大约每小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `大约每两小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `大约每三小时一次 `;
					} else {
						r += `大约每四小时一次 `;
					}
					r += ` ${he}清醒着度过。 `;
				}
			} else if (sortedCounts[0].type === "anal") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `值得注意的是，这意味着${he}被爆菊了 `;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `每小时超过一次 `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `大约每小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `大约每两小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `大约每三小时一次 `;
					} else {
						r += `大约每四小时一次 `;
					}
					r += ` ${he}清醒着度过。 `;
				}
			} else if (sortedCounts[0].type === "mammary") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `令人惊讶的是，这意味着${he}让${his}的乳房投入工作`;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `每小时超过一次 `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `大约每小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `大约每两小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `大约每三小时一次 `;
					} else {
						r += `大约每四小时一次 `;
					}
					r += ` ${he}清醒着度过。 `;
				}
			} else if (sortedCounts[0].type === "penetrative") {
				if (((weeksOwned * 112) / oral) < 4) {
					r += `值得注意的是，这意味着${he}已经捅出了一个洞`;
					if (((weeksOwned * 112) / oral) < 1) {
						r += `每小时超过一次 `;
					} else if (((weeksOwned * 112) / oral) < 1.5) {
						r += `大约每小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 2.5) {
						r += `大约每两小时一次 `;
					} else if (((weeksOwned * 112) / oral) < 3.5) {
						r += `大约每三小时一次 `;
					} else {
						r += `大约每四小时一次 `;
					}
					r += ` ${he}清醒着度过。 `;
				}
			}
		}
	} else {
		r += `. `;
	}

	// r += App.Desc.family(child) + ' '; TODO Assemble DOM instead of string to make this work again

	if (father && fatherPC) {
		if (child.eyeColor === PC.eye.origColor) {
			r += `${He} 拥有你的${child.eyeColor}眼睛， `;
		} else if (mother) {
			r += `${He} 有着${his}母亲${mother.slaveName}的${child.eyeColor}眼睛，`;
		}
	} else {
		if (father && child.eyeColor === father.eyeColor) {
			r += `${He} 有着${his}父亲${father.slaveName}的${child.eyeColor}眼睛，`;
		} else if (mother) {
			r += `${He} 有着${his}母亲${mother.slaveName}的${child.eyeColor}眼睛，`;
		} else {
			r += `${He} 有 ${child.eyeColor} 的眼睛，`;
		}
	}
	r += `并且等 ${he} 长大后，${he} 很可能会有一头 ${child.hColor} 色的头发。`;

	r += `${He} ${V.seeRace ? `is ${child.race} and ${child.nationality}, and` : ``} has ${child.skin} 皮肤。 `;

	return r;
};
