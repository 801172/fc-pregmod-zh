App.Events.petsAggressiveSchoolteacher = class petsAggressiveSchoolteacher extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Schoolteacher,
			() => S.Schoolteacher.intelligence + S.Schoolteacher.intelligenceImplant > 15,
			() => S.Schoolteacher.actualAge >= 35
		];
	}

	actorPrerequisites() {
		return [[
			s => s.assignment === Job.CLASSES
		]];
	}

	execute(node) {
		const subSlave = getSlave(this.actors[0]);
		const {
			he, his, him
		} = getPronouns(S.Schoolteacher);
		const {
			He2,
			he2, his2, him2
		} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [S.Schoolteacher, subSlave]);

		App.Events.addParagraph(node, [
			`${subSlave.slaveName}在班上名列前茅。不过这次是字面意义上的全班最前头；${he2}在${his2}的学业上表现很差，因此`,
			App.UI.DOM.slaveDescriptionDialog(S.Schoolteacher),
			`让${him2}在讲桌下为${S.Schoolteacher.slaveName}口交。${S.Schoolteacher.slaveName}继续上课，几乎看不出${he}正在接受口交服务。其他学生都尽力表现得专心，以免被要求去讲桌下替换${subSlave.slaveName}。`
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`鼓励教师虐待贫困学生`, encourage),
			new App.Events.Result(`管教这个不良学生`, personal)
		]);

		function encourage() {
			App.Entity.facilities.schoolroom.employees().forEach(function(s) {
				if (s.intelligenceImplant < 30) {
					s.intelligenceImplant = Math.min(s.intelligenceImplant + 1, 30);
					seX(s, "oral", S.Schoolteacher, S.Schoolteacher.dick > 0 ? "penetrative" : "vaginal");
				}
			});
			return `你靠在教室门口。${S.Schoolteacher.slaveName}瞥了你一眼，但你不动声色地让${him}知道继续做${his}的事。当${he}讲完课，并且差不多同时达到高潮时，你清了清嗓子。学生们都惊讶地一颤，惶恐地转向你。你用闲聊般的语气指出，${S.Schoolteacher.slaveName}在这里做出了巨大牺牲，干着一份无聊又不性感的工作，而任何不努力学习的学生奴隶都会发现自己要任由老师性处置。几个最不专心的学生<span class="green">努力装出勤奋好学的样子，</span>不过少数比较优秀的学生却掩饰不住某种期待。`;
		}

		function personal() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当${S.Schoolteacher.slaveName}用完${subSlave.slaveName}的嘴后，${subSlave.slaveName}从${his2}的课桌下爬出来，踉跄着朝${his2}的座位走去。当${he2}意识到你正坐在那座位上时，${He2}猛地停住。当${subSlave.slaveName}回到座位时，其他所有学生都竭尽全力装得无比勤奋好学`);
			if (hasBothLegs(subSlave)) {
				r.push(`to ${his2} knees,`);
			} else {
				r.push(`in position,`);
			}
			r.push(`这次是为你回来。下课后，你告诉${him2}，既然${he2}肯定没有特别专心，${he2}就得在其他人结束后上<span class="green">补习课</span>。${S.Schoolteacher.slaveName}在“补习课”上把${subSlave.slaveName}仔仔细细地摸了个遍，还特意捏了捏${his}学生的乳头。`);
			seX(subSlave, "oral", S.Schoolteacher, "penetrative");
			if (subSlave.intelligenceImplant < 30) {
				subSlave.intelligenceImplant = Math.min(subSlave.intelligenceImplant + 5, 30);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
