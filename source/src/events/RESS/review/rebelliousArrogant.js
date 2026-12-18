App.Events.RESSRebelliousArrogant = class RESSRebelliousArrogant extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.assignment !== Job.QUARTER,
				s => s.behavioralFlaw === "arrogant",
				s => s.devotion < -50,
				s => s.trust >= -50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, girl
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		App.Events.addParagraph(node, [
			`你有很多工作要做，涉及`,
			App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."),
			`${He}把身为奴隶时惯有的叛逆怒火，与一种显然不可动摇的信念结合在一起：${he}比你更优秀。奇怪的是，${he}似乎坚持认为奴役他人多少有些不妥，而这样做已经使你在道德上变得低劣。今天早上，${he}似乎没有按先前吩咐开始${his}的晨间杂务。${He}睡在一个铺盖卷上：稍加查看便发现${he}还在里面，并且把毯子拉上去盖住了${his}的头。${He}拒不理会你命令其起床的专横指令。`
		]);

		App.Events.addResponses(node, [
			new App.Events.Result(`强迫${him}下床并当众羞辱${him}`, humiliate, virginityWarning()),
			new App.Events.Result(`让 ${him} 留在床上`, stay),
			V.seePee === 1
				? new App.Events.Result(`让${him}留在床上，但把床搬到公共厕所`, restroom)
				: new App.Events.Result(),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`让${him}留在床上，但把它转移到妓院`, whorehouse, virginityWarning())
				: new App.Events.Result(),
			V.arcade > 0
				? new App.Events.Result(`判处 ${him} 在拱廊一个月`, arcade)
				: new App.Events.Result(),

		]);

		function virginityWarning() {
			if ((eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave))) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		function humiliate() {
			let r = [];
			r.push(`你毫不客气地把${him}从床上拖下来，径直拖进${V.arcologies[0].name}的公共区域。${His}的挣扎和抗议愈发激烈，随着${he}`);
			let textArray = [];
			if (canSee(eventSlave)) {
				textArray.push(`看到第一批路人开始盯着这场小场面`);
			}
			if (canHear(eventSlave)) {
				textArray.push(`开始听到针对${him}的各种嘘声和其他评论`);
			} else {
				textArray.push(`感受着${his}肌肤上的户外空气`);
			}
			if (textArray.length === 1) {
				r.push(`${textArray[0]}.`);
			} else if (textArray.length === 2) {
				r.push(`${textArray[0]} and ${textArray[1]}.`);
			} else if (textArray.length === 3) {
				r.push(`${textArray[0]}, ${textArray[2]} and ${textArray[3]}.`);
			}
			r.push(`你就在那里强行按住${him}，当众彻底强暴了苦苦挣扎的${girl}。<span class="trust dec">${He}领教了拒绝的后果，</span>`);
			if (FutureSocieties.isActive('FSDegradationist')) {
				r.push(`而<span class="reputation inc">你的市民无疑很享受这场公开奇观。</span>`);
				repX(100, "event", eventSlave);
			} else {
				r.push(`但 <span class="reputation dec">你的声誉因这场不体面的骚动而下降了。</span>`);
				repX(-100, "event", eventSlave);
			}
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(VCheck.Both(eventSlave, 1));
			} else if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave)) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			eventSlave.trust -= 5;
			return r;
		}

		function stay() {
			eventSlave.trust += 10;
			eventSlave.devotion -= 10;
			let r = [];
			r.push(`你耸耸肩，走出房间，回到自己的办公室; 你有比某个昏昏欲睡的小鬼更重要的事情要操心。 ${eventSlave.slaveName}, for ${his} 那一部分，在你离开后不久就下了床，但对……感到惊讶 <span class="devotion dec">how easily ${he} got away with this,</span> and is wondering <span class="trust inc">what else ${he} could get away with.</span>`);
			r.push(newRumor.weakness());
			return r;
		}

		function restroom() {
			eventSlave.trust -= 5;
			return `你迅速将毯子钉在床垫上，固定住 ${him} in place. You direct that a urinal in one of ${V.arcologies[0].name}'的公共厕所被卸下，换成那张床垫，连同奴隶和一切。 ${He}'一直在咒骂和威胁，但辱骂声达到了尖叫般的高潮 (though muffled by the blanket) when ${he} feels urine beginning to soak through the blanket. After an hour or so ${he}'s begging to be let out, <span class="trust dec">swearing ${he}'ll improve ${his} conduct.</span>`;
		}

		function whorehouse() {
			let r = [];
			r.push(`你迅速把毯子钉在床垫上，将${him}固定在原处。你下令把${he}带到一个被用作奴隶妓院的弧型建筑沙龙里。${he}一到那里，你就拿起一把剪刀，在床单上剪开一道口子。${He}一直咒骂威胁个不停，但当${he}感觉到一根阴茎从缝隙中被塞进${his}的臀缝之间时，谩骂声尖利地冲到顶峰。被堵住嘴、动弹不得地供人付钱强暴<span class="trust dec">令${him}惊恐万分</span>，但<span class="cash inc">也赚到了一些钱。</span>`);
			eventSlave.trust -= 5;
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 5);
				if (canDoAnal(eventSlave)) {
					seX(eventSlave, "anal", "public", "penetrative", 5);
					if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
						r.push(`在客人们随意玩弄过${him}之后，<span class="virginity loss">${his}的阴道和肛门都已被开苞。</span> ${He} <span class="devotion dec">憎恨</span>以如此毫无尊严的方式失去${his}的童贞，也<span class="trust dec">害怕</span>接下来还会从${him}身上夺走什么。`);
						eventSlave.trust -= 5;
						eventSlave.devotion -= 5;
						eventSlave.vagina++;
						eventSlave.anus++;
					} else if (eventSlave.vagina === 0) {
						r.push(`在顾客们对 ${him} 为所欲为之后，<span class="virginity loss">${he}肯定不再是处女了。</span> ${He} <span class="devotion dec">憎恨</span>以如此不体面的方式失去${his}童贞，并且<span class="trust dec">害怕</span>接下来会从${him}那里夺走什么。`);
						eventSlave.trust -= 5;
						eventSlave.devotion -= 5;
						eventSlave.vagina++;
					} else if (eventSlave.anus === 0) {
						r.push(`在客人们对${him}为所欲为之后，<span class="virginity loss">${he}肯定不再是后庭处女了。</span> ${He} <span class="devotion dec">憎恨</span>以如此不体面的方式失去${his}后庭处女之身，并且<span class="trust dec">担心</span>接下来还会从${him}身上夺走什么。`);
						eventSlave.trust -= 5;
						eventSlave.devotion -= 5;
						eventSlave.anus++;
					}
					if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
						knockMeUp(eventSlave, 25, 2, -2);
					}
				} else {
					if (eventSlave.vagina === 0) {
						r.push(`在顾客们对 ${him} 为所欲为之后，<span class="virginity loss">${he}肯定不再是处女了。</span> ${He} <span class="devotion dec">憎恨</span>以如此不体面的方式失去${his}童贞，并且<span class="trust dec">害怕</span>接下来会从${him}那里夺走什么。`);
						eventSlave.trust -= 5;
						eventSlave.devotion -= 5;
						eventSlave.vagina++;
					}
					if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
						knockMeUp(eventSlave, 25, 0, -2);
					}
				}
			} else if (canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", "public", "penetrative", 10);
				if (eventSlave.anus === 0) {
					r.push(`在客人们对${him}为所欲为之后，<span class="virginity loss">${he}肯定不再是后庭处女了。</span> ${He} <span class="devotion dec">憎恨</span>以如此不体面的方式失去${his}后庭处女之身，并且<span class="trust dec">担心</span>接下来还会从${him}身上夺走什么。`);
					eventSlave.trust -= 5;
					eventSlave.devotion -= 5;
					eventSlave.anus++;
					if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
						knockMeUp(eventSlave, 50, 1, -2);
					}
				}
			}
			cashX(100, "event", eventSlave);
			return r;
		}

		function arcade() {
			let r = [];
			r.push(`${eventSlave.slaveName} 高声尖叫并恳求，当 ${he} 意识到 ${his} 的惩罚是什么时，但你顽固不化。`);
			if (eventSlave.muscles > 30) {
				r.push(`${His} 强大的形体必须被镇静，才能关押在拱廊中。`);
			} else if (eventSlave.weight >= 190) {
				r.push(`${He} 胖得惊人，以至于即使 ${he} 不反抗，把 ${him} 关进拱廊里也很费劲。`);
			} else if (eventSlave.belly >= 120000) {
				r.push(`${He} is so enormously gravid that immuring ${him} 在拱廊里很麻烦，尽管 ${his} ${belly} middle limits ${his} ability to struggle.`);
			} else if (eventSlave.weight >= -10) {
				r.push(`${His} 的拼命挣扎使得把 ${him} 关在街机厅里变得困难。`);
			} else if (eventSlave.belly >= 1500) {
				r.push(`${His} `);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(belly);
				}
				r.push(` 身体让 ${him} 有点难以被恰当地塞进街机厅里幽禁用的束缚装置中。`);
			} else if (eventSlave.muscles < -15) {
				r.push(`${His} 虚弱的身体让把 ${him} 关进街机厅变得轻而易举。`);
			} else {
				r.push(`${His} 瘦弱的身形让把 ${him} 关进街机厅变得轻而易举。`);
			}
			r.push(`After ${he}'被妥善禁锢后，唯一能表明 ${his} discomfiture is a slight movement of ${his} ${eventSlave.skin} butt as ${he} wriggles desperately against ${his} restraints.`);
			r.push(assignJob(eventSlave, "被关在拱廊里"));
			eventSlave.sentence = 4;
			return r;
		}
	}
};
