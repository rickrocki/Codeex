// Metro 2366 · relativeTimeLabel
module.exports = function(H) {
  // F2367
  function make2367(env) {
    return H.capture(function module2366(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_relativeTimeLabel = make16408(scope);
      scope[2] = fn_relativeTimeLabel;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.relativeTimeLabel = fn_relativeTimeLabel;
      exports.timeLabelRendererFor = make16409(scope);
      const global_WeakMap = H.globalValue("WeakMap");
      const value2 = Reflect.construct(global_WeakMap, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F16408 · relativeTimeLabel
  function make16408(env) {
    return H.capture(function relativeTimeLabel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arguments[2];
      r5 = void 0;
      if (!(!(r7 === r5))) {
        r6 = env;
        r8 = r6[0];
        r6 = r6[1];
        r6 = r6[0];
        r6 = Reflect.apply(r8, r5, [r6]);
        r7 = r6.t;
      }
      r11 = arg1;
      r8 = arg2;
      r6 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r8 = r8 - r11;
      r0 = 0;
      r10 = Reflect.apply(r9, r10, [r0, r8]);
      r0 = 60000;
      if (!(r10 < r0)) {
        r4 = 3600000;
        if (!(r10 < r4)) {
          r3 = 86400000;
          if (!(r10 < r3)) {
            r2 = 2592000000.0;
            if (!(r10 < r2)) {
              r1 = 31536000000.0;
              if (!(r10 < r1)) {
                r9 = {count: null};
                r11 = H.globalValue("Math");
                r8 = r11.floor;
                r1 = r10 / r1;
                r8 = Reflect.apply(r8, r11, [r1]);
                r9.count = r8;
                r8 = "sessions.time.years";
                r8 = Reflect.apply(r7, r5, [r8, r9]);
                return r8;
              }
              r9 = {count: null};
              r11 = H.globalValue("Math");
              r8 = r11.floor;
              r2 = r10 / r2;
              r8 = Reflect.apply(r8, r11, [r2]);
              r9.count = r8;
              r8 = "sessions.time.months";
              r8 = Reflect.apply(r7, r5, [r8, r9]);
              return r8;
            }
            r9 = {count: null};
            r11 = H.globalValue("Math");
            r8 = r11.floor;
            r3 = r10 / r3;
            r8 = Reflect.apply(r8, r11, [r3]);
            r9.count = r8;
            r8 = "sessions.time.days";
            r8 = Reflect.apply(r7, r5, [r8, r9]);
            return r8;
          }
          r9 = {count: null};
          r11 = H.globalValue("Math");
          r8 = r11.floor;
          r4 = r10 / r4;
          r8 = Reflect.apply(r8, r11, [r4]);
          r9.count = r8;
          r8 = "sessions.time.hours";
          r8 = Reflect.apply(r7, r5, [r8, r9]);
          return r8;
        }
        r8 = {count: null};
        r9 = H.globalValue("Math");
        r6 = r9.floor;
        r0 = r10 / r0;
        r6 = Reflect.apply(r6, r9, [r0]);
        r8.count = r6;
        r6 = "sessions.time.minutes";
        r6 = Reflect.apply(r7, r5, [r6, r8]);
        return r6;
      }
      r6 = "sessions.time.justNow";
      r6 = Reflect.apply(r7, r5, [r6]);
      return r6;
    }, env);
  }

  // F16409 · timeLabelRendererFor
  function make16409(env) {
    return H.capture(function timeLabelRendererFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(env);
      r4 = arg1;
      r1[0] = r4;
      r0 = env;
      r3 = r0[3];
      r0 = r3.get;
      r0 = Reflect.apply(r0, r3, [r4]);
      if (!(r0)) {
        r1 = make26945(r1);
        r2 = r3.set;
        r2 = Reflect.apply(r2, r3, [r4, r1]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F26945 · renderer
  function make26945(env) {
    return H.capture(function renderer(arg1) {
      const get_p = env.p;
      const value = get_p[2];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      const value3 = env[0];
      return value(arg1, value2, value3);
    }, env);
  }

  return make2367(void 0);
};
