// Metro 302 · AnimatedTransform
module.exports = function(H) {
  // F303
  function make303(env) {
    return H.capture(function module302(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r1[0];
      r7 = Reflect.apply(r6, r0, [r3]);
      r5 = r7.default;
      r3 = r1[1];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r5, r7, [r3]);
      r4[0] = r3;
      r3 = r1[0];
      r7 = Reflect.apply(r6, r0, [r3]);
      r5 = r7.default;
      r3 = r1[2];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r5, r7, [r3]);
      r4[1] = r3;
      r3 = r1[0];
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r4[2] = r0;
      r1 = r1.default;
      r1 = H.derived(make4896(r4), r1); r3 = r1.prototype;
      r6 = "from";
      r5 = make4897(r4);
      H.own(r1, r6, r5, false);
      r6 = "__makeNative";
      r5 = make4898(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make4899(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getValueWithStaticTransforms";
      r5 = make4900(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getAnimatedValue";
      r5 = make4901(r4);
      H.own(r3, r6, r5, false);
      r6 = "__attach";
      r5 = make4902(r4);
      H.own(r3, r6, r5, false);
      r6 = "__detach";
      r5 = make4903(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make4904(r4);
      H.own(r3, r6, r5, false);
      r4[2] = r1;
      r4[4] = r1;
      r4[3] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4896 · AnimatedTransform
  function make4896(env) {
    return H.capture(function AnimatedTransform(arg1, arg2, arg3) {
      "use strict";
      const get_target = new.target;
      const value = env[4];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg3], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4._nodes = arg1;
      value4._transforms = arg2;
      return value4;
    }, env);
  }

  // F4897 · from
  function make4897(env) {
    return H.capture(function from(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = globalThis;
            r9 = H.globalValue("Array");
            r7 = r9.isArray;
            r7 = Reflect.apply(r7, r9, [r8]);
            r11 = r8;
            if (r7) { block = 31; continue; }
            r11 = [];
          case 31:
            r7 = env;
            r9 = [];
            r10 = r11.length;
            r5 = 0;
            r6 = r5 < r10;
            r2 = 1;
            r0 = 0;
            if (!r6) { block = 127; continue; }
          case 57:
            r15 = r11[r0];
            r13 = r15;
            r1 = r0;
            r14 = H.keys(r13); r3 = 0; r4 = r14 && r14.length;
            if (r14 === void 0) { block = 119; continue; }
          case 75:
            r12 = r14[r3++];
            if (r12 === void 0) { block = 119; continue; }
            r16 = r12;
            r17 = r15[r16];
            r16 = r7[1];
            r16 = r16.default;
            r6 = r17 instanceof r16;
            if (!r6) { block = 75; continue; }
            r16 = r9.push;
            r16 = Reflect.apply(r16, r9, [r17]);
            block = 75; continue;
          case 119:
            r0 = r1 + r2;
            if (r0 < r10) { block = 57; continue; }
          case 127:
            r10 = r9.length;
            if (r10 === r5) { block = 206; continue; }
            r11 = r7[2];
            r10 = void 0;
            if (typeof r11 === "function") { block = 162; continue; }
            r18 = "Trying to call a non-function";
            r10 = H.invalid(r18);
          case 162:
            r7 = r7[4];
            r7 = H.proto(r7);
            r10 = void 0;
            r18 = void 0;
            r19 = r10;
            r7 = Reflect.construct(r7, [r18], r11);
            r7 = H.isObject(r7) ? r7 : r10;
            r10 = H.EMPTY;
            if (r10 !== H.EMPTY) H.invalid('Repeated super call');
            r7._nodes = r9;
            r7._transforms = r8;
            return r7;
          case 206:
            r6 = null;
            return r6;
        }
      }
    }, env);
  }

  // F4898 · __makeNative
  function make4898(env) {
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
            r4 = r4[3];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__makeNative", r6);
            r4 = Reflect.apply(r4, r6, [r5]);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4899 · __getValue
  function make4899(env) {
    return H.capture(function __getValue() {
      "use strict";
      const get__transforms = this._transforms;
      const scope = H.scope(env);
      scope[0] = make19638(void 0);
      const get_map = get__transforms.map;
      const value = make19637(scope);
      return Reflect.apply(get_map, get__transforms, [value]);
    }, env);
  }

  // F4900 · __getValueWithStaticTransforms
  function make4900(env) {
    return H.capture(function __getValueWithStaticTransforms(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = [];
      scope[0] = value;
      const get__transforms = this._transforms;
      const scope2 = H.scope(env);
      scope2[0] = make19639(scope);
      const get_map = get__transforms.map;
      const value2 = make19637(scope2);
      Reflect.apply(get_map, get__transforms, [value2]);
      const scope3 = H.scope(env);
      scope3[0] = make19640(scope);
      const get_map2 = arg1.map;
      const value3 = make19637(scope3);
      return Reflect.apply(get_map2, arg1, [value3]);
    }, env);
  }

  // F4901 · __getAnimatedValue
  function make4901(env) {
    return H.capture(function __getAnimatedValue() {
      "use strict";
      const get__transforms = this._transforms;
      const scope = H.scope(env);
      scope[0] = make19641(void 0);
      const get_map = get__transforms.map;
      const value = make19637(scope);
      return Reflect.apply(get_map, get__transforms, [value]);
    }, env);
  }

  // F4902 · __attach
  function make4902(env) {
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
            r4 = r4[3];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__attach", r5);
            r4 = Reflect.apply(r4, r5, []);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4903 · __detach
  function make4903(env) {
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
            r4 = r4[3];
            r4 = H.proto(r4);
            r4 = Reflect.get(r4, "__detach", r5);
            r4 = Reflect.apply(r4, r5, []);
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F4904 · __getNativeConfig
  function make4904(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r10 = env;
            r7 = [];
            r9 = r8._transforms;
            r6 = r9.length;
            r0 = 0;
            r5 = r0 < r6;
            r2 = 1;
            if (!r5) { block = 182; continue; }
          case 36:
            r14 = r9[r0];
            r12 = r14;
            r1 = r0;
            r13 = H.keys(r12); r3 = 0; r4 = r13 && r13.length;
            if (r13 === void 0) { block = 171; continue; }
          case 54:
            r11 = r13[r3++];
            if (r11 === void 0) { block = 171; continue; }
            r17 = r11;
            r18 = r14[r17];
            r15 = r10[1];
            r15 = r15.default;
            r5 = r18 instanceof r15;
            r16 = r7.push;
            if (r5) { block = 136; continue; }
            r15 = {type: "static", property: null, value: null};
            r15.property = r17;
            r19 = r10[0];
            r20 = r19.default;
            r19 = r20.transformDataType;
            r19 = Reflect.apply(r19, r20, [r18]);
            r15.value = r19;
            r15 = Reflect.apply(r16, r7, [r15]);
            block = 54; continue;
          case 136:
            r15 = {type: "animated", property: null, nodeTag: null};
            r15.property = r17;
            r17 = r18.__getNativeTag;
            r17 = Reflect.apply(r17, r18, []);
            r15.nodeTag = r17;
            r15 = Reflect.apply(r16, r7, [r15]);
            block = 54; continue;
          case 171:
            r0 = r1 + r2;
            if (r0 < r6) { block = 36; continue; }
          case 182:
            r6 = {type: "transform", transforms: null, debugID: null};
            r6.transforms = r7;
            r7 = r8.__getDebugID;
            r7 = Reflect.apply(r7, r8, []);
            r6.debugID = r7;
            return r6;
        }
      }
    }, env);
  }

  // F19637
  function make19637(env) {
    return H.capture(function fn19637(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r12 = arg1;
            r6 = {};
            r10 = r12;
            r4 = void 0;
            r8 = globalThis;
            r7 = env.p;
            r11 = H.keys(r10); r2 = 0; r3 = r11 && r11.length;
            if (r11 === void 0) { block = 214; continue; }
          case 29:
            r9 = r11[r2++];
            if (r9 === void 0) { block = 214; continue; }
            r15 = r9;
            r16 = r12[r15];
            r14 = r7[1];
            r14 = r14.default;
            r5 = r16 instanceof r14;
            if (r5) { block = 196; continue; }
            r17 = H.globalValue("Array");
            r14 = r17.isArray;
            r14 = Reflect.apply(r14, r17, [r16]);
            if (r14) { block = 172; continue; }
            if (typeof r16 === "object") { block = 100; continue; }
            r6[r15] = r16;
            block = 29; continue;
          case 100:
            r14 = {};
            r18 = r16;
            r19 = H.keys(r18); r0 = 0; r1 = r19 && r19.length;
            if (r19 === void 0) { block = 163; continue; }
          case 113:
            r17 = r19[r0++];
            if (r17 === void 0) { block = 163; continue; }
            r21 = r17;
            r23 = r16[r21];
            r20 = r7[1];
            r20 = r20.default;
            r5 = r23 instanceof r20;
            r20 = r23;
            if (!r5) { block = 157; continue; }
            r22 = r13[0];
            r20 = Reflect.apply(r22, r4, [r23]);
          case 157:
            r14[r21] = r20;
            block = 113; continue;
          case 163:
            r6[r15] = r14;
            block = 29; continue;
          case 172:
            r17 = r16.map;
            r14 = make30508(r13);
            r14 = Reflect.apply(r17, r16, [r14]);
            r6[r15] = r14;
            block = 29; continue;
          case 196:
            r14 = r13[0];
            r14 = Reflect.apply(r14, r4, [r16]);
            r6[r15] = r14;
            block = 29; continue;
          case 214:
            return r6;
        }
      }
    }, env);
  }

  // F19638
  function make19638(env) {
    return H.capture(function fn19638(arg1) {
      "use strict";
      const get___getValue = arg1.__getValue;
      return Reflect.apply(get___getValue, arg1, []);
    }, env);
  }

  // F19639
  function make19639(env) {
    return H.capture(function fn19639(arg1) {
      "use strict";
      const value = env[0];
      const get_push = value.push;
      const get___getValue = arg1.__getValue;
      const value2 = Reflect.apply(get___getValue, arg1, []);
      Reflect.apply(get_push, value, [value2]);
      return void 0;
    }, env);
  }

  // F19640
  function make19640(env) {
    return H.capture(function fn19640() {
      "use strict";
      const value = env[0];
      const get_shift = value.shift;
      return Reflect.apply(get_shift, value, []);
    }, env);
  }

  // F19641
  function make19641(env) {
    return H.capture(function fn19641(arg1) {
      "use strict";
      const get___getAnimatedValue = arg1.__getAnimatedValue;
      return Reflect.apply(get___getAnimatedValue, arg1, []);
    }, env);
  }

  // F30508
  function make30508(env) {
    return H.capture(function fn30508(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = env.p;
      r1 = r1[1];
      r1 = r1.default;
      r0 = r3 instanceof r1;
      r1 = r3;
      if (r0) {
        r2 = env;
        r2 = r2[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  return make303(void 0);
};
