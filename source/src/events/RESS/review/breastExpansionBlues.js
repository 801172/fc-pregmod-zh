App.Events.RESSBreastExpansionBlues = class RESSBreastExpansionBlues extends App.Events.BaseEvent {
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
				s => s.drugs === "intensive breast injections" || s.drugs === "hyper breast injections",
				s => s.boobs <= 8000,
				s => s.boobs > 2000,
				s => s.devotion <= 50,
				s => s.devotion >= -50,
				s => s.trust >= -50,
				s => s.fetish !== "boobs",
				s => s.intelligence + s.intelligenceImplant >= -50,
			]
		];
	}

	execute(node) {
		const [eventSlave] = this.actors.map(a => getSlave(a));
		const {
			His, He, he, his, him, himself, girl
		} = getPronouns(eventSlave);
		const {title: Master} = getEnunciation(eventSlave);
		const arms = hasBothArms(eventSlave) ? `arms` : `arm`;
		const hands = (hasBothArms(eventSlave)) ? `hands` : `hand`;
		const PC = V.PC;

		App.Events.drawEventArt(node, eventSlave, "no clothing");

		const r = new SpacedTextAccumulator(node);
		r.push(
			`在${his}的每周例行检查中，`,
			contextualIntro(PC, eventSlave, true),
			`用${his} ${arms}托着${his}巨大的乳房，只要检查时的动作允许${him}这样做。对于正在使用丰胸药物的${SlaveTitle(eventSlave)}来说，这并不是什么不寻常的举动，因为乳房正在变大的奴隶，按定义来说，本来就还不习惯它们的重量。但${eventSlave.slaveName}不只是不舒服。${He}似乎对${his}沉重的乳房抱有反感。`,
		);
		if (eventSlave.intelligence+eventSlave.intelligenceImplant >= -15) {
			r.push(`${He}不傻，很快就意识到`);
		} else {
			r.push(`${He} 是个笨蛋，但${he}还没蠢到完全没察觉`);
		}
		r.push(`你注意到${his}对${his}的乳房有感受。${He}咬着${his}的下唇，不确定${he}是否该说什么，于是你遵循奴隶检查时的惯常做法，向${him}问起这件事。`);
		if (PC.skill.slaving >= 100) {
			r.push(`如果你从漫长的奴隶调教生涯中学到了一件事，那就是`);
		} else {
			r.push(`It's`);
		}
		r.push(`通常最好把这种事弄清楚。`);
		r.toParagraph();
		r.push(`"${Master}," ${he} mumbles,`,
			Spoken(eventSlave, `"可以让我停止服用乳房扩张药物吗？"`),
			`${He}咽了口唾沫，担心${he}已经越界，但${he}继续坚持，把${his}的乳房又往上托了托，以表明${he}说的就是它们。`,
			Spoken(eventSlave, `"它们又重又笨拙。我每晚都感到疼痛，背部也疼。我感觉自己像一个乳房这么大的牛，我无法想象如果它们再变大一点会是什么样子。"`)
		);
		r.push(`从某种意义上说，${he} 会有这种感觉很有趣，因为`);
		if (FutureSocieties.isActive('FSAssetExpansionist') || (FutureSocieties.isActive('FSTransformationFetishist') && !FutureSocieties.isActive('FSSlimnessEnthusiast')) || FutureSocieties.isActive('FSPastoralist')) {
			r.push(`正如这座生态建筑中的许多奴隶非常清楚的那样，`);
		}
		r.push(`现代医学的奇迹有可能让一个 ${SlaveTitle(eventSlave)} 的胸部变得如此丰满，以至于它们沉重到完全使 ${him} 无法动弹。`);
		if (eventSlave.muscles > 5) {
			r.push(`${He} 有足够强壮的肌肉来扛着 ${his} 的胸部，所以其中一些可能只是单纯的抱怨。`);
		} else {
			r.push(`${his}的乳房会感到不适并不令人意外，因为${he}缺乏任何肌肉张力来支撑它们。`);
		}
		if (eventSlave.lactation > 0) {
			r.push(`${He} 抱怨自己感觉像一头没有明显讽刺意味的牛，尽管事实上 ${his} 的左乳头有一个`);
			if (eventSlave.nipples !== "fuckable") {
				r.push(`沾着奶油的水滴`);
			} else {
				r.push(`一缕奶油流淌着`);
			}
			r.push(`it right now.`);
		} else if (eventSlave.preg > eventSlave.pregData.normalBirth/2.66) {
			r.push(`${He} 抱怨自己感觉像一头没有明显讽刺意味的牛，尽管 ${he} 怀孕了，很可能很快就会开始泌乳。`);
		}
		r.push(`${He}焦急地等待你的回应，心里想着${he}是否会因为对你扩张${his}乳房表示保留意见而受到惩罚，而滑稽的是，${he}这样做时仍托着${his}沉重的乳房。`);

		r.toParagraph();
		App.Events.addResponses(node, [
			new App.Events.Result(`让${him}知道${he}会尽可能快地成长`, growing),
			(eventSlave.lactation < 2)
				? new App.Events.Result(`用泌乳植入物增强 ${his} 乳房发育`, augment, `此选项将花费 ${cashFormat(V.surgeryCost)}`)
				: new App.Events.Result(),
			(canGetPregnant(eventSlave, !fertKnown(eventSlave)) && PC.dick !== 0)
				? new App.Events.Result(`让${his}胸部增大，增幅为 ${fertKnown(eventSlave) ? `knocking` : `attempting to knock`} ${him} up`, boost, virginityWarning())
				: new App.Events.Result(),
			new App.Events.Result(`赞美${his}的乳房并安抚${him}`, praise),
			(eventSlave.nipples !== "fuckable")
				? new App.Events.Result(`称量${his}的乳房作为惩罚`, punishment)
				: new App.Events.Result(),
		]);

		function growing() {
			const {
				heA, hisA, himA, himselfA
			} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
			const r = new SpacedTextAccumulator();
			r.push(`你没有直接惩罚${him}，而是对私人助理发话。你命令${himA}在${eventSlave.slaveName}的用药日程中注明：${he}须继续接受乳房增大疗程，直至另行通知。当${he}时，${SlaveTitle(eventSlave)}的脸色沉了下来。`);
			if (canHear(eventSlave)) {
				r.push(`听到这话，然后${V.assistant.name}`);
			} else if (canSee(eventSlave)) {
				r.push(`在${V.assistant.name}提供的小屏幕上读到这条命令，而${V.assistant.name}`);
			} else {
				r.push(`慢慢意识到这一点，而${V.assistant.name}`);
			}
			r.push(`非但帮不上忙，还`);
			if (V.assistant.personality <= 0) {
				r.push(`用令人不安的冷静口吻确认订单。`);
			} else if (V.assistant.appearance === "monstergirl") {
				r.push(`使用 ${hisA} 的化身的触手头发来抚摸 ${hisA} 自己的乳房，而 ${heA} 以令人不安的温柔语气附和。`);
			} else if (V.assistant.appearance === "shemale") {
				r.push(`摇晃着${hisA}化身的硕大胸部，说了句下流话，然后给${himselfA}做了一次乳交。`);
			} else if (V.assistant.appearance === "amazon") {
				r.push(`观察到一个好奴隶 ${girl} 应该有大乳房，因为强壮的战士喜欢有生育能力、乳房丰满的 ${girl} 回家繁殖。`);
			} else if (V.assistant.appearance === "businesswoman") {
				r.push(`让${hisA}的虚拟形象给${eventSlave.slaveName}一个令人不安的审视，仿佛${he}和${his}的胸部是资产负债表上的一项有趣的条目。`);
			} else if (V.assistant.appearance === "schoolgirl") {
				r.push(`将 ${hisA} 的虚拟形象弯下，以展示 ${hisA} 的胸部，然后摇晃 ${hisA} 的乳房，仿佛之前的意图还不够明显。`);
			} else if (V.assistant.appearance === "goddess") {
				r.push(`捧着 ${hisA} 自己丰满的乳房，告诉 ${eventSlave.slaveName} ${he} 应该感到高兴，因为更大的乳房是健康和生育能力的象征。`);
			} else if (V.assistant.appearance === "hypergoddess") {
				r.push(`按摩着 ${hisA} 自己起伏的乳房，并告诉 ${eventSlave.slaveName} ${he} 应该感到高兴，因为更大的乳房是健康和生育力的标志。`);
			} else if (V.assistant.appearance === "loli") {
				if (V.assistant.fsAppearance === "asset expansionist") {
					r.push(`正在用${hisA} oversized breasts under ${hisA} swimsuit 和告诉${eventSlave.slaveName} 丰满的胸部很棒。`);
				} else if (V.assistant.fsAppearance === "pastoralist") {
					r.push(`托着${hisA}那可怜的小乳粒，对${eventSlave.slaveName}说，如果${heA}处在${his}的境地，${heA}会非常乐意拥有丰满的胸部。`);
				} else if (V.assistant.fsAppearance === "transformation fetishist") {
					r.push(`正在和${hisA}玩荒谬的植入物，并告诉${eventSlave.slaveName}丰满是很好的，不过${he}看起来用大假气球当胸部会更好。`);
				} else {
					r.push(`托着${hisA}那根本不存在的乳房，对${eventSlave.slaveName}说，如果${heA}处在${his}的境地，${heA}会非常乐意拥有丰满的胸部。`);
				}
			} else if (V.assistant.appearance === "preggololi") {
				if (V.assistant.fsAppearance === "asset expansionist") {
					r.push(`正在用${hisA} oversized breasts under ${hisA} swimsuit 和告诉${eventSlave.slaveName} 丰满的胸部很棒。`);
				} else if (V.assistant.fsAppearance === "pastoralist") {
					r.push(`托着${hisA}那盈满乳汁的一对丰乳，对${eventSlave.slaveName}说，如果${heA}处在${his}的境地，${heA}会非常乐意拥有那样丰满的胸部。`);
				} else if (V.assistant.fsAppearance === "transformation fetishist") {
					r.push(`正在和${hisA}玩荒谬的植入物，并告诉${eventSlave.slaveName}丰满是很好的，不过${he}看起来用大假气球当胸部会更好。`);
				} else {
					r.push(`捧着${hisA}娇小的乳房，告诉${eventSlave.slaveName}，如果${heA}处在${his}的境地，${heA}会非常乐意拥有丰满的胸部。`);
				}
			} else if (V.assistant.appearance === "fairy") {
				r.push(`在${himA}面前徒劳地摸索着空气，仿佛那里有对想象中的胸部，并告诉${eventSlave.slaveName}，${his}那巨大的臀部对${himA}来说会是极好的蹦跳和玩耍的地方。`);
			} else if (V.assistant.appearance === "pregnant fairy") {
				r.push(`用 ${hisA} 的脚尖弹跳，以突出 ${hisA} 自己虽小但富有弹性的乳房，并向 ${eventSlave.slaveName} 眨了眨眼。`);
			} else if (V.assistant.appearance === "angel") {
				r.push(`大声琢磨着 ${eventSlave.slaveName} 能喂饱多少饥饿的孩子，又能在这个数字上再增加多少个。`);
			} else if (V.assistant.appearance === "cherub") {
				r.push(`对 ${eventSlave.slaveName} 的乳房做出抚摸的姿势。`);
			} else if (V.assistant.appearance === "incubus") {
				r.push(`一边狂躁地自慰，一边大声说出关于${eventSlave.slaveName}胸部的下流评论。`);
			} else if (V.assistant.appearance === "succubus") {
				if (V.assistant.fsAppearance === "asset expansionist") {
					r.push(`公开地抚摸 ${hisA} 自己巨大的乳房，同时评论你喜欢它们有多大。`);
				} else if (V.assistant.fsAppearance === "pastoralist") {
					r.push(`公然摸着${hisA}充满牛奶的四乳，同时评论说你爱它们又大又奶.`);
				} else if (V.assistant.fsAppearance === "transformation fetishist") {
					r.push(`公开揉捏${hisA}自己巨大的胸部气球，同时说着要用最大的植入物填满${eventSlave.slaveName}的话。`);
				} else {
					r.push(`挤压${hisA}的乳房并将它们来回摇晃，看着它们逐渐膨胀。`);
				}
			} else if (V.assistant.appearance === "imp") {
				r.push(`对 ${eventSlave.slaveName} 的乳头做出捏的动作，并假装拍打所有这些乳房的肉。`);
			} else if (V.assistant.appearance === "witch") {
				if (V.assistant.fsAppearance === "asset expansionist") {
					r.push(`施放一个咒语，使${hisA}的乳房膨胀到疯狂的比例。`);
				} else if (V.assistant.fsAppearance === "pastoralist") {
					r.push(`正在用${hisA}只手抚摸${hisA}许多胸部，这里捏一下乳头，那里揉一揉乳房。`);
				} else if (V.assistant.fsAppearance === "transformation fetishist") {
					r.push(`来回摆动${hisA}硕大而过度圆润的乳房。`);
				} else {
					r.push(`拉下 ${hisA} 连衣裙的上部，露出 ${hisA} 丰满的乳沟。`);
				}
			} else if (V.assistant.appearance === "ERROR_1606_APPEARANCE_FILE_CORRUPT") {
				r.push(`将${hisA}的手臂重塑为一对吸盘和多根针头，旨在向猎物注射生长促进剂，同时${heA}正缓慢向${eventSlave.slaveName}移动。`);
			} else {
				r.push(`娇声说${heA}很乐意。`);
			}
			r.push(`你与${him}详细讨论了${eventSlave.slaveName}的病情，并给${him}一个`);
			if (PC.skill.medicine >= 100) {
				r.push(`以多年全科实践练就的速度和准确度进行个人检查。`);
			} else {
				r.push(`thorough exam.`);
			}
			r.push(`完成这件事后，你向${V.assistant.name}提供了技术指导，对${eventSlave.slaveName}的用药方案做出小幅调整，旨在让${his}的<span class="lime">乳房稍微长得快一点。</span>效果微乎其微，但意思已经传达到了。${He}仍然不高兴被改造成大胸性奴，但${he}感到宽慰，因为这只是${his}对表达${his}对此不满的唯一惩罚。`);
			if (eventSlave.geneMods.NCS === 0) {
				eventSlave.boobs += 100;
			} else {
				eventSlave.boobs += 50;
			}
			r.toParagraph();
			return r.container();
		}

		function augment() {
			eventSlave.trust -= 5;
			eventSlave.lactation = 2;
			cashX(forceNeg(V.surgeryCost), "slaveSurgery", eventSlave);
			surgeryDamage(eventSlave, 10);
			return `你宣布你决心继续成长 ${his} breasts, and since ${he} 感觉自己像头奶牛，打算帮忙 ${him} fulfill ${his} image of ${himself}. ${He}'经验足够丰富，知道不该追问那意味着什么，只需 <span class="trust dec">fear the intent behind it.</span> ${He}'有理由担心，因为你把 ${him} to the remote surgery for an impromptu lactation implant installation. When ${he} comes to, ${he} immediately realizes ${his} breasts are larger than ever. As ${he} 将一只手分别覆在两团饱满的乳丘上，一声夹杂着释然与轻蔑的呻吟逸出 ${his} lips; 同时，一股浓稠的乳汁从 ${his} engorged breasts. ${He} 被狠狠地教训了一顿，明白了质疑你的意志会招致什么后果，这一教训 ${he} will be reminded of every time ${he} has to empty ${his} ever-swelling breasts of their excessive milk. As with all surgery <span class="health dec">${his} 健康受到了轻微影响。</span>`;
		}

		function boost() {
			const r = new SpacedTextAccumulator();
			r.push(`你宣布你决心继续成长 ${his} 乳房，并计划在未来几个月加快其生长速度。 ${He}'经验足够丰富，知道不该追问那意味着什么，只需 <span class="trust dec">fear the intent behind it.</span> ${He}'担心是对的，因为你很容易失去平衡。 ${him} off balance and to the ground; mounting ${his}`);
			if (eventSlave.mpreg === 1) {
				if (eventSlave.anus === 0) {
					r.push(`virgin`);
				} else {
					r.push(`exposed`);
				}
				r.push(`ass`);
			} else {
				if (eventSlave.vagina === 0) {
					r.push(`virgin`);
				} else {
					r.push(`exposed`);
				}
				r.push(`pussy`);
			}
			r.push(`当 ${he} 努力将 ${his} 肿胀的乳房从地板上抬起来时。`);
			if (eventSlave.mpreg === 1) {
				r.push(VCheck.Anal(eventSlave, 10));
			} else {
				r.push(VCheck.Vaginal(eventSlave, 10));
			}
			r.push(`${He}`);
			if (eventSlave.voice > 0) {
				r.push(`squeals`);
			} else {
				r.push(`rasps`);
			}
			r.push(`带着不满，你粗暴地将${him}顶撞向${his}胀大的乳房，直到你在${his}的孕育之穴深处射精。你回到书桌前，留下${him}对着${his}不受欢迎的胸部抽泣，而精液从${his}被蹂躏处积聚流出。`);
			if (eventSlave.mpreg === 1) {
				r.push(`臀部。`);
			} else {
				r.push(`小穴。`);
			}
			r.push(`${He}现在完全明白你的意思了，每当你在${him}脆弱的时候逮住${him}，或${him}抱怨${his}的胸部时，<span class="devotion inc">便让你</span>随意摆弄${his}的身体。`);
			if (tryKnockMeUp(eventSlave, 100, 2, V.PC) && fertKnown(eventSlave)) {
				r.push(`到本周末，扫描显示你的种子已经扎根。; <span class="lime">${he}'s pregnant.</span> 随着 ${his} breasts grow to feed ${his} coming child, ${he} will likely be too distracted by ${his} 隆起的腹部抱怨着增加的体重。`);
			}
			eventSlave.trust -= 5;
			eventSlave.devotion += 5;
			r.toParagraph();
			return r.container();
		}

		function virginityWarning() {
			if (eventSlave.vagina === 0) {
				return `此选项将夺走${his}的童贞`;
			} else if (eventSlave.anus === 0 && eventSlave.mpreg === 1) {
				return `此选项将剥夺 ${his} 的肛门处女膜`;
			}
		}

		function praise() {
			const r = new SpacedTextAccumulator();
			r.push(`你决定安抚${him}，让${him}坐在你的腿上`);
			if (PC.belly >= 100000) {
				r.push(`as best ${he} can`);
			}
			r.addToLast(`.`);
			if (eventSlave.height > 185) {
				r.push(`${He}是个高大的${girl}，很难挤进去，但你还是把${him}安置在那儿，享受着这种荒诞。`);
			} else if (eventSlave.bellyPreg >= 1500) {
				r.push(`在这个姿势下，${His} 的怀孕对你来说非常明显，而 ${he} 也对此相当清楚。`);
			} else if (eventSlave.butt > 3) {
				r.push(`${His} 又大又软的屁股坐在你大腿上很舒服。`);
			} else {
				r.push(`${He}有些犹豫，但还是服从了。`);
			}
			r.push(`将${him}向后拉，抵着你的`);
			if (PC.belly > 1500) {
				r.push(`pregnant belly,`);
			} else if (PC.boobs >= 300) {
				r.push(`own bosom,`);
			} else if (PC.title === 0) {
				r.push(`flat chest,`);
			} else {
				r.push(`muscular chest,`);
			}
			r.push(`你伸手环到${him}身前，接手了托住乳房的责任。你一时没有说话，只是掂量着${his}沉甸甸的乳房，轻轻左右摇晃。等${him}习惯了这温柔的对待后，你告诉${him}，你是${his}主人，而且你觉得大胸非常迷人。你告诉${him}，你明白它们有时会不舒服，但你期望${him}能毫无怨言地忍受。生得漂亮并不容易，但当一个漂亮的奴隶总比当一个相貌平平的奴隶容易些。最后这一点触动了${him}，${he}似乎<span class="trust inc">从中得到了鼓舞，觉得你是在改善${him}，</span>至少从你的角度看来是这样。毕竟，${he}正坐在`);
			if (PC.dick !== 0) {
				r.push(`你硬挺的阴茎，${he}肯定能感觉到`);
			} else {
				r.push(`你的热乎的阴道，这 ${he} 可能能察觉到`);
			}
			r.push(`隔着你的衣服。${He} 明白，让 ${his} ${getWrittenTitle(eventSlave)} 享受抚摸 ${his} 的乳房会对 ${him} 有利。`);
			eventSlave.trust += 5;
			if (eventSlave.lactation > 0) {
				eventSlave.lactationDuration = 2;
				eventSlave.boobs -= eventSlave.boobsMilk;
				eventSlave.boobsMilk = 0;
			} else {
				r.push(induceLactation(eventSlave, 3));
			}
			r.toParagraph();
			return r.container();
		}

		function punishment() {
			const r = new SpacedTextAccumulator();
			r.push(`你宣布你决心继续让 ${his} 的乳房长大，而它们需要被拉伸以适应这种增长。这番话荒谬至极，但 ${he} 经验丰富，知道不该质疑，也知道 <span class="trust dec">应该害怕。</span> ${He} 害怕是有道理的。你用 ${his} 固定住 ${him}，把 ${hands} 举到 ${his} 头顶上方，借助安装在办公室墙壁高处的腕铐来达到这个目的。然后你`);
			if (eventSlave.nipples === "inverted") {
				r.push(`残忍地将${his}倒置的乳头挤出来，`);
			}
			if (eventSlave.piercing.nipple.weight === 0) {
				r.push(`给每一个装上夹子`);
				if (eventSlave.nipples === "inverted") {
					r.push(`她们。`);
				} else {
					r.push(`${his} nipples.`);
				}
				r.push(`夹子还不疼，暂时不疼，但它们非常牢固，${him}立刻明白了原因。`);
			} else if (eventSlave.piercing.nipple.weight === 1) {
				r.push(`移除 ${his} 个乳头穿刺，逐个替换为大环。然后你逐一拉扯每个环，确保它们能够承受较大的拉力。`);
			} else {
				r.push(`给每个 ${his}乳头环拉一拉，确保它准备好承受一些猛烈的拉扯。`);
			}
			r.push(`你在每只上面挂了一个重物，引来一声痛苦的呻吟。${eventSlave.slaveName} 挣扎着对抗将 ${his} ${hands} 高高吊起的束缚，拼命想找一个舒服的站姿，但那是不可能的，动作让 ${his} 的乳房摇晃起来，使拉扯 ${his} 乳头的重物更加难受。`);
			switch (eventSlave.boobShape) {
				case "perky":
					r.push(`${His} 隆起的胸部努力保持尖挺的形状，尽管受到拉扯。`);
					break;
				case "spherical":
					r.push(`${His} 的植入物填充的乳房在被拉扯时仍能保持圆润的形状。`);
					break;
				case "downward-facing":
					r.push(`覆盖着 ${his} 向下朝向的乳房的乳头被拉得更靠近地面。`);
					break;
				case "torpedo-shaped":
					r.push(`${His} 鱼雷足够长，使得重量离 ${his} 胸部很远，从而能够将 ${his} 乳头拉得很远。`);
					break;
				case "wide-set":
					r.push(`${His} 宽大的乳房这次被拉在一起，乳头被向下拉扯。`);
					break;
				case "saggy":
					r.push(`${His} 贫穷、松弛的胸部导致 ${his} 真实的麻烦，让重量拉扯着 ${his} 乳头向下移动了不少。`);
					break;
				default:
					r.push(`${His} 沉重的乳房让重物把 ${his} 的乳头向下拉扯，直指地面。`);
			}
			r.push(`${he} 第一次尝试乞讨时，你给每只乳房再加一个重物，这让 ${him} 彻底崩溃，放声大哭。你把 ${him} 留在那里一会儿，让任何走进办公室的人都能看到 ${eventSlave.slaveName} 一会儿抽泣，试图忍住不哭，因为一哭就会晃动 ${his} 的乳房，然后又因为 ${his} 的乳房疼痛而再次抽泣。`);
			eventSlave.trust -= 5;
			r.toParagraph();
			return r.container();
		}
	}
};
