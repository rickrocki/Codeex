// Metro 1643 · useIsScreenReaderEnabled
module.exports = function(H) {
  // F1644
  function make1644(env) {
    return H.capture(function module1643(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useIsScreenReaderEnabled = make11620(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[1] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[2] = imported4;
      return void 0;
    }, env);
  }

  // F11620 · useIsScreenReaderEnabled
  function make11620(env) {
    return H.capture(function useIsScreenReaderEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r3 = env;
      r5 = r3[1];
      r3 = r5.useState;
      r0 = false;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r0]);
      r4 = r3;
      r6 = H.begin(r4);
      r3 = r4;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r3 = r6;
      r0 = r3 === r1;
      r3 = void 0;
      if (!(r0)) {
        r3 = r7;
      }
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r6); if (step) { r4 = step.value; } else { r6 = r4 = void 0; };
        r8 = r6;
        r2 = r8 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r4;
          r0 = r2;
        }
      }
      r4 = H.scope(env);
      r4[0] = r7;
      if (!(r0)) {
        H.close(r6, false);
      }
      r6 = r5.useEffect;
      r5 = [];
      r4 = make23227(r4);
      r4 = Reflect.apply(r6, r1, [r4, r5]);
      return r3;
    }, env);
  }

  // F23227
  function make23227(env) {
    return H.capture(function fn23227() {
      const scope = H.scope(env);
      const scope2 = H.scope(env);
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = make36709(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      const fn_checkStatus = make36710(scope2);
      fn_checkStatus();
      const value4 = get_p[2];
      const get_AccessibilityInfo = value4.AccessibilityInfo;
      const get_addEventListener = get_AccessibilityInfo.addEventListener;
      const value5 = make32027(env);
      const value6 = Reflect.apply(get_addEventListener, get_AccessibilityInfo, ["screenReaderChanged", value5]);
      scope[0] = value6;
      return make32028(scope);
    }, env);
  }

  // F32027
  function make32027(env) {
    return H.capture(function fn32027(arg1) {
      const value = env[0];
      value(arg1);
      return void 0;
    }, env);
  }

  // F32028
  function make32028(env) {
    return H.capture(function fn32028() {
      const value = env[0];
      const get_remove = value.remove;
      Reflect.apply(get_remove, value, []);
      return void 0;
    }, env);
  }

  // F36709
  function make36709(env) {
    return H.capture(function fn36709() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38308(scope));
    }, env);
  }

  // F36710 · checkStatus
  function make36710(env) {
    return H.capture(function checkStatus() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F38308 · ?anon_0_
  function make38308(env) {
    return H.capture(function fn38308() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 348; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = r10.p.p;
              if (r12 === r7) { block = 314; continue; }
            case 53:
              handler = 279;
              r2 = r4;
              r1[5] = r4;
              r12 = r1[4];
              if (r11 === r12) { block = 174; continue; }
              if (r5 === r12) { block = 147; continue; }
              if (r3 === r5) { block = 138; continue; }
              if (r3 === r4) { block = 115; continue; }
              r12 = r1[0];
              r13 = r1[1];
              r12[0] = r0;
              r13 = r13.p;
              r13 = r13[0];
              r12 = r12[0];
              r12 = Reflect.apply(r13, r9, [r12]);
              r1[3] = r11;
              block = 155; continue;
            case 115:
              handler = 279;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 138:
              handler = 279;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 147:
              handler = 279;
              r6 = r1[2];
              r1[3] = r11;
            case 155:
              handler = 279;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 174:
              handler = 279;
              if (r3 === r5) { block = 270; continue; }
              if (r3 === r4) { block = 251; continue; }
              r1[1] = r10;
              r12 = H.scope(null);
              r1[0] = r12;
              r12[0] = r9;
              r1[3] = r5;
              r12 = r8[2];
              r13 = r12.AccessibilityInfo;
              r12 = r13.isScreenReaderEnabled;
              r13 = Reflect.apply(r12, r13, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 251:
              handler = 279;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 270:
              handler = 279;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 279:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 305; continue; }
              r1[4] = r5;
              block = 53; continue;
            case 305:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 314:
              handler = -1;
              if (r3 === r5) { block = 346; continue; }
              if (r3 === r4) { block = 334; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 334:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 346:
              handler = -1;
              throw r0;
            case 348:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1644(void 0);
};
