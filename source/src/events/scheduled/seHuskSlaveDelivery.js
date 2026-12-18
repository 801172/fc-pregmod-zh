App.Events.SEHuskSlaveDelivery = class SEHuskSlaveDelivery extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => V.huskSlaveOrdered === 1
		];
	}

	execute(node) {
		V.huskSlaveOrdered = 0;
		App.UI.StoryCaption.encyclopedia = "Enslaving People";

		const pram = {
			mature: 0, nationality: V.huskSlave.nationality, minAge: V.huskSlave.age, maxAge: V.huskSlave.age, ageOverridesPedoMode: 1
		};
		if (V.huskSlave.race !== "not important") {
			pram.race = V.huskSlave.race;
		}

		/** @type {FC.SlaveState} */
		let husk;
		if (V.huskSlave.sex === 2) {
			husk = GenerateNewSlave("XY", pram);
			husk.boobs = 50;
			husk.boobsImplant = 0;
			husk.boobsImplantType = "none";
		} else {
			husk = GenerateNewSlave("XX", pram);
		}

		husk.slaveName = "Doll";
		husk.birthName = "";
		husk.slaveSurname = "";
		husk.birthSurname = "";
		husk.origin = "你从血肉堆中预订了一个像 $him 一样没有心智的奴隶。";
		applyMindbroken(husk, -100);
		husk.career = "a Fuckdoll";

		if (V.huskSlave.sex === 3) {
			husk.dick = 1;
			husk.foreskin = 2;
			husk.prostate = 1;
			husk.balls = 1;
			if (husk.physicalAge >= V.potencyAge) {
				husk.pubertyXY = 1;
			}
		}
		if (husk.balls > 0) {
			husk.scrotum = husk.balls;
		}
		if (husk.vagina === -1) {
			husk.clit = 0;
		}
		if (V.huskSlave.virgin === 0) {
			husk.anus = 0;
			if (husk.vagina > -1) {
				husk.vagina = 0;
			}
		}

		const {
			he, him
		} = getPronouns(husk);

		App.UI.DOM.appendNewElement("p", node, `有个奴隶前来，符合你提供的描述。`);
		App.UI.DOM.appendNewElement("p", node, `正如所料，${he} 已经完全成了植物人，但这毕竟是你订购的。你没有设施在这种状态下照料 ${him}，所以你应该尽快实施你的计划。或者你可以把 ${him} 送回血肉堆，不过你不会拿回信用点。`, "note");

		node.append(App.Desc.longSlave(husk, {market: "generic"}));

		const choices = [];
		if (V.cash >= V.surgeryCost) {
			choices.push(new App.Events.Result(`接受所提供的奴隶，并联系换体外科医生。`, accept));
		} else {
			choices.push(new App.Events.Result(null, null, `你无法维持 ${him}，因此必须送回 ${him}。`));
		}
		App.Events.addResponses(node, choices);

		function accept() {
			V.temp.husk = husk;
			V.returnTo = V.nextLink;
			Engine.play("Husk Slave Swap Workaround");
			return ``;
		}
	}
};
