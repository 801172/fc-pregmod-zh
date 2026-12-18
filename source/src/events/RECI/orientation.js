App.Events.RECIOrientation = class RECIOrientation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => this.validSlave(s),
				s => s.assignment !== Job.QUARTER,
				s => s.attrXY > 50,
				s => s.anus !== 0,
				s => s.vagina !== 0,
				s => (canDoAnal(s) || canDoVaginal(s)),
				s => s.devotion >= 10,
				canStand,
				canTalk,
				canHear,
				hasBothLegs,
			]
		];
	}

	validSlave(slave) {
		return V.RECheckInIDs.some((a) => (a.ID === slave.ID && a.type === "orientation"));
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, his, him, himself, girl} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const desc = SlaveTitle(eventSlave);

		V.RECheckInIDs.deleteWith((s) => s.ID === eventSlave.ID && s.type === "orientation");

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`是今天检查日程上的第二个奴隶。${He}赤裸着身体来到你的办公室，发现第一个检查进行得有点久。在${him}之前的奴隶正顺从地骑着`);
		if (V.PC.dick === 0) {
			t.push(`你较大的假阳具之一。`);
		} else {
			t.push(`你的阴茎。`);
		}
		t.push(`${He}耐心等待，但并未试图隐藏对${his}的兴奋之情，`);
		if (canSee(eventSlave)) {
			t.push(`lewd sight.`);
		} else {
			t.push(`皮肉相击的声音。`);
		}
		t.push(`${He} 显然想排在下一个；`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`${his} 的贞操笼正在滴着前列腺液，而 ${he} 显然对同时感到兴奋和不愿忍受阴茎在其中勃起感到不适。`);
		} else if (canAchieveErection(eventSlave)) {
			t.push(`${his} 的阴茎痛苦地勃起，`);
		} else if (eventSlave.dick > 6) {
			t.push(`精液开始在${his}那不人道的阴茎尖端形成珠状，`);
		} else if (eventSlave.dick > 0) {
			t.push(`${his}那可怜地软垂的阴茎几乎在滴着前液，`);
		} else if (eventSlave.clit > 0) {
			t.push(`${his} 大阴蒂明显勃起，`);
		} else {
			t.push(`${his}的阴唇上泛着光泽，`);
		}
		t.push(`${his} nipples are`);
		if (eventSlave.nipples !== "fuckable") {
			t.push(`stiff,`);
		} else {
			t.push(`swollen tight,`);
		}
		t.push(`而${he}也开始有些喘息急促。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`当你完事，并轻拍一下屁股打发那个你刚操过的奴隶离开后，你坐下来检查${eventSlave.slaveName}。就在你这么做时，`);
		if (V.PC.dick === 0) {
			t.push(`你那造型相当逼真的阳具晃荡着`);
		} else {
			t.push(`你的半硬但依然相当威武的阴茎下垂着`);
		}
		t.push(`在你的双腿之间，仍然沾着与前一位受检者交媾后的润滑液。`);
		if (canSee(eventSlave)) {
			t.push(`${eventSlave.slaveName}'s`);
			t.push(App.Desc.eyesColor(eventSlave));
			t.push(`focus`);
		} else {
			t.push(`${eventSlave.slaveName} focuses`);
		}
		t.push(`以令人痛苦的强度压在上面，`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`而${desc}的贞操笼开始让${him}更加难受。`);
		} else if (canAchieveErection(eventSlave)) {
			t.push(`并且${desc}坚硬的鸡巴释放出一串前列腺液。`);
		} else if (eventSlave.dick > 6) {
			t.push(`而${desc}那尺寸过大的阴茎已经胀到最大。`);
		} else if (eventSlave.dick > 0) {
			t.push(`而${desc}那疲软的阴茎虚弱地抽动了一下。`);
		} else if (eventSlave.clit > 0) {
			t.push(`并且 ${desc} 的阴蒂，如果可能的话，变得更加红润和勃起。`);
		} else {
			t.push(`办公室里女性性兴奋的气味愈发明显。`);
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`你突然清晰地记得${he}在${he}成为你的奴隶时的样子。那时${He}可不喜欢那话儿，但${he}现在显然已经回心转意了。`);
		if (V.PC.dick === 0) {
			t.push(`哪怕是一根逼真的假阳具，也足以让 ${him} 燥热难耐。`);
		}
		t.push(`你一时冲动，问${him}${he}是否还记得${he}过去对阴茎的感觉。${He}犹豫了一下，不知该如何回答，但最终决定诚实为上，咯咯笑着，`);
		t.push(Spoken(eventSlave, `"是的，${Master}。我确实如此。我是指，并不是所有时间。很容易忘记我曾经并不是这样一个饥渴的妓女。"`));
		t.push(`${He} 笑了，笑声里带着一丝懊悔。`);
		if (eventSlave.energy > 95) {
			t.push(Spoken(eventSlave, `“我现在太想要了，谁上都行。我是说，要不是这本来就是做奴隶的本分，我谁都会让上。”`));
		} else if (eventSlave.fetish === "cumslut" && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `"鸡鸡真热。光是想想它们就让我全身兴奋。它们跳动、温暖，然后射精……"`));
			t.push(`${He} trails off.`);
			t.push(Spoken(eventSlave, `"Sorry, got distracted.`));
		} else if (eventSlave.fetish === "buttslut" && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `"我以前不知道当时肛交有多好玩。"`));
		} else if (eventSlave.fetish === "pregnancy" && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `"我当时还不知道接受一次新鲜的精液射入会感觉这么好。"`));
		} else {
			t.push(Spoken(eventSlave, `"男人真是太性感了——又高大又强壮，肌肉发达。`));
		}
		if (V.PC.title === 1) {
			t.push(Spoken(eventSlave, `而且被这样英俊的男人拥有也很有帮助。"`));
		} else {
			t.push(Spoken(eventSlave, `我也不是不喜欢女士。”`));
		}
		t.push(`${He} 弓起 ${his} 的背，朝你眨着 ${his} 的眼睛。`);
		t.push(Spoken(eventSlave, `"A lot."`));
		App.Events.addParagraph(node, t);


		App.Events.addResponses(node, [
			new App.Events.Result(`${He}想要鸡巴。把鸡巴给${him}`, dicking),
			new App.Events.Result(`派${him}去健身房四处散播那种吸引力`, gymService),
		]);

		function dicking() {
			const arms = hasBothArms(eventSlave) ? "arms" : "arm";

			t = [];
			t.push(`你`);
			if (V.PC.belly >= 10000) {
				t.push(`push yourself`);
			} else {
				t.push(`rise fluidly`);
			}
			t.push(`out of your chair,`);
			if (canSee(eventSlave)) {
				t.push(`指着地板`);
				if (eventSlave.belly >= 100000 || eventSlave.boobs > 50000) {
					t.push(`at ${his} 脚。`);
				} else {
					t.push(`in front of ${him}.`);
				}
			} else {
				t.push(`命令${him}准备${himself}。`);
			}
			t.push(`${He}无需进一步指示，急忙俯身将${his}的嘴放到阴茎的高度。${He}`);
			if (V.PC.dick === 0) {
				t.push(`给你 strapon 吸吮`);
			} else {
				t.push(`sucks you off`);
				if (V.PC.vagina !== -1) {
					t.push(`and eats you out`);
				}
			}
			t.push(`with relish,`);
			if (V.PC.belly >= 10000) {
				t.push(`头发搔弄着你小腹的下方，`);
			} else {
				t.push(`仰慕地抬头望着你`);
			}
			t.push(`当${he}有节奏地使${his}的双唇上下移动`);
			if (V.PC.dick === 0) {
				t.push(`the`);
			} else {
				t.push(`your`);
			}
			t.push(`粗大的茎身。这样过了一会儿，你抽出`);
			if (V.PC.dick === 0) {
				t.push(`the phallus`);
			} else {
				t.push(`yourself`);
			}
			t.push(`伴着一声美妙的爆裂声挣脱出来，并把奴隶拖`);
			if (canWalk(eventSlave)) {
				t.push(`to ${his} feet`);
			} else {
				t.push(`upright`);
			}
			t.push(`${his}背对着你。你抓住${his}`);
			if (hasAnyArms(eventSlave)) {
				t.push(`${arms}`);
			} else {
				t.push(`shoulders`);
			}
			t.push(`in a firm hold and`);
			// TODO: fucking height
			if (V.PC.belly >= 1000) {
				t.push(`guide ${him} forward`);
				if (eventSlave.belly >= 300000) {
					t.push(`到${his}的${belly}肚子上`);
				}
			} else {
				t.push(`把${him}拉得踮起脚尖`);
			}
			t.push(`（发情的${girl}满怀期待地咯咯笑起来），然后挺进`);
			if (eventSlave.weight > 10) {
				t.push(`${his}丰腴大腿间的柔软缝隙。`);
			} else {
				t.push(`${his}大腿间的缝隙。`);
			}
			t.push(`This motion slides`);
			if (V.PC.dick === 0) {
				t.push(`the strap-on`);
			} else {
				t.push(`your hard dick`);
			}
			if (eventSlave.vagina > -1) {
				t.push(`贴着${his}湿润的阴唇，`);
			} else if (eventSlave.scrotum > 0) {
				t.push(`against ${his} 肛门 and then past ${his} 睾丸袋,`);
			} else {
				t.push(`沿着${his}敏感的会阴，`);
			}
			t.push(`引得一声震惊的抽气，随后是一阵绵长的愉悦呻吟。${He}随着${himself}一起耸动`);
			if (V.PC.dick === 0) {
				t.push(`the phallus`);
			} else {
				t.push(`your shaft`);
				if (V.PC.vagina !== -1) {
					t.push(`and mons`);
				}
			}
			t.push(`毫无羞耻地，转过头来在你身上落下无数亲吻`);
			if (V.PC.belly >= 10000) {
				t.push(`baby bump.`);
			} else {
				t.push(`jawline and neck.`);
			}
			t.push(`当你轻轻把${his}的脸从你面前推开时，用`);
			if (V.PC.belly >= 10000) {
				t.push(`leaning into ${him},`);
			} else {
				t.push(`将${his}的躯干向前倾，`);
			}
			t.push(`${he}因失去贴近而轻哼了一声，但当你压上你的`);
			if (V.PC.dick === 0) {
				t.push(`strap-on`);
			} else {
				t.push(`dick`);
			}
			if (canDoVaginal(eventSlave)) {
				t.push(`进入${him}。${He}开始喘息着喊出你的名字，发出爱慕的呻吟，并无意义地恳求，而${he}立刻达到高潮。${He}呻吟着`);
				if (canDoAnal(eventSlave)) {
					t.push(`抽出来时受到过度刺激，而当你立刻换到 ${his} 加倍刺激时，又呜咽起来`);
					if (eventSlave.anus > 2) {
						t.push(`loose`);
					} else if (eventSlave.anus > 1) {
						t.push(`practiced`);
					} else {
						t.push(`tight`);
					}
					t.push(`臀部。`);
				} else {
					t.push(`过度刺激，但你才刚刚开始；你抓住${his}的臀部，把${him}举起来fuck ${his}`);
					if (eventSlave.vagina > 9) {
						t.push(`abyssal`);
					} else if (eventSlave.vagina > 3) {
						t.push(`gaping`);
					} else if (eventSlave.vagina > 2) {
						t.push(`loose`);
					} else if (eventSlave.vagina > 1) {
						t.push(`practiced`);
					} else {
						t.push(`tight`);
					}
					t.push(`pussy some more.`);
				}
			} else {
				t.push(`against ${his}`);
				if (eventSlave.anus > 2) {
					t.push(`loose`);
				} else if (eventSlave.anus > 1) {
					t.push(`practiced`);
				} else {
					t.push(`tight`);
				}
				t.push(`anus. As you push inside ${him}, ${he} 开始喘息着念出你的名字，呻吟着表达爱慕，并语无伦次地哀求，而且 ${he} orgasms promptly. ${He} 因过度刺激而呻吟，但你才刚刚开始; you grab ${his} hips and hoist ${him} up to fuck ${his} ass some more.`);
			}
			t.push(`You climax there, your tour of ${his} holes completed; ${he} 俯下身再次为你清理干净，然后 <span class="trust inc">thanking you earnestly</span> and taking ${his} 离开，不过在门口还是最后转过身来`);
			if (canSee(eventSlave)) {
				t.push(`最后偷瞄一眼`);
				if (V.PC.dick === 0) {
					t.push(`your strap-on.`);
				} else {
					t.push(`your junk.`);
				}
			} else {
				t.push(`稍稍幻想一下下次${he}与……亲热。`);
				if (V.PC.dick === 0) {
					t.push(`your strap-on.`);
				} else {
					t.push(`your junk.`);
				}
			}
			eventSlave.trust += 4;
			seX(eventSlave, "oral", V.PC, "penetrative");
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", V.PC, "penetrative");
				if (canDoAnal(eventSlave)) {
					seX(eventSlave, "anal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(eventSlave, 10, 2, V.PC);
					}
				} else {
					seX(eventSlave, "vaginal", V.PC, "penetrative");
					if (canPenetrate(V.PC)) {
						tryKnockMeUp(eventSlave, 10, 0, V.PC);
					}
				}
			} else if (canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", V.PC, "penetrative", 2);
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 10, 1, V.PC);
				}
			}
			return t;
		}

		function gymService() {
			t = [];
			t.push(`你调出一张方舟城的设计图，并`);
			if (canSee(eventSlave)) {
				t.push(`point out a`);
			} else {
				t.push(`详细说明通往附近的路线`);
			}
			t.push(`公共健身房交给${him}；你`);
			if (canHold(eventSlave)) {
				t.push(`递给${him}一张一日通行证，`);
			} else {
				t.push(`把一日通行证系在${his}脖子上，`);
			}
			t.push(`吩咐 ${him} 去下面那里，并让 ${him} 知道 ${he} 今天剩下的时间都会待在那儿。${He} 一脸困惑，见你没有进一步解释，${he} 问道：`);
			t.push(Spoken(eventSlave, `“我在那里该做什么，${Master}？”`));
			t.push(`${he}想要什么，你就告诉${him}。${He}看起来仍有些困惑，但${he}`);
			if (canWalk(eventSlave)) {
				t.push(`heads down`);
			} else {
				t.push(`accepts help down`);
			}
			t.push(`还是去了健身房。当${he}到达那里时，${he}`);
			if (canSee(eventSlave)) {
				t.push(`看到源源不断的肌肉发达的男性市民走进淋浴间，`);
			} else {
				t.push(`听到肌肉发达的男性市民在去淋浴前干得满头大汗，`);
			}
			t.push(`并明白了。${He} 向最近的摄像头愉快地挥手，然后向你吹了个吻，然后走进更衣室。这是自由城市，对一个赤裸的 ${girl} 进入一个男性主导的健身房并没有太多反应。直到 ${he} 从健身房里刚做完力量训练的汗流浃背的男士中挑选出一个，走到他身边，愉快地说，`);
			t.push(Spoken(eventSlave, `"你好！你想和我做爱吗？"`));
			t.push(`他确实如此，<span class="reputation inc">他的许多朋友也一样。</span>事实上，人数多到随着一天过去，淋浴设施就在旁边反而对${him}来说变得很方便。`);
			repX(1250, "event", eventSlave);
			seX(eventSlave, "oral", "public", "penetrative", 5);
			if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative", 5);
				if (canDoAnal(eventSlave)) {
					seX(eventSlave, "anal", "public", "penetrative", 5);
					if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
						knockMeUp(eventSlave, 10, 2, -2);
					}
				} else {
					seX(eventSlave, "vaginal", "public", "penetrative", 5);
					if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
						knockMeUp(eventSlave, 10, 0, -2);
					}
				}
			} else {
				seX(eventSlave, "anal", "public", "penetrative", 10);
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					knockMeUp(eventSlave, 10, 1, -2);
				}
			}
			return t;
		}
	}
};
