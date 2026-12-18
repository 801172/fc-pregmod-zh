/**
 * @param {FC.ReportSlave} slave
 * @returns {string}
 */
App.SlaveAssignment.rest = function(slave) {
	const {
		he, him, his,
		He, His
	} = getPronouns(slave);

	let t = " 休息一周。";

	if (slave.fuckdoll > 0) {
		t += ` ${He} 无事可做，只能 `;
		if (!hasBothLegs(slave)) {
			t += `lie `;
		} else {
			t += `stand `;
		}
		t += `固定到位。`;
	}

	if (slave.health.condition > 90) {
		t += ` ${His}的健康状况极为出色，休息也无法使其进一步改善。`;
	} else if (slave.health.condition > -100) {
		t += ` ${His} <span class="health inc">健康在休息后恢复</span>。`;
		const pMod = App.SlaveAssignment.PartTime.efficiencyModifier(slave);
		improveCondition(slave, 10 * pMod);
		if (slave.assignment === Job.CLINIC) {
			t += ` 诊所提供了<span class="health inc">一个安静的康复之地，</span>免受分心和打扰。`;
			improveCondition(slave, 3);
		} else if (!(canHear(slave))) {
			t += `由于${he}失聪，顶层公寓中日常生活的熙熙攘攘<span class="health inc">一点也没有打扰到${him}。</span>`;
			improveCondition(slave, 3);
		} else if ((slave.hears === -1 && slave.earwear !== "hearing aids") || (slave.hears === 0 && slave.earwear === "muffling ear plugs")) {
			t += ` 由于${he}听力不佳，顶层公寓里日常生活的喧闹<span class="health inc">并没有那么打扰${his}休息。</span>`;
			improveCondition(slave, 1);
		}
		if (pMod < 1) {
			t += `${his}当天的一部分时间被${his}的兼职工作占用，<span class="health dec">降低了${his}休息的效果。</span>`;
		}
	}

	if (slave.fuckdoll === 0 && slave.fetish !== Fetish.MINDBROKEN) {
		if (slave.devotion > 20) {
			if (slave.trust <= 20) {
				t += ` 被允许休息 <span class="trust inc">减少 ${his} 对你的恐惧</span>。`;
				slave.trust += 4;
			} else if (slave.trust <= 50) {
				t += ` 被允许休息 <span class="trust inc">建立 ${his} 对你的信任</span>。`;
				slave.trust += 2;
			} else {
				t += ` 被允许休息 <span class="trust inc">确认 ${his} 对你的信任</span>。`;
				slave.trust += 2;
			}
		} else {
			if (slave.trust < -20) {
				t += ` 被允许休息 <span class="trust inc">减少 ${his} 对你的恐惧</span>。`;
				slave.trust += 4;
			}
		}
	}

	if (slave.health.illness > 0 || slave.health.tired > 60) {
		t += ` 由于 ${he} 是<span class="health dec">`;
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
		if (slave.health.illness > 0 && slave.health.tired > 60) {
			t += ` and`;
		}
		if (slave.health.tired > 90) {
			t += ` exhausted`;
		} else if (slave.health.tired > 60) {
			t += ` fatigued`;
		}
		t += `,</span> ${his} 的身体很感激能被允许休息。`;
	}
	if (slave.health.tired > 30) {
		if (slave.assignment === window.Job.SPA) {
			if (V.spaUpgrade > 0) {
				t += ` ${capFirstChar(V.spaName)}的奢侈品有助于${him}放松。`;
			}
			if (S.Attendant) {
				t += ` ${S.Attendant.slaveName}的手指深谙如何让${his}疲惫的身体恢复活力。`;
			}
		}
	}
	tired(slave);

	if (V.showVignettes === 1 && slave.assignment === window.Job.REST) {
		const vignette = GetVignette(slave);
		const FResultNumber = FResult(slave);

		t += ` <span class="story-label">本周</span> ${vignette.text} `;
		if (vignette.type === "cash") {
			if (vignette.effect > 0) {
				t += `<span class="cash inc">让你额外多出${cashFormat(Math.trunc(FResultNumber * vignette.effect))}。</span>`;
				cashX(Math.trunc(FResultNumber * vignette.effect), "slaveAssignmentRestVign", slave);
			} else if (vignette.effect < 0) {
				t += `<span class="cash dec">失去你${cashFormat(Math.abs(Math.trunc(FResultNumber * vignette.effect)))}。</span>`;
				cashX(forceNeg(Math.trunc(FResultNumber * vignette.effect)), "slaveAssignmentRestVign", slave);
			} else {
				t += `一次没有持久影响的事件。`;
			}
		} else if (vignette.type === "devotion") {
			if (vignette.effect > 0) {
				if (slave.devotion > 50) {
					t += `<span class="devotion inc">增加${his}对你的忠诚。</span>`;
				} else if (slave.devotion >= -20) {
					t += `<span class="devotion inc">增加${his}对你的接纳。</span>`;
				} else if (slave.devotion > -10) {
					t += `<span class="devotion inc">减少${his}对你的厌恶。</span>`;
				} else {
					t += `<span class="devotion inc">减少${his}对你的仇恨。</span>`;
				}
			} else if (vignette.effect < 0) {
				if (slave.devotion > 50) {
					t += `<span class="devotion dec">降低${his}对你的忠诚。</span>`;
				} else if (slave.devotion >= -20) {
					t += `<span class="devotion dec">降低${his}对你的接纳。</span>`;
				} else if (slave.devotion > -10) {
					t += `<span class="devotion dec">加深${his}对你的厌恶。</span>`;
				} else {
					t += `<span class="devotion dec">加深${his}对你的仇恨。</span>`;
				}
			} else {
				t += `一次没有持久影响的事件。`;
			}
			slave.devotion += vignette.effect;
		} else if (vignette.type === "trust") {
			if (vignette.effect > 0) {
				if (slave.trust > 20) {
					t += `<span class="trust inc">增加了${his}对你的信任。</span>`;
				} else if (slave.trust > -10) {
					t += `<span class="trust inc">减轻了${his}对你的恐惧。</span>`;
				} else {
					t += `<span class="trust inc">减轻了${his}对你的惊惧。</span>`;
				}
			} else if (vignette.effect < 0) {
				if (slave.trust > 20) {
					t += `<span class="trust dec">降低了${his}对你的信任。</span>`;
				} else if (slave.trust >= -20) {
					t += `<span class="trust dec">增加了${his}对你的恐惧。</span>`;
				} else {
					t += `<span class="trust dec">增加了${his}对你的惊惧。</span>`;
				}
			} else {
				t += `一次没有持久影响的事件。`;
			}
			slave.trust += vignette.effect;
		} else if (vignette.type === "health") {
			if (vignette.effect > 0) {
				t += `<span class="health inc">改善${his}的健康。</span>`;
				improveCondition(slave, 2 * vignette.effect);
			} else if (vignette.effect < 0) {
				t += `<span class="health dec">影响${his}的健康。</span>`;
				healthDamage(slave, 2 * vignette.effect);
			} else {
				t += `一次没有持久影响的事件。`;
			}
		} else {
			if (vignette.effect > 0) {
				t += `<span class="reputation inc">让你赢得了一点声望。</span>`;
			} else if (vignette.effect < 0) {
				t += `<span class="reputation dec">让你失去一点声望。</span>`;
			} else {
				t += `一次没有持久影响的事件。`;
			}
			repX((FResultNumber * vignette.effect * 0.1), "vignette", slave);
		}
	}

	return t;
};
