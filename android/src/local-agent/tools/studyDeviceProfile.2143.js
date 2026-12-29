// Metro 2143 · studyDeviceProfile
module.exports = function(H) {
  // F2144
  function make2144(env) {
    return H.capture(function module2143(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make15082(void 0);
      const fn_studyDeviceProfile = make15083(scope);
      scope[4] = fn_studyDeviceProfile;
      scope[5] = make15084(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerLearningTools = make15085(scope);
      exports.studyDeviceProfile = fn_studyDeviceProfile;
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

  // F15082 · result
  function make15082(env) {
    return H.capture(function result(arg1, arg2, arg3) {
      const value = {toolCallId: "", ok: null, summary: null};
      value.ok = arg1;
      value.summary = arg2;
      H.spread(value, arg3);
      return value;
    }, env);
  }

  // F15083 · studyDeviceProfile
  function make15083(env) {
    return H.capture(function studyDeviceProfile(arg1, arg2) {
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

  // F15084 · _studyDeviceProfile
  function make15084(env) {
    return H.capture(function _studyDeviceProfile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25672(r4);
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

  // F15085 · registerLearningTools
  function make15085(env) {
    return H.capture(function registerLearningTools() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r9 = arguments[0];
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r2 = r4[0];
        r1 = r4[1];
        r1 = r1[2];
        r1 = Reflect.apply(r2, r0, [r1]);
        r9 = r1.sourceLocalAgentText;
      }
      r2 = r4[0];
      r1 = r4[1];
      r1 = r1[6];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.registerTool;
      r3 = H.scope(env);
      r3[0] = r9;
      r1 = {name: "study_device", description: null, parameters: null, execute: null};
      r5 = "localAgentChat.tool.studyDevice.desc";
      r5 = Reflect.apply(r9, r0, [r5]);
      r1.description = r5;
      r5 = {type: "object", properties: null, required: null, additionalProperties: false};
      r6 = {deviceId: null};
      r7 = {type: "string", description: null};
      r8 = "localAgentChat.tool.param.studyDeviceId";
      r8 = Reflect.apply(r9, r0, [r8]);
      r7.description = r8;
      r6.deviceId = r7;
      r5.properties = r6;
      r6 = ["deviceId"];
      r5.required = r6;
      r1.parameters = r5;
      r3 = H.scope(r3);
      r3[0] = r0;
      r4 = r4[2];
      r5 = r4.default;
      r4 = make33309(r3);
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[0] = r4;
      r3 = make33310(r3);
      r1.execute = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F25672
  function make25672(env) {
    return H.capture(function fn25672(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      const value2 = H.generator(make33308(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F33308 · ?anon_0_
  function make33308(env) {
    return H.capture(function fn33308(arg1, arg2) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1101; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = void 0;
              r5 = 1;
              r12 = env.p;
              r11 = null;
              r10 = "no-channel";
              r9 = "learning-disabled";
              r8 = 4;
              if (r15 === r7) { block = 1067; continue; }
            case 66:
              handler = 1032;
              r2 = r4;
              r1[8] = r4;
              r15 = r1[7];
              if (r14 === r15) { block = 893; continue; }
              if (r5 === r15) { block = 692; continue; }
              if (r4 === r15) { block = 472; continue; }
              if (r7 === r15) { block = 183; continue; }
              if (r3 === r5) { block = 174; continue; }
              if (r3 === r4) { block = 151; continue; }
              r15 = r1[3];
              r16 = {ok: true, note: null};
              r15 = r15[5];
              r16.note = r15;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 151:
              handler = 1032;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 174:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 183:
              handler = 1032;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 440; continue; }
              r15 = r1[3];
              r15[3] = r0;
              r15 = r15[3];
              r17 = r15 == r11;
              r16 = void 0;
              if (r17) { block = 224; continue; }
              r16 = r15.profile;
            case 224:
              handler = 1032;
              r15 = r1[3];
              r15[4] = r16;
              r16 = r15[4];
              if (r16) { block = 272; continue; }
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {ok: false, errorCode: "study-failed"};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 272:
              handler = 1032;
              r15 = r15[4];
              r17 = r15.note;
              r16 = r17 == r11;
              r15 = void 0;
              if (r16) { block = 300; continue; }
              r16 = r17.trim;
              r15 = Reflect.apply(r16, r17, []);
            case 300:
              handler = 1032;
              r17 = r1[3];
              r17[5] = r15;
              r15 = r17[5];
              if (r15) { block = 348; continue; }
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {ok: false, errorCode: "study-failed"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 348:
              handler = 1032;
              r15 = r1[4];
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[4];
              r15 = Reflect.apply(r16, r13, [r15]);
              r16 = r15.overwriteDeviceProfile;
              r15 = {};
              r19 = r17[4];
              r20 = r15;
              r18 = H.spread(r20, r19);
              r18 = r17[0];
              H.own(r15, "deviceId", r18);
              r17 = r17[5];
              H.own(r15, "note", r17);
              r16 = Reflect.apply(r16, r13, [r15]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 440:
              handler = 1032;
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 463:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 472:
              handler = 1032;
              r16 = r1[3];
              r15 = r1[4];
              r17 = r1[5];
              r6 = r17;
              r1[6] = r14;
              r16[6] = r17;
              r16 = r16[6];
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.ApiError;
              r15 = r16 instanceof r15;
              if (!r15) { block = 546; continue; }
              r15 = r1[3];
              r15 = r15[6];
              r15 = r15.code;
              if (r15 === r9) { block = 663; continue; }
            case 546:
              handler = 1032;
              r16 = r1[3];
              r15 = r1[4];
              r16 = r16[6];
              r17 = r15[0];
              r15 = r15[1];
              r15 = r15[5];
              r15 = Reflect.apply(r17, r13, [r15]);
              r15 = r15.ApiError;
              r15 = r16 instanceof r15;
              if (!r15) { block = 605; continue; }
              r15 = r1[3];
              r15 = r15[6];
              r15 = r15.code;
              if (r15 === r10) { block = 634; continue; }
            case 605:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {ok: false, errorCode: "study-failed"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 634:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {ok: false, errorCode: "no-model"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 663:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r16 = {ok: false, errorCode: "learning-disabled"};
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 692:
              handler = 1032;
              if (r3 === r5) { block = 884; continue; }
              if (r3 === r4) { block = 865; continue; }
              r15 = r1[4];
              r1[6] = r5;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[3];
              r15 = Reflect.apply(r16, r13, [r15]);
              r15 = r15.getDeviceApis;
              r18 = Reflect.apply(r15, r13, []);
              r15 = r18 == r11;
              r16 = void 0;
              if (r15) { block = 768; continue; }
              r15 = r1[3];
              r17 = r18.get;
              r15 = r15[0];
              r16 = Reflect.apply(r17, r18, [r15]);
            case 768:
              handler = 1032;
              r15 = r1[3];
              r15[2] = r16;
              r16 = r15[2];
              if (r16) { block = 816; continue; }
              r1[6] = r14;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {ok: false, errorCode: "device-unavailable"};
              r16 = {value: null, done: true};
              r16.value = r17;
              return r16;
            case 816:
              handler = 1032;
              r18 = r15[2];
              r17 = r18.studyDeviceProfile;
              r16 = r15[1];
              r15 = {};
              r16 = Reflect.apply(r17, r18, [r15, r16]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 865:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 884:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 893:
              handler = 1032;
              if (r3 === r5) { block = 1023; continue; }
              if (r3 === r4) { block = 1004; continue; }
              r1[4] = r12;
              r15 = H.scope(null);
              r1[3] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r16 = r1[1];
              r15[1] = r16;
              r16 = r1[2];
              if (!(r16 === r13)) { block = 965; continue; }
              r17 = r12[0];
              r16 = r12[1];
              r16 = r16[2];
              r16 = Reflect.apply(r17, r13, [r16]);
              r16 = r16.sourceLocalAgentText;
            case 965:
              handler = 1032;
              r15[2] = r13;
              r15[3] = r13;
              r15[4] = r13;
              r15[5] = r13;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r15 = {value: void 0, done: false};
              return r15;
            case 1004:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1023:
              handler = 1032;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1032:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[5] = r15;
              r15 = r1[6];
              if (r14 === r15) { block = 1058; continue; }
              r1[7] = r4;
              block = 66; continue;
            case 1058:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1067:
              handler = -1;
              if (r3 === r5) { block = 1099; continue; }
              if (r3 === r4) { block = 1087; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1087:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1099:
              handler = -1;
              throw r0;
            case 1101:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F33309
  function make33309(env) {
    return H.capture(function fn33309(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make37191(scope));
    }, env);
  }

  // F33310 · execute
  function make33310(env) {
    return H.capture(function execute(arg1, arg2) {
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

  // F37191 · ?anon_0_
  function make37191(env) {
    return H.capture(function fn37191(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 892; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 855; continue; }
              handler = 844;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 643; continue; }
              r5 = 1;
              if (r3 === r5) { block = 634; continue; }
              if (r3 === r4) { block = 615; continue; }
              r5 = r1[3];
              r5[2] = r0;
              r5 = r5[2];
              r7 = r5.ok;
              r5 = r1[3];
              if (r7) { block = 463; continue; }
              r7 = r5[2];
              r8 = r7.errorCode;
              r7 = "learning-disabled";
              if (r7 === r8) { block = 394; continue; }
              r7 = "device-unavailable";
              if (r7 === r8) { block = 306; continue; }
              r7 = "no-model";
              if (r7 === r8) { block = 237; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8.p.p;
              r11 = r9[3];
              r8 = r8.p;
              r9 = r8[0];
              r8 = {deviceId: null};
              r7 = r7[1];
              r8.deviceId = r7;
              r7 = "localAgentChat.tool.learning.failed";
              r10 = void 0;
              r9 = Reflect.apply(r9, r10, [r7, r8]);
              r8 = false;
              r7 = {errorCode: "study-failed"};
              r8 = Reflect.apply(r11, r10, [r8, r9, r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 237:
              handler = 844;
              r7 = r1[4];
              r8 = r7.p.p;
              r11 = r8[3];
              r7 = r7.p;
              r8 = r7[0];
              r7 = "localAgentChat.tool.learning.noModel";
              r10 = void 0;
              r9 = Reflect.apply(r8, r10, [r7]);
              r8 = false;
              r7 = {errorCode: "no-model"};
              r8 = Reflect.apply(r11, r10, [r8, r9, r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 306:
              handler = 844;
              r7 = r1[3];
              r8 = r1[4];
              r9 = r8.p.p;
              r11 = r9[3];
              r8 = r8.p;
              r9 = r8[0];
              r8 = {deviceId: null};
              r7 = r7[1];
              r8.deviceId = r7;
              r7 = "localAgentChat.tool.learning.deviceUnavailable";
              r10 = void 0;
              r9 = Reflect.apply(r9, r10, [r7, r8]);
              r8 = false;
              r7 = {errorCode: "device-unavailable"};
              r8 = Reflect.apply(r11, r10, [r8, r9, r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 394:
              handler = 844;
              r7 = r1[4];
              r8 = r7.p.p;
              r11 = r8[3];
              r7 = r7.p;
              r8 = r7[0];
              r7 = "localAgentChat.tool.learning.disabled";
              r10 = void 0;
              r9 = Reflect.apply(r8, r10, [r7]);
              r8 = false;
              r7 = {errorCode: "learning-disabled"};
              r8 = Reflect.apply(r11, r10, [r8, r9, r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 463:
              handler = 844;
              r7 = r1[4];
              r8 = r7.p.p;
              r10 = r8[3];
              r7 = r7.p;
              r8 = r7[0];
              r7 = {deviceId: null, note: null};
              r9 = r5[0];
              r7.deviceId = r9;
              r5 = r5[2];
              r9 = r5.note;
              r1[2] = r9;
              r5 = null;
              if (!(r9 == r5)) { block = 525; continue; }
              r5 = "";
              r1[2] = r5;
            case 525:
              handler = 844;
              r11 = r1[3];
              r5 = r1[2];
              r7.note = r5;
              r5 = "localAgentChat.tool.learning.studied";
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r5, r7]);
              r7 = {data: null};
              r5 = {deviceId: null, note: null};
              r12 = r11[0];
              r5.deviceId = r12;
              r11 = r11[2];
              r11 = r11.note;
              r5.note = r11;
              r7.data = r5;
              r5 = true;
              r7 = Reflect.apply(r10, r9, [r5, r8, r7]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 615:
              handler = 844;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 634:
              handler = 844;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 643:
              handler = 844;
              r5 = 1;
              if (r3 === r5) { block = 835; continue; }
              if (r3 === r4) { block = 816; continue; }
              r7 = env.p;
              r1[4] = r7;
              r12 = H.scope(null);
              r1[3] = r12;
              r9 = r1[0];
              r8 = r1[1];
              r11 = void 0;
              r12[0] = r11;
              r12[1] = r11;
              r12[2] = r11;
              r13 = r9.deviceId;
              r10 = "";
              if (!(typeof r13 === "string")) { block = 730; continue; }
              r13 = r9.deviceId;
              r9 = r13.trim;
              r10 = Reflect.apply(r9, r13, []);
            case 730:
              handler = 844;
              r12[0] = r10;
              r9 = r10;
              if (r9) { block = 757; continue; }
              r13 = r7.p;
              r14 = r13[0];
              r13 = "localAgentChat.tool.learning.unspecified";
              r9 = Reflect.apply(r14, r11, [r13]);
            case 757:
              handler = 844;
              r12[1] = r9;
              r9 = r7.p.p;
              r9 = r9[4];
              r8 = r8.signal;
              r7 = r7.p;
              r7 = r7[0];
              r7 = Reflect.apply(r9, r11, [r10, r8, r7]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 816:
              handler = 844;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 835:
              handler = 844;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 844:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 855:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 890; continue; }
              if (r3 === r4) { block = 878; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 878:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 890:
              handler = -1;
              throw r0;
            case 892:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  return make2144(void 0);
};
