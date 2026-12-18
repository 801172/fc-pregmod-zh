App.Events.SETheSirenStrikesBack = class SETheSirenStrikesBack extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSPaternalistDecoration === 100
		];
	}

	castActors() {
		return (this.actors.length > 0); // this event must be cast when queued
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";
		App.UI.StoryCaption.encyclopedia = "Enslaving People";
		V.swanSong = 3;

		const swan = getSlave(this.actors[0]); // may be undefined, if the swan was sold/killed since recPaternalistSwanSong

		const minAge = (V.pedoMode === 1) ? 16 : 30;
		const producer = GenerateNewSlave(null, {
			minAge: minAge, maxAge: 40, ageOverridesPedoMode: 1, disableDisability: 1
		});
		producer.origin = "$He 被带给你，以偿还 $he 对你一名奴隶所做的事。";
		producer.career = "a producer";
		producer.devotion = random(-70, 30);
		producer.trust = random(-100, -70);
		setHealth(producer, jsRandom(-20, 20), Math.max(normalRandInt(0, 2), 0), Math.max(normalRandInt(0, 2), 0), 0, jsRandom(0, 20));
		producer.anus = 0;
		if (producer.vagina > -1) {
			producer.vagina = 1;
			producer.preg = 0;
			producer.contraceptives = 1;
		}
		if (producer.dick > 0) {
			producer.skill.penetrative = 15;
		}
		producer.skill.vaginal = 0;
		producer.skill.oral = 0;
		producer.skill.anal = 0;
		producer.behavioralFlaw = "none";
		producer.hStyle = "neat";
		producer.pubicHStyle = "waxed";
		producer.underArmHStyle = "waxed";
		producer.intelligenceImplant = 30;
		producer.intelligence = 100;
		producer.prestige = 3;
		producer.prestigeDesc = "$He 曾是知名音乐制作人，臭名昭著，因为音乐人总在 $his 看守时消失。";
		producer.accent = 1;
		producer.clothes = "nice business attire";
		const {
			He,
			he, him, his
		} = getPronouns(swan ? swan : {pronoun: App.Data.Pronouns.Kind.neutral});
		const {
			He2,
			he2, hers2, him2, his2, girl2,
		} = getPronouns(producer).appendSuffix("2");

		App.Events.drawEventArt(node, producer);

		App.Events.addParagraph(node, [`自从你得到这位音乐神童后，已经过去了几周，你不禁注意到，每当${he}不工作时，${his}总是愁眉苦脸，嘟囔着“总有一天要报仇”或“希望${his}制作人能为发生的事付出代价”。你决定调查这起事件，并指示${V.assistant.name}去调查${his}唱片公司的财务状况。事实证明，这名奴隶不仅因为${his}的演出收益而不应被奴役，而且还有某个人一直把那笔钱据为己有。你悬赏${his}制作人并等待回应。令人惊讶的是，一名赏金猎人很快给出了答复。那个卑鄙的制作人从未离开生态建筑，而是选择利用你为音乐会安排的客人住宿。直到悬赏公告发出，${he2}才意识到${his2}的危险并试图逃跑。赏金猎人真的揪着逃跑者的衣领，把他拖进你的顶层公寓，并把${him2}扔到你脚边。当你的目光与${hers2}相遇时，这个懦夫瑟瑟发抖。`]);

		App.Events.addParagraph(node, [`“求求你，别伤害我！我会出钱让我送去给你的那个奴隶获释，甚至让 ${him} 过上 ${he} 本该拥有的生活——如果我没有挪用那些利润的话！”`]);

		if (swan && swan.fuckdoll === 0 && swan.fetish !== Fetish.MINDBROKEN) {
			const {title: Master} = getEnunciation(swan);
			r.push(`就在你脚边的小黄鼠狼完事时，${swan.slaveName}`);
			if (canWalk(swan)) {
				r.push(`walks in,`);
			} else {
				r.push(`is carried in,`);
			}
			r.push(`${his}的脸上迅速浮现出纯粹愤怒与憎恨的怒容。`);
			if (canTalk(swan)) {
				r.push(`“${Master}，请让我向这个卑鄙的人渣报仇，”${he}嘶声说道。“我保证不会杀了${him2}，只要把${him2}伤得足够重，让${him2}知道${he2}给我造成的痛苦就行。”`);
			} else {
				r.push(`${He}也许已经不能再说话了，但${his}对你的请求在${his}脸上表现得非常清楚。`);
			}

			App.Events.addParagraph(node, r);

			const choices = [];
			choices.push(new App.Events.Result(`Enslave ${him2}`, enslave));
			if (!isAmputee(swan)) {
				choices.push(new App.Events.Result(`奴役${him2}并将${him2}扔给${swan.slaveName}`, throwTo));
			}
			App.Events.addResponses(node, choices);
		} else {
			App.Events.addParagraph(node, [`你告诉脚下那个懦夫，那个奴隶早已不在了，这让${him2}对${his2}严峻的处境更加惊慌。`]);

			App.Events.addResponses(node, [
				new App.Events.Result(`Enslave ${him2}`, enslaveNoSwan),
				new App.Events.Result(`奴役${him2}并惩罚${him2}他们的行为`, enslaveAndPunish)
			]);
		}

		function enslave() {
			return [
				`你决定让这个懦夫免遭 ${his2} 前下属的怒火，干脆把 ${him2} 奴役了。`,
				App.UI.newSlaveIntro(producer)
			];
		}

		function throwTo() {
			const frag = new DocumentFragment();
			let r = [];
			producer.clothes = "no clothing";
			healthDamage(producer, 20);
			swan.devotion += 2;
			swan.trust += 2;
			App.Events.refreshEventArt(producer);

			r.push(`你决定给这位受害的神童一个报复的机会。${He}走到${his}的前任老板身边，开始抚摸这个卑鄙的窃贼，而${he2}因预感到即将发生的事而颤抖。当${he}向下移动时，${he}加大力道，正好压在生殖器上。懦弱的前主管痛得尖叫，本能地试图避开那`);
			if (hasAnyArms(swan)) {
				r.push(`hand`);
			} else {
				r.push(`foot`);
			}
			r.push(`碾压${his2}身体最敏感的部位。在懦夫痛苦尖叫了几分钟后，${his2}曾经的受害者站起身，狠狠地`);
			if (hasBothLegs(swan)) {
				r.push(`kick`);
			} else if (hasAnyLegs(swan)) {
				r.push(`stomp`);
			} else {
				r.push(`punch`);
			}
			r.push(`作用于生殖器，又引来一声尖叫，并使${his}的前老板蜷缩成胎儿姿势。你派人叫来另一名奴隶，把呜咽着的奴隶${girl2}拖到${his2}脚边接受检查。获得复仇的机会提高了${swan.slaveName}的<span class="hotpink">忠诚</span>和<span class="mediumaquamarine">信任。</span>`);
			if (swan.fetish !== "sadist" && fetishChangeChance(swan) > jsRandom(0, 100)) {
				r.push(`虐待生产者已导致${him} <span class="lightcoral">对施虐产生了喜好。</span>`);
				swan.fetish = "sadist";
				swan.fetishKnown = 1;
				swan.fetishStrength = 20;
			} else if (swan.fetish === "sadist") {
				if (swan.fetishKnown === 1) {
					r.push(`虐待生产者提高了${his} <span class="lightcoral">对施虐的喜好。</span>`);
					swan.fetishStrength += 5;
				} else {
					r.push(`虐待生产者揭示了${his} <span class="lightcoral">对施虐的喜好！</span>`);
					swan.fetishKnown = 1;
				}
			}
			r.push(App.UI.newSlaveIntro(producer));
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function enslaveNoSwan() {
			const frag = new DocumentFragment();
			let r = [];
			producer.clothes = "no clothing";
			App.Events.refreshEventArt(producer);
			r.push(`你让这个懦夫免受${he2}应得的痛苦与羞辱，直接奴役了${him2}。`);
			r.push(App.UI.newSlaveIntro(producer));
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function enslaveAndPunish() {
			const frag = new DocumentFragment();
			let r = [];
			producer.clothes = "no clothing";
			App.Events.refreshEventArt(producer);
			r.push(`你认定这个懦夫需要更多惩罚。你命人拿来一条鞭子，朝${him2}抽了好几鞭，鞭鞭落在${his2}裸露的生殖器上。${He2}每次挨鞭都惨叫出声，${his2}的下体布满愤怒的红肿鞭痕，有些甚至微微渗血。惨叫声停下后，你觉得目前的惩罚已经足够，便命人把那个沦为奴隶的制作人拖到${his2}脚边，好好检查一番。`);
			r.push(App.UI.newSlaveIntro(producer));
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
