App.Events.RESSResistantAnalVirgin = class RESSResistantAnalVirgin extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion < -20,
				s => s.trust >= -20,
				s => s.anus === 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`${his} 的屁股里还从未进过什么像样的东西。生活在 ${V.arcologies[0].name}，${he} 不可能没注意到肛交是大多数奴隶生活的一部分。${He}`
		);
		if (canSee(eventSlave)) {
			r.push(`witnesses`);
		} else if (canHear(eventSlave)) {
			r.push(`hears`);
		} else {
			r.push(`thinks about`);
		}
		r.push(`每天多次进行肛交，至少如此。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`最近，你注意到 ${he} 对这些有反应`);
		if (canSee(eventSlave)) {
			r.push(`sights`);
		} else if (canHear(eventSlave)) {
			r.push(`sounds`);
		} else {
			r.push(`thoughts`);
		}
		r.push(`带着一丝掩饰得很好的忧虑。看来${he}已经意识到，${he}可能得把它弄进${his}的小……`);
		if (V.seeRace === 1) {
			r.push(eventSlave.race);
		}
		r.push(`某天被操屁股，而且对这事并不热衷。你或许可以利用这一点。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}继续保持肛交处女膜`, earn),
			hasAnyLegs(eventSlave)
				? new App.Events.Result(`强迫${him}贬低${himself}`, force, `此选项将剥夺 ${his} 的肛门处女膜`)
				: new App.Events.Result(),
			eventSlave.vagina === 0
				? new App.Events.Result(`让 ${him} 选择夺走 ${his} 的哪一处童贞`, choose, `此选项将夺走 ${his} 的其中一次童贞`)
				: new App.Events.Result()
		]);

		function earn() {
			r = [];
			r.push(`你告诉${him}，${he}是个性奴隶，而${he}需要学会如何用屁股接纳一根鸡巴。`);
			if (!canTalk(eventSlave) && hasAnyArms(eventSlave)) {
				r.push(`${He}疯狂地比划着哀求，恳求着`);
				if (hasBothLegs(eventSlave)) {
					r.push(`on ${his} knees.`);
				} else {
					r.push(`desperately.`);
				}
			} else if (!canTalk(eventSlave)) {
				r.push(`${He} 疯狂地无声恳求你别碰 ${his} 的屁股。`);
			} else {
				r.push(
					`${He} begs,`,
					Spoken(eventSlave, `"求你了，${Master}，求你别在我屁股上强奸我，${Master}！"`)
				);
			}
			r.push(`你装模作样地考虑了一番，然后告诉 ${him}，如果 ${he} 格外听话，你也许会让 ${him} 保住 ${his} 的屁股——暂时而已。你告诉 ${him} 去`);
			if (PC.dick !== 0) {
				r.push(`blow you`);
				if (PC.vagina !== -1) {
					r.push(`and`);
				}
			}
			if (PC.vagina !== -1) {
				r.push(`lick your pussy`);
			}
			r.push(r.pop() + `, 而${he}异常顺从地照做了。等${he}完事后，你弯下腰在${his}耳边低语：如果${he}表现出任何反叛的迹象，你就会毁了${his}的小屁眼。<span class="trust dec">${He}吓坏了。</span>`);
			eventSlave.trust -= 5;
			seX(eventSlave, "oral", PC, "penetrative");
			return r;
		}

		function force() {
			r = [];
			r.push(`吸盘式假阴茎非常有用。你可以在办公室的低矮桌子上放一个中等大小的。`);
			if (eventSlave.chastityAnus) {
				r.push(`解锁${his}的贞操带，`);
			}
			r.push(`，并命令${him}蹲在上面，操${his}自己的屁眼。${He}犹豫着，难以置信，随后发现${himself}被绑在沙发上，遭到彻底鞭打。这也不是什么性虐鞭打，而是有条不紊、科学地施加痛苦，一直逼到伤害的边缘。当${he}被折磨到卑躬屈膝、抽泣着屈服时，你解开${him}，像什么都没发生过一样重复你的命令。${he}还在哭，一瘸一拐地走过去，爬上桌子，`);
			if (eventSlave.belly >= 300000 || eventSlave.weight > 190) {
				r.push(`挣扎着对准${himself}，结果桌子在${his}身下塌陷时，那东西猛地撞进了${his}的肛门`);
				if (eventSlave.belly >= 300000) {
					r.push(`gravid`);
				}
				r.push(`的重量。你让${him}留在那里，与插在${his}臀部的 dildo 作斗争，直到${he}终于设法从卡在大块物质下的桌子碎片中拔出它并翻过身来。你把${him}拉到`);
			} else {
				if (eventSlave.belly > 20) {
					r.push(`gingerly lowers ${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`bulk onto it,`);
				}
				r.push(`并用 dildo 撕裂 ${his} 的小屁股。你一直让 ${him} 保持在那里，直到 ${his} 的腿支撑不住`);
				if (eventSlave.belly >= 10000 || eventSlave.weight > 190) {
					r.push(`and ${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`gravid`);
					}
					r.push(`重量把${him}压在玩具上；`);
				} else {
					r.push(r.pop() + `, and`);
				}
				r.push(`then let ${him} lie down on`);
			}
			r.push(`沙发上，告诉${him}继续用${his}${hasBothArms(eventSlave) ? "hands" : "hand"}弄假阳具，否则就再挨一顿鞭子。在${he}的${his}屁股被填满了好一阵子之后，${he}毫无困难地接纳了`);
			if (PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`real dick`);
			}
			r.push(`第一次，此时已经累得什么都做不了，只能躺在那儿当个乖巧的小肛奴。<span class="gold">${He}怕你，</span>而<span class="lime">${his}的屁眼已经被开发了。</span>`);
			eventSlave.trust -= 5;
			eventSlave.anus = 1;
			r.push(VCheck.Anal(eventSlave, 1));
			return r;
		}

		function choose() {
			r = [];
			r.push(`你告诉${him}，${he}是个性奴隶，而${he}需要学会如何用屁股接纳一根鸡巴。`);
			if (!canTalk(eventSlave) && hasAnyArms(eventSlave)) {
				r.push(`${He}疯狂地比划着哀求，恳求着`);
				if (hasBothLegs(eventSlave)) {
					r.push(`on ${his} knees.`);
				} else {
					r.push(`desperately.`);
				}
			} else if (!canTalk(eventSlave)) {
				r.push(`${He} 疯狂地无声恳求你别碰 ${his} 的屁股。`);
			} else {
				r.push(
					`${He} begs,`,
					Spoken(eventSlave, `"求你了，${Master}，求你别在我屁股上强奸我，${Master}！"`)
				);
			}
			r.push(`你装模作样地考虑了一番，然后告诉${him}，你知道一个办法能让${he}继续做肛门处女——暂时如此。你想要一个新洞来玩，而${he}有两个未被碰过的洞。当${he}意识到你想要什么时，${He}倒吸一口气。${He}犹豫着不愿回答，不确定${he}更看重哪一个，并发现${himself}被绑在沙发上`);
			if (eventSlave.chastityAnus) {
				r.push(r.pop() + `, stripped of ${his} chastity,`);
			}
			r.push(`并被彻底鞭打。这并不是一种性鞭打，而是一种有条不紊且科学地施加的疼痛，直到接近造成伤害的边缘。当${he}被折磨到彻底投降、痛哭流涕时，你释放出${him}，并重复你的命令，仿佛什么都没有发生过。仍然哭泣着，${he}匍匐在${himself}面前，`);
			if (eventSlave.trust < 20) {
				r.push(`为你掰开${his}的臀部。`);
			} else {
				r.push(`${his} 为你献上的阴唇。`);
			}
			r.push(`你冷酷地把假阳具猛地捅进${his}的新洞，并告诉${him}继续用它伺候${himself}，否则就再挨一顿鞭打。在${he}操了${himself}好一阵子之后，${he}毫无困难地承受了一`);
			if (PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`real dick`);
			}
			r.push(`第一次，而到这时已经累得除了躺在那里像乖巧的小奴隶一样承受之外什么都做不了。<span class="trust dec">${He}害怕你</span>，但<span class="devotion inc">因你的统治而失去了${himself}。</span>`);
			if (eventSlave.trust < 20) {
				r.push(`<span class="virginity loss">${His}的屁眼已经被开发了。</span>`);
				eventSlave.anus = 1;
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`<span class="virginity loss">${His}的阴道已经被破处了。</span>`);
				eventSlave.vagina = 1;
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			eventSlave.trust -= 5;
			eventSlave.devotion += 3;
			return r;
		}
	}
};
