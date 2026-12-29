// Metro 252 · stringifyValidationResult
module.exports = function(H) {
  // F253
  function make253(env) {
    return H.capture(function module252(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make4650(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.stringifyValidationResult = make4649(void 0);
      exports.validate = make4648(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      return void 0;
    }, env);
  }

  // F4648 · validate
  function make4648(env) {
    return H.capture(function validate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg2;
      r2 = arg3;
      r3 = [];
      r5 = env;
      r6 = r5[1];
      r5 = {bubblingEventTypes: null, directEventTypes: null, uiViewClassName: null, validAttributes: null};
      r7 = r4.bubblingEventTypes;
      r5.bubblingEventTypes = r7;
      r7 = r4.directEventTypes;
      r5.directEventTypes = r7;
      r7 = r4.uiViewClassName;
      r5.uiViewClassName = r7;
      r4 = r4.validAttributes;
      r5.validAttributes = r4;
      r4 = {bubblingEventTypes: null, directEventTypes: null, uiViewClassName: null, validAttributes: null};
      r7 = r2.bubblingEventTypes;
      r4.bubblingEventTypes = r7;
      r7 = r2.directEventTypes;
      r4.directEventTypes = r7;
      r7 = r2.uiViewClassName;
      r4.uiViewClassName = r7;
      r2 = r2.validAttributes;
      r4.validAttributes = r2;
      r12 = void 0;
      r10 = [];
      r11 = r3;
      r9 = r5;
      r8 = r4;
      r1 = Reflect.apply(r6, r12, [r11, r10, r9, r8]);
      r2 = r3.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = {type: "invalid", differences: null};
        r2.differences = r3;
        return r2;
      }
      r2 = {type: "valid"};
      return r2;
    }, env);
  }

  // F4649 · stringifyValidationResult
  function make4649(env) {
    return H.capture(function stringifyValidationResult(arg1, arg2) {
      const get_differences = arg2.differences;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value = Reflect.apply(get_concat, "StaticViewConfigValidator: Invalid static view config for '", [arg1, "'."]);
      const value2 = [];
      value2[0] = value;
      value2[1] = "";
      const get_map = get_differences.map;
      const value3 = make19552(void 0);
      const value4 = Reflect.apply(get_map, get_differences, [value3]);
      const value5 = H.append(value2, value4, 2);
      H.own(value2, value5, "", true);
      const get_join = value2.join;
      return Reflect.apply(get_join, value2, ["\n"]);
    }, env);
  }

  // F4650 · accumulateDifferences
  function make4650(env) {
    return H.capture(function accumulateDifferences(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r14 = arg1;
            r13 = arg2;
            r12 = arg3;
            r11 = arg4;
            r9 = r12;
            r5 = void 0;
            r4 = null;
            r7 = globalThis;
            r10 = H.keys(r9); r2 = 0; r3 = r10 && r10.length;
            if (r10 === void 0) { block = 331; continue; }
          case 35:
            r8 = r10[r2++];
            if (r8 === void 0) { block = 331; continue; }
            r19 = r8;
            r22 = r12[r19];
            r16 = r11.hasOwnProperty;
            r16 = Reflect.apply(r16, r11, [r19]);
            if (r16) { block = 119; continue; }
            r17 = r14.push;
            r16 = {path: null, type: "missing", nativeValue: null};
            r18 = [];
            r27 = r18;
            r26 = r13;
            r25 = 0;
            r1 = H.append(r27, r26, r25);
            H.own(r18, r1, r19, true);
            r16.path = r18;
            r16.nativeValue = r22;
            r16 = Reflect.apply(r17, r14, [r16]);
            block = 35; continue;
          case 119:
            r21 = r11[r19];
            r18 = null;
            if (!(typeof r22 === "object")) { block = 157; continue; }
            r17 = H.globalValue("Array");
            r16 = r17.isArray;
            r16 = Reflect.apply(r16, r17, [r22]);
            r18 = null;
            if (r16) { block = 157; continue; }
            r18 = r22;
          case 157:
            if (r18 == r4) { block = 199; continue; }
            r17 = null;
            if (!(typeof r21 === "object")) { block = 195; continue; }
            r20 = H.globalValue("Array");
            r16 = r20.isArray;
            r16 = Reflect.apply(r16, r20, [r21]);
            r17 = null;
            if (r16) { block = 195; continue; }
            r17 = r21;
          case 195:
            if (!(r17 == r4)) { block = 284; continue; }
          case 199:
            if (r22 === r21) { block = 35; continue; }
            r20 = r15[0];
            r16 = r20.enableNativeCSSParsing;
            r16 = Reflect.apply(r16, r20, []);
            if (r16) { block = 35; continue; }
            r20 = r14.push;
            r16 = {path: null, type: "unequal", nativeValue: null, staticValue: null};
            r23 = [];
            r27 = r23;
            r26 = r13;
            r25 = 0;
            r1 = H.append(r27, r26, r25);
            H.own(r23, r1, r19, true);
            r16.path = r23;
            r16.nativeValue = r22;
            r16.staticValue = r21;
            r16 = Reflect.apply(r20, r14, [r16]);
            block = 35; continue;
          case 284:
            r16 = r13.push;
            r16 = Reflect.apply(r16, r13, [r19]);
            r16 = r15[1];
            r28 = void 0;
            r27 = r14;
            r26 = r13;
            r25 = r18;
            r24 = r17;
            r6 = Reflect.apply(r16, r28, [r27, r26, r25, r24]);
            r16 = r13.pop;
            r16 = Reflect.apply(r16, r13, []);
            block = 35; continue;
          case 331:
            return r5;
        }
      }
    }, env);
  }

  // F19552
  function make19552(env) {
    return H.capture(function fn19552(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = r1.type;
      r3 = r1.path;
      r1 = "missing";
      if (!(r1 === r2)) {
        r1 = "unequal";
        if (!(r1 === r2)) {
          r0 = void 0;
          return r0;
        }
        r2 = r3.join;
        r1 = ".";
        r5 = Reflect.apply(r2, r3, [r1]);
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r2 = "' is the wrong value.";
        r1 = "- '";
        r1 = Reflect.apply(r4, r1, [r5, r2]);
        return r1;
      }
      r2 = r3.join;
      r1 = ".";
      r4 = Reflect.apply(r2, r3, [r1]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = "' is missing.";
      r1 = "- '";
      r1 = Reflect.apply(r3, r1, [r4, r2]);
      return r1;
    }, env);
  }

  return make253(void 0);
};
