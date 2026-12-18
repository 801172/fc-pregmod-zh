/** @param {FC.SlaveState} slave */
App.Interact.Sale.separationReactions = function(slave) {
	const {sister, daughter, father, mother} = getPronouns(slave);
	const resultNode = document.createDocumentFragment();
	for (const s of getSlaves().values()) {
		const {his2} = getPronouns(s).appendSuffix("2");
		if (slave.mother === s.ID) {
			App.Events.addNode(resultNode, [`${s.slaveName}是<span class="devotion dec">grieved</span>，因为你正在出售${his2} ${daughter}。`], "div");
			s.devotion -= 20;
		}
		if (slave.father === s.ID) {
			App.Events.addNode(resultNode, [`${s.slaveName} 对你出售 ${his2} ${daughter} 感到 <span class="devotion dec">disappointed</span>。`], "div");
			s.devotion -= 10;
		}
		if (slave.ID === s.father) {
			App.Events.addNode(resultNode, [`${s.slaveName} 是 <span class="devotion dec">悲伤</span> 的，因为你正在出售 ${his2} ${father}。`], "div");
			s.devotion -= 10;
		}
		if (slave.ID === s.mother) {
			App.Events.addNode(resultNode, [`${s.slaveName} 是 <span class="devotion dec">悲痛</span> 的，因为你正在出售 ${his2} ${mother}。`], "div");
			s.devotion -= 20;
		}
		switch (areSisters(slave, s)) {
			case 1:
				App.Events.addNode(resultNode, [`${s.slaveName}因为你要卖掉${his2}的双胞胎而<span class="devotion dec">悲痛欲绝</span>。`], "div");
				s.devotion -= 30;
				break;
			case 2:
				App.Events.addNode(resultNode, [`${s.slaveName} 是 <span class="devotion dec">悲痛</span> 的，因为你正在出售 ${his2} ${sister}。`], "div");
				s.devotion -= 20;
				break;
			case 3:
				App.Events.addNode(resultNode, [`${s.slaveName} 是 <span class="devotion dec">disheartened</span> 的，因为你正在出售 ${his2} 一半的 ${sister}。`], "div");
				s.devotion -= 10;
				break;
		}
	}
	if (slave.relationship > 0) {
		const rel = getSlave(slave.relationshipTarget);
		if (rel && rel.fetish !== Fetish.MINDBROKEN) {
			const {his2} = getPronouns(rel).appendSuffix("2");
			App.Events.addParagraph(resultNode, [`${rel.slaveName}是<span class="devotion dec">悲痛</span>的，因为你正在出售${his2}在束缚生活中最好的安慰和伴侣。`]);
			rel.devotion -= rel.relationship*10;
		}
	} else if (slave.relationship === -3) {
		App.Events.addParagraph(resultNode, [`卖掉你的一个奴隶妻子是<span class="reputation dec">社会所不能接受的。</span>此外，你其他忠心的奴隶<span class="trust dec">担心</span>你可能不尊重她们的地位。`]);
		repX(-200, "slaveTransfer");
		for (const s of getSlaves().values()) {
			if (s.devotion > 50) {
				s.trust -= 5;
			}
		}
	}
	if (slave.rivalry !== 0) {
		const riv = getSlave(slave.rivalryTarget);
		if (riv && riv.fetish !== Fetish.MINDBROKEN) {
			const {he2, his2} = getPronouns(riv).appendSuffix("2");
			App.Events.addParagraph(resultNode, [`${riv.slaveName} 是 <span class="devotion inc">pleased</span> 的，因为 ${he2} 不必再见到 ${his2} 的对手了。`]);
			riv.devotion += riv.rivalry*3;
		}
	}
	if (isShelterSlave(slave)) {
		V.shelterAbuse += 1;
	}
	return resultNode;
};
