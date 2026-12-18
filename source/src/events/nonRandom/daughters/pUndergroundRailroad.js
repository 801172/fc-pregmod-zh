App.Events.PUndergroundRailroad = class PUndergroundRailroad extends App.Events.BaseEvent {
	execute(node) {
		V.nextButton = "Continue";
		let r = [];

		const traitor = getTraitor();
		const traitorActor = getTraitorActor();

		V.nextButton = " "; // hide button until user makes a selection

		V.collaboration = 0;
		traitor.actor = 0;
		V.hackerSupport = 0;

		const {
			He,
			he, him, himself, his
		} = getPronouns(traitorActor);
		const {
			HeA, HisA,
			heA, hisA, himA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
		const {say, title: Master} = getEnunciation(traitorActor);
		V.fcnn.push("……若您认为有奴隶曾与自由之女会接触，请致电……");

		if (traitorActor.devotion + traitorActor.trust >= 175) {
			traitor.type = "agent";
		} else if (traitorActor.fuckdoll !== 0 || traitorActor.fetish === Fetish.MINDBROKEN) {
			traitor.type = "broken";
		} else if (traitorActor.trust <= -75) {
			traitor.type = "horror";
		} else if (traitorActor.devotion <= -20 && traitorActor.trust >= 20) {
			traitor.type = "defiant";
		} else {
			traitor.type = "standard";
		}

		/** Determines whether slave actually cares about potential freedom
		 * @param {FC.SlaveState} slave
		 * @returns {boolean}
		 */
		function desiresFreedom(slave) {
			return !isMindbroken(slave) &&
				(slave.devotion < jsRandom(50, 95) || slave.trust < 50);
		}

		r.push(`某个晴朗的日子，和任何被奴隶环绕的日子一样平常，你正坐在办公桌前，这时`);
		if (traitor.type === "agent") {
			// TODO: canMove canWalk variants.
			r.push(`${traitorActor.slaveName}冲进你的办公室。${He}撞到你的办公桌上，并且`);
			if (canTalk(traitorActor)) {
				if (traitorActor.lips > 70) {
					r.push(`透过${his}那丰满的嘴唇含糊说道`);
				} else if (traitorActor.piercing.lips.weight + traitorActor.piercing.tongue.weight > 2) {
					r.push(`透过${his}的穿孔口齿不清地说`);
				} else {
					r.push(`shouts`);
				}
			} else {
				r.push(`gestures`);
			}
			r.push(`${he}在工作中偶尔见到的几名不起眼的市民今早给${him}传了消息。显然，他们只是问${he}是否希望获得自由，而这件荒唐事促使${him}向你发出了警报。更不寻常的是，你的收件箱里还躺着一封未事先通知的消息——一封${V.assistant.name}完全没有告知你的消息。当被问及，`);
		} else {
			r.push(`一条消息传来。${capFirstChar(V.assistant.name)}完全没有通报此事，这很不寻常；当你问${himA}为什么不通报时，`);
		}
		r.push(`${heA} replies`);
		if (V.assistant.personality > 0) {
			r.push(`调情地问道：“什么消息，${properTitle()}？”`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`${HisA} 化身的触手发丝困惑地扭动着。`);
					break;
				case "shemale":
					r.push(`${HisA} 的头像看起来十分沮丧，${hisA} 的勃起因之萎软。`);
					break;
				case "amazon":
					r.push(`${HisA} 的头像发出了一声沮丧的尖叫。`);
					break;
				case "businesswoman":
					r.push(`${HisA} 的立绘露出难得一见的沮丧神情。`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`${HisA}的头像悬浮在空中，交叉${hisA}双臂沉思。`);
					break;
				case "goddess":
					r.push(`${HisA}的头像看起来忧心忡忡，没有${hisA}平时那种妩媚意味。`);
					break;
				case "hypergoddess":
					r.push(`${HisA}的头像看起来忧心忡忡，没有${hisA}平时那种妩媚意味。`);
					break;
				case "loli":
					r.push(`${HisA}头像似乎很想从你眼前消失。`);
					break;
				case "preggololi":
					r.push(`${HisA}的头像抚摸着${hisA}的肚子，看起来极为担忧。`);
					break;
				case "angel":
					r.push(`${HisA}的头像翅膀垂下，${hisA}脸上露出担忧的神情。`);
					break;
				case "cherub":
					r.push(`${heA}在附近徘徊时，${hisA}的脸上露出关切的神情。`);
					break;
				case "incubus":
					r.push(`${HisA} 的头像看起来十分沮丧，${hisA} 的勃起因之萎软。`);
					break;
				case "succubus":
					r.push(`${HeA}不再逗你，${hisA}漂亮的脸上浮现出担忧的神色。`);
					break;
				case "imp":
					r.push(`${heA}在附近徘徊时，${hisA}的脸上露出关切的神情。`);
					break;
				case "witch":
					r.push(`${hisA} 脸上浮现出担忧的神情；一种挥之不去的恐惧，觉得 ${heA} 做了什么坏事。`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`${HisA} 的化身微微抽搐，随后长出多只朝向四面八方的眼睛。`);
					break;
				case "schoolgirl":
					r.push(`${HisA}的头像露出如此专注的神情，连${hisA}的眼睛都看成了斗鸡眼。`);
					break;
				default:
					r.push(`${HisA}符号头像沮丧地旋转。`);
			}
		} else {
			r.push(`“${properTitle()}，您在过去的三十秒内没有收到任何消息。”`);
		}
		r.push(`至少可以说，这令人不安。经过仔细调查，似乎有人成功地在你的邮件系统中植入了一条简单的文本消息，而 ${V.assistant.name} 或你的其他任何安全系统都没有察觉。更糟的是，你的神秘通信者似乎愿意用这种小家子气的炫耀来展示这项能力，而不是简单地匿名发送消息。`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(
			`"You will free`,
			App.UI.DOM.slaveDescriptionDialog(traitorActor),
			`立刻，”上面写道，“这是你继续生存的代价。同意，你就能在自己那堆狗屎顶端多待片刻。拒绝，你就会更快跌落。”信息署名“自由之女”。`
		);

		App.Events.addParagraph(node, r);
		r = [];

		if (traitor.type === "agent") {
			r.push(`${traitorActor.slaveName}读完消息内容后惊愕不已，但很快镇定下来，${himself}并`);
			if (canTalk(traitorActor)) {
				r.push(
					`${say}s,`,
					Spoken(traitorActor, `"我想我有个主意，${Master}。如果你‘释放’我，他们很可能会收留我，然后也许我就能给你提供情报，${Master}。我可以帮你揭露他们，而他们根本不会意识到自己犯了什么错误。"`)
				);
			} else {
				r.push(`示意这里或许有个机会；如果${he}被释放，而${he}能作为双面间谍从团体内部为你效力，他们很可能会收留${him}。`);
			}

			App.Events.addParagraph(node, r);
			r = [];

			App.Events.addResponses(node, [
				new App.Events.Result(`Let ${him} go`, agentRelease),
				new App.Events.Result(`告诉${him}以后不要再理会女儿们`, agentIgnore)
			]);
		} else if (traitor.type === "broken") {
			r.push(`${traitorActor.slaveName}心不在焉，因此你由衷怀疑${he}是否真的了解当前的事情。不过，${He}确实可以作为你搜索的锚点。你查看了监控录像，追踪${he}在${his}那天的行踪和所作所为。看起来，有几名不起眼的市民曾试图与${him}交谈。古怪。`);

			App.Events.addParagraph(node, r);
			r = [];

			App.Events.addResponses(node, [
				new App.Events.Result(`Free ${him}`, brokenFree),
				new App.Events.Result(`Ignore the situation`, brokenIgnore)
			]);
		} else {
			r.push(`你把${traitorActor.slaveName}叫进来，礼貌地询问${he}是否知道此事的任何情况。`);
			if (traitor.type === "horror") {
				r.push(`一提到这件事，${He}就崩溃大哭，勉强告诉你，${he}在工作中偶尔见到的几名不起眼的市民给${him}传了几条消息。显然，他们只是问${he}是否希望获得自由。当被问及${he}是否真的希望获得自由时，`);
				if (canTalk(traitorActor)) {
					r.push(`${he} sobs a yes.`);
				} else {
					r.push(`${he} 哭着点头。`);
				}
			} else if (traitor.type === "defiant") {
				r.push(`${He}站稳${his}脚跟并`);
				if (canTalk(traitorActor)) {
					if (traitorActor.lips > 70) {
						r.push(`透过${his}那丰满的嘴唇含糊说道，`);
					} else if (traitorActor.piercing.lips.weight + traitorActor.piercing.tongue.weight > 2) {
						r.push(`透过${his}的穿孔口齿不清地说，`);
					} else {
						r.push(`shouts,`);
					}
					r.push(Spoken(traitorActor, `"我要${canWalk(traitorActor) ? "walk" : "get"}离开这个破地方，不然你就等着慢慢死去、罪有应得吧。这样你满意了吗？"`));
				} else {
					r.push(`示意说，如果你识相的话，就放了 ${him}。`);
				}
			} else {
				r.push(`${He}${canMove(traitorActor) ? "nearly flees" : "quivers"}惊恐万分，但还是鼓起${his}勇气，并`);
				if (canTalk(traitorActor)) {
					if (traitorActor.lips > 70) {
						r.push(`透过 ${his} 巨大的嘴唇怯生生地口齿不清地说着`);
					} else if (traitorActor.piercing.lips.weight + traitorActor.piercing.tongue.weight > 2) {
						r.push(`透过${his}的穿孔怯生生地含糊说道`);
					} else {
						r.push(`mumbles meekly`);
					}
				} else {
					r.push(`gestures meekly`);
				}
				r.push(`${he}在工作中偶尔见到的几名不起眼的市民给${him}传了几条消息。显然，他们只是问${he}是否希望获得自由。当被问及${he}是否真的希望获得自由时，${he}`);
				if (canTalk(traitorActor)) {
					if (SlaveStatsChecker.checkForLisp(traitorActor)) {
						r.push(`lisps faintly,`);
					} else {
						r.push(`mutters faintly,`);
					}
					r.push(Spoken(traitorActor, `"对不起，${Master}。是的。"`));
				} else {
					r.push(`颤抖着比划着道歉，并承认${he}确实会。`);
				}
			}
			App.Events.addParagraph(node, r);

			const responses = [
				new App.Events.Result(`Free ${him}`, free),
				new App.Events.Result(`告诉${him}以后不要再理会女儿们`, ignore),
				new App.Events.Result(`因叛国言论公开鞭笞${him}`, flog),
			];

			if (V.seeExtreme === 1) {
				responses.push(new App.Events.Result(`对 ${him} 进行化学脑叶切除，以抹除该事件的任何记录`, lobotomy));
				if (!FutureSocieties.isActive('FSPaternalist')) {
					responses.push(new App.Events.Result(`Publicly execute ${him}`, execute));
				}
			}

			App.Events.addResponses(node, responses);
		}

		/**
		 * What's traitors, precious
		 * @returns {FC.SlaveState}
		 */
		function getTraitorActor() {
			// The order of qualities does not matter.
			const qualities = [
				(s) => s.fuckdoll === 0,
				(s) => s.fetish !== Fetish.MINDBROKEN,
				(s) => canWalk(s),
				(s) => canTalk(s),
				(s) => canSee(s),
				(s) => s.indenture === -1,
				(s) => [Job.CLUB, Job.PUBLIC, Job.WHORE, Job.BROTHEL].includes(s.assignment),
				(s) => s.devotion < 75,
				(s) => s.trust < 75,
			];
			let rankedSlaves = [];
			for (const slave of getSlaves().values()) {
				let value = 0;
				for (const quality of qualities) {
					if (quality(slave)) {
						value++;
					}
				}
				rankedSlaves.push({value: value, slave: slave});
			}

			// Find the highest bar we reached
			const highScore = Math.max(...rankedSlaves.map(s => s.value));

			// Find anyone that ties for first
			rankedSlaves = rankedSlaves.filter(s => s.value === highScore);

			return rankedSlaves.random().slave;
		}

		function sendTraitor() {
			if (traitorActor.relationship > 0) {
				const rel = getSlave(traitorActor.relationshipTarget);
				traitorActor.relationshipTarget = 0;
				traitorActor.relationship = 0;
				if (rel) {
					traitorActor.relationshipTarget = 0;
					traitorActor.relationship = 0;
				} else {
					r.push(`<span class="red">Error, relationshipTarget not found.</span>`);
				}
			}
			traitor.weeks = 1;
			traitor.actor = clone(traitorActor);
			traitor.actor.assignment = Job.REST;
			traitor.actor.pregControl = "none";
			deflate(traitor.actor);
			traitor.stats = {
				PCpregSource: SID.GENERIC,
				PCmother: SID.GENERIC,
				PCfather: SID.GENERIC,
				traitorMother: [],
				traitorFather: [],
				traitorPregSources: [],
				traitorMotherTank: [],
				traitorFatherTank: [],
				traitorBody: 0
			};
			if (traitor.actor.ID === V.PC.pregSource) {
				traitor.stats.PCpregSource = traitor.actor.ID;
			}
			if (V.PC.mother === traitor.actor.ID) {
				traitor.stats.PCmother = traitor.actor.ID;
			}
			if (V.PC.father === traitor.actor.ID) {
				traitor.stats.PCfather = traitor.actor.ID;
			}
			for (const slave of getSlaves().values()) {
				if (slave.ID !== traitor.actor.ID) {
					if (slave.mother === traitor.actor.ID) {
						traitor.stats.traitorMother.push(slave.ID);
					}
					if (slave.father === traitor.actor.ID) {
						traitor.stats.traitorFather.push(slave.ID);
					}
					if (traitor.actor.ID === slave.pregSource) {
						traitor.stats.traitorPregSources.push(slave.ID);
					}
				}
			}
			if (V.incubator.capacity > 0) {
				for (const child of getTankSlaves().values()) {
					if (traitor.actor.ID === child.mother) {
						traitor.stats.traitorMotherTank.push(child.ID);
					}
					if (traitor.actor.ID === child.father) {
						traitor.stats.traitorFatherTank.push(child.ID);
					}
				}
			}
			if (V.nursery > 0) {
				for (const child of getInfants().values()) {
					if (traitor.actor.ID === child.mother) {
						traitor.stats.traitorMotherTank.push(child.ID);
					}
					if (traitor.actor.ID === child.father) {
						traitor.stats.traitorFatherTank.push(child.ID);
					}
				}
			}
			traitor.actor.sisters = 0;
			traitor.actor.daughters = 0;
			if (traitor.actor.bodySwap > 0) {
				const myBody = getSlaves().find(s => s.origBodyOwnerID === traitorActor.ID)?.value;
				if (myBody) {
					traitor.stats.traitorBody = myBody.ID;
				}
			}
			removeSlave(traitorActor);
		}

		function agentRelease() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`你告知 ${him} that ${he} 可能会为你充当双面间谍。 ${He} 点头，匆匆走出顶层公寓。 ${He} wanders down through the arcology, attracting little notice. One moment the monitors have ${him} 艰难地穿过密不透风的人群，下一刻，他们便不见了。`);
			if (traitorActor.intelligence + traitorActor.intelligenceImplant < 10) {
				r.push(`${He} isn't the brightest slave, but ${he} means well. Hopefully this will not come back to bite you.`);
			} else {
				r.push(`${He} 足够聪明，至少很可能对尾随你的那群人造成一些伤害。`);
			}
			sendTraitor();
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function agentIgnore() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`${traitorActor.slaveName} nods ${his} head in acceptance. There is too much at stake to take such a risk. All attempts to use your monitoring systems to find the citizens who contacted ${him} fail; 看来他们破坏你系统的能力相当可观。 ${He} keeps ${his} 双唇紧闭，努力阻止流言传播，但 <span class="devotion dec">whispers of freedom</span> 仍然设法耗尽了你的奴隶。`);
			getSlaves().filter(desiresFreedom).forEach(s => s.devotion -= 5);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function brokenFree() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`You decide to release ${him} 到街上去，留意 ${him}. ${He} is quickly scooped up by several citizens, some of which you recognize from the earlier video, and taken away. There is a plot in motion against you, and it extends worryingly deep into your domain.`);
			sendTraitor();
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function brokenIgnore() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`You see no reason to humor them. All attempts to use your monitoring systems to find the citizens who visited ${traitorActor.slaveName} fail; it seems their ability to corrupt your systems is considerable. While ${he} doesn't talk, <span class="devotion dec">whispers of freedom</span> 仍然设法耗尽了你的奴隶。`);
			getSlaves().filter(desiresFreedom).forEach(s => s.devotion -= 5);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function free() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`You calmly inform ${him} that ${he}'s free to go.`);
			if (traitor.type === "defiant") {
				r.push(`${He} 发出了一声刺耳的冷笑，匆匆离开了顶层公寓。`);
			} else {
				r.push(`${He} 几乎震惊得瘫倒在地，但还是转过身，匆匆走出顶层公寓，泪水从 ${his} 目光。`);
			}
			r.push(`${He} wanders down through the arcology, attracting little notice. One moment the monitors have ${him} 艰难地穿过密不透风的人群，下一刻，他们便不见了。`);
			sendTraitor();
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function ignore() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			if (traitor.type === "defiant") {
				r.push(`${traitorActor.slaveName} merely <span class="devotion dec">smirks</span> 当明显可以看出你并不打算惩罚 ${him} for ${his} transgressions.`);
			} else {
				r.push(`${traitorActor.slaveName} almost <span class="devotion dec">faints with relief</span> 当明显可以看出你并不打算惩罚 ${him} for speaking of freedom.`);
			}
			r.push(`所有试图利用监控系统找出联系 ${him} fail; 看来他们破坏你系统的能力相当可观。 <span class="devotion dec">Whispers of freedom</span> 在你的奴隶中间如火燎原般传播。`);
			getSlaves().filter(desiresFreedom).forEach(s => s.devotion -= 10);
			traitorActor.devotion -= 15;
			newRumor.weakness();
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function flog() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`You announce that a treasonous slave will be publicly flogged. Treason is understood in the Free Cities to be activity that tends to undermine slavery, and public interest is considerable when ${traitorActor.slaveName} is dragged out into a public atrium and secured to a post. You do your duty; the one that passes the sentence should swing the lash. The ordeal is long and bloody. The populace understand the necessity of the punishment, though they are <span class="reputation dec">disturbed</span> that such a thing could happen in your penthouse of all places. The effect on ${traitorActor.slaveName}'s health <span class="health dec">is serious,</span> and ${he} is <span class="trust dec">害怕再次让你失望。</span>`);
			traitorActor.trust -= 15;
			repX(-500, "event", traitorActor);
			healthDamage(traitorActor, 30);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function lobotomy() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`你告知 ${traitorActor.slaveName} that ${he} is to return to ${his} duties, which ${he} does, mystified. Later in the day ${he} finds ${himself} scheduled for surgery, and meekly goes. As ${he} 感受到注射器的冰凉触感，里面装满了强效的化学脑叶切除剂, ${he} 抬头看向自动手术设备上方的摄像头，带着一丝`);
			if (traitor.type === "defiant") {
				r.push(`regret`);
			} else {
				r.push(`resigned apology`);
			}
			r.push(`in ${his} eyes. When ${he} 几小时后被解除手术监护，那一丝神情已经消失。 <span class="red">As is everything.</span>`);
			applyMindbroken(traitorActor);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function execute() {
			const frag = new DocumentFragment();
			let r = [];
			unlock();
			r.push(`You announce that a treasonous slave will be publicly executed. Treason is understood in the Free Cities to be activity that tends to undermine slavery, and public interest is considerable when ${traitorActor.slaveName} 被拖进公共中庭，并被`);
			if (FutureSocieties.isActive('FSAztecRevivalist')) {
				r.push(`has ${his} heart cut out of ${his} living body.`);
			} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
				r.push(`is boiled alive.`);
			} else if (FutureSocieties.isActive('FSRomanRevivalist')) {
				r.push(`被钉在十字架上悬挂着，直到${he}死去。`);
			} else {
				r.push(`is summarily hanged.`);
			}
			r.push(`民众理解这项惩罚的必要性，尽管他们 <span class="reputation dec">disturbed</span> that such a thing could happen in your penthouse of all places. The surviving slaves are <span class="trust dec">terrified</span> 在示众时……但至少你可以确信，他们会记住辜负你的代价。`);
			repX(-500, "event", traitorActor);
			getSlaves().forEach(function(s) {
				s.trust -= 10 + random(10);
			});
			removeSlave(traitorActor, {dead: true, traitor: true});
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** unlock Continue button */
		function unlock() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
		}
	}
};
