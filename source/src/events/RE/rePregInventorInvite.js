App.Events.rePregInventorInvite = class rePregInventorInvite extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.pregInventor === 0,
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.bellyPreg >= 600000,
				s => s.counter.birthsTotal > 30,
				s => s.ovaries === 1,
				canDoVaginal,
				canSee,
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fuckdoll === 0,
				s => (s.devotion > 90 && s.trust > 50) || s.sexualFlaw === "breeder",
				s => s.intelligence + s.intelligenceImplant > 50
			],
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {
			He, His,
			he, his, him, himself, girl,
		} = getPronouns(slave);
		const {himA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {title: Master, say: say} = getEnunciation(slave);
		App.Events.drawEventArt(node, slave);
		V.pregInventorID = slave.ID;
		let r = [];

		r.push(
			`Your broodmother,`,
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(slave), `,`),
			`请求见你，于是你让人把 ${him} 带到办公室。你的杂役仆从花了好几分钟才安全地把 ${him} 带出来，因为 ${his} 庞大、臃肿${(V.seeRace === 1) ? `, ${slave.race}` : ``} 子宫因承载过重而被拉伸得非常薄，如果突然将 ${he} 放下，可能会对 ${his} 的身体造成巨大冲击，甚至导致 ${him} 爆裂。不过，你和你的造婴师此时已经习惯了这种情况，而你的仆人们正努力将 ${him} 放在办公室中央柔软的地毯上，以免给 ${his} 的肚子带来过多压力，此时 ${he} 向你投来了挑逗的目光`);
		if (!hasAnyArms(slave)) {
			r.push(`grin.`);
		} else {
			if (slave.boobs >= 20000) {
				r.push(`露出笑容，充满期待地用手指轻抚着 ${his} 巨大的乳房侧面。`);
			} else if ((slave.boobsImplant / slave.boobs) >= .60) {
				r.push(`露出微笑并把 ${his} 增强的乳房挤在一起，给你看 ${his} 令人印象深刻的乳沟。`);
			} else if (slave.boobs >= 3000) {
				r.push(`露出微笑并举起${his}巨大的乳房${(hasBothArms(slave)) ? ` with both hands` : ``}, 吸着${his}的乳头给你表演，让你等待时不至于无聊。`);
			} else {
				r.push(`露出微笑并拨弄 ${his} 丰满乳房上的乳头。`);
			}
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`一旦${he}安全地躺在地上，你的奴隶`);
		if (hasAnyArms(slave)) {
			r.push(`顶上去，伸展身体，好让${he}能直视你的眼睛。`);
		} else {
			r.push(`脸红着扭动${his}的残肢，低头看去。`);
		}
		if (canTalk(slave)) {
			r.push(`"${Master}，" ${he} ${say}说，"我喜欢当你的超级怀孕繁育奴隶。我可怜的 ${(slave.mpreg === 1) ? `ass` : ``}的阴道每次有婴儿通过时都会流泪，已经有这么多婴儿通过了——${Master}，有时候会疼，但我喜欢身体每天被生命撑得越来越满的感觉。没有什么比成为你的`);
			if (SlaveStatsChecker.checkForLisp(slave)) {
				r.push(lispReplace(SlaveTitle(slave)));
			} else {
				r.push(SlaveTitle(slave));
			}
			r.push(`直到我的身体垮掉。所以，${Master}，我真的很想回报你，因为你让我的梦想成真。”`);
		} else {
			if (hasAnyArms(slave)) {
				r.push(`${He} 向你打手势，表示${he}想回报你赐予${him} ${his}的恩惠。`);
				if (slave.broodmother > 0) {
					r.push(`permanently hyperpregnant`);
				} else {
					r.push(`life-swollen`);
				}
				r.push(`身体。`);
			} else {
				r.push(`你的私人助理开口了，大概是在回应你奴隶的一个非语言暗示。${He}解释说，你的奴隶想报答你赐予${him}以${his} `);
				if (slave.broodmother > 0) {
					r.push(`permanently hyperpregnant`);
				} else {
					r.push(`life-swollen`);
				}
				r.push(`身体。`);
			}
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`解释已经持续了一阵子，于是你示意你的奴隶直接说重点。`);
		if (canTalk(slave)) {
			r.push(`“${Master}，”${he} ${say}说，“我希望全世界都像我一样喜爱超级怀孕的生育机器。我知道这很自私，但我一直在研究怎样让与育母的性爱比现在更棒。被干的时候已经胀得满满的、毫无办法，感觉太好了，不过，如果你让我试试，我有些点子能让育母感觉更好。而且更重要的是，${Master}，也能让你和任何其他潜在伴侣感觉更好。”`);
		} else {
			if (hasAnyArms(slave)) {
				r.push(`${He}用手势解释说，${he}一直在思考如何让与过度怀孕的奴隶性交更方便、更愉快，并希望得到你的许可去开发这些方法。`);
			} else {
				r.push(`你的助手解释说，${girl}一直在思考如何让与过度怀孕的奴隶发生性行为更方便、更愉快，并希望得到你的许可来开发这些方法。`);
			}
		}

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你考虑 ${his} 的提议。你会支持 ${him} 吗？`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`不，并提醒${him}注意${his}的位置。`, no),
			new App.Events.Result(`是的，并提出以……私人身份帮助 ${him}`, yes),
			new App.Events.Result(`是的，并提出用${cashFormat(10000)}资助${his}的事业`, fund),
		]);

		/** @returns {DocumentFragment} */
		function no() {
			let frag = document.createDocumentFragment();
			let r = [];
			r.push(`你冷静地向你那个孕育众多孩子的育母解释，${he}是财产，应当履行${his}的职责，而不是思考。${He}不得再追究此事。`);
			if (slave.trust < -95) {
				r.push(`随后你狠狠地强奸了${him}，以表明你的意思，无视${his}痛苦的呻吟，以及${his}被灌满的子宫在你的冲击下几乎撑不住时发出的高声抱怨。这婊子真是妄想，竟如此崇拜${himself}和${his}的地位。${slave.slaveName}一直靠着“爱${he}本来的样子”这种想法勉强维持理智，但你的拒绝击碎了${him}内心某种根本的东西。${He}是个生育机器。${His}的身体属于你。${His}的大脑不过是${his}子宫和阴道的退化附属品。<span class="mindbreak">${slave.slaveName}已经坏了。</span> ${He}再也不会质疑${his}的地位。`);
				applyMindbroken(slave);
				r.push(VCheck.Vaginal(slave, 1));
			} else if (slave.trust < -20) {
				r.push(`然后你狠狠地fuck ${him}，以表明你的立场，无视${his}的痛苦呻吟和${his}因过度充满而发出的抱怨，它在你的攻击下勉强保持完整。当你终于感到无聊并`);
				if (V.PC.dick !== 0) {
					r.push(`把你的精液射进${his}`);
					if (slave.vagina >= 10) {
						r.push(`gaping pussy,`);
					} else if (slave.vagina > 3) {
						r.push(`loose pussy,`);
					} else if (slave.vagina >= 1) {
						r.push(`vagina,`);
					} else {
						r.push(`令人惊讶地坚韧，紧致的小阴唇，`);
					}
					r.push(VCheck.Vaginal(slave, 1));
				} else {
					r.push(`双腿紧紧缠绕着${his}邋遢的脑袋，随着${he}用${his}舌头将你的阴道推向边缘，`);
					seX(slave, "oral", V.PC, "penetrative");
				}
				r.push(`${he} 在一阵强烈的抽搐中发出一阵阵的快感呼喊，随后当巨大的腹部剧烈颤抖时，又发出第二次呼喊`);
				if (slave.broodmother > 1) {
					r.push(`${he}又开始生下另一个孩子。你把仆从叫回办公室，决定出去走走。等你走到门口时，${slave.slaveName}的下一个孩子的头已经露出来了。`);
				} else if (slave.broodmother === 0 && slave.preg > slave.pregData.minLiveBirth + 1) {
					r.push(`${his}的羊水破了。你把仆役们叫回办公室，决定出去走走。当你经过${him}身边时，很明显${he}接下来一天会有更重要的事情要考虑。`);
					startLabor(slave);
				} else {
					r.push(`${his}的孕腹不稳地晃动着。你把仆从叫回办公室，决定出去走走。当你经过${him}身边时，很明显${he}更关心的是保持身体完整，而不是${he}原本计划的那些愚蠢勾当。`);
				}
				r.push(`${slave.slaveName} 现在更加<span class="gold">恐惧</span>了。`);
				slave.trust -= 4;
			} else {
				if (canTalk(slave)) {
					r.push(`"对不起，${Master}，"${he}${say}，"我只是想，嗯……算了。"`);
				} else {
					if (hasAnyArms(slave)) {
						r.push(`${He}做出道歉的动作，试图掩饰${his}极度的失望。`);
					} else {
						r.push(`${He}既哑又无肢，因此如果没有大量的提前规划和你的AI助手的帮助，${him}几乎不可能表达${his}的感受。尽管如此，你仍能看出${he}很失望。`);
					}
				}
				App.Events.addParagraph(frag, r);
				r = [];
				if (hasAnyCyberneticEyes(slave)) {
					r.push(`${His}漂亮的${App.Desc.eyesColor(slave, "bionic")}闪过一瞬比平时更冷的光，你能看出${he}正艰难地接受你的决定。`);
				} else {
					r.push(`你能看到泪水在${his}的${App.Desc.eyesColor(slave)}里打转。`);
				}
				r.push(`你亲吻${him}的额头，与${him}温柔做爱以改善${his}的心情，然后让人将${him}护送出你的办公室。`);
				r.push(VCheck.Vaginal(slave, 1));
				r.push(`你确信自己做出了正确选择。如果可能的话，${slave.slaveName} 现在更加 <span class="devotion inc">忠诚。</span>`);
				slave.devotion += 5;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function yes() {
			let frag = document.createDocumentFragment();
			let r = [];
			r.push(`如此长时间地贴近你那奴隶快要胀破的子宫，让你的下腹躁动起来，你跳上桌子，把你的`);
			if (V.PC.dick !== 0) {
				r.push(`dick`);
			} else {
				r.push(`vagina`);
			}
			r.push(`与母巢之母的嘴齐平。你告诉${him}，你可能会被说服让${him}去探索${his}的兴趣。${He}高兴地尖叫起来，并`);
			if (V.PC.dick !== 0) {
				r.push(`wraps ${his}`);
				if (slave.lips > 95) {
					r.push(`plush mouth pussy`);
				} else if (slave.lips > 70) {
					r.push(`厚实的、适合吮吸阴茎的嘴唇`);
				} else if (slave.lips > 20) {
					r.push(`lips`);
				} else {
					r.push(`薄薄的、近乎孩童般的嘴唇`);
				}
				r.push(`around your penis.`);
				if (canTalk(slave)) {
					r.push(`在${his}的啧啧吮吸之间，${he}勉强挤出足够清晰的话语，让你大致了解到${he}觉得哪些花样能让与极度怀孕的奴隶做爱更有趣。`);
				} else {
					if (hasAnyArms(slave)) {
						r.push(`一边吮吸吞咽，${he}一边向你打手势，传达${his}的想法：${he}认为某些事情能让与极度怀孕的奴隶做爱更有趣。`);
					} else {
						r.push(`${He} 专心致志地吸吮、舔弄你的肉棒，而你的私人助理则在一旁解释 ${his} 的想法，说 ${he} 认为哪些花样能让与极度怀孕的奴隶做爱更有趣。`);
					}
				}
			} else {
				if (canTalk(slave)) {
					r.push(`将 ${his} 渴望的舌头埋入你的阴道。在吸吮你的阴蒂并呻吟的同时，${he} 设法说出足够清晰的话语，让你大致了解 ${he} 认为哪些事情可以让与一个怀孕的奴隶发生性关系更加有趣。`);
				} else {
					if (hasAnyArms(slave)) {
						r.push(`当${his}将舌头埋入你的阴部时，${he}向你打着手势，传达${his}关于${he}认为哪些事情能让与极度怀孕的奴隶做爱更有趣的想法。`);
					} else {
						r.push(`${He} 专心把 ${his} 的舌头埋进你的阴部，而你的私人助理则解释着 ${his} 的想法，说 ${he} 认为哪些花样能让和一名肚子极大的怀孕奴隶做爱更有趣。`);
					}
				}
			}
			seX(slave, "oral", V.PC, "penetrative");
			r.push(`虽然你没兴趣给${him}提供必要资金来实现${his}一些更古怪的想法，但你确实对${his}关于体位和超孕阴道玩法的主意感到兴奋。你告诉${him}尽管去做那些，${he}便高兴地发出颤音，震动着${his}舌头`);
			if (V.PC.dick !== 0) {
				r.push(`沿着你的阴茎滑动，将你推向高潮。${He}吞下你的精液，舔着${his}嘴唇。`);
				if (canTalk(slave)) {
					r.push(
						Spoken(slave, `"确保继续给我你的精液，"`),
						`${he} ${say}s 挑逗地。`,
						Spoken(slave, `"I'm eating for a`),
						App.UI.DOM.makeElement("span", Spoken(slave, `lot`), "note"),
						Spoken(slave, `毕竟超过两个。"`)
					);
				} else {
					if (hasAnyArms(slave)) {
						r.push(`${He} 向你比手语，恳求你继续喂 ${him} 你的精液，因为 ${he} 正在吃得多过两个。`);
					} else {
						r.push(`${He} 随后占有欲十足地蹭着你的胯部，用忠诚的目光抬头望着你的脸。`);
					}
				}
			} else {
				r.push(`在你的私密空间里，让你达到高潮。${He}将${himself}从你的阴道中取出，并舔舐${his}的嘴唇。`);
				if (canTalk(slave)) {
					r.push(
						Spoken(slave, `"确保继续给我你的阴道分泌物，"`,),
						`${he} ${say}s 挑逗地。`,
						Spoken(slave, `"I'm eating for a`),
						App.UI.DOM.makeElement("span", Spoken(slave, `lot`), "note"),
						Spoken(slave, `毕竟超过两个。"`)
					);
				} else {
					if (hasAnyArms(slave)) {
						r.push(`${He}向你比划着，恳求你继续喂${him}你的阴道汁液，因为${he}正在吃的东西远不止两份。`);
					} else {
						r.push(`${He} 随后占有欲十足地蹭着你的胯部，用忠诚的目光抬头望着你的脸。`);
					}
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你暗自庆幸做出了正确决定：接下来一周里，${slave.slaveName} <span class="devotion inc">离你越来越近，</span>，${his} 的腹部也越来越大。`);
			slave.devotion += 5;

			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function fund() {
			let frag = document.createDocumentFragment();
			let r = [];
			r.push(`你对 ${his} 的提议很感兴趣。`);
			if (hasAnyArms(slave)) {
				r.push(`你抓住 ${his}`);
				if (V.seeRace === 1) {
					r.push(`${slave.race}`);
				}
				r.push((hasBothArms(slave)) ? `hands` : `hand`);
				r.push(`在你的手里，注意到它们令人愉悦的柔软，并让${him}解释。`);
			} else {
				r.push(`你把手放在${his}夸张的肚子上，并让${him}解释。`);
			}
			r.push(`${He} 脸红了，连这样轻微的触碰都让自身受到性刺激，而且`);
			if (canTalk(slave)) {
				r.push(`描述 ${he} 想出的各种工具和方法点子，这些可以提高极度怀孕女孩的性潜力。`);
			} else {
				if (hasAnyArms(slave)) {
					r.push(`手势，描述着 ${he} 对于能提升极度怀孕女孩性潜力的工具和技巧的各种想法。`);
				} else {
					r.push(`晃了晃一截残肢，促使你的私人助理描述${he}想过的各种工具和技术点子，这些点子可以提升一个怀胎极大的女孩的性潜力。`);
				}
			}
			r.push(`想象 ${he} 所描述的动作，让人`);
			if (V.PC.dick !== 0) {
				r.push(`你很快就硬得像石头`);
			} else {
				r.push(`你的阴道很快就会因渴望而流出液体`);
			}
			r.push(`而且，随着描述继续，你绕到母巢之母身后，把${him}向上推到${his}巨大的子宫上，以便你能抵着它操${him}。${His}的肚子在你的重量下微微压扁，但比预想的要少——${he}肚子里塞满了孩子，以至于${his}的胃抗拒变形。${He}扭动着${his}的臀部，当你`);
			if (slave.butt > 11) {
				r.push(`把脸先埋进${his}温暖、充满房间的臀缝里`);
			} else if (slave.butt > 5) {
				r.push(`大手抓住 ${his} 巨大的屁股`);
			} else if ((slave.buttImplant / slave.butt) > .60) {
				r.push(`把上半身的重量压在${his}因植入物而胀大的臀部上`);
			} else if (slave.butt > 2) {
				r.push(`拍打${his}丰满的屁股`);
			} else {
				r.push(`用你的胯部向下压住${his}娇小的屁股`);
			}
			r.push(`并开始用 ${his} 的阴蒂进行挑逗`);
			if (V.PC.dick !== 0) {
				r.push(`你的阴茎顶端。`);
			} else {
				r.push(`your fingers.`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			if (canTalk(slave)) {
				r.push(`"噢，${Master}，"你的奴隶 ${say} 说，"你再这样下去会把宝宝们吵醒的。"`);
			} else {
				if (hasAnyArms(slave)) {
					r.push(`你的奴隶做着手势，戏谑地暗示你会吵醒宝宝们。`);
				} else {
					r.push(`你奴隶巨大的腹部皮肤变得通红，而${he}则因尴尬和兴奋而扭动着${his}的残肢。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`尽管有${his}的抱怨，一旦你开始真正疯狂地fuck${him}，${he}似乎并不在意。`);
			r.push(VCheck.Vaginal(slave, 1));
			r.push(`一旦你把你那肿胀的“小”性奴融化成一滩性满足的黏液，`);
			if (V.PC.dick !== 0) {
				r.push(`将你的精液射入${his}渴望的阴道中，`);
			} else {
				r.push(`崩溃地在${his}膨胀的躯体上达到高潮，`);
			}
			r.push(`你呼叫你的私人助理，向${himA}下达命令，让你的仆役把精疲力竭的繁育者带回来，并确保${he}拥有足够的资金，将${his}变态的梦想变为现实。${slave.slaveName}只能<span class="devotion inc">崇拜你。</span>`);
			cashX(-10000, "event", slave);
			slave.devotion += 15;
			V.pregInventor = 1;

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
