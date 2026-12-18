App.Events.RESSProstheticsPlease = class RESSProstheticsPlease extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.researchLab.level >= 1,
			() => V.researchLab.speed >= 300
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				s => canTalk(s),
				s => s.devotion > 50,
				s => s.trust > 20,
				s => isAmputee(s),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		App.Events.drawEventArt(node, eventSlave);

		App.Events.addNode(node, [
			`当你检查${eventSlave.slaveName}时，你注意到${he}似乎心不在焉、陷入沉思。`,
			`这并不罕见，不过${eventSlave.slaveName}对你相当忠诚和信任，因此往往愿意说出${his}心中所想。`,
			`你问${him}，这名残疾奴隶是否有什么想告诉你的。`,
			`${He}假装一切正常，于是你下令让他必须开口告诉你。`
		], "p");
		App.Events.addNode(node, [
			`"${Spoken(eventSlave, `Well, ${Master}, 我'和你在一起我很开心，而你'你是个这么好的主人，但我不知道自己这样还能怎么服侍你。..`)}`,
			`${Spoken(eventSlave, `我、我只是觉得，要是你给我装些义肢，会轻松很多，我也能做得更好。`)}`,
			`${Spoken(eventSlave, `Then I could pleasure you without you having to do all the work. Can I please have prosthetics, ${Master}?`)}"`
		], "p");

		const interfaces = App.Data.prosthetics.interfaceP3.costs * 2 + App.Data.prosthetics.interfaceP3.adjust * 50; // borrowed from src\interaction\prostheticConfig.js
		const limbs = App.Data.prosthetics.basicL.costs * 2 + App.Data.prosthetics.basicL.adjust * 50; // borrowed from src\interaction\prostheticConfig.js
		const totalCost = interfaces + limbs;

		App.Events.addResponses(node, [
			new App.Events.Result(`Grant ${his} request`, grant, `Costs ${cashFormat(totalCost)}`),
			new App.Events.Result(`Deny ${his} request`, deny),
		]);

		function grant() {
			cashX(totalCost, "capEx");
			configureLimbs(eventSlave, "all", 2);
			eventSlave.devotion += 5;
			eventSlave.trust += 15;
			App.Events.addNode(node, [
				`你有 ${eventSlave.slaveName} 送到假肢实验室，立即为之进行适配 ${his} new appendages.`,
				`${He} 在测量和挑选的整个过程中一直面带微笑 ${his} prosthetics, and can barely contain ${himself} once the anchors are implanted in ${him} and ${his} new limbs installed.`,
				`Tentatively, ${he} 第一次使用它们时，几乎忍不住落泪，当 ${he} <span class="trust inc">realizes the gift</span> you have given ${him} by doing this.`,
				`${He} is <span class="devotion inc">overwhelmingly happy</span> with you.`
			], "p");
		}

		function deny() {
			eventSlave.devotion -= 5;
			eventSlave.trust -= 5;
			App.Events.addNode(node, [
				`你告诉 ${eventSlave.slaveName} that <span class="trust dec">no, you will not</span> be fitting ${him} for prosthetics.`,
				`${he}现在的样子正是你希望${him}成为的样子，除非你想改变${him}，否则${he}将一直保持那样。`,
				`${He} looks dejected, but ${he}'s <span class="devotion dec">devoted enough</span> 明白你最清楚什么对之最好 ${him}.`
			], "p");
		}
	}
};
