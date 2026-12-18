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

		t.push("当你在办公室里管理帝国时，不断有奴隶从门外经过。玻璃墙让你能清楚地看到他们，而你自然拥有任何你觉得有吸引力的东西，因此经过的奴隶常常吸引你的目光。比如今天早上，你注意到");
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`几乎要弹跳着映入眼帘。${He}体格健美，体重健康，`);
		if (eventSlave.belly >= 10000) {
			if (eventSlave.bellyPreg >= 3000) {
				t.push(`heavily pregnant,`);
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
		t.push(`${he}精力充沛。${He}半跑半跳地穿过走廊，当${he}在门口感觉到你的目光时放慢脚步。${he}没有停下，转过头迎上你的视线，信任地眨了眨眼，脱口而出：“${Spoken(eventSlave, `Hi ${Master}! Love you!`)}" 然后 ${he} continues on ${his} merry way.`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`今天有人是个快乐的${desc}。`);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`Follow ${him}`, follow),
			new App.Events.Result(`Play with ${him}`, play),
			new App.Events.Result(`Punish ${him}`, punish)
		]);

		function follow() {
			t = [];

			t.push(`${His}那纯粹的“生活乐趣”令人无法抗拒，也确实把你引出了办公室。你并不慢，而且当然知道${he}要去哪里，所以很快就追了上去。${He}像一个忠实的性奴那样，用审慎打量的目光看了你一眼，像是在确认${his}主人现在是否想操${him}，并正确地判断出那不是你的意图，至少此时此刻不是。于是，你继续朝${he}原本要走的方向走去，${he}跟在后面。“${Master}，”${he} ${say}犹豫地说，“我希望我这样做是可以的。”你向${him}保证这没问题。“谢谢你，${Master}，”${he}笑容满面，像个傻瓜一样咧嘴笑着。你对着${his}那富有感染力的生活热情微笑，问${him}为什么${he}今天早上这么开心。${He}一时显得${eventSlave.intelligence + eventSlave.intelligenceImplant > 50 ? `一脸困惑，对于一个像这样聪明的奴隶来说并不常见 ${him}` : "perplexed"}.`);
			t.push(`"${Spoken(eventSlave, `I don't know! 我今天早上刚醒来，感觉真的非常非常好。 ${eventSlave.intelligence + eventSlave.intelligenceImplant > 50 ? `我相信，我能受益于极其先进的医疗这一点肯定与此有关; thank you very much for that, ${Master}. Other than that,` : ""} I just feel happy.`)}" 这对……来说肯定算得上是某种里程碑 ${him}, 以及对你，或许对整个奴隶制而言: if ${he} can be this pleased with life, something must be going right. You walk ${him} to where ${he}'s going`);
			switch (eventSlave.assignment) {
				case "whore":
					t.push(`(one of the arcology'更漂亮的街道，在那里${he}'ll spend the day selling ${his} body),`);
					break;
				case "serve the public":
					t.push(`(one of the arcology'更漂亮的街道，在那里${he}'你会花一整天与市民调情，并与任何愿意的人发生性关系),`);
					break;
				case "work a glory hole":
					t.push(`(a wall mounting that will render ${him} 整天成为鸡巴的无助目标),`);
					break;
				case "get milked":
					t.push(`(${his} favorite milker in the penthouse),`);
					break;
				case "take classes":
					t.push(`(一个带触摸屏的安静区域，在那里 ${he} 可以复习奴隶礼仪课的材料 ${he}'s working on),`);
					break;
				case "please you":
					t.push(`(the wardrobe, where ${he}'ll会在今天余下的时间里先穿好衣服，再来伺候你),`);
					break;
				case "be a subordinate slave":
					t.push(`(the living area of the slave ${he}'s been assigned to serve),`);
					break;
				case "work as a servant":
				case "be a servant":
					t.push(`(存放清洁用品的壁橱 ${he}'ll今天用来给顶层公寓除尘和抛光),`);
					break;
				case "work as a nanny":
					t.push(`(${V.nurseryName}, where ${he} is tending to the children),`);
					break;
				case "stay confined":
					t.push(`(${his} cell),`);
					break;
				case "guard you":
					t.push(`(the armory where ${his} weapons are kept),`);
					break;
				case "be your Head Girl":
					t.push(`(需要你的女主管亲自指导的奴隶的工作地点),`);
					break;
				case "recruit girls":
					t.push(`(the camera station ${he} 用来让旧世界的人相信成为你的奴隶是个好主意),`);
					break;
				case "serve in the master suite":
					t.push(`(your bedroom, where ${he}'ll ready ${himself} for later),`);
					break;
				case "be the DJ":
					t.push(`(the back of ${V.clubName} where ${he} decides the playlist for the day),`);
					break;
				case "be the Attendant":
					t.push(`(the back of ${V.spaName}, where ${he}'会决定今天最完美的配方's baths),`);
					break;
				case "be the Madam":
					t.push(`(${his} office in ${V.brothelName}, where ${he}'ll decide the slaves on display),`);
					break;
				case "be the Schoolteacher":
					t.push(`(${his} office in ${V.schoolroomName}, where ${he}'ll decide today's lesson),`);
					break;
				case "be the Stewardess":
					t.push(`(${his} office in ${App.Entity.facilities.servantsQuarters.name}, where ${he}'ll divvy out today's tasks),`);
					break;
				case "be the Milkmaid":
					t.push(`(${V.dairyName}, to check on the cattle),`);
					break;
				case "be the Farmer":
					t.push(`(${V.farmyardName}, to tend to the crops),`);
					break;
				case "be the Wardeness":
					t.push(`(${fcs.cellblock.name}, to oversee the inmates),`);
					break;
				case "be your Concubine":
					t.push(`(your bed),`);
					break;
				case "be the Nurse":
					t.push(`(${V.clinicName}, to check on the patients),`);
					break;
				case "be the Matron":
					t.push(`(${V.nurseryName}, where ${he} is managing children and nannies),`);
					break;
				case "live with your Head Girl":
					break;
				default:
					t.push(`(a waiting area for further assignment),`);
			}
			t.push(`and when you get there, ${he} 在你脸颊上轻吻了一下。 ${eventSlave.height < 170 ? `The short ${desc} 得踮起脚尖才够得着。` : ""} <span class="hotpink">"${Spoken(eventSlave, "I really do love you")},</span> ${Master}," ${he} ${say}s, ${canSee(eventSlave) ? `${App.Desc.eyesColor(eventSlave)} shining` : "face filled with joy"}.`);

			eventSlave.devotion += 5;
			return t;
		}

		function play() {
			t = [];

			t.push(`你不是奴隶，所以你可以'无法通过直接共情理解${his}的内在运作。但根据你的经验，快速的高潮总能让一天变得更好。你'不慢，而且你当然知道哪里 ${he}'s going, so you catch up to ${him} on quiet feet and`);
			if (eventSlave.butt > 12) {
				t.push(`sink both hands into ${his} immense rear.`);
			} else if (eventSlave.butt > 6) {
				t.push(`set ${his} 巨大的臀部随着一记拍打晃动起来。`);
			} else if (eventSlave.butt > 3) {
				t.push(`give ${his} womanly bottom a squeeze.`);
			} else {
				t.push(`pinch ${his} cute rear.`);
			}
			t.push(`${He} squeals and whirls around, ${eventSlave.energy > 60 ? `eagerly flinging ${himself} 扑进你的怀里，准备开始行动` : `trustingly throwing ${himself} into your arms`}. 你心血来潮，决定就在这里让所有人迅速又干净利落地达到高潮。`);
			switch (eventSlave.fetish) {
				case "submissive":
					t.push(`You place a dominant hand around ${his} 喉咙，坚定而不粗暴，几乎让这名顺从者 ${his} knees. Your other hand`);
					break;
				case "cumslut":
					t.push(`你亲吻 ${him}, 把舌头一直伸进 ${his} 嘴。 ${He} 在你怀中融化，因强烈的口部刺激而欣喜若狂，并且 ${his} tongue presses against yours with frankly sexual significance. Your hand`);
					break;
				case "humiliation":
					t.push(`奴隶们不断从你们两人身边经过，你也不断转动 ${him} to show ${his} body to each of them, spreading ${him} to display ${his} most intimate parts. ${His} cheeks flush with arousal and delicious shame. Your hand`);
					break;
				case "buttslut":
					t.push(`你把手一直伸到 ${him}, pulling the flesh of ${his} 将一侧臀部拨向一边，然后用占有欲十足的手指轻轻覆在 ${his} anus, teasing and stimulating, but not penetrating. Your other hand`);
					break;
				case "boobs":
					t.push(`${He} 当你的滚烫嘴唇含住其中一颗时，她倒吸一口气 ${his} ${eventSlave.nipples} 乳头，随后当你的一只手粗鲁揉捏时，她毫不掩饰地呻吟起来 ${his} other breast. Your other hand`);
					break;
				case "pregnancy":
					t.push(`你的一只手开始抚摸 ${his} ${belly} ${eventSlave.pregKnown === 1 ? "pregnant" : ""} belly, worshipping its curve. Your other hand`);
					break;
				case "dom":
				case "sadist":
					t.push(`You press yourself aggressively against ${him}, and ${he} presses back; you grind harder still, letting ${him} know that ${he} can let ${himself} be a little aggressive, too. Groaning with pleasure and satisfaction, ${he} kisses you furiously. One of your hands`);
					break;
				case "masochist":
					t.push(`You caress one of ${his} nipples, ${eventSlave.nipples !== "fuckable" ? "bringing it completely erect before gripping it firmly. You twist it, pull it, pinch it" : "任其完全肿胀闭合，随后将整个拳头捅进去"}; ${he} moans with masochistic pleasure. Your other hand`);
					break;
				default:
					t.push(`你的手`);
			}
			if (canDoVaginal(eventSlave)) {
				t.push(`finds ${his} pussy`);
			} else if (canDoAnal(eventSlave)) {
				t.push(`reaches around behind ${him} to tease ${his} ass and play with ${his} sensitive perineum`);
			} else {
				t.push(`traces ${his} chastity`);
			}
			t.push(`and you press your groin towards ${him}. Getting the idea, ${he} begins to ${PC.dick !== 0 ? "jack you off" : "finger your clit"} 充满活力地，从你情欲高涨的姿态中接过节奏，并且 ${his} own feeling of energy and well-being. The two of you orgasm almost together. ${PC.dick !== 0 ? "你调整胯部角度，将精液射在地板上" : "你高潮得如此猛烈，以至于一些淫水流到了地板上"}.`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`${His} ejaculate steadily drips from ${his} chastity cage,`);
			} else if (canAchieveErection(eventSlave)) {
				t.push(`${He} blows ${his} own load right after,`);
			} else if (eventSlave.balls > 0) {
				t.push(`${His} limp dick pours cum,`);
			} else if (eventSlave.dick > 0) {
				t.push(`${His} bitchclit produces a little watery fluid,`);
			} else if (eventSlave.vaginaLube > 1) {
				t.push(`${He} squirts copiously,`);
			} else {
				t.push(`Unusually for ${him}, ${he} manages to squirt a little,`);
			}
			t.push(`adding to the mess. You tell ${him} 另一个奴隶会清理干净，并命令⟦1⟧ ${him} to go about ${his} business. ${He} turns to go, <span class="mediumaquamarine">smiling with sexual satisfaction.</span>`);

			eventSlave.trust += 5;
			return t;
		}

		function punish() {
			t = [];

			t.push(`这不太算是规定好的问候你的方式，没有必要用如此 ${he} passed, and most importantly, ${he}'方式来问候你。⟦2⟧简直太过于欢快了。你下定决心要压制 ${his} happiness, you call ${him} 以雷鸣般的嗓音回到办公室，你知道这声音会传到 ${him}. ${He} knows ${he}'s 犯了错，但还是立刻过来了，下唇颤抖着。 ${His} feelings are plain to see on ${his} face: surprise, <span class="mediumorchid">betrayal,</span> <span class="gold">fear.</span> ${He} thought ${he} could be friendly, and now ${he} knows ${he} was wrong. What's more, ${he} thought ${he} could be happy, and now ${he}'s realizing that that was also wrong. As you`);
			switch (eventSlave.rules.punishment) {
				case "confinement":
					t.push(`close ${him} into a confinement cell,`);
					break;
				case "whipping":
					t.push(`tie ${him} up for a brief whipping,`);
					break;
				case "chastity":
					t.push(`lock ${him} into harsh chastity,`);
					break;
				default:
					t.push(`gag ${him} for speaking out of turn,`);
			}
			t.push(`一声绝望的哀嚎撕裂着从 ${his} throat, far out of proportion to the standard punishment you're applying. It'也许是你听过的最悲伤的声音've ever heard a slave make. Slaves cry all the time, but usually they already understand that happiness is out of their reach. This one just woke up thinking that ${he} 自己可以幸福，而且确实很幸福，而现在 ${he}'意识到这是不被允许的。`);

			eventSlave.devotion -= 10;
			eventSlave.trust -= 10;
			return t;
		}
	}
};
