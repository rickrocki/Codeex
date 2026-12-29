// Metro 1781 · referenceDomain
module.exports = function(H) {
  // F1782
  function make1782(env) {
    return H.capture(function module1781(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.referenceDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {fileReferences: null, sessionReferences: null};
      value5.fileReferences = make12292(scope);
      value5.sessionReferences = make12293(scope);
      exports.referenceDomain = value5;
      return void 0;
    }, env);
  }

  // F12292 · fileReferences
  function make12292(env) {
    return H.capture(function fileReferences(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23652(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12293 · sessionReferences
  function make12293(env) {
    return H.capture(function sessionReferences(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23653(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23652
  function make23652(env) {
    return H.capture(function fn23652() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32252(scope));
    }, env);
  }

  // F23653
  function make23653(env) {
    return H.capture(function fn23653() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32253(scope));
    }, env);
  }

  // F32252 · ?anon_0_
  function make32252(env) {
    return H.capture(function fn32252() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 604; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 567; continue; }
              handler = 556;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 285; continue; }
              r5 = 1;
              if (r5 === r7) { block = 192; continue; }
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 164; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizeFileReferences;
              r10 = r7[1];
              r7 = void 0;
              if (!r10) { block = 140; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.items;
            case 140:
              handler = 556;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 164:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 183:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 192:
              handler = 556;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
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
            case 257:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 276:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 285:
              handler = 556;
              r5 = 1;
              if (r3 === r5) { block = 547; continue; }
              if (r3 === r4) { block = 528; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r7 = r11.p;
              r14 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r19 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r24 = r7.fileReferences;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r22 = Reflect.apply(r14, r15, [r13]);
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[1];
              r20 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r21 = "&query=";
              r23 = "?sessionId=";
              r26 = "";
              r25 = r19;
              r7 = Reflect.apply(r15, r26, [r25, r24, r23, r22, r21, r20]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 528:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 547:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 556:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 567:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 602; continue; }
              if (r3 === r4) { block = 590; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 590:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 602:
              handler = -1;
              throw r0;
            case 604:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32253 · ?anon_0_
  function make32253(env) {
    return H.capture(function fn32253() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 604; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 567; continue; }
              handler = 556;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 285; continue; }
              r5 = 1;
              if (r5 === r7) { block = 192; continue; }
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 164; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[1] = r0;
              r8 = r8.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.normalizeSessionReferences;
              r10 = r7[1];
              r7 = void 0;
              if (!r10) { block = 140; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r7 = r10.items;
            case 140:
              handler = 556;
              r8 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 164:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 183:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 192:
              handler = 556;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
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
            case 257:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 276:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 285:
              handler = 556;
              r5 = 1;
              if (r3 === r5) { block = 547; continue; }
              if (r3 === r4) { block = 528; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r7 = r11.p;
              r14 = r7[0];
              r13 = r7[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r15, [r13]);
              r19 = r13.API_BASE;
              r13 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r24 = r7.sessionReferences;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r22 = Reflect.apply(r14, r15, [r13]);
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[1];
              r20 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r15 = r7.concat;
              r21 = "&query=";
              r23 = "?sessionId=";
              r26 = "";
              r25 = r19;
              r7 = Reflect.apply(r15, r26, [r25, r24, r23, r22, r21, r20]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 528:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 547:
              handler = 556;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 556:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 567:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 602; continue; }
              if (r3 === r4) { block = 590; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 590:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 602:
              handler = -1;
              throw r0;
            case 604:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1782(void 0);
};
