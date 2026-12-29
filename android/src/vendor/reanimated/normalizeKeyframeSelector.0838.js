// Metro 838 · normalizeKeyframeSelector
module.exports = function(H) {
  // F839
  function make839(env) {
    return H.capture(function module838(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_normalizeKeyframeSelector = make7197(scope);
      scope[3] = fn_normalizeKeyframeSelector;
      scope[4] = make7199(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ERROR_MESSAGES = void 0;
      exports.normalizeAnimationKeyframes = make7200(scope);
      exports.normalizeKeyframeSelector = fn_normalizeKeyframeSelector;
      exports.processKeyframes = make7198(scope);
      const value2 = {invalidOffsetType: null, invalidOffsetRange: null};
      value2.invalidOffsetType = make7201(void 0);
      value2.invalidOffsetRange = make7202(void 0);
      exports.ERROR_MESSAGES = value2;
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7197 · normalizeKeyframeSelector
  function make7197(env) {
    return H.capture(function normalizeKeyframeSelector(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      if (!(typeof r4 === "string")) {
        r3 = [];
        r3[0] = r4;
      } else {
        r2 = r4.split;
        r1 = ",";
        r4 = Reflect.apply(r2, r4, [r1]);
        r2 = r4.map;
        r0 = void 0;
        r1 = make20859(r0);
        r3 = Reflect.apply(r2, r4, [r1]);
      }
      r1 = env;
      r2 = r3.map;
      r1 = make20860(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F7198 · processKeyframes
  function make7198(env) {
    return H.capture(function processKeyframes(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg2;
      const global_Object = H.globalValue("Object");
      const get_entries = global_Object.entries;
      const value = Reflect.apply(get_entries, global_Object, [arg1]);
      const get_flatMap = value.flatMap;
      const value2 = make20861(scope);
      const value3 = Reflect.apply(get_flatMap, value, [value2]);
      const get_sort = value3.sort;
      const value4 = make20862(void 0);
      const value5 = Reflect.apply(get_sort, value3, [value4]);
      const get_reduce = value5.reduce;
      const value6 = [];
      const value7 = make20863(void 0);
      return Reflect.apply(get_reduce, value5, [value7, value6]);
    }, env);
  }

  // F7199 · processProps
  function make7199(env) {
    return H.capture(function processProps(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r8 = arg1;
              r7 = arg3;
              r6 = arg4;
              r0 = void 0;
              r10 = void 0;
              r9 = void 0;
              r5 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r1 = arg2;
              r1 = Reflect.apply(r2, r3, [r1]);
              r4 = r1;
              r2 = H.begin(r4);
              r1 = null;
            case 47:
              handler = -1;
              r12 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r12 = r2;
              if (r12 === r0) { block = 333; continue; }
              handler = 326;
              r15 = r13;
              r12 = H.begin(r15);
              r13 = r15;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r13 = r12;
              r13 = r13 === r0;
              r14 = void 0;
              if (r13) { block = 92; continue; }
              r14 = r16;
            case 92:
              handler = 326;
              r10 = r14;
              r14 = void 0;
              if (r13) { block = 125; continue; }
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r15 = r12;
              r15 = r15 === r0;
              r14 = void 0;
              r13 = r15;
              if (r15) { block = 125; continue; }
              r14 = r16;
              r13 = r15;
            case 125:
              handler = 326;
              r9 = r14;
              if (r13) { block = 134; continue; }
              H.close(r12, false);
            case 134:
              handler = 326;
              r13 = r11[0];
              r12 = r11[1];
              r12 = r12[1];
              r12 = Reflect.apply(r13, r0, [r12]);
              r13 = r12.isDefined;
              r12 = r9;
              r12 = Reflect.apply(r13, r0, [r12]);
              if (r12) { block = 170; continue; }
              block = 47; continue;
            case 170:
              handler = 326;
              r12 = r9;
              if (!(typeof r12 === "object")) { block = 197; continue; }
              r13 = r6.has;
              r12 = r10;
              r12 = Reflect.apply(r13, r6, [r12]);
              if (r12) { block = 251; continue; }
            case 197:
              handler = 326;
              r13 = r10;
              r14 = r7[r13];
              if (!(r14 == r1)) { block = 219; continue; }
              r12 = [];
              r7[r13] = r12;
              r14 = r12;
            case 219:
              handler = 326;
              r13 = r14.push;
              r12 = {offset: null, value: null};
              r12.offset = r8;
              r15 = r9;
              r12.value = r15;
              r12 = Reflect.apply(r13, r14, [r12]);
              block = 47; continue;
            case 251:
              handler = 326;
              r13 = r10;
              r14 = r7[r13];
              if (!(r14 == r1)) { block = 299; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r12 = r9;
              r12 = Reflect.apply(r15, r16, [r12]);
              if (r12) { block = 288; continue; }
              r12 = {};
              block = 292; continue;
            case 288:
              handler = 326;
              r12 = [];
            case 292:
              handler = 326;
              r7[r13] = r12;
              r14 = r12;
            case 299:
              handler = 326;
              r13 = r11[4];
              r19 = r9;
              r21 = 0;
              r20 = r8;
              r18 = r14;
              r17 = r6;
              r12 = Reflect.apply(r13, r21, [r20, r19, r18, r17]);
              block = 47; continue;
            case 326:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 333:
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

  // F7200 · normalizeAnimationKeyframes
  function make7200(env) {
    return H.capture(function normalizeAnimationKeyframes(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_getPropsBuilder = value4.getPropsBuilder;
      const value5 = get_getPropsBuilder(arg2);
      const value6 = value2[1];
      const value7 = value(value6);
      const get_getSeparatelyInterpolatedNestedProperties = value7.getSeparatelyInterpolatedNestedProperties;
      const value8 = get_getSeparatelyInterpolatedNestedProperties(arg2);
      scope[0] = value8;
      const value9 = {};
      scope[1] = value9;
      const value10 = {};
      scope[2] = value10;
      const scope2 = H.scope(env);
      scope2[0] = value5;
      const global_Object = H.globalValue("Object");
      const get_entries = global_Object.entries;
      const value11 = Reflect.apply(get_entries, global_Object, [arg1]);
      const get_flatMap = value11.flatMap;
      const value12 = make20861(scope2);
      const value13 = Reflect.apply(get_flatMap, value11, [value12]);
      const get_sort = value13.sort;
      const value14 = make20862(void 0);
      const value15 = Reflect.apply(get_sort, value13, [value14]);
      const get_reduce = value15.reduce;
      const value16 = [];
      const value17 = make20863(void 0);
      const value18 = Reflect.apply(get_reduce, value15, [value17, value16]);
      const get_forEach = value18.forEach;
      const value19 = make20864(scope);
      Reflect.apply(get_forEach, value18, [value19]);
      const value20 = {propKeyframes: null, keyframeTimingFunctions: null};
      value20.propKeyframes = value9;
      value20.keyframeTimingFunctions = value10;
      return value20;
    }, env);
  }

  // F7201 · invalidOffsetType
  function make7201(env) {
    return H.capture(function invalidOffsetType(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid keyframe selector \"", [arg1, "\". Only numbers, percentages, \"from\", and \"to\" are supported."]);
    }, env);
  }

  // F7202 · invalidOffsetRange
  function make7202(env) {
    return H.capture(function invalidOffsetRange(arg1) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "Invalid keyframe selector \"", [arg1, "\". Expected a number between 0 and 1 or a percentage between 0% and 100%."]);
    }, env);
  }

  // F20859
  function make20859(env) {
    return H.capture(function fn20859(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F20860
  function make20860(env) {
    return H.capture(function fn20860(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r6 = arg1;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.offsetOf;
      r2 = Reflect.apply(r2, r1, [r6]);
      r1 = null;
      if (!(r2 === r1)) {
        r0 = 0;
        if (!(r2 < r0)) {
          r0 = 1;
          if (!(r2 > r0)) {
            return r2;
          }
        }
        r2 = globalThis;
        r5 = H.globalValue("Error");
        r7 = r3[2];
        r4 = r7.invalidOffsetRange;
        r7 = Reflect.apply(r4, r7, [r6]);
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r2 = "[Reanimated] ";
        r8 = Reflect.apply(r4, r2, [r7]);
        r4 = void 0;
        r9 = r4;
        r2 = Reflect.construct(r5, [r8]);
        r2 = H.isObject(r2) ? r2 : r4;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r5 = r3[2];
      r3 = r5.invalidOffsetType;
      r5 = Reflect.apply(r3, r5, [r6]);
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "[Reanimated] ";
      r8 = Reflect.apply(r3, r2, [r5]);
      r3 = void 0;
      r9 = r3;
      r2 = Reflect.construct(r4, [r8]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F20861
  function make20861(env) {
    return H.capture(function fn20861(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = void 0;
              r6 = void 0;
              r0 = arg1;
              r1 = H.begin(r0);
              r5 = void 0;
              r2 = r0;
              step = H.next(r1); if (step) { r2 = step.value; } else { r1 = r2 = void 0; };
              r3 = r1;
              r3 = r3 === r8;
              if (r3) { block = 32; continue; }
              r5 = r2;
            case 32:
              handler = -1;
              r7 = r5;
              r5 = void 0;
              r4 = r3;
              if (r3) { block = 66; continue; }
              step = H.next(r1); if (step) { r9 = step.value; } else { r1 = r9 = void 0; };
              r0 = r1;
              r0 = r0 === r8;
              r2 = r0;
              if (r2) { block = 79; continue; }
              r5 = r9;
              r4 = r0;
            case 66:
              handler = -1;
              r0 = r5;
              r2 = r4;
              r4 = r2;
              if (!(r0 === r8)) { block = 93; continue; }
            case 79:
              handler = 86;
              r5 = {};
              r4 = r2;
              block = 93; continue;
            case 86:
              handler = -1;
              r0 = caught;
              block = 225; continue;
            case 93:
              handler = 213;
              r11 = r5;
              r9 = r11.animationTimingFunction;
              if (!(r9 === r8)) { block = 108; continue; }
              r9 = void 0;
            case 108:
              handler = 213;
              r5 = H.scope(null);
              r5[0] = r9;
              r14 = {};
              r9 = null;
              r12 = Object.setPrototypeOf({animationTimingFunction: 0}, r9);
              r13 = r11;
              r6 = H.spread(r14, r13, r12);
              handler = -1;
              if (r4) { block = 149; continue; }
              r9 = r1;
              H.close(r9, false);
            case 149:
              handler = -1;
              r9 = env;
              r5[1] = r8;
              r10 = r9[0];
              r9 = r10.build;
              r6 = Reflect.apply(r9, r10, [r6]);
              r5[1] = r6;
              if (r6) { block = 184; continue; }
              r6 = [];
              return r6;
            case 184:
              handler = -1;
              r6 = env.p;
              r6 = r6[3];
              r7 = Reflect.apply(r6, r8, [r7]);
              r6 = r7.map;
              r5 = make30991(r5);
              r5 = Reflect.apply(r6, r7, [r5]);
              return r5;
            case 213:
              handler = -1;
              r0 = caught;
              r2 = r4;
              block = 225; continue;
              r0 = caught;
              r2 = r3;
            case 225:
              handler = -1;
              if (r2) { block = 231; continue; }
              H.close(r1, true);
            case 231:
              handler = -1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F20862
  function make20862(env) {
    return H.capture(function fn20862(arg1, arg2) {
      "use strict";
      const get_offset = arg1.offset;
      const get_offset2 = arg2.offset;
      return get_offset - get_offset2;
    }, env);
  }

  // F20863
  function make20863(env) {
    return H.capture(function fn20863(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = arg2;
            r3 = r1.length;
            r0 = 1;
            r0 = r3 - r0;
            r3 = r1[r0];
            if (!r3) { block = 39; continue; }
            r5 = r3.offset;
            r4 = r2.offset;
            if (r5 === r4) { block = 51; continue; }
          case 39:
            r4 = r1.push;
            r4 = Reflect.apply(r4, r1, [r2]);
            block = 95; continue;
          case 51:
            r4 = {};
            r6 = r3.props;
            r7 = r4;
            r5 = H.spread(r7, r6);
            r6 = r2.props;
            r7 = r4;
            r5 = H.spread(r7, r6);
            r3.props = r4;
            r2 = r2.timingFunction;
            r3.timingFunction = r2;
          case 95:
            return r1;
        }
      }
    }, env);
  }

  // F20864
  function make20864(env) {
    return H.capture(function fn20864(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r2 = arg1;
      r4 = r2.offset;
      r12 = r2.props;
      r5 = r2.timingFunction;
      r2 = env.p;
      r8 = r2[4];
      r11 = r3[1];
      r10 = r3[0];
      r14 = 0;
      r13 = r4;
      r1 = Reflect.apply(r8, r14, [r13, r12, r11, r10]);
      if (r5) {
        r0 = 1;
        if (!(!(r4 < r0))) {
          r3 = r3[2];
          r6 = r2[0];
          r2 = r2[1];
          r2 = r2[2];
          r1 = void 0;
          r2 = Reflect.apply(r6, r1, [r2]);
          r2 = r2.normalizeTimingFunction;
          r2 = Reflect.apply(r2, r1, [r5]);
          r3[r4] = r2;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F30991
  function make30991(env) {
    return H.capture(function fn30991(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = {offset: null, props: null};
      r2 = arg1;
      r0.offset = r2;
      r2 = r1[1];
      r0.props = r2;
      r3 = r1[0];
      r1 = r3;
      if (r1) {
        r2 = {timingFunction: null};
        r2.timingFunction = r3;
        r1 = r2;
      }
      r5 = r0;
      r4 = r1;
      r1 = H.spread(r5, r4);
      return r0;
    }, env);
  }

  return make839(void 0);
};
