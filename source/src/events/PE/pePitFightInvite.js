App.Events.PEPitFightInvite = class PEPitFightInvite extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.BodyguardID !== 0,
		];
	}

	execute(node) {
		let r = [];
		const slave = S.Bodyguard;
		const {he} = getPronouns(slave);

		r.push(`奴隶之间的角斗尚未达到古罗马时期那种社会接受度，但正越来越受欢迎。目前，大多数比赛都是仅限于特定宾客的隐秘活动。展示一名奴隶保镖是让自己受邀参加的绝佳方式，而 ${V.assistant.name} 刚刚转交了一份下周私人角斗的邀请——如果你愿意拿一名保镖去冒险的话。`);
		App.Events.addParagraph(node, r);
		r = [];
		if (V.pit) {
			r.push(`当然，${V.arcologies[0].name} 中的 ${capFirstChar(V.pit.name)} 常见到常规打斗${(V.pit.lethal > 0) ? " to the death" : ""}，但参加这些场外打斗${(V.pit.lethal > 0) ? ", 尤其是还要面对非常真实的暴力死亡风险" : ""} 别有一番特别之处。`);
		}
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`让你的保镖以女角斗士身份参赛`, enterBG),
			new App.Events.Result(`Politely decline`, decline),
		]);

		function enterBG() {
			App.Events.drawEventArt(node, S.Bodyguard);
			App.Events.queueEvent(1, new App.Events.PEPitFight());
			return `你收到了一条简短的确认。看来${he}有一场战斗。`;
		}

		function decline() {
			return `你拒绝了邀请。`;
		}
	}
};

