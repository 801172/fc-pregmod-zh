/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.shoulders = function(slave) {
	const r = [];
	const {
		him, his, His
	} = getPronouns(slave);
	if (slave.fuckdoll === 0) {
		if (slave.shoulders < -1) {
			r.push(`${His}的肩膀和胸部非常窄，并且`);
			if (slave.boobs > 2000) {
				r.push(`女性化，迫使${his}紧贴在一起的胸部向两侧张开，远远超出${his}的范围。`);
			} else {
				r.push(`feminine.`);
			}
		} else if (slave.shoulders < 0) {
			r.push(`${His}肩膀和胸部颇为`);
			if (slave.boobs > 1200) {
				r.push(`女性化，造成大量露乳，将${his}的乳房向外推，超出${his}的两侧。`);
			} else {
				r.push(`feminine.`);
			}
		} else if (slave.shoulders > 1) {
			r.push(`${His}肩膀和胸部非常`);
			if (slave.boobs > 600) {
				r.push(`宽大，让${his}的胸部看起来比实际小很多。`);
			} else {
				r.push(`broad.`);
			}
		} else if (slave.shoulders > 0) {
			r.push(`${His}肩膀和胸部相当`);
			if (slave.boobs > 600) {
				r.push(`宽大，使${his}的乳房看起来比实际更小。`);
			} else {
				r.push(`broad.`);
			}
		} else {
			r.push(`${His}的肩膀和胸部是`);
			if (slave.boobs > 800) {
				r.push(`女性化的、令人着迷的 ${his} 乳房。`);
			} else {
				r.push(`feminine.`);
			}
		}
		if (slave.shoulders > slave.hips) {
			r.push(`它们比${his}的臀部还宽，`);
			if (slave.boobs > 2000 * (slave.shoulders - slave.hips)) {
				r.push(`但${his}巨大的乳房让这一点难以分辨。`);
			} else if (FutureSocieties.isActive('FSGenderRadicalist')) {
				r.push(`让${him}显得有些男性化。`);
			} else if (FutureSocieties.isActive('FSGenderFundamentalist')) {
				r.push(`让 ${him} 呈现出<span class="red">丑陋、男性化的外表。</span>`);
			} else {
				r.push(`让 ${him} 呈现出 <span class="red"> 不好看、略带男子气的外表。</span>`);
			}
		}
	}
	return r.join(" ");
};
