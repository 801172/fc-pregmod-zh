App.Events.RESSDickgirlPC = class RESSDickgirlPC extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.dick > 0,
			() => V.PC.boobs >= 300,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canSee,
				s => s.devotion > -20,
				s => s.devotion <= 50,
				s => (s.attrXY <= 35 && s.attrXX > 65) || (s.attrXY > 65 && s.attrXX <= 35),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const PC = V.PC;
		const belly = bellyAdjective(eventSlave);
		const arms = hasBothArms(eventSlave) ? "arms" : "arm";

		App.Events.drawEventArt(node, eventSlave);

		App.Events.addParagraph(node, [
			`刚享用完一名奴隶，你便在生态建筑中为此设置的淋浴间之一快速冲洗了一下事后身体。神清气爽地走出来，你迎面遇上`,
			App.UI.DOM.combineNodes(contextualIntro(PC, eventSlave, true), ","),
			`正在处理${his}被分配的事务。${His} ${App.Desc.eyesColor(eventSlave)}与你的目光惊讶地交汇了一瞬，然后顺从地垂了下去。`
		]);

		let r = [];
		r.push(`随着 ${his} 的目光沿着你的身体向下移至地面，`);
		if (eventSlave.attrXY <= 35) {
			r.push(`它在你的身上停留了片刻`);
			if (PC.boobs >= 1400) {
				r.push(`enormous`);
				if (PC.boobsImplant > 0) {
					r.push(`chest balloons`);
				} else {
					r.push(`cow tits`);
				}
			} else if (PC.boobs >= 1200) {
				r.push(`huge,`);
				if (PC.boobsImplant > 0) {
					r.push(`clearly fake`);
				} else {
					r.push(`heavy`);
				}
				r.push(`breasts`);
			} else if (PC.boobs >= 1000) {
				r.push(`big`);
				if (PC.boobsImplant > 0) {
					r.push(r.pop() + `, perky`);
				}
				r.push(`breasts`);
			} else if (PC.boobs >= 800) {
				r.push(`generous breasts`);
			} else if (PC.boobs >= 650) {
				r.push(`handfilling breasts`);
			} else if (PC.boobs >= 500) {
				r.push(`average breasts`);
			} else if (PC.boobs >= 300) {
				r.push(`small breasts`);
			}
			r.push(`继续向下追踪。当它到达你仍然半硬的阴茎时，由于刚刚的性行为和温暖的淋浴，${he}感到不适并僵硬起来。`);
		} else {
			r.push(`${he}移开${his}的目光，避开你的`);
			if (PC.boobs >= 1400) {
				r.push(`enormous, bare`);
				if (PC.boobsImplant > 0) {
					r.push(`chest balloons`);
				} else {
					r.push(`cow tits`);
				}
			} else if (PC.boobs >= 1200) {
				r.push(`huge, bare,`);
				if (PC.boobsImplant > 0) {
					r.push(`clearly fake`);
				} else {
					r.push(`heavy`);
				}
				r.push(`breasts`);
			} else if (PC.boobs >= 1000) {
				r.push(`big, bare`);
				if (PC.boobsImplant > 0) {
					r.push(r.pop() + `, perky`);
				}
				r.push(`breasts`);
			} else if (PC.boobs >= 800) {
				r.push(`generous, bare breasts`);
			} else if (PC.boobs >= 650) {
				r.push(`handfilling, bare breasts`);
			} else if (PC.boobs >= 500) {
				r.push(`average, bare breasts`);
			} else if (PC.boobs >= 300) {
				r.push(`small, bare breasts`);
			}
			r.push(`尽可能地，${he}迅速向下看。${His}的目光在你的阴茎上停留了一瞬，它仍因性爱和温暖的淋浴而半硬，但${he}因不适而变得坚硬。`);
		}
		r.push(`${He}不舒服地咽了口唾沫，僵在原地盯着地板。${His}的眼睛再次向上瞥去，偷偷看了一眼`);
		if (eventSlave.attrXY <= 35) {
			r.push(`你的胸部和认真地避开你的阴茎。`);
		} else {
			r.push(`your dick`);
			if (PC.balls >= 8) {
				r.push(`以及巨大的睾丸，同时`);
			} else {
				r.push(`and`);
			}
			r.push(`刻意避开你的乳房。`);
		}
		if (!canTalk(eventSlave)) {
			r.push(`${He}行了个正式的问候礼，双手因紧张而颤抖。`);
		} else {
			r.push(
				Spoken(eventSlave, `"Um, hi, ${Master},"`),
				`${he} ${say}s 紧张地。`
			);
		}
		App.Events.addParagraph(node, r);
		if (eventSlave.attrKnown !== 1) {
			App.Events.addParagraph(node, [`就这样，关于${his}对女孩和男孩的感情的谜团<span class="lightcoral">解开了。</span>`]);
			eventSlave.attrKnown = 1;
		}

		App.Events.addResponses(node, [
			new App.Events.Result(`允许${him}以${he}能接受的方式为你服务`, permit),
			new App.Events.Result(`强迫${him}当着你们所有人的面高潮`, force, virginityWarning()),
		]);

		/** @returns {string|undefined} */
		function virginityWarning() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0) && eventSlave.attrXY <= 35) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && canDoAnal(eventSlave) && (eventSlave.anus === 0) && eventSlave.attrXY <= 35) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		/** @returns {DocumentFragment} */
		function permit() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`可怜的 ${girl} 难以应对`);
			if (eventSlave.attrXY <= 35) {
				r.push(`伙计们，所以你决定对${him}好一点，并展现你女性化的一面。你轻柔地抬起${his} ${eventSlave.skin}的下巴，轻轻吻了${him}的嘴唇，把你的双乳完全贴紧${his}`);
				if (eventSlave.boobs > 5000) {
					r.push(`巨大的乳房，正被挤在你们两人之间。`);
				} else if (eventSlave.boobs > 1000) {
					r.push(`own lovely boobs.`);
				} else {
					r.push(`胸口。`);
				}
				r.push(`你向后侧方撅起臀部，让迅速硬起的阴茎避开${him}。你握住${his}的双手，引导它们移向你的`);
				if (PC.boobs >= 1400) {
					r.push(`enormous`);
					if (PC.boobsImplant !== 0) {
						r.push(`chest balloons.`);
					} else {
						r.push(`cow tits.`);
					}
				} else if (PC.boobs >= 1200) {
					r.push(`huge,`);
					if (PC.boobsImplant !== 0) {
						r.push(`clearly fake`);
					} else {
						r.push(`heavy`);
					}
					r.push(`乳房。`);
				} else if (PC.boobs >= 1000) {
					r.push(`big`);
					if (PC.boobsImplant !== 0) {
						r.push(r.pop() + `, perky`);
					}
					r.push(`乳房。`);
				} else if (PC.boobs >= 800) {
					r.push(`generous breasts.`);
				} else if (PC.boobs >= 650) {
					r.push(`handfilling breasts`);
				} else if (PC.boobs >= 500) {
					r.push(`average breasts`);
				} else if (PC.boobs >= 300) {
					r.push(`small breasts`);
				}
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`${He}犹豫了一下，显然对你允许${him}抚摸自己感到惊讶，但逐渐升起的性奋让${him}忘记了${his}的尴尬，${he}开始认真地玩弄你的乳房。你引导${his}的手指移到你的乳头上，${he}服从了这个无声的暗示，把更多注意力投向`);
				if (PC.lactation > 0) {
					r.push(`milky,`);
				} else {
					r.push(`hard,`);
				}
				r.push(`敏感的小突起。确信${he}已经明白了意思，你的手沿着${his}轻轻向下抚过`);
				if (eventSlave.weight > 190) {
					r.push(`voluminous`);
				} else if (eventSlave.belly >= 5000) {
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`gravid`);
					} else if (eventSlave.bellyImplant >= 3000) {
						r.push(`rounded`);
					} else {
						r.push(`swollen`);
					}
				} else if (eventSlave.weight > 30) {
					r.push(`soft`);
				} else if (eventSlave.muscles > 30) {
					r.push(`rock hard`);
				} else if (eventSlave.weight > 10) {
					r.push(`plush`);
				} else if (eventSlave.muscles > 5) {
					r.push(`toned`);
				} else {
					r.push(`soft`);
				}
				r.push(`身体并给予 ${his}`);
				if (eventSlave.butt > 15) {
					r.push(`obscene`);
				} else if (eventSlave.butt > 10) {
					r.push(`absurd`);
				} else if (eventSlave.butt > 6) {
					r.push(`monstrous`);
				} else if (eventSlave.butt > 3) {
					r.push(`healthy`);
				} else {
					r.push(`cute`);
				}
				r.push(`对臀部轻柔按摩。`);
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`${He} 闭着${his}眼睛，不会察觉到任何迹象：${he} 正在抚摸，同时正被一个长着阴茎的人抚摸。${His} 的性奋迅速攀升，你的也是。你分别用手照顾你们两人来解决这一局面：你熟练地让自己达到高潮，同时给予 ${his}`);
				if (canDoVaginal(eventSlave)) {
					r.push(`clit`);
				} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`own erection`);
				} else if (eventSlave.dick > 6 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`fat member`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`soft member`);
				} else if (eventSlave.chastityPenis === 1) {
					r.push(`nipples`);
				} else if (eventSlave.chastityVagina) {
					r.push(`nipples`);
				} else {
					r.push(`soft perineum`);
				}
				r.push(`一些手部刺激，把${him}推过了临界点。${He}缓缓睁开${his}双眼，<span class="devotion inc">感激</span>你如此仁慈。`);
			} else if (eventSlave.attrXX <= 35) {
				r.push(`女孩们，因此你决定对${him}温柔一些，并展现出你阳刚的一面。你粗暴地抓住${his}的脖子侧面，把${him}往下拉，迫使${him}跪到${his}膝盖上。${He}顺从地照做，${his}的视野里充满你迅速硬挺的肉棒。`);
				if (eventSlave.teeth === "removable") {
					r.push(`${He}迅速取出${his}可拆卸的牙齿，准备向你献上${his}柔软的面部小穴。`);
				} else if (eventSlave.teeth === "pointy") {
					r.push(`${He}小心地用${his}舌头舔过${his}骇人的牙齿，然后大大张开${his}下颚，准备好让${his}獠牙远离你的肉棒。`);
				} else if (eventSlave.teeth === "fangs") {
					r.push(`${He} 小心地用 ${his} 舌头舔过 ${his} 尖牙，然后大大张开 ${his} 下颚，准备让 ${his} 牙齿避开你的肉棒。`);
				} else if (eventSlave.teeth === "fang") {
					r.push(`${He}准备从一个角度迎合你，以免${his}的尖牙碰到你的阳具。`);
				} else if (eventSlave.teeth === "straightening braces" || eventSlave.teeth === "cosmetic braces") {
					r.push(`${He}用${his}的舌头舔过${his}的牙套，然后张大嘴，小心不让${his}的牙齿矫正器碰到你的阴茎。`);
				} else if (eventSlave.teeth === "gapped") {
					r.push(`${He}用${his}舌头舔过${his}门牙的缺口，然后张大嘴。`);
				}
				r.push(`${He} 毫不犹豫地把你含进 ${his} 嘴里，并闭着 ${his} 眼睛。${He} 明显把全部 ${his} 注意力集中在你的鸡巴上，无视那对正随着你开始惬意地摇摆臀部而在 ${his} 头顶上方晃动的乳房。`);
				App.Events.addParagraph(frag, r);
				App.Events.addParagraph(frag, [`你带着占有欲，用手指穿过 ${his} ${eventSlave.hColor} 头发，并让 ${him} 知道 ${he} 是个多么棒的小口交者。${He} 顺从地呻吟着回应，那哼鸣声感觉太美妙了，于是你命令 ${him} 再来一次。知道你在善待 ${him}，让 ${his} 暂时忽略你更女性化的特征，${he} 尽 ${his} 所能取悦你，尽 ${he} 所能哼鸣着，并用双手取悦你的根部和睾丸。你把精液射在了 ${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}，${he}将其全部吞下。${He}缓缓睁开${his}双眼，<span class="trust inc">如释重负</span>，因为你如此仁慈。`]);
			}
			eventSlave.trust += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return frag;
		}

		/** @returns {DocumentFragment} */
		function force() {
			const frag = new DocumentFragment();
			r = [];
			r.push(`思想狭隘的${girl}难以接受`);
			if (eventSlave.attrXY <= 35) {
				r.push(`伙计们，所以 ${he} 得以和你的鸡巴共度一段美好时光。你走进 ${him}，撞上那个惊讶的奴隶，把 ${him} 向后逼到远处的墙上。你亲吻 ${him}，捏 ${him}，并一直粗暴地揉摸 ${him}，同时恶意地把你的乳房压向 ${his}`);
				if (eventSlave.boobs > 5000) {
					r.push(`巨大的乳房，正被挤在你们两人之间。`);
				} else if (eventSlave.boobs > 1000) {
					r.push(`own lovely boobs.`);
				} else {
					r.push(`胸口。`);
				}
				r.push(`当 ${his}`);
				if (eventSlave.butt > 15) {
					r.push(`obscene`);
				} else if (eventSlave.butt > 10) {
					r.push(`absurd`);
				} else if (eventSlave.butt > 6) {
					r.push(`monstrous`);
				} else if (eventSlave.butt > 3) {
					r.push(`healthy`);
				} else {
					r.push(`cute`);
				}
				r.push(`臀部撞在墙上，你把自己猛撞向${him}。${He}不由自主地颤抖，因为${he}感觉到你们之间你逐渐硬起的阴茎。`);
				if (eventSlave.belly >= 5000) {
					r.push(`以及 ${his} 圆润的腹部`);
				}
				r.push(r.pop() + `，随后随着它迅速达到完全硬挺，被你们温暖的身体夹在中间。`);
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`你如此执着地与${him}热吻，以至于${he}喘不过气来，你开始对着${him}耸动身体，让阴茎在${his}上滑动`);
				if (eventSlave.belly >= 5000) {
					r.push(belly);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					}
				}
				r.push(`belly, thighs, and`);
				if (canDoVaginal(eventSlave)) {
					r.push(`labia.`);
				} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`own dick.`);
				} else if (eventSlave.dick > 6 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`fat cock.`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`limp member.`);
				} else if (eventSlave.chastityPenis === 1) {
					r.push(`caged dick.`);
				} else if (eventSlave.chastityVagina) {
					r.push(`chastity belt.`);
				} else {
					r.push(`soft perineum.`);
				}
				r.push(`${He}不适地颤抖着，当${he}意识到${he}正在变得兴奋，${his}`);
				if (eventSlave.vagina > -1) {
					r.push(`pussy moistening`);
				} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`dick hardening`);
				} else if (eventSlave.dick > maxErectionSize(eventSlave) && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`阴茎艰难地充血勃起`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
					r.push(`女屌开始渗出前列腺液`);
				} else if (eventSlave.chastityPenis === 1) {
					r.push(`贞洁笼越来越紧`);
				} else {
					r.push(`小小的前穴开始渗出前列腺液`);
				}
				r.push(`由于${his}对阴茎缺乏食欲，但仍然会受到刺激。`);
				if (!canDoAnal(eventSlave) && !canDoVaginal(eventSlave)) {
					r.push(`${He}知道当你推${him}时会发生什么`);
					if (eventSlave.belly >= 300000) {
						r.push(`在${his}的${belly}肚子上方，`);
					} else {
						r.push(`to ${his} knees,`);
					}
					r.push(`而${his}尽力放松。`);
					App.Events.addParagraph(frag, r);
					App.Events.addParagraph(frag, [`${He}紧紧闭上${his}眼睛，把${his}嘴抿得更紧，而你用肉棒戳弄${his}的脸。你对${his}的不情愿感到不耐，便粗鲁地命令${him}睁开${his}眼睛，看看这根${he}很快就要${canPenetrateThroat(V.PC) ? 的肉棒`deepthroating` : `sucking`}。${He}服从了，但很不情愿，并稳住${himself}以承受${canPenetrateThroat(V.PC) ? `its length` : `it`}。你告诉${him}尽${his}所能看着，然后开始挺动。${He}从${canPenetrateThroat(V.PC) ? 发出呻吟`internal fullness` : `sensation`} 以及性困惑。${He} 尽 ${he} 所能盯着你的阴茎，被它插入 ${his} 嘴里的景象以及 ${his} 嘴唇 ${canPenetrateThroat(V.PC) ?  的感觉所迷住`around its girth` : `wrapped around it`}.`]);
					r = [];
					r.push(`${He}把手滑到${his}的胯部，${his}的情欲压过了${his}的喜好。${He}可怜地呜咽着，看着并感受着${himself}不断累积，走向不可避免的高潮。你娴熟地控制着${him}，一直忍到${his}高潮的边缘，然后把精液深深射进${him}体内。内部的热感、你的阴茎在${his}口中收紧抽动，以及你显而易见的快感，迫使${him}越过临界点，${he}高潮得如此猛烈，以至于${he}被你的阴茎呛到。你从${him}中抽出，${he}挣扎着喘匀${his}呼吸，这一动作让一团${his}主人的精液顺着${his}的下巴流下。`);
					seX(eventSlave, "oral", PC, "penetrative", 7);
				} else if (eventSlave.belly >= 10000) {
					r.push(`${He}知道当你推${him}时会发生什么`);
					if (eventSlave.belly >= 300000) {
						r.push(`在${his}的${belly}肚子上方，`);
					} else {
						r.push(`to ${his} knees,`);
					}
					r.push(`而${his}尽力放松。`);
					App.Events.addParagraph(frag, r);
					r = [];
					r.push(`${He}紧紧闭起${his}双眼，而你则挪动身体进入${his}`);
					if (canDoVaginal(eventSlave)) {
						if (eventSlave.vagina > 2) {
							r.push(`cavernous cunt.`);
						} else if (eventSlave.vagina > 1) {
							r.push(`welcoming pussy.`);
						} else {
							r.push(`tight flower.`);
						}
					} else {
						if (eventSlave.anus > 2) {
							r.push(`unresisting asspussy.`);
						} else if (eventSlave.anus > 1) {
							r.push(`welcoming butthole.`);
						} else {
							r.push(`tight anus.`);
						}
					}
					r.push(`你安顿好后，粗声命令${him}睁开${his}眼睛，往${him}身后看。${He}不情愿地照做了，尽${he}所能弯下身子，看看你离得有多近。${He}看不到它从何处进入${his}`);
					if (canDoVaginal(eventSlave)) {
						r.push(`womanhood,`);
					} else {
						r.push(`bowels,`);
					}
					r.push(`但${he}对此心知肚明。你让${him}尽${his}所能看着，然后开始抽插。${He}因姿势别扭、体内充盈和性困惑而呻吟。${he}尽${he}所能转过身来，凝视着你把${his}身体抽插的景象，看得入了迷。`);
					if (canDoVaginal(eventSlave)) {
						r.push(VCheck.Vaginal(eventSlave, 7));
					} else {
						r.push(VCheck.Anal(eventSlave, 7));
					}
					App.Events.addParagraph(frag, r);
					r = [];
					r.push(`你把手伸到${him}身下，开始用手刺激${him}。${He}可怜兮兮地呜咽着，看着并感受着${himself}逐渐逼近不可避免的高潮。你熟练地操控着${him}，把${him}带到高潮边缘，然后把精液深深射进${him}体内。内部的热感、你的阴茎在${him}体内的收紧与抽动，以及你显而易见的快感，迫使${him}越过高潮边缘，${he}高潮得如此剧烈，以至于${he}不由自主地在你身上扭动。你放开${him}，${he}勉强扶住${himself}，没让${himself}瘫倒，这一动作让一团${his}主人的精液顺着${his}大腿流下。`);
				} else {
					r.push(`${He} 知道接下来会发生什么：当你把 ${his} 的躯干按得更紧，又伸手把 ${his} 的膝盖拉起来夹住你的腰时，${He} 便尽 ${his} 所能放松下来。`);
					App.Events.addParagraph(frag, r);
					r = [];
					r.push(`${He}紧紧闭起${his}双眼，而你则挪动身体进入${his}`);
					if (canDoVaginal(eventSlave)) {
						if (eventSlave.vagina > 2) {
							r.push(`cavernous cunt.`);
						} else if (eventSlave.vagina > 1) {
							r.push(`welcoming pussy.`);
						} else {
							r.push(`tight flower.`);
						}
					} else {
						if (eventSlave.anus > 2) {
							r.push(`unresisting asspussy.`);
						} else if (eventSlave.anus > 1) {
							r.push(`welcoming butthole.`);
						} else {
							r.push(`tight anus.`);
						}
					}
					r.push(`一旦你确信自己的阴茎已经稳稳插入${him}体内，而且不会把${him}摔下去，你就粗暴地命令${him}睁开${his}眼睛往下看。${He}不情愿地服从了，尽${he}所能弯下身，去看你阴茎的根部，那里它`);
					if (canDoVaginal(eventSlave)) {
						r.push(`enters ${his} womanhood.`);
					} else {
						r.push(`disappears beneath`);
						if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
							r.push(`${his} 自己竖起阴茎。`);
						} else if (eventSlave.dick > 6 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
							r.push(`${his} 拥有一个垂下的阴茎。`);
						} else if (eventSlave.chastityPenis === 1) {
							r.push(`${his} chastity.`);
						} else {
							r.push(`${him}。${He}看不到它进入${his}肠道的位置，但${he}对此非常清楚。`);
						}
					}
					r.push(`你让${him}尽${his}所能看着，然后开始抽插。${He}因姿势别扭、体内充盈和性困惑而呻吟。${he}几乎被弯成两半，凝视着你的阴茎深入${his}身体的景象，看得入了迷。`);
					if (canDoVaginal(eventSlave)) {
						r.push(VCheck.Vaginal(eventSlave, 7));
					} else {
						r.push(VCheck.Anal(eventSlave, 7));
					}
					App.Events.addParagraph(frag, r);
					r = [];
					r.push(`你把手伸到你们两人之间，开始用手刺激${him}。${He}可怜兮兮地呜咽着，看到并感觉到${himself}逐渐逼近不可避免的高潮。你熟练地操控${him}，把${him}带到高潮边缘，然后把精液深深射进${him}体内。内部的灼热感、你的阴茎在${him}体内收紧和抽动，以及你显而易见的愉悦，将${him}推过了临界点，${he}高潮得如此猛烈，以至于${he}在你的掌握中不由自主地扭动。你松开${him}，${he}勉强用颤抖的双腿稳住${himself}，这一动作让一团${his}主人的精液顺着${his}的大腿流下。`);
				}
				App.Events.addParagraph(frag, r);
				r = [];
				r.push(`这一周里，你强迫${him}每天达到高潮，你的阴茎在${him}体内进进出出。这很难，每天在顺从的奴隶${girl}体内射精，但你做出了必要的牺牲。`);
				if (random(1, 2) === 1) {
					r.push(`几天后，${he} 的 <span class="green"> 显然在重新考虑 ${his} 之前对鸡巴的犹豫。</span>`);
					eventSlave.attrXY += 5;
				} else {
					r.push(`${He}像个好奴隶一样承受着。${His}对阳具的厌恶没有改变，但${he}越来越擅长<span class="devotion inc">压制${his}自己的倾向</span>，并充当你的精液容器。`);
					eventSlave.devotion += 4;
				}
			} else if (eventSlave.attrXX <= 35) {
				r.push(`女孩们，所以${he}可以花些时间与你共度一段美好的时光。你亲吻${him}，用舌头挑逗着${him}，并将你的乳房恶意地压在${his}身上`);
				if (eventSlave.boobs > 5000) {
					r.push(`巨大的乳房，正被挤在你们两人之间。`);
				} else if (eventSlave.boobs > 1000) {
					r.push(`own lovely boobs.`);
				} else {
					r.push(`胸口。`);
				}
				r.push(`${He}不由自主地从你身边缩开，但你用充满爱意的手抚过${his}的太阳穴、${his}的颈侧和${his}的上臂。${He}不由自主地颤抖，你几乎能透过相贴的嘴唇感觉到${him}对${himself}的憎恨。你把臀部向后并向一侧挪开，让阴茎完全避开${him}。就${he}所能感觉到的而言，你身上只有乳房和女性的嘴唇。`);
				App.Events.addParagraph(frag, r);
				r = [];
				if ((eventSlave.toyHole === "dick" || V.policies.sexualOpenness === 1) && canPenetrate(eventSlave)) {
					r.push(`你向前走去，把${him}压在远处的墙上，然后转过身，用你的把${him}抵在墙上`);
					if (eventSlave.belly >= 5000) {
						r.push(`臀部，一路挪到 ${his} ${belly} 的腹部下方`);
					} else {
						r.push("臀部。");
					}
					r.push(`当${he}犹豫不决、不知该如何是好时，你抓住${his}的双手，将它们放在你的`);
					if (PC.butt >= 5) {
						r.push(`enormous,`);
						if (PC.buttImplant !== 0) {
							r.push(`beachball cheeks,`);
						} else {
							r.push(`wobbling ass,`);
						}
					} else if (PC.butt >= 4) {
						r.push(`huge,`);
						if (PC.buttImplant !== 0) {
							r.push(`balloon of an`);
						} else {
							r.push(`soft`);
						}
						r.push(`ass,`);
					} else if (PC.butt >= 3) {
						r.push(`big`);
						if (PC.buttImplant !== 0) {
							r.push(`fake`);
						}
						r.push(`ass,`);
					} else {
						r.push(`ass,`);
					}
					r.push(`像音乐老师引导学生的手一样引导着${him}。当${he}正确地抚摸着你的臀部时，你磨蹭着${him}一会儿，自己偷偷地笑着，感受到自己大腿之间一个不愿出现的勃起。满意后，你向前倾身，对齐你的`);
					if (PC.vagina !== -1) {
						r.push(`pussy`);
					} else {
						r.push(`asshole`);
					}
					r.push(`with ${his} dick head and push back into ${him}. You repeat until ${his} hips start moving on their own. You bite on your finger at the sensation of ${his} cock inside you and, using your other hand, begin to jerk yourself off. Except for your vigorous stroking with one hand, there's little to indicate to ${him} that you have a dick; it must feel as though ${he} 正在与一位美丽的女子做爱。 ${He} whimpers pathetically, seeing and feeling ${himself} build towards an inevitable orgasm. You manage ${him} skillfully, taking ${him} to the point of climax before enjoying your own orgasm. The heat of your insides, the tightening and twitching of your`);
					if (PC.vagina !== -1) {
						r.push(`vagina`);
					} else {
						r.push(`rectum`);
					}
					r.push(`环绕着${his}的阴茎，而你显而易见的愉悦将${him}推过了临界点，${he}高潮得如此猛烈，以至于${he}差点把你撞倒在地。你向前挪动，让${him}从你体内滑出。${He}清楚地看到了你仍然张开的`);
					if (PC.vagina !== -1) {
						r.push(`cunt`);
					} else {
						r.push(`anus`);
					}
					r.push(`begging for more`);
					if (eventSlave.balls > 0) {
						r.push(`当一团 ${his} 的精液从你身上滴落`);
					}
					r.push(r.pop() + `.`);
					App.Events.addParagraph(frag, r);
					r = [];
					r.push(`这一周里，你要求${him}每天重复这种性上令人困惑的表演。每天品尝一个顺从奴隶的阴茎都很困难，但你做出了必要的牺牲。`);
					tryKnockMeUp(PC, 40, 0, eventSlave);
				} else if (eventSlave.belly >= 150000) {
					r.push(`你向前走，把${him}按在远处的墙上，然后转过身，用屁股把${him}顶在墙上，慢慢挪到${his} ${belly}的肚子下面。当${he}犹豫着，不知道该怎么办时，你抓住${his}的手，把它们放在你的`);
					if (PC.butt >= 5) {
						r.push(`enormous,`);
						if (PC.buttImplant !== 0) {
							r.push(`beachball cheeks,`);
						} else {
							r.push(`wobbling ass,`);
						}
					} else if (PC.butt >= 4) {
						r.push(`huge,`);
						if (PC.buttImplant !== 0) {
							r.push(`balloon of an`);
						} else {
							r.push(`soft`);
						}
						r.push(`ass,`);
					} else if (PC.butt >= 3) {
						r.push(`big`);
						if (PC.buttImplant !== 0) {
							r.push(`fake`);
						}
						r.push(`ass,`);
					} else {
						r.push(`ass,`);
					}
					r.push(`像音乐老师引导学生的手一样引导着${him}。当${he}好好地抚摸你的臀部时，你对着${him}磨蹭了一会儿，暗自笑着，因为你感觉到`);
					if (canDoVaginal(eventSlave)) {
						r.push(`你背后逐渐产生了一种不情愿的热感。你感到满意，于是向后靠去，开始玩弄${his}的阴蒂，同时用另一只手自慰。`);
					} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
						r.push(`在你两腿之间，一个不愿的勃起正在形成。你感到愉悦，向后靠去，开始玩弄 ${his} 的阴茎，另一只手则用来自慰。`);
					} else if (eventSlave.dick > 6 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
						r.push(`你身后的巨大阴茎开始渗出液体，流到你的背上。你感到满意，向后靠去，开始玩弄${his}的阴茎，另一只手则用来自慰。`);
					} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
						r.push(`你身后的漂亮女孩开始渗出液体。你感到愉悦，向后靠去，开始玩弄${his}柔软的阴蒂，另一只手则用来自慰。`);
					} else if (eventSlave.chastityPenis === 1) {
						r.push(`一股不情愿的热意在你身后低处积聚。你满意地向后靠，开始挑逗${his}的贞操笼，另一只手自慰。`);
					} else if (eventSlave.chastityVagina) {
						r.push(`身后低处涌起一股不情愿的燥热。你满意地向后倚靠，开始挑弄${his}的贞操带，另一只手搓弄着自己。`);
					} else if (eventSlave.race === "catgirl") {
						r.push(`一股含蓄的热意在你身后积聚。你心满意足地向后靠去，开始抚摸${his}双腿间柔软丝滑的绒毛。`);
					} else {
						r.push(`一股含蓄的热意在你身后积聚。你心满意足地向后靠去，开始抚摸${his}双腿间柔软光滑的肌肤。`);
					}
					r.push(`除了你一只手用力撸动之外，几乎没有什么能让${him}察觉到你有鸡巴。${he}一定感觉像是${his}中间有个漂亮女人，正玩弄着${his}的屁股，而${he}用手帮${him}弄出来。当你高潮时，你格外热情地朝${him}顶去，让这种感觉更加完整。`);
					App.Events.addParagraph(frag, r);
					r = [];
					r.push(`在这一周里，你要求${him}每天重复这场性方面令人困惑的表演。每天都要贴着一名顺从的奴隶磨蹭确实很困难，但你做出了必要的牺牲。`);
				} else {
					r.push(`你走上前，把${him}压到远处的墙上，然后转过身，用屁股把${him}顶在墙上`);
					if (eventSlave.belly >= 10000) {
						r.push(`尽你所能用${his} ${belly}`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnancy`);
						} else {
							r.push(`belly`);
						}
						r.push(`pushing into you`);
					}
					r.push(r.pop() + `。当${he}犹豫着，不知道该怎么办时，你抓住${his}的手，把它们放在你的奶子上，像音乐老师引导学生的手一样引导${him}。当${he}正确地揉搓你的乳头时，你对着${him}磨蹭了一会儿，暗自咧嘴笑着，因为你感觉到`);
					if (canDoVaginal(eventSlave)) {
						r.push(`你背后有一个不愿出现的灼热感。你感到满意，于是将一只手绕到背后，开始玩弄${his}的阴蒂，同时用另一只手自慰。`);
					} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
						r.push(`你背后有一个不愿出现的勃起。你感到满意，于是将一只手绕到背后，开始玩弄${his}的阴茎，同时用另一只手自慰。`);
					} else if (eventSlave.dick > 6 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
						r.push(`你身后的巨大阴茎开始渗出液体。你满意地将一只手绕到身后，开始玩弄${his}的阴茎，另一只手则用来自慰。`);
					} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
						r.push(`你身后的漂亮女孩开始渗出液体。你满意地将手伸到背后，开始玩弄${his}柔软的阴蒂，同时用另一只手开始自慰。`);
					} else if (eventSlave.chastityPenis === 1) {
						r.push(`一股不情愿的热意在小腹后方积聚。你满意地将一只手绕到身后，开始挑逗 ${his} 的贞操笼，另一只手则撸动起来。`);
					} else if (eventSlave.chastityVagina) {
						r.push(`一股不情愿的热意在你身后低处积聚。你得意地把一只手绕到身后，开始挑逗${his}贞操，同时用另一只手自慰。`);
					} else if (eventSlave.race === "catgirl") {
						r.push(`你身后渐渐涌起一股羞怯的热意。你感到满意，把手绕到身后，开始抚摸${his}双腿之间柔软丝滑的毛发。`);
					} else {
						r.push(`你身后渐渐涌起一股羞怯的热意。你感到满意，把手绕到身后，开始抚摸${his}双腿之间柔软光滑的皮肤。`);
					}
					r.push(`除了你一只手用力撸动之外，几乎没有什么能让${him}察觉到你有鸡巴。${he}一定感觉像是${his} ${arms}里有个漂亮女人，正玩弄着${his}的胸部，而${he}用手帮${him}弄出来。你转过头去，在${his} ${eventSlave.faceShape}的脸上落下细碎的轻咬和亲吻，让这种感觉更加完整。`);
					App.Events.addParagraph(frag, r);
					r = [];
					r.push(`这一周内，你每天需要 ${him} 来重复这场性取向令人困惑的表演。每天让一名奴隶专门刺激你的乳头是一件很困难的事，但你还是做出了必要的牺牲。`);
				}
				if (random(1, 2) === 1) {
					r.push(`几天后，${he}的<span class="green">显然重新考虑了${his}之前对胸部和臀部的犹豫。</span>`);
					eventSlave.attrXX += 5;
				} else {
					r.push(`${He}像个好奴隶一样侍奉你的女性身体。${His}对与女孩做爱的厌恶没有改变，但${he}越来越擅长<span class="devotion inc">压制${his}自己的倾向</span>并充当你的玩物。`);
					eventSlave.devotion += 4;
				}
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
