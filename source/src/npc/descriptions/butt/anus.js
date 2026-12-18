/**
 * @param {FC.GingeredSlave} slave
 * @param {DescType} [descType=DescType.NORMAL]
 * @param {boolean} [skills=true] If true then we describe how skilled the slave is, otherwise we omit it.
 * @returns {string}
 */
App.Desc.anus = function(slave, descType = DescType.NORMAL, skills = true) {
	const r = [];
	const {
		he, his, He, His
	} = getPronouns(slave);
	let skinDesc;
	if (skinToneLevel(slave.skin) < 13) {
		skinDesc = "pink";
	} else if (slave.anusTat === "bleached") {
		skinDesc = slave.skin;
	} else if (skinToneLevel(slave.skin) > 19) {
		skinDesc = "dark";
	} else {
		skinDesc = "darker";
	}
	let analSkinDesc = either("crinkled", "puckered", "puffy");
	if (slave.anus === 0) {
		r.push(`${He} 是一个 <span class="lime">肛交处女；</span> ${his} 的肛门是新鲜且紧致的。`);
	} else if (slave.anus === 1) {
		r.push(`${His} ${either("anal opening", "anus", "asshole", "butthole")} is ${either("nice and", "very")} tight,`);
		if (slave.analArea - slave.anus > 3) {
			r.push(`但它周围是一大片椭圆形的${analSkinDesc} ${skinDesc}皮肤，从${his}的尾骨一直延伸到`);
			if (slave.vagina > -1) {
				r.push(`${his}的底部 pussy。`);
			} else {
				r.push(`${his}的阴茎根部。`);
			}
		} else if (slave.analArea - slave.anus > 2) {
			r.push(`但它的周围被一个椭圆形的${analSkinDesc} ${skinDesc}皮肤所包围，占据了${his}整个${either("asscrack", "buttcrack")}。`);
		} else if (slave.analArea - slave.anus > 1) {
			r.push(`但它周围有一大圈${analSkinDesc} ${skinDesc}皮肤。`);
		} else if (slave.analArea - slave.anus > 0) {
			r.push(`and it's surrounded by a cute ${either("pucker", "ring", "rosebud")} of ${skinDesc} 皮肤。`);
		} else {
			r.push(`它周围${skinDesc}的皮肤被撑得平滑，因为最近才刚被破处。`);
		}
	} else if (slave.anus === 2) {
		r.push(`${His} ${either("anal opening", "anus", "asshole", "asspussy", "butthole")} is`);
		if (slave.analArea - slave.anus > 1) {
			r.push(`only`);
		}
		r.push(either("relaxed", "loose", "accommodating"));
		if (slave.analArea - slave.anus > 2) {
			r.push(`但它周围是一大片椭圆形的${analSkinDesc} ${skinDesc}皮肤，从${his}的尾骨一直延伸到`);
			if (slave.vagina > -1) {
				r.push(`${his}的底部 pussy。`);
			} else {
				r.push(`${his}的阴茎根部。`);
			}
		} else if (slave.analArea - slave.anus > 1) {
			r.push(`但它的周围被一个椭圆形的${analSkinDesc} ${skinDesc}皮肤所包围，占据了${his}整个${either("asscrack", "buttcrack")}。`);
		} else if (slave.analArea - slave.anus > 0) {
			r.push(`周围环绕着一大圈${analSkinDesc} ${skinDesc}的皮肤。`);
		} else {
			r.push(`而它周围的 ${skinDesc} 皮肤被撑得光滑，表明它正逐渐习惯这种状态。`);
		}
	} else if (slave.anus === 3) {
		r.push(`${His} ${either("anal opening", "anus", "asshole", "asspussy", "butthole")} is a ${either("lewd", "loose", "relaxed", "welcoming")} slit`);
		if (slave.analArea - slave.anus > 1) {
			r.push(`它周围是一大片椭圆形的 ${analSkinDesc} ${skinDesc} 皮肤，从 ${his} 尾骨一直延伸到`);
			if (slave.vagina > -1) {
				r.push(`${his}的底部 pussy。`);
			} else {
				r.push(`${his}的阴茎根部。`);
			}
		} else if (slave.analArea - slave.anus > 0) {
			r.push(`并且它的周围被一个椭圆形的${analSkinDesc} ${skinDesc}皮肤所包围，占据了${his}整个${either("asscrack", "buttcrack")}。`);
		} else {
			r.push(`，而 ${skinDesc} 周围的皮肤被拉得平滑，表明 ${he} 已经习惯拥有这样一个渴望阴茎的后肛门。`);
		}
	} else {
		r.push(`${His} ${either("anal opening", "anal slit", "anus", "asshole", "asspussy", "butthole")} is a ${either("loose", "wide-open", "permanent", "relaxed")} gape,`);
		if (slave.analArea - slave.anus > 0) {
			r.push(`它被一块巨大的椭圆形${skinDesc}皮肤所环绕，这块皮肤从${his}尾骨一直向下延伸到`);
			if (slave.vagina > -1) {
				r.push(`${his}的底部 pussy。`);
			} else {
				r.push(`${his}的阴茎根部。`);
			}
		} else {
			r.push(`而它周围的 ${skinDesc} 皮肤被撑得光滑，表明 ${he} 最近才让 ${his} 的屁股被玩坏。`);
		}
	}

	if (slave.pubicHStyle === "bushy" || slave.pubicHStyle === "very bushy") {
		if (slave.physicalAge >= 13) {
			r.push(`由于 ${he} 保持自然，${he} 在 ${his} 屁股周围长有一些稀疏的 ${slave.pubicHColor} 阴毛。`);
		}
	}

	if (slave.minorInjury === "sore ass") {
		r.push(`${His} 的屁眼最近被频繁使用，看起来有点酸痛。`);
	}

	if (slave.gingering && slave.gingering.type === "ginger") {
		r.push(`${His} 的肛门看起来异常肿胀和疼痛。 ${He} 要么最近被粗暴地肛交过，要么 ${he} 把刺激物放进了 ${his} 的肛门里。`);
	}

	r.push(App.Desc.buttplug(slave, descType));

	r.push(App.Desc.mods(slave, "anus"));

	if (skills) {
		if (slave.fuckdoll > 0) {
			r.push(`As a Fuckdoll,`);
			if (slave.fuckdoll <= 45) {
				r.push(`${he} 只适合被固定住，以便 ${his} 的后洞可以被强奸。`);
			} else {
				r.push(`${he}可以被指示有节奏地挤压`);
				if (V.PC.dick !== 0) {
					r.push(`cocks`);
				} else {
					r.push(`anything`);
				}
				r.push(`插入了${his}的后穴。`);
				if (slave.fuckdoll <= 85) {
					r.push(`${He}也可以被命令在${his}的肛门上弹跳。`);
				}
			}
		} else {
			if (slave.skill.anal >= 100) {
				r.push(`${He} 是一个 <span class="skill"> 非常擅长肛交的妓女。</span>`);
			} else if (slave.skill.anal > 60) {
				r.push(`${He} 是一个 <span class="skill"> 肛交方面的专家。</span>`);
			} else if (slave.skill.anal > 30) {
				r.push(`${He} 是一个 <span class="skill"> 技艺娴熟的肛交妓女。</span>`);
			} else if (slave.skill.anal > 10) {
				r.push(`${He} 对于肛交有 <span class="skill"> 基础知识。</span>`);
			} else {
				r.push(`${He}不擅长接受肛交。`);
			}
		}
	}
	return r.join(" ");
};
