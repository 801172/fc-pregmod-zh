App.Events.SEProjectNInitialized = class SEProjectNInitialized extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 1
		];
	}

	execute(node) {
		V.projectN.status = 2;
		V.projectN.phase1 = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`在命令私人助理开始为你的超人类主义基因工程项目做准备之后，接下来的一周里，你几乎每天都在与旧世界最负盛名的遗传学家和生物学家进行联系。当你最初提出要制造一个“猫娘”时，那些白发苍苍的老学者们一个个露出不屑的神情，甚至有人冷笑着嘲讽你的不切实际。但当你说出那笔足以让他们垂涎三尺的报酬时，他们的脸色立刻变得截然不同，眼中闪烁着贪婪与渴望。短短几天内，你便成功招募到了一支由顶尖专家组成的团队，他们纷纷前往那座宏伟的生态建筑，许多人在抵达后便迫不及待地在你的实验室里搭建起工作站，摆放满了一整排进口的化学试剂和设备，空气中弥漫着刺鼻的药水味和令人不安的期待。`]);
		App.Events.addParagraph(node, [`在实验室的最初几天里，你亲自监督着新员工的安排与重组，他们按照你的指示组建了一支正式的研究团队，由年迈的尼斯科维茨博士担任领导，这个项目被冠以“N 计划”的名称——既是为了纪念这位年迈的博士，也是科研团队一贯冷嘲热讽的风格下，对这个以猫为中心的研究项目所开的一个冷笑话。随着一切逐渐步入正轨，初步研究流程开始启动，你突然意识到，在项目真正开始之前，你必须做出一个决定：是将“N 计划”隐藏在你的生态建筑之中，不为人知，还是立刻将它公之于众，让所有人知晓？`]);

		const choices = [];
		choices.push(new App.Events.Result(`向公众宣布N计划`, announce));
		choices.push(new App.Events.Result(`让N计划保持低调`, quiet));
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
