App.Events.REFSNonconformist = class REFSNonconformist extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!(this.getNonconformistFS())
		];
	}

	getNonconformistFS() {
		const permittedFSes = Object.keys(App.Data.FutureSociety.records);
		permittedFSes.deleteAll("FSNull"); // Multiculturalism doesn't have nonconformity
		return permittedFSes.filter(fs => V.arcologies[0][fs] < 95 && V.arcologies[0][fs] > 50).random();
	}

	actorPrerequisites() {
		return [];
	}

	execute(node) {
		let r = [];
		V.nextButton = " ";

		/** @type {FC.FutureSocietyAdj} */
		const FSNonconformist = App.Data.FutureSociety.records[this.getNonconformistFS()].adj;
		if (FutureSocieties.isActive('FSRestart')) {
			r.push(`一群社会精英来到你的顶层公寓，很快被领进你的办公室。他们是你正在建设的社会中最优秀的成员之一，个个富有、有权势，并且深深`);
		} else {
			r.push(`一群市民代表来到你的顶层公寓，请求见你。他们是你正在建设的社会中最优秀的成员之一，个个富有、有权势，并且深深`);
		}
		if (FSNonconformist === "Pastoralist") {
			r.push(`致力于让穹顶都市的未来变得奶香四溢。他们看起来相当阴沉，这对一群更愿意花时间策划乳汁狂欢的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Supremacist") {
			r.push(`致力于让 ${V.arcologies[0].FSSupremacistRace} 种族占据主导地位。他们看起来相当阴沉，这对一群更愿意花时间热烈争论修正主义历史的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Subjugationist") {
			r.push(`参与对 ${V.arcologies[0].FSSubjugationistRace} 种族的奴役。他们看起来相当阴沉，这对一群更愿意花时间争相想出越来越极端的方式来羞辱杂种的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Repopulationist") {
			r.push(`致力于让人类延续下去。他们看起来相当阴沉，这对一群更愿意花时间让有生育能力的女性怀孕的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Eugenics") {
			r.push(`致力于重启人类。他们看起来相当愤怒，这对权力仅次于你的人而言，可不是常见的情绪，`);
		} else if (FSNonconformist === "Gender Radicalist") {
			r.push(`致力于围绕权力重新定义性别。他们看起来相当阴沉，这对一群更愿意花时间兴高采烈地鸡奸自己奴隶的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Gender Fundamentalist") {
			r.push(`致力于传统性别角色。他们看起来相当阴沉，这对一群更愿意花时间沉浸在身边女性关注中的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Paternalist") {
			r.push(`致力于奴隶的进步。他们看起来相当阴沉，这对一群因各种改善奴隶生活的项目而颇为自信的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Degradationist") {
			r.push(`致力于全面贬低奴隶。他们看起来相当阴沉，这对一群更愿意花时间兴高采烈地强奸自己奴隶的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Intellectual Dependency") {
			r.push(`致力于奴隶的进步。他们看起来相当阴沉，这对一群更愿意花时间被发情的荡妇们奉承的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Slave Professional") {
			r.push(`致力于打造完美的奴隶。他们看起来相当阴沉，这对一群拥有堪称大师级减压来源的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Body Purist") {
			r.push(`致力于身体纯净主义。他们看起来相当阴沉，这对一群因各种改善奴隶健康的项目而颇为自鸣得意的寡头来说，可不是常见的情绪，`);
		} else if (FSNonconformist === "Transformation Fetishist") {
			r.push(`致力于极端改造。他们看起来相当阴郁，对于一群更倾向于把时间花在痴迷于改进自己最喜爱的奴隶身上的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Slimness Enthusiast") {
			r.push(`沉迷于苗条的女性身体。他们看起来相当阴郁，对于一群更倾向于把时间花在与自己的后宫嬉戏厮混上的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Asset Expansionist") {
			r.push(`沉迷于丰乳肥臀。他们看起来相当阴郁，对于一群更倾向于把时间花在与身材极其丰满的女孩们做爱上的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Youth Preferentialist") {
			r.push(`致力于为年轻女孩打造时尚。他们看起来相当阴郁，这与一群更倾向于花费时间享受奴隶们新鲜身体的寡头们通常的情绪不太一样。`);
		} else if (FSNonconformist === "Maturity Preferentialist") {
			r.push(`致力于成熟奴隶的时尚。他们看起来相当阴沉，对于一群更倾向于花时间享用自己奴隶的寡头来说，这种情绪很不寻常' experience,`);
		} else if (FSNonconformist === "Petite Admiration") {
			r.push(`致力于矮小奴隶的时尚。他们看起来相当阴郁，对于一群更倾向于把时间花在享受他们袖珍奴隶上的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Statuesque Glorification") {
			r.push(`痴迷于高挑。他们看起来相当阴郁，对于一群更倾向于把时间花在炫耀自己身高上的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Physical Idealist") {
			r.push(`热衷于体格理想主义。他们看起来相当阴郁，对于一群更倾向于把时间花在举重、晒黑、互相碰拳和兄弟式点头上的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Decadent Hedonist") {
			r.push(`致力于享乐主义的堕落。他们看起来相当阴郁，对于一群把大部分时间花在以一切可能的方式纵情享乐上的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Chattel Religionist") {
			r.push(`致力于新信仰。他们看起来相当阴郁，对于一群在新宗教等级体系中占据优越位置并因此获得充足享乐的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Roman Revivalist") {
			r.push(`投身于你的复兴主义愿景。他们看起来相当阴郁，对于一群争相展现上层罗马式坚忍与自持美德的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Neo-Imperialist") {
			r.push(`投身于你的新帝国愿景。他们看起来相当阴郁，对于一群身处这样一个社会的贵族寡头来说，这种情绪很不寻常——在这个社会中，他们及其子女被视为在社会地位、体格乃至宗教上都优于农奴般的民众，`);
		} else if (FSNonconformist === "Aztec Revivalist") {
			r.push(`投身于你的复兴主义愿景。他们看起来相当阴郁，对于一群争相展现其自豪社会之血腥美德的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Edo Revivalist") {
			r.push(`投身于你的复兴主义愿景。他们看起来相当阴郁，对于一群争相展现日本传统坚忍美德的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Arabian Revivalist") {
			r.push(`投身于你的复兴主义愿景。他们看起来相当阴郁，对于一群竭力体现早期哈里发国自信的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Chinese Revivalist") {
			r.push(`投身于你的复兴主义愿景。他们看起来相当阴郁，对于一群竭力展现出完全确信这座生态建筑拥有天命的寡头来说，这种情绪很不寻常，`);
		} else if (FSNonconformist === "Egyptian Revivalist") {
			r.push(`投身于你的复兴主义愿景。他们看起来相当阴郁，对于一群分享着你那份沉静自信的寡头来说，这种情绪很不寻常——你相信你的生态建筑正成为一个像古埃及那样稳定而长久的所在，`);
		} else if (FSNonconformist === "Antebellum Revivalist") {
			r.push(`投身于你的复兴主义愿景。他们看起来相当阴郁，对于一群竭力体现南方乡绅美德的寡头来说，这种情绪很不寻常，`);
		} else {
			throw Error(`FS "${FSNonconformist}" 未找到 `);
		}
		if (FutureSocieties.isActive('FSRestart')) {
			r.push(`所以你听他们说完。显然，他们是因为一个同僚，另一个精英成员，他选择了做一些令人不快的事情。${capFirstChar(V.assistant.name)} 有人热心地提供了一份生平介绍，但你此前已经了解这一情况。`);
		} else {
			r.push(`所以你听他们说完。显然，他们是为了一个同侪而来，一位有钱有势、却不支持你拱顶城市愿景的公民的未来。${capFirstChar(V.assistant.name)} 有人热心地提供了一份生平介绍，但你此前已经了解这一情况。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`不循规蹈矩者`);
		if (FSNonconformist === "Pastoralist") {
			r.push(`长期以来一直公开质疑成年公民饮用奴隶所产乳汁是否得体的乳房。不幸的是，似乎它们已经演变为对畜牧主义的公开反抗。他们正计划发表一篇揭露文章，该文声称要揭露人乳产业中的种种滥用行为。`);
		} else if (FSNonconformist === "Supremacist") {
			r.push(`是一位强硬的平等主义者，他们相信所有男人都生而平等，即使其中一些后来沦为奴隶。他们自己并非${V.arcologies[0].FSSupremacistRace}，并且坚持炫耀自己的${V.arcologies[0].FSSupremacistRace}奴隶。不幸的是，似乎他们现在已经演变为对${V.arcologies[0].FSSupremacistRace}优越主义的公开反抗。在对一名非${V.arcologies[0].FSSupremacistRace}奴隶施以残忍但应得的公开惩罚之后，这位异见者正打算将同样的恐怖施加到他们的一名${V.arcologies[0].FSSupremacistRace}奴隶身上，借口非常牵强。`);
		} else if (FSNonconformist === "Subjugationist") {
			r.push(`是一位强硬的平等主义者，他们相信所有男人都生而平等，即使其中一些后来沦为奴隶。他们自己是${V.arcologies[0].FSSubjugationistRace}，并且坚持炫耀自己并非-${V.arcologies[0].FSSubjugationistRace}奴隶。不幸的是，似乎他们现在已经演变为对${V.arcologies[0].FSSubjugationistRace}低等地位的公开反抗。在一名关心此事的公民对一名${V.arcologies[0].FSSubjugationistRace}奴隶施以残忍但应得的公开惩罚之后，这位不守成规者正计划将同样的恐怖施加于他们的一名非-${V.arcologies[0].FSSubjugationistRace}奴隶身上，借口非常牵强。`);
		} else if (FSNonconformist === "Repopulationist") {
			r.push(`长期以来一直质疑你的人口补充努力有何意义，毕竟世界并不稳定，生态城也只有这么大。他们计划公布有关人口过剩、连续怀孕的弊端、近亲繁殖的危险以及奴隶如此高度集中所带来的风险的信息。`);
		} else if (FSNonconformist === "Eugenics") {
			r.push(`最近让他最喜爱的宠物怀了孕，却没有负责任地打掉这个杂种，反而释放并娶了她。让此类行为进入公众视野将引发巨大丑闻，给社会精英带来巨大麻烦，并毁掉你为更美好未来取得的大部分进展。`);
		} else if (FSNonconformist === "Gender Radicalist") {
			r.push(`从未掩饰自己认为长着鸡巴的奴隶不算女孩。不幸的是，他们现在似乎已经越界，公开反抗性别激进主义。他们从一群忧心忡忡的公民卖给第三方的奴隶中买下了一名高度女性化的奴隶，据传正打算让这名奴隶恢复其自然状态。寡头们担心他们计划公开这个项目，或者更糟，甚至可能释放这名奴隶。`);
		} else if (FSNonconformist === "Gender Fundamentalist") {
			r.push(`从未掩饰自己认为任何有屁眼的东西都算奴隶女孩。不幸的是，他们现在似乎已经越界，公开反抗性别传统主义。他们一直在囤积多名有性技巧的长鸡巴奴隶，寡头们担心他们计划举办某种涉及与这些奴隶免费性爱的公开活动，以影响下层阶级的看法。`);
		} else if (FSNonconformist === "Paternalist") {
			r.push(`从未羞于表达自己认为奴隶与主人之间不可能有真正信任。不幸的是，他们现在似乎已经越界，公开反抗家长主义。据传他们经营着一个家庭，要求奴隶毫不留情地殴打恶徒，否则自己就会遭到粗暴对待。有迹象表明，他们可能打算将这些场面公之于众。`);
		} else if (FSNonconformist === "Degradationist") {
			r.push(`从未羞于表达自己认为奴隶也是人、应该受到尊重。不幸的是，他们现在似乎已经越界，公开反抗贬低主义。据传他们允许自己的奴隶拒绝性行为。这种变态已经够糟了，但寡头们担心他们可能打算将这种做法公开化，为受宠的奴隶安排自己的公寓和生计。`);
		} else if (FSNonconformist === "Intellectual Dependency") {
			r.push(`一直对成年人从奴隶乳房中喝牛奶的行为的得体性表示强烈质疑。不幸的是，他们似乎现在已经公开反对畜牧主义。他们计划发表一篇揭露文章，声称要揭示人类乳制品行业中的虐待行为。`);
		} else if (FSNonconformist === "Slave Professional") {
			r.push(`从未羞于表达自己对聪明奴隶群体危险的偏执。不幸的是，他们现在似乎已经失去理智，公开反抗奴隶职业化。据传他们正在训练奴隶来印证自己的恐惧。有迹象表明，他们可能打算放这些奴隶出去制造混乱，以证明自己的观点。`);
		} else if (FSNonconformist === "Body Purist") {
			r.push(`一直以拥有充满植入物的硅胶娃娃后宫而闻名。不幸的是，似乎他们现在已经转向了对身体纯粹主义的公开反抗。他们从一群关心市民中购买了一名健康且纯洁的奴隶，该奴隶被出售给第三方，据传这名奴隶被配备了最先进的、没有有效最大尺寸限制的渐进式扩张乳房植入物。寡头们感到震惊和羞辱，担心这个项目一旦公之于众。`);
		} else if (FSNonconformist === "Transformation Fetishist") {
			r.push(`一直以拥有众多天然女孩的后宫而闻名。不幸的是，似乎他们现在已经转向了对变形的公开反抗。他们从一群关心市民中购买了一名被植入大量植入物的奴隶，这些市民将她卖给了第三方，据传这名奴隶正在被精心地恢复到她天然、无植入物的外观。寡头们担心这名非顺从者可能正在计划公开展示她的自然主义改造。`);
		} else if (FSNonconformist === "Asset Expansionist") {
			r.push(`一直以拥有令人作呕的豆杆组成的后宫而闻名。不幸的是，看起来他们现在已经彻底反对外貌上大胸的潮流。他们购买了一名拥有著名巨大胸部的奴隶，这名奴隶是某群关心市民中的一人卖给第三方的，据说这名奴隶已经接受了激进的乳房缩小手术，作为某种侮辱性公开展示的准备。寡头们在还没看到最终成品时就已经感到极度愤怒。`);
		} else if (FSNonconformist === "Youth Preferentialist") {
			r.push(`从未错过任何机会表达自己认为一个懂得如何伺候鸡巴的成熟女人比处女更会做爱。不幸的是，他们现在似乎已经越界，公开反抗对年轻和新鲜的追捧。他们躲在自己豪华的公寓里，为某件大事准备大量年长、有性经验的奴隶。寡头们怀疑他们可能计划举办某种涉及免费性爱的活动，以影响下层阶级的看法。`);
		} else if (FSNonconformist === "Maturity Preferentialist") {
			r.push(`从未错过任何机会表达自己认为新鲜女孩远比老妓女好。不幸的是，他们现在似乎已经越界，公开反抗对成熟和经验的追捧。他们躲在自己豪华的公寓里，为某件大事准备大量处女奴隶。寡头们怀疑他们可能计划举办某种涉及免费性爱的活动，以影响下层阶级的看法。`);
		} else if (FSNonconformist === "Petite Admiration") {
			r.push(`从未错过任何机会分享他们的信念，即在你与爱人交合时能够注视着对方的眼睛是世界上最美妙的事情。不幸的是，看起来他们现在已经彻底转向，公开反对将大与小混搭的时尚。他们躲藏在豪华公寓中，正在准备大量无疑非常美丽的奴隶，为某件大事做准备。寡头们怀疑可能会计划某种涉及自由性行为的活动，以影响底层阶级的观点。`);
		} else if (FSNonconformist === "Statuesque Glorification") {
			r.push(`是一个支持短小奴隶的倡导者。他们自己 几乎没有 超过可接受的门槛，却坚持炫耀他们那些矮小的奴隶。不幸的是，看起来他们现在已经彻底反抗高个子的优越地位。在一群关心市民揭露一名奴隶主对他们的奴隶身高撒谎后，这名奴隶主遭受了残酷但应得的公开羞辱，这名不守规矩的人现在计划以一个非常薄弱的借口，将同样的恐怖施加到一些他们那些高大美丽的奴隶身上。`);
		} else if (FSNonconformist === "Physical Idealist") {
			r.push(`很少会错过任何一次机会去宣讲有毒的男性气质和过度的公共审美标准所带来的危害。不幸的是，看起来他们现在已经彻底反抗了这座迅速成为完美体魄殿堂的弧形建筑。据说他们正在准备一份关于任何体型都美丽的宣言，并且筹集必要的资金来贿赂中立的第三方予以支持。`);
		} else if (FSNonconformist === "Decadent Hedonist") {
			r.push(`一直强烈反对过度放纵及其对社会的影响。不幸的是，现在看来他们似乎已经彻底转向对享乐主义的公开反抗。他们正计划发表一篇揭露文章，揭示大量关于平均健康状况和寿命的数据、为容纳日益增长的人口而不断上升的维护成本，以及一份相当令人震惊的报告，指出弧形生态建筑实际上已经下沉了数个`);
			if (V.showInches === 2) {
				r.push(`inches`);
			} else {
				r.push(`centimeters`);
			}
			r.push(`自从享乐主义在市民中变得司空见惯。`);
		} else if (FSNonconformist === "Chattel Religionist") {
			r.push(`原本搬到自由城是为了彻底远离宗教，而且从未错过任何机会表达对新信仰的蔑视。不幸的是，看来他们现在已经滑向了公开的异端。通常，他们是以一种虚伪的方式进行的。据说他们已经雇佣了一位有魅力的巡回传教士，这位传教士信奉的是旧世界中更受欢迎的某一种信仰，并打算将他带到穹顶建筑中，让他抨击这种将人视为牲畜的宗教。`);
		} else if (FSNonconformist === "Roman Revivalist") {
			r.push(`一直对历史复兴主义持怀疑态度，公开谴责其为幼稚的着装游戏。这一观点从未获得多少支持，因为罗马在这里变得相当时尚。感到沮丧，据说他们正计划改变策略。在绝望于让民众放弃罗马项目后，他们打算建立一个竞争性的高卢复兴主义。这个不切实际的努力几乎肯定注定失败，但寡头们担心它会成为一种干扰。`);
		} else if (FSNonconformist === "Neo-Imperialist") {
			r.push(`has been a staunch and lifelong egalitarian, despite holding slaves for most of their later life, committed to the tenets of a free democratic society. They have loudly and openly criticized Imperial society and its relegation of the lower classes to serfdom and subservience for the benefit of your Knights and Barons; now you hear they're planning to set up a competing societal design they call Neo-Republicanism, modifying the old world Republican style into a directly democratic arcology governance. The Barons fear that this might rile up a number of serfs against Imperial society.`);
		} else if (FSNonconformist === "Aztec Revivalist") {
			r.push(`长期以来一直是历史复兴主义的怀疑者，公开谴责这是幼稚的换装游戏。这从未获得多少支持，因为阿兹特克风格在这里已相当流行。据传，他们因受挫正计划改变策略。由于对让民众放弃阿兹特克项目感到绝望，他们将建立一个与之竞争的西班牙复兴主义。这种不切实际的努力几乎注定失败，但寡头们担心它会分散注意力。`);
		} else if (FSNonconformist === "Edo Revivalist") {
			r.push(`长期以来一直是历史复兴主义的怀疑者，公开谴责这是幼稚的换装游戏。这从未获得多少支持，因为江户日本在这里已相当流行。据传，他们因受挫正计划改变策略。由于对让民众放弃日本项目感到绝望，他们将建立一个与之竞争的朝鲜复兴主义。这种不切实际的努力几乎注定失败，但寡头们担心它会分散注意力。`);
		} else if (FSNonconformist === "Arabian Revivalist") {
			r.push(`长期以来一直是历史复兴主义的怀疑者，公开谴责这是幼稚的换装游戏。这从未获得多少支持，因为哈里发国的黄金时代在这里已相当流行。据传，他们因受挫正计划改变策略。由于对让民众放弃阿拉伯项目感到绝望，他们将建立一个与之竞争的拜占庭复兴主义。这种不切实际的努力几乎注定失败，但寡头们担心它会分散注意力。`);
		} else if (FSNonconformist === "Chinese Revivalist") {
			r.push(`长期以来一直是历史复兴主义的怀疑者，公开谴责这是幼稚的换装游戏。这从未获得多少支持，因为古代中国在这里已相当流行。据传，他们因受挫正计划改变策略。由于对让民众放弃帝国项目感到绝望，他们将建立一个与之竞争的蒙古复兴主义。这种不切实际的努力几乎注定失败，但寡头们担心它会分散注意力。`);
		} else if (FSNonconformist === "Egyptian Revivalist"){
			r.push(`长期以来一直是历史复兴主义的怀疑者，公开谴责这是幼稚的换装游戏。这从未获得多少支持，因为法老之地在这里已相当流行。据传，他们因受挫正计划改变策略。由于对让民众放弃埃及项目感到绝望，他们将建立一个与之竞争的古希腊复兴主义。这种不切实际的努力几乎注定失败，但寡头们担心它会分散注意力。`);
		} else if (FSNonconformist === "Antebellum Revivalist"){
			r.push(`has held a longtime grudge against the Antebellum era, publicly declaring it to be a caricature of the old South and, indeed, seems to loathe the Southron code of honor. Most citizens openly disagree, some going as far as demanding to duel for the honor of the arcology. Now, it's rumored that they're going to set up a competing Gilded Age Revivalism. The choice was is poignant one; the Gilded Age was birthed from the defeat of the South in the Civil War. While the North was flourishing, the South languished in post-war ruins.`);
		} else {
			throw Error(`FS "${FSNonconformist}" 未找到 `);
		}
		if (FutureSocieties.isActive('FSRestart')) {
			r.push(`面对这样的威胁，精英阶层自然来找你。他们要求你作为生态建筑的领导者，既要掩盖这一事件，又要处理那名蒙羞的精英。`);
		} else {
			r.push(`面对这样的威胁，公民们自然来找你。他们要求你作为生态建筑的领导者，既要阻止该计划，又要让那名不守成规者搬走。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`这名不守成规者太显赫、太富有，使这个两难问题难以轻易解决。你的社会目标岌岌可危，你在一些最优秀公民中的声誉也面临风险，但不守成规者在生态建筑经济中拥有相当大的影响力。仅仅将其逐出生态建筑就会损害其繁荣，而更果断的行动可能带来更严重的后果。`);
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`无视这种情况`, ignore));
		choices.push(new App.Events.Result(`把那个异见者逐出方舟城`, throwOut));
		if (V.PC.rumor === "force") {
			choices.push(new App.Events.Result(`利用你的声誉施加一些可信的威胁`, leverage));
		} else if (V.cash > 10000) {
			choices.push(new App.Events.Result(`迅速妥善应对`, nuance, `这将花费 ${cashFormat(10000)}`));
		} else {
			choices.push(new App.Events.Result(null, null, `你缺乏必要的现款来实施一个周全的解决方案`));
		}

		App.Events.addResponses(node, choices);

		function ignore() {
			const frag = new DocumentFragment();
			let r = [];
			repX(-250, "event");
			r.push(`你表达了礼貌的关切，但未提出具体计划。那些显要公民嘟囔着离开，<span class="red">非常失望</span>，因为你不认真对待他们的担忧。那名不守成规者`);
			if (FSNonconformist === "Pastoralist") {
				r.push(`发表了这篇揭露报道，<span class="red">使人们接受畜牧主义的进程倒退</span>。`);
				V.arcologies[0].FSPastoralist -= 10;
			} else if (FSNonconformist === "Supremacist") {
				r.push(`公开鞭打他们的一名${V.arcologies[0].FSSupremacistRace}奴隶，被打到几乎失血至死，<span class="red">使${V.arcologies[0].FSSupremacistRace}至上主义的接受度倒退</span>。`);
				V.arcologies[0].FSSupremacist -= 10;
			} else if (FSNonconformist === "Subjugationist") {
				r.push(`公开鞭打他们的非-${V.arcologies[0].FSSubjugationistRace}奴隶，直到几乎抽干其血液，<span class="red">使接受</span>${V.arcologies[0].FSSubjugationistRace}劣等性的观念倒退。`);
				V.arcologies[0].FSSubjugationist -= 10;
			} else if (FSNonconformist === "Gender Radicalist") {
				r.push(`揭示了被去女性化的奴隶，然后释放了她，使她根据性别激进主义自身的教义完成回归男性，<span class="red">使社会模式的接受度倒退</span>。`);
				V.arcologies[0].FSGenderRadicalist -= 10;
			} else if (FSNonconformist === "Repopulationist") {
				r.push(`公布他的信息，<span class="red">严重阻碍</span> 采用大规模繁殖。`);
				if (V.PC.belly >= 1000) {
					r.push(`你自身的生育能力也受到了质疑, <span class="red">损害你的公众形象。</span>`);
					repX(forceNeg(V.PC.preg*10), "event");
				}
				V.arcologies[0].FSRepopulationFocus -= 10;
			} else if (FSNonconformist === "Eugenics") {
				r.push(`主持一场公开婚礼来纪念他们的爱情。这 <span class="red">阻碍了接纳</span> 你的阶级制度的一部分，并阻碍优生学。`);
				if (V.eugenicsFullControl !== 1) {
					r.push(`社会精英们 <span class="red">愤怒</span> 于你的不作为。`);
					V.failedElite += 100;
				}
				V.arcologies[0].FSRestart -= 20;
			} else if (FSNonconformist === "Gender Fundamentalist") {
				r.push(`在生态建筑的下层区域举办了一场盛大的公开派对，并安排了大量长着阴茎的奴隶提供服务。这些奴隶被灌满了催情剂，以至于公民使用他们的屁股时，他们会不断高潮。这<span class="red">使性别传统主义的接受度倒退</span>。`);
				V.arcologies[0].FSGenderFundamentalist -= 10;
			} else if (FSNonconformist === "Paternalist") {
				r.push(`开始要求他的奴隶在公共场合互相殴打，以供路人娱乐, <span class="red">阻碍接受</span> 父权主义。`);
				V.arcologies[0].FSPaternalist -= 10;
			} else if (FSNonconformist === "Degradationist") {
				r.push(`开始为他们最优秀的几个奴隶建立独立的小生活, <span class="red">阻碍接受</span> 贬低主义。`);
				V.arcologies[0].FSDegradationist -= 10;
			} else if (FSNonconformist === "Intellectual Dependency") {
				r.push(`发表了揭露文章，<span class="red">阻碍接受</span> 一个完全依赖奴隶的群体，市民们纷纷忙着为自家住所加装防奴设施。`);
				V.arcologies[0].FSIntellectualDependency -= 10;
			} else if (FSNonconformist === "Slave Professional") {
				r.push(`举办了一场公开演示，展示将一名奴隶转变为高效刺客竟是多么容易，令市民心生恐惧，并<span class="red">阻碍了人们对奴隶专业性的接受</span>。`);
				V.arcologies[0].FSSlaveProfessionalism -= 10;
			} else if (FSNonconformist === "Body Purist") {
				r.push(`很快由一名装有十升乳房植入物的奴隶陪同在弧城里四处走动, <span class="red">设置回接受</span> 身体纯主义.`);
				V.arcologies[0].FSBodyPurist -= 10;
			} else if (FSNonconformist === "Transformation Fetishist") {
				r.push(`很快，那名改造成功的奴隶便伴随其左右，在生态建筑中四处走动；此人对这次改造赞不绝口，百说不厌。这<span class="red">使改造的接受度倒退</span>。`);
				V.arcologies[0].FSTransformationFetishist -= 10;
			} else if (FSNonconformist === "Slimness Enthusiast") {
				r.push(`soon reveals their little project. The once-beautiful slave is now so fat she can scarcely walk; the unanswered insult <span class="red">sets back the fashion</span> for slim slaves.`);
				V.arcologies[0].FSSlimnessEnthusiast -= 10;
			} else if (FSNonconformist === "Asset Expansionist") {
				r.push(`soon reveals their little project. A pair of the arcology's finest tits are gone forever; the unanswered insult <span class="red">sets back the fashion</span> for stacked slaves.`);
				V.arcologies[0].FSAssetExpansionist -= 10;
			} else if (FSNonconformist === "Youth Preferentialist") {
				r.push(`在生态建筑的下层区域举办一场盛大的公众派对，安排大量年长奴隶作为侍应。他们被灌满了催情药，只要有人稍露兴趣，便迫不及待地上前交合。这<span class="red">使对新鲜奴隶的追捧降温</span>。`);
				V.arcologies[0].FSYouthPreferentialist -= 10;
			} else if (FSNonconformist === "Maturity Preferentialist") {
				r.push(`在生态建筑的下层区域举办一场盛大的公众派对，安排大量年轻奴隶作为侍应。他们都是处女，不过这种状态不会持续太久。这<span class="red">使对成熟奴隶的追捧降温</span>。`);
				V.arcologies[0].FSMaturityPreferentialist -= 10;
			} else if (FSNonconformist === "Petite Admiration") {
				r.push(`在生态建筑的下层区域举办一场奢华舞会，安排大量身材高大的奴隶作为侍应。与真正会跳舞的舞伴共舞一曲后，许多人选择在床单下再共舞一曲。这<span class="red">使对矮小奴隶的追捧降温</span>。`);
				V.arcologies[0].FSPetiteAdmiration -= 10;
			} else if (FSNonconformist === "Statuesque Glorification") {
				r.push(`公开辱骂每个高个奴隶直到他们哭得撕心裂肺。当群体开始兴高采烈地加入时，对高个的赞美与其说是一种时尚，不如说成了一个笑话。`);
				V.arcologies[0].FSStatuesqueGlorification -= 10;
			} else if (FSNonconformist === "Physical Idealist") {
				r.push(`发表他们的长篇檄文，并四处撒钱以确保其广泛传播。这<span class="red">使人们对形体理想主义的接受受挫</span>。`);
				V.arcologies[0].FSPhysicalIdealist -= 10;
			} else if (FSNonconformist === "Decadent Hedonist") {
				r.push(`公布他们的研究发现，引发巨大恐慌、数起心脏病发作和大量走廊拥堵，但最终促使健康生活习俗复兴。这<span class="red">使人们对享乐主义颓废风气的接受受挫</span>。`);
				V.arcologies[0].FSHedonisticDecadence -= 10;
			} else if (FSNonconformist === "Chattel Religionist") {
				r.push(`带来他们的宠物异议传教士，其巧妙的谩骂使新宗教的接受度倒退。`);
				V.arcologies[0].FSChattelReligionist -= 10;
			} else if (FSNonconformist === "Roman Revivalist") {
				r.push(`大张旗鼓地推出他们的高卢复兴主义替代方案。它在一周内便偃旗息鼓，主要因为其主要支持者私下反对一切复兴主义，但在那段时间里，它成了许多私下对罗马复兴主义不耐烦的公民的聚集焦点。这场闹剧<span class="red">使人们对你的复兴主义计划的接受受挫</span>。`);
				V.arcologies[0].FSRomanRevivalist -= 10;
			} else if (FSNonconformist === "Neo-Imperialist") {
				r.push(`大张旗鼓地向社会推介他们的新共和主义。奴隶人口受灌输太深，对这些荒谬信条并不太理会，但共和理想还是在一部分自由农奴中激起争论和煽动；随后你的卫兵粗暴地将他们的传教士赶下街道，并撕毁散落在生态建筑各处的共和海报。这场闹剧<span class="red">使人们对你的帝国社会的接受受挫</span>。`);
				V.arcologies[0].FSNeoImperialist -= 10;
			} else if (FSNonconformist === "Aztec Revivalist") {
				r.push(`大张旗鼓地推出他们的西班牙复兴主义替代方案。它在一周内便偃旗息鼓，主要因为其主要支持者私下反对一切复兴主义，但在那段时间里，它成了许多私下对阿兹特克复兴主义不耐烦的公民的聚集焦点。这场闹剧<span class="red">使人们对你的复兴主义计划的接受受挫</span>。`);
				V.arcologies[0].FSAztecRevivalist -= 10;
			} else if (FSNonconformist === "Edo Revivalist") {
				r.push(`大张旗鼓地推出他们的朝鲜复兴主义替代方案。它在一周内便偃旗息鼓，主要因为其主要支持者私下反对一切复兴主义，但在那段时间里，它成了许多私下对江户复兴主义不耐烦的公民的聚集焦点。这场闹剧<span class="red">使人们对你的复兴主义计划的接受受挫</span>。`);
				V.arcologies[0].FSEdoRevivalist -= 10;
			} else if (FSNonconformist === "Arabian Revivalist") {
				r.push(`大张旗鼓地推出他们的拜占庭复兴主义替代方案。它在一周内便偃旗息鼓，主要因为其主要支持者私下反对一切复兴主义，但在那段时间里，它成了许多私下对阿拉伯复兴主义不耐烦的公民的聚集焦点。这场闹剧<span class="red">使人们对你的复兴主义计划的接受受挫</span>。`);
				V.arcologies[0].FSArabianRevivalist -= 10;
			} else if (FSNonconformist === "Chinese Revivalist") {
				r.push(`大张旗鼓地推出他们的蒙古复兴主义替代方案。它在一周内便偃旗息鼓，主要因为其主要支持者私下反对一切复兴主义，但在那段时间里，它成了许多私下对中国复兴主义不耐烦的公民的聚集焦点。这场闹剧<span class="red">使人们对你的复兴主义计划的接受受挫</span>。`);
				V.arcologies[0].FSChineseRevivalist -= 10;
			} else if (FSNonconformist === "Antebellum Revivalist") {
				r.push(`大张旗鼓地推出他们的镀金时代复兴主义替代方案。它在一周内便偃旗息鼓，主要因为其主要支持者私下反对一切复兴主义，但在那段时间里，它成了许多私下对南北战争前复兴主义不耐烦的公民的聚集焦点。这场闹剧<span class="red">使人们对你的复兴主义计划的接受受挫</span>。`);
				V.arcologies[0].FSAntebellumRevivalist -= 10;
			} else {
				r.push(`大张旗鼓地提出他们的古希腊复兴主义替代方案。它在不到一周内就偃旗息鼓，主要因为其主要支持者私下反对一切复兴主义，但在此期间，它成为许多私下对埃及复兴主义不耐烦的公民的聚焦点。这场风波<span class="red">使人们对你复兴主义项目的接受度受挫</span>。`);
				V.arcologies[0].FSEgyptianRevivalist -= 10;
			}
			V.nextButton = "Continue";
			App.Utils.updateUserButton();/* unlock Continue button */

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function throwOut() {
			const frag = new DocumentFragment();
			let r = [];
			V.arcologies[0].prosperity -= 10;
			r.push(`You agree with the prominent citizens, and promise to apply all of your considerable contractual and business power to get the nonconformist out of the arcology before they can put their plan into action. You manage it, but only just. Opinion on your actions is mixed: the oligarchs who came to you are pleased you satisfied their requests, but your maneuvers were offensive to the general preference for freedom. The impact on the arcology's economy on the other hand is entirely negative, since the sudden loss of a major player within the arcology's business field <span class="red">damages its prosperity.</span>`);
			V.nextButton = "Continue";
			App.Utils.updateUserButton();/* unlock Continue button */

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function leverage() {
			const frag = new DocumentFragment();
			let r = [];
			repX(500, "event");
			r.push(`解决这一局面只用了你一通电话。你的前任作为生态建筑群所有者究竟遭遇了什么，从未公之于众，但有传言说你取代他们的方式带有几分弹道色彩。你无需在语气上多做抑扬，就能传达威胁，那位不守规矩者急忙承诺放弃计划，今后少惹麻烦。寡头们对你如此迅速解决问题有些害怕，但结果无可辩驳，他们<span class="green">对你的敬意加深了。</span>`);
			V.nextButton = "Continue";
			App.Utils.updateUserButton();/* unlock Continue button */
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function nuance() {
			const frag = new DocumentFragment();
			let r = [];
			cashX(-10000, "event");
			if (FutureSocieties.isActive('FSRestart')) {
				r.push(`你承诺处理这一局面。社会精英相信你不会失败，而他们也没有失望。那位失势的精英`);
			} else {
				r.push(`你承诺处理这一局面。显要公民足够信任你，把问题交到你手中，而他们也没有失望。那位不守规矩者`);
			}
			if (FSNonconformist === "Pastoralist") {
				r.push(`发布这篇揭露文章，<span class="red">阻碍了畜牧主义的采纳</span>。`);
			} else if (FSNonconformist === "Supremacist") {
				r.push(`打算公开鞭打那个不幸的 ${V.arcologies[0].FSSupremacistRace}奴隶，但很快发现你已操纵了与你的契约，禁止此类展示。感到沮丧，他们暂时平息了下来。`);
			} else if (FSNonconformist === "Subjugationist") {
				r.push(`打算公开鞭打那个倒霉的非人-${V.arcologies[0].FSSubjugationistRace}奴隶，但很快发现你已操纵了与你的契约，禁止此类展示。感到沮丧，他们暂时平息了下来。`);
			} else if (FSNonconformist === "Repopulationist") {
				r.push(`公布了他们关于怀孕的信息，但由于你利用对生态建筑群媒体的支配地位发起先发制人的宣传，这几乎没有效果。你通过承诺提供大量未来奴隶保护了自己的名声，既确保了资金，也确保了灾难发生时人口稳定。你还指出其他所有奴隶主也都在享用怀孕女人的乐趣。再说，一群身怀六甲的奴隶又能做什么来推翻主人呢？`);
			} else if (FSNonconformist === "Eugenics") {
				r.push(`is ejected from the elite class following a leak of evidence proving he wasn't fit to be a member of the Societal Elite. Evidence tailored by you. Unfortunately, he was ready for this move; he and his wife had already fled the arcology. You did your job adequately, and managed to suppress any possible outrage in the city.`);
			} else if (FSNonconformist === "Gender Radicalist") {
				r.push(`发现你操纵了他们与你的合同，禁止他们在生态建筑群内展示不守规矩的奴隶。他们感到挫败，暂时偃旗息鼓。`);
			} else if (FSNonconformist === "Gender Fundamentalist") {
				r.push(`在生态建筑群的下层区域举办了一场盛大的公开派对，并安排了大量长着阴茎的奴隶提供服务。然而，他们对活动出乎意料地无人问津感到惊讶，直到发现你同时在主广场组织了一场规模更胜一筹、由真正女孩登场亮相的活动，才明白原因。`);
			} else if (FSNonconformist === "Paternalist") {
				r.push(`发现你操纵了他们与你的合同，禁止他们在生态建筑群内公开展示鞭打奴隶。他们感到挫败，暂时偃旗息鼓。`);
			} else if (FSNonconformist === "Degradationist") {
				r.push(`发现你匆忙在租赁合同中设置了隐蔽条款，使得独自外出的女孩几乎必然会被没收。他们感到挫败，暂时偃旗息鼓。`);
			} else if (FSNonconformist === "Intellectual Dependency") {
				r.push(`发表了这篇曝光报道，却发现它实际上被无视了，因为公众的注意力都集中在一场破纪录的奴隶狂欢上。几杯果味饮料和俱乐部音乐就足够了。`);
			} else if (FSNonconformist === "Slave Professional") {
				r.push(`公开展示了将奴隶变成高效刺客有多么容易，但发现你'为他的每个论点都准备了一条反驳。他'不是个傻瓜，在让自己陷入更糟的境地之前就退让了。`);
			} else if (FSNonconformist === "Body Purist") {
				r.push(`发现一名神秘人物对新植入技术提出了严重的安全担忧，引发了公众对他们的轻微抗议。那名被改造的奴隶没有被公开展示。`);
			} else if (FSNonconformist === "Transformation Fetishist") {
				r.push(`发现你操纵了他们与你的合同，禁止他们在生态建筑群内展示不守规矩的奴隶。他们感到挫败，暂时偃旗息鼓。`);
			} else if (FSNonconformist === "Slimness Enthusiast") {
				r.push(`发现你操纵了他们与你的合同，禁止他们在生态建筑群内展示肥胖体型的奴隶。他们感到挫败，暂时偃旗息鼓。`);
			} else if (FSNonconformist === "Asset Expansionist") {
				r.push(`发现你操纵了他们与你的合同，禁止他们在生态建筑群内展示被摧残的奴隶。他们感到挫败，暂时偃旗息鼓。`);
			} else if (FSNonconformist === "Youth Preferentialist") {
				r.push(`在生态建筑群的下层区域举办了一场盛大的公开派对，并安排了大量年长奴隶提供服务。然而，他们对活动出乎意料地无人问津感到惊讶，直到发现你同时在主广场组织了一场规模更胜一筹、由新鲜处女登场亮相的活动，才明白原因。`);
			} else if (FSNonconformist === "Maturity Preferentialist") {
				r.push(`在一处下层区域举办一场盛大的公开派对，安排大量年轻奴隶服务。然而，活动出乎意料地无人问津，令他们大为惊讶。直到他们发现你同一时间在主广场组织了一场由著名熟女娼妓参与的更盛大的活动，才明白其中缘由。`);
			} else if (FSNonconformist === "Petite Admiration") {
				r.push(`在一处下层区域举办盛大的公开舞会，安排大量高大奴隶服务。然而，活动出乎意料地无人问津，令他们大为惊讶。直到他们发现你同一时间在主广场组织了一场由著名矮个巨乳女郎参与的更盛大的活动，才明白其中缘由。`);
			} else if (FSNonconformist === "Statuesque Glorification") {
				r.push(`打算公开痛斥那些不幸的巨人，直到他们精神崩溃，但很快发现你操纵了他们与你的合同，禁止此类展示。他们虽然挫败，但庆幸你没有把他们真正的身高牵扯进来，于是暂时偃旗息鼓。`);
			} else if (FSNonconformist === "Physical Idealist") {
				r.push(`他们发表长篇大论，很快便收到你发出的简短公开辩论挑战。他们发出简短怒斥，你则脱下西装外套、展示肌肉作为回应，几乎撑裂正式衬衫的缝线。公众在哄笑声中对这份宣言失去了兴趣。`);
			} else if (FSNonconformist === "Decadent Hedonist") {
				r.push(`发布他们的报告并立即发表演讲。这很容易被反驳；你为摩天大楼的居民举办一场盛大的派对，包括不限量的自助餐、各种毒品和一场盛大的狂欢来收尾。当居民们被分散注意力时，非主流人士的话语无人倾听，他们的报告也被悄悄地掩盖起来。毕竟只要有足够的娱乐来让他们不去想任何潜在的问题，你的居民就不会在意。`);
			} else if (FSNonconformist === "Chattel Religionist") {
				r.push(`请来他们豢养的异议牧师，他发现自己不得不在讲坛上与一位著名的奴隶宗教教士展开对决，后者是临时从生态城外请来的。这场辩论备受关注，普遍认为双方势均力敌，打成平手。`);
			} else if (FSNonconformist === "Roman Revivalist") {
				r.push(`他们大张旗鼓地提出高卢复兴主义替代方案，但大张旗鼓这种事罗马人当然也办得到。在一天的公开角斗、战车比赛以及面向较贫穷市民的赠品活动中，这一卑劣的小把戏被遗忘。`);
			} else if (FSNonconformist === "Neo-Imperialist") {
				r.push(`他们大张旗鼓地提出新共和主义替代方案，但其声势在你帝国统治的辉煌面前黯然失色。你生态城中训练有素、重甲披身、备受娇宠的帝国骑士们对这一提议本身反应极为愤怒，以至于支持者几乎立刻躲藏起来，以避开你愤怒的市民。`);
			} else if (FSNonconformist === "Aztec Revivalist") {
				r.push(`他们大张旗鼓地提出西班牙复兴主义替代方案，但阿兹特克人绝不会承认这种排场。在一天祈祷、放血和奴隶献祭之后，这一卑劣的小把戏毫无作用。`);
			} else if (FSNonconformist === "Edo Revivalist") {
				r.push(`他们大张旗鼓地提出朝鲜复兴主义替代方案，但与江户复兴主义相比，这种排场显得不雅。这一卑劣的小把戏虽热闹一时，但与你项目的庄重优雅相比显得粗俗。`);
			} else if (FSNonconformist === "Arabian Revivalist") {
				r.push(`他们大张旗鼓地提出拜占庭复兴主义替代方案，但圣战既可凭刀剑发动，也可凭外交发动。这一卑劣的小把戏因生态城日益增长的保守倾向而受挫，市民们团结在你这位合法领袖周围。`);
			} else if (FSNonconformist === "Chinese Revivalist") {
				r.push(`他们大张旗鼓地提出蒙古复兴主义替代方案，但你审慎地加强帝国权威，便轻松将其化解。儒家思想的影响正在你的生态城中传播，使其抗拒激进变革。`);
			} else if (FSNonconformist === "Antebellum Revivalist") {
				r.push(`他们大张旗鼓地提出镀金时代复兴主义替代方案，但与南方诸民族坚如磐石的决心相比，这种排场显得空洞无力。这一卑劣的小把戏几天内便被置之不理。`);
			} else {
				r.push(`他们大张旗鼓地提出古希腊复兴主义替代方案，但大张旗鼓这种事埃及人当然也办得到。在漫长而美好的节庆的香气与喧闹中，这一卑劣的小把戏几乎无人注意。`);
			}
			r.push(`寡头们对你成功化解了局势而没有引起骚动感到满意。他们对你允许那些不合群的同伴留在生态建筑中感到失望，暂时……高层，但他们接受了你对这个问题的解决方案。`);
			V.nextButton = "Continue";
			App.Utils.updateUserButton();/* unlock Continue button */

			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
