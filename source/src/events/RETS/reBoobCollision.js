// cSpell:ignore againnn, nooo, fffuck

App.Events.RETSBoobCollision = class RETSBoobCollision extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canWalk,
				canTalk,
				canHear,
				s => s.assignment !== Job.QUARTER,
				s => s.devotion > 20,
				s => s.trust > 20,
				s => s.boobs > 3000,
				s => (s.attrXX >= 50 || (s.fetish === "boobs" && s.fetishStrength > 95))
			],
			[ // and subslave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasAnyArms,
				canStand,
				canTalk,
				canHear,
				isSlaveAvailable,
				s => s.devotion > 20,
				s => s.boobs > 3000,
			]
		];
	}

	execute(node) {
		const [eventSlave, subSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, woman, girl, loli
		} = getPronouns(eventSlave);
		const {say, title} = getEnunciation(eventSlave);
		const {
			him2, girl2, his2, he2, He2, woman2, hers2, loli2
		} = getPronouns(subSlave).appendSuffix("2");
		const {title: title2, say: say2} = getEnunciation(subSlave);

		App.Events.drawEventArt(node, [eventSlave, subSlave], "no clothing");

		let t = [];

		t.push(`你在繁忙时段路过奴隶区。奴隶们匆忙地来回奔走，赶着洗澡、吃饭和穿衣。尤其匆忙的是`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","));
		t.push(`${his}`);
		if (eventSlave.belly >= 10000) {
			if (eventSlave.bellyPreg >= 8000) {
				t.push(`heavy pregnancy`);
			} else {
				t.push(`heavy belly`);
			}
			t.push(`and`);
		}
		if (eventSlave.boobs > 8000) {
			t.push(`巨大的乳房严重妨碍着 ${him}`);
		} else {
			t.push(`巨大的乳房妨碍了行动`);
		}
		t.push(`当 ${he} 四处奔忙时。从淋浴间回到睡眠区，${he} 转过一个拐角，重重撞上`);
		t.push(App.UI.DOM.combineNodes(contextualIntro(eventSlave, subSlave, true), "."));
		t.push(`两个奴隶都赤裸着，她们巨大的乳房相撞，发出明显的疼痛声响。${eventSlave.slaveName}有足够的冲力，使${he}完全压制了上半身较重的${subSlave.slaveName}。可怜的`);
		if (subSlave.physicalAge > 30) {
			t.push(woman2);
		} else {
			t.push(girl2);
		}
		t.push(`crashes backwards, ${his2}`);
		if (subSlave.butt > 8) {
			t.push(`monstrous bottom`);
		} else if (subSlave.butt > 4) {
			t.push(`big behind`);
		} else {
			t.push(`hind end`);
		}
		t.push(`啪的一声摔在地板上。${eventSlave.slaveName}落在${him2}身上，这一跌加上${eventSlave.slaveName}突然压在${him2}身上的重量，把${subSlave.slaveName}肺里的空气全挤了出来，发出一声呼。`);
		App.Events.addParagraph(node, t);
		t = [];
		t.push(Spoken(eventSlave, `"对不起！我非常抱歉，"`));
		t.push(`${eventSlave.slaveName}道了歉。${He}开始试着把${himself}从身上解开，${subSlave.slaveName}则挣扎着想把${his2}的气喘回来，但你看到${eventSlave.slaveName}的背僵住了。${He}不再试图起身。随着碰撞的不适渐渐消退，${he}注意到了${subSlave.slaveName}在${him}身下的温暖，还有她们的乳头彼此挤压在一起的样子。${he}冲动地深深吻上了${subSlave.slaveName}的嘴唇，`);
		if (eventSlave.boobs+subSlave.boobs > 20000) {
			t.push(`尽管她们之间的乳房体积如此庞大，以至于 ${he} 必须努力才能将 ${his} 的嘴巴带下来与 ${subSlave.slaveName} 的相接。`);
		} else if (eventSlave.belly >= 5000 && subSlave.belly >= 5000) {
			t.push(`尽管他们合计`);
			if (eventSlave.bellyPreg >= 5000) {
				t.push(`pregnancies`);
			} else {
				t.push(`bellies`);
			}
			t.push(`以及乳房让事情变得复杂。`);
		} else if (eventSlave.belly >= 120000 || subSlave.belly >= 120000) {
			t.push(`even though`);
			if (eventSlave.belly >= 120000) {
				t.push(`${his} massive `);
				if (eventSlave.bellyPreg >= 5000) {
					t.push(`pregnancy`);
				} else {
					t.push(`belly`);
				}
				t.push(`使到达${subSlave.slaveName}处变得困难。`);
			} else {
				t.push(`${subSlave.slaveName}的巨大`);
				if (eventSlave.bellyPreg >= 5000) {
					t.push(`pregnancy`);
				} else {
					t.push(`belly`);
				}
				t.push(`complicates reaching ${hers2}.`);
			}
		} else {
			t.push(`将胸部紧紧挤压在一起，以便 ${he} 能够穿过她们之间柔软的肉体。`);
		}
		App.Events.addParagraph(node, t);
		t = [];
		t.push(`"H-hey，"${subSlave.slaveName}在${eventSlave.slaveName}终于打破唇锁时喘息着说，但${he2}显然并不怎么不高兴。${eventSlave.slaveName}显然已经完全忘记了与另一个奴隶的相遇，现在有其他事情在${his}脑海中，开始摩擦着${him2}。当${subSlave.slaveName}对这个好色的...`);
		if (eventSlave.physicalAge > 30) {
			t.push(woman);
		} else if (eventSlave.physicalAge >= 18) {
			t.push(girl);
		} else if (eventSlave.physicalAge >= 13) {
			t.push(`teenager`);
		} else {
			t.push(loli);
		}
		t.push(`在${him2}上面，${eventSlave.slaveName}`);
		if (canPenetrate(eventSlave)) {
			if (!canDoVaginal(subSlave)) {
				if (subSlave.anus === 0 || !canDoAnal(subSlave)) {
					t.push(`伸手向下，把${his}迅速硬起来的阴茎放到${subSlave.slaveName}的大腿之间磨蹭。`);
					actX(eventSlave, "penetrative"); // frottage is not recorded
				} else if (eventSlave.dick > 4) {
					t.push(`将${subSlave.slaveName}的双腿推开以转动${his2}的臀部，伸手向下，并`);
					if (subSlave.anus > 2) {
						t.push(`在将一些唾液抹在${his}的阴茎上后，将其塞入${subSlave.slaveName}的肛门。`);
					} else {
						t.push(`小心翼翼地将${his}的阴茎推入呻吟的${subSlave.slaveName}紧绷的臀部中。`);
					}
					seX(subSlave, "anal", eventSlave, "penetrative");
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				} else {
					t.push(`将${subSlave.slaveName}的双腿推开以转动${his2}的臀部，伸手向下，并`);
					if (subSlave.anus > 2) {
						t.push(`把${his}的阴茎推入${subSlave.slaveName}的肛门，由于${he}的肛门足够松弛，因此不需要太多润滑剂。`);
					} else {
						t.push(`将${his}的阴茎推入${subSlave.slaveName}自愿的臀部中。`);
					}
					seX(subSlave, "anal", eventSlave, "penetrative");
					tryKnockMeUp(subSlave, 5, 1, eventSlave);
				}
			} else {
				if (subSlave.vagina === 0) {
					t.push(`伸手向下，把${his}迅速硬起来的阴茎放到${subSlave.slaveName}的大腿之间磨蹭。`);
				} else if (eventSlave.dick > 4) {
					t.push(`reaches down`);
					if (subSlave.vagina > 1) {
						t.push(`将 ${his} 巨大的阴茎插入 ${subSlave.slaveName} 松软湿润的阴道中`);
					} else {
						t.push(`并且小心翼翼地将 ${his} 的阴茎推入到 ${subSlave.slaveName} 抱怨不止的紧缩阴蒂中。`);
					}
					seX(subSlave, "vaginal", eventSlave, "penetrative");
					tryKnockMeUp(subSlave, 5, 0, eventSlave);
				} else {
					t.push(`reaches down`);
					if (subSlave.vagina > 1) {
						t.push(`并把 ${his} 的阴茎插入 ${subSlave.slaveName} 松软湿润的阴道中。`);
					} else {
						t.push(`将 ${his} 的阴茎插入 ${subSlave.slaveName} 紧密的阴道中。`);
					}
					seX(subSlave, "vaginal", eventSlave, "penetrative");
					tryKnockMeUp(subSlave, 5, 0, eventSlave);
				}
			}
		} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis) && eventSlave.dick >= 8) {
			t.push(`伸手将 ${his} 快速变硬的怪物般的阴茎放在 ${subSlave.slaveName} 的大腿之间，进行一会儿的摩擦。`);
		} else if (eventSlave.dick > 0 && !(eventSlave.chastityPenis)) {
			t.push(`开始用${his}柔软的阴蒂摩擦${subSlave.slaveName}的${genitalDesc(false, true)}。`);
		} else if (eventSlave.dick > 0 && (eventSlave.chastityPenis === 1)) {
			t.push(`开始用${his}的贞洁笼摩擦${subSlave.slaveName}的${genitalDesc(true, true)}。`);
		} else if (eventSlave.chastityVagina) {
			t.push(`开始用${his}的贞洁带摩擦${subSlave.slaveName}的${genitalDesc(true, true)}。`);
		} else if (eventSlave.vagina === -1) {
			t.push(`开始用${his}柔软的私处摩擦${subSlave.slaveName}的${genitalDesc(false, false)}。`);
		} else {
			t.push(`开始用${his}湿润的阴道摩擦${subSlave.slaveName}的${genitalDesc(false, false)}。`);
		}

		function genitalDesc(doubleChastity, pussy) {
			if (subSlave.chastityVagina) {
				if (doubleChastity) {
					return "自己的腰带，一副相当可悲的模样";
				}
				return "chastity belt";
			} else if (subSlave.dick > 0) {
				return "dick";
			} else if (subSlave.vagina === -1) {
				return "asspussy";
			} else {
				if (pussy) { // Why??
					return "pussy";
				} else {
					return "mons";
				}
			}
		}

		t.push(`${he}让${himself}摆好姿势后，${subSlave.slaveName}绕过${eventSlave.slaveName}的${eventSlave.skin}身体去抓${his}的屁股。${He2}把${eventSlave.slaveName}按在${him2}身上，${eventSlave.slaveName}开始轻轻耸动，并伸长${his2}的脖子去亲吻${him}。`);


		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result("Fuck them", fuck),
			(eventSlave.anus > 0 && canDoAnal(eventSlave))
				? new App.Events.Result("支配笨拙奴隶的屁股", dominate)
				: new App.Events.Result(),
			((eventSlave.relationship === 0 || eventSlave.relationship === -1) && (subSlave.relationship === 0 || subSlave.relationship === -1))
				? new App.Events.Result("What a cute couple", couple)
				: new App.Events.Result(),
		]);


		function fuck() {
			t = [];

			t.push(`你走近那些该死的奴隶，跪在他们旁边，占有欲地抚摸着 ${eventSlave.slaveName} 的屁股。奴隶甚至不用看，通过你的触感就认出了你，愉快地向你打招呼："你好 ${title}！" ${subSlave.slaveName} 咯咯地笑，转过身来`);
			if (canSee(subSlave)) {
				t.push(`see.`);
			} else {
				t.push(`greet you.`);
			}
			t.push(`“嗨，${title2}，”${he2}齐声说道。${eventSlave.slaveName}在你的手下扭动${his}的臀部，<span class="trust inc">相信你的判断，</span>并且${subSlave.slaveName}`);
			if (canSee(subSlave)) {
				t.push(`watches`);
			} else {
				t.push(`waits`);
			}
			t.push(`想看看你会怎么做 <span class="trust inc">满怀期待。</span>`);
			if (V.PC.dick === 0) {
				t.push(`你决定利用奴隶们自己摆成的姿势。脱光衣服后，你四肢着地趴到她们前面，然后向后挪进她们之间，直到你实际上坐在了她们乳房之间形成的巨大软垫上。这样一来，你的阴户正对着${subSlave.slaveName}的嘴，而你的屁股就在${eventSlave.slaveName}的脸前。${subSlave.slaveName}开始卖力地舔舐你，${eventSlave.slaveName}在你的每条大腿上各印下一个湿吻后，用${his}的舌头从你的阴户根部沿着会阴舔过，然后开始亲吻你的肛门。她们嘴巴营造出的湿热天地如此强烈，你的手臂几乎支撑不住。`);
				seX(eventSlave, "oral", V.PC, "vaginal");
				seX(subSlave, "oral", V.PC, "anal");
			} else {
				t.push(`他们不需要等待太久。没有必要过于有创意。你从他们身后开始，从顶部开始，将你的阴茎贴在${eventSlave.slaveName}的背上，这引起了期待的颤抖。往下移动，你`);
				if (!canDoAnal(eventSlave)) {
					if (V.PC.vagina !== -1) {
						t.push(`用你炽热的阴道沿着 ${his} 臀部顶部滑动，然后`);
					}
					t.push(`在继续之前，用龟头沿着${eventSlave.slaveName}的贞操带描摹。你把沾着前液的龟头向下移到${his}柔软会阴`);
				} else if (eventSlave.anus === 0) {
					if (V.PC.vagina !== -1) {
						t.push(`用你炽热的阴道沿着 ${his} 臀部顶部滑动，然后`);
					}
					t.push(`用你的龟头在${eventSlave.slaveName}处女的臀部上挑逗片刻，然后继续。你将沾满前液的龟头向下移到${his}柔软会阴处`);
				} else if (eventSlave.anus < 3) {
					t.push(`将你的鸡巴顶向${eventSlave.slaveName}紧致的肛门，让${him}一时绷紧并挣扎，随后它便滑进了${him}。在把${his}的屁股彻底操了一遍后，你把湿漉漉的龟头沿着${his}柔软的会阴向下移动`);
					seX(subSlave, "anal", V.PC, "penetrative");
					tryKnockMeUp(eventSlave, 5, 1, V.PC);
				} else {
					t.push(`将你的阴茎推入${eventSlave.slaveName}的肛门和阴道，它轻松地接受了。在好好地抽插之后，你将湿润的阴茎头向下移动到${his}柔软的会阴处`);
					seX(subSlave, "anal", V.PC, "penetrative");
					tryKnockMeUp(eventSlave, 5, 1, V.PC);
				}
				if (!canDoVaginal(eventSlave) || (eventSlave.vagina === 0)) {
					t.push(`并钻进两个奴隶之间温暖的空隙里待了一小会儿。`);
				} else {
					t.push(`并进入 ${his} 的阴道，好好地狠狠地干她。`);
					seX(eventSlave, "vaginal", V.PC, "penetrative");
					tryKnockMeUp(eventSlave, 5, 0, V.PC);
				}
				t.push(`然后你在${him}下方照料${subSlave.slaveName}，`);
				if (canDoVaginal(subSlave) && subSlave.vagina > 0) {
					t.push(`让${him2}也体验一下，用${his2}主人的阴茎插入${his2}的女性生殖器之前`);
					seX(eventSlave, "vaginal", V.PC, "penetrative");
					tryKnockMeUp(subSlave, 5, 0, V.PC);
				}
				if (subSlave.anus === 0 || !canDoAnal(subSlave)) {
					t.push(`用奴隶挤在一起的臀部来回摩擦。`);
				} else {
					t.push(`在${eventSlave.slaveName}夹在你们之间的情况下，尽可能狠狠地操${him2}的屁股。`);
					seX(subSlave, "anal", V.PC, "penetrative");
					tryKnockMeUp(subSlave, 5, 1, V.PC);
				}
			}
			t.push(`然后你再往上移动，直到你精疲力尽，他们则无力地躺在汗水和乳房的池子里。`);
			subSlave.trust += 2;
			eventSlave.trust += 2;

			return t;
		}

		function dominate() {
			const frag = document.createDocumentFragment();
			t = [];
			const Yessir = Spoken(eventSlave, `Yes ${title}`);
			const cm = V.showInches === 2 ? "inch" : "centimeter";

			t.push(`你告诉${eventSlave.slaveName}，那确实是${him}非常笨拙的表现。奴隶们感到惊讶，因为他们不知道你在看着，这产生了令人愉快的胸部晃动。`);
			t.push(`"${Yessir}，" ${eventSlave.slaveName} 顺从地 ${say}，怀疑你还没完。${He} 说得对。你以闲散、揣测的语气思忖着，有 ${his} 那巨大的胸部`);
			if (eventSlave.belly >= 10000) {
				t.push(`and big belly`);
			}
			t.push(`把 ${him} 按在地上，${subSlave.slaveName} 又那样抓着 ${his} 的屁股，${he} 起不来。"${Yessir}，" ${he} 同意道。颇为无奈，你继续说道。"${Yessir}，" ${he} 鹦鹉学舌道。无法逃脱，你总结道。"${Yessir}，${he} 呻吟道。`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`你让${subSlave.slaveName}去`);
			if (canPenetrate(subSlave)) {
				t.push(` sodomize ${him}。${subSlave.slaveName}急忙服从，将手塞进他们的臀部之间，`);
				if (subSlave.dick > 4) {
					if (eventSlave.anus > 2) {
						t.push(`将 ${his2} 阴茎塞进 ${eventSlave.slaveName}'s 松弛的肛门。`);
					} else {
						t.push(`小心地将${his2}的阴茎推入${eventSlave.slaveName}紧绷的肛门中。`);
					}
					t.push(`${eventSlave.slaveName} 猛烈地骑着 ${subSlave.slaveName}，知道 ${his} 的屁股越松，你计划的任何事就越容易。${subSlave.slaveName} 的大工具迅速撑开 ${his} 的洞。`);
				} else {
					if (eventSlave.anus > 2) {
						t.push(`将 ${his2} 阴茎塞进 ${eventSlave.slaveName}'s 松弛的肛门。`);
					} else {
						t.push(`把${his2}的鸡巴一下下顶进${eventSlave.slaveName}紧致的肛门。`);
					}
					t.push(`${eventSlave.slaveName} 猛烈地骑着 ${subSlave.slaveName}，知道 ${his} 的屁股越松，你计划的任何事就越容易。${subSlave.slaveName} 的阴茎不够大，没法把 ${him} 撑开多少，所以 ${eventSlave.slaveName} 为了做好准备，伸手绕过去，在旁边多塞进一根手指。`);
				}
				t.push(`你`);
				if (V.PC.dick === 0) {
					t.push(`put on a strap-on,`);
				}
				t.push(`停止${his}绝望的耸动，然后把${his}`);
				if (eventSlave.bellyPreg >= 1500) {
					t.push(`gravid`);
				} else if (eventSlave.belly >= 1500) {
					t.push(`bloated`);
				}
				t.push(`躯干向后靠在 ${subSlave.slaveName} 的胸部上。${subSlave.slaveName} 抓住 ${eventSlave.slaveName} 的臀部，以 ${he2} 所能做到的最大幅度将它们向两边分开，使 ${eventSlave.slaveName} 本已塞满的肛门彻底失去遮挡。${eventSlave.slaveName} 深吸一口气，缓缓呼出，同时 ${he} 感觉到`);
				if (V.PC.dick === 0) {
					t.push(`穿戴式假阳具的龟头`);
				} else {
					t.push(`your cockhead`);
				}
				t.push(`press insistently against the outside of ${his} anus and then, ${cm} by agonizing ${cm}, seat itself up ${his} butt alongside ${subSlave.slaveName}'s 的鸡巴。 ${He} 当你开始抽送时，她颤抖起来。 ${subSlave.slaveName}, overstimulated, climaxes first; as the edge comes off ${his2} hard-on, ${his2} cock slides out of ${eventSlave.slaveName}'她的屁股，让你对那被撑松、浸满精液的穴口毫不留情。`);
				seX(eventSlave, "anal", subSlave, "penetrative");
				seX(eventSlave, "anal", V.PC, "penetrative");
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 1, V.PC);
				}
				tryKnockMeUp(eventSlave, 5, 1, subSlave);
			} else {
				t.push(`用手指操${him}。${subSlave.slaveName}急忙服从，向内伸手并`);
				if (subSlave.anus > 2) {
					t.push(`将双手的两根手指推入 ${eventSlave.slaveName} 松弛的肛门中。`);
				} else {
					t.push(`小心地将双手各一根手指伸进${eventSlave.slaveName}紧致的肛门。`);
				}
				t.push(`${eventSlave.slaveName} 恳求 ${subSlave.slaveName} 操 ${his} 的屁股，知道 ${his} 的屁股越松，你们无论计划什么都会越容易。${subSlave.slaveName} 尽 ${his2} 最大努力，用 ${his2} 的手指在 ${he2} 能做到且不弄疼 ${him} 的情况下尽量撑开 ${eventSlave.slaveName} 的括约肌。`);
				seX(eventSlave, "anal", subSlave, "penetrative");
				seX(eventSlave, "anal", V.PC, "penetrative");
				t.push(`一旦你确信 ${he} 能承受接下来的一切，你`);
				if (V.PC.dick === 0) {
					t.push(`put on a strap-on,`);
				}
				t.push(`稳住${his}的臀部，然后顶入${his}`);
				if (eventSlave.bellyPreg >= 1500) {
					t.push(`gravid`);
				} else if (eventSlave.belly >= 1500) {
					t.push(`bloated`);
				}
				t.push(`躯干向后倒在${subSlave.slaveName}的乳房上。${subSlave.slaveName}向两边拉开，为你把${eventSlave.slaveName}的洞撑开。${eventSlave.slaveName}深吸一口气，缓缓吐出，同时${he}感觉到`);
				if (V.PC.dick === 0) {
					t.push(`穿戴式假阳具的龟头`);
				} else {
					t.push(`your cockhead`);
				}
				t.push(`从${subSlave.slaveName}的手指间滑过，被令人痛苦的${cm}所${cm}，然后顶入${his}的臀部。当你开始抽插时，${He}颤抖起来。${subSlave.slaveName}让${his2}的手指留在原处，尽${his2}最大努力用它们在${eventSlave.slaveName}的屁股里为你手淫。`);
				if (canPenetrate(V.PC)) {
					tryKnockMeUp(eventSlave, 5, 1, V.PC);
				}
			}
			t.push(`当你完成后，你拔出来，让 ${eventSlave.slaveName} 塌倒，呜咽着、颤抖着，落在 ${subSlave.slaveName} 的乳房上。 ${subSlave.slaveName}`);
			if (canSee(subSlave)) {
				t.push(`winks`);
			} else {
				t.push(`smiles`);
			}
			t.push(`at you over ${his2} shoulder. ${Spoken(subSlave, `"真有趣，${title2}，"`)} ${he2} ${say2}s brightly. "<span class="devotion inc">${Spoken(subSlave, `Can we do that again`)}</span> ${Spoken(subSlave, `soon, please?"`)}`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`"Ohh fffuck," ${eventSlave.slaveName} moans into ${his} 胸部，不知在对谁说话。`);
			subSlave.devotion += 4;
			if (eventSlave.anus < 3) {
				t.push(Spoken(eventSlave, `"Please nooo, <span class="lime">我可怜的小穴再也回不到从前了啊啊啊。</span>"`));
				eventSlave.anus += 1;
			}

			App.Events.addParagraph(frag, t);
			t = [];
			return frag;
		}

		function couple() {
			const frag = document.createDocumentFragment();
			t = [];

			t.push(`You tell them they make a cute couple. The slaves start with surprise, since they didn't know you were watching, producing a delightful jiggle of smashed-together boob. "Thank you, ${properMaster()}," they chorus correctly, before turning back to look at each other. They take your comment quite seriously, both of them seemingly forgetting that they're in the middle of having sex to consider it. ${eventSlave.slaveName} speaks first.`);
			t.push(Spoken(eventSlave, `"我想我从来没那样想过你,"`));
			t.push(`${he} says to the huge-boobed`);
			if (subSlave.physicalAge > 30) {
				t.push(woman2);
			} else if (subSlave.physicalAge > 18) {
				t.push(girl2);
			} else if (subSlave.physicalAge > 12) {
				t.push("teen");
			} else {
				t.push(loli2);
			}
			t.push(`trapped beneath ${him}.`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`${subSlave.slaveName}, who is still holding ${eventSlave.slaveName}'s的臀部，捏了一把。 ${Spoken(subSlave, `"Well, you silly ${girl}, 你现在怎么看？"`)}`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`${eventSlave.slaveName} stiffens with sudden embarrassment. "Uh, um," ${he} stammers, before saying in a rush, ${Spoken(eventSlave, `"${subSlave.slaveName}, will you go out with me?"`)}`);
			App.Events.addParagraph(frag, t);
			t = [];
			t.push(`${subSlave.slaveName} 笑了，笑声纯净明朗，并给了 ${eventSlave.slaveName} 在……的尖端上可爱地轻啄一下 ${his} nose. ${Spoken(subSlave, `"<span class="relationship">Of course I will,</span>"`)} ${he2} purrs, and runs ${his2} hands up ${eventSlave.slaveName}'s back to hug ${him} tightly.`);
			App.Events.addParagraph(frag, t);
			t = [];

			t.push(`你开口之后，这次相遇变得比之前真挚得多。 ${eventSlave.slaveName}, who seems affected, says self-consciously,`);
			t.push(Spoken(eventSlave, `"Um, does this mean I get a ${girl2}每次我笨手笨脚的时候……朋友？"`));
			t.push(`${subSlave.slaveName} giggles and shushes ${him}. They begin to kiss earnestly while they fuck, and you leave them to it. Each of them comes to you later to <span class="devotion inc">thank you</span> 为的是感谢你允许他们在一起。`);
			subSlave.devotion += 2;
			eventSlave.devotion += 2;
			subSlave.relationship = 3;
			subSlave.relationshipTarget = eventSlave.ID;
			eventSlave.relationship = 3;
			eventSlave.relationshipTarget = subSlave.ID;
			App.Events.addParagraph(frag, t);
			t = [];
			return frag;
		}
	}
};
