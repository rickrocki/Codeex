// Metro 301 · AnimatedStyle
module.exports = function(H) {
  // F302
  function make302(env) {
    return H.capture(function module301(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = H.scope(env);
      r8 = metroRequire;
      r5 = exports;
      r4 = dependencies;
      r2 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r5, r7, r6]);
      r0 = void 0;
      r5.default = r0;
      r6 = r4[0];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r4[1];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[0] = r6;
      r6 = r4[2];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r4[3];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r6 = r4[2];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r4[4];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[1] = r6;
      r6 = r4[2];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r4[5];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[2] = r6;
      r6 = r4[2];
      r9 = Reflect.apply(r8, r0, [r6]);
      r7 = r9.default;
      r6 = r4[6];
      r6 = Reflect.apply(r8, r0, [r6]);
      r6 = Reflect.apply(r7, r9, [r6]);
      r3[3] = r6;
      r6 = r4[2];
      r7 = Reflect.apply(r8, r0, [r6]);
      r6 = r7.default;
      r4 = r4[7];
      r4 = Reflect.apply(r8, r0, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r3[6] = r0;
      r4 = r4.default;
      r4 = H.derived(make4885(r3), r4); r6 = r4.prototype;
      r8 = "from";
      r7 = make4886(r3);
      H.own(r4, r8, r7, false);
      r8 = "__getValue";
      r7 = make4887(r3);
      H.own(r6, r8, r7, false);
      r8 = "__getValueForStyle";
      r7 = make4888(r0);
      H.own(r6, r8, r7, false);
      r8 = "__replaceAnimatedNodeWithValues";
      r7 = make4889(r3);
      H.own(r6, r8, r7, false);
      r8 = "__getAnimatedValue";
      r7 = make4890(r0);
      H.own(r6, r8, r7, false);
      r8 = "__attach";
      r7 = make4891(r3);
      H.own(r6, r8, r7, false);
      r8 = "__detach";
      r7 = make4892(r3);
      H.own(r6, r8, r7, false);
      r8 = "__makeNative";
      r7 = make4893(r3);
      H.own(r6, r8, r7, false);
      r8 = "__getNativeConfig";
      r7 = make4894(r0);
      H.own(r6, r8, r7, false);
      r3[6] = r4;
      r3[8] = r4;
      r3[7] = r6;
      r5.default = r4;
      r4 = H.globalValue("Object");
      r4 = r4.prototype;
      r4 = r4.hasOwnProperty;
      r3[4] = r4;
      r2 = H.globalValue("Object");
      r2 = r2.hasOwn;
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = make4895(r3);
      }
      r3[5] = r2;
      return r0;
    }, env);
  }

  // F4885 · AnimatedStyle
  function make4885(env) {
    return H.capture(function AnimatedStyle(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      const get_target = new.target;
      const value = env[8];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg5], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4._nodeKeys = arg1;
      value4._nodes = arg2;
      value4._style = arg3;
      return value4;
    }, env);
  }

  // F4886 · from
  function make4886(env) {
    return H.capture(function from(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = arg1;
            r15 = arg2;
            r7 = null;
            if (r16 == r7) { block = 464; continue; }
            r8 = env;
            r12 = [];
            r11 = [];
            r10 = {};
            r9 = globalThis;
            r13 = H.globalValue("Object");
            r9 = r13.keys;
            r14 = Reflect.apply(r9, r13, [r16]);
            r13 = r14.length;
            r3 = 0;
            r4 = r3 < r13;
            r2 = 1;
            r9 = "transform";
            r5 = void 0;
            r0 = 0;
            if (!r4) { block = 264; continue; }
          case 74:
            r18 = r14[r0];
            r17 = r16[r18];
            r1 = r0;
            if (r15 == r7) { block = 111; continue; }
            r19 = r8[5];
            r19 = Reflect.apply(r19, r5, [r15, r18]);
            if (r19) { block = 111; continue; }
            r10[r18] = r17;
            block = 253; continue;
          case 111:
            if (r17 == r7) { block = 119; continue; }
            if (r18 === r9) { block = 159; continue; }
          case 119:
            r19 = r8[1];
            r19 = r19.default;
            r4 = r17 instanceof r19;
            r19 = r17;
            if (r4) { block = 219; continue; }
            r20 = r8[2];
            r21 = r20.default;
            r20 = r21.from;
            r19 = Reflect.apply(r20, r21, [r17]);
            block = 219; continue;
          case 159:
            r21 = r8[0];
            r20 = r21.shouldUseAnimatedObjectForTransform;
            r20 = Reflect.apply(r20, r21, []);
            if (r20) { block = 197; continue; }
            r20 = r8[3];
            r21 = r20.default;
            r20 = r21.from;
            r20 = Reflect.apply(r20, r21, [r17]);
            block = 216; continue;
          case 197:
            r21 = r8[2];
            r22 = r21.default;
            r21 = r22.from;
            r20 = Reflect.apply(r21, r22, [r17]);
          case 216:
            r19 = r20;
          case 219:
            if (r19 == r7) { block = 249; continue; }
            r20 = r12.push;
            r20 = Reflect.apply(r20, r12, [r18]);
            r20 = r11.push;
            r20 = Reflect.apply(r20, r11, [r19]);
            r10[r18] = r19;
            block = 253; continue;
          case 249:
            r10[r18] = r17;
          case 253:
            r0 = r1 + r2;
            if (r0 < r13) { block = 74; continue; }
          case 264:
            r9 = [];
            r9[0] = r12;
            r9[1] = r11;
            r9[2] = r10;
            r13 = r9;
            r12 = H.begin(r13);
            r9 = r13;
            step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
            r10 = r12;
            r4 = r10 === r5;
            r11 = void 0;
            if (r4) { block = 308; continue; }
            r11 = r9;
          case 308:
            r10 = void 0;
            if (r4) { block = 341; continue; }
            r9 = r13;
            step = H.next(r12); if (step) { r9 = step.value; } else { r12 = r9 = void 0; };
            r14 = r12;
            r6 = r14 === r5;
            r10 = void 0;
            r4 = r6;
            if (r6) { block = 341; continue; }
            r10 = r9;
            r4 = r6;
          case 341:
            r9 = void 0;
            if (r4) { block = 371; continue; }
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r14 = r12;
            r6 = r14 === r5;
            r9 = void 0;
            r4 = r6;
            if (r6) { block = 371; continue; }
            r9 = r13;
            r4 = r6;
          case 371:
            if (r4) { block = 377; continue; }
            H.close(r12, false);
          case 377:
            r12 = r10.length;
            if (r12 === r3) { block = 462; continue; }
            r13 = r8[6];
            r12 = void 0;
            if (typeof r13 === "function") { block = 412; continue; }
            r24 = "Trying to call a non-function";
            r12 = H.invalid(r24);
          case 412:
            r8 = r8[8];
            r8 = H.proto(r8);
            r12 = void 0;
            r25 = r12;
            r24 = void 0;
            r8 = Reflect.construct(r8, [r24], r13);
            r8 = H.isObject(r8) ? r8 : r12;
            r12 = H.EMPTY;
            if (r12 !== H.EMPTY) H.invalid('Repeated super call');
            r8._nodeKeys = r11;
            r8._nodes = r10;
            r8._style = r9;
            return r8;
          case 462:
            return r7;
          case 464:
            return r7;
        }
      }
    }, env);
  }

  // F4887 · __getValue
  function make4887(env) {
    return H.capture(function __getValue() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r8 = env;
            r5 = {};
            r4 = globalThis;
            r9 = H.globalValue("Object");
            r7 = r9.keys;
            r4 = r6._style;
            r7 = Reflect.apply(r7, r9, [r4]);
            r4 = r7.length;
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 110; continue; }
          case 49:
            r10 = r7[r0];
            r9 = r6._style;
            r11 = r9[r10];
            r9 = r8[1];
            r9 = r9.default;
            r3 = r11 instanceof r9;
            r1 = r0;
            if (r3) { block = 88; continue; }
            r5[r10] = r11;
            block = 102; continue;
          case 88:
            r9 = r11.__getValue;
            r9 = Reflect.apply(r9, r11, []);
            r5[r10] = r9;
          case 102:
            r0 = r1 + r2;
            if (r0 < r4) { block = 49; continue; }
          case 110:
            r4 = r6.__getValueForStyle;
            r4 = Reflect.apply(r4, r6, [r5]);
            return r4;
        }
      }
    }, env);
  }

  // F4888 · __getValueForStyle
  function make4888(env) {
    return H.capture(function __getValueForStyle(arg1) {
      "use strict";
      return arg1;
    }, env);
  }

  // F4889 · __replaceAnimatedNodeWithValues
  function make4889(env) {
    return H.capture(function __replaceAnimatedNodeWithValues(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = this;
            r9 = env;
            r8 = arg1;
            r7 = globalThis;
            r5 = H.globalValue("Object");
            r4 = r5.keys;
            r6 = Reflect.apply(r4, r5, [r8]);
            r5 = r6.length;
            r0 = 0;
            r3 = r0 < r5;
            r2 = 1;
            r4 = "transform";
            if (!r3) { block = 216; continue; }
          case 51:
            r12 = r6[r0];
            r11 = r10._style;
            r14 = r11[r12];
            r1 = r0;
            if (!(r12 === r4)) { block = 88; continue; }
            r11 = r9[3];
            r11 = r11.default;
            r3 = r14 instanceof r11;
            if (r3) { block = 157; continue; }
          case 88:
            r11 = r9[2];
            r11 = r11.default;
            r3 = r14 instanceof r11;
            if (r3) { block = 136; continue; }
            r11 = r9[1];
            r11 = r11.default;
            r3 = r14 instanceof r11;
            if (!r3) { block = 205; continue; }
            r11 = r14.__getValue;
            r11 = Reflect.apply(r11, r14, []);
            r8[r12] = r11;
            block = 205; continue;
          case 136:
            r13 = r14.__getValueWithStaticObject;
            r11 = r8[r12];
            r11 = Reflect.apply(r13, r14, [r11]);
            r8[r12] = r11;
            block = 205; continue;
          case 157:
            r13 = r14.__getValueWithStaticTransforms;
            r16 = H.globalValue("Array");
            r15 = r16.isArray;
            r11 = r8[r12];
            r11 = Reflect.apply(r15, r16, [r11]);
            if (r11) { block = 192; continue; }
            r11 = [];
            block = 196; continue;
          case 192:
            r11 = r8[r12];
          case 196:
            r11 = Reflect.apply(r13, r14, [r11]);
            r8[r12] = r11;
          case 205:
            r0 = r1 + r2;
            if (r0 < r5) { block = 51; continue; }
          case 216:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4890 · __getAnimatedValue
  function make4890(env) {
    return H.capture(function __getAnimatedValue() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r4 = {};
            r7 = r5._nodeKeys;
            r6 = r5._nodes;
            r5 = r6.length;
            r0 = 0;
            r3 = r0 < r5;
            r1 = 1;
            if (!r3) { block = 64; continue; }
          case 34:
            r9 = r7[r0];
            r10 = r6[r0];
            r8 = r10.__getAnimatedValue;
            r8 = Reflect.apply(r8, r10, []);
            r4[r9] = r8;
            r0 = r0 + r1;
            if (r0 < r5) { block = 34; continue; }
          case 64:
            return r4;
        }
      }
    }, env);
  }

  // F4891 · __attach
  function make4891(env) {
    return H.capture(function __attach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = r5._nodes;
            r4 = r6.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 49; continue; }
          case 26:
            r8 = r6[r0];
            r7 = r8.__addChild;
            r7 = Reflect.apply(r7, r8, [r5]);
            r0 = r0 + r1;
            if (r0 < r4) { block = 26; continue; }
          case 49:
            r4 = env;
            r4 = r4[7];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__attach", r5);
            r4 = Reflect.apply(r4, r5, []);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4892 · __detach
  function make4892(env) {
    return H.capture(function __detach() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = this;
            r6 = r5._nodes;
            r4 = r6.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 49; continue; }
          case 26:
            r8 = r6[r0];
            r7 = r8.__removeChild;
            r7 = Reflect.apply(r7, r8, [r5]);
            r0 = r0 + r1;
            if (r0 < r4) { block = 26; continue; }
          case 49:
            r4 = env;
            r4 = r4[7];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__detach", r5);
            r4 = Reflect.apply(r4, r5, []);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4893 · __makeNative
  function make4893(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r5 = arg1;
            r7 = r6._nodes;
            r4 = r7.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 52; continue; }
          case 29:
            r9 = r7[r0];
            r8 = r9.__makeNative;
            r8 = Reflect.apply(r8, r9, [r5]);
            r0 = r0 + r1;
            if (r0 < r4) { block = 29; continue; }
          case 52:
            r4 = env;
            r4 = r4[7];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__makeNative", r6);
            r4 = Reflect.apply(r4, r6, [r5]);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4894 · __getNativeConfig
  function make4894(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r4 = r6.__getPlatformConfig;
            r9 = Reflect.apply(r4, r6, []);
            r5 = {};
            r8 = r6._nodeKeys;
            r7 = r6._nodes;
            r4 = r7.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 85; continue; }
          case 44:
            r11 = r8[r0];
            r12 = r7[r0];
            r10 = r12.__makeNative;
            r10 = Reflect.apply(r10, r12, [r9]);
            r10 = r12.__getNativeTag;
            r10 = Reflect.apply(r10, r12, []);
            r5[r11] = r10;
            r0 = r0 + r1;
            if (r0 < r4) { block = 44; continue; }
          case 85:
            r4 = {type: "style", style: null, debugID: null};
            r4.style = r5;
            r5 = r6.__getDebugID;
            r5 = Reflect.apply(r5, r6, []);
            r4.debugID = r5;
            return r4;
        }
      }
    }, env);
  }

  // F4895
  function make4895(env) {
    return H.capture(function fn4895(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r0 = env;
      r1 = r0[4];
      r0 = r1.call;
      if (!(r0 === Function.prototype.call)) {
        r0 = Reflect.apply(r0, r1, [r3, r2]);
      } else {
        r0 = Reflect.apply(r1, r3, [r2]);
      }
      return r0;
    }, env);
  }

  return make302(void 0);
};
