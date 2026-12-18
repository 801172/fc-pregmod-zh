App.Patch.register({
	releaseID: 1295,
	descriptionOfChanges: "为AI图像的正向和负向提示词添加被禁用的提示词列表。",
	pre: (div) => {
		setProp(V, "aiBannedPromptWords", "");
		setProp(V, "aiBannedNegativePromptWords", "");
	}
});
