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

		App.Events.addParagraph(node, [`经过数周的理论设计与规划，N 项目生物工程师们终于准备好了成果，要向你汇报。团队负责人 尼埃斯科维茨 医生在你走进实验室时，将一块整洁的写字板塞进你手中，上面密密麻麻写满了技术资料，他用一种近乎轻蔑的语气告诉你，他既有好消息，也有坏消息。`]);
		App.Events.addParagraph(node, [`秃顶男人迫不及待地抛出好消息。“我们已经准备好了第一个样本，而且已经开始进行实际的改造工作，正在操控对象正在发育的基因结构。”涅斯科维茨朝身后一指，指向一根基因管——一个装满了浓稠绿色液体的容器，中央漂浮着一团拳头大小的粉红色肉状物，仿佛是某种畸形的胚胎，随着液体轻轻晃动。“我们叫她德尔塔实验体。”`]);
		App.Events.addParagraph(node, [`“不幸的是，事情并不全是彩虹和阳光。”尼埃斯科维茨继续说道，“事实证明，这项工作可不便宜。最初的注资让我们置办好了材料，也给团队发了一笔不错的薪水，但要把你的这个梦想变成现实，我们还需要多得多的设备。我们需要顶级的基因测序仪、用于精密物理操作的自动化操作工具、大量新的消毒人员，以及设备与 AI 的完全整合以实现持续监控……”`]);

		const askPrice = 220000;
		const adequatePrice = 125000;
		const barePrice = 50000;
		const choices = [];
		if (V.cash >= askPrice) {
			choices.push(new App.Events.Result(`给尼埃斯科维茨他想要的数目`, unlimited, `相当于 ${cashFormat(askPrice)}。`));
		}
		if (V.cash >= adequatePrice) {
			choices.push(new App.Events.Result(`为N项目提供充足资金`, adequate, `相当于 ${cashFormat(adequatePrice)}。`));
		}
		if (V.cash >= barePrice) {
			choices.push(new App.Events.Result(`给N项目最低限度的资源，让它勉强维持`, bare, `相当于 ${cashFormat(barePrice)}。`));
		}
		choices.push(new App.Events.Result(`终止N计划`, cancel));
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
			return `你给涅斯科维茨维持N项目运转所需的最低预算。医生显然满脸厌恶，毫不掩饰他对你的吝啬感到的愤怒和羞辱，冷笑着指出，鉴于他们工作的敏感性，你的抠门和吝啬<span class="red">几乎不可避免地会导致惨痛的后果，比如实验体的死亡、数据的泄露，甚至是整个项目的崩溃</span >。时间会证明他是否正确。`;
		}

		function cancel() {
			V.projectN.status = 0;
			return `你漫不经心地将写字板递回给涅斯科维茨，语气冷淡地告诉他自己原本就不打算在N项目上再花一分钱——现在依旧如此。当那些沮丧的生物学家们开始收拾各自的物品时，涅斯科维茨冷笑着凑近你，低声告诉你，如果你“能把脑袋从屁股里拔出来”，他们愿意重新接手这个项目，但前提是——这次你得有足够的资金来支付他们的劳动。`;
		}
	}
};
