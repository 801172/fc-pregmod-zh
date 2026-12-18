App.Events.RESSIgnorantHorny = class RESSIgnorantHorny extends App.Events.BaseEvent {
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
				s => s.devotion <= 50,
				s => s.devotion >= -20,
				s => s.weekAcquired > 0,
				s => V.week - s.weekAcquired < 10,
				s => s.energy > 20,
				s => s.anus !== 0,
				s => s.vagina !== 0,
				s => s.lusty > 0,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(
			`检查日程上的第一项是`,
			App.UI.DOM.combineNodes(contextualIntro(PC, eventSlave, true), ","),
			`当你看着 ${him} 走进你的办公室时，你注意到 ${his} 在成为合格性奴隶的道路上出现了几个好迹象。${He} 顺从地走进来，没有假装对此感到兴奋，但也没有犹豫。最棒的是，`
		);
		if (eventSlave.chastityPenis && canAchieveErection(eventSlave)) {
			r.push(`${he}因${his}的贞操装置里空间不足而难受地扭动。`);
		} else if (eventSlave.dick > 4 && canAchieveErection(eventSlave)) {
			r.push(`${he} 此时正勃起着，半硬的阴茎在 ${his} 的大腿上摇晃，随着 ${he} 的行走显得格外淫秽。`);
		} else if (eventSlave.dick > 2 && canAchieveErection(eventSlave)) {
			r.push(`${his} 的阴茎半硬，随着 ${he} 的行走而淫荡地摆动。`);
		} else if (eventSlave.dick > 0 && canAchieveErection(eventSlave)) {
			r.push(`${his}可怜的小婊子阴茎半硬。`);
		} else if (eventSlave.dick > 6) {
			r.push(`${his}硕大的阴茎微微充血，滴着前列腺液。`);
		} else if (eventSlave.dick > 0) {
			r.push(`${his} 柔软的母狗阴茎正在滴落分泌物。`);
		} else if (eventSlave.labia > 1) {
			r.push(`${his} 可爱的阴唇泛红而湿润。`);
		} else if (eventSlave.clit > 1) {
			r.push(`${his} 崇高的母狗按钮坚硬地勃起。`);
		} else if (eventSlave.vagina === -1) {
			r.push(`${he} 不自觉地把${his}的屁股露了出来。被那里fuck是${his}主要的性出口，现在${he}没有生殖器了。`);
		} else {
			r.push(`${his} 的阴道泛红且湿润。`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		if (eventSlave.aphrodisiacs > 0 || eventSlave.inflationType === "aphrodisiac") {
			r.push(`在${his}体内奔涌的催情药让${him}急切地想要立刻释放。`);
		} else if (eventSlave.piercing.genitals.smart && eventSlave.clitSetting !== "none") {
			r.push(His);
			if (eventSlave.vagina > -1) {
				r.push(`clit`);
			} else {
				r.push(`frenulum`);
			}
			r.push(`穿刺保持了${his}的兴奋状态，以便于${his}检查。`);
		} else {
			r.push(`奴隶食物中温和的春药显然已经积累了一些兴奋感，而 ${he} 最近没能处理这个问题。`);
		}
		r.push(`${He}和你在一起的时间还不长；仅仅才${V.week-eventSlave.weekAcquired > 1 ? `${V.week-eventSlave.weekAcquired} weeks` : `week`} 自从 ${he} 成为你的奴隶以来。${He} 可能并未完全意识到 ${his} 的性欲正在被改变。新奴隶不会被告知你强行激发性需求的能力究竟有多强。让一个新来的 ${girl} 去怀疑 ${he} 所感受到的某些情欲是否自然，并猜想 ${he} 不过是个活该做性奴的肮脏荡妇，这可能会很有用。`);

		App.Events.addParagraph(node, r);

		let choices = [new App.Events.Result(`告诉${him}真相`, truth)];
		if (eventSlave.fetish !== "cumslut" || eventSlave.fetishKnown !== 1) {
			choices.push(new App.Events.Result(`用口交换取释放`, trade));
		}
		if (eventSlave.fetish !== "buttslut" || eventSlave.fetishKnown !== 1) {
			if (eventSlave.vagina === -1 && eventSlave.attrXY <= 65) {
				choices.push(new App.Events.Result(`让${him}像女孩一样高潮`, cum));
			} else if (eventSlave.vagina > -1) {
				choices.push(new App.Events.Result(`致力于拓宽${his}的性视野`, broaden));
			}
		}
		App.Events.addResponses(node, choices);

		function truth() {
			let frag = document.createDocumentFragment();
			r = [];
			r.push(`你解释了……的效果`);
			if (eventSlave.aphrodisiacs > 0 || eventSlave.inflationType === "aphrodisiac") {
				r.push(`sex drugs`);
			} else if (eventSlave.piercing.genitals.smart && eventSlave.clitSetting !== "none") {
				r.push(`advanced`);
				if (eventSlave.vagina > -1) {
					r.push(`clit`);
				} else {
					r.push(`frenulum`);
				}
				r.push(`piercing`);
			} else {
				r.push(`slave food`);
			}
			r.push(`片刻。${his}恍然大悟`);
			if (eventSlave.faceShape !== "normal") {
				r.push(eventSlave.faceShape);
			}
			r.push(
				`脸上。`,
				Spoken(eventSlave, `"Yes ${Master},"`),
				`${he} 轻声${say}，主要还是为了争取时间组织回答。`,
				Spoken(eventSlave, `"呃。不过我真的很想射精，拜托你，fuck我一下好吗？拜托，拜托，${Master}，拜托fuck我一下吧。`)
			);
			if (eventSlave.vagina > 0 && eventSlave.preg > eventSlave.pregData.normalBirth/4 && canDoVaginal(eventSlave)) {
				r.push(Spoken(eventSlave, `my pregnant pussy."`));
			} else if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
				r.push(`me."`);
			} else if (canDoAnal(eventSlave)) {
				r.push(`my butt."`);
			} else {
				if (eventSlave.vagina > 0 && eventSlave.preg > eventSlave.pregData.normalBirth/4) {
					r.push(Spoken(eventSlave, `my pregnant pussy.`));
				} else if (eventSlave.vagina > 0) {
					r.push(`me.`);
				} else {
					r.push(`my butt.`);
				}
				r.push(Spoken(eventSlave, `我现在非常需要，拜托撕掉我的贞操带并疯狂地fuck我。"`));
			}
			r.push(`乞求时隐约带着一丝尴尬`);
			if (PC.dick !== 0) {
				r.push(`a hard`);
				if (PC.vagina !== -1) {
					r.push(`futa`);
				}
				r.push(`dicking`);
			} else {
				r.push(`your strap-on`);
			}
			r.push(`在${his}脸上闪过，但对性释放的希望很快将其熄灭。`);
			App.Events.addParagraph(frag, r);

			r = [];
			if (canDoAnal(eventSlave) || canDoVaginal(eventSlave)) {
				r.push(`${He}如释重负地呻吟，当你的`);
				if (PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`phallus`);
				}
				r.push(
					`进入${him}。${He}没有立刻高潮，但${he}知道甜美的释放即将到来。你让${him}躺在书桌上，${his}仰面朝天，而${he}正参与${his}自己的性屈辱——为${his}把双腿大大分开供你使用。“哦……”${he}在你操${him}时呻吟道，`,
					Spoken(eventSlave, `“谢谢你告诉我为什么我会有这种感觉，${Master}。我猜我现在，哦，就是这样了？哦，哦，感觉太、太好了！对！啊——！”`)
				);
				if (PC.dick !== 0) {
					r.push(His);
					if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
						r.push(`cunt`);
					} else {
						r.push(`asshole`);
					}
					r.push(`紧贴着你的 shaft，令人愉悦地收紧，当 ${he} 高潮时。`);
				} else {
					r.push(`${He}在 climax 时颤抖着。`);
				}
				r.push(`${He}在余韵中<span class="trust inc">信任地</span>朝你微笑，`);
				if (eventSlave.balls > 0) {
					r.push(`${his} ejaculate`);
					if (eventSlave.chastityPenis === 1) {
						r.push(`从${his}的贞操笼中渗出的，`);
					} else {
						r.push(`glistening on ${his}`);
						if (eventSlave.belly > 1500) {
							r.push(belly);
							if (eventSlave.bellyPreg >= 1500) {
								r.push(`gravid`);
							}
						}
						r.push(`belly,`);
					}
				}
				r.push(`感动于你会如此坦诚地告诉${him}这种事。`);
				if (eventSlave.vagina > 0 && canDoVaginal(eventSlave)) {
					r.push(VCheck.Both(eventSlave, 1));
				} else {
					r.push(VCheck.Anal(eventSlave, 1));
				}
			} else {
				r.push(`${He}在你把${him}拉到腿上亲热时情欲地呻吟。“哦，”当你把手抚过${his}时，${he}呻吟道`);
				if (eventSlave.boobsImplant >= 1000 && (eventSlave.boobsImplant/eventSlave.boobs) >= .60) {
					r.push(`bimbo`);
				} else if (eventSlave.boobs >= 1000 && eventSlave.butt > 5 && eventSlave.hips > 0) {
					r.push(`fecund`);
				} else if (eventSlave.boobs >= 1000 && eventSlave.butt > 5) {
					r.push(`voluptuous`);
				} else if (eventSlave.weight > 190) {
					r.push(`voluminous`);
				} else if (eventSlave.belly >= 5000) {
					if (eventSlave.bellyPreg >= 3000) {
						r.push(`gravid`);
					} else if (eventSlave.bellyImplant >= 3000) {
						r.push(`rounded`);
					} else {
						r.push(`swollen`);
					}
				} else if (eventSlave.weight > 30) {
					r.push(`soft`);
				} else if (eventSlave.muscles > 30) {
					r.push(`ripped`);
				} else if (eventSlave.muscles > 5) {
					r.push(`toned`);
				} else if (eventSlave.boobs >= 500) {
					r.push(`sultry`);
				} else {
					r.push(`needy`);
				}
				r.push(
					`body,`,
					Spoken(eventSlave, `“谢谢你告诉我为什么我会有这种感觉，${Master}。我猜，哦，我现在就是这样了？”`),
					`你奖励${him}领悟到了这一点，方式是`
				);
				switch (eventSlave.nipples) {
					case "huge":
						r.push(`轻抚 ${his} 淫秽挺立的乳头。`);
						break;
					case "flat":
						r.push(`拨弄 ${his} 露出的乳头。`);
						break;
					case "puffy":
						r.push(`捧着并抚摸 ${his} 膨胀的乳头。`);
						break;
					case "partially inverted":
						r.push(`调情 ${his} 完全暴露的乳头。`);
						break;
					case "inverted":
						r.push(`挤压${his}松软的乳晕，直到${his}倒置的乳头露出来，供你挑逗。`);
						break;
					case "fuckable":
						r.push(`将手指深入到${his}的乳头中。`);
						break;
					default:
						r.push(`摆弄 ${his} ${eventSlave.nipples} 的乳头。`);
				}
				r.push(`积压已久的${girl}如此渴望释放，仅凭乳头刺激你就能感受到${him}因狂喜而颤抖。`);
				r.push(Spoken(eventSlave, `"哦，哦，感、感觉太棒了！是的！啊！"`));
				r.push(`${He} 在高潮中颤抖，微笑着 <span class="trust inc"> 信任地 </span> 看着你，在余韵中。`);
				if (eventSlave.balls > 0) {
					r.push(`${his} ejaculate`);
					if (eventSlave.chastityPenis === 1) {
						r.push(`从${his}的贞操笼中渗出的，`);
					} else {
						r.push(`glistening on ${his}`);
						if (eventSlave.belly > 1500) {
							r.push(belly);
							if (eventSlave.bellyPreg >= 1500) {
								r.push(`gravid`);
							}
						}
						r.push(`belly,`);
					}
				}
				r.push(`感动于你会如此坦诚地告诉${him}这种事。`);
				seX(eventSlave, "mammary", PC, "penetrative");
			}
			eventSlave.trust += 4;
			eventSlave.lusty = 0;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function trade() {
			const hands = (hasBothArms(eventSlave)) ? `hands` : `hand`;
			let frag = document.createDocumentFragment();
			r = [];
			r.push(`你不置可否地指出，${he}似乎准备好高潮了。`);
			r.push(
				Spoken(eventSlave, `"Yes ${Master}!"`),
				`${he} squeals, too`
			);
			if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -50) {
				r.push(`horny`);
			} else {
				r.push(`stupid`);
			}
			r.push(`注意到讽刺。你内心叹气，从桌边往后靠了靠，意味深长地向下瞥了一眼，示意你的`);
			if (PC.dick !== 0) {
				r.push(`dick`);
				if (PC.vagina !== -1) {
					r.push(`and pussy`);
				}
			} else {
				r.push(`girl parts`);
			}
			r.push(r.pop() + `. ${He}急忙过来，几乎在${his}急切中把${himself}扔到你脚边。“自慰吧。”你说，这是专横的命令，而非善意的许可。${He}呻吟着，声音没入你的`); // TODO: review talking PC
			if (PC.dick !== 0) {
				r.push(`cock`);
			} else {
				r.push(`cunt`);
			}
			r.push(`带着感激，如同${he}`);
			if (canDoVaginal(eventSlave)) {
				if (eventSlave.dick > 0 && !(eventSlave.chastityPenis)) {
					r.push(`一只手环住${his}的阴茎，另一只手滑入${his}的阴道。`);
				} else {
					r.push(`为${his}的阴部潜入水中`);
					if (hasBothArms(eventSlave)) {
						r.push(`both hands.`);
					} else {
						r.push(`${his} hand.`);
					}
				}
			} else if (eventSlave.dick > 0 && !(eventSlave.chastityPenis)) {
				if (canAchieveErection(eventSlave)) {
					if (eventSlave.dick > 4) {
						r.push(`将 ${his} ${hands} 包裹在 ${his} 巨大的阴茎上。`);
					} else if (canDoAnal(eventSlave) && eventSlave.prostate > 0) {
						r.push(`握住了${his}跳动的阴茎，然后绕到后面用手指触摸${his}的臀部并刺激${his}的前列腺。${his}`);
					} else {
						r.push(`握住了${his}勃起的阴茎。`);
					}
				} else {
					if (eventSlave.dick > 4) {
						r.push(`向${his}巨大柔软的阴茎俯冲`);
						if (hasBothArms(eventSlave)) {
							r.push(`both hands.`);
						} else {
							r.push(`${his} hand.`);
						}
					} else {
						r.push(`向下伸手去抚弄${his}疲软的阴茎。`);
					}
				}
			} else if (canDoAnal(eventSlave)) {
				if (eventSlave.dick === 0) {
					r.push(`向下并绕过去抚摸${his}`);
					if (canDoAnal(eventSlave)) {
						r.push(`anus and`);
					}
					r.push(`perineum.`);
				} else {
					if (eventSlave.vagina === -1) {
						r.push(`伸手绕过去用手指捅${his}的屁股，因为那是${his}唯一的洞。`);
					} else if (eventSlave.chastityVagina === 1) {
						r.push(`伸手去摸 ${his} 的屁股，因为 ${his} 的阴道被贞洁带束缚着。`);
					} else {
						r.push(`为${his}的阴部潜入水中`);
						if (hasBothArms(eventSlave)) {
							r.push(`both hands.`);
						} else {
							r.push(`${his} hand.`);
						}
					}
				}
			} else if (eventSlave.vagina === -1 && eventSlave.dick === 0) {
				if (eventSlave.balls > 4) {
					r.push(`捧着 ${his} 焦虑的睾丸，按摩它们并鼓励它们释放积聚的精液。`);
				} else {
					r.push(`向下并绕过去抚摸${his}`);
					if (canDoAnal(eventSlave)) {
						r.push(`anus and`);
					}
					r.push(`perineum.`);
				}
			} else {
				r.push(`将 ${his} ${hands} 带到 ${his} 乳房上`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`tease ${his} erect`);
				} else {
					r.push(`finger ${his} swollen`);
				}
				r.push(`nipples.`);
			}
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`${He}极度压抑，且与`);
			if (PC.dick !== 0) {
				r.push(`你的阴茎在${his}嘴里`);
				if (PC.vagina !== -1) {
					r.push(`先是，随后 ${his} 的舌头沿着你的阴唇颤动`);
				}
			} else {
				r.push(`${his} 嘴在你的 cunt 上`);
			}
			r.push(r.pop() + `。这段小小的成长经历所造成的心理影响无法精确控制。在接下来的几天里，你注意到每当`);
			if (canSee(eventSlave)) {
				r.push(`${he} sees you,`);
			} else {
				r.push(`you see ${him},`);
			}
			if (random(0, 1) === 1) {
				r.push(`${he}下意识地舔了舔${his}嘴唇。${He}似乎正开始养成一种可爱的<span class="fetish gain">口唇依恋。</span>`);
				eventSlave.fetish = "cumslut";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
			} else {
				r.push(`${he}流露出复杂的心情。当${he}用${his}的嘴取悦你、让你达到性高潮时，那种令人震惊的亲密感似乎正<span class="devotion inc">影响着${him}。</span>`);
				eventSlave.devotion += 4;
			}
			seX(eventSlave, "oral", PC, "penetrative");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function cum() {
			let frag = document.createDocumentFragment();
			r = [];
			r.push(`你命令${him}把${his}屁股撅到你的书桌上。${He}服从了，不过仍带着一丝忐忑。${He}像性奴该做的那样把${his}屁股朝向你，也没有扭过头去`);
			if (canSee(eventSlave)) {
				r.push(`see`);
			} else {
				r.push(`feel`);
			}
			r.push(`你在${him}身后做什么，但${he}因意识到这一点而僵住了`);
			if (PC.dick !== 0) {
				r.push(`几乎肯定有一个坚硬的`);
				if (PC.vagina !== -1) {
					r.push(`futa`);
				}
				r.push(`dick about`);
			} else {
				r.push(`你几乎肯定要戴上假阳具`);
			}
			r.push(`滑进${his}那少女般的屁眼。${He}说得没错，${he}轻轻呻吟着，`);
			if (PC.dick !== 0) {
				r.push(`your cockhead`);
				if (PC.vagina !== -1) {
					r.push(r.pop() + `，而你还贴心地用了一点自己的淫水润滑了它，`);
				}
			} else {
				r.push(`its broad tip`);
			}
			if (eventSlave.anus > 2) {
				r.push(`轻松地滑入${his}妓女的肛门。`);
			} else if (eventSlave.anus === 2) {
				r.push(`滑入 ${his} 经验丰富的后穴。`);
			} else {
				r.push(`强行挤进${his}紧致的括约肌。`);
			}
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当你fuck ${him}时，你把${his}的躯干拉上来以便玩弄${his}`);
			if (eventSlave.boobs > 2000) {
				r.push(`udders`);
			} else if (eventSlave.boobs > 800) {
				r.push(`tits`);
			} else {
				r.push(`nipples`);
			}
			r.push(`并在${his}耳边低语操纵。你告诉${him}，${he}快要像女孩一样高潮了。${He}什么也没说，但${his}的肢体语言流露出不解。你告诉${him}，女孩被操的时候会高潮。她们高潮是在`);
			if (PC.title === 1) {
				r.push(`guys`);
			} else {
				r.push(`their betters`);
			}
			r.push(`把他们的鸡巴插进去。${He}哭了起来，因羞耻与屈辱而抽泣，尽管${he}颤抖着，`);
			if (eventSlave.balls > 0) {
				r.push(`squirts cum.`);
			} else {
				r.push(`dribbles ejaculate.`);
			}
			r.push(`下次${he}见到你时，`);
			if (random(0, 1) === 1) {
				r.push(`${he}明显鼓起${his}勇气，挑逗地<span class="fetish gain">把${his}的屁股献给你。</span>`);
				eventSlave.fetish = "buttslut";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
			} else {
				r.push(`${he}设法阻止了${himself}崩溃，并且似乎正<span class="devotion inc">努力</span>说服${himself}，${he}是个女孩。`);
				eventSlave.devotion += 4;
			}
			r.push(VCheck.Anal(eventSlave, 1));
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function broaden() {
			let frag = document.createDocumentFragment();
			r = [];
			r.push(`${He}似乎对${his}火热的小穴关注得有点过头了。你命令${him}爬上你的书桌，${he}急切地服从了，${his}`);
			if (canSee(eventSlave)) {
				r.push(`${App.Desc.eyesColor(eventSlave)} 闪耀`);
			} else {
				r.push(`facial expression filled`);
			}
			r.push(`with lust.`);
			if (canSee(eventSlave)) {
				r.push(`They focus`);
			} else {
				r.push(`${He} focuses`);
			}
			r.push(`on`);
			if (PC.dick !== 0) {
				r.push(`你的阴茎，当你将其举起时，`);
				if (PC.vagina !== -1) {
					r.push(`更不用说它底部的阴道，`);
				}
			} else {
				r.push(`你跨步穿上假阳具时，`);
			}
			r.push(`. 而${he}正要表达${his}感激，这时你把那个正坐在你书桌边缘、${his}双腿分开让你能够接触到${his}阴部的奴隶推倒在${his}背上。${He}几乎来不及重新调整${himself}，${he}就感到`);
			if (eventSlave.anus > 2) {
				r.push(`${his}松弛的屁股里突然一阵胀满感。`);
			} else if (eventSlave.anus === 2) {
				r.push(`一种在${his}体验过的屁股里的存在感。`);
			} else {
				r.push(`有什么东西开始往 ${his} 可怜的小屁股里顶。`);
			}
			App.Events.addParagraph(frag, r);

			r = [];
			r.push(`${He}无法掩饰${his}的失望，但尚有理智没有抗议，因为你狠狠地操${him}的屁股，力道大到${his}`);
			if (eventSlave.boobs > 2000) {
				r.push(`荒谬的乳房几乎在每次抽动时都打到${him}的脸上`);
			} else if (eventSlave.boobs > 800) {
				r.push(`丰满的乳房四处晃动`);
			} else {
				r.push(`boobs bounce`);
			}
			if (eventSlave.belly >= 10000) {
				r.push(`绷紧的腹部被向后压`);
			}
			r.push(r.pop() + `. ${His}的高潮悄然逼近${him}，又出其不意地袭来，迫使${him}发出一声尖叫，同时${his}的括约肌不由自主地收紧。${He}小心翼翼地起身，明显感到酸痛，`);
			if (random(0, 1) === 1) {
				r.push(`而且看起来心事重重。${He}漫不经心地伸手过去，若有所思地按摩${his}被操得熟透的后穴，咬着${his}下唇，${he}则在探查。也许，${he}似乎在想，<span class="fetish gain">肛交很有趣？</span>`);
				eventSlave.fetish = "buttslut";
				eventSlave.fetishKnown = 1;
				eventSlave.fetishStrength = 10;
			} else {
				r.push(`但<span class="devotion inc">还是尽了${his}最大的努力</span>，让自己看起来心怀感激。${He}知道${he}是个性奴隶，不能对被人操屁股这种小事挑三拣四。`);
				eventSlave.devotion += 4;
			}
			r.push(VCheck.Anal(eventSlave, 1));
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
