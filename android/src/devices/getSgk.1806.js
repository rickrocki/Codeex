// Metro 1806 · getSgk
module.exports = function(H) {
  // F1807
  function make1807(env) {
    return H.capture(function module1806(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make12597(scope);
      scope[4] = make12599(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getSgk = make12596(scope);
      exports.setSgk = make12598(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      scope[2] = "com.dsh.mobile.sync.sgk";
      return void 0;
    }, env);
  }

  // F12596 · getSgk
  function make12596(env) {
    return H.capture(function getSgk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F12597 · _getSgk
  function make12597(env) {
    return H.capture(function _getSgk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23815(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F12598 · setSgk
  function make12598(env) {
    return H.capture(function setSgk(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F12599 · _setSgk
  function make12599(env) {
    return H.capture(function _setSgk() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make23816(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F23815
  function make23815(env) {
    return H.capture(function fn23815() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make32386(scope));
    }, env);
  }

  // F23816
  function make23816(env) {
    return H.capture(function fn23816(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32387(scope));
    }, env);
  }

  // F32386 · ?anon_0_
  function make32386(env) {
    return H.capture(function fn32386() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 398; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              if (r6 === r7) { block = 364; continue; }
            case 49:
              handler = 336;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 222; continue; }
              if (r5 === r6) { block = 203; continue; }
              if (r3 === r5) { block = 194; continue; }
              if (r3 === r4) { block = 171; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r12 = r6[0];
              if (r12) { block = 116; continue; }
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 116:
              handler = 336;
              r12 = r6[0];
              r13 = r12.password;
              r12 = r13.trim;
              r12 = Reflect.apply(r12, r13, []);
              r6[1] = r12;
              r12 = r6[1];
              if (r12) { block = 148; continue; }
              r12 = null;
            case 148:
              handler = 336;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 171:
              handler = 336;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 194:
              handler = 336;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 203:
              handler = 336;
              r1[2] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 222:
              handler = 336;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 308; continue; }
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r6[1] = r9;
              r1[2] = r5;
              r13 = r10[1];
              r12 = r13.getGenericPassword;
              r6 = {service: null};
              r14 = r10[2];
              r6.service = r14;
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 308:
              handler = 336;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 327:
              handler = 336;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 336:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 355; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 355:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 364:
              handler = -1;
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 384; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 384:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 396:
              handler = -1;
              throw r0;
            case 398:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32387 · ?anon_0_
  function make32387(env) {
    return H.capture(function fn32387(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 297; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 260; continue; }
              handler = 249;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 249;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 249;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 249;
              r5 = 1;
              if (r3 === r5) { block = 240; continue; }
              if (r3 === r4) { block = 221; continue; }
              r7 = env.p;
              r9 = r1[0];
              r11 = r7[1];
              r10 = r11.setGenericPassword;
              r8 = r9.trim;
              r9 = Reflect.apply(r8, r9, []);
              r8 = {service: null, accessible: null};
              r7 = r7[2];
              r8.service = r7;
              r7 = r11.ACCESSIBLE;
              r7 = r7.WHEN_UNLOCKED_THIS_DEVICE_ONLY;
              r8.accessible = r7;
              r7 = "sgk";
              r7 = Reflect.apply(r10, r11, [r7, r9, r8]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 221:
              handler = 249;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 240:
              handler = 249;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 249:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 260:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 283; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 283:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 295:
              handler = -1;
              throw r0;
            case 297:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make1807(void 0);
};
