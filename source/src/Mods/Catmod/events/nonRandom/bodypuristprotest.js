App.Events.SEBodyPuristProtest = class SEBodyPuristProtest extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.bodyPuristRiot === 1,
			() => V.puristRiotDone === 0,
			() => App.Events.effectiveWeek() >= V.projectN.phase1 + 1,
			() => V.projectN.status !== 9
		];
	}

	execute(node) {
		let r = [];
		V.puristRiotDone = 1;

		if (FutureSocieties.isActive('FSBodyPurist')) {
			repX(-1000, "event");
			V.arcologies[0].prosperity -= 3;
		}
		if (!FutureSocieties.isActive('FSBodyPurist')) {
			repX(-500, "event");
			V.arcologies[0].prosperity -= 1;
		}


		r.push(`早晨，你在顶层公寓外传来的喊叫和尖叫声中醒来。你迅速穿好衣服，抓起你的手枪${(S.Bodyguard) ? ", 命令你的保镖跟在你身后," : ""}，冲出去寻找骚动的源头。当你打开顶层公寓的门时，映入眼帘的是`);
		if (FutureSocieties.isActive('FSBodyPurist')) {
			r.push(`一大群愤怒的暴民举着写有“叛徒”和“害虫爱好者”的标语，还有维特鲁威人图案的徽记。你能看到后方似乎有一个猫娘的模拟像正在燃烧，庞大的人群似乎已经完全包围了顶层公寓。`);
		}
		if (!FutureSocieties.isActive('FSBodyPurist')) {
			r.push(`一小群愤怒的男女举着写着"BEAST FUCKER"的牌子和维特鲁威人标志的徽章。`);
		}
		r.push(`愤怒的人群被挡在你的顶层公寓门外，由`);
		if (V.arcologies[0].FSNeoImperialistLaw1 === 1) {
			r.push(`一群身穿厚重帝国板甲的骑士及其配属的民兵卫队，卫队军官们用防暴盾牌支援这些魁梧的骑士。`);
		} else if (V.arcologies[0].FSRomanRevivalistLaw === 1) {
			r.push(`一小队民兵禁卫军以紧密队形推进，用有纪律的动作击退挤向他们盾墙的暴乱者。`);
		} else {
			r.push(`一小队生态城的警卫军官，紧张地用巨大的黑色防暴盾牌和警棍将暴徒挡在外面。`);
		}
		if (V.mercenaries === 5) {
			r.push(`他们得到你的一小群${V.mercenariesTitle}、粗犷的动力装甲雇佣兵的支持，这些雇佣兵与你的军官并肩而立，确保抗议不会演变为暴力。`);
		}
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`尽管这群人看起来很愤怒，但他们似乎没有武器，而且站在离你的警官防线好几英尺远的地方。当你走出来时，口号声安静了片刻，抗议群体显然期待你说些什么。为了打破突如其来的沉默，你要求知道发生了什么以及谁负责这群人。作为回应，一个英俊的金发男人站在人群上方的木箱上，把扩音器举到嘴边。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`“我们是自由公民，我们正在表达我们的愤怒——”男人的话引来一阵欢呼和“愤怒”一词的高喊，短暂地淹没了他。“——你们不仅用可怕的生物实验彻底且不可逆转地败坏了人类形态，而且是以完全不合伦理的方式进行的，事先也没有征询人民的意见。我们要求——”人群再次齐声呼应他的话。“——立即停止‘N项目’，作出全面的公开道歉，并保证你们永远不会再从事如此卑劣的生物变异！”人群爆发出欢呼和响亮、盛气凌人的口号。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`一名防暴警官回头看了你一眼，等待命令。目前局势似乎相当平静，但一句错话就可能轻易引爆。`);
		if (FutureSocieties.isActive('FSBodyPurist')) {
			r.push(`你得让人们接受天然猫娘，否则在你这座身体纯洁主义者的生态建筑里，这些抗议只会愈演愈烈。`);
		}
		App.Events.addParagraph(node, r);
		const choices = [];
		choices.push(new App.Events.Result(`命令你的部队武力驱散抗议`, force));
		choices.push(new App.Events.Result(`试图让他们听从道理`, reason));
		if (V.PC.skill.warfare >= 80) {
			choices.push(new App.Events.Result(`利用你可怕的名声恐吓他们投降`, intimidate));
		}
		if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
			choices.push(new App.Events.Result(`通过向众神祈求来安抚人群`, gods));
		}

		if (FutureSocieties.isActive('FSTransformationFetishist')) {
			choices.push(new App.Events.Result(`暗示民主，并提醒人群你的生态建筑对改造的普遍热爱`, transform));
		}
		choices.push(new App.Events.Result(`道歉并承诺停止N计划`, discontinue));
		App.Events.addResponses(node, choices);

		function force() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你没时间理会这种破事。你瞥了一眼那个看着你的警官，毫不犹豫地下令镇压这群不知天高地厚的流氓。警官们点点头，有条不紊地向前压入人群，立刻遭到手无寸铁的抗议者的反抗。有人朝盾墙扔出一块砖头，砖头啪的一声炸成两半，随即整个局面爆发成混乱的双向暴力。当警官们开始与抗议人群扭打，试图制伏并逮捕那些坚定的抗争者时，你退回顶层公寓，欣赏<span class="red">街头血流成河的景象。</span> 这个办法从不会失败，但它造成的伤亡和破坏肯定会<span class="red">代价高昂，</span>而且骚乱场面在媒体上从来都不好看。`);
			cashX(-2500, "violent fighting");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function reason() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`“大家，请听我说！”你朝聚集的人群喊道。你开始向他们解释，你的猫娘完全是生物性的，并非由现存人类拼接而成，因此她们本身就是完全自然纯洁的。`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				r.push(`你的解释被后面某个人愤怒地喊出的“兽交者”打断，这个口号被庞大的群众其余人接了过去，完全淹没了你的声音。几分钟里你试图插上一句话，最后你举起双手，返回顶层公寓。这些抗议必然会造成<span class="red">经济动荡，</span>但至少大概不会造成任何直接破坏，而且一两周后就会自行平息。`);
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				r.push(`人群足够小，你能插入自己的解释，甚至与纯粹主义者团体的领袖进行简短的来回交谈。在向他展示设计文件并解释你所知道的N计划流程内部运作后，人群的怒火似乎明显减弱，他们也更愿意接受“自然”猫女。人群<span class="green">散去，</span>那个金发男人甚至说，他愿意给你关于“自然”猫女的想法一个机会——毕竟在自由城市里，比基因工程更糟糕的事多的是。`);
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(500, "event");
				V.arcologies[0].prosperity += 1;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function intimidate() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你拂去肩膀上被投来的砖块留下的混凝土灰尘。这不是你第一个瞪眼逼退的敌人，也绝对他妈的不是最可怕的。即便电击警棍的噼啪声和人群的喊叫声响成一片，当你冷冷地问他们是不是忘了你是谁时，整个抗议人群似乎都听见了。在人群的注视下，你一连串报出战场和屠杀、你击溃的军队和烧成灰烬的城镇的名字，随意地用手指指向那个拿着扩音器的金发男人，说出他的全名，并告诉他，如果他再说一个字，你就会把他的两个女儿交给你的雇佣兵当泄欲玩具，割掉他的鸡巴，把他当鞭笞靶子，直到他在几年虐待后失血而死。手无寸铁的人群僵住了，似乎此刻才意识到，虽然他们没有武器，但站在他们面前、肌肉发达、满身伤疤、手持噼啪作响的电击警棍的卫兵绝对有武器。你趁机提醒他们，你顶层公寓外的监控摄像头已经录下了人群中每一张脸，任何胆敢举起武器自卫的人，其住所、职业和家人都已被记录在案。没有人动一根肌肉。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`你告诉僵住的人群，你将继续N计划的工作，如果他们中任何人再出现在你家，更别说带着枪，那将是他们做过的最糟糕、也是最后一个决定。后排有几个人开始从人群中脱离。你转身走回顶层公寓，随着人群瓦解走了进去。你有工作要做，而且你觉得这些人<span class="green">不会再烦你了。</span>`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(1000, "event");
				V.arcologies[0].prosperity += 3;
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(500, "event");
				V.arcologies[0].prosperity += 1;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function gods() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`即便周围仅靠一排全副武装的守卫勉强压制住暴力，你仍保持着牧师般沉静的气场。你泰然自若地转身，命令门口一个惊恐万状的奴隶去取来`);
			if (V.projectN.status >= 5) {
				r.push(`your designs`);
			}
			if (V.projectN.status <= 6) {
				r.push(`${V.subjectDeltaName}`);
			}
			r.push(
				r.pop() + ".",
				`“你们这些罪人和愚人，难道忘了众神的面容吗？美不仅在于人体形态的完美，也在于我们双手所创造的生命和我们纯洁的超越。看看我的作品，告诉我你们没有在其中看到巴斯特的光芒！”你像训斥孩子一样训斥愤怒的人群，而当那个奴隶跑出去时，`
			);
			if (V.projectN.status >= 5) {
				r.push(`你从她手里抢过设计图，举起一份来自Nieskowitz的早期技术文件，上面展示着一个神情安详的猫娘，身着全套法老服饰，被描绘成埃及神祇`);
			}
			if (V.projectN.status <= 6) {
				r.push(`还带上了${V.subjectDeltaName}本人。这个可怜的猫女仍然几乎不会说人话，当大群人马上下打量她时，她看上去怕得要命，却一动不动。她有着雪一般的皮毛，与埃及神像中的女神惊人地相似，你夸张地朝她做了个手势`);
			}
			r.push(
				r.pop() + ".",
				`“你们竟敢侮辱我设计的纯洁性！”你对着围观的人群怒吼，他们似乎安静了些。“我既没有损毁也没有腐化人形，而是将另一种形式的纯洁带入存在。我们的王朝祖先能够认出这种美，而你们却用这些瑕疵和侮辱来冒犯他们！”也许是因为你的生态建筑中普遍存在的埃及复兴主义信仰，人群似乎真的感到羞愧。人们开始从人群后方散去，几分钟后，那团愤怒的暴徒已经<span class="green">散去，</span>似乎为自己攻击被古埃及人视为神圣的猫科形象而感到尴尬。`
			);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(1000, "event");
				V.arcologies[0].prosperity += 3;
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(500, "event");
				V.arcologies[0].prosperity += 1;
			}

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function transform() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你越过人群大声喊道，他们在你的巨构建筑中只占少数，大多数人都支持改造主义。你告诉他们，尽管这里不是民主体制，但他们在民主意义上属于少数，无权支配你的行为。这似乎进一步激怒了这一小群人，但就在他们开始与防线发生冲突时，另一群经过重度改造的市民出现了，其中一些人还带着自己的球棒和警棍。你预感到即将发生什么，便退回顶层公寓，此时冲突中的民兵团体发出的第一声痛苦呼喊已在空气中回荡。虽然这之后街上必定会<span class="red">血流成河</span>，但至少由你的市民干这些脏活，<span class="green">清理起来会快得多</span>，而且你还能透过顶层公寓的观景台获得前排座位，欣赏这场暴力。`);
			repX(500, "event");
			cashX(-2500, "Militia warfare");
			V.arcologies[0].prosperity += 1;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function discontinue() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你隔着人群大声喊出道歉，这似乎引起了他们的注意，并短暂平息了他们的冲突。引起暴动者注意后，你承诺将停止N项目的工作，并使任何进一步的生物改造工作完全对公众开放。你对他们要求的直接同意显然让暴动人群感到惊讶，但这足以<span class="green">让他们平静下来，</span>举起步枪的人在考虑几秒后放下了枪。带领人群的金发男子告诉你，如果你再试一次，他们会回来，尽管你私下怀疑，如果你之后悄悄重启N项目，他们是否还有势头发起第二次大规模抗议。不久后，人群开始散去，让你的军官们松了口气。不幸的是，这将使你投入N项目的所有资金<span class="red">付诸东流。</span>`);
			if (FutureSocieties.isActive('FSBodyPurist')) {
				repX(1000, "event");
				V.arcologies[0].prosperity += 3;
			}
			if (!FutureSocieties.isActive('FSBodyPurist')) {
				repX(500, "event");
				V.arcologies[0].prosperity += 1;
			}
			V.projectN.status = 0;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
