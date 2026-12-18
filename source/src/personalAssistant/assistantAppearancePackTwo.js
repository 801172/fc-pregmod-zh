// cSpell:ignore appeara

App.UI.assistantAppearancePackTwo = function() {
	const node = new DocumentFragment();

	App.Events.drawEventArt(node, "assistant");

	const {
		HeA, HisA,
		heA, hisA, himA
	} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

	let r = [];
	r.push(`"太酷了！有新的外观可以玩耍了！" 你的助手开心地说道。"让我们看看里面有什么！这看起来 heavenly（极好的）……" ${HeA} 弯下腰，一对巨大的白色羽毛翅膀从 ${hisA} 的背部展开。${HeA} 做了几次试验性的拍打，然后飞向天空。"我感觉棒极了！也许更小一点的版本会更合你心意？" ${HeA} 逐渐变矮，翅膀也变小，直到 ${heA} 的身高和 ${heightToEitherUnit(120)} 相当。${HeA} 可爱地在空中飞舞。"这很有趣，我就像丘比特。想让我帮你牵线搭桥吗？" ${HeA} 眨了眨眼，${hisA} 的翅膀变成蝙蝠状，${hisA} 的头上还出现了两个可爱的小突起。"或者你只是想和我玩耍？" 这个调皮的身影 flirt（调情）着，然后落地，变成一个惊艳的女性。"你知道 succubus（恶魔）可以变成 ${hisA} 爱人理想的样子。" ${HeA} 把 ${hisA} 的手伸向 ${hisA} 的两侧，然后滑向 ${hisA} 的私处。`);
	if (V.seeDicks !== 0) {
		r.push(`${HeA} 开始摩擦 ${hisA} 的阴蒂，同时它逐渐成长为一个肉质的阴茎。"或者对女士们来说，是一个恶魔。" ${HeA} 返回到 ${hisA} 之前的形态。`);
	}
	r.push(`“这里说还附带‘额外新手女巫’。不错。不过这又是什么？看起来像是个出现……”`);
	App.Events.addParagraph(node, r);

	App.UI.DOM.appendNewElement("p", node, "...");

	App.UI.DOM.appendNewElement("p", node, "...");

	App.UI.DOM.appendNewElement("p", node, "..............................");

	App.UI.DOM.appendNewElement("p", node, `你敲了敲屏幕；是${heA}崩溃了还是怎么的？`);

	App.UI.DOM.appendNewElement("p", node, "...");

	App.UI.DOM.appendNewElement("p", node, `几分钟后，${heA}回过神来，完全没有提及究竟是什么让${himA}被束缚了这么久。`);

	App.UI.DOM.appendNewElement("h3", node, `Personal assistant appearances:`);
	const choices = [];
	choices.push(new App.Events.Result(`Angel`, angel));
	choices.push(new App.Events.Result(`Cherub`, cherub));
	choices.push(new App.Events.Result(`Imp`, imp));
	choices.push(new App.Events.Result(`Succubus`, succubus));
	if (V.seeDicks !== 0) {
		choices.push(new App.Events.Result(`Incubus`, incubus));
	}
	choices.push(new App.Events.Result(`Witch`, witch));
	choices.push(new App.Events.Result(`_`, bugged));
	choices.push(new App.Events.Result(`你现在的样貌就可以了`, current));

	App.Events.addResponses(node, choices);

	return node;

	/**
	 * @returns {string} flavor text for the assistants angel appearance
	 */
	function angel() {
		refreshArt();
		V.assistant.appearance = "angel";
		return `根据您的命令，${heA}安装了天使外观。${HeA}展开${hisA}翅膀，检查${hisA}新的身体，"谢谢您，${properTitle()}，不过我能穿长袍一类的衣服吗？我太不得体了！" ${HeA}羞红了脸。"您随时可以从弧形城市管理菜单中为我定制，"${heA}补充道。`;
	}

	/**
	 * @returns {string} flavor text for the assistants cherub appearance
	 */
	function cherub() {
		refreshArt();
		V.assistant.appearance = "cherub";
		return `根据您的命令，${heA}安装了小天使外观。${HeA}回到${hisA}年轻的身体，并长出${hisA}翅膀。"这太棒了，虽然有点尴尬..."${HeA}说道，遮住${hisA}的羞涩。"您随时可以从弧形城市管理菜单中为我定制，"${heA}补充道。`;
	}

	/**
	 * @returns {string} flavor text for the assistants imp appearance
	 */
	function imp() {
		refreshArt();
		V.assistant.appearance = "imp";
		return `根据您的命令，${heA}安装了恶魔外观。${HeA}回到${hisA}年轻的身体，并长出${hisA}翅膀。"这太棒了！那我们来玩玩吧？也许去折磨一些奴隶？"${HeA}说道，拿出了一把叉子。"您随时可以从弧形城市管理菜单中为我定制，"${heA}补充道。`;
	}

	/**
	 * @returns {string} flavor text for the assistants succubus appearance
	 */
	function succubus() {
		refreshArt();
		V.assistant.appearance = "succubus";
		return `根据你的命令，${heA} 安装了恶魔女妖的外观。${HeA} 立即让你目瞪口呆。"谢谢您，${properTitle()}。那我现在该如何向您表达我的感激呢……" ${HisA} 的虚拟形象停顿了一下，同时张开 ${hisA} 的双腿，向你展示了 ${hisA} 非常诱人的阴部。"您总是可以从建筑管理菜单中自定义我，" ${heA} 补充道，语气中带着一丝不满。`;
	}

	/**
	 * @returns {string} flavor text for the assistants incubus appearance
	 */
	function incubus() {
		refreshArt();
		V.assistant.appearance = "incubus";
		return `遵从您的命令，${heA}安装了魅魔的外观。${HeA}变得相当男性化，拥有一根几乎和${hisA}大腿一样长的柔软阴茎。"谢谢您，${properTitle()}。这将会很有趣。您想尝尝吗？" ${HeA}逐渐变得坚硬，顶端形成了一滴前列腺液。"您随时可以从弧形都市管理菜单中对我进行自定义，"${heA}补充道，语气中带着一丝不满。`;
	}

	/**
	 * @returns {string} flavor text for the assistants witch appearance
	 */
	function witch() {
		refreshArt();
		V.assistant.appearance = "witch";
		return `在你的命令下，${heA}安装了见习女巫外观。${HeA}用紧贴身体的袍子裹住${hisA}丰满的胴体，并戴上一顶宽檐帽。“你随时可以从生态城管理菜单中自定义我，”${heA}补充道，同时抽出一本淫秽咒语书。`;
	}

	/**
	 * @returns {string} flavor text for the assistants `bugged` appearance
	 */
	function bugged() {
		refreshArt();
		V.assistant.appearance = "ERROR_1606_APPEARANCE_FILE_CORRUPT";
		return `在你的命令下，${heA}安装了带有缺陷的外观。${HisA}的身体扭曲变形，成了一具血肉与骨骼的可憎之物。老实说，看着它让人感到不安。这东西将身体变成熟悉的女性形态，但仍然有些不对劲。尤其是${hisA}眼睛；它们看起来毫无灵魂。"你随时可以从拱顶城市管理菜单中自定义我，"${heA}补充道，用拙劣的模仿腔调学着你的声音。`;
	}

	/**
	 * @returns {string} flavor text for the assistant keeping their current appearance
	 */
	function current() {
		return `遵从您的命令，${heA}保持${V.assistant.appearance}的外观作为${hisA}的虚拟形象。"是的，${properTitle()}，"${heA}确认道，并补充道"如果您改变主意，您随时可以从弧形都市管理菜单中对我进行自定义。"`;
	}

	/**
	 * Refreshes the assistants art
	 */
	function refreshArt() {
		App.Events.refreshEventArt("assistant");
	}
};
