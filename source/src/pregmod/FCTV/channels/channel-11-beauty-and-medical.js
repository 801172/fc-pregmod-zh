// cSpell:ignore exfoliants, maca

/**
 * @file channel-11-beauty-and-medical.js - FCTV Channel 11: Beauty & Medical
 *
 * Health, beauty, and medical enhancement channel featuring infomercials,
 * cosmetic procedures, health products, and medical innovations.
 */

App.Data.FCTV.channels.set(11, {
	loop: true,
	episode: [
		{
			get slaves() {
				const array = [];
				if (S.Concubine) {
					array.push(S.Concubine);
				}
				return array;
			},
			get text() {
				const r = [];
				const {He = '', he = '', him = '', his = '', himself = ''} = S.Concubine ? getPronouns(S.Concubine) : {};
				const {title: Master = ''} = canTalk(S.Concubine) ? getEnunciation(S.Concubine) : {};
				let position = false;

				if (FCTV.channelCount(11, 1, 'gt')) {
					r.push(`, once again,`);
				}
				r.push(`目前正在播放一个推销名为"sag-B-gone"产品的广告，声称能够防止乳房在自身重量下自然下垂。<p>`);
				if (V.purchasedSagBGone === 1) {
					r.push(`你已经犯了订购这个假货产品的错误。虽然它给了你一个很好的借口去抚摸乳房，但你本来就不需要这个借口。</p>`);
					if (S.Concubine && S.Concubine.fetish !== Fetish.MINDBROKEN && canTalk(S.Concubine) && (canSee(S.Concubine) || canHear(S.Concubine))) {
						r.push(
							`<p>`,
							Spoken(S.Concubine, `"我跟你说过这不行的，${Master}。再说你知道这些你随时都能摸！"`),
							`${S.Concubine.slaveName}朝你晃动${his}的胸部。</p>`
						);
					}
				} else {
					if (FCTV.channelCount(11, 1, 'gt')) {
						r.push(`你随时可以订购一个箱子来玩玩。谁知道呢，也许真能行？`);
						if (V.PC.dick !== 0) {
							r.push(`至少它应该能充当不错的润滑剂，用来乳交。`);
						}
					} else {
						r.push(`你随时可以订购一个箱子来玩玩。谁知道呢，也许真能行？`);
						if (V.PC.dick !== 0) {
							r.push(`至少它应该能充当不错的润滑剂，用来乳交。`);
						}
						if (S.Concubine && S.Concubine.fetish !== Fetish.MINDBROKEN && (canSee(S.Concubine) || canHear(S.Concubine))) {
							r.push(`</p><p>`);
							if (S.Concubine.boobs >= 25000) {
								r.push(S.Concubine.slaveName);
								if (hasAnyArms(S.Concubine)) {
									r.push(`pats`);
								} else {
									r.push(`wobbles`);
								}
								r.push(`${his} 填满大腿的乳房，然后轻笑。`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `<p>“这些真的能看出是不是下垂吗？”</p>`));
								} else {
									r.push(`<p>显然，${he}认为${his}的胸部太大，以至于无法判断它们是否下垂。</p>`);
								}
							} else if (S.Concubine.boobs > 2000 && S.Concubine.boobShape === BreastShape.SAGGY) {
								r.push(S.Concubine.slaveName);
								if (hasAnyArms(S.Concubine)) {
									r.push(`hefts`);
								} else {
									r.push(`shakes`);
								}
								r.push(`${his}的乳房，然后让它们重新垂回到平常下垂的位置。`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `<p>“对这些女士来说已经太晚了。不过我怀疑它不会有效，那种产品从来都没用。”</p>`));
								} else {
									r.push(`<p>${He}疑惑地叹了口气。</p>`);
								}
							} else if (S.Concubine.boobs > 2000) {
								r.push(`${S.Concubine.slaveName} 按摩 ${his} 的大乳房。<p>`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `"我怀疑这不会奏效，但如果你想找个借口，根本不需要！"`));
								} else {
									r.push(`${He} 对广告嗤之以鼻，明确表达${his}的怀疑，然后朝你挺起${his}的胸膛。`);
								}
								r.push(`</p><p>${He}向你靠过来，${his}的胸部扑到你的腿上。</p>`);
								position = true;
							} else {
								r.push(S.Concubine.slaveName);
								if (hasAnyArms(S.Concubine)) {
									r.push(`cups`);
								} else {
									r.push(`considers`);
								}
								r.push(`${his} 胸部。</p><p>`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `“真是笑话。我肯定这没用，再说你不觉得它们已经够可爱了吗，${Master}？”`));
								} else {
									r.push(`${He}怀疑地嗤笑一声，然后骄傲地挺起${his}的胸膛。`);
								}
								r.push(`</p><p>${He} bounces ${his} tits for you. You'll have to agree with ${him}; not a bit of sag to them.`);
							}
							if (V.PC.boobs >= 300 && V.PC.boobShape === BreastShape.SAGGY) {
								r.push(`${He} 悄悄地靠近你，低下身在你的乳头亲吻了一下。</p><p>`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `“哦 ${Master}，但愿我们早点听说这件事。” ${He} 感叹道，随后将你的乳头塞入 ${his} 的口中开始吸吮。</p>`));
								} else {
									r.push(`${He} 在怜悯地叹息你的下垂乳房后，开始吸吮你的乳头。</p>`);
								}
								r.push(`你感激对方的关注，但你希望 ${he} 不要过多地关注你的 ${canTalk(S.Concubine) ? "sagging" : "defeated"} 乳房。`);
							} else if (V.PC.boobs >= 200000 && V.PC.boobsImplant === 0) {
								r.push(`${He} 返回到将你的乳房当作休息的地方。</p><p>`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `“${Master}，既然他们本质上就是家具，那形状真的重要吗？不管你怎么做，他们反正就是会——嗯，到处都是。”</p>`));
								} else {
									r.push(`${He} 深深地插入，向各个方向揉捏柔软的肉体。是 ${he} 在嘲笑你像沙发一样的胸部没有形状吗？</p>`);
								}
								r.push(`<p>你假装觉得这是个侮辱，翻身过去，用另一只乳房完全盖住${him}，意图迫使${him}求饶。然而，${he}却选择叫停，享受着${his}身体被温暖的乳房包裹的感觉。</p>`);
							} else if (V.PC.boobs >= 70000 && V.PC.boobsImplant === 0) {
								r.push(`${He} 返回到将你的乳房当作枕头。</p><p>`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `"${Master}，当它们只能被形容为一堆时，形状真的重要吗？反正你也抬不起来，对吧？"</p>`));
								} else {
									r.push(`${He} 缩进得更深，向各个方向揉捏着柔软的肉体。${he} 是在说你的豆袋乳房形状不规则吗？</p>`);
								}
								r.push(`<p>你假装将此视为轻视，翻身过去，用另一只乳房压住${him}，迫使${him}恳求宽恕。只有当${he}已经仔细关注了你那无尽胸脯的每一个${V.showInches === 2 ? "inch" : "centimeter"}时，你才放走${him}。</p>`);
							} else if (V.PC.boobs >= 25000 && V.PC.boobsImplant === 0) {
								r.push(`${He} ${position ? "shifts upright" : "leans over"}，将${his}的头枕在你那巨大的乳房上，然后调整${himself}的位置，亲吻它。</p><p>`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `“当你这样让他们坐在你腿上时，${Master}，他们的形状有关系吗？他们就是会到处溢出来……”</p>`));
									r.push(`${He} 给 ${his} 的枕头一个亲吻，导致你的胸部包裹住 ${his} 的脸。`);
								} else {
									r.push(`你觉得 ${he} 是想说，就算它们下垂了，${he} 也还是会喜欢它们。</p>`);
								}
								r.push(`<p>你把这当作公开邀请，把被子盖在你们两人身上，好在睡前找点乐子。</p>`);
							} else if (V.PC.boobs >= 10000 && V.PC.boobsImplant === 0) {
								r.push(`${He}向你滑近，`);
								if (hasAnyArms(S.Concubine)) {
									if (hasBothArms(S.Concubine)) {
										r.push(`捧着你巨大乳房的下方`);
									} else {
										r.push(`捧着巨大乳房的下方`);
									}
									r.push(`并把${his}的脸埋进你的乳沟里。</p><p>`);
								} else {
									r.push(`将 ${his} 的脸推入你巨大胸部之间的山谷。</p><p>`);
								}
								if (canTalk(S.Concubine)) {
									r.push(`${He} 用 ${his} 的头从峡谷中探出，你的乳房垂落在它的两侧。`);
									r.push(Spoken(S.Concubine, `"哦，${Master}！看看那堆肉山！要不是我知道情况，我还会以为你才需要它呢！"</p>`));
									r.push(`咯咯笑着对${himself}，${he}又回去用脸蹭你的胸。`);
								} else {
									if (canSee(S.Concubine)) {
										r.push(`${He} 看着你，你的胸部滑落到 ${his} 头的两侧。</p>`);
									} else {
										r.push(`${He} 把 ${his} 的头推到他们之间，让你的胸部滑到 ${his} 头的两侧，场面滑稽。</p>`);
									}
									r.push(`${He} 在说你下垂！`);
								}
								r.push(`<p>你把这当作公开邀请，把被子盖在你们两人身上，好在睡前找点乐子。</p>`);
							} else if (V.PC.boobs >= 1400 && V.PC.boobsImplant === 0) {
								r.push(`${He}向你滑近，`);
								if (hasAnyArms(S.Concubine)) {
									r.push(`wraps`);
									if (hasBothArms(S.Concubine)) {
										r.push(`an`);
									} else {
										r.push(`${his}`);
									}
									r.push(`手臂环住你的背，并抓住`);
								} else {
									r.push(`把 ${his} 的头推向`);
								}
								r.push(`你的巨大乳房。</p><p>`);
								if (canTalk(S.Concubine)) {
									r.push(Spoken(S.Concubine, `"哦 ${Master}！感觉你自己可能才需要它！"</p>`));
								} else {
									r.push(`${He} 进一步蹭进你的乳沟。</p>`);
								}
								if (hasAnyArms(S.Concubine)) {
									r.push(`${He}摇晃着你的胸部在${his}`);
									if (hasBothArms(S.Concubine)) {
										r.push(`hands.`);
									} else {
										r.push(`hand.`);
									}
								}
								if (!canTalk(S.Concubine)) {
									r.push(`${He} 在说你下垂！`);
								}
								r.push(`<p>你把这当作公开邀请，把被子盖在你们两人身上，好在睡前找点乐子。</p>`);
							}
						} else if (V.PC.boobs >= 300 && V.PC.boobShape === BreastShape.SAGGY) {
							r.push(`你抚摸着胸部，向下抚摸到乳头。嗯，现在做这种事已经太迟了，没什么帮助了。`);
						} else if (V.PC.boobs >= 25000 && V.PC.boobsImplant === 0) {
							r.push(`你轻拍自己巨大的乳房。你不确定如果乳霜有效，是否真的会被注意到，毕竟你的胸部这么大；更不用说覆盖它们所需的成本了……`);
						} else if (V.PC.boobs >= 1400 && V.PC.boobsImplant === 0) {
							r.push(`你托起自己巨大的乳房。它们非常大，你发誓最近它们似乎有点下垂；也许你可以从这种乳霜中受益……`);
						}
					}
					r.push(`</p><div id="called">`);
					r.push(App.UI.link(
						"Place an order",
						() => {
							V.purchasedSagBGone = 1;
							cashX(forceNeg(Math.trunc(50 * V.upgradeMultiplierTrade)), "PCmedical");
							jQuery("#called").empty().append('你的订单应该会在下周到达。如果广告可信的话，你只需要每天多次将乳霜涂抹在乳房上，它就能防止乳房下垂。');
						}
					));
					r.push(`<i>这将花费 ${cashFormat(Math.trunc(50 * V.upgradeMultiplierTrade))}</i></div>`);
				}

				return r.join(" ");
			}
		},
	]
});

