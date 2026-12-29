// Metro 1196 · readUpdateHistory
module.exports = function(H) {
  // F1197
  function make1197(env) {
    return H.capture(function module1196(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_readUpdateHistory = make9091(scope);
      scope[7] = fn_readUpdateHistory;
      scope[8] = make9092(scope);
      scope[9] = make9093(scope);
      scope[10] = make9094(scope);
      scope[11] = make9096(scope);
      scope[12] = make9097(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.readUpdateHistory = fn_readUpdateHistory;
      exports.recordAppliedOta = make9099(scope);
      exports.recordInstalledBuild = make9098(scope);
      exports.rememberFullUpdateNotes = make9095(scope);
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
      scope[4] = "dsh.updates.history.v1";
      scope[5] = "dsh.updates.pendingFullNotes.v1";
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value8 = Reflect.apply(get_resolve, global_Promise, []);
      scope[6] = value8;
      return void 0;
    }, env);
  }

  // F9091 · readUpdateHistory
  function make9091(env) {
    return H.capture(function readUpdateHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F9092 · _readUpdateHistory
  function make9092(env) {
    return H.capture(function _readUpdateHistory() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21777(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F9093 · write
  function make9093(env) {
    return H.capture(function write(arg1) {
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

  // F9094 · _write
  function make9094(env) {
    return H.capture(function _write() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21778(r4);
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

  // F9095 · rememberFullUpdateNotes
  function make9095(env) {
    return H.capture(function rememberFullUpdateNotes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r8 = "";
            if (!(typeof r2 === "string")) { block = 24; continue; }
            r1 = r2.trim;
            r8 = Reflect.apply(r1, r2, []);
          case 24:
            r1 = env;
            r3 = arg2;
            r4 = r1[0];
            r2 = r1[1];
            r2 = r2[3];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.normalizeNotes;
            r7 = Reflect.apply(r2, r0, [r3]);
            if (!r8) { block = 66; continue; }
            if (r7) { block = 85; continue; }
          case 66:
            r2 = globalThis;
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
            return r2;
          case 85:
            r2 = r1[3];
            r4 = r2.default;
            r3 = r4.setItem;
            r2 = r1[5];
            r1 = globalThis;
            r6 = H.globalValue("JSON");
            r5 = r6.stringify;
            r1 = {buildNumber: null, notes: null};
            r1.buildNumber = r8;
            r1.notes = r7;
            r1 = Reflect.apply(r5, r6, [r1]);
            r3 = Reflect.apply(r3, r4, [r2, r1]);
            r2 = r3.catch;
            r1 = make21779(r0);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
        }
      }
    }, env);
  }

  // F9096 · readPendingNotes
  function make9096(env) {
    return H.capture(function readPendingNotes() {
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

  // F9097 · _readPendingNotes
  function make9097(env) {
    return H.capture(function _readPendingNotes() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make21780(r4);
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

  // F9098 · recordInstalledBuild
  function make9098(env) {
    return H.capture(function recordInstalledBuild(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arguments[2];
            r0 = void 0;
            if (!(r2 === r0)) { block = 26; continue; }
            r1 = globalThis;
            r3 = H.globalValue("Date");
            r1 = r3.now;
            r2 = Reflect.apply(r1, r3, []);
          case 26:
            r1 = H.scope(env);
            r5 = arg1;
            r1[0] = r2;
            r1[1] = r0;
            r1[2] = r0;
            r2 = "";
            r3 = r2;
            if (!(typeof r5 === "string")) { block = 68; continue; }
            r4 = r5.trim;
            r3 = Reflect.apply(r4, r5, []);
          case 68:
            r5 = arg2;
            r1[1] = r3;
            if (!(typeof r5 === "string")) { block = 92; continue; }
            r4 = r5.trim;
            r2 = Reflect.apply(r4, r5, []);
          case 92:
            r1[2] = r2;
            if (!r3) { block = 102; continue; }
            if (r2) { block = 121; continue; }
          case 102:
            r2 = globalThis;
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
            return r2;
          case 121:
            r2 = env;
            r3 = r2[2];
            r3 = r3.default;
            r1 = make21781(r1);
            r4 = Reflect.apply(r3, r0, [r1]);
            r3 = r2[6];
            r1 = r3.then;
            r4 = Reflect.apply(r1, r3, [r4, r4]);
            r3 = r4.catch;
            r1 = make21776(r0);
            r1 = Reflect.apply(r3, r4, [r1]);
            r2[6] = r1;
            return r1;
        }
      }
    }, env);
  }

  // F9099 · recordAppliedOta
  function make9099(env) {
    return H.capture(function recordAppliedOta(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (!r5) { block = 369; continue; }
            if (!(typeof r5 === "object")) { block = 369; continue; }
            r3 = r5.version;
            r4 = "";
            r6 = r4;
            if (!(typeof r3 === "string")) { block = 51; continue; }
            r7 = r5.version;
            r3 = r7.trim;
            r6 = Reflect.apply(r3, r7, []);
          case 51:
            r3 = H.scope(env);
            r3[0] = r6;
            r7 = r5.buildNumber;
            if (!(typeof r7 === "string")) { block = 87; continue; }
            r8 = r5.buildNumber;
            r7 = r8.trim;
            r4 = Reflect.apply(r7, r8, []);
          case 87:
            r3[1] = r4;
            if (!r6) { block = 97; continue; }
            if (r4) { block = 116; continue; }
          case 97:
            r4 = globalThis;
            r6 = H.globalValue("Promise");
            r4 = r6.resolve;
            r4 = Reflect.apply(r4, r6, []);
            return r4;
          case 116:
            r4 = r5.appliedAt;
            if (!(typeof r4 === "number")) { block = 169; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isFinite;
            r4 = r5.appliedAt;
            r4 = Reflect.apply(r6, r7, [r4]);
            if (!r4) { block = 169; continue; }
            r4 = r5.appliedAt;
            r0 = 0;
            if (r4 > r0) { block = 188; continue; }
          case 169:
            r4 = globalThis;
            r6 = H.globalValue("Date");
            r4 = r6.now;
            r4 = Reflect.apply(r4, r6, []);
            block = 194; continue;
          case 188:
            r4 = r5.appliedAt;
          case 194:
            r3[2] = r4;
            r4 = r5.otaId;
            r6 = null;
            if (!(typeof r4 === "number")) { block = 267; continue; }
            r4 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isSafeInteger;
            r4 = r5.otaId;
            r4 = Reflect.apply(r7, r8, [r4]);
            r6 = null;
            if (!r4) { block = 267; continue; }
            r4 = r5.otaId;
            r0 = 0;
            r1 = r4 > r0;
            r6 = null;
            if (!r1) { block = 267; continue; }
            r6 = r5.otaId;
          case 267:
            r4 = env;
            r3[3] = r6;
            r7 = r4[0];
            r6 = r4[1];
            r6 = r6[3];
            r1 = void 0;
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.normalizeNotes;
            r5 = r5.releaseNotes;
            r5 = Reflect.apply(r6, r1, [r5]);
            r3[4] = r5;
            r5 = r4[2];
            r5 = r5.default;
            r3 = make21782(r3);
            r6 = Reflect.apply(r5, r1, [r3]);
            r5 = r4[6];
            r3 = r5.then;
            r6 = Reflect.apply(r3, r5, [r6, r6]);
            r5 = r6.catch;
            r3 = make21776(r1);
            r3 = Reflect.apply(r5, r6, [r3]);
            r4[6] = r3;
            return r3;
          case 369:
            r3 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.resolve;
            r3 = Reflect.apply(r3, r4, []);
            return r3;
        }
      }
    }, env);
  }

  // F21776
  function make21776(env) {
    return H.capture(function fn21776() {
      return void 0;
    }, env);
  }

  // F21777
  function make21777(env) {
    return H.capture(function fn21777() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31312(scope));
    }, env);
  }

  // F21778
  function make21778(env) {
    return H.capture(function fn21778(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make31313(scope));
    }, env);
  }

  // F21779
  function make21779(env) {
    return H.capture(function fn21779() {
      return void 0;
    }, env);
  }

  // F21780
  function make21780(env) {
    return H.capture(function fn21780() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31314(scope));
    }, env);
  }

  // F21781
  function make21781(env) {
    return H.capture(function fn21781() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make31315(scope));
    }, env);
  }

  // F21782
  function make21782(env) {
    return H.capture(function fn21782() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make31316(scope));
    }, env);
  }

  // F31312 · ?anon_0_
  function make31312(env) {
    return H.capture(function fn31312() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 347; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 313; continue; }
            case 49:
              handler = 285;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r10 === r6) { block = 167; continue; }
              if (r5 === r6) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 108; continue; }
              r6 = r1[0];
              r11 = Reflect.apply(r6, r8, [r0]);
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 108:
              handler = 285;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 131:
              handler = 285;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 140:
              handler = 285;
              r1[2] = r10;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 167:
              handler = 285;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
              r1[2] = r5;
              r11 = r9[0];
              r6 = r9[1];
              r6 = r6[3];
              r6 = Reflect.apply(r11, r8, [r6]);
              r6 = r6.parseUpdateHistory;
              r1[0] = r6;
              r6 = r9[3];
              r12 = r6.default;
              r11 = r12.getItem;
              r6 = r9[4];
              r11 = Reflect.apply(r11, r12, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 257:
              handler = 285;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 276:
              handler = 285;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 285:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 304; continue; }
              r1[1] = r5;
              block = 49; continue;
            case 304:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 313:
              handler = -1;
              if (r3 === r5) { block = 345; continue; }
              if (r3 === r4) { block = 333; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 333:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 345:
              handler = -1;
              throw r0;
            case 347:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31313 · ?anon_0_
  function make31313(env) {
    return H.capture(function fn31313(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 437; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 400; continue; }
              handler = 389;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 284; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 389;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r7 = r1[1];
              r13 = r1[2];
              r7[1] = r0;
              r8 = r13[3];
              r10 = r8.default;
              r9 = r10.setItem;
              r8 = r13[4];
              r11 = globalThis;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[3];
              r15 = void 0;
              r13 = Reflect.apply(r14, r15, [r13]);
              r14 = r13.appendUpdateHistory;
              r13 = r7[1];
              r7 = r7[0];
              r7 = Reflect.apply(r14, r15, [r13, r7]);
              r7 = Reflect.apply(r11, r12, [r7]);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 256:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 275:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 284:
              handler = 389;
              r5 = 1;
              if (r3 === r5) { block = 380; continue; }
              if (r3 === r4) { block = 361; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r8 = void 0;
              r9[1] = r8;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 361:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 380:
              handler = 389;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 389:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 400:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 435; continue; }
              if (r3 === r4) { block = 423; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 423:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 435:
              handler = -1;
              throw r0;
            case 437:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31314 · ?anon_0_
  function make31314(env) {
    return H.capture(function fn31314() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 611; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r9 = "";
              r8 = globalThis;
              if (r6 === r7) { block = 577; continue; }
            case 55:
              handler = 549;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r13 === r6) { block = 424; continue; }
              if (r5 === r6) { block = 405; continue; }
              if (r3 === r5) { block = 396; continue; }
              if (r3 === r4) { block = 373; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r14 = r6[0];
              if (r14) { block = 128; continue; }
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 128:
              handler = 549;
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r14 = r6[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r6[1] = r14;
              r6 = r6[1];
              if (!r6) { block = 354; continue; }
              r6 = r1[0];
              r14 = r6[1];
              if (!(typeof r14 === "object")) { block = 354; continue; }
              r14 = r6[1];
              r6[2] = r14;
              r6 = r6[2];
              r6 = r6.buildNumber;
              r15 = r9;
              if (!(typeof r6 === "string")) { block = 230; continue; }
              r6 = r1[0];
              r6 = r6[2];
              r14 = r6.buildNumber;
              r6 = r14.trim;
              r15 = Reflect.apply(r6, r14, []);
            case 230:
              handler = 549;
              r6 = r1[0];
              r14 = r1[1];
              r6[3] = r15;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.normalizeNotes;
              r14 = r6[2];
              r14 = r14.notes;
              r14 = Reflect.apply(r15, r11, [r14]);
              r6[4] = r14;
              r6 = r6[3];
              r14 = null;
              if (!r6) { block = 331; continue; }
              r15 = r1[0];
              r6 = r15[4];
              r14 = null;
              if (!r6) { block = 331; continue; }
              r6 = {buildNumber: null, notes: null};
              r16 = r15[3];
              r6.buildNumber = r16;
              r15 = r15[4];
              r6.notes = r15;
              r14 = r6;
            case 331:
              handler = 549;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 354:
              handler = 549;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 373:
              handler = 549;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 396:
              handler = 549;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 405:
              handler = 549;
              r1[2] = r13;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 424:
              handler = 549;
              if (r3 === r5) { block = 540; continue; }
              if (r3 === r4) { block = 521; continue; }
              r1[1] = r12;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r11;
              r6[1] = r11;
              r6[2] = r11;
              r6[3] = r11;
              r6[4] = r11;
              r1[2] = r5;
              r6 = r12[3];
              r15 = r6.default;
              r14 = r15.getItem;
              r6 = r12[5];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 521:
              handler = 549;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 540:
              handler = 549;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 549:
              handler = -1;
              r6 = caught;
              r14 = r1[2];
              if (r13 === r14) { block = 568; continue; }
              r1[3] = r5;
              block = 55; continue;
            case 568:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 577:
              handler = -1;
              if (r3 === r5) { block = 609; continue; }
              if (r3 === r4) { block = 597; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 597:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 609:
              handler = -1;
              throw r0;
            case 611:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F31315 · ?anon_0_
  function make31315(env) {
    return H.capture(function fn31315() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 786; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = r13.p;
              r10 = 4;
              r8 = 5;
              if (r6 === r7) { block = 752; continue; }
            case 59:
              handler = 724;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r14 === r6) { block = 622; continue; }
              if (r5 === r6) { block = 599; continue; }
              if (r4 === r6) { block = 456; continue; }
              if (r7 === r6) { block = 261; continue; }
              if (r10 === r6) { block = 142; continue; }
              if (r3 === r5) { block = 133; continue; }
              if (!(r3 === r4)) { block = 161; continue; }
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 133:
              handler = 724;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 142:
              handler = 724;
              if (r3 === r5) { block = 252; continue; }
              if (r3 === r4) { block = 229; continue; }
              r6 = r1[0];
              r6 = r6[2];
              if (r6) { block = 170; continue; }
            case 161:
              handler = 724;
              r1[2] = r14;
              block = 603; continue;
            case 170:
              handler = 724;
              r6 = r1[1];
              r6 = r6.p;
              r15 = r6[3];
              r16 = r15.default;
              r15 = r16.removeItem;
              r6 = r6[5];
              r15 = Reflect.apply(r15, r16, [r6]);
              r1[3] = r8;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 229:
              handler = 724;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 252:
              handler = 724;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 261:
              handler = 724;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 424; continue; }
              r16 = r1[0];
              r16[1] = r0;
              r15 = r16[1];
              r6 = null;
              if (!r15) { block = 330; continue; }
              r15 = r1[1];
              r16 = r16[1];
              r16 = r16.buildNumber;
              r15 = r15[2];
              r6 = null;
              if (!(r16 === r15)) { block = 330; continue; }
              r15 = r1[0];
              r15 = r15[1];
              r6 = r15.notes;
            case 330:
              handler = 724;
              r16 = r1[0];
              r17 = r1[1];
              r16[2] = r6;
              r6 = r17.p;
              r15 = r6[9];
              r6 = {kind: "full", versionName: null, buildNumber: null, otaId: null, at: null, notes: null};
              r18 = r17[1];
              r6.versionName = r18;
              r18 = r17[2];
              r6.buildNumber = r18;
              r17 = r17[0];
              r6.at = r17;
              r16 = r16[2];
              r6.notes = r16;
              r15 = Reflect.apply(r15, r12, [r6]);
              r1[3] = r10;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 424:
              handler = 724;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 447:
              handler = 724;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 456:
              handler = 724;
              if (r3 === r5) { block = 590; continue; }
              if (r3 === r4) { block = 567; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r16 = r6[0];
              r15 = r16.some;
              r6 = r6.p;
              r6 = make36339(r6);
              r6 = Reflect.apply(r15, r16, [r6]);
              if (r6) { block = 544; continue; }
              r6 = r1[1];
              r6 = r6.p;
              r6 = r6[11];
              r15 = Reflect.apply(r6, r12, []);
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 544:
              handler = 724;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 567:
              handler = 724;
              r1[2] = r14;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 590:
              handler = 724;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 599:
              handler = 724;
              r1[2] = r14;
            case 603:
              handler = 724;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 622:
              handler = 724;
              if (r3 === r5) { block = 715; continue; }
              if (r3 === r4) { block = 696; continue; }
              r1[1] = r13;
              r6 = H.scope(r13);
              r1[0] = r6;
              r6[0] = r12;
              r6[1] = r12;
              r6[2] = r12;
              r1[2] = r5;
              r6 = r11[7];
              r15 = Reflect.apply(r6, r12, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 696:
              handler = 724;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 715:
              handler = 724;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 724:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 743; continue; }
              r1[3] = r5;
              block = 59; continue;
            case 743:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 752:
              handler = -1;
              if (r3 === r5) { block = 784; continue; }
              if (r3 === r4) { block = 772; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 772:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 784:
              handler = -1;
              throw r0;
            case 786:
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

  // F31316 · ?anon_0_
  function make31316(env) {
    return H.capture(function fn31316() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 329; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = void 0;
              if (r6 === r7) { block = 295; continue; }
            case 53:
              handler = 267;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[2] = r11;
              block = 122; continue;
            case 86:
              handler = 267;
              r1[2] = r11;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 118:
              handler = 267;
              r1[2] = r11;
            case 122:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 267;
              if (r3 === r5) { block = 258; continue; }
              if (r3 === r4) { block = 239; continue; }
              r1[2] = r5;
              r12 = r9[9];
              r6 = {kind: "ota", versionName: null, buildNumber: null, otaId: null, at: null, notes: null};
              r13 = r10[0];
              r6.versionName = r13;
              r13 = r10[1];
              r6.buildNumber = r13;
              r13 = r10[3];
              r6.otaId = r13;
              r13 = r10[2];
              r6.at = r13;
              r13 = r10[4];
              r6.notes = r13;
              r12 = Reflect.apply(r12, r8, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 239:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 258:
              handler = 267;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 267:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 286; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 286:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 295:
              handler = -1;
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 315; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 315:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 327:
              handler = -1;
              throw r0;
            case 329:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36339
  function make36339(env) {
    return H.capture(function fn36339(arg1) {
      const get_buildNumber = arg1.buildNumber;
      const value = env[2];
      return get_buildNumber === value;
    }, env);
  }

  return make1197(void 0);
};
