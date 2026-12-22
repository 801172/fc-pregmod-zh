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

		r.push(`奴隶之间的角斗尚未达到古罗马时期那种社会接受度，但正越来越受欢迎。如今，大多数比赛都只是在暗地里进行，仅限于某些特定的宾客参与。若想获得参与的资格，展示一名强壮且顺从的奴隶保镖无疑是最有效的方式。而 ${V.assistant.name} 刚刚递给你一份邀请函，邀请你参加下周的一场私人角斗——只要你愿意冒险，带上一名保镖，亲自到场观战，甚至可能成为其中的一名参与者。`);
		App.Events.addParagraph(node, r);
		r = [];
		if (V.pit) {
			r.push(`当然，${V.arcologies[0].name} 中的 ${capFirstChar(V.pit.name)} 常见到常规打斗${(V.pit.lethal > 0) ? " to the death" : ""}，但参加这些场外打斗${(V.pit.lethal > 0) ? ", 尤其是还要面对非常真实的暴力死亡风险" : ""} 别有一番特别之处。`);
		}
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`让你的保镖以女角斗士身份参赛`, enterBG),
			new App.Events.Result(`礼貌拒绝`, decline),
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

