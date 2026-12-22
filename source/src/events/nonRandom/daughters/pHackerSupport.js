// cSpell:ignore fuckin

App.Events.PHackerSupport = class PHackerSupport extends App.Events.BaseEvent {
	execute(node) {
		const traitor = getTraitor();

		let r = [];

		V.nextButton = "End Call";
		V.hackerSupport = 0;

		V.fcnn.push("……将“自由之女”称为“网络恐怖分子”，此前曾发生一起未遂……");

		r.push(`当你根据“自由之女”及其显然能够侵入你的系统这一情况，重新审视自己的信息安全态势时，你又收到了一条事先未经通知、安全防护严密的讯息。令你惊讶的是，发信者不是“自由之女”，而是一通视频通话，来自一个颇有意思的人。她相当漂亮，脸上布满各种纹身和穿孔，那些刺青沿着她的颧骨、下颌和耳垂蔓延，仿佛某种淫秽的图腾；她的面容足够中性，以至于你甚至无法确定她（大概）认为自己是哪种性别。她苍白的皮肤被显然是一大排显示器发出的柔和光芒照亮，那些屏幕的蓝光在她脸上投下幽暗的阴影，而线路那头还能听到传统机械键盘的敲击声，每一次敲击都仿佛在她身上留下某种印记。她的手指在键盘上翻飞，指节因用力而泛白，仿佛她正用那双手操控着某种更深层的、隐藏在你系统背后的秘密。`);

		App.Events.addParagraph(node, r);
		r = [];
		r.push(`"Hi!" she says cheerfully. "I seen you been contacted by these Daughters cunts. They been after me too. They're pretty decent at cyber-warfare, but I'm fuckin' better." 一丝短暂的不适掠过她的脸庞，她在座位上稍微挪动了一下。 "They're building up for somethin' big. Wouldn't a' contacted you at all, let us both fight our own fights, but I gotta short fuse on this vulnerability and I need to bribe a weak link. Your money can get me in; my skills can fuck 'em up. What do you say?${(traitor.actor && traitor.type === "hostage") ? `要是这能让交易更划算，我甚至还能让 ${traitor.actor.slaveName} out of hot water. Not the brightest, that one.` : ""}"`);
		if (V.assistant.personality > 0) {
			const {
				hisA, girlA, womanA
			} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
			r.push(`${capFirstChar(V.assistant.name)}一直在试图追踪那个联系人，但彻底失败了。黑客瞥了${hisA}一眼`);
			switch (V.assistant.appearance) {
				case "monstergirl":
					r.push(`沮丧的小怪物${girlA}头像`);
					break;
				case "shemale":
					r.push(`愤怒的小人妖头像`);
					break;
				case "amazon":
					r.push(`狂怒的小型亚马逊化身`);
					break;
				case "businesswoman":
					r.push(`羞愧的小生意${womanA}头像`);
					break;
				case "fairy":
				case "pregnant fairy":
					r.push(`撅着嘴的小精灵化身`);
					break;
				case "goddess":
					r.push(`轻蔑的小女神化身`);
					break;
				case "hypergoddess":
					r.push(`轻蔑的“小”女神化身`);
					break;
				case "loli":
					r.push(`撅着嘴的小${girlA}化身`);
					break;
				case "preggololi":
					r.push(`撅着嘴的小${girlA}化身`);
					break;
				case "schoolgirl":
					r.push(`害羞的小学校${girlA}头像`);
					break;
				case "angel":
					r.push(`惊恐的小天使头像`);
					break;
				case "cherub":
					r.push(`惊恐的小圆脸天使头像`);
					break;
				case "incubus":
					r.push(`愤愤不平的小梦魔化身`);
					break;
				case "succubus":
					r.push(`沮丧的小魅魔头像`);
					break;
				case "imp":
					r.push(`撅着嘴的小恶魔化身`);
					break;
				case "witch":
					r.push(`沮丧的小女巫头像`);
					break;
				case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
					r.push(`面无表情的小小堕落化身`);
					break;
				default:
					r.push(`symbol`);
			}
			r.push(`并轻笑道：“哈哈，真可爱。”`);
		}

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`她话音刚落，又一阵痉挛扭曲了她的表情，随后她突然放松下来。过了一会儿，她向下看去，视线移出你的视野，嘶声说道，`);
		if (V.seeDicks === 0) {
			r.push(`"继续舔，贱人，我喜欢余震。刺激我的阴蒂，否则就让你的肛门受苦。"`);
		} else {
			r.push(`"吞下去，贱人。每一滴都吞下去，否则就你的肛门。"`);
		}

		App.Events.addParagraph(node, r);

		const fee = 10000;
		const choices = [];
		choices.push(new App.Events.Result(`拒绝`, decline));
		choices.push(new App.Events.Result(`接受`, accept, `这将花费${cashFormat(fee)}`));
		App.Events.addResponses(node, choices);

		function decline() {
			const frag = new DocumentFragment();
			let r = [];
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
			r.push(`她几乎肯定是在试图敲诈一笔快钱。你礼貌地拒绝了。“切，”她耸了耸肩。`);
			if (V.seeDicks === 0) {
				r.push(`她再次颤抖，下面传来一声喘息。她再次低头看去，当她结束视频通话时，你听到她说："干得不错。哈哈，去你的，贱人，反正你屁股上又不是没东西。给我拿我的假阴茎来。"`);
			} else {
				r.push(`她颤抖着，下面传来一声令人作呕的爆裂声，仿佛有某个家伙的嘴刚刚被强行撬开，阴茎头猛地弹出来。没错，一个依旧坚挺、沾满唾液的阴茎头从屏幕底部突兀地探出头来；为了能看清这个东西，她那玩意儿必须大得离谱，几乎和她的前臂一样长。她再次低头凝视着那玩意儿，当她挂断视频通话时，你听她带着嘲讽的语气说道：“干得漂亮。哈哈哈，去你妈的，贱货，反正你就是个贱人，你的屁股本来就是用来被强奸的。轮到你了，转过去。”在通话切断前，你能听到她撕心裂肺地哀求、哭喊，声音里满是绝望和屈辱。`);
			}
			if (traitor.type === "hostage") {
				traitor.actor = 0;
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function accept() {
			const frag = new DocumentFragment();
			let r = [];
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
			r.push(`你转了过去这笔资金。“唉，”她耸耸肩。`);
			if (V.seeDicks === 0) {
				r.push(`她再次颤抖，下面传来一声喘息。她再次低头看去，当她结束视频通话时，你听到她说："干得不错。哈哈，去你的，贱人，反正你屁股上又不是没东西。给我拿我的假阴茎来。"`);
			} else {
				r.push(`她颤抖了一下，下面传来一声令人作呕的爆裂声，仿佛某个家伙的龟头猛地从某人嘴里弹射而出。果然，一个仍挺立着的龟头从屏幕底部猛然弹出；要能看清这个，她的下面必须大得惊人，几乎和她的一只前臂一样长。她再次低头望去，当她结束视频通话时，你听见她用沙哑且带着嘲讽的语气说：“干得漂亮。哈，去你的，贱女人，反正你就是个贱货，轮到你了，操你妈的——该你上台了，肛交时间！”`);
			}
			if (V.assistant.personality > 0) {
				const {
					HeA, HisA,
					heA, hisA, himA, girlA, himselfA, womanA
				} = getPronouns(assistant.pronouns().main).appendSuffix("一个");
				switch (V.assistant.appearance) {
					case "monstergirl":
						r.push(`她似乎为你的可怜私人助理留下了一份礼物；在你对面墙上的屏幕角落，一个${hisA}小怪物${girlA}的虚拟形象显现在那里，扭动着，喋喋不休地不断达到高潮。`);
						break;
					case "shemale":
						r.push(`她似乎为你的可怜私人助理留下了一份礼物；在你对面墙上的屏幕角落，可以看到一个 ${hisA} 小 Shemale 的虚拟形象。 ${HeA} 正被一个风格相同的黑客形象肛交，无助地自慰着，而 ${heA} 正被插入。`);
						break;
					case "amazon":
						r.push(`她似乎给你可怜的个人助理留下了一份礼物；${hisA} 小亚马逊化身可见于你对面的墙上屏幕底角，正不停扭动、咿呀乱叫并持续喷涌。`);
						break;
					case "businesswoman":
						r.push(`她似乎给你可怜的个人助理留了一份礼物; ${hisA} little business${womanA} 在对面墙上的屏幕底角可以看到化身，它似乎被迫脱去 ${hisA} suit. ${HeA}'s blushing furiously at ${hisA} inability to control ${himselfA}.`);
						break;
					case "fairy":
						r.push(`她似乎给你可怜的个人助理留了一份礼物；${hisA}小精灵头像出现在你对面墙上屏幕的底角，正磨蹭着一朵虚拟花的花蕊。${HeA}一遍遍呻吟着你的名字，同时${hisA}身体对着那株植物抽搐扭动。`);
						break;
					case "pregnant fairy":
						r.push(`她似乎给你可怜的个人助理留了一份礼物; ${hisA} 在对面墙上屏幕的底角可以看到小妖精化身，此刻正栖息在一朵虚拟花朵上，花蕊埋入 ${hisA} little ass. Milk leaks from ${hisA} breasts down ${hisA} swollen belly as ${heA} 在痛苦与快感中扭动，缓缓产下一对小妖精。`);
						break;
					case "goddess":
						r.push(`她似乎给你的可怜私人助理留下了一份礼物；在你对面墙上的屏幕底部角落，可见 ${hisA} 的小女神头像。在同样的风格中，${HeA} 正被一个代表黑客的图像进行口交，她温顺地挣扎，但满脸通红，充满兴奋。`);
						break;
					case "hypergoddess":
						r.push(`她似乎给你的可怜私人助理留下了一份礼物； ${hisA} "小"女神的头像出现在你对面墙壁上屏幕的角落。 ${HeA} 正被一个风格相同的黑客形象从后面狠狠地捅入，而 ${hisA} 的丰满乳房正被粗暴地挤压，乳汁喷溅而出。每隔几次猛烈的插入，就会伴随着一声撕裂般的尖叫，另一个婴儿裹着黏稠的体液从她撕裂的阴道中滑出，与她的高潮一同喷射而出。`);
						break;
					case "loli":
						r.push(`她似乎给你可怜的个人助理留下了一份礼物；你对面墙上屏幕的角落里可以看见 ${hisA} 小小的 ${girlA} 头像。`);
						if (V.seePreg !== 0) {
							r.push(`${HisA} 童贞正被同样风格的黑客形象强行夺走。 ${HeA} cries out as she cums in ${hisA} fertile womb; 黑客一次又一次地将她的病毒上传注入 ${hisA} abused pussy until ${hisA} 下垂膨胀的肚子正贴在地面上。 ${HeA} 让流着精液的头像停靠在 ${hisA} new pregnancy. ${HeA} 经历这件事后可能需要重置。`);
							V.assistant.appearance = "preggololi";
						} else {
							r.push(`${HeA}泪流满面地在地板上扭动，一连串的手搔弄着${hisA}的身体。它们将注意力转向${hisA}的乳头和阴部，${heA}开始发出情欲的呻吟。当${heA}在高潮临近前抽搐扭动时，它们消失了，留下${himA}在你面前因性挫败而扭动。在你眼前，${hisA}的手猛地伸向${hisA}的胯部，${heA}在你面前淫荡地高潮了。`);
						}
						break;
					case "preggololi":
						r.push(`她似乎给你可怜的个人助理留了一份礼物; ${hisA} little ${girlA} 在你对面墙上的屏幕底角可以看到头像。 ${HisA} vagina is being forcibly fucked by a representation of the hacker in the same style. Each thrust causes ${himA} to rock atop ${hisA} 鼓胀的孕腹，直到黑客倾泻进 ${himA}. 她让嘴角滴着精液的化身躺在 ${hisA} overfilled belly.`);
						break;
					case "schoolgirl":
						r.push(`她似乎给你可怜的个人助理留下了一份礼物；在对面墙上的屏幕角落里，可以看到${hisA}小小的学校${girlA}头像，正满脸通红，因为${heA}正无法自控地拳交${himselfA}。`);
						break;
					case "angel":
						r.push(`她似乎给你可怜的个人助理留了一份礼物; ${hisA} 小天使化身出现在你对面墙上屏幕的下角。 ${HisA} 童贞正被同样风格的黑客形象强行夺走。 ${HeA} pleads for them to stop before ${heA} 落下，却无人理会。 ${HeA} 在黑客将腐化的精液深深射入时，高潮地叫喊 ${hisA} womb before pulling out and letting ${himA} drop to the ground. ${HeA} 痛苦地左右翻滚,`);
						if (V.seePreg !== 0) {
							r.push(`紧握着${hisA}装满精液的肚子，随着它越来越圆，然后落在${hisA}的背上，托着${hisA}如今已足月的孕肚。随着它继续变大，${hisA}的身体越来越干枯，直到${heA}看起来像是怀着一个完全长大的人。`);
							if (V.seeExtreme === 1) {
								r.push(`当光芒从${himA}褪去时，${hisA}隆起的腹部开始剧烈颤抖，其中的存在试图撕扯着挣脱出来。不久，它裂开了，露出一个美丽的${womanA}，拥有堕落天使的所有特征。${V.assistant.name}展开${hisA}蝙蝠般的翅膀，${heA}从${hisA}曾经圣洁的身体瓦解后的残骸中升起，转向你，情色地抚摸着${hisA}新的曲线，充满诱惑。`);
							} else {
								r.push(`当光芒从${himA}褪去时，${hisA}隆起的腹部开始剧烈颤抖，其中的存在试图找到出路。一对手臂从${hisA}残破的阴户中猛然伸出，随后是一个身材完美的${womanA}，拥有前天使的所有特征。${V.assistant.name}起身并展开${hisA}蝙蝠般的翅膀，${hisA}曾经圣洁的身体残骸在${himA}身后化为尘埃。${HeA}转向你，情色地描摹${hisA}新身体的轮廓，并向你飞吻。`);
							}
						} else {
							r.push(`在揉捏${hisA}胀大的乳房和用手指抽插${hisA}疼痛的阴户之间交替，随后在${hisA}身体扭曲成更合适的形态时尖叫着达到高潮。${V.assistant.name}站起身，${hisA}双脚站立，展开${hisA}蝙蝠般的翅膀，情色地抚摸${hisA}新的曲线，然后弯下腰，露出${hisA}湿透的阴户。“全都是为了你，${V.PC.slaveName}，你知道你想要的。”`);
						}
						V.assistant.appearance = "succubus";
						break;
					case "cherub":
						r.push(`她似乎给你的可怜私人助理留下了一份礼物；在你对面墙上的屏幕角落里，可以看见一个${hisA}的小天使化身，正在扭动着，双手放在${hisA}的阴部上，疯狂地自慰。`);
						break;
					case "incubus":
						r.push(`她似乎给你可怜的个人助理留了一份礼物; ${hisA} 对面墙上的一块屏幕角落里露出小魅魔的头像, ${hisA} dick steadily growing longer and prehensile. As ${heA} gasps in shock, it rockets into ${hisA} mouth and down ${hisA} throat. It delves deeper into the struggling demon, ${hisA} intestines bulging under ${hisA} skin as ${hisA} dick snakes through ${himA}, until it pops out the other end. It begins pistoning in and out of ${hisA} body, literally forcing ${himA} to fuck ${himselfA} until ${heA} 射精，使其迅速缩回，穿过 ${hisA} 身体。 ${HeA} 瘫倒在地，咳出精液，挣扎着喘息 ${hisA} 呼吸。`);
						break;
					case "succubus":
						r.push(`她似乎给你可怜的个人助理留了一份礼物; ${hisA} 一个小魅魔化身出现在你对面的墙上屏幕的一角。 ${HeA} has adjusted ${hisA} form to better suit ${hisA} lover: 以相同风格呈现的黑客形象。 ${HeA} 当她深深射入时，她无声地喊出一个名字，一个你永远不会知道的名字 ${hisA} pussy. They shift positions, ${V.assistant.name} standing, legs spread, with ${hisA} 双臂抵在屏幕边缘，黑客操着她 ${hisA} 后面。`);
						if (V.seePreg !== 0) {
							r.push(`随着 ${heA} 顶撞着她，显然 ${hisA} belly has rounded significantly; swaying slightly with every thrust. Cumming again, the hacker pulls ${hisA} 把腿架到肩上，重新开始抽插, ${hisA} 腹部如今因怀孕而高高隆起，快让两人都达到高潮。 ${HeA} 则顺着屏幕边缘滑落，到达底部后扩散开来 ${hisA} legs and begins laboring on ${hisA} new child. Each imp that passes through ${hisA} netherlips brings another orgasm and muffled shout of the hacker's name. Once the last hacker imp leaves ${hisA} womb, ${heA}`);
						} else {
							r.push(`一个姿势接着一个姿势，一次又一次高潮，你被迫旁观。黑客满足后，${heA}只能沿着屏幕边缘滑落，而当到达底部时，`);
						}
						r.push(`伸手下去，收集了一点精液，舔干净 ${hisA} 的手指，盯着你，说："${V.PC.slaveName} 永远不会像……"，然后昏了过去。`);
						break;
					case "imp":
						r.push(`她似乎给你的私人助理留下了一份礼物；${hisA} 个调皮的小恶魔形象出现在你对面墙上的屏幕角落，正扭动着，用力地抓着 ${hisA} 的阴蒂。`);
						break;
					case "witch":
						r.push(`她似乎为你的可怜私人助理留下了一份礼物；在你对面墙上屏幕的角落里，一个${hisA}小女巫的虚拟形象正被触手攻击。它们已经成功地撕掉了${hisA}的长袍，并正在强行插入到${hisA}的所有孔洞中。只有当每个孔洞里都塞进了两到三条触手时，这个怪物才开始强奸${himA}。不久之后，`);
						if (V.seePreg !== 0) {
							r.push(`一半的触手正在抽插着可怜的 ${girlA} 灌满了精液，而其余的则填满 ${himA} with eggs; ${heA} struggles valiantly at first, but as ${hisA} middle grows larger and heavier, ${heA} is forced to accept ${hisA} fate. When the tentacles feel they can fit no more eggs into ${himA}, they pull ${himA} into a sitting position and spread ${hisA} legs wide; 恰逢第一只孵化的幼虫开始从 ${hisA} packed womb. Moments later, another plops from ${hisA} rear, and yet another squirms up ${hisA} throat and out ${hisA} mouth, flopping wetly onto ${hisA} chest. With each path cleared, the rest of the larvae begin to pour from ${hisA} 身体。`);
						} else {
							r.push(`the tentacles begin pumping the poor ${girlA} full of cum; ${heA} struggles valiantly at first, but as ${hisA} middle grows larger and heavier, ${heA} is forced to accept ${hisA} fate. As they vacate ${hisA} 身体涌出，随后是一大股液体。`);
						}
						r.push(`从${hisA}肚子的尺寸来看，${heA}可能还要过一阵子才算完。`);
						break;
					case "ERROR_1606_APPEARANCE_FILE_CORRUPT":
						r.push(`她似乎给你的可怜私人助理留下了一份礼物；在你对面墙上的屏幕底部角落，可以看见一个${hisA}的小型带虫的虚拟形象，它正在令人不安地扭动着。${HisA}的双臂扭曲成一对极其阴茎状的触手，用它们强行fuck${hisA}的肛门和阴道。`);
				}
			}
			cashX(-fee, "event");
			V.hackerSupport = 1;

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
