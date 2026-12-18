App.Events.RESSEliteBreederPlease = class RESSEliteBreederPlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => FutureSocieties.isActive('FSRestart'),
			() => !!V.propOutcome,
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.breedingMark === 0,
				s => s.devotion > 50,
				s => s.trust > 20,
				s => isFertile(s, true),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, he, his, him
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		const r = new SpacedTextAccumulator(node);

		r.push(
			`某天，一阵突然而怯生生的敲门声敲在办公室门框上，把你从沉思中惊醒。你抬头看见`,
			contextualIntro(V.PC, eventSlave, true),
			`站在那儿，腼腆地等着你允许进入。你抬手一勾，无声地给出了许可。几次欲言又止之后，${he} 终于 ${say}道："${Spoken(eventSlave, `${Master}, 你能让我成为你的育种者之一吗？ 我很愿意用我的身体为你孕育孩子。`)}"`);

		r.toParagraph();

		App.Events.addResponses(node, [
			new App.Events.Result(`Agree`, agree, `此选项花费${cashFormat(5000)}，如果${he}被认为不值得繁殖，将使${him}绝育`),
			new App.Events.Result(`Refuse`, refuse),
		]);

		return r.container();

		function agree() {
			const div = document.createElement("div");
			const r = new SpacedTextAccumulator(div);

			r.push(`有一个如此渴望成为育种者的奴隶，总让你内心发笑，但你不让表情发生变化。相反，你默默从椅子上站起来，装出思考${his}请求的样子。${eventSlave.slaveName}屏息等待，当你接受${his}提议时，发出可闻的如释重负和感激的叹息。你不再多说，快速打了个电话，短短几分钟后，一小群精英走了进来，准备为你的奴隶评分。`);

			r.toParagraph();

			div.append(App.Interact.eliteBreedingExam(eventSlave));

			return r.container();
		}

		function refuse() {
			const r = [];

			r.push(`You admire ${his} enthusiasm, and you tell ${him} as much, at which ${he} beams. ${His} 当你接着说下去时，她的脸色沉了下来 ${him} that, at least for now, ${he} isn't going to be one of your breeders. Though ${he} tries (and fails) to hide the disappointment on ${his} face, ${he} 点了点头，微微鞠了一躬，然后转身回去继续做 ${he} was doing earlier.`);

			return r;
		}
	}
};
