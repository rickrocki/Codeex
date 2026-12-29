// Metro 2147 · createMessageCheckpoint
module.exports = function(H) {
  // F2148
  function make2148(env) {
    return H.capture(function module2147(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_CHAT_CHECKPOINT_MS = void 0;
      exports.createMessageCheckpoint = make15113(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.LOCAL_CHAT_CHECKPOINT_MS = 500;
      scope[3] = 500;
      return void 0;
    }, env);
  }

  // F15113 · createMessageCheckpoint
  function make15113(env) {
    return H.capture(function createMessageCheckpoint(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[7] = make25686(scope);
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value = Reflect.apply(get_resolve, global_Promise, []);
      scope[3] = value;
      scope[4] = null;
      scope[5] = false;
      const value2 = {schedule: null, finish: null};
      value2.schedule = make25687(scope);
      value2.finish = make25688(scope);
      return value2;
    }, env);
  }

  // F25686 · enqueue
  function make25686(env) {
    return H.capture(function enqueue(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_then = value.then;
      const get_p = env.p;
      const value2 = get_p[2];
      const get_default = value2.default;
      const value3 = make33322(scope);
      const value4 = get_default(value3);
      const value5 = Reflect.apply(get_then, value, [value4]);
      env[3] = value5;
      return value5;
    }, env);
  }

  // F25687 · schedule
  function make25687(env) {
    return H.capture(function schedule() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = r3[5];
      if (!(r0)) {
        r2 = r3[4];
        if (!(r2)) {
          r2 = globalThis;
          r4 = H.globalValue("setTimeout");
          r2 = env.p;
          r1 = r2[3];
          r0 = void 0;
          r2 = make33323(r3);
          r2 = Reflect.apply(r4, r0, [r2, r1]);
          r3[4] = r2;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25688 · finish
  function make25688(env) {
    return H.capture(function finish(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make33324(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F33322
  function make33322(env) {
    return H.capture(function fn33322() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37202(scope));
    }, env);
  }

  // F33323
  function make33323(env) {
    return H.capture(function fn33323() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = null;
      r2[4] = r0;
      r0 = r2[5];
      if (!(r0)) {
        r3 = {};
        r1 = r2[1];
        r0 = void 0;
        r6 = Reflect.apply(r1, r0, []);
        r7 = r3;
        r1 = H.spread(r7, r6);
        r1 = H.scope(env);
        r1[0] = r3;
        r4 = r2[3];
        r3 = r4.then;
        r5 = env.p;
        r5 = r5[2];
        r5 = r5.default;
        r1 = make33322(r1);
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = Reflect.apply(r3, r4, [r1]);
        r2[3] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33324
  function make33324(env) {
    return H.capture(function fn33324() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make37203(scope));
    }, env);
  }

  // F37202 · ?anon_0_
  function make37202(env) {
    return H.capture(function fn37202() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 386; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p;
              if (r12 === r7) { block = 352; continue; }
            case 53:
              handler = 317;
              r2 = r4;
              r1[4] = r4;
              r12 = r1[1];
              if (r11 === r12) { block = 172; continue; }
              if (r5 === r12) { block = 130; continue; }
              if (r3 === r5) { block = 121; continue; }
              if (r3 === r4) { block = 98; continue; }
              r12 = r1[0];
              r12 = r12.p;
              r12[6] = r10;
              r1[3] = r11;
              block = 153; continue;
            case 98:
              handler = 317;
              r1[3] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 121:
              handler = 317;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 130:
              handler = 317;
              r12 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r11;
              r12 = r12.p;
              r12[6] = r13;
            case 153:
              handler = 317;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 172:
              handler = 317;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r1[0] = r9;
              r12 = r8[2];
              r12 = Reflect.apply(r12, r10, []);
              if (r12) { block = 217; continue; }
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 217:
              handler = 317;
              r1[3] = r5;
              r12 = r9.p.p;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[2];
              r12 = Reflect.apply(r13, r10, [r12]);
              r14 = r12.updateMessage;
              r13 = r8[0];
              r12 = r9[0];
              r13 = Reflect.apply(r14, r10, [r13, r12]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 289:
              handler = 317;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 308:
              handler = 317;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 317:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[2] = r12;
              r12 = r1[3];
              if (r11 === r12) { block = 343; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 343:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 352:
              handler = -1;
              if (r3 === r5) { block = 384; continue; }
              if (r3 === r4) { block = 372; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 372:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 384:
              handler = -1;
              throw r0;
            case 386:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37203 · ?anon_0_
  function make37203(env) {
    return H.capture(function fn37203() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 321; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 284; continue; }
              handler = 273;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[0];
              r5 = r5.p;
              r5 = r5[6];
              if (r5) { block = 101; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 101:
              handler = 273;
              throw r5;
            case 103:
              handler = 273;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 273;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 131:
              handler = 273;
              r5 = 1;
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 245; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p;
              r9 = true;
              r8[5] = r9;
              r9 = r8[4];
              if (!r9) { block = 194; continue; }
              r9 = globalThis;
              r11 = H.globalValue("clearTimeout");
              r10 = r8[4];
              r9 = void 0;
              r9 = Reflect.apply(r11, r9, [r10]);
              r9 = null;
              r8[4] = r9;
            case 194:
              handler = 273;
              r9 = r8[7];
              r8 = {};
              r12 = r7[0];
              r13 = r8;
              r7 = H.spread(r13, r12);
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 245:
              handler = 273;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 264:
              handler = 273;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 273:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 284:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 307; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 307:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 319:
              handler = -1;
              throw r0;
            case 321:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2148(void 0);
};
