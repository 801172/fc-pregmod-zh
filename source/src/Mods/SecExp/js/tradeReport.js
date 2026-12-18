App.Mods.SecExp.tradeReport = function() {
	let r = [];
	let tradeChange = 0;
	let bonus = 0;
	if (V.week < 30) {
		r.push(`世界经济状况良好，足以维持经济增长。全球贸易自由流通。`);
		tradeChange += 1;
	} else if (V.week < 60) {
		r.push(`世界经济正在恶化，但状况仍然足够好，能够维持经济增长。`);
		tradeChange += 0.5;
	} else if (V.week < 90) {
		r.push(`世界经济正在恶化，但状况还算不错，足以维持经济增长。`);
	} else if (V.week < 120) {
		r.push(`世界经济正在恶化，全球增长放缓开始对贸易流动产生一些影响。`);
		tradeChange -= 1;
	} else {
		r.push(`世界经济严重恶化。全球增长放缓对贸易流动造成了巨大的负面影响。`);
		tradeChange -= 2;
	}

	const warEffects = function(type) {
		if (V.SecExp[type].victories + V.SecExp[type].losses >= 1) {
			if (V.SecExp[type].lastEncounterWeeks < 2) {
				r.push(`最近的 ${type === 'battles' ? 'attack' : 'rebellion'} 对这座生态巨城的贸易造成了负面影响。`);
				tradeChange -= 1;
			} else if (V.SecExp[type].lastEncounterWeeks < 4) {
				r.push(`虽然已经过了一段时间，上一次${type === 'battles' ? 'attack' : 'rebellion'}仍对拱城的商业活动产生负面影响。`);
				tradeChange -= 0.5;
			}
		}
	};

	warEffects('battles');
	warEffects('rebellions');

	if (V.terrain === "urban") {
		r.push(`由于你的穹顶城位于城市中心地带，其商业自然繁荣。`);
		tradeChange++;
	} else if (V.terrain === "ravine") {
		r.push(`由于你的生态建筑位于峡谷深处，其商业因交通不便而受阻。`);
		tradeChange -= 0.5;
	}

	if (["BlackHat", "capitalist", "celebrity", "wealth"].includes(V.PC.career)) {
		tradeChange += 1;
	} else if (["escort", "gang", "servant"].includes(V.PC.career)) {
		tradeChange -= 0.5;
	}

	if (V.rep > 12000) {
		r.push(`你的 ${V.rep > 18000 ? 'extremely' : ''} 崇高声望吸引了来自世界各地的贸易。`);
		tradeChange += (V.rep > 18000 ? 2 : 1);
	}

	if (V.assistant.power > 0) {
		const lowPower = V.assistant.power === 1;
		r.push(`得益于 ${lowPower ? '' : 'incredible'} 的计算能力，${V.assistant.name} 能够引导生态建筑群的商业发展达到更高水平。`);
		tradeChange += (lowPower ? 1 : 2);
	}

	if (V.SecExp.edicts.tradeLegalAid === 1) {
		r.push(`你在新企业法律事务上的支持有助于让你的生态建筑的经济更有活力，从而促进商业活动。`);
		tradeChange += 1;
	}

	if (V.SecExp.edicts.taxTrade === 1) {
		r.push(`对过境货物征收的费用几乎无助于你赢得那些使用你生态建筑的公司的好感。`);
		tradeChange -= 1;
	}

	if (V.SecExp.buildings.weapManu) {
		r.push(`生态建筑的武器制造设施吸引了大量贸易。`);
		tradeChange += 0.5 * (V.SecExp.buildings.weapManu.productivity + V.SecExp.buildings.weapManu.lab);
	}
	if (V.SecExp.buildings.transportHub) {
		if (V.SecExp.buildings.transportHub.airport === 1) {
			r.push(`机场虽小，却有助于促进生态城的商业发展。`);
			tradeChange += 1;
		} else if (V.SecExp.buildings.transportHub.airport === 2) {
			r.push(`机场虽然相当小，但有助于促进生态建筑的商业发展。`);
			tradeChange += 1.5;
		} else if (V.SecExp.buildings.transportHub.airport === 3) {
			r.push(`机场促进了弧塔的商业发展。`);
			tradeChange += 2;
		} else if (V.SecExp.buildings.transportHub.airport === 4) {
			r.push(`机场对生态建筑的商业发展大有裨益。`);
			tradeChange += 2.5;
		} else {
			r.push(`机场对生态建筑的商业发展是巨大的福音。`);
			tradeChange += 3;
		}

		if (V.terrain !== "oceanic" && V.terrain !== "marine") {
			if (V.SecExp.buildings.transportHub.surfaceTransport === 1) {
				r.push(`铁路网络的老化和线路延伸有限限制了商业活动。`);
			} else if (V.SecExp.buildings.transportHub.surfaceTransport === 2) {
				r.push(`铁路网络对生态建筑的商业发展大有帮助，但其有限的延伸范围限制了它的潜力。`);
				tradeChange += 1;
			} else if (V.SecExp.buildings.transportHub.surfaceTransport === 3) {
				r.push(`铁路网络对生态建筑的商业发展大有帮助。`);
				tradeChange += 1.5;
			} else {
				r.push(`铁路网络对生态建筑的商业发展大有帮助。世上很少有地方能拥有如此现代化且高效的运输系统。`);
				tradeChange += 2;
			}
		} else {
			if (V.SecExp.buildings.transportHub.surfaceTransport === 1) {
				r.push(`船坞年代久远且规模有限，限制了商业活动。`);
			} else if (V.SecExp.buildings.transportHub.surfaceTransport === 2) {
				r.push(`码头对生态城的商业发展大有帮助，但规模有限限制了其潜力。`);
				tradeChange += 1;
			} else if (V.SecExp.buildings.transportHub.surfaceTransport === 3) {
				r.push(`码头对拱顶城市的商业发展大有帮助。`);
				tradeChange += 1.5;
			} else {
				r.push(`码头对生态建筑的商业发展帮助巨大。世界上很少有地方能夸耀拥有如此现代高效的运输系统。`);
				tradeChange += 2;
			}
		}
	}

	const SF = App.Mods.SecExp.assistanceSF('trade');
	r.push(SF.text); tradeChange += SF.bonus;

	if (tradeChange > 0) {
		r.push(`本周 <span class="green">贸易增长了。</span>`);
	} else if (tradeChange === 0) {
		r.push(`本周<span class="yellow">贸易没有变化。</span>`);
	} else {
		r.push(`本周 <span class="red">贸易减少了。</span>`);
	}

	V.SecExp.core.trade = Math.clamp(V.SecExp.core.trade + tradeChange, 0, 100);
	if (V.SecExp.core.trade <= 20) {
		r.push(`穿越生态建筑的贸易几乎不存在，<span class="yellow">对促进增长作用甚微。</span>`);
	} else if (V.SecExp.core.trade <= 40) {
		r.push(`穿越生态建筑的贸易水平较低，促使其经济<span class="green">缓慢而稳定的增长</span>。`);
		bonus += 1.5;
	} else if (V.SecExp.core.trade <= 60) {
		r.push(`随着贸易处于正值水平，<span class="green">生态建筑的繁荣会变得更加强盛。</span>`);
		bonus += 2.5;
	} else if (V.SecExp.core.trade <= 80) {
		r.push(`随着贸易达到高水平，<span class="green">巨构的繁荣迅速而剧烈地增长。</span>`);
		bonus += 3.5;
	} else {
		r.push(`在贸易水平极高的情况下，生态建筑的<span class="green">繁荣度以前所未有的速度增长。</span>`);
		bonus += 4.5;
	}

	return {text: r.join(" "), bonus: bonus};
};
