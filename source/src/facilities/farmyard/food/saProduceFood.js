/**
 * Returns a string describing the effects of the slave working to produce food.
 * To see full effects, see farmyardShows.js
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Facilities.Farmyard.produceFood = function(slave) {
	const {he, him, his, He, His} = getPronouns(slave);

	const text = [];

	text.push(
		devotion(),
		muscles(),
		weight(),
		health(),
		sight(),
		hearing(),
		shows(),
	);

	return text.join(' ');

	function devotion() {
		if (slave.devotion > 50) {
			return `${He}对你如此忠诚，${he}干活更卖力，产出的食物也更多。`;
		} else if (slave.devotion < -50) {
			return `${He}如此抗拒，以至于${he}不那么卖力，因而产出更少的食物。`;
		} else {
			return `${He} 没有特别想努力工作或偷懒，生产的食物量平平。`;
		}
	}

	function health() {
		const text = [];

		text.push(
			healthCondition(),
			healthIllness(),
		);

		return text.join(' ');
	}

	function healthCondition() {
		if (slave.health.condition > 50) {
			return `${His} 焕发的健康帮助 ${him} 更努力、更持久地工作。`;
		} else if (slave.health.condition < -50) {
			return `${His} 的健康状况不佳，妨碍了 ${his} 高效工作的能力。`;
		}
	}

	function healthIllness() {
		const text = [];
		let health = ``;
		let exhaustion = ``;

		if (slave.health.illness > 0 || slave.health.tired > 60) {
			if (slave.health.illness === 1) {
				health = `身体不适`;
			} else if (slave.health.illness === 2) {
				health = `a minor illness`;
			} else if (slave.health.illness === 3) {
				health = `being sick`;
			} else if (slave.health.illness === 4) {
				health = `being very sick`;
			} else if (slave.health.illness === 5) {
				health = `a terrible illness`;
			}

			if (slave.health.tired > 90) {
				exhaustion = `exhaustion`;
			} else if (slave.health.tired > 60) {
				exhaustion = `being tired`;
			}

			text.push(`${He}本周表现更差，原因是<span class="health dec">${health}${slave.health.illness > 0 && slave.health.tired > 60 ? ` and ` : ``}${exhaustion}.</span>`);

			text.push(tired());
		}

		return text;
	}

	function tired() {
		if (slaveResting(slave)) {
			return `${He}减少了在土地上劳作的时间，以<span class="health dec">弥补${his}休息不足。</span>`;
		} else if (slave.health.tired + 20 >= 90 && !willWorkToDeath(slave)) {
			return `${He}因${his}疲惫试图拒绝工作，但几乎无法阻止此事或由此导致的<span class="trust dec">严厉惩罚。</span> ${He} <span class="devotion dec">故意表现不佳，</span>选择${his}整体福祉而非后果，<span class="health dec">大大降低产量。</span>`;
		} else {
			return `数小时的体力劳动很快累积起来，一天结束时${him} <span class="health dec">体力透支</span>。`;
		}
	}

	function muscles() {
		if (slave.muscles > 50) {
			return `${His}健壮的身形让${him}工作更出色，提高了${his}的生产力。`;
		} else if (slave.muscles < -50) {
			return `${He} 太虚弱了，${he} 无法有效工作。`;
		}
	}

	function weight() {
		if (slave.weight > 95) {
			return `${He} 超重得厉害，${he} 每隔几分钟就得停下来让 ${his} 喘口气，${his} 的工作效率也因此受到影响。`;
		}
	}

	function sight() {
		if (!canSee(slave)) {
			return `${His}的失明让${him}极难工作，严重限制了${his}的产量。`;
		} else if (!canSeePerfectly(slave)) {
			return `${His} 的近视让 ${him} 更难像 ${he} 原本那样努力工作。`;
		}
	}

	function hearing() {
		if (slave.hears === -1) {
			return `${He} 听力有障碍，这会妨碍 ${his} work whenever ${he} misses directions${S.Farmer ? ` from ${S.Farmer.slaveName}` : ``}.`;
		} else if (slave.hears < -1) {
			return `${He}失聪，每当${he}漏听指令时都会妨碍${his}的工作${S.Farmer ? ` from ${S.Farmer.slaveName}` : ``}.`;
		}
	}

	function shows() {
		if (V.farmyardShows === 1) {
			return `由于${he}还得为你的公民演出，${he}只能把${his}班次的一半时间用于粮食生产，从而减少了${he}原本能生产的粮食量。`;
		}
	}
};
