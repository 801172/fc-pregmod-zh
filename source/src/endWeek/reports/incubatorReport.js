/**
 * @returns {FC.EndWeek.FacilityReport}
 */
App.EndWeek.incubatorReport = function() {
	const frag = document.createDocumentFragment();
	let incubator = App.Entity.facilities.incubator;

	if (incubator.capacity === 0) {
		return {
			before: frag,
			slaves: [],
			after: new DocumentFragment(),
		};
	}
	const speedUpgrade = incubator.upgrade('speed');

	for (const tank of getTankSlaves().values()) {
		const entry = App.UI.DOM.appendNewElement('p', frag);
		let r = [];
		const {He, he, His, his, him} = getPronouns(tank);
		tank.birthWeek += 1;
		if (tank.birthWeek >= 52) {
			tank.birthWeek = 0;
			if (V.seeAge === 1) {
				tank.actualAge++;
				tank.ovaryAge++;
			}
		}
		if (tank.incubatorSettings.growTime > 0) {
			tank.incubatorSettings.growTime -= speedUpgrade;
			r.push(`<span class="pink">${tank.slaveName}的</span>生长目前正在加速。 ${He}`);
			if (Math.ceil(tank.incubatorSettings.growTime/speedUpgrade) <= 0) {
				r.push(`<span class="lime">已准备好释放。</span> 应你的要求，${He}将从${his}的罐中排出。`);
			} else {
				r.push(`将在大约${Math.ceil(tank.incubatorSettings.growTime/speedUpgrade)}周后准备好发布。`);
			}
		} else {
			r.push(`<span class="pink">${tank.slaveName}</span>已经<span class="lime">准备好被释放。</span> ${He}将在你靠近时从${his}罐中排出。`);
		}
		App.Events.addNode(entry, r, "div");

		r = [];
		if (incubator.upgrade('weight') === 1) {
			if (tank.incubatorSettings.weight === 1) {
				if (tank.weight < 200) {
					if (speedUpgrade === 52) {
						tank.weight += 70;
					} else if (speedUpgrade === 18) {
						tank.weight += 40;
					} else if (speedUpgrade === 9) {
						tank.weight += 20;
					} else if (speedUpgrade === 6) {
						tank.weight += 10;
					} else if (speedUpgrade === 5) {
						tank.weight += 5;
					}
				}
				r.push(`体重监测系统正在使${his}摄入过量，导致<span class="red">体重迅速增加。</span>`);
			} else if (tank.incubatorSettings.weight === 2) {
				if (tank.weight > 10) {
					if (speedUpgrade === 52) {
						tank.weight -= 30;
					} else if (speedUpgrade === 18) {
						tank.weight -= 10;
					} else if (speedUpgrade === 9) {
						tank.weight -= 5;
					} else if (speedUpgrade === 6) {
						tank.weight -= 2;
					} else if (speedUpgrade === 5) {
						tank.weight -= 1;
					}
					r.push(`体重监测系统检测到 ${he} 超重，<span class="green">减少 ${his} 的热量摄入。</span>`);
				} else if (tank.weight < -10) {
					if (speedUpgrade === 52) {
						tank.weight += 30;
					} else if (speedUpgrade === 18) {
						tank.weight += 10;
					} else if (speedUpgrade === 9) {
						tank.weight += 5;
					} else if (speedUpgrade === 6) {
						tank.weight += 2;
					} else if (speedUpgrade === 5) {
						tank.weight += 1;
					}
					r.push(`体重监测系统检测到 ${he} 体重不足，<span class="green">增加 ${his} 的热量摄入。</span>`);
				} else {
					r.push(`${He}<span class="lime">目前体重健康；</span>将努力保持这一状态。`);
				}
			} else if (tank.incubatorSettings.weight === 0) {
				if (tank.weight > -100) {
					r.push(`${His} 发育中的身体<span class="red">会迅速减掉已增加的体重。</span>`);
					tank.weight -= 40;
				}
			}
		} else {
			if (tank.weight > -100) {
				r.push(`${His} 发育中的身体<span class="red">会迅速减掉已增加的体重。</span>`);
				tank.weight -= 40;
			}
		}
		App.Events.addNode(entry, r, "div");

		r = [];
		if (incubator.upgrade('muscles') === 1) {
			if (tank.incubatorSettings.muscles === 2) {
				if (tank.muscles < 100) {
					if (speedUpgrade === 52) {
						tank.muscles += 70;
					} else if (speedUpgrade === 18) {
						tank.muscles += 40;
					} else if (speedUpgrade === 9) {
						tank.muscles += 20;
					} else if (speedUpgrade === 6) {
						tank.muscles += 10;
					} else if (speedUpgrade === 5) {
						tank.muscles += 5;
					}
				}
				r.push(`力量监测系统正给 ${him} 过量注射类固醇，导致 <span class="green"> 肌肉快速发育。</span>`);
			} else if (tank.incubatorSettings.muscles === 1) {
				if (tank.muscles > 10) {
					if (speedUpgrade === 52) {
						tank.muscles -= 30;
					} else if (speedUpgrade === 18) {
						tank.muscles -= 10;
					} else if (speedUpgrade === 9) {
						tank.muscles -= 5;
					} else if (speedUpgrade === 6) {
						tank.muscles -= 2;
					} else if (speedUpgrade === 5) {
						tank.muscles--;
					}
					r.push(`力量监测系统检测到${he}肌肉过度发达，<span class="green">减少${his}的类固醇剂量。</span>`);
				} else if (tank.muscles < -10) {
					if (speedUpgrade === 52) {
						tank.muscles += 30;
					} else if (speedUpgrade === 18) {
						tank.muscles += 10;
					} else if (speedUpgrade === 9) {
						tank.muscles += 5;
					} else if (speedUpgrade === 6) {
						tank.muscles += 2;
					} else if (speedUpgrade === 5) {
						tank.muscles++;
					}
					r.push(`力量监测系统检测到 ${he} 虚弱，<span class="green"> 增加了 ${his} 的类固醇剂量。</span>`);
				} else {
					r.push(`${He}有着<span class="lime">健康的肌肉；</span>将会努力保持。`);
				}
			} else if (tank.incubatorSettings.muscles === 0) {
				if (tank.muscles > -100) {
					r.push(`${His} 发育中的身体<span class="red">会迅速失去已获得的肌肉。</span>`);
					tank.muscles -= 40;
				}
			}
		} else {
			if (tank.muscles > -100) {
				r.push(`${His} 发育中的身体<span class="red">会迅速失去已获得的肌肉。</span>`);
				tank.muscles -= 40;
			}
		}
		App.Events.addNode(entry, r, "div");

		r = [];
		if (incubator.upgrade('growthStims') === 1 && tank.incubatorSettings.growthStims !== 0) {
			let heightLimit = Math.clamp((Height.forAge(tank.natural.height, tank) * 1.25), 0, 274);
			let heightLimitAge = Height.forAge(tank.natural.height, tank);
			if (tank.geneticQuirks.dwarfism === 2 && tank.geneticQuirks.gigantism !== 2) {
				heightLimit = Math.clamp((Height.forAge(tank.natural.height, tank) * 0.95), 0, 160);
			} else if (tank.geneticQuirks.gigantism === 2 && tank.geneticQuirks.dwarfism !== 2) {
				heightLimit = Math.clamp((Height.forAge(tank.natural.height, tank) * 1.75), 0, 274);
			}
			if (tank.geneMods.NCS === 1) {
				/* NCS should block physical growth beyond that of a toddler, but some players might like
				 * a little more or less. So using V.minimumSlaveAge or 8, whichever is lesser.	*/
				const limitAge = Math.min(8, V.minimumSlaveAge);
				/* scale height to age 8 */
				heightLimitAge = Height.forAge(tank.natural.height, limitAge);
				heightLimit = heightLimitAge;
			} else if (tank.geneticQuirks.neoteny === 2 && tank.physicalAge > 12) {
				/* scale height to age 12 */
				heightLimitAge = Height.forAge(tank.natural.height, 12);
				heightLimit = Math.clamp((heightLimitAge * 1.25), 0, 274);
			}
			if (tank.height >= heightLimit) {
				r.push(`监控系统检测到${his}的身体已无法承受身高继续增长，因此它会仔细调节兴奋剂注射，以<span class="yellow">维持${his}当前的身高。</span>`);
				tank.height = heightLimit;
			} else if (tank.incubatorSettings.growthStims === 2) {
				if (tank.geneMods.NCS === 1) {
					r.push(`监测系统向${his}的身体大量注入生长刺激剂，但${his} <span class="orange">NCS阻止了${his}生长速度的提升。</span>`);
					tank.height = heightLimitAge;
				} else {
					if (tank.incubatorSettings.weight >= 1 && tank.incubatorSettings.muscles <= 1 && tank.incubatorSettings.reproduction <= 1) {
						r.push(`监测系统向${his}体内大量注入生长刺激剂。${His}的热量摄入与消耗速率处于理想状态，可产生最大反应，导致<span class="green">爆发式生长。</span>`);
						if (speedUpgrade === 52) {
							tank.height += random(3, 6);
						} else if (speedUpgrade === 18) {
							tank.height += random(2, 5);
						} else if (speedUpgrade === 9) {
							tank.height += random(1, 4);
						} else if (speedUpgrade === 6) {
							tank.height += random(1, 3);
						} else if (speedUpgrade === 5) {
							tank.height += random(1, 2);
						}
					} else {
						r.push(`监测系统向${his}体内大量注入生长刺激剂，导致<span class="green">生长速度急剧上升。</span>`);
						if (speedUpgrade === 52) {
							tank.height += random(2, 5);
						} else if (speedUpgrade === 18) {
							tank.height += random(1, 4);
						} else if (speedUpgrade === 9) {
							tank.height += random(1, 3);
						} else if (speedUpgrade === 6) {
							tank.height += random(1, 2);
						} else if (speedUpgrade === 5) {
							tank.height += random(0, 1);
						}
					}
				}
			} else if (tank.incubatorSettings.growthStims === 1) {
				if (tank.geneMods.NCS === 1) {
					r.push(`监测系统检测到${he}接近${his} <span class="orange">NCS</span>状况下的预期身高，因此它仔细调节刺激剂注射，以<span class="yellow">维持${his}当前的身高。</span>`);
					tank.height = heightLimitAge;
				} else if (tank.height > heightLimitAge) {
					r.push(`监测系统检测到${he}已接近预期身高，因此谨慎调节兴奋剂注射，以<span class="yellow">维持${his}当前的身高。</span>`);
					if (random(1, 10) === 10) {
						if (speedUpgrade === 52) {
							tank.height += random(1, 4);
						} else if (speedUpgrade === 18) {
							tank.height += random(1, 3);
						} else if (speedUpgrade === 9) {
							tank.height += random(1, 2);
						} else if (speedUpgrade === 6) {
							tank.height += random(0, 1);
						} else if (speedUpgrade === 5) {
							tank.height += random(0, 1);
						}
					}
				} else {
					r.push(`监测系统检测到${his}的身体能够更快发育，并且<span class="green">增加${his}生长刺激剂的剂量。</span>`);
					if (speedUpgrade === 52) {
						tank.height += random(1, 4);
					} else if (speedUpgrade === 18) {
						tank.height += random(1, 3);
					} else if (speedUpgrade === 9) {
						tank.height += random(1, 2);
					} else if (speedUpgrade === 6) {
						tank.height += random(0, 1);
					} else if (speedUpgrade === 5) {
						tank.height += random(0, 1);
					}
				}
			}
			tank.height = Math.clamp(tank.height, 0, heightLimit);
		} else {
			r.push(`随着生长刺激剂注射停止，${his}的身体得以自然发育。`);
		}
		App.Events.addNode(entry, r, "div");

		r = [];
		if (incubator.upgrade('reproduction') === 1) {
			const rearQuirk = tank.geneticQuirks.rearLipedema === 2 ? 2 : 1;
			const rearLimit = 20; // current maximum ass size, used to avoid reporting failed growth
			if (tank.incubatorSettings.reproduction === 2) {
				r.push(`${His}发育中的身体正被荷尔蒙淹没。`);
				if (tank.incubatorSettings.weight === 1) {
					r.push(`再加上提供给 ${him} 的充足食物，${his} 的身体迅速发育。`);
					if (tank.ovaries === 1) {
						tank.pubertyXX = 1;
						if (tank.hormoneBalance < 500) {
							tank.hormoneBalance += 100;
						}
						tank.readyOva = V.seeHyperPreg === 1 ? random(25, 45) : random(3, 8);
						if (tank.geneMods.NCS === 1) {
							/* NCS blocks hormonal growth of all secondary sexual characteristics */
							r.push(`${His}<span class="orange">NCS阻断了一切生长</span>，尽管过量的含雌激素生长激素正涌遍${his}全身。`);
						} else if (speedUpgrade === 52) {
							if (tank.boobs < 8000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 2000;
							}
							if (tank.hips < 2 && random(1, 100) > 50) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips = Math.clamp(tank.hips + 2, -2, 2);
							}
							if (tank.butt < rearLimit && tank.butt < 12*rearQuirk && random(1, 100) > 30/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt += 4;
							}
						} else if (speedUpgrade === 18) {
							if (tank.boobs < 8000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 500;
							}
							if (tank.hips < 2 && random(1, 100) > 50) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < rearLimit && tank.butt < 12*rearQuirk && random(1, 100) > 50/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt += 3;
							}
						} else if (speedUpgrade === 9) {
							if (tank.boobs < 8000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 200;
							}
							if (tank.hips < 2 && random(1, 100) > 60) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < rearLimit && tank.butt < 12*rearQuirk && random(1, 100) > 50/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更肥。</span>`);
								tank.butt += 2;
							}
						} else if (speedUpgrade === 6) {
							if (tank.boobs < 8000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 100;
							}
							if (tank.hips < 2 && random(1, 100) > 70) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < rearLimit && tank.butt < 12*rearQuirk && random(1, 100) > 60/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						} else if (speedUpgrade === 5) {
							if (tank.boobs < 8000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 100;
							}
							if (tank.hips < 2 && random(1, 100) > 80) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < rearLimit && tank.butt < 12*rearQuirk && random(1, 100) > 70/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						}
					} else if (tank.balls > 0) {
						tank.pubertyXY = 1;
						if (tank.hormoneBalance > -500) {
							tank.hormoneBalance -= 100;
						}
						if (tank.geneMods.NCS === 1) {
							/* NCS blocks hormonal growth of all secondary sexual characteristics */
							r.push(`${His}<span class="orange">NCS阻断了一切生长</span>，尽管过量的含睾酮生长激素正涌遍${his}全身。`);
						} else if (speedUpgrade === 52) {
							if (tank.balls < 40) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls += 16;
							}
							if (tank.dick < 10 && random(1, 100) > 20) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick += 4;
							}
						} else if (speedUpgrade === 18) {
							if (tank.balls < 40 && random(1, 100) > 10) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls += 9;
							}
							if (tank.dick < 10 && random(1, 100) > 30) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick += 3;
							}
						} else if (speedUpgrade === 9) {
							if (tank.balls < 40 && random(1, 100) > 20) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls += 4;
							}
							if (tank.dick < 10 && random(1, 100) > 50) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick += 2;
							}
						} else if (speedUpgrade === 6) {
							if (tank.balls < 40 && random(1, 100) > 30) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls += 2;
							}
							if (tank.dick < 10 && random(1, 100) > 70) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						} else if (speedUpgrade === 5) {
							if (tank.balls < 40 && random(1, 100) > 30) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 10 && random(1, 100) > 80) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						}
					}
				} else if (tank.incubatorSettings.weight === 2) {
					r.push(`再加上提供给 ${him} 的健康食物，${his} 的身体得以顺利发育。`);
					if (tank.ovaries === 1) {
						tank.pubertyXX = 1;
						if (tank.hormoneBalance < 500) {
							tank.hormoneBalance += 100;
						}
						tank.readyOva = V.seeHyperPreg === 1 ? random(15, 25) : random(2, 6);
						if (tank.geneMods.NCS === 1) {
							/* NCS blocks hormonal growth of all secondary sexual characteristics */
							r.push(`${His}<span class="orange">NCS阻断了一切生长</span>，尽管过量的含雌激素生长激素正涌遍${his}全身。`);
						} else if (speedUpgrade === 52) {
							if (tank.boobs < 4000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 1000;
							}
							if (tank.hips < 2 && random(1, 100) > 70) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 8*rearQuirk && random(1, 100) > 50/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt += 3;
							}
						} else if (speedUpgrade === 18) {
							if (tank.boobs < 4000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 500;
							}
							if (tank.hips < 2 && random(1, 100) > 80) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 8*rearQuirk && random(1, 100) > 50/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						} else if (speedUpgrade === 9) {
							if (tank.boobs < 4000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 200;
							}
							if (tank.hips < 2 && random(1, 100) > 90) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 8*rearQuirk && random(1, 100) > 60/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						} else if (speedUpgrade === 6) {
							if (tank.boobs < 4000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 100;
							}
							if (tank.hips < 2 && random(1, 100) > 95) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 8*rearQuirk && random(1, 100) > 70/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						} else if (speedUpgrade === 5) {
							if (tank.boobs < 4000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 100;
							}
							if (tank.hips < 2 && random(1, 100) > 95) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 8*rearQuirk && random(1, 100) > 80/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						}
					} else if (tank.balls > 0) {
						tank.pubertyXY = 1;
						if (tank.hormoneBalance > -500) {
							tank.hormoneBalance -= 100;
						}
						if (tank.geneMods.NCS === 1) {
							/* NCS blocks hormonal growth of all secondary sexual characteristics */
							r.push(`${His}<span class="orange">NCS阻断了一切生长</span>，尽管过量的含睾酮生长激素正涌遍${his}全身。`);
						} else if (speedUpgrade === 52) {
							if (tank.balls < 10) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls += 3;
							}
							if (tank.dick < 7 && random(1, 100) > 20) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick += 2;
							}
						} else if (speedUpgrade === 18) {
							if (tank.balls < 10 && random(1, 100) > 10) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls += 2;
							}
							if (tank.dick < 7 && random(1, 100) > 30) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						} else if (speedUpgrade === 9) {
							if (tank.balls < 10 && random(1, 100) > 20) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 7 && random(1, 100) > 50) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						} else if (speedUpgrade === 6) {
							if (tank.balls < 10 && random(1, 100) > 30) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 7 && random(1, 100) > 70) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						} else if (speedUpgrade === 5) {
							if (tank.balls < 10 && random(1, 100) > 30) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 7 && random(1, 100) > 80) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						}
					}
				} else {
					r.push(`由于${his}的身体没什么可发育的，${his}的增长相当有限。`);
					if (tank.ovaries === 1) {
						tank.pubertyXX = 1;
						if (tank.hormoneBalance < 500) {
							tank.hormoneBalance += 100;
						}
						tank.readyOva = V.seeHyperPreg === 1 ? random(10, 15) : random(2, 4);
						if (tank.geneMods.NCS === 1) {
							/* NCS blocks hormonal growth of all secondary sexual characteristics */
							r.push(`${His}<span class="orange">NCS阻断了一切生长</span>，尽管过量的含雌激素生长激素正涌遍${his}全身。`);
						} else if (speedUpgrade === 52) {
							if (tank.boobs < 2000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 700;
							}
							if (tank.hips < 2 && random(1, 100) > 90) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips = Math.clamp(tank.hips + 2, -2, 2);
							}
							if (tank.butt < 6*rearQuirk && random(1, 100) > 70/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt += 2;
							}
						} else if (speedUpgrade === 18) {
							if (tank.boobs < 2000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 200;
							}
							if (tank.hips < 2 && random(1, 100) > 80) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 6*rearQuirk && random(1, 100) > 70/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						} else if (speedUpgrade === 9) {
							if (tank.boobs < 2000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速增大 ${his} 乳房。</span>`);
								tank.boobs += 50;
							}
							if (tank.hips < 2 && random(1, 100) > 80) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 6*rearQuirk && random(1, 100) > 90/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						} else if (speedUpgrade === 6) {
							if (tank.boobs < 2000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速促使 ${his} 乳房生长。</span>`);
								tank.boobs += 20;
							}
							if (tank.hips < 2 && random(1, 100) > 90) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 6*rearQuirk && random(1, 100) > 90/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						} else if (speedUpgrade === 5) {
							if (tank.boobs < 2000) {
								r.push(`含有过量雌激素的生长激素 <span class="green">迅速促使 ${his} 乳房生长。</span>`);
								tank.boobs += 10;
							}
							if (tank.hips < 2 && random(1, 100) > 95) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的髋部为分娩而变宽。</span>`);
								tank.hips++;
							}
							if (tank.butt < 6*rearQuirk && random(1, 100) > 90/rearQuirk) {
								r.push(`过量含雌激素的生长激素<span class="green">使${his}的臀部变得更加肥硕。</span>`);
								tank.butt++;
							}
						}
					} else if (tank.balls > 0) {
						tank.pubertyXY = 1;
						if (tank.hormoneBalance > -500) {
							tank.hormoneBalance -= 100;
						}
						if (tank.geneMods.NCS === 1) {
							/* NCS blocks hormonal growth of all secondary sexual characteristics */
							r.push(`${His}<span class="orange">NCS阻断了一切生长</span>，尽管过量的含睾酮生长激素正涌遍${his}全身。`);
						} else if (speedUpgrade === 52) {
							if (tank.balls < 6) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸生长，以增加精液产量。</span>`);
								tank.balls += 2;
							}
							if (tank.dick < 4 && random(1, 100) > 60) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						} else if (speedUpgrade === 18) {
							if (tank.balls < 6 && random(1, 100) > 50) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸生长，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 4 && random(1, 100) > 60) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						} else if (speedUpgrade === 9) {
							if (tank.balls < 6 && random(1, 100) > 60) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸膨胀，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 4 && random(1, 100) > 70) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick += 2;
							}
						} else if (speedUpgrade === 6) {
							if (tank.balls < 6 && random(1, 100) > 70) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸生长，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 4 && random(1, 100) > 80) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						} else if (speedUpgrade === 5) {
							if (tank.balls < 6 && random(1, 100) > 80) {
								r.push(`过量的睾酮激素导致<span class="green">使${his}的睾丸生长，以增加精液产量。</span>`);
								tank.balls++;
							}
							if (tank.dick < 4 && random(1, 100) > 90) {
								r.push(`过量的睾酮激素 <span class="green"> 导致 ${his} 阴茎肿胀。</span>`);
								tank.dick++;
							}
						}
					}
				}
			} else if (tank.incubatorSettings.reproduction === 1) {
				r.push(`${His}激素水平正被仔细调控，<span class="green">促使青春期提前。</span>`);
				if (tank.ovaries === 1) {
					tank.pubertyXX = 1;
					tank.hormoneBalance = 250;
					if (tank.geneMods.NCS === 1) {
						/* NCS blocks hormonal growth of all secondary sexual characteristics */
						r.push(`${His} <span class="orange">NCS 阻碍生长</span>，尽管额外摄入了雌激素。`);
					} else {
						// Inside the tank we cannot reach ridiculous sizes
						const origBoobs = tank.boobs;
						const boobsTarget = Math.min(tank.natural.boobs, 1200);
						if (tank.boobs < boobsTarget * 0.95) {
							tank.boobs += random(
								Math.floor(boobsTarget * 0.1),
								Math.floor(boobsTarget * 0.2)
							);
							// Once we reach max size, make regenerate the value, so we don't have any bias left over
							// from the random process before.
							if (tank.boobs >= boobsTarget * 0.95) {
								tank.boobs = random(boobsTarget * 0.95, boobsTarget * 1.05);
							}
						}
						if (tank.boobs < 400 && random(1, 100) > 60) {
							tank.boobs += 50;
						}
						if (tank.boobs > origBoobs) {
							r.push(`The added estrogen <span class="green">causes ${his} breasts to swell.</span>`);
						}
						if (tank.hips < 2 && random(1, 100) > 90) {
							r.push(`The added estrogen <span class="green">causes ${his} hips to widen.</span>`);
							tank.hips++;
						}
						if (tank.butt < 5 * rearQuirk && random(1, 100) > 80 / rearQuirk) {
							r.push(`The added estrogen <span class="green">causes ${his} butt to grow.</span>`);
							tank.butt++;
						}
					}
				} else if (tank.balls > 0) {
					tank.pubertyXY = 1;
					tank.hormoneBalance = -250;
					if (tank.geneMods.NCS === 1) {
						/* NCS blocks hormonal growth of all secondary sexual characteristics */
						r.push(`${His} <span class="orange">NCS blocks all growth</span> despite the added testosterone.`);
					} else {
						if (tank.balls < 3 && random(1, 100) > 80) {
							r.push(`The added testosterone <span class="green">causes ${his} balls to swell.</span>`);
							tank.balls++;
						}
						if (tank.dick < 3 && random(1, 100) > 60) {
							r.push(`The added testosterone <span class="green">causes ${his} penis to grow.</span>`);
							tank.dick++;
						}
					}
				}
				tank.readyOva = 0;
			} else {
				if (tank.hormoneBalance > 100) {
					tank.hormoneBalance -= 50;
				} else if (tank.hormoneBalance < -100) {
					tank.hormoneBalance += 50;
				}
				if (tank.balls > 0) {
					if (tank.balls > 1) {
						tank.balls -= 5;
					}
					if (tank.dick > 1) {
						tank.dick -= 5;
					}
					if (tank.balls <= 0) {
						tank.balls = 1;
					}
					if (tank.dick <= 0) {
						tank.dick = 1;
					}
				}
				if (tank.boobs > 0) {
					tank.boobs -= 500;
				}
				if (tank.butt > 0) {
					tank.butt -= 4;
				}
				tank.readyOva = 0;
			}
		} else {
			if (tank.hormoneBalance > 100) {
				tank.hormoneBalance -= 50;
			} else if (tank.hormoneBalance < -100) {
				tank.hormoneBalance += 50;
			}
			if (tank.balls > 0) {
				if (tank.balls > 1) {
					tank.balls -= 5;
				}
				if (tank.dick > 1) {
					tank.dick -= 5;
				}
				if (tank.balls <= 0) {
					tank.balls = 1;
				}
				if (tank.dick <= 0) {
					tank.dick = 1;
				}
			}
			if (tank.boobs > 0) {
				tank.boobs -= 500;
			}
			if (tank.butt > 0) {
				tank.butt -= 4;
			}
		}
		App.Events.addNode(entry, r, "div");

		if (tank.incubatorSettings.reproduction === 2) {
			tank.energy = 80;
			tank.need = 100;
		} else if (tank.incubatorSettings.reproduction === 1) {
			tank.energy = 50;
			tank.need = 20;
		} else {
			tank.energy = 0;
			tank.need = 0;
		}

		r = [];
		if (tank.incubatorSettings.pregAdaptation > 0 && tank.incubatorSettings.growTime > 0) {
			if (tank.incubatorSettings.pregAdaptationInWeek <= 0) {
				r.push(`${His} 到发布时，体格将足够成熟，因此培育器的生殖能力系统不会对其产生影响 ${him} 在当前设置下，因此未被使用。`);
			} else {
				r.push(`The incubator is working on adapting ${his} 腹部和生殖器官，以备将来怀孕。`);

				let weekAdapt = tank.incubatorSettings.pregAdaptationInWeek * speedUpgrade;
				if (isNaN(weekAdapt)) {
					/* NaN check AFTER multiply operation, against it result is critical here. Need to be absolutely sure about this operation, not about just tank property itself. This give me two very unpleasant hours to catch this */
					tank.incubatorSettings.pregAdaptationInWeek = (15000 / 2000 - tank.pregAdaptation) / tank.incubatorSettings.growTime;
				}
				weekAdapt = tank.incubatorSettings.pregAdaptationInWeek * speedUpgrade;
				/* Now it should be fine */
				weekAdapt *= 1 + (tank.incubatorSettings.reproduction / 5);
				weekAdapt *= 1 + (tank.hormoneBalance / 1500);
				tank.pregAdaptation += weekAdapt;
				/* here goes side effect from intense and extreme settings: */
				if (random(1, 100) <= (tank.incubatorSettings.pregAdaptationPower - 1) * (speedUpgrade / 2 + 1)) {
					switch (random(1, 9)) { /* side effect selection*/
						case 1:
							if (tank.preg > -2) {
								tank.preg = -2;
								r.push(`It caused <span class="red">reproductive damage</span> 当过度干预损害了器官时。`);
							}
							break;
						case 2:
							if (((tank.ovaries === 1 || tank.mpreg === 1) && tank.preg > -3) || (tank.balls > 0 && tank.ballType !== "sterile")) {
								if (tank.ovaries === 1 || tank.mpreg === 1) {
									tank.preg = -3;
								}
								if (tank.balls > 0) {
									tank.ballType = "sterile";
								}
								r.push(`It caused <span class="red">severe reproductive damage</span> 当激素过量导致相关器官停止运作时。`);
							}
							break;
						case 3:
							if (tank.lactation < 1) {
								tank.lactation = 1;
								r.push(`It has <span class="orange">triggered a hormonal disorder,</span> causing ${his} 乳腺开始分泌乳汁。`);
							}
							break;
						case 4:
							if (tank.bellySag < 100 || tank.bellySagPreg < 100) {
								tank.bellySag = 100;
								tank.bellySagPreg = 100;
								r.push(`It activated <span class="red">emergency protocols</span> when overpressure to ${his} 腹部组织和皮肤达到了临界水平。 ${His} 腹部已失去肌肉张力，开始明显下垂。`);
							}
							break;
						case 5:
							tank.health.condition -= 15;
							r.push(`Overzealous prodding caused some <span class="red">internal bleeding.</span>`);
							break;
						case 6:
							if (tank.weight < 200) {
								tank.weight += 50;
								r.push(`An unexpected shift in hormones spurred <span class="red">massive weight gain</span> 在它被修正之前。`);
							}
							break;
						case 7:
							if (tank.weight > -100) {
								tank.weight -= 50;
								r.push(`An unexpected shift in hormones spurred <span class="red">massive weight loss</span> 在它被修正之前。`);
							}
							break;
						case 8:
							tank.boobs += 5000;
							tank.boobShape = BreastShape.SAGGY;
							r.push(`An unexpected shift in hormones encouraged <span class="green">explosive breast growth</span> 在它被修正之前。`);
							break;
						case 9:
							if (tank.hips < 3) {
								tank.hips = 3;
								r.push(`骨骼重建软件发生故障，导致它 <span class="green">overwiden ${his} hips.</span>`);
							}
							break;
					}
				}
			}
		}
		App.Events.addNode(entry, r, "div");

		if (tank.preg > 0) {
			App.UI.DOM.appendNewElement("span", entry, `培育箱正显示一条警报，提示 ${he} may be pregnant.`, 'red');
		}

		tank.weight = Math.clamp(tank.weight, -100, 200);
		tank.muscles = Math.clamp(tank.muscles, -100, 100);
		tank.dick = Math.clamp(tank.dick, 0, 10);
		tank.hips = Math.clamp(tank.hips, -2, 3);
		tank.balls = Math.clamp(tank.balls, 0, 40);
		tank.boobs = Math.clamp(tank.boobs, 10, 30000);
		tank.butt = Math.clamp(tank.butt, 0, 20);
		tank.height = Math.clamp(tank.height, 0, 274);
		tank.hormoneBalance = Math.clamp(tank.hormoneBalance, -500, 500);
		tank.foreskin = tank.dick;	/* simple, clean way of making sure foreskins and scrotums grow appropriately */
		tank.scrotum = tank.balls;	/* if we want dicks/balls to outgrow foreskins/scrotums, this will have to be removed */
		if (tank.pubertyXX === 1) {	/* workaround due to puberty() being skipped */
			tank.pubertyAgeXX = tank.physicalAge - 1;
			tank.geneticQuirks.gigantomastia = Math.min(tank.geneticQuirks.gigantomastia, 2);
			tank.geneticQuirks.macromastia = Math.min(tank.geneticQuirks.macromastia, 2);
			tank.geneticQuirks.galactorrhea = Math.min(tank.geneticQuirks.galactorrhea, 2);
		}
		if (tank.pubertyXY === 1) {
			tank.pubertyAgeXY = tank.physicalAge - 1;
			tank.geneticQuirks.galactorrhea = Math.min(tank.geneticQuirks.galactorrhea, 2);
		}
	}

	return {
		before: frag,
		slaves: [],
		after: new DocumentFragment(),
	};
};
