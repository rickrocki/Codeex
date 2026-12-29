// Metro 1779 · subagentDomain
module.exports = function(H) {
  // F1780
  function make1780(env) {
    return H.capture(function module1779(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.subagentDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {subagents: null, subagentPrompt: null, subagentInterrupt: null};
      value5.subagents = make12254(scope);
      value5.subagentPrompt = make12255(scope);
      value5.subagentInterrupt = make12256(scope);
      exports.subagentDomain = value5;
      return void 0;
    }, env);
  }

  // F12254 · subagents
  function make12254(env) {
    return H.capture(function subagents(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23645(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12255 · subagentPrompt
  function make12255(env) {
    return H.capture(function subagentPrompt(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const value = H.thisArg(this);
      scope[5] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23646(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12256 · subagentInterrupt
  function make12256(env) {
    return H.capture(function subagentInterrupt(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23647(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23645
  function make23645(env) {
    return H.capture(function fn23645() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[3] = 0;
      return H.generator(make32249(scope));
    }, env);
  }

  // F23646
  function make23646(env) {
    return H.capture(function fn23646() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32250(scope));
    }, env);
  }

  // F23647
  function make23647(env) {
    return H.capture(function fn23647() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32251(scope));
    }, env);
  }

  // F32249 · ?anon_0_
  function make32249(env) {
    return H.capture(function fn32249() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 845; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = globalThis;
              r12 = "?sessionId=";
              r11 = "";
              r10 = env.p;
              r9 = true;
              r8 = 4;
              if (r16 === r7) { block = 811; continue; }
            case 66:
              handler = 763;
              r2 = r4;
              r1[6] = r4;
              r16 = r1[5];
              if (r15 === r16) { block = 478; continue; }
              if (r5 === r16) { block = 392; continue; }
              if (r4 === r16) { block = 306; continue; }
              if (r7 === r16) { block = 174; continue; }
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 142; continue; }
              r16 = r1[0];
              r17 = Reflect.apply(r16, r14, [r0]);
              r1[3] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 142:
              handler = 763;
              r1[3] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 165:
              handler = 763;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 174:
              handler = 763;
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 274; continue; }
              r16 = r1[1];
              r16[0] = r0;
              r17 = r1[2];
              r1[3] = r4;
              r18 = r17.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r14, [r18]);
              r18 = r18.readSubagentList;
              r1[0] = r18;
              r18 = r17[1];
              r17 = r18.unwrap;
              r16 = r16[0];
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 274:
              handler = 763;
              r1[3] = r15;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 297:
              handler = 763;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 306:
              handler = 763;
              r16 = r1[1];
              r17 = r1[2];
              r18 = r1[4];
              r6 = r18;
              r1[3] = r15;
              r16[2] = r18;
              r17 = r17.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.subagentRouteMissing;
              r16 = r16[2];
              r16 = Reflect.apply(r17, r14, [r16]);
              if (!r16) { block = 382; continue; }
              r16 = r1[2];
              r16 = r16[1];
              r16.subagentCatalogUnsupported = r9;
            case 382:
              handler = 763;
              r16 = r1[1];
              r16 = r16[2];
              throw r16;
            case 392:
              handler = 763;
              r16 = r1[1];
              r17 = r1[2];
              r18 = r1[4];
              r6 = r18;
              r1[3] = r15;
              r16[1] = r18;
              r17 = r17.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r17.subagentRouteMissing;
              r16 = r16[1];
              r16 = Reflect.apply(r17, r14, [r16]);
              if (!r16) { block = 468; continue; }
              r16 = r1[2];
              r16 = r16[1];
              r16.subagentCatalogUnsupported = r9;
            case 468:
              handler = 763;
              r16 = r1[1];
              r16 = r16[1];
              throw r16;
            case 478:
              handler = 763;
              if (r3 === r5) { block = 754; continue; }
              if (r3 === r4) { block = 735; continue; }
              r1[2] = r10;
              r16 = H.scope(null);
              r1[1] = r16;
              r16[0] = r14;
              r16 = r10[1];
              r16 = r16.subagentCatalogUnsupported;
              if (r16) { block = 702; continue; }
              r1[3] = r5;
              r19 = r10[1];
              r18 = r19.request;
              r20 = r10[1];
              r17 = r20.base;
              r16 = r10.p;
              r22 = r16[0];
              r21 = r16[1];
              r21 = r21[2];
              r21 = Reflect.apply(r22, r14, [r21]);
              r23 = r21.API_BASE;
              r21 = r16[0];
              r16 = r16[1];
              r16 = r16[2];
              r16 = Reflect.apply(r21, r14, [r16]);
              r16 = r16.PATH;
              r26 = r16.subagents;
              r21 = H.globalValue("encodeURIComponent");
              r16 = r10[0];
              r24 = Reflect.apply(r21, r14, [r16]);
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r28 = r11;
              r27 = r23;
              r25 = r12;
              r16 = Reflect.apply(r16, r28, [r27, r26, r25, r24]);
              r17 = Reflect.apply(r17, r20, [r16]);
              r16 = {headers: null};
              r21 = r10[1];
              r20 = r21.headers;
              r20 = Reflect.apply(r20, r21, []);
              r16.headers = r20;
              r17 = Reflect.apply(r18, r19, [r17, r16]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 702:
              handler = 763;
              r17 = {entries: null, parentAvailable: true};
              r16 = [];
              r17.entries = r16;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 735:
              handler = 763;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 754:
              handler = 763;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 763:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[4] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 802; continue; }
              if (r5 === r16) { block = 793; continue; }
              r1[5] = r4;
              block = 66; continue;
            case 793:
              handler = -1;
              r1[5] = r5;
              block = 66; continue;
            case 802:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 811:
              handler = -1;
              if (r3 === r5) { block = 843; continue; }
              if (r3 === r4) { block = 831; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 831:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 843:
              handler = -1;
              throw r0;
            case 845:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32250 · ?anon_0_
  function make32250(env) {
    return H.capture(function fn32250() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 307; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 270; continue; }
              handler = 259;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 259;
              r5 = 1;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 231; continue; }
              r7 = env.p;
              r8 = r7.p;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[4];
              r10 = void 0;
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = r9.withWriteRetry;
              r8 = r8[2];
              r11 = r8.default;
              r8 = make36807(r7);
              r8 = Reflect.apply(r11, r10, [r8]);
              r11 = r7[3];
              r7 = void 0;
              if (r11) { block = 198; continue; }
              r7 = {attempts: 1};
            case 198:
              handler = 259;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 231:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 250:
              handler = 259;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 259:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 270:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 293; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 293:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 305:
              handler = -1;
              throw r0;
            case 307:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32251 · ?anon_0_
  function make32251(env) {
    return H.capture(function fn32251() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 284; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 247; continue; }
              handler = 236;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 236;
              r5 = 1;
              if (r3 === r5) { block = 227; continue; }
              if (r3 === r4) { block = 208; continue; }
              r7 = env.p;
              r10 = r7.p;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[4];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.withWriteRetry;
              r10 = r10[2];
              r10 = r10.default;
              r7 = make36808(r7);
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 208:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 227:
              handler = 236;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 236:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 247:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 270; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 270:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 282:
              handler = -1;
              throw r0;
            case 284:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36807
  function make36807(env) {
    return H.capture(function fn36807() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38345(scope));
    }, env);
  }

  // F36808
  function make36808(env) {
    return H.capture(function fn36808() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38346(scope));
    }, env);
  }

  // F38345 · ?anon_0_
  function make38345(env) {
    return H.capture(function fn38345() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 607; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 570; continue; }
              handler = 559;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 559;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[5];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 559;
              r5 = 1;
              if (r3 === r5) { block = 550; continue; }
              if (r3 === r4) { block = 531; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[5];
              r9 = r10.request;
              r12 = r14[5];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.subagentsPrompt;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[5];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {parentSessionId: null, childSessionId: null, content: null};
              r15 = r14[0];
              r11.parentSessionId = r15;
              r15 = r14[1];
              r11.childSessionId = r15;
              r15 = r14[2];
              r11.content = r15;
              r17 = r14[3];
              if (r17) { block = 432; continue; }
              r15 = {};
              block = 445; continue;
            case 432:
              handler = 559;
              r16 = {clientMessageId: null};
              r16.clientMessageId = r17;
              r15 = r16;
            case 445:
              handler = 559;
              r19 = r11;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r16 = r14[4];
              if (r16) { block = 466; continue; }
              r14 = {};
              block = 479; continue;
            case 466:
              handler = 559;
              r15 = {delivery: null};
              r15.delivery = r16;
              r14 = r15;
            case 479:
              handler = 559;
              r19 = r11;
              r18 = r14;
              r14 = H.spread(r19, r18);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 531:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 550:
              handler = 559;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 559:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 570:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 605; continue; }
              if (r3 === r4) { block = 593; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 593:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 605:
              handler = -1;
              throw r0;
            case 607:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38346 · ?anon_0_
  function make38346(env) {
    return H.capture(function fn38346() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 527; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 490; continue; }
              handler = 479;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 479;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 479;
              r5 = 1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 451; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.subagentsInterrupt;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {parentSessionId: null, childSessionId: null};
              r15 = r14[0];
              r11.parentSessionId = r15;
              r14 = r14[1];
              r11.childSessionId = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 451:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 470:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 479:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 490:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 513; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 513:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 525:
              handler = -1;
              throw r0;
            case 527:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1780(void 0);
};
