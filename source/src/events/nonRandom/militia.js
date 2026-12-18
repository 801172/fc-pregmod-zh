App.Events.PMilitia = class PMilitia extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	get eventName() {
		return "Militia";
	}

	execute(node) {
		let r = [];
		const dronesTooCost = 5000;
		const selfAloneCost = 2000;
		r.push(`外部世界持续恶化。自由城是旧世界煽动者们的热门目标，他们想为躁动不安的民众找一个方便的替罪羊来憎恨。自由城最初建立时，并没有太多考虑一旦有必要该如何防御。但最近，主要市民开始担心有朝一日会有蛮族兵临城下。有人建议，有产市民应当组建民兵。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(`这个建议听起来荒唐，但其实并没有那么离谱。仅凭你生态建筑的安保无人机，只要稍加改造用于此目的，就能构成一支强大的防御力量。然而，无政府的自由城市不太可能让这项建议超越礼貌性提议的层面。`);
		App.Events.addParagraph(node, r);
		r = [];

		r.push(App.UI.DOM.makeElement("span", `这是独一无二的机会。`, "bold"));
		r.push(`如果没有这次安全恐慌，你不太可能说服任何自由散漫的租户甚至靠近致命武装无人机。`);
		App.Events.addParagraph(node, r);

		const responses = [];
		if (V.arcologyUpgrade.drones === 1) {
			responses.push(new App.Events.Result(`武装你自己和你的无人机`, armDrones, `这将花费 ${cashFormat(dronesTooCost)}`));
		}
		responses.push(new App.Events.Result(`Arm yourself`, armOnlySelf, `这将花费 ${cashFormat(selfAloneCost)}`));
		responses.push(new App.Events.Result(`Ignore this foolishness`, ignore));

		App.Events.addResponses(node, responses);

		function armDrones() {
			let r = [];
			r.push(`在充满不确定性的时代，公众爱戴保护他们的人。因此，除了公开为自己购置最新的武器和装甲外，你还更新了生态建筑群的无人机系统。安保无人机的防暴炮可以为了便于维护而更换，因此很容易为它们配备可交替使用的致命武器，在必要时切换。${V.arcologies[0].name} 成为了自由城市中防护最严密的地区之一。<span class="green">你的声望大幅提升。</span>`);
			unlock();
			repX(4000, "event");
			cashX(-dronesTooCost, "event");
			V.personalArms = 3;
			V.PC.skill.combat = Math.max(V.PC.skill.combat, 30);
			return r;
		}

		function armOnlySelf() {
			let r = [];
			r.push(`在不确定的时期，公众敬仰那些展现出力量的人。于是，你为自己购置了一些最新的盔甲和武器，并确保它们陈列在办公室的玻璃柜中清晰可见。你的许多较富有的租户也纷纷效仿。其中一些人甚至以你为榜样，每周练习使用这些器具一次。<span class="green">你的声望提高了。</span>`);
			unlock();
			repX(1500, "event");
			cashX(-selfAloneCost, "event");
			V.personalArms = 1;
			V.PC.skill.combat = Math.max(V.PC.skill.combat, 30);
			return r;
		}

		function ignore() {
			let r = [];
			r.push(`毫无疑问，这种恐慌性的风潮会过去。你无视了争议。几天后，民兵的话题就从公众心中淡去了。`);
			unlock();
			V.personalArms = 0;
			return r;
		}

		function unlock() {
			V.nextButton = "Continue";
			App.Utils.scheduleSidebarRefresh();
		}
	}
};
