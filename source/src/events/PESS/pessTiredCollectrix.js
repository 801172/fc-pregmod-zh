App.Events.pessTiredCollectrix = class pessTiredCollectrix extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.Milkmaid,
			() => App.Entity.facilities.dairy.employeesIDs().size >= 5,
			() => S.Milkmaid.health.condition >= 70,
			() => canAchieveErection(S.Milkmaid),
			() => cumSlaves().length >= 5,
		];
	}

	execute(node) {
		const {
			He,
			he, his, him, himself
		} = getPronouns(S.Milkmaid);
		const {
			heP
		} = getPronouns(V.PC).appendSuffix("P");
		App.Events.drawEventArt(node, S.Milkmaid, "no clothing");

		App.Events.addParagraph(node, [
			`Your milkmaid`,
			App.UI.DOM.slaveDescriptionDialog(S.Milkmaid),
			`今天辛苦了一天。${He}显然筋疲力尽，但${he}似乎认为表现出这种疲惫有失${him}的身份。${He}把${his}下巴抬平，挺直${his}的肩膀，${he}则走向浴室，准备睡前洗个澡。${his}洗完澡后，${he}仔细检查${his}的胯部，看起来像是要开始自慰。但仔细一看，${he}其实正非常轻柔地把止痛乳液按摩进${his}的阴茎，${he}这样做时还微微皱眉。你走进房间时，${He}微微一惊，但当你告诉${him}继续${his}的按摩，并在${he}这样做时告诉你${he}感觉如何后，${He}放松了下来。`
		]);

		const r = [];
		if (canTalk(S.Milkmaid)) {
			const {say: say, title: Master} = getEnunciation(S.Milkmaid);
			r.push(
				Spoken(S.Milkmaid, `"${Master}, 今天我跟很多蠢货发生了关系。乳制品工厂里有${cumSlaves().length}个精液奴隶，我至少每个人都从后面干过一次，大部分人都不止一次。我的可怜的鸡巴现在有点疼，${Master},"`),
				`${he} ${say}s.`
			);
		} else {
			r.push(`${He}用逗趣又露骨的手势表示${his}的阴茎酸痛。${He}费力地掰着${his}的手指计数，让你知道${he}今天操了${cumSlaves().length}个屁眼，其中大多数还不止一次。`);
		}
		r.push(`有这么多奴隶被榨取精液，${he}当然必须努力工作，确保他们中没有一个人不被插入。`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`使用 ${his} 的屁股，同时 ${he} 照看着 ${himself}`, useHim),
			new App.Events.Result(`帮助 ${him} 处理 ${his} 事务`, helpHim)
		]);

		/** @returns {DocumentFragment} */
		function useHim() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`Wordlessly, you`);
			if (V.PC.dick === 0) {
				r.push(`don a strap-on and`);
			}
			r.push(`从${him}身后靠近；第一个碰到${him}的是`);
			if (V.PC.dick === 0) {
				r.push(`the phallus,`);
			} else {
				r.push(`你迅速硬起的阴茎，`);
			}
			r.push(`which pokes against`);
			if (S.Milkmaid.height >= 170) {
				r.push(`紧贴着${his}的肛门，因为${he}足够高，可以站着进行肛交。${He}轻声喘息了一下，并调整了${his}的臀部以接受你的阴茎。`);
			} else {
				r.push(`${his} 的下背部，因为 ${he} 比你矮。${He} 听到一声轻呼，踮起脚尖将 ${himself} 抬高以接受你的阴茎。`);
			}
			r.push(`当${he}感觉到你滑入${his}的身体时，${he}满含忠诚地呜咽着，转过${his}的上半身，好让${he}在${heP}鸡奸${him}的同时亲吻${his} ${getWrittenTitle(S.Milkmaid)}。`);
			if (canTalk(S.Milkmaid)) {
				r.push(
					Spoken(S.Milkmaid, `"原来我做这些的时候是这种感觉，"`),
					`${he} whispers.`
				);
			} else {
				r.push(`${He} 用手势感谢你让 ${him} 感觉自己像那些挤奶者一样。`);
			}
			r.push(`${He}使用乳液自慰，而${he}承受着，每当${he}失控并过度挤压${his}酸痛的阴茎时，${he}都会疼得龇牙咧嘴。完事后，${he}瘫软如泥地倒在浴室地板上，浑身<span class="devotion inc">满足的性疲惫</span>，精液从${his}前面${V.PC.dick === 0 ? "" : " and back"}滴落。`);
			S.Milkmaid.devotion += 4;
			seX(S.Milkmaid, "anal", V.PC, "penetrative");
			App.Events.addParagraph(frag, r);
			return frag;
		}

		/** @returns {DocumentFragment} */
		function helpHim() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`${S.Milkmaid.slaveName}第二天早上${he}到达采集设施时，惊讶地发现你也在那里。既然你已经`);
			if (V.PC.dick === 0) {
				r.push(`使用 strapon 进行 fuck`);
			} else {
				r.push(`balls deep in`);
			}
			r.push(`一个呜咽的挤奶奴的屁股，${he}立刻明白你是来帮忙的。${He}感到<span class="devotion inc">欣慰，</span>并尽${his}最大努力确保你玩得开心。有这么多奴隶被身体束缚着以便他们的后门可用，很难不这样做。${S.Milkmaid.slaveName}尽${his}最大努力使用你旁边的奴隶，以便${he}可以随时提供额外娱乐，而你们俩则继续鸡奸。`);
			S.Milkmaid.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}
	}
};
