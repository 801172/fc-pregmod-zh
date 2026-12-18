// cSpell:ignore mmmmh, ssstarving, thtarving

App.Events.RESSSexySuccubus = class RESSSexySuccubus extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				hasAnyLegs,
				canTalk,
				s => s.assignment !== Job.QUARTER,
				s => s.clothes === "a succubus outfit",
				s => s.devotion > 20,
				s => s.trust > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;
		const {heP, himP, womanP, hisP} = getPronouns(PC).appendSuffix("P");

		App.Events.drawEventArt(node, eventSlave);

		let r = [];
		r.push(
			`你遇到了`,
			contextualIntro(PC, eventSlave, true),
			`当${he}从起居区走到${eventSlave.assignment}时，${his}的一天刚刚开始。${He}充满活力，${his}的魅魔装束十分迷人。${He}`
		);
		if (canSee(eventSlave)) {
			r.push(`sees your glance`);
		} else {
			r.push(`recognizes your whistle`);
		}
		r.push(`并以这样的方式迎接你`);
		if (canSee(eventSlave)) {
			r.push(`${his}眼中闪过邪恶的光芒，`);
		} else {
			r.push(`${his}脸上露出邪恶的冷笑，`);
		}
		r.push(`微微躬身以展示${his}`);
		if (eventSlave.boobs > 6000) {
			r.push(`裸露的、异常巨大的乳房`);
		} else if (eventSlave.lactation > 0) {
			r.push(`裸露的乳房，因 ${milkFlavor(eventSlave)}乳汁而沉甸甸`);
		} else if (eventSlave.boobsImplant > 0) {
			r.push(`naked fake tits`);
		} else if (eventSlave.boobs > 800) {
			r.push(`heavy, naked breasts`);
		} else if (eventSlave.boobs > 300) {
			r.push(`naked little tits`);
		} else {
			r.push(`pretty chest`);
		}
		r.push(`然后以一个皮鲁埃特旋转舞步继续向你靠近。${His}的尾巴俏皮地弹跳着，${his}则托起裙子的后摆来炫耀展示`);
		if (eventSlave.butt > 8) {
			r.push(`${his} 荒谬地宽阔的臀部。`);
		} else if (eventSlave.analArea > 3) {
			r.push(`围绕${his}放荡的肛门处那片隆起的皮肤区域。`);
		} else if (eventSlave.buttImplant > 0) {
			r.push(`${his} butt implants.`);
		} else if (eventSlave.butt > 5) {
			r.push(`${his} big butt.`);
		} else if (eventSlave.anus > 1) {
			r.push(`隐约可见${his}的屁眼，${his}可爱的臀部并未完全遮住。`);
		} else {
			r.push(`${his} cute bottom.`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`${He} looks like`);
		if (eventSlave.bellyPreg >= 1500 || eventSlave.bellyImplant >= 1500) {
			r.push(`一位健壮、怀孕、饥饿的`);
		} else if (eventSlave.bellyFluid >= 1500) {
			r.push(`一个贪吃、吃得过饱却仍然饥饿的`);
		} else if (eventSlave.height > 180) {
			r.push(`an imposing, hungry`);
		} else if (eventSlave.muscles > 30) {
			r.push(`a muscular, hungry`);
		} else if (eventSlave.weight > 10) {
			r.push(`吃得饱却依然饥渴`);
		} else if (eventSlave.energy > 95) {
			r.push(`a desperately hungry`);
		} else {
			r.push(`可爱又饥饿的小`);
		}
		r.push(`性恶魔，你这么告诉${him}。`);
		if (eventSlave.intelligence > 50) {
			r.push(`聪明的${girl}对魅魔了如指掌。`);
		} else if (eventSlave.intelligenceImplant >= 15) {
			r.push(`${He} 已经学过关于魅魔的基础知识。`);
		} else {
			r.push(`${He} 迅速在 ${his} 记忆中搜索随 ${his} 服装一同出现过的关于魅魔的基本信息。`);
		}
		if (SlaveStatsChecker.checkForLisp(eventSlave)) {
			r.push(`“哦 ${Master}，我饿——饿死了，”${he} 口齿不清地说，`);
		} else {
			r.push(`“哦 ${Master}，我饿——饿死了，”${he} 呻吟道，`);
		}
		r.push(`用${his}舌头舔过${his}`);
		if (eventSlave.lips > 40) {
			r.push(`whorish`);
		} else if (eventSlave.lips > 20) {
			r.push(`plush`);
		}
		r.push(`嘴唇和突出的${his}胸部，以更明显地展示${his}乳房。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Let ${him} eat`, eat),
			(canDoVaginal(eventSlave) && PC.dick !== 0)
				? new App.Events.Result(`Feed ${him}`, feed, (eventSlave.vagina === 0) ?`此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
			(canDoAnal(eventSlave) && eventSlave.anus > 0 && PC.dick !== 0)
				? new App.Events.Result(`在不喂养 ${him} 的情况下与 ${him} 交配`, fuck, (eventSlave.vagina === 0) ?`此选项将夺走${his}的童贞` : null)
				: new App.Events.Result(),
		]);

		function eat() {
			r = [];
			r.push(`你告诉${him}${he}是个乖巧的小魅魔，你要让${him}进食。${He}完全明白你的意思，然后`);
			if (eventSlave.belly >= 300000) {
				r.push(`倚靠在${his}${belly}的肚子上`);
			} else {
				if (eventSlave.belly >= 5000) {
					r.push(`gently lowers ${himself}`);
				} else {
					r.push(`gets`);
				}
				r.push(`to ${his} knees`);
			}
			r.push(`迅速地，将${him} ${eventSlave.nipples}的乳头压在你的大腿上，并抓住你的臀部以提供${himself}的杠杆，进行非常激烈的口交。之后`);
			if (PC.dick !== 0) {
				r.push(`一对丰润的嘴唇吸吮着你的两颗睾丸`);
				if (PC.vagina !== -1) {
					r.push(`还有急切地蹭着你的阴唇`);
				}
				r.push(r.pop() + `, ${he} moves straight to a hard blowjob, ${canPenetrateThroat(V.PC) ? `deepthroating` : `devouring`}你的阴茎，险些把${his}的头撞到你身上。`);
				if (PC.vagina !== -1) {
					r.push(`${He} 一直把 ${his} 舌头伸在外面，每当 ${he} 将你完全吞没时，${he} 都能用舌头碰到你的阴唇。`);
				}
				r.push(`${He}`);
				if (eventSlave.fetish === "cumslut") {
					r.push(`不需要假装渴望你的精液。`);
				} else {
					r.push(`很好地扮演着${he}真的极度渴望你的精液的角色。`);
				}
				r.push(`${He}在你把精液射进${his}喉咙时满足地呻吟着，`);
			} else {
				r.push(`把${his}的鼻子蹭在你湿润的阴户上，${he}开始像${he}饿坏了一样舔弄你，毫不讲究含蓄，津津有味地舔舐着你的蜜汁。你的手指穿过${his}的${eventSlave.slaveName}头发，告诉${him}${he}只能靠淫水活命。${He}回答了什么，但${he}开口时你用力把${his}的头按向自己，把${he}说的任何话都变成了埋在你私处里含糊而美妙的嘟囔。当你因高潮而绷紧身体、向${him}最后涌出一股爱液时，${He}满足地呻吟起来，`);
			}
			r.push(`and`);
			if (eventSlave.belly >= 5000) {
				r.push(`hefts ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else {
					r.push(`bloated`);
				}
				r.push(`bulk up,`);
			} else {
				r.push(`长到 ${his} 英尺，`);
			}
			r.push(`舔着${his}的嘴唇，轻拍${his} ${belly}的肚子。`);
			if (eventSlave.belly >= 1500) {
				r.push(
					Spoken(eventSlave, `"那顿饭真丰盛，${Master}，看看它把我撑得多饱！"`),
					`${He} 戏弄着，假装 ${his}`
				);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`鼓胀的肚子里装满了你的液体。`);
				} else if (eventSlave.bellyImplant >= 1500) {
					r.push(`鼓胀的腹部里充满了你的体液。`);
				} else {
					r.push(`${eventSlave.inflationType}摇晃着，灌满${eventSlave.inflationType}的肚子里满是你的体液。`);
				}
				if (PC.balls >= 30) {
					r.push(`既然${he}承受了你那非人的全部量，${his}的话确实有几分道理。`);
				}
			}
			r.push(`${He}显然<span class="trust inc">越来越自在地</span>扮演着吸血鬼性爱角色。`);
			if (eventSlave.fetish === "cumslut" && eventSlave.fetishStrength > 95) {
				r.push(`恶魔，而这正是无可救药的精液荡妇 <span class="devotion inc"> 热爱的角色。</span>`);
				eventSlave.devotion += 2;
			} else if (eventSlave.fetish === "cumslut") {
				r.push(`恶魔，而且这个角色<span class="fetish inc">强化了${his}的口腔固着。</span>`);
				eventSlave.fetishStrength += 4;
			} else if ((eventSlave.fetishStrength <= 95 || eventSlave.fetishKnown === 0) && random(0, 1) === 0) {
				r.push(`恶魔，而角色<span class="fetish gain">将${his}的注意力集中在${his}的嘴上。</span>`);
				eventSlave.fetishStrength = 10;
				eventSlave.fetishKnown = 1;
				eventSlave.fetish = "cumslut";
			} else {
				r.push(`demon.`);
			}
			eventSlave.trust += 4;
			seX(eventSlave, "oral", PC, "penetrative");
			return r;
		}

		function feed() {
			r = [];
			r.push(`你告诉 ${him}，${he} 是个乖巧的小魅魔，你要喂 ${him}。`);
			if (eventSlave.boobs > 2000) {
				r.push(`伸手到 ${his} 乳房下方，寻找 ${his} 服装的上边缘`);
			} else {
				r.push(`抓住${his}服装的上边缘`);
			}
			r.push(`并用另一只手抓住${him}的膝弯处，将${him}甩过去`);
			if (eventSlave.belly >= 300000 || eventSlave.weight > 190) {
				r.push(`附近一张不幸的桌面。等桌子吱嘎作响完毕并保证能承受 ${his} 的重量后，${he}`);
			} else {
				r.push(`附近有一个方便的桌面。${He}`);
			}
			r.push(`为你张开${his}的双腿，满怀期待地微笑着，${his}`);
			if (eventSlave.vaginaLube > 0) {
				r.push(`阴道已经湿透了。`);
			} else if (eventSlave.labia > 0) {
				r.push(`突出的花瓣因兴奋而肿胀。`);
			} else if (eventSlave.clit > 0) {
				r.push(`大婊子的按钮因兴奋而坚硬。`);
			} else {
				r.push(`阴道因兴奋而充血。`);
			}
			r.push(`${He}伸手绕到${his}自己的臀后，为你掰开${his}的阴户，直到${he}感觉到你整根没入${his}体内时，才松开${his}指尖对${his}阴唇的捏握`);
			if (eventSlave.vagina > 2) {
				r.push(`cavernous`);
			} else if (eventSlave.vagina > 1) {
				r.push(`comfortable`);
			} else if (eventSlave.vagina > 0) {
				r.push(`caressing`);
			} else {
				r.push(`needy`);
			}
			r.push(`channel.`);
			r.push(VCheck.Vaginal(eventSlave, 1));
			r.push(`你来这里是为了交配，而不是做爱，你狠狠地干 ${him}，迫使`);
			if (eventSlave.voice >= 3) {
				r.push(`high squeals`);
			} else {
				r.push(`animal grunts`);
			}
			r.push(`从${him}中抽出。${He}强烈地达到高潮，那美妙的感觉也让你一同缴械，一股又一股精液喷射进${him}体内。${He}因这感觉而呻吟，而当${he}`);
			if (eventSlave.belly >= 5000 || eventSlave.weight > 190) {
				r.push(`slowly`);
			}
			r.push(`走到 ${his} 脚边，${he} 用手转移一个`);
			if (canTaste(eventSlave)) {
				r.push(`taste`);
			} else {
				r.push(`bit`);
			}
			r.push(`你的精液和……的混合物`);
			if (PC.vagina !== -1) {
				r.push(`both of your`);
			} else {
				r.push(`${his}`);
			}
			r.push(`把阴部汁液送到 ${his} 嘴里。`);
			if (eventSlave.belly >= 750000) {
				r.push(
					Spoken(eventSlave, `“哦，${Master}！我正为你怀着这么多小鬼，肚子胀得好快！我体内有好多……天哪，感觉我快要爆开了！这么多……${Master}果然很强！我希望${heP}能承受得住它们全部！”`),
					`${He}呻吟着，托着${his}${belly}的肚子，假装被${his}日益隆起的孕肚压倒在地。`,
					Spoken(eventSlave, `"${Master}！他们停不下来！哦……太满了……我停不下来怀孕！"`),
					`${He}翻到${his}的背上，抱住${his}大得离谱的肚子。`,
					Spoken(eventSlave, `“好紧！好满！好舒服！我还要！哦，${Master}……”`),
					`${He}可能有点太入戏了。`
				);
				if (eventSlave.broodmother === 2 && eventSlave.preg >= 36) {
					r.push(
						`一股液体从${his}的阴道涌出，使${him}从${his}的角色扮演中清醒过来。`,
						Spoken(eventSlave, `"${Master}！我需要……有一个马上要来了！"`),
						`你揉着${his}不断收缩的腹部，享受着体内生命为了利用空出的空间而挪动的感觉。你叹了口气，俯下身去——把${himself}按在如此难堪的姿势之后，孕育你后代的容器需要帮助。你托着${his}的腹部避开${his}的胯部，看着${him}平稳地挤出${his}的孩子，随后在高潮中痉挛，毫不费力地将其带到世上。你接住孩子交给仆人处理，然后扶着精疲力竭的${girl}重新站到${his}双脚上。${He}真诚地感谢你的帮助，随后去清理${himself}。你还没来得及转身，又一声水花吸引了你的注意。`,
						Spoken(eventSlave, `"${Master}……别人的，嗯……要来了……"`)
					);
				}
			} else if (eventSlave.belly >= 600000) {
				r.push(
					Spoken(eventSlave, `“哦，${Master}！我正为你怀着这么多小鬼，肚子胀得好快！我体内有好多……天哪，感觉我快要爆开了！这么多……${Master}果然很强！我希望${heP}能承受得住它们全部！”`),
					`${He}调侃着，捧着${his}的${belly}肚子，假装被${his}日益增大的孕肚压倒在地。`
				);
			} else if (eventSlave.belly >= 450000) {
				r.push(
					Spoken(eventSlave, `“哦，${Master}！我肚子里怀着你的小恶魔，胀得这么快！里面好多……天哪，感觉太好了！！这么多……${Master}真是厉害！我希望${heP}能承受得住它们！”`),
					`${He}调侃着，捧着${his}的${belly}肚子，假装被${his}日益增大的孕肚压倒在地。`
				);
			} else if (eventSlave.belly >= 300000) {
				r.push(
					Spoken(eventSlave, `“哦，${Master}！我为你怀着的小鬼长得太快了！我体内有好多……天啊，感觉太棒了！我能感觉到它们在动！它们准备出来了，${Master}！”`),
					`${He} 打趣道，捧着 ${his} ${belly} 肚子，假装它刚刚才长得那么大。`
				);
			} else if (eventSlave.belly >= 150000) {
				r.push(
					Spoken(eventSlave, `“哦，${Master}！我为了你怀小恶魔，肚子胀得好快！我体内有好多，看看我变得多大了！”`),
					`${He} 打趣着，捧着 ${his} ${belly} 的肚子，假装它刚刚突然变得那么大。`
				);
			} else if (eventSlave.belly >= 5000) {
				r.push(
					Spoken(eventSlave, `“哦${Master}！我肚子里的小恶魔涨得好快！”`),
					`${He} 调侃着，轻抚 ${his} ${belly} 的肚子，假装它刚刚才变得那么大。`
				);
			} else {
				r.push(
					Spoken(eventSlave, `"哦，${Master}！我感觉到了！你的种子正在被我的卵子吞噬！我迫不及待想看看它们会让你多开心！"`),
					`${He} 挑逗着，揉着 ${his} 肚子，假装怀孕。`
				);
			}
			r.push(`${He}显然<span class="trust inc">越来越习惯</span>扮演一个欲望无穷的性恶魔`);
			eventSlave.trust += 4;
			if (eventSlave.fetish === "pregnancy" && eventSlave.fetishStrength > 95) {
				r.push(`最终，而这是怀孕恋物癖者<span class="devotion inc">热爱的角色。</span>`);
				eventSlave.devotion += 2;
			} else if (eventSlave.fetish === "pregnancy") {
				r.push(`最终，这个角色<span class="fetish inc">强化了${his}对授精的喜爱。</span>`);
				eventSlave.fetishStrength += 4;
			} else if ((eventSlave.fetishStrength <= 95 || eventSlave.fetishKnown === 0) && random(0, 1) === 0) {
				r.push(`结束时，<span class="fetish gain">这个角色会把 ${his} 的注意力集中在受精上。</span>`);
				eventSlave.fetishStrength = 10;
				eventSlave.fetishKnown = 1;
				eventSlave.fetish = "pregnancy";
			} else {
				r.push(`end.`);
			}
			return r;
		}

		function fuck() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`你告诉 ${him}，${he} 是个乖巧的小魅魔。以为 ${he} 明白了，${he}`);
			if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				r.push(`转过身抱住最近的墙，`);
				if (eventSlave.belly >= 300000) {
					r.push(`将${his} ${belly}的腹部沿着它滑下，直到它分开${his}的双腿。${He}挪身坐上去，向你献上${his}饥渴的骚屄。`);
				} else {
					r.push(`踮起脚尖，翘起${his}的臀部，向你展示${his}渴望的阴道。`);
				}
				r.push(`${He} 呻吟着，你的鸡巴`);
				if (eventSlave.vagina > 2) {
					r.push(`进入 ${his} 的大阴道。`);
				} else if (eventSlave.vagina > 1) {
					r.push(`填满 ${his} 湿润的阴道。`);
				} else {
					r.push(`缓慢地滑入${his}紧绷的阴道。`);
				}
				r.push(`你一边干着${him}，一边问${him}魅魔是如何进食的。"唔、嗯，"${he}喘着气，努力集中${his}的思绪，`);
			} else {
				if (eventSlave.belly >= 300000) {
					r.push(`倚靠在${his}${belly}的肚子上`);
				} else {
					r.push(`${his}双膝跪下`);
				}
				r.push(`并开始吸吮你。${He} ${canPenetrateThroat(V.PC) ? `deepthroats` : `blows`} 你急切地，${his}伸长舌头挑逗你的睾丸，同时${he}将你完全吞入，然后挪动一只手揉弄它们，而${he}在吮吸。当${he}为你口交时，你问${him}魅魔如何进食。“嗯，”${he}喘着气说，把你的龟头从${his}嘴里抽出，用手撸动代替吮吸，`);
			}
			r.push(Spoken(eventSlave, `"${Master}，他们可以通过吞咽${womanP}的精液或让${hisP}在她们的阴道里射精来吸收${himP}的精华。"`));
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(
				`你问${him}，${he}是否愿意以你为食。`,
				Spoken(eventSlave, `“哦，是的 ${Master}，求你了。请喂我，”`),
				`${he}恳求着。真可惜，你告诉${him}；${he}只好饿着了。毕竟，魅魔可没法用屁股进食。`
			);
			if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				r.push(`你从${his}的阴道抽出来，把阴茎塞进${his}的肛门，没有停顿，也没有减缓你的冲刺。`);
			} else {
				r.push(`你揪着${him}的头发将其拉起，让${his}双脚站好，把${him}转过身，将${him}推到墙上，然后把你的鸡巴捅进${his}的屁股里。`);
			}
			if (eventSlave.anus > 2) {
				r.push(`倒不是说${his}经验丰富的屁股承受不了肛交，但是`);
			} else if (eventSlave.anus > 1) {
				r.push(`${His} 经验丰富的屁股放松下来，容纳了你的鸡巴，但是`);
			} else {
				r.push(`${His}紧致的屁眼在撑开容纳你时因疼痛而痉挛，并且`);
			}
			r.push(`${he}对你突如其来的粗暴发出呜咽，在你强势的掌控中扭动。当${he}挣扎着、仍扮演着${his}的角色，并哀求你不要射进${his}的后庭（因为魅魔不能靠肛交为生）时，你用精液灌满了${his}的屁股。`);
			eventSlave.trust += 4;
			if (eventSlave.fetish === Fetish.SUBMISSIVE && eventSlave.fetishStrength > 95) {
				r.push(`这是服从的妓女<span class="devotion inc">loves.</span>喜欢的角色。`);
				eventSlave.devotion += 2;
			} else if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				r.push(`这个角色<span class="fetish inc">强化了${his}的顺从倾向。</span>`);
				eventSlave.fetishStrength += 4;
			} else if ((eventSlave.fetishStrength <= 95 || eventSlave.fetishKnown === 0) && random(0, 1) === 0) {
				r.push(`<span class="fetish gain">角色将${his}的注意力集中在顺从上。</span>`);
				eventSlave.fetishStrength = 10;
				eventSlave.fetishKnown = 1;
				eventSlave.fetish = "submissive";
			} else {
				r.push(`${He} <span class="devotion inc">扮演得很好。</span>`);
			}
			if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", PC, "penetrative");
			} else {
				seX(eventSlave, "oral", PC, "penetrative");
			}
			r.push(VCheck.Anal(eventSlave, 1));
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
