App.Events.RECIFeminization = class RECIFeminization extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [];
	}

	actorPrerequisites() {
		return [
			[ // single event slave
				s => s.fetish !== Fetish.MINDBROKEN,
				s => this.validSlave(s),
				s => s.assignment !== Job.QUARTER,
				s => s.devotion >= 10,
				s => s.dick > 0,
				s => s.vagina < 0,
				s => s.attrXY > 65,
				s => s.energy > 60,
				s => s.faceShape !== "masculine",
				s => s.belly <= 0,
				s => s.bodySwap === 0,
				s => s.anus > 0,
				s => s.sexualFlaw !== "hates anal",
				s => s.butt > 0,
				canStand,
				canDoAnal,
				canTalk,
				canHear,
				hasAnyArms,
			]
		];
	}

	validSlave(slave) {
		return V.RECheckInIDs.some((a) => (a.ID === slave.ID && a.type === "feminization"));
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {He, he, His, his, him, himself, girl} = getPronouns(eventSlave);
		const {title: Master, say: say} = getEnunciation(eventSlave);
		const desc = SlaveTitle(eventSlave);
		const legs = hasBothLegs(eventSlave) ? "legs" : "leg";

		V.RECheckInIDs.deleteWith((s) => s.ID === eventSlave.ID && s.type === "feminization");

		let artDiv = document.createElement("div"); // named container so we can replace it later
		App.Events.drawEventArt(artDiv, eventSlave, "no clothing");
		node.appendChild(artDiv);

		let t = [];
		t.push(App.UI.DOM.slaveDescriptionDialog(eventSlave));
		t.push(`正在你桌前进行检查。当然，${desc}是赤裸的，而且足够投入，觉得这种情况令人兴奋：${he}被${his}的${getWrittenTitle(eventSlave)}在赤裸状态下检查，这本身已经足够性暗示，而以往的检查往往会导致快速的性交。这个淫荡的婊子显然想要这个；`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`${his} 的贞操笼正在滴着前列腺液，而 ${he} 显然对同时感到兴奋和不愿忍受阴茎在其中勃起感到不适。`);
		} else if (canAchieveErection(eventSlave)) {
			t.push(`${his} 的鸡鸡痛苦地勃起。`);
		} else if (eventSlave.dick > 6) {
			t.push(`${his}非人类的阴茎肿胀并渗出预精液。`);
		} else if (eventSlave.dick > 0) {
			t.push(`${his}那可怜地软垂的阴茎几乎在滴着前液。`);
		}
		t.push(`你的检查要求奴隶将${his}的每一个身体部位都呈现在你面前，而当例行检查轮到${his}肛门时，这个荡妇顺从地转过身，把${his}后背朝向你，弯下腰，然后`);
		if (eventSlave.butt > 10) {
			t.push(`费力地掰开${his}巨大的臀瓣，好让你至少能看到`);
		} else if (eventSlave.butt > 5) {
			t.push(`掰开${his}巨大的臀部，露出`);
		} else if (eventSlave.butt > 2) {
			t.push(`掰开${his}的臀部来展示`);
		} else {
			t.push(`掰开${his}可爱的臀部来炫耀`);
		}
		t.push(`${his}`);
		if (eventSlave.anus > 2) {
			t.push(`肛门，它如此松弛，仿佛在乞求阴茎。`);
		} else if (eventSlave.anus > 1) {
			t.push(`肛门，${he}正诱人地朝你眨动。`);
		} else {
			t.push(`紧缩的肛门，它 ${he} 朝你眨着眼睛，充满诱惑。`);
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`在这次检查中，你常常向奴隶们接连提问; it helps you gauge their mental state, and it's just as important to verbally inspect slaves' minds as it is to visually inspect their backdoors. You remember with sudden clarity what ${eventSlave.slaveName} was like when you acquired ${him}. ${He} wasn't as enthusiastic then. The first time you inspected ${him}, ${he} certainly wasn't so excited about getting buttfucked. You ask ${him} if ${he} remembers that too. ${He} 犹豫着，不知该如何回答，但决定诚实才是上策，并 ${say}s,`);
		t.push(Spoken(eventSlave, `"我记得，${Master}。对我来说，变成女孩很难。`));
		if (eventSlave.fetish === "buttslut" || eventSlave.energy > 95) {
			t.push(Spoken(eventSlave, `但是，${Master}，女孩会被操。而我特别喜欢被人从后面操。如果这让我变成女孩，那我很乐意当个女孩。`));
		} else if (eventSlave.fetish === "cumslut" && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `但是，${Master}，女孩喜欢吸吮阴茎。而我非常喜欢吸吮阴茎。如果这让我变成女孩，那我很乐意成为女孩。`));
		} else if (eventSlave.fetish === "pregnancy" && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `但是，${Master}，女孩就是会被配种的。而我喜欢被按住配种。如果这让我成了女孩，那我很乐意当女孩。`));
		} else if ((eventSlave.fetish === Fetish.SUBMISSIVE || eventSlave.fetish === "masochist") && eventSlave.fetishStrength > 60) {
			t.push(Spoken(eventSlave, `但是，${Master}，女孩会被按住并被强奸。而我非常享受被利用的感觉。如果这让我变成女孩，那我很高兴成为女孩。`));
		} else if (eventSlave.boobs > 400) {
			t.push(Spoken(eventSlave, `不过，得到一个女孩的身体对我来说更容易些。当我`));
			if (canSee(eventSlave)) {
				t.push(Spoken(eventSlave, `在镜中看到自己，我看到`));
			} else {
				t.push(Spoken(eventSlave, `抚摸自己的身体，我感觉`));
			}
			t.push(Spoken(eventSlave, `一个身体为被 fuck 而生的女孩。`));
		} else if (eventSlave.balls === 0) {
			t.push(Spoken(eventSlave, `没有睾丸对我来说反而更容易，不过。我软绵绵的 girldick 只有在插入 cock 的时候才会勃起。`));
		} else {
			t.push(Spoken(eventSlave, `但训练和规矩推着我熬了过来。`));
		}
		t.push(Spoken(eventSlave, `我努力做你的好奴隶女孩，${Master}。我能——我能做你的好奴隶女孩吗？现在？求你了？"`));
		t.push(`${He}挑逗地扭动着${his}的${eventSlave.skin}身体，`);
		if (eventSlave.chastityPenis === 1) {
			t.push(`向你献上${his}的后穴，这是戴着贞操笼的${girl}获得释放的唯一希望。`);
		} else if (canAchieveErection(eventSlave)) {
			t.push(`硬挺的鸡巴随着动作晃动，把 ${his} 的后面献给你。`);
		} else if (eventSlave.dick > 6) {
			t.push(`勃起胀大的阴茎随着动作摇晃，把 ${his} 的臀部献给你。`);
		} else if (eventSlave.dick > 0) {
			t.push(`疲软的阴茎随动作晃荡，将 ${his} 的臀部呈献给你。`);
		}
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result(`Yes ${he} can`, gentleSex),
			new App.Events.Result(`${He} 一直是个乖巧的奴隶女孩，不只是现在`, poundingSex),
			(canImpreg(eventSlave, V.PC, !fertKnown(eventSlave)))
				? new App.Events.Result(`女孩应该赤裸、赤脚并且怀孕`, breedingSex)
				: new App.Events.Result(),
			new App.Events.Result(`优秀的奴隶女孩能赚钱`, partyGirl),
		]);

		function gentleSex() {
			t = [];
			t.push(`当 ${he}`);
			if (canSee(eventSlave)) {
				t.push(`sees`);
			} else {
				t.push(`hears`);
			}
			t.push(`你从你的……后面站起身`);
			if (V.PC.dick === 0) {
				t.push(`在桌边，戴上一条假阳具，`);
			} else {
				t.push(`desk,`);
			}
			t.push(`${he} 完全转过身背对你，翘起 ${his}`);
			if (eventSlave.hips > 0) {
				t.push(`womanly`);
			}
			t.push(`臀部正好以合适的角度向你提供 ${his} 的肛门，没有任何前戏或铺垫。但你从 ${him} 身后靠近，并环绕着 ${his} 的`);
			if (eventSlave.weight > 95) {
				t.push(`bountiful belly`);
			} else if (eventSlave.weight > 30) {
				t.push(`soft stomach`);
			} else if (eventSlave.muscles > 95) {
				t.push(`ripped abs`);
			} else if (eventSlave.weight > 10) {
				t.push(`plush belly`);
			} else if (eventSlave.muscles > 30) {
				t.push(`muscular waist`);
			} else if (eventSlave.muscles > 5) {
				t.push(`firm stomach`);
			} else {
				t.push(`trim waist`);
			}
			t.push(`用你灵巧的双手，嘴唇沿着${his}的线条轻啃`);
			if (eventSlave.weight > 95) {
				t.push(`soft`);
			} else if (eventSlave.muscles > 30) {
				t.push(`strong`);
			} else if (eventSlave.muscles > 5) {
				t.push(`toned`);
			} else {
				t.push(`soft`);
			}
			t.push(`肩膀和脖子。${He}颤抖着，因为拥抱将你的`);
			if (V.PC.dick === 0) {
				t.push(`strap-on`);
			} else {
				t.push(`dick`);
			}
			if (eventSlave.height >= V.PC.height + 15) {
				if (hasBothLegs(eventSlave)) {
					t.push(`滑入${his}的大腿之间，`);
				} else {
					t.push(`拍打着${his}的大腿，`);
				}
				t.push(`因为${he}比你高。`);
			} else if (eventSlave.height >= V.PC.height) {
				t.push(`顶进${his}的臀缝之间，因为${he}和你一样高。`);
			} else if (eventSlave.height >= V.PC.height - 15) {
				t.push(`顶进${his}的臀缝里，因为${he}比你矮。`);
			} else if (eventSlave.height >= V.PC.height - 30) {
				t.push(`依偎进${his}的臀缝里，因为${he}比你矮得多。`);
			} else {
				t.push(`沿着${his}的背部滑下，因为你们之间体型差异相当大。`);
			}
			t.push(`你低声说，一个好的奴隶女孩不必碰 ${himself}，只要 ${his} ${getWrittenTitle(eventSlave)} 操 ${his} 的屁股就能高潮，然后问 ${he} 是不是一个好的奴隶女孩。${He} 颤抖着保证 ${he} 是，把 ${his} 的屁眼贴着你的`);
			if (V.PC.dick === 0) {
				t.push(`phallus.`);
			} else {
				t.push(`cockhead.`);
			}
			t.push(`${He} gives a`);
			if (eventSlave.voice > 1) {
				t.push(`feminine`);
			} else {
				t.push(`unbecomingly deep`);
			}
			t.push(`轻叹一声，它滑入 ${him}，在你的怀抱中轻柔地动着，尽 ${his} 所能用 ${his} 女孩般的屁股取悦你。${He} 本就已经很接近高潮，而你充满爱意的抚摸让 ${him} 如此兴奋，以至于仅仅几下抽插之后，${he} 就喘息着绷紧了身体，`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`shuddering`);
			} else if (canAchieveErection(eventSlave)) {
				t.push(`${his} dick twitching`);
			} else if (eventSlave.dick > 6) {
				t.push(`${his}粗大的鸡巴微微抽动。`);
			} else if (eventSlave.dick > 0) {
				t.push(`${his} 疲软的阴茎轻轻抽动`);
			}
			t.push(`带着一阵微弱的高潮。${He} 有些不好意思地咯咯笑着，继续向后顶着你。${He} 又一次成了 <span class="devotion inc">乖巧的奴隶女孩</span>，然后才去淋浴间冲洗 ${himself}；你甚至跟上了 ${him}，好让 ${he} 在淋浴间里也当一个乖巧的奴隶女孩。`);
			eventSlave.devotion += 4;
			seX(eventSlave, "anal", V.PC, "penetrative", 3);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 15, 1, V.PC);
			}
			return t;
		}

		function poundingSex() {
			t = [];
			t.push(`你告诉 ${him} that ${he} 现在不必向你证明什么; ${he}'s shown that ${he}'已经是个好奴隶女孩了。 ${He} looks shocked for a moment before <span class="trust inc">blushing and turning ${his} gaze down at ${his} 脚。</span>`);
			t.push(Spoken(eventSlave, `"T-thanks ${Master},"`));
			t.push(`${he}结结巴巴地说。不过，由于${he}请求得如此殷切，你继续下去；你将 fucks ${his}的屁股。${He}咯咯地笑起来，`);
			if (canWalk(eventSlave)) {
				t.push(`hurries`);
			} else {
				t.push(`crawls`);
			}
			t.push(`回应你勾动的手指，来到你身边，蜷进你怀里享受一番亲热。当下一个预定接受检查的奴隶进门时，看到的是${eventSlave.slaveName}把${his}的身体横抱着悬在半空，悬在`);
			if (hasBothLegs(eventSlave)) {
				t.push(`沙发：${he} 一条膝盖跪在坐垫上，另一条腿向上伸展，做着劈叉`);
				if (V.PC.boobs >= 300) {
					t.push(`between your breasts.`);
				} else if (V.PC.title === 0) {
					t.push(`your flat chest.`);
				} else {
					t.push(`your muscular chest.`);
				}
			} else {
				t.push(`couch.`);
			}
			t.push(`你的`);
			if (V.PC.dick === 0) {
				t.push(`strap-on`);
			} else {
				t.push(`dick`);
			}
			t.push(`插在${his}屁股里，你正狠狠地干${him}。`);
			if (eventSlave.boobs > 25000) {
				t.push(`${His} 巨大的乳房在 ${him} 旁边摇晃，吸收着每一次撞击的力量。`);
			} else if (eventSlave.boobs > 1000) {
				t.push(`${His}的巨大胸部随着动作来回摆动，几乎要碰到${himself}的脸。`);
			} else if (eventSlave.weight > 10) {
				t.push(`${His}丰腴的曲线让动作更有分量，每次挺动都狠狠贯入${his}的屁股。`);
			} else if (eventSlave.hLength >= 60) {
				t.push(`${His}的长发在性爱能量的漩涡中绕着${his}的脸飞扬。`);
			} else {
				t.push(`皮沙发发出一种莫名带有情色意味的吱呀声。`);
			}
			t.push(`${He} 被操得如此猛烈，以至于 ${his}`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`阴茎被迫在贞洁笼中达到半硬状态，使${him}因混合的肛门愉悦和阴茎疼痛而扭动。`);
			} else if (canAchieveErection(eventSlave)) {
				if (eventSlave.dick > 3) {
					t.push(`巨大的勃起猛烈地拍打着 ${his} 的腹部，将之前高潮时射出的精液溅得到处都是，`);
				} else if (eventSlave.dick > 1) {
					t.push(`坚硬的阴茎在疯狂地四处飞舞，把之前高潮时射出的精液溅得到处都是。`);
				} else {
					t.push(`微小的勃起正在将之前高潮时射出的精液四处散开。`);
				}
			} else if (eventSlave.dick > 6) {
				t.push(`${his} 肿胀的阴茎随着猛烈的撞击摇摆，重重地拍打在它碰到的任何东西上。`);
			} else if (eventSlave.dick > 3) {
				t.push(`巨大的柔软阴茎随意摆动，拍打在${his}的腹部和${his}${legs}上。`);
			} else if (eventSlave.dick > 1) {
				t.push(`${his} 不举的阴茎被迫处于半硬状态。`);
			} else {
				t.push(`${his} 可怜的小鸡巴被迫处于半硬状态。`);
			}
			t.push(`${He}已经深陷于一种……的状态`);
			if (eventSlave.prostate > 0) {
				t.push(`前列腺刺激带来的快感`);
			} else {
				t.push(`因${his}体内被搅动而生的极乐`);
			}
			t.push(`${he}有点流口水了。`);
			eventSlave.trust += 4;
			seX(eventSlave, "anal", V.PC, "penetrative");
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 10, 1, V.PC);
			}
			return t;
		}

		function breedingSex() {
			t = [];
			t.push(`你告诉${him}一个合格的女孩应该赤裸、赤脚、怀孕。${He}思考片刻后，${say}说，`);
			t.push(Spoken(eventSlave, `"好吧，我已经赤裸裸了……而且我没穿鞋子……那只剩下被别人怀孕了……"`));
			t.push(`${He} 咯咯笑着，把${himself}放到地上，然后`);
			if (eventSlave.butt > 10) {
				t.push(`${his}对着你晃动那荒唐的屁股，`);
			} else if (eventSlave.butt > 3) {
				t.push(`朝你扭动${his}巨大的屁股，`);
			} else {
				t.push(`${his}朝你扭动屁股，`);
			}
			t.push(`邀请你骑上 ${him}。`);
			t.push(Spoken(eventSlave, `"这在……不会成问题——！"`));
			t.push(`${He} 的话被截断，因为你将阴茎一插到底进入 ${his} 的屁股，把 ${his} 的脸按到地上，开始猛干 ${his}`);
			if (eventSlave.anus > 2) {
				t.push(`slutty asspussy.`);
			} else if (eventSlave.anus > 1) {
				t.push(`loose hole.`);
			} else {
				t.push(`tight hole.`);
			}
			t.push(`${He}像发情的母狗一样对你扭动着屁股，`);
			if (eventSlave.chastityPenis === 1) {
				t.push(`尽管${his}贞操锁束缚的坚硬带来了疼痛，`);
			} else if (canAchieveErection(eventSlave)) {
				t.push(`${his}跳动的勃起在${his}的腹部涂抹着预精液，`);
			} else if (eventSlave.dick > 6) {
				t.push(`${his} 肿胀的阴茎随着你的冲刺摇摆，`);
			} else if (eventSlave.dick > 1) {
				t.push(`${his} 软绵绵的阴茎拍打在 ${his} 肚子上，随着你的冲刺来回摆动，`);
			} else {
				t.push(`${his}可悲的小阴茎在${him}下方晃来晃去，被遗忘，`);
			}
			t.push(`直到 ${he} 感到你刚射出的热流沉积在 ${his} 身体深处。你扶着 ${him} 到沙发上，${he} 在那里轻轻按摩 ${his} 的小腹，<span class="devotion inc">惊叹着成为你的女孩意味着什么。</span>`);
			t.push(Spoken(eventSlave, `"我要怀上${Master}的孩子了……就像做梦一样，"`));
			t.push(`${he}语无伦次地嘟囔着。这只是${he}本周将经历的众多配种中的第一次，因为你完成了把${his}改造成完美奴隶女孩的过程；如果${he}最后没有怀孕，那才叫奇怪。`);
			eventSlave.devotion += 2;
			seX(eventSlave, "anal", V.PC, "penetrative", 10);
			if (canPenetrate(V.PC)) {
				tryKnockMeUp(eventSlave, 95, 1, V.PC);
			}
			return t;
		}

		function partyGirl() {
			// replace slave art
			$(artDiv).empty();
			App.Events.drawEventArt(artDiv, eventSlave, "a mini dress");

			t = [];
			t.push(`你告诉 ${him}，你已经把 ${him} 雇出去参加一位显要公民举办的派对，并且 ${he} 应该做个乖巧的奴隶女孩，把 ${himself} 留到那时再用。${He} 在 ${himself} 面前语无伦次地保证 ${he} 一定会做到。你后来通过视频监控查看 ${him} 的情况，映入眼帘的是 ${him} 穿着一条紧身鸡尾酒裙，不过“穿着”这个词也许不太准确。${He} 正俯身趴在一张吧台凳上，裙子的上半部分被拉了下来`);
			if (eventSlave.boobs > 10000) {
				t.push(`让 ${his} 巨大的胸部自由晃动`);
			} else if (eventSlave.boobs > 1000) {
				t.push(`在 ${his} 的巨大乳房上方`);
			} else if (eventSlave.boobs > 300) {
				t.push(`让 ${his} 脱掉上衣`);
			} else {
				t.push(`露出 ${his} 的伪娘胸部`);
			}
			t.push(`而 ${his} 裙子的下摆被撩了起来，好让一位客人操 ${his} 的屁股。${He} 显然很享受 ${himself}，为终于能爽到而高兴。${His} 这一晚的费用 <span class="cash inc">相当可观，</span> 主人还在付款时附了一张便条，称赞 ${his} 渴望被操屁股，以及 ${his} 愿意口交，并询问 ${he} 下次什么时候有空。`);
			cashX(500, "event", eventSlave);
			seX(eventSlave, "anal", "public", "penetrative", 5);
			seX(eventSlave, "oral", "public", "penetrative", 5);
			if (canGetPregnant(eventSlave) && eventSlave.eggType === "human") {
				knockMeUp(eventSlave, 10, 1, -2);
			}
			return t;
		}
	}
};
