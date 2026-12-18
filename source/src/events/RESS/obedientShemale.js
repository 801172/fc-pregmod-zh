App.Events.RESSObedientShemale = class RESSObedientShemale extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.rules.release.masturbation !== 0,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				canDoAnal,
				s => s.devotion <= 50,
				s => s.devotion > 20 || s.trust < -20,
				s => s.vagina < 0,
				s => s.dick > 0,
				s => s.anus > 0,
				s => s.skill.anal <= 30
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const anusDesc = eventSlave.anus > 2 ? "gaping" : (eventSlave.anus > 1 ? "loose" : "tight");
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`最近一直在尽${his}所能当个好奴隶${girl}。由于${he}没有小穴，这意味着${he}一直在尽${his}所能像个好奴隶一样用屁眼承受。${He}还不太习惯，但${he}在努力。${He}现在就在努力，俯身趴在办公室沙发的扶手上，你的${PC.dick === 0 ? "vibrating strap-on" : "cock"}正在${him}体内进进出出。${He}看起来像${he}想问点什么，于是你叫${him}有话直说。`);
		if (canTalk(eventSlave)) {
			if (eventSlave.lips > 70) {
				t.push(`${He} 用 ${his} 肥厚的吸屌唇温顺地乞求，`);
			} else if (eventSlave.piercing.lips.weight + eventSlave.piercing.tongue.weight > 2) {
				t.push(`${He} 透过${his}满嘴的穿孔饰品温顺地乞求，`);
			} else {
				t.push(`${He} begs meekly,`);
			}
			t.push(`"${Spoken(eventSlave, `${Master}, 求求你，求求你，我可以摸摸自己吗？`)}"`);
		} else {
			t.push(`${He}用手势询问是否可以在你 sodomize ${him} 的同时让${he}自慰。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`Let ${him}`, permit),
			new App.Events.Result(`训练 ${him} 成为一个技艺娴熟的肛交底`, bottom),
			(eventSlave.fetish !== "buttslut" || eventSlave.fetishKnown !== 1) && eventSlave.prostate > 0
				? new App.Events.Result(`训练${him}通过肛交达到高潮`, orgasm)
				: new App.Events.Result()
		]);

		function permit() {
			t = [];

			t.push(`${He}因感激和释然而呻吟。${He}疯狂地自慰，而你继续使用${his}的屁股。${He}显然已经接近边缘，而`);
			if (eventSlave.balls > 0) {
				t.push("在沙发上溅满精液");
			} else if (eventSlave.prostate > 0) {
				t.push("将精液溅在沙发上");
			} else {
				t.push("shakes with release");
			}
			t.push(`你的 ${PC.dick === 0 ? "strap-on" : "cock"} 在 ${his} 的臀部里抽送了几下之后。${His} ${anusDesc} 的屁股一阵痉挛，随着 ${his} 高潮${PC.dick !== 0 ? ", a wonderful sensation" : ""} 而收紧。你还没结束对 ${him} 的折腾，但 ${he} 慵懒地抚摸着 ${himself}，并且比 ${he} 以往任何时候都更享受这猛烈的肛交。${His} 对你的忠诚 <span class="hotpink">增加了。</span>`);
			t.push(VCheck.Anal(eventSlave, 1));

			eventSlave.devotion += 4;
			return t;
		}

		function bottom() {
			t = [];

			t.push(`${He} 听从你的命令，让 ${his} ${hasBothArms(eventSlave) ? "hands" : "hand"} 远离 ${his} 的 dick，但无法掩饰 ${his} 的失望和沮丧。你密切注视着 ${him}，并每次机会都 buttfuck ${him}，教导 ${him} 更细致地接受 ${PC.dick === 0 ? "strap-on" : "dick"} 的 up the butt。你完全专注于自己的愉悦，教导 ${him} 如何使用 ${his} 的 ${anusDesc} anal ring 从 cocks 中提取高潮。这次经历对 ${him} 来说很难，但提高了 ${his} 的 anal 技能。`);
			t.push(VCheck.Anal(eventSlave, 9));

			slaveSkillIncrease('anal', eventSlave, 10);
			return t;
		}

		function orgasm() {
			t = [];

			t.push(`${He}服从你的命令，让${his} ${hasBothArms(eventSlave) ? "hands" : "hand"}不碰${his}的阴茎，但无法掩饰${his}的失望和挫败。你密切监视${him}，一有机会就操${his}的${anusDesc}肛门，让${him}始终处于极度兴奋、又被狠狠肛交的状态。这样过了几天，${he}终于达到极度兴奋的状态，仅靠前列腺刺激就能让${him}高潮。`);
			if (fetishChangeChance(eventSlave) > jsRandom(1, 100)) {
				t.push(`在${he}意识到发生了什么之前，<span class="lightcoral">${he}因想到肛交而变得兴奋。</span>`);

				eventSlave.fetishStrength = 10;
				eventSlave.fetish = "buttslut";
				eventSlave.fetishKnown = 1;
			} else {
				t.push(`尽管被当作肛交奴隶使用了一整周，${he}并没有受到明显影响。`);
			}

			t.push(VCheck.Anal(eventSlave, 9));
			return t;
		}
	}
};
