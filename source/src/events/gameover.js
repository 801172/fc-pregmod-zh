// cSpell:ignore unhealable

/** If the player loses the game during an event or similar story passage,
 * and you want to leave the already-rendered text from that passage up,
 * just call this function and don't provide any other interaction.
 * If they lose by clicking a link or during an interactive passage and you
 * want a convenient passage transition, use the "Gameover" passage instead.
 * @param {ParentNode} node
 */
App.Events.LocalGameOver = function(node) {
	V.ui = "start";
	App.Utils.scheduleSidebarRefresh();

	App.UI.DOM.appendNewElement("p", node, "GAME OVER", "bold");
};

App.Events.Gameover = function() {
	const node = new DocumentFragment();
	let r = [];

	// if we lost the game during endweek, hide the animation
	App.UI.EndWeekAnim.end();

	switch (V.temp.gameover) {
		case "idiot ball": {
			const {
				His,
				he, his, him
			} = getPronouns(S.Bodyguard);
			r.push(`You quickly move to deal ${S.Bodyguard.slaveName} a slap across the face. You have an instant to realize the depth of your folly as ${his} combat training kicks into gear: before ${he} realizes what ${he}'s doing, ${he} has drawn ${his} sword, blocked your slap (并顺便在这么做时移开了你的手), 并在回击时把剑刺进了你的胸膛。 ${His} devotion returns to ${him} as ${his} combat instincts subside. As you fade, you see ${his} eyes cloud with terrible, unhealable guilt; in one sure movement, ${he} draws ${his} 武器，将它调到半自动模式，抵在 ${his} 下巴下面，然后扣动了一次扳机。`);
			break;
		}
		case "debt":
			r.push(`You have fallen so far into debt that it is mere child's play for another slaveowner to purchase your debt, call it in, and enslave you. The story of your remaining years may be worth telling, but it must be told elsewhere.`);
			V.slavePC = App.Entity.HumanState.enslavePC();
			break;
		case "birth complications":
			r.push(`Again and again, you keep bearing down. As you grow more exhausted and are no closer to giving birth, you let out a feeble cry for help.`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你的一些奴隶急忙赶来帮你，但他们不知道该怎么办; they helplessly watch as you slowly fade away. If only you had someone you could rely on at your side, perhaps this could have been avoided. At last, the medics arrive at ${V.assistant.name}'的命令，但已经太迟了，无论救你还是救你的 ${(V.PC.pregType > 1) ? "children" : "child"}.`);
			break;
		case "ownership":
			r.push(`Since you no longer possess a controlling interest in an arcology, your time of influence and power in the Free Cities is over. You remain wealthy, and your life after the part of it worth telling is not something worth regretting. A retirement full of decadence awaits you.`);
			break;
		case "sisters":
			r.push(`For the first time in a long time, you feel the need to verbalize a response, telling the matron that yes, you will join them. She seems to understand, and takes you by the hand in a surprisingly familial gesture, leading you towards the orgy. She tells you she loves you, and all her Sisters echo her. After a moments' surprise, you tell them you love them too, and feminine hands reach out to draw you into their communion. A young futa sucks your cock and then feeds you your own cum from her mouth. An older futa with an enormous penis displaces her and makes out with you while she fucks your pussy. After she finishes inside you she slides your erection inside her own womanhood and rides you while a younger futa fucks your cleavage. You have a free hand which someone fills by pressing an enormous soft breast against it and you oblige her by massaging it eagerly. The futa matron'她的阴道突然变得紧绷，因为另一个双性人开始从后面插入她，然后又变得松弛，因为阴茎被取出并插入你的肛门。当她在你体内射精时，她抽出来，她的阴茎被一个贪婪的嘴巴和舌头取代，而主人是谁你无法看到。年长的双性人将她的阴茎头压入一个年轻的姐妹's mouth and orgasms before sliding herself under you so you can be on top instead. A futa whispers that she wants to be closer to you and slides her cock inside the matron's pussy alongside yours as she nestles her face between your breasts.`);
			App.Events.addParagraph(node, r);
			r = [];
			r.push(`你指定的继任者来到你原来的办公室，发现 ${V.assistant.name} ready to help them take control of the arcology. Most of your assets have been liquidated to create a huge endowment for ${V.arcologies[0].name}'s Sisters. They'll never have to sell one of their own again, and will be able to afford all the advanced drugs and surgeries they desire. From the most matronly futa down to their newest Sister, none of them need concern themselves with anything other than sex.`);
			break;
		case "major battle defeat":
			if (V.SecExp.war.attacker.type === "raiders") {
				r.push(`As the horde of raiders breaks the battle lines and enters the arcology, all hell breaks loose. You citizens are raped, your slaves captured and abused, your penthouse burned.`);
				r.push(`As for you, you are quickly captured and brought in front of the warlord himself. With a satisfied smile he aims his pistol to your forehead and squeezes the trigger.`);
			} else if (V.SecExp.war.attacker.type === "old world") {
				r.push(`As the interminable column of old world puppets breaks the battle lines and enters the arcology, all hell breaks loose. Properties are seized and wealth stolen and distributed between the victorious soldiers.`);
				r.push(`你被剥夺了一切所有物，被丢在你曾经辉煌的生态建筑的一个角落里腐烂。`);
			} else if (V.SecExp.war.attacker.type === "freedom fighters") {
				r.push(`As the army of freedom fighters invades the arcology, all hell breaks loose. Their righteous fury torches everything you held dear, while the streets of the arcology run red with the blood of the masters.`);
				r.push(`You are reserved a special death: 你被钉在生态建筑入口前，你的尸体成为你昔日遗产的严酷警示。`);
			} else if (V.SecExp.war.attacker.type === "free city") {
				r.push(`As the mercenaries break the battle lines and enter the arcology all hell breaks loose. The sectors are pillaged one by one, systematically and thoroughly. When they break in the penthouse they quickly capture and send you to their employers as proof of their success.`);
				r.push(`你的个人故事或许还会继续，但其中值得重温的部分现已结束。`);
			}
			break;
		case "Rebellion defeat":
			r.push(`As the furious horde of ${V.SecExp.war.type.toLowerCase().replace(" rebellion", "")}s invades your penthouse you are left a few precious seconds to decide your fate. You embrace for the last time your faithful revolver and just as the rebels break through your doors you squeeze the trigger.`);
			r.push(`你的故事已经走到尽头，你的生态建筑如今落入了任何能控制今日胆敢造反的鼠辈的人手中。`);
			break;
		case "Idiot Ball 2 The Dumbassening":
		case "Idiot Ball 3 Totally Not Idiot Ball 2 Again":
			r.push(`当你离开顶层公寓进行日常巡视时，你立刻被`);
			if (V.arcologyUpgrade.drones === 1) {
				r.push(`tased by the nearest drone.`);
			} else {
				r.push(`狠狠地撞在了墙上。`);
			}
			r.push(`当你醒来时，这消息如卡车般迎面撞来; you idiotically enslaved your ${V.PC.race} ass by decreeing all${(V.temp.gameover === "Idiot Ball 2 The Dumbassening") ? `非${V.arcologies[0].FSSupremacistRace}` : V.arcologies[0].FSSubjugationistRace}${(V.PC.race !== "mixed race") ? "s" : " individuals"} slaves, and since you are now a slave, lack the authority to revert the policy. The story of your remaining years may be worth telling, as is your legendary blunder, but it must be told elsewhere.`);
			if (V.temp.gameover === "Idiot Ball 2 The Dumbassening") {
				V.slavePC = App.Entity.HumanState.enslavePC({badEnding: "notSupreme"});
			} else {
				V.slavePC = App.Entity.HumanState.enslavePC({badEnding: "subjugated"});
			}
			break;
		case "starving citizens":
			r.push(`你曾向公民承诺你会让他们吃饱，而你也一直信守了这个承诺 – until now, that is. Your food storages have been depleted and you don't have enough money to buy enough to feed the rest of the hungry arcology. Desperate and facing starvation, your once-loyal subjects have taken to the streets, eventually finding their way to your penthouse.${V.arcologyUpgrade.drones ? ` 你的无人机只能暂时抵挡他们，随后他们庞大的人数便淹没了你的防线。` : ``} 你试图安抚人群的努力失败了，当你被人群抓住并从最近的窗户扔出去时，你不由得希望自己当初有机会时就该逃跑。`);
			break;
		case "loanshark":
			r.push(`你与一个放高利贷的人签了合同，由于你没能还清债务，他现在从技术上讲已经拥有了你。 – 这个男人打算如何处置一位前生态建筑群主人，还有待观察。`);
			V.slavePC = App.Entity.HumanState.enslavePC();
			break;
		case "no slaves":
			r.push(`Since you are without slaves, Free Cities society no longer considers you a citizen of the first rank. Your personal story may continue, but that part of it worthy of retelling has now ended.`);
			break;
		default:
			r.push (`Game Over`);
			console.error(`Unhandled V.temp.gameover value of '${V.temp.gameover}'`);
	}
	App.Events.addParagraph(node, r);
	App.Events.LocalGameOver(node);
	return node;
};
