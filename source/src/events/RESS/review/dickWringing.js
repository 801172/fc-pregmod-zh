App.Events.RESSDickWringing = class RESSDickWringing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.dick > 8,
				s => s.balls > 0,
				s => s.energy > 60,
				s => s.devotion > 50,
				s => s.trust > 50,
				s => canDoAnal(s) || canDoVaginal(s),
				s => s.belly < 100000,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`You run into`,
			contextualIntro(PC, eventSlave, true),
			`在你办公室外的走廊里。${he}走近时，忠诚的${SlaveTitle(eventSlave)}朝你微笑。你几乎没注意到${his}的步态有多别扭，因为${he}平时走路就有点奇怪。${His}第三条腿往往会有这种效果。但仔细想想，${he}现在确实显得格外不舒服。可怜的${girl}的`
		);
		if (eventSlave.scrotum === 0) {
			r.push(`internal balls`);
		} else if (eventSlave.balls < 3) {
			r.push(`girly balls`);
		} else if (eventSlave.scrotum < 4) {
			r.push(`睾丸，被 ${his} 紧绷的阴囊紧紧贴在 ${his} 身上，`);
		} else {
			r.push(`swinging balls`);
		}
		r.push(`一定是急需发泄了。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`${He}信任你，于是${he}以${he}所能做到的最性感姿态靠近你，并请求你的帮助。`);
		if (!canTalk(eventSlave)) {
			r.push(`${He}用迅速但顺从的手势恳求你帮${him}射出来，诉说着${his}那古怪的器官带来的特殊困难——如果${he}能腾出双手来应付，${he}就能以最舒服的方式处理。`);
		} else {
			r.push(
				Spoken(eventSlave, `"${Master}，请帮帮我射精好吗？"`),
				`${he} begs submissively.`,
				Spoken(eventSlave, `“要是我能双手一起弄它，嗯，来处理事情，那就好了。”`)
			);
		}
		r.push(`${He}指的是${his}那异常巨大的阴茎的尺寸问题。那东西又大又软，以至于`);
		if (eventSlave.balls < 3) {
			r.push(`${his}的一次（相比之下）弱得可怜的射精`);
		} else if (eventSlave.balls < 6) {
			r.push(`${his}较为正常的射精之一`);
		} else {
			r.push(`甚至 ${his} 大量射精中的单独一次`);
		}
		r.push(`经常无法完全到达${his}鸡鸡的顶端，只能部分进入${his}的尿道，需要帮助才能完成。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`共同解决 ${his} 问题`, together, virginityWarning()),
			new App.Events.Result(`利用${his}的麻烦来支配${him}`, dominate, virginityWarning()),
		]);

		/** @returns {string|undefined} */
		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		/** @returns {DocumentFragment} */
		function together() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你走上前，在${him}唇上轻吻一下，告诉${him}你很乐意。${He}本来确信你会答应，但这般温柔还是让${his}的呼吸微微一滞。你带着${him}，握着${his}${his}`);
			if (eventSlave.weight > 130) {
				r.push(`fat`);
			} else if (eventSlave.weight > 95) {
				r.push(`chubby`);
			} else if (eventSlave.muscles > 30) {
				r.push(`strong`);
			} else if (eventSlave.shoulders < 0) {
				r.push(`pretty little`);
			} else if (eventSlave.shoulders > 1) {
				r.push(`broad`);
			} else {
				r.push(`feminine`);
			}
			r.push(`肩膀，继续亲吻${him}，引导${him}后退进入你的办公室。${He}领会了意思，尽${he}所能配合着，咯咯直笑`);
			if (eventSlave.voice === 0) {
				r.push(`mutely`);
			} else {
				r.push(`cutely`);
			}
			r.push(`进入你的嘴里，同时 ${his} 火热且愈发欲火中烧的身体撞上你的身体。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当 ${his}`);
			if (eventSlave.butt > 12) {
				r.push(`monumental ass`);
			} else if (eventSlave.butt > 7) {
				r.push(`titanic ass`);
			} else if (eventSlave.butt > 4) {
				r.push(`big butt`);
			} else {
				r.push(`cute rear`);
			}
			r.push(`触碰到你桌子的边缘，那`);
			if (eventSlave.height > 180) {
				r.push(`高大的${SlaveTitle(eventSlave)}向后靠`);
			} else if (eventSlave.height > 155) {
				r.push(`${SlaveTitle(eventSlave)} reclines`);
			} else {
				r.push(`矮个的${SlaveTitle(eventSlave)}跳了起来`);
			}
			r.push(`躺在上面，用手扶着 ${his} 大得不像话的肉棒`);
			if (eventSlave.belly > 10000) {
				r.push(`onto ${his} ${belly}`);
				if (eventSlave.bellyPreg > 0) {
					r.push(`pregnant`);
				}
				r.push(`腹部。`);
			} else if (eventSlave.weight > 160) {
				r.push(`across ${his} gut.`);
			} else if (eventSlave.boobs > 5000) {
				r.push(`在由 ${his} 不可思议的大胸部形成的温暖峡谷中。`);
			} else if (eventSlave.weight > 95) {
				r.push(`横跨${his}柔软的腹部。`);
			} else if (eventSlave.belly > 1500) {
				r.push(`over ${his} ${belly}`);
				if (eventSlave.bellyPreg > 0) {
					r.push(`pregnant`);
				}
				r.push(`腹部。`);
			} else if (eventSlave.muscles > 30) {
				r.push(`横跨${his}结实的腹肌。`);
			} else if (eventSlave.weight > 10) {
				r.push(`横跨${his}丰满的腹部。`);
			} else {
				r.push(`up ${his} 胃里。`);
			}
			r.push(`${He}把${his}双腿尽量张开，又伸手把${his}臀瓣掰得更开，向你献上${his}`);
			if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
				r.push(`洞。`);
			} else if (canDoVaginal(eventSlave)) {
				r.push(`小穴。`);
			} else {
				r.push(`混蛋。`);
			}
			r.push(`${He}`);
			if (eventSlave.voice === 0) {
				r.push(`tries to groan`);
			} else {
				r.push(`groans`);
			}
			r.push(`随着你滑入，满怀对即将到来的解脱的期待`);
			if (PC.dick !== 0) {
				r.push(`your cock`);
			} else {
				r.push(`a strap-on`);
			}
			r.push(`past ${his}`);
			if (canDoVaginal(eventSlave)) {
				r.push(`阴唇和${his}的女性私处内部。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(`括约肌和${his}的屁眼内部。`);
				r.push(VCheck.Anal(eventSlave, 1));
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`这花不了多长时间。${His}`);
			if (eventSlave.scrotum === 0) {
				r.push(`看不见却胀满的睾丸`);
			} else {
				r.push(`balls tighten and`);
			}
			r.push(`把精液射进${his}那条柔软如蟒蛇的阴茎里，但龟头上一滴也没流出来。${he}又释然又难受地喘着气，放开${his}的屁股，扭动身体，用双手握住${his}阴茎的根部。${He}从根部往顶端挤压，想把里面的东西挤出来。${He}实在太大了，${he}能低下头用${his}嘴唇把${his}的龟头含进${his}嘴里，肉棒把嘴完全塞满。${He}卖力地吮吸，吞下${his}自己的精液。${He}本来只是想缓解压力，但额外的刺激让${him}再次达到高潮。被${his}自己的龟头堵住了嘴，${he}愉悦地颤抖着，又重新开始，把更多精液挤进${his}自己的嘴里。你变换角度，把坚硬的龟头`);
			if (PC.dick !== 0) {
				r.push(`your own penis`);
			} else {
				r.push(`your phallus`);
			}
			r.push(`抵着 ${his} 的前列腺并强迫其经历痛苦的第三次高潮。`); // FIXME: actually check that slave has a prostate
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${He}被这事弄得晕头转向，${he}瘫软下来，在你抽身时毫无反抗，`);
			if (PC.dick !== 0) {
				r.push(`跨坐在${his}的躯干上，将你的阴茎插入${his}的口中，直到高潮，然后射精`);
			} else {
				r.push(`轻松地从束具中脱出，像经过长期练习一样，跨坐在 ${his} 的脸上，让你的高潮释放出大量阴道分泌物`);
			}
			r.push(`对${he}已经咽下的所有东西`);
			if (PC.vagina !== -1) {
				if (PC.dick !== 0) {
					r.push(`并在${his}的下巴上留下不少你的淫水`);
				}
			}
			r.push(r.pop() + `。当你终于放开${him}时，${he}滑落到地板上，彻底精疲力竭。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He}颤抖着抬起手，向<span class="trust inc">做出感谢的手势。</span>`);
			} else if (SlaveStatsChecker.checkForLisp(eventSlave)) {
				r.push(`"<span class="trust inc">谢谢你，</span> ${Master}，" ${he} 虚弱地含糊说道。`);
			} else {
				r.push(`"<span class="trust inc">谢谢你，</span> ${Master}，"${he}用细小的声音低语。`);
			}
			eventSlave.trust += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function dominate() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你走上前并描画`);
			if (PC.title === 1) {
				r.push(`strong`);
			} else {
				r.push(`feminine`);
			}
			r.push(`用手抚过${his}的嘴唇，然后把两根手指伸进${his}的嘴里。${He}看起来有些困惑，但还是顺从地开始吮吸你的手指。你用另一只手探索${his}的身体，挑逗着高度兴奋的${SlaveTitle(eventSlave)}，直到${he}濒临高潮。你毫无预兆地把一根橡皮筋套在奴隶的龟头上。${He}因不适而扭动，但知道最好不要抗议。它很紧，但还没到痛苦的程度。${He}能够高潮，但一滴精液也流不出来。抓住${him}的一颗乳头`);
			if (eventSlave.nipples === "fuckable") {
				r.push(`cunt`);
			}
			r.push(r.pop() + `,你把${him}拉到${his}膝盖处，享受着${his}身体扭动的动作——${he}因被这样拉扯的不适而扭动着，那个不舒服的东西紧紧箍住${his}的龟头，还带着一种这将会很艰难的预感。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`一旦 ${he} 就位，你`);
			if (eventSlave.butt > 12) {
				r.push(`努力用双臂环抱${his}丰满的臀瓣，`);
			} else if (eventSlave.butt > 7) {
				r.push(`占有性地托起${his}那夸张的臀瓣，`);
			} else if (eventSlave.butt > 4) {
				r.push(`占有欲十足地捏了捏 ${his} 巨大的屁股，`);
			} else {
				r.push(`双手抚过${his}的臀部，`);
			}
			r.push(`and then shove`);
			if (PC.dick !== 0) {
				r.push(`your cock`);
			} else {
				r.push(`a strap-on`);
			}
			if (canDoVaginal(eventSlave)) {
				r.push(`inside ${his} cunt.`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(`up ${his} 臀部。`);
				r.push(VCheck.Anal(eventSlave, 1));
			}
			r.push(`${His} 的阴茎很长，以至于你猛烈撞击时它拖在地上`);
			if (eventSlave.belly >= 300000) {
				r.push(`${him} 抵在 ${his} ${belly} 圆隆的肚子上。`);
			} else if (eventSlave.boobs > 12000) {
				r.push(`${him}，${his}巨大的乳房作为${his}躯干的垫子，供其倚靠。`);
			} else if (eventSlave.boobs > 7000) {
				r.push(`${him}，伴随着那些顶着${his}荒谬乳房的乳头。`);
			} else {
				r.push(`${him}.`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${He}憋得太久了，所以${he}很快就达到了${his}的第一次高潮，精液灌满了被套住的${his}的阴茎。${He}`);
			if (eventSlave.voice === 0) {
				r.push(`tries to moan`);
			} else {
				r.push(`moans`);
			}
			r.push(`对 ${his} 阴茎内部那种既解脱又压迫的感觉，然后当 ${he} 感受到`);
			if (PC.dick !== 0) {
				r.push(`penis`);
			} else {
				r.push(`hard phallus`);
			}
			r.push(`在 ${him} 体内疯狂地 fuck ${him}，强迫 ${him} 进入第二次高潮。在那之后，第三次。然后是第四次。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当你终于自己达到高潮时，你站起身来，留下${him}在你脚下扭动，${his}那根巨大的软茎简直被加压得鼓胀。考虑到眼下的情况，你在${his}身旁跪下，决定该怎么办。你以嘲弄般的安抚抚摸着${him}，然后抓住${his}痛苦不堪的阴茎，发出了一`);
			if (eventSlave.voice === 0) {
				r.push(`gaping, silent scream.`);
			} else {
				r.push(`little shriek.`);
			}
			if (eventSlave.toyHole === "dick" && (PC.preg === 0 || PC.vagina === 0)) {
				r.push(`你把这硕大的东西挪进自己的`);
				if (PC.preg === 0 && PC.vagina !== -1) {
					r.push(`pussy,`);
				} else {
					r.push(`asshole,`);
				}
				r.push(`在 ${he} 的同时，将一根手指顺着那庞然大物滑入`);
				if (eventSlave.voice === 0) {
					r.push(`moans with expectation,`);
				} else {
					r.push(`卑躬屈膝地乞求释放${his}，`);
				}
				r.push(`然后把松紧带弹开。你可以看着${his}的脸，当${he}涌入你的`);
				if (PC.preg === 0 && PC.vagina !== -1) {
					r.push(`womanhood`);
				} else {
					r.push(`bowels`);
				}
				r.push(`与精液一同，你的胃部逐渐隆起，因为${his}积攒的负荷倾泻而出。`);
				if (PC.vagina !== -1) {
					seX(eventSlave, "penetrative", PC, "vaginal");
				} else {
					seX(eventSlave, "penetrative", PC, "anal");
				}
				tryKnockMeUp(PC, 50, 0, eventSlave);
			} else {
				r.push(`你操控那巨大的东西进入奴隶自己被反复操弄的`);
				if (eventSlave.vagina > -1) {
					r.push(`pussy,`);
				} else {
					r.push(`asshole,`);
				}
				r.push(`然后随着${he}将手指与那庞然大物一起滑入`);
				if (eventSlave.voice === 0) {
					r.push(`cries desperately.`);
				} else {
					r.push(`卑微地乞求怜悯。`);
				}
				r.push(`弹开松紧带，你可以看着${his}的脸，而${he}涌满了${his}自己的`);
				if (eventSlave.vagina > -1) {
					r.push(`womanhood`);
				} else {
					r.push(`bowels`);
				}
				r.push(`with cum.`);
				if (canDoVaginal(eventSlave)) {
					seX(eventSlave, "vaginal", PC, "penetrative");
					tryKnockMeUp(eventSlave, 20, 0, eventSlave);
				} else {
					seX(eventSlave, "anal", PC, "penetrative");
					tryKnockMeUp(eventSlave, 20, 1, eventSlave);
				}
			}
			r.push(`精液加压使${him}几乎半硬起来，随着这种效果消退，${his}的阴茎再次滑出，释放出一股淫靡的精液洪流。${He}因过度刺激、解脱、疼痛和羞辱而哭喊，<span class="devotion inc">完全臣服地匍匐在你脚下</span>。`);
			eventSlave.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
