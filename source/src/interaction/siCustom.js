/**
 * @param {FC.HumanState} actor
 * @param {function():void} [refresh]
 * @returns {HTMLParagraphElement}
 */
globalThis.customImageSelector = (actor, refresh) => {
	refresh = refresh ?? App.UI.reload;
	const {
		him,
	} = getPronouns(actor);
	let el = document.createElement('p');
	el.append(`为 ${(actor.ID === SID.PC) ? "yourself" : him} 分配自定义图像： `);

	const textbox = document.createElement("input");
	textbox.value = actor.custom.image === null ? "" : actor.custom.image.filename;
	el.appendChild(textbox);

	let kbd = document.createElement('kbd');
	const select = document.createElement('select');
	select.style.border = "none";

	[
		"png",
		"jpg",
		"jpeg",
		"gif",
		"webm",
		"webp",
		"mp4"
	].forEach((fileType) => {
		const el = document.createElement('option');
		el.value = fileType;
		el.text = fileType.toUpperCase();
		select.add(el);
	});
	select.value = actor.custom.image ? actor.custom.image.format : "png";

	kbd.append(`.`);
	kbd.appendChild(select);
	el.appendChild(kbd);

	el.appendChild(
		App.UI.DOM.link(
			` Reset`,
			() => {
				actor.custom.image = null;
				refresh();
				App.Events.refreshEventArt(actor);
			},
		)
	);

	let choices = document.createElement('div');
	choices.className = "choices";
	let note = document.createElement('span');
	note.className = "note";
	note.append(`Place file in the `);
	note.appendChild(App.UI.DOM.makeElement('kbd', 'resources'));
	note.append(` 文件夹。请先从菜单中选择扩展名，然后在空白处输入文件名并按回车。例如，对于路径为 `);
	note.appendChild(App.UI.DOM.makeElement('kbd', `\\bin\\resources\\headgirl.png`));
	note.append(`, choose `);
	note.appendChild(App.UI.DOM.makeElement('kbd', 'png'));
	note.append(` then enter `);
	note.appendChild(App.UI.DOM.makeElement('kbd', 'headgirl'));
	note.append(`.`);

	choices.appendChild(note);
	el.appendChild(choices);

	textbox.onchange = () => {
		const c = actor.custom;
		if (textbox.value.length === 0) {
			c.image = null;
		} else {
			if (c.image === null) {
				c.image = {
					filename: textbox.value,
					format: /** @type {FC.ImageFormat} */ (select.value)
				};
			} else {
				c.image.filename = textbox.value;
			}
			refresh();
			App.Events.refreshEventArt(actor);
		}
	};
	select.onchange = () => {
		if (actor.custom.image !== null) {
			actor.custom.image.format = /** @type {FC.ImageFormat} */ (select.value);
			refresh();
			App.Events.refreshEventArt(actor);
		}
	};

	return el;
};

/**
 * @param {FC.SlaveState} slave
 * @param {function():void} refresh
 * @returns {HTMLDivElement}
 */
App.UI.SlaveInteract.custom = function(slave, refresh) {
	const {
		He, His,
		he, his, him,
	} = getPronouns(slave);

	const el = document.createElement('div');

	el.append(intro());

	App.UI.DOM.appendNewElement("h3", el, `Art`);
	el.append(
		customImageSelector(slave, refresh),
		customHairImage(),
		artSeed()
	);
	if (V.seeImages && V.imageChoice === 6) {
		el.append(App.Art.GenAI.UI.SlaveInteract.custom(slave, refresh));
	}

	App.UI.DOM.appendNewElement("h3", el, `Names`);
	el.append(
		playerTitle(),
		slaveFullName(),
		pronouns()
	);

	App.UI.DOM.appendNewElement("h3", el, `Description`);
	el.append(
		hair(),
		eyeColor(),
		customTattoo(),
		customOriginStory(),
		customDescription(),
		customSlaveTitle(),
		customLabel()
	);

	return el;

	function intro() {
		const frag = new DocumentFragment();
		let p;
		p = document.createElement('p');
		p.id = "rename";
		frag.append(p);

		p = document.createElement('p');
		p.className = "scene-p";
		p.append(`您可以在此处为您的奴隶的头发颜色、发型、纹身或其他任何内容输入自定义描述符。输入完成后，请按 `);
		p.appendChild(App.UI.DOM.makeElement("kbd", "enter"));
		p.append(` 以确认你的更改。这些自定义描述符会出现在你奴隶的描述中，但不会产生任何游戏效果。更改它们是免费的。`);
		frag.append(p);
		return frag;
	}

	function playerTitle() {
		let playerTitle = document.createElement('p');
		const label = document.createElement('div');
		let result;
		if (slave.devotion >= -50) {
			if (slave.custom.title !== "") {
				label.textContent = `你已指示${him}始终称呼你为${slave.custom.title}，如果${he}口齿不清，就会说成${slave.custom.titleLisp}。`;
			} else {
				label.textContent = `你期望${him}像你其他所有奴隶那样称呼你。`;
			}
			result = document.createElement('div');
			result.id = "result";
			result.className = "choices";

			let hiddenTextBox = document.createElement('span');
			let shownTextBox = document.createElement('span');
			if (slave.custom.title === "") {
				hiddenTextBox.appendChild(
					App.UI.DOM.link(
						`为${him}设置称呼您的自定义头衔`,
						() => {
							jQuery('#result').empty().append(shownTextBox);
						}
					)
				);
				result.appendChild(hiddenTextBox);
				shownTextBox.textContent = `Custom title: `;
				shownTextBox.append(
					App.UI.DOM.makeTextBox(
						"",
						v => {
							slave.custom.title = v;
							slave.custom.titleLisp = lispReplace(slave.custom.title);
							refresh();
						}
					)
				);
			} else {
				result.append(`${He} 正尽 ${his} 最大努力称呼你 `);
				result.append(
					App.UI.DOM.makeTextBox(
						slave.custom.title,
						v => {
							slave.custom.title = v;
							slave.custom.titleLisp = lispReplace(slave.custom.title);
							refresh();
						}
					)
				);
				result.appendChild(
					App.UI.DOM.link(
						` 停止使用自定义头衔`,
						() => {
							slave.custom.title = "";
							slave.custom.titleLisp = "";
							refresh();
						}
					)
				);
			}
			label.appendChild(result);
		} else {
			label.textContent = `你必须进一步摧毁${his}的意志，${he}才会用新的头衔称呼你。`;
			if (SlaveStatsChecker.checkForLisp(slave)) {
				if (slave.custom.titleLisp && slave.custom.titleLisp !== "") {
					label.textContent += `目前，${he} 打算继续称你为“${slave.custom.titleLisp}”。`;
				}
			} else {
				if (slave.custom.title && slave.custom.title !== "") {
					label.textContent += `目前，${he} 打算继续称你为“${slave.custom.title}”。`;
				}
			}
		}
		playerTitle.appendChild(label);
		return playerTitle;
	}

	function slaveFullName() {
		let slaveFullNameNode = document.createElement('span');
		if (
			((slave.devotion >= -50 || slave.trust < -20) && (slave.birthName !== slave.slaveName)) ||
			(slave.devotion > 20 || slave.trust < -20)
		) {
			slaveFullNameNode.appendChild(slaveName());
			slaveFullNameNode.appendChild(slaveSurname());
		} else {
			slaveFullNameNode.textContent = `你必须进一步摧毁${his}的意志，才能成功把新名字强加给${him}。`;
			slaveFullNameNode.className = "note";
		}

		return slaveFullNameNode;

		function slaveName() {
			const oldName = slave.slaveName;
			const oldSurname = slave.slaveSurname;
			// Slave Name
			let slaveNameNode = document.createElement('p');
			let label = document.createElement('div');
			let result = document.createElement('div');
			result.id = "result";
			result.className = "choices";
			const linkArray = [];

			label.append(`更改 ${his} 名字`);
			if (slave.birthName !== slave.slaveName) {
				if (slave.birthName === "") {
					label.append(`（${his}的本名不详）`);
				} else {
					label.append(`（${his}的本名是${slave.birthName}）`);
				}
			}
			label.append(`: `);

			label.append(
				App.UI.DOM.makeTextBox(
					slave.slaveName,
					v => {
						slave.slaveName = v;
						updateName(slave, {oldName: oldName, oldSurname: oldSurname});
					},
					false,
				)
			);

			slaveNameNode.appendChild(label);

			if (slave.slaveName === slave.birthName) {
				linkArray.push(App.UI.DOM.disabledLink(`${He} 的出生名叫 ${his}`, [`Nothing to reset`]));
			} else if (slave.birthName === "") {
				linkArray.push(App.UI.DOM.disabledLink(`${He}没有可恢复的本名`, [`Nothing to reset`]));
			} else {
				linkArray.push(App.UI.DOM.link(
					`恢复 ${his} 的本名`,
					() => {
						slave.slaveName = slave.birthName;
						updateName(slave, {oldName: oldName, oldSurname: oldSurname});
					}
				));
			}

			if (FutureSocieties.isActive('FSPastoralist')) {
				if (slave.lactation > 0) {
					linkArray.push(chooseThreeNames(`为 ${him} 随机选择一个奶牛名字`, App.Data.misc.cowSlaveNames));
				}
			}
			if (FutureSocieties.isActive('FSIntellectualDependency')) {
				if (slave.intelligence + slave.intelligenceImplant < -10) {
					linkArray.push(chooseThreeNames(`给${him}起一个随机的脱衣舞女名字`, App.Data.misc.bimboSlaveNames));
				}
			}
			if (FutureSocieties.isActive('FSChattelReligionist')) {
				linkArray.push(chooseThreeNames(`给${him}起一个随机的虔诚教名`, App.Data.misc.chattelReligionistSlaveNames));
			}
			if (slave.race === "catgirl") {
				linkArray.push(chooseThreeNames(`给 ${him} 起个随机的猫咪名字`, App.Data.misc.catSlaveNames));
			}
			result.append(App.UI.DOM.generateLinksStrip(linkArray));
			slaveNameNode.appendChild(result);
			return slaveNameNode;

			/**
			 * @param {string} title
			 * @param {string[]} array
			 */
			function chooseThreeNames(title, array) {
				const el = document.createElement("span");
				el.append(
					App.UI.DOM.link(
						title,
						() => {
							linkGuts();
						}
					)
				);
				return el;

				function linkGuts() {
					// Pick three random names, not including the slave's current name
					const names = array.filter(n => n !== slave.slaveName).pluckMany(3);

					// return the three names as links
					const nameLinks = names.map(n =>
						App.UI.DOM.link(n, () => {
							slave.slaveName = n;
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						})
					);
					nameLinks.push(
						App.UI.DOM.link("...", () => {
							linkGuts();
						})
					);
					jQuery(el).empty().append(App.UI.DOM.generateLinksStrip(nameLinks));
				}
			}
		}

		function slaveSurname() {
			// Slave Surname
			const oldName = slave.slaveName;
			const oldSurname = slave.slaveSurname;
			const linkArray = [];
			let slaveSurnameNode = document.createElement('p');
			let label = document.createElement('div');
			let result = document.createElement('div');
			result.id = "result";
			result.className = "choices";

			label.append(`Change ${his} surname`);
			if (slave.birthSurname !== slave.slaveSurname) {
				if (slave.birthSurname === "") {
					label.append(` (${his} birth surname is not known)`);
				} else {
					label.append(` (${his} birth surname was ${slave.birthSurname})`);
				}
			}
			label.append(`: `);

			label.append(
				App.UI.DOM.makeTextBox(
					slave.slaveSurname,
					v => {
						slave.slaveSurname = v;
						updateName(slave, {oldName: oldName, oldSurname: oldSurname});
					},
					false,
				)
			);

			slaveSurnameNode.appendChild(label);

			if (slave.slaveSurname === slave.birthSurname) {
				linkArray.push(
					App.UI.DOM.disabledLink(
						`Restore ${his} birth surname`,
						[`${He} has ${his} birth surname`]
					)
				);
			} else if (slave.birthSurname === "") {
				linkArray.push(
					App.UI.DOM.disabledLink(
						`Restore ${his} birth surname`,
						[`${He} has no birth surname to restore`]
					)
				);
			} else {
				linkArray.push(App.UI.DOM.link(
					`Restore ${his} birth surname`,
					() => {
						slave.slaveSurname = slave.birthSurname;
						updateName(slave, {oldName: oldName, oldSurname: oldSurname});
					}
				));
			}
			if (getSlave(slave.mother) || getSlave(slave.father) || slave.mother === SID.PC || slave.father === SID.PC) {
				linkArray.push(App.UI.DOM.link(
					`Regenerate ${his} surname based on current Universal Rules`,
					() => {
						regenerateSurname(slave);
						updateName(slave, {oldName: oldName, oldSurname: oldSurname});
					}
				));
			}
			if (V.surnameArcology) {
				linkArray.push(App.UI.DOM.link(
					`Give ${him} the arcology surname ${V.surnameArcology}`,
					() => {
						slave.slaveSurname = V.surnameArcology;
						updateName(slave, {oldName: oldName, oldSurname: oldSurname});
					}
				));
			}
			if (slave.slaveSurname) {
				linkArray.push(App.UI.DOM.link(
					`Take ${his} surname away`,
					() => {
						slave.slaveSurname = 0;
						updateName(slave, {oldName: oldName, oldSurname: oldSurname});
					}
				));
			}
			if (slave.relationship >= 5) {
				const spouse = getSlave(slave.relationshipTarget);
				if (spouse.slaveSurname && slave.slaveSurname !== spouse.slaveSurname) {
					const wifePronouns = getPronouns(spouse);
					linkArray.push(
						App.UI.DOM.link(
							`Give ${him} ${his} ${wifePronouns.wife}'s surname`,
							() => {
								slave.slaveSurname = spouse.slaveSurname;
								updateName(slave, {oldName: oldName, oldSurname: oldSurname});
							}
						)
					);
				}
			}
			if (slave.relationship === -3) {
				if (V.PC.slaveSurname && slave.slaveSurname !== V.PC.slaveSurname) {
					linkArray.push(
						App.UI.DOM.link(
							`Give ${him} your surname`,
							() => {
								slave.slaveSurname = V.PC.slaveSurname;
								updateName(slave, {oldName: oldName, oldSurname: oldSurname});
							}
						)
					);
				}
			}
			if (FutureSocieties.isActive('FSRomanRevivalist')) {
				linkArray.push(
					App.UI.DOM.link(
						`Give ${him} a random full Roman name`,
						() => {
							slave.slaveName = App.Data.misc.romanSlaveNames.random();
							slave.slaveSurname = App.Data.misc.romanSlaveSurnames.random();
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						}
					)
				);
			} else if (FutureSocieties.isActive('FSAztecRevivalist')) {
				linkArray.push(
					App.UI.DOM.link(
						`Give ${him} a random full Aztec name`,
						() => {
							slave.slaveName = App.Data.misc.aztecSlaveNames.random();
							slave.slaveSurname = 0;
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						}
					)
				);
			} else if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
				linkArray.push(
					App.UI.DOM.link(
						`Give ${him} a random full ancient Egyptian name`,
						() => {
							slave.slaveName = App.Data.misc.ancientEgyptianSlaveNames.random();
							slave.slaveSurname = 0;
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						}
					)
				);
			} else if (FutureSocieties.isActive('FSEdoRevivalist')) {
				linkArray.push(
					App.UI.DOM.link(
						`Give ${him} a random full feudal Japanese name`,
						() => {
							slave.slaveName = App.Data.misc.edoSlaveNames.random();
							slave.slaveSurname = App.Data.misc.edoSlaveSurnames.random();
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						}
					)
				);
			} else if (FutureSocieties.isActive('FSChineseRevivalist')) {
				linkArray.push(
					App.UI.DOM.link(
						`Give ${him} a random full Ancient Chinese name`,
						() => {
							slave.slaveName = App.Data.misc.chineseSlaveNames.random();
							slave.slaveSurname = App.Data.misc.chineseRevivalistSlaveSurnames.random();
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						}
					)
				);
			} else if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
				linkArray.push(
					App.UI.DOM.link(
						`Give ${him} a random full old Southern name`,
						() => {
							slave.slaveName = App.Data.misc.antebellumSlaveNames.random();
							slave.slaveSurname = App.Data.misc.antebellumSlaveSurnames.random();
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						}
					)
				);
			}
			if (FutureSocieties.isActive('FSDegradationist')) {
				linkArray.push(
					App.UI.DOM.link(
						`Give ${him} a degrading full name`,
						() => {
							DegradingName(slave);
							updateName(slave, {oldName: oldName, oldSurname: oldSurname});
						}
					)
				);
			}
			result.append(App.UI.DOM.generateLinksStrip(linkArray));
			slaveSurnameNode.appendChild(result);
			return slaveSurnameNode;
		}

		function updateName(slave, {oldName: oldName, oldSurname: oldSurname}) {
			let genepoolRec = isInGenePool(slave) ? getGenePoolRecordWriteMode(slave) : undefined;
			if (genepoolRec) {
				genepoolRec.slaveName = slave.slaveName;
				genepoolRec.slaveSurname = slave.slaveSurname;
				App.UI.SlaveInteract.rename(slave, {oldName: oldName, oldSurname: oldSurname});
			}
			refresh();
		}
	}

	function pronouns() {
		const pnNode = new DocumentFragment();

		const grp = new App.UI.OptionsGroup(); // note that OptionsGroup's default refresh will reload the entire page, which is desirable in this case
		grp.addOption("Pronouns to use:", "pronoun", slave)
			.addValue("Feminine", App.Data.Pronouns.Kind.female)
			.addValue("Masculine", App.Data.Pronouns.Kind.male)
			.addValue("Neuter/Toy", App.Data.Pronouns.Kind.neutral)
			// .addValue("Epicene/Plural", App.Data.Pronouns.Kind.epicene) - TODO: epicene pronouns have verb tense problems ("they is...")
			// .addValue("Custom", App.Data.Pronouns.Kind.custom) - TODO: custom pronoun mechanism is incomplete/broken right now
			.addComment(`${slave.slaveName} will be addressed as "${he}/${him}."`);

		pnNode.append(grp.render());

		return pnNode;
	}

	function hair() {
		let hairNode = new DocumentFragment();
		hairNode.appendChild(hairStyle());
		hairNode.appendChild(hairColor());
		return hairNode;

		function hairStyle() {
			let hairStyleNode = document.createElement('p');
			let label = document.createElement('div');
			label.append(`Custom hair description: `);

			label.append(
				App.UI.DOM.makeTextBox(
					slave.hStyle,
					v => {
						// @ts-expect-error string is not a valid FC.HairStyle
						slave.hStyle = v;
						refresh();
					}
				)
			);

			switch (slave.hStyle) {
				case "tails":
				case "dreadlocks":
				case "drills":
				case "cornrows":
				case "bangs":
					label.append(` "${His}头发梳成${slave.hStyle}。"`);
					break;
				case "ponytail":
					label.append(` "${His}的头发在${slave.hStyle}里。"`);
					break;
				case "hime":
					label.append(` "${His}的头发剪成${slave.hStyle}的发型。"`);
					break;
				default:
					label.append(` "${His} 的头发是${slave.hStyle}。"`);
					break;
			}
			hairStyleNode.appendChild(label);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 为获得最佳效果，请使用简短、不大写且不加标点的描述; for example: 'back in a ponytail'`, 'note'));
			hairStyleNode.appendChild(choices);
			return hairStyleNode;
		}

		function hairColor() {
			let hairStyleNode = document.createElement('p');
			let label = document.createElement('div');
			label.append(`Custom hair color: `);
			label.append(
				App.UI.DOM.makeTextBox(
					slave.hColor,
					v => {
						slave.hColor = v;
						refresh();
					}
				)
			);
			label.append(` "${His} 的头发是${slave.hColor}。"`);
			hairStyleNode.appendChild(label);

			let choices = document.createElement('div');
			choices.className = "choices";
			choices.appendChild(App.UI.DOM.makeElement('span', ` 为获得最佳效果，请使用简短、不大写且不加标点的描述; for example: '黑色带紫色挑染'`, 'note'));
			hairStyleNode.appendChild(choices);
			return hairStyleNode;
		}
	}

	function eyeColor() {
		let eyeColorNode = document.createElement('p');
		let label = document.createElement('div');
		if (getLenseCount(slave) > 0) {
			label.textContent = `${He} is wearing ${App.Desc.eyesColor(slave, "", "lense", "lenses")}.`;
		} else {
			label.textContent = `${He} has ${App.Desc.eyesColor(slave)}.`;
		}
		eyeColorNode.appendChild(label);

		let choices = document.createElement('div');
		choices.className = "choices";

		let eye;

		if (hasLeftEye(slave)) {
			eye = document.createElement('div');
			eye.append(`Custom left eye color: `);
			eye.append(
				App.UI.DOM.makeTextBox(
					slave.eye.left.iris,
					v => {
						slave.eye.left.iris = v;
						refresh();
					}
				)
			);
			choices.appendChild(eye);
		}
		if (hasRightEye(slave)) {
			eye = document.createElement('div');
			eye.append(`Custom right eye color: `);
			eye.append(
				App.UI.DOM.makeTextBox(
					slave.eye.right.iris,
					v => {
						slave.eye.right.iris = v;
						refresh();
					}
				)
			);
			choices.appendChild(eye);
		}
		choices.appendChild(App.UI.DOM.makeElement('span', `为获得最佳效果，请使用简短、不大写且不加标点的描述; for example: 'blue'`, 'note'));
		eyeColorNode.appendChild(choices);
		return eyeColorNode;
	}

	function customTattoo() {
		let el = document.createElement('p');
		el.append(`Change ${his} custom tattoo: `);
		el.appendChild(App.UI.DOM.makeTextBox(
			slave.custom.tattoo,
			v => {
				slave.custom.tattoo = v;
				refresh();
			}));

		let choices = document.createElement('div');
		choices.className = "choices";
		choices.appendChild(App.UI.DOM.makeElement('span', `For best results, use complete sentences; for example: '${He} 沿着 ${his} 颧骨纹着蓝色星星。'`, 'note'));
		el.appendChild(choices);

		return el;
	}

	function customOriginStory() {
		let el = document.createElement('p');
		el.append(`Change ${his} origin story: `);
		el.appendChild(App.UI.DOM.makeTextBox(
			slave.origin,
			v => {
				slave.origin = v;
				refresh();
			}));

		let choices = document.createElement('div');
		choices.className = "choices";
		choices.appendChild(App.UI.DOM.makeElement('span', ` 为获得最佳效果，请使用完整、首字母大写且带标点的句子; for example: '${He} 从宠物店跟着你回了家。'`, 'note'));
		el.appendChild(choices);

		return el;
	}

	function customDescription() {
		let el = document.createElement('p');
		el.append(`Change ${his} custom description: `);
		el.appendChild(
			App.UI.DOM.makeTextBox(
				pronounsForSlaveProp(slave, slave.custom.desc),
				v => {
					slave.custom.desc = v;
					refresh();
				}
			)
		);

		let choices = document.createElement('div');
		choices.className = "choices";
		choices.appendChild(App.UI.DOM.makeElement('span', ` 为获得最佳效果，请使用完整、首字母大写且带标点的句子; for example: '${He}在${his}左乳头上方有一颗美人痣。'`, 'note'));
		el.appendChild(choices);

		return el;
	}

	function customSlaveTitle() {
		let el = document.createElement('p');
		el.append(`Change ${his} custom slave title: `);
		el.appendChild(
			App.UI.DOM.makeTextBox(slave.custom.name,
				v => {
					slave.custom.name = v;
					refresh();
				}
			)
		);

		let choices = document.createElement('div');
		choices.className = "choices";
		choices.appendChild(App.UI.DOM.makeElement('span', ` 为获得最佳效果，应能填入类似这样的句子中: '${SlaveFullName(slave)}是一个“奴隶头衔”'`, 'note'));
		el.appendChild(choices);

		return el;
	}

	function customLabel() {
		let el = document.createElement('p');
		el.append(`Change ${his} custom label: `);
		el.appendChild(App.UI.DOM.makeTextBox(
			slave.custom.label,
			v => {
				slave.custom.label = v;
				refresh();
			}));

		let choices = document.createElement('div');
		choices.className = "choices";
		choices.appendChild(App.UI.DOM.makeElement('span', ` 为获得最佳效果，请使用简短短语; for example: 'Breeder.'`, 'note'));
		el.appendChild(choices);

		return el;
	}

	function artSeed() {
		const frag = new DocumentFragment();
		if (V.imageChoice === 4 || V.imageChoice === 6) { // webGL and AI art only right now
			App.UI.DOM.appendNewElement("p", frag, `Some rendering methods use a "seed value" to make small changes to the appearance of your slaves. If you'对这名奴隶不满意's appearance and correcting ${his} physical parameters doesn't seem to help, you can try replacing the seed value. Slaves with identical seeds will look identical; 游戏会仔细为克隆体和同卵双胞胎保留此值，但如果你在此处更改它，则需由你自行负责。`);

			const setArtSeed = (/** @type {number} */ num) => {
				slave.natural.artSeed = num;
				refresh();
				App.Events.refreshEventArt(slave);
			};
			const button = App.UI.DOM.makeElement("button", "Randomize");
			button.onclick = () => setArtSeed(jsRandom(0, 10 ** 14));
			const textbox = App.UI.DOM.makeTextBox(slave.natural.artSeed, (num) => setArtSeed(num), true);
			textbox.style.maxWidth = "12em";
			textbox.style.minWidth = "12em";
			App.UI.DOM.appendNewElement("p", frag, App.UI.DOM.combineNodes(
				"Art seed: ",
				textbox,
				button
			));
		}
		return frag;
	}

	function customHairImage() {
		let el = document.createElement('p');
		if (V.seeImages === 1 && V.imageChoice === 1) {
			if (!slave.custom.hairVector) {
				slave.custom.hairVector = 0;
			}
			el.append(`为${him}指定自定义头发SVG图像：`);

			el.appendChild(App.UI.DOM.makeTextBox(
				slave.custom.hairVector,
				v => {
					slave.custom.hairVector = v;
					refresh();
				}));

			el.appendChild(
				App.UI.DOM.link(
					` Reset`,
					() => {
						slave.custom.hairVector = 0;
						refresh();
						App.Events.refreshEventArt(slave);
					},
				)
			);
		}

		return el;
	}
};
