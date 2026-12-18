// cSpell:ignore throatfuckings

App.Events.RESSUnhappyVirgin = class RESSUnhappyVirgin extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment !== Job.QUARTER,
				s => s.rules.speech !== "restrictive",
				canDoVaginal,
				s => s.fetish !== "buttslut",
				s => s.vagina === 0,
				s => s.anus !== 0,
				s => s.counter.oral + s.counter.vaginal /* this does not seem logical */ + s.counter.anal > 100,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const PC = V.PC;
		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`在一次例行检查中，`,
			contextualIntro(PC, eventSlave, true),
			`恭敬地提出问题。`,
		);
		if (!canTalk(eventSlave)) {
			r.push(`${He} 用滑稽下流的手势描绘 ${he} 被操的频率，然后指向 ${his} 的处女小穴。${He} 传达出 ${he} 想要再多一个洞来帮忙分担工作。`);
		} else {
			r.push(
				`${He} ${say}s,`,
				Spoken(eventSlave, `“${Master}，我吞过很多鸡巴。我尽力了，但是`)
			);
			if (canDoAnal(eventSlave)) {
				r.push(Spoken(eventSlave, `我的屁股有时真的很疼，喉咙也疼。`));
			} else {
				r.push(Spoken(eventSlave, `我的喉咙很痛，舌头也不太有感觉。`));
			}
			r.push(Spoken(eventSlave, `我可以被插入阴道，让阴道张开一点吗？"`));
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			canDoAnal(eventSlave)
				? new App.Events.Result(`不，而${his}的职责就是吸屌和挨操`, ass)
				: new App.Events.Result(`不，而且${his}的职责就是吹箫并乐在其中`, suck),
			new App.Events.Result(`不，而且${he}不该问这个`, asked),
			new App.Events.Result(`是的，时候到了`, yes, App.UI.DOM.combineNodes(
				App.UI.DOM.makeElement("span", `此选项将夺走${his}的童贞。`, ["yellow"]),
				`${eventSlave.chastityVagina ? `This option will remove ${his} chastity belt` :``}`,
			)),
		]);

		function ass() {
			const r = new SpacedTextAccumulator();
			r.push(`你耐心地解释，你已经决定把 ${him} 当作口交和肛交奴隶使用，让 ${his} 的小穴空着不被操。${He} 并不惊讶，但 ${he} 理解你的决定。你通常在检查时操奴隶，也不会让 ${him} 例外，但你确实让 ${him} 轻松一些。你没有强行操 ${him} 的嘴，而是让 ${him} 温柔地吸吮你。你没有狠狠地操 ${him} 的屁股，而是带 ${him} 到沙发上，温柔地从背后搂着 ${him}，用你的`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`dick`);
			}
			r.push(`你用手指探入${his}的屁股，同时与${him}热吻并玩弄${his}的乳头。${He}理解你的克制，<span class="devotion inc">也感激${his} ${getWrittenTitle(eventSlave)}如此温柔。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			r.push(VCheck.Anal(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}

		function suck() {
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			return `你耐心地解释说，你决定把${him}当作口奴使用，因为${his}的屁股不能碰，所以不操${his}的小穴。${He}并不意外，但${he}理解你的决定。你通常在检查时都会操奴隶，也不会对${him}例外，但你确实让${him}轻松一些。你没有粗暴地操${him}的嘴，而是让${him}温柔地吸吮你，并在${he}这样做时平静地抚摸${his}的头。${He}理解你的克制，<span class="devotion inc">也感激${his} ${getWrittenTitle(eventSlave)}如此善良。</span>`;
		}

		function asked() {
			const r = new SpacedTextAccumulator();
			r.push(`尽管允许提问，${he}不应质疑${his} ${getWrittenTitle(eventSlave)}关于${his}性职责的选择。为了表明这一点，你`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`命令${him}躺在桌上，仰着${his}的背，${his}喉咙放松以便插入。`);
			if (canDoAnal(eventSlave)) {
				r.push(`在漫长的 ${canPenetrateThroat(V.PC) ? `throatfuck` : `facefuck`} 这使${him}喘息呻吟，你把${him}翻过身来，操${his}的屁股，直到${he}随着每一次抽插尖叫。`);
			} else {
				r.push(`只有在一连串漫长而强力的${canPenetrateThroat(V.PC) ? `throatfuckings` : `facefuckings`} 这让茫然的 ${SlaveTitle(eventSlave)} 喘不上气、几乎失去意识，你觉得 ${he} 是否已经明白 ${he} 该把注意力放在哪个洞上了。为保险起见，你 ${canPenetrateThroat(V.PC) ? `deepthroat` : `facefuck`} 最后再${him}一次，真正把这一点说到位。`);
			}
			r.push(`当${he}浑身酸痛地离开时，${he}的<span class="devotion dec">十分困惑</span>，因为${he}显然因为提问而受到了惩罚。`);
			eventSlave.devotion -= 5;
			if (canDoAnal(eventSlave)) {
				r.push(VCheck.Anal(eventSlave, 1));
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else {
				seX(eventSlave, "oral", V.PC, "penetrative", 4);
			}
			r.toParagraph();
			return r.container();
		}

		function yes() {
			const r = new SpacedTextAccumulator();
			r.push(`${He}用公事公办的口吻提出了${his}想失去${his}童贞的愿望，但${his}对你同意的反应表明，${he}也不介意与${his} ${getWrittenTitle(eventSlave)}进行普通的性爱。你已经相当`);
			if (V.PC.dick === 0) {
				r.push(`被这个想法撩起欲望，于是你戴上假阳具，把${him}拉到沙发旁，`);
				if (eventSlave.chastityVagina) {
					r.push(`解开${his}的贞操带，`);
				}
			} else {
				r.push(`很硬，所以你干脆和 ${him} 一起躺在沙发上，`);
				if (eventSlave.chastityVagina) {
					r.push(`解开${his}的贞操带，`);
				}
			}
			r.push(`和她在传教士姿势下进行温和的阴道性行为`);
			if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
				r.addToLast(`, 当你操着${him}时，你自己的小穴在阴茎根部轻轻前后移动`);
			}
			r.addToLast(`. 第一次被插入时${He}倒吸了一口气，但你动作缓慢，细细地爱抚${his}的嘴唇、乳房和乳头。很快${he}就毫无羞耻地享受着${himself}。${His}的第一次阴道性交在令腹部紧绷的高潮中达到顶峰。${He} <span class="devotion inc">很喜欢${his}善良的${getWrittenTitle(eventSlave)}。</span>`);
			eventSlave.devotion += 10;
			eventSlave.vagina = 1;
			seX(eventSlave, "vaginal", V.PC, "penetrative");
			eventSlave.chastityVagina = 0;
			if (canPenetrate(V.PC) && tryKnockMeUp(eventSlave, 25, 0, V.PC)) {
				r.push(`<span class="pregnant">${He}怀上了你的孩子。</span>`);
			}
			r.toParagraph();
			return r.container();
		}
	}
};
