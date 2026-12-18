App.Events.RESSTorpedoSqueeze = class RESSTorpedoSqueeze extends App.Events.BaseEvent {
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
				s => s.boobs > 600,
				s => s.boobShape === "torpedo-shaped",
				s => s.devotion >= -50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const arms = hasBothArms(eventSlave) ? `arms` : `arm`;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(`顶层公寓浴室有一条长台面和配有许多洗手池的镜面布局，因此多名奴隶可以同时梳洗准备。在一天中的那些时刻，当`);
		if (slaveCount() > 10) {
			r.push(`many`);
		} else {
			r.push(`more than one`);
		}
		r.push(
			`其中一些人刚刚被唤醒并洗过澡，正匆忙地打扮自己，这一排水槽是弧形建筑中更令人愉悦的景象之一，整齐排列的奴隶臀部和一排与之匹配的胸部在镜子中反射出来。`,
			contextualIntro(V.PC, eventSlave, true),
			`尤其令人印象深刻。${His}`
		);
		if (eventSlave.boobs > 4000) {
			r.push(`monstrous`);
		} else if (eventSlave.boobs > 2000) {
			r.push(`huge`);
		} else {
			r.push(`big`);
		}
		r.push(` torpedo 形的乳房在 ${he} 赤裸站立时突出来得很远。`);
		r.toParagraph();
		r.push(`随着 ${his}`);
		if (eventSlave.belly >= 100000) {
			if (eventSlave.bellyPreg >= 1500) {
				r.push(`${belly} pregnant`);
			} else {
				r.push(belly);
			}
			r.push(`belly`);
		} else if (eventSlave.weight > 130) {
			r.push(`fat belly`);
		} else if (eventSlave.belly >= 10000) {
			if (eventSlave.bellyFluid >= 10000) {
				r.push(`${eventSlave.inflationType}-stuffed`);
			} else if (eventSlave.bellyPreg >= 1500) {
				r.push(`enormously pregnant`);
			} else {
				r.push(`enormously distended`);
			}
			r.push(`belly`);
		} else if (eventSlave.weight > 30) {
			r.push(`soft belly`);
		} else if (eventSlave.belly >= 1500) {
			if (eventSlave.bellyFluid >= 1500) {
				r.push(`${eventSlave.inflationType}-filled`);
			} else if (eventSlave.bellyPreg >= 1500) {
				r.push(`pregnant`);
			} else {
				r.push(`implant rounded`);
			}
			r.push(`belly`);
		} else if (eventSlave.muscles > 30) {
			r.push(`ripped abs`);
		} else if (eventSlave.muscles > 5) {
			r.push(`toned stomach`);
		} else {
			r.push(`middle`);
		}
		r.push(`靠着柜台边缘，${he}微微向前倾身，以`);
		if (eventSlave.makeup !== 0) {
			r.push(`finish ${his} makeup,`);
		} else {
			r.push(`把乳液涂到${his}脸上，`);
		}
		r.push(`${his} ${eventSlave.nipples} 胸部是`);
		if (eventSlave.boobs > 6000) {
			r.push(`紧贴在镜子上。`);
		} else if (eventSlave.boobs > 4000) {
			r.push(`几乎擦到镜子。`);
		} else if (eventSlave.boobs > 2000) {
			r.push(`走到镜子前的一半。`);
		} else {
			r.push(`over the sink.`);
		}
		r.push(`${He}正专注于${his}的任务，而${his} ${arms}的每一个细微动作都会让${his}那对格外尖挺的乳房微微晃动。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`给她们来一次惊喜按摩`, surprise),
			(canDoAnal(eventSlave) || canDoVaginal(eventSlave))
				? new App.Events.Result(`让${him}痛苦地弹跳它们`, bounce, ((eventSlave.vagina === 0 && canDoVaginal(eventSlave)) || (eventSlave.anus === 0 && canDoAnal(eventSlave))) ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result()
		]);

		function surprise() {
			const r = new SpacedTextAccumulator();
			r.push(`你以捕猎般的蹲伏姿势悄悄绕到${him}身后，双臂前伸，手指张开。当${he}伸手去`);
			if (eventSlave.makeup !== 0) {
				r.push(`do ${his} eyes,`);
			} else {
				r.push(`massage ${his} forehead,`);
			}
			r.push(`你利用 ${his} 新近暴露的侧腹，绕到 ${him} 身后，用手抓住 ${his} 的 torpedo 胸部。${He}`);
			if (eventSlave.voice !== 0) {
				r.push(`howls`);
			} else {
				r.push(`发出哑巴奴隶那种沙哑的声音，当`);
			}
			r.push(`震惊地扭动着躲开抓握的手指。你的手并不特别冷，但 ${he} 刚洗完澡，温暖得令人惬意，而你正紧紧抓着 ${him}。${His}`);
			if (eventSlave.butt > 12) {
				r.push(`titanic ass`);
			} else if (eventSlave.butt > 5) {
				r.push(`massive ass`);
			} else if (eventSlave.butt > 2) {
				r.push(`plush bottom`);
			} else {
				r.push(`trim behind`);
			}
			r.push(`${he}向后一缩，撞到了你，${he}僵住了，认出了你是谁。你的手滑回${him}，从两侧乳尖向下移开，抓住${his}，回到${he}更宽阔的部位，轻轻揉捏${him}，向前向下抚过${his}的乳房。`);
			if (eventSlave.fetish === "boobs") {
				if (eventSlave.fetishKnown !== 1) {
					r.push(`${His}的胸脯在你的怀抱中胀起，${he}吸进${his}气息，因情欲而绷紧。${He}似乎<span class="lightcoral">喜欢被爱抚胸部，</span>若加以适当挑逗，或许会因此达到高潮。`);
					eventSlave.fetishKnown = 1;
				} else {
					r.push(`${He} 因为对 ${he} 来说，乳房游戏是主要的性活动，所以它因兴奋而僵硬起来。`);
					if (canAchieveErection(eventSlave) && (eventSlave.chastityPenis === 1)) {
						r.push(`当${he}达到勃起时，可以听到一声轻微的拍打声，将${his}的阴茎头撞在了柜台底部。`);
					}
				}
			} else if (eventSlave.devotion > 50) {
				r.push(`${He} 柔和地融入你的`);
				if (V.PC.boobs >= 300) {
					r.push(`bosom,`);
				} else {
					r.push(`chest,`);
				}
				r.push(`把${his}扭动回来贴着你，以求舒服。`);
			} else if (eventSlave.devotion > 20) {
				r.push(`${He}努力放松，你能感觉到${his}的背不再僵硬，紧贴着你的`);
				if (V.PC.boobs >= 300) {
					r.push(`bosom.`);
				} else {
					r.push(`胸口。`);
				}
			} else {
				r.push(`${He}依然僵硬而害怕，贴着你的微微颤抖`);
				if (V.PC.boobs >= 300) {
					r.push(`bosom.`);
				} else {
					r.push(`胸口。`);
				}
			}
			r.push(`${He}期待被性交，但你只是彻底按摩${his}的乳房，给予${his}`);
			if (eventSlave.pregKnown === 1) {
				r.push(`belly`);
			} else {
				r.push(`butt`);
			}
			r.push(`占有欲十足地拍了拍，然后继续赶路。${He}感谢你`);
			if (eventSlave.devotion > 50) {
				r.push(`with touching sincerity`);
			} else if (eventSlave.devotion > 20) {
				r.push(`sincerely`);
			} else {
				r.push(`hesitantly`);
			}
			r.push(`然后回到${his}的事务中，<span class="mediumaquamarine">微微一笑。</span>`);
			eventSlave.trust += 4;
			if (eventSlave.lactation > 0) {
				eventSlave.lactationDuration = 2;
				eventSlave.boobs -= eventSlave.boobsMilk;
				eventSlave.boobsMilk = 0;
			} else {
				r.push(induceLactation(eventSlave, 3));
			}
			r.toParagraph();
			return r.container();
		}

		function bounce() {
			const r = new SpacedTextAccumulator();
			r.push(`在${him}背后出现，你命令${him}上下弹跳。你没有提到${his}突出的胸部，但${he}确切地知道你的意思并`);
			if (eventSlave.devotion > 50) {
				r.push(`eager to please.`);
			} else if (eventSlave.devotion > 20) {
				r.push(`willing to please.`);
			} else {
				r.push(`愿意贬低 ${himself} 以避免惩罚。`);
			}
			r.push(`${He}上下颠动，在镜中观察你的反应。再用力些，你对${him}说，${he}便颠得更用力。再用力些，你又一次对${him}说，然后又说了一遍。${He}跳得如此用力，以至于${his}的凸起痛苦地拍打在${him}上，`);
			if (eventSlave.fetish === "masochist") {
				if (eventSlave.fetishKnown !== 1) {
					r.push(`这让${him}因情欲而喘息。${He}震惊地盯着${himself}，然后看向你的倒影，困惑又有些害怕你可能已经看到了。你确实看到了，而且并不困惑。${eventSlave.slaveName}是个<span class="lightcoral">性受虐狂，</span>，若加以适当引导，大概能被训练成真正为疼痛而生的荡妇。`);
					eventSlave.fetishKnown = 1;
				} else {
					r.push(`让受虐的 ${SlaveTitle(eventSlave)} 因兴奋而发出喘息声。`);
				}
			} else if (eventSlave.devotion > 50) {
				r.push(`${he}在你的命令下心甘情愿地让${himself}相当不适，引得${himself}倒吸一口气。`);
			} else if (eventSlave.devotion > 20) {
				r.push(`让${him}疼得皱起眉。${He}开始露出害怕的神情。`);
			} else {
				r.push(`而${he}开始哭了起来，更多是出于恐惧，而不是疼痛。`);
			}
			r.toParagraph();
			r.push(`你满意地让${him}尽${he}所能继续保持，接着把${his}的臀部抵在柜台边缘，然后滑入`);
			if (V.PC.dick !== 0) {
				r.push(`your cock`);
			} else {
				r.push(`a strap-on`);
			}
			if (canDoVaginal(eventSlave)) {
				r.push(`into ${his} 小穴。`);
			} else {
				r.push(`up ${his} 混蛋。`);
			}
			r.push(`这不是一个舒适的姿势，再加上粗暴的插入和持续的乳房折磨，`);
			if (eventSlave.fetish === "masochist") {
				r.push(`${he} orgasms promptly`);
				if (eventSlave.balls > 0) {
					r.addToLast(`, 精液溅得满台都是`);
				}
			} else {
				r.push(`泪水开始顺着${his}的脸颊流下`);
			}
			r.addToLast(`. 当你达到高潮时，你会抓住 ${his} 的乳房下方，将 ${him} 抬起，模仿一种赞美的姿态，尽可能地向 ${him} 内部挺进`);
			if (V.PC.dick !== 0) {
				r.push(`and`);
				if (canDoVaginal(eventSlave)) {
					r.push(`coming inside ${him}`);
				} else {
					r.push(`把精液射进${his}的屁股`);
				}
			}
			r.addToLast(`. 顶入、抬起，以及对${his}可怜乳房的粗暴抓握`);
			if (eventSlave.voice !== 0) {
				r.push(`a shriek`);
			} else {
				r.push(`哑巴奴隶在痛苦中发出的那种可怜的小小喘息声`);
			}
			r.push(`from ${his}`);
			if (eventSlave.lactation > 0) {
				r.addToLast(`, not to mention`);
				if (eventSlave.lactation === 1) {
					r.push(`几滴${milkFlavor(eventSlave)}奶`);
				} else {
					r.push(`一股宛如射精般喷出的${milkFlavor(eventSlave)}乳汁`);
				}
				r.push(`从${his}的每个乳头`);
			}
			r.addToLast(`。你把你的玩具丢在柜台上，`);
			if (eventSlave.fetish === "masochist") {
				r.push(`让这个可怜的疼痛成瘾者处于<span class="hotpink">高度性满足</span>的状态，即便${he}在${he}爬下来时确实小心翼翼地挪动了${his}伤痕累累的乳房。`);
				eventSlave.devotion += 4;
			} else {
				r.push(`留下${him}从${himself}爬下来，<span class="gold">恐惧地</span>看着你渐渐远去的背影，${he}从台面上下来，小心护着${his}伤痕累累的乳房。`);
				eventSlave.trust -= 4;
			}
			r.push(VCheck.Simple(eventSlave, 1));
			r.toParagraph();
			return r.container();
		}
	}
};
