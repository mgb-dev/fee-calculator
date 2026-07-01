/* ======== *
 * StringDB *
 * ======== */

/*
 * This utility class is an effort not to waste so many bytes using local storage.
 * `LocalStorage` stores data as strings
 * Instead of using the `JSON` object's methods: parse and stringify,
 * which converts every value to/from JSON strings (JavaScript's UTF-16be)
 * We use `ArrayBuffers` to encode data (strings or numbers), using its binary representation
 * This let us use the "space" more effectively, let me explain:
 *    JavaScript `Number` (IEEE 754) is 64 bits long
 *    JavaScript `String` (UTF-16be) is 16 bits long
 * Therefore: we can chop a number into 4 parts,
 * read those as UTF-16be numbers and interpret them as characters
 * and the resulting characters are the ones stored into `LocalStorage`
 * Numeric Example:
 * Number        =                       4_000_000
 *                |----code-unit----|
 *                |--byte--|
 * IEEE 754 (BE) = 00000000 00000000 00000000 00000000 10000000 10000100 01001110 01000001
 * UTF-16 (BE)   =        NULL              NULL               肄                乁
 *
 * Hexadecimal   =        \x00              \x00             \x8084            \x4E41
 *
 * Result        =                      \xx00\x00肄乁
 * char count    =   4
 *
 * Alphanumeric Example:
 * Text UTF-8    =             Hello, World!
 * char count    =  13
 *                |----code-unit----|
 *                |--byte--|                           | UTF-16 (BE)
 * Binary        = 01001000 01100101 01101100 01101100 | 䡥 汬
 *                 01101111 00101100 00100000 01010111 | 漬 ⁗
 *                 01101111 01110010 01101100 01100100 | 潲 汤
 *                 00100001 00000000                   | ℀
 *                         |--------|
 *                          padding
 *
 * Result        =           䡥汬漬⁗潲汤℀
 * char count    =  7
 *
 * */

/**
 * @interface
 * @typedef IStorage
 * @type {object}
 * @property {(name: string, value: string)=> void} setItem
 * @property {(name: string) => string | null} getItem
 * @property {(name: string) => undefined} removeItem
 */

/**
 * @typedef RecordType
 * @type {string | Uint8Array | Uint16Array | Float64Array}
 */
/** @class StrDB*/
export default class StrDB {
  //Private properties definition
  #namespace_prefix = "STRDB";
  #name_field_separator = ":";
  /** @type {object}*/
  #storage;
  /** @type {Map<string, string>}*/
  #record_map;
  /** @type {TextEncoder}*/
  #encoder;
  /** @type {TextDecoder}*/
  #decoder;

  static STRING = "string";
  static UINT8 = "uint8";
  static UINT16 = "uint16";
  static FLOAT64 = "float64";

  /**
   * @param {IStorage} storage */
  constructor(storage) {
    this.#storage = storage;
    /** internal map to easily keep track of stored items
     * @type {Map<string, string>}*/
    this.#record_map = new Map();

    // retrieve already saved items
    if (storage.length > 0) {
      const storage_keys = Object.keys(storage);
      for (const key of storage_keys) {
        if (key.startsWith(this.#namespace_prefix)) {
          const [_, name, encoding] = key.split(this.#name_field_separator);
          this.#record_map.set(name, encoding); //populate map with already saved items
        }
      }
    }
  }

  // Internal Helper Methods

  /** adds `prefix` and `encoding` to `name` to be stored and avoid collitions
   *  @param {string} name
   *  @param {string} encoding
   *  @returns {string}*/
  #formatRecordName(name, encoding) {
    return `${this.#namespace_prefix}${this.#name_field_separator}${name}${this.#name_field_separator}${encoding}`;
  }

  /** singleton tuple of `TextEncoder` & `TextDecoder`
   * @returns {[TextEncoder, TextDecoder]}*/
  #getXCoders() {
    if (!this.#encoder || !this.#decoder) {
      this.#encoder = new TextEncoder();
      this.#decoder = new TextDecoder("utf-16be"); // JavaScript's string encoding
    }
    return [this.#encoder, this.#decoder];
  }

  /** Runtime check for value type
   * @param {any} value
   * @returns {boolean}*/
  #isAllowedType(value) {
    //TODO improve extensibility of types
    return (
      typeof value === this.STRING ||
      value instanceof Uint8Array ||
      value instanceof Uint16Array ||
      value instanceof Float64Array
    );
  }

  /**
   * @param {any} value
   * @returns {boolean}*/
  #isEmpty(value) {
    return !value.length;
  }

  /**@param {Float64Array} arr_ref
   * @returns {string} */
  #fromFloat64(arr_ref) {
    const u16 = new Uint16Array(arr_ref.buffer);
    return String.fromCodePoint(...u16);
  }

  /**@param {string} str_value
   * @returns {Float64Array}*/
  #toFloat64(str_value) {
    //                    1 UTF-16 code unit | char = 2 bytes
    const buffer_ref = new ArrayBuffer(str_value.length * 2);
    const dv = new DataView(buffer_ref);

    for (let i = 0; i < str_value.length; i++) {
      const char_code = str_value.charCodeAt(i);
      // i = byte offset,
      // char_code = 2 bytes
      dv.setUint16(i * 2, char_code, true);
    }

    return new Float64Array(buffer_ref);
  }

  /**@param {string} str_value
   * @returns {Uint16Array}*/
  #toUInt16(str_value) {
    const buffer_ref = new Uint16Array(str_value.length * 2);
    const dv = new DataView(buffer_ref.buffer);

    for (let i = 0; i < str_value.length; i++) {
      const char_code = str_value.charCodeAt(i);
      // i = byte offset,
      // char_code = 2 bytes
      dv.setUint16(i * 2, char_code, true);
    }

    return new buffer_ref();
  }

  /** @param {string} str_value
   *  @returns {string} */
  #fromString(str_value) {
    const [enc, dec] = this.#getXCoders();
    const byte_lenght = str_value.length + (str_value.length % 2); // if length is odd, make it even
    const u8 = new Uint8Array(byte_lenght);
    enc.encodeInto(str_value, u8); // encodes string as UTF-8 into buffer
    return dec.decode(u8);
  }

  /** @param {string} str_value
   * @returns {string} */
  #toString(str_value) {
    const u8 = new Uint8Array(str_value.length * 2);
    const dv = new DataView(u8.buffer);

    for (let i = 0; i < str_value.length; i++) {
      dv.setUint16(i * 2, str_value.charCodeAt(i));
    }

    return String.fromCharCode.apply(null, u8);
  }

  /* -------------- *
   | Public Methods |
   * -------------- */

  /** returns `boolean` depending on the presence of a given record with `name`
   * @param {string} name
   * @returns {boolean}*/
  has(name) {
    return this.#record_map.has(name);
  }

  /** returns a `ArrayBuffer` associated with `name` or `Error` if it doesn't exist
   * @param {string} name
   * @returns {[RecordType, null] | [null, Error]} */
  getRecord(name) {
    if (this.#isEmpty(name)) {
      return [null, new Error("GetRecord Error: `name` must not be empty")];
    }
    const encoding = this.#record_map.get(name);
    if (this.#isEmpty(encoding)) {
      return [
        null,
        new ReferenceError("GetRecord Error: solicited record doesn't exist"),
      ];
    }

    let result = null;
    let err = null;

    const record_name = this.#formatRecordName(name, encoding);
    const stored_record = this.#storage.getItem(record_name);
    switch (encoding) {
      case StrDB.STRING:
        result = this.#toString(stored_record);
        break;
      case StrDB.FLOAT64:
        result = this.#toFloat64(stored_record);
        break;
      default:
        err = new Error("GetRecord Error: incorrect encoding type");
        break;
    }
    return [result, err];
  }

  /** saves the record to the `DB` and stores it given a `encoding type`
   * @param {string} name
   * @param {RecordType} value
   * @param {RecordEncondig} encoding
   * @returns {Error | null}*/
  saveRecord(name, value, encoding) {
    if (typeof name !== "string") {
      return new Error("saveRecord Error: `name` should be of type `string`");
    }
    if (!this.#isAllowedType(value)) {
      return new Error("saveRecord Error: incorrect `value` type");
    }
    if (this.#isEmpty(value)) {
      return new Error("saveRecord Error: `value` should not be empty");
    }

    /** @type {string}*/
    let record_value;
    let err = null;
    const record_name = this.#formatRecordName(name, encoding);
    this.#record_map.set(name, encoding);

    switch (encoding) {
      case this.STRING:
        record_value = this.#fromString(value);
        break;
      case this.FLOAT64:
        record_value = this.#fromFloat64(value);
        break;
      default:
        err = new Error("saveRecord Error: incorrect encoding type");
        break;
    }

    if (err === null) {
      try {
        this.#storage.setItem(record_name, record_value);
      } catch (error) {
        err = error;
      }
    }

    return err;
  }

  /** removes record from storage. returns null if successful or Error if fail
   * @param {string} name
   * @returns {Error | null}*/
  removeRecord(name) {
    if (this.#isEmpty(name)) {
      return new Error("RemoveRecord Error: `name` must not be empty");
    }
    if (!this.#record_map.has(name)) {
      return new ReferenceError(
        "RemoveRecord Error: solicited record doesn't exist",
      );
    }
    this.#record_map.delete(name);
    this.#storage.removeItem(name);

    return null;
  }
}
