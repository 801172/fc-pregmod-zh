/**
 * Retired citizens - former slaves who reached retirement and became citizens of the arcology.
 * A snapshot of each retired slave is kept in V.retiredCitizens so the player can keep meeting them.
 */
App.RetiredCitizens = {
	giftCost: 100,

	list() {
		if (!Array.isArray(V.retiredCitizens)) {
			V.retiredCitizens = [];
		}
		return V.retiredCitizens;
	},

	/** called from App.Events.retire when the retirement fate is "citizen" */
	remember(slave) {
		if (!slave || !slave.ID) {
			return null;
		}
		const list = this.list();
		const existing = list.find(r => r.id === slave.ID);
		if (existing) {
			return existing;
		}
		const rec = {
			id: slave.ID,
			name: SlaveFullName(slave),
			slave: clone(slave),
			retiredWeek: V.week,
			retiredYear: V.year,
			visits: 0,
			affection: 0,
			lastVisit: -1,
		};
		list.push(rec);
		while (list.length > 40) {
			list.shift();
		}
		return rec;
	},

	renderScene(rec, kind) {
		const arr = this.scenes[kind] || this.scenes.chat;
		if (!arr || !arr.length) {
			return "";
		}
		const p = getPronouns(rec.slave);
		const map = {
			"{name}": rec.name,
			"{Name}": capFirstChar(rec.name),
			"{he}": p.he,
			"{his}": p.his,
			"{him}": p.him,
			"{He}": p.He,
			"{His}": p.His,
			"{Him}": p.Him,
			"{them}": "them",
		};
		let text = arr[Math.floor(Math.random() * arr.length)];
		for (const k in map) {
			text = text.split(k).join(map[k] || "");
		}
		return text;
	},

	/** one interaction: updates the record and returns the scene text */
	interact(rec, kind) {
		rec.visits = (rec.visits || 0) + 1;
		rec.lastVisit = V.week;
		let delta = 1;
		if (kind === "gift") {
			delta = 3;
		} else if (kind === "intimate") {
			delta = 5;
		} else if (kind === "leave") {
			delta = 0;
		}
		rec.affection = Math.min(100, (rec.affection || 0) + delta);
		return this.renderScene(rec, kind);
	},

	render() {
		const list = this.list();
		const frag = document.createDocumentFragment();
		App.UI.DOM.appendNewElement("h1", frag, "Retired Citizens", ["center"]);
		App.UI.DOM.appendNewElement("div", frag, `曾经的奴隶，现已获得公民身份。他们现在住在${V.arcologies[0].name}的某个地方——你仍然可以找到他们，花些时间在一起。`, "note");
		if (!list.length) {
			App.UI.DOM.appendNewElement("div", frag, "你目前还没有任何奴隶获得公民身份。");
			return frag;
		}
		for (let i = list.length - 1; i >= 0; i--) {
			const rec = list[i];
			const s = rec.slave;
			const div = App.UI.DOM.appendNewElement("div", frag);
			div.classList.add("retired-citizen");
			App.UI.DOM.appendNewElement("h3", div, `${rec.name} · ${s.age} · ${s.race}`);
			App.UI.DOM.appendNewElement("div", div, `Retired in week ${rec.retiredWeek} · visits ${rec.visits} · affection ${rec.affection}`, "note");
			const sceneDiv = App.UI.DOM.appendNewElement("div", div, "", "scene-intro");
			const links = [];
			links.push(App.UI.DOM.link("Chat", () => {
				sceneDiv.textContent = App.RetiredCitizens.interact(rec, "chat");
			}));
			links.push(App.UI.DOM.link(`Give a gift (₥${this.giftCost})`, () => {
				if (V.cash < App.RetiredCitizens.giftCost) {
					sceneDiv.textContent = "你现在买不起礼物。";
					return;
				}
				V.cash -= App.RetiredCitizens.giftCost;
				sceneDiv.textContent = App.RetiredCitizens.interact(rec, "gift");
			}));
			links.push(App.UI.DOM.link("Spend the night", () => {
				sceneDiv.textContent = App.RetiredCitizens.interact(rec, "intimate");
			}));
			links.push(App.UI.DOM.link("Say goodbye", () => {
				sceneDiv.textContent = App.RetiredCitizens.interact(rec, "leave");
			}));
			App.UI.DOM.appendNewElement("div", div, App.UI.DOM.generateLinksStrip(links), "indent");
		}
		return frag;
	},
};

App.RetiredCitizens.scenes = {
	"chat": [
		"{He} spots {name} walking through the market and calls out, 'Still enjoying the freedom, I see. You look well, {name}.' {Name} smiles, 'And you, {he} 还在收集东边的小玩意儿吗？'",
		"随着 {name} walks past {his} old master's estate, {he} waves. 'How's the family, {name}? Still keeping {his} old habits?' {Name} chuckles, 'Better than ever, {he}.'",
		"{He} finds {name} at the tavern and sits down. 'Still drinking that same cheap wine, {name}?' {Name} raises {his} glass. 'Only the best for {his} old friend.'",
		"{Name} is sweeping the streets when {he} stops {him}. 'Still working hard, {name}? I see {his} hands haven't changed.' {Name} smiles, 'And {his} eyes still see clearly, {he}.'"
	],
	"gift": [
		"{He} hands {name} a small box wrapped in fine silk. 'A token of appreciation, {name}. For all the years {he} served.' {Name} opens it to find a set of finely carved dice. 'Thank you, {he}. I'll use {them} to remember.'",
		"{He} places a small pouch in {name}'s hands. 'A little something, {name}. For the future.' {Name} looks inside and sees a bundle of gold coins. 'You don't have to, {he}.' {He} 微笑着说，'我知道，但我愿意。'"
	],
	"intimate": [
		"{He} runs {his} hands down {his} chest, the old scar from {his} 多年的奴役如今成了……的标志 {his} endurance. {Name} leans in, breathing in {his} musky scent, {his} lips tracing the line of {his} jaw before sinking into {his} 嘴。 {His} cock is hard against {his} thigh, and {he} moans as {his} fingers dig into {his} back.",
		"{His} breath is heavy as {he} pulls {him} close, {his} hands gripping {his} hips. {He} leans down, licking the sweat from {his} brow, {his} tongue sliding down {his} neck until {he} reaches the mark where {his} collar once hung. {He} bites gently, {his} teeth grazing the skin as {his} cock strains against {his} trousers.",
		"{He} unzips {his} pants, freeing {his} 粗壮的阴茎，因期待而湿滑。 {Name} strokes {his} shaft, watching {his} face contort with pleasure. {His} hands grip {his} shoulders as {he} leans forward, kissing {his} chest, {his} breath warm against {his} skin as {he} licks the hard nub of {his} nipple.",
		"{He} pulls {him} onto {his} lap, {his} legs wrapped around {his} waist. {His} cock is slick with pre-come, and {he} licks {his} shaft, {his} 舌头绕着龟头打转，然后吞咽 {his} length whole. {He} moans, {his} fingers tangling in {his} hair as {he} thrusts into {his} mouth, deep and slow."
	],
	"leave": [
		"{He} walks {name} to the gate of {his} estate. 'Until next time, {name}.' {Name} turns, smiling. 'Until next time, {he}.'",
		"{He} watches as {name} walks away, the sun setting behind {him}. 'May {his} freedom always be sweet, {name}.' {Name} 回头点了点头，带着平静的微笑 {his} 脸上。"
	]
};
