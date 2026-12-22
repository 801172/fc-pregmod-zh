/**
 * @param {FC.SlaveState} slave
 * @returns {string}
 */
App.SlaveAssignment.porn = function saPorn(slave) {
	const {
		he, him, his, himself, He, His
	} = getPronouns(slave);

	let r = ` `;

	const oldFame = slave.porn.viewerCount;

	let decayRate;
	let viewership;
	let viewerSoaking = 0;

	if (V.studio === 1 && slave.porn.feed === 1) {
		calcBaseViewership(slave);

		r += `工作室定期发布${his}日常事务的片段。 `;
		if (V.cheatMode === 1) {
			r += `（衰减：${decayRate} 观众数：${viewership} 上周名气：${oldFame}） `;
		}

		prestigeCommentary(slave);
		faceCommentary(slave);
		hack();
		checkFocus();

		allGenreViews(slave);
		updateViewerCount(slave);
		if (oldFame > slave.porn.viewerCount) {
			r += `总体而言，${his}的网络名气本周<span class="red">下降</span>。 `;
		} else if (oldFame < slave.porn.viewerCount) {
			r += `总体而言，${his}的网络名气本周<span class="green">上升</span>。 `;
			if (oldFame < 100 && slave.porn.viewerCount >= 100 && V.studioFeed === 1) {
				r += `${He} <span class="yellow">已积累了足够的浏览量，足以确定未来的色情类型。</span> `;
			}
		} else if (slave.porn.viewerCount !== 0) {
			r += `令人惊讶的是，尽管围观者可能反复无常，${his} 的网络名气本周 <span class="yellow">保持稳定</span>。`;
		} else {
			r += `${He}这周<span class="red">完全被忽视了</span>，没有获得任何关注。`;
		}

		if (slave.porn.viewerCount > 0) {
			let donations = Math.floor(slave.porn.viewerCount / jsRandom(10, 15 + viewerSoaking));
			if (donations > 0) {
				r += `粉丝们本周向${his}的账户共捐赠了<span class="cash inc">${cashFormat(donations)}</span>。`;
				cashX(donations, "porn", slave);
			}
		}
		if (slave.porn.spending > 0) {
			cashX(forceNeg(slave.porn.spending / V.PCSlutContacts), "porn", slave);
		}

		prestigeGen(slave);
	} else { /* popularity decay from lack of new content */
		if (slave.porn.prestige > 1) { // 500k
			decayRate = 5000;
		} else if (slave.porn.prestige > 0) { // 10k
			decayRate = 500;
		} else {
			decayRate = 30;
		}

		genreDecay(slave);
		updateViewerCount(slave);

		prestigeDecay(slave);
	}

	return r;


	/**
	 * @param {FC.SlaveState} slave
	 */
	function genreDecay(slave) {
		for (const genre of App.Porn.getAllGenres()) {
			if (slave.porn.fame[genre.fameName] > 0) {
				const oldPorn = slave.porn.fame[genre.fameName];
				slave.porn.fame[genre.fameName] = Math.clamp(slave.porn.fame[genre.fameName] - (decayRate * 2), 0, 100000);
				r += cheatDelta(genre.uiName(), oldPorn, slave.porn.fame[genre.fameName]);
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function updateViewerCount(slave) {
		slave.porn.viewerCount = Math.trunc(App.Porn.getAllGenres().reduce((acc, cur) => acc + slave.porn.fame[cur.fameVar], 0.0));
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function prestigeDecay(slave) {
		if (slave.porn.prestige > 0) {
			const genre = App.Porn.getGenreByFameName(slave.porn.fameType);
			if (slave.porn.fame[genre.fameName] < 40000 && slave.porn.prestige === 2) {
				slave.porn.prestige = 1;
				slave.porn.prestigeDesc = `$He在奴隶色情作品中有追随者。${genre.prestigeDesc1}`;
				r += `由于缺乏任何新内容，<span class="red">${his} 在 ${slave.porn.fameType} 色情作品中的人气已大幅下降，</span> 不过一些观众仍然抱有希望，认为 ${he} 会回来。`;
			} else if (slave.porn.fame[genre.fameName] < 5000) {
				slave.porn.prestige = 0;
				slave.porn.prestigeDesc = 0;
				slave.porn.fameType = "none";
				r += `由于没有新的${slave.porn.fameType}内容发布，<span class="red">${his}的人气已经消退。</span> `;
			}
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function calcBaseViewership(slave) {
		let face;

		if (slave.porn.prestige > 1) {
			decayRate = 5000;
			if (slave.fuckdoll > 0) {
				face = 50;
			} else if (slave.faceAccessory === "Porcelain mask") {
				face = 20;
			} else {
				face = slave.face * 4;
			}
			viewership = ((500 / V.HackingSkillMultiplier) + (slave.porn.spending) + (face) + (slave.prestige * 10) - (decayRate));
		} else if (slave.porn.prestige > 0) {
			decayRate = 500;
			if (slave.fuckdoll > 0) {
				face = 20;
			} else if (slave.faceAccessory === "Porcelain mask") {
				face = 50;
			} else {
				face = slave.face * 2;
			}
			viewership = ((900 / V.HackingSkillMultiplier) + (slave.porn.spending / 15) + (face) + (slave.prestige * 250) - (decayRate));
		} else {
			decayRate = 30;
			if (slave.fuckdoll > 0) {
				face = 0;
			} else if (slave.faceAccessory === "Porcelain mask") {
				face = 0;
			} else {
				face = slave.face / 20;
			}
			viewership = ((300 / V.HackingSkillMultiplier) + (slave.porn.spending > 0 ? 1.01 * slave.porn.spending : 200) + (face) + (slave.prestige * 20) - (decayRate));
		}
		viewership = Math.trunc(viewership);
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function prestigeCommentary(slave) {
		if (slave.porn.prestige > 1) {
			r += `${He}在${slave.porn.fameType}色情作品中广受关注，但观众太多，更替率很高。`;
		} else if (slave.porn.prestige > 0) {
			if (slave.porn.fameType === "generic") {
				r += `${He}在奴隶色情片中占据了一席之地，因此新人不断到来，而厌倦的老观众则不断离开。 `;
			} else {
				r += `${He} 在 ${slave.porn.fameType} 色情片中为 ${himself} 占据了一席之地，因此新人不断涌现，老观众则厌倦退出。`;
			}
		} else {
			r += `${He}几乎无人知晓，所以${he}往往紧抓着${he}仅有的几个关注者不放。`;
		}

		if (slave.prestige > 1) {
			r += `对${him}色情内容的兴趣非常高，因为${he}已经颇有名气。 `;
		} else if (slave.prestige > 0) {
			r += `对 ${him} 色情作品的兴趣很高，因为 ${he} 已经很有声望。`;
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function faceCommentary(slave) {
		if (slave.fuckdoll > 0) {
			return;
		} else if (slave.faceAccessory === "Porcelain mask") {
			r += `${His} 面具为 ${him} 增添了一丝神秘感，`;
			if (slave.porn.prestige > 1) {
				r += `但人们怀疑${he}是否在试图隐瞒什么。 `;
			} else if (slave.porn.prestige > 0) {
				r += `用它所遮掩的部分撩拨着观者。`;
			} else {
				r += `但观众更感兴趣的是${his}的身体。`;
			}
		} else if (slave.face > 95) {
			r += `${His} 那美得令人难以置信的脸庞攫住了所有见到者的目光。`;
		} else if (slave.face > 40) {
			r += `${His}绝美的面容吸引着旁人，让人移不开目光。`;
		} else if (slave.face > 10) {
			r += `${His}漂亮的脸蛋吸引着观众。`;
		} else if (slave.face > 0) {
			r += `${His}的面容很迷人，但吸引不到多少观众。 `;
		} else if (slave.face === 0) {
			r += `${His} 的脸完全普通，对${his}的观看者没有任何影响。`;
		} else if (slave.face >= -10) {
			r += `${His}的脸虽然迷人，却过于普通，令一些观者兴致全无。 `;
		} else if (slave.face >= -40) {
			r += `${His}不好看的脸让观众移开了视线。`;
		} else if (slave.face >= -95) {
			r += `${His}丑陋的脸把观众赶跑了。 `;
		} else {
			r += `${His} 的脸会赶走除最绝望的观众以外的所有人。 `;
		}
	}

	function checkFocus() {
		if (slave.porn.focus !== "none") {
			const focusGenre = App.Porn.getGenreByFocusName(slave.porn.focus);
			if (!focusGenre || !focusGenre.valid(slave)) {
				r += `${He} 已被指示专注于 ${slave.porn.focus} 方面的 ${his} 性生活，以改善 ${he} 所生产的色情内容，但 ${he} <span class="red"> 再也无法这样做。</span>`;
				slave.porn.focus = "none";
			}
		}
	}

	function hack() {
		if (V.PC.skill.hacking > 10) {
			r += `凭借你的黑客技术，你成功调整了搜索算法，使 ${his} 内容更频繁地显示出来。`;
		} else if (V.PC.skill.hacking < 0) {
			r += `由于你缺乏电脑技能，你误判了${his}内容，使搜索变得复杂。`;
			IncreasePCSkills('hacking', 0.1);
		}
		IncreasePCSkills('hacking', 0.1);
	}

	function viewershipDelta(newPorn, oldPorn) {
		if (newPorn > oldPorn) {
			return `本周收视率<span class="green">上升</span>。`;
		} else if (newPorn < oldPorn) {
			return `本周收视率<span class="red">下降</span>。`;
		} else {
			return `本周收视率<span class="yellow">保持稳定</span>。`;
		}
	}

	/**
	 * @returns {string}
	 */
	function cheatDelta(name, oldPorn, newPorn) {
		if (V.cheatMode === 1) {
			return `（${name}：${Math.round(oldPorn)} 对 ${Math.round(newPorn)}）。`;
		}
		return ``;
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function allGenreViews(slave) {
		let adjustedViewership = viewership;

		function genreViews(slave, genre) {
			const oldPorn = slave.porn.fame[genre.fameVar];
			if (genre.valid(slave)) {
				if (slave.porn.focus === genre.focusName || slave.porn.fameType === genre.fameName) {
					adjustedViewership = viewership * genre.type.focusedViewershipFactor;
				} else if (slave.porn.focus !== "none") {
					adjustedViewership = viewership * genre.type.unfocusedViewershipFactor;
				}
				slave.porn.fame[genre.fameVar] += adjustedViewership / (1 + viewerSoaking * genre.type.viewershipSoakingFactor) + genre.type.bonusViewership(slave) - ((decayRate / 10) * (V.pornStars[genre.fameVar].p1count - 1));
				slave.porn.fame[genre.fameVar] = Math.clamp(slave.porn.fame[genre.fameVar], 0, 150000);
				viewerSoaking++;

				if (slave.porn.focus === genre.focusName || slave.porn.fameType === genre.fameName) {
					r += `${genre.hitText(slave)} `;
					r += viewershipDelta(slave.porn.fame[genre.fameVar], oldPorn);
				}
				r += cheatDelta(genre.uiName(), oldPorn, slave.porn.fame[genre.fameVar]);
			} else if (slave.porn.fame[genre.fameVar] > 0) {
				slave.porn.fame[genre.fameVar] = Math.clamp(slave.porn.fame[genre.fameVar] - decayRate * 2, 0, 150000);
				r += cheatDelta(genre.uiName(), oldPorn, slave.porn.fame[genre.fameVar]);
			}
		}

		/* Paraphilias have the highest take of viewers */
		for (const genre of App.Porn.getGenresByType(App.Porn.GenreType.paraphilia)) {
			genreViews(slave, genre);
		}

		/* Fetishes */
		for (const genre of App.Porn.getGenresByType(App.Porn.GenreType.fetish)) {
			genreViews(slave, genre);
		}

		/* General */
		for (const genre of App.Porn.getGenresByType(App.Porn.GenreType.general)) {
			genreViews(slave, genre);
		}

		/* Generic porn */
		for (const genre of App.Porn.getGenresByType(App.Porn.GenreType.generic)) {
			genreViews(slave, genre);
		}

		/* Quirks are low and unlikely, requiring focus to push into the limelight */
		for (const genre of App.Porn.getGenresByType(App.Porn.GenreType.quirk)) {
			genreViews(slave, genre);
		}
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function getHighestPornGenre(slave) {
		return App.Porn.getAllGenres().reduce((acc, cur) => slave.porn.fame[cur.fameVar] > slave.porn.fame[acc.fameVar] ? cur : acc);
	}

	/**
	 * @param {FC.SlaveState} slave
	 */
	function prestigeGen(slave) {
		const highestPorn = getHighestPornGenre(slave);
		if (slave.porn.prestige === 0 && slave.porn.viewerCount >= 100000) {
			const pornFameGrabBag = App.Porn.getAllGenres().filter((g) => slave.porn.fame[g.fameVar] >= 10000);
			if (pornFameGrabBag.length > 0) {
				const weightedGrabBagIndices = {};
				pornFameGrabBag.forEach((g, i) => weightedGrabBagIndices[i] = slave.porn.fame[g.fameVar]); // Attach weights to the indices of pornFameGrabBag
				const genre = pornFameGrabBag[hashChoice(weightedGrabBagIndices)]; // hashChoice selects an index according to the weights
				slave.porn.fameType = genre.fameName;
				slave.porn.prestige = 1;

				r += `<span class="green">${He}在${slave.porn.fameType}色情作品中赢得了一批追随者！</span> ${pronounsForSlaveProp(slave, genre.prestigeDesc1)}，但${he}还没有出名到堪称声望卓著的程度。 `;
				slave.porn.prestigeDesc = `$He在奴隶色情作品中有追随者。${genre.prestigeDesc1}`;
				if (genre.type === App.Porn.GenreType.fetish && slave.fetishKnown !== 1) {
					slave.fetishKnown = 1;
				}
			}
		} else if (slave.porn.prestige === 1) {
			const swapPoint = 1.2;
			const genre = App.Porn.getGenreByFameName(slave.porn.fameType);
			if (slave.porn.fame[genre.fameVar] >= 50000) {
				slave.porn.prestige = 2;
				slave.porn.prestigeDesc = `$He因$his在奴隶色情业中的职业生涯而广为人知。${genre.prestigeDesc2}`;
				r += `<span class="green">${He}在${slave.porn.fameType}色情作品中占据了一席之地！</span> ${pronounsForSlaveProp(slave, genre.prestigeDesc2)}，因此如今拥有${him}是一种声望。 `;
			} else if (slave.porn.fame[highestPorn.fameVar] >= slave.porn.fame[genre.fameVar] * swapPoint) {
				r += `${His}在${slave.porn.fameType}色情作品中的名声已被${his}在其他方面的迅猛人气所掩盖。<span class="yellow">${He}如今更以${his} ${highestPorn.fameName} 色情而闻名。</span> `;
				slave.porn.fameType = highestPorn.fameName;
				slave.porn.prestigeDesc = `$He在奴隶色情作品中拥有一批追随者。${highestPorn.prestigeDesc1}。`;
			} else if (slave.porn.fame[genre.fameVar] < 5000) {
				slave.porn.prestige = 0;
				slave.porn.prestigeDesc = 0;
				r += `<span class="red">${His}在${slave.porn.fameType}色情作品中的人气已经消退。</span> ${He}再次变得相对不为人知。 `;
				slave.porn.fameType = "none";
			}
		} else if (slave.porn.prestige === 2) {
			const genre = App.Porn.getGenreByFameName(slave.porn.fameType);
			if (slave.porn.fame[genre.fameVar] >= 150000 && V.pornStars[genre.fameVar].p3ID === 0) {
				slave.porn.prestige = 3;
				slave.porn.fame[genre.fameVar] = 250000;
				slave.porn.viewerCount = 250000;
				V.pornStars[genre.fameVar].p3ID = slave.ID;
				slave.porn.prestigeDesc = `$He因$his在奴隶色情业中的职业生涯而举世闻名。${genre.prestigeDesc3}`;
				r += `<span class="green">${He}因${his}在${slave.porn.fameType}色情业中的职业生涯而闻名世界！</span> ${pronounsForSlaveProp(slave, genre.prestigeDesc3)}，因此如今拥有${him}是极其有声望的事。`;
				addTrinket(`一张装框的色情片剧照，主演是`,
					{
						name: slave.slaveName,
						id: slave.ID,
						extra: genre.trinketShotDesc(slave),
					});

				r += `进一步的付费宣传已无法提升${his}的知名度，因此对以${him}为主角的色情作品的补贴已经停止。 `;
				slave.porn.spending = 0;
			} else if (slave.porn.fame[genre.fameVar] < 40000) {
				slave.porn.prestige = 1;
				slave.porn.prestigeDesc = `$He在奴隶色情作品中有追随者。${genre.prestigeDesc1}`;
				r += `<span class="red">${His}在${slave.porn.fameType}色情作品中的人气已大幅下降，</span>不过${he}仍保留着核心粉丝群。`;
			}
		}
	}
};
