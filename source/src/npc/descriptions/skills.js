/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.skills = function(slave) {
	const r = [];
	const {
		He, girl
	} = getPronouns(slave);

	if (slave.fuckdoll > 0) {
		r.push(`${He} is`);
		if (slave.fuckdoll <= 10) {
			r.push(`很难适应作为活体性玩具的生活。`);
		} else if (slave.fuckdoll <= 30) {
			r.push(`<span class="skill">中度适应了作为活体性玩具的生活。</span>`);
		} else if (slave.fuckdoll <= 60) {
			r.push(`<span class="skill">很好地适应了作为活体性玩具的生活。</span>`);
		} else if (slave.fuckdoll < 100) {
			r.push(`<span class="skill">几乎完美地适应了作为活体性玩具的生活。</span>`);
		} else {
			r.push(`<span class="skill">完全适应了作为活体性玩具的生活。</span>`);
		}
		r.push(`娱乐和卖淫技能对于一个性奴来说无关紧要。`);
	} else {
		if (slave.skill.whoring <= 10) {
			if (slave.skill.entertainment <= 10) {
				// no text
			} else if (slave.skill.entertainment <= 30) {
				r.push(`${He}是<span class="skill">相当有趣的。</span>`);
			} else if (slave.skill.entertainment <= 60) {
				r.push(`${He} 是一名<span class="skill">熟练的表演者。</span>`);
			} else if (slave.skill.entertainment < 100) {
				r.push(`${He} 是一名<span class="skill">专业的表演者。</span>`);
			} else {
				r.push(`${He} <span class="skill">是娱乐大师。</span>`);
			}
		} else {
			if (slave.skill.entertainment <= 10) {
				// no text
			} else if (slave.skill.entertainment <= 30) {
				r.push(`${He} <span class="skill">相当有趣</span>，并且`);
			} else if (slave.skill.entertainment <= 60) {
				r.push(`${He} <span class="skill">是一位技艺娴熟的娱乐者</span>，并且`);
			} else if (slave.skill.entertainment < 100) {
				r.push(`${He} 是一名 <span class="skill">专业艺人</span>，并且`);
			} else {
				r.push(`${He} 是<span class="skill">娱乐大师</span>，并且`);
			}
		}
		if (slave.skill.whoring <= 10) {
			// no text
		} else if (slave.skill.whoring <= 30) {
			if (slave.skill.entertainment <= 10) {
				r.push(`${He}`);
			}
			r.push(`拥有<span class="skill">作为妓女的基础经验。</span>`);
		} else if (slave.skill.whoring <= 60) {
			if (slave.skill.entertainment <= 10) {
				r.push(`${He} is`);
			}
			r.push(`一个<span class="skill">熟练的站街女。</span>`);
		} else if (slave.skill.whoring < 100) {
			if (slave.skill.entertainment <= 10) {
				r.push(`${He} is`);
			}
			r.push(`一名在${girl}工作的<span class="skill">专家。</span>`);
		} else {
			if (slave.skill.entertainment <= 10) {
				r.push(`${He} is`);
			}
			r.push(`一个<span class="skill">技艺高超的妓女。</span>`);
		}
	}
	return r.join(" ");
};
