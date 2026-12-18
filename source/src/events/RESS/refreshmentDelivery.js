App.Events.RESSRefreshmentDelivery = class RESSRefreshmentDelivery extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				s => s.devotion > 20,
				s => s.trust > -10,
				s => s.ID !== V.HeadGirlID,
				s => s.ID !== V.ConcubineID,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const children = eventSlave.pregType > 1 ? "children" : "child";

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`到了上茶点的时候，${V.assistant.name}会指示附近最闲、且能胜任端送工作的奴隶去做。这还有一个好处：各种奴隶会以令人愉快的不可预测方式来到你眼前。这一次，`,
			contextualIntro(V.PC, eventSlave, true),
			`走进你办公室的门，手里拿着`
		);
		if (V.PC.refreshmentType === 0) {
			r.push(`精选的${V.PC.refreshment}品牌以及必要的器具`);
		} else if (V.PC.refreshmentType === 1) {
			r.push(`一瓶${V.PC.refreshment}，以及你最喜欢款式的杯子`);
		} else if (V.PC.refreshmentType === 2) {
			r.push(`一盘按你喜爱的风格摆放的${V.PC.refreshment}`);
		} else if (V.PC.refreshmentType === 3) {
			r.push(`一排${V.PC.refreshment}以及必要的器具`);
		} else if (V.PC.refreshmentType === 4) {
			r.push(`一管 ${V.PC.refreshment} 以及必要的器具`);
		} else if (V.PC.refreshmentType === 5) {
			r.push(`一瓶${V.PC.refreshment}`);
		} else if (V.PC.refreshmentType === 6) {
			r.push(`几张 ${V.PC.refreshment}`);
		}
		if (eventSlave.preg > eventSlave.pregData.normalBirth / 1.33) {
			r.push(`放在一个小心抵在${his}孕腹上的托盘里，尽${his}所能希望${his} ${children}不要踢得托盘失去平衡。`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`放在托盘上，小心地贴在${his}的${belly}上`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`腹部。`);
		} else {
			r.push(`on a tray.`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`${He}正好停在你的手肘旁，等待进一步的指示，正如${he}受训在这种情况下该做的那样。`);
		if (getLimbCount(eventSlave, 102) > 2) {
			r.push(`${he} 顺从地保持着 ${his} 的姿势，${his} 的义肢发出细微的机械声。它们让 ${him} 拥有良好的协调性，但其陀螺仪和伺服马达一直在工作以维持这种协调，这意味着当 ${he} 静止站立时，它们并非完全安静。`);
		} else if (eventSlave.boobs > 4000) {
			r.push(`${His}的乳房如此巨大，以至于${he}几乎是在它们上面平衡着托盘。当${he}呼吸时，${his}的乳房会略微起伏，`);
			if (V.PC.refreshmentType === 0) {
				r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`险些将${V.PC.refreshment}从盘子上碰落。`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`扰乱着${V.PC.refreshment}的线条。`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`导致${V.PC.refreshment}的注射器左右滚动。`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`把${V.PC.refreshment}在瓶子里摇得哗啦作响。`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上震落。`);
			}
		} else if (eventSlave.preg > eventSlave.pregData.normalBirth / 1.33) {
			r.push(`${He} 将托盘稳稳地顶在 ${his} ${belly} 的孕肚上，尽管重量促使 ${his} ${children} 开始踢动。当你瞥向 ${him} 时，${he} 发出一声细微而疲惫的叹息，因为来自 ${his} ${children} 的踢动`);
			if (V.PC.refreshmentType === 0) {
				r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`险些把${V.PC.refreshment}从盘子上碰掉。`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`打乱${V.PC.refreshment}的线条。`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`使${V.PC.refreshment}的注射器左右滚动。`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`把${V.PC.refreshment}在瓶子里摇得哗啦作响。`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上震落。`);
			}
		} else if (eventSlave.belly >= 10000) {
			r.push(`${His}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			}
			r.push(`肚子大得足以让 ${he} 把托盘差不多平衡地放在上面。当你瞥向 ${him} 时，${he} 发出一声细微而疲惫的叹息，`);
			if (V.PC.refreshmentType === 0) {
				r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`几乎把 ${V.PC.refreshment} 从盘子里晃下来。`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`扰乱着${V.PC.refreshment}的线条。`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`导致${V.PC.refreshment}的注射器左右滚动。`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`差点打翻那瓶${V.PC.refreshment}。`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上吹落。`);
			}
		} else if (eventSlave.muscles > 30) {
			r.push(`凭借${his}惊人的肌肉，${he}能够保持完全静止，维持顺从奴隶的完美姿态。自然站立的人会有一些细微动作，但${his}的力量让${him}能通过让不同肌群相互对抗来抑制这些动作。这还有一个附带好处，就是让其身材显得格外挺拔。`);
		} else if (eventSlave.muscles < -30) {
			r.push(`${He} 身体如此虚弱，${he} 几乎无法把托盘端稳。随着 ${he} 迅速感到疲惫，${his} ${hasBothArms(eventSlave) ? "arms begin slightly shaking" : "arm begins to slightly shake"}，`);
			if (V.PC.refreshmentType === 0) {
				r.push(`使${V.PC.refreshment}收藏品左右晃动。`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`在${V.PC.refreshment}的瓶子里激起涟漪。`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`险些将${V.PC.refreshment}从盘子上碰落。`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`扰乱着${V.PC.refreshment}的线条。`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`导致${V.PC.refreshment}的注射器左右滚动。`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`把${V.PC.refreshment}在瓶子里摇得哗啦作响。`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`几乎要把${V.PC.refreshment}的纸张从托盘上震落。`);
			}
		} else if (eventSlave.energy > 95) {
			r.push(`${He}目前正控制着${his}荒谬的性欲，但${he}显然不介意在交付过程中做点爱。`);
			if (eventSlave.dick > 0) {
				if (canAchieveErection(eventSlave)) {
					r.push(`${His} 的阴茎痛苦地勃起，`);
				} else {
					r.push(`${His}柔软的阴茎正滴出前液，`);
				}
			} else if (eventSlave.vagina === -1) {
				r.push(`${He}无意识地撅起${his}的屁股，`);
			} else {
				r.push(`${His} 裙子明显湿透了，`);
			}
			r.push(`毫不掩饰地展示出${he}多么迫切地需要释放。`);
		} else {
			r.push(`${He} keeps ${his}`);
			if (canSee(eventSlave)) {
				r.push(App.Desc.eyesColor(eventSlave));
			} else {
				r.push(`face`);
			}
			r.push(`微微低垂，${his}背部弓起，${his}胸部挺出，${his}臀部微微翘起。${He}是一幅顺从的小性奴的完美画面`);
			if (eventSlave.height > 185) {
				r.push(`（当然，${he}在体格上绝不瘦小）`);
			}
			r.push(r.pop() + `.`);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`一边享用茶点，一边享受口交`, oral),
			canDoAnal(eventSlave)
				? new App.Events.Result(`向 ${him} 展示一种享用茶点的特别方式`, special)
				: new App.Events.Result(),
			V.PC.refreshmentType === 0
				? new App.Events.Result(`把你的${V.PC.refreshment}放到${him}上`, put)
				: new App.Events.Result(),
		]);

		/** @returns {string[]} */
		function oral() {
			r = [];
			r.push(`成为生态建筑所有者之前，有很多事情你并没有真正理解。其中最小却又最令人愉快的一点，就是可以无限享用`);
			if (V.PC.refreshmentType === 0) {
				r.push(`一个好的${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`一杯${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`一盘${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`一注射器${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`多瓶${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`${V.PC.refreshment}片剂`);
			}
			r.push(`and`);
			if (V.PC.dick !== 0) {
				r.push(`a blowjob`);
				if (V.PC.vagina !== -1) {
					r.push(`and`);
				}
			}
			if (V.PC.vagina !== -1) {
				r.push(`some cunnilingus`);
			}
			r.push(r.pop() + ".");
			r.push(`转向${eventSlave.slaveName}，你`);
			if (V.PC.refreshmentType === 0) {
				r.push(`选择一名${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`给自己倒些${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`给自己盛一盘 ${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`准备一排${V.PC.refreshment}，`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`选择一支${V.PC.refreshment}的注射器，`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`小心地磕出足够多的${V.PC.refreshment}药片来满足你，`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`小心地拿起一片${V.PC.refreshment}，`);
			}
			r.push(`取下奴隶手中的托盘，并`);
			if (!canSee(eventSlave) && canHear(eventSlave)) {
				r.push(`audibly`);
			}
			r.push(`微微分开双腿`);
			if (V.PC.belly >= 5000) {
				r.push(`当你向前滑动`);
			}
			r.push(`在你的椅子上。${He}`);
			if (!canSee(eventSlave) && !canHear(eventSlave)) {
				r.push(`需要轻轻拉一下才能明白你的命令，但 ${he}`);
			}
			if (eventSlave.belly >= 300000) {
				r.push(`轻轻靠到${his} ${belly}上`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`gently lowers ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				} else {
					r.push(`swollen`);
				}
				r.push(`body to its knees`);
			} else {
				r.push(`立刻跪倒在${his}膝前`);
			}
			r.push(`and gets to work,`);
			if (eventSlave.skill.oral >= 100) {
				r.push(`运用 ${his} 全部的口交技巧。`);
			} else if (eventSlave.skill.oral > 60) {
				r.push(`运用 ${his} 全部的技巧来进行口交。`);
			} else {
				r.push(`尽${his}最大的努力，尽管${his}的口交技巧平平。`);
			}
			if (eventSlave.teeth === "pointy") {
				r.push(`你能感受到 ${he} 为了不让 ${his} 那鲨鱼般的牙齿碰到你，必须格外小心。`);
			} else if (eventSlave.lips > 40) {
				r.push(`${His}丰满的双唇柔软如枕，贴着你。`);
			} else if (eventSlave.teeth === "fangs") {
				r.push(`当${he}小心翼翼地不让${his}的尖牙戳到你时，你能感觉到那轻微的迟疑。`);
			} else if (eventSlave.teeth === "fang") {
				r.push(`${His} 的尖牙在摩擦你时增添了几分刺激。`);
			} else if (eventSlave.teeth === "gapped") {
				r.push(`你能感受到那轻微的迟疑，${he}正小心避免用${his}门牙夹到你。`);
			} else if (eventSlave.teeth === "straightening braces" || eventSlave.teeth === "cosmetic braces") {
				r.push(`当 ${he} 小心翼翼地不让 ${his} 的牙套碰到你时，你能感觉到那轻微的迟疑。`);
			}
			r.push(`You take your time,`);
			if (V.PC.refreshmentType === 0) {
				r.push(`smoking meditatively`);
			} else if (V.PC.refreshmentType === 1) {
				r.push(`taking meditative sips`);
			} else if (V.PC.refreshmentType === 2) {
				r.push(`taking meditative bites`);
			} else if (V.PC.refreshmentType === 3) {
				r.push(`享受你的${V.PC.refreshment}兴奋感`);
			} else if (V.PC.refreshmentType === 4) {
				r.push(`往手臂里注射一剂毒品`);
			} else if (V.PC.refreshmentType === 5) {
				r.push(`吃下几颗${V.PC.refreshment}`);
			} else if (V.PC.refreshmentType === 6) {
				r.push(`把药片压在舌下`);
			}
			r.push(`并若有所思地用手抚过`);
			if (eventSlave.hLength > 1) {
				r.push(`穿过${eventSlave.slaveName}的${eventSlave.hColor}头发`);
			} else {
				r.push(`沿着${eventSlave.slaveName}的头皮`);
			}
			r.push(`当你望着办公室窗外的景色时。这不是你第一次这样做，也不会是最后一次，而${eventSlave.slaveName}<span class="devotion inc">习惯了被当作侍奉用的${girl}来使用。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			return r;
		}

		/** @returns {string[]} */
		function special() {
			r = [];
			if (V.PC.refreshmentType !== 2) {
				r.push(`你让${him}跳到桌子上。${He}立刻照做，`);
				if (eventSlave.energy > 95) {
					r.push(`已经开始喘息。`);
				} else {
					if (canSee(eventSlave)) {
						r.push(`watching you closely`);
					} else if (canHear(eventSlave)) {
						r.push(`listening closely`);
					} else {
						r.push(`waiting`);
					}
					r.push(`for further instructions.`);
				}
				r.push(`令${his}毫不意外的是，你让${him}把${his}的腿往后拉，并分开${his}的${canDoVaginal(eventSlave) ? `holes` : "hole"}. 随着 ${he} opens ${himself} for you, ${he}`);
				if (canSee(eventSlave)) {
					r.push(`sees`);
				} else if (canHear(eventSlave)) {
					r.push(`hears`);
				} else {
					r.push(`senses`);
				}
				r.push(`你正在对……做什么`);
				if (V.PC.refreshmentType === 0) {
					r.push(`那${V.PC.refreshment}，`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`${V.PC.refreshment}的瓶子，`);
				} else if (V.PC.refreshmentType === 2) {
					r.push(`${V.PC.refreshment} 的盘子，`);
				} else if (V.PC.refreshmentType === 3) {
					r.push(`${V.PC.refreshment}的袋子，`);
				} else if (V.PC.refreshmentType === 4) {
					r.push(`${V.PC.refreshment} 的注射器，`);
				} else if (V.PC.refreshmentType === 5) {
					r.push(`${V.PC.refreshment}的瓶子，`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`${V.PC.refreshment} 的药片，`);
				}
				r.push(`and`);
				if (eventSlave.trust > 50) {
					r.push(`放松下来，完全信任你。`);
				} else {
					r.push(`尽${his}最大努力放松。`);
				}
				r.push(`${He} 在${he}感觉到时倒吸一口气`);
				if (V.PC.refreshmentType === 0) {
					r.push(`被点燃的${V.PC.refreshment}头部已被你的嘴含暖，正被轻轻插入${his}体内`);
					if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
						r.push(`小穴。`);
					} else {
						r.push(`混蛋。`);
					}
					r.push(`你向${him}下达了精确的肌肉指令，${he}尽${his}最大努力去遵从，不久，${he}便开始用${his}的操穴慢慢吸着它。${His}的身体那个部位渗透性很强，药效很快就对${him}起了作用。`);
				} else if (V.PC.refreshmentType === 1) {
					r.push(`一个小灌肠球的凉凉尖端被轻轻插入${his}的肛门。你慢慢把${V.PC.refreshment}按进${him}。你没给${him}太多，但${his}的身体那个部位渗透性很强，药效很快就对${him}起了作用。`);
				} else if (V.PC.refreshmentType === 3) {
					r.push(`${V.PC.refreshment}被轻轻插入${his}的肛门。你没给${him}太多，但${his}的身体那个部位渗透性很强，药效很快就对${him}起了作用。`);
				} else if (V.PC.refreshmentType === 4) {
					r.push(`注射器的尖端刺入${his}`);
					if (eventSlave.dick > 0) {
						r.push(`cock head`);
					} else if (eventSlave.vagina === -1) {
						r.push(`tiny front hole`);
					} else {
						r.push(`clit`);
					}
					r.push(`以及内容物被强行注入${his}性器官时的刺痛。你给${him}的并不多，但${his}那里非常敏感，效果很快就作用到${him}身上。`);
				} else if (V.PC.refreshmentType === 5) {
					r.push(`你的手指把药丸推入${his}深处`);
					if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
						r.push(`小穴。`);
					} else {
						r.push(`混蛋。`);
					}
					r.push(`你没有给${him}多少，但${his}的身体那里非常敏感，效果很快就击中了${him}。`);
				} else if (V.PC.refreshmentType === 6) {
					r.push(`手指将一片药片推进${his}`);
					if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
						r.push(`小穴。`);
					} else {
						r.push(`混蛋。`);
					}
					r.push(`你给${him}的东西不多，但它很快溶解，而且${his}身体那里非常敏感，所以效果很快就在${him}身上显现。`);
				}
				r.push(`你回到工作中，让那名奴隶懒洋洋地趴在你的办公桌上，享受药效。你心想，愿意这样随意挥霍好东西，或许也算是财富上的一种里程碑。当${he}有时间反思这件怪事时，${he} <span class="trust inc">决定今后更加信任你，</span>因为这可能很有趣。`);
			} else {
				r.push(`你叫${him}跳上桌子面对你。${He}立刻照做，`);
				if (eventSlave.energy > 95) {
					r.push(`已经开始喘息。`);
				} else {
					if (canSee(eventSlave)) {
						r.push(`watching you closely`);
					} else if (canHear(eventSlave)) {
						r.push(`listening closely`);
					} else {
						r.push(`waiting`);
					}
					r.push(`for further instructions.`);
				}
				r.push(`令 ${his} 惊讶的是，你`);
				if (V.PC.boobs >= 300) {
					r.push(`解开上衣，露出胸部，`);
				}
				r.push(`uncover your`);
				if (V.PC.dick !== 0) {
					r.push(`stiffening cock`);
					if (V.PC.vagina !== -1) {
						r.push(`and moistening pussy`);
					}
				} else {
					r.push(`moistening pussy`);
				}
				r.push(r.pop() + ".");
				r.push(`用一些${V.PC.refreshment}放在手指上，你将其按摩到自己勃起的`);
				if (V.PC.dick !== 0 && V.PC.boobs >= 300) {
					r.push(`nipples and dick`);
				} else if (V.PC.vagina !== -1 && V.PC.boobs >= 300) {
					r.push(`nipples and clit`);
				} else if (V.PC.dick !== 0) {
					r.push(`dick`);
				} else {
					r.push(`clit`);
				}
				r.push(`确保把自己完全盖住。你靠在座位上，招手示意${eventSlave.slaveName}把你舔干净。${He}急切地照做，渴望得到一次`);
				if (canTaste(eventSlave)) {
					r.push(`taste`);
				} else {
					r.push(`bit`);
				}
				r.push(`在长期只吃奴隶食物之后，${V.PC.refreshment}的`);
				if (eventSlave.skill.oral > 60) {
					r.push(`${He} 对 ${his} 的舌头极为熟练；没过多久，你不仅被完全清理干净，还因为 ${his} 高超的吸吮而几乎感觉不到自己的胯部。`);
				} else if (eventSlave.skill.oral > 30) {
					r.push(`${He} 擅长使用 ${his} 的舌头；不久之后，你们都清洗干净，享受着一些 ${V.PC.refreshment}，在强大的高潮后，${he} 从你身上被诱引出来。`);
				} else if (eventSlave.skill.oral > 10) {
					r.push(`${He}用${his}的舌头展现出基本技巧；没过多久，你身上的${V.PC.refreshment}几乎被清理干净。随着最后一舔，${he}带走了最后`);
					if (canTaste(eventSlave)) {
						r.push(`taste`);
					} else {
						r.push(`drop`);
					}
					r.push(`并同时带你达到高潮。`);
				} else {
					r.push(`${He} 不知道如何让这件事变得令人愉悦; ${he} is merely greedily lapping up the ${V.PC.refreshment} off your body. As ${he} nears finishing your crotch, you grab ${his} head and hold ${him} 自己直到你对……感到满意 ${his} licking.`);
				}
				r.push(`你回去继续工作，让那奴隶坐回你的桌上，舔着 ${his} 嘴唇上的混合……`);
				if (canTaste(eventSlave)) {
					r.push(`taste`);
				} else {
					r.push(`feeling`);
				}
				r.push(`关于你和${V.PC.refreshment}。你心想，能这样随意挥霍好东西，大概算是某种财富上的里程碑。等${he}有时间回味这件怪事之后，${he}<span class="trust inc">决心今后更信任你，</span>因为这样很有趣`);
				if (canTaste(eventSlave)) {
					r.push(`and tasty`);
				}
				r.push(r.pop() + `.`);
				if (V.PC.dick !== 0) {
					seX(eventSlave, "oral", V.PC, "penetrative");
				}
				if (V.PC.vagina >= 0) {
					seX(eventSlave, "oral", V.PC, "vaginal");
				}
			}
			eventSlave.trust += 4;
			return r;
		}

		/** @returns {string[]} */
		function put() {
			r = [];
			r.push(`你挑了一个${V.PC.refreshment}开始抽烟，命令${him}待在旁边，把${his}的奶子露出来。${He}觉得这没什么太不寻常的，顺从地照做了，赤着${his}的乳房站在你身旁。你一边抽烟一边伸手玩弄${him}，挑逗${his}`);
			if (eventSlave.nipples === "huge") {
				r.push(`massive, erect nipples.`);
			} else if (eventSlave.nipples === "inverted") {
				r.push(`疼痛的敏感内陷乳头。`);
			} else if (eventSlave.nipples === "partially inverted") {
				r.push(`温柔的、部分内陷的乳头。`);
			} else if (eventSlave.nipples === "fuckable") {
				r.push(`用手指抚摸乳头阴道。`);
			} else if (eventSlave.lactation > 0) {
				r.push(`motherly nipples.`);
			} else {
				r.push(`乳头和玩弄${his}的乳房。`);
			}
			r.push(`决定不再继续抽${V.PC.refreshment}后，你深深吸了一口烟，让烟脚处的烟煤泛出微光。随后你把烟从嘴里抽出，按在奴隶毫无防备的${eventSlave.skin}上`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 2) {
				r.push(`pregnant belly.`);
			} else {
				r.push(`breast.`);
			}
			if (eventSlave.voice === 0) {
				r.push(`${He}发出可怕的刺耳声，${his}失声的喉咙用这种声音代替痛苦的尖叫，`);
			} else {
				r.push(`${He} 痛苦地尖叫，`);
			}
			r.push(`本能地缩开，随后瘫倒在`);
			if (eventSlave.fetish === "masochist") {
				r.push(`在地面上，因突然的刺激而达到高潮`);
			} else {
				r.push(`ground.`);
			}
			const target = eventSlave.preg > eventSlave.pregData.normalBirth / 2 ? "stomach": "breast";
			r.push(`在痛苦中扭动，${he}珍惜着${his} ${target}上的灼伤，用${hasBothArms(eventSlave) ? "双手" : `${his} hand`},`);
			r.push(`${his}抽泣着，只有粗重急促的喘息打断。你命令${him}带${his}去处理烧伤，然后继续自己的工作。${He}哭着朝门口手脚并用地爬去，`);
			if (eventSlave.fetish === "masochist") {
				r.push(`对 ${himself} 因此而达到高潮感到震惊，<span class="devotion inc"> 更加确信 ${he} 是一个疼痛的 slut，</span> 但`);
				eventSlave.devotion += 4;
				eventSlave.fetishKnown = 1;
			}
			r.push(`<span class="trust dec">渴望离开。</span>`);
			eventSlave.trust -= 5;
			if (random(0, 100) > 25) {
				App.Medicine.Modification.addScar(eventSlave, target, "burn");
			}
			return r;
		}
	}
};
