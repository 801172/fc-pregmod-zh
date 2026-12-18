App.Events.RESSHotPC = class RESSHotPC extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.energy > 40,
				s => s.devotion > 0 && s.devotion <= 50,
				s => s.trust >= -50,
				canMove,
				canSee,
				hasAnyArms,
				s =>
					(s.attrXX >= 50 && V.PC.belly < 5000 && (V.PC.boobs >= 300 || V.PC.title === 0)) ||
					(s.attrXY >= 50 && V.PC.dick > 0 && V.PC.boobs < 300 && V.PC.belly < 1500) ||
					(s.fetish === "pregnancy" && V.PC.belly >= 5000) ||
					(s.fetish === "boobs" && V.PC.belly < 5000 && V.PC.boobs >= 1000),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		if (FutureSocieties.isActive('FSPhysicalIdealist')) {
			t.push(`你保持着极其严格的锻炼习惯：一个崇尚身体完美的社会的领袖，可不能有半点松懈。锻炼维持你的外形，让你保持敏锐，并使你成为体格理想的典范——为了实现你对未来的愿景，你必须成为这样的典范。因此，你为自己的${PC.title === 1 ? "muscles" : "toned body"}付出了铁一般的代价。和生态城里大多数显要公民一样，你经常公开举重，也参加其他业余运动，但你在顶层公寓里还有一间私人重量训练室，并且花很多时间待在那里。`);
		} else if (PC.physicalAge >= 50) {
			t.push(`你要照顾好自己。你已不再像从前那样年轻，因此几乎必须刻苦而规律地锻炼。事实上，绝大多数能长期保住地位的生态建筑所有者都体格健壮。自由城市素有摧毁旧世界败家子的名声——那些人继承了财富，便以为自己能在无政府资本主义世界中生存。懒惰和缺乏自律并不是你那些成功同侪的常见品质。更不用说，保持好看的外表很有用，而在不久的将来，拥有强健体魄很可能至关重要。`);
		} else {
			t.push(`你照顾好自己。认为存在任何明确要求你必须刻苦、规律地锻炼，当然是荒谬的；但事实仍然是，绝大多数能长期保住地位的穹顶城市所有者都身体健康。自由城市有着摧毁旧世界败家子的名声——那些人继承财富，并以为这就能让他们在无政府资本主义世界中生存下去。懒惰和缺乏自治能力并不是你那些成功同侪中常见的品质。更不用说，外表好看很有用，而在不久的将来，具备身体能力很可能会被证明至关重要。`);
		}

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`你完成了今天第一次训练的最后一次动作，把杠铃放回架上，然后一跃而起，准备去洗澡、换衣服并打理你的帝国。这个动作让你的视线向上抬起，你第一次注意到`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`僵在敞开的门口，刚才${he}经过时，在锻炼室里看到了某样引起${his}注意的东西。${His}的目光紧盯着你的`);
		if (PC.belly >= 120000) {
			t.push(`怀着巨大身孕，强度几乎令人痛苦。你真不能怪${him}；你完全是一副丰饶女神的形象，饱满的腹部覆满汗水。尽管你已无法锻炼核心肌群，你仍认真对待训练，这是大多数孕妇会回避的事。想到${he}一定在想什么，你微微脸红；听着那些哼哧声和用力，${he}大概以为你正在分娩。`);
		} else if (PC.belly >= 100000) {
			t.push(`大得惊人的孕肚，几乎到了疼痛的程度。你不能真的怪${him}；你明显怀有身孕，鼓胀的肚子覆着一层薄汗。尽管你已经无法再锻炼核心肌群，你仍然认真对待锻炼，而大多数孕妇会对此避之不及。`);
		} else if (PC.belly >= 60000) {
			t.push(`巨大孕肚带来的强度几乎令人痛苦。你实在不能怪${him}；你庞大得引人注目，沉甸甸的肚子上覆着一层薄汗。`);
		} else if (PC.belly >= 15000) {
			t.push(`孕晚期几乎到了疼痛般的强度。你真的不能怪${him}；你是准妈妈的完美形象，沉重的肚子上覆着一层薄汗。`);
		} else if (PC.belly >= 10000) {
			t.push(`以几乎令人疼痛的强烈目光盯着你高高隆起的孕腹和腹肌的最后残余。你真不能怪${him}；你是准妈妈的完美形象，沉重的肚子上覆着一层薄汗。`);
		} else if (PC.belly >= 5000) {
			t.push(`极度膨胀的腹部和几乎绷到疼痛的腹肌。你也真不能怪 ${him}；尽管你已变得这么大，你还是剩下一些腹肌。`);
		} else if (PC.boobs >= 1400) {
			t.push(`穿着运动文胸的胸部以几乎痛苦的强度被挤压。你真的不能责怪 ${him}；文胸小了三个尺码，迫使你巨大的 ${PC.boobsImplant > 0 ? "假胸部在紧绷的布料周围鼓胀起来" : "胸部淫荡地鼓出紧绷的布料"}，浸满汗水${PC.lactation > 0 ? " and breast milk" : ""}，并且你的乳头在拉伸的薄布料下清晰可见。`);
		} else if (PC.boobs >= 1200) {
			t.push(`穿着运动文胸的胸部，几乎以痛苦的强度进行着。你真的不能责怪${him}；这件文胸小了两个尺码，让你巨大的${PC.boobsImplant > 0 ? "fake" : ""}乳房从里面露出来，被汗水浸湿${PC.lactation > 0 ? " and breast milk" : ""}，而你的乳头在紧绷的布料上清晰可见，形成凸起。`);
		} else if (PC.boobs >= 1000) {
			t.push(`穿着运动文胸的胸部以几乎痛苦的强度紧贴着。你真的不能责怪${him}；文胸的尺寸太小了，让你的大${PC.boobsImplant > 0 ? "fake" : ""}乳房从里面鼓出来，被汗水浸透${PC.lactation > 0 ? " and breast milk" : ""}，而你的乳头在紧绷的布料上清晰可见，形成凸起。`);
		} else if (PC.boobs >= 300) {
			t.push(`以几乎痛苦的强度抚摸着穿着运动文胸的乳房。你确实不能怪 ${him}；文胸被你的汗水 ${PC.lactation > 0 ? "and breast milk" : ""} 湿透了，而你的乳头在紧身的材料中明显可见，像是凸起的肿块。`);
		} else if (PC.belly >= 1500) {
			t.push(`隆起的中腹和腹部肌肉紧绷得近乎疼痛。你不能真的怪${him}；尽管怀着日渐长大的孩子${PC.pregType > 1 ? "ren" : ""}，他们仍然相当精壮。`);
		} else if (PC.belly >= 100) {
			if (PC.title === 0) {
				t.push(`略微隆起的腹部肌肉和平坦的胸部，几乎痛得难以忍受。你真的不能责怪${him}；他们的身材确实很棒，而且你的运动内衣已经被汗水浸透了${PC.lactation > 0 ? "and breast milk" : ""}，你的乳头在紧身的材质下清晰可见，形成明显的凸起。`);
			} else {
				t.push(`微微鼓起的腹肌，带着几乎令人疼痛的强度。你不能真的怪${him}；它们线条相当分明，而你裸露的胸膛上覆着一层薄薄的闪亮汗水。`);
			}
			if (PC.pregKnown === 1) {
				t.push(`你怀疑${he}是否意识到你腹部微微隆起是因为怀了孩子。`);
			}
		} else {
			if (PC.title === 0) {
				t.push(`腹部肌肉和平坦的胸部几乎以痛苦的强度显现出来。你真的不能责怪 ${him}；它们非常紧实，而你的运动内衣被汗水浸透了${PC.lactation > 0 ? " and breast milk" : ""}，并且你的乳头在紧身的材料中清晰可见，形成凸起。`);
			} else {
				t.push(`腹肌紧绷到几乎令人疼痛的程度。你真不能怪 ${him}；它们线条分明，而你赤裸的胸膛上覆着一层薄薄的闪亮汗水。`);
			}
		}

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${His} ${App.Desc.eyesColor(eventSlave)}滑稽地沿着你的躯干向上移动，直到${he}与你的目光相接。${He}呆呆地盯了你一会儿，才意识到${he}在做什么，羞得脸红了。${He}已经被调教得相当顺从，但仍在适应${his}作为${SlaveTitle(eventSlave)}的性角色定位。`);
		t.push(`尤其是，${he}还没习惯${his}训练、奴隶食物以及顶层公寓里的氛围所带来的影响，而这一切都在助推${his}的性欲加速高涨。`);
		if (!canTalk(eventSlave)) {
			t.push(`${He}用颤抖的${hasBothArms(eventSlave) ? "hands" : "gestures"}请求你去 fuck ${him}，`);
		} else {
			t.push(Spoken(eventSlave, `“对不起，${Master}，我只是，呃，路过，然后我想，呃，我看到了，呃，对不起${Master}，我现在走了。”`));
			t.push(`${he} babbles,`);
		}
		t.push("and turns to flee.");

		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result("Not so fast", caught),
			new App.Events.Result(`Let ${him} go`, released),
		]);

		function caught() {
			const frag = document.createDocumentFragment();
			const belly = bellyAdjective(eventSlave);
			t = [];
			t.push(`当${he}走开时，${he}在尴尬之下遵循人的自然冲动，坚决把${his}的头转开不看你，极力想忘记让${himself}出了这样的洋相。这意味着${he}没有看见你对${him}迅速而捕食般的追逐，${he}也没有${canHear(eventSlave) ? "hear" : "notice"}你小心地跨过地板。${His}第一次察觉${he}的猎物，是在你的双手抓住${him}的${his}周围时。`);
			if (eventSlave.bellyPreg >= 5000) {
				t.push(`pregnant belly`);
			} else if (eventSlave.belly >= 5000) {
				t.push(`${belly} belly`);
			} else if (eventSlave.weight > 130) {
				t.push("gut");
			} else if (eventSlave.weight > 95) {
				t.push("fat belly");
			} else if (eventSlave.muscles > 30) {
				t.push("自己肌肉结实的腰腹");
			} else if (eventSlave.weight > 10) {
				t.push("plush belly");
			} else {
				t.push("middle");
			}
			t.push(`并紧紧将 ${him} 搂向你的`);
			if (PC.belly >= 100000) {
				t.push("massive sweaty pregnancy.");
			} else if (PC.belly >= 60000) {
				t.push("giant sweaty pregnancy.");
			} else if (PC.belly >= 15000) {
				t.push("huge sweaty pregnancy.");
			} else if (PC.belly >= 5000) {
				t.push("sweaty pregnancy.");
			} else if (PC.boobs >= 1400) {
				t.push("enormous sweaty boobs.");
			} else if (PC.boobs >= 1200) {
				t.push("huge sweaty boobs.");
			} else if (PC.boobs >= 1000) {
				t.push("big sweaty boobs.");
			} else if (PC.boobs >= 300) {
				t.push("sweaty boobs.");
			} else {
				t.push(PC.title === 0 ? "sweaty, flat chest." : "sweaty, bare chest.");
			}
			t.push(`${He}因惊讶而绷紧了${eventSlave.voice !== 0 ? "and shrieks" : ""}，但在你的怀抱中顺从地放松下来。你温暖而野性的气息立刻起了作用。你听到${him}吸进${his}气，随后感觉到${him}的呼吸越来越急促，随着你的${canSmell(eventSlave) ? "scent" : "body heat"}沉入${him}，${his}的尴尬也渐渐消退。`);

			App.Events.addParagraph(frag, t);
			t = [];

			App.Events.addResponses(frag, [
				(canDoVaginal(eventSlave) || canDoAnal(eventSlave))
					? new App.Events.Result(`在这里狠狠操${him}`, fuck, virginityWarning())
					: new App.Events.Result(virginityWarning()),
				new App.Events.Result(`让${him}把你舔干净`, lick),
			]);

			function fuck() {
				t = [];

				if (PC.title === 0 || PC.boobs >= 300 || PC.belly >= 1500) {
					t.push("尽管你的外表女性化，你的双手却很能干。");
				} else {
					t.push("你有一双强壮的手，与你的男性魅力相得益彰。");
				}
				t.push(`它们游走于${his}胸前，在${him}揉捏抚摸时紧紧贴住你。`);
				if (eventSlave.boobs > 4000) {
					t.push(`${His} 的胸部非常丰满，托举它们会让你的肱二头肌感到些许灼热，同时还会让 ${him} 在你身上扭动不已。`);
				} else if (eventSlave.belly >= 10000) {
					t.push(`覆盖着${his}肿胀腹部的皮肤紧绷而性感，你带着占有欲用手指抚过它。`);
				} else if (eventSlave.nipples === "inverted") {
					t.push(`你用手环绕住${his}倒置的乳头基部，用你强有力的手掌握住并刺激挤压它们，直到它们突出，让痛苦扭动的奴隶备受煎熬。`);
				} else if (eventSlave.nipples === "fuckable") {
					t.push(`你将手指滑入${his}的乳头并将它们张开，让奴隶在你面前扭动和挣扎。`);
				} else {
					t.push(`你捏住 ${his} 的乳头并用力拉扯，让奴隶扭动身体并抵著你。`);
				}
				if (PC.dick === 0) {
					if (hasBothArms(eventSlave)) {
						t.push(`你抓住${his}的一只手，引导它向下移到${his}`);
					} else if (hasAnyArms(eventSlave)) {
						t.push(`你抓住${his}的手，引导它向下移到${his}`);
					} else {
						t.push(`你 `);
					}
					if (eventSlave.dick > 0 && !(eventSlave.chastityPenis)) {
						t.push("cock,");
					} else if (canDoVaginal(eventSlave)) {
						t.push("pussy,");
					} else if (eventSlave.scrotum > 0 && eventSlave.balls > 1) {
						t.push("testicles,");
					} else if (eventSlave.chastityPenis === 1) {
						t.push("caged dick,");
					} else if (eventSlave.chastityVagina) {
						t.push("chastity belt,");
					} else if (eventSlave.vagina === -1) {
						t.push("perineum,");
					}
					t.push(`making ${him} play with ${himself}. 与此同时，你另一只手照料着自己的女人部位，熟练地揉弄着，同时握着 ${him} close, ensuring that ${he} feels every motion of what you're doing. When your fingers are thoroughly coated with pussyjuice, you drop ${his} hand, letting ${him} continue masturbating on ${his} own, and then use the freed hand to replace the one you're using to touch yourself. Then, you take the wet fingers and push them into ${his} mouth; ${he} willingly sucks them clean, using ${his} tongue to gather every trace of your secretions. You gather sweat from between your breasts, and make ${him} suck that off ${his} fingers too. When ${he} orgasms, you shove ${him} against the wall and hump against ${him} 还有你的手，让自己达到高潮。`);
				} else {
					t.push(`你把${him}拉起 ${hasAnyLegs(eventSlave) ? `onto ${his} toes` : "to face you"} and slide yourself inside ${him}, the slave gasping when ${he} feels your hot dick enter ${his}`);
					t.push(canDoVaginal(eventSlave) ? "cunt." : "肛门。");
					if (PC.belly >= 5000 && eventSlave.belly >= 10000) {
						t.push(`你想把 ${him} 抬起来进行站立式性交，但你们之间有太多膨胀的腹部，这使得这变得不可能，因此你选择了一个你们都能穿透 ${him} 并继续锻炼的姿势。`);
						if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
							t.push(`过了一会儿，你变换姿势，抽出自己的阳具，不顾奴隶焦急的哀求，强行顶进${his}的屁股。`);
							t.push(VCheck.Both(eventSlave, 1, 1));
							t.push(`你不会花太长时间就能让 ${his} 的屁股灌满精液。`);
						} else {
							t.push((canDoVaginal(eventSlave)) ? fuckVagina() : fuckAss());
						}
					} else if (PC.belly >= 5000) {
						t.push(`你想把${him}抬起来进行站立式性交，但你怀孕得太厉害了，无法做到。于是你仰面躺下，让${him}帮你摆动双腿，然后你去fuck ${him}。`);
						if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
							t.push(`过了一会儿，你尽可能地把${him}高高抬起，让自己的阳具脱出，然后又把${him}放低回去，不顾奴隶焦急的哀求，强行顶进${his}的臀部。`);
							t.push(VCheck.Both(eventSlave, 1, 1));
							t.push(`你不会花太长时间就能让 ${his} 的屁股灌满精液。`);
						} else {
							t.push((canDoVaginal(eventSlave)) ? fuckVagina() : fuckAss());
						}
					} else if (eventSlave.belly >= 300000) {
						t.push(`You'd like to lift ${him} up into a standing fuck, but even you aren't strong enough to lift ${his} extreme weight. Instead, you choose to have ${him} ride you; supporting ${his} ${belly} 中间的位置本身就是一项锻炼。`);
						if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
							t.push(`过了一会儿，你尽可能地把${him}向上推高，让自己的阳具脱出，然后又把${him}放低回去，不顾奴隶焦急的哀求，强行顶进${his}的臀部。`);
							t.push(VCheck.Both(eventSlave, 1, 1));
							t.push(`你不会花太长时间就能让 ${his} 的屁股灌满精液。`);
						} else {
							t.push((canDoVaginal(eventSlave)) ? fuckVagina() : fuckAss());
						}
					} else if (eventSlave.belly >= 100000) {
						t.push(`一旦完全插入，你便从腋下将${him}托起，调整站姿以承受${his} ${belly}腹部的重量，把${him}悬在半空中，被你插入。在这个颇有难度的姿势下，你没法太用力地抽插${him}，但这样托举${him}的费力让你不得不使劲发力，带来极佳的快感。${PC.vagina !== -1 ? `这个体位让你的阴茎向上翘起，当你在……里进进出出时，会在你的小穴里产生一种美妙的按摩般快感 ${him}.` : ""}`);
						if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
							t.push(`过了一会儿，你尽可能地把${him}高高抬起，让自己的阳具脱出，然后又把${him}放低回去，不顾奴隶焦急的哀求，强行顶进${his}的臀部。`);
							t.push(VCheck.Both(eventSlave, 1, 1));
							t.push(`你不会花太长时间就能让 ${his} 的屁股灌满精液。`);
						} else {
							t.push((canDoVaginal(eventSlave)) ? fuckVagina() : fuckAss());
						}
						t.push("你明天还会感受到这个的。");
					} else {
						t.push(`一旦完全插入，你把${his}的双手抬到${his}头部两侧，握住你位于${him}身后的肩膀，然后抄起${his}的双腿，把${him}举起来贴在你的胸前，悬在半空中，被你插入。在这个颇有难度的姿势下，你没法太用力地抽插${him}，但这样托举${himself}的费力迫使${him}紧紧收缩${his}肌肉，带来极佳的快感。${PC.vagina !== -1 ? `这个体位让你的阴茎向上翘起，当你在……里进进出出时，会在你的小穴里产生一种美妙的按摩般快感 ${him}.` : ""}`);
						if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
							t.push(`过了一会儿，你尽可能地把${him}高高抬起，让自己的阳具脱出，然后又把${him}放低回去，不顾奴隶焦急的哀求，强行顶进${his}的臀部。`);
							t.push(VCheck.Both(eventSlave, 1, 1));
							t.push(`你不会花太长时间就能让 ${his} 的屁股灌满精液。`);
						} else {
							t.push((canDoVaginal(eventSlave)) ? fuckVagina() : fuckAss());
						}
					}
				}

				function fuckVagina() {
					return `${VCheck.Vaginal(eventSlave, 1)} 不久之后，你就会把精液填满 ${his} 的阴道。`;
				}

				function fuckAss() {
					return `${VCheck.Anal(eventSlave, 1)} 不久之后，你就会把精液填满 ${his} 的肛门。`;
				}

				t.push(`你告诉颤抖的性玩具，${he}不必为${his}的需求感到难为情。<span class="mediumaquamarine">${He}似乎松了口气</span>，因为${he}正在成为的这个性存在至少对你而言是可以接受的。`);
				eventSlave.trust += 4;
				return t;
			}

			function lick() {
				t = [];

				t.push(`你牵起${him}的手，带着${PC.belly >= 10000 ? "waddle" : "walk"}走向淋浴间。突然失去你的贴近，粗暴地把${him}从${his}的性幻想中拽了出来，但${he}还是心甘情愿地跟了上来，也许是被你一路上脱掉运动服时的景象分了神。到了那里，你把${him}也拉了进去，却没有打开水。相反，你让${him}给你洗澡。${he}没明白，转身要去开淋浴，但你抓住了${him}，把两根汗湿的手指伸进奴隶顺从的嘴里。${He}吮吸着它们，在这简单的任务中寻求逃避，随后明白了你的意思。${He}用${his}的舌头沿着你的手臂向上舔，尽${he}所能吮吸掉你身上咸涩的汗水。很快，${he}弯下腰，朝你的`);
				if (PC.dick !== 0 && PC.vagina !== -1) {
					t.push("cock and cunt");
				} else if (PC.dick !== 0) {
					t.push("cock");
				} else if (PC.vagina !== -1) {
					t.push("cunt");
				}
				t.push(`但你再次把${him}拉起来，并告诉${him}最后再做那个。`);
				if (PC.belly >= 60000) {
					t.push(`${He}沿着你的妊娠线一路舔吮${his}向上，很快找到了几乎同样美妙的东西。当${he}到达你${PC.preg >= 22 ? "popped" : "flattened"}的肚脐时，你把${his}的头按在那里停留了一会儿，品味着这情色的快感，然后才把${him}推向你那宽阔腹部的其余地方。`);
				} else if (PC.belly >= 5000) {
					t.push(`${He}沿着你的妊娠线一路舔吮${his}向上，很快找到了几乎同样美妙的东西。当${he}到达你${PC.preg >= 22 ? "popped" : "flattened"}的肚脐时，你把${his}的头按在那里停留了一会儿，品味着这情色的快感。`);
				} else if (PC.boobs >= 1400) {
					t.push(`${He}沿着你巨大双乳间汗湿的乳沟一路舔吮${his}向上，很快找到了几乎同样美妙的东西。当${he}到达你的乳头时，你把${his}的头按在那里停留了一会儿，享受着${his}的舌头。`);
				} else if (PC.boobs >= 1200) {
					t.push(`${He}沿着你硕大双乳间汗湿的乳沟一路舔吮${his}向上，很快找到了几乎同样美妙的东西。当${he}到达你的乳头时，你把${his}的头按在那里停留了一会儿，享受着${his}的舌头。`);
				} else if (PC.boobs >= 1000) {
					t.push(`${He}很快就找到了一个几乎同样美妙的办法，${his}沿着你丰满双乳间汗湿的乳沟一路向上舔吮。当${he}到达你的乳头时，你将${his}的头按在那里一会儿，享受着${his}的舌头。`);
				} else if (PC.boobs >= 300) {
					t.push(`${He}很快就找到了一个几乎同样美妙的办法，${his}沿着你双乳间汗湿的乳沟一路向上舔吮。当${he}到达你的乳头时，你将${his}的头按在那里一会儿，享受着${his}的舌头。`);
				} else {
					t.push(`${He}只好将就着亲吻并舔舐${his}，一路向上经过你的腹肌、胸肌，还有`);
					if (PC.title === 0) {
						t.push(`不存在的乳房。当 ${he} 触及你的乳头时，你将 ${his} 的头按在那里一段时间，享受 ${his} 的舌头。`);
					} else {
						t.push(`锁骨，然后羞怯地吸吮你大量出汗时沿着两侧太阳穴流下的汗线。`);
					}
				}
				t.push(`当你享受够了舌头浴后，你伸手打开淋浴，温水让奴隶发出一声低吟。你引导${him}朝向你的`);
				if (PC.dick === 0) {
					t.push(`傻逼，而且 ${he} 兴致勃勃地把你吃掉`);
				} else {
					t.push(`坚硬的阴茎，而${he}给你一个热情的口交 ${PC.vagina !== -1 ? `before turning ${his} oral attentions to your pussy` : ""}`);
				}
				t.push(`随着水流在你们身上流淌。在抬头凝视片刻，让水流顺着脸颊滑落许久后，你轻声告诉${him}去自慰，然后张开嘴喝下倾泻而下的雨水。你闭着眼睛抵挡着水流，唯一能表明${he}听从命令的迹象，是${he}吸吮力度的略微增强，以及一丝微弱的`);
				if (canDoVaginal(eventSlave)) {
					t.push("schlicking");
				} else if (eventSlave.dick > 0 && canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					t.push("wanking");
				} else {
					t.push("rubbing");
				}
				t.push(`${he}自慰时的声响。${He}一定<span class="devotion inc">觉得你相当迷人，</span>因为一边在淋浴时为你口交一边玩弄${himself}，让${him}几乎以有失体面的速度达到了高潮。`);
				eventSlave.devotion += 4;
				seX(eventSlave, "oral", PC, "penetrative");
				return t;
			}
			return frag;
		}

		function released() {
			t = [];
			t.push(`你放开了${him}，${he}便匆匆离开，继续过${his}的一天。但${his}对你的迷恋并未消退，在你面前让${himself}出丑的尴尬也同样挥之不去。这段经历让${him}<span class="trust dec">有些担心</span>身为你的奴隶的生活会如何影响${him}，但<span class="devotion inc">越来越迷恋</span>你。不久之后，爱意将战胜疑虑。`);
			eventSlave.devotion += 4;
			eventSlave.trust -= 2;
			return t;
		}

		function virginityWarning() {
			if (V.PC.dick > 0) {
				if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
					return `此选项将夺走${his}的童贞`;
				} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0)) {
					return `此选项将剥夺 ${his} 的肛门处女膜`;
				}
			}
			return null;
		}
	}
};
