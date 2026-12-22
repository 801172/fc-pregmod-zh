App.Events.CMRESSLazyCat = class CMRESSLazyCat extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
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
		const {title} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];
		t.push(`当你在忙碌的工作日中穿梭于顶层公寓的各个房间，监督着你的奴隶，并处理着作为一座显赫生态建筑的所有者和主人必须时刻关注的无数琐碎事务时，一抹耀眼的 ${eventSlave.skin} 毛发猛然吸引了你的目光。你愣了一下，几乎不敢相信自己的眼睛，但当视线再次落在这片毛发上时，你立刻明白了—— ${eventSlave.slaveName} 正蜷缩成一团，缩在顶层公寓某个半隐秘的角落里，不知怎么地逃避了 ${his} 的职责，竟在工作日的正午时分，懒洋洋地趴在地上打起了盹，那柔软的毛发在她紧绷的肌肤上微微颤动，仿佛在挑衅你的目光。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`${eventSlave.slaveName}在房间${his}的小角落里轻轻打着鼾，${his}整个身体蜷成了一团紧实的毛茸茸的球。尽管${he}显然在违反纪律、逃避你的权威，但${he}睡着时${he}看起来有多可爱，实在难以否认。`);
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			canDoVaginal(eventSlave)
				? new App.Events.Result(`用令人脑震荡的阴道猛击唤醒${him}`, pSlamFuck, pussyVirginWarning())
				: new App.Events.Result(),
			canDoAnal(eventSlave)
				? new App.Events.Result(`用一记震脑的后入猛击把${him}弄醒`, bSlamFuck, analVirginWarning())
				: new App.Events.Result(),
			new App.Events.Result(`用一顿漫长而用力的打屁股来教${him}一些纪律`, spanking),
			new App.Events.Result(`好好训斥${him}一顿，然后让${him}回去工作`, scolding),
			new App.Events.Result(`这次就让${him}小睡一会儿吧`, letSleep),
		]);

		function pussyVirginWarning() {
			if (eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		function analVirginWarning() {
			if (eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function pSlamFuck() {
			t = [];
			t.push(`${PC.dick !== 0 ? "你的鸡巴已经在裤子里硬起来了," : "心怀恶意地从你的玩具收藏中拿起一根假阳具,"}，你抓住${eventSlave.slaveName}的${his}毛茸茸的头顶，把自己猛地压在${him}身上，将${his}的身体压在你身下，而那双腿因纯粹的震惊从蜷缩的毛球中猛地伸了出来。${canTalk(eventSlave) ? `${He} 被这粗鲁的惊醒弄得在你身下大声喵叫、翻滚挣扎，惊慌而又不满地拼命 ${his} lungs as you work ${his} 用空闲的那只手把下身衣物往下拉，露出 ${his}` : `${He} 被粗暴地弄醒，惊讶地踢蹬扭动着, ${his} muteness making ${him} unable to voice any further displeasure as you forcefully pull ${his} bottoms down just over to expose ${his}`}`);
			if (eventSlave.butt > 12) {
				t.push("巨大如沙发的毛茸茸臀瓣。");
			} else if (eventSlave.butt > 5) {
				t.push("巨大、圆润、毛茸茸的臀瓣。");
			} else if (eventSlave.butt > 2) {
				t.push("胖猫的屁股。");
			} else {
				t.push("瘦小猫咪的屁股。");
			}
			App.Events.addParagraph(node, t);
			t = [];
			t.push(`在震惊的猫还没来得及提出更多抱怨之前，你用力将手臂绕上${his}纤细的脖颈，感受到毛发在你皮肤上竖起，把${him}牢牢锁在勒颈中，对准位置，然后立刻以一次猛烈而沉重的撞击将${PC.dick !== 0 ? "your cock" : "the strapon"}猛地砸进猫${girl}柔软的屄穴里。在接下来的几分钟里，你像打桩机一样猛干这只无助小猫的屄穴，${he}在你的强壮前臂周围窒息般地呛咳着，${his}僵直的眼睛因缺氧和那根粗棒以闪电般的速度在${his}褶皱中进进出出而翻白到${his}脑袋里，你每次无情地将胯部撞向${his}臀部，都让${his} ${eventSlave.skin}毛色的臀瓣泛起波纹并发出响亮的拍打声。尽管${his}丝滑的毛发蹭在你身上感觉美妙极了，而且${his}的屄穴感觉更好，但这只抽搐的猫还是比你先高潮了，喷得你胯间到处都是，同时${his}猫一样的眼睛向上翻白，${his}舌头愚蠢地从${his}嘴里耷拉出来。最后，你自己的下身已经湿透，你${PC.dick !== 0 ? "cum deep and hard inside the catslut's pussy" : "achieve a powerful, mind-fogging orgasm yourself"}，把自己抽出来，满足地站起身。你低头短暂地看了一眼摊开躺在地上的${eventSlave.slaveName}，${his}尾巴直直竖在空中，${his} <span class="devotion inc">屄穴滴着口水，在地板上漏成一滩水洼</span>，${his}臀瓣被撞得太狠，你能看到它们在毛发间泛着红光，你随口提醒${him}不要在工作时打盹，然后继续你这一天剩下的时间。`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.devotion += 4;
			seX(eventSlave, "vaginal", V.PC, "penetrative");
			if (canPenetrate(PC)) {
				tryKnockMeUp(eventSlave, 40, 0, PC);
			}
			return t;
		}

		function bSlamFuck() {
			t = [];
			t.push(`${PC.dick !== 0 ? "你的鸡巴已经在裤子里硬起来了," : "心怀恶意地从你的玩具收藏中拿起一根假阳具,"}，你抓住${eventSlave.slaveName}的${his}毛茸茸的头顶，把自己猛地压在${him}身上，将${his}的身体压在你身下，而那双腿因纯粹的震惊从蜷缩的毛球中猛地伸了出来。${canTalk(eventSlave) ? `${He} 被这粗鲁的惊醒弄得在你身下大声喵叫、翻滚挣扎，惊慌而又不满地拼命 ${his} lungs as you work ${his} 用空闲的那只手把下身衣物往下拉，露出 ${his}` : `${He} 被粗暴地弄醒，惊讶地踢蹬扭动着, ${his} muteness making ${him} unable to voice any further displeasure as you forcefully pull ${his} bottoms down just over to expose ${his}`}`);
			if (eventSlave.butt > 12) {
				t.push("巨大如沙发的毛茸茸臀瓣。");
			} else if (eventSlave.butt > 5) {
				t.push("巨大、圆润、毛茸茸的臀瓣。");
			} else if (eventSlave.butt > 2) {
				t.push("胖猫的屁股。");
			} else {
				t.push("瘦小猫咪的屁股。");
			}
			App.Events.addParagraph(node, t);
			t = [];
			t.push(`在震惊的猫来得及提出更多抱怨之前，你用力将手臂缠上${his}纤细的脖子，感到毛发在皮肤上竖起，用牢固的锁喉扣住${him}，对准位置，立刻将${PC.dick !== 0 ? "your cock" : "the strapon"}以粗暴的动作猛地撞进猫${girl}圆润毛茸茸的屁股，强行挤过可怜小猫括约肌的任何抵抗。接下来几分钟里，你像打桩机一样猛干无助小猫的肛门，${he}在你有力的前臂周围窒息般呛咳、喘鸣，${his}瞪直的眼睛向上翻进${his}的头部，这是缺氧与粗大的肉棒以闪电般的速度在${his}的褶皱中猛力进出共同造成的，你每一次无情地挺胯撞向${his}的臀部，都让${his} ${eventSlave.skin}毛色的臀瓣颤动并发出响亮的拍击声。尽管${his}丝滑的毛发蹭在身上感觉极好，${his}的屁股感觉更棒，但这只抽搐的猫还是先你一步高潮了，`);
			if (eventSlave.dick > 0) {
				t.push(`${his}敏感的阴茎绝望而无力地把精液喷在地上，而你正深深插入${his}毛茸茸的屁股，${his}尖尖的耳朵在${his}头顶疯狂抽动。`);
			} else {
				t.push(`在${his}猫般的眼睛上翻、${his}舌头傻乎乎地从${his}嘴里耷拉出来时，喷得你胯间到处都是。`);
			}
			t.push(`最后，你自己的下半身已经湿透，你${PC.dick !== 0 ? "finish explosively up the catslut's furry ass" : "achieve a powerful, mind-fogging orgasm yourself"}，抽身而出，心满意足地站起来。你低头匆匆看了一眼${eventSlave.slaveName}，摊在地上，${his}尾巴笔直地竖在空中，${his} <span class="devotion inc">屁股颤抖不已 </span>，${his}臀瓣被撞得如此之狠，隔着皮毛都能看见它们泛红，你随口提醒${him}不要在上班时打盹，然后继续过完这一天。`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.devotion += 4;
			seX(eventSlave, "anal", V.PC, "penetrative");
			return t;
		}

		function spanking() {
			t = [];

			t.push(`你抓住打盹毛球的一只尖耳朵，那蜷成一团的东西猛地弹成一只受惊的猫${girl}，同时你抓着${his}耳朵把${him}往上一提。那毛茸茸的附肢在你手里抽动扭动，仿佛想要挣脱，你几乎是把这只刚醒来的猫拖到了办公桌前；${his}的一只眼睛——就是你正拽着耳朵的那只——紧紧闭着，疼得直眯，同时${he} ${canTalk(eventSlave) ? `呜咽着喵喵叫，抱怨着敏感 ${his} ears` : `weakly scratches at your arm, ${his} 睁开的一只眼睛向你投来乞求的目光,`}你完全无视了这一点，径直走到办公桌前，把扭动挣扎的小猫拉到你膝上，然后花了一点时间把她的下装往上拽到她臀后，给这只无助的猫来了一记痛苦的、几乎把屁股劈开的勒裆，同时你把头凑近她的耳朵，好让她明白你的意思。`);
			App.Events.addParagraph(node, t);
			t = [];
			t.push(`“你真以为没人会注意到你大白天在睡觉？”你几乎是嘶声说道，把${eventSlave.slaveName}的下装粗暴地往上勒进${his}的屁股里，多持续了几秒，让${him}呜咽扭动，然后才猛地扯下，露出${his}`);
			if (eventSlave.butt > 12) {
				t.push("巨大如沙发的毛茸茸臀瓣");
			} else if (eventSlave.butt > 5) {
				t.push("巨大、圆润、毛茸茸的臀瓣");
			} else if (eventSlave.butt > 2) {
				t.push("肥胖的猫屁股");
			} else {
				t.push("纤细的猫尾部");
			}
			t.push(`然后立刻一记有力的、张开手掌的巴掌狠狠扇在${his}的右臀瓣上。这一记重拍穿透毛发，疼得${his}的尾巴猛地向上翘起，${his}圆翘的屁股颤动着，耳朵因疼痛而竖起。还没等${he}发出抗议的尖叫或对那尖锐的刺痛作出反应，你又落下第二巴掌，接着是第三巴掌，响亮的拍打声在房间里回荡，你狠狠地打着这只被按住的小猫。在接下来的十分钟里，你把这只好吃懒做的猫${girl}的毛茸茸屁股彻底打肿，打出了有节奏的惩罚，打得这只毛茸茸的婊子抽泣不止，${his}的屁股被打得如此之惨，即使隔着${his} ${eventSlave.skin}的毛发，也能看到它泛着痛苦而诱人的樱桃红。你刚一松开被按住的猫并告诉${him}${he}可以离开了，${he}就立刻从你膝上跳了下来，`);
			if (eventSlave.fetish === "masochist") {
				t.push(`转过身，泪水自由地滚落${his}的脸颊，仿佛要炫耀你把${his}的臀瓣打得多么通红，扭了扭${his}挨过打的屁股，然后微笑。`);
				if (canTalk(eventSlave)) {
					t.push(
						App.UI.DOM.combineNodes(
							`"`,
							App.UI.DOM.makeElement("span", Spoken(eventSlave, `谢、谢谢您把我揍了一顿，`), ["devotion", "inc"])
						),
						Spoken(eventSlave, `${title}。我保证，我、我以后上班再也不打瞌睡了。"`),
						`当受虐猫咪龇牙咧嘴地把${his}的裤子上提到${his}红通通的毛茸茸屁股上时，那声音听起来不太真实，`
					);
				} else {
					t.push(`比出一个<span class="devotion inc">心形符号</span>，用的是${his}的手，并把它按在${his}火热的屁股上，使其看起来发红，`);
				}
				eventSlave.devotion += 4;
			}
			t.push(`随后匆匆跑去照料${his} <span class="trust dec">淤青发红的臀瓣。</span>`);
			App.Events.addParagraph(node, t);
			t = [];

			eventSlave.trust -= 3;
			return t;
		}

		function scolding() {
			let t = [];
			t.push(`你用力摇醒了${eventSlave.slaveName}，看着${he}打了个哈欠，随即意识到你正居高临下地站在${him}面前，然后惊恐地尖叫一声，慌忙散开就位。你把${him}狠狠地骂了一顿，冲这只懒猫大吼${his}作为奴隶的责任和义务，还说你有权为这种过错揍${his}的屁股，甚至做出更狠的惩罚。虽然在你训斥${him}时${his}的耳朵向两边耷拉下来，但${he}显然<span class="trust inc">深深松了一口气</span>，因为这次${he}只是被骂了一顿，而没有受到更糟的惩罚；你刚一放开${him}，${him}就赶紧溜回去干活了。`);
			eventSlave.trust += 2;
			return t;
		}

		function letSleep() {
			return `算了，你还有更大的问题要处理，而且说实话，这只睡着的小毛球还挺可爱的。你又多看了几秒，${he}安然地打着盹，蜷成一个紧实的球，${his}的腿和手臂都藏在${his}毛茸茸的身体下，然后你继续忙自己的事。大约二十分钟后，你在监控摄像头上看到${eventSlave.slaveName}从${his}的小睡中醒来，打着哈欠伸展开${his}的四肢，然后若无其事地走回去干活，完全不知道你发现了${his}的“秘密”睡觉地点。天哪，${he}真是懒。`;
		}
	}
};
