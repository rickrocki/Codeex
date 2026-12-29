// Metro 784 · startMapper
module.exports = function(H) {
  // F785
  function make785(env) {
    return H.capture(function module784(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r5 = H.scope(env);
      r4 = global;
      r5[0] = r4;
      r7 = metroRequire;
      r5[1] = r7;
      r8 = exports;
      r4 = dependencies;
      r5[2] = r4;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r8, r9, r6]);
      r6 = make6940(r5);
      r8.startMapper = r6;
      r6 = make6941(r5);
      r8.stopMapper = r6;
      r6 = [];
      r8 = {code: H.text[12]};
      r6[0] = r8;
      r4 = r4[0];
      r2 = void 0;
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.isSharedValue;
      r6[1] = r4;
      r4 = H.scope(r5);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20816(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 16913838548758.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5[3] = r4;
      r0 = 9999;
      r5[4] = r0;
      r4 = {code: "(function pnpm_mappersNativeTs2(){let[createMapperRegistry,mapperID,worklet,inputs,outputs]=this.__closure;let mapperRegistry=global.__mapperRegistry;if(mapperRegistry===undefined){mapperRegistry=global.__mapperRegistry=createMapperRegistry();}mapperRegistry.start(mapperID,worklet,inputs,outputs);})"};
      r5[5] = r4;
      r4 = {code: "(function pnpm_mappersNativeTs3(){let[mapperID]=this.__closure;const mapperRegistry=global.__mapperRegistry;mapperRegistry===null||mapperRegistry===void 0||mapperRegistry.stop(mapperID);})"};
      r5[6] = r4;
      return r2;
    }, env);
  }

  // F6940 · startMapper
  function make6940(env) {
    return H.capture(function startMapper(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      r8 = arguments[1];
      r3 = void 0;
      if (!(!(r8 === r3))) {
        r8 = [];
      }
      r5 = arguments[2];
      if (!(!(r5 === r3))) {
        r5 = [];
      }
      r10 = env;
      r9 = arg1;
      r2 = r10[4];
      r0 = 1;
      r0 = r2 + r0;
      r10[4] = r0;
      r7 = r10[1];
      r6 = r10[2];
      r6 = r6[1];
      r6 = Reflect.apply(r7, r3, [r6]);
      r6 = r6.scheduleOnUI;
      r11 = r10[5];
      r7 = [];
      r7[0] = r11;
      r10 = r10[3];
      r7[1] = r10;
      r7[2] = r0;
      r7[3] = r9;
      r7[4] = r8;
      r7[5] = r5;
      r5 = H.scope(env);
      r5[0] = r3;
      r5[1] = r3;
      r5[2] = r3;
      r5[3] = r3;
      r5[4] = r3;
      r14 = r7;
      r8 = H.begin(r14);
      r7 = r14;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r2 = r7 === r3;
      r7 = void 0;
      if (!(r2)) {
        r7 = r9;
      }
      r13 = void 0;
      if (!(r2)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r4 = r10 === r3;
        r13 = void 0;
        r2 = r4;
        if (!(r4)) {
          r13 = r9;
          r2 = r4;
        }
      }
      r5[0] = r13;
      r12 = void 0;
      if (!(r2)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r4 = r10 === r3;
        r12 = void 0;
        r2 = r4;
        if (!(r4)) {
          r12 = r9;
          r2 = r4;
        }
      }
      r5[1] = r12;
      r11 = void 0;
      if (!(r2)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r10 = r8;
        r4 = r10 === r3;
        r11 = void 0;
        r2 = r4;
        if (!(r4)) {
          r11 = r9;
          r2 = r4;
        }
      }
      r5[2] = r11;
      r10 = void 0;
      if (!(r2)) {
        r9 = r14;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r15 = r8;
        r4 = r15 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r9;
          r2 = r4;
        }
      }
      r5[3] = r10;
      r9 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
        r15 = r8;
        r4 = r15 === r3;
        r9 = void 0;
        r2 = r4;
        if (!(r4)) {
          r9 = r14;
          r2 = r4;
        }
      }
      r5[4] = r9;
      if (!(r2)) {
        H.close(r8, false);
      }
      r5 = make30975(r5);
      r8 = [];
      r8[0] = r13;
      r8[1] = r12;
      r8[2] = r11;
      r8[3] = r10;
      r8[4] = r9;
      r5.__closure = r8;
      r1 = 4992448497009.0;
      r5.__workletHash = r1;
      r5.__initData = r7;
      r5 = Reflect.apply(r6, r3, [r5]);
      return r0;
    }, env);
  }

  // F6941 · stopMapper
  function make6941(env) {
    return H.capture(function stopMapper(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = env;
      r6 = r4[1];
      r5 = r4[2];
      r5 = r5[1];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.scheduleOnUI;
      r4 = r4[6];
      r6 = [];
      r6[0] = r4;
      r4 = arg1;
      r6[1] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r9 = r6;
      r7 = H.begin(r9);
      r6 = r9;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r9 = step.value; } else { r7 = r9 = void 0; };
        r10 = r7;
        r3 = r10 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r9;
          r1 = r3;
        }
      }
      r4[0] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make30976(r4);
      r7 = [];
      r7[0] = r8;
      r4.__closure = r7;
      r0 = 1973126588125.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r4 = Reflect.apply(r5, r2, [r4]);
      return r2;
    }, env);
  }

  // F20816 · createMapperRegistry
  function make20816(env) {
    return H.capture(function createMapperRegistry() {
      "use strict";
      const scope = H.scope(env);
      scope[3] = make30977(scope);
      const fn_mapperRun = make30978(scope);
      scope[7] = fn_mapperRun;
      scope[8] = make30979(scope);
      scope[9] = make30980(scope);
      scope[10] = make30981(scope);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const value3 = [];
      scope[1] = value3;
      scope[2] = false;
      const value4 = [];
      scope[4] = value4;
      const get_p = env.p;
      const value5 = get_p[0];
      value5.__requestMapperRunFinalizer = make30982(scope);
      scope[5] = false;
      scope[6] = false;
      value5.__mapperRun = fn_mapperRun;
      const value6 = {start: null, stop: null};
      value6.start = make30983(scope);
      value6.stop = make30984(scope);
      return value6;
    }, env);
  }

  // F30975 · pnpm_mappersNativeTs2
  function make30975(env) {
    return H.capture(function pnpm_mappersNativeTs2() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = env.p;
      r3 = r2[0];
      r6 = r3.__mapperRegistry;
      r0 = void 0;
      if (!(!(r6 === r0))) {
        r2 = r1[0];
        r2 = Reflect.apply(r2, r0, []);
        r3.__mapperRegistry = r2;
        r6 = r2;
      }
      r5 = r6.start;
      r10 = r1[1];
      r9 = r1[2];
      r8 = r1[3];
      r7 = r1[4];
      r11 = r6;
      r1 = Reflect.apply(r5, r11, [r10, r9, r8, r7]);
      return r0;
    }, env);
  }

  // F30976 · pnpm_mappersNativeTs3
  function make30976(env) {
    return H.capture(function pnpm_mappersNativeTs3() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r1 = r1[0];
      r3 = r1.__mapperRegistry;
      r0 = null;
      if (!(r3 == r0)) {
        r1 = env;
        r2 = r3.stop;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30977 · updateMappersOrder
  function make30977(env) {
    return H.capture(function updateMappersOrder() {
      "use strict";
      const scope = H.scope(null);
      scope[3] = make36186(scope);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const value3 = env[0];
      const get_forEach = value3.forEach;
      const value4 = make36187(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[1] = value6;
      const value7 = [];
      scope[2] = value7;
      const get_forEach2 = value3.forEach;
      const value8 = make36188(scope);
      Reflect.apply(get_forEach2, value3, [value8]);
      env[1] = value7;
      return void 0;
    }, env);
  }

  // F30978 · mapperRun
  function make30978(env) {
    return H.capture(function mapperRun() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = void 0;
              r2 = void 0;
              r6 = void 0;
              r1 = r3[2];
              if (r1) { block = 331; continue; }
              r4 = false;
              r2 = false;
              handler = 235;
              r1 = true;
              r3[2] = r1;
              r5 = r3[0];
              r7 = r5.size;
              r5 = r3[1];
              r5 = r5.length;
              if (r7 === r5) { block = 61; continue; }
              r7 = r3[3];
              r5 = 0;
              r5 = Reflect.apply(r7, r5, []);
            case 61:
              handler = 235;
              r5 = r3[5];
              if (!r5) { block = 138; continue; }
              r2 = true;
              r3[5] = r4;
              r7 = r3[1];
              r1 = r7;
              r5 = H.begin(r1);
            case 84:
              handler = 235;
              r7 = r1;
              step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
              r8 = r5;
              if (r8 === r0) { block = 138; continue; }
              handler = 131;
              r6 = r7;
              r7 = r7.dirty;
              if (!r7) { block = 129; continue; }
              r8 = r6;
              r8.dirty = r4;
              r7 = r8.worklet;
              r7 = Reflect.apply(r7, r8, []);
            case 129:
              handler = 131;
              block = 84; continue;
            case 131:
              handler = 235;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 138:
              handler = -1;
              r3[2] = r4;
              r1 = r2;
              if (!r1) { block = 171; continue; }
              r6 = r3[1];
              r5 = r6.some;
              r1 = make36189(r0);
              r1 = Reflect.apply(r5, r6, [r1]);
              r3[5] = r1;
            case 171:
              handler = -1;
              r1 = r3[5];
              if (!r1) { block = 188; continue; }
              r5 = r3[9];
              r1 = 0;
              r1 = Reflect.apply(r5, r1, []);
            case 188:
              handler = -1;
              r6 = r3[4];
              r1 = [];
              r3[4] = r1;
              r1 = r6;
              r5 = H.begin(r1);
            case 206:
              handler = -1;
              r6 = r1;
              step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
              r7 = r5;
              if (r7 === r0) { block = 233; continue; }
              handler = 226;
              r6 = Reflect.apply(r6, r0, []);
              block = 206; continue;
            case 226:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 233:
              handler = -1;
              return r0;
            case 235:
              handler = -1;
              r1 = caught;
              r3[2] = r4;
              if (!r2) { block = 267; continue; }
              r5 = r3[1];
              r4 = r5.some;
              r2 = make36189(r0);
              r2 = Reflect.apply(r4, r5, [r2]);
              r3[5] = r2;
            case 267:
              handler = -1;
              r2 = r3[5];
              if (!r2) { block = 284; continue; }
              r4 = r3[9];
              r2 = 0;
              r2 = Reflect.apply(r4, r2, []);
            case 284:
              handler = -1;
              r4 = r3[4];
              r2 = [];
              r3[4] = r2;
              r2 = r4;
              r3 = H.begin(r2);
            case 302:
              handler = -1;
              r4 = r2;
              step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
              r5 = r3;
              if (r5 === r0) { block = 329; continue; }
              handler = 322;
              r4 = Reflect.apply(r4, r0, []);
              block = 302; continue;
            case 322:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 329:
              handler = -1;
              throw r1;
            case 331:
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

  // F30979 · scheduledMapperRun
  function make30979(env) {
    return H.capture(function scheduledMapperRun() {
      "use strict";
      env[6] = false;
      const value = env[7];
      value();
      return void 0;
    }, env);
  }

  // F30980 · requestMapperRun
  function make30980(env) {
    return H.capture(function requestMapperRun() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[6];
      if (!(r0)) {
        r0 = true;
        r1[6] = r0;
        r2 = globalThis;
        r3 = H.globalValue("globalThis");
        r2 = r3.requestAnimationFrameFinalizer;
        r1 = r1[8];
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30981 · extractInputs
  function make30981(env) {
    return H.capture(function extractInputs(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r1 = arg1;
              r0 = arg2;
              r4 = void 0;
              r5 = void 0;
              r8 = void 0;
              r2 = globalThis;
              r7 = H.globalValue("Array");
              r3 = r7.isArray;
              r3 = Reflect.apply(r3, r7, [r1]);
              if (r3) { block = 167; continue; }
              r3 = env.p;
              r3 = r3[0];
              r3 = Reflect.apply(r3, r4, [r1]);
              if (r3) { block = 155; continue; }
              r7 = H.globalValue("Object");
              r3 = r7.getPrototypeOf;
              r7 = Reflect.apply(r3, r7, [r1]);
              r3 = H.globalValue("Object");
              r3 = r3.prototype;
              if (!(r7 === r3)) { block = 217; continue; }
              r3 = H.globalValue("Object");
              r2 = r3.values;
              r2 = Reflect.apply(r2, r3, [r1]);
              r7 = r2;
              r3 = H.begin(r7);
              r2 = 0;
            case 113:
              handler = -1;
              r9 = r7;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r10 = r3;
              if (r10 === r4) { block = 217; continue; }
              handler = 148;
              r8 = r9;
              if (!r9) { block = 146; continue; }
              r10 = r6[10];
              r9 = r8;
              r9 = Reflect.apply(r10, r2, [r9, r0]);
            case 146:
              handler = 148;
              block = 113; continue;
            case 148:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 155:
              handler = -1;
              r2 = r0.push;
              r2 = Reflect.apply(r2, r0, [r1]);
              block = 217; continue;
            case 167:
              handler = -1;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 0;
            case 175:
              handler = -1;
              r7 = r3;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 217; continue; }
              handler = 210;
              r5 = r7;
              if (!r7) { block = 208; continue; }
              r8 = r6[10];
              r7 = r5;
              r7 = Reflect.apply(r8, r1, [r7, r0]);
            case 208:
              handler = 210;
              block = 175; continue;
            case 210:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 217:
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

  // F30982
  function make30982(env) {
    return H.capture(function fn30982(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[4];
      r3 = r4.push;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = r1[2];
      if (!(r0)) {
        r0 = r1[6];
        if (!(r0)) {
          r0 = true;
          r1[6] = r0;
          r2 = globalThis;
          r3 = H.globalValue("globalThis");
          r2 = r3.requestAnimationFrameFinalizer;
          r1 = r1[8];
          r1 = Reflect.apply(r2, r3, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30983 · start
  function make30983(env) {
    return H.capture(function start(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r6 = H.scope(env);
              r5 = {id: null, dirty: true, worklet: null, inputs: null, outputs: null};
              r0 = arg1;
              r5.id = r0;
              r0 = arg2;
              r5.worklet = r0;
              r4 = r1[10];
              r0 = [];
              r2 = 0;
              r3 = arg3;
              r3 = Reflect.apply(r4, r2, [r3, r0]);
              r5.inputs = r0;
              r0 = arg4;
              r5.outputs = r0;
              r6[0] = r5;
              r4 = r1[0];
              r3 = r4.set;
              r0 = r5.id;
              r0 = Reflect.apply(r3, r4, [r0, r5]);
              r0 = [];
              r1[1] = r0;
              r0 = true;
              r1[5] = r0;
              r0 = r5.inputs;
              r3 = r0;
              r4 = H.begin(r3);
              r0 = void 0;
            case 112:
              handler = -1;
              r7 = r3;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 157; continue; }
              handler = 150;
              r9 = r10.addListener;
              r8 = r5.id;
              r7 = make36190(r6);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              block = 112; continue;
            case 150:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 157:
              handler = -1;
              r1 = r1[9];
              r1 = Reflect.apply(r1, r2, []);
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

  // F30984 · stop
  function make30984(env) {
    return H.capture(function stop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = r1[0];
              r2 = r4.get;
              r0 = arg1;
              r3 = Reflect.apply(r2, r4, [r0]);
              if (!r3) { block = 105; continue; }
              r2 = r4.delete;
              r0 = r3.id;
              r0 = Reflect.apply(r2, r4, [r0]);
              r0 = [];
              r1[1] = r0;
              r0 = true;
              r1[5] = r0;
              r0 = r3.inputs;
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 66:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
              r4 = r1;
              if (r4 === r0) { block = 105; continue; }
              handler = 98;
              r5 = r6.removeListener;
              r4 = r3.id;
              r4 = Reflect.apply(r5, r6, [r4]);
              block = 66; continue;
            case 98:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 105:
              handler = -1;
              r0 = void 0;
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

  // F36186 · dfs
  function make36186(env) {
    return H.capture(function dfs(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = r1[1];
              r2 = r4.add;
              r2 = Reflect.apply(r2, r4, [r3]);
              r2 = r3.inputs;
              r5 = r2;
              r4 = H.begin(r5);
              r2 = 0;
            case 40:
              handler = -1;
              r8 = r5;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r8 = r4;
              if (r8 === r0) { block = 147; continue; }
              handler = 140;
              r9 = r1[0];
              r8 = r9.get;
              r8 = Reflect.apply(r8, r9, [r10]);
              r7 = r8;
              if (!r8) { block = 138; continue; }
              r10 = r7;
              r8 = r10;
              r9 = H.begin(r8);
            case 83:
              handler = 140;
              r10 = r8;
              step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
              r10 = r9;
              if (r10 === r0) { block = 138; continue; }
              handler = 131;
              r6 = r12;
              r11 = r1[1];
              r10 = r11.has;
              r10 = Reflect.apply(r10, r11, [r12]);
              if (r10) { block = 129; continue; }
              r11 = r1[3];
              r10 = r6;
              r10 = Reflect.apply(r11, r2, [r10]);
            case 129:
              handler = 131;
              block = 83; continue;
            case 131:
              handler = 140;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 138:
              handler = 140;
              block = 40; continue;
            case 140:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 147:
              handler = -1;
              r2 = r1[2];
              r1 = r2.push;
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F36187
  function make36187(env) {
    return H.capture(function fn36187(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r3 = arg1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = r3.outputs;
              if (!r1) { block = 117; continue; }
              r7 = r3.outputs;
              r1 = r7;
              r2 = H.begin(r1);
            case 33:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 117; continue; }
              handler = 110;
              r5 = r8;
              r10 = r6[0];
              r7 = r10.get;
              r7 = Reflect.apply(r7, r10, [r8]);
              r4 = r7;
              if (r7 === r0) { block = 86; continue; }
              r8 = r4;
              r7 = r8.push;
              r7 = Reflect.apply(r7, r8, [r3]);
              block = 108; continue;
            case 86:
              handler = 110;
              r9 = r10.set;
              r8 = r5;
              r7 = [];
              r7[0] = r3;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
            case 108:
              handler = 110;
              block = 33; continue;
            case 110:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 117:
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

  // F36188
  function make36188(env) {
    return H.capture(function fn36188(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r3 = arg1;
      r5 = r2[1];
      r4 = r5.has;
      r4 = Reflect.apply(r4, r5, [r3]);
      if (!(r4)) {
        r2 = r2[3];
        r0 = 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36189
  function make36189(env) {
    return H.capture(function fn36189(arg1) {
      "use strict";
      return arg1.dirty;
    }, env);
  }

  // F36190
  function make36190(env) {
    return H.capture(function fn36190() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[0];
      r1 = true;
      r2.dirty = r1;
      r2 = env.p;
      r2[5] = r1;
      r0 = r2[2];
      if (!(r0)) {
        r0 = r2[6];
        if (!(r0)) {
          r2[6] = r1;
          r3 = globalThis;
          r4 = H.globalValue("globalThis");
          r3 = r4.requestAnimationFrameFinalizer;
          r2 = r2[8];
          r2 = Reflect.apply(r3, r4, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make785(void 0);
};
