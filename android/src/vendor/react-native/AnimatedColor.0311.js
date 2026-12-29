// Metro 311 · AnimatedColor
module.exports = function(H) {
  // F312
  function make312(env) {
    return H.capture(function module311(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r7 = metroRequire;
      r4[0] = r7;
      r2 = exports;
      r1 = dependencies;
      r4[1] = r1;
      r3 = make4984(r4);
      r4[6] = r3;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r6 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = make4985(r4);
      r2.getRgbaValueAndNativeColor = r3;
      r3 = r1[0];
      r6 = Reflect.apply(r7, r0, [r3]);
      r5 = r6.default;
      r3 = r1[1];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r5, r6, [r3]);
      r5 = r1[0];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r1[2];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[2] = r5;
      r5 = r1[3];
      r8 = Reflect.apply(r7, r0, [r5]);
      r6 = r8.default;
      r5 = r1[4];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = Reflect.apply(r6, r8, [r5]);
      r4[3] = r5;
      r5 = r1[0];
      r6 = Reflect.apply(r7, r0, [r5]);
      r5 = r6.default;
      r1 = r1[5];
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = Reflect.apply(r5, r6, [r1]);
      r3 = r3.default;
      r3 = r3.API;
      r4[4] = r3;
      r3 = {r: 0, g: 0, b: 0, a: 1};
      r4[5] = r3;
      r1 = r1.default;
      r1 = H.derived(make4986(r4), r1); r3 = r1.prototype;
      r6 = "setValue";
      r5 = make4987(r4);
      H.own(r3, r6, r5, false);
      r6 = "setOffset";
      r5 = make4988(r0);
      H.own(r3, r6, r5, false);
      r6 = "flattenOffset";
      r5 = make4989(r0);
      H.own(r3, r6, r5, false);
      r6 = "extractOffset";
      r5 = make4990(r0);
      H.own(r3, r6, r5, false);
      r6 = "stopAnimation";
      r5 = make4991(r0);
      H.own(r3, r6, r5, false);
      r6 = "resetAnimation";
      r5 = make4992(r0);
      H.own(r3, r6, r5, false);
      r6 = "__getValue";
      r5 = make4993(r0);
      H.own(r3, r6, r5, false);
      r6 = "__attach";
      r5 = make4994(r4);
      H.own(r3, r6, r5, false);
      r6 = "__detach";
      r5 = make4995(r4);
      H.own(r3, r6, r5, false);
      r6 = "_withSuspendedCallbacks";
      r5 = make4996(r0);
      H.own(r3, r6, r5, false);
      r6 = "__callListeners";
      r5 = make4997(r4);
      H.own(r3, r6, r5, false);
      r6 = "__makeNative";
      r5 = make4998(r4);
      H.own(r3, r6, r5, false);
      r6 = "__getNativeConfig";
      r5 = make4999(r0);
      H.own(r3, r6, r5, false);
      r4[8] = r1;
      r4[7] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4984 · processColor
  function make4984(env) {
    return H.capture(function processColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = arg1;
            r7 = void 0;
            if (r10 === r7) { block = 276; continue; }
            r8 = null;
            if (r10 === r8) { block = 276; continue; }
            r6 = r10 != r8;
            if (!r6) { block = 33; continue; }
            r6 = typeof r10 === "object";
          case 33:
            if (!r6) { block = 47; continue; }
            r11 = r10.r;
            r6 = typeof r11 === "number";
          case 47:
            if (!r6) { block = 61; continue; }
            r11 = r10.g;
            r6 = typeof r11 === "number";
          case 61:
            if (!r6) { block = 75; continue; }
            r11 = r10.b;
            r6 = typeof r11 === "number";
          case 75:
            if (!r6) { block = 89; continue; }
            r11 = r10.a;
            r6 = typeof r11 === "number";
          case 89:
            if (r6) { block = 274; continue; }
            r11 = env;
            r12 = r11[2];
            r12 = r12.default;
            r12 = Reflect.apply(r12, r7, [r10]);
            if (r12 === r7) { block = 272; continue; }
            if (r12 === r8) { block = 272; continue; }
            if (typeof r12 === "object") { block = 236; continue; }
            if (!(typeof r12 === "number")) { block = 268; continue; }
            r1 = 4278190080.0;
            r3 = r12 & r1;
            r1 = 16711680;
            r4 = r12 & r1;
            r1 = 65280;
            r5 = r12 & r1;
            r2 = 255;
            r1 = r12 & r2;
            r13 = {r: null, g: null, b: null, a: null};
            r0 = 24;
            r0 = r3 >>> r0;
            r13.r = r0;
            r0 = 16;
            r0 = r4 >>> r0;
            r13.g = r0;
            r0 = 8;
            r0 = r5 >>> r0;
            r13.b = r0;
            r1 = r1 / r2;
            r13.a = r1;
            return r13;
          case 236:
            r13 = r11[0];
            r11 = r11[1];
            r11 = r11[6];
            r11 = Reflect.apply(r13, r7, [r11]);
            r11 = r11.processColorObject;
            r11 = Reflect.apply(r11, r7, [r12]);
            if (!(r11 == r8)) { block = 270; continue; }
          case 268:
            return r8;
          case 270:
            return r11;
          case 272:
            return r8;
          case 274:
            return r10;
          case 276:
            r8 = null;
            return r8;
        }
      }
    }, env);
  }

  // F4985 · getRgbaValueAndNativeColor
  function make4985(env) {
    return H.capture(function getRgbaValueAndNativeColor(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = env;
      r4 = r5[6];
      r0 = 0;
      r3 = arg1;
      r4 = Reflect.apply(r4, r0, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = r5[5];
      }
      r1 = r4 != r1;
      if (r1) {
        r1 = typeof r4 === "object";
      }
      if (r1) {
        r3 = r4.r;
        r1 = typeof r3 === "number";
      }
      if (r1) {
        r3 = r4.g;
        r1 = typeof r3 === "number";
      }
      if (r1) {
        r3 = r4.b;
        r1 = typeof r3 === "number";
      }
      if (r1) {
        r3 = r4.a;
        r1 = typeof r3 === "number";
      }
      if (!(r1)) {
        r3 = {nativeColor: null, rgbaValue: null};
        r3.nativeColor = r4;
        r5 = r5[5];
        r3.rgbaValue = r5;
        return r3;
      }
      r3 = {rgbaValue: null};
      r3.rgbaValue = r4;
      return r3;
    }, env);
  }

  // F4986 · AnimatedColor
  function make4986(env) {
    return H.capture(function AnimatedColor(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = env;
      r5 = arg1;
      r6 = arg2;
      r9 = new.target;
      r4 = r8[8];
      r4 = H.proto(r4);
      r7 = void 0;
      r13 = r7;
      r12 = r6;
      r4 = Reflect.construct(r4, [r12], r9);
      r4 = H.isObject(r4) ? r4 : r7;
      r7 = H.EMPTY;
      if (r7 !== H.EMPTY) H.invalid('Repeated super call');
      r0 = 0;
      H.own(r4, "_suspendCallbacks", r0);
      r2 = null;
      if (!(!(r5 == r2))) {
        r5 = r8[5];
      }
      r1 = r5 != r2;
      if (r1) {
        r1 = typeof r5 === "object";
      }
      if (r1) {
        r9 = r5.r;
        r7 = r8[3];
        r7 = r7.default;
        r1 = r9 instanceof r7;
      }
      if (r1) {
        r9 = r5.g;
        r7 = r8[3];
        r7 = r7.default;
        r1 = r9 instanceof r7;
      }
      if (r1) {
        r9 = r5.b;
        r7 = r8[3];
        r7 = r7.default;
        r1 = r9 instanceof r7;
      }
      if (r1) {
        r9 = r5.a;
        r7 = r8[3];
        r7 = r7.default;
        r1 = r9 instanceof r7;
      }
      if (!(r1)) {
        r7 = r8[6];
        r10 = Reflect.apply(r7, r0, [r5]);
        if (!(!(r10 == r2))) {
          r10 = r8[5];
        }
        r1 = r10 != r2;
        if (r1) {
          r1 = typeof r10 === "object";
        }
        if (r1) {
          r7 = r10.r;
          r1 = typeof r7 === "number";
        }
        if (r1) {
          r7 = r10.g;
          r1 = typeof r7 === "number";
        }
        if (r1) {
          r7 = r10.b;
          r1 = typeof r7 === "number";
        }
        if (r1) {
          r7 = r10.a;
          r1 = typeof r7 === "number";
        }
        if (!(r1)) {
          r9 = {nativeColor: null, rgbaValue: null};
          r9.nativeColor = r10;
          r7 = r8[5];
          r9.rgbaValue = r7;
        } else {
          r7 = {rgbaValue: null};
          r7.rgbaValue = r10;
          r9 = r7;
        }
        r7 = r9.rgbaValue;
        r9 = r9.nativeColor;
        if (r9) {
          r4.nativeColor = r9;
        }
        r8 = r8[3];
        r11 = r8.default;
        r12 = r7.r;
        r10 = void 0;
        r13 = r10;
        r9 = Reflect.construct(r11, [r12]);
        r9 = H.isObject(r9) ? r9 : r10;
        r4.r = r9;
        r11 = r8.default;
        r12 = r7.g;
        r10 = void 0;
        r13 = r10;
        r9 = Reflect.construct(r11, [r12]);
        r9 = H.isObject(r9) ? r9 : r10;
        r4.g = r9;
        r11 = r8.default;
        r12 = r7.b;
        r10 = void 0;
        r13 = r10;
        r9 = Reflect.construct(r11, [r12]);
        r9 = H.isObject(r9) ? r9 : r10;
        r4.b = r9;
        r9 = r8.default;
        r12 = r7.a;
        r8 = void 0;
        r13 = r8;
        r7 = Reflect.construct(r9, [r12]);
        r7 = H.isObject(r7) ? r7 : r8;
        r4.a = r7;
      } else {
        r7 = r5.r;
        r4.r = r7;
        r7 = r5.g;
        r4.g = r7;
        r7 = r5.b;
        r4.b = r7;
        r5 = r5.a;
        r4.a = r5;
      }
      r2 = r6 == r2;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6.useNativeDriver;
      }
      if (r5) {
        r5 = r4.__makeNative;
        r5 = Reflect.apply(r5, r4, []);
      }
      return r4;
    }, env);
  }

  // F4987 · setValue
  function make4987(env) {
    return H.capture(function setValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = this;
      r2 = env;
      r3 = H.scope(null);
      r3[2] = r4;
      r1 = false;
      r3[1] = r1;
      r5 = r4.__isNative;
      if (r5) {
        r5 = r4.__getNativeTag;
        r8 = Reflect.apply(r5, r4, []);
        r7 = r2[4];
        r6 = r7.setWaitingForIdentifier;
        r5 = r8.toString;
        r5 = Reflect.apply(r5, r8, []);
        r5 = Reflect.apply(r6, r7, [r5]);
      }
      r6 = arg1;
      r5 = r2[6];
      r0 = 0;
      r5 = Reflect.apply(r5, r0, [r6]);
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = r2[5];
      }
      r3[0] = r5;
      r6 = r4._withSuspendedCallbacks;
      r5 = make19669(r3);
      r5 = Reflect.apply(r6, r4, [r5]);
      r5 = r4.__isNative;
      if (!(r5)) {
        r5 = r2[3];
        r5 = r5.flushValue;
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r4]);
      } else {
        r5 = r4.__getNativeTag;
        r6 = Reflect.apply(r5, r4, []);
        r1 = r3[1];
        if (r1) {
          r7 = r2[4];
          r5 = r7.updateAnimatedNodeConfig;
          r3 = r4.__getNativeConfig;
          r3 = Reflect.apply(r3, r4, []);
          r3 = Reflect.apply(r5, r7, [r6, r3]);
        }
        r5 = r2[4];
        r3 = r5.unsetWaitingForIdentifier;
        r2 = r6.toString;
        r2 = Reflect.apply(r2, r6, []);
        r2 = Reflect.apply(r3, r5, [r2]);
      }
      r3 = r4.__callListeners;
      r2 = r4.__getValue;
      r2 = Reflect.apply(r2, r4, []);
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4988 · setOffset
  function make4988(env) {
    return H.capture(function setOffset(arg1) {
      "use strict";
      const get_r = this.r;
      const get_setOffset = get_r.setOffset;
      const get_r2 = arg1.r;
      Reflect.apply(get_setOffset, get_r, [get_r2]);
      const get_g = this.g;
      const get_setOffset2 = get_g.setOffset;
      const get_g2 = arg1.g;
      Reflect.apply(get_setOffset2, get_g, [get_g2]);
      const get_b = this.b;
      const get_setOffset3 = get_b.setOffset;
      const get_b2 = arg1.b;
      Reflect.apply(get_setOffset3, get_b, [get_b2]);
      const get_a = this.a;
      const get_setOffset4 = get_a.setOffset;
      const get_a2 = arg1.a;
      Reflect.apply(get_setOffset4, get_a, [get_a2]);
      return void 0;
    }, env);
  }

  // F4989 · flattenOffset
  function make4989(env) {
    return H.capture(function flattenOffset() {
      "use strict";
      const get_r = this.r;
      const get_flattenOffset = get_r.flattenOffset;
      Reflect.apply(get_flattenOffset, get_r, []);
      const get_g = this.g;
      const get_flattenOffset2 = get_g.flattenOffset;
      Reflect.apply(get_flattenOffset2, get_g, []);
      const get_b = this.b;
      const get_flattenOffset3 = get_b.flattenOffset;
      Reflect.apply(get_flattenOffset3, get_b, []);
      const get_a = this.a;
      const get_flattenOffset4 = get_a.flattenOffset;
      Reflect.apply(get_flattenOffset4, get_a, []);
      return void 0;
    }, env);
  }

  // F4990 · extractOffset
  function make4990(env) {
    return H.capture(function extractOffset() {
      "use strict";
      const get_r = this.r;
      const get_extractOffset = get_r.extractOffset;
      Reflect.apply(get_extractOffset, get_r, []);
      const get_g = this.g;
      const get_extractOffset2 = get_g.extractOffset;
      Reflect.apply(get_extractOffset2, get_g, []);
      const get_b = this.b;
      const get_extractOffset3 = get_b.extractOffset;
      Reflect.apply(get_extractOffset3, get_b, []);
      const get_a = this.a;
      const get_extractOffset4 = get_a.extractOffset;
      Reflect.apply(get_extractOffset4, get_a, []);
      return void 0;
    }, env);
  }

  // F4991 · stopAnimation
  function make4991(env) {
    return H.capture(function stopAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r2 = arg1;
      r4 = r3.r;
      r1 = r4.stopAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.g;
      r1 = r4.stopAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.b;
      r1 = r4.stopAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.a;
      r1 = r4.stopAnimation;
      r1 = Reflect.apply(r1, r4, []);
      if (r2) {
        r1 = r3.__getValue;
        r1 = Reflect.apply(r1, r3, []);
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4992 · resetAnimation
  function make4992(env) {
    return H.capture(function resetAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r2 = arg1;
      r4 = r3.r;
      r1 = r4.resetAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.g;
      r1 = r4.resetAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.b;
      r1 = r4.resetAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.a;
      r1 = r4.resetAnimation;
      r1 = Reflect.apply(r1, r4, []);
      if (r2) {
        r1 = r3.__getValue;
        r1 = Reflect.apply(r1, r3, []);
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4993 · __getValue
  function make4993(env) {
    return H.capture(function __getValue() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r1 = this;
      r2 = r1.nativeColor;
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = r1.r;
        r2 = r3.__getValue;
        r17 = Reflect.apply(r2, r3, []);
        r3 = r1.g;
        r2 = r3.__getValue;
        r15 = Reflect.apply(r2, r3, []);
        r3 = r1.b;
        r2 = r3.__getValue;
        r13 = Reflect.apply(r2, r3, []);
        r3 = r1.a;
        r2 = r3.__getValue;
        r11 = Reflect.apply(r2, r3, []);
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r5 = r2.concat;
        r10 = ")";
        r3 = ", ";
        r18 = "rgba(";
        r16 = r3;
        r14 = r3;
        r12 = r3;
        r2 = Reflect.apply(r5, r18, [r17, r16, r15, r14, r13, r12, r11, r10]);
        return r2;
      }
      r1 = r1.nativeColor;
      return r1;
    }, env);
  }

  // F4994 · __attach
  function make4994(env) {
    return H.capture(function __attach() {
      "use strict";
      const get_r = this.r;
      const get___addChild = get_r.__addChild;
      Reflect.apply(get___addChild, get_r, [this]);
      const get_g = this.g;
      const get___addChild2 = get_g.__addChild;
      Reflect.apply(get___addChild2, get_g, [this]);
      const get_b = this.b;
      const get___addChild3 = get_b.__addChild;
      Reflect.apply(get___addChild3, get_b, [this]);
      const get_a = this.a;
      const get___addChild4 = get_a.__addChild;
      Reflect.apply(get___addChild4, get_a, [this]);
      const value = env[7];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__attach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F4995 · __detach
  function make4995(env) {
    return H.capture(function __detach() {
      "use strict";
      const get_r = this.r;
      const get___removeChild = get_r.__removeChild;
      Reflect.apply(get___removeChild, get_r, [this]);
      const get_g = this.g;
      const get___removeChild2 = get_g.__removeChild;
      Reflect.apply(get___removeChild2, get_g, [this]);
      const get_b = this.b;
      const get___removeChild3 = get_b.__removeChild;
      Reflect.apply(get___removeChild3, get_b, [this]);
      const get_a = this.a;
      const get___removeChild4 = get_a.__removeChild;
      Reflect.apply(get___removeChild4, get_a, [this]);
      const value = env[7];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__detach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F4996 · _withSuspendedCallbacks
  function make4996(env) {
    return H.capture(function _withSuspendedCallbacks(arg1) {
      "use strict";
      const get__suspendCallbacks = this._suspendCallbacks;
      const value = H.inc(get__suspendCallbacks);
      this._suspendCallbacks = value;
      arg1();
      const get__suspendCallbacks2 = this._suspendCallbacks;
      const value2 = H.dec(get__suspendCallbacks2);
      this._suspendCallbacks = value2;
      return void 0;
    }, env);
  }

  // F4997 · __callListeners
  function make4997(env) {
    return H.capture(function __callListeners(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = this;
      r2 = r4._suspendCallbacks;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = env;
        r3 = arg1;
        r2 = r2[7];
        r2 = H.proto(r2);
        r2 = Reflect.get(r2, "__callListeners", r4);
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F4998 · __makeNative
  function make4998(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      const get_r = this.r;
      const get___makeNative = get_r.__makeNative;
      Reflect.apply(get___makeNative, get_r, [arg1]);
      const get_g = this.g;
      const get___makeNative2 = get_g.__makeNative;
      Reflect.apply(get___makeNative2, get_g, [arg1]);
      const get_b = this.b;
      const get___makeNative3 = get_b.__makeNative;
      Reflect.apply(get___makeNative3, get_b, [arg1]);
      const get_a = this.a;
      const get___makeNative4 = get_a.__makeNative;
      Reflect.apply(get___makeNative4, get_a, [arg1]);
      const value = env[7];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__makeNative", this);
      Reflect.apply(value3, this, [arg1]);
      return void 0;
    }, env);
  }

  // F4999 · __getNativeConfig
  function make4999(env) {
    return H.capture(function __getNativeConfig() {
      "use strict";
      const value = {type: "color", r: null, g: null, b: null, a: null, nativeColor: null, debugID: null};
      const get_r = this.r;
      const get___getNativeTag = get_r.__getNativeTag;
      const value2 = Reflect.apply(get___getNativeTag, get_r, []);
      value.r = value2;
      const get_g = this.g;
      const get___getNativeTag2 = get_g.__getNativeTag;
      const value3 = Reflect.apply(get___getNativeTag2, get_g, []);
      value.g = value3;
      const get_b = this.b;
      const get___getNativeTag3 = get_b.__getNativeTag;
      const value4 = Reflect.apply(get___getNativeTag3, get_b, []);
      value.b = value4;
      const get_a = this.a;
      const get___getNativeTag4 = get_a.__getNativeTag;
      const value5 = Reflect.apply(get___getNativeTag4, get_a, []);
      value.a = value5;
      const get_nativeColor = this.nativeColor;
      value.nativeColor = get_nativeColor;
      const get___getDebugID = this.__getDebugID;
      const value6 = Reflect.apply(get___getDebugID, this, []);
      value.debugID = value6;
      return value;
    }, env);
  }

  // F19669
  function make19669(env) {
    return H.capture(function fn19669() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r1 = null;
            r0 = r5 != r1;
            if (!r0) { block = 21; continue; }
            r0 = typeof r5 === "object";
          case 21:
            if (!r0) { block = 35; continue; }
            r4 = r5.r;
            r0 = typeof r4 === "number";
          case 35:
            if (!r0) { block = 49; continue; }
            r4 = r5.g;
            r0 = typeof r4 === "number";
          case 49:
            if (!r0) { block = 63; continue; }
            r4 = r5.b;
            r0 = typeof r4 === "number";
          case 63:
            if (!r0) { block = 77; continue; }
            r4 = r5.a;
            r0 = typeof r4 === "number";
          case 77:
            r4 = r3[2];
            if (r0) { block = 111; continue; }
            r6 = r4.nativeColor;
            if (r6 === r5) { block = 225; continue; }
            r4.nativeColor = r5;
            r0 = true;
            r3[1] = r0;
            block = 225; continue;
          case 111:
            r8 = r4.r;
            r7 = r8.setValue;
            r6 = r5.r;
            r6 = Reflect.apply(r7, r8, [r6]);
            r8 = r4.g;
            r7 = r8.setValue;
            r6 = r5.g;
            r6 = Reflect.apply(r7, r8, [r6]);
            r8 = r4.b;
            r7 = r8.setValue;
            r6 = r5.b;
            r6 = Reflect.apply(r7, r8, [r6]);
            r7 = r4.a;
            r6 = r7.setValue;
            r5 = r5.a;
            r5 = Reflect.apply(r6, r7, [r5]);
            r5 = r4.nativeColor;
            if (r5 == r1) { block = 225; continue; }
            r4.nativeColor = r1;
            r1 = true;
            r3[1] = r1;
          case 225:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  return make312(void 0);
};
