App.Events.PECombatTraining = class PECombatTraining extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => S.Bodyguard && S.Bodyguard.skill.combat === 0
		];
	}

	get weight() {
		return 3;
	}

	execute(node) {
		let r = [];

		App.Events.drawEventArt(node, S.Bodyguard);
		const {
			He,
			he, his, him, hers
		} = getPronouns(S.Bodyguard);

		r.push(
			App.UI.DOM.slaveDescriptionDialog(S.Bodyguard),
			`作为保镖，${his}肩负着许多职责，而${his}的日程安排经过精心规划，以便${him}能够完成这些职责。当你在顶层公寓的书桌前，且没有需要威慑的客人时，${his}的服务最不需要，因此${he}通常利用这些空闲时间补觉或训练。`
		);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`隔壁小军械库的监控画面显示${him}正在做后一件事。${He}已经练完重型练习剑，转到了那个只有单个射击位的小靶场。${He}似乎很沮丧，匆匆射出${his}发子弹，却不必要地脱靶。`);

		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`Instruct ${him}`, instruct),
			new App.Events.Result(`向${him}承诺，若${he}有所进步，便给予性方面的奖励`, reward, willTake()),
		]);

		function instruct() {
			S.Bodyguard.trust += 4;
			S.Bodyguard.skill.combat = 15 + Math.floor((S.Bodyguard.intelligence + S.Bodyguard.intelligenceImplant) / 32);
			return `当你进入靶场并戴上护耳时，${S.Bodyguard.slaveName}开始了。当你靠近纠正${his}的姿势时，${He}因你的身体贴着${hers}而分心，但${he}为你努力集中注意力。你利用这一周能抽出的所有时间进行认真训练。${He} <span class="skill inc">勤奋且学得很好，</span>而<span class="trust inc">更加信任</span>你的判断。`;
		}

		function reward() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`通过监视画面，你告诉${S.Bodyguard.slaveName}，如果${he}在下一组靶子上取得好成绩，${he}就可以拥有${his}性释放的选择。${He}拼命集中注意力，试图忽略${his}逐渐升起的性欲，同时${he}想象着享受`);
			if (S.Bodyguard.fetish === Fetish.NONE) {
				r.push(`passionate sexual`);
			} else if (S.Bodyguard.fetish === "boobs") {
				r.push(`breast`);
			} else {
				r.push(S.Bodyguard.fetish);
			}
			r.push(`玩乐。${He}勉强达到规定分数，并笑着急忙前来领取${his}奖励。${He}感觉<span class="devotion inc">与你更亲近，</span>但注意力被分散，没能真正学到东西，也没有成为更好的战士。`);
			S.Bodyguard.devotion += 4;
			if (canDoVaginal(S.Bodyguard)) {
				r.push(VCheck.Vaginal(S.Bodyguard, 1));
			} else if (canDoAnal(S.Bodyguard)) {
				r.push(VCheck.Anal(S.Bodyguard, 1));
			} else {
				seX(S.Bodyguard, "oral", V.PC);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function willTake() {
			if (canDoVaginal(S.Bodyguard) && (S.Bodyguard.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(S.Bodyguard) && (S.Bodyguard.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}
	}
};
