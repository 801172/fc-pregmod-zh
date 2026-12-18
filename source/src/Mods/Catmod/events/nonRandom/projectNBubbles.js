App.Events.SEProjectNBubbles = class SEProjectNBubbles extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 3,
			() =>	(V.projectN.wellFunded === 1 && App.Events.effectiveWeek() >= V.projectN.phase2 + 4) ||
					(V.projectN.wellFunded !== 1 && App.Events.effectiveWeek() >= V.projectN.phase2 + 6)
		];
	}

	execute(node) {
		V.projectN.status = 4;
		V.projectN.phase3 = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`你去查看基因实验室，很高兴地看到项目N取得了很大的进展。曾经在神秘的绿色液体管中无法分辨的肉质块，现在看起来更像一个小小的、无意识的人类身体，粉红色的皮肤，赤裸着，头上有一对尖锐的三角形耳朵，看起来有点像猫。尼斯科维茨博士在你检查这个逐渐成长的身体时走上前来，第一次露出了微笑。`]);
		App.Events.addParagraph(node, [`“啊，看来你已经看到我们的最新进展了。你知道，我对团队目前的工作相当自豪——五个月前我还会说这种基因拼接根本不可能。不过，没有什么科学上的感觉比证明自己错了更棒，对吧？总之，我们已经开始称实验对象为‘泡泡’，因为——”医生被昏迷躯体的一阵轻微抽动打断，那躯体使管中液体冒出一小串气泡。“……嗯，就是这个。不过总之，既然你在资助这个项目，而且完成后她会是你的财产，我想最好在继续之前先问问你对正式名字的意见。”`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`Bubbles 是个好名字`, bubbles),
			new App.Events.Result(`我另有打算`, rename)
		]);

		function bubbles() {
			return `你告诉Nieskowitz你喜欢科学家们选的名字。他点了两下头，在记事本上记了些什么，然后继续研究三角洲实验体——或者说，泡泡。`;
		}

		function rename() {
			const frag = new DocumentFragment();
			App.Events.addParagraph(frag, [
				`你告诉等候的生物工程师，你将正式为正在培育的猫女孩命名`,
				App.UI.DOM.makeTextBox(V.subjectDeltaName, (v) => V.subjectDeltaName = v),
				`涅斯科维茨点点头，在记事本上记了点什么，然后告诉你情况一有进展他就会通知你。`
			]);
			return frag;
		}
	}
};
