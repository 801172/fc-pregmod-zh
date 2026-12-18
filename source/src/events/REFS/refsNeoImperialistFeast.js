App.Events.refsNeoImperialistFeast = class refsNeoImperialistFeast extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.arcologies[0].FSNeoImperialist > random(25, 100) || (V.debugMode > 0 && V.debugModeEventSelection > 0),
			() => V.arcologies[0].FSNeoImperialistLaw1 === 1,
			() => V.arcologies[0].FSNeoImperialistLaw2 === 1,
			() => V.policies.regularParties === 1
		];
	}

	execute(node) {
		const slave = GenerateNewSlave("XX", {minAge: 16, maxAge: 23, disableDisability: 1});
		slave.career = "a maid";
		slave.devotion = random(-20, 20);
		slave.trust = random(-30, 20);
		slave.face = random(25, 100);
		slave.boobs = either(100, 200, 300);
		slave.vagina = 0;
		slave.ovaries = 1;
		slave.preg = 0;
		slave.contraceptives = 1;
		slave.pubicHStyle = "waxed";
		slave.underArmHStyle = "waxed";
		slave.hips = 0;
		slave.butt = random(1, 2);
		slave.dick = 0;
		slave.foreskin = 0;
		slave.balls = 0;
		slave.anus = 0;
		slave.weight = 0;
		slave.intelligence = random(15, 100);
		slave.skill.entertainment = 45;
		slave.skill.penetrative = 0;
		slave.skill.anal = 0;
		slave.skill.oral = 0;
		slave.skill.whoring = 0;
		slave.canRecruit = 0;
		setHealth(slave, jsRandom(30, 60), 0, 0, 0, 0);

		App.Events.drawEventArt(node, slave);

		App.Events.addParagraph(node, [`尽管你经常在${V.arcologies[0].name}举办休闲派对，但精英贵族——那些甚至凌驾于你的百万富翁和社会名流之上的少数精选之人——的要求可能真的极其奢靡。每隔一段时间，他们就会吵着要更盛大的东西，而不是简单高雅的派对——一场真正的盛宴。作为这座生态建筑帝国的皇帝，组织这样的活动并规划好它，以满足你那永远饥肠辘辘的男爵们贪婪的胃口，就落在了你的肩上。`]);

		App.Events.addParagraph(node, [`筹办一场真正的盛宴可不是小事。你平常的聚会可以很简单，只需准备好食物和饮品，由你自己的女奴端上即可；但这次庆典几乎必然是一场盛大的狂欢。男爵们会期待来自世界各地的珍馐美馔、足以让他们所有人醉上十回的烈酒、异国奴隶和夜间娱乐，以及真正奢靡到极点的享乐，配得上统治者们的集会。最盛大的庆典可以连续举行好几天，只在睡觉时暂停，醒来便又回到欢庆之中。尽管这种铺张可能昂贵得令人难以承受，但最好的盛宴不只是自由城里任何人能拥有的最美好时光——它们还是多年之后仍被人铭记的日程大事。`]);

		const enormousCash = 20000;
		const moderateCash = 5000;
		const choices = [];
		if (V.cash >= enormousCash) {
			choices.push(new App.Events.Result(`计划一场空前盛大的庆典`, enormous, cashFormat(enormousCash)));
		}
		if (V.cash >= moderateCash) {
			choices.push(new App.Events.Result(`筹划一场中等规模的宴会`, moderate, cashFormat(moderateCash)));
		}

		choices.push(new App.Events.Result(`No feast this year`, refuse));

		App.Events.addResponses(node, choices);

		function enormous() {
			repX(5000, "event");
			V.arcologies[0].prosperity -= 1;
			cashX(-enormousCash, "event");
			return `你筹办的这场盛宴足以让北欧劫掠者和古代君王都自惭形秽; you <span class="cash dec">spend more money</span> in the first few days of planning than most of them would have ever seen in their lives. The Barons arrive at your penthouse on time and are immediately mystified by the overwhelming variety of foods put out on your eloquent tables, served by stunning girls in thin silks that barely conceal their perfect bodies. Entertainers of every stripe lead around flaming swords and well-trained lions, transforming your penthouse into a temporary circus of debauchery and hedonism; there are so many that you can't even remember all those you hired, and every room contains a new wonder or waiting beauty. You deliver a short speech to the Barons, Knights, and other elite you've granted the honor of attending, welcoming the lot to your home; 你话音刚落，你的一位男爵便大声鼓起掌来，并且 <span class="reputation inc">shouts your name</span> in celebration, which is quickly taken up by the rest of the room. From then on, the next few days are an absolute blur of sex, drink, drugs and food, casting aside all worries and indulging alongside the wealthiest of your arcology in a true display of ultra-hedonism. The hours blend into days of the endless celebration you've organized, until, finally, the Barons and Knights begin to shuffle out in a drunken, exhausted haze, leaving behind a trail of bones and knocked-up slavegirls. No one, yourself included, seems to be able to remember exactly what happened during those days of wild celebration, but everyone agrees that it was <span class="prosperity inc">自由城邦有史以来最盛大的派对之一。</span>`;
		}

		function moderate() {
			cashX(-moderateCash, "event");
			repX(2000, "event");
			return `这次并没有特别值得庆祝的原因，但这并不妨碍你度过一段美好的时光。你摆出一整桌昂贵的食物和饮品，由美貌的女仆们端上，迎接到来的男爵和骑士们，他们似乎都十分高兴能有机会暂时忘却统治与权力带来的烦恼——当然，在自由之城，这本来就不算特别困难。在${V.arcologies[0].name}最富有的市民和最有影响力的人群中，你尽情享用着现做的肉类，以及女仆们圆润的臀部，这是一场盛大的庆典，一切都毫无禁忌。当夜晚结束，人群终于吃饱喝足，而你也醉得几乎站不起来，只能勉强挥手送别他们时，几乎每一位男爵都带着<span class="reputation inc">愚蠢而醉醺醺的笑容离开庆典。</span>`;
		}

		function refuse() {
			repX(-2000, "event");
			return `你沉痛地宣布这次不会举办宴会，尽管你的男爵们嘀嘀咕咕。不出所料，那些自命不凡的贵族对没有宴会感到<span class="reputation dec">深感沮丧</span>，并在接下来的几周里阴阳怪气地提醒你，说你没能举办一场配得上你头衔的庆典。至少目前你的国库不必再承担另一场宴会的负担。`;
		}
	}
};
