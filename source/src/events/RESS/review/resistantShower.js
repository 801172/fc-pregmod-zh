App.Events.RESSResistantShower = class RESSResistantShower extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.devotion <= 20,
				s => s.devotion >= -50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		App.Events.addParagraph(node, [
			`尽管${V.assistant.name}不断监控你所有的奴隶，你自己仍会留意视频画面。没有什么比得上亲自的人性化关怀。一天晚上你注意到`,
			contextualIntro(V.PC, eventSlave, true),
			`蜷缩在淋浴间底部。察觉到有些不对劲，你不动声色地查看，发现${he}正在温水中悄悄哭泣。`
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`进入淋浴间，悄悄安慰${him}`, comfort),
			new App.Events.Result(`与${him}谈谈${his}的问题`, talk),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`当${he}出来时使用${him}`, out, ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
		]);

		function comfort() {
			let r = [];
			r.push(`${He} 先是吃了一惊`);
			if (canSee(eventSlave)) {
				r.push(`当你走进淋浴间时，`);
			} else if (canHear(eventSlave)) {
				r.push(`当${he}听到你走进淋浴间时，`);
			} else {
				r.push(`当${he}感觉到水被你的身体扰动时，`);
			}
			r.push(`and then`);
			if (canSee(eventSlave)) {
				r.push(`looks at`);
			} else {
				r.push(`turns to`);
			}
			r.push(`你震惊地在${him}身旁坐下，完全不顾浸透衣服的水。${He}没有反抗，当你轻轻把${him}拉入怀中时。${He}僵硬而不自在，即使你温柔地抱着${him}，但${he}最终放松下来，让${his}的头靠了上来`);
			if (V.PC.boobs >= 300) {
				r.push(`between your breasts.`);
			} else {
				r.push(`against your shoulder.`);
			}
			r.push(`${He}'s utterly conflicted; the hateful person who ${he} 被指望要操的人正温柔地安慰着 ${him}. ${He} 终于似乎接受了这种动物般的慰藉，无论来自何处，并开始 <span class="trust inc">trust</span> 你去做的不仅仅是使用 ${him}.`);
			eventSlave.trust += 4;
			return r;
		}

		function talk() {
			const frag = document.createDocumentFragment();
			let r = [];
			r.push(`你走进浴室，安静地等着${he}洗完。水关掉后，${he}心不在焉地站起身转了一圈，好让淋浴器的风干功能把${him}身上的水吹干。你不禁注意到`);
			if (eventSlave.weight > 30) {
				r.push(`${his}上有大量动态`);
				if (eventSlave.weight > 190) {
					r.push(`expansive`);
				} else if (eventSlave.weight > 130) {
					r.push(`fat`);
				} else if (eventSlave.weight > 95) {
					r.push(`thick`);
				} else {
					r.push(`chubby`);
				}
				r.push(`当气流喷射掠过${him}时的身体。`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`${his} ${belly}的肚子有多紧实。`);
			} else if (eventSlave.dick > 1) {
				r.push(`${his} 软鸡巴被其中一个气流喷射到，四处摆动。`);
			} else if (eventSlave.boobs > 800) {
				if ((eventSlave.boobsImplant/eventSlave.boobs) >= .60) {
					r.push(`如何让${his}假胸在气流中拒绝晃动。`);
				} else {
					r.push(`当空气喷射击中 ${his} 的乳房时，会产生很多令人愉悦的晃动。`);
				}
			} else if (eventSlave.butt > 4) {
				r.push(`${he}得掰开${his}的大屁股瓣，让气流吹干臀缝。`);
			} else if (eventSlave.labia > 0) {
				r.push(`其中一股气流如何让${his}丰满的阴唇微微晃动。`);
			} else if (eventSlave.muscles > 5) {
				r.push(`气流喷嘴如何让${his}紧绷的腹肌显得更加惊人。`);
			} else {
				r.push(`${his} nipples`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`stiffen`);
				} else {
					r.push(`engorge`);
				}
				r.push(`under the air jets.`);
			}
			r.push(`随着 ${he} rotates,`);
			if (canSee(eventSlave)) {
				r.push(`${he}猛地注意到你，神情担忧，但你尽力露出令人安心的表情并招手`);
			} else {
				r.push(`你轻声呼唤 ${his} 的名字。${He} 被你的声音吓了一跳，神情担忧，但你尽力安抚 ${him}，小心翼翼地哄着`);
			}
			r.push(`${him} 从淋浴间出来。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`你问${him}是什么让${him}烦恼，担忧的神色又回来了。你怀疑${he}害怕说出真相，便温和地鼓励${him}坦诚一些，并向${him}保证你只是关心${his}的安康。${He}仍然犹豫，但最终还是吸了吸鼻子，`);
			if (!canTalk(eventSlave)) {
				r.push(`reluctantly gestures,`);
			} else if (SlaveStatsChecker.checkForLisp(eventSlave)) {
				r.push(`lisps,`);
			} else {
				r.push(`admits,`);
			}
			if (eventSlave.sexualFlaw === "hates oral" && eventSlave.counter.oral > 0) {
				r.push(Spoken(eventSlave, `"没什么特别的，${Master}。我只是很、很讨厌被操嘴。"`));
			} else if (eventSlave.sexualFlaw === "hates anal" && eventSlave.counter.anal > 0) {
				r.push(Spoken(eventSlave, `"没什么特别的，${Master}。我只是很、很讨厌被人操屁股。"`));
			} else if (eventSlave.sexualFlaw === "hates penetration" && eventSlave.counter.vaginal > 0) {
				r.push(Spoken(eventSlave, `"没什么特别的，${Master}。我只是...恨被 fucking。"`));
			} else if (eventSlave.behavioralFlaw === "hates women") {
				r.push(Spoken(eventSlave, `"对不起，${Master}。我只是很——很讨厌女孩。她们太恶心了。"`));
			} else if (eventSlave.behavioralFlaw === "hates men") {
				r.push(Spoken(eventSlave, `"对不起，${Master}。我只是……我讨厌阴茎。我不想再看到另一个阴茎了。"`));
			} else if ((eventSlave.sexualFlaw === "idealistic") && (eventSlave.counter.oral + eventSlave.counter.anal + eventSlave.counter.vaginal + eventSlave.counter.mammary > 0)) {
				r.push(Spoken(eventSlave, `"我感觉自己快要疯了，${Master}。这里的人似乎都不知道强奸是错误的。他们只是……强奸我。"`));
			} else if (eventSlave.sexualFlaw === "shamefast") {
				r.push(Spoken(eventSlave, `"我太想把自己遮起来了，${Master}。我一直都好难为情。我真是受够了这种难为情。"`));
			} else if ((eventSlave.sexualFlaw === "repressed") && (eventSlave.counter.oral + eventSlave.counter.anal + eventSlave.counter.vaginal + eventSlave.counter.mammary > 0)) {
				r.push(Spoken(eventSlave, `"我好脏，${Master}。我被人使用过，再也不能干净了。我是个肮脏、罪恶的妓女。"`));
			} else {
				r.push(Spoken(eventSlave, `“对不起，${Master}。我只是回想起了——这一切之前的事。”`));
			}
			r.push(`你告诉 ${him} kindly that you understand, and that ${he}'ll be trained to address this. Then, you turn and go. ${He}'s mystified; though ${he}'对矫正的承诺并不感到欣喜, ${he} finds ${himself} <span class="devotion inc">less resistant</span> to following your plans.`);
			eventSlave.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function out() {
			let r = [];
			r.push(`终于，${he}洗完了，把淋浴切换成烘干。气流吹干了${him}，${he}走了出来，但就在${he}这么做时，${he}被抓住，啪的一声被甩到台面上，${his}赤身裸体，${eventSlave.skin}`);
			if (eventSlave.belly >= 5000) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			} else {
				r.push(`skin`);
			}
			r.push(`hits the surface.`);
			const yourself = V.PC.dick === 0 ? `你震动的穿戴式假阳具` : `yourself`;
			if (eventSlave.vagina > -1 && !canDoVaginal(eventSlave)) {
				r.push(`由于 ${his} 的贞洁带保护着 ${his} 的阴蒂，你转而将 ${yourself} 插入 ${his} 的肛门，引得 ${his} 发出痛苦的呜咽。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`你猛地把${yourself}捅进${his}的屁股，引得一声痛苦的抽泣。`);
			} else if (!canDoAnal(eventSlave)) {
				r.push(`你无情地冲入${his}的阴道，迫使${him}发出几声喘息，直到它意识到这一切正在发生。`);
			} else {
				r.push(`你只用${his}愚蠢的阴道逗留片刻，以迫使${him}发出几声喘息，然后你拔出并猛插到${yourself}的${his}屁股里，引出一声痛苦的抽泣。`);
			}
			r.push(`当 ${he} 愠怒地承受撞击时，`);
			if (canSee(eventSlave)) {
				r.push(`${he}在镜中直接看到了${his}自己的眼睛，显然<span class="trust dec">对${he}看到的东西感到不安。</span>`);
			} else if (canHear(eventSlave)) {
				r.push(`${he}只能听到${his}被残忍强奸的声音，显然<span class="trust dec">对${he}听到的东西感到不安。</span>`);
			} else {
				r.push(`${his}的失明和失聪意味着${he}能感受到的少数事物之一就是${his}自己被强奸，而<span class="trust dec">令${him}无比不安。</span>`);
			}
			eventSlave.trust -= 5;
			r.push(VCheck.Both(eventSlave, 1));
			return r;
		}
	}
};
