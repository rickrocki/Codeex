// Metro 1308 · getHostComponent
module.exports = function(H) {
  // F1309
  function make1309(env) {
    return H.capture(function module1308(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make9958(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getHostComponent = make9959(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      return void 0;
    }, env);
  }

  // F9958 · wrapValidAttributes
  function make9958(env) {
    return H.capture(function wrapValidAttributes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r1 = globalThis;
              r2 = H.globalValue("Object");
              r1 = r2.keys;
              r1 = Reflect.apply(r1, r2, [r0]);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 29:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r1) { block = 80; continue; }
              handler = 73;
              r4 = {diff: null, process: null};
              r6 = make22386(r1);
              r4.diff = r6;
              r6 = make22387(r1);
              r4.process = r6;
              r0[r5] = r4;
              block = 29; continue;
            case 73:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 80:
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

  // F9959 · getHostComponent
  function make9959(env) {
    return H.capture(function getHostComponent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = H.scope(env);
      r4 = arg2;
      r2[0] = r4;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[1];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r1 = null;
      if (!(r5 == r1)) {
        r5 = arg1;
        r3 = r3[1];
        r4 = Reflect.apply(r4, r0, [r3]);
        r3 = r4.get;
        r2 = make22388(r2);
        r2 = Reflect.apply(r3, r4, [r5, r2]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r7 = "NativeComponentRegistry is not available on android!";
      r8 = r3;
      r2 = Reflect.construct(r4, [r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F22386 · diff
  function make22386(env) {
    return H.capture(function diff(arg1, arg2) {
      return arg1 !== arg2;
    }, env);
  }

  // F22387 · process
  function make22387(env) {
    return H.capture(function process(arg1) {
      return arg1;
    }, env);
  }

  // F22388
  function make22388(env) {
    return H.capture(function fn22388() {
      const value = env[0];
      const value2 = value();
      const get_p = env.p;
      const value3 = get_p[2];
      const get_validAttributes = value2.validAttributes;
      value3(get_validAttributes);
      value2.validAttributes = get_validAttributes;
      return value2;
    }, env);
  }

  return make1309(void 0);
};
