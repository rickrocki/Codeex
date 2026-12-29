// Metro 924 · AnimatedText
module.exports = function(H) {
  // F925
  function make925(env) {
    return H.capture(function module924(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AnimatedText = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_createAnimatedComponent = imported3.createAnimatedComponent;
      const get_Text = imported2.Text;
      const value5 = get_createAnimatedComponent(get_Text);
      scope[3] = value5;
      const global_WeakMap = H.globalValue("WeakMap");
      const value6 = Reflect.construct(global_WeakMap, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      scope[5] = 0;
      const get_forwardRef = imported.forwardRef;
      const value8 = make7440(scope);
      const value9 = get_forwardRef(value8);
      value9.displayName = "AnimatedText";
      exports.AnimatedText = value9;
      return void 0;
    }, env);
  }

  // F7440
  function make7440(env) {
    return H.capture(function fn7440(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      r3 = r5.children;
      r10 = {};
      r1 = null;
      r8 = Object.setPrototypeOf({children: 0}, r1);
      r9 = r5;
      r7 = H.spread(r10, r9, r8);
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r2 = r4.isArray;
      r2 = Reflect.apply(r2, r4, [r3]);
      r5 = r3;
      if (!(r2)) {
        r2 = [];
        r2[0] = r3;
        r5 = r2;
      }
      r2 = env;
      r6 = arg2;
      r4 = r5.map;
      r3 = make21011(r2);
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r2[2];
      r3 = r3.createElement;
      r5 = r2[3];
      r2 = [];
      r2[0] = r5;
      r5 = {};
      r10 = r5;
      r9 = r7;
      r7 = H.spread(r10, r9);
      H.own(r5, "ref", r6);
      r2[1] = r5;
      r8 = 2;
      r10 = r2;
      r9 = r4;
      r0 = H.append(r10, r9, r8);
      r8 = void 0;
      r10 = r3;
      r9 = r2;
      r2 = Reflect.apply(r10, r8, r9);
      return r2;
    }, env);
  }

  // F21011
  function make21011(env) {
    return H.capture(function fn21011(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r4 = arg1;
      r2 = r7[0];
      r1 = r7[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.isSharedValue;
      r1 = Reflect.apply(r1, r0, [r4]);
      if (!(r1)) {
        return r4;
      }
      r1 = r7[2];
      r3 = r1.createElement;
      r2 = r7[3];
      r6 = r7[4];
      r1 = r6.get;
      r9 = Reflect.apply(r1, r6, [r4]);
      if (!(!(r9 === r0))) {
        r1 = r7[5];
        r1 = H.numeric(r1);
        r5 = H.inc(r1);
        r7[5] = r5;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r4, r1]);
        r9 = r1;
      }
      r8 = arg2;
      r1 = {key: null};
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = ":";
      r5 = "";
      r5 = Reflect.apply(r7, r5, [r9, r6, r8]);
      r1.key = r5;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  return make925(void 0);
};
