/**
 * UI for managing Penthouse Refreshes without refreshing the passage.
 */
App.UI.managePenthouse = function() {
	const container = document.createElement("span");
	let fcs = App.Entity.facilities;
	container.append(createPage());
	return container;

	function createPage() {
		const el = new DocumentFragment();
		el.append(intro());
		el.append(capacity());
		el.append(major());
		el.append(minor());
		el.append(upgrades());
		el.append(blackMarket());
		return el;
	}

	function intro() {
		const el = new DocumentFragment();
		if (V.cheatMode === 1) {
			App.UI.DOM.appendNewElement("div", el,
				App.UI.DOM.passageLink("Cheat Edit Arcology", "MOD_Edit Arcology Cheat"),
				["cheat-menu"]);
		}
		App.UI.DOM.appendNewElement("h1", el, "Penthouse");
		App.UI.DOM.appendNewElement("div", el, App.Desc.officeDescription(V.PC.career === "mercenary" ? "你回头看向那把步枪。它永远无法保持归零，而且如果润滑剂没有加得恰到好处，就会供弹失败。但有时候，你愿意付出一切，只为带着那把破旧的老步枪再执行一次任务。" : ""), "scene-intro");
		if (V.SF.Toggle && V.SF.Active >= 1) {
			App.UI.DOM.appendNewElement("div", el,
				App.UI.DOM.passageLink(
					`乘你的直达电梯下到${V.SF.Lower}`,
					"Firebase"
				)
			);
		} else if (V.SF.FS.Tension > 100) {
			App.UI.DOM.appendNewElement("div", el, App.Mods.SF.fsIntegration.crisis()[0]);
		}
		return el;
	}

	function capacity() {
		const el = new DocumentFragment();
		let r = [];
		App.UI.DOM.appendNewElement("h2", el, "Penthouse Capacity");

		// Dorms
		const dormCost = Math.trunc(V.dormitory * 1000 * V.upgradeMultiplierArcology);
		r.push(`主顶层公寓宿舍用于安置未住在设施中且未获奢华生活标准的奴隶，其容量为`);
		r.push(App.UI.DOM.makeElement("span", JSON.stringify(V.dormitory), ["bold"]));
		r.push(`奴隶。`);
		r.push(
			makePurchase(`Expand the dormitory`, dormCost, "capEx", {
				handler: () => {
					V.dormitory += 10;
					V.PC.skill.engineering += .1;
				}
			})
		);
		r.push(App.UI.DOM.makeElement("div", `超过此上限会对奴隶的健康、忠诚度和信任产生不利影响。`, ["detail", "indent"]));
		App.Events.addNode(el, r, "div");

		// Luxury rooms
		r = [];
		const luxuryCost = Math.trunc(V.rooms * 1000 * V.upgradeMultiplierArcology);
		r.push(`顶层公寓还设有小型独立房间，供享有奢华生活标准的奴隶居住。其容量为`);
		r.push(App.UI.DOM.makeElement("span", JSON.stringify(V.rooms), ["bold"]));
		r.push(`奴隶。`);
		r.push(
			makePurchase(`Expand the rooms`, luxuryCost, "capEx", {
				handler: () => {
					V.rooms += 5;
					V.PC.skill.engineering += .1;
				}
			})
		);
		r.push(App.UI.DOM.makeElement("div", `房间数量决定了可给予奢侈待遇的奴隶数量。`, ["detail", "indent"]));
		App.Events.addNode(el, r, "div");
		return el;
	}

	function major() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", el, "Major Penthouse Facilities");

		if (V.masterSuite === 0) {
			App.UI.DOM.appendNewElement("div", el, makeLink("升级你的主卧室，以容纳一群私人玩物", () => { V.masterSuite = 1; }));
		} else {
			App.UI.DOM.appendNewElement("div", el, `你的顶层公寓顶端是一间主卧套房，足以容纳一整个后宫的个人玩物。`);
		}

		if (!App.Entity.facilities.servantsQuarters.established) {
			App.UI.DOM.appendNewElement("div", el, makeLink("建造宿舍以容纳大量家仆", () => {
				App.Entity.facilities.servantsQuarters.capacity = 5;
			}));
		} else {
			App.UI.DOM.appendNewElement("div", el, `你的顶层公寓设有一间宿舍，可容纳大量家仆。`);
		}

		if (V.schoolroom === 0) {
			App.UI.DOM.appendNewElement("div", el, makeLink("建造一间教室来教育奴隶", () => { V.schoolroom = 5; }));
		} else {
			App.UI.DOM.appendNewElement("div", el, `你的顶层公寓里有一间教室，奴隶可以在那里接受教育。`);
		}

		if (V.spa === 0) {
			App.UI.DOM.appendNewElement("div", el, makeLink("安装开放式浴池，为休息中的奴隶提供放松空间", () => { V.spa = 5; }));
		} else {
			App.UI.DOM.appendNewElement("div", el, `顶层公寓设有一个设施齐全的水疗中心，奴隶可以在那里休息和恢复。`);
		}

		if (V.seePreg !== 0) {
			if (V.experimental.nursery === 1) {
				if (V.nursery === 0) {
					App.UI.DOM.appendNewElement("div", el, makeLink("建造一间育儿室来从出生起抚养孩子", () => {
						V.nursery = 1;
						V.nurseryCribs = 5;
					}));
				} else {
					App.UI.DOM.appendNewElement("div", el, `顶层公寓里建有一间育婴室，可以在这里抚养婴儿。`);
				}
			}
		}

		if (V.clinic === 0) {
			App.UI.DOM.appendNewElement("div", el, makeLink("扩建手术恢复区，以容纳病人和一名护士", () => { V.clinic = 5; }));
		} else {
			App.UI.DOM.appendNewElement("div", el, `手术康复区已扩建，可容纳更多身体欠佳的奴隶，并配备一名护士。`);
		}

		if (!fcs.cellblock.established) {
			App.UI.DOM.appendNewElement("div", el, makeLink("建造牢房以妥善关押不听话的奴隶", () => { fcs.cellblock.capacity = 5; }));
		} else {
			App.UI.DOM.appendNewElement("div", el, `顶层公寓的下层包括一条用来关押奴隶的牢房走廊。`);
		}

		if (V.seePreg !== 0) {
			if (V.arcologyUpgrade.grid === 1) {
				if (V.incubator.capacity === 0) {
					App.UI.DOM.appendNewElement("div", el, makeLink("安装培养舱以加速儿童成长", () => {
						App.Facilities.Incubator.init('install');
					}));
				} else {
					App.UI.DOM.appendNewElement("div", el, `顶层公寓设有一处专门用于加速儿童成长的设施。`);
				}
			} else {
				App.UI.DOM.appendNewElement("div", el, App.UI.DOM.makeElement("span", "安装儿童催熟设施将需要对生态建筑的电力基础设施进行全面改造。", ["note"]));
			}
		}

		return el;
	}

	function minor() {
		const el = new DocumentFragment();
		let r = [];
		App.UI.DOM.appendNewElement("h2", el, "Minor Penthouse Facilities");

		if (V.HGSuite !== 1) {
			r.push(makeLink("为首席女孩建造一套小套房居住", () => { V.HGSuite = 1; }));
		} else {
			r.push(`你的套房旁边有一间小巧而体面的套房，留给女班长。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.dojo === 0) {
			r.push(makeLink("设立私人军械库以供养一名保镖", () => { V.dojo = 1; }));
		} else if (V.dojo === 1) {
			r.push(`你办公室旁边有一间小军械库，可供一名保镖使用。`);
			r.push(makeLink("为保镖升级军械库，增设一间私人房间", () => { V.dojo = 2; }));
		} else {
			r.push(`你的办公室旁边有一个小军械库，可容纳一名保镖，还有一些空间供他们在下班时休息。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (!V.toyShop) {
			r.push(makeLink("设立一间制作定制玩具的工坊", () => { V.toyShop = true; }));
		} else {
			r.push(`There is a`);
			r.push(App.UI.DOM.passageLink("workshop", "Toy Shop"));
			r.push(`用于制作自定义玩具。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.surgeryUpgrade === 0) {
			if (V.rep > 10000) {
				r.push(makeLink("升级远程手术设备", () => { V.surgeryUpgrade = 1; }, 50000));
			} else {
				r.push(App.UI.DOM.makeElement("span", "你缺乏获得稀有手术升级所需的声望。", ["note"]));
			}
		} else {
			r.push(`你的远程手术系统已经过大幅升级和定制。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.dispensary === 0) {
			if (V.rep > 2000) {
				r.push(makeLink("安装药物制造机", () => {
					V.dispensary = 1;
					V.drugsCost = V.drugsCost * .75;
				}, 20000));
			} else {
				r.push(App.UI.DOM.makeElement("span", "你的声望不足以获得尖端制药技术。", ["note"]));
			}
		} else {
			r.push(`There is a`);
			r.push(App.UI.DOM.passageLink("pharmaceutical fabricator", "Dispensary"));
			r.push(`已接入手术。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.ImplantProductionUpgrade === 0) {
			if (V.rep > 2000) {
				r.push(makeLink("安装植入物制造厂", () => { V.ImplantProductionUpgrade = 1; }, 20000));
			} else {
				r.push(App.UI.DOM.makeElement("span", "你缺乏足够的声望来获取尖端植入体制造技术。", ["note"]));
			}
		} else {
			r.push(`There is a`);
			r.push(App.UI.DOM.passageLink("implant manufactory", "Implant Manufactory"));
			r.push(`已接入手术。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.organFarmUpgrade === 0) {
			if (V.rep > 10000) {
				r.push(makeLink("安装实验性器官农场", () => { V.organFarmUpgrade = 1; }, 70000));
			} else {
				r.push(App.UI.DOM.makeElement("span", "你的声望不足以获得一台实验性器官制造机。", ["note"]));
			}
		} else {
			r.push(`There is a`);
			r.push(App.UI.DOM.passageLink("organ farm", "Organ Farm"));
			r.push(`已接入手术。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.geneticMappingUpgrade >= 2) {
			r.push(`There is a`);
			r.push(App.UI.DOM.passageLink("genetic sequencer", "Gene Lab"));
			r.push(`已接入手术。`);
		} else if (V.geneticMappingUpgrade >= 0) {
			if (V.rep > 14000) {
				r.push(makeLink("安装尖端基因测序仪", () => { V.geneticMappingUpgrade = 2; }, 120000));
			} else {
				r.push(App.UI.DOM.makeElement("span", "你缺乏足够的声望来购买尖端基因测序仪。", ["note"]));
			}
		}
		if (V.geneticMappingUpgrade === 1) {
			r.push(`手术室里有一台老旧的基因测序仪，无疑是从某个旧世界实验室里弄来的。`);
		} else if (V.geneticMappingUpgrade === 0) {
			if (V.rep > 5000) {
				r.push(makeLink("获得一台基础基因测序仪", () => { V.geneticMappingUpgrade = 1; }, 30000));
			} else {
				r.push(App.UI.DOM.makeElement("span", "你的声望不足以购买一台廉价的基因测序仪。", ["note"]));
			}
		}
		App.Events.addNode(el, r, "div");

		r = [];
		switch (V.prostheticsUpgrade) {
			case 0:
				if (V.rep > 8000) {
					r.push(makeLink("安装用于连接和维护假肢的基础设备", () => { V.prostheticsUpgrade = 1; }, 120000));
				} else {
					r.push(App.UI.DOM.makeElement("span", "你缺乏足够的声望来购买安装和维护假肢的基本设备。", ["note"]));
				}
				break;
			case 1:
				r.push(`你拥有用于安装和维护假肢的基础设备。`);
				if (V.rep > 12000) {
					r.push(makeLink("购买高级义体合同", () => { V.prostheticsUpgrade = 2; }, 100000));
				} else {
					r.push(App.UI.DOM.makeElement("span", "你的声望不足以获得高级义体的合同。", ["note"]));
				}
				break;
			case 2:
				r.push(`你拥有用于安装和维护假肢的基础设备，以及一份保证高级假肢供应的合同。`);
				if (V.rep > 16000) {
					r.push(makeLink("购买高科技假肢的契约", () => { V.prostheticsUpgrade = 3; }, 100000));
				} else {
					r.push(App.UI.DOM.makeElement("span", "你的声望不足以获得高科技义肢的合同。", ["note"]));
				}
				break;
			case 3:
				r.push(`你拥有用于安装和维护假肢的先进设备，以及一份保证高科技假肢供应的合同。`);
				if (V.rep > 18000) {
					r.push(makeLink("购买四足义体合同", () => { V.prostheticsUpgrade = 4; }, 100000));
				} else {
					r.push(App.UI.DOM.makeElement("span", "你的声望不足以获得四足义肢的合同。", ["note"]));
				}
				break;
			case 4:
				r.push(`你拥有用于安装和维护假肢的先进设备，以及一份保证四足假肢供应的合同。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.prostheticsUpgrade > 0) {
			if (V.researchLab.level > 0) {
				r.push(`你的顶层公寓配备了一间先进的义体实验室。`);
			} else {
				r.push(makeLink("清空其中一层并安装设备，以便自行制造假肢", () => {
					V.researchLab.level = 1;
					V.researchLab.maxSpace = 5;
				}, 150000));
				r.push(App.UI.DOM.makeElement("div", `购买自行制造假肢的设备很昂贵，但如果你打算制造许多假肢，从长远来看是划算的。`, "indent"));
			}
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.seePreg === 1) {
			if (V.pregnancyMonitoringUpgrade === 0) {
				if (V.rep > 10000) {
					r.push(makeLink("升级孕期监测系统", () => { V.pregnancyMonitoringUpgrade = 1; }, 30000));
				} else {
					r.push(App.UI.DOM.makeElement("span", "你的声望不足以购买改进型妊娠监测系统。", ["note"]));
				}
			} else {
				r.push(`你的妊娠监测系统已大幅升级。`);
			}
		}
		App.Events.addNode(el, r, "div");

		return el;
	}

	function upgrades() {
		const el = new DocumentFragment();
		let r = [];
		App.UI.DOM.appendNewElement("h2", el, "Penthouse Upgrades");

		if (V.servantMilkers !== 1) {
			r.push("你的公寓配备了基本的乳汁收集器，用于哺乳的奴隶。");
			r.push(makeLink("安装更多设备并将其接入液体系统", () => { V.servantMilkers = 1; }, 25000));
		} else {
			r.push(`顶层公寓的每个房间都配备了接入液体系统的挤奶器，让乳房胀满的奴隶可以在任何地方排空。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.boobAccessibility !== 1) {
			if (V.pregAccessibility === 1 || V.ballsAccessibility || V.buttAccessibility) {
				r.push(`你的顶层公寓已经为过于宽大的奴隶扩大了空间，但对拥有巨大乳房的奴隶却没有特别的安排。`);
				r.push(makeLink("Remodel for accessibility", () => { V.boobAccessibility = 1; }, 20000));
			} else {
				r.push(`你的豪宅对拥有巨大乳房的奴隶没有任何特殊的无障碍设施。`);
				r.push(makeLink("Remodel for accessibility", () => { V.boobAccessibility = 1; }, 50000));
			}
		} else {
			r.push(`整个顶层公寓都经过了重新装修，以使拥有巨大乳房的生活更加便利。门框被加宽了，桌子、水槽和其他物品现在都有两个层次：一个在肩膀高度，供奴隶使用；另一个在腰部高度，供他们休息乳房时使用。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.seeHyperPreg === 1) {
			if (V.pregAccessibility !== 1) {
				if (V.boobAccessibility === 1 || V.ballsAccessibility || V.buttAccessibility) {
					r.push(`你的顶层公寓已经扩建，让过宽的奴隶生活更方便，但没有为怀有巨大孕肚的奴隶提供特殊设施。`);
					r.push(makeLink("Remodel for accessibility", () => { V.pregAccessibility = 1; }, 20000));
				} else {
					r.push(`你的顶层公寓没有为怀孕肚子极大的奴隶设置特殊的无障碍设施。`);
					r.push(makeLink("Remodel for accessibility", () => { V.pregAccessibility = 1; }, 50000));
				}
			} else {
				r.push(`整座顶层公寓都经过改造，以便让怀有巨大孕肚的生活更轻松。门道被加宽，桌子、水槽和其他物品如今都设计成能绕开极度膨胀的肚子使用。`);
			}
		}
		App.Events.addNode(el, r, "div");

		if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
			r = [];
			if (V.dickAccessibility !== 1) {
				r.push(`你的顶层公寓没有为拥有巨大阴茎的奴隶设置特殊的无障碍设施。`);
				r.push(makeLink("Remodel for accessibility", () => { V.dickAccessibility = 1; }, 20000));
			} else {
				r.push(`整个顶层公寓都经过了翻新，让拥有巨大阴茎的人生活更加方便。这里有手推车、吊带和背带，可以防止物品拖拽，而且现在也有充足的空间让巨大的生殖器在奴隶必须使用器具、桌子和椅子时占据。`);
			}
			App.Events.addNode(el, r, "div");

			r = [];
			if (V.ballsAccessibility !== 1) {
				if (V.boobAccessibility === 1 || V.buttAccessibility || V.pregAccessibility) {
					r.push(`你的顶层公寓已经扩建，让过宽的奴隶生活更方便，但没有为睾丸巨大的奴隶提供特殊设施。`);
					r.push(makeLink("Remodel for accessibility", () => { V.ballsAccessibility = 1; }, 20000));
				} else {
					r.push(`你的顶层公寓没有为拥有巨大睾丸的奴隶设置特殊的无障碍设施。`);
					r.push(makeLink("Remodel for accessibility", () => { V.ballsAccessibility = 1; }, 50000));
				}
			} else {
				r.push(`整个顶层公寓已经过改造，让拥有巨大睾丸的生活更加轻松。门口已加宽，桌子、水槽和其他物品现在都设计成能容纳巨大的睾丸，排水口已加宽以便过多的精液更容易流走，座椅也经过特别改装，为坐着的奴隶留出充足的空间容纳睾丸。`);
			}
			App.Events.addNode(el, r, "div");

			r = [];
			if (V.buttAccessibility !== 1) {
				if (V.boobAccessibility === 1 || V.dickAccessibility || V.ballsAccessibility) {
					r.push(`你的顶层公寓已经扩建，让过宽的奴隶生活更方便，但没有为臀部巨大的奴隶提供特殊设施。`);
					r.push(makeLink("Remodel for accessibility", () => { V.buttAccessibility = 1; }, 20000));
				} else {
					r.push(`你的顶层公寓没有为拥有巨大臀部的奴隶设置特殊的无障碍设施。`);
					r.push(makeLink("Remodel for accessibility", () => { V.buttAccessibility = 1; }, 50000));
				}
			} else {
				r.push(`整间顶层公寓都已重新改造，让拥有巨大臀部的生活更方便。门口被加宽了，任何能坐的东西现在都额外、额外宽大并经过加固，好让即使最重、最大的屁股也能舒适地坐在上面。`);
			}
			App.Events.addNode(el, r, "div");
		}

		r = [];
		if (V.boobAccessibility > 0 || V.pregAccessibility > 0 || V.dickAccessibility > 0 || V.ballsAccessibility > 0 || V.buttAccessibility > 0) {
			const removeCost = Math.trunc((5000 * (V.boobAccessibility + V.pregAccessibility + V.dickAccessibility + V.ballsAccessibility + V.buttAccessibility)) * V.upgradeMultiplierArcology);
			el.append(makePurchase(`移除无障碍设施改造`, removeCost, "capEx", {
				handler: () => {
					V.boobAccessibility = 0;
					V.pregAccessibility = 0;
					V.dickAccessibility = 0;
					V.ballsAccessibility = 0;
					V.buttAccessibility = 0;
				}
			}));
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.feeder === 0) {
			r.push(makeLink("升级厨房的营养感应系统", () => { V.feeder = 1; }));
		} else {
			r.push(`厨房安装了传感器，以实时优化饮食。`);
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.cockFeeder === 0) {
			r.push(makeLink("用假阳具增强喂养系统", () => { V.cockFeeder = 1; }));
		} else {
			r.push(`厨房通过阴茎发放食物，奴隶必须吸吮这些阴茎才能进食。`);
			r.push(makeLink("Remove them", () => { V.cockFeeder = 0; }, 0));
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.suppository === 0) {
			r.push(makeLink("用来回抽动的 dildo 肛门栓替换毒品分配器", () => { V.suppository = 1; }));
		} else {
			r.push(`厨房使用了可以通过肛交奴隶的dildo吸收的药物，这些dildo会射出药品。`);
			r.push(makeLink("Remove them", () => { V.suppository = 0; }, 0));
		}
		App.Events.addNode(el, r, "div");

		r = [];
		if (V.dairy !== 0) {
			if (V.dairyPiping === 0) {
				r.push(makeLink("安装管道，将乳品间与顶层公寓的其他部分连接起来，用于灌肠玩法", () => { V.dairyPiping = 1; }));
			} else {
				r.push(`顶层公寓各处的龙头供应来自${V.dairyName}的产品，用于灌肠玩法和强制喂食。`);
			}
		} else if (V.dairyPiping === 1) {
			r.push(`顶层公寓各处的多个龙头供应来自${V.dairyName}的产品，用于灌肠游戏和强制喂食。由于没有奶源可抽取，这些龙头目前闲置。`);
		}
		App.Events.addNode(el, r, "div");

		if (V.seePee === 1) {
			r = [];
			if (V.wcPiping === 0) {
				r.push(makeLink("安装管道，将奴隶浴室与顶层公寓的其他部分连接起来，用于水上运动", () => { V.wcPiping = 1; }, 10000));
			} else {
				r.push(`奴隶浴室下方的管道连接到顶层公寓各处的多个水龙头，需要时可放出其中的内容物。`);
			}
			App.Events.addNode(el, r, "div");
		}

		r = [];
		if (V.studio === 0) {
			r.push(makeLink("安装媒体中心，将奴隶视频源转化为色情内容", () => { V.studio = 1; }, 10000));
		} else {
			r.push(`生态建筑的视频系统连接着一个`, App.UI.DOM.passageLink("media hub", "Media Studio"), `可以将奴隶视频流转换成色情内容。`);
		}
		App.Events.addNode(el, r, "div");

		return el;
	}

	function blackMarket() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", el, "Black Market");
		const rep = 10000;

		App.UI.DOM.appendNewElement(
			"div",
			el,
			(V.rep >= rep)
				? App.UI.DOM.passageLink("Visit the market", "The Black Market")
				: `你缺乏${num(rep)}声望，无法受邀进入地下黑市。`
		);
		return el;
	}

	/**
	 * Creates a new link to purchase a facility.
	 *
	 * @param {string} title
	 * @param {function(void):void} handler
	 * @param {number} [cost]
	 * @returns {DocumentFragment}
	 */
	function makeLink(title, handler, cost = 5000) {
		const el = new DocumentFragment();
		cost = Math.trunc(cost * V.upgradeMultiplierArcology);
		el.append(makePurchase(title, cost, "capEx", {
			handler: () => {
				handler();

				V.PC.skill.engineering += .1;
				jQuery(container).empty().append(createPage());
			}
		}));

		return el;
	}
};
