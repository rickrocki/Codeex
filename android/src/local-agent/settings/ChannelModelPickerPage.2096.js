// Metro 2096 · ChannelModelPickerPage
module.exports = function(H) {
  // F2097
  function make2097(env) {
    return H.capture(function module2096(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14677(scope);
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
      const value11 = dependencies[5];
      const imported7 = metroRequire(value11);
      scope[5] = imported7;
      return void 0;
    }, env);
  }

  // F14677 · ChannelModelPickerPage
  function make14677(env) {
    return H.capture(function ChannelModelPickerPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      r4 = env;
      r9 = H.scope(env);
      r6 = arg1;
      r21 = r6.baseUrl;
      r9[0] = r21;
      r20 = r6.apiKey;
      r9[1] = r20;
      r19 = r6.sessionId;
      r9[2] = r19;
      r18 = r6.protocol;
      r9[3] = r18;
      r12 = r6.providerId;
      r9[4] = r12;
      r8 = r6.providerName;
      r9[5] = r8;
      r10 = r6.selected;
      r9[6] = r10;
      r5 = r6.onChange;
      r9[7] = r5;
      r7 = r6.onBack;
      r1 = void 0;
      r9[8] = r1;
      r9[9] = r1;
      r9[10] = r1;
      r9[11] = r1;
      r9[12] = r1;
      r9[13] = r1;
      r9[14] = r1;
      r9[15] = r1;
      r9[16] = r1;
      r6 = r4[3];
      r13 = r6.useState;
      r11 = [];
      r13 = Reflect.apply(r13, r1, [r11]);
      r14 = r13;
      r11 = H.begin(r14);
      r13 = r14;
      step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
      r15 = r11;
      r0 = r15 === r1;
      r16 = void 0;
      if (!(r0)) {
        r16 = r13;
      }
      r9[8] = r16;
      r13 = void 0;
      if (!(r0)) {
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r15 = r11;
        r2 = r15 === r1;
        r13 = void 0;
        r0 = r2;
        if (!(r2)) {
          r13 = r14;
          r0 = r2;
        }
      }
      r9[9] = r13;
      if (!(r0)) {
        H.close(r11, false);
      }
      r11 = r6.useState;
      r13 = Reflect.apply(r11, r1, [r10]);
      r14 = r13;
      r11 = H.begin(r14);
      r13 = r14;
      step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
      r15 = r11;
      r0 = r15 === r1;
      r15 = void 0;
      if (!(r0)) {
        r15 = r13;
      }
      r9[10] = r15;
      r13 = void 0;
      if (!(r0)) {
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r17 = r11;
        r2 = r17 === r1;
        r13 = void 0;
        r0 = r2;
        if (!(r2)) {
          r13 = r14;
          r0 = r2;
        }
      }
      r9[11] = r13;
      if (!(r0)) {
        H.close(r11, false);
      }
      r13 = r6.useEffect;
      r11 = [];
      r11[0] = r10;
      r10 = make25415(r9);
      r10 = Reflect.apply(r13, r1, [r10, r11]);
      r10 = r6.useState;
      r0 = true;
      r11 = Reflect.apply(r10, r1, [r0]);
      r13 = r11;
      r10 = H.begin(r13);
      r11 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r14 = r10;
      r0 = r14 === r1;
      r14 = void 0;
      if (!(r0)) {
        r14 = r11;
      }
      r11 = void 0;
      if (!(r0)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r17 = r10;
        r2 = r17 === r1;
        r11 = void 0;
        r0 = r2;
        if (!(r2)) {
          r11 = r13;
          r0 = r2;
        }
      }
      r9[12] = r11;
      if (!(r0)) {
        H.close(r10, false);
      }
      r10 = r6.useState;
      r0 = null;
      r11 = Reflect.apply(r10, r1, [r0]);
      r17 = r11;
      r10 = H.begin(r17);
      r11 = r17;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r13 = r10;
      r2 = r13 === r1;
      r13 = void 0;
      if (!(r2)) {
        r13 = r11;
      }
      r11 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
        r22 = r10;
        r3 = r22 === r1;
        r11 = void 0;
        r2 = r3;
        if (!(r3)) {
          r11 = r17;
          r2 = r3;
        }
      }
      r9[13] = r11;
      if (!(r2)) {
        H.close(r10, false);
      }
      r11 = r6.default;
      r10 = r11.useRef;
      r10 = Reflect.apply(r10, r11, [r0]);
      r9[14] = r10;
      r17 = r6.useCallback;
      r10 = r4[2];
      r11 = r10.default;
      r10 = make25416(r9);
      r11 = Reflect.apply(r11, r1, [r10]);
      r10 = [];
      r10[0] = r21;
      r10[1] = r20;
      r10[2] = r19;
      r10[3] = r18;
      r10 = Reflect.apply(r17, r1, [r11, r10]);
      r9[15] = r10;
      r17 = r6.useEffect;
      r11 = [];
      r11[0] = r10;
      r10 = make25417(r9);
      r10 = Reflect.apply(r17, r1, [r10, r11]);
      r11 = r6.useMemo;
      r10 = [];
      r10[0] = r16;
      r10[1] = r15;
      r10[2] = r12;
      r10[3] = r8;
      r8 = make25418(r9);
      r11 = Reflect.apply(r11, r1, [r8, r10]);
      r9[16] = r11;
      r17 = r6.useCallback;
      r10 = [];
      r10[0] = r11;
      r8 = make25419(r9);
      r10 = Reflect.apply(r17, r1, [r8, r10]);
      r8 = r6.useCallback;
      r6 = [];
      r6[0] = r5;
      r5 = make25420(r9);
      r8 = Reflect.apply(r8, r1, [r5, r6]);
      r5 = r4[5];
      r6 = r5.jsx;
      r4 = r4[4];
      r5 = r4.default;
      r4 = {models: null, selected: null, loading: null, error: null, providerId: null, vendors: null, vendorOf: null, onRefresh: null, onChange: null, onClose: null};
      r4.models = r16;
      r4.selected = r15;
      r4.loading = r14;
      r4.error = r13;
      if (!(!(r12 == r0))) {
        r12 = "";
      }
      r4.providerId = r12;
      r11 = r11.vendors;
      r4.vendors = r11;
      r4.vendorOf = r10;
      r9 = make25421(r9);
      r4.onRefresh = r9;
      r4.onChange = r8;
      r4.onClose = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F25415
  function make25415(env) {
    return H.capture(function fn25415() {
      const value = env[11];
      const value2 = env[6];
      value(value2);
      return void 0;
    }, env);
  }

  // F25416
  function make25416(env) {
    return H.capture(function fn25416() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make33157(scope));
    }, env);
  }

  // F25417
  function make25417(env) {
    return H.capture(function fn25417() {
      const value = env[15];
      value();
      return make33158(env);
    }, env);
  }

  // F25418
  function make25418(env) {
    return H.capture(function fn25418() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = env;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r2 = {};
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r19 = r1;
              r0 = Reflect.construct(r0, []);
              r1 = H.isObject(r0) ? r0 : r1;
              r17 = r9[8];
              r0 = [];
              r16 = 0;
              r18 = r0;
              r16 = H.append(r18, r17, r16);
              r17 = r9[10];
              r18 = r0;
              r3 = H.append(r18, r17, r16);
              r4 = r0;
              r3 = H.begin(r4);
              r0 = env.p;
            case 73:
              handler = -1;
              r10 = r4;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r10 = r3;
              if (r10 === r5) { block = 272; continue; }
              handler = 265;
              r8 = r11;
              r10 = r1.has;
              r10 = Reflect.apply(r10, r1, [r11]);
              if (r10) { block = 260; continue; }
              r12 = r0[0];
              r10 = r0[1];
              r11 = r10[7];
              r11 = Reflect.apply(r12, r5, [r11]);
              r13 = r11.identifyVendor;
              r11 = {modelName: null, model: null, providerName: null, provider: null};
              r14 = r10[8];
              r14 = Reflect.apply(r12, r5, [r14]);
              r15 = r14.stripModelGroup;
              r14 = r8;
              r15 = Reflect.apply(r15, r5, [r14]);
              r11.modelName = r15;
              r11.model = r14;
              r14 = r9[5];
              r11.providerName = r14;
              r14 = r9[4];
              r11.provider = r14;
              r11 = Reflect.apply(r13, r5, [r11]);
              r7 = r11;
              if (r11) { block = 202; continue; }
              block = 73; continue;
            case 202:
              handler = 265;
              r14 = r1.set;
              r13 = r8;
              r11 = r7;
              r13 = Reflect.apply(r14, r1, [r13, r11]);
              r10 = r10[7];
              r10 = Reflect.apply(r12, r5, [r10]);
              r10 = r10.vendorLogoOf;
              r10 = Reflect.apply(r10, r5, [r11]);
              r6 = r10;
              if (!r10) { block = 255; continue; }
              r11 = r7;
              r10 = r6;
              r2[r11] = r10;
            case 255:
              handler = 265;
              block = 73; continue;
            case 260:
              handler = 265;
              block = 73; continue;
            case 265:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 272:
              handler = -1;
              r0 = {vendors: null, byModel: null};
              r0.vendors = r2;
              r0.byModel = r1;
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

  // F25419
  function make25419(env) {
    return H.capture(function fn25419(arg1) {
      const value = env[16];
      const get_byModel = value.byModel;
      const get_get = get_byModel.get;
      return Reflect.apply(get_get, get_byModel, [arg1]);
    }, env);
  }

  // F25420
  function make25420(env) {
    return H.capture(function fn25420(arg1) {
      const value = env[11];
      value(arg1);
      const value2 = env[7];
      value2(arg1);
      return void 0;
    }, env);
  }

  // F25421 · onRefresh
  function make25421(env) {
    return H.capture(function onRefresh() {
      const value = env[15];
      value();
      return void 0;
    }, env);
  }

  // F33157 · ?anon_0_
  function make33157(env) {
    return H.capture(function fn33157() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 865; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = globalThis;
              r12 = true;
              r11 = void 0;
              r10 = null;
              r9 = env.p;
              r8 = false;
              if (r15 === r7) { block = 831; continue; }
            case 57:
              handler = 796;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 542; continue; }
              if (r5 === r15) { block = 481; continue; }
              if (r3 === r5) { block = 472; continue; }
              if (r3 === r4) { block = 401; continue; }
              r15 = r1[0];
              r16 = r1[1];
              r15[1] = r0;
              r16 = r16[14];
              r16 = r16.current;
              r15 = r15[0];
              if (!(r16 === r15)) { block = 330; continue; }
              r15 = r1[0];
              r15 = r15[1];
              r17 = r15.ok;
              r15 = r1[0];
              r16 = r1[1];
              if (r17) { block = 241; continue; }
              r18 = r16[13];
              r17 = r15[1];
              r17 = r17.reason;
              r17 = Reflect.apply(r18, r11, [r17]);
              r1[3] = r14;
              r17 = r1[0];
              r18 = r1[1];
              r18 = r18[14];
              r18 = r18.current;
              r17 = r17[0];
              if (!(r18 === r17)) { block = 222; continue; }
              r17 = r1[1];
              r18 = r17[14];
              r18.current = r10;
              r17 = r17[12];
              r17 = Reflect.apply(r17, r11, [r8]);
            case 222:
              handler = 796;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 241:
              handler = 796;
              r16 = r16[9];
              r15 = r15[1];
              r15 = r15.value;
              r15 = Reflect.apply(r16, r11, [r15]);
              r1[3] = r14;
              r15 = r1[0];
              r16 = r1[1];
              r16 = r16[14];
              r16 = r16.current;
              r15 = r15[0];
              if (!(r16 === r15)) { block = 311; continue; }
              r15 = r1[1];
              r16 = r15[14];
              r16.current = r10;
              r15 = r15[12];
              r15 = Reflect.apply(r15, r11, [r8]);
            case 311:
              handler = 796;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 330:
              handler = 796;
              r1[3] = r14;
              r15 = r1[0];
              r16 = r1[1];
              r16 = r16[14];
              r16 = r16.current;
              r15 = r15[0];
              if (!(r16 === r15)) { block = 382; continue; }
              r15 = r1[1];
              r16 = r15[14];
              r16.current = r10;
              r15 = r15[12];
              r15 = Reflect.apply(r15, r11, [r8]);
            case 382:
              handler = 796;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 401:
              handler = 796;
              r1[3] = r14;
              r15 = r1[0];
              r16 = r1[1];
              r16 = r16[14];
              r16 = r16.current;
              r15 = r15[0];
              if (!(r16 === r15)) { block = 453; continue; }
              r15 = r1[1];
              r16 = r15[14];
              r16.current = r10;
              r15 = r15[12];
              r15 = Reflect.apply(r15, r11, [r8]);
            case 453:
              handler = 796;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 472:
              handler = 796;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 481:
              handler = 796;
              r16 = r1[0];
              r17 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r17 = r17[14];
              r17 = r17.current;
              r16 = r16[0];
              if (!(r17 === r16)) { block = 540; continue; }
              r16 = r1[1];
              r17 = r16[14];
              r17.current = r10;
              r16 = r16[12];
              r16 = Reflect.apply(r16, r11, [r8]);
            case 540:
              handler = 796;
              throw r15;
            case 542:
              handler = 796;
              if (r3 === r5) { block = 787; continue; }
              if (r3 === r4) { block = 768; continue; }
              r1[1] = r9;
              r15 = H.scope(null);
              r1[0] = r15;
              r15[0] = r11;
              r15[1] = r11;
              r16 = r9[14];
              r17 = r16.current;
              if (r17 == r10) { block = 601; continue; }
              r16 = r17.abort;
              r16 = Reflect.apply(r16, r17, []);
            case 601:
              handler = 796;
              r16 = H.globalValue("AbortController");
              r17 = void 0;
              r20 = r17;
              r16 = Reflect.construct(r16, []);
              r17 = H.isObject(r16) ? r16 : r17;
              r15[0] = r17;
              r15 = r9[14];
              r15.current = r17;
              r15 = r9[12];
              r15 = Reflect.apply(r15, r11, [r12]);
              r15 = r9[13];
              r15 = Reflect.apply(r15, r11, [r10]);
              r1[3] = r5;
              r15 = r9.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[6];
              r15 = Reflect.apply(r16, r11, [r15]);
              r16 = r15.discoverLocalChannelModels;
              r15 = {baseUrl: null, apiKey: null, sessionId: null, protocol: null, signal: null};
              r18 = r9[0];
              r15.baseUrl = r18;
              r18 = r9[1];
              r15.apiKey = r18;
              r18 = r9[2];
              r15.sessionId = r18;
              r18 = r9[3];
              r15.protocol = r18;
              r17 = r17.signal;
              r15.signal = r17;
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 768:
              handler = 796;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 787:
              handler = 796;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 796:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 822; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 822:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 831:
              handler = -1;
              if (r3 === r5) { block = 863; continue; }
              if (r3 === r4) { block = 851; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 851:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 863:
              handler = -1;
              throw r0;
            case 865:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F33158
  function make33158(env) {
    return H.capture(function fn33158() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[14];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.abort;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2097(void 0);
};
