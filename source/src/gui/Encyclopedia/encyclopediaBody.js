App.Encyclopedia.addArticle("Body", function() {
	const fragment = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", fragment, "预留给背景文本的后续空间", ["note"]);
	App.UI.DOM.appendNewElement("div", fragment, "在下方选择更具体的条目：");
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Waist", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("waist"));
	r.push(`有助于美貌。腰部可以通过长期穿束腰永久改变，或在手术中快速改变。（wiki：需要更多技术细节）`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Anuses", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("anuses"));
	r.push(`是珍贵的商品。就像`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("vaginas"),
		`,`
	));
	r.push(`它们分为四种紧致程度：处女级以及三级逐渐增加的松弛度。更紧的肛门能提高性任务中的表现，但大多数学习`);
	r.push(App.Encyclopedia.link("肛门技能", "肛门技能"));
	r.push(`会导致肛门极度松弛。将处女强行分配到性工作，会一次性大幅提升其性表现，但也会激怒她，甚至可能导致她的肛门松紧度直接跳过一个等级，变得异常松弛。拥有处女肛门的奴隶在买卖时，会带来中等程度的成本乘数，使交易更加昂贵。肛门的松弛可以通过各种事件、高强度的性工作或使用插件配件加速实现；而收紧肛门则只能通过从高强度性工作中休息、接受个人的羞辱与驯服式关注，或进行自动手术来实现，尽管这种手术可能会导致其身体机能暂时下降，甚至伴随剧烈的疼痛与失禁。`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("肛门技能", "肛门技能"),
		`.`
	));
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Areolae", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("areolae"));
	r.push(`可以通过手术改变大小或形状。（wiki：需要更多技术细节）`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Breasts", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("breasts"));
	r.push(`有助于美感。它们可以通过……增大`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("XX激素", "荷尔蒙（XX）"),
		`, intense`
	));
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("lactation"), `,`));
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("体重增加", "Weight"),
		`, 或手术（哪`
	));
	r.push(App.Encyclopedia.link("胸部癖好者", "胸部癖好者"));
	r.push(`会为此感激）。`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Butts", function() {
	return App.UI.DOM.combineNodes(
		`Slaves' `,
		App.UI.DOM.makeElement("span", "臀部", ["strong"]),
		` 有助于美貌。它们可以通过以下方式增大 `,
		App.Encyclopedia.link("XX激素", "荷尔蒙（XX）"),
		`, `,
		App.Encyclopedia.link("体重增加", "Weight"),
		`, 或手术（哪 `,
		App.Encyclopedia.link("buttsluts", "Buttsluts"),
		` 会对此心存感激）。`
	);
}, "body");

App.Encyclopedia.addArticle("Clits", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("clits"));
	r.push(`有助于美感。（wiki：需要更多技术细节）`);
	// TODO: how are clits tied to dicks, vaginas, and hormones?
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Dicks", function() {
	const fragment = new DocumentFragment();
	let r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("dicks"));
	r.push(`不如……那么直接`);

	r.push(App.Encyclopedia.link("anuses"));
	r.push(`or `);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("vaginas"), `.`
	));
	r.push(`游戏开始时，较大的阴茎会降低奴隶的价值，但未来某些社会选择可能会减少甚至逆转这一影响。只要奴隶保持`);
	r.push(App.Encyclopedia.link("testicles"));
	r.push(`且不在 `);
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("女性荷尔蒙治疗", "荷尔蒙（XX）"), `.`));
	App.Events.addParagraph(fragment, r);
	fragment.append(App.Encyclopedia.link("Clits?", "Clits"));
	// TODO: how do dicks and clits relate, future coder?
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Ethnicity", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("ethnicity"));
	r.push(`影响随机奴隶生成；游戏会根据宽泛的表型来生成身体特征。例如，黑发在随机生成的亚洲奴隶中几乎普遍存在。它在游戏开始时唯一的其他影响是白人奴隶享有小幅的美貌加成，以模拟西方审美标准近乎普遍的覆盖面。以种族为基础的未来社会可以对美貌施加族群加成或惩罚，从而改变这一格局。`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Faces", function() {
	const fragment = new DocumentFragment();
	let r = [];
	for (const [key, shape] of App.Medicine.Modification.faceShape) {
		if (!shape.hasOwnProperty("requirements") || shape.requirements) {
			r.push(App.UI.DOM.makeElement("span", capFirstChar(key), ["note"]));
			r.push(shape.desc);
			App.Events.addNode(fragment, r, "div");
			r = [];
		}
	}
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("faces"));
	r.push(`对美貌有很大贡献。它们有六种形状和七个吸引力等级，可通过手术改变；或者，如果奴隶缺乏吸引力或偏男性化，则可通过密集的 `);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("XX激素", "荷尔蒙（XX）"),
		`.`
	));
	r.push(`与大多数其他属性不同，奴隶的容貌通过手术最多只能提升两级。自动手术升级可以解除这一限制。`);
	App.Events.addParagraph(fragment, r);
	r = [];
	r.push(App.UI.DOM.makeElement("h2", `脸型与美貌`));
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Height", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("height"));
	r.push(`有助于美貌并提升战斗效能。其计量单位为`); // TODO: link to CE?
	if (V.showInches === 2) {
		r.push(`inches,`);
	} else {
		r.push(`centimeters,`);
	}
	r.push(`不过游戏以区间来处理这一属性；超过 ${heightToEitherUnit(190)} 后，所有非常高大的奴隶都会被几乎同等对待。身高会受到手术影响，较年轻的奴隶也可能因激素而出现轻微的身高变化。与大多数其他属性不同，手术最多只能将奴隶的身高改变一个档位，哪怕是最精密的整形手术也只能让他们的身体微微拉长，或在骨骼中注入一些额外的生长刺激，但这种改变几乎无法察觉，只能在最亲密的接触下，才可能察觉到那一点点变化。`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Hips", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("hips"));
	r.push(`有助于美感。（wiki：需要更多技术细节）`);
	// TODO: how are clits tied to dicks, vaginas, and hormones?
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Lactation", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`奴隶可以开始`);
	r.push(App.Encyclopedia.topic("lactate"));
	r.push(`有两种方式：自然地由于怀孕或持续刺激，或者通过手术植入一种缓慢释放的催乳药物胶囊来人工实现。药物诱导的泌乳量更多，但可能会造成伤害 `);
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("health"), `. Larger `));
	r.push(App.Encyclopedia.link("breasts"));
	r.push(`将产生更多的乳汁，但不是线性增长：更大的乳房会带来递减的回报。开心和`);
	r.push(App.Encyclopedia.link("healthy", "Health"));
	r.push(`奶牛也更高产，而拥有`);
	r.push(App.Encyclopedia.link("ovaries"));
	r.push(`享受乳汁产量的加成。如果自然泌乳没有持续维持，乳汁会随时间逐渐干涸。`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Lips", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("lips"));
	r.push(`有助于美感。尺寸非常大时，它们会改变对话，不过这没有机制上的影响。它们可以通过定向生长激素或手术增大，但此类手术可能会降低`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("口头技能", "口头技能"),
		`.`
	));
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Musculature", function() {
	const fragment = new DocumentFragment();
	let r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("musculature"));
	r.push(`发生在七个等级中，影响战斗效率、美貌以及胸部的效果。在战斗中，倒数第二级效果最佳。游戏开始时，肌肉对美貌是一个小的不利因素，但可以通过 `);
	r.push(App.Encyclopedia.link("未来社会", "Future Societies"));
	r.push(`选择。极其大的乳房可能会开始妨碍奴隶，但第一级将允许他们携带他们的负担。`);
	App.Events.addParagraph(fragment, r);
	r = [];

	r.push(`出自奴隶档案；`);
	const table = App.UI.DOM.makeElement("table", null, ["invisible"]);
	r.push(table);
	App.UI.DOM.makeRow(table, `96`, `100`, `极其健壮`);
	App.UI.DOM.makeRow(table, `31`, `95`, `muscular`);
	App.UI.DOM.makeRow(table, `6`, `30`, `toned`);
	App.UI.DOM.makeRow(table, `-5`, `5`, `none`);
	App.UI.DOM.makeRow(table, `-30`, `-6`, `weak`);
	App.UI.DOM.makeRow(table, `-95`, `-31`, `非常虚弱`);
	App.UI.DOM.makeRow(table, `-100`, `-96`, `frail`);

	App.Events.addParagraph(fragment, r);
	r = [];
	r.push(`A standard`);
	r.push(App.Encyclopedia.link("bodyguard"));
	r.push(`虚弱或肌肉极其发达会产生负面影响，而肌肉发达则有正面影响。身高处于“高”或“很高”上限（>= 185）的奴隶能够承受肌肉极其发达。`);
	App.Events.addParagraph(fragment, r);
	App.UI.DOM.appendNewElement("p", fragment, App.UI.DOM.combineNodes(
		App.Encyclopedia.link("DJ"),
		`"s在刚刚逊于肌肉发达、处于紧致状态时更有效。`
	));

	App.UI.DOM.appendNewElement("p", fragment, App.UI.DOM.combineNodes(
		App.Encyclopedia.link("Nurse"),
		`在被练得紧实或更大时会更加有效。`
	));
	App.UI.DOM.appendNewElement("p", fragment, `数值 >= 95 时，睾丸极度肥大（>70）的奴隶可以费力地四处活动。`);

	return fragment;
}, "body");

App.Encyclopedia.addArticle("Nipples", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("nipples"));
	r.push(`会产生不同的效果，取决于它们的形状。小乳头会对美貌产生负面影响，肿胀和内陷的乳头会提升美貌，巨大的乳头会更强烈地提升美貌，而其他形状的乳头则没有影响。内陷和部分内陷的乳头可以通过乳头穿刺或挤奶永久地突出：这会让人感到不适，并会减少`);
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"));
	r.push(`除非奴隶是`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("masochist", "Masochists"),
		`. 小小的乳头可以用 `,
		App.Encyclopedia.link("XX激素", "荷尔蒙（XX）"),
		`，巨大的乳头可以通过以下方式缩小：`,
		App.Encyclopedia.link("XY激素", "激素 (XY)"),
		`, 乳腺生长激素会促进乳房发育，并可能导致乳头内陷，而乳房植入手术可能会对乳头造成一定程度的损伤，使其略微缩小。`
	));

	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Ovaries", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("ovaries"));
	r.push(`是怀孕所必需的，并提供少量天然 XX 激素。在启用极端内容后可进行卵巢切除术，这会使奴隶不育并停止卵巢的激素作用，产生一个没有天然激素的奴隶。不育奴隶在某些未来社会选择下确实会受到惩罚，但不需要昂贵的避孕药来避免怀孕。卵巢会为 `);
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("lactation"), `.`));
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Pregnancy", function() {
	const fragment = new DocumentFragment();
	let r = [];
	r.push(`奴隶需要两者`);
	r.push(App.Encyclopedia.link("vaginas"));
	r.push(`and`);
	r.push(App.Encyclopedia.link("ovaries"));
	r.push(`怀孕。然而，据传性别激进主义社会已经开发出一种方法，`);
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("男性受孕", "性别激进主义研究"), "."));
	r.push(`生育力强的奴隶可以被玩家角色或具有……的奴隶使受孕`);
	r.push(App.Encyclopedia.link("testicles"));
	r.push(`从生育奴隶的个人菜单中。否则，那些没有佩戴贞洁带或服用避孕药、且未通过手术结扎输卵管的有阴道和卵巢的奴隶，如果从事性工作或被允许与有睾丸的奴隶发生性关系，很可能会怀孕。怀孕会带来一些轻微的身体影响，并会引发`);
	r.push(App.Encyclopedia.link("lactation"));
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("皮肤差异", function() {
	const fragment = new DocumentFragment();
	let r = [];
	r.push(`奴隶可以拥有各种`);
	r.push(App.Encyclopedia.topic("皮肤差异，"));
	r.push(`包括雀斑、密集雀斑、美人痣和胎记。美人痣和胎记可以在沙龙中去除。`);
	App.Events.addParagraph(fragment, r);

	r = [];
	r.push(App.UI.DOM.makeElement("span", "雀斑", ["italics"]));
	r.push(`两种密度的都将略微提升奴隶的`);
	App.Encyclopedia.link("吸引力评分", "奴隶分数（吸引力）");
	r.push(`如果她肤色苍白或白皙，而如果她有一头红发，还能再稍微改善一些。`);
	App.Events.addParagraph(fragment, r);

	r = [];
	r.push(App.UI.DOM.makeElement("span", "美人痣，", ["italics"]));
	r.push(`也就是所谓的面部痣，会提升奴隶的`);
	App.Encyclopedia.link("吸引力评分", "奴隶分数（吸引力）");
	r.push(`如果她拥有迷人的`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("face", "Faces"),
		`, 如果她的面容属于平均水平或更差，会降低美貌值，如果她的面容非常漂亮，则不会产生影响。`
	));
	App.Events.addParagraph(fragment, r);

	r = [];
	r.push(App.UI.DOM.makeElement("span", "胎记", ["italics"]));
	r.push(`如果奴隶有声望，将提高其吸引力评分；如果没有，则降低。`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Teeth", function() {
	const fragment = new DocumentFragment();
	App.Events.addParagraph(fragment, [`Slaves'`, App.Encyclopedia.topic("teeth"), `会产生各种影响，并可以通过多种方式进行定制。`]);
	for (const [key, teeth] of App.Medicine.Modification.teeth) {
		if (teeth.desc) {
			App.Events.addNode(fragment, [App.UI.DOM.makeElement("span", capFirstChar(key), ["note"]), teeth.desc], "div");
		}
	}
	return fragment;
}, "body");

App.Encyclopedia.addArticle("睾丸", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("testicles"));
	r.push(`对勃起是必要的，并且会分泌少量天然的XY激素。游戏开始时，较大的睾丸会显著降低奴隶的价值，不过某些未来社会选择可以进一步削弱这种影响，甚至逆转它。当启用极端内容后，玩家可以选择进行去势手术，这将彻底切断睾丸的激素分泌功能，使奴隶完全失去天然激素的产生能力。此外，这种手术还会对奴隶的心理状态造成极大的创伤和深远的影响，使其陷入极度的羞辱与支配关系之中。`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("Vaginas", function() {
	const fragment = new DocumentFragment();
	const r = [];
	r.push(`Slaves'`);
	r.push(App.Encyclopedia.topic("vaginas"));
	r.push(`是珍贵的商品。就像 `);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("anuses"),
		`，它们有四种紧致程度：处女和三个逐渐增加的松散程度。更紧致的阴道能提高性任务的表现，但大多数学习方法 `
	));

	r.push(App.Encyclopedia.link("肛门技能", "肛门技能"));
	r.push(`帮助放松肛门。将处女分配到性工作，会带来一次性的表现加成，但可能会激起她的愤怒；或者，可以使用贞操带，以在性工作期间维持她的处女之身。处女的阴道在购买或出售奴隶时，会大幅增加成本乘数。阴道可以因某些事件、高强度的性工作或插件配件而变得松弛；而通过休息、个人的照料或自动手术，可以使其变紧，尽管这种手术可能会降低某些方面的能力。`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("阴道技巧", "阴道技能"),
		`.`
	));
	App.Events.addParagraph(fragment, r);

	fragment.append(App.Encyclopedia.link("Clit?", "Clits"));

	return fragment;
}, "body");

App.Encyclopedia.addArticle("Weight", function() {
	const fragment = new DocumentFragment();
	let r = [];
	r.push(`A slaves'`);
	r.push(App.Encyclopedia.topic("weight"));
	r.push(`有助于她们的美貌。中间三个数值（偏瘦、匀称和丰满）都被认为同样好；超出这个范围则会受到惩罚。增重和减重可能会导致奴隶的`);
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.link("breast", "Breasts"),
		` and `,
		App.Encyclopedia.link("butt", "Butts"),
		` 尺寸，并且会因 `,
		App.Encyclopedia.link("anorexics", "Anorexic"),
		`, `,
		App.Encyclopedia.link("gluttons", "Gluttonous"),
		`, and `,
		App.Encyclopedia.link("fitness"),
		` fanatics.`,
	));
	App.Events.addParagraph(fragment, r);

	r = [];
	r.push(`出自奴隶档案；`);
	const table = App.UI.DOM.makeElement("table", null, ["invisible"]);
	r.push(table);
	App.UI.DOM.makeRow(table, `191`, `200`, `危险地肥胖。这可能导致奴隶失去其领导职位。`);
	App.UI.DOM.makeRow(table, `161`, `190`, `超级肥胖`);
	App.UI.DOM.makeRow(table, `131`, `160`, `obese`);
	App.UI.DOM.makeRow(table, `96`, `130`, `fat`);
	App.UI.DOM.makeRow(table, `31`, `95`, `overweight`);
	App.UI.DOM.makeRow(table, `11`, `30`, `curvy`);
	App.UI.DOM.makeRow(table, `-10`, `10`, `不胖也不瘦`);
	App.UI.DOM.makeRow(table, `-30`, `-11`, `thin`);
	App.UI.DOM.makeRow(table, `-95`, `-31`, `非常瘦`);
	App.UI.DOM.makeRow(table, `-100`, `-96`, `emaciated`);

	App.Events.addParagraph(fragment, r);
	r = [];
	r.push(`适合的理想范围`);
	r.push(App.Encyclopedia.link("bodyguard"));
	r.push(`在-10到30之间，向任一方向偏离都会对他们产生负面影响。`);
	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("荷尔蒙（XX）", function() {
	const fragment = new DocumentFragment();
	let r = [];
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.topic("XX 激素"),
		`是女性激素，要么来自激素治疗，要么来自 `,
		App.Encyclopedia.link("ovaries"),
		`. 每个奴隶都会计算一个隐藏的激素评分，正值偏女性化：`
	));
	App.Events.addNode(fragment, r, "div");

	const list = App.UI.DOM.appendNewElement("ul", fragment);

	App.UI.DOM.appendNewElement("li", list, `正常XX激素提供+1`);
	App.UI.DOM.appendNewElement("li", list, `大量XX激素提供+2`);
	App.UI.DOM.appendNewElement("li", list, App.UI.DOM.combineNodes(
		App.Encyclopedia.link("Ovaries"),
		` provide +1`
	));
	App.UI.DOM.appendNewElement("li", list, App.UI.DOM.combineNodes(
		App.Encyclopedia.link("睾丸"),
		` provide -1`
	));

	r = [];
	r.push(`在总共+1的情况下，如果没有卵巢，XY吸引力会增加，阴茎会缩小，睾丸会缩小，低沉的声音会变高，小乳房和臀部会增大，丑陋的面孔会变得柔和，巨大的阴蒂会缩小，极端 `);
	r.push(App.Encyclopedia.link("musculature"));
	r.push(`将会变软。`);
	App.Events.addParagraph(fragment, r);

	r = [];
	r.push(`达到+2时，所有这些效果都会变得更可能、更极端，并且`);
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"));
	r.push(`and`);
	r.push(App.Encyclopedia.link("trust", "Trust", "mediumaquamarine"));
	r.push(`均可提升。`);
	App.Events.addParagraph(fragment, r);

	r = [];
	r.push(`人工激素效果可通过安装第二个 来加速`);
	r.push(App.Encyclopedia.link("upgrade", "升级的作用"));
	r.push(`到厨房，这也会防止奴隶的资产因自然激素作用而缩水。`);

	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addArticle("激素 (XY)", function() {
	const fragment = new DocumentFragment();
	let r = [];
	r.push(App.UI.DOM.combineNodes(
		App.Encyclopedia.topic("XY激素"),
		`是男性激素，要么来自激素治疗，要么来自 `,
		App.Encyclopedia.link("睾丸"),
		`. 每个奴隶都会计算一个隐藏的激素评分，负值偏男性化：`
	));
	App.Events.addNode(fragment, r, "div");

	const list = App.UI.DOM.appendNewElement("ul", fragment);

	App.UI.DOM.appendNewElement("li", list, `正常XY激素提供-1`);
	App.UI.DOM.appendNewElement("li", list, `大量XY激素提供-2`);
	App.UI.DOM.appendNewElement("li", list, App.UI.DOM.combineNodes(
		App.Encyclopedia.link("Ovaries"),
		` provide +1`
	));
	App.UI.DOM.appendNewElement("li", list, App.UI.DOM.combineNodes(
		App.Encyclopedia.link("睾丸"),
		` provide -1`
	));

	App.UI.DOM.appendNewElement("p", fragment, `总计-1时，XY吸引力会增加，大乳房和臀部会缩小，阴蒂则会变大。`);

	r = [];
	r.push(`达到 +2 时，所有这些效果都会更可能出现，也更加极端，`);
	r.push(App.Encyclopedia.link("devotion", "从叛逆到忠诚", "hotpink"));
	r.push(`可能会缩小，阴茎和睾丸会变大，声音会变低沉，面容会变得更丑。`);
	App.Events.addParagraph(fragment, r);

	r = [];
	r.push(`人工激素效果可通过安装第二个 来加速`);
	r.push(App.Encyclopedia.link("upgrade", "升级的作用"));
	r.push(`到厨房，这也会防止奴隶的资产因自然激素作用而缩水。`);

	App.Events.addParagraph(fragment, r);
	return fragment;
}, "body");

App.Encyclopedia.addCategory("body", function() {
	const links = [];
	links.push(App.Encyclopedia.link("Anuses"));
	links.push(App.Encyclopedia.link("Areolae"));
	links.push(App.Encyclopedia.link("Breasts"));
	links.push(App.Encyclopedia.link("Butts"));
	links.push(App.Encyclopedia.link("Clits"));
	links.push(App.Encyclopedia.link("Dicks"));
	links.push(App.Encyclopedia.link("Ethnicity"));
	links.push(App.Encyclopedia.link("Faces"));
	links.push(App.Encyclopedia.link("Height"));
	links.push(App.Encyclopedia.link("Hips"));
	links.push(App.Encyclopedia.link("Lactation"));
	links.push(App.Encyclopedia.link("Lips"));
	links.push(App.Encyclopedia.link("Musculature"));
	links.push(App.Encyclopedia.link("Nipples"));
	links.push(App.Encyclopedia.link("Ovaries"));
	links.push(App.Encyclopedia.link("Pregnancy"));
	links.push(App.Encyclopedia.link("皮肤差异"));
	links.push(App.Encyclopedia.link("Teeth"));
	links.push(App.Encyclopedia.link("睾丸"));
	links.push(App.Encyclopedia.link("Vaginas"));
	links.push(App.Encyclopedia.link("Waist"));
	links.push(App.Encyclopedia.link("Weight"));
	links.push(App.Encyclopedia.link("XX", "荷尔蒙（XX）"));
	links.push(App.Encyclopedia.link("XY", "激素 (XY)"));
	return App.UI.DOM.generateLinksStrip(links);
});
