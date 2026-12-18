
App.Events.REFIBoobslut = class REFIBoobslut extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave /InterestTargetID
				isSlaveAvailable,
				s => (s.fetish === Fetish.NONE || s.fetishStrength <= 60),
				s => (canSee(s) || canHear(s)),
				s => s.rules.speech !== "restrictive",
			],
			[ // and subslave /subID
				s => App.Events.qualifiesForREFIsubSlave(s, "boobs"),
				s => s.lactation > 0
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself} = getPronouns(eventSlave);
		const {he2, his2} = getPronouns(subSlave).appendSuffix("2");
		const {say, title: master} = getEnunciation(eventSlave);

		App.Events.drawEventArt(node, [eventSlave, subSlave], [eventSlave.clothes, "no clothing"]);

		if (subSlave.lactation > 0) {
			subSlave.lactationDuration = 2;
			subSlave.boobs -= subSlave.boobsMilk;
			subSlave.boobsMilk = 0;
		} else {
			induceLactation(subSlave, 4);
		}

		let t = [];

		t.push(`今天负责午餐的是`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, subSlave, true), "."));
		t.push(`这意味着在你吃工作午餐时，${he2}就坐在你旁边桌沿上，以至于`);
		if (subSlave.belly >= 100000) {
			t.push(`a nipple is`);
		} else {
			t.push(`${his2} nipples are`);
		}
		t.push(`恰好位于嘴部高度。每当你感到口渴，你就凑过去`);
		if (subSlave.nipples === "partially inverted" || subSlave.nipples === "inverted") {
			t.push(`over, pop one out,`);
		} else if (subSlave.nipples === "fuckable") {
			t.push(`俯身，将舌头深深探入，`);
		} else {
			t.push("over,");
		}
		t.push(`取一些 ${his2} 的奶油${subSlave.milkFlavor === "none" ? `` : `, ${subSlave.milkFlavor}-flavored`}直接从源头获取牛奶。每次你这么做，${he2}都会剧烈颤抖，`);
		if (canTalk(subSlave)) {
			t.push(`发出小猫般的呜咽声。`);
		} else {
			if (subSlave.accent >= 3) {
				t.push(`发出小猫般的呜咽声。`);
			} else if (subSlave.voice === 0) {
				t.push(`作为一个哑巴，只能发出${he2}仅能做到的粗重喘息声。`);
			} else {
				t.push(`从 ${his2} 被堵住的嘴里发出轻声呻吟。`);
			}
		}
		t.push(`虽然你只碰过 ${his2} 的乳头，但 ${he2} 两次达到高潮。当你结束并离开 ${he2} 时，你注意到`);
		t.push(contextualIntro(V.PC, eventSlave, true), `在你办公室门口。你把 ${him} 叫了进来。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`${eventSlave.slaveName} 在解释 ${himself} 前犹豫了一下，而 ${SlaveTitle(eventSlave)} 显然被激起了兴趣：`);
		if (eventSlave.dick > 0 && eventSlave.chastityPenis === 1) {
			t.push(`${he}正有一串串前列腺液从${his}的贞操笼里漏出。`);
		} else if (eventSlave.dick > 0 && eventSlave.hormoneBalance >= 100) {
			t.push(`尽管${his}充满激素的身体再也无法让${his}的阴茎硬起来，但${he}的${his}器官上仍挂着一串前液。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls > 0 && eventSlave.ballType === "sterile") {
			t.push(`尽管${his}无用的睾丸已经使不出力气让${his}的阴茎再硬起来，${he}却有一串前列腺液从${his}疲软的阴茎上滴落。`);
		} else if (eventSlave.dick > 0 && eventSlave.balls === 0) {
			t.push(`尽管${his}被阉割的身体再也无法让${his}的阴茎硬起来，但${he}的${his}疲软器官上仍挂着一串前液。`);
		} else if (canAchieveErection(eventSlave)) {
			if (eventSlave.dick > 4) {
				t.push(`${his} 巨大的阴茎挺立着，像一根桅杆。`);
			} else if (eventSlave.dick > 2) {
				t.push(`${he}正表现出令人印象深刻的勃起。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 小小的阴茎坚硬如石。`);
			}
		} else if (eventSlave.dick > 7) {
			t.push(`${he}有一串前列腺液从${his}勃起的阴茎上流下。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${he}有一串前列腺液从${his}疲软的阴茎上流下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显充血。`);
		} else if (eventSlave.vagina > -1) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${his}的阴唇上泛着光泽。`);
		} else if (eventSlave.balls > 0) {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`从${his}毫无特征的裆部流出一股明显的预精液。`);
		} else {
			if (eventSlave.nipples !== "fuckable") {
				t.push(`${his} 乳头变硬且`);
			}
			t.push(`${him}周围弥漫着明显的情欲气息。`);
		}
		t.push(`看来在你喝着的时候，${he}路过了`, contextualIntro(eventSlave, subSlave), `and found the`);
		if (canSee(eventSlave)) {
			t.push(`sight`);
		} else {
			t.push(`sounds`);
		}
		t.push(`相当引人入胜。可以选择鼓励这种迷恋，或者暂时引导${him}远离它。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`把${him}变成另一个胸部癖好者`, turn),
			new App.Events.Result(`暂时让 ${him} 远离胸部痴迷`, steer),
		]);

		/** @returns {Array<string|DocumentFragment>} */
		function turn() {
			t = [];

			if (!canTalk(eventSlave)) {
				if (eventSlave.accent >= 3) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`由于${he}听不懂${V.language}，又没有手来打手势，${he}只好挺起${his}的胸膛扭动身体，试图表达${he}也想体验一次乳头高潮。`);
					} else {
						t.push(`由于${he}听不懂${V.language}，${he}只好对着${his}自己的乳房做出一些颇为淫靡的手势，来表达${he}也想体验乳头高潮。`);
					}
				} else if (eventSlave.voice === 0) {
					if (!hasAnyArms(eventSlave)) {
						t.push(`${He}是哑巴，也没有手，因此对于${him}来说，花很长时间才能传达出${he}也想体验乳头高潮的愿望。`);
					} else {
						t.push(`${He} 是哑巴，所以 ${he} 用手势请求你给予乳头高潮。`);
					}
				} else {
					t.push(`${He} can't form`);
					if (!hasAnyArms(eventSlave)) {
						t.push(`有言语能力但没有双手，因此 ${him} 花费了很长时间才艰难地表达出 ${he} 也想体验乳头高潮的愿望。`);
					} else {
						t.push(`用言语，所以 ${he} 用动作请求你给予她乳头高潮，也。`);
					}
				}
			} else {
				if (eventSlave.lips > 70) {
					t.push(`${He}透过${his}巨大的吮吸肉棒嘴唇${say}着，`);
				} else if (eventSlave.piercing.lips.weight + eventSlave.piercing.tongue.weight > 2) {
					t.push(`${He} ${say}s 透过 ${his} 大号口腔穿孔，`);
				} else {
					t.push(`${He} ${say}s,`);
				}
				t.push(Spoken(eventSlave, `"${capFirstChar(master)}，我可以也来一次乳头高潮吗？"`));
			}
			t.push(`你让${him}说得更明确些，于是${he}又试了一次：`);
			if (!hasAnyArms(eventSlave) && !canTalk(eventSlave)) {
				t.push(`${he} 尽可能挺出 ${his} 胸脯，还示威般地来回晃动。`);
			} else if (!canTalk(eventSlave)) {
				t.push(`${he}试图用${his}来描绘吸吮和高潮`);
				if (hasBothArms(eventSlave)) {
					t.push(`hands,`);
				} else {
					t.push(`hand,`);
				}
				t.push(`但放弃了，只是把${his}的乳房露出来`);
				if (eventSlave.nipples === "fuckable") {
					t.push(`你在用手指触摸 ${his} 的乳头阴户时。`);
				} else {
					t.push(`你，用力捏着 ${his} 的乳头。`);
				}
			} else {
				t.push(Spoken(eventSlave, `"请使用我的胸部，${master}！"`));
			}
			t.push(`${He}倒吸一口气，你抓住${him}并抱起${him}`);
			if (V.PC.belly >= 30000) {
				t.push(`到沙发上，但${he}显然很满意。虽然你更想让${him}坐在你腿上，但你怀孕得太厉害，根本容不下${him}；于是你让${him}坐在你身旁，并折磨`);
			} else {
				t.push(`回到你的书桌椅旁，但 ${he} 显然很满意。你坐在椅子上，让 ${him} 坐在你腿上，背对着`);
				if (V.PC.boobs >= 300) {
					t.push(`你，${his} 的背部紧贴着你的乳房并折磨`);
				} else {
					t.push(`you, and torment`);
				}
			}
			t.push(`${his} 胸部直到 ${he} 接近高潮。然后你得到 ${him} 上`);
			if (hasBothLegs(eventSlave)) {
				t.push(`${his} knees`);
			} else {
				t.push(`the floor`);
			}
			t.push(`并把${him}推向边缘，用`);
			if (V.PC.dick !== 0) {
				if (eventSlave.nipples === "fuckable") {
					t.push(`你的阴茎和手指深入到 ${his}`);
				} else {
					t.push(`你的阴茎在 ${his} 之间`);
				}
			} else {
				if (eventSlave.nipples === "fuckable") {
					t.push(`你的手指深深插入${his}`);
				} else {
					t.push(`你的阴户摩擦着 ${his} 顶端坚硬的乳头`);
				}
			}
			if (eventSlave.boobs > 40000) {
				t.push(`gargantuan`);
			} else if (eventSlave.boobs > 25000) {
				t.push(`immense`);
			} else if (eventSlave.boobs > 10000) {
				t.push(`ridiculous`);
			} else if (eventSlave.boobs > 5000) {
				t.push(`enormous`);
			} else if (eventSlave.boobs > 3200) {
				t.push(`giant`);
			} else if (eventSlave.boobs > 1600) {
				t.push(`huge`);
			} else if (eventSlave.boobs > 800) {
				t.push(`big`);
			} else if (eventSlave.boobs > 300) {
				t.push(`modest`);
			} else {
				t.push(`flat`);
			}
			if (eventSlave.boobs > 300) {
				t.push(`tits.`);
			} else {
				t.push(`胸口。`);
			}
			t.push(`<span class="devotion inc">${He}对你更加忠诚了，</span>而<span class="fetish gain">${his}的性欲如今集中在${his}的乳房上。</span>`);
			eventSlave.devotion += 4;
			seX(eventSlave, "mammary", V.PC, "penetrative");
			eventSlave.fetish = "boobs";
			eventSlave.fetishKnown = 1;
			eventSlave.fetishStrength = 65;
			if (eventSlave.lactation > 0) {
				eventSlave.lactationDuration = 2;
				eventSlave.boobs -= eventSlave.boobsMilk;
				eventSlave.boobsMilk = 0;
			} else {
				t.push(induceLactation(eventSlave, 5));
			}
			return t;
		}

		/** @returns {string[]} */
		function steer() {
			t = [];
			t.push(`好的奴隶会根据主人的意愿而兴奋，而不是他们自己的愚蠢倾向。你在 ${he}能表达 ${his}对乳头游戏的兴趣之前叫来 ${eventSlave.slaveName}，`);
			if (canDoVaginal(eventSlave) || (eventSlave.dick > 0 && !(eventSlave.chastityPenis))) {
				t.push(`and let ${him} masturbate while`);
				if (V.PC.dick === 0) {
					t.push(`eating you out,`);
					seX(eventSlave, "oral", V.PC, "vaginal");
				} else {
					t.push(`sucking you off,`);
					seX(eventSlave, "oral", V.PC, "penetrative");
				}
				t.push(`将非哺乳性交与快感联系起来。`);
			} else {
				t.push(`并玩弄${him}直到${he}达到高潮，同时小心地不触碰和刺激${his}的胸部和乳头。`);
			}
			t.push(`你会留意 ${him}，而经过这次纠正，<span class="devotion inc">${he} 会对你更加顺从。</span>`);
			eventSlave.devotion += 4;
			return t;
		}
	}
};
