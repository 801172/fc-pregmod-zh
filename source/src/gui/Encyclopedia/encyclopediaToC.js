App.Encyclopedia.addArticle("目录", function() {
	const outerDiv = document.createElement("div");
	outerDiv.classList.add("center");
	App.UI.DOM.appendNewElement("h3", outerDiv, "介绍");
	lineLink(outerDiv, "游玩自由城市");

	App.UI.DOM.appendNewElement("h3", outerDiv, "玩家角色");
	lineLink(outerDiv, "设计你的主人", "设计你的主人");
	lineLink(outerDiv, "负责");
	lineLink(outerDiv, "电脑技能");

	App.UI.DOM.appendNewElement("h3", outerDiv, "你的奴隶");
	lineLink(outerDiv, "Slaves");
	lineLink(outerDiv, "获得奴隶");
	let div = document.createElement("div");
	div.append(App.Encyclopedia.link("奴隶领袖", "领导职位"), " / ",
		App.Encyclopedia.link("Assignments", "奴隶分配"));
	outerDiv.append(div);
	div = document.createElement("div");
	div.append(App.Encyclopedia.link("奴隶身体", "Body"), " / ",
		App.Encyclopedia.link("Skills"));
	outerDiv.append(div);
	div = document.createElement("div");
	div.append(App.Encyclopedia.link("奴隶癖好", "Fetishes"), " / ",
		App.Encyclopedia.link("性偏好概述"));
	outerDiv.append(div);
	div = document.createElement("div");
	div.append(App.Encyclopedia.link("Quirks"), " / ",
		App.Encyclopedia.link("Flaws"));
	outerDiv.append(div);
	lineLink(outerDiv, "奴隶关系", "Relationships");
	lineLink(outerDiv, "奴隶健康", "Health");
	div = document.createElement("div");
	div.append(App.Encyclopedia.link("奴隶怀孕", "Pregnancy"), " / ",
		App.Encyclopedia.link("Inflation"));
	outerDiv.append(div);
	lineLink(outerDiv, "奴隶修改");

	App.UI.DOM.appendNewElement("h3", outerDiv, "你的生态建筑");
	lineLink(outerDiv, "X系列生态穹顶");
	lineLink(outerDiv, "摩天大楼设施", "设施概览");
	lineLink(outerDiv, "地形类型");
	lineLink(outerDiv, "Future Societies");
	lineLink(outerDiv, "The Black Market");

	App.UI.DOM.appendNewElement("h3", outerDiv, "附加项");
	lineLink(outerDiv, "Mods/Pregmod");
	lineLink(outerDiv, "Lore");
	lineLink(outerDiv, "Credits");
	return outerDiv;

	function lineLink(container, text, article) {
		App.UI.DOM.appendNewElement("div", container, App.Encyclopedia.link(text, article));
	}
}, "toc");
