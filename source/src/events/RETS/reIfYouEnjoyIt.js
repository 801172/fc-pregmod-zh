App.Events.RETSIfYouEnjoyIt = class RETSIfYouEnjoyIt extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.universalRulesConsent === 0,
		];
	}

	actorPrerequisites() {
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				hasBothArms,
				hasAnyLegs,
				canTalk,
				s => s.devotion > 50,
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canTalk,
				isSlaveAvailable,
				s => s.devotion <= 20,
				s => s.fetish !== "buttslut",
				s => s.anus !== 0
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself,
		} = getPronouns(eventSlave);
		const {say} = getEnunciation(eventSlave);
		const {
			His2, him2, girl2, his2, he2, He2
		} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		let t = [];

		t.push(`宿舍里传来一种性爱遭遇的独特声响，其中恰好只有一名参与者正在享受${himself}。这绝非罕见，但这次非自愿的幽会听起来很有趣，于是你路过时探头进去。你看到的景象是`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), `'s ${eventSlave.skin} 后背和`));
		if (eventSlave.butt > 4) {
			t.push(`massive ass`);
		} else if (eventSlave.butt > 2) {
			t.push(`plush rear`);
		} else {
			t.push(`cute butt`);
		}
		t.push(`as ${he}`);
		if (!canStand(eventSlave)) {
			t.push(`kneels`);
		} else {
			t.push(`leans over`);
		}
		t.push(`在其中一张铺盖上。一时看不清发生了什么，但 ${he} 正在对 ${his} 做些什么`);
		if (canPenetrate(eventSlave)) {
			t.push(`dick,`);
		} else {
			t.push(`hands,`);
		}
		t.push(`而在${him}的两侧露出一双${subSlave.skin}的脚。${He}显然把某人按倒在${him}面前的睡袋里，正以狗爬式干着。那呜咽声就是这么来的。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`你上前想看得更清楚，辨认出底部是`);
		if (subSlave.bellyPreg >= 5000) {
			t.push(`the pregnant`);
		}
		t.push(App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(subSlave), "."));
		t.push(`${eventSlave.slaveName} has`);
		if (canPenetrate(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎顶进 ${subSlave.slaveName} 的`);
				if (subSlave.anus > 2) {
					t.push(`肛门松弛，但 ${subSlave.slaveName} 的肛门如此宽容，以至于困扰 ${him2} 的可能不是肛门疼痛。`);
				} else {
					t.push(`肛门，必须被拉伸以容纳它，因此${his2}的痛苦可能部分是由于肛门疼痛引起的。`);
				}
			} else if (eventSlave.dick > 2) {
				t.push(`${his} 的阴茎插入 ${subSlave.slaveName} 的`);
				if (subSlave.anus > 1) {
					t.push(`有丰富的经验，但 ${subSlave.slaveName} 的肛门已经足够习惯肛交，所以困扰 ${him2} 的可能不是肛门疼痛。`);
				} else {
					t.push(`紧绷的小屁股，为了容纳它必须被拉伸，因此 ${his2} 的痛苦可能部分来自于肛门疼痛。`);
				}
			} else {
				t.push(`${his} 小小的阴茎插在 ${subSlave.slaveName} 的肛门里。它太小了，所以困扰 ${subSlave.slaveName} 的可能不是肛门疼痛。`);
			}
		} else {
			if (subSlave.anus > 2) {
				t.push(`用三个手指插入 ${subSlave.slaveName} 松弛的肛门，这个肛门非常宽松，以至于困扰 ${him2} 的可能不是肛痛。`);
			} else if (subSlave.anus > 1) {
				t.push(`用两个手指插入${subSlave.slaveName}的肛门，这已经足够熟练，以至于可能困扰${him2}的并不是肛门疼痛。`);
			} else {
				t.push(`把两根手指伸进 ${subSlave.slaveName} 紧绷的屁股，这一定被拉伸得非常厉害，以至于 ${his2} 的痛苦可能部分来自于肛门的疼痛。`);
			}
		}
		t.push(`实际上，${eventSlave.slaveName}根本没和${subSlave.slaveName}发生性关系：${he}只是`);
		if (canPenetrate(eventSlave)) {
			t.push(`将 ${his} 的阴茎固定不动`);
		} else {
			t.push(`holding ${his} fingers`);
		}
		t.push(`插进${subSlave.slaveName}的后穴。${His2}的臀部被狠狠打过，所以${his2}的不高兴可能有一部分是因为被迫啃床单，还要让${eventSlave.slaveName}玩弄${his2}的屁股。但随后你注意到${eventSlave.slaveName}正`);
		if (canPenetrate(eventSlave)) {
			t.push(`reaching around`);
		} else {
			t.push(`用${his}的另一只手伸过去`);
		}
		t.push(`${subSlave.slaveName}，并且`);
		if (subSlave.dick > 0 && !(subSlave.chastityPenis)) {
			t.push(`为${subSlave.slaveName}手淫`);
		} else {
			t.push(`用手刺激${subSlave.slaveName}`);
		}
		if (eventSlave.skill.oral >= 60) {
			t.push(`以${his}的全部高超技艺。`);
		} else if (eventSlave.skill.oral > 30) {
			t.push(`with considerable skill.`);
		} else {
			t.push(`显得十分费力。`);
		}
		t.push(`你不确定这里发生了什么。`);

		seX(subSlave, "anal", eventSlave, "penetrative");

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result("Just watch", watch),
			new App.Events.Result(`${He} 太温柔了`, join)
		]);


		/** @returns {DocumentFragment} */
		function watch() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你安顿下来观看会发生什么。${eventSlave.slaveName}对${his} ${getWrittenTitle(eventSlave)}的存在有着忠实奴隶般的第六感，察觉到你在那里，便转向你。`);
			if (canSee(eventSlave)) {
				t.push(`你已经举起一只手，无声地安抚着，并示意 ${he} 继续。`);
			} else if (canHear(eventSlave)) {
				t.push(`没有听到任何评论，${he} 将其视为继续的示意。`);
			} else {
				t.push(`没有感觉到你的触碰，${he} 最终决定继续。`);
			}
			t.push(`${He}调皮地对你笑了笑，<span class="trust inc">对你信任${him},</span>感到满意，随后又回到${subSlave.slaveName}。${He}`);
			if (canPenetrate(eventSlave)) {
				t.push(`${subSlave.slaveName}用力拖拽`);
				if (subSlave.belly >= 5000) {
					t.push(`gravid`);
				}
				t.push(`torso partway up`);
			} else {
				t.push(`向可怜的${girl2}弯下腰`);
			}
			t.push(`这样${he}就能直接对着${his2}的耳朵说话，并轻声${say}s，`);
			t.push(Spoken(eventSlave, `"你开始享受这个了，对吧，贱人？"`));
			t.push(`${subSlave.slaveName}仍未察觉你在那里，不快地摇了摇${his2}的脑袋，泪水开始从${his2}眼角渗出。`);

			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`“不、不，”${he2} 喘着气说。`);
			t.push(Spoken(subSlave, `"我不是！请、请收下 ${canPenetrate(eventSlave) ? `it` : `them`} out!"`));
			t.push(`${eventSlave.slaveName}没有出言回答，但继续${his}手部刺激，并且`);
			if (subSlave.earShape !== "none" && subSlave.earT !== "none") {
				t.push(`把 ${his} 的舌头伸进 ${subSlave.slaveName} 的耳朵里。`);
			} else {
				t.push(`用舌头沿着${subSlave.slaveName}的耳洞舔弄${his}。`);
			}
			t.push(`可怜的${girl2}发出一声受惊的尖叫，随后渐变成呻吟，因为${eventSlave.slaveName}的`);
			if (eventSlave.skill.oral >= 60) {
				t.push(`excellent`);
			} else if (eventSlave.skill.oral > 1) {
				t.push(`skillful`);
			} else {
				t.push(`enthusiastic`);
			}
			t.push(`${him2}开始真正受到这些服侍的影响。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`${eventSlave.slaveName}对着极其不适的${subSlave.slaveName}和${say}们发出令人不快的笑声，`);
			t.push(Spoken(eventSlave, `"告诉你吧，贱人。如果你不因此而兴奋，我就让你一个人待着。"`));
			t.push(`已经意识到${his2}困境的${subSlave.slaveName}开始抗议，但${eventSlave.slaveName}打断了${him2}。`);
			t.push(Spoken(eventSlave, `“闭上你那该死的鸡巴套子，婊子，我在说话。如果这不能让你高潮，我就放过你；但如果你高潮了，你显然一直在骗我，而且你显然想让我操你屁眼一整夜。”`));
			t.push(`${subSlave.slaveName}拼命努力，深吸一大口气憋住，咬住${his2}的嘴唇，紧紧闭上${his2}的眼睛，还做了许多别的尝试，但全都白费。没过多久，${he2}僵住了`);
			if (subSlave.balls > 0 || subSlave.prostate > 0) {
				t.push(`并在铺盖上弄得一团糟，`);
			} else {
				t.push(`with orgasm,`);
			}
			t.push(`在 ${his2} 肛门括约肌紧贴入侵者时发出呻吟，`);
			if (canPenetrate(eventSlave)) {
				t.push(`肉棒。`);
			} else {
				t.push(`fingers.`);
			}
			t.push(`高潮从${him2}身上褪去后，${he2}开始抽泣，知道这意味着什么。${eventSlave.slaveName}把${his2}的手从正在哭泣的${girl2}胯下拿开，开始以出人意料的温柔按摩${his2}的后背。`);
			t.push(Spoken(eventSlave, `“嘘，宝贝，没事的。我保证，只要你放松下来，你会享受这个的。”`));
			t.push(`你悄悄离开，让${eventSlave.slaveName}尽情享受${his}的乐趣。随着这一周过去，${subSlave.slaveName}的<span class="fetish gain">对肛交的态度</span>迅速好转，不过${he2}对${eventSlave.slaveName}把这种事强加给${him2}感到相当矛盾。`);
			eventSlave.trust += 4;
			seX(subSlave, "anal", eventSlave, "penetrative", 4);
			subSlave.fetish = "buttslut";
			subSlave.fetishKnown = 1;
			subSlave.fetishStrength = 65;
			if (canPenetrate(eventSlave)) {
				tryKnockMeUp(subSlave, 20, 1, eventSlave);
			}
			App.Events.addParagraph(frag, t);
			return frag;
		}

		/** @returns {string[]} */
		function join() {
			t= [];

			t.push(`你朝奴隶们走去。${eventSlave.slaveName}有着忠仆对${his} ${getWrittenTitle(eventSlave)}存在的第六感，察觉到你在那里，便转向你。`);
			if (canSee(eventSlave)) {
				t.push(`你无声而有力地用一个简单的手势明确指示${him}`);
			} else {
				t.push(`${He} can feel`);
			}
			t.push(`那 ${he}'s 就要停止胡闹，狠狠地揍那女人的屁股。${He} 看起来有点惊讶，但立刻服从了，`);
			if (canPenetrate(eventSlave)) {
				t.push(`把${his}的阴茎在${subSlave.slaveName}体内抽插`);
			} else {
				t.push(`用手指抽插${subSlave.slaveName}的屁股`);
			}
			t.push(`毫不留情。奴隶因节奏突然改变而尖叫，稍微挣扎了一下。${His2} 的挣扎带来`);
			if (canSee(subSlave)) {
				t.push(`${his2}把头转过来，${he2}惊讶地发现自己正与你的脚踝面对面。随着渐渐明白过来，${his2}的眼睛迅速向上扫视你的`);
				if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					t.push(`muscular`);
				} else if (V.PC.title !== 0) {
					t.push(`trim`);
				} else {
					t.push(`feminine`);
				}
				t.push(`thighs, past your`);
				if (V.PC.dick !== 0) {
					if (V.PC.vagina !== -1) {
						t.push(`肿胀的阴茎和泛红的阴道，`);
					} else {
						t.push(`turgid dick,`);
					}
				} else {
					t.push(`flushed pussy,`);
				}
				t.push(`across your`);
				if (V.PC.belly >= 100000) {
					t.push(`massively pregnant middle`);
				} else if (V.PC.belly >= 10000) {
					t.push(`hugely pregnant middle`);
				} else if (V.PC.belly >= 5000) {
					t.push(`pregnant middle`);
				} else if (V.PC.belly >= 1500) {
					t.push(`swollen middle`);
				} else if (V.PC.belly >= 100) {
					t.push(`suspiciously swollen midriff`);
				} else if (FutureSocieties.isActive('FSPhysicalIdealist')) {
					t.push(`shredded abs`);
				} else {
					t.push(`muscular abs`);
				}
				t.push(`and over your`);
				if (V.PC.boobs < 300) {
					if (FutureSocieties.isActive('FSPhysicalIdealist')) {
						t.push(`strong chest`);
					} else if (V.PC.title !== 0) {
						t.push(`firm chest`);
					} else {
						t.push(`flat chest`);
					}
				} else if (V.PC.boobs >= 1400) {
					t.push(`giant`);
					if (V.PC.boobsImplant > 0) {
						t.push(`fake breasts`);
					} else {
						t.push(`cow tits`);
					}
				} else if (V.PC.boobs >= 1200) {
					t.push(`huge`);
					if (V.PC.boobsImplant > 0) {
						t.push(`round`);
					}
					t.push(`breasts`);
				} else if (V.PC.boobs >= 1000) {
					t.push(`big`);
					if (V.PC.boobsImplant > 0) {
						t.push(`perky`);
					}
					t.push(`breasts`);
				} else if (V.PC.boobs >= 800) {
					t.push(`pretty breasts`);
				} else {
					t.push(`cute breasts`);
				}
				t.push(`贴在你冷酷无情的脸上。`);
			} else {
				t.push(`你满意地轻笑了一声。带着渐渐领悟的神情，${his2} 的脸迅速转向你的脸。`);
			}
			t.push(`${He2}蔫了下去。${eventSlave.slaveName}觉得这太好笑了，对那奴隶见到你时的反应笑得那么厉害，以至于${he}差点抓不住${subSlave.slaveName}的`);
			if (subSlave.dick > 0) {
				t.push(`肉棒。`);
			} else if (subSlave.clit > 0) {
				t.push(`clit.`);
			} else {
				t.push(`臀部。`);
			}
			t.push(`没有什么比一个因肛门疼痛而呻吟的${girl2}进行口交更令人兴奋了，因此你坐在床卷的头上，`);
			if (V.PC.dick !== 0) {
				t.push(`把你的阴茎塞进 ${subSlave.slaveName} 的嘴里。`);
			} else {
				t.push(`将${subSlave.slaveName}的嘴按在你的 cunt 上。`);
			}
			t.push(`${eventSlave.slaveName}仍在咯咯笑着，但俯身越过夹在你们两人之间、满脸不快的奴隶，<span class="devotion inc">在你身上落下一吻</span>。${He}没亲准，把${his}的吻蹭过你的脸颊和耳畔，但你捧起${his}的脸，认真吻了${him}，而${subSlave.slaveName}开始尽${his2}所能放松下来，让你达到高潮，<span class="trust dec">害怕</span>如果${he2}不<span class="devotion inc">顺从，更糟的还在后头。</span>`);
			eventSlave.devotion += 4;
			seX(subSlave, "anal", eventSlave, "penetrative");
			seX(subSlave, "oral", V.PC, "penetrative");
			subSlave.trust -= 4;
			subSlave.devotion += 4;
			if (canPenetrate(eventSlave)) {
				tryKnockMeUp(subSlave, 20, 1, eventSlave);
			}

			return t;
		}
	}
};
