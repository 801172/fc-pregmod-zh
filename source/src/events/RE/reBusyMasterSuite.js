App.Events.REBusyMasterSuite = class REBusyMasterSuite extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.ConcubineID !== 0
		];
	}

	actorPrerequisites() {
		const req = [
			s => s.fuckdoll === 0,
			s => s.assignment === Job.MASTERSUITE,
			s => (
				(canDoAnal(s) && s.anus > 0) ||
				(canDoVaginal(s) && s.vagina > 0)
			),
		];

		return [ // Need at least three actors. Grab more later.
			req,
			req,
			req,
		];
	}

	execute(node) {
		/** @type {Array<{slave: FC.SlaveState, mode: FC.SlaveActs|"none"}>} */
		const msSlaves = getSlaves().filter((s) => s.fuckdoll === 0 && s.assignment === Job.MASTERSUITE)
			.map((s) => {
				/** @type {Array<FC.SlaveActs|"none">} */
				let options = [];
				if (canDoAnal(s) && s.anus > 0) {
					options.push("anal");
				}
				if (canDoVaginal(s) && s.vagina > 0) {
					options.push("vaginal");
				}
				if (options.length === 0) {
					options.push("none");
				}
				return {slave: s, mode: options.pluck()};
			});
		const [participants, nonparticipants] = _.partition(msSlaves, s => s.mode !== "none");
		const bottomSlave = participants.first().slave;
		let r = [];

		App.Events.drawEventArt(node, [S.Concubine, ...msSlaves.map(s => s.slave)], "no clothing");

		const {
			He,
			he, his, him, himself
		} = getPronouns(S.Concubine);

		const {
			his2, him2, he2
		} = getPronouns(bottomSlave).appendSuffix("2");

		r.push(`你计划与一位显要市民进行一次长时间的会面，从早上开始营业一直到会面结束。那很可能要到深夜，因为他大概会深入讨论技术性的商业提案，而且`);
		r.push(contextualIntro(V.PC, S.Concubine, true));
		r.push(`知道这一点。因此，当一场小小的商业紧急事件把你的预定交谈对象叫走，取消了会面，并让你比计划提前几个小时回家时，${He}感到很惊讶。${He}`);
		if (canTalk(S.Concubine)) {
			r.push(`giggles helplessly`);
		} else {
			r.push(`signs humorously`);
		}
		r.push(`当你走进套房时，不禁惊讶。显然，${he}决定在你回来之前消磨时间，和你套房里的所有奴隶来了一场真正盛大的群交。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`你进来时，${He}不得不转过身来迎接你，因为${he}背对着入口，而原因相当明显。在对面墙边，${contextualIntro(S.Concubine, bottomSlave)}躺在地板上，${his2}脸朝下，${his2}屁股翘起。`);

		App.Events.addParagraph(node, r);

		/** helper function for train...identify the hole being penetrated by the next slave
		 * @param {FC.SlaveState} slave
		 * @param {FC.SlaveActs} mode
		 */
		function hole(slave, mode) {
			if (mode === "vaginal") {
				if (slave.vagina > 2) {
					return "loose pussy";
				} else if (slave.vagina > 1) {
					return "pussy";
				} else {
					return "tight pussy";
				}
			} else if (mode === "anal") {
				if (slave.anus > 2) {
					return "asspussy";
				} else if (slave.anus > 1) {
					return "asshole";
				} else {
					return "tight butt";
				}
			}
		}

		/** helper function for train...identify the tool being used by the next slave to penetrate this slave
		 * @param {FC.SlaveState} slave
		 * @param {FC.SlaveActs} mode
		 * @param {FC.SlaveState} nextSlave
		 */
		function penetrator(slave, mode, nextSlave) {
			let t = ``;
			if (canPenetrate(nextSlave)) {
				t += contextualIntro(slave, nextSlave) + "'s ";
				if (nextSlave.dick > 3) {
					t += "painfully big";
				} else {
					t += "hard";
				}
				t += " dick";
			} else {
				t += "a ";
				const size = (mode === "vaginal" ? slave.vagina : slave.anus);
				if (size > 2) {
					t += "huge";
				} else if (size > 1) {
					t += "big";
				} else {
					t += "moderate";
				}
				t += " strap-on worn by " + contextualIntro(slave, nextSlave);
			}
			return t;
		}

		App.Events.addParagraph(node, [
			/* build the train from all participating slaves */
			participants.reduce((acc, cur, i, arr) => {
				let r = ``;
				const {mode, slave} = cur;
				if (mode === "none") {
					throw new Error("未参与的奴隶正在参与"); // impossible, but needed for typechecking
				}
				const nextSlave = (i + 1 >= arr.length) ? S.Concubine : arr[i + 1].slave;

				if (i !== arr.length - 1) {
					r += `${slave.slaveName}'s ${hole(slave, mode)} is filled by ${penetrator(slave, mode, nextSlave)}, `;
					if (nextSlave.belly >= 150000) {
						r += `其腹部胀大得如此夸张淫秽，以至于${slave.slaveName}正艰难地支撑着它。`;
					} else if (nextSlave.belly >= 10000 || nextSlave.weight >= 160) {
						r += `其腰部正搭在${slave.slaveName}的${slave.skin}后背上。`;
					} else if (nextSlave.boobs > 10000) {
						r += `她的乳房大得不合理，以至于它们正压在 ${slave.slaveName} 的 ${slave.skin} 背上。`;
					} else if (slave.butt > 4) {
						r += `被${slave.slaveName}巨大的屁股垫得很舒服。`;
					} else if (nextSlave.nipples === "huge") {
						r += `谁正弯下腰，将 ${getPronouns(nextSlave).his} 巨大的坚硬乳头摩擦在 ${slave.slaveName} 的 ${slave.skin} 背上。`;
					} else if (nextSlave.lips > 40) {
						r += `正俯身沿着${slave.slaveName}的${slave.skin}脖颈轻咬。`;
					} else if (hasAnyArms(nextSlave)) {
						r += `正伸手去摸${slave.slaveName}的${slave.skin}胸部。`;
					} else {
						r += `正倚靠在${slave.slaveName}的${slave.skin}臀部上。`;
					}
				} else {
					/* top slave */
					r += `最后，${slave.slaveName}的${hole(slave, mode)}被${penetrator(slave, mode, nextSlave)}填满，${penetrator(slave, mode, nextSlave)}暂停了${his}的抽送，不容置疑地命令奴隶们待在原地，然后才转过身来愉快地迎接你。`;
				}
				seX(nextSlave, "penetrative", slave, mode, 1);
				return acc + ` ` + r;
			}, ``)
		]);
		/* and now describe what the non-participating slaves are doing */
		if (nonparticipants.length > 0) {
			App.Events.addParagraph(node, [
				`${toSentence(nonparticipants.map((s) => s.slave.slaveName))}无法加入这场性爱列车，所以${S.Concubine.slaveName}让${toSentence(nonparticipants.map((s) => s.slave.slaveName))}忙着躺在那些参与其中的奴隶身下，尽力提供能做的口交刺激。`
			]);
			for (const s of nonparticipants) {
				actX(s.slave, "oral");
			}
		}

		const top = participants.last();

		/** @type {FC.SlaveActs|"none"} */
		let concubineMode = "none";
		let concubineHole;
		if (canDoAnal(S.Concubine) && S.Concubine.anus > 0) {
			concubineMode = "anal";
			if (S.Concubine.anus > 2) {
				concubineHole = "loose anus";
			} else if (S.Concubine.anus > 1) {
				concubineHole = "asshole";
			} else {
				concubineHole = "tight little asshole";
			}
		} else if (canDoVaginal(S.Concubine) && S.Concubine.vagina > 0) {
			concubineMode = "vaginal";
			if (S.Concubine.vagina > 2) {
				concubineHole = "loose pussy";
			} else if (S.Concubine.vagina > 1) {
				concubineHole = "pussy";
			} else {
				concubineHole = "tight little pussy";
			}
		}

		const responses = [];
		if (concubineMode !== "none") {
			responses.push(new App.Events.Result("从背后进入妃子，来点刺激的", behindConcubine));
		}
		responses.push(new App.Events.Result("滑到床头，来点口活", bedHead));
		App.Events.addResponses(node, responses);

		function behindConcubine() {
			const frag = document.createDocumentFragment();
			const r = [];
			r.push(`${S.Concubine.slaveName}预判了你的动作，已经将${himself}从${top.slave.slaveName}中抽出一半，并翘起${his}的臀部，把${his}`);
			if (S.Concubine.butt > 15) {
				r.push(`immeasurable`);
			} else if (S.Concubine.butt > 10) {
				r.push(`expansive`);
			} else if (S.Concubine.butt > 7) {
				r.push(`enormous`);
			} else if (S.Concubine.butt > 5) {
				r.push(`huge`);
			} else if (S.Concubine.butt > 2) {
				r.push(`healthy`);
			} else {
				r.push(`trim`);
			}
			r.push(`臀部尽可能分开到${he}能做到的最大程度，同时不让${himself}从性爱列车中脱开。${he}在床上高度刚刚好，${he}朝${his} ${concubineHole}眨了眨眼`);
			if (canTalk(S.Concubine)) {
				r.push(`带着邀请的意味，笑看这彻底的堕落。`);
			} else {
				r.push(`invitingly.`);
			}

			if (V.PC.dick === 0) {
				r.push(`你戴上假阳具，将它推进`);
			} else {
				r.push(`You push yourself`);
			}
			r.push(`回家时带着一些力量，你的妾侍极度兴奋的状态让${his}的屁股非常放松和欢迎；推入的动作将${him}一直推到${himself}的${top.slave.slaveName}里，然后依次继续下去，产生更多的咯咯笑、一些尖叫和大量的抓挠以保持平衡。要找到节奏还需要一段时间，而你在等待不可避免的纠缠被解决时决定挑战自己。你伸手绕到`);
			if (S.Concubine.boobs > 10000) {
				r.push(`把手伸进${S.Concubine.slaveName}巨大的乳房中，`);
			} else if (S.Concubine.boobs > 1000) {
				r.push(`揉 ${S.Concubine.slaveName}的丰满胸部,`);
			} else if (S.Concubine.boobs > 300) {
				r.push(`撩拨${S.Concubine.slaveName}健康饱满的乳房，`);
			} else {
				r.push(`按摩 ${S.Concubine.slaveName} 平坦的胸部，`);
			}
			r.push(`轻咬${his} ${S.Concubine.skin}的脖颈，并用刺激百般折磨${him}，直到${he}对着${his}心爱的${getWrittenTitle(S.Concubine)}达到高潮。当${he}高潮时，你抽身出来，毫不客气地把${him}从${top.slave.slaveName}身上拉开，取代${him}进入${top.slave.slaveName}的`);

			if (top.mode === "anal") {
				r.push(`臀部。`);
			} else {
				r.push(`小穴。`);
			}
			r.push(`你一路向下，一次又一次地达到高潮，直到筋疲力尽的${bottomSlave.slaveName}通过英雄般的努力再次达到高潮，你才完成。当你从${him2}身上滚下来，喘着气时，你的妻妾们——由<span class="trust inc">个信任的奴隶组成——纷纷鼓掌并热烈祝贺你。</span>`);
			S.Concubine.trust += 5;
			if (concubineMode !== "none") {
				seX(V.PC, "penetrative", S.Concubine, concubineMode);
			}
			for (const s of msSlaves) {
				s.slave.trust += 1;
				if (s.mode !== "none") {
					seX(V.PC, "penetrative", s.slave, s.mode);
				}
			}
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(bottomSlave, 10, 1, V.PC);
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function bedHead() {
			const frag = document.createDocumentFragment();
			const r = [];
			r.push(`当${bottomSlave.slaveName}的${App.Desc.eyesColor(bottomSlave)}在你把${him2}扶正片刻并从${him2}下方滑入时撑开，但${he2}包住了${his2}`);
			if (bottomSlave.lips > 95) {
				r.push(`facepussy`);
			} else if (bottomSlave.lips > 70) {
				r.push(`dick-sucking lips`);
			} else if (bottomSlave.lips > 20) {
				r.push(`pretty lips`);
			} else {
				r.push(`lips`);
			}
			r.push(`around your`);
			if (V.PC.dick === 0) {
				r.push(`clit`);
			} else {
				r.push(`cock`);
				if (V.PC.vagina !== -1) {
					r.push(`并开始抚摸你的阴道`);
				}
			}
			r.push(`相当急切，即使${msSlaves[1].slave.slaveName}又回去操${him2}了。性爱列车相当温和，因为任何过快的动作都会让这体操般的阵型散架，但${bottomSlave.slaveName}仍然得到了足够的刺激，以至于${he2}轻声呜咽着埋进你的`);
			if (V.PC.vagina !== -1) {
				r.push(`pussy,`);
			} else {
				r.push(`dick,`);
			}
			r.push(`一种不错的感受。口交是`);
			if (bottomSlave.skill.oral >= 100) {
				r.push(`尽管受到干扰，仍技艺精湛，`);
			} else if (bottomSlave.skill.oral > 10) {
				r.push(`尽管有些分心，但还算合用，`);
			} else {
				r.push(`只是普普通通，但也足够实用，`);
			}
			r.push(`所以你让${him2}干了一会儿，然后轻轻把${him2}从床边推开，叫${him2}排到队尾。奴隶们笨拙地向前挪动，无意间挡住了你的视线，于是你不是看到而是听到${bottomSlave.slaveName}开始摸弄你的宠妃${S.Concubine.slaveName}的`);
			if (S.Concubine.butt > 15) {
				r.push(`immeasurable`);
			} else if (S.Concubine.butt > 10) {
				r.push(`expansive`);
			} else if (S.Concubine.butt > 7) {
				r.push(`enormous`);
			} else if (S.Concubine.butt > 5) {
				r.push(`huge`);
			} else if (S.Concubine.butt > 2) {
				r.push(`healthy`);
			} else {
				r.push(`trim`);
			}
			r.push(`屁股，就在床脚附近。你时不时高潮，但你享受得太过尽兴，于是让奴隶们继续轮换，直到你彻底精疲力尽，她们也彻底累垮。你伸手去拿平板电脑想处理些工作，躺在一堆汗湿疲惫的奴隶中央，她们每个人休息时都至少有一个身体部位贴着她们<span class="devotion inc">挚爱的</span> ${properMaster()}。`);
			S.Concubine.devotion += 5;
			seX(V.PC, "penetrative", S.Concubine, "oral");
			for (const s of msSlaves) {
				s.slave.devotion += 1;
				seX(V.PC, "penetrative", s.slave, "oral", 2);
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
