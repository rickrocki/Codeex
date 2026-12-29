// Metro 2842 · VoiceInputButton
module.exports = function(H) {
  // F2843
  function make2843(env) {
    return H.capture(function module2842(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[21] = make18492(void 0);
      scope[22] = make18493(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18494(scope);
      exports.takeVoiceMessageTake = make18491(scope);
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
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[2];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = null;
      scope[9] = 20;
      scope[10] = 76;
      scope[11] = 420;
      scope[12] = 220;
      scope[13] = 12000;
      const get_2 = 0.2;
      scope[14] = get_2;
      scope[15] = 1200;
      scope[16] = 60000;
      const get_26 = 0.26;
      scope[17] = get_26;
      const get_55 = 0.55;
      scope[18] = get_55;
      const get_14 = 0.14;
      scope[19] = get_14;
      const get_06 = 0.06;
      scope[20] = get_06;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {wrap: null, button: null, glowLayer: null, disc: null, discBody: null, iconStack: null, iconOverlay: null, disabled: null, waiting: null, waitingBubble: null, waitingText: null};
      const value17 = {alignItems: "center", justifyContent: "center", marginRight: 4};
      value16.wrap = value17;
      const value18 = {width: 34, height: 34, borderRadius: 17, transform: null, alignItems: "center", justifyContent: "center"};
      const value19 = [];
      const value20 = {translateY: -2};
      value19[0] = value20;
      value18.transform = value19;
      value16.button = value18;
      const value21 = {position: "absolute", width: 76, height: 76, left: -21, top: -21, transform: null, alignItems: "center", justifyContent: "center"};
      const value22 = [];
      const value23 = {translateY: -2};
      value22[0] = value23;
      value21.transform = value22;
      value16.glowLayer = value21;
      const value24 = {position: "absolute", width: 34, height: 34, borderRadius: 17};
      value16.disc = value24;
      const value25 = {flex: 1, borderRadius: 17};
      value16.discBody = value25;
      const value26 = {width: 20, height: 20, alignItems: "center", justifyContent: "center"};
      value16.iconStack = value26;
      const value27 = {position: "absolute", width: 20, height: 20, alignItems: "center", justifyContent: "center"};
      value16.iconOverlay = value27;
      const value28 = {opacity: 0.4};
      value16.disabled = value28;
      const value29 = {position: "absolute", bottom: 38, left: -44, right: -44, alignItems: "center"};
      value16.waiting = value29;
      const value30 = {paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, opacity: 0.95};
      value16.waitingBubble = value30;
      const value31 = {fontSize: 11, lineHeight: 15};
      value16.waitingText = value31;
      const value32 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[23] = value32;
      return void 0;
    }, env);
  }

  // F18491 · takeVoiceMessageTake
  function make18491(env) {
    return H.capture(function takeVoiceMessageTake() {
      const value = env[8];
      env[8] = null;
      return value;
    }, env);
  }

  // F18492 · appendTranscript
  function make18492(env) {
    return H.capture(function appendTranscript(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = arg2;
            if (!r5) { block = 12; continue; }
            if (r4) { block = 18; continue; }
          case 12:
            r0 = r5 + r4;
            return r0;
          case 18:
            r1 = new RegExp("[A-Za-z0-9]$", "");
            r0 = r1.test;
            r0 = Reflect.apply(r0, r1, [r5]);
            if (!r0) { block = 72; continue; }
            r1 = new RegExp("^[A-Za-z0-9]", "");
            r0 = r1.test;
            r0 = Reflect.apply(r0, r1, [r4]);
            if (r0) { block = 78; continue; }
          case 72:
            r0 = r5 + r4;
            block = 106; continue;
          case 78:
            r1 = globalThis;
            r1 = H.globalValue("HermesInternal");
            r3 = r1.concat;
            r2 = " ";
            r1 = "";
            r0 = Reflect.apply(r3, r1, [r5, r2, r4]);
          case 106:
            return r0;
        }
      }
    }, env);
  }

  // F18493 · errorText
  function make18493(env) {
    return H.capture(function errorText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r1 = globalThis;
            r1 = H.globalValue("Error");
            r0 = r4 instanceof r1;
            if (!r0) { block = 29; continue; }
            r1 = r4.message;
            if (r1) { block = 42; continue; }
          case 29:
            r1 = "misc.voice.notStarted";
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r1]);
            block = 76; continue;
          case 42:
            r2 = env;
            r5 = r2[0];
            r2 = r2[1];
            r2 = r2[8];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.errMsg;
            r1 = Reflect.apply(r2, r0, [r4, r3]);
          case 76:
            return r1;
        }
      }
    }, env);
  }

  // F18494 · VoiceInputButton
  function make18494(env) {
    return H.capture(function VoiceInputButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56;
      r0 = null;
      return r0;
    }, env);
  }

  // F29301
  function make29301(env) {
    return H.capture(function fn29301() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[10];
      r2 = r3.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r1[6];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29302
  function make29302(env) {
    return H.capture(function fn29302() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[32];
            if (r2) { block = 14; continue; }
            r0 = void 0;
            return r0;
          case 14:
            r2 = r1[29];
            r2 = r2.checked;
            if (!r2) { block = 34; continue; }
            r1 = r1[31];
            if (r1) { block = 83; continue; }
          case 34:
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[14];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.ensureVoiceCapabilities;
            r3 = Reflect.apply(r1, r0, []);
            r2 = r3.catch;
            r1 = make35221(r0);
            r1 = Reflect.apply(r2, r3, [r1]);
            return r0;
          case 83:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F29303
  function make29303(env) {
    return H.capture(function fn29303() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[6];
      if (r4) {
        r4 = r3[8];
        if (!(r4)) {
          r5 = r3[30];
          r4 = "transcribe";
          if (!(!(r5 === r4))) {
            r4 = H.scope(env);
            r5 = globalThis;
            r6 = H.globalValue("setInterval");
            r0 = 300;
            r1 = void 0;
            r5 = make35222(r3);
            r5 = Reflect.apply(r6, r1, [r5, r0]);
            r4[0] = r5;
            r4 = make35223(r4);
            return r4;
          }
        }
      }
      r3 = r3[23];
      r2 = false;
      r1 = void 0;
      r3 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F29304
  function make29304(env) {
    return H.capture(function fn29304(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = env;
      r4 = r5[12];
      r7 = r4.current;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r7.stop;
        r6 = Reflect.apply(r6, r7, []);
      }
      r11 = arg1;
      r9 = env.p;
      r10 = r9[4];
      r8 = r10.Animated;
      r7 = r8.timing;
      r6 = r5[11];
      r5 = {toValue: null, duration: null, easing: null, useNativeDriver: true};
      r5.toValue = r11;
      r0 = 1;
      r2 = r11 === r0;
      if (!(r2)) {
        r1 = r9[12];
      } else {
        r1 = r9[11];
      }
      r5.duration = r1;
      r12 = r10.Easing;
      if (!(r2)) {
        r11 = r12.in;
        r9 = r10.Easing;
        r9 = r9.cubic;
        r9 = Reflect.apply(r11, r12, [r9]);
      } else {
        r11 = r12.out;
        r10 = r10.Easing;
        r10 = r10.cubic;
        r9 = Reflect.apply(r11, r12, [r10]);
      }
      r5.easing = r9;
      r5 = Reflect.apply(r7, r8, [r6, r5]);
      r4.current = r5;
      r5 = r4.current;
      r4 = r5.start;
      r4 = Reflect.apply(r4, r5, []);
      r2 = void 0;
      return r2;
    }, env);
  }

  // F29305
  function make29305(env) {
    return H.capture(function fn29305(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r8 = arg1;
      r2 = env.p;
      r1 = r2[14];
      if (!(!(r8 > r1))) {
        r5 = r3[25];
        r4 = globalThis;
        r6 = H.globalValue("Date");
        r4 = r6.now;
        r4 = Reflect.apply(r4, r6, []);
        r5.current = r4;
      }
      r4 = r3[14];
      r5 = r4.current;
      if (!(r8 > r5)) {
        r5 = r4.current;
        r6 = r4.current;
        r6 = r8 - r6;
        r1 = r2[19];
        r0 = r6 * r1;
        r7 = r5 + r0;
      } else {
        r5 = r4.current;
        r6 = r4.current;
        r6 = r8 - r6;
        r1 = r2[18];
        r0 = r6 * r1;
        r7 = r5 + r0;
      }
      r4.current = r7;
      r4 = r3[13];
      r3 = r4.setValue;
      r1 = r2[20];
      r2 = 0;
      if (!(r7 < r1)) {
        r5 = globalThis;
        r6 = H.globalValue("Math");
        r5 = r6.min;
        r0 = 1;
        r2 = Reflect.apply(r5, r6, [r0, r7]);
      }
      r2 = Reflect.apply(r3, r4, [r2]);
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29306
  function make29306(env) {
    return H.capture(function fn29306() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[18];
      r5 = r4.current;
      r1 = null;
      if (!(r5 == r1)) {
        r5 = Reflect.apply(r5, r4, []);
      }
      r4.current = r1;
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[15];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r4 = r4.setVoiceActive;
      r2 = false;
      r4 = Reflect.apply(r4, r1, [r2]);
      r4 = r3[14];
      r0 = 0;
      r4.current = r0;
      r5 = r3[13];
      r4 = r5.setValue;
      r4 = Reflect.apply(r4, r5, [r0]);
      r4 = r3[33];
      r4 = Reflect.apply(r4, r1, [r0]);
      r4 = r3[7];
      r4 = Reflect.apply(r4, r1, [r2]);
      r3 = r3[9];
      r3 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F29307
  function make29307(env) {
    return H.capture(function fn29307() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make35224(scope));
    }, env);
  }

  // F29308
  function make29308(env) {
    return H.capture(function fn29308() {
      return make35225(env);
    }, env);
  }

  // F29309
  function make29309(env) {
    return H.capture(function fn29309() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make35226(scope));
    }, env);
  }

  // F29310
  function make29310(env) {
    return H.capture(function fn29310() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make35227(scope));
    }, env);
  }

  // F29311
  function make29311(env) {
    return H.capture(function fn29311() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[6];
      if (r2) {
        r2 = r3[8];
        if (!(r2)) {
          r4 = r3[30];
          r2 = "transcribe";
          if (!(!(r4 === r2))) {
            r2 = H.scope(env);
            r4 = r3[26];
            r1 = false;
            r4.current = r1;
            r4 = globalThis;
            r4 = H.globalValue("setInterval");
            r0 = 1000;
            r1 = void 0;
            r3 = make35228(r3);
            r3 = Reflect.apply(r4, r1, [r3, r0]);
            r2[0] = r3;
            r2 = make35229(r2);
            return r2;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29312
  function make29312(env) {
    return H.capture(function fn29312() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[1];
      if (!(r2)) {
        r2 = r1[21];
        r2 = r2.current;
        if (!(r2)) {
          r2 = r1[8];
          if (!(r2)) {
            r2 = r1[6];
            if (!(r2)) {
              r2 = r1[37];
              r0 = void 0;
              r2 = Reflect.apply(r2, r0, []);
              return r0;
            }
            r2 = r1[38];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, []);
            return r0;
          }
          r0 = void 0;
          return r0;
        }
        r2 = r1[22];
        r3 = r2.current;
        if (!(r3)) {
          r0 = true;
          r2.current = r0;
          r3 = r1[30];
          r2 = "message";
          if (!(r3 === r2)) {
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[14];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r2 = r2.cancelVoiceInput;
            r2 = Reflect.apply(r2, r0, []);
          } else {
            r2 = r1[36];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, []);
          }
          r1 = r1[35];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29313
  function make29313(env) {
    return H.capture(function fn29313() {
      const value = {discEnterScale: null, glowEnterScale: null, glowEnterOpacity: null, discFillOpacity: null, micIdleOpacity: null, micLitOpacity: null};
      const value2 = env[11];
      const get_interpolate = value2.interpolate;
      const value3 = {inputRange: null, outputRange: null};
      const value4 = [0, 1];
      value3.inputRange = value4;
      const value5 = [0.4, 1];
      value3.outputRange = value5;
      const value6 = Reflect.apply(get_interpolate, value2, [value3]);
      value.discEnterScale = value6;
      const get_interpolate2 = value2.interpolate;
      const value7 = {inputRange: null, outputRange: null};
      const value8 = [0, 1];
      value7.inputRange = value8;
      const value9 = [0.5, 1];
      value7.outputRange = value9;
      const value10 = Reflect.apply(get_interpolate2, value2, [value7]);
      value.glowEnterScale = value10;
      const get_interpolate3 = value2.interpolate;
      const value11 = {inputRange: null, outputRange: null};
      const value12 = [0, 1];
      value11.inputRange = value12;
      const value13 = [0, 1];
      value11.outputRange = value13;
      const value14 = Reflect.apply(get_interpolate3, value2, [value11]);
      value.glowEnterOpacity = value14;
      const get_interpolate4 = value2.interpolate;
      const value15 = {inputRange: null, outputRange: null};
      const value16 = [0, 0.5, 1];
      value15.inputRange = value16;
      const value17 = [0, 0.9, 1];
      value15.outputRange = value17;
      const value18 = Reflect.apply(get_interpolate4, value2, [value15]);
      value.discFillOpacity = value18;
      const get_interpolate5 = value2.interpolate;
      const value19 = {inputRange: null, outputRange: null, extrapolate: "clamp"};
      const value20 = [0, 0.55];
      value19.inputRange = value20;
      const value21 = [1, 0];
      value19.outputRange = value21;
      const value22 = Reflect.apply(get_interpolate5, value2, [value19]);
      value.micIdleOpacity = value22;
      const get_interpolate6 = value2.interpolate;
      const value23 = {inputRange: null, outputRange: null, extrapolate: "clamp"};
      const value24 = [0.3, 1];
      value23.inputRange = value24;
      const value25 = [0, 1];
      value23.outputRange = value25;
      const value26 = Reflect.apply(get_interpolate6, value2, [value23]);
      value.micLitOpacity = value26;
      return value;
    }, env);
  }

  // F29314
  function make29314(env) {
    return H.capture(function fn29314() {
      const value = {discPulseScale: null, glowPulseScale: null, glowPulseOpacity: null};
      const value2 = env[13];
      const get_interpolate = value2.interpolate;
      const value3 = {inputRange: null, outputRange: null};
      const value4 = [0, 1];
      value3.inputRange = value4;
      const value5 = [1, 1.16];
      value3.outputRange = value5;
      const value6 = Reflect.apply(get_interpolate, value2, [value3]);
      value.discPulseScale = value6;
      const get_interpolate2 = value2.interpolate;
      const value7 = {inputRange: null, outputRange: null};
      const value8 = [0, 1];
      value7.inputRange = value8;
      const value9 = [1, 1.3];
      value7.outputRange = value9;
      const value10 = Reflect.apply(get_interpolate2, value2, [value7]);
      value.glowPulseScale = value10;
      const get_interpolate3 = value2.interpolate;
      const value11 = {inputRange: null, outputRange: null};
      const value12 = [0, 1];
      value11.inputRange = value12;
      const get_p = env.p;
      const value13 = get_p[17];
      const value14 = [];
      value14[0] = value13;
      value14[1] = 1;
      value11.outputRange = value14;
      const value15 = Reflect.apply(get_interpolate3, value2, [value11]);
      value.glowPulseOpacity = value15;
      return value;
    }, env);
  }

  // F35221
  function make35221(env) {
    return H.capture(function fn35221() {
      return void 0;
    }, env);
  }

  // F35222
  function make35222(env) {
    return H.capture(function fn35222() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r3 = globalThis;
      r5 = H.globalValue("Date");
      r3 = r5.now;
      r5 = Reflect.apply(r3, r5, []);
      r3 = r4[25];
      r3 = r3.current;
      r3 = r5 - r3;
      r0 = 1500;
      r1 = r3 < r0;
      r3 = r4[23];
      if (r1) {
        r4 = r4[24];
        r4 = r4.current;
        r4 = r5 - r4;
        r5 = env.p;
        r2 = r5[15];
        r1 = r4 > r2;
      }
      r2 = void 0;
      r3 = Reflect.apply(r3, r2, [r1]);
      return r2;
    }, env);
  }

  // F35223
  function make35223(env) {
    return H.capture(function fn35223() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      global_clearInterval(value);
      const get_p = env.p;
      const value2 = get_p[23];
      value2(false);
      return void 0;
    }, env);
  }

  // F35224 · ?anon_0_
  function make35224(env) {
    return H.capture(function fn35224() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 298; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 261; continue; }
              handler = 250;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 250;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 250;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 250;
              r5 = 1;
              if (r3 === r5) { block = 241; continue; }
              if (r3 === r4) { block = 222; continue; }
              r8 = env.p;
              r9 = r8[19];
              r10 = r9.current;
              r7 = null;
              r9.current = r7;
              r9 = r8[20];
              r8 = [];
              r9.current = r8;
              r9 = r10 == r7;
              r8 = void 0;
              r7 = void 0;
              if (r9) { block = 195; continue; }
              r9 = r10.cancel;
              r10 = Reflect.apply(r9, r10, []);
              r9 = r10.catch;
              r8 = make37870(r8);
              r7 = Reflect.apply(r9, r10, [r8]);
            case 195:
              handler = 250;
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 222:
              handler = 250;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 241:
              handler = 250;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 250:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 261:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 296; continue; }
              if (r3 === r4) { block = 284; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 284:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 296:
              handler = -1;
              throw r0;
            case 298:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F35225
  function make35225(env) {
    return H.capture(function fn35225() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[18];
      r2 = r3.current;
      r0 = null;
      if (!(r2 == r0)) {
        r2 = Reflect.apply(r2, r3, []);
      }
      r2 = r1[12];
      r3 = r2.current;
      if (!(r3 == r0)) {
        r2 = r3.stop;
        r2 = Reflect.apply(r2, r3, []);
      }
      r2 = r1[19];
      r2 = r2.current;
      if (!(r2)) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[14];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.cancelVoiceInput;
        r2 = Reflect.apply(r2, r0, []);
      } else {
        r1 = r1[36];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35226 · ?anon_0_
  function make35226(env) {
    return H.capture(function fn35226() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47;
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
              if (r0 === r4) { block = 1906; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r30 = r2;
              r7 = 3;
              r5 = 1;
              r29 = 6;
              r28 = 0;
              r27 = false;
              r26 = void 0;
              r25 = true;
              r24 = 4;
              r23 = env.p;
              r22 = "misc.voice.cannotStart";
              r21 = 5;
              r20 = "misc.voice.permissionRetry";
              r19 = "misc.voice.permissionBody";
              r18 = "misc.voice.permissionTitle";
              r17 = "undetermined";
              r16 = 9;
              r15 = "";
              r14 = null;
              r13 = globalThis;
              r12 = 7;
              r11 = "message";
              r10 = "granted";
              r9 = 8;
              r8 = 10;
              if (r30 === r7) { block = 1872; continue; }
            case 112:
              handler = 1811;
              r2 = r4;
              r1[5] = r4;
              r30 = r1[4];
              switch (r30) {
                case 0: block = 1536; break;
                case 1: block = 1509; break;
                case 2: block = 1397; break;
                case 3: block = 1340; break;
                case 4: block = 653; break;
                case 5: block = 562; break;
                case 6: block = 440; break;
                case 7: block = 292; break;
                case 8: block = 201; break;
                case 9: block = 141; break;
                default: block = 1704;
              }
              continue;
            case 141:
              handler = 1811;
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 155; continue; }
              r1[3] = r4;
              block = 209; continue;
            case 155:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 192:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 201:
              handler = 1811;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 246; continue; }
            case 209:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: void 0, done: true};
              return r30;
            case 246:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 283:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 292:
              handler = 1811;
              if (r3 === r5) { block = 431; continue; }
              if (r3 === r4) { block = 394; continue; }
              r30 = r1[1];
              r30 = r30[22];
              r30 = r30.current;
              if (!r30) { block = 1724; continue; }
              r30 = r1[1];
              r31 = r30[22];
              r31.current = r27;
              r30 = r30.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[14];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.cancelVoiceInput;
              r31 = Reflect.apply(r30, r26, []);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 394:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 431:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 440:
              handler = 1811;
              r33 = r1[0];
              r32 = r1[1];
              r30 = r1[2];
              r6 = r30;
              r1[3] = r4;
              r33[2] = r30;
              r30 = r32[19];
              r30.current = r14;
              r30 = r32[35];
              r30 = Reflect.apply(r30, r26, []);
              r31 = r32[5];
              r30 = {title: null, message: null};
              r34 = r32[3];
              r34 = Reflect.apply(r34, r26, [r22]);
              r30.title = r34;
              r34 = r32.p;
              r34 = r34[22];
              r33 = r33[2];
              r32 = r32[3];
              r32 = Reflect.apply(r34, r26, [r33, r32]);
              r30.message = r32;
              r31 = Reflect.apply(r31, r26, [r30]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 562:
              handler = 1811;
              if (r3 === r5) { block = 644; continue; }
              if (r3 === r4) { block = 607; continue; }
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: void 0, done: true};
              return r30;
            case 607:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 644:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 653:
              handler = 1811;
              if (r3 === r5) { block = 1331; continue; }
              if (r3 === r4) { block = 1294; continue; }
              r32 = r1[0];
              r32[0] = r0;
              r30 = r32[0];
              if (!(r30 === r10)) { block = 1195; continue; }
              r30 = r1[1];
              r31 = r30[30];
              if (r31 === r11) { block = 988; continue; }
              r33 = r30[15];
              r31 = r30[0];
              r33.current = r31;
              r31 = r30[16];
              r31.current = r15;
              r31 = r30[17];
              r31.current = r14;
              r34 = r30[18];
              r31 = r30.p;
              r35 = r31[0];
              r33 = r31[1];
              r33 = r33[14];
              r33 = Reflect.apply(r35, r26, [r33]);
              r35 = r33.subscribeVoiceInputEvents;
              r33 = {onPartial: null, onLevel: null, onNotice: null, onResult: null, onError: null, onStateChange: null};
              r36 = r32.p;
              r37 = make37874(r36);
              r33.onPartial = r37;
              r37 = r30[34];
              r33.onLevel = r37;
              r37 = make37875(r36);
              r33.onNotice = r37;
              r37 = make37876(r36);
              r33.onResult = r37;
              r37 = make37877(r36);
              r33.onError = r37;
              r36 = make37878(r36);
              r33.onStateChange = r36;
              r33 = Reflect.apply(r35, r26, [r33]);
              r34.current = r33;
              r33 = r30[7];
              r33 = Reflect.apply(r33, r26, [r25]);
              r33 = r30[9];
              r33 = Reflect.apply(r33, r26, [r27]);
              r33 = r30[33];
              r33 = Reflect.apply(r33, r26, [r5]);
              r34 = r31[0];
              r33 = r31[1];
              r33 = r33[15];
              r33 = Reflect.apply(r34, r26, [r33]);
              r33 = r33.setVoiceActive;
              r33 = Reflect.apply(r33, r26, [r25]);
              r34 = r30[24];
              r35 = H.globalValue("Date");
              r33 = r35.now;
              r33 = Reflect.apply(r33, r35, []);
              r34.current = r33;
              r33 = r30[25];
              r33.current = r28;
              r33 = r31[0];
              r31 = r31[1];
              r31 = r31[14];
              r31 = Reflect.apply(r33, r26, [r31]);
              r31 = r31.startVoiceInput;
              r33 = Reflect.apply(r31, r26, []);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r31 = {value: null, done: false};
              r31.value = r33;
              return r31;
            case 988:
              handler = 1811;
              r31 = r30[7];
              r31 = Reflect.apply(r31, r26, [r25]);
              r31 = r30[9];
              r31 = Reflect.apply(r31, r26, [r27]);
              r31 = r30[33];
              r31 = Reflect.apply(r31, r26, [r5]);
              r31 = r30.p;
              r34 = r31[0];
              r33 = r31[1];
              r33 = r33[15];
              r33 = Reflect.apply(r34, r26, [r33]);
              r33 = r33.setVoiceActive;
              r33 = Reflect.apply(r33, r26, [r25]);
              r33 = r31[0];
              r31 = r31[1];
              r31 = r31[16];
              r31 = Reflect.apply(r33, r26, [r31]);
              r34 = r31.VoiceCapture;
              r31 = {onPcm: null, onLevel: null, onError: null};
              r33 = make37871(r32);
              r31.onPcm = r33;
              r33 = make37872(r32);
              r31.onLevel = r33;
              r33 = r32.p;
              r33 = make37873(r33);
              r31.onError = r33;
              r33 = void 0;
              r40 = r33;
              r39 = r31;
              r31 = Reflect.construct(r34, [r39]);
              r31 = H.isObject(r31) ? r31 : r33;
              r32[1] = r31;
              r31 = r30[19];
              r30 = r32[1];
              r31.current = r30;
              r30 = r1[0];
              r1[3] = r7;
              r31 = r30[1];
              r30 = r31.start;
              r31 = Reflect.apply(r30, r31, []);
              r1[4] = r16;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1195:
              handler = 1811;
              r33 = r1[1];
              r31 = r33[5];
              r30 = {title: null, message: null};
              r33 = r33[3];
              r33 = Reflect.apply(r33, r26, [r18]);
              r30.title = r33;
              r32 = r32[0];
              if (r32 === r17) { block = 1245; continue; }
              r32 = r1[1];
              r32 = r32[3];
              r32 = Reflect.apply(r32, r26, [r19]);
              block = 1258; continue;
            case 1245:
              handler = 1811;
              r33 = r1[1];
              r33 = r33[3];
              r32 = Reflect.apply(r33, r26, [r20]);
            case 1258:
              handler = 1811;
              r30.message = r32;
              r31 = Reflect.apply(r31, r26, [r30]);
              r1[4] = r21;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1294:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1331:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1340:
              handler = 1811;
              if (r3 === r5) { block = 1388; continue; }
              if (!(r3 === r4)) { block = 1728; continue; }
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1388:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1397:
              handler = 1811;
              r33 = r1[0];
              r32 = r1[1];
              r30 = r1[2];
              r6 = r30;
              r1[3] = r5;
              r33[3] = r30;
              r30 = r32[35];
              r30 = Reflect.apply(r30, r26, []);
              r31 = r32[5];
              r30 = {title: null, message: null};
              r34 = r32[3];
              r34 = Reflect.apply(r34, r26, [r22]);
              r30.title = r34;
              r34 = r32.p;
              r34 = r34[22];
              r33 = r33[3];
              r32 = r32[3];
              r32 = Reflect.apply(r34, r26, [r33, r32]);
              r30.message = r32;
              r31 = Reflect.apply(r31, r26, [r30]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1509:
              handler = 1811;
              r31 = r1[1];
              r30 = r1[2];
              r6 = r30;
              r1[3] = r28;
              r31 = r31[21];
              r31.current = r27;
              throw r30;
            case 1536:
              handler = 1811;
              if (r3 === r5) { block = 1695; continue; }
              if (r3 === r4) { block = 1676; continue; }
              r1[1] = r23;
              r30 = H.scope(r23);
              r1[0] = r30;
              r30[0] = r26;
              r30[1] = r26;
              r30 = r23[21];
              r30 = r30.current;
              if (r30) { block = 1657; continue; }
              r30 = r23[21];
              r30.current = r25;
              r1[3] = r4;
              r30 = r23.p;
              r31 = r30[0];
              r30 = r30[1];
              r30 = r30[14];
              r30 = Reflect.apply(r31, r26, [r30]);
              r30 = r30.requestVoiceInputPermission;
              r31 = Reflect.apply(r30, r26, []);
              r1[4] = r24;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1657:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: void 0, done: true};
              return r30;
            case 1676:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1695:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1704:
              handler = 1811;
              if (r3 === r5) { block = 1802; continue; }
              if (r3 === r4) { block = 1765; continue; }
              r30 = r1[1];
              r30 = r30[35];
              r30 = Reflect.apply(r30, r26, []);
            case 1724:
              handler = 1811;
              r1[3] = r5;
            case 1728:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: void 0, done: true};
              return r30;
            case 1765:
              handler = 1811;
              r1[3] = r28;
              r30 = r1[1];
              r30 = r30[21];
              r30.current = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1802:
              handler = 1811;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1811:
              handler = -1;
              r30 = caught;
              r6 = r30;
              r1[2] = r30;
              r30 = r1[3];
              if (r28 === r30) { block = 1863; continue; }
              if (r5 === r30) { block = 1854; continue; }
              if (r4 === r30) { block = 1845; continue; }
              r1[4] = r29;
              block = 112; continue;
            case 1845:
              handler = -1;
              r1[4] = r4;
              block = 112; continue;
            case 1854:
              handler = -1;
              r1[4] = r5;
              block = 112; continue;
            case 1863:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1872:
              handler = -1;
              if (r3 === r5) { block = 1904; continue; }
              if (r3 === r4) { block = 1892; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1892:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1904:
              handler = -1;
              throw r0;
            case 1906:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r39 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r39);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35227 · ?anon_0_
  function make35227(env) {
    return H.capture(function fn35227() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 1027; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 4;
              r17 = 0;
              r16 = false;
              r15 = void 0;
              r14 = null;
              r13 = globalThis;
              r12 = 5;
              r11 = env.p;
              r10 = true;
              r9 = "message";
              r8 = 44;
              if (r19 === r7) { block = 993; continue; }
            case 70:
              handler = 932;
              r2 = r4;
              r1[5] = r4;
              r19 = r1[4];
              if (r17 === r19) { block = 499; continue; }
              if (r5 === r19) { block = 490; continue; }
              if (r4 === r19) { block = 292; continue; }
              if (r7 === r19) { block = 248; continue; }
              if (r18 === r19) { block = 190; continue; }
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 127; continue; }
              r1[3] = r4;
              block = 194; continue;
            case 127:
              handler = 932;
              r1[3] = r17;
              r20 = r1[0];
              r19 = r1[1];
              r21 = H.globalValue("clearTimeout");
              r20 = r20[1];
              r20 = Reflect.apply(r21, r15, [r20]);
              r19 = r19[35];
              r19 = Reflect.apply(r19, r15, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 181:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 190:
              handler = 932;
              r1[3] = r4;
            case 194:
              handler = 932;
              r1[3] = r17;
              r20 = r1[0];
              r19 = r1[1];
              r21 = H.globalValue("clearTimeout");
              r20 = r20[1];
              r20 = Reflect.apply(r21, r15, [r20]);
              r19 = r19[35];
              r19 = Reflect.apply(r19, r15, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 248:
              handler = 932;
              r21 = r1[0];
              r20 = r1[1];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r17;
              r22 = H.globalValue("clearTimeout");
              r21 = r21[1];
              r21 = Reflect.apply(r22, r15, [r21]);
              r20 = r20[35];
              r20 = Reflect.apply(r20, r15, []);
              throw r19;
            case 292:
              handler = 932;
              if (r3 === r5) { block = 481; continue; }
              if (r3 === r4) { block = 458; continue; }
              r19 = r1[0];
              r20 = r1[1];
              r21 = r20.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[16];
              r21 = Reflect.apply(r22, r15, [r21]);
              r21 = r21.encodeWavFromChunks;
              r20 = r20[20];
              r20 = r20.current;
              r20 = Reflect.apply(r21, r15, [r20]);
              r19[0] = r20;
              r19 = r19[0];
              r19 = r19.byteLength;
              if (!(r19 > r8)) { block = 449; continue; }
              r21 = r1[0];
              r19 = r1[1];
              r20 = {wav: null, durationMs: null};
              r22 = r21[0];
              r20.wav = r22;
              r19 = r19.p;
              r23 = r19[0];
              r22 = r19[1];
              r22 = r22[16];
              r22 = Reflect.apply(r23, r15, [r22]);
              r22 = r22.pcmDurationMs;
              r21 = r21[0];
              r21 = r21.byteLength;
              r21 = r21 - r8;
              r21 = Reflect.apply(r22, r15, [r21]);
              r20.durationMs = r21;
              r19[8] = r20;
            case 449:
              handler = 932;
              r1[3] = r17;
              block = 809; continue;
            case 458:
              handler = 932;
              r1[3] = r17;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 481:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 490:
              handler = 932;
              r1[3] = r17;
              block = 809; continue;
            case 499:
              handler = 932;
              if (r3 === r5) { block = 923; continue; }
              if (r3 === r4) { block = 904; continue; }
              r1[1] = r11;
              r21 = H.scope(r11);
              r1[0] = r21;
              r21[0] = r15;
              r21[1] = r15;
              r19 = r11[9];
              r19 = Reflect.apply(r19, r15, [r10]);
              r19 = r11[30];
              if (r19 === r9) { block = 773; continue; }
              r19 = r11[16];
              r20 = r19.current;
              r19 = r11[17];
              if (r20) { block = 583; continue; }
              r22 = r11[15];
              r22 = r22.current;
              block = 606; continue;
            case 583:
              handler = 932;
              r23 = r11.p;
              r24 = r23[21];
              r23 = r11[15];
              r23 = r23.current;
              r22 = Reflect.apply(r24, r15, [r23, r20]);
            case 606:
              handler = 932;
              r19.current = r22;
              if (!r20) { block = 634; continue; }
              r22 = r11[27];
              r20 = r22.current;
              r19 = r19.current;
              r19 = Reflect.apply(r20, r22, [r19]);
            case 634:
              handler = 932;
              r19 = r11[14];
              r19.current = r17;
              r20 = r11[13];
              r19 = r20.setValue;
              r19 = Reflect.apply(r19, r20, [r17]);
              r19 = r11[23];
              r19 = Reflect.apply(r19, r15, [r16]);
              r19 = r11[33];
              r19 = Reflect.apply(r19, r15, [r17]);
              r19 = r11[7];
              r19 = Reflect.apply(r19, r15, [r16]);
              r23 = H.globalValue("setTimeout");
              r19 = r11.p;
              r22 = r19[13];
              r20 = make37879(r11);
              r20 = Reflect.apply(r23, r15, [r20, r22]);
              r21[1] = r20;
              r1[3] = r7;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[14];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.stopVoiceInput;
              r20 = Reflect.apply(r19, r15, []);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 773:
              handler = 932;
              r19 = r11[19];
              r20 = r19.current;
              r19.current = r14;
              r19 = r11[33];
              r19 = Reflect.apply(r19, r15, [r17]);
              r19 = r11[7];
              r19 = Reflect.apply(r19, r15, [r16]);
              if (r20) { block = 863; continue; }
            case 809:
              handler = 932;
              r19 = r1[1];
              r22 = r19[20];
              r21 = [];
              r22.current = r21;
              r21 = r19[9];
              r21 = Reflect.apply(r21, r15, [r16]);
              r19 = r19[35];
              r19 = Reflect.apply(r19, r15, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 863:
              handler = 932;
              r1[3] = r5;
              r19 = r20.stop;
              r20 = Reflect.apply(r19, r20, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 904:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 923:
              handler = 932;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 932:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[2] = r19;
              r19 = r1[3];
              if (r17 === r19) { block = 984; continue; }
              if (r5 === r19) { block = 975; continue; }
              if (r4 === r19) { block = 966; continue; }
              r1[4] = r18;
              block = 70; continue;
            case 966:
              handler = -1;
              r1[4] = r7;
              block = 70; continue;
            case 975:
              handler = -1;
              r1[4] = r5;
              block = 70; continue;
            case 984:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 993:
              handler = -1;
              if (r3 === r5) { block = 1025; continue; }
              if (r3 === r4) { block = 1013; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1013:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1025:
              handler = -1;
              throw r0;
            case 1027:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F35228
  function make35228(env) {
    return H.capture(function fn35228() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r3 = r1[26];
      r2 = r3.current;
      if (!(r2)) {
        r2 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r4 = r1[24];
        r5 = r4.current;
        r4 = r1[25];
        r4 = r4.current;
        r4 = Reflect.apply(r6, r7, [r5, r4]);
        r5 = H.globalValue("Date");
        r2 = r5.now;
        r2 = Reflect.apply(r2, r5, []);
        r4 = r2 - r4;
        r2 = env.p;
        r0 = r2[16];
        if (!(r4 < r0)) {
          r0 = true;
          r3.current = r0;
          r3 = r2[0];
          r2 = r2[1];
          r2 = r2[17];
          r0 = void 0;
          r2 = Reflect.apply(r3, r0, [r2]);
          r3 = r2.showToast;
          r2 = {text: null, tone: "warn"};
          r5 = r1[3];
          r4 = "chat.composer.voiceIdleStop";
          r4 = Reflect.apply(r5, r0, [r4]);
          r2.text = r4;
          r2 = Reflect.apply(r3, r0, [r2]);
          r1 = r1[38];
          r1 = Reflect.apply(r1, r0, []);
          return r0;
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35229
  function make35229(env) {
    return H.capture(function fn35229() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[0];
      return global_clearInterval(value);
    }, env);
  }

  // F37870
  function make37870(env) {
    return H.capture(function fn37870() {
      return void 0;
    }, env);
  }

  // F37871 · onPcm
  function make37871(env) {
    return H.capture(function onPcm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[19];
      r3 = r2.current;
      r2 = env;
      r2 = r2[1];
      if (!(!(r3 === r2))) {
        r2 = arg1;
        r1 = r1[20];
        r3 = r1.current;
        r1 = r3.push;
        r1 = Reflect.apply(r1, r3, [r2]);
        r1 = env.p.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[14];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.publishVoicePcm;
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37872 · onLevel
  function make37872(env) {
    return H.capture(function onLevel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = r1[19];
      r3 = r2.current;
      r2 = env;
      r2 = r2[1];
      if (!(!(r3 === r2))) {
        r2 = arg1;
        r1 = r1[34];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
        r1 = env.p.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[14];
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.publishVoiceLevel;
        r1 = Reflect.apply(r1, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37873 · onError
  function make37873(env) {
    return H.capture(function onError(arg1) {
      const value = env[36];
      value();
      const value2 = env[35];
      value2();
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[17];
      const value6 = value3(value5);
      const get_showToast = value6.showToast;
      const value7 = {text: null, tone: "warn"};
      const value8 = value4[8];
      const value9 = value3(value8);
      const get_errMsg = value9.errMsg;
      const value10 = env[3];
      const value11 = get_errMsg(arg1, value10);
      value7.text = value11;
      get_showToast(value7);
      return void 0;
    }, env);
  }

  // F37874 · onPartial
  function make37874(env) {
    return H.capture(function onPartial(arg1) {
      const value = env[24];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value.current = value2;
      const value3 = env[16];
      value3.current = arg1;
      return void 0;
    }, env);
  }

  // F37875 · onNotice
  function make37875(env) {
    return H.capture(function onNotice() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[17];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn"};
      const value6 = env[3];
      const value7 = value6("nativeErr.wetype.partialLost");
      value5.text = value7;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  // F37876 · onResult
  function make37876(env) {
    return H.capture(function onResult(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r9 = arg1;
            if (r9) { block = 18; continue; }
            r2 = r1[16];
            r9 = r2.current;
          case 18:
            r2 = r1[16];
            r2.current = r9;
            if (!r9) { block = 69; continue; }
            r2 = env.p;
            r3 = r2[0];
            r2 = r2[1];
            r2 = r2[14];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r2.learnVoiceLexicon;
            r2 = r1[2];
            r2 = Reflect.apply(r3, r0, [r9, r2]);
          case 69:
            r2 = r1[15];
            r8 = r2.current;
            if (r9) { block = 86; continue; }
            r5 = r8;
            block = 192; continue;
          case 86:
            if (!r8) { block = 92; continue; }
            if (r9) { block = 98; continue; }
          case 92:
            r2 = r8 + r9;
            block = 189; continue;
          case 98:
            r4 = new RegExp("[A-Za-z0-9]$", "");
            r3 = r4.test;
            r3 = Reflect.apply(r3, r4, [r8]);
            if (!r3) { block = 152; continue; }
            r4 = new RegExp("^[A-Za-z0-9]", "");
            r3 = r4.test;
            r3 = Reflect.apply(r3, r4, [r9]);
            if (r3) { block = 158; continue; }
          case 152:
            r3 = r8 + r9;
            block = 186; continue;
          case 158:
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r6 = " ";
            r4 = "";
            r3 = Reflect.apply(r7, r4, [r8, r6, r9]);
          case 186:
            r2 = r3;
          case 189:
            r5 = r2;
          case 192:
            r2 = r1[17];
            r3 = r2.current;
            r0 = null;
            if (r3 === r0) { block = 225; continue; }
            r3 = r1[28];
            r4 = r3.current;
            r3 = r2.current;
            if (!(r4 === r3)) { block = 239; continue; }
          case 225:
            r4 = r1[27];
            r3 = r4.current;
            r3 = Reflect.apply(r3, r4, [r5]);
          case 239:
            r2.current = r0;
            r1 = r1[35];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
            return r0;
        }
      }
    }, env);
  }

  // F37877 · onError
  function make37877(env) {
    return H.capture(function onError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r2 = env.p;
      r8 = r2[0];
      r5 = r2[1];
      r3 = r5[14];
      r0 = void 0;
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = r3.cancelVoiceInput;
      r3 = Reflect.apply(r3, r0, []);
      r3 = r6[35];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r5[14];
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = r3.hasRetryableTake;
      r3 = Reflect.apply(r3, r0, []);
      if (!(r3)) {
        r4 = r6[5];
        r3 = {title: null, message: null};
        r6 = r6[3];
        r9 = "misc.voice.interrupted";
        r9 = Reflect.apply(r6, r0, [r9]);
        r3.title = r9;
        r5 = r5[8];
        r5 = Reflect.apply(r8, r0, [r5]);
        r5 = r5.errMsg;
        r5 = Reflect.apply(r5, r0, [r7, r6]);
        r3.message = r5;
        r3 = Reflect.apply(r4, r0, [r3]);
        return r0;
      }
      r2 = r2[2];
      r2 = r2.default;
      r1 = make38761(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F37878 · onStateChange
  function make37878(env) {
    return H.capture(function onStateChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = "idle";
      r1 = arg1;
      if (!(!(r1 === r2))) {
        r1 = env;
        r1 = r1[35];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F37879
  function make37879(env) {
    return H.capture(function fn37879() {
      const value = env[35];
      return value();
    }, env);
  }

  // F38761
  function make38761(env) {
    return H.capture(function fn38761() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make39138(scope));
    }, env);
  }

  // F39138 · ?anon_0_
  function make39138(env) {
    return H.capture(function fn39138() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 993; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = r17.p;
              r14 = "misc.voice.retryTitle";
              r13 = "misc.voice.retryBody";
              r12 = "misc.voice.retryAction";
              r11 = "common.cancel";
              r5 = 1;
              r10 = 5;
              r9 = "misc.voice.interrupted";
              r8 = 4;
              if (r19 === r7) { block = 959; continue; }
            case 79:
              handler = 924;
              r2 = r4;
              r1[5] = r4;
              r19 = r1[4];
              if (r18 === r19) { block = 765; continue; }
              if (r5 === r19) { block = 538; continue; }
              if (r4 === r19) { block = 483; continue; }
              if (r7 === r19) { block = 356; continue; }
              if (r8 === r19) { block = 301; continue; }
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 269; continue; }
              r20 = r1[0];
              r20[1] = r0;
              r19 = r20[1];
              if (r19) { block = 177; continue; }
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 177:
              handler = 924;
              r21 = r1[1];
              r19 = r21.p;
              r24 = r19[27];
              r23 = r24.current;
              r21 = r21.p.p;
              r26 = r21[21];
              r22 = r19[28];
              r25 = r22.current;
              r22 = r20[1];
              r22 = Reflect.apply(r26, r16, [r25, r22]);
              r22 = Reflect.apply(r23, r24, [r22]);
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[14];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.learnVoiceLexicon;
              r20 = r20[1];
              r19 = r19[2];
              r19 = Reflect.apply(r21, r16, [r20, r19]);
              r1[3] = r18;
              block = 309; continue;
            case 269:
              handler = 924;
              r1[3] = r18;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 292:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 301:
              handler = 924;
              if (r3 === r5) { block = 347; continue; }
              if (r3 === r4) { block = 328; continue; }
            case 309:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 328:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 347:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 356:
              handler = 924;
              r22 = r1[0];
              r23 = r1[1];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r18;
              r22[2] = r19;
              r21 = r23.p;
              r20 = r21[5];
              r19 = {title: null, message: null};
              r24 = r21[3];
              r24 = Reflect.apply(r24, r16, [r9]);
              r19.title = r24;
              r23 = r23.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r16, [r23]);
              r23 = r23.errMsg;
              r22 = r22[2];
              r21 = r21[3];
              r21 = Reflect.apply(r23, r16, [r22, r21]);
              r19.message = r21;
              r20 = Reflect.apply(r20, r16, [r19]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 483:
              handler = 924;
              if (r3 === r5) { block = 529; continue; }
              if (r3 === r4) { block = 510; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 510:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 529:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 538:
              handler = 924;
              if (r3 === r5) { block = 756; continue; }
              if (r3 === r4) { block = 737; continue; }
              r19 = r1[0];
              r19[0] = r0;
              r20 = r19[0];
              r19 = r1[1];
              if (r20) { block = 675; continue; }
              r22 = r19.p;
              r21 = r22[5];
              r20 = {title: null, message: null};
              r23 = r22[3];
              r23 = Reflect.apply(r23, r16, [r9]);
              r20.title = r23;
              r23 = r19.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r16, [r23]);
              r24 = r23.errMsg;
              r23 = r19[0];
              r22 = r22[3];
              r22 = Reflect.apply(r24, r16, [r23, r22]);
              r20.message = r22;
              r21 = Reflect.apply(r21, r16, [r20]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 675:
              handler = 924;
              r1[3] = r5;
              r19 = r19.p.p;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[14];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.retryLastVoiceTake;
              r20 = Reflect.apply(r19, r16, []);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 737:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 756:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 765:
              handler = 924;
              if (r3 === r5) { block = 915; continue; }
              if (r3 === r4) { block = 896; continue; }
              r1[1] = r17;
              r19 = H.scope(null);
              r1[0] = r19;
              r19[0] = r16;
              r19[1] = r16;
              r20 = r15[4];
              r19 = {title: null, message: null, confirmText: null, cancelText: null};
              r21 = r15[3];
              r21 = Reflect.apply(r21, r16, [r14]);
              r19.title = r21;
              r21 = r15[3];
              r21 = Reflect.apply(r21, r16, [r13]);
              r19.message = r21;
              r21 = r15[3];
              r21 = Reflect.apply(r21, r16, [r12]);
              r19.confirmText = r21;
              r21 = r15[3];
              r21 = Reflect.apply(r21, r16, [r11]);
              r19.cancelText = r21;
              r20 = Reflect.apply(r20, r16, [r19]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 896:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 915:
              handler = 924;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 924:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[2] = r19;
              r19 = r1[3];
              if (r18 === r19) { block = 950; continue; }
              r1[4] = r7;
              block = 79; continue;
            case 950:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 959:
              handler = -1;
              if (r3 === r5) { block = 991; continue; }
              if (r3 === r4) { block = 979; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 979:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 991:
              handler = -1;
              throw r0;
            case 993:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2843(void 0);
};
