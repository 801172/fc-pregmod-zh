/**
 * Checks if a number is between two values
 * @param {number} min The minimum value
 * @param {number} max The maximum value
 * @param {boolean} [inclusive=false] Whether to include the min/max values in the range
 * @returns {boolean} True if the number is between min and max
 */
Number.prototype.isBetween = function(min, max, inclusive = false) {
	return inclusive ? this >= min && this <= max : this > min && this < max;
};
