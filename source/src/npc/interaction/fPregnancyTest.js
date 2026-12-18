/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.Interact.fPregnancyTest = function(slave) {
	const node = new DocumentFragment();
	let r = [];

	const {
		He, he, him, his
	} = getPronouns(slave);

	let isPregnant = false;
	r.push(`你命令${him}去做妊娠测试。`);

	// TODO: More responses
	if (disobedience(slave) > 0) {
		r.push(`${He}不听话并拒绝配合，迫使你绑住${him}，直接从${his}身上提取样本`);
		if (slave.dick > 0) {
			r.push(`${dickDesc(slave)}.`);
		} else {
			r.push(`urethra.`);
		}
	} else if (slave.fetish === Fetish.PREGNANCY) {
		if (slave.devotion >= 20) {
			r.push(`${He} eagerly complies,`);
			if (hasAnyArms(slave)) {
				r.push(`轻抚${his}的腹部`);
			}
			r.push(`希望得到好的结果。`);
		}
	}

	// Chance to detect based on how long the slave has been pregnant
	if (slave.preg >= 4 && jsRandom(0, 99) > 0) { // 99%
		isPregnant = true;
	} else if (slave.preg === 3 && jsRandom(0, 99) > 1)  { // 98%
		isPregnant = true;
	} else if (slave.preg === 2 && jsRandom(0, 99) > 24) {  // 75%
		isPregnant = true;
	}

	if (isPregnant) {
		discoverPregnancy(slave, true);
		if (visiblyPregnant(slave)) {
			r.push(`结果确认<span class="pregnant">${slave.slaveName}怀孕了。</span>`);
		} else {
			r.push(`尽管没有任何可见迹象，检测结果却呈<span class="pregnant">阳性。</span>`);
		}

		// TODO: Slave reactions

		if (pregnancyScanned(slave)) {
			r.push(`进一步扫描显示 ${he} 是`);
			if (slave.pregType > 1) {
				r.push(`${Math.trunc(slave.pregWeek)} 周孕期，怀有 `);
				if (slave.pregType >= 40) {
					r.push(`一大批后代。`);
				} else if (slave.pregType >= 20) {
					r.push(`一窝后代。`);
				} else if (slave.pregType >= 10) {
					r.push(`${slave.pregType} babies.`);
				} else if (slave.pregType === 9) {
					r.push(`nonuplets.`);
				} else if (slave.pregType === 8) {
					r.push(`octuplets.`);
				} else if (slave.pregType === 7) {
					r.push(`septuplets.`);
				} else if (slave.pregType === 6) {
					r.push(`sextuplets.`);
				} else if (slave.pregType === 5) {
					r.push(`quintuplets.`);
				} else if (slave.pregType === 4) {
					r.push(`quadruplets.`);
				} else if (slave.pregType === 3) {
					r.push(`triplets.`);
				} else {
					r.push(`twins.`);
				}
			} else {
				r.push(`怀孕${Math.trunc(slave.pregWeek)}周。`);
			}
		}
	} else {
		r.push(`检测结果呈阴性。`);

		// TODO: Slave reactions
	}
	App.Events.addParagraph(node, r);
	return node;
};
