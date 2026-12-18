// A new array is added to store the name and types of new drugs. Mods would add new objects to this array.
App.Mods.Drugs.list = [];
// See mods/custom drugs.md for documentation

/**
 * Adds custom drugs to the game with default parameters
 * @param {...object} drugs Drug objects to add to the modded drugs list
 */
App.Mods.Drugs.add = function(...drugs) {
	drugs.forEach(drug => {
		drug.isSlaveDrug ??= true;
		drug.isPCDrug ??= false;
		drug.isConsumerGrade ??= false;
		App.Mods.Drugs.list.push(drug);
	});
};
