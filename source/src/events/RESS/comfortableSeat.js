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
			t.push("greeting you cheerfully");
		} else if (V.averageTrust > 20) {
			t.push("greeting you properly");
		} else if (V.averageTrust > -20) {
			t.push("尽力得体地迎接你");
		} else if (V.averageTrust > -50) {
			t.push("greeting you fearfully");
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
			t.push(`${His} ${eventSlave.labia > 1 ? "dangling" : "thick"} 阴唇明显肿胀，泛红并愈发挺立，随着血液涌向 ${his} womanhood.`);
		} else if (eventSlave.vagina === -1) {
			t.push(`自从 ${he}'s featureless in front, ${he} 向一侧微微转了半圈，清楚地表明 ${his} asspussy needs fucking.`);
		} else {
			t.push(`${He} 阴部形状优美，阴唇整齐，阴蒂端庄，但略微有些泛红。`);
		}
		t.push(`${(eventSlave.vaginaLube > 0 && eventSlave.vagina > -1) ? `${His} 湿润的骚屄已经在为你大量分泌润滑，把 ${his} labia with female arousal.` : ""} The slutty ${desc} wants it badly.`);

		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result(`Let ${him} do what ${he} wants`, permit),
			new App.Events.Result(`在你工作时让 ${him} 为你服务`, service),
			new App.Events.Result(`Drive ${him} 打发走，以便打断你的工作`, spank)
		]);

		function permit() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你告诉 ${him} to sit down if ${he}'d like to. ${He} looks at you quizzically, ${eventSlave.intelligence + eventSlave.intelligenceImplant < -15 ? `${his} 迟钝的心智慢慢` : ""} realizing that you're letting ${him} choose what to do. ${canTalk(eventSlave) ? `"Oh, thank you, ${Master}," ${he} ${say}s,` : `${He} gestures ${his} thanks,`} 然后做出一副正在决定的样子。 ${He} ${eventSlave.intelligence + eventSlave.intelligenceImplant < -15 ? "doesn't have to pretend" : "cheekily pretends"} 装成一个没脑子的傻妞，琢磨着怎么 ${he} wants to approach a fuck, bouncing`);
			if ((eventSlave.boobsImplant / eventSlave.boobs) >= 0.60) {
				t.push(`${his} fake tits a little,`);
			} else if (eventSlave.boobs > 4000) {
				t.push(`${his} monstrous udders heavily,`);
			} else if (eventSlave.boobs > 1000) {
				t.push(`${his} heavy breasts a little,`);
			} else if (eventSlave.boobs > 300) {
				t.push(`${his} boobs a little,`);
			} else {
				t.push(`on ${his} heels,`);
			}
			if (eventSlave.belly >= 5000) {
				t.push(`rocking ${his}`);
				if (eventSlave.bellyPreg >= 3000) {
					t.push("baby bump");
				} else if (eventSlave.bellyImplant >= 3000) {
					t.push("implant-filled belly");
				} else {
					t.push(`${eventSlave.inflationType}-filled belly`);
				}
				t.push("side to side seductively");
			} else {
				t.push(`诱惑地左右扭动 ${his} 的臀部`);
			}
			t.push(`并把一根手指放在 ${his} 微启的嘴唇上，而 ${he} 低头盯着你的 ${PC.dick !== 0 ? "stiff prick" : "strap-on"}。`);
			App.Events.addParagraph(frag, t);
			t = [];

			if (eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE) {
				t.push(`Finally making ${his} decision, ${he}`);
				switch (eventSlave.fetish) {
					case "submissive":
						t.push(`转过身，小心地将${himself}安置在${PC.dick !== 0 ? "your cock" : "the phallus"}上，`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`任由${his}的重量将它滑入${his}湿润的阴道中。`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`letting ${his} weight push it up ${his} 混蛋。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`putting it between ${his} 大腿。`);
						}
						t.push(`${He}'不太习惯在上面，但 ${he} uses ${himself} to service you as submissively as ${he} 能。 ${He} pays ${his} own pleasure no attention at all,`);
						break;
					case "cumslut":
						t.push(`蹲下身，与你面对面 ${PC.dick !== 0 ? "your cock" : "the phallus"}.`);
						if (canTalk(eventSlave)) {
							t.push(
								Spoken(eventSlave, `"${Master}, I changed my mind about sitting,"`),
								`${he} ${say}s,`
							);
						} else {
							t.push(`${He} 的手势让 ${he} 改变了 ${his} 坐下的主意，`);
						}
						t.push(`and licks ${his} lips sluttily. Then ${he} gives ${PC.dick !== 0 ? "you" : "the phallus"} 一个欲火中烧的口交，愉快地哼着、舔着。 ${He} ${PC.dick !== 0 ? "swallows your load hungrily" : "在你的允许下帮你解开束具，还为你口交"},`);
						seX(eventSlave, "oral", PC, "penetrative");
						break;
					case "humiliation":
						t.push(`turns around and sits on ${PC.dick !== 0 ? "your cock" : "the phallus"}, 向后靠在你身上，确保所有经过的其他奴隶都能看见`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`where it penetrates ${his} cunt.`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`where it's lodged up ${his} 臀部。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`where it's rubbing ${him} intimately between ${his} 大腿。`);
						}
						t.push(`${He} gets off on their looks,`);
						break;
					case "buttslut":
						if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`转过身来，因快感而颤抖，同时 ${he} hilts ${his} anal sphincter around the base of ${PC.dick !== 0 ? "your cock" : "the phallus"}. ${He} bounces on it happily, reaming ${his} own ass,`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`转过身来，因快感而颤抖，同时 ${he} feels ${PC.dick !== 0 ? "your cock" : "the phallus"} slip between ${his} buttcheeks. ${He} rubs against it, happy to share ${his} butt with you,`);
						}
						break;
					case "boobs":
						t.push(`squats down, placing ${PC.dick !== 0 ? "your cock" : "the phallus"}`);
						if (eventSlave.boobs > 4000) {
							t.push(`在两者之间形成的虚拟的洞中 ${his} 乳房，它们如此巨大，彼此挤靠在一起。`);
						} else if (eventSlave.boobs > 1000) {
							t.push(`in the valley between ${his} tits.`);
						} else if (eventSlave.boobs > 300) {
							t.push(`between ${his} 乳房。`);
						} else {
							t.push(`against one of ${his} nipples.`);
						}
						if (canTalk(eventSlave)) {
							t.push(
								Spoken(eventSlave, `"${Master}, I changed my mind about sitting,"`),
								`${he} ${say}s,`
							);
						} else {
							t.push(`${He} 的手势让 ${he} 改变了 ${his} 坐下的主意，`);
						}
						t.push(`并开始给你做乳交。 ${He} enjoys the breast play,`);

						seX(eventSlave, "mammary", PC, "penetrative");
						break;
					case "pregnancy":
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`转过身，深情地将${his}的阴道缓缓降到你的身上。`);
							if (PC.dick !== 0) {
								if (eventSlave.pregKnown === 1) {
									t.push(`${He}'已经怀孕了，所以这并不直接满足 ${his} 怀孕癖好，但怀孕时被操几乎和……一样好 ${he}'s concerned.`);
								} else if (canGetPregnant(eventSlave, !fertKnown(eventSlave))) {
									t.push(`这可能是${he}怀孕的时刻，${he}因期待而颤抖。`);
								} else {
									t.push(`${He} knows ${he} isn't fertile, but ${he}'s good at fantasizing.`);
								}
							} else {
								t.push(`Your strap-on might not be able to impregnate anyone, but ${he}'s good at fantasizing.`);
							}
							t.push(`${He} rides you hungrily,`);

							t.push(VCheck.Vaginal(eventSlave, 1));
							if (canPenetrate(PC)) {
								tryKnockMeUp(eventSlave, 40, 0, V.PC);
							}
						} else {
							t.push(`turns around and carefully perches ${himself} on ${PC.dick !== 0 ? "your cock" : "the phallus"}, putting it between ${his} 大腿。 ${He} rides you caringly,`);
						}
						break;
					case "dom":
						t.push(`转过身，直接坐在 ${PC.dick !== 0 ? "your cock" : "the phallus"}, eagerly`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`taking it into ${his} cunt.`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`getting it shoved up ${his} 臀部。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`squeezing it between ${his} 大腿。`);
						}
						t.push(`${He} loves being on top, even if ${he}'才是被操的那个人。 ${He} rides you happily,`);
						break;
					case "sadist":
						t.push(`转过身，犹豫地坐在${PC.dick !== 0 ? "your cock" : "the phallus"}上，让`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`it slide into ${his} cunt.`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`it slide up ${his} 臀部。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`it slide between ${his} 大腿。`);
						}
						t.push(`${He} 倾向于粗暴，但退而求其次只做指导 ${he} gets used. ${He} rides you cautiously,`);
						break;
					case "masochist":
						t.push(`转过身，小心地将${himself}安置在${PC.dick !== 0 ? "your cock" : "the phallus"}上，`);
						if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
							t.push(`letting ${his} weight slide it inside ${his} 湿漉漉的阴部以一个不舒服的角度。`);
							t.push(VCheck.Vaginal(eventSlave, 1));
						} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
							t.push(`letting ${his} weight push it up ${his} 肛门被摆成不舒服的角度。`);
							t.push(VCheck.Anal(eventSlave, 1));
						} else {
							t.push(`putting it between ${his} 大腿被摆成不舒服的角度。`);
						}
						t.push(`${He} does ${his} 最好在取悦你的同时，让性爱尽可能不愉快 ${he} can for ${himself}. ${He} 密切关注你的舒适度，而非 ${his} own,`);
						break;
				}
				t.push(`and after you've ${PC.dick !== 0 ? "cum" : "climaxed"}, ${he} <span class="mediumaquamarine">thanks you trustingly,</span> happy ${he}'仍不时被允许与你做出性感的选择。`);
			} else {
				t.push(`${eventSlave.fetishKnown === 1 ? `${He} 实在想不出该如何调整局面以适应 ${his} own preferred approach to sex` : `${He} isn't well versed in how ${his} 自己的性需求或许能融入这种情况`}, so ${he} just services you like a good ${girl}. ${He} turns around and sits on ${PC.dick !== 0 ? "your cock" : "the phallus"},`);
				if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					t.push(`squatting to bounce ${his} cunt up and down on it.`);
					t.push(VCheck.Vaginal(eventSlave, 1));
				} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					t.push(`squatting to bounce ${his} butthole up and down on it.`);
					t.push(VCheck.Anal(eventSlave, 1));
				} else {
					t.push(`putting it between ${his} thighs for some intercrural sex, since ${his} ${eventSlave.vagina > -1 ? "holes aren't" : "hole isn't"} appropriate.`);
				}
				t.push(`当 ${he}'s gotten you off, ${he} <span class="mediumaquamarine">thanks you trustingly.</span> 尽管 ${he} 没能想出该如何安排就座 ${himself} in a really satisfactorily sexy way, ${he}'s glad you gave ${him} some agency.`);
			}
			App.Events.addParagraph(frag, t);

			eventSlave.trust += 5;

			t = []; /* need to clear the array before returning in this case because otherwise weird things happen */
			return [frag];
		}

		function service() {
			t = [];

			t.push(`你命令 ${him} to sit on your ${PC.dick !== 0 ? "dick" : "strap-on"} and get you off like a good ${girl}, 但不想在你工作时打扰你。 ${He}`);
			if (canTalk(eventSlave)) {
				t.push(`shuts up immediately,`);
			} else {
				t.push(`obediently drops ${his} ${hasBothArms(eventSlave) ? `hands to ${his} sides and stops communicating with them` : `hand to ${his} side and stops communicating with it`},`);
			}
			t.push(`and approaches you carefully. Meanwhile, you go back to your tablet, ignoring ${him} completely. ${He} gingerly straddles your legs, positioning ${his} 私密部位正对着……的龟头上方`);
			if (eventSlave.belly >= 5000) {
				t.push(`${PC.dick !== 0 ? "your erection" : "the phallus"}, 同时小心翼翼地尽量不用……撞到你 ${his} ${eventSlave.bellyPreg >= 3000 ? "pregnancy" : "belly"}.`);
			} else {
				t.push(`${PC.dick !== 0 ? "your erection" : "the phallus"}.`);
			}
			t.push(`Deciding that ${he} shouldn't use ${his} ${hasBothArms(eventSlave) ? "hands" : "hand"} to guide it, ${he} lowers ${himself} slowly,`);
			if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
				t.push(`breathing a little harder as ${he} feels its head spread ${his} pussylips and then slide inside ${him}.`);
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
				t.push(`呼出一口气，放松下来，随着 ${he} feels its head press past ${his} 括约肌，然后一直向上 ${his} 臀部。`);
				t.push(VCheck.Anal(eventSlave, 1));
			} else {
				t.push(`getting it situated between ${his} thighs, since that's the best option ${he} has available.`);
			}
			t.push(`${eventSlave.belly >= 5000 ? `Before starting to pleasure you, ${he} notices there is no way ${he} can move with ${his} 圆润的腰腹凸出得如此明显。 ${He} 小心地转过身，感觉到你的瞪视落在 ${his} back at ${his} mistake.` : ""} Still crouched over you, ${he} 开始上下移动，榨取着 ${PC.dick !== 0 ? "your penis" : "the strap-on"}. 随着 ${he} works into it, ${he} lets ${his} 臀部碰了你一下，只有一次，但你发出了一声不悦的非语言声音，让 ${him} know not to disturb your work like that. Realizing that ${he} 需要扮演人类性玩具, ${he}`);
			if (eventSlave.butt > 12) {
				t.push(`grabs ${his} 硕大的臀部，并发现没有办法 ${he} 可以避免大片丰腴的肉体将你的大腿整个裹住。`);
			} else if (eventSlave.butt > 5) {
				t.push(`grabs ${his} 巨大的臀部并将它们掰开，正做着 ${his} 最好让她们别碍事。`);
			} else if (eventSlave.butt > 2) {
				t.push(`takes hold of ${his} 健康的臀瓣，并将它们尽可能分开，同时 ${his} 最好让她们别碍事。`);
			} else {
				t.push(`uses ${his} arms for balance, since ${his} 可爱的屁股自己就能让开，不需要用手掰开。`);
			}
			if (eventSlave.belly >= 10000) {
				t.push(`你分开双腿，换了个更舒服的姿势，悄悄手下留情，因为 ${he} can't possibly keep ${his} ${eventSlave.bellyPreg >= 3000 ? "full-term" : belly} belly off you otherwise.`);
			}
			t.push(`${He} 上下起伏，完全不碰你就能让你达到高潮${PC.dick !== 0 ? `, 除了你的阴茎与……内部之间的接触之外 ${his} body, of course` : ""}.`);
			if (eventSlave.energy > 80) {
				t.push(`${He} 性欲如此旺盛，以至于即使是这样毫无生育可能的性交也能带来 ${him} to orgasm.`);
			} else if (!App.Utils.hasNonassignmentSex(eventSlave)) {
				t.push(`${He} 遵守关于高潮的规则，作为……的一部分并未达到高潮 ${his} assignment recently, so ${he} 尽管性交毫无生育可能，仍达到了高潮。`);
			} else {
				t.push(`${He} 没有达到高潮，恰当地服侍你，并对……表现出应有的漠视 ${his} own pleasure.`);
			}
			t.push(`当 ${he}'s done, ${he} makes the perfect exit, <span class="hotpink">像被动的性爱对象一样悄然离去 ${he} 是。</span>`);

			eventSlave.devotion += 5;
			return t;
		}

		function spank() {
			t = [];

			t.push(`You command ${him} to turn around and show you ${his} 臀部。 ${He} 急切地服从，转了个身，让你面对面地对着 ${his}`);
			if (eventSlave.butt > 12) {
				t.push("view-filling rear.");
			} else if (eventSlave.butt > 5) {
				t.push("monstrous bottom.");
			} else if (eventSlave.butt > 2) {
				t.push("womanly butt.");
			} else {
				t.push("cute little rear end.");
			}
			t.push(`${He}'s expecting something sexy, and ${he}'s wrong. You give ${his} right asscheek a stinging, open-handed slap. It's so unexpected that ${he} jumps with surprise, takes a step forward, and instantly bursts into tears. Knowing that ${he} has to accept whatever you think ${he} deserves, ${he} 向后退了一步，回到你身边，重新进入范围之内。`);
			if (canTalk(eventSlave)) {
				t.push(
					`${Master}, I'm s-sorry,"`,
					`${he} sobs.`,
					`"我、我不明白。我做、做了什么？"`
				);
			} else {
				t.push(`${He} 颤抖着比划出一个问题，恳求知道什么 ${he} did.`);
			}
			t.push(`你告诉 ${him} 以免在你工作时打扰你，晒黑 ${his} 恶狠狠地打屁股，先打一边臀部，再打另一边。 ${He} stands there and takes ${his} beating, weeping, more from the <span class="gold">bitter disappointment that ${he}'s not allowed to approach you</span> like that.`);

			eventSlave.trust -= 5;
			return t;
		}
	}
};
