App.Events.RESlaveMarriage = class RESlaveMarriage extends App.Events.BaseEvent {
	actorPrerequisites() {
		return [[
			(s) => s.fetish !== Fetish.MINDBROKEN,
			hasAnyArms,
			canMove,
			(s) => s.relationship === 4,
			(s) => s.devotion > 20,
			(s) => s.trust > 20,
		]];
	}

	execute(node) {
		const r = [];

		const groomSlave = getSlave(this.actors[0]);
		const brideSlave = getSlave(groomSlave.relationshipTarget);

		const {
			He, His,
			he, his, him
		} = getPronouns(groomSlave);
		const {title: Master} = getEnunciation(groomSlave);

		const {
			He2, His2,
			he2, his2, him2
		} = getPronouns(brideSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [groomSlave, brideSlave]);

		r.push(
			App.UI.DOM.slaveDescriptionDialog(groomSlave),
			`and`,
			App.UI.DOM.slaveDescriptionDialog(brideSlave),
			`进入你的办公室`
		);
		if (hasAnyArms(groomSlave) && hasAnyArms(brideSlave)) {
			r.push(`holding hands.`);
		} else {
			r.push(`尽管身体条件有限，仍尽力彼此靠近。`);
		}
		r.push(`${brideSlave.slaveName}满怀期待地看着${groomSlave.slaveName}，但${he}非常紧张，开口前几次都没能说出口。最终${groomSlave.slaveName}鼓起${his}勇气，`);
		if (canTalk(groomSlave)) {
			r.push(
				`当${his}声音发颤地问道，`,
				Spoken(groomSlave, `“${Master}，能请你准许我们结为奴隶婚姻吗？”`)
			);
		} else {
			r.push(`用简单的手势请求你准许他们二人结成奴隶婚姻。`);
		}

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`Of course`, yes));
		choices.push(new App.Events.Result(`否`, no));
		App.Events.addResponses(node, choices);


		/** @returns {DocumentFragment} */
		function yes() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你询问他们是否了解自由城市的奴隶婚姻仪式，他们点了点头，不敢再做更多表示。你给他们几分钟时间穿上你提供的特殊服装。当他们回来时，身上穿着设计成旧世界婚纱样式的蕾丝内衣，但什么也遮不住。`);

			App.Events.addParagraph(frag, r);
			r = [];
			if (groomSlave.vagina === 0) {
				r.push(`${groomSlave.slaveName} 是处女，所以 ${he} 穿着白色`);
			} else if (groomSlave.pregKnown === 1) {
				r.push(`${groomSlave.slaveName} 怀孕了，所以 ${he} 穿着浅粉色`);
			} else if (groomSlave.vagina < 0) {
				r.push(`${groomSlave.slaveName}是一名伪娘奴隶，所以${he}穿着浅蓝色`);
			} else {
				r.push(`${groomSlave.slaveName}是经验丰富的性奴，所以${he}穿着浅粉色`);
			}
			r.push(`贴着 ${his} ${groomSlave.skin} 的肌肤。`);
			if (groomSlave.chastityPenis) {
				r.push(`${He}的${his}贞操笼上有个小蝴蝶结。`);
			} else if (canAchieveErection(groomSlave)) {
				r.push(`这`);
				if (canSee(groomSlave)) {
					r.push(`看到${brideSlave.slaveName}`);
				} else {
					r.push(`anticipation`);
				}
				r.push(`有${him}坚硬地勃起，而${he}戴着一个小小的蝴蝶结在${his}的阴茎头周围。`);
			} else if (groomSlave.dick > 0) {
				r.push(`${He}阳痿，但${he}在${his}无用的龟头上系了个小蝴蝶结。`);
			} else if (groomSlave.clit > 0) {
				r.push(`${His} 的阴蒂十分明显且肿胀，而 ${he} 的阴蒂上系着一个小小的蝴蝶结。`);
			} else {
				r.push(`${He} 穿着一个端庄的小蝴蝶结，正好位于 ${his} 阴部上方。`);
			}
			if (groomSlave.anus > 1) {
				r.push(`${His} 的蕾丝内裤设计得能将 ${his} 的臀部稍微分开，并展示 ${his} 的大肛门。`);
			} else if (groomSlave.anus === 0) {
				r.push(`${His} 的蕾丝内裤这次遮住了 ${his} 的处女肛门。`);
			}
			if (groomSlave.boobs > 1000) {
				r.push(`这件胸罩根本没有试图遮盖或甚至支撑${his}巨大的乳房，只是让它们穿过蕾丝上的孔洞，骄傲地突出来。`);
			} else if (groomSlave.boobs > 500) {
				r.push(`胸罩支撑并展示着 ${his} 的大乳房，露出 ${his} 坚硬的乳头。`);
			} else {
				r.push(`胸罩支撑并展示 ${his} 的乳房，给 ${him} 比 ${he} 通常展示的更多的乳沟。`);
			}
			if (groomSlave.belly >= 1500) {
				r.push(`${His}`);
				if (groomSlave.preg > 0) {
					r.push(`growing pregnancy`);
				} else {
					r.push(`rounded middle`);
				}
				r.push(`从 ${his} 的内衣缝隙中明显鼓出。`);
			}

			App.Events.addParagraph(frag, r);
			r = [];
			if (brideSlave.vagina === 0) {
				r.push(`${brideSlave.slaveName}还是处女，所以${he2}穿着白色`);
			} else if (brideSlave.pregKnown === 1) {
				r.push(`${brideSlave.slaveName}怀孕了，所以${he2}穿着浅粉色`);
			} else if (brideSlave.vagina < 0) {
				r.push(`${brideSlave.slaveName}是一名伪娘奴隶，所以${he2}穿着浅蓝色`);
			} else {
				r.push(`${brideSlave.slaveName}是一名经验丰富的性奴隶，所以${he2}穿着浅粉色`);
			}
			r.push(`贴着 ${his2} ${brideSlave.skin} 的肌肤。`);
			if (brideSlave.chastityPenis) {
				r.push(`${He2}的${his2}贞操笼上系着一个小蝴蝶结。`);
			} else if (canAchieveErection(brideSlave)) {
				r.push(`这`);
				if (canSee(brideSlave)) {
					r.push(`看到${groomSlave.slaveName}`);
				} else {
					r.push(`anticipation`);
				}
				r.push(`有${him2}坚硬地勃起，而${he2}戴着一个小小的蝴蝶结在${his2}的阴茎头周围。`);
			} else if (brideSlave.dick > 0) {
				r.push(`${He}阳痿，但${he2}在${his2}无用的龟头上系了个小蝴蝶结。`);
			} else if (brideSlave.clit > 0) {
				r.push(`${His2} 的阴蒂非常肿胀，而 ${he2} 的阴蒂上系着一个小小的蝴蝶结。`);
			} else {
				r.push(`${He2} 穿着一个端庄的小蝴蝶结，正好在 ${his2} 阴道上方。`);
			}
			if (brideSlave.anus > 1) {
				r.push(`${His2}的蕾丝内裤设计得能稍微分开${his2}的臀部，并展示${his2}的大肛门。`);
			} else if (brideSlave.anus === 0) {
				r.push(`${His2}的蕾丝内裤覆盖了${his2}的处女肛门，这一次。`);
			}
			if (brideSlave.boobs > 1000) {
				r.push(`这件胸罩根本没有试图遮盖或甚至支撑${his2}巨大的乳房，只是让它们穿过蕾丝上的孔洞，骄傲地突出来。`);
			} else if (brideSlave.boobs > 500) {
				r.push(`胸罩支撑并展示着 ${his2} 的大乳房，露出 ${his2} 坚硬的乳头。`);
			} else {
				r.push(`胸罩支撑并展示 ${his2} 的乳房，给 ${him2} 比 ${he2} 通常展示的更多的乳沟。`);
			}
			if (brideSlave.belly >= 1500) {
				r.push(`${His2}`);
				if (brideSlave.preg > 0) {
					r.push(`growing pregnancy`);
				} else {
					r.push(`rounded middle`);
				}
				r.push(`从 ${his2} 的内衣缝隙中明显鼓出。`);
			}

			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`仪式很简单。他们两人匍匐在地，恳求你的恩准。你表示准许，并递给他们每人一枚简单的金戒指，戴在小指上，以昭示他们结合的低劣。接着，他们各自把戒指交给对方，然后亲吻。你宣布他们成为奴隶配偶，并把沙发提供给他们作为蜜月之用；他们<span class="trust inc">连声道谢</span>，泪水在眼眶里不断涌出。看到这一幕总是令人感动`);
			if (groomSlave.bellyPreg >= 5000 && brideSlave.bellyPreg >= 5000) {
				r.push(`two pregnant slaves`);
				if (hasAnyArms(brideSlave) && hasAnyArms(groomSlave)) {
					r.push(`fingering`);
				} else {
					r.push(`fucking`);
				}
				r.push(`each other`);
			} else {
				r.push(`a 69`);
			}
			r.push(`其中双方都 <span class="devotion inc">幸福地轻声哭泣。</span>`);
			if (groomSlave.pregSource === brideSlave.ID && brideSlave.pregSource === groomSlave.ID) {
				r.push(`当${groomSlave.slaveName}和${brideSlave.slaveName}疲惫时，他们肩并肩休息，一只手放在彼此隆起的腹部上。他们轻柔地抚摸着日益隆起的孕腹，知道彼此怀的是对方的孩子。`);
			} else if (brideSlave.pregSource === groomSlave.ID) {
				r.push(`当他们累了时，${groomSlave.slaveName}把${his}的头枕在${brideSlave.slaveName}的腿上，轻轻亲吻${his}爱人的腹部，知道他们爱情的结晶正在里面成长。`);
			} else if (groomSlave.pregSource === brideSlave.ID) {
				r.push(`当他们累了时，${brideSlave.slaveName}把${his2}的头枕在${groomSlave.slaveName}的腿上，轻轻亲吻${his2}爱人的腹部，知道他们爱情的结晶正在里面成长。`);
			}
			SimpleSexAct.Slaves(groomSlave, brideSlave);
			SimpleSexAct.Slaves(brideSlave, groomSlave);
			groomSlave.devotion += 4;
			brideSlave.devotion += 4;
			groomSlave.trust += 4;
			brideSlave.trust += 4;
			groomSlave.relationship = 5;
			brideSlave.relationship = 5;

			App.Events.refreshEventArt([groomSlave, brideSlave], "attractive lingerie");

			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {string} */
		function no() {
			return `你温和地拒绝了，告诉他们你接受他们现在的关系。他们有些失望，但并不意外，毫无怨言地接受了你的决定。他们牵着彼此的手，像进来时那样离开了。`;
		}
	}
};
