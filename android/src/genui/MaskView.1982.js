// Metro 1982 · MaskView
module.exports = function(H) {
  // F1983
  function make1983(env) {
    return H.capture(function module1982(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MASK_NATIVE_ID_PREFIX = void 0;
      exports.MaskView = void 0;
      exports.default = void 0;
      exports.normalizeMaskColor = make13877(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[0] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[1] = imported4;
      exports.MASK_NATIVE_ID_PREFIX = "rn-view-shot-mask";
      scope[2] = "rn-view-shot-mask";
      const get_forwardRef = value4.forwardRef;
      const fn_MaskView = make13878(scope);
      const value7 = get_forwardRef(fn_MaskView);
      exports.MaskView = value7;
      exports.default = value7;
      return void 0;
    }, env);
  }

  // F13877 · normalizeMaskColor
  function make13877(env) {
    return H.capture(function normalizeMaskColor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg1;
      r2 = void 0;
      if (!(r5 === r2)) {
        r3 = null;
        if (!(r5 === r3)) {
          r4 = env;
          r4 = r4[0];
          r4 = r4.processColor;
          r4 = Reflect.apply(r4, r2, [r5]);
          if (!(!(typeof r4 === "number"))) {
            r1 = r4 >>> 0;
            r4 = r1.toString;
            r0 = 16;
            r6 = Reflect.apply(r4, r1, [r0]);
            r5 = r6.padStart;
            r4 = "0";
            r0 = 8;
            r4 = Reflect.apply(r5, r6, [r0, r4]);
            return r4;
          }
          r4 = "ff000000";
          return r4;
        }
      }
      r4 = "ff000000";
      return r4;
    }, env);
  }

  // F13878 · MaskView
  function make13878(env) {
    return H.capture(function MaskView(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r10 = arg1;
      r6 = r10.maskColor;
      r3 = void 0;
      if (!(!(r6 === r3))) {
        r6 = "#000000";
      }
      r8 = env;
      r9 = r10.style;
      r7 = r10.children;
      r16 = {};
      r2 = null;
      r14 = Object.setPrototypeOf({maskColor: 0, style: 0, children: 0}, r2);
      r15 = r10;
      r11 = H.spread(r16, r15, r14);
      r5 = "ff000000";
      r13 = r5;
      if (!(r6 === r3)) {
        r13 = r5;
        if (!(r6 === r2)) {
          r4 = r8[0];
          r4 = r4.processColor;
          r4 = Reflect.apply(r4, r3, [r6]);
          r13 = r5;
          if (!(!(typeof r4 === "number"))) {
            r1 = r4 >>> 0;
            r4 = r1.toString;
            r0 = 16;
            r6 = Reflect.apply(r4, r1, [r0]);
            r5 = r6.padStart;
            r4 = "0";
            r0 = 8;
            r13 = Reflect.apply(r5, r6, [r0, r4]);
          }
        }
      }
      r10 = arg2;
      r4 = r8[1];
      r6 = r4.jsx;
      r4 = r8[0];
      r5 = r4.View;
      r4 = {};
      r16 = r4;
      r15 = r11;
      r11 = H.spread(r16, r15);
      H.own(r4, "ref", r10);
      r2 = false;
      H.own(r4, "collapsable", r2);
      r12 = r8[2];
      r8 = globalThis;
      r8 = H.globalValue("HermesInternal");
      r11 = r8.concat;
      r10 = ":";
      r8 = "";
      r8 = Reflect.apply(r11, r8, [r12, r10, r13]);
      H.own(r4, "nativeID", r8);
      r8 = [];
      r10 = {overflow: "hidden"};
      r8[0] = r10;
      r8[1] = r9;
      r9 = {overflow: "hidden"};
      r8[2] = r9;
      H.own(r4, "style", r8);
      H.own(r4, "children", r7);
      r4 = Reflect.apply(r6, r3, [r5, r4]);
      return r4;
    }, env);
  }

  return make1983(void 0);
};
