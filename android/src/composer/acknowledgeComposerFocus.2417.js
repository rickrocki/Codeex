// Metro 2417 · acknowledgeComposerFocus
module.exports = function(H) {
  // F2418
  function make2418(env) {
    return H.capture(function module2417(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.acknowledgeComposerFocus = make16702(scope);
      exports.composerFocusSnapshot = make16700(scope);
      exports.requestComposerFocus = make16699(scope);
      exports.subscribeComposerFocus = make16701(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      scope[2] = 0;
      return void 0;
    }, env);
  }

  // F16699 · requestComposerFocus
  function make16699(env) {
    return H.capture(function requestComposerFocus(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              if (r2) { block = 10; continue; }
              r0 = void 0;
              return r0;
            case 10:
              handler = -1;
              r0 = env;
              r5 = arg2;
              r4 = r0[0];
              r3 = r4.set;
              r1 = {revision: null, selection: null};
              r6 = r0[2];
              r6 = H.inc(r6);
              r0[2] = r6;
              r1.revision = r6;
              r1.selection = r5;
              r1 = Reflect.apply(r3, r4, [r2, r1]);
              r1 = r0[1];
              r0 = r1.get;
              r0 = Reflect.apply(r0, r1, [r2]);
              r1 = null;
              if (!(r0 == r1)) { block = 80; continue; }
              r0 = [];
            case 80:
              handler = -1;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 88:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 115; continue; }
              handler = 108;
              r3 = Reflect.apply(r3, r0, []);
              block = 88; continue;
            case 108:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 115:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F16700 · composerFocusSnapshot
  function make16700(env) {
    return H.capture(function composerFocusSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F16701 · subscribeComposerFocus
  function make16701(env) {
    return H.capture(function subscribeComposerFocus(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r6 = arg1;
      r0[0] = r6;
      r3 = arg2;
      r0[1] = r3;
      r1 = env;
      r5 = r1[1];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      r0[2] = r1;
      r2 = r1;
      if (!(r2)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r4 = void 0;
        r9 = r4;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r4;
        r0[2] = r1;
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r1]);
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make27222(r0);
      return r0;
    }, env);
  }

  // F16702 · acknowledgeComposerFocus
  function make16702(env) {
    return H.capture(function acknowledgeComposerFocus(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = env;
      r3 = r2[0];
      r2 = r3.get;
      r2 = Reflect.apply(r2, r3, [r4]);
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r5 = void 0;
      if (!(r1)) {
        r5 = r2.revision;
      }
      r2 = arg2;
      if (!(!(r5 === r2))) {
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r0;
    }, env);
  }

  // F27222
  function make27222(env) {
    return H.capture(function fn27222() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = r2[2];
      r5 = r3.delete;
      r4 = r2[1];
      r4 = Reflect.apply(r5, r3, [r4]);
      r3 = r3.size;
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = env.p;
        r4 = r3[1];
        r3 = r4.delete;
        r2 = r2[0];
        r2 = Reflect.apply(r3, r4, [r2]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2418(void 0);
};
