App.EndWeek.Rules = {};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.attractionDiscovery = function(slave) {
	const el = new DocumentFragment();
	let color;
	let text;
	if (slave.attrXY <= 5) {
		color = "red";
		text = "disgusted by men";
	} else if (slave.attrXY <= 15) {
		color = "red";
		text = "turned off by men";
	} else if (slave.attrXY <= 35) {
		color = "red";
		text = `对男性没有性趣`;
	} else if (slave.attrXY <= 65) {
		text = `indifferent to men`;
	} else if (slave.attrXY <= 85) {
		color = "green";
		text = `attracted to men`;
	} else if (slave.attrXY <= 95) {
		color = "green";
		text = "aroused by men";
	} else {
		color = "green";
		text = "passionate about men";
	}
	App.UI.DOM.appendNewElement("span", el, text, color);
	el.append(` and `);
	if (slave.attrXX <= 5) {
		color = "red";
		text = `disgusted by women.`;
	} else if (slave.attrXX <= 15) {
		color = "red";
		text = `对女性提不起兴趣。`;
	} else if (slave.attrXX <= 35) {
		color = "red";
		text = `对女性没有性趣。`;
	} else if (slave.attrXX <= 65) {
		text = `indifferent to women.`;
	} else if (slave.attrXX <= 85) {
		color = "green";
		text = `attracted to women.`;
	} else if (slave.attrXX <= 95) {
		color = "green";
		text = `aroused by women.`;
	} else {
		color = "green";
		text = `passionate about women.`;
	}
	App.UI.DOM.appendNewElement("span", el, text, color);
	return el;
};
/**
 *
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.EndWeek.Rules.playerFetishPlay = function(slave) {
	const {him, his} = getPronouns(slave);
	const r = [];
	if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		switch (slave.fetish) {
			case Fetish.SUBMISSIVE:
				r.push(`按住${him}并`);
				if (slave.vagina <= 0 && slave.anus <= 0) {
					r.push(`use ${his} body`);
				} else {
					r.push(`fuck ${him}`);
				}
				break;
			case Fetish.CUMSLUT:
				if (V.PC.dick !== 0) {
					r.push(`cum in ${his} mouth`);
				} else {
					r.push(`把你的穿戴式假阳具用在${his}的嘴上`);
				}
				break;
			case Fetish.HUMILIATION:
				r.push(`在公共场合使用${him}`);
				break;
			case Fetish.BUTTSLUT:
				r.push(`fuck ${his} butt`);
				break;
			case Fetish.BOOBS:
				r.push(`fondle ${his} breasts`);
				if (slave.lactation > 0) {
					slave.lactationDuration = 2;
					slave.boobs -= slave.boobsMilk;
					slave.boobsMilk = 0;
				}
				break;
			case Fetish.SADIST:
				r.push(`让${him}帮你虐待其他奴隶`);
				break;
			case Fetish.MASOCHIST:
				r.push(`hurt ${him}`);
				break;
			case Fetish.DOM:
				r.push(`让${him}帮你使用其他奴隶`);
				break;
			case Fetish.PREGNANCY:
				if (isFertile(slave, !fertKnown(slave)) && !isMenstruating(slave) && V.PC.dick !== 0) {
					r.push(`让${him}怀上孩子`);
				} else if (slave.bellyPreg >= 1500 || slave.bellyImplant >= 1500) {
					r.push(`享受 ${his} 丰满诱人的曲线`);
				} else {
					r.push(`breed ${him}`);
				}
				break;
			default:
				r.push(`fuck ${him}`);
		}
	} else {
		r.push(`fuck ${him}`);
	}
	return r.join(" ");
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.playerEnergy = function(slave) {
	const el = new DocumentFragment();
	const {he, him, his, himself, wife} = getPronouns(slave);
	const currentDeferredNeed = V.PC.deferredNeed;
	if (isPlayerFrigid()) {
		el.append(`你没有性欲，但 `);
		if (slave.relationship === -3) {
			el.append(`尽你所能保持你的${wife} `);
			if (slave.devotion < -20) {
				el.append(`满足，即使 ${he} 并不想要。 `);
			} else {
				el.append(`satisfied. `);
			}
			slave.need -= 20;
			el.append(SimpleSexAct.Player(slave, 2));
			V.PC.deferredNeed -= 5;
		} else {
			el.append(`有义务帮助${him}达到高潮。你机械地为${him}服务，用手让${him}达到高潮，以缓解一些紧张。`);
			slave.need -= 10;
			if (slave.need > slave.energy / 2) {
				el.append(`这还不够，并且${he}离开时欲火中烧，`);
				App.UI.DOM.appendNewElement("span", el, `reducing ${his} trust `, "gold");
				el.append(`in you. `);
				slave.trust -= 1;
			}
		}
	} else if (App.EndWeek.saVars.freeSexualEnergy > 0) {
		if (App.EndWeek.saVars.freeSexualEnergy === 3) {
			el.append(`你有过剩的性欲需要发泄，即使${he}没有要求，而且${he} `);
			if (slave.devotion < -20) {
				App.UI.DOM.appendNewElement("span", el, `hates ${himself} `, "hotpink");
				el.append(`因为 ${he} 常因你用 ${his} 的身体满足需求而性奋。`);
			} else if (slave.devotion <= 50 || slave.trust <= 20) {
				App.UI.DOM.appendNewElement("span", el, `习惯于做性奴隶 `, "hotpink");
				el.append(`每次 ${he} 达到高潮时，你使用 ${him}。`);
			} else {
				App.UI.DOM.appendNewElement("span", el, `eagerly looks forward `, "hotpink");
				el.append(`为了每一个${he}与你共享的高潮。 `);
			}
			slave.devotion += 2;
			slave.need = 0;
			el.append(SimpleSexAct.Player(slave, 10));
			V.PC.deferredNeed -= 20;
		} else if (App.EndWeek.saVars.freeSexualEnergy === 2) {
			el.append(`你有额外的性能量，可以随时fuck ${him}`);
			if (slave.relationship === -3) {
				el.append(`你注意到${his}需要，`);
			} else if (slave.devotion < 20) {
				el.append(`${he}强迫${himself}开口询问， `);
			} else {
				el.append(`${he} asks, `);
			}
			el.append(`and ${he} is `);
			App.UI.DOM.appendNewElement("span", el, `sexually dependent `, "hotpink");
			el.append(`on you. `);
			slave.devotion += 1;
			slave.need -= 40;
			el.append(SimpleSexAct.Player(slave, 5));
			V.PC.deferredNeed -= 10;
		} else if (slave.relationship === -3) {
			el.append(`你剩余的性精力不多，但你确保让${wife}的需求保持在 `);
			if (slave.devotion < -20) {
				el.append(`介意，即使${he}并不想要它。`);
			} else {
				el.append(`心思。 `);
			}
			slave.need -= 40;
			el.append(SimpleSexAct.Player(slave, 5));
			V.PC.deferredNeed -= 10;
		} else {
			el.append(`你的剩余性精力不多，偶尔${he}会徒劳地索求。`);
			slave.need -= 20;
			el.append(SimpleSexAct.Player(slave, 2));
			V.PC.deferredNeed -= 5;
		}
	} else {
		el.append(`你没有多余的性爱精力，${he}只是徒劳地请求，`);
		App.UI.DOM.appendNewElement("span", el, `reducing ${his} trust `, "gold");
		el.append(`in you. `);
		slave.trust -= 1;
	}
	if (V.debugMode) {
		el.append(`旧：${currentDeferredNeed}，新：${V.PC.deferredNeed}。`);
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.playerDiscoversFetish = function(slave) {
	const el = new DocumentFragment();
	const {he, him, his} = getPronouns(slave);
	if (slave.fetishKnown === 0) {
		if (App.EndWeek.saVars.freeSexualEnergy > random(0, 5)) {
			slave.fetishKnown = 1;
			el.append(`你发现当${he}做这件事时真的很喜欢`);
			switch (slave.fetish) {
				case Fetish.SUBMISSIVE:
					el.append(`抓住${him}并将其按住，然后 fuck ${him}； `);
					App.UI.DOM.appendNewElement("span", el, `${he} 是个顺从者！`, ["lightcoral"]);
					break;
				case Fetish.CUMSLUT:
					if (V.PC.dick !== 0) {
						el.append(`精液进入 ${his} 的口中; `);
						App.UI.DOM.appendNewElement("span", el, `${he}'s a cumslut!`, ["lightcoral"]);
					} else {
						el.append(`把你的穿戴式假阳具塞进${his}的嘴里；`);
						App.UI.DOM.appendNewElement("span", el, `${he}'s a cumslut!`, ["lightcoral"]);
					}
					break;
				case Fetish.HUMILIATION:
					el.append(`在公共场合使用${him}； `);
					App.UI.DOM.appendNewElement("span", el, `${he} 有羞辱癖！`, ["lightcoral"]);
					break;
				case Fetish.BUTTSLUT:
					if (canDoAnal(slave)) {
						el.append(`fuck ${his} butt; `);
					} else {
						el.append(`tease ${his} anus; `);
					}
					App.UI.DOM.appendNewElement("span", el, `${he}是个肛交奴隶！`, ["lightcoral"]);
					break;
				case Fetish.BOOBS:
					el.append(`fondle ${his} breasts; `);
					App.UI.DOM.appendNewElement("span", el, `${he}是个胸部癖！`, ["lightcoral"]);
					break;
				case Fetish.SADIST:
					el.append(`let ${him} help you abuse other slaves; `);
					App.UI.DOM.appendNewElement("span", el, `${he}'s a sadist!`, ["lightcoral"]);
					break;
				case Fetish.MASOCHIST:
					el.append(`hurt ${him}; `);
					App.UI.DOM.appendNewElement("span", el, `${he} 是个受虐狂！`, ["lightcoral"]);
					break;
				case Fetish.DOM:
					el.append(`let ${him} help you use other slaves; `);
					App.UI.DOM.appendNewElement("span", el, `${he}'s dominant!`, ["lightcoral"]);
					break;
				case Fetish.PREGNANCY:
					if (V.PC.dick !== 0) {
						if (slave.mpreg === 0) {
							el.append(`come `);
							if (canDoVaginal(slave)) {
								el.append(`inside `);
							} else {
								el.append(`on `);
							}
							el.append(`${him}; `);
							App.UI.DOM.appendNewElement("span", el, `${he} 有怀孕癖！`, ["lightcoral"]);
						} else {
							el.append(`come `);
							if (canDoAnal(slave)) {
								el.append(`inside `);
							} else {
								el.append(`on `);
							}
							el.append(`${him}; `);
							App.UI.DOM.appendNewElement("span", el, `${he} 有怀孕癖！`, ["lightcoral"]);
						}
					} else {
						el.append(`说脏话并称${him}为母亲；`);
						App.UI.DOM.appendNewElement("span", el, `${he} 有怀孕癖！`, ["lightcoral"]);
					}
					break;
				default:
					if (canDoVaginal(slave) && slave.vagina === 0) {
						el.append(`touch ${him}; `);
					} else {
						el.append(`fuck ${him}; `);
					}
					App.UI.DOM.appendNewElement("span", el, `${he}的性取向很正常。`, ["lightcoral"]);
			}
		}
	}
	/* closes fetish discovery */
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.playerDrugEffects = function(slave) {
	const el = new DocumentFragment();
	const {He, His,
		he, him, his} = getPronouns(slave);
	if (slave.balls > 0) {
		if (slave.drugs === Drug.GROWTESTICLE || slave.drugs === Drug.INTENSIVETESTICLE) {
			if (slave.devotion > 20 || slave.trust < -20) {
				if (slave.hormoneBalance >= 100) {
					el.append(`${He} 看起来无法从 ${his} 极度肿胀的睾丸中在一次高潮中释放出足够的精液来缓解压力： `);
					if (slave.dick) {
						el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
					} else {
						el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
					}
					el.append(`这迫使${him}每天多次来找你释放，而且${he} `);
					App.UI.DOM.appendNewElement("span", el, `is desperately reliant `, "mediumaquamarine");
					if (slave.anus > 0 && canDoAnal(slave) && App.EndWeek.saVars.freeSexualEnergy > 0) {
						el.append(`on your `);
						if (V.PC.dick === 0) {
							el.append(`strap-on `);
						} else {
							el.append(`penis `);
						}
						el.append(`在 ${his} 的屁股里作为缓解的来源。`);
					} else {
						el.append(`on you for relief. `);
					}
					slave.trust += 2;
				} else {
					el.append(`${His}肿胀得厉害的睾丸迫使${him}每天好几次来找你释放，而且${he} `);
					App.UI.DOM.appendNewElement("span", el, `learns to rely `, "mediumaquamarine");
					if (slave.anus > 0 && canDoAnal(slave) && App.EndWeek.saVars.freeSexualEnergy > 0) {
						el.append(`on your `);
						if (V.PC.dick === 0) {
							el.append(`strap-on `);
						} else {
							el.append(`penis `);
						}
						el.append(`在 ${his} 的屁股里作为缓解的来源。`);
					} else {
						el.append(`on you for relief. `);
					}
					slave.trust += 1;
				}
			} else {
				el.append(`${He} 拒绝来找你帮忙处理 ${his} 肿胀得厉害的睾丸，无论 ${he} 憋得多难受。这种强烈的胀痛只会 `);
				App.UI.DOM.appendNewElement("span", el, `让 ${him} 更讨厌你。`, "mediumorchid");
				slave.devotion -= 1;
			}
		} else if (slave.drugs === Drug.HYPERTESTICLE) {
			if (slave.devotion > 20 || slave.trust < -20) {
				if (slave.hormoneBalance >= 100) {
					el.append(`${He} 看来无法从 ${his} 那个异常肿胀的睾丸中在一次高潮中排出足够的精液来缓解压力： `);
					if (slave.dick) {
						el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
					} else {
						el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
					}
					el.append(`这迫使${him}每天多次来找你释放，而且${he} `);
					App.UI.DOM.appendNewElement("span", el, `is desperately reliant `, "mediumaquamarine");
					if (slave.anus > 0 && canDoAnal(slave) && App.EndWeek.saVars.freeSexualEnergy > 0) {
						el.append(`on your `);
						if (V.PC.dick === 0) {
							el.append(`strap-on `);
						} else {
							el.append(`penis `);
						}
						el.append(`在 ${his} 的屁股里作为缓解的来源。`);
					} else {
						el.append(`on you for relief. `);
					}
					slave.trust += 2;
				} else {
					el.append(`${His}骇人肿胀的睾丸迫使${him}每天来找你释放几十次，而且${he} `);
					App.UI.DOM.appendNewElement("span", el, `is desperately reliant `, "mediumaquamarine");
					if (slave.anus > 0 && canDoAnal(slave) && App.EndWeek.saVars.freeSexualEnergy > 0) {
						el.append(`on your `);
						if (V.PC.dick === 0) {
							el.append(`strap-on `);
						} else {
							el.append(`penis `);
						}
						el.append(`在 ${his} 的屁股里作为缓解的来源。`);
					} else {
						el.append(`on you for relief. `);
					}
					slave.trust += 1;
				}
			} else {
				el.append(`${He}拒绝就${his}肿胀得怪异的睾丸来找你帮忙，无论${he}变得多么憋胀疼痛。这种强烈的憋胀只会 `);
				App.UI.DOM.appendNewElement("span", el, `让 ${him} 更恨你。`, "mediumorchid");
				slave.devotion -= 3;
			}
		}
	}
	if (slave.drugs === Drug.SUPERFERTILITY && canImpreg(slave, V.PC)) { // Check is fine here for fert known as this represents slave in heat
		if (slave.devotion > 20 || slave.trust < -20) {
			el.append(`${His}的生殖系统超负荷运转，导致${him}每天来找你受精好几次；${he} `);
			App.UI.DOM.appendNewElement("span", el, `desperately hopes `, "mediumaquamarine");
			el.append(`为了你的种子在${his}子宫中扎根的那一天。 `);
			slave.trust += 1;
		}
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.masturbationFetishPlay = function(slave) {
	const el = new DocumentFragment();
	const {he, his, himself} = getPronouns(slave);
	if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		if (slave.fetish === Fetish.SUBMISSIVE) {
			el.append(`经常假装被按住并遭到支配。`);
		} else if (slave.fetish === Fetish.CUMSLUT) {
			if (slave.dick > 5) {
				el.append(`喜欢给 ${himself} 口交。`);
			} else if (slave.dick > 0) {
				el.append(`喜欢舔食${his}自己的精液。 `);
			} else {
				el.append(`总是把玩偶放在 ${his} 的嘴里。`);
			}
		} else if (slave.fetish === Fetish.HUMILIATION) {
			el.append(`通常公开这么做，让所有人都看到。 `);
		} else if (slave.fetish === Fetish.BUTTSLUT) {
			if (slave.anus > 0) {
				el.append(`通常用能找到的最大的 dildo ${he} 捣 ${his} 的屁股。`);
			} else {
				el.append(`喜欢摆弄${his}的处女后穴。 `);
			}
		} else if (slave.fetish === Fetish.BOOBS) {
			el.append(`对${his}的乳房和乳头格外关注。`);
			if (slave.lactation > 0) {
				slave.lactationDuration = 2;
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			} else {
				el.append(induceLactation(slave));
			}
		} else if (slave.fetish === Fetish.SADIST) {
			el.append(`经常对${himself}发出威胁。`);
		} else if (slave.fetish === Fetish.MASOCHIST) {
			el.append(`经常假装被按住并被强行强奸。`);
		} else if (slave.fetish === Fetish.DOM) {
			el.append(`通常假装支配${himself}。`);
		} else if (slave.fetish === Fetish.PREGNANCY) {
			if (slave.belly > 1500) {
				el.append(`这样做时总是揉弄并挑逗 ${his} ${bellyAdjective(slave)} 的肚子。`);
			} else if (isItemAccessible.entry("a small empathy belly", "bellyAccessory")) {
				el.append(`经常绑上假孕肚来增强${his}的乐趣。 `);
			} else {
				el.append(`经常假装是 `);
				if (slave.balls > 0) {
					el.append(`让女孩怀孕。 `);
				} else {
					el.append(`getting knocked up. `);
				}
			}
		} else if (slave.energy > 95) {
			el.append(`努力在一次会话中达到与 ${he} 一样多的高潮。`);
		} else {
			el.append(`迅速完事并继续。 `);
		}
	} else if (slave.energy > 95) {
		el.append(`努力在一次会话中达到与 ${he} 一样多的高潮。`);
	} else {
		el.append(`迅速完事并继续。 `);
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.masturbationDiscoversFetish = function(slave) {
	const el = new DocumentFragment();
	const {he, him, his, himself} = getPronouns(slave);
	if (slave.fetishKnown === 0 && random(1, 20) === 1) {
		slave.fetishKnown = 1;
		el.append(`然而，你开始注意到${his}幻想中的一个趋势：`);
		if (slave.fetish === Fetish.SUBMISSIVE) {
			el.append(`${he} 喜欢把${himself}绑起来，并对${himself}颐指气使；`);
			App.UI.DOM.appendNewElement("span", el, `${he} 是个顺从者！`, ["lightcoral"]);
		} else if (slave.fetish === Fetish.CUMSLUT) {
			if (slave.dick > 0) {
				el.append(`${he} 经常在 ${he} 完成后吃掉 ${his} 自己的精液; `);
				App.UI.DOM.appendNewElement("span", el, `${he}'s a cumslut!`, ["lightcoral"]);
			} else {
				el.append(`${he}喜欢在${his}口中放些东西，任何东西，当${he}自慰时； `);
				App.UI.DOM.appendNewElement("span", el, `${he}'s a cumslut!`, ["lightcoral"]);
			}
		} else if (slave.fetish === Fetish.HUMILIATION) {
			el.append(`${he} 倾向于在别人可能撞见 ${him} 的地方自慰；`);
			App.UI.DOM.appendNewElement("span", el, `${he} 有羞辱癖！`, ["lightcoral"]);
		} else if (slave.fetish === Fetish.BUTTSLUT) {
			el.append(`${he}总是特别关注${his}的屁眼； `);
			App.UI.DOM.appendNewElement("span", el, `${he}是个肛交奴隶！`, ["lightcoral"]);
		} else if (slave.fetish === Fetish.BOOBS) {
			el.append(`${he} 总是会抚摸 ${his} 的乳头； `);
			App.UI.DOM.appendNewElement("span", el, `${he}是个胸部癖！`, ["lightcoral"]);
			if (slave.lactation > 0) {
				slave.lactationDuration = 2;
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			} else {
				el.append(induceLactation(slave));
			}
		} else if (slave.fetish === Fetish.SADIST) {
			el.append(`${he}往往会威胁${his}的玩具；`);
			App.UI.DOM.appendNewElement("span", el, `${he}'s a sadist!`, ["lightcoral"]);
		} else if (slave.fetish === Fetish.MASOCHIST) {
			el.append(`${he} 经常虐待 ${himself}；`);
			App.UI.DOM.appendNewElement("span", el, `${he} 是个受虐狂！`, ["lightcoral"]);
		} else if (slave.fetish === Fetish.DOM) {
			el.append(`${he}有时会对${his}的玩具颐指气使；`);
			App.UI.DOM.appendNewElement("span", el, `${he}'s dominant!`, ["lightcoral"]);
		} else if (slave.fetish === Fetish.PREGNANCY) {
			el.append(`${he} 经常假装要么怀孕、要么已经怀孕，要么让别人怀孕； `);
			App.UI.DOM.appendNewElement("span", el, `${he} 有怀孕癖！`, ["lightcoral"]);
		} else if (slave.energy > 95) {
			el.append(`${he} 总是欲火焚身； `);
			App.UI.DOM.appendNewElement("span", el, `${he}'s a nympho!`, ["lightcoral"]);
		} else {
			App.UI.DOM.appendNewElement("span", el, `它们极其平凡。`, ["lightcoral"]);
		}
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.masturbationDrugEffects = function(slave) {
	const el = new DocumentFragment();
	const {
		He, His,
		he, him, his, himself
	} = getPronouns(slave);

	if (slave.balls > 0) {
		if (slave.drugs === Drug.GROWTESTICLE || slave.drugs === Drug.INTENSIVETESTICLE) {
			if (slave.hormoneBalance >= 100) {
				el.append(`${He} 看来无法从 ${his} 那个极其肿胀的睾丸中在一次高潮中排出足够的精液来缓解压力： `);
				if (slave.dick) {
					el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
				} else {
					el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
				}
				el.append(`${He} 每次 masturbate 的频率和 ${he} 一样，但 `);
				App.UI.DOM.appendNewElement("span", el, `can't find relief.`, "mediumorchid");
				slave.devotion--;
			} else {
				el.append(`${His} 的睾丸严重肿胀，迫使 ${him} 每天多次手淫，培养出对性的强烈需求，`);
				App.UI.DOM.appendNewElement("span", el, `${he} 无法满足。`, "mediumorchid");
				slave.devotion -= 1;
			}
		} else if (slave.drugs === Drug.HYPERTESTICLE) {
			if (slave.hormoneBalance >= 100) {
				el.append(`${He} 看来无法从 ${his} 那个异常肿胀的睾丸中在一次高潮中排出足够的精液来缓解压力： `);
				if (slave.dick) {
					el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
				} else {
					el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
				}
				el.append(`${He} 不停地自慰，但 `);
				App.UI.DOM.appendNewElement("span", el, `can't find relief. `, "mediumorchid");
				slave.devotion -= 3;
			} else {
				el.append(`${His}巨大肿胀的睾丸迫使${him}不断自慰，培养出一种对性需求的渴望，`);
				App.UI.DOM.appendNewElement("span", el, `${he} 无法满足。`, "mediumorchid");
				slave.devotion -= 1;
			}
			if (slave.energy > 40) {
				el.append(`持续的高潮逐渐失去了冲击力， `);
				App.UI.DOM.appendNewElement("span", el, `削弱 ${his} 的性欲。`, ["libido", "dec"]);
				slave.energy -= 2;
			}
		}
	}
	if (slave.drugs === Drug.SUPERFERTILITY && canGetPregnant(slave)) { // Preg check here is fine, as it represents slave in heat.
		el.append(`${His}生殖系统正超负荷运转，`);
		if (slave.dick > 9) {
			el.append(`leaving ${him} `);
			App.UI.DOM.appendNewElement("span", el, `desperately fucking ${himself}`, "mediumorchid");
			el.append(` 为了怀孕，自从 `);
			App.UI.DOM.appendNewElement("span", el, `你不会 ${(V.PC.dick !== 0) ? `give ${him}` : `let ${him} find`} the dick ${he} needs. `, "gold");
			tryKnockMeUp(slave, 5, 2, slave);
			if (slave.mpreg === 1 && slave.anus === 0) {
				App.UI.DOM.appendNewElement("span", el, `${He} 是如此痴迷于婴儿，以至于 ${he} 拿 ${his} 自己的肛门处女膜。`, "lime");
				slave.anus++;
			} else if (slave.vagina === 0) {
				App.UI.DOM.appendNewElement("span", el, `${He} 对生孩子如此痴迷，${he} 夺走了 ${his} 自己的童贞。`, "lime");
				slave.vagina++;
			}
			slave.devotion -= 3;
			slave.trust -= 2;
		} else if (slave.devotion >= -20) {
			el.append(`leaving ${him} `);
			App.UI.DOM.appendNewElement("span", el, `completely unfulfilled`, "mediumorchid");
			el.append(` since `);
			App.UI.DOM.appendNewElement("span", el, `你不会 ${(V.PC.dick !== 0) ? `give ${him}` : `let ${him} find`} the dick ${he} needs. `, "gold");

			slave.devotion -= 3;
			slave.trust -= 2;
		} else {
			el.append(`让${him}渴望被彻底播种 `);
			App.UI.DOM.appendNewElement("span", el, `那是你禁止${him}拥有的。`, "mediumorchid");
			slave.devotion -= 3;
		}
	}
	if (slave.energy > 60) {
		el.append(`${His} chronic masturbation `);
		App.UI.DOM.appendNewElement("span", el, `steadily dulls`, ["libido", "dec"]);
		el.append(` ${his} sexual pleasure. `);
		slave.energy--;
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.rapeFetish = function(slave) {
	const el = new DocumentFragment();
	const {
		His, He,
		he, him, his
	} = getPronouns(slave);
	const who = (slave.rules.release.slaves === 1) ? "other slaves" : `${his} family`;
	const familyOnly = slave.rules.release.slaves !== 1;
	/* should be the only two choices if we get here */
	if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		if (slave.fetish === Fetish.SUBMISSIVE) {
			el.append(`恳求 ${who} 操 ${him}。`);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						App.UI.DOM.appendNewElement("span", el, `${His} 的屁眼变松了 `, "lime");
						el.append(`在与其他奴隶发生性关系时，因为大多数 ${he} 引诱出支配性肛交的阴茎都非常大。`);
						slave.anus++;
						seX(slave, "anal", "slaves", "penetrative", 3);
					}
				}
				if (App.EndWeek.saVars.averageDick > 5) {
					if (slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`由于${he}引诱来猛烈抽插的大多数奴隶都极其天赋异禀，`);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina++;
							seX(slave, "vaginal", "slaves", "penetrative", 3);
						}
					}
				}
			}
			SimpleSexAct.Slave(slave, 7);
		} else if (slave.fetish === Fetish.CUMSLUT) {
			el.append(`吮吸或被任何……吮吸`);
			if (slave.rules.release.slaves === 1) {
				el.append(`slave `);
			} else {
				el.append(`relative `);
			}
			el.append(`${he} fancies. `);
			seX(slave, "oral", "slaves", "penetrative", random(5, 15));
		} else if (slave.fetish === Fetish.HUMILIATION) {
			el.append(`要求 ${who} 让 ${him} 在公共场合操他们。`);
			if (!slave.rivalry) {
				const rival = randomRapeRivalryTarget(slave, (s) => (s.devotion <= 20 && s.trust < -20));
				if (rival) {
					el.append(`由于渴望刺激，${he} 屡次强迫不情愿的 ${SlaveFullName(rival)} 在公共场合与 ${him} 发生性关系。${rival.slaveName} 对此心怀怨恨，而 ${slave.slaveName} 持续遭受的性虐待 `);
					App.UI.DOM.appendNewElement("span", el, `starts a rivalry`, "lightsalmon");
					el.append(` between them. `);
					slave.rivalry = 1;
					rival.rivalry = 1;
					slave.rivalryTarget = rival.ID;
					rival.rivalryTarget = slave.ID;
					SimpleSexAct.Slave(rival, 4);
					if (canPenetrate(rival)) {
						seX(slave, "penetrative", "slaves", "penetrative", random(1, 3));
					}
					if (!App.Utils.sexAllowed(slave, rival)) {
						el.append(`由于规则不允许${slave.slaveName}和${rival.slaveName}发生性关系，${he}是 `);
						App.UI.DOM.appendNewElement("span", el, `severely punished.`, "yellow");
						slave.trust -= 4;
					}
				}
			}
			SimpleSexAct.Slave(slave, 4);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(1, 3));
			}
		} else if (slave.fetish === Fetish.BUTTSLUT && canDoAnal(slave)) {
			el.append(`要求 ${who} 穿透 ${his} 的肛门。`);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						el.append(`由于大多数奴隶 ${he} 要求肛交的都极为阳具粗大，`);
						App.UI.DOM.appendNewElement("span", el, `${his}的屁眼被撑开。`, "lime");
						slave.anus += 1;
					}
				}
			}
			seX(slave, "anal", "slaves", "penetrative", random(5, 12));
		} else if (slave.fetish === Fetish.BOOBS) {
			el.append(`要求 ${who} 按摩 ${his} 的乳房。`);
			if (slave.lactation > 0) {
				slave.lactationDuration = 2;
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			} else {
				el.append(induceLactation(slave));
			}
			seX(slave, "mammary", "slaves", "penetrative", random(10, 25));
		} else if (slave.fetish === Fetish.SADIST) {
			el.append(`迫使最不情愿的 `);
			if (slave.rules.release.slaves === 1) {
				el.append(`slaves `);
			} else {
				el.append(`${his}家族的成员 `);
			}
			el.append(`to let ${him} fuck them. `);
			if (!slave.rivalry) {
				const rival = randomRapeRivalryTarget(slave, (s) => { return (s.devotion <= 50 && s.sexualFlaw !== SexualFlaw.NONE); });
				if (rival) {
					el.append(`${He}盯上了${SlaveFullName(rival)}，${slave.slaveName}有着可被利用的性方面的缺陷。${He}施虐般地 `);
					if (rival.sexualFlaw === SexualFlaw.HATESORAL) {
						el.append(`强奸这个可怜奴隶的脸`);
						if (!canAchieveErection(slave)) {
							el.append(` with `);
							if (hasAnyArms(slave)) {
								el.append(`${his} fingers`);
							} else {
								el.append(`a strap-on`);
							}
						}
						el.append(`. ${rival.slaveName} 讨厌口交`);
					} else if (rival.sexualFlaw === SexualFlaw.HATESPEN && canDoVaginal(rival)) {
						el.append(`强奸这个可怜奴隶的阴道`);
						if (!canAchieveErection(slave)) {
							el.append(` with `);
							if (hasAnyArms(slave)) {
								el.append(`${his} fingers`);
							} else {
								el.append(`a strap-on`);
							}
						}
						el.append(`. ${rival.slaveName} 讨厌插入`);
					} else if ((rival.sexualFlaw === SexualFlaw.HATESANAL || rival.sexualFlaw === SexualFlaw.HATESPEN) && canDoAnal(rival)) {
						el.append(`强奸这个可怜奴隶的屁股`);
						if (!canAchieveErection(slave)) {
							el.append(` with `);
							if (hasAnyArms(slave)) {
								el.append(`${his} fingers`);
							} else {
								el.append(`a strap-on`);
							}
						}
						el.append(`. ${rival.slaveName} 憎恨肛交`);
					} else if (rival.sexualFlaw === SexualFlaw.SHAMEFAST) {
						el.append(`在公众场合强奸这个可怜的奴隶。${rival.slaveName}感到极度羞耻`);
					} else if (rival.sexualFlaw === SexualFlaw.IDEAL) {
						const {him2} = getPronouns(rival).appendSuffix("2");
						el.append(`每次${he}抓住${him2}表现得浪漫时，都会虐待那个贫穷的奴隶。${rival.slaveName}仍然很理想主义`);
					} else {
						el.append(`每次 ${he} 有机会就虐待那个贫穷的奴隶，`);
					}
					el.append(` 以及性虐待 `);
					App.UI.DOM.appendNewElement("span", el, `starts a rivalry`, "lightsalmon");
					el.append(` between them. `);
					slave.rivalry = 1;
					rival.rivalry = 1;
					slave.rivalryTarget = rival.ID;
					rival.rivalryTarget = slave.ID;
					SimpleSexAct.Slave(rival, 4);
					if (canPenetrate(rival)) {
						seX(slave, "penetrative", "slaves", "penetrative", random(1, 3));
					}
					if (!App.Utils.sexAllowed(slave, rival)) {
						el.append(`由于规则不允许${slave.slaveName}和${rival.slaveName}发生性关系，${he}是 `);
						App.UI.DOM.appendNewElement("span", el, `severely punished.`, "yellow");
						slave.trust -= 4;
					}
				}
			}
			SimpleSexAct.Slave(slave, 4);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(1, 3));
			}
		} else if (slave.fetish === Fetish.MASOCHIST) {
			el.append(`要求${who}伤害${him}。 `);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						App.UI.DOM.appendNewElement("span", el, `${His} 的屁眼变松了 `, "lime");
						el.append(`在与阳具硕大的奴隶性交时，因为${he}常常依靠疼痛肛交来满足${his}的需求。`);
						seX(slave, "anal", "slaves", "penetrative", 3);
						slave.anus += 1;
					}
				}
				if (App.EndWeek.saVars.averageDick > 5) {
					if (slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`由于 ${he} 通常要求那些阴茎粗大的奴隶狠狠地性交 ${him}，直到 ${his} 的阴道感到疼痛，`);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina += 1;
							seX(slave, "vaginal", "slaves", "penetrative", 3);
						}
					}
				}
			}
			SimpleSexAct.Slave(slave, 12);
		} else if (slave.fetish === Fetish.DOM) {
			el.append(`迫使 ${who} 服从 ${him}。`);
			if (!slave.rivalry) {
				const rival = randomRapeRivalryTarget(slave, (s) => { return (s.devotion <= 20 && s.trust < -20); });
				if (rival) {
					el.append(`${He} 反复强奸一个不情愿的 ${SlaveFullName(rival)}；${he} 看来无法控制 ${his} 的手`);
					if (hasBothArms(slave) || !hasAnyArms(slave)) {
						el.append(`s`);
					}
					if (!hasAnyArms(slave)) {
						el.append(` (so to speak)`);
					}
					el.append(` 从可怜的奴隶身上发泄，而 ${him} 无法躲避。毫不奇怪，${rival.slaveName} 对此心怀怨恨，而 ${slave.slaveName} 持续不断的性虐待 `);
					App.UI.DOM.appendNewElement("span", el, `starts a rivalry`, "lightsalmon");
					el.append(` between them. `);
					slave.rivalry = 1;
					rival.rivalry = 1;
					slave.rivalryTarget = rival.ID;
					rival.rivalryTarget = slave.ID;
					SimpleSexAct.Slave(rival, 4);
					if (!App.Utils.sexAllowed(slave, rival)) {
						el.append(`由于规则不允许${slave.slaveName}和${rival.slaveName}发生性关系，${he}是 `);
						App.UI.DOM.appendNewElement("span", el, `severely punished.`, "yellow");
						slave.trust -= 4;
					}
				}
			}
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				actX(slave, "penetrative", random(6, 9));
			}
		} else if (slave.fetish === Fetish.PREGNANCY) {
			el.append(`要求${who}迎合${his}的怀孕癖好。`);
			if (App.EndWeek.saVars.averageDick > 5 && !familyOnly) {
				if (slave.mpreg === 0) {
					if (V.seeStretching === 1 && slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`由于 ${he} 不断要求被深入地性交以让 ${his} 的子宫充满精液， `);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina += 1;
							seX(slave, "vaginal", "slaves", "penetrative", random(7, 14));
						}
					}
				} else {
					if (V.seeStretching === 1 && slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
						if ((slave.anus * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`由于 ${he} 不断要求被深入地性交以让 ${his} 的子宫充满精液， `);
							App.UI.DOM.appendNewElement("span", el, `${his}的屁股被撑开。`, "lime");
							slave.anus += 1;
							seX(slave, "anal", "slaves", "penetrative", random(7, 14));
						}
					}
				}
			}
			if (canPenetrate(slave)) {
				actX(slave, "penetrative", random(6, 9));
			}
		} else if (slave.energy > 95) {
			el.append(`要求${who}满足${his}强烈的欲望。`);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						App.UI.DOM.appendNewElement("span", el, `${His} 的屁眼变松了 `, "lime");
						el.append(` 与天赋异禀的奴隶做爱时，由于${he}如此沉迷性爱，${his}所有孔洞都频繁被光顾。 `);
						slave.anus += 1;
						seX(slave, "anal", "slaves", "penetrative", 3);
					}
				}
				if (App.EndWeek.saVars.averageDick > 5) {
					if (slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`${He}沉溺于和你那些本钱雄厚的奴隶不停做爱，以至于`);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina += 1;
							seX(slave, "vaginal", "slaves", "penetrative", 3);
						}
					}
				}
			}
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				actX(slave, "penetrative", random(3, 6));
			}
		} else {
			el.append(`要求${who}与${him}发生性关系。`);
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				seX(slave, "anal", "slaves", "penetrative", random(3, 6));
			}
		}
	} else {
		el.append(`要求${who}与${him}发生性关系。`);
		SimpleSexAct.Slave(slave, 7);
		if (canPenetrate(slave)) {
			actX(slave, "penetrative", random(3, 6));
		}
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.consentFetish = function(slave) {
	const el = new DocumentFragment();
	const {
		His, He,
		he, him, his, himself
	} = getPronouns(slave);
	const familyOnly = slave.rules.release.slaves !== 1;

	if (slave.fetishKnown === 1 && slave.fetishStrength > 60) {
		if (slave.fetish === Fetish.SUBMISSIVE) {
			el.append(`通常会与更具支配性的奴隶配对。`);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						App.UI.DOM.appendNewElement("span", el, `${His} 的屁眼变松了 `, "lime");
						el.append(` 在与其他奴隶发生性关系时，因为大多数 ${he} 允许支配 ${his} 的 backdoor 的 cocks 都非常大。 `);
						slave.anus += 1;
						seX(slave, "anal", "slaves", "penetrative", 3);
					}
				}
				if (App.EndWeek.saVars.averageDick > 5) {
					if (slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`由于${he}承受猛烈抽插的大多数奴隶都极其天赋异禀，`);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina += 1;
							seX(slave, "vaginal", "slaves", "penetrative", 3);
						}
					}
				}
			}
			SimpleSexAct.Slave(slave, 7);
		} else if (slave.fetish === Fetish.CUMSLUT) {
			el.append(`并因${his}乐于口交而受欢迎。 `);
			seX(slave, "oral", "slaves", "penetrative", random(5, 15));
		} else if (slave.fetish === Fetish.HUMILIATION) {
			el.append(`通常会让他们在公开的地方进行性行为。 `);
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(1, 3));
			}
		} else if (slave.fetish === Fetish.BUTTSLUT) {
			el.append(`照顾任何愿意`);
			if (slave.anus > 0) {
				if (canDoAnal(slave)) {
					el.append(`penetrate `);
					seX(slave, "anal", "slaves", "penetrative", random(5, 12));
				} else {
					el.append(`tease `);
				}
				el.append(`${his} ass `);
			} else {
				el.append(`调戏 ${his} 的处女肛门 `);
			}
			el.append(`in return. `);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						el.append(`由于大多数奴隶 ${he} 喜欢与阳具粗大的人进行肛交，`);
						App.UI.DOM.appendNewElement("span", el, `${his}的屁眼被撑开。`, "lime");
						slave.anus += 1;
					}
				}
			}
		} else if (slave.fetish === Fetish.BOOBS) {
			el.append(`照顾任何会向${his}展示乳房的人。`);
			if (slave.lactation > 0) {
				slave.lactationDuration = 2;
				slave.boobs -= slave.boobsMilk;
				slave.boobsMilk = 0;
			} else {
				el.append(induceLactation(slave));
			}
			seX(slave, "mammary", "slaves", "penetrative", random(10, 25));
		} else if (slave.fetish === Fetish.SADIST) {
			el.append(`通常与一名愿意承受${his}虐待的受虐狂奴隶配对。`);
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(1, 3));
			}
		} else if (slave.fetish === Fetish.MASOCHIST) {
			el.append(`通常会与一个受虐待的奴隶配成一对。`);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						App.UI.DOM.appendNewElement("span", el, `${His} 的屁眼变松了， `, "lime");
						el.append(`因为 ${he} 命令悬挂的奴隶去fuck ${his} 的屁股，直到 ${he} 哭喊。`);
						slave.anus += 1;
						seX(slave, "anal", "slaves", "penetrative", 3);
					}
				}
				if (App.EndWeek.saVars.averageDick > 5) {
					if (slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`由于 ${he} 热切地恳求被挂起来的奴隶fuck ${him} 直到 ${he} 哭喊，`);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina += 1;
							seX(slave, "vaginal", "slaves", "penetrative", 3);
						}
					}
				}
			}
			SimpleSexAct.Slave(slave, 6);
		} else if (slave.fetish === Fetish.DOM) {
			el.append(`通常会和一只顺从的母狗配对。`);
			SimpleSexAct.Slave(slave, 6);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(1, 3));
			}
		} else if (slave.fetish === Fetish.PREGNANCY) {
			el.append(`尽 ${his} 最大努力与任何怀孕的奴隶配对。`);
			if (slave.mpreg === 0) {
				if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 5 && !familyOnly) {
					if (slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`${He}也每当 ${he}能的时候会接受阴茎，恳求被深深地fuck以让${his}的子宫充满精液，所以`);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina += 1;
							seX(slave, "vaginal", "slaves", "penetrative", 3);
						}
					}
				}
			} else {
				if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 5 && !familyOnly) {
					if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
						if ((slave.anus * 40) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`${He}也每当 ${he}能的时候会接受阴茎，恳求被深深地fuck以让${his}的子宫充满精液，所以`);
							App.UI.DOM.appendNewElement("span", el, `${his}的屁股被撑开。`, "lime");
							slave.anus += 1;
							seX(slave, "anal", "slaves", "penetrative", 3);
						}
					}
				}
			}
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(6, 9));
			}
		} else if (slave.energy > 95) {
			el.append(`而且必须给出很多好处，才能为${himself}争取到足够的关注。 `);
			if (V.seeStretching === 1 && App.EndWeek.saVars.averageDick > 4 && !familyOnly) {
				if (slave.anus.isBetween(0, 3) && canDoAnal(slave)) {
					if ((slave.anus * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
						App.UI.DOM.appendNewElement("span", el, `${His} 的屁眼变松了 `, "lime");
						el.append(`在与阳具硕大的奴隶做爱时，由于${he}对性如此沉迷，${his}的所有孔穴都频繁被使用。`);
						slave.anus += 1;
						seX(slave, "anal", "slaves", "penetrative", 3);
					}
				}
				if (App.EndWeek.saVars.averageDick > 5) {
					if (slave.vagina.isBetween(0, 3) && canDoVaginal(slave)) {
						if ((slave.vagina * 30) - (App.EndWeek.saVars.averageDick * 5) < random(1, 100)) {
							el.append(`${He}沉溺于和你那些本钱雄厚的奴隶不停做爱，以至于`);
							App.UI.DOM.appendNewElement("span", el, `${his} 肉体被拉伸.`, "lime");
							slave.vagina += 1;
							seX(slave, "vaginal", "slaves", "penetrative", 3);
						}
					}
				}
			}
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(3, 6));
			}
		} else {
			el.append(`正竭尽全力从${his}身上下来，继续前行。`);
			SimpleSexAct.Slave(slave, 7);
			if (canPenetrate(slave)) {
				seX(slave, "penetrative", "slaves", "penetrative", random(3, 6));
			}
		}
	} else {
		el.append(`正竭尽全力从${his}身上下来，继续前行。`);
		SimpleSexAct.Slave(slave, 7);
		if (canPenetrate(slave)) {
			seX(slave, "penetrative", "slaves", "penetrative", random(3, 6));
		}
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.consentDiscoversFetish = function(slave) {
	const el = new DocumentFragment();
	const {he, him, his} = getPronouns(slave);

	if (slave.fetishKnown === 0) {
		if (random(1, 2) === 1) {
			slave.fetishKnown = 1;
			el.append(`然而，${his} 的其中一位伴侣 `);
			if (slave.fetish === Fetish.SUBMISSIVE) {
				el.append(`按住${him}，而${he}很喜欢这样；`);
				App.UI.DOM.appendNewElement("span", el, `${he} 是个顺从者！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.CUMSLUT) {
				el.append(`最后不得不把${him}推开，才能让${him}停止吮吸；`);
				App.UI.DOM.appendNewElement("span", el, `${he}'s a cumslut!`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.HUMILIATION) {
				el.append(`在公共场合fuck ${him}，并且 ${he}喜欢它；`);
				App.UI.DOM.appendNewElement("span", el, `${he} 有羞辱癖！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.BUTTSLUT) {
				if (slave.anus > 0) {
					if (canDoAnal(slave)) {
						el.append(`fucks ${his} butt, `);
					} else {
						el.append(`teases ${his} anus, `);
					}
					el.append(`而且 ${he} 很喜欢它； `);
				} else {
					el.append(`暗示 ${his} 处女肛门，并且 ${he} 喜欢它；`);
				}
				App.UI.DOM.appendNewElement("span", el, `${he}是个肛交奴隶！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.BOOBS) {
				if (slave.boobs >= 300) {
					el.append(`抚摸 ${his} 的胸部，然后 ${he} 爱上了它；`);
				} else {
					el.append(`与${his}的乳头玩耍，而${he}则喜欢这样；`);
				}
				App.UI.DOM.appendNewElement("span", el, `${he}是个胸部癖！`, ["lightcoral"]);
				if (slave.lactation > 0) {
					slave.lactationDuration = 2;
					slave.boobs -= slave.boobsMilk;
					slave.boobsMilk = 0;
				} else {
					el.append(induceLactation(slave));
				}
			} else if (slave.fetish === Fetish.SADIST) {
				el.append(`让${slave.slaveName}打${him}，而${slave.slaveName}很享受这么做； `);
				App.UI.DOM.appendNewElement("span", el, `${he}'s a sadist!`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.MASOCHIST) {
				el.append(`击打 ${slave.slaveName} 的同时 fucking ${him}，这只会让 ${him} 更加兴奋；`);
				App.UI.DOM.appendNewElement("span", el, `${he} 是个受虐狂！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.DOM) {
				el.append(`要求${slave.slaveName}让他们成为${slave.slaveName}的 bitch，这${slave.slaveName}处理起来得心应手；`);
				App.UI.DOM.appendNewElement("span", el, `${he}'s dominant!`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.PREGNANCY) {
				el.append(`假装让${him}怀孕，${he}对此非常享受； `);
				App.UI.DOM.appendNewElement("span", el, `${he} 有怀孕癖！`, ["lightcoral"]);
			} else if (slave.energy > 95) {
				el.append(`发现${he}无法被满足；`);
				App.UI.DOM.appendNewElement("span", el, `${he}'s a nympho!`, ["lightcoral"]);
			} else {
				el.append(`发现${he}并不怎么令人兴奋；`);
				App.UI.DOM.appendNewElement("span", el, `${he}的性取向很正常。`, ["lightcoral"]);
			}
		}
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.rapeDiscoversFetish = function(slave) {
	const el = new DocumentFragment();
	const {he, him, his} = getPronouns(slave);

	if (slave.fetishKnown === 0) {
		if (random(1, 2) === 1) {
			slave.fetishKnown = 1;
			el.append(`你发现当其他奴隶${he}时，${he}真的很喜欢`);
			if (slave.fetish === Fetish.SUBMISSIVE) {
				el.append(`抓住${him}并将其按住，然后 fuck ${him}； `);
				App.UI.DOM.appendNewElement("span", el, `${he} 是个顺从者！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.CUMSLUT) {
				el.append(`精液进入 ${his} 的口中; `);
				App.UI.DOM.appendNewElement("span", el, `${he}'s a cumslut!`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.HUMILIATION) {
				el.append(`在公共场合使用${him}； `);
				App.UI.DOM.appendNewElement("span", el, `${he} 有羞辱癖！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.BUTTSLUT) {
				if (slave.anus > 0) {
					if (canDoAnal(slave)) {
						el.append(`fuck ${his} butt `);
					} else {
						el.append(`tease ${his} anus `);
					}
				} else {
					el.append(`调戏 ${his} 的处女肛门;`);
				}
				App.UI.DOM.appendNewElement("span", el, `${he}是个肛交奴隶！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.BOOBS) {
				el.append(`fondle ${his} breasts; `);
				App.UI.DOM.appendNewElement("span", el, `${he}是个胸部癖！`, ["lightcoral"]);
				if (slave.lactation > 0) {
					slave.lactationDuration = 2;
					slave.boobs -= slave.boobsMilk;
					slave.boobsMilk = 0;
				} else {
					el.append(induceLactation(slave));
				}
			} else if (slave.fetish === Fetish.SADIST) {
				el.append(`let ${him} abuse them; `);
				App.UI.DOM.appendNewElement("span", el, `${he}'s a sadist!`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.MASOCHIST) {
				el.append(`hurt ${him}; `);
				App.UI.DOM.appendNewElement("span", el, `${he} 是个受虐狂！`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.DOM) {
				el.append(`let ${him} dominate them; `);
				App.UI.DOM.appendNewElement("span", el, `${he}'s dominant!`, ["lightcoral"]);
			} else if (slave.fetish === Fetish.PREGNANCY) {
				if (slave.mpreg === 0) {
					el.append(`come `);
					if (canDoVaginal(slave)) {
						el.append(`inside `);
					} else {
						el.append(`on `);
					}
					el.append(`${him}; `);
					App.UI.DOM.appendNewElement("span", el, `${he} 有怀孕癖！`, ["lightcoral"]);
				} else {
					el.append(`come `);
					if (canDoAnal(slave)) {
						el.append(`inside `);
					} else {
						el.append(`on `);
					}
					el.append(`${him}; `);
					App.UI.DOM.appendNewElement("span", el, `${he} 有怀孕癖！`, ["lightcoral"]);
				}
			} else {
				el.append(`fuck ${him}; `);
				App.UI.DOM.appendNewElement("span", el, `${he}的性取向很正常。`, ["lightcoral"]);
			}
		}
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.permissiveDrugEffects = function(slave) {
	const el = new DocumentFragment();
	const {
		He, His,
		he, him, his
	} = getPronouns(slave);

	const who = (slave.rules.release.slaves === 1) ? `other slaves` : `${his} family`;
	/* should be the only two choices if we get here */
	if (slave.balls > 0) {
		if (slave.drugs === Drug.GROWTESTICLE || slave.drugs === Drug.INTENSIVETESTICLE) {
			if ((slave.devotion > 20) || (slave.trust < -20)) {
				if (slave.hormoneBalance >= 100) {
					el.append(`${He} 看起来无法从 ${his} 极度肿胀的睾丸中在一次高潮中释放出足够的精液来缓解压力： `);
					if (slave.dick) {
						el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
					} else {
						el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
					}
					el.append(`${He} 非常依赖 ${who} 来帮助 ${him}，这 `);
					App.UI.DOM.appendNewElement("span", el, `habituates ${him}`, "mediumaquamarine");
					el.append(` to slave sex. `);
				} else {
					el.append(`${His} 极度肿胀的睾丸迫使 ${him} 必须依靠 ${who} 来释放几次一天，并将精液喷射到它们里面和上面。`);
					App.UI.DOM.appendNewElement("span", el, `habituates ${him}`, "mediumaquamarine");
					el.append(` to slave sex. `);
				}
				slave.trust += 1;
			} else {
				el.append(`${He} 看起来无法从 ${his} 极度肿胀的睾丸中排出足够的精液来缓解压力，而且似乎要么不愿意，要么无法寻求帮助，这让 ${he} `);
				App.UI.DOM.appendNewElement("span", el, `blames you for.`, "mediumorchid");
				slave.devotion -= 1;
			}
		} else if (slave.drugs === Drug.HYPERTESTICLE) {
			if ((slave.devotion > 20) || (slave.trust < -20) || !canPenetrate(slave)) {
				if (slave.hormoneBalance >= 100) {
					el.append(`${He} 看来无法从 ${his} 那个异常肿胀的睾丸中在一次高潮中排出足够的精液来缓解压力： `);
					if (slave.dick) {
						el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
					} else {
						el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
					}
					el.append(`${He} 完全依赖你的${who}来帮助${him}，这`);
					App.UI.DOM.appendNewElement("span", el, `habituates ${him}`, "mediumaquamarine");
					el.append(` to slave sex. `);
				} else {
					el.append(`${His} 肿胀得畸形的睾丸迫使 ${him} 必须依靠 ${who} 多次每天来释放，而且还要用精液来肿胀它们`);
					App.UI.DOM.appendNewElement("span", el, `habituates ${him}`, "mediumaquamarine");
					el.append(` 和奴隶发生性关系，不过你得采取预防措施，以免${he}让你所有的存货都怀孕。 `);
				}
				slave.trust += 1;
			} else {
				el.append(`${He} 看起来无法从 ${his} 怪异肿胀的睾丸中排出足够的精液来缓解压力，而且似乎要么不愿意，要么无法寻求帮助，这让 ${he} `);
				App.UI.DOM.appendNewElement("span", el, `blames you for.`, "mediumorchid");
				slave.devotion -= 1;
			}
		}
	}
	if (slave.drugs === Drug.SUPERFERTILITY && canGetPregnant(slave)) { // Preg check here is fine, as it represents slave in heat.
		el.append(`${His} 的生殖系统正处于过度运转状态，导致 ${him} 去寻找任何有鸡巴的 `);
		if (slave.rules.release.slaves === 1) {
			el.append(`slaves `);
		} else {
			el.append(`relatives `);
		}
		el.append(` ${he}每天能找到好几次。${He} `);
		App.UI.DOM.appendNewElement("span", el, `desperately longs`, "mediumaquamarine");
		el.append(` 为了${his}的努力让${his}怀上孩子的那一天。`);
		slave.trust += 1;
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.noRelease = function(slave) {
	const el = new DocumentFragment();
	const {he, him, his} = getPronouns(slave);

	el.append("禁止自慰或寻求性释放");
	if (slave.rules.reward === "orgasm") {
		el.append(" outside of rewards");
	}
	if (disobedience(slave) > random(0, 100)) {
		el.append(`. 在 ${his} `);
		App.UI.DOM.appendNewElement("span", el, `intense frustration`, "mediumorchid");
		el.append(` ${he}违抗并被 `);
		App.UI.DOM.appendNewElement("span", el, `severely punished`, "gold");
		el.append(` for illicit masturbation. `);
		slave.devotion -= 2;
		slave.trust -= 2;
	} else {
		el.append(`, which `);
		App.UI.DOM.appendNewElement("span", el, `highly frustrates`, "mediumorchid");
		el.append(` ${him}. `);
		slave.devotion -= 2;
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.noReleaseDrugEffects = function(slave) {
	const el = new DocumentFragment();
	const {
		He, His,
		he, him, his
	} = getPronouns(slave);

	if (slave.rules.reward === "orgasm" && slave.devotion > 20) {
		// The orgasms from rewards are enough to keep them healthy and not too annoyed.
		if (slave.energy > 50) {
			el.append(`${His} enforced chastity `);
			App.UI.DOM.appendNewElement("span", el, `dampens ${his} libido.`, ["libido", "dec"]);
			slave.energy -= 1;
			if (slave.energy > 70) {
				el.append(` ${He} becomes more `);
				App.UI.DOM.appendNewElement("span", el, `willing`, ["devotion", "inc"]);
				el.append(" 以求获得更多奖励，从而得到性方面的纾解。");
				slave.devotion += 1;
			}
		}
		return el;
	}

	if (slave.balls > 0) {
		if (slave.drugs === Drug.GROWTESTICLE || slave.drugs === Drug.INTENSIVETESTICLE) {
			if (slave.hormoneBalance >= 100) {
				el.append(`${He} 看来无法从 ${his} 那个极其肿胀的睾丸中在一次高潮中排出足够的精液来缓解压力： `);
				if (slave.dick) {
					el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
				} else {
					el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
				}
				el.append(`禁止自慰或通过性寻求解脱，他`);
				App.UI.DOM.appendNewElement("span", el, `can't find relief`, "mediumorchid");
				el.append(` and `);
				App.UI.DOM.appendNewElement("span", el, `这种情况损害了${his}的健康。`, ["health", "dec"]);
				slave.devotion -= 2;
			} else {
				el.append(`${His} 极度肿胀的睾丸隐隐作痛，滋生出对性的渴求，`);
				App.UI.DOM.appendNewElement("span", el, `${he} can't fulfill`, "mediumorchid");
				el.append(` and `);
				App.UI.DOM.appendNewElement("span", el, `harming ${his} health.`, ["health", "dec"]);
				slave.devotion -= 2;
			}
			healthDamage(slave, 3);
		} else if (slave.drugs === Drug.HYPERTESTICLE) {
			if (slave.hormoneBalance >= 100) {
				el.append(`${He} 看来无法从 ${his} 那个异常肿胀的睾丸中在一次高潮中排出足够的精液来缓解压力： `);
				if (slave.dick) {
					el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
				} else {
					el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
				}
				el.append(`禁止自慰或通过性寻求解脱，他`);
				App.UI.DOM.appendNewElement("span", el, `can't find relief`, "mediumorchid");
				el.append(` and `);
				App.UI.DOM.appendNewElement("span", el, `这种情况损害了${his}的健康。`, ["health", "dec"]);
				slave.devotion -= 4;
			} else {
				el.append(`${His} 异常肿胀的睾丸隐隐作痛，滋生出对性的渴求，这种渴求 `);
				App.UI.DOM.appendNewElement("span", el, `${he} can't fulfill`, "mediumorchid");
				el.append(` and `);
				App.UI.DOM.appendNewElement("span", el, `harming ${his} health.`, ["health", "dec"]);
				slave.devotion -= 4;
			}
			healthDamage(slave, 6);
		}
	}
	if (slave.drugs === Drug.SUPERFERTILITY && canGetPregnant(slave)) { // Preg check here is fine, as it represents slave in heat.
		el.append(`${His}生殖系统正超负荷运转，`);
		if (slave.devotion >= -20) {
			el.append(`leaving ${him} `);
			App.UI.DOM.appendNewElement("span", el, `completely unfulfilled`, "mediumorchid");
			el.append(` since `);
			App.UI.DOM.appendNewElement("span", el, `你不会 ${(V.PC.dick !== 0) ? `give ${him}` : `let ${him} find`} the dick ${he} needs. `, "gold");
			slave.devotion -= 3;
			slave.trust -= 2;
		} else {
			el.append(`让${him}渴望被彻底播种 `);
			App.UI.DOM.appendNewElement("span", el, `那是你禁止${him}拥有的。`, "mediumorchid");
			slave.devotion -= 3;
		}
	}
	if (slave.energy > 50) {
		el.append(`${His} enforced chastity `);
		App.UI.DOM.appendNewElement("span", el, `让 ${him} 习惯于得不到释放。`, ["libido", "dec"]);
		slave.energy -= 2;
	}
	return el;
};

/**
 *
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.EndWeek.Rules.partnerDrugEffects = function(slave) {
	const el = new DocumentFragment();
	const {He, His,
		he, him, his} = getPronouns(slave);

	const sr = getSlave(slave.relationshipTarget);
	let his2;
	let him2;
	if (sr) {
		({
			his2, him2
		} = getPronouns(sr).appendSuffix("2"));
	}
	if (slave.balls > 0) {
		if (slave.drugs === Drug.GROWTESTICLE || slave.drugs === Drug.INTENSIVETESTICLE) {
			if (slave.hormoneBalance >= 100) {
				el.append(`${He} 看起来无法从 ${his} 极度肿胀的睾丸中在一次高潮中释放出足够的精液来缓解压力： `);
				if (slave.dick) {
					el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
				} else {
					el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
				}
				el.append(`这迫使${him}每天多次寻找${his} ${relationshipTerm(slave)}来发泄，而且${he} `);
				App.UI.DOM.appendNewElement("span", el, `is desperately reliant `, "mediumaquamarine");
				el.append(`在 ${him2} 身上寻求缓解。 `);
				slave.trust += 2;
			} else {
				el.append(`${His} 肿得厉害的睾丸迫使 ${him} 每天数次去找 ${his} ${relationshipTerm(slave)} 来发泄，而 ${he} `);
				App.UI.DOM.appendNewElement("span", el, `relies`, "mediumaquamarine");
				el.append(` 向 ${him2} 寻求缓解。`);
				slave.trust += 1;
			}
		} else if (slave.drugs === Drug.HYPERTESTICLE) {
			if (slave.hormoneBalance >= 100) {
				el.append(`${He} 看来无法从 ${his} 那个异常肿胀的睾丸中在一次高潮中排出足够的精液来缓解压力： `);
				if (slave.dick) {
					el.append(`${his}可怜软弱的阴茎只能缓慢而无力地射精，无论${he}积压了多久。 `);
				} else {
					el.append(`${his} 的射精孔无论 ${he} 憋了多久，都只会缓慢而无力地射精。`);
				}
				el.append(`这迫使${him}每天多次寻找${his} ${relationshipTerm(slave)}来发泄，而且${he} `);
				App.UI.DOM.appendNewElement("span", el, `is desperately reliant `, "mediumaquamarine");
				el.append(`在 ${him2} 身上寻求缓解。 `);
				slave.trust += 2;
			} else {
				el.append(`${His} 畸形肿大的睾丸迫使 ${him} 每天数十次前来找 ${his} ${relationshipTerm(slave)} 来发泄，而 ${he} `);
				App.UI.DOM.appendNewElement("span", el, `is desperately reliant `, "mediumaquamarine");
				el.append(`在 ${him2} 身上寻求缓解。 `);
				slave.trust += 1;
			}
		}
	}
	if (slave.drugs === Drug.SUPERFERTILITY && canImpreg(slave, sr)) { // Check is fine here for fert known as this represents slave in heat
		if ((slave.devotion > 20) || (slave.trust < -20)) {
			el.append(`${His} reproductive system is in overdrive leading ${him} to come to find ${his} ${relationshipTerm(slave)} for insemination several times a day; ${he} `);
			App.UI.DOM.appendNewElement("span", el, `desperately hopes`, "mediumaquamarine");
			el.append(` 为了${his2}的种子在${his}子宫中扎根的那一天。`);
			slave.trust += 1;
		}
	}
	return el;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.EndWeek.Rules.speechRules = function(slave) {
	let r = '';
	const {him, his} = getPronouns(slave);
	const yourWill = slave.assignment !== Job.HEADGIRLSUITE ? `your will` : `你的女班长的意志`;
	if (slave.devotion <= 20) {
		if (slave.voice === 0) {
			r = `作为哑巴生活<span class="devotion inc">会将${him}</span>塑造成${yourWill}。`;
			slave.devotion += 1;
		} else if (slave.lips > 95) {
			r = `无法通过${his}面部阴户<span class="devotion inc">模具${him}</span>向${yourWill}说话。`;
			slave.devotion += 1;
		} else if (slave.rules.speech === "restrictive") {
			r = `在强制沉默下生活<span class="devotion inc">会将${him}</span>塑造成${yourWill}。`;
			slave.devotion += 1;
		}
	}
	return r;
};

/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.EndWeek.Rules.consentRules = function(slave) {
	/**
	 * @param {FC.Assignment} assignment
	 * @returns {{comingDay: string, providedDom: string, providedSadist: string, emptyPlace: string, peers: FC.SlaveState[], manager: FC.SlaveState}}
	 */
	function getJobText(assignment) {
		const job = App.Utils.jobForAssignment(assignment);
		const facility = job ? job.facility : null;

		// defaults
		const obj = {
			comingDay: `你带回家更多奴隶`,
			providedDom: `整个豪宅的妓女供 ${him} 支配`,
			providedSadist: `整个豪宅的 sluts 供 ${him} 强奸`,
			emptyPlace: facility ? facility.name : `${his} workplace`,
			peers: facility ? facility.employees() : [],
			manager: (facility && facility.manager) ? facility.manager.currentEmployee : null,
		};

		switch (assignment) {
			case Job.BROTHEL:
			case Job.MADAM:
				return Object.assign(obj, {
					comingDay: `你为 ${V.brothelName} 分配更多的妓女`,
					providedDom: `整个妓院的妓女供 ${him} 支配`,
					providedSadist: `整个妓院的妓女供 ${him} 强奸`
				});
			case Job.TEACHER:
				return Object.assign(obj, {
					comingDay: `你的更多奴隶加入了${V.schoolroomName}`,
					providedDom: `一整班学生来演示正确的顺从姿态`,
					providedSadist: `一整班学生供 ${him} 进行强奸课程教学。`
				});
			case Job.SCHOOL:
				return Object.assign(obj, {
					comingDay: `你的更多奴隶加入了${V.schoolroomName}`,
					providedDom: `一整班学生供${him}支配`,
					providedSadist: `整个班级的学生供 ${him} 强奸`
				});
			case Job.CLUB:
			case Job.DJ:
				return Object.assign(obj, {
					comingDay: `你将更多的妓女分配给 ${V.clubName}`,
					providedDom: `整个俱乐部的 sluts 供 ${him} 支配`,
					providedSadist: `整个俱乐部的 sluts 供 ${him} 强奸`
				});
			case Job.NURSE:
				return Object.assign(obj, {
					comingDay: `${V.clinicName} 白天的交通变得繁忙`
					// providedDom and providedSadist are unused; nurse gets visitors, not employees
				});
			case Job.ATTENDANT:
				return Object.assign(obj, {
					comingDay: `更脆弱的奴隶进入${V.spaName}`,
					providedDom: `所有温暖湿润的躯体慵懒地围在${V.spaName}身边`,
					providedSadist: `所有温暖湿润的躯体慵懒地围在${V.spaName}身边`
				});
			case Job.SPA:
				return Object.assign(obj, {
					comingDay: S.Attendant ? `更多你的奴隶加入了${him}的泳池` : `你分配更多奴隶给${V.spaName}`,
					providedDom: `一整池奴隶供${him}支配`,
					providedSadist: `整个池塘的奴隶供 ${him} 强奸`
				});
			case Job.MATRON:
				return Object.assign(obj, {
					comingDay: `指派了更多保姆来协助${V.nurseryName}`,
					providedDom: `所有保姆都忙碌地在 ${V.nurseryName} 周围东奔西跑`,
					providedSadist: `所有保姆都忙碌地在 ${V.nurseryName} 周围东奔西跑`,
				});
			case Job.NURSERY:
				return Object.assign(obj, {
					comingDay: `指派了更多保姆来协助${V.nurseryName}`,
					providedDom: `一整间保姆托儿所供${him}支配`,
					providedSadist: `整个育婴室的保姆供 ${him} 强奸`,
				});
			case Job.STEWARD:
				return Object.assign(obj, {
					comingDay: `你给${App.Entity.facilities.servantsQuarters.name}分配更多女仆`,
					providedDom: `有那么多女仆供${him}支配`,
					providedSadist: `有这么多女仆供${him}强奸`,
				});
			case Job.QUARTER:
			case Job.HOUSE:
				return Object.assign(obj, {
					peers: getSlaves().asArray(), // ALL THE SLAVES! (Not all the slaves, so hopefully thats okay -FranklyGeorge)
					emptyPlace: "your penthouse" // always, even for servants' quarter slaves
				});
			case Job.MILKMAID:
			case Job.DAIRY:
				return Object.assign(obj, {
					comingDay: `you assign more cows to ${V.dairyName}`,
					providedDom: `so many cows for ${him} to dominate`,
					providedSadist: `so many cows for ${him} to rape`,
				});
			case Job.FARMER:
			case Job.FARMYARD:
				return Object.assign(obj, {
					comingDay: `you assign more farmhands to ${V.farmyardName}`,
					providedDom: `so many farmhands for ${him} to dominate`,
					providedSadist: `so many farmhands for ${him} to rape`,
				});
			default:
				return obj;
		}
	}

	let r = [];
	const {He, he, him, his, himself} = getPronouns(slave);
	const jt = getJobText(slave.assignment);

	if (V.universalRulesConsent === 0) {
		if (slave.devotion <= 20) {
			const jobMolestation = (slave.assignment === Job.QUARTER || slave.assignment === Job.HOUSE) ? ` and given ${his} job` : ``;
			if (slave.trust > -10) {
				if (jt.peers.length > 2 || jt.manager) {
					r.push(`Under the rules${jobMolestation}, ${he} finds ${himself} 经常受到其他奴隶的骚扰，并且生活 ${his} life constantly <span class="trust dec">afraid.</span>`);
				} else {
					r.push(`Under the rules${jobMolestation}, ${he} 对其他奴隶来说是可以随意骚扰的对象，并且生活 ${his} life constantly <span class="trust dec">afraid</span> of the day ${jt.comingDay}.`);
				}
				slave.trust -= 2;
			} else {
				if (jt.peers.length > 2 || jt.manager) {
					r.push(`Under the rules${jobMolestation}, ${he} finds ${himself} constantly molested by other slaves, but ${he}'已经处于如此持续的恐惧之中，以至于不会严重影响 ${him}.`);
				} else {
					r.push(`Under the rules${jobMolestation}, ${he} will someday find ${himself} constantly molested by other slaves, but ${he}'已经处于如此持续的恐惧之中，以至于不会想到 ${his} 心思。`);
				}
			}
		} else if (slave.rules.release.slaves === 1 || slave.rules.release.family === 1) {
			const whom = (slave.rules.release.slaves === 1) ? "other slaves" : `${his} relatives`;
			const peerCount = (slave.rules.release.slaves === 1) ? jt.peers.length : jt.peers.filter(s => areRelated(s, slave)).length;
			if (peerCount > 2 && (slave.assignment === Job.HOUSE || slave.assignment === Job.QUARTER)) {
				// no special requirements for servants...they ALL get the devotion bonus, even if they are frigid and fetishless
				r.push(`Under the rules, ${he}'s allowed to demand that ${whom} get ${him} off, but only when ${he}'s finished ${his} shift. ${He} still <span class="devotion inc">adores</span> having the option.`);
				slave.devotion += 1;
			} else if (slave.energy > 95) {
				r.push(`Under the rules, ${he}'s allowed to demand that ${whom} get ${him} off, and ${he}`);
				if (peerCount > 2) {
					if (slave.assignment === Job.NURSE) { // nurse gets visitors, not employees
						r.push(`<span class="devotion inc">happily avails</span> ${himself} 对任何前来探望其看护下的病人的奴隶 ${his} care.`);
					} else {
						r.push(`<span class="devotion inc">adores</span> you for giving ${him} plentiful outlets for ${his} nymphomania.`);
					}
				} else {
					r.push(`<span class="devotion inc">eagerly awaits</span> the day ${jt.comingDay}.`);
				}
				slave.devotion += 1;
			} else if ((slave.fetishKnown === 1) && (slave.fetishStrength > 60)) {
				if (slave.fetish === Fetish.SADIST) {
					r.push(`Under the rules, ${he}'s allowed to sexually abuse ${whom}, and ${he}`);
					if (peerCount > 2) {
						if (slave.assignment === Job.NURSE) { // nurse gets visitors, not employees
							r.push(`<span class="devotion inc">happily rapes</span> any slaves visiting the patients under ${his} care.`);
						} else {
							r.push(`<span class="devotion inc">adores</span> you for providing ${jt.providedSadist}.`);
						}
					} else {
						r.push(`<span class="devotion inc">eagerly awaits</span> the day ${jt.comingDay}.`);
					}
					slave.devotion += 1;
				} else if (slave.fetish === Fetish.DOM) {
					r.push(`Under the rules, ${he}'s allowed to force ${whom} to have sex with ${him}, and ${he}`);
					if (peerCount > 2) {
						if (slave.assignment === Job.NURSE) { // nurse gets visitors, not employees
							r.push(`<span class="devotion inc">happily dominates</span> any slaves visiting the patients under ${his} care.`);
						} else {
							r.push(`<span class="devotion inc">adores</span> you for providing ${jt.providedDom}.`);
						}
					} else {
						r.push(`<span class="devotion inc">eagerly awaits</span> the day ${jt.comingDay}.`);
					}
					slave.devotion += 1;
				}
			}
		}
	} else if ((slave.devotion <= 20) && (slave.devotion >= -20)) {
		// all slave managers have a devotion requirement which will skip this branch entirely
		r.push(`自从 ${he}'s low in the slave hierarchy, <span class="trust inc">${he} knows</span> 即奴隶在发生性关系前必须征得同意的规则 ${him} is all that protects ${him} from abuse.`);
		if (jt.peers.length < 2) {
			if (slave.assignment === Job.SPA) {
				if (jt.manager) {
					r.push(`Well, that and the fact ${jt.emptyPlace} 主要被其他奴隶主的奴隶光顾。`);
				} else {
					r.push(`Well, that and the fact ${jt.emptyPlace} is ${his} little private sanctuary`);
				}
			} else if (!jt.manager) {
				r.push(`Well, that and the fact ${jt.emptyPlace} is rather empty.`);
			}
		}
		slave.trust += 1;
	}

	return r.join(' ');
};
