App.Events.RESSObedientGirlish = class RESSObedientGirlish extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment !== "work as a servant",
				s => canDoAnal(s) || canDoVaginal(s),
				s => s.butt < 3,
				s => s.boobs < 500,
				s => s.weight <= 10,
				s => s.muscles <= 30,
				s => s.trust >= -20,
				s => s.devotion > 20,
				s => s.devotion <= 50
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		if (eventSlave.bellyPreg >= 1500) {
			t.push(`考虑到${his}怀孕，${he}已经尽可能保持纤细好看了，`);
		} else if (eventSlave.bellyImplant >= 1500) {
			t.push(`在植入物使${his}的腹部变圆的情况下，${he}已经尽可能纤细了，`);
		} else if (eventSlave.bellyFluid >= 1500) {
			t.push(`${he}已经尽可能保持苗条匀称了，毕竟${eventSlave.inflationType}正撑大着${his}的腹部，`);
		} else {
			t.push("is nice and slim,");
		}
		t.push(`拥有修长的胸膛、纤细的臀部，以及几乎可以说没有的臀部。尽管自由城邦的奴隶主有无数种方法可以给他们的财产增添胸部和臀部，但你暂时还是克制住了，让${him}保持苗条。`);
		if (canMove(eventSlave)) {
			if (hasAnyArms(eventSlave)) {
				t.push(`${He} 出现在你面前接受例行的裸体检查，顺从地 ${canStand(eventSlave) ? "standing" : "kneeling"} 站在你的办公桌前，带着 ${his} ${hasBothArms(eventSlave) ? "hands crossed" : "hand placed"}`);
				if (eventSlave.belly >= 30000) {
					t.push(`在 ${his} 的 ${belly} 腹部上方。`);
				} else if (eventSlave.belly >= 1500) {
					t.push(`越过${his}圆润的腹部。`);
				} else {
					t.push(`在${his}平坦的肚子上方。`);
				}
			} else {
				t.push(`${He} 在你面前例行接受裸体检查，顺从地 ${canStand(eventSlave) ? "standing" : "kneeling"} 站在你的桌前。`);
			}
		} else if (!hasAnyLegs(eventSlave)) {
			t.push(`另一个奴隶剥光了${him}，并将${his}裸露的躯干留在你的桌子上进行例行检查。`);
		} else {
			t.push(`另一名奴隶帮助${him}进来，帮忙脱下${him}的衣服，然后把${him}留下供你例行检查。`);
		}
		t.push(`一个完全忠诚的奴隶可能会展示${himself}，而叛逆的奴隶可能会试图遮住${himself}：${he}两者都不是。`);
		if (eventSlave.dick > 0) {
			t.push(`虽然 ${he} 并未感到性兴奋，但 ${his} 的阴茎可见，并极大地增强了 ${his} 的两性同体特征。`);
		} else if (eventSlave.vagina === -1) {
			t.push(`${his}双腿之间光滑无特征的皮肤让${him}看起来像个玩偶，而不是女孩。`);
		} else {
			t.push(`${His} 光滑的阴部完成了同时展现纯真与可接近性的画面。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}穿好衣服，与${him}共度美好时光`, dress, virginityWarning(1)),
			canDoAnal(eventSlave)
				? new App.Events.Result(`支配 ${his} 狭窄的屁股`, dominate, virginityWarning(0))
				: new App.Events.Result()
		]);

		function dress() {
			t = [];

			t.push(`你让 ${eventSlave.slaveName} don a nice dress and take ${him} out${!canWalk(eventSlave) ? ` in a wheelchair` : ``}. ${He} 最开始有点怀疑，但当你沿着这座巨大建筑的懒人路线走到第一个阳台时，阳光洒在 ${his} 的脸上，微风拂过 ${his} 的耳朵，让 ${him} 相信这其中没有陷阱。${He} 慢吞吞地跟着你四处走动，一边欣赏风景一边放松下来。虽然你仍然用 ${his} ${getWrittenTitle(eventSlave)} 的方式说话，但你和 ${him} 聊起了围绕着这座摩天大楼的各种事情，还从一个摊贩那里买了 ${him} 一个新鲜的水果。这突如其来的关心和同情让 ${him} 非常惊讶。等到你带着 ${him} 走到另一个公园般的阳台，然后在长椅上和 ${him} 亲热的时候，`);
			if (eventSlave.dick > 0 && eventSlave.chastityPenis === 1 && eventSlave.chastityAnus === 1) {
				t.push(`${his}的贞操锁和肛交贞操带结合在一起，使${him}行动起来很笨拙。`);
			} else if (eventSlave.dick > 0 && eventSlave.chastityPenis === 1) {
				t.push(`${his} 的贞操笼正在滴出前列腺液，这表明 ${he} 不介意被从后面插入。`);
			} else if (eventSlave.dick > 0 && eventSlave.chastityAnus === 1) {
				t.push(`${his}的阴茎在${his}的裙子前部隆起，穿过${his}的肛门贞洁带。`);
			} else if (eventSlave.dick > 0 && canAchieveErection(eventSlave)) {
				t.push(`${his} 的阴茎把 ${his} 的裙子前面顶起，而 ${he} 乐意被从后面插入。`);
			} else if (eventSlave.dick > 6) {
				t.push(`${he} 高兴地接受肛交；甚至 ${his} 巨大的阴茎上还有稳定的预射液流出。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${he} 高兴地接受肛交，但 ${his} 无用的娘娘腔阴茎上没有任何勃起的迹象。`);
			} else if (!canDoVaginal(eventSlave)) {
				t.push(`${he} 显然已经准备好也愿意被肛交，尽管 ${his} 的身体并没有明显的生理方式表现出来。`);
			} else {
				t.push(`${he} 已经湿润准备好，当你进入 ${him} 时开心地呻吟着。`);
			}
			if (canDoVaginal(eventSlave)) {
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(VCheck.Anal(eventSlave, 1));
			}
			t.push(`完全没有犹豫或恐惧， ${his} face when ${he} ${canSee(eventSlave) ? "sees" : "notices"} you're returning ${him} to your penthouse; <span class="mediumaquamarine">${his} trust in you has increased.</span>`);

			eventSlave.trust += 4;
			return t;
		}

		function dominate() {
			t = [];

			t.push(`你装模作样地以挑剔的神态打量${him}，让${him}意识到${his}身材平平。检查完后，你用严肃的语气宣布，你担心自己分辨不出${he}是不是女孩，因为女孩有乳房和屁股。${eventSlave.belly >= 1500 ? `${He} 也该处理一下你那鼓鼓的肚子了，你嘲弄道。` : ""}`);
			if (!canTalk(eventSlave)) {
				t.push(`${He}无声地抗议着，绝望地朝${himself}比划。`);
			} else {
				if (eventSlave.lips > 70) {
					t.push(`${He} 透过 ${his} 厚实的嘴唇抗议着，`);
				} else if (eventSlave.piercing.lips.weight + eventSlave.piercing.tongue.weight > 2) {
					t.push(`${He} 透过 ${his} 的穿孔抗议道，`);
				} else {
					t.push(`${He} protests,`);
				}
				t.push(Spoken(eventSlave, `“${Master}，我是个女奴！求你了，看看我吧，${Master}！”`));
			}
			t.push(`${canSee(eventSlave) ? "Shaking your head" : "Tutting"}你假装怀疑地说，既然你不确定，就只能将就了。你命令${him}去`);
			if (eventSlave.belly >= 300000) {
				t.push(`俯身靠在${his} ${belly}肚子上${PC.dick === 0 ? " while you don a strap-on" : ""}。`);
			} else if (eventSlave.belly >= 5000) {
				t.push(`面朝下趴进沙发垫里${PC.dick === 0 ? " while you don a strap-on" : ""}。`);
			} else {
				t.push(`脸朝下趴在沙发${PC.dick === 0 ? " while you don a strap-on" : ""}上。`);
			}
			t.push(`${He}怀疑地照做了，直到${he}感觉到${PC.dick === 0 ? "the strap-on" : "your dickhead"}强行挤进${his}狭窄的臀缝时，才明白你的意图。${He}呜咽着并呻吟${eventSlave.belly < 300000 ? "into the couch" : ""}，而你粗暴地鸡奸${him}。确实，从这个角度看，${he}相当雌雄莫辨，尤其是当${he}被插入肛门时。<span class="hotpink">${He}对你变得更顺从了，</span>但那里也<span class="gold">有些恐惧。</span>`);
			t.push(VCheck.Anal(eventSlave, 1));

			eventSlave.trust -= 2;
			eventSlave.devotion += 4;
			return t;
		}

		function virginityWarning(type) {
			if (type === 1 && canDoVaginal(eventSlave)) {
				if (eventSlave.vagina === 0) {
					return `此选项将剥夺 ${his} 的阴道处女膜`;
				}
			} else if (eventSlave.anus === 0 && canDoVaginal(eventSlave)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}
	}
};
