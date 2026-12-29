// Metro 465 · PermissionsAndroidImpl
module.exports = function(H) {
  // F466
  function make466(env) {
    return H.capture(function module465(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = H.scope(env);
      r7 = metroRequire;
      r2 = exports;
      r3 = dependencies;
      r1 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r6 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r8, r9, [r2, r6, r4]);
      r0 = void 0;
      r2.default = r0;
      r4 = r3[0];
      r8 = Reflect.apply(r7, r0, [r4]);
      r6 = r8.default;
      r4 = r3[1];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r6, r8, [r4]);
      r5[0] = r4;
      r4 = r3[0];
      r8 = Reflect.apply(r7, r0, [r4]);
      r6 = r8.default;
      r4 = r3[2];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r6, r8, [r4]);
      r5[1] = r4;
      r4 = r3[0];
      r8 = Reflect.apply(r7, r0, [r4]);
      r6 = r8.default;
      r4 = r3[3];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r6, r8, [r4]);
      r4 = r3[0];
      r8 = Reflect.apply(r7, r0, [r4]);
      r6 = r8.default;
      r4 = r3[4];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = Reflect.apply(r6, r8, [r4]);
      r5[2] = r4;
      r4 = r3[0];
      r6 = Reflect.apply(r7, r0, [r4]);
      r4 = r6.default;
      r3 = r3[5];
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = Reflect.apply(r4, r6, [r3]);
      r5[3] = r3;
      r6 = H.globalValue("Object");
      r4 = r6.freeze;
      r3 = {GRANTED: "granted", DENIED: "denied", NEVER_ASK_AGAIN: "never_ask_again"};
      r3 = Reflect.apply(r4, r6, [r3]);
      r5[4] = r3;
      r6 = H.globalValue("Object");
      r4 = r6.freeze;
      r1 = {READ_CALENDAR: "android.permission.READ_CALENDAR", WRITE_CALENDAR: "android.permission.WRITE_CALENDAR", CAMERA: "android.permission.CAMERA", READ_CONTACTS: "android.permission.READ_CONTACTS", WRITE_CONTACTS: "android.permission.WRITE_CONTACTS", GET_ACCOUNTS: "android.permission.GET_ACCOUNTS", ACCESS_FINE_LOCATION: "android.permission.ACCESS_FINE_LOCATION", ACCESS_COARSE_LOCATION: "android.permission.ACCESS_COARSE_LOCATION", ACCESS_BACKGROUND_LOCATION: "android.permission.ACCESS_BACKGROUND_LOCATION", RECORD_AUDIO: "android.permission.RECORD_AUDIO", READ_PHONE_STATE: "android.permission.READ_PHONE_STATE", CALL_PHONE: "android.permission.CALL_PHONE", READ_CALL_LOG: "android.permission.READ_CALL_LOG", WRITE_CALL_LOG: "android.permission.WRITE_CALL_LOG", ADD_VOICEMAIL: "com.android.voicemail.permission.ADD_VOICEMAIL", READ_VOICEMAIL: "com.android.voicemail.permission.READ_VOICEMAIL", WRITE_VOICEMAIL: "com.android.voicemail.permission.WRITE_VOICEMAIL", USE_SIP: "android.permission.USE_SIP", PROCESS_OUTGOING_CALLS: "android.permission.PROCESS_OUTGOING_CALLS", BODY_SENSORS: "android.permission.BODY_SENSORS", BODY_SENSORS_BACKGROUND: "android.permission.BODY_SENSORS_BACKGROUND", SEND_SMS: "android.permission.SEND_SMS", RECEIVE_SMS: "android.permission.RECEIVE_SMS", READ_SMS: "android.permission.READ_SMS", RECEIVE_WAP_PUSH: "android.permission.RECEIVE_WAP_PUSH", RECEIVE_MMS: "android.permission.RECEIVE_MMS", READ_EXTERNAL_STORAGE: "android.permission.READ_EXTERNAL_STORAGE", READ_MEDIA_IMAGES: "android.permission.READ_MEDIA_IMAGES", READ_MEDIA_VIDEO: "android.permission.READ_MEDIA_VIDEO", READ_MEDIA_AUDIO: "android.permission.READ_MEDIA_AUDIO", READ_MEDIA_VISUAL_USER_SELECTED: "android.permission.READ_MEDIA_VISUAL_USER_SELECTED", WRITE_EXTERNAL_STORAGE: "android.permission.WRITE_EXTERNAL_STORAGE", BLUETOOTH_CONNECT: "android.permission.BLUETOOTH_CONNECT", BLUETOOTH_SCAN: "android.permission.BLUETOOTH_SCAN", BLUETOOTH_ADVERTISE: "android.permission.BLUETOOTH_ADVERTISE", ACCESS_MEDIA_LOCATION: "android.permission.ACCESS_MEDIA_LOCATION", ACCEPT_HANDOVER: "android.permission.ACCEPT_HANDOVER", ACTIVITY_RECOGNITION: "android.permission.ACTIVITY_RECOGNITION", ANSWER_PHONE_CALLS: "android.permission.ANSWER_PHONE_CALLS", READ_PHONE_NUMBERS: "android.permission.READ_PHONE_NUMBERS", UWB_RANGING: "android.permission.UWB_RANGING", POST_NOTIFICATIONS: "android.permission.POST_NOTIFICATIONS", NEARBY_WIFI_DEVICES: "android.permission.NEARBY_WIFI_DEVICES", ACCESS_LOCAL_NETWORK: "android.permission.ACCESS_LOCAL_NETWORK"};
      r4 = Reflect.apply(r4, r6, [r1]);
      r5[5] = r4;
      r1 = make5509(r5); r6 = r1.prototype;
      r7 = r6;
      r8 = "checkPermission";
      r6 = make5510(r5);
      H.own(r7, r8, r6, false);
      r8 = "check";
      r6 = make5511(r5);
      H.own(r7, r8, r6, false);
      r8 = "requestPermission";
      r6 = make5512(r5);
      H.own(r7, r8, r6, false);
      r8 = "request";
      r6 = make5513(r5);
      H.own(r7, r8, r6, false);
      r6 = "requestMultiple";
      r5 = make5514(r5);
      H.own(r7, r6, r5, false);
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({PERMISSIONS: null, RESULTS: null}, r1);
      r1.PERMISSIONS = r4;
      r1.RESULTS = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5509 · PermissionsAndroidImpl
  function make5509(env) {
    return H.capture(function PermissionsAndroidImpl() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({PERMISSIONS: null, RESULTS: null}, get_prototype);
      const value2 = env[5];
      value.PERMISSIONS = value2;
      const value3 = env[4];
      value.RESULTS = value3;
      return value;
    }, env);
  }

  // F5510 · checkPermission
  function make5510(env) {
    return H.capture(function checkPermission(arg1) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const value2 = env[2];
      const get_default2 = value2.default;
      get_default(get_default2, "PermissionsAndroid is not installed correctly.");
      const get_default3 = value2.default;
      const get_checkPermission = get_default3.checkPermission;
      return Reflect.apply(get_checkPermission, get_default3, [arg1]);
    }, env);
  }

  // F5511 · check
  function make5511(env) {
    return H.capture(function check(arg1) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const value2 = env[2];
      const get_default2 = value2.default;
      get_default(get_default2, "PermissionsAndroid is not installed correctly.");
      const get_default3 = value2.default;
      const get_checkPermission = get_default3.checkPermission;
      return Reflect.apply(get_checkPermission, get_default3, [arg1]);
    }, env);
  }

  // F5512 · requestPermission
  function make5512(env) {
    return H.capture(function requestPermission(arg1, arg2) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = this;
      const value = env[0];
      const get_default = value.default;
      const value2 = make19927(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F5513 · request
  function make5513(env) {
    return H.capture(function request(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[0];
      const get_default = value.default;
      const value2 = make19928(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F5514 · requestMultiple
  function make5514(env) {
    return H.capture(function requestMultiple(arg1) {
      "use strict";
      const value = env[3];
      const get_default = value.default;
      const value2 = env[2];
      const get_default2 = value2.default;
      get_default(get_default2, "PermissionsAndroid is not installed correctly.");
      const get_default3 = value2.default;
      const get_requestMultiplePermissions = get_default3.requestMultiplePermissions;
      return Reflect.apply(get_requestMultiplePermissions, get_default3, [arg1]);
    }, env);
  }

  // F19927
  function make19927(env) {
    return H.capture(function fn19927() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make30583(scope));
    }, env);
  }

  // F19928
  function make19928(env) {
    return H.capture(function fn19928() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make30584(scope));
    }, env);
  }

  // F30583 · ?anon_0_
  function make30583(env) {
    return H.capture(function fn30583() {
      "use strict";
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
              if (r0 === r4) { block = 310; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 273; continue; }
              handler = 262;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 150; continue; }
              r5 = 1;
              if (r3 === r5) { block = 141; continue; }
              if (r3 === r4) { block = 122; continue; }
              r7 = r1[0];
              r5 = r1[1];
              r7[0] = r0;
              r7 = r7[0];
              r5 = r5[2];
              r5 = r5.RESULTS;
              r5 = r5.GRANTED;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = r7 === r5;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 122:
              handler = 262;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 141:
              handler = 262;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 150:
              handler = 262;
              r5 = 1;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r10 = r7[2];
              r9 = r10.request;
              r8 = r7[0];
              r7 = r7[1];
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 234:
              handler = 262;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 253:
              handler = 262;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 262:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 273:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 308; continue; }
              if (r3 === r4) { block = 296; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 296:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 308:
              handler = -1;
              throw r0;
            case 310:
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

  // F30584 · ?anon_0_
  function make30584(env) {
    return H.capture(function fn30584() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 456; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 419; continue; }
              handler = 408;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 194; continue; }
              r5 = 1;
              if (r3 === r5) { block = 185; continue; }
              if (r3 === r4) { block = 166; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              if (!r5) { block = 276; continue; }
              r5 = r1[1];
              r5 = r5.p;
              r5 = r5[1];
              r5 = r5.default;
              if (!r5) { block = 276; continue; }
              r5 = r1[0];
              r7 = globalThis;
              r8 = H.globalValue("Promise");
              r7 = void 0;
              r5 = r5.p;
              r14 = make35938(r5);
              r15 = r7;
              r5 = Reflect.construct(r8, [r14]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 166:
              handler = 408;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 185:
              handler = 408;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 194:
              handler = 408;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 380; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(r7);
              r1[0] = r8;
              r12 = void 0;
              r8[0] = r12;
              r8 = r7.p;
              r9 = r8[3];
              r11 = r9.default;
              r9 = r8[2];
              r10 = r9.default;
              r9 = "PermissionsAndroid is not installed correctly.";
              r9 = Reflect.apply(r11, r12, [r10, r9]);
              r9 = r7[1];
              if (r9) { block = 327; continue; }
            case 276:
              handler = 408;
              r9 = r1[1];
              r10 = r9.p;
              r10 = r10[2];
              r11 = r10.default;
              r10 = r11.requestPermission;
              r9 = r9[0];
              r10 = Reflect.apply(r10, r11, [r9]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r10;
              return r9;
            case 327:
              handler = 408;
              r8 = r8[2];
              r9 = r8.default;
              r8 = r9.shouldShowRequestPermissionRationale;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 380:
              handler = 408;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 399:
              handler = 408;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 408:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 419:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 454; continue; }
              if (r3 === r4) { block = 442; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 442:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 454:
              handler = -1;
              throw r0;
            case 456:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F35938
  function make35938(env) {
    return H.capture(function fn35938(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = {};
      const value2 = env[1];
      H.spread(value, value2);
      const get_p = env.p;
      const value3 = get_p[1];
      const get_default = value3.default;
      const get_showAlert = get_default.showAlert;
      const value4 = make38057(scope);
      const value5 = make38056(scope);
      Reflect.apply(get_showAlert, get_default, [value, value5, value4]);
      return void 0;
    }, env);
  }

  // F38056
  function make38056(env) {
    return H.capture(function fn38056() {
      "use strict";
      const value = env[1];
      const global_Error = H.globalValue("Error");
      const value2 = Reflect.construct(global_Error, ["Error showing rationale"]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      return value(value3);
    }, env);
  }

  // F38057
  function make38057(env) {
    return H.capture(function fn38057() {
      "use strict";
      const value = env[0];
      const value2 = env.p.p;
      const value3 = value2[2];
      const get_default = value3.default;
      const get_requestPermission = get_default.requestPermission;
      const get_p = env.p;
      const value4 = get_p[0];
      const value5 = Reflect.apply(get_requestPermission, get_default, [value4]);
      return value(value5);
    }, env);
  }

  return make466(void 0);
};
