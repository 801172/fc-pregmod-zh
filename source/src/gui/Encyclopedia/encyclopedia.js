/**
 * @param {string} article
 * @returns {HTMLDivElement}
 */
App.Encyclopedia.ui = function(article) {
	const f = document.createElement("div");
	if (article !== "Table of Contents") {
		App.UI.DOM.appendNewElement("div", f, App.Encyclopedia.link("目录"), ["center"]);
	}
	App.UI.DOM.appendNewElement("h2", f, article, ["center"]);
	f.append(App.Encyclopedia.renderArticle(article));

	if (!["如何游玩", "目录", "Credits"].includes(article)) { // special pages where we don't show related links
		if (![
			"负责", "Body", "Fetishes", "Mods/Pregmod", "Inflation",
			"领导职位", "萝莉模式", "Lore", "获得奴隶", "Paraphilias",
			"游玩自由城市", "Skills", "奴隶分配", "奴隶修改", "Slaves",
			"地形类型", "X系列生态穹顶"
		].includes(article)) { // pages asking the player to click a link for more information have no section heading
			App.UI.DOM.appendNewElement("h3", f, "相关链接", ["center"]);
		}
		f.append(App.Encyclopedia.renderCategory(article));
	}
	const bottomLinks = [];
	if (article !== "Table of Contents") {
		bottomLinks.push(App.Encyclopedia.link("目录"));
		if (article !== "Credits") {
			bottomLinks.push(App.Encyclopedia.link("Credits"));
		}
	}
	App.UI.DOM.appendNewElement("div", f, App.UI.DOM.generateLinksStrip(bottomLinks), ["center"]);
	return f;
};

/** Create a link to an encyclopedia dialog for a given article with the given text
 * @param {string} text Text for link
 * @param {string} [article] Encyclopedia article to link to (if not supplied than text is capitalized.)
 * @param {string} [classNames] CSS Class to add to the link
 * @returns {HTMLElement} DOM link element
 */
App.Encyclopedia.link = function(text, article = capFirstChar(text), classNames) {
	const link = App.UI.DOM.link(text, () => showArticleInDialog(article));
	if (!classNames) {
		return link;
	}
	// Wrap in a span for coloring, more reliable when hovering over the link
	const span = document.createElement("span");
	span.className += classNames;
	span.append(link);
	return span;

	/** Show a given encyclopedia article in the encyclopedia dialog
	 * @param {string} article
	 */
	function showArticleInDialog(article) {
		if (Dialog.isOpen()) {
			Dialog.close();
		}
		Dialog.create("Encyclopedia", "encyclopedia");
		Dialog.append(App.Encyclopedia.ui(article));
		Dialog.open();
	}
};
