App.Events.RESSShowerSlip = class RESSShowerSlip extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.belly < 5000,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.trust > 20,
				s => s.devotion > 50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl, woman
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;
		const strong = PC.title === 1 ? "strong" : "fit";

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`洗完${his}的晨浴，睡眼惺忪地转过身来擦干身体。${He}在潮湿的浴室地板上微微滑了一下，被${his}自己的脚绊到，开始踉跄起来。${His}的跌倒立刻被止住，因为${he}被一双强壮的`,
		);
		if (PC.title === 0) {
			r.push(`yet feminine`);
		}
		r.push(`手臂。抵靠着`);
		if (PC.boobs >= 1400 && PC.belly >= 10000) {
			r.push(`a pair of enormous`);
			if (PC.boobsImplant > 0) {
				r.push(`air bags`);
			} else {
				r.push(`pillowlike breasts`);
			}
			r.push(`以及高高隆起的孕腹，`);
		} else if (PC.belly >= 10000) {
			r.push(`一个极度隆起的孕腹，`);
		} else if (PC.boobs >= 300) {
			r.push(`a pair of`);
			if (PC.boobsImplant === 0) {
				r.push(`soft`);
			} else {
				r.push(`firm`);
			}
			r.push(`breasts,`);
		} else if (PC.title === 0) {
			r.push(`a flat chest,`);
		} else {
			r.push(`肌肉发达的胸膛，`);
		}
		r.push(`${he}`);
		if (canSee(eventSlave)) {
			r.push(`抬头发现${himself}正凝视着你的眼睛。`);
		} else {
			r.push(`把${his}视为救世主，并认出这些特征是你的。`);
		}
		if (!canTalk(eventSlave)) {
			r.push(`${He}用口型说出惊讶却真诚的谢谢。`);
		} else {
			r.push(
				Spoken(eventSlave, `"Thanks, ${Master},"`),
				`${he} 低声嘟囔着，逐渐从${his}的惊讶和宽慰中缓过神来。`
			);
		}

		r.toParagraph();

		r.push(`过去，英勇的机会并不会像现在这样轻易落入你的 lap，但如今，一群忙碌的性奴隶住在你附近并一起工作，这样的机会变得很常见。对于${his}来说，${eventSlave.slaveName}似乎并不介意扮演一些糟糕的浪漫喜剧。${He}没有迹象要回到${his}自己的脚边，而是将${his}${eventSlave.skin}的脸颊蹭在你的`);
		if (PC.belly >= 10000) {
			r.push(`taut middle,`);
		} else if (PC.boobs >= 300) {
			r.push(`boob,`);
		} else if (PC.title === 0) {
			r.push(`cute nipple,`);
		} else {
			r.push(`chest,`);
		}
		if (canSee(eventSlave)) {
			r.push(`staring`);
		} else {
			r.push(`looking`);
		}
		r.push(`娇媚地抬头看着你。显然担心 ${his} 性方面的可获取性还不够明显，${he} 抓住 ${his}`);
		if (eventSlave.lips > 40) {
			r.push(`enormous`);
		} else if (eventSlave.lips > 20) {
			r.push(`plush`);
		} else {
			r.push(`soft`);
		}
		r.push(`把下唇收在${his}牙齿后面，朝你眨着${his}的眼睛。`);
		if (eventSlave.teeth === "straightening braces" || eventSlave.teeth === "cosmetic braces") {
			r.push(`${His}的牙套让这个调情的动作看起来天真得令人发笑`);
			if (eventSlave.visualAge > 35) {
				r.push(`对于如此成熟的${woman}`);
			}
			r.addToLast(`.`);
		} else if (eventSlave.teeth === "pointy") {
			r.push(`不知怎的，${he}设法让这看起来挺可爱，尽管${his}有着食肉动物般的尖牙。`);
		} else if (eventSlave.teeth === "fangs") {
			r.push(`不知怎的，尽管${his}有尖牙，${he}还是设法让这看起来很可爱。`);
		} else if (eventSlave.teeth === "fang") {
			r.push(`${His}孤零零的獠牙让这副模样比${he}本意更显调皮。`);
		}

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`把${him}带到${he}需要去的地方`, carry),
			((canDoAnal(eventSlave) || canDoVaginal(eventSlave)) && eventSlave.belly < 15000)
				? new App.Events.Result(`把${him}抱起来并和${him}发生关系`, scoop, virginityWarning())
				: new App.Events.Result(),
		]);

		function virginityWarning() {
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function carry() {
			let wasCarried = true;
			const r = new SpacedTextAccumulator();
			r.push(`你把${him}一把抱起，以新娘抱的姿势。${He}`);
			if (eventSlave.voice === 0) {
				r.push(`喘着气，因为 ${he} 无法尖叫，`);
			} else {
				r.push(`squeals cutely,`);
			}
			r.push(`拼命抓住不放，并让 ${his} 的脸紧贴在 ${his} 的 ${getWrittenTitle(eventSlave)} 上。`);
			if (eventSlave.belly >= 300000) {
				if (eventSlave.bellyPreg > 3000) {
					r.push(`${His} ${belly} pregnancy`);
				} else {
					r.push(`${His} ${belly} belly`);
				}
				r.push(`让抱住${him}变得极其困难，更不用说它有多重了，所以你被迫迅速把${him}放回${his}脚边。`);
				wasCarried = false;
			} else if (eventSlave.boobs > 40000) {
				r.push(`${His}巨大的乳房不仅压得${him}难以支撑，还让你无法长时间支撑${him}`);
				wasCarried = false;
			} else if (eventSlave.weight > 160) {
				r.push(`${He}确实丰满得抱个满怀，而且有点太胖，你抱不了多久。`);
				wasCarried = false;
			} else if (eventSlave.balls > 200 && eventSlave.scrotum > 0) {
				r.push(`${His}巨大的睾丸如同沉重的锚，迅速迫使你把${him}按回地面。`);
				wasCarried = false;
			} else if (eventSlave.dick > 30) {
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`${His}下垂的阴茎极大地增加了${his}的重量，并触及地面，但你${strong}足以带着${him}走上一段距离。`);
				} else {
					r.push(`${His}垂下的阴茎极大地增加了${his}的体重，还垂到地面，使你无法真正把${him}抱很远。`);
					wasCarried = false;
				}
			} else if (eventSlave.belly >= 100000) {
				if (eventSlave.bellyPreg > 3000) {
					if (FutureSocieties.isActive('FSPhysicalIdealist')) {
						r.push(`${His}的孕肚真是巨大无比，但你足够${strong}，能抱着${him}走上一段距离。`);
					} else {
						r.push(`${His}的孕肚实在太大了，大得你无法安全抱起而不冒摔落的风险，很快迫使你放下${him}。`);
						wasCarried = false;
					}
				} else {
					if (FutureSocieties.isActive('FSPhysicalIdealist')) {
						r.push(`${His} ${belly}的肚子真是巨大，但你${strong}足够强壮，能带着${him}走一段距离。`);
					} else {
						r.push(`${His}的${belly}肚子真是一抱满怀，而且对你来说有点太重，很快就迫使你放下${him}。`);
						wasCarried = false;
					}
				}
			} else if (eventSlave.boobs > 25000) {
				r.push(`${His} enormous boobs`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`会极大地增加 ${his} 的体重，而且难以操控，但你足够 ${strong}，能带着 ${him} 走一段距离。`);
				} else {
					r.push(`大大增加${his}的重量，且难以应付，很快就会迫使你降低${him}。`);
					wasCarried = false;
				}
			} else if (eventSlave.weight > 130) {
				r.push(`${He}'s a`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`胖子，但你足够${strong}，能把${him}抱上一段距离。`);
				} else {
					r.push(`胖乎乎的，有点太大太重，你抱不了多久。`);
					wasCarried = false;
				}
			} else if (eventSlave.balls > 100) {
				r.push(`${His} enormous balls`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`极大地增加了${his}的重量，沉甸甸地晃荡着，但你${strong}足以抱着${him}走一段距离，尽管你得笨拙地迈步以免膝盖撞到${his}敏感的囊袋。`);
				} else {
					r.push(`极大地增加了${his}的重量，沉重地下垂，迅速迫使你放低${him}，否则就有不小心用膝盖撞到那敏感囊袋的风险。`);
					wasCarried = false;
				}
			} else if (eventSlave.dick > 20) {
				r.push(`${His} 悬垂的阴茎极大地增加了 ${his} 的体重，走路时很不自然，但你 ${strong} 足够强壮，可以带着 ${him} 走一段距离。`);
			} else if (eventSlave.butt > 18) {
				r.push(`${His} expansive ass`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`会极大地增加 ${his} 的体重，而且难以应付，但你足够 ${strong}，能带着 ${him} 走一段距离。`);
				} else {
					r.push(`大大增加${his}的重量且难以操控，很快就会迫使你降低${him}。`);
					wasCarried = false;
				}
			} else if (eventSlave.boobs > 8000) {
				r.push(`${His} 的乳房极大地增加了 ${his} 的重量，但你 ${strong} 足够强壮，可以携带 ${him} 一段距离。`);
			} else if (eventSlave.weight > 95) {
				r.push(`${He}的${him}上多了些分量，但你足够${strong}，能带着${him}走上一段路。`);
			} else if (eventSlave.height > 180) {
				r.push(`${He} 是个大块头的${girl}，但你足够${strong}，能抱着${him}走上一段路。`);
			} else if (eventSlave.weight > 30) {
				r.push(`${He}是个胖乎乎的${girl}，但你${strong}得足以抱着${him}走上一段路。`);
			} else if (eventSlave.bellyPreg >= 10000) {
				r.push(`${He}已经大腹便便，但你足够${strong}，能抱着${him}走上一段路。`);
			} else if (eventSlave.bellyImplant >= 10000) {
				r.push(`${His}的肚子被惰性填充物撑得沉甸甸的，但你足够${strong}，能带着${him}走上一段路。`);
			} else if (eventSlave.bellyFluid >= 10000) {
				r.push(`${His}的肚子被${eventSlave.inflationType}撑得沉甸甸的，但你足够${strong}，能带着${him}走上一段路。`);
			} else if (eventSlave.height > 160) {
				r.push(`${He}的${girl}可不小，但你也够${strong}，能扛得住${him}。`);
			} else if (eventSlave.weight > 10) {
				r.push(`${He}有着一副可口又丰满的身体，但你${strong}得足以抱起${him}。`);
			} else {
				r.push(`你可以像这样抱着这个小奴隶，想抱多久就抱多久。`);
			}
			if (wasCarried) {
				r.push(`知道 ${he} 需要在 ${his} 当天下一环节之前穿好衣服，你抱着 ${him} 前往`);
				if (eventSlave.rules.living === "luxurious") {
					r.push(`${his} 房间。`);
				} else {
					r.push(`公共区域中存放衣物的地方。`);
				}
				r.push(`${He}完全瘫软着，一言不发地任由${himself}被抱起。当你把${him}放到${his}的脚上时，`);
			} else {
				r.push(`知道 ${he} 需要在 ${his} 当天下一环节之前穿好衣服，你扶着 ${him} 前往`);
				if (eventSlave.rules.living === "luxurious") {
					r.push(`${his} 房间。`);
				} else {
					r.push(`公共区域中存放衣物的地方。`);
				}
				r.push(`${He} 让你承担大部分动作，一言不发地任由 ${himself} 被引导。当你把 ${him} 放到 ${his} 的床上时，`);
			}
			r.push(`在${his} ${App.Desc.eyesColor(eventSlave)}里，<span class="trust inc">不知为何</span>有一点难以解释的湿意。${He}给了你一个吻，还娇俏地感谢了你。`);
			eventSlave.trust += 4;
			r.toParagraph();
			return r.container();
		}

		function scoop() {
			const r = new SpacedTextAccumulator();
			r.push(`你蹲下身，${he}站稳${his}双脚，以为会被拍一下屁股，然后被打发继续${his}的路。相反，你把手沿着${his}向下摸去。`);
			if (eventSlave.weight > 130) {
				r.push(`well-padded`);
			} else if (eventSlave.weight > 95) {
				r.push(`padded`);
			} else if (eventSlave.muscles > 30) {
				r.push(`heavily muscled`);
			} else if (eventSlave.weight > 30) {
				r.push(`chubby`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`soft`);
			}
			r.push(`大腿，令${SlaveTitle(eventSlave)}一阵战栗，然后把${him}举起贴在你的胸前，双手托住${his}的膝弯，将${him}固定在那里。咯咯地笑着`);
			if (eventSlave.voice === 0) {
				r.push(`mutely`);
			}
			r.addToLast(`, ${he}发现${himself}蜷缩成胎儿般的姿势，${his}的背紧贴着你的`);
			if (PC.boobs >= 300) {
				r.push(`tits.`);
			} else {
				r.push(`胸口。`);
			}
			if (eventSlave.boobs > 40000) {
				r.push(`${His} 的丰满乳房不仅压得 ${him} 下坠，还迫使你将 ${him} 顶在淋浴间的墙上以提供额外支撑。`);
			} else if (eventSlave.weight > 160) {
				r.push(`${He}确实丰满得抱不过来，还稍微有点胖，逼得你把${him}按在淋浴墙上借力支撑。`);
			} else if (eventSlave.balls > 200 && eventSlave.scrotum > 0) {
				r.push(`${His}硕大的睾丸成了颇具压迫感的锚点，很快逼得你把${him}抵在淋浴墙上借力支撑。`);
			} else if (eventSlave.dick > 30) {
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`${His}垂下的阴茎极大地增加了${his}的体重，还垂到地面，但你足够${strong}，能抬起${him}。`);
				} else {
					r.push(`${His}下垂的鸡巴大大增加了${his}的体重，还碰到了地面，很快迫使你把${him}推到淋浴墙边以获得支撑。`);
				}
			} else if (eventSlave.boobs > 25000) {
				r.push(`${His} enormous boobs`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`它们会大幅增加${his}的体重，而且难以搬弄，但你足够${strong}，能抬起${him}。`);
				} else {
					r.push(`极大地增加了 ${his} 的重量，而且难以掌控，很快就迫使你将 ${him} 抵在淋浴墙上以获得额外支撑。`);
				}
			} else if (eventSlave.weight > 130) {
				r.push(`${He}'s a`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`胖子，但你足够${strong}，能举起${him}。`);
				} else {
					r.push(`胖乎乎的，有点太大太重了，很快就逼得你把 ${him} 推到淋浴墙边，发出一声湿漉漉的拍响。`);
				}
			} else if (eventSlave.balls > 100) {
				r.push(`${His} enormous balls`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`大大增加${his}的重量并沉重地垂着，但你足够${strong}，能举起${him}。`);
				} else {
					r.push(`极大地增加了${his}的重量，沉重地下垂，迅速迫使你将${him}抵在淋浴墙上以获得额外支撑。`);
				}
			} else if (eventSlave.dick > 20) {
				r.push(`${His} 悬垂的阴茎极大地增加了 ${his} 的重量，摇晃着下垂，但你足够 ${strong} 来举起 ${him}。`);
			} else if (eventSlave.butt > 18) {
				r.push(`${His} expansive ass`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					r.push(`它会大幅增加${his}的体重，而且难以搬动，但你足够${strong}，能抬起${him}。`);
				} else {
					r.push(`极大地增加了 ${his} 的重量，而且难以应付，很快就迫使你将 ${him} 抵在淋浴墙上以获得额外支撑。`);
				}
			} else if (eventSlave.boobs > 8000) {
				r.push(`${His} 的乳房极大地增加了 ${his} 的重量，但你 ${strong} 足够强壮，可以举起 ${him}。`);
			} else if (eventSlave.weight > 95) {
				r.push(`${He}在${him}上多了些赘肉，但你足够${strong}，能举起${him}。`);
			} else if (eventSlave.height > 180) {
				r.push(`${He} 是个大${girl}，但你${strong}足以举起${him}。`);
			} else if (eventSlave.weight > 30) {
				r.push(`${He} 是个胖乎乎的${girl}，但你${strong}足以举起${him}。`);
			} else if (eventSlave.bellyPreg >= 10000) {
				r.push(`${He}怀孕很重，但你足够${strong}，能抱起${him}。`);
			} else if (eventSlave.bellyImplant >= 10000) {
				r.push(`${His}的肚子里装满了惰性填充物，但你${strong}足够强壮，能抬起${him}。`);
			} else if (eventSlave.bellyFluid >= 10000) {
				r.push(`${His}的肚子里装满了${eventSlave.inflationType}，但你${strong}足够强壮，能抬起${him}。`);
			} else if (eventSlave.height > 160) {
				r.push(`${He}可不是小个子${girl}，但你${strong}得足以轻松举起${him}。`);
			} else if (eventSlave.weight > 10) {
				r.push(`${He}有着令人垂涎的丰满身体，但你${strong}得足以轻松举起${him}。`);
			} else {
				r.push(`你可以像这样抱着这个小奴隶，想抱多久就抱多久。`);
			}
			r.push(`你调整握姿，用一只手抱住${him}，这样你就能`);
			if (PC.dick !== 0) {
				r.push(`将你的阴茎插入 ${him}，然后恢复原来的姿势，以便让 ${him} 沿着你的阴茎上下滑动。`);
				if (PC.vagina !== -1) {
					r.push(`你确保 ${he} 在每次抽插的高潮时完全插入，给你的阴道施加一些美妙的压力。`);
				}
			} else {
				r.push(`将手指滑入 ${his} 体内`);
				if (canDoVaginal(eventSlave)) {
					r.push(`pussy,`);
				} else {
					r.push(`ass,`);
				}
				r.push(`既然你不打算放下${him}去拿穿戴式假阳具。知道${he}这样没法够到你的屄来回敬你，${he}放松下来，任由你摆弄${him}。`);
			}
			r.push(`无助的 ${he} 无事可做，只能`);
			if (canSee(eventSlave)) {
				r.push(`观看 ${himself} 在全身镜中被虐待。 ${He} 充满好奇地盯着，眼前的景象`);
			} else {
				r.push(`让${his}的双手在${his}的身体上游走，挑逗${his}的乳头`);
				if (eventSlave.bellyPreg >= 5000) {
					r.push(`and pregnant belly`);
				}
			}
			r.push(`让 ${him} 很快达到高潮，`);
			if (eventSlave.dick === 0) {
				r.push(`${his} 肌肉在女性高潮中漂亮地紧绷。`);
			} else if (eventSlave.chastityPenis === 1) {
				r.push(`一滴精液从 ${his}的贞操笼尖端流下。`);
			} else if (canAchieveErection(eventSlave)) {
				r.push(`${his} 的阴茎僵硬地摇摆着，喷射精液到地板上。`);
			} else if (eventSlave.dick > maxErectionSize(eventSlave)) {
				r.push(`${his} ${eventSlave.dick > 6 ? "absurd" : "oversized"} 鸡鸡懒洋洋地抽动着，随着 ${his} 的射精沿着它的长度流下。`);
			} else if (eventSlave.balls === 0) {
				r.push(`${his} 老娘的阴蒂无力地滴着.`);
			} else if (eventSlave.dick > 0) {
				r.push(`${his} 疲软的阴茎在 ${he} 高潮时抽动。`);
			} else {
				r.push(`making ${him} shudder.`);
			}
			r.push(`完事后，你放下${him}，而${he}做的第一件事就是在你怀里转过身，给你一个<span class="devotion inc">真诚的吻。</span>`);
			r.push(VCheck.Simple(eventSlave, 1));
			eventSlave.devotion += 4;
			r.toParagraph();
			return r.container();
		}
	}
};
