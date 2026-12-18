App.Intro.economyIntro = function() {
	const node = new DocumentFragment();

	App.Events.addParagraph(node, [
		`现在是2037年，过去的21年并不友善。世界正开始分崩离析。气候不断恶化，资源日渐枯竭，每年需要养活的人越来越多。科技在进步，但还不足以拯救所有人。<span class="intro question"></span>`,
	]);

	if (V.PC.career === "arcology owner" || V.saveImported === 1) {
		setTimeout(() => Engine.play("Takeover Target"), Engine.minDomActionDelay);
	}

	const options = new App.UI.OptionsGroup();

	const difficultyComment = new Map([
		[1, `还不算真正糟糕。暂时不。`],
		[2, `情况变得有些严峻。`],
		[3, `Very serious.`],
		[4, `It won't be pretty.`],
		[5, `这是最后一舞。`],
	]);

	options.addOption(`情况到底有多糟？`, "baseDifficulty")
		.addValue(`Very Easy`, 1).addCallback(() => V.economy = 200)
		.addValue(`Easy`, 2).addCallback(() => V.economy = 125)
		.addValue(`Very serious (default)`, 3).addCallback(() => V.economy = 100)
		.addValue(`Hard`, 4).addCallback(() => V.economy = 80)
		.addValue(`Very Hard`, 5).addCallback(() => V.economy = 67)
		.addComment(difficultyComment.get(V.baseDifficulty));

	const difficultyComment2 = new Map([
		[0, `目前几乎察觉不到。`],
		[1, `A slow decline.`],
		[2, `它在你眼前明显地恶化。`],
		[4, `它正迅速走向崩溃。`],
	]);

	if (V.difficultySwitch === 0) {
		options.addOption(`它崩坏得有多快？`, "difficultySwitch")
			.addValue(`Vanilla`, 0)
			.addValue(`Harder`, 1).addCallback(()=>{ V.econRate = 2; })
			.addComment(`部分经济内容要求将此设置得比原版更难`);
	} else {
		options.addOption(`它崩坏得有多快？`, "econRate")
			.addValue(`Return to vanilla`, 0).addCallback(() => {
				V.difficultySwitch = 0;
			})
			.addValue(`Easy`, 1)
			.addValue(`Medium`, 2)
			.addValue(`Hard`, 4)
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
			r.push(`while all forms of income <span style="font-weight:Bold">rise but cannot keep pace.</span> [[Easier|Economy Intro][${V.incomeRate} = 2]] | [[Harder|Economy Intro][V.incomeRate = 0]]`);
		} else {
			r.push(`but luckily all forms of income <span style="font-weight:Bold">rise in lockstep.</span> [[Harder|Economy Intro][${V.incomeRate} = 1]]`);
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
		new App.Events.Result(`Skip Intro`, skip, `这将使你无法接管一座现有的生态建筑。`),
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
