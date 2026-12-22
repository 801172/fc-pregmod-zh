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
	r.push(`在 ${neighborArcology.name}的顶层公寓办公室工作，${agent.slaveName}接到你的视频通话。自然地，${his2} 个人助理程序已被设定给予这些最高优先级，你的面容随即出现在 ${him2} 立刻。 ${He2} 得体地向你问候，并问你 ${he2}能为你做的一切。你告诉${him2}你正计划将一名奴隶送到${his2} 的巨构城市去协助 ${him2}。这类交换既不罕见，也不特别有趣，因此一丝困惑笼罩着 ${agent.slaveName}的面前，${he2}对为何这需要亲自打电话感到疑惑。通常情况下，${S.HeadGirl ? S.HeadGirl.slaveName : V.assistant.name}会直接与${him2}处理此事。`);
	App.Events.addParagraph(frag, r);

	r = [];
	r.push(`${His2}问题在你将${contextualIntro(agent, lover)}带近时得到解答，此时${him} in ${agent.slaveName}'的视野。${agent.slaveName}'s ${App.Desc.eyesColor(agent)} 惊喜地猛打开，但之前 ${he2}可以说话，${lover.slaveName}先发言。`);

	if (!canTalk(lover)) {
		r.push(`无法说话${himself}, ${he} simply makes a heart shape with ${his} ${hasBothArms(lover) ? "hands" : "hand"} 鉴于视频通话，并吹 ${his} ${lover.relationship === 4 ? "lover" : wife2} 一个吻。`);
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
			r.push(Spoken(agent, `"期待睡觉 ${hasBothArms(agent) ? "in your arms" : "with you"}，宝贝，`), `the submissive`);
			break;
		case "cumslut":
			r.push(Spoken(agent, `"宝贝，等不及想吻你了，"`), `the orally fixated`);
			break;
		case "humiliation":
			r.push(Spoken(agent, `"等不及要就在这广场中央把你拿下，"`), `the exhibitionist`);
			break;
		case "buttslut":
			r.push(Spoken(agent, `"我迫不及待想在你那热乎的小屁股上操你，"`), `the anally fixated`);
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
			r.push(Spoken(agent, `"宝贝，我迫不及待想 ${hasAnyArms(agent) ? "give you a hug and" : ""} 告诉你关于 ${neighborArcology.name},"`), `the loving`);
	}
	r.push(`整个弧形生态穹顶的领导者${say2}s.`);
	App.Events.addParagraph(frag, r);

	return frag;
};
