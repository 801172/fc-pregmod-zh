/**
 * @param {FC.SlaveState} slave
 * @returns {DocumentFragment}
 */
App.UI.SlaveInteract.modify = function(slave) {
	const {he, his} = getPronouns(slave);
	let el = new DocumentFragment();

	const isAgent = [Job.AGENT, Job.AGENTPARTNER].includes(slave.assignment);

	App.UI.DOM.appendNewElement('p', el, isAgent ? "召回你的代理人来改造他们。" : "把奴隶带到另一个房间。", ["scene-intro"]);

	if (isAgent) {
		return el;
	}

	el.append(rooms());

	return el;

	/**
	 * Makes a paragraph of link to send slaves to specific rooms
	 * @returns {HTMLParagraphElement}
	 */
	function rooms() {
		const p = document.createElement("p");

		makeRoomLink(p, "Auto salon", "Salon", '修改头发（颜色、长度、发型）、指甲，甚至肤色。');

		makeRoomLink(p, "Body mod studio", "Body Modification", ' 用穿孔、纹身、烙印甚至疤痕来标记你的奴隶。');

		makeRoomLink(p, "Remote surgery", "Remote Surgery", ` 通过最先进的整形手术及其他手段对你的奴隶进行外科改造。改变 ${his} 的感官、骨骼结构、器官，甚至更多。`);

		// Prosthetics
		if (V.prostheticsUpgrade > 0) {
			makeRoomLink(p, "Configure cybernetics", "Prosthetics Configuration", ` 如果${he}已通过手术植入了支持它的接口，可配置假肢。`,
				() => {
					V.temp.prostheticsConfig = "main";
				}
			);
		}

		// Analyze Pregnancy
		if (V.pregnancyMonitoringUpgrade > 0) {
			makeRoomLink(p, "Internal scan", "Analyze Pregnancy", ` 腹部和生殖器官的全面扫描。`);
		}

		return p;
	}

	/**
	 * Create a link with a note to send a slave to a specific room
	 * @param {Node} c
	 * @param {string} caption
	 * @param {string} passage
	 * @param {string} note
	 * @param {function ():void} [handler]
	 */
	function makeRoomLink(c, caption, passage, note, handler = () => {}) {
		const res = document.createElement('div');
		c.appendChild(res);
		res.appendChild(App.UI.DOM.link(caption, handler, [], passage));
		App.UI.DOM.appendNewElement('span', res, note, "note");
		return res;
	}
};
