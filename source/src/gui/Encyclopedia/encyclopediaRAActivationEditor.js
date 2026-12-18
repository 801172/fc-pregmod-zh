App.Encyclopedia.addArticle("RA Condition Editor", function() {
	/**
	 * @param {HTMLElement} container
	 * @param {string} col1
	 * @param {string} col2
	 * @param {string} col3
	 */
	function tableHead(container, col1, col2, col3) {
		App.UI.DOM.appendNewElement("div", container, col1, "head");
		App.UI.DOM.appendNewElement("div", container, col2, "head");
		App.UI.DOM.appendNewElement("div", container, col3, "head");
	}

	/**
	 * @param {ReadonlyMap<string, Getter<*>>} getters
	 */
	function getterTable(getters) {
		const container = document.createElement("p");
		container.classList.add("rule-help-table");

		tableHead(container, "Name", "Description", "Requirements");

		for (const getter of getters.values()) {
			if (getter.visible && !getter.visible()) {
				continue;
			}
			App.UI.DOM.appendNewElement("div", container, getter.name);
			App.UI.DOM.appendNewElement("div", container, getter.description);
			const div = document.createElement("div");
			if (getter.requirements) {
				div.append(getter.requirements);
			}
			container.append(div);
		}

		return container;
	}

	/**
	 * @param {HTMLElement} container
	 * @param {string} name
	 * @param {string} description
	 * @param {string} dataTypes
	 */
	function transformerRow(container, name, description, dataTypes) {
		App.UI.DOM.appendNewElement("div", container, name);
		App.UI.DOM.appendNewElement("div", container, description);
		App.UI.DOM.appendNewElement("div", container, dataTypes);
	}

	function transformerTable() {
		const el = document.createElement("p");
		el.classList.add("rule-help-table");

		tableHead(el, "Name", "Description", "Data types");

		transformerRow(el, "还有", "如果所有输入值都为真，则为真。", "Boolean");
		transformerRow(el, "或者", "若至少一个输入值为真，则为真。", "Boolean");
		transformerRow(el, "Sum all", "汇总所有输入值", "Number");
		transformerRow(el, "Multiply all", "乘以所有输入值", "Number");
		transformerRow(el, "Maximum", "给出最大的输入值", "Number");
		transformerRow(el, "Minimum", "给出最小的输入值", "Number");
		transformerRow(el, "=, ≠", "根据比较器比较输入值 " +
			"中间。两边需要具有相同的数据类型。", "Boolean, Number, String");
		transformerRow(el, "<, ⩽, >, ⩾", "根据比较器比较输入值 " +
			"中间。两边需要具有相同的数据类型。", "Boolean, Number");
		transformerRow(el, "-", "从第一个值中减去第二个值", "Number");
		transformerRow(el, "/", "将第二个值除以第一个值", "Number");
		transformerRow(el, "Contains", "没错，如果第二个值位于第一个值中的某处",
			"字符串");
		transformerRow(el, "Matches", "如果第一个值与第二个值中的正则表达式匹配，则为真",
			"字符串");
		transformerRow(el, "Not …", "抵消输入值。", "Boolean");
		transformerRow(el, "如果 … 然后 … Else …",
			"如果第一个值为真，返回第二个值，否则返回第三个值。第二个" +
			"并且第三个输入值必须是相同的数据类型。", "Boolean / Any");

		return el;
	}

	const acc = new SpacedTextAccumulator();

	acc.push("<span class='bold'>注意：</span>在简单模式下，只有<span class='bold'>数据获取器</span>这一部分相关。");
	acc.toParagraph();

	acc.push("规则条件由两类元素组成：数据获取器和数据转换器。数据获取器可以 " +
		"从各处读取数值，然后可以用它们作为条件的基础。数据转换器" +
		"接受一个或多个元素作为输入，并将输入值转换为单个新值。它们共同" +
		"可以为激活规则创建复杂条件。");
	acc.toParagraph();

	acc.push("要构建新条件，请将所需元素从部件浏览器拖入主条件 " +
		"field next to it.");
	acc.toParagraph();

	App.UI.DOM.appendNewElement("h2", acc.container(), "Finding errors");
	acc.push("有可能创建无效的元素树，例如因为某个 " +
		"元素的数据类型错误。在这种情况下，规则上方会出现一条错误信息 " +
		"编辑器，损坏的元素会被标记出来。只要存在错误，规则就无法保存，并且将 " +
		"离开RA或编辑另一条规则时恢复到之前的状态。在错误信息中，第一个" +
		"错误对应最内层的损坏元素。解决错误时，建议由内向外" +
		"在外部，因为外部的错误往往是由更内部的错误引起的。");
	acc.toParagraph();

	App.UI.DOM.appendNewElement("h2", acc.container(), "Data transformers");
	acc.push("数据转换器可以处理3种不同的数据类型：布尔值、数字和字符串。并非所有转换器 " +
		"接受所有数据类型。数字和布尔值可以互换使用，转换方式如下： " +
		"将数字放入布尔转换器时，0 会被解释为 false，其他所有值都会被解释为 true。 " +
		"将布尔值放入数字转换器时，false 会被解释为 0，true 会被解释为 1。");
	acc.toParagraph();
	acc.container().append(transformerTable());

	App.UI.DOM.appendNewElement("h2", acc.container(), "Data getters");

	acc.push("有许多预定义的获取器，可从奴隶或全局读取值 " +
		"状态。它们总是有预定义的数据类型。");
	acc.toParagraph();

	let c = acc.container();
	App.UI.DOM.appendNewElement("h3", c, "Boolean getters");
	c.append(getterTable(App.RA.Activation.getterManager.booleanGetters));
	App.UI.DOM.appendNewElement("h3", c, "Assignment getters");
	acc.push("一种特殊的布尔型 getter，用于检查奴隶是否具有给定的指派");
	acc.toParagraph();
	c = acc.container();
	c.append(getterTable(App.RA.Activation.getterManager.assignmentGetters));
	App.UI.DOM.appendNewElement("h3", c, "Number getters");
	c.append(getterTable(App.RA.Activation.getterManager.numberGetters));
	App.UI.DOM.appendNewElement("h3", c, "String getters");
	c.append(getterTable(App.RA.Activation.getterManager.stringGetters));

	App.UI.DOM.appendNewElement("h3", c, "Custom getters");
	acc.push("如果需要更大的自由度来满足所需条件，可以使用自定义数据获取器。",
		"它作用于具有以下属性的上下文对象：",
		"<ul>",
		"<li>slave：当前对战的奴隶。</li>",
		"</ul>",
		"必须显式设置返回类型。如果设置的类型与实际返回类型不匹配，条件求值将会失败！");
	acc.toParagraph();
	acc.push("例如，要获取奴隶的名字，你可以使用");
	acc.push(App.UI.DOM.makeElement("span", "context => context.slave.slaveName", ["monospace"]));
	acc.push("并将 getter 类型设置为 string。");
	acc.toParagraph();
	acc.push(
		"奴隶属性的说明文档可参见",
		"<a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/raw/pregmod-master/devNotes/legacy files/slave%20variables%20documentation.md'>here.</a>",
		"或者，你可以查阅以下文件之一以了解所需的属性：",
		"<a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/src/js/states/001-GenePoolRecord.js'>001-GenePoolRecord.js (most physical attributes)</a>,",
		"<a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/src/js/states/002-HumanState.js'>002-HumanState.js (anything not in 001-GenePoolRecord.js that is shared with the player character)</a>, or",
		"<a target='_blank' class='link-external' href='https://gitgud.io/pregmodfan/fc-pregmod/-/blob/pregmod-master/src/js/states/003-SlaveState.js'>003-SlaveState.js (everything not in 001-GenePoolRecord.js or 002-HumanState.js)</a>",
	);
	acc.toParagraph();

	return acc.container();
}, "beingInCharge");
