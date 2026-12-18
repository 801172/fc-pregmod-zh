App.Events.RESSTransitionAnxiety = class RESSTransitionAnxiety extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.assignment !== Job.QUARTER,
				s => s.devotion <= 20,
				s => s.trust <= -20,
				s => s.genes === "XY",
				s => s.dick > 0,
				s => s.chastityPenis !== 1,
				s => s.vagina === -1,
				s => s.attrXY < 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {hisP} = getPronouns(V.PC).appendSuffix("P");
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`跌跌撞撞地赤裸地走进你的办公室接受${his}每周的检查，紧张得${he}几乎无法行走。${He}自从${he}成为你的性奴以来一直如此，`,
		);
		if (V.week-eventSlave.weekAcquired === 0) {
			r.push(`just this week.`);
		} else if (V.week-eventSlave.weekAcquired === 1) {
			r.push(`just last week.`);
		} else {
			r.push(`${num(V.week-eventSlave.weekAcquired)} 周前。`);
		}
		r.push(`It's not surprising; slaves like ${him} 通常需要一些时间和训练才能接受自己是奴隶女孩。 ${He} 缺乏对男人的天然吸引力，而这种吸引力本可能让这个想法对 ${him}, 而由此产生的性焦虑，加上对遭受性利用的合理恐惧，使得 ${him} 在别人面前赤身裸体感到极度不快 ${he} knows can fuck ${him} at will.`);
		r.toParagraph();
		r.push(`${He} 把 ${his} 双手在 ${his} 身侧攥成拳头，显然最想用它们遮住 ${his}`);
		if (eventSlave.chastityPenis === 1) {
			r.push(`pitiful caged dick.`);
		} else if (eventSlave.balls === 0) {
			r.push(`pathetic, ballsless bitchclit.`);
		} else if (eventSlave.aphrodisiacs > 0 || eventSlave.inflationType === "aphrodisiac") {
			r.push(`aphrodisiac-induced erection.`);
		} else if (eventSlave.dick > 3) {
			r.push(`尺寸惊人却软得可怜的阴茎。`);
		} else {
			r.push(`软塌塌、可怜的小鸡巴。`);
		}
		r.push(`${He}知道那是不允许的，尽管很挣扎，还是让${his}的手留在原处。${He}`);
		if (canSee(eventSlave)) {
			r.push(`sees you looking at`);
		} else {
			r.push(`知道你正打量着`);
		}
		r.push(`像奴隶主打量${hisP}的其中一名性奴那样打量${his}的身体，${he}不禁打了个寒颤。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			canDoAnal(eventSlave)
				? new App.Events.Result(`Fuck ${him}`, fuck, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
				: new App.Events.Result(),
			new App.Events.Result(`公开羞辱 ${him}`, humiliate)
		]);

		function fuck() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`你宣布你要fuck ${his}`);
			if (eventSlave.anus === 0) {
				r.push(`virgin`);
			}
			r.push(`肛交。你一点也不意外，${he}无法掩饰${his}对这一前景的恐惧`);
			if (V.PC.dick !== 0) {
				r.push(`有一个鸡巴插在 ${him} 体内，`);
			} else {
				r.push(`被用 strapon 进行性交，`);
			}
			r.push(`and ${his}`);
			if (canSee(eventSlave)) {
				r.push(`宽阔的 ${App.Desc.eyesColor(eventSlave)} 轨道`);
			} else {
				r.push(`terrified face follows`);
			}
			r.push(`密切注视你的动作，当你站起身并`);
			if (V.PC.dick !== 0) {
				r.push(`露出那雄伟的阳物`);
			} else {
				r.push(`don the strap-on`);
			}
			r.push(`你即将让 ${him} 受孕。你命令 ${him} 去`);
			if (hasAnyLegs(eventSlave)) {
				r.push(`kneel`);
			} else {
				r.push(`get`);
			}
			r.push(`on the couch, which ${he} does, <span class="trust dec">因害怕被肛交而畏缩，但知道不服从会更糟;</span> and then you order ${him} to reach down and spread ${his} 为你把屁股撅到最大幅度。 ${He} complies,`);
			if (eventSlave.butt > 12) {
				r.push(`抓住每个硕大臀部上 ${he} 能抓到的肉，并试图把它们尽量掰开，直到 ${he} 所能做到的极限`);
			} else if (eventSlave.butt > 6) {
				r.push(`双手各抓住一瓣肥大的臀肉，用力向两边掰开，露出${his}`);
			} else if (eventSlave.butt > 3) {
				r.push(`掰开${his}丰满的臀部`);
			} else {
				r.push(`尽管 ${his} 可爱的屁股不必被掰开`);
			}
			r.push(`to reveal ${his}`);
			if (eventSlave.anus > 2) {
				r.push(`whorish anal slit.`);
			} else if (eventSlave.butt > 1) {
				r.push(`relaxed rear hole.`);
			} else {
				r.push(`tight little rosebud.`);
			}
			r.push(`你让 ${him} soak in ${his} discomfort,`);
			if (V.PC.dick !== 0) {
				r.push(`温柔地抚摸你的阴茎`);
			} else {
				r.push(`在你的阴茎顶端抹上一点润滑液`);
			}
			r.push(`并让${him}看看它有多大。${His}的畏缩甚至蔓延到了${his}的屁眼，`);
			if (eventSlave.analArea > 3) {
				r.push(`大片起皱的皮肤`);
			} else if (eventSlave.analArea > 1) {
				r.push(`环绕着${his}肛门的褶皱皮肤`);
			} else {
				r.push(`${his} little pucker`);
			}
			r.push(`紧张地等待${he}进行肛交。`);
			eventSlave.trust -= 3;

			r.toParagraph();
			App.Events.addResponses(frag, [
				new App.Events.Result(`确保${he}从中获得快感`, off),
				new App.Events.Result(`Rape ${him}`, rape),
			]);
			return r.container();

			function off() {
				const r = new SpacedTextAccumulator();
				r.push(`You press`);
				if (V.PC.dick !== 0) {
					r.push(`yourself`);
				} else {
					r.push(`your weapon`);
				}
				r.push(`小心地探过${his}的括约肌，当${he}意识到你不会伤害${him}时，${his}的姿态稍微放松了些。一旦你完全没入`);
				if (V.PC.dick !== 0) {
					r.push(`your cock`);
				} else {
					r.push(`the strap-on`);
				}
				r.push(`在${him}体内，你抚摸着${his}`);
				if (eventSlave.belly >= 150000) {
					r.push(`${belly} distended`);
				} else if (eventSlave.weight > 95) {
					r.push(`fat`);
				} else if (eventSlave.belly >= 5000) {
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy-swollen`);
					} else if (eventSlave.bellyImplant >= 3000) {
						r.push(`implant-swollen`);
					} else {
						r.push(`${eventSlave.inflationType}-bloated`);
					}
				} else if (eventSlave.weight > 30) {
					r.push(`chubby`);
				} else if (eventSlave.waist < -95) {
					r.push(`narrow`);
				} else if (eventSlave.muscles > 30) {
					r.push(`muscular`);
				} else if (eventSlave.waist < -10) {
					r.push(`wasp`);
				} else if (eventSlave.weight > 10) {
					r.push(`soft`);
				} else if (eventSlave.muscles > 5) {
					r.push(`toned`);
				} else {
					r.push(`thin`);
				}
				r.push(`腰部，你的双手抚过 ${his} 的肌肤。然后你`);
				if (eventSlave.piercing.genitals.smart) {
					r.push(`激活${his}的智能系带穿孔。`);
				} else {
					r.push(`把几个小蛋形震动器固定到${his}的鸡巴上。`);
				}
				r.push(`${He}随着振动的开始而屏住呼吸，然后又因${his}的肛门在刺激下不自主地收紧而再次屏住呼吸，挤压着`);
				if (V.PC.dick !== 0) {
					r.push(`warm penis`);
				} else {
					r.push(`phallus`);
				}
				r.push(`将其填满的。${He}`);
				if (eventSlave.voice > 0) {
					r.push(`moans openly`);
				} else {
					r.push(`rasps mutely`);
				}
				r.push(`当你抽出，随后又挺进 ${him}。这极违背 ${his} 的意愿，${he}`);
				if (canAchieveErection(eventSlave)) {
					r.push(`quickly becomes erect.`);
				} else {
					r.push(`开始渗出精液，这是${his}无睾丸身体表达兴奋的方式。`);
				}
				if (eventSlave.fetish === "buttslut") {
					if (eventSlave.fetishKnown === 1) {
						if (eventSlave.fetishStrength > 95) {
							r.push(`每次${he}被插进屁眼，${he}都会想起${he}天生就是个屁股浪货，而这提醒<span class="fetish inc">有助于${him}放松下来，接受鸡奸。</span>`);
							eventSlave.fetishStrength += 10;
						} else {
							r.push(`${He} 知道 ${he} 很容易通过肛交刺激达到高潮，但这样接受还是不是 ${his} 最喜欢的活动。尽管如此，`);
							if (eventSlave.prostate > 0) {
								r.push(`prostate`);
							} else {
								r.push(`rectal`);
							}
							r.push(`刺激起了作用，${he} <span class="devotion inc"> 屈服于让 ${his} 最喜欢的洞被取悦。</span>`);
							eventSlave.devotion += 3;
						}
					} else {
						r.push(`你注意到${he}又绷紧了身体，低头看着${his}那不听话的部位，震惊于${he}竟如此享受这种感觉`);
						if (eventSlave.prostate > 0) {
							r.push(`prostate`);
						} else {
							r.push(`rectal`);
						}
						r.push(`刺激。<span class="fetish gain">${He}是个屁股荡妇！</span>`);
						eventSlave.fetishKnown = 1;
					}
				}
				r.push(VCheck.Anal(eventSlave, 1));
				r.push(`在你插入${him}后不久，${he}`);
				if (eventSlave.balls > 0) {
					r.push(`在沙发上无力地射出一股精液。`);
				} else {
					r.push(`颤抖着并释放出一些稀薄的液体。`);
				}
				r.push(`${He} 几乎已经忘记了 ${he} 正被像女孩一样虐待，当 ${he} 感受到你时，他感到不适地僵硬起来`);
				if (V.PC.dick !== 0) {
					r.push(`用你滚烫的精液灌满${his}的直肠。`);
				} else {
					r.push(`紧握${his}的臀部，随着你自己的高潮而颤抖。`);
				}
				r.push(`当 ${he} 从沙发上起身时，${he} 显得<span class="devotion inc">温顺而顺从。</span> 毕竟，如果 ${he} 向你臣服，那也就免除了 ${him} 对 ${he} 正在变成什么样子的责任。`);
				eventSlave.devotion += 5;
				r.toParagraph();
				return r.container();
			}

			function rape() {
				const r = new SpacedTextAccumulator();
				r.push(`你抓住${his}的臀部，稳稳握住，毫不留情地刺入可怜的${SlaveTitle(eventSlave)}。${He}`);
				if (eventSlave.voice > 0) {
					r.push(`因疼痛和恐惧尖叫，`);
				} else {
					r.push(`倒吸一口带哭腔的大气，`);
				}
				r.push(`并试图扭动着逃开，尽管 ${his} 有意要服从你的使用，但你将 ${him} 按住不动，并强暴了 ${his} 的肛门。`);
				r.push(VCheck.Anal(eventSlave, 1));
				r.push(`${He}哭着努力保持${his}位置，但最终还是从${his}沙发上的坐处滑落下来，把${his}穴从你的`);
				if (V.PC.dick !== 0) {
					r.push(`鸡巴。`);
				} else {
					r.push(`strap-on.`);
				}
				r.push(`你一把 ${him} by`);
				if (eventSlave.hLength > 20) {
					r.push(`hair`);
				} else {
					r.push(`neck`);
				}
				r.push(`并把 ${his} 的脸砸向沙发的边角，让 ${his} 可怜的屁股完全暴露无遗。${He} 看不到你再次对准 ${him} 准备贯穿，但 ${he} 知道它要来了，颤抖着哭泣。过了一会儿，你把 ${him} 拽起来让 ${his} 站好，继续操 ${him}，站立后入的不适角度迫使新的`);
				if (eventSlave.voice > 0) {
					r.push(`squeals`);
				} else {
					r.push(`rasps`);
				}
				r.push(`从 ${him} 涌出。你一边从 ${his} 不快的身体上取乐，一边把羞辱灌进 ${his} 的耳朵里，告诉 ${him} ${he} 是你的操肉。${He} 相信了你，当你终于高潮、让 ${him} 从你那可憎的`);
				if (V.PC.dick !== 0) {
					r.push(`penis,`);
				} else {
					r.push(`strap-on,`);
				}
				r.push(`${he}的<span class="trust dec">已经对下一次你想要 fucking ${him}时感到恐惧了</span>。`);
				eventSlave.trust -= 5;
				r.toParagraph();
				return r.container();
			}
		}

		function humiliate() {
			const frag = document.createDocumentFragment();
			const r = new SpacedTextAccumulator(frag);
			r.push(`你从书桌后站起身，引来了一道不安的`);
			if (canSee(eventSlave)) {
				r.push(`stare.`);
			} else {
				r.push(`look.`);
			}
			r.push(`令 ${his} 诧异的是，你命令 ${him} 跟着你，离开你的办公室。${He} 急忙遵从，${his} 脚步声在你身后啪嗒作响，但当你走出顶层公寓、${he} 意识到 ${he} 即将赤身裸体地出现在公众面前时，那脚步声变得犹豫多了。你懒得回头，知道 ${he} 足够怕你、会乖乖听话。在你的私人领地与巨型建筑公共生活的喧嚣之间，${he} 停顿了好一阵，才慌忙追上你，几乎没注意到 <span class="devotion inc">${he} 刚吞下了 ${his} 羞耻心</span> 来服从你、免得受罚。你漫步前行，向显要的市民们致意，听着你子民们的嗡嗡声。${eventSlave.slaveName} 在路人灼热的目光下越来越尴尬，${he} 注意到……便越来越紧地缩向你那保护性的一侧`);
			if (canSee(eventSlave)) {
				r.push(`许多目光带着毫不掩饰的饥渴落在`);
			} else {
				r.push(`许多下流的评论集中在`);
			}
			r.push(`${his} 嘴巴、${his} 胯下和 ${his} 屁股。`);
			eventSlave.devotion += 3;

			r.toParagraph();
			App.Events.addResponses(frag, [
				new App.Events.Result(`让${him}就在这儿给你口交`, perform),
				new App.Events.Result(`让${him}在公众场合射精`, cum)
			]);

			return r.container();

			function perform() {
				const r = new SpacedTextAccumulator();
				r.push(`你伸手绕过去，将一只充满支配意味的手放在${his}的肩膀上，把${him}拉到你身前，并将${him}按到${his}膝盖上。${He}很快意识到接下来会发生什么，而${his} ${eventSlave.skin}的脸颊涨得通红，当你露出你的`);
				if (V.PC.dick !== 0) {
					r.push(`meaty dick`);
				} else {
					r.push(`flushed pussy`);
				}
				r.push(`并将它递给${him}。${He}立刻忙碌起来，把${his}的头埋向你，速度快得令人惊讶，直到你意识到这能让${him}遮住${his}的脸。你决定接受这个小小的妥协，于是用一只占有欲十足的手`);
				if (eventSlave.hLength < 5) {
					r.push(`横跨${his}光滑的头皮`);
				} else if (eventSlave.hLength < 20) {
					r.push(`穿过${his}的短发`);
				} else {
					r.push(`through ${his} tresses`);
				}
				r.push(`并低声称赞${his}的热情。${He}因${he}想要成为的暗示而绷紧身体`);
				if (V.PC.dick !== 0) {
					r.push(`polishing your penis`);
				} else {
					r.push(`eating you out`);
				}
				r.push(`大白天里，但稍作停顿后，${he} 觉得这倒也不坏。当`);
				if (V.PC.dick !== 0) {
					r.push(`${his} 的头在 ${he} 吮吸你的鸡巴时继续前后晃动，`);
				} else {
					r.push(`${he}继续用${his}的鼻子和嘴巴蹭着你的湿漉漉的阴道,`);
				}
				r.push(`${he} 没有注意到 ${his} <span class="devotion inc">今天第二次重大臣服。</span>`);
				if (eventSlave.fetish === "humiliation") {
					if (eventSlave.fetishKnown === 1) {
						r.push(`由于${he}有羞辱癖，这种尴尬一直在挑逗${him}，同时却也在折磨${him}。仅这样还无法满足${his}被羞辱的需求，这迫使${him}翘起${his}的臀部，并确保旁观者能看到${his}的后穴，而${he}则用${his}的嘴服侍你。`);
						if (eventSlave.fetishStrength > 95) {
							r.push(`<span class="fetish inc">${His}对羞辱的需求加深了。</span>`);
							eventSlave.fetishStrength += 10;
						} else {
							r.push(`如此卑贱的淫荡表现<span class="devotion inc">有助于让${him}确信${his}作为奴隶${girl}的身份。</span>`);
							eventSlave.devotion += 3;
						}
					} else {
						r.push(`令你惊讶的是，${he}甚至开始环顾四周，确认${he}是否还在被人注视着。<span class="fetish gain">${He}是个受辱的荡妇！</span>`);
						eventSlave.fetishKnown = 1;
					}
				}
				eventSlave.devotion += 5;
				seX(eventSlave, "oral", V.PC, "penetrative");
				r.toParagraph();
				return r.container();
			}
			function cum() {
				const r = new SpacedTextAccumulator();
				r.push(`你拿出三个小蛋形振动器，它们立刻把${his}焦虑的注意力从路过的行人身上吸引开，那些行人`);
				if (canSee(eventSlave)) {
					r.push(`stare`);
				} else {
					r.push(`whistle catcalls`);
				}
				r.push(`在${him}。你要求${him}把${his}阴茎露出来，同时你用橡皮筋将其中一个振动器固定在其龟头下侧。${He}不再能经常碰${himself}了，那种几乎被遗忘的触感让${him}几乎忘了${he}正赤身裸体地待在公共场合，而且几乎肯定即将做出非常尴尬的事。然后你命令${him}把${his}阴茎举起来，并放置另一个振动器`);
				if (eventSlave.scrotum > 0) {
					r.push(`贴着${his}敏感的阴囊。`);
				} else {
					r.push(`贴着${his}阴囊曾经所在位置的敏感皮肤。`);
				}
				r.push(`最后，你命令${him}弯下腰，把${his}屁眼献给你。${He}忐忑地照做了，而当你只是把最后一个振动器抵在${his}上、却没有插进去时，${He}竟然松了一口气`);
				if (eventSlave.anus > 1) {
					r.push(`asspussy.`);
				} else {
					r.push(`pucker.`);
				}
				r.push(`${He} finds ${himself} ordered to kneel and put ${his} hands on ${his} head; and ordering ${him} 为了保持这个姿势，你使用振动器的遥控器来强迫 ${him} to cum twice. ${He} can't`);
				if (canSee(eventSlave)) {
					r.push(`将${his}的视线从……移开`);
				} else {
					r.push(`tune out`);
				}
				r.push(`当 ${he} 时盯着并大笑的市民`);
				if (eventSlave.balls > 0) {
					r.push(`spurts ${his} seed`);
				} else {
					r.push(`dribbles weakly`);
				}
				r.push(`onto the floor.`);
				if (eventSlave.fetish === "humiliation") {
					if (eventSlave.fetishKnown === 1) {
						if (eventSlave.fetishStrength > 95) {
							r.push(`尽管${he}仍对身为奴隶${girl}感到不满，<span class="fetish inc">对羞辱的渴望却加深了。</span>`);
							eventSlave.fetishStrength += 10;
						} else {
							r.push(`这个彻底的羞辱让妓女每次高潮都更加剧烈，她无法停止${himself} <span class="trust inc">用一种类似信任的眼神看着你。</span>`);
							eventSlave.trust += 3;
						}
					} else {
						r.push(`带着恐惧与逐渐升起的兴奋，${he}发现${he}很享受那些注视。<span class="fetish gain">${He}是个受辱的荡妇！</span>`);
						eventSlave.fetishKnown = 1;
					}
				}
				r.push(`当${he}跟着你回到顶层公寓时，${he}看起来几乎有些高兴，今后肯定会<span class="trust inc">更信任奇怪的命令</span>。`);
				eventSlave.trust += 5;
				r.toParagraph();
				return r.container();
			}
		}
	}
};
