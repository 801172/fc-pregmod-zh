App.Events.CMRESSSpoiledCat = class CMRESSSpoiledCat extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => FutureSocieties.isActive('FSEgyptianRevivalist')
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.assignment === Job.PUBLIC || s.assignment === Job.WHORE,
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				canMove,
				s => s.race === "catgirl",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, girl
		} = getPronouns(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push(`猫女奴隶为你的埃及复兴主义社会带来了那种只有当你真能跪在女神脚边，用嘴唇亲吻她那丰腴臀部时才可能出现的宗教复兴热潮。生态建筑以各种令人着迷的文化和宗教仪式回应了猫女的公开露面。猫女极为罕见，这意味着那少数经常在公众场合现身的猫女，会受到无数人狂热的关注与宠爱，仅仅因为她们那猫科的特征，与古埃及女神那修长的尾巴、丰满的臀部和性感的猫耳惊人地相似。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`尽管新宗教和文化节日以及表演中展示的新猫女——更常见的是她们丰满的猫耳、隆起的猫乳、紧绷的猫臀和毛茸茸的尾巴——既富有创意又令人娱乐，但公众对猫女的狂热崇拜和近乎宗教式的爱戴却对这些自恋的猫咪造成了极大的负面影响。特别是${eventSlave.slaveName}，最近频繁出现在公众视野中，既是为了完成${his}的工作，也是为了安抚公众对剧场中猫咪的关注，甚至不惜在舞台上被观众舔舐、抚摸、踩踏、撕扯和玩弄。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`经常被爱慕的公众称为女神、收到礼物和赞美，显然已经开始让 ${his} 飘飘然了。${He} 在顶层公寓里趾高气扬地走来走去，带着 ${his} 那些小“贡品”懒洋洋地躺着，甚至经常让其他女孩为 ${him} 做点小事，仿佛 ${he} 在等级中高人一等。也许是时候挫一挫 ${eventSlave.slaveName} 那毛茸茸屁股的傲气了。另一方面，鼓励优待猫奴隶无疑有助于向公众推广埃及文化价值观……`);
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`公开狠狠打 ${him} 的屁股`, spanking),
			new App.Events.Result(`鼓励${his}特殊待遇`, goddess),
			new App.Events.Result(`让 ${him} 继续在公共场合扮演“女神”，但确保 ${he} 知道 ${he} 的位置——在你的 ${PC.dick !== 0 ? "dick" : "cunt"} 下面`, godMe),
		]);

		function spanking() {
			t = [];

			t.push(`你决定用久经考验的方法——把${his}的屁股打红——来纠正${eventSlave.slaveName}那点小傲慢。你告诉那只看起来得意洋洋的猫${girl}，今天你要和${him}去广场散步，这立刻让${him}兴奋起来，因为有机会在又一个小节日或表演上露面。然而，到了那里之后，在熙熙攘攘的日常人群中，你命令那只看起来高兴的猫脱下${his}的裤子，趴到你的膝盖上。${his}脸上的笑容迅速消失。犹豫片刻后，意识到即将发生什么，那只猫${girl}的尖耳朵垂到两边，${he}非常缓慢地褪下${his}下装，以${his}光裸的屁股暴露在公众面前的姿势趴到你的膝盖上。${He}嘟囔着抱怨“别把我的名声毁得太厉害”，你回应${his}光裸的臀瓣一记重拍。在人群围观下，你把${eventSlave.slaveName}毛茸茸的屁股彻底打肿，这位公众眼中的小猫“女神”喵呜着扭动，${his}的屁股被打得通红，你几乎能透过${his}的毛发看到臀瓣发亮。最后，等你把这只抽抽搭搭的猫打得几乎发紫，你让${him}站起来，面向远离人群的方向，捂住${his}被打的臀瓣，并为${his}的“得意行为”道歉。`);
			App.Events.addParagraph(node, t);
			t = [];
			if (eventSlave.fetish === "masochist") {
				t.push(`那个可怜的受虐小猫几乎<span class="devotion inc">口水横流，充满兴奋</span>，当你命令${him}把${his}毛茸茸的屁股重新挪到你身边时，即使她泪流满面也照做不误。`);
				eventSlave.devotion += 5;
			}
			if (eventSlave.fetish === "humiliation") {
				t.push(`当人群围观一位女神的${his}毛茸茸屁股被无情痛打时，彻底沉迷于羞辱的<span class="devotion inc">颤抖着</span>。`);
				eventSlave.devotion += 5;
			}
			t.push(`在你对 ${his} 的公开道歉感到满意后，那只<span class="trust dec">抽抽噎噎</span>的猫${girl} 小跑回你身边，把 ${his} 的下装拉回去，盖住 ${his} 出乎意料挨了打的臀瓣。公众<span class="red">不赞成</span>如此残忍地对待神圣偶像，尽管他们或许很享受看着 ${his} 的屁股被打得破皮。`);
			App.Events.addParagraph(node, t);
			t = [];
			repX(-500, "event", eventSlave);
			eventSlave.trust -= 10;
			return t;
		}

		function goddess() {
			let t = [];
			t.push(`你决定，继续让人们把 ${eventSlave.slaveName} 当作小女神来对待大概也没什么坏处。毕竟，${he} 并没有用这些角色扮演来挑战你的权威，而且这还挺可爱的。就 ${his} 这一边来说，${eventSlave.slaveName} 非常<span class="devotion inc">乐意</span>继续扮演古埃及神祇，而且这种崇拜式的对待显然也让 ${him} 更加<span class="trust inc">自信</span>了。几天后，你看到 ${eventSlave.slaveName} 在工作时身穿全套埃及华服，两名市民跪在 ${him} 身后，一边隔着丝绸亲吻 ${his} 毛茸茸的臀瓣，一边对这位“女神”赞不绝口。${eventSlave.slaveName} 向你挥手，显然<span class="lightcoral">很享受这种支配。</span>你的生态建筑中那些更顺从——也更虔诚——的市民似乎也<span class="green">很享受这一切。</span>`);
			eventSlave.trust += 10;
			eventSlave.devotion += 10;
			eventSlave.fetishStrength = 10;
			eventSlave.fetish = "dom";
			eventSlave.fetishKnown = 1;
			repX(750, "event", eventSlave);
			return t;
		}

		function godMe() {
			t = [];
			t.push(`你把${eventSlave.slaveName}叫到办公室，没有解释任何原因，就告诉${him}开始为你服务${PC.dick !== 0 ? "cock" : "cunt"}。那只猫奴似乎有些惊讶，但没有抗议，跪下开始帮你把裤子拉开。当${he}的`);
			if (PC.dick !== 0) {
				if (canPenetrateThroat(V.PC)) {
					t.push(`设法把你的鸡巴塞进${his}的喉咙，`);
				} else {
					t.push(`把你的阴茎含入${his}口中，`);
				}
			} else {
				t.push(`已经吃得你很舒服，用${his}粗糙的猫舌舔着你的阴道，`);
			}
			t.push(`你告知${him}，${he}最近表现得有点过于自鸣得意了，${he}需要被提醒一下${his}自己的位置。你单手抓住猫${girl}柔软的毛发，将${him}紧紧向前拉，`);
			if (PC.dick !== 0) {
				if (canPenetrateThroat(V.PC)) {
					t.push(`把 ${him} 深深埋进你的阴茎，${he} 不得不张大 ${his} 的嘴，以免被 ${his} 的獠牙刺到，`);
				} else {
					t.push(`把${his}的鼻子压在你的胯部，${his}的舌头卷住你的阴茎，`);
				}
			} else {
				t.push(`用${his}的舌头深埋进你的阴道，将${his}的鼻子压平在你的胯部，`);
			}
			t.push(`迫使${him}用一双又大又圆、略显僵滞的猫眼抬头看着你，${his}的嘴则一心服侍着你的下体。你告诉${him}，无论公众如何奉承${his}，${he}永远都只是趴在你${PC.dick !== 0 ? "dick" : "pussy"}下喵喵叫的小奴隶。这名奴隶${girl}热情地点着头，你松开${his}的头，让${him}用一场<span class="devotion inc">激烈的口交</span>为你收尾。接下来的一周里，公众继续将关注与<span class ="green">爱意</span>倾注在那位面向公众的猫${girl}身上，但你只要稍有示意，${he}便会摇着${his}毛茸茸的屁股退回来，卑微而奴性地讨好你。`);
			eventSlave.devotion += 15;
			repX(400, "event", eventSlave);
			return t;
		}
	}
};
