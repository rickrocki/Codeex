// Metro 2932 · useGlobalPermissionDefault
module.exports = function(H) {
  // F2933
  function make2933(env) {
    return H.capture(function module2932(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useGlobalPermissionDefault = make18797(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      scope[4] = "permission";
      return void 0;
    }, env);
  }

  // F18797 · useGlobalPermissionDefault
  function make18797(env) {
    return H.capture(function useGlobalPermissionDefault(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r12 = env;
      r6 = H.scope(env);
      r7 = arg1;
      r13 = r7.api;
      r6[0] = r13;
      r10 = r7.enabled;
      r6[1] = r10;
      r11 = r7.t;
      r6[2] = r11;
      r1 = void 0;
      r6[3] = r1;
      r6[4] = r1;
      r6[5] = r1;
      r6[6] = r1;
      r6[7] = r1;
      r6[8] = r1;
      r6[9] = r1;
      r6[10] = r1;
      r7 = r12[3];
      r8 = r7.useState;
      r5 = null;
      r9 = Reflect.apply(r8, r1, [r5]);
      r15 = r9;
      r8 = H.begin(r15);
      r9 = r15;
      step = H.next(r8); if (step) { r14 = step.value; } else { r8 = r14 = void 0; };
      r9 = r8;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r14;
      }
      r6[3] = r9;
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
        r16 = r8;
        r3 = r16 === r1;
        r14 = void 0;
        r2 = r3;
        if (!(r3)) {
          r14 = r15;
          r2 = r3;
        }
      }
      r6[4] = r14;
      if (!(r2)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r2 = false;
      r8 = Reflect.apply(r8, r1, [r2]);
      r16 = r8;
      r14 = H.begin(r16);
      r8 = r16;
      step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
      r8 = r14;
      r3 = r8 === r1;
      r8 = void 0;
      if (!(r3)) {
        r8 = r15;
      }
      r6[5] = r8;
      r15 = void 0;
      if (!(r3)) {
        step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
        r17 = r14;
        r4 = r17 === r1;
        r15 = void 0;
        r3 = r4;
        if (!(r4)) {
          r15 = r16;
          r3 = r4;
        }
      }
      r6[6] = r15;
      if (!(r3)) {
        H.close(r14, false);
      }
      r14 = r7.useRef;
      r0 = 0;
      r14 = Reflect.apply(r14, r1, [r0]);
      r6[7] = r14;
      r14 = r7.useRef;
      r14 = Reflect.apply(r14, r1, [r2]);
      r6[8] = r14;
      r14 = r7.useRef;
      r14 = Reflect.apply(r14, r1, [r2]);
      r6[9] = r14;
      r15 = r7.useCallback;
      r12 = r12[2];
      r14 = r12.default;
      r12 = make29719(r6);
      r14 = Reflect.apply(r14, r1, [r12]);
      r12 = [];
      r12[0] = r13;
      r12 = Reflect.apply(r15, r1, [r14, r12]);
      r6[10] = r12;
      r15 = r7.useEffect;
      r14 = [];
      r14[0] = r10;
      r14[1] = r12;
      r10 = make29720(r6);
      r10 = Reflect.apply(r15, r1, [r10, r14]);
      r10 = r7.useCallback;
      r7 = [];
      r7[0] = r13;
      r7[1] = r8;
      r7[2] = r9;
      r7[3] = r12;
      r7[4] = r11;
      r6 = make29721(r6);
      r7 = Reflect.apply(r10, r1, [r6, r7]);
      if (!(r9)) {
        return r5;
      }
      r6 = {current: null, options: null, saving: null, onChange: null};
      r10 = r9.current;
      r6.current = r10;
      r9 = r9.options;
      r6.options = r9;
      r6.saving = r8;
      r6.onChange = r7;
      return r6;
    }, env);
  }

  // F29719
  function make29719(env) {
    return H.capture(function fn29719() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make35492(scope));
    }, env);
  }

  // F29720
  function make29720(env) {
    return H.capture(function fn29720() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r2 = r1[8];
        r3 = r2.current;
        if (!(r3)) {
          r0 = true;
          r2.current = r0;
          r1 = r1[10];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29721
  function make29721(env) {
    return H.capture(function fn29721(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = H.scope(env);
      r5 = arg1;
      r2[0] = r5;
      r4 = arg2;
      r2[1] = r4;
      r4 = r3[3];
      if (r4) {
        r6 = r3[5];
        if (!(r6)) {
          r6 = "";
          if (!(r5 === r6)) {
            r4 = r4.current;
            if (!(r5 === r4)) {
              r3 = r3[6];
              r1 = true;
              r0 = void 0;
              r3 = Reflect.apply(r3, r0, [r1]);
              r3 = env.p;
              r3 = r3[2];
              r3 = r3.default;
              r2 = make35493(r2);
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = Reflect.apply(r2, r0, []);
              return r0;
            }
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35492 · ?anon_0_
  function make35492(env) {
    return H.capture(function fn35492() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 1068; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = true;
              r14 = env.p;
              r13 = r14.p;
              r12 = void 0;
              r11 = false;
              r10 = null;
              r9 = "";
              r8 = globalThis;
              if (r17 === r7) { block = 1034; continue; }
            case 65:
              handler = 986;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 819; continue; }
              if (r5 === r17) { block = 792; continue; }
              if (r4 === r17) { block = 728; continue; }
              if (r3 === r5) { block = 719; continue; }
              if (r3 === r4) { block = 682; continue; }
              r17 = r1[1];
              r17[0] = r0;
              r18 = r17[0];
              r20 = r18.namespaces;
              r19 = r20.find;
              r18 = r17.p;
              r18 = make37946(r18);
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[1] = r18;
              r17 = r17[1];
              r18 = null;
              if (!r17) { block = 249; continue; }
              r17 = r1[1];
              r17 = r17[1];
              r17 = r17.value;
              r18 = null;
              if (!r17) { block = 249; continue; }
              r17 = r1[1];
              r17 = r17[1];
              r17 = r17.value;
              r18 = null;
              if (!(typeof r17 === "object")) { block = 249; continue; }
              r17 = r1[1];
              r20 = H.globalValue("Array");
              r19 = r20.isArray;
              r17 = r17[1];
              r17 = r17.value;
              r17 = Reflect.apply(r19, r20, [r17]);
              r18 = null;
              if (r17) { block = 249; continue; }
              r17 = r1[1];
              r17 = r17[1];
              r18 = r17.value;
            case 249:
              handler = 986;
              r17 = r1[1];
              r17[2] = r18;
              r19 = r17[2];
              r18 = r9;
              if (!r19) { block = 307; continue; }
              r19 = r1[2];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r12, [r19]);
              r19 = r19.mapPointerTarget;
              r17 = r17[2];
              r18 = Reflect.apply(r19, r12, [r17]);
            case 307:
              handler = 986;
              r17 = r1[1];
              r17[3] = r18;
              r18 = r17[1];
              if (!r18) { block = 329; continue; }
              r18 = r17[3];
              if (r18) { block = 335; continue; }
            case 329:
              handler = 986;
              r18 = [];
              block = 400; continue;
            case 335:
              handler = 986;
              r19 = r1[2];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r12, [r19]);
              r20 = r19.mapPointerChoices;
              r19 = r17[1];
              r17 = r17[3];
              r17 = Reflect.apply(r20, r12, [r19, r17]);
              r1[0] = r17;
              if (!(r17 == r10)) { block = 396; continue; }
              r17 = [];
              r1[0] = r17;
            case 396:
              handler = 986;
              r18 = r1[0];
            case 400:
              handler = 986;
              r17 = r1[1];
              r17[4] = r18;
              r19 = r17[1];
              r18 = r9;
              if (!r19) { block = 473; continue; }
              r19 = r17[3];
              r18 = r9;
              if (!r19) { block = 473; continue; }
              r19 = r1[2];
              r19 = r19.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r12, [r19]);
              r20 = r19.mapEntryKey;
              r19 = r17[1];
              r17 = r17[3];
              r18 = Reflect.apply(r20, r12, [r19, r17]);
            case 473:
              handler = 986;
              r17 = r1[1];
              r17[5] = r18;
              r17 = r17[0];
              r17 = r17.writable;
              if (!r17) { block = 601; continue; }
              r17 = r1[1];
              r18 = r17[1];
              if (!r18) { block = 601; continue; }
              r18 = r17[2];
              if (!r18) { block = 601; continue; }
              r17 = r17[4];
              r17 = r17.length;
              if (r17 === r16) { block = 601; continue; }
              r19 = r1[1];
              r17 = r19[5];
              if (r17 === r9) { block = 601; continue; }
              r17 = r1[2];
              r20 = r17[7];
              r18 = r19[1];
              r18 = r18.revision;
              r20.current = r18;
              r18 = r17[4];
              r17 = {current: null, options: null};
              r20 = r19[5];
              r17.current = r20;
              r19 = r19[4];
              r17.options = r19;
              r17 = Reflect.apply(r18, r12, [r17]);
              r1[4] = r5;
              block = 755; continue;
            case 601:
              handler = 986;
              r17 = r1[1];
              r17 = r17[0];
              r17 = r17.writable;
              if (!r17) { block = 632; continue; }
              r17 = r1[2];
              r17 = r17[8];
              r17.current = r11;
            case 632:
              handler = 986;
              r17 = r1[2];
              r17 = r17[4];
              r17 = Reflect.apply(r17, r12, [r10]);
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17[9];
              r17.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 682:
              handler = 986;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17[9];
              r17.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 719:
              handler = 986;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 728:
              handler = 986;
              r17 = r1[2];
              r1[4] = r5;
              r18 = r17[8];
              r18.current = r11;
              r17 = r17[4];
              r17 = Reflect.apply(r17, r12, [r10]);
            case 755:
              handler = 986;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17[9];
              r17.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 792:
              handler = 986;
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r18 = r18[9];
              r18.current = r11;
              throw r17;
            case 819:
              handler = 986;
              if (r3 === r5) { block = 977; continue; }
              if (r3 === r4) { block = 958; continue; }
              r1[2] = r14;
              r17 = H.scope(r13);
              r1[1] = r17;
              r17[0] = r12;
              r17[1] = r12;
              r17[2] = r12;
              r17[3] = r12;
              r17[4] = r12;
              r17[5] = r12;
              r17 = r14[9];
              r17 = r17.current;
              if (r17) { block = 939; continue; }
              r17 = r14[9];
              r17.current = r15;
              r1[4] = r4;
              r18 = r14[0];
              r17 = r18.hostSettings;
              r18 = Reflect.apply(r17, r18, []);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 939:
              handler = 986;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 958:
              handler = 986;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 977:
              handler = 986;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 986:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 1025; continue; }
              if (r5 === r17) { block = 1016; continue; }
              r1[5] = r4;
              block = 65; continue;
            case 1016:
              handler = -1;
              r1[5] = r5;
              block = 65; continue;
            case 1025:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1034:
              handler = -1;
              if (r3 === r5) { block = 1066; continue; }
              if (r3 === r4) { block = 1054; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1054:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1066:
              handler = -1;
              throw r0;
            case 1068:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35493
  function make35493(env) {
    return H.capture(function fn35493() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37947(scope));
    }, env);
  }

  // F37946
  function make37946(env) {
    return H.capture(function fn37946(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r3 = r3.ns;
        r2 = r2[4];
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F37947 · ?anon_0_
  function make37947(env) {
    return H.capture(function fn37947() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 838; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = r15.p;
              r12 = r15.p.p;
              r11 = 4;
              r10 = false;
              r9 = true;
              r8 = "presets.defaultSet";
              if (r17 === r7) { block = 804; continue; }
            case 68:
              handler = 756;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 597; continue; }
              if (r5 === r17) { block = 567; continue; }
              if (r4 === r17) { block = 495; continue; }
              if (r7 === r17) { block = 298; continue; }
              if (r3 === r5) { block = 289; continue; }
              if (r3 === r4) { block = 249; continue; }
              r17 = r1[0];
              r21 = r1[1];
              r17[0] = r0;
              r19 = r21.p;
              r20 = r19[7];
              r18 = r17[0];
              r18 = r18.revision;
              r20.current = r18;
              r18 = r19[4];
              r17 = r17.p;
              r17 = make38778(r17);
              r17 = Reflect.apply(r18, r14, [r17]);
              r17 = r21.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.showToast;
              r17 = {text: null};
              r20 = r19[2];
              r19 = {name: null};
              r21 = r21[1];
              r19.name = r21;
              r19 = Reflect.apply(r20, r14, [r8, r19]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
              r1[3] = r5;
              block = 406; continue;
            case 249:
              handler = 756;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 289:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 298:
              handler = 756;
              if (r3 === r5) { block = 486; continue; }
              if (r3 === r4) { block = 446; continue; }
              r20 = r1[0];
              r19 = r1[1];
              r21 = r19.p.p;
              r18 = r21[0];
              r17 = r21[1];
              r17 = r17[4];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.showToast;
              r17 = {text: null, tone: "warn"};
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[5];
              r21 = Reflect.apply(r22, r14, [r21]);
              r21 = r21.errMsg;
              r20 = r20[1];
              r19 = r19.p;
              r19 = r19[2];
              r19 = Reflect.apply(r21, r14, [r20, r19]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
            case 406:
              handler = 756;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 446:
              handler = 756;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 486:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 495:
              handler = 756;
              r19 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r5;
              r19[1] = r18;
              r17 = r17.p;
              r18 = r17[8];
              r18.current = r9;
              r17 = r17[10];
              r18 = Reflect.apply(r17, r14, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 567:
              handler = 756;
              r18 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18.p;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r14, [r10]);
              throw r17;
            case 597:
              handler = 756;
              if (r3 === r5) { block = 747; continue; }
              if (r3 === r4) { block = 728; continue; }
              r1[1] = r15;
              r17 = H.scope(r15);
              r1[0] = r17;
              r17[0] = r14;
              r1[3] = r4;
              r21 = r13[0];
              r20 = r21.mutateHostSetting;
              r19 = r12[4];
              r17 = {op: "set", path: null, value: null};
              r18 = ["defaultPreset"];
              r17.path = r18;
              r18 = r15[0];
              r17.value = r18;
              r18 = [];
              r18[0] = r17;
              r17 = r13[7];
              r17 = r17.current;
              r18 = Reflect.apply(r20, r21, [r19, r18, r17]);
              r1[4] = r11;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 728:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 747:
              handler = 756;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 756:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 795; continue; }
              if (r5 === r17) { block = 786; continue; }
              r1[4] = r4;
              block = 68; continue;
            case 786:
              handler = -1;
              r1[4] = r5;
              block = 68; continue;
            case 795:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 804:
              handler = -1;
              if (r3 === r5) { block = 836; continue; }
              if (r3 === r4) { block = 824; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 824:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 836:
              handler = -1;
              throw r0;
            case 838:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F38778
  function make38778(env) {
    return H.capture(function fn38778(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = r3;
      if (r0) {
        r2 = env;
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r2 = r2[0];
        H.own(r1, "current", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2933(void 0);
};
