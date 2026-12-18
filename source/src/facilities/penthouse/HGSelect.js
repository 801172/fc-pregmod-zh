App.Facilities.HGSelect = function() {
	let div = document.createElement("div");
	const f = document.createDocumentFragment();
	let r = [];
	let links = [];

	App.UI.DOM.appendNewElement("h1", f, "Head Girl Management");

	if (S.HeadGirl) {
		const HGName = SlaveFullName(S.HeadGirl);
		const {
			His, He, he,
			his, him, himself
		} = getPronouns(S.HeadGirl);

		f.append(`${SlaveFullName(S.HeadGirl)}正在担任你的HeadGirl`);
		if (V.arcologies[0].FSEgyptianRevivalistLaw === 1) {
			f.append(`/Consort; 在履行正常首席女奴职责之外，还负责侍奉和提供慰藉`);
		}
		f.append(`. `);
		if (V.HGSuite) {
			f.append(`目前住在 ${capFirstChar(V.HGSuiteName)}。`);
		}
		f.append(App.UI.DOM.link("Remove HeadGirl", () => {
			removeJob(S.HeadGirl, Job.HEADGIRL);
		},
		[], "Main"
		));

		App.UI.DOM.appendNewElement("h2", f, `Slave training`);
		App.UI.DOM.appendNewElement("div", f, `${HGName}将按以下顺序优先处理已启用的项目`, "note");

		div.append(App.UI.DOM.makeCheckbox("headGirlTrainsHealth"), " Health");
		App.UI.DOM.appendNewElement("div", f, div, "indent");

		div = document.createElement("div");
		div.append(App.UI.DOM.makeCheckbox("headGirlTrainsParaphilias"), " Paraphilias");
		App.UI.DOM.appendNewElement("div", f, div, "indent");

		if (V.headGirlTrainsFlaws) {
			r.push(`${HGName} 将移除缺陷。`,);
		} else if (V.headGirlSoftensFlaws) {
			r.push(`${HGName} 会把缺点柔化成怪癖。`);
		} else if (V.headGirlOverridesQuirks) {
			r.push(`${HGName} 将覆盖怪癖。`);
		} else {
			r.push(`${HGName} 将忽略缺陷。`);
		}

		links.push(App.UI.DOM.link("Override quirks", () => {
			V.headGirlTrainsFlaws = 0;
			V.headGirlSoftensFlaws = 0;
			V.headGirlOverridesQuirks = 1;
			App.UI.reload();
		}));
		links.push(App.UI.DOM.link("Soften flaws", () => {
			V.headGirlTrainsFlaws = 0;
			V.headGirlSoftensFlaws = 1;
			V.headGirlOverridesQuirks = 0;
			App.UI.reload();
		}));
		links.push(App.UI.DOM.link("Remove flaws", () => {
			V.headGirlTrainsFlaws = 1;
			V.headGirlSoftensFlaws = 0;
			V.headGirlOverridesQuirks = 0;
			App.UI.reload();
		}));

		links.push(App.UI.DOM.link("Ignore flaws", () => {
			V.headGirlTrainsFlaws = 0;
			V.headGirlSoftensFlaws = 0;
			V.headGirlOverridesQuirks = 0;
			App.UI.reload();
		}));

		r.push(App.UI.DOM.generateLinksStrip(links));
		App.Events.addNode(f, r, "div", "indent");

		div = document.createElement("div");
		div.append(App.UI.DOM.makeCheckbox("headGirlTrainsObedience"), " Obedience");
		App.UI.DOM.appendNewElement("div", f, div, "indent");

		div = document.createElement("div");
		div.append(App.UI.DOM.makeCheckbox("headGirlTrainsSkills"), " Skills");
		App.UI.DOM.appendNewElement("div", f, div, "indent");

		App.UI.DOM.appendNewElement("h2", f, "Training methods");

		r = [];
		if (V.HGSeverity === 1) {
			r.push(`${HGName}在惩罚时会表现得<span class="bold">激进</span>，强烈鼓励强奸。`);
			r.push(App.UI.DOM.link("Moderate", () => {
				V.HGSeverity = 0;
				App.UI.reload();
			}));
		} else if (V.HGSeverity === 0) {
			links = [];
			r.push(`${HGName}在惩罚时会表现得<span class="bold">温和</span>，会仔细选择适当的惩罚措施。`);
			links.push(App.UI.DOM.link("Be aggressive", () => {
				V.HGSeverity = 1;
				App.UI.reload();
			}));
			links.push(App.UI.DOM.link(`Apply restrictions`, () => {
				V.HGSeverity = -1;
				App.UI.reload();
			}));
			r.push(App.UI.DOM.generateLinksStrip(links));
		} else if (V.HGSeverity === -1) {
			r.push(`${HGName} 在惩罚时会表现得 <span class="bold"> 尊敬 </span>，并善待奴隶。`);
			r.push(App.UI.DOM.link("Be stricter", () => {
				V.HGSeverity = 0;
				App.UI.reload();
			}));
		}
		App.Events.addNode(f, r, "div", "indent");

		r = [];
		if (V.HGPiercings === 1) {
			r.push(`${HGName} <span class="bold">被允许</span>使用穿孔作为改善奴隶态度的工具。`);
			r.push(App.UI.DOM.link("Disallow", () => {
				V.HGPiercings = 0;
				App.UI.reload();
			}));
		} else {
			r.push(`${HGName} <span class="bold">不被允许</span>将穿孔用作改善奴隶态度的工具。`);
			r.push(App.UI.DOM.link("Allow", () => {
				V.HGPiercings = 1;
				App.UI.reload();
			}));
		}
		App.Events.addNode(f, r, "div", "indent");

		r = [];
		App.UI.DOM.appendNewElement("h2", f, "Behavior");
		if (V.HGFormality === 1) {
			r.push(`${HGName}将<span class="bold">在正式场合：</span>始终被称作${getWrittenTitle(S.HeadGirl)}，就像任何其他奴隶一样。`);
			r.push(App.UI.DOM.link("Allow private informality", () => {
				V.HGFormality = 0;
				App.UI.reload();
			}));
		} else {
			r.push(`${HGName} 在私下里可以 <span class="bold">不拘礼节：</span>，你可以被称作 ${properTitle()}。`);
			r.push(App.UI.DOM.link("Maintain complete formality", () => {
				V.HGFormality = 1;
				App.UI.reload();
			}));
		}
		App.Events.addNode(f, r, "div", "indent");

		r = [];
		if (V.seePreg !== 0) {
			if (V.universalRulesImpregnation === "HG") {
				App.UI.DOM.appendNewElement("div", f, `${HGName} 负责让有生育能力的奴隶受孕。`);
				if (canPenetrate(S.HeadGirl) && S.HeadGirl.pubertyXY === 1) {
					App.UI.DOM.appendNewElement("div", f, `为了最大限度提高受孕几率，${he}会频繁地在一周内与有生育能力的阴道交配。 ${S.HeadGirl.slaveName}可以通过这种方式为${resetHGCum(S.HeadGirl)}的奴隶服务。`);
					if (S.HeadGirl.devotion > 95) {
						App.UI.DOM.appendNewElement("div", f, `${He}如此爱你，以至于${he}会一直fuck他们，直到${he}感到疼痛。`);
					} else {
						App.UI.DOM.appendNewElement("div", f, `如果 ${he} 对你更加忠诚，${he} 或许能让 ${himself} 硬起来并再多服务一次。`);
					}
					if (S.HeadGirl.balls >= 120) {
						App.UI.DOM.appendNewElement("div", f, `${His} 虚幻的睾丸几乎能产生无尽的精液；${his} 受孕能力几乎是无限的。`);
					} else if (S.HeadGirl.balls >= 80) {
						App.UI.DOM.appendNewElement("div", f, `${His}的非人般的睾丸产生如此多的精液，以至于${he}一次就能轻易让二十个女孩怀孕。`);
					} else if (S.HeadGirl.balls >= 50) {
						App.UI.DOM.appendNewElement("div", f, `${His}巨大的睾丸产生如此多的精液，以至于${he}一次就能轻易让十二个女孩怀孕。`);
					} else if (S.HeadGirl.balls >= 25) {
						App.UI.DOM.appendNewElement("div", f, `${His}巨大的睾丸产生如此多的精液，让${he}可以在一次会话中反复高潮。`);
					} else if (S.HeadGirl.balls >= 5) {
						App.UI.DOM.appendNewElement("div", f, `${His} 的大睾丸产生如此多的精液，${he} 在 ${he} 被耗尽之前可以射出更多。`);
					} else {
						App.UI.DOM.appendNewElement("div", f, `更大的睾丸能让${him}在${he}被榨干之前射得更多。`);
					}
					if (S.HeadGirl.health.condition > 95) {
						App.UI.DOM.appendNewElement("div", f, `${His}极佳的健康状况让${him}随时都能勃起并保持坚挺。`);
					} else {
						App.UI.DOM.appendNewElement("div", f, `如果 ${his} 的健康状况完美，${he} 也许能更频繁地勃起。`);
					}
					if (S.HeadGirl.energy > 95) {
						App.UI.DOM.appendNewElement("div", f, `${His} 的色情狂特质驱使 ${him} 在这方面做得格外卖力。`);
					} else {
						App.UI.DOM.appendNewElement("div", f, `更旺盛的性欲可以缩短 ${his} 的不应期。`);
					}
				} else {
					App.UI.DOM.appendNewElement("div", f, `不过，${S.HeadGirl.slaveName}无法履行这项职责。`);
				}
				r.push(App.UI.DOM.link(`撤销 ${his} 的受孕责任`, () => {
					V.universalRulesImpregnation = "none";
					App.UI.reload();
				}));
				r.push(App.UI.DOM.link(`See to it yourself`, () => {
					V.universalRulesImpregnation = "PC";
					App.UI.reload();
				}));
				f.append(' ', App.UI.DOM.generateLinksStrip(r));
			} else {
				if (canPenetrate(S.HeadGirl) && S.HeadGirl.pubertyXY === 1) {
					App.UI.DOM.appendNewElement("div", f, `${HGName}有能力让奴隶怀孕，但这不属于${his}的职责。`).append(
						App.UI.DOM.link(`指派 ${him} 去使人受孕`, () => {
							V.universalRulesImpregnation = "HG";
							App.UI.reload();
						}));
				}
			}
		}
	} else {
		f.append(`未指派女主管，请从你忠心的奴隶中任命一位。`);
	}

	f.append(App.UI.SlaveList.facilityManagerSelection(App.Entity.facilities.headGirlSuite, "Head Girl Select"));
	return f;
};
