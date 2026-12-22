App.Events.PRaidResult = class PRaidResult extends App.Events.BaseEvent {
	execute(node) {
		let r = [];

		V.nextButton = "Continue";

		App.Events.addParagraph(node, [`当你的垂直起降飞行器载着你和你的雇佣兵飞向一个适合对难民群进行快速突袭的区域时，传感器开始揭示出实际上难民群的数量远比你原先怀疑的多。这架单独的飞行器所搭载的雇佣兵人数不足以同时攻击多个群体，也没有足够的货运容量在难民分散之前将超过一个群体带回生态建筑。你的雇佣兵指挥官根据你的指示做出了选择。`]);

		App.Events.addParagraph(node, [`在难民主力前方，有一小群人携带着武器，快速而有序地行进。更靠后的地方，有一大群人脱离了主力，很容易被孤立。最后，似乎有一群生病和受伤的难民聚集在一顶帐篷周围，那里肯定有某种医疗救助。`]);

		const newSlaves = [];
		if (this.params.raidTarget === 1) {
			r.push(`根据命令针对抵抗力量，你的雇佣兵瞄准了领头的那群人。他们甚至设法向盘旋在他们上空的VTOL飞行器开火，后者正在向他们投下雇佣兵并使用非致命武器，但当然很快就被击败了。你分到的是两名身体状况良好的奴隶，他们证明自己是之前对弧形建筑发动的失败攻击的幸存者。雇佣兵在进行数据搜索后发现，他们分到的囚犯中有一人曾是反自由城市运动中的一个小领袖。在通过无线电进行了一番快速商议后，雇佣兵决定在这里进行一场简短的处决对这个可怜虫来说太快了，于是将他们的战利品带回弧形建筑进行更彻底的惩罚——包括将他绑在冰冷的铁架上，用皮鞭抽打至皮开肉绽，再用铁钩刺入他的私处，让他在极度痛苦中哀嚎求饶。在成功突袭和捕获这个公敌之间，<span class="green">市民们对你非常钦佩。</span>`);
			repX(2500, "event");
			for (let prr = 0; prr < 3; prr++) {
				if (V.seeDicks > 0) {
					const slave = GenerateNewSlave("XY");
					slave.origin = "$He是一名被奴役的难民，曾参与那场对你生态建筑的失败袭击。";
					newSlaves.push(slave);
				} else {
					const slave = GenerateNewSlave("XX");
					slave.origin = "$He是一名被奴役的难民，曾参与那场对你生态建筑的失败袭击。";
					newSlaves.push(slave);
				}
			}
		} else if (this.params.raidTarget === 2) {
			r.push(`接到以平民为目标的命令后，你的雇佣兵朝那支孤立的人群走去。当垂直起降机下降、绕着那一大群难民盘旋时，很明显甚至不需要动用非致命弹药。少数难民痛苦地扑倒在地，但大多数人只是陷入无助的僵滞状态。他们一动不动地站着，任由自己被搜查、标记，然后像他们本身就是可悲的人类垃圾一样被装上垂直起降机。这次成功的突袭<span class="green">成了自由城的热门话题。</span>`);
			repX(1000, "event");
			for (let prr = 0; prr < 4; prr++) {
				const slave = GenerateNewSlave();
				slave.origin = "$He 是一名被奴役的难民。";
				newSlaves.push(slave);
			}
		} else {
			const {
				heU, hisU, himU
			} = getNonlocalPronouns(V.seeDicks === 100 ? 100 : 0).appendSuffix("U"); /* nurse gender is female unless seeDicks is 100 */
			r.push(`奉命以尽可能多的人为目标，你的雇佣兵们前往伤病者所在之处。随着垂直起降飞行器降落，很明显大多数伤都是战斗造成的，几乎可以肯定是在${V.arcologies[0].name}的败仗中留下的。帐篷里果然只有一名忙得焦头烂额的护士，几乎没有医疗用品，而且已经到了${hisU}山穷水尽的地步。当${heU}看到雇佣兵们掀开帐篷门帘闯进来时，${heU}发出一声夹杂着挫败与解脱的叹息，一言不发地伸出${hisU}手腕。作为回报，雇佣兵们把其他奴隶中更大的一份分给你，以换取${himU}：他们私下告诉你，${heU}对他们来说既会是医疗上的助力，也会是平日的消遣。这次成功的突袭<span class="green">成了自由城的谈资。</span>`);
			App.Events.queueEvent(1, new App.Events.PSlaveMedic());
			repX(1000, "event");
			for (let prr = 0; prr < 5; prr++) {
				const slave = GenerateNewSlave();
				slave.origin = "$He 是一名被奴役的难民，在你生态建筑遭遇的失败袭击中受了伤。";
				setHealth(slave, jsRandom(-50, 40), normalRandInt(20, 3), normalRandInt(15, 3), Math.max(normalRandInt(0, 1), 0), jsRandom(40, 80));
				newSlaves.push(slave);
			}
		}
		App.Events.addParagraph(node, r);

		const choices = [];
		choices.push(new App.Events.Result(`立即出售你的囚犯`, sell));
		choices.push(new App.Events.Result(`把你的囚犯交给在最近入侵中受伤的公民`, give));
		choices.push(new App.Events.Result(`奴役所有难民`, enslave));
		App.Events.addResponses(node, choices);

		function sell() {
			for (const slave of newSlaves) {
				cashX(slaveCost(slave), "slaveTransfer");
			}
			return `囚犯被出售。`;
		}

		function give() {
			for (const slave of newSlaves) {
				const cost = slaveCost(slave);
				repX(Math.trunc(cost / 10), "event");
			}
			return `囚犯<span class="reputation inc">已被送走。</span>`;
		}

		function enslave() {
			for (const slave of newSlaves) {
				newSlave(slave);
			}
			return `你干脆把所有难民都亲自奴役了。如果你没有插手，他们的处境会更糟。`;
		}
	}
};
