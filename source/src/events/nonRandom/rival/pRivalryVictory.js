App.Events.pRivalryVictory = function() {
	return execute();

	function execute() {
		const node = new DocumentFragment();
		const hostage = getHostage();
		const hostageActor = hostage.actor;
		const {
			HisR, HeR,
			hisR, heR
		} = getPronouns({pronoun: (V.rival.gender === 2) ? 1 : 0}).appendSuffix("R");
		V.nextButton = " "; // hide button until user makes a selection
		V.rival.prosperity = 0;
		V.rival.power = 0;
		const rivalArc = V.arcologies.find(a => a.rival === 1);

		App.Events.addParagraph(node, [`你第一次接到对手的直接来电。你曾想象这一刻会比现在更宏大：像往常一样坐在桌前，看着 ${hisR} 沮丧的脸。你是一场新式战争的胜利者，其中破产取代了投降。如果世界以目前的状态存续下去，有一天你可能会作为（几乎）无血战争演变中的创新者而被铭记。今天，你的声誉<span class="green">大幅提升。</span> 但今天你唯一能真切感受到的，是看到一位依然有尊严的生态建筑主人，尽管处境如此仍镇定自若。`]);

		App.UI.DOM.appendNewElement("p", node, `“不管怎样，”${heR}开门见山地说，“我本来对你没有敌意。女儿会不会接受直接收买。她们的领导层需要一个攻击目标，否则普通成员会亲手杀了她们并继续攻击我。我必须给她们一个替代目标，否则她们要攻击的就是我。”${HeR}第一次露出紧张神色。“那么，我们现在怎么办？我还有足够资源，能把你这个故事的结局搞得一团糟。放我走，我就不会这么做。我会离开，并把我剩下的一切都签给你。${(V.rival.hostageState > 0 && hostageActor) ? ` Including ${hostageActor.slaveName}, 当然。` : ``}`);

		const result = App.UI.DOM.appendNewElement("div", node);

		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`接受`,
			() => {
				const el = new DocumentFragment();
				const r = [];
				unlockContinue();
				r.push(`你接受了，胜利者般宽宏大量。“我觉得我不会那么做，”你的对手答道。“谢谢。等他们写书的时候，我会确保你显得体面。”`);
				if (V.rival.state === 2) {
					r.push(`${HisR} 的剩余流动资产将用于偿还 ${hisR} 的巨额债务，但 ${hisR} <span class="yellowgreen"> 的生态建筑资产归你所有。</span>`);
					if (rivalArc) {
						updateArc();
						rivalArc.PCminority += rivalArc.ownership;
						rivalArc.PCminority = Math.clamp(rivalArc.PCminority, 0, 49);
					}
					if (V.rival.hostageState === 1) {
						V.rival.hostageState = 2;
					}
					V.rival.state = 4;
				} else {
					r.push(`${HisR} 的生态建筑将用于偿还 ${hisR} 的巨额债务，但你仍将从胜利中<span class="yellowgreen">获益匪浅</span>${(V.rival.hostageState > 0 && hostageActor) ? `, and acquire ${hostageActor.slaveName} as a slave` : ``}.`);
					cashX(random(100000, 250000), "war");
				}
				if (V.maximumRep < 20000) {
					r.push(`如今<span class="green">已无人怀疑你领导生态建筑的能力。</span>`);
					V.maximumRep += 10000;
				}
				App.Events.addNode(el, r, "div");
				jQuery(result).empty().append(el);
			}
		));

		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`Refuse`,
			() => {
				const el = new DocumentFragment();
				const r = [];
				unlockContinue();
				r.push(`你冷冷地拒绝了。"那是个错误，"你的对手回答道，并输入了一条计算机命令。`);
				if (V.rival.state === 2) {
					r.push(`“我所有剩余的流动资产刚刚已被<span class="red">小心翼翼地分散，以阻止你控制我的生态建筑。</span>你从我这里什么也得不到。”这是真的。这种财务自毁确保了财政残骸归生态建筑的市民所有，而不是你。`);
					if (rivalArc) {
						updateArc();
					}
					r.push(hostageBounty());
				} else {
					r.push(`“我剩余的所有流动资产刚刚都<span class="red">消耗在了对您资产价值的攻击上，</span>而我的生态建筑也遭到了严重破坏。您从我这儿什么也得不到。”这话并不完全属实，但对你资产造成的损失确实远远超过你的收益。你的对手消失回了旧世界。`);
					cashX(random(-10000, -25000), "war");
				}
				if (V.maximumRep < 20000) {
					r.push(`至少<span class="green">已经不再有任何对你领导生态建筑能力的怀疑。</span>`);
					V.maximumRep += 10000;
				}
				App.Events.addNode(el, r, "div");
				jQuery(result).empty().append(el);
			}
		));
		if (V.rival.duration >= 30 && V.rival.hostageState === 0 && V.rival.state === 2) {
			App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
				`拒绝，并悬赏${cashFormat(50000)}取你对手的性命`,
				() => {
					const el = new DocumentFragment();
					let r = [];
					unlockContinue();
					r.push(`你冷冷地拒绝了。“那是个错误，”你的对手答道，随即在电脑里输入一道指令。“我剩余的全部流动资金刚刚都在一场针对你资产价值的攻击中<span class="red">耗尽了</span>，而且我的生态建筑也遭到了严重破坏。你从我这儿什么也得不到。”这话并非全然属实，但你的资产损失确实远超你的所获。你的对手退回了旧世界——不过只是几天而已。`);
					App.Events.addParagraph(el, r);
					r = [];
					r.push(`你的悬赏很快被人领取，你也得以享受那美妙的时刻：发现对手的头颅被送到了你家门口。它可能没起多大作用，但天哪，感觉真爽。`);
					App.Events.addParagraph(el, r);
					cashX(-50000, "war");
					if (V.maximumRep < 20000) {
						r.push(`同时，<span class="green">对于你带领弧光城</span>走向未来的能力也毫无疑问。`);
						V.maximumRep += 10000;
					}
					V.maximumRep += 10000;
					if (rivalArc) {
						updateArc();
					}
					jQuery(result).empty().append(el);
				}
			));
		}
		App.UI.DOM.appendNewElement("div", result, App.UI.DOM.link(
			`拒绝，并悬赏${cashFormat(50000)}奴役你的对手`,
			() => {
				const el = new DocumentFragment();
				const r = [];
				unlockContinue();
				r.push(`你冷冷地拒绝了。"那是个错误，"你的对手回答道，并输入了一条计算机命令。`);
				if (V.rival.state === 2) {
					r.push(`“我所有剩余的流动资产刚刚已被<span class="red">小心翼翼地分散，以阻止你控制我的生态建筑。</span>你从我这里什么也得不到。”这是真的。这种财务自毁确保了财政残骸归生态建筑的市民所有，而不是你。`);
					if (rivalArc) {
						updateArc();
						if (rivalArc.FSSupremacist > 20) {
							V.rival.race = rivalArc.FSSupremacistRace;
						} else if (rivalArc.FSSubjugationist > 20) {
							V.rival.race = Array.from(App.Data.misc.filterRacesPublic.keys()).filter(race => race !== rivalArc.FSSubjugationistRace).random();
						}
					}
					r.push(hostageBounty());
				} else {
					r.push(`“我所有剩余的流动资产刚刚<span class="red">在针对你资产价值的攻击中被耗尽，</span>而我的生态建筑也遭到了严重破坏。你从我这儿什么也得不到。”这话并不完全属实，但对你资产的损害确实远远超过你的收益。`);
					cashX(random(-10000, -25000), "war");
				}
				if (V.maximumRep < 20000) {
					r.push(`至少<span class="green">已经不再有任何对你领导生态建筑能力的怀疑。</span>`);
					V.maximumRep += 10000;
				}
				cashX(-50000, "war");
				r.push(pRivalryCapture("victory"));
				App.Events.addNode(el, r, "div");
				jQuery(result).empty().append(el);
			}
		));

		return node;

		function hostageBounty() {
			if (V.rival.hostageState === 0 || !hostageActor) {
				return;
			}
			const result2 = App.UI.DOM.makeElement("p");
			App.UI.DOM.appendNewElement("div", result2, App.UI.DOM.link(
				`悬赏 ${cashFormat(10000)} 捉拿你对手的心理战工具`,
				() => {
					const {He} = getPronouns(hostageActor);
					jQuery(result2).empty().append(`你确保悬赏金额足够高，以保证${hostageActor.slaveName}——你对手的心理战工具——不会逃走，或者从某种角度看不会无人营救。${He}很快就在对手逃跑的混乱中被挑出来，送到了你面前。`);
					V.rival.hostageState = 2;
					cashX(-10000, "war");
				}
			));
			return result2;
		}

		function unlockContinue() {
			V.nextButton = "Continue";
			App.Utils.updateUserButton();
		}

		function updateArc() {
			rivalArc.embargo = 0;
			rivalArc.embargoTarget = -1;
			rivalArc.influenceTarget = -1;
			rivalArc.rival = 0;
			rivalArc.government = "direct democracy";
		}
	}
};
