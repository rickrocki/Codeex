// Metro 2651 · hydrateShareTargetPins
module.exports = function(H) {
  // F2652
  function make2652(env) {
    return H.capture(function module2651(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make17797(scope);
      const fn_hydrateShareTargetPins = make17799(scope);
      scope[9] = fn_hydrateShareTargetPins;
      scope[10] = make17800(scope);
      scope[11] = make17802(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getPinnedShareTargets = make17798(scope);
      exports.hydrateShareTargetPins = fn_hydrateShareTargetPins;
      exports.toggleShareTargetPin = make17801(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "@dsh/share-target-pins/v1";
      const value8 = [];
      scope[5] = value8;
      scope[6] = false;
      scope[7] = null;
      return void 0;
    }, env);
  }

  // F17797 · parse
  function make17797(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r10 = arg1;
              r4 = void 0;
              r9 = void 0;
              r1 = void 0;
              r6 = void 0;
              r0 = void 0;
              r5 = void 0;
              if (r10) { block = 27; continue; }
              r2 = [];
              return r2;
            case 27:
              handler = 328;
              r2 = globalThis;
              r8 = H.globalValue("JSON");
              r3 = r8.parse;
              r10 = Reflect.apply(r3, r8, [r10]);
              r9 = r10;
              r8 = H.globalValue("Array");
              r3 = r8.isArray;
              r3 = Reflect.apply(r3, r8, [r10]);
              r8 = r9;
              if (r3) { block = 126; continue; }
              r3 = null;
              if (!r8) { block = 124; continue; }
              r10 = r9;
              r3 = null;
              if (!(typeof r10 === "object")) { block = 124; continue; }
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r10 = r9;
              r10 = r10.packages;
              r10 = Reflect.apply(r12, r13, [r10]);
              r3 = null;
              if (!r10) { block = 124; continue; }
              r3 = r9.packages;
            case 124:
              handler = 328;
              block = 129; continue;
            case 126:
              handler = 328;
              r3 = r8;
            case 129:
              handler = 328;
              r1 = r3;
              if (r3) { block = 141; continue; }
              handler = -1;
              r3 = [];
              return r3;
            case 141:
              handler = 328;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r15 = r3;
              r2 = Reflect.construct(r2, []);
              r6 = H.isObject(r2) ? r2 : r3;
              r0 = [];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 256;
            case 178:
              handler = 328;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r4) { block = 326; continue; }
              handler = 319;
              r5 = r8;
              if (!(typeof r8 === "string")) { block = 314; continue; }
              r8 = r5;
              if (!r8) { block = 314; continue; }
              r8 = r5;
              r8 = r8.length;
              if (r8 > r1) { block = 314; continue; }
              r10 = r6;
              r9 = r10.has;
              r8 = r5;
              r8 = Reflect.apply(r9, r10, [r8]);
              if (r8) { block = 314; continue; }
              r9 = r6;
              r8 = r9.add;
              r10 = r5;
              r8 = Reflect.apply(r8, r9, [r10]);
              r8 = r0;
              r9 = r8.push;
              r9 = Reflect.apply(r9, r8, [r10]);
              r9 = r8.length;
              r10 = r7[0];
              r8 = r7[1];
              r8 = r8[3];
              r8 = Reflect.apply(r10, r4, [r8]);
              r8 = r8.MAX_PINNED_SHARE_TARGETS;
              if (r9 >= r8) { block = 306; continue; }
              block = 178; continue;
            case 306:
              handler = 328;
              r8 = r2;
              H.close(r8, false);
              block = 326; continue;
            case 314:
              handler = 319;
              block = 178; continue;
            case 319:
              handler = 328;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 326:
              handler = -1;
              return r0;
            case 328:
              handler = -1;
              r0 = caught;
              r0 = [];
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

  // F17798 · getPinnedShareTargets
  function make17798(env) {
    return H.capture(function getPinnedShareTargets() {
      return env[5];
    }, env);
  }

  // F17799 · hydrateShareTargetPins
  function make17799(env) {
    return H.capture(function hydrateShareTargetPins() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F17800 · _hydrateShareTargetPins
  function make17800(env) {
    return H.capture(function _hydrateShareTargetPins() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28234(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F17801 · toggleShareTargetPin
  function make17801(env) {
    return H.capture(function toggleShareTargetPin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F17802 · _toggleShareTargetPin
  function make17802(env) {
    return H.capture(function _toggleShareTargetPin() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28235(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F28234
  function make28234(env) {
    return H.capture(function fn28234() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make34724(scope));
    }, env);
  }

  // F28235
  function make28235(env) {
    return H.capture(function fn28235(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make34725(scope));
    }, env);
  }

  // F34724 · ?anon_0_
  function make34724(env) {
    return H.capture(function fn34724() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 239; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 202; continue; }
              handler = 191;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 163; continue; }
              r5 = env.p;
              r7 = r5[6];
              if (r7) { block = 144; continue; }
              r7 = r5[7];
              if (r7) { block = 125; continue; }
              r8 = r5[2];
              r10 = r8.default;
              r9 = void 0;
              r8 = make37742(r5);
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = Reflect.apply(r8, r9, []);
              r5[7] = r8;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 125:
              handler = 191;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 144:
              handler = 191;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 163:
              handler = 191;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 182:
              handler = 191;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 191:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 202:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 225; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 225:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 237:
              handler = -1;
              throw r0;
            case 239:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34725 · ?anon_0_
  function make34725(env) {
    return H.capture(function fn34725(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 530; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r11 = 0;
              r10 = void 0;
              r5 = 1;
              r9 = globalThis;
              r8 = env.p;
              if (r6 === r7) { block = 496; continue; }
            case 51:
              handler = 468;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 203; continue; }
              if (r5 === r6) { block = 167; continue; }
              if (r4 === r6) { block = 123; continue; }
              if (r3 === r5) { block = 114; continue; }
              if (r3 === r4) { block = 91; continue; }
              r1[3] = r11;
              block = 127; continue;
            case 91:
              handler = 468;
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 114:
              handler = 468;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 123:
              handler = 468;
              r1[3] = r11;
            case 127:
              handler = 468;
              r6 = r1[2];
              r19 = r6[5];
              r12 = [];
              r20 = r12;
              r18 = 0;
              r6 = H.append(r20, r19, r18);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 167:
              handler = 468;
              if (r3 === r5) { block = 194; continue; }
              if (!(r3 === r4)) { block = 281; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 194:
              handler = 468;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 203:
              handler = 468;
              if (r3 === r5) { block = 459; continue; }
              if (r3 === r4) { block = 440; continue; }
              r1[2] = r8;
              r12 = H.scope(null);
              r1[1] = r12;
              r6 = r1[0];
              r12[0] = r6;
              r6 = r8[6];
              if (r6) { block = 281; continue; }
              r6 = r8[9];
              r12 = Reflect.apply(r6, r10, []);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 281:
              handler = 468;
              r13 = r1[1];
              r12 = r1[2];
              r16 = r12[0];
              r6 = r12[1];
              r14 = r6[3];
              r14 = Reflect.apply(r16, r10, [r14]);
              r15 = r14.togglePinnedTarget;
              r14 = r12[5];
              r13 = r13[0];
              r6 = r6[3];
              r6 = Reflect.apply(r16, r10, [r6]);
              r6 = r6.MAX_PINNED_SHARE_TARGETS;
              r6 = Reflect.apply(r15, r10, [r14, r13, r6]);
              r12[5] = r6;
              r17 = r1[2];
              r1[3] = r5;
              r6 = r17[3];
              r14 = r6.default;
              r13 = r14.setItem;
              r12 = r17[4];
              r16 = H.globalValue("JSON");
              r15 = r16.stringify;
              r6 = {version: 1, packages: null};
              r17 = r17[5];
              r6.packages = r17;
              r6 = Reflect.apply(r15, r16, [r6]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 440:
              handler = 468;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 459:
              handler = 468;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 468:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 487; continue; }
              r1[4] = r4;
              block = 51; continue;
            case 487:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 496:
              handler = -1;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 516; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 516:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 528:
              handler = -1;
              throw r0;
            case 530:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37742
  function make37742(env) {
    return H.capture(function fn37742() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38687(scope));
    }, env);
  }

  // F38687 · ?anon_0_
  function make38687(env) {
    return H.capture(function fn38687() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 418; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = true;
              r9 = null;
              r8 = void 0;
              if (r13 === r7) { block = 384; continue; }
            case 53:
              handler = 336;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 233; continue; }
              if (r5 === r13) { block = 208; continue; }
              if (r4 === r13) { block = 157; continue; }
              if (r3 === r5) { block = 148; continue; }
              if (r3 === r4) { block = 113; continue; }
              r13 = r1[0];
              r14 = r1[1];
              r13 = Reflect.apply(r13, r8, [r0]);
              r14[5] = r13;
              r1[3] = r5;
              block = 173; continue;
            case 113:
              handler = 336;
              r1[3] = r12;
              r13 = r1[1];
              r13[6] = r10;
              r13[7] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 148:
              handler = 336;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 157:
              handler = 336;
              r14 = r1[1];
              r1[3] = r5;
              r13 = [];
              r14[5] = r13;
            case 173:
              handler = 336;
              r1[3] = r12;
              r13 = r1[1];
              r13[6] = r10;
              r13[7] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 208:
              handler = 336;
              r14 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14[6] = r10;
              r14[7] = r9;
              throw r13;
            case 233:
              handler = 336;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 308; continue; }
              r1[1] = r11;
              r1[3] = r4;
              r13 = r11[8];
              r1[0] = r13;
              r13 = r11[3];
              r15 = r13.default;
              r14 = r15.getItem;
              r13 = r11[4];
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 308:
              handler = 336;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 327:
              handler = 336;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 336:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 375; continue; }
              if (r5 === r13) { block = 366; continue; }
              r1[4] = r4;
              block = 53; continue;
            case 366:
              handler = -1;
              r1[4] = r5;
              block = 53; continue;
            case 375:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 384:
              handler = -1;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 404; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 404:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 416:
              handler = -1;
              throw r0;
            case 418:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2652(void 0);
};
