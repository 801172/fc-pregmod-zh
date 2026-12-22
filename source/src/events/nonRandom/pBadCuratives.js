App.Events.pBadCuratives = class pBadCuratives extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	actorPrerequisites() {
		return [[
			(s) => { return s.curatives > 1 || s.inflationType === "curative"; }
		]];
	}

	eventPrerequisites() {
		return [
			() => V.plot === 1,
			() => V.badC !== 1,
			() => App.Events.effectiveWeek() >= 14
		];
	}

	execute(node) {
		const [slave] = this.actors.map(a => getSlave(a));
		const {He, him} = getPronouns(slave);

		cashX(500 * slaveCount(), "event");
		V.badC = 1;
		let r = [];
		r.push(`一天清晨，你听到其中一间浴室传来阵发性干呕声。经查看，似乎是 ${slave.slaveName} 醒来时感到极度恶心。${He} 没有危险，但你还没来得及给 ${him} 做完检查，更多奴隶就踉跄着走了进来。你所有服用治疗药物的奴隶都染上了这种神秘病症，已经<span class="health dec">病倒了。</span>`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`你不需要花费太多时间调查，就能发现其他奴隶主也报告了同样的情况。简单的侦探工作很快就锁定了一个特定的毒品供应商作为幕后黑手，没过多久，这家倒霉的制药公司就在公众的猛烈抨击和更加血腥的私人合同战争中被彻底淹没。随着白天的推移，那些悲惨的奴隶们感觉稍微好了一些，但他们的乳房却开始传来阵阵刺痛和灼烧感，仿佛有某种腐蚀性的液体在其中缓慢渗透。很明显，问题出在治愈生产线被A-HGH生产反应物污染了——那些黏稠、泛着诡异蓝光的液体，正从他们的乳头中缓缓渗出，混合着汗水和泪水，滴落在冰冷的地板上，发出令人作呕的滴答声。`);
		App.Events.addParagraph(node, r);
		r = [];
		r.push(`公司迅速就奴隶健康受到的轻微损害支付了<span class="cash inc">合理赔偿</span>。然而，乳房的问题仍留给你来处理。在这一周里，所有接受治疗剂的奴隶都至少出现了一些<span class="change positive">乳房增大</span>，有些还增大了几个罩杯。${(V.boughtItem.toys.medicalEnema === 1) ? ` Those with bellies full of curative mixture, on the other hand, have not stopped growing yet and won'直到他们've completely absorb their load. They will likely end up <span class="改变积极">sporting enormous tits</span> by the end of this.` : ``}`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`自由的乳房增长是可以接受的`, freeGrowth),
			new App.Events.Result(`要求进一步赔偿`, wantMoney),
			new App.Events.Result(`强制进行手术修复`, repair),
		]);

		return node;

		function freeGrowth() {
			for (const s of getSlaves().values()) {
				if (s.curatives > 1) {
					if (s.geneMods.NCS > 0) {
						s.boobs += Math.floor(Math.random() * 10 + 1) * 50;
					} else {
						s.boobs += Math.floor(Math.random() * 10 + 1) * 100;
					}
				}
				if (s.inflationType === "curative") {
					if (s.geneMods.NCS > 0) {
						s.boobs += Math.floor(Math.random() * 10 + 1) * 150 * s.inflation;
					} else {
						s.boobs += Math.floor(Math.random() * 10 + 1) * 300 * s.inflation;
					}
				}
				if (s.geneticQuirks.macromastia === 3) {
					s.geneticQuirks.macromastia = 2;
				}
				if (s.geneticQuirks.gigantomastia === 3) {
					s.geneticQuirks.gigantomastia = 2;
				}
			}
			return `由于你对乳房的膨胀并不反感，你接受了健康补偿，甚至暗中打听，试图找出这种效果是否可以被复制。不幸的是，似乎这次的成功更多是靠运气，而非稳定的过程。这个方法无法被安全地推广到市场。`;
		}

		function wantMoney() {
			cashX(500 * slaveCount(), "event");
			return `你动用了一切可用的合同补救手段，加入了那群奴隶主，对那个倒霉的制造商群起而攻之。当然，由于攻击者如此之多，他们彼此之间的内斗与对无助敌人的冲突一样激烈，因为人人都知道，还没等所有人拿到钱，这家企业就会破产。尽管如此，你<span class="cash inc">大约翻倍</span>了从这一局面中赚到的钱。`;
		}

		function repair() {
			return `不幸的制造商最终破产了。然而，你设法在他们破产之前强迫他们进行乳房扩张手术的修复。在经理的费用下，你的奴隶们通过一流外科医生的治疗，被缩小到原来的尺寸。`;
		}
	}
};
