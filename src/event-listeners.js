import { getElement } from "./lib/common";
/** @import {TResult} from './lib/common.js'*/
/** @import {Result} from './lib/common.js'*/
/** @import {Range} from './range.js'*/

/** @typedef EventListenerProps
 * @property {Range} range_obj

/** @function
 * @param {EventListenerProps} setup_obj
 * @returns {Result}*/
export default function setupEventListeners(setup_obj) {
  const range_obj = setup_obj.range_obj;

  /** @type {TResult<HTMLButtonElement>}*/
  const [button, buttonErr] = getElement("#openRangeDialogBtn");
  if (buttonErr !== null) {
    return buttonErr;
  }
  /** @type {TResult<HTMLFormElement>}*/
  const [form, formErr] = getElement("#rangeForm");
  if (formErr !== null) {
    return formErr;
  }
  /** @type {TResult<HTMLDialogElement>}*/
  const [dialog, dialogErr] = getElement("#rangeDialog");
  if (dialogErr !== null) {
    return dialogErr;
  }

  //1. button action
  button.addEventListener("click", function () {
    dialog.showModal();
  });

  //2. form action
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    const form = ev.target;
    range_obj.addRange(Number(form[0].value), Number(form[1].value));
    form[0].value = null;
    form[1].value = null;
  });

  //4. create new float64 array at close
  dialog.addEventListener("close", function () {
    console.log("Modal Closing...");
  });
  return null;
}
