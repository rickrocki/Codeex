// Metro 308 · AnimatedValueXY
module.exports = function(H) {
  // F309
  function make309(env) {
    return H.capture(function module308(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = H.scope(env);
      r8 = metroRequire;
      r3 = exports;
      r4 = dependencies;
      r2 = globalThis;
      r9 = H.globalValue("Object");
      r7 = r9.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r9, [r3, r6, r2]);
      r1 = void 0;
      r3.default = r1;
      r2 = r4[0];
      r7 = Reflect.apply(r8, r1, [r2]);
      r6 = r7.default;
      r2 = r4[1];
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r5[0] = r2;
      r2 = r4[0];
      r7 = Reflect.apply(r8, r1, [r2]);
      r6 = r7.default;
      r2 = r4[2];
      r2 = Reflect.apply(r8, r1, [r2]);
      r2 = Reflect.apply(r6, r7, [r2]);
      r6 = r4[0];
      r7 = Reflect.apply(r8, r1, [r6]);
      r6 = r7.default;
      r4 = r4[3];
      r4 = Reflect.apply(r8, r1, [r4]);
      r4 = Reflect.apply(r6, r7, [r4]);
      r5[1] = r4;
      r0 = 1;
      r5[2] = r0;
      r2 = r2.default;
      r2 = H.derived(make4959(r5), r2); r4 = r2.prototype;
      r7 = "setValue";
      r6 = make4960(r1);
      H.own(r4, r7, r6, false);
      r7 = "setOffset";
      r6 = make4961(r1);
      H.own(r4, r7, r6, false);
      r7 = "flattenOffset";
      r6 = make4962(r1);
      H.own(r4, r7, r6, false);
      r7 = "extractOffset";
      r6 = make4963(r1);
      H.own(r4, r7, r6, false);
      r7 = "__getValue";
      r6 = make4964(r1);
      H.own(r4, r7, r6, false);
      r7 = "resetAnimation";
      r6 = make4965(r1);
      H.own(r4, r7, r6, false);
      r7 = "stopAnimation";
      r6 = make4966(r1);
      H.own(r4, r7, r6, false);
      r7 = "addListener";
      r6 = make4967(r5);
      H.own(r4, r7, r6, false);
      r7 = "removeListener";
      r6 = make4968(r1);
      H.own(r4, r7, r6, false);
      r7 = "removeAllListeners";
      r6 = make4969(r1);
      H.own(r4, r7, r6, false);
      r7 = "getLayout";
      r6 = make4970(r1);
      H.own(r4, r7, r6, false);
      r7 = "getTranslateTransform";
      r6 = make4971(r1);
      H.own(r4, r7, r6, false);
      r7 = "__attach";
      r6 = make4972(r5);
      H.own(r4, r7, r6, false);
      r7 = "__detach";
      r6 = make4973(r5);
      H.own(r4, r7, r6, false);
      r7 = "__makeNative";
      r6 = make4974(r5);
      H.own(r4, r7, r6, false);
      r5[4] = r2;
      r5[3] = r4;
      r3.default = r2;
      return r1;
    }, env);
  }

  // F4959 · AnimatedValueXY
  function make4959(env) {
    return H.capture(function AnimatedValueXY(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r3 = arg2;
            r7 = new.target;
            r2 = r4[4];
            r2 = H.proto(r2);
            r6 = void 0;
            r12 = r6;
            r11 = r3;
            r2 = Reflect.construct(r2, [r11], r7);
            r7 = H.EMPTY;
            if (r7 !== H.EMPTY) H.invalid('Repeated super call');
            if (r5) { block = 51; continue; }
            r5 = {x: 0, y: 0};
          case 51:
            r2 = H.isObject(r2) ? r2 : r6;
            r8 = r5.x;
            r6 = r5.y;
            if (!(typeof r8 === "number")) { block = 81; continue; }
            if (typeof r6 === "number") { block = 143; continue; }
          case 81:
            r5 = r4[1];
            r7 = r5.default;
            r5 = r4[0];
            r9 = r5.default;
            r0 = r8 instanceof r9;
            if (!r0) { block = 115; continue; }
            r5 = r5.default;
            r0 = r6 instanceof r5;
          case 115:
            r5 = "AnimatedValueXY must be initialized with an object of numbers or AnimatedValues.";
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r0, r5]);
            r2.x = r8;
            r2.y = r6;
            block = 205; continue;
          case 143:
            r4 = r4[0];
            r5 = r4.default;
            r7 = void 0;
            r12 = r7;
            r11 = r8;
            r5 = Reflect.construct(r5, [r11]);
            r5 = H.isObject(r5) ? r5 : r7;
            r2.x = r5;
            r4 = r4.default;
            r5 = void 0;
            r12 = r5;
            r11 = r6;
            r4 = Reflect.construct(r4, [r11]);
            r4 = H.isObject(r4) ? r4 : r5;
            r2.y = r4;
          case 205:
            r4 = {};
            r2._listeners = r4;
            if (!r3) { block = 235; continue; }
            r3 = r3.useNativeDriver;
            if (!r3) { block = 235; continue; }
            r3 = r2.__makeNative;
            r3 = Reflect.apply(r3, r2, []);
          case 235:
            return r2;
        }
      }
    }, env);
  }

  // F4960 · setValue
  function make4960(env) {
    return H.capture(function setValue(arg1) {
      "use strict";
      const get_x = this.x;
      const get_setValue = get_x.setValue;
      const get_x2 = arg1.x;
      Reflect.apply(get_setValue, get_x, [get_x2]);
      const get_y = this.y;
      const get_setValue2 = get_y.setValue;
      const get_y2 = arg1.y;
      Reflect.apply(get_setValue2, get_y, [get_y2]);
      return void 0;
    }, env);
  }

  // F4961 · setOffset
  function make4961(env) {
    return H.capture(function setOffset(arg1) {
      "use strict";
      const get_x = this.x;
      const get_setOffset = get_x.setOffset;
      const get_x2 = arg1.x;
      Reflect.apply(get_setOffset, get_x, [get_x2]);
      const get_y = this.y;
      const get_setOffset2 = get_y.setOffset;
      const get_y2 = arg1.y;
      Reflect.apply(get_setOffset2, get_y, [get_y2]);
      return void 0;
    }, env);
  }

  // F4962 · flattenOffset
  function make4962(env) {
    return H.capture(function flattenOffset() {
      "use strict";
      const get_x = this.x;
      const get_flattenOffset = get_x.flattenOffset;
      Reflect.apply(get_flattenOffset, get_x, []);
      const get_y = this.y;
      const get_flattenOffset2 = get_y.flattenOffset;
      Reflect.apply(get_flattenOffset2, get_y, []);
      return void 0;
    }, env);
  }

  // F4963 · extractOffset
  function make4963(env) {
    return H.capture(function extractOffset() {
      "use strict";
      const get_x = this.x;
      const get_extractOffset = get_x.extractOffset;
      Reflect.apply(get_extractOffset, get_x, []);
      const get_y = this.y;
      const get_extractOffset2 = get_y.extractOffset;
      Reflect.apply(get_extractOffset2, get_y, []);
      return void 0;
    }, env);
  }

  // F4964 · __getValue
  function make4964(env) {
    return H.capture(function __getValue() {
      "use strict";
      const value = {x: null, y: null};
      const get_x = this.x;
      const get___getValue = get_x.__getValue;
      const value2 = Reflect.apply(get___getValue, get_x, []);
      value.x = value2;
      const get_y = this.y;
      const get___getValue2 = get_y.__getValue;
      const value3 = Reflect.apply(get___getValue2, get_y, []);
      value.y = value3;
      return value;
    }, env);
  }

  // F4965 · resetAnimation
  function make4965(env) {
    return H.capture(function resetAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r2 = arg1;
      r4 = r3.x;
      r1 = r4.resetAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.y;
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

  // F4966 · stopAnimation
  function make4966(env) {
    return H.capture(function stopAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r2 = arg1;
      r4 = r3.x;
      r1 = r4.stopAnimation;
      r1 = Reflect.apply(r1, r4, []);
      r4 = r3.y;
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

  // F4967 · addListener
  function make4967(env) {
    return H.capture(function addListener(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[1] = this;
      scope[0] = arg1;
      const global_String = H.globalValue("String");
      const value = env[2];
      const value2 = H.numeric(value);
      const value3 = H.inc(value2);
      env[2] = value3;
      const value4 = global_String(value2);
      const fn_jointCallback = make19667(scope);
      const get__listeners = this._listeners;
      const value5 = {x: null, y: null};
      const get_x = this.x;
      const get_addListener = get_x.addListener;
      const value6 = Reflect.apply(get_addListener, get_x, [fn_jointCallback]);
      value5.x = value6;
      const get_y = this.y;
      const get_addListener2 = get_y.addListener;
      const value7 = Reflect.apply(get_addListener2, get_y, [fn_jointCallback]);
      value5.y = value7;
      get__listeners[value4] = value5;
      return value4;
    }, env);
  }

  // F4968 · removeListener
  function make4968(env) {
    return H.capture(function removeListener(arg1) {
      "use strict";
      const get_x = this.x;
      const get_removeListener = get_x.removeListener;
      const get__listeners = this._listeners;
      const value = get__listeners[arg1];
      const get_x2 = value.x;
      Reflect.apply(get_removeListener, get_x, [get_x2]);
      const get_y = this.y;
      const get_removeListener2 = get_y.removeListener;
      const get__listeners2 = this._listeners;
      const value2 = get__listeners2[arg1];
      const get_y2 = value2.y;
      Reflect.apply(get_removeListener2, get_y, [get_y2]);
      const get__listeners3 = this._listeners;
      delete get__listeners3[arg1];
      return void 0;
    }, env);
  }

  // F4969 · removeAllListeners
  function make4969(env) {
    return H.capture(function removeAllListeners() {
      "use strict";
      const get_x = this.x;
      const get_removeAllListeners = get_x.removeAllListeners;
      Reflect.apply(get_removeAllListeners, get_x, []);
      const get_y = this.y;
      const get_removeAllListeners2 = get_y.removeAllListeners;
      Reflect.apply(get_removeAllListeners2, get_y, []);
      const value = {};
      this._listeners = value;
      return void 0;
    }, env);
  }

  // F4970 · getLayout
  function make4970(env) {
    return H.capture(function getLayout() {
      "use strict";
      const value = {left: null, top: null};
      const get_x = this.x;
      value.left = get_x;
      const get_y = this.y;
      value.top = get_y;
      return value;
    }, env);
  }

  // F4971 · getTranslateTransform
  function make4971(env) {
    return H.capture(function getTranslateTransform() {
      "use strict";
      const value = {translateX: null};
      const get_x = this.x;
      value.translateX = get_x;
      const value2 = [];
      value2[0] = value;
      const value3 = {translateY: null};
      const get_y = this.y;
      value3.translateY = get_y;
      value2[1] = value3;
      return value2;
    }, env);
  }

  // F4972 · __attach
  function make4972(env) {
    return H.capture(function __attach() {
      "use strict";
      const get_x = this.x;
      const get___addChild = get_x.__addChild;
      Reflect.apply(get___addChild, get_x, [this]);
      const get_y = this.y;
      const get___addChild2 = get_y.__addChild;
      Reflect.apply(get___addChild2, get_y, [this]);
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__attach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F4973 · __detach
  function make4973(env) {
    return H.capture(function __detach() {
      "use strict";
      const get_x = this.x;
      const get___removeChild = get_x.__removeChild;
      Reflect.apply(get___removeChild, get_x, [this]);
      const get_y = this.y;
      const get___removeChild2 = get_y.__removeChild;
      Reflect.apply(get___removeChild2, get_y, [this]);
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__detach", this);
      Reflect.apply(value3, this, []);
      return void 0;
    }, env);
  }

  // F4974 · __makeNative
  function make4974(env) {
    return H.capture(function __makeNative(arg1) {
      "use strict";
      const get_x = this.x;
      const get___makeNative = get_x.__makeNative;
      Reflect.apply(get___makeNative, get_x, [arg1]);
      const get_y = this.y;
      const get___makeNative2 = get_y.__makeNative;
      Reflect.apply(get___makeNative2, get_y, [arg1]);
      const value = env[3];
      const value2 = H.proto(value);
      const value3 = Reflect.get(value2, "__makeNative", this);
      Reflect.apply(value3, this, [arg1]);
      return void 0;
    }, env);
  }

  // F19667 · jointCallback
  function make19667(env) {
    return H.capture(function jointCallback() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const get___getValue = value2.__getValue;
      const value3 = Reflect.apply(get___getValue, value2, []);
      value(value3);
      return void 0;
    }, env);
  }

  return make309(void 0);
};
