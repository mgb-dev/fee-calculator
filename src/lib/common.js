/**
 * @template  T
 * @typedef TResult
 * @type {[T, null] | [null, Error]}
 */

/** @typedef Result
 * @type {Error | null}*/

/** given a selector returns the element or an error
 * @function
 * template {} Element
 * @param {string} query_selector
 * @returns {TResult<HTMLElement>}
 * */
export function getElement(query_selector) {
  if (!query_selector) {
    return [
      null,
      new GetElementError("No criteria, 'query_selector' must be defined"),
    ];
  }
  const element = document.querySelector(query_selector);

  if (!element) {
    return [
      null,
      new GetElementError(
        `Couldn't find specified element: '${query_selector}'`,
      ),
    ];
  }
  return [element, null];
}

class GetElementError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message);
    this.name = "GetElementError";
  }
}

/** @param {Error} error
 * @returns void*/
export function fatal(error) {
  console.error("[FATAL]: ", error);
  alert(
    `Fatal Error:\nreason: ${error.message}\nof type: ${error.name}\nThe page will be reloaded now`,
  );
  window.location.reload();
}

/** @function
 *  @param {Function} callback
 *  @param {unknown} args
 *  @returns {TResult}*/
export function pcall(callback, args) {
  try {
    let res = null;
    if (!args) {
      res = callback();
      return [res, null];
    }
    res = callback(...args);
    return [res, null];
  } catch (error) {
    return [null, error];
  }
}
