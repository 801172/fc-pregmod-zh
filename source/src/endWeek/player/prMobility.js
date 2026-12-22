// cSpell:ignore RCGmod

App.EndWeek.Player.mobility = function(PC = V.PC) {
	const r = [];

	const immobilities = [];
	const noWalking = [];

	const {hisP, girlP} = getPronouns(PC).appendSuffix("P");

	mobility();
	muscularAtrophy();
	bodyAccessibility();
	hugeBreasts();
	boobAccessibility();
	hugeBelly();
	bellyAccessibility();
	hugeDick();
	dickAccessibility();
	hugeBalls();
	ballsAccessibility();
	hugeHips();
	hugeButt();
	buttAccessibility();
	hindrance();

	return r.join(" ");

	function mobility() {
		if (PC.weight >= 300) {
			immobilities.push("肥胖的身躯");
		}
		if (PC.belly >= 1100000) {
			immobilities.push("belly");
		}
		if (PC.boobs >= 1500000) {
			immobilities.push("breasts");
		}
		if (PC.balls >= 160) {
			immobilities.push("balls");
		}
		if (immobilities.length > 0) {
			r.push(`你已被<span class="immobile">完全无法动弹</span>，因为你的尺寸和重量`);
			r.push(toSentence(immobilities));
			r.push(r.pop() + `, 让你卡在床上动弹不得。除非动用工业级设备，否则根本没法把你抬起来，而要把那种东西弄进顶层公寓的后勤难度也摆明了：在把这一切都解决掉之前，你哪儿也去不了。`);
		}
		if (tooFatSlave(PC) && !immobilities.includes("fat body")) {
			noWalking.push("肥胖的身躯");
		}
		if (tooBigBreasts(PC) && !immobilities.includes("breasts")) {
			noWalking.push("breasts");
		}
		if (tooBigBelly(PC) && !immobilities.includes("belly")) {
			noWalking.push("belly");
		}
		if (tooBigButt(PC) && !immobilities.includes("butt")) {
			noWalking.push("butt");
		}
		if (tooBigDick(PC) && !immobilities.includes("dick")) {
			noWalking.push("dick");
		}
		if (tooBigBalls(PC) && !immobilities.includes("balls")) {
			noWalking.push("balls");
		}
		if (PC.physicalImpairment > 1 || noWalking.length > 0) {
			if (immobilities.length > 0) {
				r.push(`忽视显而易见的,`);
				if (noWalking.length > 0) {
					r.push(`你${toSentence(noWalking)}的重量反正会让你走不了路。`);
					if (PC.physicalImpairment > 1) {
						r.push(`你的伤势也可能助长了这一点，但当你连试都无法试时，就很难说了。`);
					}
				} else {
					r.push(`反正你也走不了路，受伤后就再也没恢复行走能力。`);
				}
				if (isMovable(PC)) {
					r.push(`如果你想移动到任何地方，就必须使用轮椅，而这本身就伴随着一连串日常的麻烦。`);
				}
			} else {
				r.push(`你<span class="hindrance mid">失去了行走能力</span>，是因为`);
				if (noWalking.length > 0) {
					r.push(`你的${toSentence(noWalking)}的尺寸和重量，迫使你依赖轮椅行动。`);
					if (PC.physicalImpairment > 1) {
						r.push(`你的伤势也可能助长了这一点，但当你连试都无法试时，就很难说了。`);
					}
					if (canMove(PC)) {
						r.push(`至少，如果需要，你仍然可以爬行，所以并非完全无助。`);
					}
				} else {
					r.push(`严重伤残，迫使你依靠轮椅行动。`);
					if (canMove(PC)) {
						r.push(`至少，如果需要，你仍然可以爬行，所以并非完全无助。`);
					}
				}
			}
		}
		if (isTrapped(PC)) {
			if (!isMovable(PC)) {
				r.push(`反正你也出不了房间，门太小了。`);
			} else {
				r.push(`更糟的是，你无法离开房间；门太小了，根本过不去。`);
			}
		}

		if (onBedRest(PC)) {
			// One would assume that the player will realize that being unmovable/trapped also means they are more or less on bed rest.
			if (isInduced(PC)) {
				r.push(`<span class="hindrance high">你正在卧床休息，</span>准备分娩，所以此刻有点分身乏术，无法专注于其他事情。`);
			} else if (PC.preg > PC.pregData.normalBirth / 1.05 && PC.pregControl !== GestationDrug.LABOR) {
				r.push(`你已经过了预产期并且开始宫缩，所以在分娩之前，你将<span class="hindrance high">卧床休息</span>，并把这放在其他一切之上。`);
			} else if (PC.majorInjury > 0) {
				r.push(`<span class="hindrance high">由于重伤，你必须卧床休息。</span>在身体恢复之前，你做不了太多事。`);
			} else if (PC.health.condition < -90) {
				r.push(`<span class="hindrance high">由于健康状况不佳，你被强制卧床休息。</span>在康复之前，你除了睡觉做不了什么。`);
			} else if (PC.geneMods.rapidCellGrowth !== 1 && PC.bellyPreg >= 100000 && PC.belly > (PC.pregAdaptation * 3200) && (PC.bellyPreg >= 500000 || PC.wombImplant !== "restraint")) {
				r.push(`<span class="hindrance high">你正在强制卧床休息</span>，希望保持相对静止能让${V.seeExtreme === 1 && V.dangerousPregnancy === 1 ? "your strained belly from bursting open" : "拦住洪水使其不致溃决的堤坝。"}。`);
			} else if ((PC.womb.find((ft) => ft.genetics.geneticQuirks.polyhydramnios === 2 && ft.age >= 20)) || (PC.bellyPreg >= PC.pregAdaptation * 2200)) {
				r.push(`<span class="hindrance high">你正在卧床静养</span>，以免本已麻烦的孕期再添问题。虽然这不是强制性的，但确实会占用你的工作和娱乐时间。`);
			}
		}
	}

	function muscularAtrophy() {
		if (!isMovable(PC)) {
			if (PC.muscles > -80) {
				r.push(`长期卧床会对你的肌肉造成损害，因为你所能做的有限而笨拙的动作几乎无法维持肌肉。`);
				if (PC.muscles > 5) {
					r.push(`你 <span class="change negative"> 失去了一些肌肉线条。</span>`);
					PC.muscles -= 2;
				} else {
					r.push(`你 <span class="change negative">肌肉仅存的部分正逐渐萎缩。</span>`);
					PC.muscles--;
				}
			}
		} else if (onBedRest(PC, true)) {
			if (PC.health.shortDamage >= 50 || PC.health.condition < -90) {
				r.push(`完全无法动弹，你的<span class="change negative">肌肉迅速萎缩。</span>`);
				PC.muscles = Math.max(PC.muscles - 3, -100);
			} else if (PC.muscles > 5) {
				r.push(`如果没有适当的维护，你的 <span class="change negative">肌肉会慢慢变软。</span>`);
				PC.muscles--;
			}
		} else if (!canWalk(PC) && PC.diet !== PCDiet.MUSCLE) {
			if (PC.muscles.isBetween(-80, 6)) {
				r.push(`由于无需维持任何肌肉线条，而且电动轮椅减轻了大部分行动所需的力气，你那些未被使用的<span class="change negative">肌肉正慢慢萎缩。</span>`);
				PC.muscles--;
			}
		}
	}

	function bodyAccessibility() {
		if (isMovable(PC) && !(onBedRest(PC, true))) {
			if (PC.physicalImpairment !== 0) {
				r.push(`由于你的伤势具有持久影响，你进行的任何劳累之后都需要大量休息。可以理解，<span class="hindrance mid">这限制了你一天内能完成的事情。</span>`);
			}
			if (PC.weight >= 130 || (PC.weight >= 95 + ((PC.physicalAge - 9) * 5))) {
				r.push(`你太超重了，任何<span class="hindrance low">体力活动之后都需要喘口气</span>，再吃点小零食来恢复体力。`);
			}
			if (PC.muscles > 95 && PC.height <= (Height.mean(PC) + 10)) {
				r.push(`你的骨架不足以妥善支撑你的肌肉，<span class="hindrance low">这限制了你的活动范围。</span>坦率地说，这在健身房里对你的妨碍比对其他工作更大。`);
			} else if (PC.muscles < -30) {
				r.push(`你身体孱弱，做不了太多事就得停下来恢复体力，<span class="hindrance low">这限制了你一天能完成的工作量。</span>`);
			}
		}
	}

	function hugeBreasts() {
		if (canWalk(PC) && !(onBedRest(PC, true))) {
			if (PC.physicalAge >= 18) {
				if (PC.boobs > 25000) {
					if (PC.muscles <= 30) {
						r.push(`你的巨乳大得令人难以承受，而且异常沉重。站立时很难不弯腰，坐着时也很难不驼背，所以你常常在傍晚时发现自己的背部<span class="health dec">相当疼痛</span>。`);
						healthDamage(PC, 2);
					} else {
						r.push(`你的巨乳大得令人难以承受，但你知道如何正确地管理它们。不用说，你做了很多背部锻炼。`);
					}
				} else if (PC.boobs > 10000) {
					if (PC.muscles <= 5) {
						r.push(`你巨大的乳房对你的纤瘦身材来说是个麻烦；到傍晚时，你的背部常常非常<span class="health dec">疼痛</span>。`);
						healthDamage(PC, 1);
					} else {
						r.push(`有些人可能会说，像你这样巨大的乳房会很不舒服，但通过适当的锻炼和支撑，它们的重量根本不会造成麻烦。`);
					}
				} else if (PC.boobs > 4000) {
					if (PC.muscles <= 5) {
						r.push(`你的大胸部的重量有点不舒服，但也不是你无法承受的。`);
					}
				}
			} else if (PC.physicalAge > 12) {
				if (PC.boobs > 15000) {
					if (PC.muscles <= 50) {
						r.push(`你的巨乳非常巨大且沉重。你年轻的身体几乎无法支撑它们，到一天结束时，你的<span class="health dec">背部会非常疼痛。</span>`);
						healthDamage(PC, 2);
					} else {
						r.push(`你的巨乳大得令人难以承受，但你知道如何正确地管理它们；你的背部肌肉至少是撕裂般的强壮。`);
					}
				} else if (PC.boobs > 7500) {
					if (PC.muscles <= 30) {
						r.push(`你巨大的乳房对你的年轻身体来说是个麻烦；到傍晚时，你的背部常常非常<span class="health dec">疼痛</span>。`);
						healthDamage(PC, 1);
					} else {
						r.push(`有些人说像你这样年轻的${girlP}拥有巨大的胸部一定很不舒服，但只要支撑得当并多做背部锻炼，它们的重量根本不会困扰你。`);
					}
				} else if (PC.boobs > 3000) {
					if (PC.muscles <= 5) {
						r.push(`你的大胸部的重量有点不舒服，但也不是你无法承受的。`);
					}
				}
			} else {
				if (PC.boobs > 10000) {
					if (PC.muscles <= 95) {
						r.push(`你的巨乳几乎让你无法站立；你那娇小的身体根本无法承受如此庞大的重量压在胸前。你珍惜每一次能将它们搁置在某处、让背部得到片刻喘息的机会，但每个清晨你依旧会醒来时感受到 <span class="health dec">各种剧烈的疼痛与折磨。</span>`);
						healthDamage(PC, 3);
					} else {
						r.push(`作为一位青少年 ${girlP}，胸部因 ${hisP} 而剧烈晃动，你经常被人盯着看，偶尔还会有人评论你背部一定很疼。只要稍微绷紧一下肌肉，那些担忧就会很快平息。`);
					}
				} else if (PC.boobs > 8000) {
					if (PC.muscles <= 50) {
						r.push(`你的巨大乳房对你的孩子气的身体来说过于庞大和沉重。你几乎无法保持直立，到一天结束时，你的<span class="health dec">背部因长时间携带它们而疼痛</span>。`);
						healthDamage(PC, 2);
					} else {
						r.push(`你巨大的乳房对于你尚未发育成熟的身躯来说过于庞大，但你知道如何正确地支撑它们；至少你的背部肌肉非常发达。`);
					}
				} else if (PC.boobs > 5000) {
					if (PC.muscles <= 30) {
						r.push(`你巨大的乳房对你的幼稚身体来说是个麻烦；到傍晚时，你的背部常常非常<span class="health dec">疼痛</span>。`);
						healthDamage(PC, 1);
					} else {
						r.push(`作为青春期 ${girlP}，你的胸部比 ${hisP} 的头还大，因此经常有人评论说这会毁掉你的背部，但只要正确支撑并拥有强壮的背部，你其实做得很好。`);
					}
				} else if (PC.boobs > 2000) {
					if (PC.muscles <= 5) {
						r.push(`你那大乳房对你的孩子气的身体来说过于沉重，但一点背痛对你来说并不是无法承受的。`);
					}
				}
			}
		}
	}

	function boobAccessibility() {
		if (isMovable(PC) && !(onBedRest(PC, true))) {
			if (PC.boobs > 5000) {
				r.push(`你的乳房在进行业务时往往会 <span class="hindrance low">碍事；</span>使用平板电脑时总是难以操作，你的胸部总是压住传统键盘，视频通话时还得不断调整角度以避开你的胸部，更不用说在弧形建筑中处理日常事务时，那饱满的胸部不断摩擦衣物、渗出汗液，让人分心，甚至在行走时都因重心不稳而频频跌撞，令人难以专注于手头的工作。`);
				if (V.boobAccessibility === 1) {
					r.push(`幸运的是，这间顶层公寓已经为拥有巨大胸部的生活做了适应，所以你感觉就像在家一样。`);
				} else if (PC.boobs > 25000) {
					r.push(`家里的生活也好不到哪里去：`);
					if (V.buttAccessibility === 1 || V.pregAccessibility === 1 || V.ballsAccessibility === 1) {
						r.push(`这些家电总是够不着，家具也很难搬出来，而东西的高度正好能戳到你的胸部。至少门足够宽，能让你通过。`);
					} else {
						r.push(`所有电器都高高在上，难以触及，家具也难以移动，这些东西的高度正好能戳到你的胸部，你只是在房间之间移动就会造成交通堵塞。`);
					}
				}
			}
		}
	}

	function hugeBelly() {
		let resting = onBedRest(PC) ? 2 : 1;
		let RCGmod = 1 + PC.geneMods.rapidCellGrowth;
		if (PC.belly > (PC.pregAdaptation * 4500)) {
			r.push(`你可能犯了个错误；你胀鼓鼓的`);
			if (PC.mpreg === 0 && PC.ovaries === 0) {
				r.push(`植入物填充的中段`);
			} else {
				r.push(`womb`);
			}
			r.push(`承受着巨大的张力，并给你的皮肤和器官带来 <span class="health dec"> 难以承受的压力。</span> 它因紧绷而变得青一块紫一块，那些深深的妊娠纹确实令人担忧。`);
			if (PC.geneticQuirks.uterineHypersensitivity === 2 && PC.preg > 0) {
				r.push(`你被困在快感与痛苦交织的持续状态中，`);
				if (V.geneticMappingUpgrade > 0) {
					r.push(`多亏了你子宫的超高敏感性，`);
				}
				r.push(`使得难以专注于除了达到高潮之外的任何事情。`);
			} else {
				r.push(`疼痛难以忍受，每一次`);
				if (PC.bellyPreg > 100) {
					r.push(`你体内的运动`);
				} else {
					r.push(`breath`);
				}
				r.push(`感觉像是要把你撑爆。`);
			}
			healthDamage(PC, 30, 2);
			if (PC.geneticQuirks.uterineHypersensitivity === 2) {
				PC.pregAdaptation += 5 * RCGmod;
			} else {
				PC.pregAdaptation += 1 * RCGmod;
			}
		} else if (PC.belly > (PC.pregAdaptation * 3200)) {
			r.push(`你可能有点做过头了；你的`);
			if (PC.mpreg === 0 && PC.ovaries === 0) {
				r.push(`塞满植入物的腹腔`);
			} else {
				r.push(`子宫承受着压力`);
			}
			r.push(`占据了你体内所有可用空间，对你的皮肤施加<span class="health dec">巨大压力，并挤压你的器官。</span>`);
			if (PC.geneticQuirks.uterineHypersensitivity === 2 && PC.preg > 0) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`你的子宫过度敏感，使这种感觉极为愉悦，常常迫使你沉迷于抚弄自己的腹部。`);
				} else {
					r.push(`你揉捏、挑逗和抓弄自己肚子的怪异方式，甚至在公共场合也如此，正让人们感到相当不安。`);
				}
			} else {
				r.push(`你感到一阵明显的刺痛，伴随着`);
				if (PC.bellyPreg > 100) {
					r.push(`在你体内的每一次动作；`);
				} else {
					r.push(`each breath;`);
				}
				r.push(`你的身体快承受不住了。`);
			}
			healthDamage(PC, 20);
			if (PC.geneticQuirks.uterineHypersensitivity === 2) {
				PC.pregAdaptation += 4 * RCGmod;
			} else {
				PC.pregAdaptation += .4 * RCGmod;
			}
		} else if (PC.belly > (PC.pregAdaptation * 2000)) {
			r.push(`你的体腔完全被你的`);
			if (PC.mpreg === 0 && PC.ovaries === 0) {
				r.push(`腹部植入物,`);
			} else {
				r.push(`womb,`);
			}
			r.push(`<span class="health dec">对你的皮肤和器官施加压力。</span>`);
			if (PC.geneticQuirks.uterineHypersensitivity === 2 && PC.preg > 0) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`子宫过度敏感所带来的快感完全掩盖了任何不适。`);
				} else {
					r.push(`这种压力不知为何让你欲火中烧。`);
				}
			} else {
				r.push(`这真的很不舒服，但大多仅限于……的时候`);
				if (PC.bellyPreg > 100) {
					r.push(`你的宝宝们很活跃。`);
				} else {
					r.push(`你必须行动。`);
				}
			}
			healthDamage(PC, (10 / resting));
			if (PC.geneticQuirks.uterineHypersensitivity === 2) {
				PC.pregAdaptation += 3 * RCGmod;
			} else {
				PC.pregAdaptation += .3 * RCGmod;
			}
		} else if (PC.belly > (PC.pregAdaptation * 1000)) {
			r.push(`你的身体被你的`);
			if (PC.mpreg === 0 && PC.ovaries === 0) {
				r.push(`腹部植入物,`);
			} else {
				r.push(`womb,`);
			}
			r.push(`<span class="health dec">压迫着你的内脏。</span>`);
			if (PC.geneticQuirks.uterineHypersensitivity === 2 && PC.preg > 0) {
				if (V.geneticMappingUpgrade > 0) {
					r.push(`你的子宫高度敏感，使得拥有如此被撑大的子宫变得相当愉悦。`);
				} else {
					r.push(`事实上，感觉相当不错。`);
				}
			} else {
				r.push(`在它旁边怎么都无法感到舒适，你只能忍受。`);
			}
			healthDamage(PC, (2 / resting));
			if (PC.geneticQuirks.uterineHypersensitivity === 2) {
				PC.pregAdaptation += 2 * RCGmod;
			} else {
				PC.pregAdaptation += .2 * RCGmod;
			}
		} else if (PC.belly > (PC.pregAdaptation * 750)) {
			if (PC.geneticQuirks.uterineHypersensitivity === 2) {
				PC.pregAdaptation += 1 * RCGmod;
			} else {
				PC.pregAdaptation += .1 * RCGmod;
			}
		}
		if (PC.geneMods.progenitor === 1 && PC.belly > (PC.pregAdaptation * 750)) {
			if (PC.belly > (PC.pregAdaptation * 1000)) {
				r.push(`至少你经过基因治疗的身体正在迅速适应你的孕期。`);
			}
			PC.pregAdaptation += 1;
		}
		if (PC.wombImplant === "restraint" && PC.belly >= 400000) {
			r.push(`植入你子宫壁的网片已经接近极限，<span class="health dec">开始紧紧勒住、挤压</span>它本应支撑的器官。尽管结构上尚未损坏，但如果被迫进一步拉伸，它可能会在你身上突然断裂，导致器官被撕裂或内出血。`);
			healthDamage(PC, 15, 2);
		}

		/* body inconvenience */
		if (canWalk(PC) && !(onBedRest(PC, true))) {
			const belly = bellyAdjective(PC);
			if (PC.physicalAge >= 18) {
				if (PC.belly >= 300000) {
					r.push(`你的${belly}肚子大得令人衰弱；摇摇摆摆地走动都是个挑战，你需要格外放慢动作，确保不会不小心撞到任何东西。`);
				} else if (PC.belly >= 150000) {
					r.push(`你${belly}的肚子很碍事；每走一步都缓慢沉重，你还得小心别让那鼓胀的隆起撞到什么东西。`);
				} else if (PC.belly >= 75000) {
					r.push(`你的${belly}腹部从你的身架上沉重地凸出，扰乱了你的平衡感，并让你不断怀疑自己能挤过什么。`);
				}
			} else if (PC.physicalAge > 12) {
				if (PC.belly >= 300000) {
					r.push(`你${belly}的肚子总是快要把你拖到地上，这倒能减轻你少年身体上的重量，但也意味着你需要别人帮忙才能重新站起来。`);
				} else if (PC.belly >= 200000) {
					r.push(`在你年少的身躯上，你的${belly}肚子大得令人行动困难；光是摇摇摆摆地走动就很吃力，你需要格外放慢动作，以免不小心撞到东西。`);
				} else if (PC.belly >= 80000) {
					r.push(`你${belly}的肚子对你十几岁的身体来说很麻烦；每走一步都缓慢而沉重，你还得小心别不小心把那个鼓胀的大肚子撞到什么东西上。`);
				} else if (PC.belly >= 30000) {
					r.push(`你的 ${belly} 腹部从你年轻的身架上明显凸出，扰乱了你的平衡感，也让你搞不清自己到底有多大。`);
				}
			} else {
				if (PC.belly >= 200000) {
					r.push(`你那${belly}的肚子压在你尚未发育成熟的身体上，沉重得难以承受。你真想让它搁在地上，卸下这份重量，可那样的话，你就得靠别人帮忙才能重新直起身来。`);
				} else if (PC.belly >= 120000) {
					r.push(`在你尚未成熟的身体上，${belly} 的肚子大得令人行动困难；你几乎连蹒跚走动都做不到，而且因为它挡住了前方的地面，你必须格外放慢动作。`);
				} else if (PC.belly >= 60000) {
					r.push(`你${belly}的肚子对你尚未成熟的身体来说很麻烦；每走一步都缓慢而沉重，你还得小心别不小心把那个鼓胀的大肚子撞到什么东西上。`);
				} else if (PC.belly >= 30000) {
					r.push(`你的${belly}腹部从你幼小的身躯上沉重地凸出，扰乱了你的平衡感，让你觉得自己无比庞大。`);
				}
			}
		}
	}

	function bellyAccessibility() {
		if (isMovable(PC) && !(onBedRest(PC, true))) {
			if (PC.belly >= 60000 || PC.belly >= 60000 / (1 + Math.pow(Math.E, -0.4 * (PC.physicalAge - 14))) || PC.belly >= Math.max(10000, ((12500 / 19) * PC.height) - (1172500 / 19))) {
				r.push(`你的腰腹<span class="hindrance low">妨碍了你的日常活动；</span>很难找到舒服的姿势，如果不想看起来像个妓女，你就得围着它穿衣，而且坐在任何家具上都要费比本该有的多得多力气。`);
				if (V.pregAccessibility === 1) {
					r.push(`幸好顶层公寓已经为重度怀孕的生活做了改造，只要不需要离开这里，就缓解了你的大部分担忧。`);
				} else if (PC.belly >= 100000) {
					r.push(`家庭生活也充满挫折：`);
					if (V.buttAccessibility === 1 || V.boobAccessibility === 1 || V.ballsAccessibility === 1) {
						r.push(`侧身时最容易够到器具，坐下时会被卡住，而且太多角落撞到了你敏感的凸起。好在走廊里有足够的空间活动。`);
					} else {
						r.push(`电器侧着身子最容易够到，你坐下时会被卡住，已经不止一次有尖角撞到你敏感的隆起，奴隶们也总是被你堵在走廊里。`);
					}
				}
			}
		}
	}

	function hugeDick() {
		if (canWalk(PC) && !(onBedRest(PC, true))) {
			const dickLength = dickToCM(PC.dick);
			if (dickLength >= ((PC.height / 2) + 30)) {
				r.push(`如果不加限制，你巨大的阴茎即使站着也会垂在地上。至少现在还好管理，但如果你勃起的话，可能就不是这样了。`);
			} else if (dickLength >= (PC.height / 2)) {
				r.push(`让它自然下垂时，你站着龟头会蹭到地面。这很容易应付，`);
				if (canAchieveErection(PC)) {
					r.push(`不过勃起会让事情稍微复杂一些；如果你硬得太厉害，就根本没法把它收住，而且`);
					if (PC.belly >= 100000) {
						r.push(`它最后痛苦地被压在您的小腹下，直到您处理好它。`);
					} else if (PC.weight > 130) {
						r.push(`它不经意地顶在你的腹部。当每一个动作都让你自作自受的腹部性交更接近高潮时，参加商务会议是相当冒险的。`);
					} else if (PC.boobs >= 300) {
						r.push(`结果你不小心给自己来了一次乳交。浑身沾满自己的精液去参加商务会议，可不会让你显得体面。`);
					} else {
						r.push(`你的阴茎会一直顶着你的脸，直到你处理掉它为止。`);
					}
				} else {
					r.push(`综合考虑，尽管你怀疑如果能勃起的话，情况可能不会如此。`);
				}
			} else if (dickLength >= (PC.height / 4)) {
				r.push(`放松下来时，你的龟头垂过膝盖。它有时可能会碍事，但你的裆部鼓包所引来的关注让这一切都值得。`);
			}
		}
	}

	function dickAccessibility() {
		if (isMovable(PC) && !(onBedRest(PC, true))) {
			if (PC.dick >= 20) {
				if (V.dickAccessibility === 1) {
					r.push(`围绕巨大的鸡巴重新设计你的居住空间是个好主意；撒个尿不该那么复杂。`);
				} else {
					r.push(`这套公寓本身用你的阴茎居住还算可以接受，但浴室对你自己和必须打扫它们的奴隶来说都是无法言说的恐怖。`);
				}
			}
		}
	}

	function hugeBalls() {
		if (canWalk(PC) && !(onBedRest(PC, true))) {
			const estimatedSackSag= ballsToCM(PC.balls) * .8 * (1 + ((PC.scrotum - PC.balls) * .5)); // Oval shape + scrotal sag
			if (estimatedSackSag > (PC.height / 2)) {
				r.push(`你巨大的蛋蛋即使站着也从不离开地面，除非你费劲把它们抬起来。一旦安置好，行动倒还不算太糟，尽管它们相当重。`);
			} else if (estimatedSackSag >= (PC.height / 2) - 10) {
				r.push(`你巨大的睾丸站立时会垂到地面，坐下时则会搁在地上。借助一些结实的支撑物你还能四处走动，但可能很快就需要一辆推车了。`);
			} else if (estimatedSackSag >= (PC.height / 4)) {
				r.push(`你站立时，巨大的睾丸垂过膝盖。走路时它们晃来晃去，通常会导致你自己用膝盖撞到睾丸，所以在巡视领地时，支撑性内裤必不可少。`);
			}
		}
	}

	function ballsAccessibility() {
		if (isMovable(PC) && !(onBedRest(PC, true))) {
			if (PC.balls >= 14) {
				r.push(`带着像你这样的袋子四处走动，<span class="hindrance low">前往任何地方</span>都需要额外的时间，这限制了你一天内能去的地方数量，而且就座时它也常常碍事。`);
				if (V.ballsAccessibility === 1) {
					r.push(`在为那些睾丸较大者的舒适度改造过顶层公寓后，你在那里就再也不用应付那种问题了。`);
				} else if (PC.balls >= 50) {
					r.push(`后一个问题一直跟着你回到顶层公寓，让你没有真正能放松身心的地方；你在浴室里需要轮换的次数令人烦躁。`);
					if (V.buttAccessibility === 1 || V.pregAccessibility === 1 || V.boobAccessibility === 1) {
						r.push(`至少由于你进行的其他结构改造，有足够的活动空间。`);
					} else {
						r.push(`你也开始痛苦地意识到，与你的身形相比，门框有多么宽。`);
					}
				}
			}
		}
	}

	function hugeHips() {
		if (isMovable(PC) && !(onBedRest(PC, true))) {
			if (PC.hips > 2) {
				r.push(`你超乎常人般宽阔的髋部<span class="hindrance low">经常碍事</span>，使你难以工作和处理事务。`);
			}
		}
	}

	function hugeButt() {
		if (canWalk(PC) && !(onBedRest(PC, true))) {
			if (PC.butt > 10) {
				r.push(`你的臀部是个美妙的负担；它把你穿的任何衣服都撑得满满当当，但穿衣时也着实麻烦，而且坐下时还有椅子卡在它周围的隐患。它还明显向外突出，导致你走过时容易不小心撞到别人；不止一个人把这当成了可以好好摸一把的邀请。`);
			}
		}
	}

	function buttAccessibility() {
		if (isMovable(PC) && !(onBedRest(PC, true))) {
			if (PC.butt > 6) {
				r.push(`你的后部<span class="hindrance low">让你行动相当迟缓，</span>而且你必须提前计划好在哪里见人，以避免涉及它的尴尬场面。`);
				if (V.buttAccessibility === 1) {
					r.push(`在顶层公寓里，你无需担心这些事，只要你的奴隶懂得给你那塞满杂物的箱子让路。`);
				} else if (PC.butt > 15) {
					r.push(`可惜顶层公寓就不是这样了；你每次想从椅子上起身，椅子总会跟着你，你总是要设法避免撞倒东西，`);
					if (V.boobAccessibility === 1 || V.pregAccessibility === 1 || V.ballsAccessibility === 1) {
						r.push(`但由于门和走廊都加宽了，你的屁股有了它所需的通行空间。`);
					} else {
						r.push(`而且你发誓，无论去哪都免不了撞上门框、墙壁和一脸茫然的奴隶。`);
					}
				}
			}
		}
	}

	function hindrance() {
		const degree = isHinderedDegree(PC);

		if (degree !== 1 && !onBedRest(PC, true)) {
			r.push(`Overall,`);
			if (onBedRest(PC)) {
				r.push(`<span class="hindrance high">你的行动相当受限，</span>但既然你是卧床工作，这也是意料之中。`);
			} else if (degree <= .3) {
				r.push(`你的身体<span class="hindrance max">对你来说是一种难以承受的障碍。</span> 也许最好别再试图过正常生活，就继续长下去，直到你彻底被束缚在床上，连翻身都变得困难；这样你就永远不会被期待离开顶层公寓去面对外面的世界，也能在你的身体不断膨胀、腐烂、溃烂的痛苦中找到一种扭曲的适应方式。`);
			} else if (degree <= .5) {
				r.push(`你的身体 <span class="hindrance high">对你来说是一个重大阻碍。</span>`);
			} else if (degree <= .7) {
				r.push(`你的身体对你是<span class="hindrance mid">一种阻碍。</span>`);
			} else {
				r.push(`你的身体只是<span class="hindrance low">轻微的阻碍。</span>`);
			}
		}
	}
};
