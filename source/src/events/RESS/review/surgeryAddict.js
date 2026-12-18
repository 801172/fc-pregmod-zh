App.Events.RESSSurgeryAddict = class RESSSurgeryAddict extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				s => s.rules.speech !== "restrictive",
				s => s.boobsImplant > 400,
				s => s.lipsImplant >= 30,
				s => s.buttImplant > 3,
				s => s.boobs < 9000 || s.butt < 8
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(`在你日常奔波时，你看到`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`sitting`);
		if (hasAnyLegs(eventSlave)) {
			if (hasBothLegs(eventSlave)) {
				r.push(`cross-legged`);
			}
			r.push(`in`);
		} else {
			r.push(`倚靠在……的门口`);
		}
		r.push(`远程手术室，`);
		if (canSee(eventSlave)) {
			r.push(`staring intently at`);
		} else {
			r.push(`gazing longingly towards`);
		}
		r.push(`设备。${He} 没有违反任何规则，但这种行为太奇怪了，于是你展开调查。${He} 问道`);
		if (eventSlave.lips > 70) {
			r.push(`犹豫地穿过${his}巨大的嘴唇，`);
		} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
			r.push(`犹豫地穿过${his}的穿孔，`);
		} else {
			r.push(`hesitantly,`);
		}
		r.push(Spoken(eventSlave, `"${Master}，我……我有很多植入物。很多。"`));
		if (hasAnyArms(eventSlave)) {
			r.push(`${He} 心不在焉地触碰着 ${his} 的身体。`);
		} else {
			r.push(`${He} 扭动 ${his} 身体，试图示意 ${his} 植入物。`);
		}
		r.push(`"能……能再给我一些吗？"`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`${He} 自找的；给${him}来全套`, give),
			eventSlave.bellyPreg >= 5000
				? new App.Events.Result(`在 ${he} 怀孕如此明显时不行`, pregnant)
				: new App.Events.Result(),
			new App.Events.Result(`否`, no),
		]);

		function give() {
			r = [];
			r.push(`当手术设备的无菌门嘶嘶作响地在${him}上方合上时，你在${his}耳边低语说${he}马上就要被切开了。${He}带着恐惧与狂野兴奋交织的神情看着你。在将近整整一周不间断的手术和昂贵的药物辅助恢复之后，`);
			if (canSee(eventSlave)) {
				r.push(`${he} 终于在镜中看到了${his}的新身体。`);
			} else if (!hasAnyArms(eventSlave)) {
				r.push(`你终于描述了${his}身体里的所有新植入物，以及它们让${him}看起来如何。`);
			} else {
				r.push(`你终于让${him}感受${his}新的身体，甚至帮${his}的手去触碰那些不那么明显的变化。`);
			}
			r.push(`${He}有着夸张巨大的嘴唇、乳房和臀部；${he}看起来像是一个傻瓜的漫画形象。${He}感激地哭泣着`);
			if (canSee(eventSlave)) {
				r.push(`to see ${himself},`);
			} else if (!hasAnyArms(eventSlave)) {
				r.push(`to`);
				if (canHear(eventSlave)) {
					r.push(`hear`);
				} else {
					r.push(`discover`);
				}
				r.push(`how ${he} looks,`);
			} else {
				r.push(`而${he}感受着${his}的新身体，`);
			}
			r.push(`并且迫不及待地想要恢复体力以便被你强奸。<span class="devotion inc">${He}已经变得非常崇拜你。</span>`);
			cashX(forceNeg(Math.trunc(125*V.upgradeMultiplierMedicine)), "slaveSurgery", eventSlave);
			eventSlave.devotion += 10;
			const boobImplant = Math.clamp(20000-eventSlave.boobs, 0, 2000);
			eventSlave.boobsImplant += boobImplant;
			eventSlave.boobs += boobImplant;
			const buttImplant = Math.clamp(10-eventSlave.butt, 0, 4);
			eventSlave.buttImplant += buttImplant;
			eventSlave.butt += buttImplant;
			const lipImplant = Math.clamp(80-eventSlave.lips, 0, 20);
			eventSlave.lipsImplant += lipImplant;
			eventSlave.lips += lipImplant;
			App.Events.refreshEventArt(eventSlave);
			return r;
		}

		function pregnant() {
			return [`${He}显然很失望，但${he}接受了你的意志，继续做${his}的事。这件事之后，你注意到${he}确实似乎对植入物有某种癖好。${He}喜欢${his}的植入物被揉摸，但${his}最喜欢的是${he}用假奶子去操另一个奴隶。${He}无法控制${his}`, ...noEnding()];
		}

		function no() {
			return [`${He}显然很失望，但${he}接受了你是为${his}的健康着想，于是继续做${his}的事。这件事之后，你注意到${he}确实似乎对植入物有某种癖好。${He}喜欢${his}的植入物被揉摸，但${his}最喜欢的是${he}用假奶子去操另一个奴隶。${He}无法控制${his}`, ...noEnding()];
		}

		function noEnding() {
			r = [];
			if (hasBothArms(eventSlave)) {
				r.push(`hands`);
			} else if (hasAnyArms(eventSlave)) {
				r.push(`fingers`);
			} else {
				r.push(`lips`);
			}
			r.push(`装上一对焊接的乳房。`);
			return r;
		}
	}
};
