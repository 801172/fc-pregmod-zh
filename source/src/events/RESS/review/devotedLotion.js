App.Events.RESSDevotedLotion = class RESSDevotedLotion extends App.Events.BaseEvent {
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
				s => s.devotion > 50,
				s => s.anus > 0,
				s => s.vagina !== 0,
				s => s.trust > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const inch = V.showInches === 2 ? "inch" : "centimeter";

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`你的奴隶必须好好保养自己，而你最好的奴隶每天会花几个小时维护身体的每一处${inch}。你注意到`,
			contextualIntro(V.PC, eventSlave, true),
			`赤裸地站在浴室外的镜子前，仔细地将保湿乳涂抹到${his} ${eventSlave.skin}肌肤的每一${inch}。${He}显然感觉良好，并且${his}`
		);
		if (eventSlave.face > 95) {
			r.push(`gorgeous`);
		} else if (eventSlave.face <= 40) {
			r.push(`attractive`);
		} else if (eventSlave.face <= 10) {
			r.push(`pretty`);
		} else if (eventSlave.face < -10) {
			r.push(`plain`);
		} else {
			r.push(`homely`);
		}
		r.push(`脸上的表情带着简单的愉悦，因为 ${he} 正在享受奴隶宿舍的温暖，这些宿舍被调节得让裸露变得舒适。${He} 整理 ${his} 的`);
		if (eventSlave.height >= 185) {
			r.push(`wonderfully long`);
		} else if (eventSlave.height >= 170) {
			r.push(`long`);
		} else if (eventSlave.height >= 160) {
			r.push(`nice`);
		} else if (eventSlave.height >= 150) {
			r.push(`short`);
		} else {
			r.push(`short little`);
		}
		r.push(`双腿，并在腰部弯下，`);
		if (eventSlave.belly >= 600000) {
			r.push(`${his} ${belly}腹部垂落在地板上，${he}则把${his}双腿在它周围张开，`);
		} else if (eventSlave.belly >= 400000) {
			r.push(`${his} ${belly}的腹部迫使${him}真正分开${his}双腿，`);
		} else if (eventSlave.belly >= 100000) {
			r.push(`${his} ${belly}的腹部迫使${his}双腿大张，${he}走动时，`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`${his}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`hugely gravid`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`${belly} protruding`);
			} else {
				r.push(`heavy,`);
				r.push(`${eventSlave.inflationType}-filled`);
			}
			r.push(`${he}前进时腹部将${his}的双腿分开，`);
		} else if (eventSlave.belly >= 5000) {
			r.push(`${his}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`gravid`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`protruding`);
			} else {
				r.push(`sloshing`);
			}
			r.push(`${he}前进时腹部将${his}的双腿分开，`);
		}
		r.push(`因畅快伸展的愉悦感而呻吟。${He}把乳液瓶放在${him}旁边的地上，挤出一点，仔细地揉进${his}的脚背。当${he}涂抹到${his}脚踝时，仍几乎弯成两折，${he}`);
		if (canSee(eventSlave)) {
			r.push(`瞥见你正从${his}的双腿之间注视着${him}。`);
		} else if (canHear(eventSlave)) {
			r.push(`picks up the sound of your breathing.`);
		} else {
			r.push(`意识到你在那里看着${him}。`);
		}
		r.push(`${He}朝你微笑，继续工作。`);
		r.toParagraph();
		r.push(`${He} shifts ${his}`);
		if (eventSlave.hips > 2) {
			r.push(`broodmother`);
		} else if (eventSlave.hips > 1) {
			r.push(`broad`);
		} else if (eventSlave.hips >= 0) {
			r.push(`curvy`);
		} else {
			r.push(`trim`);
		}
		r.push(`无辜地扭动臀部，然后向上移到${his}的小腿。但接着，当${he}慢慢将乳液按摩进${his}时`);
		if (eventSlave.muscles > 30) {
			r.push(`muscled`);
		} else if (eventSlave.weight > 10) {
			r.push(`plush`);
		} else {
			r.push(`cute`);
		}
		r.push(`小腿，${he}弓起${his}的背部，抬起${his}的臀部一点。这导致`);
		if (eventSlave.chastityPenis === 1) {
			r.push(`使${his}贞操笼的底部露出来，提醒着`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				r.push(`只能使用${his}的孔洞。`);
			} else if (canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
				r.push(`${he} 是个肛门奴隶。`);
			} else if (canDoVaginal(eventSlave)) {
				r.push(`焦点是${his}的阴道，而不是阴茎。`);
			} else {
				r.push(`由于${his}的臀部被贞操装置锁住，${he}被禁止释放。`);
			}
		} else if (eventSlave.belly >= 100000) {
			r.push(`${his}的底部`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnancy`);
			} else {
				r.push(`belly`);
			}
			r.push(`and`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				r.push(`${his} 淋浴后闪闪发亮的阴蒂和`);
				if (eventSlave.anus === 0) {
					r.push(`virgin`);
				} else {
					r.push(`hungry`);
				}
				r.push(`肛门变得可见。`);
			} else if (canDoVaginal(eventSlave)) {
				r.push(`${his} 的充血阴道变得可见，闪烁着湿润的光泽。`);
			} else {
				r.push(`${his}`);
				if (eventSlave.anus === 0) {
					r.push(`virgin`);
				} else {
					r.push(`hungry`);
				}
				r.push(`肛门变得可见。`);
			}
		} else if (eventSlave.belly >= 5000) {
			r.push(`${his}的底部`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnancy`);
			} else {
				r.push(`belly`);
			}
			r.push(`and`);
			if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
				r.push(`${his} 淋浴后闪闪发亮的阴蒂和`);
				if (eventSlave.anus === 0) {
					r.push(`virgin`);
				} else {
					r.push(`hungry`);
				}
				r.push(`肛门变得可见，然后${he}将${his}的 thighs 抱在一起，一边叹息，一边让${he}稍微 flex 一下，以对${his}的 womanhood 施加轻微的压力。`);
			} else if (canDoVaginal(eventSlave)) {
				r.push(`${his} 泛红的阴部短暂显露出来，湿润发亮，随后 ${he} 将 ${his} 的大腿并拢，${he} 轻轻绷紧双腿，对 ${his} 的私处施加温柔的压力，同时叹息着。`);
			} else {
				r.push(`${his}`);
				if (eventSlave.anus === 0) {
					r.push(`virgin`);
				} else {
					r.push(`hungry`);
				}
				r.push(`肛门变得可见。`);
			}
		} else if (!canAchieveErection(eventSlave) && eventSlave.dick > 10) {
			r.push(`${his} 巨大的、柔软的阴茎重新摆回 ${his} legs; ${he} hugs ${his} 双腿再次合拢，把它夹回后面 ${him}, 享受着沿着它全长传来的快感。`);
		} else if (!canAchieveErection(eventSlave) && eventSlave.dick > 0) {
			r.push(`${his}的大腿紧紧并拢，遮住${his}软下来的阴茎。`);
		} else if (eventSlave.dick > 0) {
			r.push(`${his} stiff dick to swing back between ${his} legs; ${he} hugs ${his} 双腿再次合拢，把它夹回后面 ${him}, showing off how hard ${he} 是。`);
		} else if (canDoAnal(eventSlave) && canDoVaginal(eventSlave)) {
			r.push(`${his} 淋浴后闪闪发亮的阴蒂和`);
			if (eventSlave.anus === 0) {
				r.push(`virgin`);
			} else {
				r.push(`hungry`);
			}
			r.push(`肛门变得可见，然后${he}将${his}的 thighs 抱在一起，一边叹息，一边让${he}稍微 flex 一下，以对${his}的 womanhood 施加轻微的压力。`);
		} else if (canDoVaginal(eventSlave)) {
			r.push(`${his} 泛红的阴部短暂显露出来，湿润发亮，随后 ${he} 将 ${his} 的大腿并拢，${he} 轻轻绷紧双腿，对 ${his} 的私处施加温柔的压力，同时叹息着。`);
		} else {
			r.push(`它变得显而易见，${his}个饥饿的傻逼只适合作为${his}个生殖器。`);
		}
		r.push(`随着${his}弓起背部，${his}双腿并拢${his}`);
		if (eventSlave.butt > 5) {
			r.push(`硕大的臀部微微分开，露出一丝`);
		} else if (eventSlave.butt > 2) {
			r.push(`大臀部部分，露出`);
		} else {
			r.push(`可爱的臀部大大分开，露出`);
		}
		r.push(`${his}`);
		if (eventSlave.anus > 2) {
			r.push(`lewd anal slit.`);
		} else if (eventSlave.anus === 2) {
			r.push(`big butthole.`);
		} else {
			r.push(`tight anus.`);
		}
		if (canSee(eventSlave)) {
			if (eventSlave.belly >= 50000) {
				r.push(`${His} ${belly}的肚子太大，根本看不到周围，但鉴于${his}保持的姿势，${he}正等着看你怎么做。`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`${He}从${his}肚子的边缘偷看，瞄向你的胯部，看你是否在观看。`);
			} else {
				r.push(`${He} 又从 ${his} 的双腿之间偷瞄，看看你是不是在盯着看。`);
			}
		} else if (canHear(eventSlave)) {
			r.push(`${His} 的耳朵竖了起来，仔细听着你是否还在那里。`);
		} else {
			r.push(`${He}尽${he}所能保持不动，显然在等你采取行动。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`Apply lotion liberally`, liberally),
			canDoAnal(eventSlave)
				? new App.Events.Result(`Fist ${his} ass`, ass)
				: new App.Events.Result(),
			(eventSlave.vagina > 0 && canDoVaginal(eventSlave))
				? new App.Events.Result(`Fist ${his} pussy`, pussy)
				: new App.Events.Result(),
		]);

		function liberally() {
			const r = new SpacedTextAccumulator();
			r.push(`你俯身握住 ${his} 的手，把 ${him} 拉起来站到你面前，然后将 ${him} 紧紧搂进一个毫不掩饰情欲的怀抱。你接过润肤露，涂在自己手上，先从 ${his} 的脸开始。${He} 顺从地接受你的细致照料，甚至闭上 ${his} 的眼睛，好让你能照顾到 ${his} 的眼睑，只有呼吸微微急促，泄露出 ${his} 被你如此对待时那种强烈的感受。你不紧不慢，等你终于来到 ${his}`);
			if (eventSlave.boobs > 2000) {
				r.push(`拥有令人难以置信的乳房，它们突出在 ${him} 身前如此之远，以至于你不得不笨拙地绕过去才能触碰到它们。`);
			} else if (eventSlave.boobs > 800) {
				r.push(`heavy breasts.`);
			} else {
				r.push(`lovely chest.`);
			}
			r.push(`当你温暖湿润的双手`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`rub`);
			} else {
				r.push(`slip into`);
			}
			r.push(`${his}`);
			if (eventSlave.lactation > 0) {
				r.push(`milky`);
			}
			r.push(`乳头处，${he} 无法抑制地呻吟了一声。你心生怜惜，握住 ${his} 的手，引导它们到润肤露瓶旁，并给双手涂满润肤露。然后，你把 ${his} 的手放进自己手中，将它们移到 ${his} 的双腿之间，像音乐老师指导学生在乐器上的双手那样摆弄着它们，引导 ${him} 进行轻柔的自慰。你继续把润肤露涂到 ${his} 身体的其余部位，享受着这名奴隶强烈的快感。当你涂遍 ${him} 的每一处 ${inch} 后，你把 ${him} 紧紧搂住，将手重新放回 ${his} 的乳头`);
			if (V.PC.dick !== 0) {
				r.push(`将你坚硬如石的阴茎挤进${his}润滑充分的大腿之间`);
				if (V.PC.vagina !== -1) {
					r.addToLast(`,`);
				}
			}
			if (V.PC.vagina !== -1) {
				r.push(`在引导 ${hers} 绕到 ${him} 身后查看你的阴蒂之后`);
			}
			r.addToLast(`. ${He} 加快了${his}的步伐`);
			if (canSee(eventSlave)) {
				r.push(`并抬起${his}的目光看向镜子，看到${his}华丽地赤裸着，${eventSlave.skin}的皮肤因兴奋而泛红`);
			} else {
				r.addToLast(`，感受着 ${his} 赤裸得无比动人，${eventSlave.skin} 的肌肤因情欲而泛红`);
			}
			r.push(`as ${his}`);
			if (eventSlave.chastityPenis === 1) {
				if (canDoAnal(eventSlave)) {
					r.push(`急切地抚摸${his}的肛门变得狂乱。`);
				} else {
					r.push(`疯狂摩擦会阴开始见效。`);
				}
			} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`疯狂的摩擦开始发出淫秽的声音。`);
			} else if (eventSlave.dick > 0) {
				r.push(`手淫开始发出淫靡的声响。`);
			} else if (canDoVaginal(eventSlave) || canDoAnal(eventSlave)) {
				r.push(`食指和中指滑入${himself}。`);
			} else {
				r.push(`疯狂摩擦会阴开始见效。`);
			}
			r.push(`${He} 惊呼着你的名字，伴随着 ${his} 的高潮，然后转身 <span class="trust inc"> 悄悄地 </span> 感谢你。`);
			eventSlave.trust += 5;
			r.toParagraph();
			return r.container();
		}

		function ass() {
			const r = new SpacedTextAccumulator();
			r.push(`你告诉 ${him} to`);
			if (hasBothLegs(eventSlave)) {
				r.push(`grab ${his} ankles.`);
			} else {
				r.push(`bend over.`);
			}
			r.push(`${He} giggles and`);
			if (eventSlave.belly >= 5000) {
				r.push(`carefully`);
			}
			r.push(`complies`);
			if (eventSlave.belly >= 120000) {
				r.push(`以${his}所能做到的最好程度`);
			}
			r.addToLast(`, relaxing ${his}`);
			if (eventSlave.anus > 2) {
				r.push(`asspussy`);
			} else if (eventSlave.anus === 2) {
				r.push(`asshole`);
			} else {
				r.push(`little ass`);
			}
			r.push(`以期`);
			if (V.PC.dick !== 0) {
				r.push(`your cock,`);
			} else {
				r.push(`a strap-on,`);
			}
			r.push(`但当 ${he} 感觉到两根温热、润滑的手指滑进 ${his} 直肠时，惊讶地一颤。`);
			if (eventSlave.anus > 2) {
				r.push(`${He}在你加入第三根时呻吟，插入第四根时发出闷哼。当${he}感觉到你把手拢成尖端、连拇指也并拢时，${he}明白接下来要发生什么，完全放松下来。你手掌最宽的指关节部分没费多大劲就挤进了${him}，${he}发出一声长叹。然而，当你开始操弄${him}时，${he}瘫倒，${his}双膝一软跪在地上，`);
				if (eventSlave.fetish === "buttslut") {
					if (!canTalk(eventSlave)) {
						r.push(`非言语地呜咽哀求`);
					} else {
						r.push(
							`panting,`,
							Spoken(eventSlave, `“求你了，毫不留情地拳我的洞吧，${Master}！”`)
						);
					}
				} else {
					r.push(`非言语地呜咽哀求。`);
				}
				r.push(`你把乳液踢向${his}的手；${he}明白了意思，开始疯狂地`);
				if (eventSlave.chastityPenis === 1) {
					r.push(`rub ${his} taint.`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`rub ${himself}.`);
				} else if (eventSlave.dick > 0) {
					r.push(`jerk off.`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`jill off.`);
				} else {
					r.push(`rub ${his} taint.`);
				}
				r.push(`${He}很快就达到了高潮，毫无疑问，${his}过度刺激的括约肌起了作用。当你抽出手时，${He}瘫倒在地，大口喘气，但你拽着${him}转过身来，好让${he}能`);
				if (V.PC.dick !== 0) {
					r.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				if (V.PC.dick === 0 && V.PC.vagina === 0) {
					r.push(`rim your ass`);
				}
				r.addToLast(`. ${He} 顺从地 <span class="devotion inc"> 服从了，</span> 垂涎欲滴地呻吟着，所有女性优雅的伪装都消失了。不会花太长时间，因为这非常有趣，但你结束时 ${he} 已经再次开始自慰。`);
			} else if (eventSlave.anus === 2) {
				r.push(`${He}在你加入第三根时发出闷哼，插入第四根时开始哀求。当${he}感觉到你把手拢成尖端、连拇指也并拢时，${he}明白接下来要发生什么，并尽${his}所能放松。你手掌最宽的指关节部分，在你费了一番力气、${his}也尖叫了一番之后，挤进了${him}。然而，当你抽出手又把它按回去，慢慢开始拳交${his}的肛门时，${he}瘫倒，${his}双膝一软跪在地上，`);
				if (eventSlave.fetish === "buttslut") {
					if (!canTalk(eventSlave)) {
						r.push(`crying`);
					} else {
						r.push(
							`sobbing,`,
							Spoken(eventSlave, `“求你了，毫不留情地拳我的洞吧，${Master}！”`)
						);
					}
				} else {
					r.push(`crying.`);
				}
				r.push(`你把乳液踢向${his}的手；${he}明白了意思，开始疯狂地`);
				if (eventSlave.chastityPenis === 1) {
					r.push(`rub ${his} taint.`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`rub ${himself}.`);
				} else if (eventSlave.dick > 0) {
					r.push(`jerk off.`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`jill off.`);
				} else {
					r.push(`rub ${his} taint.`);
				}
				r.push(`${He}最终达到了高潮。${He}在你收回手时瘫倒在地，喘息着，但你拖着${his}绕到一边，让${he}`);
				if (V.PC.dick !== 0) {
					r.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				if (V.PC.dick === 0 && V.PC.vagina === 0) {
					r.push(`rim your ass`);
				}
				r.addToLast(`. ${He} 顺从地 <span class="devotion inc"> 服从了，</span> 垂涎欲滴地哭泣着，所有女性优雅的伪装都消失了。不会花太长时间，因为这非常有趣，但你结束时 ${he} 再次试探性地开始自慰。`);
			} else {
				r.push(`${He}在你加入第三根时尖叫起来，插入第四根时开始不知羞耻地求饶。当${he}感觉到你把手拢成尖端、连拇指也并拢时，${he}明白接下来要发生什么，${his}双膝一软，瘫跪在地，`);
				if (eventSlave.fetish === "buttslut") {
					if (!canTalk(eventSlave)) {
						r.push(`恳求你温柔些`);
					} else {
						r.push(
							`sobbing,`,
							Spoken(eventSlave, `"求你了，别弄坏我最喜欢的洞，${Master}！"`)
						);
					}
				} else {
					r.push(`恳求你温柔些。`);
				}
				r.push(`你把乳液踢向${his}的手；${he}明白了意思，开始疯狂地`);
				if (eventSlave.chastityPenis === 1) {
					r.push(`rub ${his} taint.`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`rub ${himself}.`);
				} else if (eventSlave.dick > 0) {
					r.push(`jerk off.`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`jill off.`);
				} else {
					r.push(`rub ${his} taint.`);
				}
				r.push(`,随着${he}的运作，${his}的括约肌一点点放松，你的拳头向${his}的臀部深处推进。当你的指关节终于进入时，${He}因惊讶和释然而尖叫，随后不久便哭着高潮了。当你抽出手时，${He}瘫倒在地，语无伦次地呻吟着，但你将${him}拉转过身，好让${he}能够`);
				if (V.PC.dick !== 0) {
					r.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				if (V.PC.dick === 0 && V.PC.vagina === 0) {
					r.push(`rim your ass`);
				}
				r.addToLast(`. ${He} <span class="devotion inc">顺从地</span>照做了，在困惑与凌乱中默默哭泣，所有女性优雅的伪装都消失了。`);
				if (V.seeStretching === 1) {
					r.addToLast(` 这花不了多长时间，因为那相当有趣，等你结束时，${he}还没鼓起勇气去碰${his} <span class="lime">新扩开的后门。</span>`);
					eventSlave.anus += 1;
				}
			}
			eventSlave.devotion += 5;
			r.toParagraph();
			return r.container();
		}

		function pussy() {
			const r = new SpacedTextAccumulator();
			r.push(`你滑到${him}身后，带着占有欲地将手向下抚过`);
			if (eventSlave.belly >= 1500) {
				r.push(`${his} 肿胀的腹部向下`);
			}
			r.push(`去触摸${his}的阴唇。${He}顺从地将${his}的臀部向后翘起，惊讶地发现几根温暖而润滑的手指，而不是`);
			if (V.PC.dick !== 0) {
				r.push(`your cock`);
			} else {
				r.push(`a strap-on`);
			}
			r.push(`滑入 ${his} 已准备好的阴道。`);
			if (eventSlave.vagina > 2) {
				r.push(`${He}在你加入第三根手指时呻吟起来，插入第四根时则发出闷哼。当${he}感觉到你把包括拇指在内的手拢成尖形时，${he}明白接下来要发生什么，便完全放松下来。你手掌最宽的指关节部分没费多大劲就挤进了${him}，${he}发出了一声长叹。然而，当你开始用手抽插${his}巨大的阴户时，${he}瘫倒了`);
				if (eventSlave.belly >= 300000) {
					r.push(`到${his}的${belly}肚子上，`);
				} else {
					r.push(`to ${his} knees,`);
				}
				r.push(`呜咽着，无声地乞求。你把润滑液踢向${his}的手边；${he}领会了意思，开始疯狂地`);
				if (eventSlave.chastityPenis === 1) {
					r.push(`rub ${his} taint.`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`rub ${himself}.`);
				} else if (eventSlave.dick > 0) {
					r.push(`jerk off.`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`rub ${his} clit.`);
				} else {
					r.push(`rub ${his} taint.`);
				}
				r.push(`${He}很快就达到了高潮，${his}的大阴道紧紧挤压着你的手。当你抽出手时，${He}瘫倒在地，喘着粗气，这一倒让你清楚地看到了${his}敞开的、粉色内壁的通道。你将${his}拉转过身，好让${he}能够`);
				if (V.PC.dick !== 0) {
					r.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				if (V.PC.dick === 0 && V.PC.vagina === 0) {
					r.push(`rim your ass`);
				}
				r.addToLast(`。${He}顺从地<span class="devotion inc">照做了，</span>流着口水呻吟着，所有女性优雅的伪装都消失了。这花不了多长时间，因为那相当有趣，但等你结束时，${he}已经用自己的${his}替换了你的手。`);
				eventSlave.devotion += 5;
			} else if (eventSlave.vagina === 2) {
				r.push(`${He}在你加入第三根时闷哼一声，插入第四根时开始哀求。当${he}感觉到你把包括拇指在内的手拢成尖锥状时，${he}明白接下来要发生什么，急忙跪下`);
				if (eventSlave.belly >= 300000) {
					r.push(`到${his}的${belly}肚子上`);
				} else {
					r.push(`on ${his} knees`);
				}
				r.push(`以呈现更舒适的角度。你手掌的宽部（指关节处）挤进${him}，这让你费了些力气，也让${his}尖叫起来。你把润滑液踢向${his}的手；${he}领会了意思，开始疯狂地`);
				if (eventSlave.chastityPenis === 1) {
					r.push(`rub ${his} taint`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`rub ${himself}`);
				} else if (eventSlave.dick > 0) {
					r.push(`jerk off`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`rub ${his} clit`);
				} else {
					r.push(`rub ${his} taint`);
				}
				r.push(`当你缓缓地对${him}进行拳交。${He}最终设法达到了高潮。当你抽出手时，${He}瘫倒在地，喘着粗气，这一倒让你清楚地看到了${his}如今张开着的、内壁粉红的通道。你把${him}拉转过身，好让${he}能够`);
				if (V.PC.dick !== 0) {
					r.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				if (V.PC.dick === 0 && V.PC.vagina === 0) {
					r.push(`rim your ass`);
				}
				r.addToLast(`. ${He}顺从地<span class="devotion inc">顺从地，</span>流口水并喘息，所有女性优雅的假象都消失了。这并不需要太久，因为这确实很有趣，但当你结束时，${he}又开始自慰。`);
				eventSlave.devotion += 5;
			} else {
				r.push(`${He}在你加入第三根时尖叫起来，当你插入第四根时开始无耻地求饶。当${he}感觉到你把手指并成尖端、连拇指也用上时，${he}明白接下来会发生什么，瘫倒下去`);
				if (eventSlave.belly >= 300000) {
					r.push(`到${his}的${belly}肚子上，`);
				} else {
					r.push(`to ${his} knees,`);
				}
				r.push(`求你轻一点。你把润滑液踢向 ${his} 的手；${he} 明白了意思，开始疯狂地`);
				if (eventSlave.chastityPenis === 1) {
					r.push(`rub ${his} taint,`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`rub ${himself},`);
				} else if (eventSlave.dick > 0) {
					r.push(`jerk off,`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`rub ${his} clit,`);
				} else {
					r.push(`rub ${his} taint,`);
				}
				r.push(`希望能放松一点。随着${he}的动作，${his}的阴道一点点松弛下来，你将拳头推进${his}的女性部位。当你的指节终于挤进去时，${He}既惊讶又释然地尖叫起来，随后不久便达到了哭泣的高潮。当你抽出手时，${He}瘫倒在地，语无伦次地呻吟着，这一倒让你清楚地看到了${his}如今张开着的、内壁粉红的通道。你把${his}拉转过身，好让${he}能够`);
				if (V.PC.dick !== 0) {
					r.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				if (V.PC.dick === 0 && V.PC.vagina === 0) {
					r.push(`rim your ass`);
				}
				r.addToLast(`. ${He} 照做 <span class="devotion inc">顺从地,</span>，因过度刺激而轻声哭泣，所有女性优雅的伪装都消失了。`);
				eventSlave.devotion += 5;
				if (V.seeStretching === 1 ) {
					r.addToLast(`不会花太长时间，因为那确实很有趣，但当你结束时，${he}正温柔地按摩着${his} <span class="lime">新松开的阴道。</span>`);
					eventSlave.vagina += 1;
				}
			}
			r.toParagraph();
			return r.container();
		}
	}
};
