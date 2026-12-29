// Metro 121 · Promise
module.exports = function(H) {
  // F122
  function make122(env) {
    return H.capture(function module121(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const fn_noop = make4091(void 0);
      scope[0] = fn_noop;
      scope[3] = make4092(scope);
      scope[4] = make4093(scope);
      scope[5] = make4094(scope);
      const fn_Promise = make4095(scope);
      scope[6] = fn_Promise;
      scope[7] = make4096(scope);
      scope[8] = make4097(scope);
      scope[9] = make4098(void 0);
      scope[1] = null;
      const value = {};
      scope[2] = value;
      moduleRecord.exports = fn_Promise;
      fn_Promise._B = null;
      fn_Promise._C = null;
      fn_Promise._D = fn_noop;
      const get_prototype = fn_Promise.prototype;
      get_prototype.then = make4099(scope);
      return void 0;
    }, env);
  }

  // F4091 · noop
  function make4091(env) {
    return H.capture(function noop() {
      "use strict";
      return void 0;
    }, env);
  }

  // F4092 · getThen
  function make4092(env) {
    return H.capture(function getThen(arg1) {
      "use strict";
      var r0, r1;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 10;
              r0 = arg1;
              r0 = r0.then;
              handler = -1;
              return r0;
            case 10:
              handler = -1;
              r1 = caught;
              r0 = env;
              r0[1] = r1;
              r0 = r0[2];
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

  // F4093 · tryCallOne
  function make4093(env) {
    return H.capture(function tryCallOne(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 15;
              r2 = arg1;
              r1 = arg2;
              r0 = void 0;
              r0 = Reflect.apply(r2, r0, [r1]);
              handler = -1;
              return r0;
            case 15:
              handler = -1;
              r1 = caught;
              r0 = env;
              r0[1] = r1;
              r0 = r0[2];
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

  // F4094 · tryCallTwo
  function make4094(env) {
    return H.capture(function tryCallTwo(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 19;
              r3 = arg1;
              r2 = arg2;
              r1 = arg3;
              r0 = void 0;
              r1 = Reflect.apply(r3, r0, [r2, r1]);
              handler = -1;
              return r0;
            case 19:
              handler = -1;
              r1 = caught;
              r0 = env;
              r0[1] = r1;
              r0 = r0[2];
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

  // F4095 · Promise
  function make4095(env) {
    return H.capture(function Promise(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = this;
      if (!(!(typeof r4 === "object"))) {
        r9 = arg1;
        if (!(!(typeof r9 === "function"))) {
          r3 = env;
          r0 = 0;
          r4._x = r0;
          r4._y = r0;
          r2 = null;
          r4._z = r2;
          r4._A = r2;
          r5 = r3[0];
          if (!(r9 === r5)) {
            r5 = H.scope(env);
            r5[0] = r4;
            r2 = false;
            r5[1] = r2;
            r8 = r3[5];
            r7 = make19394(r5);
            r6 = make19393(r5);
            r7 = Reflect.apply(r8, r0, [r9, r6, r7]);
            r2 = r5[1];
            if (!(r2)) {
              r6 = r3[2];
              if (!(!(r7 === r6))) {
                r2 = true;
                r5[1] = r2;
                r7 = r3[1];
                r1 = 2;
                r4._y = r1;
                r4._z = r7;
                r6 = r3[6];
                r5 = r6._C;
                if (r5) {
                  r5 = r6._C;
                  r5 = Reflect.apply(r5, r6, [r4, r7]);
                }
                r3 = r3[8];
                r2 = Reflect.apply(r3, r0, [r4]);
              }
            }
            r2 = void 0;
            return r2;
          }
          r2 = void 0;
          return r2;
        }
        r3 = globalThis;
        r5 = H.globalValue("TypeError");
        r4 = void 0;
        r12 = "Promise constructor's argument is not a function";
        r13 = r4;
        r3 = Reflect.construct(r5, [r12]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("TypeError");
      r4 = void 0;
      r12 = "Promises must be constructed via new";
      r13 = r4;
      r3 = Reflect.construct(r5, [r12]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F4096 · resolve
  function make4096(env) {
    return H.capture(function resolve(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r5 = arg2;
            if (r5 === r4) { block = 322; continue; }
            if (!r5) { block = 88; continue; }
            if (typeof r5 === "object") { block = 35; continue; }
            if (!(typeof r5 === "function")) { block = 88; continue; }
          case 35:
            r6 = r3[3];
            r0 = 0;
            r7 = Reflect.apply(r6, r0, [r5]);
            r8 = r3[2];
            if (r7 === r8) { block = 265; continue; }
            r6 = r4.then;
            if (!(r7 === r6)) { block = 80; continue; }
            r6 = r3[6];
            r2 = r5 instanceof r6;
            if (r2) { block = 237; continue; }
          case 80:
            if (typeof r7 === "function") { block = 118; continue; }
          case 88:
            r1 = 1;
            r4._y = r1;
            r4._z = r5;
            r6 = r3[8];
            r1 = 0;
            r2 = Reflect.apply(r6, r1, [r4]);
            r2 = void 0;
            return r2;
          case 118:
            r6 = r7.bind;
            r11 = Reflect.apply(r6, r7, [r5]);
            r6 = H.scope(env);
            r6[0] = r4;
            r2 = false;
            r6[1] = r2;
            r10 = r3[5];
            r9 = make19394(r6);
            r7 = make19393(r6);
            r7 = Reflect.apply(r10, r0, [r11, r7, r9]);
            r2 = r6[1];
            if (r2) { block = 233; continue; }
            if (!(r7 === r8)) { block = 233; continue; }
            r2 = true;
            r6[1] = r2;
            r8 = r3[1];
            r1 = 2;
            r4._y = r1;
            r4._z = r8;
            r7 = r3[6];
            r6 = r7._C;
            if (!r6) { block = 224; continue; }
            r6 = r7._C;
            r6 = Reflect.apply(r6, r7, [r4, r8]);
          case 224:
            r6 = r3[8];
            r2 = Reflect.apply(r6, r0, [r4]);
          case 233:
            r2 = void 0;
            return r2;
          case 237:
            r1 = 3;
            r4._y = r1;
            r4._z = r5;
            r5 = r3[8];
            r2 = Reflect.apply(r5, r0, [r4]);
            r2 = void 0;
            return r2;
          case 265:
            r7 = r3[1];
            r1 = 2;
            r4._y = r1;
            r4._z = r7;
            r6 = r3[6];
            r5 = r6._C;
            if (!r5) { block = 309; continue; }
            r5 = r6._C;
            r5 = Reflect.apply(r5, r6, [r4, r7]);
          case 309:
            r5 = r3[8];
            r2 = Reflect.apply(r5, r0, [r4]);
            r2 = void 0;
            return r2;
          case 322:
            r5 = globalThis;
            r7 = H.globalValue("TypeError");
            r6 = void 0;
            r14 = "A promise cannot be resolved with itself.";
            r15 = r6;
            r5 = Reflect.construct(r7, [r14]);
            r7 = H.isObject(r5) ? r5 : r6;
            r0 = 2;
            r4._y = r0;
            r4._z = r7;
            r6 = r3[6];
            r5 = r6._C;
            if (!r5) { block = 391; continue; }
            r5 = r6._C;
            r5 = Reflect.apply(r5, r6, [r4, r7]);
          case 391:
            r3 = r3[8];
            r0 = 0;
            r2 = Reflect.apply(r3, r0, [r4]);
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F4097 · finale
  function make4097(env) {
    return H.capture(function finale(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r8 = arg1;
            r9 = r8._x;
            r2 = 1;
            if (!(r9 === r2)) { block = 231; continue; }
            r10 = r8._A;
            r12 = r8._y;
            r0 = 3;
            r13 = r8;
            r9 = r13;
            if (!(r12 === r0)) { block = 69; continue; }
          case 47:
            r14 = r13._z;
            r12 = r14._y;
            r13 = r14;
            r9 = r13;
            if (r12 === r0) { block = 47; continue; }
          case 69:
            r13 = r11[6];
            r12 = r13._B;
            if (!r12) { block = 93; continue; }
            r12 = r13._B;
            r12 = Reflect.apply(r12, r13, [r9]);
          case 93:
            r12 = r9._y;
            r0 = 0;
            if (r12 === r0) { block = 138; continue; }
            r12 = H.scope(env);
            r12[0] = r9;
            r12[1] = r10;
            r13 = globalThis;
            r13 = H.globalValue("setImmediate");
            r6 = void 0;
            r12 = make19392(r12);
            r12 = Reflect.apply(r13, r6, [r12]);
            block = 223; continue;
          case 138:
            r12 = r9._x;
            if (r12 === r0) { block = 211; continue; }
            r12 = r9._x;
            if (r12 === r2) { block = 176; continue; }
            r13 = r9._A;
            r12 = r13.push;
            r12 = Reflect.apply(r12, r13, [r10]);
            block = 223; continue;
          case 176:
            r0 = 2;
            r9._x = r0;
            r13 = r9._A;
            r12 = [];
            r12[0] = r13;
            r12[1] = r10;
            r9._A = r12;
            block = 223; continue;
          case 211:
            r9._x = r2;
            r9._A = r10;
          case 223:
            r6 = null;
            r8._A = r6;
          case 231:
            r9 = r8._x;
            r4 = 2;
            if (!(r9 === r4)) { block = 505; continue; }
            r9 = r8._A;
            r9 = r9.length;
            r3 = 0;
            r7 = r3 < r9;
            r10 = globalThis;
            r6 = void 0;
            r5 = 3;
            r0 = 0;
            if (!r7) { block = 497; continue; }
          case 279:
            r9 = r8._A;
            r12 = r9[r0];
            r13 = r8._y;
            r1 = r0;
            r14 = r8;
            r9 = r14;
            if (!(r13 === r5)) { block = 330; continue; }
          case 308:
            r15 = r14._z;
            r13 = r15._y;
            r14 = r15;
            r9 = r14;
            if (r13 === r5) { block = 308; continue; }
          case 330:
            r14 = r11[6];
            r13 = r14._B;
            if (!r13) { block = 354; continue; }
            r13 = r14._B;
            r13 = Reflect.apply(r13, r14, [r9]);
          case 354:
            r13 = r9._y;
            if (r13 === r3) { block = 393; continue; }
            r13 = H.scope(env);
            r13[0] = r9;
            r13[1] = r12;
            r14 = H.globalValue("setImmediate");
            r13 = make19392(r13);
            r13 = Reflect.apply(r14, r6, [r13]);
            block = 475; continue;
          case 393:
            r13 = r9._x;
            if (r13 === r3) { block = 463; continue; }
            r13 = r9._x;
            if (r13 === r2) { block = 431; continue; }
            r14 = r9._A;
            r13 = r14.push;
            r13 = Reflect.apply(r13, r14, [r12]);
            block = 475; continue;
          case 431:
            r9._x = r4;
            r14 = r9._A;
            r13 = [];
            r13[0] = r14;
            r13[1] = r12;
            r9._A = r13;
            block = 475; continue;
          case 463:
            r9._x = r2;
            r9._A = r12;
          case 475:
            r0 = r1 + r2;
            r9 = r8._A;
            r9 = r9.length;
            if (r0 < r9) { block = 279; continue; }
          case 497:
            r6 = null;
            r8._A = r6;
          case 505:
            r6 = void 0;
            return r6;
        }
      }
    }, env);
  }

  // F4098 · Handler
  function make4098(env) {
    return H.capture(function Handler(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r4 = null;
      if (!(!(typeof r1 === "function"))) {
        r4 = r1;
      }
      r2 = this;
      r1 = arg2;
      r2.onFulfilled = r4;
      r3 = null;
      if (!(!(typeof r1 === "function"))) {
        r3 = r1;
      }
      r1 = arg3;
      r2.onRejected = r3;
      r2.promise = r1;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4099
  function make4099(env) {
    return H.capture(function fn4099(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = this;
            r8 = env;
            r5 = arg1;
            r4 = arg2;
            r2 = r3.constructor;
            r7 = r8[6];
            if (!(r2 === r7)) { block = 305; continue; }
            r6 = r8[0];
            r2 = r7.prototype;
            r2 = H.objectOf(r2);
            r1 = Reflect.apply(r7, r2, [r6]);
            r6 = r8[9];
            r7 = r6.prototype;
            r9 = null;
            if (!(typeof r5 === "function")) { block = 68; continue; }
            r9 = r5;
          case 68:
            r7 = H.objectOf(r7);
            r7.onFulfilled = r9;
            r6 = null;
            if (!(typeof r4 === "function")) { block = 90; continue; }
            r6 = r4;
          case 90:
            r7.onRejected = r6;
            r7.promise = r2;
            r9 = r3._y;
            r0 = 3;
            r10 = r3;
            r6 = r10;
            if (!(r9 === r0)) { block = 143; continue; }
          case 121:
            r11 = r10._z;
            r9 = r11._y;
            r10 = r11;
            r6 = r10;
            if (r9 === r0) { block = 121; continue; }
          case 143:
            r9 = r8[6];
            r8 = r9._B;
            if (!r8) { block = 167; continue; }
            r8 = r9._B;
            r8 = Reflect.apply(r8, r9, [r6]);
          case 167:
            r8 = r6._y;
            r0 = 0;
            if (r8 === r0) { block = 212; continue; }
            r8 = H.scope(env);
            r8[0] = r6;
            r8[1] = r7;
            r9 = globalThis;
            r9 = H.globalValue("setImmediate");
            r1 = void 0;
            r8 = make19392(r8);
            r8 = Reflect.apply(r9, r1, [r8]);
            block = 303; continue;
          case 212:
            r8 = r6._x;
            if (r8 === r0) { block = 288; continue; }
            r8 = r6._x;
            r0 = 1;
            if (r8 === r0) { block = 253; continue; }
            r9 = r6._A;
            r8 = r9.push;
            r8 = Reflect.apply(r8, r9, [r7]);
            block = 303; continue;
          case 253:
            r0 = 2;
            r6._x = r0;
            r9 = r6._A;
            r8 = [];
            r8[0] = r9;
            r8[1] = r7;
            r6._A = r8;
            block = 303; continue;
          case 288:
            r0 = 1;
            r6._x = r0;
            r6._A = r7;
          case 303:
            return r2;
          case 305:
            r2 = H.scope(env);
            r2[0] = r3;
            r2[1] = r5;
            r2[2] = r4;
            r4 = r3.constructor;
            r3 = void 0;
            r12 = make19391(r2);
            r13 = r3;
            r2 = Reflect.construct(r4, [r12]);
            r2 = H.isObject(r2) ? r2 : r3;
            return r2;
        }
      }
    }, env);
  }

  // F19391
  function make19391(env) {
    return H.capture(function fn19391(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = env.p;
            r3 = r4[6];
            r2 = r4[0];
            r5 = r3.prototype;
            r5 = H.objectOf(r5);
            r1 = Reflect.apply(r3, r5, [r2]);
            r7 = r5.then;
            r3 = arg2;
            r2 = arg1;
            r2 = Reflect.apply(r7, r5, [r2, r3]);
            r2 = r6[0];
            r3 = r4[9];
            r9 = r6[1];
            r7 = r6[2];
            r3 = r3.prototype;
            r8 = null;
            if (!(typeof r9 === "function")) { block = 78; continue; }
            r8 = r9;
          case 78:
            r3 = H.objectOf(r3);
            r3.onFulfilled = r8;
            r6 = null;
            if (!(typeof r7 === "function")) { block = 100; continue; }
            r6 = r7;
          case 100:
            r3.onRejected = r6;
            r3.promise = r5;
            r5 = r2._y;
            r0 = 3;
            r6 = r2;
            r2 = r6;
            if (!(r5 === r0)) { block = 153; continue; }
          case 131:
            r7 = r6._z;
            r5 = r7._y;
            r6 = r7;
            r2 = r6;
            if (r5 === r0) { block = 131; continue; }
          case 153:
            r6 = r4[6];
            r5 = r6._B;
            if (!r5) { block = 177; continue; }
            r5 = r6._B;
            r5 = Reflect.apply(r5, r6, [r2]);
          case 177:
            r5 = r2._y;
            r0 = 0;
            if (r5 === r0) { block = 226; continue; }
            r4 = H.scope(r4);
            r4[0] = r2;
            r4[1] = r3;
            r5 = globalThis;
            r5 = H.globalValue("setImmediate");
            r1 = void 0;
            r4 = make19392(r4);
            r4 = Reflect.apply(r5, r1, [r4]);
            block = 317; continue;
          case 226:
            r4 = r2._x;
            if (r4 === r0) { block = 302; continue; }
            r4 = r2._x;
            r0 = 1;
            if (r4 === r0) { block = 267; continue; }
            r5 = r2._A;
            r4 = r5.push;
            r4 = Reflect.apply(r4, r5, [r3]);
            block = 317; continue;
          case 267:
            r0 = 2;
            r2._x = r0;
            r5 = r2._A;
            r4 = [];
            r4[0] = r5;
            r4[1] = r3;
            r2._A = r4;
            block = 317; continue;
          case 302:
            r0 = 1;
            r2._x = r0;
            r2._A = r3;
          case 317:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F19392
  function make19392(env) {
    return H.capture(function fn19392() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r4 = r6[0];
      r5 = r4._y;
      r0 = 1;
      if (!(r5 === r0)) {
        r5 = r6[1];
        r9 = r5.onRejected;
      } else {
        r7 = r6[1];
        r9 = r7.onFulfilled;
        r5 = r7;
      }
      r3 = null;
      if (!(r9 === r3)) {
        r6 = env.p;
        r8 = r6[4];
        r7 = r4._z;
        r1 = 0;
        r9 = Reflect.apply(r8, r1, [r9, r7]);
        r7 = r6[2];
        if (!(r9 === r7)) {
          r8 = r6[7];
          r7 = r5.promise;
          r3 = Reflect.apply(r8, r1, [r7, r9]);
        } else {
          r7 = r5.promise;
          r10 = r6[1];
          r2 = 2;
          r7._y = r2;
          r7._z = r10;
          r9 = r6[6];
          r8 = r9._C;
          if (r8) {
            r8 = r9._C;
            r8 = Reflect.apply(r8, r9, [r7, r10]);
          }
          r6 = r6[8];
          r3 = Reflect.apply(r6, r1, [r7]);
        }
        r3 = void 0;
        return r3;
      }
      r6 = r4._y;
      if (!(r6 === r0)) {
        r6 = env.p;
        r7 = r5.promise;
        r10 = r4._z;
        r0 = 2;
        r7._y = r0;
        r7._z = r10;
        r9 = r6[6];
        r8 = r9._C;
        if (r8) {
          r8 = r9._C;
          r8 = Reflect.apply(r8, r9, [r7, r10]);
        }
        r6 = r6[8];
        r0 = 0;
        r3 = Reflect.apply(r6, r0, [r7]);
      } else {
        r6 = env.p;
        r6 = r6[7];
        r5 = r5.promise;
        r4 = r4._z;
        r0 = 0;
        r3 = Reflect.apply(r6, r0, [r5, r4]);
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F19393
  function make19393(env) {
    return H.capture(function fn19393(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = r2[1];
      if (!(r1)) {
        r4 = arg1;
        r1 = true;
        r2[1] = r1;
        r3 = env.p;
        r3 = r3[7];
        r2 = r2[0];
        r0 = 0;
        r1 = Reflect.apply(r3, r0, [r2, r4]);
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F19394
  function make19394(env) {
    return H.capture(function fn19394(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[1];
      if (!(r1)) {
        r6 = arg1;
        r1 = true;
        r3[1] = r1;
        r2 = env.p;
        r3 = r3[0];
        r0 = 2;
        r3._y = r0;
        r3._z = r6;
        r5 = r2[6];
        r4 = r5._C;
        if (r4) {
          r4 = r5._C;
          r4 = Reflect.apply(r4, r5, [r3, r6]);
        }
        r2 = r2[8];
        r0 = 0;
        r1 = Reflect.apply(r2, r0, [r3]);
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make122(void 0);
};
