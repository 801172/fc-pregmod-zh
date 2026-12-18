/**
 * @param {FC.SlaveState} slave
 * @param {DescType} descType
 * @returns {string}
 */
App.Desc.skin = function(slave, descType) {
	/** @type {Array<string>} */
	let r = [];
	const {
		he, his, He, His
	} = getPronouns(slave);

	const skin = (slave.race === "catgirl") ? "fur" : "skin";

	if (slave.fuckdoll > 0) {
		r.push(`可见的${skin}小片区域`);
		r = r.concat(freckles());
		r = r.concat(tanned());
	} else if (V.seeNationality === 1) {
		if (!slave.nationality) {
			r.push(`Ethnically, ${he}'s`);
		} else if (slave.nationality === "slave") {
			r.push(`${He}做奴隶已经够久了，奴隶身份实际上就是${his}的国籍；从族裔上讲，${he}是`);
		} else if (slave.nationality === "Stateless") {
			if (slave.tankBaby > 0) {
				r.push(`${He}出生在自由城市，被旧世界国家视为无国籍者；从族裔上看，${he}的`);
			} else {
				r.push(`${He}在自由城市待得太久，以至于无国籍状态实际上成了${his}的国籍；从族裔上说，${he}的`);
			}
		} else if (slave.nationality === "Zimbabwean" && slave.race === "white") {
			r.push(`${He}原本是<span class="nationality">罗得西亚人；</span>从族裔上说，${he}是`);
		} else if (slave.nationality === "Vatican") {
			r.push(`${He}原本<span class="nationality">来自梵蒂冈城；</span>从种族上看，${he}是`);
		} else {
			r.push(`${He}'s originally <span class="nationality">${slave.nationality};</span> ethnically, ${he}'s`);
		}
		r.push(`<span class="race">${slave.race},</span> and ${his} ${skin} is`);
		r.push(...freckles(), ...tanned(), ...changedRace());
	} else if (V.seeRace === 1) {
		r.push(`Ethnically, ${he}'s <span class="race">${slave.race},</span> and ${his} ${skin} is`);
		r.push(...freckles(), ...tanned(), ...changedRace());
	} else {
		r.push(`${His} ${skin} is`);
		r = r.concat(freckles());
		r = r.concat(tanned());
	}

	return r.join(" ");

	/**
	 * @returns {Array<string>}
	 */
	function changedRace() {
		/** @type {Array<string>} */
		const r = [];
		if (slave.race !== slave.origRace) {
			if (descType !== DescType.MARKET) {
				r.push(`${He}接受了整形手术，外表呈${slave.race}；${he}原本是${slave.origRace}。`);
			} else {
				if (V.PC.skill.medicine >= 100) {
					r.push(`凭借你的医疗经验，你可以轻易看出 ${he} 原本是 ${slave.origRace}，但经过了手术改造。`);
				} else if (V.PC.skill.medicine >= 50) {
					r.push(`奇怪的是，${he} 似乎具有许多 ${slave.origRace} 特征。`);
				} else if (V.PC.skill.slaving >= 50) {
					r.push(`得益于你买卖奴隶的经验，你能轻易看出${he}并非天生${slave.race}。`);
				} else if (jsRandom(0, 100) < V.PC.skill.medicine) {
					r.push(`${His} 的五官似乎有点不对劲。`);
				}
			}
		}
		return r;
	}

	/**
	 * @returns {Array<string>}
	 */
	function freckles() {
		/** @type {Array<string>} */
		const r = [];
		if (slave.markings === "freckles" && slave.race === "catgirl") {
			r.push(`${slave.skin}且斑点稀疏。`);
		} else if (slave.markings === "freckles") {
			r.push(`${slave.skin}且稀疏`);
			if (App.Medicine.Modification.naturalSkins.includes(slave.skin) && skinToneLevel(slave.skin).isBetween(5, 10) && (App.Data.misc.redheadColors.includes(slave.hColor))) {
				r.push(`有雀斑，颇具吸引力。`);
			} else {
				r.push(`freckled.`);
			}
		} else if (slave.markings === "heavily freckled" && slave.race === "catgirl") {
			r.push(`${slave.skin}且布满斑点。`);
		} else if (slave.markings === "heavily freckled") {
			r.push(`${slave.skin}且浓密`);
			if (App.Medicine.Modification.naturalSkins.includes(slave.skin) && skinToneLevel(slave.skin).isBetween(5, 10) && (App.Data.misc.redheadColors.includes(slave.hColor))) {
				r.push(`有雀斑，颇具吸引力。`);
			} else {
				r.push(`freckled.`);
			}
		} else {
			r.push(`${slave.skin}.`);
		}
		return r;
	}

	/**
	 * @returns {Array<string>}
	 */
	function tanned() {
		/** @type {Array<string>} */
		const r = [];
		if (slave.skin === "sun tanned" || slave.skin === "spray tanned") {
			r.push(`${His} ${skin} 已经被`);
			if (slave.skin === "sun tanned") {
				r.push(`晒成自然健康的肤色。`);
			} else if (slave.skin === "spray tanned") {
				r.push(`皮肤晒得黝黑，妆容明显而俗艳。`);
			} else {
				r.push(`tanned.`);
			}
		}
		return r;
	}
};

