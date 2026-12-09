// ————— OBSERVERS (PUBLIC HOOKS) —————
//---------------------------------------------------------------------------------------
// Handles registering token change events for other api scripts
//---------------------------------------------------------------------------------------

export const observers = {
  tokenChange: [],
};

/**
 * Registers a handler that other API scripts can use to be told when SmartAoE changes a token. Exposed publicly as
 * ObserveTokenChange.
 * Non-function arguments are silently ignored.
 *
 * @param {Function} handler - Callback invoked as handler(obj, prev) on each token change.
 */
export const observeTokenChange = function (handler) {
  if (handler && _.isFunction(handler)) {
    observers.tokenChange.push(handler);
  }
};

/**
 * Calls every handler registered for the given event with the changed object and its previous state.
 * Exceptions thrown by a handler are caught and logged so one bad observer cannot break the others.
 *
 * @param {string} event - Observer event key (currently only 'tokenChange').
 * @param {object} obj - Roll20 graphic (token) that changed.
 * @param {object} prev - Previous attribute values of the token.
 */
export const notifyObservers = function (event, obj, prev) {
  _.each(observers[event], function (handler) {
    try {
      handler(obj, prev);
    } catch (e) {
      log(`SmartAoE: An observer threw and exception in handler: ${handler}`);
    }
  });
};
//---------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------
