'use strict';

// Copied from https://github.com/tcql/node-yesno/blob/master/yesno.js
// as to not have it as a node dependency
// reformated to pass our ESLint linting

// const readline = require('readline');
// @ts-ignore
import readline from "readline";


const options = {
	yes: [ 'yes', 'y' ],
	no:  [ 'no', 'n' ]
};


/**
 * Prints guidance when the user enters an invalid response
 * @param {object} options
 * @param {string} options.question
 * @param {boolean|null|undefined} options.defaultValue
 * @param {string[]|undefined} options.yesValues
 * @param {string[]|undefined} options.noValues
 * @returns {void}
 */
function defaultInvalidHandler({question, defaultValue, yesValues, noValues}) {
	let yValues = (yesValues || options.yes);
	let nValues  = (noValues || options.no);

	process.stdout.write('\nInvalid Response.\n');
	process.stdout.write('Answer either yes : (' + yValues.join(', ') + ') \n');
	process.stdout.write('Or no: (' + nValues.join(', ') + ') \n\n');
}


/**
 * Prompts the user for a yes/no answer and resolves to a boolean result
 * @param {object} options
 * @param {string} options.question
 * @param {boolean|null|undefined} options.defaultValue
 * @param {string[]|undefined} options.yesValues
 * @param {string[]|undefined} options.noValues
 * @param {Function|undefined} options.invalid
 * @returns {Promise<boolean>}
 */
async function ask({question, defaultValue, yesValues, noValues, invalid}) {
	if (!invalid || typeof invalid !== 'function') { invalid = defaultInvalidHandler; }

	let yValues = (yesValues || options.yes).map((v) => v.toLowerCase());
	let nValues  = (noValues || options.no).map((v) => v.toLowerCase());

	const rl = readline.createInterface({
		input: process.stdin,
		output: process.stdout
	});

	return new Promise(function(resolve, reject) {
		rl.question(question + ' ', async function(answer) {
			rl.close();

			const cleaned = answer.trim().toLowerCase();

			if (cleaned === '' && defaultValue != null) { return resolve(defaultValue); }

			if (yValues.indexOf(cleaned) >= 0) { return resolve(true); }

			if (nValues.indexOf(cleaned) >= 0) { return resolve(false); }

			invalid({
				question, defaultValue, yesValues, noValues
			});
			const result = await ask({
				question, defaultValue, yesValues, noValues, invalid
			});
			resolve(result);
		});
	});
}


// module.exports = ask;
export {ask};
