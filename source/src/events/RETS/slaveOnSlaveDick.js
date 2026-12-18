App.Events.RETSSlaveOnSlaveDick = class RETSSlaveOnSlaveDick extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [ // two event slaves
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canPenetrate,
				s => App.Utils.hasFamilySex(s) || s.rules.release.slaves === 1
			],
			[
				s => s.vagina > 0,
				hasAnyArms,
				isSlaveAvailable,
				s => App.Utils.sexAllowedByID(s, this.actors[0]),
				s => s.ID !== getSlave(this.actors[0]).rivalryTarget
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him
		} = getPronouns(eventSlave);
		const {
			He2, he2, his2, him2, himself2
		} = getPronouns(subSlave).appendSuffix('2');
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];

		t.push(`透过办公室的玻璃墙，你看到`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`fucking`);
		t.push(contextualIntro(eventSlave, subSlave, true));
		t.push(`with ${his}`);
		if (eventSlave.dick <= 2) {
			t.push(`small penis.`);
		} else if (eventSlave.dick <= 4) {
			t.push(`long cock.`);
		} else if (eventSlave.dick > 4) {
			t.push(`巨大的、马一般的阴茎。`);
		}
		t.push(`自从你给${him}下达了允许${him}操你其他奴隶的命令后，${he}只要${he}有机会就一直在操他们。${subSlave.slaveName}是`);
		if (eventSlave.dick <= 2) {
			t.push(`尽管 ${V.seeRace === 1 ? eventSlave.race : ""} 的阴茎在 ${his2} 的阴道里略显令人失望，但你仍然享受着 ${himself2}。`);
		} else if (eventSlave.dick <= 4) {
			t.push(`enjoying the sex.`);
		} else {
			t.push(`享受着${V.seeRace === 1 ? eventSlave.race : ""}的大肉棒，尽管${he2}时不时会疼得皱眉。`);
		}
		if (eventSlave.scrotum > 0) {
			if (eventSlave.balls > 3) {
				t.push(`随着 ${eventSlave.slaveName} 猛烈抽送，${his}大睾丸拍打着 ${his}伴侣。`);
			} else if (eventSlave.balls > 1) {
				t.push(`随着 ${eventSlave.slaveName} 猛烈抽送，${his}睾丸收紧，准备释放。`);
			}
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			canDoAnal(subSlave)
				? new App.Events.Result(`${subSlave.slaveName}有自由的肛门，所以使用那个`, bottom, virginWarning(subSlave, "anal", his2))
				: new App.Events.Result(),
			canDoAnal(eventSlave)
				? new App.Events.Result(`${eventSlave.slaveName}有一个自由的肛门，所以用那个`, topAnal, virginWarning(eventSlave, "anal", his))
				: new App.Events.Result(),
			canDoVaginal(eventSlave)
				? new App.Events.Result(`${eventSlave.slaveName}有一个自由的阴道，所以用那个`, topVaginal, virginWarning(eventSlave, "vaginal", his))
				: new App.Events.Result(),
			new App.Events.Result("这应该出现在直播里", feed),
		]);

		/** @returns {string[]} */
		function bottom() {
			t = [];

			t.push(`既然${subSlave.slaveName}正骑着${eventSlave.slaveName}的${V.seeRace === 1 ? eventSlave.race : ""}鸡巴，那么${PC.dick === 0 ? "don a strap-on," : ""}走到这对操着的奴隶身后、让${his2}暂停骑乘片刻、再把自己插入${his2}的肛门，不过是件轻而易举的事。${He2}`);
			if (eventSlave.dick <= 2) {
				t.push(`当你在${PC.dick === 0 ? "strap-on complements the small dick" : "big dick complements the small one"}的${his2}阴道中时，她发出一声惊呼。`);
			} else if (eventSlave.dick < 4) {
				t.push(`${he2}尖叫着，因为${his2}的孔被${PC.dick === 0 ? "a strap-on and a cock" : "two cocks"}拉伸了。`);
			} else {
				t.push(`当 ${his2} 的孔穴被粗暴地撑开时，挣扎着求饶。`);
			}
			if (subSlave.fetish === "buttslut" && subSlave.fetishKnown === 1) {
				if (eventSlave.dick > 2) {
					t.push(`尽管如此, ${he2}`);
				} else {
					t.push(`${He2}`);
				}
				t.push(`<span class="devotion inc">因愉悦而颤抖</span>，因为${he2}感到${his2}的肛门环被撑开，以容纳你的${PC.dick === 0 ? "strap-on" : "dick"}。`);
				subSlave.devotion += 1;
			}
			t.push(VCheck.Anal(subSlave, 1));
			t.push(`贫民奴隶在你和${eventSlave.slaveName} fucking 的性风暴中骑了出来${PC.vagina !== -1 ? `${him2}, 你的阴部贴着……的根部滑动 ${eventSlave.slaveName}'s thrusting shaft` : him2}. ${eventSlave.slaveName} flirts outrageously with you over ${subSlave.slaveName}'s shoulder whenever ${he} 能。 <span class="trust inc">${He} 对你更加信任了。</span>`);

			eventSlave.trust += 4;
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			tryKnockMeUp(subSlave, 10, 0, eventSlave);
			seX(PC, "penetrative", subSlave, "anal");
			tryKnockMeUp(subSlave, 10, 1, PC);
			return t;
		}

		/** @returns {string[]} */
		function topAnal() {
			t = [];

			t.push(`自从 ${eventSlave.slaveName} 在上面时，要做……是轻而易举的事 ${PC.dick === 0 ? "don a strap-on," : ""} 从正在交合的奴隶身后靠近，停下 ${his} thrusting for a moment, and penetrate ${his} 屁眼。`);
			if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1) {
				t.push(`${He} <span class="devotion inc">shivers with delight</span> as ${he} feels ${his} anal ring stretch to accommodate your ${PC.dick === 0 ? "strap-on" : "dick"}.`);
				eventSlave.devotion += 1;
			}
			t.push(VCheck.Anal(eventSlave, 1));
			t.push(`Fucking a slave with ${eventSlave.prostate > 0 ? "prostate" : ""} stimulation from your ${PC.dick === 0 ? "phallus" : "dick"} in ${his} ${V.seeRace === 1 ? eventSlave.race : ""} ass makes ${him} cum with indecent speed. You let ${him} slide down so ${he} can finish ${subSlave.slaveName} with ${his} mouth while you continue using ${his} 肛门。 ${subSlave.slaveName} definitely enjoys ${eventSlave.slaveName}'s moaning into ${his2} pussy as you use ${eventSlave.slaveName}'s ass. The hard buttfucking ${eventSlave.slaveName} is getting keeps ${his} 阴茎全程保持勃起。 <span class="devotion inc">${His} 对你的顺从度提高了。</span>`);

			eventSlave.devotion += 4;
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			tryKnockMeUp(subSlave, 10, 0, eventSlave);
			seX(PC, "penetrative", eventSlave, "anal");
			tryKnockMeUp(eventSlave, 10, 1, PC);
			return t;
		}

		/** @returns {string[]} */
		function topVaginal() {
			t = [];

			t.push(`${eventSlave.slaveName}'的两性生殖器有点挤在一起; it's busy down there. ${He} 顺从地停下抽插，好让你调整姿势进入 ${him}.`);
			t.push(VCheck.Vaginal(eventSlave, 1));
			t.push(`Having a ${PC.dick === 0 ? "strap-on" : "dick"} in ${his} pussy reduces ${his} erection a little, so ${subSlave.slaveName} beneath ${him} helps ${his} penetration as much as ${he2} can. It's 并不是最方便的性交方式，但那样'这是在预料之中的，当一个${properMaster()}和两个奴隶成功地同时进行两次独立的阴道性交。${PC.vagina !== -1 && PC.dick !== 0 ? "你抓住一只空闲的手，引导它放到自己的小穴上，加入了第三个人; 那只手的主人明白了意思，尽力抚弄起来。" : ""} ${eventSlave.slaveName}'的高潮遍及全身，强烈无比。 <span class="devotion inc">${His} 对你的忠诚度提高了。</span>`);

			eventSlave.devotion += 4;
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			tryKnockMeUp(subSlave, 10, 0, eventSlave);
			seX(PC, "penetrative", eventSlave, "vaginal");
			tryKnockMeUp(eventSlave, 10, 0, PC);
			return t;
		}

		/** @returns {string[]} */
		function feed() {
			t = [];

			t.push(`你让他们继续操着，同时用平板电脑把广场上的一个人奴役了'用更大的屏幕播放他们的直播。他们毫无察觉，继续做着亲密的事情，直到他们've both cum.`);
			t.push(`When they've both climaxed, you manipulate the situation again, setting a wallscreen near the slaves to display a feed of the crowd in the plaza enjoying the feed of the situation.`);
			if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1 && subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) {
				t.push(`两人意识到后都羞得满脸通红，但这对羞辱癖 <span class="devotion inc">live for this</span> 并向镜头挥手，享受着余韵。`);
				eventSlave.devotion += 2;
				subSlave.devotion += 2;
			} else if (subSlave.fetish === "humiliation" && subSlave.fetishKnown === 1) {
				t.push(`${subSlave.slaveName}, a confirmed humiliation slut, <span class="devotion inc">lives for this</span> 并朝镜头挥手，沉浸在余韵之中。`);
				subSlave.devotion += 2;
			} else if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) {
				t.push(`${eventSlave.slaveName}, a confirmed humiliation slut, <span class="devotion inc">lives for this</span> 并朝镜头挥手，沉浸在余韵之中。`);
				eventSlave.devotion += 2;
			} else if (canSee(eventSlave) || canSee(subSlave)) {
				t.push(`They blush crimson and both turn back towards each other, desperate to look anywhere but at the sight of the crowd that just watched them in such an intimate act.`);
			} else {
				t.push(`They blush crimson and both turn back towards each other, desperate to look anywhere but at the crowd, but unable to tell where the camera actually is.`);
			}
			t.push(`这样的真诚很难伪装，而人群 <span class="reputation inc">知道他们刚刚目睹了真正的快感。</span>`);
			repX(500, "event", eventSlave);
			seX(eventSlave, "penetrative", subSlave, "vaginal");
			tryKnockMeUp(subSlave, 10, 0, eventSlave);
			return t;
		}

		/**
		 *
		 * @param {FC.SlaveState} slave
		 * @param {string} type
		 * @param {string} his
		 */
		function virginWarning(slave, type, his) {
			if (type === "anal" && slave.anus === 0) {
				return `This option will take ${his} anal virginity`;
			} else if (type === "vaginal" && slave.vagina === 0) {
				return `This option will take ${his} vaginal virginity`;
			}
		}
	}
};
