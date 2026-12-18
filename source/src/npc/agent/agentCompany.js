/** Reassign your agent's lover to the arcology run by your agent
 * @param {FC.SlaveState} lover
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.agentCompany = function(lover) {
	const frag = document.createDocumentFragment();

	const agent = getSlave(lover.relationshipTarget);
	const neighborArcology = V.arcologies.find((a) => agent.ID === a.leaderID);
	const {he, him, his, himself} = getPronouns(lover);
	const {He2, His2, he2, him2, his2, wife2} = getPronouns(agent).appendSuffix('2');
	const {say} = getEnunciation(lover);
	const {say: say2} = getEnunciation(agent);

	// make the assignment
	assignJob(lover, Job.AGENTPARTNER);

	// clear rivalry if applicable
	const rival = getSlave(lover.rivalryTarget);
	if (rival) {
		rival.rivalry = 0;
		rival.rivalryTarget = 0;
	}
	lover.rivalry = 0;
	lover.rivalryTarget = 0;

	// output text
	let r = [];
	r.push(`Working in ${neighborArcology.name}'s penthouse office, ${agent.slaveName} gets a video call from you. Naturally, ${his2} 个人助理程序已被设定给予这些最高优先级，你的面容随即出现在 ${him2} 立刻。 ${He2} 得体地向你问候，并问你 ${he2} can do to serve you. You tell ${him2} you'正计划把你的一名奴隶送到 ${his2} 的巨构城市去协助 ${him2}。这类交换既不罕见，也不特别有趣，因此一丝困惑笼罩着 ${agent.slaveName}'s face as ${he2} wonders why this merits a personal call. Normally, ${S.HeadGirl ? S.HeadGirl.slaveName : V.assistant.name} would handle it with ${him2} directly.`);
	App.Events.addParagraph(frag, r);

	r = [];
	r.push(`${His2} question is answered when you bring ${contextualIntro(agent, lover)} in close, putting ${him} in ${agent.slaveName}'的视野。${agent.slaveName}'s ${App.Desc.eyesColor(agent)} 惊喜地猛打开，但之前 ${he2} can speak, ${lover.slaveName} goes first.`);

	if (!canTalk(lover)) {
		r.push(`Unable to speak ${himself}, ${he} simply makes a heart shape with ${his} ${hasBothArms(lover) ? "hands" : "hand"} 鉴于视频通话，并吹 ${his} ${lover.relationship === 4 ? "lover" : wife2} a kiss.`);
	} else {
		r.push(Spoken(lover, `"嗨，${lover.relationship === 4 ? 'lover' : 'sweetheart'}，"`));
		r.push(`${he} ${say}s in a syrupy tone.`);
		r.push(Spoken(lover, `"Miss me?"`));
	}
	App.Events.addParagraph(frag, r);

	r = [];
	r.push(`${agent.slaveName} smiles back at ${him}, 因愉悦而容光焕发，并以夸张的兴奋回应。`);
	switch (agent.fetish) {
		case "submissive":
			r.push(Spoken(agent, `"期待睡觉 ${hasBothArms(agent) ? "in your arms" : "with you"}, babe,"`), `the submissive`);
			break;
		case "cumslut":
			r.push(Spoken(agent, `"宝贝，等不及想吻你了，"`), `the orally fixated`);
			break;
		case "humiliation":
			r.push(Spoken(agent, `"等不及要就在这广场中央把你拿下，"`), `the exhibitionist`);
			break;
		case "buttslut":
			r.push(Spoken(agent, `"我迫不及待想在你那热乎的小屁股上fuck你，"`), `the anally fixated`);
			break;
		case "boobs":
			r.push(Spoken(agent, `"期待再次感受你的乳房，"`), `the boob-loving`);
			break;
		case "pregnancy":
			r.push(Spoken(agent, `"迫不及待想和你分享这里所有怀孕的女孩，"`), `the impregnation fetishist`);
			break;
		case "dom":
			r.push(Spoken(agent, `"期待把你脸朝下按在地上，贱人，"`), `the dominant`);
			break;
		case "sadist":
			r.push(Spoken(agent, `"期待再次让你咬枕头，贱人，"`), `the sadistic`);
			break;
		case "masochist":
			r.push(Spoken(agent, `"等不及再感受你伤害我了，宝贝，"`), `the masochistic`);
			break;
		default:
			r.push(Spoken(agent, `"宝贝，我迫不及待想 ${hasAnyArms(agent) ? "give you a hug and" : ""} tell you about ${neighborArcology.name},"`), `the loving`);
	}
	r.push(`leader of an entire arcology ${say2}s.`);
	App.Events.addParagraph(frag, r);

	return frag;
};
