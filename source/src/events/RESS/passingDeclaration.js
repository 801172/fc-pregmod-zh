App.Events.RESSPassingDeclaration = class RESSPassingDeclaration extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				s => s.devotion > 50,
				s => s.trust > 50,
				s => s.health.condition > 90,
				s => s.muscles > 5,
				s => s.weight >= -30,
				s => s.weight <= 30,
				s => s.health.tired <= 30
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {say, title: Master} = getEnunciation(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;
		let fcs = App.Entity.facilities;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push("当你在办公室中操控着你的帝国时，一群奴隶源源不断地在门前经过。透明的玻璃墙让你能清楚地看到他们的每一个动作，而你天生就拥有任何你认为吸引你的东西，因此那些经过的奴隶总是不由自主地吸引着你的目光。比如今天早上，你注意到");
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`几乎要弹跳着映入眼帘。${He}体格健美，体重健康，`);
		if (eventSlave.belly >= 10000) {
			if (eventSlave.bellyPreg >= 3000) {
				t.push(`怀孕严重，`);
			} else if (eventSlave.bellyImplant >= 3000) {
				t.push(`尽管${his}有${belly}个假孕肚，`);
			} else {
				t.push(`完全装满了${eventSlave.inflationType}，`);
			}
		}
		if (eventSlave.physicalAge > 35) {
			t.push(`并接受着如此优良的现代医疗护理，以至于尽管${his}年事已高，${he}仍有着青少年的活力。`);
		} else if (eventSlave.physicalAge > 19) {
			t.push(`充满青春与活力，得益于现代医学的奇迹，身体真正处于完美健康状态。`);
		} else if (eventSlave.physicalAge > 12) {
			t.push(`而且还是个青少年，更不用说${he}归功于现代医学奇迹的完美健康。`);
		} else {
			t.push(`而且有点${girl}，更不用说${he}因现代医学奇迹而拥有的完美健康。`);
		}
		if (eventSlave.energy > 95) {
			t.push(`除了${his}荒谬的性欲之外，`);
		} else if (eventSlave.energy > 40) {
			t.push(`除了${his}非常健康的性欲之外，`);
		} else {
			t.push(`尽管 ${his} 的性欲平平，`);
		}
		t.push(`${he}精力充沛。${He}半跑半跳地穿过走廊，当${he}在门口感觉到你的目光时放慢脚步。${he}没有停下，转过头迎上你的视线，信任地眨了眨眼，脱口而出："${Spoken(eventSlave, `Hi ${Master}! Love you!`)}" 然后 ${he} 继续 ${his} 欢乐的旅程。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`今天有人是个快乐的${desc}。`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`跟随${him}`, follow),
			new App.Events.Result(`玩弄${him}`, play),
			new App.Events.Result(`惩罚${him}`, punish)
		]);

		function follow() {
			t = [];

			t.push(`${His}那纯粹的“生活乐趣”令人无法抗拒，也确实把你引出了办公室。你并不慢，而且当然知道${he}要去哪里，所以很快就追了上去。${He}像一个忠实的性奴那样，用审慎打量的目光看了你一眼，像是在确认${his}主人现在是否想操${him}，并正确地判断出那不是你的意图，至少此时此刻不是。于是，你继续朝${he}原本要走的方向走去，${he}跟在后面。“${Master}，”${he} ${say}犹豫地说，“我希望我这样做是可以的。”你向${him}保证这没问题。“谢谢你，${Master}，”${he}笑容满面，像个傻瓜一样咧嘴笑着。你对着${his}那富有感染力的生活热情微笑，问${him}为什么${he}今天早上这么开心。${He}一时显得${eventSlave.intelligence + eventSlave.intelligenceImplant > 50 ? `一脸困惑，对于一个像这样聪明的奴隶来说并不常见 ${him}` : "perplexed"}.`);
			t.push(`"${Spoken(eventSlave, `I don't know! 我今天早上刚醒来，感觉真的非常非常好。 ${eventSlave.intelligence + eventSlave.intelligenceImplant > 50 ? `我相信，我能受益于极其先进的医疗这一点肯定与此有关; thank you very much for that, ${Master}. 除此之外，` : ""} I just feel happy.`)}" 这对……来说肯定算得上是某种里程碑 ${him}, 以及对你，或许对整个奴隶制而言: if ${he} can be this pleased with life, something must be going right. You walk ${him} to where ${he}'s going`);
			switch (eventSlave.assignment) {
				case "whore":
					t.push(`(arcology'更漂亮的街道之一，在那里${he}'ll spend the day selling ${his}身体，`);
					break;
				case "serve the public":
					t.push(`(one of the arcology'更漂亮的街道，在那里${he}'你会花一整天与市民调情，并与任何愿意的人发生性关系),`);
					break;
				case "work a glory hole":
					t.push(`(墙挂装置，将呈现 ${him} 整天成为鸡巴的无助目标),`);
					break;
				case "get milked":
					t.push(`(${his}最喜欢的挤奶工在顶层公寓),`);
					break;
				case "take classes":
					t.push(`(一个带触摸屏的安静区域，在那里 ${he} 可以复习奴隶礼仪课的材料 ${he}'s working on),`);
					break;
				case "please you":
					t.push(`(衣柜，其中 ${he}'ll会在今天余下的时间里先穿好衣服，再来伺候你),`);
					break;
				case "be a subordinate slave":
					t.push(`(奴隶的居住区${he}'s been assigned to serve),`);
					break;
				case "work as a servant":
				case "be a servant":
					t.push(`(存放清洁用品的壁橱 ${he}'ll今天用来给顶层公寓除尘和抛光),`);
					break;
				case "work as a nanny":
					t.push(`(${V.nurseryName}，在那里 ${he} is tending to the children),`);
					break;
				case "stay confined":
					t.push(`(${his} 单元格，`);
					break;
				case "guard you":
					t.push(`(武器库，其中 ${his}武器会被保留),`);
					break;
				case "be your Head Girl":
					t.push(`(需要你的女主管亲自指导的奴隶的工作地点),`);
					break;
				case "recruit girls":
					t.push(`(摄像机站 ${he} 用来让旧世界的人相信成为你的奴隶是个好主意),`);
					break;
				case "serve in the master suite":
					t.push(`(你的卧室，其中 ${he}将准备好 ${himself}以备后用),`);
					break;
				case "be the DJ":
					t.push(`(的背面 ${V.clubName} where ${he}决定当天的播放列表),`);
					break;
				case "be the Attendant":
					t.push(`(the back of ${V.spaName}, where ${he}'会决定今天最完美的配方's baths),`);
					break;
				case "be the Madam":
					t.push(`(${his}办公室在 ${V.brothelName}, where ${he}'ll decide the slaves on display),`);
					break;
				case "be the Schoolteacher":
					t.push(`(${his} office in ${V.schoolroomName}, where ${he}'今天将决定's lesson),`);
					break;
				case "be the Stewardess":
					t.push(`(${his} office in ${App.Entity.facilities.servantsQuarters.name}, where ${he}'今天分发's tasks),`);
					break;
				case "be the Milkmaid":
					t.push(`(${V.dairyName}, to check on the cattle),`);
					break;
				case "be the Farmer":
					t.push(`(${V.farmyardName}, to tend to the crops),`);
					break;
				case "be the Wardeness":
					t.push(`(${fcs.cellblock.name}, 以监督囚犯),`);
					break;
				case "be your Concubine":
					t.push(`(your bed),`);
					break;
				case "be the Nurse":
					t.push(`(${V.clinicName}, to check on the patients),`);
					break;
				case "be the Matron":
					t.push(`(${V.nurseryName}, where ${he}（管理孩子和保姆），`);
					break;
				case "live with your Head Girl":
					break;
				default:
					t.push(`(a waiting area for further assignment),`);
			}
			t.push(`并且当你到达那里时， ${he} 在你脸颊上轻吻了一下。 ${eventSlave.height < 170 ? `The short ${desc} 得踮起脚尖才够得着。` : ""} <span class="hotpink">"${Spoken(eventSlave, "I really do love you")},</span> ${Master}," ${he} ${say}s, ${canSee(eventSlave) ? `${App.Desc.eyesColor(eventSlave)} shining` : "脸上满是喜悦"}.`);

			eventSlave.devotion += 5;
			return t;
		}

		function play() {
			t = [];

			t.push(`你不是奴隶，所以你可以'无法通过直接共情理解${his}的内在运作。但根据你的经验，快速的高潮总能让一天变得更好。你'不慢，而且你当然知道哪里 ${he}正在走，所以你悄悄地追上 ${him}蹑手蹑脚地和`);
			if (eventSlave.butt > 12) {
				t.push(`双手插入 ${his}巨大的臀部。`);
			} else if (eventSlave.butt > 6) {
				t.push(`放置 ${his} 巨大的臀部随着一记拍打晃动起来。`);
			} else if (eventSlave.butt > 3) {
				t.push(`给予 ${his} 女人的臀部被轻轻挤压。`);
			} else {
				t.push(`捏一下 ${his}可爱的小屁股。`);
			}
			t.push(`${He}发出娇小的尖叫并转圈， ${eventSlave.energy > 60 ? `eagerly flinging ${himself} 扑进你的怀里，准备开始行动` : `信任地将 ${himself} 投入你的怀抱`}. 你心血来潮，决定就在这里让所有人迅速又干净利落地达到高潮。`);
			switch (eventSlave.fetish) {
				case "submissive":
					t.push(`你用一只主导的手环住 ${his} 喉咙，坚定而不粗暴，几乎让这名顺从者 ${his}膝盖。你的另一只手`);
					break;
				case "cumslut":
					t.push(`你亲吻 ${him}, 把舌头一直伸进 ${his} 嘴。 ${He} 在你怀中融化，因强烈的口部刺激而欣喜若狂，并且 ${his}舌头与你的舌头相贴，带有明显的性暗示。你的手`);
					break;
				case "humiliation":
					t.push(`奴隶们不断从你们两人身边经过，你也不断转动 ${him}以展示 ${his} 你的身体，将它们分散 ${him} 以展示 ${his} 最私密的部分。 ${His} 脸颊因兴奋和甜蜜的羞耻而泛红。你的手`);
					break;
				case "buttslut":
					t.push(`你把手一直伸到 ${him}, 拉动着 ${his} 将一侧臀部拨向一边，然后用占有欲十足的手指轻轻覆在 ${his} 肛门，挑逗和刺激，但没有插入。你的另一只手`);
					break;
				case "boobs":
					t.push(`${He} 当你的滚烫嘴唇含住其中一颗时，她倒吸一口气 ${his} ${eventSlave.nipples} 乳头，随后当你的一只手粗鲁揉捏时，她毫不掩饰地呻吟起来 ${his} 另一个乳房。你的另一只手`);
					break;
				case "pregnancy":
					t.push(`你的一只手开始抚摸 ${his} ${belly} ${eventSlave.pregKnown === 1 ? "pregnant" : ""} 腹部，崇拜它的曲线。你的另一只手`);
					break;
				case "dom":
				case "sadist":
					t.push(`你用力地把自己贴在 ${him}, and ${he} presses back; you grind harder still, letting ${him}知道 ${he} can let ${himself}也该稍微主动一点。你愉悦而满足地呻吟着， ${he}疯狂地吻你。你的一只手`);
					break;
				case "masochist":
					t.push(`轻抚 ${his}的乳头， ${eventSlave.nipples !== "fuckable" ? "bringing it completely erect before gripping it firmly. You twist it, pull it, pinch it" : "任其完全肿胀闭合，随后将整个拳头捅进去"}; ${he}带着受虐的愉悦呻吟起来。你的另一只手`);
					break;
				default:
					t.push(`你的手`);
			}
			if (canDoVaginal(eventSlave)) {
				t.push(`找到了 ${his} pussy`);
			} else if (canDoAnal(eventSlave)) {
				t.push(`绕到后面 ${him}去撩拨 ${his}臀部并玩弄 ${his}敏感的肛门区域`);
			} else {
				t.push(`轻抚 ${his}贞洁`);
			}
			t.push(`并把你的下体朝向 ${him}。明白了， ${he}开始@${PC.dick !== 0 ? "jack you off" : "抚摸你的阴蒂"} 充满活力地，从你情欲高涨的姿态中接过节奏，并且 ${his}自己的能量和幸福感。你们几乎同时达到高潮。${PC.dick !== 0 ? "You angle your hips to shoot your seed onto the floor" : "你高潮得如此猛烈，以至于一些淫水流到了地板上"}.`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`${His}的精液稳定地滴落@${his}贞洁笼，`);
			} else if (canAchieveErection(eventSlave)) {
				t.push(`${He} 精液 ${his}在那之后很快射出自己的精液，`);
			} else if (eventSlave.balls > 0) {
				t.push(`${His}软垂的阴茎流出精液，`);
			} else if (eventSlave.dick > 0) {
				t.push(`${His}阴蒂产生少量水状液体，`);
			} else if (eventSlave.vaginaLube > 1) {
				t.push(`${He}大量喷射液体，`);
			} else {
				t.push(`与通常情况不同，${him}, ${he}设法挤出了一点，`);
			}
			t.push(`让混乱更严重了。你告诉${him} 另一个奴隶会清理干净，并命令 ${him}去处理${his}的事情。${He}转身要走，<span class="mediumaquamarine">带着性满足的微笑。</span>`);

			eventSlave.trust += 5;
			return t;
		}

		function punish() {
			t = [];

			t.push(`这不太算是规定好的问候你的方式，没有必要用如此 ${he}已经过去，最重要的是，${he}'方式来问候你。简直太过于欢快了。你下定决心要压制 ${his}的幸福，你叫${him} 以雷鸣般的嗓音回到办公室，你知道这声音会传到 ${him}. ${He} knows ${he}'s 犯了错，但还是立刻过来了，下唇颤抖着。 ${His} 情感显而易见 ${his} face: 惊讶，<span class="mediumorchid">背叛,</span> <span class="gold">恐惧.</span> ${He} 思考 ${he} could be friendly, and now ${he} knows ${he} was wrong. What's more, ${he} thought ${he} could be happy, and now ${he}'s realizing that that was also wrong. As you`);
			switch (eventSlave.rules.punishment) {
				case "confinement":
					t.push(`关闭 ${him} 进入禁闭室，`);
					break;
				case "whipping":
					t.push(`绑住，${him}短暂鞭打，`);
					break;
				case "chastity":
					t.push(`锁住，${him}严厉的贞洁禁闭，`);
					break;
				default:
					t.push(`堵住嘴，${him}因擅自发言，`);
			}
			t.push(`一声绝望的哀嚎撕裂着从 ${his}喉咙，远超标准惩罚的严厉程度。你重新涂抹它。它也许是你听过的最悲伤的声音。你从未听过奴隶发出如此声音。奴隶们经常哭泣，但通常他们已经明白幸福遥不可及。这个奴隶刚醒来时却以为，${he} 自己可以幸福，而且确实很幸福，而现在 ${he}'意识到这是不被允许的。`);

			eventSlave.devotion -= 10;
			eventSlave.trust -= 10;
			return t;
		}
	}
};
