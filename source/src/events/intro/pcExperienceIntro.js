App.Intro.PCExperienceIntro = function() {
	const node = new DocumentFragment();

	V.showSecExp = V.showSecExp || 0;

	if (V.PC.career === "arcology owner") {
		setTimeout(() => Engine.play("PC Rumor Intro"), Engine.minDomActionDelay);
	}
	if (!V.disableForcedCareers) {
		V.disableForcedCareers = V.PC.actualAge >= 22 ? 1 : 0;
	}
	App.Events.addParagraph(node, [
		`你在自由城市中不过是个无名小卒，但很明显你已经取得了某些成就。那些懦弱无能、毫无作为的人，根本不可能奢望拥有那座生态建筑。你拥有接管一座生态建筑并成为其主人所需的所有技能，但你也可以利用过去所积累的经验与技巧，来进一步巩固自己的地位。`,
		App.UI.DOM.makeElement("span", `是什么职业把你带到了自由城市？`, ["intro", "question"])
	]);

	makeOption(
		"Idle wealth", "wealth",
		App.Events.makeNode([`初始拥有<span class="cash inc">额外金钱。</span>${(V.showSecExp === 1) ? ` However, you will find it <span class="red">harder to maintain authority,</span> but <span class="cash inc">宣传中心的升级费用将降低。</span>` : ``} 你的初始奴隶将在两项可用的<span class="cyan">性技能</span>中各获得一级免费等级。`])
	);

	makeOption(
		"Venture capitalism", "capitalist",
		App.Events.makeNode([`你在商业追求上会更<span class="positive">有成效。</span>${(V.showSecExp === 1) ? ` In addition, <span class="cash inc">宣传中心的升级费用将降低。</span>` : ``} 你的初始奴隶将获得一级可用的<span class="cyan">卖淫技能</span>免费等级。`])
	);

	makeOption(
		"Private military work", "mercenary",
		App.Events.makeNode([
			`你保留着雇佣兵人脉 ${(V.showSecExp === 1) ? `而你的安保技能将使其 <span class="positive">更容易保证生态建筑的安全。</span> Also, <span class="cash inc">安保总部的升级会更便宜。</span>` : `and security skills.`}`,
			`你的初始奴隶将拥有<span class="positive">免费信任可用。</span>`
		])
	);

	makeOption(
		"Slaving", "slaver",
		App.Events.makeNode([
			`你的奴隶调教经验会派上用场。 ${(V.showSecExp === 1) ? `你会发现权威将会是 <span class="positive">easier to maintain</span> and <span class="cash inc">安保总部的升级会更便宜。</span>` : ""}`, `你的初始奴隶将有免费<span class="hotpink">奉献</span>可用。`
		])
	);

	makeOption(
		"Engineering", "engineer",
		App.Events.makeNode([`<span class="cash inc">升级生态建筑群会更便宜。</span>此外，生态建筑群开始时会已安装<span class="cash inc">基础经济升级</span>。`])
	);

	makeOption(
		"Surgery", "medicine",
		App.Events.makeNode([`手术将<span class="cash inc">更便宜</span>且<span class="positive">更健康</span>，并且<span class="cash inc">药物升级会更便宜。</span>你初始的奴隶将获得免费植入物。`])
	);

	makeOption(
		"Minor celebrity", "celebrity",
		App.Events.makeNode([
			`以 <span class="positive">额外声望开始。</span>${(V.showSecExp === 1) ? ` In addition, <span class="cash inc">宣传中心的升级费用将降低。</span>` : ``}`,
			`你的初始奴隶将免费获得一级 <span class="cyan">娱乐技能</span>。`
		])
	);

	makeOption(
		"Sex industry", "escort",
		App.Events.makeNode([
			`作为一名前妓女，你会发现要 <span class="red"> 很难维持声誉${(V.showSecExp === 1) ? `, in addition to authority` : ``}.</span>`,
			`你的初始奴隶将在两项可用的<span class="cyan">性技能</span>中各获得一级免费等级，并获得一级<span class="cyan">娱乐和卖淫。</span>`])
	);

	makeOption(
		"Servant", "servant",
		App.Events.makeNode([
			`作为前仆人，你会发现 <span class="red"> 难以维持声望${(V.showSecExp === 1) ? `, in addition to authority` : ``}.</span>`, `你知道如何<span class="cash inc">降低维护费用</span>，但<span class="red">除此之外所知不多。</span>你的初始奴隶将拥有免费的<span class="mediumaquamarine">信任</span>和<span class="hotpink">奉献。</span>`
		])
	);

	makeOption(
		"Gang affiliation", "gang",
		App.Events.makeNode([
			`作为曾经的帮派成员，你懂得如何为奴隶讨价还价。${(V.showSecExp === 1) ? `In addition, asserting your authority <span class="positive">will be easier</span> and <span class="cash inc">安保总部的升级会更便宜。</span>` : ``}`, `然而，你将<span class="red">发现维持声望相当困难</span>。你的初始奴隶将<span class="positive">更健壮</span>，并免费获得一级<span class="cyan">战斗技能。</span>`
		])
	);

	makeOption(
		"Incursion Specialist", "BlackHat",
		App.Events.makeNode([
			`作为一名前黑客，你懂得如何侵入计算机系统和其他设备。<span class="positive">某些升级会更便宜</span>，你也许能找到解决问题的替代方法。${(V.showSecExp === 1) ?`However, you will <span class="red">find authority quite hard</span> to maintain.` : ""}`,
			`你的初始奴隶将免费获得一级<span class="cyan">智力。</span>`
		])
	);

	function makeOption(linkTitle, career, desc) {
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.passageLink(
			linkTitle,
			"PC Rumor Intro",
			() => V.PC.career = App.UI.Player.assignCareerByAge(career)
		));

		App.UI.DOM.appendNewElement("div", node, desc, ["indent", "note"]);
	}

	const options = new App.UI.OptionsGroup();

	options.addOption(`Security Expansion Mod effects`, "showSecExp")
		.addValueList([
			["Hide", 0],
			["Show", 1],
		]);

	const option = options.addOption(`Forced career choices`, "disableForcedCareers")
		.addValue("Disable", 0);
	let r = [];
	if (V.PC.actualAge < 14) {
		r.push(`由于你年纪尚小，你将获得所选职业路线的儿童版本。`);
	} else if (V.PC.actualAge < 22) {
		r.push(`由于你的年龄，你将获得所选职业路线的无经验版本。`);
	}
	r.push(`假以时日并付出努力，你将能够在成人职业生涯中取得所有重要的成就。`);
	option.addComment(r.join(" "));
	if (V.PC.actualAge < 22) {
		option.addValue("Enable", 1)
			.addComment("使用基于年龄的职业。");
	}
	node.append(options.render());

	return node;
};
