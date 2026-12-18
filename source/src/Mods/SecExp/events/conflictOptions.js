App.Events.conflictOptions = class conflictOptions extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.secExpEnabled > 0,
			() => V.SecExp.war.type
		];
	}

	execute(node) {
		V.nextButton = " ";
		App.UI.StoryCaption.encyclopedia = "Battles";
		const isBattle = V.SecExp.war.type.includes("Attack");
		let r = [];
		let options;
		let option;

		App.UI.DOM.appendNewElement("h1", node, `${V.SecExp.war.type}${isBattle ? ' Imminent' : '!'}`, ["monospace", "red"]);
		if (isBattle) {
			if (typeof V.SecExp.settings.unitDescriptions === "undefined") {
				V.SecExp.settings.unitDescriptions = 0;
			}
			if (!V.SecExp.war.type.includes("Major")) {
				if (V.SecExp.battles.victories + V.SecExp.battles.losses > 0) {
					r.push(`那条不祥的消息占据了您办公室的屏幕，${V.assistant.name}迅速收集所有可用的情报，为战斗做准备。`);
					if (V.SecExp.war.attacker.type === "raiders") {
						if (App.Mods.SecExp.battle.recon() >= 1) {
							r.push(`一群组织混乱的掠夺者正朝你的城市而来。对这类豺狼而言，你的生态城无疑是一块诱人的肥肉。`);
							r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
						} else {
							r.push(`你的一些市民看到混乱的掠夺者群正向城市逼近，并迅速上报。对这类豺狼而言，你的生态建筑群无疑像一块诱人的肥肉。`);
						}
						const div = document.createElement("div");
						App.UI.DOM.makeElement("span", `Raiders`, ["strong"]);
						App.UI.DOM.makeElement("span", `是四处游荡的匪帮，专门劫掠自由城市和旧世界国家脆弱的补给线。他们很少配备像样的武器，更少有受过任何正规军事训练的人，但他们以高机动性和人数优势弥补了这一点。`);
						r.push(div);
					} else if (V.SecExp.war.attacker.type === "free city") {
						if (App.Mods.SecExp.battle.recon() >= 1) {
							r.push(`一队来势汹汹的奴隶贩子和雇佣兵正朝你的城市开来。另一座自由城市准备动用他们最得力的手段，打击一个危险竞争对手的痛处。`);
							r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
						} else {
							r.push(`你的一些市民看到了奴隶贩子和雇佣兵组成的威胁性队伍，急忙赶到你的办公室带来这个坏消息。另一座自由城市准备动用他们最好的手段来打垮一个危险的竞争对手。`);
						}
						const div = document.createElement("div");
						App.UI.DOM.makeElement("span", `Free City expeditions`, ["strong"]);
						App.UI.DOM.makeElement("span", `通常由雇佣兵组成，受雇摧毁重要的补给或基础设施，以打击雇主的敌人。他们平均而言装备精良、训练有素，机动性也相当不错，是一支不可小觑的力量。然而他们最大的弱点是人数相对较少。`);
						r.push(div);
					} else if (V.SecExp.war.attacker.type === "freedom fighters") {
						if (App.Mods.SecExp.battle.recon() >= 1) {
							r.push(`一支看起来危险的游击队正在生态建筑外集结。狂热分子和理想主义者以死人的话语和希望为武装，决心抹去你初生的帝国。`);
							r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
						} else {
							r.push(`你的一些公民看到一支外表危险的游击队正在巨构城市外集结。这些狂热分子和理想主义者武装着死人的话语与希望，决心抹去你初生的帝国。`);
						}
						const div = document.createElement("div");
						App.UI.DOM.makeElement("span", `Freedom Fighters`, ["strong"]);
						App.UI.DOM.makeElement("span", `是一些正在为清除星球上的“邪恶”而战的个人团体，比如自由城市及其生活方式。由于缺乏直接进攻一座城市的力量，他们采用游击战，慢慢饿死敌人。他们很少装备精良，但凭借良好的训练和机动性，他们并非可以轻视的威胁。`);
						r.push(div);
					} else if (V.SecExp.war.attacker.type === "old world") {
						if (App.Mods.SecExp.battle.recon() >= 1) {
							r.push(`一支纪律严明但满身尘土、衣衫褴褛的旧世界军队正在逼近你的生态建筑边界。没有什么比一场好战争更能团结选民了，而你的生态建筑正是完美的目标。`);
							r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
						} else {
							r.push(`你的一些市民看到一支纪律严明却满身尘土、衣衫褴褛的旧世界军队正在逼近你的生态建筑群边界。没有什么比一场好战争更能团结选民，而你的生态建筑群正是完美的目标。`);
						}
						const div = document.createElement("div");
						App.UI.DOM.makeElement("span", `Old world expeditions`, ["strong"]);
						App.UI.DOM.makeElement("span", `通常被派去为本国确保资源和贸易路线，或者更常见的是，给本国公民提供一个可供恐惧的假想敌。他们通常装备精良、训练有素，再加上数量众多，因此难以对付。然而，他们往往缺乏机动性。`);
						r.push(div);
					}
				} else {
					r.push(`你的助手打断了你的休息，带来了这个坏消息。你迅速冲到控制台前，在那里你可以看到，为你的生态建筑供货的一支运输队遭到了袭击和抢劫。似乎是一群看起来走投无路的匪徒认为从你这里偷东西是个好主意。`);
					r.push(`由于其巨大的财富，自由城不可避免地会成为任何能派出武装人员之人的可口猎物。考虑到生态建筑的特殊需求，它们的补给线往往是脆弱的生命线，常常被那些能从自由城衰落中获利的人盯上。`);
				}
			} else {
				if (V.SecExp.battles.major > 0) {
					r.push(`不祥的消息占据了办公室的屏幕，${V.assistant.name}迅速收集所有可用信息，为即将到来的大战做准备。`);
				} else {
					r.push(`你的助手打断了你的休息，带来这个严峻的消息。你迅速冲向控制台，在那里可以看到卫星图像传来，显示那支力量即将撞上你的生态建筑。这不是你的军队第一次为帝国的存亡而战，但这一次似乎将是一场生死之战。`);
				}
				if (V.SecExp.war.attacker.type === "raiders") {
					if (App.Mods.SecExp.battle.recon() >= 1) {
						r.push(`一大群庞大而混乱的掠夺者正向你的城市袭来。看来一位废土军阀集结了足够多的人手，试图夺取一块属于自己的地盘；如果不击败他，这座生态建筑就没有明天了。`);
						r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
					} else {
						r.push(`你的部分市民看到庞大而混乱的掠夺者部落正朝城市涌来，并迅速上报。看来某位废土军阀集结了足够多的人手，企图为自己夺取一片领地；如果他不被击败，这座生态建筑将没有明天。`);
					}
					r.push(App.UI.DOM.makeElement("div", `掠夺者是四处流窜的匪帮，专门袭击自由城市和旧世界国家脆弱的补给线。他们很少配备像样的武器，更少有正规军事训练，但以高机动性和人数弥补了这一点。`));
				} else if (V.SecExp.war.attacker.type === "free city") {
					if (App.Mods.SecExp.battle.recon() >= 1) {
						r.push(`一支庞大而骇人的奴隶贩子和雇佣兵队伍正朝你的城市开来。这次进攻投入的资金数额惊人；看来你结下了一些非常有权势的敌人。如果他们不被击败，你的故事今天就会终结。`);
						r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
					} else {
						r.push(`你的一些市民看到了那支庞大而气势汹汹的奴隶贩子和雇佣兵队伍，急忙赶到你的办公室带来这个严峻的消息。这次袭击投入的金钱数量惊人；看来你树敌不少，而且都是非常有权势的敌人。如果他们不被击败，你的故事今天就会终结。`);
					}
					r.push(App.UI.DOM.makeElement("div", `自由城市的远征队通常由雇佣兵组成，他们受雇摧毁关键补给或基础设施，以打击雇主的敌人。他们平均而言装备精良、训练有素，并具备不错的机动性，因此是一支不容小觑的力量。然而，他们最大的弱点是人数相对较少。`));
				} else if (V.SecExp.war.attacker.type === "freedom fighters") {
					if (App.Mods.SecExp.battle.recon() >= 1) {
						r.push(`一支庞大而危险的游击队正在生态建筑外集结。那是一片由狂热者和理想主义者组成的汪洋，他们武装着死人的话语和希望，决心将你初生的帝国彻底抹去。而这一次，他们不会停手，直到你的身体被烧成焦炭。`);
						r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
					} else {
						r.push(`你的一些公民看到，庞大而危险的游击队军队正在生态建筑外集结。由狂热分子和理想主义者组成的浩瀚海洋，手持死者的言辞与希望，决心将你初生的帝国彻底抹去。而这一次，他们不把你的尸体烧成焦炭就不会停手。`);
					}
					r.push(App.UI.DOM.makeElement("div", `自由斗士是那些为清除星球上的“邪恶”而战的人群，比如自由城市及其生活方式。由于缺乏直接进攻一座城市的力量，他们以游击方式作战，慢慢将敌人困至绝境。他们很少装备精良，但凭借良好的训练和机动性，他们绝非可以轻视的威胁。`));
				} else if (V.SecExp.war.attacker.type === "old world") {
					if (App.Mods.SecExp.battle.recon() >= 1) {
						r.push(`一支庞大而纪律严明的旧世界军队正在逼近你的生态建筑。旧世界的某个国家似乎决心一劳永逸地让你的生态建筑安息，或者为此而死。`);
						r.push(`幸运的是，多亏了你的侦察系统，你提前知道了他们的到来。`);
					} else {
						r.push(`你的一些市民看到那支庞大而纪律严明的旧世界军队正在逼近你的生态建筑的范围。看来旧世界的某个国家决心要将你的生态建筑彻底终结，否则便誓不罢休。`);
					}
					r.push(App.UI.DOM.makeElement("div", `旧世界的远征队通常被派去为国家确保资源和贸易路线，或者更常见的是，为公民提供一个可供恐惧的妖魔鬼怪。他们通常装备精良、训练有素，再加上人数众多，使他们成为一块难啃的骨头。然而，他们往往缺乏机动性。`));
				}
			}
			App.Events.addParagraph(node, r);
			r = [];

			App.UI.DOM.appendNewElement("h3", node, `侦察：(AO: ${V.terrain})`);
			const estimatedMen = V.SecExp.war.estimatedMen;
			const expectedEquip = V.SecExp.war.expectedEquip;
			const isOceanic = V.terrain === "oceanic";
			r.push(`看来你的部队和对手将会交战`);
			if (V.SecExp.war.terrain === "rural") {
				r.push(`in`, App.UI.DOM.makeElement("span", `the rural land`, ["strong"]), `环绕自由城。`);
			} else if (V.SecExp.war.terrain === "urban") {
				r.push(`in the old`, App.UI.DOM.makeElement("span", `abandoned city`, ["strong"]), `环绕自由城。`);
			} else if (V.SecExp.war.terrain === "hills") {
				r.push(`on`, App.UI.DOM.makeElement("span", `the hills`, ["strong"]), `环绕自由城。`);
			} else if (V.SecExp.war.terrain === "coast") {
				r.push(`along`, App.UI.DOM.makeElement("span", `the coast`, ["strong"]), `就在自由城外面。`);
			} else if (V.SecExp.war.terrain === "outskirts") {
				r.push(`right against`, App.UI.DOM.makeElement("span", `生态建筑的高墙。`, ["strong"]));
			} else if (V.SecExp.war.terrain === "mountains") {
				r.push(`in`, App.UI.DOM.makeElement("span", `the mountains`, ["strong"]), `overlooking the arcology.`);
			} else if (V.SecExp.war.terrain === "wasteland") {
				r.push(`in`, App.UI.DOM.makeElement("span", `the wastelands`, ["strong"]), `在自由城市领地之外。`);
			} else if (V.SecExp.war.terrain === "international waters") {
				r.push(`in`, App.UI.DOM.makeElement("span", `the water surrounding`, ["strong"]), `the free city.`);
			} else if (["a sunken ship", "an underwater cave"].includes(V.SecExp.war.terrain)) {
				r.push(`in`, App.UI.DOM.makeElement("span", `${V.SecExp.war.terrain}`, ["strong"]), `near the free city.`);
			} else if (V.SecExp.war.terrain === "error") {
				r.push(App.UI.DOM.makeElement("span", `错误：无法分配地形。`, ["red"]), `${V.SecExp.war.terrain} 上写着：${V.SecExp.war.terrain}。`);
			} else {
				r.push(App.UI.DOM.makeElement("span", `错误：无法读取地形。`, ["red"]), `${V.SecExp.war.terrain} 上写着：${V.SecExp.war.terrain}。`);
			}
			if (App.Mods.SecExp.battle.recon() === 3) {
				r.push(`你的侦察能力是一流的。收集到的信息很可能是正确的，或者非常接近正确：`);
			} else if (App.Mods.SecExp.battle.recon() === 2) {
				r.push(`你的侦察能力还不错。收集到的信息基本接近事实：`);
			} else if (App.Mods.SecExp.battle.recon() === 1) {
				r.push(`你的侦察能力相当低。收集到的信息会很不准确：`);
			} else {
				r.push(`你的侦察能力几乎不存在。收集到的信息充其量只是胡乱猜测：`);
			}
			r.push(`approximately`);
			r.push(App.UI.DOM.makeElement("span", `${estimatedMen} men`, ["strong"]));
			r.push(`来了，他们似乎是`);
			if (expectedEquip <= 0) {
				r.push(App.UI.DOM.makeElement("span", `poorly armed.`, ["strong"]));
				r.push(`旧而生锈的轻武器司空见惯，只有少数勉强能用的民用${isOceanic ? 'boats' : 'vehicles'}。`);
			} else if (expectedEquip === 1) {
				r.push(App.UI.DOM.makeElement("span", `lightly armed,`, ["strong"]));
				r.push(`主要使用轻武器和一些改装过的民用 ${isOceanic ? 'boats' : 'vehicles'}，并有零星的机枪支援。没有重型 ${isOceanic ? 'boats' : 'vehicles'}、${isOceanic ? 'submarines' : 'artillery'} 或飞机的迹象。`);
			} else if (expectedEquip === 2) {
				r.push(App.UI.DOM.makeElement("span", `decently armed`, ["strong"]));
				r.push(`配备优质轻武器、机枪和几门迫击炮。看来还有一些重型军用${isOceanic ? 'boats' : 'vehicles'}也在赶来。`);
			} else if (expectedEquip === 3) {
				r.push(App.UI.DOM.makeElement("span", `well armed`, ["strong"]));
				r.push(`装备有高质量轻武器、${isOceanic ? 'spear men' : 'snipers'}、爆破小队、重型机枪和迫击炮。重型军用${isOceanic ? 'boats' : 'vehicles'}数量众多，还有少数${isOceanic ? 'submarines' : 'artillery pieces'}随分遣队同行。`);
			} else if (expectedEquip >= 4) {
				r.push(App.UI.DOM.makeElement("span", `extremely well armed`, ["strong"]));
				r.push(`配备精良的轻武器，以及装备重型步兵支援武器的专业小队。大量装甲军用 ${isOceanic ? 'boats' : 'vehicles'}、${isOceanic ? 'submarines' : 'artillery pieces'}，甚至还有一些攻击直升机。`);
			}
			App.Events.addParagraph(node, r);
			r = [];

			App.UI.DOM.appendNewElement("h2", node, `Battle plan`);
			if (V.SecExp.war.commander === "bodyguard" && V.BodyguardID === 0 || V.SecExp.war.commander === "headGirl" && V.HeadGirlID === 0) {
				App.UI.DOM.makeElement("span", `找不到所选领袖 ${V.SecExp.war.commander}，请选择其他领袖。`, ["warning"]);
				V.SecExp.war.commander = "PC";
			}
			options = new App.UI.OptionsGroup(); // leader assignment
			option = options.addOption("部队首领", "commander", V.SecExp.war)
				.addValueList([["你", "PC"], [V.assistant.name, "assistant"]]);

			if (V.BodyguardID !== 0 && V.SecExp.edicts.defense.slavesOfficers === 1) {
				option.addValue("Bodyguard", "Bodyguard");
			}
			if (V.HeadGirlID !== 0 && V.SecExp.edicts.defense.slavesOfficers === 1) {
				option.addValue("Head Girl", "HeadGirl");
			}
			if (V.SecExp.edicts.defense.militia >= 1) {
				option.addValue("Citizens' militia officers", "citizen");
			}
			if (V.mercenaries > 0) {
				option.addValue("Mercenary officers", "mercenary");
			}
			if (V.SF.Toggle && V.SF.Active >= 1 && V.SF.MercCon.CanAttend === -2) {
				option.addValue("Colonel", "colonel");
			}
			node.append(options.render());

			options = new App.UI.OptionsGroup();
			const tacticsDesc = new Map([
				["Bait and Bleed", `将诱敌调包战术与游击式袭击相结合，旨在慢慢消耗敌人。`],
				[`Guerrilla`, `包括利用地形知识和快速小规模攻击来阻碍并削弱敌人。`],
				[`Choke Points`, `利用地形知识和坚固的防御工事来阻止敌人前进`],
				[`Interior Lines`, `涉及利用防守方更短的后勤线和重新部署时间，以持续向敌人施压。`],
				[`Pincer Maneuver`, `包括让敌人推回中路以便包围其阵型。`],
				[`Defense In Depth`, `涉及通过交替采取迟滞行动和小规模反击，让敌人占领地形以换取战术优势。`],
				[`Blitzkrieg`, `涉及用集中在小范围内的快速装甲部队突破敌军前线。`],
				[`Human Wave`, `以大量步兵冲击敌人，压倒其阵线。`],
			]);

			App.UI.DOM.appendNewElement("h3", node, `Tactics`);
			const tactics = App.Data.SecExp.TerrainAndTactics.get(V.SecExp.war.terrain);
			for (const tactic in tactics) {
				option = options.addOption(tactic, "chosenTactic", V.SecExp.war).addValue("Select", tactic);
				const comment = document.createElement("span");
				if (tactics[tactic].atkMod > 0.1) {
					App.UI.DOM.appendNewElement("span", comment, "Atk+, ", ["green"]);
				} else if (tactics[tactic].atkMod < 0.1) {
					App.UI.DOM.appendNewElement("span", comment, "Atk-, ", ["red"]);
				}
				if (tactics[tactic].defMod > 0.1) {
					App.UI.DOM.appendNewElement("span", comment, "Def+, ", ["green"]);
				} else if (tactics[tactic].defMod < 0.1) {
					App.UI.DOM.appendNewElement("span", comment, "Def-, ", ["red"]);
				}
				comment.append(tacticsDesc.get(tactic));
				option.addComment(comment);
			}
			node.append(options.render());

			App.UI.DOM.appendNewElement("h3", node, `Troops`);
			if (V.SF.Toggle && V.SF.Active >= 1 && V.SecExp.war.type.includes("Major")) {
				const capSF = capFirstChar(V.SF.Lower || "the Special Force");
				options = new App.UI.OptionsGroup();
				options.addOption(`来袭攻击的规模表明需要部署${capSF}。`, "deploySF", V.SecExp.war)
					.addValue("Green light", 1).on().addValue("Red light", 0).off()
					.addComment(`即使 ${capSF} 未部署，一些升级也能支援你的部队。`);
				node.append(options.render());
			}

			let linkArray = [];
			if (V.SecExp.battles.lastSelection.length > 0) {
				linkArray.push(
					App.UI.DOM.link(
						`Restore saved`,
						() => {
							V.SecExp.war.deployed = V.SecExp.battles.lastSelection;
							V.SecExp.war.saveValid = 1;
							V.SecExp.war.commander = V.SecExp.battles.saved.commander;
							V.SecExp.war.deploySF = V.SecExp.battles.saved.sfSupport;
							App.UI.reload();
						}
					)
				);
			} else {
				r.push(`Restore saved`);
			}
			if (V.SecExp.war.saveValid !== 1) {
				linkArray.push(
					App.UI.DOM.link(
						`Save current`,
						() => {
							V.SecExp.battles.lastSelection = V.SecExp.war.deployed;
							V.SecExp.war.saveValid = 1;
							V.SecExp.battles.saved.commander = V.SecExp.war.commander;
							V.SecExp.battles.saved.sfSupport = V.SecExp.war.deploySF;
							App.UI.reload();
						}
					)
				);
			} else {
				r.push(`Save current`);
			}
			if (App.Mods.SecExp.battle.deployedUnits() > 0) {
				linkArray.push(
					App.UI.DOM.link(
						`Clear current`,
						() => {
							V.SecExp.war.deployed = [];
							V.SecExp.war.saveValid = 0;
							App.UI.reload();
						}
					)
				);
			} else {
				r.push(`Clear current`);
			}
			if (V.SecExp.battles.lastSelection.length > 0) {
				linkArray.push(
					App.UI.DOM.link(
						`Clear saved`,
						() => {
							V.SecExp.battles.lastSelection = [];
							V.SecExp.war.saveValid = 0;
							App.UI.reload();
						}
					)
				);
			} else {
				r.push(`Clear saved`);
			}
			node.append("Roster: ", App.UI.DOM.generateLinksStrip(linkArray));

			// troop deployment
			if (App.Mods.SecExp.battle.deployableUnits() > 0) {
				r.push(`以你当前的准备等级，你可以额外派遣`);
				r.push(App.UI.DOM.makeElement("span", String(App.Mods.SecExp.battle.deployableUnits()), ["strong"]));
				r.push(`units.`);
			}
		} else {
			const isSlaveRebellion = V.SecExp.war.type.includes("Slave");
			r.push(`最终事情发生了，${isSlaveRebellion ? "slaves" : "citizens"}`);
			r.push(`你拱顶城中的……竟敢拿起武器反抗他们的上位者。你的顶层公寓被来自拱顶城各处的报告淹没，内容是关于暴乱的 ${isSlaveRebellion ? "slaves" : "citizens"} 与安全部队之间的小规模冲突。看来 <strong>${num(Math.trunc(V.SecExp.war.attacker.troops))}</strong> 的叛军此刻正在街头，搭建路障并`);
			r.push(`${isSlaveRebellion ? 'freeing their peers' : 'destroying your property'}.`);
			if (V.SecExp.war.attacker.equip <= 0) {
				r.push(`他们<strong>装备简陋</strong>。`);
			} else if (V.SecExp.war.attacker.equip === 1) {
				r.push(`他们<strong>轻武装</strong>。`);
			} else if (V.SecExp.war.attacker.equip === 2) {
				r.push(`他们<strong>装备尚可</strong>。`);
			} else if (V.SecExp.war.attacker.equip === 3) {
				r.push(`他们<strong>装备精良</strong>。`);
			} else if (V.SecExp.war.attacker.equip >= 4) {
				r.push(`它们<strong>装备精良</strong>。`);
			}
			if (V.SecExp.war.irregulars > 0) {
				r.push(`你的 ${num(Math.trunc(V.SecExp.war.irregulars))} 名公民拿起武器保卫他们的生态建筑所有者。`);
			}

			const rebelling = [];
			const defending = [];
			if (V.arcologyUpgrade.drones === 1) {
				defending.push(`Your security drones`);
			}
			if (V.SF.Toggle && V.SF.Active >= 1) {
				let SFname = defending.length > 0 ? V.SF.Lower : capFirstChar(V.SF.Lower);
				defending.push(`${SFname}，${num(V.SF.ArmySize)}强壮`);
			}
			for (const squad of App.Mods.SecExp.unit.squads("human").filter(u => u.active)) {
				if (V.SecExp.war.rebellingID.includes(squad.ID)) {
					rebelling.push(squad.platoonName);
				} else {
					defending.push(squad.platoonName);
				}
			}

			if (V.SecExp.war.rebellingID.length > 0) {
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`${toSentence(rebelling)}背叛了你，加入了叛乱。`);
			}
			if (defending.length > 0) {
				App.Events.addParagraph(node, r);
				r = [];
				r.push(`${toSentence(defending)} 被召集起来保卫穹顶城，抵御这一威胁。`);
			}
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`生态建筑内空间局促，墙内又有大量至关重要却脆弱的系统，因此战术灵活性十分有限。这将是一场漫长而艰苦的战斗，一条街接一条街，一道路障接一道路障。为了保持建筑的结构完整并保全平民的生命，我们必须限制火力。`);
			App.Events.addParagraph(node, r);

			let text;
			if (V.SecExp.war.engageRule === 0) {
				text = `你的部队将只使用非致命武器或轻型枪械，以最大限度减少附带损害。然而这会大大削弱我们的部队。`;
			} else if (V.SecExp.war.engageRule === 1) {
				text = `你的部队将限制使用爆炸物和重型武器，以大幅减少附带损害。不过这会削弱我方部队。`;
			} else if (V.SecExp.war.engageRule === 2) {
				text = `你的部队不会限制其武器库。这将使建筑结构和你的公民面临风险，但我们的部队将发挥全部战力。`;
			} else if (V.SecExp.war.engageRule === 3) {
				text = `你的部队将利用防暴控制中心开发的特殊武器、装备和基础设施，以外科手术般精准的方式清除叛军和异见者，几乎不造成附带损害。`;
			}
			if (text) {
				App.UI.DOM.appendNewElement("div", node, text, ["note"]);
			}

			const engageRules = new Map([
				[0, `仅限轻型火器和非致命武器`],
				[1, `No heavy ordnance`],
				[2, `Normal engagement rules`],
			]);
			if (V.SecExp.buildings.riotCenter && V.SecExp.buildings.riotCenter.advancedRiotEquip === 1) {
				engageRules.set(3, `Advanced riot protocol`);
			}

			for (const [value, text] of engageRules) {
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					text,
					() => {
						V.SecExp.war.engageRule = value;
						App.UI.reload();
					}
				));
			}

			App.Events.addParagraph(node, [`我们可以抽调一部分兵力保护生态建筑的关键部位，这样做能防止这些系统瘫痪，但也会削弱我们的进攻力量。`]);
			const locations = new Map([
				["penthouseDefense", `penthouse`],
				["reactorDefense", `reactors`],
				["assistantDefense", `助手的中央 CPU`],
				["waterwayDefense", `waterways`],
			]);
			const activeDefenses = Array.from(locations.keys()).filter(loc => V.SecExp.war[loc] === 1);
			if (activeDefenses.length > 0) {
				App.UI.DOM.appendNewElement("div", node, `你的部队将驻守${toSentence(activeDefenses.map(loc => locations.get(loc)))}。`, ["note"]);
			}
			for (const [loc, text] of locations) {
				const choices = [];
				choices.push(App.UI.DOM.link(
					`Garrison the ${text}`,
					() => {
						V.SecExp.war[loc] = 1;
						App.UI.reload();
					}
				));
				choices.push(App.UI.DOM.link(
					`Discard the order`,
					() => {
						delete V.SecExp.war[loc];
						App.UI.reload();
					}
				));
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.generateLinksStrip(choices));
			}
		}

		node.append(App.Mods.SecExp.unit.replenishAll());
		if (isBattle) {
			if (App.Mods.SecExp.battle.deployableUnits() === 0) {
				App.UI.DOM.appendNewElement("div", node, `Unit roster full.`, ["strong"]);
			}
			if (App.Mods.SecExp.unit.squads().length > 0) {
				options = new App.UI.OptionsGroup();
				options.addOption("Unit descriptions are", "unitDescriptions", V.SecExp.settings)
					.addValueList([["Abbreviated", 1], ["Summarized", 0]]);
				node.append(options.render());

				const tabBar = new App.UI.Tabs.TabBar("SecExpAttackOptions");
				for (const [u] of App.Mods.SecExp.unit.list()) {
					if (V.SecExp.units[u].squads.length > 0) {
						tabBar.addTab(capFirstChar(u), u, unitTab(u));
					}
				}
				node.append(tabBar.render());
			}
		}

		options = new App.UI.OptionsGroup();
		option = options.addCustomOption(isBattle ? "Send your orders" : "Actions");
		if (isBattle && App.Mods.SecExp.battle.deployedUnits() > 0 || !isBattle) {
			option.addButton(isBattle ? `Deploy troops` : `Proceed`, () => {
				V.SecExp.war.result = 4; // Sets to a value outside accepted range (-3, 3) to avoid evaluation problems
			}, `conflictHandler`);
		} else if (isBattle && App.Mods.SecExp.battle.deployedUnits() === 0) {
			App.UI.DOM.appendNewElement("div", node, `你的名册中至少需要一个单位才能进入战斗。`, ["red"]);
		}
		if (isBattle) {
			option.addButton(`尝试贿赂（约 ${cashFormat(Math.round(App.Mods.SecExp.battle.bribeCost() * (1 + either(-1, 1) * random(2) * 0.1)))}）`, () => {
				V.SecExp.war.result = 1;
			}, `conflictHandler`);
		}
		option.addButton(`Surrender`, () => {
			V.SecExp.war.result = -1;
		}, "conflictReport");
		node.append(options.render());
		return node;

		// Battles
		/** Generates the deploy menu for the unit.
		 * @param {FC.SecExp.PlayerHumanUnitTypeMod} [type] the class of unit to be checked.
		 */
		function unitTab(type) {
			const frag = new DocumentFragment();
			for (const u of V.SecExp.units[type].squads.filter(s => s.active === 1 && s.troops > 0)) {
				App.UI.DOM.appendNewElement("div", frag, App.Mods.SecExp.unit.describe(u, true));
			}
			return frag;
		}
	}
};
