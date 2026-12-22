// cSpell:ignore SensaMaxx, MilkMaxx, Élégance, PheroLure

/**
 * @file channel-17-sextoy-channel.js - FCTV Channel 17: sextoy channel
 */

App.Data.FCTV.channels.set(17, {
	tags: {},
	loop: true,
	intro: `该频道经常播放各种性玩具的电视购物广告。`,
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
				const {He = ''} = S.Concubine ? getPronouns(S.Concubine) : {};
				const {title: Master = ''} = canTalk(S.Concubine) ? getEnunciation(S.Concubine) : {};

				if (V.boughtItem.toys.smartStrapon === 1) {
					r.push(`<p>这是一件高端穿戴式假阳具；事实上，你已经拥有它了，或者至少拥有类似的东西。</p>`);
				} else {
					r.push(`<p>看起来是某种高端的穿戴式阳具。</p>`);
				}
				r.push(`<p>广告继续炫耀产品的功能。"它震颤，它脉动！冷热随心切换！想要肿胀的凸起，还是起伏的环状结构？这种柔软的材质，让这款性玩具能完成一切！我们专利的可调节充血系统，保证能填满任何洞穴，每一次都能带来极度紧缩的压迫感。我们还提到过吗？所有这些刺激都会直接反馈到你体内！每一次深入，都能让你感受到极致的快感。你的伴侣快要高潮了吗？你最好相信，这个玩具会让你也处于边缘，随时准备和他们一起爆发！这款顶级型号甚至允许主人远程操控，根据你最私密的欲望来调整设置。现在立刻下单，只要专属价格 ${(cashFormat(3000))}！</p>`);
				if (V.boughtItem.toys.smartStrapon === 1) {
					if (V.PC.dick === 0 && V.PC.clit < 3) {
						r.push(`<p>你知道自己对此很满意。你的奴隶大概也是。</p>`);
					} else {
						r.push(`<p>虽然有趣，但终究比不上用真正的工具去强奸奴隶。</p>`);
					}
				} else {
					if (V.PC.dick > 0 || V.PC.clit >= 3) {
						r.push(`<p>虽然有趣，但你不得不说自己更喜欢自己的工具。</p>`);
					} else if (FCTV.channelCount(17, 1, 'gt')) {
						if (V.PC.lusty > 0) {
							if (V.PC.vagina >= 0) {
								r.push(`<p>你需要它。即使它不会进入你体内，那些反馈设置对你被欲望冲昏的头脑来说听起来也太美妙了。</p>`);
							} else if (V.PC.anus > 0) {
								r.push(`<p>在欲火迷心的状态下，你忍不住幻想用它填满自己的屁股，看看那些设置到底有多好玩。</p>`);
							} else {
								r.push(`<p>在你充满欲望的状态下，你不禁想到要让这样的玩具带你初次肛交。</p>`);
							}
						} else {
							r.push(`<p>拿它来玩玩可能挺有趣，但听起来你的奴隶会比你自己更享受它。</p>`);
						}
					} else {
						if (V.PC.lusty > 0 && V.PC.vagina === 0) {
							r.push(`<p>你有点想要。振动器在对付奴隶时根本不够，而且在进行过程中使用任何侵入性玩具都会让你失去处女膜。</p>`);
						} else {
							r.push(`<p>拿它来玩玩可能挺有趣，但听起来你的奴隶会比你自己更享受它。</p>`);
						}
						if (S.Concubine && canTalk(S.Concubine) && canSee(S.Concubine) && S.Concubine.fetish !== Fetish.MINDBROKEN) {
							r.push(`<p>${S.Concubine.slaveName} 插话道，`);
							if (S.Concubine.fetish === Fetish.PREGNANCY || S.Concubine.fetish === Fetish.CUMSLUT) {
								r.push(Spoken(S.Concubine, `"什么？没有喷射功能？${Master}，这听起来像它能做所有事情吗？${isVirile(V.PC) ? "Can't even load your cum up in it and fill me up with it" : "It's no fun if it can't cum in me"}..."`));
							} else if (S.Concubine.energy > 95) {
								r.push(Spoken(S.Concubine, `"如果你买下它，我就先做爱！"`));
							} else if (S.Concubine.intelligence + S.Concubine.intelligenceImplant > 15) {
								r.push(Spoken(S.Concubine, `“嗯，看起来它缺少一些功能，比如喷水功能。它应该是智能的，对吧？所以也许里面的所有控制器只是没留出空间？”`));
							} else {
								r.push(Spoken(S.Concubine, `"${Master}，你想的不是我想的吧？呵，你这个下流的${getPronouns(V.PC).girl}。你知道的，我什么都愿意。"`));
								r.push(`${He} 朝你抛了个媚眼，诱惑地微笑。`);
							}
							r.push(`</p>`);
						}
					}
					r.push(`<div id="called">`);
					r.push(App.UI.link(
						"Place an order",
						() => {
							V.boughtItem.toys.smartStrapon = 1;
							cashX(forceNeg(3000), "capEx");
							jQuery("#called").empty().append('你的订单应该会在明早前送到。等它送到后，你的后宫就有得玩了。');
						}
					));
					r.push(`<i>这将花费 ${cashFormat(3000)}</i></div>`);
				}

				return r.join(" ");
			}
		},
	]
});
