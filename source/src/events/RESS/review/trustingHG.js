// cSpell:ignore smokables, Miiistress, loooves, Maaaster

App.Events.RESSTrustingHG = class RESSTrustingHG extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.trust > 50,
				s => s.assignment === Job.HEADGIRL, // removed condition V.HeadgirlID !== 0 and eventSlave.ID === V.HeadgirlID during conversion
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl, hers
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`是一个忙碌的${girl}。你的首席女仆正准备上床睡觉，但${he}还没完成今天的工作。${He}走进你的办公室，${his}脸上带着沉思的神情，正用平板电脑摆弄奴隶们明天的日程安排。由于${he}正准备就寝，${he}一丝不挂：在顶层公寓夜晚昏暗的灯光下，你不禁注意到平板电脑微弱光芒映照的样子`
		);
		if (eventSlave.boobs > 5000) {
			r.push(`落在 ${his} 荒谬的乳房上，因为 ${he} 必须将它放在它们上面才能使用它。`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`垂落在${his} ${belly}顶部，紧绷地`);
			if (eventSlave.belly >= 3000) {
				r.push(`pregnant`);
			} else {
				r.push(`swollen`);
			}
			r.push(` 腹部。`);
		} else if (!(eventSlave.chastityPenis) && canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				r.push(`使 ${his} 持续勃起，坚挺的阴茎投下阴影。`);
			} else if (eventSlave.dick > 2) {
				r.push(`抓住了${his}坚硬勃起的阴茎头部。`);
			} else {
				r.push(`凸显出${his}硬挺的小伪娘阴茎。`);
			}
		} else if (eventSlave.nipples === "huge") {
			r.push(`在${his}个巨大的乳头投下阴影，并沿着${his}个乳房的下半部分延伸。`);
		} else if (eventSlave.belly >= 1500) {
			r.push(`让 ${his} 圆润的腹部投下一道影子。`);
		} else if (eventSlave.muscles > 95) {
			r.push(`让 ${his} 壮丽的肌肉线条更加分明。`);
		} else if (eventSlave.weight > 95) {
			r.push(`凸显出${his}柔软的小腹。`);
		} else if (eventSlave.dick > 0) {
			r.push(`靠在 ${his} 柔软的阴茎根部`);
		} else if (eventSlave.weight > 10) {
			r.push(`衬托 ${his} 柔软的身体。`);
		} else {
			r.push(`flatters ${him}.`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		r.push(
			`${He} 没想到会在这里遇到你，${he} 心事重重，没有立刻注意到你。当 ${he} 注意到时，${he} 微笑着。`,
			Spoken(eventSlave, `"Good evening,`)
		);
		if (V.HGFormality === 1) {
			r.push(Spoken(eventSlave, `${Master},"`));
			r.push(`${he}低声得体地应声，继续工作。只有一抹在昏暗光线下几乎难以察觉的微红，暴露了${his}因未能立刻问候你而生的不安。`);
		} else if (eventSlave.trust > 95) {
			if (PC.customTitle) {
				if (SlaveStatsChecker.checkForLisp(eventSlave)) {
					r.push(`${PC.customTitleLisp},"`);
				} else {
					r.push(`${PC.customTitle},"`);
				}
			} else if (PC.title !== 0) {
				r.push(Spoken(eventSlave, `Sir,"`));
			} else {
				r.push(Spoken(eventSlave, `Ma'am,"`));
			}
			r.push(`${he}低声呢喃。即使在昏暗的光线下，你也能察觉到${him}因愉悦而微微脸红，因为${he}正品味着被允许那样称呼你的身份。${He}重新投入工作，${his}唇边仍挂着一抹浅笑。`);
		} else {
			r.push(`um,`);
			if (PC.customTitle) {
				if (SlaveStatsChecker.checkForLisp(eventSlave)) {
					r.push(`${PC.customTitleLisp},"`);
				} else {
					r.push(`${PC.customTitle},"`);
				}
			} else if (PC.title !== 0) {
				r.push(Spoken(eventSlave, `S-sir,"`));
			} else {
				r.push(`M-ma'am,"`);
			}
			r.push(`${he}迟疑地结巴道。${He}对你允许在私下里不必那么拘谨感到不自在，并因${his}的尴尬而羞得满脸通红。${He}躲进了${his}的平板电脑里。`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Commend ${his} service`, commend),
			new App.Events.Result(`与${him}分享一些茶点`, share),
		]);

		/** @returns {DocumentFragment} */
		function commend() {
			let frag = document.createDocumentFragment();
			r = [];
			r.push(`你清了清嗓子，称赞${him}，赞赏${his}的敬业、可靠与忠诚。${He}的脸更红了，因为${he}明白了。"谢谢，`);
			if (V.HGFormality === 1) {
				r.push(`${Master}!"`);
			} else {
				if (PC.customTitle) {
					if (SlaveStatsChecker.checkForLisp(eventSlave)) {
						r.push(`${PC.customTitleLisp}!"`);
					} else {
						r.push(`${PC.customTitle}!"`);
					}
				} else if (PC.title !== 0) {
					r.push(Spoken(eventSlave, `Sir!"`));
				} else {
					r.push(Spoken(eventSlave, `Ma'am!"`));
				}
			}
			r.push(
				`${he} 恳切地说着，并朝平板电脑指了指。`,
				Spoken(eventSlave, `“我注意到最近有几个奴隶合作得更好了，所以我正在做一些小调整，让他们有更多一起轮班的安排。”`)
			);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`你确信${he}会尽${his}所能，便这样告诉了${him}。${He}再次向你道谢，随后你们俩都回到各自的工作中。尽管你的首席女仆仍在勤勉地操作着${his}的平板电脑，${he}却似乎无法阻止${himself}<span class="hotpink">时不时偷瞄你一眼。</span> ${His} ${App.Desc.eyesColor(eventSlave)}在办公室的昏暗之中显得幽暗，却似乎泛着一种难以解释的光泽。`);
			if (V.assistant.personality !== 0) {
				const {
					heA, hisA, girlA, himselfA, loliA
				} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
				r.push(`${capFirstChar(V.assistant.name)}的${V.assistant.appearance}头像出现在你的桌面上，发出明亮的光芒，破坏了这一刻。“${eventSlave.slaveName}超爱${his} `);
				if (PC.customTitle) {
					r.push(`${PC.customTitle},"`);
				} else if (PC.title !== 0) {
					r.push(`Maaaster,"`);
				} else {
					r.push(`Miiistress,"`);
				}
				r.push(`${heA} taunts,`);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`${hisA}的头发摆成心形。`);
						break;
					case "shemale":
						r.push(`用${hisA}的双手在${hisA}的睾丸上比出心形。`);
						break;
					case "amazon":
						r.push(`笑得远比 ${hisA} 那肌肉发达的身形所能做到的更加甜美。`);
						break;
					case "businesswoman":
						r.push(`尽管${heA}的${himselfA}泛红。`);
						break;
					case "cherub":
					case "fairy":
					case "pregnant fairy":
						r.push(`四处轻快地转悠，兴奋地咯咯笑。`);
						break;
					case "goddess":
						r.push(`意味深长地按摩${hisA}怀孕的肚子。`);
						break;
					case "hypergoddess":
						r.push(`意味深长地按摩${hisA}扭动的孕肚。`);
						break;
					case "loli":
						r.push(`giggling playfully.`);
						break;
					case "preggololi":
						r.push(`嬉闹地咯咯笑着，但 ${hisA} 的双手已经摸到了 ${hisA} 的胯部。`);
						break;
					case "angel":
						r.push(`用${hisA}只手比出心形。`);
						break;
					case "incubus":
						r.push(`使用${hisA}的手围绕着${hisA}的勃起部位做出心形，同时${heA}向前挺进。`);
						break;
					case "succubus":
						if (PC.dick !== 0) {
							r.push(`用${hisA}的嘴唇做出一个“O”形，并做出夸张的头部上下摆动动作。`);
						} else {
							r.push(`用${hisA}的手指比出一个“V”，在其中扭动${hisA}的舌头。`);
						}
						break;
					case "imp":
						r.push(`扑腾乱转，疯狂地咯咯大笑。`);
						break;
					case "witch":
						r.push(`同时递出一瓶几乎空了的爱情药水。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`形成了一半的${himselfA}成为巨大的阴道，另一半成为巨大的阴茎，并将两者介绍给彼此。`);
						break;
					case "schoolgirl":
						r.push(`活脱脱一个恶毒的学校${girlA}。`);
						break;
					default:
						r.push(`把${hisA}的头像变成跳动的粉红色。`);
				}
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(
					`你的首席女仆的脸颊红得更深了。`,
					Spoken(eventSlave, `"哦，闭嘴，你这个小`)
				);
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(Spoken(eventSlave, `monster,"`));
						break;
					case "shemale":
						r.push(Spoken(eventSlave, `cockmonster,"`));
						break;
					case "amazon":
						r.push(Spoken(eventSlave, `dyke,"`));
						break;
					case "businesswoman":
						r.push(Spoken(eventSlave, `witch,"`));
						break;
					case "fairy":
					case "pregnant fairy":
						r.push(Spoken(eventSlave, `mosquito,"`));
						break;
					case "goddess":
					case "hypergoddess":
						r.push(Spoken(eventSlave, `cow,"`));
						break;
					case "loli":
						r.push(Spoken(eventSlave, `midget,"`));
						break;
					case "preggololi":
						r.push(Spoken(eventSlave, `slut ${loliA},"`));
						break;
					case "angel":
						r.push(Spoken(eventSlave, `turkey,"`));
						break;
					case "cherub":
						r.push(Spoken(eventSlave, `dove,"`));
						break;
					case "incubus":
						r.push(Spoken(eventSlave, `dick,"`));
						break;
					case "succubus":
						r.push(Spoken(eventSlave, `cunt,"`));
						break;
					case "imp":
						r.push(Spoken(eventSlave, `bat,"`));
						break;
					case "witch":
						r.push(Spoken(eventSlave, `blunderer,"`));
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(Spoken(eventSlave, `shapeshifter,"`));
						break;
					case "schoolgirl":
						r.push(Spoken(eventSlave, `slut,"`));
						break;
					default:
						r.push(Spoken(eventSlave, `toaster,"`));
				}
				r.push(`${he} 刻薄地说，但${he}也笑了。`);
			}
			eventSlave.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function share() {
			let frag = document.createDocumentFragment();
			r = [];
			r.push(`你把手伸进办公桌后部存放私人储备的地方，一言不发地递给${him}一份${generalRefreshment()}。`);
			r.push(`${He}难以置信地盯了你一会儿，然后结结巴巴地表达${his}谢意，并用双手接过了它。${He}不安地拿着它，看着你自己也拿了一个。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${He} 在你的奴隶中位居第一，但 ${he} 仍然十足是个奴隶。${He} 既没有收到，也不期待`);
			if (PC.refreshmentType === 0) {
				r.push(`烟草和其他可吸食之物之类的放纵品。致癌物有时是奴隶身体改造的必要副作用，而不是奢侈品可接受的缺点。`);
			} else if (PC.refreshmentType === 1) {
				r.push(`除奴隶喂养系统提供的饮品之外的其他饮品 ${him}。${He} 也许是你的首席女奴，但液体食物能让 ${his} 的性欲保持高涨、${his} 的身体保持健康，并让 ${his} 的屁眼洁净诱人，就像其他任何奴隶一样。`);
			} else if (PC.refreshmentType === 2) {
				r.push(`除奴隶喂养系统提供的食物之外的其他食物 ${him}。${He} 也许是你的首席女奴，但液体食物能让 ${his} 的性欲保持高涨、${his} 的身体保持健康，并让 ${his} 的屁眼洁净诱人，就像其他任何奴隶一样。`);
			} else {
				r.push(`除了药物分配器提供给${him}的药物之外的其他药物。成瘾性药物很少提供给奴隶，取而代之的是稍微健康一些、但同样容易上瘾的催情药。`);
			}
			r.push(`但就这一次，不会有坏处，你如此告诉${him}。${He}点点头，不想因开口而破坏这一刻。`);
			App.Events.addParagraph(frag, r);
			r = [];
			if (PC.refreshmentType === 0) {
				r.push(`在你为${him}点燃${his}${PC.refreshment}之后，${he}握着 `);
				if (canTaste(eventSlave)) {
					r.push(`first taste`);
				} else {
					r.push(`feeling`);
				}
				r.push(`把烟在${his}口中含了漫长而情欲的一刻，然后让它从${his}唇间缓缓流出。`);
			} else if (PC.refreshmentType === 1 || PC.refreshmentType === 2) {
				r.push(`${He} holds the `);
				if (canTaste(eventSlave)) {
					r.push(`first taste`);
				} else {
					r.push(`feeling`);
				}
				r.push(`在${his}嘴里停留了漫长而情色的一刻，然后虔诚地吞咽下去。`);
			} else {
				r.push(`${He}品味了片刻使用${PC.refreshment}的快感，然后转向你，${his}脸上带着近乎绝望的渴望。`);
			}
			r.push(`你回到工作中，${he}也照着你的样子做，尽管${he}相当心不在焉。当${he}完成${hers}时，${he}把${his}平板电脑放下片刻，向你走来，在${he}走近时，${his}尽其所能地以最诱人的方式展示${his}赤裸的身体。${He}给了你一个深吻，`);
			if (PC.refreshmentType === 0 || PC.refreshmentType === 1 || PC.refreshmentType === 2) {
				r.push(`尝起来有上等${PC.refreshment}的味道，还带有一丝${eventSlave.slaveName}，`);
			} else {
				r.push(`大量运用舌头，`);
			}
			r.push(`然后回去工作，${he}回味着余韵，<span class="mediumaquamarine">不自觉地微笑着</span> `);
			if (PC.refreshmentType === 3 || PC.refreshmentType === 4 || PC.refreshmentType === 5 || PC.refreshmentType === 6) {
				r.push(`rush.`);
			} else {
				if (canTaste(eventSlave)) {
					r.push(`flavor.`);
				} else {
					r.push(`sensation.`);
				}
			}
			eventSlave.trust += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
