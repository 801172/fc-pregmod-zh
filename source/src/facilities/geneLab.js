App.UI.geneLab = function() {
	const node = new DocumentFragment();
	const PCSkillCheck = Math.min(V.upgradeMultiplierMedicine, V.HackingSkillMultiplier);

	App.UI.DOM.appendNewElement("h1", node, `基因实验室`);

	if (V.geneticMappingUpgrade === 2) {
		App.UI.DOM.appendNewElement("div", node, `基因实验室已全面投入运作。它能够绘制奴隶的基因图谱，识别遗传特征和异常。如果你获得调整所需的基因数据，它还可以用来修改奴隶的基因组。`, ["note"]);
		const cost = Math.trunc(500000 * V.upgradeMultiplierArcology);
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"升级基因组映射器",
			() => {
				cashX(forceNeg(cost), "capEx");
				V.geneticMappingUpgrade = 3;
				App.UI.reload();
			}, [], "",
			`Costs ${cashFormat(cost)}`
		));
	} else if (V.geneticMappingUpgrade === 3) {
		App.UI.DOM.appendNewElement("div", node, `基因实验室已全面启动并开始运作。它能够彻底绘制出奴隶的完整基因图谱，细致识别每一条遗传特征与异常之处。这个设备不仅可以用来修正奴隶的基因组，甚至还能刻意制造缺陷，使其变得更加残缺不堪；一旦你掌握了足够的数据，它还能对基因组进行进一步的修改，使其符合你的需求。`, ["note"]);
	}

	App.UI.DOM.appendNewElement("h2", node, `基因改造`);
	const immortalityCost = 50000000;
	const flavoringCost = 150000;
	const enhancedProductionFormulaCost = 150000 * PCSkillCheck;
	if (V.dispensaryUpgrade === 0) {
		App.UI.DOM.appendNewElement("div", node, `制造机必须先升级，才能生产改变基因的治疗。`, ["note"]);
	} else {
		App.UI.DOM.appendNewElement("div", node, `制造机能够生产改变奴隶基因代码的治疗手段。`);
		if (V.arcologies[0].childhoodFertilityInducedNCSResearch === 1) {
			App.UI.DOM.appendNewElement("div", node, `制造机能够生产诱发NCS的药剂。`);
		}
		if (V.RapidCellGrowthFormula === 1) {
			App.UI.DOM.appendNewElement("div", node, `制造机能够生产加速细胞繁殖的疗法。`);
		}
		if (V.enhancedProductionFormula === 1) {
			App.UI.DOM.appendNewElement("div", node, `制造机能够生产出可永久提高泌乳奴隶可采集资源产量的治疗方案。副作用包括但不限于食欲增加、体重上升、脱水，以及其他与体液过量分泌相关的并发症。`);
		} else if (V.cash >= enhancedProductionFormulaCost) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				"购买优化产奶奴隶的设计",
				() => {
					cashX(forceNeg(enhancedProductionFormulaCost), "capEx");
					V.enhancedProductionFormula = 1;
					App.UI.reload();
				}, [], "",
				`花费 ${cashFormat(enhancedProductionFormulaCost)}。将提高可采集奴隶资源的生产`
			));
		}
		if (V.immortalityFormula === 1) {
			App.UI.DOM.appendNewElement("div", node, `制造机能够生产永久逆转衰老的疗法。`);
		} else if (V.cash >= immortalityCost) {
			App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
				"资助永生项目",
				() => {
					cashX(forceNeg(immortalityCost), "capEx");
					V.immortalityFormula = 1;
					App.UI.reload();
				}, [], "",
				`花费 ${cashFormat(immortalityCost)}。可使奴隶保持身体巅峰年龄`
			));
		}
		if (V.geneticMappingUpgrade >= 2) {
			if (V.geneticFlawLibrary !== 1) {
				const anomaliesCost = 100000 * PCSkillCheck;
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					"购买诱导基因异常的设计",
					() => {
						cashX(forceNeg(anomaliesCost), "capEx");
						V.geneticFlawLibrary = 1;
						App.UI.reload();
					}, [], "",
					`花费 ${cashFormat(anomaliesCost)}。将允许把基因缺陷和特殊性状注入奴隶的基因组中`
				));
			} else {
				App.UI.DOM.appendNewElement("div", node, `制造机能够生产诱发各种基因异常的疗法。`);
			}

			if (V.bioEngineeredFlavoringResearch === 1) {
				App.UI.DOM.appendNewElement("div", node, `制造机能够生产改变奴隶乳汁风味的疗法。`);
			} else if (V.cash >= flavoringCost) {
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					"资助生物工程人乳调味研究",
					() => {
						cashX(forceNeg(flavoringCost), "capEx");
						V.bioEngineeredFlavoringResearch = 1;
						App.UI.reload();
					}, [], "",
					`花费${cashFormat(flavoringCost)}。这将允许改变奴隶乳汁的风味`
				));
			}
		}
		if (V.seeCats === 1) {
			let r = [];
			if (V.geneticMappingUpgrade >= 2 && V.projectN.status === 0) {
				const catCost = 150000 * PCSkillCheck;
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					"雇佣一支著名的生物工程师和遗传学家团队，将人类基因组与猫DNA拼接，实现人类的命运——创造猫娘",
					() => {
						cashX(forceNeg(catCost), "capEx");
						V.projectN.status = 1;
						App.UI.reload();
					}, [], "",
					`花费${cashFormat(catCost)}。将启动一个长期项目，突破科学边界，通过基因工程创造世界上第一个猫娘`
				));
			} else if (V.projectN.status === 1) {
				App.UI.DOM.appendNewElement("div", node, `你已经开始联系多位著名的旧世界生物学家和基因工程师，以追求创造生物猫娘。他们应该很快就到。`);
			} else if (V.projectN.status === 2) {
				App.UI.DOM.appendNewElement("div", node, `你已经召集了一支由旧世界基因工程领域最顶尖的科学天才组成的团队，他们将你的基因实验室改造成他们所称的“N计划”或“猫计划”的工作场所。当你走进来时，一位满头白发的老人从一块显示着一连串复杂基因序列的巨型电脑屏幕前抬起头，眼神中透着狂热与兴奋。`);
			} else if (V.projectN.status === 3) {
				App.UI.DOM.appendNewElement("div", node, `基因学家团队已在N项目上取得重大进展。在装满浓稠绿色液体的中央管中，一团粉红色的肉块在浓稠液体中缓慢蠕动，仿佛在痛苦中挣扎，生物学家称之为“德尔塔实验体”。管子旁边的一系列屏幕上，闪烁着微弱的生命体征数据，伴随着不断滴落的黏液，以及实验体因窒息而发出的低沉喘息声。`);
			} else if (V.projectN.status === 4) {
				App.UI.DOM.appendNewElement("div", node, `那团粉红色的肉块已经变成一个矮小、无毛的人形躯体，头顶长着会抽动的猫耳，悬浮在绿色培养管中，无意识地漂浮着。你暂且给这个正在成长的猫娘取名为${V.subjectDeltaName}，她偶尔在管中轻轻踢动，产生一小串漂浮的气泡。N计划的生物工程师们在实验室集成AI的协助下，时刻仔细监控她的生命体征。`);
			} else if (V.projectN.status === 5) {
				App.UI.DOM.appendNewElement("div", node, `${V.subjectDeltaName}现在看起来几乎已经完全长成了一只猫女，身上覆盖着一层薄而柔软的纯白色绒毛，在她培养管中浓稠的绿色液体里蓬松地漂浮着，仿佛每一根毛发都浸透了那粘稠的液体。N计划的遗传学家们在遭到塞赫麦特之子袭击后似乎有些惊慌失措，但他们的决心却比以往任何时候都更加强烈，一心要完成他们的任务，确保德尔塔实验体能够从这根管子中挣脱出来，进入那个充满血腥与欲望的现实世界；这一可能性正一天比一天更加迫近，仿佛随时都会撕裂这层保护她的绿色屏障，将她赤裸裸地暴露在残酷的现实之中。`);
			} else if (V.projectN.status === 6) {
				App.UI.DOM.appendNewElement("div", node, `N项目已完成。涅斯科维茨博士和他的团队目前正在监控基因实验室的各项功能，不过如果你提供足够的资金，他们可以立刻开始制造另一个猫女。从基因序列的重组到胚胎的植入，整个过程大约需要一个月的时间。而此刻，那根用来承载生命与变异的基因工程管，正空荡荡地伫立着，仿佛在等待着下一次被注入血肉与欲望的狂潮。`);
				const engineerCatCost = 20000 * PCSkillCheck;
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					"给我设计一个猫女孩",
					() => {
						cashX(forceNeg(engineerCatCost), "capEx");
						V.projectN.status = 7;
						V.growingNewCat = 4;
						App.UI.reload();
					}, [], "",
					`Costs ${cashFormat(engineerCatCost)}`
				));
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					"给我设计一个猫男孩",
					() => {
						cashX(forceNeg(engineerCatCost), "capEx");
						V.projectN.status = 8;
						V.growingNewCat = 4;
						App.UI.reload();
					}, [], "",
					`Costs ${cashFormat(engineerCatCost)}`
				));
			} else if (V.projectN.status === 7) {
				r.push(`涅斯科维茨博士和他的团队目前正在努力为你培育另一个猫女孩，她正在你曾用来创造 ${V.subjectDeltaName} 的中央粗绿液管中迅速发育。涅斯科维茨向你保证，他会让你的新猫女孩完成`);
				if (V.growingNewCat >= 2) {
					r.push(`在${V.growingNewCat}周内。`);
				}
				if (V.growingNewCat <= 1) {
					r.push(`在下周之前。`);
				}
			} else if (V.projectN.status === 8) {
				r.push(`涅斯科维茨博士和他的团队目前正在努力为你培育另一个猫男孩，他正在你曾用来创造 ${V.subjectDeltaName} 的中央粗绿液管中迅速发育。涅斯科维茨向你保证，他会让你的新猫男孩完成`);
				if (V.growingNewCat >= 2) {
					r.push(`在${V.growingNewCat}周内。`);
				}
				if (V.growingNewCat <= 1) {
					r.push(`在下周之前。`);
				}
			} else if (V.projectN.status === 9) {
				r.push(`塞赫麦特之子安放的炸弹摧毁了基因实验室的大部分区域，并杀死了大多数人员，包括${V.subjectDeltaName}的培养管。涅斯科维茨博士死后，你不仅失去了${V.subjectDeltaName}本人，也失去了用来创造她的知识。世上是否还有人能完成他未竟的事业，很值得怀疑。`);
			}
			App.Events.addParagraph(node, r);
		}
	}

	App.UI.DOM.appendNewElement("h2", node, `基因采集`);

	const humanCloning = 100000 * PCSkillCheck;
	if (V.cloningSystem === 0) {
		if (V.rep <= 18000 * PCSkillCheck) {
			if (V.rep >= 20_000) {
				App.UI.DOM.appendNewElement("div", node, `你听说过人类克隆的传闻，但这样的技术太过先进，超出了你的理解。也许你应该投资于自己的教育。`, ["note"]);
			} else {
				App.UI.DOM.appendNewElement("div", node, `你缺乏获取人类克隆方法所需的声望`, ["note"]);
			}
		} else {
			if (V.organFarmUpgrade === 0) {
				App.UI.DOM.appendNewElement("div", node, `需要一座器官农场来培育空白胚胎，作为克隆基础`, ["note"]);
			} else {
				App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
					"购买人类克隆方法",
					() => {
						cashX(forceNeg(humanCloning), "capEx");
						V.cloningSystem = 1;
						App.UI.reload();
					}, [], "",
					`花费 ${cashFormat(humanCloning)}@。将允许培育出基础基因与源 DNA 完全相同的孩子`
				));
			}
		}
	} else if (V.cloningSystem > 0) {
		App.UI.DOM.appendNewElement("div", node, `基因实验室能够将奴隶的基因序列植入空白胚胎，以制造出基础克隆体。`);
		App.UI.DOM.appendNewElement("div", node, App.UI.DOM.link(
			"制造克隆体",
			() => {
				V.donatrix = 0;
				V.receptrix = 0;
			}, [], "Cloning Workaround",
		));
	}
	return node;
};
