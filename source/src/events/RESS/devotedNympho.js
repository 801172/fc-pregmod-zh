App.Events.RESSDevotedNympho = class RESSDevotedNympho extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				s => s.devotion > 50,
				s => s.anus > 0,
				s => s.vagina !== 0,
				s => s.assignment !== Job.QUARTER,
				s => s.energy > 95,
				s => canDoAnal(s) || canDoVaginal(s)
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(`当天检查日程的第一个时段是`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
		r.push(`当${he}笨拙地走进你办公室的门时，很明显这个可怜的淫妇 slut 自从醒来后还没有得到释放。${His}惊人的性欲让${his}的兴奋达到了高潮。`);
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`${He}走起路来姿势别扭，因为${he}欲火焚身得难受。${His}`);
		switch (eventSlave.nipples) {
			case "tiny":
				r.push(`小小的乳头变得非常坚硬。`);
				break;
			case "flat":
				r.push(`被拉伸的乳头，通常与${his}的乳晕平齐，现在变得坚硬且突出。`);
				break;
			case "puffy":
				r.push(`肿胀的乳头变得充血且坚硬。`);
				break;
			case "partially inverted":
				r.push(`乳头，通常与 ${his} 乳晕平齐，现在完全挺立。`);
				break;
			case "inverted":
				r.push(`乳头，通常完全内陷，现在却完全外露；这一定是个痛苦的过程。`);
				break;
			case "huge":
				r.push(`巨大的乳头又大又硬，${he}甚至可能用它们来穿透某人。`);
				break;
			case "fuckable":
				r.push(`可被 fuck 的乳头几乎肿胀到无法打开。`);
				break;
			default:
				r.push(`乳头因不适的硬度而突出。`);
		}
		if (eventSlave.chastityPenis) {
			r.push(`${His} 贞操笼因充血膨胀的阴茎而看起来快要爆开。`);
		} else if (eventSlave.dick > 4 && canAchieveErection(eventSlave)) {
			r.push(`${His} 巨大的勃起物在 ${him} 面前随着 ${he} 的移动来回摆动，每次迈步时，它的头部都在空中划出一道长长的弧线。`);
		} else if (eventSlave.dick > 2 && canAchieveErection(eventSlave)) {
			r.push(`${His} 的 erection 在 ${him} 面前摇晃，随着 ${he} 的移动，它的头随着每一步淫荡地上下摆动。`);
		} else if (canAchieveErection(eventSlave)) {
			r.push(`${His}的勃起如此微小，以至于在${he}移动时，它直直地挺立着，显得格外无助。`);
		} else if (eventSlave.dick > maxErectionSize(eventSlave)) {
			r.push(`${His} 过大的阴茎已经膨胀到 ${his} 身体所能承受的极限。`);
		} else if (eventSlave.dick > 0) {
			r.push(`${He}的实际上已经部分竖起，尽管有${his}的无能，这是对${his}需求的显著证明。`);
		} else if (eventSlave.chastityVagina) {
			r.push(`${His} 的贞带正随着 ${he} 的移动积极地折磨着 ${him}。`);
		} else if (eventSlave.labia > 1) {
			r.push(`${His} 平时就很大的阴唇比平时更加突出，因渴望而肿胀。`);
		} else if (eventSlave.clit > 3) {
			r.push(`${His} 肉茎状的阴蒂挺直而坚硬，随着 ${he} 的动作突显出来。`);
		} else if (eventSlave.clit > 1) {
			r.push(`${His} 的巨大、敏感的阴蒂在 ${he} 动作时正折磨着 ${him}。`);
		} else if (eventSlave.vagina === -1) {
			r.push(`${He}没有生殖器可以变硬或湿润，但${his}的姿势无疑表明，没有什么比被${he}的肛门插得更深更让${his}渴望的了。`);
		} else {
			r.push(`${His} 裙子湿透了，女性的欲望痕迹在 ${his} 大腿内侧闪闪发亮。`);
		}
		r.push(`当${he}踉跄着停在你的书桌前时，`);
		if (eventSlave.chastityPenis) {
			r.push(`对${his}阴茎的压力终于开始`);
		} else if (eventSlave.dick > 4 && canAchieveErection(eventSlave)) {
			r.push(`${his} 巨大的阴茎在空气中移动`);
		} else if (eventSlave.dick > 2 && canAchieveErection(eventSlave)) {
			r.push(`${his}的阴茎拍打在${his}的腹部，而`);
		} else if (canAchieveErection(eventSlave)) {
			r.push(`${his}细小的阴茎一时被困在${his}双腿之间，这`);
		} else if (eventSlave.dick > 6) {
			r.push(`${his} 运动 ${his} 巨大的阴茎 against ${his} 身体。`);
		} else if (eventSlave.dick > 0) {
			r.push(`${his} 松软的阴茎击打 ${his} 的大腿，这`);
		} else if (eventSlave.chastityVagina) {
			r.push(`与${his}生殖器的摩擦终于开始`);
		} else if (eventSlave.labia > 1) {
			r.push(`这让${his}的大腿并拢得足够紧，以至于这`);
		} else if (eventSlave.clit > 3) {
			r.push(`${his} 巨大的阴蒂在空气中移动`);
		} else if (eventSlave.clit > 1) {
			r.push(`刺激${his}的阴蒂足够让其`);
		} else if (eventSlave.vagina === -1) {
			r.push(`${his}的动作让${his}臀部夹紧，恰好箍住${his}敏感的屁穴，并且`);
		} else {
			r.push(`${his} motion`);
		}
		r.push(`提供足够的刺激使${he}达到高潮。${His}`);
		if (hasAnyArms(eventSlave)) {
			if (hasBothArms(eventSlave)) {
				r.push(`双手在${his}身侧握成拳头`);
			} else {
				r.push(`手在${his}身侧握成拳头`);
			}
			r.push(`and ${his}`);
		}
		r.push(`躯干不由自主地向前倾，`);
		if (eventSlave.chastityPenis) {
			r.push(`一滴精液从 ${his} 的笼子中渗出。`);
		} else if ((eventSlave.balls > 3 && eventSlave.hormoneBalance < -20) || eventSlave.balls >= 10) {
			r.push(`一股荒谬的、压抑已久的精液喷涌而出`);
			if (eventSlave.dick > 0) {
				r.push(`and onto the floor.`);
			} else {
				r.push(`位于${his}毫无特征的裆部上的小孔。`);
			}
		} else if (canAchieveErection(eventSlave)) {
			r.push(`一股强烈的精液喷射而出，落在地板上。`);
		} else if (eventSlave.vagina === -1 && eventSlave.dick === 0) {
			r.push(`从${his}那无特色的阴部小孔中渗出一点液体。`);
		} else if (eventSlave.balls > 0 && eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			r.push(`${his} 软蛋向上抽动并射出大量精液。`);
		} else if (eventSlave.dick > 0) {
			if (eventSlave.prostate > 1) {
				r.push(`a large spurt of`);
			} else {
				r.push(`a few drops`);
			}
			r.push(`稀薄的精液从${his}的龟头处溅散。`);
		} else if (eventSlave.vagina > 1) {
			r.push(`${his}的大阴唇周围的强健肌肉因力量而明显收缩，当${he}喷出一股女精到${his}的腿上和地板上时。`);
		} else if (eventSlave.lactation > 1) {
			r.push(`a surprising`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`jet`);
			} else {
				r.push(`gush`);
			}
			r.push(`从${his}的两个乳头中流出的${milkFlavor(eventSlave)}奶。`);
			eventSlave.lactationDuration = 2;
			eventSlave.boobs -= eventSlave.boobsMilk;
			eventSlave.boobsMilk = 0;
		} else if (eventSlave.lactation > 0) {
			r.push(`一滴滴${milkFlavor(eventSlave)}奶`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`出现在${his}母亲般的乳头上，然后被扔到地板上。`);
			} else {
				r.push(`从每个 ${his} 胸部乳头跑开，并沿着 ${his} 乳房向下。`);
			}
			eventSlave.lactationDuration = 2;
			eventSlave.boobs -= eventSlave.boobsMilk;
			eventSlave.boobsMilk = 0;
		} else if (eventSlave.belly >= 2000) {
			if (eventSlave.bellyFluid >= 2000) {
				r.push(`${he}弯身抵在${his} ${belly}装满${eventSlave.inflationType}的肚子上，迫使${him}发出一声闷哼`);
				if (eventSlave.vagina > -1) {
					r.push(`squirting a`);
					if (eventSlave.prostate > 0) {
						r.push(`a large spurt of`);
					} else {
						r.push(`little jet`);
					}
					r.push(`of girlcum`);
					if (eventSlave.inflationMethod === 2) {
						r.push(`来自${his}的阴道和一点${eventSlave.inflationType}来自${his}的肛门`);
					} else {
						r.push(`顺着${his}的双腿向下，并`);
					}
					r.push(`onto the floor.`);
				} else {
					if (eventSlave.inflationMethod === 2) {
						r.push(`随着 ${his} 下半身的肌肉因这股力道明显收缩，从 ${his} 的屁股里喷出一小股 ${eventSlave.inflationType}。`);
					} else {
						r.push(`随着${his}下身的肌肉因这股力道而明显地收缩。`);
					}
				}
			} else {
				r.push(`在${he}弯身抵住${his}的${belly}时，逼得${him}发出一声闷哼`);
				if (eventSlave.bellyPreg >= 2000) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
				if (eventSlave.vagina > -1) {
					r.push(`squirting a`);
					if (eventSlave.prostate > 0) {
						r.push(`a large spurt of`);
					} else {
						r.push(`little jet`);
					}
					r.push(`将阴精弄到${his}的腿上和地板上。`);
				} else {
					r.push(`随着${his}下身的肌肉因这股力道而明显地收缩。`);
				}
			}
		} else if (eventSlave.vagina < 0) {
			r.push(`${his}下半身的肌肉随着这股力量明显收缩。`);
		} else {
			r.push(`squirting a`);
			if (eventSlave.prostate > 0) {
				r.push(`a large spurt of`);
			} else {
				r.push(`little jet`);
			}
			r.push(`将阴精弄到${his}的腿上和地板上。`);
		}
		r.push(`${He} 挺直身子，但这让 ${his}`);
		if (canSee(eventSlave)) {
			r.push(`${App.Desc.eyesColor(eventSlave)} 抬起头，直直望进你的眼睛，`);
		} else {
			r.push(`与你面对面，`);
		}
		r.push(`并且混合着释放、羞辱和顽皮的快感，因为你在${his}面前提前高潮了，${getWrittenTitle(eventSlave)}这产生了一阵余波，增加了地板上的混乱。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}再做一次`, again),
			new App.Events.Result(`可怜可怜这个可怜的花痴`, pity),
		]);

		function again() {
			const toss = canSee(eventSlave) ? "toss" : "hand";
			r = [];
			r.push(`你和善地冲${him}笑了笑，${he} <span class="trust inc">如释重负地笑起来，</span>很高兴你觉得${his}那又美妙又可怕的性欲很有趣。粗略检查一番后，你`);
			if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1) {
				if (eventSlave.chastityAnus) {
					r.push(`离开 ${his} 肛门贞洁装置未上锁，`);
				}
				r.push(`${toss} ${him} a`);
				if (eventSlave.anus > 2) {
					r.push(`振动的肛门塞如此巨大，甚至能填满 ${his} 张开的肛门,`);
				} else if (eventSlave.anus > 1) {
					r.push(`sizable vibrating buttplug,`);
				} else {
					r.push(`vibrating buttplug,`);
				}
				r.push(`让${him}把它吸湿，再让它夹在${his}的臀瓣之间，然后叫${him}站到你的书桌旁。${He}照做了，有点困惑，但${he}很喜欢站着，让东西塞在${his}屁眼里`);
			} else if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) {
				r.push(`${toss} ${him} a`);
				if (canDoVaginal(eventSlave)) {
					if (eventSlave.vagina > 2) {
						r.push(`振动的阴茎塞如此巨大，甚至能填满 ${his} 张开的阴道,`);
					} else if (eventSlave.vagina > 1) {
						r.push(`sizable vibrating dildo,`);
					} else {
						r.push(`vibrating dildo,`);
					}
					r.push(`让${him}把它吮湿，再让它嵌进${himself}里面，然后叫${him}站到你书桌旁。${He}照做了，有点困惑，但${he}喜欢光着身子站着，任由羞辱性的东西塞在${his}身体里`);
				} else {
					if (eventSlave.anus > 2) {
						r.push(`振动的肛门塞如此巨大，甚至能填满 ${his} 张开的肛门,`);
					} else if (eventSlave.anus > 1) {
						r.push(`sizable vibrating buttplug,`);
					} else {
						r.push(`vibrating buttplug,`);
					}
					r.push(`让${him}把它吮湿，再让它夹在${his}的臀瓣之间，然后叫${him}站到你书桌旁。${He}照做了，有点困惑，但${he}喜欢光着身子站着，任由羞辱性的东西塞进${his}的屁眼`);
				}
			} else if (eventSlave.fetish === "masochist" && eventSlave.fetishKnown === 1) {
				r.push(`${toss} ${him} a`);
				if (canDoVaginal(eventSlave)) {
					if (eventSlave.vagina > 2) {
						r.push(`振动的阴茎塞如此巨大，甚至能填满 ${his} 张开的阴道,`);
					} else if (eventSlave.vagina > 1) {
						r.push(`sizable vibrating dildo,`);
					} else {
						r.push(`vibrating dildo,`);
					}
					r.push(`让${him}把它吮湿，再让它嵌进${himself}里面，然后叫${him}站到你书桌旁。${He}照做了，有点困惑，但${he}喜欢光着身子站着，任由大得令人疼痛的东西塞进${his}的洞里`);
				} else {
					if (eventSlave.anus > 2) {
						r.push(`振动的肛门塞如此巨大，甚至能填满 ${his} 张开的肛门,`);
					} else if (eventSlave.anus > 1) {
						r.push(`sizable vibrating buttplug,`);
					} else {
						r.push(`vibrating buttplug,`);
					}
					r.push(`让${him}把它吮湿，再让它夹在${his}的臀瓣之间，然后叫${him}站到你书桌旁。${He}照做了，有点困惑，但${he}喜欢光着身子站着，任由大得令人疼痛的东西塞进${his}的屁眼`);
				}
			} else if ((eventSlave.fetish === "boobs" && eventSlave.fetishKnown === 1) && eventSlave.boobs > 300) {
				r.push(`${toss} ${him} a`);
				if (eventSlave.nipples === "fuckable") {
					r.push(`一对蛋形振动器，让 ${him} 把它们吮湿，再塞进 ${his} 的乳头里，然后叫 ${him} 站到你的办公桌旁。${He} 照做了，有些困惑，但 ${he} 喜欢有东西塞进 ${his} 的乳头穴里`);
				} else {
					r.push(`振动假阳具，让 ${him} 把它吮湿，再夹进 ${his} 的乳沟里，然后叫 ${him} 站到你的办公桌旁。${He} 照做了，有些困惑，但 ${he} 喜欢有又长又硬的东西塞在 ${his} 的双乳之间`);
				}
			} else {
				r.push(`${toss} ${him} a`);
				if (canDoVaginal(eventSlave)) {
					if (eventSlave.vagina > 2) {
						r.push(`振动的阴茎塞如此巨大，甚至能填满 ${his} 张开的阴道,`);
					} else if (eventSlave.vagina > 1) {
						r.push(`sizable vibrating dildo,`);
					} else {
						r.push(`vibrating dildo,`);
					}
					r.push(`让 ${him} 把它吮湿，再塞进 ${himself} 里，`);
				} else {
					if (eventSlave.anus > 2) {
						r.push(`振动的肛门塞如此巨大，甚至能填满 ${his} 张开的肛门,`);
					} else if (eventSlave.anus > 1) {
						r.push(`sizable vibrating buttplug,`);
					} else {
						r.push(`vibrating buttplug,`);
					}
					r.push(`让 ${him} 把它吮湿，再夹进 ${his} 的臀缝间，`);
				}
				r.push(`然后叫 ${him} 站到你的书桌旁。${He} 有些困惑，但还是照做了，不过 ${he} 的不应期非常短`);
			}
			r.push(`而${he}没过多久又高潮了，全程没有碰${his}`);
			if (eventSlave.dick > 0 && eventSlave.vagina > -1) {
				r.push(`bits.`);
			} else if (eventSlave.dick > 0) {
				r.push(`肉棒。`);
			} else if (eventSlave.vagina === -1) {
				r.push(`柔软会阴，${he}仅剩的地方。`);
			} else {
				r.push(`小穴。`);
			}
			r.push(`你把${him}留在那里好一会儿，那颤动的，`);
			if (eventSlave.chastityPenis) {
				r.push(`ejaculate-dripping`);
			} else if (canAchieveErection(eventSlave)) {
				r.push(`cum-jetting`);
			} else if (eventSlave.balls > 0) {
				r.push(`cum-squirting`);
			} else if (eventSlave.dick > 0) {
				r.push(`ejaculating`);
			} else if (eventSlave.lactation > 0) {
				r.push(`milk-squirting`);
			} else if (eventSlave.vagina === -1) {
				r.push(`weakly dribbling`);
			} else {
				r.push(`femcum-dripping`);
			}
			r.push(`一尊奴隶雕像，为访客提供视觉消遣。`);
			eventSlave.trust += 5;
			return r;
		}

		function pity(){
			let didVaginal = false;
			let didAnal = false;

			r = [];
			r.push(`当${he}时，${He}微微颤抖`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else if (canHear(eventSlave)) {
				r.push(`hears`);
			} else {
				r.push(`senses`);
			}
			r.push(`你从办公桌后滑出，走向${him}。${His}过剩的性欲让${him}完全没有不应期，而那股饥渴`);
			if (!canSee(eventSlave)) {
				r.push(`on ${his} face`);
			} else {
				r.push(`in ${his} eyes`);
			}
			r.push(`丝毫未减。你停下来考虑 ${him}，${his} 的脸色微微一沉，因为 ${he} 在想你打算做什么。${He} 怀疑你是不对的；`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE && eventSlave.fetishKnown === 1) {
				r.push(`你将${him}拉进来并紧紧拥抱${him}，使这个顺从的妓女融化在你的怀里。`);
				if (V.PC.boobs >= 300) {
					if (V.PC.boobsImplant !== 0) {
						r.push(`firm chest.`);
					} else {
						r.push(`soft chest.`);
					}
				} else if (V.PC.title === 0) {
					r.push(`toned arms.`);
				} else {
					r.push(`muscular arms.`);
				}
				r.push(`你亲吻 ${him} aggressively, ${his} 嘴张开，接纳你强势的舌头滑入 ${him}. Soon ${he}'s 满足地叹息着，另一样东西滑入 ${him} on the couch; ${he} 近乎绝望地紧紧依偎着你。`);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "cumslut" && eventSlave.fetishKnown === 1) {
				r.push(`你将那个口交成瘾的妓女推到 ${his} 的膝盖前并`);
				if (V.PC.dick === 0) {
					r.push(`像骑着一个你要摩擦的阴蒂一样骑着${his}的脸。`);
				} else {
					r.push(`像要让 ${his} 的喉咙受孕一样操弄 ${his} 的脸。`);
				}
				if (hasAnyArms(eventSlave)) {
					r.push(`${He}被迫紧紧抓住你的大腿，使得${him}无法触碰${himself}，但${he}不需要，再次达到高潮`);
					if (hasBothArms(eventSlave)) {
						r.push(`hands-free`);
					}
					r.push(r.pop() + ".");
				}
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else if (eventSlave.fetish === "humiliation" && eventSlave.fetishKnown === 1) {
				r.push(`你在弧ology的屏幕上设置了一个实时画面，从你办公桌上方的天花板向下拍摄，让${him}躺到办公桌上，然后fuck ${him}。${He}`);
				if (canSee(eventSlave)) {
					r.push(`stares into`);
				} else {
					r.push(`gazes towards`);
				}
				r.push(`带着羞耻与快意交织的神情望向摄像机镜头，而在整个生态建筑面前被使用的全部羞辱正沉重地压在${his}起伏的胸膛上。`);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown === 1 && canDoAnal(eventSlave)) {
				r.push(`you`);
				if (canSee(eventSlave)) {
					r.push(`point at the couch`);
				} else {
					r.push(`state "couch"`);
				}
				r.push(`并且${he}急忙跑过来跪下，向你献上${his}的肛门。由于这个肛交奴显然今天不需要任何前戏，你们之间的第一次接触是`);
				if (V.PC.dick !== 0) {
					r.push(`你阴茎的尖端`);
				} else {
					r.push(`你穿戴式假阳具的龟头`);
				}
				r.push(`用力地抵着 ${his} 的肛门。当 ${his} 的肛门围绕着入侵的阴茎扩张时， ${He} 发出一声巨大的满足的喘息。`);
				didAnal = true;
			} else if (eventSlave.fetish === "boobs" && eventSlave.fetishKnown === 1) {
				r.push(`你与${his}乳头玩耍直到`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`它们又挺又硬，`);
				} else {
					r.push(`它们吞没了你的手指，`);
				}
				r.push(`当${he}站在那里无耻地展示${his}的乳房供你取乐。一旦你满意她们再也不会变得更硬，你`);
				if (V.PC.dick !== 0) {
					r.push(`把${him}推到${his}的膝盖处`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(r.pop() + ",");
						r.push(`告诉 ${him} 接管乳头刺激，`);
					}
					r.push(`以及fuck ${his}个乳房。`);
				} else {
					r.push(`把${him}扔到沙发上，跨坐在${his}的乳房上，`);
					if (eventSlave.nipples !== "fuckable") {
						r.push(`骑在 ${his} 每一根勃起的`);
					} else {
						r.push(`trib ${his}`);
					}
					r.push(`nipples in turn.`);
				}
				seX(eventSlave, "mammary", V.PC, "penetrative");
			} else if (eventSlave.fetish === "pregnancy" && eventSlave.fetishKnown === 1) {
				r.push(`你告诉${him}，你要让一个奴隶怀上${his}的孩子，这让${him}瞬间重新陷入痛苦而高涨的性兴奋中。你让${him}躺在沙发上，用传教士体位，好让${he}能直视你的脸。`);
				if (!canDoVaginal(eventSlave)) {
					r.push(`你操的是${his}的屁股，但${he}不会让这破坏${his}的幻想。`);
				} else if (V.PC.dick === 0) {
					r.push(`${him}体内的阳具是假阳具，但${he}不会让这破坏${his}的幻想。`);
				} else if (eventSlave.pregKnown === 1) {
					r.push(`${He} 已经怀孕了，但这意味着 ${he} 毫不羞耻地恳求你让 ${him} 怀孕得更厉害。`);
				} else if (!isFertile(eventSlave, true)) {
					r.push(`${He}没有生育能力，但${he}不会让这妨碍${his}。`);
				}
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "dom" && eventSlave.fetishKnown === 1) {
				r.push(`你把${him}推回沙发方向，然后扑到${him}身上，双腿夹成剪刀状。你猛烈地撞击${him}，而${he}热情地把${his}的臀部向后顶。这场彼此较劲的交合持续了很久，直到汗流浃背、在内啡肽驱动下肌肉彻底疲惫。`);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else if (eventSlave.fetish === "sadist" && eventSlave.fetishKnown === 1) {
				r.push(`你叫来一个不太受宠的奴隶，让${eventSlave.slaveName}拍打${him}，直到${he}再次完全兴奋起来。之后，你和${eventSlave.slaveName}一起前后夹击那个可怜的女孩，由${eventSlave.slaveName}负责后面。从受害者朝你尖叫的样子判断——`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`cunt`);
				}
				r.push(r.pop() + ",");
				r.push(`${eventSlave.slaveName}对${him}一点也不友好。`);
				seX(V.PC, "penetrative", "slaves", "oral");
				seX(eventSlave, "penetrative", "slaves", "oral");
			} else if (eventSlave.fetish === "masochist" && eventSlave.fetishKnown === 1) {
				r.push(`你绕着${him}踱步，让${his}受虐的期待逐渐累积，然后顶了一下${him}的膝窝。${He}无助地瘫倒，你把${him}拖到沙发旁，将${him}搭在沙发靠背上，毫不留情地操${him}。当那种愉悦的痛感渐渐钝化时，你把一根手指伸进${him}，与你的`);
				if (V.PC.dick === 0) {
					r.push(`strap-on,`);
				} else {
					r.push(`cock,`);
				}
				r.push(`引发一声赞赏的尖叫。`);
				if (canDoVaginal(eventSlave)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			}
			if (didAnal) {
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (didVaginal) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			r.push(`${He} 极其满意`);
			if (canSee(eventSlave)) {
				r.push(`to see ${himself}`);
			} else if (canHear(eventSlave)) {
				r.push(`to hear ${he}'s`);
			} else {
				r.push(`to learn ${he}'s`);
			}
			r.push(`被安排在明天同一时间的检查日程上，第二天早上几乎急切得蹦蹦跳跳。`);
			if (eventSlave.fetishStrength === 100 || eventSlave.fetishKnown === 0 || eventSlave.fetish === Fetish.NONE) {
				r.push(`从某些方面来说，做一个性瘾者是一场永无止境的挣扎，而${he}对你<span class="hotpink">深深感激</span>，感谢你理解${him}。`);
				eventSlave.devotion += 5;
			} else {
				r.push(`自从${he}养成了${his}的性癖，这种令人愉快的强化<span class="lightcoral">增进了${his}的恋物癖。</span>`);
				eventSlave.fetishStrength += 4;
			}
			return r;
		}
	}
};
