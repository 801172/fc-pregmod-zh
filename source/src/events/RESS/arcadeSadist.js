App.Events.RESSArcadeSadist = class RESSArcadeSadist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Entity.facilities.arcade.established,
			() => App.Entity.facilities.arcade.hasEmployees,
		]; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish === "sadist",
				s => s.fetishStrength > 20,
				s => s.fetishKnown === 1,
				hasAnyArms,
				canMove,
				canTalk,
				canHear,
				s => s.devotion > 50,
				s => s.trust >= -20,
				s => s.belly < 300000,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master, say} = getEnunciation(eventSlave);
		const hasSight = canSee(eventSlave);

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave);
		node.appendChild(artDiv);

		let r = [];
		r.push(`你偶然遇到`);
		r.push(contextualIntro(V.PC, eventSlave, true));
		r.push(`在${his}的一次休息期间。${He}正躺在奴隶区的一张沙发上，`);
		if (canSee(eventSlave)) {
			r.push(`盯着${him}上方的天花板`);
		} else {
			r.push(`靠在后面`);
		}
		r.push(`${his}脸上带着梦幻般的表情。${He}的`);
		if (eventSlave.rules.release.masturbation === 1) {
			r.push(`闲散地触碰${himself}。`);
		} else {
			r.push(`不允许触碰${himself}，但${he}极度兴奋。`);
		}
		r.push(`不管${his}心里在想什么，都专注得让${he}直到你站到${him}面前才发觉你的存在。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(Spoken(eventSlave, `"Sorry, ${Master},"`), `${say}抱歉地${say}s，`);
		if (eventSlave.belly >= 10000 || eventSlave.weight > 160) {
			r.push(`struggling`);
		} else {
			r.push(`scrambling`);
		}
		r.push(`to ${his} 脚。`);
		r.push(Spoken(eventSlave, `“我没注意到你在那儿。”`));
		if (canSee(eventSlave)) {
			r.push(`看到你疑惑的神情，`);
		} else {
			r.push(`听到你毫无回应，`);
		}
		r.push(`${he} 进一步解释了 ${himself}。`);
		r.push(Spoken(eventSlave, `“我只是在想，嗯，我最喜欢的地方。我光想着它就几乎能高潮了。”`));
		r.push(`有一种狂野、变态的光芒`);
		if (canSee(eventSlave)) {
			r.push(`在${his} ${App.Desc.eyesColor(eventSlave)}中。`);
		} else {
			r.push(`on ${his} 脸上。`);
		}
		r.push(`${He} 是个确认的施虐狂，所以无论 ${his} 喜欢的任何心理自慰方式可能都很强烈。`);

		App.Events.addParagraph(node, r);
		App.Events.addResponses(node, [
			new App.Events.Result(`向 ${him} 询问 ${his} 的幻想`, fantasy),
			new App.Events.Result(`直接操 ${him}`, fuck),
		]);

		function fantasy() {
			const frag = document.createDocumentFragment();
			r = [];

			const {hisU, heU} = getNonlocalPronouns(V.seeDicks).appendSuffix("U");

			r.push(`你命令${him}进一步解释。`);
			r.push(Spoken(eventSlave, `"${Master},"`), `${he}小心地${say}，`, Spoken(eventSlave, `“是${V.arcadeName}。那里有个特定的地方，而且，嗯，我说不清。它在${V.arcadeName}下面的服务区。我能带你看看我是什么意思吗？”`));
			r.push(`你来了兴趣，命令${him}带你去看${he}所说的那个地方，并领着${him}穿过通道走廊前往${V.arcadeName}。${He}指向其中一排囚犯下方的维修隧道，那里可供受信任的奴隶进行清理和维护。`);
			if (eventSlave.belly >= 100000 || eventSlave.weight > 160) {
				r.push(`一旦你成功地将这个巨大的妓女推进去`);
			} else if (eventSlave.belly >= 5000) {
				r.push(`一旦你帮助了`);
				if (eventSlave.bellyPreg >= 3000) {
					r.push(`gravid`);
				} else {
					r.push(`bloated`);
				}
				r.push(`${girl} fit`);
			} else {
				r.push(`一旦你带领了 ${him}`);
			}
			r.push(`在里面，${he} 停下并 ${hasSight ? 'watches' : 'listens'}`);
			if (V.PC.belly >= 100000 || V.PC.weight > 130) {
				r.push(r.pop() + `当你努力在越来越狭小的空间里与${him}会合。`);
			} else if (V.PC.belly >= 5000) {
				r.push(r.pop() + `当你轻柔地跟在${him}后面，把你母性的身体滑入时。`);
			} else {
				r.push(r.pop() + ".");
			}
			r.push(`在工业通道内，你们两人上方是一排身体。奴隶们的脸和臀部紧贴着那些向顾客展示孔洞的开口，但他们的其余部分从这里看得见。`);
			App.Events.addParagraph(frag, r);
			r = [];

			r.push(`这里几乎没有什么声音；奴隶们被紧紧地束缚着，几乎动弹不得。事实上，你必须非常仔细地观察，才能发现他们是否正在被强行fuck。不过，偶尔还是有一些迹象。当有人将阴茎狠狠地插入奴隶的脸部时，${hisU}的喉咙剧烈鼓动，喉管被粗暴地撑开，而${heU}则在紧锁的束缚中拼命挣扎，口中不断涌出混杂着唾液和秽物的液体，伴随着剧烈的干呕和痛苦的呻吟，身体被狠狠地抽打和折磨，每一次插入都伴随着撕裂般的痛楚和羞辱。当他们的`);
			if (App.Entity.facilities.arcade.employees().some(s => s.vagina > 0)) {
				r.push(`pussies`);
			} else {
				r.push(`assholes`);
			}
			r.push(`被强奸时，也会有一些不由自主的挣扎，如果插入她们的阴茎特别大，还能看到她们腹部有节奏地鼓动。`);
			if (V.arcadeUpgradeInjectors === 1) {
				r.push(`施加电刺激迫使她们夹紧孔洞时，身体会频频抽搐。`);
			} else if (V.arcadeUpgradeInjectors === 2) {
				r.push(`药物注射器轻柔的嘶嘶声增添了一丝威胁的意味，当施加电刺激迫使她们收紧孔洞时，身体频频抽搐。`);
			}
			if (V.arcadeUpgradeCollectors === 1) {
				r.push(`连接在奴隶乳房上的抽吸收集器`);
				if (App.Entity.facilities.arcade.employees().some(s => s.dick > 0)) {
					r.push(`以及阴茎`);
				}
				r.push(`将白色液体运往别处加工。`);
			}
			r.push(`整体效果微妙却极具冲击力。一种彻底的奴役感笼罩着全身，仿佛空气中弥漫着某种令人窒息的绝望气息，甚至能闻到那腐败而潮湿的苦涩味道。难怪${eventSlave.slaveName}如此痴迷；这里充斥着取之不尽、用之不竭的纯粹人类痛苦，每一寸肌肤都在哀鸣，每一滴汗水都浸透着无助与屈辱。`);

			App.Events.addParagraph(frag, r);
			App.Events.addResponses(frag, [ // TODO: Why the fuck are you crawling around random access shafts?
				(V.PC.belly < 5000 && eventSlave.belly < 5000)
					? new App.Events.Result(`在这里操 ${him}`, here)
					: new App.Events.Result(null, null, `在这里和${him}发生关系会很有趣；不幸的是，这里空间太小，无法容纳两个准妈妈。`),
				new App.Events.Result(`教${him}真正的施虐`, truShit),
			]);
			return frag;

			function here() {
				r = [];

				r.push(`你伸手去够${eventSlave.slaveName}，眼睛一刻也没有离开上方那令人着迷的景象。${He}也在享受这场表演，兴奋得让你粗暴地对待${his}的乳房几乎立刻让${him}达到高潮。`);
				if (eventSlave.nipples !== "fuckable") {
					r.push(`Pinching`);
				} else {
					r.push(`Hooking`);
				}
				r.push(`${his} ${eventSlave.nipples} 胯部以阻止 ${him} 太快射精，你`);
				if (V.PC.dick === 0) {
					r.push(`把${him}拥入怀中，开始玩弄${his}`);
					if (canDoVaginal(eventSlave)) {
						r.push(`pussy,`);
						seX(eventSlave, "vaginal", V.PC, "penetrative");
					} else if (eventSlave.dick > 0 && eventSlave.chastityPenis === 0) {
						r.push(`dick,`);
					} else {
						r.push(`body,`);
					}
					r.push(`命令${him}伸手绕过来，也为你做同样的事。`);
					seX(V.PC, "vaginal", eventSlave, "penetrative");
				} else if (canDoVaginal(eventSlave) && eventSlave.vagina > 0) {
					r.push(`把${him}拉到合适的高度，将你的阴茎滑入${him}体内，让你们两人都保持站立，好让你站着干${him}。`);
					r.push(VCheck.Vaginal(eventSlave, 1));
				} else if (canDoAnal(eventSlave) && eventSlave.anus > 0) {
					r.push(`把你的阴茎粗暴地插入 ${his} 的肛门，让 ${him} 稍微挣扎一下，直到 ${he} 找到合适的角度进行站立式肛交。`);
					r.push(VCheck.Anal(eventSlave, 1));
				} else {
					r.push(`把你硬挺的鸡巴滑入处女的大腿之间，来一场腿交。`);
				}
				if (eventSlave.belly >= 5000 || V.PC.belly >= 5000 || V.PC.weight > 160 || V.PC.boobs > 40000 || V.PC.butt > 10 || eventSlave.weight > 160 || eventSlave.boobs > 40000 || eventSlave.butt > 10) {
					r.push(`当你在狭窄的走廊里进行性交时，${his}`);
				} else {
					r.push(`当你 fucking 的时候，${his}`);
				}
				if (canSee(eventSlave)) {
					r.push(`目光沿着这一排上下扫视`);
				} else {
					r.push(`耳朵因细微的声音而竖起`);
				}
				r.push(`受难的身体。${He}一次又一次达到高潮，每当出现新的细微迹象，表明这里的另一个奴隶正被又一根插入${hisU}又一个毫无防备的洞的鸡巴羞辱时，便颤抖不已。等你满足时，${he}已筋疲力尽，${his}的双腿不受控制地颤抖，${he}挣扎着要和你一起站稳。你放下${him}，让${him}自己找${his}离开这里的路。你从入口处回头望去，看到${he}的`);
				if (canWalk(eventSlave)) {
					r.push(`迈着发颤的腿跟在你身后，`);
				} else {
					r.push(`稳步地推着${himself}向前，`);
				}
				r.push(`${hasSight ? 'staring at' : 'facing'}用一种意味深长的目光看着你，其中混杂着<span class="trust inc">对你理解${his}可怖施虐行为的信任，</span>以及深深的不安——因为这才是真正让${him}兴奋的东西。`);
				eventSlave.trust += 5;
				return r;
			}

			function truShit() {
				r = [];
				const randomArcadeSlave = App.Entity.facilities.arcade.employees().random();
				const {he2, His2, his2} = getPronouns(randomArcadeSlave).appendSuffix("2");
				// replace slave art
				$(artDiv).empty();
				App.Events.drawEventArt(artDiv, [eventSlave, randomArcadeSlave], [eventSlave.clothes, "no clothing"]);

				r.push(`${He}似乎只关注这里堕落行为的纯粹肉体层面。这个地方的真正意义远不止如此，你决定与${him}分享这一点。你叫出${his}的名字，把${his}的注意力从单纯的奇观中拉走。`);
				r.push(`${V.showInches === 2 ? 'inches' : 'centimeters'}举在你们头顶，并${hasSight ? '指' : `direct ${him}`}`);
				r.push(`某个特定的奴隶。你告诉${eventSlave.slaveName}，这个特定的拱廊囚犯名叫${SlaveFullName(randomArcadeSlave)}。`);
				if (randomArcadeSlave.career !== "a slave") {
					r.push(`你告诉${him}，${he2}今年${randomArcadeSlave.actualAge}岁，${he2}是${randomArcadeSlave.nationality}，而${he2}曾经是${convertCareer(randomArcadeSlave)}。`);
				} else {
					r.push(`你告诉 ${him}，${he2} 今年 ${randomArcadeSlave.actualAge} 岁，并且 ${randomArcadeSlave.nationality}。`);
				}
				r.push(`你列举了更多关于 ${his2} 在 ${he2} 被放在这里被无休止地强奸之前的生活。${eventSlave.slaveName} 的眼睛睁大了，当你列举出这个人类性工具之前生活的细节时，纯粹的智力虐待的重量砸在了 ${him} 身上。然后，你上面的奴隶轻轻颤抖了一下。`);
				if (eventSlave.dick === 0) {
					r.push(`没有明显的迹象显示${his2}的阴道正在被操，所以一定`);
				} else {
					r.push(`${His2} 的阴茎不由自主地变硬，表明它`);
				}
				r.push(`进入 ${his2} 的肛门。你继续，提到 ${he2} 已经被肛交了 ${randomArcadeSlave.counter.anal} 次。`);
				r.push(`${eventSlave.slaveName}突然抽搐了一下，`);
				if (canAchieveErection(eventSlave)) {
					r.push(`射出${his}的精液到地板上。`);
				} else if (eventSlave.dick > 0) {
					r.push(`流了一点点。`);
				} else if (eventSlave.vaginaLube > 0 || eventSlave.balls > 0) {
					r.push(`喷溅到地板上。`);
				} else {
					r.push(`orgasming.`);
				}
				r.push(`${He} 没被触碰就高潮了。${He} ${hasSight ? 'stares at' : 'faces'}`);
				r.push(`the mess ${he} 仅仅因为身处这座巨型建筑……就产生的 <span class="devotion inc">undisputed preeminent sadist;</span> ${he} 为那纯粹的哥特式辉煌而战栗。 ${He} 有了新的时刻可供回想，当 ${he} feels like <span class="fetish inc">indulging ${his} own sadism.</span>`);
				eventSlave.devotion += 5;
				eventSlave.fetishStrength = Math.clamp(eventSlave.fetishStrength + 10, 0, 100);
				return r;
			}
		}

		function fuck() {
			r = [];

			r.push(`你对${he}在${he}有机会时会梦见什么并不特别感兴趣，你告诉${him}这一点。无论${he}在${he}有空满足${his}的变态欲望时，锁在心底的那些残忍的小幻想有多么令人着迷，都不如你眼前这个前景来得有趣。`);
			if (V.PC.dick === 0) {
				r.push(`${his}的嘴贴在你的屄上。于是，你把${him}按倒在沙发上坐下，跨坐在${his}脸上，把湿透的阴户压上${his}的嘴唇，堵住任何进一步的胡思乱想。${He}顺从地舔着你，接受着`);
				seX(eventSlave, "oral", V.PC, "vaginal");
			} else if (canDoVaginal(eventSlave) && (eventSlave.vagina > 0)) {
				r.push(`把它给${him}。于是，你把${him}按倒在沙发上坐下，分开${his}的双腿，跪在中间，狠狠地操${his}的屄。你操${him}操得那么用力，以至于${he}没有精力再胡思乱想，而${he}接受着`);
				r.push(VCheck.Vaginal(eventSlave, 1));
			} else if (canDoAnal(eventSlave) && (eventSlave.anus > 0)) {
				r.push(`正在与 ${his} 的屁股交配。所以，你把 ${him} 往下推到`);
				if (hasAnyLegs(eventSlave)) {
					r.push(`kneel`);
				} else {
					r.push(`get`);
				}
				r.push(`在沙发上背对着你，然后把你的阴茎顶进${his}的屁股里。你这个混蛋${him}，硬得让${he}无法继续关注其他胡思乱想，而${he}接受了`);
				r.push(VCheck.Anal(eventSlave, 1));
			} else {
				r.push(`${him}正在给你吸屌。于是你按着${him}坐下到沙发上，把${him}的鸡巴塞给${his}，让${his}的嘴被占住，杜绝任何进一步的胡思乱想。${He}顺从地为你口交，接受了`);
				seX(eventSlave, "oral", V.PC, "penetrative");
			}
			r.push(`隐含的意思是：在现实世界里，<span class="devotion inc">${he}是你的荡妇</span>，无论${he}在${his}自己内心的私密处觉得哪些念头有吸引力。`);
			eventSlave.devotion += 3;
			return r;
		}
	}
};
