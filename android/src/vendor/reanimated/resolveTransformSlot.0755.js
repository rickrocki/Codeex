// Metro 755 · resolveTransformSlot
module.exports = function(H) {
  // F756
  function make756(env) {
    return H.capture(function module755(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r5, r6, r4]);
      r2 = void 0;
      r5.animateTransformToValues = r2;
      r5.pickTransformValues = r2;
      r5.resolveTransformSlot = r2;
      r5.resolveTransformValue = r2;
      r7 = [];
      r4 = {code: "(function resolveTransformSlot_Pnpm_utilsTs1(entry,index,values){var _ref,_values,_values$transform;const[key,defaultValue]=Object.entries(entry)[0];const value=(_ref=(_values=values===null||values===void 0?void 0:values[key])!==null&&_values!==void 0?_values:values===null||values===void 0||(_values$transform=values.transform)===null||_values$transform===void 0||(_values$transform=_values$transform[index])===null||_values$transform===void 0?void 0:_values$transform[key])!==null&&_ref!==void 0?_ref:defaultValue;return{key:key,value:value};})"};
      r7[0] = r4;
      r6 = r7;
      r4 = H.begin(r6);
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r7;
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make20687(r2);
      r0 = 8600046602339.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.resolveTransformSlot = r4;
      r7 = [];
      r6 = {code: "(function resolveTransformValue_Pnpm_utilsTs2(entry,index,values){let[resolveTransformSlot]=this.__closure;return resolveTransformSlot(entry,index,values).value;})"};
      r7[0] = r6;
      r7[1] = r4;
      r6 = H.scope(env);
      r6[0] = r2;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r6[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r6 = make20688(r6);
      r8 = [];
      r8[0] = r9;
      r6.__closure = r8;
      r0 = 11922144251680.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.resolveTransformValue = r6;
      r7 = [];
      r6 = {code: "(function pickTransformValues_Pnpm_utilsTs3(defaults,values){let[resolveTransformSlot]=this.__closure;return defaults.map(function(entry,index){const{key:key,value:value}=resolveTransformSlot(entry,index,values);return{[key]:value};});})"};
      r7[0] = r6;
      r7[1] = r4;
      r6 = H.scope(env);
      r6[0] = r2;
      r10 = r7;
      r8 = H.begin(r10);
      r7 = r10;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
        r11 = r8;
        r3 = r11 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r10;
          r1 = r3;
        }
      }
      r6[0] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r6 = make20689(r6);
      r8 = [];
      r8[0] = r9;
      r6.__closure = r8;
      r0 = 10539171784218.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r5.pickTransformValues = r6;
      r6 = [];
      r7 = {code: "(function animateTransformToValues_Pnpm_utilsTs4(defaults,values,[animation,config],delayFunction,delay){let[resolveTransformSlot]=this.__closure;return defaults.map(function(entry,index){const{key:key,value:value}=resolveTransformSlot(entry,index,values);return{[key]:delayFunction(delay,animation(value,config))};});})"};
      r6[0] = r7;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20690(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 492971438186.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.animateTransformToValues = r4;
      return r2;
    }, env);
  }

  // F20687 · resolveTransformSlot
  function make20687(env) {
    return H.capture(function resolveTransformSlot(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r3 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.entries;
      r3 = arg1;
      r3 = Reflect.apply(r4, r5, [r3]);
      r3 = r3[0];
      r6 = r3;
      r4 = H.begin(r6);
      r3 = r6;
      step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r3;
      }
      r3 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r7 = r4;
        r2 = r7 === r1;
        r3 = void 0;
        r0 = r2;
        if (!(r2)) {
          r3 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r7 = arg3;
      r0 = null;
      r2 = r7 == r0;
      r4 = void 0;
      if (!(r2)) {
        r4 = r7[r5];
      }
      if (!(!(r4 == r0))) {
        r2 = r7 == r0;
        r6 = void 0;
        if (!(r2)) {
          r8 = r7.transform;
          r2 = r8 == r0;
          r6 = void 0;
          if (!(r2)) {
            r7 = arg2;
            r7 = r8[r7];
            r2 = r7 == r0;
            r6 = void 0;
            if (!(r2)) {
              r6 = r7[r5];
            }
          }
        }
        r4 = r6;
      }
      if (!(!(r4 == r0))) {
        r4 = r3;
      }
      r3 = {key: null, value: null};
      r3.key = r5;
      r3.value = r4;
      return r3;
    }, env);
  }

  // F20688 · resolveTransformValue
  function make20688(env) {
    return H.capture(function resolveTransformValue(arg1, arg2, arg3) {
      "use strict";
      const value = env[0];
      const value2 = value(arg1, arg2, arg3);
      return value2.value;
    }, env);
  }

  // F20689 · pickTransformValues
  function make20689(env) {
    return H.capture(function pickTransformValues(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_map = arg1.map;
      const value = make30954(scope);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F20690 · animateTransformToValues
  function make20690(env) {
    return H.capture(function animateTransformToValues(arg1, arg2, arg3, arg4, arg5) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r3 = H.scope(env);
      r4 = arg2;
      r3[0] = r4;
      r6 = arg3;
      r4 = H.begin(r6);
      r5 = r6;
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r7;
      }
      r3[1] = r5;
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r7 = r4;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r6;
          r0 = r2;
        }
      }
      r3[2] = r5;
      if (!(r0)) {
        H.close(r4, false);
      }
      r5 = arg1;
      r4 = arg4;
      r3[3] = r4;
      r4 = arg5;
      r3[4] = r4;
      r4 = r5.map;
      r3 = make30955(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F30954
  function make30954(env) {
    return H.capture(function fn30954(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = value(arg1, arg2, value2);
      const get_key = value3.key;
      const get_value = value3.value;
      const value4 = {};
      H.own(value4, get_key, get_value, true);
      return value4;
    }, env);
  }

  // F30955
  function make30955(env) {
    return H.capture(function fn30955(arg1, arg2) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const value3 = value(arg1, arg2, value2);
      const get_key = value3.key;
      const get_value = value3.value;
      const value4 = {};
      const value5 = env[3];
      const value6 = env[4];
      const value7 = env[1];
      const value8 = env[2];
      const value9 = value7(get_value, value8);
      const value10 = value5(value6, value9);
      H.own(value4, get_key, value10, true);
      return value4;
    }, env);
  }

  return make756(void 0);
};
