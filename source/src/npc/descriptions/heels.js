/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string}
 */
App.Desc.heels = function(slave, descType) {
	const r = [];
	const {
		he, He, His
	} = getPronouns(slave);
	if (slave.heels === 1 && hasAnyLegs(slave)) {
		r.push(`${His}`);
		if (hasBothLegs(slave)) {
			r.push(`<span class="pink">双腿已被改造</span>`);
		} else {
			r.push(`<span class="pink">腿已被改造</span>`);
		}
		r.push(`以至于 ${he} 必须穿高跟鞋才能行走。`);
		if (V.showClothing === 1 && descType !== DescType.MARKET) {
			if (shoeHeelCategory(slave) > 0) {
				r.push(`${He}是，所以${he}能走得相当不错。`);
			} else {
				r.push(`由于${he}没有它们，${he}只能爬行`);
				if (!hasAllLimbs(slave)) {
					r.push(`地面。`);
				} else {
					r.push(`四肢着地。`);
				}
			}
		}
	}
	return r.join(" ");
};
