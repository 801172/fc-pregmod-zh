/* eslint-disable camelcase */
/* eslint-disable no-unused-vars */
// cSpell:ignore onoffswitch, rajs

// rewrite of the rules assistant options page in JavaScript
// uses an object-oriented widget pattern
// wrapped in a closure so as not to pollute the global namespace
// the widgets are generic enough to be reusable; if similar user interfaces are ported to JS, we could move the classes to the global scope

/**
 * @returns {HTMLDivElement} container for the RA UI
 */
App.RA.options = (function() {
	const noDefaultSetting = {value: "!NDS!", text: "无默认设置"};

	/** @type {FC.RA.Rule} */
	let current_rule;
	let root;

	/**
	 * @returns {HTMLDivElement}
	 */
	function rulesAssistantOptionsWrapper() {
		const div = document.createElement("div");
		div.classList.add("rajs");
		rulesAssistantOptions(div);
		return div;
	}

	/**
	 * @param {HTMLDivElement} div
	 */
	function rulesAssistantOptions(div) {
		if (V.currentRule !== null) {
			const idx = V.defaultRules.findIndex(rule => rule.ID === V.currentRule);
			if (idx === -1) {
				current_rule = V.defaultRules[0];
			} else {
				current_rule = V.defaultRules[idx];
			}
		}
		root = new Root(div);
		App.Utils.PassageSwitchHandler.set(() => {
			saveSettings();
			App.RA.Activation.Editor.reset();
		});
	}

	/**
	 * @param {KeyboardEvent} e
	 * @returns {boolean} if enter key was pressed
	 */
	function returnP(e) { return e.keyCode === 13; }

	function newRule() {
		const rule = emptyDefaultRule();
		V.defaultRules.push(rule);
		V.currentRule = rule.ID;
		reload();
	}

	function removeRule() {
		const idx = V.defaultRules.findIndex(rule => rule.ID === current_rule.ID);
		if (V.raConfirmDelete) {
			if (!confirm(`移除规则？${V.defaultRules[idx].name}`)) { return; }
		}
		if (V.rulesToApplyOnce[V.defaultRules[idx].ID] !== "undefined") {
			delete V.rulesToApplyOnce[V.defaultRules[idx].ID];
		}
		V.defaultRules.splice(idx, 1);
		if (V.defaultRules.length > 0) {
			const new_idx = idx < V.defaultRules.length ? idx : V.defaultRules.length - 1;
			V.currentRule = V.defaultRules[new_idx].ID;
		} else {
			V.currentRule = null;
		}
		reload();
	}

	function lowerPriority() {
		if (V.defaultRules.length === 1) { return; } // nothing to swap with
		const idx = V.defaultRules.findIndex(rule => rule.ID === current_rule.ID);
		if (idx === 0) { return; } // no lower rule
		arraySwap(V.defaultRules, idx, idx - 1);
		reload();
	}

	function higherPriority() {
		if (V.defaultRules.length === 1) { return; } // nothing to swap with
		const idx = V.defaultRules.findIndex(rule => rule.ID === current_rule.ID);
		if (idx === V.defaultRules.length - 1) { return; } // no higher rule
		arraySwap(V.defaultRules, idx, idx + 1);
		reload();
	}

	/**
	 * @param {Element} container
	 * @returns {Function}
	 */
	function rename(container) {
		let rename = false;
		return () => {
			if (!rename) {
				container.appendChild(new RenameField());
				rename = true;
			}
		};
	}

	/**
	 * @param {string} name
	 */
	function changeName(name) {
		if (name === current_rule.name) {
			return;
		}

		// Make sure the string can be properly shown as a link.
		//
		// 1. Remove all control characters
		// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions/Unicode_Property_Escapes
		// https://unicode.org/reports/tr18/#General_Category_Property
		name = name.replace(/[\p{Cc}\p{Cf}]/gu, "");
		// 2. Remove whitespace from start and end
		name = name.trim();
		if (name.length < 1) {
			return;
		}

		current_rule.name = name;
		reload();
	}

	function duplicate() {
		const clonedRule = _.cloneDeep(current_rule);
		clonedRule.ID = generateNewID();
		clonedRule.name = `${clonedRule.name}的副本`;
		V.currentRule = clonedRule.ID;
		V.defaultRules.push(clonedRule);
		reload();
	}

	/**
	 * Reload the passage
	 */
	function reload() {
		saveSettings();
		App.RA.Activation.Editor.reset();
		const elem = root.element;
		elem.innerHTML = "";
		rulesAssistantOptions(elem);
	}

	/**
	 * Save the settings for this rule.
	 */
	function saveSettings() {
		if (current_rule) {
			App.RA.Activation.Editor.save(current_rule.condition);
		}
	}

	const parse = {
		integer(string) {
			const n = parseInt(string, 10);
			return isNaN(n) ? 0 : n;
		},
		boobs(string) {
			return Math.clamp(parse.integer(string), 0, 48000);
		},
		butt(string) {
			return Math.clamp(parse.integer(string), 0, 20);
		},
		lips(string) {
			return Math.clamp(parse.integer(string), 0, 100);
		},
		dick(string) {
			return Math.clamp(parse.integer(string), 0, 30);
		},
		balls(string) {
			return Math.clamp(parse.integer(string), 0, 125);
		},
	};

	/**
	 * The Element class wraps around a DOM element and adds extra functionality
	 * this is safer than extending DOM objects directly
	 * it also turns DOM manipulation into an implementation detail
	 */
	class Element {
		constructor(...args) {
			this.parent = null;
			this.element = this.render(...args);
			this.children = [];
		}

		/**
		 * @param {Element} child
		 */
		appendChild(child) {
			child.parent = this;
			this.children.push(child);
			child._appendContentTo(this.element);
			this.element.appendChild(child.element);
		}

		/**
		 * returns the first argument to simplify creation of basic container items
		 * @param {...any} args
		 * @returns {*}
		 */
		render(...args) {
			return args[0];
		}

		remove() {
			const idx = this.parent.children.findIndex(child => child === this);
			this.parent.children.slice(idx, 1);
			this.element.remove();
		}

		/**
		 * @protected
		 * @param {HTMLElement} container
		 */
		_appendContentTo(container) {
			container.appendChild(this.element);
		}
	}

	class Tab extends Element {
		constructor() {
			super();
		}

		render() {
			this.tabContent_ = document.createElement("div");
			this.tabContent_.classList.add("ra-container");
			return this.tabContent_;
		}

		appendChild(child) {
			child.parent = this;
			this.children.push(child);
			child._appendContentTo(this.tabContent_);
		}
	}

	class HeaderElement extends Element {
		/**
		 * @param {string} header
		 */
		constructor(header) {
			super(App.UI.DOM.makeElement("h2", header));
		}
	}

	class NoteElement extends Element {
		/**
		 * @param {string} note
		 * @param {...string} extraCssClasses
		 */
		constructor(note, ...extraCssClasses) {
			super(App.UI.DOM.makeElement("div", note, ["note", "grid-all-columns", ...extraCssClasses]));
		}
	}

	class ElementWithLabel extends Element {
		/**
		 * @param {string} label
		 * @param {*} args
		 */
		constructor(label, ...args) {
			super(...args);
			this.labelElement_ = App.UI.DOM.makeElement("span", label, ["ra-label"]);
		}

		/**
		 * @protected
		 * @param {HTMLElement} container
		 */
		_appendContentTo(container) {
			container.appendChild(this.labelElement_);
			super._appendContentTo(container);
		}
	}

	const _blockCallback = Symbol("阻止回调");
	// list of clickable elements
	// has a short explanation (the prefix) and a value display
	// value display can optionally be an editable text input field
	// it can be "bound" to a variable by setting its "onchange" method
	class EditorWithShortcuts extends ElementWithLabel {
		/**
		 *
		 * @param {string} prefix
		 * @param {Array} [data=[]]
		 * @param {boolean} [allowNullValue=true]
		 * @param {boolean} [editor=false]
		 * @param {boolean} [capitalizeShortcuts]
		 * @param {...any} args
		 */
		constructor(prefix, data = [], allowNullValue = true, editor = false, capitalizeShortcuts = false, ...args) {
			super(prefix, editor, ...args);
			this[_blockCallback] = false;
			this.selectedItem = null;
			/** @protected */
			this._allowNullValue = allowNullValue;
			/** @private */
			this._capitalizeShortcuts = capitalizeShortcuts;
			if (allowNullValue) {
				this.appendChild(new ListItem(capFirstChar(noDefaultSetting.text), null));
			}
			data.forEach(item => this.appendChild(this._createListItem(item)));
		}

		createEditor(...args) { return null; }

		createValueElement() { return document.createElement("strong"); }

		render(editor, ...args) {
			const elem = document.createElement("div");
			this.value = editor ? this.createEditor(...args) : this.createValueElement();
			if (this.value !== null) {
				elem.appendChild(this.value);
			}
			elem.classList.add("rajs-list");
			return elem;
		}

		inputEdited() {
			if (this.selectedItem) { this.selectedItem.deselect(); }
			this.setValue(this.getTextData());
			this.propagateChange();
		}

		selectItem(item) {
			if (this.selectedItem) { this.selectedItem.deselect(); }
			this.setValue(item.data);
			this.propagateChange();
		}

		trySetValue(what) {
			if (what == null && this._allowNullValue) {
				this.setValue(what);
				return;
			}
			const selected = this.children.filter(listItem => _.isEqual(listItem.data, what));
			if (selected != null && selected.length === 1) {
				this.selectItem(selected[0]);
			} else if (this._allowNullValue) {
				this.setValue(null);
			}
		}

		setValue(what) {
			if (what == null && !this._allowNullValue) { what = ""; }
			this.realValue = what;
			if (this[_blockCallback]) { return; }
			try {
				this[_blockCallback] = true;
				this.setTextValue(what);
				this.updateSelected();
			} finally {
				this[_blockCallback] = false;
			}
		}

		setTextValue(what) {
			const str = what === null ? "无默认设置" : `${what}`;
			if (this.value != null) {
				if (this.value.tagName === "INPUT") {
					this.value.value = str;
				} else {
					this.value.innerHTML = str;
				}
			}
		}

		getData() {
			return this.realValue;
		}

		getTextData() {
			return (this.value.tagName === "INPUT" ? this.parse(this.value.value) : this.selectedItem.data);
		}

		// customizable input field parser / sanity checker
		parse(what) { return what; }

		propagateChange() {
			if (this.onchange instanceof Function) {
				this.onchange(this.getData());
			}
		}

		dataEqual(left, right) {
			return _.isEqual(left, right);
		}

		updateSelected() {
			const dataValue = this.getData();
			let selected;
			if (dataValue == null) {
				selected = this.children.filter(listItem => listItem.data == null);
			} else {
				selected = this.children.filter(listItem => this.dataEqual(listItem.data, dataValue));
			}
			if (selected.length > 1) { throw Error(`多个快捷键匹配了${Serial.stringify(dataValue)}`); }
			if (selected.length === 1) {
				const listItem = selected[0];
				listItem.select(false);
				if (
					this.selectedItem != null &&
					!_.isEqual(this.selectedItem, listItem)
				) {
					this.selectedItem.deselect();
				}
				this.selectedItem = listItem;
			}
		}

		/**
		 * @private
		 * @param {string|string[]} item
		 * @returns {ListItem}
		 */
		_createListItem(item) {
			let display = '';
			let data = null;
			if (Array.isArray(item)) {
				display = item[0];
				data = item.length > 1 ? item[1] : display;
			} else {
				display = item;
				data = item;
			}
			if (this._capitalizeShortcuts) {
				display = capFirstChar(display);
			}
			return new ListItem(display, data);
		}
	}

	// a clickable item of a list
	class ListItem extends Element {
		constructor(displayvalue, data) {
			super(displayvalue);
			this.data = data !== undefined ? data : displayvalue;
			this.selected = false;
		}

		render(displayvalue) {
			const elem = document.createElement("span");
			elem.classList.add("rajs-list-item");
			elem.append(displayvalue);
			elem.onclick = () => { return this.select(); };
			return elem;
		}

		select(notify = true) {
			if (this.selected) { return false; }
			this.selected = true;
			this.element.classList.add("selected");
			if (notify) { this.parent.selectItem(this); }
			return true;
		}

		deselect() {
			this.element.classList.remove("selected");
			this.selected = false;
		}
	}

	class ListSelector extends ElementWithLabel {
		constructor(prefix, data = [], allowNullValue = true) {
			super(prefix, data, allowNullValue);
		}

		render(data, allowNullValue) {
			const elem = document.createElement("div");
			this.value = document.createElement("select");
			elem.appendChild(this.value);
			elem.classList.add("rajs-list");
			this.values_ = new Map();
			// now add options
			if (allowNullValue) {
				const nullOpt = document.createElement("option");
				nullOpt.value = noDefaultSetting.value;
				nullOpt.text = capFirstChar(noDefaultSetting.text);
				this.value.appendChild(nullOpt);
				this.values_.set(nullOpt.value, null);
			}
			for (const dr of data) {
				const dv = Array.isArray(dr) ? (dr.length > 1 ? [dr[1], dr[0]] : [dr[0], dr[0]]) : [dr, dr];
				const opt = document.createElement("option");
				opt.value = dv[0];
				opt.text = capFirstChar(dv[1]);
				this.value.appendChild(opt);
				this.values_.set(opt.value, dv[0]);
			}
			this.value.onchange = () => {
				this.inputEdited();
			};
			return elem;
		}

		getData() {
			return this.values_.get(this.value.value);
		}

		setValue(what) {
			// Array case to handle NippleShape
			this.value.value = (what === null || (Array.isArray(what) && !what.length)) ? noDefaultSetting.value : what;
		}

		inputEdited() {
			this.propagateChange();
		}

		propagateChange() {
			if (this.onchange instanceof Function) {
				this.onchange(this.getData());
			}
		}
	}

	/**
	 * Displays the <select> element with multiple choices
	 */
	class MultiListSelector extends ListSelector {
		constructor(prefix, data = []) {
			super(prefix, data, false);
		}

		render(data, allowNullValue) {
			const res = super.render(data, allowNullValue);
			this.value.multiple = true;
			return res;
		}

		getData() {
			const res = [];
			for (const opt of this.value.selectedOptions) {
				res.push(this.values_.get(opt.value));
			}
			return res;
		}

		setValue(what) {
			what = what || [];
			if (!Array.isArray(what)) {
				what = [what];
			}
			const vs = new Set(what);
			for (const opt of this.value.options) {
				opt.selected = vs.has(this.values_.get(opt.value));
			}
		}
	}

	class RadioSelector extends ElementWithLabel {
		/**
		 *
		 * @param {string} prefix
		 * @param {Array} [data=[]]
		 * @param {boolean} [allowNullValue=true]
		 * @param {string} [note=""]
		 */
		constructor(prefix, data = [], allowNullValue = true, note = "") {
			super(prefix, prefix, data, allowNullValue);
			// What great fun it is when render() is run inside super()
			if (note !== "") {
				App.UI.DOM.appendNewElement("span", this.elem, note, ["ra-comment"]);
			}
		}

		render(prefix, data, allowNullValue) {
			this.name_ = prefix.replace(' ', '_');
			const elem = document.createElement("div");
			this.values_ = new Map();
			this.radios_ = new Map();

			const values = [];
			if (allowNullValue) {
				values.push([noDefaultSetting.value, noDefaultSetting.text]);
				this.values_.set(noDefaultSetting.value, null);
			}
			for (const dr of data) {
				const dv = Array.isArray(dr) ? (dr.length > 1 ? [dr[1], dr[0]] : [dr[0], dr[0]]) : [dr, dr];
				values.push(dv);
				this.values_.set(`${dv[0]}`, dv[0]);
			}

			for (const v of values) {
				const inp = document.createElement("input");
				inp.type = "radio";
				inp.name = this.name_;
				inp.id = `${prefix}_${v[0]}`;
				inp.value = v[0];

				const lbl = document.createElement("label");
				lbl.htmlFor = inp.id;
				lbl.className = "ra-radio-label";
				lbl.innerHTML = capFirstChar(v[1]);
				inp.onclick = () => { this.inputEdited(); };
				this.radios_.set(v[0], inp);

				elem.appendChild(inp);
				elem.appendChild(lbl);
			}
			this.elem = elem;
			return elem;
		}

		getData() {
			return this.values_.get($(`input[name='${this.name_}']:checked`).val());
		}

		setValue(what) {
			const option = this.radios_.get(what === null ? noDefaultSetting.value : what);
			if (option) {
				option.checked = true;
			}
		}

		inputEdited() {
			this.propagateChange();
		}

		propagateChange() {
			if (this.onchange instanceof Function) {
				this.onchange(this.getData());
			}
		}
	}

	class List extends EditorWithShortcuts {
		constructor(prefix, data = [], allowNullValue = true, textinput = false, capitalizeShortcuts = true) {
			super(prefix, data, allowNullValue, textinput, capitalizeShortcuts);
			this.values = new Map();
			if (allowNullValue) {
				this.values.set(noDefaultSetting.value, noDefaultSetting.text);
			}
			data.forEach(d => {
				if (Array.isArray(d) && d.length > 1) {
					this.values.set(d[1], d[0]);
				} else {
					this.values.set(d, d);
				}
			});
			this.selectedValue = null;
		}

		createEditor() {
			const res = document.createElement("input");
			res.setAttribute("type", "text");
			res.classList.add("rajs-value"); //
			// call the variable binding when the input field is no longer being edited, and when the enter key is pressed
			res.onblur = () => {
				this.inputEdited();
			};
			res.onkeypress = (e) => {
				if (returnP(e)) { this.inputEdited(); }
			};
			return res;
		}

		getTextData() {
			return this.selectedValue;
		}

		setTextValue(what) {
			this.selectedValue = what;
			if (this.values.has(what)) {
				super.setTextValue(this.values.get(what));
			} else {
				super.setTextValue(what);
			}
		}
	}

	class StringEditor extends EditorWithShortcuts {
		constructor(prefix, data = [], allowNullValue = true, capitalizeShortcuts = true) {
			super(prefix, data, allowNullValue, true, capitalizeShortcuts);
		}

		createEditor() {
			const res = document.createElement("input");
			res.setAttribute("type", "text");
			res.classList.add("rajs-value");
			// call the variable binding when the input field is no longer being edited, and when the enter key is pressed
			res.onblur = () => {
				this.inputEdited();
			};
			res.onkeypress = (e) => {
				if (returnP(e)) { this.inputEdited(); }
			};
			$(res).click(() => res.setAttribute("placeholder", ""));
			return res;
		}
		setValue(what) {
			super.setValue(what);
			this.value.setAttribute("placeholder", what == null
				? `(${capFirstChar(noDefaultSetting.text)})`
				: '');
		}

		getTextData() {
			return this.value.value;
		}

		setTextValue(what) {
			this.value.value = what;
		}
	}

	class BooleanSwitch extends ElementWithLabel {
		/**
		 * @param {string} prefix
		 * @param {Array} values for "false" and "true"
		 */
		constructor(prefix, values = [false, true]) {
			super(prefix, prefix);

			/** @private */
			this.values_ = {
				false: values[0],
				true: values[1]
			};
		}

		render(prefix) {
			const elem = document.createElement("div");
			const switchContainer = document.createElement("div");
			switchContainer.className = "ra-onoffswitch";
			this.checkBox_ = document.createElement("input");
			this.checkBox_.type = "checkbox";
			this.checkBox_.className = "ra-onoffswitch-checkbox";
			this.checkBox_.id = `ra-option-${prefix}`;
			const switchLabel = document.createElement("label");
			switchLabel.className = "ra-onoffswitch-label";
			switchLabel.htmlFor = this.checkBox_.id;
			const innerSpan = document.createElement("span");
			innerSpan.className = "ra-onoffswitch-inner";
			const switchSpan = document.createElement("span");
			switchSpan.className = "ra-onoffswitch-switch";
			switchLabel.appendChild(innerSpan);
			switchLabel.appendChild(switchSpan);
			switchContainer.appendChild(this.checkBox_);
			switchContainer.appendChild(switchLabel);
			elem.appendChild(switchContainer);
			elem.classList.add("rajs-list");

			this.checkBox_.onchange = () => { this.inputEdited(); };
			return elem;
		}

		getData() {
			return this.values_[this.checkBox_.checked];
		}

		setValue(what) {
			this.checkBox_.checked = this.values_.true === what;
		}

		inputEdited() {
			this.propagateChange();
		}

		propagateChange() {
			if (this.onchange instanceof Function) {
				this.onchange(this.getData());
			}
		}
	}

	class NumericTargetEditor extends EditorWithShortcuts {
		/**
		 * @param {string} prefix
		 * @param {Array} [data=[]]
		 * @param {boolean} [allowNullValue=true]
		 * @param {number} [min=0]
		 * @param {number} [max=100]
		 * @param {boolean} [spinBox=false]
		 */
		constructor(prefix, data = [], allowNullValue = true, min = 0, max = 100, spinBox = false) {
			super(prefix, data, allowNullValue, spinBox, true, min, max);
		}

		createEditor(min, max) {
			/**
			 *
			 * @param op
			 * @param ui
			 */
			function makeOp(op, ui) {
				return {op, ui};
			}
			this.opSelector = document.createElement("select");
			for (const o of [makeOp('==', '='), makeOp('>=', "⩾"), makeOp('<=', '⩽'), makeOp('>', '>'), makeOp('<', '<')]) {
				const opt = document.createElement("option");
				opt.textContent = o.ui;
				opt.value = o.op;
				this.opSelector.appendChild(opt);
			}
			this.opSelector.classList.add("rajs-list");
			this.opSelector.onchange = () => {
				this.inputEdited();
			};

			this.numEditor = document.createElement("input");
			this.numEditor.type = "number";
			this.numEditor.min = min;
			this.numEditor.max = max;
			this.numEditor.classList.add("rajs-value"); //
			this.numEditor.onchange = () => {
				this.inputEdited();
			};
			this.numEditor.onkeypress = (e) => {
				if (returnP(e)) { this.inputEdited(); }
			};

			const res = document.createElement("span");
			res.appendChild(this.opSelector);
			res.appendChild(this.numEditor);
			return res;
		}

		parse(what) {
			return what === "" ? null : parseInt(what);
		}

		setValue(what) {
			if (_.isNumber(what)) { // shortcut list data is just numbers, turn them into targets
				what = App.RA.makeTarget(this.opSelector.value, what);
			}
			super.setValue(what);
		}

		setTextValue(what) {
			if (typeof what === 'number') { // comes from a pre-set
				this.numEditor.value = what.toString();
			} else if (what === null) {
				this.numEditor.value = null;
				this.opSelector.value = '==';
			} else if (typeof what === 'object') {
				this.numEditor.value = what.val;
				this.opSelector.value = what.cond;
			}
		}

		getTextData() {
			const v = this.parse(this.numEditor.value);
			return v === null ? null : App.RA.makeTarget(this.opSelector.value, v);
		}

		dataEqual(left, right) {
			// when comparing a plain number to a target, assume equal conditions
			const xor = (a, b) => (a) ? !(b) : !!(b);
			if (xor(_.isNumber(left), _.isNumber(right))) {
				left = _.isNil(left.val) ? left : left.val;
				right = _.isNil(right.val) ? right : right.val;
			}
			return _.isEqual(left, right);
		}
	}

	class NumericRangeEditor extends EditorWithShortcuts {
		/**
		 * @param {string} prefix
		 * @param {Array<[string, FC.NumericRange]>} [data=[]]
		 * @param {boolean} [allowNullValue=true]
		 * @param {number} [min=0]
		 * @param {number} [max=100]
		 */
		constructor(prefix, data = [], allowNullValue = true, min = 0, max = 100) {
			super(prefix, data, allowNullValue, true, true, min, max);
		}

		createEditor(min, max) {
			this._min = min;
			this._max = max;
			const res = document.createElement("span");

			/**
			 *
			 * @param lbl
			 * @param container
			 * @param editor
			 */
			function makeElem(lbl, container, editor) {
				const spinBox = document.createElement("input");
				spinBox.type = "number";
				spinBox.min = min;
				spinBox.max = max;

				const label = document.createElement("span");
				label.textContent = lbl;
				label.className = "ra-inline-label";

				const elem = document.createElement("span");
				elem.appendChild(label);
				elem.appendChild(spinBox);
				container.appendChild(elem);

				spinBox.onblur = () => {
					editor.inputEdited();
				};
				spinBox.onkeypress = (e) => {
					if (returnP(e)) { editor.inputEdited(); }
				};

				return spinBox;
			}

			this._minEditor = makeElem("Min", res, this);
			this._maxEditor = makeElem("Max", res, this);

			this._minEditor.addEventListener("input", event => {
				const v = parseInt(this._minEditor.value);
				if (!Number.isNaN(v)) {
					this._maxEditor.min = Math.max(this._min, v).toString();
				}
			});

			this._maxEditor.addEventListener("input", event => {
				const v = parseInt(this._maxEditor.value);
				if (!Number.isNaN(v)) {
					this._minEditor.max = Math.min(this._max, v).toString();
				}
			});

			return res;
		}

		getTextData() {
			/**
			 *
			 * @param what
			 */
			function parse(what) {
				return what === "" ? null : parseInt(what);
			}

			const vMin = parse(this._minEditor.value);
			const vMax = parse(this._maxEditor.value);
			return (vMin === null && vMax === null)
				? null
				: App.Utils.makeRange(vMin !== null ? vMin : this._min, vMax !== null ? vMax : this._max);
		}

		setTextValue(what) {
			if (what === null) {
				this._minEditor.value = null;
				this._maxEditor.value = null;
			} else {
				this._minEditor.value = what.min;
				this._maxEditor.value = what.max;
			}
		}
	}

	// Basically just a copy of NumericTargetEditor modified to handle strings as well
	class ExpressiveNumericTargetEditor extends EditorWithShortcuts {
		/**
		 * @param {string} prefix
		 * @param {Array} [data=[]]
		 * @param {boolean} [allowNullValue=true]
		 * @param {number} [min=0]
		 * @param {number} [max=100]
		 * @param {boolean} [spinBox=false]
		 */
		constructor(prefix, data = [], allowNullValue = true, min = 0, max = 100, spinBox = false) {
			super(prefix, data, allowNullValue, spinBox, true, min, max);
		}

		createEditor(min, max) {
			/**
			 *
			 * @param op
			 * @param ui
			 */
			function makeOp(op, ui) {
				return {op, ui};
			}
			this.opSelector = document.createElement("select");
			for (const o of [makeOp('==', '='), makeOp('>=', "⩾"), makeOp('<=', '⩽'), makeOp('>', '>'), makeOp('<', '<')]) {
				const opt = document.createElement("option");
				opt.textContent = o.ui;
				opt.value = o.op;
				this.opSelector.appendChild(opt);
			}
			this.opSelector.classList.add("rajs-list");
			this.opSelector.onchange = () => {
				this.inputEdited();
			};

			this.numEditor = document.createElement("input");
			this.numEditor.type = "text";
			this.numEditor.classList.add("rajs-value");
			this.numEditor.onblur = () => {
				this.inputEdited();
			};
			this.numEditor.onkeypress = (e) => {
				if (returnP(e)) { this.inputEdited(); }
			};

			const res = document.createElement("span");
			res.appendChild(this.opSelector);
			res.appendChild(this.numEditor);
			return res;
		}

		setValue(what) {
			if (_.isNumber(what)) { // shortcut list data is just numbers, turn them into targets
				what = App.RA.makeTarget(this.opSelector.value, what);
			}
			super.setValue(what);
		}

		setTextValue(what) {
			if (typeof what === 'number') {
				this.numEditor.value = what.toString();
			} else if (typeof what === 'string') {
				this.numEditor.value = what;
			} else if (what === null) {
				this.numEditor.value = null;
				this.opSelector.value = '==';
			} else if (typeof what === 'object') {
				this.opSelector.value = what.cond;
				this.numEditor.value = what.val;
			}
		}

		getTextData() {
			const n = this.numEditor.value !== "" ? Number(this.numEditor.value) : Number.NaN;	// Attempt to convert numEditor.value to number,
			const v = isNaN(n) ? this.numEditor.value : Math.floor(n);							// return numEditor.value as number if !NaN (should result in realValue being of number)
			return v === null || v === "" ? null : {cond: this.opSelector.value, val: v};
		}

		dataEqual(left, right) {
			// when comparing a plain number to a target, assume equal conditions
			const xor = (a, b) => (a) ? !(b) : !!(b);
			if (xor(_.isNumber(left), _.isNumber(right))) {
				left = _.isNil(left.val) ? left : left.val;
				right = _.isNil(right.val) ? right : right.val;
			}
			return _.isEqual(left, right);
		}
	}

	// a way to organize lists with too many elements in subsections
	// children are bound to the master list
	class ListSubSection extends ElementWithLabel {
		constructor(parent, label, pairs) {
			super(label);
			this.parent = parent;
			this.labelElement_.className = "ra-sub-label";
			pairs.forEach(item => this.appendChild(Array.isArray(item) ? new ListItem(...item) : new ListItem(item)));
		}

		render() {
			return document.createElement("div");
		}

		appendChild(child) {
			super.appendChild(child);
			child.parent = this.parent;
			this.parent.children.push(child);
		}
	}

	// similar to list, but is just a collection of buttons
	class Options extends Element {
		constructor(elements = []) {
			super();
			elements.forEach(element => { this.appendChild(element); });
		}

		render() {
			const elem = document.createElement("div");
			elem.classList.add("rajs-list");
			return elem;
		}
	}

	class OptionsWithLabel extends Options {
		constructor(prefix, elements = []) {
			super(elements);
			this.labelElement_ = document.createElement("span");
			this.labelElement_.className = "ra-label";
			this.labelElement_.innerHTML = prefix;
		}

		/**
		 * @protected
		 * @param {HTMLElement} container
		 */
		_appendContentTo(container) {
			container.appendChild(this.labelElement_);
			super._appendContentTo(container);
		}
	}

	// options equivalent of ListItem
	class OptionsItem extends Element {
		constructor(label, onclick, classes) {
			super(...arguments);
			this.label = label;
			this.onclick = onclick;
		}

		render(label, onclick, classes = []) {
			const elem = document.createElement("span");
			elem.classList.add("rajs-list-item", ...classes);
			elem.innerHTML = label;
			elem.onclick = () => { return this.onclick(this); };
			return elem;
		}
	}

	class ButtonList extends Element {
		render(label) {
			const elem = document.createElement("div");
			const labelel = document.createElement("span");
			labelel.innerHTML = label += ": ";
			elem.appendChild(labelel);
			return elem;
		}

		getSelection() {
			return (this.children
				.filter(child => child.selected)
				.map(child => child.setvalue)
			);
		}

		getAllValues() {
			return this.children.map(child => child.setvalue);
		}

		onchange() { return; }
	}

	class ButtonItem extends Element {
		constructor(label, setvalue, selected = false) {
			super(label, selected);
			this.selected = selected;
			this.setvalue = setvalue || label;
		}

		render(label, selected) {
			const container = document.createElement("div");
			container.classList.add("rajs-list-item");

			const labelel = document.createElement("span");
			labelel.innerHTML = label;

			const button = document.createElement("input");
			button.setAttribute("type", "checkbox");
			button.checked = selected;
			button.onchange = () => this.onchange(button.checked);
			labelel.onclick = () => button.click();

			container.appendChild(labelel);
			container.appendChild(button);

			return container;
		}

		onchange(value) {
			this.selected = value;
			this.parent.onchange(this);
		}
	}

	// rule import field
	class NewRuleField extends Element {
		constructor() {
			super();
		}

		render() {
			const element = document.getElementById("importfield");
			if (element !== null) {
				return element;
			}
			const container = document.createElement("div");
			container.id = "importfield";
			const textarea = document.createElement("textarea");
			textarea.placeholder = "在此粘贴你的规则";
			container.appendChild(textarea);
			this.textarea = textarea;
			const button = document.createElement("button");
			button.name = "Load";
			button.innerHTML = "读取";
			button.onclick = () => { this.loadNewRule(); };
			container.appendChild(button);
			return container;
		}

		loadNewRule() {
			const text = this.textarea.value;
			try {
				const rule = Serial.parse(text);
				if (Array.isArray(rule)) {
					rule.forEach(r => {
						r.ID = generateNewID();
						V.defaultRules.push(App.Update.RARuleDatatypeCleanup(r));
					});
				} else {
					rule.ID = generateNewID();
					V.defaultRules.push(App.Update.RARuleDatatypeCleanup(rule));
				}
				reload();
			} catch (e) {
				alert(`无法导入该规则：\n${e.message}`);
			}
		}
	}

	// I wasn't sure where to put this
	/** Returns true if any of the genetic mods is unlocked */
	function isAnyGeneModUnlocked() {
		let formulas = [V.RapidCellGrowthFormula, V.immortalityFormula, V.bioEngineeredFlavoringResearch, V.optimizedSpermFormula, V.enhancedProductionFormula, V.optimizedBreedingFormula];
		return formulas.some(f => f === 1);
	}

	// the base element, parent of all elements
	class Root extends Element {
		/**
		 * @param {HTMLDivElement} element
		 */
		constructor(element) {
			super(element);
			this.appendChild(new RuleSelectorContainer());
			if (V.defaultRules.length === 0) {
				return;
			}
			this.appendChild(new ActivationConditionContainer());

			const tabBar = new App.UI.Tabs.TabBar("ra");
			tabBar.addTab("外貌", "appearance", (new AppearanceTab()).element);
			tabBar.addTab("美容", "cosmetic", (new CosmeticTab()).element);
			tabBar.addTab("身体改造", "body-mod", (new BodyModTab()).element);
			tabBar.addTab("自动手术", "autosurgery", (new AutosurgeryTab()).element);
			// This way the Gene Mod tab doesn't show up empty
			if (isAnyGeneModUnlocked() || V.geneticMappingUpgrade >= 2) {
				tabBar.addTab("基因改造", "gene-mod", (new GeneModTab()).element);
			}
			tabBar.addTab("体能训练", "regimen", (new RegimenTab()).element);
			tabBar.addTab("行为", "behavior", (new BehaviourTab()).element);
			tabBar.addTab("其他", "other", (new OtherTab()).element);
			element.append(tabBar.render());
		}

		render(element) {
			const div = document.createElement("div");
			const greeting = App.UI.DOM.makeElement("p", null, "scene-intro");

			// App.UI.DOM.appendNewElement("h1", div, `规则助手`);
			App.UI.DOM.appendNewElement("div", greeting, `${properTitle()}，我会检查你的奴隶并做出有益的改变。抱歉，${properTitle()}，但这个功能……尚未完全完成。它可能有一些严重的限制。请使用“${noDefaultSetting.text}”选项来标识我不应处理的区域。`);
			App.UI.DOM.appendNewElement("div", greeting, `对于乳房、臀部、嘴唇、阴茎和睾丸注射之类的事情，你只需要在身体训练中设置增长目标，我会尽力找出最佳实现方式。你可能不需要为每个部位单独设置规则，也不必担心注射结束的问题。`);
			App.UI.DOM.appendNewElement("div", greeting, `请注意，手术只会施加于顶层公寓中的奴隶，并且要到周末才会进行。手术结果会包含在奴隶的个体报告中，而不是与 RA 的其他效果一起显示。`);
			const summary = App.UI.DOM.appendNewElement("div", greeting, `你随时可以在 `);
			summary.append(App.UI.DOM.passageLink("摘要视图", "Rules Assistant Summary"));
			summary.append(".");
			div.append(greeting);
			element.append(div);
			return element;
		}
	}

	class RuleSelectorContainer extends Element {
		constructor() {
			const div = document.createElement("div");
			div.classList.add("rajs-box");
			super(div);
			if (V.defaultRules.length === 0) {
				const paragraph = document.createElement("div");
				paragraph.innerHTML = "<strong>无规则</strong>";
				this.appendChild(new Element(paragraph));
				this.appendChild(new EmptyRulesTransformations());
				this.appendChild(new AutoSurgeryFacilitiesSwitch());
			} else {
				this.appendChild(new RuleSelector());
				this.appendChild(new RuleTransformations());
				this.appendChild(new AutoSurgeryFacilitiesSwitch());
			}
		}
	}

	// options displayed when there are no rules
	class EmptyRulesTransformations extends Options {
		constructor() {
			super();
			const newrule = new OptionsItem("添加新规则", () => { newRule(); });
			this.appendChild(newrule);
			const importrule = new OptionsItem("导入规则", () => { root.appendChild(new NewRuleField()); });
			this.appendChild(importrule);
		}
	}

	// buttons for selecting the current rule
	class RuleSelector extends List {
		constructor() {
			super(null, V.defaultRules.map(i => [App.UI.DOM.makeElement("span", i.name, ["rajs-rules-inner"]), i]), false, false, false);

			this.onchange = function(rule) {
				if (V.currentRule === rule.ID) {
					return;
				}
				V.currentRule = rule.ID;
				reload();
			};
			this.element.classList.add("rajs-rules");

			let dragged = -1;
			this.element.querySelectorAll('.rajs-list-item').forEach((item, idx) => {
				item.draggable = true;
				if (item.textContent === current_rule.name) {
					item.classList.add("selected");
				}
				item.ondragstart = () => dragged = idx;
				item.ondragover = (evt) => evt.preventDefault();
				item.ondrop = () => {
					if (dragged === -1) { return; }
					const rule = V.defaultRules.splice(dragged, 1)[0];
					V.defaultRules.splice(idx, 0, rule);
					dragged = -1;
					reload();
				};
			});
		}

		createValueElement() {
			return null;
		}

		_appendContentTo(container) {
			// Overwrite to control the CSS classes applied to the label
			container.append("当前规则： ");
			App.UI.DOM.appendNewElement("span", container, current_rule.name, ["current-rule-name"]);
			container.appendChild(this.element);
		}
	}

	// buttons for doing transformations on rules
	class RuleTransformations extends Options {
		constructor() {
			super();
			this.element.classList.add("rajs-options");

			this.appendChild(new OptionsItem("新规则", newRule));
			this.appendChild(new OptionsItem("删除规则", removeRule, ["warning"]));
			this.appendChild(new OptionsItem("应用规则", () => {
				saveSettings();
				this.appendChild(new ApplicationLog());
			}));
			this.appendChild(new OptionsItem("降低优先级", lowerPriority));
			this.appendChild(new OptionsItem("提高优先级", higherPriority));
			this.appendChild(new OptionsItem("Rename", rename(this)));
			this.appendChild(new OptionsItem("Duplicate", duplicate));
			this.appendChild(new OptionsItem("导出此规则", () => this.appendChild(new ExportField(current_rule))));
			this.appendChild(new OptionsItem("导出所有规则", () => this.appendChild(new ExportField(...V.defaultRules))));
			this.appendChild(new OptionsItem("导入规则", () => this.appendChild(new NewRuleField())));
		}
	}

	class AutoSurgeryFacilitiesSwitch extends ButtonItem {
		constructor() {
			super("对顶层公寓外的奴隶应用自动手术", false, (V.rulesAssistantFacilitiesAutosurgery === true));
		}

		onchange() {
			V.rulesAssistantFacilitiesAutosurgery = !V.rulesAssistantFacilitiesAutosurgery;
		}
	}

	class ApplicationLog extends Element {
		render() {
			const elem = document.querySelector("#application-log") || document.createElement("div");
			elem.id = "application-log";
			elem.innerHTML = getSlaves().map(slave => DefaultRules(slave)).join("");
			if (V.experimental.raSortOutput === 1) { // sort RA output mod
				// Get the text content from the element
				const text = elem.innerHTML;
				// Split the text into an array of lines
				const lines = text.split('<br>');
				// Sort the array of lines
				lines.sort();
				// Join the sorted lines back into a single string
				const sortedText = lines.join('<br>');
				// Update the innerHTML of the element with the sorted text
				elem.innerHTML = sortedText;
			}
			return elem;
		}
	}

	class RenameField extends Element {
		constructor() {
			super();
			this.element.onblur = () => changeName(this.element.value);
			this.element.onkeypress = (e) => { if (returnP(e)) { changeName(this.element.value); } };
		}

		render() {
			const elem = document.createElement("input");
			elem.setAttribute("type", "text");
			elem.setAttribute("value", current_rule.name);
			return elem;
		}
	}

	class ExportField extends Element {
		render(...args) {
			let element = /** @type {HTMLTextAreaElement} */ (document.getElementById("exportfield"));
			if (element === null) {
				element = document.createElement("textarea");
				element.id = "exportfield";
			}
			element.value = Serial.stringify(args, null, 2);
			return element;
		}
	}

	class ActivationConditionContainer extends Element {
		constructor() {
			const div = document.createElement("div");
			div.classList.add("rajs-box");
			super(div);

			const header = new HeaderElement("激活条件").element;
			const content = document.createElement("div");

			content.append(
				new NoteElement("控制此规则将应用于哪些奴隶。").element,
				new ConditionBuilder().element,
				new SpecificInclusionExclusion().element,
				new ApplyRuleOnce().element,
			);

			App.UI.DOM.elementToggle(header, [content], false);

			div.append(header, content);
		}
	}

	class ConditionBuilder extends Element {
		render() {
			return App.RA.Activation.Editor.build(current_rule.condition);
		}
	}

	class SpecificInclusionExclusion extends Options {
		constructor() {
			super();
			this.appendChild(new OptionsItem("仅限于特定奴隶", () => this.show_slave_selection()));
			this.appendChild(new OptionsItem("排除特定奴隶", () => this.show_slave_exclusion()));
			this.subwidget = null;
		}

		show_slave_selection() {
			if (this.subwidget) { this.subwidget.remove(); }
			this.subwidget = new SlaveSelection();
			this.appendChild(this.subwidget);
		}

		show_slave_exclusion() {
			if (this.subwidget) { this.subwidget.remove(); }
			this.subwidget = new SlaveExclusion();
			this.appendChild(this.subwidget);
		}
	}

	class SlaveSelection extends ButtonList {
		constructor() {
			super("包含特定奴隶");
			getSlaves().forEach(slave => this.appendChild(new ButtonItem(
				[slave.slaveName, slave.slaveSurname].join(" "),
				slave.ID,
				current_rule.condition.selectedSlaves.includes(slave.ID))));
		}

		onchange() {
			current_rule.condition.selectedSlaves = this.getSelection();
		}
	}

	class SlaveExclusion extends ButtonList {
		constructor() {
			super("排除特定奴隶");
			getSlaves().forEach(slave => this.appendChild(new ButtonItem(
				[slave.slaveName, slave.slaveSurname].join(" "),
				slave.ID,
				current_rule.condition.excludedSlaves.includes(slave.ID))));
		}

		onchange() {
			current_rule.condition.excludedSlaves = this.getSelection();
		}
	}

	class ApplyRuleOnce extends ButtonItem {
		constructor() {
			super("每个奴隶仅可应用一次", false, (current_rule.condition.applyRuleOnce === true));
		}

		onchange() {
			if (!current_rule.condition.applyRuleOnce) {
				current_rule.condition.applyRuleOnce = true;
			} else {
				current_rule.condition.applyRuleOnce = false;
			}
		}
	}

	class AppearanceTab extends Tab {
		constructor() {
			super();
			this.appendChild(new ChoosesOwnClothes());
			if (App.Art.isWebglArtDisplayed()) {
				this.appendChild(new CustomOutfitString());
			}
			this.appendChild(new ClothesList());
			this.appendChild(new CollarList());
			this.appendChild(new GagList());
			this.appendChild(new MaskList());
			this.appendChild(new ShoeList());
			this.appendChild(new CorsetList());
			this.appendChild(new GlovesList());
			this.appendChild(new LeggingsList());
			if (V.boughtItem.toys.chastity === 1) {
				this.appendChild(new VagChastityList());
			}
			this.appendChild(new VagAccVirginsList());
			this.appendChild(new VagAccAVirginsList());
			this.appendChild(new VagAccOtherList());
			this.appendChild(new VaginalAttachmentsList());
			if (V.seeDicks !== 0 || V.makeDicks !== 0) {
				if (V.boughtItem.toys.chastity === 1) {
					this.appendChild(new DickChastityList());
				}
				this.appendChild(new DickAccVirginsList());
				this.appendChild(new DickAccOtherList());
			}
			if (V.boughtItem.toys.chastity === 1) {
				this.appendChild(new AnalChastityList());
			}
			this.appendChild(new ButtplugsVirginsList());
			this.appendChild(new ButtplugsOtherList());
			this.appendChild(new ButtplugAttachmentsList());
			this.appendChild(new ImplantVolumeList());
		}
	}

	class RegimenTab extends Tab {
		constructor() {
			super();
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				this.appendChild(new HyperGrowthSwitch());
			}
			this.appendChild(new IntensiveGrowthSwitch());
			this.appendChild(new GrowthList());
			this.appendChild(new CurativesList());
			this.appendChild(new AphrodisiacList());
			if (V.policies.contraceptivesBan === 0) {
				this.appendChild(new ContraceptiveList());
			}
			if (V.scenarios.contraceptivesBan === 0) {
				this.appendChild(new AbortionList());
			}
			if (V.pregSpeedControl) {
				this.appendChild(new PregDrugsList());
			}
			this.appendChild(new FemaleHormonesList());
			this.appendChild(new ShemaleHormonesList());
			this.appendChild(new GeldingHormonesList());
			this.appendChild(new NullHormonesList());
			this.appendChild(new BallslaveHormonesList());
			this.appendChild(new OtherDrugsList());
			if (V.boughtItem.toys.enema === 1) {
				this.appendChild(new EnemaList());
			}
			this.appendChild(new WeightEditor());
			this.appendChild(new DietList());
			this.appendChild(new DietGrowthList());
			this.appendChild(new DietBaseList());
			if (V.arcologies[0].FSHedonisticDecadenceResearch === 1) {
				this.appendChild(new DietSolidFoodList());
			}
			this.appendChild(new MuscleList());
			this.appendChild(new BraceList());
		}
	}

	class BehaviourTab extends Tab {
		constructor() {
			super();
			this.appendChild(new AutomaticAssignmentList());
			if (V.pit) {
				this.appendChild(new ArenaAssignmentList());
				this.appendChild(new PitAssignmentList());
			}
			this.appendChild(new LivingStandardList());
			this.appendChild(new RestList());
			this.appendChild(new PunishmentList());
			this.appendChild(new RewardList());
			this.appendChild(new ReleaseMasturbationSwitch());
			this.appendChild(new ReleasePartnerSwitch());
			this.appendChild(new ReleaseFacilityLeaderSwitch());
			this.appendChild(new ReleaseFamilySwitch());
			this.appendChild(new ReleaseSlavesSwitch());
			this.appendChild(new ReleaseMasterSwitch());
			this.appendChild(new ToyHoleList());
			this.appendChild(new SmartFetishList());
			this.appendChild(new SmartXYAttractionList());
			this.appendChild(new SmartXXAttractionList());
			this.appendChild(new SmartEnergyList());
			this.appendChild(new SpeechList());
			this.appendChild(new RelationshipList());
			this.appendChild(new LactationList());
			this.appendChild(new MobilityDeviceList());
			if (V.studio === 1) {
				this.appendChild(new PornBroadcastStatus());
				this.appendChild(new PornList());
			}
		}
	}

	class OtherTab extends Tab {
		constructor() {
			super();
			this.appendChild(new ClearLabelSwitch());
			this.appendChild(new LabelList());
			this.appendChild(new LabelRemoveList());
			this.appendChild(new ReminderCreateString());
			if (V.diversePronouns === 1) {
				this.appendChild(new PronounList());
			}
			if (V.imageChoice === 6) { // If using AI generated images
				this.appendChild(new OverridePosePrompt());
				this.appendChild(new OverrideExpressionPositivePrompt());
				this.appendChild(new OverrideExpressionNegativePrompt());
				this.appendChild(new OverridePromptSwitch());
				this.appendChild(new AddCustomPosPrompt());
				this.appendChild(new AddCustomNegPrompt());
				this.appendChild(new AddCustomFacePrompt());
				if (V.aiOpenPose) {
					this.appendChild(new OpenPose());
				}
				if (V.aiAutoGen) {
					this.appendChild(new AiAutoRegen());
				}
			}
		}
	}

	class ClearLabelSwitch extends BooleanSwitch {
		constructor() {
			super("移除所有标签（全局开关）", [false, true]);
			this.setValue(current_rule.set.labelTagsClear);
			this.onchange = (value) => current_rule.set.labelTagsClear = value;
		}
	}

	class PronounList extends ListSelector {
		constructor() {
			const pairs = [];
			for (const pronoun in App.Data.Pronouns.Kind) {
				if (App.Data.Pronouns.Kind[pronoun] <= 3) {
					pairs.push([pronoun, App.Data.Pronouns.Kind[pronoun]]);
				}
			}
			super("使用的代词", pairs);
			this.setValue(current_rule.set.pronoun);
			this.onchange = (value) => current_rule.set.pronoun = value;
		}
	}

	class CosmeticTab extends Tab {
		constructor() {
			super();
			this.appendChild(new EyewearList());
			this.appendChild(new IrisColorList());
			this.appendChild(new PupilShapeList());
			this.appendChild(new ScleraColorList());
			this.appendChild(new EarwearList());
			this.appendChild(new MakeupList());
			this.appendChild(new NailsList());
			this.appendChild(new HairLengthList());
			this.appendChild(new HaircutsList());
			this.appendChild(new HairColorList());
			this.appendChild(new HairStyleList());
			this.appendChild(new EyebrowColorList());
			this.appendChild(new EyebrowStyleList());
			this.appendChild(new EyebrowFullnessList());
			this.appendChild(new PubicHairColorList());
			this.appendChild(new PubicHairStyleList());
			this.appendChild(new ArmpitHairColorList());
			this.appendChild(new ArmpitHairStyleList());
			this.appendChild(new SkinColorList());
			this.appendChild(new MarkingsList());
			this.appendChild(new HornColorList());
		}
	}

	class BodyModTab extends Tab {
		constructor() {
			super();
			this.appendChild(new EarPiercingList());
			this.appendChild(new EarPiercingString());
			this.appendChild(new NosePiercingList());
			this.appendChild(new NosePiercingString());
			this.appendChild(new EyebrowPiercingList());
			this.appendChild(new EyebrowPiercingString());
			this.appendChild(new NavelPiercingList());
			this.appendChild(new NavelPiercingString());
			this.appendChild(new NipplePiercingList());
			this.appendChild(new NipplePiercingString());
			this.appendChild(new AreolaPiercingList());
			this.appendChild(new AreolaPiercingString());
			this.appendChild(new LipPiercingList());
			this.appendChild(new LipPiercingString());
			this.appendChild(new TonguePiercingList());
			this.appendChild(new TonguePiercingString());
			this.appendChild(new ClitPiercingList());
			this.appendChild(new ClitPiercingString());
			this.appendChild(new ClitSmartPiercingList());
			this.appendChild(new LabiaPiercingList());
			this.appendChild(new LabiaPiercingString());
			this.appendChild(new ShaftPiercingList());
			this.appendChild(new ShaftPiercingString());
			this.appendChild(new PerineumPiercingList());
			this.appendChild(new PerineumPiercingString());
			this.appendChild(new CorsetPiercingList());
			this.appendChild(new CorsetPiercingString());

			this.appendChild(new AutoBrandingList());
			this.appendChild(new BrandingLocationList());
			this.appendChild(new BrandDesignList());

			this.appendChild(new FaceTattooList());
			this.appendChild(new ShoulderTattooList());
			this.appendChild(new ChestTattooList());
			this.appendChild(new ArmTattooList());
			this.appendChild(new UpperBackTattooList());
			this.appendChild(new LowerBackTattooList());
			this.appendChild(new AbdomenTattooList());
			if (V.seeDicks || V.makeDicks) {
				this.appendChild(new DickTattooList());
			}
			this.appendChild(new ButtockTattooList());
			this.appendChild(new AnalTattooList());
			this.appendChild(new LegTattooList());

			this.appendChild(new BirthsTattooList());
			this.appendChild(new AbortionTattooList());
		}
	}

	class AutosurgeryTab extends Tab {
		constructor() {
			super();
			this.appendChild(new NoteElement("仅在周末结算时生效！", "noteworthy"));
			this.appendChild(new NoteElement("仅当奴隶当前的工作安排不会自动恢复或自动执行时才会应用！", "noteworthy"));
			this.appendChild(new VoiceSurgeryList());
			this.appendChild(new VisionSurgeryList());
			this.appendChild(new HeelsSurgeryList());
			this.appendChild(new HearingSurgeryList());
			this.appendChild(new SmellSurgeryList());
			this.appendChild(new TasteSurgeryList());
			this.appendChild(new LactationSurgeryList());
			if (V.seeDicks || V.makeDicks) {
				this.appendChild(new SemenSurgeryList());
				this.appendChild(new VasectomyList());
				this.appendChild(new TesticlePositionSwitch());
				if (V.seeExtreme) { this.appendChild(new GeldSwitch()); }
				this.appendChild(new ChemicallyCastrateSwitch());
				if (V.seeCircumcision) { this.appendChild(new CircumcisionSwitch()); }
				if (V.seeExtreme) { this.appendChild(new RemoveDickSwitch()); }
			}
			this.appendChild(new OvaryImplantSurgeryList());
			this.appendChild(new OvaryImplantAllowReplacing());
			this.appendChild(new SterilizeList());
			this.appendChild(new OophorectomySwitch());
			this.appendChild(new LabiaPlastySwitch());
			if (V.seeExtreme) { this.appendChild(new RemovePussySwitch()); }
			this.appendChild(new CosmeticSurgeryList());
			this.appendChild(new LipSurgeryList());
			this.appendChild(new ButtSurgeryList());
			this.appendChild(new SizingImplantType("butt", "butt"));
			this.appendChild(new SizingImplantAllowReplacing("butt", "butt"));
			this.appendChild(new BreastSurgeryList());
			this.appendChild(new SizingImplantType("breast", "boobs"));
			this.appendChild(new SizingImplantAllowReplacing("breast", "boobs"));
			this.appendChild(new BreastShapeSurgeryList());
			this.appendChild(new BreastLiftSurgerySwitch());
			this.appendChild(new BreastMeshSurgerySwitch());
			this.appendChild(new AreolaeSurgeryList());
			this.appendChild(new AreolaeShapeSurgeryList());
			this.appendChild(new HipsAndShoulderSurgeryList("shoulders", "shoulders"));
			this.appendChild(new HipsAndShoulderSurgeryList("pelvis", "hips"));
			this.appendChild(new TighteningSurgeryList());
			this.appendChild(new TummyTuckSurgerySwitch());
			this.appendChild(new BodyHairSurgeryList());
			this.appendChild(new HairSurgeryList());
			if (V.bellyImplants > 0) {
				this.appendChild(new BellyImplantList());
			}
			this.appendChild(new EarShapeSurgeryList());
			this.appendChild(new HornSurgeryList());
		}
	}

	class GeneModTab extends Tab {
		constructor() {
			super();

			if (isAnyGeneModUnlocked()) {
				this.appendChild(new Header("基因改造"));
				/*
				if (V.arcologies[0].childhoodFertilityInducedNCSResearch === 1) {
					this.appendChild(new GeneMod("NCS"));
				}*/
				if (V.RapidCellGrowthFormula === 1) {
					this.appendChild(new GeneMod("rapidCellGrowth"));
				}
				if (V.immortalityFormula === 1) {
					this.appendChild(new GeneMod("immortality"));
				}
				if (V.bioEngineeredFlavoringResearch === 1) {
					this.appendChild(new GeneMod("flavoring"));
				}
				if (V.optimizedSpermFormula === 1) {
					this.appendChild(new GeneMod("aggressiveSperm"));
				}
				if (V.enhancedProductionFormula === 1) {
					this.appendChild(new GeneMod("livestock"));
				}
				if (V.optimizedBreedingFormula === 1) {
					this.appendChild(new GeneMod("progenitor"));
				}
			}

			if (V.geneticMappingUpgrade >= 2) {
				this.appendChild(new Header("基因怪癖"));
				for (const [key, obj] of App.Data.geneticQuirks) {
					if ((!obj.hasOwnProperty("requirements") || obj.requirements) && !obj.restricted) {
						this.appendChild(new GeneQuirk(key));
					}
				}
			}
		}
	}

	class Header extends ElementWithLabel {
		render() {
			return new DocumentFragment();
		}
	}

	class GeneMod extends RadioSelector {
		/**
		 * @param {string} key
		 */
		constructor(key) {
			const items = [
				["remove", 0],
				["induce", 1],
			];
			super(capFirstChar(App.Data.geneticMods.get(key).title), items, true,
				capFirstChar(App.Data.geneticMods.get(key).description));
			this.setValue(current_rule.set.surgery.genes[key]);
			this.onchange = value => current_rule.set.surgery.genes[key] = value;
		}
	}

	class GeneQuirk extends RadioSelector {
		/**
		 * @param {keyof FC.GeneticQuirks} key
		 */
		constructor(key) {
			const items = [
				["remove", 0],
			];
			const quirk = App.Data.geneticQuirks.get(key);
			if (V.geneticFlawLibrary === 1) {
				items.push(["induce", quirk.pubertyActivated ? 3 : 2]);
			}
			super(capFirstChar(quirk.title), items, true, capFirstChar(quirk.description));
			this.setValue(current_rule.set.surgery.genes[key]);
			this.onchange = value => current_rule.set.surgery.genes[key] = value;
		}
	}

	class ChoosesOwnClothes extends RadioSelector {
		constructor() {
			const items = [
				["allow", 1],
				["forbid", 0],
			];
			super("自定义服装", items, true);
			this.setValue(current_rule.set.choosesOwnClothes);
			this.onchange = (value) => current_rule.set.choosesOwnClothes = value;
		}
	}
	class CustomOutfitString extends StringEditor {
		constructor() {
			//const pairs = [["无服装", ""]].concat(
			//	Object.keys(current_rule.set.clothes in V.customOutfits ? V.customOutfits[current_rule.set.clothes] : {})
			//		.map(key => [key, key])
			//); // ClothesList would need to update this
			super("自定义服装", []);
			this.setValue(current_rule.set.customOutfit);
			this.onchange = (value) => current_rule.set.customOutfit = value;
		}
	}
	class ClothesList extends List {
		constructor() {
			const items = [];
			super("Clothes", items);

			const nClothes = isItemAccessible.array(App.Data.clothes, (c) => !c.harsh && !c.fuckdoll);
			nClothes.sort(function(a, b) { if (a[0] < b[0]) { return -1; } if (a[0] > b[0]) { return 1; } return 0; });
			this._nice = new ListSubSection(this, "Nice", nClothes);

			const hClothes = isItemAccessible.array(App.Data.clothes, (c) => c.harsh && !c.fuckdoll);
			hClothes.sort(function(a, b) { if (a[0] < b[0]) { return -1; } if (a[0] > b[0]) { return 1; } return 0; });

			this._harsh = new ListSubSection(this, "Harsh", hClothes);

			this.setValue(current_rule.set.clothes);
			this.onchange = (value) => current_rule.set.clothes = value;
		}

		_appendContentTo(container) {
			super._appendContentTo(container);
			this._nice._appendContentTo(container);
			this._harsh._appendContentTo(container);
		}
	}

	class CollarList extends List {
		constructor() {
			const items = [
				["无项圈", "none"],
			];
			super("Collar", items);

			const niceCollars = isItemAccessible.array(App.Data.slaveWear.collar, (c) => !c.harsh);
			niceCollars.sort(function(a, b) { if (a[0] < b[0]) { return -1; } if (a[0] > b[0]) { return 1; } return 0; });
			this._nice = new ListSubSection(this, "Nice", niceCollars);

			const harshCollars = isItemAccessible.array(App.Data.slaveWear.collar, (c) => c.harsh);
			harshCollars.sort(function(a, b) { if (a[0] < b[0]) { return -1; } if (a[0] > b[0]) { return 1; } return 0; });
			this._harsh = new ListSubSection(this, "Harsh", harshCollars);

			this.setValue(current_rule.set.collar);
			this.onchange = (value) => current_rule.set.collar = value;
		}

		_appendContentTo(container) {
			super._appendContentTo(container);
			this._nice._appendContentTo(container);
			this._harsh._appendContentTo(container);
		}
	}

	class MaskList extends ListSelector {
		constructor() {
			const pairs = [["无面具", "none"]].concat(isItemAccessible.array(App.Data.slaveWear.faceAccessory));
			super("Mask", pairs);
			this.setValue(current_rule.set.faceAccessory);
			this.onchange = (value) => current_rule.set.faceAccessory = value;
		}
	}

	class GagList extends ListSelector {
		constructor() {
			const pairs = [["无堵嘴", "none"]].concat(isItemAccessible.array(App.Data.mouthAccessory));
			super("Gag", pairs);
			this.setValue(current_rule.set.mouthAccessory);
			this.onchange = (value) => current_rule.set.mouthAccessory = value;
		}
	}
	class ShoeList extends ListSelector {
		constructor() {
			super("Shoes", isItemAccessible.array(App.Data.shoes));
			this.setValue(current_rule.set.shoes);
			this.onchange = (value) => current_rule.set.shoes = value;
		}
	}

	class CorsetList extends ListSelector {
		constructor() {
			super("Corsetage", isItemAccessible.array(App.Data.bellyAccessory));
			this.setValue(current_rule.set.bellyAccessory);
			this.onchange = (value) => current_rule.set.bellyAccessory = value;
		}
	}

	class GlovesList extends ListSelector {
		constructor() {
			super("手臂配件", [["None", "none"]].concat(isItemAccessible.array(App.Data.slaveWear.armAccessory)), true);
			this.setValue(current_rule.set.armAccessory);
			this.onchange = (value) => current_rule.set.armAccessory = value;
		}
	}

	class LeggingsList extends ListSelector {
		constructor() {
			super("腿部配件", [["None", "none"]].concat(isItemAccessible.array(App.Data.slaveWear.legAccessory)), true);
			this.setValue(current_rule.set.legAccessory);
			this.onchange = (value) => current_rule.set.legAccessory = value;
		}
	}

	class VagChastityList extends RadioSelector {
		constructor() {
			const chaste = [
				["none", 0],
				["仅限处女", 2],
				["always", 1],
			];
			super("阴道贞洁", chaste, true);
			this.setValue(current_rule.set.chastityVagina);
			this.onchange = (value) => current_rule.set.chastityVagina = value;
		}
	}

	class VagAccVirginsList extends ListSelector {
		constructor() {
			super("处女的阴道配件", isItemAccessible.array(App.Data.vaginalAccessory));
			this.setValue(current_rule.set.virginAccessory);
			this.onchange = (value) => current_rule.set.virginAccessory = value;
		}
	}

	class VagAccAVirginsList extends ListSelector {
		constructor() {
			super("为肛交处女准备的阴道配件", isItemAccessible.array(App.Data.vaginalAccessory));
			this.setValue(current_rule.set.aVirginAccessory);
			this.onchange = (value) => current_rule.set.aVirginAccessory = value;
		}
	}

	class VagAccOtherList extends ListSelector {
		constructor() {
			super("为其他奴隶准备的阴道配件", isItemAccessible.array(App.Data.vaginalAccessory));
			this.setValue(current_rule.set.vaginalAccessory);
			this.onchange = (value) => current_rule.set.vaginalAccessory = value;
		}
	}

	class VaginalAttachmentsList extends ListSelector {
		constructor() {
			super("为拥有阴道配件的奴隶提供阴道附件", isItemAccessible.array(App.Data.slaveWear.vaginalAttachment));
			this.setValue(current_rule.set.vaginalAttachment);
			this.onchange = (value) => current_rule.set.vaginalAttachment = value;
		}
	}

	class DickChastityList extends RadioSelector {
		constructor() {
			const items = [
				["none", 0],
				["贞洁笼", 1],
			];
			super("阴茎贞洁", items, true);
			this.setValue(current_rule.set.chastityPenis);
			this.onchange = (value) => current_rule.set.chastityPenis = value;
		}
	}

	class DickAccVirginsList extends ListSelector {
		constructor() {
			super("为处女肛交准备的阴茎配件", isItemAccessible.array(App.Data.slaveWear.dickAccessory));
			this.setValue(current_rule.set.aVirginDickAccessory);
			this.onchange = (value) => current_rule.set.aVirginDickAccessory = value;
		}
	}

	class DickAccOtherList extends ListSelector {
		constructor() {
			super("给其他奴隶用的阴茎配件", isItemAccessible.array(App.Data.slaveWear.dickAccessory));
			this.setValue(current_rule.set.dickAccessory);
			this.onchange = (value) => current_rule.set.dickAccessory = value;
		}
	}

	class AnalChastityList extends RadioSelector {
		constructor() {
			const items = [
				["none", 0],
				["仅限处女", 2],
				["always", 1],
			];
			super("肛门贞洁", items, true);
			this.setValue(current_rule.set.chastityAnus);
			this.onchange = (value) => current_rule.set.chastityAnus = value;
		}
	}

	class ButtplugsVirginsList extends ListSelector {
		constructor() {
			super("为处女肛门设计的肛塞", isItemAccessible.array(App.Data.buttplug));
			this.setValue(current_rule.set.aVirginButtplug);
			this.onchange = (value) => current_rule.set.aVirginButtplug = value;
		}
	}

	class ButtplugsOtherList extends ListSelector {
		constructor() {
			super("给其他奴隶的肛塞", isItemAccessible.array(App.Data.buttplug));
			this.setValue(current_rule.set.buttplug);
			this.onchange = (value) => current_rule.set.buttplug = value;
		}
	}

	class ButtplugAttachmentsList extends ListSelector {
		constructor() {
			super("带肛门塞的奴隶的肛门塞附件", isItemAccessible.array(App.Data.slaveWear.buttplugAttachment));
			this.setValue(current_rule.set.buttplugAttachment);
			this.onchange = (value) => current_rule.set.buttplugAttachment = value;
		}
	}

	class ImplantVolumeList extends ListSelector {
		constructor() {
			const pairs = [
				["无变化", -1],
				["空植入体", 0],
				["早期妊娠", 1500],
				["第二孕期妊娠", 5000],
				["足月妊娠", 15000],
				["足月怀双胞胎", 30000],
				["足月怀三胞胎", 45000],
				["足月怀四胞胎", 60000],
				["足月怀五胞胎", 75000],
				["足月怀六胞胎", 90000],
				["足月怀七胞胎", 105000],
				["足月怀八胞胎", 120000]
			];
			super("腹部植入物目标体积（如存在）", pairs, false);
			this.setValue(current_rule.set.bellyImplantVol);
			this.onchange = (value) => current_rule.set.bellyImplantVol = value;
		}
	}

	class IntensiveGrowthSwitch extends BooleanSwitch {
		constructor() {
			super("对健康的奴隶使用强效生长药物");
			this.setValue(current_rule.set.growth.intensity);
			this.onchange = (value) => current_rule.set.growth.intensity = value;
		}
	}

	class HyperGrowthSwitch extends BooleanSwitch {
		constructor() {
			super("使用超速生长药物");
			this.setValue(current_rule.set.hyper_drugs);
			this.onchange = (value) => current_rule.set.hyper_drugs = value;
		}
	}

	class GrowthList extends OptionsWithLabel {
		constructor() {
			super("为健康奴隶制定的生长激素方案");
			this.sublists = [];
			const pairs = [
				[capFirstChar(noDefaultSetting.text), () => this.nds()],
				["少女体型", () => this.girlish()],
				["丰满但实用的体型", () => this.stacked()],
				["巨大但实用", () => this.huge()],
				["Unlimited", () => this.unlimited()],
				["None", () => this.none()]
			];
			pairs.forEach(pair => this.appendChild(new OptionsItem(...pair)));

			if (!V.experimental.raGrowthExpr) {
				this.breasts = new BreastGrowthList();
				this.butts = new ButtGrowthList();
				this.lips = new LipGrowthList();
				this.clits = new ClitGrowthList();
			} else {
				this.breasts = new ExprBreastGrowthList();
				this.butts = new ExprButtGrowthList();
				this.lips = new ExprLipGrowthList();
				this.clits = new ExprClitGrowthList();
			}
			this.sublists.push(new NippleGrowthList(), this.breasts, this.butts, this.lips, this.clits);

			if (V.seeDicks > 0 || V.makeDicks > 0) {
				if (!V.experimental.raGrowthExpr) {
					this.dicks = new DickGrowthList();
					this.balls = new BallGrowthList();
				} else {
					this.dicks = new ExprDickGrowthList();
					this.balls = new ExprBallGrowthList();
				}
				this.sublists.push(this.dicks, this.balls);
			}
		}

		_appendContentTo(container) {
			super._appendContentTo(container);
			this.sublists.forEach(i => i._appendContentTo(container));
		}

		nds() {
			this.sublists.forEach(i => {
				i.setValue(null);
				i.propagateChange();
			});
		}

		girlish() {
			this.breasts.setValue(App.RA.makeTarget('<=', 350));
			this.butts.setValue(App.RA.makeTarget('<=', 2));
			this.lips.setValue(App.RA.makeTarget('<=', 25));
			this.clits.setValue(App.RA.makeTarget('==', 0));
			if (this.dicks) { this.dicks.setValue(App.RA.makeTarget('==', 0)); }
			if (this.balls) { this.balls.setValue(App.RA.makeTarget('==', 0)); }
			this.sublists.forEach(i => i.propagateChange());
		}

		stacked() {
			this.breasts.setValue(App.RA.makeTarget('>=', 1000));
			this.butts.setValue(App.RA.makeTarget('>=', 5));
			this.lips.setValue(App.RA.makeTarget('>=', 25));
			this.clits.setValue(App.RA.makeTarget('>=', 2));
			if (this.dicks) { this.dicks.setValue(App.RA.makeTarget('>=', 4)); }
			if (this.balls) { this.balls.setValue(App.RA.makeTarget('>=', 4)); }
			this.sublists.forEach(i => i.propagateChange());
		}

		huge() {
			this.breasts.setValue(App.RA.makeTarget('>=', 9000));
			this.butts.setValue(App.RA.makeTarget('>=', 10));
			this.lips.setValue(App.RA.makeTarget('>=', 45));
			this.clits.setValue(App.RA.makeTarget('>=', 4));
			if (this.dicks) { this.dicks.setValue(App.RA.makeTarget('>=', 6)); }
			if (this.balls) { this.balls.setValue(App.RA.makeTarget('>=', 6)); }
			this.sublists.forEach(i => i.propagateChange());
		}

		unlimited() {
			this.breasts.setValue(App.RA.makeTarget('>=', 48000));
			this.butts.setValue(App.RA.makeTarget('>=', 20));
			this.lips.setValue(App.RA.makeTarget('>=', 100));
			this.clits.setValue(App.RA.makeTarget('==', 5));
			if (this.dicks) { this.dicks.setValue(App.RA.makeTarget('>=', 30)); }
			if (this.balls) { this.balls.setValue(App.RA.makeTarget('>=', 125)); }
			this.sublists.forEach(i => i.propagateChange());
		}

		none() {
			this.sublists.forEach(i => {
				i.setValue(App.RA.makeTarget('==', 0));
				i.propagateChange();
			});
		}
	}

	class BreastGrowthList extends NumericTargetEditor {
		constructor() {
			const pairs = [
				["B-Cup", 350],
				["D-Cup", 1000],
				["monstrous", 9000],
				["unlimited", 48000],
				["none", 0]
			];
			super("Breasts", pairs, true, 0, 48000, true);
			this.setValue(current_rule.set.growth.boobs);
			this.onchange = (value) => current_rule.set.growth.boobs = value;
		}
	}

	class ButtGrowthList extends NumericTargetEditor {
		constructor() {
			const pairs = [
				["cute", 2],
				["big", 4],
				["huge", 6],
				["unlimited", 20],
				["none", 0]
			];
			super("Butts", pairs, true, 0, 20, true);
			this.setValue(current_rule.set.growth.butt);
			this.onchange = (value) => current_rule.set.growth.butt = value;
		}
	}

	class LipGrowthList extends NumericTargetEditor {
		constructor() {
			const pairs = [
				["plump", 25],
				["beestung", 45],
				["facepussy", 100],
				["none", 0]
			];
			super("Lips", pairs, true, 0, 100, true);
			this.setValue(current_rule.set.growth.lips);
			this.onchange = (value) => current_rule.set.growth.lips = value;
		}
	}

	class DickGrowthList extends NumericTargetEditor {
		constructor() {
			const pairs = [
				["above average", 4],
				["pornstar", 6],
				["unlimited", 30],
				["none", 0]
			];
			super("阴茎，如存在", pairs, true, 0, 30, true);
			this.setValue(current_rule.set.growth.dick);
			this.onchange = (value) => current_rule.set.growth.dick = value;
		}
	}

	class BallGrowthList extends NumericTargetEditor {
		constructor() {
			const pairs = [
				["sizable", 4],
				["cumslave", 6],
				["unlimited", 125],
				["none", 0]
			];
			super("睾丸，如存在", pairs, true, 0, 125, true);
			this.setValue(current_rule.set.growth.balls);
			this.onchange = (value) => current_rule.set.growth.balls = value;
		}
	}

	class ClitGrowthList extends NumericTargetEditor {
		constructor() {
			const pairs = [
				["normal", 0],
				["huge", 2],
				["penetrative", 3],
				["massive", 5]
			];
			super("阴蒂，如存在", pairs, true, 0, 5, true);
			this.setValue(current_rule.set.growth.clit);
			this.onchange = (value) => current_rule.set.growth.clit = value;
		}
	}

	class NippleGrowthList extends ListSelector {
		constructor(label, target) {
			/** @type {Array<[string, FC.NippleShape]>} */
			const items = [
				["Tiny", NippleShape.TINY],
				["Cute", NippleShape.CUTE],
				["Puffy", NippleShape.PUFFY],
				["Huge", NippleShape.HUGE]
			];
			super("乳头形状", items);
			this.setValue(current_rule.set.growth.nipples);
			this.onchange = (value) => current_rule.set.growth.nipples = value;
		}
	}

	class ExprBreastGrowthList extends ExpressiveNumericTargetEditor {
		constructor() {
			const pairs = [
				["B-Cup", 350],
				["D-Cup", 1000],
				["monstrous", 9000],
				["unlimited", 48000],
				["none", 0]
			];
			super("Breasts", pairs, true, 0, 48000, true);
			this.setValue(current_rule.set.growth.boobs);
			this.onchange = (value) => current_rule.set.growth.boobs = value;
		}
	}

	class ExprButtGrowthList extends ExpressiveNumericTargetEditor {
		constructor() {
			const pairs = [
				["cute", 2],
				["big", 4],
				["huge", 6],
				["unlimited", 20],
				["none", 0]
			];
			super("Butts", pairs, true, 0, 20, true);
			this.setValue(current_rule.set.growth.butt);
			this.onchange = (value) => current_rule.set.growth.butt = value;
		}
	}

	class ExprLipGrowthList extends ExpressiveNumericTargetEditor {
		constructor() {
			const pairs = [
				["plump", 25],
				["beestung", 45],
				["facepussy", 100],
				["none", 0]
			];
			super("Lips", pairs, true, 0, 100, true);
			this.setValue(current_rule.set.growth.lips);
			this.onchange = (value) => current_rule.set.growth.lips = value;
		}
	}

	class ExprDickGrowthList extends ExpressiveNumericTargetEditor {
		constructor() {
			const pairs = [
				["above average", 4],
				["pornstar", 6],
				["unlimited", 30],
				["none", 0]
			];
			super("阴茎，如存在", pairs, true, 0, 30, true);
			this.setValue(current_rule.set.growth.dick);
			this.onchange = (value) => current_rule.set.growth.dick = value;
		}
	}

	class ExprBallGrowthList extends ExpressiveNumericTargetEditor {
		constructor() {
			const pairs = [
				["sizable", 4],
				["cumslave", 6],
				["unlimited", 125],
				["none", 0]
			];
			super("睾丸，如存在", pairs, true, 0, 125, true);
			this.setValue(current_rule.set.growth.balls);
			this.onchange = (value) => current_rule.set.growth.balls = value;
		}
	}

	class ExprClitGrowthList extends ExpressiveNumericTargetEditor {
		constructor() {
			const pairs = [
				["normal", 0],
				["huge", 2],
				["penetrative", 3],
				["massive", 5]
			];
			super("阴蒂，如存在", pairs, true, 0, 5, true);
			this.setValue(current_rule.set.growth.clit);
			this.onchange = (value) => current_rule.set.growth.clit = value;
		}
	}

	class CurativesList extends ListSelector {
		constructor() {
			const pairs = [
				["none", 0],
				["preventatives", 1],
				["curatives", 2],
			];
			super("健康药物", pairs, true);
			this.setValue(current_rule.set.curatives);
			this.onchange = (value) => current_rule.set.curatives = value;
		}
	}

	class AphrodisiacList extends ListSelector {
		constructor() {
			const pairs = [
				["none", 0],
				["standard", 1],
				["extreme", 2],
				["anaphrodisiacs", -1]
			];
			super("Aphrodisiacs", pairs);
			this.setValue(current_rule.set.aphrodisiacs);
			this.onchange = (value) => current_rule.set.aphrodisiacs = value;
		}
	}

	class ContraceptiveList extends RadioSelector {
		constructor() {
			const drugs = [
				["yes", true],
				["no", false],
			];
			super("为可受孕奴隶提供的避孕药具", drugs, true);
			this.setValue(current_rule.set.preg);
			this.onchange = (value) => current_rule.set.preg = value;
		}
	}

	class AbortionList extends ListSelector {
		constructor() {
			const pairs = [
				["none"],
				["all", "all"],
			];
			if (V.pregnancyMonitoringUpgrade === 1 && V.geneticMappingUpgrade >= 1) {
				pairs.push(["boys", "male"]);
				pairs.push(["girls", "female"]);
				for (const [race, capRace] of App.Data.misc.filterRaces) {
					pairs.push([capRace, "race:" + race]);
				}
			}
			super("终止妊娠", pairs);
			this.setValue(current_rule.set.abortion);
			this.onchange = (value) => current_rule.set.abortion = value;
		}
	}

	class PregDrugsList extends ListSelector {
		constructor() {
			const pairs = [
				["none"],
				["快速妊娠", "fast"],
				["缓慢妊娠", "slow"],
				["抑制分娩", "suppress"],
				["刺激分娩", "stimulate"]
			];
			super("用于怀孕奴隶的妊娠控制剂", pairs);
			this.setValue(current_rule.set.pregSpeed);
			this.onchange = (value) => current_rule.set.pregSpeed = value;
		}
	}

	class FemaleHormonesList extends ListSelector {
		constructor() {
			const pairs = [
				["强化女性", 2],
				["Female", 1],
				["None", 0],
				["Male", -1],
				["强化男性", -2]
			];
			super("女性奴隶激素", pairs);
			this.setValue(current_rule.set.XX);
			this.onchange = (value) => current_rule.set.XX = value;
		}
	}

	class GeldingHormonesList extends ListSelector {
		constructor() {
			const pairs = [
				["强化女性", 2],
				["Female", 1],
				["None", 0],
				["Male", -1],
				["强化男性", -2]
			];
			super(" 去势公马的激素", pairs);
			this.setValue(current_rule.set.gelding);
			this.onchange = (value) => current_rule.set.gelding = value;
		}
	}

	class ShemaleHormonesList extends ListSelector {
		constructor() {
			const pairs = [
				["强化女性", 2],
				["Female", 1],
				["None", 0],
				["Male", -1],
				["强化男性", -2]
			];
			super("shemales 的激素", pairs);
			this.setValue(current_rule.set.XY);
			this.onchange = (value) => current_rule.set.XY = value;
		}
	}

	class NullHormonesList extends ListSelector {
		constructor() {
			const pairs = [
				["强化女性", 2],
				["Female", 1],
				["None", 0],
				["Male", -1],
				["强化男性", -2]
			];
			super("nulls 的激素", pairs);
			this.setValue(current_rule.set.null);
			this.onchange = (value) => current_rule.set.null = value;
		}
	}

	class BallslaveHormonesList extends ListSelector {
		constructor() {
			const pairs = [
				["强化女性", 2],
				["Female", 1],
				["None", 0],
				["Male", -1],
				["强化男性", -2]
			];
			super("球奴的激素", pairs);
			this.setValue(current_rule.set.ballslave);
			this.onchange = (value) => current_rule.set.ballslave = value;
		}
	}

	class OtherDrugsList extends ListSelector {
		constructor() {
			const drugs = [["无药物"]];

			// Lips
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["唇部萎缩"]);
			}
			drugs.push(["唇部注射"]);

			// Breasts
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["胸部再分配器"]);
			}
			drugs.push(["胸部注射"]);
			drugs.push(["强化胸部注射"]);
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				drugs.push(["超级隆胸注射"]);
			}
			if (V.dispensary) {
				drugs.push(["乳头增强器"]);
			}
			if (V.purchasedSagBGone === 1) {
				drugs.push(["Sag-B-gone（产品）", "sag-B-gone"]);
			}
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["乳头萎缩剂"]);
			}

			// Womb
			drugs.push(["生育药物"]);
			if (V.seeHyperPreg === 1 && V.superFertilityDrugs === 1) {
				drugs.push(["超级生育药物", "超级生育药物"]);
			}
			if (V.precociousPuberty === 1 && V.pubertyHormones) {
				drugs.push(["雌性激素注射（研究）", "女性激素注射"]);
			}

			// Vagina
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["阴唇萎缩剂"]);
				drugs.push(["阴蒂萎缩剂"]);
			}
			drugs.push(["阴蒂增大"]);
			drugs.push(["强化阴蒂"]);

			// Dicks
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["阴茎萎缩剂"]);
			}
			drugs.push(["阴茎增大"]);
			drugs.push(["强力阴茎增大"]);
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				drugs.push(["强化阴茎"]);
			}
			drugs.push(["勃起功能障碍的规避", "阴茎异常勃起药物"]);

			// Balls
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["睾丸萎缩药物"]);
			}
			drugs.push(["睾丸强化"]);
			drugs.push(["强化睾丸"]);
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				drugs.push(["超睾丸增强"]);
			}
			if (V.precociousPuberty === 1 && V.pubertyHormones) {
				drugs.push(["雄性激素注射（研究）", "男性激素注射"]);
			}

			// Butt
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["臀部重塑器"]);
			}
			drugs.push(["臀部注射"]);
			drugs.push(["密集臀部注射"]);
			if (V.arcologies[0].FSAssetExpansionistResearch === 1) {
				drugs.push(["过度臀部注射"]);
			}

			// Body
			if (V.arcologies[0].FSSlimnessEnthusiastResearch === 1) {
				drugs.push(["减肥药（FS）", "食欲抑制剂"]);
			}
			drugs.push(["steroids"]);
			if (V.growthStim === 1) {
				drugs.push(["生长刺激剂（研究）", "生长刺激剂"]);
			}

			// Mind
			drugs.push(["psychosuppressants"]);
			if (V.arcologies[0].FSSlaveProfessionalismResearch === 1) {
				drugs.push(["精神刺激剂（FS）", "psychostimulants"]);
			}

			// Hormones
			drugs.push(["激素阻断剂"]);
			drugs.push(["天然荷尔蒙增强剂", "激素增强剂"]);

			// Age
			if (V.arcologies[0].FSYouthPreferentialistResearch === 1) {
				drugs.push(["抗衰老霜（FS）", "抗衰老面霜"]);
			}
			super("其他药物", drugs);
			this.setValue(current_rule.set.drug);
			this.onchange = (value) => current_rule.set.drug = value;
		}
	}

	class EnemaList extends ListSelector {
		constructor() {
			const enemas = [
				["none"],
				["water"]
			];
			if (V.boughtItem.toys.medicalEnema === 1) {
				enemas.push(
					["aphrodisiac"],
					["curative"],
					["tightener"]
				);
			}
			if (V.wcPiping === 1) {
				enemas.push(["urine"]);
			}
			if (V.dairyPiping === 1 && V.arcologies[0].FSPastoralistLaw === 1) {
				enemas.push([InflationLiquid.CUM]);
				enemas.push([InflationLiquid.MILK]);
			}
			super("Enemas", enemas);
			this.setValue(current_rule.set.inflationType);
			this.onchange = (value) => current_rule.set.inflationType = value;
		}
	}

	class WeightEditor extends NumericRangeEditor {
		constructor() {
			const hdp = FutureSocieties.isActive('FSHedonisticDecadence');
			const pairs = [
				["emaciated", App.Utils.makeRange(-100, -96)],
				["非常瘦", App.Utils.makeRange(-95, -31)],
				["令人愉悦的瘦", App.Utils.makeRange(-30, -11)],
				["healthy", App.Utils.makeRange(-10, 10)],
				["恰到好处的丰满", App.Utils.makeRange(11, 30)],
				[hdp ? "quite curvy" : "chubby", App.Utils.makeRange(31, 95)],
				[hdp ? "extremely curvy" : "overweight", App.Utils.makeRange(96, 130)],
				[hdp ? "spectacularly curvy" : "非常肥胖", App.Utils.makeRange(131, 160)],
				[hdp ? "extremely curvy" : "极其肥胖", App.Utils.makeRange(161, 190)],
				[hdp ? "perfectly curvy" : "危险地肥胖", App.Utils.makeRange(191, 200)]
			];
			super("Weight", pairs, true, -100, 200);
			this.setValue(current_rule.set.weight);
			this.onchange = (value) => current_rule.set.weight = value;
		}
	}

	class DietList extends ListSelector {
		constructor() {
			const diets = [
				["健康饮食", "healthy"],
				["修正肥胖和瘦弱的奴隶", "attractive"],
				["温和调整奴隶体重", "corrective"],
			];
			if (V.feeder === 1) {
				diets.push(
					["feminine", "XX"],
					["masculine", "XY"]
				);
				if (V.dietXXY === 1) {
					diets.push(["futanari", "XXY"]);
				}
			}
			if (V.dietCleanse === 1) {
				diets.push(["cleansing"]);
			}
			if (V.dietFertility === 1) {
				diets.push(["fertility"]);
			}
			if (V.cumProDiet === 1) {
				diets.push(["精液产量"]);
			}

			super("特殊饮食", diets);
			this.setValue(current_rule.set.diet);
			this.onchange = (value) => current_rule.set.diet = value;
		}
	}

	class DietGrowthList extends BooleanSwitch {
		constructor() {
			super("生长药物的饮食支持", [0, 1]);
			this.setValue(current_rule.set.dietGrowthSupport);
			this.onchange = (value) => current_rule.set.dietGrowthSupport = value;
		}
	}

	const dietAddedText = function(value) {
		switch (value) {
			case 0:
				return "None";
			case 1:
				return "Added";
			case 2:
				return "Based";
			default:
				return value;
		}
	};
	class DietBaseList extends List {
		constructor() {
			// TODO: better data structure?
			const pairs = [
				[capFirstChar(noDefaultSetting.text), {cum: null, milk: null}],
				["正常饮食", {cum: 0, milk: 0}],
				["累计添加", {cum: 1, milk: 0}],
				["牛奶添加", {cum: 0, milk: 1}],
				["Cum & Milk Added", {cum: 1, milk: 1}],
				["Cum-Based", {cum: 2, milk: 0}],
				["Milk-Based", {cum: 0, milk: 2}],
			];
			super("饮食基础", pairs, false);
			this.setValue({cum: current_rule.set.dietCum, milk: current_rule.set.dietMilk});
			this.onchange = (value) => {
				current_rule.set.dietCum = value.cum;
				current_rule.set.dietMilk = value.milk;
				this.setValue(value);
			};
		}
		setTextValue(what) {
			if (what.cum == null && what.milk == null) {
				super.setTextValue(capFirstChar(noDefaultSetting.text));
			} else {
				super.setTextValue(`精液：${dietAddedText(what.cum)}，乳汁：${dietAddedText(what.milk)}`);
			}
		}
	}

	class DietSolidFoodList extends RadioSelector {
		constructor() {
			const pairs = [
				["permitted", 0],
				["forbidden", 1],
			];
			super("固体食物获取", pairs, true);
			this.setValue(current_rule.set.onDiet);
			this.onchange = (value) => current_rule.set.onDiet = value;
		}
	}

	class MuscleList extends NumericTargetEditor {
		constructor() {
			const pairs = [
				["weak", -20],
				["none", 0],
				["toned", 20],
				["fit", 40],
				["ripped", 70],
				["massive", 100],
			];
			super("Muscles", pairs, true, -20, 100, true);
			this.setValue(current_rule.set.muscles);
			this.onchange = (value) => current_rule.set.muscles = value;
		}
	}

	class BraceList extends ListSelector {
		constructor() {
			const pairs = [
				["none"],
				["straighten"],
				["universal"]
			];
			super("Braces", pairs);
			this.setValue(current_rule.set.teeth);
			this.onchange = (value) => current_rule.set.teeth = value;
		}
	}

	class LivingStandardList extends ListSelector {
		constructor() {
			const pairs = [
				["luxurious"],
				["normal"],
				["spare"]
			];
			super("生活水平", pairs);
			this.setValue(current_rule.set.livingRules);
			this.onchange = (value) => current_rule.set.livingRules = value;
		}
	}

	class RestList extends ListSelector {
		constructor() {
			const pairs = [
				["none"],
				["permissive"],
				["restrictive"],
				["cruel"],
				["mandatory"]
			];
			super("睡眠规则", pairs);
			this.setValue(current_rule.set.restRules);
			this.onchange = (value) => current_rule.set.restRules = value;
		}
	}

	class PunishmentList extends ListSelector {
		constructor() {
			const pairs = [
				["confinement"],
				["whipping"],
				["chastity"],
				["situational"]
			];
			super("典型惩罚", pairs);
			this.setValue(current_rule.set.standardPunishment);
			this.onchange = (value) => current_rule.set.standardPunishment = value;
		}
	}

	class RewardList extends ListSelector {
		constructor() {
			const pairs = [
				["relaxation"],
				["drugs"],
				["orgasm"],
				["situational"]
			];
			super("典型奖励", pairs);
			this.setValue(current_rule.set.standardReward);
			this.onchange = (value) => current_rule.set.standardReward = value;
		}
	}

	class ReleaseMasturbationSwitch extends RadioSelector {
		constructor() {
			const pairs = [
				["Allowed", 1],
				["Forbidden", 0],
			];
			super("Masturbation", pairs);
			this.setValue(current_rule.set.releaseRules.masturbation);
			this.onchange = (value) => current_rule.set.releaseRules.masturbation = value;
		}
	}

	class ReleasePartnerSwitch extends RadioSelector {
		constructor() {
			const pairs = [
				["Allowed", 1],
				["Forbidden", 0],
			];
			super("与伴侣发生性关系", pairs);
			this.setValue(current_rule.set.releaseRules.partner);
			this.onchange = (value) => current_rule.set.releaseRules.partner = value;
		}
	}

	class ReleaseFacilityLeaderSwitch extends RadioSelector {
		constructor() {
			const pairs = [
				["Allowed", 1],
				["Forbidden", 0],
			];
			super("与开发设施负责人发生性关系", pairs);
			this.setValue(current_rule.set.releaseRules.facilityLeader);
			this.onchange = (value) => current_rule.set.releaseRules.facilityLeader = value;
		}
	}

	class ReleaseFamilySwitch extends RadioSelector {
		constructor() {
			const pairs = [
				["Allowed", 1],
				["Forbidden", 0],
			];
			super("与家人发生性关系", pairs);
			this.setValue(current_rule.set.releaseRules.family);
			this.onchange = (value) => current_rule.set.releaseRules.family = value;
		}
	}

	class ReleaseSlavesSwitch extends RadioSelector {
		constructor() {
			const pairs = [
				["Allowed", 1],
				["Forbidden", 0],
			];
			super("与其他奴隶发生性关系", pairs);
			this.setValue(current_rule.set.releaseRules.slaves);
			this.onchange = (value) => current_rule.set.releaseRules.slaves = value;
		}
	}

	class ReleaseMasterSwitch extends RadioSelector {
		constructor() {
			const pairs = [
				["Granted", 1],
				["Denied", 0],
			];
			super(`与${properMaster()}例行性爱`, pairs);
			this.setValue(current_rule.set.releaseRules.master);
			this.onchange = (value) => current_rule.set.releaseRules.master = value;
		}
	}

	class ToyHoleList extends ListSelector {
		constructor() {
			const pairs = [
				["所有她的洞"],
				["mouth"],
				["boobs"],
				["pussy"],
				["ass"],
				["dick"]
			];
			super("玩弄玩偶的偏好", pairs);
			this.setValue(current_rule.set.toyHole);
			this.onchange = (value) => current_rule.set.toyHole = value;
		}
	}

	class SmartFetishList extends ListSelector {
		constructor() {
			/** @type {Array<FC.SmartPiercingSetting[]|[string, FC.SmartPiercingSetting]>} */
			const pairs = [
				["off"],
				["全部性行为", "all"],
				["无性行为", "none"],
				["vanilla"],
				["random"],
				["oral"],
				["anal"],
				["boobs"],
				["Sub", "submissive"],
				["dom"],
				["humiliation"],
				["Preg", "pregnancy"],
				["Pain", "masochist"],
				["Sadism", "sadist"],
			];
			if (V.seeBestiality) {
				pairs.push(["bestiality"]);
			}
			super("智能穿孔癖好目标", pairs);
			this.setValue(current_rule.set.clitSetting);
			this.onchange = (value) => (current_rule.set.clitSetting = value);
		}
	}

	class SmartXYAttractionList extends ListSelector {
		constructor() {
			const pairs = [
				["passionate", 100],
				["attracted", 75],
				["indifferent", 45],
				["none", 0]
			];
			super("智能穿刺XY吸引力目标", pairs);
			this.setValue(current_rule.set.clitSettingXY);
			this.onchange = (value) => current_rule.set.clitSettingXY = value;
		}
	}

	class SmartXXAttractionList extends ListSelector {
		constructor() {
			const pairs = [
				["passionate", 100],
				["attracted", 75],
				["indifferent", 45],
				["none", 0]
			];
			super("智能穿刺XX吸引力目标", pairs);
			this.setValue(current_rule.set.clitSettingXX);
			this.onchange = (value) => current_rule.set.clitSettingXX = value;
		}
	}

	class SmartEnergyList extends ListSelector {
		constructor() {
			const pairs = [
				["nympho", 95],
				["性瘾", 85],
				["powerful", 65],
				["healthy", 45],
				["weak", 25],
				["frigid", 0]
			];
			super("智能穿刺性欲目标", pairs);
			this.setValue(current_rule.set.clitSettingEnergy);
			this.onchange = (value) => current_rule.set.clitSettingEnergy = value;
		}
	}

	class SpeechList extends RadioSelector {
		constructor() {
			const pairs = [
				["permissive"],
				["口音消除"],
				["restrictive"]
			];
			super("言语规则", pairs, true);
			this.setValue(current_rule.set.speechRules);
			this.onchange = (value) => current_rule.set.speechRules = value;
		}
	}

	class RelationshipList extends RadioSelector {
		constructor() {
			const pairs = [
				["permissive"],
				["只是朋友"],
				["restrictive"]
			];
			super("关系规则", pairs, true);
			this.setValue(current_rule.set.relationshipRules);
			this.onchange = (value) => current_rule.set.relationshipRules = value;
		}
	}

	class LactationList extends RadioSelector {
		constructor() {
			const pairs = [
				["none"],
				["induce"],
				["maintain"]
			];
			super("泌乳规则", pairs, true);
			this.setValue(current_rule.set.lactationRules);
			this.onchange = (value) => current_rule.set.lactationRules = value;
		}
	}

	class MobilityDeviceList extends ListSelector {
		constructor() {
			const pairs = [
				["restrictive"],
				["permissive"],
			];
			super("行动辅助设备使用规则", pairs);
			this.setValue(current_rule.set.mobilityRules);
			this.onchange = (value) => current_rule.set.mobilityRules = value;
		}
	}

	class PornBroadcastStatus extends RadioSelector {
		constructor() {
			const pairs = [
				["disabled", 0],
				["enabled", 1]
			];
			super("色情直播状态", pairs, true);
			this.setValue(current_rule.set.pornFeed);
			this.onchange = (value) => current_rule.set.pornFeed = value;
		}
	}

	class PornList extends ListSelector {
		constructor() {
			const pairs = [
				/* ["不广播", -1], **This has changed, it would now use pornFeed** */
				["无补贴", 0],
				["1000", 1000],
				["2000", 2000],
				["3000", 3000],
				["4000", 4000],
				["5000", 5000]
			];
			super("每周色情宣传补贴", pairs);
			this.setValue(current_rule.set.pornFameSpending);
			this.onchange = (value) => current_rule.set.pornFameSpending = value;
		}
	}

	class EyewearList extends ListSelector {
		constructor() {
			const pairs = [
				["none"],
				["用眼镜矫正"],
				["使用隐形眼镜矫正"],
				["万能眼镜"],
				["戴眼镜模糊"],
				["使用隐形眼镜模糊"]
			];
			super("Eyewear", pairs);
			this.setValue(current_rule.set.eyewear);
			this.onchange = (value) => current_rule.set.eyewear = value;
		}
	}
	class IrisColorList extends List {
		constructor() {
			const items = ["natural"].concat(App.Medicine.Modification.eyeColor.map(color => color.value));
			super("Iris", items);
			this.setValue(current_rule.set.iris);
			this.onchange = (value) => current_rule.set.iris = value;
		}
	}
	class PupilShapeList extends List {
		constructor() {
			const items = ["natural"].concat(App.Medicine.Modification.eyeShape.map(shape => shape.value));
			super("Pupil", items);
			this.setValue(current_rule.set.pupil);
			this.onchange = (value) => current_rule.set.pupil = value;
		}
	}
	class ScleraColorList extends List {
		constructor() {
			const items = ["natural"].concat(App.Medicine.Modification.eyeColor.map(color => color.value));
			super("Sclera", items);
			this.setValue(current_rule.set.sclera);
			this.onchange = (value) => current_rule.set.sclera = value;
		}
	}

	class EarwearList extends ListSelector {
		constructor() {
			const pairs = [
				["none"],
				["用助听器矫正"],
				["用耳塞堵住"],
				["用耳塞隔音"]
			];
			super("Earwear", pairs, true);
			this.setValue(current_rule.set.earwear);
			this.onchange = (value) => current_rule.set.earwear = value;
		}
	}

	class MakeupList extends ListSelector {
		constructor() {
			const pairs = [
				["makeup-free", 0],
				["nice", 1],
				["gorgeous", 2],
				["与头发颜色相配", 3],
				["slutty", 4],
				["neon", 5],
				["霓虹色与头发相配", 6],
				["metallic", 7],
				["金属色与头发相配", 8]
			];
			super("Makeup", pairs);
			this.setValue(current_rule.set.makeup);
			this.onchange = (value) => current_rule.set.makeup = value;
		}
	}

	class NailsList extends ListSelector {
		constructor() {
			const pairs = [
				["clipped", 0],
				["extended", 1],
				["与头发颜色相配", 2],
				["锋利且带爪状", 3],
				["明亮且闪亮", 4],
				["妓女指甲", 5],
				["霓虹色", 6],
				["霓虹色与头发相配", 7],
				["金属漆", 8],
				["金属色与头发相配", 9]
			];
			super("Nails", pairs);
			this.setValue(current_rule.set.nails);
			this.onchange = (value) => current_rule.set.nails = value;
		}
	}

	class HairLengthList extends ListSelector {
		constructor() {
			const pairs = [
				["shaved", 0],
				["非常短", 5],
				["short", 10],
				["肩部长度", 30],
				["long", 60],
				["非常长", 100],
				["地面长度", 150]
			];
			super("头发长度", pairs, true);
			this.setValue(current_rule.set.hLength);
			this.onchange = (value) => current_rule.set.hLength = value;
		}
	}

	class HaircutsList extends ListSelector {
		constructor() {
			const pairs = [
				["保持头发长度", 1],
				["不保持头发长度", 0]
			];
			super("头发长度维护", pairs, true);
			this.setValue(current_rule.set.haircuts);
			this.onchange = (value) => current_rule.set.haircuts = value;
		}
	}

	class HairColorList extends ListSelector {
		constructor() {
			const pairs = App.Medicine.Modification.Color.Primary.map(c => [c.value]);
			super("头发颜色", pairs);
			this.setValue(current_rule.set.hColor);
			this.onchange = (value) => current_rule.set.hColor = value;
		}
	}

	class HornColorList extends ListSelector {
		constructor() {
			const pairs = Array.from(App.Medicine.Modification.hornColor, color => [color]);
			super("角颜色", pairs);
			this.setValue(current_rule.set.hornColor);
			this.onchange = (value) => current_rule.set.hornColor = value;
		}
	}

	class HairStyleList extends ListSelector {
		constructor() {
			const pairs = App.Medicine.Modification.hairStyles.Normal.map(c => [c.title, c.value]).concat(App.Medicine.Modification.hairStyles.Cut.map(c => [c.title, c.value]));
			super("发型", pairs);
			this.setValue(current_rule.set.hStyle);
			this.onchange = (value) => current_rule.set.hStyle = value;
		}
	}

	class EyebrowColorList extends ListSelector {
		constructor() {
			const pairs = App.Medicine.Modification.Color.Primary.map(c => [c.value]);
			super("眉毛颜色（如有）", pairs);
			this.setValue(current_rule.set.eyebrowHColor);
			this.onchange = (value) => current_rule.set.eyebrowHColor = value;
		}
	}

	class EyebrowStyleList extends ListSelector {
		constructor() {
			const pairs = Array.from(App.Medicine.Modification.eyebrowStyles, style => [style]);
			super("眉毛样式", pairs);
			this.setValue(current_rule.set.eyebrowHStyle);
			this.onchange = (value) => current_rule.set.eyebrowHStyle = value;
		}
	}

	class EyebrowFullnessList extends ListSelector {
		constructor() {
			const pairs = Array.from(App.Medicine.Modification.eyebrowFullness, fullness => [fullness]);
			super("眉毛浓密度", pairs);
			this.setValue(current_rule.set.eyebrowFullness);
			this.onchange = (value) => current_rule.set.eyebrowFullness = value;
		}
	}

	class MarkingsList extends ListSelector {
		constructor() {
			const pairs = [
				["去除雀斑"],
				["移除胎记"],
				["全部移除"]
			];
			super("面部纹路", pairs, true);
			this.setValue(current_rule.set.markings);
			this.onchange = (value) => current_rule.set.markings = value;
		}
	}

	class PubicHairColorList extends ListSelector {
		constructor() {
			const pairs = App.Medicine.Modification.Color.Primary.map(c => [c.value]);
			super("阴毛颜色（如有）", pairs);
			this.setValue(current_rule.set.pubicHColor);
			this.onchange = (value) => current_rule.set.pubicHColor = value;
		}
	}

	class PubicHairStyleList extends ListSelector {
		constructor() {
			const pairs = Array.from(App.Medicine.Modification.pubicStyles, style => [style]);
			super("阴毛发型", pairs);
			this.setValue(current_rule.set.pubicHStyle);
			this.onchange = (value) => current_rule.set.pubicHStyle = value;
		}
	}

	class ArmpitHairColorList extends ListSelector {
		constructor() {
			const pairs = App.Medicine.Modification.Color.Primary.map(c => [c.value]);
			super("腋毛颜色（如有）", pairs);
			this.setValue(current_rule.set.underArmHColor);
			this.onchange = (value) => current_rule.set.underArmHColor = value;
		}
	}

	class ArmpitHairStyleList extends ListSelector {
		constructor() {
			const pairs = Array.from(App.Medicine.Modification.armpitStyles, style => [style]);
			super("腋下毛发样式", pairs);
			this.setValue(current_rule.set.underArmHStyle);
			this.onchange = (value) => current_rule.set.underArmHStyle = value;
		}
	}

	function piercingTypes() {
		return [
			["none", 0],
			["light", 1],
			["heavy", 2]
		];
	}

	class EarPiercingList extends ListSelector {
		constructor() {
			super("耳部穿孔", piercingTypes());
			this.setValue(current_rule.set.piercing.ear.weight);
			this.onchange = (value) => current_rule.set.piercing.ear.weight = value;
		}
	}

	class EarPiercingString extends StringEditor {
		constructor() {
			super("耳部描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.ear.desc);
			this.onchange = (value) => current_rule.set.piercing.ear.desc = value;
		}
	}
	class NosePiercingList extends ListSelector {
		constructor() {
			super("鼻部穿孔", piercingTypes());
			this.setValue(current_rule.set.piercing.nose.weight);
			this.onchange = (value) => current_rule.set.piercing.nose.weight = value;
		}
	}
	class NosePiercingString extends StringEditor {
		constructor() {
			super("鼻部描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.nose.desc);
			this.onchange = (value) => current_rule.set.piercing.nose.desc = value;
		}
	}

	class EyebrowPiercingList extends ListSelector {
		constructor() {
			super("眉毛穿刺", piercingTypes());
			this.setValue(current_rule.set.piercing.eyebrow.weight);
			this.onchange = (value) => current_rule.set.piercing.eyebrow.weight = value;
		}
	}
	class EyebrowPiercingString extends StringEditor {
		constructor() {
			super("眉毛描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.eyebrow.desc);
			this.onchange = (value) => current_rule.set.piercing.eyebrow.desc = value;
		}
	}

	class NavelPiercingList extends ListSelector {
		constructor() {
			super("脐部穿刺", piercingTypes());
			this.setValue(current_rule.set.piercing.navel.weight);
			this.onchange = (value) => current_rule.set.piercing.navel.weight = value;
		}
	}
	class NavelPiercingString extends StringEditor {
		constructor() {
			super("脐部描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.navel.desc);
			this.onchange = (value) => current_rule.set.piercing.navel.desc = value;
		}
	}

	class NipplePiercingList extends ListSelector {
		constructor() {
			super("乳头穿刺", piercingTypes());
			this.setValue(current_rule.set.piercing.nipple.weight);
			this.onchange = (value) => current_rule.set.piercing.nipple.weight = value;
		}
	}
	class NipplePiercingString extends StringEditor {
		constructor() {
			super("乳头描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.nipple.desc);
			this.onchange = (value) => current_rule.set.piercing.nipple.desc = value;
		}
	}

	class AreolaPiercingList extends ListSelector {
		constructor() {
			const pairs = [
				["none", 0],
				["studded", 1]
			];
			super("乳晕钉", pairs, true);
			this.setValue(current_rule.set.piercing.areola.desc);
			this.onchange = (value) => current_rule.set.piercing.areola.desc = value;
		}
	}
	class AreolaPiercingString extends StringEditor {
		constructor() {
			super("阿雷奥拉描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.areola.desc);
			this.onchange = (value) => current_rule.set.piercing.areola.desc = value;
		}
	}

	class LipPiercingList extends ListSelector {
		constructor() {
			super("唇环", piercingTypes());
			this.setValue(current_rule.set.piercing.lips.weight);
			this.onchange = (value) => current_rule.set.piercing.lips.weight = value;
		}
	}
	class LipPiercingString extends StringEditor {
		constructor() {
			super("唇部描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.lips.desc);
			this.onchange = (value) => current_rule.set.piercing.lips.desc = value;
		}
	}

	class TonguePiercingList extends ListSelector {
		constructor() {
			super("舌环", piercingTypes());
			this.setValue(current_rule.set.piercing.tongue.weight);
			this.onchange = (value) => current_rule.set.piercing.tongue.weight = value;
		}
	}
	class TonguePiercingString extends StringEditor {
		constructor() {
			super("舌部描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.tongue.desc);
			this.onchange = (value) => current_rule.set.piercing.tongue.desc = value;
		}
	}
	class ClitPiercingList extends ListSelector {
		constructor() {
			super("阴蒂环", piercingTypes());
			this.setValue(current_rule.set.piercing.genitals.weight);
			this.onchange = (value) => current_rule.set.piercing.genitals.weight = value;
		}
	}
	class ClitPiercingString extends StringEditor {
		constructor() {
			super("阴蒂描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.genitals.desc);
			this.onchange = (value) => current_rule.set.piercing.genitals.desc = value;
		}
	}
	class ClitSmartPiercingList extends ListSelector {
		constructor() {
			const pairs = [
				["none", false],
				["installed", true]
			];
			super("阴蒂穿刺智能能力", pairs, true);
			this.setValue(current_rule.set.piercing.genitals.smart);
			this.onchange = (value) => current_rule.set.piercing.genitals.smart = value;
		}
	}

	class LabiaPiercingList extends ListSelector {
		constructor() {
			super("阴唇环", piercingTypes());
			this.setValue(current_rule.set.piercing.vagina.weight);
			this.onchange = (value) => current_rule.set.piercing.vagina.weight = value;
		}
	}

	class LabiaPiercingString extends StringEditor {
		constructor() {
			super("Pussylips描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.vagina.desc);
			this.onchange = (value) => current_rule.set.piercing.vagina.desc = value;
		}
	}
	class ShaftPiercingList extends ListSelector {
		constructor() {
			super("阴茎穿刺", piercingTypes());
			this.setValue(current_rule.set.piercing.dick.weight);
			this.onchange = (value) => current_rule.set.piercing.dick.weight = value;
		}
	}
	class ShaftPiercingString extends StringEditor {
		constructor() {
			super("阴茎描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.dick.desc);
			this.onchange = (value) => current_rule.set.piercing.dick.desc = value;
		}
	}

	class PerineumPiercingList extends ListSelector {
		constructor() {
			super("肛周穿刺", piercingTypes());
			this.setValue(current_rule.set.piercing.anus.weight);
			this.onchange = (value) => current_rule.set.piercing.anus.weight = value;
		}
	}

	class PerineumPiercingString extends StringEditor {
		constructor() {
			super("肛周描述", [["默认值", ""]]);
			this.setValue(current_rule.set.piercing.anus.desc);
			this.onchange = (value) => current_rule.set.piercing.anus.desc = value;
		}
	}

	class CorsetPiercingList extends ListSelector {
		constructor() {
			const pairs = [
				["none", 0],
				["applied", 1]
			];
			super("束身衣穿刺", pairs, true);
			this.setValue(current_rule.set.piercing.corset.weight);
			this.onchange = (value) => current_rule.set.piercing.corset.weight = value;
		}
	}

	class CorsetPiercingString extends StringEditor {
		constructor() {
			super("束身衣描述", [["默认值", ""]], true);
			this.setValue(current_rule.set.piercing.corset.desc);
			this.onchange = (value) => current_rule.set.piercing.corset.desc = value;
		}
	}

	class AutoBrandingList extends BooleanSwitch {
		constructor() {
			super("自动烙印", [0, 1]);
			this.setValue(current_rule.set.autoBrand);
			this.onchange = (value) => current_rule.set.autoBrand = value;
		}
	}

	class BrandingLocationList extends List {
		constructor() {
			super("你偏好的烙印位置是", []);

			// I sorted this next section from top of body down, to make it easier to read for users. Hopefully when making similar lists elsewhere in the game, folks will use the same order. Makes it much easier to compare and make sure nothing is missing. And alphabetical is a poor choice for user facing lists.

			// Head
			this._cheeks = new ListSubSection(this, "Cheeks", [
				["Left", "左脸颊"],
				["Right", "右脸颊"],
				["二者", "cheeks"]
			]);

			this._ears = new ListSubSection(this, "Ears", [
				["Left", "左耳"],
				["Right", "右耳"],
				["二者", "ears"]

			]);

			// Torso
			this._breasts = new ListSubSection(this, "Breasts", [
				["Left", "左胸"],
				["Right", "右胸"],
				["二者", "breasts"]

			]);

			// Arms
			this._shoulders = new ListSubSection(this, "Shoulders", [
				["Left", "左肩"],
				["Right", "右肩"],
				["二者", "shoulders"]

			]);

			this._upperArms = new ListSubSection(this, "上肢", [
				["Left", "左上臂"],
				["Right", "右上臂"],
				["二者", "大臂"]

			]);

			this._lowerArms = new ListSubSection(this, "下肢", [
				["Left", "左下臂"],
				["Right", "右下臂"],
				["二者", "小臂"]
			]);

			this._wrist = new ListSubSection(this, "Wrist", [
				["Left", "左腕"],
				["Right", "右腕"],
				["二者", "wrists"]
			]);

			this._hand = new ListSubSection(this, "Hand", [
				["Left", "左手"],
				["Right", "右手"],
				["二者", "hands"]
			]);

			// Legs
			this._buttocks = new ListSubSection(this, "Buttocks", [
				["Left", "左臀部"],
				["Right", "右臀部"],
				["二者", "buttocks"]
			]);

			this._thigh = new ListSubSection(this, "Thigh", [
				["Left", "左大腿"],
				["Right", "右大腿"],
				["二者", "thighs"]
			]);

			this._calf = new ListSubSection(this, "Calf", [
				["Left", "左小腿"],
				["Right", "右小腿"],
				["二者", "calves"]
			]);

			this._ankle = new ListSubSection(this, "Ankle", [
				["Left", "左脚踝"],
				["Right", "右脚踝"],
				["二者", "ankles"]
			]);

			this._feet = new ListSubSection(this, "Feet", [
				["Left", "左脚"],
				["Right", "右脚"],
				["二者", "feet"]
			]);

			// Other
			this._other = new ListSubSection(this, "Other", [
				["Neck", "neck"],
				["Chest", "chest"],
				["Back", "back"],
				["下背部", "下背部"],
				["Belly", "belly"],
				["耻骨隆起", "阴阜"]
			]);

			// Ignoring testicles and penis for now, as not all slaves have them.

			this.setValue(current_rule.set.brandTarget);
			this.onchange = (value) => current_rule.set.brandTarget = value;
		}

		_appendContentTo(container) {
			super._appendContentTo(container);
			this._cheeks._appendContentTo(container);
			this._ears._appendContentTo(container);
			this._breasts._appendContentTo(container);
			this._shoulders._appendContentTo(container);
			this._upperArms._appendContentTo(container);
			this._lowerArms._appendContentTo(container);
			this._wrist._appendContentTo(container);
			this._hand._appendContentTo(container);
			this._buttocks._appendContentTo(container);
			this._thigh._appendContentTo(container);
			this._calf._appendContentTo(container);
			this._ankle._appendContentTo(container);
			this._feet._appendContentTo(container);
			this._other._appendContentTo(container);
		}
	}

	class BrandDesignList extends StringEditor {
		constructor() {
			const items = [
				["你的奴隶印记", "你的个人符号"],
				["你的姓名首字母", "你的姓名首字母"],
				["SLUT"],
				["WHORE"],
				["SLAVE"],
				["COW"],
				["MEAT"],
				["CUMDUMP"],
				["LOVER"],
				["阴蒂符号", "一个阴蒂符号"],
				["肛门符号", "一个肛门符号"],
				["阴茎符号", "一个阴茎符号"],
				["Lady", "一位女性剪影"],
				["Princess", "一位公主剪影"],
				["Queen", "一位女王的剪影"],
				["Angel", "一位天使的剪影"],
				["Devil", "一位魔鬼的剪影"]
			];

			if (FutureSocieties.isActive('FSSupremacist') || FutureSocieties.isActive('FSSubjugationist')) {
				items.push(["(FS) 种族侮辱", "一种种族侮辱"]);
			}

			if (FutureSocieties.isActive('FSSupremacist') && V.arcologies[0].FSSupremacistRace === "white") {
				items.push(["(FS) 十字标记", "a swastika"]);
			}

			if (FutureSocieties.isActive('FSSubjugationist') && V.arcologies[0].FSSubjugationistRace === "semitic") {
				items.push(["(FS) 大卫之星", "一个大卫之星"]);
			}

			if (FutureSocieties.isActive('FSGenderRadicalist') || FutureSocieties.isActive('FSGenderFundamentalist')) {
				items.push(["（FS）性别符号", "一个性别符号"]);
			}

			if (FutureSocieties.isActive('FSPaternalist')) {
				items.push(["（FS）个人符号", "$his 专属个人符号"]);
			}

			if (FutureSocieties.isActive('FSDegradationist')) {
				items.push(["（FS）锁链符号", "一个锁链符号"]);
			}

			if (FutureSocieties.isActive('FSIntellectualDependency')) {
				items.push(["（FS）分数", "$he每天需要多少性爱"]);
			}

			if (FutureSocieties.isActive('FSSlaveProfessionalism')) {
				items.push(["（FS）分数", "$his 奴隶资质测试平均分"]);
			}

			if (FutureSocieties.isActive('FSBodyPurist')) {
				items.push(["（FS）维特鲁威人", "一个维特鲁威人"]);
			}

			if (FutureSocieties.isActive('FSTransformationFetishist')) {
				items.push(["(FS) 最受追捧的植入物", "一份理想植入体候选清单"]);
			}

			if (FutureSocieties.isActive('FSYouthPreferentialist')) {
				items.push(["(FS) 处女状态", "$his virginity status"]);
			}

			if (FutureSocieties.isActive('FSMaturityPreferentialist')) {
				items.push(["(FS) 性技能信息", "$his sexual skills"]);
			}

			if (FutureSocieties.isActive('FSPetiteAdmiration') || FutureSocieties.isActive('FSStatuesqueGlorification')) {
				items.push(["(FS) 当前身高", "$his current height"]);
			}

			if (FutureSocieties.isActive('FSSlimnessEnthusiast')) {
				items.push(["(FS) 乳房上限", "$his 绝对最大胸部尺寸"]);
			}

			if (FutureSocieties.isActive('FSAssetExpansionist')) {
				items.push(["(FS) 乳房下限", "$his 绝对最小胸部尺寸"]);
			}

			if (FutureSocieties.isActive('FSPastoralist')) {
				items.push(["(FS) 产品质量", "$his 身体产物质量"]);
			}

			if (FutureSocieties.isActive('FSPhysicalIdealist')) {
				items.push(["(FS) 硬拉信息", "$his deadlift record"]);
			}

			if (FutureSocieties.isActive('FSHedonisticDecadence')) {
				items.push(["(FS) 重量记录", "$his 最高称重"]);
			}

			if (V.arcologies[0].FSHedonisticDecadence && V.PC.refreshmentType === 2) {
				items.push(["(FS) 最喜欢的食物", `一大份${V.PC.refreshment}`]);
			}

			if (FutureSocieties.isActive('FSRepopulationFocus')) {
				items.push(["(FS) 出生次数", "$he生育过的孩子数量"]);
			}

			if (FutureSocieties.isActive('FSChattelReligionist')) {
				items.push(["(FS) 宗教符号", "一个宗教符号"]);
			}

			if (FutureSocieties.isActive('FSRomanRevivalist')) {
				items.push(["(FS) 共和国徽章", "你们共和国的一个小徽章"]);
			}

			if (FutureSocieties.isActive('FSNeoImperialist')) {
				items.push(["(FS) 帝室家徽", "一枚带有你家族徽记的小纹章"]);
			}

			if (FutureSocieties.isActive('FSAztecRevivalist')) {
				items.push(["(FS) 七蛇", "一个阿兹特克诸神的小符号"]);
			}

			if (FutureSocieties.isActive('FSEgyptianRevivalist')) {
				items.push(["（FS）家族纹章", "你们王朝的一个小印记"]);
			}

			if (FutureSocieties.isActive('FSEdoRevivalist')) {
				items.push(["（FS）莫诺", "一幅幕府家纹的小图"]);
			}

			if (FutureSocieties.isActive('FSArabianRevivalist')) {
				items.push(["（FS）哈里发符号", "哈里发国的一个小标志"]);
			}

			if (FutureSocieties.isActive('FSChineseRevivalist')) {
				items.push(["（FS）帝国印章", "一枚你的帝国印章的小图像"]);
			}

			if (FutureSocieties.isActive('FSAntebellumRevivalist')) {
				items.push(["（FS）鸢尾花", "一个代表百合花的精巧小符号"]);
			}

			super("你的品牌设计是", items, true, true);
			this.setValue(current_rule.set.brandDesign);
			this.onchange = (value) => current_rule.set.brandDesign = value;
		}
	}

	function commonTattoos() {
		return [
			["none", 0],
			["部落图案"],
			["flowers"],
			["counting"],
			["advertisements"],
			["粗俗的词语"],
			["degradation"],
			["牛的图案"],
			["亚洲艺术"],
			["纹身"],
			["sacrament"],
			["sacrilege"],
			["possessive"],
			["paternalist"]
		];
	}

	class FaceTattooList extends ListSelector {
		constructor() {
			super("面部纹身", commonTattoos());
			this.setValue(current_rule.set.lipsTat);
			this.onchange = (value) => current_rule.set.lipsTat = value;
		}
	}

	class ShoulderTattooList extends ListSelector {
		constructor() {
			super("肩部纹身", commonTattoos());
			this.setValue(current_rule.set.shouldersTat);
			this.onchange = (value) => current_rule.set.shouldersTat = value;
		}
	}

	class ChestTattooList extends ListSelector {
		constructor() {
			super("胸部纹身", commonTattoos());
			this.setValue(current_rule.set.boobsTat);
			this.onchange = (value) => current_rule.set.boobsTat = value;
		}
	}

	class ArmTattooList extends ListSelector {
		constructor() {
			super("手臂纹身", commonTattoos());
			this.setValue(current_rule.set.armsTat);
			this.onchange = (value) => current_rule.set.armsTat = value;
		}
	}

	class UpperBackTattooList extends ListSelector {
		constructor() {
			super("背部上部纹身", commonTattoos());
			this.setValue(current_rule.set.backTat);
			this.onchange = (value) => current_rule.set.backTat = value;
		}
	}

	class LowerBackTattooList extends ListSelector {
		constructor() {
			super("背部下部纹身", commonTattoos());
			this.setValue(current_rule.set.stampTat);
			this.onchange = (value) => current_rule.set.stampTat = value;
		}
	}

	class AbdomenTattooList extends ListSelector {
		constructor() {
			super("腹部纹身", commonTattoos().concat([['露骨纹章']]));
			this.setValue(current_rule.set.vaginaTat);
			this.onchange = (value) => current_rule.set.vaginaTat = value;
		}
	}

	class DickTattooList extends ListSelector {
		constructor() {
			super("阴茎纹身", commonTattoos());
			this.setValue(current_rule.set.dickTat);
			this.onchange = (value) => current_rule.set.dickTat = value;
		}
	}

	class ButtockTattooList extends ListSelector {
		constructor() {
			super("臀部纹身:", commonTattoos());
			this.setValue(current_rule.set.buttTat);
			this.onchange = (value) => current_rule.set.buttTat = value;
		}
	}

	class AnalTattooList extends ListSelector {
		constructor() {
			super("肛门纹身或漂白", commonTattoos().concat([['bleached']]));
			this.setValue(current_rule.set.anusTat);
			this.onchange = (value) => current_rule.set.anusTat = value;
		}
	}

	class LegTattooList extends ListSelector {
		constructor() {
			super("腿部纹身", commonTattoos());
			this.setValue(current_rule.set.legsTat);
			this.onchange = (value) => current_rule.set.legsTat = value;
		}
	}

	class BirthsTattooList extends RadioSelector {
		constructor() {
			const items = [
				["remove", "remove"],
				["tally", "tally"],
				["总数", "总数"],
			];
			super("每次成功生育就纹上一个标记", items, true);
			this.setValue(current_rule.set.birthsTat);
			this.onchange = (value) => current_rule.set.birthsTat = value;
		}
	}

	class AbortionTattooList extends RadioSelector {
		constructor() {
			const items = [
				["remove", "remove"],
				["tally", "tally"],
			];
			super("每流产一次就纹一个标记", items, true);
			this.setValue(current_rule.set.abortionTat);
			this.onchange = (value) => current_rule.set.abortionTat = value;
		}
	}

	class VoiceSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["mute", 0],
				["deep", 1],
				["feminine", 2],
				["高挑，少女感", 3],
			];
			super("声音修改", items, true);
			this.setValue(current_rule.set.surgery.voice);
			this.onchange = (value) => current_rule.set.surgery.voice = value;
		}
	}

	class VisionSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["fixed", 1],
				["blurred", -1],
			];
			super("视力矫正", items, true);
			this.setValue(current_rule.set.surgery.eyes);
			this.onchange = (value) => current_rule.set.surgery.eyes = value;
		}
	}

	class HeelsSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["fixed", 1],
				["clipped", -1],
			];
			super("高跟鞋矫正", items, true);
			this.setValue(current_rule.set.surgery.heels);
			this.onchange = (value) => current_rule.set.surgery.heels = value;
		}
	}

	class HearingSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["fixed", 0],
				["muffled", -1],
			];
			super("听力矫正", items, true);
			this.setValue(current_rule.set.surgery.hears);
			this.onchange = (value) => current_rule.set.surgery.hears = value;
		}
	}

	class SmellSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["fixed", 0],
				["disabled", -1],
			];
			super("嗅觉矫正", items, true);
			this.setValue(current_rule.set.surgery.smells);
			this.onchange = (value) => current_rule.set.surgery.smells = value;
		}
	}

	class TasteSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["fixed", 0],
				["disabled", -1],
			];
			super("味觉矫正", items, true);
			this.setValue(current_rule.set.surgery.tastes);
			this.onchange = (value) => current_rule.set.surgery.tastes = value;
		}
	}

	class LactationSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["implanted", 1],
				["removed", 0],
			];
			super("哺乳药物植入", items, true);
			this.setValue(current_rule.set.surgery.lactation);
			this.onchange = (value) => current_rule.set.surgery.lactation = value;
		}
	}

	class SemenSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["implanted", 2],
				["removed", 1],
			];
			super("前列腺分泌增强药物植入物", items, true);
			this.setValue(current_rule.set.surgery.prostate);
			this.onchange = (value) => current_rule.set.surgery.prostate = value;
		}
	}

	class VasectomyList extends RadioSelector {
		constructor() {
			const items = [
				["实施输精管结扎", true],
				["撤销输精管结扎", false],
			];
			super("为有睾丸的奴隶进行输精管切除术", items, true);
			this.setValue(current_rule.set.surgery.vasectomy);
			this.onchange = (value) => current_rule.set.surgery.vasectomy = value;
		}
	}

	class TesticlePositionSwitch extends BooleanSwitch {
		constructor() {
			super("将睾丸移入腹部并移除阴囊");
			this.setValue(current_rule.set.surgery.internalBalls);
			this.onchange = (value) => current_rule.set.surgery.internalBalls = value;
		}
	}

	class GeldSwitch extends BooleanSwitch {
		constructor() {
			super("Geld");
			this.setValue(current_rule.set.surgery.geld);
			this.onchange = (value) => current_rule.set.surgery.geld = value;
		}
	}

	class ChemicallyCastrateSwitch extends BooleanSwitch {
		constructor() {
			super("化学去势");
			this.setValue(current_rule.set.surgery.chemicallyCastrate);
			this.onchange = (value) => current_rule.set.surgery.chemicallyCastrate = value;
		}
	}

	class CircumcisionSwitch extends BooleanSwitch {
		constructor() {
			super("Circumcise");
			this.setValue(current_rule.set.surgery.circumcision);
			this.onchange = (value) => current_rule.set.surgery.circumcision = value;
		}
	}

	class RemoveDickSwitch extends BooleanSwitch {
		constructor() {
			super("移除阴茎");
			this.setValue(current_rule.set.surgery.removeDick);
			this.onchange = (value) => current_rule.set.surgery.removeDick = value;
		}
	}

	class LabiaPlastySwitch extends BooleanSwitch {
		constructor() {
			super("Labiaplasty");
			this.setValue(current_rule.set.surgery.labiaplasty);
			this.onchange = (value) => current_rule.set.surgery.labiaplasty = value;
		}
	}

	class OvaryImplantSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["none", 0],
				["fertility", 1],
				["sympathy", 2]
			];
			super("卵巢植入类型", items, true);
			this.setValue(current_rule.set.surgery.ovaImplant);
			this.onchange = (value) => current_rule.set.surgery.ovaImplant = value;
		}
	}

	class OvaryImplantAllowReplacing extends BooleanSwitch {
		constructor() {
			super(`替换其他类型的卵巢植入物`);

			this.setValue(current_rule.set.surgery.ovaImplantAllowReplacing);
			this.onchange = (value) => current_rule.set.surgery.ovaImplantAllowReplacing = value;
		}
	}

	class SterilizeList extends RadioSelector {
		constructor() {
			const items = [
				["sterilize", true],
				["恢复生育能力", false],
			];
			super("绝育子宫", items, true, "包含肛门子宫");
			this.setValue(current_rule.set.surgery.sterilize);
			this.onchange = (value) => current_rule.set.surgery.sterilize = value;
		}
	}

	class OophorectomySwitch extends BooleanSwitch {
		constructor() {
			super("移除卵巢");
			this.setValue(current_rule.set.surgery.oophorectomy);
			this.onchange = (value) => current_rule.set.surgery.oophorectomy = value;
		}
	}

	class RemovePussySwitch extends BooleanSwitch {
		constructor() {
			super("移除阴蒂");
			this.setValue(current_rule.set.surgery.removePussy);
			this.onchange = (value) => current_rule.set.surgery.removePussy = value;
		}
	}

	class CosmeticSurgeryList extends ListSelector {
		constructor() {
			const items = [
				["none", 0],
				["subtle", 1],
				["invasive", 2],
			];
			super("整形手术", items, true);
			this.setValue(current_rule.set.surgery.cosmetic);
			this.onchange = (value) => current_rule.set.surgery.cosmetic = value;
		}
	}

	class LipSurgeryList extends NumericRangeEditor {
		constructor() {
			const items = [
				["removed", App.Utils.makeRange(0, 0)],
				["plush", App.Utils.makeRange(20, 20)],
				["big", App.Utils.makeRange(40, 40)],
				["huge", App.Utils.makeRange(70, 70)],
				["facepussy", App.Utils.makeRange(95, 95)],
			];
			super("嘴唇植入物", items, true, 0, 95);
			this.setValue(current_rule.set.surgery.lips);
			this.onchange = (value) => current_rule.set.surgery.lips = value;
		}
	}

	class ButtSurgeryList extends NumericRangeEditor {
		constructor() {
			const items = [
				["removed", App.Utils.makeRange(0, 0)],
				["slim", App.Utils.makeRange(2, 2)],
				["stacked", App.Utils.makeRange(4, 4)],
				["huge", App.Utils.makeRange(6, 6)],
				["maximized", App.Utils.makeRange(9, 9)],
			];
			super("臀部植入物", items, true, 0, 9);
			this.setValue(current_rule.set.surgery.butt);
			this.onchange = (value) => current_rule.set.surgery.butt = value;
		}
	}

	class BreastSurgeryList extends NumericRangeEditor {
		constructor() {
			const items = [
				["removed", App.Utils.makeRange(0, 0)],
				["slim", App.Utils.makeRange(400, 400)],
				["stacked", App.Utils.makeRange(1000, 1000)],
				["huge", App.Utils.makeRange(2000, 2000)],
				["勉强能用", App.Utils.makeRange(9000, 9000)],
				["maximized", App.Utils.makeRange(48000, 48000)]
			];
			super("乳房植入物", items, true, 0, 48000, true);
			this.setValue(current_rule.set.surgery.boobs);
			this.onchange = (value) => current_rule.set.surgery.boobs = value;
		}
	}

	class BreastShapeSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["normal", "normal"],
				["perky", "perky"],
				["torpedo-shaped", "torpedo-shaped"]
			];
			super("乳房形状", items);
			this.setValue(current_rule.set.surgery.boobShape);
			this.onchange = (value) => current_rule.set.surgery.boobShape = value;
		}
	}

	class BreastLiftSurgerySwitch extends BooleanSwitch {
		constructor() {
			super(`对下垂且朝下的乳房进行隆胸手术`);
			this.setValue(current_rule.set.surgery.boobLift);
			this.onchange = (value) => current_rule.set.surgery.boobLift = value;
		}
	}

	class BreastMeshSurgerySwitch extends BooleanSwitch {
		constructor() {
			super(`支撑网以保持乳房形状`);
			this.setValue(current_rule.set.surgery.boobMesh);
			this.onchange = (value) => current_rule.set.surgery.boobMesh = value;
		}
	}

	class AreolaeSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["normal", 0],
				["large", 1],
				["异常宽大", 2],
				["huge", 3],
				["massive", 4]
			];
			super("阴蒂大小", items);
			this.setValue(current_rule.set.surgery.areolae);
			this.onchange = (value) => current_rule.set.surgery.areolae = value;
		}
	}

	class AreolaeShapeSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["circle", "circle"],
				["star", "star"],
				["heart", "heart"]
			];
			super("乳晕形状", items);
			this.setValue(current_rule.set.surgery.areolaeShape);
			this.onchange = (value) => current_rule.set.surgery.areolaeShape = value;
		}
	}

	class HipsAndShoulderSurgeryList extends ListSelector {
		/**
		 * @param {string} label
		 * @param {string} target rule.set.surgery member name
		 */
		 /* OLD
		constructor(label, target) {
			const items = [
				["Narrowing", -1],
				["Broadening", 1]
			];
			if (V.surgeryUpgrade) {
				items.unshift(["高级缩窄", -2]);
				items.push(["高级扩宽", 2]);
			}
			super(`${label.toUpperFirst()} change`, items, true);
			this.setValue(current_rule.set.surgery[`${target}Implant`]);
			this.onchange = (value) => current_rule.set.surgery[`${target}Implant`] = value;
		}
		*/
		constructor(label, target) {
			const items = [
				["非常窄", -2],
				["Narrow", -1],
				["Average", 0],
				["Broad", 1],
				["非常宽", 2]
			];
			if (target === "hips" && V.surgeryUpgrade) {
				items.push(["Hyper", 3]);
			}
			super(`${label.toUpperFirst()} change`, items, true);
			this.setValue(current_rule.set.surgery[target]);
			this.onchange = (value) => current_rule.set.surgery[target] = value;
		}
	}

	class SizingImplantType extends ListSelector {
		constructor(label, target) {
			/** @type {Array<[string, FC.SizingImplantType]>} */
			const items = [
				["Normal", "normal"],
				["Fillable", "fillable"],
				["高级可填充", "高级可填充"]
			];
			if (V.arcologies[0].FSTransformationFetishistResearch === 1) {
				items.push(["超级可填充", "超可填充"]);
			}
			items.push(["字符串", "string"]);
			super(`${label.toUpperFirst()} 植入物类型`, items);
			this.setValue(current_rule.set.surgery[`${target}ImplantTypes`]);
			this.onchange = (value) => current_rule.set.surgery[`${target}ImplantTypes`] = value ? [value] : null;
		}
	}

	class SizingImplantAllowReplacing extends BooleanSwitch {
		/**
		 * @param {string} label
		 * @param {FC.SizingImplantTarget} target
		 */
		constructor(label, target) {
			super(`替换其他类型的${label}植入物`);

			this.setValue(current_rule.set.surgery[`${target}ImplantAllowReplacing`]);
			this.onchange = (value) => current_rule.set.surgery[`${target}ImplantAllowReplacing`] = value;
		}
	}

	class TighteningSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["tightening", 1],
				["处女膜修复", 2],
			];
			super("孔道紧致", items, true);
			this.setValue(current_rule.set.surgery.holes);
			this.onchange = (value) => current_rule.set.surgery.holes = value;
		}
	}

	class TummyTuckSurgerySwitch extends BooleanSwitch {
		constructor() {
			super("腹部塑形");
			this.setValue(current_rule.set.surgery.tummy);
			this.onchange = (value) => current_rule.set.surgery.tummy = value;
		}
	}

	class BodyHairSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["keep", 1],
				["removal", 2],
			];
			super("体毛", items, true);
			this.setValue(current_rule.set.surgery.bodyhair);
			this.onchange = (value) => current_rule.set.surgery.bodyhair = value;
		}
	}

	class HairSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["keep", 1],
				["removal", 2],
			];
			super("Hair", items, true);
			this.setValue(current_rule.set.surgery.hair);
			this.onchange = (value) => current_rule.set.surgery.hair = value;
		}
	}

	class EarShapeSurgeryList extends RadioSelector {
		constructor() {
			// TODO:@franklygeorge: if this is still used then it needs updating
			const items = [
				["正常耳朵", 1],
				["小精灵耳朵", 2],
				["长精灵耳朵", 3],
				["牛耳", 4],
			];
			super("耳朵形状", items, true);
			this.setValue(current_rule.set.surgery.earShape);
			this.onchange = (value) => current_rule.set.surgery.earShape = value;
		}
	}

	class HornSurgeryList extends RadioSelector {
		constructor() {
			const items = [
				["none", 1],
				["弯曲的恶魔角", 2],
				["向后弯曲的角", 3],
				["牛角", 4],
				["一个长长的鬼面角", 5],
				["两只长长的鬼怪角", 6],
				["小角", 7],
			];
			super("角植入物", items, true);
			this.setValue(current_rule.set.surgery.horn);
			this.onchange = (value) => current_rule.set.surgery.horn = value;
		}
	}

	class AutomaticAssignmentList extends ListSelector {
		constructor() {
			const items = [];
			const penthouseDesc = App.Data.Facilities.penthouse;
			for (const jn in penthouseDesc.jobs) {
				/** @type {FC.Data.JobDesc} */
				const jd = penthouseDesc.jobs[jn];
				items.push([jd.position, jd.assignment]);
			}

			const facilities = App.Entity.facilities;
			const facilitiesToSkip = [facilities.penthouse, facilities.pit, facilities.armory, facilities.arcologyAgent, facilities.incubator];
			const facilityManagersToSkip = [facilities.pit, facilities.arcologyAgent, facilities.incubator, facilities.arcade];
			for (const fn in facilities) {
				const f = facilities[fn];
				if (!facilitiesToSkip.includes(f)) {
					items.push([f.name, f.job().desc.assignment]);
				}
				if (!facilityManagersToSkip.includes(f)) {
					items.push([f.manager.desc.position, f.manager.desc.assignment]);
				}
			}
			items.push(["先前任务", "@prevAssignment"]);

			super("自动分配任务", items);
			this.setValue(current_rule.set.setAssignment);
			this.onchange = (value) => current_rule.set.setAssignment = value;
		}
	}

	class ArenaAssignmentList extends ListSelector {
		constructor() {
			const items = [["从竞技场移除", 0], ["在竞技场训练", 1]];
			super("竞技场分配", items);
			this.setValue(current_rule.set.arenaRules);
			this.onchange = (value) => current_rule.set.arenaRules = value;
		}
	}

	class PitAssignmentList extends ListSelector {
		constructor() {
			const items = [["从角斗场移除", 0], ["分配到角斗场", 1]];
			super("角斗场分配", items);
			this.setValue(current_rule.set.pitRules);
			this.onchange = (value) => current_rule.set.pitRules = value;
		}
	}

	class BellyImplantList extends RadioSelector {
		constructor() {
			const items = [
				["install", "install"],
				["remove", "remove"],
			];
			super("腹部植入物", items, true);
			this.setValue(current_rule.set.surgery.bellyImplant);
			this.onchange = (value) => current_rule.set.surgery.bellyImplant = value;
		}
	}

	class LabelList extends StringEditor {
		constructor() {
			super("将标签设为 slave（用 '|' 分隔）", [], true, true);
			this.setValue(current_rule.set.label);
			this.onchange = (value) => current_rule.set.label = value;
		}
	}

	class LabelRemoveList extends StringEditor {
		constructor() {
			super("移除奴隶身上的标签（用“|”分隔）", [], true, true);
			this.setValue(current_rule.set.removeLabel);
			this.onchange = (value) => current_rule.set.removeLabel = value;
		}
	}

	class ReminderCreateString extends StringEditor {
		constructor() {
			super("为本周的奴隶创建提醒", [], true, true);
			this.setValue(current_rule.set.createReminder);
			this.onchange = (value) => current_rule.set.createReminder = value;
		}
	}

	class OverridePosePrompt extends StringEditor {
		constructor() {
			super("覆盖姿势提示", [], true, false);
			this.setValue(current_rule.set.posePrompt);
			this.onchange = (value) => current_rule.set.posePrompt = value;
		}
	}

	class OverrideExpressionPositivePrompt extends StringEditor {
		constructor() {
			super("覆盖正面表情提示词", [], true, false);
			this.setValue(current_rule.set.expressionPositivePrompt);
			this.onchange = (value) => current_rule.set.expressionPositivePrompt = value;
		}
	}

	class OverrideExpressionNegativePrompt extends StringEditor {
		constructor() {
			super("覆盖负面表情提示词", [], true, false);
			this.setValue(current_rule.set.expressionNegativePrompt);
			this.onchange = (value) => current_rule.set.expressionNegativePrompt = value;
		}
	}

	class AddCustomPosPrompt extends StringEditor {
		constructor() {
			super("为奴隶添加自定义正面提示词", [], true, false);
			this.setValue(current_rule.set.positivePrompt);
			this.onchange = (value) => current_rule.set.positivePrompt = value;
		}
	}

	class AddCustomNegPrompt extends StringEditor {
		constructor() {
			super("为奴隶添加自定义负面提示词", [], true, false);
			this.setValue(current_rule.set.negativePrompt);
			this.onchange = (value) => current_rule.set.negativePrompt = value;
		}
	}

	class AddCustomFacePrompt extends StringEditor {
		constructor() {
			super("为奴隶添加自定义面部提示标签", [], true, false);
			this.setValue(current_rule.set.facePrompt);
			this.onchange = (value) => current_rule.set.facePrompt = value;
		}
	}

	class OverridePromptSwitch extends BooleanSwitch {
		constructor() {
			super("规则助手提示覆盖（两者均适用）", [false, true]);
			this.setValue(current_rule.set.overridePrompts);
			this.onchange = (value) => current_rule.set.overridePrompts = value;
		}
	}

	class ListSelectorLabeless extends Element {
		constructor(data = [], allowNullValue = true) {
			super(data, allowNullValue);
		}

		render(data, allowNullValue) {
			const elem = document.createElement("div");
			this.value = document.createElement("select");
			elem.appendChild(this.value);
			elem.classList.add("rajs-list");
			this.values_ = new Map();
			// now add options
			if (allowNullValue) {
				const nullOpt = document.createElement("option");
				nullOpt.value = noDefaultSetting.value;
				nullOpt.text = capFirstChar(noDefaultSetting.text);
				this.value.appendChild(nullOpt);
				this.values_.set(nullOpt.value, null);
			}
			for (const dr of data) {
				const dv = Array.isArray(dr) ? (dr.length > 1 ? [dr[1], dr[0]] : [dr[0], dr[0]]) : [dr, dr];
				const opt = document.createElement("option");
				opt.value = dv[0];
				opt.text = capFirstChar(dv[1]);
				this.value.appendChild(opt);
				this.values_.set(opt.value, dv[0]);
			}
			this.value.onchange = () => {
				this.inputEdited();
			};
			return elem;
		}

		getData() {
			return this.values_.get(this.value.value);
		}

		setValue(what) {
			this.value.value = what === null ? noDefaultSetting.value : what;
		}

		inputEdited() {
			this.propagateChange();
		}

		propagateChange() {
			if (this.onchange instanceof Function) {
				this.onchange(this.getData());
			}
		}
	}

	class StringEditorLabeless extends Element {
		/**
		 *
		 * @param {Array} [data=[]]
		 * @param {boolean} [allowNullValue=true]
		 * @param {boolean} [editor=false]
		 * @param {boolean} [capitalizeShortcuts]
		 * @param {...any} args
		 */
		constructor(data = [], allowNullValue = true, editor = true, capitalizeShortcuts = false, ...args) {
			super(editor, ...args);
			this[_blockCallback] = false;
			this.selectedItem = null;
			/** @protected */
			this._allowNullValue = allowNullValue;
			/** @private */
			this._capitalizeShortcuts = capitalizeShortcuts;
			if (allowNullValue) {
				this.appendChild(new ListItem(capFirstChar(noDefaultSetting.text), null));
			}
			data.forEach(item => this.appendChild(this._createListItem(item)));
		}

		createEditor() {
			const res = document.createElement("input");
			res.setAttribute("type", "text");
			res.classList.add("rajs-value");
			// call the variable binding when the input field is no longer being edited, and when the enter key is pressed
			res.onblur = () => {
				this.inputEdited();
			};
			res.onkeypress = (e) => {
				if (returnP(e)) { this.inputEdited(); }
			};
			$(res).click(() => res.setAttribute("placeholder", ""));
			return res;
		}

		createValueElement() { return document.createElement("strong"); }

		render(editor, ...args) {
			const elem = document.createElement("div");
			this.value = editor ? this.createEditor(...args) : this.createValueElement();
			if (this.value !== null) {
				elem.appendChild(this.value);
			}
			elem.classList.add("rajs-list");
			return elem;
		}

		inputEdited() {
			if (this.selectedItem) { this.selectedItem.deselect(); }
			this.setValue(this.getTextData());
			this.propagateChange();
		}

		selectItem(item) {
			if (this.selectedItem) { this.selectedItem.deselect(); }
			this.setValue(item.data);
			this.propagateChange();
		}

		trySetValue(what) {
			if (what == null && this._allowNullValue) {
				this.setValue(what);
				return;
			}
			const selected = this.children.filter(listItem => _.isEqual(listItem.data, what));
			if (selected != null && selected.length === 1) {
				this.selectItem(selected[0]);
			} else if (this._allowNullValue) {
				this.setValue(null);
			}
		}

		setValue(what) {
			if (what == null && !this._allowNullValue) { what = ""; }
			this.realValue = what;
			if (this[_blockCallback]) { return; }
			try {
				this[_blockCallback] = true;
				this.setTextValue(what);
				this.updateSelected();
			} finally {
				this[_blockCallback] = false;
			}
			this.value.setAttribute("placeholder", what == null
				? `(${capFirstChar(noDefaultSetting.text)})`
				: '');
		}

		setTextValue(what) {
			this.value.value = what;
		}

		getData() {
			return this.realValue;
		}

		getTextData() {
			return this.value.value;
		}

		// customizable input field parser / sanity checker
		parse(what) { return what; }

		propagateChange() {
			if (this.onchange instanceof Function) {
				this.onchange(this.getData());
			}
		}

		dataEqual(left, right) {
			return _.isEqual(left, right);
		}

		updateSelected() {
			const dataValue = this.getData();
			let selected;
			if (dataValue == null) {
				selected = this.children.filter(listItem => listItem.data == null);
			} else {
				selected = this.children.filter(listItem => this.dataEqual(listItem.data, dataValue));
			}
			if (selected.length > 1) { throw Error(`多个快捷键匹配了${Serial.stringify(dataValue)}`); }
			if (selected.length === 1) {
				const listItem = selected[0];
				listItem.select(false);
				if (
					this.selectedItem != null &&
					!_.isEqual(this.selectedItem, listItem)
				) {
					this.selectedItem.deselect();
				}
				this.selectedItem = listItem;
			}
		}

		/**
		 * @private
		 * @param {string|string[]} item
		 * @returns {ListItem}
		 */
		_createListItem(item) {
			let display = '';
			let data = null;
			if (Array.isArray(item)) {
				display = item[0];
				data = item.length > 1 ? item[1] : display;
			} else {
				display = item;
				data = item;
			}
			if (this._capitalizeShortcuts) {
				display = capFirstChar(display);
			}
			return new ListItem(display, data);
		}
	}

	class OpenPoseLibrary extends ListSelectorLabeless {
		constructor() {
			let items = [];
			Object.keys(App.Data.Art.Poses).forEach((pose) => {
				items.push(pose);
			});
			super(items);
			this.setValue(current_rule.set.openPoseName);
			this.onchange = (value) => {
				current_rule.set.openPoseName = value;
			};
		}
	}

	class OpenPoseFile extends StringEditorLabeless {
		constructor() {
			super();
			this.setValue(current_rule.set.openPoseName);
			this.onchange = (value) => {
				current_rule.set.openPoseName = value;
			};
		}
	}

	class OpenPose extends ListSelector {
		constructor() {
			let items = [
				"PNG",
				"JSON",
				"Library"
			];
			super("使用 OpenPose 指定自定义姿势：", items);
			this.setValue(current_rule.set.openPoseType);

			this.appendPoseType();
		}

		onchange() {
			this.children.forEach((v, i) => {
				if (this.children[i]) {
					this.children[i].remove();
				}
			});

			current_rule.set.openPoseName = null;

			this.appendPoseType();
			// @ts-ignore
			current_rule.set.openPoseType = this.getData();
		}

		appendPoseType() {
			if (this.value.value === "Library") {
				this.appendChild(new OpenPoseLibrary());
			} else if (this.value.value === "PNG" || this.value.value === "JSON") {
				this.appendChild(new OpenPoseFile());
			}
		}
	}

	class AiAutoRegen extends RadioSelector {
		constructor() {
			const pairs = [
				["Include", 0],
				["Exclude", 1],
			];
			super("自动图像生成", pairs);
			this.setValue(current_rule.set.aiAutoRegenExclude);
			this.onchange = (value) => current_rule.set.aiAutoRegenExclude = value;
		}
	}

	class SkinColorList extends ListSelector {
		constructor() {
			const items = [
				["natural"],
				["纯白色"],
				["ivory"],
				["white"],
				["极其苍白"],
				["非常苍白"],
				["pale"],
				["极其白皙"],
				["非常白皙"],
				["fair"],
				["light"],
				["浅橄榄色"],
				["tan"],
				["olive"],
				["bronze"],
				["深橄榄色"],
				["dark"],
				["浅米色"],
				["beige"],
				["深米色"],
				["浅棕色"],
				["brown"],
				["深棕色"],
				["black"],
				["ebony"],
				["纯黑色"],
				["晒成古铜色的"],
				["喷雾晒黑"],
				...App.Medicine.Modification.dyedSkins
			];
			super("染发或晒黑皮肤", items);
			this.setValue(current_rule.set.skinColor);
			this.onchange = (x) => current_rule.set.skinColor = x;
		}
	}

	return rulesAssistantOptionsWrapper;
})();
