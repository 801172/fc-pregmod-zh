App.Desc.Player.longDescription = function(PC = V.PC) {
	const r = new SpacedTextAccumulator();
	const raceA = ["asian", "amerindian", "indo-aryan"].includes(PC.race) ? "an" : "a"; // addA() was inheriting colors.

	r.push(`你在全身镜前端详自己。你`);
	if (!PC.nationality || V.seeNationality !== 1 || PC.nationality === "Stateless" || PC.nationality === "slave") {
		r.push(`${raceA} <span class="race">${PC.race}</span>`);
	} else if (PC.nationality === "Zimbabwean" && PC.race === "white") {
		r.push(`一个<span class="nationality">罗得西亚</span>`);
	} else if (PC.nationality === "Vatican") {
		r.push(`${raceA} <span class="race">${PC.race}</span> <span class="nationality">Vatican</span>`);
	} else {
		r.push(`${raceA} <span class="race">${PC.race}</span> <span class="nationality">${PC.nationality}</span> `);
	}
	if (PC.dick && PC.vagina !== -1) {
		r.push(`futanari`);
	} else if (PC.dick > 0) {
		r.push(`${PC.actualAge > 12 ? "man" : "boy"}`);
	} else {
		r.push(`${PC.actualAge > 12 ? "woman" : "girl"}`);
	}
	r.push(`with`);
	if (PC.markings === "freckles") {
		r.push(`freckled`);
	} else if (PC.markings === "heavily freckled") {
		r.push(`heavily freckled`);
	}
	r.push(`${PC.skin} skin,`);

	r.push(App.Desc.Player.face(PC));
	r.toParagraph();

	if (canStand(PC)) {
		r.push(`你退后一步，更专注于自己的整体状态。`);
	} else if (isMovable(PC)) {
		r.push(`你把自己翻回来，以便更专注于自己的整体状态。`);
	}
	r.push(App.Desc.Player.body(PC));
	r.toParagraph();
	r.push(
		`Looking down,`,
		App.Desc.Player.boobs(PC)
	);
	r.push(
		`${PC.boobs >= 300 ? "Past them" : "And past that"}，`,
		App.Desc.Player.belly(PC),
	);
	r.toParagraph();
	if (PC.belly >= 100000) {
		r.push(`你现在有点太宽了，从正面看不到它，但你已经`);
	} else {
		r.push(`至于你的两侧，你有`);
	}
	r.push(App.Desc.Player.waist(PC));
	r.push(`It flows into your`);
	r.push(App.Desc.Player.butt(PC));
	r.toParagraph();
	if (!isMovable(PC)) {
		r.push(`你翻过身来，以便更好地查看自己的裆部。`);
	} else if (PC.belly >= 100000 || PC.weight > 160) {
		r.push(`你挪动身体，借助几面斜放的镜子查看自己${!canMove(PC) ? "lap-filling " : ""}肚子下方的胯部。`);
	} else if (PC.dick === 0 && PC.vagina === -1) {
		r.push(`你把注意力转向你的下身。`);
	} else if (PC.dick > 0) {
		r.push(`你把注意力转向自己最宝贵的资产——你的胯下。`);
	} else {
		r.push(`你把注意力转向你的私密部位。`);
	}
	r.push(App.Desc.Player.crotch(PC));
	r.toParagraph();

	r.push(App.Desc.Player.health(PC));
	r.toParagraph();

	return r.container();
};
