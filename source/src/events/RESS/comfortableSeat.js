App.Events.RESSComfortableSeat = class RESSComfortableSeat extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.belly < 5000,
			() => V.PC.balls < 10
		];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				hasAnyArms,
				canSee,
				s => s.trust > 20,
				s => s.devotion > 20,
				s => s.energy > 40,
				s => s.belly < 300000
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {say, title: Master} = getEnunciation(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const dickSize = eventSlave.dick > 4 ? "big" : (eventSlave.dick > 2 ? "" : "tiny");
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let t = [];

		t.push("你的顶层公寓里各处都巧妙地摆放着结实的皮椅。无论你在哪儿碰见你的奴隶，都能顺手把她们按在椅子上，而且坐着也舒服。此刻你正坐在其中一张上，用平板处理一些把你绊在办公室外、又不值得专程回去处理的公务。你工作时，奴隶们在你这座临时王座旁走动，大多");
		if (V.averageTrust > 50) {
			t.push("热情地向你打招呼");
		} else if (V.averageTrust > 20) {
			t.push("得体地向你打招呼");
		} else if (V.averageTrust > -20) {
			t.push("尽力得体地迎接你");
		} else if (V.averageTrust > -50) {
			t.push("恐惧地向你打招呼");
		} else {
			t.push("在恐惧中挣扎着向你打招呼");
		}
		t.push("当他们经过时。你正忙着，很少对他们多看一眼。");
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`然而，当${he}经过时，其中一个放慢了脚步。你抬头一看，发现那是`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "."));
		if (canTalk(eventSlave)) {
			if (eventSlave.belly >= 1500) {
				t.push(`“嗨，${Master}，”${he} ${say}s调情地用手抚过${his} ${belly} ${eventSlave.bellyPreg > 0 ? "pregnancy" : "belly"}。`);
			} else {
				t.push(`“嗨，${Master}，”${he} ${say}s 娇媚地说。`);
			}
			t.push(Spoken(eventSlave, `“那看起来像是一个非常舒服的座位。我能坐下来让${eventSlave.belly >= 10000 ? "my tired legs" : ""}休息一会儿吗？”`));
		} else {
			t.push(`${He}规规矩矩地向你问好，但${his}的举止中多了几分调情意味，并问${he}能否坐下休息`);
			if (eventSlave.belly >= 10000) {
				t.push(`${his} ${eventSlave.bellyPreg > 0 ? "gravid" : belly} 庞大体量`);
			}
			t.push("在舒适的座位上待一小会儿。");
		}
		t.push(`${He}指的不是你身旁的柔软皮革坐垫：${he}指的是你的裆部。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`你赤裸着，这是由于${V.ConcubineID !== 0 && V.ConcubineID !== eventSlave.ID ? `recent activities involving ${contextualIntro(V.PC, S.Concubine)}` : "最近的无关活动"}. ${PC.dick !== 0 ? "你那硕大的鸡巴已经硬了四分之三," : "赤裸着，也就是说，除了你刚刚用过还没摘下的穿戴式假阳具外，全身一丝不挂,"} 和 ${eventSlave.slaveName} 正指着它。${He} 明白 ${he} 在问什么，并给了 ${his}`);
		if (eventSlave.hips > 0) {
			t.push("broad");
		} else if (eventSlave.hips > -1) {
			t.push("trim");
		} else {
			t.push("narrow");
		}
		t.push("臀部微微扭动，让这一点更加明显。");
		if (eventSlave.chastityPenis === 1) {
			t.push(`${His} 可怜的阴茎明显被 ${he} 戴着的紧身贞操带勒得紧绷。`);
		} else if (canAchieveErection(eventSlave)) {
			t.push(`${His} ${dickSize}的阴茎硬邦邦地挺出来，有一滴前液${eventSlave.foreskin === 0 ? "在其光滑的顶端形成" : `escaping from ${his} foreskin`}.`);
		} else if (eventSlave.dick > 0) {
			t.push(`${His}的${dickSize}鸡巴一如既往地软着，但有一缕前列腺液牵在${eventSlave.foreskin === 0 ? "its smooth tip" : "完全覆盖住顶端的柔软包皮"}与${his}的大腿内侧之间。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${His} ${eventSlave.clit > 1 ? "formidable" : "big"}的阴蒂明显勃起。 ${eventSlave.piercing.genitals.weight > 1 ? `${His} 相当大的阴蒂穿刺饰物从不让阴蒂包皮完全遮住它 ${his} 婊子按钮，但现在完全缩回去了,` : `${His} 娇嫩的阴蒂包皮已被向后推开，由 ${his} female erection,`} leaving ${him} proudly aroused.`);
		} else if (eventSlave.labia > 0) {
			t.push(`${His} ${eventSlave.labia > 1 ? "dangling" : "thick"} 的阴唇明显肿胀，泛红并愈发挺立，随着血液涌向 ${his} 的女性生殖器。`);
		} else if (eventSlave.vagina === -1) {
			t.push(`自从 ${he} 的正面毫无特征，${he} 向一侧微微转了半圈，清楚地表明 ${his} 的屁股和阴道需要被狠狠地操弄。`);
		} else {
			t.push(`${He} 阴部形状优美，阴唇整齐，阴蒂端庄，但略微有些泛红。`);
		}
		t.push(`${(eventSlave.vaginaLube > 0 && eventSlave.vagina > -1) ? `${His} 湿润的骚屄已经在为你大量分泌润滑，把 ${his} labia with female arousal.` : ""} The slutty ${desc} wants it badly.`);

		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}做${he}想做的事`, permit),
			new App.Events.Result(`在你工作时让 ${him} 为你服务`, service),
			new App.Events.Result(`驾驶 ${him} 去打发走，以便打断你的工作`, spank)
		]);

		function permit() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你告诉 ${him} 如果 ${he} 想要的话就坐下来。${He} 好奇地看着你，${eventSlave.intelligence + eventSlave.intelligenceImplant < -15 ? `${his} 迟钝的心智慢慢` : ""} realizing that you're letting ${him}选择要做什么。${canTalk(eventSlave) ? `"Oh, thank you, ${Master}," ${he} ${say}s,` : `${He} gestures ${his} thanks,`} 然后做出一副正在决定的样子。 ${He} ${eventSlave.intelligence + eventSlave.intelligenceImplant < -15 ? "doesn't have to pretend" : "cheekily pretends"} 装成一个没脑子的傻妞，琢磨着怎么 ${he}想要接近一个fuck，弹跳着`);
			if ((eventSlave.boobsImplant / eventSlave.boobs) >= 0.60) {
				t.push(`${his} 假乳房稍微隆起一点，`);
			} else if (eventSlave.boobs > 4000) {
				t.push(`${his} 巨大的乳房沉重地垂下，`);
			} else if (eventSlave.boobs > 1000) {
				t.push(`${his} 丰满的乳房稍微隆起一点，`);
			} else if (eventSlave.boobs > 300) {
				t.push(`${his} 乳房稍微隆起一点，`);
			} else {
				t.push(`紧随${his}之后，`);
			}
			if (eventSlave.belly >= 5000) {
				t.push(`摇摆着${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					t.push("孕肚");
				} else if (eventSlave.bellyImplant >= 3000) {
					t.push("植入物填充的腹部");
				} else {
					t.push(`${eventSlave.inflationType}填充的腹部`);
				}
				t.push("左右摇摆地诱惑");
			} else {
				t.push(`诱惑地左右扭动 ${his} 的臀部`);
			}
			t.push(`并把一根手指放在 ${his} 微启的嘴唇上，而 ${he} 低头盯着你的 ${PC.dick !== 0 ? "stiff prick" : "strap-on"}。`);
			App.Events.addParagraph(frag, t);
			t = [];

			if (eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE) {
				t.push(`终于做出${his}决定，${he}`);
				switch (eventSlave.fetish) {
					case "submissive":
						t.push(`转过身，小心地将${himself}安置在${PC.dick !== 0 ? "your cock" : "the phallus"}上，`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`任由${his}的重量将它滑入${his}湿润的阴道中。`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`letting ${his}重量推它上去${his} 混蛋。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`把它放在...${his} 大腿。`);
						}
						t.push(`${He}不太习惯在上面，但 ${he} uses ${himself}以尽可能顺从的方式为你服务${he} 能。${He}支付${his}完全不注意自己的愉悦，`);
						break;
					case "cumslut":
						t.push(`蹲下身，与你面对面 ${PC.dick !== 0 ? "your cock" : "the phallus"}.`);
						if (canTalk(eventSlave)) {
							t.push(
								Spoken(eventSlave, `"${Master}，我改变了关于坐下的主意，"`),
								`${he} ${say}s,`
							);
						} else {
							t.push(`${He} 的手势让 ${he} 改变了 ${his} 坐下的主意，`);
						}
						t.push(`并舔着${his}的嘴唇，显得非常淫荡。然后${he}给${PC.dick !== 0 ? "you" : "the phallus"}一个充满激情的口交，愉快地哼着、舔着。${He} ${PC.dick !== 0 ? "swallows your load hungrily" : "在你的允许下帮你解开束具，还为你口交"}，`);
						seX(eventSlave, "oral", PC, "penetrative");
						break;
					case "humiliation":
						t.push(`转过身来，坐在${PC.dick !== 0 ? "your cock" : "the phallus"}上，向后靠在你身上，确保所有经过的其他奴隶都能看到`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`其中穿透${his}的阴道。`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`它插在${his}的臀部里。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`它在${him}的腿之间亲密地摩擦着${his}。`);
						}
						t.push(`${He}因他们的外表而感到兴奋，`);
						break;
					case "buttslut":
						if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`转过身来，因快感而颤抖，同时 ${he}手柄${his}肛门括约肌围绕着...${PC.dick !== 0 ? "your cock" : "the phallus"}. ${He}快乐地在上面弹跳，扩开${his} 自己的屁股，`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`转过身来，因快感而颤抖，同时 ${he} feels ${PC.dick !== 0 ? "your cock" : "the phallus"} 脚趾之间 ${his} 臀部之间。 ${He} 摩擦着它，很高兴与你分享 ${his} 臀部与你，`);
						}
						break;
					case "boobs":
						t.push(`蹲下，将 ${PC.dick !== 0 ? "your cock" : "the phallus"} 放置在…`);
						if (eventSlave.boobs > 4000) {
							t.push(`在两者之间形成的虚拟的洞中 ${his} 乳房，它们如此巨大，彼此挤靠在一起。`);
						} else if (eventSlave.boobs > 1000) {
							t.push(`在 ${his} 胸部之间的山谷中。`);
						} else if (eventSlave.boobs > 300) {
							t.push(`between ${his} 乳房。`);
						} else {
							t.push(`抵在 ${his} 乳头之一上。`);
						}
						if (canTalk(eventSlave)) {
							t.push(
								Spoken(eventSlave, `"${Master}，我改变了关于坐下的主意，"`),
								`${he} ${say}s,`
							);
						} else {
							t.push(`${He} 的手势让 ${he} 改变了 ${his} 坐下的主意，`);
						}
						t.push(`并开始给你做乳交。 ${He} 喜欢乳房的互动，`);

						seX(eventSlave, "mammary", PC, "penetrative");
						break;
					case "pregnancy":
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`转过身，深情地将${his}的阴道缓缓降到你的身上。`);
							if (PC.dick !== 0) {
								if (eventSlave.pregKnown === 1) {
									t.push(`${He}已经怀孕了，所以这并不直接满足 ${his} 怀孕癖好，但怀孕时被操几乎和……一样好 ${he} 表现出担忧。`);
								} else if (canGetPregnant(eventSlave, !fertKnown(eventSlave))) {
									t.push(`这可能是${he}怀孕的时刻，${he}因期待而颤抖。`);
								} else {
									t.push(`${He} 知道 ${he} 不能生育，但 ${he} 很擅长幻想。`);
								}
							} else {
								t.push(`你的穿戴式假阳具也许不能让任何人受孕，但 ${he} 很擅长幻想。`);
							}
							t.push(`${He} 饥饿地骑在你身上，`);

							t.push(VCheck.Vaginal(eventSlave, 1));
							if (canPenetrate(PC)) {
								tryKnockMeUp(eventSlave, 40, 0, V.PC);
							}
						} else {
							t.push(`转过身，小心地将 ${himself} 坐在 ${PC.dick !== 0 ? "your cock" : "the phallus"} 上，放在 ${his} 大腿之间。${He} 温柔地骑着你，`);
						}
						break;
					case "dom":
						t.push(`转过身，直接坐在 ${PC.dick !== 0 ? "your cock" : "the phallus"} 上，急切地`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`将其插入 ${his} 的阴道中。`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`把它塞进 ${his} 臀部。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`挤压在 ${his} 的大腿之间。`);
						}
						t.push(`${He} 喜欢在上边，即使 ${he} 才是被操的那个人。 ${He} 高兴地骑在你身上，`);
						break;
					case "sadist":
						t.push(`转过身，犹豫地坐在${PC.dick !== 0 ? "your cock" : "the phallus"}上，让`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`它滑入 ${his} 的阴道中。`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`它滑上 ${his} 的臀部。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`它滑入 ${his} 的大腿之间。`);
						}
						t.push(`${He} 倾向于粗暴，但退而求其次只做指导 ${he} 逐渐适应了。 ${He}小心翼翼地骑着你，`);
						break;
					case "masochist":
						t.push(`转过身，小心地将${himself}安置在${PC.dick !== 0 ? "your cock" : "the phallus"}上，`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`letting ${his}重量滑动着放了进去 ${his} 湿漉漉的阴部以一个不舒服的角度。`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`letting ${his} weight push it up ${his} 肛门被摆成不舒服的角度。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`putting it between ${his} 大腿被摆成不舒服的角度。`);
						}
						t.push(`${He} does ${his} 最好在取悦你的同时，让性爱尽可能不愉快 ${he}用于 ${himself}. ${He} 密切关注你的舒适度，而非 ${his}自己的，`);
						break;
				}
				t.push(`在你完成之后，${PC.dick !== 0 ? "cum" : "climaxed"}, ${he} <span class="mediumaquamarine">感激地感谢你，</span>开心地 ${he}'仍不时被允许与你做出性感的选择。`);
			} else {
				t.push(`${eventSlave.fetishKnown === 1 ? `${He} 实在想不出该如何调整局面以适应 ${his} own preferred approach to sex` : `${He} isn't well versed in how ${his} 自己的性需求或许能融入这种情况`}, so ${he}就像一个好 ${girl}. ${He}转过身坐在${PC.dick !== 0 ? "your cock" : "the phallus"},`);
				if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					t.push(`蹲下，让${his}的屄在它上面上下弹动套弄。`);
					t.push(VCheck.Vaginal(eventSlave, 1));
				} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					t.push(`蹲下，让${his}的肛门在它上面上下弹动。`);
					t.push(VCheck.Anal(eventSlave, 1));
				} else {
					t.push(`把它放到${his}的大腿之间进行股间性交，因为${his} ${eventSlave.vagina > -1 ? "holes aren't" : "hole isn't"}合适。`);
				}
				t.push(`当 ${he}'s gotten you off, ${he} <span class="mediumaquamarine">thanks you trustingly.</span> 尽管 ${he} 没能想出该如何安排就座 ${himself}以一种非常令人满意且性感的方式，${he}'s glad you gave ${him} 某个机构。`);
			}
			App.Events.addParagraph(frag, t);

			eventSlave.trust += 5;

			t = []; /* need to clear the array before returning in this case because otherwise weird things happen */
			return [frag];
		}

		function service() {
			t = [];

			t.push(`你命令 ${him} 以坐于你的 ${PC.dick !== 0 ? "dick" : "strap-on"} 和你好好道别 ${girl}, 但不想在你工作时打扰你。 ${He}`);
			if (canTalk(eventSlave)) {
				t.push(`立刻闭上嘴，`);
			} else {
				t.push(`服从地放下 ${his} ${hasBothArms(eventSlave) ? `hands to ${his} sides and stops communicating with them` : `hand to ${his} side and stops communicating with it`},`);
			}
			t.push(`并小心地接近你。与此同时，你回到自己的平板，完全忽略了${him}。${He}小心翼翼地跨坐在你的腿上，将${his}的私密部位正对着……的龟头上方`);
			if (eventSlave.belly >= 5000) {
				t.push(`${PC.dick !== 0 ? "your erection" : "the phallus"}, 同时小心翼翼地尽量不用……撞到你 ${his} ${eventSlave.bellyPreg >= 3000 ? "pregnancy" : "belly"}.`);
			} else {
				t.push(`${PC.dick !== 0 ? "your erection" : "the phallus"}.`);
			}
			t.push(`认定${he}不该用${his} ${hasBothArms(eventSlave) ? "hands" : "hand"}来引导它，${he}缓缓降下${himself}，`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(`当${he}感到它的龟头撑开${his}的阴唇、随后滑入${him}里面时，呼吸急促了些。`);
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(`呼出一口气，放松下来，随着 ${he} 感受到它的头部穿过 ${his} 的括约肌，然后一直向上 ${his} 的臀部。`);
				t.push(VCheck.Anal(eventSlave, 1));
			} else {
				t.push(`把它安置在${his}的大腿之间，因为这是${he}目前最好的选择。`);
			}
			t.push(`${eventSlave.belly >= 5000 ? `Before starting to pleasure you, ${he} notices there is no way ${he} can move with ${his} 圆润的腰腹凸出得如此明显。 ${He} 小心地转过身，感觉到你的瞪视落在 ${his} back at ${his} mistake.` : ""} 仍然蹲在你身上，${he} 开始上下移动，榨取着 ${PC.dick !== 0 ? "your penis" : "the strap-on"}。随着 ${he} 逐渐深入，${he} 让 ${his} 的臀部碰了你一下，只有一次，但你发出了一声不悦的非语言声音，让 ${him} 知道不要像这样打扰你的工作。意识到 ${he} 需要扮演人类性玩具，${he}`);
			if (eventSlave.butt > 12) {
				t.push(`抓住 ${his} 硕大的臀部，并发现没有办法 ${he} 可以避免大片丰腴的肉体将你的大腿整个裹住。`);
			} else if (eventSlave.butt > 5) {
				t.push(`抓起${his}巨大的臀部并将它们掰开，正做着${his}最好让她们别碍事。`);
			} else if (eventSlave.butt > 2) {
				t.push(`抓住${his}健康的臀瓣，并将它们尽可能分开，同时${his}最好让她们别碍事。`);
			} else {
				t.push(`使用${his}的双臂保持平衡，因为${his}可爱的屁股自己就能让开，不需要用手掰开。`);
			}
			if (eventSlave.belly >= 10000) {
				t.push(`你分开双腿，换了个更舒服的姿势，悄悄手下留情，因为${he}不可能继续 ${his} ${eventSlave.bellyPreg >= 3000 ? "full-term" : belly} 要不然就从你肚子上滚开。`);
			}
			t.push(`${He} 上下起伏，完全不碰你就能让你达到高潮${PC.dick !== 0 ? `, 除了你的阴茎与……内部之间的接触之外 ${his} body, of course` : ""}.`);
			if (eventSlave.energy > 80) {
				t.push(`${He} 性欲如此旺盛，以至于即使是这样毫无生育可能的性交也能带来 ${him} 到高潮。`);
			} else if (!App.Utils.hasNonassignmentSex(eventSlave)) {
				t.push(`${He} 遵守关于高潮的规则，作为……的一部分并未达到高潮 ${his} 任务最近，所以 ${he} 尽管性交毫无生育可能，仍达到了高潮。`);
			} else {
				t.push(`${He} 没有达到高潮，恰当地服侍你，并对……表现出应有的漠视 ${his} 自己的愉悦。`);
			}
			t.push(`当 ${he} 完成后，${he} 作出完美的退场，<span class="hotpink"> 像被动的性爱对象一样悄然离去 ${he} 是。</span>`);

			eventSlave.devotion += 5;
			return t;
		}

		function spank() {
			t = [];

			t.push(`你命令 ${him} 转身，向你展示 ${his} 的臀部。${He} 急切地服从，转了个身，让你面对面地对着 ${his}`);
			if (eventSlave.butt > 12) {
				t.push("充满视野的臀部。");
			} else if (eventSlave.butt > 5) {
				t.push("怪物般的屁股。");
			} else if (eventSlave.butt > 2) {
				t.push("女性的臀部。");
			} else {
				t.push("可爱的小屁股。");
			}
			t.push(`${He} 期待着一些性感的东西，而 ${he} 却搞错了。你给了 ${his} 右边的臀部一个火辣的、开掌的抽打。这太出乎意料了，以至于 ${he} 惊讶地跳了一下，向前迈了一步，立刻哭了起来。知道 ${he} 必须接受你认为 ${he} 应得的一切，${he} 向后退了一步，回到你身边，重新进入范围之内。`);
			if (canTalk(eventSlave)) {
				t.push(
					`${Master}, 我对不起了，`,
					`${he} 哭泣。`,
					`"我、我不明白。我做、做了什么？"`
				);
			} else {
				t.push(`${He} 颤抖着比划出一个问题，恳求知道 ${he} 做了什么。`);
			}
			t.push(`你告诉 ${him} 以免在你工作时打扰你，晒黑 ${his} 恶狠狠地打屁股，先打一边臀部，再打另一边。 ${He} 站在那里接受 ${his} 的毒打，哭泣，更多是因为 <span class="gold"> 苦涩的失望，${he} 不被允许像那样接近你</span>。`);

			eventSlave.trust -= 5;
			return t;
		}
	}
};
