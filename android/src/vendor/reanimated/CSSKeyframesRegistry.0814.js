// Metro 814 · CSSKeyframesRegistry
module.exports = function(H) {
  // F815
  function make815(env) {
    return H.capture(function module814(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = H.scope(env);
      r1 = metroRequire;
      r4[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r4[1] = r1;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r7, [r2, r5, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = make7102(r0); r5 = r1.prototype;
      r6 = r5;
      r7 = "get";
      r5 = make7103(r0);
      H.own(r6, r7, r5, false);
      r7 = "add";
      r5 = make7104(r4);
      H.own(r6, r7, r5, false);
      r5 = "remove";
      r4 = make7105(r4);
      H.own(r6, r5, r4, false);
      r5 = "clear";
      r4 = make7106(r0);
      H.own(r6, r5, r4, false);
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({cssTextToNames_: null, nameToKeyframes_: null}, r1);
      r4 = H.globalValue("Map");
      r5 = void 0;
      r11 = r5;
      r4 = Reflect.construct(r4, []);
      r4 = H.isObject(r4) ? r4 : r5;
      r1.cssTextToNames_ = r4;
      r3 = H.globalValue("Map");
      r4 = void 0;
      r11 = r4;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r4;
      r1.nameToKeyframes_ = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7102 · CSSKeyframesRegistry
  function make7102(env) {
    return H.capture(function CSSKeyframesRegistry() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({cssTextToNames_: null, nameToKeyframes_: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value.cssTextToNames_ = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value.nameToKeyframes_ = value5;
      return value;
    }, env);
  }

  // F7103 · get
  function make7103(env) {
    return H.capture(function get(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r6 = arg1;
      r3 = r4.nameToKeyframes_;
      r2 = r3.get;
      r2 = Reflect.apply(r2, r3, [r6]);
      if (!(r2)) {
        r5 = r4.cssTextToNames_;
        r3 = r5.get;
        r7 = Reflect.apply(r3, r5, [r6]);
        r0 = null;
        r1 = r7 == r0;
        r3 = void 0;
        r6 = void 0;
        if (!(r1)) {
          r5 = r7.values;
          r7 = Reflect.apply(r5, r7, []);
          r5 = r7.next;
          r5 = Reflect.apply(r5, r7, []);
          r6 = r5.value;
        }
        if (!(r6)) {
          return r3;
        }
        r5 = r4.nameToKeyframes_;
        r4 = r5.get;
        r4 = Reflect.apply(r4, r5, [r6]);
        r0 = r4 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r4.keyframesRule;
        }
        return r3;
      }
      r2 = r2.keyframesRule;
      return r2;
    }, env);
  }

  // F7104 · add
  function make7104(env) {
    return H.capture(function add(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r6 = this;
      r3 = arg1;
      r8 = arg3;
      r7 = r6.nameToKeyframes_;
      r5 = r7.get;
      r4 = r3.name;
      r7 = Reflect.apply(r5, r7, [r4]);
      r1 = null;
      r2 = r7 == r1;
      r0 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r4 = r7.usedBy;
        r5 = r4[r8];
      }
      r4 = arg2;
      if (!(r5)) {
        if (!(r7)) {
          r12 = r6.nameToKeyframes_;
          r11 = r12.set;
          r10 = r3.name;
          r9 = {keyframesRule: null, usedBy: null};
          r9.keyframesRule = r3;
          r13 = {};
          r14 = globalThis;
          r16 = H.globalValue("Set");
          r14 = [];
          r14[0] = r4;
          r15 = void 0;
          r20 = r15;
          r19 = r14;
          r14 = Reflect.construct(r16, [r19]);
          r14 = H.isObject(r14) ? r14 : r15;
          H.own(r13, r8, r14, true);
          r9.usedBy = r13;
          r9 = Reflect.apply(r11, r12, [r10, r9]);
        } else {
          r9 = r7.usedBy;
          r7 = globalThis;
          r11 = H.globalValue("Set");
          r7 = [];
          r7[0] = r4;
          r10 = void 0;
          r20 = r10;
          r19 = r7;
          r7 = Reflect.construct(r11, [r19]);
          r7 = H.isObject(r7) ? r7 : r10;
          r9[r8] = r7;
        }
        r10 = r6.cssTextToNames_;
        r9 = r10.has;
        r7 = r3.cssText;
        r7 = Reflect.apply(r9, r10, [r7]);
        if (!(r7)) {
          r11 = r6.cssTextToNames_;
          r10 = r11.set;
          r9 = r3.cssText;
          r7 = globalThis;
          r7 = H.globalValue("Set");
          r12 = void 0;
          r20 = r12;
          r7 = Reflect.construct(r7, []);
          r7 = H.isObject(r7) ? r7 : r12;
          r7 = Reflect.apply(r10, r11, [r9, r7]);
        }
        r9 = r6.cssTextToNames_;
        r7 = r9.get;
        r6 = r3.cssText;
        r9 = Reflect.apply(r7, r9, [r6]);
        if (!(r9 == r1)) {
          r7 = r9.add;
          r6 = r3.name;
          r6 = Reflect.apply(r7, r9, [r6]);
        }
        r6 = env;
        r7 = r3.getNormalizedKeyframesConfig;
        r7 = Reflect.apply(r7, r3, [r8]);
        r9 = r6[0];
        r6 = r6[1];
        r6 = r6[0];
        r6 = Reflect.apply(r9, r0, [r6]);
        r6 = r6.registerCSSKeyframes;
        r3 = r3.name;
        r3 = Reflect.apply(r6, r0, [r3, r8, r7]);
        return r0;
      }
      r3 = r5.add;
      r3 = Reflect.apply(r3, r5, [r4]);
      return r0;
    }, env);
  }

  // F7105 · remove
  function make7105(env) {
    return H.capture(function remove(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r6 = arg1;
      r4 = r3.nameToKeyframes_;
      r2 = r4.get;
      r2 = Reflect.apply(r2, r4, [r6]);
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r8 = arg2;
      r5 = arg3;
      r4 = r2.usedBy;
      r4 = r4[r5];
      r7 = r4.delete;
      r7 = Reflect.apply(r7, r4, [r8]);
      r4 = r4.size;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r4 = env;
        r7 = r2.usedBy;
        r1 = delete r7[r5];
        r7 = r4[0];
        r4 = r4[1];
        r4 = r4[0];
        r1 = void 0;
        r4 = Reflect.apply(r7, r1, [r4]);
        r4 = r4.unregisterCSSKeyframes;
        r4 = Reflect.apply(r4, r1, [r6, r5]);
      }
      r4 = globalThis;
      r7 = H.globalValue("Object");
      r5 = r7.keys;
      r4 = r2.usedBy;
      r4 = Reflect.apply(r5, r7, [r4]);
      r4 = r4.length;
      if (!(!(r4 === r0))) {
        r5 = r3.nameToKeyframes_;
        r4 = r5.delete;
        r4 = Reflect.apply(r4, r5, [r6]);
        r7 = r3.cssTextToNames_;
        r5 = r7.get;
        r4 = r2.keyframesRule;
        r4 = r4.cssText;
        r4 = Reflect.apply(r5, r7, [r4]);
        if (r4) {
          r5 = r4.delete;
          r5 = Reflect.apply(r5, r4, [r6]);
          r4 = r4.size;
          if (!(!(r4 === r0))) {
            r4 = r3.cssTextToNames_;
            r3 = r4.delete;
            r2 = r2.keyframesRule;
            r2 = r2.cssText;
            r2 = Reflect.apply(r3, r4, [r2]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F7106 · clear
  function make7106(env) {
    return H.capture(function clear() {
      "use strict";
      const get_nameToKeyframes_ = this.nameToKeyframes_;
      const get_clear = get_nameToKeyframes_.clear;
      Reflect.apply(get_clear, get_nameToKeyframes_, []);
      const get_cssTextToNames_ = this.cssTextToNames_;
      const get_clear2 = get_cssTextToNames_.clear;
      Reflect.apply(get_clear2, get_cssTextToNames_, []);
      return void 0;
    }, env);
  }

  return make815(void 0);
};
