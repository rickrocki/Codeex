// Metro 2125 · contextLimits
module.exports = function(H) {
  // F2126
  function make2126(env) {
    return H.capture(function module2125(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_contextLimits = make14964(void 0);
      scope[3] = fn_contextLimits;
      scope[4] = make14966(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedContextLimits = make14965(scope);
      exports.contextLimits = fn_contextLimits;
      exports.selectContext = make14967(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F14964 · contextLimits
  function make14964(env) {
    return H.capture(function contextLimits(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r4 = arg1;
      r2 = null;
      r3 = r4 == r2;
      r13 = void 0;
      if (!(r3)) {
        r13 = r4.contextWindow;
      }
      if (!(!(r13 == r2))) {
        r13 = 8192;
      }
      r6 = globalThis;
      r7 = H.globalValue("Math");
      r5 = r7.max;
      r9 = H.globalValue("Math");
      r8 = r9.min;
      r3 = r4 == r2;
      r10 = void 0;
      if (!(r3)) {
        r10 = r4.maxTokens;
      }
      if (!(!(r10 == r2))) {
        r10 = 2048;
      }
      r11 = H.globalValue("Math");
      r4 = r11.floor;
      r0 = 4;
      r0 = r13 / r0;
      r4 = Reflect.apply(r4, r11, [r0]);
      r0 = 4096;
      r4 = Reflect.apply(r8, r9, [r10, r0, r4]);
      r0 = 1;
      r5 = Reflect.apply(r5, r7, [r0, r4]);
      r4 = {inputTokens: null, outputTokens: null};
      r8 = H.globalValue("Math");
      r7 = r8.max;
      r9 = r13 - r5;
      r11 = H.globalValue("Math");
      r10 = r11.min;
      r12 = H.globalValue("Math");
      r6 = r12.floor;
      r1 = 8;
      r1 = r13 / r1;
      r6 = Reflect.apply(r6, r12, [r1]);
      r1 = 256;
      r6 = Reflect.apply(r10, r11, [r1, r6]);
      r6 = r9 - r6;
      r6 = Reflect.apply(r7, r8, [r0, r6]);
      r4.inputTokens = r6;
      r4.outputTokens = r5;
      return r4;
    }, env);
  }

  // F14965 · cachedContextLimits
  function make14965(env) {
    return H.capture(function cachedContextLimits(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F14966 · _cachedContextLimits
  function make14966(env) {
    return H.capture(function _cachedContextLimits() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25609(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F14967 · selectContext
  function make14967(env) {
    return H.capture(function selectContext(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = H.scope(env);
              r1 = arg1;
              r5 = arg2;
              r10[0] = r5;
              r11 = void 0;
              r12 = void 0;
              r0 = r1.length;
              r9 = 1;
              r0 = r0 - r9;
              r3 = r1[r0];
              if (!r3) { block = 491; continue; }
              r0 = r3.role;
              r6 = "user";
              if (!(r0 === r6)) { block = 491; continue; }
              r0 = env;
              r2 = r0[0];
              r0 = r0[1];
              r0 = r0[4];
              r0 = Reflect.apply(r2, r11, [r0]);
              r4 = r0.messageContextCost;
              r2 = r5.get;
              r0 = r3.id;
              r0 = Reflect.apply(r2, r5, [r0]);
              r2 = null;
              if (!(r0 == r2)) { block = 106; continue; }
              r0 = [];
            case 106:
              handler = -1;
              r2 = arg3;
              r0 = Reflect.apply(r4, r11, [r3, r0]);
              r8 = r2 - r0;
              r4 = 0;
              if (r8 < r4) { block = 460; continue; }
              r7 = [];
              r2 = r1.slice;
              r0 = -1;
              r0 = Reflect.apply(r2, r1, [r4, r0]);
              r5 = r0;
              r2 = H.begin(r5);
              r0 = "done";
            case 159:
              handler = -1;
              r13 = r5;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r11) { block = 284; continue; }
              handler = 277;
              r12 = r13;
              r13 = r13.role;
              if (r13 === r6) { block = 254; continue; }
              r13 = r7.length;
              if (!(r13 > r4)) { block = 275; continue; }
              r13 = r12;
              r13 = r13.status;
              if (!(r13 === r0)) { block = 275; continue; }
              r13 = r12;
              r14 = r13.text;
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              if (!r13) { block = 275; continue; }
              r13 = r7.length;
              r13 = r13 - r9;
              r15 = r7[r13];
              r14 = r15.push;
              r13 = r12;
              r13 = Reflect.apply(r14, r15, [r13]);
              block = 275; continue;
            case 254:
              handler = 277;
              r14 = r7.push;
              r15 = r12;
              r13 = [];
              r13[0] = r15;
              r13 = Reflect.apply(r14, r7, [r13]);
            case 275:
              handler = 277;
              block = 159; continue;
            case 277:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 284:
              handler = -1;
              r2 = [];
              r0 = r7.length;
              r6 = r0 - r9;
              r5 = "assistant";
              r0 = 2;
              if (!(r4 <= r6)) { block = 402; continue; }
            case 308:
              handler = -1;
              r15 = r7[r6];
              r13 = r15.length;
              r11 = r6;
              r14 = r8;
              r12 = r14;
              if (r13 < r0) { block = 391; continue; }
              r13 = r15.length;
              r13 = r13 - r9;
              r13 = r15[r13];
              r13 = r13.role;
              r12 = r14;
              if (!(r13 === r5)) { block = 391; continue; }
              r16 = r15.reduce;
              r13 = make25610(r10);
              r13 = Reflect.apply(r16, r15, [r13, r4]);
              if (r13 > r14) { block = 402; continue; }
              r12 = r14 - r13;
              r14 = r2.unshift;
              r14 = Reflect.apply(r14, r2, [r15]);
            case 391:
              handler = -1;
              r6 = r11 - r9;
              r8 = r12;
              if (r4 <= r6) { block = 308; continue; }
            case 402:
              handler = -1;
              r0 = r2.flat;
              r18 = Reflect.apply(r0, r2, []);
              r2 = [];
              r19 = r2;
              r17 = 0;
              r0 = H.append(r19, r18, r17);
              H.own(r2, r0, r3, true);
              r0 = {messages: null, trimmed: null};
              r0.messages = r2;
              r2 = r2.length;
              r1 = r1.length;
              r1 = r2 < r1;
              r0.trimmed = r1;
              return r0;
            case 460:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r19 = "context-too-large";
              r20 = r1;
              r0 = Reflect.construct(r2, [r19]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 491:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r19 = "context-too-large";
              r20 = r1;
              r0 = Reflect.construct(r2, [r19]);
              r0 = H.isObject(r0) ? r0 : r1;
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

  // F25609
  function make25609(env) {
    return H.capture(function fn25609(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make33272(scope));
    }, env);
  }

  // F25610
  function make25610(env) {
    return H.capture(function fn25610(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg2;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[4];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.messageContextCost;
      r2 = env;
      r6 = r2[0];
      r3 = r6.get;
      r2 = r5.id;
      r2 = Reflect.apply(r3, r6, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = [];
      }
      r3 = arg1;
      r2 = Reflect.apply(r4, r0, [r5, r2]);
      r2 = r3 + r2;
      return r2;
    }, env);
  }

  // F33272 · ?anon_0_
  function make33272(env) {
    return H.capture(function fn33272(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 474; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 437; continue; }
              handler = 426;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 278; continue; }
              r5 = 1;
              if (r5 === r7) { block = 197; continue; }
              if (r3 === r5) { block = 188; continue; }
              if (r3 === r4) { block = 169; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[3];
              r12 = r7[2];
              r11 = r12.lookupSpec;
              r8 = r7[1];
              r7 = r8.cachedModelMeta;
              r7 = Reflect.apply(r7, r8, []);
              r8 = null;
              r13 = r7 == r8;
              r8 = void 0;
              r10 = void 0;
              if (r13) { block = 131; continue; }
              r10 = r7.items;
            case 131:
              handler = 426;
              r7 = r1[1];
              r7 = r7[0];
              r7 = Reflect.apply(r11, r12, [r10, r7]);
              r8 = Reflect.apply(r9, r8, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 169:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 188:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 197:
              handler = 426;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 250; continue; }
              r7 = r1[1];
              r8 = r7[1];
              r7 = r8.ensurePublicModelMeta;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 250:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 269:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 278:
              handler = 426;
              r5 = 1;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 398; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r11 = void 0;
              r9[1] = r11;
              r9[2] = r11;
              r10 = r7[0];
              r7 = r7[1];
              r8 = r7[2];
              r8 = Reflect.apply(r10, r11, [r8]);
              r9[1] = r8;
              r7 = r7[3];
              r7 = Reflect.apply(r10, r11, [r7]);
              r9[2] = r7;
              r7 = r8.hydrateModelMeta;
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 398:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 417:
              handler = 426;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 426:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 437:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 472; continue; }
              if (r3 === r4) { block = 460; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 460:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 472:
              handler = -1;
              throw r0;
            case 474:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2126(void 0);
};
