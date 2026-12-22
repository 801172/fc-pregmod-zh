/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.heightImplant = function(slave) {
	let r = [];
	const {his} = getPronouns(slave);
	if (slave.heightImplant > 1) {
		r = limbs();
		r.push(isAre());
		r.push(`错误；显然`);
		r.push(itHasTheyHave());
		r.push(`已被人为延长。`);
	} else if (slave.heightImplant > 0) {
		r = limbs();
		r.push(isAre());
		r.push(`奇怪，仿佛`);
		r.push(itHasTheyHave());
		r.push(`已被人为延长。`);
	} else if (slave.heightImplant < -1) {
		r = limbs();
		r.push(isAre());
		r.push(`错误；显然`);
		r.push(itHasTheyHave());
		r.push(`已被人为缩短。`);
	} else if (slave.heightImplant < 0) {
		r = limbs();
		r.push(isAre());
		r.push(`奇怪，仿佛`);
		r.push(itHasTheyHave());
		r.push(`已被人为缩短。`);
	}

	return r.join(" ");

	/**
	 * Builds array of limb words (arms/arm, legs/leg) for the proportion sentence.
	 * @returns {string[]}
	 */
	function limbs() {
		const r = [];
		r.push(`${his}的比例`);
		if (hasAnyArms(slave)) {
			if (hasBothArms(slave)) {
				r.push(`arms`);
			} else {
				r.push(`arm`);
			}
			if (hasAnyLegs(slave)) {
				r.push(`and`);
			}
		}
		if (hasAnyLegs(slave)) {
			if (hasBothLegs(slave)) {
				r.push(`legs`);
			} else {
				r.push(`leg`);
			}
		}
		return r;
	}

	/**
	 * Returns "is" or "are" depending on limb count for grammar.
	 * @returns {string}
	 */
	function isAre() {
		return getLimbCount(slave) === 1 ? `is` : `are`;
	}

	/**
	 * Returns "它已经" or "他们已经" depending on limb count for grammar.
	 * @returns {string}
	 */
	function itHasTheyHave() {
		return getLimbCount(slave) === 1 ? `它已经` : `他们已经`;
	}
};
