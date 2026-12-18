App.Events.RETSTopExhaustion = class RETSTopExhaustion extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.PC.belly < 5000
		];
	}

	actorPrerequisites() {
		return [
			[ // event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.rules.release.partner !== 0,
				s => (canDoAnal(s) && s.anus !== 0) || (canDoVaginal(s) && s.vagina !== 0 && s.fetish !== "buttslut"),
				hasAnyArms,
				canWalk,
				canTalk,
				s => (s.assignment !== Job.MASTERSUITE && s.assignment !== Job.CONCUBINE && s.assignment !== Job.QUARTER),
				s => s.rules.living === "luxurious",
				s => s.relationship > 3,
				s => s.devotion > 50,
				s => s.trust > 50
			],
			[ // and her dom
				s => s.fetish !== Fetish.MINDBROKEN,
				s => s.relationshipTarget === this.actors[0],
				isSlaveAvailable,
				s => (s.assignment !== Job.MASTERSUITE && s.assignment !== Job.CONCUBINE && s.assignment !== Job.QUARTER),
				s => s.rules.release.partner !== 0,
				canTalk,
				hasAnyArms,
				canMove,
				s => s.devotion > 20,
				s => s.energy > 80,
				s => (s.dick === 0 || canPenetrate(s)),
				s => (s.fetish === "dom" || s.fetish === "sadist")
			]
		];
	}

	execute(node) {
		const [subSlave, domSlave] = this.actors.map(a => getSlave(a)); // Pay attention! The main slave is the sub here!
		const {
			He, he, his, His, him, himself, wife, girl
		} = getPronouns(subSlave);
		const {
			He2, he2, His2, his2, him2, himself2, wife2, girl2
		} = getPronouns(domSlave).appendSuffix("2");
		const arms = hasBothArms(subSlave) ? "arms" : "arm";
		const belly = bellyAdjective(subSlave);
		const desc = SlaveTitle(subSlave);
		const PC = V.PC;

		const usingAss = (subSlave.fetish === "buttslut" || subSlave.vagina <= 0 || !canDoVaginal(subSlave));

		App.Events.drawEventArt(node, [domSlave, subSlave], ["no clothing", subSlave.clothes]);

		let t = [];

		t.push(`一天傍晚，当你漫步经过奴隶生活区最好的部分时，你听到房间里传来淫靡的啪、啪、啪声。`);
		t.push(App.UI.DOM.slaveDescriptionDialog(subSlave));
		t.push(`and`);
		t.push(contextualIntro(subSlave, domSlave, true));
		t.push(`分一杯羹。他们显然在搞什么名堂，但你还是往里看了。${subSlave.slaveName}显然已经忙了一整天，很累了，但${he}正表现得很乖${subSlave.relationship > 4 ? `${wife}` : `lover`} and letting ${domSlave.slaveName} use ${his} 身体。 ${subSlave.slaveName} is lying`);
		if (subSlave.belly < 5000) {
			t.push(`脸朝下趴在床上，${arms}交叉垫在${his}头下，看起来很放松。${He}在${his}髋部下面塞了几个枕头，把臀部垫高，以便${his} ${subSlave.relationship > 4 ? `${wife2}` : `sweetheart`} can fuck ${him}`);
			if (subSlave.belly >= 1500) {
				t.push(`更舒适，并给${his} ${belly} ${subSlave.bellyPreg >= 3000 ? "pregnancy" : "belly"}在${him}下方留出空间。`);
			} else {
				t.push(`comfortably.`);
			}
		} else {
			t.push(`在${his}一侧的床上，`);
			if (hasBothArms(subSlave)) {
				t.push(`一只手臂支撑着${his}的头，另一只手抚摸着${his} ${belly} ${subSlave.bellyPreg >= 3000 ? "pregnancy" : "belly"}，`);
			} else {
				t.push(`${his}的手臂撑着${his}的头，`);
			}
			t.push(`看起来相当放松。${He}在${his}臀下垫了几个枕头，让臀部倾斜，好让${his} ${subSlave.relationship > 4 ? `${wife2}` : `sweetheart`} can fuck ${him} comfortably.`);
		}
		t.push(`他们显然已经做了很久了。${domSlave.slaveName}喜欢在上位，而且做起来一点都不温柔，而${he2}则用尽全力猛烈地撞击着${subSlave.slaveName}，就像${he2}一样。${He2}的`);
		if (domSlave.muscles > 50) {
			t.push(`非常强壮的${girl2}，${his2}的肌肉明显运动起来`);
		} else if (domSlave.muscles > 5) {
			t.push(`身体健壮，但即便如此，${he2}还是显出疲态`);
		} else {
			t.push(`体力不太好，${he2}正疲惫地喘着气`);
		}
		t.push(`as ${he2} pistons`);
		if (canPenetrate(domSlave)) {
			t.push(`${his2} penis`);
		} else {
			t.push(`${he2} 穿戴的假阳具`);
		}
		t.push(`在 ${usingAss ? "asshole" : "pussy"} ${subSlave.belly < 5000 ? "beneath" : "before"} ${him2} 之中进进出出。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`为了 ${his} part, ${subSlave.slaveName} 完全扮演着被动的角色。 ${He} even has ${his} eyes closed, though ${he}'s obviously conscious; ${he}'s`);
		if (subSlave.fetish === "buttslut") {
			t.push(`微笑着，这个不知羞耻的 ${desc} 臀奴很喜欢被这样对待。`);
		} else {
			t.push(`smiling.`);
		}
		if (usingAss) {
			if (subSlave.anus > 2) {
				t.push(`${His}热情的后穴承受得住一整晚。`);
			} else if (subSlave.anus > 1) {
				if (canPenetrate(domSlave)) {
					if (domSlave.dick > 4) {
						t.push(`${His}的爱人阴茎足够大，以至于有时甚至会困扰到${his}经验丰富的肛门，但${he}显然之前已经被很好地放松并张开，形成了一个舒适的洞穴。`);
					} else if (domSlave.dick > 1) {
						t.push(`${He}可以轻松地接受${his}情人的 modest 阴茎。`);
					} else {
						t.push(`${He} 几乎感觉不到 ${his} 爱人的小阴茎插入 ${his} 松弛的洞穴。`);
					}
					tryKnockMeUp(subSlave, 10, 1, domSlave);
				} else {
					t.push(`${His}的恋人使用着一个强大的阴茎，但 ${he}显然之前已经被fuck得非常放松和张开。`);
				}
			} else {
				if (canPenetrate(domSlave)) {
					if (domSlave.dick > 4) {
						t.push(`${His}情人的阴茎将${him}撑到${his}的极限，常常让${him}屁股酸痛，但${his}紧致的后穴今晚显然已被逐渐开发，${he}承受得很好。`);
					} else if (domSlave.dick > 2) {
						t.push(`${His}的爱人阴茎足够大，常常导致${him}一些肛门疼痛，但${his}紧致的臀部今晚显然已经逐渐适应了，而${he}正在很好地接受。`);
					} else if (domSlave.dick > 1) {
						t.push(`${His} 爱人的小鸡鸡很适合 ${his} 紧致的屁股，而 ${he} 也正在很好地接受 ${his} 的肛交。`);
					} else {
						t.push(`${He}的情人的阴茎有点偏小，但${he}仍然很享受。`);
					}
					tryKnockMeUp(subSlave, 10, 1, domSlave);
				} else {
					t.push(`${His}的情人正使用一根巨大的阴茎，但${his}紧致的屁股今晚显然已经被逐渐开发过，${he}接受得很好。`);
				}
			}
			seX(subSlave, "anal", domSlave, "penetrative", 6);
		} else {
			if (subSlave.vagina > 2) {
				t.push(`${His} 开裂的阴道整晚都能容纳。`);
			} else if (subSlave.vagina > 1) {
				if (canPenetrate(domSlave)) {
					if (domSlave.dick > 4) {
						t.push(`${His} 的爱人阴茎足够大，以至于即使是 ${his} 这位经验丰富的阴道也会感到困扰，但 ${he} 却很放松，轻松地接受着。`);
					} else if (domSlave.dick > 1) {
						t.push(`${He}可以轻松地接受${his}情人的 modest 阴茎。`);
					} else {
						t.push(`${He} 几乎感觉不到 ${his} 爱人的小阴茎插入 ${his} 松弛的洞穴。`);
					}
					tryKnockMeUp(subSlave, 10, 0, domSlave);
				} else {
					t.push(`${His} 的情人正使用一根硕大的阳具，但 ${he} 很放松，轻松地承受着它。`);
				}
			} else {
				if (canPenetrate(domSlave)) {
					if (domSlave.dick > 4) {
						t.push(`${His}情人的阴茎将${him}撑到${his}的极限，常常让${him}相当酸痛，但${his}紧致的小穴今晚显然已被逐渐开发，${he}承受得很好。`);
					} else if (domSlave.dick > 2) {
						t.push(`${His}的爱人阴茎足够大，常常导致${him}一些疼痛，但${his}紧致的小阴道今晚显然已经逐渐适应了，而${he}正在很好地接受。`);
					} else if (domSlave.dick > 1) {
						t.push(`${His} 爱人的小阴茎很适合 ${his} 紧致的小阴道，而 ${he} 正在很好地承受 ${his} 的猛烈撞击。`);
					} else {
						t.push(`${He}的情人的阴茎有点偏小，但${he}仍然很享受。`);
					}
					tryKnockMeUp(subSlave, 10, 0, domSlave);
				} else {
					t.push(`${His}的恋人使用着一个强大的阴茎，但${his}紧致的小阴户显然今晚已经被逐渐地锻炼过，而${he}正在很好地接受它。`);
				}
			}
			seX(subSlave, "vaginal", domSlave, "penetrative", 6);
		}
		t.push(`作为${subSlave.relationship > 4 ? `${wife}` : `lover`}像 ${domSlave.slaveName} 这样精力旺盛的炮友可能会很累人，尤其是 ${his} 还有别的职责在身。但尽管激烈，这场性爱看起来相当恩爱。${subSlave.slaveName} 依旧惬意地笑着，而 ${his}`);
		if (subSlave.buttImplant / subSlave.butt > .60) {
			t.push(`植入了填充物的臀部微微晃动`);
		} else {
			if (subSlave.butt > 11) {
				t.push(`非人的臀部淫靡地晃动着`);
			} else if (subSlave.butt > 7) {
				t.push(`enormous ass ripples`);
			} else if (subSlave.butt > 4) {
				t.push(`heavy ass jiggles`);
			} else {
				t.push(`可爱的小屁股微微颤了颤`);
			}
		}
		t.push(`在 ${domSlave.slaveName} 再次按下 ${his2} 的臀部以完全插入 ${him} 时，每一下重重拍打之下。`);
		App.Events.addParagraph(node, t);
		t = [];

		t.push(`就在你领会这引人注目的一幕后片刻，${domSlave.slaveName}猛推`);
		if (canPenetrate(domSlave)) {
			t.push(`${his2} cock`);
		} else {
			t.push(`the strap-on`);
		}
		t.push(`完全进入${subSlave.slaveName}的${usingAss ? "ass" : "womanhood"}，并颤抖着，`);
		if (canPenetrate(domSlave)) {
			t.push(`用${his2}的精液填满它。`);
		} else {
			t.push(`orgasming.`);
		}
		t.push(`然后${he2}彻底筋疲力尽地倒下。${subSlave.slaveName}`);
		if (canPenetrate(domSlave)) {
			t.push(`感受到精液射入${his}身体时的感觉，倒吸一口气，`);
		} else {
			t.push(`微微笑了笑，看着${he}因达到高潮而感到${domSlave.slaveName}的肌肉紧绷，`);
		}
		t.push(`然后${domSlave.slaveName}发出了一点哼声`);
		if (subSlave.belly < 5000) {
			t.push(`躺在 ${him} 身上。`);
			if (domSlave.boobs > 5000) {
				t.push(`${his} 爱人巨大的乳房重量压住了 ${him}`);
			}
			if (domSlave.belly >= 5000) {
				t.push(`${His2} ${bellyAdjective(domSlave)} ${domSlave.bellyPreg >= 3000 ? "pregnancy" : "belly"} 顶入 ${his} 的后腰。`);
			}
		} else {
			t.push(`slumps against`);
			if (domSlave.belly >= 5000) {
				t.push(`${him}, ${his2} ${bellyAdjective(domSlave)} ${domSlave.bellyPreg >= 3000 ? "pregnancy" : "belly"} keeping ${him2} upright.`);
			} else {
				t.push(`${him}.`);
			}
		}
		t.push(`几秒后，${he}轻轻扭了扭${his}的臀部，像是一个无声的询问。那种感觉`);
		if (canPenetrate(domSlave)) {
			t.push(`抵着${domSlave.slaveName}逐渐变软、过度受刺激的阴茎`);
		} else {
			t.push(`通过阴茎和其 harness 传递到 ${domSlave.slaveName} 过度刺激的阴蒂，而这个`);
		}
		t.push(`让上面疲惫的奴隶颤抖起来，引得${him2}身下的奴隶咯咯发笑。`);
		t.push(Spoken(subSlave, `"我爱你，${domSlave.slaveName}，"`));
		t.push(`${he}低语着，得到一声含糊的“我也爱你”，气息微弱`);
		if (subSlave.belly < 5000) {
			t.push(`回应，紧贴着${his}的耳边。`);
		} else {
			t.push(`response.`);
		}
		App.Events.addParagraph(node, t);
		t = [];

		App.Events.addResponses(node, [
			new App.Events.Result("他们还没完事", alongside),
			new App.Events.Result("Rinse off with them", showertime)
		]);

		function alongside() {
			t = [];

			t.push(`${domSlave.slaveName}神志不清，没有意识到你在那里。${he2}察觉到你在场的第一迹象是`);
			if (PC.dick !== 0) {
				t.push(`head of your penis`);
			} else {
				t.push(`你的穿戴式假阳具的顶端`);
			}
			if (canDoVaginal(domSlave) && domSlave.vagina > 0) {
				if (domSlave.vagina > 2) {
					t.push(`轻松地滑入${his2}松软的阴道。`);
				} else if (domSlave.vagina > 1) {
					t.push(`滑入 ${his2} 经验丰富的阴道。`);
				} else {
					t.push(`插入${his2}紧窄的缝隙。`);
				}
				seX(domSlave, "vaginal", PC, "penetrative");
			} else if (canDoAnal(domSlave) && domSlave.anus > 0) {
				if (domSlave.anus > 2) {
					t.push(`轻松滑入${his2}柔软的后穴。`);
				} else if (domSlave.anus > 1) {
					t.push(`用力向上推着${his2}松弛的肛门。`);
				} else {
					t.push(`插进${his2}紧窄的小屁眼。`);
				}
				seX(domSlave, "anal", PC, "penetrative");
			} else {
				if (PC.dick > 5) {
					t.push(`抵住 ${his2} 的背部，然后向上滑动。`);
				} else {
					t.push(`紧贴着${his2}的后腰。`);
				}
			}
			t.push(`${He2}呻吟了一声，但还是规矩地向你问候，因极度疲惫和过度刺激而有些口齿不清。`);
			if ((canDoVaginal(domSlave) && domSlave.vagina > 0) || (canDoAnal(domSlave) && domSlave.anus > 0)) {
				t.push(`尽管如此，${he2}笨拙地绕到后面，为你分开${his2}的臀部。当你开始与${his2}的屁股发生性关系时，你的入侵者${PC.dick !== 0 ? "cock" : "phallus"}`);
				if (canPenetrate(domSlave)) {
					if (domSlave.prostate) {
						t.push(`抵住${his2}的前列腺，`);
					} else {
						t.push(`搅动${his2}的内里，`);
					}
					t.push(`再次用力强迫 ${him2}。`);
				} else {
					t.push(`而挺动的臀部也让${him2}重新动了起来。`);
				}
			} else {
				t.push(`尽管如此，${he2}笨拙地为你扭动着${his2}的臀部。当你开始磨蹭${him2}时，`);
				if (canPenetrate(domSlave)) {
					t.push(`这一行为的淫靡竟让${his2}的阳具再次硬了起来。`);
				} else {
					t.push(`${he2} 开始跟着你动起来。`);
				}
			}
			t.push(`在${him2}身下，${subSlave.slaveName}因重新开始的性事和额外的重量而不安地挪动。为了缓解${him}，你拖拽${his} ${subSlave.relationship > 4 ? `${wife2}` : "lover"} 放到更直立的位置，这样 ${he2} 可以 fuck 并被 fuck`);
			if (subSlave.belly < 5000) {
				t.push(`同时跨坐在${subSlave.slaveName}并拢的大腿上。`);
			} else {
				t.push(`而不会给${subSlave.slaveName}施加太大压力。`);
			}
			t.push(`你和 ${domSlave.slaveName} 的性交方式和 ${he2} 与 ${subSlave.slaveName} 的性交方式一样激烈，毫不怜悯地从 ${him2} 身上获取快感。尽管如此，这个性欲高涨的奴隶再次达到了高潮。`);
			if (PC.dick !== 0 && canPenetrate(domSlave)) {
				t.push(`决定真正填满${subSlave.slaveName}，你粗暴地把${domSlave.slaveName}颤抖的身体推到一边，然后毫不客气地把自己塞进底部的${desc}，并将你的精液加入到已经存在于${him}中的两股精液之中。`);
			} else {
				t.push(`你自行高潮，然后站立。`);
			}
			t.push(`你心满意足地离开，去寻找更多乐子，留下那些满身性痕的奴隶彼此依偎着打盹，<span class="devotion inc">一刻也没想过</span>性快感竟如此深刻地支配着他们的生活。`);
			subSlave.devotion += 4;
			domSlave.devotion += 4;
			if (usingAss) {
				seX(subSlave, "anal", domSlave, "penetrative");
				seX(subSlave, "anal", PC, "penetrative");
				if (canPenetrate(domSlave)) {
					tryKnockMeUp(subSlave, 5, 1, domSlave);
					if (canPenetrate(PC)) {
						tryKnockMeUp(subSlave, 5, 1, V.PC);
					}
				} else {
					if (canPenetrate(PC)) {
						tryKnockMeUp(subSlave, 5, 1, V.PC);
					}
				}
			} else {
				seX(subSlave, "vaginal", domSlave, "penetrative");
				seX(subSlave, "vaginal", PC, "penetrative");
				if (canPenetrate(domSlave)) {
					tryKnockMeUp(subSlave, 5, 0, domSlave);
					if (canPenetrate(PC)) {
						tryKnockMeUp(subSlave, 5, 0, V.PC);
					}
				} else {
					if (canPenetrate(PC)) {
						tryKnockMeUp(subSlave, 5, 0, V.PC);
					}
				}
			}
			return t;
		}

		function showertime() {
			t = [];

			t.push(`You announce that they definitely need to rinse off before bed. They both start with surprise and then greet you as best they can, though ${domSlave.slaveName} 因刚耗尽体力就得马上起身而轻声抱怨 ${himself2} and then climaxing. Giggling, ${subSlave.slaveName} heaves ${him2} to ${his2} 脚，而在你们两人的合力之下，你把 ${him2} to the showers. ${He2}'s really spent; ${his2} legs are wobbly, and ${he2} 一……就滑下去蹲在温水下 ${he2} can. Uncoordinated, ${he2} fumbles for the soap and washes ${his2} 身体酸痛，只是朦胧地注意到近在咫尺的性爱 ${V.showInches === 2 ? "inches" : "centimeters"} over ${his2} head. Since ${subSlave.slaveName} was being such a good ${girl} and looking after ${his} ${subSlave.relationship > 4 ? `${wife2}` : "lover"}的需求，你按照${he}最喜欢的方式接纳${him}，`);
			switch (subSlave.fetish) {
				case "submissive":
					t.push(`把顺从的${desc}按在淋浴墙上，又狠狠地操了${him}一遍。`);
					break;
				case "cumslut":
					t.push(`以${he}的身份给这个精液荡妇做肥皂按摩`);
					if (PC.dick !== 0) {
						t.push(`sucks your`);
						if (PC.vagina !== -1) {
							t.push(`cock and`);
						} else {
							t.push(`肉棒。`);
						}
						seX(subSlave, "oral", PC, "penetrative");
					}
					if (PC.vagina !== -1) {
						t.push(`eats you out.`);
						seX(subSlave, "oral", PC, "vaginal");
					}
					break;
				case "humiliation":
					t.push(`将那个受辱的妓女抵在淋浴间墙上，让路过的奴隶们看到${him}被 fucking。`);
					break;
				case "buttslut":
					t.push(`将顺从的臀部奴隶举到淋浴墙前，再次给 ${him} 一个肛交。`);
					break;
				case "boobs":
					t.push(`从后面强奸那个胸部癖者，这样你就可以玩弄${his}的乳头，`);
					break;
				case "pregnancy":
					if (subSlave.bellyPreg >= 1500) {
						t.push(`按摩着怀孕的妓女的肚子，一边和她做爱 ${him}。`);
					} else if (subSlave.belly >= 1500) {
						t.push(`一边按摩妓女的腹部，一边与 ${him} 交合。`);
					} else {
						t.push(`将受孕奴隶推进角落，假装你在让${him}怀孕。`);
					}
					break;
				case "dom":
				case "sadist":
					t.push(`把性欲旺盛的${desc}按在墙上，好让${he}能把${himself}推回到你身上。`);
					break;
				case "masochist":
					t.push(`将受虐奴隶推进角落，一边打${him}的屁股一边与${him}发生关系。`);
					break;
				default:
					t.push(`将纯情的${girl}的背抵在墙上，深情地亲吻${him}。`);
			}
			t.push(`当${subSlave.slaveName}在你的臂弯中达到高潮时，你感觉到${domSlave.slaveName}轻轻环抱你的大腿，然后开始`);
			if (PC.dick !== 0) {
				t.push(`blow you`);
				seX(subSlave, "oral", PC, "penetrative");
			} else {
				t.push(`lick your pussy`);
				seX(subSlave, "oral", PC, "vaginal");
			}
			t.push(`${himself2}。事后，你把疲惫的两人带回床上，替他们掖好被子。他们<span class="trust inc">觉得这个举动很暖心，</span>转眼就睡着了。`);
			subSlave.trust += 4;
			domSlave.trust += 4;
			if (subSlave.fetish !== "cumslut") {
				if (usingAss) {
					seX(subSlave, "anal", PC, "penetrative");
					if (canPenetrate(PC)) {
						tryKnockMeUp(subSlave, 5, 1, V.PC);
					}
				} else {
					seX(subSlave, "vaginal", PC, "penetrative");
					if (canPenetrate(PC)) {
						tryKnockMeUp(subSlave, 5, 1, V.PC);
					}
				}
			}
			return t;
		}
	}
};
