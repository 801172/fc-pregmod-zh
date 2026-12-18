App.UI.foodReport = function() {
	const text = [];

	text.push(
		production(),
		consumption(),
	);

	return text.join(' ');

	function production() {
		const text = [];
		const production = App.Facilities.Farmyard.foodProduction();
		const farmhands = App.Entity.facilities.farmyard.hostedSlaves();
		const slaveAmount = App.Entity.facilities.farmyard.employees()
			.reduce((acc, cur) => acc + App.Facilities.Farmyard.foodAmount(cur), 0);
		const menialAmount = V.farmMenials * App.Facilities.Farmyard.foodAmount();

		text.push(`${V.arcologies[0].name}本周生产了${massFormat(production)}食物。`);

		if (V.mods.food.overstocked > 0) {
			text.push(text.pop().replace(".", ","));
			text.push(`其中${massFormat(V.mods.food.overstocked)}因收纳空间不足而被出售。`);
		}

		if (slaveAmount > 0) {
			text.push(`${V.farmMenials ? capFirstChar(massFormat(slaveAmount)) : `All of it`} was produced by your ${num(farmhands)} farmhands`);
		}
		if (menialAmount > 0) {
			text.push(`${slaveAmount > 0 ? text.pop() + `, and ${massFormat(production - slaveAmount)}` : `All of it`} was produced by ${num(V.farmMenials)} menial slaves`);
		}

		if (slaveAmount + menialAmount > 0) {
			text.push(text.pop() + `.`);
		}

		return text.join(' ');
	}

	function consumption() {
		if (V.mods.food.enabled === false || V.mods.food.market === false) {
			return "";
		}
		const text = [];
		const production = App.Facilities.Farmyard.foodProduction();
		const consumption = App.Facilities.Farmyard.foodConsumption();
		const deficit = Math.abs(consumption - production);
		const cost = App.Facilities.Farmyard.foodBuyCost(deficit);
		const storage = App.Facilities.Farmyard.foodAvailable();

		if (production > consumption) {
			text.push(`其中 ${capFirstChar(massFormat(consumption))} 被消耗掉了，另有一个备用的 ${massFormat(production - (consumption + V.mods.food.overstocked))} 被移入长期储存。`);
		} else {
			if (storage > deficit) {
				text.push(`不幸的是，这不足以满足你饥饿的生态建筑的需求，${massFormat(deficit)}不得不从储存中被取出。`);
			} else if (V.cash > cost) {
				text.push(`不幸的是，这不足以满足你那饥饿的生态建筑群的需求；由于储存的食物不够，你不得不额外花费${massFormat(deficit - storage)}来购买${cashFormat(App.Facilities.Farmyard.foodBuyCost(deficit - storage))}。`);
			}
		}

		return text.join(' ');
	}
};
