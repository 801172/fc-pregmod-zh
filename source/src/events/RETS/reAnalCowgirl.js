App.Events.RETSAnalCowgirl = class RETSAnalCowgirl extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.universalRulesConsent === 0,
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fuckdoll === 0,
				hasAnyArms,
				canMove,
				canTalk,
				canHear,
				s => s.assignment !== Job.QUARTER,
				s => s.devotion > 20,
				s => ["buttslut", "sadist", "dom"].includes(s.fetish),
				s => (s.chastityPenis !== 1 || s.dick === 0),
				s => s.rules.release.slaves === 1,
				s => s.belly < 30000,
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.fuckdoll === 0,
				canWalk,
				canTalk,
				s => (canSee(s) || canHear(s)),
				isSlaveAvailable,
				s => (s.devotion >= -20 && s.devotion <= 60),
				s => s.fetish !== "buttslut",
				s => (canDoAnal(s) && s.anus !== 0),
				s => s.belly < 30000,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself
		} = getPronouns(eventSlave);
		const hands = hasBothArms(eventSlave) ? "hands" : "hand";
		const {say, title: master} = getEnunciation(eventSlave);
		const {
			He2, he2, His2, his2, him2, girl2, himself2
		} = getPronouns(subSlave).appendSuffix("2");
		const {say: say2, title: master2} = getEnunciation(subSlave);

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");
		const canP = canPenetrate(eventSlave);
		const clitP = eventSlave.clit > 3;
		const cock = canP ? "cock" : "clit";
		let t = [];


		t.push(`当你处理完一件意外的小事、走近办公室时，听到了毫不含糊的性交声。你一边查看日程，一边走完最后几${V.showInches === 2 ? "feet" : "meters"}，发现果然如此，`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`即将接受检查。看来很可能是在等你回来的时候，${he}把一名正经过你办公室的奴隶叫了进来陪伴${him}。而当你走进去时，你发现确实如此。`);
		App.Events.addParagraph(node, t);
		t= [];

		t.push(`${He} 坐在沙发末端，不过一眼只能看到 ${his} 的腿、胯部和 ${hands}。这是因为 ${he} 有`);
		t.push(contextualIntro(eventSlave, subSlave, true));
		t.push(`在${him}上面，被刺穿在`);
		if (canP) {
			t.push(`${his} 肉棒。`);
		} else if (clitP) {
			t.push(`${his} 阴茎状阴蒂。`);
		} else {
			t.push(`${he}穿戴的假阳具。`);
		}
		t.push(`${subSlave.slaveName}弯着腰`);
		if (eventSlave.belly >= 5000 && subSlave.belly >= 5000) {
			t.push(`以一个别扭的角度。`);
		} else {
			t.push(`almost double.`);
		}
		t.push(`${eventSlave.slaveName} 有 ${his} ${eventSlave.skin}`);
		if (hasBothArms(eventSlave)) {
			t.push(`双手按在${subSlave.slaveName}的${subSlave.skin}膝盖后方，托住${his2}双腿`);
		} else {
			t.push(`一只手按在${subSlave.slaveName}的${subSlave.skin}背上，迫使${him2}保持${his2}双腿`);
		}
		if (eventSlave.belly >= 5000) {
			t.push(`在 ${his} 的两侧`);
			if (eventSlave.preg > eventSlave.pregData.normalBirth/8) {
				t.push(`pregnancy,`);
			} else {
				t.push(`belly,`);
			}
			if (!hasBothArms(eventSlave)) {
				t.push(`and`);
			}
		}
		t.push(`up against ${his2}`);
		if (subSlave.boobs > 2000) {
			t.push(`inconveniently big boobs.`);
		} else {
			t.push(`肩头卸下。`);
		}
		t.push(`${subSlave.slaveName}完全无助，而${he2}正在被猛烈地强奸：`);
		if (canP || clitP) {
			let sizeRatio;
			if (canP) {
				sizeRatio = eventSlave.dick - subSlave.anus;
			} else {
				sizeRatio = eventSlave.clit - subSlave.anus - 2;
			}
			if (sizeRatio > 2) {
				t.push(`${eventSlave.slaveName}的${cock}非常大,`);
				if (subSlave.anus > 2) {
					t.push(`即使对${subSlave.slaveName}松散的肛门来说，`);
				} else if (subSlave.anus > 1) {
					t.push(`即使对${subSlave.slaveName}经验老到的肛门来说，`);
				} else {
					t.push(`尤其是针对${subSlave.slaveName}紧缩的肛门，`);
				}
				t.push(`所以 ${eventSlave.slaveName} 正在轻轻上下摆动着 ${his} 的肛门，让 ${him} 能够快速地进行。`);
			} else if (sizeRatio > 0) {
				t.push(`${eventSlave.slaveName}的${cock}很适合${subSlave.slaveName}的`);
				if (subSlave.anus > 2) {
					t.push(`loose`);
				} else if (subSlave.anus > 1) {
					t.push(`welcoming`);
				} else {
					t.push(`tight`);
				}
				t.push(`肛门，所以 ${eventSlave.slaveName} 正在快速上下摆动 ${his} 的肛门底部。`);
			} else {
				t.push(`${eventSlave.slaveName}的${cock}几乎无法拉伸${subSlave.slaveName}的`);
				if (subSlave.anus > 2) {
					t.push(`loose`);
				} else if (subSlave.anus > 1) {
					t.push(`welcoming`);
				} else {
					t.push(`tight`);
				}
				t.push(`肛门，于是${eventSlave.slaveName}把${his}的屁股上下颠动着，尽可能地快。`);
			}
		} else {
			t.push(`${eventSlave.slaveName}正在使用${subSlave.slaveName}最大的 dildo`);
			if (subSlave.anus > 2) {
				t.push(`loose`);
			} else if (subSlave.anus > 1) {
				t.push(`welcoming`);
			} else {
				t.push(`tight`);
			}
			t.push(`肛门能承受的极限，而${he}的${his}肛门底部则快速上下摆动。`);
		}
		t.push(`令人惊讶的是，在上面的奴隶对此似乎并没有太不高兴。${He2}并不是个奴隶般死心塌地的屁眼奴，但`);
		if ((subSlave.chastityPenis === 1) && canAchieveErection(subSlave)) {
			t.push(`${he2}承受得很好，甚至显得有些局促不安，因为刚开始勃起的阴茎正顶着${his2}的贞操笼。`);
		} else if (subSlave.belly >= 10000) {
			t.push(`${he2}接受得很好，`);
			if (subSlave.bellyPreg >= 8000) {
				t.push(`though ${his2}`);
				if (subSlave.pregType > 1) {
					t.push(`孩子们似乎在表达自己的想法`);
				} else {
					t.push(`孩子似乎在表达自己的想法`);
				}
				t.push(`而${he2}抚摸着${his2}的孕肚。`);
			} else if (subSlave.bellyImplant >= 8000) {
				t.push(`${his2} 那因植入体而圆鼓鼓的肚子随着每次插入 ${him2} 而晃动。`);
			} else {
				t.push(`不过当 ${he2} 安抚 ${his2} 装满 ${subSlave.inflationType} 的肚子时，看起来有点不舒服。`);
			}
		} else if (canAchieveErection(subSlave)) {
			t.push(`${his2}的阴茎骄傲地勃起，笔直向上，当${he2}靠在${eventSlave.slaveName}身上，位于${him2}下方时，随着撞击的节奏轻轻扭动。`);
		} else if (subSlave.bellyFluid >= 2000) {
			t.push(`${his2}被${subSlave.inflationType}填满的肚子随着抽插的动作淫荡地晃动着。`);
		} else if (subSlave.dick > 0) {
			t.push(`${he2} 看起来很兴奋，尽管 ${his2} 摆动的阴茎无法表现出来。`);
		} else if (subSlave.vaginaLube > 0) {
			t.push(`${his2} 肉体正在分泌女性润滑液，因为不断推进的阴茎抵着 ${his2} 阴道壁的后方。`);
		} else if (subSlave.labia > 0) {
			t.push(`${his2}丰润的花瓣随着抽插的动作轻轻摆动，而且远非干燥。`);
		} else if (subSlave.vagina === -1) {
			t.push(`${he2} 用 ${his2} 唯一的洞也应付得很好。`);
		} else {
			t.push(`${his2} 的阴道壁被从背后插入的阴茎反复推动和拉扯，使得 ${his2} 的阴户闪闪发亮。`);
		}
		t.push(`"H-h-hi-i`);
		if (subSlave.custom.title) {
			t.push(`${Spoken(subSlave, `${subSlave.custom.title},`)}"`);
		} else if (V.PC.customTitle) {
			t.push(`${Spoken(subSlave, `${V.PC.customTitle},`)}"`);
		} else if (V.PC.title !== 0) {
			t.push(`${Spoken(subSlave, `M-m-ma-a-st-t-ter,`)}"`);
		} else {
			t.push(`${Spoken(subSlave, `M-m-mi-i-is-st-r-r-e-es-s-s,`)}"`);
		}
		t.push(`${he2} ${say2}s 气喘吁吁，尽管颠簸不停，还是尽${his2}所能好好迎接你。`);
		App.Events.addParagraph(node, t);
		t= [];

		t.push(`${eventSlave.slaveName} 停止抽送，而 ${his}`);
		if (eventSlave.face > 95) {
			t.push(`gorgeous`);
		} else if (eventSlave.face >= -10) {
			t.push(`pretty`);
		} else {
			t.push(`homely`);
		}
		t.push(`那张脸立刻出现，从${subSlave.slaveName}背后探出头来查看。${Spoken(eventSlave, `"Oh, hi, ${master}!"`)} ${he} ${say}s with a cheerful smile,`);
		if (eventSlave.muscles > 30) {
			t.push(`尽管让${girl2}在${his}的胯部上弹跳，却丝毫不见气喘。`);
		} else if (eventSlave.muscles > 5) {
			t.push(`尽管费了力气，却几乎不喘。`);
		} else {
			t.push(`完全喘不过气来。`);
		}
		t.push(Spoken(eventSlave, `"我${canSee(eventSlave) ? "saw" : "heard"} ${him2}路过时，觉得${he2}把${canP ? "my dick" : (clitP ? "my clit" : "a strap-on")}塞进${his2}肛门里会很好看，所以我${V.universalRulesConsent === 0 ? `told ${him2} to get in here and take it.` : `asked ${him2} to get in here and ${he2} did!`}"`));
		t.push(`${He} shrugs.`);
		if (eventSlave.fetish === "sadist") {
			t.push(Spoken(eventSlave, `"我以为 ${he2} 会哭闹挣扎，可 ${he2} 还挺让人失望的。"`));
		} else if (eventSlave.fetish === "pregnancy" && subSlave.belly >= 10000) {
			if (subSlave.bellyPreg >= 8000) {
				t.push(Spoken(eventSlave, `"${He2}怀孕得如此严重，我只能去和${him2}发生关系。我很惊讶${he2}竟然享受得这么多。"`));
			} else {
				t.push(Spoken(eventSlave, `"${His2}的肚子如此圆润，我忍不住想要和${him2}发生关系。我只希望${he2}怀孕了。"`));
			}
		} else if (eventSlave.fetish === "buttslut") {
			t.push(Spoken(eventSlave, `"我太喜欢肛交了，回报一下也挺好。"`));
		} else {
			t.push(Spoken(eventSlave, `"我以为${he2}会为此不高兴，但${he2}其实接受得相当好。"`));
		}
		t.push(`${He}显然为了以防你需要${his}的性欲保持高涨而刻意忍住高潮，现在正顺从地等待着你的命令，而那个困惑的${subSlave.slaveName}则不动地坐在${him}的上方。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`确保${he}照看${his}的屁股`, bottom),
			new App.Events.Result("在上位支配奴隶", dominate),
		]);


		function bottom() {
			t = [];

			t.push(`你告诉${him}，等${he}完事后你会检查${him}，但又补充说${subSlave.slaveName}显然是个非常乖巧的小肛门骚货，${he2}理应得到奖赏。`);
			t.push(`${canHear(subSlave) ? "Hearing" : "Learning"}这件事，${subSlave.slaveName}<span class="hotpink">非常感激地看着你，</span>无声地说了声谢谢。`);
			t.push(Spoken(subSlave, `"Yes, ${master2}!"`));
			t.push(`回应传来。${eventSlave.slaveName}把${his}的母狗挪到一边，抬起${his}的头，与顺从的奴隶热吻。${subSlave.slaveName}热情地回吻${him}，再次令${eventSlave.slaveName}吃惊。${He}对${subSlave.slaveName}给${him}的舌头如此之多感到震惊而退缩，但挑衅地呻吟，并通过压下${subSlave.slaveName}的一只膝盖来为${his}报复，并`);
			if (subSlave.chastityPenis) {
				t.push(`玩弄着${his2}的乳头之一。`);
			} else if (canAchieveErection(subSlave)) {
				t.push(`jacking ${him2} 高潮。`);
			} else if (subSlave.dick > 0) {
				t.push(`正在和 ${his2} 柔软的阴茎玩耍。`);
			} else if (subSlave.clit > 2) {
				t.push(`摩擦 ${his2} 荒谬的阴蒂。`);
			} else if (subSlave.labia > 0) {
				t.push(`手指抚弄 ${his2} 美妙的阴唇。`);
			} else if (subSlave.vagina === -1) {
				t.push(`fingering ${his2} 肛门。`);
			} else {
				t.push(`fingering ${his2} clit.`);
			}
			t.push(`被刺激得浑身一颤，${subSlave.slaveName}催促${his2}把屁股向下压向${eventSlave.slaveName}的胯部，用身体乞求继续肛交。${eventSlave.slaveName}施加${himself}，逼得${subSlave.slaveName}发出越来越响的呜咽，因为${his2}的屁眼正被无情地操弄。`);
			if (subSlave.chastityPenis) {
				t.push(`${His2}的贞操笼阻止了${him2}达到高潮，但当${eventSlave.slaveName}高潮并释放出${him2}时，`);
			} else if (canAchieveErection(subSlave)) {
				t.push(`${He2} 全射在 ${his2} 自己身上`);
				if (subSlave.belly >= 5000) {
					if (subSlave.bellyPreg >= 3000) {
						t.push(`pregnant`);
					} else {
						t.push(`rounded`);
					}
				} else {
					t.push(`chest and`);
				}
				t.push(`腹部，精液滴顺着${him2}渗下，${eventSlave.slaveName}达到了${his}自己的高潮。当${eventSlave.slaveName}让${him2}起身时，`);
			} else if (subSlave.vagina === -1) {
				t.push(`${He2}无力地射精，稀薄的精液滴顺着${him2}流下，${eventSlave.slaveName}达到了${his}自己的高潮。当${eventSlave.slaveName}让${him2}起身时，`);
			} else if (subSlave.vaginaLube > 0) {
				t.push(`${He2}强烈地高潮了，${his2}的阴户喷出女性精液，同时${eventSlave.slaveName}达到了${his}自己的高潮。当${eventSlave.slaveName}让${him2}起身时，`);
			} else {
				t.push(`${He2} 强烈地达到高潮，${his2} 的腹部紧缩。当 ${eventSlave.slaveName} 放开 ${him2} 时，`);
			}
			t.push(`${he2} 对${himself2}显得很满意，而<span class="mediumaquamarine">也稍微更自信了</span>。`);
			subSlave.devotion += 2;
			subSlave.trust += 2;
			seX(subSlave, "anal", eventSlave, "penetrative");
			if (canPenetrate(eventSlave)) {
				tryKnockMeUp(subSlave, 5, 1, eventSlave);
			}
			return t;
		}
		function dominate() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你没有回答，但`);
			if (V.PC.dick !== 0) {
				t.push(`向前靠近沙发，脱下衣服，露出勃起的阴茎。`);
				if (V.PC.vagina !== -1) {
					t.push(`and ready cunt.`);
				}
			} else {
				t.push(`走到旁边的桌子，挑选一根令人畏惧的假阳具。`);
			}
			if (canSee(eventSlave)) {
				t.push(`Seeing`);
			} else {
				t.push(`Hearing`);
			}
			t.push(`此时，${eventSlave.slaveName} <span class="hotpink">满怀期待地咯咯笑，</span>并拉`);
			if (hasBothArms(eventSlave)) {
				t.push(`${subSlave.slaveName} 的膝盖向后弯得更远。`);
			} else {
				t.push(`${subSlave.slaveName}更近了。`);
			}
			t.push(`奴隶因被拉伸而呻吟，然后当入侵的阴茎从${his2}的肛门中弹出时，它发出一声惊呼。${His2}的肛门`);
			if (subSlave.anus > 2) {
				t.push(`淫荡地张着，括约肌被撑得如此之好，以至于保持着诱人的敞开状态，`);
			} else if (subSlave.anus > 1) {
				t.push(`微微张开，括约肌几乎还敞着，`);
			} else {
				t.push(`一旦不再被插入，就立刻重新闭合。它的玫瑰花蕾`);
			}
			if (canP) {
				t.push(`闪闪发光，润滑剂和精液来自${eventSlave.slaveName}的阴茎`);
			} else {
				t.push("glistening with lube.");
			}
			t.push(`但你决定更加谨慎。按下你的`);
			if (V.PC.dick !== 0) {
				t.push(`dickhead`);
			} else {
				t.push(`phallus`);
			}
			t.push(`进入${subSlave.slaveName}的嘴后，你让${him2}彻底伺候${his2}`);
			if (V.PC.vagina !== -1) {
				t.push(`用唾液润滑，不用担心你的阴户`);
			} else {
				t.push("saliva.");
			}
			t.push(`${His2}听到这话睁大了眼睛，${he2}开始用力吮吸。`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`突然，${he2}猛地一颤，尖叫着迎向你的`);
			if (V.PC.dick !== 0) {
				t.push(`鸡巴。`);
			} else {
				t.push(`crotch.`);
			}
			t.push(`有你站在那儿，${eventSlave.slaveName}实在无法`);
			if (canSee(eventSlave)) {
				t.push(`see much,`);
			} else {
				t.push(`在下面摸索，`);
			}
			t.push(`and ${he} can't`);
			if (hasBothArms(eventSlave)) {
				t.push(`放下${subSlave.slaveName}的双腿`);
			} else {
				t.push(`放松${his}对${subSlave.slaveName}的抓握`);
			}
			t.push(`而不至于陷入一片混乱。因此，${he}只能盲目出击来让${his}`);
			if (canP) {
				t.push(`cock`);
			} else if (clitP) {
				t.push(`clit`);
			} else {
				t.push(`strap-on`);
			}
			t.push(`把可怜的奴隶的屁股往后顶。${him}费了好一阵功夫才做到，当${he}终于坐好时，尽管${his2}喉咙里插着阴茎，${subSlave.slaveName}还是发出了${he2}所能发出的最大叹息。然而${His2}的解脱很短暂，因为不久之后你抽身退出，在${his2}湿润的嘴唇与那`);
			if (V.PC.dick !== 0) {
				t.push(`你那臃肿的阴茎的头.`);
			} else {
				t.push(`你的穿戴式假阳具的巨大头部。`);
			}
			App.Events.addParagraph(frag, t);
			t = [];
			if (canDoVaginal(subSlave) && subSlave.vagina > 0) {
				t.push(`既然${eventSlave.slaveName}占着${subSlave.slaveName}的后穴，下一步对所有参与者来说都显而易见；当${he2}感觉到${his2}的阴户容纳下你时，${he2}因饱胀而呻吟。${eventSlave.slaveName}让${his}的节奏配合你的节奏，并且`);
				if (canP || clitP) {
					t.push(`你很快就会达到高潮，因为${he}不如你习惯那种令人愉悦的感觉，即${girl2}被插入${his2}另一个孔中的阴茎所紧缩的感觉。`);
				} else {
					t.push(`尽管在${his}假阴茎上没有任何感觉，但${he}发现这种情况如此令人兴奋，所以很快就达到高潮。`);
				}
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(subSlave, 5, 0, V.PC);
				}
				if (canP) {
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				}
				seX(subSlave, "vaginal", V.PC, "penetrative");
			} else if (subSlave.anus > 2) {
				t.push(`${subSlave.slaveName}的后穴松得像一道缝，所以双插对${him2}来说应该不会太麻烦。确实不难，不过当${he2}感觉到第二根肉棒挤过${his2}被撑开的括约肌时，${his2}的呼吸明显急促起来。${eventSlave.slaveName}`);
				if (canP || clitP) {
					t.push(`立刻达到高潮，无法延长性行为，当${he}感受到${his}${cock}在另一个奴隶的肛门内滑动时。`);
				} else {
					t.push(`尽管在${his}假阴茎上没有任何感觉，但${he}发现这种情况如此令人兴奋，所以很快就达到高潮。`);
				}
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(subSlave, 5, 1, V.PC);
				}
				if (canP) {
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				}
				seX(subSlave, "anal", V.PC, "penetrative");
			} else {
				t.push(`${subSlave.slaveName}'的后穴对于双插来说有点紧，而且 ${he2}'s already quite dominated; you mean to use ${him2} thoroughly, not destroy ${him2}. So, you and ${eventSlave.slaveName} switch off: you use ${subSlave.slaveName}'s butt while ${eventSlave.slaveName} pins ${him2} 为你，然后你回到 ${subSlave.slaveName}'s mouth for a while and let ${eventSlave.slaveName} take over sodomizing duties. ${He}`);
				if (canP || clitP) {
					t.push(`很快达到高潮，因为${he}发现一个被你使用过而变得温暖的洞穴非常炽热。`);
				} else {
					t.push(`尽管在${his}假阴茎上没有任何感觉，但${he}发现这种情况如此令人兴奋，所以很快就达到高潮。`);
				}
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(subSlave, 5, 1, V.PC);
				}
				if (canP) {
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				}
				seX(subSlave, "anal", V.PC, "penetrative");
			}
			t.push(`当${subSlave.slaveName}跌跌撞撞地去淋浴时，${eventSlave.slaveName}把${himself}展示出来供检查，${himself}身上散发着性的气味，<span class="mediumaquamarine">带着信任的微笑。</span>`);
			eventSlave.devotion += 2;
			eventSlave.trust += 2;
			seX(subSlave, "anal", eventSlave, "penetrative");
			App.Events.addParagraph(frag, t);
			return frag;
		}
	}
};
