App.Encyclopedia.addArticle("Slave Modification", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("如果奴隶主不能定制奴隶的身体，那还算什么奴隶主？");
	r.push("自由城市为生态建筑所有者提供了多种实现这一目标的方法。");
	r.push("在下方选择更具体的条目：");
	r.toNode("div");
	return t;
}, "slaveModification");

App.Encyclopedia.addArticle("Corrective Diet", function() {
	return App.UI.DOM.makeElement("div", "通过升级后的厨房监控奴隶的热量摄入，可以定制饮食，让他们在不知不觉中缓慢增重或减重。");
}, "slaveModification");

App.Encyclopedia.addArticle("Nipple Conversion — Penetratable", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("通过将非常大的乳头倒置并植入适当大小的乳房中，可以使用先进的手术室创建一个适合穿透的腔体。");
	r.push("早期尝试发现，用乳房进行性交的新鲜感无法抵消将阴茎插入固体物体时的不适感，因此该手术仅适用于每个乳房至少有500cc组织的奴隶。");
	r.push("尽管进行了改造，产奶并未受到阻碍，但没有乳头可供抓握，非机械挤奶变得非常困难，而且不太可能能够充分地哺育孩子。");
	r.push("兴奋也以不同的方式表达，因为乳头无法再变硬；取而代之的是，充血导致新打造的通道变紧，增加了使用这个非常规孔洞的愉悦感。");
	r.push("虽然松弛不成问题，而且那个孔洞完全能够扩张以容纳侵入的柱体，但深度可能成为问题；即使是最普通的奴隶主，也会发现自己远比期望更早地触底。");
	r.push("幸运的是，这种缺点被行为的新颖性和将乳头本身更深地推入奴隶胸部的能力所抵消，从而更好地适应你的阴茎。");
	r.push("在这种情况下，越大确实越好。");
	r.toNode("div");
	return t;
}, "slaveModification");

App.Encyclopedia.addArticle("Ejaculation Boosting Prostate Implant", function() {
	const t = new DocumentFragment();
	const r = new SpacedTextAccumulator(t);
	r.push("一种额外的前列腺植入物，旨在过度刺激前列腺，并将产生的液体储存在专用储存器中，以便在射精时释放。");
	r.push("判断你正在虐待的、被精液浸透的奴隶是否植入了这种装置的一个简单方法，是当她接近高潮时，下腹部会出现明显的肿胀。");
	r.push("由于前列腺液释放的量太大，每单位体积的精子数量大大减少，这对那些想卖精液的人来说是毁灭性的打击。");
	r.push("记得让您的奴隶保持充足水分！");
	r.toNode("div");
	return t;
}, "slaveModification");

App.Encyclopedia.addCategory("slaveModification", function(currentArticle) {
	const links = [];
	if (currentArticle !== "Slave Modification") {
		links.push(App.Encyclopedia.link("Slave Modification"));
	}
	links.push(App.Encyclopedia.link("Corrective Diet"));
	links.push(App.Encyclopedia.link("Nipple Conversion — Penetratable"));
	links.push(App.Encyclopedia.link("Ejaculation Boosting Prostate Implant"));
	return App.UI.DOM.generateLinksStrip(links);
});
