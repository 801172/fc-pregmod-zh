// cSpell:ignore SensaTech

/**
 * @file channel-00-news.js - FCTV Channel 0: News
 *
 * News channel featuring FCNN (Free Cities News Network) content.
 * Hosted by Kirk McMahon and Jules (Anchor Slave).
 */

App.Data.FCTV.channels.set(0, {
	tags: {},
	loop: true,
	intro: `官方名称是FCNN直播频道，而你已经开始看一段新闻节目的中间部分。`,
	episode: [
		{
			slaves: [
				App.Data.FCTV.actors.kirk,
				App.Data.FCTV.actors.jules
			],
			get text() {
				const r = [];
				r.push(`<p>这个节目由中年记者基尔克·麦克马洪主持，他身边是备受欢迎的"主播奴隶"朱尔斯。她身材不错，唯一遮住她丰满乳房的东西是一对FCNN的乳贴。她戴着一条精致的皮革项圈；项圈正面悬挂着一个大型的金色装饰物，似乎是船锚与麦克风的结合图案。两人似乎正在讨论现实秀奴隶斯卢蒂最近的行为和惩罚。</p>`);
				r.push(`<p>朱尔斯似乎对这个话题非常热情，她说话时生动的表情让她的胸部四处晃动。"不管那个妓女觉得自己有多出名或多有价值，她的行为在很多方面都是错误的。这让我们这些好奴隶看起来都很差。如果问我，她的主人选择的惩罚正好适合这个爱出风头的婊子！"</p>`);
				r.push(`<p>Kirk 的脸看起来比一点点惊讶，但你无法确定这是否是演技。"我不会反对她说她应该受到惩罚……但把她用服从项圈和喂食系统锁在时代广场的中间，公开供人使用？像曼哈顿这样的贫民窟，她永远`);
				if (V.seeExtreme === 0) {
					r.push(`<i>enjoy</i>`);
				} else {
					r.push(`survive`);
				}
				r.push(`10天刑期！”</p>`);
				r.push(`<p>朱尔斯微笑道：“完全正确，麦克马洪主人，她将会`);
				if (V.seeExtreme === 0) {
					r.push(`<i>拥抱她直到她露出笑容</i>。`);
				} else {
					r.push(`fucked to death.`);
				}
				r.push(`她在旧世界宝贵的名气会让当地人一路排到新新泽西，等着轮到他们。我绝不会质疑她主人的决定，但如果是我的话，我会在刑期期间给她灌满治疗剂和兴奋剂。那样，她就不会`);
				if (V.seeExtreme === 0) {
					r.push(`<i>smile</i>`);
				} else {
					r.push(`die or pass out`);
				}
				r.push(`太快了。我觉得她的主人在她那样在直播中辱骂他之后已经算宽容了。"</p>`);
				return r.join(" ");
			},
		},
		{
			slaves: [
				App.Data.FCTV.actors.red,
			],
			get text() {
				const r = [];
				r.push(`<p>节目中正在播放一段拍摄拙劣的视频，画面里一名留着火红色短发的女人正愤怒地朝一个身材高大却显得局促不安的男人大喊大叫。底部的标题文字写着：<b>“解放门：解放运动内幕曝光”</b> 视频继续播放，展示出更多这个愤怒女人的画面。她个子矮小，穿着一件被汗水浸透的背心，腋下浓密的毛发格外显眼。从目前的音频听来，她似乎是想让那个高大的男人保持`);
				if (V.seeExtreme === 0) {
					r.push(`<i>抱着他们的俘虏直到她们微笑</i>，`);
				} else {
					r.push(`折磨俘虏直到他们死去`,);
				}
				r.push(`……说这必须对镜头有说服力。男子说他不想对孩子做那种事，但女子大声呵斥他，说他们不过是移民男性的崽子，然后开始胡扯什么父权制和奴隶制。视频似乎是用小型手持设备拍摄的，镜头平移后露出了一群严重……`);
				if (V.seeExtreme === 0) {
					r.push(`<i>hugged</i>`);
				} else {
					r.push(`beaten`);
				}
				r.push(`戴着明显像S & M道具的奴隶锁链的孩子。愤怒女人的抱怨仍在背景中继续，但突然停止，取而代之的是一个喊叫：<i>"离被试者远点，你最好别他妈的在拍摄任何东西..."</i>，然后视频中断了。</p>`);
				r.push(`<p>画面切回到两位新闻主播，一位留着胡子、黑发的男子和一位上了年纪的染金发女子。</p>`);
				r.push(`<p>染金发的女人对观众说道：“你们中有些人可能认出了视频里的女人是‘愤怒红’，著名的女性至上主义者，旧世界解放运动的领军人物。你们看到的视频是在‘解放之门’黑客活动攻击中与该运动无数其他媒体文件和文档一同泄露的。这段特定视频已经过计算机分析确认，是该运动最新一部关于奴隶制恐怖之处的纪录片的幕后花絮。”</p>`);
				r.push(`<p>那个留胡子的男人意味深长地看向镜头。“任何稍微了解自由城奴隶制的人都知道那部纪录片纯属胡说八道，但我们不知道的是，那些激进分子为了让我们所有人颜面扫地，究竟愿意走到多远。”</p>`);
				return r.join(" ");
			},
		},
		{get slaves() {
			const array = [App.Data.FCTV.actors.kirk];
			const slave = App.Data.FCTV.actors.jules;
			slave.vaginalAccessory = "large dildo";
			array.push(slave);
			return array;
		},
		get text() {
			const r = [];
			r.push(`<p>这段似乎更像是一段对话。两位主持人坐在同一张沙发上。Samuel Klein，一个有着深金色头发和迷人微笑的英俊男子，似乎被他的搭档所掩盖。受欢迎的奴隶主播Jules可能只是看起来像另一个美丽的面孔和身材，但正是她敏锐的机智和坚定的倡导精神让她成名。她戴着惯常的奴隶主播项圈，丰满的天然乳房只被标准的FCNN乳贴遮盖，让那挺拔的肌肤自由地摇曳。在这档节目中，她的下半身被展示出来；通常会被桌子遮挡。她窄小的内裤是深红色的，与她栗色的头发相配，展露出她宽广的臀部和修长的双腿。</p>`);
			r.push(`<p>镜头切回两位气度不凡的先生，其中一人被屏幕标注为医学研究员。`);
			if (V.PC.skill.medicine === 100) {
				r.push(`你隐约认得他们两人，是在学医时认识的。`);
			}
			r.push(`</p><p>其中一人继续对话，显然是在回答一个问题。 "没错，我们的研究结果证实了大家早已怀疑的事情，但如今背后有着无可争辩的大量证据。" The other nods and continues, "我们的荟萃分析考察了二十多年的数据，以及近 6,000 independent studies. We can safely say that free city slaves are healthier than the average person living anywhere in the old world. While a few of the wealthiest countries of the old world may surpass one or two areas, our slaves have better nutrition, standard of living, are more psychologically stable, have longer lives, and are happier on average as well." The first gentleman interjects, "我们甚至发现了强有力的证据，表明给予性奴的更高性节奏和刺激性欲的训练大大有助于延长其寿命; 她们的寿命甚至比普通奴隶更长，甚至看起来比实际年龄更年轻。"</p>`);
			r.push(`<p>镜头切换回两位主持人，显示兴奋的 Jules 正在抬起并弹动她的乳房。"自从她们停止生长以来，它们几乎没有下垂，现在我知道为什么了！"</p>`);
			r.push(`<p>当AnchorSlave继续挤压时，其中一名研究人员在镜头外回答："没错，这确实非常惊人。说实话，我们一开始并不相信，但证据让这一切难以忽视。" Jules开始朝后台区域看去，试图向某人示意，而另一名研究人员继续说道："另外，除非你进行高强度的有氧运动，否则不要穿内衣。自20世纪中期以来，我们就知道穿内衣会导致乳房下垂；内衣对乳房的破坏力是`);
			if (V.seePreg === 0) {
				r.push(`<i>friendly</i>`);
			} else {
				r.push(`postpartum`);
			}
			r.push(`特别是女性，并促进乳腺癌……尽管无数长期的研究已经证明了这一点，但旧世界仍然坚持强迫女性穿着……"</p>`);
			r.push(`<p>看起来朱尔斯终于得到了她一直在寻找的批准，因为她立刻把手伸到腿间，让研究员分心地忘记了自己正在说什么。显然她穿的内裤是那种带有假阴茎的款式，当她把手拿开时，你能看到内裤正面有一个明显的绿色指示灯在闪烁。朱尔斯脸颊泛起可爱的红晕，随后道歉并催促两位研究员继续。</p>`);
			return r.join(" ");
		},},
	]
});
