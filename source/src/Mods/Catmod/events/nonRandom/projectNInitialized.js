App.Events.SEProjectNInitialized = class SEProjectNInitialized extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 1
		];
	}

	execute(node) {
		V.projectN.status = 2;
		V.projectN.phase1 = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`在命令私人助理开始为你的超人类主义基因工程项目做准备之后，接下来一周的大部分时间你都用来联系旧世界最著名的遗传学家和生物学家。当你最初解释自己制造“猫娘”的目标时，许多灰胡子的知识分子嗤之以鼻，但一提到附带的报酬，他们就几乎立刻改口。到周末时，你已经招揽了一支令人印象深刻的顶尖人才团队，正在前往生态建筑，其中许多人已经在你的实验室里布置工作站和摆满进口化学品的桌子。`]);
		App.Events.addParagraph(node, [`在实验室的头几天里，你们都在组织新员工的结构；在你的监督下，他们组建了一支正式的研究团队，由年迈的尼斯科维茨博士领导，被称为“N 计划”——这既指研究负责人，也是一贯讥诮的科研团队对其以猫为中心的研究意图开的一个冷玩笑。随着事情开始正式进入初步研究流程，你意识到，甚至在项目真正启动之前，你就得做出一个决定——你是要让 N 计划对你的整个生态建筑保密，还是立刻将其公之于众？`]);

		const choices = [];
		choices.push(new App.Events.Result(`向公众宣布N计划`, announce));
		choices.push(new App.Events.Result(`Keep Project N quiet`, quiet));
		App.Events.addResponses(node, choices);

		function announce() {
			let r = [];
			r.push(`第二天，你与生态建筑内的多位知名记者举行了一场新闻发布会，介绍了你为 N 项目组建的研究团队，以及该项目打造世界上第一个完全自然猫娘的意图。尽管你完全没有成果可展示，项目也仍处于纯理论阶段，到场的记者们却对这一消息表现出明显的<span class="green">兴奋</span>；接下来的几个小时你都在回答概念性问题，这些内容会在接下来的几天里在生态建筑媒体上播出，这<span class="green">有助于</span>提升你的公众形象。当你回到实验室时，Nieskowitz 博士显然很恼火，告诉你媒体的关注几乎肯定会<span class="red">拖慢</span>这些早期阶段的进展。`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				r.push(`这一宣告绝对<span class="red">吓坏了</span>你生态建筑中的身体纯粹主义者。`);
			}
			repX(2000, "event");
			V.projectN.public = 1;
			V.bodyPuristRiot = 1;
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(-4000, "event");
			}
			return r;
		}

		function quiet() {
			return `你选择暂时对N计划保持低调，这大概是更安全的选择。缺少媒体关注也肯定能让你的科学家们<span class="green">更快地工作</span>，而不受干扰。`;
		}
	}
};
