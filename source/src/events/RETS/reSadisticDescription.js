// cSpell:ignore hurn

App.Events.RETSSadisticDescription = class RETSSadisticDescription extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.universalRulesConsent === 0,
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.anus > 0,
				canTalk,
				canWalk,
				canHear,
				hasAnyArms,
				s => s.devotion > 50,
				s => s.fetish === "sadist" || s.fetish === "dom" || s.energy > 95,
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canWalk,
				canTalk,
				canSee,
				canHear,
				isSlaveAvailable,
				s => s.devotion <= 20,
				s => (s.fetish !== "buttslut" || s.fetishKnown === 0),
				s => s.anus === 0,
				canDoAnal,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const arms = hasBothArms(eventSlave) ? "arms" : "arm";
		const {
			He2, he2, his2, him2, hers2, girl2, himself2
		} = getPronouns(subSlave).appendSuffix("2");
		const {
			HeP, heP, hisP
		} = getPronouns(V.PC).appendSuffix("P");

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, [eventSlave, subSlave], [eventSlave.clothes, "no clothing"]);
		node.appendChild(artDiv);

		seX(subSlave, "anal", eventSlave, "penetrative");

		let t = [];

		t.push(`你照看你的奴隶，其中一群人正要去睡觉。`);
		t.push(App.UI.DOM.slaveDescriptionDialog(subSlave));
		t.push(`finds`);
		t.push(contextualIntro(subSlave, eventSlave, true));
		t.push(`挡在通往${hers2}的路上。可怜的${subSlave.slaveName}看到${eventSlave.slaveName}那捕食者般的表情，不由得畏缩起来，但这个发情的奴隶并没有立刻扑上来。相反，${he}开始绕着${subSlave.slaveName}走动，其${subSlave.skin}身体赤裸着，准备就寝，一边摸索、戳弄${him2}，而${subSlave.slaveName}则吓得瑟瑟发抖。最后，${eventSlave.slaveName}悄悄绕到${subSlave.slaveName}身后，`);
		if (eventSlave.belly >= 5000) {
			t.push(`直到 ${his} 隆起的肚子顶到 ${his2} 的后背，之前`);
		}
		t.push(`将${his}的${arms}缠绕在${subSlave.slaveName}的`);
		if (subSlave.bellyPreg >= 10000) {
			t.push(`pregnant`);
		} else if (subSlave.weight > 95) {
			t.push(`fat`);
		} else if (subSlave.bellyPreg >= 1500) {
			t.push(`pregnant`);
		} else if (subSlave.weight > 10) {
			t.push(`chubby`);
		} else if (subSlave.muscles > 60) {
			t.push(`ripped`);
		} else if (subSlave.muscles > 5) {
			t.push(`toned`);
		} else if (subSlave.weight >= -10) {
			t.push(`trim`);
		} else {
			t.push(`skinny`);
		}
		t.push(`腰围到罩杯 ${his2}`);
		if (subSlave.dick > 0) {
			t.push(`cock`);
		} else if (subSlave.vagina === -1) {
			t.push(`asshole`);
		} else {
			t.push(`pussy`);
		}
		t.push(`占有欲十足地用 ${hasBothArms(eventSlave) ? `one` : `${his}`} hand.`);
		if (hasAnyEyes(subSlave)) {
			t.push(`${subSlave.slaveName}关闭了${his2}的${App.Desc.eyesColor(subSlave)}。`);
		}

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 在 ${subSlave.slaveName} 耳边轻笑，柔声低吟，`);
		if (subSlave.bellyPreg >= 120000) {
			t.push(Spoken(eventSlave, `"你这个怀孕的贱货。看看你体内有多少个孩子被强行塞进去；猜猜这就是你为什么是奴隶的原因。你除了当个繁殖的母狗什么都做不了。"`));
		} else if (subSlave.dick > 0) {
			if (subSlave.dick < 3) {
				t.push(Spoken(eventSlave, `"你这个没用的小婊子。你那可怜的小阴茎难怪你会沦为奴隶。"`));
			} else if (subSlave.balls === 0) {
				t.push(Spoken(eventSlave, `"你这个可悲的小贱人。你的鸡鸡现在不硬了吧？你再也不会fuck任何人了，贱人。"`));
			} else {
				t.push(Spoken(eventSlave, `“你这个又大又悲惨的傻逼。你有不错的鸡巴，对吧？可惜你现在只能用来夹鸡巴了。”`));
			}
		} else if (subSlave.belly >= 5000) {
			if (subSlave.bellyPreg >= 3000) {
				t.push(Spoken(eventSlave, `"你这个怀孕的贱人。你以为我因为你会怀孕就对你手下留情？想得美。"`));
			} else if (subSlave.bellyImplant >= 3000) {
				t.push(Spoken(eventSlave, `"你这个吹气球的妓女。你以为我会被假怀孕骗到吗？没门。"`));
			} else {
				t.push(Spoken(eventSlave, `"你这个肥胖的妓女。我们要看看需要多少次强奸，才能让你流出来。"`));
			}
		} else if (subSlave.bellyPreg >= 1500) {
			t.push(Spoken(eventSlave, `"你这个又肥又贱的婊子。你以为你日益增大的怀孕能让你免于被强奸吗？"`));
		} else if (subSlave.skill.vaginal > 30) {
			t.push(Spoken(eventSlave, `"你这个可怜又抱歉的妓女。你以为你在床上表现得不错，对吧？你根本一无所知。"`));
		} else if (subSlave.vagina > 2) {
			t.push(Spoken(eventSlave, `"你这个可怜的、张着嘴的贱人。你以为你知道被痛打是什么感觉，对吗？你根本一无所知。"`));
		} else if (subSlave.weight > 130) {
			t.push(Spoken(eventSlave, `"你这个又肥又贱的妓女。你有巨大的肚子，对吧？又肥又丑不会救得了你。你会被强奸的。"`));
		} else if (subSlave.muscles > 30) {
			t.push(Spoken(eventSlave, `"你这个可怜的大家伙。你以为这些肌肉能救得了你吗？你马上就会被强奸了。"`));
		} else if (subSlave.weight > 10) {
			t.push(Spoken(eventSlave, `"你这个又肥又贱的妓女。你有圆滚滚的肚子，对吧？又肥又丑不会救得了你。你会被强奸的。"`));
		} else if (subSlave.intelligenceImplant >= 15) {
			t.push(Spoken(eventSlave, `"你这个书呆子妓女。你以为你那些通过的课程能救你免于被强奸吗？"`));
		} else {
			t.push(Spoken(eventSlave, `"你这个愚蠢的贱人。可惜你从来没上过学，也许你本可以学到一些东西，而不是沦为一个fuck奴隶。"`));
		}

		t.push(`${He}磨蹭着疲软的${subSlave.slaveName}，然后继续说道：“我感觉到你的`);
		if (subSlave.butt > 4) {
			t.push(`fat`);
		} else if (subSlave.butt > 2) {
			t.push(`big`);
		} else {
			t.push(`tiny little`);
		}
		t.push(`刚才臀部一紧。" ${He} 给了 ${subSlave.slaveName} 的`);
		if (subSlave.balls > 0 && subSlave.scrotum > 0) {
			t.push(`对睾丸轻轻一捏。`);
		} else if (subSlave.dick > 0) {
			t.push(`dick a gentle tug.`);
		} else if (subSlave.vagina === -1) {
			t.push(`对肛门轻柔按摩。`);
		} else {
			t.push(`阴唇轻柔按摩。`);
		}
		t.push(Spoken(eventSlave, `"${HeP}还没从后面fuck你呢，${heP}？这会很疼，你这个小贱货。${HeP}会把你按住，然后往里捅${hisP}。"`));
		t.push(Spoken(eventSlave, (V.PC.dick !== 0) ? "huge cockhead" : "biggest strap-on"));
		t.push(Spoken(eventSlave, `紧贴着这个紧致的小洞。"`));
		t.push(`${He} 摸着颤抖的奴隶的处女肛门，小心不要插入。`);
		t.push(Spoken(eventSlave, `"你将努力像一个乖巧的${girl2}一样放松。但那将会非常巨大。它会灼烧你。然后你会惊慌，挣扎，而${heP}会把你按住，一边尖叫一边哭泣，同时强奸你的屁股。"`));

		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${subSlave.slaveName}保持着${his2}`);
		if (hasBothEyes(subSlave)) {
			t.push(`双眼紧闭，${his2}`);
		} else if (hasAnyEyes(subSlave)) {
			t.push(`眼睛紧闭，${his2}`);
		}
		if (hasBothArms(subSlave)) {
			t.push(`双手垂在${his2}身侧，握成拳头，`);
		} else {
			t.push(`手垂在${his2}身侧，攥成拳头，`);
		}
		t.push(`但${his2}的自制力终于崩溃，${he2}发出一声巨大的抽泣，然后放声大哭。`);

		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`${He}'s not wrong`, analFuck, virginityWarning()),
			new App.Events.Result("这听起来像是经验之谈", turntables),
		]);

		function virginityWarning() {
			if (subSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}

		function analFuck() {
			t = [];

			t.push(`你用中性的语气问${eventSlave.slaveName}，${he}说了什么。${He}飞快地瞥了你一眼，不确定自己该兴奋还是害怕，但还是吸了口气让${himself}镇定下来，然后开始说。至于${his2}，${subSlave.slaveName}徒劳地试图在你面前止住哭泣。当${eventSlave.slaveName}说到`);
			t.push(Spoken(eventSlave, `“${HeP}会按住你，把${hisP} ${V.PC.dick !== 0 ? "huge cockhead" : "biggest strap-on"}直接抵在这个紧致的小洞上，”`));
			t.push(`你抬起一只手让${him}停下。${He}照做了，你突然把${subSlave.slaveName}推向沙发。${He2}脸朝下猛撞进坐垫里，已经吓得抽泣起来。你一只手放在${his2} ${subSlave.skin}的背上按住${him2}，然后用另一只手给你的${V.PC.dick !== 0 ? "penis" : "strap-on"}涂上一些润滑液，再将它抵在那个颤抖的奴隶的处女肛门上。${He2}痛苦地颤抖着，使得`);
			if (V.PC.dick !== 0) {
				t.push(`你的阴茎去摩擦美味的`);
			} else {
				t.push(`假阳具滑稽地滑入`);
			}
			t.push(`沿着 ${his2} 的臀缝上下。你对 ${eventSlave.slaveName} 做出挑逗手势，而 ${he} 继续，`);
			t.push(Spoken(eventSlave, `"你要像乖乖的小${girl2}那样尽力放松。"`));
			t.push(`${subSlave.slaveName} 极度地深吸了一口气。${eventSlave.slaveName} 得到了这个主意（而且根据 ${his} 愤怒的自慰来看，显然很喜欢），惊呼道，`);
			t.push(Spoken(eventSlave, `"但它会非常大！会很烧！"`));
			t.push(`在这里，你开始施加不可阻挡的压力。${subSlave.slaveName} 又勉强深吸了一口气，但这变成了一声痛苦的尖叫，${he2} 拼命想钻进沙发里，躲开那穿透`);
			if (V.PC.dick !== 0) {
				t.push(`肉棒。`);
			} else {
				t.push(`strap-on.`);
			}
			t.push(Spoken(eventSlave, `"你会惊慌，会挣扎，而${heP}会把你按住，一边让你尖叫哭泣，一边强奸你的屁股……"`));
			t.push(`${eventSlave.slaveName} trails off as ${he} shakes with orgasm; ${he} doesn't say any more, but the <span class="hotpink">wild satisfaction</span>`);
			if (canSee(eventSlave)) {
				t.push(`在${his} ${App.Desc.eyesColor(subSlave)}中`);
			} else {
				t.push(`on ${his} face`);
			}
			t.push(`${him}这么说。与此同时，${subSlave.slaveName}一团糟，但<span class="gold">恐惧地</span>赶紧服从你的命令去清理${himself2}，并隐藏${his2} <span class="mediumorchid">仇恨</span>，而${he2}小心翼翼地给${his2} <span class="lime">松弛的屁股灌肠。</span>`);
			eventSlave.devotion += 5;
			subSlave.trust -= 10;
			subSlave.devotion -= 5;
			seX(subSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(subSlave, 5, 1, V.PC);
			}

			return t;
		}

		function turntables() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, [eventSlave, subSlave], ["no clothing", "no clothing"]);
			t = [];

			t.push(`你走近，对${eventSlave.slaveName}说这听起来像是${he}的经验之谈。${He}紧张地瞥了你一眼，但同意了。你让${him}继续，于是${he}转向困惑的${subSlave.slaveName}，嘟囔道，`);
			t.push(Spoken(eventSlave, `我第一次也不轻松。`));
			t.push(`${He}在你滑到${him}身后时倒吸一口气，你的双手蜿蜒环上${his}`);
			if (eventSlave.boobs > 2000) {
				t.push(`massive tits`);
			} else if (eventSlave.boobs > 1000) {
				t.push(`big boobs`);
			} else if (eventSlave.boobs > 400) {
				t.push(`prominent breasts`);
			} else {
				t.push(`chest`);
			}
			t.push(`去捏${his} ${eventSlave.nipples}的乳头。你在${his}耳边低语，命令${him}再慢慢讲一遍${his}的小故事。`);
			t.push(Spoken(eventSlave, `“${HeP}会按住你，把${hisP} ${(V.PC.dick !== 0) ? "huge cockhead" : "biggest strap-on"}直接抵在这个紧致的小洞上，”`));
			t.push(`${he}对${subSlave.slaveName}说道。可怜的${girl2}不知所措，于是${he2}只是站着`);
			if (canHear(subSlave)) {
				t.push(`and listens,`);
			} else {
				t.push(`still,`);
			}
			if (canSee(subSlave)) {
				t.push(`watching`);
			} else {
				t.push(`staring`);
			}
			t.push(`当${eventSlave.slaveName}笨拙地说话时。这一次${He}远没有那么令人生畏，在你摆弄你的……时气喘吁吁地说出这些话`);
			if (V.PC.dick !== 0) {
				t.push(`cock`);
			} else {
				t.push(`strap-on`);
			}
			t.push(`against ${his}`);
			if (eventSlave.anus > 2) {
				t.push(`loose butthole`);
			} else if (eventSlave.anus > 1) {
				t.push(`experienced ass`);
			} else {
				t.push(`tight butthole`);
			}
			t.push(`适合站立式肛交。`);
			t.push(Spoken(eventSlave, `"你要像乖乖的小${girl2}那样尽力放松，"`));
			t.push(`${he} 呻吟着。`);
			if ((eventSlave.dick > 0) && !canAchieveErection(eventSlave)) {
				t.push(`${His} 软趴趴的鸡巴无力地垂着，当你抵住 ${his} 的后门时，它却在滴着前列腺液。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${He} 有勃起。`);
			} else if (eventSlave.clit > 0) {
				t.push(`当你把${him}推到合适的位置时，你的手擦过了${his}极度勃起的阴蒂。`);
			} else {
				t.push(`当你把${him}推到位置上时，你的手擦过${his}大腿内侧的湿润。`);
			}
			t.push(`这个贱人正在享受这一切。`);
			t.push(Spoken(eventSlave, `"但它会好大——会灼——灼——灼——灼烧……哦……"`));
			t.push(`你正插在 ${his} 的屁股里猛烈抽插，`);
			if (subSlave.belly >= 5000) {
				t.push(`一只手放在${his}的髋部，另一只手环着${his}隆起的肚子`);
			} else {
				t.push(`双手握住${his}的臀部，并且`);
			}
			t.push(`${his}的臀部顶着你的胯部弹跳，同时你的`);
			if (V.PC.dick !== 0) {
				t.push(`cock`);
			} else {
				t.push(`strap-on`);
			}
			t.push(`滑入${him}体内。你狠狠地抽了${his}的屁股一巴掌，并告诉${him}继续做。${He}摇摇头${his}，努力重新集中注意力，喘着气说，`);
			t.push(Spoken(eventSlave, `"你会惊慌——而且——而且——哦——s-挣扎，而${heP}会把你按住，哦，疼，然后在你屁股上强暴你，哦，请${getWrittenTitle(eventSlave)}，你尖叫，哦，哭泣……哦……啊。"`));
			t.push(`${He} feels your`);
			if (V.PC.dick !== 0) {
				t.push(`滚烫的精液射进${his}的屁眼`);
			} else {
				t.push(`own orgasm`);
			}
			t.push(`而你的手松开了，它湿滑地从你身上滑落，`);
			if ((eventSlave.dick > 0) && !canAchieveErection(eventSlave)) {
				t.push(`${his}自己混乱的小高潮顺着${his}的腿流下，与从${his}的肛门滴落的精液汇合。`);
			} else if (eventSlave.dick > 0) {
				t.push(`绕过 ${he} 射在地板上的那摊东西，努力让你的精液留在 ${his} 的屁股里。`);
			} else {
				t.push(`${his} 的女性分泌物顺着 ${his} 的腿流下，与从 ${his} 的肛门滴落的精液汇合。`);
			}
			t.push(`${He}小心翼翼地走向浴室清理，看起来比你进来时<span class="hotpink">顺从</span>得多。${subSlave.slaveName}仍盯着`);
			if (canSee(subSlave)) {
				t.push(`at you.`);
			} else {
				t.push(`towards you.`);
			}
			t.push(`那里有一点<span class="gold">恐惧</span>，但也有一些<span class="hotpink">敬畏，</span>。`);
			eventSlave.devotion += 5;
			seX(eventSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 5, 1, V.PC);
			}
			subSlave.trust -= 5;
			subSlave.devotion += 5;
			return t;
		}
	}
};
