// Metro 2865 · isComposing
module.exports = function(H) {
  // F2866
  function make2866(env) {
    return H.capture(function module2865(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make18584(scope);
      scope[3] = make18587(scope);
      const fn_isComposing = make18588(scope);
      scope[4] = fn_isComposing;
      scope[5] = make18589(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canQueryComposition = make18585(scope);
      exports.compositionState = make18586(scope);
      exports.isComposing = fn_isComposing;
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
      return void 0;
    }, env);
  }

  // F18584 · nativeComposition
  function make18584(env) {
    return H.capture(function nativeComposition() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r2 = r1.DSHComposition;
      r1 = void 0;
      if (r2) {
        r3 = r2.isComposing;
        r1 = void 0;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      return r1;
    }, env);
  }

  // F18585 · canQueryComposition
  function make18585(env) {
    return H.capture(function canQueryComposition() {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[1];
      r1 = r1.NativeModules;
      r2 = r1.DSHComposition;
      r0 = void 0;
      r1 = void 0;
      if (r2) {
        r3 = r2.isComposing;
        r1 = void 0;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F18586 · compositionState
  function make18586(env) {
    return H.capture(function compositionState() {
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

  // F18587 · _compositionState
  function make18587(env) {
    return H.capture(function _compositionState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29382(r4);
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

  // F18588 · isComposing
  function make18588(env) {
    return H.capture(function isComposing() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F18589 · _isComposing
  function make18589(env) {
    return H.capture(function _isComposing() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make29383(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F29382
  function make29382(env) {
    return H.capture(function fn29382() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make35253(scope));
    }, env);
  }

  // F29383
  function make29383(env) {
    return H.capture(function fn29383() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make35254(scope));
    }, env);
  }

  // F35253 · ?anon_0_
  function make35253(env) {
    return H.capture(function fn35253() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 285; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 248; continue; }
              handler = 237;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 127; continue; }
              r5 = 1;
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r7 = "idle";
              if (!r0) { block = 80; continue; }
              r7 = "composing";
            case 80:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 99:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 118:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 127:
              handler = 237;
              r5 = 1;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r7 = env.p;
              r9 = r7[2];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              if (r9 === r8) { block = 190; continue; }
              r7 = r7[4];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: "unsupported", done: true};
              return r5;
            case 209:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 237:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 248:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 271; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 271:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 283:
              handler = -1;
              throw r0;
            case 285:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35254 · ?anon_0_
  function make35254(env) {
    return H.capture(function fn35254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 329; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 295; continue; }
            case 49:
              handler = 267;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 160; continue; }
              if (r5 === r6) { block = 137; continue; }
              if (r3 === r5) { block = 128; continue; }
              if (r3 === r4) { block = 105; continue; }
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = true;
              r11 = r0 === r6;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 105:
              handler = 267;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 128:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 137:
              handler = 267;
              r1[2] = r10;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 160:
              handler = 267;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r6 = r9[2];
              r11 = Reflect.apply(r6, r8, []);
              if (r11) { block = 198; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 198:
              handler = 267;
              r1[2] = r5;
              r6 = r11.isComposing;
              r11 = Reflect.apply(r6, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 239:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 267:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 286; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 286:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 295:
              handler = -1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 327:
              handler = -1;
              throw r0;
            case 329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2866(void 0);
};
