App.Events.RESSCageRelief = class RESSCageRelief extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.balls > 0,
				s => s.scrotum > 0,
				s => s.chastityPenis === 1,
				s => s.energy > 50,
				s => s.energy < 95,
				s => s.devotion <= 95,
				s => s.devotion >= -20 || s.trust < -20,
				s => s.lusty > 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`你与……面对面`,
			contextualIntro(PC, eventSlave, true),
			`完全偶然地出现在你顶层公寓的走廊里。`
		);
		if (canSee(eventSlave)) {
			r.push(`${His}的${App.Desc.eyesColor(eventSlave)}与你的目光相接，${he}呆呆地注视了你许久。`);
		} else {
			r.push(`${he}撞到你后重新找回${his}平衡，${he}呆呆地朝你凝视了好一会儿。`);
		}
		r.push(`然后${he}将${his}摆正`);
		if (eventSlave.shoulders > 0) {
			r.push(`broad`);
		} else if (eventSlave.shoulders < 0) {
			r.push(`pretty`);
		} else {
			r.push(`feminine`);
		}
		r.push(`肩膀耸起，咬住${his}的下唇，显然正在${his}尽力快速思考。就在你正要因为${him}没有好好向你问候而训斥${him}时，${he}却让你大吃一惊，卑躬屈膝地把${himself}摔在你面前的地上`);
		if (eventSlave.belly >= 10000) {
			r.push(r.pop() + `，${his} 的臀部被 ${his} ${belly} 强行抬到空中`);
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			} else {
				r.push(`distended`);
			}
			r.push(`belly`);
		}
		r.push(r.pop() + `.`);
		App.Events.addParagraph(node, r);

		r = [];
		if (!canTalk(eventSlave)) {
			r.push(`${He} 用手势为${his}的粗鲁行为道歉，然后开始${his}`);
			if (hasBothLegs(eventSlave)) {
				r.push(`knees`);
			} else {
				r.push(`knee`);
			}
			r.push(`这样${he}就能用${his}的手`);
			if (hasBothArms(eventSlave)) {
				r.push(`hands`);
			} else {
				r.push(`hand`);
			}
			r.push(`以便更清楚地打手势。${His}`);
			if (hasBothArms(eventSlave)) {
				r.push(`hands are`);
			} else {
				r.push(`hand is`);
			}
			r.push(`颤抖着，${he} 恳求着，两次欲言又止，最后明确地示意让你割掉 ${his} 的睾丸。一旦 ${he}`);
			if (canSee(eventSlave)) {
				r.push(`sees`);
			} else {
				r.push(`figures`);
			}
			r.push(`明白你的意思后，${he} 开始放声大哭。${He} 比划着说，${he} 戴着 ${his} 的贞操锁几乎无法释放，${he} 这样做时很疼，而且 ${he} 一直受到需要释放的欲望压迫。${He} 觉得一直保持疲软会更容易，这样 ${he} 就能毫无不适地达到高潮。${He} 拼命哀求，并保证会做一个乖巧的小婊子。`);
		} else {
			r.push(
				Spoken(eventSlave, `"请, ${Master},"`),
				`俯伏的奴隶颤抖着 ${say}，听起来像是 ${he} 快要哭出来了。`,
				Spoken(eventSlave, `"求、求你了，把我的蛋蛋切掉吧。"`)
			);
			if (canHear(eventSlave)) {
				r.push(`听到${himself}${say}这件事，${he}`);
			} else {
				r.push(`${He}`);
			}
			r.push(
				`开始放声大哭。`,
				Spoken(eventSlave, `“我、我再也受不了了。鸡巴上戴着这个笼子，我、我勉强才能射出来，而且真、真射的时候，疼、疼得要命，”`),
				`${he} sobs.`,
				Spoken(eventSlave, `“我、我太想高潮了。求求你，求求你，如果我一直是软的，就不会硬起来，那样我就能随、随时射了。”`),
				He
			);
			if (canSee(eventSlave)) {
				r.push(`looks up at`);
			} else {
				r.push(`将${his}的头转向你`);
			}
			r.push(
				`你恳求着，泪水划过${his}的脸庞。`,
				Spoken(eventSlave, `"求你了，${Master}！我会做个乖巧的小婊子，我发誓！"`)
			);
		}

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Help ${him} get off`, help),
			new App.Events.Result(`割掉 ${his} 的睾丸`, cut, eventSlave.anus === 0 && canDoAnal(eventSlave) ? `此选项将剥夺 ${his} 的肛门处女膜` : null),
			canDoAnal(eventSlave)
				? new App.Events.Result(`使用${his}的笼子折磨${him}`, torture, (eventSlave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
				: new App.Events.Result(),
			((((eventSlave.fetish === "pregnancy" && PC.belly >= 5000) ||
					(eventSlave.fetish === "cumslut" && PC.balls >= 14) ||
					(eventSlave.fetish === "boobs" && PC.boobs >= 1400)) &&
				eventSlave.fetishKnown === 1) ||
			(((eventSlave.attrXX > 70 && eventSlave.attrXY < 50 && PC.title === 0 && PC.vagina !== -1 && PC.dick === 0) ||
					(eventSlave.attrXY > 70 && eventSlave.attrXX < 50 && PC.title === 1 && PC.vagina === 0 && PC.dick !== 0)) &&
				eventSlave.attrKnown === 1)
			)
				? new App.Events.Result(`用你的身体让${his}的笼子感觉更紧`, tighter, (eventSlave.anus === 0) ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
				: new App.Events.Result()
		]);

		function help() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你牵起 ${him} 的手，把 ${him} 拉到 ${his} 脚边，然后亲吻 ${him}。${He} 知道这意味着拒绝，但还是融化在你怀里，接受了这个安慰性的举动。当你没有结束这个吻时，${He} 很惊讶，但还是顺从地继续和你热吻。你握住 ${him} 的双手，让你的手指与 ${hers} 交缠，并把它们按在你身侧一会儿，然后让 ${his} 的手臂环住你，在你的`);
			if (PC.belly >= 10000) {
				r.push(`heavily pregnant`);
			} else if (PC.belly >= 5000) {
				r.push(`gravid`);
			} else if (PC.belly >= 1500) {
				r.push(`swollen`);
			} else if (FutureSocieties.isActive('FSPhysicalIdealist')) {
				r.push(`muscular`);
			} else if (PC.title === 0) {
				r.push(`feminine`);
			} else {
				r.push(`masculine`);
			}
			r.push(`腰部。你本已腾出双手去揉捏 ${him}，却转而温柔地扶住 ${his} 的头颈，捧着 ${his}`);
			if (eventSlave.face > 95) {
				r.push(`gorgeous`);
			} else if (eventSlave.face >= -10) {
				r.push(`pretty`);
			} else {
				r.push(`homely`);
			}
			r.push(`下颌线，让${him}因这亲密而呻吟。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`${He}'s completely forgotten ${his} troubles, and you see that it stays that way. You consider yourself something of an expert on human stimulation at this point, and you manage ${hers} expertly. (诚然，你也在作弊，利用对……的隐蔽扫描 ${his} vital signs to check on ${his} state of arousal.) 每当 ${he}'s 有勃起之虞，这会提醒 ${him} of ${his} 贞操笼带来一阵不适的刺痛，你稍稍给你们的亲热降了温，按摩着 ${him} capably instead of kissing ${him} deeply. After some time, ${he} shudders, to ${his} 令你自己完全惊讶，也令你毫不意外地满意。 ${He}'刚刚做了在正常性爱中会被视为早泄的事，因为你使 ${him} 到达如此微妙的兴奋状态，以至于 ${he} 还没真正硬起来就泄了。 ${He} can muster no coherent response, but <span class="trust inc">hugs you convulsively,</span> sobbing into your`);
			if (PC.boobs >= 1400) {
				r.push(`enormous`);
				if (PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts`);
			} else if (PC.boobs >= 1200) {
				r.push(`huge`);
				if (PC.boobsImplant !== 0) {
					r.push(`fake`);
				}
				r.push(`breasts`);
			} else if (PC.boobs >= 1000) {
				r.push(`big`);
				if (PC.boobsImplant !== 0) {
					r.push(`firm`);
				}
				r.push(`breasts`);
			} else if (PC.boobs >= 300) {
				r.push(`boobs`);
			} else if (FutureSocieties.isActive('FSPhysicalIdealist')) {
				r.push(`strong shoulder`);
			} else if (PC.title === 0) {
				r.push(`feminine shoulder`);
			} else {
				r.push(`masculine shoulder`);
			}
			r.push(`带着感激与释然。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`扫描显示，${his}的不适将在不到半小时内再次出现。`);
			eventSlave.trust += 4;
			eventSlave.lusty = 0;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function cut() {
			r = [];
			r.push(`你同意了，条件是${he}要像${he}承诺的那样做个乖巧的小婊子。${He}狂乱地向你道谢，怀着释然、感激与深深的恐惧混杂的心情跟着你，而你领着${him}去手术。这在医学上是个简单的手术，但${he}的<span class="health dec">留院恢复</span>一段时间，这是你顶层公寓里的常见预防措施，因为手术涉及的区域若没有短暂休息让治疗药物起效就进行性使用，可能会再次受伤。当医疗设备确认${he}可以在不造成疼痛或危及${his}健康的情况下被操时，你命令${him}回到你的办公室。${He}是个<span class="devotion inc">非常乖巧的小婊子，</span>`);
			if (canDoAnal(eventSlave)) {
				r.push(`taking`);
				if (PC.dick !== 0) {
					r.push(`a hard buttfuck`);
				} else {
					r.push(`坚硬的肛门手指插入`);
				}
				r.push(`似乎充满热情并伴随着强烈的高潮，当然 ${his} 继续使用贞操笼几乎掩盖了所有效果。`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`忍受着你所有的挑逗，却连一丝勃起的迹象都没有。尽管${his}的贞洁带阻止了使用${his}的肛门，你仍然将大部分注意力集中在${his}的臀部，为那一天带子被解开做准备。`);
			}
			r.push(`然而，当${he}随后去上厕所时，你看到${him}`);
			if (canSee(eventSlave)) {
				r.push(`在镜子里瞥了${himself}一眼，仅仅一次，然后<span class="trust dec">又移开了目光，</span>`);
			} else {
				r.push(`让${his}的手从${his}的鸡巴下抚过，只一下，然后<span class="trust dec">迅速抽回${his}的手，</span>`);
			}
			r.push(`一滴泪水从${his}的脸颊滑落。`);
			eventSlave.balls = 0;
			eventSlave.scrotum = 0;
			eventSlave.trust -= 4;
			eventSlave.devotion += 4;
			surgeryDamage(eventSlave, 5);
			App.Events.refreshEventArt(eventSlave);
			return r;
		}

		function torture() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你根本没有回应，而是绕到奴隶身后站立。${He}知道${he}已经完蛋了，开始因恐惧而发抖。你用一只脚踩在${his}的屁股上，把${him}压下去`);
			if (eventSlave.belly >= 5000) {
				r.push(`于是${his}的臀部再次翘向空中，`);
			} else {
				r.push(`平躺在地板上，`);
			}
			r.push(`然后跨坐在${him}身上，猛推`);
			if (PC.dick !== 0) {
				r.push(`your`);
				if (PC.vagina !== -1) {
					r.push(`futa`);
				}
				r.push(`搞砸 ${his} 的屁股。`);
			} else {
				r.push(`比${he}能舒适容纳的多一根手指伸入${his}的屁股。`);
			}
			r.push(`${He} 还想再哀求几句，但你给 ${him} a warning slap, and ${he} shuts up. Despite your roughness, ${he}'s so horny that ${he} starts to get hard. You can't see or feel this directly, of course, but it's easy to tell from ${his} 绝望的啜泣与不由自主的扭动，以及那美妙的痉挛 ${his} anal sphincter. ${His} tears dry up as ${he} builds towards a climax; 高潮可能会让以下对象感到不适： ${him}, but it will buy ${him} 几分钟没有不适。`);
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`但${he}要失望了。你`);
			if (PC.dick !== 0) {
				r.push(`把手伸进${his}的屁股和你的腹部之间，将一根手指和你的阴茎一起捅进${him}里`);
				if (PC.vagina !== -1) {
					r.push(r.pop() + `，用那只手的拇指灵巧地抚弄你自己的小穴`);
				}
			} else {
				r.push(`用没有 fucking ${him} 的那只手，将 ${his} 的一条手臂绕到 ${him} 背后，形成痛苦的关节锁`);
			}
			r.push(r.pop() + `. 疼痛毁掉了${his}逐渐积聚的高潮，${he}因挫败与<span class="trust dec">绝望</span>而哭喊，因为${he}意识到${he}今天不会得到释放。你迫使${him}又经历了两次这种可怕的濒临释放，把${him}带到一种极其难受的性兴奋状态，然后用突如其来的疼痛摧毁${he}获得解脱的任何机会。不过，所有这些扭动和抽搐对你来说倒是很受用。`);
			eventSlave.trust -= 4;
			r.push(VCheck.Anal(eventSlave, 1));
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function tighter() {
			const hands = hasBothArms(eventSlave) ? "hands" : "hand";
			r = [];
			r.push(`你命令${him}密切注意`);
			if (canSee(eventSlave)) {
				r.push(`and not look away`);
			}
			r.push(r.pop() + `.`);
			if (eventSlave.fetish === "pregnancy" && PC.belly >= 5000) {
				if (canSee(eventSlave)) {
					r.push(`${He} 疑惑你是什么意思，直到你开始性感地摆动你的`);
					if (PC.belly >= 100000) {
						r.push(`massive pregnancy`);
					} else if (PC.belly >= 60000) {
						r.push(`giant pregnancy`);
					} else if (PC.belly >= 15000) {
						r.push(`advanced pregnancy`);
					} else if (PC.belly >= 10000) {
						r.push(`big, pregnant belly`);
					} else {
						r.push(`pregnant belly`);
					}
					r.push(`并慢慢地脱下衣服。${He}看到后发出一声呻吟，${his}的 dick 在看到你母亲般的身体后迅速变硬。你确保以每一种可能的方式表现出${his}的怀孕癖好，直到被激起欲望的奴隶因${his}的阴茎所承受的压力而哭泣。`);
				} else {
					r.push(`${He} 疑惑你是什么意思，直到你抓住 ${his} 头，把 ${his} 脸按向你的`);
					if (PC.belly >= 100000) {
						r.push(`massive pregnancy.`);
					} else if (PC.belly >= 60000) {
						r.push(`giant pregnancy.`);
					} else if (PC.belly >= 15000) {
						r.push(`advanced pregnancy.`);
					} else if (PC.belly >= 10000) {
						r.push(`big, pregnant belly.`);
					} else {
						r.push(`pregnant belly.`);
					}
					r.push(`${He} 试图往后缩，把手伸向你的腹部。你抓住它，沿着你母性的曲线一路抚到凸出的肚脐。你引导${his}的手绕着肚脐打转，${he}因这触感而呻吟，${his}的阴茎在感受到你母性的身体时迅速硬起。你尽可能地利用${his}的孕肚癖好来撩拨，直到这个被挑起的奴隶因${his}鸡巴上的压力而流下眼泪。`);
				}
			} else if (eventSlave.fetish === "cumslut" && PC.balls >= 14) {
				if (canSee(eventSlave)) {
					r.push(`${He} 疑惑你是什么意思，直到你开始情色地抚摸自己硕大的睾丸并缓缓脱衣。你迅速让自己勃起，开始撸动。${He} 看到这一幕呻吟起来，想到你即将射出的精液便舔了舔${his}嘴唇，同时${his}的阴茎迅速变硬。你挑逗自己，渲染你的高潮会有多么巨大而狼藉，让${him}因煎熬的性兴奋而颤抖。你呻吟着感受到即将射精的鲜明感觉，大量精液穿过你的身体，需要一些时间才能释放。你抱住自己的睾丸，反复挺动，直到精液的浪潮硬生生冲出你跳动的阴茎。你如释重负地叹了口气，纯粹是为了在${his}面前炫耀。`);
				} else {
					r.push(`${He} 疑惑你是什么意思，直到你脱光衣服，把${his}的脸直接按到自己硕大的睾丸上。${He} 试图往后缩，将${his} ${hands}凑向那巨大的球体。你抓住它们，用一只来按摩你的睾丸，好为${him}酝酿一大发精液，另一只则帮你撸动。你能感觉到${him}因${his}阴茎上的压力而颤抖。你不仅用精液糊了${him}一身，还大声地如释重负地叹气，纯粹是为了炫耀。`);
				}
			} else if (eventSlave.fetish === "boobs" && PC.boobs >= 1400) {
				if (canSee(eventSlave)) {
					r.push(`${He}不明白你的意思，直到你收回双臂，迫使你巨大的`);
					if (PC.boobsImplant !== 0) {
						r.push(`fake`);
					}
					r.push(`乳房从上衣中弹出。${He}看到这一幕发出低吼，${his}的阴茎在看到你令人印象深刻的胸部后迅速变硬。你确保以各种可能的方式利用${his}对乳房的癖好，直到被激起的奴隶因对${his}阴茎的压力而哭泣。`);
				} else {
					r.push(`${He}疑惑你是什么意思，直到你抓住${his}的头，把${his}的脸按在你巨大的`);
					if (PC.boobsImplant !== 0) {
						r.push(`fake`);
					}
					r.push(`乳房。${He} 试图往后缩，把${his} ${hands}凑向你的乳房。你继续把${his}的脸埋在你的胸脯里，同时${he}开始揉捏你。${He}因这触感而呻吟，${his}的阴茎在感受到你可爱的奶子时迅速硬起。你尽可能地利用${his}的乳房癖好来撩拨，直到这个被挑起的奴隶因${his}鸡巴上的压力而流下眼泪。`);
				}
			} else if (eventSlave.attrXX > 70 && eventSlave.attrXY < 50 && PC.title === 0 && PC.vagina !== -1 && PC.dick === 0) {
				if (canSee(eventSlave)) {
					r.push(`${He} 不明白你是什么意思，直到你开始脱衣舞。${He} 看到这一幕呻吟起来，${his} 的阴茎在看到你的乳房和阴部后迅速变硬。你知道 ${he} 觉得女性身体多么令人兴奋，你利用这一点，直到被唤起的奴隶因 ${his} 阴茎上的压力而流泪。`);
				} else {
					r.push(`${He} 不明白你是什么意思，直到你抓住 ${his} 的头，把 ${his} 的脸按进你的阴部。${He} 试图后退，把 ${his} ${hands} 带到你的臀部。你继续用 ${his} 的脸摩擦自己，同时开始抚摸你，享受着你的女性特征。${He} 呻吟着，${his} 的阴茎在感受到你的曲线和那`);
					if (canSmell(eventSlave)) {
						r.push(`scent of`);
					} else {
						r.push(`warmth from`);
					}
					r.push(`你的兴奋。你知道 ${he} 多么容易被女性的形体所激发，你利用这一点，直到被激得兴奋的奴隶因 ${his} 的阴茎承受的压力而泪流满面。`);
				}
			} else {
				if (canSee(eventSlave)) {
					r.push(`${He} 不明白你是什么意思，直到你开始脱衣舞。${He} 看到这一幕呻吟起来，${his} 的阴茎在看到你的勃起后迅速变硬。你知道 ${he} 觉得男性身体多么令人兴奋，你利用这一点，直到被唤起的奴隶因 ${his} 阴茎上的压力而流泪。`);
				} else {
					r.push(`${He} 不明白你是什么意思，直到你抓住 ${his} 的头，把 ${his} 的脸按向你的阴茎。${He} 试图后退，把 ${his} ${hands} 带到你的睾丸处。你继续用 ${his} 的脸摩擦自己，同时开始抚摸你，享受着你的男性特征。${He} 呻吟着，${his} 的阴茎在感受到你的阴茎贴着脸时迅速变硬，并且`);
					if (canSmell(eventSlave)) {
						r.push(`scent of`);
					} else {
						r.push(`warmth from`);
					}
					r.push(`你的兴奋和精液。你知道 ${he} 对男性身体有多么着迷，你利用这一点，直到被激得兴奋的奴隶因 ${his} 的阴茎承受的压力而泪流满面。`);
				}
			}
			r.push(`你离开时，${him}处于比${he}开始时<span class="trust dec">糟糕的状态，</span>因为${he}比以往任何时候都更欲火中烧，却仍未得到任何满足的释放。但那是${his}的问题，不是你的。`);
			if (PC.belly >= 10000) {
				r.push(`即使怀着如此沉重的身孕，知道自己仍能让一根阴茎充分勃起，感觉真好。`);
			}
			eventSlave.trust -= 4;
			return r;
		}
	}
};
