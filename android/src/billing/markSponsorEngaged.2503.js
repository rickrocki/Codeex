// Metro 2503 · markSponsorEngaged
module.exports = function(H) {
  // F2504
  function make2504(env) {
    return H.capture(function module2503(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make17154(scope);
      scope[8] = make17155(scope);
      scope[9] = make17156(scope);
      scope[10] = make17157(scope);
      scope[11] = make17159(scope);
      scope[12] = make17161(scope);
      scope[13] = make17163(scope);
      scope[14] = make17165(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.markSponsorEngaged = make17164(scope);
      exports.markSponsorNoticeShown = make17162(scope);
      exports.noteSponsorOpenDay = make17158(scope);
      exports.sponsorNoticeDue = make17160(scope);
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
      scope[4] = "dsh.paywall.sponsorNotice";
      scope[5] = null;
      scope[6] = null;
      return void 0;
    }, env);
  }

  // F17154 · load
  function make17154(env) {
    return H.capture(function load() {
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

  // F17155 · _load
  function make17155(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27475(r4);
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

  // F17156 · save
  function make17156(env) {
    return H.capture(function save(arg1) {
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

  // F17157 · _save
  function make17157(env) {
    return H.capture(function _save() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27476(r4);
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

  // F17158 · noteSponsorOpenDay
  function make17158(env) {
    return H.capture(function noteSponsorOpenDay() {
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

  // F17159 · _noteSponsorOpenDay
  function make17159(env) {
    return H.capture(function _noteSponsorOpenDay() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27477(r4);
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

  // F17160 · sponsorNoticeDue
  function make17160(env) {
    return H.capture(function sponsorNoticeDue() {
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

  // F17161 · _sponsorNoticeDue
  function make17161(env) {
    return H.capture(function _sponsorNoticeDue() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27478(r4);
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

  // F17162 · markSponsorNoticeShown
  function make17162(env) {
    return H.capture(function markSponsorNoticeShown() {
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

  // F17163 · _markSponsorNoticeShown
  function make17163(env) {
    return H.capture(function _markSponsorNoticeShown() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27479(r4);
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

  // F17164 · markSponsorEngaged
  function make17164(env) {
    return H.capture(function markSponsorEngaged() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F17165 · _markSponsorEngaged
  function make17165(env) {
    return H.capture(function _markSponsorEngaged() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27480(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F27475
  function make27475(env) {
    return H.capture(function fn27475() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make34320(scope));
    }, env);
  }

  // F27476
  function make27476(env) {
    return H.capture(function fn27476(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make34321(scope));
    }, env);
  }

  // F27477
  function make27477(env) {
    return H.capture(function fn27477() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make34322(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27478
  function make27478(env) {
    return H.capture(function fn27478() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make34323(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27479
  function make27479(env) {
    return H.capture(function fn27479() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34324(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F27480
  function make27480(env) {
    return H.capture(function fn27480() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make34325(scope));
    }, env);
  }

  // F34320 · ?anon_0_
  function make34320(env) {
    return H.capture(function fn34320() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              r7 = r5[5];
              if (r7) { block = 144; continue; }
              r8 = r5[6];
              if (r8) { block = 125; continue; }
              r9 = r5[2];
              r11 = r9.default;
              r10 = void 0;
              r9 = make37563(r5);
              r9 = Reflect.apply(r11, r10, [r9]);
              r9 = Reflect.apply(r9, r10, []);
              r5[6] = r9;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r9;
              return r5;
            case 125:
              handler = 191;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 144:
              handler = 191;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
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
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34321 · ?anon_0_
  function make34321(env) {
    return H.capture(function fn34321(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 315; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = globalThis;
              if (r6 === r7) { block = 281; continue; }
            case 49:
              handler = 253;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r10 === r6) { block = 137; continue; }
              if (r5 === r6) { block = 114; continue; }
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 82; continue; }
              r1[3] = r10;
              block = 118; continue;
            case 82:
              handler = 253;
              r1[3] = r10;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 105:
              handler = 253;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 114:
              handler = 253;
              r1[3] = r10;
            case 118:
              handler = 253;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 137:
              handler = 253;
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r15 = r1[0];
              r9[5] = r15;
              r1[3] = r5;
              r6 = r9[3];
              r13 = r6.default;
              r12 = r13.setItem;
              r11 = r9[4];
              r14 = H.globalValue("JSON");
              r6 = r14.stringify;
              r6 = Reflect.apply(r6, r14, [r15]);
              r11 = Reflect.apply(r12, r13, [r11, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 225:
              handler = 253;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 244:
              handler = 253;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 253:
              handler = -1;
              r6 = caught;
              r11 = r1[3];
              if (r10 === r11) { block = 272; continue; }
              r1[2] = r5;
              block = 49; continue;
            case 272:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 281:
              handler = -1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 301; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 301:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 313:
              handler = -1;
              throw r0;
            case 315:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F34322 · ?anon_0_
  function make34322(env) {
    return H.capture(function fn34322() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 532; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 495; continue; }
              handler = 484;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 362; continue; }
              r5 = 1;
              if (r5 === r7) { block = 285; continue; }
              if (r4 === r7) { block = 109; continue; }
              if (r3 === r5) { block = 100; continue; }
              if (!(r3 === r4)) { block = 190; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 100:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 109:
              handler = 484;
              if (r3 === r5) { block = 276; continue; }
              if (r3 === r4) { block = 257; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r7[1] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r11 = r8.withOpenDay;
              r10 = r7[1];
              r8 = r7[0];
              r8 = Reflect.apply(r11, r9, [r10, r8]);
              r7[2] = r8;
              r8 = r7[2];
              r7 = r7[1];
              if (!(r8 === r7)) { block = 209; continue; }
            case 190:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 209:
              handler = 484;
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8[9];
              r7 = r7[2];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 257:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 276:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 285:
              handler = 484;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 334; continue; }
              r7 = r1[2];
              r8 = r7[7];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 334:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 353:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 362:
              handler = 484;
              r5 = 1;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 456; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 421; continue; }
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r9 = Reflect.apply(r10, r11, []);
            case 421:
              handler = 484;
              r8[0] = r9;
              r8[1] = r7;
              r8[2] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 456:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 475:
              handler = 484;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 484:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 495:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 530; continue; }
              if (r3 === r4) { block = 518; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 518:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 530:
              handler = -1;
              throw r0;
            case 532:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F34323 · ?anon_0_
  function make34323(env) {
    return H.capture(function fn34323() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 407; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 370; continue; }
              handler = 359;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 245; continue; }
              r5 = 1;
              if (r5 === r7) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 113; continue; }
              r9 = r1[1];
              r7 = r1[2];
              r8 = r7[0];
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r0, r8]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 113:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 132:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 141:
              handler = 359;
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 217; continue; }
              r7 = r1[3];
              r10 = r7[0];
              r8 = r7[1];
              r9 = r8[3];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.shouldShowSponsorNotice;
              r1[1] = r9;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 217:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 236:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 245:
              handler = 359;
              r5 = 1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 331; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 304; continue; }
              r9 = globalThis;
              r10 = H.globalValue("Date");
              r9 = r10.now;
              r7 = Reflect.apply(r9, r10, []);
            case 304:
              handler = 359;
              r8[0] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 331:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 350:
              handler = 359;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 359:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 370:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 405; continue; }
              if (r3 === r4) { block = 393; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 393:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 405:
              handler = -1;
              throw r0;
            case 407:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34324 · ?anon_0_
  function make34324(env) {
    return H.capture(function fn34324() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 494; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 457; continue; }
              handler = 446;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 332; continue; }
              r5 = 1;
              if (r5 === r7) { block = 220; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 128:
              handler = 446;
              if (r3 === r5) { block = 211; continue; }
              if (r3 === r4) { block = 192; continue; }
              r10 = r1[1];
              r9 = r1[2];
              r7 = r1[4];
              r7 = r7[0];
              r8 = void 0;
              r7 = Reflect.apply(r10, r8, [r0, r7]);
              r8 = Reflect.apply(r9, r8, [r7]);
              r1[5] = r6;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 192:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 211:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 220:
              handler = 446;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 304; continue; }
              r7 = r1[3];
              r8 = r7[9];
              r1[2] = r8;
              r10 = r7[0];
              r8 = r7[1];
              r9 = r8[3];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.afterShown;
              r1[1] = r9;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 304:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 323:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 332:
              handler = 446;
              r5 = 1;
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 418; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[4] = r8;
              r9 = void 0;
              r8[0] = r9;
              r7 = r1[0];
              if (!(r7 === r9)) { block = 391; continue; }
              r9 = globalThis;
              r10 = H.globalValue("Date");
              r9 = r10.now;
              r7 = Reflect.apply(r9, r10, []);
            case 391:
              handler = 446;
              r8[0] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 418:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 437:
              handler = 446;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 446:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 457:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 480; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 480:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 492:
              handler = -1;
              throw r0;
            case 494:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34325 · ?anon_0_
  function make34325(env) {
    return H.capture(function fn34325() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 366; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 329; continue; }
              handler = 318;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 204; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 318;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 318;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 318;
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 176; continue; }
              r7 = r1[0];
              r9 = r1[1];
              r8 = void 0;
              r7 = Reflect.apply(r7, r8, [r0]);
              r7 = Reflect.apply(r9, r8, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 176:
              handler = 318;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 195:
              handler = 318;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 204:
              handler = 318;
              r5 = 1;
              if (r3 === r5) { block = 309; continue; }
              if (r3 === r4) { block = 290; continue; }
              r7 = env.p;
              r8 = r7[9];
              r1[1] = r8;
              r10 = r7[0];
              r8 = r7[1];
              r9 = r8[3];
              r8 = void 0;
              r9 = Reflect.apply(r10, r8, [r9]);
              r9 = r9.afterEngaged;
              r1[0] = r9;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 290:
              handler = 318;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 309:
              handler = 318;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 318:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 329:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 352; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 352:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 364:
              handler = -1;
              throw r0;
            case 366:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F37563
  function make37563(env) {
    return H.capture(function fn37563() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make38600(scope));
    }, env);
  }

  // F38600 · ?anon_0_
  function make38600(env) {
    return H.capture(function fn38600() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 430; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = globalThis;
              if (r6 === r7) { block = 396; continue; }
            case 53:
              handler = 368;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 255; continue; }
              if (r5 === r6) { block = 160; continue; }
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 128; continue; }
              r13 = r1[0];
              r13[1] = r0;
              r6 = r13[1];
              if (!r6) { block = 122; continue; }
              r15 = H.globalValue("JSON");
              r14 = r15.parse;
              r6 = r13[1];
              r6 = Reflect.apply(r14, r15, [r6]);
              r13[0] = r6;
            case 122:
              handler = 368;
              r1[2] = r12;
              block = 172; continue;
            case 128:
              handler = 368;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 151:
              handler = 368;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 160:
              handler = 368;
              r6 = r1[0];
              r1[2] = r12;
              r6[0] = r9;
            case 172:
              handler = 368;
              r13 = r1[0];
              r6 = r1[1];
              r15 = r6[0];
              r14 = r6[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.parseSponsorState;
              r14 = r13[0];
              r16 = H.globalValue("Date");
              r13 = r16.now;
              r13 = Reflect.apply(r13, r16, []);
              r13 = Reflect.apply(r15, r10, [r14, r13]);
              r6[5] = r13;
              r6[6] = r9;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 255:
              handler = 368;
              if (r3 === r5) { block = 359; continue; }
              if (r3 === r4) { block = 340; continue; }
              r1[1] = r11;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[1] = r10;
              r6[0] = r9;
              r1[2] = r5;
              r6 = r11[3];
              r14 = r6.default;
              r13 = r14.getItem;
              r6 = r11[4];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 340:
              handler = 368;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 359:
              handler = 368;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 368:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 387; continue; }
              r1[3] = r5;
              block = 53; continue;
            case 387:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 396:
              handler = -1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 416; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 416:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 428:
              handler = -1;
              throw r0;
            case 430:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make2504(void 0);
};
