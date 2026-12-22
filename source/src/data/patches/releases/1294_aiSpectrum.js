App.Patch.register({
	releaseID: 1294,
	descriptionOfChanges: "添加了为 Stable Diffusion WebUI Forge - Neo 设计的 Spectrum Integrated 加速选项",
	pre: (div) => {
		setProp(V, "aiSpectrumEnabled", false);
	}
});