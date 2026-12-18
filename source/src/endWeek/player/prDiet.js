App.EndWeek.Player.diet = function(PC = V.PC) {
	const r = [];

	let growthGoal;
	let roll;
	let target;
	let weightShift;
	let weightLoss;
	let weightGain;
	const gigantomastiaMod = getMastiaMod(PC);
	const rearQuirk = PC.geneticQuirks.rearLipedema === 2 ? 2 : 0;
	const boobSize = App.Medicine.fleshSize(PC, 'boobs');
	const buttSize = App.Medicine.fleshSize(PC, 'butt');
	const ballSize = PC.balls - PC.ballsImplant;

	if (canEatFood(PC)) {
		playerFoodEffects();
	} else {
		slaveFood();
		slaveFoodEffects();
	}
	outsideEffects();

	return r.join(" ");

	function playerFoodEffects() {
		switch (PC.diet) {
			case PCDiet.HEALTHY:
				r.push(`你保持着符合你身份的健康、高品质饮食。`);
				break;
			case PCDiet.RESTRICTED:
				weightLoss = 4;
				if (PC.weightDirection === -1) {
					PC.weight -= (weightLoss + 3);
					r.push(`你坚持严格节食，<span class="change positive">减掉了大量体重。</span>`);
				} else if (PC.weightDirection === 1) {
					PC.weight -= (weightLoss - 3);
					r.push(`尽管坚持严格饮食，<span class="change positive">你几乎没减掉任何体重。</span>`);
				} else {
					PC.weight -= weightLoss;
					r.push(`你坚持严格饮食，<span class="change positive">减掉了一些体重。</span>`);
				}
				PC.weight = Math.max(PC.weight, -100);
				sharedAssetLoss(weightLoss);
				if (PC.weight < -95) {
					r.push(`你身体上不能再减重了，所以从下周起你将<span class="noteworthy">恢复正常饮食</span>。`);
					PC.diet = PCDiet.HEALTHY;
				}
				break;
			case PCDiet.FATTEN: // weight gain
				weightGain = 7;
				if (PC.weightDirection === -1) {
					PC.weight += (weightGain - 3);
					r.push(`尽管你一整天不停地大吃大喝，你<span class="change positive">只增加了一点体重。</span>`);
				} else if (PC.weightDirection === 1) {
					PC.weight += (weightGain + 3);
					r.push(`你在醒着的时候几乎不停地吃东西，狼吞虎咽，<span class="change positive">体重增加了很多。</span>`);
				} else {
					PC.weight += weightGain;
					r.push(`你在醒着的时候几乎不停地吃，暴食到 <span class="change positive">体重增加。</span>`);
				}
				sharedAssetGain(weightGain);
				if (PC.weight > 200) {
					r.push(`再胖下去只会让你的健康面临更大风险，所以从下周起你将<span class="noteworthy">恢复正常饮食</span>。`);
					PC.diet = PCDiet.HEALTHY;
				}
				PC.weight = Math.min(PC.weight, 200);
				break;
			case PCDiet.MUSCLE: // Muscle Gain
				gainMuscle();
				break;
			case PCDiet.SLIM: // Muscle Loss
				loseMuscle();
				break;
			case PCDiet.EXOTIC:
				r.push(`你坚持一种充满异域食物和饮品的不寻常饮食，其中既有传闻中的也有已被证实的，以提升你的性能力。`);
				if (PC.dick.isBetween(0, 3) && random(1, 100) > 95) {
					r.push(`你觉得自己下面似乎变大了一些。快速量了一下，证实了<span class="change positive">你的鸡巴变粗了。</span>`);
					PC.dick += 1;
				}
				if ((PC.geneMods.NCS === 0 && PC.balls.isBetween(0, 6) && random(1, 100) > 95) || (PC.geneMods.NCS === 1 && PC.balls.isBetween(0, 3) && random(1, 100) > 99)) {
					r.push(`<span class="change positive">为你的睾丸增加的重量</span>是个令人愉快的副作用。`);
					PC.balls += 1;
				}
				if (PC.vagina >= 0 && PC.vaginaLube < 2) {
					if (PC.vagina >= 0 && PC.vaginaLube === 0 && PC.energy > 20 && random(1, 100) > (100 - (PC.energy / 4))) {
						r.push(`它也让人兴奋起来；<span class="change positive">你的pussy不再那么干了。</span>`);
						PC.vaginaLube = 1;
					} else if (PC.energy > 95 && random(1, 100) > 40 + ((100 - PC.energy) * 10)) {
						r.push(`这也让欲望不断高涨；<span class="change positive">你的阴道变得如此湿润</span>，以至于在用餐结束时你已经因兴奋而全身湿透。`);
						PC.vaginaLube = 2;
					}
				}
				break;
			case PCDiet.MEDICINAL:
				r.push(`你坚持一种不同寻常的饮食，满是已知能<span class="health inc">强健体魄、治疗疾病和净化身体</span>的异域食物与饮品。`);
				if (canTaste(PC)) {
					r.push(`出乎意料地令人愉快，只是有点贵。`);
				} else {
					r.push(`它相当昂贵，所以你希望能真正尝到它。`);
				}
				if (PC.health.condition <= 90) {
					improveCondition(PC, 2);
				}
				if (PC.chem > 1) {
					PC.chem--;
				}
				break;
		}
	}

	function slaveFood() {
		r.push(`由于你只能吃奴隶食品，你格外小心，确保自己只食用不含任何操控性添加剂的混合物。`);
		if (V.feeder === 1 && ![PCDiet.FEMALE, PCDiet.MALE, PCDiet.FUTA, PCDiet.WEANING].includes(PC.diet)) {
			r.push(`升级后的厨房会密切监控你的饮食，在这方面有所帮助。`);
		}
	}

	function slaveFoodEffects() {
		let superFetKnown;

		switch (PC.diet) {
			case PCDiet.RESTRICTED: // weight loss
				weightLoss = 5 + (V.feeder * 2);
				if (PC.weightDirection === -1) {
					PC.weight -= (weightLoss + 3);
					r.push(`你坚持严格节食，<span class="change positive">减掉了大量体重。</span>`);
				} else if (PC.weightDirection === 1) {
					PC.weight -= (weightLoss - 3) - (V.feeder);
					r.push(`尽管坚持严格饮食，<span class="change positive">你几乎没减掉任何体重。</span>`);
				} else {
					PC.weight -= weightLoss;
					r.push(`你坚持严格饮食，<span class="change positive">减轻了体重。</span>`);
				}
				PC.weight = Math.max(PC.weight, -100);
				sharedAssetLoss(weightLoss);
				if (PC.weight < -95) {
					r.push(`你身体上不能再减重了，所以从下周起你将<span class="noteworthy">恢复正常饮食</span>。`);
					PC.diet = PCDiet.HEALTHY;
				}
				break;
			case PCDiet.FATTEN: // weight gain
				weightGain = 5 + (V.feeder * 2);
				if (PC.weightDirection === -1) {
					PC.weight += Math.max((weightGain - 3) - (V.feeder), 1);
					r.push(`尽管你整天大吃特吃额外的食物，你<span class="change positive">只长了一点点体重。</span>`);
				} else if (PC.weightDirection === 1) {
					PC.weight += weightGain + 3;
					r.push(`你一天中额外进食多餐，大吃特吃，<span class="change positive">体重增加了不少。</span>`);
				} else {
					PC.weight += weightGain;
					r.push(`你整天额外加餐，暴饮暴食以<span class="change positive">增加体重。</span>`);
				}
				sharedAssetGain(weightGain);
				if (PC.weight > 200) {
					r.push(`再胖下去只会让你的健康面临更大风险，所以从下周起你将<span class="noteworthy">恢复正常饮食</span>。`);
					PC.diet = PCDiet.HEALTHY;
				}
				PC.weight = Math.min(PC.weight, 200);
				break;
			case PCDiet.CORRECTIVE: // normalizes weight towards 0
				weightShift = 0;
				r.push(`你努力改善饮食，让自己恢复到健康的体重。`);
				if (PC.weight < -10) {
					weightShift = V.feeder + 1;
				} else if (PC.weight > 10) {
					weightShift = -(V.feeder + 1);
				}
				if (PC.weightDirection === -1) {
					PC.weight += (weightShift - random(0, 1));
				} else if (PC.weightDirection === 1) {
					PC.weight += (weightShift + random(0, 1));
				} else {
					PC.weight += weightShift;
				}
				if (weightShift < 0) {
					if (PC.hormoneBalance > 30 && PC.geneMods.NCS !== 0) { // 'Expected' breast size based on weight for feminine-bodied slaves
						growthGoal = Math.trunc((100 + (PC.weight + 100) * 5 + 2 * PC.lactationAdaptation) * (0.85 + PC.hormoneBalance / 400) * gigantomastiaMod);
						roll = 600;
						target = Math.trunc(Math.clamp(weightShift * 20 + (boobSize - growthGoal) / 5, 0, 270));
					} else { // For masculine- and childish-bodied slaves
						growthGoal = ((PC.weight + 100) * 2 + PC.lactationAdaptation) * gigantomastiaMod;
						roll = 200;
						target = Math.trunc(Math.clamp(weightShift * 2 + (boobSize - growthGoal) / 20, 0, 68));
					}
					if (random(1, roll) <= target && gigantomastiaMod < 3 && boobSize > 100) {
						r.push(`<span class="change negative">你的胸部变小了一点。</span>`);
						if (random(1, 2) === 1) {
							PC.boobs -= 20;
						} else {
							PC.boobs -= 10 * (1 + PC.geneMods.NCS);
						}
					}
					if (PC.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000 */
						growthGoal = Math.trunc((PC.weight + 100) * 25 * (0.9 + PC.hormoneBalance / 600) * (rearQuirk / 2 + 1));
						roll = 60000;
						target = Math.trunc(Math.clamp(weightShift * 1000 + (buttSize * 1000 - growthGoal) * 2, 0, 36000));
					} else { // For masculine- and childish-bodied slaves, likewise scaled up
						growthGoal = Math.trunc((PC.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
						roll = 100000;
						target = Math.trunc(Math.clamp(weightShift * 1000 + (buttSize * 1000 - growthGoal) * 4, 0, 72000));
					}
					if (random(1, roll) <= target && buttSize > 0) {
						r.push(`<span class="change negative">你的臀部缩小了一点。</span>`);
						PC.butt -= 1;
					}
				} else if (weightShift > 0) {
					if (PC.hormoneBalance > 30 && PC.geneMods.NCS !== 1) { // 'Expected' breast size based on weight for feminine-bodied slaves */
						growthGoal = Math.trunc((100 + (PC.weight + 100) * 5 + 2 * PC.lactationAdaptation) * (0.85 + PC.hormoneBalance / 400) * gigantomastiaMod);
						roll = 600;
						target = Math.trunc(Math.clamp(weightShift * 20 - (boobSize - growthGoal) / 5, 0, 270));
					} else { // For masculine- and childish-bodied slaves */
						growthGoal = ((PC.weight + 100) * 2 + PC.lactationAdaptation) * gigantomastiaMod;
						roll = 200;
						target = Math.trunc(Math.clamp(weightShift * 2 - (boobSize - growthGoal) / 20, 0, 68));
					}
					if (PC.geneMods.NCS === 1) {
						roll *= 2;
					}
					if (random(1, roll) <= target) {
						r.push(`部分脂肪 <span class="change positive">进入了你的胸部。</span>`);
						if (random(1, 2) === 1) {
							PC.boobs += 40 / (1 + PC.geneMods.NCS);
						} else {
							PC.boobs += 20 / (1 + PC.geneMods.NCS);
						}
					}
					if (PC.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000
						growthGoal = Math.trunc((PC.weight + 100) * 25 * (0.9 + PC.hormoneBalance / 600) * (rearQuirk / 2 + 1));
						roll = 60000;
						target = Math.trunc(Math.clamp(weightShift * 1000 - (buttSize * 1000 - growthGoal) * 2, 0, 36000));
					} else { // For masculine- and childish-bodied slaves, likewise scaled up
						growthGoal = Math.trunc((PC.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
						roll = 100000;
						target = Math.trunc(Math.clamp(weightShift * 1000 - (buttSize * 1000 - growthGoal) * 4, 0, 72000));
					}
					if (PC.geneMods.NCS === 1) {
						roll *= 2;
					}
					if (random(1, roll) <= target) {
						r.push(`<span class="change positive">你的臀部变软了。</span>`);
						PC.butt += 1;
					}
				}
				if (PC.weight >= -10 && PC.weight <= 10) {
					r.push(`既然你现在已经达成目标，你将<span class="noteworthy">恢复正常的饮食。</span>`);
					PC.diet = PCDiet.HEALTHY;
				}
				break;
			case PCDiet.MUSCLE: // Muscle Gain
				gainMuscle();
				break;
			case PCDiet.SLIM: // Muscle Loss
				loseMuscle();
				break;
			case PCDiet.CUM:
				if (PC.balls === 0) {
					r.push(`为了提高精液产量而坚持节食是一种浪费信用的行为，因为你一开始就没有生产任何精液，所以你将要<span class="noteworthy">回到正常的饮食。</span>`);
				} else {
					r.push(`你修改后的饮食对你的射精量产生了明显的影响；你的射精量比平常更大更浓稠。`);
					if ((PC.geneMods.NCS === 0 && PC.balls < 6 && random(1, 100) > 90) || (PC.geneMods.NCS === 1 && PC.balls < 3 && random(1, 100) > 95)) {
						r.push(`此外，你的<span class="change positive">睾丸已经稍微增大</span>，以更好地满足需求。`);
						PC.balls += 1;
					}
				}
				break;
			case PCDiet.FEMALE: // Female Hormones
				r.push(`不过，${V.feeder === 1 ? ", with support from the upgraded kitchen" : ""}你破例把女性激素加入饮食。`);
				if ((PC.ovaries === 1 || PC.mpreg === 1) && PC.balls > 0) { // herm
					if (PC.weight < (30 - (V.feeder * 20)) && PC.weightDirection !== -1) {
						r.push(`你<span class="change positive">长了一点肉</span>，都长在恰到好处的地方。`);
						PC.weight += 1;
						if (PC.weightDirection === 1) {
							PC.weight += 2;
						}
					}
					if (PC.geneMods.NCS === 0 && PC.boobs < ((500 * gigantomastiaMod) + (V.feeder * 300))) {
						r.push(`你经历了<span class="change positive">轻微的乳房增长</span>，这是由于额外的雌激素。`);
						PC.boobs += 10;
					}
					if (PC.geneMods.NCS === 0 && PC.butt < 4 && random(1, 100) > (75 - (rearQuirk * 20))) {
						r.push(`你逐渐发育的女性特征<span class="change positive">丰满了</span>你的臀部。`);
						PC.butt += 1;
					}
					if (PC.waist > -20) {
						r.push(`由于激素变化，你的腰<span class="change positive">略微变细</span>。`);
						PC.waist--;
					}
					if (PC.dick > 1 && (((PC.geneMods.NCS === 0) && (random(1, 100) > 95)) || ((PC.geneMods.NCS === 1) && (random(1, 100) > 43)))) {
						r.push(`你改变的身体化学状态导致了<span class="change negative">阴茎缩小。</span>`);
						PC.dick -= 1;
					}
					if (ballSize > 1 && (((PC.geneMods.NCS === 0) && (random(1, 100) > 95)) || ((PC.geneMods.NCS === 1) && (random(1, 100) > 43)))) {
						r.push(`你改变的身体化学状态导致了<span class="change negative">睾丸萎缩。</span>`);
						PC.balls -= 1;
					}
				} else if (PC.ovaries === 1 || PC.mpreg === 1) { // female
					if (PC.weight < (40 - (V.feeder * 15)) && PC.weightDirection !== 1) {
						r.push(`你<span class="change positive">长了一点肉</span>，都长在恰到好处的地方。`);
						PC.weight += 1;
						if (PC.weightDirection === 1) {
							PC.weight += 2;
						}
					}
					if (PC.geneMods.NCS === 0 && PC.boobs < (600 * gigantomastiaMod) + (V.feeder * 200)) {
						r.push(`你经历了<span class="change positive">轻微的乳房增长</span>，这是由于额外的雌激素。`);
						PC.boobs += 10;
					}
					if (PC.waist > -30) {
						r.push(`由于激素变化，你的腰<span class="change positive">略微变细</span>。`);
						PC.waist--;
					}
					if (PC.geneMods.NCS === 0 && PC.butt < 5 && random(1, 100) > (75 - (rearQuirk * 20))) {
						r.push(`你逐渐发育的女性特征<span class="change positive">丰满了</span>你的臀部。`);
						PC.butt += 1;
					}
				} else if (PC.balls > 0) { // male
					if (PC.weight < (30 - (V.feeder * 10)) && PC.weightDirection !== 1) {
						r.push(`你<span class="change positive">长了一点肉</span>，都长在恰到好处的地方。`);
						PC.weight += 1;
						if (PC.weightDirection === 1) {
							PC.weight += 2;
						}
					}
					if (PC.geneMods.NCS === 0 && PC.boobs < (400 * gigantomastiaMod) + (V.feeder * 150)) {
						r.push(`你经历了<span class="change positive">轻微的乳房增长</span>，这是由于额外的雌激素。`);
						PC.boobs += 10;
					}
					if (PC.waist > -10) {
						r.push(`由于激素变化，你的腰<span class="change positive">略微变细</span>。`);
						PC.waist--;
					}
					if (PC.geneMods.NCS === 0 && PC.butt < 3 && random(1, 100) > (75 - (rearQuirk * 20))) {
						r.push(`你逐渐发育的女性特征<span class="change positive">丰满了</span>你的臀部。`);
						PC.butt += 1;
					}
					if (PC.dick > 1 && (((PC.geneMods.NCS === 0) && (random(1, 100) > 99)) || ((PC.geneMods.NCS === 1) && (random(1, 100) > 48)))) {
						r.push(`你改变的身体化学状态导致了<span class="change negative">阴茎缩小。</span>`);
						PC.dick -= 1;
					}
					if (ballSize > 1 && (((PC.geneMods.NCS === 0) && (random(1, 100) > 99)) || ((PC.geneMods.NCS === 1) && (random(1, 100) > 48)))) {
						r.push(`你改变的身体化学状态导致了<span class="change negative">睾丸萎缩。</span>`);
						PC.balls -= 1;
					}
				}
				if (PC.energy < 70) {
					r.push(`激素激起你的性欲，让你在床上<span class="change positive">稍微更有精力</span>。`);
					PC.energy += 1;
				}
				if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) < PC.hormoneBalance && PC.lactation === 0) {
					if (V.geneticMappingUpgrade >= 1) {
						r.push(`雌性激素刺激你的溢乳症，<span class="change positive">触发你的乳汁分泌。</span>`);
					} else {
						r.push(`显然，这些女性荷尔蒙还附带了 <span class="change positive">一个你没有被告知的副作用：泌乳</span>。`);
					}
					PC.lactation = 1;
					PC.lactationDuration = 2;
				}
				break;
			case PCDiet.MALE: // Male Hormones
				r.push(`不过，${V.feeder === 1 ? ", with support from the upgraded kitchen" : ""}你破例把男性激素加入饮食。`);
				if ((PC.ovaries === 1 || PC.mpreg === 1) && PC.balls > 0) { // herm
					if (PC.muscles < 30) {
						r.push(`你感觉更强壮了，<span class="change positive">日益增长的肌肉也印证了这一点。</span>`);
						PC.muscles += 1 + V.feeder + PC.geneticQuirks.mGain;
					}
					if (PC.geneMods.NCS === 0 && PC.dick.isBetween(0, 4) && random(1, 100) > 95 - (V.feeder * 5)) {
						if (canAchieveErection(PC)) {
							r.push(`你注意到自己的 <span class="change positive">erection 比平时稍微大了一些。</span>`);
						} else {
							r.push(`你的阴茎虽然仍然疲软，但因你的饮食而变得 <span class="change positive">更粗</span>。`);
						}
						PC.dick += 1;
					}
					if (PC.geneMods.NCS === 0 && PC.balls < 3 && random(1, 100) > 95 - (V.feeder * 5)) {
						r.push(`你的睾丸感到沉重而饱满；进一步检查发现，在你的饮食作用下它们<span class="change positive">变大了</span>。`);
						PC.balls += 1;
					}
					if ((PC.geneMods.NCS === 0 && boobSize > 400 - (V.feeder * 100)) || (PC.geneMods.NCS === 1 && boobSize > 200) && gigantomastiaMod < 3) {
						r.push(`你的胸部<span class="change negative">略微变瘦了些。</span>`);
						PC.boobs -= 10;
						if (PC.geneMods.NCS === 1) {
							PC.boobs -= 10;
						}
					}
					if (PC.waist < 15) {
						r.push(`增加的睾酮<span class="change negative">使你的女性腰肢变粗。</span>`);
						PC.waist++;
					}
				} else if (PC.ovaries === 1 || PC.mpreg === 1) { // female
					if (PC.muscles < 15) {
						r.push(`你感觉更强壮了，<span class="change positive">日益增长的肌肉也印证了这一点。</span>`);
						PC.muscles += 1 + V.feeder + PC.geneticQuirks.mGain;
					}
					if ((PC.geneMods.NCS === 0 && boobSize > 500) || (PC.geneMods.NCS === 1 && boobSize > 200) && gigantomastiaMod < 3) {
						r.push(`你的乳房<span class="change negative">因饮食的男性化效果而失去了一些质量</span>。`);
						PC.boobs -= 10;
						if (PC.geneMods.NCS === 1) {
							PC.boobs -= 10;
						}
					}
					if (PC.waist < 0) {
						r.push(`额外的睾酮<span class="change negative">让你的腰变粗了。</span>`);
						PC.waist++;
					}
				} else if (PC.balls > 0) { // male
					if (PC.muscles < 60) {
						r.push(`你感觉更强壮了，<span class="change positive">日益增长的肌肉也印证了这一点。</span>`);
						PC.muscles += 1 + V.feeder + PC.geneticQuirks.mGain;
					}
					if (PC.geneMods.NCS === 0 && PC.dick.isBetween(0, 4) && random(1, 100) > 95 - (V.feeder * 5)) {
						if (canAchieveErection(PC)) {
							r.push(`你注意到自己的 <span class="change positive">erection 比平时稍微大了一些。</span>`);
						} else {
							r.push(`你的阴茎虽然仍然疲软，但因你的饮食而变得 <span class="change positive">更粗</span>。`);
						}
						PC.dick += 1;
					}
					if (PC.geneMods.NCS === 0 && PC.balls < 3 && random(1, 100) > 95 - (V.feeder * 5)) {
						r.push(`你的睾丸感到沉重而饱满；进一步检查发现，在你的饮食作用下它们<span class="change positive">变大了</span>。`);
						PC.balls += 1;
					}
					if (PC.waist < 30) {
						r.push(`额外的睾酮<span class="change negative">让你的腰变粗了。</span>`);
						PC.waist++;
					}
					if (boobSize > 300 && gigantomastiaMod < 3) {
						r.push(`你的胸部<span class="change negative">略微变瘦了些。</span>`);
						PC.boobs -= 10;
						if (PC.geneMods.NCS === 1) {
							PC.boobs -= 10;
						}
					}
				}
				if (PC.energy < 70) {
					r.push(`激素激起你的性欲，让你在床上<span class="change positive">稍微更有精力</span>。`);
					PC.energy += 1;
				}
				break;
			case PCDiet.FUTA: // Futa Hormones
				r.push(`不过${V.feeder === 1 ? ", with support from the upgraded kitchen" : ""}，你破例允许在饮食中加入混合性激素。`);
				if (PC.muscles < 90) {
					r.push(`你感觉更强壮了，<span class="change positive">日益增长的肌肉也印证了这一点。</span>`);
					PC.muscles += 1 + V.feeder + PC.geneticQuirks.mGain;
				}
				if (PC.weight < 50 && PC.weightDirection !== -1) {
					r.push(`你<span class="change positive">长了一点肉</span>，都长在恰到好处的地方。`);
					PC.weight += 1;
					if (PC.weightDirection === 1) {
						PC.weight += 2;
					}
				}
				if (PC.geneMods.NCS === 0 && (PC.boobs < 800 * gigantomastiaMod) + (V.feeder * 400)) {
					r.push(`你经历了<span class="change positive">轻微的乳房增长</span>，这是由于额外的雌激素。`);
					PC.boobs += 10;
				}
				if (PC.geneMods.NCS === 0 && PC.butt < 5 && random(1, 100) > (75 - (rearQuirk * 20))) {
					r.push(`你逐渐发育的女性特征<span class="change positive">丰满了</span>你的臀部。`);
					PC.butt += 1;
				}
				if (PC.geneMods.NCS === 0 && PC.dick.isBetween(0, 5) && random(1, 100) > 90 - (V.feeder * 10)) {
					if (canAchieveErection(PC)) {
						r.push(`你注意到自己的 <span class="change positive">erection 比平时稍微大了一些。</span>`);
					} else {
						r.push(`你的阴茎虽然仍然疲软，但因你的饮食而变得 <span class="change positive">更粗</span>。`);
					}
					PC.dick += 1;
				}
				if (PC.geneMods.NCS === 0 && PC.balls < 5 && random(1, 100) > 90 - (V.feeder * 10)) {
					r.push(`你的睾丸感到沉重而饱满；进一步检查发现，在你的饮食作用下它们<span class="change positive">变大了</span>。`);
					PC.balls += 1;
				}
				if (PC.waist < 0) {
					r.push(`激素变化<span class="change negative">使你的腰部变粗。</span>`);
					PC.waist++;
				} else if (PC.waist > 0) {
					r.push(`激素变化<span class="change positive">使你的腰部变瘦。</span>`);
					PC.waist--;
				}
				if (PC.energy < 90) {
					r.push(`所有激素都搅动起你的性欲，让你<span class="change positive">饥渴难耐、渴望性爱。</span>`);
					PC.energy += 1;
				}
				if (PC.geneticQuirks.galactorrhea === 2 && random(1, 100) < PC.hormoneBalance && PC.lactation === 0) {
					if (V.geneticMappingUpgrade >= 1) {
						r.push(`毫不意外，所有这些激素刺激你的溢乳症，<span class="change positive">触发你的乳汁分泌。</span>`);
					} else {
						r.push(`当你 <span class="change positive">开始泌乳时，这并不令人感到意外；</span>毕竟你体内激素水平很高。`);
					}
					PC.lactation = 1;
					PC.lactationDuration = 2;
				}
				break;
			case PCDiet.CLEANSE: // chem reduce and health plus
				if (!canSmell(PC) && !canTaste(PC)) {
					r.push(`<span class="health inc">在这种注重健康的饮食中，你感觉棒极了</span>，尽管你发现其他人会尽量避开你，而且你的奴隶在你面前时会屏住呼吸。`);
				} else if (!canSmell(PC) || !canTaste(PC)) {
					r.push(`你的特殊饮食 ${canTaste(PC) ? "tastes" : "smells"} 很糟糕，但一旦熬过去，就会让你 <span class="health inc">感觉良好</span>。`);
				} else {
					r.push(`你的特殊饮食尝起来和闻起来都很糟糕，但一旦你适应了，就会让你<span class="health inc">感觉良好</span>。`);
				}
				if (PC.health.condition <= 90) {
					improveCondition(PC, 2);
				}
				if (PC.chem > 2) {
					PC.chem -= 2;
				}
				if (PC.health.condition > 90 && PC.chem < 10) {
					r.push(`你现在处于最佳健康状态，<span class="noteworthy">你的净化饮食也即将结束。</span>`);
					PC.diet = PCDiet.HEALTHY;
				}
				break;
			case PCDiet.FERTILITY: // + ovum and small boosts to energy and attrXY
				superFetKnown = (PC.geneticQuirks.superfetation === 2 && (V.geneticMappingUpgrade >= 1 || PC.counter.birthsTotal > 0 || PC.pregWeek > 3));
				if (!isFertile(PC, true) || (PC.preg !== 0 && !superFetKnown)) {
					if (PC.pregKnown === 0 && PC.preg > 0) {
						r.push(`你一直在采用一种有助于受孕时多胎的改良饮食，但它突然对你失效了。快速检测显示<span class="pregnant">你要当妈妈了！</span> 既然它不再有任何进一步的好处，`);
						discoverPregnancy(PC, true);
					} else {
						r.push(`你正在采用一种改良饮食，它能在受孕时促进多胞胎，但实际上无法让你怀孕。既然它毫无益处，`);
					}
					r.push(`<span class="noteworthy">你的生育饮食期结束了。</span>`);
					PC.diet = PCDiet.HEALTHY;
				} else {
					if (superFetKnown && PC.pregKnown && PC.preg > 0) {
						r.push(`你正在采用一种调整过的饮食，以提高受孕时的多胎几率；不用说，鉴于你目前的状态，很难判断它是否有效。`);
					} else {
						r.push(`你正在采用一种改良饮食，以提高受孕时多胎的几率，所以在你自己怀上之前，你真的说不准它是否有效。`);
					}
					if (PC.energy < 45 && PC.energy > 20) {
						r.push(`话虽如此，<span class="libido inc">你真的需要一个好好的 fucking</span>，就在现在。`);
						PC.energy++;
					}
				}
				break;
			case PCDiet.WEANING:
				r.push(`你坚持处方饮食，意图让自己摆脱对奴隶食物的依赖。`);
				if (!PC.weaningDuration) {
					PC.weaningDuration = 0; // ugly hack, probably shouldn't initialize this here
				}
				if (PC.weaningDuration < 5) {
					healthDamage(PC, 100);
					r.push(`它在你的胃里凝成浓稠的糊状物，为你提供 <span class="health dec">intense cramps</span> as it slowly digests.`);
				} else if (PC.weaningDuration < 14) {
					r.push(`它在你的胃里凝成浓稠的糊状物, <span class="health dec">causing cramping</span> as it slowly digests.`);
					healthDamage(PC, Math.max(100 - (PC.weaningDuration * 10), 10));
				}
				if (PC.weaningDuration < 10) {
					const wombLength = PC.preg > 0 ? PC.womb.length : 0;
					r.push(`你的身体很难从中吸收营养，以至于进行分解代谢, <span class="change negative">breaking down fat and muscle tissue</span> in order to keep you alive. In such a desperate state, <span class="libido dec">你已经完全没有精力做爱了。</span>`);
					PC.weight = Math.max(PC.weight - (10 + (wombLength * 4)), -100);
					sharedAssetLoss(20 + (wombLength * 5));
					PC.muscles = Math.max(PC.muscles - (10 + (wombLength * 2)), -100);
					PC.energy -= 10;
					r.push(`除了其他种种问题之外，未消化的食物无处可去，因为你的身体正在重新学习如何将其一路顺畅地通过胃肠道。 <span class="change negative">它正在你体内不断堆积,</span> 加剧了你的不适，随着一天天过去，它让你的肚子又胀大了一点。`);
					PC.inflation = 1;
					PC.inflationType = "undigested food";
					PC.inflationMethod = 1;
					PC.belly += 300;
					PC.bellyFluid += 300;
					SetBellySize(PC);
				} else if (PC.weaningDuration < 14) {
					r.push(`你的身体吸收其中营养的能力正在改善，但仍然 <span class="change negative">分解一些脂肪和肌肉组织</span> 用来弥补它做不到的。`);
					PC.weight = Math.max(PC.weight - ((-2 * PC.weaningDuration) + 28), -100);
					PC.muscles = Math.max(PC.muscles - ((-2 * PC.weaningDuration) + 28), -100);
					r.push(`More importantly, it is now <span class="change positive">定期从另一端出来。</span> 你的胃肠道离健康状态不远了。`);
					PC.bellyFluid = 0; // needed because deflate() and SetBellySize() don't handle undigested food
					deflate(PC);
				} else {
					r.push(`你的身体现在能够完全消化食物并排出废物。`);
					if (PC.weaningDuration <= 19) {
						r.push(`饮食的剩余部分旨在帮助进一步强化它，以便在结束时你能顺利过渡到吃真正的食物。`);
					}
				}
				// cripple .tired
				// miscarriage!
				PC.weaningDuration += 1;
				if (PC.weaningDuration === 20) {
					r.push(`你已经结束了断奶节食，<span class="change positive">现在想吃什么就吃什么。</span>考虑到你有多饿，你会从厨房里的所有东西开始吃；挨饿了几个月之后，这是你应得的。健康分量的事下周再操心。`);
					PC.digestiveSystem = "normal";
					PC.diet = PCDiet.FATTEN;
					PC.weaningDuration = 0;
				}
				break;
		}
	}

	function gainMuscle() {
		if (onBedRest(PC)) {
			r.push(`你无法进行积极锻炼，所以你<span class="noteworthy">恢复了正常饮食。</span>`);
			PC.diet = PCDiet.HEALTHY;
		} else if (isAmputee(PC)) {
			r.push(`没有四肢你无法锻炼，所以你<span class="noteworthy">恢复了正常饮食。</span>`);
			PC.diet = PCDiet.HEALTHY;
		} else {
			r.push(`你全神贯注地举着，`);
			if (PC.geneticQuirks.mGain === 2) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`而且由于你患有肌强直性肥大，`);
				} else {
					r.push(`而且尽管日常惯例平平无奇，`);
				}
				r.push(`你<span class="change positive">迅速壮实起来。</span>`);
				PC.muscles += 10;
			} else if (PC.drugs === Drug.STEROID) {
				r.push(`而且因为你用了这么多药物，你<span class="change positive">迅速壮实起来。</span>`);
				PC.muscles += 8 + PC.geneticQuirks.mGain;
			} else if (PC.geneticQuirks.mLoss === 2) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`但患有肌强直性营养不良，`);
				} else {
					r.push(`但尽管你付出了努力，`);
				}
				r.push(`你<span class="change positive">几乎不会长任何肌肉。</span>`);
				PC.muscles += 2;
			} else if (PC.balls > 0 && PC.ballType !== "sterile" && PC.hormoneBalance >= 100) {
				r.push(`但由于天然睾酮和人造雌性激素在你体内冲突，你<span class="change positive">缓慢地增长肌肉。</span>`);
				PC.muscles += 3 + PC.geneticQuirks.mGain;
			} else if (PC.balls > 0 && PC.ballType !== "sterile" && PC.hormoneBalance <= -100) {
				r.push(`而凭借体内的天然睾酮和人工雄性激素，你<span class="change positive">迅速变得魁梧。</span>`);
				PC.muscles += 8;
			} else if (PC.balls > 0 && PC.ballType !== "sterile") {
				r.push(`而凭借体内天然的睾酮，你<span class="change positive">高效地壮实起来。</span>`);
				PC.muscles += 5 + PC.geneticQuirks.mGain;
			} else if (PC.balls > 0) {
				r.push(`但你的蛋蛋没用，几乎产生不了可用的睾酮，你几乎无法<span class="change positive">增长肌肉。</span>`);
				PC.muscles += 2 + PC.geneticQuirks.mGain;
			} else if (PC.hormoneBalance <= -100) {
				r.push(`而由于体内的人工睾酮，你<span class="change positive">长出了肌肉。</span>`);
				PC.muscles += 5 + PC.geneticQuirks.mGain;
			} else if (PC.hormoneBalance >= 100) {
				r.push(`但由于你体内有大量雌性激素，你几乎<span class="change positive">增长肌肉。</span>`);
				PC.muscles += 2 + PC.geneticQuirks.mGain;
			} else {
				r.push(`<span class="change positive">缓慢变得壮实。</span>`);
				PC.muscles += 3 + PC.geneticQuirks.mGain;
			}
			if ((PC.geneMods.NCS === 0 && random(1, 100) > 90) || (PC.geneMods.NCS === 1 && random(1, 100) > 45)) {
				if ((PC.geneMods.NCS === 0 && boobSize >= 200) || (PC.geneMods.NCS === 1 && boobSize > 100)) {
					if (PC.geneMods.NCS === 0) {
						r.push(`所有这些锻炼<span class="change negative">使你的胸部减掉了一点脂肪。</span>`);
						PC.boobs -= 50;
					} else {
						r.push(`所有的锻炼<span class="change negative">减掉了你胸部的一些脂肪。</span>`);
						PC.boobs -= 100;
					}
				} else if (buttSize > 1 && (PC.geneticQuirks.rearLipedema !== 2 || (buttSize > 10 && random(1, 100) > 80))) {
					if (PC.geneMods.NCS === 0 || buttSize === 1) {
						r.push(`<span class="change negative">你的努力使臀部缩小了。</span>`);
						PC.butt -= 1;
					} else {
						r.push(`<span class="change negative">由于你的努力，你的屁股缩小了一点。</span>`);
						PC.butt -= 2;
					}
				}
			}
			if (random(1, 100) > 80) {
				r.push(`成功锻炼后，你<span class="health inc">感觉好多了</span>。`);
				improveCondition(PC, 10);
			}
			if (PC.weight > 10 && PC.weightDirection !== 1) {
				r.push(`不出所料，高强度的锻炼还<span class="change positive">消耗掉一些多余脂肪。</span>`);
				PC.weight -= 2;
				if (PC.weightDirection === -1) {
					PC.weight -= 2;
				}
			}
			PC.muscles = Math.clamp(PC.muscles, -100, 100);
			if (PC.muscles >= 100) {
				r.push(`你的体格已经容不下更多肌肉了，所以下周你将<span class="noteworthy">恢复普通饮食</span>。`);
				PC.diet = PCDiet.HEALTHY;
			}
		}
	}

	function loseMuscle() {
		if (onBedRest(PC) || !canWalk(PC)) {
			r.push(`你无法进行积极锻炼，所以你<span class="noteworthy">恢复了正常饮食。</span>`);
			PC.diet = PCDiet.HEALTHY;
		} else if (PC.muscles > 0) {
			r.push(`你的锻炼以有氧运动为主，`);
			if (PC.geneticQuirks.mLoss === 2) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`而且由于你患有肌强直性营养不良，`);
				} else {
					r.push(`而且尽管日常惯例平平无奇，`);
				}
				r.push(`你<span class="change positive">迅速失去肌肉。</span>`);
				PC.muscles -= 10;
			} else if (PC.geneticQuirks.mGain === 2) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`但患有肌强直性肥大，`);
				} else {
					r.push(`但尽管你付出了努力，`);
				}
				r.push(`你<span class="change positive">几乎不会失去任何肌肉。</span>`);
				PC.muscles -= 2;
			} else if (PC.drugs === Drug.STEROID) {
				r.push(`但由于你仍在注射药物，你<span class="change positive">会慢慢失去体量。</span>`);
				PC.muscles -= 3 + PC.geneticQuirks.mLoss;
			} else if (PC.balls > 0 && PC.ballType !== "sterile" && PC.hormoneBalance <= -100) {
				r.push(`但由于你体内有大量天然和人造睾酮，你<span class="change positive">缓慢地流失体量。</span>`);
				PC.muscles -= 3 + PC.geneticQuirks.mLoss;
			} else if (PC.balls > 0 && PC.ballType !== "sterile" && PC.hormoneBalance >= 100) {
				r.push(`而由于你的天然睾酮分泌被激素治疗抵消，你<span class="change positive">很容易失去肌肉。</span>`);
				PC.muscles -= 5 + PC.geneticQuirks.mLoss;
			} else if (PC.balls > 0 && PC.ballType !== "sterile") {
				r.push(`但凭借你自然的睾酮分泌，你 <span class="change positive">会缓慢流失肌肉。</span>`);
				PC.muscles -= 3 + PC.geneticQuirks.mLoss;
			} else if (PC.balls > 0) {
				r.push(`而且由于你那无用的睾丸分泌不了多少睾酮，你<span class="change positive">很容易失去肌肉。</span>`);
				PC.muscles -= 5 + PC.geneticQuirks.mLoss;
			} else if (PC.hormoneBalance >= 100) {
				r.push(`而通过雌性激素治疗，你的<span class="change positive">肌肉迅速萎缩。</span>`);
				PC.muscles -= 8 + PC.geneticQuirks.mLoss;
			} else if (PC.hormoneBalance <= -100) {
				r.push(`但在雄性激素治疗下，你<span class="change positive">会慢慢流失肌肉。</span>`);
				PC.muscles -= 3 + PC.geneticQuirks.mLoss;
			} else {
				r.push(`因此你 <span class="change positive">逐渐失去肌肉。</span>`);
				PC.muscles -= 5 + PC.geneticQuirks.mLoss;
			}
			if ((PC.geneMods.NCS === 0 && random(1, 100) > 90) || (PC.geneMods.NCS === 1 && random(1, 100) > 45)) {
				if ((PC.geneMods.NCS === 0 && boobSize >= 200) || (PC.geneMods.NCS === 1 && boobSize > 100) && gigantomastiaMod < 3) {
					if (PC.geneMods.NCS === 0) {
						r.push(`所有这些锻炼<span class="change negative">使你的胸部减掉了一点脂肪。</span>`);
						PC.boobs -= 50;
					} else {
						r.push(`所有的锻炼<span class="change negative">减掉了你胸部的一些脂肪。</span>`);
						PC.boobs -= 100;
					}
				} else if (buttSize > 1 && (PC.geneticQuirks.rearLipedema !== 2 || (buttSize > 10 && random(1, 100) > 80))) {
					if (PC.geneMods.NCS === 0 || buttSize === 1) {
						r.push(`<span class="change negative">你的努力使臀部缩小了。</span>`);
						PC.butt -= 1;
					} else {
						r.push(`<span class="change negative">由于你的努力，你的屁股缩小了一点。</span>`);
						PC.butt -= 2;
					}
				}
			}
			if (random(1, 100) > 80) {
				r.push(`成功锻炼后，你<span class="health inc">感觉好多了</span>。`);
				improveCondition(PC, 10);
			}
			if (PC.weight > 10 && PC.weightDirection !== 1) {
				r.push(`不出所料，这些锻炼还<span class="change positive">烧掉了一些多余脂肪。</span>`);
				PC.weight -= 2;
				if (PC.weightDirection === -1) {
					PC.weight -= 2;
				}
			}
			PC.muscles = Math.clamp(PC.muscles, 0, 100);
			if (PC.muscles <= 0) {
				r.push(`你终于减掉了最后一点可见的肌肉，所以下周你将 <span class="noteworthy">恢复正常饮食</span>。`);
				PC.diet = PCDiet.HEALTHY;
			}
		} else {
			r.push(`你专注于有氧训练，以保持身体轻盈柔韧。`);
			if (PC.muscles < -10) {
				r.push(`由于你相当虚弱，这套训练有助于让你强壮起来。`);
				PC.muscles++;
			}
			if (((PC.geneMods.NCS === 0 && boobSize >= 200) || (PC.geneMods.NCS === 1 && (boobSize > 100))) && gigantomastiaMod < 3) {
				if (PC.geneMods.NCS === 0) {
					r.push(`所有这些锻炼<span class="change negative">使你的胸部减掉了一点脂肪。</span>`);
					PC.boobs -= 50;
				} else {
					r.push(`所有的锻炼<span class="change negative">减掉了你胸部的一些脂肪。</span>`);
					PC.boobs -= 100;
				}
			}
			if (random(1, 100) > 50) {
				if (buttSize > 1 && (PC.geneticQuirks.rearLipedema !== 2 || (buttSize > 10 && random(1, 100) > 80))) {
					r.push(`<span class="change negative">你的努力使臀部缩小了。</span>`);
					PC.butt -= 1;
				}
			}
			if (random(1, 100) > 50 && PC.health.condition <= 90 && PC.health.condition >= -20) {
				r.push(`成功锻炼后，你<span class="health inc">感觉好多了</span>。`);
				improveCondition(PC, 5);
			}
			if (PC.weight > 10 && PC.weightDirection !== 1) {
				r.push(`不出所料，这些锻炼还<span class="change positive">烧掉了一些多余脂肪。</span>`);
				PC.weight -= 2;
				if (PC.weightDirection === -1) {
					PC.weight -= 2;
				}
			}
		}
	}

	function sharedAssetLoss(weightMod) {
		if (PC.hormoneBalance > 30 && PC.geneMods.NCS !== 0) { // 'Expected' breast size based on weight for feminine-bodied slaves
			growthGoal = Math.trunc((100 + ((PC.weight + 100) * 5) + (2 * PC.lactationAdaptation)) * (0.85 + (PC.hormoneBalance / 400)) * gigantomastiaMod);
			roll = 300;
			target = Math.trunc(Math.clamp((weightMod * 20) + (boobSize - growthGoal) / 5, 0, 270));
		} else { // For masculine and childish-bodied slaves
			growthGoal = ((PC.weight + 100) * 2 + PC.lactationAdaptation) * gigantomastiaMod;
			roll = 75;
			target = Math.trunc(Math.clamp(weightMod * 2 + (boobSize - growthGoal) / 20, 0, 68));
		}
		if (random(1, roll) <= target && (gigantomastiaMod < 3 && boobSize > 100)) {
			if (random(1, 2) === 1) {
				r.push(`<span class="change negative">你的胸部变小了。</span>`);
				PC.boobs -= 100;
			} else {
				r.push(`<span class="change negative">你的胸部变小了一点。</span>`);
				PC.boobs -= 50 * (1 + PC.geneMods.NCS);
			}
		}
		if (PC.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000
			growthGoal = Math.trunc((PC.weight + 100) * 25 * (0.9 + PC.hormoneBalance / 600) * (rearQuirk / 2 + 1));
			roll = 40000;
			target = Math.trunc(Math.clamp(weightMod * 1000 + (buttSize * 1000 - growthGoal) * 2, 0, 36000));
		} else { // For masculine- and childish-bodied slaves, likewise scaled up
			growthGoal = Math.trunc((PC.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
			roll = 80000;
			target = Math.trunc(Math.clamp(weightMod * 1000 + (buttSize * 1000 - growthGoal) * 4, 0, 72000));
		}
		if (random(1, roll) <= target && buttSize > 0) {
			if (PC.geneMods.NCS === 1 && buttSize > 2) {
				r.push(`<span class="change negative">你的屁股缩小了。</span>`);
				PC.butt -= 2;
			} else {
				r.push(`<span class="change negative">你的臀部缩小了一点。</span>`);
				PC.butt -= 1;
			}
		}
	}

	function sharedAssetGain(weightMod) {
		if (PC.hormoneBalance > 30 && PC.geneMods.NCS !== 1) { // 'Expected' breast size based on weight for feminine-bodied slaves */
			growthGoal = Math.trunc((100 + (PC.weight + 100) * 5 + 2 * PC.lactationAdaptation) * (0.85 + PC.hormoneBalance / 400) * gigantomastiaMod);
			roll = 300;
			target = Math.trunc(Math.clamp(weightMod * 20 - (boobSize - growthGoal) / 5, 0, 270));
		} else { // For masculine and childish-bodied slaves
			growthGoal = ((PC.weight + 100) * 2 + PC.lactationAdaptation) * gigantomastiaMod;
			roll = 75;
			target = Math.trunc(Math.clamp(weightMod * 2 - (boobSize - growthGoal) / 20, 0, 68));
		}
		if (PC.geneMods.NCS === 1 || (V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1 && !canEatFood(PC))) {
			roll *= 2;
		}
		// PC food is not laced with hormones normally, so galactorrhea is not triggered here.
		if (random(1, roll) <= target) {
			r.push(`部分脂肪 <span class="change positive">进入了你的胸部。</span>`);
			PC.boobs += (100 / random(1, 2)) / (1 + PC.geneMods.NCS);
		}
		if (PC.hormoneBalance > 30) { // 'Expected' butt size based on weight for feminine-bodied slaves, scaled up by 1000
			growthGoal = Math.trunc((PC.weight + 100) * 25 * (0.9 + PC.hormoneBalance / 600) * (rearQuirk / 2 + 1));
			roll = 40000;
			target = Math.trunc(Math.clamp(weightMod * 1000 - (buttSize * 1000 - growthGoal) * 2, 0, 36000));
		} else { // For masculine and childish-bodied slaves, likewise scaled up
			growthGoal = Math.trunc((PC.weight + 100) * 12.5) * (rearQuirk / 2 + 1);
			roll = 80000;
			target = Math.trunc(Math.clamp(weightMod * 1000 - (buttSize * 1000 - growthGoal) * 4, 0, 72000));
		}
		if (PC.geneMods.NCS === 1 || (V.arcologies[0].FSSlimnessEnthusiastFoodLaw === 1 && !canEatFood(PC))) {
			roll *= 2;
		}
		if (random(1, roll) <= target) {
			r.push(`你的臀部<span class="change positive">感觉更大更柔软。</span>`);
			PC.butt += 1;
		}
	}

	function outsideEffects() {
		if (![PCDiet.MUSCLE, PCDiet.SLIM].includes(PC.diet)) {
			if (PC.geneticQuirks.mLoss === 2 && PC.muscles > -100) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`你患有强直性肌营养不良，因此除非你花额外时间在健身房锻炼，否则你的身体<span class="lime">会不断流失肌肉量</span>。`);
				}
				PC.muscles = Math.clamp(PC.muscles - 3, -100, 100);
			} else if (PC.geneticQuirks.mGain === 2 && PC.muscles < 100 && PC.weight >= -95) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`你患有肌强直性肥大，因此除非你让自己挨饿，否则你的身体<span class="lime">会不断增长肌肉量</span>。`);
				}
				PC.muscles = Math.clamp(PC.muscles + 3, -100, 100);
			}
		}
		if (![PCDiet.FATTEN, PCDiet.RESTRICTED, PCDiet.SLIM].includes(PC.diet)) {
			if (PC.weightDirection === -1 && PC.weight > -100) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`你的身体<span class="lime">大幅燃烧脂肪</span>，因为你的`);
					if (PC.geneticQuirks.wGain === 2 && PC.geneticQuirks.wLoss === 2) {
						r.push(`irregular leptin production.`);
					} else {
						r.push(`hypoleptinemia.`);
					}
				}
				PC.weight = Math.clamp(PC.weight - 3, -100, 200);
			} else if (PC.weightDirection === 1 && PC.geneticQuirks.wGain === 2 && PC.weight < 200) {
				if (V.geneticMappingUpgrade >= 1) {
					r.push(`你的身体<span class="lime">大幅储存脂肪</span>，因为你的`);
					if (PC.geneticQuirks.wGain === 2 && PC.geneticQuirks.wLoss === 2) {
						r.push(`irregular leptin production.`);
					} else {
						r.push(`hyperleptinemia.`);
					}
				}
				PC.weight = Math.clamp(PC.weight + 3, -100, 200);
			} else if (V.arcologies[0].FSHedonisticDecadenceDecoration >= 40 && canEatFood(PC) && PC.weight < 120 && !onBedRest(PC)) {
				r.push(`在巡视你的领地时，有太多美味食物可供你享用，而且大多不健康。偶尔吃点零食没问题，但吃到这种程度会<span class="lime">让你的腰围变粗</span>，如果不加节制，很快就会失控。`);
				PC.weight++;
			}
		}
		if (PC.geneMods.livestock === 1) {
			if ([PCDiet.FATTEN, PCDiet.RESTRICTED, PCDiet.SLIM, PCDiet.CORRECTIVE, PCDiet.FEMALE, PCDiet.FUTA].includes(PC.diet)) {
				r.push(`提高你生产力的基因疗法有体重增加的副作用，但感觉它真的只是想<class="lime">把你养肥了好批发。</span>`);
			} else if ([PCDiet.RESTRICTED, PCDiet.SLIM].includes(PC.diet)) {
				r.push(`提高你生产力的基因疗法有体重增加的副作用，但感觉它真的只是想<class="orange">让你保持肥胖以便批发。</span>`);
			}
		}
	}
};
