App.Mods.SecExp.transportHub = (function() {
	return {
		Init,
		GUI
	};

	function Init() {
		V.SecExp.buildings.transportHub = {
			airport: 1,
			security: 1,
			surfaceTransport: 1,
		};
	}
	function GUI() {
		const frag = new DocumentFragment();
		V.nextButton = "Back";
		V.nextLink = "Main";
		frag.append(
			intro(),
			trade(),
			upgrades(),
		);
		return frag;

		function intro() {
			const div = document.createElement("div");
			const text = [];

			text.push(`你很快到达交通枢纽，源源不断的车辆、人流和货物映入眼帘。该建筑的一部分专用于航空出行，另一部分主要被 ${V.terrain !== "oceanic" && V.terrain !== "marine" ? `monorail station` : `docks`}.`);

			if (V.SecExp.edicts.limitImmigration || V.policies.immigrationRep === -1) {
				text.push(`由于你在移民方面的严格政策，很少有新公民抵达交通枢纽。`);
			} else if (V.SecExp.edicts.openBorders || V.policies.immigrationCash) {
				text.push(`由于您在移民方面的自由政策，交通枢纽挤满了新市民的人流。`);
			}

			App.Events.addNode(div, text, "div", ['scene-intro']);
			App.UI.DOM.appendNewElement("div", div, App.UI.DOM.passageLink(`Decommission the Transport Hub`, "Main", () => {
				delete V.SecExp.buildings.transportHub;

				App.Arcology.cellUpgrade(V.building, App.Arcology.Cell.Market, "Transport Hub", "Markets");
			}), ['indent']);
			return div;
		}

		function trade() {
			const div = document.createElement("div");
			const text = [];

			App.UI.DOM.appendNewElement("h2", div, `Trade`);
			if (V.SecExp.core.trade <= 20) {
				text.push(`贸易<span class="red">几乎不存在。</span>除了供生态建筑内部消费的物资外，几乎没有其他东西穿越自由之城的领地。`);
			} else if (V.SecExp.core.trade <= 40) {
				text.push(`贸易处在<span class="orange">低</span>水平。自由城境内有一些商业活动，但规模有限。`);
			} else if (V.SecExp.core.trade <= 60) {
				text.push(`贸易处于<span class="yellow">积极水平。</span> 除供生态建筑内部消费的物资外，还有大量商业活动。`);
			} else if (V.SecExp.core.trade <= 80) {
				text.push(`贸易处于<span class="limegreen">高水平。</span> 除了供生态建筑内部消费的物资外，还有大量商业活动。`);
			} else {
				text.push(`贸易处于<span class="green">极高水平。</span>持续不断的商业活动流经这座生态建筑。`);
			}
			App.Events.addNode(div, text);
			return div;
		}

		function upgrades() {
			const div = document.createElement("div");
			const price = cost => Math.trunc(cost * V.upgradeMultiplierArcology);
			App.UI.DOM.appendNewElement("h2", div, `Upgrades`);
			div.append(
				airport(),
				V.terrain !== "oceanic" && V.terrain !== "marine"
					? land()
					: sea(),
				security(),
			);
			return div;

			function airport() {
				const div = document.createElement("div");
				const text = [];
				const links = [];

				if (V.SecExp.buildings.transportHub.airport === 1) {
					text.push(`生态建筑的机场相对较小，设备简陋。可以处理一些客流，但不值一提。`);
					links.push(App.UI.DOM.link(`Modernize the airport`, () => {
						V.SecExp.buildings.transportHub.airport = 2;
						cashX(forceNeg(price(5000)), "capEx");

						App.UI.reload();
					}, [], '', `花费${cashFormat(price(5000))}，将增加贸易，但会影响安全。`));
				} else if (V.SecExp.buildings.transportHub.airport === 2) {
					text.push(`这座生态建筑的机场相对较小，但设备相当齐全。它能处理一些交通量，但应付不了太繁忙的运输。`);
					links.push(App.UI.DOM.link(`Enlarge the airport`, () => {
						V.SecExp.buildings.transportHub.airport = 3;
						cashX(forceNeg(price(15000)), "capEx");

						App.UI.reload();
					}, [], '', `花费${cashFormat(price(15000))}，将增加贸易，但会影响安全。`));
				} else if (V.SecExp.buildings.transportHub.airport === 3) {
					text.push(`生态建筑的机场规模不错，设备完善。可以处理相当多的客流。`);
					links.push(App.UI.DOM.link(`进一步现代化改造机场`, () => {
						V.SecExp.buildings.transportHub.airport = 4;
						cashX(forceNeg(price(45000)), "capEx");

						App.UI.reload();
					}, [], '', `花费${cashFormat(price(45000))}，将增加贸易，但会影响安全。`));
				} else if (V.SecExp.buildings.transportHub.airport === 4) {
					links.push(App.UI.DOM.link(`进一步扩建机场`, () => {
						V.SecExp.buildings.transportHub.airport = 5;
						cashX(forceNeg(price(85000)), "capEx");

						App.UI.reload();
					}, [], '', `花费 ${cashFormat(price(85000))}，将增加贸易，但会影响安全。`));
					text.push(`生态建筑的机场规模不错，设备非常完善。可以处理大量客流。`);
				} else {
					text.push(`生态建筑的机场规模巨大，设备非常完善。可以处理数量惊人的客流。`);
				}

				App.Events.addNode(div, text);
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);
				return div;
			}

			function land() {
				const div = document.createElement("div");
				const text = [];
				const links = [];

				if (V.SecExp.buildings.transportHub.surfaceTransport === 1) {
					text.push(`铁路网络陈旧且有限。它能处理一些运输，但无法支撑商业活动。`);
					links.push(App.UI.DOM.link(`Modernize the railway`, () => {
						V.SecExp.buildings.transportHub.surfaceTransport = 2;
						cashX(forceNeg(price(10000)), "capEx");

						App.UI.reload();
					}, [], '', `花费${cashFormat(price(10000))}，将增加贸易，但会影响安全。`));
				} else if (V.SecExp.buildings.transportHub.surfaceTransport === 2) {
					text.push(`铁路网络现代而高效，但覆盖范围有限。它能承担一些运输量，但无法支撑任何规模的商业活动。`);
					links.push(App.UI.DOM.link(`Enlarge the railway`, () => {
						V.SecExp.buildings.transportHub.surfaceTransport = 3;
						cashX(forceNeg(price(25000)), "capEx");

						App.UI.reload();
					}, [], '', `花费${cashFormat(price(25000))}，将增加贸易，但会影响安全。`));
				} else if (V.SecExp.buildings.transportHub.surfaceTransport === 3) {
					text.push(`铁路网现代、高效且覆盖广泛，能够承载相当大的运量。`);
					links.push(App.UI.DOM.link(`进一步现代化改造铁路`, () => {
						V.SecExp.buildings.transportHub.surfaceTransport = 4;
						cashX(forceNeg(price(65000)), "capEx");

						App.UI.reload();
					}, [], '', `花费 ${cashFormat(price(65000))}，将增加贸易，但会影响安全。`));
				} else {
					text.push(`铁路网络技术先进，覆盖范围极广。它能够承担巨大的运输量。`);
				}

				App.Events.addNode(div, text);
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);
				return div;
			}

			function sea() {
				const div = document.createElement("div");
				const text = [];
				const links = [];

				if (V.SecExp.buildings.transportHub.surfaceTransport === 1) {
					text.push(`码头又旧又小。它们能应付一些往来，但不足以支撑商业活动。`);
					links.push(App.UI.DOM.link(`Modernize the docks`, () => {
						V.SecExp.buildings.transportHub.surfaceTransport = 2;
						cashX(forceNeg(price(10000)), "capEx");

						App.UI.reload();
					}, [], '', `花费${cashFormat(price(10000))}，将增加贸易，但会影响安全。`));
				} else if (V.SecExp.buildings.transportHub.surfaceTransport === 2) {
					text.push(`码头现代化且高效，但规模有限。它们能应付一定的运输量，却无法支撑大规模的商业活动。`);
					links.push(App.UI.DOM.link(`Enlarge the docks`, () => {
						V.SecExp.buildings.transportHub.surfaceTransport = 3;
						cashX(forceNeg(price(25000)), "capEx");

						App.UI.reload();
					}, [], '', `花费${cashFormat(price(25000))}，将增加贸易，但会影响安全。`));
				} else if (V.SecExp.buildings.transportHub.surfaceTransport === 3) {
					text.push(`码头现代化、高效且宽阔，能够处理可观的运输流量。`);
					links.push(App.UI.DOM.link(`进一步现代化改造码头`, () => {
						V.SecExp.buildings.transportHub.surfaceTransport = 4;
						cashX(forceNeg(price(65000)), "capEx");

						App.UI.reload();
					}, [], '', `花费 ${cashFormat(price(65000))}，将增加贸易，但会影响安全。`));
				} else {
					text.push(`码头规模庞大且技术先进，能够处理极大的吞吐量。`);
				}

				App.Events.addNode(div, text);
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);
				return div;
			}

			function security() {
				const div = document.createElement("div");
				const text = [];
				const links = [];

				if (V.SecExp.buildings.transportHub.security === 1) {
					text.push(`枢纽的安保仅限于几台摄像头和偶尔巡逻的警卫。`);
					links.push(App.UI.DOM.link(`扩建并升级监控系统`, () => {
						V.SecExp.buildings.transportHub.security = 2;
						cashX(forceNeg(price(15000)), "capEx");

						App.UI.reload();
					}, [], '', `花费 ${cashFormat(price(15000))}，增加维护费用，并会提高安全性。`));
				} else if (V.SecExp.buildings.transportHub.security === 2) {
					text.push(`枢纽的安全由强大的摄像头监控系统保障。`);
					links.push(App.UI.DOM.link(`建立快速反应小队`, () => {
						V.SecExp.buildings.transportHub.security = 3;
						cashX(forceNeg(price(35000)), "capEx");

						App.UI.reload();
					}, [], '', `花费 ${cashFormat(price(35000))}，增加维护费用，并会提高安全性。`));
				} else if (V.SecExp.buildings.transportHub.security === 3) {
					text.push(`枢纽的安全由强大的摄像头监控系统和一支不断巡逻该建筑的快速反应小队保障。`);
					links.push(App.UI.DOM.link(`为建筑添加额外的安保无人机`, () => {
						V.SecExp.buildings.transportHub.security = 4;
						cashX(forceNeg(price(55000)), "capEx");

						App.UI.reload();
					}, [], '', `花费 ${cashFormat(price(55000))}，增加维护费用，并会提高安全性。`));
				} else {
					text.push(`枢纽的安全由强大的摄像头监控系统、不断在建筑内巡逻的快速反应小队，以及在外部巡回的额外安保无人机共同保障。`);
				}

				App.Events.addNode(div, text);
				App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), ['indent']);
				return div;
			}
		}
	}
})();
