/** @param {FC.SlaveState} sacrifice */
App.UI.SlaveInteract.aztecSlaveSacrificeLife = function(sacrifice) {
	const frag = new DocumentFragment();
	const {He, His, his, him} = getPronouns(sacrifice);
	const activeSlaveRepSacrifice = repGainSacrifice(sacrifice, V.arcologies[0]);
	const havePlatform = V.eventResults.artifactsBought?.includes("aztec");

	let r = [];
	r.push(`两名当地维齐洛波奇特利的信徒拖拽着 ${contextualIntro(V.PC, sacrifice, false)}`);
	if (havePlatform) {
		r.push(`走上通往献祭台的台阶。`);
	} else {
		r.push(`进入指定用于献祭的大房间。`);
	}
	r.push(`${He}已为此被下了药，几乎无法靠${his}自己移动。${sacrifice.slaveName}被放置在`);
	if (havePlatform) {
		r.push(`那古老的石台，`);
	} else {
		r.push(`一个合适的临时祭坛，`);
	}
	r.push(`仰躺在${his}背上。`);
	App.Events.addParagraph(frag, r);

	r = [];
	r.push(`你在${sacrifice.slaveName}上方举起仪式匕首，`);
	if (sacrifice.fetish === Fetish.MINDBROKEN) {
		r.push(`毫无反应。`);
	} else if (canSee(sacrifice)) {
		r.push(`其眼神恳求你不要这样做。`);
	} else {
		r.push(`焦急地皱着眉等待着。`);
	}
	r.push(`你将匕首刺入${his}胸腔，并在${his}胸部划出一道垂直的切口。你伸入${his}体内，抓住${his}跳动的心脏，将其撕出${him}，然后展示给人群。`);
	if (havePlatform) {
		r.push(`${His}的身体被从献祭台上扔下，沿着台阶滚向观众，在你和你的人民之间留下了一道血迹。`);
	}
	App.Events.addParagraph(frag, r);

	r = [];
	if (activeSlaveRepSacrifice <= 0) {
		r.push(`Nobody cares.`);
	} else if (activeSlaveRepSacrifice < 10) {
		r.push(`为数不多的观众相当满意。`);
	} else if (activeSlaveRepSacrifice < 100) {
		r.push(`这一小群人欣赏你对阿兹特克文化的热爱。`);
	} else {
		r.push(`人群为这血腥场面欢呼。`);
	}
	if (slaveCount() > 0) {
		r.push(`另一方面，你剩下的${asPlural("slave is", "slaves are")}适当地<span class="trust dec">吓坏了.</span>`);
		for (const slave of getSlaves().filter((s) => !isVegetable(s)).values()) {
			slave.trust -= 5 + random(5);
		}
	}

	repX(activeSlaveRepSacrifice, "futureSocieties");
	if (FutureSocieties.isActive('FSAztecRevivalist') && V.arcologies[0].FSAztecRevivalist < 100) {
		V.arcologies[0].FSAztecRevivalist++;
	}
	V.slavesSacrificedThisWeek = (V.slavesSacrificedThisWeek || 0) + 1;
	App.Events.addParagraph(frag, r);

	if (isShelterSlave(sacrifice)) {
		App.Events.addParagraph(frag, [`当奴隶收容所发现你牺牲了他们交给你妥善照看的奴隶时，他们理所当然地<span class="red">惊恐不已。</span>`]);
		V.shelterAbuse += 2;
	}
	removeSlave(sacrifice, {dead: true});

	return frag;
};
