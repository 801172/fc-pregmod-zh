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
			r.push(`你收到了来自 ${schoolData.title}一位年长成员的私人电话。和所有修女一样，她非常美丽，但你知道如何通过最先进的治疗来判断年龄，你猜测她大约在四十出头。这使她成为修女中资历最深的成员之一，到了即将被强制奴役的年龄。尽管如此，她似乎并不担心这一前景，而那对漂亮年轻女子合作吸吮她巨大阴茎的行为可能与此有关。`);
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
			r.push(`she says forthrightly,`);
			if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) {
				r.push(`"你在我们当中已经相当出名了。`);
			} else {
				r.push(`“我的姐妹中有${V.TFS.studentsBought}位离开我们投奔了你。你似乎对我们很感兴趣，而且显然非常富有。`);
			}
			r.push(`我想请求你的帮助。"她解释说，修女们内部正在就理想的双性人是否应该有睾丸产生分歧。"这是一个严重的问题，"她说，"我们必须就我们的目标达成一致。我认为，没有睾丸遮挡的双性人阴户是最精致的。"她站起来，让她的随从让开，展示出她的生殖器。她的阴囊几乎没有痕迹。"可惜，移除我们的睾丸会降低我们保持勃起的能力，也会降低我们的性欲。因此，显然的解决方案是仔细校准我们的变形，确保我们的睾丸永远不会下降，就像我的一样；或者如果它们已经下降了，就通过手术将其逆转。有了你的支持，我可以使这个愿景占据主导地位。我希望，"她说，转身给她的随从一个温柔的吻，"这也会让我们更加充满爱意。"`);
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

			r.push(`谈到商业利益时，他补充说，“捐赠者在未来的${schoolData.slaveNoun}上享有可观的价格优惠”，剥去推销话术，这似乎相当于约20%的折扣。你指出，鉴于你几乎能买下任何想要的东西，这对你来说近乎毫无意义；他犹豫了一下，但随后承认，“作为我们最重要的支持者”，你可以利用捐赠在一定程度上影响学校的政策。`);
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
			r.push(`你斟酌地停顿了一下，然后把事实和数据发给惊讶的代表。你平静地证明学院只关注年轻奴隶是短视的；这个领域竞争激烈，运营成本残酷。别处也有潜力：熟女。她们绝不是处女，价格也更低，但她们的技能可以提升而不至于毁掉她们，而且材料成本更低。经过激烈的内部争论，学院同意了你的建议。感激的学院传播<span class="reputation inc">你慷慨的名声，</span>把你树立为投资蓄奴未来的典范。`);
			V.TSS.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function skillTrain() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你和代表讨论了学校对效率的重视。你提出捐资设立一项基础技能培训项目，并以自己的训练方法证明，这不会过度影响学校所依赖的低开销和高产出。学校传播<span class="reputation inc">关于你慷慨之举的消息，</span>以你为投资奴隶制未来的榜样。`);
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
			r.push(`你表示有兴趣让孤儿院的收容标准更加严格。你希望他们只培养最漂亮、最聪明的孩子，并把全部注意力集中在抚养这少数精选者上。这传播了<span class="reputation inc">你慷慨的名声，</span>把你当作投资奴隶制未来的榜样。`);
			V.TUO.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function basic() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你提议给孩子们提供理论性的性教育，声称没有它，他们的教育就不完整。代表考虑了一下，并同意这会是有益的。它<span class="reputation inc">传播了你慷慨的名声，</span>并将你树立为投资奴隶制未来的榜样。`);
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
			r.push(`你表达了对研究所治疗性研究的兴趣。代表承认这一领域出了名地困难，但也欣然同意，研究所当然可以比现在更大程度地关注健康；其幸存的${schoolData.nickname}很可能使测试项目保持独特的活力水平。它传播<span class="reputation inc">你慷慨之举的消息，</span>并将你树立为投资奴隶制未来的榜样。`);
			V.GRI.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function antishrink() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你通过转发你购买的 GRI ${schoolData.nickname}记录以及你对它们的使用情况，向代表介绍了你的计划。他看到你利用他们已经令人印象深刻的乳房来产奶所获得的利润时，眼睛睁得大大的。研究所立刻同意深入这一领域，更加专注于泌乳和乳房扩张。他们将 <span class="reputation inc">你的慷慨精神 </span>传播出去，把你作为投资于奴隶拥有未来的一个典范。`);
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
			r.push(`你对之前${schoolData.nickname}在身体层面上总体表示满意，但提到对其中一些人质疑自己人生定位的不良倾向感到恼火。你交叉提交了一系列研究报告，概述了一种能让任何女孩变得愚蠢般顺从的方法。代表对此持怀疑态度，因为这会降低价格，但你指出这有可能相应减少运营成本，学校最终同意了。心怀感激的学校传播<span class="reputation inc">你慷慨的消息，</span>并将你作为投资奴隶制未来的典范。`);
			V.SCP.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function skillsUp() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你表示总体上对之前的${schoolData.nickname}感到满意，但提到对该校只重身体而排斥心智培养有些疑虑。你概述了一项计划，可利用手术恢复期进行低强度训练；学校审阅后同意立即实施。这<span class="reputation inc">传开了你慷慨的名声，</span>并将你作为投资蓄奴未来的榜样。`);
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
			r.push(`你对之前的${schoolData.nickname}表示大体满意，但指出在到达时，你发现有必要先做一些额外工作，之后她们才发掘出自己作为随叫随到的臀奴的真正使命。代表迅速掩饰住难以置信的窃喜，而你则递过一系列研究报告，表明有可能用药物修正这一瑕疵。感激的学校传播<span class="reputation inc">你慷慨的消息，</span>并以你作为投资奴隶制未来的榜样。`);
			V.LDE.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function shrinkageDown() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的${schoolData.nickname}表示总体满意，但对学校用于女性化其产品的激素治疗往往会影响她们某些有趣的身体部位表示有些遗憾。代表对此表示怀疑，因为这种弱化正是学校品牌的重要组成部分，但你热情洋溢地赞美了由激素保持柔软的丰满臀部的好处，学校最终同意了。它传播<span class="reputation inc">你慷慨的消息，</span>以你作为投资奴隶制未来的榜样。`);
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
			r.push(`你对先前的 ${schoolData.nickname} 表示总体满意，但指出他们的精神 conditioning 充其量是不完整的。当你概述一个高级训练中心的基本计划时，代表迅速掩藏起难以置信的狂喜；该中心将使用旧世界精神 conditioning 技术的改良版本，制造绝对忠诚。感激的学校传播 <span class="reputation inc"> 你慷慨的消息，</span> 将你树立为投资奴隶制未来的榜样。`);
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
			r.push(`你对之前的奶牛表示总体满意，但指出一旦它们生产后，保持它们持续泌乳的全部工作都得由你来完成。代表很快意识到，买家可能想要购买一头公牛来保持他们的牛群自然泌乳。感激的学校四处传播 <span class="reputation inc"> 关于你慷慨的 </span>，使用你作为投资未来奴隶挤奶的典范。`);
			V.TCR.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}
		function heifers() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的 ${schoolData.nickname} 表示总体满意，但指出亲自带他们去挤奶会非常有趣。代表试图解释他们还没准备好，但当他听到你将寄给他们多少东西时，很快就改变了说法。感激的学校四处传播 <span class="reputation inc"> 关于你慷慨的 </span>，使用你作为投资未来奴隶挤奶的典范。`);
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
			r.push(`你对先前的 ${schoolData.nickname} 表示总体满意，但指出他们强烈的雌雄同体气质可能会让其他买家反感。代表不情愿地同意你的疑虑，并热情赞同你提出的强化训练计划，教学生如何向优于他们的人展示自己。感激的学校传播 <span class="reputation inc"> 你慷慨的消息，</span> 将你树立为投资奴隶制未来的榜样。`);
			V.NUL.schoolUpgrade = 1;
			cashX(-50000, "capEx");
			repX(7500, "event");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function sSkills() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你对之前的 ${schoolData.nickname} 表示总体满意，但指出他们缺乏生殖器严重阻碍了他们作为性奴隶的使用。代表不情愿地同意了你的疑虑，并热情地同意了你提出的密集训练计划，以教导学生如何将嘴巴和屁股用作性工具。感激的学校传播 <span class="reputation inc"> 你慷慨的名声，</span> 并将你作为投资奴隶拥有未来的典范。`);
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
			r.push(`你将资金转给第一位嬷嬷。很长时间都没有回应。当回应终于来临时，是那位你支持的嬷嬷发来的。她看起来更加自信，甚至可以说是充满爱意地感谢了你。她报告说，Futanari姐妹的未来已经决定；将尽一切努力让她们的睾丸尽可能不显眼。"年轻姐妹们，"她满意地说，"似乎已经变得更加顺从和体贴了。"她膝上坐着一个漂亮的年轻Futa，正咬着她年长的耳朵。"如果你想知道，"嬷嬷继续说道，"我的对手将不会被奴役。"她显得得意洋洋。"我们决定，由于她对射精过于关注，她将为我们其他人服务，作为精液生产者。我们限制她的方法类似于工业弧形建筑的乳制品工厂。"她伸手到屏幕外，拿起了一杯满满的精液。"这是她的，"她说，然后一饮而尽。她品味着味道，若有所思。"嗯，"她说，"味道并不完美，但如果改进这一点，可能会减少产量。不过，我们也可以通过增加她肛门刺激的强度来抵消这一点。"`);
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
			r.push(`你将资金转给第二位嬷嬷。很长时间都没有回应。当回应终于来临时，是那位你支持的嬷嬷发来的。她看起来更加自信，甚至可以说是带着挑逗地感谢了你。她报告说，Futanari姐妹的未来已经决定；将尽一切努力让她们的睾丸尽可能变大。"年轻姐妹们，"她满意地说，"似乎已经变得更加好色了。"她膝上坐着一个漂亮的年轻Futa，正热情地在她年长的阴茎上跳跃。"如果你想知道，"嬷嬷继续说道，"我的对手将不会被奴役。"她显得得意洋洋。"我们决定，由于她对射精缺乏关注，她将为我们其他人服务，作为奶牛。我们限制她的方法类似于工业弧形建筑的乳制品工厂。"她伸手到屏幕外，拿起了一杯满满的奶油牛奶。"这是她的，"她说，然后一饮而尽。她品味着味道，若有所思。"嗯，"她说，"味道并不完美，但如果改进这一点，可能会减少产量。不过，我们也可以通过增加她乳房扩张药物的剂量来抵消这一点。"`);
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
			r.push(`With their not so feminine voices, conspicuous Adam's apples, dry and barren artificial pussies, and naturally masculine hormonal balances, it is more or less an open secret that Futanari 'Sisters' are all biologically, well, men. It is considered poor taste to mention such a thing among polite company, however, as some men who own futas willfully try to ignore this fact or are otherwise are upset to be reminded of it. Your proposed remedy allows both sisters to have their way: 凭借你充裕的资金，那些生理上生为男性的现任姐妹 (all of them) will be endowed with bigger balls at the second matron's behest. Meanwhile, a new lineup of biologically female Futanari Sisters will be very rapidly inducted, transformed, cultured, trained, and readied for resale, under the expert leadership of the first matron. These new lady-futas will only have erect dicks to complement their natural fertile pussies, feminine hormones, and soft voices; nary a testicle in sight. Slaveowning society on the other hand will enjoy a wider variety of futanari slaves to choose from, opening up exciting new opportunities for owner to sate their personal preferences and perfect their harems. In 15 weeks, the absolute minimum time that all can be feasibly accomplished, everybody wins. Business will continue as usual in the Futanari Sisters until then, with no immediate change in merchandise.`);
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
