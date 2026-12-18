(function() {
	const readOnlySymbol = Symbol("readonly proxy");
	const dummy = () => true;

	/**
	 * Creates a readonly proxy for all the target properties except banned methods
	 * @param {any} target
	 * @param {string[]} bannedMethodNames The list of method names that are banned and can't be accesses via the proxy
	 * @param {string} errorMessage message for throwing exceptions
	 */
	const createProxyWithBannedMethods = (target, bannedMethodNames, errorMessage) => {
		return new Proxy(target, {
			/**
			 * Resolves property access on the readonly proxy
			 * @param {any} o
			 * @param {string|symbol} prop
			 * @returns {any}
			 */
			get: function(o, prop) {
				if (prop === readOnlySymbol) { return true; }
				const val = o[prop];
				if (typeof val === 'function') {
					if (bannedMethodNames.includes(prop)) {
						/**
						 * Throws when a banned mutating method is called
						 * @throws {Error}
						 */
						return function() {
							throw Error(errorMessage);
						};
					}
					return val.bind(target);
				}
				return createReadonlyProxy(val);
			},
			set: dummy,
			deleteProperty: dummy
		});
	};

	/**
	 * Creates a readonly proxy around arrays, maps, sets, and plain objects
	 * @param {any} target
	 * @returns {any}
	 */
	globalThis.createReadonlyProxy = function(target) {
		if (target == null) { return target; } // intentionally ==
		if (target[readOnlySymbol]) { return target; }
		if (_.isArray(target)) {
			return createProxyWithBannedMethods(target, ['push', 'unshift', 'pop'], "Cannot modify a readonly array");
		} else if (_.isMap(target)) {
			return createProxyWithBannedMethods(target, ['clear', 'delete', 'set'], "Cannot modify a readonly Map");
		} else if (_.isSet(target)) {
			return createProxyWithBannedMethods(target, ['add', 'clear', 'delete'], "Cannot modify a readonly Set");
		} else if (_.isObject(target)) {
			return new Proxy(target, {
				/**
				 * Resolves property access on readonly object proxies
				 * @param {any} o
				 * @param {string|symbol} prop
				 * @returns {any}
				 */
				get: function(o, prop) {
					if (prop === readOnlySymbol) { return true; }
					return createReadonlyProxy(o[prop]);
				},
				set: dummy,
				deleteProperty: dummy
			});
		}
		return target;
	};
	const cheaterSymbol = Symbol("cheating proxy");
	/**
	 * Creates a proxy that marks saves as cheated when values are changed
	 * @param {any} target
	 * @returns {any}
	 */
	globalThis.createCheatProxy = function(target) {
		if (target == null) { return target; } // intentionally ==
		if (target[cheaterSymbol]) { return target; }
		if (_.isArray(target)) {
			return new Proxy(target, {
				/**
				 * Resolves property access on cheat array proxies
				 * @param {any} o
				 * @param {string|symbol} prop
				 * @returns {any}
				 */
				get: function(o, prop) {
					if (prop === cheaterSymbol) { return true; }
					const val = o[prop];
					if (typeof val === 'function') {
						if (['push', 'unshift', 'pop'].includes(prop)) {
							/**
							 * Executes an array mutation and sets the cheater flag
							 * @param {any} el
							 * @returns {any}
							 */
							return function(el) {
								const retval = Array.prototype[prop].apply(o, arguments);
								// Make sure we set cheater after calling the function
								State.variables.cheater = 1;// Can't use `V` because it probably points to a proxy.
								return retval;
							};
						}
						return val.bind(target);
					}
					return createCheatProxy(val);
				},
				/**
				 * Handles property writes on cheat array proxies
				 * @param {any} o
				 * @param {string|symbol} prop
				 * @param {any} value
				 * @returns {boolean}
				 */
				set: function(o, prop, value) {
					o[prop] = value;
					State.variables.cheater = 1;// Can'\t\t\t\treturn true;\n\t\t\t\t},\n\t\t\t\t/**\n\t\t\t\t * 处理作弊数组代理上的属性删除\n\t\t\t\t * @param {any} o\n\t\t\t\t * @param {string|symbol} prop\n\t\t\t\t * @returns {boolean}\n\t\t\t\t */\n\t\t\t\tdeleteProperty: function(o, prop) {\n\t\t\t\t\tdelete o[prop];\n\t\t\t\t\tState.variables.cheater = 1;// 不能't use `V` because it probably points to a proxy.
					return true;
				}
			});
		}
		if (_.isObject(target)) {
			return new Proxy(target, {
				/**
				 * Resolves property access on cheat object proxies
				 * @param {any} o
				 * @param {string|symbol} prop
				 * @returns {any}
				 */
				get: function(o, prop) {
					if (prop === cheaterSymbol) { return true; }
					return createCheatProxy(o[prop]);
				},
				/**
				 * Handles property writes on cheat object proxies
				 * @param {any} o
				 * @param {string|symbol} prop
				 * @param {any} value
				 * @returns {boolean}
				 */
				set: function(o, prop, value) {
					o[prop] = value;
					State.variables.cheater = 1;
					return true;
				},
				/**
				 * Handles property deletions on cheat object proxies
				 * @param {any} o
				 * @param {string|symbol} prop
				 * @returns {boolean}
				 */
				deleteProperty: function(o, prop) {
					delete o[prop];
					State.variables.cheater = 1;
					return true;
				}
			});
		}
		return target;
	};
})();
Object.defineProperty(window, "V", {
	/**
	 * Returns the active story variables object or proxy
	 * @returns {any}
	 */
	get: function() {
		return window.storyProxy ?? State.variables;
	}
});


/**
 * This should be used if the user might use V under normal, non-cheating circumstances but shouldn't be punished for accidentally setting the value. The attempt to make the change will simply be disregarded.
 * @template {Function} F
 * @param {F} callback
 * @returns {ReturnType<F>}
 */
globalThis.runWithReadonlyProxy = function(callback) {
	globalThis.storyProxy = createReadonlyProxy(State.variables);
	try {
		return callback();
	} finally {
		globalThis.storyProxy = null;
	}
};

/**
 * This should be used if setting values would constitute cheating. For example, a debug view that shows all variables in an editable form; showing isn't cheating, but making a change would be.
 * @template {Function} F
 * @param {F} callback
 * @returns {ReturnType<F>}
 */
globalThis.runWithCheatProxy = function(callback) {
	globalThis.storyProxy = createCheatProxy(State.variables);
	try {
		return callback();
	} finally {
		globalThis.storyProxy = null;
	}
};
