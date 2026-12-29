// Metro 2241 · parseLastChat
module.exports = function(H) {
  // F2242
  function make2242(env) {
    return H.capture(function module2241(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_parseLastChat = make15776(scope);
      scope[4] = fn_parseLastChat;
      scope[5] = make15778(scope);
      scope[8] = make15782(scope);
      scope[9] = make15784(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LAST_CHAT_RESTORE_KEY = void 0;
      exports.LAST_CHAT_STORAGE_KEY = void 0;
      exports.forgetLastChat = make15780(scope);
      exports.parseLastChat = fn_parseLastChat;
      exports.readLastChat = make15777(scope);
      exports.readLastChatRestore = make15781(scope);
      exports.rememberLastChat = make15779(scope);
      exports.setLastChatRestore = make15783(scope);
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
      exports.LAST_CHAT_STORAGE_KEY = "dsh.ui.lastChat.v1";
      scope[2] = "dsh.ui.lastChat.v1";
      scope[3] = 200;
      exports.LAST_CHAT_RESTORE_KEY = "dsh.ui.lastChatRestore.v1";
      scope[6] = "dsh.ui.lastChatRestore.v1";
      scope[7] = "off";
      return void 0;
    }, env);
  }

  // F15776 · parseLastChat
  function make15776(env) {
    return H.capture(function parseLastChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      if (r1) {
        if (!(!(typeof r1 === "object"))) {
          r2 = globalThis;
          r3 = H.globalValue("Array");
          r2 = r3.isArray;
          r2 = Reflect.apply(r2, r3, [r1]);
          if (!(r2)) {
            r4 = r1.sessionId;
            r2 = "";
            r3 = r2;
            if (!(!(typeof r4 === "string"))) {
              r5 = r1.sessionId;
              r4 = r5.trim;
              r3 = Reflect.apply(r4, r5, []);
            }
            if (r3) {
              r5 = env;
              r4 = r3.length;
              r0 = r5[3];
              if (!(r4 > r0)) {
                r5 = r3.startsWith;
                r4 = "pending-";
                r4 = Reflect.apply(r5, r3, [r4]);
                if (!(r4)) {
                  r5 = r1.deviceId;
                  r4 = r2;
                  if (!(!(typeof r5 === "string"))) {
                    r6 = r1.deviceId;
                    r5 = r6.trim;
                    r4 = Reflect.apply(r5, r6, []);
                  }
                  r5 = r1.title;
                  if (!(!(typeof r5 === "string"))) {
                    r2 = r1.title;
                  }
                  r1 = {deviceId: null, sessionId: null, title: null};
                  r1.deviceId = r4;
                  r1.sessionId = r3;
                  r1.title = r2;
                  return r1;
                }
                r0 = null;
                return r0;
              }
            }
            r0 = null;
            return r0;
          }
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F15777 · readLastChat
  function make15777(env) {
    return H.capture(function readLastChat() {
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

  // F15778 · _readLastChat
  function make15778(env) {
    return H.capture(function _readLastChat() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26149(r4);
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

  // F15779 · rememberLastChat
  function make15779(env) {
    return H.capture(function rememberLastChat(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r1 = void 0;
              r4 = r2[4];
              r3 = arg1;
              r5 = Reflect.apply(r4, r0, [r3]);
              if (r5) { block = 24; continue; }
              return r0;
            case 24:
              handler = 84;
              r3 = globalThis;
              r4 = H.globalValue("JSON");
              r3 = r4.stringify;
              r1 = Reflect.apply(r3, r4, [r5]);
              handler = -1;
              r3 = r2[1];
              r4 = r3.default;
              r3 = r4.setItem;
              r2 = r2[2];
              r3 = Reflect.apply(r3, r4, [r2, r1]);
              r2 = r3.catch;
              r1 = make26150(r0);
              r1 = Reflect.apply(r2, r3, [r1]);
              return r0;
            case 84:
              handler = -1;
              r1 = caught;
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

  // F15780 · forgetLastChat
  function make15780(env) {
    return H.capture(function forgetLastChat() {
      const value = env[1];
      const get_default = value.default;
      const get_removeItem = get_default.removeItem;
      const value2 = env[2];
      const value3 = Reflect.apply(get_removeItem, get_default, [value2]);
      const get_catch = value3.catch;
      const value4 = make26151(void 0);
      Reflect.apply(get_catch, value3, [value4]);
      return void 0;
    }, env);
  }

  // F15781 · readLastChatRestore
  function make15781(env) {
    return H.capture(function readLastChatRestore() {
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

  // F15782 · _readLastChatRestore
  function make15782(env) {
    return H.capture(function _readLastChatRestore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26152(r4);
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

  // F15783 · setLastChatRestore
  function make15783(env) {
    return H.capture(function setLastChatRestore(arg1) {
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

  // F15784 · _setLastChatRestore
  function make15784(env) {
    return H.capture(function _setLastChatRestore() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make26153(r4);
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

  // F26149
  function make26149(env) {
    return H.capture(function fn26149() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make33598(scope));
    }, env);
  }

  // F26150
  function make26150(env) {
    return H.capture(function fn26150() {
      return void 0;
    }, env);
  }

  // F26151
  function make26151(env) {
    return H.capture(function fn26151() {
      return void 0;
    }, env);
  }

  // F26152
  function make26152(env) {
    return H.capture(function fn26152() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make33599(scope));
    }, env);
  }

  // F26153
  function make26153(env) {
    return H.capture(function fn26153(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make33600(scope));
    }, env);
  }

  // F33598 · ?anon_0_
  function make33598(env) {
    return H.capture(function fn33598() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 396; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = void 0;
              r8 = globalThis;
              if (r6 === r7) { block = 362; continue; }
            case 51:
              handler = 334;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r11 === r6) { block = 225; continue; }
              if (r5 === r6) { block = 206; continue; }
              if (r3 === r5) { block = 197; continue; }
              if (r3 === r4) { block = 174; continue; }
              r6 = r1[0];
              r6[0] = r0;
              r12 = r6[0];
              if (r12) { block = 118; continue; }
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              return r12;
            case 118:
              handler = 334;
              r12 = r1[1];
              r12 = r12[4];
              r14 = H.globalValue("JSON");
              r13 = r14.parse;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r14, [r6]);
              r12 = Reflect.apply(r12, r9, [r6]);
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 174:
              handler = 334;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 197:
              handler = 334;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 206:
              handler = 334;
              r1[2] = r11;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              return r6;
            case 225:
              handler = 334;
              if (r3 === r5) { block = 325; continue; }
              if (r3 === r4) { block = 306; continue; }
              r1[1] = r10;
              r6 = H.scope(null);
              r1[0] = r6;
              r6[0] = r9;
              r1[2] = r5;
              r6 = r10[1];
              r13 = r6.default;
              r12 = r13.getItem;
              r6 = r10[2];
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 306:
              handler = 334;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 325:
              handler = 334;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 334:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 353; continue; }
              r1[3] = r5;
              block = 51; continue;
            case 353:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 362:
              handler = -1;
              if (r3 === r5) { block = 394; continue; }
              if (r3 === r4) { block = 382; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 382:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 394:
              handler = -1;
              throw r0;
            case 396:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F33599 · ?anon_0_
  function make33599(env) {
    return H.capture(function fn33599() {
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
              if (r0 === r4) { block = 317; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r6 === r7) { block = 283; continue; }
            case 47:
              handler = 255;
              r2 = r4;
              r1[3] = r4;
              r6 = r1[1];
              if (r9 === r6) { block = 160; continue; }
              if (r5 === r6) { block = 141; continue; }
              if (r3 === r5) { block = 132; continue; }
              if (r3 === r4) { block = 109; continue; }
              r6 = r1[0];
              r6 = r6[7];
              r1[2] = r9;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r10 = r0 !== r6;
              r6 = {value: null, done: true};
              r6.value = r10;
              return r6;
            case 109:
              handler = 255;
              r1[2] = r9;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 132:
              handler = 255;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 141:
              handler = 255;
              r1[2] = r9;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 160:
              handler = 255;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 227; continue; }
              r1[0] = r8;
              r1[2] = r5;
              r6 = r8[1];
              r11 = r6.default;
              r10 = r11.getItem;
              r6 = r8[6];
              r10 = Reflect.apply(r10, r11, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r10;
              return r6;
            case 227:
              handler = 255;
              r2 = r7;
              r1[3] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 246:
              handler = 255;
              r2 = r7;
              r1[3] = r7;
              throw r0;
            case 255:
              handler = -1;
              r6 = caught;
              r10 = r1[2];
              if (r9 === r10) { block = 274; continue; }
              r1[1] = r5;
              block = 47; continue;
            case 274:
              handler = -1;
              r2 = r7;
              r1[3] = r7;
              throw r6;
            case 283:
              handler = -1;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 303; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 303:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 315:
              handler = -1;
              throw r0;
            case 317:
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

  // F33600 · ?anon_0_
  function make33600(env) {
    return H.capture(function fn33600(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 352; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 315; continue; }
              handler = 304;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 154; continue; }
              r5 = 1;
              if (r5 === r7) { block = 99; continue; }
              if (r3 === r5) { block = 90; continue; }
              if (!(r3 === r4)) { block = 107; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 90:
              handler = 304;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 99:
              handler = 304;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 107:
              handler = 304;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 126:
              handler = 304;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 304;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 154:
              handler = 304;
              r5 = 1;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r7 = env.p;
              r8 = r1[0];
              r9 = r7[1];
              r9 = r9.default;
              if (r8) { block = 234; continue; }
              r11 = r9.setItem;
              r10 = r7[6];
              r8 = r7[7];
              r10 = Reflect.apply(r11, r9, [r10, r8]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r10;
              return r8;
            case 234:
              handler = 304;
              r8 = r9.removeItem;
              r7 = r7[6];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 276:
              handler = 304;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 295:
              handler = 304;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 304:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 315:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 338; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 338:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 350:
              handler = -1;
              throw r0;
            case 352:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  return make2242(void 0);
};
