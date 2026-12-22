App.Events.RECIFuta = class RECIFuta extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => this.validSlave(s),
				s => s.assignment !== Job.QUARTER,
				s => s.trust >= 10,
				s => s.dick > 0,
				s => s.balls > 0,
				s => s.vagina >= 0,
				canStand,
				canAchieveErection,
				canTalk,
				canHear,
				hasAllNaturalLimbs,
			]
		];
	}

	validSlave(slave) {
		return V.RECheckInIDs.some((a) => (a.ID === slave.ID && a.type === "futa"));
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, hers, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say: say} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);

		V.RECheckInIDs.deleteWith((s) => s.ID === eventSlave.ID && s.type === "futa");

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push(`你正要收尾`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), "'s"));
		t.push(`weekly inspection. The`);
		if (eventSlave.face >= -10) {
			t.push(`pretty`);
		} else {
			t.push(`perky`);
		}
		t.push(`一名扶她正顺从地站在你面前，热情地回答着那些常规问题。${He}在${he}说话时生动地比划着，使得${his}`);
		if (eventSlave.boobs > 8000) {
			t.push(`mind-blowing`);
		} else if (eventSlave.boobs > 4000) {
			t.push(`monstrous`);
		} else if (eventSlave.boobs > 2000) {
			t.push(`enormous`);
		} else if (eventSlave.boobs > 800) {
			t.push(`big`);
		}
		if (eventSlave.boobs >= 300) {
			t.push(`胸部微微晃动，且${his}`);
		}
		if (eventSlave.dick > 5) {
			t.push(`令人难以置信，挺立的阴茎左右摇摆。`);
		} else if (eventSlave.dick > 3) {
			t.push(`巨大的阴茎左右摇摆。`);
		} else if (eventSlave.dick > 1) {
			t.push(`阴茎硬挺地伸出。`);
		} else {
			t.push(`小小的勃起淫荡地扭动。`);
		}
		t.push(`${He}似乎没有注意到，可能是因为对于${him}来说，这种明显的兴奋状态基本上是永久性的。毕竟，这正是前Futanari姐妹想要的。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`显然，${he} 有话要说。当你向 ${him} 问完最后一个问题，正在考虑是打发 ${him} 走，还是操 ${him} 然后再打发 ${him} 走时，${he} 自信地开口了。`);
		t.push(Spoken(eventSlave, `"${Master},"`));
		t.push(`${he} ${say}s.`);
		t.push(Spoken(eventSlave, `我想感谢你。当我们的 Futa Sisters 小组在这里失败时，我非常害怕。我们都害怕得发抖！我们不知道会发生什么，不知道我们会遭到怎样的强奸，被残忍地剖开身体，还是被施以更可怕的酷刑。但你救了我们 ${Master}，你也救了我。跟你在一起时的快感，甚至比跟 Sisters 在一起时更强烈。我以为我得从那个梦中醒来，但我不但没有醒来，反而沉溺得更深，仿佛还在做着最肮脏、最疯狂的梦。谢谢你，谢谢你把我从恐惧的深渊中拉出来，让我在你的掌控下体验那种极致的屈辱与快感。`));
		t.push(`${He}向你行了一个漂亮的半屈膝半鞠躬礼，既优雅又带着诱人的性感。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`${His} ${eventSlave.skin} 脸上只流露出真诚的感激与忠诚。${He} 不知道，${his} 扶她姐妹会之所以失败，是因为你巧妙地破坏了它的财务，迫使它走向毁灭，其成员沦为奴隶。${He} 不知道，${he} 之所以失去多年在一群志同道合的女性中度过的田园般的转变与性自由，是因为你从 ${him} 那里偷走了他们。而 ${he} 也不知道，${he} 刚刚感谢的那个人——感谢其将 ${him} 从 ${him} 所遭遇的最糟糕之事的后果中解救出来——正是那件事的始作俑者。`);
		t.push(Spoken(eventSlave, `"我爱你，${Master}，"`));
		t.push(`${he}说完，满怀期待地对你微笑。`);
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`Love ${him} back`, love, virginityWarningSingle()),
			new App.Events.Result(`用真相击垮${him}`, hate, virginityWarningDouble()),
		]);

		/** @returns {string[]} */
		function love() {
			t = [];
			t.push(`你把双腿翘到桌子上，`);
			if (V.PC.belly < 5000) {
				t.push(`jump`);
			} else {
				t.push(`heft yourself`);
			}
			t.push(`爬上它光滑的表面，${his} 的眼睛追随着`);
			if (V.PC.belly >= 5000) {
				t.push(`你为适应怀孕而采取的细腻却坚定的动作。`);
			} else if (V.PC.boobs >= 300) {
				t.push(`它使你的乳房移动的方式。`);
			} else {
				t.push(`你的肌肉带动身体运动的有力方式。`);
			}
			t.push(`当你轻拍自己的顶部时`);
			if (V.PC.title === 1) {
				t.push(`hard`);
			} else {
				t.push(`soft`);
			}
			t.push(`意味深长地，${he} 开心地咯咯笑着，蹦跳着上前爬上来坐在你的腿上。这一蹦一跳和攀爬构成了一幅相当不错的景象，展现`);
			if (eventSlave.boobs >= 300) {
				t.push(`jiggling tits and`);
			}
			t.push(`挥舞着阴茎，而${he}设法爬到桌子上，让你清楚地看到首先是${his}湿润的阴道，然后是${his}准备好的肛门。`);
			if (V.PC.belly + eventSlave.belly >= 10000) {
				t.push(`${He} 把 ${himself} 摆成某种姿势，以便`);
				if (eventSlave.belly >= 8000) {
					t.push(`${his}`);
					if (eventSlave.bellyPreg >= 3000) {
						t.push(`pregnancy`);
					} else {
						t.push(`swollen middle`);
					}
					t.push(`将允许 ${his} 的两性生殖器接触`);
					if (V.PC.dick !== 0) {
						t.push(`hardness of your`);
						if (V.PC.vagina !== -1) {
							t.push(`勃起和下方的温暖。`);
						} else {
							t.push(`erection.`);
						}
					} else {
						t.push(`你 唤醒 的温暖。`);
					}
				} else if (V.PC.belly >= 8000) {
					t.push(`${He}轻声咕哝着把${himself}滑到你的隆起下方，感受着`);
					if (V.PC.dick !== 0) {
						t.push(`你阴茎的硬度`);
						if (V.PC.vagina !== -1) {
							t.push(`以及更下方的温暖`);
						}
					} else {
						t.push(`你 唤醒 的温暖`);
					}
					t.push(`对抗 ${his} 她的两性生殖器。`);
				} else {
					t.push(`你们需要一点时间找到一个位置，让${his}的两性生殖器能够与`);
					if (V.PC.dick !== 0) {
						t.push(`hardness of your`);
						if (V.PC.vagina !== -1) {
							t.push(`勃起和下方的温暖`);
						} else {
							t.push(`erection`);
						}
					} else {
						t.push(`你 唤醒 的温暖`);
					}
					t.push(`而你们俩的肚子都不会碍事。`);
				}
			} else {
				t.push(`${He} 轻声哼着把${himself}安顿到你腿上，感受着`);
				if (V.PC.dick !== 0) {
					t.push(`你阴茎的硬度`);
					if (V.PC.vagina !== -1) {
						t.push(`以及更下方的温暖`);
					}
				} else {
					t.push(`你 唤醒 的温暖`);
				}
				t.push(`对抗 ${his} 她的两性生殖器。`);
			}
			t.push(`${He} 开始淫荡地贴着 ${himself} 磨蹭，但当你抓住 ${his} 的脸并深吻 ${him} 时停了下来。${He} 回吻着你，发出呻吟，热烈地回应这个吻。`);
			if (eventSlave.boobs > 25000) {
				t.push(`${His} 的乳房太大，你们两人必须紧紧地将身体贴在一起才能接吻，这种愉快的挣扎极大地刺激了 ${his} 的乳头，从 ${he} 嘴里发出的咯咯笑声也能证明这一点。`);
			} else if (eventSlave.boobs > 4000) {
				t.push(`${His} 的胸部如此巨大，以至于面对面接吻时，它会非常坚硬地夹在你们的躯干之间，这极大地刺激了 ${his} 的乳头，从 ${he} 在你嘴里发出的尖叫和笑声中可以看出来。`);
			} else if (eventSlave.boobs + V.PC.boobs > 4000 && V.PC.boobs >= 1000) {
				t.push(`你和 ${him} 之间的胸部数量迫使你们紧紧地将身体挤压在一起，几乎无法呼吸地接吻，这是一场令人愉悦的挣扎，双方的乳头被挤压得发烫，几乎要从胸膛中爆出来。随着 ${he} 在你口中发出尖锐的尖叫和咯咯的笑声，你也不由自主地将嘴唇狠狠地压在 ${hers} 的唇上，唾液混杂着喘息与呻吟，彼此的舌头纠缠在一起，仿佛想要将对方彻底吞噬。`);
			} else if (V.PC.boobs >= 300 || V.PC.title === 0) {
				t.push(`你脱下衣服，没有打破唇吻，将裸露的胸部贴向 ${hers}，温暖而充满爱意地拥抱着。`);
			} else {
				t.push(`你解开衣服却不打破唇吻，将你肌肉发达的胸部紧贴着${his}柔软的乳房，温柔地拥抱。`);
			}
			t.push(`${His} 的兴奋迅速上升，而 ${he} 回到研磨中，`);
			if (V.PC.dick !== 0) {
				t.push(`最终让${himself}热到你的 dick 滑入${him}，几乎在你们都没打算的情况下发生。${He}很快就和你一起达到高潮，精液洒在${his}自己的乳房上。`);
			} else {
				t.push(`将你们两人带入剧烈的高潮。${He} 在 ${his} 自己的乳房上射精，将它们涂满闪闪发光的精液。`);
			}
			t.push(`当${he}靠在桌子上放松时，${his}的喘息使${his}沾满精液的乳房上下起伏，你意识到你刚刚通过隐瞒说了谎，让`);
			if (eventSlave.face >= -10) {
				t.push(`a pretty`);
			} else {
				t.push(`a trusting`);
			}
			t.push(`${girl} 维持着 ${his} 的幻想，以及 <span class="devotion inc">${his} 对你的爱。</span> 在你所有的罪孽中，这或许是最轻的一项。`);
			eventSlave.devotion += 4;
			t.push(VCheck.Vaginal(eventSlave, 1));

			return t;
		}

		/** @returns {string[]} */
		function hate() {
			t = [];
			t.push(`You point at`);
			if (eventSlave.belly >= 300000) {
				t.push(`${his} 的腹部，而 ${he} 向前伏在 ${his} ${belly} 的肚子上，咯咯笑着，${his} 的屁股挑逗地翘起。`);
			} else {
				t.push(`那沙发，还有${he}`);
				if (canWalk(eventSlave)) {
					t.push(`咯咯笑着蹦跳过去，`);
					if (eventSlave.boobs >= 300) {
						t.push(`boobs bouncing.`);
					} else if (eventSlave.weight > 95) {
						t.push(`belly bouncing.`);
					}
				} else {
					t.push(`咯咯笑着爬过去。`);
				}
				t.push(`${He}跳上靠垫，跪着将${his}的臀部诱人地翘起，${his}的躯干俯在背上。`);
			}
			t.push(`${He} 伸手去拉一个`);
			if (eventSlave.butt > 12) {
				t.push(`massive`);
			} else if (eventSlave.butt > 8) {
				t.push(`giant`);
			} else if (eventSlave.butt > 5) {
				t.push(`huge`);
			} else if (eventSlave.butt > 2) {
				t.push(`heavy`);
			} else {
				t.push(`cute`);
			}
			t.push(`将一侧臀部，`);
			if (eventSlave.anus > 2) {
				t.push(`把${his}淫荡的后庭撑得大张`);
			} else if (eventSlave.anus > 1) {
				t.push(`淫荡地撑开${his}的后门`);
			} else {
				t.push(`突出显示 ${his} 紧绷的肛门`);
			}
			t.push(`还炫耀着${his}`);
			if (eventSlave.labia > 1) {
				t.push(`dangling`);
			} else if (eventSlave.labia > 0) {
				t.push(`generous`);
			} else if (eventSlave.vaginaLube > 0) {
				t.push(`wet`);
			}
			t.push(`阴唇。你从后面进入${him}，你的`);
			if (V.PC.dick !== 0) {
				t.push(`turgid dick`);
			} else {
				t.push(`strap-on`);
			}
			t.push(`轻松地滑入 ${his} 的屄中。你的手绕过 ${him}，轻柔地扣住 ${his} 的肩膀，在 ${his} 耳边低语着秘密。你告诉 ${him}，这里的扶她那丽姐妹之所以失败，是因为你暗中破坏了她们。你告诉 ${him}，${he} 之所以成为奴隶，是因为你策划并执行了对 ${his} 的奴役。你还告诉 ${him}，没有哪个奴隶会 `);
			if (V.enduringDevotion > 20) {
				t.push(`会相信 ${him}，如果 ${he} 告诉他们真相，因为他们爱你就像 ${he} 过去那样。`);
			} else {
				t.push(`如果${he}对他们说实话，他们会听${him}的，因为他们不像${he}当初那么天真。`);
			}
			t.push(`As you pour this poison into ${him}, ${he} remains perfectly still, processing the revelation; the only clue to ${his} feelings is ${his} rapidly softening cock. When it has become completely, pathetically limp, a huge sob tears its way out of ${him}. You switch to ${his} anus and assrape ${him} without mercy, forcing ${his} 将瘫软的上身转过半圈，好让你能吻上 ${his} bawling mouth. ${He} 没有反抗，即使你开始尝到顺着 ${his}`);
			if (eventSlave.face >= -10) {
				t.push(`pretty`);
			} else {
				t.push(`broken`);
			}
			t.push(`脸。${He}仍会忠于你，主要是因为别无选择，但${his}对你的信任已经<span class="trust dec">严重受损。</span>`);
			eventSlave.trust = jsRandom(-90, -75);
			t.push(VCheck.Both(eventSlave, 1, 1));

			return t;
		}

		/** @returns {string|null} */
		function virginityWarningSingle() {
			if (V.PC.dick >= 0 && eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			}
			return null;
		}

		/** @returns {string|null} */
		function virginityWarningDouble() {
			if (eventSlave.vagina === 0 && eventSlave.anus === 0) {
				return `此选项将夺走 ${his} 的两处童贞`;
			} else if (eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
			return null;
		}
	}
};
