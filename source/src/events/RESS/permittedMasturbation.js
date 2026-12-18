App.Events.RESSPermittedMasturbation = class RESSPermittedMasturbation extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				hasBothArms,
				canMove,
				canHear,
				s => s.devotion > 50,
				s => (canDoAnal(s) || canDoVaginal(s)),
				s => s.assignment !== Job.QUARTER,
				s => s.assignment !== Job.CONCUBINE,
				s => s.assignment !== Job.MASTERSUITE,
				s => s.rules.release.masturbation === 1,
				s => s.energy > 80,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, hers
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const belly = bellyAdjective(eventSlave);
		let didAnal = false;
		let didVaginal = false;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let r = [];
		r.push(`深夜在顶层公寓里漫步，思索着一个商业问题，你路过`);
		if (eventSlave.ID === V.HeadGirlID && V.HGSuite > 0) {
			r.push(`你的女班长套房的门`);
		} else if (eventSlave.rules.living === "luxurious") {
			r.push(`其中一间舒适小奴隶卧室的门`);
		} else {
			r.push(`穿过空旷的奴隶宿舍`);
		}
		r.push(`and see`);
		r.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, eventSlave, true), ","));
		r.push(`今晚独自一人躺在床上。${He} 当然赤裸着身子，而且没有把被子拉到 ${himself} 上。${He} 正面朝下躺着，`);
		if (eventSlave.belly >= 10000) {
			r.push(`不过${his}鼓胀的中段迫使${him}笨拙地扭动身体，`);
		} else if (eventSlave.boobs > 10000) {
			r.push(`尽管${his}巨大的乳房尴尬地支撑着${his}的躯干，`);
		} else if (eventSlave.boobs > 1600) {
			r.push(`与${his}巨大的乳房挤压在${his}${eventSlave.skin}的躯干两侧，`);
		}
		r.push(`humping the sheets`);
		if (eventSlave.vagina === -1 && eventSlave.dick === 0) {
			r.push(`并用手摩擦${his}的会阴和后穴。`);
		} else if (eventSlave.belly >= 10000) {
			r.push(`在${his} ${belly}肚子的阻碍下，${he}尽力而为。`);
		} else if (eventSlave.chastityVagina) {
			r.push(`徒劳地隔着${his}的贞操带。`);
		} else if (eventSlave.chastityPenis === 1) {
			r.push(`徒劳地带着${his}被锁住的阴茎。`);
		} else if (eventSlave.dick > 15 && !canAchieveErection(eventSlave)) {
			r.push(`与${his}只柔软的蟒蛇阴茎.`);
		} else if (eventSlave.dick > 6 && !canAchieveErection(eventSlave)) {
			r.push(`而${his}的巨屌已经膨胀到${he}所能达到的极限。`);
		} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
			r.push(`带着 ${his} 悲伤、柔软的阴茎。`);
		} else if (eventSlave.dick > 3) {
			r.push(`配合 ${his} 巨大的上下抽动的阴茎所需的巨大泵。`);
		} else if (eventSlave.dick > 0) {
			r.push(`带着 ${his} 硬挺的阴茎。`);
		} else {
			r.push(`与 ${his} 需求的阴道一起。`);
		}
		r.push(`${He}正用${his}的右臂来`);
		if (canDoVaginal) {
			if (eventSlave.vagina > 2) {
				r.push(`用一个大阴茎振动器猛插${himself}，并`);
			} else if (eventSlave.vagina > 0) {
				r.push(`用 dildo 贯穿${himself}的肛门，`);
			} else {
				r.push(`finger ${himself}, and`);
			}
		} else {
			if (eventSlave.anus > 2) {
				r.push(`用一个大阴茎插入${himself}的肛门，并`);
			} else if (eventSlave.anus > 1) {
				r.push(`用一个 dildo fuck ${his}自己的屁股，并`);
			} else if (eventSlave.anus > 0) {
				r.push(`用两个手指fuck ${his}自己的肛门，并`);
			} else {
				r.push(`撩拨 ${his} 处女的肛门，和`);
			}
		}
		if (eventSlave.fetish === "cumslut" && eventSlave.fetishKnown) {
			r.push(`正在用左手的两根手指给${his}口交。`);
		} else if (eventSlave.fetish === "masochist" && eventSlave.fetishKnown) {
			r.push(`让 ${his} 的左手被压在 ${his} 的胸下，残忍地`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`twist`);
			} else {
				r.push(`finger`);
			}
			r.push(`${his} own nipples.`);
		} else if (eventSlave.fetish === "pregnancy" && eventSlave.fetishKnown && eventSlave.bellyPreg >= 1500) {
			r.push(`正用${his}的左手按摩${his} ${belly}怀孕的肚子。`);
		} else if (eventSlave.fetish === "buttslut" && eventSlave.fetishKnown) {
			r.push(`正在用 ${his} 的左手温柔地按摩那个臀部，将其拉到一侧以进一步刺激 ${his} 的肛门。`);
		} else if (eventSlave.fetish === "boobs" && eventSlave.fetishKnown) {
			r.push(`正在用${his}左手抚摸${his}自己的乳房。`);
		} else {
			r.push(`正用${his}左手`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`stimulate`);
			} else {
				r.push(`finger`);
			}
			r.push(`a nipple.`);
		}
		r.push(`像${hers}这样有强烈性欲的奴隶往往需要自慰才能入睡。${He}完全专注于其他事情，没有注意到你。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`Sleep with ${him}`, sleep),
			new App.Events.Result(`Exhaust ${him}`, exhaust, virginityWarning()),
			(eventSlave.fetishKnown === 1 && eventSlave.fetish !== Fetish.NONE)
				? new App.Events.Result(`睡前迎合 ${his} 的癖好`, bedtime, virginityWarning())
				: new App.Events.Result(),
		]);

		/** @returns {string[]} */
		function sleep(){
			r = [];
			r.push(`当${he}感觉到你的手放在${his}上时，${He}惊得一跳`);
			if (eventSlave.weight > 160) {
				r.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				r.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`soft`);
			}
			r.push(`背对着，但已习惯了你的触碰，也知道你是谁。${He}没有停下${his}的自慰，知道如果你想${him}这么做，你会告诉${him}。你按摩${his}温暖的皮肤，享受着摆在你面前的这场自慰表演所散发的动物般的活力。${He}逐渐接近高潮，转过${his}的头`);
			if (canSee(eventSlave)) {
				r.push(`to glance at`);
			} else {
				r.push(`to listen to`);
			}
			r.push(`你曾经一两次尝试过，但最终意识到你只是在这里观看。${He} 急忙翻过身来迎接 ${his} 的高潮，效率极高。`);
			if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`滴落着${his}虚弱的高潮到${his}上`);
				if (eventSlave.belly >= 1500) {
					r.push(`${belly}`);
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`pregnant`);
					}
				}
				r.push(`belly`);
			} else if (eventSlave.balls > 3) {
				r.push(`将${his}的大量精液喷满${his}`);
				if (eventSlave.belly >= 1500) {
					r.push(`${belly}`);
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`pregnant`);
					}
				}
				r.push(`belly`);
				if (eventSlave.belly < 10000) {
					r.push(`and chest`);
				}
			} else if (eventSlave.balls > 0) {
				r.push(`将精液吹到 ${his} 自己身上`);
				if (eventSlave.belly >= 1500) {
					r.push(`${belly}`);
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`pregnant`);
					}
				}
				r.push(`belly`);
			} else if (eventSlave.vagina === -1) {
				r.push(`把 ${his} 的小小前洞向一侧拉扯`);
			} else {
				r.push(`抽动 ${his} 湿润的阴道向上`);
			}
			r.push(`以免不得不换床单。${He}小心地起身，去快速冲个澡。当${he}回来时，看到的是`);
			if (canSee(eventSlave)) {
				r.push(`a sight`);
			} else {
				r.push(`a sound`);
			}
			r.push(`这让${him}震惊地僵在原地：你正躺在${his}床上，睡得正熟。你度过了漫长的一天，那张被${his}美丽身体捂暖的柔软床铺感觉非常舒服。经过一番思量，${he}爬到你身旁，依偎过来，想直接给你更多${his}体温。${He}几乎感动得落泪，因为你在${him}面前展现出了<span class="trust inc">信任</span>；而当你在无意识中仍以主导者的姿态环住${his}时，${He}彻底放松了下来`);
			if (eventSlave.preg > 20) {
				r.push(`pregnant belly`);
			} else if (eventSlave.belly >= 100000) {
				r.push(`${belly} middle`);
			} else if (eventSlave.boobs > 2000) {
				r.push(`massive mammaries`);
			} else {
				r.push(`shoulders`);
			}
			r.push(`用双臂，把${him}拉近`);
			eventSlave.trust += 5;
			return r;
		}

		/** @returns {string[]} */
		function exhaust() {
			const prick = V.PC.dick !== 0 ? "prick" : "strap-on";
			r = [];
			r.push(`当${he}感觉到你的手放在${his}上时，${He}惊得一跳`);
			if (eventSlave.weight > 160) {
				r.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				r.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`soft`);
			}
			r.push(`回来了，但已经习惯了你的触碰，也知道你是谁。${He}没有停下${his}自慰，知道如果你想让${him}停下，你会告诉${him}。你花了一点时间享受这个正在干活的奴隶身体的温暖，然后轻轻握住${he}正用来做那件事的手`);
			if (canDoVaginal(eventSlave) || eventSlave.anus === 0) {
				r.push(`pleasure ${himself},`);
				if (eventSlave.vagina > 0 || !canDoAnal(eventSlave) || eventSlave.anus === 0) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
			} else {
				r.push(`buttfuck ${himself},`);
				didAnal = true;
			}
			if (didAnal) {
				if (eventSlave.anus > 2) {
					r.push(`将玩偶从${his}松弛的屁股里抽出来，换成你的${prick}，在它闭合之前。`);
				} else if (eventSlave.anus > 1) {
					r.push(`将 dildo 从 ${his} 松弛的肛门中拉出，并在它闭合之前用你的 ${prick} 取代它。`);
				} else if (eventSlave.anus > 0) {
					r.push(`把 ${his} 的手指从 ${his} 紧致的小屁股里抽出来，趁它仍然松弛时用你的 ${prick} 替换。`);
				} else {
					r.push(`把它从 ${his} 未被触碰的后穴中取出，趁那里仍然接纳时换成你的 ${prick}。`);
				}
				r.push(VCheck.Anal(eventSlave, 5));
			} else {
				if (eventSlave.vagina > 2) {
					r.push(`将 dildo 从 ${his} 成熟的阴道中拉出，并在它闭合之前用你的 ${prick} 取代它。`);
				} else if (eventSlave.vagina > 0) {
					r.push(`从 ${his} 紧紧的阴道中抽出假阴茎，换成你的 ${prick}，此时它仍处于接受状态。`);
				} else {
					r.push(`将${his}的手指从${his}纯真的阴道中抽出，并用你的${prick}替换它们，而${he}仍然处于温暖状态。`);
				}
				r.push(VCheck.Vaginal(eventSlave, 5));
			}
			r.push(`${He}对着枕头呻吟，用${his}被松开的手盲目地摸索，直到找到你的大腿并亲昵地摩擦。${He}加快${his}的挺动，很快就颤抖起来，`);
			if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
				r.push(`可怜地射出一股，落在`);
			} else if (eventSlave.balls > 3) {
				r.push(`射出一大股精液，洒满${his}自己`);
				if (eventSlave.belly >= 1500) {
					r.push(`${belly}`);
					if (eventSlave.bellyPreg >= 1500) {
						r.push(`pregnant`);
					}
					r.push(`stomach`);
				} else {
					r.push(`chest`);
				}
				r.push(`and`);
			} else if (eventSlave.balls !== 0) {
				r.push(`orgasming messily onto`);
			} else {
				r.push(`变得软绵绵，瘫倒在`);
			}
			r.push(`在 ${him} 身下的是床单。当你不久后达到高潮时，${he} 期望你离开 ${him}，这样 ${he} 才能清理，但相反，`);
			if (didAnal) {
				if (V.PC.dick !== 0) {
					r.push(`抬起${his}的臀部，阴茎恢复坚硬状态。`);
					if (V.PC.vagina !== -1) {
						r.push(`当你用手指刺激自己的阴蒂，让自己再次变得坚硬`);
					}
					r.push(`and`);
				} else {
					r.push(`假阳具插入${his}后庭`);
				}
			} else {
				if (V.PC.dick !== 0) {
					r.push(`阴茎插入${him}后恢复坚硬状态。`);
					if (V.PC.vagina !== -1) {
						r.push(`当你用手指刺激自己的阴蒂，让自己再次变得坚硬`);
					}
					r.push(`and`);
				} else {
					r.push(`穿戴式假阳具埋在${him}中`);
				}
			}
			r.push(`重新开始在${him}体内抽插。${He}把手伸到${himself}下面`);
			if (eventSlave.vagina === -1) {
				r.push(`jerk off`);
			} else {
				r.push(`rub ${himself}`);
			}
			r.push(`这一次。当你终于在很久之后结束时，精疲力竭的奴隶躺在被润滑液浸湿的床上，`);
			if (V.PC.dick !== 0 || eventSlave.dick > 0) {
				r.push(`ejaculate,`);
			}
			if (V.PC.dick === 0 || eventSlave.vagina > -1) {
				r.push(`girlcum,`);
			}
			r.push(`口水与汗水。${He}并不在意，你让${him}蜷缩在${his}浸透情欲的窝里。你离开时，以为${he}已经睡着了，但`);
			if (!canSee(eventSlave)) {
				r.push(`as you go`);
			} else {
				r.push(`${his} ${App.Desc.eyesColor(eventSlave)} 一边进行一边张开一道缝隙，并且`);
			}
			if (canTalk(eventSlave)) {
				const Thanks = Spoken(eventSlave, "Thanks");
				r.push(`${he} murmurs, <span class="devotion inc">"${Thanks},</span> ${Master}."`);
			} else {
				r.push(`${he} 在昏过去之前挣扎着用手语比出 <span class="devotion inc">"谢谢"</span>。`);
			}
			eventSlave.devotion += 5;
			return r;
		}

		/** @returns {string[]} */
		function bedtime() {
			const {himU, hisU, girlU} = getNonlocalPronouns(0).appendSuffix('U');
			r = [];
			r.push(`当 ${he} 感觉到你的手抓住 ${him} 的 ${his} 时，${He} 惊讶地颤了一下`);
			if (eventSlave.weight > 160) {
				r.push(`fat`);
			} else if (eventSlave.weight > 130) {
				r.push(`chubby`);
			} else if (eventSlave.weight > 95) {
				r.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				r.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				r.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				r.push(`toned`);
			} else {
				r.push(`soft`);
			}
			r.push(`shoulders,`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				r.push(`但当你把它们往上拉到${his}的后颈时，${he}放松下来，顺从地配合，把${his}的脸更深地压进枕头里。${He}发出闷闷的欢愉呜咽，在你给${him}几下轻拍之前`);
				if (canDoVaginal(eventSlave) && (eventSlave.vagina > 0 || !canDoAnal(eventSlave) || eventSlave.anus === 0)) {
					r.push(`整根没入${him}`);
					didVaginal = true;
				} else {
					r.push(`using ${his} butt`);
					didAnal = true;
				}
				r.push(`不顾 ${his} 的愉悦。${He} 没有高潮，但当你将 ${his} 不抵抗的身体翻转过来给予 ${his}`);
				if (eventSlave.belly >= 1500) {
					r.push(`嘴，肿胀的腹部和乳房`);
				} else {
					r.push(`mouth and breasts`);
				}
				r.push(`得到些关注，${he}显然很享受${himself}。`);

				seX(eventSlave, "oral", V.PC, "penetrative");
				seX(eventSlave, "mammary", V.PC, "penetrative");
			} else if (eventSlave.fetish === "cumslut") {
				r.push(`但${he}已经满怀期待地舔着${his}的嘴唇，当你把${him}翻过身并跨坐在${his}的胸口上，好让${he}能`);
				if (V.PC.dick !== 0) {
					r.push(`suck you off`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`eat you out`);
				}
				r.push(r.pop() + ".");
				r.push(`这个对口腔极度迷恋的荡妇过于专注于口腔，因此你抓住${his}的手臂，跨坐在她身上，让${he}能够触及${himself}，重新开始自慰。${He}愉快地哼着歌，感觉非常好`);
				if (V.PC.dick !== 0) {
					r.push(`shaft`);
					if (V.PC.vagina !== -1) {
						r.push(`and`);
					}
				}
				if (V.PC.vagina !== -1) {
					r.push(`pussylips`);
				}
				r.push(r.pop() + ".");
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else if (eventSlave.fetish === "humiliation") {
				r.push(`但${he}顺从了，当你把${him}拉起来跪好并`);
				if (canDoVaginal(eventSlave) && (eventSlave.vagina > 0 || !canDoAnal(eventSlave) || eventSlave.anus === 0)) {
					r.push(`把你自己滑入${him}里面。`);
					didVaginal = true;
				} else {
					r.push(`take an assfuck.`);
					didAnal = true;
				}
				r.push(`你让${him}慢慢适应，然后一言不发地转过${his}的头，好让${he}能`);
				if (canSee(eventSlave)) {
					r.push(`看到房间里的屏幕：它现在开着，正在播放你的公开直播画面`);
					if (V.PC.dick !== 0) {
						r.push(`cock`);
					} else {
						r.push(`strap-on`);
					}
					r.push(`penetrating ${didVaginal ? `${him}` : `${his} anus`}. ${He} recognizes ${himself} immediately,`);
				} else {
					r.push(`听听房间里的屏幕：它现在开着，正在播放你的公开实时直播画面`);
					if (V.PC.dick !== 0) {
						r.push(`cock`);
					} else {
						r.push(`strap-on`);
					}
					r.push(`penetrating ${didVaginal ? `${him}` : `${his} anus`}。${He} 意识到你操 ${his} 的声音与之同步，`);
				}
				r.push(`被迫……的极度羞辱 ${didVaginal ? `${himself}` : `${his} rectum`} 在镜头前被贯穿，使 ${him} 迅速达到失态的高潮。`);
			} else if (eventSlave.fetish === "buttslut") {
				r.push(`但当你把${him}拉起来跪好并接受肛交时，${he}急切地顺从了。你把${his}的双臂推到${his}头顶上方，阻止${his}自慰，确信这个肛门婊子光靠你的就能高潮`);
				if (V.PC.dick !== 0) {
					r.push(`cock`);
				} else {
					r.push(`strap-on`);
				}
				r.push(`抽插着进出${his}的屁股。你没错，甚至比你预期的还要更快地和${his}${canDoAnal(eventSlave) ? "sphincter tightens" : "buttocks clench"}一起达到高潮。你翻身${him}，再次开始`);
				if (eventSlave.chastityVagina || eventSlave.chastityPenis === 1) {
					r.push(`${his}第一次高潮的证据从${his}的贞洁带后面渗出。`);
				} else if (eventSlave.dick > 0 && !canAchieveErection(eventSlave)) {
					r.push(`${his} 柔软的阴茎仍在不断喷出少量精液到 ${his} 上。`);
					if (eventSlave.belly >= 1500) {
						r.push(`${belly}`);
						if (eventSlave.bellyPreg >= 1500) {
							r.push(`pregnant`);
						}
					}
					r.push(`腹部。`);
				} else if (eventSlave.dick > 0) {
					r.push(`${his} 的坚硬阴茎在臀部性交中来回摆动，将 ${his} 的高潮证据四处散落。`);
				} else if (eventSlave.vagina === -1) {
					r.push(`${his}狭小的前穴正往下滴落少许液体，顺着${his}的腿流下。`);
				} else {
					r.push(`${his} 的阴道因兴奋而湿透了。`);
				}
				if (canDoAnal) {
					didAnal = true;
				}
				seX(eventSlave, "anal", V.PC, "penetrative");
			} else if (eventSlave.fetish === "boobs") {
				r.push(`但${he}在你翻转${him}时咯咯地笑，期待着。当${His}可爱的笑声变成因兴奋而发出的喘息声时，你`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`用力抓住${his}的两只`);
				} else {
					r.push(`把手指伸进${his}`);
				}
				r.push(`乳头并向上拉扯以牵引 ${him} into a half-sitting position. You hold ${his} boobs for ${him} 来完成一场凌乱的口交乳交，并让 ${him} masturbate at the same time. With ${his} 乳头提供第二和第三个快感点, ${he} climaxes quickly; you flip ${him} over and do ${him} doggy style, holding ${his} 肩膀向下，让粗暴的抽插拖过 ${his} sensitive nipples`);
				if (eventSlave.belly >= 100000) {
					r.push(`and ${belly} belly`);
				}
				r.push(`每一次抽送都掠过床单。`);
				if (canDoVaginal(eventSlave) && (eventSlave.vagina > 0 || !canDoAnal(eventSlave) || eventSlave.anus === 0)) {
					didVaginal = true;
				} else {
					didAnal = true;
				}
				seX(eventSlave, "mammary", V.PC, "penetrative");
			} else if (eventSlave.fetish === "pregnancy") {
				r.push(`但当你把${him}拉起时，${he}还是顺从了`);
				if (eventSlave.belly >= 300000) {
					r.push(`到 ${his} ${belly} 的中间隆起处，并让 ${him} 覆在上面。`);
				} else {
					r.push(`跪下以狗爬式承受它。`);
				}
				r.push(`开始之后，你用一只手开始抚摸${his}`);
				if (eventSlave.bellyPreg >= 1500) {
					r.push(`pregnant`);
				} else if (eventSlave.belly >= 1500) {
					r.push(`${belly}`);
				}
				r.push(`腹部。你俯身凑到${his}耳边低语，开始描述如何`);
				if (eventSlave.belly >= 750000) {
					r.push(`${he} 不过是一枚巨蛋，只等着 ${his} 的孩子们孵化出来；${he} 已经胀得快要被生命撑破，再多几个婴儿应该就够了。`);
				} else if (eventSlave.belly >= 600000) {
					r.push(`如果${he}怀孕后肚子再大一些，${he}几乎就只剩一个过度膨胀的子宫了。`);
				} else if (eventSlave.belly >= 450000) {
					r.push(`怀着如此夸张的身孕，以至于任何人都能看到那生命正撑胀着${his}挣扎的身体，这种感觉一定很……`);
				} else if (eventSlave.belly >= 300000) {
					r.push(`如果${he}再怀孕下去，${he}的身体会感到多么吃力，以及完成哪怕是最简单的任务会有多么困难。`);
				} else if (eventSlave.belly >= 150000) {
					r.push(`如果${him}里再多几个婴儿，${his}淫秽的子宫就会垂到地面。`);
				} else if (eventSlave.belly >= 100000) {
					r.push(`要是${he}怀着十几个孩子胀起来，那该多淫秽。`);
				} else if (eventSlave.belly >= 15000) {
					r.push(`饱满而沉重，${he}肚子里会挤着八个胎儿，撑满${his}的子宫。`);
				} else if (eventSlave.pregKnown === 1) {
					r.push(`${he} 看上去和感觉上都会因怀了多个孩子而肿胀。`);
				} else {
					r.push(`如果${his}的肚子因怀孕而变得沉重，那会是什么感觉。`);
				}
				r.push(`${He}因突然的震惊和兴奋而喘息，随着你描述你炽热的精液喷射进${him}，奔向${his}的核心，将${his}的身体变成一个纯粹的繁殖机器。`);
				if (canDoVaginal(eventSlave) && (eventSlave.vagina > 0 || !canDoAnal(eventSlave) || eventSlave.anus === 0)) {
					didVaginal = true;
				} else {
					r.push(`你正在fuck的是 ${his} 的屁股，但 ${he} 并不在意。`);
					didAnal = true;
				}
			} else if (eventSlave.fetish === "dom") {
				r.push(`但即使你把${him}翻过来，${he}仍继续自慰。你让${him}继续，并把${him}留在那里一会儿。${He}照做了，看起来困惑不解，但很乐意`);
				if (canSee(eventSlave)) {
					r.push(`看到你带着另一个奴隶回来。`);
				} else {
					r.push(`听到你的脚步声返回，还伴随着另一组脚步声。`);
				}
				r.push(`你毫不客气地把另一个${girlU}按到${eventSlave.slaveName}身上，让${himU}为${eventSlave.slaveName}口交，同时你粗暴地操${hisU}的屁股。${eventSlave.slaveName}非常享受${himself}，每次你猛烈撞击可怜的${girlU}、让${himU}对着${eventSlave.slaveName}呻吟时，${eventSlave.slaveName}都会因快感而抽动。`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else if (eventSlave.fetish === "sadist") {
				r.push(`但即使你把${him}翻过来，${he}仍继续自慰。你让${him}继续，并把${him}留在那里一会儿。${He}照做了，看起来困惑不解，但很乐意`);
				if (canSee(eventSlave)) {
					r.push(`看到你带着另一个奴隶回来。`);
				} else {
					r.push(`听到你的脚步声返回，还伴随着另一组脚步声。`);
				}
				r.push(`你毫不客气地把另一个${girlU}按到${eventSlave.slaveName}身上，让${himU}为${eventSlave.slaveName}口交，同时你拍打${himU}，然后粗暴地操${hisU}的屁股。${eventSlave.slaveName}非常享受${himself}，每次你击打或鸡奸可怜的${girlU}、猛烈到让${himU}对着${eventSlave.slaveName}尖叫时，${eventSlave.slaveName}都会因快感而抽动。`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			} else if (eventSlave.fetish === "masochist") {
				r.push(`但当你把${he}向上滑到${his}的后颈时，${he}放松下来，顺从地配合，把${his}的脸更用力地按进枕头里。${He}发出混合着痛苦与快感的闷哼，在你狠拍${him}几下之前`);
				if (canDoVaginal(eventSlave) && (eventSlave.vagina > 0 || !canDoAnal(eventSlave) || eventSlave.anus === 0)) {
					r.push(`猛烈地插入，几乎刺穿了${his}的子宫颈，然后开始无情地猛击。${He}因疼痛而多次达到高潮，无助地尖叫着，而${his}的高潮迫使${him}不由自主地抵住入侵的阴茎。`);
					didVaginal = true;
				} else {
					r.push(`对${him}进行肛交，一直进行到${his}可怜的肛门所能承受而不受损伤的极限。${He}因疼痛而反复高潮，当${his}的高潮迫使${his}被蹂躏的括约肌痉挛性地收紧、夹住侵入其中的阴茎时，${He}无助地尖叫。`);
					didAnal = true;
				}
			}
			if (didAnal) {
				if (eventSlave.anus === 0) {
					eventSlave.anus++;
				}
				r.push(VCheck.Anal(eventSlave, 1));
			} else if (didVaginal) {
				if (eventSlave.vagina === 0) {
					eventSlave.vagina++;
				}
				r.push(VCheck.Vaginal(eventSlave, 1));
			}
			r.push(`${He}感到惊讶但并不反感，第二天晚上在同一时间发现你站在${him}的床边。到第三天晚上，${he}已经在期待你访问${his}的床了。`);
			if (eventSlave.fetishStrength > 95) {
				r.push(`${he}完全确定什么能让${him}兴奋，而你同样知道这一点，这种持续不断的证明让${him} <span class="trust inc">信任你。</span>`);
				eventSlave.trust += 5;
			} else {
				r.push(`由于${he}正在形成${his}的性癖，这种持续的强化<span class="fetish inc">推进了${his}的恋物癖。</span>`);
				eventSlave.fetishStrength += 4;
			}
			return r;
		}

		/** @returns {string|undefined} */
		function virginityWarning() {
			if (eventSlave.vagina === 0 && canDoVaginal(eventSlave) && (!canDoAnal(eventSlave) || eventSlave.anus === 0)) {
				return `此选项将夺走${his}的童贞`;
			} else if (!canDoVaginal(eventSlave) && eventSlave.anus === 0) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}
	}
};

