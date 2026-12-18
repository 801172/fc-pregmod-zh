// cSpell:ignore Fingerfuuuck, Cliiiiiit, augh

App.Events.RESSLanguageLesson = class RESSLanguageLesson extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canStand,
				canHear,
				s => s.assignment !== Job.QUARTER,
				s => s.voice > 0,
				s => s.lips <= 95,
				s => s.mouthAccessory === "none",
				s => s.accent === 3,
				s => s.devotion <= 50,
				s => s.trust >= -20,
				s => (s.devotion >= -20 || s.trust <= 20),
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {His, He, he, his, him, himself} = getPronouns(eventSlave);
		const {himselfP} = getPronouns(V.PC).appendSuffix("P");
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(`在你面前接受检查的是`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
		r.push(`顺从的 ${SlaveTitle(eventSlave)} 已经完成了正常检查的预定动作，你已经到达了例行程序中通常会问奴隶几个问题、给 ${him} 下几个命令或与 ${him} 交配的部分。${His}`);
		if (canSee(eventSlave)) {
			r.push(`${App.Desc.eyesColor(eventSlave)} 正密切注视着你，`);
		} else {
			r.push(`脸正对着你，`);
		}
		r.push(`而${he}正仔细听着指令。这大概是因为语言方面的焦虑：${he}能理解最直截了当的命令，但给${him}下命令往往成了一种`);
		if (canSee(eventSlave)) {
			r.push(`指指点点并做着手势，或者当那不管用时，就只是`);
		} else {
			r.push(`沮丧，最后你只是`);
		}
		r.push(`推拉着 ${his} 通常顺从的身体，使其摆到正确的位置。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`给${him}上私人语言课`, language),
			new App.Events.Result(`教${him}身体部位的名称`, bodyParts),
		]);

		/** @returns {DocumentFragment} */
		function language(){
			const frag = document.createDocumentFragment();
			r = [];

			r.push(`你命令${him}坐到你旁边。果不其然，${he}犹豫了，但${he}似乎听懂了“坐到你旁边”这部分，小心翼翼地走了过来，`);
			if (canSee(eventSlave)) {
				r.push(`watching you`);
			} else {
				r.push(`listening`);
			}
			r.push(`专注地留意是否有任何迹象表明${he}误解了你。一到那里，${he}便停下脚步，膝盖半弯着，${he}则对${himself}反复揣测，不确定${he}是否应该坐下。你在心里叹了口气，抓住`);
			if (eventSlave.belly >= 5000) {
				if (eventSlave.piercing.navel.weight > 0) {
					r.push(`从${his}肚子上的${belly}垂下的穿孔饰品`);
				} else {
					r.push(`${his} ${belly} belly`);
				}
			} else if (eventSlave.piercing.nipple.weight > 0) {
				r.push(`a nipple piercing`);
			} else if (eventSlave.nipples === "fuckable") {
				r.push(`a nipplecunt`);
			} else if (eventSlave.lactation > 0) {
				r.push(`a milky nipple`);
			} else {
				r.push(`a nipple`);
			}
			r.push(`并轻轻向下拉。`, Spoken(eventSlave, `"Sorry ${Master},"`), `${he} 用${his}野蛮的 ${eventSlave.nationality !== "Stateless" ? `${aNational(eventSlave.nationality)}` : ""} accent, and sits`);
			if (eventSlave.belly >= 5000) {
				r.push(`carefully down.`);
			} else {
				r.push(`hurriedly down.`);
			}
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`你复习了“下一个”，表扬${him}学会了这个词，然后继续教“坐”、“站”以及其他诸如此类的实用词汇，教这个赤裸的奴隶学习${V.language}语，他/她正坐着`);
			if (eventSlave.belly >= 10000 || eventSlave.weight >= 130) {
				r.push(`heavily`);
			} else if (hasBothLegs(eventSlave)) {
				r.push(`cross-legged`);
			}
			r.push(`在你身旁。${He}全神贯注地听着，温顺地鹦鹉学舌，显然在尽${his}最大努力讨人欢心，但你注意到一种怀疑，随着课程推进慢慢消退。${He}显然很难相信${his}主人会为了${his}词汇课而麻烦${himselfP}。你每天和${him}一起练习好几次，而${he}如此勤奋，以至于到周末时，${he}<span class="improvement">开始让${himself}被理解，</span>尽管${his}口音仍然相当糟糕。`);
			eventSlave.accent--;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function bodyParts(){
			const frag = document.createDocumentFragment();

			r = [];
			r.push(`你命令${him}站在你旁边。${He}犹豫了一下，但最终处理了指令并`);
			if (canWalk(eventSlave)) {
				r.push(`hurries`);
			} else {
				r.push(`shuffles`);
			}
			r.push(`结束。当${he}停下来时，${he}倒吸一口气，发现你正抓住${him}的`);
			if (hasBothArms(eventSlave)) { // really going all in here
				r.push(`双手。你轻轻抬起它们，将它们`);
				if (canSee(eventSlave)) {
					r.push(`进入 ${his} 的视野，`);
				} else {
					r.push(`to ${his} attention,`);
				}
				r.push(`并告诉${him}，这些是${his}的手。"${Spoken(eventSlave, "Hands")}，"${he}鹦鹉学舌般地重复着，${V.language}明白这是一堂语言课。你自己的双手滑过${his}的手腕，握住${his}`);
				if (eventSlave.weight > 160) {
					r.push(`fat`);
				} else if (eventSlave.weight > 95) {
					r.push(`chubby`);
				} else if (eventSlave.muscles > 5) {
					r.push(`toned`);
				} else {
					r.push(`soft`);
				}
				r.push(`forearms, producing a little shiver; you name them, and ${he} repeats after you, "${Spoken(eventSlave, "Arms")}." You reach`);
			} else {
				r.push(`手。你轻轻抬起它，将它带到`);
				if (canSee(eventSlave)) {
					r.push(`进入 ${his} 的视野，`);
				} else {
					r.push(`to ${his} attention,`);
				}
				r.push(`并且告诉 ${him} 这是 ${his} 的手。“手，”${he} 重复道，${V.language} 明白这是一堂语言课。你自己的手滑过 ${his} 的手腕，握住 ${his}`);
				if (eventSlave.weight > 160) {
					r.push(`fat`);
				} else if (eventSlave.weight > 95) {
					r.push(`chubby`);
				} else if (eventSlave.muscles > 5) {
					r.push(`toned`);
				} else {
					r.push(`soft`);
				}
				r.push(`前臂，引起一阵轻微颤抖；你说出名称，${he}跟着你重复：“手臂。”你伸手`);
			}
			if (eventSlave.height >= 185) {
				r.push(`要向上走很长一段才能到达那高高的`);
			} else if (eventSlave.height >= 160) {
				r.push(`up to caress the`);
			} else {
				r.push(`伸手去触碰那娇小的`);
			}
			r.push(`占有性地搂住奴隶的肩膀，并给她们命名。`, Spoken(eventSlave, `"Shoulder."`));
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`你从那里继续。`, Spoken(eventSlave, `"脖子。下巴。嘴唇。胸部。乳头。${eventSlave.nipples === "fuckable" ? "N-nipplecunts" : "N-nipples"}。腹部。臀部，"`));
			if (eventSlave.dick > 0) {
				if (eventSlave.balls > 0) {
					r.push(Spoken(eventSlave, `c-cock, oh ${Master}, p-please, augh, balls,`));
				} else {
					r.push(Spoken(eventSlave, `b-贱人阴蒂，哦 ${Master}，p-请，`));
				}
			}
			if (eventSlave.vagina > -1) {
				r.push(Spoken(eventSlave, `阴蒂。Cliiiiiit，哦${Master}的n-nuh，`));
			}
			r.push(Spoken(eventSlave, `Butt," and finally, "B-butt, um, butthole."`));
			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, [
				new App.Events.Result(`Now let ${him} review`, review),
				canDoVaginal(eventSlave)
					? new App.Events.Result(`涵盖一些性词汇，并确保 ${he} 不会忘记`, sexual, eventSlave.vagina === 0 ? `此选项将夺走${his}的童贞` : null)
					: new App.Events.Result(),
				canDoAnal(eventSlave)
					? new App.Events.Result(`掩盖一些肛交相关的术语，并确保${he}不会忘记`, anal, eventSlave.anus === 0 ? `此选项将剥夺 ${his} 的肛门处女膜` : null)
					: new App.Events.Result(),
				canPenetrate(eventSlave) && isPlayerReceptive(eventSlave)
					? new App.Events.Result(`涵盖一些课外词汇，看看 ${he} 是否记得住`, fuckMe, PCPenetrationWarning())
					: new App.Events.Result(),
			]);

			/** @returns {string[]} */
			function review() {
				r = [];
				r.push(`你让 ${him} 再做一次检查流程，用 ${himself} 讲述。${He} 立刻明白了，急忙回到你的桌前站好，眉头紧锁，而 ${he} 则在努力把词汇记在 ${his} 脑子里。${He} 依次向你展示 ${his} 身体的每个部位，并把所有描述 ${his} 身体的术语都答得完全正确——从法律意义上讲，那其实是 <i>你的</i>身体，你所拥有的众多身体之一——当然，${he} 是用 ${his} 糟糕的 ${eventSlave.nationality !== "Stateless" ?  重复这些词的`${aNational(eventSlave.nationality)}` : ""}口音。${He}甚至<span class="trust inc">有自信</span>加入一点花哨的动作：${he}说`);
				if (eventSlave.belly >= 10000) {
					r.push(`"肚子！" 带着调情的强调，性感地抚摸着它。`);
				} else if (eventSlave.boobs > 3000) {
					r.push(Spoken(eventSlave, `"Boobs!"`), `带着调情的意味，为你晃动着它们。`);
				} else if (eventSlave.dick > 0 && eventSlave.balls > 0) {
					r.push(Spoken(eventSlave, `"Cock!"`), `语气挑逗地强调，让它为你弹跳。`);
				} else if (eventSlave.dick > 0) {
					r.push(Spoken(eventSlave, `"Bitchclit!"`), `语气挑逗地强调，让它为你摆动。`);
				} else if (eventSlave.lips > 40) {
					r.push(Spoken(eventSlave, `"Lips!"`), `语气挑逗地强调，并朝你抛了个飞吻。`);
				} else if (eventSlave.butt > 4) {
					r.push(`"屁股！"带着挑逗的强调，为你晃了晃。`);
				} else {
					r.push(`"屁眼！" 带着调情的强调，弯下腰并`);
					if (!canDoAnal(eventSlave)) {
						r.push(`摇晃${his}的肛门贞操带朝你。`);
					} else {
						r.push(`winking it for you.`);
					}
				}
				eventSlave.trust += 4;
				return r;
			}

			/** @returns {string[]} */
			function sexual() {
				const {girlU, himU, hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

				r = [];
				r.push(`瞥一眼桌上的一台显示器，你会发现另一名奴隶因办事被带到顶层公寓的这片区域，${himU}已经停下脚步，疑惑地听着，想弄明白从你办公室里传出的这种古怪、口音浓重的吟唱是什么意思。很快，事情就变得显而易见了。`);
				r.push(Spoken(eventSlave, `"Fingerfuuuck!"`));
				r.push(`传来${eventSlave.slaveName}的声音，响亮而清晰，而<span class="devotion inc">则迫切地想要取悦。</span> ${He}继续，从“阴蒂”移动到`);
				if (V.PC.dick !== 0) {
					r.push(Spoken(eventSlave, `"${Master} 的 ${V.PC.vagina !== -1 ? "futacock" : "cock"}，哦不，"`));
				} else {
					r.push(Spoken(eventSlave, `"Strap-on, oh no,"`));
				}
				r.push(`to repetition of`);
				r.push(Spoken(eventSlave, `"性交、性爱、嗯、操、干、呃、猛干，"`));
				r.push(`等等。就在偷听的 ${girlU} 觉得这已经变得单调乏味、转身要去忙 ${hisU} 的事情时，${eventSlave.slaveName} 的声音音调骤然拔高。"啊！<span class="trust dec">强奸！</span>`);
				r.push(Spoken(eventSlave, `Oh please, ${Master}, ohh, rape, rape,"`));
				r.push(`接着是许多含泪重复着${him}身上发生的事，最后是一声悲伤的`);
				if (V.PC.dick !== 0) {
					r.push(Spoken(eventSlave, `"C-creampie,"`));
				} else {
					r.push(`"Loosened,"`);
				}
				r.push(`用微弱而挫败的声音说。`);
				eventSlave.trust -= 2;
				eventSlave.devotion += 4;
				r.push(VCheck.Vaginal(eventSlave, 1));
				return r;
			}

			/** @returns {string[]} */
			function anal() {
				const {girlU, himU, hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

				r = [];
				r.push(`瞥一眼桌上的一台显示器，你会发现另一名奴隶因办事被带到顶层公寓的这片区域，${himU}已经停下脚步，疑惑地听着，想弄明白从你办公室里传出的这种古怪、口音浓重的吟唱是什么意思。很快，事情就变得显而易见了。`);
				r.push(Spoken(eventSlave, `"Fingerfuuuck!"`));
				r.push(`传来${eventSlave.slaveName}响亮而清晰的声音，<span class="devotion inc">急切地想要讨好。</span> ${He}继续说道，从“括约肌”到`);
				if (V.PC.dick !== 0) {
					r.push(Spoken(eventSlave, `"${Master} 的 ${V.PC.vagina !== -1 ? "futacock" : "cock"}，哦不，"`));
				} else {
					r.push(Spoken(eventSlave, `"Strap-on, oh no,"`));
				}
				r.push(`to repetition of`);
				r.push(Spoken(eventSlave, `"肛交、屁股性交、嗯、操屁眼、鸡奸、呃、操屁股，"`));
				const Assrape = Spoken(eventSlave, "Assrape");
				r.push(`等等。就在偷听的 ${girlU} 觉得这已经变得单调乏味、转身去办 ${hisU} 的事时，${eventSlave.slaveName} 的声音音调骤然拔高。"啊！<span class="trust dec">${Assrape}！</span>`);
				r.push(Spoken(eventSlave, `Oh please, ${Master}, ohh, assrape, assrape,"`));
				r.push(`接着是许多含泪重复着${him}身上发生的事，最后是一声悲伤的`);
				if (V.PC.dick !== 0) {
					r.push(Spoken(eventSlave, `"C-creampie,"`));
				} else {
					r.push(`"Gape,"`);
				}
				r.push(`用微弱而挫败的声音说。`);
				eventSlave.trust -= 2;
				eventSlave.devotion += 4;
				r.push(VCheck.Anal(eventSlave, 1));
				return r;
			}

			/** @returns {Array<string|HTMLElement>} */
			function fuckMe() {
				const {girlU, himU, hisU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

				r = [];
				r.push(`瞥一眼桌上的一台显示器，你会发现另一名奴隶因办事被带到顶层公寓的这片区域，${himU}已经停下脚步，疑惑地听着，想弄明白从你办公室里传出的这种古怪、口音浓重的吟唱是什么意思。很快，事情就变得显而易见了。`);
				r.push(Spoken(eventSlave, `"Erection!"`));
				r.push(`传来${eventSlave.slaveName}的声音，响亮而清晰，<span class="devotion inc">迫切地想要讨好。</span> ${He}继续说道，从“龟头”移向`);
				if (V.PC.vagina === 0) {
					r.push(`a surprised`);
					r.push(App.UI.DOM.makeElement('span', Spoken(eventSlave, `"Hymen!?"`), ["virginity", "loss"]));
					r.push(`化为一声叹息，愈发享受`);
					V.PC.vagina = 1;
				} else if (V.PC.vagina < 0 && V.PC.anus === 0) {
					r.push(`a surprised`);
					r.push(App.UI.DOM.makeElement('span', Spoken(eventSlave, `"Anus... virgin!?"`), ["virginity", "loss"]));
					r.push(`化为一声叹息，愈发享受`);
					V.PC.anus = 1;
				}
				r.push(Spoken(eventSlave, `"${Master} 的 ${V.PC.vagina !== -1 ? "pussy" : "butthole"}，啊，温暖，"`));
				r.push(`to repetition of`);
				r.push(Spoken(eventSlave, `"性交，性爱，嗯，操，配种，呃，骑乘，"`));
				const Orgasm = Spoken(eventSlave, "Orgasm");
				r.push(`等等。就在偷听的 ${girlU} 觉得这对 ${hisU} 的身心健康来说可能过于淫靡、转身去办 ${hisU} 的事时，${eventSlave.slaveName} 的声音音调骤然拔高。"啊！<span class="trust inc">${Orgasm}！</span>`);
				r.push(Spoken(eventSlave, `Oh ${Master}, ohh, orgasm, orgasm,"`));
				r.push(`接着是许多气喘吁吁地重复着即将发生的事，最后是一声狂喜的`);
				r.push(Spoken(eventSlave, `"C-creampie!"`));
				r.push(`用完全上气不接下气的声音。`);
				eventSlave.trust += 4;
				eventSlave.devotion += 4;
				if (V.PC.vagina !== -1) {
					seX(eventSlave, "penetrative", V.PC, "vaginal");
					tryKnockMeUp(V.PC, 20, 0, eventSlave);
				} else {
					seX(eventSlave, "penetrative", V.PC, "anal");
					tryKnockMeUp(V.PC, 20, 1, eventSlave);
				}
				return r;
			}
			return frag;
		}
	}
};
