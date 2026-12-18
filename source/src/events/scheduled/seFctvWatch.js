App.Events.SEfctvWatch = class SEfctvWatch extends App.Events.BaseEvent {
	constructor(actors, params) {
		super(actors, params);
	}

	eventPrerequisites() {
		return [
			() => V.FCTV.receiver > 0,
			() => V.FCTV.pcViewership.frequency !== -1,
			() => V.FCTV.pcViewership.count === 0,
			() => !(V.week > 50 && V.FCTV.remote < 2) // Run remote event instead
		];
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "FCTV";
		const tvDiv = App.UI.DOM.appendNewElement("div", node, watch(false, false, 0));
		tvDiv.id = "fctv-watch";

		/**
		 * @param {boolean} usedRemote
		 * @param {boolean} seeAll
		 * @param {number} selectedChannel
		 * @returns {DocumentFragment}
		 */
		function watch(usedRemote, seeAll, selectedChannel) {
			V.FCTV.pcViewership.count = V.FCTV.pcViewership.frequency;

			const frag = new DocumentFragment();
			const remoteContainer = document.createElement("span");

			let p = document.createElement("p");
			/** @type {DocumentFragment} */
			let showSelectionFrag = null;

			p.append(`漫长的一天后，你疲惫地告诉 `);
			if (S.Concubine) {
				p.append(`your concubine `);
				App.UI.DOM.appendNewElement("span", p, S.Concubine.slaveName, ["slave", "name", "simple"]);
			} else {
				p.append(V.assistant.name);
			}
			p.append(` 打开电视并 `);
			if (!usedRemote) {
				p.append(`把 FCTV 设为随机找节目。你那块超大屏幕闪亮开启，很快就开始播放热门流媒体服务的内容。`);
				if (V.cheatMode > 0 || (V.debugMode > 0 && V.debugModeEventSelection > 0) || V.FCTV.remote) {
					// Create "Use remote" link. Hide once clicked.
					const span = document.createElement("span");
					span.append(
						App.UI.DOM.link(
							"Use your remote",
							() => {
								usedRemote = true;
								remoteContainer.replaceChildren(createRemote(selectedChannel, seeAll));
								span.replaceChildren();
							}
						)
					);
					p.append(span);
				}
				const {frag, channel} = randomShow(seeAll);
				selectedChannel = channel;
				showSelectionFrag = frag;
			} else if (usedRemote && (V.cheatMode > 0 || (V.debugMode > 0 && V.debugModeEventSelection > 0) || V.FCTV.remote)) {
				p.append(`把遥控器拿给你，好让你挑选任何你感兴趣的节目。`);
				if (selectedChannel === V.FCTV.channel.last) {
					App.UI.DOM.appendNewElement("div", p, `你上周收看过这个频道，可能最好换个别的。`);
				}
				if (seeAll) {
					const div = document.createElement("div");
					div.append(`你的屏幕发出一声提示音，随后显示出一条消息：`);
					App.UI.DOM.appendNewElement("span", div, `出于测试目的，显示全部内容。`, ["note"]);
					p.append(div);
				}
			}

			frag.append(p);

			if (usedRemote && (V.cheatMode > 0 || (V.debugMode > 0 && V.debugModeEventSelection > 0) || V.FCTV.remote)) {
				remoteContainer.append(createRemote(selectedChannel, seeAll));
			}
			frag.append(remoteContainer);

			if (showSelectionFrag != null) {
				frag.append(showSelectionFrag);
			}

			if (selectedChannel === -1) {
				return frag; // random show found nothing
			}

			p = document.createElement("p");
			if (usedRemote) {
				p.append(`You select `);
			} else {
				p.append(`看起来随机函数选择了 `);
			}
			App.UI.DOM.appendNewElement("span", p, `channel number: ${selectedChannel}`, ["bold"]);

			// A little glue to get unique data based stuff to stick.
			if (selectedChannel === 16) {
				p.append(`. `);
			} else {
				p.append(`, `);
				if (selectedChannel === 11 && usedRemote) {
					p.append(`出于某个愚蠢的原因，`);
				}
			}
			p.append(displayShow(selectedChannel));
			frag.append(p);
			return frag;
		}

		/**
		 * @param {boolean} usedRemote
		 * @param {boolean} seeAll
		 * @param {number} selectedChannel
		 */
		function refresh(usedRemote, seeAll, selectedChannel) {
			tvDiv.replaceChildren(watch(usedRemote, seeAll, selectedChannel));
		}

		/**
		 * Creates a remote control for FCTV
		 * @param {number} selectedChannel
		 * @param {boolean} seeAll
		 * @returns {HTMLParagraphElement}
		 */
		function createRemote(selectedChannel, seeAll) {
			const p = document.createElement("p");
			p.classList.add("fctv-remote");
			const buttons = [];

			const possibleChannels = FCTV.channels();
			for (const i of possibleChannels) {
				if (showChannel(i, seeAll, true).canSelect > 0) {
					if (selectedChannel !== i) { // Channel you can choose
						buttons.push(
							App.UI.DOM.link(
								i.toFixed(0),
								() => {
									refresh(true, seeAll, i);
								}
							)
						);
					} else { // Already shown
						const link = App.UI.DOM.disabledLink(i.toFixed(0), [`Current channel`]);
						link.classList.add("fctv-remote-selected");
						buttons.push(link);
					}
				} else { // Channel you cannot choose
					buttons.push(
						App.UI.DOM.disabledLink(i.toFixed(0), [showChannel(i, seeAll, true).text])
					);
				}
			}

			// 4 is no longer a real channel, so put in a dummy button. 404, channel not found.
			buttons.splice(4, 0, App.UI.DOM.makeElement("span", "4"));

			const div = document.createElement("div");
			div.classList.add("fctv-remote-numbers");
			for (const button of buttons) {
				div.append(button);
			}
			p.append(div);
			App.UI.DOM.appendNewElement("div", p,
				App.UI.DOM.link(
					`Random`,
					() => {
						refresh(false, seeAll, selectedChannel);
					}
				),
				["fctv-remote-button"]
			);
			if (V.debugMode > 0 && V.debugModeEventSelection > 0) {
				App.UI.DOM.appendNewElement("div", p,
					App.UI.DOM.link(
						`Toggle inappropriate`,
						() => {
							seeAll = !seeAll;
							refresh(true, seeAll, selectedChannel);
						}
					),
					["fctv-remote-button"]
				);
			}
			return p;
		}

		/**
		 * @param {boolean} seeAll
		 * @returns {{frag:DocumentFragment, channel:number}}
		 */
		function randomShow(seeAll) {
			const frag = new DocumentFragment();

			const channels = FCTV.channels();
			channels.push(3); // Double chance for slave sale. Replaces old channel 4.

			// Three strikes, then move on
			for (let i = 0; i < 3; i++) {
				// Roll for a channel
				const channel = jsEither(channels);
				// See if we can show it
				const x = showChannel(channel, seeAll, false);
				if (x.canSelect === -1) {
					App.UI.DOM.appendNewElement("p", frag, channelFailed(x.text));
				} else {
					return {frag, channel};
				}
			}

			App.UI.DOM.appendNewElement("p", frag, `看来今晚 FCTV 上根本没有什么值得看的。`);
			return {frag, channel: -1};
		}

		/**
		 * @param {number} selection
		 * @param {boolean} seeAll
		 * @param {boolean} usedRemote
		 * @returns {{canSelect: number, text: string}}
		 */
		function showChannel(selection, seeAll, usedRemote) {
			let x = {canSelect: 1, text: ""};
			if (seeAll) {
				return x;
			}
			if (App.Data.FCTV.channels.has(selection)) {
				const channel = App.Data.FCTV.channels.get(selection);
				if (channel.hasOwnProperty("tags")) {
					x = checkTags(channel.tags);
				}
				if (channel.hasOwnProperty("disableSelection")) {
					if (usedRemote) {
						x.canSelect = -1;
					}
					x.text = `这个频道会在随机时间出现`;
				}
			} else {
				throw Error(`频道“${selection}”不存在`);
			}
			if (selection === 11) {
				if (V.purchasedSagBGone && V.FCTV.channel[num(selection, true)] > 2) {
					x.canSelect = -1;
					x.text = `检测到产品购买，正在跳过广告`;
				}
			}
			return x;
		}

		/**
		 * Text to frame if content won't work due to tags.
		 * @param {string} text Reason this channel/episode can't be shown
		 * @returns {Node}
		 */
		function channelFailed(text) {
			const frag = new DocumentFragment();
			frag.append(`显示了一条通知：`);
			App.UI.DOM.appendNewElement("span", frag, text, ["note"]);
			frag.append(`, changing program.`);
			return frag;
		}

		/**
		 * Displays just the channel itself, including art
		 * @param {number} selectedChannel
		 * @returns {Node}
		 */
		function displayShow(selectedChannel) {
			const frag = new DocumentFragment();

			/** @type {FctvChannel} */
			const channel = App.Data.FCTV.channels.get(selectedChannel);
			const epToShow = getEpisode(selectedChannel);

			// Fail code, so we fail
			if (epToShow === -1) {
				frag.append(`no valid episodes`);
				return frag;
			}

			// Increment the viewing record for this channel
			V.FCTV.channel[num(selectedChannel, true)]++;

			// Slave, if needed. Hosts and market slaves.
			let slave;
			if (channel.episode[epToShow].slaves) {
				slave = channel.episode[epToShow].slaves[0];
				if (!channel.disableSelection) { // Art for the slave market will be shown in longSlave
					App.Events.drawEventArt(frag, channel.episode[epToShow].slaves);
				}
			}
			if (channel.intro) {
			// @ts-ignore - intro is always a string in all channel definitions
				$(frag).append(channel.intro);
			}
			const episodeText = channel.episode[epToShow].text;
			if (episodeText) {
				if (typeof episodeText === 'function') {
				// @ts-ignore - wiki is a SugarCube extension method
					$(frag).wiki(episodeText(slave));
				} else {
				// @ts-ignore - wiki is a SugarCube extension method
					$(frag).wiki(episodeText);
				}
			}
			if (channel.outro) {
				if (typeof channel.outro === 'function') {
					frag.append(channel.outro(slave, epToShow));
				} else {
					frag.append(channel.outro);
				}
			}
			V.FCTV.channel.last = selectedChannel;
			return frag;

			/**
			 * @param {number} selected
			 */
			function getEpisode(selected) {
				let epToShow = -1; // -1 is the fail code.
				const epsArray = [];
				/** @type {FctvChannel} */
				const channel = App.Data.FCTV.channels.get(selected);
				const viewedCount = V.FCTV.channel[num(selected, true)] || 0;

				// Produce an array of episodes we can watch.
				for (let i = 0; i < channel.episode.length; i++) {
					const ep = channel.episode[i];
					if (ep.tags) {
						const x = checkTags(ep.tags);
						if (x.canSelect !== -1) {
							epsArray.push(i);
						}
					} else {
						epsArray.push(i);
					}
				}
				const availableEp = epsArray.length;
				if (epsArray.length === 0) {
					return -1; // Nothing to watch, fail.
				}

				if (availableEp > viewedCount) { // If we watched ep 0 last time, our view count will be 1. Now we can use 1 as our new ep, etc.
					epToShow = viewedCount;
				} else if (channel.loop === true) {
					// How many times have we been through this series. Let's say we watched 10 episodes, but there are only 3 uniques [0,1,2].
					const watchedEntireSeason = Math.trunc(viewedCount / availableEp); // we went through 3 times fully
					epToShow = viewedCount - (watchedEntireSeason * availableEp); // 10 - 3 seasons (9) is 1. So our last episode was the first, 0 in the array. And 1 is the next ep!
				} else { // We have seen all the episodes, return a random one
					epToShow = jsRandom(0, availableEp - 1);
				}
				if (epToShow === -1) {
					return epToShow;
				}
				return epsArray[epToShow];
			}
		}

		/**
		 * Checks the tags on a channel or an episode to determine if it can be shown.
		 * @param {FctvTags} tags
		 * @returns {{canSelect: number, text: string}} x
		 */
		function checkTags(tags) {
			let x = {
				canSelect: 1,
				text: ``
			};
			for (const tag in tags) {
				if (tag) {
					switch (tag) {
						case "hyperPreg":
							if (!V.seeHyperPreg) {
								x.canSelect = -1;
								x.text = `检测到过于快乐`;
							}
							break;
						case "preg":
							if (!V.seePreg) {
								x.canSelect = -1;
								x.text = `检测到烘焙过量`;
							}
							break;
						case "extreme":
							if (!V.seeExtreme) {
								x.canSelect = -1;
								x.text = `检测到拥抱过多`;
							}
							break;
						case "dicks":
							if (!V.seeDicks && !V.makeDicks) {
								x.canSelect = -1;
								x.text = `检测到过多热狗`;
							}
							break;
						case "incest":
							if (!V.seeIncest && tag === "incest") {
								x.canSelect = -1;
								x.text = `检测到过于熟稔`;
							}
							break;
						case "loli":
							if (V.minimumSlaveAge > 13 && tag === "loli") {
								x.canSelect = -1;
								x.text = `角色不够复古`;
							}
							break;
						default:
							throw Error(`标签“${tag}”对${tags}未知`);
					}
				}
			}
			return x;
		}
	}
};
