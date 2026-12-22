App.Events.REStaffedMorning = class REStaffedMorning extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => fuckSlavesLength() >= 4,
		];
	}

	actorPrerequisites() {
		const req = [
			s => s.devotion > 50,
			s => s.fuckdoll === 0,
			s => ["please you", "在主套房中服务", "be your Concubine"].includes(s.assignment),
			s => s.rules.release.master === 1,
			canMove,
			hasAllLimbs,
		];

		return [
			req,
			req,
			req,
			req,
		];
	}

	/**
	 * @param {Node} node
	 */
	execute(node) {
		let bedSlaves = this.actors.map(getSlave);

		const {
			He, he, his, him, girl
		} = getPronouns(bedSlaves[0]);

		const {
			He2, his2, him2, girl2
		} = getPronouns(bedSlaves[1]).appendSuffix('2');

		const {
			He3, he3, his3, him3, girl3
		} = getPronouns(bedSlaves[2]).appendSuffix('3');

		const {
			He4, his4, him4, himself4
		} = getPronouns(bedSlaves[3]).appendSuffix('4');
		let playerPronouns = getPronouns(V.PC);

		App.Events.drawEventArt(node, bedSlaves.slice(0, 2), "no clothing");

		let t = new SpacedTextAccumulator();

		t.push(
			`某天早上，你很快就会在两个性玩具的“闹钟服务”中醒来。`,
			`你睁开眼睛低头看去：是`,
			App.UI.DOM.slaveDescriptionDialog(bedSlaves[0]),
			`and`,
			contextualIntro(bedSlaves[0], bedSlaves[1], true),
			`today.`
		);

		if (V.PC.dick !== 0) {
			t.push(`${bedSlaves[0].slaveName}正在${(bedSlaves[0].fetish === "cumslut") ? "rapturously" : "industriously"}吮吸你的鸡巴，它在${his}迅速变硬`);
			if (V.PC.vagina !== -1) {
				t.push(`嘴巴，偶尔让它松开，这样${he}就能用${his}舌头上下舔舐你的阴道。`);
			} else {
				t.push(`嘴。`);
			}
			t.push(`与此同时，${bedSlaves[1].slaveName}正在${(bedSlaves[1].fetish === "cumslut") ? "hungrily" : "gently"}吸吮你的蛋蛋。`);
			t.push(`这两个奴隶挤得很近，不只是为了同时接触到你的阴茎和睾丸。他们`);
			if (((canAchieveErection(bedSlaves[0]) && bedSlaves[0].chastityPenis === 0) || bedSlaves[0].clit > 3) && ((canAchieveErection(bedSlaves[1]) && bedSlaves[1].chastityPenis === 0) || bedSlaves[1].clit > 3)) {
				t.push(`互相手淫`);
			} else {
				t.push(`互相用手刺激`);
			}
			t.push(`as they work.`);
		} else {
			t.push(`一种绝妙的感官混合涌向你。每个奴隶都温柔地吸吮着你逐渐硬挺的乳头，每个奴隶的一只手都轻柔地在你的女性私处游走，点燃你下身的火焰。`);
			if (V.PC.preg > 0 && V.PC.pregData.normalBirth / 1.75) {
				t.push(`腹部，并刺激你子宫里的住户${V.PC.pregType > 1 ? "s" : ""}。`);
			} else {
				t.push(`腹部。`);
			}
			t.push(`他们紧贴在你的双臂下，温暖的身体分别贴在你两侧。你能感觉到`);
			if (bedSlaves[0].belly + bedSlaves[1].belly >= 10000 && bedSlaves[0].belly > 4000) {
				t.push(`their swollen middles`);
				if (bedSlaves[0].belly + bedSlaves[1].belly >= 1000000) {
					t.push(`在你身上彼此挤压`);
				} else if (bedSlaves[0].belly + bedSlaves[1].belly >= 100000) {
					t.push(`resting against you`);
				} else {
					t.push(`against your ribcage`);
				}
			} else if (bedSlaves[0].belly >= 10000) {
				t.push(`${bedSlaves[0].slaveName}的${bellyAdjective(bedSlaves[0])}腹部`);
				if (bedSlaves[0].belly >= 100000) {
					t.push(`沉甸甸地压在你身上`);
				} else {
					t.push(`against your ribcage`);
				}
			} else if (bedSlaves[1].belly >= 10000) {
				t.push(`${bedSlaves[1].slaveName}的${bellyAdjective(bedSlaves[1])}腹部`);
				if (bedSlaves[1].belly >= 100000) {
					t.push(`沉甸甸地压在你身上`);
				} else {
					t.push(`against your ribcage`);
				}
			} else if (bedSlaves[0].boobs > 300 && bedSlaves[1].boobs > 300) {
				t.push(`their`);
				if (bedSlaves[0].boobsImplant / bedSlaves[0].boobs >= .60 && bedSlaves[1].boobsImplant / bedSlaves[1].boobs >= .60) {
					t.push(`firm`);
				} else {
					t.push(`soft`);
				}
				t.push(`breasts`);
			} else {
				t.push(`steady breathing`);
			}
			if (canAchieveErection(bedSlaves[0]) && bedSlaves[0].chastityPenis === 0 && canAchieveErection(bedSlaves[1]) && bedSlaves[1].chastityPenis === 0) {
				t.push(`以及贴在你大腿上的两根勃起。`);
			} else {
				t.push(`以及他们双腿间的热度贴在你的大腿上。`);
			}
			t.push(`你感觉自己完全被殷勤的奴隶包围了。`);
		}

		t.push(
			`浴室门开着，淋浴正哗哗流着。`,
			`尽管蒸汽开始充满玻璃墙的淋浴间，你还是能看到里面有一对裸露的身体；那就是`,
			App.UI.DOM.slaveDescriptionDialog(bedSlaves[2]),
			`and`,
			contextualIntro(bedSlaves[2], bedSlaves[3], true),
			`, 已准备好在你沐浴时侍奉你。`
		);

		t.toParagraph();
		node.appendChild(t.container());

		App.Events.addResponses(node, [
			new App.Events.Result("Leave them satisfied", satisfied),
			new App.Events.Result("Leave them exhausted", exhausted)
		]);

		function satisfied() {
			const frag = document.createDocumentFragment();
			let sexTarget = "";
			t = new SpacedTextAccumulator();

			if (V.PC.dick !== 0) {
				t.push(`你开始轻柔地挺入${bedSlaves[0].slaveName}的嘴里。${girl === girl2 ? `这 ${girl}` : "Your bedmate"}发出你不会立刻起身的信号时，她对你发出呻吟和轻笑，并且`);
				if (((canAchieveErection(bedSlaves[0]) && bedSlaves[0].chastityPenis === 0) || bedSlaves[0].clit > 3) && ((canAchieveErection(bedSlaves[1]) && bedSlaves[1].chastityPenis === 0) || bedSlaves[1].clit > 3)) {
					t.push(`开始更用力地互相手淫，发出淫秽的声音，并蹭着彼此的手。`);
				} else {
					t.push(`开始真正探索彼此的身体，随着兴奋感的增强，他们粗鲁地扭动着，举止轻佻。`);
				}
				if (V.PC.vagina !== -1) {
					t.push(`尽管你用力推挤，他们总是至少留一只手抚摸你的阴道。`);
				}
				t.push(`当你高潮时，她们也会随之一个个达到高潮。她们迅速切换口部位置，吸吮你，让你恢复勃起，以便你享受淋浴。`);
				seX(bedSlaves[0], "oral", V.PC, "penetrative");
				seX(bedSlaves[1], "oral", V.PC, "penetrative");
			} else {
				t.push(`你俯下身，用充满占有欲的手掌狠狠地抚摸着每个奴隶的头皮、脖子和背部，让他们全身颤抖不止，仿佛每一根神经都被你的指尖挑动。接着，你从他们腋下勾住，用力将他们向上拉起，但你故意不让他们的嘴唇离开你的乳头，也不允许他们停止抚摸你的阴蒂，你甚至故意用身体压迫他们，让他们感受到你对他们的完全控制。每个奴隶最终都蜷缩成一团，大多面朝下，嘴巴死死地吸吮着你的 ${V.PC.boobs >= 300 ? "boobs" : "chest"}，而他们那空余的双手则被牢牢地夹在双腿之间，无法动弹。他们明白了你的意思，开始自己摸索着刺激自己，但当你俯下身，用手指狠狠地戳弄他们的臀部，用指甲抠进他们的肛门，用湿热的呼吸喷在他们的屁股上时，他们亲吻你乳头时发出的呻吟声变得愈发剧烈，仿佛每一声都在乞求你继续这样折磨他们。你们三人几乎是同时达到高潮，你的身体因极度的兴奋而颤抖不止，但你仍不愿停下，你兴奋地跳起来，冲向浴室，享受着浑身的汗水、体液和喘息交织在一起的快感，继续你的淋浴。`);
				seX(bedSlaves[0], "oral", V.PC, "vaginal");
				seX(bedSlaves[1], "oral", V.PC, "vaginal");
			}

			t.toParagraph();

			App.Events.refreshEventArt(bedSlaves, "no clothing");

			t.push(`此时，淋浴间已是一片浓得化不开的蒸汽迷雾。不过，里面那些湿漉漉、满是肥皂泡的身体很容易找到。${bedSlaves[2].slaveName}恰好离得最近，于是你吻上${his3}笑着的嘴`);
			if (V.PC.dick !== 0) {
				if ((canDoVaginal(bedSlaves[2]) && bedSlaves[2].vagina > 0) || (canDoAnal(bedSlaves[2]) && bedSlaves[2].anus > 0)) {
					t.push(`坚硬并 fucking ${him3}`);
					if (bedSlaves[2].belly < 30000) {
						t.push(`${his3} 背靠着淋浴间`);
						if (bedSlaves[2].boobs > 10000) {
							t.push(`墙边，${his3}巨大的肥皂泡乳房在你周围摇曳。`);
						} else if (bedSlaves[2].boobs > 2000) {
							t.push(`墙边，${his3} 的巨大肥皂乳房愉快地滑动着。`);
						} else if (bedSlaves[2].weight > 95) {
							t.push(`墙边，${his3} 柔软丰腴的肚子愉悦地贴着你的身体滑动。`);
						} else if (canAchieveErection(bedSlaves[2]) && bedSlaves[2].chastityPenis === 0) {
							t.push(`墙边，${his3}涂满泡沫的勃起在你之间淫荡地摩擦。`);
						} else {
							t.push(`wall.`);
						}
					} else {
						t.push(`以 ${his3} 宽阔的侧腹贴着淋浴间`);
						if (bedSlaves[2].boobs > 2000) {
							t.push(`墙边，${his3} 的巨大肥皂乳房愉快地晃动着。`);
						} else if (bedSlaves[2].weight > 95) {
							t.push(`墙边，${his3} 柔软丰腴的肚子在 ${him3} 身下愉悦地晃动着。`);
						} else {
							t.push(`wall.`);
						}
					}
					if (canDoVaginal(bedSlaves[2]) && bedSlaves[2].vagina > 0) {
						t.push(VCheck.Vaginal(bedSlaves[2], 1));
					} else {
						t.push(VCheck.Anal(bedSlaves[2], 1));
					}
				} else if (bedSlaves[2].weight > 95 && bedSlaves[2].belly < 1500) {
					t.push(`坚硬，用 ${his3}柔软的腹部夹住你的阴茎，并在淋浴墙前与 ${his3}肥皂味、摇晃的身体进行性交。`);
					seX(bedSlaves[2], "mammary", V.PC, "penetrative");
				} else {
					t.push(`坚硬且没有找到可以插入你勃起的地方，于是引导 ${his3}的手向下到你渴望的阴茎上。`);
					seX(bedSlaves[2], "oral", V.PC, "penetrative");
				}
				t.push(`${He3} 尽 ${his3} 所能给你的正面涂肥皂，同时 ${he3}`);
				if ((canDoVaginal(bedSlaves[2]) && bedSlaves[2].vagina > 0) || (canDoAnal(bedSlaves[2]) && bedSlaves[2].anus > 0)) {
					t.push(`takes`);
				} else {
					t.push(`rubs`);
				}
				t.push(`阴茎，而${bedSlaves[3].slaveName}清洗着你的背${V.PC.vagina !== -1 ? ", 把手伸到你的臀下挑逗你的阴部" : ""}。过了一会儿，你让${him3}下来，抓住${bedSlaves[3].slaveName}，滑动你的阴茎`);
				if (bedSlaves[3].vagina > 0 && canDoVaginal(bedSlaves[3])) {
					t.push(`进入${his4}自愿的阴道，`);
				} else if (bedSlaves[3].anus > 0 && canDoAnal(bedSlaves[3])) {
					t.push(`${bedSlaves[3].butt > 4 ? `between ${his4} huge buttocks and` : ""} 顶进${his4}顺从的屁股，`);
				} else if (bedSlaves[3].butt > 4) {
					t.push(`在${his4}巨大的臀部之间，`);
				} else {
					t.push(`between ${his4} thighs,`);
				}
				if (canDoVaginal(bedSlaves[3]) && bedSlaves[3].vagina > 0) {
					t.push(VCheck.Vaginal(bedSlaves[3], 1));
				} else {
					t.push(VCheck.Anal(bedSlaves[3], 1));
				}
				t.push(`从后面进入${him4}，而${bedSlaves[2].slaveName}尽${his3}最大努力让${his3}恢复神志，并接手清洗工作。他们一起用毛巾给你擦干，然后你走出浴室。`);
			} else {
				if ((bedSlaves[2].toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(bedSlaves[2]) && (V.PC.vagina > 0 || V.PC.anus > 0) && bedSlaves[2].belly + V.PC.belly < 30000) {
					sexTarget = "penetrative";
					if (V.PC.vagina > 0 && getPCPreferredHole() === "vagina") {
						t.push(`坚硬，将${his2}的阴茎滑入你的阴道，并骑在${him3}上`);
						seX(bedSlaves[2], "penetrative", V.PC, "vaginal");
						tryKnockMeUp(V.PC, 5, 0, bedSlaves[2]);
					} else {
						t.push(`硬起来，把 ${his2} 的鸡巴滑进你的屁股，然后骑上 ${him3}`);
						seX(bedSlaves[2], "penetrative", V.PC, "anal");
						tryKnockMeUp(V.PC, 5, 1, bedSlaves[2]);
					}
					t.push(`${his3} 背靠着淋浴间`);
					if (bedSlaves[2].boobs > 10000) {
						t.push(`墙边，${his3}巨大的肥皂泡乳房在你周围摇曳。`);
					} else if (bedSlaves[2].boobs > 2000) {
						t.push(`墙边，${his3} 的巨大肥皂乳房愉快地滑动着。`);
					} else if (bedSlaves[2].weight > 95) {
						t.push(`墙边，${his3} 柔软丰腴的肚子愉悦地贴着你的身体滑动。`);
					} else {
						t.push(`wall.`);
					}
				} else if (canDoVaginal(bedSlaves[2])) {
					t.push(`强硬且艰难${him3}`);
					if (bedSlaves[2].belly < 30000) {
						t.push(`${his3} 背靠着淋浴间`);
						if (bedSlaves[2].boobs > 10000) {
							t.push(`墙边，${his3}巨大的肥皂泡乳房在你周围摇曳。`);
						} else if (bedSlaves[2].boobs > 2000) {
							t.push(`墙边，${his3} 的巨大肥皂乳房愉快地滑动着。`);
						} else if (bedSlaves[2].weight > 95) {
							t.push(`墙边，${his3} 柔软丰腴的肚子愉悦地贴着你的身体滑动。`);
						} else if (canAchieveErection(bedSlaves[2]) && bedSlaves[2].chastityPenis === 0) {
							t.push(`墙边，${his3}涂满泡沫的勃起在你之间淫荡地摩擦。`);
						} else {
							t.push(`wall.`);
						}
					} else {
						t.push(`以 ${his3} 宽阔的侧腹贴着淋浴间`);
						if (bedSlaves[2].boobs > 2000) {
							t.push(`墙边，${his3} 的巨大肥皂乳房愉快地晃动着。`);
						} else if (bedSlaves[2].weight > 95) {
							t.push(`墙边，${his3} 柔软丰腴的肚子在 ${him3} 身下愉悦地晃动着。`);
						} else {
							t.push(`wall.`);
						}
					}
					seX(bedSlaves[2], "vaginal", V.PC, "vaginal");
				} else {
					t.push(`坚硬并引导${his3}的手向下到你渴望的阴道。`);
					seX(bedSlaves[2], "oral", V.PC, "vaginal");
				}
				t.push(`${He3}尽${his3}最大努力往你的正面抹肥皂，同时`);
				if (sexTarget === "penetrative") {
					t.push(`fucking you`);
				} else if (canDoVaginal(bedSlaves[2])) {
					t.push(`你摩擦 ${his3} 的大腿${bedSlaves[2].vagina > 0 ? " and pussy" : ""}，`);
				} else {
					t.push(`teasing your pussy`);
				}
				t.push(`然后${bedSlaves[3].slaveName}给你擦背。过了一会儿，`);
				if (sexTarget === "penetrative") {
					t.push(`${he3} 射在你体内，然后抽了出来，以便你可以`);
				} else if (canDoVaginal(bedSlaves[2])) {
					t.push(`you let ${him3} down and`);
				} else {
					t.push(`you let ${him3} stop and`);
				}
				t.push(`抓住${bedSlaves[3].slaveName}，把${his4}的脸按在墙上并`);
				if (canDoVaginal(bedSlaves[3]) || canDoAnal(bedSlaves[3])) {
					t.push(`将手指滑入${him4}内，同时你`);
				}
				t.push(`跨坐在${his4}的一条腿上。${bedSlaves[2].slaveName}尽${his3}最大努力让${his3}恢复神志，并接手清洗工作。他们一起用毛巾给你擦干，然后你走出浴室。`);
			}

			t.toParagraph();

			t.push(`你的衣服已经摆好，准备让${bedSlaves[0].slaveName}和${bedSlaves[1].slaveName}为你穿衣，但是`);
			if (V.PC.dick !== 0) {
				t.push(`在整齐叠放的衣服旁，两名奴隶俯身趴在床上，臀部张开。你选择了${bedSlaves[1].slaveName}`);
				if (bedSlaves[1].vagina > 0 && canDoVaginal(bedSlaves[1])) {
					t.push(`然后将你的阴茎滑入 ${his2} ${bedSlaves[1].vagina > 2 ? "loose pussy" : (bedSlaves[1].vagina > 1 ? "inviting pussy" : "tight pussy")}，操弄着 ${him2}`);
					t.push(VCheck.Vaginal(bedSlaves[1], 1));
				} else if (bedSlaves[1].anus > 0 && canDoAnal(bedSlaves[1])) {
					t.push(`然后将你的阴茎滑入 ${his2} ${bedSlaves[1].anus > 2 ? "welcoming asspussy" : (bedSlaves[1].anus > 1 ? "soft butthole" : "tight anus")} 的后庭，鸡奸 ${him2}`);
					t.push(VCheck.Anal(bedSlaves[1], 1));
				} else {
					t.push(`把${him2}转过来，然后将你的阴茎滑入${his2}热情迎合的嘴里`);
					seX(bedSlaves[1], "oral", V.PC, "penetrative");
				}
				t.push(`而${bedSlaves[0].slaveName}给你扣衬衫扣子。扣好后，你把${him}推到${bedSlaves[1].slaveName}旁边并交换伴侣，让${bedSlaves[1].slaveName}起身，同时尽${his2}最大努力帮你穿上裤子。${He2}把裤子穿好并扣好所有扣子，当然，除了裤门襟。`);
				SimpleSexAct.Player(bedSlaves[0]);
			} else {
				t.push(`在一摞整齐的衣服旁，两个奴隶跪在地板上，装出一副无辜的样子看着你。你选中${bedSlaves[1].slaveName}，跨坐在${his2}脸上，让${him2}`);
				if (bedSlaves[1].lips > 40) {
					t.push(`用 ${his2} 柔软的大嘴唇来`);
				}
				t.push(`一边${bedSlaves[0].slaveName}，一边舔你`);
				if (V.PC.career === "servant") {
					t.push(`帮你穿好裙子。${he}整理好你的围裙后，`);
				} else if (V.PC.career === "escort") {
					if (V.PC.boobs >= 1400) {
						t.push(`试图抓住你巨大的胸部，但它们不断从你那几乎不存在的上衣中弹出，这是一场失败的战斗。一旦它们停止弹出，`);
					} else if (V.PC.boobs >= 1200) {
						t.push(`花了一段令人振奋的长时间，把你丰满的胸部塞进那件太小的上衣里。一旦它们安于原处，`);
					} else if (V.PC.boobs >= 1000) {
						t.push(`努力将胸部塞进过小的上衣里。一旦它们安分地留在原处，`);
					} else if (V.PC.boobs >= 300) {
						t.push(`将你的乳房塞进暴露的上衣里。一旦它们被完美地安置好，`);
					} else {
						t.push(`把你那件暴露的上衣系在平坦的胸前。一旦它完美贴合，`);
					}
				} else {
					t.push(`帮你穿上上衣。扣好扣子后，`);
				}
				t.push(`你双手捧起${his}的脸，深深亲吻${him}，让${him}感受到亲吻${his} ${getWrittenTitle(bedSlaves[0])}的触感，同时${playerPronouns.he}高潮了。你继续与${him}热吻，同时${bedSlaves[1].slaveName}`);
				if (V.PC.career === "servant") {
					t.push(`从你的裙子下面滑出。`);
				} else if (V.PC.career === "escort") {
					t.push(`试图在你的超短裙露出你的阴道或肛门之间找到完美的平衡。`);
				} else {
					t.push(`为你的下半身穿上衣服。`);
				}
				seX(bedSlaves[1], "oral", V.PC, "vaginal");
			}

			t.push(`当你终于离开套房时，${bedSlaves[0].slaveName}和${bedSlaves[1].slaveName}进去淋浴轮到她们了，而${bedSlaves[2].slaveName}和${bedSlaves[3].slaveName}已经互相擦干身体，这样她们就能`);
			if (App.Utils.sexAllowed(bedSlaves[2], bedSlaves[3])) {
				t.push(`have sex`);
				SimpleSexAct.Slaves(bedSlaves[2], bedSlaves[3]);
			} else {
				t.push(`在余韵中依偎着一起小睡`);
			}
			t.push(`在床上而没有弄湿床单。他们停顿了一下，向你挥手告别。<span class="trust inc">你的玩具对他们的早晨例行公事非常满意。</span>`);
			if (App.Utils.sexAllowed(bedSlaves[0], bedSlaves[1])) {
				SimpleSexAct.Slaves(bedSlaves[0], bedSlaves[1]);
			}

			t.toParagraph();

			frag.appendChild(t.container());

			bedSlaves.forEach(s => (s.trust += 4));

			return frag;
		}

		function exhausted() {
			const frag = document.createDocumentFragment();
			let noShowerSex = 0;
			t = new SpacedTextAccumulator();

			if (V.PC.dick !== 0) {
				t.push(`${bedSlaves[0].slaveName}感觉到一只手从${his}脑后探过来，放松了${his}的喉咙，知道接下来会发生什么。你狠狠地操这婊子的嘴，而猛烈的撞击把你的睾丸从${bedSlaves[1].slaveName}的嘴里带了出来，`);
				t.push(`你把${him2}猛地拉向自己，以便你能`); // strength check
				if (bedSlaves[1].boobs > 300) {
					t.push(`殴打 ${his2} 胸部。顺从的奴隶挺出 ${his2} 胸膛，展示 ${his2} 乳房`);
				} else {
					t.push(`折磨${his2}平坦的乳房。顺从的奴隶挺出${his2}的胸部，展示出${his2}的乳头`);
				}
				t.push(`拿来当玩具，然后在你捏、挤、扭的时候倒吸一口气。你射出精液${canPenetrateThroat(V.PC) ? `down ${bedSlaves[0].slaveName}'s throat` : `into ${bedSlaves[0].slaveName}'s mouth`}`);
				seX(bedSlaves[0], "oral", V.PC, "penetrative");
			} else {
				t.push(`你把${bedSlaves[0].slaveName}往你的阴道下方顶去并抓住`);
				if (bedSlaves[0].hLength > 10) {
					t.push(`${his} hair.`);
				} else if (bedSlaves[0].bald === 1) {
					t.push(`${his} bald head.`);
				} else {
					t.push(`${his}的后脑勺。`);
				}
				t.push(`${He}深吸一口气，知道接下来会发生什么。你用力将阴蒂抵在贱货的嘴上，由于那里已经没有空间放${bedSlaves[1].slaveName}的手了，`);
				t.push(`你把${him2}猛地拉向自己，以便你能`); // strength check
				if (bedSlaves[1].boobs > 300) {
					t.push(`殴打 ${his2} 胸部。顺从的奴隶挺出 ${his2} 胸膛，展示 ${his2} 乳房`);
				} else {
					t.push(`折磨${his2}平坦的乳房。顺从的奴隶挺出${his2}的胸部，展示出${his2}的乳头`);
				}
				t.push(`用于玩具，然后你捏、挤压和扭转时她发出一声惊呼。你高潮喷射在 ${bedSlaves[0].slaveName} 的脸上`);
				seX(bedSlaves[0], "oral", V.PC, "vaginal");
			}
			t.push(`并弹跳着冲进浴室，粗暴地fuck那些婊子，一把推开${bedSlaves[0].slaveName}，让${bedSlaves[1].slaveName}重重地摔在地上，裤子都飞了出去。在你离开时，你冷笑着告诉他们，他们只有十分钟的时间，必须把你的衣服整齐地铺好，同时让自己的身体准备好迎接更多的折磨。他们疯狂地点着头，满脸恐惧和兴奋，慌乱地爬起来，手脚并用地奔向任务。`);

			t.toParagraph();

			App.Events.refreshEventArt(bedSlaves, "no clothing");

			t.push(`此时，淋浴间已被浓得化不开的蒸汽笼罩。不过，里面那些湿漉漉、满是泡沫的身体很容易找到。${bedSlaves[2].slaveName}恰好离得最近，所以你`);
			t.push(`抓住 ${him3}，把 ${him3} 推到……的角落`); // strength
			if (bedSlaves[2].belly >= 10000) {
				t.push(`淋浴时，${his3} ${bellyAdjective(bedSlaves[2])} 沾满肥皂的腹部不适地抵在玻璃上。`);
			} else if (bedSlaves[2].boobs > 2000) {
				t.push(`洗澡时，${his3}巨大的、肥皂泡覆盖的乳房痛苦地撞击着玻璃。`);
			} else if (bedSlaves[2].weight > 95) {
				t.push(`${his3} 肥厚、沾满肥皂的肚子痛苦地拍打在玻璃上。`);
			} else {
				t.push(`shower.`);
			}
			if (V.PC.dick !== 0) {
				t.push(`${He3} 尽 ${his3} 最大努力调整 ${his3} 臀部以配合你，当你把阴茎推进去时`);
				if (bedSlaves[2].vagina > 0 && canDoVaginal(bedSlaves[2])) {
					t.push(`进入 ${his3} 的阴道，给 ${him3} 一个猛烈的性交。`);
					t.push(VCheck.Vaginal(bedSlaves[2], 1));
				} else if (bedSlaves[2].anus > 0 && canDoAnal(bedSlaves[2])) {
					t.push(`撬开${his3}的屁股，狠狠地操弄${him3}。`);
					t.push(VCheck.Anal(bedSlaves[2], 1));
				} else {
					t.push(`在${his4}大腿之间，然后大干一场。`);
					seX(bedSlaves[2], "anal", V.PC, "penetrative", );
				}
				t.push(`${bedSlaves[3].slaveName}尽${his4}所能清洗你的`);
				if (V.PC.vagina > -1) {
					t.push(`返回并用手给你的小阴唇一些手动关注，`);
				} else {
					t.push(`back,`);
				}
				t.push(`但发现${himself4}很快就取代了${bedSlaves[2].slaveName}的位置，被撞到角落里，你的鸡巴正活塞般抽送`);
				if (bedSlaves[3].vagina > 0 && canDoVaginal(bedSlaves[3])) {
					t.push(`在${his4}的孔洞中进进出出。`);
					t.push(VCheck.Vaginal(bedSlaves[3], 1));
				} else if (bedSlaves[3].anus > 0 && canDoAnal(bedSlaves[3])) {
					t.push(`在${his4}的孔洞中进进出出。`);
					t.push(VCheck.Anal(bedSlaves[3], 1));
				} else {
					t.push(`between ${his4} 双腿。`);
					seX(bedSlaves[3], "anal", V.PC, "penetrative");
				}
			} else {
				t.push(`${He3}尽${his3}最大努力为你调整${his3}臀部的角度，而你`);
				if (canDoVaginal(bedSlaves[2])) {
					t.push(`fingerfuck ${him3},`);
					seX(bedSlaves[2], "vaginal", V.PC, "penetrative");
				} else if (canDoAnal(bedSlaves[2])) {
					t.push(`fingerfuck ${him3},`);
					seX(bedSlaves[2], "anal", V.PC, "penetrative");
				} else {
					t.push(`molest ${him3},`);
					noShowerSex++;
				}
				t.push(`迫使顺从的 ${girl3} 完全屈服。${bedSlaves[3].slaveName} 做 ${his4} 最擅长的事为你洗背，但很快发现 ${himself4} 取代了 ${bedSlaves[2].slaveName} 的位置，被你的手指按在角落里`);
				if (bedSlaves[3].vagina > 0 && canDoVaginal(bedSlaves[3])) {
					t.push(`在${his4}的孔洞中进进出出地抽插。`);
					seX(bedSlaves[3], "vaginal", V.PC, "penetrative");
				} else if (bedSlaves[3].anus > 0 && canDoAnal(bedSlaves[3])) {
					t.push(`在${his4}的孔洞中进进出出地抽插。`);
					seX(bedSlaves[3], "anal", V.PC, "penetrative");
				} else {
					t.push(`在${his4}身体的每一处${V.showInches === 2 ? "inch" : "centimeter"}上蔓延。`);
					noShowerSex++;
				}
			}
			t.push(`你很赶时间，但要是你连在五分钟内${noShowerSex > 1 ? "push" : "fuck"}一个奴隶使其彻底臣服都做不到，那可就太可悲了。你松开${bedSlaves[3].slaveName}，让其跌落到淋浴间地板上，并让${bedSlaves[2].slaveName}用毛巾给你擦干。`);
			if (V.PC.dick === 0 && ((bedSlaves[3].anus > 0 && canDoAnal(bedSlaves[3])) || (bedSlaves[3].vagina > 0 && canDoVaginal(bedSlaves[3])))) {
				t.push(`${bedSlaves[3].slaveName}`);
				if (canStand(bedSlaves[3])) {
					t.push(`长到 ${his4} 英尺`);
				} else {
					t.push(`hoists ${himself4} upright`);
				}
				t.push(`并热心地举起一根穿戴式假阳具，带着询问的神情；你摇摇头，指向另一根更大的。${He4} 帮你穿戴好，然后你把它猛插进 ${his4}`);
				if (bedSlaves[3].vagina > 0 && canDoVaginal(bedSlaves[3])) {
					t.push(`loosened pussy`);
					seX(bedSlaves[3], "vaginal", V.PC, "penetrative");
				} else {
					t.push(`loosened ass`);
					seX(bedSlaves[3], "anal", V.PC, "penetrative");
				}
				t.push(`试探性地，当巨大的阳具逼得${him4}痛苦地倒吸一口气时，满意地点了点头。`);
			}

			t.toParagraph();

			t.push(`回到卧室后，你的衣服已经摆放好，等着${bedSlaves[0].slaveName}和${bedSlaves[1].slaveName}为你穿衣。`);

			let dick = V.PC.dick !== 0 ? "dick" : "strap-on";

			t.push(`在叠放整齐的衣服旁边，两个奴隶俯身在床上，臀部分开。她们一动不动，等待着你的享乐。你选择了${bedSlaves[1].slaveName}并`);
			if (bedSlaves[1].vagina > 0 && canDoVaginal(bedSlaves[1])) {
				t.push(`将你的 ${dick} 顶入 ${his2} ${bedSlaves[1].vagina > 2 ? "loose pussy" : (bedSlaves[1].vagina > 1 ? "inviting pussy" : "tight pussy")}，毫不留情地强暴 ${him2}`);
				t.push(VCheck.Vaginal(bedSlaves[1], 1));
			} else if (bedSlaves[1].anus > 0 && canDoAnal(bedSlaves[1])) {
				t.push(`把你的${dick}狠狠顶进${his2}的${bedSlaves[1].anus > 2 ? "welcoming asspussy" : (bedSlaves[1].anus > 1 ? "soft butthole" : "tight anus")}，毫不留情地肛交${him2}`);
				t.push(VCheck.Anal(bedSlaves[1], 1));
			} else {
				t.push(`把 ${him2} 转过来，然后将你的 ${dick} ${canPenetrateThroat(V.PC) ? `down ${his2} throat` : `into ${his2} mouth`}, facefucking ${him2} without mercy`);
				seX(bedSlaves[1], "oral", V.PC, "penetrative");
			}
			t.push(`while ${bedSlaves[0].slaveName}`);
			if (V.PC.dick !== 0) {
				t.push(`buttons your shirt.`);
			} else if (V.PC.career === "servant") {
				t.push(`帮你穿上连衣裙。`);
			} else if (V.PC.career === "escort") {
				if (V.PC.boobs >= 1400) {
					t.push(`面对一场艰难的战斗，试图让巨大的乳房留在那几乎不存在的上衣里。`);
				} else if (V.PC.boobs >= 1200) {
					t.push(`将你的大胸部拽进你太小的上衣里。`);
				} else if (V.PC.boobs >= 1000) {
					t.push(`努力将你的乳房塞进你太小的上衣里`);
				} else if (V.PC.boobs >= 300) {
					t.push(`将你的胸部塞进你那暴露的上衣中。`);
				} else {
					t.push(`把你的短小上衣系在平坦的胸口上。`);
				}
			} else {
				t.push(`帮你穿上上衣。`);
			}
			t.push(`完事后，你把${him}推倒在${bedSlaves[1].slaveName}旁边，交换伴侣，让${bedSlaves[1].slaveName}起身，尽${his2}所能去`);
			if (V.PC.dick !== 0) {
				t.push(`与此同时帮你穿裤子。${He2}把裤子给你穿上并系好所有扣子，当然除了裤门襟。`);
			} else if (V.PC.career === "servant") {
				t.push(`系上围裙，把它放到一边。`);
			} else if (V.PC.career === "escort") {
				t.push(`给你的下半身穿上衣服。${He2}很快就帮你穿上了那条暴露的下装，当然不包括丁字裤。`);
			} else {
				t.push(`给你的下半身穿上衣服。`);
			}
			t.push(`当${bedSlaves[0].slaveName}被操得无力反抗时，你把${him}像${he}这个人体性玩具一样丢到一边，猛干${bedSlaves[1].slaveName}，然后又把已经擦干的${bedSlaves[3].slaveName}和${bedSlaves[2].slaveName}干得失去知觉，小心地频繁抽得足够远，让奴隶们不得不再次承受初次插入的痛苦。`);
			SimpleSexAct.Player(bedSlaves[0]);
			SimpleSexAct.Player(bedSlaves[1]);
			SimpleSexAct.Player(bedSlaves[2]);
			SimpleSexAct.Player(bedSlaves[3]);
			t.push(`当你最终离开套房时，四个奴隶像被丢弃的纸巾一样躺在床上，脸朝下，四肢张开，小心地避免压在任何敏感部位上。<span class="devotion inc">你的玩物被提醒了你是谁。</span>`);

			t.toParagraph();

			frag.appendChild(t.container());

			bedSlaves.forEach(s => (s.devotion += 4));

			return frag;
		}
	}
};
