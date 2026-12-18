App.Events.TFSFarmUpgrade = class TFSFarmUpgrade extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.TFS.schoolPresent === 1,
			() => V.organFarmUpgrade !== 0,
			() => V.TFS.farmUpgrade === 0
		];
	}

	execute(node) {
		let r = [];
		V.TFS.farmUpgradeAsked = V.week;

		r.push(`你又接到了一位年长扶她修女的私人来电，她是住在你的生态建筑中的修女之一; you've given up trying to tell them apart. Unusually, this one has taken a break from the Sisters' constant sexual communion to concentrate on speaking with you, and she looks serious, though she's still a gorgeous naked futa whose boobs fill half the screen, and whose perpetually erect dick pokes insistently into frame.`);
		if (V.PC.slaveSurname) {
			if (V.PC.title) {
				r.push(`"Mr.`);
			} else {
				r.push(`"Ms.`);
			}
			r.push(`${V.PC.slaveSurname},"`);
		} else {
			r.push(`"${V.PC.slaveName},"`);
		}
		r.push(`she says`);
		if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) {
			r.push(`顺从地，"我想恳求你一件事。" 她看起来异常不舒服，但还是鼓起勇气问了。"请，可以使用你的器官农场吗？我们……还不完整。不像你。" 她下意识地抱住自己，双臂将她巨大的乳房压在胸前。"我们……我……想变得像你，我们`);
		} else {
			r.push(`礼貌地说：“我想代表我自己和我的姐妹们请你帮个忙。”她看起来不像年长的姐妹们通常那样自信，但还是鼓起勇气问道：“我们可以使用你的器官农场吗？我们想真正完成我们的转化。我们`);
		}
		if (V.TFS.schoolUpgrade === 3 && V.TFS.compromiseWeek + 15 <= V.week) {
			r.push(`我们有相当便宜的一种来为女孩们培育阴茎，而且我们`);
		}
		r.push(`能支付使用它的费用，但我们没有别的办法获取这种先进技术。"`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`“我知道你可以索要几千信用点，”她继续说道，“但我们已经在给你的折扣，是我们不提前卖掉姐妹所能承受的极限了。`);
		if (V.PC.dick !== 0 && V.PC.vagina !== -1 && V.PC.boobs >= 300) {
			r.push(`我本可以假装独立，让你选择我们该如何进行这件事，但你已经给了我们太多，而且你……如此完美。你说什么我们就做什么。如果你真的愿意赐予我们这份无价之宝，那就由你决定`);
		} else {
			r.push(`对于这份无价之礼，我们能提供的只有你对一个重要问题的决定：`);
		}
		r.push(`我们变形后是否使用避孕措施。”她突然颤抖了一下，被一种莫名的情绪攫住。“不使用避孕措施在某些方面会是个艰难的转变。但多年以后，会有……更多的我们。”`);

		App.Events.addParagraph(node, r);
		r = [];

		r.push(`“请原谅我打电话给您，而不是当面请求您，”她忏悔般地说。“而且无论您作何决定，都请下来看看我们。”`);

		const choices = [];
		choices.push(new App.Events.Result(`允许他们进入，但告诉他们使用避孕措施`, contraception));
		if (V.seePreg !== 0) {
			choices.push(new App.Events.Result(`允许他们进入，并鼓励他们怀孕`, preg));
			if (V.seeHyperPreg === 1) {
				choices.push(new App.Events.Result(`允许他们进入，并鼓励他们接受超量怀孕`, hyperPreg));
			}
			// choices.push(new App.Events.Result(`拒绝，但给予他们更合适的东西`, fitting));
		}
		choices.push(new App.Events.Result(`拒绝`, decline));
		App.Events.addResponses(node, choices);

		function contraception() {
			V.TFS.farmUpgrade = 1;
			return `你表示同意，告诉修女器官农场会接受她们任何一人的种子组织，用于培育卵巢。让你有些意外的是，她听后当场哭了起来，哭得笨拙却可爱。你补充说，你觉得修女们现在的样子就很美，新兵也会继续被她们吸引；她们没必要经历怀孕的艰辛。她花了很长时间才好好向你道谢，随后急忙结束通话，以免自己更加难堪。`;
		}

		function preg() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你表示同意，告诉修女器官农场会接受她们中任何人的种质组织，用于制造卵巢。让你有些意外的是，她可爱又笨拙地哭了起来。你补充说，你认为世界需要更多扶她修女，尤其是像你确信她的许多女儿会有的那样可爱性感的。听到这话，她彻底泣不成声，一只手轻轻抚摸着肚子。她花了很长时间才好好道谢，随后赶紧挂断电话，免得自己更加难堪。`);
			if (V.arcologies[0].FSRestartDecoration === 100 && V.eugenicsFullControl !== 1) {
				r.push(`社会精英<span class="red">震怒</span>，因为你不仅允许这种优生学上的破坏发生，甚至还鼓励它。`);
			}
			V.TFS.farmUpgrade = 2;
			if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1) {
				V.failedElite += 275;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function hyperPreg() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你表示同意，告诉那位修女，器官农场愿意接受她们中任何人的种子组织，用于培育卵巢，只要她们愿意尽可能多地生育孩子。让你有些意外的是，她以可爱却笨拙的方式哭了起来。你补充说，你认为这个世界需要更多扶他修女，尤其是像你确信她无数女儿将会成为的那样可爱又性感的。听到这话，她彻底崩溃了，一只手轻轻抚摸着自己的肚子。她花了很长时间才得体地向你道谢，并匆匆挂断电话，以免让自己更加难堪。`);
			if (V.arcologies[0].FSRestartDecoration === 100 && V.eugenicsFullControl !== 1) {
				r.push(`社会精英 <span class="red">极为愤怒</span>：你不仅允许这种优生学上的败笔发生，还鼓励到如此下作的程度。`);
			}
			V.TFS.farmUpgrade = 3;
			if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1) {
				V.failedElite += 1000;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function fitting() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你拒绝了她的提议，提出新方案，告知修女器官农场将接受她们任何人的种子组织，用于制造睾丸卵巢，这应以非正统方式满足她们的欲望。让你略感意外的是，她以可爱却笨拙的哭泣回应。你补充说，你认为世界需要更多扶她修女，尤其是像你确信她的许多女儿会那般可爱性感的。听到这话，她彻底崩溃，一只手轻轻揉搓自己的睾丸。她花了很长时间才设法好好道谢，并匆忙结束通话，以免进一步难堪。`);
			if (V.arcologies[0].FSRestartDecoration === 100 && V.eugenicsFullControl !== 1) {
				r.push(`社会精英<span class="red">震怒</span>，因为你不仅允许这种优生学上的破坏发生，甚至还鼓励它。`);
			}
			V.TFS.farmUpgrade = 4;
			if (FutureSocieties.isActive('FSRestart') && V.eugenicsFullControl !== 1) {
				V.failedElite += 100;
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function decline() {
			V.TFS.farmUpgrade = -1;
			return `你拒绝了。那位姐妹礼貌地接受了你的决定，但无法掩饰深深的失望。`;
		}
	}
};
