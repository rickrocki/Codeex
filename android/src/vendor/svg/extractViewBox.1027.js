// Metro 1027 · extractViewBox
module.exports = function(H) {
  // F1028
  function make1028(env) {
    return H.capture(function module1027(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.alignEnum = void 0;
      exports.default = make7925(scope);
      exports.meetOrSliceTypes = void 0;
      const value2 = {meet: 0, slice: 1, none: 2};
      exports.meetOrSliceTypes = value2;
      scope[0] = value2;
      const value3 = ["xMinYMin", "xMidYMin", "xMaxYMin", "xMinYMid", "xMidYMid", "xMaxYMid", "xMinYMax", "xMidYMax", "xMaxYMax", "none"];
      const get_reduce = value3.reduce;
      const value4 = {};
      const value5 = make7926(void 0);
      const value6 = Reflect.apply(get_reduce, value3, [value5, value4]);
      exports.alignEnum = value6;
      scope[1] = value6;
      const value7 = new RegExp("\\s+", "");
      scope[2] = value7;
      return void 0;
    }, env);
  }

  // F7925 · extractViewBox
  function make7925(env) {
    return H.capture(function extractViewBox(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = arg1;
      r5 = r2.viewBox;
      r6 = r2.preserveAspectRatio;
      if (!(r5)) {
        r1 = null;
        return r1;
      }
      r3 = env;
      r2 = globalThis;
      r7 = H.globalValue("Array");
      r4 = r7.isArray;
      r4 = Reflect.apply(r4, r7, [r5]);
      r7 = r5;
      if (!(r4)) {
        r4 = r5.trim;
        r9 = Reflect.apply(r4, r5, []);
        r8 = r9.replace;
        r5 = " ";
        r4 = new RegExp(",", "g");
        r8 = Reflect.apply(r8, r9, [r4, r5]);
        r5 = r8.split;
        r4 = r3[2];
        r7 = Reflect.apply(r5, r8, [r4]);
      }
      r5 = r7.map;
      r4 = H.globalValue("Number");
      r5 = Reflect.apply(r5, r7, [r4]);
      r4 = r5.length;
      r0 = 4;
      if (!(!(r4 === r0))) {
        r4 = r5.some;
        r2 = H.globalValue("isNaN");
        r2 = Reflect.apply(r4, r5, [r2]);
        if (!(r2)) {
          if (!(r6)) {
            r2 = [];
          } else {
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
            r6 = r7.split;
            r4 = r3[2];
            r2 = Reflect.apply(r6, r7, [r4]);
          }
          r6 = r2[0];
          r4 = r2[1];
          r2 = {minX: null, minY: null, vbWidth: null, vbHeight: null, align: null, meetOrSlice: null};
          r7 = r5[0];
          r2.minX = r7;
          r7 = r5[1];
          r2.minY = r7;
          r7 = r5[2];
          r2.vbWidth = r7;
          r5 = r5[3];
          r2.vbHeight = r5;
          r5 = r3[1];
          r5 = r5[r6];
          if (!(r5)) {
            r5 = "xMidYMid";
          }
          r2.align = r5;
          r3 = r3[0];
          r3 = r3[r4];
          if (!(r3)) {
            r3 = 0;
          }
          r2.meetOrSlice = r3;
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F7926
  function make7926(env) {
    return H.capture(function fn7926(arg1, arg2) {
      arg1[arg2] = arg2;
      return arg1;
    }, env);
  }

  return make1028(void 0);
};
