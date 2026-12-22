// cSpell:ignore Cortez

/**
 * @file channel-01-talk.js - FCTV Channel 1: Talk
 *
 * Talk show channel featuring competitive reality shows.
 * Currently airing "Next Top Breeder" competition.
 */

App.Data.FCTV.channels.set(1, {
	tags: {},
	loop: true,
	get intro() {
		const r = [];
		r.push(`当前显示为`);
		if (FCTV.channelCount(1, 12, 'lt')) {
			r.push(`最新一集的`);
		} else {
			r.push(`a repeat of the`);
		}
		r.push(`popular competitive reality`);
		if (FCTV.channelCount(1, 0, 'gt')) {
			r.push(`显示：下一任顶级繁育者。`);
		} else {
			r.push(`展示几名女性市民正在为某样东西竞争的场景。`);
		}
		return r.join(" ");
	},
	episode: [
		{
			get text() {
				const r = [];
				const MSL = App.Entity.facilities.masterSuite.employeesIDs().size;

				r.push(`<p>开场片段展示了一连串美女，她们要么参加各种精心设计的混合竞赛，要么在类似姐妹会的环境中交谈、过着自己的生活。</p>`);
				r.push(`<p>蒙太奇画面之上叠加着旁白的声音，低沉而充满诱惑：“卡纳迪亚生态建筑中最迷人的12位女性正在争夺为生态建筑主人生育子女的特权。克林特·迈尔斯拥有令人向往的基因，而这些女士们决心用她们的子宫和身体来证明自己作为孕育者的价值。而且在卡纳迪亚，对获胜者使用助孕药物没有任何限制，所以本季的竞争异常激烈！已有${V.FCTV.channel.two}位女士已经被无情地淘汰出局，谁将成为卡纳迪亚的……下一个顶级孕育者！？”标题终于弹出，冗余地标注着节目名为‘下一个顶级孕育者：卡纳迪亚’。`);
				if (MSL >= 1 || S.Concubine) {
					r.push(`</p><p>你其实没花多少时间真正看表演；色欲横流的开场、变态的比赛，以及不断谈论的内射，很快就让你`);
					if (MSL >= 1 && S.Concubine) {
						r.push(`<span class="pink">${S.Concubine.slaveName}</span>渴望着从${getPronouns(S.Concubine).possessive}自己的生态城主人那里得到一些关注。当然，住在你卧室里的其他急切奴隶也是如此，局面很快演变成充满情欲的`);
						if (MSL > 1) {
							r.push(`orgy.`);
						} else {
							r.push(`threesome.`);
						}
					} else if (MSL === 0 && S.Concubine) {
						const {his2, him2, he2} = getPronouns(S.Concubine).appendSuffix(`2`);
						r.push(`<span class="pink">${S.Concubine.slaveName}</span> 渴望得到 ${his2} 自己的弧形生态建筑所有者的关注。你训练了 ${him2} 很好，而 ${he2} 知道如何取悦你。你度过了一个比看真人秀电视更有趣的一晚。`);
					} else {
						r.push(`你床上的性奴们渴望得到自己生态建筑主人的关注。你花了一整晚剩下的时间，做了比看真人秀有趣得多的事。`);
					}
				}
				r.push(`</p>`);

				return r.join(" ");
			}
		},
	]
});
