// cSpell:ignore maître

App.Events.RESSDevotedWaist = class RESSDevotedWaist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canStand,
				s => s.waist < -95,
				s => s.weight <= 95,
				s => s.trust >= -20,
				s => s.devotion > 20,
				s => s.belly < 30000
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, woman
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`是一件真正的手术艺术品。当${he}淋浴时，仔细地给${his} ${eventSlave.skin}皮肤的每一${V.showInches === 2 ? "inch" : "centimeter"}涂抹肥皂，然后保湿，你注意到由不自然的狭窄所造成的不可否认的情色感，这种狭窄的`);
		if (eventSlave.belly >= 5000) {
			t.push(`${his} 的中部，尤其是考虑到 ${his} ${belly} ${eventSlave.bellyPreg >= 3000 ? "pregnancy" : "belly"} 超出 ${his} 两侧的部分有多大。`);
		} else {
			t.push(`${his} middle.`);
		}
		t.push(`尽管 ${his} 的手绝不算大，但当 ${he} 清洗 ${his} 两侧时，${his} 的手几乎能环住 ${his} 腰部的整个周长。`);
		if (eventSlave.dick > 0) {
			t.push(`不过 ${he}'s not sexually aroused, ${his} cock is visible as ${he} bathes ${himself}; ${his} member and ${his} 纤细的腰肢共同勾勒出真正的 mélange of gender traits.`);
		} else if (eventSlave.boobs > 800 && eventSlave.butt > 4) {
			t.push(`${His}硕大的胸部和臀部共同营造出惊人的沙漏身材；${he}是${woman}幻想化为现实。`);
		} else {
			t.push(`${his} 纤细的腰身凸显了 ${his} 的女性特征。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`加入${him}，看看你的手能否环住${his}的腰`, grab, virginityWarning()),
			new App.Events.Result("如此美妙的艺术品必须展示出来", display, virginityWarning()),
		]);

		function grab() {
			t = [];

			t.push(`当你到达淋浴间时，${eventSlave.slaveName}正在用毛巾擦拭${himself}。${He}注意到你的靠近，将毛巾整齐地叠好，然后表演了一个小小的裸体旋转，展示出${his}的人造`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				t.push(`曲线玲珑，同时展露着 ${his} 个诱人的孔洞。`);
			} else if (canDoVaginal(eventSlave)) {
				t.push(`展现 ${his} 时的曲线美`);
				if (eventSlave.vagina > 3) {
					t.push("gaping cunt.");
				} else if (eventSlave.vagina > 2) {
					t.push("loose cunt.");
				} else if (eventSlave.vagina > 1) {
					t.push("slutty pussy.");
				} else if (eventSlave.vagina > 0) {
					t.push("tight pussy.");
				} else {
					t.push("处女的小穴。");
				}
			} else if (canDoAnal(eventSlave)) {
				t.push(`展现 ${his} 时的曲线美`);
				if (eventSlave.anus > 2) {
					t.push("gaping asshole.");
				} else if (eventSlave.anus > 1) {
					t.push("slutty asshole.");
				} else if (eventSlave.anus > 0) {
					t.push("tight asshole.");
				} else {
					t.push("virgin asshole.");
				}
			} else {
				t.push("curviness.");
			}
			if (eventSlave.belly >= 500 || eventSlave.weight > 30) {
				t.push(`你握住 ${him} 的中部，稍加想象，发现只要稍微用力，你的拇指和指尖确实能环绕着碰到一起。`);
			} else {
				t.push(`你揽住${him}的腰，发现只要稍微用力，你的拇指和指尖确实能环绕相接，这引得一声轻叫。`);
			}
			if (!canDoVaginal(eventSlave) && !canDoAnal(eventSlave)) {
				t.push(`在性爱中你有很多方式运用这一点，但由于 ${he} 被完全锁在贞操锁里，你只能详细描述如果可以做，你会怎样操 ${him}。到最后 ${he} 脸红得厉害，但 <span class="mediumaquamarine"> 对 ${his} 的性独特性更加自信了。</span>`);
			} else {
				t.push(`这可以在性爱过程中以多种方式应用。首先，${he}坐在浴室台面上，把${himself}弯得几乎对折，以便`);
				if (canDoAnal(eventSlave)) {
					t.push(`肛门。你对节奏的控制因你握住 ${his} 小小的中段而完美。`);
					t.push(VCheck.Anal(eventSlave, 1));
				} else {
					t.push(`阴道。你对节奏的控制因你对${his}细小腰部的紧握而完美。`);
					t.push(VCheck.Vaginal(eventSlave, 1));
				}
				t.push(`最后，${he} 俯身给 ${hasAllLimbs(eventSlave) ? "all fours" : "the floor"} 口交，准备来一次猛烈的`);
				if (canDoVaginal(eventSlave)) {
					t.push(`猛力后入，在激烈的插入中让${himself}迷失，你趁着搂住${him}的姿势更用力地顶${him}。`);
					t.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					t.push(`肛交，狗式，你在强烈的肛门刺激中迷失了 ${himself}，并利用你对 ${him} 的控制，给 ${him} 更加猛烈的刺激。`);
					t.push(VCheck.Anal(eventSlave, 1));
				}
				t.push(`到最后，${he}很疲惫，但<span class="mediumaquamarine">对${his}在性方面的独特之处充满自信。</span>`);
			}

			eventSlave.trust += 4;
			return t;
		}

		function display() {
			t = [];

			t.push(`今晚在${V.arcologies[0].name}的一家较为高档的餐饮场所有一场讲究礼节的晚会。许多情侣在那里尽情享乐、炫耀自己，但即便如此，你入场时穿着`);
			if (PC.title === 1) {
				t.push(`男士晚礼服的最新款式${PC.boobs >= 300 || PC.belly >= 1500 || PC.butt >= 3 || PC.balls >= 9 ? ", 剪裁雅致，以配合你不同寻常的体型" : ""}.`);
			} else {
				t.push(`来自你所在摩天大楼中一位顶尖裁缝的最新礼服${PC.boobs >= 300 || PC.belly >= 1500 || PC.butt >= 3 || PC.balls >= 9 ? ", 精心剪裁，凸显你优美的曲线" : ""}。`);
			}
			t.push(`${eventSlave.slaveName}是你手臂上的一件甜点，身着一条丝绸长裙，剪裁和拼接突出了${his}人造的身材，同时又遮住了${his}的胸部，`);
			if (eventSlave.dick > 0) {
				t.push(`${eventSlave.chastityPenis === 1 ? "caged" : ""} 鸡肉，`);
			} else if (eventSlave.vagina > -1) {
				t.push(`${eventSlave.chastityPenis === 1 ? "chaste" : ""} 妓女，`);
			} else if (eventSlave.balls > 1 && eventSlave.scrotum > 0) {
				t.push("dangling balls,");
			} else {
				t.push("featureless groin,");
			}
			t.push(`还有${eventSlave.chastityAnus ? "off-limits rear" : "butt"}丰腴裸露的身姿。你的外貌连同你的活体配饰<span class="green">提升了你的声望。</span>在享用了一顿精致餐食和跳了几支舒缓的舞之后，领班宣布这家场所今晚已成为（自由城市定义下的）沙龙。那些较为保守的夫妇鱼贯离场后，留下的人便开始公开性交；`);
			if (canDoAnal(eventSlave) || canDoVaginal(eventSlave)) {
				t.push(`${eventSlave.slaveName}的礼服让你能把${him}面对面地以${eventSlave.belly >= 5000 ? "tight" : "close"}莲花坐姿安置在清空的桌子上。`);
				if (canDoVaginal(eventSlave)) {
					t.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					t.push(VCheck.Anal(eventSlave, 1));
				}
			} else {
				t.push(`你和 ${eventSlave.slaveName} 在逗弄嬉戏时享受着 ${canSee(eventSlave) ? "sights" : "atmosphere"}。虽然你很想用 ${him}，但 ${his} 的贞操带让你无法近身。`);
			}
			t.push(`<span class="hotpink">${He}对你更加忠诚了。</span>`);

			eventSlave.devotion += 4;
			repX(500, "event", eventSlave);
			return t;
		}

		function virginityWarning() {
			if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
					return `此选项将取走 ${his} 的肛门和阴道处女膜`;
				} else {
					return `此选项将剥夺 ${his} 的肛门处女膜`;
				}
			} else if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				return `此选项将剥夺 ${his} 的阴道处女膜`;
			}
		}
	}
};
