// Metro 1505 · discoveredLanUrls
module.exports = function(H) {
  // F1506
  function make1506(env) {
    return H.capture(function module1505(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_discoveredLanUrls = make10881(scope);
      scope[3] = fn_discoveredLanUrls;
      scope[4] = make10883(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.discoveredLanUrls = fn_discoveredLanUrls;
      exports.verifyDiscoveredLan = make10882(scope);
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

  // F10881 · discoveredLanUrls
  function make10881(env) {
    return H.capture(function discoveredLanUrls(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r21 = env;
              r17 = void 0;
              r20 = void 0;
              r19 = void 0;
              r18 = void 0;
              r0 = arg2;
              if (!r0) { block = 41; continue; }
              r0 = arg1;
              r16 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r0]);
              if (r1) { block = 47; continue; }
            case 41:
              handler = -1;
              r1 = [];
              return r1;
            case 47:
              handler = -1;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r31 = r2;
              r1 = Reflect.construct(r1, []);
              r2 = H.isObject(r1) ? r1 : r2;
              r15 = r0;
              r1 = H.begin(r15);
              r14 = ":";
              r13 = "http://";
              r12 = 16;
              r11 = "]";
              r10 = "[";
              r9 = "::1";
              r8 = "127.0.0.1";
              r7 = "localhost";
              r6 = "%";
              r5 = "";
              r4 = 65535;
              r3 = 1024;
              r0 = 1;
            case 140:
              handler = -1;
              r22 = r15;
              step = H.next(r1); if (step) { r22 = step.value; } else { r1 = r22 = void 0; };
              r23 = r1;
              if (r23 === r17) { block = 661; continue; }
              handler = 654;
              r20 = r22;
              if (!r22) { block = 649; continue; }
              r22 = r20;
              r22 = r22.version;
              if (!(r22 === r0)) { block = 649; continue; }
              r24 = H.globalValue("Number");
              r23 = r24.isInteger;
              r22 = r20;
              r22 = r22.port;
              r22 = Reflect.apply(r23, r24, [r22]);
              if (!r22) { block = 649; continue; }
              r22 = r20;
              r22 = r22.port;
              if (r22 < r3) { block = 649; continue; }
              r22 = r20;
              r22 = r22.port;
              if (r22 > r4) { block = 649; continue; }
              r24 = H.globalValue("Array");
              r23 = r24.isArray;
              r22 = r20;
              r22 = r22.addresses;
              r22 = Reflect.apply(r23, r24, [r22]);
              if (!r22) { block = 649; continue; }
              r22 = r20;
              r24 = r22.addresses;
              r22 = r24;
              r23 = H.begin(r22);
            case 288:
              handler = 654;
              r24 = r22;
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r25 = r23;
              if (r25 === r17) { block = 644; continue; }
              handler = 637;
              r19 = r24;
              if (!(typeof r24 === "string")) { block = 632; continue; }
              r25 = r19;
              r24 = r25.trim;
              r26 = Reflect.apply(r24, r25, []);
              r25 = r26.replace;
              r24 = new RegExp("\\.$", "");
              r26 = Reflect.apply(r25, r26, [r24, r5]);
              r25 = r26.replace;
              r24 = new RegExp("^\\[|\\]$", "g");
              r24 = Reflect.apply(r25, r26, [r24, r5]);
              r18 = r24;
              if (!r24) { block = 627; continue; }
              r25 = r18;
              r24 = r25.includes;
              r24 = Reflect.apply(r24, r25, [r6]);
              if (r24) { block = 627; continue; }
              r26 = new RegExp("^[\\da-z.:-]+$", "i");
              r25 = r26.test;
              r24 = r18;
              r24 = Reflect.apply(r25, r26, [r24]);
              if (!r24) { block = 627; continue; }
              r25 = r21[0];
              r24 = r21[1];
              r24 = r24[2];
              r24 = Reflect.apply(r25, r17, [r24]);
              r25 = r24.isPrivateLanHost;
              r24 = r18;
              r24 = Reflect.apply(r25, r17, [r24]);
              if (!r24) { block = 627; continue; }
              r24 = r18;
              if (r24 === r7) { block = 627; continue; }
              r24 = r18;
              if (r24 === r8) { block = 627; continue; }
              r24 = r18;
              if (r24 === r9) { block = 627; continue; }
              r25 = r2.add;
              r26 = r18;
              r24 = r26.includes;
              r24 = Reflect.apply(r24, r26, [r14]);
              r26 = r18;
              if (r24) { block = 535; continue; }
              r27 = r26;
              block = 552; continue;
            case 535:
              handler = 637;
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r27 = Reflect.apply(r24, r10, [r26, r11]);
            case 552:
              handler = 637;
              r24 = r20;
              r26 = r24.port;
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r13, [r27, r14, r26]);
              r24 = Reflect.apply(r25, r2, [r24]);
              r24 = r2.size;
              if (r24 >= r12) { block = 597; continue; }
              block = 288; continue;
            case 597:
              handler = 637;
              r24 = [];
              r28 = 0;
              r30 = r24;
              r29 = r2;
              r25 = H.append(r30, r29, r28);
              handler = 654;
              r25 = r23;
              H.close(r25, false);
              handler = -1;
              r25 = r1;
              H.close(r25, false);
              return r24;
            case 627:
              handler = 637;
              block = 288; continue;
            case 632:
              handler = 637;
              block = 288; continue;
            case 637:
              handler = 654;
              r22 = caught;
              H.close(r23, true);
              throw r22;
            case 644:
              handler = 654;
              block = 140; continue;
            case 649:
              handler = 654;
              block = 140; continue;
            case 654:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 661:
              handler = -1;
              r0 = [];
              r28 = 0;
              r30 = r0;
              r29 = r2;
              r1 = H.append(r30, r29, r28);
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

  // F10882 · verifyDiscoveredLan
  function make10882(env) {
    return H.capture(function verifyDiscoveredLan(arg1, arg2, arg3) {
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

  // F10883 · _verifyDiscoveredLan
  function make10883(env) {
    return H.capture(function _verifyDiscoveredLan() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22830(r4);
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

  // F22830
  function make22830(env) {
    return H.capture(function fn22830(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      scope[5] = 0;
      return H.generator(make31803(scope));
    }, env);
  }

  // F31803 · ?anon_0_
  function make31803(env) {
    return H.capture(function fn31803(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 379; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = globalThis;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 345; continue; }
            case 51:
              handler = 317;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 152; continue; }
              if (r5 === r6) { block = 133; continue; }
              if (r3 === r5) { block = 124; continue; }
              if (r3 === r4) { block = 101; continue; }
              r1[5] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 101:
              handler = 317;
              r1[5] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 124:
              handler = 317;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 133:
              handler = 317;
              r1[5] = r11;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 152:
              handler = 317;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 289; continue; }
              r6 = H.scope(r8);
              r14 = r1[0];
              r13 = r1[1];
              r12 = r1[2];
              r6[0] = r12;
              r12 = r8[3];
              r15 = Reflect.apply(r12, r9, [r14, r13]);
              r12 = r15.length;
              if (r12) { block = 222; continue; }
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 222:
              handler = 317;
              r1[5] = r5;
              r13 = H.globalValue("Promise");
              r12 = r13.any;
              r14 = r15.map;
              r6 = make36564(r6);
              r6 = Reflect.apply(r6, r9, []);
              r6 = Reflect.apply(r14, r15, [r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 289:
              handler = 317;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 308:
              handler = 317;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 317:
              handler = -1;
              r6 = caught;
              r12 = r1[5];
              if (r11 === r12) { block = 336; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 336:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 345:
              handler = -1;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 365; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 365:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 377:
              handler = -1;
              throw r0;
            case 379:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36564
  function make36564(env) {
    return H.capture(function fn36564() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38274(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38275(scope);
    }, env);
  }

  // F38274
  function make38274(env) {
    return H.capture(function fn38274(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38903(scope));
    }, env);
  }

  // F38275
  function make38275(env) {
    return H.capture(function fn38275(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F38903 · ?anon_0_
  function make38903(env) {
    return H.capture(function fn38903(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 306; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 269; continue; }
              handler = 258;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 156; continue; }
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 128; continue; }
              if (r0) { block = 101; continue; }
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = void 0;
              r10 = "lan-unverified";
              r11 = r7;
              r5 = Reflect.construct(r8, [r10]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 101:
              handler = 258;
              r5 = r1[1];
              r7 = r5[0];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 128:
              handler = 258;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 147:
              handler = 258;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 156:
              handler = 258;
              r5 = 1;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 230; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r9 = r1[0];
              r7[0] = r9;
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 230:
              handler = 258;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 249:
              handler = 258;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 258:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 269:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 292; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 292:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 304:
              handler = -1;
              throw r0;
            case 306:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1506(void 0);
};
