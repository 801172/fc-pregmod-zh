App.Events.REDevotedTwins = class REDevotedTwins extends App.Events.BaseEvent {
	eventPrerequisites() {
		// Conditional example
		return [
			() => V.seeIncest === 1
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.sisters > 0,
				s => s.devotion > 50,
				canWalk,
				hasAnyArms
			],
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				s => areSisters(s, getSlave(this.actors[0])) === 1,
				s => s.rivalTarget !== this.actors[0],
				s => s.devotion > 50,
				canWalk,
				hasAnyArms,
				isSlaveAvailable
			]
		];
	}

	execute(node) {
		const [alphaTwin, betaTwin] = this.actors.map(a => getSlave(a));

		App.Events.drawEventArt(node, [alphaTwin, betaTwin]);

		let t = [];

		t.push(
			App.UI.DOM.slaveDescriptionDialog(alphaTwin),
			`and`,
			App.UI.DOM.slaveDescriptionDialog(betaTwin),
			`如此忠诚且顺从的奴隶，他们乐于一起做任何事情。他们蜷缩在一起睡觉${hasBothArms(alphaTwin) && hasBothArms(betaTwin) ? "in each other's arms" : 'together'}，在温热的泉水中互相揉搓着身体一起洗澡，只要有机会就一起劳动，还一起交配。一段时间里，他们甚至并排跪在床边，互相握着对方的阴茎与阴道，一边抽动一边自慰，直到他们对性奴役的习惯如此根深蒂固，以至于很难再区分自慰和与彼此发生关系之间的区别。此刻，他们正在为一天做准备，轻声交谈并互相帮助，其中一人跪在另一人面前，用舌头舔舐着对方的阴毛，而另一人则用手指插进对方的肛门，轻柔地蠕动着。`,
		);

		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`上午带她们出去`, morningWalk),
			new App.Events.Result(`将它们并排使用`, threesome)
		]);

		function morningWalk() {
			t = [];
			t.push(`你左右各搂着一名漂亮的性奴隶走出顶层公寓。她们是体贴的同伴，在向围观者展示身体时，竭尽全力彼此呼应。`);
			if (V.weatherToday.severity <= 2) {
				t.push(`天气晴朗，阳光明媚，你带着他们在繁忙的玻璃顶长廊里来回散步。`);
			} else {
				t.push(`今天天气特别恶劣，所以你只能带着她们在拥挤的室内商场里来回走动。`);
			}
			t.push(`他们显然期望你当众与他们发生关系，但这一次你只是享受了与他们共度的几个小时。他们一开始对你不使用他们感到失望，但很快便释怀了，享受在你臂下梳理羽毛的感觉。<span class="trust inc">他们对你的信任增加了，</span>并且<span class="reputation inc">你的声誉大幅提升。</span>`);

			for (const slave of [alphaTwin, betaTwin]) {
				slave.trust += 4;
				repX(2500, "event", slave);
			}
			return t;
		}

		function threesome() {
			const alphaVaginal = canDoVaginal(alphaTwin) && alphaTwin.vagina > 0;
			const alphaAnal = canDoAnal(alphaTwin) && alphaTwin.anus > 0;
			const betaVaginal = canDoVaginal(betaTwin) && betaTwin.vagina > 0;
			const betaAnal = canDoAnal(betaTwin) && betaTwin.anus > 0;
			t = [];
			t.push(`奴隶双胞胎不可避免地习惯了与兄弟姐妹进行三人行， ${alphaTwin.slaveName} 和 ${betaTwin.slaveName} 也不例外。他们每次出现都表现出明显的兴奋，并开始进行一项精心平衡的例行程序——当然，是与你进行前戏，但他们的其他部分则会作用在另一个奴隶身上。他们一边亲吻，一边抚摸你，一边抚摸彼此，`);
			if (V.PC.dick > 0) {
				t.push(`把你吮吸得坚硬如石，`);
			} else {
				t.push(`建立你的兴奋，`);
			}
			if (canDoVaginal(alphaTwin) && canDoVaginal(betaTwin)) {
				t.push(`并互相用手指探弄对方的孔洞`);
			} else if (alphaTwin.dick > 0 && alphaTwin.chastityPenis === 0 && betaTwin.dick > 0 && betaTwin.chastityPenis === 0) {
				t.push(`并互相抚摸对方的肉棒`);
			} else {
				t.push(`并互相抚摸`);
			}
			t.push(`while`);
			if (V.PC.dick > 0) {
				if (alphaTwin.boobs > 300 && betaTwin.boobs > 300 && (alphaTwin.boobs <= betaTwin.boobs + 800 && alphaTwin.boobs >= betaTwin.boobs - 800) || (alphaTwin.boobs > 10000 && betaTwin.boobs > 10000)) {
					t.push(`用四个丰满的乳房来回摩擦你的阴茎`);
				} else if (alphaTwin.belly > 5000 && betaTwin.belly > 5000) {
					t.push(`用两个鼓起的肚子上下摩擦你的鸡巴。`);
				} else if (alphaTwin.weight > 95 && betaTwin.weight > 95) {
					t.push(`把你的鸡巴在两个柔软的肚子之间摩擦。`);
				} else {
					t.push(`两条舌头在你的阴茎上下舔弄。`);
				}
				t.push(`由于你只有一根鸡巴，当你开始轮流性交时，对称性就结束了。`);
				if ((alphaVaginal || alphaAnal) && (betaVaginal || betaAnal)) {
					t.push(`当你在洞穴之间切换时，无论哪一位双胞胎没有被fuck，都会用嘴和手刺激你的睾丸和他们双胞胎的fuckhole，而你则在猛烈地fuck它。当你终于在${betaTwin.slaveName}中射精时，${alphaTwin.slaveName}会吸出精液并深情地亲吻以分享你的精液。`);
					if (alphaVaginal) {
						actX(alphaTwin, "vaginal");
					}
					if (alphaAnal) {
						actX(alphaTwin, "anal");
					}
					if (betaVaginal) {
						actX(betaTwin, "vaginal");
					}
					if (betaAnal) {
						actX(betaTwin, "anal");
					}
					actX(V.PC, "penetrative");
				} else {
					t.push(`当你从${canPenetrateThroat(V.PC) ? `throat to throat` : `mouth to mouth`}, 此时另一个双胞胎不会被脸插着，而是用他们的手刺激你的睾丸并触碰他们双胞胎的身体。当你终于在${betaTwin.slaveName}的嘴里射精时，他们会转身并深深接吻，分享你的精液。`);
					actX(alphaTwin, "oral");
					actX(betaTwin, "oral");
					actX(V.PC, "penetrative");
				}
			} else {
				t.push(`她们的脸紧贴着你的阴部。你伸手下去，用每只手抓住一个乳头，将它们向上拉，这样她们就可以吸吮你的乳头；她们用手刺激你，让你继续下去，同时她们还骑在你的大腿上，毫无羞耻地摩擦着。你可以绕到后面，用手摸她们的屁股。`);
				seX(alphaTwin, "oral", V.PC, "vaginal");
				seX(betaTwin, "oral", V.PC, "vaginal");
			}
			t.push(`<span class="devotion inc">他们两人都对你更加忠诚了。</span>`);

			alphaTwin.devotion += 4;
			betaTwin.devotion += 4;

			return t;
		}
	}
};
