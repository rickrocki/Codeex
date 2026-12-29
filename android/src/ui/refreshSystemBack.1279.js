// Metro 1279 · refreshSystemBack
module.exports = function(H) {
  // F1280
  function make1280(env) {
    return H.capture(function module1279(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_refreshSystemBack = make9803(scope);
      scope[15] = fn_refreshSystemBack;
      scope[16] = make9804(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getSystemBackHandler = make9802(scope);
      exports.refreshSystemBack = fn_refreshSystemBack;
      exports.registerBackSurface = make9800(scope);
      exports.setSystemBackHandler = make9801(scope);
      exports.shutdownSystemBack = make9805(scope);
      exports.systemBackSupported = make9799(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = 140;
      scope[4] = 180;
      scope[5] = 220;
      scope[6] = 400;
      scope[7] = "dsh.system.back";
      scope[9] = false;
      scope[10] = false;
      scope[11] = null;
      const value3 = [];
      scope[12] = value3;
      scope[13] = null;
      scope[14] = null;
      const value4 = {code: "(function systemBackTs1(finished){let[runOnJS,finishCommitted,_surface3]=this.__closure;if(!finished)return;runOnJS(finishCommitted)(_surface3.token);})"};
      scope[17] = value4;
      const value5 = {code: "(function systemBackTs2(finished){let[runOnJS,finishCommitted,_surface4]=this.__closure;if(!finished)return;runOnJS(finishCommitted)(_surface4.token);})"};
      scope[18] = value5;
      return void 0;
    }, env);
  }

  // F9799 · systemBackSupported
  function make9799(env) {
    return H.capture(function systemBackSupported() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[8];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r2 = r3[2];
        r2 = r2.NativeModules;
        r2 = r2.DSHSystemBack;
        r0 = null;
        if (!(!(r2 == r0))) {
          r2 = null;
        }
        r3[8] = r2;
        r4 = r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Boolean");
      r2 = r4;
      if (r2) {
        r2 = r4.supported;
      }
      r2 = Reflect.apply(r3, r1, [r2]);
      return r2;
    }, env);
  }

  // F9800 · registerBackSurface
  function make9800(env) {
    return H.capture(function registerBackSurface(arg1, arg2) {
      const scope = H.scope(env);
      const value = {token: null, hooks: null};
      value.token = arg1;
      value.hooks = arg2;
      scope[0] = value;
      const value2 = env[12];
      const value3 = [];
      const value4 = H.append(value3, value2, 0);
      H.own(value3, value4, value, true);
      env[12] = value3;
      scope[1] = true;
      return make22194(scope);
    }, env);
  }

  // F9801 · setSystemBackHandler
  function make9801(env) {
    return H.capture(function setSystemBackHandler(arg1) {
      env[11] = arg1;
      const value = env[15];
      value();
      return void 0;
    }, env);
  }

  // F9802 · getSystemBackHandler
  function make9802(env) {
    return H.capture(function getSystemBackHandler() {
      return env[11];
    }, env);
  }

  // F9803 · refreshSystemBack
  function make9803(env) {
    return H.capture(function refreshSystemBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r7 = r6[8];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r3 = r6[2];
        r3 = r3.NativeModules;
        r3 = r3.DSHSystemBack;
        r0 = null;
        if (!(!(r3 == r0))) {
          r3 = null;
        }
        r6[8] = r3;
        r7 = r3;
      }
      r3 = globalThis;
      r5 = H.globalValue("Boolean");
      r4 = r7;
      if (r4) {
        r4 = r7.supported;
      }
      r4 = Reflect.apply(r5, r1, [r4]);
      if (!(r4)) {
        return r1;
      }
      r0 = r6[9];
      if (!(r0)) {
        r0 = true;
        r6[9] = r0;
        r4 = r6[2];
        r8 = r4.DeviceEventEmitter;
        r7 = r8.addListener;
        r5 = r6[7];
        r4 = make22195(r6);
        r4 = Reflect.apply(r7, r8, [r5, r4]);
      }
      r4 = r6[13];
      r0 = null;
      if (!(!(r4 === r0))) {
        r4 = H.globalValue("Boolean");
        r7 = r6[11];
        r2 = r7 == r0;
        r3 = void 0;
        if (!(r2)) {
          r5 = r7.canGoBack;
          r3 = Reflect.apply(r5, r7, []);
        }
        r5 = Reflect.apply(r4, r1, [r3]);
        r3 = r6[10];
        if (!(r5 === r3)) {
          r6[10] = r5;
          r4 = r6[8];
          if (!(!(r4 === r1))) {
            r3 = r6[2];
            r3 = r3.NativeModules;
            r3 = r3.DSHSystemBack;
            if (!(!(r3 == r0))) {
              r3 = null;
            }
            r6[8] = r3;
            r4 = r3;
          }
          if (!(r4 == r0)) {
            r3 = r4.setIntercepting;
            if (!(r3 == r0)) {
              r3 = Reflect.apply(r3, r4, [r5]);
            }
          }
          return r1;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F9804 · finishCommitted
  function make9804(env) {
    return H.capture(function finishCommitted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r5 = arg1;
      r4 = {token: null};
      r4.token = r5;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r6 = r3[0];
        r5 = r3[1];
        r5 = r5[1];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
        r5 = r5.markSwipePop;
        r5 = Reflect.apply(r5, r1, []);
      }
      r1 = null;
      r3[13] = r1;
      r6 = r3[11];
      if (!(r6 == r1)) {
        r5 = r6.goBack;
        r5 = Reflect.apply(r5, r6, []);
      }
      r6 = r4.hooks;
      if (!(r6 == r1)) {
        r5 = r6.onEnd;
        if (!(r5 == r1)) {
          r1 = false;
          r5 = Reflect.apply(r5, r6, [r1]);
        }
      }
      r5 = r4.token;
      r4 = H.scope(env);
      r4[0] = r5;
      r5 = r3[14];
      if (r5) {
        r5 = globalThis;
        r6 = H.globalValue("clearTimeout");
        r5 = r3[14];
        r1 = void 0;
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r5 = globalThis;
      r5 = H.globalValue("setTimeout");
      r2 = r3[6];
      r1 = void 0;
      r4 = make22196(r4);
      r4 = Reflect.apply(r5, r1, [r4, r2]);
      r3[14] = r4;
      r3 = r3[15];
      r2 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F9805 · shutdownSystemBack
  function make9805(env) {
    return H.capture(function shutdownSystemBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = env;
      r1 = null;
      r5[11] = r1;
      r5[13] = r1;
      r3 = [];
      r5[12] = r3;
      r3 = r5[10];
      if (r3) {
        r0 = false;
        r5[10] = r0;
        r4 = r5[8];
        r2 = void 0;
        if (!(!(r4 === r2))) {
          r3 = r5[2];
          r3 = r3.NativeModules;
          r3 = r3.DSHSystemBack;
          if (!(!(r3 == r1))) {
            r3 = null;
          }
          r5[8] = r3;
          r4 = r3;
        }
        if (!(r4 == r1)) {
          r3 = r4.setIntercepting;
          if (!(r3 == r1)) {
            r3 = Reflect.apply(r3, r4, [r0]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22194
  function make22194(env) {
    return H.capture(function fn22194() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r1 = r3[1];
      if (!(r1)) {
        r1 = void 0;
        return r1;
      }
      r1 = false;
      r3[1] = r1;
      r2 = env.p;
      r5 = r2[12];
      r4 = r5.lastIndexOf;
      r3 = r3[0];
      r4 = Reflect.apply(r4, r5, [r3]);
      r0 = 0;
      if (!(!(r4 >= r0))) {
        r3 = r2[12];
        r2 = r3.splice;
        r0 = 1;
        r2 = Reflect.apply(r2, r3, [r4, r0]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F22195
  function make22195(env) {
    return H.capture(function fn22195(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = r7[11];
            if (!r5) { block = 1994; continue; }
            r9 = arg1;
            r10 = r7[0];
            r8 = r7[1];
            r5 = r8[1];
            r3 = void 0;
            r5 = Reflect.apply(r10, r3, [r5]);
            r5 = r5.edgeSwipeState;
            r6 = Reflect.apply(r5, r3, []);
            r11 = r9.phase;
            r5 = "started";
            if (r5 === r11) { block = 1729; continue; }
            r5 = "progressed";
            if (r5 === r11) { block = 1587; continue; }
            r5 = "cancelled";
            if (r5 === r11) { block = 1389; continue; }
            r5 = "committed";
            if (r5 === r11) { block = 786; continue; }
            r5 = "pressed";
            if (!(r5 === r11)) { block = 1994; continue; }
            r5 = r7[12];
            r5 = r5.length;
            r0 = 0;
            r2 = r5 > r0;
            r11 = null;
            r13 = null;
            if (!r2) { block = 151; continue; }
            r5 = r7[12];
            r12 = r5.length;
            r1 = 1;
            r1 = r12 - r1;
            r13 = r5[r1];
          case 151:
            if (!r13) { block = 627; continue; }
            r5 = r13.hooks;
            if (r5) { block = 627; continue; }
            r14 = r7[11];
            r2 = r14 == r11;
            r5 = void 0;
            if (r2) { block = 192; continue; }
            r12 = r14.animate;
            r5 = Reflect.apply(r12, r14, []);
          case 192:
            if (!(r5 == r11)) { block = 198; continue; }
            r5 = true;
          case 198:
            if (!r5) { block = 627; continue; }
            r7[13] = r11;
            r5 = r8[1];
            r5 = Reflect.apply(r10, r3, [r5]);
            r5 = r5.edgeSwipeState;
            r5 = Reflect.apply(r5, r3, []);
            r14 = r5.owner;
            r12 = r8[1];
            r12 = Reflect.apply(r10, r3, [r12]);
            r12 = r12.EDGE_SWIPE_IDLE;
            r14.value = r12;
            r12 = r5.x;
            r12.value = r0;
            r12 = r5.progress;
            r12.value = r0;
            r5 = r5.fade;
            r5.value = r0;
            r12 = r6.owner;
            r5 = r13.token;
            r12.value = r5;
            r5 = r6.fade;
            r0 = 1;
            r5.value = r0;
            r12 = r6.progress;
            r5 = r8[2];
            r5 = Reflect.apply(r10, r3, [r5]);
            r15 = r5.withTiming;
            r14 = {duration: null};
            r2 = r7[5];
            r14.duration = r2;
            r5 = r7[18];
            r16 = [];
            r16[0] = r5;
            r5 = r8[2];
            r5 = Reflect.apply(r10, r3, [r5]);
            r5 = r5.runOnJS;
            r16[1] = r5;
            r5 = r7[16];
            r16[2] = r5;
            r16[3] = r13;
            r5 = H.scope(null);
            r5[0] = r3;
            r5[1] = r3;
            r5[2] = r3;
            r21 = r16;
            r17 = H.begin(r21);
            r16 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r16 = r17;
            r2 = r16 === r3;
            r16 = void 0;
            if (r2) { block = 446; continue; }
            r16 = r18;
          case 446:
            r20 = void 0;
            if (r2) { block = 479; continue; }
            r18 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r4 = r19 === r3;
            r20 = void 0;
            r2 = r4;
            if (r4) { block = 479; continue; }
            r20 = r18;
            r2 = r4;
          case 479:
            r5[0] = r20;
            r19 = void 0;
            if (r2) { block = 516; continue; }
            r18 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r22 = r17;
            r4 = r22 === r3;
            r19 = void 0;
            r2 = r4;
            if (r4) { block = 516; continue; }
            r19 = r18;
            r2 = r4;
          case 516:
            r5[1] = r19;
            r18 = void 0;
            if (r2) { block = 550; continue; }
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r22 = r17;
            r4 = r22 === r3;
            r18 = void 0;
            r2 = r4;
            if (r4) { block = 550; continue; }
            r18 = r21;
            r2 = r4;
          case 550:
            r5[2] = r18;
            if (r2) { block = 560; continue; }
            H.close(r17, false);
          case 560:
            r5 = make31559(r5);
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r17[2] = r18;
            r5.__closure = r17;
            r1 = 12772596230060.0;
            r5.__workletHash = r1;
            r5.__initData = r16;
            r5 = Reflect.apply(r15, r3, [r0, r14, r5]);
            r12.value = r5;
            block = 1994; continue;
          case 627:
            r5 = null;
            if (!r13) { block = 651; continue; }
            r12 = {token: null};
            r13 = r13.token;
            r12.token = r13;
            r5 = r12;
          case 651:
            r7[13] = r11;
            r13 = r7[11];
            if (r13 == r11) { block = 673; continue; }
            r12 = r13.goBack;
            r12 = Reflect.apply(r12, r13, []);
          case 673:
            if (r5 == r11) { block = 704; continue; }
            r13 = r5.hooks;
            if (r13 == r11) { block = 704; continue; }
            r12 = r13.onEnd;
            if (r12 == r11) { block = 704; continue; }
            r2 = false;
            r12 = Reflect.apply(r12, r13, [r2]);
          case 704:
            r11 = null;
            if (!r5) { block = 715; continue; }
            r11 = r5.token;
          case 715:
            r5 = H.scope(env);
            r5[0] = r11;
            r11 = r7[14];
            if (!r11) { block = 746; continue; }
            r11 = globalThis;
            r12 = H.globalValue("clearTimeout");
            r11 = r7[14];
            r11 = Reflect.apply(r12, r3, [r11]);
          case 746:
            r11 = globalThis;
            r11 = H.globalValue("setTimeout");
            r2 = r7[6];
            r5 = make22196(r5);
            r5 = Reflect.apply(r11, r3, [r5, r2]);
            r7[14] = r5;
            r5 = r7[15];
            r2 = Reflect.apply(r5, r3, []);
            block = 1994; continue;
          case 786:
            r5 = r7[13];
            r11 = null;
            r7[13] = r11;
            if (!r5) { block = 1208; continue; }
            r12 = r5.hooks;
            if (r12) { block = 1208; continue; }
            r14 = r7[11];
            r2 = r14 == r11;
            r12 = void 0;
            if (r2) { block = 837; continue; }
            r13 = r14.animate;
            r12 = Reflect.apply(r13, r14, []);
          case 837:
            if (!(r12 == r11)) { block = 843; continue; }
            r12 = true;
          case 843:
            if (!r12) { block = 1208; continue; }
            r13 = r6.progress;
            r12 = r8[2];
            r12 = Reflect.apply(r10, r3, [r12]);
            r15 = r12.withTiming;
            r14 = {duration: null, easing: null};
            r2 = r7[3];
            r14.duration = r2;
            r12 = r8[2];
            r12 = Reflect.apply(r10, r3, [r12]);
            r17 = r12.Easing;
            r16 = r17.out;
            r12 = r8[2];
            r12 = Reflect.apply(r10, r3, [r12]);
            r12 = r12.Easing;
            r12 = r12.quad;
            r12 = Reflect.apply(r16, r17, [r12]);
            r14.easing = r12;
            r12 = r7[17];
            r16 = [];
            r16[0] = r12;
            r12 = r8[2];
            r12 = Reflect.apply(r10, r3, [r12]);
            r12 = r12.runOnJS;
            r16[1] = r12;
            r12 = r7[16];
            r16[2] = r12;
            r16[3] = r5;
            r12 = H.scope(null);
            r12[0] = r3;
            r12[1] = r3;
            r12[2] = r3;
            r21 = r16;
            r17 = H.begin(r21);
            r16 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r16 = r17;
            r2 = r16 === r3;
            r16 = void 0;
            if (r2) { block = 1024; continue; }
            r16 = r18;
          case 1024:
            r20 = void 0;
            if (r2) { block = 1057; continue; }
            r18 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r19 = r17;
            r4 = r19 === r3;
            r20 = void 0;
            r2 = r4;
            if (r4) { block = 1057; continue; }
            r20 = r18;
            r2 = r4;
          case 1057:
            r12[0] = r20;
            r19 = void 0;
            if (r2) { block = 1094; continue; }
            r18 = r21;
            step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
            r22 = r17;
            r4 = r22 === r3;
            r19 = void 0;
            r2 = r4;
            if (r4) { block = 1094; continue; }
            r19 = r18;
            r2 = r4;
          case 1094:
            r12[1] = r19;
            r18 = void 0;
            if (r2) { block = 1128; continue; }
            step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
            r22 = r17;
            r4 = r22 === r3;
            r18 = void 0;
            r2 = r4;
            if (r4) { block = 1128; continue; }
            r18 = r21;
            r2 = r4;
          case 1128:
            r12[2] = r18;
            if (r2) { block = 1138; continue; }
            H.close(r17, false);
          case 1138:
            r12 = make31558(r12);
            r17 = [];
            r17[0] = r20;
            r17[1] = r19;
            r17[2] = r18;
            r12.__closure = r17;
            r0 = 12511816721423.0;
            r12.__workletHash = r0;
            r12.__initData = r16;
            r0 = 1;
            r12 = Reflect.apply(r15, r3, [r0, r14, r12]);
            r13.value = r12;
            block = 1994; continue;
          case 1208:
            r2 = r5 == r11;
            r12 = void 0;
            if (r2) { block = 1223; continue; }
            r12 = r5.token;
          case 1223:
            if (!(r12 == r11)) { block = 1229; continue; }
            r12 = 0;
          case 1229:
            r0 = 0;
            if (!(r12 > r0)) { block = 1254; continue; }
            r12 = r8[1];
            r12 = Reflect.apply(r10, r3, [r12]);
            r12 = r12.markSwipePop;
            r12 = Reflect.apply(r12, r3, []);
          case 1254:
            r7[13] = r11;
            r13 = r7[11];
            if (r13 == r11) { block = 1276; continue; }
            r12 = r13.goBack;
            r12 = Reflect.apply(r12, r13, []);
          case 1276:
            if (r5 == r11) { block = 1307; continue; }
            r13 = r5.hooks;
            if (r13 == r11) { block = 1307; continue; }
            r12 = r13.onEnd;
            if (r12 == r11) { block = 1307; continue; }
            r2 = false;
            r12 = Reflect.apply(r12, r13, [r2]);
          case 1307:
            r11 = null;
            if (!r5) { block = 1318; continue; }
            r11 = r5.token;
          case 1318:
            r5 = H.scope(env);
            r5[0] = r11;
            r11 = r7[14];
            if (!r11) { block = 1349; continue; }
            r11 = globalThis;
            r12 = H.globalValue("clearTimeout");
            r11 = r7[14];
            r11 = Reflect.apply(r12, r3, [r11]);
          case 1349:
            r11 = globalThis;
            r11 = H.globalValue("setTimeout");
            r2 = r7[6];
            r5 = make22196(r5);
            r5 = Reflect.apply(r11, r3, [r5, r2]);
            r7[14] = r5;
            r5 = r7[15];
            r2 = Reflect.apply(r5, r3, []);
            block = 1994; continue;
          case 1389:
            r5 = r7[13];
            r2 = null;
            r7[13] = r2;
            if (!r5) { block = 1574; continue; }
            r13 = r7[11];
            r4 = r13 == r2;
            r11 = void 0;
            if (r4) { block = 1428; continue; }
            r12 = r13.animate;
            r11 = Reflect.apply(r12, r13, []);
          case 1428:
            if (!(r11 == r2)) { block = 1434; continue; }
            r11 = true;
          case 1434:
            r12 = r6.progress;
            if (r11) { block = 1453; continue; }
            r0 = 0;
            r12.value = r0;
            block = 1547; continue;
          case 1453:
            r11 = r8[2];
            r11 = Reflect.apply(r10, r3, [r11]);
            r13 = r11.withTiming;
            r11 = {duration: null, easing: null};
            r4 = r7[4];
            r11.duration = r4;
            r14 = r8[2];
            r14 = Reflect.apply(r10, r3, [r14]);
            r16 = r14.Easing;
            r15 = r16.out;
            r14 = r8[2];
            r14 = Reflect.apply(r10, r3, [r14]);
            r14 = r14.Easing;
            r14 = r14.quad;
            r14 = Reflect.apply(r15, r16, [r14]);
            r11.easing = r14;
            r0 = 0;
            r11 = Reflect.apply(r13, r3, [r0, r11]);
            r12.value = r11;
          case 1547:
            r11 = r5.hooks;
            if (r11 == r2) { block = 1574; continue; }
            r5 = r11.onEnd;
            if (r5 == r2) { block = 1574; continue; }
            r2 = true;
            r5 = Reflect.apply(r5, r11, [r2]);
          case 1574:
            r5 = r7[15];
            r2 = Reflect.apply(r5, r3, []);
            block = 1994; continue;
          case 1587:
            r5 = r7[13];
            if (!r5) { block = 1994; continue; }
            r13 = r7[11];
            r2 = null;
            r4 = r13 == r2;
            r11 = void 0;
            if (r4) { block = 1622; continue; }
            r12 = r13.animate;
            r11 = Reflect.apply(r12, r13, []);
          case 1622:
            if (!(r11 == r2)) { block = 1628; continue; }
            r11 = true;
          case 1628:
            if (!r11) { block = 1994; continue; }
            r13 = globalThis;
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r14 = H.globalValue("Math");
            r13 = r14.min;
            r9 = r9.progress;
            r0 = 1;
            r9 = Reflect.apply(r13, r14, [r0, r9]);
            r0 = 0;
            r11 = Reflect.apply(r11, r12, [r0, r9]);
            r9 = r6.progress;
            r9.value = r11;
            r9 = r5.hooks;
            if (r9 == r2) { block = 1994; continue; }
            r5 = r9.onProgress;
            if (r5 == r2) { block = 1994; continue; }
            r5 = Reflect.apply(r5, r9, [r11]);
            block = 1994; continue;
          case 1729:
            r5 = r7[12];
            r5 = r5.length;
            r0 = 0;
            r4 = r5 > r0;
            r2 = null;
            r5 = null;
            if (!r4) { block = 1771; continue; }
            r9 = r7[12];
            r11 = r9.length;
            r1 = 1;
            r1 = r11 - r1;
            r5 = r9[r1];
          case 1771:
            r7[13] = r5;
            r9 = r8[1];
            r9 = Reflect.apply(r10, r3, [r9]);
            r9 = r9.edgeSwipeState;
            r9 = Reflect.apply(r9, r3, []);
            r12 = r9.owner;
            r11 = r8[1];
            r11 = Reflect.apply(r10, r3, [r11]);
            r11 = r11.EDGE_SWIPE_IDLE;
            r12.value = r11;
            r11 = r9.x;
            r11.value = r0;
            r11 = r9.progress;
            r11.value = r0;
            r9 = r9.fade;
            r9.value = r0;
            r9 = r6.owner;
            if (r5) { block = 1882; continue; }
            r8 = r8[1];
            r8 = Reflect.apply(r10, r3, [r8]);
            r8 = r8.EDGE_SWIPE_IDLE;
            block = 1888; continue;
          case 1882:
            r8 = r5.token;
          case 1888:
            r9.value = r8;
            r8 = r6.x;
            r8.value = r0;
            r8 = r6.progress;
            r8.value = r0;
            r6 = r6.fade;
            r9 = r7[11];
            r4 = r9 == r2;
            r7 = void 0;
            if (r4) { block = 1946; continue; }
            r8 = r9.animate;
            r7 = Reflect.apply(r8, r9, []);
          case 1946:
            if (!(r7 == r2)) { block = 1952; continue; }
            r7 = true;
          case 1952:
            r0 = 0;
            if (!r7) { block = 1960; continue; }
            r0 = 1;
          case 1960:
            r6.value = r0;
            if (r5 == r2) { block = 1994; continue; }
            r6 = r5.hooks;
            if (r6 == r2) { block = 1994; continue; }
            r5 = r6.onStart;
            if (r5 == r2) { block = 1994; continue; }
            r5 = Reflect.apply(r5, r6, []);
          case 1994:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F22196
  function make22196(env) {
    return H.capture(function fn22196() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r2 = null;
            r3[14] = r2;
            r4 = env;
            r7 = r4[0];
            r6 = r3[0];
            r4 = r3[1];
            r3 = r4[1];
            r1 = void 0;
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.edgeSwipeState;
            r3 = Reflect.apply(r3, r1, []);
            if (r7 === r2) { block = 64; continue; }
            r5 = r3.owner;
            r5 = r5.value;
            if (!(r5 === r7)) { block = 128; continue; }
          case 64:
            r5 = r3.owner;
            r4 = r4[1];
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.EDGE_SWIPE_IDLE;
            r5.value = r4;
            r4 = r3.x;
            r0 = 0;
            r4.value = r0;
            r4 = r3.progress;
            r4.value = r0;
            r3 = r3.fade;
            r3.value = r0;
          case 128:
            return r1;
        }
      }
    }, env);
  }

  // F31558 · systemBackTs1
  function make31558(env) {
    return H.capture(function systemBackTs1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = void 0;
      r1 = arg1;
      if (!(r1)) {
        return r0;
      }
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r1 = r1[2];
      r1 = r1.token;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F31559 · systemBackTs2
  function make31559(env) {
    return H.capture(function systemBackTs2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = void 0;
      r1 = arg1;
      if (!(r1)) {
        return r0;
      }
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r1 = r1[2];
      r1 = r1.token;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make1280(void 0);
};
