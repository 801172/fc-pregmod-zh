// cSpell:words divs

/**
 * Need to know how to apply a patch? Go to the line with `====== 如何应用补丁 ======`.
 * Need to create a patch for a new feature? Then keep reading.
 * Need to create a patch to make an old save load correctly? Then keep reading and also read the contents of `====== 如何创建遗留补丁 ======`.
 *
 * Each patch should exist in its own file in `/src/data/patches/releases/`.
 * The naming scheme is: `[releaseID]_[描述此补丁作用的名称].js`.
 * With the exception of the underdash the naming scheme is the same as the rest of FC's files.
 *
 * Each patch file should have a single call to `App.Patch.register()` with a `App.Patch.Utils.PatchRecord` object as the only argument.
 * See {@link App.Patch.register} and {@link App.Patch.Utils.PatchRecord}
 *
 * Each function defined by `App.Patch.Utils.PatchRecord` is optional, only use the ones you need.
 * The definitions of each function and what it is used for can be found below starting on the line with `====== Functions and their use ======`.
 * The `releaseID` and `descriptionOfChanges` properties listed in `App.Patch.Utils.PatchRecord` are not optional.
 * 'releaseID` should be `App.Version.release` + 1，且应与补丁文件名中的数字相同。\n * `App.Version.release` 定义在第 ~13 行，位于 `/src/002-config/fc-version.js`\n * 每个只能有一个补丁 `releaseID`.
 * `descriptionOfChanges`应该是一个描述是什么改动导致需要此补丁的字符串。\n *\n * 有一些有用的函数位于`/src/data/dataUtils.js` and under {@link App.Utils}.
 * You should use {@link App.Patch.log}() to report what you are doing in each patch function.
 *
 * ====== Patch functions and their use ======
 *
 * `gameVariables` 用于存档变量上的任何内容（`V`) that isn't covered by another function.
 * @see V
 * `humanState` 用于任何需要针对基于某对象创建的对象进行修改的内容 `App.Entity.HumanState`.
 * @see App.Entity.HumanState
 * `slaveState` 用于任何需要针对基于某对象创建的对象进行修改的内容 `App.Entity.SlaveState`. * 参见 App.Entity.SlaveState\n *`tankSlaveState` 用于任何需要针对基于某对象创建的对象进行修改的内容 `App.Entity.TankSlaveState`.
 * @see App.Entity.TankSlaveState
 * `playerState` 用于任何需要针对基于某对象创建的对象进行修改的内容 `App.Entity.PlayerState`.\n * 参见 App.Entity.PlayerState\n *`fetus` 用于任何需要针对任何对象（子宫中的婴儿）进行修改的事项，其基于 `App.Entity.Fetus`。\n * 参见 App.Entity.Fetus\n * `infantState` 用于任何需要针对基于某对象创建的对象进行修改的内容 `App.Entity.InfantState`.
 * @see App.Entity.InfantState
 * `childState` 用于任何需要针对基于某对象创建的对象进行修改的内容 `App.Entity.ChildState`.
 * @see App.Entity.ChildState
 *
 * ====== How to create a legacy patch ======
 *
 * Legacy patches are mostly the same as normal patches except for a few differences.
 *
 * Legacy patches should never assume that a property exists, likewise they should never assume that a property doesn't exist.
 * The [Nullish coalescing operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
 * And [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
 * are both helpful in this regard.
 * So is `App.Utils.objectExistsAndHasKeys()` 处理简单/扁平对象时。\n * @see App.Utils.objectExistsAndHasKeys\n *\n * 旧版补丁的命名方案为： `legacy_[save's releaseID].js`.
 * The releaseID of a legacy patch should be the save's releaseID +1.
 *
 * If a legacy patch already exists for the save'releaseID，但存档仍然不会't load.
 * Then add the code needed to make the save load to the bottom of the existing patch.
 * Make sure not to modify the existing code in the patch as that code is what was required to get other peoples saves to load
 *
 * The first legacy patch that has been written is located at `/src/data/patches/releases/legacy_1055.js` and can serve as a guide.
 *
 * ====== How to apply a patch ======
 *
 * If you need to apply it to everything (loading an old save for example) then call `App.Patch.applyAll()`.
 * @see App.Patch.applyAll
 *
 * If you only need to patch a specific data structure then you should also do data verification.
 * Refer to the verification instructions at the top of `/src/data/verification/zVerify.js`
 * for the correct data verification function(s). Data verification does patching as needed.
 */

// TODO:@franklygeorge add a way to force apply a list of patch versions and types in order
// TODO:@franklygeorge move the "Open All Reports" code from App.EndWeek.slaveAssignmentReport to App.UI.DOM and then utilize it in the patch system

/**
 * registers a patch to the database
 * @param {App.Patch.Utils.PatchRecord} patchRecord
 */
App.Patch.register = (patchRecord) => {
	if (patchRecord.releaseID === 2000) {
		throw new Error("releaseID 2000 无法使用，跳过它并改用 2001");
	} else if (Object.keys(App.Patch.Patches).includes(String(patchRecord.releaseID))) {
		throw new Error(`每个 releaseID 只能有一个补丁，而 releaseID ${patchRecord.releaseID} 已经存在一个补丁。`);
	} else if (patchRecord.releaseID > App.Version.release) {
		throw new Error(`已存在针对版本${patchRecord.releaseID}的补丁，但App.Version.release === ${App.Version.release}。你是否忘记在'src/002-config/fc-version.js'中递增版本号了？`);
	} else if (patchRecord.descriptionOfChanges.trim() === "") {
		console.warn(`releaseID ${patchRecord.releaseID} 的 patchRecord 缺少描述`);
	}
	App.Patch.Patches[patchRecord.releaseID] = patchRecord;
};

/**
 * Visually displays a message and also prints it to the console
 * @param {string} message
 * @param {"info"|"warn"|"error"} type
 */
App.Patch.log = (message, type="info") => {
	const locator = `补丁 ${App.Patch.Utils.current.patch}["${App.Patch.Utils.current.type}"](${App.Patch.Utils.current.identifier})`;
	const eTemplate = `<span class="error">${locator}: ${message}</span>`;
	const wTemplate = `<span class="orange">${locator}: ${message}</span>`;
	const iTemplate = `<span>${locator}: ${message}</span>`;
	const div = App.UI.DOM.makeElement("div");
	if (type === "info") {
		// console.log(message);
		div.innerHTML = iTemplate;
	} else if (type === "error") {
		// console.error(message);
		div.innerHTML += eTemplate;
	} else if (type === "warn") {
		// console.warn(message);
		div.innerHTML += wTemplate;
	}
	App.Patch.Utils.current.div.append(div);
};

/**
 * Applies all available patches in order.
 * Skipping patches that have releaseID's that are less than the current releaseID
 * Updates the releaseID to match the last patch applied
 * @returns {DocumentFragment} a document fragment with the results of the patching
 */
App.Patch.applyAll = () => {
	// create a loading screen
	App.Patch.Utils.loadingScreen.start();

	// create our document fragment and our main divs
	const frag = document.createDocumentFragment();
	const head = App.UI.DOM.appendNewElement("div", frag);
	head.id = "patch-header";
	const cDiv = App.UI.DOM.appendNewElement("div", frag);
	cDiv.id = "patch-content";

	// get all available patches in reverse order so that when we call .pop we will get the smallest patch version
	let patchVersions = Object.keys(App.Patch.Patches).sort((a, b)=> +b - +a);

	// make sure a patch exists for App.Version.release
	if (Number(patchVersions[0]) < App.Version.release) {
		App.Patch.Utils.loadingScreen.end();
		throw new Error(`No patch exists for releaseID ${App.Version.release}! Did you make a patch? Instructions are in '/src/data/patches/patch.js'.`);
	}

	// remove all unneeded patch versions from the array
	patchVersions = patchVersions.filter((patchID) => { return Number(patchID) > V.releaseID; });
	// get the amount of the patches we are going to apply for later use
	const patchCount = patchVersions.length;

	// We use setTimeout here to give the App.Patch.applyAll() function time to return frag and SugarCube the time to change passages
	// The execution flow skips this setTimeout call temporarily
	setTimeout((() => {
		// get the elements we created earlier
		let f = document.getElementById("patch-content");
		let header = document.getElementById("patch-header");
		// this element was created by the App.Patch.Utils.loadingScreen.start() call
		let message = document.getElementById("patch-message");

		let verificationStart;

		/** This is called by App.Verify.everything() when it is done */
		const finalize = () => {
			if (getProp(V, "reportVerificationChanges", 0) === 0) {
				App.Patch.Utils.current.div.append(App.UI.DOM.makeElement('div', "由于变更检测已被禁用，因此跳过了它"));
			}

			// report the time taken and the amount of content added to current div
			const verificationTime = (new Date().getTime() - verificationStart).toLocaleString();
			const divLength = App.Patch.Utils.current.div.childNodes.length;

			f.append(App.UI.DOM.accordion(
				`Cleanup and Verification (${divLength}) (${verificationTime}ms)`,
				App.Patch.Utils.current.div,
				(divLength === 0 || getProp(V, "useAccordion", 1) > 0)
			));

			// handle App.Verify.Utils.verificationError
			if (App.Verify.Utils.verificationError) {
				header.innerHTML += `<span class="error">Verification failed!</span>`;
				console.error("Verification failed!");
				State.restore(); // restore the state to before patching
			} else {
				if (patchCount !== 0) {
					header.innerHTML += `<span class="green">${patchCount} patches applied! You are on release ${V.releaseID}</span>`;
				} else {
					header.innerHTML += `<span class="green">无需应用任何补丁！ You are on release ${V.releaseID}</span>`;
				}
				App.UI.DOM.appendNewElement("h3", f, "Done!");
				console.log("Done!");
			}

			header.innerHTML += `<br><span>See below for details</span><hr>`;

			// update the sidebar to remove any potential errors that were cause by being on an outdated save
			App.Utils.scheduleSidebarRefresh();

			// remove the loading screen so the user can see the results
			App.Patch.Utils.loadingScreen.end();

			App.Patch.Utils.current.div = undefined;
			// this is where the execution actually stops for the patching system
		};

		/**
		 * This function is called later in the code.
		 * It does verification and final cleanup after the patching is done
		 * @returns {undefined}
		 */
		const verifyAndCleanup = () => {
			// make a new div
			App.Patch.Utils.current.div = App.UI.DOM.makeElement("div");

			// Cleanup
			console.log(`Cleanup`);

			V.NaNArray = findNaN(); // reset NaNArray
			App.UI.SlaveSummary.settingsChanged(); // let slave summary know that settings may have changed

			// verification
			console.log(`Verification`);

			App.Verify.Utils.verificationError = false;
			try {
				verificationStart = new Date().getTime();
				// does the actual verification
				App.Verify.everything(App.Patch.Utils.current.div, finalize);
			} catch (e) {
				header.innerHTML += `<span class="error">Verification failed!</span>`;
				console.error("Verification failed!");
				App.Patch.Utils.current.div.append(App.UI.DOM.formatException(e));
				State.restore(); // restore the state to before patching
				header.innerHTML += `<br><span>See below for details</span><hr>`;
				// close the loading screen so that the user can see the error
				App.Patch.Utils.loadingScreen.end();
				return;
			}
		};

		const patchingStart = new Date().getTime();
		let i;

		/**
		 * This function is called later in the code.
		 * It applies a single patch.
		 * If there are more patches to apply it calls itself, if not then it calls verifyAndCleanup().
		 * @returns {undefined}
		 */
		const applyPatch = () => {
			const patchID = Number(patchVersions.pop());

			/** @type {{identifier: string, actor: FC.HumanState, div: HTMLDivElement}[]} */
			const wombs = [];

			const patchStart = new Date().getTime();

			const writePatchDiv = () => {
				// report the time taken and the amount of content added to current div
				const patchTime = (new Date().getTime() - patchStart).toLocaleString();
				const divLength = App.Patch.Utils.current.div.childNodes.length;

				f.append(App.UI.DOM.accordion(
					`Patch ${patchID} (${divLength}) (${patchTime}ms)`,
					App.Patch.Utils.current.div,
					(divLength === 0 || getProp(V, "useAccordion", 1) > 0)
				));
			};

			// patch
			try {
				// make a new div
				App.Patch.Utils.current.div = App.UI.DOM.makeElement("div");

				// Pre patch; This should always be the first patch
				App.Patch.Utils.gameVariables("pre", App.Patch.Utils.current.div, patchID);

				// PlayerState
				App.Patch.Utils.playerState("PC", V.PC, "PC", App.Patch.Utils.current.div, patchID);
				wombs.push({identifier: `V.PC`, actor: V.PC, div: App.Patch.Utils.current.div});

				// SlaveState
				for (const [ID, slave] of getSlaves(true)) {
					App.Patch.Utils.slaveState(
						`getSlave(${ID})`, slave, "main slave pool", App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `getSlave(${ID})`, actor: slave, div: App.Patch.Utils.current.div});
				}

				const hostage = V.detached?.hostage?.actor ?? getProp(V, "hostage");
				if (hostage) {
					App.Patch.Utils.slaveState(
						`getHostage().actor`, hostage, "detached hostage", App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `getHostage().actor`, actor: hostage, div: App.Patch.Utils.current.div});
				}

				const hostageWife = V.detached?.hostage?.wife ?? getProp(V, "hostageWife");
				if (hostageWife) {
					App.Patch.Utils.slaveState(
						`getHostage().wife`, hostageWife, "detached hostage wife", App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `getHostage().wife`, actor: hostageWife, div: App.Patch.Utils.current.div});
				}

				const boomerang = V.detached?.boomerang?.actor ?? getProp(V, "boomerangSlave");
				if (boomerang) {
					App.Patch.Utils.slaveState(
						`getBoomerang().actor`, boomerang, "detached boomerang",
						App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `getBoomerang().actor`, actor: boomerang, div: App.Patch.Utils.current.div});
				}

				const shelterSlave = V.detached?.shelter?.actor ?? getProp(V, "shelterSlave");
				if (shelterSlave) {
					App.Patch.Utils.slaveState(
						`getShelterSlave().actor`, shelterSlave, "detached shelter",
						App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `getShelterSlave().actor`, actor: shelterSlave, div: App.Patch.Utils.current.div});
				}

				const traitor = V.detached?.traitor?.actor ?? getProp(V, "traitor");
				if (traitor) {
					App.Patch.Utils.slaveState(
						`getTraitor().actor`, traitor, "detached traitor", App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `getTraitor().actor`, actor: traitor, div: App.Patch.Utils.current.div});
				}

				// TankSlaveState
				const tankSlaves = getTankSlaves(true);
				for (const [ID, tankSlave] of tankSlaves) {
					App.Patch.Utils.tankSlaveState(
						`getTankSlave(${ID})`, tankSlave, App.Patch.Utils.current.div, patchID
					);
					wombs.push({
						identifier: `getTankSlave(${ID})`,
						actor: tankSlave,
						div: App.Patch.Utils.current.div
					});
				}

				// InfantState
				const infants = getInfants(true);
				for (const [ID, infant] of infants) {
					App.Patch.Utils.infantState(
						`getInfant(${ID})`, infant, "infant slave pool", App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `getInfant(${ID})`, actor: infant, div: App.Patch.Utils.current.div}); // shouldn't be needed, but InfantStates are HumanStates so might as well make sure it is right
				}

				// ChildState
				// TODO:@franklygeorge this is waiting on FC.ChildState to be implemented
				const children = [];
				for (i in children) {
					App.Patch.Utils.childState(
						// @ts-ignore
						`children[${i}]`, children[i], "children", App.Patch.Utils.current.div, patchID
					);
					wombs.push({identifier: `children[${i}]`, actor: children[i], div: App.Patch.Utils.current.div});
				}

				// Wombs/Fetuses; This should always be below all the HumanState patches
				wombs.forEach((womb) => {
					App.Patch.Utils.patchWomb(womb.identifier, womb.actor, womb.div, patchID);
				});

				// CustomOrderSlave
				if (V.customSlave) {
					App.Patch.Utils.customSlaveOrder(
						"V.customSlave", V.customSlave, App.Patch.Utils.current.div, patchID
					);
				}
				if (V.huskSlave) {
					App.Patch.Utils.customSlaveOrder(
						"V.huskSlave", V.huskSlave, App.Patch.Utils.current.div, patchID
					);
				}

				// Post patch; This should always be the last patch
				App.Patch.Utils.gameVariables("post", App.Patch.Utils.current.div, patchID);
			} catch (e) {
				header.innerHTML += `<span class="error">Patching Failed when applying patch ${App.Patch.Utils.current.patch}["${App.Patch.Utils.current.type}"] to ${App.Patch.Utils.current.identifier}!</span>`;
				App.Patch.Utils.current.div.append(App.UI.DOM.formatException(e));
				State.restore(); // restore the state to before patching
				header.innerHTML += `<br><span>详情见下方</span><hr>`;
				// close the loading screen so that the user can see the error
				App.Patch.Utils.loadingScreen.end();
				writePatchDiv(); // write out the current patch div so the error can be read
				return;
			}

			writePatchDiv();

			// continue
			if (patchVersions.length !== 0) {
				// let the user know what we are doing, by changing the loading screen message
				message.innerHTML = `正在应用补丁 ${patchVersions.last()}...`;
				// give the DOM time to update and then call applyPatch() again
				setTimeout(applyPatch, 0);
			} else {
				const patchingTime = (new Date().getTime() - patchingStart).toLocaleString();
				f.append(App.UI.DOM.accordion(
					`修补结果（${patchCount} 个补丁）（${patchingTime} 毫秒）`,
					App.UI.DOM.makeElement('div', `补丁应用成功，在 ${patchingTime}ms 内应用了 ${patchCount} 个补丁`),
					true,
				));
				// let the user know what we are doing, by changing the loading screen message
				message.innerHTML = `正在清理并验证……`;
				// give the DOM time to update and then call verifyAndCleanup()
				setTimeout(verifyAndCleanup, 0);
			}
		};

		// start the patching
		if (patchVersions.length !== 0) {
			// let the user know what we are doing, by changing the loading screen message
			message.innerHTML = `正在应用补丁 ${patchVersions.last()}...`;
			// give the DOM time to update and then call applyPatch()
			setTimeout(applyPatch, 0);
		} else {
			// we didn't have any patches to apply but we still run verification
			App.UI.DOM.appendNewElement('div', f, `无需应用补丁`);
			// let the user know what we are doing, by changing the loading screen message
			message.innerHTML = `正在清理并验证……`;
			// give the DOM time to update and then call verifyAndCleanup()
			setTimeout(verifyAndCleanup, 0);
		}
	}), 0);

	// return the empty document
	// the first setTimeout above will execute soon after the passage change happens
	return frag;
};
