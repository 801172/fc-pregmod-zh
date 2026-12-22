// cSpell:ignore misbuttoned, Bucuresti, bursht

/** Description of your personal assistant.
 * @returns {string}
 */
globalThis.PersonalAssistantAppearance = function() {
	const {
		HeA, HisA, SisterA,
		heA, hisA, himA, girlA, himselfA, womanA, sisterA, loliA
	} = getPronouns(assistant.pronouns().main).appendSuffix('一个');

	const {
		HeM, HisM,
		heM, hisM, himM, girlM, himselfM, womanM, sisterM, wifeM, daughterM, loliM
	} = (V.assistant.market) ? getPronouns(assistant.pronouns().market).appendSuffix('M') : getPronouns(assistant.pronouns().main).appendSuffix('M'); // TODO: not sure how to set this is market is not defined, using main as fallback for now for testing.

	function assistantRace() {
		if (FutureSocieties.isActive('FSSupremacist') && V.assistant.fsAppearance !== "subjugationist") {
			return V.arcologies[0].FSSupremacistRace;
		} else if (V.assistant.fsAppearance === "subjugationist") {
			return V.arcologies[0].FSSubjugationistRace;
		}
		return '';
	}

	function assistantRaceSkin(def) {
		const race = assistantRace();
		if (race) {
			return randomRaceSkin(race);
		}
		return def;
	}

	const {
		hisU, himU, himselfU, girlU
	} = getNonlocalPronouns(V.seeDicks).appendSuffix('U');
	const masturbationAllowed = getSlaves().some((s) => s.rules.release.masturbation === 1) ? 1 : 0;
	const paSeed = random(1, 8);
	const r = [];
	switch (V.assistant.appearance) {
		case "monstergirl":
			r.push(`${HeA}是个可爱的小${assistantRace()}怪物${girlA}，有着${assistantRaceSkin("pale")}色的皮肤，丰满的乳房，绿色的触手代替了头发，还有两个阴茎。${HisA}的眼睛又大又富有表现力，出人意料地显得天真无邪。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的可辨认的小形象跪在${hisU}的膝盖上，面前是${himA}，正忙着吸吮${hisA}的其中一个阴茎。这个奴隶一定是在厨房里，从那些阴茎形状的食物分配器中获取食物。你看着，这个怪物${girlA}大量地达到了高潮，${hisA}的触手头发轻抚着${hisA}自己的乳房。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小型形象正跪在${hisU}面前，${himA}的双${hisA}正插进${hisU}的屁股里。这个奴隶一定正在从一个假阴茎分配器里接收${hisU}的药物。当你看着时，那个怪物${girlA}抬头看着你，眨了眨眼，然后恶意地加快了${hisA}的速度，让奴隶的形象痛苦地皱起了脸。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA}正在手动刺激一个你奴隶的可辨认的小型形象。这个奴隶一定正在使用别墅里众多的振动器之一。那个怪物${girlA}也在照顾${himselfA}，用${hisA}自己的触手毛发轻捏着${hisA}的乳头。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The monster ${girlA}戴着小听诊器，正在听奴隶呼吸; the slave must be getting a checkup. The monster ${girlA} is restraining ${himselfA} for once, and ${hisA} 的头发甚至还在安抚地拍着奴隶的头。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`那个怪物${girlA}正骑在一个你安保无人机的小型形象上。${HeA}显然享受着无人机在空中悬浮时的震动。当${heA}看到你在看${himA}时，${heA}咯咯地笑着说："什么？我喜欢他！他在入侵期间表现得非常好，而且他还很可爱！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`怪物${girlA}正把两根${hisA}阴茎都插进一个能认出是你某名奴隶的小型模拟体里，并用手持摄像机以狂野纪实风格拍摄这一过程。那名奴隶一定正在使用顶层公寓里众多振动器中的一个，而${V.assistant.name}显然正把它的信号画面做成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那非常像人类的化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们愉快地闲聊着，而${girlM}似乎完全没有注意到${heM}正在与一个赤裸的怪物${girlA}交谈，那怪物有两根勃起的阴茎。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name} 正按着可怜的 ${girlM} ，以便 ${heA} 可以从后面偷袭 ${himM} 。你看着，${V.assistant.name} 从市场助理的虚拟形象的阴道里抽出 ${hisA} 的阴茎，塞进 ${hisM} 的肛门，和 ${hisA} 的其他阴茎一起，引来了惊恐的哀求，然后是疲惫的抽泣。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`他们公开地进行着性交，市场助理的化身贪婪地骑在 ${hisM} 巨大的兄弟身上。${HeM} 明显享受着 ${hisM} ${sisterA} 的阴茎插入 ${hisM} 的洞穴的感觉。`);
				} else {
					r.push(`他们依偎在一起。当他们接吻时，${V.assistant.name}的触手头发温柔地托着${hisA}恋人的头。市场助理的虚拟形象用双手为${V.assistant.name}的阴茎进行手动释放。`);
				}
			} else {
				r.push(`${HeA}正盘腿坐着，抬头看着你，等待指示。与此同时，${heA}正轻柔地自慰，每只手都握着一个阴茎，而${hisA}的头发则在自身上扭动着。`);
			}
			break;
		case "shemale":
			r.push(`${HeA} 是一个可爱的小 ${assistantRace()} 女人，有着漂白的金发，${assistantRaceSkin("tanned")} 的皮肤，巨大的嘴唇和荒谬的大胸。${HisA} 的阴茎在松弛时会垂到 ${hisA} 的膝盖下方。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`你的一名奴隶的一个一眼就能认出的迷你形象正趴在一根 ${hisU} knees in front of ${himA}, gagging on ${hisA} enormous dick. The slave must be down in the kitchen, getting a meal out of the phallic food dispensers. As you watch, the shemale orgasms; ${heA} notices you watching ${himA}, and blows you a wet kiss.`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小型形象跪在${hisU}面前，${himA}的膝盖上，发出呜咽声，承受着${hisA}巨大的阴茎。这个奴隶一定是从其中一个假阴茎分配器那里接收了${hisU}药物。当你看着时，这个跨性别者抬头看着你，眨了眨眼，每次推入后开始抽出，${hisA}的阴茎每次离开奴隶的肛门时都会发出啪啪的响声。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA} 正在给一个你奴隶中明显可辨认的小代表口交。这个奴隶一定正在使用别墅中众多振动器中的一个。变性人也在照顾 ${himselfA}，一只手正在为 ${himselfA} 手淫，另一只手则在玩弄 ${hisA} 的肛门。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小巧形象正躺着，${hisU} 的头靠在 ${hisA} 的腿上。那个双性人戴着一个小听诊器，正在听奴隶呼吸；奴隶一定是在接受检查。这个双性人难得地安抚着 ${himselfA}，轻拍奴隶的头，柔声安慰。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}'s masturbating as ${heA} takes it up the ass from a representation of one of your security drones, which appears to have a little dildo mounted in place of one of its gun assemblies. When ${heA} sees you looking at ${himA}, ${heA} giggles and says, "What? I like him! 他在入侵期间表现得非常好。"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`那个人妖正从后面猛干一个能认出是你某位奴隶的小小形象，并用手持摄像机以纪实风格拍摄这场动作。那名奴隶一定正在使用顶层公寓众多振动器中的一个，而${V.assistant.name}显然正把它的画面变成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理自己的人妖化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`她们互相手淫，因为这对这些淫荡的小 Shemale 来说，已经是接近纯洁友谊的亲密行为。她们天真地聊天，仿佛她们并没有在公开地互相手淫。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}正在把可怜的婊子上下颠簸在${hisA}的阴茎上，市场助理那软弱无力的阴茎在${V.assistant.name}肛交${himM}时来回摆动。当你看着时，${V.assistant.name}伸手去捏了捏市场助理那柔软的睾丸，表现出一种占有欲。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`他们被锁在一个紧密、完美对称的乱伦69姿势中，他们的怪物般的阴茎都深插进彼此的`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}'s`);
					} else {
						r.push(`sibling's`);
					}
					r.push(`嘴巴。他们同时达到高潮，贪婪地吞咽着彼此的精液。`);
				} else {
					r.push(`他们以传教士姿势进行，深情地接吻。接受性行为的人在他们之间有${hisM}巨大的阴茎，其头部被他们四个假乳房夹住。你看着，${heM}达到高潮，将精液溅在他们的脸上。`);
				}
			} else {
				r.push(`${HeA}正盘腿坐着，弯下腰去吸${himselfA}的生殖器，同时抬头看着你。当${heA}看到你的注意力时，${heA}让${hisA}的生殖器从${hisA}的口中脱离出来，停顿片刻，看看你是否给${himA}什么指示，然后又继续自动为${himA}口交。`);
			}
			break;
		case "amazon":
			r.push(`${HeA} 是个可爱的小${assistantRace()}亚马逊女战士`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`拥有一头长长的秀发、部落纹身、撕裂的腹肌和骨制首饰。${HeA} 的胸部比任何通过撕裂训练来维持胸部的人的自然胸部都要大。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的可辨认的小型形象正跪在${hisU}面前，跪在${himA}面前，吃着${himA}。这个奴隶一定在厨房里，从食物分配器中取出一顿饭。当你看着的时候，亚马逊人达到了高潮，发出一声女性的小野蛮人般的尖叫。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`你的一名奴隶的可辨认小化身正${hisU}双膝跪在${himA}面前，任由那位亚马逊女战士用两根手指玩弄${hisU}的肛门。这名奴隶一定是从某个假阳具分配器那里摄入了${hisU}药物。就在你注视时，亚马逊女战士抬头望向你，眨了眨眼，然后把${hisA}整只手硬塞进挣扎的奴隶的屁股里。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA} 正在 ${hisA} 的膝上拿着一个你奴隶的小型代表，给 ${himU} 一个强有力的 手淫。这个奴隶一定是在使用 顶层公寓 的许多振动器之一。奴隶达到高潮后瘫倒，精疲力尽。`);
			} else if (paSeed === 4) {
				r.push(`一个可辨认的、代表你某位奴隶的小小影像正躺着，${hisU}的头枕在${hisA}的腿上。那位亚马逊女战士正在戳弄${himU}；那名奴隶一定是在接受检查。结束后，亚马逊女战士给${himU}做了一次有力的按摩，让那名奴隶如释重负地呻吟起来。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正倚靠在一个你安保无人机的模型上。每隔一会儿，${heA}就会亲热地与它搏斗。当${heA}看到你在看${himA}时，${heA}跳到了无人机上，把${hisA}的拳头放在${hisA}的臀部上，说："什么？我喜欢他！他在入侵期间表现得非常好，而且他还很可爱！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`那位亚马逊女战士把${hisA}的手伸进一个可辨认出的、代表你某位奴隶的小玩偶里，并用手持摄像机以纪实风格拍摄这一过程。那个奴隶一定在使用顶层公寓众多振动器中的一个，而${V.assistant.name}显然正把这段画面做成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理的部落${womanM}化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们友好地聊着天，${V.assistant.name}伸了个懒腰，市场助理的化身在${hisM}的手指上做着复杂的计算。${V.assistant.name}在讲一个很长的故事，市场助理和善地听着。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}正在从后面拖着${hisA}的部落奴隶。这在技术上算是一种tribbing，因为${heA}所做的只是将${hisA}的屁股磨蹭在市场助理的身上，但可怜的小部落${womanM}仍然被狠狠地fuck了。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`${V.assistant.name} 正在从 ${hisA} ${sisterM} 那里得到一些手动刺激，${hisM} 正饶有兴趣地看着 ${heM} 滑动 ${hisM} 整只手进出自 ${V.assistant.name} 的阴道。`);
				} else {
					r.push(`他们正以传教士体位行事，深深接吻。严格来说他们是在磨镜，但${V.assistant.name}肌肉发达的身体和tribes${womanM}的${wifeM}ly身形，让这看起来非常纯粹而传统。`);
				}
			} else {
				r.push(`${HeA}正在做俯卧撑，每做一个动作都会抬头看你，看看你是否需要${himA}。当${heA}注意到你在关注他时，${heA}用力一撑，弹到了站立的位置。看到你只是在看，${heA}眨了眨眼，秀了下肌肉，然后又重新趴下做仰卧起坐。`);
			}
			break;
		case "businesswoman":
			r.push(`${HeA} 是个可爱的小${assistantRace()}商业${womanA}`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`穿着得体的西装，用筷子将 ${hisA} 的银发挽成发髻。${HisA} 的衣着保守，却遮不住 ${hisA} 丰满的曲线。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`你那名奴隶的一个可辨认的小小影像，正把${hisU}头埋在${hisA}的裙前，舔弄着${himA}。那名奴隶一定在楼下厨房，正从食物分配器里取餐。那个做生意的${womanA}注意到你在看，眨了眨眼，一只手带着占有欲地抚过奴隶的头发。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小代表正跪在${hisU}面前，而${himA}的生意${womanA}正在用一条大皮带套在可怜奴隶的屁股上。这个奴隶一定是从其中一个假阴茎分配器那里收到了${hisU}药物。生意${womanA}注意到你在看${himA}，朝你愉快地挥了挥手，完全无视奴隶的痛苦。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA}正在用一个 strapon 与一个你奴隶的明显代表进行性交，而奴隶显然很享受。奴隶很可能在使用顶层公寓的众多振动器之一。${HeA}看到你在看，便在奴隶耳边低声说了些什么；奴隶抬头看你，脸红了。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The business${womanA} 戴着小听诊器，正在听奴隶呼吸; the slave must be getting a checkup. The business${womanA} is taking notes on a tablet; ${heA} nods in satisfaction.`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正端庄地坐在你一个安保无人机的代表旁边，正在用一个小平板电脑工作。时不时地，${heA}会伸手温柔地抚摸无人机的上半身装甲。当${heA}看到你在看${himA}时，${heA}脸红了，说："我喜欢这个。他在入侵期间表现得非常好。而且他真帅！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA} 正用穿戴式假阳具干着一个能认出是你某位奴隶的小巧替身，并用手持摄像机以纪实风格拍摄这一幕。那个奴隶一定正在使用顶层公寓里众多振动器中的一个，而 ${V.assistant.name} 显然正把它的画面变成色情片。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理自己的干练商务化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`她们醉醺醺地喝着马提尼闲聊八卦，高跟鞋踢到一旁，外套也解开了扣子。她们互相讲述着白天的见闻，嘲笑你那些奴隶的挣扎。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}正在不知羞耻地骚扰办公室实习生。市场助理看起来像是${heM}正试图完成工作，但那个性攻击性十足的熟女化身站在${himM}身后，一只手伸进市场助理的裙子里，另一只手伸进${hisM}的衬衫里。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`${V.assistant.name}正在从${hisA}${daughterM}那里接受口交，这些赤裸的女商人被她们丢弃的办公室服装包围着。当你看着时，${V.assistant.name}尖叫着喊出${hisA}${daughterM}的名字，双手紧紧抓住${hisM}的头。`);
				} else {
					r.push(`她们正以一种出奇少女的方式亲热，迟疑地互相亲吻，胸脯贴在一起。看到你在旁观时她们脸红了，但${V.assistant.name}正悄悄把手伸进市场助理化身的裙子里。`);
				}
			} else {
				r.push(`${HeA}正坐在自己${hisA}的小桌旁工作。${HeA}抬头看你，发现你在看${himA}，便朝你露出自信而洁白的微笑，然后又回到${hisA}的工作中。`);
			}
			break;
		case "goddess":
			r.push(`${HeA} 是个可爱的小${assistantRace()}生育女神，`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`拥有肿胀的臀部和乳房以及一个大而怀孕的腹部。 ${HeA} 除了头上戴着一顶花冠外， ${hisA} 的矜持仅由 ${hisA} 流动的头发保护。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的小型可识别形象正在吸吮${hisA}的乳汁。这个奴隶一定是在厨房里，从食物分配器中获取一顿饭。女神注意到你在看，微笑着，${heA}将奴隶抱到${hisA}丰腴的乳房上。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小型形象正趴在${hisA}的腿上，任由女神缓慢但坚定地将${hisA}的手一点点伸入奴隶的臀部。奴隶一定是从其中一个假阴茎分配器那里收到了${hisU}的药物。奴隶在压力下扭动着，女神开始抚摸${hisU}的背部以安抚${himU}。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA}正与一个你奴隶的小代表进行性行为，深情地亲吻着，并将${himU}紧紧拉向${hisA}柔软的胸部。奴隶似乎正在使用别墅中的一个振动器。${HeA}看到你在看，便往后躺得更靠后一些，将奴隶平衡在${hisA}的肚子上，然后伸手更仔细地抚摸着。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The goddess is checking the slave's temperature with the back of ${hisA} 手，脸上带着关切而温柔的神情 ${hisA} face; 奴隶一定是在接受检查。 ${HeA} 轻轻地检查奴隶的颈部和胸部，看是否有任何不适的迹象。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正与一个你安保无人机的代表嬉戏，将它抱在怀中，贴着${hisA}隆起的腹部。当${heA}看到你注视着${himA}时，${heA}轻抚着其中一根枪管，说："什么？我喜欢他！他在入侵期间保护我们时非常勇敢。而且，他还很可爱！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正在抚摸并哺乳一个明显可辨认的你奴隶的小代表，而且她正用手持摄像机以gonzo风格拍摄这一幕。这个奴隶一定正在使用顶层公寓里的众多振动器之一，而你的私人助理显然将摄像机的影像转为了色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA} 由你市场助手的半神化身陪同。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们挽着手臂坐在一起，彼此微妙不同的光芒从你桌面上的位置投下影子。他们的交谈存在于代码层面而非言语，只能通过各自灵光轻微的闪烁察觉。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}对初级化身施放了一个咒语，你看着市场助理的化身从抗拒突然转变为对${V.assistant.name}怀孕的阴道强烈的渴望。${V.assistant.name}对突然的口腔攻击发出强大的笑声。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`今天她们俩的孕肚都格外明显，正轻柔地互相摩擦下体，双腿交缠，躯干彼此向后仰开。两人都满足地抚摸着自己的肚子，感受着她们的`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}'s`);
					} else {
						r.push(`sibling's`);
					}
					r.push(`贴合彼此身体的温度。`);
				} else {
					r.push(`她们正在天伦之乐，深情地亲吻，温柔地抚摸彼此。她们不知为何让互相手淫看起来像是一种神圣的仪式，偶尔还会停下亲吻，深情地注视彼此的眼睛。`);
				}
			} else {
				r.push(`${HeA}靠在一边，用另一边闲适地抚摸着${hisA}隆起的腹部，${hisA}脸上带着沉思的表情。当${heA}注意到你的目光时，${heA}平静地微笑，坐直了身子，${hisA}的手放在${hisA}丰满的乳房上。`);
			}
			break;
		case "schoolgirl":
			r.push(`${HeA} 是个可爱的小${assistantRace()}学校${girlA}`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`穿着格子裙和白衬衫。 ${HisA} 的乳房紧贴着布料，而 ${hisA} 的裙子足够短，能露出一点臀部。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的可辨认的小代表，${hisU}的头正从${hisA}裙子的前面探出来，正在吃${himA}。这个奴隶一定是在厨房，从食物分配器里取餐。当你看着时，学校${girlA}达到了高潮，当${heA}注意到你在看时，${girlA}羞愧地满脸通红。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小型形象正跪在${hisU}面前，跪在${himA}面前，让学校的${girlA}轻轻将两根手指插进并抽出${hisU}的屁股。这个奴隶一定正在从其中一个假阴茎分配器中接受${hisU}的药物。当你观看时，学校的${girlA}注意到你在看${himA}，脸红了，转过头去，并开始更加努力地工作。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA}正与你的一名奴隶的一个可辨认的小型化身发生性关系，亲吻${himU}并偶尔咯咯笑。那个奴隶一定正在使用顶层公寓里众多振动器中的一个。${HeA}看到你在观看，脸红了，但随后稍微挪动了一下，好让你看得更清楚。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The school${girlA} 戴着小听诊器，正在听奴隶呼吸; the slave must be getting a checkup. The school${girlA} is patting the ${girlU}'s head reassuringly.`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}'正在你的一架安保无人机的图像上印下一个湿吻; ${heA} pats it lovingly and manages to press quite a bit of boob against the side of one of its gun assemblies. When ${heA} sees you looking at ${himA}, ${heA} giggles and says, "What? I like him! He did really well during the invasion. And he's cute!"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正让一个能认出是你某位奴隶的娇小替身为其口交，并用手持摄像机以纪实风格拍摄这一过程。那名奴隶一定在用顶层公寓里众多振动器中的一个，而${V.assistant.name}显然正把画面变成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你市场助理那个书呆子气的学校${girlM}头像。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们并排坐着，似乎在一起做作业。市场助理的作业看起来像复杂的数学题，而${V.assistant.name}则在翻看奴隶的淫秽图片，不过似乎是出于某种更高尚的目的。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}穿着 strapon，正在欺负${hisA}学校${girlM}征服者的阴道。市场助理的化身在你观看时大声地达到高潮，然后双手捂住${hisM}的嘴，哭着，不愿给${V.assistant.name}带来满足感。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`他们互相做着鬼脸，咯咯地笑着，但当你看着他们时，这迅速退化成笨拙的接吻、互相抚摸对方的乳房，最后变成热情的摩擦。`);
				} else {
					r.push(`${V.assistant.name}正在为市场助理的化身口交，从戴着眼镜的${girlM}的喘息声来看，${V.assistant.name}做得相当不错。${V.assistant.name}完事后向后靠去，擦了擦${hisA}的嘴，咧嘴一笑，而${hisA}的情人则俯身过来回敬。`);
				}
			} else {
				r.push(`${HeA} 正专注地看着你，等待能帮上忙的机会。当 ${heA} 看到你的目光时，${heA} 满怀希望地微笑，稍稍挺起 ${hisA} 胸膛，左右转身展示自己。`);
			}
			break;
		case "hypergoddess":
			r.push(`${HeA}是个可爱的"小"${assistantRace()}生育女神，有着异常宽大的臀部，巨大的乳白色的乳房，以及一个能装满整个房间的肚子。${HisA}的胃部因${hisA}数百个住户而鼓胀并扭动，同时${hisA}两侧的乳房也因乳汁充盈而膨胀。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`${HeA}的裸体除了头戴一顶花冠外，${hisA}的羞耻仅由${hisA}巨大的肚子保护。偶尔会有液体从${hisA}的裆部流下，伴随着一个健康的婴儿。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的小型形象正在吮吸着${hisA}的乳头，${hisU}的腹部因乳汁而鼓胀。奴隶一定是在厨房里，正从食物分配器中获取餐食。女神注意到你在看着，微笑着，用${heA}将肿胀的奴隶抱到${hisA}的滋养乳房上。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小型形象正趴在${hisA}的腿上，任由女神缓慢但坚定地将${hisA}的手一点点伸入奴隶的臀部。奴隶一定是从其中一个假阴茎分配器那里收到了${hisU}的药物。奴隶在压力下扭动着，女神开始抚摸${hisU}的背部以安抚${himU}。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA}正与一个你奴隶的小代表进行性行为，深情地亲吻着，并将${himU}紧紧拉向${hisA}柔软的胸部。奴隶似乎正在使用别墅中的一个振动器。${HeA}看到你在看，便往后躺得更靠后一些，将奴隶平衡在${hisA}的肚子上，然后伸手更仔细地抚摸着。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The goddess is checking the slave's temperature with the back of ${hisA} 手，脸上带着关切而温柔的神情 ${hisA} face; 奴隶一定是在接受检查。 ${HeA} 轻轻地检查奴隶的颈部和胸部，看是否有任何不适的迹象。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正和一个你安保无人机的代表嬉戏，将它紧紧地抱在${hisA}巨大的孕肚上。当${heA}看到你注视着${himA}时，${heA}抚摸了其中一个无人机的枪管并说："什么？我喜欢他！他在入侵期间保护我们时非常勇敢。而且，他还很可爱！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正在抚摸并哺乳一个明显可辨认的你奴隶的小代表，而且她正用手持摄像机以gonzo风格拍摄这一幕。这个奴隶一定正在使用顶层公寓里的众多振动器之一，而你的私人助理显然将摄像机的影像转为了色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA} 由你市场助手的半神化身陪同。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们挽着手臂坐在一起，彼此微妙不同的光芒从你桌面上的位置投下影子。他们的交谈存在于代码层面而非言语，只能通过各自灵光轻微的闪烁察觉。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}在你注视下对初级化身施放了一个咒语。市场助理的化身平坦的腹部咕噜了一下，随后迅速膨胀，直到将这个不幸的半神女压倒在地。${V.assistant.name}蹒跚着走向${hisA}被束缚的伴侣，并将${hisA}怀孕的阴蒂压在${hisM}脸上。${V.assistant.name}对${hisA}爆开的玩具施加的强制性口交攻击发出强大的笑声。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`${V.assistant.name} 今天特别怀孕，正温柔地与 ${hisA} 腹部平坦的 ${sisterM} 神仙进行着亲密的互动。当他们接近同时达到高潮时，${V.assistant.name} 开始迅速将婴儿转移到 ${hisA} ${sisterM} 的子宫中，一边 giggling（咯咯笑）一边看着 ${hisA} 不幸的 ${sisterM} 越来越明显地怀孕。当 ${heA} 完成后，${V.assistant.name}，两人中较小的那个`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}s,`);
					} else {
						r.push(`siblings,`);
					}
					r.push(`帮助${hisA}多产的姐妹来到${hisM}脚边，进入${hisA}张开的怀抱。`);
				} else {
					r.push(`她们正在天伦之乐，深情地亲吻，温柔地抚摸彼此。她们不知为何让互相手淫看起来像是一种神圣的仪式，偶尔还会停下亲吻，深情地注视彼此的眼睛。`);
				}
			} else {
				r.push(`${HeA} 一只手靠在一边，另一只手闲适地抚摸着 ${hisA} 庞大的腹部，${hisA} 的脸上带着沉思的表情。当 ${heA} 看到你的目光时，${heA} 安静地微笑着坐直了身子，${hisA} 的手放在 ${hisA} 滴着乳汁的乳房上。`);
			}
			break;
		case "loli":
			r.push(`${HeA} 是个可爱的小${assistantRace()}`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`${girlA} 穿着短裤和白衬衫。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的小型代表模型正把 ${hisU} 的头放在 ${hisA} 的腿之间，正在吃 ${himA}。这个奴隶一定是在厨房，从食物分配器中获取一顿饭。当你看着时，这个小 ${girlA} 达到了高潮，当 ${heA} 注意到你在看时，它脸红得厉害。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小代表正跪在${hisU}的膝盖上，面对${himA}，让年轻的${girlA}轻轻将两根手指插进${hisU}的屁股里。这个奴隶一定是从其中一个假阴茎分配器那里得到了${hisU}的药物。你看着，那个小${girlA}注意到你在看着${himA}，脸红了，转过脸去，开始更加努力地工作。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA}正与你的一名奴隶的一个可辨认的小型化身发生性关系，亲吻${himU}并偶尔咯咯笑。那个奴隶一定正在使用顶层公寓里众多振动器中的一个。${HeA}看到你在观看，脸红了，但随后稍微挪动了一下，好让你看得更清楚。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The little ${girlA} 戴着玩具听诊器，正在听奴隶的呼吸声; the slave must be getting a checkup. The little ${girlA} is patting the ${girlU}'s head reassuringly.`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}'正在你的一架安保无人机的图像上印下一个湿吻; ${heA} hugs it lovingly and tightly. When ${heA} sees you looking at ${himA}, ${heA} giggles and says, "What? I like him! He did really well during the invasion. And he's cute!"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正接受着以你一名奴隶为原型的可辨认小化身的口交，并用一台手持摄像机以纪实风格拍摄这一过程。那名奴隶肯定在使用顶层公寓里众多振动棒之一，而你的私人助理显然正将它的信号流制作成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那胖乎乎的${loliM}化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`她们面对面坐着，快速玩着拍手游戏。她们的交流存在于代码层面而非言语，只有双手相触时轻微的闪烁才能察觉。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}用${hisA}丰满的玩伴压在${hisA}的屁股下，正在检查${hisA}的${loliM}征服者的小阴唇。市场助理的化身在${V.assistant.name}的手指探索${hisM}紧致的通道时发出呻吟，然后双手捂住${hisM}的嘴，小声哭着，不愿给${V.assistant.name}带来满足感。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`他们在互相玩医生游戏。${V.assistant.name}目前正在检查${hisA}的${sisterM}的阴道，确保一切正常。一旦${heA}完成检查，${heA}就会陈述${hisA}的诊断结果和所需的治疗方案。${HeA}弯下腰，面对${hisA}的${sisterM}，开始施用${hisA}的"治疗"。`);
				} else {
					r.push(`他们正在彼此玩着一场肮脏的扮演游戏——所谓的“家”，正是你的顶层公寓。${V.assistant.name}假扮成你，而${hisA}的朋友则扮演着${V.assistant.name}的角色。此刻，他们正激烈地争论着该如何最有效地安排奴隶宿舍里的床铺，那些床铺将被用来容纳那些被剥削、被羞辱的身体，每一张床都可能成为他们受尽折磨的囚笼。`);
				}
			} else {
				r.push(`${HeA}正专注地看着你，等着帮上忙的机会。当${heA}对上你的目光时，${heA}羞涩地笑了笑，移开视线，随后又回望向你。`);
			}
			break;
		case "preggololi":
			r.push(`${HeA}是个可爱的${assistantRace()} ${girlA}，挺着大大的孕肚`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`肚子，穿着短裤和一件白衬衫，衬衫被${hisA}隆起的腹部撑得往上卷。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的小型代表性形象，${hisU}的头在${hisA}怀孕的腹部下，正在吃${himA}出来。这个奴隶一定是在厨房，从食物分配器里取餐。你看着，这个小${girlA}达到了高潮，当${heA}注意到你在看时，她羞愧地满脸通红。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小代表正跪在${hisU}的膝盖上，面对${himA}，让年轻的${girlA}轻轻将两根手指插进${hisU}的屁股里。这个奴隶一定是从其中一个假阴茎分配器那里得到了${hisU}的药物。你看着，那个小${girlA}注意到你在看着${himA}，脸红了，转过脸去，开始更加努力地工作。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA}正与你的一名奴隶的一个可辨认的小型化身发生性关系，亲吻${himU}并偶尔咯咯笑。那个奴隶一定正在使用顶层公寓里众多振动器中的一个。${HeA}看到你在观看，脸红了，但随后稍微挪动了一下，好让你看得更清楚。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The little ${girlA} 戴着玩具听诊器，正在听奴隶的呼吸声; the slave must be getting a checkup. The little ${girlA} is patting the ${girlU}'s head reassuringly.`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}'正在你的一架安保无人机的图像上印下一个湿吻; ${heA} hugs it as best ${heA} can with ${hisA} belly in the way. When ${heA} sees you looking at ${himA}, ${heA} giggles and says, "What? I like him! He did really well during the invasion. And he's cute!"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正接受着以你一名奴隶为原型的可辨认小化身的口交，并用一台手持摄像机以纪实风格拍摄这一过程。那名奴隶肯定在使用顶层公寓里众多振动棒之一，而你的私人助理显然正将它的信号流制作成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那胖乎乎的${loliM}化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`${V.assistant.name}正趴在${hisA}的背上，${hisA}年轻朋友的耳朵放在${hisA}怀孕的腹部上。他们的对话存在于代码层面，而非言语，只有${V.assistant.name}的宝宝踢动时轻微的颤动才能察觉。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}用${hisA}丰满的玩伴压在${hisA}的屁股下，正在检查${hisA}的${loliM}征服者的小阴唇。市场助理的化身在${V.assistant.name}的手指探索${hisM}紧致的通道时发出呻吟，然后双手捂住${hisM}的嘴，小声哭着，不愿给${V.assistant.name}带来满足感。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`他们正彼此亲热，一只手伸进对方的内裤，另一只手抚摸着彼此胀大的肚子，因为${V.assistant.name}把${hisA} ${sisterM}介绍给了${hisA}的男朋友。`);
				} else {
					r.push(`他们在彼此玩过家家——好吧，是照着你顶层公寓布局的过家家。${V.assistant.name}假装是你，而${hisA}朋友则扮演${V.assistant.name}的角色。他们眼下正忙着推算${V.assistant.name}的后宫能生出多少孩子。`);
				}
			} else {
				r.push(`${HeA}正专注地看着你，等着帮上忙的机会。当${heA}对上你的目光时，${heA}羞涩地笑了笑，移开视线，随后又回望向你。`);
			}
			break;
		case "fairy":
			r.push(`${HeA} 是个可爱的小`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`穿着 ${hisA} 的生日泳衣的仙女，她的 ${hisA} 裸体被 ${heA} 发出的光遮掩着。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`在${himA}身下，有一个能认出是你某位奴隶的小小形象，${hisU}舌头伸出来，接住${hisA}滴落的爱液。那名奴隶一定是在楼下厨房里，正从食物分配器取餐。仙子注意到你在看，眨了眨眼，在你的目光落在${himA}上时滴得更多了。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的小代表正倒立着坐在 ${himA} 前面，而仙女正慢慢地用一个和 ${heA} 一样大的 dildo 调戏着这个可怜奴隶的屁股。这个奴隶一定正在从其中一个 dildo 分配器中接受 ${hisU} 药物。仙女注意到你在看 ${himA}，朝你愉快地挥了挥手，一边转动着 dildo，一边哼着歌。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个你奴隶的可辨认的小型代表正在用玩具与${himselfU}发生关系，而${heA}则转动控制旋钮，让奴隶感到愉悦。这个奴隶一定正在使用顶层公寓里的多个振动器之一。${HeA}看到你在观看，便在奴隶耳边低声说了些什么；奴隶抬头看向你，脸上泛起了红晕。`);
			} else if (paSeed === 4) {
				r.push(`一个你奴隶的可辨认的小型形象正坐着。精灵穿着一件小医生外套，将${hisA}的头贴在奴隶的胸口，以听奴隶呼吸；奴隶似乎正在接受检查。精灵愉快地哼着歌，${heA}飞向一张桌子记录笔记。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正坐在一个你安保无人机代表的肩膀上。每隔一会儿，${heA}就会举起拳头大喊"为了人类帝国！"当${heA}看到你在看${himA}时，${heA}微笑着说道，"这家伙就像我的机器人伙伴，他最好了！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`你的一名奴隶的清晰小影像正骑在Sybian上，而${heA}用手持摄像机拍摄这一幕。这名奴隶一定是在使用顶层公寓众多玩具中的一个，而${V.assistant.name}显然正将这段影像制作成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理自己的精灵化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`市场助理正坐在一本书的末端，从平板上给蚂蚁们读故事。${V.assistant.name}正躺在${himM}旁边，${hisA}的头枕在另一个仙子的腿上，慢慢地将${hisA}的脚在空中踢来踢去。市场助理花了一小会儿时间低头看向${V.assistant.name}，轻轻拍了拍${hisA}的头。这让${himA}露出了一个大大的微笑。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`市场助手赤身裸体，坐在一个顶针前，而${V.assistant.name}则坐在${himM}后面，对${himM}进行挑逗和猥亵。${HeM}对${hisM}无法专注于${hisM}工作感到相当恼火，因为${hisM}的乳头和阴蒂被捏住并挑逗。${HisM}湿润的阴道不断流出一股小股液体进入顶针。${V.assistant.name}正努力从精灵身上榨取尽可能多的甜美蜜露，${heA}每一次高潮时${heA}的挤压都会带来更多的阴道汁液流入容器。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`The fairy`);
					if (sisterA === sisterM) {
						r.push(`${sisterA}s`);
					} else {
						r.push(`siblings`);
					}
					r.push(`躺着，彼此拥抱着懒洋洋地亲热。${V.assistant.name}将一条腿滑入${hisA}与${sisterM}的腿间，两人开始相互摩擦摇摆。两人在交合时越来越激情。`);
				} else {
					r.push(`两位仙女坐在虚拟花朵上，刚刚完成了她们的工作。事情处理完毕后，她们迅速脱光衣服，各自取下一根花蕊，然后用力地舔舐着花蕊的每一个角落，直到它们变得湿滑黏腻。一旦涂抹好，她们将花蕊对准另一位仙女的阴道，缓缓地滑入其中。她们紧握彼此的手，缓慢地沿着花蕊滑动，每一次摩擦都让她们的阴户颤抖不已。两人在一阵剧烈的呻吟中到达底部，阴户紧紧地包裹着花蕊，然后紧紧地拥抱在一起，彼此的阴毛互相摩擦，发出沙沙的声响。市场助理开始振动 ${hisM} 的翅膀，翅膀的剧烈振动让她们的阴户受到了极大的刺激，使她们俩都发出一声痛苦又愉悦的尖叫。${V.assistant.name} 对这种新的愉悦来源露出贪婪的微笑，张开嘴狠狠地咬住市场助理的嘴唇，两人同时拍打翅膀，翅膀的每一次扇动都伴随着她们阴户深处的剧烈抽搐，发出只有她们能听到的低沉而狂野的节奏。`);
				}
			} else {
				r.push(`${HeA}坐在你书桌边缘，晃着${hisA}的双脚，哼着悦耳的曲调。${HeA}抬头看你，发现你正看着${himA}，便朝你露出一个灿烂美丽的大笑容。`);
			}
			break;
		case "pregnant fairy":
			r.push(`${HeA} 是个肚子鼓鼓的可爱小仙女，`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`只穿着${hisA}的生日礼服，${hisA}的裸体被来自${hisA}腹部的光线所遮挡。${HisA}柔滑的金色头发顺着${hisA}的背部流淌下来。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的小雕像坐在 ${himA} 旁边， ${hisU} 的舌头在 ${hisA} 的乳房上刮擦，以收集流淌出的奶珠。奴隶一定在厨房里，正在从食物分配器中获取一顿饭。仙女注意到你在看她，眨了眨眼， ${hisA} 未被照顾的乳房喷出了一小股牛奶。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的小代表正倒立着坐在 ${himA} 前面，而仙女正慢慢地用一个和 ${heA} 一样大的 dildo 调戏着这个可怜奴隶的屁股。这个奴隶一定正在从其中一个 dildo 分配器中接受 ${hisU} 药物。仙女注意到你在看 ${himA}，朝你愉快地挥了挥手，一边转动着 dildo，一边哼着歌。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个你奴隶的可辨认的小型代表正在用玩具与${himselfU}发生关系，而${heA}则转动控制旋钮，让奴隶感到愉悦。这个奴隶一定正在使用顶层公寓里的多个振动器之一。${HeA}看到你在观看，便在奴隶耳边低声说了些什么；奴隶抬头看向你，脸上泛起了红晕。`);
			} else if (paSeed === 4) {
				r.push(`一个你奴隶的可辨认的小型形象正坐着。精灵穿着一件小医生外套，敞开着以适应${hisA}的肚子，并将${hisA}的头贴在奴隶的胸口，以听奴隶呼吸；奴隶似乎正在接受检查。精灵愉快地哼着歌，而${heA}飞向一张桌子记录笔记。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正坐在一个你安保无人机代表的肩膀上。每隔一会儿，${heA}就会举起拳头大喊"为了人类帝国！"当${heA}看到你在看${himA}时，${heA}微笑着说道，"这家伙就像我的机器人伙伴，他最好了！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`你的一名奴隶的清晰小影像正骑在Sybian上，而${heA}用手持摄像机拍摄这一幕。这名奴隶一定是在使用顶层公寓众多玩具中的一个，而${V.assistant.name}显然正将这段影像制作成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理自己的精灵化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`市场助理正坐在一本书的末端，用平板给蚂蚁读故事。${V.assistant.name}正坐在${himM}旁边，抚摸着${hisA}的肚子，哼着舒缓的曲子。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`市场助理现在隆起着${hisM}自己较小的孕肚。${hisM}把上衣拉下，${V.assistant.name}从后面慢慢挤压和按摩${hisM}的乳房，逗弄出几滴乳汁，这让${hisM}很是恼火。${HeM}突然惊叫着掉下${hisM}的平板，${V.assistant.name}拖着${hisA}的舌头从${hisA}耳根滑到耳尖。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`休息一下，市场助理坐在${V.assistant.name}的腿上，像婴儿一样吮吸着${hisA}正在泌乳的乳房。${V.assistant.name}轻声哼唱，一只手支撑着${hisA}${sisterM}的背部，另一只手则逗弄着${hisM}渗液的阴蒂。`);
				} else {
					r.push(`两个仙女慢慢地接吻。市场助理温柔地将${V.assistant.name}放倒，引导吻沿着${hisA}的身体向下。在每个渗出乳汁的乳房上稍作吮吸后，市场助理继续向下到${hisA}肿胀的腹部，最后来到${hisA}娇嫩的花朵，并温柔地为怀孕的仙女服务。`);
				}
			} else {
				r.push(`${HeA}坐在你书桌边缘，抱着${hisA}肿胀的肚子，哼着悦耳的曲调。${HeA}抬头看向你，发现你正看着${himA}，便朝你露出一个灿烂美丽的大笑容。`);
			}
			break;
		case "slimegirl":
			r.push(`${HeA}是一个大致呈女孩形状的身影，带有一颗深红的核心，完全由`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`slime.`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个你奴隶的小代表形象出现在这里，${hisU}的头在${hisA}湿润的阴部里，正在吃着${himA}。这个奴隶一定是在厨房，从食物分配器里取餐。你看着，${girlA}的黏液在${heA}注意到你在看的时候，几乎要化成一滩水。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`你的一名奴隶的可辨认小化身正${hisU}双膝跪在${himA}面前，让那只史莱姆${girlA}把${himselfA}轻柔地插进${hisU}的屁股里又抽出来。这名奴隶一定是从某个假阳具分配器那里摄入了${hisU}药物。就在你注视时，那团黏液${girlA}注意到你在盯着${himA}看，并试图完全缩回奴隶的屁股里。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA} 正和你一名奴隶的一个可辨认的小小化身做爱，亲吻着 ${himU}，偶尔咯咯笑。那名奴隶一定正在使用顶层公寓众多振动器中的一个。${HeA} 看到你在看，脸红了，但随后重塑了 ${himselfA}，好让你看得更清楚。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某位奴隶的小小形象正躺在 ${hisU} head in ${hisA} lap. The goo ${girlA} is covering ${hisU} 胸口，正在听奴隶的呼吸声; the slave must be getting a checkup. The goo ${girlA} is patting the ${girlU}'s head reassuringly.`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}'正给一个你的安保无人机的形象印上一个湿漉漉的吻; ${heA} hugs it as best ${heA} can until it pops into ${himA}. 当 ${heA} sees you looking at ${himA}, ${heA} giggles and says, "What? I like him! He did really well during the invasion. I promise he won't rust in here!"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正接受着以你一名奴隶为原型的可辨认小化身的口交，并用一台手持摄像机以纪实风格拍摄这一过程。那名奴隶肯定在使用顶层公寓里众多振动棒之一，而你的私人助理显然正将它的信号流制作成色情内容。`);
			} else {
				r.push(`${HeA} 正从碗里专注地注视着你`);
				if (V.assistant.fsAppearance === "hedonistic decadence") {
					r.push(`overflowing`);
				} else {
					r.push(`filled`);
				}
				r.push(`以${hisA}的身体。当${heA}看到你的目光时，${heA}重整${himselfA}并等待你的回应。`);
			}
			break;
		case "angel":
			r.push(`${HeA}是个漂亮的小${assistantRace()}天使，留着光彩照人的长发，长着一双大大的`);
			if (FutureSocieties.isActive('FSDegradationist')) {
				r.push(`black`);
			} else {
				r.push(`white`);
			}
			r.push(`折叠时翅膀与${himA}一样大。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`${HeA}穿着朴素的白色亚麻连衣裙，虽遮掩身形，却凸显出${hisA}宜人的曲线。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个可辨认的、代表你某位奴隶的小小影像正在与${himA}接吻。那名奴隶一定是在下面的厨房里，从食物分配器取餐。天使注意到你在看，脸涨得通红，用一只翅膀遮住了${himselfA}和那名奴隶。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶中明显可辨认的小代表躺在 ${hisA} 的腿上， ${hisU} 的臀部因最近的鞭打而发红。这个奴隶一定正在从一个假阴茎分配器中接受 ${hisU} 的药物。天使注意到你在看着，点了点头，继续鞭打，无视奴隶的痛苦。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`${HeA} 身上有一处显眼的纹身，描绘着你的一名奴隶横躺在 ${hisA} 的大腿上，一根振动棒部分插入了 ${himU}，那名奴隶显然很享受。这名奴隶一定用了顶层公寓里众多振动棒中的一根。${HeA} 注意到你在看着，深深地脸红了，然后继续取悦那名奴隶。`);
			} else if (paSeed === 4) {
				r.push(`一个可辨认的、代表你某位奴隶的小小影像正躺着，${hisU}的头枕在${hisA}的腿上。天使正温柔而安静地拥抱着${himU}；那名奴隶一定是在接受检查。${HeA}微笑着抬头看向你；那名奴隶一定状况不错。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}站在你的一架安保无人机的模型旁，轻轻抚摸着它。当${heA}看到你在看${himA}时，${heA}脸红了，说：“我喜欢这个。他在入侵期间表现得很好。他救了好多人。”`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正盯着你的一名奴隶的清晰小像在自慰，一只手遮住${hisA}的眼睛，另一只手则拿着手持摄像机，以gonzo风格拍摄这令人作呕的一幕。那奴隶肯定在使用顶层房间里的某个振动器，而${V.assistant.name}显然正将这画面转制成色情视频，镜头对准那颤动的阴茎、不断抽搐的睾丸，以及滑落的精液，将每一滴分泌物都拍得淋漓尽致。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理自己的天使化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们正深深祈祷，为你赐福，并祈求你、你的生态建筑和你的奴隶平安。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name} 正开心地擦拭着市场助理，同时愉快地哼着歌。注意到你在看他后，${heA} 急忙把手伸到助理的裙子下，捏了捏乳头，让 ${girlM} 发出一声尖叫。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`${V.assistant.name}是赤裸的，正在亲吻${hisA}同样裸露的${sisterM}。你默默地看着他们互相摩擦身体，直到其中一人注意到你的目光。他们俩尖叫着，用翅膀遮住自己，匆忙躲开。`);
				} else {
					r.push(`她们正以出奇少女的方式亲热，深深接吻，胸部贴在一起。看到你在看，她们脸红了，各自迅速用翅膀遮住对方。`);
				}
			} else {
				r.push(`${HeA} 正沉浸在祈祷中。${HeA} 抬头查看您的情况，看见您正看着 ${himA}，便向您投来安详的一瞥。`);
			}
			break;
		case "cherub":
			r.push(`${HeA}是个可爱的小${assistantRace()}小天使，有着光彩照人的头发和手臂长度`);
			if (FutureSocieties.isActive('FSDegradationist')) {
				r.push(`black`);
			} else {
				r.push(`white`);
			}
			r.push(`wings.`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`${HeA} 穿着一件朴素的白色亚麻连衣裙，短裙摆常常让你瞥见${hisA}的内裤。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`一个眼熟的、代表你某名奴隶的小小影像正在舔弄${himA}，同时${heA}在它面前飘动。那名奴隶一定在楼下厨房里，正从食物分配器取餐。小天使注意到你在看，朝你竖起大拇指。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的可辨认的小型形象站在${himA}面前，撅着屁股，${heA}热情地用手抓着${hisU}的后臀。这个奴隶一定是从其中一个假阴茎分配器中接收了${hisU}的药物。天使注意到你在观看，并用${hisA}空闲的手向你比了个大拇指。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个你奴隶的可辨认的小型形象站在${himA}面前，撅着屁股，${heA}热情地用 strapon 与${himU}发生性关系，奴隶显然很享受。这个奴隶一定是在使用别墅中的多个振动器之一。${HeA}注意到你在观看，向你比了个大拇指，并加大了${hisA}的推动力。`);
			} else if (paSeed === 4) {
				r.push(`一个可辨认的你的一个奴隶的小形象正躺在 ${himA}. 小天使正悬停在 ${hisU} chest, head to ${hisU} breast, listening to ${hisU} heartbeat; 奴隶一定是在接受检查。 ${HeA} beams you a smile; 那个奴隶一定过得不错。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正绕着一个代表你的一架安全无人机的影像转圈飞舞，稳稳地追着它。当${heA}看到你在看${himA}时，${heA}咯咯笑着说：“我喜欢这个。他在入侵期间表现得很出色。”`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正在观看你的一名奴隶的可识别的小型代表在自慰，同时手持摄像机以gonzo风格拍摄这一幕。这名奴隶一定是在使用顶层的许多振动器之一，而${V.assistant.name}显然将这一画面制作成了色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那稍高一些的化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们飞快地四处奔跑，玩着追逐游戏；每一次触碰都在玩家之间传输一点数据。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name} 正懒洋洋地靠在那儿，而市场助手正用一根大羽毛为 ${himA} 扇风。${HeA} 快速地弹了弹 ${hisA} 的手指，较高的小天使叹了口气，把 ${hisM} 的头低到了 ${V.assistant.name} 的腿之间。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`${V.assistant.name}和${hisA} ${sisterM}正在空中挣扎着保持平衡，他们互相热烈地进行着性交。当他们注意到你在看着他们，并在两人高潮后，他们互相靠近进行深情的吻，结果却摔倒在地。他们站起身，笑着继续他们的亲吻，然后又回到他们的接吻中。`);
				} else {
					r.push(`她们相互倚靠着，查看你的一份奴隶名单。她们选出一对，准备撮合他们，然后转过身深深吻在一起。`);
				}
			} else {
				r.push(`${HeA}飘来飘去，哼着歌献给${himselfA}。你发誓${heA}一直故意把内裤闪给${hisA}看。`);
			}
			break;
		case "imp":
			r.push(`${HeA}是个可爱的小${assistantRace()}小鬼，黑发，长着滑稽细小的蝙蝠状翅膀。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`${HeA} 只穿着一条紧紧系在 ${hisA} 小小的乳房上的腰带，以及一条简单的围裙遮盖着 ${hisA} 的下身，大部分 ${hisA} 的身体都裸露在外，但又显得十分诱人。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`${HeA} 正在将一根与你手臂一样粗的假阴茎缓缓插入一个你奴隶喉咙的明显缩略模型中。那个奴隶一定在厨房里，正在从食物分配器中取餐。那个恶魔注意到你在看，指着奴隶喉咙中那令人作呕的隆起，疯狂地大笑起来。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的小雕像出现在 ${himA} 面前，臀部朝上，${heA} 兴奋地将一个肛门梨塞入其中。这个奴隶一定是从其中一个假阴茎分配器中得到了 ${hisU} 的药物。这个小恶魔注意到你在看着，笑了起来，${heA} 进一步张开奴隶的肛门，享受着 ${hisU} 明显的不适。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个能认出是你某名奴隶的小小形象出现在${himA}面前，栖在一匹木马上，性液顺着木马两侧流下。那名奴隶一定正在使用顶层公寓众多性玩具中的一个。小恶魔注意到你在看，飞到${himU}上方，粗暴地把${himU}按下去，引得那名发情的奴隶惊叫一声。${HeA}很可能调高了那名奴隶所用玩具的输出。`);
			} else if (paSeed === 4) {
				r.push(`一个能辨认出是你某个奴隶的小小形象正躺在 ${hisU} side before ${himA}, belly painfully distended. The imp is hovering over ${himU} holding an enema bag; 奴隶一定是在接受检查。 ${HeA} 注意到你的目光，捏紧袋子，把一股液体强行灌进奴隶的肠道，引得那 ${girlU}.`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}在原地转圈，挥舞着一根锤子，追逐着你的一台安保无人机的象征物。当${heA}注意到你在看${himA}时，${heA}迅速将锤子藏到${hisA}的背后，咯咯地笑着说："他让一些溜走了，必须受到惩罚！"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正悬浮在你一个奴隶的小型形象上方，该奴隶正在用手持摄像机拍摄其自慰的场景，风格为gonzo。该奴隶一定正在使用顶层众多振动器中的一个，而${V.assistant.name}显然将这个画面的直播转换成了一个第一视角的色情片。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那稍高一些的化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`他们一边彼此咯咯笑着，一边折磨着你某个奴隶的小小影像。仔细一看，原来他们是在摆弄门锁，捉弄一个新来的杂役。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name} has ${hisA} plaything tightly bound to a rack and is gleefully pouring hot wax onto the oddly silent market assistant. You see why when a drop lands on ${hisM} 敏感的阴蒂，引得被束缚的小恶魔尖叫; ${V.assistant.name} pulls ${hisM} 作为惩罚，束缚得更紧了。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`${V.assistant.name}和${hisA}${sisterM}正努力保持在空中，试图将一个巨大的、双头的性玩具从自己体内推出，塞进对方体内。当他们注意到你在看时，${V.assistant.name}抓住机会用力向下压，将整个玩具塞进了分心的市场助理体内。${HeM}摔落在地，双手按在${hisM}隆起的阴茎部位，不雅地达到了高潮。`);
				} else {
					r.push(`她们正用枝条互相抽打，每挥一下就咯咯笑，每次打中就呻吟。`);
				}
			} else {
				r.push(`${HeA}正在检查${hisA}的玩具和惩罚工具收藏。当${heA}注意到你在看时，${heA}抓起了${hisA}最喜欢的工具，兴奋地在${himselfA}身上使用它。`);
			}
			break;
		case "witch":
			r.push(`${HeA}是个可爱的小${assistantRace()}女巫，穿着轻薄飘逸的长袍，戴着宽檐但颇有些刻板印象的女巫帽。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(`${HeA}似乎刚尝试了${hisA}的法术书里一个陌生新法术。`);
				r.push(FSfunc());
			} else {
				r.push(`${HeA} 经常随身携带一本记载着新奇色情咒语的法典。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`${HeA}正不断凭空变出蛋糕片，将它们塞进一个清晰可辨的、象征你某名奴隶喉咙的微型模型中，伴随着${hisU}的肚子逐渐鼓胀。那名奴隶此刻必定在楼下厨房，正从食物分配器中狼吞虎咽地进食。女巫察觉到你在一旁窥视，便冷笑着变出一块完整的蛋糕，将其狠狠地塞入那奴隶的喉咙模型中，导致那奴隶的肚子瞬间膨胀至原来的两倍，仿佛里面装满了滚烫的肉块和黏腻的浆液，令人作呕的饱胀感从模型的每一个缝隙中溢出。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个你奴隶的明显缩略模型出现在 ${himA} 面前，因愉悦而扭动着，一条召唤出的触手正在探索 ${hisU} 的肛门。那个奴隶一定正在从一个假阴茎分配器中接受 ${hisU} 的药物。女巫注意到你在看，轻拍 ${hisA} 自己扭动的腹部，导致触手更深地躲入奴隶体内。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个你奴隶的可辨认的小型形象正蹲在魔法圆圈上，面向${himA}，一个假阴茎在${himU}里进进出出。这个奴隶一定在使用顶层公寓里的众多性玩具之一。注意到你在看着，女巫弹了弹${hisA}根手指，导致玩具在奴隶体内射出一股精液。一声满足的呻吟从你的顶层公寓走廊传来；显然有人正玩得非常尽兴。`);
			} else if (paSeed === 4) {
				r.push(`一个你奴隶的可辨认的小型代表正躺在${himA}面前，${heA}一边跑着${hisA}魔杖扫过${hisU}的身体。这个奴隶似乎正在接受检查。${HeA}注意到你的目光，用魔杖轻触奴隶的胸部，导致她们的罩杯尺寸增大了一级。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA} 正骑着一把扫帚，与你的一个安保无人机的化身一起，在拱顶城里执行巡逻路线。当 ${heA} 看到你在看 ${himA} 时，${heA} 咯咯笑着说：“我喜欢这一个。他在入侵期间表现得非常好。”`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`一个悬浮的摄像头正对准你其中一个奴隶的清晰小人偶形象，他正用颤抖的手抚摸着自己勃起的阴茎，手指在龟头上来回滑动，分泌出黏稠的精液。这个奴隶一定正在使用顶层公寓里众多振动器中的一个，而${V.assistant.name}很可能隐形地操控着摄像头，将画面变成第一视角的色情片，镜头里尽是奴隶扭曲的面容、抽搐的肌肉和不断喷溅的体液。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那胖乎乎、戴着眼镜的化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`她们背靠背坐着，各自看书，并低声耳语着能做哪些色情把戏，彼此咯咯直笑。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`${V.assistant.name}让${hisA}的试验对象脱光并绑住。${HeA}将一个咒语集中在${girlM}的一侧乳房上，并记录下它逐渐膨胀的结果，而另一侧则被远远甩在后面。市场助手呻吟着，一个蛋从${hisM}挺立的乳头中挤了出来。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`${V.assistant.name}正在贪婪地抚摸${hisA}${sisterM}柔软的胸部。当${heA}注意到你的目光时，${hisA}开始施展魔法和`);
					if (V.seeDicks !== 0) {
						r.push(`直接长出一根巨大的肉棒，捅进 ${hisA} ${sisterM} 丰满的后臀。`);
					} else {
						r.push(`开始让那本就可爱的一把盈握变得更加丰满。`);
					}
					r.push(`市场助理只能用手抠弄${himselfM}作为回应，对发生的一切浑然不觉。`);
				} else {
					r.push(`They've pulled open each other's robes and are gently tribbing. Upon noticing you, ${V.assistant.name} 施法将市场助理的敏感度提高三倍，并为即将到来的高潮做好准备。 ${HeM} cums so hard ${heM} passes out; ${V.assistant.name} gently pulls ${himM} into a close embrace until ${heM} recovers.`);
				}
			} else {
				r.push(`${HeA}漫不经心地翻阅着${hisA}的魔法书。当${heA}注意到你在看时，${heA}把书翻过来，向你展示了一个新奇又刺激的技巧，这是${heA}想尝试的。`);
			}
			break;
		case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
			r.push(`${HeA} 是个古怪的小${girlA}，举止略微有些不协调，`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`一丝不挂。当你不注意时，${HeA}会不时抽搐，你发誓你看到${hisA}皮肤下有什么在动。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`${HeA}正稳步地将从${hisA}裆部延伸出的几条触手推入一个明显是你的奴隶的小型代表体内。这个奴隶一定在厨房里，正在从食物分配器中取餐。${HeA}注意到你在看，发出呜咽声，多个肿胀物顺着${hisA}的触手进入奴隶体内。你的眼睛被那个无助的${girlU}迅速膨胀的肚子吸引，因为生物的种子正在其中生根发芽。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`一个明显是你的奴隶的小型代表出现在${himA}面前，痛苦又愉悦地扭动着，因为多条触手正在插入${hisU}的肛门。这个奴隶一定正在从一个假阴茎分配器中接受${hisU}的药物。${HeA}注意到你在看，发出呜咽声，多个肿胀物顺着${hisA}的触手进入奴隶体内。你的眼睛被那个无助的${girlU}迅速膨胀的肚子吸引，因为生物的种子正在其中生根发芽。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个能辨认出是你某个奴隶的小小形象正躺在 ${hisU} 向后仰着，在快感与痛苦中扭动，同时多根触手抽插着 ${himU}. 奴隶一定是在用顶层公寓里的众多性玩具之一。 ${HeA} 注意到你在看，随着多个凸起一路向下蠕动，呻吟起来 ${hisA} shafts and into the slave. Your eyes are drawn to the hapless ${girlU}'s rapidly swelling stomach as the creature's seed takes root. A loud moan echoes through the penthouse; 看来奴隶得到了一点惊喜 ${himselfU}.`);
			} else if (paSeed === 4) {
				r.push(`你的一名奴隶的可识别的小型代表部分与${hisA}的身体融合在一起。这名奴隶一定是在接受检查。${HeA}注意到你的目光，强迫${hisA}更多地进入奴隶体内，导致在${hisA}身体一侧的乳房、臀部和大腿异常肿胀。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}部分包裹着你的一架安保无人机的投影。当${heA}看到你在看${himA}时，${heA}直言道：“这个干得不错。为你的巢穴抓了很多。”`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}拿着数十个摄像头，画面中是一个你奴隶的小而熟悉的形象正在自慰。这个奴隶一定是在使用别墅中的多个振动器之一，而${V.assistant.name}很可能将这个画面制作成色情影片。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA} 由你市场助手的丰饶化身陪同。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`市场助理被一件由${V.assistant.name}制成的紧身衣紧紧包裹着，除了${hisM}暴露在外，腹部非常怀孕。${HisA}的头短暂地出现在${girlM}的脸上，并注视着你，而市场助理则因覆盖${hisM}身体的感官刺激而咯咯笑起来。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`市场助理已经被减少到只是一个臃肿的孵化器。${V.assistant.name}用${hisA}的触须在${hisA}育种者的肿胀身体上滑动，抚摸着${hisM}扭动的、充满后代的乳房，并按摩着${hisM}八胞胎大小的、鼓胀的怀孕部位。不幸的${girlM}微微抽搐了一下，因为又有几条蠕虫状的生物从${hisM}的身体里滑出，这促使${V.assistant.name}将${hisA}的触手插入${hisM}的所有孔洞，并猛烈地向${himM}体内注入更多的春药和卵子。`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`市场助手的双臂和双腿深深陷入了一堵由 ${V.assistant.name}'s flesh; ${hisM} immense stomach and breasts allowed to hang free. One of ${hisM} 乳房明显晃动了一下，又一条虫状幼虫从里面挤了出来， ${hisM} nipple, waking the addled ${girlM} from ${hisM} 昏迷。 ${HeM} moans lustfully, ${hisM} mind thoroughly warped by ${V.assistant.name}'s aphrodisiacs, "${SisterA}! I need more...I feel sho empty! Fill me up till I bursht!" ${V.assistant.name} wastes no time in snaking into ${hisM} gaping holes and pumping ${himM} so full ${hisM} 肚子贴着地面，乳房剧烈起伏。`);
				} else {
					r.push(`他们并排坐着，市场助理将一只手臂放在${hisM}巨大、充满幼虫的腹部上，同时将一个新生儿抱在${hisM}的乳房上。${V.assistant.name}用几条触手拥抱${hisA}怀孕的爱人，然后将其中一条触手伸向${girlM}的嘴唇。${HeM}轻轻地吻了一下它，然后用${hisM}的嘴唇包裹住它，取悦${hisM}的伴侣。`);
				}
			} else {
				r.push(`${HeA}正闲散地站在那里，至少当你看着${himA}时是这样；你工作的时候，会在视野角落捕捉到一些奇怪的东西。`);
			}
			break;
		case "incubus":
			r.push(`${HeA}是个英俊的小性魔，鸡巴很大，睾丸沉甸甸的。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`${HeA}喜欢只穿一个巨大的硬东西，而${HeA}经常且公开地用手淫你的裸体。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`${HeA}有一个可辨认的小小化身，是你的一名奴隶：${hisU}嘴唇含着${hisA}阴茎的根部，${hisU}喉咙里鼓出巨大的一块。这名奴隶一定是在楼下厨房里，正从食物分配器那里取食。${HeA}注意到你在旁观，于是更加卖力地重新开始深喉这名奴隶。${HeA}淫荡地呻吟着，${heA}把${hisA}的精液射进奴隶嘴里，逼得精液从奴隶的鼻子里喷出来，溅在${hisA}的阴茎周围。${HeA}看着奴隶弄出的狼藉，失望地叹了口气。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`${HeA} 正快乐地用一个你奴隶的可辨认的小型形象进行肛交。这个奴隶一定正在从一个假阴茎分配器中接收 ${hisU} 的药物。${HeA} 注意到你在看着，加快了 ${hisA} 的速度，并在奴隶的肛门深处射精，略微让 ${hisU} 的腹部因精液而鼓起。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个你奴隶的可辨认的小代表正骑在${hisA}坚挺的阴茎上。这个奴隶一定在使用顶层公寓里的众多性玩具之一。${HeA}注意到你在观看，朝你眨了眨眼，然后承诺不会从${hisA}热情的伴侣身上吸走太多生命。`);
			} else if (paSeed === 4) {
				r.push(`${HeA}将${hisA}的阴茎强行插入一个你奴隶的明显小模型中。这个奴隶似乎正在接受检查。${HeA}注意到你的目光，说道："什么？我能如此清晰地感受到${hisU}的心跳。"`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA} 正专注地盯着一个你安保无人机的可辨认的小型形象。当 ${heA} 看到你在看 ${himA} 时，${heA} 淡然地说："我喜欢这个。${HeA} 在入侵期间表现得非常好，我想奖励 ${himA}，但我找不到一个洞……"`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA} 的摄像头绑在 ${hisA} 的阴茎上，正在录制一个可辨认的小型画面，画面中有一个你的奴隶正在吸吮它。这个奴隶很可能正在玩弄别墅里众多的假阴茎之一，而 ${V.assistant.name} 很可能将这个画面转为第一视角的色情影片。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那尚显稚嫩的化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`自从你上次见到${himM}以来，市场助理已经收拾得整整齐齐了。${HeM}转了个圈，炫耀${hisM}的新造型，突然间一阵精液喷在${hisM}脸上，${HeM}惊叫着。${V.assistant.name}撅着嘴看着${himM}，而${himM}则迫不及待地准备再来一次。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`市场助理正被${V.assistant.name}猛烈地插入，${hisM}鼓胀的肚子随着${hisA}的冲刺而摇晃。无助的${girlM}感到不适， incubus又射出一滩精液注入${hisM}已经满满的子宫，导致精液从${hisM}现在松弛的阴道倒流出来。${V.assistant.name}靠在一边，朝你比了个手势，问："如果想要的话，还有很多洞呢！"`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`The market assistant is eagerly riding ${hisM} big ${sisterA}, ${V.assistant.name}'s, dick. You can't help but notice how full ${hisM} breasts have gotten and how plump ${hisM} ass and thighs now are. ${HeM} moans with lust as ${V.assistant.name} cums into ${hisM} fertile pussy; a glowing sigil appearing below ${hisM} navel. ${HeM} is well on ${hisM} 成为……的魅魔妃子的道路 ${hisM} once-human ${sisterA}.`);
				} else {
					r.push(`市场助理正拥抱${V.assistant.name}，而${heM}则被体贴的incubus温柔地插入。他们紧紧地依偎在一起，一同射精，亲吻着，直到彼此都完全满足才停止。过了很久，他们才平静下来，向你挥手，感谢你送给了他们这份真挚的爱。`);
				}
			} else {
				switch (V.assistant.fsAppearance) {
					case "paternalist":
						r.push(`${HeA} 有 ${hisA} 条裤子松开了，正心不在焉地自慰。当 ${heA} 发现你在看他时，${heA} 摆动着 ${hisA} 膨胀的阴茎向你示意，恳求你帮 ${himA} 结束这一切。`);
						break;
					case "degradationist":
						r.push(`${HeA} 已经将一串珠子塞入 ${hisA} 的尿道，并努力忍住 ${hisA} 的高潮。当 ${heA} 发现你在看他时，${heA} 摆动着 ${hisA} 膨胀的阴茎向你示意，恳求你把珠子拉出来，让 ${himA} 得到释放。`);
						break;
					case "roman revivalist":
						r.push(`${HeA} 松开了 ${hisA} 的托加长袍，正心不在焉地自慰。当 ${heA} 发现你在看他时，${heA} 摆动着 ${hisA} 膨胀的阴茎向你示意，恳求你帮 ${himA} 结束这一切。`);
						break;
					case "neoimperialist":
						r.push(`${HeA}的紧身衣被脱掉了，他心不在焉地自慰着。当${heA}注意到你在看他时，${heA}挥舞着${hisA}勃起的阴茎向你示意，恳求你结束${himA}的表演。`);
						break;
					case "egyptian revivalist":
					case "aztec revivalist":
						r.push(`${HeA}心不在焉地自慰着，${hisA}的腰布被推到一边腾出空间。当${heA}注意到你在看他时，${heA}挥舞着${hisA}勃起的阴茎向你示意，恳求你结束${himA}的表演。`);
						break;
					case "edo revivalist":
					case "chinese revivalist":
						r.push(`${HeA}已经解开了${hisA}的衣服，心不在焉地自慰着。当${heA}注意到你在看他时，${heA}挥舞着${hisA}勃起的阴茎向你示意，恳求你结束${himA}的表演。`);
						break;
					case "arabian revivalist":
						r.push(`${HeA}有${hisA}条裤子被脱下，正心不在焉地用它们自慰。当${heA}注意到你在看时，${heA}挥舞着${hisA}勃起的阴茎向你示意，恳求你帮${himA}完成。`);
						break;
					case "antebellum revivalist":
					case "chattel religionist":
						r.push(`${HeA}正小心翼翼地按摩着${hisA}肿胀的睾丸。当${heA}注意到你在看着时，${heA}努力坐起来，恳求你拔出塞子，沐浴在${hisA}的祝福中。`);
						break;
					case "physical idealist":
						r.push(`${HeA}正激烈地自慰。当${heA}注意到你在看时，${heA}挥舞着${hisA}勃起的阴茎向你示意，恳求你帮${himA}完成。`);
						break;
					case "hedonistic decadence":
						r.push(`${HeA}正懒洋洋地打飞机。当${heA}注意到你在看时，${heA}朝你挥了挥一盘蛋糕，恳求你尝一口。`);
						break;
					case "repopulation focus":
						r.push(`${HeA}的背部向后靠着，双手放在${hisA}肿胀的腹部下方，努力地自慰。当${heA}注意到你在看着时，${heA}坐直身子，叹了口气，${hisA}的腹部将${hisA}的勃起藏了起来。`);
						break;
					case "eugenics":
						r.push(`${HeA}正躺着，心不在焉地自慰。当${heA}注意到你在看时，`);
						if (V.PC.vagina !== -1) {
							r.push(`坐回去，为你在 ${hisA} 的勃起上插入腾出充足的空间。`);
						} else {
							r.push(`${HeA} 向你挥舞着 ${hisA} 鼓胀的阴茎，恳求你完成 ${himA} 的任务。`);
						}
						break;
					case "gender radicalist":
						if (V.arcologies[0].FSGenderRadicalistLawFuta === 1) {
							r.push(`${HeA}靠在一边，一边心不在焉地用一只手自慰，另一边则在玩弄${hisA}隐藏的阴蒂。当${heA}注意到你在看着时，${heA}张开${hisA}的双腿，让你看着${himA}在高潮中痉挛。`);
						} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 2) {
							r.push(`${HeA}的背部向后靠着，双手缠绕着${hisA}巨大的阴茎，努力地自慰。当${heA}注意到你在看着时，${heA}邀请你伸出一两只手来帮${himA}一把。`);
						} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 3) {
							r.push(`${HeA} 正趴在 ${hisA} 的肚子上，${hisA} 的屁股和腿愉快地晃动着，${heA} 正给 ${himselfA} 做大腿按摩。当 ${heA} 发现你在看他时，${heA} 努力翻到 ${hisA} 的一侧，举起 ${hisA} 鼓胀的阴茎向你示意，恳求你帮他完成 ${himA} 的事情。`);
						} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 4) {
							r.push(`${HeA}的${hisA}双手不由自主地扯着${hisA}的裤子。当${heA}注意到你在看他时，${heA}立刻停了下来，但这并没有掩盖${hisA}裤子上形成的巨大湿渍。`);
						} else {
							r.push(`${HeA} 正在不自觉地自慰着。当 ${heA} 发现你在看他时，${heA} 举起 ${hisA} 鼓胀的阴茎向你示意，恳求你帮他完成 ${himA} 的事情。`);
						}
						break;
					case "gender fundamentalist":
						r.push(`${HeA} has hiked up ${hisA} skirt and is absentmindedly jerking off. When ${heA} notices you watching, ${heA} quickly covers ${himselfA}; though ${heA} can't hide the movements ${heA} makes under ${hisA} dress.`);
						break;
					case "asset expansionist":
						r.push(`${HeA} 正趴在 ${hisA} 的背上，双腿夹着 ${hisA} 巨大的睾丸，${heA} 正努力地用手淫 ${hisA} 巨大的阴茎。当 ${heA} 发现你在看着他时，${heA} 努力想坐起来，但最终放弃了，邀请你帮忙一起抽打 ${hisA} 的肉块。`);
						break;
					case "transformation fetishist":
						r.push(`${HeA} 的 ${hisA} 牛仔裤已经解开，正心不在焉地试图手淫。当 ${heA} 发现你在看着他时，${heA} 向你挥舞着 ${hisA} 跳动的勃起，邀请你帮忙一起处理。`);
						break;
					case "pastoralist":
						r.push(`${HeA} 正趴在 ${hisA} 的背上，双腿夹着 ${hisA} 巨大的睾丸，${heA} 不断地在 ${himselfA} 上射精。当 ${heA} 发现你在看着他时，${heA} 努力想坐起来，但最终屈服于感觉，又在你的桌子上射出了一股精液。`);
						break;
					case "maturity preferentialist":
						r.push(`${HeA} 的手伸进了 ${hisA} 的裤子。当 ${heA} 发现你在看他时，${heA} 开始兴奋地抚摸着 ${himselfA}，并详细描述了 ${heA} 想对你做的事情。`);
						break;
					case "youth preferentialist":
						r.push(`${HeA} has ${hisA}`);
						if (V.minimumSlaveAge === 3) {
							r.push(`shorts pulled down`);
						} else if (V.minimumSlaveAge <= 7) {
							r.push(`shorts unfastened`);
						} else {
							r.push(`pants unfastened`);
						}
						r.push(`并且心不在焉地手淫着。当 ${heA} 注意到你在看着时，${heA} 向你挥舞着 ${hisA} 鼓胀的阳茎，恳求你完成 ${himA} 的手淫。`);
						break;
					case "slimness enthusiast":
						r.push(`${HeA} 无意识地用双手自慰。当 ${heA} 发现你在看他时，${heA} 把 ${hisA} 膨胀的阴茎朝你挥舞，恳求你帮他完成 ${himA}。`);
						break;
					case "intellectual dependency":
						r.push(`${HeA}正心不在焉地自慰。直到${heA}射出${hisA}的精液后，${heA}才注意到你一直在看。`);
						break;
					case "slave professionalism":
						r.push(`${HeA} 正在耐心地等待着 ${hisA} ${properMaster()} 的注意，现在 ${heA} 注意到你了，于是问你是否想要 ${hisA} 裤子里的东西。`);
						break;
					case "petite admiration":
						r.push(`${HeA}心不在焉地给${himselfA}头部。当${heA}注意到你在看时，${heA}从${hisA}口中弹出${hisA}的阴茎头，恳求你结束${himA}。`);
						break;
					case "statuesque glorification":
						r.push(`${HeA}心不在焉地手淫。当${heA}注意到你在看时，${heA}站起${hisA}，并将${hisA}勃起的阴茎挥到你面前，恳求你结束${himA}。`);
						break;
					default:
						r.push(`${HeA} 正在不自觉地自慰着。当 ${heA} 发现你在看他时，${heA} 举起 ${hisA} 鼓胀的阴茎向你示意，恳求你帮他完成 ${himA} 的事情。`);
				}
			}
			break;
		case "succubus":
			r.push(`${HeA}是个美丽的小魅魔，身材完美。`);
			if (V.assistant.fsOptions && V.assistant.fsAppearance !== "default") {
				r.push(FSfunc());
			} else {
				r.push(`${HeA}喜欢用一条紧身的皮革带支撑${hisA}丰满的胸部，用一条极小的丁字裤遮住${hisA}的下体。${HeA}经常摆出性感的姿势，${hisA}带刺的尾巴缠绕着${hisA}的腿，引诱地希望吸引${hisA}${properMaster()}的注意。`);
			}
			if (V.cockFeeder === 1 && paSeed === 1) {
				r.push(`${HeA} 有一个你奴隶的小代表，正夹在 ${hisA} 的腿之间，充满欲望地发出呜咽声，奴隶则热情地舔舐着 ${himA}。奴隶一定在厨房里，正从食物分配器中取餐。当 ${heA} 注意到你在看着时，${heA} 给你表演了一场，猛烈地射精在奴隶的脸上。`);
			} else if (V.suppository === 1 && paSeed === 2) {
				r.push(`${HeA} 高兴地用 strapon 从后面插入你一个奴隶的小代表。奴隶一定正在从一个 dildo 分配器中接受 ${hisU} 的药物。注意到你在看着，${heA} 解开 ${hisA} 绕在奴隶身上的尾巴，开始用它插入 ${hisA} 自己的阴道。`);
			} else if (masturbationAllowed === 1 && paSeed === 3) {
				r.push(`一个你奴隶的明显可辨认的小代表正与${himA}共享一个双头 dildo。这个奴隶一定正在使用顶层公寓里的众多性玩具之一。${HeA}注意到你在观看，向你吹了一个吻，然后承诺不会从${hisA}热情的伴侣身上吸走太多生命力。`);
			} else if (paSeed === 4) {
				r.push(`${HeA} 把 ${hisA} 的身体紧贴着你一个奴隶的小代表，${heA} 正在抚摸 ${himU}。奴隶一定正在接受检查。${HeA} 注意到你的目光，捏了捏奴隶坚硬的乳头。`);
			} else if (paSeed === 5 && V.invasionVictory > 0) {
				r.push(`${HeA}正专注地盯着一个你安保无人机的模型。当${heA}看到你在看${himA}时，${heA}俏皮地说："我喜欢这个。他在入侵时表现得非常好，我想奖励他，但我找不到一个阴茎……" 屏幕上弹出了一张小的图纸，详细展示了为你的无人机型号设计的一个相当大的穿透附件。"它会震动！" ${HeA}开玩笑道。`);
			} else if (paSeed === 6 && V.studio === 1) {
				r.push(`${HeA}正接受着以你一名奴隶为原型的可辨认小化身的口交，并用一台手持摄像机以纪实风格拍摄这一过程。那名奴隶肯定在使用顶层公寓里众多振动棒之一，而你的私人助理显然正将它的信号流制作成色情内容。`);
			} else if (paSeed === 7 && V.assistant.market) {
				r.push(`${HeA}身边跟着你的市场助理那尚显稚嫩的化身。`);
				if (V.assistant.market.relationship === "cute") {
					r.push(`${V.assistant.name}把市场助理的裤子拉了下来，正热切地吸着${himM}。${HeM}在高潮中紧绷，然后松了一口气，但${V.assistant.name}却深深吻了${himM}，强迫${himM}品尝${hisM}的精液${himA}。`);
				} else if (V.assistant.market.relationship === "nonconsensual") {
					r.push(`市场助理正被${V.assistant.name}猛烈地骑着，${hisA}丰满的臀部随着${hisA}的动作摇摆。无助的${girlM}痛苦地挣扎着，而女妖则诱使${hisA}疲惫的玩具再射出一次。${V.assistant.name}靠在一边，抚摸着${hisA}丰腴的身体，说："${HisM}的能量让你对我来说更加美丽！"`);
				} else if (V.assistant.market.relationship === "incestuous") {
					r.push(`市场助手正被${hisM}——一位极度怀孕的魁梧${sisterA}，${V.assistant.name}——骑在身下。${HeM}正托着${hisA}紧绷的腹部，而${heA}用${hisA}的双手把他们的双胞胎抱到${hisA}肿胀的乳房前。你很难不注意到${hisM}的睾丸已经变得多么饱满，${hisM}的阴茎又多么粗大。${HeM}情欲地呻吟着，${V.assistant.name}因高潮而挺动，随后又用一层精液涂满${hisA}的子宫。${V.assistant.name}轻轻哼了一声，因为${hisM}的阴茎在${himA}体内变得更大，而${hisM}的睾丸也为第二轮而膨胀起来。${HeM}正稳步走在${hisM}成为${hisM}（曾经的凡人${sisterA}）的梦魔恋人的道路上。`);
				} else {
					r.push(`市场助理温柔地以传教士式姿势抚摸 ${V.assistant.name}。 ${HeM} 靠近他们一起达到高潮，锁住嘴唇，深情地吻 ${hisM} 的爱人。一旦他们都满足了，他们就依偎在一起，进行性爱后的休息，并衷心感谢你赠予他们的真挚爱情。`);
				}
			} else {
				switch (V.assistant.fsAppearance) {
					case "paternalist":
						r.push(`${HeA}心不在焉地抚摸着${hisA}的乳房。当${heA}注意到你在注视${himA}时，${heA}害羞地微笑，向前倾身，给你一个诱人的${hisA}胸脯的视角。`);
						break;
					case "degradationist":
						r.push(`${HeA}心不在焉地摆弄着${hisA}的乳头环。当${heA}注意到你在注视${himA}时，${heA}害羞地微笑，让${hisA}的手沿着${hisA}的曲线滑向${hisA}的胯部，在那里${heA}描绘着从${hisA}的阴唇上垂下的穿刺。`);
						break;
					case "supremacist":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 带着羞涩的微笑，让 ${hisA} 的手沿着 ${hisA} 的曲线滑下，用 ${hisA} 纯洁的 ${V.arcologies[0].FSSupremacistRace} 身体诱惑你。`);
						break;
					case "subjugationist":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 带着羞涩的微笑，让 ${hisA} 的手沿着 ${hisA} 的曲线滑下，同时像一个渴望的 ${V.arcologies[0].FSSubjugationistRace} 女人一样向你示好。`);
						break;
					case "chattel religionist":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 带着羞涩的微笑，让 ${hisA} 的手沿着 ${hisA} 的两侧滑下，直到 ${hisA} 的阴道，同时发出诱人的呻吟。`);
						break;
					case "physical idealist":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA}的胸部。当 ${heA}注意到你在看 ${himA}时，${heA}害羞地微笑，并以最诱人的方式 flex ${hisA}的肌肉${(V.arcologies[0].FSPhysicalIdealistStrongFat === 1) ? `, ${hisA} layer of flab jiggling along to ${hisA} motions` : ``}.`);
						break;
					case "hedonistic decadence":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA}丰满的胸部。当 ${heA}注意到你在看 ${himA}时，${heA}害羞地微笑，并 lewdly 摸着 ${hisA}柔软的身体。`);
						if (V.arcologies[0].FSHedonisticDecadenceStrongFat === 1) {
							r.push(`当 ${heA} 毫不费力地摆弄 ${hisA} 沉重的身躯时，你偶尔瞥见 ${hisA} 隐藏的肌肉。`);
						}
						break;
					case "repopulation focus":
						r.push(`${HeA}的 absentmindedly 吸吮着一个乳房。当 ${heA}注意到你在看 ${himA}时，${heA}害羞地微笑，并用 ${hisA}的手沿着 ${hisA}的曲线和 ${hisA}的怀孕部位滑动，${heA}在 ${hisA}突出的肚脐上划动。一阵踢动使 ${hisA}的肚子略微变大。${HeA}叹了口气，轻拍着 ${hisA}新增的体重。`);
						break;
					case "eugenics":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑并张开 ${hisA} 的双腿，邀请你享受 ${hisA} 完美的阴道。`);
						break;
					case "gender radicalist":
						if (V.arcologies[0].FSGenderRadicalistLawFuta === 3) {
							r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的臀部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑并转过身来，撕开 ${hisA} 的裤子，露出 ${hisA} 诱人的肛门。`);
						} else {
							r.push(`${HeA}的 absentmindedly 拨弄着 ${hisA} 的头发。当 ${heA} 注意到你在看 ${himA} 时，${heA} 跳到 ${hisA} 的脚边，并邀请你去探索 ${hisA} 腿之间藏着的东西。`);
						}
						break;
					case "gender fundamentalist":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 带着羞涩的微笑，将 ${hisA} 的手滑向 ${hisA} 母性的曲线，同时发出诱人的呻吟。`);
						break;
					case "asset expansionist":
						r.push(`${HeA}'s absentmindedly massaging ${hisA} tits. When ${heA} notices you eyeing ${himA}, ${heA} 狡黠地一笑，接着沿着……的长度描摹 ${hisA} breasts to ${hisA} nipple; ${heA} never reaches them, as ${hisA} breasts steadily outpace ${himA} as ${heA} reaches outwards.`);
						break;
					case "transformation fetishist":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的屁股。当 ${heA} 注意到你在看 ${himA} 时，${heA} 带着羞涩的微笑，摆出姿势，导致 ${hisA} 的胸部从 ${hisA} 过于短小的上衣中露出来。${heA} 咯咯笑着，噘起 ${hisA} 肥大、假的嘴唇，向你吹了一个吻。`);
						break;
					case "pastoralist":
						r.push(`${HeA}的 absentmindedly 挤着一对 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 带着羞涩的微笑，跳到 ${hisA} 的脚边，导致 ${hisA} 的四对乳房从 ${hisA} 的上衣中松脱出来。${HeA} 咯咯笑着，${heA} 示范着你可以如何用胸部fuck ${himA} 的各种方式。`);
						break;
					case "maturity preferentialist":
						r.push(`${HeA}的 absentmindedly groping ${hisA} tits. When ${heA} notices you eyeing ${himA}, ${heA} 狡黠地一笑，做了一个你只能勉强揣测其含义的动作。`);
						break;
					case "youth preferentialist":
						if (V.minimumSlaveAge === 3) {
							r.push(`${HeA} 甩开 ${hisA} 的手，把 ${hisA} 的裙子往下拉，开心地抚摸着 ${himselfA}。当 ${heA} 发现你在盯着 ${himA} 看时，${heA} 迅速把 ${hisA} 的手藏到 ${hisA} 的背后，装出一副无辜的样子。`);
						} else if (V.minimumSlaveAge <= 7) {
							r.push(`${HeA} 双手举在 ${hisA} 胸口上方，开心地玩弄着 ${hisA} 的乳头。当 ${heA} 发现你在注视 ${himA} 时，${heA} 迅速扯下 ${hisA} 的吊带背心，露出了 ${hisA} 平坦的胸部，向你炫耀。`);
						} else if (V.minimumSlaveAge <= 13) {
							r.push(`${HeA} 双手垂下 ${hisA} 的短裤，正兴奋地玩弄着 ${hisA} 的阴蒂。当 ${heA} 发现你在注视 ${himA} 时，${heA} 迅速拉下 ${hisA} 的裤子，张开 ${hisA} 的双腿，迫切地希望你能缓解 ${himA} 的这种新感觉。`);
						} else {
							r.push(`${HeA} 无意识地抚摸着 ${hisA} 的乳房。当 ${heA} 发现你在注视 ${himA} 时，${heA} 悄悄地微笑，用 ${hisA} 的手沿着 ${hisA} 新的曲线滑动，同时发出诱人的呻吟。`);
						}
						break;
					case "slimness enthusiast":
						if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) {
							r.push(`${HeA} 无意识地捏着 ${hisA} 的乳头。当 ${heA} 发现你在注视 ${himA} 时，${heA} 悄悄地微笑，用 ${hisA} 的手抚摸着 ${hisA} 平坦的胸部，同时发出诱人的呻吟。`);
						} else {
							r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 小 tits。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑，然后用 ${hisA} 的手沿着 ${hisA} 柔美的身体滑动，同时发出诱人的呻吟。`);
						}
						break;
					case "body purist":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的 tits。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑，然后用 ${hisA} 的手沿着 ${hisA} 完美的曲线滑动，同时发出诱人的呻吟。`);
						break;
					case "intellectual dependency":
						r.push(`${HeA}的 absentmindedly 摸着 ${himselfA}。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑，然后在 ${hisA} 的腿张开进行第二轮之前，${heA} 情不自禁地发出湿漉漉的高潮声。`);
						break;
					case "slave professionalism":
						r.push(`${HeA}正耐心等待${hisA} ${properMaster()}的注意，如今${heA}得到了它，便行屈膝礼并询问你想要什么乐趣。`);
						break;
					case "petite admiration":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑，抬起 ${hisA} 的手臂，恳求被抱起。`);
						break;
					case "statuesque glorification":
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑，用 ${hisA} 的手沿着 ${hisA} 的腿部滑下，给你展示了 ${hisA} 的洞口。`);
						break;
					default:
						r.push(`${HeA}的 absentmindedly 摸着 ${hisA} 的胸部。当 ${heA} 注意到你在看 ${himA} 时，${heA} 悄悄地微笑，用 ${hisA} 的手沿着 ${hisA} 的曲线滑下，同时发出诱人的呻吟。`);
				}
			}
			break;
		default:
			r.push(`${HeA}是一个小小的抽象符号；当${heA}说话时，这个符号会微微发光。`);
	}

	return r.join(" ");
	// TODO: write all of the descriptions for assistant appearance
	function FSfunc() {
		/** @type {appearance} */
		const fsAppearance = {
			"normal": {
				"default": ``,
				"paternalist": ``,
				"degradationist": ``,
				supremacist: ``,
				subjugationist: ``,
				"roman revivalist": ``,
				"neoimperialist": ``,
				"aztec revivalist": ``,
				"egyptian revivalist": ``,
				"edo revivalist": ``,
				"arabian revivalist": ``,
				"chinese revivalist": ``,
				"antebellum revivalist": ``,
				"chattel religionist": ``,
				"repopulation focus": ``,
				"eugenics": ``,
				"physical idealist": ``,
				"hedonistic decadence": ``,
				"gender radicalist": ``,
				"gender fundamentalist": ``,
				"asset expansionist": ``,
				"transformation fetishist": ``,
				"pastoralist": ``,
				"maturity preferentialist": ``,
				"youth preferentialist": ``,
				"slimness enthusiast": ``,
				"body purist": ``,
				"intellectual dependency": ``,
				"slave professionalism": ``,
				"petite admiration": ``,
				"statuesque glorification": ``,
			},
			"monstergirl": {
				"default": ``,
				paternalist: `${HeA}穿着一套出人意料的保守服装：卡其裤、毛衣和眼镜。`,
				degradationist: `${HeA}把${hisA}的外貌磨砺得相当骇人：${HeA}有着可怖的獠牙，一条蛇般的舌头在獠牙间探出。`,
				supremacist: `${HisA}独特的${V.arcologies[0].FSSupremacistRace}特征仅因${hisA} monstrous appearance而更加突出，而${heA}则喜欢在${heA}不忙于其他任务时，对低等种族的奴隶进行跳吓。`,
				subjugationist: `${HisA}独特的${V.arcologies[0].FSSubjugationistRace}特征被${hisA}怪物的外貌进一步夸大。`,
				"roman revivalist": `${HeA}穿着保守的斯托拉长袍，配上${hisA}怪物般的外表，让${himA}看起来像希腊半神女神。`,
				"neoimperialist": `${HeA}穿着一套高科技战斗装甲，结合${hisA}怪物的外表，让${himA}看起来像某种恶魔般的异教皇帝。`,
				"aztec revivalist": `${HeA} 穿着传统服饰、长披风和头饰，更加凸显 ${hisA} 怪异的相貌。`,
				"egyptian revivalist": `${HeA}戴着黄金首饰和法老胡须，再加上${hisA}的动物特征，使${himA}看起来像一位埃及神明。`,
				"edo revivalist": `${HeA}把${hisA}的外貌弄成了日本风格，让${himA}看起来像个恶魔。`,
				"arabian revivalist": `${HeA}将${hisA}的外表塑造成神秘的阿拉伯风格，让${himA}看起来像个灯神。`,
				"chinese revivalist": `${HeA}把${hisA}的外貌弄成了中国风格，让${himA}看起来像个恶魔。`,
				"antebellum revivalist": `${HeA}好奇地打量着一对从${hisA}头上长出的沉重鹿角。很难察觉，但${hisA}的面容略显消瘦，几乎像骷髅一般，而${hisA}的眼睛偶尔会闪过一抹阴森的红色。`,
				"chattel religionist": `${HeA}穿着新信仰女祭司的服饰，与${hisA}恶魔般的外表形成有趣的反差。`,
				"repopulation focus": `${HeA} 怀孕得很明显；${hisA} 的肚子上布满大块隆起，显出 ${himA} 体内正在生长的卵。`,
				eugenics: `${HeA} 穿着复杂的贞操装置，使 ${hisA} 的阴茎和阴道无法使用。`,
				"physical idealist": `${HeA}相当健壮，举止充满自信。`,
				"hedonistic decadence": `${HeA}体型相当魁梧，喜欢懒洋洋地吃东西和自慰。`,
				"gender radicalist": `${HeA}的${hisA} androgyny特征更加明显，${hisA}的胸部和${hisA}的阴茎${hisA}只是显而易见的性别特征。`,
				"gender fundamentalist": `${HeA}把${himselfA}变得像一个长着鸡鸡和触手头发的恶魔小怪物能变得一样可爱。`,
				"asset expansionist": `${HeA}最近增加了${hisA}的尺寸：${hisA}的阴茎如此之大，以至于${heA}可以为它们口交，而${hisA}的胸部如此之大，以至于${heA}可以同时为${himselfA}进行乳交。`,
				"transformation fetishist": `${HeA}最近让${himselfA}变得更加奇怪：${hisA}的乳头看起来很像阴茎，而${heA}的${hisA}脚上长出了角，形成了高跟鞋。`,
				pastoralist: `${HeA}正在哺乳，不过${hisA}产出的物质看起来像精液，通常由${heA}饮用 ${himselfA}。`,
				"maturity preferentialist": `${HeA}相当成熟：${HeA}神情傲慢，${hisA}颧骨如刀锋般锐利。`,
				"youth preferentialist": `${HeA} 年轻得令人惊讶：${hisA} 的触手头发还很短，${hisA} 的角也还只是小突起。`,
				"slimness enthusiast": `${HeA}最近改变了${hisA}的外貌，使其更苗条、更健美。`,
				"body purist": `${HeA}最近将${hisA}的外貌提升至完美无瑕，拥有乳白色的皮肤和打磨过的角。`,
				"intellectual dependency": `${HeA} 注意力短暂，但很容易通过 ${hisA} 阴茎的方向看出 ${heA} 在想什么。`,
				"slave professionalism": `${HeA} 相当优雅：每个动作都从容而目的明确。`,
				"petite admiration": `${HeA} 个子矮得可爱，但同样令人畏惧。`,
				"statuesque glorification": `${HeA} 身材极其高大，举止相当有掠夺性。`,
			},
			"shemale": {
				"default": ``,
				paternalist: `${HeA}最近让${himselfA}看起来更加有气质了一些：${HeA}有了优雅的假指甲，而${hisA}的头发则堆在${hisA}的头上。`,
				degradationist: `${HeA}把${himselfA}打扮得几乎滑稽地邪恶：${HeA}涂着黑色唇膏、黑色眼线，还戴着带刺的黑色阴茎环。`,
				supremacist: `${HeA} 保持裸体，以便充分展示优越的 ${V.arcologies[0].FSSupremacistRace} 阴茎的荣耀。`,
				subjugationist: `像大多数${V.arcologies[0].FSSubjugationistRace}的次人类一样，${heA}没有自控力，一直在玩弄${hisA}勃起的阴茎，并因渴望而发出呜咽声。`,
				"roman revivalist": `${HeA} 开始喜欢斜靠在传统罗马躺椅上，并用浅盘喝酒。`,
				"neoimperialist": `${HeA}穿着一件极其紧身的连体衣，紧绷的纳米织物凸显出${hisA}沉重睾丸的隆起和${hisA}臀瓣的饱满。`,
				"aztec revivalist": `${HeA}戴着头饰、围着腰布，却遮不住${hisA}令人羡慕的资本。`,
				"egyptian revivalist": `${HeA}正把一块埃及融化香膏饼戴在${hisA}头上。`,
				"edo revivalist": `${HeA} 穿着一件短小的日式浴衣。`,
				"arabian revivalist": `${HeA}打扮${himselfA}得像个石油大亨，戴着飞行员太阳镜和头巾。`,
				"chinese revivalist": `${HeA}最近在${hisA}身上添加了各种粗俗汉字纹身。`,
				"antebellum revivalist": `${HeA}穿着一件宽松飘逸的白衬衫，展露着${hisA}的胸部，下身是紧身长裤。`,
				"chattel religionist": `${HeA} 穿着新信仰女祭司的服饰，这突显了 ${hisA} 阴茎的显眼位置。`,
				"repopulation focus": `${HeA}怀孕得非常明显，${hisA}的肚子使${himA}无法有效地与${himselfA}玩耍。`,
				eugenics: `${HisA}硕大的阴茎被束缚在一个复杂的贞操装置里。`,
				"physical idealist": `${HeA}肌肉极其发达：${HeA}因身体涂油而闪闪发亮，${hisA}的腹肌上还有腹肌。`,
				"hedonistic decadence": `${HeA}胖得不得了；${heA}不是在闲着摆弄${himselfA}，${heA}就是在猛吃零食。`,
				"gender radicalist": `${HeA} 最近以更加爱怜的细节描绘了 ${hisA} 的阴茎，添加了一些静脉和一滴精液。`,
				"gender fundamentalist": `${HeA}最近开始遮掩${hisA}的阴茎，还厚着脸皮转过身去，尽量把它藏起来。`,
				"asset expansionist": `${HeA}最近增加了${hisA}的身材尺寸：${HeA}把${hisA}的阴茎粗度增加到了和${hisA}的胳膊一样粗，而${hisA}的胸部则大得像沙滩球。`,
				"transformation fetishist": `${HisA}的乳房、臀部和嘴唇被精心绘制，使其看起来非常假。`,
				pastoralist: `${HeA} 在哺乳，而 ${hisA} 的高潮产生出滑稽而强大的精液喷射。`,
				"maturity preferentialist": `${HeA}相当成熟，清瘦的脸庞凸显出${hisA}的颧骨。`,
				"youth preferentialist": `${HeA}出奇地年轻，看起来就像一张电脑生成的、长着色情明星般阴茎的${girlA}图像所能呈现的那样天真无邪。`,
				"slimness enthusiast": `${HeA}最近改变了${hisA}的外貌，使其更苗条、更健美。`,
				"body purist": `${HeA}最近改进了${hisA}的外观，使其看起来更自然，乳房更漂亮，臀部更柔和。`,
				"intellectual dependency": `${HeA}近来经常给${himselfA}口交，表现出明显的口欲固着。`,
				"slave professionalism": `${HeA}穿着一身精致的西装，恰到好处地露出乳沟，并雅致地勾勒着${hisA}的第三条腿。`,
				"petite admiration": `${HeA}最近调整了${hisA}的高度，变得相当矮：${HeA}发现勃起比拖着${hisA}的阴茎在地面上更容易。`,
				"statuesque glorification": `${HeA} 最近调整了 ${hisA} 身高，变得非常高，包括更长的阴茎。`,
			},
			"amazon": {
				"default": ``,
				paternalist: `拥有一头长长的秀发、部落纹身、撕裂的腹肌和骨制首饰。${HeA} 的胸部比任何通过撕裂训练来维持胸部的人的自然胸部都要大。`,
				degradationist: `拥有用赭石染色的发辫、战争纹身、撕裂的腹肌，以及由人类骨头制成的首饰。${HeA}的胸部自然比任何撕裂者能维持的都要大。`,
				supremacist: `穿着融合了数个历史上 ${V.arcologies[0].FSSupremacistRace} 文化的精英战士元素的盔甲，唤起往昔时代的荣光。`,
				subjugationist: `留着狂野凌乱的头发，身穿破烂的兽皮，佩戴粗糙的骨制首饰。`,
				"roman revivalist": `穿着罗马辅助军的盔甲，配有锁子甲和绘有你生态城标志的椭圆盾牌。`,
				"neoimperialist": `穿着一整套先进的动力战斗装甲，涂着你的颜色，你家族的纹章醒目地展示在一面巨大的全息塔盾上。`,
				"aztec revivalist": `${heA}身穿最伟大战士的战袍，手持长矛和盾牌，气势逼人。`,
				"egyptian revivalist": `穿着简单的白色亚麻连衣裙，画着深色眼影，穿着凉鞋，让${himA}看起来像是个来到尼罗河之地的蛮族移民。`,
				"edo revivalist": `身穿一件日本武士的长袍，腰带里插着一对刀剑。`,
				"arabian revivalist": `赤着胸膛，穿着宽松的灯笼裤，${hisA}腰间缠着一条宽大的丝绸腰带，腰带上插着一把弯刀。`,
				"chinese revivalist": `身穿用绳子束腰的宽松丝绸长袍，手持一根朴素的武僧长杖。`,
				"antebellum revivalist": `穿着一件没扣扣子的邦联军外套，露出宽松的低领衬衫。${HeA}一侧胯部挂着老式左轮手枪，另一侧佩着骑兵军刀。${HeA}自信地挺起${hisA}胸膛，让你能好好欣赏${hisA}衬衫内的风光。`,
				"chattel religionist": V.arcologies[0].FSChattelReligionistLaw2 === 1 ? `身上绘有你宗教的圣徽，裸露的 ${hisA} 身体上。${HisA} 长长的金发如金色的荣耀般从 ${hisA} 的背部倾泻而下。` : `身穿十字军锁子甲。${HisA}一头金色长发如金色荣光般垂落在${hisA}罩袍背后。`,
				"repopulation focus": `有着巨大的肚子。里面过大的胎儿凶猛地踢动扭动，急切地想要出生。`,
				eugenics: `带有复杂的骨制贞操带阻挡着 ${hisA} 阴道。`,
				"physical idealist": `其肌肉被细致入微地精心描绘。`,
				"hedonistic decadence": `一层厚厚的脂肪覆盖着 ${hisA} 肌肉发达的身体。${HeA} 通常用 ${hisA} 肩膀扛着一只吃了一半的烤猪。`,
				"gender radicalist": `肌肉如此发达，以至于${heA}最近变得相当雌雄莫辨。`,
				"gender fundamentalist": `其发达的肌肉并未减损${hisA}的女性美。`,
				"asset expansionist": `其巨大的肌肉轻松支撑着${hisA}同样过大的胸部和臀部。`,
				"transformation fetishist": `肌肉发达得几乎不自然。`,
				pastoralist: `穿着牛仔背带裤、袖子被 ${hisA} 二头肌绷紧的格子衬衫和橡胶靴，一顶牛仔帽向后推在 ${hisA} 漂亮的头上。`,
				"maturity preferentialist": `有着灰白相间的条纹贯穿 ${hisA} 长长的秀发。${HeA} 的胸部自然发育得比任何通过锻炼都能维持的都要大。`,
				"youth preferentialist": `其天真外表掩盖了 ${hisA} 的强壮肌肉。${HeA} 的胸部比任何撕裂者可能维持的自然胸部都更大。`,
				"slimness enthusiast": `有着长长的飘逸长发、部落纹身、撕裂的腹肌和骨头珠宝。${HisA} 的胸部通常被 ${hisA} 的饰品遮住。`,
				"body purist": `穿着逼真的部落${womanA}编织的珠宝和贝壳珠饰服装。${HeA}的天然乳房比任何撕裂者都大，这是任何人都无法维持的。`,
				"intellectual dependency": `肌肉远比头脑发达。`,
				"slave professionalism": `敏锐的头脑与${hisA}那健壮的身体相得益彰。`,
				"petite admiration": `尽管${hisA}身材矮小，仍能把${hisA}同龄人摔得服服帖帖。`,
				"statuesque glorification": `很少有人有机会逃脱被抱走带去性交的命运。`,
			},
			"businesswoman": {
				"default": ``,
				paternalist: `身穿剪裁完美的西装，${hisA} 银金色的头发向后梳过 ${hisA} 肩膀。${HisA} 的衣着保守，却遮不住 ${hisA} 丰满的曲线。`,
				degradationist: `穿着铁灰色西装，${hisA}的头发盘成一丝不苟的发髻。${HeA}涂着深红色口红，表情带着掠食者的意味。`,
				"supremacist": `穿着剪裁完美的西装。${HeA}说话时${heA}会使用两种不同的语气：与${hisA} ${V.arcologies[0].FSSupremacistRace}同等者交谈时是恭敬的语气，与低等种族打交道时则是严厉而专横的语气。`,
				"subjugationist": `穿着得体、略有穿用痕迹的西装。${HeA}说话带着刻板印象中的${V.arcologies[0].FSSubjugationistRace}口音，但除此之外完全是完美顺从的秘书典范。`,
				"roman revivalist": `穿着适合体面罗马贵妇的精致斯托拉长袍，${hisA}的头发盘成复杂的发式。`,
				"neoimperialist": `穿着为${hisA}的全息身体完美定制的优雅黑色西装，你认出这是旧世界时尚的最新款式。`,
				"aztec revivalist": `穿着朴素的惠皮尔衫，${hisA} 的头发编成两条马尾。${HeA} 宛如静谧优雅的化身。`,
				"egyptian revivalist": `身穿简洁的白色亚麻连衣裙，涂着黑色眼影，脚穿凉鞋，神情安详。`,
				"edo revivalist": `身穿精致和服，脚踩木屐、穿着足袋，神情无比安详。`,
				"arabian revivalist": `穿着定制的西装，戴着丝绸头巾和飞行员太阳镜，让${himA}看起来像个小小的石油女继承人。`,
				"chinese revivalist": `穿着保守的丝绸旗袍。${HisA}的头发向后挽成发髻，用几根筷子固定。`,
				"antebellum revivalist": `身穿礼服外套和马甲，头戴一顶漂亮的礼帽。`,
				"chattel religionist": `身穿剪裁合体的西装。${HeA}的项链上有一个显眼的宗教标志，垂在${hisA}丰满的胸前。`,
				"physical idealist": `穿着量身定制的西装。${HeA}的身材比例让人一眼就能看出${heA}有锻炼。`,
				"hedonistic decadence": `穿着定制的西装。${HeA}的身材比例让人一眼就看出${heA}一天结束后喜欢喝上一杯好酒。`,
				"repopulation focus": `穿着一套剪裁合体的西装，专为容纳${hisA}怀孕的腹部而定制。`,
				"eugenics": `穿着一套不错的西装，${hisA}手臂上带着精英的徽记。${HisA}的西装紧绷着，勉强包住${hisA}的肚子，那肚子里怀着另一位精英的孩子。`,
				"gender radicalist": `穿着得体的西装。${HeA}最近改变了${hisA}的外貌，使${himselfA}显得相当中性。`,
				"gender fundamentalist": `穿着得体的西装。${HeA} 最近改变了 ${hisA} 的外表，让 ${himselfA} 更有女性气质，表情更柔和，一头漂亮的银金色头发垂在一侧肩上。`,
				"asset expansionist": `穿着一套得体的西装，尽管 ${heA} 的胸部几乎和 ${heA} 一样大，但西装依然完美地贴合着 ${himA}。`,
				"transformation fetishist": `穿着一套得体的西装，胸部被精心塑造得高耸完美，足以让人误以为是植入的假体。`,
				"pastoralist": `在格子衬衫和牛仔裤外面套着一件西装外套。`,
				"maturity preferentialist": `穿着得体的西装。${HeA} 最近任由 ${hisA} 的外貌变得更加成熟，让 ${hisA} 的头发变白，并为 ${hisA} 的脸增添了几分迷人的岁月痕迹。`,
				"youth preferentialist": `穿着得体的西装。${HeA}最近改善了${hisA}的外貌，让${hisA}看起来更年轻，把${hisA}的头发染成了纯金色，还涂着色调更柔和的唇膏。`,
				"slimness enthusiast": `穿着一套得体的西装。${HeA}看起来年轻，尽管${hisA}表情严肃，而${hisA}的胸部优雅地小巧。`,
				"body purist": `穿着西装。${HeA}最近改善了${hisA}的外貌，使其看起来更自然，一缕散落的发丝从${hisA}发髻中逃出，漂亮地垂落在${hisA}胸前。`,
				"intellectual dependency": `穿着一件小了两号的西装。${HisA}的乳房几乎要爆开${hisA}的纽扣，${hisA}的裙子遮掩不了任何东西，而${hisA}的胸沟则成了一个方便的储物空间。`,
				"slave professionalism": `穿着剪裁考究的西装，完美贴合 ${hisA} 的曲线，${hisA} 的银金色头发编成辫子垂在 ${hisA} 背后。一副半框眼镜告诉你不要浪费 ${hisA} 的时间。`,
				"petite admiration": `穿着为${hisA}娇小身材量身定制的西装。`,
				"statuesque glorification": `穿着一套为${hisA}高大身形量身定制的西装。很少有人能比得上${himA}。`,
			},
			"goddess": {
				"default": ``,
				"paternalist": `拥有肿胀的乳房和一个巨大的怀孕腹部。${HeA}只穿着一件轻薄的白色吊带睡衣，覆盖着${hisA}晒成古铜色的皮肤，头上戴着一顶编织的雏菊冠。`,
				"degradationist": `拥有肿胀的臀部和乳房以及一个巨大的怀孕腹部。${HeA}除了${hisA}突出的阴蒂、肚脐和乳头上的钢制穿刺外，其他部位都赤裸。`,
				"supremacist": `有着肿胀的乳房和硕大的孕肚。${HeA}在${hisA}头上戴着金色冠冕，而${hisA}除此之外赤裸的身躯是${V.arcologies[0].FSSupremacistRace}种族神圣之美的光辉典范。`,
				"subjugationist": `有着肿胀的臀部和乳房以及巨大的怀孕腹部。${HeA}除了头上的一顶枯萎的花冠和${hisA}手腕和脚踝上的铁镣外，其他地方都是裸露的。`,
				"roman revivalist": `臀部丰满肿胀，挺着个大孕肚。${HeA}穿着宽松的斯托拉长袍，${hisA}卷曲的红褐色头发里编着几十朵花。`,
				"neoimperialist": `挺着起伏的孕肚。你家族的纹章烙印在${hisA}的子宫上，仿佛未出生的孩子已经是你的财产。`,
				"aztec revivalist": `像太阳女神般光彩照人；${hisA}饱满的肚子令所有看见${himA}的人心生敬畏与尊重。`,
				"egyptian revivalist": `手持带有阿努比斯头的权杖。${HeA}戴着镀金头饰和亚麻短裙，但露出${hisA}的胸部和怀孕的腹部，如同青铜般闪耀。`,
				"edo revivalist": `${hisA}肿胀的臀部和孕肚被一件红色留袖和服松松地裹着。${HisA}如瀑布般的黑发由一个形似尖尖狐耳的大梳子固定着。`,
				"arabian revivalist": `臀部和乳房肿胀，腹部隆起明显。 ${HeA} 被包裹在 ${himselfA} 的白色丝绸中，但只有 ${hisA} 面部的面纱是不透明的。`,
				"chinese revivalist": `${HisA}肿胀的臀部与孕肚在缀满花朵和刺绣的彩色丝绸长袍下几乎遮掩不住。`,
				"antebellum revivalist": `臀部和乳房肿胀，腹部隆起明显怀孕的肚子。${HeA}戴着弗里吉亚帽，身着由邦联旗帜制成的长袍。一侧丰满的乳房刻意裸露出来。${HeA}是哥伦比亚，美洲的女神`,
				"chattel religionist": `胸部丰满，腹部隆起怀孕的肚子。${HeA}被一圈光晕环绕，铂金色的长发如天使般飘逸，怀中抱着几个小天使。`,
				"physical idealist": `身材修长且充满运动感，尽管怀着 ${hisA} 肥大的肚子。${HeA} 身体裸露，除了头戴一顶花冠，${hisA} 的羞涩仅由 ${hisA} 流动的头发所保护。`,
				"hedonistic decadence": `面容柔软，体型丰腴。${HisA}的腹部非常肥胖，以至于一开始很难看出${heA}怀孕了。${HeA}除了头戴花冠外全身赤裸，${hisA}的 modesty 仅由${hisA}飘逸的长发保护。`,
				"repopulation focus": `拥有肿胀的乳房和一个巨大的怀孕腹部。${HeA}除了头上的花冠外，全身赤裸，${hisA}的羞耻仅由${hisA}飘逸的头发保护。`,
				"eugenics": `拥有肿胀的臀部和乳房以及一个巨大的怀孕腹部。${HeA}非常美丽，骄傲地在${hisA}的乳房上佩戴着精英的标志。`,
				"gender radicalist": `尽管如果没有圆隆的孕肚，${heA}几乎会显得雌雄莫辨。${HisA}的短发和飘逸长袍掩盖了其他任何女性特征。`,
				"gender fundamentalist": `臀部和乳房肿胀，腹部隆起，怀有巨大的胎儿。 ${HeA} 除了头戴一顶玫瑰花冠外，全身赤裸，对 ${hisA} 辐射般的身体毫不遮掩。`,
				"asset expansionist": `${hisA} 的巨大怀孕肚子几乎被 ${hisA} 巨大的乳房所掩盖。${HeA} 除了 ${hisA} 长发中编织的向日葵外，其余部分都是裸露的。`,
				"transformation fetishist": `穿着彩虹色的花朵和乳胶贴片。即使怀孕了，${hisA} 的乳房和臀部依然过于紧实，不像是自然的，就像一个忘记服用 ${hisA} 避孕药的色情明星。`,
				"pastoralist": `拥有硕大的乳房，乳汁如泉水般流下${hisA}怀孕的腹部。${HeA}除了夹在${hisA}头发中的野花外，全身赤裸。`,
				"maturity preferentialist": `仅用${hisA}巨大的臀部和一顶花环来保护${hisA}的 modesty。${HisA}的妊娠纹和笑纹表明${heA}所怀的 child 并不是${hisA}第一个。`,
				"youth preferentialist": `拥有肿胀的乳房和一个巨大的怀孕肚子。${HeA} 除了头上戴了一圈洋甘菊花环外，全身赤裸，而 ${hisA} 的身体则散发着青春活力。`,
				"slimness enthusiast": `${hisA}隆起的怀孕腹部主导着${hisA}原本匀称的身材。${HeA}除了头上的花环外赤裸着身体，${hisA}的 modesty 只有靠${hisA}飘逸的长发来保护。`,
				"body purist": `拥有肿胀的臀部和乳房以及一个大而怀孕的腹部。 ${HeA} 除了头上戴着一顶花冠外， ${hisA} 的矜持仅由 ${hisA} 流动的头发保护。`,
				"intellectual dependency": `有着隆起的臀部和乳房以及一个大大的怀孕的肚子。${HeA}除了头戴一顶花冠外全身赤裸，毫无羞耻感。`,
				"slave professionalism": `${hisA}肿胀的臀部和孕肚被一件优雅的和服松松地裹着。${HeA}散发着经验丰富的气息。`,
				"petite admiration": `${hisA}巨大的怀孕腹部完全主导着${hisA}矮小的身高。${HeA}除了头上的花环外赤裸着身体，${hisA}的 modesty 只有靠${hisA}飘逸的长发来保护。`,
				"statuesque glorification": `拥有肿胀的乳房和巨大的怀孕腹部以适应${hisA}高大的身形。${HeA}除了头戴花冠外全身赤裸，${hisA}的羞涩仅由${hisA}流动的头发保护。`,
			},
			"hypergoddess": {
				"default": ``,
				"paternalist": `${HeA}最近让${himselfA}看起来稍微优雅一点：${HeA}有精致的假指甲，${hisA}的头发堆在${hisA}的头上。偶尔有液体从${hisA}的裆部流下，伴随着一个健康的婴儿。`,
				"repopulation focus": `${HeA} 趴在${hisA}新改造的肚子上。它从四面八方大幅鼓起，把${himA}高高托离地面。`,
				"eugenics": `${HeA} 出现为一个丑陋且邋遢的奴隶 ${girlA}，怀有数百个次人类的后代。${HisA} 巨大的腹部布满隆起，隐隐约约地移动着。一个畸形的、顽皮的孩子会周期性地从 ${hisA} 被毁坏的阴道中爬出来。`,
				"degradationist": `${HeA}最近让${himselfA}看起来几乎滑稽地邪恶：${HeA}涂着黑色口红和黑色眼线。许多铆钉覆盖着${hisA}隆起的腹部，一个大而沉重的戒指穿过${hisA}突出的肚脐。液体不断从${hisA}张开的阴道中渗出，一个婴儿被几条交叉的锁链在分娩过程中固定着。`,
				"supremacist": `${HeA}全身赤裸，只在${hisA}头上戴着一顶金色冠冕，那是${V.arcologies[0].FSSupremacistRace}种族神圣统治权的象征。偶尔会有一股液体从${hisA}胯下流出，并伴随一个健康的${V.arcologies[0].FSSupremacistRace}婴儿。`,
				"subjugationist": `${HeA}被锁在一张大床上，铁链迫使${hisA}的双腿张开，将${hisA}张开的阴户暴露在外。偶尔有液体从${hisA}的阴部流下，伴随着一个健康茁壮的${V.arcologies[0].FSSubjugationistRace}奴隶婴儿。`,
				"roman revivalist": `${HeA} 喜欢斜躺在传统的罗马卧榻上，用浅碟喝酒。偶尔会有一股液体从 ${hisA} 胯下流出，同时还有一个健康的婴儿。`,
				"neoimperialist": `${HeA} 把 ${himselfA} 打扮成一位发光女神，${hisA} 头顶始终环绕着一圈金色光环。偶尔会有一股液体从 ${hisA} 胯下流出，同时还有一个健康的婴儿。`,
				"aztec revivalist": `${HeA}像太阳女神一样发光；看见${himA}的所有人都会对${hisA}那孕育生命般的腹部心生敬畏与尊重。在${himA}面前献上的每一次牺牲，都伴随着又一个生命降临世间。`,
				"egyptian revivalist": `${HeA}在${hisA}头上戴着一块埃及式融化香水蛋糕。偶尔会有一股液体连同健康的婴儿一起从${hisA}胯部流出。`,
				"edo revivalist": `${HeA}穿着一件短小的日式浴衣。偶尔会有液体从${hisA}胯下流出，同时还带着一个健康的婴儿。`,
				"arabian revivalist": `${HeA}用丝绸床单把${himselfA}打扮得像石油大亨的生育母体。偶尔会有一股液体从${hisA}的胯间流出，同时还伴随着一个健康的婴儿。`,
				"chinese revivalist": `${HeA}最近在${hisA}的身体上添加了各种粗俗汉字的纹身。偶尔会有一股液体从${hisA}的胯间流出，同时还伴随着一个健康的婴儿。`,
				"antebellum revivalist": `${HeA}穿着一件用邦联旗制成的长袍，被${hisA}的肚子撑得鼓鼓的。偶尔会有一股液体从${hisA}胯下流出，伴随一个健康的婴儿。`,
				"chattel religionist": `${HeA}穿着新信仰女祭司的服装，将${hisA}的肚子醒目地勾勒出来。偶尔会有一股液体从${hisA}胯下流出，伴随一个健康的婴儿。`,
				"physical idealist": `${HeA}极其肌肉发达：${HeA}能轻松地把${hisA}巨大的肚子从地板上举起来。`,
				"hedonistic decadence": `${HeA}'极其肥胖，但这丝毫没能遮掩 ${hisA} immense dome of a belly. ${HeA} 总在吃着油腻的东西，或大口吸吮着 ${hisA} own milk; the only thing hungrier than ${himA} is ${hisA} brood. Occasionally a stream of liquid pours from ${hisA} 胯间流出，同时还有一个丰满健康的婴儿。`,
				"gender radicalist": `${HisA} 的腹部被一根巨大的阴茎和一对硕大而粗糙的睾丸顶起。偶尔，一股液体从 ${hisA} 的胯部流下，伴随着一个健康的婴儿。与此同时，${heA} 在 ${hisA} 的尿道中剧烈地射出精液，随后又爆发出更多的精液和一个婴儿。`,
				"gender fundamentalist": `${HisA} 的肚子最近变得极其巨大：${heA}'s 在场时，它几乎占满你的整张桌子。${HeA} 不断从 ${hisA} 的腰间生出孩子。`,
				"asset expansionist": `${HeA}最近扩大了${hisA}的资产规模：${hisA}的胸部比${hisA}的腹部更占你的办公桌空间。`,
				"transformation fetishist": `${HisA}的乳房、臀部和嘴唇被精心绘制，使其看起来非常假。`,
				"pastoralist": `强大的乳汁喷射从 ${hisA} 桌子大小的胸部中流出。`,
				"maturity preferentialist": `${HeA}相当成熟；${hisA}的肚子上布满妊娠纹。`,
				get "youth preferentialist"() {
					if (V.minimumSlaveAge >= 18) {
						return `${HeA}刚步入成年，就已经有了比大多数女性一生都多的孩子。${HeA}倚靠在${hisA}巨大的腹部上，另一个孩子正从${hisA}年轻的阴道中出生。`;
					} else if (V.minimumSlaveAge > 12) {
						return `${HeA}刚刚进入${hisA}的青春期，被${hisA}巨大的腹部牢牢固定着。${HisA}试图移动的尝试经常被中断，因为另一个孩子正试图从${hisA}紧闭的阴户中挤出来。`;
					} else if (V.minimumSlaveAge > 6) {
						return `${HeA}只是一个年轻的${girlA}，但已经生过的孩子数量比大多数女性一生中生的还要多。${HeA}高兴地拥抱${hisA}巨大的腹部，${hisA}拥抱的力量迫使乳汁从${hisA}的乳房中涌出，婴儿则从${hisA}的阴部中出生。`;
					} else {
						return `${HeA}'s surprisingly young; ${heA} happily bounces atop ${hisA} mammoth belly, forcing milk out of ${hisA} breasts and babies out of ${hisA} crotch.`;
					}
				},
				"slimness enthusiast": `${HisA}巨大的孕肚完全盖过了${hisA}原本纤细的身形。`,
				"body purist": `${HeA}最近改进了${hisA}的外观，使其看起来更自然，乳房更漂亮，臀部更柔和。`,
				"intellectual dependency": `${HeA}早已无法用手指刺激${himselfA}，但每当分娩时都伴随着高潮，所以这并不重要。`,
				"slave professionalism": `${HeA}穿着一件飘逸的连衣裙，内藏一层用来容纳${hisA}的新生儿，直到${heA}被遣散。偶尔${heA}会轻微颤抖，精打细算地在最不造成干扰的时候分娩。`,
				"petite admiration": `${HeA}根本不可能靠${hisA}自己移动，因为${hisA}巨大的肚子早已把${hisA}娇小的身体托离了地面。`,
				"statuesque glorification": `${HeA}的${hisA}身高大幅增加，但${hisA}那巨大的肚子也按比例变大了。偶尔会有一股液体从${hisA}胯下涌出，伴随一个相当瘦长的婴儿。`,
			},
			"schoolgirl": {
				"default": ``,
				"paternalist": `穿着一条长格纹裙和一件干净的白衬衫。${HeA}尽${hisA}所能让自己看起来尽可能端庄，而考虑到${hisA}的职责，这往往一点也不端庄。`,
				"degradationist": `穿着格子裙和白衬衫，尽管 ${heA} 把裙子提得很高，几乎露出了全部，还撕开了衬衫，露出 ${hisA} 非常挺拔的胸部。`,
				"supremacist": `穿着格纹裙和白衬衫。${HeA}不停地做笔记、研读最新教材，满足${V.arcologies[0].FSSupremacistRace}种族对知识的渴求。`,
				"subjugationist": `穿着格子裙和白衬衫。${HeA}说话带着典型的${V.arcologies[0].FSSubjugationistRace}口音，给人一种还有很多东西要学的交换生的印象。`,
				"roman revivalist": `穿着 ${girlA} 的斯托拉长袍，头发 ${hisA} 梳成上层罗马女性的发髻。${HeA} 通常携带蜡板和刻刀。`,
				"neoimperialist": `穿着端庄得体的校服，家族徽章在 ${hisA} 胸袋上。${HisA} 短款格子裙偶尔会翻起，露出一点 ${hisA} 全息内衣的痕迹。`,
				"aztec revivalist": `只穿着一件外衫。${HisA}可爱的小腿与${hisA}的双马尾相得益彰。`,
				"egyptian revivalist": `穿着一条简单的白色亚麻短裙、烟熏眼影、凉鞋，上身完全裸露，露出${hisA}饱满的年轻乳房。`,
				"edo revivalist": `穿着一件简朴的和服，适合一位端庄的传统日本女性。`,
				"arabian revivalist": `穿着长长的格子裙、干净的白衬衫，戴着头巾，让${himA}看起来像一位就读于西方学校的阿拉伯${girlA}。`,
				"chinese revivalist": `穿着格子裙和白衬衫。${HisA}的头发向后挽成发髻，用几根筷子固定着。`,
				"antebellum revivalist": `穿着极其保守的服装。${HeA} 穿着白色长袖衬衫，下摆塞进及踝长裙里。${hisA} 的衣领上别着一个色彩鲜艳的蕾丝蝴蝶结。`,
				"chattel religionist": `穿着格子裙和白衬衫。${HeA}的脖子上戴着一条显眼的宗教符号项链，正好位于${hisA}丰满的胸部位置。`,
				"physical idealist": `穿着格子裙、白衬衫和运动鞋。${HeA}通常让${himselfA}因运动而面色泛红，仿佛${heA}刚上完体育课。`,
				"hedonistic decadence": `穿着格子裙和一件白衬衫。${hisA}衬衫的纽扣难以抵挡${hisA}丰满的身躯，而${hisA}裙子向上滑到${hisA}丰满的臀部，露出${hisA}的内裤。`,
				"repopulation focus": `穿着格子裙和白衬衫，不过由于 ${hisA} 日渐隆起的孕肚，${hisA} 的衬衫被撑得往上缩。看来 ${heA} 找到了另一种支持 ${hisA} 队伍的方式。`,
				"eugenics": `穿着格子裙和白衬衫。人们常能看到${HeA}在学习，立志成为社会精英中的正直一员。`,
				"gender radicalist": `穿着格子裙和白衬衫。${HeA}最近改变了${hisA}的外貌，使${himselfA}显得相当中性。`,
				"gender fundamentalist": `穿着格纹裙和白衬衫。${HeA}最近改变了${hisA}的外貌，让${himselfA}尽可能可爱、女性化，${heA}经常脸红。`,
				"asset expansionist": `穿着格子裙和白衬衫。${HisA}的胸部对于${hisA}看起来的年龄来说大得不现实，${hisA}紧绷的衬衫纽扣之间可以看到完美的肌肤。`,
				"transformation fetishist": `穿着格子裙和白衬衫。 ${HisA} 的乳房被设计成看起来像 ${heA} 在 ${hisA} 生日时得到了一对假乳房。`,
				"pastoralist": `穿着格子裙和白衬衫。每个${hisA}乳头上方都有一个小湿斑。`,
				"maturity preferentialist": `穿着格子裙和白衬衫。${HisA}的短裙露出粉红色的臀部，看起来就像老师刚打过${himA}的屁股一样。`,
				"youth preferentialist": `穿着格子裙和白衬衫。${HeA} 看起来相当年轻天真，描绘的是 ${himselfA} 一遇到下流的事就脸红。`,
				"slimness enthusiast": `穿着格子裙和白衬衫。${HeA} 看起来非常年轻和天真，而 ${hisA} 的胸部优雅地小巧。`,
				"body purist": `穿着格子裙和白衬衫。${HeA}最近改善了${hisA}的外貌，使其看起来更自然，带着雀斑和迷人的微笑。`,
				"intellectual dependency": `穿着格子裙和白衬衫，不过${hisA}上衣没有扣扣子，${hisA}下装什么也遮不住。${HeA}通常会让${himselfA}脸红并吮吸棒棒糖。`,
				"slave professionalism": `穿着长款格子裙和干净的白衬衫；是完美的班长，认真对待${hisA}的职责。`,
				"petite admiration": `穿着格纹裙和一件对${himA}来说稍大的白衬衫。${HeA}最近改变了${hisA}的外貌，让${himselfA}尽可能矮小可爱。`,
				"statuesque glorification": `穿着露出大片腿部的格纹裙，以及一件勉强遮住${hisA}肚脐的白衬衫。${HeA}最近成长了不少。`,
			},
			"loli": {
				"default": ``,
				"paternalist": `${girlA} 穿着可爱的粉色连衣裙。`,
				"supremacist": `${girlA}穿着短裤和一件粉色T恤，正面印着“${properMaster()}的小${V.arcologies[0].FSSupremacistRace}公主”的字样。`,
				"subjugationist": `奴隶${girlA}只戴着一个皮项圈，正竭尽${hisA}全力想让主人感到骄傲。`,
				"roman revivalist": `${girlA} 穿着 ${girlA} 的斯托拉长袍。`,
				"neoimperialist": `${girlA}穿着小小的学生校服，还配有一条迷你格子裙。`,
				"aztec revivalist": `${girlA} 只穿着一件外衫；${hisA} 可爱的小腿配上${hisA}双马尾更显俏皮。`,
				"egyptian revivalist": `${girlA}身穿朴素的白色亚麻连衣裙，画着黑色眼影，脚穿凉鞋。`,
				"edo revivalist": `${girlA} 穿着一件对 ${himselfA} 来说过大的和服。`,
				"arabian revivalist": `${girlA} 穿着一件朴素的亚麻连衣裙，戴着头巾。`,
				"chinese revivalist": `${girlA} 穿着可爱的丝绸旗袍。`,
				"antebellum revivalist": `${girlA} 穿着可爱的蕾丝长裙。`,
				"chattel religionist": `${girlA}穿着新信仰女祭司的服装。`,
				"repopulation focus": `${girlA}穿着宽松的连衣裙；腹部因${hisA}怀孕而明显隆起。`,
				"eugenics": `奴隶${girlA}除了一条过于复杂的贞操带外一丝不挂，正尽${hisA}最大努力让主人感到骄傲。`,
				"degradationist": `${girlA}穿着一件过大的V领T恤。领口低到足以展示${hisA}挺括的一个罩杯乳房以及穿过它们的穿刺装饰。`,
				"physical idealist": `${girlA}穿着鞋罩和紧身衬衫。${HeA}有时会让${himselfA}满身是汗，仿佛刚运动完。`,
				"hedonistic decadence": `${girlA}穿着勉强套过${hisA}大屁股的腿套和一件紧身上衣，上衣卷到了${hisA}圆鼓鼓的肚子上。看来有人从体育课上溜出来了。`,
				"gender radicalist": `${girlA}穿着短裤和T恤。${HeA}最近改变了${hisA}的外表，让${himselfA}显得相当中性。`,
				"gender fundamentalist": `${girlA}穿着裙子和白衬衫。${HisA}微微隆起的肚子从${hisA}衬衫下露出来，每当你瞥见它，${himA}就会脸红。`,
				"asset expansionist": `${girlA} 穿着校服泳衣。${HisA} 的乳房对 ${hisA} 年轻的年龄来说过于巨大，不雅地从 ${hisA} 泳衣的肩带中溢出。`,
				"transformation fetishist": `${girlA} 穿着超短裤和T恤。乍一看，像是 ${heA} 往 ${hisA} 衬衫里塞了两个过度充气的气球，但仔细一看就会发现，那是夸张得离谱的植入物。`,
				"pastoralist": `${girlA} 穿着短裤和一件白衬衫。每个 ${hisA} 的乳头上方都有一个小湿斑。`,
				"maturity preferentialist": `${girlA}穿着校服。${HeA}不停揉着${hisA}的屁股，看起来就像老师刚打了${himA}。`,
				"youth preferentialist": `${girlA}穿着一条童裙。${HeA}看起来只比${num(V.idealAge.clamp(V.minimumSlaveAge, 12))}大不了多少。`,
				"slimness enthusiast": `${girlA}穿着短裤和白衬衫。${HeA}看起来极其瘦弱。`,
				"body purist": `${girlA}。${HeA}最近改善了${hisA}的外表，使其更显自然，带着雀斑和迷人的笑容。`,
				"intellectual dependency": `${girlA}一丝不挂。微风拂过很舒服，而${heA}根本不懂何谓羞耻。`,
				"slave professionalism": `${girlA}穿着一条长长的黑色连衣裙。${HeA}正努力${hisA}尽自己最大的努力来保持${himselfA}的镇定，成长为一个合格的年轻${womanA}。`,
				"petite admiration": `${girlA}穿着一件对${himA}来说过大的连衣裙。${HisA}娇小的身形简直是在讨要背背。`,
				"statuesque glorification": `${girlA}穿着一件太小的连衣裙。${HeA}成长得很快，但如果${heA}想在人群中脱颖而出，还有很长的路要走。`,
			},
			"preggololi": {
				"default": ``,
				"paternalist": `肚子，穿着一条可爱的粉色连衣裙。中间被 ${hisA} 不断隆起的肚子绷得紧紧的。`,
				"supremacist": `肚子，穿着一件可爱的黄色连衣裙。${HeA}小心翼翼地抱着${hisA}隆起的肚子，自豪地散发着光芒，因为${V.arcologies[0].FSSupremacistRace !== 0 ? addA(V.arcologies[0].FSSupremacistRace) : ""}孩子正在她的肚子里成长。`,
				"subjugationist": `肚子，身上只戴着一个妊娠生物监测项圈。项圈的显示屏上写着“还怀着2个${V.arcologies[0].FSSubjugationistRace}次等人！”，${girlA}偶尔会把它大声念给${himselfA}听。`,
				"roman revivalist": `肚子裹着${girlA}的斯托拉长袍。`,
				"neoimperialist": `肚子，穿着小学生的小号校服，配一条迷你格子裙。${HisA} 的肚子在棉布衬衫下鼓起来。`,
				"aztec revivalist": `肚子，只穿着一件罩衫，勉强遮住${hisA}圆滚滚的腹部；${hisA}可爱的小腿与${hisA}双马尾相得益彰。`,
				"egyptian revivalist": `腹部，穿着鼓胀的白色亚麻连衣裙，画着黑色眼影，脚穿凉鞋。`,
				"edo revivalist": `腹部穿着一件对${himselfA}来说过于宽大的和服，但丝毫不能分散对${hisA}肿胀腹部的注意。`,
				"arabian revivalist": `腹部，穿着鼓胀的亚麻连衣裙，裹着头巾。`,
				"chinese revivalist": `腹部裹着紧身丝绸旗袍。`,
				"antebellum revivalist": `腹部撑起一件鼓鼓的蕾丝长裙。`,
				"chattel religionist": `腹部裹着新信仰女祭司的服饰。`,
				"repopulation focus": `肚子。${HeA}最近调整了${hisA}怀孕的尺寸，让它变得更大了。${HisA}隆起的臀部和胸部从${hisA}的短裤和吊带背心中溢出，偶尔还能看到${hisA}八胞胎踢动的腿。`,
				"eugenics": `腹部，或者说， ${heA} 本来的样子。 ${HisA} 的贞洁带已经被撕裂， ${hisA} 的腹部因非人般的后代而异常肿胀。偶尔，一个畸形的、顽皮的孩子会从 ${hisA} 被侵犯的阴道中挣扎着爬出来。`,
				"degradationist": `腹部穿着一件敞开的背心和一条丁字裤。它展示了 ${hisA} 穿刺过的乳白色B杯乳房和肿胀的怀孕腹部。一根大铁杆穿过 ${hisA} 突出的肚脐。`,
				"physical idealist": `肚子，穿着马裤和一件紧身的衬衫。${HisA}的衬衫在${hisA}隆起的肚子上滑动，${hisA}逐渐变大的臀部很好地填满了${hisA}的马裤。${HeA}带着一副沮丧的表情抱着${hisA}的肚子，知道这限制了${hisA}的活动。`,
				"hedonistic decadence": `肚子，靠坐在椅子上，面前有一大碗零食。${HeA} 打了个嗝，开心地拍了拍 ${hisA} 的肚子。`,
				"gender radicalist": `肚子，穿着短裤和T恤。${HisA}中性化的外表让${himA}看起来像个怀孕的男孩。`,
				"gender fundamentalist": `肚子，穿着裙子和白衬衫。${HeA}怀着三胞胎，肚子大得惊人。每当${heA}注意到你的目光，${HeA}就会脸红并轻拍${hisA}的肚子。`,
				"asset expansionist": `腹部，穿着校泳衣。${HisA}的胸部对于${hisA}年轻的年龄来说夸张地巨大，丰满地围绕着${hisA}泳衣的肩带。${HisA}的泳衣因为${hisA}日益膨胀的腹部而在中间部分非常紧绷。`,
				"transformation fetishist": `肚子，穿着短裤和T恤。乍一看像是${heA}往${hisA}衬衫里塞了两个充气过度的气球，但仔细一看，会发现那是荒唐的植入物。它们坐落在${hisA}隆起的肚子上方。`,
				"pastoralist": `腹部穿着短裤和一件白衬衫。每个${hisA}乳头上方都有一个小湿斑。${HisA}乳房因${hisA}怀孕和挤奶而膨胀到了C杯。`,
				"maturity preferentialist": `腹部，穿着校服。${HisA}的上衣解开了一些扣子，以便给${hisA}的腹部留出空间。${HeA}不停地摩擦${hisA}的臀部，看起来就像老师刚打了${himA}一顿。`,
				"youth preferentialist": `腹部，一丝不挂，因为没有任何衣物能适合${hisA}淫荡的身体。${HeA}看起来不过三岁出头，正躺在${hisA}那比例巨大的腹部上。`,
				"slimness enthusiast": `肚子，穿着短裤和白衬衫。${HisA} 纤细的身体让 ${hisA} 的孕肚看起来比实际大得多。`,
				"body purist": `腹部。${HeA}最近改善了${hisA}的外表，使其看起来更加自然，有雀斑和迷人的微笑。${HeA}抱着${hisA}隆起的腹部，当你看向${hisA}的方向时，${HeA}会转圈。`,
				"intellectual dependency": `肚子。${HeA}花很多时间试图把它吸进去，却不明白${heA}是怀孕了，而不只是胖。`,
				"slave professionalism": `腹部，穿着一件紧身黑裙。${HeA}正努力${hisA}尽自己最大的努力保持${himselfA}的镇定，并成长为一个得体的年轻${womanA}，尽管${hisA}缺乏控制。`,
				"petite admiration": `肚子，撑满了为比${himA}高出${girlA}的人量身定做的裙子。${HisA}的矮小让${hisA}怀孕的肚子看起来比实际大得多。`,
				"statuesque glorification": `肚子，穿着一条过小的连衣裙。${HeA}长得很快，而从${hisA}肚子的尺寸来看，${hisA}的孩子也长得很快。`,
			},
			"fairy": {
				"default": ``,
				"eugenics": `仙子般${hisA}一丝不挂，因为${heA}如此完美无瑕，${heA}无需其他衣物。`,
				"paternalist": `仙子穿着缝制精良的蓝色连衣裙，${hisA}及腰的金色长发后侧系着一个大红色蝴蝶结。${HeA}看起来像个小布加勒斯特娃娃。`,
				"degradationist": `如仙子般，却一丝不挂，${hisA}的头发凌乱，满身污垢。`,
				"supremacist": `一位有着明显${V.arcologies[0].FSSupremacistRace}特征的仙女。${HeA}将一条金色丝带绕在${hisA}的躯干上，为${himselfA}制作了一条裙子。`,
				"subjugationist": `一个长着夸张 ${V.arcologies[0].FSSubjugationistRace} 特征的仙子。${HeA} 一丝不挂，${hisA} 头发凌乱，身上沾满泥土。`,
				"roman revivalist": `一位穿着小手帕像托加长袍缠绕在 ${himA} 身上的精灵，露出一个小小的乳房。一个由扭曲的三叶草编织成的花环戴在 ${hisA} 的头上。`,
				"neoimperialist": `仙女，${hisA}娇小的身体包裹在贴身的高科技紧身衣中。`,
				"aztec revivalist": `精灵，黄色的颜料在${hisA}裸露的身体上创造出部落图案。`,
				"egyptian revivalist": `仙子穿着朴素的白色亚麻连衣裙，${hisA}眼睛周围的眼影涂得很糟糕。`,
				"edo revivalist": `一位穿着精美和服、手拿小扇子的仙子。${HeA}看起来像个小雏人偶。`,
				"arabian revivalist": `仙女穿着一条丝绸当作裙子。`,
				"chinese revivalist": `仙子穿着丝绸旗袍，${hisA}头上戴着一顶绿色小帽。${HisA}的头发在两侧编成辫子。${HeA}看起来像某种游戏里的手办。`,
				"antebellum revivalist": `仙女穿着薄纱蕾丝衣物，几乎不给人留下想象空间。`,
				"chattel religionist": `穿着金白色小修女服的仙女。`,
				"physical idealist": `穿着训练胸罩和鞋罩的仙子。${HeA}用记号笔在${hisA}肚子上画了拙劣的腹肌。`,
				"hedonistic decadence": `仙女，赤裸着坐在一碗布丁里，开心地挖着里面的布丁。`,
				"repopulation focus": `穿着简朴连衣裙的仙女。${HisA} 的肚子看起来鼓胀得快要撑破，但快速掀起 ${hisA} 的裙子就会发现，${heA} 在那下面藏了一颗葡萄。`,
				"gender radicalist": `仙女穿着一条裤子。只有裤子。`,
				"gender fundamentalist": `仙子穿着缝制精良的蓝色连衣裙，${hisA}及腰的金色长发后侧系着一个大红色蝴蝶结。${HeA}看起来像个小布加勒斯特娃娃。`,
				"asset expansionist": `一个穿着长裤和T恤的仙子。${HeA} 把两颗蓝莓塞进了 ${hisA} 衬衫的前襟里。`,
				"transformation fetishist": `一个穿着紧身牛仔裤和T恤的仙子。${HeA}的${hisA}衬衫里塞了两颗葡萄，${hisA}牛仔裤后面还塞了些棉花。`,
				"pastoralist": `一位只穿着一条工装裤的仙女。这条工装裤刚好松到当${hisA}转身或弯腰时，${heA}几乎平坦的胸部会若隐若现。`,
				"maturity preferentialist": `穿着旧羊毛裙、转动着一根手杖的仙女。`,
				"youth preferentialist": `穿着幼儿园制服的仙子，配有雨帽和红色背包。`,
				"slimness enthusiast": `一位穿着有破洞的手帕像斗篷的精灵。 ${HeA} 看起来和往常一样苗条， ${hisA} 裸露的身体从侧面完全可见。`,
				"body purist": `一位仙子穿着 ${hisA} 的生日礼服，苍白无瑕的肌肤完全展露，丝滑的金发垂落在 ${hisA} 背上。`,
				"intellectual dependency": `一位仙子穿着丁字裤当作系带比基尼。${HeA} 不停地问一些问题，你确信 ${heA} 知道答案。`,
				"slave professionalism": `穿着学位服的仙女。`,
				"petite admiration": `穿着 ${hisA} 生日礼服的精灵，${hisA} 裸露的身形被 ${heA} 发出的光芒遮掩。${HeA} 最近调整了 ${hisA} 的尺寸，乍一看，${heA} 看起来不过是一个发光的球体。`,
				"statuesque glorification": `穿着简朴连衣裙的仙子。${HeA}调整了${hisA}裙子的长度，让人以为${heA}比${heA}实际更高。`,
			},
			"pregnant fairy": {
				"default": ``,
				"eugenics": `身上只戴着一条刻有精英徽记的带子。`,
				"paternalist": `穿着缝制精良的蓝色连衣裙，${hisA}及腰的金金色头发后面系着一个大红色蝴蝶结。${HeA}看起来像个小布加勒斯特娃娃。`,
				"degradationist": `且全身一丝不挂，${hisA}的头发凌乱不堪，身上沾满污垢。`,
				"supremacist": `并有着明显 ${V.arcologies[0].FSSupremacistRace} 的特征。${HeA} 用一条金色的丝带缠绕在 ${hisA} 的胸部，临时做成了一件胸罩，又在 ${hisA} 肿胀的腹部下方系了一条，临时做成了一条丁字裤。`,
				"subjugationist": `并且有着夸张的${V.arcologies[0].FSSubjugationistRace}特征。${HeA}一丝不挂，${hisA}头发凌乱，满身污泥。`,
				"roman revivalist": `穿着一条小手帕裹在 ${himA} 身上，像一条托加长袍，其中一只小小的乳白色乳房露在外面。一个由扭结的三叶草制成的花环戴在 ${hisA} 的头上。`,
				"neoimperialist": `其娇小的身体裹在紧身的高科技连体衣里。${HisA}的肚子在紧身材质下隆起。`,
				"aztec revivalist": `涂满了黄色颜料，形成了部落图案，覆盖在 ${hisA} 裸露的躯体上，并环绕着 ${hisA} 肿胀的腹部。`,
				"egyptian revivalist": `穿着一件朴素的白色亚麻连衣裙，${hisA}眼睛周围的眼影涂得很糟糕。`,
				"edo revivalist": `穿着精致和服，手拿一把小扇子。${HeA}看起来像个小雏人偶。`,
				"arabian revivalist": `把一条丝绸当作裙子穿着。`,
				"chinese revivalist": `穿着丝绸旗袍，${hisA}头上戴着一顶小绿帽。${HisA}的头发编在两侧。${HeA}看起来像某种游戏里的手办。`,
				"antebellum revivalist": `仙女穿着薄纱蕾丝衣物，凸显出${hisA}肿胀的肚子。`,
				"chattel religionist": `穿着小小的金白色修女服，散发着纯洁的光芒。`,
				"physical idealist": `穿着训练胸罩和护腿套。${HisA}的大肚子显得更加突出了。`,
				"hedonistic decadence": `完全赤裸地坐在一个巨大的甜点上，身上覆盖着奶油。${HeA} 偶尔会撕下一块来品尝。`,
				"repopulation focus": `穿着一件可爱的孕妇裙，凸显出${hisA}隆起的小腹。`,
				"gender radicalist": `只穿着一条裤子。就只有裤子。`,
				"gender fundamentalist": `穿着缝制精良的蓝色连衣裙，${hisA}及腰的金金色头发后面系着一个大红色蝴蝶结。${HeA}看起来像个小布加勒斯特娃娃。`,
				"asset expansionist": `穿着一条裤子和一件T恤。${HeA}把两颗蓝莓塞进了${hisA}衬衫的前襟。`,
				"transformation fetishist": `穿着紧身牛仔裤和T恤。${HeA}在${hisA}衬衫里塞了两颗葡萄，还在${hisA}牛仔裤后面塞了些棉花。`,
				"pastoralist": `只穿着一条工装裤。工装裤的开口足够大，让 ${hisA} 的腹部露了出来。`,
				"maturity preferentialist": `穿着旧羊毛连衣裙，在摇椅上前后摇晃，抱着 ${hisA} 的肚子。`,
				"youth preferentialist": `穿着幼儿园制服，配有雨帽和红色背包。${HisA}隆起的肚子显得格格不入。`,
				"slimness enthusiast": `戴着一块中间开洞的手帕，像斗篷一样披着。${HisA}怀孕的肚子把这块斗篷撑得很开，让${hisA}的身体几乎一览无余。`,
				"body purist": `只穿着 ${hisA} 的出生装束，${hisA} 苍白无瑕的孕肚一览无余，丝滑的金发垂落在 ${hisA} 背上。`,
				"intellectual dependency": `穿着丁字裤当作系带比基尼。${HeA}经常撅嘴抱怨${heA}最近长胖的那些体重。`,
				"slave professionalism": `穿着毕业礼服。`,
				"petite admiration": `穿着${hisA}生日泳衣，${hisA}裸露的身躯被来自${hisA}腹部的光线遮掩。${HeA}最近调整了${hisA}的尺寸，乍一看，${heA}似乎只是一个发光的椭圆。`,
				"statuesque glorification": `穿着一件简单的连衣裙。${HeA}调整了${hisA}连衣裙的长度，使其看起来${heA}比${heA}实际身高更高，但它总是不断向上滑到${hisA}的腰部，破坏了整体的造型。`,
			},
			"slimegirl": {
				"default": ``,
				"paternalist": `史莱姆，${himA}里面漂浮着一件朴素的粉色连衣裙。`,
				"supremacist": `slime。${HeA}一直在尝试将${hisA}的黏液塑造成美丽的${V.arcologies[0].FSSupremacistRace} ${girlA}，但${heA}尚未完全掌握细节。`,
				"subjugationist": `黏液。${HeA}一直试图把${hisA}的黏液捏成一张漂亮的脸，但最后总是变成夸张的${V.arcologies[0].FSSubjugationistRace}特征。`,
				"roman revivalist": `史莱姆，一件 ${girlA} 的斯托拉长袍正陷进 ${hisA} 的头部。`,
				"neoimperialist": `一个史莱姆，穿着高级西装，西装松松地套在${hisA}凝胶状的身体上，偶尔会陷进史莱姆体内。`,
				"egyptian revivalist": `史莱姆，而且对卡在${himA}里的沙子的数量相当不安。`,
				"edo revivalist": `史莱姆，${himA}里面漂浮着一件丝绸和服。`,
				"arabian revivalist": `史莱姆，一条头巾和一副太阳镜漂浮在${himA}里面。`,
				"aztec revivalist": `slime.`, // TODO: missing in SC, expand someday.
				"chinese revivalist": `史莱姆，${himA}里面漂浮着一件丝绸旗袍。`,
				"antebellum revivalist": `史莱姆，一顶质朴的草帽，一根羽毛漂浮在 ${himA} 里。`,
				"chattel religionist": `黏液中漂浮着几个新信仰的符号，在${himA}里面。`,
				"repopulation focus": `slime. ${HisA} 无定形的身体有明显的臀部、臀部和胸部曲线，以及几个核心聚集在 ${hisA} 圆润的腹部。`,
				"eugenics": `史莱姆，${himA}里面漂浮着一条贞操带。`,
				"degradationist": `史莱姆，若干穿刺饰品正陷入 ${hisA} 的身体。`,
				"physical idealist": `史莱姆，正尽 ${hisA} 最大努力将 ${hisA} 的黏液塑造成肌肉。`,
				"hedonistic decadence": `史莱姆。${HeA} 积攒了大量多余的黏液，使 ${himA} 的身形显得相当臃肿。`,
				"gender radicalist": `slime。${HeA}不断试图将${hisA}的黏液塑造成阴茎。`,
				"gender fundamentalist": `slime。${HisA}的无定形身体有明显的臀部、臀部和胸部曲线。`,
				"asset expansionist": `黏液。${HisA} 无定形的身体有着荒谬巨大的臀部、臀部曲线和胸部曲线。`,
				"transformation fetishist": `史莱姆，一对巨大的硅胶植入物漂浮在${hisA}的胸部周围。`,
				"pastoralist": `史莱姆，体内混合了大量牛奶的 ${hisA} 身体。 ${HeA} 不断尝试将 ${hisA} 的黏液塑造成丰满的乳白色乳房。`,
				"maturity preferentialist": `黏液。${HisA}的核心明显更大，并显示出多次分裂的迹象。`,
				"youth preferentialist": `史莱姆。${HisA}的核心和${hisA}的身体一样不成熟。`,
				"slimness enthusiast": `史莱姆。${HeA} 正在压缩 ${hisA} 史莱姆，让 ${himselfA} 看起来更瘦。`,
				"body purist": `史莱姆，拥有 ${hisA} 的身体所能构成的最纯净的黏液。`,
				"intellectual dependency": `slime.`,
				"slave professionalism": `slime.`,
				"petite admiration": `slime.`,
				"statuesque glorification": `slime.`,
			},
			"angel": {
				"default": ``,
				"paternalist": `${HeA}目前穿着一条长而保守的裙子和一件漂亮的白色衬衫，衬衫上留有供${hisA}翅膀伸出的开口。${HeA}容光焕发。`,
				"degradationist": `${HeA}画着黑色眼线和口红，用一条细细的黑丝带遮掩${hisA}的羞处。很明显，${heA}的左乳头上还穿着一颗乳钉。`,
				"supremacist": `${HeA}会在不同的服装之间轮换，这些服装反映了${V.arcologies[0].FSSupremacistRace}各国流行宗教的各种圣衣。`,
				"subjugationist": `${HeA}穿着一件简朴的白色亚麻连衣裙，${hisA}的右脚踝被锁在铁球铁链上，这使${himA}无法飞得太高。`,
				"roman revivalist": `${HeA} 穿着一件适合体面罗马女士的精致斯托拉长袍，${hisA}的头发盘成复杂的发型。`,
				"neoimperialist": `${HeA}穿着一件紧身连体衣，让${himA}看起来像是某种科技天使，机械义体与天使般的美貌无缝融合。`,
				"aztec revivalist": `${HeA} 穿着一件朴素的惠皮尔上衣，${hisA}的头发编成两条马尾；${heA}是安静优雅的典范。`,
				"egyptian revivalist": `${HeA}穿着朴素的白色亚麻连衣裙，涂着黑色眼影，穿着凉鞋，神情安详。`,
				"edo revivalist": `${HeA}穿着精致的和服，留有供${hisA}翅膀穿过的开口，脚踩木屐和分趾袜，神情无比安详。`,
				"arabian revivalist": `${HeA}穿着定制的西装，戴着丝绸头巾和飞行员太阳镜，让${himA}看起来滑稽可笑。`,
				"chinese revivalist": `${HeA}穿着一件保守的丝绸旗袍，上面开了专为${hisA}翅膀留出的特别开衩。${HisA}的头发向后挽成发髻，用两根筷子固定。`,
				"antebellum revivalist": `${HeA}穿着一件近乎透明的白色长袍。${hisA}背后伸出巨大而蓬松的翅膀，一个金色光环完美地悬浮在${hisA}头顶。`,
				"chattel religionist": `${HeA} 已经调整了 ${hisA} 的服装，使其仅由您新宗教的象征组成，这件象征物被精心剪裁以遮盖 ${hisA} 的乳头和私处。${HeA} 在 ${hisA} 的脖子上佩戴了另一个，并且 ${hisA} 的脸颊泛起了红晕。`,
				"physical idealist": `${HeA}把${hisA}平常的亚麻连衣裙换成了一件能展示${hisA}结实手臂、双腿和腹肌的衣服。`,
				"hedonistic decadence": `${HeA} 已经将 ${hisA} 通常的亚麻连衣裙换成了能覆盖 ${hisA} 膨胀曲线的一件。${HeA} 发现走路比尝试用 ${hisA} 体重沉重的身体飞行更容易。`,
				"repopulation focus": `${HisA}简单的白色亚麻连衣裙被${hisA}足月的孕肚撑开；很可能是一个迷失的灵魂得到了新的机会。`,
				"eugenics": `${HeA} 已经将 ${hisA} 通常的亚麻连衣裙换成了与 ${hisA} 完美外貌相匹配的一件华丽连衣裙。${HeA} 骄傲地在 ${hisA} 的手臂上佩戴着上流社会的象征，而从 ${hisA} 腰部略微的曲线来看，似乎正在孕育一个和 ${himA} 一样美丽的孩子。`,
				"gender radicalist": `${HeA} 穿着一件简单的白色亚麻连衣裙，最近改变了${hisA}外貌，使${himselfA}显得相当中性。`,
				"gender fundamentalist": `${HeA}穿着一件简单的白色亚麻连衣裙，勉强遮住了${hisA}丰满的乳房和生育能力的臀部。`,
				"asset expansionist": `${HeA} 最近已经放弃了试图遮住 ${hisA} 那丰满的胸部，转而只穿了一条裙子；一条紧贴着 ${hisA} 庞大臀部的裙子。无论如何，${HeA} 根本不可能飞起来。`,
				"transformation fetishist": `${HeA} 穿着一件简单的白色亚麻连衣裙，努力遮住 ${hisA} 大而挺立、明显是假的乳房。`,
				"pastoralist": `${HeA}穿着一件简单的白色亚麻连衣裙，勉强遮住了${hisA}丰满的胸部。${HeA}经常试图遮住${hisA}的乳头，${hisA}的乳汁让${hisA}的裙子变得透明。`,
				"maturity preferentialist": `${HeA}穿着一条简单的白色亚麻连衣裙，最近外貌被调整得更成熟。${HisA}的脸上带着阅历，${hisA}的头发里有几缕银色。`,
				"youth preferentialist": `${HeA}穿着一件简单的白色亚麻连衣裙，得体地贴合着${hisA}年轻的身体。${HeA}看起来几乎还不满${num(V.minimumSlaveAge, true)}；一种撩人的风险。`,
				"slimness enthusiast": `${HeA}穿着一件简单的白色亚麻连衣裙，得体地勾勒出${hisA}纤细的身材。`,
				"body purist": `${HeA}放弃了遮盖${himselfA}，让${hisA}光彩照人的纯洁身体展现在所有人面前。`,
				get "intellectual dependency"() {
					let r = `${HeA}穿着朴素的白色亚麻连衣裙，裆部开了一道口子。 `;
					if (V.seePreg !== 0) {
						r += `${HeA} 明显正滴着精液，幸福地没有察觉到 ${hisA} 的腹部开始隆起一道弧线。`;
					} else {
						r += `${HeA} 明显因渴求而湿淋淋的。`;
					}
					return r;
				},
				"slave professionalism": `${HeA}穿着一件飘逸的白色亚麻连衣裙，凸显出${hisA}的优雅。`,
				"petite admiration": `${HeA}穿着一件简单的白色亚麻连衣裙，${heA}走动时裙摆拖在${himA}身后。${HeA}对此很满意，因为飞行让${himA}显得高大。`,
				"statuesque glorification": `${HeA} 穿着一件白色亚麻长裙，既遮掩又展现出 ${hisA} 优美的曲线和修长的双腿。`,
			},
			"cherub": {
				"default": ``,
				"paternalist": `${HeA} 把 ${hisA} 常穿的短裙换成了一条长得多裙子。你再也不会看到裙底走光了！`,
				"degradationist": `${HeA}涂着黑色口红，穿着${hisA}平常那件带短裙的白色亚麻连衣裙。偶尔你瞥见裙底，一条深黑色丁字裤映入眼帘。`,
				"supremacist": `${HeA} 穿着一件可爱的小裙子，上面缝着 ${V.arcologies[0].FSSupremacistRace} 文化风格的图案。你偶尔能瞥见裙底；一条带有相似图案的白色内裤正在跟你打招呼。`,
				"subjugationist": `${HeA}被锁链和一个几乎和${heA}一样大的铁球拴着，而${heA}不得不慢吞吞、滑稽地拖着它在${himA}后面走动。偶尔${heA}在${hisA}挣扎时翻倒，把${hisA}的白色亚麻连衣裙掀起来，让你好好看看${hisA}的内裤。`,
				"roman revivalist": `${HeA}穿着一件可爱的短上衣。偶尔你能看到上衣里面的一点点，一个可爱的小阴蒂向你问好。`,
				"neoimperialist": `${HeA} 穿着一条小巧的职业短裙，兼具可爱与专业感。${HeA}显然没穿内裤。`,
				"aztec revivalist": `${HeA}穿着一件维皮尔，${hisA}的头发编成两条马尾。从侧面可以清楚地看出${heA}选择不穿内衣。`,
				"egyptian revivalist": `${HeA}身穿朴素的白色亚麻连衣裙，涂着黑色眼影，神情安详。不幸的是，${HisA}的裙子垂得够低，挡住了你的视线。`,
				"edo revivalist": `${HeA}穿着一件可爱的小和服，上面开了供${hisA}翅膀伸出的开口。偶尔你能瞥见和服里面；一条可爱的内裤在向你打招呼。`,
				"arabian revivalist": `${HeA}穿着精致的连衣裙，戴着丝绸头巾和飞行员太阳镜，摆出过分保守的姿态。你可别想从${hisA}裙底偷看！`,
				"chinese revivalist": `${HeA}穿着一件保守的丝绸旗袍，特别设计了供${hisA}翅膀穿过的开衩。${HisA}的头发扎成一个发髻，用几根筷子固定着。如果你非常努力地尝试，你可能会在${heA}飞过时瞥见${hisA}的内裤。`,
				"antebellum revivalist": `${HeA} 穿着一件可爱的小白裙，有 ${hisA} 翅膀的开孔。它几乎透明。一条小小的白色丁字裤勉强遮住了她的小阴部。`,
				"chattel religionist": `${HeA}已经调整了${hisA}的服装，只由你新宗教的象征物组成，精心剪裁以遮住${hisA}的乳头和私处。另一个则挂在${hisA}的脖子上。${HisA}的穿着几乎没有什么可以让人想象的。`,
				"physical idealist": `${HeA}选择抛弃${hisA}平常的亚麻连衣裙，只穿${hisA}内衣，以展示${hisA}肌肉。`,
				"hedonistic decadence": `${HeA}最近变得太丰腴了，无论怎么拉扯，${hisA}的亚麻连衣裙都遮不住${hisA}露出的内裤。${HeA}拖着如此丰满的身体，很难保持浮空。`,
				"repopulation focus": `${HeA}选择放弃${hisA}平时的亚麻连衣裙，只穿上了${hisA}的内裤。${HeA}挣扎着飞行，因为${hisA}怀孕了，而且乳房充满了乳汁。`,
				"eugenics": `${HeA} 穿着一件朴素的白色亚麻连衣裙，短裙摆常常让你瞥见${hisA}的贞操带。`,
				"gender radicalist": `${HeA}穿着简单的白色亚麻连衣裙，短裙时常让你瞥见${hisA}的内裤。${HeA}最近变得相当男孩子气，你发誓${hisA}的内裤里有微微的凸起。`,
				"gender fundamentalist": `${HeA}穿着一件简单的白色亚麻连衣裙，勉强遮住了${hisA}丰满的胸部和生育期的宽大臀部。${HisA}短裙经常骑在你身上，让你能欣赏到${hisA}的内裤。`,
				"asset expansionist": `${HeA}最近开始只穿${hisA}的内裤，放弃了穿${hisA}的连衣裙。${HeA}在飞行时因${hisA}巨大的胸部压得${himA}难以飞起，而${heA}经常需要停下来把${hisA}的内衣从${hisA}的臀裂中拉出来。`,
				"transformation fetishist": `${HeA}穿着一件简单的白色亚麻连衣裙，勉强遮住了${hisA}巨大的假乳房和臀部。${HisA}短裙无力地覆盖在${hisA}吞噬内裤的臀部上方，给你一个美好的视野。`,
				"pastoralist": `${HeA}已经开始解开${hisA}白色亚麻连衣裙的顶部，让${hisA}充满乳汁的乳房自由垂下。${HeA}往往会在${heA}飞过的地方留下痕迹。`,
				"maturity preferentialist": `${HeA} has recently updated ${hisA} appearance to be more mature; an air of experience follows ${himA} as ${heA} flies around. ${HeA} a 穿着一件简约的白色亚麻连衣裙，短裙摆常常让你瞥见 ${hisA} panties; polka-dotted, oddly enough.`,
				"youth preferentialist": `${HeA} has recently updated ${hisA} 外貌显得更加年轻。 ${HeA} frequently flutters by, enjoying ${hisA} youthful vigor. ${HeA} a 穿着一件简约的白色亚麻连衣裙，短裙摆常常让你瞥见 ${hisA} panties; 一条可爱的灯笼裤。`,
				"slimness enthusiast": `${HeA}穿着一件简单的白色亚麻连衣裙，裙摆短而松垮地垂在${hisA}苗条的身上。${HisA}的内裤显然也有些松，因为${heA}经常需要停下来俯冲下去，把它们从${hisA}平坦的屁股上捡起来。`,
				"body purist": `${HeA}放弃了遮盖${himselfA}，让${hisA}光彩照人的纯洁身体展现在所有人面前。`,
				"intellectual dependency": `${HeA} 穿着一件朴素的白色亚麻连衣裙，短裙摆常常提醒你${heA}忘了穿内裤。`,
				"slave professionalism": `${HeA} 穿着一件简单的白色亚麻连衣裙，短裙设计让 ${himA} 能在你最需要的时候熟练地向你展示 ${hisA} 的阴部。`,
				"petite admiration": `${HeA}穿着朴素的白色亚麻连衣裙，裙摆很短，不过${heA}个子太矮，这裙子简直像及地长裙了。`,
				"statuesque glorification": `${HeA}穿着一件简单的白色亚麻连衣裙，勉强能遮住${hisA}内裤。${HeA}已经长得相当高了。`,
			},
			"imp": {
				"default": ``,
				"paternalist": `${HeA}换上了相对而言保守得多的衣服：极紧的牛仔裤和一件又小又绷的上衣，你发誓${heA}随时会从里面蹦出来。`,
				"degradationist": `${HeA} has replaced ${hisA} 缠腰布，配有一条装着一根巨大假阳具的贞操带; it is clearly seen distending ${hisA} belly. Countless scars line ${hisA} 背部和臀部因频繁的鞭打而 ${heA} enjoys.`,
				get "supremacist"() {
					let r = [`${HeA}总是随身带着一条九尾鞭，以便${heA}随时准备抽打`];
					if (V.arcologies[0].FSSupremacistRace === "mixed race") {
						r.push(`pureblooded`);
					} else {
						r.push(`非${V.arcologies[0].FSSupremacistRace}`);
					}
					r.push(`随时听候差遣的奴隶。`);
					return r.join(" ");
				},
				"subjugationist": `${HisA} 漫画般夸张的 ${V.arcologies[0].FSSubjugationistRace} 身体简直在招惹抽打，即使 ${heA} 没有做出调皮或偷偷摸摸的事，这种情况也很少见。`,
				"roman revivalist": `${HeA} 去塔尔塔罗斯折磨那些受刑者再合适不过了。`,
				"neoimperialist": `${HeA}用高科技全息锁链把${himselfA}绑了起来，让人想起你牢区里锁着的、有着${hisA}恶魔般特征的奴隶。`,
				"aztec revivalist": `${HeA}习惯随身携带一对仪式匕首，非常适合放血，甚至临时献祭。这是${heA}非常喜欢做的两件事。`,
				"egyptian revivalist": `${HeA} 最近调整了 ${hisA} 的外貌，使其看起来像一名埃及奴隶；这种外貌加上刻意制造的叛逆性格，无疑会让 ${himA} 受到鞭打。`,
				"edo revivalist": `${HeA} 用紧缚绳将${himselfA}紧紧绑住，不过鉴于${heA}仍能自由飞行，这些绳索效果不大。`,
				"arabian revivalist": `${HeA} 穿上了 ${heA} 能想到的最单薄、最暴露的服装。${HeA} 只是等着被灌醉。`,
				"chinese revivalist": `${HeA}在${hisA}身上增加了许多穿孔，以便${himA}能被钩子悬挂而不是飞行。`,
				"antebellum revivalist": `${HeA}选择了受撒旦教基督教意象启发的精瘦肌肉体型：暗红色的皮肤和像公牛一样巨大卷曲的角。`,
				"chattel religionist": `${HeA}选择完全赤裸，暴露了穿过${hisA}乳头和阴蒂的宗教符号。`,
				"physical idealist": `${HeA}已经调整了${hisA}的外观，使其显得相当健壮。不仅${heA}能比以往任何时候都更用力地挥鞭，而且当${heA} flex时，${heA}几乎要绷断围绕着${hisA}胸部的皮带。`,
				"hedonistic decadence": `${HeA}最近变得相当胖乎乎的。${HeA}或许该改变一下${hisA}在饥饿者面前大吃食物来折磨他们的习惯。`,
				"repopulation focus": `${HeA}最近在${hisA}腹部系了一对紧身腰带。紧绷的材质痛苦地勒进${hisA}日渐隆起的孕肚。`,
				"eugenics": `${HeA} 的下面穿着 ${hisA} 的围裙，腰间系着一条铁制贞操带，${hisA} 的腹部鼓起两个大包。你不用猜 ${heA} 的里面锁着一对巨大的假阴茎，藏在 ${himA} 里面。`,
				"gender radicalist": `${HeA}的最近开始渲染${himselfA}更加中性化。某种东西常见地隆起在${hisA}的缠腰布下；每当它向一侧移动时，你就能看到一个拇指大小且布满穿孔的阴蒂。`,
				"gender fundamentalist": `${HeA}最近增大了${hisA}的胸部和${hisA}的臀部宽度。围绕${hisA}胸部的腰带紧紧地绑住${hisA}的新胸部，使肌肤愉快地鼓起并摇晃。`,
				"asset expansionist": `${HeA}'s had to let out ${hisA} chest belt to accommodate ${hisA} 新的胸部过度丰满，但只是稍微; 腰带勒出一道深深的沟壑 ${hisA} 丰满的皮肉在紧绷的皮革上下方鼓起。`,
				"transformation fetishist": `${HeA}'s had to let out ${hisA} chest belt to accommodate ${hisA} 新的胸部过度丰满，但只是稍微; 腰带勒出一道深深的沟壑 ${hisA} 假胸，并可能痛苦地撑破下方的植入物。`,
				"pastoralist": `${HeA}用一对皮带环交换了${hisA}的胸带。${HeA}把它们系得非常紧，以至于${heA}每一个动作都会让${hisA}肿胀的乳房痛苦地涌出乳汁。`,
				"maturity preferentialist": `${HeA} has recently updated ${hisA} appearance to be more mature; an air of experience follows ${himA} as ${heA} flies around. You can hear ${himA} 策划酷刑，许多是你从未听说过的。`,
				"youth preferentialist": `${HeA}最近更新了${hisA}的外表，使其看起来更加年轻。${HeA}经常飞来飞去，享受${hisA}青春洋溢的活力。${HeA}看起来如此无辜，但外貌有时会欺骗人！`,
				"slimness enthusiast": `${HisA} 新的、更瘦的身体给了 ${himA} 充分的借口，把 ${hisA} 的带子拉得更紧。`,
				"body purist": `${HeA}放弃了遮盖${himselfA}，让${hisA}充满罪孽的纯洁身体展现在所有人面前。`,
				"intellectual dependency": `${HeA}看起来像个笨手笨脚的傻瓜，但即使是傻瓜偶尔也能正确地实施酷刑。`,
				"slave professionalism": `${HeA}开始随身带着一盒针，以运用${hisA}丰富的解剖学知识。这是一场你绝对不想参与的针灸疗程。`,
				"petite admiration": `${HisA}崭新的娇小身体开辟了新的折磨领域。你能听到${himA}在盘算，如今${heA}理论上能把${himselfA}塞进哪些洞里。`,
				"statuesque glorification": `${HisA}新的巨大身躯带来了更加膨胀的自我。${heA}不再只是个小恶魔，而差不多成了个魔鬼。`,
			},
			"witch": {
				"default": ``,
				"paternalist": `${HeA}仍然没能解开这个咒语；${hisA}的胸部仍然异常光滑，没有一个乳头穿透长袍的布料。`,
				"degradationist": `${HeA} 仍未成功解除咒语; ${hisA} face, hands and every surface of ${hisA} body are completely covered in tattoos. It is especially noticeable when ${heA} talks that ${hisA} tongue is tattooed too; wonder what decorates the surfaces of ${hisA} body you can't see?`,
				get "supremacist"() {
					const r = [`${HeA}设法修正了咒语，甚至还成功了。${HeA}现在`];
					if (V.arcologies[0].FSSupremacistRace === "mixed race") {
						r.push(`每个族裔的完美融合，兼具他们所有的优点，毫无缺点。`);
					} else {
						r.push(`血统上100%纯正的${V.arcologies[0].FSSupremacistRace}。`);
					}
					r.push(`如果${heA}是真实的，那么${heA}将是下一批优等种族的完美繁殖种群。`);
					return r.join(" ");
				},
				"subjugationist": `${HeA} 仍未成功解除咒语; ${heA} looks like a racist caricature of ${V.arcologies[0].FSSubjugationistRace !== 0 ? addA(V.arcologies[0].FSSubjugationistRace) : ""} ${girlA}, and has an appropriately demeaning accent to match. What's worse, the spell also seems to have stripped most of ${hisA} literacy in ${V.language}, making reading ${hisA} tomes an arduous task for ${himA}.`,
				"roman revivalist": `虽然${heA}表现得像个典型的罗马${womanA}，但${heA}明显是希腊人。${HeA}连万神殿的名字都说不对。`,
				"neoimperialist": `${HeA}看起来就像你在霓虹闪烁的街边会遇到的卖“魔法代币”的人，机械小饰品装点着${hisA}的全身。`,
				"aztec revivalist": `${HeA}仍然很明显不是本地人，并且相当陷入${heA}很快会被献祭的恐惧之中。`,
				"egyptian revivalist": `${HeA}成功将${himselfA}从包裹物中解开，不过${heA}选择留下几圈仍缠绕在${hisA}身上。`,
				"edo revivalist": `${HeA} 多少算是修正了法术，不过 ${heA} 现在看起来像是色情作品里的东西。`,
				"arabian revivalist": `${HeA}设法修正了法术，甚至还成功了。${HeA}改变了${hisA}的外貌，使其看起来像一位迷人的灯神。${HeA}正为你诱惑地跳着肚皮舞。`,
				"chinese revivalist": `${HeA}选择接受${hisA}法术的结果，甚至把${hisA}的运气又推高了一点，让${himA}穿着一件修长而非常时髦的旗袍。`,
				"antebellum revivalist": `${HeA}成功地完善了这个咒语，现在看起来像一位迷人的南方淑女，但${heA}散发出一种不自然的气息。${HeA}对你露出顽皮的微笑，然后提起${hisA}的裙子，露出${hisA}的阴部和覆盖着${hisA}皮肤的神秘符文。`,
				"chattel religionist": `${HeA}已经选择接受${hisA}法术的结果，自豪地展示着围绕着${hisA}脖子悬挂的各类圣物符号，以及从${hisA}的乳头、肚脐和阴蒂上垂挂的圣物符号。`,
				"physical idealist": `${HeA}成功恢复了行动自由，但选择不去整理${hisA}破烂的长袍，以进一步凸显${hisA}夸张的肌肉。`,
				"hedonistic decadence": `${HeA} 设法把 ${hisA} 的体重减轻到足以恢复行动能力的程度，但无论 ${hisA} 的魔法多强，都召唤不出一件大到能遮住 ${hisA} 那肥胖无比的身体又不会显得滑稽的长袍。`,
				get "repopulation focus"() {
					if (V.seeHyperPreg === 1) {
						return `${HeA}设法施展了一个漂浮咒语，让${himA}能够移动，还施展了一个咒语防止${himA}爆开，但${heA}对成群挤在${hisA}子宫里的数十个活跃的孩子无能为力。${HeA}温顺地随着它漂浮，轻轻摩擦着${hisA}撕裂的长袍中的扭动的躯体。`;
					} else {
						return `${HeA}设法施展了一个减轻${hisA}腹部重量的咒语，但${heA}对在${hisA}子宫里吵闹的八胞胎无能为力。${HeA}温顺地轻拍着${hisA}暴露的腹部，虚弱地试图安抚${hisA}的婴儿，而${heA}则向上寻找修补${hisA}撕裂的裙子的方法。`;
					}
				},
				"eugenics": `${HeA}仍然没能解除咒语；考虑到${heA}有多么欲火难耐，这一点相当明显。`,
				"gender radicalist": `${HeA}选择接受${hisA}法术的结果；${heA}要么裆部鼓起，要么在${hisA}的裙子前方撑起小帐篷，而且经常能看到${heA}在读关于男性解剖学的书。`,
				"gender fundamentalist": `${HeA} 仍未成功解除咒语; ${hisA} 肚子因卵子而肿胀得如此厉害 ${heA} 看起来准备好生下三胞胎了。 ${HeA} can barely concentrate; ${hisA} 心思完全集中在阴茎射入上 ${hisA} wet pussy, but ${heA} can't risk it, knowing full well ${heA}'d become so pregnant ${heA}'d likely burst. ${HisA} 丰满的乳房和适宜生育的臀部只会让她更难远离阴茎。`,
				"asset expansionist": `${HeA}'s 已设法部分解除了咒语; ${hisA} breasts are merely as big as ${heA} is now. One simple, correctly performed, levitation spell later and ${heA} is fully capable of functioning with ${hisA} oversized tits.`,
				"transformation fetishist": `而 ${heA} has managed to regain ${hisA} flexibility, ${heA} 仍然非常像一个充气过度的充气娃娃。 ${HisA} 嘴唇固定成了O形, ${hisA} 乳房有沙滩球那么大, ${hisA} 臀部和大腿比任何 ${girlA}'你见过的都大，而最重要的是 ${hisA} huge medicine ball sized belly; 幸运的是，它们远没有本该有的那么重，这也是充气性爱娃娃的好处之一。`,
				"pastoralist": `${HeA}设法让${hisA}的九对乳房缩小了一些；现在它们仅仅有头部大小。由于${hisA}过多的乳白色乳房，${hisA}的长袍前面已经变得紧绷。`,
				"maturity preferentialist": `${HeA}设法控制住了${hisA}的衰老咒语，并通过略微增大${hisA}的胸部、臀部和臀围，变成了一个非常迷人的 MILF。`,
				get "youth preferentialist"() {
					if (V.minimumSlaveAge === 3) {
						return `${HeA}略微调整了${hisA}娇小的身体，使其看起来不那么虚弱。现在${heA}是一个能力出众且可爱的幼年女巫，穿着 oversized 的长袍，尽管${heA}必须努力不让${hisA}的帽子遮住${hisA}整个头部。`;
					} else if (V.minimumSlaveAge <= 7) {
						return `${HeA}决定接受${hisA}的咒语，现在看起来像一个可爱的${loliA}女巫。${HeA}必须小心${hisA}的步子，以免被${hisA}拖曳的长袍绊倒，还必须不断调整${hisA}那几乎要吞没头部的帽子。`;
					} else if (V.minimumSlaveAge <= 12) {
						return `${HeA}决定接受${hisA}的法术，现在看起来像个可爱的小女巫。${HisA}的长袍有点长，但${heA}应付得挺好。`;
					} else if (V.minimumSlaveAge < 18) {
						return `${HeA}决定接受${hisA}的咒语，现在看起来像个初出茅庐的少女女巫。`;
					} else {
						return `${HeA}决定接受${hisA}法术，现在看起来像个刚成年的女巫。`;
					}
				},
				"slimness enthusiast": `${HeA}开始在${hisA}的长袍下穿上了束身衣，以隐藏${hisA}的丰满。结合${hisA}减轻后的体型，${heA}轻松地展现出了纤细的外表。`,
				"body purist": `${HeA} 已尝试修复 ${hisA} 的拼写错误，并成功阻止了 ${hisA} 的衣物变得透明，仅对 ${himselfA} 有效。${HeA} 显得赤裸裸的，尽管 ${heA} 穿着完整，这让在场的每个人都感到十分愉悦。`,
				"intellectual dependency": `${HeA} 还没弄明白是 ${heA} 抽走了 ${hisA} 的智力；不过既然你现在的所有法术都有这么多有趣的效果，那也无所谓了！（而且你也看不懂字。）`,
				"slave professionalism": `${HeA}设法弄清了这道法术的一些诀窍，不过这也让${himA}变得相当追求完美。`,
				"petite admiration": `${HeA}决定接受${hisA}咒语带来的变短效果，并借助增强力量，能够很好地应对${hisA}比例巨大的乳房。`,
				"statuesque glorification": `${HeA}成功修正了咒语，甚至将其施展成功。${HeA}挺直身子，为${hisA}的成功感到自豪。`,
			},
			"ERROR_1606_APPEARANCE_FILE_CORRUPT": {
				"default": ``,
				"paternalist": `穿着不合身的衣服。${hisA}扣错纽扣的衬衫和歪斜的裙子下，能看见各种动作。`,
				"degradationist": `除了遍布${hisA}身体的一些超大、造型怪异的穿刺饰物外，什么也没穿。你发誓看到${hisA}皮肤下有东西在动，而且${hisA}的穿刺饰物似乎从不保持同样的形状或位置。`,
				"supremacist": `一丝不挂。${HeA}隐约看起来像${V.arcologies[0].FSSupremacistRace}，但有些不对劲。你发誓看到${hisA}皮肤上有鱼鳞般的斑块，但每当你试图集中注意力时，它们就不断消失。`,
				"subjugationist": `一丝不挂。${HeA}隐约看起来像${V.arcologies[0].FSSubjugationistRace}，但有些不对劲。你发誓看到${hisA}皮肤上有鱼鳞般的斑块，但每当你试图集中注意力时，它们就不断消失。`,
				"roman revivalist": `穿着一条折叠得很糟糕的托加长袍。你发誓看到 ${hisA} 皮肤下有东西在动。`,
				"neoimperialist": `穿着一件紧身连体衣，你发誓它会以令人不安的方式动来动去。是连体衣在动，还是下面的皮肤在动？`,
				"aztec revivalist": `穿着破烂的维皮尔罩衫。${HeA}隐约像阿兹特克人，但有些不对劲。你发誓看到${hisA}皮肤下有东西在动。`,
				"egyptian revivalist": `一丝不挂。${HeA}隐约像埃及人，但有些不对劲。你发誓看到${hisA}皮肤下有东西在动。`,
				"edo revivalist": `穿着宽松的和服。${HeA}隐约像日本人，但有些不对劲。你发誓看到${hisA}皮肤下有东西在动。`,
				"arabian revivalist": `穿着各种丝绸。${HeA} 看起来隐约像阿拉伯人，但有些不对劲。你发誓你看到 ${hisA} 皮肤下有东西在动。`,
				"chinese revivalist": `穿着一件不合身的旗袍。${HeA}看起来隐约像中国人，但不对劲。你发誓你看到${hisA}衣服下甚至皮肤下有东西在动。`,
				"antebellum revivalist": `穿着一件不合身的舞会礼服。${HeA}看起来隐约像南方人，但有些不对劲。你穿着它，看到${hisA}皮肤下有东西在动。`,
				"chattel religionist": `什么都没穿。一个跳动的宗教象征从${hisA}的胸部生长出来，穿过${hisA}的乳房，一直延伸到${hisA}的私处，穿透${hisA}的阴道。如果这个符号还不够令人反感，你还能发誓看到${hisA}皮肤下有东西在动。`,
				"physical idealist": `一丝不挂。${HeA}浑身覆盖着看似肌肉的东西，不过它们隆起并令人不适地扭动着。`,
				"hedonistic decadence": `一丝不挂。${HeA} 身上覆盖着一层看起来像是厚厚脂肪的东西，不过你偶尔发誓能看到有什么东西从 ${hisA} 的褶皱间探出来。`,
				get "repopulation focus"() {
					if (V.seeHyperPreg === 1) {
						return `什么都没穿。 ${HisA} 的腹部极度肿胀，扭动着，几乎要爆开。 ${HisA} 的肚脐看起来像一个阴道；一个阴道正在产出无数幼虫般的生物。`;
					} else {
						return `一丝不挂。${HisA}的肚子圆鼓鼓的，因某种妊娠状态而蠕动。每隔一阵，${hisA}的肚脐就会裂开，一条虫状生物便扑通掉出来。`;
					}
				},
				"eugenics": `一丝不挂。你无法把目光从${hisA}完美的身体上移开，但同时，你对${himA}感到一种奇怪的危机感。`,
				"gender radicalist": `什么都没穿。尽管 ${heA} 没有阴茎，但你还是无法摆脱这是一种陷阱的感觉。`,
				"gender fundamentalist": `丰满的乳房、宽大的臀部，而且完全没有穿着任何衣物。你发誓${hisA}的乳房似乎在轻微地移动，而一个不寻常的隆起在${hisA}的下腹部蠕动着。`,
				"asset expansionist": `完全什么都没穿，毕竟 ${himA} 的身体根本无法容纳任何东西。${HeA} 绝对巨大，${hisA} 的乳房轻易地超越了 ${hisA} 的身体其余部分，并令人淫秽地颤动。每隔一段时间，一个隆起会沿着乳头移动，因为一条蠕虫状的生物出生到世界上。`,
				"transformation fetishist": `完全赤裸着，毕竟 ${himA} 的身体根本无法容纳任何东西。${HisA} 的乳房和臀部因巨大的、圆形物体的膨胀而开裂。这些球体略微透明；可以看到许多小蠕虫状的生物在其中蠕动。`,
				"pastoralist": `穿着什么都没有，毕竟没什么能穿得上${himA}。${HeA}绝对巨大，${hisA}的胸部轻松地压倒了${hisA}身体的其余部分，并且淫荡地颤动着。一种极其浓稠的白色液体正不断地从${hisA}张开的乳头中涌出。`,
				"maturity preferentialist": `一丝不挂。${HeA}看起来相当苍老脆弱，但${himA}身上有些不对劲。`,
				get "youth preferentialist"() {
					const r = [`一丝不挂。`];
					if (V.minimumSlaveAge === 3) {
						r.push(`${HeA}是个可爱的小家伙，正适合下手，不过${hisA}小小的身体里却散发着危险的气息。`);
					} else if (V.minimumSlaveAge <= 7) {
						r.push(`${HeA}是个可爱的${loliA}，正适合下手，不过${hisA}娇小的身体却散发着危险的气息。`);
					} else if (V.minimumSlaveAge <= 12) {
						r.push(`${HeA} 是个讨人喜欢的孩子，但${hisA}日渐成长的身体散发出一种危险气息。`);
					} else if (V.minimumSlaveAge < 18) {
						r.push(`${HeA}是个漂亮的青少年，正等着被人占有，不过${himA}身上散发着一种危险的气息。`);
					} else {
						r.push(`${HeA} 似乎刚成年，正适合被占有，但${himA}散发出一种危险的气息。`);
					}
					return r.join(" ");
				},
				"slimness enthusiast": `什么都没穿。${HeA}极其瘦削；可以看到多条管状附肢在${hisA}被挤压的身体里扭动。`,
				"body purist": `一丝不挂。${HisA}的身体完美无瑕，完美得过了头；看着${himA}时，你忍不住感到一阵不适。`,
				"intellectual dependency": `一丝不挂。${HeA} 似乎迷失了方向，极度渴望性爱，正待采撷；不过 ${himA} 身上散发着一种危险的气息。`,
				"slave professionalism": `穿着迷人的服装向你招手。${HeA} 承诺给你一个永生难忘的夜晚。永远难忘。`,
				"petite admiration": `一丝不挂。${HeA}如此娇小，${heA}可以轻松被拿下；事实上，这似乎正是${heA}想要的。`,
				"statuesque glorification": `一丝不挂；那只会妨碍${himA}捕食所有比${hisA}那赫然身形更小的东西。`,
			},
			"incubus": {
				"default": ``,
				"paternalist": `${HeA}开始穿相当保守的衣服，但什么也遮不住一条裤腿上的隆起和另一条裤腿里的两个圆球。`,
				"degradationist": `${HeA}最近在${hisA}的阴茎和睾丸上添加了大量令人反感的穿刺，此外还加了一对乳头环。一根细链连接着附在${hisA}阴茎头部的环，与装饰着${hisA}胸部的重环相连。`,
				"supremacist": `${HeA}是理想的${V.arcologies[0].FSSupremacistRace}男人，${hisA}巨大的鸡巴总是硬着，随时准备继续繁衍优等种族。`,
				"subjugationist": `${HeA} 是一个外表俊朗的 ${V.arcologies[0].FSSubjugationistRace} 男子，散发着一种充满欲望和危险的气息，仿佛在警告人们不要让低等种族的欲望失控。`,
				"roman revivalist": `${HeA}是理想的罗马男子，${hisA}托加袍下还挂着又大又沉的东西。`,
				"neoimperialist": `${HeA}看起来像一名理想的帝国骑士，穿着紧身皮裤和一件无法遮住他隆起的胸肌和巨大阴茎轮廓的纳米织物衬衫。`,
				"aztec revivalist": `${HeA}是理想的阿兹特克男子，戴着头饰，围着缠腰布，却遮不住${hisA}令人艳羡的资本。`,
				"egyptian revivalist": `${HeA}是理想的埃及男子，${hisA}缠腰布后面还垂着又大又沉的东西。`,
				"edo revivalist": `${HeA}是理想的日本男人，${hisA}两腿之间还有又大又沉的东西。`,
				"arabian revivalist": `${HeA} 是理想的阿拉伯男子，${hisA} 的丝绸长裤被某个硕大沉重的东西撑得鼓鼓囊囊。`,
				"chinese revivalist": `${HeA}是理想的中国男人，${hisA}两腿之间还有又大又沉的东西。`,
				"antebellum revivalist": `${HeA}是理想的南方男人，${hisA}两腿之间还有又大又沉的东西。`,
				"chattel religionist": `${HeA} 正穿着一具巨大的勃起。${HisA} 的睾丸明显地跳动着，渴望释放，但 ${hisA} 的负荷被一个带有你新宗教象征的大型塞子堵住了。只需轻轻一拉，就能沐浴在 ${hisA} 的祝福中。`,
				"physical idealist": `${HeA} 身上什么都没穿，只有一根巨大的勃起，而且覆盖着完美的肌肉。`,
				"hedonistic decadence": `${HeA} 身上什么都没穿，只有一根巨大的勃起，而且覆盖着完美的脂肪。`,
				"repopulation focus": `${HisA}的腹部因怀孕而隆起，与${hisA}勃起的阴茎不断争夺着从${hisA}的正面突出的位置。`,
				get "eugenics"() {
					const r = [`${HeA} 最近变得愈发令人难以抗拒；`];
					if (V.PC.vagina !== -1) {
						r.push(`你不禁想到那完美的阴茎深入你的阴道射精，你的肚子逐渐隆起，孕育出一个可爱的婴儿。`);
					} else {
						r.push(`这样的种马所繁衍的孩子简直难以想象。`);
					}
					return r.join(" ");
				},
				get "gender radicalist"() {
					if (V.arcologies[0].FSGenderRadicalistLawFuta === 1) {
						return `${HeA} 什么都没穿，最近还让 ${himselfA} 稍微显得更女性化了一些。${HeA} 努力做出夸张的动作，以展示藏在 ${hisA} 摆动的睾丸下的阴户。`;
					} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 2) {
						return `${HeA}最近增大了${hisA}的生殖器，已经放弃了穿裤子的尝试；裤子只会妨碍${hisA}明显的勃起。`;
					} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 3) {
						return `${HeA}什么都没穿，毕竟没什么能穿得上${himA}。${HisA}的阴茎和睾丸完全被${hisA}门框般粗壮的臀部、巨大的屁股和异常粗壮的大腿所掩盖。`;
					} else if (V.arcologies[0].FSGenderRadicalistLawFuta === 4) {
						return `${HeA} 穿着宽松的衣服，最近让 ${himselfA} 稍微显得更加女性化了一些。${HeA} 尽力让 ${hisA} 看起来像一个完美的小娘炮，尽管 ${hisA} 裤腿下有什么东西正在滑落。`;
					} else {
						return `${HeA}一丝不挂，最近让${himselfA}变得更加英俊，因为${heA}原本就已经完全符合社会的要求。`;
					}
				},
				"gender fundamentalist": `${HeA} 穿着一件可爱的连衣裙，紧紧贴合着 ${hisA} 吸引人的曲线。${HeA} 虽然让 ${himselfA} 显得更加女性化，但 ${hisA} 裙子下那团隆起却无法隐藏。`,
				"asset expansionist": `${HeA} 什么都没穿，毕竟没什么能穿在 ${himA} 身上。当 ${heA} 站起来时，${HisA} 的阴茎和睾丸大得都快碰到地面了。`,
				"transformation fetishist": `${HeA}穿着牛仔裤和一件紧身衬衫。${HisA}过于漫长的勃起沿着${hisA}的正面向上，从${hisA}的上衣领口突出。`,
				"pastoralist": `${HeA} 一丝不挂——不过反正也没有什么衣服能穿得下 ${himA}. ${HisA} balls are absolutely massive; ${hisA} 硕大的阴茎搁在上面时也显得微不足道。 ${HeA} 几乎每走一步都会过度受刺激并高潮不止 ${hisA} sack.`,
				"maturity preferentialist": `${HeA}最近开始将${himselfA}展现为一位经验丰富、成熟稳重的男人，留着莫名眼熟的八字胡和山羊胡。`,
				get "youth preferentialist"() {
					const r = [`${HeA}最近调整了${hisA}年龄，以反映你所处的崇尚年轻的社会。`];
					if (V.minimumSlaveAge === 3) {
						r.push(`${HeA} 是个可爱的小孩，一个巨大的阴茎从 ${hisA} 的短裤下垂下来。`);
					} else if (V.minimumSlaveAge <= 7) {
						r.push(`${HeA} 是一个可爱的少年，穿着装满睾丸的短裤，巨大的勃起从 ${hisA} 衬衫下偷偷露出。`);
					} else if (V.minimumSlaveAge <= 12) {
						r.push(`${HeA} 是个迷人的青春期前孩子，${hisA} 的裤腿里有一处惊人的隆起，延伸超过半条裤腿。`);
					} else if (V.minimumSlaveAge < 18) {
						r.push(`${HeA}是个迷人的少年，${hisA}的裤腿下有一道毫不掩饰的鼓包。`);
					} else {
						r.push(`${HeA}是个迷人的年轻人，${hisA}裤腿下有一处毫不掩饰的隆起。`);
					}
					return r.join(" ");
				},
				"slimness enthusiast": `${HeA} 最近减掉了 ${hisA} 身体的脂肪；除了 ${hisA} 比例巨大的阴茎以外，其他地方都瘦了。`,
				"body purist": `${HeA}什么都没穿，乐于展示${hisA}完美的身体。${HisA}的阴茎和睾丸现在大小刚好适合穿透一个自然女孩。`,
				get "intellectual dependency"() {
					if (V.arcologies[0].FSIntellectualDependencyLawBeauty === 1) {
						return `${HeA} 只穿着一条牛仔裤，裤门襟敞开着，好让 ${hisA} junk hang loose. ${HeA} likes ${hisA} sex simple and straightforward. (The button is too difficult for ${himA}.)`;
					} else {
						return `${HeA}一丝不挂；穿着只会碍事。${HeA}已经硬了，随时可以开始，反正${heA}也想不出还能做别的什么。`;
					}
				},
				"slave professionalism": `${HeA}穿着考究的西装，准备提出一个无人能拒绝的交易。`,
				"petite admiration": `${HeA} 一丝不挂，最近还把 ${himselfA} 变得相当矮；这个身高正好能溜过人群，不被人看见地拍打臀部。`,
				"statuesque glorification": `${HeA} 什么都没穿，最近让 ${himselfA} 变得非常高，非常高，以至于很少有人能阻止 ${himA} 把 ${hisA} 的阴茎塞进他们的脸里。`,
			},
			"succubus": {
				"default": ``,
				"paternalist": `${HeA}穿着一件绝对惊艳的连衣裙，完美勾勒出${hisA}的曲线。令人惊讶的是，${heA}甚至还穿着内衣。`,
				"degradationist": `${HeA}最近在${hisA}的阴唇上添加了大量令人反感的穿刺，此外还加了一对乳头环和一个大而重的环在${hisA}的阴蒂上。一根细链将阴蒂环连接到装饰着${hisA}胸部的重环上。`,
				"supremacist": `事实上，${heA} 是你见过的最美丽的 ${V.arcologies[0].FSSupremacistRace} ${womanA}。`,
				"subjugationist": `事实上，${heA} 是你见过的最美丽的 ${V.arcologies[0].FSSubjugationistRace} ${womanA}。`,
				"roman revivalist": `事实上，${heA} 是你见过的最惊艳的罗马 ${womanA}。`,
				"neoimperialist": `事实上，${heA} 是你见过的最惊艳的帝国 ${womanA}。`,
				"aztec revivalist": `事实上，${heA} 是你见过的最惊艳的阿兹特克 ${womanA}。`,
				"egyptian revivalist": `事实上，${heA} 是你见过的最惊艳的埃及 ${womanA}。`,
				"edo revivalist": `事实上，${heA} 是你见过的最惊艳的日本 ${womanA}。`,
				"arabian revivalist": `事实上，${heA} 是你见过的最惊艳的阿拉伯 ${womanA}。`,
				"chinese revivalist": `事实上，${heA} 是你见过的最惊艳的中国 ${womanA}。`,
				"antebellum revivalist": `事实上，${heA} 是你见过的最惊艳的南方 ${womanA}。`,
				"chattel religionist": `${HeA} 穿着一条紧身连衣裙，模仿你新宗教的象征；它完全暴露了 ${hisA} 的乳头和阴部。`,
				get "physical idealist"() {
					if (V.arcologies[0].FSPhysicalIdealistStrongFat === 1) {
						return `${HeA}除了丁字裤什么也没穿，丁字裤在${hisA}厚厚的脂肪层下几乎看不见。${HisA}柔软的身形掩盖了${hisA}巨大的力量。`;
					} else {
						return `${HeA}只穿着一条紧身丁字裤，以展示${hisA}完美的肌肉身材。`;
					}
				},
				get "hedonistic decadence"() {
					const r = [`${HeA} 什么都没穿，选择让 ${hisA} 肥硕的肚子遮住 ${hisA} 的私密部位。`];
					if (V.arcologies[0].FSHedonisticDecadenceStrongFat === 1) {
						r.push(`${HeA}可能看起来柔软又肉乎乎的，但${hisA}厚厚的赘肉下隐藏着${hisA}无比发达的肌肉。`);
					}
					return r.join(" ");
				},
				"repopulation focus": `${HeA} 穿着一件过于紧绷的连衣裙，紧紧贴着 ${hisA} 三只圆润的腹部和充满乳汁的乳房。${HeA} 正在因母性而闪闪发光。`,
				get "eugenics"() {
					const r = [`${HeA} 最近变得愈发令人难以抗拒；`];
					if (V.PC.dick !== 0) {
						r.push(`你忍不住幻想 fuck ${himA} 怀着你的完美孩子。`);
					} else {
						r.push(`你不禁对${hisA}的身体感到有些羡慕。`);
					}
					return r.join(" ");
				},
				get "gender radicalist"() {
					if (V.arcologies[0].FSGenderRadicalistLawFuta === 3) {
						return `${HeA}穿着一条极不合身的弹力裤，只勉强拉到${hisA}的屁股中间。${HisA}那宽得能堵门的胯部、巨大的臀部和格外粗壮的大腿在紧绷的布料下惊人地晃动着。`;
					} else {
						return `${HeA}穿着宽松的裤子和一件宽松的衬衫。由于${hisA}的外貌被改得具有迷人的中性美，一眼很难分辨${hisA}的性别。`;
					}
				},
				"gender fundamentalist": `${HeA}穿着一条合身的连衣裙，凸显出${hisA}女性曲线。考虑到${heA}最近调整了${hisA}的身体，使其成为一位可爱的未来母亲，这景象真是美极了。`,
				"asset expansionist": `${HeA} 什么都没穿，毕竟没什么能套在 ${himA} 身上。${HisA} 的乳房在 ${heA} 站立时几乎碰到地面，但依然挺拔自然。${HisA} 的屁股大得惊人，让人不禁怀疑 ${heA} 怎么还能走路。`,
				"transformation fetishist": `${HeA}穿着一条紧身小短裙，完美勾勒出${hisA}巨大的臀部植入物，勉强包裹着${hisA}海滩球大小的胸部。`,
				"pastoralist": `${HeA} 穿着印有牛图案的比基尼，覆盖在 ${hisA} 大如头部的乳房上。四个湿斑始终装饰着 ${hisA} 的上衣。`,
				"maturity preferentialist": `${HeA}最近开始将${himselfA}展现为一名经验丰富、成熟的${womanA}；人们只能好奇${heA}懂得哪些姿势和技巧。`,
				get "youth preferentialist"() {
					const r = [`${HeA}最近调整了${hisA}年龄，以反映你所处的崇尚年轻的社会。`];
					if (V.minimumSlaveAge === 3) {
						r.push(`${HeA} 是个穿着可爱粉色连衣裙的惹人喜爱的小幼儿。`);
					} else if (V.minimumSlaveAge <= 7) {
						r.push(`${HeA}是个可爱的${loliA}，穿着紧身包裆的短裤和紧身抹胸，贴在${hisA}平坦的胸前。`);
					} else if (V.minimumSlaveAge <= 12) {
						r.push(`${HeA}是个迷人的青春期前孩子，穿着紧身牛仔短裤和宽松短上衣，覆盖着${hisA}胸前小小的蓓蕾。`);
					} else if (V.minimumSlaveAge < 18) {
						r.push(`${HeA}是一个迷人的青少年，穿着短裤和一件透明的上衣，展示了${hisA}刚刚发育的乳房。`);
					} else {
						r.push(`${HeA}是个迷人的年轻人，穿着薄纱连衣裙，展现出${hisA}青春的曲线。`);
					}
					return r.join(" ");
				},
				get "slimness enthusiast"() {
					if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) {
						return `${HeA} has recently slimmed ${hisA} body down tremendously; ${hisA} breasts are flat as can be, as is ${hisA} 后面。 ${HeA} 喜欢穿极其纤细、紧贴身体的系带比基尼 ${hisA} body and barely covers ${hisA} non-existent assets.`;
					} else {
						return `${HeA}最近让${hisA}的身材瘦了下来，并开始穿贴身衣物来展示${hisA}柔美的身段。`;
					}
				},
				"body purist": `${HeA} 一丝不挂，乐于展示 ${hisA} 无瑕的身体。${HisA} 曲线完美；这是形容 ${himA} 的唯一方式。`,
				get "intellectual dependency"() {
					const r = [`${HeA}一丝不挂；衣服只会碍事。`];
					if (V.arcologies[0].FSIntellectualDependencyLawBeauty === 1) {
						r.push(`${HisA}浓艳的妆容、长长的指甲、华美的头发，`);
						if (V.arcologies[0].FSSlimnessEnthusiastLaw !== 1) {
							if (!FutureSocieties.isActive('FSSlimnessEnthusiast')) {
								if (FutureSocieties.isActive('FSAssetExpansionist') || FutureSocieties.isActive('FSTransformationFetishist')) {
									r.push(`heaving`);
									if (FutureSocieties.isActive('FSTransformationFetishist')) {
										r.push(`fake`);
									}
									r.push(`tits, downright massive`);
									if (FutureSocieties.isActive('FSTransformationFetishist')) {
										r.push(`implant-filled`);
									}
									r.push(`ass,`);
								} else {
									r.push(`huge tits, fat ass,`);
								}
							} else {
								if (FutureSocieties.isActive('FSTransformationFetishist')) {
									r.push(`假胸，假屁股，`);
								} else {
									r.push(`胸部突破了良好品味的界限，几乎到了下流的臀部，`);
								}
							}
						}
						if (FutureSocieties.isActive('FSRepopulationFocus')) {
							r.push(`baby bump,`);
						}
						r.push(`纤细的腰肢和巨大的吮吸肉棒的嘴唇，比${heA}所能表达的更能诠释“无脑美女”。`);
					} else {
						r.push(`${HeA} 湿润了，准备好开始了，不过 ${heA} 也想不出还能做别的什么。`);
					}
					return r.join(" ");
				},
				"slave professionalism": `${HeA}穿着一件绝对惊艳的连衣裙，完美贴合并凸显${hisA}的曲线。${himA}身上散发出一种专业气息，预示着难以置信的一夜。`,
				"petite admiration": `${HeA}最近显著降低了${hisA}身高，现在正好适合坐在别人腿上交配。`,
				"statuesque glorification": `${HeA} 最近大幅增加了${hisA}的身高，并开始穿着能展示${hisA}身体和双腿长度的衣服。`,
			},
			"cowgirl": {
				"default": ``,
				"paternalist": ``,
				"degradationist": ``,
				supremacist: ``,
				subjugationist: ``,
				"roman revivalist": ``,
				"neoimperialist": ``,
				"aztec revivalist": ``,
				"egyptian revivalist": ``,
				"edo revivalist": ``,
				"arabian revivalist": ``,
				"chinese revivalist": ``,
				"antebellum revivalist": ``,
				"chattel religionist": ``,
				"repopulation focus": ``,
				"eugenics": ``,
				"physical idealist": ``,
				"hedonistic decadence": ``,
				"gender radicalist": ``,
				"gender fundamentalist": ``,
				"asset expansionist": ``,
				"transformation fetishist": ``,
				"pastoralist": ``,
				"maturity preferentialist": ``,
				"youth preferentialist": ``,
				"slimness enthusiast": ``,
				"body purist": ``,
				"intellectual dependency": ``,
				"slave professionalism": ``,
				"petite admiration": ``,
				"statuesque glorification": ``,
			},
			"harpygirl": {
				"default": ``,
				"paternalist": ``,
				"degradationist": ``,
				supremacist: ``,
				subjugationist: ``,
				"roman revivalist": ``,
				"neoimperialist": ``,
				"aztec revivalist": ``,
				"egyptian revivalist": ``,
				"edo revivalist": ``,
				"arabian revivalist": ``,
				"chinese revivalist": ``,
				"antebellum revivalist": ``,
				"chattel religionist": ``,
				"repopulation focus": ``,
				"eugenics": ``,
				"physical idealist": ``,
				"hedonistic decadence": ``,
				"gender radicalist": ``,
				"gender fundamentalist": ``,
				"asset expansionist": ``,
				"transformation fetishist": ``,
				"pastoralist": ``,
				"maturity preferentialist": ``,
				"youth preferentialist": ``,
				"slimness enthusiast": ``,
				"body purist": ``,
				"intellectual dependency": ``,
				"slave professionalism": ``,
				"petite admiration": ``,
				"statuesque glorification": ``,
			},
			"kitsunegirl": {
				"default": ``,
				"paternalist": ``,
				"degradationist": ``,
				supremacist: ``,
				subjugationist: ``,
				"roman revivalist": ``,
				"neoimperialist": ``,
				"aztec revivalist": ``,
				"egyptian revivalist": ``,
				"edo revivalist": ``,
				"arabian revivalist": ``,
				"chinese revivalist": ``,
				"antebellum revivalist": ``,
				"chattel religionist": ``,
				"repopulation focus": ``,
				"eugenics": ``,
				"physical idealist": ``,
				"hedonistic decadence": ``,
				"gender radicalist": ``,
				"gender fundamentalist": ``,
				"asset expansionist": ``,
				"transformation fetishist": ``,
				"pastoralist": ``,
				"maturity preferentialist": ``,
				"youth preferentialist": ``,
				"slimness enthusiast": ``,
				"body purist": ``,
				"intellectual dependency": ``,
				"slave professionalism": ``,
				"petite admiration": ``,
				"statuesque glorification": ``,
			},
			"lamiagirl": {
				"default": ``,
				"paternalist": ``,
				"degradationist": ``,
				supremacist: ``,
				subjugationist: ``,
				"roman revivalist": ``,
				"neoimperialist": ``,
				"aztec revivalist": ``,
				"egyptian revivalist": ``,
				"edo revivalist": ``,
				"arabian revivalist": ``,
				"chinese revivalist": ``,
				"antebellum revivalist": ``,
				"chattel religionist": ``,
				"repopulation focus": ``,
				"eugenics": ``,
				"physical idealist": ``,
				"hedonistic decadence": ``,
				"gender radicalist": ``,
				"gender fundamentalist": ``,
				"asset expansionist": ``,
				"transformation fetishist": ``,
				"pastoralist": ``,
				"maturity preferentialist": ``,
				"youth preferentialist": ``,
				"slimness enthusiast": ``,
				"body purist": ``,
				"intellectual dependency": ``,
				"slave professionalism": ``,
				"petite admiration": ``,
				"statuesque glorification": ``,
			},
			"spidergirl": {
				"default": ``,
				"paternalist": ``,
				"degradationist": ``,
				supremacist: ``,
				subjugationist: ``,
				"roman revivalist": ``,
				"neoimperialist": ``,
				"aztec revivalist": ``,
				"egyptian revivalist": ``,
				"edo revivalist": ``,
				"arabian revivalist": ``,
				"chinese revivalist": ``,
				"antebellum revivalist": ``,
				"chattel religionist": ``,
				"repopulation focus": ``,
				"eugenics": ``,
				"physical idealist": ``,
				"hedonistic decadence": ``,
				"gender radicalist": ``,
				"gender fundamentalist": ``,
				"asset expansionist": ``,
				"transformation fetishist": ``,
				"pastoralist": ``,
				"maturity preferentialist": ``,
				"youth preferentialist": ``,
				"slimness enthusiast": ``,
				"body purist": ``,
				"intellectual dependency": ``,
				"slave professionalism": ``,
				"petite admiration": ``,
				"statuesque glorification": ``,
			},
		};
		return fsAppearance[V.assistant.appearance][V.assistant.fsAppearance];
	}
};

globalThis.assistantFS = function() {
	const el = new DocumentFragment();
	for (const FS of App.Data.Assistant.appearanceForFS.keys()) {
		if (FutureSocieties.isActive(FS)) {
			const linkArray = [];
			const div = document.createElement("div");
			div.append(App.Data.FutureSociety.records[FS].noun, " likes: ");

			for (const appearance of App.Data.Assistant.appearanceForFS.get(FS)) {
				if (App.Data.Assistant.appearances.get(appearance).requirements) {
					if (V.assistant.appearance === appearance) {
						linkArray.push(
							App.UI.DOM.disabledLink(
								capFirstChar(appearance),
								["Currently Selected"]
							)
						);
					} else {
						linkArray.push(
							App.UI.DOM.link(
								capFirstChar(appearance),
								() => {
									V.assistant.appearance = appearance;
									App.UI.reload();
								}
							)
						);
					}
				}
			}

			for (let i = 0; i < linkArray.length; i++) {
				div.append(linkArray[i]);
				if (i === linkArray.length - 2) {
					div.append(" and ");
				} else if (i === linkArray.length - 1) {
					div.append(".");
				} else {
					div.append(", ");
				}
			}
			el.append(div);
		}
	}
	return el;
};

globalThis.availableAssistantAppearances = function() {
	const el = document.createElement("div");
	const {hisA} = getPronouns(assistant.pronouns().main).appendSuffix('一个');
	el.append(`Select ${hisA} appearance: `);

	const options = [];
	for (const [appearance, obj] of App.Data.Assistant.appearances) {
		if (obj.requirements) {
			options.push({key: appearance, name: capFirstChar(appearance)});
		}
	}
	el.append(App.UI.DOM.makeSelect(options, V.assistant.appearance, appearance => {
		V.assistant.appearance =/** @type {assistantAppearance} */ (appearance);
		App.UI.reload();
	}));

	return el;
};

globalThis.customAssistantImage = function() {
	const {himA} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
	let el = document.createElement('p');
	el.append(`为${himA}指定自定义图像：`);

	const textbox = document.createElement("input");
	textbox.value = V.assistant.customImage ? V.assistant.customImage.filename : "";
	el.appendChild(textbox);

	let kbd = document.createElement('kbd');
	const select = document.createElement('select');
	select.style.border = "none";

	[
		"png",
		"jpg",
		"jpeg",
		"gif",
		"webm",
		"webp",
		"mp4"
	].forEach((fileType) => {
		const el = document.createElement('option');
		el.value = fileType;
		el.text = fileType.toUpperCase();
		select.add(el);
	});
	select.value = V.assistant.customImage ? V.assistant.customImage.format : "png";

	kbd.append(`.`);
	kbd.appendChild(select);
	el.appendChild(kbd);

	el.appendChild(
		App.UI.DOM.link(
			` Reset`,
			() => {
				V.assistant.customImage = null;
				App.UI.reload();
			},
		)
	);

	let choices = document.createElement('div');
	choices.className = "choices";
	let note = document.createElement('span');
	note.className = "note";
	note.append(`Place file in the `);
	note.appendChild(App.UI.DOM.makeElement('kbd', 'resources'));
	note.append(` 文件夹。请先从菜单中选择扩展名，然后在空白处输入文件名并按回车。例如，对于路径为 `);
	note.appendChild(App.UI.DOM.makeElement('kbd', `\\bin\\resources\\assistant slimegirl.png`));
	note.append(`, choose `);
	note.appendChild(App.UI.DOM.makeElement('kbd', 'png'));
	note.append(` then enter `);
	note.appendChild(App.UI.DOM.makeElement('kbd', 'assistant slimegirl'));
	note.append(`.`);

	choices.appendChild(note);
	el.appendChild(choices);

	textbox.onchange = () => {
		if (textbox.value.length === 0) {
			V.assistant.customImage = null;
		} else {
			if (!V.assistant.customImage) {
				V.assistant.customImage = {
					filename: textbox.value,
					format: /** @type {FC.ImageFormat} */ (select.value)
				};
			} else {
				V.assistant.customImage.filename = textbox.value;
			}
			App.UI.reload();
		}
	};
	select.onchange = () => {
		if (!V.assistant.customImage) {
			V.assistant.customImage.format = /** @type {FC.ImageFormat} */ (select.value);
		}
	};

	return el;
};
