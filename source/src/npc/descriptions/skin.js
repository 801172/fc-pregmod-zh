const SKIN_TONE_CN = { "light": "白皙", "fair": "白皙", "pale": "苍白", "porcelain": "瓷白", "tan": "小麦色", "tanned": "晒黑", "olive": "橄榄色", "brown": "棕色", "dark": "深色", "ebony": "乌黑", "black": "黑色", "white": "白色", "pink": "粉色", "red": "泛红", "golden": "金色", "sun-tanned": "晒成古铜色的", "spray-tanned": "喷雾晒黑的" };
function skinToneCn(v) { return SKIN_TONE_CN[v] || v; }

const SKIN_RACE_CN = { "white": "白人", "black": "黑人", "asian": "亚洲人", "hispanic": "西班牙裔", "middle eastern": "中东人", "indian": "印度人", "mixed": "混血", "mixed race": "混血", "catgirl": "猫耳女", "indo-aryan": "印度-雅利安人", "latina": "拉丁裔", "south european": "南欧人", "southern european": "南欧人", "pacific islander": "太平洋岛民", "amerindian": "美洲原住民", "malay": "马来人", "semitic": "闪米特人" };
const SKIN_NAT_CN = { "British": "英国", "American": "美国", "Chinese": "中国", "Japanese": "日本", "French": "法国", "German": "德国", "Russian": "俄罗斯", "Indian": "印度", "slave": "奴隶", "Stateless": "无国籍" };
function skinRaceCn(v) { return SKIN_RACE_CN[v] || v; }
function skinNatCn(v) { return SKIN_NAT_CN[v] || v; }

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

	const skin = (slave.race === "catgirl") ? "fur" : "皮肤";

	if (slave.fuckdoll > 0) {
		r.push(`可见的${skin}小片区域`);
		r = r.concat(freckles());
		r = r.concat(tanned());
	} else if (V.seeNationality === 1) {
		if (!slave.nationality) {
			r.push(`从种族上看， ${he} 是`);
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
			r.push(`${He}'的最初<span class="nationality">${skinNatCn(slave.nationality)}；</span> 从种族上看， ${he} 是`);
		}
		r.push(`<span class="race">${skinRaceCn(slave.race)},</span> 和 ${his} 的${skin}是`);
		r.push(...freckles(), ...tanned(), ...changedRace());
	} else if (V.seeRace === 1) {
		r.push(`从种族上看， ${he} 的<span class="race">${skinRaceCn(slave.race)},</span> 和 ${his} 的${skin}是`);
		r.push(...freckles(), ...tanned(), ...changedRace());
	} else {
		r.push(`${His} 的${skin}是`);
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
		if (slave.markings ==="freckles" && slave.race ==="catgirl") {
			r.push(`${skinToneCn(slave.skin)}且斑点稀疏。`);
		} else if (slave.markings ==="freckles") {
			r.push(`${skinToneCn(slave.skin)}且稀疏`);
			if (App.Medicine.Modification.naturalSkins.includes(slave.skin) && skinToneLevel(slave.skin).isBetween(5, 10) && (App.Data.misc.redheadColors.includes(slave.hColor))) {
				r.push(`有雀斑，颇具吸引力。`);
			} else {
				r.push(`有雀斑的。`);
			}
		} else if (slave.markings ==="heavily freckled" && slave.race ==="catgirl") {
			r.push(`${skinToneCn(slave.skin)}且布满斑点。`);
		} else if (slave.markings ==="heavily freckled") {
			r.push(`${skinToneCn(slave.skin)}且浓密`);
			if (App.Medicine.Modification.naturalSkins.includes(slave.skin) && skinToneLevel(slave.skin).isBetween(5, 10) && (App.Data.misc.redheadColors.includes(slave.hColor))) {
				r.push(`有雀斑，颇具吸引力。`);
			} else {
				r.push(`有雀斑的。`);
			}
		} else {
			r.push(`${skinToneCn(slave.skin)}.`);
		}
		return r;
	}

	/**
	 * @returns {Array<string>}
	 */
	function tanned() {
		/** @type {Array<string>} */
		const r = [];
		if (slave.skin ==="sun tanned" || slave.skin ==="spray tanned") {
			r.push(`${His} ${skin} 已经被`);
			if (slave.skin ==="sun tanned") {
				r.push(`晒成自然健康的肤色。`);
			} else if (slave.skin ==="spray tanned") {
				r.push(`皮肤晒得黝黑，妆容明显而俗艳。`);
			} else {
				r.push(`晒黑的。`);
			}
		}
		return r;
	}
};

