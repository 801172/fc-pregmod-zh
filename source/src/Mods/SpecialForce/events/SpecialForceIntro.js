App.Events.SecurityForceProposal = class SecurityForceProposal extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.SF.Toggle,
			() => V.SF.Active === -1,
			() => App.Events.effectiveWeek() >= 72
		];
	}

	execute(node) {
		V.SF.Active = 0; // Default value
		V.nextButton = " ";
		let price = 20000;
		App.Events.addParagraph(node, [`自由城市建立在不受约束的无政府资本主义原则之上。对持有这种信念的人来说，拥有武装力量——政府控制的关键工具——或者拥有武器，这种想法本身就令人深恶痛绝。`]);

		App.Events.addParagraph(node, [`然而在此后的时期里，你的公民认识到了武器的价值。他们在新闻推送中看到一些自由城市被旧世界的军队和暴民洗劫，后者出于对公民奢侈生活方式的仇恨而行动。他们看到其他城市从内部被推翻，原因或是奴隶阴谋，或是信仰不同的公民群体之间的内斗。他们目睹了狂热废奴组织令人不安的迅速崛起，这些组织最想看到的就是公民被自己的奴隶慢慢榨干。他们是有学问的人，知道失去权力的奴隶主会有什么下场。`]);

		App.Events.addParagraph(node, [`他们也亲眼目睹了你政策带来的后果。你对自身与生态建筑的武装行动被证明是关键性的，当旧世界向他们扑来时，正是这些行动确保了他们的安全。而你击败自由之女的胜利，为他们创造了一个机会——市民们清楚，若让自由之女得逞，他们每一个人将被处决，连一丝活命的机会都不会有。如果你坚持为生态建筑组建一支常设的“特别”部队，许多人会支持你，更重要的是，没有任何有影响力的人会出面反对。`]);

		App.Events.addParagraph(node, [`这样一支部队能解决许多问题。更多士兵意味着更多控制，这对你非常有利。更多士兵意味着生态建筑及其周边通道更安全，这对生意非常有利。更多士兵意味着叛逆的奴隶会看到自己多么无力而更加顺从，这对所有人都非常有利。与旧世界仍然存在的军队相比，这支部队会很渺小，但金钱和技术当然可以克服巨大的数量劣势。既然这里是自由城市，他们除了安保之外还会有其他用途。也许假以时日，你甚至能对旧世界本身施加某种影响。`]);

		App.Events.addParagraph(node, [
			App.UI.DOM.makeElement("span", "这是一个独特且非常重要的机会，", ["bold"]),
			`而且这只有在你最近战胜“女儿们”之后才有可能。如果你不抓住这个机会，你的公民的记忆和恐惧就会消退，你将无法再次提起此事。`
		]);

		if (V.PC.skill.warfare >= 100) {
			price *= 0.5;
		} else if (V.PC.skill.warfare >= 50 || V.PC.career === "arcology owner") {
			price *= 0.75;
		}

		const choices = [];
		choices.push(new App.Events.Result(`准备发布公告`, announce,
			App.Events.makeNode([
				`初始成本是`,
				App.UI.DOM.cashFormat(price),
				`建立后，这支部队在实现自给自足之前将会有可观的支持成本。`
			])
		));
		choices.push(new App.Events.Result(`目前的措施已经足够`, no));
		App.Events.addResponses(node, choices);

		// TODO: write scenes and unlock sidebar, instead of going directly to passages.
		function announce() {
			V.SF.Active = 1;
			App.Mods.SF.Init();
			cashX(forceNeg(price), "specialForcesCap");
			App.UI.DOM.replace(node, stage0());
			return ``;
		}

		function no() {
			Engine.play(V.nextLink);
			return ``;
		}

		function stage0() {
			const text = document.createElement("span");
			const {
				heU, himU, hisU
			} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
			App.Events.addParagraph(text, [`你指示 ${V.assistant.name} 向弧城的市民宣布，你将在不久后就安全局势发表一项重要公告。鉴于女儿们袭击造成的破坏仍然存在，所有人都会关注。你还指示你的助手开始悄悄调查这支力量本身可能的领导人物。距离你告诉市民你将与他们谈论安全问题已经过去了一小段时间，从各方面来看，他们都大批出动，通过弧城的内部通信系统观看你的讲话。你早早醒来，在几名被从沉睡中叫醒的奴隶身上发泄了一通，然后坐到办公桌后。你还叫来一名奴隶，把 ${himU} 推到你的桌子下面。未说出口的指示很明确，${heU} 开始热情地 ${(V.PC.dick > 0) ? `吮吸你的鸡巴，把它吞得尽可能深 ${heU} can without gagging.` : `eating you out, pressing ${hisU} face into your pussy and forcing ${hisU} tongue deep inside you.`}`]);

			App.Events.addParagraph(text, [`闪烁的灯光表明频道已经接通。你深吸一口气，喉头滚动，仿佛吞咽着某种黏稠的液体，然后开始讲话。你向公民们问好，声音低沉而沙哑，仿佛从喉咙深处挤出来的，你解释说，尽管你深信自由城市的基本原则，但最近的事件迫使你修改了一些看法。旧世界从外部的攻击，以及最近自由之女从内部的袭击，已经证明需要某种永久性的、有组织的常备力量来保障公民群体的人身安全。你的话语中带着一种令人不安的紧迫感，仿佛每一句话都浸透着鲜血与恐惧，令人不寒而栗。`]);

			App.Events.addParagraph(text, [`你告诉他们，旧世界仍在继续恶化。你告诉他们，那些贫穷、患病、挨饿、肮脏的底层大众迟早会再次尝试入侵生态建筑。你告诉他们，这样一支部队对生意有好处，既能保障贸易路线，又能发动规模远超私人奴隶贸易公司的奴隶劫掠。最后，为了平息他们最大的恐惧，你告诉他们，你会亲自为这支部队提供资金支持。`]);

			App.Events.addParagraph(text, [`当你说话时，你仔细留意市民们通过通讯设备表达的意见。这些意见普遍积极——他们清楚地知道应该感谢谁，才能让他们继续生存并保持主导地位。你同时也留意着自己因奴隶的服侍而产生的兴奋感。你的一些小动作向市民们传达了正在发生的事情，而又不至于太过明显。Free Cities 的商务礼仪尊重在被微妙服侍的同时进行商务活动（而你在如此公开且重要的广播中这样做，也表明了你对此事的重视程度），但达到高潮则会被视为严重的纪律缺失。`]);

			App.Events.addParagraph(text, [
				`你终于结束了演讲，宣布自己为新成立的`,
				App.UI.DOM.makeTextBox(V.SF.Lower, (v) => {
					V.SF.Lower = v;
				})
			]);

			App.Events.addParagraph(text, [`你切断通讯系统的连接，阅读助理在你演讲的最后几秒发来的信息。经过与佣兵界几位重要人物的密谈，他们已经找到了一个合适的人选，负责这支新部队的日常指挥。你曾明确指示他们不要让你知道人选，以免你产生偏见。那人正站在你办公室的门外，等待着。`]);

			App.UI.DOM.appendNewElement("div", text, App.UI.DOM.link(
				"邀请他们进来",
				() => {
					const text1 = document.createElement("span");
					let r = [];
					r.push(`走进来的人物完全超出了你的预期，毕竟你之前与那些为自由城市穹顶业主效力的佣兵团体打交道时，所见到的都是一些满脸胡渣、身材魁梧的男人。他们大多是旧世界军队的退伍老兵，受够了那些腐朽的体制后转行做了私人佣兵。然而，此刻走进来的却是一个女人——她步伐缓慢却坚定，眼神中透着一股令人不寒而栗的冷意，仿佛早已看穿了你的一切。`);
					r.push(`她给你的印象是，她很可能：`);
					App.Events.addParagraph(text1, r);
					const temperamentMap = new Map([
						["kind", "Kind"],
						["cruel", "残忍且精神病态"],
						["brazen", "一个大胆的战争贩子"],
						["jaded", "Jaded"],
						["震惊", "Shell-shocked"],
					]);
					for (const [set, title] of temperamentMap) {
						App.UI.DOM.appendNewElement("div", text1, App.UI.DOM.link(
							title,
							() => {
								V.SF.Colonel.Core = set;

								const text2 = document.createElement("span");
								const {
									HeU,
									heU, himU, hisU, girlU
								} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");
								App.Events.addParagraph(text2, [
									`她很可能`,
									App.UI.DOM.makeElement("span", `${V.SF.Colonel.Core}.`, ["bold"])
								]);
								r.push(`她大步走进来，在你的书桌前停下，`);
								switch (V.SF.Colonel.Core) {
									case "kind":
										r.push(`轻松地咧嘴一笑，随意地敬了个礼。`);
										break;
									case "cruel":
										r.push(`她的双眼瞬间闪过一道凌厉的瞪视，随即又迅速柔和下来，变成那种想要你拥有之物的人的眼神。`);
										break;
									case "brazen":
										r.push(`利落地行了一个标准军礼，那是数十年艰苦服役刻进老兵骨子里的动作。`);
										break;
									default:
										r.push(`甚至懒得摆出大多数雇佣兵见新客户时常有的那副半军事做派（连敬礼都有）。`);
								}
								r.push(`她非常高，穿着标准女性战斗制服的裤子、靴子、手套和内衣背心。她裸露的手臂和上半身肌肉虬结，透过内衣背心薄如蝉翼的布料，你可以清晰地看到她腹部紧实的肌肉轮廓，以及她那小巧却挺立的乳房曲线，乳头处还镶嵌着你经验中熟悉的杠铃穿刺，金属在皮肤上泛着冷光。她的眼神锐利，充满智慧，正环顾你的办公室，目光掠过每一处奢华的装饰，眼神中流露出明显的赞赏。她的头发剃得极短，几乎贴近头皮，耳朵和鼻梁上布满粗大的穿刺，金属环在皮肤上闪烁着寒光。你可以清楚地看到她脸上一侧有三条又长又丑的伤疤，横跨在之前严重烧伤留下的斑驳组织上，伤疤狰狞可怖，仿佛是某种残酷的烙印；她裸露的手臂上布满了更小但同样触目惊心的伤疤和烧伤痕迹，皮肤粗糙，仿佛经历过无数场血腥的战斗。在见到你之前，她已经被彻底解除武装；腰间的手枪套空空如也，而她身上至少三个刀套也毫无武器，只留下冰冷的金属扣环在空气中静静等待。`);
								App.Events.addParagraph(text2, r);
								r = [];

								App.Events.addParagraph(text2, [`你将目光重新投向她的脸，她双臂交叉在胸前，紧紧压住自己的乳房，将那饱满的胸肉向上、向前推挤，丰满的乳晕在布料下若隐若现，仿佛要从衣物中挣脱出来。你已经看透了她的心思。鉴于佣兵社群普遍的父权性质，以及自由城邦中这种性质与高度性化生活方式的结合，她决定接受自己的处境，甚至主动迎合，以求在这充满支配与屈辱的环境中，换取一丝喘息的机会，而不是与之抗争。`]);

								r.push(`"那么，"她开口道，"你就是老板。"你请她坐下。"不了，谢谢，老板。再说，"她`);
								switch (V.SF.Colonel.Core) {
									case "kind":
										r.push(`playfully`);
										break;
									case "shell shocked":
										r.push(`uncomfortably`);
								}
								r.push(`指了指你桌下的奴隶，“你看起来有点忙。”她朝你对面的摄像头点了点头。“看了那场演讲。很不错。我听说你们这些疯子谈生意的时候还会`);
								if (V.PC.dick > 0) {
									r.push(`被吸吮,`);
								} else {
									r.push(`被吞食,`);
								}
								r.push(`但我从没见过谁真的这么做过。见鬼，你们大多数人根本不想和我这样的雇佣兵有太多牵扯。我通常都是远程接收指令。”`);
								switch (V.SF.Colonel.Core) {
									case "brazen":
									case "jaded":
										r.push(`她发出一声短促而粗暴的笑声，"但我想这能让你保持专注。不能让整个弧形建筑看到你射精。"`);
										break;
									case "kind":
										r.push(`她咧嘴一笑。“不过那种事其实不太困扰我。”`);
										break;
									case "cruel":
										r.push(`她皱起眉头。“客户那样似乎总是更开心。”`);
								}
								App.Events.addParagraph(text2, r);
								r = [];
								r.push(`她向前走近一步。“你的电脑助手之类的东西告诉我，你想让我给你一个惊喜，所以我想我会告诉你为什么你会想让我替你经营${V.SF.Lower}。我是个杀手，纯粹而`);
								if (V.SF.Colonel.Core === "cruel") {
									r.push(`简单，”她微笑着说，“而且`);
								} else {
									r.push(`简单，且`);
								}
								r.push(`你需要那个。我调查了你遭受的那些袭击。那些袭击简直肮脏透顶，简直令人作呕。我会确保那样的袭击再也不会发生。自由城市刚兴起时，我在外面当兵，手下管着大约一千人，我清楚地知道它们代表着未来。最终我当了逃兵，找到我能找到的第一支难民车队，我杀了那个愚蠢的护卫，把那些女孩拖出来，撕开她们的裙子，用匕首在她们大腿上刻下标记，然后把她们卖给了奴隶贩子。我用从那些女孩身上赚来的钱，买来了足够的装备，开始为像你这样的人杀人。我经营过自己的佣兵团，干得不错，直到有一天，我们试图对付一个更大的佣兵团，结果在那场血腥的战斗中，我的手下一个接一个地被砍倒，被割开喉咙，被剖开胸腔，直到最后，所有人都死了。`);
								switch (V.SF.Colonel.Core) {
									case "shell shocked":
										r.push(`她移开视线，陷入自己的回忆。足足过了一分钟她才重新开口。`);
										break;
									case "cruel":
										r.push(`她的笑容逐渐加深。`);
										break;
									default:
										r.push(`她停顿了片刻。`);
								}
								r.push(`“我加入过另一个大团伙，混到了二把手，后来出了岔子，我只好跑路。从那以后就一直单干，既当战士也做奴隶贩子。我懂自己的行当，也知道我能把这事做成。”`);

								App.Events.addParagraph(text2, r);
								r = [];
								r.push(`你感觉到高潮即将到来，举起一根手指。雇佣兵暂停下来，等你抓住奴隶的头`);
								if (V.PC.dick > 0) {
									r.push(`然后粗暴地强迫你的阴茎进入 ${canPenetrateThroat(V.PC) ? `down ${hisU} throat` : `into ${hisU} mouth`} 而你在高潮时。${HeU} 尽可能吞下 ${heU} 能给的`);
								} else {
									r.push(`紧紧夹住大腿，将 ${hisU} 的脸紧紧贴在你的阴道上，当你高潮时。当你释放 ${himU} 时，${heU} 拉`);
								}
								r.push(`离开，咳嗽着。`);

								App.Events.addParagraph(text2, r);
								r = [];
								if (V.SF.Colonel.Core === "shell shocked") {
									r.push(`佣兵再次移开视线，让${girlU}平静下来后才继续。`);
								} else {
									r.push(`佣兵又笑了。“我可能会习惯这种地方的。”`);
								}
								r.push(`她在办公室里挥了挥手。“我猜你想知道，为什么这种事我可以信任。”你没有纠正她。“我就知道。”她的态度缓和下来，你能察觉出一丝紧张。“我本可以说，我从不背叛客户，就这样，但这次不一样。外面越来越糟了。我相信你知道。”你朝她微微点头。“到现在为止，我已经有四次在半夜醒来，不得不杀掉`);
								if (V.SF.Colonel.Core === "shell shocked") {
									r.push(`someone."`);
								} else {
									r.push(`有人。其中两人是我带去睡觉的人。现在你甚至不能信任那些醉醺醺的混蛋了。`);
									switch (V.SF.Colonel.Core) {
										case "kind":
											r.push(`很遗憾，但这就是我们生活的世界。"`);
											break;
										case "cruel":
											r.push(`不过，谁不喜欢一次痛快的性交和刺入呢？"`);
											break;
										default:
											r.push(`但这有什么新鲜的？"`);
									}
								}

								App.Events.addParagraph(text2, r);
								r = [];
								if (V.SF.Colonel.Core === "jaded" || V.SF.Colonel.Core === "shell shocked") {
									r.push(`“事到如今我只会战斗，而这也让我活到了现在。`);
								} else {
									r.push(`"我喜欢战斗，但我想住在某个能让我从外面那种生活里放松下来的地方。`);
								}
								r.push(`你给我工作和安身之处，让我摆脱当雇佣兵的那种朝不保夕，真到了那一步，我会为你赴死。我保证我招募的人也会有同样的想法。再说，`);

								switch (V.SF.Colonel.Core) {
									case "brazen":
										r.push(`粉碎任何看向我们的敌人。"`);
										break;
									case "cruel": {
										r.push(`拥有自己的奴隶厩，可以随心所欲地虐待。一个惊恐的小奴隶${getNonlocalPronouns(V.seeDicks).noun}被锁在我的双腿之间，挣扎着呼吸？`);
										break;
									}
									default:
										r.push(`休假时一手拿着冰啤酒，面前摆着几行可卡因或一堆药片。"`);
								}
								r.push(`她的眼睛闪过一丝光芒。'听起来像是一个很好的 fucking 时间。'`);
								App.Events.addParagraph(text2, r);

								App.Events.addParagraph(text2, [`你很快决定她可以胜任。你在办公桌的控制台上敲了几个命令，给她分配了生态建筑高层的私人住所，并把她的第一笔津贴转入她的新账户。你还问她想要什么头衔。`]);

								App.Events.addParagraph(text2, [`标题？" 又是一声短促的笑声，带着几分轻蔑与挑逗。"我想我确实需要一个，毕竟我现在可是正儿八经的官方人员了。" 她低头看着你，眼神里透着一丝得意，似乎在打量你的反应。她思考了一会儿，手指轻轻敲着桌面，"我以前是个少校，现在转为自由职业者了，我想升个职。上校听起来不错。" 你在她的档案中记下这一点，笔尖几乎要戳破纸张。"你们这些人不通过做爱来签订合同吗？" 她嘴角微扬，声音带着几分挑衅，"你向她保证你们不会这么做，她又笑了起来，笑声像是刀刃划过你的神经。"很好。我从不跟老板做爱，这对生意不好。" 她突然转过身，露出背后那具结实而充满力量的躯体，仿佛在展示她的价值。"那么，我想我最好开始干活了。你的助手安排我在下层区域为Firebase基地分配了空间。我带了一些以前认识的几个小队的人来开始，但我保证，一旦我开始宣传，我们会迅速扩张。" 她的声音里透着不容置疑的自信，仿佛已经看到了自己在权力巅峰的模样。`]);
								App.UI.DOM.appendNewElement("div", text2, App.UI.DOM.link(
									"让她离开",
									() => {
										const text3 = document.createElement("span");
										let r = [];
										V.nextButton = "Continue";
										App.Utils.scheduleSidebarRefresh();

										App.Events.addParagraph(text3, [`她转身离去，你紧随其后把那名奴隶赶了出去。几分钟后，一声轻柔的提示音宣告收到一条消息。来自上校。`]);

										r.push(`嘿，老板，我还想提另一件事。你在演讲中说你会为${V.SF.Lower}买单。在我看来，这意味着它是你的，不管这里其他人怎么想。你让我做什么，我就做什么。我会确保部队按你的意愿行事。我以前为一些“好人”干过活，如果你想要，我也能干那种活。那很无聊，但可持续，而且我会让${V.SF.Lower}盈利，并使其良好地支撑起生态建筑。但如果你让我`);
										if (V.SF.Colonel.Core === "cruel") {
											r.push(`脱离控制`);
										} else {
											r.push(`做我该做的事`);
										}
										r.push(`把旧世界的任何抱怨都扔进垃圾桶，我保证会有钱财源源不断地流入你的金库，就算把我和我的弟兄们一路上揣进腰包的可观数目算进去也一样。用不了多久，你就会拥有一个帝国。`);
										if (V.mercenaries > 1) {
											r.push(`不管怎样，我不会碰你已经安排好的那些雇佣兵。我想你同时雇着两支不同的死亡小队，肯定有你的理由。`);
										}
										App.Events.addNode(text3, r, "p", "note");

										App.Events.addNode(text3, [`哦，最后一件事。我知道你和那些弧光区老板一样，在上面搞着某种宏大的社会实验，那是你自己的事，但如果你能让那些东西远离新兵营，我会很感激。我不太好去向潜在的招募对象开口，说他们应该来住进什么罗马公寓、埃及神庙、他妈的小日本茶室，或者我这辈子见过的其他什么疯狂玩意儿。他们都是些硬邦邦、不好惹的人，相信我，我凭经验就能告诉你，想改变这一点根本不可能。不过就像我说的，如果你愿意，我可以稍微约束他们一下。`], "p", "note");

										App.Events.addNode(text3, [`回头再聊，老板。`], "p", "note");

										App.UI.DOM.replace(text2, text3);
									}
								));

								App.UI.DOM.replace(text1, text2);
							}
						));
					}
					App.UI.DOM.replace(text, text1);
				}
			));
			return text;
		}
	}
};
