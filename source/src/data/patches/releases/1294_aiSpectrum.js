App.Patch.register({
	releaseID: 1294,
	descriptionOfChanges: "为 Stable Diffusion WebUI Forge - Neo 添加 Spectrum Integrated 加速选项。",
	pre: (div) => {
		setProp(V, "aiSpectrumEnabled", false);
	}
});