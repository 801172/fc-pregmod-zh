App.Patch.register({
	releaseID: 1287,
	descriptionOfChanges: "添加可选规则以使用新的面部变形。",
	pre: (div) => {
		V.setFaceBlending = false;
		V.faceBlendCount = 5;
		V.setBeautyModifer = false;
		V.beautyModifierImpact = 2;
		V.setMinorFacial = false;
		V.minorFacialMaxStrength = 0.25;
	},
});
