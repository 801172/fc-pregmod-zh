/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.vaginalAccessory = function(slave) {
	if (slave.vaginalAccessory === "none") {
		return "";
	}
	const r = [];
	const {
		he, his, He, His
	} = getPronouns(slave);
	let held;
	if (slave.chastityVagina) {
		held = "被贞操带固定住";
	} else if (dildoWidth(slave) === 0) {
		held = "被带子固定在原位";
	} else {
		held = `由一条带子固定，${he}可以将其取下以进行阴道性交`;
	}
	const dildo = App.Data.vaginalAccessory.get(slave.vaginalAccessory) || V.customItem.vaginalAccessory.get(slave.vaginalAccessory) || App.Data.vaginalAccessory.get("none");
	switch (dildo.width) {
		case 0:
			r.push(`一个 ${slave.vaginalAccessory} 被附着在 ${his} 的阴蒂上，${held}。`);	// FIXME: not super happy with this
			break;
		case 1:
			r.push(`${His}的阴道被一个${slave.vaginalAccessory}的${held}填满。`);/* TODO: these may need to be updated for slaves with gaping+ vaginas */
			if (dildo.length > 1) {
				r.push(`它的 ${his} 腹部明显隆起。`);
			}
			break;
		case 2:
			r.push(`${His}阴户是`);
			if (slave.vagina < 2) {
				r.push(`painfully stretched`);
			} else if (slave.vagina < 3) {
				r.push(`uncomfortably filled`);
			} else {
				r.push(`comfortably filled`);
			}
			r.push(`由一个巨大的 ${slave.vaginalAccessory} ${held}。`);
			if (dildo.length > 1) {
				r.push(`它的 ${his} 腹部明显隆起。`);
			}
			break;
		case 3:
			if (slave.vagina < 4) {
				r.push(`${His} 的阴蒂被巨大的 ${slave.vaginalAccessory} 填充到极限。`);
				if (dildo.length > 1) {
					r.push(`它的 ${his} 腹部明显隆起。`);
				}
				if (slave.fetish === "masochist" && slave.fetishKnown === 1 && slave.fetishStrength > 60) {
					r.push(`${He} 因不适几乎无法动弹，但 ${he} 经常因痛苦而达到高潮。`);
				} else {
					r.push(`${He}因不适而几乎无法移动，而${he}有时会因${his}的阴道被永久拉伸而崩溃哭泣。`);
				}
			} else {
				r.push(`${His} 的深邃阴部舒适地被一个巨大的 ${slave.vaginalAccessory} 填满。`);
				if (dildo.length > 1) {
					r.push(`它的 ${his} 腹部明显隆起。`);
				}
			}
			if (slave.chastityVagina) {
				r.push(`贞操带将其牢牢锁住。`);
			}
			break;
		default:
			if (slave.chastityVagina) {
				r.push(`${His}的阴道被贞洁锁保护着`);
				if (App.Data.clothes.get(slave.clothes).exposure <= 3) {
					r.push(`穿在${his}衣服下面的腰带。`);
				} else {
					r.push(`belt.`);
				}
			}
			break;
	}
	r.push(App.Desc.vaginalAttachment(slave));
	if (slave.chastityVagina && FutureSocieties.isActive('FSRestart')) {
		r.push(`这令社会精英阶层满意。`);
	}

	return r.join(" ");
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.vaginalAttachment = function(slave) {
	const r = [];
	const {
		his, He, His
	} = getPronouns(slave);
	switch (dildoVibeLevel(slave)) {
		case 2:
			// TODO: not sure about this description
			r.push(`${His} ${slave.vaginalAccessory} 时不时会发出嗡嗡声，当弧形建筑系统提示它训练 ${his} 的性取向时。`);
			if (slave.chastityVagina) {
				r.push(`贞操带将其锁在原地，意味着无法逃脱。`);
			}
			// TODO: add descriptions for slaves with gaping+ vaginas
			break;
		case 1:
			// TODO: not sure about this description
			r.push(`${He}看起来明显很不舒服，因为${his}的${slave.vaginalAccessory}时不时地嗡嗡作响。`);
			if (slave.chastityVagina) {
				r.push(`贞操带将其锁在原地，意味着无法逃脱。`);
			}
			// TODO: add descriptions for slaves with gaping+ vaginas
			break;
		case 0:
			r.push(`${His} 当前饰品无声。`);
	}
	return r.join(" ");
};
