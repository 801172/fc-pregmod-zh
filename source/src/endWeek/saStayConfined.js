/**
 * @typedef {object} confinedResults
 * @property {string} text
 * @property {boolean} broken
 */

/**
 * @param {FC.ReportSlave} slave
 * @returns {confinedResults}
 */
App.SlaveAssignment.stayConfined = function(slave) {
	const {
		he, him, his, He, His
	} = getPronouns(slave);

	let t = "";
	let brokenSlaves = false;
	let cellblock = App.Entity.facilities.cellblock;

	if (slave.fetish !== Fetish.MINDBROKEN) {
		if (slave.devotion < -50) {
			t += `${he} 只要没被强迫做别的事，就会被单独监禁。${He} 依然憎恨 ${his} 在这个世界上的处境，但被迫依靠奴隶生活，因为${his}是<span class="devotion inc">唯一的人际接触，这不断消磨${his}的反抗意志。</span>`;
			slave.devotion += 2;
		} else if (slave.devotion <= 20) {
			t += `每当${he}没有被强迫去做别的事情时，就被单独监禁。除了盼着下一次${he}被放出来服侍之外无事可做，<span class="devotion inc">${he}开始依赖奴役。</span>`;
			slave.devotion += 1;
		} else if (slave.devotion <= 50) {
			t += `每当 ${he} 没有被强迫做其他事情时，就接受单独监禁。由于 ${he} 顺从，这种精神折磨既没有进一步摧垮 ${him}，也没有让 ${him} 讨厌你。`;
		} else {
			t += `${he} 只要没被强迫做别的事，就接受单独监禁。${He} 把${his}时间都花在绝望地思索${he}究竟哪里辜负了你，<span class="devotion dec">损害着${his}对你的忠诚。</span>`;
			slave.devotion -= 2;
		}

		if (slave.trust < -50) {
			t += ` ${He}如此害怕你，以至于这种禁闭不会让${him}更加害怕你。`;
		} else if (slave.trust < -20) {
			t += ` ${He}已经害怕你了，但这种禁闭让${him} <span class="trust dec">更加惧怕你。</span>`;
			slave.trust -= 2;
		} else if (slave.trust <= 20) {
			t += ` 这种禁闭让 ${him} <span class="trust dec">畏惧你对 ${him} 的权力</span>。`;
			slave.trust -= 4;
		} else {
			t += `这种禁锢让${him} <span class="trust dec">更不信任你，</span>也更害怕你。`;
			slave.trust -= 5;
		}

		if (slave.assignment === Job.CELLBLOCK) {
			if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs") || (slave.hears === -2)) {
				t += ` ${His} 听觉障碍使 ${him} 免于听到 ${his} 同伴受罚的声音，减轻了 ${his} 监禁的影响。`;
			}
		}

		if (slave.health.illness > 0) {
			t += ` ${He}是<span class="health dec">`;
			if (slave.health.illness === 1) {
				t += ` 感觉身体不适`;
			} else if (slave.health.illness === 2) {
				t += ` somewhat ill`;
			} else if (slave.health.illness === 3) {
				t += ` sick`;
			} else if (slave.health.illness === 4) {
				t += ` very sick`;
			} else if (slave.health.illness === 5) {
				t += ` terribly ill`;
			}
			t += `,</span> so ${his} misery only grows.`;
		}
		if (slave.assignment === Job.CELLBLOCK && V.WardenessID !== 0) {
			t += ` 禁闭的压力 <span class="health dec">损害了 ${his} 的健康。</span> ${S.Wardeness.slaveName}`;
			if (S.Wardeness.fetish === Fetish.MINDBROKEN) {
				if (slave.health.tired > 80) {
					t += `的空洞头脑常常忽略${him}，当${he}因筋疲力尽而陷入呆滞时，这给了${him}<span class="health inc">一个急需的休息机会。</span>`;
				} else {
					t += `的空虚头脑里毫无怜悯；这位破碎的典狱长认为<span class="health dec">无需休息，也无需停歇。</span>`;
				}
			} else if (S.Wardeness.sexualQuirk === SexualQuirk.CARING) {
				t += ` 太过关爱，必须努力避免溺爱${him}。`;
			} else if (S.Wardeness.sexualFlaw === SexualFlaw.MALICIOUS || S.Wardeness.sexualFlaw === SexualFlaw.ABUSIVE) {
				if (slave.health.condition > 20) {
					t += ` 喜欢<span class="health dec">剥夺${him}的睡眠，看着${him}屈服于疲惫。</span>`;
				} else if (slave.health.tired > 80) {
					t += ` 知道不该让${him}在${his}状态下疲惫到危险的程度。`;
				} else {
					t += ` 喜欢<span class="health dec">剥夺${him}的睡眠，</span>让${him}变得脆弱。`;
				}
			} else if (slave.health.tired > 50) {
				t += `为${him}分配<span class="health inc">睡眠时间</span>，以防止疲惫打断${his}的努力。`;
			} else if (slave.health.tired <= 30) {
				t += ` 欢迎${him}来到${cellblock.name}，方式就是<span class="yellow">不让${him}睡觉</span>，直到${he}变得温顺听话。`;
			} else {
				t += ` 确保 <span class="yellow">剥夺 ${him} 的睡眠</span>，让 ${him} 保持顺从。`;
			}
		} else {
			t += ` 监禁的压力<span class="health dec">损害${his}的健康`;
			if (slave.health.tired > 30) {
				t += `,</span>但隔离让${his}疲惫的身体有机会休息。`;
			} else {
				t += `.</span>`;
			}
		}
		healthDamage(slave, 10);
	} else {
		t += `对${his}被囚禁一事毫不知情。`;
	}
	tired(slave);

	if (slave.assignment === Job.CELLBLOCK && V.WardenessID !== 0) {
		if ((S.Wardeness.sexualFlaw === SexualFlaw.MALICIOUS || S.Wardeness.sexualFlaw === SexualFlaw.ABUSIVE || S.Wardeness.sexualFlaw === SexualFlaw.BREASTEXP) && slave.lactation === 1 && slave.lactationDuration === 0) {
			t += ` ${S.Wardeness.slaveName} `;
			if (S.Wardeness.sexualFlaw === SexualFlaw.MALICIOUS) {
				t += `品味着${his}因乳汁胀满的胸部所带来的折磨，并确保每隔一周就彻底挤空${him}，以最大化${his}的痛苦。`;
			} else if (S.Wardeness.sexualFlaw === SexualFlaw.ABUSIVE) {
				t += `喜欢放任${his}胀满乳汁的胸部不管，任其变大并痛苦地肿胀；直到那时，虐待狂狱卒才粗暴地挤空${his}敏感的双乳。`;
			} else if (S.Wardeness.sexualFlaw === SexualFlaw.BREASTEXP) {
				t += `喜欢看着${his}的乳房因积聚的乳汁而稳步膨胀，只在需要重置这个过程时才挤出${him}的乳汁。`;
			}
		}
	}

	if (slave.sentence !== 0) {
		t += ` ${He} 还剩 ${numberWithPluralOne(slave.sentence, "week")}。`;
	} else if (slave.devotion > 20 || (slave.devotion >= -20 && slave.trust < -20) || (slave.devotion >= -50 && slave.trust < -50) || slave.fetish === Fetish.MINDBROKEN) {
		if (slave.fetish === Fetish.MINDBROKEN) {
			t += ` ${His}破碎的心智完全依赖他人的引导，`;
		} else {
			t += ` ${He} 现在愿意 <span class="devotion accept">按照 ${he} 被告知的那样去做，</span>`;
		}

		t += ` <span class="noteworthy">`;
		if (slave.assignment === Job.CELLBLOCK) {
			brokenSlaves = true;
		}
		if (V.assignmentRecords[slave.ID]) {
			let oldJob = V.assignmentRecords[slave.ID];
			assignJobSafely(slave, oldJob);
			if (slave.choosesOwnAssignment === 1) {
				t += ` ${he} 正在休息，之后才会选择另一项任务。`;
			} else if (slave.assignment === Job.REST) {
				if (oldJob !== Job.REST) {
					t += `由于${he}无法返回${his}执行旧任务${oldJob}，${his}的任务已默认设为休息。`;
				} else {
					t += ` 于是${he}已经回去休息了。`;
				}
			} else {
				t += ` 于是${he}回到了${oldJob}。`;
			}
		} else {
			t += ` 因此 ${his} 的任务已默认设为休息。`;
			removeJob(slave, slave.assignment);
		}

		t += `</span>`;
	}
	return {text: t, broken: brokenSlaves};
};
