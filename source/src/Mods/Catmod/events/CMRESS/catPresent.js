// cSpell:ignore mrows

App.Events.CMRESSCatPresent = class CMRESSCatPresent extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canMove,
				s => s.race === "catgirl",
				s => s.devotion > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, His, girl
		} = getPronouns(eventSlave);
		const {title} = getEnunciation(eventSlave);
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave);

		let catPresent = V.noDeadShit ? jsEither([0, 1, 5, 6, 8, 9]) : jsEither([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
		/** @type {"nice"|"dead"|"junk"} */
		let presentType = "junk";

		let t = [];
		t.push(`猫娘奴隶几乎总是让人头疼。你在拥有这些与人类DNA拼接的转基因猫的过程中发现的众多事情之一，就是无论她们实际智力如何，她们几乎普遍保留着猫科动物那种不寻常的特质：用古怪的、常常是刚被杀死的“礼物”来表达亲昵。`);
		App.Events.addParagraph(node, t);

		t = [];
		if (catPresent === 0) {
			t.push(`当你坐在桌前工作时，${eventSlave.slaveName} 小跑进来，用 ${his} 一只毛茸茸的手抓着一沓信用点。${He} 骄傲地把那一小叠现金丢到你的桌上，露出一口猫科獠牙，仰头冲你灿烂地笑。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `"看我发现了什么，${title}！有人掉了这些东西，所以现在归你了！"`));
			} else {
				t.push(`${He} 左右甩动着${his}的尾巴，显然在等你拿走那笔神秘的钱。`);
			}
			t.push(`这里可能只有大约两百信用点的零钱。看起来更像是${he}偷了某个穷人的钱包，而不是‘在地面’上‘找到’了这个。`);
			presentType = "nice";
		} else if (catPresent === 1) {
			t.push(`当你坐在桌前工作时，${eventSlave.slaveName} 小跑进来，在${his}嘴里叼着一个毛茸茸、色彩鲜艳的小玩具。猫${girl}自信地走到你的桌前，仿佛要讨论什么重要的正事，然后张开${his}嘴，把它丢在你面前，玩具上湿漉漉地沾着${his}口水。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `"这是我最喜欢的玩具，${title}！所以我也想让它成为你最喜欢的玩具！"`));
			} else {
				t.push(`${He} 俏皮地盯着你，在${him}后面左右扭动着${his}的屁股。`);
			}
			t.push(`你茫然地盯着那只成年、看似聪明的猫${girl}看了一会儿，它正请求你陪它玩一个沾满口水的猫玩具。`);
			presentType = "junk";
		} else if (catPresent === 2) {
			t.push(`当你坐在书桌前工作时，${eventSlave.slaveName}几乎是冲了进来，${his}嘴边的${eventSlave.skin}毛发上染着一道道血红色，${his}嘴里还叼着一只看似死老鼠的东西。${He}径直走到你的书桌前，张开${his}嘴炫耀同样沾满血迹的獠牙，把那只死啮齿动物丢到你的书桌上，血和唾液发出湿漉漉的啪嗒声，它随后就在书桌中央淌出血来。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `“看，${title}！我看到这只恶心的大老鼠在花园里乱跑，就把它杀了。你为我骄傲吗？”`));
			} else {
				t.push(`${He} 为 ${himself} 杀死了一只比 ${his} 拳头还小的啮齿动物而显得无比自豪，并把残缺的尸体丢在你面前。`);
			}
			presentType = "dead";
		} else if (catPresent === 3) {
			t.push(`你坐在桌前工作，${eventSlave.slaveName} 小跑着进来，${his} 嘴里叼着个看不清是什么的东西。${he} 走到你的桌前，${he} 张开 ${his} 嘴，那东西啪嗒一声湿漉漉地掉在你面前，这时你才意识到 ${he} 刚把一只死老鼠丢在了你的桌上，它如今正在周围洇出一滩血水。${eventSlave.slaveName} 冲你咧嘴大笑，笑容一直咧到耳根，看上去是真心实意的自豪，满嘴锋利的獠牙——你这时才发现那些獠牙上沾着血迹。`);
			presentType = "dead";
		} else if (catPresent === 4) {
			t.push(`你坐在桌前工作，${eventSlave.slaveName} 小跑着进来，${his} 嘴里叼着个看不清是什么的东西。${he} 走到你的桌前，${he} 张开 ${his} 嘴，那东西啪嗒一声湿漉漉地掉在你面前，这时你才意识到 ${he} 刚把一只死老鼠丢在了你的桌上——或者说，你本以为那团流着血的毛茸茸的东西已经死了，直到它抽了抽腿，一骨碌爬起来，从你的桌上跳下去，试图窜出房间。${eventSlave.slaveName} 的眼睛猛地睁大，${his} 的尾巴也竖了起来，你还没来得及下令，${he} 就已经扑到了那只逃跑的受伤老鼠身上，把这小东西按倒，毫不犹豫地将 ${his} 锋利的獠牙扎了进去。${He} 猛烈地左右甩头，显然是想拧断这害兽的脊椎，随后站起身走回你面前，张开 ${his} 嘴，把那具恶心、流血、残缺不全的老鼠尸体丢在你的桌上。又一次。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `"${title}，你看到我杀了它吗！？我做得不错，对吧？"`));
			} else {
				t.push(`${He} 笑得合不拢嘴，等着你接过这份“礼物”。`);
			}
			presentType = "dead";
		} else if (catPresent === 5) {
			t.push(`你坐在桌前工作，${eventSlave.slaveName} 小跑着进来，${his} 嘴里叼着个看不清是什么的东西。${he} 走到你的桌前，${he} 张开 ${his} 嘴，那东西啪嗒一声湿漉漉地掉在你面前，这时你才意识到 ${he} 刚丢下了一沓小面额钞票——不知出于什么原因，${he} 一直把它们叼在 ${his} 嘴里。钞票被 ${his} 的口水浸透了，彻底毁了。你看着那堆毁掉的钞票，问 ${him} 为什么 ${he} 不直接用 ${his} 的手拿给你。`);
			if (canTalk(eventSlave)) {
				t.push(
					`${eventSlave.slaveName}眨了两次眼。`,
					Spoken(eventSlave, `"哦——呃，是的，我大概应该那么做的，${title}。呃——抱歉。"`));
			} else {
				t.push(`${He}低头看着那堆损毁的钱，又抬头看向你，然后不好意思地眨了眨眼。`);
			}
			presentType = "junk";
		} else if (catPresent === 6) {
			t.push(`你坐在书桌前埋头工作时，${eventSlave.slaveName}小跑着冲进来，手里拿着一样闪亮的东西。${He}径直走到你面前，将一团五颜六色的线球丢在你桌上，咧开嘴笑得露出${his}那对洁白如珍珠的獠牙，嘴角几乎咧到耳根，露出令人作呕的恶心表情。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `"看看这个，${title}！你可以把它拍来拍去什么的！我拿给你是因为我觉得你会玩得很开心！"`));
			} else {
				t.push(`${He} 俏皮地盯着你，在${him}后面左右扭动着${his}的屁股。`);
			}
			presentType = "junk";
		} else if (catPresent === 7) {
			t.push(`你坐在桌前工作，${eventSlave.slaveName} 几乎是冲了进来，${his} 嘴边的 ${eventSlave.skin} 毛被血染得通红，${his} 嘴里叼着一整只死兔子，那死东西几乎和 ${his} 整个脑袋一样大，软绵绵地垂在 ${his} 的獠牙之间。${He} 几乎是小跑着冲到你的桌前，兴奋得难以置信，${he} 把那只大兔子吐到你面前，兔尸啪地摔在你的桌上，溅起的口水和血水有几滴甩到了你脸上。${He} 激动又自豪得几乎发抖。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `“看！看！我杀了一只兔子，${title}！！一整只兔子！我在外面看见它，就一路追过去，这样你就能把它挂到墙上了！我做得棒不棒，${title}？”`));
			} else {
				t.push(`${He} 看起来欣喜若狂，因为 ${himself} 终于杀死了一只比老鼠大的东西。`);
			}
			presentType = "dead";
		} else if (catPresent === 8) {
			t.push(`你坐在桌前工作，${eventSlave.slaveName}小跑进来，一只手拿着亮闪闪的东西。${He}径直走到桌前，把一枚闪亮夺目的戒指丢在你面前，笑得露出了${his}珍珠般洁白的獠牙。这看起来是件贵重的珠宝，至少值几千信用点。你一边端详这件昂贵的东西，一边问${him}${he}是从哪儿弄来的。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `我找到了，${title}！这意味着它现在是你的了。`));
			} else {
				t.push(`然而，鉴于${he}完全不能说话，${he}只是微笑着回望着你。你觉得从那里得不到任何答案。`);
			}
			presentType = "nice";
		} else {
			t.push(`当你坐在桌前埋头工作时，${eventSlave.slaveName}小跑着闯了进来，手里举着某个闪亮的物件，那光芒在昏暗的房间里格外刺眼。${He}径直走到你的桌前，猛地将一块闪闪发光的金属砸在你面前，咧开嘴笑得露出${his}那对珍珠般洁白的獠牙，牙齿在金属的反光下泛着冷冽的光，仿佛是从嘴里咬出来的利刃，带着血腥与狂喜的意味。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `"看看我找到了什么，${title}！你可以把它挂在墙上什么的。是不是很漂亮？"`));
			} else {
				t.push(`${He} 俏皮地盯着你，在${him}后面左右扭动着${his}的屁股。`);
			}
			presentType = "junk";
		}
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`告诉${him}，在桌子底下口交会是更好的礼物`, blowjob),
			new App.Events.Result(`接受礼物`, yes),
			new App.Events.Result(`拒绝${his}的“礼物”`, no),
			(catPresent === 7)
				? new App.Events.Result(`把兔子煮了，和${him}一起吃`, rabbit,)
				: new App.Events.Result(),
			(presentType === "dead") && (V.noDeadShit === 0)
				? new App.Events.Result(`告诉 ${him} 别再往你桌上扔死东西`, noMoreDeadShit,)
				: new App.Events.Result(),
			(V.noDeadShit === 1)
				? new App.Events.Result(`收下礼物，并告诉${him} ${he}可以再次为你狩猎`, moreDeadShit,)
				: new App.Events.Result(),
		]);

		function blowjob() {
			const frag = new DocumentFragment();
			let t = [];
			if (presentType === "dead") {
				t.push(`你把桌上那只恶心的死动物拂开，建议${eventSlave.slaveName}不妨钻到你的桌子底下${himself}${PC.dick !== 0 ? "sucking you off" : "eating you out"}来更好地向${his}表达爱意，而你则继续工作。尽管当你把${his}刚捕来的猎物推开时${eventSlave.slaveName}短暂地露出了失望的神色，${he}还是急切地钻到了桌子底下，甚至懒得擦掉${his}嘴边的血。当你感到沾着温热鲜血的柔软毛发蹭上你的胯部时，你不禁短暂地质疑起自己是怎么走到这一步的。`);
			} else {
				t.push(`你把那份奇怪的礼物从桌上拂开，建议${eventSlave.slaveName}不如爬到你的书桌下${himself}并${PC.dick !== 0 ? "sucking you off" : "eating you out"}，这样能更好地向${his}表达爱意，而你则继续工作。尽管当你把${his}的礼物推开时，${eventSlave.slaveName}短暂地露出了失望的神情，但${he}还是听从你的建议钻到了桌下，在${his}膝盖上安顿下来；你开始工作时，感觉到一张柔软、毛茸茸的脸在你的胯部蹭来蹭去。`);
			}
			App.Events.addParagraph(frag, t);

			t = [];
			if (eventSlave.sexualFlaw !== "hates oral") {
				t.push(`当你重新开始工作时，猫${girl}用粗糙的爪子勾着你的皮肤，带着恶意地蹭着你、竖起毛，足足持续了一分钟，最后才把你那紧贴着肌肤的下装一把扒开，露出潮湿的私处，尽${his}最大努力用那双充满敌意的绿眼睛盯着你，让你无法专注于面前的生意，同时${he}`);
				if (eventSlave.skill.oral >= 60) {
					if (PC.dick !== 0) {
						t.push(`不停地向你吹气，同时巧妙地避开用${his}的獠牙刺伤你，在工作日里从你的阴茎上榨出大约五六次的射精。你的阴茎基本上`);
						if (canPenetrateThroat(V.PC)) {
							t.push(`插在${his}的喉咙里`);
						} else {
							t.push(`锁在${his}的嘴里`);
						}
						t.push(`在你干活时，而 ${his} 对你睾丸的熟练照料会在几分钟内诱使你重新投入行动`);
						if (canPenetrateThroat(V.PC)) {
							t.push(`把精液射进${his}的喉咙，`);
						} else {
							t.push(`用你的精液撑鼓${his}的脸颊，`);
						}
					} else {
						t.push(`舌头一次次地舔弄你，让你不停地为他服务，刺激着你的阴道，让你忍不住喷射而出，溅到 ${his} 毛茸茸的脸上，而你却还在努力工作，`);
					}
					t.push(`柔软的毛发一直夹在你大腿间，感觉妙不可言。`);
					t.push(`<span class="devotion inc">当${he}终于从桌子底下抬起头来时，${he}灿烂地笑了，已经为你服务了大半个工作日。</span>`);
				} else {
					t.push(`${PC.dick !== 0 ? `尽己所能地在你的鸡巴祭坛前侍奉 ${he} 能够，偶尔会让你从不停歇的口交中分心，当 ${his} sharp fangs prick your dick. Despite ${his} amateur efforts, ${he} 在接下来的几个小时里让你多次高潮，充满热情和活力地为你口交，尽管技巧欠佳。` : `在接下来的几个小时里笨拙地舔舐你, ${his} 粗糙的猫舌微微刮擦着你的褶皱，同时 ${he} 将它旋转搅动，最终让你达到高潮——接着一次又一次。 ${He} does ${his} 最好来伺候你的屄，即使只用 ${his} mediocre skills.`}`);
					t.push(`<span class="devotion inc">当${he}终于从桌子底下抬起头来时，${he}灿烂地笑了，已经为你服务了大半个工作日。</span>`);
				}
				eventSlave.devotion += 2;
			} else {
				t.push(`虽然 ${he}给你一个尽职的 ${PC.dick !== 0 ? "blowjob" : "cunnilingus session"}，但 ${he}显然不喜欢做口交，你一结束， ${he}就立刻跑开，把礼物忘在一边。`);
				eventSlave.devotion -= 2;
			}
			App.Events.addParagraph(frag, t);

			seX(eventSlave, "oral", V.PC, "penetrative");
			return frag;
		}

		function yes() {
			let t = [];
			if (catPresent === 0) {
				t.push(`${eventSlave.slaveName}冲你笑着，你接过这<span class="green">一沓现金</span>，感谢${him}把它带来。对像你这样富有的人来说，这笔钱微不足道，但对丢了它的某个倒霉蛋而言大概是笔不小的数目；不过当你把钱塞进口袋时，${eventSlave.slaveName}兴奋地左右甩动着${his}尾巴。`);
				if (canTalk(eventSlave)) {
					t.push(
						Spoken(eventSlave, `"当然，${title}!"`),
						`${He} 喵了一声，`
					);
				} else {
					t.push(`${He} 发出满意的呼噜声，`);
				}
				t.push(`然后离开<span class="devotion inc">，${his}的耳朵欢快地抖动着。</span>`);
				cashX(200, "event", eventSlave);
				eventSlave.devotion += 2;
			} else if (catPresent === 8) {
				t.push(`你拿起那枚<span class="green">昂贵的戒指，</span>决定不去追问怎么会有人“弄丢”这样一件精巧的首饰。尽管${eventSlave.slaveName}很聪明，但那枚闪亮戒指的道德与否、价值几何似乎都引不起${eventSlave.slaveName}的注意；看起来${he}其实并不在意它有多贵重，只在乎你收下了${his}的一份“小”礼物。${canTalk(eventSlave) ? `"它在你身上会很好看，${title}！" ${He} mrowls,` : `${He} makes a satisfied purring noise,`}随后离开，<span class="devotion inc">${his}的耳朵开心地抖动着。</span>`);
				cashX(2500, "event", eventSlave);
				eventSlave.devotion += 2;
			} else if (presentType === "junk") {
				t.push(`你拿起那件破烂玩意儿，端详了片刻，然后对${eventSlave.slaveName}微笑，感谢${him}给你带来了一件${he}显然视若珍宝的东西。当你说喜欢${his}这份小礼物时，${eventSlave.slaveName}毛茸茸的脸上顿时放出光彩——尽管它对你来说完全没用——而${his}的尾巴开始在${him}身后<span class="devotion inc">开心地左右摇摆。</span>`);
				if (canTalk(eventSlave)) {
					t.push(
						Spoken(eventSlave, `“我真高兴你喜欢它，${title}。我就知道你会喜欢！我很高兴你是我的${title}。”`),
						`${He} says,`
					);
				} else {
					t.push(`${He} 发出满意的呼噜声，`);
				}
				t.push(`然后让你把这个小玩意儿收进你的一个抽屉里。`);
				eventSlave.devotion += 4;
			} else {
				t.push(`你微微皱眉，拿起那只还在流血的死动物，把它从桌上拿开，免得血滴到什么重要的东西上。尽管你拥有${eventSlave.slaveName}并对${him}有绝对的支配权，但${his}脸上那种期待与兴奋的神情实在让人难以拒绝，于是你说非常为${him}感到骄傲，因为${him}打猎打得这么好。${eventSlave.slaveName}冲你咧嘴一笑，露出一口沾血的獠牙，显然对你的夸奖<span class="devotion inc">欣喜若狂</span>。`);
				if (canTalk(eventSlave)) {
					t.push(
						Spoken(eventSlave, `"我为你杀了它，${title}！我保证不会让任何恶心的害虫弄脏顶层公寓。"`),
						`${He} mrows,`
					);
				} else {
					t.push(`${He} 发出满意的呼噜声，`);
				}
				t.push(`然后留下你悄悄把死去的动物扔进附近的垃圾桶，并叫另一名奴隶来清理血迹。`);
				eventSlave.devotion += 6;
			}
			return t;
		}

		function no() {
			let t = [];
			if (presentType === "nice") {
				t.push(`你摇了摇头，把这份“捡到”的供奉推了回去。你告诉 ${him}，把这东西带来给你是一份很好的供奉，但随后简要解释说，不给别人选择就拿走他们的钱是不对的，而且外面很可能有人比你更需要这笔钱。${eventSlave.slaveName}`);
				if (canTalk(eventSlave)) {
					t.push(
						`阴茎 ${his} 略微抬起。`,
						Spoken(eventSlave, `“为什么不经选择拿走别人的钱就是错的，而你却奴役那么多人，${title}？”`),
						`你不想和一只体型过大的家猫争论伦理问题，于是告诉${him}事情就是如此，并让其离开，好让你回去工作。${eventSlave.slaveName}困惑地看了你一眼，然后走了出去。`
					);
				} else {
					t.push(`${He} 只是从 ${his} 喉咙深处发出困惑的声音，然后朝你点点头，走了出去。`);
				}
			} else if (presentType === "junk") {
				t.push(`你一只手把那块垃圾推进桌旁的垃圾桶，无视 ${his} 毛茸茸的脸上蔓延开的<span class="devotion dec">沮丧</span>神情。你严厉地告诉 ${him} 别再拿没用的垃圾烦你，还说有更重要的事要做，没空去看 ${his} 那些愚蠢的猫玩具和亮晶晶的石头。`);
				if (canTalk(eventSlave)) {
					t.push(
						Spoken(eventSlave, `"我——我、我很抱歉，${title}，我只是以为你会喜欢……"`),
						`${He} 虚弱地喵了一声。你告诉 ${him} 你不会。`
					);
				} else {
					t.push(`${He}发出一声悲伤的呜咽，这已是${he}在${his}失声的情况下能做到的全部。`);
				}
				t.push(`${he}离开时，${His}的眼睛看起来有些湿润。`);
				eventSlave.devotion -= 4;
			} else {
				t.push(`你用一只手拎起那只腐烂发臭的死动物，肮脏的内脏在你指尖蠕动，你恶心得皱起眉头，将那具臭气冲天的尸体狠狠扔进桌子旁边的垃圾桶里。等到那具腐烂的尸体彻底离开你的工作区域，你冷冷地盯着${eventSlave.slaveName}，语气严厉地训斥道：${he}刚才的行为简直令人作呕，不仅肮脏至极，还无比幼稚。你简直无法想象，${he}竟然敢把一具满身脓血、黏液四溢的尸体扔在你进行跨国商业谈判的地方，这简直是在毁掉你最重要的事业。`);
				if (canTalk(eventSlave)) {
					t.push(
						Spoken(eventSlave, `"对——对不起，${title}……我只是……真的很为此自豪，我想……我是为了你才杀了它的……"`),
						`${He} 弱弱地喵叫。`
					);
				} else {
					t.push(`${He}发出一声悲伤的呜咽，这已是${he}在${his}失声的情况下能做到的全部。`);
				}
				t.push(`你让 ${him} 清理 ${he} 在你桌上弄出的烂摊子，同时瞪着那只过度兴奋的猫${girl}。当 ${he} 俯身到桌面上开始清理血迹时，${His} 的眼睛看上去<span class="devotion dec">有点湿润</span>。`);
				eventSlave.devotion -= 6;
			}
			return t;
		}

		function rabbit() {
			let t = [];
			t.push(`你仔细看了看桌上的死兔子。这一次，这东西看起来居然还不错。它脖子下方有两个小小的刺孔，但尸体几乎完好无损，而且相当肥。如今，绝望的偷猎者违反旧世界政府那些无力执行的自然资源限制，兔子正成为越来越稀有的美味，你下定决心要把这份罕见的猎物烹煮吃掉。你把手放在桌上，抬头看向 ${eventSlave.slaveName}，告诉 ${him} ${he} 干得非常出色，你要把 ${his} 杀了烤来吃掉。${eventSlave.slaveName} 因这番夸奖几乎上下颤抖，显然很兴奋你能在 ${his} 在场时真正做点有用的事——也因为这顿真正美餐的前景而兴奋。听 ${him} 滔滔不绝地夸了你几分钟后，你打发 ${him} 回去工作。当天晚上，你们俩一起享用了美味的烤兔肉，烤得表皮金黄酥脆，内里柔嫩，汁水顺着你们俩的脸颊流下来。`);
			if (canTalk(eventSlave)) {
				t.push(
					Spoken(eventSlave, `你就是`),
					App.UI.DOM.makeElement("span", Spoken(eventSlave, "best,"), ["devotion", "inc"]),
					Spoken(eventSlave, `${title}."`),
					`${He} mrows,`
				);
			} else {
				t.push(`${He}在你进食时久久地<span class="devotion inc">幸福地</span>凝视着你的眼睛，`);
			}
			t.push(`带血的汁液今天第二次流进 ${his} 嘴周围的毛发中。`);
			eventSlave.devotion += 8;
			return t;
		}

		function noMoreDeadShit() {
			let t = [];
			t.push(`你一拳砸在桌上，声音大得让 ${eventSlave.slaveName} 吓了一跳，${his} 的尾巴也猛地直竖到半空中，那只死动物还在你桌上流血，你冲那只蠢猫${girl} 大吼，叫别再把肮脏的他妈死动物丢到你桌上，而且你其余那些白痴猫荡妇也都别再这么干了。你冲 ${him} 大吼时，${eventSlave.slaveName} 在你桌前畏缩着，${his} 因捕到猎物而有的全部自豪和兴奋立刻被忘得一干二净。`);
			if (canTalk(eventSlave)) {
				t.push(
					Spoken(eventSlave, `"我——我不知道你这么讨厌我打猎，${title}，"`),
					`${He} 弱弱地喵叫。`,
					Spoken(eventSlave, `"我只是想让你骄傲——呃、呃，我保证我会停下来的……"`),
					`你告诉${him}，${he}最好识相点，否则你会把${his}的屁股打得通红，让${he}一个月都走不了路。`
				);
			} else {
				t.push(`${He} 发出了一声悲伤的呜咽，鉴于 ${his} 不能说话，这已是 ${he} 能做到的全部。你告诉 ${him}，那最好意味着 ${he} 会停下来，而 ${he} 虚弱地上下点着 ${his} 的头确认。`);
			}
			t.push(`${He} 尽 ${his} 最大努力藏起 ${his} <span class="devotion dec">含泪的眼睛</span>，而 ${he} 开始清理你的桌子，但那些眼泪相当明显。`);
			V.noDeadShit = 1;
			eventSlave.devotion -= 10;
			return t;
		}

		function moreDeadShit() {
			let t = [];
			t.push(`你叹了口气，${eventSlave.slaveName} 又一次把一份愚蠢的礼物丢到你桌上，你疲惫地告诉 ${him}，${he} 又可以打猎了。${His} 的尖耳朵立刻竖了起来，瞬间忘掉了几秒前 ${he} 作为贡品献给你的东西。`);
			if (canTalk(eventSlave)) {
				t.push(Spoken(eventSlave, `"真的吗！？我——谢谢，${title}！我保证会找很多猎物杀给你！我会成为史上最好的猎人！"`));
			} else {
				t.push(`${He}热情地左右扭动${his}屁股，用${his}受损的声带发出最响亮的呼噜声。`);
			}
			t.push(`你无奈地叹了口气，那只兴奋的猫${girl}<span class="devotion inc">热情地</span>蹦出房间，你则在心里做好准备，迎接${he}接下来可能为了炫耀${his}猫一般的爱慕而丢到你桌上的任何恶心尸体。`);
			V.noDeadShit = 0;
			eventSlave.devotion += 8;
			return t;
		}
	}
};
