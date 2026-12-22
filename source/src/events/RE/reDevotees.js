App.Events.REDevotees = class REDevotees extends App.Events.BaseEvent {
	eventPrerequisites() {
		return []; // always valid if sufficient actors can be cast successfully
	}

	actorPrerequisites() {
		const devoteeRequirements = [
			s => s.devotion > 50,
			canWalk,
			isSlaveAvailable
		];
		return [ // total of four actors, identical requirements for each
			devoteeRequirements,
			devoteeRequirements,
			devoteeRequirements,
			devoteeRequirements
		];
	}

	execute(node) {
		let devotees = this.actors.map(a => getSlave(a)); // for this event, they're fine as an array

		App.Events.drawEventArt(node, devotees);

		const slaveList = devotees.map(s => s.slaveName).reduce((res, ch, i, arr) => res + (i === arr.length - 1 ? ' and ' : ', ') + ch);

		let t = [];
		t.push(`你拥有一群成熟且训练有素的奴隶家仆。${slaveList}都对你忠心耿耿。你有许多方式可以展示这群忠诚的性奴，以彰显你的财富与权力。`);
		App.Events.addParagraph(node, t);

		App.Events.addResponses(node, [
			new App.Events.Result("带四名随从看轻歌剧", opera),
			new App.Events.Result("与好友光顾赌场", casino),
		]);

		function opera() {
			let t = [];
			t.push(`你预订了即将上演的一部轻歌剧的包厢；如今古典意大利音乐正经历复兴。时尚歌剧院的门卫立刻将天鹅绒绳索拉开，让你和你的随行人员顺利通过。他们迅速的反应是必要的，因为你们五个人正优雅地走上台阶：你居中，衣着无可挑剔，`);
			if (V.PC.title === 1) {
				t.push(`绅士晚礼服，配以手套和手杖;`);
			} else {
				t.push(`a fine and noble lady's tuxedo;`);
			}
			t.push(`和${slaveList}，全都穿着17世纪华丽的服饰，低领设计，高耸的发型，褶皱的衬裙。辉煌的主持人清了清嗓子，用洪亮的声音宣布："${PCTitle()}。" 这场炫耀<span class="reputation inc">引得众人纷纷回头，吸引了所有人的目光。</span>`);
			for (const s of devotees) {
				repX(600, "event", s);
			}
			return t;
		}

		function casino() {
			let t = [];
			t.push(`当你带着一叠现金和双倍于手臂数量的同伴出现在最近的赌场时，荷官、保镖和常客们几乎不知道该如何是好。你尽情享受这个夜晚，从扑克桌开始，你身后有如此多的胸部和臀部展示，<span class="cash inc">宝贝，你赚得盆满钵满。</span>${slaveList} 很快就摸清了这里的节奏：在这烟雾缭绕、浸透威士忌、沾染金钱气息的氛围中，奴隶们可以稍微放肆一些，而他们 <span class="devotion inc">玩得非常尽兴。</span> 他们互相调情、频频走光、咯咯发笑、彼此亲吻，基本上让二十以内的人都无法集中注意力 ${V.showInches === 2 ? "yards" : "meters"} — 除了你。Ring-a-ding-ding。`);
			const inc = random(30, 100)*30;
			for (const s of devotees) {
				cashX(inc, "event", s);
				s.devotion += 4;
			}
			return t;
		}
	}
};
