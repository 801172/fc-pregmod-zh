
/**
 * Places the mind of the slave at `V.temp.swappingSlave` in a body husk (at `V.temp.husk`) and returns a description of the procedure
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.huskSlaveSwap = function() {
	const node = new DocumentFragment();

	const target = getSlave(V.temp.swappingSlave);
	const oldSlave = clone(target);
	/** @type {FC.SlaveState} */
	const husk = V.temp.husk;
	if (!husk) {
		throw new Error(`V.temp.husk 未被设置`);
	}
	const {
		he
	} = getPronouns(target);

	App.UI.DOM.appendNewElement("p", node, `你把${target.slaveName}和${he}将被转移到的身体固定到远程手术台上，然后退后一步，看着它开始工作。`);
	bodySwap(target, asSlave(husk), false);
	const gps = isInGenePool(husk) ? getGenePoolRecordWriteMode(husk) : undefined;
	if (gps) {
		// not sure what Svornost was trying to accomplish with this, but gps will always be undefined due to how this function is called. So this code should never run, but I left it here just in case - FranklyGeorge
		// special exception to swap genePool since the temporary body lacks an entry. Otherwise we could just call bodySwap using the genePool entries - Svornost
		gps.race = target.race;
		gps.origRace = target.origRace;
		gps.skin = target.skin;
		gps.markings = target.markings;
		gps.eye.origColor = target.eye.origColor;
		gps.origHColor = target.origHColor;
		gps.origSkin = target.origSkin;
		gps.face = target.face;
		gps.pubicHStyle = target.pubicHStyle;
		gps.underArmHStyle = target.underArmHStyle;
		gps.eyebrowHStyle = target.eyebrowHStyle;
	}

	App.Events.addParagraph(node, [
		`在一场确实令人惊叹的手术后，${target.slaveName}恢复得很好。`,
		bodySwapReaction(target, oldSlave)
	]);

	const cost = slaveCost(oldSlave);
	const payout = Math.trunc(cost/3);
	let r = [];
	r.push(`${target.slaveName}的旧躯体被血肉堆以${cashFormat(payout)}买下。`);
	if (target.bodySwap > 0) {
		const origBodyOwner = getSlaves().find(s => s.origBodyOwnerID === target.ID)?.value;
		if (origBodyOwner) {
			origBodyOwner.origBodyOwnerID = 0;
			const {
				he2, him2, his2
			} = getPronouns(origBodyOwner).appendSuffix("2");
			if (origBodyOwner.fetish !== Fetish.MINDBROKEN && origBodyOwner.fuckdoll === 0) {
				if (origBodyOwner.devotion > 20) {
					r.push(`${origBodyOwner.slaveName}看到${his2}的身体永远离去，有些难过。`);
				} else if (origBodyOwner.devotion >= -50) {
					r.push(`${origBodyOwner.slaveName} 发现 <span class="mediumorchid">disturbed</span> 的 ${his2} 身体已经永远消失了，损害了 ${his2} <span class="gold"> 信任你的能力。</span>`);
					origBodyOwner.devotion -= 30;
					origBodyOwner.trust -= 30;
				} else {
					r.push(`${origBodyOwner.slaveName}是<span class="mediumorchid">深感悲痛</span>，因为${he2}再也看不到${his2}的躯体了。所剩无几的${he2}发现，通过<span class="orangered">彻底拒绝你对${him2}的所有权，是一件很容易的事。</span>`);
					origBodyOwner.devotion -= 50;
					origBodyOwner.trust = 100;
				}
			}
		}
	}
	App.Events.addParagraph(node, r);
	target.bodySwap++;
	cashX(payout, "slaveTransfer");
	V.temp.husk = undefined;
	V.temp.swappingSlave = 0;
	return node;
};
