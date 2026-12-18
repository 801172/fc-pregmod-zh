/**
 * @file channel-03-home-slave-shopping.js - FCTV Channel 3: 'Home Slave Shopping'
 */

App.Data.FCTV.channels.set(3, {		// NOTE: These slaves are meant to be high quality and expensive, they are the product of the combined slave markets of all the Free Cities. Additionally, they won't follow the player's slave selling policies because they aren'不在PC中被出售's arcology. Because they are purchased, it shouldn't be a balance issue or impact the game like a slave gift.
	tags: {},
	loop: true,
	// @ts-ignore
	disableSelection: true,
	intro: `which is currently streaming 'Home Slave Shopping'. It's a bit strange, shopping for slaves without inspecting them in person, but you have to admit it'挺方便的。再说，你可能会找到一些'在你自己的生态建筑里很难得到'的市场。你在一名奴隶展示结束时开始观看；节目讲了很多细节，而这些并不't always available from shady salesmen at the market. Two hosts are displaying the merchandise and an older male reads details on each slave from a prompter, while a fit female works the slave for the camera to give viewers a good look at what they might purchase.`,
	/**
	 * Generates the outro content for a slave episode, including purchase option and description
	 * @param {object} slave - The slave object being displayed
	 * @param {number} show - The show/episode number, used to calculate price multipliers
	 * @returns {HTMLParagraphElement} A paragraph element containing purchase link and slave description
	 */
	outro: function(slave, show) {
		const p = document.createElement("p");
		let cost = slaveCost(slave);
		if (show < 3 || show > 6) {
			cost *= 1.3;
		} else if (show === 4) {
			cost *= 2;
		} else if (show === 6) {
			cost *= 0.7;
		}
		cost = 500 * Math.trunc(cost / 500);
		p.append(`The offered price is ${cashFormat(cost)}. `);

		if (V.cash >= cost) {
			p.append(
				App.UI.DOM.link(
					"Buy this contract.",
					() => {
						cashX(forceNeg(cost), "slaveTransfer", slave);
						jQuery("#fctv-watch").empty().append(App.UI.newSlaveIntro(slave));
					}
				)
			);
		} else {
			App.UI.DOM.appendNewElement("span", p, `你缺少必要的资金。`, ["red", "note"]);
		}
		p.append(App.Desc.longSlave(slave, {market: "generic"}));
		return p;
	},
	episode: [
		{// premium virgin
			tags: {},
			get slaves() { return [App.Data.FCTV.actors.premiumVirgin]; },
			/**
			 * Generates episode text for premium virgin slave showcase
			 * @param {object} slave - The slave being showcased
			 * @returns {string} HTML formatted episode text
			 */
			text: function(slave) {
				const {He, he} = getPronouns(slave);
				return `<p>"接下来是一位名叫${slave.slaveName}的优质处女。" A bright pink "VV" 符号在屏幕角落闪烁。 "仔细看看吧，因为${he}是著名的人造性奴繁殖计划在阿尔库托斯穹顶城培育出的产品。和他们出售的所有奴隶一样，${he}也是顶级的<span class="pink">double virgin.</span> ${He} has excellent breeding potential, and while ${he} isn't that skilled yet, ${he}'s 的智力不错，并且已经很好地适应性奴隶的生活。"</p>`;
			}
		},
		{// hyperpregnant
			tags: {},
			get slaves() { return [App.Data.FCTV.actors.hyperPregnant]; },
			/**
			 * Generates episode text for hyperpregnant slave showcase
			 * @param {object} slave - The slave being showcased
			 * @returns {string} HTML formatted episode text
			 */
			text: function(slave) {
				const r = [];
				const {his, he, him} = getPronouns(slave);
				r.push(`<p>"Next up, we have ${addA(slave.race)} 生育者，年轻健康，拥有先进的`);
				if (V.seeHyperPreg === 0) {
					r.push(`<i><span class="pink">super pregnancy.</span></i>`);
				} else {
					r.push(`<span class="pink">hyper pregnancy.</span>`);
				}
				r.push(`${slave.slaveName} 非常热衷于生儿育女，甚至已经 ${his} hips surgically widened to help ${him} carry a large brood. Our tests here at HSS show that ${he}'s pregnant with ${slave.pregType} babies!"</p>`);
				return r.join(" ");
			}
		},
		{// superfetation
			tags: {preg: true},
			get slaves() { return [App.Data.FCTV.actors.superfetation]; },
			/**
			 * Generates episode text for superfetation slave showcase
			 * @param {object} slave - The slave being showcased
			 * @returns {string} HTML formatted episode text
			 */
			text: function(slave) {
				const r = [];
				const {girl, his, He, he, him} = getPronouns(slave);
				r.push(`<p>"接下来，我们有一位名叫${slave.slaveName}的特殊奴隶，她颇有天赋，<span class="pink">superfetation!</span> ${He} 可以在怀孕期间再次怀孕！ Isn't that amazing? ${He} may have a few miles on ${him}, 刚刚结束双重妊娠，但拥有那样的特质, ${he}'s more than worth ${his} price if you like your ${girl}总是怀着孕。"</p>`);
				return r.join(" ");
			}
		},
		{// MILF
			tags: {},
			get slaves() { return [App.Data.FCTV.actors.MILF]; },
			/**
			 * Generates episode text for MILF slave showcase
			 * @param {object} slave - The slave being showcased
			 * @returns {string} HTML formatted episode text
			 */
			text: function(slave) {
				const r = [];
				const {He, he} = getPronouns(slave);
				r.push(`<p>"接下来是 ${addA(slave.race)} <span class="pink">MILF.</span> ${He}'已不再年轻，但依然相当迷人。 ${He} 如今已经做了多年奴隶，并且受过良好的训练。 ${He} 还掌握着一系列不错的技能，可以为你所用。 ${He} 有着巨大的乳房和硕大的屁股可供玩弄，但 ${he}'d also make good`);
				if (V.seePreg === 0) {
					r.push(`<i>sandwiches</i>."</p>`);
				} else {
					r.push(`可用作繁育计划的种源。"</p>`);
				}
				return r.join(" ");
			}
		},
		{// discount young hottie
			tags: {},
			get slaves() { return [App.Data.FCTV.actors.youngHottie]; },
			/**
			 * Generates episode text for discount young hottie slave showcase
			 * @param {object} slave - The slave being showcased
			 * @returns {string} HTML formatted episode text
			 */
			text: function(slave) {
				const r = [];
				const {girl, his, he, him} = getPronouns(slave);
				r.push(`<p>"接下来，我们有一项针对一位年轻……的特价折扣优惠 ${slave.race} ${girl}. Unlike our usual stock ${he}'是某个 <span class="red">不听话</span> 的奴隶，但这对你来说意味着省钱，还有驯服新奴隶的全部乐趣。我们得承认 ${his} 的前任主人很难训练 ${him}，但我'm sure you can tell that ${his} body has`);
				if (slave.clit > 4) {
					r.push(`potential, just look at the <span class="pink">clit</span> on ${him}!"</p>`);
				} else {
					r.push(`potential!"</p>`);
				}

				return r.join(" ");
			}
		},
		{// huge balls
			tags: {dicks: true},
			get slaves() { return [App.Data.FCTV.actors.hugeBalls]; },
			/**
			 * Generates episode text for huge balls slave showcase
			 * @param {object} slave - The slave being showcased
			 * @returns {string} HTML formatted episode text
			 */
			text: function(slave) {
				const r = [];
				const {his, He} = getPronouns(slave);
				r.push(`<p>"接下来是${addA(slave.race)}的精液奶牛。看看那对<span class="pink">巨大的睾丸。</span> 这个奴隶还植入了刺激前列腺的荷尔蒙装置，以进一步提升 ${his} 的精液产量。 ${He} 是你乳制品工厂，甚至是你自己的厨房奶酪工坊的完美选择！"</p>`);
				r.push(`<p>协助展示奴隶的女子向镜头展示她的手; it'的阴茎上覆盖着一层粘稠的预射精液，因为处理了那个精液牛。's equipment.</p>`);
				return r.join(" ");
			}
		},
		{// mpreg dickgirl
			tags: {dicks: true, preg: true},
			get slaves() { return [App.Data.FCTV.actors.mpreg]; },
			/**
			 * Generates episode text for mpreg dickgirl slave showcase
			 * @param {object} slave - The slave being showcased
			 * @returns {string} HTML formatted episode text
			 */
			text: function(slave) {
				const {girl, his, he, him} = getPronouns(slave);
				return `<p>"接下来，我们有一位强壮的年轻…… ${slave.race} ${girl} that retains ${his} cock and balls. ${slave.slaveName} has something that makes ${him} special: thanks to medical science ${he}'s got a <span class="pink">functional ass womb.</span> 没错各位，这个奴隶有生育能力，只要授精就能怀上 ${his} asshole. That's pretty amazing, to be honest, and exceptionally rare. Don't let this opportunity slip by!"</p>`;
			}
		},
	]
});
