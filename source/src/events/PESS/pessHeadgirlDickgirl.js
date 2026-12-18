App.Events.pessHeadgirlDickgirl = class pessHeadgirlDickgirl extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => !!S.HeadGirl,
			() => canPenetrate(S.HeadGirl),
			() => S.HeadGirl.balls > 0
		];
	}

	actorPrerequisites() {
		return [[
			s => s.ID !== V.HeadGirlID,
			s => s.devotion <= 20
		]];
	}

	execute(node) {
		const {
			He,
			he, his, him, himself, girl
		} = getPronouns(S.HeadGirl);
		const subSlave = getSlave(this.actors[0]);
		const {
			he2, his2, him2, himself2,
		} = getPronouns(subSlave).appendSuffix("2");

		App.Events.drawEventArt(node, [S.HeadGirl, subSlave], "no clothing");

		App.Events.addParagraph(node, [
			App.UI.DOM.combineNodes(App.UI.DOM.slaveDescriptionDialog(S.HeadGirl), ","),
			`尽管${girl}是一名忠诚且性方面易于接受的奴隶，却仍有一根充满阳刚之气的阴茎。${He}在履行${his}班长职责时，使用它毫不害羞。${subSlave.slaveName}显然犯了些小过错，现在正在为此付出代价。${S.HeadGirl.slaveName}让${him2}仰面躺在桌上，${his2}背贴着桌面，${his2}无助地`
		]);
		const r = [];
		if (V.seeRace === 1) {
			r.push(`${subSlave.race}`);
		}
		r.push(`${canPenetrateThroat(S.HeadGirl) ? `throat` : `mouth`} serving as a hole for ${S.HeadGirl.slaveName} to fuck`);
		if (V.seeRace === 1) {
			r.push(`与 ${his2} ${S.HeadGirl.race} 阴茎`);
		}
		r.push(`当 ${S.HeadGirl.slaveName} 轻柔地拍打 ${subSlave.slaveName} 的乳头、乳房和`);
		if (subSlave.dick > 0 && !canAchieveErection(subSlave)) {
			r.push(`limp dick.`);
		} else if (subSlave.dick > 0) {
			r.push(`defenseless dick.`);
		} else if (subSlave.clit > 0) {
			r.push(`big clit.`);
		} else {
			r.push(`mons.`);
		}
		r.push(`与此同时，你的首席女奴详细讲述${subSlave.slaveName}的缺点，以及${he2}必须如何运用${himself2}来更好地服侍你。`);
		App.Events.addParagraph(node, r);

		App.Events.addResponses(node, [
			new App.Events.Result(`称赞你首席女孩的努力，并鼓励 ${him}`, encourage),
			new App.Events.Result(`指示你的首席女奴给予那个奴隶特别关照`, special)
		]);

		function encourage() {
			const frag = new DocumentFragment();
			let r = [];
			r.push(`当你走进房间给${S.HeadGirl.slaveName}一些正向激励时，${he}呻吟起来，弓起${his}的背，把${his}精液射进${subSlave.slaveName}正在干呕的喉咙里`);
			if (V.seeRace === 1) {
				r.push(`${subSlave.race}`);
			}
			r.push(`喉咙。 ${S.HeadGirl.slaveName} 立即以完美的礼仪向你问候，尽管 ${his} 最近刚刚达到高潮，并递出 ${subSlave.slaveName}`);
			if (subSlave.earShape === "none") {
				r.push(`后脑勺上的一记快巴掌`);
			} else {
				r.push(`一记令人痛苦的弹耳`);
			}
			r.push(`当${he2}在${S.HeadGirl.slaveName}看来没有足够快地照做时。你告诉${S.HeadGirl.slaveName}，${he}是个出色的首席女奴，而且如果${he}继续好好运用${himself}，${he}会为你这个奴隶主带来荣誉。${He}看起来有些惊讶，但还是得体地感谢了你。只是因为生态建筑的监控系统，你才知道，当你转身离开时，一滴眼泪从${his}眼中滑落，滚下${his}漂亮的脸颊`);
			if (V.seeRace === 1) {
				r.push(`${S.HeadGirl.race}`);
			}
			r.push(`脸颊。在接下来的一周里，任何偷懒的人都逃不过${his}的怒火。<span class="devotion inc">你顶层公寓里的每一个奴隶都已被更彻底地驯服，顺从你的意志。</span>`);
			seX(S.HeadGirl, "oral", V.PC, "penetrative");
			for (const slave of getSlaves().values()) {
				if (assignmentVisible(slave)) {
					slave.devotion += 2;
				}
			}
			App.Events.addParagraph(frag, r);
			return frag;
		}

		function special() {
			subSlave.devotion += 15;
			seX(S.HeadGirl, "oral", subSlave, "penetrative", 5);
			return `下次你见到 ${S.HeadGirl.slaveName}, you ask what ${subSlave.slaveName} did. It seems ${he2} did not complete ${his2} 以足够的速度完成了分配的任务，并进一步加剧了 ${his2} sin by talking back to ${S.HeadGirl.slaveName} when ${he} pointed this out. You observe that if ${he2} continues to fail to clean, ${he2} can do it with ${his2} tongue; and that if ${he2} continues to fail to be polite, ${he2} can clean ${S.HeadGirl.slaveName}'s${(V.seeRace === 1) ? ` ${S.HeadGirl.race}` : ``} 用${his2}的舌头舔遍身体。你的女班长咧嘴一笑，点头表示${his}理解。这是<span class="hotpink">那个不听话的婊子不会很快忘记的一周。</span>`;
		}
	}
};
