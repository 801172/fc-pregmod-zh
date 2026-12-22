App.EndWeek.Player.drugs = function(PC = V.PC) {
	/** @type {(string|HTMLElement|DocumentFragment)[]} */
	const r = [];

	const intensive = (PC.drugs === Drug.INTENSIVEBREAST || PC.drugs === Drug.INTENSIVEBUTT ||
		PC.drugs === Drug.INTENSIVEPENIS || PC.drugs === Drug.INTENSIVETESTICLE) ? 1 : 0;
	const gigantomastiaMod = getMastiaMod(PC);
	const rearLipedemaMod = PC.geneticQuirks.rearLipedema === 2 ? 1 : 0;
	const boobSize = PC.boobs - PC.boobsImplant - PC.boobsMilk;
	const buttSize = PC.butt - PC.buttImplant;
	const lipSize = PC.lips - PC.lipsImplant;

	if (PC.drugs !== Drug.NONE) {
		drugEffects();
	}
	if (PC.pregControl !== "none") {
		pregnancyDrugEffects();
	}
	if (PC.aphrodisiacs > 0) {
		aphrodisiacEffects();
	}
	if (PC.drugs !== Drug.NONE) {
		drugExpiry();
	}

	return App.Events.makeNode(r);

	function galactorrheaTriggerCheck() {
		if (PC.geneticQuirks.galactorrhea === 2 && PC.lactation === 0 && random(1, 100) <= PC.hormoneBalance) {
			PC.lactation = 1;
			PC.lactationDuration = 2;
			if (V.geneticMappingUpgrade > 0) {
				r.push(`女性激素的骤然激增毫不意外地<span class="change positive">引发了你的溢乳。</span>`);
			} else {
				r.push(`你经历了 <span class="change positive">突然泌乳</span>，这是药物的副作用。`);
			}
		}
	}

	function ncsFightsButtGrowth(PC, growth) {
		if (PC.geneMods.NCS === 1) {
			growth = Math.trunc(growth / 2.2);
			r.push(`你的<span class="ncs">NCS</span>抗拒着臀部的增长，`);
			if (growth > 1) {
				r.push(`将多余的脂肪转化为性欲能量。`);
			} else {
				r.push(`但没有持久效果。`);
			}
			PC.energy += growth;
		}
		return growth;
	}

	function drugEffects() {
		let dietInfluence;
		let growth;
		let shrinkage;
		let noGrowth;
		const oldLips = PC.lips;

		switch (PC.drugs) {
			case Drug.HORMONEENHANCE:
				r.push(`你的药物方案让你的身体准备好接受激素影响。`);
				break;
			case Drug.HORMONEBLOCK:
				break; // hormone blockers take effect solely in prLongTermEffects - this is a placeholder to prevent the unrecognized drug handler from clearing .drugs
			case ConsumerDrug.GROW_HIP:
				r.push(`这些药片有助于你的身体为分娩做好准备，但过量激素的代价是<span class="health dec">让你感到不适</span>。`);
				healthDamage(PC, random(3, 5));
				break;
			case Drug.PRIAPISM:
				if (PC.dick === 0) {
					r.push(`你没有阴茎，所以异常勃起剂对你毫无用处。<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else if (PC.dick > maxErectionSize(PC) + 4 || PC.dick > 10) {
					r.push(`开始服用勃起剂后，你巨大的阴茎开始变得坚硬，但你从未知道是否成功，因为达到那种硬度所需的血液量使你晕了过去。<span class="noteworthy">你匆忙停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else {
					r.push(`服用异常勃起剂会让你始终保持勃起。不过服用过于频繁会使你的阴茎<span class="health dec">敏感得发痛，</span>。`);
					healthDamage(PC, 5);
					if (PC.dick > maxErectionSize(PC)) {
						r.push(`你硕大的阴茎也需要大量血液才能勃起，<span class="health dec">这让你头晕目眩并伴有低血压。</span>`);
						healthDamage(PC, PC.dick * 5);
					}
				}
				break;
			case Drug.PSYCHOSTIM:
				r.push(`你每餐都享受一杯<span class="intelligent">提神醒脑</span>茶；真的很放松。`);
				PC.intelligence += 1;
				if (PC.energy > 60) {
					r.push(`也许有点过头了，因为你发现自己<span class="libido dec">对性的念头也变少了</span>。`);
					if (PC.energy > 95) {
						PC.energy -= 3;
					} else if (PC.energy > 80) {
						PC.energy -= 2;
					} else {
						PC.energy -= 1;
					}
				}
				break;
			case Drug.HYPERBREAST:
				growth = (1 + V.injectionUpgrade) * 3 * gigantomastiaMod;
				r.push(`你 <span class="change positive">直接注射`);
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡前向乳房注射超生长激素；</span>`);
				dietInfluence = false;
				if (PC.diet === PCDiet.FATTEN) {
					r.push(`你所有的暴食都在助长发育，`);
					dietInfluence = true;
					growth += 6;
				} else if (PC.diet === PCDiet.FERTILITY) {
					r.push(`你食物中的生育激素有利于乳房发育`);
					dietInfluence = true;
					growth += 1;
				} else if (PC.diet === PCDiet.RESTRICTED) {
					r.push(`你吃得这么少，留给身体生长的资源寥寥无几`);
					dietInfluence = true;
					growth -= 1;
				} else if (PC.weight > 130) {
					r.push(`你吃下的超大份量有助于支撑生长`);
					dietInfluence = true;
					growth += 4;
				} else if (PC.weight > 30) {
					r.push(`你吃多少有助于促进生长`);
					dietInfluence = true;
					growth += 2;
				} else if (PC.weight <= -30) {
					r.push(`吃得太少会阻碍生长`);
					dietInfluence = true;
					growth--;
				}
				if (dietInfluence) {
					if (PC.health.condition > -20) {
						r.push(`and`);
					} else {
						r.push(`but`);
					}
				}
				if (PC.health.condition > 80) {
					r.push(`你完美的健康状况极好地支撑着生长，`);
					if (PC.boobs < 5000 || PC.boobs >= 10000) {
						r.push(`and`);
					} else {
						r.push(`but`);
					}
					growth += 6;
				} else if (PC.health.condition > -20) {
					r.push(`你的健康支持着成长，`);
					if (PC.boobs < 2000 || PC.boobs >= 10000) {
						r.push(`and`);
					} else {
						r.push(`but`);
					}
				} else {
					r.push(`你糟糕的健康状况无法支撑稳定成长，但`);
					growth--;
				}
				if (PC.boobs < 800) {
					r.push(`你每天早上醒来时，胸口都沉甸甸地多出不少份量。`);
					growth += 10;
					if (PC.boobShape !== BreastShape.SAGGY && PC.boobsImplant / PC.boobs < 0.5 && PC.breastMesh !== 1) {
						if (random(1, 10) < 5) {
							r.push(`它们的快速增长和缺乏现有支撑，使它们<span class="coral">在新获得的重量下下垂。</span>`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				} else if (PC.boobs < 2000) {
					r.push(`你每天早上醒来，都会发现它们比前一晚更大。`);
					growth += 8;
					if (PC.boobShape !== BreastShape.SAGGY && PC.boobsImplant / PC.boobs < 0.5 && PC.breastMesh !== 1) {
						if (random(1, 10) < 5) {
							r.push(`它们的快速增长和缺乏现有支撑，使它们<span class="coral">在新获得的重量下下垂。</span>`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				} else if (PC.boobs < 5000) {
					r.push(`你的丰满乳房稳步增长。`);
					growth += 6;
					if (PC.boobShape !== BreastShape.SAGGY && PC.boobsImplant / PC.boobs < 0.5 && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`当他们这样做时，他们<span class="coral">开始因自身巨大的重量而下垂</span>，涌动的乳房组织将你的乳头向下牵引。`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				} else if (PC.boobs < 10000) {
					r.push(`你的巨大乳房缓慢增长。`);
					growth += 4;
					if (PC.boobShape !== BreastShape.SAGGY && PC.boobsImplant / PC.boobs < 0.5 && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`当他们这样做时，他们<span class="coral">开始因自身巨大的重量而下垂</span>，涌动的乳房组织将你的乳头向下牵引。`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				} else {
					r.push(`你每天早上醒来都会发现自己巨大的乳房比前一晚又大了一点。`);
					growth += 10;
					if (PC.boobShape !== BreastShape.NORMAL && (PC.boobsImplant / PC.boobs < 0.9) && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`你的<span class="coral">乳房失去了其独特的形状</span>，因为它们正在适应其怪物般而不自然的尺寸。乳房的大量组织无处可去，只能不断扩张，使你的乳房越来越饱满。`);
							PC.boobShape = BreastShape.NORMAL;
						}
					}
				}
				if (PC.geneMods.NCS === 1) {
					growth = Math.trunc(growth / 2.2);
					r.push(`你的 <span class="ncs">NCS</span> 抵制胸部增长，将部分资源转移到额外的性能量上。`);
					PC.energy += growth;
				}
				growth = 25 * Math.trunc(growth * 0.8);
				PC.boobs += Math.clamp(growth, 25, 5000);
				if (random(1, 100) > 30 + (PC.areolae * 10) && PC.areolae < 4) {
					r.push(`你的 <span class="change positive"> 腋下乳晕生长 </span> 以与你的乳房保持比例。`);
					PC.areolae += 1;
				}
				if (random(1, 100) > 70 && PC.nipples !== NippleShape.INVERTED && PC.nipples !== NippleShape.FUCKABLE && PC.nipples !== NippleShape.FLAT) {
					if ([NippleShape.CUTE, NippleShape.HUGE, NippleShape.PUFFY, NippleShape.TINY].includes(PC.nipples)) {
						r.push(`你的<span class="change positive">乳头完全消失了，</span>融入了你的乳房组织中。`);
						PC.nipples = NippleShape.INVERTED;
					}
				}
				if (PC.geneticQuirks.gigantomastia === 3 && random(1, 200) < PC.hormoneBalance) {
					PC.geneticQuirks.gigantomastia = 2;
				}
				if (PC.geneticQuirks.macromastia === 3 && random(1, 200) < PC.hormoneBalance) {
					PC.geneticQuirks.macromastia = 2;
				}
				if (PC.geneticQuirks.galactorrhea === 2 && PC.lactation === 0 && random(1, 50) <= PC.hormoneBalance) {
					PC.lactation = 1;
					PC.lactationDuration = 2;
					if (V.geneticMappingUpgrade > 0) {
						r.push(`激素突然激增，毫不意外地<span class="change positive">引发了你的溢乳症。</span>`);
					} else {
						r.push(`你经历了 <span class="change positive">突然泌乳</span>，这是药物的副作用。`);
					}
				}
				break;
			case ConsumerDrug.GROW_BREAST:
				growth = 1 * gigantomastiaMod;
				r.push(`你每天早上在每只乳房上贴上一个<span class="change positive">皮肤生长激素贴片；</span>`);
				if (PC.boobs < 800) {
					r.push(`由于其有限的质量，你的小乳房贪婪地吸收药物。`);
					growth += 3;
					if (PC.boobShape !== BreastShape.TORPEDO && PC.boobShape !== BreastShape.WIDE && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							if (PC.shoulders < 0) {
								r.push(`随着它们膨胀，<span class="change positive">它们在你狭窄的身架中呈现鱼雷形状，</span>从你的胸前明显凸出，并在不受束缚时愉悦地晃动。`);
								PC.boobShape = BreastShape.TORPEDO;
							} else {
								r.push(`随着它们扩张，<span class="change positive">它们在你的宽阔身躯上分布得更开，</span>即使你不向后躺着，也会向两侧蔓延。`);
								PC.boobShape = BreastShape.WIDE;
							}
						}
					}
				} else if (PC.boobs < 2000) {
					r.push(`在她们的尺寸下，你的胸部很容易吸收药物。`);
					growth += 2;
					if (PC.boobShape === BreastShape.SAGGY || (PC.boobShape === BreastShape.DOWNWARD && PC.breastMesh !== 1)) {
						if (random(1, 10) === 1) {
							r.push(`随着它们的扩张，<span class="change positive">它们逐渐饱满，失去原有的下垂感</span>，因为扩张的组织将你的乳头向上托起，使其向前挺起。`);
							PC.boobShape = BreastShape.NORMAL;
						}
					}
				} else if (PC.boobs < 5000) {
					r.push(`在它们的尺寸上，你丰满的胸部缓慢地吸收了药物。`);
					growth++;
					if (PC.boobShape !== BreastShape.SAGGY && (PC.boobsImplant / PC.boobs < 0.5) && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`当它们膨胀时，它们<span class="coral">开始因自身巨大的重量而下垂</span>，膨胀的乳房组织将你的乳头向下牵引。`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				} else if (PC.boobs < 10000) {
					r.push(`凭借其庞大的体型，以及那些小块的补丁相比之下显得如此微不足道，你的巨大胸部几乎无法生长。`);
					if (PC.boobShape !== BreastShape.SAGGY && PC.boobsImplant / PC.boobs < 0.5 && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`当它们缓慢地这样做时，它们 <span class="coral">开始因自身巨大的重量而下垂</span>，膨胀的胸部组织将你的乳头向下牵引。`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				} else {
					r.push(`看着他们的体积，以及相比之下补丁的微小，你不禁怀疑，你的巨乳究竟是真的在增长，还是只是幻觉。`);
					growth--;
					if (PC.boobShape !== BreastShape.NORMAL && (PC.boobsImplant / PC.boobs < 0.9) && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`你的<span class="coral">乳房失去了它们独特的形状</span>，因为它们适应了巨大而不自然的尺寸；肉体只能不断堆积，没有其他地方可去。`);
							PC.boobShape = BreastShape.NORMAL;
						}
					}
				}
				if (PC.geneMods.NCS === 1 && growth > 0) {
					growth = Math.trunc(growth / 2.2);
					r.push(`你的 <span class="ncs">NCS</span> 抵制胸部增长，将部分资源转移到额外的性能量上。`);
					PC.energy += growth;
				}
				growth = 25 * Math.trunc(growth * 0.8);
				PC.boobs += Math.clamp(growth, 5, 200);
				if (PC.areolae < 4) {
					if (growth > PC.areolae * 25) {
						r.push(`随着药物扩散到你的乳腺组织，<span class="change positive">它们到达了你的乳晕，迫使它们也变大。</span>`);
						PC.areolae += 1;
					}
				}
				if (PC.nipples === NippleShape.TINY || PC.nipples === NippleShape.CUTE || PC.nipples === NippleShape.PUFFY) {
					if (random(1, 200) < growth) {
						if (PC.nipples === NippleShape.TINY) {
							r.push(`荷尔蒙也会 <span class="change positive"> 导致乳头略微增长。</span>`);
							PC.nipples = NippleShape.CUTE;
						} else if (PC.nipples === NippleShape.CUTE) {
							r.push(`荷尔蒙也会 <span class="change positive"> 让你可爱的乳头膨胀起来。</span>`);
							PC.nipples = NippleShape.PUFFY;
						} else if (PC.nipples === NippleShape.PUFFY) {
							r.push(`这些荷尔蒙还 <span class="change positive">使你的肿胀乳头变得非常巨大。</span>`);
							PC.nipples = NippleShape.HUGE;
						}
					}
				}
				if (PC.geneticQuirks.gigantomastia === 3 && random(1, 400) < PC.hormoneBalance) {
					PC.geneticQuirks.gigantomastia = 2;
				}
				if (PC.geneticQuirks.macromastia === 3 && random(1, 400) < PC.hormoneBalance) {
					PC.geneticQuirks.macromastia = 2;
				}
				if (PC.geneticQuirks.galactorrhea === 2 && PC.lactation === 0 && random(1, 150) <= PC.hormoneBalance) {
					PC.lactation = 1;
					PC.lactationDuration = 2;
					if (V.geneticMappingUpgrade > 0) {
						r.push(`激素突然激增，毫不意外地<span class="change positive">引发了你的溢乳症。</span>`);
					} else {
						r.push(`你经历了 <span class="change positive">突然泌乳</span>，这是药物的副作用。`);
					}
				}
				break;
			case Drug.GROWBREAST:
			case Drug.INTENSIVEBREAST:
				growth = 1 + V.injectionUpgrade * gigantomastiaMod;
				r.push(`你 <span class="change positive">直接注射`);
				if (intensive) {
					r.push(`massive amounts of`);
					growth *= 2;
				}
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡觉前向你的乳房注入生长激素；</span>`);
				dietInfluence = false;
				if (PC.diet === PCDiet.FATTEN) {
					r.push(`你所有的暴食都在助长发育，`);
					dietInfluence = true;
					growth += 2;
				} else if (PC.diet === PCDiet.FERTILITY) {
					r.push(`你食物中的生育激素有利于乳房发育`);
					dietInfluence = true;
					growth += 1;
				} else if (PC.diet === PCDiet.RESTRICTED) {
					r.push(`你吃得这么少，留给身体生长的资源寥寥无几`);
					dietInfluence = true;
					growth -= 2;
				} else if (PC.weight > 130) {
					r.push(`你吃下的超大份量有助于支撑生长`);
					dietInfluence = true;
					growth++;
				} else if (PC.weight > 30) {
					r.push(`你吃多少有助于促进生长`);
					dietInfluence = true;
					growth++;
				} else if (PC.weight <= -30) {
					r.push(`吃得太少会阻碍生长`);
					dietInfluence = true;
					growth--;
				}
				if (dietInfluence) {
					if (PC.health.condition > -20) {
						r.push(`and`);
					} else {
						r.push(`but`);
					}
				}
				if (PC.health.condition > 80) {
					r.push(`你完美的健康状况极好地支撑着生长，`);
					growth++;
				} else if (PC.health.condition > -20) {
					r.push(`你的健康支持着成长，`);
				} else {
					r.push(`你糟糕的健康状况无法支撑稳定的成长，`);
					growth--;
				}
				if (PC.boobs < 2000) {
					r.push(`and`);
				} else {
					r.push(`but`);
				}
				if (PC.boobs < 800) {
					r.push(`你每天早上醒来，都发现它们比前一晚大了一点。`);
					growth += 3;
					if (PC.boobShape !== BreastShape.TORPEDO && PC.boobShape !== BreastShape.WIDE && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							if (PC.shoulders < 0) {
								r.push(`随着它们变大，<span class="change positive">它们在你狭窄的身架中呈现鱼雷形状，</span>从你的胸前明显凸出，并在不受束缚时愉悦地晃动。`);
								PC.boobShape = BreastShape.TORPEDO;
							} else {
								r.push(`随着它们变大，<span class="change positive">它们在你的宽阔身躯上分布得更开，</span>即使你不向后躺着，也会向两侧蔓延。`);
								PC.boobShape = BreastShape.WIDE;
							}
						}
					}
				} else if (PC.boobs < 2000) {
					r.push(`你的大乳房稳步增长。`);
					growth += 2;
					if (PC.boobShape === BreastShape.SAGGY || (PC.boobShape === BreastShape.DOWNWARD && PC.breastMesh !== 1)) {
						if (random(1, 10) === 1) {
							r.push(`当它们扩张时，<span class="change positive">它们逐渐被填满，失去下垂的形态</span>，随着组织的扩张，你的乳头被向上提起，指向前方。`);
							PC.boobShape = BreastShape.NORMAL;
						}
					}
				} else if (PC.boobs < 5000) {
					r.push(`你的丰满乳房缓慢增长。`);
					growth++;
					if (PC.boobShape !== BreastShape.SAGGY && (PC.boobsImplant / PC.boobs < 0.5) && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`当他们这样做时，他们<span class="coral">开始因自身巨大的重量而下垂</span>，涌动的乳房组织将你的乳头向下牵引。`);
							PC.boobShape = BreastShape.SAGGY;
						}
					}
				} else {
					r.push(`你发现很难注意到你那怪物般的胸部有轻微的增长。`);
					if (PC.boobShape !== BreastShape.NORMAL && (PC.boobsImplant / PC.boobs < 0.9) && PC.breastMesh !== 1) {
						if (random(1, 10) === 1) {
							r.push(`你的<span class="coral">乳房失去了其独特的形状</span>，因为它们正在适应其巨大而不自然的尺寸。乳房的大量组织无处可去，只能不断扩张，使你的乳房越来越饱满。`);
							PC.boobShape = BreastShape.NORMAL;
						}
					}
				}
				if (PC.geneMods.NCS === 1) {
					growth = Math.trunc(growth / 2.2);
					r.push(`你的 <span class="ncs">NCS</span> 抵制胸部增长，将部分资源转移到额外的性能量上。`);
					PC.energy += growth;
				}
				growth = 25 * Math.trunc(growth * 0.8);
				PC.boobs += Math.clamp(growth, 25, 200);
				if (PC.areolae < 4) {
					if (growth > PC.areolae * 25) {
						r.push(`你的 <span class="change positive"> 腋下乳晕生长 </span> 以与你的乳房保持比例。`);
						PC.areolae += 1;
					}
				}
				if (PC.nipples !== NippleShape.HUGE && PC.nipples !== NippleShape.FUCKABLE && PC.nipples !== NippleShape.FLAT) {
					if (random(1, 200) < growth) {
						if (PC.nipples === NippleShape.TINY) {
							r.push(`荷尔蒙也会 <span class="change positive"> 导致乳头略微增长。</span>`);
							PC.nipples = NippleShape.CUTE;
						} else if (PC.nipples === NippleShape.CUTE) {
							if (random(1, 2) === 1) {
								r.push(`荷尔蒙也会 <span class="change positive"> 让你可爱的乳头膨胀起来。</span>`);
								PC.nipples = NippleShape.PUFFY;
							} else {
								r.push(`这种爆炸性的增长也 <span class="change positive">导致你可爱的乳头被蓬勃发展的乳房组织部分吞没</span>。`);
								PC.nipples = NippleShape.PARTIAL;
							}
						} else if (PC.nipples === NippleShape.PUFFY) {
							if (random(1, 2) === 1) {
								r.push(`这些荷尔蒙还 <span class="change positive">使你的肿胀乳头变得非常巨大。</span>`);
								PC.nipples = NippleShape.HUGE;
							} else {
								r.push(`这种爆炸性的增长也 <span class="change positive">导致你可爱的乳头被蓬勃发展的乳房组织完全吞没</span>。`);
								PC.nipples = NippleShape.INVERTED;
							}
						} else if (PC.nipples === NippleShape.PARTIAL) {
							r.push(`这种爆炸性增长还使<span class="change positive">的乳头完全内陷</span>到正在发育的乳房组织中。`);
							PC.nipples = NippleShape.INVERTED;
						}
					}
				}
				if (PC.geneticQuirks.gigantomastia === 3 && random(1, 300) < PC.hormoneBalance) {
					PC.geneticQuirks.gigantomastia = 2;
				}
				if (PC.geneticQuirks.macromastia === 3 && random(1, 300) < PC.hormoneBalance) {
					PC.geneticQuirks.macromastia = 2;
				}
				if (PC.geneticQuirks.galactorrhea === 2 && PC.lactation === 0 && random(1, 100) <= PC.hormoneBalance) {
					PC.lactation = 1;
					PC.lactationDuration = 2;
					if (V.geneticMappingUpgrade > 0) {
						r.push(`激素突然激增，毫不意外地<span class="change positive">引发了你的溢乳症。</span>`);
					} else {
						r.push(`你经历了 <span class="change positive">突然泌乳</span>，这是药物的副作用。`);
					}
				}
				break;
			case Drug.GROWNIPPLE: {
				let nippleThreshold = ((60 - (V.injectionUpgrade * 15)) / (1 + PC.geneMods.NCS));
				r.push(`你 <span class="change positive"> 每天多次直接将增强剂注入你的乳头，</span> 保持它们肿胀和充血${PC.geneMods.NCS === 1 ? `; your <span class="ncs">NCS</span> hinders the effect, however` : ""}.`);
				switch (PC.nipples) {
					case NippleShape.INVERTED:
						if (random(1, 100) > nippleThreshold) {
							r.push(`<span class="change positive">你的内陷乳头痛苦地肿胀，</span>完全从你的乳房中凸出并保持这样。`);
							PC.nipples = NippleShape.PARTIAL;
						}
						break;
					case NippleShape.PARTIAL:
						if (random(1, 100) > nippleThreshold) {
							r.push(`<span class="change positive">你的内陷乳头痛苦地肿胀，</span>完全从你的乳房中凸出并保持这样。`);
							PC.nipples = jsEither([NippleShape.CUTE, NippleShape.PUFFY, NippleShape.HUGE]);
						}
						break;
					case NippleShape.TINY:
						if (random(1, 100) > nippleThreshold) {
							r.push(`<span class="change positive">的乳头痛苦地肿胀着，</span>变得更大更可爱。`);
							PC.nipples = NippleShape.CUTE;
						}
						break;
					case NippleShape.CUTE:
						if (random(1, 100) > nippleThreshold) {
							r.push(`<span class="change positive">的乳头痛苦地肿胀着，</span>变得更大且丰满。`);
							PC.nipples = NippleShape.PUFFY;
						}
						break;
					case NippleShape.PUFFY:
						if (random(1, 100) > nippleThreshold) {
							r.push(`<span class="change positive">你的乳头痛苦地肿胀，</span>变得壮观地巨大。`);
							PC.nipples = NippleShape.HUGE;
						}
						break;
					case NippleShape.FLAT:
						if (random(1, 100) > nippleThreshold) {
							r.push(`<span class="change positive">的平坦乳头痛苦地肿胀着，</span>变得异常巨大。`);
							PC.nipples = NippleShape.HUGE;
						}
						break;
					case NippleShape.HUGE:
						r.push(`你的乳头现在变得如此巨大，以至于药物几乎不起作用了；<span class="yellow">你看不到继续服用它们的理由。</span>`);
						PC.drugs = Drug.NONE;
						break;
					default:
						r.push(`它们对你的 ${PC.nipples} 乳头没有任何持久的影响；<span class="noteworthy"> 你看到没有理由继续服用它们。</span>`);
						PC.drugs = Drug.NONE;
						break;
				}
				break;
			}
			case Drug.HYPERBUTT:
				growth = 0.5;
				r.push(`你 <span class="change positive">直接注射`);
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡前将超强生长激素注入你的臀部；</span>`);
				dietInfluence = false;
				if (PC.diet === PCDiet.FATTEN) {
					r.push(`你所有的暴食都在助长发育，`);
					dietInfluence = true;
					growth += 0.2;
				} else if (PC.diet === PCDiet.RESTRICTED) {
					r.push(`你吃得这么少，留给身体生长的资源寥寥无几`);
					dietInfluence = true;
					growth -= 0.2;
				} else if (PC.weight > 130) {
					r.push(`你吃下的超大份量有助于支撑生长`);
					dietInfluence = true;
					growth += 0.2;
				} else if (PC.weight > 30) {
					r.push(`你吃多少有助于促进生长`);
					dietInfluence = true;
					growth += 0.1;
				} else if (PC.weight <= -30) {
					r.push(`吃得太少会阻碍生长`);
					dietInfluence = true;
					growth -= 0.1;
				}
				if (dietInfluence) {
					if (PC.health.condition > -20) {
						r.push(`and`);
					} else {
						r.push(`but`);
					}
				}
				if (PC.health.condition > 80) {
					r.push(`你完美的健康状况极好地支撑着生长，`);
					growth += 0.5;
				} else if (PC.health.condition > -20) {
					r.push(`你的健康支持着成长，`);
				} else {
					r.push(`你糟糕的健康状况无法支撑稳定的成长，`);
					growth -= 0.1;
				}
				if (PC.butt < 10) {
					r.push(`and`);
				} else {
					r.push(`but`);
				}
				if (PC.butt < 6) {
					r.push(`你每天早上醒来时，臀部都多出不少份量。`);
					growth += 1;
				} else if (PC.butt < 8) {
					r.push(`你每天早上醒来，都发现它比前一晚大了一点。`);
					growth += 0.8;
				} else if (PC.butt < 10) {
					r.push(`你硕大的臀部不断变大。`);
					growth += 0.6;
				} else {
					r.push(`很难追踪你那非人臀部缓慢的增长。`);
					growth += 0.4;
				}
				if (rearLipedemaMod !== 0) {
					growth += 1;
					if (V.geneticMappingUpgrade > 0) {
						r.push(`你的臀部脂肪水肿放大了药物的效果。`);
					} else {
						r.push(`经过这么多次使用，你比预想中更大。`);
					}
				}
				growth = ncsFightsButtGrowth(PC, growth);
				if (growth > 1 || PC.geneMods.NCS === 1) {
					PC.butt += growth;
				} else {
					PC.butt += 1;
				}
				if (PC.butt >= 20) {
					PC.butt = 20;
				}
				break;
			case ConsumerDrug.GROW_BUTT:
				growth = 1 + rearLipedemaMod;
				r.push(`你每天早上在每侧臀部贴上一片<span class="change positive">皮肤生长激素贴片；</span>`);
				if (PC.butt < 2) {
					r.push(`由于体量有限，你小巧的臀部贪婪地吸收着药物。`);
					growth += 3;
				} else if (PC.butt < 4) {
					r.push(`以它的尺寸，你的臀部很容易吸收药物。`);
					growth += 2;
				} else if (PC.butt < 6) {
					r.push(`以它现在的尺寸，你的巨大臀部正慢慢吸收着药物。`);
					growth++;
				} else if (PC.butt < 8) {
					r.push(`考虑到其体积，以及相比之下药贴变得多么微小，药物对你巨大臀部的效果有所减弱。`);
					growth += 0.5;
				} else if (PC.butt < 10) {
					r.push(`考虑到其体积，以及相比之下药贴变得多么微小，你巨大的臀部几乎不再增长也就不足为奇了。`);
				} else {
					r.push(`考虑到它的体积，以及相比之下那些斑块有多么微小，你不禁怀疑自己那非人的屁股到底有没有在变大。`);
					growth--;
				}
				if (rearLipedemaMod !== 0) {
					if (V.geneticMappingUpgrade > 0) {
						r.push(`你的臀部脂肪水肿放大了药物的效果。`);
					} else {
						r.push(`你的扩张速度有些惊人，毕竟这些药物是通过扩散而非输注给药的。`);
					}
				}
				growth *= 0.2;
				growth = ncsFightsButtGrowth(PC, growth);
				PC.butt += Math.clamp(growth, 0.1, 1 + rearLipedemaMod);
				break;
			case Drug.GROWBUTT:
			case Drug.INTENSIVEBUTT:
				growth = 1 + V.injectionUpgrade;
				r.push(`你 <span class="change positive">直接注射`);
				if (intensive) {
					r.push(`massive amounts of`);
					growth *= 2;
				}
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡前将生长激素注入你的臀部；</span>`);
				dietInfluence = false;
				if (PC.diet === PCDiet.FATTEN) {
					r.push(`你所有的暴食都在助长发育，`);
					dietInfluence = true;
					growth += 2;
				} else if (PC.diet === PCDiet.RESTRICTED) {
					r.push(`你吃得这么少，留给身体生长的资源寥寥无几`);
					dietInfluence = true;
					growth -= 2;
				} else if (PC.weight > 130) {
					r.push(`你吃下的超大份量有助于支撑生长`);
					dietInfluence = true;
					growth += 3;
				} else if (PC.weight > 30) {
					r.push(`你吃多少有助于促进生长`);
					dietInfluence = true;
					growth++;
				} else if (PC.weight <= -30) {
					r.push(`吃得太少会阻碍生长`);
					dietInfluence = true;
					growth--;
				}
				if (dietInfluence) {
					if (PC.health.condition > -20) {
						r.push(`and`);
					} else {
						r.push(`but`);
					}
				}
				if (PC.health.condition > 80) {
					r.push(`你完美的健康状况极好地支撑着生长，`);
					growth++;
				} else if (PC.health.condition > -20) {
					r.push(`你的健康支持着成长，`);
				} else {
					r.push(`你糟糕的健康状况无法支撑稳定的成长，`);
					growth--;
				}
				if (PC.butt < 6) {
					r.push(`and`);
				} else {
					r.push(`but`);
				}
				if (PC.butt < 2) {
					r.push(`你每天早上醒来，都发现它比前一晚大了一点。`);
					growth += 3;
				} else if (PC.butt < 4) {
					r.push(`你硕大的臀部不断膨胀。`);
					growth += 2;
				} else if (PC.butt < 6) {
					r.push(`你硕大的屁股缓慢而稳定地变大。`);
					growth++;
				} else {
					r.push(`很难追踪你那怪物般臀部缓慢的增长。`);
				}
				if (rearLipedemaMod !== 0) {
					growth += 3;
					if (V.geneticMappingUpgrade > 0) {
						r.push(`你的臀部脂肪水肿放大了药物的效果。`);
					} else {
						r.push(`经过这么多次使用，你比预想中更大。`);
					}
				}
				growth *= 0.2;
				growth = ncsFightsButtGrowth(PC, growth);
				PC.butt += Math.clamp(growth, 0, 2 + rearLipedemaMod);
				if (PC.geneMods.rapidCellGrowth !== 1) {
					if (intensive) {
						if (PC.anus > 1) {
							r.push(`鲁莽的药物治疗有一个愉快的副作用，能使你的括约肌恢复活力，<span class="change positive">收紧你的`);
							if (PC.anus > 4) {
								r.push(`gaping`);
							} else if (PC.anus > 3) {
								r.push(`loose`);
							} else {
								r.push(`relaxed`);
							}
							r.push(`肛门。</span>`);
							PC.anus--;
						}
					} else {
						if (PC.anus > 2) {
							r.push(`药物治疗带来了一个令人愉快的副作用：让你的括约肌重焕活力，<span class="change positive">收紧你的`);
							if (PC.anus > 4) {
								r.push(`gaping`);
							} else {
								r.push(`loose`);
							}
							r.push(`肛门。</span>`);
							PC.anus--;
						}
					}
				}
				break;
			case ConsumerDrug.GROW_LIP:
				r.push(`睡前，你沿嘴唇贴上一系列<span class="change positive">皮肤生长激素贴片，</span>带来缓慢但稳定的增长。`);
				if (PC.geneMods.NCS === 1) {
					PC.lips += 1;
				} else {
					PC.lips += 2;
				}
				if (PC.lips > 90 && oldLips <= 90) {
					r.push(`它们变得如此肿胀，看起来像一个鼓胀的阴蒂。虽然它们适合口交，但<span class="change negative">它们不适合任何不涉及口交的活动。</span>`);
				} else if (PC.lips > 70 && oldLips <= 70) {
					r.push(`它们现在肿得如此之大，以至于<span class="change negative">已经很难透过它们清晰地吐字</span>。`);
				}
				break;
			case Drug.GROWLIP:
				if (PC.lips <= 95) {
					r.push(`你 <span class="change positive">直接注射`);
					if (V.injectionUpgrade !== 0) {
						r.push(`advanced`);
					}
					r.push(`每晚睡前把生长剂注入你的嘴唇；</span> 它们会迅速肿胀，`);
					if (PC.lips > 90) {
						r.push(`变成了一个除了口交之外毫无用处的面部阴道。<span class="change negative">这包括说话以及在生意中被认真对待。</span>`);
					} else if (PC.lips > 70 && PC.lips <= 75) {
						r.push(`而且现在已经大得<span class="change negative">难以清楚吐字。</span>`);
					} else {
						r.push(`随着一天天过去，她们的进展很容易追踪。`);
					}
					if (PC.geneMods.NCS === 1) {
						PC.lips += 2;
					} else {
						PC.lips += 5;
					}
				}
				break;
			case Drug.GROWTHSTIM:
				growth = 1;
				r.push(`你<span class="change positive">直接给自己注射生长刺激剂</span>，每天好几次，努力增加身高。`);
				// genetic quirks
				if (PC.geneticQuirks.dwarfism === 2 && PC.geneticQuirks.gigantism === 2) {
					growth += (0.1 * random(-5, 5));
					if (V.geneticMappingUpgrade > 0) {
						r.push(`你同时具有巨人症和侏儒症的遗传因素，导致治疗效果出现不稳定的波动。`);
					}
				} else if (PC.geneticQuirks.dwarfism === 2) {
					growth -= 0.5;
					if (V.geneticMappingUpgrade > 0) {
						r.push(`您的侏儒症显著限制了该治疗的效果。`);
					}
				} else if (PC.geneticQuirks.gigantism === 2) {
					growth += 0.5;
					if (V.geneticMappingUpgrade > 0) {
						r.push(`你的巨人症提高了治疗的效果。`);
					}
				}
				// hormones
				if (PC.hormones === 1 || PC.hormones === -1) {
					r.push(`你正在使用的激素会干扰这种药物的效果。`);
					growth -= 0.2;
				}
				// hormone balance
				if (PC.hormoneBalance <= -50) {
					growth += 0.5;
				} else if (PC.hormoneBalance <= -25) {
					growth += 0.2;
				} else if (PC.hormoneBalance < 50) {
					growth -= 0.2;
				} else {
					growth -= 0.5;
				}
				// diet
				if (PC.diet === PCDiet.FATTEN) {
					r.push(`你所有的暴食都在助长成长。`);
					growth += 0.2;
				} else if (PC.diet === PCDiet.RESTRICTED) {
					r.push(`你吃得这么少，身体几乎没有资源来成长。`);
					growth--;
				} else if (PC.diet === PCDiet.FERTILITY) {
					r.push(`食物中增强生育力的激素轻微干扰了你的生长。`);
					growth -= 0.1;
				} else if (PC.diet === PCDiet.MALE || PC.diet === PCDiet.FEMALE || PC.diet === PCDiet.FUTA) {
					r.push(`食物中的生育激素会抑制生长。`);
					growth -= 0.5;
				} else if (PC.diet === PCDiet.CLEANSE) {
					r.push(`你的生长因饮食而受到严重抑制。`);
					growth--;
				} else if (PC.diet === PCDiet.MUSCLE || PC.diet === PCDiet.SLIM || PC.muscles >= 96) {
					r.push(`你严格的锻炼计划有助于支持生长。`);
					growth += 0.5;
				}
				// health
				if (PC.health.condition > 80) {
					r.push(`你完美的健康极大地支持生长。`);
					growth += 0.2;
				} else if (PC.health.condition > -20) {
					r.push(`你的健康状况支持你的成长。`);
				} else {
					r.push(`你的健康阻碍了成长。`);
					growth--;
				}
				// if growth was accomplished
				if (growth > 0) {
					// age modifier
					let ageMod = 1;
					const pubertyLength = 5;
					const maxGrowthAge = 24;

					if (PC.geneMods.NCS === 1) {
						r.push(`你的<span class="ncs">NCS</span>严重抑制了身体对该治疗的反应。`);
						ageMod = 0.25;
					} else if (PC.genes === GenderGenes.MALE) {
						if (PC.pubertyXY === 0 && PC.physicalAge <= 13) {
							r.push(`你年轻的身体对兴奋剂反应热烈。`);
							ageMod = 1.5;
						} else if (PC.physicalAge <= (PC.pubertyAgeXY + pubertyLength)) {
							r.push(`由于你正处于青春期后期，你的身体欣然接受了这种治疗。`);
							ageMod = 2;
						} else if (PC.physicalAge <= maxGrowthAge) {
							r.push(`青春期结束后，你的身体会抵抗这些兴奋剂。`);
							ageMod = 1;
						} else {
							r.push(`你成熟的身体难以对治疗产生反应，使进展变得困难。`);
							ageMod = 0.5;
						}
					} else if (PC.genes === GenderGenes.FEMALE) {
						if (PC.pubertyXX === 0 && PC.physicalAge <= 13) {
							r.push(`你年轻的身体对兴奋剂反应热烈。`);
							ageMod = 1.5;
						} else if (PC.physicalAge <= (PC.pubertyAgeXX + pubertyLength)) {
							r.push(`由于你正处于青春期后期，你的身体欣然接受了这种治疗。`);
							ageMod = 2;
						} else if (PC.physicalAge <= maxGrowthAge) {
							r.push(`青春期结束后，你的身体会抵抗这些兴奋剂。`);
							ageMod = 1;
						} else {
							r.push(`你成熟的身体难以对治疗产生反应，使进展变得困难。`);
							ageMod = 0.5;
						}
					}
					// evaluate against expected height, with neoteny comparing against expected height for 12 year olds...
					let heightDiff;
					if (PC.geneticQuirks.neoteny === 2 && PC.physicalAge > 12) {
						heightDiff = (PC.height - PC.heightImplant * 10) / Height.forAge(PC.natural.height, 12, PC.genes);
					} else {
						heightDiff = (PC.height - PC.heightImplant * 10) / Height.forAge(PC.natural.height, PC);
					}
					// if you are taller than the expected height the growth is reduced, if shorter accelerated proportionally to the distance from the expected height
					heightDiff = 1 - heightDiff;
					// ...and calculates final value
					growth = (growth + growth * heightDiff) * ageMod;
					if (PC.geneMods.NCS === 0) {
						growth = Math.round(Math.clamp(growth, 0, 5));
					} else {
						growth = Math.round(Math.clamp(growth, 0, 2));
					}
					// communicates the amount of growth
					if (growth < 1) { // in case heightDiff manages to bring growth down enough
						r.push(`尽管接受了治疗，你完全没有长高。`);
					} else if (growth === 1) {
						r.push(`<span class="change positive">总的来说，这一周你长高了一点。</span>`);
					} else if (growth === 2) {
						r.push(`<span class="change positive">总的来说，这一周你长高了。</span>`);
					} else if (growth === 3) {
						r.push(`<span class="change positive">总的来说，这一周里你成长了很多。</span>`);
					} else if (growth === 4) {
						r.push(`<span class="change positive">令人震惊的是，这一周你长高了很多。</span>`);
					} else if (growth === 5) {
						r.push(`<span class="change positive">你在这周经历了爆炸性成长，</span>成长如此极端，以至于你的心血管系统难以跟上，<span class="health dec">严重损害了你的健康。</span>`);
						healthDamage(PC, 20);
					}
					// health issues
					if (random(1, 10) === 1 && growth.isBetween(1, 4)) {
						r.push(`你的成长甚至快过了身体能跟上的速度；<span class="health dec">这过程相当痛苦。</span>`);
						healthDamage(PC, 10);
					}
					if (PC.physicalAge > maxGrowthAge) {
						if (random(1, 6) === 1) {
							r.push(`由于你的自然生长阶段已经结束，这种治疗<span class="health dec">会大幅削弱你。</span>`);
							healthDamage(PC, 15);
						}
					}
					// update height
					PC.height += growth;
				} else {
					// if growth is zero or negative
					r.push(`尽管接受了治疗，你并没有长高。`);
				}
				break;
			case Drug.HORMONEMALE:
				if (PC.pubertyXY === 1) {
					r.push(`你的高潮现在与上周大不相同，气味和量都不同，因此看来荷尔蒙注射使你变得非常有生育能力。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else {
					r.push(`你<span class="change positive">每天数次频繁给自己注射浓缩雄性激素</span>，试图促进青春期发育。激素的剧烈激增让你<span class="health dec">病弱无力</span>，因为你的身体正艰难地适应涌入体内的大量化学物质。`);
					PC.chem += 20;
					healthDamage(PC, 10);
					if (PC.energy > 5) {
						PC.energy -= 5;
					}
				}
				break;
			case Drug.HORMONEFEMALE:
				if (PC.pubertyXX === 1) {
					r.push(`既然你已经来了初潮，就不再需要注射激素了。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else {
					r.push(`你<span class="change positive">每天数次频繁给自己注射浓缩雌性激素</span>，试图促进青春期发育。激素的剧烈激增让你<span class="health dec">病弱无力</span>，因为你的身体正艰难地适应涌入体内的大量化学物质。`);
					PC.chem += 20;
					healthDamage(PC, 10);
					if (PC.energy > 5) {
						PC.energy -= 5;
					}
					galactorrheaTriggerCheck();
				}
				break;
			case Drug.HYPERPENIS:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡前将超增长激素注入你的 ${PC.dick > 0 ? "dick" : "clit"}；这是一次非常不愉快的经历。`);
				if (PC.dick > 0) {
					if (PC.geneMods.NCS === 0) {
						r.push(`<span class="change positive">你的阴茎痛苦地生长着，</span>变得又长又粗。`);
						PC.dick += 1;
						if (PC.balls === 1 && PC.scrotum > 0) {
							r.push(`作为阴茎增强药物的副作用，<span class="change positive">你的睾丸下垂了。</span>`);
							PC.balls += 1;
						}
					} else if (random(1, (20 - PC.dick + V.injectionUpgrade)) > 12) {
						r.push(`<span class="change positive">你的阴茎痛苦地增长，</span>变得又长又粗，尽管你的 <span class="ncs">NCS。</span>`);
						PC.dick += 1;
					} else {
						r.push(`你的<span class="ncs">NCS</span>成功阻止了本次过程中的明显增长。`);
					}
				} else {
					if (PC.geneMods.NCS === 0 && PC.vagina >= 0) {
						r.push(`<span class="change positive">你的阴蒂痛苦地生长着，</span>变得又长又粗。`);
						PC.clit += 1;
					} else if (random(1, (16 - PC.clit + V.injectionUpgrade)) > 10 && PC.vagina >= 0) {
						r.push(`<span class="change positive">你的阴蒂痛苦地增长，</span>变得又长又粗，尽管你的 <span class="ncs">NCS。</span>`);
						PC.clit += 1;
					} else {
						r.push(`你的<span class="ncs">NCS</span>成功阻止了本次过程中的明显增长。`);
					}
				}
				break;
			case ConsumerDrug.GROW_PENIS:
			case ConsumerDrug.GROW_CLIT:
				noGrowth = true;
				growth = 60;
				if (PC.geneMods.NCS === 1) {
					growth += 30;
				}
				r.push(`你每天早上在 ${PC.dick > 0 ? "penis" : "pubic mound"} 上贴一片皮肤生长激素贴片；`);
				if (PC.dick > 0) {
					if (PC.dick < 2) {
						r.push(`鉴于你如此娇小，你的小阴茎贪婪地吸收着药物。`);
						if (random(1, 120) > growth) {
							noGrowth = false;
						}
					} else if (PC.dick < 4) {
						r.push(`以它的尺寸，你的阴茎很容易吸收药物。`);
						if (random(1, 110) > growth) {
							noGrowth = false;
						}
					} else if (PC.dick < 6) {
						r.push(`以它的尺寸，你的大鸡巴慢慢吸收了药物。`);
						if (random(1, 100) > growth) {
							noGrowth = false;
						}
					} else if (PC.dick < 8) {
						r.push(`相对于贴片而言，它的尺寸如此之大，药物开始对你巨大的阴茎效果减弱也就不足为奇了。`);
						if (random(1, 80) > growth) {
							noGrowth = false;
						}
					} else if (PC.dick <= 10) {
						r.push(`考虑到它的体积，以及相比之下那些贴片有多小，药物对你巨大的鸡巴开始产生严重减弱的效果也就不足为奇了。`);
						if (random(1, 70) > growth) {
							noGrowth = false;
						}
					} else {
						r.push(`考虑到它的体积，以及相比之下那些贴片有多么微小，你不禁怀疑你这尺寸的阴茎是否真的能吸收足够多的药物来继续膨胀。`);
						if (random(1, 61) > growth) {
							noGrowth = false;
						}
					}
					if (noGrowth) {
						r.push(`这周你根本没怎么长。`);
					} else {
						r.push(`<span class="change positive">你这一周成长了不少，</span>现在明显拥有一个更大的阴茎。`);
						PC.dick++;
					}
					if (PC.dick === 6) {
						if (PC.balls > 0 && canAchieveErection(PC)) {
							r.push(`<span class="noteworthy">你开始难以完全勃起并维持。</span> 你的心血管系统已经接近其承受极限，进一步增长可能导致勃起功能障碍。`);
						}
					}
				} else if (PC.vagina >= 0) {
					if (random(1, 100) > growth - (PC.clit * 10)) {
						r.push(`<span class="change positive">你的阴蒂稳步肿胀，</span>变得又长又粗。`);
						PC.clit++;
					} else {
						r.push(`尽管如此治疗，你的阴蒂生长几乎可以忽略不计。`);
					}
					if (PC.vagina >= 0 && PC.labia < 3 && random(1, 100) > growth + (PC.labia * 12)) {
						r.push(`部分药物进入了你的阴唇，当你发现<span class="change positive">自己的阴唇变大了。</span>时，不免有些惊讶。`);
					}
				}
				break;
			case Drug.GROWPENIS:
			case Drug.INTENSIVEPENIS:
			case Drug.GROWCLIT:
			case Drug.INTENSIVECLIT:
				growth = 60 - (V.injectionUpgrade * 10);
				if (PC.geneMods.NCS === 1) {
					growth += 30;
				}
				r.push(`You directly inject`);
				if (intensive) {
					r.push(`massive amounts of`);
					growth -= 20;
				}
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡觉前向 ${PC.dick > 0 ? "dick" : "clit"} 注入生长激素；这是一次非常不愉快的经历。`);
				if (PC.dick > 0) {
					if (random(1, 100) > growth + (PC.dick * 5)) {
						r.push(`<span class="change positive">你的阴茎痛苦地生长着，</span>变得又长又粗。`);
						PC.dick++;
					} else {
						r.push(`尽管接受了治疗，你的阴茎增长微乎其微。`);
					}
					if (PC.balls === 1 && PC.scrotum > 0) {
						r.push(`作为阴茎增强药物的副作用，<span class="change positive">你的睾丸下垂了。</span>`);
						PC.balls += 1;
					}
					if (PC.dick === 6) {
						if (PC.balls > 0 && canAchieveErection(PC)) {
							r.push(`<span class="noteworthy">你的阴茎难以保持坚硬。</span>你的循环系统已经达到了它能维持勃起的极限，再多的话，你可能会完全失去自然勃起的能力。`);
						}
					}
				} else if (PC.vagina >= 0) {
					if (random(1, 100) > growth - (PC.clit * 10)) {
						r.push(`<span class="change positive">你的阴蒂痛苦地生长着，</span>变得又长又粗。`);
						PC.clit++;
					} else {
						r.push(`尽管如此治疗，你的阴蒂生长几乎可以忽略不计。`);
					}
				}
				break;
			case Drug.HYPERTESTICLE:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡前将超强生长激素注入你的睾丸；一种相当不愉快的体验。`);
				if (PC.geneMods.NCS === 0) {
					r.push(`<span class="change positive">你的睾丸痛苦地肿胀着</span>，因为你的身体进入了一种过度生产精液的状态。`);
					PC.balls += 2;
				} else if (random(1, 400 - PC.balls + (V.injectionUpgrade * 10)) > 200) {
					r.push(`<span class="change positive">你的睾丸痛苦地肿胀</span>，尽管你的 <span class="ncs">NCS</span>，但你的身体进入了过度射精的状态。`);
					PC.balls += 1;
				} else {
					r.push(`你的 <span class="ncs">NCS</span>成功阻止了本节课的实质性增长，尽管你的精液产量处于超负荷状态。`);
				}
				break;
			case ConsumerDrug.GROW_TESTICLE:
				noGrowth = true;
				growth = 60;
				if (PC.geneMods.NCS === 1) {
					growth += 30;
				}
				r.push(`你每天早上在每个睾丸上贴上一片<span class="change positive">皮肤生长激素贴片；</span>`);
				if (PC.balls < 2) {
					r.push(`鉴于你的阴囊这么小，你那小小的睾丸贪婪地吸收着药物。`);
					if (random(1, 120) > growth) {
						noGrowth = false;
					}
				} else if (PC.balls < 4) {
					r.push(`你的阴囊有这么大，睾丸很容易吸收药物。`);
					if (random(1, 110) > growth) {
						noGrowth = false;
					}
				} else if (PC.balls < 6) {
					r.push(`看着你阴囊的尺寸，你硕大的睾丸缓缓吸收着药物。`);
					if (random(1, 100) > growth) {
						noGrowth = false;
					}
				} else if (PC.balls < 10) {
					r.push(`考虑到你的阴囊相对于这些药贴的尺寸，药物对你巨大的睾丸开始效果减弱也就不足为奇了。`);
					if (random(1, 80) > growth) {
						noGrowth = false;
					}
				} else if (PC.balls < 30) {
					r.push(`考虑到你阴囊的尺寸，以及相比之下那些贴片有多小，药物开始对你巨大的睾丸效果严重减弱也就不足为奇了。`);
					if (random(1, 70) > growth) {
						noGrowth = false;
					}
				} else {
					r.push(`以你阴囊的尺寸，以及相比之下那些贴片有多么微小，你不禁怀疑，像你这么大的睾丸是否能够各自吸收足够的药物来继续膨胀。`);
					if (random(1, 61) > growth) {
						noGrowth = false;
					}
				}
				if (noGrowth) {
					r.push(`这周你没看到多少扩张。`);
				} else {
					r.push(`<span class="change positive">这一周里你的睾丸明显充血胀大，</span>现在你明显挺着一个肿胀的阴囊。`);
					PC.balls++;
				}
				break;
			case Drug.GROWTESTICLE:
			case Drug.INTENSIVETESTICLE:
				growth = 60 - (V.injectionUpgrade * 10);
				if (PC.geneMods.NCS === 1) {
					growth += 30;
				}
				r.push(`You directly inject`);
				if (intensive) {
					r.push(`massive amounts of`);
					growth -= 20;
				}
				if (V.injectionUpgrade !== 0) {
					r.push(`advanced`);
				}
				r.push(`每晚睡前将生长激素注入你的睾丸；这是一种相当不愉快的体验。`);
				if (PC.balls < 10) {
					if (random(1, 100) > growth + (PC.balls * 5)) {
						r.push(`<span class="change positive">的睾丸因过度分泌精液而痛苦地肿胀着</span>。`);
						PC.balls++;
					} else {
						r.push(`尽管充满了睾丸增强剂，并且由于精液过度生产而痛苦地肿胀，但你的睾丸并没有变大。`);
					}
				}
				break;
			case Drug.STEROID:
				r.push(`你定期给自己注射类固醇，以增强肌肉效果。`);
				if (PC.geneMods.NCS === 0 || random(1, 100) > 50) {
					if (PC.dick === 0 && random(1, 100) > 40 + (PC.clit * 10) && PC.vagina >= 0) {
						r.push(`你装备中的所有睾酮 <span class="change positive">导致你的阴蒂生长。</span>`);
						PC.clit++;
					} else if (PC.dick !== 0 && PC.dick < 3 && random(1, 100) > 95) {
						r.push(`你装备中的所有睾酮<span class="change positive">让你的阴茎变得稍微更有男人味。</span>`);
						PC.dick++;
					} else if (PC.faceShape !== FaceShape.MASC && PC.faceShape !== FaceShape.ANDRO && random(1, 100) > 95) {
						r.push(`你装备中的所有睾酮<span class="orange">让你的脸变得硬朗而中性。</span>`);
						PC.faceShape = FaceShape.ANDRO;
					} else if (PC.balls === 1 && PC.scrotum !== 0 && random(1, 100) > 95) {
						r.push(`你装备中的所有睾酮<span class="change positive">会让你的睾丸下垂。</span>`);
						PC.balls++;
					} else if (PC.faceShape !== FaceShape.MASC && random(1, 100) > 95) {
						r.push(`你装备中的所有睾酮<span class="orange">使你的面容更加男性化。</span>`);
						PC.faceShape = FaceShape.MASC;
					} else if ( PC.balls > 2 && PC.scrotum !== 0 && random(1, 100) > 95) {
						r.push(`你装备中的全部睾酮<span class="change negative">会使你的睾丸萎缩，</span>因为它们不再需要自行分泌。`);
						PC.balls--;
					} else if (random(1, 100) > 110 - (PC.anus * 10) && PC.geneMods.rapidCellGrowth !== 1) {
						r.push(`你正在服用的类固醇对你的扩张的肛门肌肉产生了影响，使 <span class="change positive"> 的肛门变得紧缩。</span>`);
						PC.anus--;
					} else if (random(1, 100) > 110 - (PC.vagina * 10) && PC.geneMods.rapidCellGrowth !== 1) {
						r.push(`你正在服用的类固醇对你的阴道肌肉产生了影响，使 <span class="change positive"> 的阴道略微变紧。</span>`);
						PC.vagina--;
					}
				}
				break;
			case Drug.ANTIAGE:
				r.push(`护肤霜<span class="change positive">舒缓你衰老的肌肤</span>，让你焕发更年轻的容光。`);
				PC.visualAge -= 1;
				break;
			case Drug.SUPERFERTILITY:
				r.push(`你每餐都服用一剂超级生育药丸。`);
				if (PC.pregKnown === 1) {
					if (PC.geneticQuirks.superfetation === 2 && (V.geneticMappingUpgrade !== 0 || PC.preg > 10 || PC.counter.birthsTotal > 0)) {
						r.push(`你已经怀孕了，但在异期复孕的作用下，你的子宫正朝着极其充盈的方向发展。`);
					} else {
						r.push(`<span class="noteworthy">您已经怀孕了，所以生育药物其实没有任何效果。</span>`);
					}
				} else if (PC.pregWeek < 0) {
					r.push(`你的身体仍在从上次怀孕中恢复，所以它们起不了多大作用。`);
				} else if (PC.preg > 1) {
					r.push(`你确实没感觉有什么不同，考虑到药效之强，这有点奇怪。原来<span class="pregnancy">你已经怀上了。</span>`);
					discoverPregnancy(PC, true);
				} else if (PC.ovaries === 0 && PC.mpreg === 0) {
					r.push(`你缺少真正能让你怀孕的部位，所以它们起不了多大作用。`);
				} else if (PC.preg < -1) {
					r.push(`你不育，所以他们也没什么成效。`);
				} else if (PC.ovaries === 0 && PC.mpreg !== 1) {
					r.push(`你不孕，所以他们也没什么成效。`);
				} else if (PC.pubertyXX === 0 && (PC.ovaries === 1 || PC.mpreg === 1)) {
					r.push(`不过，你其实还没有经历青春期，所以它们起不了多大作用。`);
				} else if (PC.contraceptives === 1) {
					r.push(`你还在服用避孕药，所以它们没起多大作用。`);
				} else {
					r.push(`感觉你的卵巢仿佛充满了成熟卵子，快要胀破；如果你在这种状态下做爱——你的身体正不断渴求着——你毫不怀疑自己会怀上孩子，而且会怀得非常、非常明显。`);
				}
				if (PC.geneMods.NCS === 0) {
					if (PC.lactation === 0 && random(0, 50) < PC.health.condition) {
						r.push(`其中一个明显的副作用是 <span class="change positive">自发性泌乳，</span> 毕竟你现在乳房肿胀，充满了乳汁。`);
						PC.lactation = 1;
						PC.lactationDuration = 1;
					}
				}
				galactorrheaTriggerCheck();
				if (PC.energy < 85 && random(0, 10) < PC.health.condition) {
					r.push(`你经常被侵扰着围绕着被粗暴对待的想法 <span class="libido inc">围绕着被粗暴地fuck的想法所侵扰。</span>`);
					PC.energy += 2;
				}
				break;
			case Drug.FERTILITY:
				r.push(`你每顿饭都服用一剂助孕药。`);
				if (PC.pregKnown === 1) {
					if (PC.geneticQuirks.superfetation === 2 && (V.geneticMappingUpgrade !== 0 || PC.preg > 10 || PC.counter.birthsTotal > 0)) {
						r.push(`你已经怀孕了，但在异期复孕的作用下，这些药物会助你怀上更多。`);
					} else {
						r.push(`<span class="noteworthy">您已经怀孕了，所以生育药物其实没有任何效果。</span>`);
					}
				} else if (PC.pregWeek < 0) {
					r.push(`你的身体仍在从上次怀孕中恢复，所以它们起不了多大作用。`);
				} else if (PC.preg > 1) {
					r.push(`你并没有觉得有什么不同，粗略检查了几下后，发现<span class="pregnancy">你已经怀孕了。</span>`);
					discoverPregnancy(PC, true);
				} else if (PC.ovaries === 0 && PC.mpreg === 0) {
					r.push(`你缺少真正能让你怀孕的部位，所以它们起不了多大作用。`);
				} else if (PC.preg < -1) {
					r.push(`你不育，所以他们也没什么成效。`);
				} else if (PC.ovaries === 0 && PC.mpreg !== 1) {
					r.push(`你不孕，所以他们也没什么成效。`);
				} else if (PC.pubertyXX === 0 && (PC.ovaries === 1 || PC.mpreg === 1)) {
					r.push(`不过，你其实还没有经历青春期，所以它们起不了多大作用。`);
				} else if (PC.contraceptives === 1) {
					r.push(`你还在服用避孕药，所以它们没起多大作用。`);
				} else {
					r.push(`你感觉更性感、更自信；就让自己怀上孩子而言，这是绝佳的组合，而且如果你行事冒险，就很可能会怀上。`);
				}
				if (PC.geneMods.NCS === 0) {
					if (PC.lactation === 0 && random(0, 100) < PC.health.condition) {
						r.push(`其中一个明显的副作用是 <span class="change positive">自发性泌乳，</span> 毕竟你现在乳房肿胀，充满了乳汁。`);
						PC.lactation = 1;
						PC.lactationDuration = 1;
					}
				}
				galactorrheaTriggerCheck();
				break;
			case ConsumerDrug.ENHANCE_FERTILITY:
				r.push(`你每餐都服用助孕补充剂。`);
				if (PC.pregKnown === 1) {
					if (PC.geneticQuirks.superfetation === 2 && (V.geneticMappingUpgrade !== 0 || PC.preg > 10 || PC.counter.birthsTotal > 0)) {
						r.push(`你已经怀孕了，但在异期复孕的作用下，这些药物会稍许帮助你怀上更多。`);
					} else {
						r.push(`<span class="noteworthy">你已经怀孕了，所以这些药物其实不起任何作用。</span>`);
					}
				} else if (PC.pregWeek < 0) {
					r.push(`你的身体仍在从上次怀孕中恢复，所以它们起不了多大作用。`);
				} else if (PC.preg > 1) {
					r.push(`服药后你感到有点不舒服，一番检查后发现<span class="pregnancy">你已经怀孕了。</span>`);
					discoverPregnancy(PC, true);
				} else if (PC.ovaries === 0 && PC.mpreg === 0) {
					r.push(`你缺少真正能让你怀孕的部位，所以它们起不了多大作用。`);
				} else if (PC.preg < -1) {
					r.push(`你不育，所以他们也没什么成效。`);
				} else if (PC.ovaries === 0 && PC.mpreg !== 1) {
					r.push(`你不孕，所以他们也没什么成效。`);
				} else if (PC.pubertyXX === 0 && (PC.ovaries === 1 || PC.mpreg === 1)) {
					r.push(`不过，你其实还没有经历青春期，所以它们起不了多大作用。`);
				} else if (PC.contraceptives === 1) {
					r.push(`你还在服用避孕药，所以它们没起多大作用。`);
				} else {
					r.push(`包装盒上提示，它实际上不会提高受孕率，而是增加怀孕的机会。不过据其他消费者说，怀双胞胎相当常见。`);
				}
				galactorrheaTriggerCheck();
				break;
			case Drug.APPETITESUPP:
				r.push(`你每餐前服用抑制食欲的药物，努力少吃点以减轻体重。`);
				switch (PC.diet) {
					case PCDiet.RESTRICTED:
						r.push(`配合你严格的饮食控制，你做得极为出色，<span class="change positive">减掉的体重远远超过</span>正常情况下的水平。`);
						PC.weight -= 5;
						break;
					case PCDiet.FATTEN:
						r.push(`这没什么道理，因为你正试图增重，所以<span class="noteworthy">你停止服用它们。</span>`);
						PC.drugs = Drug.NONE;
						break;
					default:
						r.push(`效果正如你所料，从减少的食量开始，逐渐让你<span class="change positive">瘦下来</span>。`);
						PC.weight -= 2;
						break;
				}
				break;
			case ConsumerDrug.REDUCE_PENIS:
				r.push(`你每晚睡觉前都会在你的 ${PC.dick > 0 ? "penis" : PC.vagina >= 0 ? "clit" : "crotch"} 上贴上一个小的皮肤激素贴片；`);
				if (PC.dick > 1) {
					if (random(1, 100) <= PC.dick * 10) {
						r.push(`它确实<span class="change positive">看起来小了一点。</span>`);
						PC.dick -= 1;
					} else {
						r.push(`你说不出它看起来有丝毫变小。`);
					}
				} else {
					if (random(1, 100) <= PC.clit * 20 && PC.clit > 0) {
						r.push(`它确实<span class="change positive">看起来小了一点。</span>`);
						PC.clit -= 1;
					} else {
						r.push(`你说不出它看起来有丝毫变小。`);
					}
				}
				PC.hormoneBalance++;
				break;
			case Drug.ATROPHYPENIS:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`enhanced`);
				}
				r.push(`每晚睡前把萎缩剂注入你的阴茎；一段非常不愉快的经历。你的身体开始从`);
				if (PC.geneMods.NCS === 1) {
					r.push(`它，被你的<span class="ncs">NCS放大。</span>`);
				} else {
					r.push(`it.`);
				}
				shrinkage = 0;
				if (PC.dick >= 20) {
					r.push(`你巨大的<span class="change positive">阴茎呆滞地缩小，</span>迅速失去质量。`);
					shrinkage = 3;
				} else if (PC.dick >= 10) {
					r.push(`你巨大的 <span class="change positive"> 阴茎呆滞地缩小，</span> 明显变得更短更细。`);
					shrinkage = 2;
				} else if ((PC.geneMods.NCS === 1) || (random(1, 100) > 40 - (V.injectionUpgrade * 10) - (PC.dick * 5) && PC.dick > 1)) {
					r.push(`你的<span class="change positive">阴茎呆滞地缩小，</span>变得越来越短且细。`);
					shrinkage = 1;
				}
				if (PC.geneMods.NCS === 1 && PC.dick > 2) {
					shrinkage *= 2;
				}
				PC.dick -= shrinkage;
				break;
			case ConsumerDrug.REDUCE_TESTICLE:
				r.push(`你每晚睡前在睾丸上贴一小片透皮激素贴剂；`);
				if (random(1, 100) <= PC.balls * 10) {
					r.push(`它们确实<span class="change positive">变小了一点。</span>`);
					PC.balls -= 1;
				} else {
					r.push(`你没法说它们看起来有变小。`);
				}
				PC.hormoneBalance++;
				break;
			case Drug.ATROPHYTESTICLE:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`enhanced`);
				}
				r.push(`每晚睡前把萎缩剂注入你的睾丸；一段相当不愉快的经历。你的身体开始从`);
				if (PC.geneMods.NCS === 1) {
					r.push(`它们，被你的<span class="ncs">NCS.</span>放大`);
				} else {
					r.push(`她们。`);
				}
				shrinkage = 0;
				if (PC.balls >= 100) {
					r.push(`你巨大的 <span class="change positive"> 睾丸迟钝地萎缩，</span> 在阴囊内迅速失去体积。`);
					shrinkage = 5;
				} else if (PC.balls >= 80) {
					r.push(`你巨大的 <span class="change positive"> 睾丸迟钝地萎缩，</span> 在阴囊内迅速失去体积。`);
					shrinkage = 4;
				} else if (PC.balls >= 60) {
					r.push(`你巨大的 <span class="change positive"> 睾丸迟钝地萎缩，</span> 在阴囊内迅速失去体积。`);
					shrinkage = 3;
				} else if (PC.balls >= 40) {
					r.push(`你巨大的<span class="change positive">睾丸呆滞地缩小，</span>阴囊内的组织在减少。`);
					shrinkage = 2;
				} else if (PC.balls >= 20) {
					r.push(`你巨大的<span class="change positive">睾丸呆滞地缩小，</span>阴囊内的组织在减少。`);
					shrinkage = 1;
				} else if ((PC.geneMods.NCS === 1) || (random(1, 100) > 40 - (V.injectionUpgrade * 10) - (PC.balls * 2) && PC.balls > 1)) {
					r.push(`你的<span class="change positive">睾丸迟钝地缩小了，</span>变得更小，也更少撑满阴囊。`);
					shrinkage = 1;
				}
				if (PC.geneMods.NCS === 1 && PC.balls > 2) {
					shrinkage *= 2;
				}
				PC.balls -= shrinkage;
				break;
			case Drug.ATROPHYCLIT:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`enhanced`);
				}
				r.push(`在睡觉前，你的阴蒂会萎缩；这是一次非常不愉快的经历。你的身体开始从`);
				if (PC.geneMods.NCS === 1) {
					r.push(`它，被你的<span class="ncs">NCS放大。</span>`);
				} else {
					r.push(`it.`);
				}
				if ((PC.geneMods.NCS === 1) || (random(1, 100) > 60 - (V.injectionUpgrade * 10) - (PC.clit * 5) && PC.clit > 0)) {
					r.push(`你的<span class="change positive">阴蒂呆滞地收缩，</span>变得越来越小`);
					PC.clit -= 1;
				}
				if (PC.geneMods.NCS === 1 && PC.clit > 2) {
					PC.clit -= 1;
				}
				break;
			case Drug.ATROPHYLABIA:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`enhanced`);
				}
				r.push(`每晚睡前把萎缩剂注入你的大阴唇。你的身体开始从……调配资源`);
				if (PC.geneMods.NCS === 1) {
					r.push(`它们，被你的<span class="ncs">NCS.</span>放大`);
				} else {
					r.push(`她们。`);
				}
				if ((PC.geneMods.NCS === 1) || (random(1, 100) > 60 - (V.injectionUpgrade * 10) - (PC.labia * 5) && PC.labia > 0)) {
					r.push(`你的<span class="change positive">阴唇迟钝地缩小，</span>变得更小`);
					PC.labia -= 1;
				}
				if (PC.geneMods.NCS === 1 && PC.labia > 2) {
					PC.labia -= 1;
				}
				break;
			case Drug.ATROPHYNIPPLE:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`enhanced`);
				}
				r.push(`在你每晚睡觉前都会萎缩你的乳头。你的身体开始从……`);
				if (PC.geneMods.NCS === 1) {
					r.push(`它们，被你的<span class="ncs">NCS.</span>放大`);
				} else {
					r.push(`她们。`);
				}
				switch (PC.nipples) {
					case NippleShape.HUGE:
						if ((PC.geneMods.NCS === 1) || (random(1, 100) > 60 - (V.injectionUpgrade * 15))) {
							r.push(`<span class="change positive">的乳头呆滞地收缩，</span>变得较小，但仍保持膨胀的隆起。`);
							PC.nipples = NippleShape.PUFFY;
						}
						break;
					case NippleShape.PUFFY:
						if ((PC.geneMods.NCS === 1) || (random(1, 100) > 60 - (V.injectionUpgrade * 15))) {
							r.push(`<span class="change positive">的乳头呆滞地缩小着，</span>变得小巧可爱。`);
							PC.nipples = NippleShape.CUTE;
						}
						break;
					case NippleShape.CUTE:
						if ((PC.geneMods.NCS === 1) || (random(1, 100) > 60 - (V.injectionUpgrade * 15))) {
							r.push(`<span class="change positive">你的乳头变得暗淡地收缩，</span>变得非常小。`);
							PC.nipples = NippleShape.TINY;
						}
						break;
					default:
						r.push(`你的乳头现在变得如此小，进一步的疗程将无法再使它们缩小；<span class="noteworthy">你停止了对它们的处理。</span>`);
						PC.drugs = Drug.NONE;
						break;
				}
				break;
			case ConsumerDrug.REDUCE_LIP:
				r.push(`每晚睡前，你在嘴唇上贴一小片<span class="change positive">皮肤缩减贴片</span>；过程缓慢，但持续稳定。`);
				PC.lips -= 1;
				break;
			case Drug.ATROPHYLIP:
				r.push(`You directly inject`);
				if (V.injectionUpgrade !== 0) {
					r.push(`enhanced`);
				}
				r.push(`每晚睡前将萎缩剂注入你的嘴唇。你的身体开始从`);
				if (PC.geneMods.NCS === 1) {
					r.push(`它们，被你的<span class="ncs">NCS.</span>放大`);
				} else {
					r.push(`她们。`);
				}
				shrinkage = 0;
				if (lipSize >= 70) {
					r.push(`<span class="change positive">你的${PC.lipsImplant > 0 ? "natural " : ""}嘴唇迟钝地缩小，</span>变得极其小巧纤薄。`);
					shrinkage = 5;
				} else if (lipSize >= 50) {
					r.push(`<span class="change positive">你的${PC.lipsImplant > 0 ? "natural " : ""}嘴唇迟钝地缩小，</span>变得小了许多、薄了许多。`);
					shrinkage = 3;
				} else if (lipSize >= 20) {
					r.push(`<span class="change positive">你的${PC.lipsImplant > 0 ? "natural " : ""}嘴唇迟钝地缩小，</span>变得更小更薄。`);
					shrinkage = 1;
				} else if ((PC.geneMods.NCS === 1) || (random(1, 100) > (40 - (V.injectionUpgrade * 10) - lipSize) && lipSize > 0)) {
					r.push(`<span class="change positive">你的${PC.lipsImplant > 0 ? "natural " : ""}嘴唇迟钝地缩小，</span>变得更小更薄。`);
					shrinkage = 1;
				}
				if (PC.geneMods.NCS === 1 && PC.lipsImplant > 1) {
					shrinkage *= 2;
				}
				PC.lips -= shrinkage;
				break;
			case ConsumerDrug.REDUCE_BREAST:
				r.push(`你每晚睡觉前在每只乳房上贴上一小片<span class="change positive">皮肤减容贴片；</span>`);
				if (PC.geneticQuirks.gigantomastia === 2 || PC.geneticQuirks.macromastia === 2) {
					r.push(`你的乳房增长抵消了它们的影响，但你仍然在减缓它。`);
				} else {
					r.push(`过程很慢，但至少稳定持续。`);
				}
				PC.boobs -= 20;
				break;
			case Drug.REDISTBREAST:
				r.push(`你每晚睡觉前直接将脂肪再分配器注入自己的乳房中，`);
				if (gigantomastiaMod < 3) {
					r.push(`促使你的身体将脂肪组织从它们转移到你的`);
					if (PC.geneMods.NCS === 1) {
						r.push(`核心，你的<span class="ncs">NCS</span>增强了它的效果。`);
					} else {
						r.push(`core.`);
					}
					let factor = 0;
					if (boobSize >= 20000) {
						r.push(`<span class="change positive">你的乳房在这一周内缩小了</span>，变得非常小，而你的<span class="orange">腰围却急剧膨胀。</span>`);
						factor = 20;
					} else if (boobSize >= 10000) {
						r.push(`<span class="change positive">你的乳房缩小了</span>，在这一周内变得明显小一些，而你的<span class="orange">腰围则相反地变小了。</span>`);
						factor = 10;
					} else if (boobSize >= 5000) {
						r.push(`<span class="change positive">你的胸部在这一周内缩小了</span>，变得越来越小，而你的 <span class="orange">腰围却稳步增长。</span>`);
						factor = 5;
					} else if (boobSize >= 1000) {
						r.push(`<span class="change positive">你的胸部在这一周内缩小了</span>，变得越来越小，而你的 <span class="orange">腰围却稳步增长。</span>`);
						factor = 3;
					} else if (boobSize > 100) {
						r.push(`<span class="change positive">你的乳房缩小了</span>，在这一周内变得稍微小一些，而你的<span class="orange">腰围则略微增加。</span>`);
						factor = 1;
					}
					PC.weight += factor;
					if (PC.geneMods.NCS === 1 && boobSize > 200) {
						factor *= 2;
					}
					if (gigantomastiaMod >= 2) {
						factor = 1;
						r.push(`然而，<span class="orange">你的胸部并没有随着腹部的扩张而按比例缩小；</span>你被动的乳房增长已经打乱了整个过程。`);
					}
					PC.boobs -= 100 * factor;
				} else {
					r.push(`但你的乳房不断增大，完全抵抗它们；<span class="noteworthy">继续尝试它们是没有意义的。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.REDUCE_BUTT:
				r.push(`你每天晚上睡前在每侧臀部贴上一小块<span class="change positive">真皮缩减贴片</span>；`);
				if (rearLipedemaMod === 1) {
					r.push(`你臀部的被动增长抵消了它们的影响，但至少你还能把它控制住。`);
				} else {
					r.push(`过程很慢，但至少稳定持续。`);
				}
				PC.butt -= .1;
				break;
			case Drug.REDISTBUTT:
				r.push(`你每晚睡前直接向臀部注射脂肪再分配剂，促使身体将脂肪组织从臀部转移到你的`);
				if (PC.geneMods.NCS === 1 && rearLipedemaMod === 0) {
					r.push(`核心，你的<span class="ncs">NCS</span>增强了它的效果。`);
				} else {
					r.push(`core.`);
				}
				if (rearLipedemaMod === 1) {
					r.push(`恼人的是，虽然你的<span class="orange">腰围在慢慢膨胀，</span>但<span class="change positive">你臀部的缩小</span>大部分由被动的臀部增长所抵消。`);
					PC.butt -= 0.2;
					PC.weight += 5;
				} else if (buttSize >= 15) {
					r.push(`<span class="change positive">这一周里你的臀部缩小了</span>，变得小了很多，而你的<span class="orange">腰围却急剧膨胀。</span>`);
					PC.butt -= 2;
					PC.weight += 25;
				} else if (buttSize >= 10) {
					r.push(`<span class="change positive">你的屁股缩小</span>，在这一周里变得更小，而你的<span class="orange">腰围则剧烈膨胀。</span>`);
					PC.butt -= 1;
					PC.weight += 20;
				} else if ((PC.geneMods.NCS === 1) || (random(1, 100) > (50 - (V.injectionUpgrade * 10) - buttSize))) {
					r.push(`<span class="change positive">你的屁股缩小</span>，在这一周里变得更小，而你的<span class="orange">腰围则大幅膨胀。</span>`);
					PC.butt -= 1;
					PC.weight += 10;
				}
				PC.butt = Math.clamp(PC.butt, 0, 20);
				// failsafe for rounding errors
				if (PC.butt < PC.buttImplant) {
					PC.butt = PC.buttImplant;
				}
				break;
			case ConsumerDrug.ENHANCE_STAMINA:
				r.push(`你每天早上服用几粒增强耐力的药丸，以便白天有更多精力进行更多性爱。`);
				// Consider tiredness here.
				break;
			case ConsumerDrug.DETOX:
				r.push(`你每餐都吞下一颗催情药解毒丸，试图戒除对催情药的依赖。这些药丸的效力远不如真正的催情药，完全没有性方面的快感，而且 <span class="health dec">它们仍然会损害你的身体，让你恶心、呕吐、浑身发冷，甚至会导致内脏痉挛和无法控制的腹泻</span>，但总比经历戒断时那种撕心裂肺的痛苦要好一些。`);
				// handled in prHealth
				break;
			case Drug.SAGBGONE:
				if (S.Concubine && S.Concubine.fetish !== Fetish.MINDBROKEN && hasAnyArms(S.Concubine)) {
					r.push(`每天早晚，你都会让 ${S.Concubine.slaveName} 用充满挑逗的姿势 <span class="coral"> 为你按摩乳房，使用 Sag-B-Gone 产品。</span> 虽然这可能加深了你与妾室之间的情感纽带，但似乎对身体的其他部分没有明显的效果。`);
				} else if (haremLength() > 0) {
					r.push(`每天早晚，你都会习惯性地命令最近的性玩具 <span class="coral"> 用粗糙的手掌狠狠揉捏你的乳房，试图让那下垂的肉块重新挺起。</span> 虽然这种被粗暴揉捏的感觉令人痛楚，甚至在某些瞬间带来一丝令人作呕的快感，但那柔软的组织依旧垂挂着，仿佛在嘲笑你的徒劳。`);
				} else {
					r.push(`每天早晚，你都习惯<span class="coral">把sag-B-gone按摩进乳房，</span>这虽然能自我满足，但似乎没有其他效果。`);
				}
				r.push(induceLactation(PC, 2));
				break;

			// Adds a default to handle unexpected(modded) drugs
			default:
			{
				const drug = App.Mods.Drugs.list.filter(drug => drug.isPCDrug).find(e => e.name === PC.drugs);
				if (drug) {
					r.push(drug.effect(PC));
				} else {
					console.error(`未找到${PC.drugs}的药物效果！`);
					PC.drugs = Drug.NONE;
				}
			}
		}
		if ([Drug.HYPERBREAST, Drug.HYPERBUTT, Drug.GROWTHSTIM, Drug.HYPERPENIS, Drug.HYPERTESTICLE, Drug.SUPERFERTILITY].includes(PC.drugs)) {
			if (!canEatFood(PC)) {
				PC.chem += 2;
			} else {
				PC.chem += 10;
			}
		} else if (PC.drugs === ConsumerDrug.DETOX || PC.drugs === ConsumerDrug.GROW_HIP) {
			PC.chem += 2;
		}
		if (V.arcologies[0].FSBodyPuristLaw === 0 && V.healthyDrugsUpgrade === 0) {
			if ([Drug.HORMONEENHANCE, Drug.PRIAPISM, Drug.STEROID, Drug.FERTILITY].includes(PC.drugs)) {
				PC.chem += 1.5;
			} else if (![Drug.NONE, Drug.SAGBGONE, Drug.ANTIAGE, Drug.PSYCHOSTIM, ConsumerDrug.GROW_BREAST, ConsumerDrug.REDUCE_BREAST, ConsumerDrug.GROW_BUTT, ConsumerDrug.REDUCE_BUTT, ConsumerDrug.GROW_LIP, ConsumerDrug.REDUCE_LIP, ConsumerDrug.GROW_PENIS, ConsumerDrug.REDUCE_PENIS, ConsumerDrug.GROW_CLIT, ConsumerDrug.REDUCE_CLIT, ConsumerDrug.GROW_TESTICLE, ConsumerDrug.REDUCE_TESTICLE, ConsumerDrug.ENHANCE_FERTILITY, ConsumerDrug.ENHANCE_STAMINA, Drug.APPETITESUPP, ConsumerDrug.DETOX].includes(PC.drugs)) {
				if (!canEatFood(PC)) {
					PC.chem += 1.5;
					if (intensive) {
						PC.chem += 1;
					}
				} else {
					PC.chem += 4;
					if (intensive) {
						PC.chem += 8;
					}
				}
			}
		}
		if (intensive) {
			r.push(`如此不顾剂量地用药是危险的，并且<span class="health dec">不健康。</span>`);
			healthDamage(PC, random(3, 5));
		}
	}

	function pregnancyDrugEffects() {
		if (PC.pregControl === GestationDrug.LABOR) {
			r.push(`你目前正在服用分娩抑制剂，以防止自己生育。`);
			PC.chem += 5;
			if (WombBirthReady(PC, PC.pregData.normalBirth * 1.25) > 0) {
				healthDamage(PC, 20);
				r.push(`你的身体准备好分娩已有一段时间了; 它并非为如此长久地推迟分娩而设计，而它的 <span class="health dec">serious impacts on your health</span> prove this. There's also the lingering thought of you <span class="health dec">tearing yourself asunder</span> 徒劳地试图生下这个体型过大的 ${(PC.pregType === 1) ? `child` : `children`} growing heavy in your womb.`);
				if (WombBirthReady(PC, PC.pregData.normalBirth * 1.5) > 0) {
					induce(PC);
					r.push(`<span class="noteworthy">突然涌出的一股液体让这个念头变得更加真实……</span>`);
				}
			} else if (WombBirthReady(PC, PC.pregData.normalBirth) > 0) {
				healthDamage(PC, 10);
				r.push(`既然你已经过了预产期——你的身体对此心知肚明——这些药物开始<span class="health dec">对你的健康产生负面影响。</span>`);
			} else if (WombBirthReady(PC, PC.pregData.normalBirth * .90) > 0) {
				r.push(`你离预产期越来越近了，所以也许是时候停药，然后打个比方说，“拔开瓶塞”了。`);
			}
		}
	}

	function aphrodisiacEffects() {
		r.push(`你每天早上服用一剂奴隶级催情药，以增强你在一天寻欢作乐中感受到的整体快感。`);
		if (PC.energy <= 95) {
			r.push(`你发现自己<span class="libido inc">比以往任何时候都更用力地进行性交，而得到的回报也比你能想象的更强烈。</span>`);
			PC.energy += 3;
		} else {
			r.push(`虽然你随时准备在短时间内行动，但你甚至在服药之前就已经准备好了。然而，你高潮的强度增加，使这一切仍然值得。`);
		}
		PC.chem += 0.5;
	}

	function drugExpiry() {
		switch (PC.drugs) {
			case Drug.GROWTHSTIM:
				if (!canImproveHeight(PC)) {
					r.push(`你的身体已经远远超出自然极限，而随着兴奋剂近期效果减弱，它们也达到极限是合情合理的。<span class="noteworthy">你停止使用它们。</span>`);
					PC.height = Math.clamp(PC.height, 0, Math.min(maxHeight(PC) + PC.heightImplant * 10, 274));
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.HYPERBREAST:
				if (PC.boobs >= 50000) {
					r.push(`你的乳房现在巨大无比，进一步的 HA-HGH 治疗基本不会有明显效果。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.GROW_BREAST:
				if (PC.boobs >= 50000) {
					r.push(`你的乳房现在如此巨大，以至于透皮贴片已无法有效地将药物扩散进去。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWBREAST:
			case Drug.INTENSIVEBREAST:
				if (PC.boobs >= 50000) {
					r.push(`你的乳房现在巨大无比，进一步的 A-HGH 治疗基本不会有明显效果。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.HYPERBUTT:
				if (PC.butt >= 20) {
					r.push(`你已经把屁股扩张到怪异的巨大尺寸，HA-HGH 治疗已无法让它继续增长。<span class="noteworthy">你停止使用它们。</span>`);
					PC.butt = Math.clamp(PC.butt, 0, 20);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.GROW_BUTT:
				if (PC.butt >= 20) {
					r.push(`你已经把屁股扩张到怪异的巨大尺寸，贴片已无法有效地将药物扩散进去。<span class="noteworthy">你停止使用它们。</span>`);
					PC.butt = Math.clamp(PC.butt, 0, 20);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWBUTT:
			case Drug.INTENSIVEBUTT:
				if (PC.butt >= 10) {
					r.push(`你的屁股现在大得惊人，进一步的 A-HGH 治疗基本上不会有明显效果。<span class="noteworthy">你停止使用它们。</span>`);
					PC.butt = Math.clamp(PC.butt, 0, 20);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.GROW_LIP:
				if ((PC.lips >= 100) || (PC.lips > 85 && V.seeExtreme !== 1)) {
					r.push(`你的嘴唇现在大得惊人，药贴已经无法有效地将药物渗透进去了。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
					PC.lips = Math.clamp(PC.lips, 0, 100);
				}
				break;
			case Drug.GROWLIP:
				if ((PC.lips > 95) || (PC.lips > 85 && V.seeExtreme !== 1)) {
					r.push(`你的嘴唇现在大得惊人，进一步的 A-HGH 治疗基本不会有明显效果。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.HYPERPENIS:
				if (PC.dick >= 30) {
					r.push(`你的阴茎如此巨大，任何进一步的增长都微乎其微。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else if (PC.clit >= 5) {
					r.push(`你的阴蒂太大了，以至于药物增强的效果几乎不再明显。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.GROW_PENIS:
			case ConsumerDrug.GROW_CLIT:
				if (PC.dick >= 30) {
					r.push(`你的阴茎如此巨大，以至于这些补丁已经无法将其扩散到足够程度以继续生长。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else if (PC.clit >= 5) {
					r.push(`你的阴蒂如此巨大，以至于这些补丁已经几乎没有效果了。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWPENIS:
			case Drug.INTENSIVEPENIS:
			case Drug.GROWCLIT:
			case Drug.INTENSIVECLIT:
				if (PC.dick >= 10) {
					r.push(`你的阴茎如此巨大，任何进一步的增长都微乎其微。<span class="noteworthy">你停止使用它们。</span>`);
					PC.dick = Math.clamp(PC.dick, 0, 10);
					PC.drugs = Drug.NONE;
				} else if (PC.clit >= 5) {
					r.push(`你的阴蒂如此巨大，任何进一步的增长都微乎其微。<span class="noteworthy">你停止使用它们。</span>`);
					PC.clit = /** @type {FC.GenePoolRecord["clit"]} */  (Math.clamp(PC.clit, 0, 5));
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.HYPERTESTICLE:
				if (PC.balls >= 125) {
					r.push(`你的睾丸现在变得如此巨大，任何进一步的增长都将微乎其微。然而，继续服用药物仍会刺激精液的过度产生。`);
				}
				break;
			case ConsumerDrug.GROW_TESTICLE:
				if (PC.balls >= 125) {
					r.push(`你的睾丸已经膨胀到骇人的尺寸，贴片再也无法以继续生长所需的程度将药物渗入其中。<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.GROWTESTICLE:
			case Drug.INTENSIVETESTICLE:
				if (PC.balls >= 10) {
					r.push(`你的睾丸现在变得如此巨大，任何进一步的增长都将微乎其微。然而，继续服用药物仍会刺激精液的产生。`);
				}
				break;
			case Drug.PSYCHOSTIM:
				if (!canImproveIntelligence(PC)) {
					r.push(`你的心智已被任何简单方法所能达到的程度磨砺得敏锐。<span class="noteworthy">你停止饮用它。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.ANTIAGE:
				if (PC.visualAge <= 18) {
					r.push(`这些乳霜已经完全发挥了作用，对你几乎不再有任何进一步的效果。也许几年后你会重新开始疗程，但眼下，<span class="noteworthy">你停止使用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.APPETITESUPP:
				if (PC.weight <= -95) {
					r.push(`你已经瘦了太多，再瘦下去会危及生命；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.ATROPHYPENIS:
				if (PC.dick === 1) {
					r.push(`你的阴茎现在如此微小，以至于药物无法进一步减少任何东西；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.REDUCE_PENIS:
				if (PC.dick === 1) {
					r.push(`你的阴茎现在如此微小，以至于药物无法进一步减少任何东西；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else if (PC.vagina >= 0 && PC.clit === 0) {
					r.push(`你的阴蒂现在如此微小，以至于药物无法进一步减少任何东西；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.REDUCE_TESTICLE:
			case Drug.ATROPHYTESTICLE:
				if (PC.balls === 1) {
					r.push(`你的睾丸现在小得无足轻重，药物不会再有任何效果；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.ATROPHYCLIT:
				if (PC.clit === 0) {
					r.push(`你的阴蒂现在恢复了正常大小，无法再变小；<span class="noteworthy">你停止了接受他们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.ATROPHYLABIA:
				if (PC.labia === 0) {
					r.push(`你的阴唇现在已经恢复到更正常的尺寸，无法再真正变小；<span class="noteworthy">你停止服用萎缩剂。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.REDUCE_LIP:
			case Drug.ATROPHYLIP:
				if (lipSize === 0) {
					r.push(`你的${PC.lipsImplant > 0 ? "natural " : ""}嘴唇现在已经薄得再用药物也无法进一步缩小；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.REDUCE_BREAST:
				if (boobSize <= 100) {
					r.push(`你现在平坦得连药物都能移动的乳腺组织都没有了；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.REDISTBREAST:
				if (boobSize <= 100) {
					r.push(`你现在平坦得连药物都能移动的乳腺组织都没有了；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else if (PC.weight >= 200) {
					r.push(`你已变得极其肥胖，再胖下去就会危及健康；<span class="noteworthy">你急忙停止服药。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.REDUCE_BUTT:
				if (buttSize <= 0) {
					r.push(`你的屁股现在已经扁到药物不会再对你产生任何效果；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case Drug.REDISTBUTT:
				if (buttSize <= 0) {
					r.push(`你的屁股现在已经扁到药物不会再对你产生任何效果；<span class="noteworthy">你停止服用它们。</span>`);
					PC.drugs = Drug.NONE;
				} else if (PC.weight >= 200) {
					r.push(`你已变得极其肥胖，再胖下去就会危及健康；<span class="noteworthy">你急忙停止服药。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
			case ConsumerDrug.GROW_HIP:
				if (PC.hips > -2) {
					r.push(`你的身体变得更适合分娩；<span class="noteworthy">你停止服用激素。</span>`);
					PC.drugs = Drug.NONE;
				} else if (PC.preg <= 0) {
					r.push(`你不再怀孕，也不需要更宽的臀部；<span class="noteworthy">你停止服用激素。</span>`);
					PC.drugs = Drug.NONE;
				}
				break;
		}
		if (PC.pregControl !== "none" && PC.pregKnown === 0) {
			r.push(`你不再怀孕了；<span class="noteworthy">你不再费心使用抑制分娩的药物了。</span>`);
			PC.pregControl = "none";
		}
	}
};
