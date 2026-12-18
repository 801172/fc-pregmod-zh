App.Events.SEBurst = class SEBurst extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	/** Custom casting: all bursting slaves are cast automatically. If no slaves are cast, casting fails and the event does not run. */
	castActors() {
		this.actors = getSlaves().filter(s => burstCheck(s)).map(s => s.ID);
		return this.actors.length > 0;
	}

	execute(node) {
		const artRenderer = V.seeImages && V.seeReportImages ? new App.Art.SlaveArtBatch(this.actors, 2, 0) : null;
		if (artRenderer) {
			node.append(artRenderer.writePreamble());
		}

		for (const slave of this.actors.map(id => getSlave(id))) {
			if (slave.womb.length > 0) {
				node.append(birth(slave, {artRenderer}));
			} else if (getPersonalAttention(slave.ID, "torture") && !onBedRest(V.PC, true)) {
				node.append(torture(slave));
			} else if (getPersonalAttention(slave.ID, "ravish") && !onBedRest(V.PC, true)) {
				node.append(ravish(slave));
			} else {
				node.append(pop(slave));
			}
			removeSlave(slave, {dead: true});
			node.append(App.UI.sectionBreak());
		}

		/**
		 *
		 * @param {FC.SlaveState} slave
		 * @returns {DocumentFragment}
		 */
		function pop(slave) {
			const el = new DocumentFragment();
			const r = [];
			const {
				He, His,
				he, his, him
			} = getPronouns(slave);
			if (artRenderer) {
				App.UI.DOM.drawOneSlaveRight(el, slave, artRenderer);
			}
			r.push(`当${slave.slaveName}在${his}过度充盈的状态下处理${his}的事务时`);
			if (slave.inflation !== 0) {
				r.push(slave.inflationType);
			}
			r.push(`肚子，${he}不禁感到精疲力竭。${His}最近身体状况不佳，而${his}器官内的压力更是雪上加霜。当一阵剧痛穿过${his}腹部中央，${his}体内的负荷危险地转移时，${He}立刻意识到出了问题。`);
			if (slave.inflation !== 0) {
				r.push(`血液和${slave.inflationType}漏出`);
			} else {
				r.push(`Blood leaks`);
			}
			r.push(`从${his}后方喷出，${his}体腔被${his}消化道的内容物填满。${his}紧绷的腹部皮肤因不断积聚的压力而发红。当${he}咽下${his}最后一口气时，${he}向前倒下，${his}重量压在${his}紧绷的胃上。随着一阵喷涌，${he}破裂了，将${him}周围区域淹没在`);
			if (slave.inflation !== 0) {
				r.push(`血、内脏和${slave.inflationType}。`);
			} else {
				r.push(`blood and guts.`);
			}
			el.append(r.join(" "));
			el.append(horrifiedSlaves(slave));
			return el;
		}

		/**
		 *
		 * @param {FC.SlaveState} slave
		 * @returns {DocumentFragment}
		 */
		function torture(slave) {
			const el = new DocumentFragment();
			const r = [];
			const {
				he, his, him
			} = getPronouns(slave);
			if (artRenderer) {
				App.UI.DOM.drawOneSlaveRight(el, slave, artRenderer);
			}
			r.push(`${slave.slaveName}的肚子快撑破了`);
			if (slave.inflation !== 0) {
				r.push(`with ${slave.inflationType},`);
			} else {
				r.push(`as is,`);
			}
			r.push(`所以对它拳打脚踢，看${his}痛苦的反应格外有趣。你重重一击打在${his}绷紧的肚子上，${he}就像世界上最糟糕的皮纳塔一样爆开，把${him}周围溅得到处都是`);
			if (slave.inflation !== 0) {
				r.push(`血、内脏和${slave.inflationType}。`);
			} else {
				r.push(`blood and guts.`);
			}
			r.push(`看来你需要一个新玩具来玩。`);
			el.append(r.join(" "));
			el.append(horrifiedSlaves(slave));
			return el;
		}

		/**
		 *
		 * @param {FC.SlaveState} slave
		 * @returns {DocumentFragment}
		 */
		function ravish(slave) {
			const el = new DocumentFragment();
			const r = [];
			const {
				he, his, him
			} = getPronouns(slave);
			if (artRenderer) {
				App.UI.DOM.drawOneSlaveRight(el, slave, artRenderer);
			}
			r.push(`用充满的${his}去操${slave.slaveName}`);
			if (slave.inflation !== 0) {
				r.push(slave.inflationType);
			}
			r.push(`肚子四处晃荡的感觉棒极了，不过随着这一周接近尾声，${he}开始比平时更频繁地皱眉和呻吟。当你完成一场尤其激烈的`);
			if (canAchieveErection(V.PC)) {
				r.push(`在通过一次激烈的高潮将精液射入${him}后，你注意到${his}的肚子开始缓慢地膨胀起来。当你用几次额外的冲刺将最后一点精液射出时，${his}的腹部在你身下突然爆开，使你猝不及防地摔在${his}毫无生气的尸体上，并掉入了一池`);
				if (slave.inflation !== 0) {
					r.push(`血、内脏和${slave.inflationType}。`);
				} else {
					r.push(`blood and guts.`);
				}
				r.push(`那不是你预料中会发生的事，而且你大概不该继续顶着${him}剩下的部分，而不是去清理干净。`);
			} else {
				r.push(`session, you can't help but notice ${his} belly slowly starting to swell; 说来奇怪，毕竟你并没有把任何东西射进 ${him}. 你一边思忖着这一变化，一边挪动 ${him} 到有利的位置准备再来一轮，结果却让 ${his} 中间那股喷发落在你身上，让你浑身沾满了大量`);
				if (slave.inflation !== 0) {
					r.push(`血、内脏和${slave.inflationType}。`);
				} else {
					r.push(`blood and guts.`);
				}
				r.push(`你躺在那里，目瞪口呆地把${his}的尸体扶直在自己身上，对刚才发生的事难以置信。`);
			}
			el.append(r.join(" "));
			el.append(horrifiedSlaves(slave));
			return el;
		}
	}
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {HTMLElement}
 */
globalThis.horrifiedSlaves = function(slave) {
	const el = document.createElement("p");
	const {his} = getPronouns(slave);
	el.append(`关于那名已故奴隶和 ${his} 的悲惨下场，消息迅速传开，`);
	App.UI.DOM.appendNewElement("span", el, "terrifying", "gold");
	el.append(` your untrusting slaves.`);
	for (const bystander of getSlaves().values()) {
		if (bystander.trust <= 50) {
			if (slave.inflation > 0) {
				bystander.trust -= (Math.pow(slave.inflation, 3) * 5);
			} else {
				bystander.trust -= 10;
			}
		}
	}
	return el;
};
