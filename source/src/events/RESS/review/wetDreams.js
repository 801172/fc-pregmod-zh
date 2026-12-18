App.Events.RESSWetDreams = class RESSWetDreams extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.seeAge === 1,
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				(s) => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				(s) => s.actualAge < 18,
				(s) => s.devotion > 20,
				canPenetrate,
				(s) => s.balls > 0,
				(s) => s.pubertyXY === 0,
				(s) => (s.physicalAge + s.birthWeek / 52 >= s.pubertyAgeXY - 0.5),

			]
		];
	}

	get weight() {
		return 10;
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {
			He, His,
			he, his, him, hers, himself, woman, girl
		} = getPronouns(slave);
		let r = [];
		const {title: Master} = getEnunciation(slave);
		const belly = bellyAdjective(slave);
		const {say} = getEnunciation(slave);

		App.Events.drawEventArt(node, slave);
		App.Events.addParagraph(node, [
			App.UI.DOM.slaveDescriptionDialog(slave),
			`清晨出现在你办公室门口，在进门之前犹豫不决。你问${he}为什么来见你，${he}小心翼翼地向你的办公桌走来。`
		]);

		if (canTalk(slave)) {
			r.push(
				Spoken(slave, `“对不起，${Master}，”`),
				`${he}抱歉地${say}。`,
				Spoken(slave, `"我晚上总是尿床，而且感觉还特别舒服。"`)
			);
		} else {
			r.push(`${He}用手势指向${his}的胯部，并解释说${he}不小心开始尿${his}的床了。`);
		}
		r.push(`你检查${his}的记录，寻找可能导致这种烦扰的健康问题，这时你恍然大悟。${slave.slaveName}很可能正在变得有生育能力，而现在正是巩固${his}性取向的完美时机。`);
		slave.pubertyXY = 1;
		App.Events.addParagraph(node, r);


		const choices = [];
		choices.push(new App.Events.Result(`解释 ${he} 只是正在长大`, justGrowing));
		choices.push(new App.Events.Result(`教${him} ${his} 的位置`, teachHisPlace, (slave.vagina === 0) ? `此选项将夺走${his}的童贞` : null));
		if (V.PC.vagina > 0) {
			choices.push(new App.Events.Result(`让我教你怎么用它`, howToUse, `此选项会穿透你`));
		}
		choices.push(new App.Events.Result(`告诉${him}没关系，${he}不会用它`, noMatter, (slave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null));
		if (V.seeExtreme === 1 && slave.indentureRestrictions <= 0) {
			choices.push(new App.Events.Result(`阉割${him}，使${him}再次阳痿`, geld));
		}

		App.Events.addResponses(node, choices);

		/** @returns {DocumentFragment} */
		function justGrowing() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你告诉${him}，${his}的身体正在准备获得让女孩受孕的能力，而夜里发生的事是所有男孩都会经历的。不过身为奴隶，${he}应该觉得${himself}很幸运，还能被允许保留${his}男性生殖器。`);
			if (canTalk(slave)) {
				r.push(
					Spoken(slave, `"我——我现在能让女孩怀孕了？${Master}，那意——意味着我得更加小心了。"`),
					`${He} trails off.`
				);
			} else {
				r.push(`${He}把${his}双手放到${his}逐渐勃起的阴茎上，顶端形成了一滴前液。${He}抚摸着${himself}，同时${he}思索着${his}新的生殖能力。`);
			}
			r.push(`你告诉${him}管好${his}的阴茎，否则可能会失去它，然后继续念出${him}将会发生的其他各种变化。${slave.slaveName} <span class="trust inc">感激</span>你花时间解释${his}正在发育的身体。`);
			slave.trust += 5;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function teachHisPlace() {
			const frag = new DocumentFragment();
			let r = [];
			if (V.PC.dick === 0) {
				r.push(`你告诉${him}，${he}刚刚成为有生育能力的${woman}，因此，${he}需要学会明白，你是${his}生活中的主导力量。`);
				if (canTalk(slave)) {
					r.push(Spoken(slave, `"那是什么意思，${Master}？"`));
				} else {
					r.push(`${His} 表情转为困惑。`);
				}
				r.push(`你迅速上前抓住${him}，迫使${his}`);
				if (slave.belly >= 1500) {
					if (slave.bellyPreg >= 1500) {
						r.push(`gravid`);
					} else {
						r.push(`distended`);
					}
				}
				r.push(`身体仰面放到沙发上。${He}`);
				if (canSee(slave)) {
					r.push(`watches you carefully`);
				} else if (canHear(slave)) {
					r.push(`听你的动静`);
				} else {
					r.push(`waits with trepidation`);
				}
				r.push(`当你仔细观察 ${his} 全部竖起时`);
				if (slave.dick === 1) {
					r.push(`tiny dick.`);
				} else if (slave.dick === 2) {
					r.push(`cute dick.`);
				} else if (slave.dick === 3) {
					r.push(`鸡巴。`);
				} else if (slave.dick === 4) {
					r.push(`big dick.`);
				} else if (slave.dick === 5) {
					r.push(`impressive dick.`);
				} else if (slave.dick === 6) {
					r.push(`huge dick.`);
				} else if (slave.dick === 7) {
					r.push(`gigantic dick`);
				} else if (slave.dick === 8) {
					r.push(`titanic dick`);
				} else if (slave.dick === 9) {
					r.push(`absurd dick`);
				} else if (slave.dick === 10) {
					r.push(`inhuman dick`);
				} else {
					r.push(`hypertrophied dick`);
				}
				r.push(`你跨坐在${his}身上，把${him}按回去`);
				if (slave.belly >= 1500) {
					r.push(belly);
					if (slave.bellyPreg >= 1500) {
						r.push(`pregnant`);
					}
					r.push(`belly`);
				} else if (slave.boobs > 2000) {
					r.push(`huge tits`);
				} else {
					r.push(`chest`);
				}
				r.push(`将你渐渐湿润的屄压在${girl}的脸上。你向前倾身，挑逗${his}抽动的阴茎，同时在${his}脸上磨蹭。当${he}开始因情欲而呻吟时，你迅速绑住${his}阴茎的根部，不让${his}释放。你把屄在${his}脸上磨蹭，告诉${him}，在这里高潮的人是你，不是${him}。直到你让${him}认清${his}的位置、用自己的淫水浸湿${his}的脸后，你才松开${his}的阴茎，向后仰身避开即将喷出的东西。仅仅解开束缚就足以让${him}到达高潮，喷满${his}`);
				if (slave.bellyPreg >= 1500) {
					r.push(`pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`in ${his} virile sperm. You turn around and order the exhausted ${girl} to clean ${himself} up and go back to ${his} assignment; ${he} <span class="devotion inc">complies meekly,</span> 明白拥有强健的阴茎在……毫无意义 ${his} position.`);
				if (slave.fetish === Fetish.NONE) { // TODO: was coral, should probably be fetish gain.
					r.push(`下次${he}走过你的办公室时，你不禁注意到${he}身上那逐渐勃起的阴茎。<span class="fetish dec"> 你展现出的支配姿态让${him}渴望被支配。</span>`);
					slave.fetish = "submissive";
					slave.fetishStrength = 10;
				}
				slave.devotion += 5;
			} else {
				r.push(`你告诉${him}，${he}刚刚成为有生育能力的${woman}，因此，${he}需要学会明白，你是${his}生活中的主导力量。`);
				if (canTalk(slave)) {
					r.push(Spoken(slave, `"那是什么意思，${Master}？"`));
				} else {
					r.push(`${His} 表情转为困惑。`);
				}
				r.push(`你迅速上前抓住${him}，迫使${his}`);
				if (slave.belly >= 1500) {
					if (slave.bellyPreg >= 1500) {
						r.push(`gravid`);
					} else {
						r.push(`distended`);
					}
				}
				r.push(`身体面朝下趴到沙发上${(slave.belly >= 100000) ? ` as best you can` : ``}. ${He}`);
				if (canSee(slave)) {
					r.push(`watches you carefully`);
				} else {
					r.push(`听你的动静`);
				}
				r.push(`当你仔细观察 ${his} 全部竖起时`);
				if (slave.dick === 1) {
					r.push(`tiny dick.`);
				} else if (slave.dick === 2) {
					r.push(`cute dick.`);
				} else if (slave.dick === 3) {
					r.push(`鸡巴。`);
				} else if (slave.dick === 4) {
					r.push(`big dick.`);
				} else if (slave.dick === 5) {
					r.push(`impressive dick.`);
				} else if (slave.dick === 6) {
					r.push(`huge dick.`);
				} else if (slave.dick === 7) {
					r.push(`gigantic dick`);
				} else if (slave.dick === 8) {
					r.push(`titanic dick`);
				} else if (slave.dick === 9) {
					r.push(`absurd dick`);
				} else if (slave.dick === 10) {
					r.push(`inhuman dick`);
				} else {
					r.push(`hypertrophied dick`);
				}
				r.push(`你骑上 ${his} 时，把 ${his} 的脸按进靠垫里`);
				if (slave.butt > 6) {
					r.push(`ridiculous`);
				} else if (slave.butt > 5) {
					r.push(`gigantic`);
				} else if (slave.butt > 4) {
					r.push(`enormous`);
				} else if (slave.butt > 3) {
					r.push(`huge`);
				} else if (slave.butt > 2) {
					r.push(`big`);
				} else if (slave.butt > 1) {
					r.push(`plump`);
				} else if (slave.butt > 0) {
					r.push(`small`);
				} else {
					r.push(`flat`);
				}
				r.push(`臀部，让你的阴茎深深插入 ${his}`);
				if (slave.anus === 0) {
					r.push(`virgin`);
				}
				r.push(`肛阴道。你向前倾身，用手抚摸着 ${his} 的乳头`);
				if (slave.belly >= 5000) {
					r.push(`and ${belly}`);
					if (slave.belly >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`belly`);
				}
				r.push(`当你动手挑逗${his}硬挺的阴茎时。你的阴茎插在${his}的屁股里，手又握着${his}的阴茎，${he}迅速逼近${his}的高潮。你迅速绑住${his}阴茎的根部，不让${his}释放，惹得憋闷已久的${girl}发出一声长长的呻吟。你开始用力抽插，告诉${him}，在这里高潮的人是你，不是${him}。直到你让${him}认清${his}的位置、用自己的精液灌满${his}的屁眼后，你才允许${his}释放。仅仅解开束缚就足以让${him}到达高潮，喷满坐垫`);
				if (slave.belly >= 5000) {
					r.push(`以及 ${his} ${belly} 的底部`);
					if (slave.belly >= 3000) {
						r.push(`pregnant`);
					}
					r.push(`belly`);
				}
				r.push(`in ${his} virile sperm. You dismount and order the exhausted ${girl} to clean ${himself} 并在回到……之前把沙发…… ${his} assignment; ${he} <span class="devotion inc">complies meekly,</span> 明白拥有强健的阴茎在……毫无意义 ${his} position.`);
				if (slave.fetish === Fetish.NONE) {
					r.push(`下次${he}走过你的办公室时，你不禁注意到${he}身上那逐渐勃起的阴茎。<span class="fetish gain">你展现出的支配姿态让${him}渴望被支配。</span>`);
					slave.fetish = "submissive";
					slave.fetishStrength = 10;
				}
				slave.devotion += 5;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function howToUse() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你告诉${him}，${he}刚刚开始成为一位有生育能力的${woman}，因此，${he}需要学会如何取悦${his}的伴侣。`);
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"那是什么意思，${Master}？"`));
			} else {
				r.push(`${His} 表情转为困惑。`);
			}
			r.push(`你迅速上前抓住${him}，迫使${his}`);
			if (slave.belly >= 1500) {
				if (slave.bellyPreg >= 1500) {
					r.push(`gravid`);
				} else {
					r.push(`distended`);
				}
			}
			r.push(`身体仰面放到沙发上。${He}`);
			if (canSee(slave)) {
				r.push(`watches you carefully`);
			} else if (canHear(slave)) {
				r.push(`听你的动静`);
			} else {
				r.push(`waits with trepidation`);
			}
			r.push(`当你仔细观察 ${his} 全部竖起时`);
			if (slave.dick === 1) {
				r.push(`tiny dick.`);
			} else if (slave.dick === 2) {
				r.push(`cute dick.`);
			} else if (slave.dick === 3) {
				r.push(`鸡巴。`);
			} else if (slave.dick === 4) {
				r.push(`big dick.`);
			} else if (slave.dick === 5) {
				r.push(`impressive dick.`);
			} else if (slave.dick === 6) {
				r.push(`huge dick.`);
			} else if (slave.dick === 7) {
				r.push(`gigantic dick.`);
			} else if (slave.dick === 8) {
				r.push(`titanic dick.`);
			} else if (slave.dick === 9) {
				r.push(`absurd dick.`);
			} else if (slave.dick === 10) {
				r.push(`inhuman dick.`);
			} else {
				r.push(`hypertrophied dick.`);
			}
			r.push(`你把 ${him} 按下去，跨坐在 ${his} 的阳具上，对准后缓缓压下。`);
			if (V.PC.belly >= 1500) {
				r.push(`你怀孕的身体直到${he}愉悦地贯穿你。`);
			} else {
				r.push(`把自己套上${his}渴求的阴茎。`);
			}
			r.push(`你缓慢地骑着${his}的阴茎，指导${him}如何正确地挺入你体内，以及如何稳稳地支撑你的体重。等${he}掌握了要领，你便起身下来，躺在沙发上，双腿分开，示意${him}进入你体内。${He}小心翼翼地插入${his}的阴茎`);
			if (slave.belly >= 100000) {
				r.push(`与此同时，你尽力应付${his} ${belly}的胃`);
			}
			r.push(`然后开始抽送，起初很慢，随后掌握了节奏便加快${(V.PC.dick !== 0)? `, 你自己那根被冷落已久的阴茎也跟着晃动 ${his} thrusts` : ``}。一旦你感觉到 ${his} 开始绷紧，你`);
			if (V.PC.pregKnown === 1) {
				r.push(`告诉${him}你可以在你体内射精，你已经怀孕了。`);
			} else {
				r.push(`命令${him}撤离。`);
			}
			r.push(`穷人${girl}沉迷于${his}的欲望，${he}无法停止插入。在你纠正这一切之前，${he}将你推向高潮，并深入你体内`);
			if (V.PC.dick !== 0) {
				r.push(`并喷出自己的精液`);
				if (V.PC.belly >= 5000 && slave.belly >= 5000) {
					r.push(`进入你们肿胀身体之间狭窄的空间。`);
				} else if (slave.belly >= 100000) {
					r.push(`横过你的腹部以及 ${hers} 的下侧。`);
				} else {
					r.push(`across ${his} 胸口。`);
				}
			}
			r.push(`${He}小心翼翼地从你体内抽出${himself}，为失控而<span class="devotion inc">怯生生地</span>道歉，然后依偎到你身旁。第一次射在${his}${getWrittenTitle(slave)}的阴道里，作为${his}的第一次，与你建立了<span class="trust inc">特殊的羁绊</span>。`);

			if (V.PC.preg === 0 && V.PC.pregWeek === 0 && V.PC.contraceptives === 0) {
				r.push(`你现在没有服用避孕药；${his}的第一次可能比${he}意识到的更容易受孕。`);
			}
			slave.devotion += 10;
			slave.trust += 20;
			seX(slave, "penetrative", V.PC, "vaginal");
			tryKnockMeUp(V.PC, 60, 0, slave);

			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function noMatter() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你迅速取出一个贞操笼，将它锁在${him}身上。${He}倒吸一口气，因为${he}感到它紧紧箍住${his}勃起中的阴茎。你解释说${he}刚刚具备生育能力，因此将被限制，直到你的想法有所改变。`);
			if (canTalk(slave)) {
				r.push(Spoken(slave, `"你不想让我用我的 penis，${Master}？"`));
			} else {
				r.push(`${He}用手抚过${his}被锁住的阴茎。`);
			}
			r.push(`你把${him}带到沙发旁，让${him}坐在你腿上，戏谑地称${him}为屁股荡妇。你时不时用一根手指在${his}的贞操笼周围轻划，折磨${his}的鸡巴和睾丸，但只有当这个可怜过度兴奋的奴隶`);
			if (canTalk(slave)) {
				r.push(
					`begs,`,
					Spoken(slave, `"我再也受不了了，${Master}！请 fucking 我！"`)
				);
			} else {
				r.push(`开始用可怜的手势卑微地恳求你插入${him}。`);
			}
			r.push(`你窃笑着，但提醒 ${him}，${he} 对 ${his} 的释放没有发言权。你摆好位置，插入了你的`);
			if (V.PC.dick === 0) {
				r.push(`strap-on`);
			} else {
				r.push(`cock`);
			}
			r.push(`抬起 ${his} 的屁股，开始缓慢地与 ${him} 发生关系，确保刺激 ${his} 的前列腺。当 ${he} 最终达到高潮时`);
			if (V.PC.dick === 0) {
				r.push(`${his} unabashed enjoyment`);
			} else {
				r.push(`${his} 括约肌痉挛的力度`);
			}
			r.push(`sends you over as well. ${He}'s left in a confused haze; ${his} body tells ${him} to fuck, but you tell ${him} to get fucked. ${He} <span class="hotpink">sides with your decision</span> 并发誓要成为替你承受阴茎的那个人。`);
			if (slave.fetish === Fetish.NONE) {
				r.push(`<span class="fetish dec">克服了${his}想通过肛交成为父亲的欲望，导致${him}成为了一个屁股奴隶。</span>`);
				slave.fetish = "buttslut";
				slave.fetishStrength = 10;
			}
			slave.devotion += 5;
			slave.chastityPenis = 1;
			r.push(VCheck.Anal(slave, 1));

			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {string} */
		function geld() {
			slave.balls = 0;
			slave.trust -= 20;
			surgeryDamage(slave, 10);
			return `你直截了当地告诉${him}，${he}正变得精力旺盛，而这是你绝不允许在你有生育能力的奴隶中肆意妄为的。你把${him}拖到偏僻的手术室，把${him}面朝下绑住，${his}双腿分开${(slave.belly >= 5000) ? `${his} ${belly} rounded belly forcing ${his} rear into the air` : ``}。${He} 不明白发生了什么，因为麻醉完全剥夺了 ${him} 的任何感觉。${He} 因<span class="health dec">手术恢复</span>而昏沉困倦，过了好一会儿 ${him} 才弄明白发生了什么。当 ${he} 终于明白时，${his} 可怜的头脑几乎无法接受所发生之事的<span class="trust dec">恐怖</span>。${He} 惊恐万分，麻木地继续着。`;
		}
	}
};
