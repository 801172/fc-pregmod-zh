// cSpell:ignore flix

App.Events.RESSLazyEvening = class RESSLazyEvening extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				canStand,
				hasAnyArms,
				s => (s.assignment === Job.FUCKTOY || s.assignment === Job.MASTERSUITE || s.assignment === Job.CONCUBINE),
				s => s.devotion > 20,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, hers, him, himself, girl, woman
		} = getPronouns(eventSlave);
		const {title} = getEnunciation(eventSlave);

		/** @param {FC.SlaveState} slave */
		function getSceneClothes(slave) {
			if (getLimbCount(slave, 102) > 2) {
				return "一件超大号T恤";
			} else if (slave.boobs > 4000) {
				return "一件超大号T恤"; /* loose pajama top */
			} else if (slave.intelligence+slave.intelligenceImplant > 50) {
				return "一件吊带裙";
			} else if (slave.muscles > 30) {
				if (isItemAccessible.entry("sport shorts", "clothes")) {
					if (slave.boobs >= 650) {
						return "穿着短裤和运动内衣";
					} else {
						return "运动短裤";
					}
				} else {
					return "腿套和背心";
				}
			} else if (slave.energy > 95) {
				return null; // no change of clothes
			} else {
				return "保守服装";
			}
		}

		App.Events.drawEventArt(node, eventSlave, getSceneClothes(eventSlave));

		let t = [];
		t.push(`尽管作为生态建筑的所有者，你的生活伴随着诸多特权，但长时间闲散地享受奢华并不常在其中。所幸，${V.assistant.name} 懂得不让你被繁多的责任压得筋疲力尽，并常常在忙碌日程的夜晚留出时间，让你单纯放松一下。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`当然，任何一个有自尊的生态建筑所有者都不可能独自享受一个慵懒闲适的夜晚。当你处理完今晚最后一项最紧迫的职责时，${V.assistant.name} 示意你的一名殷勤奴隶，用带着淫亵笑意的语气，将你从管理生态建筑的无穷重担中引开。那人倚在门框上，身着仿照旧世界 ${woman} 在随意夜晚居家时可能穿的衣服，布料柔软贴身，勾勒出他那丰满的胸膛与紧绷的腰腹，仿佛刻意想要挑逗你的目光。他的手指轻轻滑过你的手臂，带着一股暧昧的温度，将你一步步引向那扇门后，仿佛那里藏着某种令人无法抗拒的诱惑。`);
		t.push(contextualIntro(V.PC, eventSlave, true));
		if (!canTalk(eventSlave)) {
			t.push(`用一个恰如其分地混合了顺从与夸张随意的手势问道，你是否想“一起玩玩”。`);
		} else if (SlaveStatsChecker.checkForLisp(eventSlave)) {
			t.push(
				`以夸张的随意口吻口齿不清地说，`,
				Spoken(eventSlave, `"我们出去玩吧，${title}？"`)
			);
		} else {
			t.push(
				`故作随意地问道，`,
				Spoken(eventSlave, `"想一起出去玩吗，${title}？"`)
			);
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`${He} 悠闲地走过来并`);
		if (eventSlave.belly >= 100000) {
			t.push(`费力地将 ${his} ${bellyAdjective(eventSlave)} 的身躯压低成顺从的跪姿`);
		} else if (eventSlave.belly >= 10000) {
			t.push(`小心翼翼地将 ${his} 沉重的 ${eventSlave.bellyPreg > 3000 ? "gravid" : "swollen"} 身躯放低，使其顺从地跪下`);
		} else if (eventSlave.belly >= 5000) {
			t.push(`轻轻将${his}的${eventSlave.bellyPreg > 3000 ? "gravid" : "swollen"}身躯放低，使其顺从地跪下`);
		} else {
			t.push(`顺从地跪下`);
		}
		t.push(`在你面前，等待进一步指示。`);

		/* If you are updating below, please consider updating the vector art swaps at the top to match. */
		if (getLimbCount(eventSlave, 102) > 2) {
			t.push(`穿着印有某个已停运旧世界网站的老式T恤，${his}的P义肢形成鲜明对比——陀螺仪和伺服电机与简朴的线纱和布料格格不入。自由城市的技术实力以如此具象的例证充当${his}的肢体，${his}${eventSlave.belly >= 5000 ? "taut " : ""}的衬衫则是一份有趣的见证，说明旧世界相对于新世界落后了多远。`);
		} else if (eventSlave.boobs > 4000) {
			t.push(`${His} 的乳房如此巨大，以至于 ${his} 松垮的睡衣上衣必须解开纽扣。即使如此， ${his} 巨大的乳房仍然突出。`);
			if (eventSlave.belly >= 5000) {
				t.push(`以及${his}身体上${bellyAdjective(eventSlave)}圆鼓鼓的肚子`);
			} else {
				t.push(`从${his}的胸部`);
			}
			t.push(`把柔软的睡衣上衣绷到了极限。`);
		} else if (eventSlave.intelligence+eventSlave.intelligenceImplant > 50) {
			t.push(`作为一个聪明的 ${girl}，${his} 简单的${eventSlave.belly >= 5000 ? `, yet tight around the middle,` : ""} 夏日连衣裙唤起了对旧世界精英学院往昔温暖天气时光的回忆——以及对其年轻住户的性征服。`);
		} else if (eventSlave.muscles > 30) {
			t.push(`${His}的简单运动胸罩和紧身短裤套装几乎遮不住${his}惊人的肌肉，`);
			if (eventSlave.belly >= 1500) {
				t.push(`努力支撑着${his}不断膨胀的腰腹，并且`);
			}
			t.push(`因刚锻炼过而汗光闪闪。尽管${his}刚刚费力活动过，${he}仍能保持完全静止，摆出顺从奴隶的完美姿态。`);
		} else if (eventSlave.energy > 95) {
			t.push(`${He} 顾及你所说的放松时间，暂时压制着 ${his} 那荒唐的性欲，但 ${he} 显然不介意在今晚的安排里来点性爱。`);
			if (eventSlave.dick > 0) {
				if (canAchieveErection(eventSlave)) {
					t.push(`${His} 的鸡鸡痛苦地勃起`);
					if (eventSlave.belly >= 10000) {
						t.push(`并紧贴在${his}小腹的下方，`);
					}
				} else {
					t.push(`${His}柔软的阴茎正滴出前液，`);
				}
			} else {
				t.push(`${His} 裙子明显湿透了，`);
			}
			t.push(`毫不掩饰地展示出${he}多么迫切地需要释放。`);
		} else {
			t.push(`${He} keeps ${his}`);
			if (canSee(eventSlave)) {
				t.push(App.Desc.eyesColor(eventSlave));
			} else {
				t.push("face");
			}
			t.push(`略显低垂，${his} 的手轻轻抚平 ${his} 紧身裙的褶皱，而 ${his} 的乳房在 ${his} 更紧的衬衫下明显起伏。`);
			if (eventSlave.belly >= 5000) {
				t.push(`在这两者之间，${he}几乎无法遮掩${his}暴露的${eventSlave.bellyPreg >= 3000 ? "pregnancy" : "middle"}。`);
			}
			t.push(`${He}完全是一副专注的小个子旧世界${girl}朋友${eventSlave.height > 185 ? ` (though, of course, ${he}'s anything but physically small)` : ""}.`);
		}
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result("在夜晚一边看墙屏电视，一边享受口交", flixAndChill),
			new App.Events.Result("整夜悠闲地依偎", cuddle),
			new App.Events.Result(`通过折磨${him}来放松`, torture)
		]);

		function flixAndChill() {
			let t = [];
			t.push(`有些事永远不会改变，即便在登上弧光城所有者这一高位之后也是如此。生活中不变的事情之一，就是能享受一个轻松的夜晚，看墙屏电视，以及`);
			if (V.PC.dick !== 0) {
				t.push("a blowjob");
				if (V.PC.vagina !== -1) {
					t.push("and");
				}
			}
			if (V.PC.vagina !== -1) {
				t.push("一些舔阴");
			}
			t.push(t.pop() + ".");
			t.push(`随着 ${eventSlave.slaveName} 她蜷伏在你的双腿之间，你调到最喜欢的《自由城市》连续剧，稍稍张开双腿，向后靠进椅子里，满足地叹了口气。 ${He}`);
			if (eventSlave.belly >= 300000) {
				t.push(`轻轻靠在${his} ${bellyAdjective(eventSlave)}的腹部`);
				if (hasAnyArms(eventSlave)) {
					t.push(`由${his}手臂${hasBothArms(eventSlave) ? "s" : ""}稳住那团肉`);
				}
			} else if (eventSlave.belly >= 5000) {
				if (hasAnyLegs(eventSlave)) {
					t.push(`小心地跪下`);
				} else {
					t.push(`lowers ${himself}`);
				}
				if (hasAnyArms(eventSlave)) {
					t.push(`with ${hasBothArms(eventSlave) ? `an` : `${his}`} arm`);
					if (eventSlave.bellyPreg >= 3000) {
						t.push(`紧紧地包裹着${his}的隆起`);
					} else {
						t.push(`托着${his} ${bellyAdjective(eventSlave)}的腹部`);
					}
				}
			} else {
				t.push(`跪下`);
				if (hasAnyLegs(eventSlave)) {
					t.push(`${his}膝盖${hasBothLegs(eventSlave) ? "s" : ""}顺从地`);
					if (hasAnyArms(eventSlave)) {
						t.push(`${his}手${hasBothArms(eventSlave) ? "s" : ""}平静地放在${his}大腿${hasBothLegs(eventSlave) ? "s" : ""}上`);
					}
				} else {
					t.push("地面");
				}
			}
			t.push(`然后将${his}的嘴放上去,`);
			if (eventSlave.skill.oral >= 100) {
				t.push(`${his} 精湛的口交技巧带来了丰富的快感。`);
			} else if (eventSlave.skill.oral > 60) {
				t.push(`${his} 口交技巧带来了充足的快感。`);
			} else {
				t.push(`${his} 平庸的口交技巧带来些许缓解。`);
			}
			if (eventSlave.teeth === "pointy") {
				t.push(`尽管你的大部分注意力都集中在墙屏上正在上演的精彩剧集，你仍能感受到那份极致的细心 ${he}必须采取行动以保持 ${his} 鲨鱼般的牙齿避开了你的身体。`);
			} else if (eventSlave.teeth === "fangs") {
				t.push(`尽管你的大部分注意力都集中在墙屏上正在上演的精彩剧集，你仍能感觉到些许迟疑，当 ${he} 小心翼翼地不让其刮伤你 ${his}獠牙。`);
			} else if (eventSlave.lips > 40) {
				t.push(`${His} 巨大的嘴唇柔软如枕，贴着你。`);
			} else if (eventSlave.teeth === "fang") {
				t.push(`虽然你的大部分注意力都集中在墙屏上正在上演的引人入胜的剧情上，但你能感受到那份细致 ${he}正在采取措施以防止 ${his}的獠牙划伤你。`);
			} else if (eventSlave.teeth === "gapped") {
				t.push(`尽管你的大部分注意力都集中在墙屏上正在上演的精彩剧集，你仍能感觉到些许迟疑，当 ${he} 小心翼翼地不把你夹在 ${his}门牙。`);
			} else if ((eventSlave.teeth === "straightening braces") || (eventSlave.teeth === "cosmetic braces")) {
				t.push(`尽管你的大部分注意力都集中在墙屏上正在上演的精彩剧集，你仍能感觉到些许迟疑，当 ${he}小心避免 ${his}的矫正器碰到你。`);
			}
			t.push(`你目不转睛地盯着墙屏，度过了一个愉快的夜晚，其间不时被调皮的拨弄打断 ${eventSlave.hLength > 1 ? `of ${eventSlave.slaveName}'s ${eventSlave.hColor} hair` : `across ${eventSlave.slaveName}'s scalp`} and the occasional orgasm into ${his}等待着嘴巴。`);
			if (eventSlave.sexualFlaw !== "hates oral") {
				t.push(`尽管你的体验比 ${hers}, ${eventSlave.slaveName}<span class="devotion inc">在被人使用的同时，你也乐在其中。</span>`);
				eventSlave.devotion += 4;
			} else {
				t.push(`尽管你很享受${his}的侍奉，但${eventSlave.slaveName}过得并不好，因为${his}<span class="devotion dec">讨厌口交。</span>`);
				eventSlave.devotion -= 2;
			}
			seX(eventSlave, "oral", V.PC, "penetrative");
			return t;
		}

		function cuddle() {
			let t = [];
			t.push(`尽管你的夜晚算不上精彩，但有一个温暖的`);
			if (eventSlave.physicalAge > 30) {
				t.push(woman);
			} else if (eventSlave.physicalAge > 18) {
				t.push("年轻女士");
			} else if (eventSlave.physicalAge > 12) {
				t.push("teen");
			} else {
				t.push(`小的 ${girl}`);
			}
			t.push(`依偎在你身旁，慵懒地消磨时光，这本身就令人倍感慰藉`);
			if (eventSlave.bellyPreg >= 1500 && eventSlave.pregSource === SID.PC) {
				t.push(t.pop() + ",");
				t.push(`尤其是在 ${he} is ${eventSlave.belly >= 300000 ? `so massively swollen with your children` : `heavy with your child${eventSlave.pregType > 1 ? "ren" : ""}`}`);
			}
			t.push(t.pop() + ".");
			t.push(`${He}<span class="trust inc">更加信任你</span>，因为在这${his}性奴役生活中有了这几个亲密时刻。`);
			eventSlave.trust += 4;
			return t;
		}

		function torture() {
			let t = [];
			t.push(`虽然作为弧形建筑的主人，你日常生活中施加在他人身上的折磨从不匮乏，但用闲散的无聊感去折磨奴隶，而非出于矫正惩戒或性支配，这种做法却令人感到一丝清爽。你的夜晚充满了${eventSlave.voice === 0 ? "the horrible rasping that a mute throat substitutes for cries of agony" : "echoing shrieks of anguish"}，尽管每一次的喧哗都会被电击或鞭打轻易地惩罚。到了清晨，${eventSlave.slaveName}`);
			if (eventSlave.fetish === "masochist") {
				t.push(`对那晚${his}对高潮的强烈程度感到羞耻，<span class="devotion inc">并且比以往更加确信${he}是个受虐狂，</span>然而`);
				eventSlave.devotion += 4;
			}
			t.push(`<span class="trust dec">匆匆爬起来处理身上布满的淤伤与痕迹 ${his}身体.</span>`);
			eventSlave.trust -= 5;
			return t;
		}
	}
};
