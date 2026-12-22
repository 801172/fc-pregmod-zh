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
			`已经为你服务足够长的时间，知道对大多数奴隶来说，口交是日常生活中的常态，而且大多数奴隶不仅必须忍受精液灌入咽喉、流满嘴角，甚至要吞咽下去，还必须喜欢这种黏腻的液体——或者至少能令人信服地假装享受，发出满足的呻吟，用舌头去舔舐那些喷溅而出的精液，直到每一滴都被舔净。${He}的`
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
				? new App.Events.Result(`让${him}吃下${his}自己的精液`, own)
				: new App.Events.Result(),
		]);

		function earn() {
			r = [];
			r.push(`你告诉 ${him} ${he}是个性奴，而且那${he} 需要学习如何吸吮阴茎。`);
			if (!canTalk(eventSlave) && hasAnyArms(eventSlave)) {
				r.push(`${He} 用手势疯狂地乞求，苦苦哀求`);
				if (hasBothLegs(eventSlave)) {
					r.push(`在${his}的膝盖上。`);
				} else {
					r.push(`desperately.`);
				}
			} else if (!canTalk(eventSlave)) {
				r.push(`${He} 疯狂地用口型恳求你把 ${his} 的喉咙从鸡巴中解放出来。`);
			} else {
				r.push(`${He} begs, "求求你了，${Master}，求你别强奸我的嘴，${Master}！"`);
			}
			r.push(`你装出考虑的样子，然后告诉 ${him} that if ${he}'s extra obedient, you might let ${him} earn a break for ${his}喉咙——暂时如此。`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				r.push(`你告诉 ${him} 仰面躺下并张开 ${his} 腿，因为你将要给予 ${him} 一场老派的传教士体位猛干。 ${He} 以异常的服从态度这样做，`);
				if (eventSlave.belly >= 5000) {
					r.push(`${his} 双腿悬在沙发外，好让你以更好的角度 ${his} ${belly}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`belly`);
					}
					r.push(`在方式上,`);
				}
				r.push(`and as you're giving ${him} 一场彻底的猛干，无论是出于解脱、感激，还是想好好表现一番, ${he} 似乎确实比平时更享受。`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				r.push(`你告诉 ${him} to bend over and spread ${his} ass for you, because if ${he} 不想让你从一头进去，你就得从另一头进去。 ${He} 异常顺从地照做了，而当你`);
				if (eventSlave.anus === 1) {
					r.push(`温柔而坚定地抽插 ${his} 依旧紧致的屁股`);
				} else if (eventSlave.anus === 2) {
					r.push(`猛烈地击打${his}已被使用过的后门`);
				} else {
					r.push(`无情地用冲击锤击打${his}张开的洞口`);
				}
				r.push(`${he} 主动试着配合你抽送的节奏。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`你告诉 ${him} that if ${he}'s going to hesitate to use ${his}嘴当`);
				if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
					r.push(`${he} 没有别的洞能取悦你`);
				} else if (!canDoAnal(eventSlave) && eventSlave.vagina === 0) {
					r.push(`${his} 唯一可用的洞还是处女`);
				} else if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
					r.push(`${his} 其他所有的洞都还是处女`);
				} else if (eventSlave.anus === 0) {
					r.push(`${his} 那少女般的小屁眼仍是处子之身`);
				}
				r.push(`${he}'s 将不得不找到一种极其彻底的方式来取悦阴茎，如果 ${he}'s going to earn ${his} throat a reprieve. ${He}看起来`);
				if (eventSlave.intelligence+eventSlave.intelligenceImplant < -15) {
					r.push(`uncharacteristically`);
				}
				r.push(`思索了片刻，然后在你面前弯下腰，往 ${his} hand`);
				if (eventSlave.vagina === 0) {
					r.push(`并彻底地用${his}的唾液涂满${his}的大腿内侧。`);
				} else {
					r.push(`并彻底涂抹`);
					if (eventSlave.butt <= 2) {
						r.push(`${his}纤细的臀裂`);
					} else if (eventSlave.butt <= 4) {
						r.push(`${his}的裂缝，曲线优美`);
					} else if (eventSlave.butt <= 8) {
						r.push(`${his}的裂缝，巨大无比`);
					} else if (eventSlave.butt <= 12) {
						r.push(`${his}的裂隙，广阔无边`);
					} else if (eventSlave.butt <= 20) {
						r.push(`${his}的峡谷，无尽绵延`);
					}
					r.push(`臀部。`);
				}
				r.push(`邀请之意显而易见，但为了确认无误 ${he} 恳求你与她一同满足 ${his}`);
				if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
					r.push(`贞洁。你回答${his} 用你的阴茎恳求着，虽然这不如偷占一个禁地之穴那般快感十足,`);
					if (eventSlave.vagina > -1) {
						r.push(`不久之后${his}`);
						if (eventSlave.vagina === 0) {
							r.push(`virgin`);
						}
						r.push(`小穴开始分泌更多润滑液，并且 ${he} 开始随着你的挺动而喘息呻吟。`);
					} else {
						r.push(`${eventSlave.slaveName}'每当你的挺动狠狠撞上便颤抖不止 ${his} 肛门贞操实在是乐趣无穷。`);
					}
					r.push(`没过多久，你糊满 ${his}用你的精液涂抹皮带。`);
				} else if (!canDoAnal(eventSlave) && eventSlave.vagina === 0) {
					r.push(`处女穴。你回答${his} 用你的鸡巴哀求着，虽然不如刚被开苞的穴那么令人愉悦，但不久之后 ${his} 处女的骚穴开始分泌出额外的润滑，并且 ${he} starts to gasp and moan along with your thrusts. Before long, you plaster ${his} 仍未被开苞的穴里灌满你的精液。`);
				} else if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
					r.push(`处女的穴。你用你的阴茎哀求着${his}，虽然不如刚刚破处的穴那么令人愉悦,`);
					if (eventSlave.vagina === 0) {
						r.push(`不久之后${his}，处女的骚穴开始分泌出额外的润滑，并且${he}开始随着你的挺动而喘息呻吟。`);
					} else {
						r.push(`${eventSlave.slaveName}'颤抖着，每当你的抽插危险地接近插入时 ${his} 处女的屁股真是妙趣横生。`);
					}
					r.push(`没过多久，你糊满 ${his} 仍未被开苞的穴里灌满你的精液。`);
				} else if (eventSlave.anus === 0) {
					r.push(`处女的穴。你用你的阴茎哀求着${his}，虽然不如刚刚破处的穴那么令人愉悦，${eventSlave.slaveName}颤抖着，每当你的抽插危险地接近插入时${his}，处女的屁股非常令人着迷。不久之后，你将${his}仍未被开苞的穴里灌满你的精液。`);
				}
			}
			r.push(`完事后，你弯下腰，凑近低语${his}耳畔，如果${he}只要露出任何叛逆的迹象，你就让这里的每一根鸡巴${V.arcologies[0].name}自由地进入${his}喉咙。<span class="devotion inc">${He}已经变得更加顺从，</span>希望这能说服你不要把威胁付诸实施。`);
			eventSlave.devotion += 4;
			return r;
		}

		function brute() {
			r = [];
			r.push(`简单的问题需要简单的解决方案 — ${he}'会被操嘴直到 ${he} 要么克服 ${his} 对口交的顾虑，要么学会隐藏它们。你把抗议的 ${eventSlave.slaveName} 拖到公共场所，把 ${him} 绑在低位，让 ${his} 的嘴露出来，然后告诉 ${him} that ${he} 会一直吸 dick，直到 ${he} 连续完成五次而不皱眉、不干呕、不抗拒。你让人搬来一把舒适的椅子，坐下来观看表演。`);
			r.push(`${eventSlave.slaveName}尝试了，${he}真的尝试了。但当${his}被奴役的条件被传开后，${his}的使用者会异常地比平时更粗暴，以激起${he}试图避免的那确切的反应。到第三次失败的连续表现时，你已经开始对这场表演感到厌倦，但幸运的是，你在与那些已经被可怜的${eventSlave.slaveName}与取悦过的人交谈中找到了乐趣。不久，更多的椅子被搬了过来，在口交队列旁搭起了一个临时沙龙。到第六次连续失败时，一位有生意头脑的市民摆起了一个小酒吧，提供饮品。到第九次时，你've delegated watching ${eventSlave.slaveName} to your assistant. 你亲自在${he}达到四次后打破了第十一连败，赢得了新结识的朋友们的一致赞誉，并为你的雄风干杯。`);
			r.push(`当第十四连击终于成功时，人们开始认真讨论把这些群口沙龙办成常规活动，并且因你在文雅享乐主义上的创新而拍着你的背称赞你。虽然你严重怀疑 ${eventSlave.slaveName} 是否比 ${he} 在一天开始时更享受口交，但 ${he} 确实 <span class="skill inc">学会了对这件事将 ${his} 的感受藏在 ${himself}。</span> 不过，${He} 确实 <span class="health dec">度过了相当艰难的时光</span>`);
			if (eventSlave.skill.oral <= 30) {
				r.push(`它的，尽管 ${he} 确实学到了吸吮阴茎的一两招。`);
				slaveSkillIncrease('oral', eventSlave, 10);
			} else {
				r.push(`它的样子。`);
			}
			r.push(`最后，你和 ${eventSlave.slaveName} did make <span class="reputation inc">quite a good impression</span> 不过今天，尽管原因大相径庭。`);
			eventSlave.sexualFlaw = "none";
			seX(eventSlave, "oral", "public", "penetrative", random(65, 80));
			repX(500, "event", eventSlave);
			healthDamage(eventSlave, 10);
			return r;
		}

		function teach() {
			r = [];
			r.push(`你把 ${eventSlave.slaveName} 带进你的办公室，并站在 ${him} 你的皮沙发前。 ${He}`);
			if (canSee(eventSlave)) {
				r.push(`注视着你`);
			} else if (canHear(eventSlave)) {
				r.push(`listens`);
			} else {
				r.push(`静静地等待着你`);
			}
			if (eventSlave.devotion < -20) {
				r.push(`suspiciously`);
			} else {
				r.push(`worriedly`);
			}
			r.push(`当你准备好一个子弹型振动器时。`);
			if (eventSlave.dick > 0) {
				r.push(`你把子弹形振动器固定在 ${eventSlave.slaveName} 的系带上。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`你把子弹形振动器固定在 ${his} 的会阴上。`);
			} else {
				r.push(`你把子弹形振动器固定在 ${eventSlave.slaveName} 的阴蒂上。`);
			}
			r.push(`你解释说，生态建筑会持续监测你的生命体征，并会利用它们来估算你的性兴奋程度; the system controls the bullet vibrator, which will emit stimulating vibrations scaled to your pleasure. The more pleasure you feel, the more pleasant the vibrations will be, though they will not bring ${him} 一直到你高潮。为了演示，你快速挤压一下你阴茎的头部。 ${eventSlave.slaveName} 因突然的刺激而惊讶地发出一声尖叫，子弹随即活跃起来。你告诉 ${him} 开始工作。虽然一开始有些胆怯，但随着 ${he} 开始为你口交，${he} 越来越兴奋，因为 ${his} 自己的快感逐渐增强。不久之后，${he}'s ${canPenetrateThroat(V.PC) ? `deepthroating` : `sucking`} 你热情地……并乞求你射在里面 ${his} 嘴里。你让 ${him} 再坚持一会儿，然后你就完成了这次训练,`);
			if (PC.balls >= 30) {
				r.push(` 把精液泵入 ${his} 胃里，直到它明显开始鼓起。`);
			} else if (PC.balls >= 14) {
				r.push(`往${his}的胃里泵入精液，直到它几乎要反涌上来。`);
			} else if (PC.balls >= 9) {
				r.push(`射进 ${his} 的嘴里，直到精液从 ${his} 的鼻子中喷出。`);
			} else {
				r.push(`用你的精液灌满 ${his} 的嘴。`);
			}
			r.push(`${He} 也相继达到高潮，几乎融化成一滩颤抖的软泥瘫在你的地板上。`);
			if (eventSlave.dick > 0) {
				r.push(`${eventSlave.slaveName}的阴茎因${his}强烈的高潮而渗出精液，你命令${him}在${he}回来履行${his}职责之前把它从地板上清理干净。`);
			}
			if (random(1, 4) === 4) {
				r.push(`<span class="fetish gain">你已经成功地将精液与快感联系在${his}的脑海里，</span>保证${him}在接下来的几天里会感到困惑，因为${he}试图将这一点与${his}对口交的厌恶联系起来。`);
				eventSlave.fetish = "cumslut";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
			} else {
				r.push(`这 <span class="flaw break">打破了 ${him} 个 ${his} 坏习惯。</span>`);
				eventSlave.sexualFlaw = "none";
			}
			r.push(`你展现出对 ${him} 的控制，这 <span class="devotion inc">削弱了 ${his} 对你命令的抵抗。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return r;
		}

		function own() {
			r = [];
			r.push(`你的精液训练策略有两个组成部分：精液应该与快感联系在一起，而且精液不应该令人觉得恶心${eventSlave.slaveName}，因为即使${eventSlave.slaveName}也会产生它。为了加深这些教训，你带领${eventSlave.slaveName}来到办公室的皮革沙发前，安排${his}`);
			if (eventSlave.height < 150) {
				r.push(`petite`);
			} else if (eventSlave.height < 160) {
				r.push(`short`);
			} else if (eventSlave.height >= 170) {
				r.push(`tall`);
			} else if (eventSlave.height >= 185) {
				r.push(`非常高`);
			}
			r.push(`摆成倒立的姿势，${his}的头枕在垫子上，${his}的背靠在靠背上，还有${his}`);
			if (hasBothLegs(eventSlave)) {
				r.push(`legs`);
			} else {
				r.push(`ass`);
			}
			r.push(`在空中。在这个位置，${his}`);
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
				r.push(`覆盖在${his}上`);
				if (eventSlave.pregKnown === 1) {
					r.push(`早期妊娠`);
				} else {
					r.push(`belly`);
				}
				r.push(`and`);
			}
			r.push(`正悬在${his}焦虑的脸正上方。`);
			if ((eventSlave.aphrodisiacs > 0) || eventSlave.inflationType === "aphrodisiac") {
				r.push(`${his}系统中的春药已经让${him}兴奋不已，${he}的前列腺已经开始分泌出黏液；当你靠近${his}沙发上脆弱的身躯时，一滴液体落在${his}的下巴上。`);
			} else if (eventSlave.prostate > 1) {
				r.push(`${His}过度活跃的前列腺已经让${him}持续不断地分泌出黏液；当你靠近${his}沙发上脆弱的身躯时，一滴液体落在${his}的下巴上。`);
			} else {
				r.push(`你坐在${his}脆弱的身躯旁边，${he}满怀期待地看着你。`);
			}
			r.push(`你`);
			if (canDoAnal(eventSlave)) {
				if (eventSlave.anus > 2) {
					r.push(`将一根宽大的振动肛塞插入${his}大张的肛门，`);
				} else if (eventSlave.anus > 1) {
					r.push(`将一根大号振动肛塞插入${his}的屁股，`);
				} else if (eventSlave.anus > 0) {
					r.push(`将一根振动肛塞插入${his}紧致的屁股，`);
				} else {
					r.push(`将一颗子弹振动器放在……的褶皱处 ${his} 处女肛门，`);
				}
			} else {
				r.push(`把强力振动器绑在${his}的肛门贞操装置上，`);
			}
			r.push(`为${his}的子弹震动器增加重量，让颤抖的会阴，另一个放在……的根部 ${his} dick，并将它们全部设置为逐渐增强震动强度。很快 ${he} 就释放出`);
			if (eventSlave.chastityPenis === 1) {
				r.push(`${his}的贞操笼里喷出一股精液，`);
			} else if (eventSlave.balls > 0) {
				r.push(`浓稠的白色精液如暴雨般倾泻而下，`);
			} else if (eventSlave.prostate > 2) {
				r.push(`一股近乎透明、稀薄的精液洪流，`);
			} else if (eventSlave.prostate === 0) {
				r.push(`令人可怜的精液滴落，`);
			} else {
				r.push(`令人可怜的稀薄精液滴落，`);
			}
			r.push(`这些全都正好落在${his}伸出的舌头上，积聚在${his}的喉咙里。你轻推${his}的下巴，让${him}闭上${his}的嘴咽下去。经过一周这样的对待，${he}<span class="fetish gain">开始迷恋上精液。</span>`);
			eventSlave.fetish = "cumslut";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 10;
			eventSlave.devotion += 4;
			return r;
		}
	}
};
