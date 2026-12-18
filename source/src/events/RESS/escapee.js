App.Events.RESSEscapee = class RESSEscapee extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canWalk,
				s => s.devotion < -50,
				s => s.trust >= -50,
				s => s.assignment !== Job.CONFINEMENT
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him
		} = getPronouns(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push("一次越狱企图发生，几乎在你得知之前就被制止了。");
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`贸然试图离开顶层公寓，但${V.assistant.name}始终监视着所有人，得以在${he}走远之前把${him}截住。`);
		if (V.assistant.personality <= 0) {
			t.push("它冷漠地报告说，那个企图逃跑的人被锁在入口处，等待你的裁决。");
		} else {
			t.push(`${He} 带着暗示地报告说，那个想逃跑的人已被锁在入口处，等候你的处置。`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		if (V.arcologyUpgrade.drones === 1) {
			t.push(`你先进的安保系统能够迅速阻止 ${him}，而且没有任何迹象向公众表明曾发生过逃跑企图。`);
		} else {
			t.push(`你的基本安全系统只能通过短暂封锁你的顶层公寓来阻止${him}，这引发了<span class="red">一些不利的公众评论。</span>`);
			repX(-100, "event", eventSlave);
		}
		App.Events.addParagraph(node, t);
		t = [];

		if (eventSlave.indentureRestrictions > 0) {
			t.push(`这种行为违反了${his}的契约，允许你施加更严厉的惩罚，否则可能会违反契约。`);
			App.Events.addParagraph(node, t);
			t = [];
		}

		App.Events.addResponses(node, [
			new App.Events.Result("Do nothing", nothing),
			new App.Events.Result("只需把企图逃跑者关起来，防止日后再犯", confine),
			new App.Events.Result("鞭打那个企图逃跑的人", flog),
			...(V.seeExtreme === 1 ? [
				(hasAnyNaturalLegs(eventSlave) && eventSlave.heels === 0
					? new App.Events.Result("剪断企图逃跑者的肌腱", clip)
					: new App.Events.Result()
				),
				(hasAnyNaturalLimbs(eventSlave)
					? new App.Events.Result("截去这个企图逃跑者的四肢", amputate)
					: new App.Events.Result()
				),
				(canSee(eventSlave)
					? new App.Events.Result("弄瞎企图逃跑者", blind)
					: new App.Events.Result()
				),
				(canTalk(eventSlave)
					? new App.Events.Result("让企图逃跑者闭嘴", mute)
					: new App.Events.Result()
				)
			] : []
			)
		]);

		function nothing() {
			t = [];

			t.push(`考虑到这次尝试如此轻易就被挫败，你不觉得花宝贵时间去惩罚${eventSlave.slaveName}、指望${he}吸取${his}教训有多大意义。你把${him}派回${his}分配的职责，警告${him}今后你可能不会如此宽容。${eventSlave.slaveName}宣称${his}服从，但私下里，显然${he}把你的决定视为<span class="mediumorchid">软弱之举</span>而非仁慈。此外，你其他每一个尚未顺从你的奴隶，都因这次对逃跑企图的微不足道惩罚而<span class="orangered">更加相信你不会伤害他们</span>。`);
			t.push(newRumor.weakness());
			eventSlave.devotion -= 10;
			eventSlave.trust += 2;
			getSlaves().forEach(function(s) { if (s.devotion <= 20) { s.trust += 8; } });

			return t;
		}

		function confine() {
			t = [];

			t.push(`你下令将${eventSlave.slaveName}禁闭，直至另行通知。${eventSlave.slaveName}因${his}未能逃脱而<span class="hotpink">有些沮丧</span>。然而，你其他每一个尚未顺从你的奴隶，都因这次对逃跑企图的适度惩罚而略微<span class="orangered">更加相信你不会伤害他们</span>。`);

			eventSlave.devotion += 4;
			assignJob(eventSlave, "stay confined");
			getSlaves().forEach(function(s) { if (s.devotion <= 20) { s.trust += 4; } });

			return t;
		}

		function flog() {
			t = [];

			t.push(`较轻的鞭打通常是把奴隶的双手绑起来，然后固定到天花板上，这样${he}在挨打时会撩人地扭动。这次可不是那种鞭打。你把${eventSlave.slaveName}绑在墙上，固定住${his}手腕和脚踝，然后鞭打${him}，下手如工匠般彻底${eventSlave.pregKnown === 1 ? `, making sure to avoid accidentally ending ${his} pregnancy` : ""}. ${He} 从愤怒的挣扎转变为痛苦的抽泣，最后变成带着血迹的、精疲力尽的哭泣，直到你解开 ${his} 现在软弱无力的身体并为其进行急救。${eventSlave.slaveName} 的叛逆精神被这次经历 <span class="gold">削弱了，</span> 而且 ${his} <span class="health dec"> 的健康受到了损害。</span> 此外，你所有其他尚未对你服从的奴隶都 <span class="gold">感到害怕</span>，因为这个例子给他们树立了榜样。`);

			eventSlave.trust -= 5;
			healthDamage(eventSlave, 40);
			getSlaves().forEach(function(s) { if (s.devotion <= 20) { s.trust -= 5; } });

			return t;
		}

		function clip() {
			t = [];

			t.push(`最简单的做法是给${eventSlave.slaveName}注射镇静剂，把${him}拖到偏远的手术室接受${his}惩罚。然而，那会剥夺${him}额外的恐惧压力，也会让你的其他奴隶无法从目睹中吸取教训。所以，你制服${him}，宣判，然后拖着${his}挣扎哭泣的身躯穿过顶层公寓前往手术室。${eventSlave.slaveName}因这次惩罚而<span class="mediumorchid">悲伤</span>，并<span class="gold">恐惧</span>，而且${his} <span class="health dec">健康受到损害</span>。你其他每一个尚存抵抗之心的奴隶，都被<span class="gold">明智地约束</span>，不敢尝试这种鲁莽行为。`);

			eventSlave.devotion -= 5;
			eventSlave.trust -= 5;
			eventSlave.heels = 1;
			surgeryDamage(eventSlave, 10);
			getSlaves().forEach(function(s) { if (s.devotion <= 20) { s.trust -= 5; } });

			return t;
		}

		function amputate() {
			t = [];

			t.push(`最简单的做法是给${eventSlave.slaveName}注射镇静剂，把${him}拖到偏远的手术室接受${his}惩罚。然而，那样做会让${him}感受不到额外的恐惧，也会让你其他的奴隶无法从这一幕中吸取教训。于是，你制服了${him}，宣判刑罚，然后把${his}挣扎哭泣的身躯拖过顶层公寓，一路拖到手术室。这项可怕的惩罚让${eventSlave.slaveName}心中<span class="mediumorchid">充满了刻骨的仇恨</span>，而大手术也${his}损害了<span class="health dec">的健康</span>。不过，你其他那些尚未顺从你的奴隶，每一个都因这一儆戒而<span class="gold">吓得魂飞魄散</span>。`);

			eventSlave.devotion -= 50;
			eventSlave.trust -= 50;
			eventSlave.diet = "healthy";
			removeLimbs(eventSlave, "all");
			surgeryDamage(eventSlave, 40);
			getSlaves().forEach(function(s) { if (s.devotion <= 20) { s.trust -= 10; } });

			return t;
		}

		function blind() {
			t = [];

			t.push(`最简单的做法是给${eventSlave.slaveName}注射镇静剂，把${him}拖到偏远的手术室接受${his}惩罚。然而，那样做会让${him}感受不到额外的恐惧，也会让你其他的奴隶无法从这一幕中吸取教训。于是，你制服了${him}，宣判刑罚，然后把${his}挣扎哭泣的身躯拖过顶层公寓，一路拖到手术室。你特意把${he}再也见不到的一切都一一指给${he}看。这项可怕的惩罚让${eventSlave.slaveName}心中<span class="mediumorchid">充满了刻骨的仇恨</span>，而手术也${his}稍微损害了<span class="health dec">的健康</span>。不过，你其他那些尚未顺从你的奴隶，每一个都因这一儆戒而<span class="gold">吓得魂飞魄散</span>。`);

			eventSlave.devotion -= 50;
			eventSlave.trust -= 50;
			eyeSurgery(eventSlave, "both", "blind");
			surgeryDamage(eventSlave, 20);
			getSlaves().forEach(function(s) { if (s.devotion <= 20) { s.trust -= 10; } });

			return t;
		}

		function mute() {
			t = [];

			t.push(`最简单的做法是给${eventSlave.slaveName}注射镇静剂，把${him}拖到偏远的手术室接受${his}惩罚。然而，那样做会让${him}感受不到额外的恐惧，也会让你其他的奴隶无法从这一幕中吸取教训。于是，你制服了${him}，宣判刑罚，然后把${his}挣扎抗议的身躯拖过顶层公寓，一路拖到手术室。${He}被允许最后一次口头反抗你、向你恳求，并最终向你乞求，但一切都是徒劳。这项严厉的惩罚让${eventSlave.slaveName}心中<span class="mediumorchid">充满仇恨</span>，也<span class="gold">充满恐惧</span>，而手术也${his}稍微损害了<span class="health dec">的健康</span>。不过，你其他那些尚未顺从你的奴隶，每一个都因这一儆戒而<span class="hotpink">惊恐万分</span>。`);

			eventSlave.devotion -= 5;
			eventSlave.trust -= 25;
			eventSlave.voice = 0;
			surgeryDamage(eventSlave, 10);
			getSlaves().forEach(function(s) { if (s.devotion <= 20) { s.trust -= 5; } });

			return t;
		}
	}
};
