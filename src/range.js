import StrDB from "./str_db.js";
/** @import {Result, TResult} from './lib/common.js' */
/**  @import {IStorage} from './str_db.js'*/

/** @typedef {Float64Array} RangeArray*/
/** @typedef {HTMLTableElement} RangeTable*/
/** @typedef {StrDB} RangeStore*/

/** @typedef Range
 * @property {(max_price: number, fee: number)=> Result} addRange*/

const INITIAL_ARRAY_LENGTH = 3;
const INITIAL_ARRAY_OFFSET = 2;
const INITIAL_TABLE_ROWS_LENGTH = 2;
const FIRST_DATA_ROW = 1;
const RECORD_NAME = "feecalc";
const ENCODING_TYPE = StrDB.FLOAT64;
const RANGE_ITEM_CLASS = "range-item";
const REMOVE_ITEM_CLASS = "remove-item";

class RangeError extends Error {
  constructor(message) {
    super(message);
    this.name = "RangeObjectError";
  }
}

export default class Range {
  /** @type {RangeArray}*/
  #__array = null;
  /** @type {RangeTable}*/
  #__table = null;
  /** @type {RangeStore}*/
  #__store = null;
  /** @type {Array<Number>}*/
  #__tmp_array = null;

  /** @param {RangeStore} store
   * @param {RangeTable} table
   * @returns {TResult<Range>}*/
  constructor(table, store) {
    let err = null;
    if (!table) {
      return [null, new RangeError("param 'table' should not be empty")];
    }
    if (!(table instanceof HTMLTableElement)) {
      return [
        null,
        new RangeError("param 'table' should be of type 'HTMLTableElement'"),
      ];
    }
    if (!store) {
      return [null, new RangeError("param 'store' should not be empty")];
    }

    //TODO: test if instanceof StrDB
    // if (!(store instanceof object)) {
    //   return [
    //     null,
    //     new RangeError("param 'store' should be of type 'Storage'"),
    //   ];
    // }

    this.#__table = table;
    this.#__store = store;
    //THIS is making me doubt the GO error approach
    if (this.#__store.has(RECORD_NAME)) {
      const [rec, gErr] = this.#__store.getRecord(RECORD_NAME);
      if (gErr !== null) {
        return [null, gErr];
      }
      this.#__array = rec;
    }
    return [this, err];
  }

  /** @param {HTMLTableRowElement} row_ref
   * @param {HTMLTableElement} table_ref */
  #createDeleteBtn(row_ref, table_ref) {
    const delBtn = document.createElement("button");
    delBtn.innerText = "X";
    delBtn.classList.add(REMOVE_ITEM_CLASS);
    delBtn.addEventListener("click", function () {
      table_ref.deleteRow(row_ref.rowIndex);
    });
    return delBtn;
  }

  /** @param {HTMLCollectionOf<HTMLTableRowElement>} rows
   *  * @param {Number} max_value
   *  @returns {Number}*/
  #getNewRowIndex(rows, max_value) {
    let result = -1;
    const INITIAL_ROW_LEN = 2;
    const len = rows.length;
    if (len === INITIAL_ROW_LEN) {
      return result;
    }
    const MAX_CELL_IDX = 0;
    const last_max = Number(rows[len - 1].cells[MAX_CELL_IDX].textContent);

    if (max_value < last_max) {
      for (let i = INITIAL_ROW_LEN; i < len; i++) {
        const curr_max_value = Number(rows[i].cells[MAX_CELL_IDX].textContent);
        if (max_value < curr_max_value) {
          result = i;
          break;
        }
      }
    }

    return result;
  }

  #addTableRow(max_price, fee) {
    const table = this.#__table;
    const rows = table.rows;
    const new_row_index = this.#getNewRowIndex(rows, max_price);

    const new_row = table.insertRow(new_row_index);
    new_row.classList.add(RANGE_ITEM_CLASS);
    const max_cell = new_row.insertCell();
    const fee_cell = new_row.insertCell();
    const del_cell = new_row.insertCell();
    max_cell.textContent = String(max_price);
    fee_cell.textContent = String(fee);
    del_cell.appendChild(this.#createDeleteBtn(new_row, table));
  }

  /** @param {number} max_price
   * @param {number} fee */
  #addRangeToArray(max_price, fee) {
    if (this.#__tmp_array === null) {
      this.#__tmp_array = [INITIAL_ARRAY_OFFSET, max_price, fee];
      return;
    }

    const arr = this.#__tmp_array;
    const old_offset = arr[0];
    let max_idx = null;
    for (let i = 1; i < old_offset; i++) {
      if (max_price > arr[i]) {
        max_idx = arr[i] + 1;
        break;
      }
      if (max_price < arr) {
        max_idx = arr[i];
        break;
      }
    }
    const fee_idx = max_idx + old_offset;
    arr.splice(max_idx, 0, max_price);
    arr.splice(fee_idx, 0, fee);
    arr[0] = old_offset + 1;

    return;
  }

  /** @method addRange
   * @param {Number} max_price
   * @param {Number} fee
   * @returns {Result}*/
  addRange(max_price, fee) {
    //TODO add field checks
    // 1. add to table
    this.#addTableRow(max_price, fee);
    // 2. add to array
    this.#addRangeToArray(max_price, fee);
    return null;
  }

  /** @method save*/
}
