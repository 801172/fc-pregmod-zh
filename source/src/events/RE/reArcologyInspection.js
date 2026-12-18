// cSpell:ignore vidscreen, assfuckings

App.Events.REArcologyInspection = class REArcologyInspection extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => this.validArcologies().length > 0
		];
	}

	validArcologies() {
		// use any arcology with either trustee or agent government
		return V.arcologies.filter((a) => (a.government === "your trustees") || (a.government === "your agent"));
	}

	actorPrerequisites() {
		return []; // no actor casting for this event
	}

	get weight() {
		return Math.ceil(Math.sqrt(this.validArcologies().length)); // more likely if you control more arcologies
	}

	execute(node) {
		const home = V.arcologies[0];
		const arcology = this.validArcologies().random();
		const agent = (arcology.government === "your agent") ? getSlave(arcology.leaderID) : undefined;
		const {He, him, himself, his, he} = agent ? getPronouns(agent) : getPronouns({pronoun: App.Data.Pronouns.Kind.plural});
		const Master = agent ? getEnunciation(agent).title : (V.PC.title ? "Sir" : "Madam");
		const BG = S.Bodyguard;
		const agentLover = agent ? getSlaves().find(s => (s.ID === agent.relationshipTarget && s.assignment === Job.AGENTPARTNER))?.value : undefined;

		App.Events.drawEventArt(node, [BG, agent, agentLover].filter(x => !!x));

		let t = [];
		t.push(`虽然你日常的主要职责是${home.name}，但你很注意不彻底忽视自己在自由城中的其他利益。本周你决定突击视察${arcology.name}，那里正由`);
		if (agent) {
			t.push(App.UI.DOM.combineNodes(contextualIntro(V.PC, agent, true), "."));
		} else {
			t.push("一群你任命的受托人。");
		}
		t.push(`你可以轻松地远程监控 ${arcology.name}，但没有什么比一次即兴的亲自拜访更能明确表明你会追究 ${him} 的责任。`);
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`在你离开之前，你向${V.assistant.name}询问了天气预报。`);
		if (V.weatherToday.severity <= 1) {
			t.push(`就如今的情况而言，“${V.weatherToday.name}”相当宜人，所以你决定沿着一条地表小路穿过自由城，去你的邻居那里。`);
		} else {
			t.push(`“${V.weatherToday.name}”可不是你想穿出门到处走动的东西，于是你前往 ${V.terrain !== "oceanic" ? "underground" : "undersea"} 中一条连接自由城主要建筑的恒温运输隧道。你完全可以搭乘运输舱，但今天你想步行。`);
		}
		if (BG) {
			const {hisBG} = getPronouns(BG).appendSuffix("BG");
			t.push(`按照 ${hisBG} 的习惯与职责，`, contextualIntro(V.PC, BG, true), `无论你去哪里都陪伴着你，全副武装。`);
		} else {
			t.push(`你觉得有点缺乏保护，于是请${V.assistant.name}借给你几台安保无人机用于防护，并记下自己大概应该指派一名忠诚的奴隶担任保镖职责。`);
		}
		App.Events.addParagraph(node, t);

		t = [];
		if (V.weatherToday.severity <= 1) {
			t.push(`你穿过主地面入口进入${arcology.name}，头顶是加固的太阳能板幕帘。一台安保无人机在门口扫描你，就像对待每一位不速之客那样。想到你的突然到访正给${agent ? agent.slaveName : "your trustees"}带来怎样的影响，你忍不住咧嘴一笑，信步走进主中庭。`);
		} else {
			t.push(`你通过运输隧道进入${arcology.name}，直接来到主中庭。一架安保无人机在你走出时扫描你，就像对待每一位不速之客一样。你不禁咧嘴一笑，想象着你突然到来对${agent ? agent.slaveName : "your trustees"}造成的影响。`);
		}
		App.Events.addParagraph(node, t);

		const dipFSes = FutureSocieties.diplomaticFSes(home, arcology);
		const arcFSes = FutureSocieties.activeFSes(arcology);
		const uniqueFSes = _.difference(arcFSes, dipFSes.shared);
		t = [];
		t.push(`你确信很快就会有人下来见你，但你花了几分钟观看中庭里的几块大型公共视频屏幕。`);
		if (uniqueFSes.length) {
			t.push(`你特别关注那些与你为${home.name}配置的最不相同的，比如`);
			const diffShows = this.getShows(uniqueFSes, arcology);
			t.push(toSentence(diffShows) + ".");
		}
		if (dipFSes.shared.length) {
			if (!uniqueFSes.length) {
				t.push(`运行在它们身上的所有程序对你来说都很熟悉，即便具体内容不同，类型也相似，例如`);
			} else {
				t.push(`其余大多数看起来很像你在${home.name}中会见到的东西，比如`);
			}
			const diffShows = this.getShows(dipFSes.shared, arcology);
			t.push(toSentence(diffShows) + ".");
			if (!uniqueFSes.length) {
				t.push(`${arcology.name}虽然与${home.name}不同，却仍能让人感觉有点像家。`);
			}
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`几分钟后，${agent ? agent.slaveName : "a member of your trustee board"} 冲到你身边。`);
		if (agent) {
			t.push(Spoken(agent, `"${Master}，能在 ${arcology.name} 见到你真是太好了！"`));
			t.push(`${He} 急切地拥抱你`);
		} else {
			t.push(`“${Master}，欢迎来到${arcology.name}！”他伸手与你握手`);
		}
		if (BG) {
			t.push(`在${BG.slaveName}始终如一的注视下。`);
		} else {
			t.push(`你的其中一架安保无人机在附近盘旋。`);
		}
		App.Events.addParagraph(node, t);

		t = [];
		t.push(`你绕着拱顶城简短巡视了一圈，记下可以借鉴之处，并给${agent ? agent.slaveName : "your trustee representative"}提了些建议，最后来到顶层套房。这里远不如你的套房豪华，`);
		if (!agent) {
			t.push(`而且目前没有固定的居住者，`);
		}
		t.push(`但布置精美且舒适。你殷勤的主人建议你在这里期间还可以做些别的事，但你知道在返回 ${home.name} 之前，你真正只有时间做一件事。`);
		App.Events.addParagraph(node, t);

		const chosenFS = dipFSes.shared.filter(fs => arcology[fs] < 80).random();

		App.Events.addResponses(node, [
			(chosenFS && V.rep > 2000) ? new App.Events.Result(`帮助促进${FutureSocieties.displayName(chosenFS)}的进展`, () => promoteFS(chosenFS)) : new App.Events.Result(),
			agent ? new App.Events.Result(`与${agent.slaveName}共度时光${agentLover ? ` and ${agentLover.slaveName}` : ''}`, fuckAgent, virginityWarning()) : new App.Events.Result(),
			new App.Events.Result(`Discipline some dissidents`, discipline),
			new App.Events.Result(`造访 ${arcology.name} 俱乐部`, club),
			new App.Events.Result(`今天真是漫长的一天；直接回家吧`, goHome)
		]);

		/** @param {FC.FutureSociety} fs */
		function promoteFS(fs) {
			t = [];
			t.push(`${arcology.name}和${home.name}都有意推广${FutureSocieties.displayName(fs)}，在这里加强它将有助于促进你的生态建筑之间的贸易和外交关系。`);

			const actionMap = new Map([
				["FSSupremacist", `检查${arcology.FSSupremacistRace}的优质奴隶样本`],
				["FSSubjugationist", `公开展示 ${arcology.FSSubjugationistRace} 奴隶的低劣`],
				["FSIntellectualDependency", `为荡妇们举办一场狂欢`],
				["FSSlaveProfessionalism", `为奴隶妓女授课`],
				["FSRepopulationFocus", `检查处于各种妊娠状态的奴隶`],
				["FSRestart", `与社会精英会面`],
				["FSGenderFundamentalist", `由赤脚、顺从的奴隶女孩服侍`],
				["FSGenderRadicalist", `正在 fucking 一些陷阱和 futa`],
				["FSPaternalist", `参观当地诊所和奴隶学校`],
				["FSDegradationist", `以新颖而有创意的方式公开羞辱奴隶`],
				["FSBodyPurist", `doing nude yoga`],
				["FSTransformationFetishist", `向奴隶主提供建议，说明哪些纹身和穿孔可能适合他们的奴隶`],
				["FSYouthPreferentialist", `和一些可爱的年轻女孩打排球`],
				["FSMaturityPreferentialist", `和一些端庄美丽的妇人打桥牌`],
				["FSStatuesqueGlorification", `和非常高大的奴隶一起拍摄色情片`],
				["FSPetiteAdmiration", `与矮个奴隶一起拍摄色情片`],
				["FSSlimnessEnthusiast", `与轻盈优雅的舞伴共舞`],
				["FSAssetExpansionist", `和一些大奶奴隶玩得开心`],
				["FSPastoralist", `品尝优质牛奶和冰淇淋`],
				["FSPhysicalIdealist", `参加体育运动和健身锻炼`],
				["FSHedonisticDecadence", `在水疗中心闲逛、光顾餐馆`],
				["FSChattelReligionist", `主持奴隶宗教仪式`],
				["FSRomanRevivalist", `参与罗马式的讨论与辩论`],
				["FSNeoImperialist", `与帝国骑士进行模拟战斗`],
				["FSAztecRevivalist", `参加放血仪式`],
				["FSEgyptianRevivalist", `重现古埃及仪式`],
				["FSEdoRevivalist", `观看歌舞伎表演`],
				["FSArabianRevivalist", `训练公民的后宫奴隶`],
				["FSChineseRevivalist", `审查行政官僚体系`],
				["FSAntebellumRevivalist", `观看经典戏剧`],
				["FSNull", `参加多元文化节`],
			]);
			t.push(`你和${agent ? agent.slaveName : "your trustee representative"}把当天余下的时间都花在${actionMap.get(fs)}上，确保新闻摄像机一直在拍摄。`);
			if (V.rep > 12000) {
				t.push(`你令人瞩目的声誉引来了额外关注，${arcology.name}从中获益。`);
			} else if (V.rep > 6000) {
				t.push(`你适中的声望引起了一些关注，并${arcology.name}带来好处。`);
			} else {
				t.push(`不过，你糟糕的名声对${arcology.name}的帮助终究有限。`);
			}
			arcology[fs] += Math.trunc(V.rep / 1000);
			return t;
		}

		/** @returns {DocumentFragment} */
		function fuckAgent() {
			const frag = document.createDocumentFragment();

			t = [];
			t.push(`${agent.slaveName} 牵起你的手，领着你${agentLover ? ` and ${contextualIntro(agent, agentLover)}` : ``}进入${his}的卧室。${He}现在可能已经是整个弧形建筑的领导者，但${he}仍然保留着${his}作为性奴的本能，而${he}很清楚你说到想和${him}共度一些时光时是什么意思。`);
			App.Events.addParagraph(frag, t);

			t = [];
			if (agentLover) {
				// Threesome
				const {his2, himself2} = getPronouns(agentLover).appendSuffix('2');
				t.push(`${agent.slaveName}和${agentLover.slaveName}开始脱掉自己和你的衣服，同时不断挑逗你。`);
				if (agent.fetish === Fetish.SUBMISSIVE) {
					t.push(`你毫不耐烦，把${him}推回${his}的床上并骑到${him}身上，以此让${agent.slaveName}认清${his}的位置。你和${agentLover.slaveName}轮流支配这个已确认的顺从者，${he}在快感中尖叫。`);
					if (agent.vagina >= 0) {
						t.push(VCheck.Vaginal(agent, 2));
						seX(agent, "vaginal", agentLover, "penetrative", 2);
					} else {
						t.push(VCheck.Anal(agent, 2));
						seX(agent, "anal", agentLover, "penetrative", 2);
					}
				} else if (agent.fetish === "cumslut") {
					if (V.PC.dick > 0) {
						t.push(`不耐烦，你将${agent.slaveName}和${agentLover.slaveName}推到膝盖上，让他们给你双人嘴交。总是个精液奴隶，${agent.slaveName}热情地吸吮和舔舐你的阴茎，而${agentLover.slaveName}也非常乐意帮忙。`);
						seX(agent, "oral", V.PC, "penetrative");
						seX(agentLover, "oral", V.PC, "penetrative");
					} else {
						t.push(`你毫不耐烦，把${agent.slaveName}和${agentLover.slaveName}按到跪在地上，让他们舔你的小穴。双重舔阴总是一种享受，${agent.slaveName}几乎达到高潮${himself}你第一次把爱液洒到${his}脸上时。`);
						seX(agent, "oral", V.PC, "vaginal");
						seX(agentLover, "oral", V.PC, "vaginal");
					}
				} else if (agent.fetish === "humiliation") {
					t.push(`急不可耐，你命令${agent.slaveName}为你跳舞，而你则与${agentLover.slaveName}发生关系，而${he}对此非常乐意，尤其是当你将顶层公寓的窗户切换为透明模式后。`);
					if (canDoVaginal(agentLover)) {
						t.push(VCheck.Vaginal(agentLover));
					} else {
						t.push(VCheck.Anal(agentLover));
					}
				} else if (agent.fetish === "buttslut") {
					t.push(`你毫不耐烦，命令${agentLover.slaveName}向后躺到床上，同时你让${agent.slaveName}俯身趴在床尾，把${his}的头按进${his2}的胯间，以操${his}的屁股来开始这个夜晚。`);
					t.push(VCheck.Anal(agent));
					if (canPenetrate(agentLover)) {
						seX(agent, "oral", agentLover, "penetrative");
					} else if (canDoVaginal(agentLover)) {
						seX(agent, "oral", agentLover, "vaginal");
					} else if (agentLover.clit > 1 || agentLover.dick > 0) {
						seX(agent, "oral", agentLover, "penetrative");
					}
				} else if (agent.fetish === "boobs") {
					if (agent.nipples === "fuckable" && V.PC.dick > 0) {
						t.push(`你毫不耐烦，把${agent.slaveName}推回${his}的床上，跨跪在${him}身上，将你坚硬的鸡巴滑入${his}柔软的乳房，同时${agentLover.slaveName}开始舔吸${his}的另一边乳头。`);
						seX(agent, "mammary", V.PC, "penetrative");
						seX(agent, "mammary", agentLover, "oral");
					} else if (agent.boobs >= 400 && V.PC.dick > 0) {
						t.push(`不耐烦地，你把${agent.slaveName}推倒在${his}的床上，跨跪在${him}身上，将硬挺的鸡巴滑入${his}柔软的乳房间，而${agentLover.slaveName}则在你们交叠的身体上到处亲吻。`);
						seX(agent, "mammary", V.PC, "penetrative");
					} else if (V.PC.boobs >= 300) {
						t.push(`在你脱衣服的过程中，${agent.slaveName} 发现 ${himself} 被你的胸部严重分散了注意力，开始抚摸并亲吻它们，让 ${agentLover.slaveName} 去完成为 ${himself2} 脱衣服。这是美好夜晚的开始。`);
						SimpleSexAct.Player(agent);
						SimpleSexAct.Player(agentLover);
						SimpleSexAct.Slaves(agentLover, agent);
					} else {
						t.push(`然而，衣服脱到一半时，${agent.slaveName}发现${himself}被所有裸露的胸膛弄得心不在焉，便开始抚摸并亲吻它们，留下${agentLover.slaveName}来完成给所有人${himself2}脱衣。一个美妙的夜晚就此开始。`);
						SimpleSexAct.Player(agent);
						SimpleSexAct.Player(agentLover);
						SimpleSexAct.Slaves(agentLover, agent);
					}
				} else if (agent.fetish === "pregnancy") {
					if (V.PC.dick > 0 && (agent.vagina >= 0 || agent.mpreg === 1)) {
						t.push(`不耐烦地，你把${agent.slaveName}推倒在床上，滑入${his}的${agent.mpreg === 1 ? "eager rear" : "wet pussy"}。${He}求你让${him}怀上孩子，整个晚上你多次灌满${him}，还有${agentLover.slaveName}在“帮忙”。`);
						if (canImpreg(agent, V.PC, !fertKnown(agent)) && tryKnockMeUp(agent, 25, 2,	V.PC)) {
							t.push(`<span class="pregnant">${He}已经怀孕了。</span>`);
						} else {
							t.push(`当然，你们俩都知道，你实际上不能让${him}怀孕${isFertile(agent, true) && fertKnown(agent) ? ` this week` : ``}, 但这样的幻想本身就很有趣。`);
						}
						if (agent.mpreg === 1) {
							t.push(VCheck.Anal(agent, 4));
						} else {
							t.push(VCheck.Vaginal(agent, 4));
						}
					} else if (canPenetrate(agent) && V.PC.vagina > 0) {
						t.push(`不耐烦地，你把${agent.slaveName}推倒在床上，将${his}的鸡巴滑入你湿润的阴户。${He}求你让${him}让你怀上孩子${V.PC.bellyPreg >= 1500 ? `, even as ${he} eagerly paws at your current pregnancy` : ""}，在夜晚的过程中，${he} 多次把你填满，${agentLover.slaveName} 还“帮忙”。`);
						if (canImpreg(V.PC, agent) && tryKnockMeUp(V.PC, 25, 2, agent)) {
							t.push(`<span class="pregnant">你怀孕了。</span>`);
						} else {
							t.push(`当然，你们三人都知道，${he}实际上不能让你怀孕${isFertile(V.PC, true) ? ` this week` : ``}, 但这样的幻想本身就很有趣。`);
						}
						seX(V.PC, "vaginal", agent, "penetrative", 4);
					} else if (V.PC.pregKnown === 1) {
						t.push(`不过，在给你脱衣服的半途，${agent.slaveName}发现${himself}被${V.PC.pregType > 1 ? "s" : ""}你“烤箱里的面包”弄得严重分心，开始抚摸并亲吻你隆起的腹部，留下${agentLover.slaveName}来替大家把衣服脱完${himself2}。这是一个美好夜晚的开端。`);
						SimpleSexAct.Player(agent);
						SimpleSexAct.Player(agentLover);
						SimpleSexAct.Slaves(agentLover, agent);
					} else {
						t.push(`${agent.slaveName} 短暂地走出去，随即带着`);
						if (agent.belly < 2000 || agentLover.belly < 2000) {
							t.push(`几个大型假孕肚供所有人佩戴。`);
						} else {
							t.push(`一个相当巨大的假孕肚，供你戴着上床。`);
						}
						t.push(`一个美妙但略显尴尬的夜晚就此开始。`);
						SimpleSexAct.Player(agent);
						SimpleSexAct.Player(agentLover);
						SimpleSexAct.Slaves(agentLover, agent);
					}
				} else if (agent.fetish === "dom") {
					t.push(`${agent.slaveName}很快失去耐心，把你推倒在${his}的床上，然后`);
					if (V.PC.dick > 0) {
						t.push(`滑坐到你的硬鸡巴上。`);
						if (agent.vagina >= 0) {
							t.push(VCheck.Vaginal(agent));
						} else {
							t.push(VCheck.Anal(agent));
						}
					} else if (canPenetrate(agent) && (V.PC.vagina > 0 || V.PC.anus > 0)) {
						t.push(`mounts you.`);
						if (V.PC.vagina > 0) {
							seX(V.PC, "vaginal", agent, "penetrative");
						} else {
							seX(V.PC, "anal", agent, "penetrative");
						}
					} else if (agent.vagina >= 0) {
						t.push(`坐在你脸上；当然，让你舔 ${him} 不会那么容易。`);
						SimpleSexAct.Player(agent);
					} else if (agent.dick > 0) {
						t.push(`把${his}的阴茎戳到你脸上；当然，让你吸${him}可没那么容易。`);
						SimpleSexAct.Player(agent);
					} else {
						t.push(`将${his}的舌头滑入你的口中。`);
					}
					t.push(`${He}和你整晚都在嬉闹般地争夺主导权，两人都利用一个心甘情愿的${agentLover.slaveName}取乐。`);
					SimpleSexAct.Player(agentLover, 2);
					SimpleSexAct.Slaves(agentLover, agent, 2);
				} else if (agent.fetish === "sadist") {
					t.push(`不过${agent.slaveName}很快就失去了耐心，强行把你推回${his}的床上。${agentLover.slaveName}迅速滑入你们之间，挨下了${agent.slaveName}不假思索甩向你的一记重巴掌。你非但没有动怒，反而加入了这场玩乐，帮着${him}一起虐待${agentLover.slaveName}。`);
					SimpleSexAct.Player(agentLover, 2);
					SimpleSexAct.Slaves(agentLover, agent, 2);
				} else if (agent.fetish === "masochist") {
					t.push(`你按捺不住，又深知${agent.slaveName}有多喜欢被粗暴摆弄，便把${him}甩回${his}的床上，和${agentLover.slaveName}一起粗暴地享用${him}。`);
					SimpleSexAct.Player(agent, 2);
					SimpleSexAct.Slaves(agent, agentLover, 2);
				} else {
					t.push(`你不耐烦地把她们拉到${agent.slaveName}的超大床上。你先要了${agent.slaveName}，但也给了${agentLover.slaveName}${his2}应得的爱抚。`);
					SimpleSexAct.Player(agent);
					SimpleSexAct.Player(agentLover);
					SimpleSexAct.Slaves(agentLover, agent);
				}
				t.push(`玩了几个小时后，你们三人筋疲力尽地瘫倒在一起，堆成一团，心满意足。`);
			} else {
				// Agent alone
				t.push(`${agent.slaveName}先脱掉${himself}和你的衣服，一边不断挑逗你们。`);
				if (agent.fetish === Fetish.SUBMISSIVE) {
					t.push(`你按捺不住，把${him}推回${his}的床上并骑上${him}，让${him}认清${his}的位置。你清楚${his}顺从的倾向，便加以利用，让彼此都获得快感。`);
					if (agent.vagina >= 0) {
						t.push(VCheck.Vaginal(agent, 3));
					} else {
						t.push(VCheck.Anal(agent, 3));
					}
				} else if (agent.fetish === "cumslut") {
					if (V.PC.dick > 0) {
						t.push(`急不可耐，你把${him}按到${his}的膝盖上，并让${him}给你口交。一如既往地是个爱射精的贱货，${agent.slaveName}急切地吸吮并舔舐着你的阴茎。`);
						seX(agent, "oral", V.PC, "penetrative");
					} else {
						t.push(`你按捺不住，把${him}按倒在${his}膝盖上，让${him}舔弄你的小穴。口交总是一种享受，当你第一次把爱液洒在${his}脸上时，${agent.slaveName}几乎${himself}达到了高潮。`);
						seX(agent, "oral", V.PC, "vaginal");
					}
				} else if (agent.fetish === "humiliation") {
					t.push(`你将顶层公寓的窗户切换为透明模式，并反复地在所有${his}奴隶和市民的注视下，与展览癖的${agent.slaveName}进行性交。`);
					if (canDoVaginal(agent)) {
						t.push(VCheck.Vaginal(agent));
					} else {
						t.push(VCheck.Anal(agent));
					}
				} else if (agent.fetish === "buttslut") {
					t.push(`迫不及待地，你将${him}弯到床尾，开始滑动${V.PC.dick > 0 ? "你坚硬的阴茎" : `a strapon you found in ${his} nightstand`} into ${his} 臀部。`);
					t.push(VCheck.Anal(agent, 2));
				} else if (agent.fetish === "boobs") {
					if (agent.nipples === "fuckable" && V.PC.dick > 0) {
						t.push(`你不耐烦地把${him}推回${his}的床上，跪在${him}上方，将坚硬的鸡巴滑入${his}柔软的乳房之间，好好利用${his}那可供操弄的乳头。`);
						seX(agent, "mammary", V.PC, "penetrative", 2);
					} else if (agent.boobs >= 400 && V.PC.dick > 0) {
						t.push(`迫不及待地，你将${him}推回${his}的床上，并跪在${him}上，滑动你坚硬的阴茎在${his}柔软的乳房之间。`);
						seX(agent, "mammary", V.PC, "penetrative", 2);
					} else if (V.PC.boobs >= 300) {
						t.push(`然而，在这个过程中，${he}发现${himself}被你的乳房严重分散了注意力，开始抚摸并亲吻它们。这标志着一个美好的夜晚的开始。`);
						SimpleSexAct.Player(agent, 2);
					} else {
						t.push(`${He} 短暂地走出去，随即带着两对巨大的假乳房回来，你们两个都要穿上。这标志着一个精彩而富有弹性的夜晚的开始`);
						SimpleSexAct.Player(agent, 2);
					}
				} else if (agent.fetish === "pregnancy") {
					if (V.PC.dick > 0 && (agent.vagina >= 0 || agent.mpreg === 1)) {
						t.push(`你不耐烦地把${him}推回床上，滑入${his}湿漉漉的屄里。${He}求你让${him}怀上孩子，整个晚上你数次灌满${him}。`);
						if (canImpreg(agent, V.PC, !fertKnown(agent)) && tryKnockMeUp(agent, 25, 2, V.PC)) {
							t.push(`<span class="pregnant">${He}已经怀孕了。</span>`);
						} else {
							t.push(`当然，你们俩都知道，你实际上不能让${him}怀孕${isFertile(agent, true) && fertKnown(agent) ? ` this week` : ``}, 但这样的幻想本身就很有趣。`);
						}
						if (agent.mpreg === 1) {
							t.push(VCheck.Anal(agent, 4));
						} else {
							t.push(VCheck.Vaginal(agent, 4));
						}
					} else if (canPenetrate(agent) && V.PC.vagina > 0) {
						t.push(`你不耐烦地把${him}推回床上，将${his}的鸡巴滑入你湿漉漉的屄里。${He}求你让${him}给你怀上孩子，整个晚上${he}数次灌满你。`);
						if (canImpreg(V.PC, agent) && tryKnockMeUp(V.PC, 25, 0, agent)) {
							t.push(`<span class="pregnant">你怀孕了。</span>`);
						} else {
							t.push(`当然，你们俩都知道，${he}实际上不可能让你怀孕${isFertile(V.PC, true) ? ` this week` : ``}, 但这样的幻想本身就很有趣。`);
						}
						seX(V.PC, "vaginal", agent, "penetrative", 4);
					} else if (V.PC.pregKnown === 1) {
						t.push(`不过，在过程中途，${he} 发现 ${himself} 被你炉子里的面包${V.PC.pregType > 1 ? "s" : ""}弄得心不在焉，并开始抚摸和亲吻你隆起的孕肚。这是一个美好夜晚的开端。`);
						SimpleSexAct.Player(agent, 2);
					} else {
						t.push(`${He} 稍微迈出一步，随即又带着`);
						if (agent.belly < 2000) {
							t.push(`一对供你们两人佩戴的假大孕肚。`);
						} else {
							t.push(`一个完全荒谬的超大孕肚供你佩戴。`);
						}
						t.push(`一个美妙但略显尴尬的夜晚就此开始。`);
						SimpleSexAct.Player(agent, 2);
					}
				} else if (agent.fetish === "dom") {
					t.push(`${He}很快就失去了耐心，把你推回${his}的床上`);
					if (V.PC.dick > 0) {
						t.push(`滑坐到你的硬鸡巴上。`);
						if (agent.vagina >= 0) {
							t.push(VCheck.Vaginal(agent, 2));
						} else {
							t.push(VCheck.Anal(agent, 2));
						}
					} else if (canPenetrate(agent) && (V.PC.vagina > 0 || V.PC.anus > 0)) {
						t.push(`mounts you.`);
						if (V.PC.vagina > 0) {
							seX(V.PC, "vaginal", agent, "penetrative");
						} else {
							seX(V.PC, "anal", agent, "penetrative");
						}
					} else if (agent.vagina >= 0) {
						t.push(`坐在你脸上；当然，让你舔 ${him} 不会那么容易。`);
						SimpleSexAct.Player(agent, 2);
					} else if (agent.dick > 0) {
						t.push(`把${his}的阴茎戳到你脸上；当然，让你吸${him}可没那么容易。`);
						SimpleSexAct.Player(agent, 2);
					} else {
						t.push(`将${his}的舌头滑入你的口中。`);
						SimpleSexAct.Player(agent, 2);
					}
					t.push(`${He}和你整晚都在嬉闹般地争夺主导权，你知道自己在管理${arcology.name}方面做出了极好的选择。`);
				} else if (agent.fetish === "sadist") {
					t.push(`不过${He}很快就失去了耐心，强行把你推回${his}的床上。${He}举起${his}的手，像是要打你，随后${he}才意识到${he}在做什么。${He}刻意收敛了${his}今晚施虐的倾向。`);
					SimpleSexAct.Player(agent, 2);
				} else if (agent.fetish === "masochist") {
					t.push(`你不耐烦了，也知道${he}有多喜欢被粗暴地摆弄，于是你把${him}甩回他的床上，粗暴地享用他。`);
					SimpleSexAct.Player(agent, 2);
				} else {
					t.push(`你按捺不住，把${him}拉到${his}的床上，向${him}表明你有多怀念能在${home.name}里随时享用${him}。`);
					SimpleSexAct.Player(agent, 2);
				}
				t.push(`玩了几个小时后，你们俩都精疲力尽地倒下，${agent.slaveName}亲昵地缠在你身侧。`);
			}
			t.push(`你休息了一个小时左右，然后和${BG ? BG.slaveName : "your drone escort"}一起返回${home.name}。`);
			App.Events.addParagraph(frag, t);

			return frag;
		}

		/** @returns {string|null} */
		function virginityWarning() {
			const virgins = [];
			if (agent && (agent.vagina === 0 || agent.anus === 0)) {
				virgins.push(agent.slaveName);
			}
			if (agentLover && (agentLover.vagina === 0 || agentLover.anus === 0)) {
				virgins.push(agentLover.slaveName);
			}
			if (virgins.length > 0) {
				return `此选项可能会夺走 ${toSentence(virgins)} 的童贞。`;
			}
			return null;
		}

		/** @returns {string[]} */
		function discipline() {
			t = [];
			t.push(`每个生态建筑都有其异见者；这是自由城市半无政府性质不可避免的结果之一。你有机会建立自己的<span class="reputation inc">声望</span>，同时帮助确保 ${agent ? `${agent.slaveName}'s` : `your indirect`} ${V.secExpEnabled ? `<span class="darkviolet">authority</span>` : `authority`} over ${arcology.name}, and it would be a shame to let it pass unheeded. You spend the rest of the day helping pass judgement, and even administer a few whippings and assfuckings yourself, just for good measure.`);
			repX(100, "event");
			if (V.secExpEnabled) {
				App.Mods.SecExp.authorityX(250);
			}
			return t;
		}

		/** @returns {string[]} */
		function club() {
			t = [];
			t.push(`虽然你并不缺愿意在以下地方伺候你的性奴： ${home.name}, 你大老远跑到 ${arcology.name} 而造访俱乐部听起来是个好主意。`);
			if (agent) {
				t.push(agent.slaveName);
				if (agentLover) {
					t.push(`and ${agentLover.slaveName} 陪伴你，你很感激，因为你很少在 ${home.name}.`);
				} else {
					t.push(`陪伴你，你很感激，因为你很少见到 ${him} in ${home.name}.`);
				}
			}
			const {slave: DJ} = generateMarketSlave("neighbor", V.arcologies.findIndex(a => a.direction === arcology.direction));
			const {heDJ, hisDJ} = getPronouns(DJ).appendSuffix("DJ");
			t.push(`The DJ, a talented ${V.seeRace ? DJ.race : ``} dancer with ${App.Desc.eyesColor(DJ)} who looks about ${num(DJ.visualAge)}, 放起一段欢快的节拍，你享受地跳了一小会儿舞，然后 ${heDJ} 走过来，请你使用 ${hisDJ} body. Your ensuing public display of vigor <span class="reputation inc">boosts your reputation</span> among the clubgoers.`);
			repX(150, "event");
			actX(V.PC, "penetrative");
			return t;
		}

		/** @returns {string[]} */
		function goHome() {
			t = [];
			t.push(`After a long day at ${arcology.name}, you`);
			if (BG) {
				t.push(`and ${BG.slaveName}`);
			}
			t.push(`head home to ${home.name} and your waiting stable of sex slaves. You're looking forward to a nice ${generalRefreshment()} 再来点口交为这个夜晚画上句号。`);
			return t;
		}
	}

	/**
	 * Get vidscreen shows based on a list of FSes
	 * @param {FC.FutureSociety[]} FSes
	 * @param {FC.ArcologyState} arc
	 * @returns {string[]} shows
	 */
	getShows(FSes, arc) {
		/** @type {Map<FC.FutureSociety, string>} */
		const showMap = new Map([
			["FSSupremacist", `talk shows supporting ${arc.FSSupremacistRace} supremacy`],
			["FSSubjugationist", `pseudoscientific programs explaining ${arc.FSSubjugationistRace} inferiority`],
			["FSIntellectualDependency", `为迟钝的奴隶制作的简单性爱节目`],
			["FSSlaveProfessionalism", `self-improvement shows for professional slaves`],
			["FSRepopulationFocus", `medical programs about pregnancy`],
			["FSRestart", `敦促自由公民加入社会精英的宣传`],
			["FSGenderFundamentalist", `pornography starring perfectly feminine girls`],
			["FSGenderRadicalist", `pornography starring girls with dicks`],
			["FSPaternalist", `教化奴隶的教育节目`],
			["FSDegradationist", `violent, nonconsensual pornography`],
			["FSBodyPurist", `sports programs featuring fit, healthy slaves`],
			["FSTransformationFetishist", `medical programs about surgical transformation`],
			["FSYouthPreferentialist", `pornography with young-looking slaves`],
			["FSMaturityPreferentialist", `MILF pornography`],
			["FSStatuesqueGlorification", `pornography starring very tall slaves`],
			["FSPetiteAdmiration", `面向矮小奴隶的产品电视购物广告`],
			["FSSlimnessEnthusiast", `programs featuring slim, lithe slaves`],
			["FSAssetExpansionist", `pornography starring slaves with huge assets`],
			["FSPastoralist", `advertisements for dairy products`],
			["FSPhysicalIdealist", `athletic competitions`],
			["FSHedonisticDecadence", `advertisements for spas and gourmet restaurants`],
			["FSChattelReligionist", `religious services for slaves`],
			["FSRomanRevivalist", `国家媒体公告与拉丁诗歌朗诵`],
			["FSNeoImperialist", `propaganda featuring the Imperial Knights`],
			["FSAztecRevivalist", `歌颂五太阳与人祭的节目`],
			["FSEgyptianRevivalist", `常有猫咪出镜的科学与文化节目`],
			["FSEdoRevivalist", `historical dramas set in Edo Japan`],
			["FSArabianRevivalist", `dramatic retellings of traditional Bedouin fables`],
			["FSChineseRevivalist", `ancient Chinese operas`],
			["FSAntebellumRevivalist", `period dramas glorifying the chivalrous South`],
			["FSNull", `documentaries from cultures around the world`],
			// NPC FSes too
			["FSIncestFetishist", `pornography featuring closely-related actors`],
			["FSCummunism", `以肌肉发达、下体硕大的奴隶为卖点的健身节目`],
		]);
		return FSes.map(fs => showMap.get(fs)).filter(show => !!show);
	}
};
