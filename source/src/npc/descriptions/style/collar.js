/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.Desc.collar = function(slave) {
	const r = [];
	let daddy;
	const pregCollar = either(1, 2, 3);
	const fertilityUnknown = !fertKnown(slave);
	const {
		he, him, his, He
	} = getPronouns(slave);
	switch (slave.collar) {
		case "uncomfortable leather":
			r.push(`${He}戴着一个不舒服的皮革项圈，前面有一个有用的钢环。`);
			break;
		case "preg biometrics":
			if (slave.pregKnown === 1 && specificCharacterID(slave.pregSource)) {
				daddy = findFather(slave.pregSource);
				if (!daddy) {
					const missingFatherID = slave.womb[0].fatherID;
					daddy = V.missingTable[missingFatherID];
				}
				daddy = daddy?.slaveName;
			}
			r.push(`${He}戴着一个带有数字显示屏的沉重金属项圈；它目前显示：`);
			if (!isMenstruating(slave) && ((slave.preg > 0 && slave.pregKnown === 0) || (V.menstruation && V.menstruationKnown === 1 && slave.fertKnown && slave.fertLate < 0))) {
				r.push(`"我可能怀上了！摸摸我的肚子求个好运！"`);
			} else {
				if (pregCollar === 1) {
					if (slave.pregWeek < 0) {
						r.push(`"I'm a mommy now!"`);
					} else if (slave.pregKnown === 1) {
						if (slave.pregType === 1) {
							r.push(`"${num(1)} baby`);
						} else {
							r.push(`"${num(slave.pregType)}宝宝们`);
						}
						r.push(`on board!"`);
					} else if (slave.vagina < 0 && slave.mpreg < 1) {
						r.push(`"Womb not detected!"`);
					} else if (V.menstruation && !fertKnown(slave) && (slave.ovaries > 0 || slave.mpreg > 0) && slave.pubertyXX === 1 && slave.physicalAge <= V.fertilityAge) {
						r.push(`"我还不到能怀孕的年纪！"`);
					} else if (isFertile(slave, fertilityUnknown)) {
						r.push(`"Knock me up!"`);
					} else if ((slave.ovaries > 0 || slave.mpreg > 0) && slave.pubertyXX === 0 && slave.physicalAge < V.fertilityAge) {
						r.push(`"我还不到能怀孕的年纪！"`);
					} else if (V.menstruation === 1 && slave.fertPeak > 0 && isFertile(slave, true)) {
						r.push(`"我现在不是排卵期！"`);
					} else {
						r.push(`"I'm infertile!"`);
					}
				} else if (pregCollar === 2) {
					if (slave.vagina < 0 && slave.mpreg < 1) {
						r.push(`"I have no womb!"`);
					} else if (slave.pregWeek < 0) {
						r.push(`"${num(slave.pregWeek * -1)}`);
						if (slave.pregWeek === -1) {
							r.push(`week`);
						} else {
							r.push(`weeks`);
						}
						r.push(`直到我能再次怀上孕！"`);
					} else if (slave.pregKnown === 1) {
						if (slave.broodmother === 2) {
							if (slave.preg >= 36) {
								r.push(`“你读到这句话时，我的头已经露出来了！”`);
							} else {
								r.push(`"${37 - Math.ceil(slave.preg)} ${37 - Math.ceil(slave.preg) > 1 ? `weeks` : `week`} till the floodgates open!"`);
							}
						} else if (slave.broodmother === 1) {
							if (slave.preg >= 36) {
								r.push(`“我这周就要生了！”`);
							} else {
								r.push(`"${37 - Math.ceil(slave.preg)} ${37 - Math.ceil(slave.preg) > 1 ? `weeks` : `week`} till the birthing begins!"`);
							}
						} else if (slave.preg > 40) {
							r.push(`我 ${Math.ceil(slave.preg) - 40} ${Math.ceil(slave.preg) - 40 > 1 ? `weeks` : `week`} overdue!"`);
						} else if (slave.preg > 39) {
							r.push(`"我这周就到预产期了！"`);
						} else {
							r.push(`"${40 - Math.ceil(slave.preg)} ${40 - Math.ceil(slave.preg) > 1 ? `weeks` : `week`} till I pop!"`);
						}
					} else if (V.menstruation && V.menstruationKnown > 0 && (slave.ovaries > 0 || slave.mpreg > 0) && slave.pubertyXX === 1 && slave.physicalAge <= V.fertilityAge && !slave.fertKnown) {
						r.push(`"你能帮我永远不来月经吗？"`);
					} else if (isFertile(slave, fertilityUnknown)) {
						r.push(`“我的子宫需要被填满！”`);
					} else if (V.menstruation === 1 && slave.fertPeak > 0 && (V.menstruationKnown === 0 || slave.fertKnown)) {
						r.push(`"我下一个危险期在${num(slave.fertPeak)}周${slave.fertPeak > 1 ? 's' : ''}后！"`);
					} else if ((slave.ovaries > 0 || slave.mpreg > 0) && slave.pubertyXX === 0) {
						r.push(`“我应该能生育`);
						if (slave.pubertyAgeXX - slave.physicalAge > 2) {
							r.push(`大约 ${Math.round(slave.pubertyAgeXX - slave.physicalAge)} 年后！"`);
						} else if (slave.pubertyAgeXX - slave.physicalAge > 1) {
							r.push(`next year!"`);
						} else {
							r.push(`大约${Math.ceil((slave.pubertyAgeXX * 52 - (slave.physicalAge * 52 + slave.birthWeek)))}周后！"`);
						}
					} else {
						r.push(`“我现在不能怀孕！”`);
					}
				} else {
					if (slave.vagina < 0 && slave.mpreg < 1) {
						r.push(`"I need a womb!"`);
					} else if (slave.pregWeek < 0) {
						r.push(`"我迫不及待想让肚子再次孕育生命了！"`);
					} else if (slave.pregKnown === 1) {
						if (slave.pregSource === SID.PC) {
							r.push(`“子宫已被我的${getWrittenTitle(slave)}占有！”`);
						} else if (slave.pregSource === SID.GENERIC || slave.pregSource === SID.CITIZEN || slave.pregSource === SID.CLIENT) {
							r.push(`“通过到处乱搞生下的孩子！”`);
						} else if (slave.pregSource === SID.LAB) {
							r.push(`"我的宝宝是用科学造出来的！"`);
						} else if (slave.pregSource === SID.FUTA) {
							r.push(`"扶她姐妹，现在买一送一！"`);
						} else {
							r.push(`"子宫已被 ${daddy} 占据！"`);
						}
					} else if (V.menstruation && !fertKnown(slave) && (slave.ovaries > 0 || slave.mpreg > 0) && slave.pubertyXX === 1 && slave.physicalAge <= V.fertilityAge) {
						r.push(`“我还太小，不能怀孕！”`);
					} else if (isFertile(slave, fertilityUnknown)) {
						r.push(`“今天让我怀上孩子吧！”`);
					} else if ((slave.ovaries > 0 || slave.mpreg > 0) && slave.pubertyXX === 0 && slave.physicalAge < V.fertilityAge) {
						r.push(`“我还太小，不能怀孕！”`);
					} else if (V.menstruation === 1 && slave.fertPeak > 0 && isFertile(slave, true)) {
						r.push(`"这周是安全期！"`);
					} else {
						r.push(`"下次再试着让我怀孕吧！"`);
					}
				}
			}
			break;
		case "silk ribbon":
			r.push(`${He} 的脖子上系着一条紧身丝带，衬着 ${his} 的脖颈；显得格外优雅。`);
			break;
		case "tight steel":
			r.push(`${He}戴着一个紧致的钢项圈，${he}无法摆脱那束缚的金属触感。`);
			break;
		case "shock punishment":
			r.push(`${He} 正戴着一个实用主义的项圈，项圈上有一个惩罚装置，位于 ${his} 的喉咙处，用于施加痛苦的电击。`);
			break;
		case "neck corset":
			r.push(`${He}戴着合身的皮革颈束具，它勒紧${his}的呼吸，并使${his}的头僵直地保持直立。`);
			break;
		case "stylish leather":
			r.push(`${He} 戴着一个前扣式时尚皮项圈，这是表现良好的奴隶的经典配饰。`);
			break;
		case "satin choker":
			r.push(`${He}戴着一条钢制加固的黑色缎面颈圈，既优雅又实用。`);
			break;
		case "heavy gold":
			r.push(`${He} 戴着一条沉重的金项圈，是极为招摇的炫耀。`);
			break;
		case "pretty jewelry":
			r.push(`${He}戴着一个漂亮的奴隶项圈，几乎可以误认为是首饰。`);
			break;
		case "bell collar":
			r.push(`${He}戴着一条舒适的皮质项圈，${his}喉咙处挂着一个小黄铜铃铛。`);
			break;
		case "leather with cowbell":
			r.push(`${He}戴着一条舒适的皮质项圈，${his}喉咙处挂着一个小钢制牛铃。`);
			break;
		case "bowtie":
			r.push(`${He} 戴着白色正装衬衫的领子，还系着黑色领结，不过这些遮住了一副实际上完全适合用来束缚的项圈。`);
			break;
		case "neck tie":
			r.push(`${He}戴着一条领带，不过它遮住了一个实际上非常适合用于束缚的项圈。`);
			break;
		case "ancient Egyptian":
			r.push(`${He} 戴着一条美丽的金色 wesekh 宽项圈，它从 ${his} 的颈部延伸到双肩，并垂落在 ${his} 的胸前。`);
			break;
		case "cruel retirement counter":
		case "nice retirement counter":
			r.push(`${He} is wearing a`);
			if (slave.collar === "cruel retirement counter") {
				r.push(`heavy metal collar`);
			} else {
				r.push(`不错的项圈，几乎像条项链，`);
			}
			r.push(`带有一块小型数字显示屏，显示着`);
			if (slave.indenture > -1) {
				r.push(`${slave.indenture}，${his}契约剩余的周数。`);
			} else if (V.policies.retirement.sex > 0) {
				r.push(`${V.policies.retirement.sex - (slave.counter.oral + slave.counter.anal + slave.counter.vaginal + slave.counter.penetrative + slave.counter.mammary)}，为了 ${him} 和 ${his} 之间自由的阴茎数量。`);
			} else if (V.policies.retirement.milk > 0) {
				r.push(`${V.policies.retirement.milk - slave.counter.milk}，为了${he}还需产出的奶量。`);
			} else if (V.policies.retirement.cum > 0) {
				r.push(`${V.policies.retirement.cum - slave.counter.cum}，关于${he}尚未给予的精液量。`);
			} else if (V.policies.retirement.births > 0) {
				r.push(`${V.policies.retirement.births - slave.counter.births}，为了${him}距离自由还剩的怀孕次数。`);
			} else if (V.policies.retirement.kills > 0) {
				r.push(`${V.policies.retirement.kills - slave.counter.pitKills}，为了${him}距离自由还剩的生命数。`);
			} else if (V.policies.retirement.income > 0) {
				r.push(`${cashFormat(V.policies.retirement.income - slave.lifetimeCashIncome + slave.lifetimeCashExpenses)}，用于${he}为赎买${his}自由仍需赚取的金额。`);
			} else if (V.policies.retirement.physicalAgePolicy === 0) {
				r.push(`${(52 * (V.retirementAge - (slave.actualAge + 1))) + (52 - slave.birthWeek)}，${him} 未来还要遭受的性奴役周数。`);
			} else {
				r.push(`${(52 * (V.retirementAge - (slave.physicalAge + 1))) + (52 - slave.birthWeek)}，${him} 未来还要遭受的性奴役周数。`);
			}
			break;
		case "dog collar":
			r.push(`${He}戴着狗项圈，上面挂着一个小牌子，刻着${his}的名字。`);
			break;
		case "dog collar and a leash":
			r.push(`${He} 穿着一条狗项圈，上面挂着一个刻有 ${his} 姓名的小牌，一条松散的狗链连接着它并垂下。`);
			break;
	}

	return r.join(" ");
};
