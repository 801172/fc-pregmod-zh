// cSpell:ignore omnisexually

App.Events.RESSFrighteningDick = class RESSFrighteningDick extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.dick > 0,
			() => V.PC.belly < 5000
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canMove,
				canTalk,
				s => s.assignment === Job.HOUSE,
				s => s.attrXY <= 35 || s.behavioralFlaw === "hates men" || s.sexualFlaw === "repressed",
				s => s.trust > 20,
				s => s.devotion >= -20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself
		} = getPronouns(eventSlave);
		const {say, title: Master} = getEnunciation(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push("在机缘巧合之下，");
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`happens to be polishing your office one evening. Keeping every surface in the penthouse at a state of perfect shine is one of your servants' endless tasks, and your office is ${his} area of responsibility today. At the key moment, ${he}'正在擦拭一处腰部高度的区域，紧挨着通往你套间的门; and ${he}'蹲下身来，以便最舒适地擦拭这一处。 ${He} 正勤勉地工作着，并且格外留意着 ${he}'s doing. Meanwhile, and for completely unrelated reasons, you have just finished having fun inside said suite. You are naked, and your penis remains fully erect despite your having climaxed only moments before; you are in excellent physical and sexual condition and this happens frequently. You have decided to address a likewise unrelated matter in your office, and walk into it from your suite, naked and erect.`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`这就是 ${eventSlave.slaveName} 面对面与你的阴茎相遇的方式，出乎意料地，距离只有几 ${V.showInches === 2 ? "inches" : "centimeters"}。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${He} 尖叫着后退，然后向后摔倒，${his}`);
		if (eventSlave.butt > 6) {
			t.push("monstrous bottom");
		} else if (eventSlave.butt > 3) {
			t.push("healthy rear end");
		} else {
			t.push("cute butt");
		}
		t.push(
			`啪的一声打在地板上。${he}用来擦拭的薄布飞了出去，带着责备的意味飘落到地上。${he}手脚并用地向后蹭了一小段，迟疑地抬头看着你，明显在回想${himself}，咽了两次口水，然后${say}s，`,
			Spoken(eventSlave, `“对不起，${Master}，”`),
			`语调竭力保持平稳。随后是一阵慌乱又尴尬的寻找${his}布的过程。终于找到后，${he}回到${his}原本的低伏姿势，蹲着走回${he}刚才擦拭的地方，竭尽${his}所能表现得勤快又卖力，完全没注意到你的鸡巴正像炮管一样指着${him}。`
		);
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result("Polish this", polish),
			new App.Events.Result(`用鸡巴与${him}谈论${his}的问题`, coach),
			canDoAnal(eventSlave) || canDoVaginal(eventSlave)
				? new App.Events.Result(`Rape ${him}`, rape, virginityWarning())
				: new App.Events.Result()
		]);

		function polish() {
			t = [];

			t.push(`你叫${him}改擦这个，同时靠得更近。${He}转过身，发现你的龟头离${his}脸太近了，${his}的眼睛为了聚焦在上面而滑稽地对到了一起。${He}不喜欢鸡巴，眼下显然也不觉得吸这根有什么吸引力，但${he}知道为了${his}自身利益最好还是${eventSlave.skill.oral > 10 ? `put ${his} oral knowledge to work` : `do ${his} best`} 现在。${He} 关上 ${his} 的眼睛，把你吸进 ${his} 的嘴里，用 ${his} 围绕着你的阴茎形成一个密封圈`);
			if (eventSlave.lips > 40) {
				t.push(`ridiculous`);
			} else if (eventSlave.lips > 20) {
				t.push(`pillowy`);
			} else if (eventSlave.lips > 10) {
				t.push(`pretty`);
			} else {
				t.push(`disappointingly thin`);
			}
			t.push(`lips before starting to suck dick. Dissatisfied with ${his} reluctance, you order ${him} to open ${his} eyes and look up at you; ${he} obeys, the ${App.Desc.eyesColor(eventSlave, "", "orb", "orbs")} glittering with a little moisture as ${he} concentrates on breathing past your penis. You ask if your cock ${canTaste(eventSlave) ? "tastes" : "feels"} any different than usual. "Mmm hmm, M'," ${he} mumbles, producing a nice humming sensation against your cock. You tell ${him} that ${he}'s ${canTaste(eventSlave) ? "tasting" : "feeling"} another slave's ${eventSlave.vagina > -1 ? "pussy" : "ass"}. ${He} gags, but only slightly, and controls ${himself} immediately. Your dick is desensitized from vigorous use, and ${he} 必须吮吸很久，直到你托住后 ${his} 脑，一路顶到底，把精液直接射进 ${his} gullet. You tell ${him} ${he}'s a good ${desc}. "Thank you, ${Master}," ${he} ${say}s <span class="hotpink">submissively,</span> going back to ${his} polishing.`);

			seX(eventSlave, "oral", PC, "penetrative");
			eventSlave.devotion += 5;
			return t;
		}

		function coach() {
			t = [];

			t.push(`你在门口坐下，紧挨着${him}，拍了拍自己的大腿。${He}坐到你腿上，尽管明显不太情愿坐在你湿润的阴茎上，还是照做了。它轻松地嵌在${his}的下臀与大腿上部之间，${he}让${himself}安顿好，${his}尽力不去在意你那火热坚硬的肉棒紧贴在${his}臀缝上的感觉。你用双臂环住${him}，带着占有欲和支配感，但并不含情欲，然后告诉${him}，你担心${his}与阴茎的关系。${He}不安地挪动身子。"${Spoken(eventSlave, `Sorry, ${Master}, sorry I'我也好不到哪去，藏不住。我应该做个好${desc}，不要那样反应。我是说，往坏的方向。你吓到我了，但我没有't always react well to dick even when I'm not startled. I'll try harder.`)}" 这比你预想的更加悔悟和顺从，你进一步试探，问道 ${him} pointedly whether ${he}'s attracted to dicks now. "N-no," ${he} 承认了，只犹豫了片刻便想起诚实是对……最重要的规则 ${him} to follow. "${Spoken(eventSlave, `No, I don't like them. But I'll do my best to be a good sex slave anyway, ${Master}.`)}" Pleased, you tell ${him} that things will get easier for ${him}.`);
			if (eventSlave.hormoneBalance >= 50) {
				t.push(`目前 ${he} 正在接受的荷尔蒙治疗将逐渐改变 ${his} 的性取向，最终 ${he} 会对 ${he} 看到的每一个阴茎产生渴望。`);
			} else if (eventSlave.aphrodisiacs > 0 || eventSlave.inflationType === "aphrodisiac") {
				t.push(`${he}身上使用的春药会让 ${him}变得极度性欲高涨，以至于 ${he}很快就不会在意别人是如何装备的，只要他们愿意和 ${him}发生性关系。`);
			} else if (eventSlave.energy > 60) {
				t.push(`${His}出色且日益增强的性欲最终会让${him}对各种性行为、各种人都变得柔顺接受。`);
			} else {
				t.push(`习惯和训练会让${him}习惯于阴茎，最终${he}几乎不会记得${he}曾经对快速插入有过任何问题。`);
			}
			t.push(`${He}有点不确定是否该为此感到安心，但${he} <span class="mediumaquamarine">松了口气，因为${he}没有惹上麻烦。</span>`);

			eventSlave.trust += 5;
			return t;
		}

		function rape() {
			t = [];

			t.push(`有时候真的没必要想太多。你伸手向下，抓住${him}的腋下，把${him}提起来，将${him}扔到书桌上。${He}落在${his}的背上，冲击让${him}喘不过气，于是${he}躺在那里，<span class="gold">一切反抗的可能都被从${him}身上驱散。</span> ${App.Data.clothes.get(eventSlave.clothes).exposure >= 4 ? `${He}'已经赤裸了，所以那里's no need to` : "你"} 把 ${him} 的衣服撕掉。你强迫自己挤进 ${his} 的腿间，${he} 奋力想要恢复 ${his} 的呼吸，而 ${he} 再次好好看了看那根即将被塞进 ${him} 体内的巨大阴茎`);
			if (eventSlave.belly >= 5000) {
				t.push(`在它消失在 ${his} 的 ${eventSlave.bellyPreg >= 3000 ? "pregnant" : belly} 肚子下之前`);
			}
			t.push(t.pop() + `。${His}恐惧地睁大眼睛，你通过把自己撞向`);
			if (canDoVaginal(eventSlave)) {
				t.push(`${his} ${eventSlave.vagina === 0 ? "virgin" : ""} 阴蒂。`);
			} else if (eventSlave.dick > 0) {
				t.push(`limp bitchclit.`);
			} else {
				t.push(`${his} buttocks.`);
			}
			t.push(`你告诉${him}不用担心，因为你还挺湿润的，毕竟你刚和上一个奴隶发生关系，所以这应该不会太疼。然后你将你的阴茎`);
			if (eventSlave.vagina > 0) {
				t.push(`inside ${him}.`);
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(`进入${his}痉挛的屁股。`);
				t.push(VCheck.Anal(eventSlave, 1));
			}
			t.push(`${He}呜咽着扭动挣扎，但${he}完全任你摆布。${He}不喜欢阴茎，而从你在${him}体内抽插时${his}的表情来看，这次经历不会让${him}改变主意。当你把${him}灌满精液、抽身出来，并让${him}退开去清理${himself}时，${he}松了口气，终于能走了。`);

			eventSlave.trust -= 5;
			return t;
		}

		function virginityWarning() {
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0 && !canDoVaginal(eventSlave)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}
	}
};
