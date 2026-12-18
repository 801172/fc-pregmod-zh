/**
 * Gives detailed info related to the slaves status in the elite breeding program
 * @param {FC.SlaveState} [slave] The slave to be examined
 * @returns {DocumentFragment}
 */
App.Interact.eliteBreedingExam = function(slave = null) {
	const frag = new DocumentFragment();
	const eliteAngered = V.failedElite > 100;
	const SlaveProfessionalismEstablished = V.arcologies[0].FSSlaveProfessionalism > 20;
	const cost = 5000;

	let r = [];

	if (!slave) {
		r.push(`每检查一名奴隶，都会从你的账户中扣除<span class='yellowgreen'>${cashFormat(cost)}</span>的费用。`);
	}
	r.push(
		`更新会定期发布。跟上最新版本是你自己的责任。`,
		`失败者将被绝育。请在提交奴隶测试前确保其符合以下标准。我们对浪费的时间概不负责。`,
	);
	if (!slave) {
		r.push(`奴隶不能穿着 Fuckdoll 服装、不育或已经怀孕。`);
	} else {
		r.push(`${slave.slaveName} 有待审查：`);
	}
	App.Events.addNode(frag, r, "div");
	r = [];

	const table = App.UI.DOM.appendNewElement("table", frag, null, ["padded-columns"]);
	/** @type {[(slave: FC.SlaveState) => boolean, string][]} */
	const checks = [];

	checks.push(
		[
			slave => slave.intelligence + slave.intelligenceImplant >= (eliteAngered ? 95 : 50),
			`必须是${eliteAngered ? 'highly intelligent' : 'very smart'}`
		],
		[
			slave => Beauty(slave) >= (eliteAngered ? 120 : 100),
			`美貌必须为${eliteAngered ? 'unbelievably' : ''}`
		],
		[
			slave => slave.face >= (eliteAngered ? 95 : 40),
			`必须拥有${eliteAngered ? 'breathtaking' : 'gorgeous'}的脸`
		],
		[
			slave => slave.chem <= 20,
			`不得过度受药物使用影响`
		],
		[
			slave => slave.addict === 0,
			`不得吸毒成瘾`
		],
	);

	if (V.arcologies[0].FSMaturityPreferentialist > 20 || V.arcologies[0].FSYouthPreferentialist > 20) {
		const targetAge = 24;

		if (V.arcologies[0].FSMaturityPreferentialist > 20) {
			checks.push([
				slave => slave.physicalAge > targetAge,
				`必须年长于${targetAge}`
			]);
		} else {
			checks.push([
				slave => slave.physicalAge <= targetAge,
				`必须为${targetAge}或更年轻`
			]);
		}
	}

	if (V.arcologies[0].FSIntellectualDependency > 20) {
		checks.push([
			slave => slave.energy >= 96,
			`必须始终处于性 receptive 状态`
		]);
	} else if (V.arcologies[0].FSSlaveProfessionalism > 20) {
		checks.push(
			[
				slave => slave.skill.vaginal + adjustedPenSkill(slave) + slave.skill.anal + slave.skill.oral + slave.skill.entertainment + slave.skill.whoring >= (eliteAngered ? 500 : 400),
				`必须能够掌握技能`
			],
			[
				slave => slave.accent <= 1,
				`必须能够雄辩而准确地表达`
			],
		);
	}

	if (V.arcologies[0].FSPetiteAdmiration > 20 || V.arcologies[0].FSStatuesqueGlorification > 20) {
		const targetHeight = V.arcologies[0].FSPetiteAdmiration > 20 ? 150 : 186;
		if (V.arcologies[0].FSPetiteAdmiration > 20) {
			checks.push(
				[
					slave => (slave.height - (slave.heightImplant * 10)) < targetHeight,
					`天生非常矮（${targetHeight}厘米）`
				],
				[
					slave => (slave.height - (slave.heightImplant * 10)) < Height.mean(slave) - 15,
					`天生必须比同龄人矮很多`
				],
			);
		} else if (V.arcologies[0].FSStatuesqueGlorification > 20) {
			checks.push([
				slave => (slave.height - (slave.heightImplant * 10)) > targetHeight,
				`天生非常高（${targetHeight}厘米）`
			]);
		}
	}

	if (V.arcologies[0].FSSupremacist > 20 || V.arcologies[0].FSSubjugationist > 20) {
		const targetRace = V.arcologies[0].FSSupremacist > 20 ? V.arcologies[0].FSSupremacistRace : V.arcologies[0].FSSubjugationistRace;
		if (V.arcologies[0].FSSupremacist > 20) {
			checks.push([
				slave => slave.race === targetRace,
				`Must be ${targetRace}`
			]);
		} else {
			checks.push([
				slave => slave.race !== targetRace,
				`不得为 ${targetRace}`
			]);
		}
	}

	if (V.arcologies[0].FSGenderRadicalist > 20) {
		checks.push([
			slave => slave.dick >= 1 && slave.balls >= 1,
			`必须拥有功能正常的阴茎`
		]);
	} else if (V.arcologies[0].FSGenderFundamentalist > 20) {
		checks.push([
			slave => slave.dick === 0 && slave.balls === 0,
			`必须是生理女性`
		]);
	}

	if (V.arcologies[0].FSPaternalist > 20) {
		checks.push([
			slave => slave.intelligenceImplant >= (SlaveProfessionalismEstablished ? 30 : 15),
			`教育程度必须为${SlaveProfessionalismEstablished ? 'well' : ''}`
		]);
		checks.push([
			slave => slave.health.condition >= 60,
			`必须身体健康`
		]);
	}

	if (SlaveProfessionalismEstablished) {
		checks.push([
			slave => slave.intelligenceImplant >= 15,
			`必须受过良好教育`
		]);
	}

	if (V.arcologies[0].FSBodyPurist > 20) {
		checks.push([
			slave => slave.chem <= (eliteAngered ? 0 : 15),
			`必须有低致癌物水平`
		]);
		checks.push([
			slave => slave.boobsImplant + slave.buttImplant + slave.lipsImplant + slave.hipsImplant + slave.shouldersImplant === 0 && slave.faceImplant <= 5 && slave.bellyImplant === -1,
			`必须无植入物`
		]);
	}

	if (V.arcologies[0].FSHedonisticDecadenceLaw2 === 1){
		checks.push(
			[
				slave => slave.butt >= 5,
				`必须拥有巨大的臀部`
			],
			[
				slave => slave.boobs >= 2000,
				`必须有巨大的乳房`
			],
		);
	} else if (V.arcologies[0].FSGenderFundamentalistLawBeauty + V.arcologies[0].FSGenderRadicalistLawBeauty > 0){
		if (V.arcologies[0].FSAssetExpansionist > 20) {
			checks.push(
				[
					slave => slave.butt.isBetween(5, 8, true),
					`Must have huge butt`
				],
				[
					slave => slave.boobs.isBetween(1600, 4300, true),
					`必须有庞大的乳房`
				],
			);
		} else {
			checks.push(
				[
					slave => slave.butt.isBetween(3, 4, true),
					`必须有健康的屁股`
				],
				[
					slave => slave.boobs.isBetween(500, 800, true),
					`必须有好看的乳房`
				],
			);
		}
	} else if (V.arcologies[0].FSSlimnessEnthusiast > 20) {
		if (V.arcologies[0].FSSlimnessEnthusiastLaw === 1) {
			checks.push([
				slave => slave.butt <= 1,
				`必须有平坦的臀部`
			]);
			checks.push([
				slave => slave.boobs <= 300,
				`必须是平胸`
			]);
		} else {
			checks.push([
				slave => slave.butt <= 2,
				`必须有紧致的臀部`
			]);
			checks.push([
				slave => slave.boobs <= 400,
				`必须有光滑的胸部`
			]);
		}
	} else if (V.arcologies[0].FSAssetExpansionist > 20) {
		if (V.arcologies[0].FSTransformationFetishist > 20) {
			checks.push(
				[
					slave => slave.butt >= 6,
					`必须有巨大的臀部`
				],
				[
					slave => slave.boobs >= 1000,
					`Must be busty`
				],
			);
		} else {
			checks.push(
				[
					slave => slave.butt - slave.buttImplant >= 6,
					`必须天生拥有巨大的臀部`
				],
				[
					slave => slave.boobs - slave.boobsImplant >= 1000,
					`必须天生胸部丰满`
				],
			);
		}
	}

	if (V.arcologies[0].FSSlimnessEnthusiast > 20) {
		if (V.arcologies[0].FSHedonisticDecadence > 20) {
			checks.push([
				slave => slave.weight <= 30,
				`不得大于“毛绒”`
			]);
		} else {
			checks.push([
				slave => slave.weight <= 0,
				`Must be thin`
			]);
		}
	}

	if (V.arcologies[0].FSPastoralist > 20) {
		checks.push([
			slave => slave.lactation === 1,
			`必须是自然泌乳`
		]);
	}
	if (V.arcologies[0].FSPhysicalIdealist > 20) {
		if (V.arcologies[0].FSPhysicalIdealistLaw === 1) {
			const musclesMin = 20;
			const musclesMax = 50;

			checks.push(
				[
					slave => slave.weight <= 30,
					`不得超重`
				],
				[
					slave => slave.muscles.isBetween(musclesMin, musclesMax, true),
					`必须健美，但不能过于肌肉发达`
				],
			);
		} else {
			checks.push([
				slave => slave.muscles > 95,
				`必须极其肌肉发达`
			]);
		}
	} else if (V.arcologies[0].FSHedonisticDecadence > 20) {
		const targetWeight = V.arcologies[0].FSSlimnessEnthusiast > 20 ? 10 : 95;

		if (V.arcologies[0].FSSlimnessEnthusiast > 20) {
			checks.push([
				slave => slave.weight > targetWeight,
				`必须高于“匀称”`
			]);
		} else {
			checks.push([
				slave => slave.weight > targetWeight,
				`必须又大又软又肥`
			]);
		}
	}

	if (slave) {
		checks.forEach(check => {
			const tr = App.UI.DOM.appendNewElement("tr", table);

			App.UI.DOM.appendNewElement("td", tr, `• ${check[1]}`);

			if (!check[0](slave)) {
				App.UI.DOM.appendNewElement("td", tr, `FAILED`, ["red"]);
			} else {
				App.UI.DOM.appendNewElement("td", tr, `PASSED`, ["lime"]);
			}
		});

		if (checks.some(check => !check[0](slave))) {
			r.push(`上述奴隶已被判定为 <span class="red">unsuitable</span> 不适合繁殖。`);

			slave.preg = -3;
		} else {
			r.push(`上述奴隶被认为<span class="green">值得</span>用于繁殖，并已被标记为如此。请注意对繁殖奴隶的限制增加。`);
			r.push(`她们不得被用于公共用途或任何可能伤害腹中成长胎儿的事情。她们体内的孩子被视为精英阶层成员，因此任何对其造成的伤害都会导致繁育者的主人受到严厉惩罚。孩子的发育将受到密切监测；如果胎儿被认定并非主人的血脉（或精英阶层的任何其他成员），该主人将面临巨额罚款。`);

			slave.breedingMark = 1;
			slave.pregControl = "none";

			const job = App.Utils.jobForAssignment(slave.assignment);
			const consequences = [];
			if (slave.assignment === Job.BODYGUARD || (job && job.desc.publicSexUse)) {
				removeJob(slave, slave.assignment);
				consequences.push(`被重新分配到<span class="green">休息</span>`);
			}
			if (V.pit) {
				if (V.pit.trainingIDs.includes(slave.ID)) {
					removeJob(slave, Job.ARENA);
					consequences.push(`<span class="yellow">移出</span> ${V.pit.name} 的训练名单`);
				}
				if (V.pit.fighterIDs.includes(slave.ID)) {
					removeJob(slave, Job.PIT);
					consequences.push(`<span class="yellow">移出</span> ${V.pit.name} 的战斗名单`);
				}
			}
			if (consequences.length > 0) {
				App.Events.addNode(frag, r, "div");
				r = [];
				const {He} = getPronouns(slave);
				r.push(`${He} 已被自动${toSentence(consequences)}。`);
			}
		}

		cashX(-cost, "capEx");
	} else {
		checks.forEach(check => {
			const tr = App.UI.DOM.appendNewElement("tr", table);

			App.UI.DOM.appendNewElement("td", tr, check[1]);
		});
	}

	// hack to circumvent default SugarCube styling
	table.style.marginLeft = "1em";

	App.Events.addNode(frag, r, "div");

	return frag;
};
