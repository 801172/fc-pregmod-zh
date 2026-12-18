App.Events.SEExpiration = class SEExpiration extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	/** Custom casting: all expiring slaves are cast automatically. If no slaves are cast, casting fails and the event does not run. */
	castActors() {
		this.actors = getSlaves().filter(s => s.indenture === 0).map(s => s.ID);
		return this.actors.length > 0;
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "Indentured Servants";
		const that = this;
		const artRenderer = V.seeImages && V.seeReportImages ? new App.Art.SlaveArtBatch(that.actors, 0, 0) : null;
		if (artRenderer) {
			node.append(artRenderer.writePreamble());
		}

		for (const id of that.actors) {
			const slave = getSlave(id);
			if (slave) {
				App.UI.DOM.appendNewElement("div", node, expire(slave));
				node.append(App.UI.sectionBreak());
			}
		}
		const oldHandler = App.Utils.PassageSwitchHandler.get();
		App.Utils.PassageSwitchHandler.set(() => {
			for (const slaveID of that.actors) {
				if (getSlave(slaveID)) {
					removeSlave(getSlave(slaveID));
				}
			}
			oldHandler();
		});

		/**
		 *
		 * @param {FC.SlaveState} slave
		 */
		function expire(slave) {
			const el = new DocumentFragment();
			const r = [];
			const {
				He, His,
				he, his, him, himself, woman
			} = getPronouns(slave);
			const {title: Master} = getEnunciation(slave);
			if (artRenderer) {
				App.UI.DOM.appendNewElement("div", el, artRenderer.render(slave), ["imageRef", "tinyImg"]);
			}

			r.push(App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(slave, slave.slaveName), `"s的契约奴役本周结束，这意味着你的生态建筑将获得一名公民。`));
			V.lowerClass++;

			let seed = 0;
			for (const seeXp of getSlaves().filter(s => s.devotion <= 20).values()) {
				seed = 1;
				seeXp.devotion--;
			}
			if (seed === 1) {
				r.push(`你那些对自己在你手下生活不满的奴隶，看到${him}获得自由时，会依各自天性而<span class="mediumorchid">嫉妒或愤怒</span>。`);
			}

			const desc = App.UI.DOM.appendNewElement("div", el);
			const result = App.UI.DOM.appendNewElement("div", el);

			slave.indenture = 52;
			let cost = slaveCost(slave);

			if (slave.fetish === Fetish.MINDBROKEN) {
				r.push(`由于 ${he} 已经心智崩溃，${he} 绝无可能照顾好 ${himself}。`);
				r.push(`${He}在你面前呆呆地${hasAnyLegs(slave) ? 'stands' : 'sits'}，对即将摆脱性奴役的前景没有流露出任何反应。在这种情况下，让${him}再受一次契约奴役，为了${his}自身着想，是完全可接受的。`);

				if (V.cash > 1000) {
					const div = document.createElement("div");
					div.append(App.UI.DOM.link(`以生活所迫为由，重新激活 ${his} 的契约`, () => {
						keepSlave(-1000);
						jQuery(result).empty().append(`你以迫不得已为由，让${him}再签一份契约，支付在${he}已为${his}自身预计的维持费用扣款后所剩的微薄费用。自然，${he}对这一切没有任何回应。`);
					}));
					App.UI.DOM.appendNewElement("span", div, ` This costs ${cashFormat(1000)}`, ["note"]);
					result.append(div);
				} else {
					App.UI.DOM.appendNewElement("div", result, `你负担不起这么做`, ["note"]);
				}
			} else if ((slave.relationship < -1) && (slave.devotion > 95) && (slave.trust > 95)) {
				r.push(`${He}一直拼命不去想这个令人苦恼的局面，但当 ${he} 在 ${his} 的契约到期之日来到你面前时，${he}再也无法无视它了。${He}`);
				if (!hasAnyArms(slave)) {
					r.push(`闷闷不乐地扭动着，大概希望${he}能把${himself}扔到你脚下，或者抱住你的膝盖。`);
				} else {
					r.push(`把 ${himself} 扔到你脚边，抱住你的膝盖，放声大哭。`);
				}
				if (!canTalk(slave)) {
					r.push(`${He}尽${his}最大努力表达想要留下的真挚愿望，并一遍又一遍地说${he}爱你。${He}开始表示愿意接受真正、无限的奴役，如果这是留下来的代价。`);
				} else {
					r.push(Spoken(slave, `"求你了，别把我送走，"`));
					r.push(`${he} sobs.`);
					r.push(Spoken(slave, `“我爱你！我什、什么都愿意做——我会做你的奴隶！求你了，奴役我吧。我、我爱你……”`));
					r.push(`${he}呻吟着，声音渐渐变成抽搐般的哭嚎。`);
				}

				if (V.cash > 1000) {
					const div = document.createElement("div");
					div.append(App.UI.DOM.link(`Enslave ${him}`, () => {
						const el = new DocumentFragment();
						const r = [];
						r.push(`当你接受 ${his} 的恳求并奴役 ${him} 时，${He}欣喜地待在 ${himself} 身旁。${He} 给了你一个奴隶所能给出的最极致的忠诚证明：曾在法律之下尝到片刻自由，却以彻底的轻蔑将其抛弃。`);
						if (hasAnyEyes(slave)) {
							r.push(`${His} ${App.Desc.eyesColor(slave)}`);
							if (canSee(slave)) {
								r.push(`${hasBothEyes(slave) ? 'watch' : 'watches'} 看着你，带着`);
							} else {
								r.push(`${hasBothEyes(slave) ? 'are' : 'is'} 睁大眼睛，带着`);
							}
						} else {
							r.push(`${His} face shows`);
						}
						r.push(`热切期盼，洋溢着喜悦，因为与你分离的可能已经消失。`);
						App.Events.addNode(el, r);
						slave.indenture = -1;
						slave.indentureRestrictions = 0;
						if (slave.origin === "你买下了$his的劳役契约，使$him在契约有效期内归你所有。") {
							slave.origin = "$his的契约到期时，$He请求你奴役$him，你答应了。";
						}
						keepSlave(-1000);
						jQuery(result).empty().append(el);
					}));
					App.UI.DOM.appendNewElement("span", div, ` This costs ${cashFormat(1000)}`, ["note"]);
					result.append(div);
				} else {
					App.UI.DOM.appendNewElement("div", result, `你负担不起这么做`, ["note"]);
				}
			} else if ((slave.devotion > 50) && (slave.trust > 50)) {
				cost = Math.trunc((cost * 0.5) / 500) * 500;
				cost = Math.clamp(cost, minimumSlaveCost(), 100000);

				r.push(`${His}对此的感受相当复杂，因为${he}已经开始觉得${he}在你手下有一席之地。`);
				r.push(`${!hasAnyLegs(slave) ? 'Propped up' : 'Standing before you'}在${his}预定获得解放的时刻，${he}似乎难以表达${himself}。`);
				if (!canTalk(slave)) {
					r.push(`${He}尽${his}所能表达愿意继续做你的奴隶，并暗示如果你再给${him}一份契约，${he}不会在价格上逼得太紧。`);
				} else {
					r.push(Spoken(slave, `"${Master}, um,"`));
					r.push(`${he} says hesitantly.`);
					r.push(Spoken(slave, `“我不介意做你的奴隶。我能不能——你愿意再给我一份契约吗？我，呃，不太担心价格。”`));
				}

				if (V.cash > cost) {
					const div = document.createElement("div");
					div.append(App.UI.DOM.link(`向${him}提供一份为期一年的补充契约`, () => {
						keepSlave(cost);
						jQuery(result).empty().append(`${He}几乎羞涩地微笑着，当你向 ${him} 提供一份为期一年的补充契约时。价格合理，但绝对对你有利。${He} 还是接受了，你把钱转入一个托管账户，为 ${him} 保管，直到 ${his} 的新契约完成。${he} 再次成为你的性奴，毫无惧色地等候你的宠幸。`);
					}));
					App.UI.DOM.appendNewElement("span", div, ` 这花费 ${cashFormat(cost)}`, ["note"]);
					result.append(div);
				} else {
					App.UI.DOM.appendNewElement("div", result, `你负担不起这么做`, ["note"]);
				}
			} else if ((slave.devotion >= -20) && (slave.trust > 20)) {
				r.push(`${He}带着算计迎接这一刻，因为${he}在奴隶生活中找到的归属感，比${he}在${he}成为契约奴仆时所预想的要多。`);
				r.push(`${!hasAnyLegs(slave) ? 'Propped up' : 'Standing before you'} 在 ${his} 原定解放之时，${he} 似乎愿意考虑短期继续服役。`);

				if (V.cash > cost) {
					const div = document.createElement("div");
					div.append(App.UI.DOM.link(`向${him}提供一份为期一年的补充契约`, () => {
						keepSlave(cost);
						jQuery(result).empty().append(`${He} 在你向 ${him} 提供一份为期一年的补充契约时显得若有所思。价格反映了市场行情，作为一年性奴役的补偿是合理的。${He} 考虑后接受了，你把钱转入一个托管账户，由 ${him} 保管，直到 ${his} 的新契约完成。${he} 再次成为你的性奴，自满地等待命令。`);
					}));
					App.UI.DOM.appendNewElement("span", div, ` 这花费 ${cashFormat(cost)}`, ["note"]);
					result.append(div);
				} else {
					App.UI.DOM.appendNewElement("div", result, `你负担不起这么做`, ["note"]);
				}
			} else {
				r.push(`${He} 毫不掩饰 ${his} 再次成为自由 ${woman} 的喜悦。`);
				if (slave.origin === "$He在一场扑克赌局中将$himself作为抵押品，结果输掉了。") {
					r.push(`赌约就是赌约，但那一年真是漫~~长。你的 ${V.mercenariesTitle} 里仍有 ${him} 的位置，但其中许多人已经以一种新的、更……亲密的方式看待 ${him}。作为自由的 ${woman}，${he} 必须决定，是否值得冒着风险并付出性方面的代价留在这里，为你这个 ${he} 所憎恶的人而战……还是在一个愈发不确定的世界里到别处拿起武器。`);
					if (slave.addict > 5) {
						r.push(`${He} 得尽快赚钱，因为 ${he} 仍对你的催情药上瘾。`);
					}
				} else {
					r.push(`${he}似乎不太可能留在生态建筑里；${he}很可能会拿走${his}契约金中剩余的部分（为此日托管保留），然后动身前往${he}最初来自的地方。`);
				}
			}
			App.Events.addNode(desc, r);
			App.UI.DOM.appendNewElement("h3", el, `Final notes?`);
			const note = App.UI.DOM.appendNewElement("div", el, null, ["note"]);
			App.UI.DOM.appendNewElement("div", note, `${His} 最近的任务是 ${(V.assignmentRecords[slave]) ? `${slave.assignment}, and before that to ${V.assignmentRecords[slave]}` : slave.assignment}.`, ["indent"]);
			note.append(slaveImpactLongTerm(slave));

			return el;

			function keepSlave(cost) {
				cashX(forceNeg(cost), "indentureRenewal", slave);
				that.actors.deleteAll(slave.ID);
				V.lowerClass--;
			}
		}
	}
};
