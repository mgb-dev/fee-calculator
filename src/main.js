import { fatal, getElement } from "./lib/common.js";
import setupEventListeners from "./event-listeners.js";
import Range from "./range.js";
import StrDB from "./str_db.js";

// Type Definition
/** @import {Result} from './lib/common.js' */

function main() {
  /** @type {Result}*/
  let err = null;

  const [range_obj, rangeErr] = (function () {
    const db = new StrDB(window.localStorage);
    const [table, tableErr] = getElement("#priceRangeTable");
    if (tableErr !== null) {
      return [null, tableErr];
    }
    const [range, rErr] = new Range(table, db);
    if (rErr !== null) {
      return [null, rErr];
    }

    return [range, null];
  })();
  if (rangeErr !== null) {
    fatal(rangeErr);
    return;
  }

  // TODO: setup Teseract
  err = setupEventListeners({ range_obj });
  if (err !== null) {
    fatal(err);
    return;
  }
}

document.addEventListener("DOMContentLoaded", main);
