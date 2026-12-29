// Metro 2976 · LocalAgentChatRoute
module.exports = function(H) {
  // F2977
  function make2977(env) {
    return H.capture(function module2976(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_LocalAgentChatRoute = make19038(scope);
      scope[8] = make19039(scope);
      scope[9] = make19040(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LocalAgentChatRoute = fn_LocalAgentChatRoute;
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[5] = value13;
      const value14 = dependencies[6];
      const imported9 = metroRequire(value14);
      scope[6] = imported9;
      scope[7] = 30;
      exports.default = fn_LocalAgentChatRoute;
      return void 0;
    }, env);
  }

  // F19038 · LocalAgentChatRoute
  function make19038(env) {
    return H.capture(function LocalAgentChatRoute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      r0 = null;
      return r0;
    }, env);
  }

  // F19039 · _temp2
  function make19039(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r3 = arg1;
      r2 = {mediaType: null, name: null, size: null, uri: null};
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[15];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.localMediaTypeForName;
      r4 = r3.name;
      r4 = Reflect.apply(r5, r1, [r4]);
      r2.mediaType = r4;
      r4 = r3.name;
      r2.name = r4;
      r4 = r3.size;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = 0;
      }
      r2.size = r4;
      r3 = r3.uri;
      r2.uri = r3;
      return r2;
    }, env);
  }

  // F19040 · _temp
  function make19040(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r4 = r2.role;
      r3 = "user";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.text;
        r2 = r3.trim;
        r3 = Reflect.apply(r2, r3, []);
        r2 = "";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F29965 · _t
  function make29965(env) {
    return H.capture(function _t(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F29966
  function make29966(env) {
    return H.capture(function fn29966(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      return get_id === value;
    }, env);
  }

  // F29967 · t3
  function make29967(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = r6[6];
            r5 = r4.current;
            r3 = r6[1];
            if (r5 === r3) { block = 175; continue; }
            r5 = r6[5];
            if (!r5) { block = 175; continue; }
            r8 = r5.title;
            r7 = "";
            if (r8 === r7) { block = 59; continue; }
            r7 = r5.title;
            r5 = r6[4];
            if (!(r7 === r5)) { block = 165; continue; }
          case 59:
            r5 = r6[2];
            r8 = r5.messages;
            r7 = r8.find;
            r9 = env.p;
            r5 = r9[9];
            r5 = Reflect.apply(r7, r8, [r5]);
            r1 = void 0;
            if (r5) { block = 92; continue; }
            return r1;
          case 92:
            r4.current = r3;
            r8 = r9[0];
            r7 = r9[1];
            r7 = r7[9];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.renameAgentChat;
            r6 = r6[0];
            r8 = r5.text;
            r5 = r8.trim;
            r8 = Reflect.apply(r5, r8, []);
            r5 = r8.slice;
            r2 = r9[7];
            r0 = 0;
            r5 = Reflect.apply(r5, r8, [r0, r2]);
            r5 = Reflect.apply(r7, r1, [r6, r3, r5]);
            return r1;
          case 165:
            r4.current = r3;
            r1 = void 0;
            return r1;
          case 175:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29968 · t5
  function make29968(env) {
    return H.capture(function t5(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = H.scope(env);
      r8 = arg1;
      r6 = env.p;
      r4 = r6[0];
      r3 = r6[1];
      r5 = r3[11];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r9 = r5.localDraftKey;
      r5 = env;
      r5 = r5[1];
      r5 = Reflect.apply(r9, r1, [r5]);
      r7[0] = r5;
      r9 = make35650(r7);
      r7[1] = r9;
      r2 = null;
      r2 = r8 == r2;
      r9 = void 0;
      if (!(r2)) {
        r9 = r8.length;
      }
      if (!(r9)) {
        r9 = r3[13];
        r9 = Reflect.apply(r4, r1, [r9]);
        r9 = r9.canPickLocalFiles;
        r9 = Reflect.apply(r9, r1, []);
        if (!(r9)) {
          return r1;
        }
        r9 = r6[2];
        r9 = r9.default;
        r7 = make35651(r7);
        r7 = Reflect.apply(r9, r1, [r7]);
        r7 = Reflect.apply(r7, r1, []);
        return r1;
      }
      r7 = r8.length;
      r0 = 0;
      if (!(r7 === r0)) {
        r7 = r3[12];
        r7 = Reflect.apply(r4, r1, [r7]);
        r7 = r7.attachmentsOf;
        r12 = Reflect.apply(r7, r1, [r5]);
        r3 = r3[12];
        r3 = Reflect.apply(r4, r1, [r3]);
        r4 = r3.writeAttachments;
        r3 = [];
        r13 = r3;
        r11 = 0;
        r11 = H.append(r13, r12, r11);
        r7 = r8.map;
        r6 = r6[8];
        r12 = Reflect.apply(r7, r8, [r6]);
        r13 = r3;
        r0 = H.append(r13, r12, r11);
        r3 = Reflect.apply(r4, r1, [r5, r3]);
      }
      return r1;
    }, env);
  }

  // F35650 · add
  function make35650(env) {
    return H.capture(function add(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r2 = r7.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r4 = env;
        r5 = env.p.p;
        r3 = r5[0];
        r2 = r5[1];
        r6 = r2[12];
        r1 = void 0;
        r6 = Reflect.apply(r3, r1, [r6]);
        r6 = r6.attachmentsOf;
        r4 = r4[0];
        r9 = Reflect.apply(r6, r1, [r4]);
        r2 = r2[12];
        r2 = Reflect.apply(r3, r1, [r2]);
        r3 = r2.writeAttachments;
        r2 = [];
        r10 = r2;
        r8 = 0;
        r8 = H.append(r10, r9, r8);
        r6 = r7.map;
        r5 = r5[8];
        r9 = Reflect.apply(r6, r7, [r5]);
        r10 = r2;
        r0 = H.append(r10, r9, r8);
        r2 = Reflect.apply(r3, r1, [r4, r2]);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F35651
  function make35651(env) {
    return H.capture(function fn35651() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make37972(scope));
    }, env);
  }

  // F37972 · ?anon_0_
  function make37972(env) {
    return H.capture(function fn37972() {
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
              if (r0 === r4) { block = 387; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = r11.p.p;
              r9 = void 0;
              r8 = "localAgentMessage.pickerFailed";
              if (r6 === r7) { block = 353; continue; }
            case 57:
              handler = 325;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r12 === r6) { block = 219; continue; }
              if (r5 === r6) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r6 = r1[0];
              r6 = Reflect.apply(r6, r9, [r0]);
              r1[2] = r12;
              block = 200; continue;
            case 102:
              handler = 325;
              r1[2] = r12;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 125:
              handler = 325;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 134:
              handler = 325;
              r14 = r1[1];
              r1[2] = r12;
              r6 = r14.p.p;
              r13 = r6[0];
              r6 = r6[1];
              r6 = r6[14];
              r6 = Reflect.apply(r13, r9, [r6]);
              r13 = r6.showToast;
              r6 = {text: null, tone: "warn"};
              r14 = r14.p;
              r14 = r14[3];
              r14 = Reflect.apply(r14, r9, [r8]);
              r6.text = r14;
              r6 = Reflect.apply(r13, r9, [r6]);
            case 200:
              handler = 325;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 219:
              handler = 325;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 297; continue; }
              r1[1] = r11;
              r1[2] = r5;
              r6 = r11[1];
              r1[0] = r6;
              r13 = r10[0];
              r6 = r10[1];
              r6 = r6[13];
              r6 = Reflect.apply(r13, r9, [r6]);
              r6 = r6.pickLocalFiles;
              r13 = Reflect.apply(r6, r9, []);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 297:
              handler = 325;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 316:
              handler = 325;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 325:
              handler = -1;
              r6 = caught;
              r13 = r1[2];
              if (r12 === r13) { block = 344; continue; }
              r1[3] = r5;
              block = 57; continue;
            case 344:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 353:
              handler = -1;
              if (r3 === r5) { block = 385; continue; }
              if (r3 === r4) { block = 373; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 373:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 385:
              handler = -1;
              throw r0;
            case 387:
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

  return make2977(void 0);
};
