/**
 *
 * @param {FC.SlaveState} slave
 * @returns {HTMLElement}
 */
App.Interact.matchmaking = function(slave) {
	const node = document.createElement("div");
	let r = [];

	const {
		He, His,
		he, his, him, himself, girl
	} = getPronouns(slave);

	const desc = SlaveTitle(slave);
	const oldRelationship = slave.relationship; // prevent text from changing when updating slave.relationship

	App.UI.DOM.drawOneSlaveRight(node, slave);

	r.push(`你命令`, App.UI.DOM.slaveDescriptionDialog(slave, slave.slaveName, {noArt: true}), `来到你的办公室。那`);
	if (oldRelationship === -2) {
		r.push(`worshipful`);
	} else {
		r.push(`slutty`);
	}
	r.push(`${desc}准时到达，得体地向你问候，然后等待`);
	if (oldRelationship === -2) {
		r.push(`崇拜地等候命令。`);
	} else {
		r.push(`急切地等待你去强奸 ${him}。`);
	}
	r.push(`你仔细考虑了一下局势。`);
	if (oldRelationship === -2) {
		r.push(`${He}与你情感上紧密相连，并用 ${his} 全心全意地爱你。${He}可能会做你命令的任何事情，并因此更加爱你。如果你决定你已经厌倦了 ${his} 的崇拜，你可能可以安排 ${him} 与另一个同样破碎的奴隶在一起。如果你命令他们像爱你一样去爱彼此，他们会服从。`);
	} else {
		r.push(`${He}是个情感上的荡妇，崇拜你，并且主要从性方面看重${himself}。${He}是如此完美的性奴，以至于${he}可能会操你让${him}操的任何人或任何东西，并因为${him}给了这个机会而更加爱你。如果你决定像${him}这样的性奴也需要比持续不断的泛性欲求更多的结构，你大概可以把${him}和另一个万能荡妇配对。`);
	}
	r.push(`起初他们的关系可能多少有些生硬，甚至会令他们感到不适，必须强迫自己去适应，但经过一段时间的磨合后，你又将拥有两个完全臣服于你的奴隶，只不过这一次，他们将被捆绑在一起，无法分离。如果他们的行为怪癖和性癖好能够完美契合，那无疑会大大加深他们对你的依赖与服从。`);
	App.Events.addParagraph(node, r);
	r = [];

	const selections = App.UI.DOM.appendNewElement("div", node);
	selections.style.float = "inline-end";

	App.UI.DOM.appendNewElement("h2", selections, `把${him}和另一个虔诚的${(oldRelationship === -2) ? "emotionally bonded slave" : "emotional slut"}放在一起`);
	selections.append(App.UI.SlaveList.slaveSelectionList(
		s => s.devotion >= 100 && s.relationship === slave.relationship && s.ID !== slave.ID,
		App.UI.SlaveList.SlaveInteract.stdInteract,
		null,
		(s) => App.UI.DOM.link("配对", () => {
			// subSlave
			s.relationship = 4;
			s.relationshipTarget = slave.ID;
			s.devotion -= 20;
			// slave
			slave.relationship = 4;
			slave.relationshipTarget = s.ID;
			slave.devotion -= 20;
			jQuery(node).empty().append(matchedScene());
		})
	));

	App.Events.addParagraph(node, r);
	return node;

	/**
	 * @param {FC.SlaveState} slave
	 * @returns {string}
	 */
	function jobTypeDesc(slave) {
		if ([Job.FUCKTOY, Job.MASTERSUITE, Job.CONCUBINE].includes(slave.assignment)) {
			return '成为你的玩物';
		} else if ([Job.PUBLIC, Job.CLUB, Job.DJ].includes(slave.assignment)) {
			return '成为公共妓女';
		} else if ([Job.WHORE, Job.BROTHEL, Job.MADAM].includes(slave.assignment)) {
			return '出卖自己';
		} else if ([Job.REST, Job.SPA].includes(slave.assignment)) {
			return 'rest';
		} else {
			return 'other';
		}
	}
	function matchedScene() {
		const frag = new DocumentFragment();
		const subSlave = getSlave(slave.relationshipTarget);
		const {
			he2, his2, him2, girl2, His2
		} = getPronouns(subSlave).appendSuffix("2");
		App.Events.drawEventArt(node, [slave, subSlave]);
		r.push(`你决定撮合${slave.slaveName}和${subSlave.slaveName}。`);
		if (SlaveTitle(slave) === SlaveTitle(subSlave)) {
			r.push(`这两个${SlaveTitle(slave)}会是很好的一对。`);
		}
		r.push(`你让前者等着，让后者赶快到你的办公室来。当`);
		if (oldRelationship === -2) {
			r.push(`奴隶们正满怀爱慕地等候着`);
		} else {
			r.push(`妓女们正带着难以掩饰的欲望等待着`);
		}
		r.push(`在你的办公桌前，你一起通知他们你的决定。`);
		if (oldRelationship === -2) {
			r.push(`你称赞他们对你的爱，并让他们知道继续这样下去是可以的，但命令他们也要彼此相爱。他们看起来有些怀疑，但按照你的命令，他们顺从地牵起彼此的手，亲吻了一下。这暂时就足够了。你让他们在接下来的几天里尽可能多地一起生活，并告知他们在这段时间内你会限制与他们的个人接触。他们露出相同的惊恐表情，却没有注意到他们其实已经多么完美地成为了一对情侣。`);
		} else {
			r.push(`You praise their total commitment to sexual slavery, and let them know they'll continue to be sex slaves, but tell them that it's time for them to settle down. They give you identical looks of horror, and fail to notice how much of a perfect couple they already are. Patiently, you explain that their sex lives will remain more or less unchanged; just because two slaves are together doesn't mean they can't and won't have sex with other people. They look doubtful, but cheer up when you inform them that they'll be spending a lot of alone time together for a few days.`);
		}
		if (slave.slaveName === subSlave.slaveName) { // just for fun because next part might be nonsense
			r.push(`她们俩都叫${slave.slaveName}这件事让你觉得有点好笑。`);
		}
		if (jobTypeDesc(slave) === jobTypeDesc(subSlave) && jobTypeDesc(slave) !== 'other') {
			r.push(`由于两人都被指派给${jobTypeDesc(slave)}，她们将能有很多时间待在一起。`);
		}
		App.Events.addParagraph(node, r);

		r = [];
		r.push(`被命令进入一段关系对任何人来说都会很困难，但她们如此顺从，以至于<span class="lightgreen">她们竭尽全力让这段关系维持下去。</span> 你确保她们这样做，而你为此付出的坚定努力<span class="mediumorchid">降低了她们对你的忠诚，</span>不过主要只是将忠诚转向了彼此。无论如何，她们仍然足够忠诚，最多几周后很可能就会恢复早先的崇拜。`);
		let matched = 1;
		let extraDesc = '';
		if ((slave.vagina > 3 || slave.anus > 3) && (subSlave.vagina > 3 || subSlave.anus > 3)) {
			extraDesc = " with ruined holes";
		} else if (slave.boobs > 2000 && subSlave.boobs > 2000){
			extraDesc = " with huge tits";
		} else if ((slave.chastityVagina === 1 || slave.chastityPenis === 1) && (subSlave.chastityVagina === 1 || subSlave.chastityPenis === 1)) {
			extraDesc = " locked in chastity";
		}

		if (V.seeIncest === 1 && areRelated(slave, subSlave)) {
			const enjoysIncest = s => s.sexualQuirk === "perverted" || s.behavioralQuirk === "sinful" || s.origin.includes("incestuous relationship");
			if (V.arcologies[0].FSEgyptianRevivalistIncestPolicy === 1) {
				r.push(`他们受到了你的弧城不断推动奴隶乱伦正常化的影响，并且<span class="trust inc">相信</span>他们的关系会因紧密的家庭纽带而得到加强。`);
				slave.trust += 10;
				subSlave.trust += 10;
			} else if (enjoysIncest(slave) && enjoysIncest(subSlave)) {
				r.push(`${slave.slaveName} 和 ${subSlave.slaveName} 都很享受打破乱伦禁忌，`);
				if (slave.partners.has(subSlave.ID)) {
					r.push(`就像他们以前做过的那样，`);
				}
				r.push(`而且因为鼓励这种堕落，他们<span class="trust inc">更加信任你</span>。`);
				slave.trust += 10;
				subSlave.trust += 10;
				matched += 1; // count as compatible even if no fetish match found, but try doing fetish description if possible anyway
			} else if (enjoysIncest(slave)) {
				r.push(`${slave.slaveName}已经${slave.sexualQuirk}到足以享受打破乱伦禁忌的乐趣，而${he}也<span class="devotion inc">因为这次遭遇而</span>与你更加亲近。`);
				slave.trust += 10;
				r.push(`${His} ${relativeTerm(slave, subSlave)}似乎<span class="gold">对此不太热衷。</span>`);
				subSlave.trust -= 10;
			} else if (enjoysIncest(subSlave)) {
				r.push(`${subSlave.slaveName}是${subSlave.sexualQuirk}到足以享受打破乱伦禁忌的快感，而${he}的<span class="devotion inc">在此次遭遇后与你</span>更亲近了。`);
				subSlave.trust += 10;
				r.push(`${His2} ${relativeTerm(subSlave, slave)}似乎<span class="gold">对此不太热衷。</span>`);
				subSlave.trust -= 10;
			} else {
				r.push(`${subSlave.slaveName} 是 ${slave.slaveName} 的 ${relativeTerm(slave, subSlave)} <span class="gold"> 这一事实对 </span> 来说并没有让事情变得更容易。`);
				slave.trust -= 15;
				subSlave.trust -= 15;
				if (slave.partners.has(subSlave.ID)) {
					r.push(`虽然他们以前发生过性关系，但他们从没想过你会让他们成为一对。`);
				// Not very consistent if seX() was not called somewhere, maybe uncomment if not a real problem?
				// } else {
				// 	r.push(`他们以前从未彼此发生过性关系，而开始并不容易。`);
				}
			}
		}
		if (slave.fetish === Fetish.SUBMISSIVE && subSlave.fetish === "dom") {
			r.push(`${subSlave.slaveName} 是支配者，${slave.slaveName} 是顺从者。这配对简直像是从烂小说里走出来的。`);
		} else if (subSlave.fetish === Fetish.SUBMISSIVE && slave.fetish === "dom") {
			r.push(`${slave.slaveName} 是支配者，${subSlave.slaveName} 是顺从者。这简直是烂俗小说里的配对。`);
		} else if (slave.fetish === "masochist" && subSlave.fetish === "sadist") {
			r.push(`${subSlave.slaveName} 是施虐狂，${slave.slaveName} 是受虐狂。他们是痛苦循环中完美的咬尾蛇。`);
		} else if (subSlave.fetish === "masochist" && slave.fetish === "sadist") {
			r.push(`${slave.slaveName} 是施虐狂，${subSlave.slaveName} 是受虐狂。他们是痛苦构成的完美衔尾蛇。`);
		} else if (slave.sexualQuirk === "unflinching" && subSlave.fetish === "sadist") {
			r.push(`${subSlave.slaveName}是个施虐狂，会乐于把${slave.slaveName}当作毫不退缩的玩具来折磨。`);
		} else if (subSlave.sexualQuirk === "unflinching" && slave.fetish === "sadist") {
			r.push(`${slave.slaveName}是个施虐狂，会乐于把${subSlave.slaveName}当作毫不退缩的玩物来折磨。`);
		} else if (slave.fetish === "cumslut" && subSlave.balls > 0) {
			r.push(`${subSlave.slaveName}有睾丸，而${slave.slaveName}有将它们每一滴精液都吸干的胃口。`);
		} else if (subSlave.fetish === "cumslut" && slave.balls > 0) {
			r.push(`${slave.slaveName}有睾丸，而${subSlave.slaveName}有胃口，足以将它们的每一滴精液都吸干。`);
		} else if (slave.fetish === "humiliation" && (subSlave.fetish === "sadist" || subSlave.fetish === "dom")) {
			r.push(`${slave.slaveName} 喜欢被羞辱，而 ${subSlave.slaveName} 绝对能因另一个 ${girl} 的羞耻而兴奋。`);
		} else if (subSlave.fetish === "humiliation" && (slave.fetish === "sadist" || slave.fetish === "dom")) {
			r.push(`${subSlave.slaveName} 喜欢被羞辱，而 ${slave.slaveName} 肯定能从另一个 ${girl2} 的羞耻中获得快感。`);
		} else if (slave.fetish === "buttslut" && subSlave.fetish === "dom") {
			r.push(`${subSlave.slaveName}喜欢和别的女孩发生关系，所以一旦${slave.slaveName}让${him2}一直去fuck${his}的屁股，他们都会很开心。`);
		} else if (subSlave.fetish === "buttslut" && slave.fetish === "dom") {
			r.push(`${slave.slaveName}喜欢和别的女孩发生关系，所以一旦${subSlave.slaveName}要求${him}一直与${his2}的臀部发生关系，他们都会很开心。`);
		} else if (slave.fetish === "boobs" && subSlave.boobs > 4000) {
			r.push(`${slave.slaveName} 对乳房的痴迷程度如此之高，以至于 ${he} 认为 ${subSlave.slaveName} 的乳房是 ${he} 曾经见过的最性感的两样东西。`);
		} else if (subSlave.fetish === "boobs" && slave.boobs > 4000) {
			r.push(`${subSlave.slaveName}如此痴迷于乳房，以至于${he2}认为${slave.slaveName}的乳房是${he2}见过的最性感的东西之一。`);
		} else if ((slave.fetish === "pregnancy" && subSlave.fetish === "pregnancy") && subSlave.bellyPreg >= 300000 && slave.bellyPreg >= 300000) {
			r.push(`${slave.slaveName}和${subSlave.slaveName}都怀了大量孩子，令她们非常高兴。她们迫不及待想探索彼此装满婴儿的肚子。`);
		} else if ((slave.fetish === "pregnancy" && subSlave.fetish === "pregnancy") && subSlave.preg > subSlave.pregData.normalBirth/2 && slave.preg > slave.pregData.normalBirth/2) {
			r.push(`${slave.slaveName}和${subSlave.slaveName}都身怀六甲，彼此都为此欣喜不已。`);
		} else if ((subSlave.fetish === "pregnancy") && slave.bellyPreg >= 300000) {
			r.push(`${subSlave.slaveName} 对孕肚如此痴迷，以至于 ${he2} 看到 ${slave.slaveName} 那巨大、怀满孩子的腹部时惊叹不已。`);
		} else if ((slave.fetish === "pregnancy") && subSlave.bellyPreg >= 300000) {
			r.push(`${slave.slaveName} 对孕肚如此迷恋，以至于 ${he} 对 ${subSlave.slaveName} 那装满胎儿、硕大无比的肚子惊叹不已。`);
		} else if ((subSlave.fetish === "pregnancy") && slave.preg > slave.pregData.normalBirth/2) {
			r.push(`${subSlave.slaveName}对孕肚如此迷恋，以至于${he2}认为${slave.slaveName}隆起的腹部是${he2}见过的最性感的事物之一。`);
		} else if ((slave.fetish === "pregnancy") && subSlave.preg > subSlave.pregData.normalBirth/2) {
			r.push(`${slave.slaveName}对孕肚如此迷恋，以至于${he}认为${subSlave.slaveName}的孕腹是${he}见过的最性感的东西之一。`);
		} else if ((slave.fetish === "pregnancy" && subSlave.fetish === "pregnancy") && subSlave.bellyPreg >= 100 && slave.bellyPreg >= 100) {
			r.push(`${slave.slaveName}和${subSlave.slaveName}都怀孕了，刚开始显怀。她们都能享受对方日渐隆起的身体。`);
		} else if (slave.fetish === "pregnancy" && canAchieveErection(subSlave)) {
			r.push(`${slave.slaveName}可以沉溺于这样的幻想：每次${subSlave.slaveName}射在${him}体内时，${he}都会怀孕。`);
		} else if (subSlave.fetish === "pregnancy" && canAchieveErection(slave)) {
			r.push(`${subSlave.slaveName}可以沉溺于这样的幻想：${he2}每次${slave.slaveName}射进${him2}体内都会怀孕。`);
		} else {
			matched -= 1;
		}
		let fetishDesc = '';
		if (matched >= 1) {
			r.push(`他们的性契合度极佳，而且因为搭配得如此完美，他们<span class="mediumaquamarine">更加信任你</span>。`);
			slave.trust += 10;
			subSlave.trust += 10;
		} else if (slave.fetish === subSlave.fetish) {
			switch (slave.fetish) {
				case "submissive":
					fetishDesc = "cringing submissives";
					break;
				case "cumslut":
					fetishDesc = "hungry oral fiends";
					break;
				case "humiliation":
					fetishDesc = "public sex aficionados";
					break;
				case "buttslut":
					fetishDesc = "shameless anal whores";
					break;
				case "boobs":
					fetishDesc = "breast obsessives";
					break;
				case "pregnancy":
					fetishDesc = "breeding bitches";
					break;
				case "dom":
					fetishDesc = "dominating spirits";
					break;
				case "sadist":
					fetishDesc = "inveterate sadists";
					break;
				case "masochist":
					fetishDesc = "pain sluts";
					break;
				default:
					fetishDesc = "vanilla girls";
			}
			r.push(`他们是一对${fetishDesc}${extraDesc}，因为对性事的共同喜好而走到一起，这种相似的欲望使他们更轻松地接受另一名奴隶在他们的性生活中占据重要位置。他们津津乐道地分享过往的性经历时，那种兴奋与快感几乎不亚于真正进行性行为时的刺激。`);
		} else {
			r.push(`他们的癖好并不十分兼容，尽管作为一对富有创意的仙女 ${extraDesc}，他们尽自己最大的努力疯狂地做爱，但他们 <span class="gold"> 对你信任度更低 </span>，因为对性爱的匹配存在疑虑。`);
			slave.trust -= 10;
			subSlave.trust -= 10;
		}
		if (slave.behavioralQuirk === subSlave.behavioralQuirk && slave.behavioralQuirk !== "none") {
			r.push(`他们俩`);
			switch (slave.behavioralQuirk) {
				case "confident":
					r.push(`充满信心，并很快达成共识：他们将能够`);
					if (oldRelationship === -2) {
						r.push(`一起能更好地服侍你。`);
					} else {
						r.push(`作为一对，比单独对待第三方更令人满意。`);
					}
					break;
				case "cutting":
					r.push(`机智风趣，两人很快发现新伴侣能在斗嘴中不落下风。他们亲昵的拌嘴迅速升温，还挺可爱的。`);
					break;
				case "funny":
					r.push(`有点奇怪。他们需要一段时间来适应新伴侣有多么古怪，但很快他们就学会了互相扶持。`);
					break;
				case "adores women":
					r.push(`对女人相当着迷。她们自己都是女奴，这有帮助，而且她们还有源源不断的女性身体可以一起讨论。`);
					break;
				case "adores men":
					r.push(`男人们疯了。他们除了谈论别的事情外什么都不谈，而他们的讨论经常变成接吻和互相手淫。`);
					break;
				case "fitness":
					r.push(`健身狂热者，而且他们在一起感觉很自然，因为他们已经一起锻炼过很多次了。`);
					break;
				case "insecure":
					r.push(`非常没有安全感。也许并不意外，他们很快变得互相依赖，各自依靠伴侣来支撑自己低落的自信。`);
					break;
				case "sinful":
					if (!FutureSocieties.isActive('FSChattelReligionist')) {
						r.push(`热切地沉溺罪孽，他们通过敞开心扉、分享彼此充满挣扎的信仰经历而变得亲密。`);
					} else {
						r.push(`狂热地成为新信仰的奴隶侍僧，而他们相信这是神圣注定的，这使他们的伙伴关系更加牢固。`);
					}
					break;
				case "advocate":
					r.push(`拥护奴隶制。他们不仅认同这一点，还相信你的命令对他们有益，包括你命令他们待在一起。`);
			}
		} else {
			r.push(`他们以不同的方式对待奴隶生活，<span class="gold">要调和彼此在价值观上的分歧很困难。</span>`);
			slave.trust -= 10;
			subSlave.trust -= 10;
		}
		App.Events.addParagraph(frag, r);

		return frag;
	}
};
