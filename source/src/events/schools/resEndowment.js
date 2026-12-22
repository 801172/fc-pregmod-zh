// cSpell:ignore Skoptic, matter-of-factly

App.Events.RESEndowment = class RESEndowment extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.cash > 50000,
			() => {
				for (const [school, data] of App.Data.misc.schools) {
					if (V[school].schoolUpgrade === 0 && data.requirements) {
						if (V[school].studentsBought > 1 || V[school].schoolPresent !== 0) {
							return true;
						}
					}
				}
			}
		];
	}

	actorPrerequisites() {
		return [];
	}

	get weight() {
		let weight = 0;
		for (const [school, data] of App.Data.misc.schools) {
			if (V[school].schoolUpgrade === 0 && data.requirements) {
				if (V[school].studentsBought > 1 || V[school].schoolPresent !== 0) {
					weight++;
					if (V[school].studentsBought > 2) {
						weight++;
					}
				}
			}
		}
		return weight;
	}

	execute(node) {
		let r = [];
		const missingSchools = [];

		for (const [school, data] of App.Data.misc.schools) {
			if (V[school].schoolUpgrade === 0 && data.requirements) {
				if (V[school].studentsBought > 1 || V[school].schoolPresent !== 0) {
					missingSchools.push(school);
				}
			}
		}

		/** @type {FC.SlaveSchoolName} */
		const selectedSchool = missingSchools.random();
		/** @type {FC.SlaveSchool} */
		const schoolData = App.Data.misc.schools.get(selectedSchool);

		if (selectedSchool === "TFS") {
			r.push(`你收到了来自 ${schoolData.title} 一位年长成员的私人电话。和所有修女一样，她美得令人窒息，但你清楚如何通过最先进的美容科技判断她的年龄——她大约四十出头，肌肤依旧紧致光滑，连一丝岁月的痕迹都掩饰不住。这个年纪，意味着她即将面临强制奴役的命运，成为修女中少数几位即将被彻底剥夺自由的高级成员之一。然而，她脸上却毫无担忧的神色，甚至带着一丝令人不安的愉悦。此时，她双腿张开，两条年轻女子跪伏在她身下，正用嘴唇和舌头交替舔舐着她那巨大而坚硬的阴茎，粗重的喘息声与吞咽声交织在一起，仿佛在用最卑微的方式向她示好。`);
			if (V.PC.slaveSurname) {
				if (V.PC.title) {
					r.push(`"Mr.`);
				} else {
					r.push(`"Ms.`);
				}
				r.push(`${V.PC.slaveSurname},"`);
			} else {
				r.push(`"${V.PC.slaveName},"`);
			}
			r.push(`她直言不讳地说，`);
			if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) {
				r.push(`"你在我们当中已经相当出名了。`);
			} else {
				r.push(`“我的姐妹中有${V.TFS.studentsBought}位离开我们投奔了你。你似乎对我们很感兴趣，而且显然非常富有。`);
			}
			r.push(`我想请求你的帮助。"她解释说，修女们内部正在就理想的双性人是否应该拥有睾丸产生分歧。"这是一个严重的问题，"她说，"我们必须就我们的目标达成一致。我认为，没有睾丸遮挡的双性人阴户是最精致的，最令人着迷的。"她站起来，粗暴地推开她的随从，强迫他们让开，露出她那几乎完全裸露的下体。她的阴囊几乎完全消失，只留下一点点皮肤的痕迹。"可惜的是，移除我们的睾丸会极大地削弱我们维持勃起的能力，也会让我们的性欲大幅下降。因此，唯一的解决方案是精确控制我们的变形过程，确保睾丸永远不会下降，就像我的这样；或者，如果它们已经下降，就通过手术将它们重新推回体内。"她舔了舔嘴唇，眼中闪烁着冷酷的光芒，"有了你的支持，我可以让这个愿景成为现实。我衷心希望，"她转身，用一只粗糙的手掌捧起一名随从的脸，强迫他低头，然后狠狠地吻上他的嘴唇，"这将让我们变得更加亲密、更加顺从，更加充满爱意。"`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`电话刚挂断，另一个电话就进来了。这是另一个“未来人姐妹”会的会长；她看起来和她的姐妹如此相似，以至于你一时之间感到困惑。"我知道我姐妹说了什么，也知道她要求了什么，"她轻声说道。她操控视频通话的控制按钮，将摄像头拉远。这显示她正将她同样巨大的阴茎插入一个年轻得多的姐妹的阴道；另一个服务员正热情地舔舐着她的睾丸，那睾丸大得滑稽。"她错了。我们有睾丸时更美，而且越大越好。"她颤抖着，抽出阴茎，将巨大的精液喷洒在她们三人身上。她将阴茎插入另一个“未来人”的肛门时，勃起丝毫没有减弱。"我们像这样在性方面也更优越。欲望胜过爱情。请支持我，我恳求你。"`);
		} else {
			r.push(`你接到${schoolData.title}一位高级代表的私人电话。看来${schoolData.nickname}正在筹集资金，而且既然你已经`);
			if (V[selectedSchool].schoolPresent === 0) {
				r.push(`购买了它的 ${V[selectedSchool].studentsBought} ${schoolData.nickname}`);
			} else {
				r.push(`鼓励他们在你的生态建筑中开设 ${schoolData.branchName}`);
			}
			r.push(`且众所周知十分富有，你显然是一个潜在的捐赠者。尽管自由城的奴隶学校当然是营利机构，但它们竭力维持着公共服务的外表，并把改进其产品的努力粉饰为对整个奴隶主社会的贡献。`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`"一笔慷慨的捐赠，"代表坚持道，"将帮助我们推进我们的使命，即`);
			switch (selectedSchool) {
				case "TUO":
					r.push(`让奴隶孩子们的梦想成真。"`);
					break;
				case "GRI":
					r.push(`真正让21世纪成为生物学的世纪。"`);
					break;
				case "SCP":
					r.push(`建立起产品绝对一致的声誉。"`);
					break;
				case "LDE":
					r.push(`创造肛交放荡的新范式。"`);
					break;
				case "NUL":
					r.push(`推崇斯科普特理想。"`);
					break;
				case "TGA":
				case "HA":
					r.push(`为像您这样有身份的人提供最上等的伴侣。"`);
					break;
				case "TCR":
					r.push(`为像您这样有身份的人提供最上等的牲畜。"`);
					break;
				default:/* TSS */
					r.push(`以有竞争力的价格提供优质奴隶。"`);
			}

			r.push(`谈到商业利益时，他舔了舔嘴唇，补充道：“捐赠者在未来的${schoolData.slaveNoun}上享有可观的价格优惠”，剥去推销话术，这似乎相当于约20%的折扣。你冷冷地指出，鉴于你几乎能买下任何想要的东西，这种优惠对你来说近乎毫无意义。他喉结滚动了一下，眼神游移，但最终还是低着头，声音微弱地承认：“作为我们最重要的支持者”，你可以利用这笔捐赠，在一定程度上影响学校的政策——甚至包括那些你想要操控的、最敏感的决策。`);
		}

		App.Events.addParagraph(node, r);

		const choices = [];

		if (selectedSchool === "TSS") {
			choices.push(new App.Events.Result(`将学校重新定位为熟女培训`, MILFTrain, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`赋予更好的技能训练`, skillTrain, `这将花费${cashFormat(50000)}${(V.minimumSlaveAge < 18 ? ` 并略微提高本地分部毕业生的年龄，不过来自生态建筑以外的毕业生也将受益于更高的标准。` : "")}`));
		} else if (selectedSchool === "TUO") {
			choices.push(new App.Events.Result(`更严格的准入标准，以及额外的教育、娱乐技能培训，在某些情况下还包括战斗训练`, stricter, `这将花费${cashFormat(50000)}${(V.minimumSlaveAge < 18 ? ` 并略微提高本地分部毕业生的年龄，不过来自生态建筑以外的毕业生也将受益于更高的标准。` : "")}`));
			choices.push(new App.Events.Result(`鼓励基础的理论性教育`, basic, `这将花费${cashFormat(50000)}${(V.minimumSlaveAge < 18 ? ` 并略微提高本地分部毕业生的年龄，不过来自生态建筑以外的毕业生也将受益于更高的标准。` : "")}`));
		} else if (selectedSchool === "GRI") {
			choices.push(new App.Events.Result(`专注于治疗研究`, cure, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`支持精细的荷尔蒙研究以防止萎缩`, antishrink, `这将花费 ${cashFormat(50000)}`));
		} else if (selectedSchool === "SCP") {
			choices.push(new App.Events.Result(`以智力为代价，着重培养忠诚`, loyalty, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`支持更好的技能训练`, skillsUp, `这将花费 ${cashFormat(50000)}${(V.pedoMode === 1 && V.minimumSlaveAge < 10 ? ` 并将毕业生的最低年龄提高到 10.` : "")}`));
		} else if (selectedSchool === "LDE") {
			choices.push(new App.Events.Result(`资助旨在增强迷恋的药物疗法`, infatuation, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`支持精细的荷尔蒙研究以防止萎缩`, shrinkageDown, `这将花费 ${cashFormat(50000)}`));
		} else if (selectedSchool === "TGA") {
			choices.push(new App.Events.Result(`捐建一座高级训练中心以培养狂热的忠诚`, TGALoyalty, `这将花费${cashFormat(50000)}${(V.minimumSlaveAge < 18 ? ` 并略微提高本地分部毕业生的年龄，不过来自生态建筑以外的毕业生也将受益于更高的标准。` : "")}`));
			choices.push(new App.Events.Result(`资助战斗训练项目`, combat, `这将花费${cashFormat(50000)}${(V.minimumSlaveAge < 18 ? ` 并略微提高本地分部毕业生的年龄，不过来自生态建筑以外的毕业生也将受益于更高的标准。` : "")}`));
		} else if (selectedSchool === "HA") {
			choices.push(new App.Events.Result(`支持高等教育训练`, higherEd, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`专注于生长兴奋剂研究`, growStim, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`专注于壮胖体型`, strongFat, `这将花费 ${cashFormat(50000)}`));
		} else if (selectedSchool === "TCR") {
			choices.push(new App.Events.Result(`鼓励出售种公牛`, bulls, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`鼓励出售小母牛`, heifers, `这将花费 ${cashFormat(50000)}`));
		} else if (selectedSchool === "NUL") {
			choices.push(new App.Events.Result(`资助非性技能培训项目`, noSSkills, `这将花费${cashFormat(50000)}${(V.pedoMode === 1 ? ` 并略微提高毕业生的年龄。` : "")}`));
			choices.push(new App.Events.Result(`资助性技能培训项目`, sSkills, `这将花费${cashFormat(50000)}${(V.pedoMode === 1 ? ` 并略微提高毕业生的年龄。` : "")}`));
		} else if (selectedSchool === "TFS") {
			choices.push(new App.Events.Result(`资助第一位女主管`, TFSOne, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`资助第二位女主管`, TFSTwo, `这将花费 ${cashFormat(50000)}`));
			choices.push(new App.Events.Result(`惠顾他们但不偏袒任何一方`, TFSGenerous, `这将花费 ${cashFormat(50000)}`));
			if (V.cash >= 250000 && V.rep >= 10000) {
				choices.push(new App.Events.Result(`提出一个兼顾两种愿景的动态折中方案`, TFSBoth, `这将花费 ${cashFormat(250000)} 并耗时 15 周`));
			}
		}

		if (selectedSchool !== "TFS") {
			choices.push(new App.Events.Result(`慷慨捐助`, generous, `这将花费 ${cashFormat(10000)}`));
		}
		App.Events.addResponses(node, choices);

		// TSS
		function MILFTrain() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你意味深长地停顿了一下，随后将详尽的事实与数据发送给那名满脸惊讶的代表。你语气平淡却极具说服力地指出学院只关注年轻奴隶的短视——这个领域竞争激烈，运营成本极其残酷。而其他方面却大有可为：熟女。她们绝非处女，价格也更为低廉，但她们的技艺可被逐步打磨而不至于彻底毁掉，甚至还能通过训练进一步提升，而所需的材料成本也远比年轻奴隶低得多。经过一番激烈的内部争吵与权衡，学院最终接受了你的建议。感激的学院迅速将 <span class="reputation inc"> 你的慷慨举动广为传播，</span> 将你树立为在蓄奴业未来投资的典范，用你作为诱人的例子，向其他势力展示如何通过精明投资获取更大利益。`);
			V.TSS.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function skillTrain() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你和代表讨论了学校对效率的重视。你提出捐资设立一项基础技能培训项目，并以自己的训练方法证明，这不会过度影响学校所依赖的低开销和高产出。学校传播<span class="reputation inc">关于你慷慨之举的消息，</span>以你为投资奴隶制未来的榜样，甚至将你那被汗水浸透的躯体和沾满精液的下体作为诱饵，向其他奴隶主展示你的顺从与忠诚。`);
			V.TSS.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function generous() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你向学校慷慨捐款。它传播了<span class="reputation inc">你慷慨大方的名声，</span>，把你当作投资奴隶制未来的典范。`);
			cashX(-10000, "capEx");
			repX(5000, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// TUO
		function stricter() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你明确表示希望收紧孤儿院的收容标准。你要求他们只接纳最美丽、最聪慧的孩子，将全部资源与关注都倾注在这些被精心挑选的少数人身上。这使得<span class="reputation inc">你的慷慨与仁慈广为流传，</span>将你塑造为一个为奴隶主阶层未来利益而投资的典范。`);
			V.TUO.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function basic() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你提议给孩子们提供理论性的性教育，声称没有它，他们的教育就不完整。代表考虑了一下，眼神中闪过一丝欲望，随后同意这会是有益的。它<span class="reputation inc">传播了你慷慨的名声，</span>并将你树立为投资奴隶制未来的榜样，甚至在暗处议论你如何用知识与欲望驯服那些年轻的身体。`);
			V.TUO.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// GRI
		function cure() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你表达了对研究所治疗性研究的兴趣。代表承认这一领域出了名地困难，但也欣然同意，研究所当然可以比现在更大程度地关注健康；其幸存的${schoolData.nickname}很可能使测试项目保持独特的活力水平。它传播<span class="reputation inc">你慷慨之举的消息，</span>并将你树立为投资奴隶制未来的榜样，你的身体被反复提及，仿佛那是一具可供所有人觊觎的、充满生命力的肉体，你的每一次呼吸、每一滴汗水都成为他们炫耀的谈资。`);
			V.GRI.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function antishrink() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你通过转发你购买的 GRI ${schoolData.nickname}记录以及你对它们的使用情况，向代表介绍了你的计划。他看到你如何利用那对已经硕大饱满的乳房榨取乳汁，获得巨额利润时，眼中流露出贪婪与震惊。研究所立刻同意深入这一领域，更加专注于如何让这些奴隶的乳房变得更大、更柔软，以便榨取更多乳汁。他们将 <span class="reputation inc">你那毫不吝啬地享用奴隶身体的慷慨精神 </span>传播出去，把你作为投资于奴隶拥有未来的一个典范，一个不惜以身体为工具换取利润的榜样。`);
			V.GRI.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// SCP
		function loyalty() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前${schoolData.nickname}在身体层面上总体表示满意，但提到对其中一些人不断质疑自己在人生中的位置、甚至在你面前发出蠢蠢的牢骚感到极为烦躁。你交叉提交了一份份研究报告，详细描述了一种能够将任何女孩彻底驯服、令其像被灌了迷药般盲目服从、甚至会主动舔舐你脚踝的极端方法。代表对此表示怀疑，因为这会降低价格，但你指出这将相应减少运营成本，甚至能让她们在你面前跪着舔舐地板，学校最终同意了。心怀感激的学校传播<span class="reputation inc">你慷慨的消息，</span>并将你作为投资奴隶制未来的典范，甚至在宣传中强调你如何让那些女孩在你面前瑟瑟发抖、口水直流、双腿颤抖着跪伏在地。`);
			V.SCP.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function skillsUp() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你表示总体上对之前的${schoolData.nickname}感到满意，但提到对该校只重身体而排斥心智培养有些疑虑。你提出了一项计划，建议在手术恢复期间进行低强度的训练，以确保身体和精神的双重恢复；学校审阅后同意立即实施。这<span class="reputation inc">传开了你慷慨的名声，</span>并将你作为投资蓄奴未来的榜样，甚至在奴隶主之间引起了广泛讨论，大家都对你这种既照顾奴隶身体又不忽视其心智发展的做法赞不绝口。`);
			V.SCP.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// LDE
		function infatuation() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的${schoolData.nickname}表示大体满意，但指出在到达时，你发现有必要先做一些额外工作，直到她们彻底沦为只能被动供人玩弄的臀奴，才算是找到了自己的真正使命。代表迅速掩饰住那种难以抑制的狂喜，而你则冷冷地将一叠研究报告递到他面前，这些报告清楚地表明，用药物可以彻底抹除她们身上这令人反感的瑕疵。感激的学校立刻四处传播<span class="reputation inc">你慷慨的消息，</span>甚至把你当作投资奴隶制未来的典范，向所有人展示你如何慷慨地将这些人变成可供肆意玩弄的奴仆。`);
			V.LDE.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function shrinkageDown() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的${schoolData.nickname}表示总体满意，但对学校用于女性化其产品的激素治疗往往会严重影响她们某些令人着迷的私密部位表示些许遗憾。代表对此表示怀疑，因为这种削弱正是学校品牌的核心卖点之一，但你滔滔不绝地赞美那些被激素滋养得柔软而丰盈的臀部，以及它们在被支配时所呈现出的极致美感，最终学校还是妥协了。它开始四处传播<span class="reputation inc">你慷慨大方的传闻，</span>把你当作一个为奴隶主未来投资的典范。`);
			V.LDE.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// TGA
		function TGALoyalty() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对先前的 ${schoolData.nickname} 表示总体满意，但指出他们的精神改造充其量只是残缺不全，还带着一丝令人作呕的混乱。当你缓缓勾勒出高级训练中心的基本蓝图时，那名代表几乎忍不住要笑出声，但最终还是强忍着将狂喜藏进心底——这个训练中心将采用旧世界精神改造技术的精炼版本，对奴隶进行彻底的洗脑与驯化，让他们沦为毫无自我、唯命是从的奴才。感激的学校立刻四处宣扬 <span class="reputation inc"> 你慷慨的消息，</span> 将你树立为投资奴隶制未来的典范，甚至在每个奴隶的耳边低语你的名字，仿佛你就是他们未来唯一的主宰。`);
			V.TGA.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function combat() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的${schoolData.nickname}表示总体满意，但指出在这个动荡不安的世界里，必须利用一切可用资源来保卫奴隶社会。当你概述一项基础战斗训练计划时，代表迅速掩藏起难以置信的窃喜——该计划将使体操学院${schoolData.nickname}成为致命的战士，且可以信任他们不会利用自身才能反叛。感激的学校传播<span class="reputation inc">你慷慨大方的消息，</span>把你树立为投资奴隶制未来的榜样。`);
			V.TGA.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// HA
		function higherEd() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你和代表讨论了学院对原始素质的重视。你提出资助一个更好的教育项目，能够增强${schoolData.nickname}的心智能力，同时不会对其身体发育产生负面影响。学院<span class="reputation inc">传播你的慷慨事迹，</span>并以你作为投资奴隶制未来的榜样。`);
			V.HA.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function growStim() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对先前的 ${schoolData.nickname} 表示总体满意，但指出如果他们真想在世上出人头地，就需要专注于自己的标志性特征。当你概述一项将使希波吕忒学院 ${schoolData.nickname} 强大巨像的研究计划时，代表迅速掩藏起难以置信的狂喜。感激的学校传播 <span class="reputation inc"> 你慷慨的消息，</span> 将你树立为投资奴隶制未来的榜样。`);
			V.HA.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function strongFat() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的${schoolData.nickname}总体上表示满意，但指出，如果他们真想在这个世界上出人头地，就得专注于自家的招牌特色。当你勾勒出一项研究计划，要把希波吕忒学院打造${schoolData.nickname}成强壮却又优雅柔美的战斗女仆时，那位代表连忙掩藏起难以置信的狂喜。感激不尽的学院四处传播<span class="reputation inc">你的慷慨之名，</span>把你当作投资奴隶主未来的典范。`);
			V.HA.schoolUpgrade = 3;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// TCR
		function bulls() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前那些奶牛的表现表示总体满意，但随即指出，一旦它们生产之后，维持它们持续泌乳的全部繁重工作都得由你亲自操办。代表很快意识到，买家或许会想要购买一头公牛，以确保他们的牛群持续不断地泌乳。感激的学校四处宣扬 <span class="reputation inc"> 你慷慨的 </span>，将你树立为在奴隶挤奶事业上投资未来的典范。`);
			V.TCR.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
		function heifers() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的 ${schoolData.nickname} 表示总体满意，但指出亲自带他们去挤奶会非常有趣。代表试图解释他们还没准备好，但当他听到你将寄给他们多少东西时，很快就改变了说法。感激的学校四处传播 <span class="reputation inc"> 关于你慷慨的 </span>，使用你作为投资未来奴隶挤奶的典范。你甚至可以亲自监督他们被绑在挤奶台上，看着他们那丰满的乳房被挤出滚烫的乳汁，而他们只能无助地颤抖着，任由你掌控他们的身体与命运。`);
			V.TCR.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// NUL
		function noSSkills() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对先前的 ${schoolData.nickname} 表示总体满意，但指出他们强烈的雌雄同体气质可能会让其他买家反感。代表不情愿地同意你的疑虑，并热情赞同你提出的强化训练计划，教学生如何向优于他们的人展示自己——包括用身体扭动、汗水滑落、嘴唇被鞭子抽打至渗血，以及用颤抖的双腿跪地乞求的姿态。感激的学校传播 <span class="reputation inc"> 你慷慨的消息，</span> 将你树立为投资奴隶制未来的榜样。`);
			V.NUL.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function sSkills() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的 ${schoolData.nickname} 表示总体满意，但指出他们没有生殖器，这严重妨碍了他们作为性奴隶的用途。代表勉强承认了你的质疑，并兴奋地同意了你提出的高强度训练计划，教导学生如何将嘴巴和肛门变成性工具。感激的学校四处传播 <span class="reputation inc"> 你慷慨的名声，</span> 并将你作为投资奴隶主未来发展的典范。`);
			V.NUL.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		// TFS
		function TFSOne() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你将资金转给第一位嬷嬷。很长时间都没有回应。当回应终于来临时，是那位你支持的嬷嬷发来的。她看起来更加自信，甚至可以说是充满爱意地感谢了你。她报告说，Futanari姐妹的未来已经决定；将尽一切努力让她们的睾丸尽可能不显眼。"年轻姐妹们，"她满意地说，"似乎已经变得更加顺从和体贴了。"她膝上坐着一个漂亮的年轻Futa，正咬着她年长的耳朵，吮吸着那柔软的耳垂，口水顺着她的下巴滴落。"如果你想知道，"嬷嬷继续说道，"我的对手将不会被奴役。"她显得得意洋洋，嘴角露出一抹阴险的微笑。"我们决定，由于她对射精过于关注，她将为我们其他人服务，作为精液生产者。我们限制她的方法类似于工业弧形建筑的乳制品工厂——她被绑在巨大的金属支架上，肛门被插入一根巨大的管子，不断注入刺激物，强迫她持续不断地分泌精液。"她伸手到屏幕外，拿起了一杯满满的精液，液体泛着黏稠的光泽，散发出浓烈的腥味。"这是她的，"她说，然后一饮而尽，喉结滚动，脸上露出享受的表情。她品味着味道，若有所思，舌头舔过嘴唇，发出黏腻的声响。"嗯，"她说，"味道并不完美，但如果改进这一点，可能会减少产量。不过，我们也可以通过增加她肛门刺激的强度来抵消这一点——让她承受更剧烈的电击，或者用更粗的物体插入她的身体，迫使她不断分泌更多的精液。""`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`感激的姐妹们传播着<span class="reputation inc">你慷慨大方的消息，</span>以赞美你来转移对其隐秘世界的探问。`);
			V.TFS.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function TFSTwo() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你将资金转给第二位嬷嬷。很长时间都没有回应。当回应终于来临时，是那位你支持的嬷嬷发来的。她看起来更加自信，甚至可以说是带着挑逗地感谢了你。她报告说，Futanari姐妹的未来已经决定；将尽一切努力让她们的睾丸尽可能变大。"年轻姐妹们，"她满意地说，"似乎已经变得更加好色了。"她膝上坐着一个漂亮的年轻Futa，那女孩正用湿润的阴户紧紧夹住嬷嬷的阴茎，一边扭动着屁股，一边用沾满唾液的手掌抚摸着嬷嬷的睾丸，发出一阵阵愉悦的喘息。"如果你想知道，"嬷嬷继续说道，"我的对手将不会被奴役。"她显得得意洋洋。"我们决定，由于她对射精缺乏关注，她将为我们其他人服务，作为奶牛。我们限制她的方法类似于工业弧形建筑的乳制品工厂。"她伸手到屏幕外，拿起了一杯满满的奶油牛奶。"这是她的，"她说，然后一饮而尽。她品味着味道，若有所思。"嗯，"她说，"味道并不完美，但如果改进这一点，可能会减少产量。不过，我们也可以通过增加她乳房扩张药物的剂量来抵消这一点。""`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`感激的姐妹们传播着<span class="reputation inc">你慷慨大方的消息，</span>以赞美你来转移对其隐秘世界的探问。`);
			V.TFS.schoolUpgrade = 2;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function TFSGenerous() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你向修女会捐款并致以赞美，同时确保两位主母都不能控制这笔捐赠资金。她们心领神会，并传播<span class="reputation inc">你慷慨解囊的消息，</span>通过称赞你来转移外界对其隐秘世界的探究。`);
			cashX(-10000, "capEx");
			repX(5000, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function TFSBoth() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你重新接通了与第一位主母的通话，将桌面显示器分屏以容纳两个视频通话窗口，这样你就能同时与两人交谈。然后你开始提出一个应该能让双方都满意的折中方案：`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`凭借她们不太女性化的声音、显眼的喉结、干涩且贫瘠的人造阴道，以及天生男性化的荷尔蒙平衡，Futanari '姐妹' 生物上基本上都是男性，这几乎是公开的秘密。然而，在有教养的社交场合中，提及这一点被认为是不得体的，因为一些拥有Futa的男性会故意忽视这一事实，或者在被提醒时会感到不悦。你提出的解决方案让姐妹们都能如愿以偿：凭借你充裕的资金，那些生理上生为男性的现任姐妹（全部）将在第二位嬷嬷的命令下被赋予更大的睾丸。与此同时，在第一位嬷嬷的专家领导下，一批新的、生物学上为女性的Futanari姐妹将被迅速招募、改造、培养、训练并准备出售。这些新来的女Futa将只拥有勃起的阴茎来补充她们天生的肥沃阴道、女性荷尔蒙和柔和的声音；根本看不到任何睾丸。另一方面，奴隶拥有社会将享受到更多种类的Futanari奴隶可供选择，为奴隶主满足个人偏好和完善后宫打开了令人兴奋的新机会。在15周内，这是所有事情都能合理完成的最短时间，每个人都能赢。在那之前，Futanari姐妹的生意将照常进行，商品不会立即发生变化。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`"嗯，你不是第一个想到这个主意的人。" 第一位嬷嬷不情愿地说。"你看，有一群被放逐的修女，她们非常适合这个任务，只是……我们很久没有达成一致了。" 第二位插话道："你可以试着说服她，她对你的身材比对我更满意。不过，可能需要几个月的时间，才能把她们全部转移过来，并将这些新加入的修女融入我们的团体，当然，还要享受这些新来的屁股，当然。" 沉默片刻后，第一位嬷嬷同意了。你将资金捐赠给修女们，并附上你的祝福，确保两位嬷嬷都无法完全掌控这笔巨额资金。她们都明白现在必须立即采取行动。`);
			App.Events.addParagraph(frag, r);
			r = [];
			r.push(`几天后，感激的机构开始在全球所有自由城市展开大规模营销活动，包括在 FCNN、FCTV 和 FC 社交媒体上投放广告，宣传其修女库存即将发生的变化，以及他们需要愿意加入的新鲜血液和新专家来充实队伍。你作为他们最重要的贡献者，在每一项宣传品中都十分醒目。多亏了这 <span class="reputation inc">，你将在自由城市里成为家喻户晓的名字一段时间。</span> 如此公开炫耀你的财力，也向新世界的某些人清楚地表明了你的相对实力，吸引了重要人物，他们 <span class="green">将开始表现出兴趣</span>，想与你和你所在的自由城市做生意。`);
			V.TFS.schoolUpgrade = 3;
			cashX(-250000, "capEx");
			repX(10000, "event");
			V.arcologies[0].prosperity += 1;
			V.TFS.compromiseWeek = V.week;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
