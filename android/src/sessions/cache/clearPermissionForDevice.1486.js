// Metro 1486 · clearPermissionForDevice
module.exports = function(H) {
  // F1487
  function make1487(env) {
    return H.capture(function module1486(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make10665(scope);
      scope[7] = make10666(scope);
      scope[9] = make10673(scope);
      scope[10] = make10675(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearPermissionForDevice = make10672(scope);
      exports.loadPermission = make10674(scope);
      exports.peekPendingNewSessionPermission = make10668(scope);
      exports.permissionSnapshot = make10670(scope);
      exports.rememberPermission = make10671(scope);
      exports.setPendingNewSessionPermission = make10667(scope);
      exports.takePendingNewSessionPermission = make10669(scope);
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
      scope[4] = "@dsh/permission-preset/v1/";
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[8] = value11;
      return void 0;
    }, env);
  }

  // F10665 · keyOf
  function make10665(env) {
    return H.capture(function keyOf(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      return value + value6;
    }, env);
  }

  // F10666 · sanitize
  function make10666(env) {
    return H.capture(function sanitize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.isRecord;
      r2 = Reflect.apply(r2, r0, [r1]);
      if (r2) {
        r2 = r1.currentValue;
        if (!(!(typeof r2 === "string"))) {
          r2 = r1.currentValue;
          r1 = r2.trim;
          r3 = Reflect.apply(r1, r2, []);
          r1 = null;
          if (r3) {
            r2 = {currentValue: null};
            r2.currentValue = r3;
            r1 = r2;
          }
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F10667 · setPendingNewSessionPermission
  function make10667(env) {
    return H.capture(function setPendingNewSessionPermission(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg3;
            r1 = r2.trim;
            r4 = Reflect.apply(r1, r2, []);
            if (!r4) { block = 21; continue; }
            r5 = arg2;
            if (r5) { block = 25; continue; }
          case 21:
            r0 = void 0;
            return r0;
          case 25:
            r1 = env;
            r6 = arg1;
            r3 = r1[8];
            r2 = r3.set;
            r7 = r1[0];
            r1 = r1[1];
            r1 = r1[3];
            r0 = void 0;
            r1 = Reflect.apply(r7, r0, [r1]);
            r1 = r1.identitySegment;
            r6 = Reflect.apply(r1, r0, [r6]);
            r1 = "/";
            r1 = r6 + r1;
            r1 = r1 + r5;
            r1 = Reflect.apply(r2, r3, [r1, r4]);
            return r0;
        }
      }
    }, env);
  }

  // F10668 · peekPendingNewSessionPermission
  function make10668(env) {
    return H.capture(function peekPendingNewSessionPermission(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arg2;
      r0 = void 0;
      r1 = void 0;
      if (r5) {
        r2 = env;
        r6 = arg1;
        r4 = r2[8];
        r3 = r4.get;
        r7 = r2[0];
        r2 = r2[1];
        r2 = r2[3];
        r2 = Reflect.apply(r7, r0, [r2]);
        r2 = r2.identitySegment;
        r6 = Reflect.apply(r2, r0, [r6]);
        r2 = "/";
        r2 = r6 + r2;
        r2 = r2 + r5;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F10669 · takePendingNewSessionPermission
  function make10669(env) {
    return H.capture(function takePendingNewSessionPermission(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r2 = r2[3];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.identitySegment;
      r2 = arg1;
      r3 = Reflect.apply(r3, r0, [r2]);
      r2 = "/";
      r3 = r3 + r2;
      r2 = arg2;
      r4 = r3 + r2;
      r3 = r1[8];
      r1 = r3.get;
      r1 = Reflect.apply(r1, r3, [r4]);
      if (r1) {
        r2 = r3.delete;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F10670 · permissionSnapshot
  function make10670(env) {
    return H.capture(function permissionSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[5];
      r2 = r3.get;
      r4 = r1[4];
      r5 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r5, r0, [r1]);
      r5 = r1.identitySegment;
      r1 = arg1;
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = r4 + r1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F10671 · rememberPermission
  function make10671(env) {
    return H.capture(function rememberPermission(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = arg2;
      r6 = r2[0];
      r3 = r2[1];
      r5 = r3[3];
      r0 = void 0;
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.isRecord;
      r5 = Reflect.apply(r5, r0, [r4]);
      r1 = null;
      r7 = null;
      if (r5) {
        r5 = r4.currentValue;
        r7 = null;
        if (!(!(typeof r5 === "string"))) {
          r5 = r4.currentValue;
          r4 = r5.trim;
          r8 = Reflect.apply(r4, r5, []);
          r4 = null;
          if (r8) {
            r5 = {currentValue: null};
            r5.currentValue = r8;
            r4 = r5;
          }
          r7 = r4;
        }
      }
      if (!(r7)) {
        return r0;
      }
      r5 = arg1;
      r4 = r2[4];
      r3 = r3[3];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.identitySegment;
      r3 = Reflect.apply(r3, r0, [r5]);
      r5 = r4 + r3;
      r4 = r2[5];
      r3 = r4.get;
      r3 = Reflect.apply(r3, r4, [r5]);
      r1 = r3 == r1;
      r6 = void 0;
      if (!(r1)) {
        r6 = r3.currentValue;
      }
      r3 = r7.currentValue;
      if (!(r6 === r3)) {
        r3 = r4.set;
        r3 = Reflect.apply(r3, r4, [r5, r7]);
        r2 = r2[3];
        r4 = r2.default;
        r3 = r4.setItem;
        r2 = globalThis;
        r6 = H.globalValue("JSON");
        r2 = r6.stringify;
        r2 = Reflect.apply(r2, r6, [r7]);
        r4 = Reflect.apply(r3, r4, [r5, r2]);
        r3 = r4.catch;
        r2 = make22731(r0);
        r2 = Reflect.apply(r3, r4, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F10672 · clearPermissionForDevice
  function make10672(env) {
    return H.capture(function clearPermissionForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F10673 · _clearPermissionForDevice
  function make10673(env) {
    return H.capture(function _clearPermissionForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22732(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F10674 · loadPermission
  function make10674(env) {
    return H.capture(function loadPermission(arg1) {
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

  // F10675 · _loadPermission
  function make10675(env) {
    return H.capture(function _loadPermission() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22733(r4);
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

  // F22731
  function make22731(env) {
    return H.capture(function fn22731() {
      return void 0;
    }, env);
  }

  // F22732
  function make22732(env) {
    return H.capture(function fn22732(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[4] = 0;
      scope[7] = 0;
      return H.generator(make31763(scope));
    }, env);
  }

  // F22733
  function make22733(env) {
    return H.capture(function fn22733(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31764(scope));
    }, env);
  }

  // F31763 · ?anon_0_
  function make31763(env) {
    return H.capture(function fn31763(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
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
              if (r0 === r4) { block = 510; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = "/";
              if (r12 === r7) { block = 476; continue; }
            case 53:
              handler = 428;
              r2 = r4;
              r1[4] = r4;
              r12 = r1[5];
              if (r11 === r12) { block = 165; continue; }
              if (r5 === r12) { block = 145; continue; }
              if (r4 === r12) { block = 122; continue; }
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 90; continue; }
              r1[7] = r11;
              block = 126; continue;
            case 90:
              handler = 428;
              r1[7] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 113:
              handler = 428;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 122:
              handler = 428;
              r1[7] = r11;
            case 126:
              handler = 428;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 145:
              handler = 428;
              r12 = r1[6];
              r6 = r12;
              r1[7] = r11;
              r13 = r1[2];
              H.close(r13, true);
              throw r12;
            case 165:
              handler = 428;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 400; continue; }
              r13 = r1[0];
              r12 = r10[6];
              r14 = Reflect.apply(r12, r9, [r13]);
              r15 = r10[5];
              r12 = r15.delete;
              r12 = Reflect.apply(r12, r15, [r14]);
              r15 = r10[0];
              r12 = r10[1];
              r12 = r12[3];
              r12 = Reflect.apply(r15, r9, [r12]);
              r12 = r12.identitySegment;
              r12 = Reflect.apply(r12, r9, [r13]);
              r12 = r12 + r8;
              r1[1] = r11;
              r15 = r10[8];
              r13 = r15.keys;
              r18 = Reflect.apply(r13, r15, []);
              r13 = [];
              r17 = r1[1];
              r19 = r13;
              r15 = H.append(r19, r18, r17);
              r1[1] = r15;
              r1[3] = r13;
              r15 = r13;
              r13 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r13;
            case 292:
              handler = 428;
              r15 = r1[3];
              r13 = r1[2];
              step = H.next(r13); if (step) { r16 = step.value; } else { r13 = r16 = void 0; };
              r1[2] = r13;
              if (r13 === r9) { block = 349; continue; }
              r1[7] = r5;
              r13 = r16.startsWith;
              r13 = Reflect.apply(r13, r16, [r12]);
              if (!r13) { block = 343; continue; }
              r15 = r10[8];
              r13 = r15.delete;
              r13 = Reflect.apply(r13, r15, [r16]);
            case 343:
              handler = 428;
              r1[7] = r11;
              block = 292; continue;
            case 349:
              handler = 428;
              r1[7] = r4;
              r12 = r10[3];
              r13 = r12.default;
              r12 = r13.removeItem;
              r13 = Reflect.apply(r12, r13, [r14]);
              r1[5] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 400:
              handler = 428;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 419:
              handler = 428;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 428:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[6] = r12;
              r12 = r1[7];
              if (r11 === r12) { block = 467; continue; }
              if (r5 === r12) { block = 458; continue; }
              r1[5] = r4;
              block = 53; continue;
            case 458:
              handler = -1;
              r1[5] = r5;
              block = 53; continue;
            case 467:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 476:
              handler = -1;
              if (r3 === r5) { block = 508; continue; }
              if (r3 === r4) { block = 496; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 496:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 508:
              handler = -1;
              throw r0;
            case 510:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31764 · ?anon_0_
  function make31764(env) {
    return H.capture(function fn31764(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 498; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = globalThis;
              if (r6 === r7) { block = 464; continue; }
            case 51:
              handler = 436;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 264; continue; }
              if (r5 === r6) { block = 245; continue; }
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 213; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r14 = r6[1];
              r13 = null;
              if (!r14) { block = 140; continue; }
              r14 = r1[2];
              r14 = r14[7];
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r6 = r6[1];
              r6 = Reflect.apply(r15, r16, [r6]);
              r13 = Reflect.apply(r14, r10, [r6]);
            case 140:
              handler = 436;
              r6 = r1[1];
              r6[2] = r13;
              r13 = r6[2];
              if (!r13) { block = 182; continue; }
              r13 = r1[2];
              r15 = r13[5];
              r14 = r15.set;
              r13 = r6[0];
              r6 = r6[2];
              r6 = Reflect.apply(r14, r15, [r13, r6]);
            case 182:
              handler = 436;
              r6 = r1[1];
              r13 = r6[2];
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 213:
              handler = 436;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 236:
              handler = 436;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 245:
              handler = 436;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 264:
              handler = 436;
              if (r3 === r5) { block = 427; continue; }
              if (r3 === r4) { block = 408; continue; }
              r1[2] = r11;
              r6 = H.scope(null);
              r1[1] = r6;
              r14 = r1[0];
              r6[0] = r10;
              r6[1] = r10;
              r6[2] = r10;
              r13 = r11[6];
              r15 = Reflect.apply(r13, r10, [r14]);
              r6[0] = r15;
              r13 = r11[5];
              r6 = r13.get;
              r13 = Reflect.apply(r6, r13, [r15]);
              if (r13) { block = 389; continue; }
              r1[3] = r5;
              r6 = r11[3];
              r14 = r6.default;
              r6 = r14.getItem;
              r14 = Reflect.apply(r6, r14, [r15]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 389:
              handler = 436;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 408:
              handler = 436;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 427:
              handler = 436;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 436:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 455; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 455:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 464:
              handler = -1;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 484; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 484:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 496:
              handler = -1;
              throw r0;
            case 498:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  return make1487(void 0);
};
