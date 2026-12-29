// Metro 1997 · useGenuiComputedFormats
module.exports = function(H) {
  // F1998
  function make1998(env) {
    return H.capture(function module1997(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiComputedProvider = make14044(scope);
      exports.computedRefOf = make14048(void 0);
      exports.interpolateComputed = make14049(scope);
      exports.useGenuiComputedFormats = make14047(scope);
      exports.useGenuiComputedValue = make14045(scope);
      exports.useGenuiComputedValues = make14046(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      const get_createContext = value4.createContext;
      const value8 = {};
      const value9 = get_createContext(value8);
      scope[5] = value9;
      const get_createContext2 = value4.createContext;
      const value10 = get_createContext2(value7);
      scope[6] = value10;
      return void 0;
    }, env);
  }

  // F14044 · GenuiComputedProvider
  function make14044(env) {
    return H.capture(function GenuiComputedProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r7 = void 0;
              r11 = void 0;
              r10 = r1[0];
              r2 = r1[1];
              r3 = r2[3];
              r3 = Reflect.apply(r10, r7, [r3]);
              r4 = r3.c;
              r3 = 14;
              r3 = Reflect.apply(r4, r7, [r3]);
              r6 = r0.raw;
              r8 = r0.children;
              r0 = r2[4];
              r0 = Reflect.apply(r10, r7, [r0]);
              r0 = r0.useGenuiFields;
              r9 = Reflect.apply(r0, r7, []);
              r0 = r3[0];
              if (!(r0 === r6)) { block = 84; continue; }
              r4 = r3[1];
              block = 120; continue;
            case 84:
              handler = -1;
              r0 = r2[5];
              r0 = Reflect.apply(r10, r7, [r0]);
              r0 = r0.buildComputedGraph;
              r0 = Reflect.apply(r0, r7, [r6]);
              r5 = 0;
              r3[r5] = r6;
              r5 = 1;
              r3[r5] = r0;
              r4 = r0;
            case 120:
              handler = -1;
              if (r4) { block = 173; continue; }
              r5 = r3[2];
              r0 = globalThis;
              r12 = H.globalValue("Symbol");
              r6 = r12.for;
              r0 = "react.memo_cache_sentinel";
              r0 = Reflect.apply(r6, r12, [r0]);
              if (r5 === r0) { block = 159; continue; }
              r6 = r3[2];
              block = 171; continue;
            case 159:
              handler = -1;
              r0 = {};
              r5 = 2;
              r3[r5] = r0;
              r6 = r0;
            case 171:
              handler = -1;
              block = 253; continue;
            case 173:
              handler = -1;
              r0 = r3[3];
              if (!(r0 === r9)) { block = 195; continue; }
              r0 = r3[4];
              if (!(r0 === r4)) { block = 195; continue; }
              r0 = r3[5];
              block = 250; continue;
            case 195:
              handler = -1;
              r5 = r9.all;
              r5 = Reflect.apply(r5, r9, []);
              r2 = r2[5];
              r2 = Reflect.apply(r10, r7, [r2]);
              r2 = r2.evaluateComputed;
              r2 = Reflect.apply(r2, r7, [r4, r5]);
              r5 = 3;
              r3[r5] = r9;
              r5 = 4;
              r3[r5] = r4;
              r5 = 5;
              r3[r5] = r2;
              r0 = r2;
            case 250:
              handler = -1;
              r6 = r0;
            case 253:
              handler = -1;
              if (r4) { block = 265; continue; }
              r5 = r1[4];
              block = 421; continue;
            case 265:
              handler = -1;
              r2 = r3[6];
              r0 = r4.fields;
              if (!(r2 === r0)) { block = 285; continue; }
              r0 = r3[7];
              block = 403; continue;
            case 285:
              handler = -1;
              r2 = globalThis;
              r2 = H.globalValue("Map");
              r9 = void 0;
              r17 = r9;
              r2 = Reflect.construct(r2, []);
              r2 = H.isObject(r2) ? r2 : r9;
              r12 = r4.fields;
              r9 = r12;
              r10 = H.begin(r9);
            case 320:
              handler = -1;
              r12 = r9;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r13 = r10;
              if (r13 === r7) { block = 380; continue; }
              handler = 373;
              r11 = r12;
              r12 = r12.format;
              if (!r12) { block = 371; continue; }
              r14 = r2.set;
              r12 = r11;
              r13 = r12.id;
              r12 = r12.format;
              r12 = Reflect.apply(r14, r2, [r13, r12]);
            case 371:
              handler = 373;
              block = 320; continue;
            case 373:
              handler = -1;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 380:
              handler = -1;
              r9 = r4.fields;
              r4 = 6;
              r3[r4] = r9;
              r4 = 7;
              r3[r4] = r2;
              r0 = r2;
            case 403:
              handler = -1;
              r4 = r0.size;
              r2 = 0;
              if (r4 > r2) { block = 418; continue; }
              r0 = r1[4];
            case 418:
              handler = -1;
              r5 = r0;
            case 421:
              handler = -1;
              r0 = r3[8];
              if (!(r0 === r8)) { block = 443; continue; }
              r0 = r3[9];
              if (!(r0 === r6)) { block = 443; continue; }
              r4 = r3[10];
              block = 506; continue;
            case 443:
              handler = -1;
              r0 = r1[3];
              r9 = r0.jsx;
              r0 = r1[5];
              r2 = r0.Provider;
              r0 = {value: null, children: null};
              r0.value = r6;
              r0.children = r8;
              r0 = Reflect.apply(r9, r7, [r2, r0]);
              r2 = 8;
              r3[r2] = r8;
              r2 = 9;
              r3[r2] = r6;
              r2 = 10;
              r3[r2] = r0;
              r4 = r0;
            case 506:
              handler = -1;
              r0 = r3[11];
              if (!(r0 === r5)) { block = 528; continue; }
              r0 = r3[12];
              if (!(r0 === r4)) { block = 528; continue; }
              r0 = r3[13];
              block = 591; continue;
            case 528:
              handler = -1;
              r2 = r1[3];
              r6 = r2.jsx;
              r1 = r1[6];
              r2 = r1.Provider;
              r1 = {value: null, children: null};
              r1.value = r5;
              r1.children = r4;
              r1 = Reflect.apply(r6, r7, [r2, r1]);
              r2 = 11;
              r3[r2] = r5;
              r2 = 12;
              r3[r2] = r4;
              r2 = 13;
              r3[r2] = r1;
              r0 = r1;
            case 591:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F14045 · useGenuiComputedValue
  function make14045(env) {
    return H.capture(function useGenuiComputedValue(arg1) {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[5];
      const value3 = get_useContext(value2);
      return value3[arg1];
    }, env);
  }

  // F14046 · useGenuiComputedValues
  function make14046(env) {
    return H.capture(function useGenuiComputedValues() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[5];
      return get_useContext(value2);
    }, env);
  }

  // F14047 · useGenuiComputedFormats
  function make14047(env) {
    return H.capture(function useGenuiComputedFormats() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[6];
      return get_useContext(value2);
    }, env);
  }

  // F14048 · computedRefOf
  function make14048(env) {
    return H.capture(function computedRefOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (r2) {
        if (!(!(typeof r2 === "object"))) {
          r1 = globalThis;
          r4 = H.globalValue("Array");
          r3 = r4.isArray;
          r3 = Reflect.apply(r3, r4, [r2]);
          if (!(r3)) {
            r3 = r2.$computed;
            if (!(!(typeof r3 === "string"))) {
              if (r3) {
                r2 = arg2;
                r4 = H.globalValue("Object");
                r1 = r4.hasOwn;
                r4 = Reflect.apply(r1, r4, [r2, r3]);
                r1 = void 0;
                if (r4) {
                  r1 = r2[r3];
                }
                return r1;
              }
            }
            r0 = void 0;
            return r0;
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F14049 · interpolateComputed
  function make14049(env) {
    return H.capture(function interpolateComputed(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_interpolateDisplayText = value4.interpolateDisplayText;
      return get_interpolateDisplayText(arg1, arg2, arg3);
    }, env);
  }

  return make1998(void 0);
};
