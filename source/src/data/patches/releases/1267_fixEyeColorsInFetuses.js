App.Patch.register({
	releaseID: 1267,
	descriptionOfChanges: "若胎儿因 getGenePoolRecord() 中的错误而缺少眼睛颜色，则为其添加眼睛颜色",
	fetus: (div, fetus, mother) => {
		if (fetus.genetics.eyeColor === undefined) {
			const motherColor = getGenePoolRecord(mother).eye.origColor;
			fetus.genetics.eyeColor = motherColor;
			App.Patch.log(`将未定义的眼睛颜色设置为“${motherColor}”`);
		}
		return fetus;
	}
});
