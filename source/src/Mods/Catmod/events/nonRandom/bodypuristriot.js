App.Events.SEBodyPuristRiot = class SEBodyPuristRiot extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.puristsFurious === 1,
			() => (V.puristRiotDone === 0),
			() => App.Events.effectiveWeek() >= V.projectN.phase4 + 1,
			() => V.projectN.status !== 9
		];
	}

	execute(node) {
		let r = [];
		V.puristRiotDone = 1;

		if (FutureSocieties.isActive('FSBodyPurist')) {
			repX(-2000, "event");
			cashX(-18000, "Body purist Riots");
			V.arcologies[0].prosperity -= 4;
		}
		if (!FutureSocieties.isActive('FSBodyPurist')) {
			repX(-500, "event");
			cashX(-5000, "Body purist Riots");
			V.arcologies[0].prosperity -= 1;
		}

		r.push(`早晨，你在顶层公寓外传来的喊叫和尖叫声中醒来。你迅速穿好衣服，抓起你的手枪${(S.Bodyguard) ? ", 命令你的保镖跟在你身后," : ""}，冲出去寻找骚动的源头。当你打开顶层公寓的门时，映入眼帘的是`);
		if (FutureSocieties.isActive('FSBodyPurist')) {
			r.push(`一大群全副武装的暴民包围了你。那片由呐喊、愤怒的面孔组成的海洋似乎已经完全包围了顶层公寓，几乎所有人手里都拿着警棍、步枪，以及他们似乎能弄到的任何其他东西。有些人甚至举着印有塞赫麦特之子橙色太阳标志的标语牌。`);
		}
		if (!FutureSocieties.isActive('FSBodyPurist')) {
			r.push(`一群愤怒的男女拿着警棍和步枪。有些人举着写着"BEAST FUCKER"的牌子，这些是维特鲁威男人的象征，或者涂着你认出是塞赫迈特之子标志的橙色太阳。`);
		}
		r.push(`愤怒的人群正被挡在你的大门外，挡住他们的是`);
		if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
			r.push(`一群身穿厚重帝国板甲的骑士及其配属的民兵卫队，卫队军官们用防暴盾牌支援这些魁梧的骑士。`);
		} else if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
			r.push(`一小队民兵禁卫军以紧密队形推进，用有纪律的动作击退挤向他们盾墙的暴乱者。`);
		} else {
			r.push(`一小队生态城的警卫军官，紧张地用巨大的黑色防暴盾牌和警棍将暴徒挡在外面。`);
		}
		if (V.mercenaries === 5) {
			r.push(`他们由一小群你的${V.mercenariesTitle}支持：那些粗野、身穿动力装甲的雇佣兵与你的军官并肩而立，遏制暴乱。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你从顶层公寓走出时，暴动随着新一波喧闹爆发，有几个人冲向前方防线，被噼啪作响的电棍击退。在暴动者和警官互相挥打时，你要求知道发生了什么，以及此事由谁负责。后面有人朝你扔来一块石头，石头在顶层公寓门上大声碎裂；与此同时，一个英俊的年轻金发男子站在木箱上高过人群，把扩音器举到嘴边。即使隔着脸上橙色头巾，你也认出他是著名官僚，也是身体纯净主义的公开倡导者。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`“我们是自由公民，我们正在表达我们的厌恶——”男人的话引来一阵欢呼和喊叫‘厌恶’的声浪，短暂地淹没了他。“——你们不仅用可怕的生物实验彻底且不可逆地腐化了人类形态，而且还在我们眼皮底下完全不合伦理地进行这些实验。我们要求——”人群再次齐声呼应他的话，同时仍在向前推挤防线。“——立即停止‘N计划’，作出全面的公开道歉，并保证你们永远不会再从事如此卑劣的生物变异！”人群爆发出欢呼和响亮、气势逼人的口号。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`一名防暴警官回头瞥了你一眼，等待命令。整个局势一触即发。`);
		if (FutureSocieties.isActive('FSBodyPurist')) {
			r.push(`你得让人们接受天然猫娘，否则在你这座身体纯洁主义者的生态建筑里，这些暴乱只会愈演愈烈。`);
		}
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`命令你的部队武力驱散暴乱`, force));
		choices.push(new App.Events.Result(`试图让他们听从道理`, reason));
		if (V.PC.skill.warfare >= 80) {
			choices.push(new App.Events.Result(`利用你可怕的名声恐吓他们投降`, reputation));
		}
		if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
			choices.push(new App.Events.Result(`通过向众神祈求来安抚人群`, egypt));
		}
		if (FutureSocieties.isActive('FSTransformationFetishist')) {
			choices.push(new App.Events.Result(`暗示民主，并提醒人群你的生态建筑对改造的普遍热爱`, transform));
		}
		choices.push(new App.Events.Result(`道歉并承诺停止N计划`, stop));
		App.Events.addResponses(node, choices);

		function force() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`“把这荒唐事给我关掉。”你对瞥了你一眼的警卫军官说。仅此一句，现场就爆发成双方灾难性的暴力冲突。警卫猛冲进人群，枪火的爆裂声在顶层公寓外炸响，你赶在任何人朝你开枪之前退回门内。进屋后，你走到一间带玻璃窗的观景室，从上方安全地观望`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				r.push(`下方陷入纯粹的混乱，投掷炸弹引发的火焰已经开始蔓延，你的守卫和暴乱者正把生态建筑的上层甲板变成<span class="red">战火纷飞的地狱景象。</span>`);
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				r.push(`随着骚乱场面爆发成暴力冲突，全副武装的警官用电棍将暴乱者打得屈服，暴乱人群分裂成暴力团伙，向推进的士兵群胡乱开火。<span class="red">这看起来可不妙。</span>`);
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function reason() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你举起双手，告诉大家冷静下来，说你一定能解决这一切。作为回应，愤怒人群中的一人喊你是叛徒，其他人立刻附和。你提高嗓门压过他们，试图告诉他们天然猫娘并没有什么错，塞赫麦特之子们的说法是被妄想型恐怖分子大肆夸大的，你隐瞒信息只是为了让科学家们安心工作，但即便有人在听，当有人向防线投掷燃烧瓶、火焰爆燃灼伤你的脸时，他们也都停了下来。你还没来得及再说一句话，双方就<span class="red">爆发成暴力冲突，</span>迫使你退回顶层公寓，因为暴乱者和守卫开始互相开火，将你的生态建筑上层甲板瞬间变成战场。这看起来不会好看，但至少你在暴力爆发前于镜头前试图安抚他们，<span class="green">保住了一点面子</span>。`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(1000, "event");
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(250, "event");
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function reputation() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你掸去肩上被扔来的砖块上的水泥灰。这并不是你第一次直面敌人，也肯定不是最吓人的那次。即使在电击警棍的噼啪声和人群的喧嚣声中，整个暴动群体似乎都听到了你冷冰冰地问他们是否忘记了你是谁。在人群注视下，你列举出一个个战场和屠杀事件，说出你摧毁的军队和烧成灰烬的城镇的名字，随意地指着拿着扩音器的金发男人，说出他的全名，并告诉他如果他再说一句话，你就会把他的两个女儿送给你的雇佣兵当作性玩具，割下他的阴茎，把他当作鞭刑板，让他在几年的虐待后流血而死。人群或许有枪有刀，但你的言语仍让他们安静下来，对残酷的威胁感到有些退缩。你趁机提醒他们，你公寓外的监控摄像头已经记录下了人群中每一张脸，任何真正使用手中武器的人，他们的家、职业和家人信息都已经在案。没有人动弹一下。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你告诉僵住的人群，你将继续进行N项目的工作，并且如果他们中任何人再带着枪出现在你家，那将是他们做过的最糟糕、也是最后一次决定。人群后面的几个人开始脱离人群。当人群散去时，你转身走回顶层公寓。你还有工作要做，而且你觉得这些人<span class="green">不会再烦你了。</span>`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(2000, "event");
				cashX(18000, "身体纯粹主义者暴乱已平息");
				V.arcologies[0].prosperity += 4;
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(500, "event");
				cashX(5000, "身体纯粹主义者暴乱已平息");
				V.arcologies[0].prosperity += 1;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function egypt() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`即使被暴力包围，而暴力仅被一列全副武装的守卫勉强挡住，你仍保持着祭司般宁静的气场。你泰然自若地转身，命令一名在门口惊恐观望的奴隶去取你的设计图。“你们这些罪人和愚人，难道忘了众神的容颜吗？美不仅在于人形的完美，也在于我们双手创造的生命，以及我们纯洁的超越。看看我的作品，告诉我你们在其中看不到巴斯特的光辉！”你像训斥孩子一样训斥愤怒的人群，当那名奴隶跑回来时，你一把从她手中夺过设计图，举起一份来自尼斯科维茨的早期技术文件，上面展示着一名神情宁静的猫娘，身着全套法老装束，被描绘成埃及神祇。“你们竟敢侮辱我设计的纯洁！”你朝围观的人群喊道，他们似乎安静了些。“我既没有损毁也没有腐化人形，而是让另一种纯洁形态诞生。我们王朝的祖先能够认出这种美，而你们却用这些污点和侮辱来冒犯他们！”也许是因为你的生态建筑中普遍存在对埃及复兴主义的真诚信仰，人群似乎真的感到羞愧。人们开始从人群后方散开，几分钟后，愤怒的暴乱者群体已经<span class="green">散去，</span>似乎为自己竟会攻击古埃及人视为神圣的猫科圣像而感到难堪。`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(4000, "event");
				cashX(18000, "身体纯粹主义者暴乱已平息");
				V.arcologies[0].prosperity += 4;
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(1000, "event");
				cashX(5000, "身体纯粹主义者暴乱已平息");
				V.arcologies[0].prosperity += 1;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function transform() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对着人群喊道，他们在你的生态建筑里只是少数，大多数人都支持改造主义。尽管这里不是民主制度，你告诉他们，从人数上看他们处于民主少数，无权支配你的行动。这似乎进一步激怒了这一小群人，但当他们开始与防线发生冲突时，另一群经过重度改造的公民出现了，手里也拿着球棒和警棍。一些武装的纯粹派抗议者转身面对他们，举起枪。你预见到即将发生的事，退回了自己的顶层公寓，此时对立民兵团体之间的第一阵枪声在空中回响。尽管事后街头必定会<span class="red">血流成河</span>，但至少由你的公民来做这些脏活，<span class="green">清理起来会快得多，</span>而且你还能透过顶层公寓的观景台，占据观看这场暴力的前排座位。`);
			repX(500, "event");
			V.arcologies[0].prosperity += 1;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function stop() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你越过人群大声道歉，这似乎引起了他们的注意，并短暂平息了他们的冲突。引起暴徒注意后，你承诺停止N计划的工作，并让任何进一步的生物改造工作完全向公众开放。你直接同意他们的要求显然让暴乱的人群感到意外，但这足以<span class="green">让他们冷静下来，</span>举起的步枪在片刻考虑后放了下来。带领人群的金发男子告诉你，如果你再尝试这种事，他们还会回来，尽管你私下怀疑，如果你之后悄悄重启N计划，他们是否还有势头发动第二次暴乱。不久后，人群开始散去，你的军官们松了口气。不幸的是，这会让你投入N计划的所有资金<span class="red">付诸东流。</span>`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(2000, "event");
				cashX(18000, "身体纯粹主义者暴乱已平息");
				V.arcologies[0].prosperity += 4;
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(500, "event");
				cashX(5000, "身体纯粹主义者暴乱已平息");
				V.arcologies[0].prosperity += 1;
			}
			V.projectN.status = 0;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
