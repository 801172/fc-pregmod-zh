App.Events.RESSAmpDevoted = class RESSAmpDevoted extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.devotion > 20,
				s => s.assignment !== Job.QUARTER,
				isAmputee,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(`你工作时躺在你办公桌旁的沙发上的是`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","));
		r.push(`看起来像被冷落的`);
		if (eventSlave.belly >= 600000) {
			if (eventSlave.bellyPreg > 0) {
				r.push(`baby-filled womb`);
			} else {
				r.push(`overinflated sex toy`);
			}
		} else if (eventSlave.belly >= 5000) {
			if (eventSlave.bellyPreg >= 3000) {
				r.push(`pregnant`);
			} else if (eventSlave.bellyImplant >= 3000) {
				r.push(`blow-up`);
			} else {
				r.push(`${eventSlave.inflationType}-filled`);
			}
			r.push(`sex toy`);
		} else {
			r.push(`little sex toy`);
		}
		r.push(`这就是${he}。你一直很忙，有一阵子没用${him}了，而自从${he}接受了${his}作为无助的活体性玩具的位置后，${he}除了躺在那里看着${his}${getWrittenTitle(eventSlave)}干活之外无事可做，已经变得相当兴奋。${he}反正也再也碰不到${himself}了。`);
		if (eventSlave.chastityPenis === 1) {
			r.push(`${His} 只被囚禁的公鸡将 ${him} 减少到无肢躯干上的一组孔洞。`);
		} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			r.push(`${His}的阴茎垂挂在${his}无肢的躯干上，毫无用处。`);
		} else if (eventSlave.dick >= 5) {
			r.push(`${His}的巨大勃起从${his}无肢的躯干中戳出来，${his}仅剩的附属物。`);
		} else if (eventSlave.dick > 2) {
			r.push(`${His}仍然坚挺的勃起从${his}无肢的躯干中探出。`);
		} else if (eventSlave.dick > 0) {
			r.push(`${His} 的可怜小勃起从 ${his} 无肢的躯干中探出。`);
		} else if (eventSlave.clit > 0) {
			r.push(`${His} 的肿胀阴蒂从 ${his} 的无腿臀部突出。`);
		} else if (eventSlave.vagina === -1) {
			if (canDoAnal(eventSlave)) {
				r.push(`${His}的后穴完全展露，未被大腿遮挡。`);
			} else {
				r.push(`${His} 的肛门贞洁带完全展示出来，大腿无法遮挡。`);
			}
		} else {
			if (canDoVaginal(eventSlave)) {
				r.push(`${His} 潮湿的阴道完全暴露在外，大腿并未遮挡。`);
			} else {
				r.push(`${His}的处女膜完全暴露在外，没有大腿遮挡。`);
			}
		}
		if (eventSlave.belly >= 10000) {
			r.push(`${His}`);
			if (eventSlave.bellyPreg >= 8000) {
				r.push(`advanced pregnancy`);
			} else {
				r.push(`greatly distended belly`);
			}
			r.push(`让${him}呈现出滑稽的圆润外观。`);
		}
		if (eventSlave.boobs > 4000) {
			r.push(`${He} 几乎被 ${his} 巨大的乳房压得喘不过气来，因为 ${he} 躺在那里； ${his} 剩下的身体几乎一半都是乳房。`);
		}
		App.Events.addParagraph(node, r);

		let choices = [];
		if (eventSlave.belly < 1500 && (canDoAnal(eventSlave) || canDoVaginal(eventSlave))) {
			choices.push(new App.Events.Result(`将${him}带到你的工作中`, work, virginityCheck()));
		}
		if ((V.PC.dick !== 0) && (canDoAnal(eventSlave) || canDoVaginal(eventSlave)) && V.PC.belly < 100) {
			choices.push(new App.Events.Result(`Carry ${him} outside`, outside, virginityCheck()));
		}
		choices.push(new App.Events.Result(`看看${his}的兴奋程度能上升到多高`, high));
		App.Events.addResponses(node, choices);

		function virginityCheck() {
			if (canDoVaginal(eventSlave) && (eventSlave.vagina === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && (eventSlave.anus === 0)) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function work() {
			const {
				hisP, heP, himP
			} = getPronouns(V.PC).appendSuffix("P");
			r = [];
			r.push(`既然你这么忙，你找到了一种既能工作又能照料性玩具的办法。你把 ${him} 抱起来，引得对方因即将得到的解脱而发出欢愉的呜咽，`);
			if (V.PC.dick === 0) {
				r.push(`并走到沙发旁，让你可以躺下工作。你让${him}坐在你身上，倒过来，使${his}的头在你的腿之间，为你提供一点口交服务，然后滑入一个 dildo`);
				if (canDoVaginal(eventSlave)) {
					r.push(`插入 ${his} 的阴道，这样你可以在空闲时随意逗弄 ${him}。`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else {
					r.push(`抬起 ${his} 的屁股，以便在你有空的时候随意地对 ${him} 进行肛交。`);
					r.push(VCheck.Anal(eventSlave, 1));
				}
			} else {
				r.push(`并坐回你的办公桌前。你将${him}滑到你勃起的阴茎上，并用几条皮带小心地固定住${him}，这样${he}就可以作为你的活体阴茎套，让你处理你的事务。`);
			}
			r.push(`你继续处理事务时并没有多少抽插动作，但${he}太饥渴了，${he}并不需要这些。<span class="devotion inc">${He}对你变得更加顺从了。</span>很难说，如果今天那些素未谋面的商务交谈对象知道与他们通信的另一方竟有`);
			if (V.PC.dick === 0) {
				r.push(`一个无肢的奴隶在与 ${himP}交谈时温柔地吸吮着 ${hisP}的阴蒂。`);
			} else {
				r.push(`${hisP} 的阴茎在无肢体的奴隶体内，正如 ${heP} 对待他们一样。`);
			}
			eventSlave.devotion += 4;
			return r;
		}

		function outside(){
			r = [];
			if (eventSlave.belly >= 600000) {
				r.push(`你费力地将${his}那过度充盈的身体抬起，即将到来的解脱以及从${his}身体上移除的压力引得一阵喜悦的呜咽，然后小心地用几条带子固定好${him}，好让${he}能充当你的活体鸡巴套。${He}被固定在你躯干前方`);
				if (eventSlave.belly >= 5000) {
					r.push(r.pop() + ",");
					r.push(`${his} ${belly}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`stomach`);
					}
					r.push(`迫使你体验怀上${eventSlave.pregType}孩子是什么感觉，`);
				}
				r.push(`将你的阴茎插入${him}，当你摇摇晃晃地走出去时，阴茎的轻柔运动让${him}在几步之内达到高潮。你小心地在摩天大楼的较高级别区域漫步，欣赏着风景和`);
				if (canSee(eventSlave)) {
					r.push(`向${eventSlave.slaveName}展示${he}如今需要借助辅助才能看到的景色`);
				} else if (canHear(eventSlave)) {
					r.push(`在 ${eventSlave.slaveName} 沉浸于声响中时讲解所见景色`);
					if (canSmell(eventSlave)) {
						r.push(`and smells`);
					}
					r.push(`${he}现在需要协助才能体验`);
				} else {
					r.push(`一边解释着${him}周围的一切，一边让${he}沉浸在新鲜空气拂过${his} ${eventSlave.skin}肌肤的感觉中`);
				}
				r.push(`并在人们为你那孕态沉重的身躯让路时留下一道宽阔的尾流。<span class="devotion inc">${He}对你更加忠诚了。</span>你鸡巴上挂着活体性爱玩具、摇摇摆摆四处走动的景象，<span class="reputation inc">无疑巩固了你作为拥有一切的生态建筑主人的名声，</span>一旦他们弄明白连在你身上的那个肚子其实属于一个几乎看不见的奴隶${girl}。`);
			} else if (eventSlave.belly >= 300000) {
				r.push(`你把 ${his} 沉重的身体抬起来，引起一阵因即将得到解脱而发出的喜悦呜咽，并小心地用几条带子固定 ${him}，好让 ${he} 充当你的活体肉套。${He} 被固定在你躯干的前面`);
				if (eventSlave.belly >= 5000) {
					r.push(r.pop() + ",");
					r.push(`${his} ${belly}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`stomach`);
					}
					r.push(`在你面前高高挺出，`);
				}
				r.push(`将你的阴茎插入${him}，当你摇摇晃晃地走出去时，阴茎的轻柔运动让${him}在几步之内达到高潮。你小心地在摩天大楼的较高级别区域漫步，欣赏着风景和`);
				if (canSee(eventSlave)) {
					r.push(`向${eventSlave.slaveName}展示${he}如今需要借助辅助才能看到的景色。`);
				} else if (canHear(eventSlave)) {
					r.push(`在 ${eventSlave.slaveName} 沉浸于声响中时讲解所见景色`);
					if (canSmell(eventSlave)) {
						r.push(`and smells`);
					}
					r.push(`${he}现在需要协助才能体验。`);
				} else {
					r.push(`一边解释着${him}周围的一切，一边让${he}沉浸在新鲜空气拂过${his} ${eventSlave.skin}肌肤的感觉中。`);
				}
				r.push(`<span class="devotion inc">${He}对你更加忠诚了。</span>你鸡巴上挂着活体性爱玩具、摇摇摆摆四处走动的景象，<span class="reputation inc">无疑巩固了你作为拥有一切的生态建筑主人的名声。</span>`);
			} else {
				r.push(`你把${him}抱起来，引得对方因即将到来的解脱而发出喜悦的呜咽，并小心地用几条带子固定好${him}，好让${he}能充当你的活体肉套。${He}被固定在你躯干前方`);
				if (eventSlave.belly >= 5000) {
					r.push(r.pop() + ",");
					r.push(`${his} ${belly}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnancy`);
					} else {
						r.push(`stomach`);
					}
					r.push(`在你面前凸出，`);
				}
				r.push(`将你的阴茎插入${him}，而当你走路时，阴茎的轻柔运动让${him}在几步之内达到高潮。你慢慢来，悠闲地在摩天大楼的较高级别区域散步，欣赏着风景和`);
				if (canSee(eventSlave)) {
					r.push(`向${eventSlave.slaveName}展示${he}如今需要借助辅助才能看到的景色。`);
				} else if (canHear(eventSlave)) {
					r.push(`在 ${eventSlave.slaveName} 沉浸于声响中时讲解所见景色`);
					if (canSmell(eventSlave)) {
						r.push(`and smells`);
					}
					r.push(`${he}现在需要协助才能体验。`);
				} else {
					r.push(`一边解释着${him}周围的一切，一边让${he}沉浸在新鲜空气拂过${his} ${eventSlave.skin}肌肤的感觉中。`);
				}
				r.push(`<span class="devotion inc">${He}对你更加忠诚了。</span>你鸡巴上挂着活体性爱玩具四处走动的景象，<span class="reputation inc">无疑巩固了你作为拥有一切的生态建筑主人的名声。</span>`);
			}
			eventSlave.devotion += 4;
			repX(500, "event", eventSlave);
			if (canDoVaginal(eventSlave)) {
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				r.push(VCheck.Anal(eventSlave, 1));
			}
			return r;
		}

		function high(){
			const inch = V.showInches === 2 ? "inch" : "centimeter";
			r = [];
			r.push(`你把${him}抱起来，${He}因即将得到解脱而发出欢欣的呜咽。然而，${He}发现${himself}被毫不客气地放在你的书桌上，而你则回去继续工作，${He}不由失望地呻吟起来。你偷偷设置书桌来监测${his}的生命体征，并测量${his}接近高潮的程度。每当你能在不把${his}推过临界点的情况下做到时，你就轻轻用手指抚过一颗无助的乳头，抚过${his}`);
			if (eventSlave.vagina === -1) {
				r.push(`groin,`);
			} else {
				r.push(`moist lips,`);
			}
			if (eventSlave.belly >= 10000) {
				r.push(`在${his}的边缘`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`pregnant`);
				}
			} else if (eventSlave.belly >= 1500) {
				r.push(`越过${his}的顶峰`);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
			}
			r.push(`肚子，或沿着${his}的手术疤痕。`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				r.push(`After so much of this that ${he}'s 显然只要再稍加触碰就会高潮，你轻轻按摩 ${his} 用一根手指拨弄阴唇，并 ${he} 痉挛般地高潮了，腹部肌肉颤抖着。 ${His} pussy relaxes and opens naturally; taking the cue, you pick ${him} up and lower ${him}, ${inch} by moaning ${inch}, onto`);
				if (V.PC.dick === 0) {
					r.push(`你在与 ${his} 玩耍时戴上的假阳具。`);
				} else {
					r.push(`你的阴茎。`);
				}
				r.push(VCheck.Vaginal(eventSlave, 1));
				r.push(`在用你的手臂将${his}无助的躯干上下泵动后，你用${his}无助的身体进行了一场模仿自慰的表演，`);
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				r.push(`After so much of this that ${he}'s 显然只要再稍加触碰就会高潮，你轻轻按摩 ${his} anus with a single finger and ${he} 痉挛般地高潮了，腹部肌肉颤抖着。 ${His} sphincter relaxes and opens naturally; taking the cue, you pick ${him} up and lower ${his} rectum, ${inch} by sobbing ${inch}, onto`);
				if (V.PC.dick === 0) {
					r.push(`你在与 ${his} 玩耍时戴上的假阳具。`);
				} else {
					r.push(`你的阴茎。`);
				}
				r.push(VCheck.Anal(eventSlave, 1));
				r.push(`在用你的手臂将${his}无助的躯干上下泵动后，你用${his}无助的身体进行了一场模仿自慰的表演，`);
			} else {
				r.push(`在经历了这么多之后，${he}显然已经准备好在最轻微的进一步触碰下达到高潮，你抓住了${his}`);
				if (eventSlave.boobs > 8000) {
					r.push(`massive tits`);
				} else if ((eventSlave.boobsImplant/eventSlave.boobs) >= .60) {
					r.push(`fake tits`);
				} else if (eventSlave.boobs > 2000) {
					r.push(`huge boobs`);
				} else if (eventSlave.boobs > 400) {
					r.push(`boobs`);
				} else {
					r.push(`petite chest`);
				}
				r.push(`而${he}痉挛般地高潮了，液体浸湿了${himself}和你的桌子。等你揉捏${him}揉到厌倦，`);
			}
			r.push(`你把你的玩物抱到淋浴间清洗 ${him}。<span class="trust inc">${He} 对你更加信任了。</span>`);
			eventSlave.trust += 4;
			return r;
		}
	}
};

