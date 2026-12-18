App.Patch.register({
	releaseID: 1302,
	descriptionOfChanges: "使用原始 NoX/Deepmurk 内嵌矢量包绘制奴隶（BaroqueDress 的作品就在那里）",
	pre: (div) => {
		// The revamp build used to force imageChoice 3; switch such saves back to the original pack.
		if (!V.preferExternalArtPacks) {
			V.preferExternalArtPacks = 0;
		}
		V.imageChoice = 1;
		if (V.seeImages === 0) {
			V.seeImages = 1;
		}
		V.seeCustomImagesOnly = 0;
	}
});
