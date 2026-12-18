App.Events.REFIBestiality = class REFIBestiality extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!V.seeBestiality,
			() =>
				V.animals.canine.map(c => getAnimal(c)).some(c => c.dick.size > 3) ||
				V.animals.hooved.map(h => getAnimal(h)).some(h => h.dick.size > 3) ||
				V.animals.feline.map(f => getAnimal(f)).some(f => f.dick.size > 3),
		];
	}

	/** @returns {Array<Array<actorPredicate>>} */
	actorPrerequisites() {
		return [
			[ // event slave
				s => App.Events.qualifiesForREFIeventSlave(s),
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, Fetish.BESTIALITY),
				s => s.partners.has(SID.ANIMAL),
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {His, he, his, him, himself} = getPronouns(eventSlave);
		const {he: he2, his: his2, himself: himself2} = getPronouns(subSlave);
		const {canine, hooved, feline} = V.animals;
		const animals = [
			...canine.filter(c => getAnimal(c).dick.size > 3),
			...hooved.filter(h => getAnimal(h).dick.size > 3),
			...feline.filter(f => getAnimal(f).dick.size > 3),
		];
		const animal = getAnimal(animals.random());
		const subOral = !canDoVaginal(subSlave) && !canDoAnal(subSlave);
		/** @type {FC.SlaveActs} */
		const act = canDoVaginal(eventSlave) ? "vaginal" : canDoAnal(eventSlave) ? "anal" : "oral";

		App.Events.drawEventArt(node, [eventSlave, subSlave], [eventSlave.clothes, "no clothing"]);

		let t = [];
		let hole = () => '';

		if (canDoVaginal(subSlave)) {
			hole = () => either('pussy', 'cunt', 'sex', 'slit');
		} else if (canDoAnal(subSlave)) {
			hole = () => either('asshole', 'rectum');
		} else {
			hole = () => either('throat', 'face');
		}

		t.push(`It's time for`);
		t.push(contextualIntro(V.PC, subSlave, true));
		t.push(`接受 ${his2} 每日例行的交配，而 ${he2} 正以几乎不成体统的程度享受 ${himself2}，同时`);
		if (subOral) {
			t.push(`${he}把${animal.name}尽可能深地吞入${his2}的喉咙，达到${he}能做到的深度。`);
		} else {
			t.push(`那 ${animal.name} 猛烈地撞击着 ${his2} ${hole()}。`);
		}

		t.push(`门口传来一声轻响，让你注意到`);
		t.push(contextualIntro(subSlave, eventSlave, true));
		t.push(`正以猛禽般的专注注视着这一切。你把${him}叫了进来。`);

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if ((eventSlave.dick > 0) && (eventSlave.chastityPenis === 1)) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.hormoneBalance >= 100)) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if ((eventSlave.dick > 0) && (eventSlave.balls === 0)) {
			t.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，但${he}的${his}疲软器官上仍挂着一串前液。`);
		} else if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎挺立着，像一根桅杆。`);
			} else if (eventSlave.dick > 2) {
				t.push(`${he}正表现出令人印象深刻的勃起。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 小小的阴茎坚硬如石。`);
			}
		} else if (eventSlave.dick > 7) {
			t.push(`${he}有一串前列腺液从${his}勃起的阴茎上流下。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${he}有一串前列腺液从${his}疲软的阴茎上流下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显充血。`);
		} else if (eventSlave.vagina > -1) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${his}的阴唇上泛着光泽。`);
		} else if (eventSlave.balls > 0) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`从${his}毫无特征的裆部流出一股明显的预精液。`);
		} else {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${him}周围弥漫着明显的情欲气息。`);
		}
		t.push(`${he}似乎在兽类享受${subSlave.slaveName}的时候悄然流逝，并发现了`);
		if (canSee(eventSlave)) {
			t.push(`sight`);
		} else if (canHear(eventSlave)) {
			t.push(`sounds`);
		} else {
			t.push(`sensations`);
		}
		t.push(`相当引人入胜。可以选择鼓励这种迷恋，或者暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`把${him}变成另一个动物玩物`, turn, virginityWarning()),
			new App.Events.Result(`暂时引导${him}远离兽交癖好`, steer),
		]);

		function virginityWarning() {
			if (canBeDeflowered(eventSlave)) {
				if (canDoAnal(eventSlave)) {
					return `此选项将剥夺 ${his} 的肛门处女膜`;
				}
				return `此选项将夺走${his}的童贞`;
			}
			return null;
		}

		function turn() {
			t = [];

			t.push(`把奴隶的性欲专注于与动物交配上几乎容易得可笑; 你只需往 ${eventSlave.slaveName}'的日常日程中加一场交配，时间大约选在 ${he}'通常性欲最低的时候。 ${His} carnal desires, you tell ${him}, are to be met only via sex with one of your animals, and the consequences for failing to obey these simple instructions will be dire. With the correct amount of training, praise, and punishment, <span class="devotion inc">${he} 已变得更加顺从你的意志,</span> and <span class="fetish gain">现在有了兽交癖好。</span>`);

			eventSlave.devotion += 4;
			seX(eventSlave, act, "animal", "penetrative", random(10, 15));
			fetishChange(eventSlave, Fetish.BESTIALITY);
			return t;
		}

		function steer() {
			t = [];

			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在 ${he}能表达 ${his}对兽交的兴趣之前叫来 ${eventSlave.slaveName}，和`);
			if ((canDoVaginal(eventSlave) && eventSlave.vagina > 0) || (canDoAnal(eventSlave) && eventSlave.anus > 0)) {
				t.push(`操弄 ${him} 直到 ${he} 达到高潮，提醒 ${him} 人类作为伴侣有多么优秀。`);
			} else {
				t.push(`享受 ${him} 直到 ${he} 达到高潮，提醒 ${him} 人类作为伴侣有多么优秀。`);
			}
			t.push(`你会留意 ${him}，而经过这次纠正，<span class="devotion inc">${he} 会对你更加顺从。</span>`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(VCheck.Anal(eventSlave, 1));
			}
			eventSlave.devotion += 4;
			return t;
		}
	}
};
