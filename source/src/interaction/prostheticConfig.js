/**
 * @param {FC.SlaveState} slave
 */
App.UI.prostheticsConfig = function(slave) {
	/* get all prosthetics that are ready for this slave */
	V.adjustProsthetics = V.adjustProsthetics.filter(function(p) {
		if (p.workLeft <= 0 && p.slaveID === slave.ID) {
			addProsthetic(slave, p.id);
			return false;
		}
		return true;
	});

	const {He, his, him} = getPronouns(slave);

	const fragment = document.createDocumentFragment();

	App.UI.DOM.appendNewElement("h1", fragment, "Prosthetic Configuration");
	const introP = App.UI.DOM.makeElement("p", "这个房间沿墙排满架子和柜子；要不是中央摆着检查台，很容易被误认为储藏室。", "scene-intro");

	if (hasBothLegs(slave)) {
		App.UI.DOM.appendNewElement("div", introP, `${slave.slaveName} 正顺从地等待你的指示。`);
	} else {
		App.UI.DOM.appendNewElement("div", introP, `${slave.slaveName} 正躺在桌上，等待你的指示。`);
	}

	fragment.append(introP);

	fragment.append(eyes());
	fragment.append(ears());
	fragment.append(voice());
	fragment.append(limbs());
	fragment.append(tail());
	fragment.append(appendages());

	fragment.append(buyScreen());

	return fragment;

	/**
	 * @returns {DocumentFragment}
	 */
	function eyes() {
		const f = document.createDocumentFragment();

		if (hasAnyCyberneticEyes(slave)) {
			App.UI.DOM.appendNewElement("h2", f, "Eyes");
			const p = document.createElement("p");

			p.append(`${He}已安装${hasBothCyberneticEyes(slave) ? "ocular implants" : "an ocular implant"}。你可以更改${hasBothCyberneticEyes(slave) ? "their" : "its"}的设置：`);

			const eyeContainer = document.createElement("div");
			eyeContainer.classList.add("eyeContainer", "choices");

			let on = 0;
			let blur = 0;
			let off = 0;
			if (getLeftEyeType(slave) === 3) {
				App.UI.DOM.appendNewElement("div", eyeContainer, "Left:");
				let div = document.createElement("div");
				if (getLeftEyeVision(slave) !== 2) {
					on++;
					div.append(App.UI.DOM.passageLink("[ON]", "Prosthetics Configuration", () => eyeSurgery(slave, "left", "fix")));
				} else {
					div.append("[ON]");
				}
				eyeContainer.append(div);
				div = document.createElement("div");

				if (getLeftEyeVision(slave) !== 1) {
					blur++;
					div.append(App.UI.DOM.passageLink("[BLUR]", "Prosthetics Configuration", () => eyeSurgery(slave, "left", "blur")));
				} else {
					div.append("[BLUR]");
				}
				eyeContainer.append(div);
				div = document.createElement("div");
				if (getLeftEyeVision(slave) !== 0) {
					off++;
					div.append(App.UI.DOM.passageLink("[OFF]", "Prosthetics Configuration", () => eyeSurgery(slave, "left", "blind")));
				} else {
					div.append("[OFF]");
				}
				eyeContainer.append(div);
			}
			if (getRightEyeType(slave) === 3) {
				App.UI.DOM.appendNewElement("div", eyeContainer, "Right:");
				let div = document.createElement("div");
				if (getRightEyeVision(slave) !== 2) {
					on++;
					div.append(App.UI.DOM.passageLink("[ON]", "Prosthetics Configuration", () => eyeSurgery(slave, "right", "fix")));
				} else {
					div.append("[ON]");
				}
				eyeContainer.append(div);
				div = document.createElement("div");

				if (getRightEyeVision(slave) !== 1) {
					blur++;
					div.append(App.UI.DOM.passageLink("[BLUR]", "Prosthetics Configuration", () => eyeSurgery(slave, "right", "blur")));
				} else {
					div.append("[BLUR]");
				}
				eyeContainer.append(div);
				div = document.createElement("div");
				if (getRightEyeVision(slave) !== 0) {
					off++;
					div.append(App.UI.DOM.passageLink("[OFF]", "Prosthetics Configuration", () => eyeSurgery(slave, "right", "blind")));
				} else {
					div.append("[OFF]");
				}
				eyeContainer.append(div);
			}
			if (hasBothCyberneticEyes(slave)) {
				App.UI.DOM.appendNewElement("div", eyeContainer, "二者:");
				let div = document.createElement("div");
				if (on > 0) {
					div.append(App.UI.DOM.passageLink("[ON]", "Prosthetics Configuration", () => eyeSurgery(slave, "both", "fix")));
				} else {
					div.append("[ON]");
				}
				eyeContainer.append(div);
				div = document.createElement("div");

				if (blur > 0) {
					div.append(App.UI.DOM.passageLink("[BLUR]", "Prosthetics Configuration", () => eyeSurgery(slave, "both", "blur")));
				} else {
					div.append("[BLUR]");
				}
				eyeContainer.append(div);
				div = document.createElement("div");
				if (off > 0) {
					div.append(App.UI.DOM.passageLink("[OFF]", "Prosthetics Configuration", () => eyeSurgery(slave, "both", "blind")));
				} else {
					div.append("[OFF]");
				}
				eyeContainer.append(div);
			}
			p.append(eyeContainer);

			const colorDiv = document.createElement("div");
			colorDiv.append(`${He}有${App.Desc.eyesColor(slave)}。要更改${his}的眼睛颜色，请前往 `, App.UI.DOM.passageLink("auto salon", "Salon"), ".");
			p.append(colorDiv);

			f.append(p);
		}
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function ears() {
		const f = document.createDocumentFragment();
		if (slave.earImplant === 1) {
			App.UI.DOM.appendNewElement("h2", f, "Ears");

			const p = document.createElement("p");
			p.append(`${He} 安装了人工耳蜗。`);
			if (slave.hears === 0) {
				p.append("它们运转正常。");
			} else if (slave.hears === -1) {
				p.append(`它们被设置为减弱${his}的听力。`);
			} else {
				p.append("它们已关闭。");
			}

			const links = [];
			if (slave.hears !== 0) {
				links.push(App.UI.DOM.passageLink("Restore hearing", "Prosthetics Configuration", () => {
					slave.hears = 0;
					V.temp.prostheticsConfig = "hearing";
				}));
			}
			if (slave.hears !== -1) {
				links.push(App.UI.DOM.passageLink("Muffle hearing", "Prosthetics Configuration", () => {
					slave.hears = -1;
					V.temp.prostheticsConfig = "hearing";
				}));
			}
			if (slave.hears !== -2) {
				links.push(App.UI.DOM.passageLink("Disable", "Prosthetics Configuration", () => {
					slave.hears = -2;
					V.temp.prostheticsConfig = "hearing";
				}));
			}
			App.UI.DOM.appendNewElement("div", p, linkStrip(links), "choices");

			f.append(p);
		}
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function voice() {
		const f = document.createDocumentFragment();

		if (slave.electrolarynx === 1) {
			App.UI.DOM.appendNewElement("h2", f, "Voice");
			const p = document.createElement("p");
			p.append(`${He} 安装了电子喉。`);
			if (slave.voice === 0) {
				p.append("It is turned off.");
			} else if (slave.voice === 1) {
				p.append(`它被设为“低沉嗓音”模式。`);
			} else if (slave.voice === 2) {
				p.append(`它被设为“正常嗓音”模式。`);
			} else if (slave.voice === 3) {
				p.append(`它被设为“高亢嗓音”模式。`);
			}

			const links = [];
			if (slave.voice !== 0) {
				links.push(App.UI.DOM.passageLink("Disable", "Prosthetics Configuration", () => {
					slave.voice = 0;
					V.temp.prostheticsConfig = "voice";
				}));
			}
			if (slave.voice !== 1) {
				links.push(App.UI.DOM.passageLink("Deep voice setting", "Prosthetics Configuration", () => {
					slave.voice = 1;
					V.temp.prostheticsConfig = "voice";
				}));
			}
			if (slave.voice !== 2) {
				links.push(App.UI.DOM.passageLink("Standard voice setting", "Prosthetics Configuration", () => {
					slave.voice = 2;
					V.temp.prostheticsConfig = "voice";
				}));
			}
			if (slave.voice !== 3) {
				links.push(App.UI.DOM.passageLink("High voice setting", "Prosthetics Configuration", () => {
					slave.voice = 3;
					V.temp.prostheticsConfig = "voice";
				}));
			}
			App.UI.DOM.appendNewElement("div", p, linkStrip(links), "choices");

			f.append(p);
		}
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function limbs() {
		const f = document.createDocumentFragment();
		App.UI.DOM.appendNewElement("h2", f, "Limbs");

		App.UI.DOM.appendNewElement("p", f, App.Medicine.Limbs.selector(slave, App.Medicine.Limbs.currentLimbs(slave)));

		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function tail() {
		const f = document.createDocumentFragment();
		App.UI.DOM.appendNewElement("h2", f, "Tail");

		const p = document.createElement("p");

		if (slave.PTail === 1) {
			App.UI.DOM.appendNewElement("div", p, `${He} 已安装神经尾接口。你可以在这里分配和调整 ${his} 尾巴。`);

			if (slave.tail === "none") {
				const div = App.UI.DOM.appendNewElement("div", p);
				if (isProstheticAvailable(slave, "modT")) {
					App.Events.addNode(div, [
						"安装一条模块化尾巴，外形设计成以下动物的尾巴：",
						tailSelect()
					]);
				}
				const links = [];
				if (isProstheticAvailable(slave, "combatT") && slave.fuckdoll === 0) {
					links.push(App.UI.DOM.passageLink("Attach Combat Tail", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachTail";
						slave.tail = "combat";
						slave.tailColor = "jet black";
					}));
				}
				if (isProstheticAvailable(slave, "combatT2") && slave.fuckdoll === 0) {
					links.push(App.UI.DOM.passageLink("Attach Combat Tail Scorpio", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachTail";
						slave.tail = "stinger";
						slave.tailColor = "purple";
					}));
				}
				if (isProstheticAvailable(slave, "sexT")) {
					links.push(App.UI.DOM.passageLink("Attach Pleasure Tail", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachTail";
						slave.tail = "sex";
						slave.tailColor = "pink";
					}));
				}
				App.UI.DOM.appendNewElement("div", div, linkStrip(links), "choices");
			} else {
				App.UI.DOM.appendNewElement("div", p, `${He}目前附着着一条尾巴，如果你想更换它，首先需要将其卸下。`);
				App.UI.DOM.appendNewElement("div", p,
					App.UI.DOM.passageLink("Detach", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "detachTail";
						V.nextButton = "Continue";
						V.nextLink = "Prosthetics Configuration";
					}), "choices");

				if (slave.tail === "mod") {
					App.Events.addNode(p, [
						`${He}目前有一条模块化尾巴，造型像${App.Data.modTails.get(slave.tailShape).desc}。修改${his}尾巴的外观：`,
						tailSelect()
					], "div");
				}
			}
		} else {
			App.UI.DOM.appendNewElement("span", p, `${He} 没有安装神经尾接口，因此你无法为其安装尾巴。`, "note");
		}
		f.append(p);
		return f;

		/** @returns {HTMLSelectElement} */
		function tailSelect() {
			const sortedTails = Array.from(App.Data.modTails.keys())
				.sort((a, b) => a > b ? 1 : -1)
				.map(tail => {
					return {key: tail, name: App.Data.modTails.get(tail).animal};
				});
			return App.UI.DOM.makeSelect(sortedTails, slave.tailShape, tail => {
				V.temp.prostheticsConfig = "attachTail";
				slave.tail = "mod";
				slave.tailShape = /** @type {FC.TailShape} */ (tail);
				slave.tailColor = (slave.tailColor === "none") ? slave.hColor : slave.tailColor; // if color not set yet, match hair.
				cashX(forceNeg(V.modCost), "slaveMod", slave);
				App.UI.reload();
			});
		}
	}

	/** @returns {DocumentFragment} */
	function appendages() {
		const f = document.createDocumentFragment();
		App.UI.DOM.appendNewElement("h2", f, "返回");

		const p = document.createElement("p");

		if (slave.PBack === 1) {
			App.UI.DOM.appendNewElement("div", p, `${He}已安装神经背部接口。你可以在此处分配和调整${his}背部附属物。`);

			if (slave.appendages !== "none") {
				App.UI.DOM.appendNewElement("div", p, `${He}目前附着着背部附肢，如果你想更换它们，首先需要将它们卸下。`);
				App.UI.DOM.appendNewElement("div", p,
					App.UI.DOM.passageLink("Detach", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "detachAppendages";
						V.nextButton = "Continue";
						V.nextLink = "Prosthetics Configuration";
					}), "choices");
			} else {
				if (isProstheticAvailable(slave, "modW")) {
					App.UI.DOM.appendNewElement("div", p, "安装一对模块化翅膀，外观设计成：");

					const links = [];
					App.Data.modWings.forEach((value, key) => {
						links.push(App.UI.DOM.passageLink(`${value.animal}的翅膀`, "Prosthetics Configuration",
							() => {
								V.temp.prostheticsConfig = "attachAppendages";
								slave.appendages = "mod";
								slave.wingsShape = key;
								slave.appendagesColor = "white";
							}
						));
					});
					App.UI.DOM.appendNewElement("div", p, linkStrip(links), "choices");
				}
				const links = [];
				if (isProstheticAvailable(slave, "combatW") && slave.fuckdoll === 0) {
					links.push(App.UI.DOM.passageLink("安装一对战斗翅膀", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachAppendages";
						slave.appendages = "falcon";
						slave.appendagesColor = "jet black";
					}));
				}
				if (isProstheticAvailable(slave, "combatA1") && slave.fuckdoll === 0) {
					links.push(App.UI.DOM.passageLink(`安装“蛛形”战斗附肢`, "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachAppendages";
						slave.appendages = "arachnid";
						slave.appendagesColor = "jet black";
					}));
				}
				if (isProstheticAvailable(slave, "combatA2") && slave.fuckdoll === 0) {
					links.push(App.UI.DOM.passageLink(`附加 "Kraken" 战斗附肢`, "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachAppendages";
						slave.appendages = "kraken";
						slave.appendagesColor = "jet black";
					}));
				}
				if (isProstheticAvailable(slave, "flightW") && slave.fuckdoll === 0) {
					links.push(App.UI.DOM.passageLink("安装一对能够飞行的翅膀", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachAppendages";
						slave.appendages = "flight";
						slave.appendagesColor = "silver";
					}));
				}
				if (isProstheticAvailable(slave, "sexA")) {
					links.push(App.UI.DOM.passageLink("安装一套快感附肢", "Prosthetics Configuration", () => {
						V.temp.prostheticsConfig = "attachAppendages";
						slave.appendages = "sex";
						slave.appendagesColor = "pink";
					}));
				}
				App.UI.DOM.appendNewElement("div", p, linkStrip(links), "choices");
			}

			if (slave.appendages === "mod") {
				App.UI.DOM.appendNewElement("div", p,
					`${He} 目前有一对模块化翅膀，造型仿照 ${App.Data.modWings.get(slave.wingsShape).desc}。修改 ${his} 翅膀的外观：`);

				const links = [];
				App.Data.modWings.forEach((value, key) => {
					links.push(App.UI.DOM.passageLink(value.animal, "Prosthetics Configuration", () => {
						slave.wingsShape = key;
						cashX(forceNeg(V.modCost), "slaveMod", slave);
					}));
				});
				App.UI.DOM.appendNewElement("div", p, linkStrip(links), "choices");
			}
		} else {
			App.UI.DOM.appendNewElement("span", p, `${He} 没有安装神经背部接口，因此你无法连接附肢。`, "note");
		}
		f.append(p);
		return f;
	}

	/**
	 * @returns {DocumentFragment}
	 */
	function buyScreen() {
		const f = document.createDocumentFragment();
		App.UI.DOM.appendNewElement("h2", f, "Prosthetics");

		const p = document.createElement("p");
		App.UI.DOM.appendNewElement("span", p, `为 ${him} 装配假肢：`, "note");

		const gridDiv = document.createElement("div");
		gridDiv.classList.add("buy-prosthetics");

		gridDiv.append(document.createElement("div"));

		App.UI.DOM.appendNewElement("div", gridDiv, "Buy and fit");

		let tooltip;
		if (V.researchLab.level > 0) {
			tooltip = `取决于实验室速度，这可能比装配现有假肢更快，但几乎总是比先制造再装配到${him}身上更快。`;
		} else {
			tooltip = "有了实验室，你既能提高速度，又能降低成本。";
		}
		App.UI.DOM.appendNewElement("div", gridDiv, App.UI.DOM.spanWithTooltip("Construct in lab", tooltip));

		tooltip = "";
		if (V.researchLab.speed >= 300) { /* max speed */
			tooltip = "你的实验室速度极快，给奴隶安装假肢可以瞬间完成，不过你会牺牲一些效率。";
		} else if (V.researchLab.level > 0) {
			tooltip = "你的实验室速度不够快，无法立即安装义肢。";
		}

		const fastDiv = document.createElement("div");
		if (tooltip !== "") {
			fastDiv.append(App.UI.DOM.spanWithTooltip("Fast assembly", tooltip));
			fastDiv.style.textAlign = "right";
		}
		gridDiv.append(fastDiv);

		for (const prostheticID of App.Data.prostheticIDs) {
			addBuyRow(prostheticID, gridDiv);
		}
		p.append(gridDiv);
		f.append(p);

		return f;
	}

	/**
	 * @param {FC.prostheticID} prosthetic
	 * @param {HTMLDivElement} container
	 */
	function addBuyRow(prosthetic, container) {
		App.UI.DOM.appendNewElement("div", container, capFirstChar(App.Data.prosthetics[prosthetic].name));

		if (V.adjustProsthetics.some(p => p.id === prosthetic && p.slaveID === slave.ID)) {
			App.UI.DOM.appendNewElement("div", container, `目前正在义肢实验室为 ${him} 安装。`, ["full", "note"]);
		} else if (V.researchLab.tasks.some(p => p.type === "craftFit" && p.id === prosthetic && p.slaveID === slave.ID)) {
			App.UI.DOM.appendNewElement("div", container, `目前正在研究实验室为 ${him} 定制。`, ["full", "note"]);
		} else if (App.Data.prosthetics[prosthetic].level > V.prostheticsUpgrade) {
			App.UI.DOM.appendNewElement("div", container, `购买这些需要更好的契约。`, ["full", "note"]);
		} else if (isProstheticAvailable(slave, prosthetic)) {
			App.UI.DOM.appendNewElement("div", container, `Completed.`, ["full", "note"]);
		} else {
			if (V.prosthetics[prosthetic].amount > 0) {
				App.UI.DOM.appendNewElement("div", container,
					App.UI.DOM.passageLink("From storage", "Prosthetics Configuration", () => {
						V.adjustProsthetics.push({
							id: prosthetic,
							workLeft: App.Data.prosthetics[prosthetic].adjust,
							slaveID: slave.ID
						});
						V.prosthetics[prosthetic].amount -= 1;
					}));
			} else {
				App.UI.DOM.appendNewElement("div", container,
					App.UI.DOM.passageLink(cashFormat(App.Data.prosthetics[prosthetic].costs), "Prosthetics Configuration", () => {
						V.adjustProsthetics.push({
							id: prosthetic,
							workLeft: App.Data.prosthetics[prosthetic].adjust,
							slaveID: slave.ID
						});
						cashX(forceNeg(App.Data.prosthetics[prosthetic].costs), "slaveMod", slave);
					}));
			}

			if (V.prosthetics[prosthetic].research > 0) {
				const craftDiv = document.createElement("div");
				craftDiv.style.textAlign = "center";
				if (V.researchLab.level > 0 && V.prosthetics[prosthetic].research > 0) {
					craftDiv.append(App.UI.DOM.passageLink("Construct", "Prosthetics Configuration", () => {
						V.researchLab.tasks.push({
							type: "craftFit",
							id: prosthetic,
							/* 1.5: longer than adjust, but faster than adjust+craft. */
							workLeft: (App.Data.prosthetics[prosthetic].adjust + App.Data.prosthetics[prosthetic].craft) / 1.5,
							slaveID: slave.ID
						});
					}));
				}
				container.append(craftDiv);

				const instantDiv = document.createElement("div");
				instantDiv.style.textAlign = "right";
				if (V.researchLab.speed >= 300 && V.prosthetics[prosthetic].research > 0) { /* max speed */
					if (V.prosthetics[prosthetic].amount > 0) {
						const cost = App.Data.prosthetics[prosthetic].adjust * 50;
						instantDiv.append(App.UI.DOM.passageLink(`取自储备：${cashFormat(cost)}`,
							"Prosthetics Configuration", () => {
								cashX(-cost, "slaveMod", slave);
								addProsthetic(slave, prosthetic);
							}));
					} else {
						const cost = App.Data.prosthetics[prosthetic].costs * 2 + App.Data.prosthetics[prosthetic].adjust * 50;
						instantDiv.append(App.UI.DOM.passageLink(cashFormat(cost), "Prosthetics Configuration", () => {
							cashX(-cost, "slaveMod", slave);
							addProsthetic(slave, prosthetic);
						}));
					}
				}
				container.append(instantDiv);
			} else if (V.researchLab.level > 0) {
				App.UI.DOM.appendNewElement("div", container, "Not researched.", ["research", "note"]);
			} else {
				App.UI.DOM.appendNewElement("div", container, "你需要先建造一间实验室。", ["research", "note"]);
			}
		}
	}

	/**
	 * @param {Array<Element>} links
	 * @returns {DocumentFragment}
	 */
	function linkStrip(links) {
		const f = document.createDocumentFragment();
		if (links.length > 0) {
			f.append(links[0]);
			for (let i = 1; i < links.length; i++) {
				f.append(" | ", links[i]);
			}
		}
		return f;
	}
};

/**
 * @param {FC.SlaveState} slave
 */
App.UI.prostheticsConfigPassage = function(slave) {
	const node = new DocumentFragment();
	const r = [];
	const {
		He,
		he, his, him, himself
	} = getPronouns(slave);

	switch (V.temp.prostheticsConfig) {
		case "main":
			V.nextButton = "Confirm changes";
			V.nextLink = "Slave Interact";
			node.append(App.UI.prostheticsConfig(slave));
			break;
		case "hearing":
			V.temp.prostheticsConfig = "main";
			V.nextButton = "Continue";
			V.nextLink = "Prosthetics Configuration";
			if (slave.hears === 0) {
				r.push(`${his} 的听觉恢复时，${He} 歪了歪 ${his} 的头。`);
			} else if (slave.hears === -1) {
				r.push(`${He} 摇着 ${his} 的头，${his} 的听觉变得模糊。`);
			} else {
				r.push(`当${his}的听力突然被阻断时，${He}露出惊慌的表情。`);
			}
			break;
		case "voice":
			V.temp.prostheticsConfig = "main";
			V.nextButton = "Continue";
			V.nextLink = "Prosthetics Configuration";
			if (slave.voice === 0) {
				r.push(`${He} 试着测试${his}的新嗓音，却发现${he}已被弄哑了。`);
			} else if (slave.voice === 1) {
				r.push(`${He} tests out the`);
				if (canHear(slave)) {
					r.push(`sound`);
				} else {
					r.push(`feeling`);
				}
				r.push(`${his}新的低沉嗓音。`);
			} else if (slave.voice === 2) {
				r.push(`${He} tests out the`);
				if (canHear(slave)) {
					r.push(`sound`);
				} else {
					r.push(`feeling`);
				}
				r.push(`${his}新的普通嗓音。`);
			} else if (slave.voice === 3) {
				r.push(`${He} tests out the`);
				if (canHear(slave)) {
					r.push(`sound`);
				} else {
					r.push(`feeling`);
				}
				r.push(`${his}新的高亢嗓音。`);
			}
			break;
		case "detachTail":
			V.temp.prostheticsConfig = "main";
			V.nextButton = "Continue";
			V.nextLink = "Prosthetics Configuration";
			slave.tail = "none";
			slave.tailShape = "none";
			slave.tailColor = "none";
			r.push(`你发出释放信号，机械锁随即脱开，人造尾巴啪地弹落下来。`);
			break;
		case "attachTail":
			V.temp.prostheticsConfig = "main";
			V.nextButton = "Continue";
			V.nextLink = "Prosthetics Configuration";
			App.UI.DOM.appendNewElement("div", node, `安装${his}尾巴是个简单的过程，你只需将连接器推入插槽，就在${his}尾骨末端的位置，直到锁扣卡合。`);
			r.push(`完事后，${he} 回过头来，`);
			if (["cat", "leopard", "tiger", "jaguar", "lion"].includes(slave.tailShape)) {
				r.push(`神秘地左右摆动${his}的尾巴。`);
			} else if (["dog", "wolf", "jackal"].includes(slave.tailShape)) {
				r.push(`活力十足地左右摇晃 ${his} 的尾巴。`);
			} else if (slave.tailShape === "fox") {
				r.push(`缓缓摆动着${his}的尾巴，感受柔软的毛发拂过${his}的皮肤。`);
			} else if (slave.tailShape === "kitsune") {
				r.push(`缓缓摇摆 ${his} 的尾巴，陶醉于极其柔软蓬松的毛发轻拂 ${his} 的皮肤。`);
			} else if (slave.tailShape === "raccoon") {
				r.push(`欣赏${his}又长又蓬松的粗尾巴。`);
			} else if (slave.tailShape === "rabbit") {
				r.push(`轻轻扭动 ${his} 的小尾巴。`);
			} else if (slave.tailShape === "squirrel") {
				r.push(`欣赏着 ${his} ${his} 毛茸茸尾巴的尺寸。`);
			} else if (slave.tailShape === "horse") {
				r.push(`前后摆动着${his}的尾巴。`);
			} else if (slave.tailShape === "bird") {
				r.push(`抖松${his}的尾羽。`);
			} else if (slave.tailShape === "phoenix") {
				r.push(`抖松${his}的尾羽。`);
			} else if (slave.tailShape === "peacock") {
				r.push(`抖松${his}的尾羽。`);
			} else if (slave.tailShape === "raven") {
				r.push(`抖松${his}的尾羽。`);
			} else if (slave.tailShape === "swan") {
				r.push(`摇晃 ${his} 那一小束尾羽。`);
			} else if (slave.tailShape === "sheep") {
				r.push(`扭动着${his}短而毛茸茸的尾巴。`);
			} else if (slave.tailShape === "cow") {
				r.push(`swats ${himself} playfully.`);
			} else if (slave.tailShape === "gazelle") {
				r.push(`轻轻扭动 ${his} 的小尾巴。`);
			} else if (slave.tailShape === "deer") {
				r.push(`轻轻扭动 ${his} 的小尾巴。`);
			} else if (slave.tailShape === "succubus") {
				r.push(`朝你挥动${his}的尾巴，展现出相当灵巧的动作。`);
			} else if (slave.tailShape === "dragon") {
				r.push(`抚摸着${his}尾巴上的鳞片。`);
			} else if (slave.tail === "combat") {
				r.push(`试探性地把长尾左右甩了甩，然后瞄准一个备好的水果，以令人目眩的速度猛抽过去，看着它炸成碎块而微笑。`);
			} else if (slave.tail === "stinger") {
				r.push(`试探性地将那条长长的分节尾巴左右甩动，并试着用它抽打。随后 ${He} 将尾刺对准一个准备好的水果，发射出一枚投射物，并在准确击中 ${his} 目标时露出微笑。`);
			} else if (slave.tail === "sex") {
				r.push(`不小心启动了振动和润滑功能，吓了${him}一跳，弄得一团糟。`);
			} else {
				r.push(`欣赏着${his}的新尾巴。`);
			}
			break;
		case "detachAppendages":
			V.temp.prostheticsConfig = "main";
			V.nextButton = "Continue";
			V.nextLink = "Prosthetics Configuration";
			slave.appendages = "none";
			slave.wingsShape = "none";
			slave.appendagesColor = "none";
			r.push(`你发出释放信号，机械锁随即松开，使背部附肢得以取下。`);
			break;
		case "attachAppendages":
			V.temp.prostheticsConfig = "main";
			V.nextButton = "Continue";
			V.nextLink = "Prosthetics Configuration";
			App.UI.DOM.appendNewElement("div", node, `安装${his}的背侧附肢是个简单的过程，你只需将连接器推入位于${his}肩胛骨之间脊椎两侧的插槽，直到锁定到位。`);
			r.push(`完事后，${he} 回过头来，`);
			if (slave.wingsShape === "angel") {
				r.push(`试图扇动 ${his} 的翅膀。`);
			} else if (slave.wingsShape === "seraph") {
				r.push(`试图扇动 ${his} 的六只翅膀。`);
			} else if (slave.wingsShape === "demon") {
				r.push(`试图扇动 ${his} 的翅膀。`);
			} else if (slave.wingsShape === "dragon") {
				r.push(`试图拍打 ${his} 的翅膀。`);
			} else if (slave.wingsShape === "phoenix") {
				r.push(`试图扇动 ${his} 的翅膀。`);
			} else if (slave.wingsShape === "bird") {
				r.push(`试图扇动 ${his} 的翅膀。`);
			} else if (slave.wingsShape === "fairy") {
				r.push(`flutters ${his} wings.`);
			} else if (slave.wingsShape === "butterfly") {
				r.push(`flutters ${his} wings.`);
			} else if (slave.wingsShape === "moth") {
				r.push(`flutters ${his} wings.`);
			} else if (slave.wingsShape === "insect") {
				r.push(`flutters ${his} wings.`);
			} else if (slave.wingsShape === "evil") {
				r.push(`试图拍打 ${his} 的翅膀。`);
			} else if (slave.appendages === "falcon") {
				r.push(`欣赏${his}光滑锐利的翅膀。`);
			} else if (slave.appendages === "arachnid") {
				r.push(`试着伸展并收缩${his}那骇人的蜘蛛腿。最终${he}成功将${himself}抬离地面，并用这些腿四处移动。`);
			} else if (slave.appendages === "kraken") {
				r.push(`尝试伸展和收缩${his}的新触手。最终${he}成功将${himself}抬离地面，并利用触手四处移动。`);
			} else if (slave.appendages === "sex") {
				r.push(`试图检查 ${his} 新快感附肢的许多不同尖端，却不小心启动了它们的振动和润滑功能，吓了 ${him} 一跳，弄得一团糟。`);
			} else if (slave.appendages === "flight") {
				r.push(`尝试启动${his}的翅膀推进器。感到${his}的双脚离开地面，${he}急忙在飞得太高之前关闭推进器。`);
			} else {
				r.push(`欣赏${his}新的背部附肢。`);
			}
			break;
		default:
			console.error(new Error(`未处理的 V.temp.prostheticsConfig 值 '${V.temp.prostheticsConfig}'`));
	}
	App.Utils.scheduleSidebarRefresh();
	if (r.length > 0) {
		App.Events.addParagraph(node, r);
	}
	return node;
};
