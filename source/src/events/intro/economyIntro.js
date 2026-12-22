App.Intro.economyIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`现在是2037年，过去的21年简直是地狱般的折磨。世界已经开始彻底崩溃。气候变得愈发恶劣，资源被无情地榨干，每年需要养活的人数不断攀升。科技虽然在不断进步，但远远不够，根本无法拯救所有挣扎在死亡边缘的人。<span class="intro question"></span>`,
	]);

	if (V.PC.career === "arcology owner" || V.saveImported === 1) {
		setTimeout(() => Engine.play("Takeover Target"), Engine.minDomActionDelay);
	}

	const options = new App.UI.OptionsGroup();

	const difficultyComment = new Map([
		[1, `还不算真正糟糕。暂时不。`],
		[2, `情况变得有些严峻。`],
		[3, `非常严重。`],
		[4, `这不会很美观。`],
		[5, `这是最后一舞。`],
	]);

	options.addOption(`情况到底有多糟？`, "baseDifficulty")
		.addValue(`非常简单`, 1).addCallback(() => V.economy = 200)
		.addValue(`简单`, 2).addCallback(() => V.economy = 125)
		.addValue(`非常严肃（默认）`, 3).addCallback(() => V.economy = 100)
		.addValue(`困难`, 4).addCallback(() => V.economy = 80)
		.addValue(`非常困难`, 5).addCallback(() => V.economy = 67)
		.addComment(difficultyComment.get(V.baseDifficulty));

	const difficultyComment2 = new Map([
		[0, `目前几乎察觉不到。`],
		[1, `缓慢的衰退。`],
		[2, `它在你眼前明显地恶化。`],
		[4, `它正迅速走向崩溃。`],
	]);

	if (V.difficultySwitch === 0) {
		options.addOption(`它崩坏得有多快？`, "difficultySwitch")
			.addValue(`香草`, 0)
			.addValue(`更难`, 1).addCallback(()=>{ V.econRate = 2; })
			.addComment(`部分经济内容要求将此设置得比原版更难`);
	} else {
		options.addOption(`它崩坏得有多快？`, "econRate")
			.addValue(`恢复原版`, 0).addCallback(() => {
				V.difficultySwitch = 0;
			})
			.addValue(`简单`, 1)
			.addValue(`中等`, 2)
			.addValue(`困难`, 4)
			.addComment(difficultyComment2.get(V.econRate));
	}
	node.append(options.render());

	/* Not functional yet, place V.incomeRate = 1 in storyInit when ready for use
	//<div>
		r.push(`维持你的生态建筑运转所需的一切都变得越来越昂贵`);
		if (V.incomeMod === 0) {
			r.push(`而所有形式的收入`);
			//<span style="font-weight:Bold">remain static.</span> [[Easier|Economy Intro][V.incomeRate = 1]]
		} else if (V.incomeMod === 1) {
			r.push(`而所有形式的收入<span style="font-weight:Bold">上升但无法跟上节奏。</span> [[更容易|经济介绍][${V.incomeRate} = 2]] | [[更困难|经济介绍][V.incomeRate = 0]]`);
		} else {
			r.push(`但幸运的是所有形式的收入<span style="font-weight:Bold">同步上升。</span> [[更困难|经济介绍][${V.incomeRate} = 1]]`);
		}
	//</div>

	//<div>
		[[Play with static economy|Economy Intro][V.difficultySwitch = 0]]
	//</div>
	*/
	// </p>
	// <p>

	App.Events.addResponses(node, [
		new App.Events.Result(`下一个`, next),
		new App.Events.Result(`跳过开场`, skip, `这将使你无法接管一座现有的生态建筑。`),
	]);

	return node;

	function next() {
		Engine.play("Trade Intro");
		return ``;
	}
	function skip() {
		Engine.play("Intro Summary");
		return ``;
	}
};
