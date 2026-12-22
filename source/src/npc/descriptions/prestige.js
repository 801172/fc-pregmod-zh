/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.prestige = function(slave) {
	const r = [];
	const {
		He, him, he, his
	} = getPronouns(slave);

	if (slave.prestige > 0) {
		if (slave.prestigeDesc) {
			r.push(pronounsForSlaveProp(slave, legacyCn(slave.prestigeDesc)));
		}
		if (slave.prestige > 2) {
			r.push(`<span class="green">拥有${him}是极其有声望的。</span>`);
		} else if (slave.prestige > 1) {
			r.push(`<span class="green">拥有${him}是很有声望的。</span>`);
		} else {
			r.push(`<span class="green">拥有${him}是相当有声望的。</span>`);
		}
	}

	if (slave.porn.prestige > 0) {
		if (slave.porn.prestigeDesc) {
			r.push(pronounsForSlaveProp(slave, legacyCn(slave.porn.prestigeDesc)));
		}
		if (slave.porn.prestige > 2) {
			r.push(`因此，${he}往往会在${he}所到之处赢得追随者。`);
		} else if (slave.porn.prestige > 1) {
			r.push(`因此，${he} 经常被人认出。`);
		} else {
			r.push(`因此，${he} 偶尔会被人认出。`);
		}
	}

	if (slave.prestige > 0 || slave.porn.prestige > 1) {
		if (slave.fuckdoll === 0 && slave.markings === "birthmark") {
			r.push(`${He}有一块很大的肝色胎记，但由于${he}广为人知，这种独特之处反而增添了${his}的美感，而非减损。`);
		}
	}
	return r.join(" ");
};

