App.Events.REBusyArcade = class REBusyArcade extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.arcade.employeesIDs().size > 3
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.assignment === Job.ARCADE,
				s => s.fetish !== Fetish.MINDBROKEN,
				s => canMove(s) || hasAnyLegs(s),
				s => s.devotion < 45
			]
		];
	}

	execute(node) {
		let [slave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, himself, him
		} = getPronouns(slave);
		const {title: Master} = getEnunciation(slave);

		App.Events.addParagraph(node, [`你街机厅里的奴隶并不会被永久禁锢在设施中，因为一直让他们保持同一姿势会对他们的健康造成负面影响。他们会被放出来锻炼、进食、洗浴和睡觉，但除此之外不会。你偶尔会在他们这样做时巡视他们，以确保他们严酷的生活没有对他们造成不适当的困难。有一天你正这样做时，${contextualIntro(V.PC, slave)}猛地将${himself}的身子砸在你面前的地上，就在${he}看到你的瞬间，那具身体重重地撞在地上，发出一声湿漉漉的闷响，仿佛从体内挤出的体液在地面蔓延开来，污秽而黏腻。`]);

		let r = [];
		r.push(`面朝地面，${he}`);
		if (!canTalk(slave)) {
			r.push(`gestures`);
			if (hasAnyArms(slave)) {
				r.push(`与${hasBothArms(slave) ? "shaking hands" : "a shaking hand"}一起`);
			} else {
				r.push(`以${he}所能做到的有限程度`);
			}
			r.push(`说 ${he} 再也承受不了了。${He} 卑微地恳求你放 ${him} 离开街机厅，并承诺如果你照做，就会做一个完美的性奴。`);
		} else {
			if (SlaveStatsChecker.checkForLisp(slave)) {
				r.push(`含泪结巴地说`);
			} else {
				r.push(`sobs,`);
			}
			r.push(`"${Master}, ${Spoken(slave, "求你了，我受不了了。放我出去吧。我什么都愿意做")}, ${Master}。我会永远爱你，${Master} — ${Spoken(slave, "只要别让我再回到里面去")}那面墙。"`);
		}
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`接受${his}的效忠誓言`, accept),
			new App.Events.Result("拒绝", refuse),
		]);

		/** @returns {string} */
		function accept() {
			slave.devotion = 45;
			removeJob(slave, "be confined in the arcade");
			return `当你接受时，${slave.slaveName}不解地抬头看着你，期待你纠正自己或揭示这是个残酷的玩笑。当你两者都没做时，${he}痉挛般地爬起身，在${he}哭泣时亲吻你的脚，然后抱住你的膝盖抽泣。${He}因这次缓刑而如此宽慰，以至于${he}现在正处于<span class="devotion inc">对你虔诚效忠</span>的边缘，并会出于被送回拱廊的近乎瘫痪的恐惧而服从。`;
		}

		/** @returns {string} */
		function refuse() {
			return `${He}其实并没指望得到怜悯，但${his}的抽泣在你拒绝时带上了一种明显的黑暗绝望基调。当你亲自把${him}关进拱廊，再忍受一天无休止的肉棒时，你想着${he}会不会因为${he}弄出的骚动而弄伤${his}的喉咙。拱廊里的其他几个奴隶听到噪音，木然地瞥了一眼。然后，他们移开了目光。`;
		}
	}
};
