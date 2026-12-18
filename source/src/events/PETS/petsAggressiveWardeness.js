App.Events.petsAggressiveWardeness = class petsAggressiveWardeness extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Wardeness,
			() => canTalk(S.Wardeness)
		];
	}

	actorPrerequisites() {
		return [[
			s => s.assignment === Job.CELLBLOCK
		]];
	}

	execute(node) {
		const subSlave = getSlave(this.actors[0]);
		const {
			He,
			he, his, him, himself
		} = getPronouns(S.Wardeness);
		const {
			He2,
			he2, his2, him2
		} = getPronouns(subSlave).appendSuffix("2");
		App.Events.drawEventArt(node, [S.Wardeness, subSlave]);

		App.Events.addParagraph(node, [
			`当你经过牢房大厅的入口时，那里`,
			App.UI.DOM.slaveDescriptionDialog(S.Wardeness),
			`在某个深夜，你听到有人打破婊子的牢房，接着是一阵模糊的咒骂声，然后是呻吟声。出于好奇，你靠近那扇开着门的牢房，看到${S.Wardeness.slaveName}正拿着`,
			App.UI.DOM.combineNodes(contextualIntro(S.Wardeness, subSlave, true), `'s head`),
			`${hasBothLegs(S.Wardeness) ? `between ${his} legs` : `at ${his} groin`}, 接受了明显非自愿的口交。${S.Wardeness.slaveName} 显然享受着 ${himself}，但将 ${himself} 聚拢在一起，并得体地向你打招呼，没有停下。`
		]);

		App.Events.addParagraph(node, [
			Spoken(S.Wardeness, `"告诉这个妓女，除非${he2}让我高潮，否则我不会关掉${his2}牢房的灯。${He2}不能在灯光下睡觉，而婊子为了能睡一会儿什么都会做。"`),
			`${he} explains.`
		]);

		const choices = [];
		choices.push(new App.Events.Result(`鼓励将剥夺睡眠作为摧毁意志的手段`, encourage));
		choices.push(new App.Events.Result(`与女典狱长私下谈谈囚犯的健康问题`, quiet));
		if (subSlave.anus > 0 && canDoAnal(subSlave)) {
			choices.push(new App.Events.Result(`如果${he2}想睡觉，囚犯也会接受肛交的。`, upButt));
		}
		if (subSlave.vagina > 0 && canDoVaginal(subSlave)) {
			choices.push(new App.Events.Result(`如果 ${he2} 想睡觉，囚犯也会将它插入阴道。`, upVag));
		}
		App.Events.addResponses(node, choices);

		function encourage() {
			getSlaves().forEach(function(s) {
				if (s.assignment === Job.CELLBLOCK) {
					s.devotion += 10;
					healthDamage(s, 10);
				}
			});
			return `你让${S.Wardeness.slaveName}知道，在你看来，睡眠是一种特权，而不是权利。${He}邪恶地咧嘴一笑，把${himself}更用力地往${subSlave.slaveName}的嘴里顶。可怜的囚犯${canHear(subSlave) ? `heard you, of course` : `realizes why ${S.Wardeness.slaveName} has increased ${his} brutality`}, 并开始发出压抑的抽泣声，因为 ${he2} 意识到这对 ${him2} 意味着什么。${S.Wardeness.slaveName} 俯下身，轻抚着 ${his2} 的脸颊。"好了，好了，" ${he} 轻声说道。"如果你是出于某种回报而这么做，那就不是强奸。" 尽管睡眠剥夺 <span class="health dec"> 并不健康，</span> 但所有囚犯本周都变得更加 <span class="devotion inc">broken</span>。`;
		}

		function quiet() {
			getSlaves().forEach(function(s) {
				if (s.assignment === Job.CELLBLOCK) {
					improveCondition(s, 10);
				}
			});
			return `你让${S.Wardeness.slaveName}用${subSlave.slaveName}的嘴发泄完，关掉${his2}牢房里的灯，然后到外面见${him}。在囚犯面前削弱${him}的威信是不行的。你就${his}指控对你的价值以及睡眠剥夺可能造成的影响说了几句精辟的话，并指出，如果${he}无法在不采取可能损害奴隶健康的措施的情况下驯服奴隶，那${he}就是个不称职的女典狱长。${He}显然充满悔意，恳求你的原谅，并且本周在<span class="health inc">更好地照顾</span>他们的健康的同时，仍然同样有效地驯服了奴隶。`;
		}

		function upButt() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你无声地打断${S.Wardeness.slaveName}，示意${he}坐到牢房的床上，同时不要让${subSlave.slaveName}的头从${his}双腿间抽出来。${He}咚的一声坐下，把挣扎着的${subSlave.slaveName}连同${him}一起拖了过来。你`);
			if (V.PC.dick === 0) {
				r.push(`戴上假阳具，然后`);
			}
			r.push(`抓住 ${subSlave.slaveName} 的臀部举到空中，在你粗暴摆弄时，给了 ${him2} 可怕的一秒期待`);
			if (V.PC.dick === 0) {
				r.push(`那大得残忍的阳具`);
			} else {
				r.push(`your cock`);
			}
			r.push(`插入到位。${He2}因你毫不留情地顶进${his2}可怜的肛门的感觉，发出一声被扼住般的抗议尖叫，${S.Wardeness.slaveName}因${subSlave.slaveName}对着${his}胯间嚎叫的感觉而吃惊地一颤。二十分钟后，你和${S.Wardeness.slaveName}把${him2} <span class="devotion inc">瘫软</span>地留在牢房的地板上。${he}在${himself}身后锁上门后，${S.Wardeness.slaveName}忍不住<span class="devotion inc">愉快地和你击了个掌。</span>`);
			S.Wardeness.devotion += 10;
			subSlave.devotion += 4;
			seX(subSlave, "oral", S.Wardeness, "penetrative", 2);
			seX(subSlave, "anal", V.PC, "penetrative", 1);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function upVag() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你无声地打断${S.Wardeness.slaveName}，示意${he}坐到牢房的床上，同时不要让${subSlave.slaveName}的头从${his}双腿间抽出来。${He}咚的一声坐下，把挣扎着的${subSlave.slaveName}连同${him}一起拖了过来。你`);
			if (V.PC.dick === 0) {
				r.push(`戴上假阳具，然后`);
			}
			r.push(`抓住 ${subSlave.slaveName} 的臀部举到空中，在你粗暴摆弄时，给了 ${him2} 可怕的一秒期待`);
			if (V.PC.dick === 0) {
				r.push(`那大得残忍的阳具`);
			} else {
				r.push(`your cock`);
			}
			r.push(`插入到位。${He2}因你毫不留情地顶进${his2}可怜的小穴的感觉，发出一声被扼住般的抗议尖叫，${S.Wardeness.slaveName}因${subSlave.slaveName}对着${his}胯间嚎叫的感觉而吃惊地一颤。二十分钟后，你和${S.Wardeness.slaveName}把${him2} <span class="devotion inc">瘫软</span>地留在牢房的地板上。${he}在${himself}身后锁上门后，${S.Wardeness.slaveName}忍不住<span class="devotion inc">愉快地和你击了个掌。</span>`);
			S.Wardeness.devotion += 10;
			subSlave.devotion += 4;
			seX(subSlave, "oral", S.Wardeness, "penetrative", 2);
			seX(subSlave, "vaginal", V.PC, "penetrative", 1);
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
