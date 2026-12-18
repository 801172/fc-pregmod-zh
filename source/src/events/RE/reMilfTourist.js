App.Events.REMilfTourist = class REMilfTourist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].prosperity >= 100,
			() => V.rep > random(1, 30000) || (V.debugMode > 0 && V.debugModeEventSelection > 0)
		];
	}

	actorPrerequisites() {
		return [[
			(s) => s.devotion > 20,
			(s) => [Job.PUBLIC, Job.CLUB].includes(s.assignment),
			canTalk,
			canWalk,
		]];
	}

	execute(node) {
		const r = [];

		const milfSlave = getSlave(this.actors[0]);

		const tourist = GenerateNewSlave("XX", {
			minAge: 36, maxAge: 42, ageOverridesPedoMode: 1, race: "nonslave", disableDisability: 1
		});
		tourist.origin = "$He作为游客来到你的生态建筑，却发现$himself被奴役了。";
		tourist.devotion = random(-70, -55);
		tourist.trust = random(-45, -25);
		setHealth(tourist, jsRandom(10, 20), undefined, undefined, undefined, 5);
		tourist.vagina++;
		tourist.hips = 2;
		tourist.butt = random(4, 6);
		tourist.boobs = 100 * random(10, 18);
		tourist.natural.boobs = tourist.boobs - 400;
		tourist.weight = random(60, 140);
		tourist.behavioralQuirk = "none";
		tourist.sexualQuirk = "none";
		tourist.canRecruit = 0;
		tourist.clothes = "conservative clothing";

		App.Events.drawEventArt(node, [milfSlave, tourist]);

		const {
			He,
			he, him, his, himself
		} = getPronouns(milfSlave);
		const {title: Master} = getEnunciation(milfSlave);

		const {
			He2,
			he2, him2, his2, himself2
		} = getPronouns(tourist).appendSuffix("2");

		const {
			HeA,
			heA, hisA, himselfA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		if (V.assistant.personality === 1) {
			r.push(`${capFirstChar(V.assistant.name)} 的`);
			if (V.assistant.appearance === "normal") {
				r.push(`symbol`);
			} else {
				r.push(`${V.assistant.appearance} 化身`);
			}
			r.push(`在正午时分出现在你的桌上。 "Something unusual for you, ${properTitle()}," ${heA} says. "${milfSlave.slaveName} is out doing public service. A tourist from the old world accosted ${him}. ${milfSlave.slaveName} thought ${he2} 是个想找乐子的有钱市民 ${him}, but it turns out ${he2} just wanted a tour guide. It was a reasonable mistake; ${he2} seems wealthy. ${He} has been showing ${him2} around for the last half hour. Now ${he2}'s asked ${him} if ${he2} can meet you." ${HeA} displays a video feed showing ${milfSlave.slaveName} 与那位涉事游客一同站在主广场上。 ${He2}'刚步入中年，身材十分丰腴，下身七分裤包裹着 ${his2} 母性十足的丰臀，一件羊绒毛衣却含蓄地遮掩着 ${his2} generous bust. ${He2}'s blushing as ${he2} asks your slave a discreet question about public sex in the arcology, brought on by the sight of a couple of citizens spitroasting a slave. Your personal assistant's avatar`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`露出 ${hisA} 的獠牙，并在乳头高度做出捏的动作。`);
					break;
				case "shemale":
					r.push(`对 ${hisA} 自己的胸部做出夸张的姿势并吹口哨。`);
					break;
				case "amazon":
					r.push(`富有暗示意味地挥舞着棍棒。`);
					break;
				case "businesswoman":
					r.push(`越过${hisA}眼镜的上方上下打量这名游客。`);
					break;
				case "schoolgirl":
					r.push(`毫不掩饰地盯着游客的屁股。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`绕着游客飞快地转，仔细打量${him2}。`);
					break;
				case "hypergoddess":
				case "goddess":
					r.push(`眼睛 ${his2} 丰腴的臀部。`);
					break;
				case "loli":
				case "preggololi":
					r.push(`渴望地盯着${his2}巨大的乳房。`);
					break;
				case "angel":
					r.push(`看到${his2}明显的曲线时脸红了。`);
					break;
				case "cherub":
					r.push(`在${hisA}自己的胸部上做出夸张的动作。`);
					break;
				case "incubus":
					r.push(`正在勃起，非常巨大。${HeA}似乎在享受这场表演。`);
					break;
				case "succubus":
					r.push(`转过身面对你；${hisA}巨大的乳房，臀部不停晃动，一对臀部足以媲美任何母牛。"我的曲线更优美。"`);
					break;
				case "imp":
					r.push(`在乳头高度做出捏的动作，然后转身抽打 ${hisA} 自己的屁股。`);
					break;
				case "witch":
					r.push(`看到那迷人的曲线时脸红了。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`让${himselfA}膨胀起来，以模仿${his2}的身材，然后将${hisA}的手臂扭曲成一根阴茎，直接插入${hisA}的阴道中。`);
					break;
				default:
					r.push(`在恢复成${hisA}正常的符号形状之前，变成了夸张的女性形态。`);
			}
		} else {
			r.push(`${capFirstChar(V.assistant.name)}`);
			r.push(`在正午时分引起了你的注意。 "A minor matter for you, ${properTitle()}," ${heA} says. "${milfSlave.slaveName} is currently performing public service. A tourist from the old world accosted ${him}. ${milfSlave.slaveName} thought ${he2} 是一名想要与……发生性关系的富裕市民 ${him}, but it seems ${he2} just wanted a tour guide. It was a reasonable mistake; the tourist appears wealthy. ${He} has been acting as ${his2} guide for the last half hour. The tourist has asked ${him} if ${he2} can meet you." ${HeA} displays a video feed showing ${milfSlave.slaveName} 与那位涉事游客一同站在主广场上。 ${He2}'刚步入中年，身材十分丰腴，下身七分裤包裹着 ${his2} 母性十足的丰臀，一件羊绒毛衣却含蓄地遮掩着 ${his2} generous bust. ${He2}'s blushing as ${he2} 向你的奴隶低声询问城中公开性行为的事，起因是看到一对市民正前后夹击一名奴隶。`);
		}

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`Decline politely`, decline));
		choices.push(new App.Events.Result(`与 ${him2} 分享自由之城的生活`, share));
		choices.push(new App.Events.Result(`用你的赞美鼓励${him2}享用这名奴隶`, compliments));
		if (V.cash > 20000) {
			choices.push(new App.Events.Result(`Enslave ${him2}`, enslave, `这将需要一个不盈利的${cashFormat(20000)}，因为${he2}很富有，而掩盖${his2}的命运需要大量花费`));
		} else {
			choices.push(new App.Events.Result(null, null, `你负担不起${cashFormat(20000)}奴役${him2}所需的费用，因为${he2}很富有，而掩盖${his2}的命运需要相当多的花费`));
		}

		App.Events.addResponses(node, choices);

		function decline() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(
				`你让${V.assistant.name}转告${milfSlave.slaveName}你的遗憾，并给${milfSlave.slaveName}带话，表示你相信${him}即使没有你也能完美地代表你和生态建筑。${He}的<span class="trust inc">得到肯定</span>，源于你对${him}的信任。`,
				Spoken(milfSlave, `"${Master},"`),
				`${he} 在你下次见到${him}时报告说，`,
				Spoken(milfSlave, `“那个游客真的很好。而且，我最终还是让${him2}和我上了床。${He2}对于在公共场合做这件事一直犹豫又脸红，但在我第一次给${him2}口交之后，${he2}就好多了。”`),
				`${He} 对 ${himself} 很满意。`,
				Spoken(milfSlave, `“我敢打赌，${he2} <span class="reputation inc">会告诉${his2}在老家的所有朋友</span>，这里有多好玩。”`)
			);
			repX(500, "event");
			milfSlave.trust += 4;
			seX(milfSlave, "oral", "public", "penetrative");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function share() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(
				`你让${milfSlave.slaveName}把游客带上来见你。${He2}满腹疑问，想知道当生态建筑所有者是什么感觉，你最后告诉${him2}，你可以让${him2}大致体验一下。${he2}急切地问你如何体验，你指了指${milfSlave.slaveName}，告诉游客${he2}应该把那名奴隶按在沙发上，如果${he2}想知道当个性欲过旺的寡头究竟是什么滋味的话。`,
				notLesbian(),
				Spoken(milfSlave, `来fuck我吧。会很有趣的！"`),
				`那名游客转头盯着 ${him}，而 ${he} 恰好露出恰到好处的哀怨表情。`,
				Spoken(tourist, `"O-okay,"`),
				`游客小声说道，${milfSlave.slaveName}咯咯笑着，从背后抱住${him2}。${He}托住游客的一只乳房，并把${his}另一只手悄悄伸进${his2}的裤子前襟。`,
				Spoken(tourist, `"Here!?"`),
				`那名游客倒吸一口气，直直地盯着你，脸涨得更红了。你告诉${him2}，自由都市就是这么办事的：享用奴隶没什么好羞耻的。${He2}看起来半信半疑，但${he2}也没有试图躲开${milfSlave.slaveName}四处游走的${(hasBothArms(milfSlave)) ? "hands" : "hand"}。你的存在继续让${him2}不自在，直到${milfSlave.slaveName}让${him2}在沙发上依偎亲吻，以此分散了${him2}的注意力；这分散得足够彻底，使${he2}克服了${his2}的羞怯，相当不知羞耻地高潮了。`
			);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你递给${him2}一些液体勇气，以帮助${he2}恢复，但${he2}很快便克服了${his2}的犹豫。随着酒精渗透进${him2}体内，${he2}开始偷偷地看向${milfSlave.slaveName}，而${his}则尽可能地表现出诱惑。最终，这位游客无声地嘴上念着“去他妈的”，伸手过去，公然摸了摸奴隶的屁股。${milfSlave.slaveName}咯咯地笑着，淫秽地扭动身体，确保游客的手彻底地探索了奴隶的每一个部位。游客试探性地将两根手指插入${him}，而奴隶则毫不羞耻地将${himself}滑到入侵的指尖上，恳求被强奸。你将这变成了一场派对，晚上来来往往的各个奴隶都能看到${him}被游客强奸的场面。${He2}醉醺醺地向你承诺，<span class="reputation inc">告诉${his2}所有</span>朋友${he2}你的弧形城市有多棒，不过${his2}为了做到这一点，不得不咬住${milfSlave.slaveName}的一个乳头。`);
			milfSlave.trust += 4;
			seX(milfSlave, "oral", "public", "penetrative", 3);
			seX(milfSlave, "anal", "public", "penetrative", 3);
			repX(500, "event");
			addTrinket("一封来自一位熟女游客的感谢信，你让她在生态建筑中感到宾至如归");

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function compliments() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(
				`你让${milfSlave.slaveName}把游客带上来见你，双方寒暄了几句。你告诉${him2}，如果${he2}真的想体验自由都市的生活，那${he2}真该好好享用${milfSlave.slaveName}，说着指了指在${him2}身后徘徊的奴隶。${He2}脸涨得通红，但还没等${he2}结结巴巴地拒绝，奴隶就在${his2}耳边低语了几句。`,
				notLesbian(),
				Spoken(milfSlave, `give me a try."`),
				`那名游客转头盯着 ${him}，而 ${he} 恰好露出恰到好处的哀怨表情。`,
				Spoken(tourist, `"O-okay,"`),
				`游客用细小的声音说道，${milfSlave.slaveName} 咯咯笑着，从背后抱住 ${him2}。${He} 牵起游客的手，他们一起离开了你的办公室。`
			);
			App.Events.addParagraph(frag, r);
			r = [];

			r.push(
				Spoken(milfSlave, `"${Master},"`),
				`${he} 在你下次见到${him}时报告说，`,
				Spoken(milfSlave, `“那名游客人真好。还有，我最后还是让${him2}跟我上了床。${He2}本来要带我回${his2}的酒店，但我在路上就让${him2}干了我。${He2}对当众做这事一开始又犹豫又害羞，但在我第一次给${him2}口交之后，${he2}就好多了。”`),
				`${He} 对 ${himself} 很满意。`,
				Spoken(milfSlave, `“我敢打赌，${he2} <span class="reputation inc">会告诉${his2}在老家的所有朋友</span>，这里有多好玩。”`)
			);
			milfSlave.trust += 4;
			seX(milfSlave, "oral", "public", "penetrative");
			repX(500, "event");
			addTrinket("一封来自一位熟女游客的感谢信，你让她在生态建筑中感到宾至如归");

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function enslave() {
			const frag = new DocumentFragment();
			let r = [];

			tourist.clothes = "no clothing";
			App.Events.refreshEventArt(tourist);
			r.push(
				`当你的新奴隶醒来时，${his2} 的重量正挂在 ${his2} 的手腕上，双手被绑在 ${his2} 头顶上方。${He2} 并不算瘦，这个姿势让 ${his2} 的手臂很不舒服，于是 ${he2} 迷迷糊糊地站起来，发现 ${himself2} 身处牢房中央的一束光中。${He2} 正承受着严重的宿醉，而且尽管 ${he2} 没有意识到，${he2} 已被下了药。你在场，但并未露面，正从你的书桌旁目睹 ${his2} 作为奴隶的第一个清醒时刻。${He2} 并非天真无邪，所以 ${he2} 认出了那种感觉：在一夜饮酒并夹杂着剧烈的阴道、口交和肛交之后，次日清晨醒来时的感觉，但 ${he2} 记不清具体细节。几分钟后，${he2} 明白没有人会来，于是迟疑地开口：`,
				Spoken(tourist, `"Is anyone there?"`),
				`没有得到立即回答，${he2}再次瘫靠在${his2}的腕部束缚具上，开始向${himself2}哭诉。`,
				Spoken(tourist, `"为、为什么有、有人会这样做。"`)
			);
			cashX(-20000, "event", tourist);
			r.push(App.UI.newSlaveIntro(tourist));
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function notLesbian() {
			const r = [];
			r.push(
				Spoken(tourist, `“我，呃，其实不是女同性恋，”`), // tourist.behavioralFlaw = "fucking LIAR";
				`游客犹豫地回应。`
			);
			if (milfSlave.dick > 0) {
				r.push(
					Spoken(milfSlave, `“你不必这样，”`),
					`${he} purrs.`,
					Spoken(milfSlave, `"I have a cock."`),
					`${He} 滑了进去，刚好足够近以证明这一点。`,
					Spoken(milfSlave, `"请,`)
				);
			} else {
				r.push(
					Spoken(milfSlave, `和奴隶发生性关系并不会让你变成女同性恋，`),
					`${he} purrs.`,
					Spoken(milfSlave, `"这里不一样。求你了，`)
				);
			}
			return r.join(" ");
		}
	}
};

