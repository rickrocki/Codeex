// Metro 2778 · NOOP
module.exports = function(H) {
  // F2779
  function make2779(env) {
    return H.capture(function module2778(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ATTENTION_LEVEL_STORAGE_KEY = void 0;
      exports.DrawerAttentionContext = void 0;
      exports.NOOP = void 0;
      exports.NO_ATTENTION = void 0;
      exports.rowKeyOf = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = [];
      exports.NO_ATTENTION = value5;
      exports.NOOP = make18283(void 0);
      exports.rowKeyOf = make18284(void 0);
      exports.ATTENTION_LEVEL_STORAGE_KEY = "dsh.drawer.attentionCollapsed.v1";
      const get_default2 = value4.default;
      const get_createContext = get_default2.createContext;
      const value6 = {};
      const value7 = Reflect.apply(get_createContext, get_default2, [value6]);
      exports.DrawerAttentionContext = value7;
      return void 0;
    }, env);
  }

  // F18283 · NOOP
  function make18283(env) {
    return H.capture(function NOOP() {
      return void 0;
    }, env);
  }

  // F18284 · rowKeyOf
  function make18284(env) {
    return H.capture(function rowKeyOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(r4)) {
        r4 = "default";
      }
      r3 = arg2;
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r2 = r0.concat;
      r1 = ":";
      r0 = "";
      r0 = Reflect.apply(r2, r0, [r4, r1, r3]);
      return r0;
    }, env);
  }

  return make2779(void 0);
};
