App.Events.RESSScrubbing = class RESSScrubbing extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => (s.assignment === Job.QUARTER || s.assignment === Job.HOUSE),
				s => s.devotion <= 50,
				hasAnyArms,
				canWalk
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "an apron"); // changed to an apron in conversion
		node.appendChild(artDiv);

		let r = [];
		r.push(`${V.arcologies[0].name} 配备了完善的自动清洁系统。不过，`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`正在给你的其他奴隶当仆人，所以每当${he}无事可做时，清洁器就会被停用，${he}则被迫手工打扫。毕竟，既然${he}可以去擦地板，让${him}闲着就毫无道理。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`顺便一提，${he}现在正在做的正是这件事。${He}有长期命令，在做这种工作时要换上一条结实的围裙，${he}并不乐意服从，因为这条围裙背后完全没有`);
		if (eventSlave.belly >= 100000) {
			r.push(`全部，还带着 ${his} ${belly}`);
			if (eventSlave.bellyPreg > 0) {
				r.push(`pregnancy,`);
			} else {
				r.push(`belly,`);
			}
			r.push(`也完全没有侧面覆盖。`);
		} else if (eventSlave.weight > 190) {
			r.push(`全露着，而且${his}垂着大肚腩，侧面也毫无遮挡。`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`全部，并且带有${his}`);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`advanced pregnancy`);
			} else if (eventSlave.bellyImplant >= 8000) {
				r.push(`${belly} belly`);
			}
			r.push(r.pop() + ",");
			r.push(`两侧也没有遮盖。`);
		} else if (eventSlave.weight > 130) {
			r.push(`全部，连带${his}的肚子，侧面也毫无遮盖。`);
		} else if (eventSlave.weight > 95) {
			r.push(`全露着，而且${his}挺着肥肚子，侧面也毫无遮挡。`);
		} else if (eventSlave.belly >= 5000) {
			r.push(`全部，并且带有${his}`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`growing pregnancy`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`bulging belly`);
			}
			r.push(r.pop() + ",");
			r.push(`两侧也没有遮盖。`);
		} else {
			r.push(`all.`);
		}
		r.push(`${He}却在地板上卖力地干活，跪在`);
		if (hasAllLimbs(eventSlave)) {
			r.push(`all fours,`);
		} else {
			r.push(`the ground,`);
		}
		if (eventSlave.belly >= 150000) {
			r.push(`费力配合${his}`);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`pregnancy`);
			} else if (eventSlave.bellyImplant >= 8000) {
				r.push(`middle`);
			}
			r.push(`迫使${him}离开地面，拼命想用${his}的刷子够到地板。`);
		} else if (eventSlave.belly >= 100000) {
			r.push(his);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`pregnancy`);
			} else if (eventSlave.bellyImplant >= 8000) {
				r.push(`middle`);
			}
			r.push(`不适地顶进地板，试图用`);
			if (hasBothArms(eventSlave)) {
				r.push(`both hands`);
			} else {
				r.push(`${his} whole arm`);
			}
			r.push(`用刷子来回刷洗。`);
		} else if (eventSlave.weight > 190) {
			r.push(`${his} 的肚子在 ${him} 身下拖行，使用`);
			if (hasBothArms(eventSlave)) {
				r.push(`both hands`);
			} else {
				r.push(`${his} whole arm`);
			}
			r.push(`用刷子来回刷洗。`);
		} else if (eventSlave.belly >= 10000) {
			r.push(his);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`pregnancy`);
			} else if (eventSlave.bellyImplant >= 8000) {
				r.push(`distended middle`);
			}
			r.push(`几乎贴着地面，用双手来回推动刷子。`);
		} else if (eventSlave.weight > 130) {
			r.push(`四肢着地，${his}的肚子几乎贴地，用`);
			if (hasBothArms(eventSlave)) {
				r.push(`both hands`);
			} else {
				r.push(`${his} whole arm`);
			}
			r.push(`用刷子来回刷洗。`);
		} else if (eventSlave.weight > 95) {
			r.push(`${his}肥大的肚子几乎垂到地面，用`);
			if (hasBothArms(eventSlave)) {
				r.push(`both hands`);
			} else {
				r.push(`${his} whole arm`);
			}
			r.push(`用刷子来回刷洗。`);
		} else {
			r.push(`using`);
			if (hasBothArms(eventSlave)) {
				r.push(`both hands`);
			} else {
				r.push(`${his} whole arm`);
			}
			r.push(`用刷子来回刷洗。`);
		}
		r.push(`${His}光裸的屁股前后晃动着，仿佛${he}正和一个隐形男人以狗爬式做爱。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			canDoAnal(eventSlave)
				? new App.Events.Result(`用${his}的屁股帮${him}擦洗`, scrub, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
				: new App.Events.Result(),
			canDoVaginal(eventSlave)
				? new App.Events.Result(`利用 ${his} 的阴道`, pussy, eventSlave.vagina === 0 ? `此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			canDoAnal(eventSlave) || canDoVaginal(eventSlave)
				? new App.Events.Result(`给${him}一个更大的烂摊子去处理`, mess, virginityWarning())
				: new App.Events.Result(),
			new App.Events.Result(`Enjoy the view`, view),
		]);

		function responseIntro(){
			r = [];
			r.push(`根据规则，${he}`);
			if (eventSlave.weight > 190 || eventSlave.belly >= 100000) {
				r.push(`struggles`);
			} else {
				r.push(`scrambles hurriedly`);
			}
			r.push(`在你进来时走到${his}英尺处，问道`);
			if (!canTalk(eventSlave)) {
				r.push(`用手势示意${he}可以如何服侍你。`);
			} else {
				if (eventSlave.lips > 70) {
					r.push(`温顺地从 ${his} 巨大的吮吸肉棒的双唇间穿过，`);
				} else if (eventSlave.piercing.lips.weight+eventSlave.piercing.tongue.weight > 2) {
					r.push(`温顺地穿过${his}碍事的口腔穿孔，`);
				} else {
					r.push(`meekly,`);
				}
				r.push(Spoken(eventSlave, `"${Master}，我该如何为您效劳？"`));
			}
			return r;
		}

		function scrub() {
			r = [];
			r.push(...responseIntro());
			r.push(`你吩咐 ${him} 回去继续 ${he} 之前在做的事。`);
			if (eventSlave.belly >= 150000) {
				r.push(`${He} 向后靠在${his} ${belly}的肚子上，`);
			} else {
				r.push(`${He} 重新跪到${his} ${eventSlave.skin}膝盖上，`);
			}
			r.push(`困惑不解，随后当${he}找到时倒吸一口气`);
			if (V.PC.dick === 0) {
				r.push(`your fingers`);
			} else {
				r.push(`your cockhead`);
			}
			r.push(`顶在${his}的菊花上。你专横地命令${his}继续干下去，${he}很快明白了你的意图。${He}来回擦洗着，喘着气呻吟着，而你随着${his}的节奏操着${him}的屁股`);
			if (V.PC.dick === 0) {
				r.push(`劳作，同时用另一只手照顾自己`);
			} else if (V.PC.vagina !== -1) {
				r.push(`劳动，用你的另一只手抚摸你的阴部，同时用力捶打 ${him}`);
			} else {
				r.push("劳动。");
			}
			r.push(`当${he}需要够到新的位置时，你甚至会小心地跟着${him}挪动。等${he}完事时${his}`);
			if (hasBothArms(eventSlave)) {
				r.push(`arms`);
			} else {
				r.push(`arm`);
			}
			r.push(`并且${his}的肛门非常疲惫。${His}对你的服从度<span class="devotion inc">增加了。</span>`);
			r.push(VCheck.Anal(eventSlave, 1));
			eventSlave.devotion += 4;
			return r;
		}

		function pussy() {
			r = [];
			r.push(...responseIntro());
			r.push(`你吩咐 ${him} 回去继续 ${he} 之前在做的事。`);
			if (eventSlave.belly >= 150000) {
				r.push(`${He} 向后靠在${his} ${belly}的肚子上，`);
			} else {
				r.push(`${He} 重新跪到${his} ${eventSlave.skin}膝盖上，`);
			}
			r.push(`困惑不解，随后当${he}找到时倒吸一口气`);
			if (V.PC.dick === 0) {
				r.push(`your fingers`);
			} else {
				r.push(`your cockhead`);
			}
			r.push(`描摹着${his}的阴唇。你专横地命令${him}继续，${he}很快明白了你的意图。${He}前后摩擦着，喘息呻吟，而你随着${his}的节奏操${him}`);
			if (V.PC.dick === 0) {
				r.push(`劳作，同时用另一只手照顾自己`);
			} else if (V.PC.vagina !== -1) {
				r.push(`劳动，用你的另一只手抚摸你的阴部，同时用力捶打 ${him}`);
			} else {
				r.push(`劳动。`);
			}
			r.push(`当${he}需要够到新的位置时，你甚至会小心地跟着${him}挪动。等${he}完事时${his}`);
			if (hasBothArms(eventSlave)) {
				r.push(`arms are`);
			} else {
				r.push(`arm is`);
			}
			r.push(`非常疲倦且 ${his}`);
			if (hasBothLegs(eventSlave)) {
				r.push(`legs are`);
			} else {
				r.push(`leg is`);
			}
			r.push(`挣扎着抱住 ${him}。${His} 对你的顺从 <span class="devotion inc">已经增加。</span>`);
			r.push(VCheck.Vaginal(eventSlave, 1));
			eventSlave.devotion += 4;
			return r;
		}

		function mess() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "body oil");

			r = [];
			r.push(...responseIntro());
			r.push(`你命令${him}脱掉${his}的围裙，并让${his} ${eventSlave.skin}仰面躺到地上。${He}照做了，你把一整瓶润滑液倒在${his}全身。${He}被冰凉的液体激得倒吸一口气。你和${him}在地板上滑来滑去，嬉戏般地擦洗${his}`);
			if (V.seeRace === 1) {
				r.push(`${eventSlave.race}`);
			}
			r.push(`身体在润滑剂的池中翻滚，玩弄着${his}湿润的乳房`);
			if (eventSlave.belly >= 5000) {
				r.push(r.pop() + ",");
				r.push(`${his} rounded`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnancy,`);
				} else {
					r.push(`stomach,`);
				}
			}
			r.push(`以及此前${his}润滑过的大腿`);
			if (V.PC.dick === 0) {
				r.push(`把湿滑的奴隶按倒在${his}的背上，好让你骑在${his}脸上，同时伸手向下掰开${his}`);
				if (hasBothLegs(eventSlave)) {
					r.push(`legs`);
				} else {
					r.push(`cheeks`);
				}
				r.push(`and molest ${his}`);
				if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
					r.push(`pussy and ass.`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`小穴。`);
				} else {
					r.push(`臀部。`);
				}
			} else {
				r.push(`将你的阴茎插入 ${his}`);
				if (!canDoVaginal(eventSlave)) {
					r.push(`now-slick butthole`);
				} else {
					r.push(`now-slick pussy`);
					if (canDoAnal(eventSlave)) {
						r.push(`然后是${his}放松的肛门`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(r.pop() + ",");
					r.push(`接着是些摩擦，把${his}的脸涂满你的淫水`);
				}
				r.push(r.pop() + ".");
			}
			r.push(`${He}倒是玩得很开心，并且${his}<span class="trust inc">对你的信任增加了。</span>`);
			r.push(VCheck.Both(eventSlave, 1));
			eventSlave.trust += 4;
			return r;
		}

		function virginityWarning() {
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave) && eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				return `此选项将夺走 ${his} 的两处童贞`;
			} else if (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0 && canDoAnal(eventSlave)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}

		function view() {
			r = [];
			r.push(...responseIntro());
			r.push(`你吩咐 ${him} 回去工作，同时拉过一张椅子，欣赏 ${his} 的景象`);
			if (eventSlave.butt > 6) {
				r.push(`ridiculous`);
			} else if (eventSlave.butt > 5) {
				r.push(`gigantic`);
			} else if (eventSlave.butt > 4) {
				r.push(`enormous`);
			} else if (eventSlave.butt > 3) {
				r.push(`huge`);
			} else if (eventSlave.butt > 2) {
				r.push(`big`);
			} else if (eventSlave.butt > 1) {
				r.push(`plump`);
			} else if (eventSlave.butt > 0) {
				r.push(`small`);
			} else {
				r.push(`flat`);
			}
			r.push(`${he} 打扫时屁股扭动着。这副景象没过多久就让你渴望得到一些性方面的关注，于是你把这名不自在的奴隶叫过来服侍你。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He} 开始打手语，但被你打断了`);
			} else {
				r.push(Spoken(eventSlave, `"${Master}，你会——"`), `${he} 开始${say}，却被你指向……的手势打断`);
			}
			if (V.PC.belly >= 10000) {
				r.push(`你肿胀的肚子，并评论它不断增大的表面需要好好打磨一番。`);
				if (eventSlave.fetish === "pregnancy") {
					if (eventSlave.fetishKnown === 1) {
						r.push(`${He}毫不犹豫地冲向你结实的后背，用${his}的舌头亲吻你的肚脐。${He}高兴地用令人惊讶的热情按摩着你的腹部，随着你孩子的成长，它变得极度兴奋。`);
						if (V.PC.pregType > 1) {
							r.push(`ren begin`);
						} else {
							r.push(`begins`);
						}
						r.push(`兴奋地踢动，甚至仅仅因为被允许触摸你的肚子就达到了高潮。${He} <span class="trust inc">感觉</span>与${his}可爱、怀孕的主人更亲近了，因为被允许把注意力倾注在${he}最爱的东西上。`);
						eventSlave.trust += 5;
					} else {
						r.push(`${He}毫不犹豫地冲向你结实的后背，用${his}的舌头亲吻你的肚脐。${He}高兴地用令人惊讶的热情按摩着你的腹部，随着你孩子的成长，它变得明显兴奋。`);
						if (V.PC.pregType > 1) {
							r.push(`ren begin`);
						} else {
							r.push(`begins`);
						}
						r.push(`兴奋地踢动。${he}完成${his}第一圈并回到你的肚脐后，${he}因强烈高潮而痉挛。<span class="lightcoral">${He}显然很喜欢孕妇。</span>`);
						eventSlave.fetishKnown = 1;
					}
				} else {
					r.push(`${He} 勤勉地这样做，确保不错过`);
					if (V.showInches === 2) {
						r.push(`an inch`);
					} else {
						r.push(`a centimeter`);
					}
					r.push(`同时把你的享受放在首位。`);
				}
			} else if (V.PC.dick !== 0) {
				r.push(`你勃起的阴茎，并评论说它真该好好清洗一番。 ${He} carefully takes your cock into ${his} mouth, doing ${his} 最好尽快让你达到高潮，好让 ${he} can escape your gaze. After downing your cum, ${he} 试图往回缩，但你按住 ${him} down; clearly ${he} has more work to do here.`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else if (V.PC.vagina !== -1) {
				r.push(`你湿透的小穴，还评论说需要有人来清理它，最好是用舌头。${He} 小心地将 ${his} 舌头凑到你的阴蒂上，尽 ${his} 最大努力让你迅速高潮，好让 ${he} 能避开你的目光。在让你达到一个相当不尽兴的高潮后，${he} 试图退开，但你抓住 ${him}，强迫 ${him} 舔你小穴的深处。`);
				seX(eventSlave, "oral", V.PC, "vaginal");
			}
			r.push(`当你对${his}的努力感到满意时，${he} <span class="devotion inc">已经变得更加顺从于你了。</span>`);
			eventSlave.devotion += 4;
			return r;
		}
	}
};
