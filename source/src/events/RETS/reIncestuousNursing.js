App.Events.RETSIncestuousNursing = class RETSIncestuousNursing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeIncest === 1,
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.daughters > 0,
				hasBothArms,
				canMove,
				canTalk,
				canHear,
				s => s.devotion > 20,
				s => s.sexualQuirk === "perverted" || s.energy > 80,
				s => s.belly < 100000,
				s => s.lactation > 0,
				s => s.boobsImplant / s.boobs < .60,
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				isSlaveAvailable,
				hasAnyArms,
				canTalk,
				canHear,
				s => s.mother === this.actors[0] || s.father === this.actors[0],
				s => App.Utils.sexAllowedByID(s, this.actors[0])
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: master, say} = getEnunciation(eventSlave);
		const {
			him2, his2, he2, He2, daughter2, himself2
		} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		let meal = jsEither(["breakfast", "lunch", "dinner"]);
		const {mother, mommy} = subSlave.mother === eventSlave.ID ? {mother: "mother", mommy: "Mommy"} : {mother: "father", mommy: "Daddy"};
		let t = [];

		if (meal === "breakfast") {
			t.push(`At the beginning of`);
		} else if (meal === "lunch") {
			t.push(`At the midpoint of`);
		} else {
			t.push(`Near the end of`);
		}
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, subSlave, true), `的预定日，你偶然发现${him2}蜷缩在${his2} ${mother}`));
		t.push(App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(eventSlave), `的膝上，脸埋在${his}的胸前。${eventSlave.slaveName}正用温柔的手抚弄着`));
		if (eventSlave.hLength > 5) {
			t.push(`穿过${subSlave.slaveName}的头发，`);
		} else {
			t.push(`沿着${subSlave.slaveName}的头皮，`);
		}
		t.push(`并正对${him2}轻声${say}着什么。你走近时，听到了最后一句。`);
		if (eventSlave.genes === "XX" && subSlave.tankBaby < 1) {
			t.push(Spoken(eventSlave, `"我太怀念为你做这件事了，"`), `${he} murmurs.`, Spoken(eventSlave, `"能再做一次真好。"`));
		} else if (eventSlave.genes === "XY") {
			t.push(Spoken(eventSlave, `"这感觉真好，"`), `${he} murmurs.`, Spoken(eventSlave, `“我可以习惯这个。”`));
		} else {
			t.push(Spoken(eventSlave, `"你小时候我从没机会为你做这个，"`), `${he} murmurs.`, Spoken(eventSlave, `"现在能做这件事真好。"`));
		}
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${subSlave.slaveName}正在吃奶，贪婪地吮吸着${eventSlave.slaveName}的一只乳房，${his2} ${subSlave.skin}的喉头随着${he2}一口接一口地咽下${his2} ${mother}的${milkFlavor(eventSlave)}乳汁而上下滚动。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 微微动了动，咯咯笑了起来。`);
		if (eventSlave.genes === "XX" && subSlave.tankBaby < 1) {
			t.push(Spoken(eventSlave, `"当然，现在有点不一样了。噢，"`));
		} else if (eventSlave.genes === "XY") {
			t.push(Spoken(eventSlave, `“而且你也这样做的时候就更刺激了。哦，`));
		} else {
			t.push(Spoken(eventSlave, `"而且既然我们现在就在做，那就更有趣了。哦，`));
		}
		let hands = "anus";
		if (eventSlave.dick > 0 && eventSlave.chastityPenis === 0) {
			t.push(Spoken(eventSlave, `harder, sweetie."`), `${subSlave.slaveName}的${hasBothArms(subSlave) ? "hands aren't" : "hand isn't"}清晰可见，但${his}淫荡的动作明显表明${he2}的`);
			if (canAchieveErection(eventSlave)) {
				t.push(`给 ${his2} ${mother} 手淫`);
			} else {
				t.push(`玩弄${his2} ${mother}疲软的鸡巴`);
			}
			actX(eventSlave, "penetrative");
			hands = "dick";
		} else if (canDoVaginal(eventSlave)) {
			t.push(Spoken(eventSlave, `deeper, sweetie."`), `${subSlave.slaveName}的${hasBothArms(subSlave) ? "hands aren't" : "hand isn't"}可见，但${he}显然正在使用`);
			if (eventSlave.vagina > 2) {
				t.push(`用一只手去 fuck ${his} ${mother} 松弛的阴道`);
			} else if (eventSlave.vagina > 1) {
				t.push(`两根手指来取悦 ${his} ${mother} 的阴道`);
			} else {
				t.push(`用一根手指去取悦 ${his} ${mother} 紧致的阴道`);
			}
			seX(subSlave, "penetrative", eventSlave, "vaginal");
			hands = "vagina";
		} else if (canDoAnal(eventSlave)) {
			t.push(Spoken(eventSlave, `deeper, sweetie."`), `${subSlave.slaveName}的${hasBothArms(subSlave) ? "hands aren't" : "hand isn't"}清晰可见，但${he}显然有`);
			if (eventSlave.anus > 2) {
				t.push(`一只拳头塞进${his} ${mother}巨大的后穴里`);
			} else if (eventSlave.anus > 1) {
				t.push(`几根手指插入${his} ${mother}的屁股`);
			} else {
				t.push(`一根手指插进${his} ${mother}紧致的屁股里`);
			}
			seX(subSlave, "penetrative", eventSlave, "anal");
		} else {
			t.push(Spoken(eventSlave, `就这样，亲爱的。`), `${subSlave.slaveName} 的 ${hasBothArms(subSlave) ? "hands aren't" : "hand isn't"} 清晰可见，但很明显 ${he} 正在利用`);
			if (hasBothArms(subSlave)) {
				t.push(`them`);
			} else {
				t.push(`it`);
			}
			t.push(`用手取悦 ${his} ${mother}`);
		}
		t.push(`当${he2}哺乳时。${eventSlave.slaveName}当然先注意到了你，并`);
		if (canSee(eventSlave)) {
			t.push(`looks up at`);
		} else {
			t.push(`turns to`);
		}
		t.push(`you complacently.`, Spoken(eventSlave, `"Hi, ${master},"`), `${he}轻声地${say}，${his}`);
		if (eventSlave.voice > 2) {
			t.push(`bimbo's`);
		} else if (eventSlave.voice > 1) {
			t.push(`pretty`);
		} else {
			t.push(`deep`);
		}
		t.push(`声音因兴奋而变得低沉。`);
		if (subSlave.dietMilk) {
			t.push(Spoken(eventSlave, `“我正在给我的 ${daughter2} 喂 ${his2} ${meal}，”`));
		} else if (subSlave.sexualQuirk === "perverted") {
			t.push(Spoken(eventSlave, `"${He2} 真是个有趣的小变态，"`));
		} else if (eventSlave.sexualQuirk === "perverted") {
			t.push(Spoken(eventSlave, `"享受这个的我真是变态，但我忍不住，"`));
		} else if (eventSlave.relationship > 2 && eventSlave.relationshipTarget === subSlave.ID) {
			t.push(Spoken(eventSlave, `"既然我们已经在一起了，这样感觉挺自然的，"`));
		} else {
			t.push(Spoken(eventSlave, `“我知道奶水在我${daughter2}的饮食中占比不大，但这主要是为了好玩，”`));
		}
		t.push(`${he} adds impishly.`);
		if (canHear(subSlave)) {
			t.push(`Hearing this,`);
		} else {
			t.push(`Realizing your presence,`);
		}
		t.push(`${subSlave.slaveName} 让胸部从 ${his2} 中解放出来`);
		if (subSlave.lips > 95) {
			t.push(`facepussy`);
		} else if (subSlave.lipsImplant > 0) {
			t.push(`fake lips`);
		} else if (subSlave.lips > 20) {
			t.push(`big lips`);
		} else {
			t.push(`mouth`);
		}
		t.push(`所以${he2}可以转身迎接你，但${he2}急忙回到乳头处，且一刻也没有停止刺激${his2}的${mother}。`);
		if (eventSlave.lactation > 0) {
			eventSlave.lactationDuration = 2;
			eventSlave.boobs -= eventSlave.boobsMilk;
			eventSlave.boobsMilk = 0;
		}

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result("That looks delicious", delicious),
			((eventSlave.relationship <= 3 && eventSlave.relationship >= 0) && (subSlave.relationship <= 4 && subSlave.relationship >= 0) && (canTalk(subSlave)))
				? new App.Events.Result("这显然是建立关系的基础", relationship)
				: new App.Events.Result(),
			new App.Events.Result("Shame them", shame),
		]);

		function delicious() {
			const frag = document.createDocumentFragment();
			t = [];
			t.push(`这位慈母般的${SlaveTitle(eventSlave)}的乳汁看起来很美味。${He}正在泌乳`);
			if (eventSlave.lactation > 1) {
				t.push(`如此不自然，以至于每次摆动传递到 ${his} 未被占据的乳房，由 ${subSlave.slaveName} 的哺乳产生自由乳头的喷射。`);
			} else {
				t.push(`自然地，但如此健康地丰盛，以至于一股乳汁流下 ${his} 未被占用的乳房。`);
			}
			t.push(`你在${subSlave.slaveName}身旁俯下身，也开始哺乳。`);
			t.push(Spoken(eventSlave, `"Oh, ${master},"`), `${eventSlave.slaveName}倒抽一口气，既是因为意外，也是因为额外的刺激。随后${he}满足地叹了口气，又继续抚摸${subSlave.slaveName}的头。${He}抬起${his}另一只手，犹豫着，不确定${he}是否该抚摸${his}主人的头发，但你握住${his}的手，把它放到自己的后脑勺上。你正吮吸的那只乳房后面的胸膛里传来一声<span class="trust inc">急促的吸气</span>，${he}用母亲般的爱抚抚摸着你的头，温柔地把你贴向${his}那丰满的乳房，任你把里面的乳汁吸尽。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`${subSlave.slaveName} <span class="trust inc">也伸出手来触碰你，</span>不久之后，你和${subSlave.slaveName}便一同依偎在${eventSlave.slaveName}充满爱意的膝上。等到你和${subSlave.slaveName}尽情满足时，你们三人至少都高潮过一次。`);
			if (subSlave.balls) {
				if (V.PC.balls) {
					t.push(`你和 ${subSlave.slaveName} 都把精液射满了 ${eventSlave.slaveName} 的`);
					if (eventSlave.belly >= 5000) {
						t.push(`lap and underbelly,`);
					} else {
						t.push("lap,");
					}
					t.push(`弄得一团糟。${subSlave.slaveName}`);
					if (subSlave.fetish === "cumslut") {
						t.push(`greedily`);
					} else {
						t.push(`dutifully`);
					}
					t.push(`把一切舔干净，把如此多的口舌关注留给${his2} ${mother}的`);
					if (canAchieveErection(eventSlave)) {
						t.push(`softening`);
						seX(subSlave, "oral", eventSlave, "penetrative");
					} else if (eventSlave.dick > 0) {
						t.push(`soft cock`);
						seX(subSlave, "oral", eventSlave, "penetrative");
					} else {
						t.push(`pussy`);
						seX(subSlave, "oral", eventSlave, "vaginal");
					}
					t.push(`那${he}再次达到高潮，呻吟着${his}${daughter2}的名字。`);
				} else {
					t.push(subSlave.slaveName);
					if (canAchieveErection(subSlave)) {
						t.push(`把${his2}的精液喷得满处都是`);
					} else {
						t.push(`漏出 ${his2} 精液到`);
					}
					t.push(`${his2} 在 ${mother} 的腿上`);
					if (eventSlave.belly >= 5000) {
						t.push(`and underbelly`);
					}
					t.push(t.pop() + ";");
					t.push(`当${he}去淋浴时，${eventSlave.slaveName}把它从${himself}上舀起来`);
					if (eventSlave.fetish === "cumslut") {
						t.push(`并贪婪地将其吸下。`);
					} else {
						t.push(`然后从 ${his} 的手指上舔掉。`);
					}
				}
			} else if (subSlave.lactation) {
				const bellyAdj = bellyAdjective(eventSlave);
				t.push(`${subSlave.slaveName}自己的胸部对所有刺激做出反应，到处漏在${eventSlave.slaveName}的`);
				if (eventSlave.belly >= 5000) {
					t.push(`${bellyAdj}`);
					if (eventSlave.bellyPreg >= 3000) {
						t.push(`pregnant`);
					}
				}
				t.push(`belly; as ${he} heads off to shower, ${eventSlave.slaveName} laughingly chides ${subSlave.slaveName} 因为把……弄得奶水一片狼藉 ${his2} own ${mother}.`);
			}
			eventSlave.trust += 3;
			subSlave.trust += 3;
			seX(subSlave, "oral", eventSlave, "mammary");
			App.Events.addParagraph(frag, t);
			frag.append(App.Events.eventFetish(eventSlave, "boobs"));
			frag.append(App.Events.eventFetish(subSlave, "boobs"));
			return frag;
		}


		function relationship() {
			const frag = document.createDocumentFragment();
			t = [];
			t.push(`你觉得这值得鼓励，于是称赞${eventSlave.slaveName}，因为${his}与${his} ${daughter2}关系亲密。`, Spoken(eventSlave, `"Thank you, ${master},"`), `${he} ${say}s.`);
			t.push(Spoken(eventSlave, `"我努力成为最好的`));
			if (subSlave.mother === eventSlave.ID) {
				t.push(`mom`);
			} else {
				t.push(`dad`);
			}
			t.push(`我可以。”${He}弯下腰，亲吻${subSlave.slaveName}的头顶。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(subSlave.slaveName);
			if (eventSlave.nipples !== "fuckable") {
				t.push(`让乳头从…中弹出`);
			} else {
				t.push(`从…释放出乳头`);
			}
			t.push(`${his2} 的嘴，抬头看着 ${eventSlave.slaveName}。`, Spoken(subSlave, `“真傻，${mommy}，”${he2}用夸张得发嗲的语气责备道。`));
			if (eventSlave.dick > 0 && eventSlave.chastityPenis === 0) {
				t.push(Spoken(subSlave, `"我在给你打手枪，`));
			} else if (canDoVaginal(eventSlave)) {
				t.push(Spoken(subSlave, `“我在用手指操你，`));
			} else if (canDoAnal(eventSlave)) {
				t.push(Spoken(subSlave, `"我在用手指操你的屁眼，`));
			} else {
				t.push(Spoken(subSlave, `"我给你手淫，`));
			}
			t.push(`，而你完全乐在其中！”${He2} 伸出 ${his2} 的舌头，并用 ${his2} 的手做了些什么，让 ${eventSlave.slaveName} 无助地颤抖。`);
			t.push(Spoken(subSlave, `"承认吧，你基本上就是我的性伙伴，甚至是我的 ${girl}朋友！"`));
			App.Events.addParagraph(frag, t);
			t = [];

			if (subSlave.sexualQuirk === "perverted") {
				t.push(Spoken(eventSlave, `"你可真敢——敢说，小色鬼，"`), `${he} gasps.`);
			} else if (eventSlave.sexualQuirk === "perverted") {
				t.push(Spoken(eventSlave, `“我、我控制不、不住，”`), `${he} gasps.`, Spoken(eventSlave, `"你……你太火辣了，甜心。我……我梦到你了。"`));
			} else {
				t.push(Spoken(eventSlave, `"W-we是你的fuckslaves，甜心，"`), `${he} gasps.`, Spoken(eventSlave, `"I h-have to."`));
			}
			t.push(`${He} 把 ${himself} 拉到一起，继续着。`, Spoken(eventSlave, `"而且我觉得我们会成——成为两——两个。既是 ${mother} 又是 ${daughter2}，还是恋人。"`));
			t.push(`${He}把${subSlave.slaveName}拉进怀里，饥渴地亲吻${him2}。“我漂亮的小${mother}情人。” ${subSlave.slaveName} <span class="devotion inc">咯咯笑着，回吻</span> ${eventSlave.slaveName}。年长的奴隶满心欲火，${his}脑中任何残存的厌恶尖叫都被<span class="devotion inc">淹没</span>，被`);
			if (eventSlave.sexualQuirk === "perverted") {
				t.push(`sexual perversion.`);
			} else {
				t.push(`满足 ${his} 需求的冲动。`);
			}
			t.push(`"过来，"${he}呻吟道，`);
			if (eventSlave.fetishKnown) {
				switch (eventSlave.fetish) {
					case "submissive":
						t.push(Spoken(eventSlave, `"然后你想对我做什么都行。享用我吧，亲爱的。"`));
						SimpleSexAct.Slaves(eventSlave, subSlave, 1);
						break;
					case "cumslut":
						t.push(Spoken(eventSlave, `"let ${mommy}`));
						if (canDoVaginal(subSlave)) {
							t.push(`eat you out."`);
							seX(subSlave, "vaginal", eventSlave, "oral");
						} else if (subSlave.dick > 0 && subSlave.chastityPenis === 0) {
							t.push(Spoken(eventSlave, `suck your dick."`));
							seX(subSlave, "penetrative", eventSlave, "oral");
						} else {
							t.push(Spoken(eventSlave, `kiss you."`));
						}
						break;
					case "humiliation":
						t.push(Spoken(eventSlave, `“我们就在这儿做吧。我想让所有其他奴隶都知道我是个乱伦的老荡妇。”`));
						SimpleSexAct.Slaves(eventSlave, subSlave, 1);
						break;
					case "buttslut":
						if (canPenetrate(subSlave)) {
							t.push(Spoken(eventSlave, `"并把那美丽的阴茎插入 ${mommy} 的屁股里。"`));
						} else {
							t.push(Spoken(eventSlave, `"fuck ${mommy}的屁股。"`));
						}
						seX(eventSlave, "anal", subSlave, "penetrative");
						if (canPenetrate(subSlave)) {
							tryKnockMeUp(eventSlave, 5, 1, subSlave);
						}
						break;
					case "boobs":
						t.push(Spoken(eventSlave, `吸干${mommy}的乳房。一边用你的手按摩我的乳房，一边哺乳，这就是我需要的一切。"`));
						seX(subSlave, "oral", eventSlave, "mammary");
						break;
					case "sadist":
						t.push(Spoken(eventSlave, `"let ${mommy} rape you. Come on, struggle for me."`));
						SimpleSexAct.Slaves(subSlave, eventSlave, 1);
						break;
					case "masochist":
						t.push(Spoken(eventSlave, `"而且你可以对我做任何你想做的事。只是，只是，你必须伤害我。轮奸我，亲爱的。"`));
						SimpleSexAct.Slaves(eventSlave, subSlave, 1);
						break;
					case "dom":
						t.push(Spoken(eventSlave, `"成为 ${mommy} 的小婊子。来吧，亲爱的，放松点。这样会更容易。"`));
						SimpleSexAct.Slaves(subSlave, eventSlave, 1);
						break;
					case "pregnancy":
						if (canDoVaginal(eventSlave) && canPenetrate(subSlave) && eventSlave.mpreg === 0) {
							t.push(Spoken(eventSlave, `"用你的精液填满我的阴道。给自己生个妹妹吧。"`));
							seX(subSlave, "penetrative", eventSlave, "vaginal");
							tryKnockMeUp(eventSlave, 5, 0, subSlave);
						} else if (canDoAnal(eventSlave) && canPenetrate(subSlave) && eventSlave.mpreg === 1) {
							t.push(Spoken(eventSlave, `"填满我的屁股吧，用你的精液。我知道这听起来很不对，但那是我的孩子出生的地方。所以请，为自己创造一个姐妹吧。"`));
							seX(eventSlave, "anal", subSlave, "penetrative");
							tryKnockMeUp(eventSlave, 5, 1, subSlave);
						} else if (eventSlave.pregKnown === 1) {
							t.push(Spoken(eventSlave, `"然后继续那样做。就，就也摸摸我的肚子。`));
							if (eventSlave.preg > eventSlave.pregData.minLiveBirth) {
								t.push(Spoken(eventSlave, `你很快就要有个妹妹了。"`));
							} else if (eventSlave.belly >= 10000) {
								t.push(Spoken(eventSlave, `你的${eventSlave.pregType > 1 ? "sisters are" : "sister is"}踢个不停，向你的家人问好吧。"`));
							} else if (eventSlave.belly >= 5000) {
								t.push(Spoken(eventSlave, `有了您的新 ${eventSlave.pregType > 1 ? "sisters" : "sister"}，我变得挺大了，不是吗"`));
							} else if (eventSlave.belly >= 1500) {
								t.push(Spoken(eventSlave, `你能感觉到那处隆起吗？那是你的新 ${eventSlave.pregType > 1 ? "sisters" : "sister"}。"`));
							} else if (eventSlave.belly >= 100) {
								t.push(Spoken(eventSlave, `你能感觉到那种肿胀吗？那是你的新 ${eventSlave.pregType > 1 ? "sisters" : "sister"}。`));
							} else {
								t.push(Spoken(eventSlave, `我知道你看不出来，但你的${eventSlave.pregType > 1 ? "sisters" : "sister"}正在里面长大。"`));
							}
						} else {
							t.push(Spoken(eventSlave, `“和我做爱吧。也许有一天我能给你生个妹妹。”`));
							SimpleSexAct.Slaves(eventSlave, subSlave, 1);
						}
						break;
					default:
						t.push(Spoken(eventSlave, `"${mother}fucker."`));
						SimpleSexAct.Slaves(eventSlave, subSlave, 1);
				}
			} else {
				t.push(Spoken(eventSlave, `"${mother}fucker."`));
				SimpleSexAct.Slaves(eventSlave, subSlave, 1);
			}
			eventSlave.devotion += 5;
			subSlave.devotion += 5;
			eventSlave.relationship = 4;
			subSlave.relationship = 4;
			eventSlave.relationshipTarget = subSlave.ID;
			subSlave.relationshipTarget = eventSlave.ID;

			App.Events.addParagraph(frag, t);
			return frag;
		}

		function shame() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`${eventSlave.slaveName}和${subSlave.slaveName}是训练有素的性奴隶，你不禁怀疑她们是否仍然明白，以下两件事分别有多么变态：一边给成年孩子哺乳一边被${him2}手淫，以及一边喝自己${mother}的${milkFlavor(eventSlave)}奶一边玩弄${his}的私处。于是，你决定向她们解释这一点。你从${eventSlave.slaveName}开始，尖锐地问${he}是否明白，${his}与${his} ${daughter2}的关系已经被乱伦不可挽回地玷污了。`);
			if (eventSlave.fetish === "humiliation") {
				if (eventSlave.fetishKnown) {
					t.push(`在光天化日之下，${his}乳头被吮吸、${his} ${hands}被${his}自己的${daughter2}玩弄，已经让这个受尽羞辱的荡妇双颊因羞耻和兴奋而火辣辣地发烫，而你的话刻薄得如此令人快意，以至于${he}喘息了一声、两声，然后，在${his} ${daughter2}用${his2}的手下一次抽送时，达到了高潮，因<span class="devotion inc">极度的过度刺激</span>而哭喊。`);
					eventSlave.devotion += 3;
					if (eventSlave.fetishStrength <= 95) {
						t.push(`这是${he}经历过的最强烈的性羞辱之一，而${he} <span class="fetish inc">只想要更多。</span>`);
						eventSlave.fetishStrength += 5;
					}
				} else {
					t.push(`${He}开始哭泣，奇怪的是，${his}的泪水让${He}呛得哽咽不止。有件事比你以为的更让${him}困扰，很快真相就显而易见了：${he}因被这样羞辱而兴奋起来。${subSlave.slaveName}犹豫了，但${his2} ${mother}哀求${him2}继续用${his}的手玩弄，一边抽泣一边哀求，直到${he}终于高潮。${He}是个<span class="fetish gain">羞辱恋物癖者，</span>而如今<span class="devotion inc">对你更加忠诚</span>，因为${he}知道了${he}到底是个多么热衷于堕落的荡妇。`);
					eventSlave.fetishKnown = 1;
					eventSlave.devotion += 5;
				}
			} else {
				t.push(`${He}惊了一下，思索片刻，然后开始哭泣，泪水顺着${his} ${eventSlave.skin}的脸颊流下，滴落在${subSlave.slaveName}的头上。${subSlave.slaveName}心存疑虑，放慢了${his2}爱抚的动作，但你命令${him2}继续，让${eventSlave.slaveName}哭得更厉害。${He}对${he}变成的样子感到<span class="trust dec">恐惧</span>，并且<span class="devotion inc ">确信</span> ${he}将永远沦陷于性奴役之中。${He}在${he}高潮时哀号，完全是违背${his}的意愿。`);
				eventSlave.trust -= 3;
				eventSlave.devotion += 3;
			}
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`${subSlave.slaveName}被留在哭泣的${eventSlave.slaveName}的膝上，${his2}${mother}的`);
			if (hands === "dick") {
				t.push(`在${his2}手上射满精液。`);
			} else if (hands === "vagina") {
				t.push(`淫水沾满${his2}的双手。`);
			} else {
				t.push(`肛门括约肌挤压着${his2}根手指，随着${his}的高潮逐渐消退。`);
			}
			if (subSlave.fetish === "humiliation") {
				t.push(`你甚至不必明确地羞辱${him2}。`);
				if (eventSlave.fetishKnown) {
					t.push(`${He2}继续从${his2}哭泣的${mother}的乳房吸吮，${his2}的脸颊因情欲和兴奋而涨得通红。那个羞辱荡妇颤抖着，<span class="devotion inc">极其清楚</span>你的目光正落在${his2}裸露的背上。`);
					subSlave.devotion += 3;
					if (subSlave.fetishStrength <= 95) {
						t.push(`${He2}也在哭，内心残存的一点自制力在${him2}体内尖叫，但${he2}显而易见地将其踏碎，<span class="fetish inc">把${himself2}交给了羞耻。</span>`);
						subSlave.fetishStrength += 5;
					}
				} else {
					t.push(`${He2}比你所预料的还要受这一切影响。看来${he2}是个<span class="fetish gain">羞辱癖好者，</span>而且${he2}把${his2}的脸埋进${his2}${mother}的胸脯里，因兴奋和羞耻而颤抖，${his2}的皮肤上泛起鸡皮疙瘩，${he2}则专注于${his2}<span class="devotion inc">新感受。</span>`);
					subSlave.fetishKnown = 1;
					subSlave.devotion += 5;
				}
			} else {
				t.push(`你反问 ${him2}，${he2} 是否知道 ${he2} 刚做了什么，然后好心解释说，在 ${subSlave.actualAge} 岁还吃奶有点奇怪，摆弄 ${his2} ${mother} 的手也有点变态。${subSlave.slaveName} 垂下 ${his2} 头，随后想把头埋进 ${his2} 正在哭泣的 ${mother} 起伏的胸脯里，好羞愧地藏起 ${his2} 的脸，但当 ${he2} 意识到 ${he2} 在做什么时便停住了。${He2} <span class="trust dec">害怕，</span>无法找到任何 ${he2} 能做的事来让情况好转，于是 <span class="devotion inc">在你仁慈的命令中寻求庇护</span>，去把 ${himself2} 清理干净。`);
				subSlave.trust -= 3;
				subSlave.devotion += 3;
			}
			App.Events.addParagraph(frag, t);
			return frag;
		}
	}
};
