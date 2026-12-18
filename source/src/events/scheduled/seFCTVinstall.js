App.Events.SEFctvInstall = class SEFctvInstall extends App.Events.BaseEvent {
	eventPrerequisites() {
		return [
			() => App.Events.effectiveWeek() >= 5,
			() => V.FCTV.receiver === -1
		];
	}

	execute(node) {
		App.UI.StoryCaption.encyclopedia = "FCTV";
		V.FCTV.receiver = 0;
		App.Events.addParagraph(node, [`你一直在办公室里坐到午后，翻阅着需要你批准的烦人租约文件。当你歇息片刻望向窗外时，${V.assistant.name} 开口了。"${properTitle()}，你收到了 8HGG Inc. 关于 Free Cities TV 的批准欢迎礼包。看来他们已经认定 ${V.arcologies[0].name} 现在发展得足够充分，可以建立 FCTV 公民连接了。所有必要的细节和合同都包含在礼包中。接下来，需要在 ${V.arcologies[0].name} 上建造一个接收器才能接入 FCTV。"`]);

		App.Events.addParagraph(node, [`你浏览着节目指南：居家购物频道、各种随机剧集、教学节目以及形形色色的其他内容。更让你感兴趣的是某些节目，它们让人一窥外国拱顶城，以及它们如何利用这项服务来帮助塑造社会。`]);

		App.UI.DOM.appendNewElement("p", node, `虽然 FCTV 会根据你的设置尽量排除任何与阴茎、怀孕、超常怀孕和极端内容相关的内容，但它仍可能暗示此类内容，尤其是其中较为平常的部分。如果你想完全确定，就不要观看 FCTV，或者不要安装接收器。`, "note");
	}
};
