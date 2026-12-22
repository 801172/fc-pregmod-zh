App.Events.PCoupCollaborationChoice = class PCoupCollaborationChoice extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => getTraitor().actor !== 0
		];
	}

	execute(node) {
		let r = [];
		const traitor = getTraitor();
		const traitorActor = traitor.actor;
		if (traitorActor === 0) { // for typing
			return node;
		}
		const {
			He,
			his, he, him, himself
		} = getPronouns(traitorActor);

		const {say: say, title: Master} = getEnunciation(traitorActor);

		V.nextButton = "Continue";

		r.push(`自由之女下一次与你通讯，是请求进行一次实时视频通话。你接受了，却惊讶地发现自己面对的是${traitorActor.slaveName}的`);
		if (traitor.type === "horror") {
			r.push(`恐惧的表情。`);
		} else if (traitor.type === "broken") {
			r.push(`面容恢复了清明；看来${his}的意识已经回到了${him}身上。`);
		} else {
			r.push(`脸上。`);
		}
		r.push(`${He}看上去大不相同，没有任何可见的改造，穿着实用朴素的衣服，但其实就是${him}。`);

		App.Events.addParagraph(node, r);
		r = [];

		if (traitor.type === "agent") {
			if (traitorActor.intelligence + traitorActor.intelligenceImplant >= 100) {
				if (canTalk(traitorActor)) {
					r.push(
						Spoken(traitorActor, `"Hello, ${Master},"`),
						`${he} ${say}s 简单地。`,
						Spoken(traitorActor, `“很快就要开始了。女儿们让我打电话给你，让你乖乖配合。她们想要的只是你安保系统的访问代码，而且她们相信我一定能拿到。你还不信任我吗？我向你保证，把代码交给我，让我亲手交给她们，这绝对是你唯一正确的选择。”`),
						`${He}盯着镜头，尽力向${his}传达${his}请求背后的深层含义。`,
						Spoken(traitorActor, `"可能会很艰难，但我保证我们会挺过去的。"`)
					);
				} else {
					r.push(`${He} 示意女儿们即将到来，且 ${he} 被委派来争取你的合作。${He} 解释说，他们希望 ${him} 替他们拿到你的安全密码，并完全相信 ${he} 会成功。${He} 发誓说，你把密码交给 ${him} 不会犯错，等一切结束后你们会重聚。`);
				}
				traitor.type = "trapper";
			} else if (traitorActor.intelligence + traitorActor.intelligenceImplant < 0) {
				if (canTalk(traitorActor)) {
					r.push(
						Spoken(traitorActor, `"${Master},"`),
						`${he}${say}s，${his}的声音里带着惊慌，`,
						Spoken(traitorActor, `“他们正冲你而来。他们想要你的访问代码，好更容易找到你，但现在你知道不能相信他们了！”`),
						`${He} 在 ${he} 被拖出画面时设法喊道，`,
						Spoken(traitorActor, `“别让他们抓住你，${Master}！让他们知道谁才是老大！”`)
					);
				} else {
					r.push(`${He}匆忙打手势说他们正冲你而来，你做什么都无法阻止他们。${He}还没来得及比划完让你准备防御的恳求，就被拖出了画面。`);
				}
				traitor.type = "hostage";
			} else if (traitorActor.intelligence + traitorActor.intelligenceImplant < -50) {
				if (canTalk(traitorActor)) {
					r.push(
						Spoken(traitorActor, `"Hello, ${Master},"`),
						`${he} ${say}s 简单地。`,
						Spoken(traitorActor, `“很快就开始了。女儿们让我打电话向你求助。他们只需要你的安保系统的访问密码。他们会让你活命，${Master}，甚至让你带走你的钱。但生态建筑和奴隶必须获得自由。”`),
						`${He} 有些犹豫。`,
						Spoken(traitorActor, `"${Master}，我喜欢自由。但我不想看到你被杀。求求你，答应吧。"`)
					);
				} else {
					r.push(`${He}示意女儿们即将到来，并说有人问${he}你是否愿意提供协助。${He}解释说，作为交换安全代码的条件，你可以活下来并带着财富逃离，但会失去你的奴隶和生态建筑。${He}犹豫了一下，然后恳求你先救自己。`);
				}
				traitor.type = "standard";
			} else {
				if (canTalk(traitorActor)) {
					r.push(
						Spoken(traitorActor, `"Hello, ${Master},"`),
						`${he} ${say}s 简单地。`,
						Spoken(traitorActor, `“很快就开始了。女儿们让我打电话向你求助。他们只需要你的安保系统的访问密码。他们会让你活命，${Master}，甚至让你带走你的钱。但生态建筑和奴隶必须获得自由。你可不想在他们清理奴隶主的时候还在场。”`),
						`${He}有些犹豫，不确定谁可能在听。`,
						Spoken(traitorActor, `"${Master}，我不想看到你被杀。求求你，求求你想想你面对的是谁。"`),
						`${He}凝视着镜头，恳求你做出正确的选择。`
					);
				} else {
					r.push(`${He} 打手势表示女儿们正在赶来，并且 ${he} 被问及你是否愿意提供协助。${He} 解释说，作为安全代码的交换，你将被允许活下来并带着财富逃离，但会失去你的奴隶和生态建筑。${He} 凝视着镜头，恳求你不要相信 ${his} 的话。`);
				}
			}
		} else if (traitor.type === "horror") {
			if (canTalk(traitorActor)) {
				r.push(
					Spoken(traitorActor, `"${Master},"`),
					`${he} 挣扎着${say}，`,
					Spoken(traitorActor, `"女儿们让我给您打电话，请您帮忙。"`),
					`${He} 深吸一口气，使 ${himself} 镇定下来。`,
					Spoken(traitorActor, `"他们需要你安保系统的访问密码。"`),
					`${He} 提出这种请求时畏缩了一下。`,
					Spoken(traitorActor, `“他们会让你活下来的，${Master}，他们甚至会让你带走你的钱。但生态建筑和奴隶，那些必须获得自由。”`),
					`${He} 有些犹豫。`,
					Spoken(traitorActor, `“${Master}，我喜欢自由。但我不想再和你有任何瓜葛了。求求你，求求你同意吧。”`)
				);
			} else {
				r.push(`${He} 颤抖地打手势表示女儿们正在赶来，并且 ${he} 被问及你是否愿意提供协助。${He} 解释说，作为安全代码的交换，你将被允许活下来并带着财富逃离，但会失去你的奴隶和生态建筑。${He} 犹豫了一下，然后请求你接受这笔交易，这样你们就再也不必见面了。`);
			}
		} else if (traitor.type === "defiant") {
			if (canTalk(traitorActor)) {
				r.push(
					Spoken(traitorActor, `"Hello, ${Master},"`),
					`${he} ${say}s 简单地。`,
					Spoken(traitorActor, `“很快就要开始了。那些女儿们让我打电话找你，求你帮忙。她们只需要你安保系统的访问代码。你能够活下来，${Master}，甚至还能保住你所有的钱。但那座生态建筑和里面的奴隶，都会被交出去。”`),
					`${He} 有些犹豫。`,
					Spoken(traitorActor, `“${Master}，我喜欢自由。但我不想看到你被他们杀死。求求你，求求你同意吧。”`)
				);
			} else {
				r.push(`${He} 打手势表示女儿们很快就会到来，并且 ${he} 被问及你是否会顺从她们的要求。${He} 解释说，作为安全代码的交换，你将被允许活下来并带着财富逃离。${He} 强调否则她们会杀了你。`);
			}
		} else {
			if (canTalk(traitorActor)) {
				r.push(
					Spoken(traitorActor, `"Hello, ${Master},"`),
					`${he} ${say}s 简单地。`,
					Spoken(traitorActor, `“很快就开始了。女儿们让我打电话向你求助。他们只需要你的安保系统的访问密码。他们会让你活命，${Master}，甚至让你带走你的钱。但生态建筑和奴隶必须获得自由。”`),
					`${He} 有些犹豫。`,
					Spoken(traitorActor, `"${Master}，我喜欢自由。但我不想看到你被杀。求求你，答应吧。"`)
				);
			} else {
				r.push(`${He}示意女儿们即将到来，并说有人问${he}你是否愿意提供协助。${He}解释说，作为交换安全代码的条件，你可以活下来并带着财富逃离，但会失去你的奴隶和生态建筑。${He}犹豫了一下，然后恳求你先救自己。`);
			}
		}

		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`传输代码`, transmit),
			new App.Events.Result(`拒绝`, refuse)
		]);

		function transmit() {
			const frag = new DocumentFragment();
			let r = [];
			if (traitorActor === 0) { // for typing. Why the fuck do I have to do this for a nested function.
				return node;
			}
			r.push(`你将访问代码传输到你的安保系统。`);
			if (traitor.type === "agent") {
				r.push(`${traitorActor.slaveName}默默皱眉，泪水开始在${his}眼中打转。`);
			} else if (traitor.type === "trapper") {
				r.push(`${traitorActor.slaveName} 微笑着向你道谢。"我不会让你失望的。"`);
			} else if (traitor.type === "hostage") {
				r.push(`你不知道这是否会减轻 ${traitorActor.slaveName} 将要承受的后果。`);
			} else if (traitor.type === "horror") {
				r.push(`${traitorActor.slaveName} 温顺地向你道谢，然后匆匆离开画面。`);
			} else if (traitor.type === "defiant") {
				r.push(`${traitorActor.slaveName}微笑着向你道谢。"我希望你能在袭击中活下来，${PoliteRudeTitle(traitorActor)}。"`);
			} else {
				r.push(`${traitorActor.slaveName}微笑着感谢你。"你做了正确的决定，${Master}。我爱你。"`);
			}
			V.collaboration = 1;

			App.Events.addParagraph(frag, r);
			return frag;
		}

		function refuse() {
			return `你没有说一句话就挂断了视频通话。从你的办公桌，你可以访问整个弧形建筑中成千上万的视频画面；画面中显示着男男女女在工作、睡觉、吃饭、聊天、发生性关系。你不禁想知道其中有多少人有计划，他们的计划又是什么。`;
		}
	}
};
