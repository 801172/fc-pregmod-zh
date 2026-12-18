App.Events.PEHeadgirlConcubine = class PEHeadgirlConcubine extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.HeadGirl,
			() => !!S.Concubine,
			() => fuckSlavesLength() > 1,
			() => canTalk(S.Concubine),
			() => canSee(S.Concubine),
			() => canHear(S.Concubine),
			() => S.Concubine.fetish !== Fetish.MINDBROKEN,
			() => canHold(S.Concubine),
			() => canWalk(S.Concubine),
		];
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];
		const {
			He, His,
			he, him, his, girl
		} = getPronouns(S.HeadGirl);
		const belly = bellyAdjective(S.HeadGirl);

		const {
			His2, He2,
			his2, he2, him2, wife2, girl2
		} = getPronouns(S.Concubine).appendSuffix("2");
		const bellyCon = bellyAdjective(S.Concubine);

		const {
			HeA,
			heA, hisA, himA, himselfA
		} = getPronouns(assistant.pronouns().main).appendSuffix("一个");

		App.Events.drawEventArt(node, [S.HeadGirl, S.Concubine]);

		const buttReady = (slave) => canDoAnal(slave) && slave.anus > 0;
		const vagReady = (slave) => canDoVaginal(slave) && slave.vagina > 0;

		const canDo = {
			anal: {
				HG: buttReady(S.HeadGirl),
				conc: buttReady(S.Concubine),
			},
			vaginal: {
				HG: vagReady(S.HeadGirl),
				conc: vagReady(S.Concubine),
			}
		};


		r.push(`一天早上你醒来，发现`, contextualIntro(V.PC, S.HeadGirl, true), `and`, contextualIntro(S.HeadGirl, S.Concubine, true), `在你的床边等着。很明显，她们两人都有一件小事要找你，因为没有什么紧急到需要提前叫醒你，而且她们显然都是趁你平常起床的时间进来找你的。她们并排跪在`);
		if (S.HeadGirl.boobs >= 10000 && S.Concubine.boobs >= 10000) {
			r.push(`床（一种将她们巨大的乳房挤压在一起的位置）,`);
		} else if (S.HeadGirl.belly >= 45000 && S.Concubine.belly >= 45000) {
			r.push(`床上（这个姿势迫使她们肿胀的腹部争夺空间），`);
		} else if (S.HeadGirl.butt > 5 && S.Concubine.butt > 5) {
			r.push(`床上（这个姿势让她们巨大的屁股在一侧挤在一起），`);
		} else {
			r.push(`bed,`);
		}
		r.push(`而且很明显，他们在等你醒来的这几分钟里一直在接吻。他们的嘴唇湿润，${S.Concubine.slaveName}的${S.Concubine.skin}脸颊微微泛红，甚至还有一缕未被注意到的唾液从${his2}的嘴连到${S.HeadGirl.slaveName}的。两人都期待地看着你，想知道是该开口，还是把问题留到你花点时间做好一天准备之后。`);

		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`Get right to work`, work));
		choices.push(new App.Events.Result(`在她们与你见面时挑逗她们`, tease));
		if (
			(canDo.anal.HG || canDo.vaginal.HG) &&
			(canDo.anal.conc || canDo.vaginal.conc) &&
			V.PC.belly + S.Concubine.belly < 50000 &&
			V.PC.belly + S.HeadGirl.belly < 50000
		) {
			choices.push(new App.Events.Result(`在她们与你交合时从两处插入她们`, double));
		}
		App.Events.addResponses(node, choices);

		function work() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你能有今天，可不是靠工作时偷懒。你`);
			if (V.PC.belly < 5000) {
				r.push(`spring`);
			} else if (V.PC.belly < 10000) {
				r.push(`pull yourself`);
			} else {
				r.push(`缓缓挪动你沉重的孕身`);
			}
			r.push(`起床，径直走向你的办公室和办公桌，趁着晨起的第一股精力在做洗漱前先处理一些工作。你的首席女仆和侍妾跟在你身后；${S.HeadGirl.slaveName}竭尽${his}所能跟上，因为看到你的`);

			if (S.HeadGirl.fetish === "pregnancy" && V.PC.belly >= 10000) {
				r.push(`越来越大的孕肚和母亲的摇摆步态`);
			} else if (S.HeadGirl.fetish === "cumslut" && V.PC.balls >= 20) {
				r.push(`你走路时晃动的、负担过重的阴囊`);
			} else if (S.HeadGirl.attrXX > 65 && S.HeadGirl.attrXY > 65 && V.PC.dick !== 0 && (V.PC.boobs >= 650 || V.PC.title === 0 || V.PC.vagina !== -1)) {
				r.push(`dangling penis`);
				if (V.PC.boobs >= 650) {
					r.push(`and bouncing boobs`);
				} else if (V.PC.vagina !== -1) {
					r.push(`以及下面那一点柔软的触感`);
				} else {
					r.push(`在如此女性化的身体上`);
				}
				r.push(`行走时晃动着`);
			} else if (S.HeadGirl.attrXY > 65) {
				if (V.PC.dick !== 0) {
					r.push(`dangling penis`);
				} else if (V.PC.title === 1) {
					r.push(`masculine body nude`);
				} else {
					r.push(`beloved body nude`);
				}
				r.push(`行走时晃动着`);
			} else if (S.HeadGirl.attrXX > 65) {
				if (V.PC.boobs >= 300) {
					if (V.PC.boobs >= 1400) {
						r.push(`从后面看到的巨大乳房`);
					} else {
						r.push(`bare boobs`);
					}
				} else if (V.PC.vagina !== -1 && V.PC.dick === 0) {
					r.push(`bare pussy`);
				} else if (V.PC.vagina !== -1 && V.PC.dick !== 0) {
					r.push(`裸露的阴道在你雄性之下`);
				} else if (V.PC.title === 0) {
					r.push(`feminine body`);
				} else {
					r.push(`beloved body nude`);
				}
				r.push(`行走时晃动着`);
			} else {
				r.push(`你走路时，她裸露的身体在运动中显得格外诱人。`);
			}
			r.push(`是${he}公开享受的事，而${S.Concubine.slaveName}至少试着稍微节制一些。你在书桌前坐下，一眼看清你领地内的局势，而${V.assistant.name}`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`在玻璃桌面上骤然活了过来，变成可怖的生命，双眼闪烁，头发扭动。`);
					break;
				case "shemale":
					r.push(`在玻璃桌面上猛地冒出来，在${heA}等待指示时把${hisA}的鸡巴转得像直升机螺旋桨。`);
					break;
				case "amazon":
					r.push(`似乎砸穿了玻璃桌面，蹲伏落地等待命令。`);
					break;
				case "businesswoman":
					r.push(`出现在玻璃桌面上，端坐在${hisA}自己的椅子上，等待指示。`);
					break;
				case "fairy":
					r.push(`出现在玻璃桌面上，把${hisA}的脸贴在屏幕上。`);
					break;
				case "pregnant fairy":
					r.push(`出现在玻璃桌面上，小心地把${hisA}的脸和肚子贴在屏幕上。`);
					break;
				case "goddess":
					r.push(`在玻璃桌面上闪亮成形，沐浴在母性荣耀的光辉中斜倚着，而${heA}在等待指示。`);
					break;
				case "hypergoddess":
					r.push(`在玻璃桌面上闪亮成形，挪动${hisA}沉重的孕体，好让它稳稳地搁在你的桌上。`);
					break;
				case "loli":
					r.push(`出现在玻璃桌面上，背对着你。${HeA}猛地转过身来，手指还插在${hisA}鼻孔里，随后赶紧把${himselfA}擦掉，假装${heA}什么也没做。`);
					break;
				case "preggololi":
					r.push(`出现在玻璃桌面上，一边心不在焉地抚摸着${hisA}的孕肚，一边等待${heA}的命令。`);
					break;
				case "schoolgirl":
					r.push(`出现在玻璃桌面上，坐在${hisA}自己的椅子里，${hisA}双腿对于这么短的裙子来说张得有点开，正等待指令。`);
					break;
				case "angel":
					r.push(`出现在玻璃桌面上，展开 ${hisA} 的翅膀伸了个懒腰，然后坐下等待指示。`);
					break;
				case "cherub":
				case "imp":
					r.push(`轻轻飞入玻璃桌面上方的视野，悬停在空中等待指令。`);
					break;
				case "incubus":
					r.push(`出现在玻璃桌面上，闲暇地抚摸着 ${hisA} 的勃起，试图引起你的注意。`);
					break;
				case "succubus":
					r.push(`出现在玻璃桌面上，并将${hisA}的胸部压在屏幕上。`);
					break;
				case "witch":
					r.push(`suddenly appears on the glass desktop; ${heA} gasps and covers ${himselfA} when ${heA} realizes ${hisA} clothes didn't teleport with ${himA}.`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`缓慢地凝聚在一起，形成${hisA}惯常的女性身形，随后茫然地站在那里等待指令。`);
					break;
				default:
					r.push(`以发光图标的形态出现在玻璃桌面上，等待指令。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你看着站在书桌对面的${S.HeadGirl.slaveName}，${he}会意，先开了口。${He}请求你允许对奴隶当天的安排做几处最后的临时调整，你则询问了几处小的效率问题，然后才准许${him}继续。与此同时，${S.Concubine.slaveName}跪在你的椅子旁，将${his2}轻放着`);
			if (S.Concubine.bald === 0 && S.Concubine.hLength > 0) {
				r.push(S.Concubine.hColor);
			} else {
				r.push(`smooth`);
			}
			r.push(`头枕在你的膝上，${his2}`);
			if (S.Concubine.dick > 8) {
				r.push(`软弱而巨大的阴茎轻轻靠在你的一个脚踝上。`);
			} else if (S.Concubine.boobs > 10000) {
				r.push(`硕大的乳房为你小腿提供舒适的软垫。`);
			} else if (S.Concubine.weight > 30) {
				r.push(`柔软的身体舒适地贴在你的腿上。`);
			} else if (S.Concubine.belly >= 100000) {
				r.push(`${bellyCon} 的肚子温暖地贴着你的腿。`);
			} else if (S.Concubine.boobs > 1000) {
				r.push(`厚重的胸膛紧贴着你那侧的小腿。`);
			} else {
				r.push(`那一侧，胸部温暖地贴着你的小腿。`);
			}
			r.push(`${He2} places a`);
			if (S.Concubine.muscles > 50) {
				r.push(`strong`);
			} else {
				r.push(`soft`);
			}
			r.push(`手放在你小腿内侧，抱住你的小腿，性感，但更像是陪伴而非性方面的强求。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你的女仆长行完应有的礼节后离开了，随后匆匆赶去确保被重新分配的奴隶们出发。当 ${he} 退下时 ${he}`);
			if (S.HeadGirl.relationship <= -2) {
				r.push(`眼里只有你；${he}`);
			} else if (S.HeadGirl.relationship === -1) {
				r.push(`对${S.Concubine.slaveName}上下打量了一番，${his}的贱妇天性迫使${him}不得不对每个人都做出回应；然后是${he}`);
			} else if (S.HeadGirl.relationshipTarget === V.ConcubineID) {
				if (S.HeadGirl.relationship === 1) {
					r.push(`对 ${his} 朋友 ${S.Concubine.slaveName} 露出微笑；然后 ${he}`);
				} else if (S.HeadGirl.relationship === 2) {
					r.push(`向${his}最好的朋友${S.Concubine.slaveName}微笑并轻轻挥手；然后${he}`);
				} else if (S.HeadGirl.relationship === 3) {
					r.push(`给 ${his} 的性伴侣 ${S.Concubine.slaveName} 一个挑逗的眨眼；然后 ${he}`);
				} else if (S.HeadGirl.relationship === 4) {
					r.push(`${his}向自己的情人${S.Concubine.slaveName}抛了个飞吻；然后${he}`);
				} else {
					r.push(`对着${his} ${wife2} ${S.Concubine.slaveName}用口型说“我爱你”；然后${he}`);
				}
			}
			switch (S.HeadGirl.fetish) {
				case "submissive":
					r.push(`用 ${his} 的牙齿咬住 ${his} 的下唇，并红着脸向你投来性顺从的目光`);
					break;
				case "cumslut":
					if (V.PC.dick !== 0) {
						r.push(`专注于你的阴茎`);
					} else {
						r.push(`直视你的眼睛`);
					}
					r.push(`并色眯眯地舔了舔 ${his} 的嘴唇`);
					break;
				case "humiliation":
					r.push(`向你露点，还娇羞地红了脸`);
					break;
				case "buttslut":
					if (canDoAnal(S.HeadGirl)) { // TODO: do we care about virginity?
						r.push(`阴茎${his}的臀部，将一侧臀部拉开，并朝你方向眨了眨眼，露出${his}的肛门。`);
					} else {
						r.push(`直视你的眼睛，拍了一下${his}的臀部`);
					}
					break;
				case "boobs":
					r.push(`直视着你的眼睛，让${his}的乳房轻轻晃动`);
					break;
				case "pregnancy":
					r.push(`直视你的眼睛，一只手抚过${his} ${belly}的肚子`);
					break;
				case "dom":
					r.push(`欢快而带有性挑逗地朝你眨了眨眼`);
					break;
				case "sadist":
					r.push(`给了你一个意味深长的眼神，如同施虐者之间那样，`);
					break;
				case "masochist":
					r.push(`看着你，轻轻拍了一下${his}自己的屁股`);
					break;
				default:
					r.push(`看着你，让${his}的臀部多摇摆了几分`);
			}
			r.push(`在${his}出门离开时。${he}走后，你的妃嫔从${his2}爱慕地抱着你腿的怀抱中开口说话。${He2}就你的另一个床奴${his2}问了一个小小的审美问题`);
			if (S.Concubine.voice < 2) {
				r.push(`低沉的声音抵着你的膝盖隆隆作响。`);
			} else if (S.Concubine.voice > 2) {
				r.push(`高亢的嗓音贴着你的膝盖哼唱。`);
			} else {
				r.push(`柔美的声音贴着你的膝盖低吟。`);
			}
			r.push(`你和${him2}聊起你理想中床奴的外貌和举止，同时做着其他工作，手指还一边抚弄着`);
			if (S.Concubine.bald === 0 && S.Concubine.hLength > 0) {
				r.push(`穿过你妾室的`);
				if (S.Concubine.hLength < 10) {
					r.push(`short`);
				}
				r.push(`hair.`);
			} else {
				r.push(`沿着你的妾室的`);
				if (S.Concubine.bald === 1) {
					r.push(`bald`);
				} else {
					r.push(`shaved`);
				}
				r.push(`头部。`);
			}
			r.push(`你的女班长自信地协助管理你的奴仆，你的妃子在你工作时尽心安慰，让你整个上午<span class="cash inc">效率异常高</span>。`);
			cashX(5000, "event", S.HeadGirl);

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function tease() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你告诉他们可以继续，先让${S.HeadGirl.slaveName}上，但你掀开被子，轻轻拍了拍你两侧柔软的床垫。他们笑了，爬了上来，先让${S.HeadGirl.slaveName}上，然后${he}设法将${S.HeadGirl.nipples}的乳头拖过你的`);
			if (V.PC.boobs >= 300) {
				r.push(`own bare breasts`);
			} else if (V.PC.title === 0) {
				r.push(`flat chest`);
			} else {
				r.push(`chest`);
			}
			r.push(`as ${he}`);
			if (V.PC.belly >= 10000 || S.HeadGirl.boobs > 10000 || S.HeadGirl.belly >= 5000 || S.HeadGirl.dick > 20 || S.HeadGirl.balls > 20) {
				r.push(`struggles to get`);
			} else {
				r.push(`climbs`);
			}
			r.push(`伏在你上方。一旦 ${he} 位于你的臂弯下，`);
			if (S.HeadGirl.boobs > 25000) {
				r.push(`那${his}乳房的巨大重量压在你的肋骨上，`);
			} else if (S.HeadGirl.belly >= 10000) {
				r.push(`${his} ${belly}腹部那巨大的重量压在你身上，`);
			} else if (S.HeadGirl.dick > 4 && canAchieveErection(S.HeadGirl)) {
				r.push(`这将 ${his} 荒谬的勃起压在你的臀部上，`);
			} else if (S.HeadGirl.dick > 5) {
				r.push(`留下${his}那荒诞的肉棒搁在你的大腿上，`);
			} else if (S.HeadGirl.energy > 95) {
				r.push(`让这个淫娃两腿间炽热的渴望紧贴着你的髋部，格外明显，`);
			} else {
				r.push(`${his}的身体温暖地贴着你，`);
			}
			r.push(`${he} 清了清 ${his} 的嗓子，请求你允许对当天奴隶的工作安排做几处最后的调整。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当 ${he} 这样做时，你正环抱着你的`);
			if (girl === girl2) {
				r.push(`${girl}s`);
			} else {
				r.push(`lovers`);
			}
			r.push(`in your`);
			if (FutureSocieties.isActive('FSPhysicalIdealist')) {
				r.push(`powerful arms.`);
			} else if (V.PC.title === 1) {
				r.push(`dominant grip.`);
			} else {
				r.push(`loving grip.`);
			}
			r.push(`你左手托着首席女奴的臀部，右手托着侍妾的臀部，在 ${S.HeadGirl.slaveName} 说完 ${his} 问题时，你用力捏了捏她们。随着你游走的手滑过，${His} 的声音可爱地拔高`);
			if (S.HeadGirl.butt > 10) {
				r.push(`无边无际的 ${his} 臀部。${He} 勉强说完，却渐渐拖成一声呻吟，那`);
				if (Math.floor(S.HeadGirl.buttImplant / S.HeadGirl.butt) > .60) {
					r.push(`firm`);
				} else {
					r.push(`soft`);
				}
				r.push(`皮肉在你掌下颤动。`);
			} else {
				r.push(`place between ${his}`);
				if (S.HeadGirl.butt > 6) {
					r.push(`huge`);
				} else if (S.HeadGirl.butt > 3) {
					r.push(`healthy`);
				} else {
					r.push(`cute`);
				}
				r.push(`臀部，你慢慢`);
				if (canDoAnal(S.HeadGirl)) {
					r.push(`用一根恶意的手指抵住 ${his}`);
					if (S.HeadGirl.anus > 2) {
						r.push(`loose asspussy.`);
					} else if (S.HeadGirl.butt > 0) {
						r.push(`practiced asshole.`);
					} else {
						r.push(`virgin pucker.`);
					}
					r.push(`${He}勉强完成了，但声音渐渐变成呻吟，温热皱褶的皮肤在挑逗的手指下抽搐。`);
				} else {
					r.push(`沿着${his}贞操装置的边缘描摹。${He}勉强完成，但声音渐渐变成呻吟，${his}的臀部因侵入的手而收紧。`);
				}
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`${S.Concubine.slaveName}对${him}笑了笑，并问出${his2}自己的问题，一个关于你另一个床奴的小小审美问题，但这是你喜欢施展艺术掌控的事情。${His2}的咯咯笑声被打断，因为${he2}必须集中精力把${his2}的话说出口，而你正用两根手指按摩并挑逗${his2}臀部和`);
			if (S.Concubine.vagina > -1) {
				r.push(`${his2} 阴道的开始。`);
			} else if (S.Concubine.scrotum > 0) {
				r.push(`${his2} ballsack.`);
			} else {
				r.push(`${his2}阴茎根部。`);
			}
			r.push(`轮到${S.HeadGirl.slaveName}笑了，${he}笑得低沉沙哑，${his}温热的气息撩人地拂过你的`);
			if (V.PC.boobs >= 300 || V.PC.title === 0) {
				r.push(`hardening nipples.`);
			} else {
				r.push(`pecs.`);
			}
			r.push(Spoken(S.HeadGirl, `"看，这并不容易，"`));
			r.push(`${he}在你的妃妾身上将气息吹拂到你身上。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`不过，当你给他们下达命令时，他们很快便报复了你，将他们熟练的手放在你腿间给你手淫。他们合作地继续与你玩耍，让你享受这种愉悦的感觉`);
			if (V.PC.dick !== 0) {
				r.push(`两只手抚弄着你的茎干，同时`);
				if (V.PC.vagina !== -1) {
					r.push(`另一个按摩着你的花瓣，第四个则将两根手指探入你体内。`);
				} else {
					r.push(`另一个挠着你的系带，第四个按摩着你的睾丸。`);
				}
			} else {
				r.push(`两侧的手按摩着你的花瓣，另一只手则用两根手指深入你体内，第四根手指则刺激着你的阴蒂。`);
			}
			r.push(`他们伸长脖子，雨点般亲吻你的下巴、脖子，`);
			if (V.PC.boobs >= 300) {
				r.push(`breasts, and nipples,`);
			} else if (V.PC.title === 0) {
				r.push(`and nipples,`);
			} else {
				r.push(`and chest,`);
			}
			r.push(`以及在彼此嘴上。你`);
			if (V.PC.belly < 5000) {
				r.push(`spring`);
			} else if (V.PC.belly < 10000) {
				r.push(`pull yourself`);
			} else {
				r.push(`缓缓倾斜你沉重的孕身`);
			}
			r.push(`当你满足后下床，把你的领导们一起拉向淋浴间，而他们<span class="trust inc">信任地蹦跳着跟上来。</span>`);
			S.HeadGirl.trust += 4;
			S.Concubine.trust += 4;
			seX(S.HeadGirl, "oral", S.Concubine, "oral");

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function double() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你坐起身，命令 ${S.HeadGirl.slaveName} 上床，躺在 ${his} 背上，而当 ${he} 的`);
			if (S.HeadGirl.energy > 95) {
				r.push(`eagerly obeying,`);
			} else {
				r.push(`obediently getting situated,`);
			}
			r.push(`你让${S.Concubine.slaveName}用反向女上位骑乘${him}。${He2}跨坐在你的首席女奴身上，`);
			if (S.Concubine.butt > 6) {
				r.push(`用${his2}只手扶住${his2}硕大的臀部。`);
			} else if (S.Concubine.belly >= 10000) {
				r.push(`确保${his2} ${bellyCon}的腹部处于舒适的位置。`);
			} else if (S.Concubine.boobs > 4000) {
				r.push(`让${his2}丰满的乳房美味地摇摆。`);
			} else {
				r.push(`小心地把${his2}的双腿跨放在${S.HeadGirl.slaveName}的髋部两侧。`);
			}
			r.push(`你在${S.Concubine.slaveName}的嘴上印下一个热吻，把${him2}向后压去`);
			if (S.HeadGirl.belly >= 10000) {
				r.push(`进入${S.HeadGirl.slaveName}紧绷的腹部`);
			}
			r.push(`当你调整姿势就位${(V.PC.dick === 0) ? " 并戴上穿戴式假阳具，因为这里空间不够，没法做磨豆腐" : ""}。`);
			if (canDo.vaginal.conc) {
				/* this is up here to give the PC priority on pregnancy */
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(S.Concubine, 10, 0, V.PC);
				}
				seX(S.Concubine, "vaginal", V.PC);
				r.push(`${He2}贴着你呻吟，${he2}感觉你在抚摩`);
				if (V.PC.dick === 0) {
					r.push(`阴茎那凉凉的龟头`);
				} else {
					r.push(`your cockhead`);
				}
				r.push(`along ${his2}`);
				if (S.Concubine.labia > 0) {
					r.push(`generous`);
				}
				r.push(`阴唇，然后将其插入${him2}。${S.HeadGirl.slaveName}明白了意思，`);
				if (canPenetrate(S.HeadGirl)) {
					if (canDo.anal.conc) {
						if (S.HeadGirl.dick - S.Concubine.anus > 2) {
							r.push(`轻轻推着${his}的阴茎，往${S.Concubine.slaveName}的屁股里插，因为${he}知道你的妾室的肛门会因为${his}那根粗大的阴茎而有些紧。`);
						} else if (S.HeadGirl.dick - S.Concubine.anus > 0) {
							r.push(`推 ${his} 的鸡巴进 ${S.Concubine.slaveName} 的屁股，因为 ${he} 知道你的妾室能轻松地接受 ${his} 的 dick。`);
						} else {
							r.push(`把${his}的阴茎往${S.Concubine.slaveName}的屁股里顶，因为${he}知道你的妾室能轻松地接受${his}的阴茎。`);
						}
						if (V.PC.dick !== 0) {
							r.push(`你能感受到穿透${S.Concubine.slaveName}阴道壁的感觉，令人难以置信。`);
						}
						tryKnockMeUp(S.Concubine, 10, 1, S.HeadGirl);
						seX(S.Concubine, "anal", V.PC);
						seX(S.Concubine, "anal", S.HeadGirl);
					} else {
						r.push(`轻轻将${his}的阴茎靠在你身边。`);
						if (V.PC.dick !== 0) {
							r.push(`在 ${S.Concubine.slaveName} 的阴道中增加的摩擦感令人难以置信。`);
						}
						seX(S.Concubine, "vaginal", V.PC);
						seX(S.Concubine, "vaginal", S.HeadGirl);
						tryKnockMeUp(S.Concubine, 10, 0, S.HeadGirl);
					}
				} else {
					r.push(`一只手向下滑去并`);
					if (canDo.anal.conc) {
						if (S.Concubine.anus > 3) {
							r.push(`用拳头塞进${S.Concubine.slaveName}松弛的屁股，因为要填满你妃子那大张的屁眼就得这样。`);
						} else if (S.Concubine.anus === 3) {
							r.push(`开始用三根手指fuck ${S.Concubine.slaveName} 的柔软肛门。`);
						} else if (S.Concubine.anus === 2) {
							r.push(`开始用两个手指fuck ${S.Concubine.slaveName}的asspussy。`);
						} else {
							r.push(`开始用手指fuck ${S.Concubine.slaveName}紧致的小肛门。`);
						}
						if (V.PC.dick !== 0) {
							r.push(`你能感受到穿透${S.Concubine.slaveName}阴道壁的感觉，令人难以置信。`);
						}
						seX(S.Concubine, "anal", V.PC);
					} else {
						r.push(`轻轻地将几根手指从你旁边探入。`);
						if (V.PC.dick !== 0) {
							r.push(`在${S.Concubine.slaveName}的阴道中增加的快感令人难以置信。`);
						}
						seX(S.Concubine, "vaginal", V.PC);
					}
				}
			} else {
				/* this is up here to give the PC priority on pregnancy */
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(S.Concubine, 10, 1, V.PC);
				}
				seX(S.Concubine, "anal", V.PC);
				seX(S.Concubine, "anal", S.HeadGirl);
				r.push(`明白了，${S.HeadGirl.slaveName}`);
				if (canPenetrate(S.HeadGirl)) {
					if (S.HeadGirl.dick - S.Concubine.anus > 2) {
						r.push(`轻轻推着${his}的阴茎，往${S.Concubine.slaveName}的屁股里插，因为${he}知道你的妾室的肛门会因为${his}那根粗大的阴茎而有些紧。`);
					} else if (S.HeadGirl.dick - S.Concubine.anus > 0) {
						r.push(`推 ${his} 的鸡巴进 ${S.Concubine.slaveName} 的屁股，因为 ${he} 知道你的妾室能轻松地接受 ${his} 的 dick。`);
					} else {
						r.push(`把${his}的阴茎往${S.Concubine.slaveName}的屁股里顶，因为${he}知道你的妾室能轻松地接受${his}的阴茎。`);
					}
					r.push(`然后${he}抓住${S.Concubine.slaveName}`);
					if (!hasAnyLegs(S.Concubine)) {
						r.push(`by the stumps`);
					} else {
						r.push(`在${hasBothLegs(S.Concubine) ? "knees" : "knee"}后面`);
					}
					r.push(`and spreads ${his2}`);
					if (hasBothLegs(S.Concubine)) {
						r.push(`legs`);
					} else {
						r.push(`cheeks`);
					}
					r.push(`尽量伸到极限，同时转动 ${his2} 的臀部，让 ${him2} 摆好位置，好让另一根阴茎插入屁股。`);
					tryKnockMeUp(S.Concubine, 10, 1, S.HeadGirl);
				} else {
					r.push(`一只手向下滑去并`);
					if (S.Concubine.anus > 3) {
						r.push(`用拳头塞进${S.Concubine.slaveName}松弛的屁股，因为要填满你妃子那大张的屁眼就得这样。`);
					} else if (S.Concubine.anus === 3) {
						r.push(`开始用三根手指fuck ${S.Concubine.slaveName} 的柔软肛门。`);
					} else if (S.Concubine.anus === 2) {
						r.push(`开始用两个手指fuck ${S.Concubine.slaveName}的asspussy。`);
					} else {
						r.push(`开始用手指fuck ${S.Concubine.slaveName}紧致的小肛门。`);
					}
					r.push(`然后，${he}用${his}另一只手抓住${S.Concubine.slaveName}的膝后，并转动${his2}的臀部，将${him2}调整到便于进一步肛交插入的位置。`);
				}
				r.push(`你的妃子颤抖着呻吟，${his2}括约肌容纳着`);
				if (V.PC.dick !== 0) {
					r.push(`your cock,`);
				} else {
					r.push(`the strap-on,`);
				}
				r.push(`too.`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你开始操${him2}，然后问${him2}${he2}需要你做什么。可怜的${girl2}必须努力集中注意力，在感官的瀑布中想起${he2}为什么在这里，但${he2}最终做到了，喘着气问了一个关于你另一个床奴的小小审美问题。你给${him2}${his2}答案，并让${him2}复述一遍。当你满意时，你抓住${his2}`);
			if (!hasAnyLegs(S.Concubine)) {
				r.push(`hips`);
			} else {
				r.push(hasBothLegs(S.Concubine) ? `ankles` : `ankle`);
			}
			r.push(`并把它们拉起来，将${him2}从你的`);
			if (V.PC.dick !== 0) {
				r.push(`pole`);
			} else {
				r.push(`strap-on`);
			}
			r.push(`以及${S.HeadGirl.slaveName}的`);
			if (canPenetrate(S.HeadGirl)) {
				r.push(`dick`);
			} else {
				r.push(`penetrating fingers`);
			}
			r.push(`带着诱人的淫秽声音。在欣赏到 ${his2} 被好好地操了一番的景象之后`);
			if (canDo.anal.conc && canDo.vaginal.conc) {
				r.push(`holes,`);
			} else {
				r.push(`hole,`);
			}
			r.push(`你把${his2}的屁股甩过来放到床上，落下去时${him2}被压得哼了一声。接着你抓住你的首席女孩，把${him}猛地拉向你，亲吻这个咯咯笑的奴隶，抓住${his}`);
			if (S.HeadGirl.hips > 2) {
				r.push(`breeding`);
			} else if (S.HeadGirl.weight > 95) {
				r.push(`padded`);
			} else if (S.HeadGirl.weight > 10) {
				r.push(`plush`);
			} else if (S.HeadGirl.hips > 1) {
				r.push(`broad`);
			} else if (S.HeadGirl.hips >= 0) {
				r.push(`curvy`);
			} else {
				r.push(`trim`);
			}
			r.push(`臀部并把${him}抬到${S.Concubine.slaveName}腿上。${He}抓住`);
			if (canDo.vaginal.HG) {
				if (canDo.vaginal.conc) {
					if (canDo.anal.HG) {
						r.push(`${his} 自己的双重冲击，阴道和肛门，`);
					} else {
						r.push(`${his} 自己的双倍冲击，`);
					}
				} else {
					if (canDo.anal.HG) {
						r.push(`选择双重穿透，因为与你的妾侍${he}不同，它有两个下部的性器官，`);
					} else {
						r.push(`${his} 自己的双倍冲击，`);
					}
				}
			} else {
				if (canDo.vaginal.HG) {
					r.push(`双肛交，因为不像你的侍妾`);
					if (S.HeadGirl.vagina === -1) {
						r.push(`${he}只有一个下部的性孔,`);
					} else {
						r.push(`${his} 肉体是禁区，`);
					}
				} else {
					r.push(`${his} 自己的双重肛交打击，`);
				}
			}
			r.push(`同时轮到${his}接受指示。${He}设法请求你允许对当天奴隶的任务安排做几处最后的调整。就这样给出了领导指示后，你跳起来去冲澡，勾了勾手指示意他们跟上。他们<span class="devotion inc">顺从地跟在你身后，</span>有些酸痛，他们的穴里滴着`);
			if (S.HeadGirl.vagina > -1 || S.Concubine.vagina > -1) {
				if (V.PC.balls > 0 || S.HeadGirl.balls > 0 || S.Concubine.balls > 0) {
					r.push(`精液、阴道分泌物和润滑剂。`);
				} else {
					r.push(`pussyjuice and lube.`);
				}
			} else {
				if (V.PC.balls > 0 || S.HeadGirl.balls > 0 || S.Concubine.balls > 0) {
					r.push(`cum and lube.`);
				} else {
					r.push(`lube.`);
				}
			}
			S.HeadGirl.devotion += 4;
			S.Concubine.devotion += 4;
			/* sex count cleanup for S.HeadGirl since the above block is not pretty */
			if (canDo.vaginal.HG) {
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(S.HeadGirl, 10, 0, V.PC);
				}
				seX(S.HeadGirl, "vaginal", V.PC);
				if (canPenetrate(S.Concubine)) {
					if (canDo.anal.HG) {
						tryKnockMeUp(S.HeadGirl, 10, 1, S.Concubine);
						seX(S.HeadGirl, "anal", S.Concubine);
					} else {
						tryKnockMeUp(S.HeadGirl, 10, 0, S.Concubine);
						seX(S.HeadGirl, "vaginal", S.Concubine);
					}
				} else {
					if (canDo.anal.HG) {
						seX(S.HeadGirl, "anal", V.PC);
					}
				}
			} else {
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(S.HeadGirl, 10, 1, V.PC);
				}
				seX(S.HeadGirl, "anal", V.PC);
				if (canPenetrate(S.Concubine)) {
					seX(S.HeadGirl, "anal", S.Concubine);
					tryKnockMeUp(S.HeadGirl, 10, 1, S.Concubine);
				}
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
