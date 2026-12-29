// Metro 1908 · parseExtensionEntry
module.exports = function(H) {
  // F1909
  function make1909(env) {
    return H.capture(function module1908(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_parseExtensionEntry = make13505(scope);
      scope[4] = fn_parseExtensionEntry;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ENTRY_ICON_FILE = void 0;
      exports.ENTRY_NAME_LIMIT = void 0;
      exports.entryOfManifest = make13506(scope);
      exports.entryOfRecord = make13507(scope);
      exports.entrySlotRank = make13508(void 0);
      exports.isReservedEntryName = make13509(void 0);
      exports.parseExtensionEntry = fn_parseExtensionEntry;
      exports.ENTRY_NAME_LIMIT = 10;
      scope[0] = 10;
      exports.ENTRY_ICON_FILE = "icon.png";
      scope[1] = "icon.png";
      const value2 = ["first", "normal", "last"];
      scope[2] = value2;
      scope[3] = make13510(void 0);
      return void 0;
    }, env);
  }

  // F13505 · parseExtensionEntry
  function make13505(env) {
    return H.capture(function parseExtensionEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r3 = r6[3];
      if (!(typeof r3 === "function")) {
        r12 = "Trying to call a non-function";
        r3 = H.invalid(r12);
      }
      r4 = arg1;
      r1 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r2 = null;
        r1 = r4 !== r2;
      }
      if (r1) {
        r3 = globalThis;
        r5 = H.globalValue("Array");
        r3 = r5.isArray;
        r3 = Reflect.apply(r3, r5, [r4]);
        r1 = !r3;
      }
      if (!(r1)) {
        r1 = null;
        return r1;
      }
      r5 = r4.name;
      r3 = "";
      r8 = r3;
      if (!(!(typeof r5 === "string"))) {
        r7 = r4.name;
        r5 = r7.trim;
        r8 = Reflect.apply(r5, r7, []);
      }
      if (!(r8 === r3)) {
        r3 = r4.slot;
        r7 = "normal";
        r5 = r7;
        if (!(!(typeof r3 === "string"))) {
          r10 = r6[2];
          r9 = r10.includes;
          r3 = r4.slot;
          r3 = Reflect.apply(r9, r10, [r3]);
          r5 = r7;
          if (r3) {
            r5 = r4.slot;
          }
        }
        r3 = {name: null, slot: null, icon: null, device: null};
        r7 = r8.slice;
        r1 = r6[0];
        r0 = 0;
        r7 = Reflect.apply(r7, r8, [r0, r1]);
        r3.name = r7;
        r3.slot = r5;
        r7 = r4.icon;
        r1 = true;
        r5 = null;
        if (!(!(r7 === r1))) {
          r5 = r6[1];
        }
        r3.icon = r5;
        r6 = r4.device;
        r4 = "any";
        r5 = "require";
        if (!(!(r6 === r5))) {
          r4 = r5;
        }
        r3.device = r4;
        return r3;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F13506 · entryOfManifest
  function make13506(env) {
    return H.capture(function entryOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[3];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r4 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r4 = Reflect.apply(r4, r5, [r2]);
        r0 = !r4;
      }
      if (!(r0)) {
        r0 = null;
        return r0;
      }
      r3 = r3[4];
      r2 = r2.entry;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F13507 · entryOfRecord
  function make13507(env) {
    return H.capture(function entryOfRecord(arg1) {
      const value = env[4];
      return value(arg1);
    }, env);
  }

  // F13508 · entrySlotRank
  function make13508(env) {
    return H.capture(function entrySlotRank(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = "first";
      if (!(r1 === r2)) {
        r1 = "last";
        if (!(r1 === r2)) {
          r0 = 1;
          return r0;
        }
        r0 = 2;
        return r0;
      }
      r0 = 0;
      return r0;
    }, env);
  }

  // F13509 · isReservedEntryName
  function make13509(env) {
    return H.capture(function isReservedEntryName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r3 = arg1;
      r2 = r3.trim;
      r2 = Reflect.apply(r2, r3, []);
      r1[0] = r2;
      if (!(r2)) {
        r0 = true;
        return r0;
      }
      r3 = arg2;
      r2 = r3.some;
      r1 = make24414(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F13510 · isRecord
  function make13510(env) {
    return H.capture(function isRecord(arg1) {
    }, env);
  }

  // F24414
  function make24414(env) {
    return H.capture(function fn24414(arg1) {
      const get_trim = arg1.trim;
      const value = Reflect.apply(get_trim, arg1, []);
      const value2 = env[0];
      return value === value2;
    }, env);
  }

  return make1909(void 0);
};
