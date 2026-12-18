App.Events.pessTiredMilkmaid = class pessTiredMilkmaid extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Milkmaid,
			() => App.Entity.facilities.dairy.employeesIDs().size >= 5,
			() => S.Milkmaid.health.condition >= 70,
			() => S.Milkmaid.muscles > 5,
		];
	}

	execute(node) {
		const {
			He,
			he, his, him
		} = getPronouns(S.Milkmaid);
		App.Events.drawEventArt(node, S.Milkmaid, "no clothing");

		App.Events.addParagraph(node, [
			`Your milkmaid`,
			App.UI.DOM.slaveDescriptionDialog(S.Milkmaid),
			`今天辛苦工作了。奶牛们在很多方面比${he}轻松得多：它们只需产奶，而${his}的生活则是繁重的劳动。在它们入睡很久之后，${he}还在清洁奶房并为第二天做准备。终于${he}完成了，尽管${he}已经筋疲力尽，${he}还是花了几分钟彻底伸展${his}酸痛的身体。${He}是个大姑娘，当${he}舒展筋骨时，${his}肌肉在${his}背上的起伏相当引人注目。`
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}做一次公事公办式的按摩`, massage),
			new App.Events.Result(`与${him}共享牛奶浴`, bath)
		]);

		/** @returns {DocumentFragment} */
		function massage() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当 ${he}`);
			if (canHear(S.Milkmaid)) {
				r.push(`听到你进入${V.dairyName}，`);
			} else {
				r.push(`意识到你已进入${V.dairyName}，`);
			}
			r.push(`${he}转向你寻求指示，但你无言地打发${him}回去继续${his}伸展。${He}重新开始，但惊讶地发现${his}肩膀被你强有力的双手抓住。${He}无助地颤抖着，当你揉捏${his}纠结的肌肉时，近乎高潮般地愉悦呜咽，因为${he}感觉到一天的酸痛在你的握力下被磨去。当你处理完${him}后，${he}触摸${his}脚趾，然后平稳地起身，${his}双手举过${his}头顶伸展，因这种感觉而纯粹愉悦地呻吟。`);
			if (canTalk(S.Milkmaid)) {
				const {title: Master} =getEnunciation(S.Milkmaid);
				r.push(
					Spoken(S.Milkmaid, `"Thank you ${Master},"`),
					`${he} murmurs.`,
					Spoken(S.Milkmaid, `"你——你愿意现在使用我的身体吗？"`)
				);
			} else {
				r.push(`${He}用手势连连感谢你，然后犹豫地问你是否想使用${his}的身体。`);
			}
			r.push(`你和善地摇摇头，在${his}的额头上落下一吻，然后继续度过这个夜晚。${he}目送你离开时，${he}抑制住了<span class="devotion inc">又一次战栗。</span>`);
			S.Milkmaid.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function bath() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当 ${he}`);
			if (canHear(S.Milkmaid)) {
				r.push(`听到你进入${V.dairyName}，`);
			} else {
				r.push(`意识到你已进入${V.dairyName}，`);
			}
			r.push(`${he}转向你寻求指示，但你无声地将${him}打发回${his}去伸展。${He}重新开始，但当${he}从${his}眼角看着你时，感到困惑。牛奶储存在一个大罐中，之后会被过滤、巴氏杀菌并出售。你取下罐子的盖子，爬了进去。${He}一脸困惑地看着，但当你洒了一点水，然后翘起手指示意${him}时，他明白了。${He}给了你一个令人愉快的淘气眼神，匆忙加入你温暖的牛奶中，当你用奶油般的白色液体将${him}拉进来时，她咯咯地笑。${He}爬进去后没有浮出水面，而是跪在牛奶中吸吮你。${He}必须定期浮出水面呼吸，但每次${he}给你的笑容都让这一切变得值得。${He}成功地拽住了${his}的乳房`);
			if (V.PC.boobs >= 300) {
				r.push(`against yours`);
			} else {
				r.push(`up your front`);
			}
			r.push(`每次${he}浮上来换气。当你高潮时，${he}会小心地吞下每一滴，以免过滤器堵塞。当${he}彻底浮出水面时，${he}短暂地直视你的眼睛，然后脸红了，<span class="mediumaquamarine">给了你一个有力的拥抱。</span>`);
			S.Milkmaid.trust += 4;
			seX(S.Milkmaid, "oral", V.PC, "penetrative");
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
