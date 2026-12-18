App.Events.RESSRetchingCum = class RESSRetchingCum extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment !== "work as a servant",
				canStand,
				hasAnyArms,
				s => s.dietCum > 0,
				s => s.devotion <= 20,
				s => (s.fetish !== "cumslut" && s.fetish !== "masochist" && s.fetishStrength < 60) || s.fetishKnown === 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, girl
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push(`你在周初视察奴隶进食区，看着你的奴隶们来来往往，获取早晨所需的营养，并且`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`catches your attention.`);
		if (V.cockFeeder === 1) {
			t.push(`你看到${he}跪在喂食器前`);
			t.push(canSee(eventSlave) ? `阴茎，盯着它，厌恶之情明显写在${his}脸上。` : `阳具，${his} 脸上带着厌恶的表情。`);
		} else if (canSee(eventSlave)) {
			t.push(`你看到${him}盯着${his}的营养液杯，${his}脸上露出厌恶的表情。`);
		} else {
			t.push(`你看到${him}对着${his}的那杯营养液皱起了眉头。`);
		}
		t.push(`你迅速查阅了记录，${V.assistant.name}确认${eventSlave.slaveName}必须摄入`);
		t.push(eventSlave.dietCum === 2 ? `几乎完全以人类精液为基础的极端饮食。` : `大量人类精液，作为${his}饮食的一部分。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`你看着 ${eventSlave.slaveName}，${he} 难受地干呕着，`);
		t.push(V.cockFeeder === 1 ? `用${his}的嘴刺激喂食者的阴茎` : `试探性地从${his}的杯中饮用`);
		t.push(`硬吞下${his}的食物。${He}知道，如果${he}不自愿吃下去，${he}就会被强迫吃，而你几乎能看到${his}`);
		t.push(eventSlave.intelligence + eventSlave.intelligenceImplant > 15 ? `intelligent mind` : `stupid mind`);
		t.push(`正在消化${his}的生活已变成何种现实。${He}现在只是一个容器，用来`);
		if (eventSlave.dietCum === 2) {
			t.push(`concentrated`);
		}
		t.push(`人类精液，而且纯粹是为了满足${his}主人的变态取乐。${he}几乎刚吞下${his}的食物，${he}就呜咽起来，打了个嗝，然后`);
		t.push(eventSlave.belly >= 10000 ? `hastily waddles` : `quickly runs`);
		t.push(`走到附近的浴室将它呕吐出来。这是未被破戒的奴隶在高潮饮食中的常见反应，`);
		t.push(eventSlave.weight > 0 ? `而且这也可能是一种有效但不太健康的方式，迫使他们减肥。` : `但它也可能阻止已经太瘦的奴隶增加体重。`);

		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`对贫穷的${girl}施以怜悯，并暂时取下${him}的${his}饮食`, mercy),
			(eventSlave.dietCum === 1)
				? new App.Events.Result(`强迫${him}实行高频率的射精饮食，并加倍摄入${his}的精液`, heavy)
				: new App.Events.Result(),
			(eventSlave.dietCum === 2)
				? new App.Events.Result(`给可怜的${girl}一个喘息的机会，将${his}的精液摄入量减少到更适度的水平`, reduce)
				: new App.Events.Result(),
			new App.Events.Result(`抑制${his}的干呕反射，并将${his}的精液摄入量加倍一周`, double),
			(V.arcade > 0)
				? new App.Events.Result(`将 ${him} 判处一天在 ${V.arcadeName} 接受精液注射治疗`, arcade)
				: new App.Events.Result(),
		]);

		function mercy() {
			eventSlave.devotion -= 5;
			eventSlave.trust += 5;
			eventSlave.dietCum = 0;
			return `你看到${eventSlave.slaveName}有多痛苦，于是决定重新考虑${his}的饮食方案。你指示${V.assistant.name}暂时改变${eventSlave.slaveName}的饮食，把精液排除在外。吃不下东西的奴隶不健康，而不健康的奴隶是不赚钱的奴隶。${He}现在<span class="mediumorchid">更确信${he}能抗拒你并按${his}的意愿得逞，</span> ${he}也<span class="mediumaquamarine">更信任你一点</span>，会照顾好${his}的福祉。`;
		}
		function heavy() {
			eventSlave.devotion -= 3;
			eventSlave.trust -= 3;
			eventSlave.dietCum = 2;
			return `你指示${V.assistant.name}在${eventSlave.slaveName}的精液饮食上变本加厉。那些把昂贵食物吐出来的忘恩负义小骚货，有时需要严厉的爱。把${his}的精液食物做得更稠、更浓，或许能帮助${him}明白：无论事情看起来多糟，你总能把它变得更糟。起初，${his}新的浓重精液饮食对${his}咽下它的能力毫无影响，但你告诉${him}要给它一些时间。最终，${he}会学会把精液当作${he}摄入的一切食物中的主要成分来接受。你未来所有的精液奴都会这样，迟早的事。${His}可悲的泪水暴露出<span class="gold">无助的${he}感受，</span>但它们掩盖不了<span class="mediumorchid">叛逆的痕迹</span>，它仍在${him}内心燃烧。`;
		}

		function reduce() {
			eventSlave.devotion += 2;
			eventSlave.trust += 2;
			eventSlave.dietCum = 1;
			return `${eventSlave.slaveName}正在接受非常大量的精液饮食，可能你正在强迫${him}摄入过多、过快。你决定给${him}一个喘息的机会，并指示${V.assistant.name}减少${his}饮食中精液的量，但不完全取消。虽然这不会立刻让${him}少讨厌一些精液，但<span class="hotpink">${he}感激你愿意</span>让${him}的处境稍微不那么难受。<span class="mediumaquamarine">${He}也稍微没那么害怕你了，</span>尽管不如你完全让${him}停止${his}精液饮食时那么明显。`;
		}

		function double() {
			t = [];
			t.push(`${He}已经处于以精液为主的极重饮食中，而在对${his}的健康产生负面影响之前，你能强迫一个荡妇摄入的精液量是有限的。不过，作为临时措施，你仍然有选择。你指示${V.assistant.name}将${eventSlave.slaveName}这一周饮食中的精液量再翻一倍。你还让人对${him}严密监控并注射止吐药，帮助${his}把${his}的食物留在胃里。尽管被迫吃下大量人类生殖液的想法仍让${him}感到恶心，但这一周超高浓度的精液饮食，加上被抑制的排空反射，还是产生了效果。知道你在监视并控制${his}生活的方方面面，<span class="hotpink">瓦解了${his}对你意志的抵抗，</span>到周末时，${he}感激你让${him}恢复更有营养的方案——即使其中的精液含量仍然高得压倒性。`);
			if (eventSlave.fetishKnown === 1) {
				t.push(`<span class="lightcoral">${His}的大脑现在已开始接受${his}食物的性反常，并将其视为一种性唤起。</span>`);
			} else {
				t.push(`${He}现在能够在没有药物辅助的情况下进食并消化${his}规定的饮食。`);
			}
			eventSlave.devotion += 5;
			eventSlave.fetish = "cumslut";
			if (eventSlave.fetishKnown === 1) {
				eventSlave.fetishStrength = 10;
			}
			return t;
		}
		function arcade() {
			t = [];
			t.push(`你让${V.assistant.name}告知${eventSlave.slaveName}有关${his}不可接受的行为，并判处${him}在${V.arcadeName}待一天。${He}哭喊着求饶，甚至乞求让自己吮吸一根阴茎，随便哪根都行，好让${he}证明${his}对精液的新热情，但你毫不留情，另外两名奴隶把${him}拖走去服${his}刑。${He}被迫戴上`);
			t.push(eventSlave.vagina !== -1 ? `结合阴道的` : `an`);
			t.push(`肛门贞操带，因此唯一可用的孔洞是${his}嘴，然后被关在${V.arcadeName}里，${his}嘴被环形口塞撑开，${his}头从墙上的洞伸出去。${his}嘴下方的牌子宣称${him}是“精液抽取管”，在${his}停留期间，${he}就被那样使用——一场残酷的、持续18小时的不停深喉操干马拉松。`);
			if (eventSlave.sexualFlaw !== "hates oral") {
				t.push(`${His}的磨难如此极端，以至于${he}现在<span class="red">讨厌口交，</span>`);
			} else {
				t.push(`${His}对口交的憎恶使${his}的磨难更加可怕，`);
			}
			t.push(`但这<span class="hotpink">瓦解了${his}抵抗。</span>${He}现在<span class="gold">更清楚地认识到你对${him}拥有的可怕权力，</span>以及${he}被迫摄入的大量精液<span class="health dec">对${his}健康造成了负面影响。</span>你其他以精液为食的奴隶注意到了你如何处置那些无法坚持指定饮食的人。`);
			eventSlave.devotion += 5;
			eventSlave.trust -= 5;
			eventSlave.sexualFlaw = "hates oral";
			eventSlave.fetish = "masochist";
			seX(eventSlave, "oral", "public", "penetrative", 55);
			healthDamage(eventSlave, 5);
			return t;
		}
	}
};
