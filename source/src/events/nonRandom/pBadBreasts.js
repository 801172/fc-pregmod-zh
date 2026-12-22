App.Events.pBadBreasts = class pBadBreasts extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	actorPrerequisites() {
		return [[
			(s) => ["胸部注射", "强化胸部注射", "超级隆胸注射"].includes(s.drugs)
		]];
	}

	eventPrerequisites() {
		return [
			() => V.plot === 1,
			() => V.badB !== 1,
			() => App.Events.effectiveWeek() >= 52,
			() => V.seeHyperPreg === 1,
			() => V.seePreg !== 0,
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {He, him} = getPronouns(slave);

		cashX(500 * slaveCount(), "event");
		V.badB = 1;
		getSlaves().forEach(function(s) {
			if (["胸部注射", "超级隆胸注射", "强化胸部注射"].includes(s.drugs)) {
				healthDamage(s, Math.floor(Math.random() * 2 + 1));
			}
		});
		let r = [];
		r.push(`一天清晨，你听到其中一间浴室传来呕吐声。经查看，似乎是 ${slave.slaveName} 醒来时感到极度恶心。${He} 没有危险，但你还没来得及给 ${him} 做完检查，更多奴隶就踉跄着走了进来。你所有接受以胸部为重点的 A-HGH 的奴隶都染上了这种神秘病症，已经<span class="health dec">病倒了。</span>`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你不需要调查太久，就能发现其他奴隶主也报告了同样的事情。简单的侦探工作很快锁定了一个特定的毒品供应商，而没过多久，这家倒霉的制药公司便在公众的严厉谴责和更严厉的私人合同战争中被淹没。随着白天的推移，那些可怜的奴隶感觉越来越好，甚至看起来容光焕发、皮肤泛着光泽。然而，她们的乳房微微膨胀，腹部也逐渐隆起，明显地显示出问题的根源在于A-HGH生产线被生育剂污染了。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`该机构迅速支付 <span class="cash inc">一大笔赔偿金</span>，以补偿可能毁掉你的奴隶。然而，你仍要面对如何处理所有日益膨胀的肚子的问题。在这一周内，所有接受胸部注射的奴隶都表现出 <span class="pregnancy">早期怀孕，</span>甚至严重的怀孕症状，除了那些不育的奴隶。她们只是经历了臀部和臀部的增长。你不知道增强剂中到底含有多少生育剂，但你感觉如果放任不管，她们可能会成为问题！`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`这种情感上的痛苦不值得这么折腾`, keepPreg),
			new App.Events.Result(`要求进一步赔偿`, wantMoney),
			new App.Events.Result(`强制进行手术修复和补偿`, repair),
		]);

		return node;

		function keepPreg() {
			for (const slave of getSlaves().values()) {
				if (slave.drugs.includes("breast injections")) {
					const isIntense = slave.drugs.includes("intensive");
					const isHyper = slave.drugs.includes("hyper");
					if (canGetPregnant(slave) && slave.vagina !== 0) {
						slave.preg = 1;
						if (isIntense) {
							slave.pregType = random(15, 35);
						} else if (isHyper) {
							slave.pregType = random(20, 45);
						} else {
							slave.pregType = random(10, 25);
						}
						slave.pregWeek = 1;
						SetBellySize(slave);
						discoverPregnancy(slave, true);
					} else {
						slave.lactation = 1;
						slave.lactationDuration = 2;
						if (slave.geneMods.NCS === 0 && slave.hips < 1) {
							slave.hips++;
							if (isHyper) {
								slave.butt += 2;
							} else {
								slave.butt++;
							}
						}
						if (V.precociousPuberty === 1) {
							if (slave.pubertyXX === 0 && (slave.ovaries === 1 || slave.mpreg === 1)) {
								if (isIntense) {
									slave.pubertyAgeXX -= 1.5;
								} else if (isHyper) {
									slave.pubertyAgeXX -= 2;
								} else {
									slave.pubertyAgeXX--;
								}
								if (slave.geneMods.NCS === 1) {
									if (isIntense) {
										slave.pubertyAgeXX -= 0.75;
									} else if (isHyper) {
										slave.pubertyAgeXX -= 1;
									} else {
										slave.pubertyAgeXX -= 0.5;
									}
								}
							}
							if (slave.pubertyXY === 0 && slave.balls > 0) {
								if (isIntense) {
									slave.pubertyAgeXY += 1.5;
								} else if (isHyper) {
									slave.pubertyAgeXY += 2;
								} else {
									slave.pubertyAgeXY += 1;
								}
								// NCS reduces the male puberty slowing affects
								if (slave.geneMods.NCS === 1) {
									if (isIntense) {
										slave.pubertyAgeXY -= 0.75;
									} else if (isHyper) {
										slave.pubertyAgeXY -= 1;
									} else {
										slave.pubertyAgeXY -= 0.5;
									}
								}
							}
						}
						if (slave.geneMods.NCS === 0) {
							slave.boobs += 300;
						} else {
							slave.boobs += 150;
						}
					}
				}
			}
			return `由于让所有受影响的奴隶堕胎会给你造成严重损失，你决定让她们保留妊娠。你希望自己已经为将要生育的所有孩子做好了准备。那些无法怀孕的<span class="change positive">胸部、髋部和臀部都增大了一些，</span>并且<span class="change positive">开始泌乳。</span>`;
		}

		function wantMoney() {
			cashX(2000 * slaveCount(), "event");
			return `你动用所有可用的合同救济手段，加入那群奴隶主，一起狠狠地殴打那个倒霉的制造商。当然，攻击者这么多，他们之间的内斗与对抗，甚至比对那无助敌人的冲突还要激烈，因为每个人都清楚，这家企业会在所有人拿到钱之前就破产。尽管如此，你<span class="cash inc">大约将从这场局面中赚到的钱翻了一倍</span>，足够应付那些怀孕的麻烦，包括那些不断膨胀的腹部、黏腻的分泌物、以及伴随着每一次阵痛而来的血腥与痛苦。`;
		}

		function repair() {
			for (const s of getSlaves().values()) {
				if (canGetPregnant(s)) {
					if (s.drugs === "breast injections") {
						if (s.geneMods.NCS > 0) {
							s.boobs += Math.floor(Math.random() * 10 + 1) * 50;
						} else {
							s.boobs += Math.floor(Math.random() * 10 + 1) * 100;
						}
					} else if (s.drugs === "intensive breast injections") {
						if (s.geneMods.NCS > 0) {
							s.boobs += Math.floor(Math.random() * 10 + 1) * 100;
						} else {
							s.boobs += Math.floor(Math.random() * 10 + 1) * 150;
						}
					} else if (s.drugs === "hyper breast injections") {
						if (s.geneMods.NCS > 0) {
							s.boobs += Math.floor(Math.random() * 10 + 1) * 200;
						} else {
							s.boobs += Math.floor(Math.random() * 10 + 1) * 300;
						}
					}
				}
			}

			return `不幸的制造商最终破产了。然而，你成功地在他们破产之前迫使对怀孕情况进行外科矫正。作为额外的补偿，他们同意自然地增强你那些受苦的奴隶的胸部，因为他们深知大多数买家对被怀孕的奴隶不感兴趣。由经理承担费用，你的奴隶们经过一流外科医生的治疗，摆脱了怀孕问题，并且拥有了<span class="change positive">更大的胸部。</span>`;
		}
	}
};
