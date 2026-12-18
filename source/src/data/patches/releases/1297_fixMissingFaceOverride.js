App.Patch.register({
	releaseID: 1297,
	descriptionOfChanges: "检查以确保已经拥有自定义 AI 提示词的奴隶也拥有自定义面部提示词字段，因为 1295 补丁忽略了这一点。",
	humanState: (div, actor, location) => {
		if (actor.custom?.aiPrompts) {
			if (typeof actor.custom.aiPrompts.facePrompt !== "string") {
				actor.custom.aiPrompts.facePrompt = "";
			}
			if (typeof actor.custom.aiPrompts.facePromptRA !== "string") {
				actor.custom.aiPrompts.facePromptRA = "";
			}
		}
		return actor;
	}
});
