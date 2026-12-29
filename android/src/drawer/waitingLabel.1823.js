// Metro 1823 · waitingLabel
module.exports = function(H) {
  // F1824
  function make1824(env) {
    return H.capture(function module1823(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.sourceDrawerText = void 0;
      exports.waitingLabel = make12684(scope);
      const fn_sourceDrawerText = make12685(scope);
      scope[2] = fn_sourceDrawerText;
      exports.sourceDrawerText = fn_sourceDrawerText;
      return void 0;
    }, env);
  }

  // F12684 · waitingLabel
  function make12684(env) {
    return H.capture(function waitingLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[1];
      r3 = void 0;
      if (!(!(r6 === r3))) {
        r5 = env;
        r6 = r5[2];
      }
      r7 = arg1;
      r5 = globalThis;
      r9 = H.globalValue("Number");
      r8 = r9.isFinite;
      r8 = Reflect.apply(r8, r9, [r7]);
      r0 = 0;
      r9 = 0;
      if (r8) {
        r4 = r7 > r0;
        r9 = 0;
        if (r4) {
          r9 = r7;
        }
      }
      r0 = 60000;
      if (!(r9 < r0)) {
        r2 = 3600000;
        if (!(r9 < r2)) {
          r1 = 86400000;
          if (!(r9 < r1)) {
            r8 = {count: null};
            r10 = H.globalValue("Math");
            r7 = r10.floor;
            r1 = r9 / r1;
            r7 = Reflect.apply(r7, r10, [r1]);
            r8.count = r7;
            r7 = "drawer.attention.waited.days";
            r7 = Reflect.apply(r6, r3, [r7, r8]);
            return r7;
          }
          r8 = {count: null};
          r10 = H.globalValue("Math");
          r7 = r10.floor;
          r2 = r9 / r2;
          r7 = Reflect.apply(r7, r10, [r2]);
          r8.count = r7;
          r7 = "drawer.attention.waited.hours";
          r7 = Reflect.apply(r6, r3, [r7, r8]);
          return r7;
        }
        r7 = {count: null};
        r8 = H.globalValue("Math");
        r5 = r8.floor;
        r0 = r9 / r0;
        r5 = Reflect.apply(r5, r8, [r0]);
        r7.count = r5;
        r5 = "drawer.attention.waited.minutes";
        r5 = Reflect.apply(r6, r3, [r5, r7]);
        return r5;
      }
      r5 = "drawer.attention.waited.lessThanMinute";
      r5 = Reflect.apply(r6, r3, [r5]);
      return r5;
    }, env);
  }

  // F12685 · sourceDrawerText
  function make12685(env) {
    return H.capture(function sourceDrawerText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make1824(void 0);
};
