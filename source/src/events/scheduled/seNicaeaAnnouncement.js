App.Events.SENicaeaAnnouncement = class SENicaeaAnnouncement extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.nicaea.held !== 1,
			() => FutureSocieties.isActive('FSChattelReligionist'),
			() => V.arcologies[0].FSChattelReligionist >= V.FSLockinLevel,
			() => V.nicaea.announced !== 1,
			() => V.nicaea.eventWeek !== V.week
		];
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";
		V.nicaea.announced = 1;
		V.nicaea.preparation = 1;
		V.nicaea.involvement = 0;
		V.nicaea.power = 1;
		V.nicaea.eventWeek = V.week;
		V.nicaea.name = `${App.Data.ArcologyNames.ChattelReligionist.random()}议会`;
		let advocate;
		if (V.PC.title === 1) {
			advocate = "male";
		} else if (V.PC.dick !== 0) {
			advocate = "futa";
		} else {
			advocate = "female";
		}
		App.Events.addParagraph(node, [`宗教充满政治。`]);

		App.Events.addParagraph(node, [`畜奴宗教这一信仰从一开始就注定极具争议。它借用的一些旧世界信仰从一开始就斥之为罪孽，往坏了说则是异端，此后一直对它进行软弱无力的抵制。旧世界的世俗机构也带着一种可预见的轻蔑与恐惧看待它。然而近来，这个年轻的信仰首次开始患上新宗教的另一种常见弊病：内部分歧。究竟谁才算畜奴宗教信徒？该信仰没有管理机构，没有标准圣典，也没有共同持守的信条。到目前为止，任何奴隶主都可以通过采用一些经改编以适应当代奴隶制的旧世界宗教套路，并自称畜奴宗教信徒，来把自己定义为畜奴宗教信徒。仅此而已。这种松散而包容的基础往往是一种优势。它吸引了自由城市奴隶主中的许多潜在皈依者，而且当没有规则可供争夺时，内部争端也很难形成。`]);

		r.push(`然而，一些著名的畜奴宗教信徒现在主张，畜奴宗教主义能够也应该做得更多。你正通过视频通话与这样一位倡导者交谈。“畜奴宗教主义可以真正伟大，”`);
		if (advocate === "male") {
			r.push(`he`);
		} else {
			r.push(`she`);
		}
		r.push(`激烈地争论道。"现在不是。没有最低限度的团结和方向，我们永远一事无成。装模作样的东西太多，传教般的热情太少。"`);
		if (advocate === "male") {
			r.push(`He`);
		} else {
			r.push(`她`);
		}
		r.push(`转动镜头，让你看到这番景象`);
		if (advocate === "male") {
			r.push(`从他的办公桌前。他并不是一个弧形建筑的拥有者，但他经营着一家非常成功的奴隶妓院连锁店。他的成功很大程度上归功于他如何将信仰灌输给他的妓女们。在他打电话给你时，桌前跪着几个赤裸的女性。她们正大声祈祷，希望上帝今天能赐予她们许多顾客，这样她们就能以良好的利润来荣耀她们的主人。"这已经很好了，"他满意地说，"但如果我们齐心协力，总有一天，全世界的每个女性都可能明白，唯有接受纯洁、顺从的角色，才是通往天堂的唯一道路。"他`);
		} else if (advocate === "futa") {
			r.push(`沿着她赤裸的胸部滑下。她正躺在一堆垫子上，一个奴隶跪在她身上，骑着她的阴茎。奴隶的头部和肩膀披着宗教服饰，脸上带着最极致的愉悦表情，她上下冲撞着，骑在主人的阴茎上。奴隶达到高潮，喜悦的泪水顺着她的脸颊流下，她给自己戴上了一条珍珠项链。"这已经很好了，"你的对话者满意地说，"但如果我们齐心协力，我们可以通过传播享乐主义的福音，在地球上创造天堂。" 她`);
		} else {
			r.push(`从她坐着的地方看去。在昏暗的房间另一端，有一个祭坛，从上方被照亮。一个年轻女孩被绑在上面，赤裸着身体。她看起来似乎刚刚满十八岁。一名穿着宗教服饰的奴隶正在熟练地对她进行口交；她达到高潮，一边尖叫，一边充满宗教狂热。另一名奴隶扶她起来，给她穿上类似的衣物，一群奴隶围绕着她们的新姐妹，亲吻她、抚摸她并祈祷。"这很好，"你的对话者满意地说，"但如果我们齐心协力，这种美丽的性纯洁就能传播到几个弧形城市之外。"她`);
		}
		r.push(`直入正题。“我们需要有人召集一次会议，为信仰奠定坚实的基础。我们需要一部信条，作为虔诚奴隶主团结一致的必要条件。你是世界上最杰出的畜奴宗教生态建筑所有者之一。肯定没有人能排在你前面。我已经和我们的同教者谈过，那些没有沉迷于无政府状态的人委派我来请你召集并主持一次会议，以确立信条。如果你不愿意，我们会另找他人。”`);
		App.Events.addParagraph(node, r);

		App.Events.addParagraph(node, [`主办一个新宗教的首次教务会议将耗资巨大且耗时长久，但这会赋予你相当大的权力来影响其结果。然而，如果你拒绝，会议将在别处举行，你无法参与，而且很可能会使这一发展中的信仰分裂。公开反对很可能会削弱其影响力，使畜奴宗教主义基本维持现状，并让信徒在多年内对再次尝试心存偏见。`]);

		App.Events.addResponses(node, [
			new App.Events.Result(`Host the council`, host, `这将花费${cashFormat(10000)}，而影响结果很可能需要进一步投资`),
			new App.Events.Result(`Oppose the council`, oppose),
			new App.Events.Result(`Ignore the council`, ignore),
		]);

		function host() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你同意主办议会。`);
			if (advocate === "male") {
				r.push(`"我期待着," 传教士嫖客说道。然后他命令那些在他桌前祈祷的妓女献出她们的洞穴，并结束了通话。`);
			} else if (advocate === "futa") {
				r.push(`"令人愉快，"虔诚的支配型阴茎女孩说道，并在结束通话前用精液填满了她的奴隶。`);
			} else {
				r.push(`“太好了，”那位传教的女奴隶主说道。她命令刚完成献祭仪式的奴隶走近她，然后挂断了通话。`);
			}
			r.push(`你有大量的工作要做，而且时间并不多。你立即拨出一笔可观的款项，作为活动本身的初始预算。关于议会，你需要做出的第一个重大决定是邀请谁。作为奴役宗教主义最杰出的人物之一，你很清楚必须把哪些人纳入进来，才能确保议会的协议具有尽可能大的分量；${V.assistant.name}立即开始整理潜在与会者的背景信息，以进一步协助你。`);
			V.nicaea.involvement = 1;
			V.nicaea.power += 1;
			V.nicaea.influence = 1;
			V.nicaea.name = `${V.arcologies[0].name} 议会`;
			cashX(-10000, "event");

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function oppose() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你拒绝了，表示你认为畜奴宗教主义最好保持目前这种分散形式。“我尊重你的立场，”说道`);
			if (advocate === "male") {
				r.push(`传教的妓女，"不过我认为你有些短视。" 神圣的妓女们听到主人语气中的话，显得有些恐惧，随着他结束通话。`);
			} else if (advocate === "futa") {
				r.push(`阴茎女孩传教士，"但我后悔了。"她开始将她的阴茎插入奴隶体内，把她的沮丧情绪发泄在可怜的性玩具身上，然后结束了通话。`);
			} else {
				r.push(`作为传教士般的女奴隶主，她说："尽管我必须反对它。" 她命令新受洗的奴隶因这种反向行为而受鞭刑作为惩罚，并结束了通话。`);
			}
			r.push(`你公开宣布反对计划中的会议，利用自己在这个正在发展的宗教中的可观影响力表明立场。你的论点以新信仰的语言包装，强调它对任何愿意体验性奴役这一神圣制度的人——无论是奴隶还是奴隶主——都抱持欢迎和开放的态度。你在辩论中的力度与活力<span class="green">提升了你的声望，</span>并帮助促使其他显要的畜奴宗教信徒不再参加该会议。目前尚不清楚，一个被削弱的会议是否还能召开并办成什么事，或者你是否已成功阻止这个想法凝聚成形。你得继续努力，并至少等待一周，看看这场争议会带来什么结果。`);
			V.nicaea.involvement = -1;
			repX(5000, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function ignore() {
			V.nicaea.preparation = 0;
			return `你礼貌地给出一个不置可否的回答，指示 ${V.assistant.name} 今后有关此事的来电一律挡回去，然后不再多想这件事。`;
		}
	}
};
