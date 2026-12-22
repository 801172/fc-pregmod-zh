App.Facilities.ServantsQuarters.servantsQuarters = class ServantsQuarters extends App.Facilities.Facility {
	constructor() {
		const servantsQuarters = App.Entity.facilities.servantsQuarters;
		const decommissionHandler = () => {
			let sq = App.Entity.facilities.servantsQuarters;
			sq.capacity = 0;
			sq.name = "仆人宿舍";
			sq.decoration = "standard";
			sq.setUpgrade('monitoring', 0);
			sq.setRule('stewardessImpregnates', 0);
			sq.setRule('sexualRelief', 1);
		};

		super(
			servantsQuarters,
			decommissionHandler,
		);

		V.nextButton = "返回主界面";
		V.nextLink = "Main";
		App.UI.StoryCaption.encyclopedia = "仆役宿舍";
	}

	/** @returns {string} */
	get intro() {
		const text = [];

		text.push(this.facility.nameCaps, this.decorations);

		if (this.facility.hostedSlaves() > 2) {
			text.push(`${this.facility.nameCaps}正忙于催促奴隶们干活。一班仆人在吃饭、打扫住处和沐浴。第二班在睡觉，第三班则在顶层公寓里清洁和侍奉。`);
		} else if (this.facility.hostedSlaves() > 0) {
			text.push(`几名奴隶正在仆役区干活。他们必须在仅有的时间里，把自己的需求和其他所有人更优先的需求分摊开来。`);
		} else if (S.Stewardess) {
			text.push(`${S.Stewardess.slaveName} 独自一人，似乎因为没人可差遣而相当落寞。`);
		} else {
			text.push(`你的奴隶都没有在仆人宿舍外工作。`);
		}

		return text.join(' ');
	}

	/** @returns {string} */
	get decorations() {
		/** @type {FC.Facilities.Decoration} */
		const FS = {
			"Roman Revivalist": `简朴却实用。长长的宿舍一端有一处壁龛，里面设着一座供奉罗马家庭女神的神龛。`,
			"Neo-Imperialist": `对于单纯的仆人住所来说，这些地方出乎意料地豪华。它们是一间大型公共宿舍，但那些营房式的床铺是柔软、干净的高科技舱体，每排叠放两张，之间挂着饰有你家族纹章的旗帜，旗帜在空气中轻轻飘荡，仿佛在嘲弄你的存在。墙上点缀着几幅小挂毯，大多描绘着看起来很快乐的仆人在打扫和做饭，那些仆人衣衫褴褛，汗水顺着他们布满老茧的手臂滑落，而他们却笑容满面，仿佛在享受着被主人支配和羞辱的快感。`,
			"Aztec Revivalist": `朴素却宏伟。每个角落都矗立着一座神祇纪念碑，当阳光透进来时，所有黑曜石装饰都闪烁着光芒。`,
			"Egyptian Revivalist": `实用，但温暖且维护良好。在长宿舍的一端有一个壁龛，里面供奉着埃及的奴性女神。`,
			"Edo Revivalist": `简朴而实用。每天地板上都会铺上新鲜垫子，由毯子和木块搭成的简易床铺会在日出前整齐地收靠在墙边。`,
			"Arabian Revivalist": `实用，却又温暖且维护良好。地面铺着图案精美的瓷砖；有洁净流水的水道，只要愿意露天沐浴，就很容易保持清洁清爽。`,
			"Chinese Revivalist": `简朴却实用。在长宿舍的一端有一个壁龛，里面设有一座神龛，供奉着一尊警觉的龙青铜像。`,
			"Antebellum Revivalist": `简朴但实用。环境有一种毫不让步的敌意质感。其设计刻意给人一种${this.facility.nameCaps}与顶层公寓其余部分分隔开来的印象。`,
			"Chattel Religionist": `简朴而实用。这里的仆从应当保持洁净、勤勉工作；若不如此，便有一间忏悔室为他们准备着。`,
			"Degradationist": `既严酷又实用。仆人们在这里睡得很不安稳，因为他们知道，哪怕躺在自己简陋的铺盖上，也随时可能遭到虐待。`,
			"Repopulationist": `舒适且维护良好。虽然这里几乎没有隐私，但仆人们的生活有保障。甚至还有一个小休息区，供他们在轮班间隙让怀孕的身体休息。一个壁橱里放着专门的清洁工具，以适应他们膨胀的身体。`,
			"Eugenics": `舒适且维护良好。虽然这里几乎没有隐私，但仆从们得到了照顾。他们被要求始终为其他奴隶以及任何有需要的低等公民携带避孕用品。`,
			"Asset Expansionist": `都很舒适且保养良好。墙上挂着色情图片，描绘着拥有巨大乳房的奴隶认真享受巨大阴茎的场景。`,
			"Transformation Fetishist": `舒适且维护良好。墙上挂着色情图片，描绘着植入巨大假体的奴隶认真享受性爱。`,
			"Gender Radicalist": `都很舒适且保养得很好。墙壁上挂着许多色情图片，描绘了各种奴隶认真地享受着将阴茎插入肛门的场景。`,
			"Gender Fundamentalist": `都很舒适且保养良好。墙上挂着色情图片，描绘着漂亮的女奴隶被肌肉男强奸的场景。`,
			"Physical Idealist": `舒适且打理得当。墙上有一些软色情画作，画中肌肉线条优美、涂满油脂的男女正对着镜头展示肌肉和摆姿势。`,
			"Supremacist": `是简朴的，因为这是下等种族的仆人所应得的全部。房间的角落里有一个鞭刑柱，这样每当一个奴隶被鞭打时，其他人都必须观看。`,
			"Subjugationist": `它们是简朴的，因为这就是${V.arcologies[0].FSSubjugationistRace}的家仆所需要的和应得的。房间的角落里有一个鞭刑柱，每当奴隶被鞭打时，其他人都必须观看。`,
			"Paternalist": `舒适且维护良好。虽然这里没什么隐私，但仆人们得到了照顾。甚至还有一个小休息区供他们定期休息。`,
			"Pastoralist": `这里舒适且保养良好。墙壁上贴有色情图片，描绘着乳汁充足的奴隶认真享受性爱。仆人们被提供牛奶饮用。`,
			"Maturity Preferentialist": `这些设施既舒适又实用。墙壁上贴着激励性的海报，上面描绘着面带微笑的 MILF 仆人，鼓励成熟的奴隶微笑、服务，并像好女孩一样被强奸。`,
			"Youth Preferentialist": `舒适，但设备齐全，足以管束不听话的奴隶。公共区域设有教学屏幕，讲解擦地板和口交等基本奴隶任务。`,
			"Body Purist": `都很舒适且保养良好。墙上挂着色情画，画中美艳的奴隶正尽情享受性爱。`,
			"Slimness Enthusiast": `都很舒适且保养良好。墙上挂着色情画，画中纤细的奴隶正尽情享受性爱。`,
			"Hedonistic": `舒适且维护良好。轮班之间有许多柔软的沙发可供躺卧，还有若干喂食器让仆从们吃饱喝足、心满意足。墙上挂着色情图片，描绘着肥胖的奴隶一边认真地享受性爱，一边把她们自己和伴侣的脸塞得满满的，口水和精液顺着下巴滴落，沾湿了彼此的衣襟和地板。`,
			"Intellectual Dependency": `很舒适，但设备齐全，足以牢牢控制那些不听话的奴隶。公共区域设有教学屏幕，播放着如何彻底擦净地板、如何乖乖待在原地等基本奴隶任务的演示。各种各样的玩具被随意摆放，目的是让奴隶们在工作时分散对性事的注意力，保持头脑清醒，专注于服从与劳动。`,
			"Slave Professionalism": `舒适且维护良好，前提是奴隶能够理解如何使用这些设施。这里有大量杂役可供分配，让头脑保持忙碌和敏锐。`,
			"Petite Admiration": `舒适且维护良好——当然，前提是奴隶个子够矮。那些站得太高的会觉得住处局促，工具也短得恼人。`,
			"Statuesque Glorification": `舒适且维护良好——当然，前提是奴隶足够高。那些太矮的会发现这些设施够不着，而工具则长得令人痛苦。`,
			"standard": `很舒适。仆人们一起睡在宿舍里，一起在小厨房吃饭，一起在公共淋浴间洗澡，然后前往顶层公寓提供服务。`,
		};

		const res = FS[this.facility.decoration];

		if (!res) {
			throw new Error(`在 装饰项() 中发现未知的 装饰项 值 '${this.facility.decoration}'。`);
		}

		return res;
	}

	/** @returns {FC.Facilities.Expand} */
	get expand() {
		return {
			desc: `${this.facility.nameCaps} 有空间在 ${numberWithPluralOne(this.facility.capacity, "slave")} 服役期间收留对方。那里 ${this.facility.hostedSlaves() === 1 ? `is currently ${num(this.facility.hostedSlaves())} slave` : `are currently ${num(this.facility.hostedSlaves())} slaves`} serving in ${this.facility.name}.`,
			removeSlave: "成为仆人",
		};
	}

	/** @returns {FC.IUpgrade[]} */
	get upgrades() {
		return [
			{
				object: V.servantsQuarters.upgrades,
				property: "monitoring",
				tiers: [
					{
						value: 0,
						upgraded: 1,
						text: `住所是标准的。`,
						link: `升级监控系统以强迫其更加努力工作`,
						cost: 10000 * globalThis.upgradeMultiplier('engineering') * globalThis.upgradeMultiplier('hacking'),
						handler: () => globalThis.IncreasePCSkills('hacking', 0.1),
						notes: [`将增加维护费用`],
					},
					{
						value: 1,
						text: `宿舍已升级，配备了增强监控系统，以迫使仆役更努力地工作，提高他们的服从度和效率。`,
					},
				],
			},
		];
	}

	/** @returns {FC.Facilities.Rule[]} */
	get rules() {
		return [
			{
				object: V.servantsQuarters.rules,
				property: "stewardessImpregnates",
				prereqs: [
					!!S.Stewardess,
					!!canAchieveErection(S.Stewardess) && S.Stewardess.pubertyXY === 1,
					!!V.seePreg,
				],
				options: [
					{
						get text() {
							const {He, himself} = getPronouns(S.Stewardess);
							return `${He} 可被指示让女仆们保持怀孕 ${himself}。`;
						},
						link: `不要让女仆怀孕`,
						value: 0,
					},
					{
						get text() {
							const {his} = getPronouns(S.Stewardess);
							return `让女仆们保持怀孕是 ${his} 工作的一部分。`;
						},
						link: `与女仆怀孕`,
						value: 1,
					},
				],
			},
			{
				object: V.servantsQuarters.rules,
				property: "sexualRelief",
				prereqs: [],
				options: [
					{
						text: `女仆不会向你的奴隶提供任何性服务。`,
						link: `不提供性服务`,
						value: 0,
					},
					{
						text: `女仆会在奴隶提出要求时提供有限的性服务和纾解，作为其日常职责的一部分。`,
						link: `提供性服务`,
						value: 1,
					},
				],
			},
		];
	}

	/** @returns {HTMLDivElement} */
	get staffing() {
		const div = document.createElement("div");
		const slavesLength = slaveCount();

		div.append(`你的家仆是 `);
		const capacity = totalServantCapacity();
		if (capacity > slavesLength * 1.5) {
			div.append(`坦率地说，目前数量比你实际需要的还多，而且有些不得不忙于没有成效的“瞎忙活”。你应该考虑把一些人重新分配到其他任务上。`);
		} else if (capacity >= slavesLength * 0.95) {
			div.append(`足以妥善清理你的设施并照料你的奴隶，同时不会有太多空闲时间。你的奴隶既不太多，也不太少。`);
		} else if (capacity >= slavesLength * 0.5) {
			div.append(`总是忙个不停，大概还需要多些帮手。`);
		} else {
			div.append(`严重人手不足。分配更多奴隶会带来经济收益。`);
		}

		div.append(` 他们目前最多能帮助减少 ${num(capacity)} 名奴隶的维护成本，而你有 ${num(slavesLength)}。`);

		return div;
	}

	/** @returns {HTMLDivElement} */
	get milking() {
		const div = document.createElement("div");

		if (V.servantMilkers) {
			div.append(`由于仆人们大部分时间都在顶层公寓度过，任何正在泌乳的仆人都会使用随处可见的挤奶器。`);
		}

		return div;
	}

	/** @returns {HTMLDivElement[]} */
	get customNodes() {
		return [
			this.staffing,
			this.milking,
		];
	}
};
