App.Patch.register({
	releaseID: 1296,
	descriptionOfChanges: "为 Stable Diffusion 添加 Anima 基础模型、Anima Turbo LoRA 开关、AI 自定义画师选项，以及 Shift（蒸馏 CFG 比例）配置。",
	pre: (div) => {
		setProp(V, "aiAnimaTurbo", false);
		setProp(V, "aiCustomArtist", false);
		setProp(V, "aiCustomArtistValue", "");
		setProp(V, "aiShiftValue", 3);
	}
});
