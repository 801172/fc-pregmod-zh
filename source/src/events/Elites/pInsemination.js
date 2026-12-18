App.Events.PInsemination = class PInsemination extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.playerBred > 0,
			() => isFertile(V.PC),
			() => V.PC.pregWeek === 0,
			() => V.PC.vagina >= 1
		];
	}

	execute(node) {
		let r = [];

		V.nextButton = "Continue";

		if (V.playerBred === 1) {
			if (V.EliteSires.length === 0) {
				V.EliteSires = ["crazy", "futa", "moves", "preggo", "quick", "virgin"].shuffle();
			}

			switch (V.EliteSires.splice(1, 1)[0]) {
				case "moves":
					if (V.PC.counter.moves === 0) {
						r.push(`你来到一个颇为温文尔雅的男人公寓，他结交了一些非常有权势的人脉。你刚敲响门，就被迅速带出，回到生态建筑中去吃晚餐，并穿过水培花园进行浪漫散步。被护送回他的公寓后，他让你坐在沙发上，递给你一杯上好的葡萄酒。一晚愉快的寒暄过后，他带你上床，让你重新体会到做女人的感觉。第二天早上他甚至为你做了早餐！他送你到门口时，环住你的腰，深深吻了你，并告诉你，如果你在怀孕期间需要任何东西，他都会陪在他即将出生的孩子的母亲身边。`);
					} else {
						r.push(`你来到那位绅士的公寓，却发现他正等着带你去另一次约会。度过愉快的夜晚和激烈的性爱之夜后，到了早晨你发现很难与他分别，但生态建筑所有者的工作优先，还有奴隶等着你关注。他送你走回顶层公寓，在告别时深深吻你，让你的奴隶们深感嫉妒。一个女孩可以习惯这样的生活，或者也许他甚至可以融入你的生活。不过你想，那需要的不仅仅是被搞大肚子，你一边想着一边揉着受精的肚子。`);
					}
					V.PC.counter.moves++;
					break;
				case "quick":
					if (V.PC.counter.quick === 0) {
						r.push(`你来到一位非常富有的燃料大亨的公寓，他将要与你生孩子。他正焦急地等待着你，并迅速把你带进屋内。他毫不浪费时间，几乎把你衣服撕掉，强迫你趴在床边。他匆忙地骑在你身上，粗暴地插入你的阴道——直到他很快结束，把你推出门外，衣服都没来得及穿`);
						if (V.PC.dick !== 0) {
							r.push(`一只手，另一只手握着怒胀的阴茎。`);
						} else {
							r.push(`hand.`);
						}
					} else {
						r.push(`你来到快速射击的燃料大亨的公寓，他再次迅速地把你拉进怀里。他几乎还没来得及脱下你的衣服，就骑在你身上开始摩擦。就在他即将射精时，你用双腿缠住他，把自己固定在他身上。你提醒他，他的工作是让你怀孕，而快速进出是不够的。他接受了你的建议，继续冲刺，让你达到高潮。最后，他还是催促你快点离开，但这次你从他身上得到了一些愉悦。`);
					}
					V.PC.counter.quick++;
					break;
				case "crazy":
					if (V.PC.counter.crazy === 0) {
						r.push(`你来到那位相当古怪的深居简出科学家的公寓。一进屋，你开始解开上衣，却发现他`);
						if (V.PC.career === "servant") {
							r.push(`lifting your dress,`);
						} else if (V.PC.career === "escort") {
							r.push(`移除你那 slutty 的屁股,`);
						} else {
							r.push(`lifting your skirt,`);
						}
						r.push(`拿出一根移液管，将某种东西注入你的阴道。他回到工作中，不高兴地挥手让你离开，说："去别处怀孕吧。"你离开时，比兴奋更感到困惑。`);
					} else if (V.PC.counter.crazy === 1) {
						r.push(`你再次来到疯狂科学家的公寓。一进门，你就发现他正在全神贯注地工作。你还没来得及开口，他就朝附近的手术台比划了一下。你小心翼翼地坐在上面，将双腿插入等待着的支架中，等待接下来的疯狂会发生什么。你不需要等太久，一根长长的金属杆就强行插入你的阴道，痛苦地穿过你的宫颈。你一边呻吟着，一边混合着不适和兴奋地等待着装置的启动。你没有时间准备，装置一启动，你就感到精液开始不受控制地流入你肥沃的子宫。几乎一分钟之后，阴茎状的注射器从你的体内退出，让你摇摇晃晃地站起身来。你的肚子因为他的"装载"而明显隆起，但随着精液持续从你的阴道流出，它逐渐变得有些膨胀。你努力穿回衣服，然后回到顶层公寓，希望没人看到你现在的样子。`);
					} else {
						r.push(`你再次来到疯狂科学家的门前。推门而入后，你立刻注意到桌子已经摆好，正等着你系上安全带。他甚至没有正眼看你，但你知道他期望你做什么。一旦你坐上并感到舒适，你便惊呼一声，因为注射器刺入了你的身体。这次你有所准备，穿了一条裙子，没有穿内衣，还穿了一件能让你的中层房间伸展的衬衫。你开始挑逗自己的乳房，`);
						if (V.PC.dick !== 0) {
							r.push(`erection`);
						} else {
							r.push(`erect clit`);
						}
						r.push(`as the machine pumps cum into you. Only once you've climaxed, and you look like you're nearly full-term, does the device stop pumping into you and you are allowed to right yourself. Slowly you waddle back to your penthouse, indifferent to who may see you; 你迫不及待地想泡个澡，排空，然后`);
						if (V.PC.dick !== 0) {
							r.push(`jack-off.`);
						} else {
							r.push(`摩擦出一两次高潮。`);
						}
					}
					V.PC.counter.crazy++;
					break;
				case "virgin":
					if (V.PC.counter.virgin === 0) {
						r.push(`你再次来到那个安静年轻男子的公寓。他害羞地欢迎你进入后，你开始慢慢地脱衣服，他的脸泛起了深深的红晕，裤子也鼓了起来。你继续逗弄他，时不时地轻抚他的勃起。他抓住你的手，将你紧紧地拥入怀中。他毫无经验。你牵着他的手，带他到他的床上；你爬上去，仰面躺着，双腿张开对着他。最终成功脱掉他的裤子后，他爬到你身上，犹豫地进入了你。过了一段时间，他终于进入了状态；甚至成功地让你达到了高潮${(V.PC.dick !== 0) ? ", filling your condom with cum," : ""}，然后将他的精液深深注入你的阴道。当他躺在你身边时，你试图离开，但他让你留下来，想和你依偎一会儿。你允许他靠在你身上`);
						if (V.PC.boobs >= 300) {
							r.push(`breasts`);
						} else {
							r.push(`chest`);
						}
						r.push(`你轻轻抚摸着他。没过多久，他就打起了瞌睡，给了你溜走的机会。就在你关上门时，你听到一声轻轻的呼唤：“我还能再见到你吗？”`);
					} else if (V.PC.counter.virgin === 1) {
						r.push(`你来到那个你夺走童贞的男孩的公寓。他高兴地拥抱了你，然后把你拉进屋里，带进他的卧室。自上次见到他以来，他显然变得更加主动了。他高兴地吮吸着你乳头上的奶水，温柔地与你交合，确保在自己释放积蓄已久的精液深入你的阴道之前，先让你达到高潮。"你知道吗，我一直在等你回来……" 他依偎在你的胸口，你满意地拥抱着他，享受着交合后的午睡。当该离开时，他送你到门口，承诺再次等待你的到来。`);
					} else {
						r.push(`你来到那个你夺走童贞的男孩的公寓。他高兴地拥抱你，然后把你拉进屋里，带进他的卧室。他毫不迟疑地深入你渴望的阴道，甚至尝试了新的姿势来享受他恋人的身体。当你们都筋疲力尽时，你们依偎在一起，准备进行性交后的打盹。当该离开时，他送你到门口。"你不必走..."他恳求道，但你告诉他，管理弧形城市是首要任务。`);
					}
					V.PC.counter.virgin++;
					break;
				case "futa":
					if (V.PC.counter.futa === 0) {
						r.push(`你来到那个拥有两套功能性生殖器的强势女孩的公寓。她迅速把你拉进她的卧室，在途中熟练地解开她的礼物，然后把你推到她的床上。`);
						if (V.PC.dick !== 0) {
							r.push(`她带着淫荡的微笑跨坐在你身上，摘下你坚硬的阴茎上的避孕套。她帮你摆出一个位置，这样她既可以和你发生性关系，也可以被你性交。事情结束后，你的身体感到疼痛，但你的爱人高兴地按摩你指出的每一个疼痛的地方。当你准备出门时，她向你吹了一个吻。`);
						} else {
							r.push(`她以淫荡的微笑跨坐在你身上，深入你的阴道。和她做爱非常有趣（她成功地触碰了你身体上每一个让你兴奋的地方），虽然有点混乱，她注意到你离开时滴落在身上的精液。`);
						}
					} else if (V.PC.counter.futa === 1) {
						r.push(`You arrive once more at the apartment of the assertive girl with both sets of functional genitals. You immediately notice something off about her stance as she greets you and pulls you inside. As she guides you to her bed, you take note of the unusual bulge under her shapely asscheeks. Once she has you undressed and on her bed, she pauses and begins a seductive strip tease. She bends completely over as she reaches her bottoms, giving you a clear look at that bulge as she slips them off. Testicles; 她的蛋蛋比你记忆中大了三倍！ 她转过身，几乎用她那勃起的巨物扇到你脸上, "You like 'em? 我还没机会用过它们，所以咱们来玩点乐子吧！" she says seductively. She wastes no time in setting you up doggy style and plunging deep into your moist pussy. You gasp as her hefty balls slap against your thighs. She leans in close as she rails you, a hand sneaking around to your flat belly. You feel her cum, hard, into you, followed by an unusual sensation. She is literally filling you with cum! You gasp at the mounting pressure in your belly, now fully aware of what she was groping for. Turning to her, you find her a little disappointed; "I thought you'd get bigger..." 她托着自己的睾丸，低声嘀咕了几句。 "嗯，至少这次我的精液好像大多留在你里面了," she says, motioning to the cum steadily dripping from your vagina. Taking such an impressive load was quite enjoyable, you think to yourself as you make your exit.`);
					} else {
						r.push(`你再次来到那个有两套功能性生殖器的自信女孩的公寓。敲门后不久，她就叫你进来，并带你进了卧室。你边走边脱衣服，渴望再次品尝她巨大的性器官。你没有失望；她的睾丸非常巨大，轻松达到她身体的大小。`);
						if (V.PC.balls >= 30) {
							r.push(`"你的睾丸！超大量的精液很棒，对吧？我们会弄得一团糟的！"`);
						} else {
							r.push(`“喜欢吗？滑上来，咱们看看能弄出多大的乱子！”`);
						}
						r.push(`你努力地跨坐在她的睾丸上，但刚一坐稳，她第一次猛推就让你向前跌倒，与这位热情的双性人吻在了一起。她热情地向你顶撞，同时深情地吻着你；并早早地射精了。她高潮的强烈冲击力让你的子宫充满了肥沃的种子，迫使她的阴茎弹出，一直留在那里，像喷泉一样向上喷射精液，直到她的房间被精液浸透。她盯着你，为自己感到羞愧。她随后给你做了个口交，然后邀请你放松并享受一些美酒，以弥补自己过早射精的过错。你拍了拍她的睾丸，然后准备离开。你很快意识到这是一个错误，因为她随即达到高潮，将精液洒在你的背上。看来你离开前得先去洗个澡。`);
					}
					V.PC.counter.futa++;
					break;
				case "preggo":
					if (V.PC.counter.preggo === 0) {
						r.push(`你来到那个情绪有些阴郁的女孩的公寓，她拥有两套功能齐全的生殖器。开门的人让你大吃一惊；她怀孕得非常严重，随时可能分娩。她把你放在床边，骑在你身上，开始享受自己。在你的阴道内感受到的各种感觉中，`);
						if (V.PC.dick !== 0) {
							r.push(`你的阴茎在绸缎床单上摩擦的动作，`);
						}
						r.push(`她的肚子在你的臀部和下背部来回摩擦；你迅速因高潮而紧绷，促使她强烈地在你的阴道内射精。你帮她到沙发上，然后离开，但没离开之前她告诉你，她会在你像她现在一样怀孕时等着和你发生性关系。`);
					} else if (V.PC.counter.preggo === 1) {
						r.push(`你来到怀孕的双性人公寓。当她开门时，你发现她的肚子比上次更大，很明显你们的生育计划非常相似。注意到你的目光，她抓住你的手，开心地说："双胞胎！"你环抱着她，把她扶回床上，享受她腹部的重量。她坐下后拦住你，问："你知道吗，我有一些生育药物，如果你想这次也变得和我一样大，宝贝？"你摇了摇头："不"；怀孕到那种程度无疑会妨碍你管理摩天大楼。她叹了口气，躺下，她的阴茎紧贴着腹部，邀请你骑在她身上。你立刻爬上去，感受着`);
						if (V.PC.dick !== 0) {
							r.push(`你自己的勃起在你们的腹部之间摩擦`);
						} else {
							r.push(`她孕肚的下侧顶在你的腹部`);
						}
						r.push(`当她向上顶入你体内时，让你疯狂地渴望。你很快就开始因高潮而扭动，双臂环抱着她怀孕的腰身。她的孩子向你踢了几下，她加快了节奏，抓住你的臀部，用力顶入，深深刻在你的阴道中高潮。喘息着，你滑下她的身体，依偎在她身边，平复呼吸。"你生完孩子后看起来还不错，你知道吗？但显然，你怀我的孩子时看起来更好。我会把你的照片一直珍藏！"她笑着说，你起身时，她轻轻拍了拍你的屁股，送你离开。`);
					} else {
						r.push(`You arrive once more at the apartment of the heavily pregnant futa, though this time she takes a while to reach the door by the sound of it. When it opens, you are greeted by her usual smile and an octuplets-stuffed belly. She grabs your hand and pulls it to her taut middle. "Feel them kick! 里面有好多个，感觉太奇妙了！" You wrap your arms around your heavy lover for the evening and help her back to her bed, savoring the weight of her pregnancy. She stops you once she takes a seat and asks "My offer still stands, cutie. I assure you it feels amazing to be so full of babies." You shake your head "no"; being that pregnant would definitely impede your ability to run the arcology and even enjoy your slaves properly. She lies back, before shifting her weight to her side out of discomfort. Her belly is really big, and hangs low enough that reaching her needy cock is quite the challenge; you take a moment to think of a good position to receive her. You take her dick, and gently sliding yourself between her legs, fit it into your pussy. The two of you buck against each other as best you can; a struggle, seeing as you are bearing the weight of her children right now. You have no choice but to wrap your arms around the eagerly kicking mass${(V.PC.dick !== 0) ? ", 把你的阴茎夹在它和你自己之间," : ""} 你接近高潮时，感到下身一阵收紧，而她也深深地、猛烈地射进你的小穴。她的孩子们在你臂下蠕动，羊水破在你身上。你迅速解开纠缠，扶她站起来; you can't help but enjoy the feeling of her close contractions under your hand. She points you to her bathroom; "Water birth," she pants, struggling to not give birth where she stands. The tub is already prepared for her, so you help her into it. She refuses to let go of your hand, pleading "Join me?" You take her up on the offer and slide in behind her. You massage her taxed stomach as she struggles to bring her children into the world. A loud moan escapes her lips as the first of her children slips from her pussy and into your waiting hands. Setting her aside, you prepare for the next. After several hours, and a mutual shower, you and her recover together with her eight children; as thanks, you have one milky nipple all to yourself. When it's time to leave, she blows you a kiss and thanks you sincerely for helping her through this.`);
					}
					V.PC.counter.preggo++;
			}
		} else {
			r.push(`装有精子的瓶子已经到达，它注定要填满你的子宫，赋予你生命。你毫不犹豫地将一剂注入你的阴道深处，继续你的一天；你重复这个仪式一整周，确保精英生命在你体内扎根。`);
		}
		App.Events.addParagraph(node, r);

		/* You're getting pregnant, period be damned */
		V.PC.preg = 1;
		V.PC.contraceptives = 0;
		V.PC.pregSource = SID.ELITE;
		V.PC.pregType = setPregType(V.PC);
		WombImpregnate(V.PC, V.PC.pregType, SID.ELITE, 1);
		discoverPregnancy(V.PC, true);
	}
};
