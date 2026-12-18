/**
 * @returns {HTMLElement}
 */
App.EndWeek.marketsReport = function() {
	const el = document.createElement("p");
	App.UI.DOM.appendNewElement("span", el, "FC Markets Report: ", "note");

	const assetAffected = either("capture", "drugs", "entrapment", "general", "slaves", "surgical", "training");
	const assetsUp = (random(1, 100) > 50);
	let desc = "";

	switch (assetAffected) {
		case "general": {
			if (assetsUp) {
				if (random(1, 100) > 50) {
					desc = `……能源成本上涨推动了几类市场商品的<span class="yellowgreen">价格上涨</span>……`;
				} else {
					desc = `...冲突驱动的运输成本上涨推高了<span class="yellowgreen">价格指数...</span>`;
				}
			} else {
				if (random(1, 100) > 50) {
					desc = `……增加自由城的奴隶劳动会影响<span class="gold">总体物价……</span>`;
				} else {
					desc = `……南极油页岩压低能源价格，拉低主要<span class="gold">价格指数……</span>`;
				}
			}
			break;
		}
		case "slaves": {
			if (assetsUp) {
				if (random(1, 100) > 50) {
					desc = `……对时尚品种的巨大需求推动了<span class="yellowgreen">奴隶价格上涨</span>，上个……`;
				} else {
					desc = `……研究表明性革命将继续推高<span class="yellowgreen">奴隶价格……</span>`;
				}
			} else {
				if (random(1, 100) > 50) {
					desc = `……丛林战争导致的供应增加压低了<span class="gold">奴隶价格……</span>`;
				} else {
					desc = `...<span class="gold">奴隶价格</span>因训练方面的重大改进而持续下跌...`;
				}
			}
			break;
		}
		case "entrapment": {
			if (assetsUp) {
				if (random(1, 100) > 50) {
					desc = `……放松管制的前景引发了争夺奴役手段的<span class="yellowgreen">混战</span>……`;
				} else {
					desc = `...该法律将使奴役合法化，导致相关<span class="yellowgreen">价格高涨</span>...`;
				}
			} else {
				if (random(1, 100) > 50) {
					desc = `……反动主义导致合法奴役的需求下降，<span class="gold">价格也随之走低</span>……`;
				} else {
					desc = `……关于低成功率的报道<span class="gold">拉低了</span>合法奴役方式的价值……`;
				}
			}
			break;
		}
		case "capture": {
			if (assetsUp) {
				if (random(1, 100) > 50) {
					desc = `……宣战<span class="yellowgreen">推高了</span>平均雇佣兵工资……`;
				} else {
					desc = `……先进技术被指责导致<span class="yellowgreen">湿活资产成本上涨</span>……`;
				}
			} else {
				if (random(1, 100) > 50) {
					desc = `...传闻中的和平条约<span class="gold">压低了</span>雇佣兵合同的结算率...`;
				} else {
					desc = `...资金短缺的军队复员预计将造成雇佣兵<span class="gold">过剩...</span>`;
				}
			}
			break;
		}
		case "training": {
			if (assetsUp) {
				if (random(1, 100) > 50) {
					desc = `……需求上升反过来<span class="yellowgreen">推高</span>大多数奴隶训练方式的价格……`;
				} else {
					desc = `...公众对越来越好的奴隶训练的需求不可避免地<span class="yellowgreen">推高</span>训练成本...`;
				}
			} else {
				if (random(1, 100) > 50) {
					desc = `...来自低成本驯奴公司的竞争<span class="gold">正在降低</span>……的要价...`;
				} else {
					desc = `...奴隶训练的自动化程度提高，<span class="gold">对训练合同造成负面影响</span>...`;
				}
			}
			break;
		}
		case "surgical": {
			if (assetsUp) {
				if (random(1, 100) > 50) {
					desc = `...时兴的奢华植入手术<span class="yellowgreen">推高了远程外科手术的价格</span>...`;
				} else {
					desc = `...几乎普遍的隆胸手术导致了相应的<span class="yellowgreen">手术价格通胀</span>...`;
				}
			} else {
				if (random(1, 100) > 50) {
					desc = `...远程手术大幅降低管理费用，<span class="gold">严重冲击</span>手术价格...`;
				} else {
					desc = `...主要制造商将生产线转为<span class="gold">低成本</span>植入物生产后出现的供过于求...`;
				}
			}
			break;
		}
		case "drugs": {
			if (assetsUp) {
				if (random(1, 100) > 50) {
					desc = `...冲突地区对治疗药物的强烈需求<span class="yellowgreen">推高了价格...</span>`;
				} else {
					desc = `……生长激素人体试验受挫，预计将<span class="yellowgreen">推高传统配方的价格</span>……`;
				}
			} else {
				if (random(1, 100) > 50) {
					desc = `……新配方<span class="gold">降低了</span>常用药物的成本，幅度前所未有……`;
				} else {
					desc = `...大型制药公司转向<span class="gold">廉价、</span>批量生产的催情药所导致的过剩...`;
				}
			}
			break;
		}
	}
	$(el).append(desc);
	return el;
};
