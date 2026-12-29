// Metro 1133 · setBetaUpdatesEnabled
module.exports = function(H) {
  // F1134
  function make1134(env) {
    return H.capture(function module1133(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make8376(scope);
      scope[10] = make8380(scope);
      const fn_setBetaUpdatesEnabled = make8381(scope);
      scope[11] = fn_setBetaUpdatesEnabled;
      scope[12] = make8382(scope);
      scope[13] = make8384(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.UPDATE_BETA_DEFAULT = void 0;
      exports.UPDATE_BETA_KEY = void 0;
      exports.getBetaUpdatesEnabled = make8377(scope);
      exports.loadBetaUpdatesEnabled = make8379(scope);
      exports.noteStableRelease = make8383(scope);
      exports.setBetaUpdatesEnabled = fn_setBetaUpdatesEnabled;
      exports.subscribeBetaUpdatesEnabled = make8378(scope);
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
      exports.UPDATE_BETA_KEY = "dsh.update.beta-detection.v1";
      scope[4] = "dsh.update.beta-detection.v1";
      exports.UPDATE_BETA_DEFAULT = false;
      scope[5] = "dsh.update.stable-build-seen.v1";
      scope[6] = false;
      scope[7] = false;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[8] = value9;
      return void 0;
    }, env);
  }

  // F8376 · emit
  function make8376(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[8];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F8377 · getBetaUpdatesEnabled
  function make8377(env) {
    return H.capture(function getBetaUpdatesEnabled() {
      return env[6];
    }, env);
  }

  // F8378 · subscribeBetaUpdatesEnabled
  function make8378(env) {
    return H.capture(function subscribeBetaUpdatesEnabled(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[8];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make21353(scope);
    }, env);
  }

  // F8379 · loadBetaUpdatesEnabled
  function make8379(env) {
    return H.capture(function loadBetaUpdatesEnabled() {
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

  // F8380 · _loadBetaUpdatesEnabled
  function make8380(env) {
    return H.capture(function _loadBetaUpdatesEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21354(r4);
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

  // F8381 · setBetaUpdatesEnabled
  function make8381(env) {
    return H.capture(function setBetaUpdatesEnabled(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F8382 · _setBetaUpdatesEnabled
  function make8382(env) {
    return H.capture(function _setBetaUpdatesEnabled() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21355(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F8383 · noteStableRelease
  function make8383(env) {
    return H.capture(function noteStableRelease(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F8384 · _noteStableRelease
  function make8384(env) {
    return H.capture(function _noteStableRelease() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21356(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F21353
  function make21353(env) {
    return H.capture(function fn21353() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F21354
  function make21354(env) {
    return H.capture(function fn21354() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31159(scope));
    }, env);
  }

  // F21355
  function make21355(env) {
    return H.capture(function fn21355(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31160(scope));
    }, env);
  }

  // F21356
  function make21356(env) {
    return H.capture(function fn21356(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31161(scope));
    }, env);
  }

  // F31159 · ?anon_0_
  function make31159(env) {
    return H.capture(function fn31159() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 418; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = "1";
              r9 = "0";
              r8 = true;
              if (r6 === r7) { block = 384; continue; }
            case 63:
              handler = 356;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r13 === r6) { block = 214; continue; }
              if (r5 === r6) { block = 183; continue; }
              if (r3 === r5) { block = 174; continue; }
              if (r3 === r4) { block = 151; continue; }
              r14 = r1[0];
              r6 = r1[1];
              r14[0] = r0;
              r6[7] = r8;
              r15 = r14[0];
              if (r15 === r10) { block = 125; continue; }
              r15 = r14[0];
              if (!(r15 === r9)) { block = 145; continue; }
            case 125:
              handler = 356;
              r14 = r14[0];
              r14 = r14 === r10;
              r6[6] = r14;
              r6 = r6[9];
              r6 = Reflect.apply(r6, r11, []);
            case 145:
              handler = 356;
              r1[2] = r13;
              block = 187; continue;
            case 151:
              handler = 356;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 174:
              handler = 356;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 183:
              handler = 356;
              r1[2] = r13;
            case 187:
              handler = 356;
              r6 = r1[1];
              r14 = r6[6];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 214:
              handler = 356;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 328; continue; }
              r1[1] = r12;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r11;
              r6 = r12[7];
              if (r6) { block = 305; continue; }
              r1[2] = r5;
              r6 = r12[3];
              r15 = r6.default;
              r14 = r15.getItem;
              r6 = r12[4];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 305:
              handler = 356;
              r14 = r12[6];
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 328:
              handler = 356;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 347:
              handler = 356;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 356:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 375; continue; }
              r1[3] = r5;
              block = 63; continue;
            case 375:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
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
              r1[4] = r0;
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

  // F31160 · ?anon_0_
  function make31160(env) {
    return H.capture(function fn31160(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 334; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = "1";
              r11 = env.p;
              r10 = true;
              r9 = void 0;
              r8 = "0";
              if (r6 === r7) { block = 300; continue; }
            case 63:
              handler = 272;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r13 === r6) { block = 151; continue; }
              if (r5 === r6) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 96; continue; }
              r1[3] = r13;
              block = 132; continue;
            case 96:
              handler = 272;
              r1[3] = r13;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 119:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 128:
              handler = 272;
              r1[3] = r13;
            case 132:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 151:
              handler = 272;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r17 = r1[0];
              r11[6] = r17;
              r11[7] = r10;
              r6 = r11[9];
              r6 = Reflect.apply(r6, r9, []);
              r1[3] = r5;
              r6 = r11[3];
              r16 = r6.default;
              r15 = r16.setItem;
              r14 = r11[4];
              r6 = r8;
              if (!r17) { block = 211; continue; }
              r6 = r12;
            case 211:
              handler = 272;
              r14 = Reflect.apply(r15, r16, [r14, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 244:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 263:
              handler = 272;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 272:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 291; continue; }
              r1[2] = r5;
              block = 63; continue;
            case 291:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 300:
              handler = -1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 320; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 320:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 332:
              handler = -1;
              throw r0;
            case 334:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F31161 · ?anon_0_
  function make31161(env) {
    return H.capture(function fn31161(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 854; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = void 0;
              r12 = globalThis;
              r10 = NaN;
              r9 = false;
              r8 = 4;
              if (r6 === r7) { block = 820; continue; }
            case 66:
              handler = 792;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r15 === r6) { block = 659; continue; }
              if (r5 === r6) { block = 636; continue; }
              if (r4 === r6) { block = 248; continue; }
              if (r7 === r6) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (!(r3 === r4)) { block = 167; continue; }
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 133:
              handler = 792;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 142:
              handler = 792;
              if (r3 === r5) { block = 239; continue; }
              if (r3 === r4) { block = 216; continue; }
              r6 = r1[1];
              r6 = r6[5];
              r6 = r6.resetBeta;
              if (r6) { block = 176; continue; }
            case 167:
              handler = 792;
              r1[3] = r15;
              block = 640; continue;
            case 176:
              handler = 792;
              r6 = r1[2];
              r6 = r6[11];
              r16 = Reflect.apply(r6, r13, [r9]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 216:
              handler = 792;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 239:
              handler = 792;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 248:
              handler = 792;
              if (r3 === r5) { block = 627; continue; }
              if (r3 === r4) { block = 604; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r17 = r6[1];
              r16 = r10;
              if (!r17) { block = 295; continue; }
              r17 = H.globalValue("Number");
              r6 = r6[1];
              r16 = Reflect.apply(r17, r13, [r6]);
            case 295:
              handler = 792;
              r6 = r1[1];
              r6[2] = r16;
              r17 = H.globalValue("Number");
              r16 = r17.isSafeInteger;
              r6 = r6[2];
              r6 = Reflect.apply(r16, r17, [r6]);
              r17 = null;
              if (!r6) { block = 354; continue; }
              r6 = r1[1];
              r6 = r6[2];
              r6 = r6 > r15;
              r17 = null;
              if (!r6) { block = 354; continue; }
              r6 = r1[1];
              r17 = r6[2];
            case 354:
              handler = 792;
              r6 = r1[1];
              r16 = r1[2];
              r6[3] = r17;
              r19 = H.globalValue("Number");
              r17 = r16[0];
              r16 = r16[1];
              r18 = r16[3];
              r18 = Reflect.apply(r17, r13, [r18]);
              r18 = r18.APP_BUILD_NUMBER;
              r18 = Reflect.apply(r19, r13, [r18]);
              r6[4] = r18;
              r16 = r16[4];
              r16 = Reflect.apply(r17, r13, [r16]);
              r19 = r16.settleStableRelease;
              r18 = r6[3];
              r17 = r6[0];
              r20 = H.globalValue("Number");
              r16 = r20.isSafeInteger;
              r6 = r6[4];
              r6 = Reflect.apply(r16, r20, [r6]);
              r16 = 0;
              if (!r6) { block = 478; continue; }
              r6 = r1[1];
              r6 = r6[4];
              r6 = r6 > r15;
              r16 = 0;
              if (!r6) { block = 478; continue; }
              r6 = r1[1];
              r16 = r6[4];
            case 478:
              handler = 792;
              r6 = r1[1];
              r16 = Reflect.apply(r19, r13, [r18, r17, r16]);
              r6[5] = r16;
              r6 = r6[5];
              if (r6) { block = 523; continue; }
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 523:
              handler = 792;
              r6 = r1[1];
              r16 = r1[2];
              r17 = r16[3];
              r18 = r17.default;
              r17 = r18.setItem;
              r16 = r16[5];
              r19 = H.globalValue("String");
              r6 = r6[5];
              r6 = r6.seen;
              r6 = Reflect.apply(r19, r13, [r6]);
              r16 = Reflect.apply(r17, r18, [r16, r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 604:
              handler = 792;
              r1[3] = r15;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 627:
              handler = 792;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 636:
              handler = 792;
              r1[3] = r15;
            case 640:
              handler = 792;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 659:
              handler = 792;
              if (r3 === r5) { block = 783; continue; }
              if (r3 === r4) { block = 764; continue; }
              r1[2] = r14;
              r6 = H.scope(null);
              r1[1] = r6;
              r16 = r1[0];
              r6[0] = r16;
              r6[1] = r13;
              r6[2] = r13;
              r6[3] = r13;
              r6[4] = r13;
              r6[5] = r13;
              r1[3] = r5;
              r6 = r14[3];
              r17 = r6.default;
              r16 = r17.getItem;
              r6 = r14[5];
              r16 = Reflect.apply(r16, r17, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r16;
              return r6;
            case 764:
              handler = 792;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 783:
              handler = 792;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 792:
              handler = -1;
              r6 = caught;
              r16 = r1[3];
              if (r15 === r16) { block = 811; continue; }
              r1[4] = r5;
              block = 66; continue;
            case 811:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 820:
              handler = -1;
              if (r3 === r5) { block = 852; continue; }
              if (r3 === r4) { block = 840; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 840:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 852:
              handler = -1;
              throw r0;
            case 854:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1134(void 0);
};
