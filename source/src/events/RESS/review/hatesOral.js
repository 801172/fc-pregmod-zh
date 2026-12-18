App.Events.RESSHatesOral = class RESSHatesOral extends App.Events.BaseEvent { // Written by anon, coded by Boney M
	eventPrerequisites() {
		return [
			() => V.PC.dick !== 0,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion <= 50,
				s => s.sexualFlaw === "hates oral",
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`已经为你服务足够长的时间，知道对大多数奴隶来说，口交是日常生活中的常态，而且大多数奴隶不仅必须忍受精液，还必须喜欢它——或者至少能令人信服地假装享受。${He}的`
		);
		if (canSee(eventSlave)) {
			r.push(`见过精液溅在其他奴隶脸上，积聚在他们的嘴里，从他们的肛门滴落，然后被其他奴隶舔掉。`);
		} else if (canHear(eventSlave)) {
			r.push(`听到精液溅到其他奴隶脸上，听到他们嘴里发出的声音，从他们的肛门滴落，还有更多。`);
		} else {
			r.push(`曾在${his}的皮肤和${his}的嘴唇上感觉到精液，总是出于强迫或意外。`);
		}
		r.push(`从${eventSlave.slaveName}对这些行为的近期反应来看，${he}对口交整体感到非常厌恶，尤其是精液。从你的角度来看，这可能是${him}需要克服的缺陷，也可能是你可以利用的弱点。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}歇一歇，好让${his}的嗓子休息`, earn),
			new App.Events.Result(`试着用公开的轮番口交来强行突破${his}的口头抗拒`, brute),
			new App.Events.Result(`教导 ${him} 将精液视为一种奖励`, teach),
			(eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.belly < 1500 && eventSlave.weight < 130) /* won't work if too pregnant */
				? new App.Events.Result(`Make ${him} eat ${his} own cum`, own)
				: new App.Events.Result(),
		]);

		function earn() {
			r = [];
			r.push(`你告诉 ${him} ${he}'s a sex slave, and that ${he} 需要学习如何吸吮阴茎。`);
			if (!canTalk(eventSlave) && hasAnyArms(eventSlave)) {
				r.push(`${He} frantically begs with gestures, pleading`);
				if (hasBothLegs(eventSlave)) {
					r.push(`on ${his} knees.`);
				} else {
					r.push(`desperately.`);
				}
			} else if (!canTalk(eventSlave)) {
				r.push(`${He} frantically mouths pleas that you leave ${his} throat cock-free.`);
			} else {
				r.push(`${He} begs, "求求你了，${Master}，求你别强奸我的嘴，${Master}！"`);
			}
			r.push(`你装出考虑的样子，然后告诉 ${him} that if ${he}'s extra obedient, you might let ${him} earn a break for ${his} throat — for now.`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				r.push(`你告诉 ${him} to lie back and spread ${his} legs, because you're going to give ${him} 一场老派的传教士体位猛干。 ${He} does so with unusual obedience,`);
				if (eventSlave.belly >= 5000) {
					r.push(`${his} 双腿悬在沙发外，好让你以更好的角度 ${his} ${belly}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`belly`);
					}
					r.push(`in the way,`);
				}
				r.push(`and as you're giving ${him} 一场彻底的猛干，无论是出于解脱、感激，还是想好好表现一番, ${he} 似乎确实比平时更享受。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				r.push(`你告诉 ${him} to bend over and spread ${his} ass for you, because if ${he} 不想让你从一头进去，你就得从另一头进去。 ${He} 异常顺从地照做了，而当你`);
				if (eventSlave.anus === 1) {
					r.push(`gently but firmly pound ${his} still-tight ass`);
				} else if (eventSlave.anus === 2) {
					r.push(`pound away at ${his} well-used backdoor`);
				} else {
					r.push(`mercilessly jackhammer ${his} gaping hole`);
				}
				r.push(`${he} 主动试着配合你抽送的节奏。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`你告诉 ${him} that if ${he}'s going to hesitate to use ${his} mouth when`);
				if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
					r.push(`${he} 没有别的洞能取悦你`);
				} else if (!canDoAnal(eventSlave) && eventSlave.vagina === 0) {
					r.push(`${his} only available hole is still virgin`);
				} else if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
					r.push(`all ${his} other holes are still virgin`);
				} else if (eventSlave.anus === 0) {
					r.push(`${his} girly little butthole is still virgin`);
				}
				r.push(`${he}'s 将不得不找到一种极其彻底的方式来取悦阴茎，如果 ${he}'s going to earn ${his} throat a reprieve. ${He} looks`);
				if (eventSlave.intelligence+eventSlave.intelligenceImplant < -15) {
					r.push(`uncharacteristically`);
				}
				r.push(`思索了片刻，然后在你面前弯下腰，往 ${his} hand`);
				if (eventSlave.vagina === 0) {
					r.push(`and thoroughly coating ${his} inner thighs with ${his} saliva.`);
				} else {
					r.push(`and thoroughly coating the`);
					if (eventSlave.butt <= 2) {
						r.push(`crack of ${his} slender`);
					} else if (eventSlave.butt <= 4) {
						r.push(`crack of ${his} curvy`);
					} else if (eventSlave.butt <= 8) {
						r.push(`crack of ${his} huge`);
					} else if (eventSlave.butt <= 12) {
						r.push(`crevice of ${his} expansive`);
					} else if (eventSlave.butt <= 20) {
						r.push(`ravine of ${his} endless`);
					}
					r.push(`臀部。`);
				}
				r.push(`邀请之意显而易见，但为了确认无误 ${he} 恳求你与她一同满足 ${his}`);
				if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
					r.push(`chastity. You answer ${his} 用你的阴茎恳求着，虽然这不如偷占一个禁地之穴那般快感十足,`);
					if (eventSlave.vagina > -1) {
						r.push(`before long ${his}`);
						if (eventSlave.vagina === 0) {
							r.push(`virgin`);
						}
						r.push(`小穴开始分泌更多润滑液，并且 ${he} 开始随着你的挺动而喘息呻吟。`);
					} else {
						r.push(`${eventSlave.slaveName}'每当你的挺动狠狠撞上便颤抖不止 ${his} 肛门贞操实在是乐趣无穷。`);
					}
					r.push(`没过多久，你糊满 ${his} belt with your cum.`);
				} else if (!canDoAnal(eventSlave) && eventSlave.vagina === 0) {
					r.push(`virgin hole. You answer ${his} 用你的鸡巴哀求着，虽然不如刚被开苞的穴那么令人愉悦，但不久之后 ${his} 处女的骚穴开始分泌出额外的润滑，并且 ${he} starts to gasp and moan along with your thrusts. Before long, you plaster ${his} 仍未被开苞的穴里灌满你的精液。`);
				} else if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
					r.push(`virgin holes. You answer ${his} 用你的阴茎哀求着，虽然不如刚刚破处的穴那么令人愉悦,`);
					if (eventSlave.vagina === 0) {
						r.push(`before long ${his} 处女的骚穴开始分泌出额外的润滑，并且 ${he} 开始随着你的挺动而喘息呻吟。`);
					} else {
						r.push(`${eventSlave.slaveName}'颤抖着，每当你的抽插危险地接近插入时 ${his} 处女的屁股真是妙趣横生。`);
					}
					r.push(`没过多久，你糊满 ${his} 仍未被开苞的穴里灌满你的精液。`);
				} else if (eventSlave.anus === 0) {
					r.push(`virgin hole. You answer ${his} 用你的阴茎哀求着，虽然不如刚刚破处的穴那么令人愉悦, ${eventSlave.slaveName}'颤抖着，每当你的抽插危险地接近插入时 ${his} virgin ass is thoroughly entertaining. Before long, you plaster ${his} 仍未被开苞的穴里灌满你的精液。`);
				}
			}
			r.push(`完事后，你弯下腰，凑近低语 ${his} ear that if ${he} 只要露出任何叛逆的迹象，你就让这里的每一根鸡巴 ${V.arcologies[0].name} free access to ${his} 喉咙。 <span class="devotion inc">${He} has become more obedient,</span> 希望这能说服你不要把威胁付诸实施。`);
			eventSlave.devotion += 4;
			return r;
		}

		function brute() {
			r = [];
			r.push(`Simple problems require simple solutions — ${he}'会被操嘴直到 ${he} either gets over ${his} hang-ups about oral or learns to hide them. You drag the protesting ${eventSlave.slaveName} out in public, chain ${him} low so that ${his} mouth is available, and tell ${him} that ${he}'ll suck dicks until ${he} gets through five in a row without grimacing, gagging, or resisting. You have a comfortable chair brought out to you and settle in to watch the show.`);
			r.push(`${eventSlave.slaveName} tries, ${he} really does. But when word gets out as to the conditions of ${his} enslavement, ${his} 使用者会反常地乐于比平时更粗暴，以激起那种确切的反应 ${he}'s trying to avoid. By the third failed streak, you'已经开始对这场表演感到厌倦，但幸运的是，你在与那些已经被可怜的${eventSlave.slaveName}取悦过的人交谈中找到了乐趣。不久，更多椅子被搬了过来，在口交队列旁搭起了一个临时沙龙。到第六次连续失败时，一位有生意头脑的市民摆起了一个小酒吧，提供饮品。到第九次时，你've delegated watching ${eventSlave.slaveName} to your assistant. You personally break the eleventh streak after ${he} 达到四次，赢得了新结识的朋友们的一致赞誉，并为你的雄风干杯。`);
			r.push(`When the fourteenth streak is finally successful, there are serious talks about making these blowbang salons a regular occurrence and some backslapping directed towards you for your innovation in genteel hedonism. While you seriously doubt ${eventSlave.slaveName} enjoys oral sex any more than ${he} did at the start of the day, ${he}'s certainly <span class="skill inc">learned to keep ${his} feelings on the matter to ${himself}.</span> ${He} did, however, <span class="health dec">have quite a rough time</span>`);
			if (eventSlave.skill.oral <= 30) {
				r.push(`of it, though ${he} 确实学到了吸吮阴茎的一两招。`);
				slaveSkillIncrease('oral', eventSlave, 10);
			} else {
				r.push(`of it.`);
			}
			r.push(`And last of all, you and ${eventSlave.slaveName} did make <span class="reputation inc">quite a good impression</span> 不过今天，尽管原因大相径庭。`);
			eventSlave.sexualFlaw = "none";
			seX(eventSlave, "oral", "public", "penetrative", random(65, 80));
			repX(500, "event", eventSlave);
			healthDamage(eventSlave, 10);
			return r;
		}

		function teach() {
			r = [];
			r.push(`你把 ${eventSlave.slaveName} into your office and stand ${him} 在你的皮沙发前。 ${He}`);
			if (canSee(eventSlave)) {
				r.push(`eyes you`);
			} else if (canHear(eventSlave)) {
				r.push(`listens`);
			} else {
				r.push(`waits silently and`);
			}
			if (eventSlave.devotion < -20) {
				r.push(`suspiciously`);
			} else {
				r.push(`worriedly`);
			}
			r.push(`当你准备好一个子弹型振动器时。`);
			if (eventSlave.dick > 0) {
				r.push(`You secure the bullet to ${eventSlave.slaveName}'s frenulum.`);
			} else if (eventSlave.vagina === -1) {
				r.push(`You secure the bullet to ${his} perineum.`);
			} else {
				r.push(`You secure the bullet to ${eventSlave.slaveName}'s clit.`);
			}
			r.push(`你解释说，生态建筑会持续监测你的生命体征，并会利用它们来估算你的性兴奋程度; the system controls the bullet vibrator, which will emit stimulating vibrations scaled to your pleasure. The more pleasure you feel, the more pleasant the vibrations will be, though they will not bring ${him} to orgasm until you climax. To demonstrate, you give the head of your cock a quick squeeze. ${eventSlave.slaveName} squeals in surprise at the sudden stimulation as the bullets spring to life. You tell ${him} to get to work. Though timid at first, as ${he} proceeds to blow you, ${he} becomes more and more enthusiastic as ${his} own pleasure builds. It isn't long until ${he}'s ${canPenetrateThroat(V.PC) ? `deepthroating` : `sucking`} 你热情地……并乞求你射在里面 ${his} mouth. You make ${him} 再坚持一会儿，然后你就完成了这次训练,`);
			if (PC.balls >= 30) {
				r.push(`pumping cum into ${his} 胃里，直到它明显开始鼓起。`);
			} else if (PC.balls >= 14) {
				r.push(`pumping cum into ${his} 胃里，直到它几乎要反涌上来。`);
			} else if (PC.balls >= 9) {
				r.push(`cumming into ${his} mouth until it spurts from ${his} nose.`);
			} else {
				r.push(`filling ${his} mouth with your cum.`);
			}
			r.push(`${He} 也相继达到高潮，几乎融化成一滩颤抖的软泥瘫在你的地板上。`);
			if (eventSlave.dick > 0) {
				r.push(`${eventSlave.slaveName}'s cock oozes cum from ${his} intense orgasm, and you command ${him} 在之前把它从地板上清理干净 ${he} gets back to ${his} 职责。`);
			}
			if (random(1, 4) === 4) {
				r.push(`<span class="fetish gain">你已经成功地将精液与快感联系在 ${his} mind,</span> guaranteeing ${him} a confusing few days as ${he} tries to reconcile this with ${his} hatred of oral sex.`);
				eventSlave.fetish = "cumslut";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
			} else {
				r.push(`This has <span class="flaw break">broken ${him} of ${his} bad habits.</span>`);
				eventSlave.sexualFlaw = "none";
			}
			r.push(`This demonstration of your control over ${him} has <span class="devotion inc">worn down ${his} resistance to your commands.</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return r;
		}

		function own() {
			r = [];
			r.push(`你的精液训练策略有两个组成部分: 精液应该与快感联系在一起，而且精液不应该令人觉得恶心 ${eventSlave.slaveName}, because even ${eventSlave.slaveName} produces it. To drive home these lessons, you lead ${eventSlave.slaveName} to your office's leather couch, arranging ${his}`);
			if (eventSlave.height < 150) {
				r.push(`petite`);
			} else if (eventSlave.height < 160) {
				r.push(`short`);
			} else if (eventSlave.height >= 170) {
				r.push(`tall`);
			} else if (eventSlave.height >= 185) {
				r.push(`very tall`);
			}
			r.push(`form upside down with ${his} head on the cushion, ${his} back on the backrest, and ${his}`);
			if (hasBothLegs(eventSlave)) {
				r.push(`legs`);
			} else {
				r.push(`ass`);
			}
			r.push(`in the air. In this position, ${his}`);
			if (eventSlave.dick > 10) {
				r.push(`obscene`);
			} else if (eventSlave.dick > 9) {
				r.push(`inhuman`);
			} else if (eventSlave.dick > 8) {
				r.push(`monstrous`);
			} else if (eventSlave.dick > 7) {
				r.push(`imposing`);
			} else if (eventSlave.dick > 6) {
				r.push(`massive`);
			} else if (eventSlave.dick > 5) {
				r.push(`gigantic`);
			} else if (eventSlave.dick > 4) {
				r.push(`huge`);
			} else if (eventSlave.dick > 3) {
				r.push(`large`);
			} else if (eventSlave.dick > 2) {
				r.push(`average`);
			} else if (eventSlave.dick > 1) {
				r.push(`small`);
			} else if (eventSlave.dick > 0) {
				r.push(`tiny`);
			}
			r.push(`cock`);
			if (eventSlave.belly >= 100 || eventSlave.weight > 30) {
				r.push(`rests over ${his}`);
				if (eventSlave.pregKnown === 1) {
					r.push(`early pregnancy`);
				} else {
					r.push(`belly`);
				}
				r.push(`and`);
			}
			r.push(`hangs directly over ${his} anxious face.`);
			if ((eventSlave.aphrodisiacs > 0) || eventSlave.inflationType === "aphrodisiac") {
				r.push(`The aphrodisiacs in ${his} system already have ${him} so aroused ${he}'s already dripping precum; as you approach ${his} 沙发上脆弱的身躯，一滴落在 ${his} chin.`);
			} else if (eventSlave.prostate > 1) {
				r.push(`${His} overactive prostate has ${him} steadily dripping precum; as you approach ${his} 沙发上脆弱的身躯，一滴落在 ${his} chin.`);
			} else {
				r.push(`You sit next to ${his} vulnerable form on the couch as ${he} 满怀期待地看着你。`);
			}
			r.push(`你`);
			if (canDoAnal(eventSlave)) {
				if (eventSlave.anus > 2) {
					r.push(`insert a wide vibrating plug into ${his} gaping anus,`);
				} else if (eventSlave.anus > 1) {
					r.push(`insert a big vibrating plug into ${his} ass,`);
				} else if (eventSlave.anus > 0) {
					r.push(`insert a vibrating plug into ${his} tight ass,`);
				} else {
					r.push(`将一颗子弹振动器放在……的褶皱处 ${his} virgin anus,`);
				}
			} else {
				r.push(`strap a strong vibrator to ${his} anal chastity,`);
			}
			r.push(`secure a bullet vibrator ${his} 颤抖的会阴，另一个放在……的根部 ${his} dick, and set them all to gradually increase the strength of their vibrations. In no time at all ${he} releases a`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`squirt of ejaculate from ${his} cock cage,`);
			} else if (eventSlave.balls > 0) {
				r.push(`torrent of thick, white semen,`);
			} else if (eventSlave.prostate > 2) {
				r.push(`torrent of nearly clear, watery ejaculate,`);
			} else if (eventSlave.prostate === 0) {
				r.push(`pathetic dribble of semen,`);
			} else {
				r.push(`pathetic dribble of watery ejaculate,`);
			}
			r.push(`all of which lands right on ${his} outstretched tongue and pools in ${his} throat. You nudge ${his} chin to make ${him} close ${his} mouth and swallow. After a week of such treatment, ${he} <span class="fetish gain">acquires a taste for semen.</span>`);
			eventSlave.fetish = "cumslut";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 10;
			eventSlave.devotion += 4;
			return r;
		}
	}
};
