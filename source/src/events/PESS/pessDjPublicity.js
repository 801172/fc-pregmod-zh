App.Events.pessDjPublicity = class pessDjPublicity extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.DJ,
			() => App.Entity.facilities.club.employeesIDs().size >= 5,
			() => S.DJ.face > 95,
			() => S.DJ.skill.entertainment >= 100,
		];
	}

	execute(node) {
		const {
			He,
			he, his, him, himself, girl
		} = getPronouns(S.DJ);
		App.Events.drawEventArt(node, S.DJ);

		App.Events.addParagraph(node, [
			`Your DJ`,
			App.UI.DOM.slaveDescriptionDialog(S.DJ),
			`是个极其漂亮的${girl}。你的租户中，无论男女，很少有人会拒绝在${V.clubName}与${him}共度一夜。需求如此之大，以至于${he}必须谨慎地让${himself}只接待最重要的人物，让你那些较次要的市民只能看到${his}的身体、听到${his}的跳动声。其中少数人如此痴迷，以至于把赢得${his}的青睐视为晋升的主要好处，期盼着有一天${S.DJ.slaveName}会屈尊关注地板上的他们，以此标记他们人生的成功。从许多方面来说，${S.DJ.slaveName}的面容就是${V.arcologies[0].name}的面容。`
		]);
		const faceCash = 1000;
		const prestigeCash = 10000;
		const choices = [];
		choices.push(new App.Events.Result(`让${him}成为广告宣传的门面`, face, `此选项将花费${cashFormat(faceCash)}`));
		choices.push(new App.Events.Result(`把${him}独占一周`, selfish));
		if (S.DJ.prestige === 0) {
			choices.push(new App.Events.Result(`公开强调${him}，目的是让${him}出名`, prestige, `此选项将花费${cashFormat(prestigeCash)}`));
		}

		App.Events.addResponses(node, choices);

		function face() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`你把${him}带到一处漂亮的阳台上，让${him}进行了一场长时间的拍摄。${He}完全不知道你在计划什么，但${he}足够熟练，并不需要知道。${He}换上不同的服装，变换妆容，甚至为镜头切换不同的人格形象，拍出了数百张优雅、性感而引人注目的照片。拍摄结束后，你打发${him}回俱乐部，${he}显然对此不以为意。然而第二天早上，你带${him}走上了俱乐部。当你们俩——${getWrittenTitle(S.DJ)}和DJ——来到主俱乐部时，`);
			if (canSee(S.DJ)) {
				r.push(`${he} 突然停住，因为 ${he} 看到了`);
			} else {
				r.push(`你确保向${him}详细而露骨地描述……上所显示的内容`);
			}
			r.push(`主广告牌屏幕上。${he}就在那里，华丽而奢靡，`);
			if (V.showInches === 2) {
				r.push(`thirty feet`);
			} else {
				r.push(`ten meters`);
			}
			r.push(`身材高挑，向观者投去一道撩人的目光。${He} 只失控了短短一瞬，但那真是相当关键的一瞬：${he} 哭得颇不体面，`);
			if (canTalk(S.DJ)) {
				const {say: say, title: Master} = getEnunciation(S.DJ);
				r.push(
					`${say}ing a sobbing`,
					Spoken(S.DJ, `在你耳边说“我爱你，${Master}”`)
				);
			}
			r.push(`然后给了你一个<span class="devotion inc">湿吻。</span>随后${he}跑过去站在屏幕下，回头看你，做出<span class="reputation inc">完美无瑕</span>的模仿，就像站在广告牌下的${he}那样，然后朝${himself}微微笑了笑。`);
			cashX(-faceCash, "event", S.DJ);
			repX(2500, "event", S.DJ);
			S.DJ.devotion += 4;
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function selfish() {
			S.DJ.devotion += 4;
			S.DJ.trust += 4;
			repX(500, "event", S.DJ);
			return `独占与奴役之间的相互作用远不止复杂。 ${S.DJ.slaveName}'最狂热的信徒们惊愕地发现 ${him} nowhere but by your side for the whole week. Their reaction is mixed: awe, envy, resentment; but mostly <span class="reputation inc">renewed respect</span> that ${he} is your creature, and yours alone. A lesser slave might show off the particularity you show ${him}, 给人以你关心……的印象，从而让你蒙羞 ${him} as more than a slave. ${He} 然而绝非低等的奴隶，并且完全明白你们二人作为……必须走的那条细线 ${getWrittenTitle(S.DJ)} and slave. ${He} makes <span class="devotion inc">painstakingly</span> 通过每一个公开的眼神和手势清楚地表明 ${he} is yours as a matter of <span class="trust inc">trust</span> 而非出于爱情。`;
		}

		function prestige() {
			cashX(-10000, "event", S.DJ);
			repX(2500, "event", S.DJ);
			S.DJ.prestige = 1;
			return `在接下来的一周里，${he}将进行宣传巡回。这与自由名人的做法略有不同，但仅仅是允许${him}接受采访，就足以展示你对${his}忠诚度的信心，人们<span class="reputation inc">会注意到这一点。</span> ${He}将<span class="prestige inc">永远铭记</span>，作为首批在媒体面前公开并清晰地解释为何${he}喜欢成为你的财产的奴隶之一。${He}在做这件事时看起来也很好。`;
		}
	}
};
