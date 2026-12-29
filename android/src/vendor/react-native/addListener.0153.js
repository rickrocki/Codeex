// Metro 153 · addListener
module.exports = function(H) {
  // F154
  function make154(env) {
    return H.capture(function module153(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = global;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[1] = value9;
      const value10 = dependencies[0];
      const imported7 = metroRequire(value10);
      const get_default4 = imported7.default;
      const value11 = dependencies[4];
      const imported8 = metroRequire(value11);
      const value12 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[2] = value12;
      scope[3] = 1;
      const get_default5 = value4.default;
      const value13 = Reflect.construct(get_default5, [null]);
      const value14 = H.isObject(value13) ? value13 : void 0;
      scope[4] = value14;
      const value15 = {addListener: null, sendRequest: null, abortRequest: null, clearCookies: null};
      value15.addListener = make4262(scope);
      value15.sendRequest = make4263(scope);
      value15.abortRequest = make4264(scope);
      value15.clearCookies = make4265(scope);
      exports.default = value15;
      return void 0;
    }, env);
  }

  // F4262 · addListener
  function make4262(env) {
    return H.capture(function addListener(arg1, arg2, arg3) {
      const value = env[4];
      const get_addListener = value.addListener;
      return Reflect.apply(get_addListener, value, [arg1, arg2, arg3]);
    }, env);
  }

  // F4263 · sendRequest
  function make4263(env) {
    return H.capture(function sendRequest(arg1, arg2, arg3, arg4, arg5, arg6, arg7, arg8, arg9, arg10) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r6 = r5[1];
            r7 = r6.default;
            r2 = void 0;
            r6 = arg5;
            r7 = Reflect.apply(r7, r2, [r6]);
            r3 = null;
            r4 = r7 == r3;
            r9 = void 0;
            if (r4) { block = 39; continue; }
            r9 = r7.formData;
          case 39:
            r19 = r7;
            if (r9 == r3) { block = 82; continue; }
            r6 = {};
            r28 = r6;
            r27 = r7;
            r7 = H.spread(r28, r27);
            r8 = r9.map;
            r7 = make19462(r2);
            r7 = Reflect.apply(r8, r9, [r7]);
            H.own(r6, "formData", r7);
            r19 = r6;
          case 82:
            r6 = r5[3];
            r6 = H.numeric(r6);
            r7 = H.inc(r6);
            r5[3] = r7;
            r7 = r5[0];
            r8 = r7.__NETWORK_REPORTER__;
            r3 = r8 == r3;
            r17 = void 0;
            if (r3) { block = 125; continue; }
            r7 = r8.createDevToolsRequestId;
            r17 = Reflect.apply(r7, r8, []);
          case 125:
            r9 = arg4;
            r5 = r5[2];
            r16 = r5.default;
            r15 = r16.sendRequest;
            r14 = [];
            r7 = r9;
            r8 = H.keys(r7); r0 = 0; r1 = r8 && r8.length;
            if (r8 === void 0) { block = 198; continue; }
          case 158:
            r5 = r8[r0++];
            if (r5 === void 0) { block = 198; continue; }
            r12 = r5;
            r11 = r14.push;
            r10 = [];
            r10[0] = r12;
            r12 = r9[r12];
            r10[1] = r12;
            r10 = Reflect.apply(r11, r14, [r10]);
            block = 158; continue;
          case 198:
            r13 = arg1;
            r18 = arg2;
            r12 = arg3;
            r23 = arg6;
            r22 = arg7;
            r21 = arg8;
            r5 = arg9;
            r20 = arg10;
            r7 = {};
            r28 = r7;
            r27 = r19;
            r19 = H.spread(r28, r27);
            H.own(r7, "trackingName", r18);
            H.own(r7, "devToolsRequestId", r17);
            r29 = r16;
            r28 = r13;
            r27 = r12;
            r26 = r6;
            r25 = r14;
            r24 = r7;
            r7 = Reflect.apply(r15, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20]);
            r5 = Reflect.apply(r5, r2, [r6]);
            return r2;
        }
      }
    }, env);
  }

  // F4264 · abortRequest
  function make4264(env) {
    return H.capture(function abortRequest(arg1) {
      const value = env[2];
      const get_default = value.default;
      const get_abortRequest = get_default.abortRequest;
      Reflect.apply(get_abortRequest, get_default, [arg1]);
      return void 0;
    }, env);
  }

  // F4265 · clearCookies
  function make4265(env) {
    return H.capture(function clearCookies(arg1) {
      const value = env[2];
      const get_default = value.default;
      const get_clearCookies = get_default.clearCookies;
      Reflect.apply(get_clearCookies, get_default, [arg1]);
      return void 0;
    }, env);
  }

  // F19462
  function make19462(env) {
    return H.capture(function fn19462(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = {};
            r12 = r2;
            r11 = r3;
            r4 = H.spread(r12, r11);
            r7 = r3.headers;
            r3 = [];
            r5 = r7;
            r6 = H.keys(r5); r0 = 0; r1 = r6 && r6.length;
            if (r6 === void 0) { block = 75; continue; }
          case 35:
            r4 = r6[r0++];
            if (r4 === void 0) { block = 75; continue; }
            r10 = r4;
            r9 = r3.push;
            r8 = [];
            r8[0] = r10;
            r10 = r7[r10];
            r8[1] = r10;
            r8 = Reflect.apply(r9, r3, [r8]);
            block = 35; continue;
          case 75:
            H.own(r2, "headers", r3);
            return r2;
        }
      }
    }, env);
  }

  return make154(void 0);
};
