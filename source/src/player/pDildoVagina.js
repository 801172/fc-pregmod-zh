App.UI.pDildoVagina = function() {
	const r = new SpacedTextAccumulator();

	r.push(`虽然还早，但你已经让 ${V.assistant.name} 清空了早晨的安排，为这个特别的活动让路。你决定你值得拥有许多奴隶定期享有的东西：是时候让你那紧绷、湿润的、处女的阴道，被粗暴地填满、被狠狠地抽插，体验前所未有的快感与屈辱了。`);
	r.toParagraph();

	const {
		He = '', his = '', he = '', him = ''
	} = S.Concubine ? getPronouns(S.Concubine) : {};

	if (S.Concubine) {
		r.push(`你命令 `, contextualIntro(V.PC, S.Concubine, true), `要给你带来一个新丁丁，这是专门为这次体验制作的；它仿照你曾经使用过的一个，你深知它能给最紧的玩具带来极大的快感。${He}已经察觉到有些不对劲——毕竟，你可不是无缘无故清空日程的——但现在，从${his} ${canSee(S.Concubine) ? 'eyes' : 'face'}的表现来看，${he}特别好奇你打算用这个特别的丁丁做些什么。`);
		r.push(`几分钟后，${he}手里拿着一个柔软的阳具状物体回来了。`);
	} else {
		r.push(`你打开一个你放在床头一段时间的盒子。里面是一个新的 dildo，它模仿的是你从经验中知道能给最紧的玩具带来极大快感的那一个。`);
	}
	r.push(`这绝不是你拥有的最大的性玩具，但当你想象它进入你紧绷的洞穴时，它突然显得非常宽大。它由最优质的材料精心制作而成，而当你${S.Concubine ?`take it from ${him} and` : ``} 仔细端详它，一阵期待的悸动流遍你的全身。`);
	r.toParagraph();

	r.push(`就是现在：你的第一次。`);
	r.toParagraph();

	r.push(`${S.Concubine ? `${S.Concubine.slaveName} watches as you` : `你`} 走近主卧套房一面墙上安装的全身镜。`);
	r.push(`你扯掉身上的床单，一丝不挂地站在镜子前，凝视着自己身体的${(V.PC.boobs > 300) || (V.PC.butt > 1) ? 'flawless curves' : (V.PC.title === 0 ? 'girlish slenderness' : 'masculine form')}，那完美无瑕的曲线在灯光下泛着光泽。接着，你缓缓坐下，双腿张开，将那处尚未被玷污的私密之地完全暴露在眼前，湿润的褶皱微微张开，仿佛在等待着某种亵渎。你的心脏狂跳不止，血液涌向下体，但你的思绪却异常清醒，全神贯注于即将展开的残酷仪式。`);
	r.toParagraph();

	r.push(`慢慢地，你将 dildo 对准入口，感受到它光滑的表面挑逗着你敏感的褶皱。你有意识地移动，引导它进入体内，感受到它刺穿处女膜时的热度和紧绷感。这种感觉很强烈，但你坚持了下来，决心为自己赢得这一里程碑。当 dildo 的头部完全进入你的深处时，你发出一声满足的轻叹。你做到了：你<span class="virginity loss">破处了你的处女阴蒂.</span>`);
	r.toParagraph();

	r.push(`现在你感觉更加自信了，开始将玩偶插入和抽出自己的身体，探索你新发现的深处。起初动作缓慢而谨慎，但很快你找到了一种感觉良好的节奏，让自己沉醉于身体中涌动的感官体验中。`);
	r.toParagraph();

	r.push(`再次抬头看向自己的倒影，你看到脸上明显出现了兴奋的迹象：泛红的脸颊、微张的嘴唇，以及充满兴奋的眼睛。你继续加快速度，用力地将玩偶插入和抽出，被释放的渴望所驱使。`);
	r.toParagraph();

	r.push(`然后，你感受到了：一股从你核心爆发的愉悦波，扩散到你的全身。你的整个身体因喜悦而颤抖，你感受到熟悉的高潮感觉席卷全身。这是你所能期望的一切，甚至更多，你不禁为自己感到一丝自豪。`);
	r.toParagraph();

	if (S.Concubine) {
		r.push(`当你平复呼吸时，${S.Concubine.slaveName}恭敬地向你走来，${his} ${canSee(S.Concubine) ? 'eyes' : 'face'}中充满了钦佩。${He}表达了${his}真诚的喜悦，而你不禁注意到，那里似乎也带着一丝欲望。`);
		r.toParagraph();
		r.push(`带着满意的微笑，你打发走了${him}，知道今天标志着人生的转折点。`);
	} else {
		r.push(`当你喘过气来，你意识到你的旅程才刚刚开始。`);
	}
	r.push(`从现在起，你将体验生活所能提供的一切乐趣。当你躺在奢华的床上，你期待着前方诸多冒险。`);
	r.toParagraph();

	V.PC.vagina = 1;

	return r.container();
};
