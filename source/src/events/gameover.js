// cSpell:ignore unhealable

/** If the player loses the game during an event or similar story passage,
 * and you want to leave the already-rendered text from that passage up,
 * just call this function and don't provide any other interaction.
 * If they lose by clicking a link or during an interactive passage and you
 * want a convenient passage transition, use the "Gameover" passage instead.
 * @param {ParentNode} node
 */
App.Events.LocalGameOver = function(node) {
	V.ui = "start";
	App.Utils.scheduleSidebarRefresh();

	App.UI.DOM.appendNewElement("p", node, "游戏结束", "bold");
};

App.Events.Gameover = function() {
	const node = new DocumentFragment();
	let r = [];

	// if we lost the game during endweek, hide the animation
	App.UI.EndWeekAnim.end();

	switch (V.temp.gameover) {
		case "idiot ball": {
			const {
				His,
				he, his, him
			} = getPronouns(S.Bodyguard);
			r.push(`你迅速行动以应对 ${S.Bodyguard.slaveName}一记耳光打在脸上。你瞬间意识到自己的愚蠢程度，因为 ${his}战斗训练开始发挥作用：在 ${he} realizes what ${he}行动之前， ${he}已经拔出${his} 剑刃挡住了你的拍打（并顺便在这么做时移开了你的手），并在回击时将剑刺进了你的胸膛。 ${His} 忠诚回归到 ${him} as ${his} 战斗本能消退。当你逐渐消失时，你看到 ${his} eyes cloud with terrible, unhealable guilt; in one sure movement, ${he} draws ${his} 武器，将它调到半自动模式，抵在 ${his} 下巴下面，然后扣动了一次扳机。`);
			break;
		}
		case "debt":
			r.push(`你欠下的债务已经如此之多，以至于另一个奴隶主可以轻而易举地买下你的债务、要求立即偿还，并将你变为奴隶。你余生的故事或许值得讲述，但只能在别处讲述了。`);
			V.slavePC = App.Entity.HumanState.enslavePC();
			break;
		case "birth complications":
			r.push(`你一次又一次地向下用力。随着你愈发疲惫，却丝毫没有接近分娩，你发出了一声微弱的呼救。`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你的一些奴隶急忙赶来帮你，但他们不知道该怎么办；他们无助地看着你慢慢消逝。如果当时你身边有人可以依靠，也许这一切本可以避免。最后，医护人员在${V.assistant.name}的命令下赶到，但已经太迟了，无论救你还是救你的${(V.PC.pregType > 1) ? "children" : "child"}。`);
			break;
		case "ownership":
			r.push(`既然你不再拥有一座生态建筑的控股权，你在自由城市中拥有影响力和权势的时代已经结束。你依然富有，而你人生中值得讲述的部分之后的生活，并没有什么可遗憾的。等待着你的，是充满颓靡享乐的退休生活。`);
			break;
		case "sisters":
			r.push(`在很久以来第一次，你感到需要表达回应，告诉嬷嬷你将加入他们。她似乎理解了，用一种出人意料的亲密姿态牵起你的手，带你走向狂欢。她告诉你她爱你，而所有她的姐妹们也纷纷重复着这句话。在短暂的惊讶之后，你也告诉她们你爱她们，女性的手伸向你，将你拉入她们的共融之中。一个年轻的双性人吸吮着你的阴茎，然后又将你自己的精液从口中喂给你。一个年长的双性人拥有巨大的阴茎，她取代了前者，与你亲吻，同时她将阴茎插入你的阴道。当她完成后，她将你的勃起插入她自己的女性生殖器，骑在你身上，而一个更年轻的双性人则在你的胸部插入阴茎。你有一只空闲的手，有人将一个巨大的柔软乳房按在上面，你欣然地为她按摩。嬷嬷的阴道突然变得紧绷，因为另一个双性人从后面插入了她，然后又变得松弛，因为阴茎被取出并插入你的肛门。当她在你体内射精时，她抽出来，她的阴茎被一个贪婪的嘴巴和舌头取代，而主人是谁你无法看到。年长的双性人将她的阴茎头压入一个年轻姐妹的口中并达到高潮，然后滑到你下面，让你可以取而代之，成为主导者。一个双性人低声说她想离你更近，于是将她的阴茎插入嬷嬷的阴道，与你的并排，同时她将脸埋在你的乳房之间。`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你指定的继任者来到你原来的办公室，发现${V.assistant.name}已经准备好帮助他们接管这座摩天大楼。你大部分的资产已经被清算，用来为${V.arcologies[0].name}的姐妹们建立一笔巨大的基金。她们将永远不需要再卖掉自己的任何一个姐妹，而且可以负担得起她们想要的所有先进药物和手术。从最年长的嬷嬷到她们最年轻的姐妹，她们都不必担心任何事情，除了性。`);
			break;
		case "major battle defeat":
			if (V.SecExp.war.attacker.type === "raiders") {
				r.push(`当掠夺者部落突破战线进入生态建筑区时，一切陷入混乱。你的公民遭到强奸，你的奴隶被抓走并受虐待，你的顶层公寓被烧毁。`);
				r.push(`至于你，你很快被抓住，带到军阀本人面前。他带着满意的微笑，把手枪对准你的额头，扣动了扳机。`);
			} else if (V.SecExp.war.attacker.type === "old world") {
				r.push(`当那望不到头的旧世界傀儡纵队突破战线进入生态建筑区时，一切陷入混乱。财产被没收，财富被抢走，并在获胜的士兵之间瓜分。`);
				r.push(`你被剥夺了一切所有物，被丢在你曾经辉煌的生态建筑的一个角落里腐烂。`);
			} else if (V.SecExp.war.attacker.type === "freedom fighters") {
				r.push(`当自由战士的军队入侵生态建筑区时，一切陷入混乱。他们正义的怒火焚毁了你所珍视的一切，而生态建筑区的街道被主人们的鲜血染红。`);
				r.push(`你被保留了一个特殊的死亡方式：你被钉在生态建筑入口前，你的尸体成为你昔日遗产的严酷警示。`);
			} else if (V.SecExp.war.attacker.type === "free city") {
				r.push(`当雇佣兵突破战线进入生态建筑区时，一切陷入混乱。各个区域被逐一洗劫，系统而彻底。当他们闯入顶层公寓时，迅速将你抓住并送往雇主那里，作为成功的证明。`);
				r.push(`你的个人故事或许还会继续，但其中值得重温的部分现已结束。`);
			}
			break;
		case "Rebellion defeat":
			r.push(`当愤怒的 ${V.SecExp.war.type.toLowerCase().replace(" rebellion", "")} 人群入侵你的顶层公寓时，你只剩下几秒宝贵的时间来决定自己的命运。你最后一次拥抱你忠实的左轮手枪，就在叛军破门而入的瞬间，你扣动了扳机。`);
			r.push(`你的故事已经走到尽头，你的生态建筑如今落入了任何能控制今日胆敢造反的鼠辈的人手中。`);
			break;
		case "Idiot Ball 2 The Dumbassening":
		case "Idiot Ball 3 Totally Not Idiot Ball 2 Again":
			r.push(`当你离开顶层公寓进行日常巡视时，你立刻被`);
			if (V.arcologyUpgrade.drones === 1) {
				r.push(`被最近的无人机电击了。`);
			} else {
				r.push(`狠狠地撞在了墙上。`);
			}
			r.push(`当你醒来时，这消息如卡车般迎面撞来；你愚蠢地通过法令将你的${V.PC.race}屁股奴役了，你愚蠢地宣布所有${(V.temp.gameover === "Idiot Ball 2 The Dumbassening") ? `非${V.arcologies[0].FSSupremacistRace}` : V.arcologies[0].FSSubjugationistRace}${(V.PC.race !== "mixed race") ? "s" : " individuals"} 奴隶，而既然你现在也是奴隶，就没有权力撤销这项政策。你余下岁月的故事或许值得一说，正如你那传奇般的失误，但必须在别处讲述。`);
			if (V.temp.gameover === "Idiot Ball 2 The Dumbassening") {
				V.slavePC = App.Entity.HumanState.enslavePC({badEnding: "notSupreme"});
			} else {
				V.slavePC = App.Entity.HumanState.enslavePC({badEnding: "subjugated"});
			}
			break;
		case "starving citizens":
			r.push(`你曾向公民承诺你会让他们吃饱，而你也一直信守了这个承诺 – 直到如今，事情发生了变化。你的食物储备已经耗尽，你没有足够的钱购买足够的食物来养活其余饥饿的摩天大楼居民。绝望并面临饥荒，你曾经忠诚的子民走上街头，最终找到了你的公寓楼.${V.arcologyUpgrade.drones ? ` 你的无人机只能暂时抵挡他们，随后他们庞大的人数便淹没了你的防线。` : ``} 你试图安抚人群的努力失败了，当你被人群抓住并从最近的窗户扔出去时，你不由得希望自己当初有机会时就该逃跑。`);
			break;
		case "loanshark":
			r.push(`你与一个放高利贷的人签了合同，由于你没能还清债务，他现在从技术上讲已经拥有了你。 – 这个男人打算如何处置一位前生态建筑群主人，还有待观察。`);
			V.slavePC = App.Entity.HumanState.enslavePC();
			break;
		case "no slaves":
			r.push(`由于你没有奴隶，自由城市社会不再视你为一等公民。你个人的故事或许还会继续，但其中值得讲述的部分已经结束了。`);
			break;
		default:
			r.push (`游戏结束`);
			console.error(`未处理的 V.temp.gameover 值 '${V.temp.gameover}'`);
	}
	App.Events.addParagraph(node, r);
	App.Events.LocalGameOver(node);
	return node;
};
