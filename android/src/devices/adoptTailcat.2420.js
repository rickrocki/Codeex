// Metro 2420 · adoptTailcat
module.exports = function(H) {
  // F2421
  function make2421(env) {
    return H.capture(function module2420(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make16710(scope);
      scope[4] = make16711(scope);
      scope[5] = make16712(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.adoptTailcat = make16709(scope);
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

  // F16709 · adoptTailcat
  function make16709(env) {
    return H.capture(function adoptTailcat(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F16710 · _adoptTailcat
  function make16710(env) {
    return H.capture(function _adoptTailcat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27245(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F16711 · startEnrolledTunnel
  function make16711(env) {
    return H.capture(function startEnrolledTunnel(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F16712 · _startEnrolledTunnel
  function make16712(env) {
    return H.capture(function _startEnrolledTunnel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27246(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F27245
  function make27245(env) {
    return H.capture(function fn27245(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34159(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27246
  function make27246(env) {
    return H.capture(function fn27246(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make34160(scope));
    }, env);
  }

  // F34159 · ?anon_0_
  function make34159(env) {
    return H.capture(function fn34159(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1770; continue; }
              r0 = arg2;
              r3 = arg1;
              r27 = r2;
              r7 = 3;
              r26 = 0;
              r25 = void 0;
              r5 = 1;
              r24 = env.p;
              r23 = "tunnelNote";
              r22 = 4;
              r21 = "noKey";
              r20 = "";
              r19 = "noModule";
              r18 = "tailcat";
              r17 = "tunnelBaseUrl";
              r16 = "hostRejected";
              r15 = "requestFailed";
              r14 = "hostRefused";
              r13 = "tunnel-unavailable";
              r12 = null;
              r11 = "startFailed";
              r10 = 48941;
              r9 = globalThis;
              r8 = true;
              if (r27 === r7) { block = 1736; continue; }
            case 120:
              handler = 1701;
              r2 = r4;
              r1[8] = r4;
              r27 = r1[7];
              if (r26 === r27) { block = 1556; continue; }
              if (r5 === r27) { block = 992; continue; }
              if (r4 === r27) { block = 877; continue; }
              if (r7 === r27) { block = 695; continue; }
              if (r3 === r5) { block = 686; continue; }
              if (r3 === r4) { block = 663; continue; }
              r27 = r1[3];
              r27[7] = r0;
              r1[6] = r26;
              r27 = r27[2];
              r27 = Reflect.apply(r27, r25, []);
              if (r27) { block = 215; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: false, done: true};
              return r27;
            case 215:
              handler = 1701;
              r27 = r1[3];
              r28 = r27[7];
              if (!r28) { block = 630; continue; }
              r27 = r27[7];
              r27 = r27.ok;
              if (!(r27 === r8)) { block = 630; continue; }
              r27 = r1[3];
              r27 = r27[7];
              r27 = r27.address;
              if (!(typeof r27 === "string")) { block = 630; continue; }
              r27 = r1[3];
              r27 = r27[7];
              r27 = r27.address;
              if (!r27) { block = 630; continue; }
              r27 = r1[3];
              r29 = H.globalValue("Number");
              r28 = r27[7];
              r28 = r28.port;
              r28 = Reflect.apply(r29, r25, [r28]);
              r27[10] = r28;
              r27 = r27[3];
              if (!r27) { block = 347; continue; }
              r27 = r1[3];
              r28 = r27[3];
              r27 = r27[7];
              r27 = r27.address;
              if (r28 === r27) { block = 497; continue; }
            case 347:
              handler = 1701;
              r27 = r1[3];
              r30 = r27[1];
              r29 = {address: null, port: null};
              r28 = r27[7];
              r28 = r28.address;
              r29.address = r28;
              r31 = H.globalValue("Number");
              r28 = r31.isInteger;
              r27 = r27[10];
              r27 = Reflect.apply(r28, r31, [r27]);
              r31 = r10;
              if (!r27) { block = 428; continue; }
              r27 = r1[3];
              r27 = r27[10];
              r27 = r27 > r26;
              r31 = r10;
              if (!r27) { block = 428; continue; }
              r27 = r1[3];
              r31 = r27[10];
            case 428:
              handler = 1701;
              r27 = r1[3];
              r28 = r1[4];
              r29.port = r31;
              r30.tailcat = r29;
              r30 = r27[1];
              r29 = r27[5];
              r30.tailcatKey = r29;
              r29 = r28[4];
              r28 = r27[1];
              r27 = r27[2];
              r28 = Reflect.apply(r29, r25, [r28, r27]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r28;
              return r27;
            case 497:
              handler = 1701;
              r27 = r1[3];
              r29 = r27[1];
              r28 = {address: null, port: null};
              r30 = r27[7];
              r30 = r30.address;
              r28.address = r30;
              r31 = H.globalValue("Number");
              r30 = r31.isInteger;
              r27 = r27[10];
              r27 = Reflect.apply(r30, r31, [r27]);
              r30 = r10;
              if (!r27) { block = 578; continue; }
              r27 = r1[3];
              r27 = r27[10];
              r27 = r27 > r26;
              r30 = r10;
              if (!r27) { block = 578; continue; }
              r27 = r1[3];
              r30 = r27[10];
            case 578:
              handler = 1701;
              r27 = r1[3];
              r28.port = r30;
              r29.tailcat = r28;
              r28 = r27[1];
              r28 = delete r28[r17];
              r27 = r27[1];
              r27.tunnelNote = r11;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: false, done: true};
              return r27;
            case 630:
              handler = 1701;
              r27 = r1[3];
              r27 = r27[1];
              r27.tunnelNote = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: false, done: true};
              return r27;
            case 663:
              handler = 1701;
              r1[6] = r26;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 686:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 695:
              handler = 1701;
              r27 = r1[3];
              r28 = r1[5];
              r6 = r28;
              r1[6] = r26;
              r27[11] = r28;
              r27 = r27[2];
              r27 = Reflect.apply(r27, r25, []);
              if (r27) { block = 744; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: false, done: true};
              return r27;
            case 744:
              handler = 1701;
              r27 = r1[3];
              r28 = r27[11];
              r29 = r28 == r12;
              r27 = void 0;
              if (r29) { block = 766; continue; }
              r27 = r28.code;
            case 766:
              handler = 1701;
              r29 = r1[3];
              r29[8] = r27;
              r28 = r29[8];
              r27 = r20;
              if (!(typeof r28 === "string")) { block = 793; continue; }
              r27 = r29[8];
            case 793:
              handler = 1701;
              r29[9] = r27;
              r28 = r29[1];
              r30 = r29[9];
              r27 = r14;
              if (r30 === r13) { block = 852; continue; }
              r31 = new RegExp("^http-\\d+$", "");
              r30 = r31.test;
              r29 = r29[9];
              r30 = Reflect.apply(r30, r31, [r29]);
              r29 = r15;
              if (!r30) { block = 849; continue; }
              r29 = r16;
            case 849:
              handler = 1701;
              r27 = r29;
            case 852:
              handler = 1701;
              r28.tunnelNote = r27;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: false, done: true};
              return r27;
            case 877:
              handler = 1701;
              if (r3 === r5) { block = 983; continue; }
              if (r3 === r4) { block = 964; continue; }
              if (r0) { block = 949; continue; }
              r27 = r1[3];
              r27 = r27[2];
              r27 = Reflect.apply(r27, r25, []);
              if (r27) { block = 922; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: false, done: true};
              return r27;
            case 922:
              handler = 1701;
              r27 = r1[3];
              r28 = r27[1];
              r28 = delete r28[r18];
              r27 = r27[1];
              r27 = delete r27[r17];
              block = 1144; continue;
            case 949:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: true, done: true};
              return r27;
            case 964:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 983:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 992:
              handler = 1701;
              if (r3 === r5) { block = 1547; continue; }
              if (r3 === r4) { block = 1528; continue; }
              r27 = r1[3];
              r27 = r27[2];
              r27 = Reflect.apply(r27, r25, []);
              if (r27) { block = 1040; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: false, done: true};
              return r27;
            case 1040:
              handler = 1701;
              r27 = r1[4];
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[2];
              r27 = Reflect.apply(r28, r25, [r27]);
              r27 = r27.canUseTunnel;
              r28 = Reflect.apply(r27, r25, []);
              r27 = r1[3];
              if (r28) { block = 1107; continue; }
              r28 = r27[1];
              r28.tunnelNote = r19;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r28 = {value: false, done: true};
              return r28;
            case 1107:
              handler = 1701;
              r27[3] = r20;
              r27 = r27[1];
              r27 = r27.tailcat;
              if (!r27) { block = 1144; continue; }
              r27 = r1[3];
              r27 = r27[1];
              r27 = r27.tailcatKey;
              if (r27) { block = 1366; continue; }
            case 1144:
              handler = 1701;
              r27 = r1[3];
              r27 = r27[1];
              r28 = r27.tailcatKey;
              if (r28) { block = 1192; continue; }
              r27 = r1[4];
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[2];
              r27 = Reflect.apply(r29, r25, [r27]);
              r27 = r27.newClientKey;
              r28 = Reflect.apply(r27, r25, []);
            case 1192:
              handler = 1701;
              r27 = r1[3];
              r27[5] = r28;
              r28 = r27[5];
              if (r28) { block = 1236; continue; }
              r28 = r27[1];
              r28.tunnelNote = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r28 = {value: false, done: true};
              return r28;
            case 1236:
              handler = 1701;
              r28 = r1[4];
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[2];
              r28 = Reflect.apply(r29, r25, [r28]);
              r29 = r28.clientPublicKey;
              r28 = r27[5];
              r28 = Reflect.apply(r29, r25, [r28]);
              r27[6] = r28;
              r28 = r27[6];
              r27 = r1[3];
              if (r28) { block = 1316; continue; }
              r28 = r27[1];
              r28.tunnelNote = r21;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r28 = {value: false, done: true};
              return r28;
            case 1316:
              handler = 1701;
              r1[6] = r5;
              r29 = r27[0];
              r28 = r29.tunnelEnroll;
              r27 = r27[6];
              r28 = Reflect.apply(r28, r29, [r27]);
              r1[7] = r22;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1366:
              handler = 1701;
              r27 = r1[3];
              r28 = r1[4];
              r29 = r27[1];
              r29 = r29.tailcat;
              r29 = r29.address;
              r27[3] = r29;
              r29 = r28[0];
              r28 = r28[1];
              r28 = r28[2];
              r28 = Reflect.apply(r29, r25, [r28]);
              r29 = r28.tunnelBaseUrl;
              r28 = r27[3];
              r28 = Reflect.apply(r29, r25, [r28]);
              r27[4] = r28;
              r28 = r27[4];
              r27 = r1[3];
              if (r28) { block = 1490; continue; }
              r28 = r1[4];
              r30 = r28[4];
              r29 = r27[1];
              r28 = r27[2];
              r29 = Reflect.apply(r30, r25, [r29, r28]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1490:
              handler = 1701;
              r29 = r27[1];
              r28 = r27[4];
              r29.tunnelBaseUrl = r28;
              r27 = r27[1];
              r27 = delete r27[r23];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: true, done: true};
              return r27;
            case 1528:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1547:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1556:
              handler = 1701;
              if (r3 === r5) { block = 1692; continue; }
              if (r3 === r4) { block = 1673; continue; }
              r1[4] = r24;
              r27 = H.scope(null);
              r1[3] = r27;
              r27[2] = r25;
              r28 = r1[0];
              r27[0] = r28;
              r28 = r1[1];
              r27[1] = r28;
              r28 = r1[2];
              if (!(r28 === r25)) { block = 1614; continue; }
              r28 = make37465(r25);
            case 1614:
              handler = 1701;
              r27[2] = r28;
              r27[3] = r25;
              r27[4] = r25;
              r27[5] = r25;
              r27[6] = r25;
              r27[7] = r25;
              r27[8] = r25;
              r27[9] = r25;
              r27[10] = r25;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r27 = {value: void 0, done: false};
              return r27;
            case 1673:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1692:
              handler = 1701;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1701:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[5] = r27;
              r27 = r1[6];
              if (r26 === r27) { block = 1727; continue; }
              r1[7] = r7;
              block = 120; continue;
            case 1727:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1736:
              handler = -1;
              if (r3 === r5) { block = 1768; continue; }
              if (r3 === r4) { block = 1756; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1756:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1768:
              handler = -1;
              throw r0;
            case 1770:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34160 · ?anon_0_
  function make34160(env) {
    return H.capture(function fn34160(arg1, arg2) {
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
              if (r0 === r4) { block = 590; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = "tunnelBaseUrl";
              r9 = "startFailed";
              r8 = "tunnelNote";
              if (r6 === r7) { block = 556; continue; }
            case 63:
              handler = 528;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[3];
              if (r13 === r6) { block = 317; continue; }
              if (r5 === r6) { block = 237; continue; }
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 205; continue; }
              r6 = r1[2];
              r6[2] = r0;
              r6 = r6[1];
              r6 = Reflect.apply(r6, r11, []);
              if (r6) { block = 141; continue; }
              r1[4] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 141:
              handler = 528;
              r6 = r1[2];
              r14 = r6[2];
              if (r14) { block = 158; continue; }
              r1[4] = r13;
              block = 241; continue;
            case 158:
              handler = 528;
              r15 = r6[0];
              r14 = r6[2];
              r14 = r14.baseUrl;
              r15.tunnelBaseUrl = r14;
              r6 = r6[0];
              r6 = delete r6[r8];
              r1[4] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 205:
              handler = 528;
              r1[4] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 228:
              handler = 528;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 237:
              handler = 528;
              r1[4] = r13;
            case 241:
              handler = 528;
              r6 = r1[2];
              r6 = r6[1];
              r6 = Reflect.apply(r6, r11, []);
              if (r6) { block = 275; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 275:
              handler = 528;
              r6 = r1[2];
              r14 = r6[0];
              r14 = delete r14[r10];
              r6 = r6[0];
              r6.tunnelNote = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 317:
              handler = 528;
              if (r3 === r5) { block = 519; continue; }
              if (r3 === r4) { block = 500; continue; }
              r14 = H.scope(null);
              r1[2] = r14;
              r6 = r1[0];
              r14[0] = r6;
              r15 = r1[1];
              r14[1] = r15;
              r14[2] = r11;
              r14 = r6.tailcat;
              if (!r14) { block = 379; continue; }
              r14 = r6.tailcatKey;
              if (r14) { block = 398; continue; }
            case 379:
              handler = 528;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 398:
              handler = 528;
              r1[4] = r5;
              r15 = r12[0];
              r14 = r12[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r11, [r14]);
              r16 = r14.startTunnel;
              r14 = r6.tailcat;
              r15 = r14.address;
              r14 = {version: 1};
              r19 = r6.tailcat;
              r20 = r14;
              r17 = H.spread(r20, r19);
              r6 = r6.tailcatKey;
              r14 = Reflect.apply(r16, r11, [r15, r14, r6]);
              r1[3] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 500:
              handler = 528;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 519:
              handler = 528;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 528:
              handler = -1;
              r6 = caught;
              r14 = r1[4];
              if (r13 === r14) { block = 547; continue; }
              r1[3] = r5;
              block = 63; continue;
            case 547:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 556:
              handler = -1;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 576; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 576:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 588:
              handler = -1;
              throw r0;
            case 590:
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

  // F37465 · isCurrent
  function make37465(env) {
    return H.capture(function isCurrent() {
      return true;
    }, env);
  }

  return make2421(void 0);
};
