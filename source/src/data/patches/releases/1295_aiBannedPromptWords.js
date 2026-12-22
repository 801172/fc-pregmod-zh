App.Patch.register({
	releaseID: 1295,
	descriptionOfChanges: "Adds banned prompt word lists for the AI image positive and negative prompts.",
	pre: (div) => {
		setProp(V, "aiBannedPromptWords", "");
		setProp(V, "aiBannedNegativePromptWords", "");
	}
});
