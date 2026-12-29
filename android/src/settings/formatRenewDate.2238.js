// Metro 2238 · formatRenewDate
module.exports = function(H) {
  // F2239
  function make2239(env) {
    return H.capture(function module2238(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.formatRenewDate = make15773(void 0);
      return void 0;
    }, env);
  }

  // F15773 · formatRenewDate
  function make15773(env) {
    return H.capture(function formatRenewDate(arg1) {
      const global_Date = H.globalValue("Date");
      const value = Reflect.construct(global_Date, [arg1]);
      const value2 = H.isObject(value) ? value : void 0;
      const get_getFullYear = value2.getFullYear;
      const value3 = Reflect.apply(get_getFullYear, value2, []);
      const get_getMonth = value2.getMonth;
      const value4 = Reflect.apply(get_getMonth, value2, []);
      const value5 = value4 + 1;
      const global_String = H.globalValue("String");
      const value6 = global_String(value5);
      const get_padStart = value6.padStart;
      const value7 = Reflect.apply(get_padStart, value6, [2, "0"]);
      const get_getDate = value2.getDate;
      const value8 = Reflect.apply(get_getDate, value2, []);
      const global_String2 = H.globalValue("String");
      const value9 = global_String2(value8);
      const get_padStart2 = value9.padStart;
      const value10 = Reflect.apply(get_padStart2, value9, [2, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value3, "-", value7, "-", value10]);
    }, env);
  }

  return make2239(void 0);
};
