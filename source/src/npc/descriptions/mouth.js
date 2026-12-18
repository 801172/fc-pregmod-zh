/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.mouth = function(slave) {
	const r = [];
	const {
		he, him, his, He, His, woman, girl
	} = getPronouns(slave);

	r.push(`${He} has`);
	if (slave.lips <= 10) {
		r.push(`thin, unattractive lips.`);
	} else if (slave.lips <= 20) {
		r.push(`normal lips.`);
	} else if (slave.lips <= 40) {
		r.push(`full, attractive lips.`);
	} else if (slave.lips <= 70) {
		r.push(`plump, beestung lips.`);
	} else if (slave.lips <= 95) {
		r.push(`巨大、明显经过改造的嘴唇。`);
	} else {
		r.push(`一处面部阴户：${his}的阴唇如此巨大，中间总是微微分开，形成湿润而诱人的`);
		if (V.PC.dick !== 0) {
			r.push(`hole for cock.`);
		} else {
			r.push(`hole.`);
		}
	}

	if (V.showImplantEffects === 1) {
		if (FutureSocieties.isActive('FSTransformationFetishist')) {
			if (slave.lipsImplant > 0) {
				r.push(`它们大约有 ${Math.floor((slave.lipsImplant / slave.lips) * 100)}% 是植入物。`);
			}
			if (V.arcologies[0].FSTransformationFetishist > 20) {
				if (slave.lips > 70) {
					if (slave.lipsImplant / slave.lips < .50) {
						r.push(`${His} 的嘴唇很大，而且对于这个尺寸来说，<span class="red">自然得令人作呕</span>。`);
					} else {
						r.push(`${His} 的嘴唇很大，<span class="green">明显是植入物，</span>正如它们本该如此。`);
					}
				}
			}
		}
	}

	if (slave.fuckdoll > 0) {
		r.push(`${His} 的嘴被这套服装的口部插塞撑开着。`);
	} else if ((slave.assignment === Job.DAIRY) && (V.dairyRestraintsSetting > 1)) {
		if (V.dairyFeedersSetting > 1) {
			r.push(`${His}的挤奶机有一个阴茎深入到${his}的喉咙深处，以重新滋润${him}。`);
		} else {
			r.push(`${He}的${his}嘴巴缠绕着${his}挤奶机提供的阴茎，正在吸吮它以获取水分。`);
		}
	} else {
		if (canTalk(slave)) {
			if (slave.lips > 70) {
				const {title} = getEnunciation(slave);
				const writtenTitle = getWrittenTitle(slave);
				r.push(`${He} 张着 ${his} 吸屌唇，几乎说不清话；`);
				if (title === writtenTitle) {
					if (App.Data.misc.badNames.includes(capFirstChar(writtenTitle))) {
						r.push(`unfortunately`);
					} else {
						r.push(`fortunately`);
					}
					r.push(`'${title}' 很容易发音。`);
				} else {
					r.push(`'${writtenTitle}' 说出来成了 '${lispReplace(writtenTitle)}。'`);
				}
			}
		}
		if (slave.teeth !== "normal") {
			if (slave.teeth === "crooked") {
				r.push(`${His}的牙齿<span class="yellow">歪斜，</span>每当${his}张开${he}嘴巴时，都会削弱${his}的美丽。`);
			} else if (slave.teeth === "straightening braces") {
				r.push(`${He} has braces,`);
				if (slave.visualAge > 35) {
					r.push(`在如此成熟的${woman}身上，这景象颇为有趣。`);
				} else if ((slave.visualAge > 14) && (slave.visualAge < 18)) {
					r.push(`在如此年轻的${girl}身上显得很可爱的神情。`);
				} else {
					r.push(`并且当他们矫正${his}的牙齿时，偶尔会显得因不适而心不在焉。`);
				}
			} else if (slave.teeth === "cosmetic braces") {
				r.push(`${He} 尽管 ${his} 牙齿整齐，仍戴着牙套，`);
				if (slave.visualAge > 35) {
					r.push(`在如此成熟的${woman}身上，这景象颇为有趣。`);
				} else if ((slave.visualAge > 14) && (slave.visualAge < 18)) {
					r.push(`在如此年轻的${girl}身上显得很可爱的神情。`);
				} else {
					r.push(`just for appearances.`);
				}
			} else if (slave.teeth === "gapped") {
				r.push(`${He} 的 ${his} 前部之间有明显缝隙`);
				if (slave.faceShape === "cute") {
					r.push(`牙齿意外地很适合 ${his} 可爱的脸。`);
				} else {
					r.push(`teeth.`);
				}
				if (canTalk(slave)) {
					r.push(`它还会让 ${him} 有点口齿不清。`);
				}
			} else if (slave.teeth === "removable") {
				r.push(`${His}的牙齿已被拔除，换上了高质量假牙。直到你取下假牙进行无齿口交之前，很难看出有什么异常。`);
			} else if (slave.teeth === "pointy") {
				r.push(`${His}的牙齿已被替换成逼真的植入牙，模仿食肉动物的齿列。${His}的笑容令人恐惧，而${he}可以露出牙齿，变得真正可怕。`);
			} else if (slave.teeth === "fangs") {
				if (slave.race === "catgirl") {
					r.push(`${His}的上犬齿是锋利的猫科犬齿，每当${him}张开${girl}嘴巴时，都会明显地标示出${he}是经过生物工程改造的猫${his}。${His}的微笑令人恐惧，而${he}可以露出它们来变得真正可怕。`);
				} else {
					r.push(`${His}的上犬齿已被替换成仿真的獠牙植入物。${His}的笑容令人恐惧，而${he}可以露出它们，变得真正可怕。`);
				}
			} else if (slave.teeth === "fang") {
				r.push(`${his}的一颗上犬齿已被替换成逼真的獠牙状植入体。`);
				if (slave.faceShape === "cute") {
					r.push(`它让${his}可爱的脸庞增添了`);
					if (slave.lips <= 50) {
						r.push(`魅力，尤其是当它停留在${his}的下唇上时。`);
					} else {
						r.push(`charm.`);
					}
				} else {
					if (slave.lips <= 50) {
						r.push(`当它搭在${his}的下唇上时十分显眼。`);
					} else {
						r.push(`它不太适合放进${his}的嘴里，还经常顶到${his}的厚下唇。`);
					}
				}
			} else if (slave.teeth === "baby") {
				r.push(`${He}还长着${his}乳牙。`);
			} else if (slave.teeth === "mixed") {
				r.push(`${He} 正在替换 ${his} 乳牙。`);
			}
		}
		if (V.policies.gumjobFetishism === 1 && slave.teeth !== "removable") {
			r.push(`${His}的牙齿尚未被拔除，<span class="red">令</span>那些觉得它们不肯脱落的人失望。`);
		}
	}
	if (slave.tastes === -1) {
		r.push(`${He}没有味觉，但仅看${his}的舌头并不容易立刻看出来。`);
	}

	r.push(App.Desc.mods(slave, "lips"));
	r.push(App.Desc.mods(slave, "tongue"));

	if (slave.fuckdoll > 0) {
		if (V.PC.dick !== 0) {
			r.push(`Sticking a dick`);
		} else {
			r.push(`Sliding a dildo`);
		}
		r.push(`into ${his}`);
		if (slave.lips > 95) {
			r.push(`facepussy`);
		} else {
			r.push(`mouth insert`);
		}
		if (slave.fuckdoll <= 45) {
			r.push(`大多会导致干呕。`);
		} else {
			r.push(`为使用者提供多种令人愉悦的面部孔洞按摩选项。`);
		}
	} else {
		r.push(`${He} is`);
		if (slave.skill.oral >= 100) {
			r.push(`一名<span class="skill">口交大师。</span>`);
		} else if (slave.skill.oral > 60) {
			r.push(`一名<span class="skill">口交专家。</span>`);
		} else if (slave.skill.oral > 30) {
			r.push(`<span class="skill">口交熟练。</span>`);
		} else if (slave.skill.oral > 10) {
			r.push(`<span class="skill">能够进行基本的口交。</span>`);
		} else {
			r.push(`不擅长口交。`);
		}
	}
	return r.join(" ");
};
