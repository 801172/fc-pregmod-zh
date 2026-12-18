App.Events.SEProjectNMoMoney = class SEProjectNMoMoney extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.projectN.status === 2,
			() => (V.projectN.public === 0 && App.Events.effectiveWeek() >= V.projectN.phase1 + 3) ||
				(V.projectN.public === 1 && App.Events.effectiveWeek() >= V.projectN.phase1 + 5)
		];
	}

	execute(node) {
		V.projectN.status = 0;
		V.projectN.phase2 = App.Events.effectiveWeek();

		App.Events.addParagraph(node, [`经过数周的理论设计与规划，N 项目生物工程师们终于准备好了一套成果要向你汇报。团队负责人 Nieskowitz 医生在你走进实验室时，递给你一块整洁的写字板，上面写满了技术资料，并告诉你他既有好消息，也有坏消息。`]);
		App.Events.addParagraph(node, [`秃顶男人先讲好消息。“我们已经准备好了第一个样本，并已开始实际的改造工作，操控对象正在发育的基因结构。”涅斯科维茨指了指身后的一根基因管——一个装满浓稠绿色液体的罐子，中央漂浮着一团拳头大小、粉红色肉状物质。“我们叫她德尔塔实验体。”`]);
		App.Events.addParagraph(node, [`“不幸的是，事情并不全是彩虹和阳光。”Nieskowitz 继续说道，“事实证明，这项工作可不便宜。最初的注资让我们置办好了材料，也给团队发了一笔不错的薪水，但要把你的这个梦想变成现实，我们还需要多得多的设备。我们需要顶级的基因测序仪、用于精密物理操作的自动化操作工具、大量新的消毒人员，以及设备与 AI 的完全整合以实现持续监控……”`]);

		const askPrice = 220000;
		const adequatePrice = 125000;
		const barePrice = 50000;
		const choices = [];
		if (V.cash >= askPrice) {
			choices.push(new App.Events.Result(`给 Nieskowitz 他想要的数目`, unlimited, `相当于 ${cashFormat(askPrice)}。`));
		}
		if (V.cash >= adequatePrice) {
			choices.push(new App.Events.Result(`为N项目提供充足资金`, adequate, `相当于 ${cashFormat(adequatePrice)}。`));
		}
		if (V.cash >= barePrice) {
			choices.push(new App.Events.Result(`给N项目最低限度的资源，让它勉强维持`, bare, `相当于 ${cashFormat(barePrice)}。`));
		}
		choices.push(new App.Events.Result(`Discontinue Project N`, cancel));
		App.Events.addResponses(node, choices);

		function unlimited() {
			cashX(-askPrice, "personalBusiness");
			V.projectN.status = 3;
			V.projectN.wellFunded = 1;
			return `你告知尼斯科维茨，N计划需要多少钱就给多少钱。随着医生开始连珠炮般列出基因实验室的必需品和升级项目，最终的清单证明<span class="red">极其昂贵，</span>但这位好医生向你保证，花掉的这些钱——超过你最初投资的两倍——将确保N计划<span class="green">顺利而迅速地运行。</span>`;
		}

		function adequate() {
			cashX(-adequatePrice, "personalBusiness");
			V.projectN.status = 3;
			return `你同意支出涅斯科维茨所要求的金额，但为他们设定了严格的预算上限。医生似乎很满意，并且没有对这项规定提出异议，开始准备维持项目稳定推进所需的<span class="red">昂贵</span>升级与重新设计。`;
		}

		function bare() {
			cashX(-barePrice, "personalBusiness");
			V.projectN.status = 3;
			V.projectN.poorlyFunded = 1;
			return `你给涅斯科维茨维持N项目运转所需的最低预算。医生显然很不高兴，并且毫不掩饰他对你有限预算的沮丧，指出鉴于他们工作的敏感性，你的吝啬<span class="red">几乎不可避免地会产生后果</span >。时间会证明他是否正确。`;
		}

		function cancel() {
			V.projectN.status = 0;
			return `你随意地把写字板递还给涅斯科维茨，告诉他你原本不打算在 N 项目上再多花一分钱——现在也仍然不打算。当沮丧的生物学家们开始收拾东西时，涅斯科维茨告诉你，如果你“把脑袋从屁股里拔出来”，他们可以恢复该项目的工作，前提是这次你有钱资助它。`;
		}
	}
};
