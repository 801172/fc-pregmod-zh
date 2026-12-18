App.Events.RESSLikeMe = class RESSLikeMe extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				s => s.trust <= 20,
				s => s.trust >= -75,
				s => s.devotion <= 30,
				s => s.devotion >= -20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			App.UI.DOM.slaveDescriptionDialog(eventSlave),
			`出现在你办公室门口，神情惊恐。${He}犹豫地迈进一步，又停下，摇摆不定，${his}的手攥成拳头，${his}的下唇被${his}的牙齿咬住。${SlaveTitle(eventSlave)}正逐渐习惯${his}作为奴隶的地位，但${he}对${himself}仍不确定。过了一会儿，很明显，${he}已经失去了促使${him}走进来的那股心理冲劲，也鼓不起勇气退出去。你礼貌而坚定地命令${him}告诉你${he}为什么来这里，以此给${him}解了围。两次欲言又止之后，${he}`
		);
		if (!canTalk(eventSlave)) {
			r.push(`用颤抖的手请求你去 fuck ${him}。`);
		} else {
			r.push(
				Spoken(eventSlave, `“请…fuck我，${Master},”`),
				`${he} chokes out.`
			);
		}
		r.push(`从 ${his} 的行为来看，${he} 实际上很可能渴望`);
		if (PC.dick === 0) {
			r.push(`eat pussy,`);
		} else {
			r.push(`take a dick,`);
		}
		r.push(`更不用说你的了，小得几乎可以忽略不计。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Fuck ${him}`, fuck, virginityWarning()),
			new App.Events.Result(`Rape ${him}`, rape, virginityWarning()),
			new App.Events.Result(`从 ${him} 口中套出真相`, truth),
		]);

		function virginityWarning(){
			if ((eventSlave.anus === 0 || eventSlave.vagina === 0) && PC.dick !== 0) {
				return `此选项将夺走${his}的童贞`;
			}
		}

		function fuck() {
			r = [];
			r.push(`${He}自找的，${he}会得到的。你来到你的`);
			if (eventSlave.chastityVagina || !canDoAnal(eventSlave)) {
				r.push(`脚，解开 ${his} 的贞操带，`);
			} else {
				r.push(`feet`);
			}
			r.push(`并打响指，指向`);
			if (PC.dick === 0) {
				r.push(`在你面前的地板上`);
				if (!canSee(eventSlave)) {
					r.push(`伴随着一声命令式的"地板"`);
				}
				r.push(r.pop() + `. ${He}急忙过来，但犹豫了一瞬，不确定接下来该怎么做。你抓住${his}脖子两侧的${him}来帮助${him}明白，然后`);
				if (eventSlave.belly >= 300000) {
					r.push(`拉到${his}的${belly}肚子上`);
				} else {
					r.push(`把${him}按倒，使其跪在你脚边`);
				}
				r.push(`with ${his} face`);
				if (PC.belly >= 5000) {
					r.push(`被塞在你怀孕的腹部下，与你的阴道齐平。`);
				} else {
					r.push(`与你的阴道平齐。`);
				}
				r.push(`你的一只手移到${his}脑后，把${his}的头向后仰，同时你向前一步，在${his}嘴上磨蹭。${He}不由自主地挣扎，但随后明显回过神来，${himself}放松下来，开始舔弄你。不管${he}内心在挣扎什么，你不在乎，你的阴户也不在乎。当你高潮并释放${him}后，${he}踉跄着退开，看起来莫名地为${himself}感到自豪。看来${he}从中得到了些什么：至少<span class="trust inc">自信心得到了提升</span>。`);
			} else {
				r.push(`在桌子旁边的沙发上`);
				if (!canSee(eventSlave)) {
					r.push(`伴随着一声命令式的"沙发"`);
				}
				r.push(r.pop() + `. ${He} 匆忙赶来，然后`);
				if (eventSlave.belly >= 5000) {
					r.push(`gently eases ${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					} else {
						r.push(`swollen`);
					}
					r.push(`body to the ground,`);
				} else {
					r.push(`kneels,`);
				}
				r.push(`${his}的臀部朝向你，但犹豫了一瞬，不确定接下来该怎么做。你帮${him}明白过来，把${him}按下去，让${his}的锁骨抵在沙发靠背上，${his}的屁股高度刚刚好。`);
				if (PC.vagina !== -1) {
					r.push(`你确保自己完全勃起，并通过将阴茎下的阴道摩擦在${him}上，让${him}进入正确的心理状态。`);
				}
				r.push(`你操`);
				if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
					r.push(`先玩${his}的阴道，然后是${his}的肛门，接连不断地掠夺${his}的洞穴，几乎不考虑${his}的愉悦。`);
					r.push(VCheck.Both(eventSlave, 1));
					r.push(`${He}在恰当的部位喘息并挺动，甚至在你射满${his}屁股时设法发出几乎逼真的呻吟。`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`${his} 的阴道坚硬，不太在意 ${his} 的愉悦。`);
					r.push(VCheck.Vaginal(eventSlave, 1));
					r.push(`${He} 在恰当的时刻喘息、挺动，甚至在你把精液灌进 ${him} 深处时发出几乎乱真的呻吟。`);
				} else { // FIXME: invalid for when wearing combined chastity belt. Chastity is mentioned to be removed further up.
					r.push(`${his} 用力抽插屁股，不残忍，但也不太关心 ${his} 的快感。`);
					r.push(VCheck.Anal(eventSlave, 1));
					r.push(`${He} 顺从地接受，尽 ${his} 所能表现得像是 ${he} 正在享受被肛交。`);
				}
				r.push(`${He}跌跌撞撞地走去清洗，看起来莫名地为${himself}感到骄傲。看来${he}从中得到了些什么：<span class="trust inc">一次自信的提升，</span>至少。`);
			}
			eventSlave.trust += 4;
			return r;
		}

		function rape() {
			r = [];
			r.push(`${He}会得到超出${he}所求的东西。你来到你的`);
			if (eventSlave.chastityVagina || !canDoAnal(eventSlave)) {
				r.push(`脚，解开 ${his} 的贞操带，`);
			} else {
				r.push(`feet`);
			}
			r.push(`并打响指，指向`);
			if (PC.dick === 0) {
				r.push(`在你面前的地板上`);
				if (!canSee(eventSlave)) {
					r.push(`伴随着一声命令式的"地板"`);
				}
				r.push(r.pop() + `. ${He}急忙过来，但犹豫了一瞬，不确定接下来该做什么。你扇了${him}一巴掌帮${him}明白，当${he}本能地因这一击而畏缩时，你用脚戳了戳${his}一侧膝盖的后方。`);
				if (eventSlave.belly >= 5000) {
					r.push(`${His}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`gravid`);
					} else {
						r.push(`bloated`);
					}
					r.push(`form`);
				} else {
					r.push(`${He}`);
				}
				r.push(`像断了线的木偶一样瘫倒，已经在哭了。你双手抓住${his}的头，骑着${his}哭泣的嘴。如果${he}以为强奸需要一根鸡巴，那${he}错了。如果${he}以为你需要穿戴式假阳具才能强奸${him}，那${he}错了。你的手指成爪状，用可怕的力道扣住${his}的头，你享受着奴隶在你的屄里哭泣的那种并不陌生的感觉，同时把它在${his}哭泣的脸上磨蹭。`);
			} else {
				r.push(`在桌子旁边的沙发上`);
				if (!canSee(eventSlave)) {
					r.push(`伴随着一声命令式的"沙发"`);
				}
				r.push(r.pop() + `. ${He} 匆忙赶来，然后`);
				if (eventSlave.belly >= 5000) {
					r.push(`gently eases ${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`pregnant`);
					} else {
						r.push(`swollen`);
					}
					r.push(`body to the ground,`);
				} else {
					r.push(`kneels,`);
				}
				r.push(`${his} 的臀部对着你，但犹豫了一瞬，不确定接下来该做什么。你帮助 ${him} 明白，方式是`);
				if (eventSlave.belly >= 600000) {
					r.push(`双手拍打在那团使${his}两侧骇人鼓起的臃肿肉块上，`);
				} else {
					r.push(`用拇指戳进${his}的一侧肾脏，`);
				}
				r.push(`迫使${his}不由自主地向后弓起身子，接着把${his}的脸摁在沙发垫上磨蹭。`);
				if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
					r.push(`${His}的阴道并不怎么湿润，而${he}对此感到后悔，首先是当你毫不留情地性侵它时，然后当你将几乎不润滑的阴茎转向${his}的肛门时。`);
					r.push(VCheck.Both(eventSlave, 1));
					r.push(`${He}试图鼓起勇气放松，但这两个目标相互矛盾，${he}一个也没做到，因为你粗暴地操着${him}，逼得${his}狼狈地泪流满面地求你把鸡巴从${his}屁股里拔出来，因为很疼。`);
				} else if (canDoVaginal(eventSlave)) {
					r.push(`${His} 脏话并不那么湿，而 ${he} 有理由后悔，因为你没有花时间做前戏。`);
					r.push(VCheck.Vaginal(eventSlave, 1));
					r.push(`${He} 尝试勇敢地放松，但这两个目标是矛盾的，所以 ${he} 两者都没能做到，你强奸 ${him} 让她一边哭泣一边不优雅地恳求你把阴茎从 ${his} 的阴道里拿出来，因为那很疼`);
					if (fertKnown(eventSlave) && canGetPregnant(eventSlave)) {
						r.push(r.pop() + `, 接着是绝望的哀求，求你不要射在 ${him} 里面，因为今天是危险期`);
					} else if (canGetPregnant(eventSlave, !fertKnown(eventSlave))) {
						r.push(r.pop() + `, 接着是绝望的哀求，求你不要射在 ${him} 里面，因为 ${he} 可能会怀孕`);
					}
					r.push(r.pop() + `.`);
				} else { // FIXME: invalid for when wearing combined chastity belt. Chastity is mentioned to be removed further up.
					r.push(`你往${his}的肛门上吐了口唾沫，然后给${him}一些肛交前戏，如果在将你的阴茎拍打在${his}的肛门上两次后将其插入${him}体内算作肛交前戏的话。`);
					r.push(VCheck.Anal(eventSlave, 1));
					r.push(`${He}试图鼓起勇气放松，但这两个目标相互矛盾，${he}一个也没做到，因为你粗暴地操着${him}，逼得${his}狼狈地泪流满面地求你把鸡巴从${his}屁股里拔出来，因为很疼。`);
				}
				r.push(`这话你已经不是第一次听到了，也不是第一百次。`);
			}
			r.push(`完事后，你像丢弃 ${he} 这个人体性玩具一样把 ${him} 丢在一边，回去继续工作。${He} 踉跄着离开，看上去<span class="trust dec">恐惧</span>，却又奇怪地<span class="devotion inc">自满，</span>仿佛 ${he} 在某种程度上已经接受了这一切。`);
			eventSlave.trust -= 4;
			eventSlave.devotion += 4;
			return r;
		}

		function truth() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你用极具杀伤力的直白和不容违抗的语气问 ${him}，${he} 到底为什么在这里。${He} 畏缩了，${his} 肩膀垮了下来，因为 ${he}`);
			if (eventSlave.belly >= 1500) {
				if (eventSlave.pregKnown === 1) {
					r.push(`hugs ${his} pregnancy`);
				} else {
					r.push(`试图拥抱 ${himself}，但 ${his} ${belly} 肚子挡着`);
				}
			} else {
				r.push(`hugs ${himself}`);
			}
			r.push(`${his}双膝向内并拢，${he}畏缩着，活脱脱一副标准的人类恐惧反应模样。看来${he}以为你不会察觉${his}的虚情假意。${He}紧张地咽了口唾沫，没有回应，但随后你`);
			if (canSee(eventSlave)) {
				r.push(`让不耐烦爬上你的眉头`);
			} else {
				r.push(`cough with impatience`);
			}
			r.push(`而${he}急忙解释道${himself}。`);
			if (!canTalk(eventSlave)) {
				r.push(`${He}用手语表示，${he}问其他奴隶${he}能做些什么来改善${his}的生活，她们让${him}尽${his}所能去赢得你的欢心。${He}问她们该怎么做，她们让${him}来求你操${him}。`);
			} else {
				r.push(
					Spoken(eventSlave, `“${Master}，我，呃，问了其他女孩我能做些什么来，你知道的，在这里表现得更好，”`),
					`${he} ${say}s.`,
					Spoken(eventSlave, `"他们说要让你喜欢上我。当我问他们怎么做到时，他们说要你让我fuck我。"`)
				);
			}
			r.push(`然后${he}咬了咬${his}的嘴唇，`);
			if (canSee(eventSlave)) {
				r.push(`watches you`);
			} else if (canHear(eventSlave)) {
				r.push(`listens`);
			} else {
				r.push(`waits`);
			}
			r.push(`anxiously.`);

			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, [
				new App.Events.Result(`They're not wrong`, wrong, virginityWarning()),
				new App.Events.Result(`Now rape ${him}`, rape2, virginityWarning()),
				new App.Events.Result(`没那么简单`, simple)
			]);
			return frag;

			function wrong() {
				r = [];

				r.push(`你站起身来，让${him}知道其他奴隶说得没错。${His}的宽慰是`);
				if (eventSlave.chastityVagina || !canDoAnal(eventSlave)) {
					r.push(`当你解开 ${his} 的贞操带时，一切都清晰可感。`);
				} else {
					r.push(`palpable.`);
				}
				r.push(`你打了个响指，指向`);
				if (PC.dick === 0) {
					r.push(`在你面前的地板上`);
					if (!canSee(eventSlave)) {
						r.push(`伴随着一声命令式的"地板"`);
					}
					r.push(r.pop() + `. ${He}急忙过来，但犹豫了一瞬，不确定接下来该怎么做。你抓住${his}脖子两侧的${him}来帮助${him}明白，然后`);
					if (eventSlave.belly >= 300000) {
						r.push(`拉到${his}的${belly}肚子上`);
					} else {
						r.push(`把${him}按倒，使其跪在你脚边`);
					}
					r.push(`with ${his} face`);
					if (PC.belly >= 5000) {
						r.push(`被塞在你怀孕的腹部下，与你的阴道齐平。`);
					} else {
						r.push(`与你的阴道平齐。`);
					}
					r.push(`你的一只手移到${his}脑后，把${his}的头向后仰，同时你向前迈步，抵着${his}的嘴磨蹭。${He}不由自主地挣扎起来，但随后明显重新镇定下来，找回了${himself}，放松身体，开始舔弄你。无论${he}内心正在经历怎样的挣扎，你都不在乎，你的小穴也不在乎。当你达到高潮并放开${him}时，${he}踉跄着离开，`);
				} else {
					r.push(`在桌子旁边的沙发上`);
					if (!canSee(eventSlave)) {
						r.push(`伴随着一声命令式的"沙发"`);
					}
					r.push(r.pop() + `. ${He} 匆忙赶来，然后`);
					if (eventSlave.belly >= 5000) {
						r.push(`gently eases ${his}`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnant`);
						} else {
							r.push(`swollen`);
						}
						r.push(`body to the ground,`);
					} else {
						r.push(`kneels,`);
					}
					r.push(`${his}把臀部对着你，却犹豫了一瞬，不确定接下来该怎么做。你帮${him}明白了该怎么做——把${him}按下去，让${his}的锁骨抵在沙发靠背上，${his}的屁股正好处在合适的高度。你操`);
					if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
						r.push(`先玩${his}的阴道，然后是${his}的肛门，接连不断地掠夺${his}的洞穴，几乎不考虑${his}的愉悦。`);
						r.push(VCheck.Both(eventSlave, 1));
						r.push(`${He}在恰当的部位喘息并挺动，甚至在你射满${his}屁股时设法发出几乎逼真的呻吟。`);
					} else if (canDoVaginal(eventSlave)) {
						r.push(`${his} 的阴道坚硬，不太在意 ${his} 的愉悦。`);
						r.push(VCheck.Vaginal(eventSlave, 1));
						r.push(`${He} 在恰当的时刻喘息、挺动，甚至在你把精液灌进 ${him} 深处时发出几乎乱真的呻吟。`);
					} else { // FIXME: invalid for when wearing combined chastity belt. Chastity is mentioned to be removed further up.
						r.push(`${his} 用力抽插屁股，不残忍，但也不太关心 ${his} 的快感。`);
						r.push(VCheck.Anal(eventSlave, 1));
						r.push(`${He} 顺从地接受，尽 ${his} 所能表现得像是 ${he} 正在享受被肛交。`);
					}
					r.push(`${He}踉跄着去清洗，`);
				}
				r.push(`看起来<span class="trust inc">自信多了。</span>`);
				eventSlave.trust += 4;
				return r;
			}

			function rape2() {
				r = [];
				r.push(`你站起身来，让${him}知道其他奴隶没有说错。${His}的宽慰显而易见，但${he}却有些操之过急`);
				if (eventSlave.chastityVagina || !canDoAnal(eventSlave)) {
					r.push(`在你解开${his}的贞操锁时，${himself}。`);
				} else {
					r.push(`${himself}.`);
				}
				r.push(`你打了个响指，指向`);
				if (PC.dick === 0) {
					r.push(`在你面前的地板上`);
					if (!canSee(eventSlave)) {
						r.push(`伴随着一声命令式的"地板"`);
					}
					r.push(r.pop() + `. ${He}急忙过来，但犹豫了一瞬，不确定接下来该做什么。你扇了${him}一巴掌帮${him}明白，当${he}本能地因这一击而畏缩时，你用脚戳了戳${his}一侧膝盖的后方。`);
					if (eventSlave.belly >= 5000) {
						r.push(`${His}`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`gravid`);
						} else {
							r.push(`bloated`);
						}
						r.push(`form`);
					} else {
						r.push(`${He}`);
					}
					r.push(`像断了线的木偶一样瘫倒，已经在哭了。你双手抓住${his}的头，骑着${his}哭泣的嘴。如果${he}以为强奸需要一根鸡巴，那${he}错了。如果${he}以为你需要穿戴式假阳具才能强奸${him}，那${he}错了。你的手指成爪状，用可怕的力道扣住${his}的头，你享受着奴隶在你的屄里哭泣的那种并不陌生的感觉，同时把它在${his}哭泣的脸上磨蹭。`);
				} else {
					r.push(`在桌子旁边的沙发上`);
					if (!canSee(eventSlave)) {
						r.push(`伴随着一声命令式的"沙发"`);
					}
					r.push(r.pop() + `. ${He} 匆忙赶来，然后`);
					if (eventSlave.belly >= 5000) {
						r.push(`gently eases ${his}`);
						if (eventSlave.bellyPreg >= 3000) {
							r.push(`pregnant`);
						} else {
							r.push(`swollen`);
						}
						r.push(`body to the ground,`);
					} else {
						r.push(`kneels,`);
					}
					r.push(`${his} 的臀部对着你，但犹豫了一瞬，不确定接下来该做什么。你帮助 ${him} 明白，方式是`);
					if (eventSlave.belly >= 600000) {
						r.push(`双手拍打在那团使${his}两侧骇人鼓起的臃肿肉块上，`);
					} else {
						r.push(`用拇指戳进${his}的一侧肾脏，`);
					}
					r.push(`迫使${his}不由自主地向后弓起身子，接着把${his}的脸摁在沙发垫上磨蹭。`);
					if (canDoVaginal(eventSlave) && canDoAnal(eventSlave)) {
						r.push(`${His}的阴道并不怎么湿润，而${he}对此感到后悔，首先是当你毫不留情地性侵它时，然后当你将几乎不润滑的阴茎转向${his}的肛门时。`);
						r.push(VCheck.Both(eventSlave, 1));
						r.push(`${He}试图鼓起勇气放松，但这两个目标相互矛盾，${he}一个也没做到，因为你粗暴地操着${him}，逼得${his}狼狈地泪流满面地求你把鸡巴从${his}屁股里拔出来，因为很疼。`);
					} else if (canDoVaginal(eventSlave)) {
						r.push(`${His} 脏话并不那么湿，而 ${he} 有理由后悔，因为你没有花时间做前戏。`);
						r.push(VCheck.Vaginal(eventSlave, 1));
						r.push(`${He} 尝试勇敢地放松，但这两个目标是矛盾的，所以 ${he} 两者都没能做到，你强奸 ${him} 让她一边哭泣一边不优雅地恳求你把阴茎从 ${his} 的阴道里拿出来，因为那很疼`);
						if (fertKnown(eventSlave) && canGetPregnant(eventSlave)) {
							r.push(r.pop() + `, 接着是绝望的哀求，求你不要射在 ${him} 里面，因为今天是危险期`);
						} else if (canGetPregnant(eventSlave, !fertKnown(eventSlave))) {
							r.push(r.pop() + `, 接着是绝望的哀求，求你不要射在 ${him} 里面，因为 ${he} 可能会怀孕`);
						}
						r.push(r.pop() + `.`);
					} else { // FIXME: invalid for when wearing combined chastity belt. Chastity is mentioned to be removed further up.
						r.push(`你往${his}的肛门上吐了口唾沫，然后给${him}一些肛交前戏，如果在将你的阴茎拍打在${his}的肛门上两次后将其插入${him}体内算作肛交前戏的话。`);
						r.push(VCheck.Anal(eventSlave, 1));
						r.push(`${He}试图鼓起勇气放松，但这两个目标相互矛盾，${he}一个也没做到，因为你粗暴地操着${him}，逼得${his}狼狈地泪流满面地求你把鸡巴从${his}屁股里拔出来，因为很疼。`);
					}
					r.push(`这话你已经不是第一次听到了，也不是第一百次。`);
				}
				r.push(`完事后，你把${him}像${he}本就是的人形性玩具一样丢在一边，回到工作上。${He}踉跄着离开，神情<span class="trust dec">畏惧</span>却又<span class="devotion inc">顺从，</span>因为${he}如今更清楚你想要什么了，哪怕你想要的东西并不怎么美好。`);
				eventSlave.trust -= 4;
				eventSlave.devotion += 4;
				return r;
			}
			function simple() {
				r = [];
				r.push(`你温和地告诉${him}，事情并没有那么简单，但如果${he}服从命令并尽${his}所能，你会很喜欢${him}的，而且${he}作为你的奴隶也会做得很好。${him}如释重负。`);
				if (!canTalk(eventSlave)) {
					r.push(`${He} 打手势向 ${his} 道谢，并为自己的愚蠢道歉。`);
				} else {
					r.push(
						Spoken(eventSlave, `"谢谢你，${Master}，对不起，我太傻了，"`),
						`${he} apologizes.`
					);
				}
				r.push(`你解雇了${him}，${he}离开了，${his}脸上带着一种奇怪的<span class="devotion inc">尊重</span>的表情。${He}对${his}在这里与你一起找到安全和稳定的能力并不比${he}之前更自信，但${he}似乎喜欢这样，显然事情并没有那么简单`);
				if (PC.dick !== 0) {
					r.push(`将你的阴茎插入${his}的臀部`);
					if (PC.vagina !== -1) {
						r.push(`or`);
					}
				}
				if (PC.vagina !== -1) {
					r.push(`eating you out`);
				}
				r.push(r.pop() + `.`);
				eventSlave.devotion += 4;
				return r;
			}
		}
	}
};
