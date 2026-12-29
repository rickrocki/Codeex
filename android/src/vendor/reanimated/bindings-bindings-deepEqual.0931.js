// Metro 931 · bindings-bindings-deepEqual
module.exports = function(H) {
  // F932
  function make932(env) {
    return H.capture(function module931(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.create = void 0;
      exports.create = make7451(scope);
      return void 0;
    }, env);
  }

  // F7451 · create
  function make7451(env) {
    return H.capture(function create(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r3 = arg1;
            r6 = r3;
            r4 = globalThis;
            r7 = H.keys(r6); r0 = 0; r1 = r7 && r7.length;
            if (r7 === void 0) { block = 116; continue; }
          case 19:
            r5 = r7[r0++];
            if (r5 === void 0) { block = 116; continue; }
            r9 = r5;
            r10 = r3[r9];
            r9 = r10.animationName;
            if (!r9) { block = 19; continue; }
            r12 = r10.animationName;
            r9 = void 0;
            if (!(typeof r12 === "object")) { block = 108; continue; }
            r13 = H.globalValue("Array");
            r11 = r13.isArray;
            r11 = Reflect.apply(r11, r13, [r12]);
            r13 = r12;
            if (r11) { block = 93; continue; }
            r11 = [];
            r11[0] = r12;
            r13 = r11;
          case 93:
            r12 = r13.map;
            r11 = make21015(r8);
            r9 = Reflect.apply(r12, r13, [r11]);
          case 108:
            r10.animationName = r9;
            block = 19; continue;
          case 116:
            return r3;
        }
      }
    }, env);
  }

  // F21015
  function make21015(env) {
    return H.capture(function fn21015(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r4 = arg1;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[0];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.isCSSKeyframesRule;
      r5 = Reflect.apply(r1, r0, [r4]);
      r1 = r4;
      if (!(r5)) {
        r2 = r2[1];
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.CSSKeyframesRuleImpl;
        r3 = void 0;
        r7 = r3;
        r6 = r4;
        r2 = Reflect.construct(r2, [r6]);
        r1 = H.isObject(r2) ? r2 : r3;
      }
      return r1;
    }, env);
  }

  return make932(void 0);
};
