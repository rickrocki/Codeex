// Metro 2653 · compareTwoVersions
module.exports = function(H) {
  // F2654
  function make2654(env) {
    return H.capture(function module2653(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17805(void 0);
      scope[4] = make17806(scope);
      scope[5] = make17807(scope);
      scope[6] = make17809(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.compareTwoVersions = make17808(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F17805 · tooLargeResult
  function make17805(env) {
    return H.capture(function tooLargeResult() {
      const value = {hunks: null, additions: 0, deletions: 0, tooLarge: true};
      const value2 = [];
      value.hunks = value2;
      return value;
    }, env);
  }

  // F17806 · textOf
  function make17806(env) {
    return H.capture(function textOf(arg1) {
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

  // F17807 · _textOf
  function make17807(env) {
    return H.capture(function _textOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28241(r4);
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

  // F17808 · compareTwoVersions
  function make17808(env) {
    return H.capture(function compareTwoVersions(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F17809 · _compareTwoVersions
  function make17809(env) {
    return H.capture(function _compareTwoVersions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28242(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F28241
  function make28241(env) {
    return H.capture(function fn28241(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make34726(scope));
    }, env);
  }

  // F28242
  function make28242(env) {
    return H.capture(function fn28242(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make34727(scope));
    }, env);
  }

  // F34726 · ?anon_0_
  function make34726(env) {
    return H.capture(function fn34726(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 585; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 548; continue; }
              handler = 537;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 432; continue; }
              r5 = 1;
              if (r5 === r7) { block = 251; continue; }
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 223; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.utf8Text;
              r9 = r7[1];
              r12 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r12, r11, [r8]);
              r8 = r8.DIFF_BUDGET;
              r8 = r8.maxBytes;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              r7[2] = r8;
              r7 = r7[2];
              r7 = r7.truncated;
              if (r7) { block = 208; continue; }
              r7 = r1[1];
              r7 = r7[2];
              r8 = r7.text;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 208:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 223:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 242:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 251:
              handler = 537;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 404; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r8[0] = r0;
              r8 = r8[0];
              r8 = r8.byteLength;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r9 = void 0;
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = r7.DIFF_BUDGET;
              r7 = r7.maxBytes;
              if (r8 > r7) { block = 389; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.bytesOf;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 389:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 404:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 423:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 432:
              handler = 537;
              r5 = 1;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 509; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r7 = void 0;
              r9[0] = r7;
              r9[1] = r7;
              r9[2] = r7;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 509:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 528:
              handler = 537;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 537:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 548:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 583; continue; }
              if (r3 === r4) { block = 571; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 571:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 583:
              handler = -1;
              throw r0;
            case 585:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F34727 · ?anon_0_
  function make34727(env) {
    return H.capture(function fn34727(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 529; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 492; continue; }
              handler = 481;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 332; continue; }
              r5 = 1;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r1[2] = r0;
              r5 = r0;
              r9 = H.begin(r5);
              r1[2] = r5;
              r7 = void 0;
              r1[3] = r7;
              r8 = r9;
              step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
              r11 = r8;
              r8 = r11 === r7;
              if (r8) { block = 117; continue; }
              r1[3] = r5;
            case 117:
              handler = 481;
              r9 = r1[4];
              r5 = r1[3];
              r9[0] = r5;
              r1[3] = r7;
              r5 = r11;
              if (r8) { block = 173; continue; }
              r10 = r1[2];
              r9 = r11;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r10 = r9 === r7;
              r8 = r10;
              r5 = r9;
              if (r10) { block = 173; continue; }
              r1[3] = r11;
              r8 = r10;
              r5 = r9;
            case 173:
              handler = 481;
              r10 = r1[4];
              r9 = r1[3];
              r10[1] = r9;
              if (r8) { block = 191; continue; }
              H.close(r5, false);
            case 191:
              handler = 481;
              r5 = r1[4];
              r8 = r5[0];
              r9 = null;
              if (r8 === r9) { block = 273; continue; }
              r8 = r5[1];
              if (r8 === r9) { block = 273; continue; }
              r8 = r1[5];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r9, r7, [r8]);
              r9 = r8.diffTexts;
              r8 = r5[0];
              r5 = r5[1];
              r8 = Reflect.apply(r9, r7, [r8, r5]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 273:
              handler = 481;
              r5 = r1[5];
              r5 = r5[3];
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 304:
              handler = 481;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 323:
              handler = 481;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 332:
              handler = 481;
              r5 = 1;
              if (r3 === r5) { block = 472; continue; }
              if (r3 === r4) { block = 453; continue; }
              r10 = env.p;
              r1[5] = r10;
              r8 = H.scope(null);
              r1[4] = r8;
              r7 = r1[0];
              r12 = r1[1];
              r11 = void 0;
              r8[0] = r11;
              r8[1] = r11;
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r10 = r10[4];
              r13 = Reflect.apply(r10, r11, [r7]);
              r7 = [];
              r7[0] = r13;
              r10 = Reflect.apply(r10, r11, [r12]);
              r7[1] = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 453:
              handler = 481;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 472:
              handler = 481;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 481:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 492:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 527; continue; }
              if (r3 === r4) { block = 515; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 515:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 527:
              handler = -1;
              throw r0;
            case 529:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  return make2654(void 0);
};
