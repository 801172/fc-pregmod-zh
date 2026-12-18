// cSpell:ignore Mhhf

App.Events.RETSCockmilkInterception = class RETSCockmilkInterception extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // event slave /domslave
				s => s.fetish !== Fetish.MINDBROKEN,
				canMove,
				canTalk,
				s => s.devotion > 20,
				s => s.dietCum > 0 || (s.fetishKnown && s.fetish === "cumslut"),
				s => s.belly < 60000,
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => (s.assignment === Job.DAIRY || s.assignment === Job.MILKED),
				isSlaveAvailable,
				canMove,
				s => s.dick !== 0,
				s => s.balls !== 0,
				s => s.vasectomy === 0,
				s => s.ballType === "human",
				s => s.belly < 150000,
				s => ((canDoVaginal(s) && s.vagina > 0) || (canDoAnal(s) && s.anus > 0)),
			]
		];
	}

	execute(node) {
		const [slave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, His
		} = getPronouns(slave);
		const {say, title: master} = getEnunciation(slave);
		const doVaginal = (canDoVaginal(subSlave) && subSlave.vagina > 0);
		const doAnal = (canDoAnal(subSlave) && subSlave.anus > 0);
		const hands = hasBothArms(slave) ? "hands" : "hand";
		const {He2, he2, His2, his2, him2, girl2} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [slave, subSlave], "no clothing");

		let t = [];
		t.push(`清晨，你遇见了`, contextualIntro(V.PC, subSlave, true), `使用复式公寓中的一个乳头按摩机。这并不令人意外；`);
		if (subSlave.lactation === 0) {
			t.push(`${he2}并不泌乳，但${he2}的产精量很不错，而当${he2}醒来时，${he2}通常很乐意让一台机器为${him2}抽干${his2}的睾丸。`);
		} else {
			if (subSlave.preg > subSlave.pregData.normalBirth / 1.33) {
				t.push(`${his2} 的孕期已到后期，${he2} 每天醒来都带着 ${his2} ${subSlave.boobShape === "normal" ? `` : `${subSlave.boobShape} `}乳房酸痛，因充盈着营养丰富的${subSlave.milkFlavor === "none" ? 而肿胀得发疼`` : `${subSlave.milkFlavor}-flavored `}milk.`);
			} else if (subSlave.preg > subSlave.pregData.normalBirth / 2) {
				t.push(`${he2} 怀孕了，${he2} 每天醒来时 ${his2} ${subSlave.boobShape === "normal" ? `` : `${subSlave.boobShape} `}乳房酸痛肿胀，里面充盈着营养丰富的${subSlave.milkFlavor === "none" ? `` : `${subSlave.milkFlavor}-flavored `}milk.`);
			} else if (subSlave.lactation > 1) {
				t.push(`${his2}每只乳房里那枚小小的缓释植入物冷酷无情。它让${his2}的乳腺长期处于勉强安全的过度分泌状态，而${he2}每天醒来时，${his2}的乳房都剧痛难忍，还会不由自主地滴出${subSlave.milkFlavor === "none" ? `` : `${subSlave.milkFlavor}-flavored `}milk.`);
			} else {
				t.push(`${his2}泌乳是自然的，但 ${he2} 大多数日子醒来时乳房却依然饱满且疼痛。`);
			}
			t.push(`但${his2}的乳房并不是唯一能产生乳白色液体的部位。`);
			if ((doAnal || doVaginal) && subSlave.prostate > 0) {
				t.push(`机器还在对前列腺进行充分刺激，以排空${his2}的睾丸。`);
			}
			subSlave.lactationDuration = 2;
			subSlave.boobs -= subSlave.boobsMilk;
			subSlave.boobsMilk = 0;
		}
		t.push(`但精液即将被拦截。另一个奴隶正躺在${subSlave.slaveName}的下方，与之纠缠在一起，`);
		if (subSlave.lactation === 0) {
			t.push(`机器；它的精液接收器未被使用。`);
		} else {
			t.push(`机器。每个人类奶牛的乳头都连接着挤奶器，它们正勤奋地工作，让从每个乳房流出的清澈液体保持洁白如奶油。另一方面，精液收集器却闲置着。`);
		}
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`你看不太清${subSlave.slaveName}下面的奴隶，因为${he}与机器紧密交织在一起，并且`);
		if (subSlave.weight > 95) {
			t.push(`${subSlave.slaveName} 是个粗壮的 ${girl2}，`);
		} else if (subSlave.belly > 30000) {
			t.push(`${subSlave.slaveName}的腰腹算不上纤细，`);
		} else {
			t.push(`with ${subSlave.slaveName},`);
		}
		t.push(`but based on ${his}`);
		if (slave.dick > 0) {
			if (canAchieveErection(slave) && !(slave.chastityPenis)) {
				t.push(`stiff prick,`);
			} else if (slave.chastityPenis === 1) {
				t.push(`塞得满满且令人不适的贞操笼，`);
			} else {
				t.push(`可悲地柔软、顶端却渗着前列腺液的阴茎，`);
			}
		}
		if (slave.vagina > 0) {
			if (slave.labia > 0) {
				t.push(`generous pussylips,`);
			} else if (slave.clit > 0) {
				t.push(`visibly stiff clit,`);
			} else {
				t.push(`obviously aroused womanhood,`);
			}
		}
		if (slave.dick === 0) {
			if (slave.vagina === -1) {
				if (slave.scrotum > 0) {
					t.push(`lonely ballsack,`);
				} else {
					t.push(`smoothly featureless groin,`);
				}
			}
		}
		if (slave.weight > 100) {
			t.push(`fat`);
		} else if (slave.muscles > 30) {
			t.push(`muscular`);
		} else if (slave.weight > 30) {
			t.push(`chubby`);
		} else if (slave.muscles > 10) {
			t.push(`toned`);
		} else if (slave.weight > 10) {
			t.push(`nice soft`);
		} else if (slave.weight >= -10) {
			t.push(`slender`);
		} else {
			t.push(`skinny`);
		}
		t.push(`双腿，以及${slave.skin}的肌肤，真是`, App.UI.DOM.combineNodes(contextualIntro(subSlave, slave, true), "."), `${He}被允许获取精液，而${he}正直接从源头得到它。${subSlave.slaveName}`);
		if (subSlave.dick < 3) {
			t.push(`has a`);
			if (subSlave.dick < 2) {
				t.push(`pathetically tiny penis,`);
			} else {
				t.push(`rather modest cock,`);
			}
			t.push(`于是${slave.slaveName}把${his}的头埋在${subSlave.slaveName}颤抖的大腿之间。${He}与其说是在吸吮${subSlave.slaveName}的阴茎，不如说${he}在吮乳，把它整个含在${his}嘴里，并施加有力的吸力。`);
		} else if (subSlave.dick > 8) {
			if (subSlave.dick > maxErectionSize(slave)) {
				t.push(`她拥有一个非人类般巨大的阴茎，可怜的奴隶的循环系统根本无法承受。`);
				if (slave.drugs === "priapism agents") {
					t.push(`无需外界援助即可竖起；目前像${he2}这样的援助剂正在使用中。${slave.slaveName}已经将尽可能多的头部塞入${his}的口中，${he}正在拼命吸吮，同时努力避免窒息。`);
				} else {
					t.push(`勃起。${slave.slaveName}已经将它巨大的龟头塞进${his}的嘴里，并且正在贪婪地吮吸。`);
				}
			} else {
				t.push(`拥有非人类般巨大的阴茎和足够强大的心血管系统，使其能够勃起。${slave.slaveName}已经成功将巨大的阴茎头部插入到${his}的口中，并正在狂热地吮吸。`);
			}
		} else if (!canAchieveErection(subSlave)) {
			t.push(`无法勃起，但${slave.slaveName}还是在吸吮${his2}的阴茎。${He}的${his}嘴里塞满了它，而从${his}脸颊的起伏来看，正用${his}的舌头起劲地舔弄。`);
		} else {
			t.push(`当然是坚硬的，而 ${slave.slaveName} 正在给 ${him2} 一个充满欲望的口交，忙碌地来回抚摸 ${his2} 的头部。`);
		}
		t.push(`挤奶机的精液收集器被设计成温暖、湿润且具有刺激性，但 ${subSlave.slaveName} 正在得到更好的关注。${slave.slaveName} 没有遗漏任何可能帮助 ${him} 提取每一滴精液的细节。`);
		if (doAnal || doVaginal) {
			t.push(`${He}正在吮吸，机器正直接刺激${subSlave.slaveName}的`);
			if (subSlave.prostate) {
				t.push(`prostate`);
			} else {
				t.push(`insides`);
			}
			t.push(`with`);
			if (doAnal) {
				actX(subSlave, "anal");
				if (subSlave.anus > 3) {
					t.push(`一个大而震动的 dildo，舒适地填满 ${his2} 经验丰富的肛门，`);
				} else if (subSlave.anus > 2) {
					t.push(`一个震动的 dildo，${his2} 软的肛门可以舒适地接受，`);
				} else {
					t.push(`一个小巧的振动棒，能舒适地塞入${his2}紧致的屁股，`);
				}
			} else {
				actX(subSlave, "vaginal");
				if (subSlave.vagina > 3) {
					t.push(`一个大而震动的 dildo，舒适地填满 ${his2} 成熟的阴道，`);
				} else if (subSlave.vagina > 2) {
					t.push(`一个震动的 dildo，${his2} 完美地适合 ${his2} 的阴道，`);
				} else {
					t.push(`一个震动的 dildo，填满 ${his2} 紧致的小阴道，`);
				}
			}
			if (hasAnyArms(slave)) {
				if (subSlave.dick < 3) {
					t.push(`只给${slave.slaveName}有限的选择来进一步刺激这个天赋欠佳的奴隶。${He}正用一只手`);
					if (doAnal && doVaginal) {
						seX(subSlave, "vaginal", slave, "penetrative");
						if (subSlave.vagina > 3) {
							t.push(`用拳头 ${his2} 成熟的阴道。`);
						} else if (subSlave.vagina > 2) {
							t.push(`penetrate ${his2} 小穴。`);
						} else {
							t.push(`用手指 ${his2} 紧缩的阴蒂。`);
						}
					} else {
						t.push(`抚摸 ${subSlave.slaveName}肛门下方柔软、沾满预射液的皮肤。`);
					}
				} else if (subSlave.dick > 8) {
					t.push(`于是${slave.slaveName}一只手握住${subSlave.slaveName}双腿间那根巨大的柔软肉蟒，从根部有节奏地捏到它的头部没入${his}湿润双唇的位置。`);
				} else if (!canAchieveErection(subSlave)) {
					t.push(`所以，既然 ${slave.slaveName} 无法撸动疲软的阴茎，${he} 正用一只手来`);
					if (doAnal && doVaginal) {
						seX(subSlave, "vaginal", slave, "penetrative");
						if (subSlave.vagina > 3) {
							t.push(`用拳头 ${his2} 成熟的阴道。`);
						} else if (subSlave.vagina > 2) {
							t.push(`penetrate ${his2} vagina.`);
						} else {
							t.push(`用手指 ${his2} 紧缩的阴道。`);
						}
					} else {
						t.push(`抚摸 ${subSlave.slaveName}肛门下方柔软、沾满预射液的皮肤。`);
					}
				} else {
					t.push(`所以 ${he} 用一只手抚摸着 ${his} 湿润的嘴唇外坚硬的杆子，用 ${his} 的唾液和 ${subSlave.slaveName} 的前列腺液进行了一次杂乱的手淫。`);
				}
			}
		} else if (hasAnyArms(slave)) {
			if (subSlave.dick < 3) {
				t.push(`${He}正在给${slave.slaveName}有限的选择，以进一步刺激这个条件较差的奴隶。${He}用一只手轻抚着${subSlave.slaveName}肛门下方柔软且沾满精液的皮肤。`);
			} else if (subSlave.dick > 8) {
				t.push(`${He}一只手握住${subSlave.slaveName}双腿间那根巨大柔软的肉蟒，从根部到龟头没入${his}湿润双唇的位置有节奏地挤压着。`);
			} else if (!canAchieveErection(subSlave)) {
				t.push(`由于${slave.slaveName}无法用手淫软的阴茎，${he}用一只手抚摸着${subSlave.slaveName}肛门下方柔软、带有预射液的皮肤。`);
			} else {
				t.push(`${He}用一只手抚摸着${his}湿润嘴唇外的坚硬阴茎，使用${his}的唾液和${subSlave.slaveName}的前列腺液进行一场混乱的手淫。`);
			}
		}
		if (hasBothArms(slave)) {
			t.push(`${His} 另一只手是`);
			if (subSlave.scrotum === 0) {
				if (subSlave.balls > 0) {
					if (subSlave.belly > 15000) {
						t.push(`顶着${his2}的肚子，想在其下方多占一点空间。`);
					} else if (subSlave.belly > 1500 || subSlave.weight > 95) {
						t.push(`托着 ${his2} 的肚子，免得碍事。`);
					} else {
						t.push(`按摩${subSlave.slaveName}的下腹部，${his2}的睾丸如今就在那里。`);
					}
				} else {
					t.push(`按摩${subSlave.slaveName}阴囊曾经所在的位置。`);
				}
			} else if (subSlave.scrotum < subSlave.balls) {
				t.push(`轻轻按摩${subSlave.slaveName}充盈过度的阴囊，${his2}的睾丸把它撑到不适的程度。`);
			} else if (subSlave.scrotum > subSlave.balls+1) {
				t.push(`玩弄${subSlave.slaveName}松弛的阴囊。`);
			} else {
				t.push(`按摩${subSlave.slaveName}的睾丸。`);
			}
		}
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`${subSlave.slaveName}正在变得`);
		let orgasmic = [];
		orgasmic.push(`${his2} dick sucked`);
		if (doAnal) {
			orgasmic.push(`${his2} ass fucked`);
			if (doVaginal) {
				orgasmic.push(`${his2} pussy teased`);
			}
		} else if (doVaginal) {
			orgasmic.push(`${his2} pussy fucked`);
		}
		if (subSlave.lactation > 0) {
			orgasmic.push(`${his2} boobs milked`);
		}
		t.push(toSentence(orgasmic) + ".");
		t.push(`${He2}的刺激已经到了极限，以至于${he2}在颤抖；一个巨大的高潮正在${him2}体内酝酿。${He2}`);
		if (subSlave.voice !== 0) {
			t.push(`groans,`);
		} else {
			t.push(`发出刺耳沙哑的声音，`);
		}
		t.push(`which ${slave.slaveName}`);
		if (canHear(slave)) {
			t.push(`hears,`);
		} else {
			t.push(`can feel,`);
		}
		t.push(`而${subSlave.slaveName}绷紧了，${slave.slaveName}在${his}的嘴里感觉到了${hasAnyArms(slave) ? ` and ${hands}` : ""}. 微笑着环绕着 ${his} 口中的阴茎，对即将到来的美味精液喷射感到愉悦，${slave.slaveName} 将鼓励的哼唱送入 ${subSlave.slaveName} 的`);
		if (canAchieveErection(subSlave)) {
			t.push(`rock-hard`);
		} else {
			t.push(`soft`);
		}
		if (subSlave.scrotum && subSlave.balls) {
			t.push(`混蛋，还明显用 ${his} 调皮的粉色舌头搔弄 ${subSlave.slaveName} 的睾丸。`);
		} else {
			t.push(`dickhead.`);
		}

		seX(slave, "oral", subSlave, "penetrative");

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result("代替刺激器", stimulator),
			subSlave.lactation
				? new App.Events.Result("确保这个精液奴得到均衡饮食", balanced)
				: new App.Events.Result(),
			(V.PC.dick > 0 && V.PC.balls > 0)
				? new App.Events.Result("Substitute your cum", substitute)
				: new App.Events.Result(),
		]);

		function stimulator() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你命令机器停下来`);
			if (doAnal) {
				if (subSlave.anus < 3 || doVaginal) {
					t.push(`刺激，暂时别碰 ${subSlave.slaveName} 的屁股。${He2}`);
				} else {
					t.push(`刺激，但暂时不要移动它的 dildo，${subSlave.slaveName}`);
				}
			} else {
				t.push(`刺激并收回假阴茎。${subSlave.slaveName}`);
			}
			if (subSlave.voice !== 0) {
				t.push(`moans with frustration,`);
			} else {
				t.push(`wriggles uncomfortably,`);
			}
			t.push(`刚起的性高潮被破坏了。在${him2}下方，${slave.slaveName}从塞满阴茎的${his}嘴里发出呜咽声，不明白发生了什么。${He}正要开始从${subSlave.slaveName}和机器底下钻出来查看，但${he}还没来得及把阴茎放下，${he}`);
			if (canSee(slave)) {
				t.push(`sees a pair of`);
				if (V.PC.title) {
					t.push(`strong`);
				} else {
					t.push(`feminine`);
				}
				t.push(`双手从${subSlave.slaveName}躯干两侧伸过来，抓住了${his2}`);
			} else {
				t.push(`听到一双手拍打在 ${subSlave.slaveName} 的皮肉上`);
			}
			if (subSlave.lactation === 0) {
				t.push(`milkless breasts.`);
			} else {
				t.push(`milk-filled udders.`);
			}
			t.push(`${slave.slaveName}不能`);
			if (canSee(slave)) {
				t.push(`see who it is,`);
			} else {
				t.push(`see,`);
			}
			t.push(`但${he}知道是你。`, Spoken(slave, `"Mhhf, hi, ${master},"`), `${he}设法做到，让${subSlave.slaveName}的`);
			if (canAchieveErection(subSlave)) {
				t.push(`坚硬的龟头啵的一声从 ${his} 嘴里弹出来。`);
			} else {
				t.push(`疲软的肉棒伴着湿漉漉的声响从 ${his} 嘴里滑落。`);
			}
			t.push(Spoken(slave, `"我，呃，该从这下面出去吗？"`));
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`你命令${him}待在${he}所在的地方，然后继续吸吮阴茎。`, Spoken(slave, `"Yes, ${master},"`), `${he}咯咯笑着，随后当${his}的嘴再次被占据时便安静下来。${subSlave.slaveName}一直顺从地待在你身下一动不动，${he2}等待着你的取悦，当${he2}感觉到${his2}的龟头再次被温暖的湿润包裹时，${subSlave.slaveName}绷紧了身体。${He2}还有更多要承受的。`);
			if (doVaginal && doAnal) {
				t.push(`${He2}有一个阴茎和两个fuck洞，所以你指示机器回去继续刺激，并熟练地抬起${his2}的臀部，这样当机器重新插入刺激器时，它会穿透${his2}的阴道并fuck那里。然后你插入你的`);
				if (V.PC.dick) {
					t.push(`cock`);
				} else {
					t.push(`strap-on`);
				}
				t.push(`进入 ${his2} 方便已被操过的屁股并开始`);
				if (V.PC.dick) {
					t.push(`猛烈地撞击，感受到从${his2}的阴道内部通过${his2}的内部传到你阴茎上的震动。`);
				} else {
					t.push("pounding.");
				}
				seX(subSlave, "anal", V.PC, "penetrative");
				actX(subSlave, "vaginal");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(slave, 5, 1, V.PC);
				}
			} else if (subSlave.anus > 2 && doAnal) {
				t.push(`${His2}的屁股如此放松，以至于你的`);
				if (V.PC.dick) {
					t.push(`cock`);
				} else {
					t.push(`strap-on`);
				}
				t.push(`没费多大劲就与刺激器并排滑入。插入后，你命令机器重新开始刺激，并毫不留情地双插${his2}`);
				if (V.PC.dick) {
					t.push(`臀部，享受刺激器滑动时与你阴茎接触的震动。`);
				} else {
					t.push(`臀部。`);
				}
				seX(subSlave, "anal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(slave, 5, 1, V.PC);
				}
			} else {
				t.push(`刺激器已经足够有效，但无法比得上 `);
				if (V.PC.dick) {
					t.push(`a real cock,`);
				} else {
					t.push(`由这门技艺的顶尖大师使用的穿戴式假阳具，`);
				}
				t.push(`当然，这正是${subSlave.slaveName}所拥有的${doAnal ? `up ${his2} ass` : `hilted in ${him2}`} in short order.`);
				if (doAnal) {
					seX(subSlave, "anal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(slave, 5, 1, V.PC);
					}
				} else {
					seX(subSlave, "vaginal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(slave, 5, 0, V.PC);
					}
				}
			}
			t.push(`${He2} 就在即将达到高潮时你走了进来，这实在太刺激了。${He2} 以不体面的速度达到高潮，不由自主地摩擦着机器，射出一绳又一绳的 ${his2} 精液到 ${slave.slaveName} 的`);
			if (V.PC.dick) {
				t.push(`嘴巴和痉挛着与你入侵的阴茎美妙地互动。`);
			} else {
				t.push("嘴。");
			}
			t.push(`你按住颤抖的${subSlave.slaveName}，继续猛力撞击${him2}，直到你确信${he2}已经把${he2}的每一滴都喂给了${slave.slaveName}。然后你放开${him2}。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`当${subSlave.slaveName}踉跄着走开，看起来<span class="devotion inc">相当顺从</span>时，${slave.slaveName}从机器下面滑了出来。`);
			t.push(Spoken(slave, `"${capFirstChar(master)},"`), `${he} ${say} <span class="devotion inc">忠诚地，</span>`, Spoken(slave, `"that ${canTaste(slave) ? `tasted` : "was"} 难以置信。${canTaste(slave) ? `tastes` : "感觉"} 在你操 ${him2} 的时候好得多！"`));
			t.push(`${He}`);
			if (hasAnyArms(slave)) {
				t.push(`rubs ${his}`);
				if (slave.belly >= 5000) {
					t.push(`rounded`);
				}
			} else {
				t.push(`puffs out ${his}`);
				if (slave.belly >= 5000) {
					t.push(`already rounded`);
				}
			}
			t.push(`腹部因过度满足而膨胀，然后意识到你并没有真正做得很长时间，以至于自己都无法达到高潮。`);
			if ((slave.lactation || slave.balls) && ((canDoVaginal(slave) && slave.vagina > 0) || (canDoAnal(slave) && slave.anus > 0))) {
				t.push(`“我现在也需要被挤奶了，”${he} ${say}s 调情地说，然后转身依次爬上机器。`, Spoken(slave, `"求求你，也来上我吧！"`), `这次机器没有先来一轮，所以${he}的……要多得多`);
				if (V.PC.dick) {
					t.push(`更紧，当 ${he} 完成被挤奶后， ${he} 的体内充满了你的精液 ${him}。`);
				} else {
					t.push("tighter.");
				}
				if (slave.lactation > 0) {
					slave.lactationDuration = 2;
					slave.boobs -= slave.boobsMilk;
					slave.boobsMilk = 0;
				}
				if (canDoAnal(slave) && slave.anus > 0) {
					seX(subSlave, "anal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(subSlave, 5, 1, V.PC);
					}
				} else if (canDoVaginal(slave) && slave.vagina > 0) {
					seX(subSlave, "vaginal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(subSlave, 5, 0, V.PC);
					}
				}
			} else {
				t.push(Spoken(slave, `“求求你，也让我喝你的吧，”`), `${he} 呻吟着，在 ${his} 膝前跪下，张开 ${his} 嘴，伸出 ${his} 舌头，乞求`);
				if (V.PC.dick) {
					t.push(`your cock. You stick it straight ${canPenetrateThroat(V.PC) ? `down ${his} throat` : `into ${his} mouth`}, 很快又射了第二股精液`);
				} else {
					t.push(`你让${his}面对面骑上来。你照做了，很快又添上了一大摊女性爱液`);
				}
				t.push(`to ${his} breakfast.`);
				seX(slave, "oral", V.PC, "penetrative");
			}
			slave.devotion += 3;
			subSlave.devotion += 3;

			App.Events.addParagraph(frag, t);

			return frag;
		}

		function balanced() {
			const frag = document.createDocumentFragment();
			t = [];
			t.push(`你站在一旁，看着这一幕直到 ${subSlave.slaveName} 精液喷射出来。挤奶站被设计成令人愉快的，所以它们被校准为以与挤奶速度相同的速度排空 ${girl2} 的睾丸，让它们在整个过程中都能享受这两种形式的缓解。但 ${slave.slaveName} 这一次却伪造了这一点；`);
			if (slave.skill.oral > 95) {
				t.push(`在 ${his} 内部湿润、炽热的嘴巴真的非常适合一个阴茎，而 ${he} 让机器的阴茎接收器相形见绌。 ${subSlave.slaveName}`);
			} else if (slave.skill.oral > 60) {
				t.push(`${he}是个熟练的口交者，而${his}湿润、热辣的嘴巴比机器的阴茎接收器更刺激。${subSlave.slaveName}`);
			} else {
				t.push(`${he}并非口交高手，但${his}的嘴又湿又热，${subSlave.slaveName}显然比机器的阴茎容器更喜欢它。${He2}`);
			}
			t.push(`可以感觉到${his2}的乳房远未空，${subSlave.milkFlavor === "none" ? `` : `${subSlave.milkFlavor}-flavored `}还没有奶水，当然，挤奶器一如既往地卖力拉扯着${his2}的乳头，于是${he2}惬意地放松下来，而${slave.slaveName}开始从${him2}下面爬出来。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`你命令${slave.slaveName}留在${he}所在之处，以此宣告你的到来。${he}被吓了一跳，把${his}头从${subSlave.slaveName}下面探出来，轻叫了一声`, Spoken(slave, `"Yes, ${master}!"`), `并缩回下面，等着看你有什么打算。你跨坐在 ${subSlave.slaveName} 的脸上；当`);
			if (canSee(subSlave)) {
				t.push(`${his2}的视野被你的`);
				if (V.PC.dick) {
					t.push(`erect dick`);
				} else {
					t.push(`wet pussy`);
				}
			} else if (canSmell(subSlave)) {
				t.push(`${his2}的鼻子嗅探着……的气味`);
				if (V.PC.dick) {
					t.push(`你勃起的阴茎尖端上萌发的预精，`);
				} else {
					t.push(`your wet pussy`);
				}
			} else {
				t.push(`${his2} 的脸因你身上的热量而变暖`);
				if (V.PC.dick) {
					t.push(`hard cock,`);
				} else {
					t.push(`wet cunt,`);
				}
			}
			t.push(`${he2}顺从地张开${his2}的嘴，并`);
			if (V.PC.dick) {
				t.push(`接收${his2}主人的热阴茎，将其压过${his2}的嘴唇并${canPenetrateThroat(V.PC) ? `down ${his} throat` : `deep into ${his} mouth`}. ${He2} starts sucking`);
			} else {
				t.push(`得到${his2}主人火热女阴的奖赏，它紧贴在${his2}的唇上。${He2}开始为你口交`);
			}
			t.push(`顺从地，直到你伸手向下，抓住${his2}仍在晃动的乳房，扯松其中一个挤奶器。${subSlave.slaveName}先是感到不适，不舒服地呻吟着埋进你的`);
			if (V.PC.dick) {
				t.push(`member`);
			} else {
				t.push(`cunt`);
			}
			t.push(`在回去工作之前。${His2}`);
			if (subSlave.lactation > 1) {
				t.push(`泌乳异常丰富，`);
			} else {
				t.push(`${subSlave.milkFlavor === "none" ? `` : `${subSlave.milkFlavor}-flavored `}milk is really flowing now,`);
			}
			t.push(`一股细细的乳汁从${him2}喷出。它落在下方${slave.slaveName}的脸上，让${him}吃了一惊。${He}滑稽地呛咳起来，但当你挤压${subSlave.slaveName}被解放的乳房并命令${slave.slaveName}开始吮吸时，却急切地服从了。毕竟，你指出，均衡饮食很重要。${slave.slaveName} <span class="trust inc">顺从讨好地咯咯笑着</span>，伸手去够递到面前的乳房。${subSlave.slaveName}仍沉浸在${his2}高潮的余韵中，当${he2}感觉到${slave.slaveName}的嘴唇时，因过度刺激而无声地颤抖。`);
			if (subSlave.nipples !== "fuckable") {
				t.push(`latch around`);
			} else {
				t.push(`encircle`);
			}
			t.push(`${his2} ${subSlave.nipples} 胯下.`);
			if (V.PC.dick) {
				seX(subSlave, "oral", V.PC, "penetrative");
			} else {
				seX(subSlave, "oral", V.PC, "vaginal");
			}
			slave.trust += 5;

			App.Events.addParagraph(frag, t);
			return frag;
		}

		function substitute() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`你命令${slave.slaveName}把那根阴茎放回原位，并从那里出来。随着${he}吐出${subSlave.slaveName}的阴茎，发出了一阵淫秽的声音。`, Spoken(slave, `"Yes, ${master}!"`), `${he}一听见你的声音，便自动${say}，而${he}慌忙服从，把可怜地呻吟着的${subSlave.slaveName}的阴茎塞回它该在的储精处，然后匆忙从下面钻出来，`);
			if (slave.clitSetting === "oral") {
				t.push(`被${his}智能穿孔带来的刺激弄得喘息，这正促使${him}吮吸阴茎。`);
			} else if (slave.belly >= 10000) {
				t.push(`考虑到${his}究竟有多大，这着实费力`);
				if (slave.bellyPreg >= 8000) {
					t.push(`pregnancy`);
				} else {
					t.push(`belly`);
				}
				t.push(`是。`);
			} else if (slave.weight > 95) {
				t.push(`当${his}丰满的身体摇晃着撞上挡路的一切时，这一过程变得滑稽得多。`);
			} else if (slave.dick > 4) {
				t.push(`${his} own`);
				if (canAchieveErection(slave)) {
					t.push(`monster erection waving`);
				} else {
					t.push(`怪物般软垂晃荡的阴茎`);
				}
				t.push(`滑稽地围着${he}转。`);
			} else if (slave.boobs > 4000) {
				t.push(`一个过程因为${slave.slaveName}巨大的乳房而变得更为复杂且略显滑稽。`);
			} else {
				t.push(`${his}赤裸的臀部在${his}匆忙中痛苦地拍打着地板。`);
			}
			if (canStand(slave)) {
				t.push(`${He}开始挣扎着站起来，但${he}只起到一半，${he}就注意到有`);
			} else {
				t.push(`${He}开始把${himself}扶直，但很快发现那里有`);
			}
			if (canAchieveErection(subSlave)) {
				t.push(`another`);
			} else {
				t.push("a");
			}
			t.push(`massively erect dick`);
			if (canSee(slave)) {
				t.push(`pointed`);
			} else {
				t.push(`poking`);
			}
			t.push(`在 ${his} 脸上。你的。`);
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`${slave.slaveName}`);
			if (slave.trust > 20) {
				t.push(`并不真的担心${he}遇到了麻烦；${canHear(slave) ? "your tone was not" : "you don't seem"}生气了，而${he}没有违反规则。即便如此，${he}还是咯咯笑着`);
			} else {
				t.push(`was worried that ${he} was in trouble; even through ${canHear(slave) ? "your tone wasn't not" : "you don't seem"} angry, and even though ${he} wasn't breaking the rules, ${he}'s afraid of you. So ${he} giggles with relief`);
			}
			t.push(`when ${he}`);
			if (canSee(slave)) {
				t.push(`sees`);
			} else {
				t.push(`realizes`);
			}
			t.push(`那${he}将得到${his}的一杯精液，只是来源不同。`);
			if (slave.trust > 20) {
				t.push(`${He} runs ${his}`);
				if (slave.piercing.tongue.weight) {
					t.push(`pierced`);
				} else {
					t.push(`pink`);
				}
				t.push(`饥渴地用舌头舔过${his}的嘴唇，意味深长地盯着龟头`);
				if (V.showInches === 2) {
					t.push(`inches`);
				} else {
					t.push(`centimeters`);
				}
				t.push(`在${his}面前。`, Spoken(slave, `"我真高兴，${master}，"`), `${he} purrs.`, Spoken(slave, `"你有最好的精液。${V.PC.balls >= 10 ? "跟着你我也永远不会挨饿。" : "."}"`), `${He} 仍然紧贴着 ${subSlave.slaveName}，`);
				if (hasAnyArms(slave)) {
					t.push(`然后 ${he} 向后伸手，安抚地拍了拍 ${subSlave.slaveName} 的屁股。`);
				} else {
					t.push(`于是 ${he} 向后靠，安抚地蹭着 ${subSlave.slaveName} 的屁股。`);
				}
				t.push(Spoken(slave, `"你的不错，但只有一个 ${getWrittenTitle(slave)}。"`), `然后${he}开始吮吸你的阴茎。`);
			} else {
				t.push(Spoken(slave, `"Thank you, ${master},"`), `${he} ${say}s 尽职地。`, Spoken(slave, `"你的，嗯，你的 cum 是最好的。${V.PC.balls >= 10 ? " 跟着你我也永远不会挨饿。" : ""}"`));
				t.push(`一时摸不透${himself}，${he}脸红了，决定靠吮吸阴茎来逃避。`);
			}
			if (slave.skill.oral > 60) {
				t.push(`${He}是个训练有素的吸屌高手，随着吸力和${his}活跃的舌头开始运作，`);
				if (hasAnyArms(slave)) {
					t.push(`${he} 伸手向上，`);
					if (V.PC.vagina !== -1) {
						t.push(`开始用双手温柔地关注你的阴部。${He}轻柔地抚摸着你的小阴唇，然后将${his}手指缓缓插入你的体内，与${his}次对你的阴茎的亲吻节奏一致。`);
					} else {
						t.push(`cups your`);
						if (V.PC.balls >= 30) {
							t.push(`monstrous`);
						} else if (V.PC.balls >= 14) {
							t.push(`hand-filling`);
						} else if (V.PC.balls >= 9) {
							t.push(`huge`);
						} else if (V.PC.balls >= 5) {
							t.push(`big`);
						}
						t.push(`温柔地抚摸着睾丸。在口交时进行睾丸按摩可能并不会真正增加射精量，但${he}所表现出的关怀似乎让这个饥渴的奴隸相信它确实会。`);
					}
				} else {
					t.push(`${he} 尽 ${he} 所能，把关注倾注于你的`);
					if (V.PC.vagina !== -1) {
						t.push(`在没有任何手的情况下你的阴户。`);
					} else {
						if (V.PC.balls >= 30) {
							t.push(`monstrous`);
						} else if (V.PC.balls >= 14) {
							t.push(`hand-filling`);
						} else if (V.PC.balls >= 9) {
							t.push(`huge`);
						} else if (V.PC.balls >= 5) {
							t.push(`big`);
						}
						t.push(`不用任何手来抚摸你的睾丸。在口交期间温柔地调戏你的睾丸可能实际上不会增加射精量，但${he}所表现出的关心表明这个饥渴的妓女可能相信它会。`);
					}
				}
			} else {
				t.push(`${He}算不上出色的口交奴隶，所以在${he}还算卖力地忙活了一阵之后，你双手捧住${his}的头，操${his}的脸。并不残忍，但充满彻底的支配感。${He}还能呼吸，但${he}必须集中精神才能做到，任由你强暴${his} ${canPenetrateThroat(V.PC) ? `throat` : `face`} like a good little bitch.`);
			}
			t.push(`当你射精时，你会尽可能地向里顶入，`);
			if (V.PC.balls >= 30) {
				t.push(`将一股又一股超量的精液灌进${his}的喉咙，用你的精液不断撑大${his}的胃。`);
			} else if (V.PC.balls >= 14) {
				t.push(`把你巨大的精液灌进${him}体内，直到${he}作呕。`);
			} else if (V.PC.balls >= 9) {
				t.push(`把你大量的精液深深地射进${him}体内。`);
			} else {
				t.push(`把你的精液射进${him}深处。`);
			}
			t.push(`Denied the`);
			if (canTaste(slave)) {
				t.push(`taste`);
			} else {
				t.push(`feeling`);
			}
			t.push(`并收集了大部分你的精液，沉积在深处，远远超出${his}。`);
			if (canTaste(slave)) {
				t.push(`taste buds,`);
			} else {
				t.push(`tongue,`);
			}
			t.push(`${he} 紧紧包裹住你的阴茎，${he} 将 ${his} 的头向后拉起并离开你的鸡巴，把残留的液滴从你体内吸出并落到 ${his} 的舌头上。${He} 吞了下去，发出一个`);
			if (slave.trust > 20) {
				t.push(`contented`);
			} else {
				t.push(`relieved`);
			}
			t.push(`叹了口气，<span class="hotpink">深情地仰望着你。</span>`);
			seX(slave, "oral", V.PC, "penetrative");
			slave.devotion += 5;
			App.Events.addParagraph(frag, t);
			return frag;
		}
	}
};
