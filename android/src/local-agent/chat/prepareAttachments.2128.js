// Metro 2128 · prepareAttachments
module.exports = function(H) {
  // F2129
  function make2129(env) {
    return H.capture(function module2128(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_prepareAttachments = make14979(scope);
      scope[3] = fn_prepareAttachments;
      scope[4] = make14980(scope);
      scope[5] = make14982(scope);
      scope[6] = make14985(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.prepareAttachments = fn_prepareAttachments;
      exports.prepareCopiedAttachments = make14981(scope);
      exports.preparedAttachmentViews = make14983(void 0);
      exports.savePreparedAttachments = make14984(scope);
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

  // F14979 · prepareAttachments
  function make14979(env) {
    return H.capture(function prepareAttachments(arg1) {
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

  // F14980 · _prepareAttachments
  function make14980(env) {
    return H.capture(function _prepareAttachments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25619(r4);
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

  // F14981 · prepareCopiedAttachments
  function make14981(env) {
    return H.capture(function prepareCopiedAttachments(arg1) {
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

  // F14982 · _prepareCopiedAttachments
  function make14982(env) {
    return H.capture(function _prepareCopiedAttachments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25620(r4);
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

  // F14983 · preparedAttachmentViews
  function make14983(env) {
    return H.capture(function preparedAttachmentViews(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_map = arg2.map;
      const value = make25621(scope);
      return Reflect.apply(get_map, arg2, [value]);
    }, env);
  }

  // F14984 · savePreparedAttachments
  function make14984(env) {
    return H.capture(function savePreparedAttachments(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F14985 · _savePreparedAttachments
  function make14985(env) {
    return H.capture(function _savePreparedAttachments() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25622(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F25619
  function make25619(env) {
    return H.capture(function fn25619(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make33273(scope));
    }, env);
  }

  // F25620
  function make25620(env) {
    return H.capture(function fn25620(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make33274(scope));
    }, env);
  }

  // F25621
  function make25621(env) {
    return H.capture(function fn25621(arg1, arg2) {
      const value = {id: null, messageId: null, kind: null, name: null, size: null, path: null, remoteUrl: ""};
      const value2 = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, "", [value2, ":", arg2]);
      value.id = value3;
      value.messageId = value2;
      const get_kind = arg1.kind;
      value.kind = get_kind;
      const get_name = arg1.name;
      value.name = get_name;
      const get_size = arg1.size;
      value.size = get_size;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value4 = Reflect.apply(get_concat2, "draft:", [value2, ":", arg2]);
      value.path = value4;
      return value;
    }, env);
  }

  // F25622
  function make25622(env) {
    return H.capture(function fn25622(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      return H.generator(make33275(scope));
    }, env);
  }

  // F33273 · ?anon_0_
  function make33273(env) {
    return H.capture(function fn33273(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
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
              if (r0 === r4) { block = 1096; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = globalThis;
              r14 = "attachment-unsupported";
              r13 = "file";
              r12 = env.p;
              r11 = "attachment-read";
              r10 = "context-too-large";
              r9 = "video";
              r8 = "image";
              if (r18 === r7) { block = 1062; continue; }
            case 81:
              handler = 1014;
              r2 = r4;
              r1[8] = r4;
              r18 = r1[7];
              if (r17 === r18) { block = 676; continue; }
              if (r5 === r18) { block = 656; continue; }
              if (r4 === r18) { block = 626; continue; }
              if (r3 === r5) { block = 617; continue; }
              if (r3 === r4) { block = 587; continue; }
              r18 = r1[3];
              r18[4] = r0;
              r1[6] = r5;
              r18 = r18[3];
              r18 = r18.kind;
              if (r18 === r8) { block = 169; continue; }
              r18 = r1[3];
              r18 = r18[3];
              r18 = r18.kind;
              if (!(r18 === r9)) { block = 206; continue; }
            case 169:
              handler = 1014;
              r18 = r1[3];
              r18 = r18[4];
              if (r18) { block = 206; continue; }
              r18 = H.globalValue("Error");
              r19 = void 0;
              r25 = r19;
              r24 = r11;
              r18 = Reflect.construct(r18, [r24]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 206:
              handler = 1014;
              r18 = r1[3];
              r19 = r1[4];
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r16, [r20]);
              r21 = r20.base64ByteLength;
              r20 = r18[4];
              r20 = Reflect.apply(r21, r16, [r20]);
              r18[5] = r20;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.attachmentLimitsForKind;
              r19 = r18[3];
              r19 = r19.kind;
              r19 = Reflect.apply(r20, r16, [r19]);
              r18[6] = r19;
              r18 = r18[3];
              r18 = r18.kind;
              if (r18 === r9) { block = 322; continue; }
              r18 = r1[3];
              r19 = r18[1];
              r18 = r18[5];
              r19 = r19 + r18;
              block = 338; continue;
            case 322:
              handler = 1014;
              r18 = r1[3];
              r20 = r18[2];
              r18 = r18[5];
              r19 = r20 + r18;
            case 338:
              handler = 1014;
              r18 = r1[3];
              r18[7] = r19;
              r19 = r18[5];
              r18 = r18[6];
              r18 = r18.maxFileBytes;
              if (r19 > r18) { block = 561; continue; }
              r18 = r1[3];
              r19 = r18[7];
              r18 = r18[6];
              r18 = r18.maxTotalBytes;
              if (r19 > r18) { block = 561; continue; }
              r18 = r1[3];
              r18 = r18[3];
              r18 = r18.kind;
              if (r18 === r9) { block = 423; continue; }
              r18 = r1[3];
              r19 = r18[7];
              r18[1] = r19;
              block = 438; continue;
            case 423:
              handler = 1014;
              r19 = r1[3];
              r20 = r19[7];
              r19[2] = r20;
              r18 = r19;
            case 438:
              handler = 1014;
              r18 = r18[3];
              r18 = r18.kind;
              if (!(r18 === r13)) { block = 501; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r16, [r19]);
              r20 = r19.attachmentText;
              r19 = r18[3];
              r19 = r19.name;
              r18 = r18[4];
              r18 = Reflect.apply(r20, r16, [r19, r18]);
            case 501:
              handler = 1014;
              r21 = r1[3];
              r20 = r21[0];
              r19 = r20.push;
              r18 = {};
              r23 = r21[3];
              r24 = r18;
              r22 = H.spread(r24, r23);
              r22 = r21[4];
              H.own(r18, "base64", r22);
              r21 = r21[5];
              H.own(r18, "size", r21);
              r18 = Reflect.apply(r19, r20, [r18]);
              r1[6] = r17;
              block = 762; continue;
            case 561:
              handler = 1014;
              r18 = H.globalValue("Error");
              r19 = void 0;
              r25 = r19;
              r24 = r10;
              r18 = Reflect.construct(r18, [r24]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 587:
              handler = 1014;
              r1[6] = r17;
              r18 = r1[1];
              H.close(r18, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 617:
              handler = 1014;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 626:
              handler = 1014;
              r1[6] = r5;
              r18 = H.globalValue("Error");
              r19 = void 0;
              r25 = r19;
              r24 = r11;
              r18 = Reflect.construct(r18, [r24]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 656:
              handler = 1014;
              r18 = r1[5];
              r6 = r18;
              r1[6] = r17;
              r19 = r1[1];
              H.close(r19, true);
              throw r18;
            case 676:
              handler = 1014;
              if (r3 === r5) { block = 1005; continue; }
              if (r3 === r4) { block = 986; continue; }
              r1[4] = r12;
              r19 = H.scope(null);
              r1[3] = r19;
              r18 = r1[0];
              r19[3] = r16;
              r19[4] = r16;
              r19[5] = r16;
              r19[6] = r16;
              r19[7] = r16;
              r20 = [];
              r19[0] = r20;
              r19[1] = r17;
              r19[2] = r17;
              r1[2] = r18;
              r19 = r18;
              r18 = H.begin(r19);
              r1[2] = r19;
              r1[1] = r18;
            case 762:
              handler = 1014;
              r19 = r1[2];
              r18 = r1[1];
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r1[1] = r18;
              if (r18 === r16) { block = 959; continue; }
              r18 = r1[3];
              r1[6] = r5;
              r18[3] = r19;
              r18 = r18[3];
              r18 = r18.kind;
              if (!(r18 === r13)) { block = 884; continue; }
              r18 = r1[3];
              r19 = r1[4];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.isSupportedTextFile;
              r18 = r18[3];
              r18 = r18.name;
              r18 = Reflect.apply(r19, r16, [r18]);
              if (r18) { block = 884; continue; }
              r18 = H.globalValue("Error");
              r19 = void 0;
              r25 = r19;
              r24 = r14;
              r18 = Reflect.construct(r18, [r24]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 884:
              handler = 1014;
              r18 = r1[3];
              r18[4] = r16;
              r19 = r1[4];
              r1[6] = r4;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.readDraftBase64;
              r18 = r18[3];
              r19 = Reflect.apply(r19, r16, [r18]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 959:
              handler = 1014;
              r18 = r1[3];
              r19 = r18[0];
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 986:
              handler = 1014;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1005:
              handler = 1014;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1014:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[5] = r18;
              r18 = r1[6];
              if (r17 === r18) { block = 1053; continue; }
              if (r5 === r18) { block = 1044; continue; }
              r1[7] = r4;
              block = 81; continue;
            case 1044:
              handler = -1;
              r1[7] = r5;
              block = 81; continue;
            case 1053:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1062:
              handler = -1;
              if (r3 === r5) { block = 1094; continue; }
              if (r3 === r4) { block = 1082; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1082:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1094:
              handler = -1;
              throw r0;
            case 1096:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r24 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r24);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33274 · ?anon_0_
  function make33274(env) {
    return H.capture(function fn33274(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 182; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 145; continue; }
              handler = 134;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 106; continue; }
              r5 = env.p;
              r9 = r1[0];
              r8 = r5[3];
              r7 = r9.map;
              r5 = make37167(r5);
              r7 = Reflect.apply(r7, r9, [r5]);
              r5 = void 0;
              r7 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 106:
              handler = 134;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 125:
              handler = 134;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 134:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 145:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 168; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 168:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 180:
              handler = -1;
              throw r0;
            case 182:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F33275 · ?anon_0_
  function make33275(env) {
    return H.capture(function fn33275(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1219; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = 4;
              r15 = ".";
              r14 = "bin";
              r13 = "/";
              r12 = env.p;
              r11 = globalThis;
              r10 = "attachment-save";
              r9 = "deleted";
              r8 = 5;
              if (r19 === r7) { block = 1185; continue; }
            case 83:
              handler = 1137;
              r2 = r4;
              r1[12] = r4;
              r19 = r1[11];
              if (r18 === r19) { block = 662; continue; }
              if (r5 === r19) { block = 575; continue; }
              if (r4 === r19) { block = 465; continue; }
              if (r7 === r19) { block = 445; continue; }
              if (r16 === r19) { block = 199; continue; }
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 156; continue; }
              r20 = r1[5];
              r19 = r1[6];
              r19 = Reflect.apply(r20, r19, [r0]);
              r1[9] = r5;
              block = 756; continue;
            case 156:
              handler = 1137;
              r1[9] = r5;
              r19 = r1[3];
              H.close(r19, false);
              r1[9] = r18;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 190:
              handler = 1137;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 199:
              handler = 1137;
              if (r3 === r5) { block = 436; continue; }
              if (r3 === r4) { block = 402; continue; }
              r21 = r1[7];
              r19 = r1[8];
              r21[6] = r0;
              r22 = r19[0];
              r20 = r19[1];
              r20 = r20[5];
              r20 = Reflect.apply(r22, r17, [r20]);
              r22 = r20.assertLocalChatActive;
              r20 = r21[0];
              r20 = Reflect.apply(r22, r17, [r20]);
              r20 = r21[2];
              r1[6] = r20;
              r20 = r20.push;
              r1[5] = r20;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.insertAttachment;
              r19 = {id: null, messageId: null, kind: null, name: null, size: null, path: null};
              r22 = r21[4];
              r19.id = r22;
              r22 = r21[1];
              r19.messageId = r22;
              r22 = r21[3];
              r22 = r22.kind;
              r19.kind = r22;
              r22 = r21[3];
              r22 = r22.name;
              r19.name = r22;
              r22 = r21[3];
              r22 = r22.size;
              r19.size = r22;
              r21 = r21[6];
              r19.path = r21;
              r20 = Reflect.apply(r20, r17, [r19]);
              r1[11] = r8;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 402:
              handler = 1137;
              r1[9] = r5;
              r19 = r1[3];
              H.close(r19, false);
              r1[9] = r18;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 436:
              handler = 1137;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 445:
              handler = 1137;
              r19 = r1[10];
              r6 = r19;
              r1[9] = r5;
              r20 = r1[3];
              H.close(r20, true);
              throw r19;
            case 465:
              handler = 1137;
              if (r3 === r5) { block = 566; continue; }
              if (r3 === r4) { block = 547; continue; }
              r19 = r1[7];
              r20 = r19[7];
              r19 = H.globalValue("Error");
              r19 = r20 instanceof r19;
              if (!r19) { block = 511; continue; }
              r19 = r1[7];
              r19 = r19[7];
              r19 = r19.message;
              if (r19 === r9) { block = 537; continue; }
            case 511:
              handler = 1137;
              r19 = H.globalValue("Error");
              r20 = void 0;
              r26 = r20;
              r25 = r10;
              r19 = Reflect.construct(r19, [r25]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 537:
              handler = 1137;
              r19 = r1[7];
              r19 = r19[7];
              throw r19;
            case 547:
              handler = 1137;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 566:
              handler = 1137;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 575:
              handler = 1137;
              r19 = r1[7];
              r20 = r1[8];
              r21 = r1[10];
              r6 = r21;
              r1[9] = r18;
              r19[7] = r21;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.removeAttachmentDirectory;
              r20 = r19[0];
              r19 = r19[1];
              r20 = Reflect.apply(r21, r17, [r20, r19]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 662:
              handler = 1137;
              if (r3 === r5) { block = 1128; continue; }
              if (r3 === r4) { block = 1109; continue; }
              r1[8] = r12;
              r21 = H.scope(null);
              r1[7] = r21;
              r19 = r1[0];
              r21[0] = r19;
              r19 = r1[1];
              r21[1] = r19;
              r19 = r1[2];
              r21[3] = r17;
              r21[4] = r17;
              r21[5] = r17;
              r21[6] = r17;
              r20 = [];
              r21[2] = r20;
              r1[9] = r5;
              r1[4] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[4] = r20;
              r1[3] = r19;
            case 756:
              handler = 1137;
              r20 = r1[4];
              r19 = r1[3];
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r1[3] = r19;
              if (r19 === r17) { block = 1078; continue; }
              r19 = r1[7];
              r20 = r1[8];
              r1[9] = r4;
              r19[3] = r21;
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.assertLocalChatActive;
              r21 = r19[0];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.newLocalAgentAttachmentId;
              r20 = Reflect.apply(r20, r17, []);
              r19[4] = r20;
              r19 = r19[3];
              r20 = r19.name;
              r19 = r20.includes;
              r20 = Reflect.apply(r19, r20, [r15]);
              r19 = r1[7];
              r21 = r19[3];
              if (r20) { block = 916; continue; }
              r22 = r21.mime;
              r20 = r22.split;
              r20 = Reflect.apply(r20, r22, [r13]);
              r20 = r20[1];
              if (r20) { block = 914; continue; }
              r20 = r14;
            case 914:
              handler = 1137;
              block = 955; continue;
            case 916:
              handler = 1137;
              r22 = r21.name;
              r21 = r22.slice;
              r19 = r19[3];
              r23 = r19.name;
              r19 = r23.lastIndexOf;
              r19 = Reflect.apply(r19, r23, [r15]);
              r19 = r19 + r5;
              r20 = Reflect.apply(r21, r22, [r19]);
            case 955:
              handler = 1137;
              r21 = r1[7];
              r19 = r1[8];
              r21[5] = r20;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r17, [r19]);
              r20 = r19.saveAttachmentFile;
              r19 = {chatId: null, messageId: null, id: null, base64: null, extension: null};
              r22 = r21[0];
              r19.chatId = r22;
              r22 = r21[1];
              r19.messageId = r22;
              r22 = r21[4];
              r19.id = r22;
              r22 = r21[3];
              r22 = r22.base64;
              r19.base64 = r22;
              r21 = r21[5];
              r19.extension = r21;
              r20 = Reflect.apply(r20, r17, [r19]);
              r1[11] = r16;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1078:
              handler = 1137;
              r19 = r1[7];
              r20 = r19[2];
              r1[9] = r18;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1109:
              handler = 1137;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1128:
              handler = 1137;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1137:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[10] = r19;
              r19 = r1[9];
              if (r18 === r19) { block = 1176; continue; }
              if (r5 === r19) { block = 1167; continue; }
              r1[11] = r7;
              block = 83; continue;
            case 1167:
              handler = -1;
              r1[11] = r5;
              block = 83; continue;
            case 1176:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1185:
              handler = -1;
              if (r3 === r5) { block = 1217; continue; }
              if (r3 === r4) { block = 1205; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1205:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1217:
              handler = -1;
              throw r0;
            case 1219:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37167
  function make37167(env) {
    return H.capture(function fn37167(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r1 = {kind: null, name: null, size: null, mime: null, path: null};
      r3 = r2.kind;
      r1.kind = r3;
      r3 = r2.name;
      r1.name = r3;
      r3 = r2.size;
      r1.size = r3;
      r5 = r2.kind;
      r3 = "image/jpeg";
      r4 = "image";
      if (!(r5 === r4)) {
        r6 = r2.kind;
        r4 = "text/plain";
        r5 = "video";
        if (!(!(r6 === r5))) {
          r5 = env;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[2];
          r0 = void 0;
          r5 = Reflect.apply(r6, r0, [r5]);
          r6 = r5.videoMimeFromName;
          r5 = r2.name;
          r4 = Reflect.apply(r6, r0, [r5]);
        }
        r3 = r4;
      }
      r1.mime = r3;
      r2 = r2.path;
      r1.path = r2;
      return r1;
    }, env);
  }

  return make2129(void 0);
};
