App.Events.RECIUgly = class RECIUgly extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => this.validSlave(s),
				s => s.face >= -10,
				s => (s.assignment === Job.PUBLIC || s.assignment === Job.WHORE),
				s => s.devotion >= 10,
				s => (Beauty(s) >= 50),
				s => s.bodySwap === 0,
				s => s.porn.prestige === 0,
				canSee,
				canStand,
				canTalk,
				canHear,
				hasAnyArms,
			]
		];
	}

	validSlave(slave) {
		return V.RECheckInIDs.some((a) => (a.ID === slave.ID && a.type === "ugly"));
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, His, his, him, himself, girl} = getPronouns(eventSlave);
		const {title: Master, say: say} = getEnunciation(eventSlave);
		const freeMovement = (canWalk(eventSlave) || (canMove(eventSlave) && eventSlave.rules.mobility === "permissive"));

		V.RECheckInIDs.deleteWith((s) => s.ID === eventSlave.ID && s.type === "ugly");

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
		node.appendChild(artDiv);

		let t = [];
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		if (freeMovement) {
			t.push(`comes`);
		} else {
			t.push(`被牵着走`);
		}
		t.push(`进行一番检查。你今天的安排很轻松，所以你有时间做得格外彻底。一时兴起，你调出 ${his} 的完整档案，把虚拟页面摊开在桌上。入职时的照片格外引人注目。${He} 现在可不太像那样了，而这是件好事。你得到 ${him} 的时候，${He} 并不是个漂亮的 ${girl}，不过 ${he} 现在够漂亮了。你用桌面的控制手势，把 ${him} 在 ${his} 被奴役那天的正面全裸照调到了墙屏上。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`${His} ${App.Desc.eyesColor(eventSlave)} 当然会追踪你突然的动作，${he} 也跟着看向屏幕。突然间，${SlaveTitle(eventSlave)} 与一张真人大小的照片四目相对——那是 ${he} 不久之前的样子，就在短短`);
		if (V.showInches === 2) {
			t.push(`feet`);
		} else {
			t.push(`meters`);
		}
		t.push(`走开。${He}认出后倒吸一口气，随后${his}脸上浮现出难以捉摸的阴云。${He}`);
		if (freeMovement) {
			t.push(`犹犹豫豫地走了几步`);
		} else {
			t.push(`犹豫了片刻，然后挣扎着`);
		}
		t.push(`向前，然后伸手去触摸照片中${girl}的脸颊。`);
		if (hasBothArms(eventSlave)) {
			t.push(`当${his}的指尖拂过墙屏光滑的表面时，${his}的另一只手沿着${his}自己的脸庞轻轻滑过。`);
		} else {
			t.push(`${His} 的指尖拂过墙壁屏幕光滑的表面，随后沿着 ${his} 自己的脸庞虚掠而过。`);
		}
		t.push(`${His}的表情并不悲伤，所以当一滴泪顺着${his}的脸颊滑落时，令人惊讶。你命令${him}告诉你这幅画让${him}有什么感觉。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`${He}若有所思，两次欲言又止，随后${he}清了清${his}嗓子，把${his}的目光从${his}的照片上强行移开，并${say}s，语气若有所思，`);
		t.push(Spoken(eventSlave, `“${Master}，真奇怪。我们——在被奴役之前，我们连一张自己的照片都没有。我以前真的没意识到自己已经变得这么不一样了。有些日子当奴隶真的很难受，身体被鞭打、被虐待，连呼吸都是一种折磨。但看到那张照片，我突然觉得，也许这一切也没那么糟。你——你真的很 ${V.PC.title === 1 ? "handsome" : "pretty"}，${Master}。我敢打赌，你一直都是，从你第一次被绑上锁链的那一刻起，你就已经这样了。”`));
		t.push(`${He} 将 ${his} 的头倾向屏幕上那位相貌平平的 ${girl}。`);
		t.push(Spoken(eventSlave, `"长得丑很难，${Master}。真的很难。我为那个${girl}感到难过，也很高兴自己不再像${him}那样了。"`));
		t.push(`${He} 突然笑了，有点不自然。`);
		t.push(Spoken(eventSlave, `“荒唐的是，如果你跟那个${girl}说过`));
		if (eventSlave.assignment === Job.WHORE) {
			t.push(Spoken(eventSlave, `很多人会愿意付费与${him}发生关系`));
		} else {
			t.push(Spoken(eventSlave, `各种各样的人都会很乐意和 ${him} 乱搞`));
		}
		t.push(Spoken(eventSlave, `总有一天，${he}不会相信你的。其实这还挺让人安心的。这很奇怪吗？说出来有点怪。抱歉。”`));
		App.Events.addParagraph(node, t);


		App.Events.addResponses(node, [
			new App.Events.Result(`${He}漂亮得足以在夜晚外出时装点你的手臂`, nightOut),
			new App.Events.Result(`在网上展示 ${him}`, livestreaming)
		]);

		/** @returns {DocumentFragment} */
		function nightOut() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "一条迷你裙");

			let frag = document.createDocumentFragment();

			t = [];
			t.push(`你告诉${him}去衣柜那里，穿上为${him}准备好的那套衣服。${He}立刻照做了，但过了一段时间才回来，因为在途中${V.assistant.name}告诉${He}要特别注意${his}的打扮。当${he}终于回来时，效果令人印象深刻。`);
			if (eventSlave.face > 10) {
				t.push(`${He} 是一个美丽的 ${girl}，无论有没有化妆，穿得漂亮还是赤裸裸的，但 ${he} 今晚尤其诱人。`);
			} else {
				t.push(`${His}的脸并非完美无瑕，但${he}意识到${his}的转变，而对${his}美貌的新自信增添了一种无法伪造的特殊光彩。`);
			}
			t.push(`${His}的晚礼服优雅；按照旧世界的标准，它相当放荡，但根据自由城市时尚，它几乎是一个奴隶所能被期望穿着的最保守的礼服，而且大胆之处在于，很难立刻看出${he}是否是奴隶。`);
			if (eventSlave.areolae < 3) {
				t.push(`${his}乳晕的顶部几乎不可见。`);
			}
			App.Events.addParagraph(frag, t);

			t = [];
			t.push(`你带${him}去一家不错的酒廊，那里有蓝色调的灯光和柔和的音乐。${He}挽着你的手臂，把${himself}贴在你身上，力度恰到好处：不至于现在就索求性爱，却足以勾起之后的期待。${He}是奴隶，所以${he}不吃也不喝这里通常供应的食物饮品，但这家店对奴隶习以为常，会提供调味多样的液态奴隶食物。${He}用高脚杯喝着半透明的液体，小心保持${his}的仪态。你四处应酬，熟人出现时便把${him}留在吧台。${He}坐在高脚凳上，察觉到${his}被紧身裙诱人勾勒出的身材正受到含蓄的欣赏，并为此感到愉悦。有一次，一位没看到你和${him}在一起的新来者向${him}作了自我介绍。他高大健壮，一头银发，但他在房间里偏偏挑中${him}上前搭讪；当${his}示意你在房间另一头时，他的反应是礼貌的失望：`);
			t.push(Spoken(eventSlave, `"对不起，先生，那是我的${Master}。"`));
			t.push(`他没有走过来，只是无声地表示歉意，你挥手接受了：在自由城上流社会，这种误会太常见了，大家都会一笑置之，不会见怪。当晚稍后又发生了一次：一名微醺的自由女性坐到${eventSlave.slaveName}旁边的吧台凳上，不断想靠到${him}身上放松，直到受宠若惊的奴隶再次解释${himself}。夜深时你带${him}回家，${his}`);
			if (hasBothEyes(eventSlave)) {
				t.push(`眼睛是`);
			} else {
				t.push(`眼是`);
			}
			t.push(`闪耀着<span class="trust inc">私下的笃定，</span>而${he}比以往任何时候都更紧地把${himself}贴在你身上。`);
			App.Events.addParagraph(frag, t);

			eventSlave.trust += 4;

			return frag;
		}

		/** @returns {string[]} */
		function livestreaming() {
			t = [];
			t.push(`你告诉${him}，${he}已经成了非常漂亮的性奴，为了证明这点，你`);
			if (eventSlave.porn.feed > 0) {
				t.push(`让${him}相信你已`);
			}
			t.push(`为${him}设置一条在旧世界可免费观看的直播。`);
			if (eventSlave.porn.feed === 0) {
				t.push(`自由城市产出铺天盖地的硬核视频，多到再也没法从中获利，但观众还是开始加入频道，到周末时`);
			} else {
				t.push(`${He} 已经有了不断增长的粉丝群，而随着一周特别内容的承诺，更多人加入频道观看。不久之后，`);
			}
			t.push(`${he} 有成千上万只眼睛注视着 ${him}，而 ${he}`);
			if (eventSlave.assignment === Job.WHORE) {
				t.push(`出卖${his}的身体`);
			} else {
				t.push(`与随机市民发生性关系`);
			}
			t.push(`在${V.arcologies[0].name}的走廊里。${capFirstChar(V.assistant.name)}不断告诉${him}有多少人在看${him}被操，其中有多少人可能正对着${his}的身体自慰，以及${V.assistant.name}正从你的收件箱里剔除多少关于${him}的询问。${He}慢慢习惯了${his}在一场即兴的自由硬核直播中担任主角，但始终没能完全停止偷瞄最近的摄像头，仿佛${he}无法相信会有这么多人对${him}产生性幻想。这给${him}增添了一种无法伪装的放荡感，使${him}到周末时获得了<span class="reputation inc">大量关注</span>。`);
			if (eventSlave.fetish === "humiliation" && eventSlave.fetishStrength > 60) {
				if (eventSlave.fetishKnown === 1) {
					t.push(`当然，由于${he}是个受虐狂，这种体验对${him}来说就像是性爱糖果。${He} <span class="devotion inc">怎么也吃不够。</span>`);
				} else {
					t.push(`奇怪的是，<span class="devotion inc">${he}似乎比预期更享受此事。</span>`);
				}
				eventSlave.devotion += 4;
			}
			if (eventSlave.porn.feed === 0) {
				repX(1250, "event", eventSlave);
			} else {
				repX(500, "event", eventSlave);
				eventSlave.porn.viewerCount += 7000;
			}
			return t;
		}
	}
};
