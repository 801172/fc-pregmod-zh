App.Events.RESSAgeImplant = class RESSAgeImplant extends App.Events.BaseEvent {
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
				s => s.physicalAge > 30,
				s => s.ageImplant > 0,
				s => s.devotion > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");


		App.Events.addParagraph(node, [
			`早晨，顶层公寓里充满忙碌的女性活力。奴隶们迅速起床、吃饭、淋浴、穿衣，然后出门工作。如果能够且被允许，她们会闲聊，并从彼此身上汲取不少力量。当你经过厨房时，一群冲向淋浴间的奴隶险些撞上你。她们几乎蹦蹦跳跳，彼此汲取着青春活力。队伍最后面是`,
			App.UI.DOM.combineNodes(contextualIntro(PC, eventSlave, true), `. ${He}看起来和其他人一样年轻，但等他们出去后，${he}靠在门框上片刻，缓缓吐了口气。`)
		]);
		let r = [];
		r.push(`${His}那双${App.Desc.eyeColor(eventSlave)}的眼睛与你对视了片刻，你想起${he}并不像他们那么年轻，一点也不。${His}的脸或许看起来年轻，但${his}的眼睛却不是。`);
		if (canSee(eventSlave)) {
			r.push(`${He}看到你的体贴，低声说道，`);
		} else {
			r.push(`你表明了自己的身份，${he}低声说道，`);
		}
		r.push(
			Spoken(eventSlave, `"抱歉，${Master}。今天早上只是有点慢。"`),
			`${He} 急忙追赶${his}姐妹，${his}`
		);
		if (eventSlave.butt > 12) {
			r.push(`massive`);
		} else if (eventSlave.butt > 8) {
			r.push(`giant`);
		} else if (eventSlave.butt > 5) {
			r.push(`huge`);
		} else if (eventSlave.butt > 2) {
			r.push(`big`);
		} else {
			r.push(`pretty little`);
		}
		r.push(`赤裸的屁股吸引着你的目光，当 ${he} 走过去时。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`去夜店狂欢，让${him}重新感觉年轻`, clubbing),
			new App.Events.Result(`与 ${him} 一起参加体育赛事`, sporting),
			new App.Events.Result(`把老妓女放到${his}的位置`, old, (eventSlave.anus === 0 && canDoAnal(eventSlave)) || (eventSlave.vagina === 0 && canDoVaginal(eventSlave)) ? `此选项将夺走${his}的童贞` : null),
		]);

		function clubbing() {
			r = [];
			r.push(`You call out to stop ${him}, and ${he} turns obediently to listen; you tell ${him} 请一天假，当晚与你见面，前往 ${V.arcologies[0].name}'s most fashionable nightclub. You emphasize slightly that it's a place you prefer to enjoy with a young slave, and ${his} eyes widen a little at the implied compliment and challenge. Right at the proper time, ${he} arrives in your office wearing neon ${eventSlave.hColor} makeup to match ${his} hair, and a tiny iridescent club${girl} outfit of the same color. The hem of the skirt is barely low enough to conceal ${him}`);
			if (eventSlave.dick > 0) {
				r.push(`dick,`);
			} else if (eventSlave.vagina === -1) {
				r.push(`完全没有私密部位，`);
			} else {
				r.push(`pussy,`);
			}
			r.push(`而且它是露背的。前面由绕在${his}漂亮脖子上的挂脖带撑起，并且是`);
			if (eventSlave.boobs > 2000) {
				r.push(`特别定制以覆盖${his}巨大的乳房`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`被 ${his} 的大乳房所拉伸`);
			} else if (eventSlave.boobs > 300) {
				r.push(`被${his}健康的乳房紧紧填满`);
			} else {
				r.push(`紧贴${his}平坦的胸口`);
			}
			if (eventSlave.belly >= 1500) {
				r.push(`and ${belly}`);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
				r.push(`belly`);
			}
			r.push(r.pop() + `。${He}营造出华丽而非常时髦的场面，并回应你的`);
			if (canSee(eventSlave)) {
				r.push(`look`);
			} else if (canHear(eventSlave)) {
				r.push(`whistle`);
			} else {
				r.push(`gentle poke`);
			}
			r.push(`${he} raises`);
			if (!hasAnyArms(eventSlave)) {
				r.push(`${his} 手臂的残肢微微`);
				if (hasBothArms(eventSlave)) {
					r.push(`both arms`);
				} else {
					r.push(`${his} arm`);
				}
				r.push(`over ${his} head`);
			}
			r.push(
				`并旋转着，令人陶醉地扭动着${his}身体。`,
				Spoken(eventSlave, `“我希望他们能不查我的身份证就让我进俱乐部，${Master}，”`),
				`${he}开了几个玩笑，${he}因此挨了一巴掌，打在${his}的屁股上，随后你们出发。经过一整天的休息，${he}精力充沛，准备跳舞。${He}急切地和你一起走上舞池，`);
			if (eventSlave.skill.entertainment >= 100) {
				r.push(`masterfully moving ${his}`);
				if (eventSlave.belly >= 1500) {
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`gravid`);
					} else {
						r.push(`rounded`);
					}
				}
				r.push(`随着沉重的节拍扭动身体，吸引了 ${V.clubName} 里所有男人和大多数女人的注意。`);
			} else if (eventSlave.skill.entertainment > 60) {
				r.push(`expertly moving ${his}`);
				if (eventSlave.belly >= 1500) {
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`gravid`);
					} else {
						r.push(`rounded`);
					}
				}
				r.push(`身体随着沉重的节拍摆动，让地板上的 ${his} 邻居们着迷。`);
			} else if (eventSlave.skill.entertainment > 30) {
				r.push(`skillfully moving ${his}`);
				if (eventSlave.belly >= 1500) {
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`gravid`);
					} else {
						r.push(`rounded`);
					}
				}
				r.push(`身体随着沉重的节拍摆动，引来一两道淫欲的目光。`);
			} else {
				r.push(`clumsily moving`);
				if (eventSlave.belly >= 1500) {
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`gravid`);
					} else {
						r.push(`rounded`);
					}
				}
				r.push(`${his} 身体随着沉重的节拍摇摆，在拥挤的新手人群中几乎没有引起注意。`);
			}
			r.push(`It doesn't take long for ${him} to back ${himself} into you so ${he} can grind; ${he} cranes ${his} neck back to plant an <span class="devotion inc">earnest kiss</span> on your chin.`);
			eventSlave.devotion += 4;
			return r;
		}

		function sporting() {
			const frag = document.createDocumentFragment();
			r = [];
			r.push(`You call out to stop ${him}, and ${he} turns obediently to listen; you tell ${him} ${he}'将与你一起在生态建筑外观看比赛，并且 ${he}'s 两小时后到你的 VTOL 停机坪见你。 ${He} 沉思片刻，但显然明白这与 ${his} age, somehow. Right at the proper time, ${he} arrives on the pad. ${He}'s 显然一直忙着准备合适的衣服; somehow ${he} used the clothing inventory system to find a cheerleader uniform from the home team. It's one size too small, though you're unsure whether this is intentional or not. The hem of the pleated cheerleader skirt is barely low enough to conceal ${his}`);
			if (eventSlave.dick > 0) {
				r.push(`dick,`);
			} else if (eventSlave.vagina === -1) {
				r.push(`缺少私密部位，`);
			} else {
				r.push(`pussy,`);
			}
			r.push(`而${he}在${his}的高跟鞋上轻轻弹跳，向你展示${he}在衣服下面没穿内裤。${His}`);
			if (eventSlave.belly >= 100000) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
			} else if (eventSlave.weight > 130) {
				r.push(`hugely soft`);
			} else if (eventSlave.belly >= 1500) {
				r.push(belly);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				}
			} else if (eventSlave.muscles > 30) {
				r.push(`ripped`);
			} else if (eventSlave.weight > 30) {
				r.push(`fat`);
			} else if (eventSlave.weight > 10) {
				r.push(`plush`);
			} else {
				r.push(`taut`);
			}
			r.push(`腹部裸露。上衣`);
			if (eventSlave.boobs > 2000) {
				r.push(`不知何故包含 ${his} 个乳房，至少还有球队的标志`);
				if (V.showInches === 2) {
					r.push(`three feet`);
				} else {
					r.push(`a meter`);
				}
				r.push(`${his} 胸部宽阔。`);
			} else if (eventSlave.boobs > 1000) {
				r.push(`是团队标志的绝佳位置，因为 ${his}的乳房允许它变得非常大。`);
			} else if (eventSlave.boobs > 300) {
				r.push(`是团队标志的好位置，因为 ${his}的乳房允许它变得相当大。`);
			} else {
				r.push(`衬托${his}平坦的胸部，尤其是上面印着队标。`);
			}
			r.push(`${He}甚至在什么地方找到了一对颜色合适的啦啦队花球。关于年龄的暗示被理解了；${he}被化妆得更显年幼。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`当然，你坐在前排，${he} 兴奋地在你身旁占据 ${his} 的位置，`);
			if (eventSlave.butt > 12) {
				r.push(`庆幸你为${his}那两瓣硕大的臀肉留了座位。`);
			} else if (eventSlave.belly >= 300000) {
				r.push(`庆幸前排有足够的地方容纳${his} ${belly}的肚子。`);
			} else if (eventSlave.butt > 6) {
				r.push(`小心地把 ${his} 的大屁股放进座位里。`);
			} else if (eventSlave.boobs > 4000) {
				r.push(`${his} 荒谬的乳房摩擦着你的手臂。`);
			}
			r.push(`${He} 在恰到好处的时机热情欢呼，多次赢得大屏幕上的人群特写镜头; 许多粉丝都在猜想，那位美得离谱的同好粉丝究竟是谁，直到 <span class="reputation inc">recognizing you,</span> 把线索拼凑起来，才羡慕地意识到 ${he}'s your sex slave. Since this is the Free Cities, the big screen gives ${him} 更多关注，而不是在……时移开镜头 ${he} intentionally cheers hard enough that ${his} skirt rides up.`);
			if (eventSlave.broodmother === 2 && eventSlave.preg >= 36) {
				r.push(`唯一稍显尴尬的事是当 ${he}'s 站起来为身后的人群鼓劲 ${him}, 背对着比赛，在另一处临产 ${his} brood; the contractions forcing ${him} to lean forward onto ${his} ${belly} 腹部，让下方的球员看清 ${his} crowning child.`);
			} else if (eventSlave.belly < 300000) {
				r.push(`唯一有点尴尬的事件是，当${he}站起来为${him}号召人群时，背对着比赛弯下腰，以这样的方式向看台露出乳沟，以至于${his}`);
				if (eventSlave.butt > 5) {
					r.push(`massive ass`);
				} else if (eventSlave.butt > 2) {
					r.push(`big butt`);
				} else {
					r.push(`nice ass`);
				}
				r.push(`把${his}的裙子撩得足够高，让下方的玩家能清楚看到${his}`);
				if (eventSlave.anus > 2) {
					r.push(`肛门阴户的大裂口`);
				} else if (eventSlave.anus > 1) {
					r.push(`nice asspussy`);
				} else if (eventSlave.anus > 0) {
					r.push(`tight asshole`);
				} else {
					r.push(`virgin asshole`);
				}
				if (eventSlave.vagina > 3) {
					r.push(`and gaping pussy`);
				} else if (eventSlave.vagina > 2) {
					r.push(`and used pussy`);
				} else if (eventSlave.vagina > 1) {
					r.push(`and lovely pussy`);
				} else if (eventSlave.vagina > 0) {
					r.push(`and tight pussy`);
				} else if (eventSlave.vagina === 0) {
					r.push(`and virgin pussy`);
				}
				r.push(r.pop() + `.`);
			} else {
				r.push(`唯一略有些尴尬的小插曲是，${he}站起来为${him}鼓动人群，一边欢呼一边把${his}那荒唐可笑的肚子来回晃动，不小心撞上了一个小吃摊贩，把对方撞倒在地。${His}费力扶他起来，迫使${him}以某种姿势站着，以至于${his}`);
				if (eventSlave.butt > 5) {
					r.push(`massive ass`);
				} else if (eventSlave.butt > 2) {
					r.push(`big butt`);
				} else {
					r.push(`nice ass`);
				}
				r.push(`把${his}的裙子撩得足够高，让下方的玩家能清楚看到${his}`);
				if (eventSlave.anus > 2) {
					r.push(`肛门阴户的大裂口`);
				} else if (eventSlave.anus > 1) {
					r.push(`nice asspussy`);
				} else if (eventSlave.anus > 0) {
					r.push(`tight asshole`);
				} else {
					r.push(`virgin asshole`);
				}
				if (eventSlave.vagina > 3) {
					r.push(`and gaping pussy`);
				} else if (eventSlave.vagina > 2) {
					r.push(`and used pussy`);
				} else if (eventSlave.vagina > 1) {
					r.push(`and lovely pussy`);
				} else if (eventSlave.vagina > 0) {
					r.push(`and tight pussy`);
				} else if (eventSlave.vagina === 0) {
					r.push(`and virgin pussy`);
				}
				r.push(r.pop() + `.`);
			}
			r.push(`客队的一名球员分心严重，搞砸了一次进攻。任何原本可能不满的球迷，在主队利用这个失误得分后，都忘了自己的反对。`);
			repX(500, "event", eventSlave);
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function old() {
			let didVaginal = false;
			let didAnal = false;
			r = [];
			r.push(`你出声叫住${him}，${he}顺从地转过身来听。你告诉${him}，你想看看${his}这把老骨头还能不能行。你说“老”时的某种语气让${him}畏缩了一下，而${he}的担心并非多余。你叫${him}出去给你弄${cashFormat(200)}，并说如果${he}想免于惩罚就快点回来。${He}犹豫了一瞬，随后匆匆出门。几个小时后，你远程查看${him}。监控画面显示${him}`);
			if (eventSlave.belly >= 10000) {
				r.push(`waddle`);
			} else {
				r.push(`walk`);
			}
			r.push(`快步走向街上的一对男女；你听不清说了什么，但${he}`);
			if (canDoAnal(eventSlave) || canDoVaginal(eventSlave)) {
				r.push(`转身用 ${his} 光滑的屁股蹭着男人裤子的裆部。他把裤子往下拉，直接在 ${him} 那里干了`);
				if (canDoVaginal(eventSlave) && eventSlave.vagina === 0) {
					r.push(`<span class="virginity loss">夺走${his}的童贞，</span>`);
					didVaginal = true;
				} else if (canDoAnal(eventSlave) && eventSlave.anus === 0) {
					r.push(`<span class="virginity loss"> 正在夺取 ${his} 的肛门处女膜，</span>`);
					didAnal = true;
				}
				r.push(`as the woman`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`pulls and abuses`);
				} else {
					r.push(`roughly fingers`);
				}
				r.push(`${his}贫乏的乳头。对这个感到厌倦，他转而开始折磨这个可怜的奴隶的`);
				if (eventSlave.dick > 0) {
					r.push(`dick,`);
				} else if (eventSlave.vagina === -1) {
					r.push(`butthole,`);
				} else {
					r.push(`pussy,`);
				}
				r.push(`扇${him}耳光直到${he}哭出来，然后和这个哭泣的婊子亲热。很久以后，${eventSlave.slaveName}疲惫地一瘸一拐走进你的办公室，把你的<span class="cash inc"> ${cashFormat(200)}交给你。</span>你问${him}${he}感觉怎么样，${he}嘟囔道，`,
					Spoken(eventSlave, `"我没事，${Master}。不过洞挺疼的。有点松了。"`)
				);
			} else {
				r.push(`俯身凑到${his} ${hasBothLegs(eventSlave) ? "knees" : "knee"}，蹭着男人的裤子。他当场把裤子拉下，就在那里对${him}口交，而那个女人`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`pulls and abuses`);
				} else {
					r.push(`roughly fingers`);
				}
				r.push(`${his}贫乏的乳头。对这个感到厌倦，${he}转而开始折磨这个可怜的奴隶的`);
				if (eventSlave.dick > 0) {
					r.push(`dick,`);
				} else if (eventSlave.vagina === -1) {
					r.push(`butthole,`);
				} else {
					r.push(`pussy,`);
				}
				r.push(`扇打${him}直到${he}哭出来，然后与这个哭泣的婊子亲热。很久之后，${eventSlave.slaveName}疲惫地一瘸一拐走进你的办公室，把你的<span class="cash inc">${cashFormat(200)}交给你。</span>你问${him}${he}感觉如何，${he}嘟囔道，`,
					Spoken(eventSlave, `"我没事，${Master}。我的下巴有点疼，腿也很酸。"`)
				);
			}
			r.push(`你告诉${him}这没什么好担心的，因为${he}剩下的使用年限已经不多了：你不妨从${him}身上榨取尽可能多的价值。${He}累得无法掩饰${his}的反应，瘫倒下去，<span class="trust dec">抽泣着。</span>`);
			cashX(200, "event", eventSlave);
			eventSlave.trust -= 5;
			if (didAnal) {
				eventSlave.anus++;
				seX(eventSlave, "anal", "public", "penetrative");
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 1, -2));
				}
			} else if (didVaginal) {
				eventSlave.vagina++;
				seX(eventSlave, "vaginal", "public", "penetrative");
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 0, -2));
				}
			} else if (canDoVaginal(eventSlave)) {
				seX(eventSlave, "vaginal", "public", "penetrative");
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 0, -2));
				}
			} else if (canDoAnal(eventSlave)) {
				seX(eventSlave, "anal", "public", "penetrative");
				if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
					r.push(knockMeUp(eventSlave, 10, 1, -2));
				}
			} else {
				seX(eventSlave, "oral", "public", "penetrative");
			}
			return r;
		}
	}
};
