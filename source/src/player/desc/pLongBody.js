App.Desc.Player.body = function(PC = V.PC) {
	const r = [];

	const averageHeight = Height.mean(PC);

	r.push(
		age(),
		height(),
		`and`,
		weight(),
		muscles(),
		overweight(),
		raceChange(),
		shoulders(),
		limbs(),
		heightImplant()
	);

	return r.join(" ");

	function age() {
		const r = [];
		let ageDifference = '';

		if (PC.actualAge >= 65) {
			if (PC.visualAge > PC.actualAge) {
				ageDifference = `你已采取措施<span class="lime">让 ${PC.visualAge} 显得更年长，</span> 不过也许是时候撤销了。`;
			} else if (PC.visualAge < PC.actualAge) {
				ageDifference = `你已采取措施，<span class="lime">让自己看起来像个更年轻的${PC.visualAge}。</span>但愿你的身体也同意你的外表。`;
			}
			r.push(`你<span class="orange">${PC.actualAge}</span>，而且确实感受明显。`, ageDifference);
		} else if (PC.actualAge >= 50) {
			if (PC.visualAge > PC.actualAge) {
				ageDifference = `你已采取措施，让自己<span class="lime">看起来像个更年长的${PC.visualAge}。</span>`;
			} else if (PC.visualAge < PC.actualAge) {
				ageDifference = `你已采取措施，让自己<span class="lime">看起来像个更年轻的${PC.visualAge}。</span>`;
			}
			r.push(`你是 <span class="orange">${PC.actualAge}</span>，而且开始感觉到了。`, ageDifference);
		} else if (PC.actualAge >= 35) {
			if (PC.visualAge > PC.actualAge) {
				ageDifference = `你已采取措施，<span class="lime">让自己看起来像个更年长的${PC.visualAge}</span>，并借此赢得随之而来的尊重。`;
			} else if (PC.visualAge < PC.actualAge) {
				ageDifference = `你采取措施<span class="lime">让自己看起来是更年轻的${PC.visualAge}，</span>重获青春。`;
			}
			r.push(`你<span class="orange">${PC.actualAge}</span>且强壮。`, ageDifference);
		} else if (PC.actualAge >= 18) {
			if (PC.visualAge > PC.actualAge) {
				ageDifference = `你已采取措施，<span class="lime">让自己看起来像个更年长的${PC.visualAge}</span>，并借此赢得随之而来的尊重。`;
			} else if (PC.visualAge < PC.actualAge) {
				ageDifference = `你已经采取了措施来<span class="lime">看起来更年轻${PC.visualAge},</span> ${PC.visualAge < V.minimumSlaveAge ? "even though society may find your looks uncomfortable" : "因为保持青春永远不嫌早"}。`;
			}
			r.push(`你<span class="orange">${PC.actualAge}</span>，而且精力充沛。`, ageDifference);
		} else if (PC.actualAge >= V.minimumSlaveAge) {
			if (PC.visualAge > PC.actualAge) {
				ageDifference = `你已经采取措施，<span class="lime">让自己看起来像更年长的 ${PC.visualAge}，</span>不过鉴于你的体型，效果有限。`;
			} else if (PC.visualAge < PC.actualAge) {
				ageDifference = `你已经采取了措施来<span class="lime">看起来更年轻${PC.visualAge},</span> ${PC.visualAge < V.minimumSlaveAge ? "尽管社会可能觉得你的外貌令人不适" : "因为保持青春永远不嫌早"}。`;
			}
			r.push(`你<span class="orange">${PC.actualAge}</span>，而且精力充沛。`, ageDifference);
		} else {
			if (PC.visualAge > PC.actualAge) {
				ageDifference = `你已经采取了措施来<span class="lime">看起来更年长${PC.visualAge},</span> ${PC.visualAge >= V.minimumSlaveAge ? "which may be upsetting to potential partners when they discover how old you are" : "不过考虑到你的体格，它能起的作用也有限"}。`;
			} else if (PC.visualAge < PC.actualAge) {
				ageDifference = `你已采取措施<span class="lime">让自己看起来更年轻的${PC.visualAge}，</span>这很可能会让任何你可能找的伴侣感到不安。`;
			}
			r.push(`你是 <span class="orange">${PC.actualAge}</span>，精力充沛，尽管按社会标准仍属未成年。`, ageDifference);
		}
		if (V.playerAging) {
			r.push(`你的生日是 ${PC.birthWeek === 51 ? `next week` : `in ${num(52 - PC.birthWeek)} weeks`}.`);
		}
		return r.join(" ");
	}

	function height() {
		const r = [];
		const age = PC.physicalAge < 16 ? ` for your age` : ``;

		r.push(`你是`);
		if (PC.height <= (averageHeight + 5) && PC.height >= (averageHeight - 5)) {
			r.push(`中等身高的${age}`);
		} else if (PC.height < (averageHeight - 15)) {
			r.push(`petite${age}`);
		} else if (PC.height < (averageHeight - 5)) {
			r.push(`short${age}`);
		} else if (PC.height > (averageHeight + 15)) {
			r.push(`very tall${age}`);
		} else if (PC.height > (averageHeight + 5)) {
			r.push(`tall${age}`);
		}
		if (V.showHeightCMs === 1) {
			r.push(`在 ${heightToEitherUnit(PC.height)} 处，`);
		}
		if ((PC.natural.height > PC.height + 3) && (V.geneticMappingUpgrade === 1 || V.cheatMode !== 0) && V.showPotentialSizes === 1) {
			const showHeight = (V.showHeightCMs === 1) ? `另一个 ${heightToEitherUnit(PC.natural.height - PC.height)}` : "taller";
			r.push(`但预计将增长${showHeight}，`);
		}
		return r.join(" ");
	}

	function weight() {
		const r = [];

		if (PC.weight > 190) {
			r.push(`<span class="red">极度肥胖。</span>`);
		} else if (PC.weight > 160) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`体态丰腴迷人，不过可能有点过头了。`);
			} else {
				r.push(`<span class="red">have let yourself go; 你太超重了。</span>`);
			}
		} else if (PC.weight > 130) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`覆盖着厚厚几层触感舒适的柔软皮肉。`);
			} else {
				r.push(`very fat.`);
			}
		} else if (PC.weight > 95) {
			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				r.push(`覆盖着一层触感舒适的柔软皮肉。`);
			} else if (PC.hips > 1) {
				r.push(`曲线极其分明，只是略偏重，因为多余的脂肪都堆在臀部上。`);
			} else {
				r.push(`承负着许多额外的重量。`);
			}
		} else if (PC.weight > 30) {
			if (PC.hips > 1) {
				r.push(`相当有曲线，考虑到你的脂肪堆积在臀部的方式。`);
			} else {
				r.push(`rather chubby.`);
			}
		} else if (PC.weight > 10) {
			r.push(`腰部有点柔软。`);
		} else if (PC.weight >= -10) {
			r.push(`a healthy weight.`);
		} else if (PC.weight >= -30) {
			r.push(`pleasingly thin.`);
		} else if (PC.weight >= -95) {
			if (PC.hips > 1) {
				r.push(`非常瘦削，不过你宽大的臀部让你有一道非常诱人的大腿间隙。`);
			} else if (PC.hips < -1) {
				r.push(`非常瘦，但你匀称的臀部让你拥有模特般的身材。`);
			} else {
				r.push(`rail thin.`);
			}
		} else {
			r.push(`<span class="red">体重过低，情况危险。</span>`);
		}

		return r.join(" ");
	}

	function muscles() {
		const r = [];

		if (PC.muscles > 95) {
			if (PC.weight > 95) {
				r.push(`在那层脂肪之下，你<span class="pink">极其肌肉发达，</span>尽管乍看之下很难看出来。`);
			} else {
				r.push(`你 <span class="pink">极其健壮</span>，胸肌分明，臀部有力，斜方肌巨大。`);
			}
		} else if (PC.muscles > 50) {
			if (PC.weight > 95) {
				r.push(`在那层脂肪之下，你<span class="pink">其实相当肌肉发达，</span>不过很难看出来。`);
			} else {
				r.push(`你 <span class="pink">相当健壮</span>，腹肌线条分明，肩膀强壮，背阔肌清晰。`);
			}
		} else if (PC.muscles > 30) {
			if (PC.weight > 95) {
				r.push(`在那层脂肪之下，你<span class="pink">体格健壮，</span>有着强壮的肌肉。`);
			} else {
				r.push(`你<span class="pink">体格健美，</span>腹肌分明，肌肉结实且线条优美。`);
			}
		} else if (PC.muscles > 5) {
			if (PC.weight > 30) {
				r.push(`在那层脂肪之下，你<span class="pink">体格健壮，</span>有着紧实的肌肉。`);
			} else {
				r.push(`你<span class="pink">体格紧实，</span>肌肉轮廓隐约可见。`);
			}
		} else if (PC.muscles > -6) {
			r.push(`你缺乏明显的肌肉线条，所以稍微增肌可能是个好主意。`);
		} else if (PC.muscles > -31) {
			r.push(`你<span class="red">相当虚弱，</span>几乎没什么肌肉；考虑到你的职业，这很危险。`);
		} else if (PC.muscles > -96) {
			r.push(`你 <span class="red">非常虚弱</span>，连日常事务都难以应付；鉴于你的职业，这是严重风险。`);
		} else {
			r.push(`你<span class="red">身体虚弱</span>，连抬起东西都很困难，包括你自己。`);
		}
		if (PC.muscles > 95 && PC.height <= (averageHeight + 10)) {
			r.push(`你的身体有点太小，难以承受如此可观的增长，这限制了你的灵活性。`);
		}

		return r.join(" ");
	}

	function overweight() {
		const r = [];

		if (tooFatSlave(PC)) {
			r.push(`你已经变得如此庞大，再也无法支撑自己的体重，只能卧床不起。`);
		} else if ((PC.weight > (170 + (PC.muscles / 5)) && PC.physicalAge >= 18) ||
			(PC.weight > (110 + (PC.muscles / 20)) && PC.physicalAge <= 3) ||
			(PC.weight > (140 + (PC.muscles / 15)) && PC.physicalAge <= 12) ||
			(PC.weight > (165 + (PC.muscles / 10)) && PC.physicalAge < 18)) {
			r.push(`你胖得连走动都很困难。`);
			if (canWalk(PC)) {
				if (PC.muscles > 95) {
					r.push(`不过，你体格如此强壮，虽然光是站在这里就气喘吁吁，但只要努力还是能做到的。`);
				} else if (PC.muscles > 30) {
					r.push(`你有力气站起来，但考虑到你现在正靠着一把椅子来分担一些重量，这种情况可能维持不了多久。`);
				} else {
					r.push(`重新站起来需要付出很大代价，所以如果可能的话，你会尽量避免那样。`);
				}
			}
		} else if (PC.weight >= 130 || (PC.weight >= 95 + ((PC.physicalAge - 9) * 5))) {
			r.push(`你已经胖到发现自己不再能做以前能做的所有事，连小动作都要比本该花的力气更费力。`);
		}
		return r.join(" ");
	}

	function shoulders() {
		const r = [];
		const pubertyAge = Math.min(PC.pubertyAgeXX, PC.pubertyAgeXY);

		if (PC.shoulders < -1) {
			r.push(`你的肩膀和胸部非常窄小，显得很女性化。`);
		} else if (PC.shoulders < 0) {
			r.push(`你的胸部和肩膀窄小，让你看起来有女性化的外表。`);
		} else if (PC.shoulders > 1) {
			r.push(`你有宽阔、结实的肩膀。`);
		} else if (PC.shoulders > 0) {
			r.push(`你的肩膀相当宽阔，让你显得很有男子气概。`);
		}
		if (PC.shouldersImplant > 0) {
			r.push(`它们天生并非这个宽度，因为你接受了扩宽手术。`);
		} else if (PC.shouldersImplant < 0) {
			r.push(`它们天生并非这个宽度，因为你接受了缩小手术。`);
		}
		if (PC.underArmHStyle === "hairless" || PC.physicalAge < pubertyAge - 2) {
			r.push(`你的腋下完全光滑，天生无毛。`);
		} else if (PC.underArmHStyle === "bald") {
			r.push(`奇怪的是，你的腋下变得光秃秃的，不再长毛了。`);
		} else if (PC.physicalAge < pubertyAge - 1) {
			r.push(`几缕 ${PC.underArmHColor} 细发点缀着你的腋下。`);
		} else if (PC.physicalAge < pubertyAge) {
			r.push(`随着青春期临近，你的腋下长出了一小撮 ${PC.underArmHColor} 毛发。`);
		} else if (PC.underArmHStyle === "shaved") {
			r.push(`你保持着腋下剃毛，但已经开始长出淡淡的${PC.underArmHColor}胡茬。`);
		} else if (PC.underArmHStyle === "neat") {
			r.push(`你把自己的腋毛修剪得整整齐齐`);
			if (!hasBothArms(PC)) {
				r.push(`since`);
				if (hasAnyArms(PC)) {
					r.push(`at least half`);
				} else {
					r.push(`it`);
				}
				r.push(`总是完全暴露在视线之中。`);
			} else {
				r.push(`除非你想让它可见，否则不要显露出来。`);
			}
		} else if (PC.underArmHStyle === "bushy") {
			r.push(`你让自己的${PC.underArmHColor}腋下毛发自由生长了，`);
			if (!hasAnyArms(PC)) {
				r.push(`在你手臂原本所在的位置下方形成两丛浓密的毛发。`);
			} else {
				r.push(`从你的下方探出，清晰可见`);
				if (hasBothArms(PC)) {
					r.push(`arms`);
				} else {
					r.push(`arm`);
				}
				r.push(`如果你仔细观察。`);
			}
		}

		return r.join(" ");
	}

	function raceChange() {
		const r = [];

		if (PC.race !== PC.origRace) {
			r.push(`在训练有素的人眼中，仍能辨认出你的${PC.origRace}特征，但大体而言，整容手术已经完全掩盖了你的原始种族。`);
		}

		return r.join(" ");
	}

	// move this stuff?
	function limbs() {
		const r = [];

		if (hasAnyProstheticLimbs(PC) || !hasBothArms(PC) || !hasBothLegs(PC)) {
			if (!hasBothArms(PC)) {
				if (!hasAnyArms(PC)) {
					r.push(`你没有手臂。<span class="red">这是一个必须立刻解决的问题。</span> 这样可没法管理一座巨构城市。`);
				} else if (hasAnyProstheticArms(PC)) {
					r.push(`你只有一条${!PC.arm.right ? "left" : "right"}手臂，而且还是假肢。总比没有强。`);
					// expand this
				} else {
					r.push(`你只有你的${!PC.arm.right ? "left" : "right"}手臂。这不足以阻止你，但确实不方便。`);
				}
			} else if (hasAnyProstheticArms(PC)) {
				if (hasBothProstheticArms(PC)) {
					r.push(`你的双臂都是义肢。`);
					// expand this
				} else {
					r.push(`你的${getLeftArmID(PC) > 1 ? "left" : "right"}手臂是假肢。`);
					// expand this
				}
			}
			if (!hasBothLegs(PC)) {
				if (!hasAnyLegs(PC)) {
					r.push(`你没有腿。这不是世界末日，但确实限制了你能做的事情。`);
				} else if (hasAnyProstheticLegs(PC)) {
					r.push(`你只有一条${!PC.leg.right ? "left" : "right"}腿，而且还是假肢。你选择只保留一条腿的原因只属于你自己。`);
					// expand this
				} else {
					r.push(`你只有你的${!PC.leg.right ? "left" : "right"}腿。它单独起不了多大作用，但你只能将就着用手头有的东西。`);
				}
			} else if (hasAnyProstheticLegs(PC)) {
				if (hasBothProstheticLegs(PC)) {
					r.push(`你的双腿都是义肢。`);
					// expand this
				} else {
					r.push(`你的${getLeftLegID(PC) > 1 ? "left" : "right"}腿是假肢。`);
					// expand this
				}
			}
		}
		return r.join(" ");
	}

	function heightImplant() {
		const r = [];

		if (hasAnyLimbs(PC)) {
			if (PC.heightImplant > 1) {
				r.push(`你四肢的比例不对；考虑到你所接受的人工延长，这倒也在意料之中。`);
			} else if (PC.heightImplant > 0) {
				r.push(`你的四肢比例似乎不对劲，因为你曾人为将其加长。`);
			} else if (PC.heightImplant < -1) {
				r.push(`你四肢的比例不对；考虑到你所接受的人工缩短，这倒也在意料之中。`);
			} else if (PC.heightImplant < 0) {
				r.push(`你的四肢比例似乎不对劲，因为你曾人为将其缩短。`);
			}
		}

		return r.join(" ");
	}
};
