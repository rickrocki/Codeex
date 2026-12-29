// Metro 637 · createPropsBuilder
module.exports = function(H) {
  // F638
  function make638(env) {
    return H.capture(function module637(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make6148(scope);
      scope[2] = 10;
      const value2 = {code: "(function build_Pnpm_createPropsBuilderTs1(props,options){let[ValueProcessorTarget,processedConfig,processStyleValue,warnIgnoredStyleValue,isRecord]=this.__closure;var _options$target;const context={target:(_options$target=options===null||options===void 0?void 0:options.target)!==null&&_options$target!==void 0?_options$target:ValueProcessorTarget.Default};const result={};for(const property in props){const configValue=processedConfig[property];const value=props[property];if(configValue===true){result[property]=value;continue;}if(!configValue||value===undefined){if(options!==null&&options!==void 0&&options.includeUnprocessed){result[property]=value;}continue;}if(value===null){result[property]=null;continue;}let processedValue;try{processedValue=processStyleValue(configValue,value,context);}catch(error){warnIgnoredStyleValue(error);continue;}if(isRecord(processedValue)&&!isRecord(value)){for(const processedKey in processedValue){if(!(processedKey in result)){result[processedKey]=processedValue[processedKey];}}}else{result[property]=processedValue;}}return result;})"};
      scope[3] = value2;
      return void 0;
    }, env);
  }

  // F6148 · createPropsBuilder
  function make6148(env) {
    return H.capture(function createPropsBuilder(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r4 = env;
      r5 = H.scope(env);
      r6 = arg1;
      r7 = r6.processConfigValue;
      r5[0] = r7;
      r8 = r6.config;
      r6 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.entries;
      r8 = Reflect.apply(r6, r7, [r8]);
      r7 = r8.reduce;
      r6 = {};
      r5 = make20314(r5);
      r7 = Reflect.apply(r7, r8, [r5, r6]);
      r5 = r4[3];
      r6 = [];
      r6[0] = r5;
      r5 = r4[0];
      r4 = r4[1];
      r8 = r4[0];
      r2 = void 0;
      r8 = Reflect.apply(r5, r2, [r8]);
      r8 = r8.ValueProcessorTarget;
      r6[1] = r8;
      r6[2] = r7;
      r7 = r4[1];
      r7 = Reflect.apply(r5, r2, [r7]);
      r7 = r7.processStyleValue;
      r6[3] = r7;
      r7 = r4[1];
      r7 = Reflect.apply(r5, r2, [r7]);
      r7 = r7.warnIgnoredStyleValue;
      r6[4] = r7;
      r4 = r4[2];
      r4 = Reflect.apply(r5, r2, [r4]);
      r4 = r4.isRecord;
      r6[5] = r4;
      r5 = H.scope(null);
      r5[0] = r2;
      r5[1] = r2;
      r5[2] = r2;
      r5[3] = r2;
      r5[4] = r2;
      r7 = r6;
      r4 = H.begin(r7);
      r6 = r7;
      step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
      r6 = r4;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r12 = void 0;
      if (!(r1)) {
        r8 = r7;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r9 = r4;
        r3 = r9 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r8;
          r1 = r3;
        }
      }
      r5[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        r8 = r7;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r9 = r4;
        r3 = r9 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r8;
          r1 = r3;
        }
      }
      r5[1] = r11;
      r10 = void 0;
      if (!(r1)) {
        r8 = r7;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r9 = r4;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r5[2] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r7;
        step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r5[3] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r13 = r4;
        r3 = r13 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r7;
          r1 = r3;
        }
      }
      r5[4] = r8;
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = {build: null};
      r5 = make30848(r5);
      r7 = [];
      r7[0] = r12;
      r7[1] = r11;
      r7[2] = r10;
      r7[3] = r9;
      r7[4] = r8;
      r5.__closure = r7;
      r0 = 15451700096909.0;
      r5.__workletHash = r0;
      r5.__initData = r6;
      r4.build = r5;
      return r4;
    }, env);
  }

  // F20314
  function make20314(env) {
    return H.capture(function fn20314(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r7 = arg2;
            r6 = H.begin(r7);
            r8 = r7;
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r3 = void 0;
            r5 = r9 === r3;
            r9 = void 0;
            if (r5) { block = 33; continue; }
            r9 = r8;
          case 33:
            r10 = void 0;
            if (r5) { block = 63; continue; }
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r8 = r6;
            r4 = r8 === r3;
            r10 = void 0;
            r5 = r4;
            if (r4) { block = 63; continue; }
            r10 = r7;
            r5 = r4;
          case 63:
            if (r5) { block = 69; continue; }
            H.close(r6, false);
          case 69:
            r6 = arg1;
            r5 = true;
            r2 = 1;
            r8 = env.p;
            r0 = 0;
            if (!r10) { block = 134; continue; }
          case 85:
            r1 = r0 + r2;
            r4 = r8[2];
            r7 = r10;
            if (r1 > r4) { block = 136; continue; }
            if (typeof r7 === "function") { block = 130; continue; }
            if (r7 === r5) { block = 130; continue; }
            r12 = r11[0];
            r10 = Reflect.apply(r12, r3, [r7, r9]);
            r0 = r1;
            if (r10) { block = 85; continue; }
            block = 134; continue;
          case 130:
            r6[r9] = r7;
          case 134:
            return r6;
          case 136:
            r6 = globalThis;
            r8 = H.globalValue("Error");
            r6 = H.globalValue("HermesInternal");
            r7 = r6.concat;
            r6 = "[Reanimated] Max process depth for props builder reached for property ";
            r14 = Reflect.apply(r7, r6, [r9]);
            r7 = void 0;
            r15 = r7;
            r6 = Reflect.construct(r8, [r14]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
        }
      }
    }, env);
  }

  // F30848 · build
  function make30848(env) {
    return H.capture(function build(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = arg2;
              r11 = void 0;
              r13 = void 0;
              r10 = null;
              r1 = r12 == r10;
              r0 = void 0;
              if (r1) { block = 23; continue; }
              r0 = r12.target;
            case 23:
              handler = -1;
              r9 = env;
              if (!(r0 == r10)) { block = 40; continue; }
              r1 = r9[0];
              r0 = r1.Default;
            case 40:
              handler = -1;
              r8 = arg1;
              r7 = {target: null};
              r7.target = r0;
              r0 = {};
              r5 = r8;
              r1 = true;
              r6 = H.keys(r5); r4 = 0; r3 = r6 && r6.length;
              if (r6 === void 0) { block = 274; continue; }
            case 71:
              handler = -1;
              r2 = r6[r4++];
              if (r2 === void 0) { block = 274; continue; }
              r15 = r2;
              r14 = r9[1];
              r17 = r14[r15];
              r14 = r8[r15];
              if (r17 === r1) { block = 265; continue; }
              if (!r17) { block = 235; continue; }
              if (r14 === r11) { block = 235; continue; }
              if (r14 === r10) { block = 226; continue; }
              r13 = void 0;
              handler = 210;
              r16 = r9[2];
              r13 = Reflect.apply(r16, r11, [r17, r14, r7]);
              handler = -1;
              r16 = r9[4];
              r17 = r13;
              r17 = Reflect.apply(r16, r11, [r17]);
              if (!r17) { block = 198; continue; }
              r16 = Reflect.apply(r16, r11, [r14]);
              if (r16) { block = 198; continue; }
              r19 = r13;
              r20 = H.keys(r19); r18 = 0; r17 = r20 && r20.length;
              if (r20 === void 0) { block = 71; continue; }
            case 166:
              handler = -1;
              r16 = r20[r18++];
              if (r16 === void 0) { block = 71; continue; }
              r22 = r16;
              r21 = r22 in r0;
              if (r21) { block = 166; continue; }
              r21 = r13;
              r21 = r21[r22];
              r0[r22] = r21;
              block = 166; continue;
            case 198:
              handler = -1;
              r16 = r13;
              r0[r15] = r16;
              block = 71; continue;
            case 210:
              handler = -1;
              r17 = caught;
              r16 = r9[3];
              r16 = Reflect.apply(r16, r11, [r17]);
              block = 71; continue;
            case 226:
              handler = -1;
              r0[r15] = r10;
              block = 71; continue;
            case 235:
              handler = -1;
              r17 = r12 == r10;
              r16 = void 0;
              if (r17) { block = 250; continue; }
              r16 = r12.includeUnprocessed;
            case 250:
              handler = -1;
              if (!r16) { block = 71; continue; }
              r0[r15] = r14;
              block = 71; continue;
            case 265:
              handler = -1;
              r0[r15] = r14;
              block = 71; continue;
            case 274:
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

  return make638(void 0);
};
