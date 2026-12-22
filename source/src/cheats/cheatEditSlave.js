/**
 * @deprecated we are working on moving this to {@link App.UI.Cheat.cheatEditActor}
 * TODO: @franklygeorge finish moving this
 * @param {FC.SlaveState} slave
 */
App.UI.SlaveInteract.cheatEditSlave = function(slave) {
	const el = new DocumentFragment();
	if (!V.temp.cheatActor) {
		V.temp.cheatActor = clone(slave);
	}

	App.UI.DOM.appendNewElement("h1", el, `作弊编辑 ${slave.slaveName}`);

	el.append(App.Desc.longSlave(asSlave(V.temp.cheatActor)));

	const tabBar = new App.UI.Tabs.TabBar("CheatEditJS");
	tabBar.addTab("档案", "profile", App.StartingGirls.profile(asSlave(V.temp.cheatActor), true));
	tabBar.addTab("体格", "physical", App.StartingGirls.physical(asSlave(V.temp.cheatActor), true));
	tabBar.addTab("上层", "upper", App.StartingGirls.upper(asSlave(V.temp.cheatActor), true));
	tabBar.addTab("更低", "lower", App.StartingGirls.lower(asSlave(V.temp.cheatActor), true));
	if (V.temp.cheatActor.womb.length > 0) {
		tabBar.addTab(V.temp.cheatActor.womb.length > 1 ? 'Fetuses' : 'Fetus', "fetuses", analyzePregnancies(V.temp.cheatActor, true));
	}
	tabBar.addTab("基因", "genes", genes());
	tabBar.addTab("心理", "mental", App.StartingGirls.mental(asSlave(V.temp.cheatActor), true));
	tabBar.addTab("技能", "skills", App.StartingGirls.skills(asSlave(V.temp.cheatActor), true));
	tabBar.addTab("属性", "stats", App.StartingGirls.stats(V.temp.cheatActor));
	tabBar.addTab("色情", "porn", porn());
	tabBar.addTab("关系", "family", App.Intro.editFamily(V.temp.cheatActor, true));
	tabBar.addTab("身体改造", "body-mods", App.UI.bodyModification(asSlave(V.temp.cheatActor), true));
	tabBar.addTab("沙龙", "salon", App.UI.salon(asSlave(V.temp.cheatActor), true));
	if (V.seeExtreme) {
		tabBar.addTab("极端", "extreme", extreme());
	}
	tabBar.addTab("完成", "finalize", finalize());
	el.append(tabBar.render());

	return el;

	function genes() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("h2", el, "基因改造");
		el.append(App.UI.SlaveInteract.geneticMods(asSlave(V.temp.cheatActor)));
		App.UI.DOM.appendNewElement("h2", el, "基因异常");
		el.append(App.UI.SlaveInteract.geneticQuirks(asSlave(V.temp.cheatActor), true));
		return el;
	}

	function finalize() {
		const el = new DocumentFragment();
		App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
			"取消",
			() => {
				delete V.temp.cheatActor;
			},
			[],
			"Slave Interact"
		));
		App.Utils.showSlaveChanges(V.temp.cheatActor, getSlave(V.temp.AS), (val) => App.UI.DOM.appendNewElement("div", el, val), " ");
		App.UI.DOM.appendNewElement("div", el, App.UI.DOM.link(
			"应用作弊修改",
			() => {
				App.Verify.slaveState("V.temp.cheatEditActor", asSlave(V.temp.cheatActor), "主要奴隶池");
				normalizeRelationship();
				overwriteSlave(slave.ID, asSlave(V.temp.cheatActor));
				ibc.recalculate_coeff_id(slave.ID);
				delete V.temp.cheatActor;
			},
			[],
			"Cheat Edit JS Apply"
		));
		return el;
	}

	function normalizeRelationship() {
		if (asSlave(V.temp.cheatActor).relationship !== slave.relationship || asSlave(V.temp.cheatActor).relationshipTarget !== slave.relationshipTarget) {
			if (slave.relationship > 0 && asSlave(V.temp.cheatActor).relationship <= 0) {
				// broke relationship
				const friend = getSlave(slave.relationshipTarget);
				if (friend) {
					friend.relationship = 0;
					friend.relationshipTarget = 0;
				}
				asSlave(V.temp.cheatActor).relationshipTarget = 0;
			} else if (asSlave(V.temp.cheatActor).relationship > 0 && asSlave(V.temp.cheatActor).relationshipTarget !== slave.relationshipTarget) {
				// new relationship target
				const oldFriend = slave.relationship > 0 ? getSlave(slave.relationshipTarget) : null;
				if (oldFriend) {
					// first break this slave's existing relationship, if she had one
					oldFriend.relationship = 0;
					oldFriend.relationshipTarget = 0;
				}
				const newFriend = getSlave(asSlave(V.temp.cheatActor).relationshipTarget);
				if (newFriend) {
					// then break the target's existing relationship, if she had one
					const newFriendFriend = newFriend.relationship > 0 ? getSlave(newFriend.relationshipTarget) : null;
					if (newFriendFriend) {
						newFriendFriend.relationship = 0;
						newFriendFriend.relationshipTarget = 0;
					}
					// then make the new relationship bilateral
					newFriend.relationship = asSlave(V.temp.cheatActor).relationship;
					newFriend.relationshipTarget = V.temp.cheatActor.ID;
				}
			} else if (asSlave(V.temp.cheatActor).relationship > 0) {
				// same target, new relationship level
				const friend = getSlave(slave.relationshipTarget);
				if (friend) {
					friend.relationship = asSlave(V.temp.cheatActor).relationship;
				}
			}
		}
	}

	function extreme() {
		const el = new DocumentFragment();
		const options = new App.UI.OptionsGroup();
		options.addOption("性爱玩偶", "fuckdoll", V.temp.cheatActor)
			.addValue("不是性爱玩偶", 0).addCallback(() => {
				V.temp.cheatActor.clothes = "no clothing";
				V.temp.cheatActor.shoes = "none";
			})
			.addValue("勉强算性爱玩偶", 15).addCallback(() => beginFuckdoll(asSlave(V.temp.cheatActor)))
			.addValue("略微算性爱玩偶", 25).addCallback(() => beginFuckdoll(asSlave(V.temp.cheatActor)))
			.addValue("基础性爱玩偶", 45).addCallback(() => beginFuckdoll(asSlave(V.temp.cheatActor)))
			.addValue("中级性爱玩偶", 65).addCallback(() => beginFuckdoll(asSlave(V.temp.cheatActor)))
			.addValue("高级性爱玩偶", 85).addCallback(() => beginFuckdoll(asSlave(V.temp.cheatActor)))
			.addValue("彻底性爱玩偶", 100).addCallback(() => beginFuckdoll(asSlave(V.temp.cheatActor)))
			.showTextBox();
		el.append(options.render());
		return el;
	}

	function porn() {
		const el = new DocumentFragment();
		const porn = asSlave(V.temp.cheatActor).porn;
		const options = new App.UI.OptionsGroup();
		let option;
		const {him, he} = getPronouns(V.temp.cheatActor);
		options.addOption(`制作${him}色情内容的摄影棚`, "feed", porn)
			.addValue("关闭", 0).off()
			.addValue("开启", 1).on();
		options.addOption(`观众人数`, "viewerCount", porn).showTextBox();
		options.addOption(`消费`, "spending", porn).showTextBox();

		option = options.addOption(`${he} 色情作品以其著称`, "fameType", porn).addValue("无", "none").pulldown();
		for (const genre of App.Porn.getAllGenres()) {
			option.addValue(genre.uiName(), genre.fameName);
		}

		if (porn.fameType !== "none") {
			options.addOption(`声望等级`, "prestige", porn)
				.addValueList([
					["无", 0],
					["有些", 1],
					["有知名度", 2],
					["世界闻名", 3],
				]);
			let genre = App.Porn.getGenreByFameName(porn.fameType);
			let desc_auto = '';
			switch (porn.prestige) {
				case 1:
					desc_auto = `$He在奴隶色情作品中有追随者。${genre.prestigeDesc1}`;
					break;
				case 2:
					desc_auto = `他因$his在奴隶色情业中的职业生涯而闻名。${genre.prestigeDesc2}。`;
					break;
				case 3:
					desc_auto = `$He因$his在奴隶色情业中的职业生涯而举世闻名。${genre.prestigeDesc3}`;
					break;
			}
			options.addOption(`声望描述`, "prestigeDesc", porn)
				.addValue("禁用", 0).off()
				.addValue("自动", desc_auto).off()
				.showTextBox();
		}

		option = options.addOption(`工作室专注的色情内容`, "focus", porn).addValue("无", "none").pulldown();
		for (const genre of App.Porn.getAllGenres()) {
			option.addValue(genre.uiName(), genre.focusName);
		}

		for (const genre of App.Porn.getAllGenres()) {
			options.addOption(`${genre.fameName} 的名望等级`, genre.fameVar, porn.fame).addValue("无", "none").showTextBox();
		}

		el.append(options.render());
		return el;
	}
};
