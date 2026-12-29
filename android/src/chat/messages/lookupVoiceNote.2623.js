// Metro 2623 · lookupVoiceNote
module.exports = function(H) {
  // F2624
  function make2624(env) {
    return H.capture(function module2623(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make17689(scope);
      scope[8] = make17690(scope);
      scope[9] = make17691(scope);
      scope[10] = make17692(scope);
      scope[11] = make17693(scope);
      scope[12] = make17694(scope);
      scope[13] = make17695(scope);
      scope[14] = make17697(scope);
      scope[15] = make17699(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.lookupVoiceNote = make17698(scope);
      exports.rememberVoiceNote = make17696(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[2] = value10;
      scope[3] = 200;
      scope[4] = "dsh.voice-notes.index.v1";
      scope[5] = null;
      scope[6] = null;
      return void 0;
    }, env);
  }

  // F17689 · loadIndex
  function make17689(env) {
    return H.capture(function loadIndex() {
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

  // F17690 · _loadIndex
  function make17690(env) {
    return H.capture(function _loadIndex() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28145(r4);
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

  // F17691 · trim
  function make17691(env) {
    return H.capture(function trim(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.scope(null);
              r1 = arg1;
              r3[0] = r1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Object");
              r0 = r2.keys;
              r0 = Reflect.apply(r0, r2, [r1]);
              r4 = r0.length;
              r2 = env;
              r2 = r2[3];
              if (r4 <= r2) { block = 192; continue; }
              r4 = r0.sort;
              r3 = make28146(r3);
              r4 = Reflect.apply(r4, r0, [r3]);
              r3 = r4.slice;
              r0 = r0.length;
              r2 = r0 - r2;
              r0 = 0;
              r0 = Reflect.apply(r3, r4, [r0, r2]);
              r2 = [];
              r4 = r0;
              r3 = H.begin(r4);
              r0 = null;
            case 105:
              handler = -1;
              r8 = r4;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r9 = r3;
              if (r9 === r5) { block = 176; continue; }
              handler = 169;
              r7 = r8;
              r9 = r1[r8];
              r10 = r9 == r0;
              r8 = void 0;
              if (r10) { block = 140; continue; }
              r8 = r9.path;
            case 140:
              handler = 169;
              r6 = r8;
              r9 = r7;
              r9 = delete r1[r9];
              if (!r8) { block = 167; continue; }
              r9 = r2.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r2, [r8]);
            case 167:
              handler = 169;
              block = 105; continue;
            case 169:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 176:
              handler = -1;
              r0 = {index: null, dropped: null};
              r0.index = r1;
              r0.dropped = r2;
              return r0;
            case 192:
              handler = -1;
              r0 = {index: null, dropped: null};
              r0.index = r1;
              r1 = [];
              r0.dropped = r1;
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

  // F17692 · unlinkQuietly
  function make17692(env) {
    return H.capture(function unlinkQuietly(arg1) {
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

  // F17693 · _unlinkQuietly
  function make17693(env) {
    return H.capture(function _unlinkQuietly() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28147(r4);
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

  // F17694 · saveIndex
  function make17694(env) {
    return H.capture(function saveIndex(arg1) {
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

  // F17695 · _saveIndex
  function make17695(env) {
    return H.capture(function _saveIndex() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28148(r4);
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

  // F17696 · rememberVoiceNote
  function make17696(env) {
    return H.capture(function rememberVoiceNote(arg1, arg2) {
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

  // F17697 · _rememberVoiceNote
  function make17697(env) {
    return H.capture(function _rememberVoiceNote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28149(r4);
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

  // F17698 · lookupVoiceNote
  function make17698(env) {
    return H.capture(function lookupVoiceNote(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[15];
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

  // F17699 · _lookupVoiceNote
  function make17699(env) {
    return H.capture(function _lookupVoiceNote() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make28150(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[15] = r2;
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

  // F28145
  function make28145(env) {
    return H.capture(function fn28145() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make34656(scope));
    }, env);
  }

  // F28146
  function make28146(env) {
    return H.capture(function fn28146(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = env;
      r6 = r3[0];
      r3 = arg1;
      r5 = r6[r3];
      r1 = null;
      r2 = r5 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.at;
      }
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r5 = arg2;
      r5 = r6[r5];
      r2 = r5 == r1;
      r4 = void 0;
      if (!(r2)) {
        r4 = r5.at;
      }
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r3 = r3 - r4;
      return r3;
    }, env);
  }

  // F28147
  function make28147(env) {
    return H.capture(function fn28147(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34657(scope));
    }, env);
  }

  // F28148
  function make28148(env) {
    return H.capture(function fn28148(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make34658(scope));
    }, env);
  }

  // F28149
  function make28149(env) {
    return H.capture(function fn28149(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make34659(scope));
    }, env);
  }

  // F28150
  function make28150(env) {
    return H.capture(function fn28150(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make34660(scope));
    }, env);
  }

  // F34656 · ?anon_0_
  function make34656(env) {
    return H.capture(function fn34656() {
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
              r9 = r5[0];
              r11 = r9.default;
              r10 = void 0;
              r9 = make37705(r5);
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

  // F34657 · ?anon_0_
  function make34657(env) {
    return H.capture(function fn34657(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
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
              if (r0 === r4) { block = 560; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = 4;
              if (r12 === r7) { block = 526; continue; }
            case 52:
              handler = 478;
              r2 = r4;
              r1[8] = r4;
              r12 = r1[7];
              if (r11 === r12) { block = 285; continue; }
              if (r5 === r12) { block = 265; continue; }
              if (r4 === r12) { block = 255; continue; }
              if (r7 === r12) { block = 135; continue; }
              if (r3 === r5) { block = 126; continue; }
              if (!(r3 === r4)) { block = 146; continue; }
              r1[6] = r11;
              r12 = r1[1];
              H.close(r12, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 126:
              handler = 478;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 135:
              handler = 478;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 216; continue; }
              if (r0) { block = 152; continue; }
            case 146:
              handler = 478;
              r1[6] = r5;
              block = 259; continue;
            case 152:
              handler = 478;
              r12 = r1[3];
              r13 = r1[4];
              r13 = r13[2];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.unlink;
              r12 = r12[0];
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 216:
              handler = 478;
              r1[6] = r11;
              r12 = r1[1];
              H.close(r12, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 246:
              handler = 478;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 255:
              handler = 478;
              r1[6] = r5;
            case 259:
              handler = 478;
              r1[6] = r11;
              block = 339; continue;
            case 265:
              handler = 478;
              r12 = r1[5];
              r6 = r12;
              r1[6] = r11;
              r13 = r1[1];
              H.close(r13, true);
              throw r12;
            case 285:
              handler = 478;
              if (r3 === r5) { block = 469; continue; }
              if (r3 === r4) { block = 450; continue; }
              r1[4] = r9;
              r13 = H.scope(null);
              r1[3] = r13;
              r12 = r1[0];
              r13[0] = r10;
              r1[2] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[2] = r13;
              r1[1] = r12;
            case 339:
              handler = 478;
              r13 = r1[2];
              r12 = r1[1];
              step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
              r1[1] = r12;
              if (r12 === r10) { block = 431; continue; }
              r12 = r1[3];
              r12[0] = r13;
              r13 = r1[4];
              r1[6] = r4;
              r13 = r13[2];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.exists;
              r12 = r12[0];
              r13 = Reflect.apply(r13, r14, [r12]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 431:
              handler = 478;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 450:
              handler = 478;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 469:
              handler = 478;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 478:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[5] = r12;
              r12 = r1[6];
              if (r11 === r12) { block = 517; continue; }
              if (r5 === r12) { block = 508; continue; }
              r1[7] = r4;
              block = 52; continue;
            case 508:
              handler = -1;
              r1[7] = r5;
              block = 52; continue;
            case 517:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 526:
              handler = -1;
              if (r3 === r5) { block = 558; continue; }
              if (r3 === r4) { block = 546; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 546:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 558:
              handler = -1;
              throw r0;
            case 560:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34658 · ?anon_0_
  function make34658(env) {
    return H.capture(function fn34658(arg1) {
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
              r6 = r9[1];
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

  // F34659 · ?anon_0_
  function make34659(env) {
    return H.capture(function fn34659(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 776; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 739; continue; }
              handler = 728;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r15 = 0;
              if (r15 === r7) { block = 528; continue; }
              r5 = 1;
              if (r5 === r7) { block = 173; continue; }
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 145; continue; }
              r7 = r1[3];
              r7 = r7[3];
              r7 = r7.dropped;
              r7 = r7.length;
              if (!(r7 > r15)) { block = 126; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8[10];
              r7 = r7[3];
              r8 = r7.dropped;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
            case 126:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 145:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 164:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 173:
              handler = 728;
              if (r3 === r5) { block = 519; continue; }
              if (r3 === r4) { block = 500; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r19 = r7;
              r18 = r0;
              r9 = H.spread(r19, r18);
              r8[2] = r7;
              r11 = r8[2];
              r10 = r8[1];
              r9 = {path: null, durationMs: null, levels: null, sessionId: null, at: null};
              r7 = r8[0];
              r7 = r7.path;
              r9.path = r7;
              r7 = globalThis;
              r14 = H.globalValue("Math");
              r13 = r14.max;
              r17 = H.globalValue("Math");
              r16 = r17.round;
              r8 = r8[0];
              r12 = r8.durationMs;
              if (r12) { block = 279; continue; }
              r12 = 0;
            case 279:
              handler = 728;
              r8 = r1[3];
              r12 = Reflect.apply(r16, r17, [r12]);
              r12 = Reflect.apply(r13, r14, [r15, r12]);
              r9.durationMs = r12;
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r8 = r8[0];
              r8 = r8.levels;
              r8 = Reflect.apply(r12, r13, [r8]);
              if (r8) { block = 333; continue; }
              r12 = [];
              block = 361; continue;
            case 333:
              handler = 728;
              r8 = r1[3];
              r8 = r8[0];
              r14 = r8.levels;
              r13 = r14.slice;
              r8 = 28;
              r12 = Reflect.apply(r13, r14, [r15, r8]);
            case 361:
              handler = 728;
              r8 = r1[3];
              r9.levels = r12;
              r8 = r8[0];
              r12 = r8.sessionId;
              if (r12) { block = 385; continue; }
              r12 = "";
            case 385:
              handler = 728;
              r8 = r1[3];
              r9.sessionId = r12;
              r8 = r8[0];
              r12 = r8.at;
              if (r12) { block = 420; continue; }
              r8 = H.globalValue("Date");
              r7 = r8.now;
              r12 = Reflect.apply(r7, r8, []);
            case 420:
              handler = 728;
              r7 = r1[3];
              r8 = r1[4];
              r9.at = r12;
              r11[r10] = r9;
              r11 = r8[9];
              r10 = r7[2];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r7[3] = r10;
              r8 = r8[12];
              r7 = r7[3];
              r7 = r7.index;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 500:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 519:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 528:
              handler = 728;
              r5 = 1;
              if (r3 === r5) { block = 719; continue; }
              if (r3 === r4) { block = 700; continue; }
              r7 = env.p;
              r1[4] = r7;
              r11 = H.scope(null);
              r1[3] = r11;
              r13 = r1[0];
              r9 = r1[1];
              r11[0] = r9;
              r8 = void 0;
              r11[1] = r8;
              r11[2] = r8;
              r11[3] = r8;
              r10 = "";
              if (!(typeof r13 === "string")) { block = 609; continue; }
              r12 = r13.trim;
              r10 = Reflect.apply(r12, r13, []);
            case 609:
              handler = 728;
              r11[1] = r10;
              if (!r10) { block = 681; continue; }
              if (!r9) { block = 681; continue; }
              r10 = r9.path;
              if (!(typeof r10 === "string")) { block = 681; continue; }
              r9 = r9.path;
              if (!r9) { block = 681; continue; }
              r9 = {};
              r1[2] = r9;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 681:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 700:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 719:
              handler = 728;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 728:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 739:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 774; continue; }
              if (r3 === r4) { block = 762; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 762:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 774:
              handler = -1;
              throw r0;
            case 776:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F34660 · ?anon_0_
  function make34660(env) {
    return H.capture(function fn34660(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 410; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 373; continue; }
              handler = 362;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 211; continue; }
              r5 = 1;
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              r5 = r1[1];
              r5[1] = r0;
              r8 = r5[1];
              r7 = r5[0];
              r7 = r8[r7];
              r5[2] = r7;
              r5 = r5[2];
              if (!r5) { block = 168; continue; }
              r5 = r1[1];
              r5 = r5[2];
              r5 = r5.path;
              if (!(typeof r5 === "string")) { block = 168; continue; }
              r5 = r1[1];
              r5 = r5[2];
              r5 = r5.path;
              if (!r5) { block = 168; continue; }
              r5 = r1[1];
              r7 = r5[2];
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 168:
              handler = 362;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 183:
              handler = 362;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 202:
              handler = 362;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 211:
              handler = 362;
              r5 = 1;
              if (r3 === r5) { block = 353; continue; }
              if (r3 === r4) { block = 334; continue; }
              r9 = H.scope(null);
              r1[1] = r9;
              r11 = r1[0];
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r7 = "";
              if (!(typeof r11 === "string")) { block = 274; continue; }
              r10 = r11.trim;
              r7 = Reflect.apply(r10, r11, []);
            case 274:
              handler = 362;
              r9[0] = r7;
              if (r7) { block = 296; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 296:
              handler = 362;
              r7 = env.p;
              r7 = r7[7];
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 334:
              handler = 362;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 353:
              handler = 362;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 362:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 373:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 408; continue; }
              if (r3 === r4) { block = 396; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 396:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 408:
              handler = -1;
              throw r0;
            case 410:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F37705
  function make37705(env) {
    return H.capture(function fn37705() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38671(scope));
    }, env);
  }

  // F38671 · ?anon_0_
  function make38671(env) {
    return H.capture(function fn38671() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 488; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = null;
              r8 = globalThis;
              if (r13 === r7) { block = 454; continue; }
            case 53:
              handler = 406;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 293; continue; }
              if (r5 === r13) { block = 272; continue; }
              if (r4 === r13) { block = 224; continue; }
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 184; continue; }
              r13 = r1[0];
              r13[0] = r0;
              r14 = r13[0];
              if (r14) { block = 115; continue; }
              r14 = {};
              block = 135; continue;
            case 115:
              handler = 406;
              r16 = H.globalValue("JSON");
              r15 = r16.parse;
              r13 = r13[0];
              r14 = Reflect.apply(r15, r16, [r13]);
            case 135:
              handler = 406;
              r13 = r1[0];
              r13[1] = r14;
              r14 = r13[1];
              if (!r14) { block = 162; continue; }
              r14 = r13[1];
              if (typeof r14 === "object") { block = 166; continue; }
            case 162:
              handler = 406;
              r14 = {};
              block = 170; continue;
            case 166:
              handler = 406;
              r14 = r13[1];
            case 170:
              handler = 406;
              r13 = r1[1];
              r13[5] = r14;
              r1[3] = r5;
              block = 241; continue;
            case 184:
              handler = 406;
              r1[3] = r12;
              r14 = r1[1];
              r14[6] = r9;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 215:
              handler = 406;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 224:
              handler = 406;
              r14 = r1[1];
              r1[3] = r5;
              r15 = {};
              r14[5] = r15;
              r13 = r14;
            case 241:
              handler = 406;
              r1[3] = r12;
              r13[6] = r9;
              r14 = r13[5];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 272:
              handler = 406;
              r14 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14[6] = r9;
              throw r13;
            case 293:
              handler = 406;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 378; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r13[0] = r10;
              r13[1] = r10;
              r1[3] = r4;
              r13 = r11[1];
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
            case 378:
              handler = 406;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 397:
              handler = 406;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 406:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 445; continue; }
              if (r5 === r13) { block = 436; continue; }
              r1[4] = r4;
              block = 53; continue;
            case 436:
              handler = -1;
              r1[4] = r5;
              block = 53; continue;
            case 445:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 454:
              handler = -1;
              if (r3 === r5) { block = 486; continue; }
              if (r3 === r4) { block = 474; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 474:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 486:
              handler = -1;
              throw r0;
            case 488:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  return make2624(void 0);
};
