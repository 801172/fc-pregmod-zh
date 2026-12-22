// cSpell:ignore Kombinezon-B, unvoidable

App.Encyclopedia.addArticle("Slaves", function() {
	const f = new DocumentFragment();
	App.UI.DOM.appendNewElement("p", f, "预留给背景文本的后续空间", ["note"]);
	App.UI.DOM.appendNewElement("p", f, "在下方选择更具体的条目：");
	return f;
}, "slaves");


App.Encyclopedia.addArticle("性需求", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["自由城市天然孕育着蓬勃的性产业，为那些懂得利用这机会的人带来丰厚的利润。但你并不是唯一能提供性服务的人，你可能会发现自己不得不与众多竞争者争夺城邦中庞大却终究有限的性欲望。巧妙的操控不仅能影响需求端，还能操控供给端，从而提升你城邦的吸引力，让你的金库愈发充盈。"]);

	App.Events.addParagraph(f, ["这一需求直接来自于弧城的居民以及来访的游客和商人。扩大你的弧城是提升性交易需求最直接的方式。底层阶级虽然容易吸引大量人群，但他们的消费能力极其有限，把一位出色的妓女浪费在这些肮脏的穷鬼身上简直是暴殄天物。而那些最富有的市民则愿意支付巨额金钱，但他们的要求也极高，只接受那些能满足他们奢靡欲望的妓女。你必须慎重选择政策、未来社会的走向以及租金策略，以确保能够吸引那些愿意掏空钱包的上流客户。"]);

	App.Events.addParagraph(f, ["从供应方来说，你必须应对试图吞并性市场大块份额的竞争对手。你可以选择与他们大致公平地竞争，让自由市场自行解决，但你也可以尝试引导其他供应商为你服务。你可以通过补贴性服务，使外部供应商更愿意在你的弧形城市内提供服务，或者利用你的影响力和地位，通过制定繁琐的规则和规定来压制他们，从而劝阻他们。"]);

	App.Events.addParagraph(f, ["被分配为妓女的奴隶可以被不同阶层的市民使用，只要她们足够吸引人且技巧娴熟。而那些被指派为公共服务的奴隶，则专门用来满足市民中较为低贱的阶层，以及游乐场中的那些人——通常只供你那座摩天大楼最底层的居民发泄欲望。"]);


	return f;
}, "slaves");


App.Encyclopedia.addArticle("生活条件", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["奴隶可以被分配不同的生活条件，这会影响他们的精神状态和幸福感。某些设施可能会覆盖手动设置的生活条件。"]);

	const dl = document.createElement("dl");
	App.Events.addNode(dl, ["<dt>备用</dt><dd>最便宜且是默认选项，但可能引发一些问题。</dd>"], );
	App.Events.addNode(dl, ["<dt>正常</dt><dd>更昂贵，但不提供任何效果。</dd>"], );
	App.Events.addNode(dl, ["<dt>奢华</dt><dd>顾名思义，它是最昂贵的，但可能提供奉献与信任加成。招募者会从中受益。</dd>"], );
	f.append(dl);

	return f;
}, "slaves");


App.Encyclopedia.addArticle("奴役他人", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["随着你的经济实力和社会影响力增长，奴役他人的机会可能会出现。当这些机会出现时，我当然会尽力让它们引起你的注意。"]);

	let r = [];
	r.push("尽管奉行极端的无政府自由意志主义，自由城市在蓄奴方面仍遵循一些有限的法律规定。");
	if (V.minimumSlaveAge) {
		r.push(`最明显的一点是，在任何情况下，未满${V.minimumSlaveAge}岁的人都不能成为性奴隶。`);
	}
	r.push("最普遍接受的奴役他人的方式，是让他们陷入欠你一大笔的处境");
	r.push(App.Encyclopedia.link("money", "Money", "cash"));
	r.push("他们付不起。然后你可以要求付款，并在他们无法支付时强迫他们卖身给你。");
	if (V.minimumSlaveAge) {
		r.push("(这也是");
		r.push(App.Encyclopedia.link("奴隶学校", "奴隶学校", ""));
		r.push("绕过对未成年性奴隶的禁令；未成年人可以就食物和住所等“必需品”签订不可撤销的合同，从而背上债务。等他们成年后，这些债务就可以用来奴役他们。）");
	}
	r.push("当然，这意味着如果有人欠了别人钱，你可以从债权人手中买下这笔债务，然后奴役债务人。");
	r.push("即使你处于有权奴役某人的情形，成为性奴隶所需的手续和生物特征扫描也并非");
	r.push(App.Encyclopedia.link("cheap.", "Money", "cash"));
	r.push("你必须支付");
	r.push(App.UI.DOM.cashFormat(sexSlaveContractCost()));
	r.push("将某人奴役为性奴隶。");
	r.push("法律对……的限制较为宽松");
	r.push(App.Encyclopedia.link("menial slaves;", "杂役奴隶", ""));
	r.push("的确，在许多");
	r.push(App.Encyclopedia.link("自由城邦诞生于旧世界城市的崩溃之中，", "城市地形", ""));
	r.push("即使是最");
	r.push(App.Encyclopedia.link("disreputable", "生态穹顶与声望", ""));
	r.push("买家可以下单订购一名身体健康、无重大行为问题的苦力奴隶，并在一周内收到货，全部只需");
	r.push(App.UI.DOM.cashFormat(menialSlaveCostInTheory(-30000, 30000)));
	r.push("。生态建筑的所有者常常在任意一周内奴役几个人充当杂役奴隶，纯粹因为总有人付不起账单。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("从叛逆到忠诚", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("几乎所有事情都会影响奴隶服从的意愿。服从度的增加<span class='devotion inc'>以亮粉色显示，</span>而减少<span class='devotion dec'>以兰花色显示。</span>与此同时，增加");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("（且恐惧减少）<span class='trust inc'>呈海蓝宝石色，</span>而减少于");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("（并愈发恐惧）<span class='trust dec'>呈金色。</span>");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("High");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "虔诚 接受"));
	r.push("会自然退化；至少需要一些外部推动才能维持奴性");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "虔诚 接受"));
	r.push("在头脑清醒的情况下。奴隶的");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "虔诚 接受"));
	r.push("升高，这种自然衰减率就会越高。一般来说，这不必担心。只要你能对待你的");
	r.push(App.Encyclopedia.link("devoted", "Devotion", "虔诚 接受"));
	r.push("奴隶过得体面，他们就会留下");
	r.push(App.Encyclopedia.link("devoted", "Devotion", "虔诚 接受"));
	r.push("对你。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("带有");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "虔诚 接受"));
	r.push("and");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("彼此不一致的（例如，一个既害怕主人又爱主人的奴隶）会看到两种特征都向中间移动。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("终于,");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "虔诚 接受"));
	r.push("and");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("两者都有最小值和最大值。然而，提高奴隶的");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("or");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "虔诚 接受"));
	r.push("超过最大值并非毫无意义。如果任一");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("or");
	r.push(App.Encyclopedia.link("devotion", "Devotion", "虔诚 接受"));
	r.push("超过上限，而另一项属性仍低于上限时，超出的部分将溢出到那项属性，并以降低的效率提升它。如果两项属性都已达到完美，玩家反而会获得少量");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("来自奴隶完美精神调教的加成。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Health", function() {
	const f = new DocumentFragment();
	let r;

	App.Events.addParagraph(f, ["Slaves' <span class='encyclopedia topic'>health</span> is extremely important for the performance of your slaves and there are many ins and outs interacting with a slave's health. While slaves have an overarching health value it is good to be aware of the individual components; <span class='encyclopedia topic'>condition, short term damage</span> and <span class='encyclopedia topic'>long term damage.</span> A slave's <span class='encyclopedia topic'>tiredness</span> and <span class='encyclopedia topic'>illness</span> are also related and interact with <span class='encyclopedia topic'>health.</span>"]);

	App.UI.DOM.appendNewElement("h3", f, "状况");
	r = [];
	r.push("这是健康与福祉的总体指标；表明奴隶身体感觉如何。状况差通常会降低奴隶的工作效率，而状况极佳的奴隶会表现得更好。这");
	r.push(App.Encyclopedia.link("休息", "休息"));
	r.push("or");
	r.push(App.Encyclopedia.link("Spa", "Spa"));
	r.push("工作安排会提升状况；治疗药物会提升状况，而预防药物可以阻止与工作安排相关的健康损失。治疗药物与休息同时进行时会产生协同作用，并额外提升状况。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "短期伤害");
	App.Events.addParagraph(f, ["每当奴隶受到伤害，无论是来自其工作任务、某个事件，还是手术，都会造成短期损伤。这种损伤会在一周内持续累积，并在周末逐渐减少。这个过程会显著削弱奴隶的身体状况，但通过使用治疗药物或预防性药物，可以部分缓解这种影响。少量的短期损伤对奴隶的整体健康影响不大，能够迅速愈合，但若损伤过重，便会带来严重后果，甚至可能危及生命。"]);

	App.UI.DOM.appendNewElement("h3", f, "长期伤害");
	App.Events.addParagraph(f, ["长期损伤会永久烙印在奴隶的肉体上，因此必须时刻警惕并竭力避免。虽然随着奴隶逐渐衰老，一些长期损伤会悄无声息地累积，但最常见、最严重的长期损伤，往往来自奴隶在遭受大量虐待而毫无喘息之机时所承受的折磨，或是经历了一场极其侵入性、彻底撕裂身体的手术。尽管治疗药物和预防措施能在一定程度上减少长期损伤的风险，但若短期的伤痛、鞭笞、撕裂、撕扯与摧残过于密集，终将累积成无法挽回的长期创伤。因此，即使奴隶此刻看似完好无损、肌肤紧致、血脉畅通，你也必须谨慎安排手术强化的时间，确保每次手术之间留有足够的时间让他们的身体缓慢愈合，让皮肉重新闭合，让血肉重新凝聚，让伤痕逐渐淡去。"]);

	App.UI.DOM.appendNewElement("h3", f, "疲劳");
	r = [];
	r.push("拼命干活最终会让你的奴隶感到疲惫，这是再自然不过的事。一旦疲惫，她们的身体就会变得虚弱，无法再发挥出最佳水平，因此这或许是应当避免的；不过，疲惫的奴隶更易驯服，也更无力反抗主人。奴隶的状态可以是安然无恙、疲惫、疲倦或筋疲力尽。过度疲惫会对奴隶的健康状况产生极大的负面影响，甚至可能导致她们的肌肉松弛、皮肤苍白、眼神涣散，甚至无法站立。要让她们避免筋疲力尽，可以将其从繁重的工作安排中撤下，设定更宽松的休息规矩，让她们休假，最好是在");
	r.push(App.Encyclopedia.link("Spa", "Spa"));
	r.push("并为他们提供舒适的生活条件。水疗中心特别有用，因为它不仅非常有效地减轻疲劳，而且还能作为放松的奖励，或在一定程度上作为情境奖励。确保你的水疗中心有足够空间容纳那些值得获得此类奖励的奴隶。一个优秀的服务员也会很有帮助。需要记住的是，并非所有任务都会让人感到疲惫，也并非所有奴隶都擅长管理自己的时间。");
	App.Events.addParagraph(f, r);

	App.UI.DOM.appendNewElement("h3", f, "疾病");
	r = [];
	r.push("不管我们喜不喜欢，奴隶有时会生病。大多数时候，疾病不过是些小麻烦，到周末就会痊愈，但偶尔奴隶可能会染上某种最好借助……的帮助来处理的东西。");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Clinic"), "."));
	r.push("让奴隶保持良好状态对防止出现太多问题大有帮助，但要注意的一件事是，化学致癌物的积累尤其危险，可能会让他们的身体内部逐渐布满腐烂的肿瘤，最终导致可怕的溃烂和剧痛。小病可能无害，但一旦奴隶病重，他们的身体便会迅速腐烂，脓液从每一个毛孔中涌出，皮肤溃烂剥落，内脏器官在剧痛中扭曲变形，直到彻底崩溃而死。");
	App.Events.addParagraph(f, r);
	r = [];
	r.push("患有严重疾病的奴隶若留在正常工作场所，也会把疾病传染给接触到的其他奴隶；将他们隔离在诊所可以防止这种情况。");
	r.push(App.Encyclopedia.link("Preventatives", "药物及其效果"));
	r.push("是限制疾病传入和传播到你的生态建筑中的另一种有效方式；因为其中的奴隶");
	r.push(App.Encyclopedia.link("assignments", "奴隶分配"));
	r.push("与外界接触（如妓女和公开的妓女）的奴隶更容易感染新疾病，为这些奴隶提供预防性药物可以提高你的长期利润。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Devotion", function() {
	// TODO: link to from other parts of the encyclopedia
	const f = new DocumentFragment();

	let r = [];
	r.push("<span class='encyclopedia topic'>忠诚度</span>是衡量奴隶对玩家角色喜爱程度的指标，其次也衡量她对自己生活处境的接受程度。（低忠诚度也被称为憎恨。）与");
	r.push(App.Encyclopedia.link("trust", "Trust", "信任 谨慎"));
	r.push("它是衡量奴隶精神状态的主要指标。一个高度<span class='devotion accept'>忠诚</span>的奴隶将始终服从，并在任务中尽最大努力。当忠诚度较低时，服从则取决于信任：如果信任度高，奴隶通常会抵抗并表现不佳；但如果信任度足够低，奴隶则会出于恐惧而服从。游戏中的几乎所有东西都可能以某种方式影响忠诚度：<span class='devotion dec'>兰花色文本</span>表示忠诚度的下降，而<span class='devotion inc'>热粉色</span>文本表示忠诚度的提升。忠诚度达到最大或最小值时，其状态会相对稳定：轻微虐待一个完全<span class='devotion accept'>忠诚</span>的奴隶不会损害忠诚度，而对一个憎恨的奴隶施以微小的善意也不会影响忠诚度。如果一个奴隶非常");
	r.push(App.Encyclopedia.link("trusting", "Trust", "信任 谨慎"));
	r.push("极高的奉献度会每周显著提升信任（极低的奉献度则会大幅削弱信任），而任何让奉献度超出其最大值的增长都会转化为信任的激增。然而，若奴隶极度恐惧，即便奉献度再高也无法影响信任。当信任与奉献度双双达到最高点时，奴隶的性欲将被彻底点燃，身体仿佛被欲望吞噬，无法自持。若她本就已是欲望滔滔的女色情狂，那股狂热将如火山喷发般不可抑制。");
	r.push(App.Encyclopedia.link("reputation", "生态穹顶与声望", "声誉增加"));
	r.push("反而会增加。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Trust", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("<span class='encyclopedia topic'>信任</span>是衡量奴隶对玩家角色期望的指标，其次也衡量她对自己能否表现良好的信心。（低信任也被称为恐惧。）连同");
	r.push(App.Encyclopedia.link("devotion,", "从叛逆到忠诚", "虔诚 接受"));
	r.push("这是衡量奴隶精神状态的主要指标。高度信任的奴隶通常维持成本更高，但在领导岗位上表现更好，也更有价值。不打算用于特殊任务或转售的奴隶通常可以保持恐惧状态。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("如果奴隶未得到充分，这可能会变成负面。");
	r.push(App.Encyclopedia.link("devoted:", "从叛逆到忠诚", "虔诚 接受"));
	r.push("在这种情况下，她不会服从，因为她既不喜欢也不害怕玩家角色。许多游戏机制能以某种方式影响信任：<span class='trust inc'>水蓝色文本</span>文本表示信任增加，而<span class='trust dec'>金色</span>表示信任减少。最大化或最小化的信任有一定粘性：轻度虐待完全信任的奴隶不会损害信任，而轻微的信心提升不会影响极度恐惧的奴隶。极高的信任每周会提升奉献，任何使其超过最大值的信任增益都会溢出到奉献。如果两者都最大化，奴隶的性欲会增加。如果她已经是花痴，则改为提升声望。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("药物及其效果", function() {
	const f = new DocumentFragment();
	let r;

	App.Events.addParagraph(f, ["多种新药正在自由城市这片监管荒漠中悄然涌现。许多药物未经任何测试，大多数药效极强，而且没有一种经过长期的临床试验。长期使用这些药物的任何组合，很可能会在身体内造成一些轻微但令人不安的累积性健康影响，比如器官的慢性损伤、内分泌系统紊乱，甚至难以察觉的组织坏死。停止使用这些药物，可能只能在一定程度上减缓这些影响，但无法彻底逆转。"]);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>治疗剂，</span>由强效药物调配而成，能促进伤口愈合、加速细胞再生、延缓自然基因衰退、改善新陈代谢，并提供许多其他临床益处。它们能可靠且安全地改善健康，甚至能让身体焕发青春活力。唯一阻碍它们在所有情况下推广的，是其极高的成本和未知的长期影响。"]);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>预防剂，</span>一种类似治疗剂的药物混合物，会在体内积累，只在身体受到应激时才会激活。这些药物通常可以有效防止疾病或损伤的发生，但它们的效力远不如完整的治疗疗程那么昂贵，只能帮助防止健康损失，而不能真正促进健康的提升。需要特别指出的是，它们对于诸如侵入性手术这类严重创伤几乎毫无作用，无法阻止身体受到剧烈伤害或剧烈的生理破坏。"]);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>增强注射，</span>是对20世纪遗留类固醇的改良。这类注射通常包含一种类似抽脂的环节，即将患者自身组织的浆液混入注射液中，以促进注射部位的组织生长。在抽吸过程中，医生会用冰冷的金属探针刺入皮下，将脂肪组织撕扯成粘稠的浆液，再注入到患者身体的其他部位。这些药物增大身体美容部位尺寸的速度比任何其他方法都快，甚至能令肌肉在数小时内膨胀，皮肤紧绷得仿佛要裂开，但可能产生负面健康后果，例如注射部位出现脓肿、坏死，甚至全身性感染。"]);

	r = [];
	r.push("<span class='encyclopedia topic'>精神抑制剂，</span>由传统精神健康疗法组成的鸡尾酒式药剂，以极高剂量施用，旨在降低患者独立思考的能力。最常见的效应包括服从性增强、降低");
	r.push(App.Encyclopedia.link("rebelliousness,", "从叛逆到忠诚", "叛逆 大胆"));
	r.push("以及不可逆的心智损伤。");
	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>催情剂，</span>强效、易成瘾的性增强剂，会造成与传统性欲亢进相似的身心状态。这些药物基于女性激素，可能产生类似女性激素替代治疗的长期影响。它们在生理和心理上都有强烈成瘾性，通常建议奴隶主要么只让奴隶短期使用催情剂，要么永久使用。催情剂成瘾通常只能通过支持奴隶度过戒断期来克服，戒断期长度与其用药时间相当。"]);
	r = [];
	r.push("春药也可以以极端剂量施用。这在医学上是危险的，但有时会被无良的奴隶主采用。被这样下药的奴隶无论情绪如何，都会感到极度的性需求；例如，");
	r.push(App.Encyclopedia.link("rebellious,", "从叛逆到忠诚", "叛逆 大胆"));
	r.push("服用极端剂量催情药的处女奴隶通常会享受出售初夜的过程。");
	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["<span class='encyclopedia topic'>抑欲剂</span>在很多方面与催情剂相反，因为它们会限制奴隶的性欲。不过，它们的作用方式通常更缓慢、更温和，对身体的化学平衡损害也更小。它们仍然允许健康的食欲。"]);

	App.Encyclopedia.addArticleSource(f, "制药审查 '32", "道奇森，简·伊丽莎白");

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Gender", function() {
	const f = new DocumentFragment();
	let r;

	App.Events.addParagraph(f, ["自由之城中的奴隶制已经开始影响人们对性别的看法，这对历史系学生来说本不应感到意外。"]);

	App.Events.addParagraph(f, ["最后一个像自由城市这样奴隶制盛行且普遍的伟大西方文明是罗马。罗马关于性礼仪和性取向的风俗不可避免地会在自由城市中自然重现，尽管会带有一些现代变体。"]);

	r = [];
	r.push("自由城的创立者绝大多数是男性；少数非男性者中，许多人发现仿效男性的态度和品味很方便。");
	r.push("女性气质开始与性奴隶联系在一起。");
	if (V.seeDicks) {
		r.push(`将所有奴隶${V.seeDicks < 100 ? ", regardless of their biological situation," : ""}都当作女性对待很快变得普遍；在自由城邦的一些地方，这甚至成了法律。`);
		r.push("粗略地说，奴隶被强奸，因此是女性。");
		if (V.seeDicks === 100) {
			r.push("占据主导地位的自由之城强烈推崇对天生男性的奴隶进行社会性女性化；如今，生理女性奴隶已十分罕见。");
		}
	}
	App.Events.addParagraph(f, r);

	r = [];
	r.push("这在实践中的演绎方式几乎和奴隶主的数量一样千差万别。");
	r.push(`不过总的来说，自由城市中的趋势强烈倾向于将所有奴隶女性化${(V.seeDicks && V.seeDicks < 100) ? " regardless of sex" : ""}。`);
	r.push("在");
	r.push(App.Encyclopedia.link("奴隶孤儿院", "奴隶学校", ""));
	r.push("（他们成年后将被奴役，以清偿在此成长所欠下的债务）通常靠沉重的");
	r.push(App.Encyclopedia.link("hormonal", "荷尔蒙（XX）"));
	r.push("剂量。如果这不再可能，");
	r.push(App.Encyclopedia.link("drugs", "药物及其效果"));
	r.push("而往往代之以手术。");

	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["自由城市常见的无知游客常常纳闷，为什么在自由城市的生态建筑里处理公共事务的人绝大多数都是女性。"]);
	// Notes for potentially revisiting the above sentence:
	// An established arcology with an unusually *low* ratio of citizens to sex slaves has about 24% slaves.
	// An established arcology with an unusually *high* ratio of citizens to sex slaves has about 19% slaves.
	// A newly constructed arcology has about 21% slaves.
	// And presumably most of those are menial slaves, not sex slaves.
	// Even if every last slave looked female, if the citizens are half-and-half, the slaves can only swing it to 60% women.
	// New York City is about 52% women. Washington, D.C., is about 53% women. So is Florence, Italy. Budapest and Warsaw are each 54% women.
	// 60% is more than 54%. On the other hand, how many tourists even notice the skewed gender ratios above?
	// On the *other* other hand, maybe the citizens aren't half-and-half. Urban areas tend to have more women, and arcologies are hyper-urban.

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	App.Events.addParagraph(f, ["奴隶可以拥有阴道、阴茎或两者兼有。奴隶无论拥有哪种都能良好地工作。不过，这会产生几个重大影响。自然，并非天生拥有阴道的奴隶无法怀孕。没有阴户的奴隶无法学习相关的性技能，也无法教授这些技能。然而，拥有阴茎的奴隶更擅长训练其他奴隶掌握许多性技能。最后，没有阴道的奴隶往往会觉得公开性奴役——无论是否为了盈利——在体力上更加吃力。"]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Nymphomania", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("该术语");
	r.push(App.Encyclopedia.topic("nymphomania"));
	r.push("在《自由城市》的奴隶社会中，该词所指的现象与它传统上表示的、可临床诊断的性欲亢进症截然不同。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("长期使用的");
	r.push(App.Encyclopedia.topic("nympho"));
	r.push("to refer to a sexually eager female as a desirable thing has led it to be used in the Free Cities to describe the most desirable mental state for a sex slave to possess. Though what Free Cities slaveowners mean when they refer to a slave as a nymphomaniac certainly includes a strong sex drive, it also means that the slave in question defines her sexuality in terms of the wishes of others. In effect it refers to a kind of submissive 'all of the above' sexuality: 自由城的慕男狂奴隶可以前一瞬还像羞辱恋物癖者那样兴奋地享受公开性交，下一瞬又像精液恋物癖者那样急切地吞食精液。");
	App.Events.addParagraph(f, r);

	App.Encyclopedia.addArticleSource(f, "《现代奴隶制指南》，2037年版", "Lawrence, W. G.");

	App.Events.addParagraph(f, ["游戏中所称的慕男狂，从游戏机制来说指的是奴隶可能拥有的最佳精神状态。"]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("契约劳工", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(App.Encyclopedia.topic("契约劳工"));
	r.push("是根据临时契约被持有的奴隶。契约到期时，他们会被释放。出于显而易见的原因，契约奴的价值在很大程度上取决于距离获释还剩多少时间。当解放到来时，契约奴会根据他们对玩家角色的感情做出不同反应。");
	App.Events.addParagraph(f, r);

	App.Events.addParagraph(f, ["为了防止对契约奴显而易见的剥削性使用——既然他们本来就没有长期价值，便毫不留情地使用他们——大多数契约都包含限制条款，禁止契约持有人采取各种严酷行为。限制最严格的契约会禁止几乎所有药物和手术，以及许多最不愉快的工作。另一方面，愚蠢、无知或胁迫可能导致一些契约奴签下几乎没有任何保护的合同。"]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("杂役奴隶", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push(App.Encyclopedia.topic("苦力奴隶"));
	r.push("一般而言，是生态建筑中大量不被视为性奴的奴隶，原因包括年事已高、缺乏吸引力或其他不适合之处。他们在生态建筑中的职责因奴隶和生态建筑的不同而差异很大。从严格的经济角度来看，自动化已经取代了许多传统工作，但一些蓄奴社会出于吸引力或声望的考虑，仍然更愿意让奴隶完成非技术性任务。此外，由于自由城市中实际劳动力成本显然很低，自动化的发展在一些领域已被击退，随着");
	r.push(App.Encyclopedia.link("cheap", "Money", "cash"));
	r.push("奴隶。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push("杂役几乎完全不会出现在画面中。游戏会追踪生态建筑中的杂役奴隶人口，你的许多决定都会影响杂役人口。你也可以自己从奴隶市场菜单购买、保留和出售杂役奴隶。他们每周会通过（未具体说明的）劳作带来少量利润。或者，通过操作杂役奴隶市场也能获得可观的利润。杂役奴隶还有两个子类型，两者都会变得无法获取，如果");
	r.push(App.Encyclopedia.link("Paternalism"));
	r.push("被选为社会目标。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("Fuckdolls"));
	r.push("是被封在永久性乳胶服中的奴隶，服装在身体开口处开孔，使他们变成活体性玩具。他们比真正的杂役奴隶更有价值，主要是因为服装中各种服从与药物组件的成本，这使他们相当昂贵。拥有性爱娃娃的每周利润可通过一项政策来提高，该政策由");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Degradationism"), "."));
	r.push("若有一项已升级的");
	r.push(App.Encyclopedia.link("Arcade"));
	r.push("现已可用。");
	App.Events.addParagraph(f, r);

	r = [];
	r.push(App.Encyclopedia.topic("标准生物反应器"));
	r.push("是被永久附着于生态建筑以作工业用途的奴隶，用途从榨乳到药物测试再到器官培育不等。他们比真正的杂役奴隶价值略低。拥有生物反应器的每周利润可通过一项政策来提高，该政策由");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("Pastoralism"), "."));
	r.push("若有一项工业化的");
	r.push(App.Encyclopedia.link("Dairy"));
	r.push("现已可用。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("Fuckdolls", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["Kombinezon-B 紧身服的基础是一种耐用的先进材料。紧身服能保护、调节温度、清洁并束缚穿着者。材料强度足以让穿着者得到良好保护，厚度则使穿着者无法感受到任何触碰。"]);

	App.Events.addParagraph(f, ["体服配有用于营养供给、药物施用和废物排出的管路。居住者的消化道应重定向至复合体 ?-2 的插管，以便在左侧肋笼处摄取营养、在前腹部排出废物。药物通过直接进入血流施用。体服包含监测系统，以维持居住者的生命体征。"]);

	App.Events.addParagraph(f, ["使用时，体服在肛门、嘴部以及适当时在阴道处设有开口。未设置静音措施，因此建议在穿戴体服前进行手术静音。下颌仍有一定闭合可能，因此建议在穿戴体服前进行手术减牙。居住者看不到其他开口。居住者唯一的刺激来源是插入。"]);

	App.Events.addParagraph(f, ["存在用于无肢体居住者的体服修订版 ?-7。营养需求降低。维持生命体征所需的药物增加。"]);

	App.Encyclopedia.addArticleSource(f, "产品手册：Kombinezon-B Fuckdoll 服装手册");

	App.Events.addParagraph(f, ["购买街机厅的操偶娃娃升级后，任何超出街机厅容量的心智崩溃奴隶将被转化为操偶娃娃并出售。"]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("通用语言", function() {
	const f = new DocumentFragment();

	App.Events.addParagraph(f, ["At the beginning of the game, the lingua franca of the arcology will be determined, either by customization or by default to the most common language of the selected continent. When slaves are generated during the game, they will be assigned a familiarity with the lingua franca based on their nationality, <span class='intelligent'>智力、</span>教育程度，以及在某些情况下的族裔。这种口音的程度可以从完全不存在（对于来自该语言起源国的奴隶来说很典型）到严重到几乎完全剥夺说话能力，使奴隶只剩下残存的喉头蠕动，只能通过低吼和喘息来理解基本命令。后者会彻底摧毁奴隶的言语能力，使其沦为一个只会用眼球转动和身体颤抖来回应命令的肉块，彻底沦为一个被彻底剥夺语言、思想与尊严的生物。's attractiveness. Slaves will learn the lingua franca naturally, a process that is faster for intelligent slaves. It can be sped up by allowing slaves to speak and providing basic slave education. Light accents are considered attractive, but can be eliminated using speech rules that encourage unaccented speech. A thick accent will impede a Head Girl."]);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("奴隶分数（吸引力）", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("A slave's");
	r.push(App.Encyclopedia.topic("吸引力分数"));
	r.push("是衍生属性，用于确定奴隶在许多任务中的表现。它在被购买或出售时也起着重要作用。它是个粗略的衡量标准，但它的目的是作为对如何许多的粗略计数ny of your arcology's citizens would be interested in paying to fuck her over the course of a week. The amount they would be willing to pay is determined by her");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("性魅力", "奴隶魅力（性方面）"), "."));
	r.push("吸引力评分几乎受奴隶的每一项身体特征、某些技能以及社会品味的影响。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addArticle("奴隶魅力（性方面）", function() {
	const f = new DocumentFragment();
	let r;

	r = [];
	r.push("A slave's");
	r.push(App.Encyclopedia.topic("性魅力"));
	r.push("是一项衍生属性，用于决定奴隶在诸多任务中的表现。这在她被买入或卖出时的价格中也起着重要作用。它是一个粗略的衡量标准，但其目的是作为她一周内作为街头妓女所能够索取的平均价格的估计。该数值的计算考虑了多种因素，包括她的外表、气质、沟通能力、决定能力、估计能力、意图以及市民对她的接受程度。mber of your arcology citizens who might be willing to pay that price is determined by her");
	r.push(App.UI.DOM.combineNodes(App.Encyclopedia.link("吸引力分数", "奴隶分数（吸引力）"), "."));
	r.push("性评分受性技能和部分身体特征影响,");
	r.push(App.Encyclopedia.link("Health"));
	r.push("and");
	r.push(App.Encyclopedia.link("devotion,", "从叛逆到忠诚", "虔诚 接受"));
	r.push("以及社会审美。");
	App.Events.addParagraph(f, r);

	return f;
}, "slaves");

App.Encyclopedia.addCategory("slaves", function() {
	const r = [];
	r.push(App.Encyclopedia.link("奴役他人"));
	r.push(App.Encyclopedia.link("生活条件"));
	r.push(App.Encyclopedia.link("Health"));
	r.push(App.Encyclopedia.link("Devotion", "Devotion", "虔诚 接受"));
	r.push(App.Encyclopedia.link("Trust", "Trust", "信任 谨慎"));
	r.push(App.Encyclopedia.link("从叛逆到忠诚"));
	r.push(App.Encyclopedia.link("药物及其效果"));
	r.push(App.Encyclopedia.link("Gender"));
	r.push(App.Encyclopedia.link("Nymphomania"));
	r.push(App.Encyclopedia.link("契约劳工"));
	r.push(App.Encyclopedia.link("杂役奴隶"));
	r.push(App.Encyclopedia.link("Fuckdolls"));
	r.push(App.Encyclopedia.link("通用语言"));
	r.push(App.Encyclopedia.link("奴隶分数（吸引力）", "奴隶分数（吸引力）"));
	r.push(App.Encyclopedia.link("奴隶魅力（性方面）", "奴隶魅力（性方面）"));
	r.push(App.Encyclopedia.link("性需求"));
	return App.UI.DOM.generateLinksStrip(r);
});
