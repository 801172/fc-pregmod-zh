App.Events.RESSMoistPussy = class RESSMoistPussy extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.assignment !== Job.QUARTER,
				s => s.devotion > 20,
				s => s.vaginaLube > 1,
				hasAnyArms,
				canDoVaginal,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			He, he, His, his, him, himself, hers
		} = getPronouns(eventSlave);
		const belly = bellyAdjective(eventSlave);

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		let t = [];
		t.push("就在你正要给予");
		t.push(contextualIntro(V.PC, eventSlave, true));
		t.push(`${his} 每周检查时，一件小事冒出来分散了你的注意力。`);
		t.push(`所以，在大约十分钟的时间里，${he} 完全无事可做，只能在办公室你的办公桌前 ${canStand(eventSlave) ? "stand" : hasAnyLegs(eventSlave) ? "kneel" : "sit"}，${canSee(eventSlave) ? "watching" : canHear(eventSlave) ? "listening to" : "feeling the subtle vibrations from"} 你，${(V.assistant.personality > 0) ? `${V.assistant.name}'s avatar,` : ""} 来来往往的其他奴隶，以及巨构中普遍的淫靡风气，其中大部分是 ${(canSee(eventSlave)) ? "visible" : canHear(eventSlave) ? "audible" : "apparent"}就从这里开始。`);
		if ((eventSlave.attrXY > 50) && (V.PC.boobs < 300)) {
			t.push(`${He}觉得你强壮的身体很吸引人，${his}的目光最常落在${canSee(eventSlave) ? "on" : "towards"}你身上。`);
		} else if ((eventSlave.attrXX > 50) && (V.PC.boobs >= 650)) {
			t.push(`${He}觉得你突出的胸部很吸引人，且${his}目光最常停留在${canSee(eventSlave) ? "on" : "towards"} 她们。`);
		} else if (eventSlave.fetish === "pregnancy") {
			if (eventSlave.preg > eventSlave.pregData.normalBirth / 1.33) {
				t.push(`身怀六甲又患有妊娠癖，两者结合使得 ${his}欲望熊熊燃烧。`);
			} else if (V.PC.belly >= 10000) {
				t.push(`${He}觉得你隆起的孕肚很吸引人，${his}的目光最常落在${canSee(eventSlave) ? "on" : "towards"}它上面。`);
			}
		} else if (eventSlave.aphrodisiacs > 0 || eventSlave.inflationType === "aphrodisiac") {
			t.push(`${he}服用的催情药从不让${his}的性欲长期平息。`);
		} else if (eventSlave.energy > 95) {
			t.push(`${His} 淫欲使 ${him} 永远 ${canSee(eventSlave) ? "留意任何与性有关的景象" : canHear(eventSlave) ? "listening for sexual acts" : "渴望性行为"}，尤其是那些承诺 ${his} 参与的。`);
		} else if (eventSlave.energy > 40) {
			t.push(`${His} 健康的性欲发挥了作用，加上不断的来来往往 ${he}'s not starved for things ${he} finds attractive.`);
		} else {
			t.push(`尽管 ${his} 性欲低下， ${he} 做性奴已经做得够久，以至于 ${his} 身体知道它可能很快就要被要求提供性服务。`);
		}
		t.push(`……的特殊品质所带来的后果 ${his}女子气质很快就会显现出来。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`你的奴隶们的阴道健康都处于最佳状态，因此……的气味 ${his} 女性兴奋程度不强。但 ${his} 屄会分泌出如此大量的天然润滑液，以至于除了 ${canStand(eventSlave) ? "stand" : "rest"}那里， ${his} ${eventSlave.counter.births > 0 ? "motherly" : eventSlave.weight > 30 ? "thick" : eventSlave.muscles > 30 ? "strong" : "feminine"}大腿内侧很快变得光滑，布满了健康的分泌物。你注意到一滴液体顺着${his} 温暖 ${eventSlave.skin} 皮肤。`);
		if (canAchieveErection(eventSlave) && eventSlave.chastityPenis !== 1) {
			t.push(`${His} ${eventSlave.dick > 3 ? "stiff prick" : "hard little dick"} 从顶部伸出来 ${his} 小穴流下，让它清晰可见。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${His} 肉体被 ${eventSlave.dick > 3 ? "entirely" : "partially"} 隐蔽在 ${his} 软弱的阴茎之下，它紧贴着源头，因此沾上了一层厚厚的分泌物。`);
		}
		if (eventSlave.labia > 0) {
			t.push(`${His} 突出的阴唇泛红湿润，而轮廓 ${his} 女性生殖器诱人地展现出来。`);
		}
		if (eventSlave.clit > 0) {
			t.push(`${His} 阴蒂正迅速显现，血液从其他各处涌向那里 ${his} 身体。`);
		}
		if (eventSlave.bellyPreg >= 10000) {
			t.push(`${His} 巨大的怀孕腹部微微起伏，因为 ${he} 开始呼吸变得急促，视线之间的联系在 ${his} 怀孕的腹部和 ${his} 渴望的女性生殖器之间无法逃避。`);
		}
		t.push(`${He} 是一个好 ${SlaveTitle(eventSlave)}，顺从地留在你的办公桌前，让你的办公室弥漫着 ${his} 微妙的香水味，而 ${he} 等待着你。`);

		App.Events.addParagraph(node, t);
		App.Events.addResponses(node, [
			new App.Events.Result(`与${his}准备好的骚穴做爱`, love, virginityWarningLove()),
			new App.Events.Result(`猛干${his}湿透的骚穴`, pound, virginityWarningPound()),
			new App.Events.Result(`喂${him}喝${his}自己的淫水`, feed),
		]);

		function love() {
			let container = document.createDocumentFragment();
			t = [];

			t.push(`${His} 身体简直天生就是用来被操的，甚至不需要你下达命令，它就已经在为你做准备了。`);
			t.push(`决定不费口舌下令，你走近 ${him} and reach for one of ${his} hands; ${he} 顺从地将它伸向你的手，并跟随`);
			if ((eventSlave.energy > 40) || (eventSlave.aphrodisiacs > 0) || eventSlave.inflationType === "aphrodisiac") {
				t.push("eagerly");
			} else {
				t.push("willingly");
			}
			t.push(`当你把${him}拉近做`);
			if (eventSlave.boobs > 5000) {
				t.push(`一个拥抱（${his}巨大的乳房提供了柔软的支撑），`);
			} else if (eventSlave.belly >= 10000) {
				t.push(`拥抱（因为${his}${belly}的肚子，颇为勉强），`);
			} else if (eventSlave.dick > 5) {
				t.push(`拥抱（因${his}巨大的阴茎而显得相当淫秽），`);
			} else {
				t.push(`hug,`);
			}
			t.push(`深吻${him}，并让手臂向下滑至${his}`);
			if (eventSlave.weight > 160) {
				t.push(`rippling`);
			} else if (eventSlave.weight > 95) {
				t.push(`soft`);
			} else if (eventSlave.muscles > 95) {
				t.push(`ripped`);
			} else if (eventSlave.muscles > 30) {
				t.push(`muscular`);
			} else if (eventSlave.muscles > 5) {
				t.push(`toned`);
			} else {
				t.push(`soft`);
			}
			t.push(`回到`);
			if (eventSlave.butt > 12) {
				t.push(`把手臂陷进${his}宽大的`);
			} else if (eventSlave.butt > 6) {
				t.push(`举起${his}巨大的`);
			} else if (eventSlave.butt > 3) {
				t.push(`挤压${his}健康的`);
			} else {
				t.push(`捧起${his}可爱的小`);
			}
			t.push(`臀部。 ${He} ${eventSlave.voice > 0 ? "coos" : "hums mutely"} at the feeling of your ${V.PC.title === 1 ? "strong" : "feminine"} hands on ${his} 底部，并按下 ${himself} 与你紧贴着，你转动身体，让你们俩换了个位置，直到你能把 ${his} 屁股搭在办公桌边缘，然后 ${V.PC.dick !== 0 ? `slide your big dick into ${his} well-lubricated cunt.` : `assertively press your own pussy against ${his} wet cunt.`}`);
			App.Events.addParagraph(container, t);

			t = [];
			t.push(`${He} 作势要向后躺下承受，但你一只手臂搂着 ${his} 返回并拥抱 ${his}`);
			if (eventSlave.boobs > 2000 || eventSlave.belly >= 5000) {
				if (eventSlave.boobs > eventSlave.belly) {
					t.push(`尽可能贴近，直到被${his}的大胸脯挡住。`);
				} else {
					t.push(`尽可能靠近${his} ${belly} ${eventSlave.bellyPreg >= 3000 ? "pregnant belly" : "belly"}允许的范围。`);
				}
			} else if (V.PC.belly >= 5000) {
				t.push(`尽可能贴近，但顾及你隆起的孕肚。`);
			} else {
				t.push(`比以往任何时候都更近了。`);
			}
			t.push(`你伸出另一只手，坚定而温柔地托住 ${his} chin, lifting ${his} ${App.Desc.eyeColor(eventSlave)}-用目光迎上你的视线，然后亲吻 ${him} 再次。与此同时，你`);
			if (V.PC.dick !== 0) {
				t.push(`去他妈的${him} 有力地抽出阴茎，几乎完全退出，然后又整根没入 ${his} 淋湿的裂口。`);
				t.push(VCheck.Vaginal(eventSlave, 1));
			} else {
				t.push(`自信地摩擦${him}，将胯部抵着${hers}磨蹭，让${him}感受到你的热度。`);
				seX(eventSlave, "vaginal", V.PC, "penetrative");
			}
			t.push(`${He} 紧贴着你，接受这份亲近 ${his} ${getWrittenTitle(eventSlave)} 并享受着这份充满爱意的关注，即使那极度的湿润 ${his} 阴道和你的 ${V.PC.dick !== 0 ? "powerful thrusting" : "hungry grinding"} 开始从你们之间发出淫靡的声音。`);
			t.push(`${His} 充沛的天然润滑稍稍减轻了摩擦和快感，你们持续了很久才双双达到高潮。`);
			t.push(`你带着 ${him} 走进你办公室的淋浴间，因为你们俩身上都沾满了 ${his} 阴道分泌物${V.PC.dick !== 0 ? `和${he}背着一大包你的精液` : ", and your own"}.`);
			t.push(`在热水下，你甚至都不用拉 ${him} 靠近；<span class="hotpink">${he} 主动地 ${himself} 抵着你的手臂，${his} 自己的 </span>。`);
			if (eventSlave.sexualQuirk === "romantic") {
				t.push(`对于像 ${him} 这样顽固的浪漫主义者来说，这次相遇简直是完美，而 ${he} <span class="hotpink"> 因此更加爱你了。</span>`);
				eventSlave.devotion += 3;
			}
			eventSlave.devotion += 5;
			App.Events.addParagraph(container, t);

			return container;
		}

		function pound() {
			t = [];

			t.push(`${He} 的润滑如此慷慨，以至于 ${he} @已经准备好接受一场酣畅淋漓的猛干，于是你决定给她 ${him} 一次。`);
			t.push(`你指了指地面，甚至不必开口吩咐 ${him} 便四肢着地，准备好承受。`);
			if (canSee(eventSlave)) {
				t.push(`你的手势已经说明了一切，而 ${he} 顺从地趴下，摆好姿势，像母狗一样被配种。`);
			} else {
				t.push(`房间里的气氛已经说明了一切，而 ${he} 顺从地趴下，摆好姿势，像母狗一样被配种。`);
			}
			t.push(`${He} 恰到好处地调整 ${his} 的臀部角度，将 ${his} 的屄献给你，`);
			if (eventSlave.belly >= 300000) {
				t.push(`考虑到 ${his} 腹部的尺寸，这算是一项不小的工程，`);
			} else if (eventSlave.belly >= 5000) {
				t.push(`同时给 ${his} 圆滚滚的腹部留出下垂的空间，`);
			}
			t.push(`甚至探下去掰开 ${his} ${eventSlave.labia > 1 ? "dangling labia" : "labia"}，邀请你进入 ${his} 粉红色的通道。`);
			if (V.PC.dick !== 0) {
				if (eventSlave.vagina > 1) {
					t.push(`${He} 能毫无痛感地承受你的大屌,`);
				} else {
					t.push(`你的大鸡巴将把 ${his} 紧致的屄塞到极限，`);
				}
				t.push(`但你抓住 ${his} 的臀部，`);
			} else {
				t.push(`你挑选了一根大小正好处在极限边缘的穿戴式假阳具 ${his}`);
				if (eventSlave.vagina > 3) {
					t.push(`cavernous`);
				} else if (eventSlave.vagina > 2) {
					t.push(`big`);
				} else if (eventSlave.vagina > 1) {
					t.push(`open`);
				} else {
					t.push(`紧贴的小`);
				}
				t.push(`婊子的容量，穿上它，和`);
			}
			t.push(`mount ${him} 力度之大，你的第一下抽送就让 ${his} 的臀部撞在你的髋部上，发出一声清晰的拍打声。同时，${V.PC.dick !== 0 ? "your invading penis" : "the invading phallus"} 还挤出了一小股淫水，从 ${him}。`);
			t.push(`${He} ${eventSlave.voice > 0 ? "shrieks, but it's a shriek" : "gasps, but it's a gasp"} 的快感，你的抽插如此润滑，以至于 ${he} 完全没有困难就能达到高潮。想要 ${his} 达到高潮，你绕到 ${him} 身后，抓住了 ${his} 的小穴，感受着指尖滑腻的液体，以及那淫荡的抽送动作，随着 ${V.PC.dick !== 0 ? "your cock" : "the phallus"} 在 ${him} 中进进出出。`);
			t.push(`那一点刺激就足以让 ${him} 其越过临界点，你感到一股淫水喷溅在手上，当 ${V.PC.dick !== 0 ? "your dickhead" : "the head of the strap-on"} forces an orgasm out of ${his} g-spot. ${He}'s so discombobulated that ${he} 倒进一滩 pussyjuice 里 ${he} 当你起身去淋浴时留在了地板上，但 ${he} <span class="hotpink">跟随你</span>，尽其所能${he}可以${hasBothLegs(eventSlave) ? " on rubbery legs." : "."}`);
			if (eventSlave.fetish === Fetish.SUBMISSIVE) {
				if (eventSlave.fetishKnown === 1) {
					t.push(`这 ${SlaveTitle(eventSlave)} sub 喜欢被那样操，而且`);
					if (eventSlave.fetishStrength > 95) {
						t.push(`<span class="lightsalmon">seems even more submissive</span>`);
						eventSlave.fetishStrength += 10;
					} else {
						t.push(`由于 ${he} 已完全确认了 ${his} 作为顺从者的身份，${he} <span class="hotpink">因忠诚而闪耀</span>`);
						eventSlave.devotion += 3;
					}
					t.push(`当 ${he} 和你一起在淋浴下为 ${himself} 清洗时。`);
				} else {
					t.push(`${He} seems utterly dissipated by the fucking ${he} 刚刚得到的，而且可能刚刚经历了最棒的性爱 ${his} 生活。<span class="lightsalmon">${He}'s a submissive!</span>`);
					eventSlave.fetishKnown = 1;
				}
			}
			t.push(VCheck.Vaginal(eventSlave, 1));
			eventSlave.devotion += 5;
			return t;
		}

		function feed() {
			t = [];

			t.push(`你走近 ${him} and`);
			if (eventSlave.dick > 0) {
				t.push(`在 ${his} 的 girldick 下抚摸 ${his}`);
			} else if (eventSlave.balls > 3) {
				t.push(`在 ${his} 摆动的睾丸下抚摸`);
			} else {
				t.push(`杯 ${his}`);
			}
			t.push(`湿透的屄。${He} 倒吸一口气，因为 ${he} 感觉到你冰凉的抓握。`);
			t.push(`你的占有欲的手包裹着 ${his} 的外阴，你的食指和无名指在其两侧滑动 ${his} 的 pubic mound 以抓住 ${his} 整个 womanhood。`);
			if (eventSlave.vagina > 0) {
				if (eventSlave.vagina > 1) {
					t.push(`${His} 放松的阴部几乎把你的中指往里、往上牵引,`);
				} else {
					t.push(`${His} 的屄迎接着你的中指，`);
				}
				t.push(`并且你将其钩入 ${his} 的身体，沾取了不少淫液，并轻抚 ${his} 的 g-spot。`);
			} else {
				t.push(`你小心地不用中指触碰 ${his} 的处女膜，而是沿着 ${his} 缝隙的外侧向上滑动，沾取了不少淫液。`);
			}
			t.push(`然后你抽回手，尽管那发情的 ${SlaveTitle(eventSlave)} 无意识间试图追随抽离的手指。`);
			if (canSee(eventSlave)) {
				t.push(`${He} 盯着你，等着看你打算做什么，一抹红晕开始浮上 ${his} ${eventSlave.skin} 的脸颊，当 ${he} 看到你伸手去碰 ${his} 的嘴时。 ${His}`);
			} else if (canHear(eventSlave)) {
				t.push(`${He} 仔细听着你的动静，等着看你打算做什么，一抹红晕开始浮上 ${his} ${eventSlave.skin} 的脸颊，当 ${he} 感受到你伸手去碰 ${his} 的嘴时。 ${His}`);
			} else {
				t.push(`${He}保持一动不动，${he}直到${his} ${eventSlave.skin}脸颊泛红，${he}感受到你正靠近${his} 嘴。 ${His}`);
			}
			if (eventSlave.lips > 95) {
				t.push(`facepussy`);
			} else if (eventSlave.lips > 40) {
				t.push(`pillow-like`);
			} else if (eventSlave.lips > 10) {
				t.push(`soft`);
			} else {
				t.push(`thin`);
			}
			t.push(`双唇微启，你将三根手指尽数插入 ${his} 火热的口中。${He} 因这亲昵的举动而轻颤，而 ${canTaste(eventSlave) ? "taste" : "feel"} 的 ${his} 自己的体液。这种颤抖传递出一种令人愉悦的波动，透过 ${his}`);
			if ((eventSlave.boobsImplant === 0) && (eventSlave.boobs > 300)) {
				t.push(`自然 ${eventSlave.boobs > 2000 ? "udders." : "乳房。"}`);
			} else if ((eventSlave.boobsImplant / eventSlave.boobs) >= 0.60) {
				t.push(`假乳房。`);
			} else if (eventSlave.weight > 160) {
				t.push(`肥厚的褶皱。`);
			} else if (eventSlave.belly >= 5000) {
				if (eventSlave.bellyPreg >= 3000) {
					t.push(`gravidness.`);
				} else if (eventSlave.bellyImplant >= 3000) {
					t.push(`膨胀的腹部。`);
				} else {
					t.push(`${eventSlave.inflationType}-填满的腹部。`);
				}
			} else if (eventSlave.weight > 95) {
				t.push(`柔软的身体。`);
			} else if (canAchieveErection(eventSlave) && !(eventSlave.chastityPenis)) {
				t.push(`僵硬的家伙。`);
			} else if (eventSlave.scrotum > 4) {
				t.push(`摇晃的睾丸。`);
			} else if (eventSlave.dick > 0) {
				t.push(`软塌塌的阴蒂。`);
			} else if (eventSlave.weight > 30) {
				t.push(`chubbiness.`);
			} else {
				t.push(`身体。`);
			}
			t.push(`你把手指留在原处，直到 ${he}舔得非常干净。 ${His} 温热的舌头反复在你每根手指间游走`);
			if (eventSlave.piercing.tongue.weight > 0) {
				t.push(`而 ${his} 舌钉光滑坚硬的触感擦过它们`);
			}
			t.push(t.pop() + ".");
			t.push(`${He} ${eventSlave.voice > 0 ? "moans whorishly" : "begins to pant"} 当你再次上前索取，第三次你收获了 ${his}用自己阴道的分泌物喂给${him}, ${he}高潮，再加入一些女性的精液到${his} 下一顿小餐从你的手指上舔干净。`);
			t.push(`${His} ${canSee(eventSlave) ? "eyes shine" : "face is alight"}带着<span class="mediumaquamarine">感激和信任.</span>`);
			eventSlave.trust += 5;
			return t;
		}

		function virginityWarningLove() {
			return (eventSlave.vagina === 0 && V.PC.dick !== 0) ? `此选项会夺走 ${his} 的童贞` : null;
		}

		function virginityWarningPound() {
			return eventSlave.vagina === 0 ? `此选项会夺走 ${his} 的童贞` : null;
		}
	}
};
