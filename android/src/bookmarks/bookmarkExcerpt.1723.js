// Metro 1723 · bookmarkExcerpt
module.exports = function(H) {
  // F1724
  function make1724(env) {
    return H.capture(function module1723(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BOOKMARK_EXCERPT_CHARS = void 0;
      exports.bookmarkExcerpt = make11899(scope);
      exports.bookmarkIdOf = make11900(void 0);
      exports.bookmarkStamp = make11901(void 0);
      exports.BOOKMARK_EXCERPT_CHARS = 300;
      scope[0] = 300;
      return void 0;
    }, env);
  }

  // F11899 · bookmarkExcerpt
  function make11899(env) {
    return H.capture(function bookmarkExcerpt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r4 = r5.replace;
      r3 = " ";
      r2 = new RegExp("\\s+", "g");
      r3 = Reflect.apply(r4, r5, [r2, r3]);
      r2 = r3.trim;
      r4 = Reflect.apply(r2, r3, []);
      r3 = r4.length;
      r2 = env;
      r1 = r2[0];
      r2 = r4;
      if (!(!(r3 > r1))) {
        r3 = r4.slice;
        r0 = 0;
        r6 = Reflect.apply(r3, r4, [r0, r1]);
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = "…";
        r3 = "";
        r2 = Reflect.apply(r5, r3, [r6, r4]);
      }
      return r2;
    }, env);
  }

  // F11900 · bookmarkIdOf
  function make11900(env) {
    return H.capture(function bookmarkIdOf(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg3;
      r0 = arg4;
      if (!(!(typeof r0 === "number"))) {
        r5 = r0;
      }
      r10 = arg1;
      r8 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r11 = "";
      r9 = r1;
      r7 = r1;
      r6 = r5;
      r0 = Reflect.apply(r2, r11, [r10, r9, r8, r7, r6]);
      return r0;
    }, env);
  }

  // F11901 · bookmarkStamp
  function make11901(env) {
    return H.capture(function bookmarkStamp(arg1) {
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
      const get_getHours = value2.getHours;
      const value11 = Reflect.apply(get_getHours, value2, []);
      const global_String3 = H.globalValue("String");
      const value12 = global_String3(value11);
      const get_padStart3 = value12.padStart;
      const value13 = Reflect.apply(get_padStart3, value12, [2, "0"]);
      const get_getMinutes = value2.getMinutes;
      const value14 = Reflect.apply(get_getMinutes, value2, []);
      const global_String4 = H.globalValue("String");
      const value15 = global_String4(value14);
      const get_padStart4 = value15.padStart;
      const value16 = Reflect.apply(get_padStart4, value15, [2, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value3, "-", value7, "-", value10, " ", value13, ":", value16]);
    }, env);
  }

  return make1724(void 0);
};
