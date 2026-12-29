// Metro 2833 · ProgressFill
module.exports = function(H) {
  // F2834
  function make2834(env) {
    return H.capture(function module2833(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[12] = make18458(scope);
      scope[13] = make18459(scope);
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_42 = 0.42;
      scope[7] = get_42;
      const get_22 = 0.22;
      scope[8] = get_22;
      const get_5 = 0.5;
      scope[9] = get_5;
      scope[10] = 700;
      scope[11] = get_42;
      const get_default4 = value7.default;
      const get_memo = get_default4.memo;
      const fn_FileMentionChips = make18460(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_FileMentionChips]);
      exports.default = value13;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {chip: null, fill: null, label: null};
      const value15 = {position: "relative", flexShrink: 0, maxWidth: "48%", marginTop: 5, marginRight: 6, paddingHorizontal: 8, paddingVertical: 1, borderRadius: 6, overflow: "hidden"};
      value14.chip = value15;
      const value16 = {position: "absolute", top: 0, bottom: 0, left: 0};
      value14.fill = value16;
      const value17 = {fontSize: 14, lineHeight: 20, fontWeight: "600"};
      value14.label = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[14] = value18;
      return void 0;
    }, env);
  }

  // F18458 · ProgressFill
  function make18458(env) {
    return H.capture(function ProgressFill(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r4 = env;
      r6 = H.scope(env);
      r5 = arg1;
      r13 = r5.ratio;
      r10 = r5.preparing;
      r6[0] = r10;
      r2 = void 0;
      r6[1] = r2;
      r6[2] = r2;
      r7 = r4[0];
      r5 = r4[1];
      r8 = r5[7];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.useTheme;
      r8 = Reflect.apply(r8, r2, []);
      r11 = r8.colors;
      r5 = r5[8];
      r5 = Reflect.apply(r7, r2, [r5]);
      r5 = r5.useReduceMotionPreference;
      r12 = Reflect.apply(r5, r2, []);
      r6[1] = r12;
      r7 = r4[3];
      r9 = r7.useRef;
      r5 = r4[4];
      r8 = r5.Animated;
      r8 = r8.Value;
      r17 = r4[8];
      r14 = void 0;
      r18 = r14;
      r8 = Reflect.construct(r8, [r17]);
      r8 = H.isObject(r8) ? r8 : r14;
      r8 = Reflect.apply(r9, r2, [r8]);
      r9 = r8.current;
      r6[2] = r9;
      r8 = r7.useEffect;
      r7 = [];
      r7[0] = r10;
      r7[1] = r12;
      r7[2] = r9;
      r6 = make29268(r6);
      r6 = Reflect.apply(r8, r2, [r6, r7]);
      if (!(r10)) {
        r6 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r12 = H.globalValue("Math");
        r6 = r12.min;
        r0 = 1;
        r6 = Reflect.apply(r6, r12, [r0, r13]);
        r0 = 0;
        r12 = Reflect.apply(r7, r8, [r0, r6]);
      } else {
        r12 = r4[7];
      }
      r6 = r4[6];
      r6 = r6.jsx;
      r5 = r5.Animated;
      r5 = r5.View;
      r7 = r4[14];
      r8 = r7.fill;
      r7 = [];
      r7[0] = r8;
      r8 = {width: null, backgroundColor: null, opacity: null};
      r0 = 100;
      r1 = r12 * r0;
      r12 = r1.toFixed;
      r0 = 2;
      r15 = Reflect.apply(r12, r1, [r0]);
      r12 = globalThis;
      r12 = H.globalValue("HermesInternal");
      r14 = r12.concat;
      r13 = "%";
      r12 = "";
      r12 = Reflect.apply(r14, r12, [r15, r13]);
      r8.width = r12;
      r11 = r11.primary;
      r8.backgroundColor = r11;
      if (!(r10)) {
        r9 = r4[11];
      }
      r4 = {pointerEvents: "none", style: null};
      r8.opacity = r9;
      r7[1] = r8;
      r4.style = r7;
      r4 = Reflect.apply(r6, r2, [r5, r4]);
      return r4;
    }, env);
  }

  // F18459 · MentionLabel
  function make18459(env) {
    return H.capture(function MentionLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r11 = H.scope(env);
            r5 = arg1;
            r7 = r3[0];
            r6 = r3[1];
            r2 = r6[9];
            r1 = void 0;
            r2 = Reflect.apply(r7, r1, [r2]);
            r2 = r2.c;
            r0 = 14;
            r4 = Reflect.apply(r2, r1, [r0]);
            r9 = r5.display;
            r12 = r5.uploading;
            r2 = r5.preparing;
            r8 = r5.ratio;
            r11[0] = r8;
            r5 = r5.nameColor;
            r6 = r6[7];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r7 = r6.colors;
            r11[1] = r7;
            r6 = r4[0];
            if (!(r6 === r9)) { block = 132; continue; }
            r6 = r4[1];
            if (!(r6 === r2)) { block = 132; continue; }
            r6 = r4[2];
            if (!(r6 === r12)) { block = 132; continue; }
            r10 = r4[3];
            block = 192; continue;
          case 132:
            if (!r12) { block = 158; continue; }
            if (r2) { block = 158; continue; }
            r6 = globalThis;
            r13 = H.globalValue("Array");
            r6 = r13.from;
            r6 = Reflect.apply(r6, r13, [r9]);
            block = 162; continue;
          case 158:
            r6 = [];
          case 162:
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r2;
            r0 = 2;
            r4[r0] = r12;
            r0 = 3;
            r4[r0] = r6;
            r10 = r6;
          case 192:
            r11[2] = r10;
            if (!r2) { block = 204; continue; }
            r5 = r7.text;
          case 204:
            r2 = r4[4];
            if (!(r2 === r5)) { block = 218; continue; }
            r6 = r4[5];
            block = 266; continue;
          case 218:
            r2 = r3[14];
            r12 = r2.label;
            r2 = [];
            r2[0] = r12;
            r12 = {color: null};
            r12.color = r5;
            r2[1] = r12;
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r2;
            r6 = r2;
          case 266:
            r2 = r4[6];
            if (!(r2 === r10)) { block = 304; continue; }
            r2 = r4[7];
            if (!(r2 === r9)) { block = 304; continue; }
            r2 = r4[8];
            if (!(r2 === r8)) { block = 304; continue; }
            r2 = r4[9];
            if (!(r2 === r7)) { block = 304; continue; }
            r5 = r4[10];
            block = 371; continue;
          case 304:
            r12 = r10.length;
            r0 = 0;
            r2 = r9;
            if (!(r12 > r0)) { block = 333; continue; }
            r12 = r10.map;
            r11 = make29269(r11);
            r2 = Reflect.apply(r12, r10, [r11]);
          case 333:
            r0 = 6;
            r4[r0] = r10;
            r0 = 7;
            r4[r0] = r9;
            r0 = 8;
            r4[r0] = r8;
            r0 = 9;
            r4[r0] = r7;
            r0 = 10;
            r4[r0] = r2;
            r5 = r2;
          case 371:
            r2 = r4[11];
            if (!(r2 === r6)) { block = 393; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 393; continue; }
            r2 = r4[13];
            block = 459; continue;
          case 393:
            r7 = r3[6];
            r8 = r7.jsx;
            r3 = r3[5];
            r7 = r3.default;
            r3 = {style: null, numberOfLines: 1, ellipsizeMode: "middle", children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r3;
            r2 = r3;
          case 459:
            return r2;
        }
      }
    }, env);
  }

  // F18460 · FileMentionChips
  function make18460(env) {
    return H.capture(function FileMentionChips(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r6 = arg1;
            r16 = r3[0];
            r5 = r3[1];
            r4 = r5[9];
            r1 = void 0;
            r4 = Reflect.apply(r16, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r4 = Reflect.apply(r4, r1, [r0]);
            r12 = r6.files;
            r8 = r6.storeKey;
            r2[0] = r8;
            r10 = r6.onRemove;
            r2[1] = r10;
            r9 = r6.onRetry;
            r2[2] = r9;
            r11 = r6.onCancel;
            r2[3] = r11;
            r6 = r5[7];
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r6 = r6.colors;
            r2[4] = r6;
            r7 = r5[11];
            r7 = Reflect.apply(r16, r1, [r7]);
            r7 = r7.useT;
            r7 = Reflect.apply(r7, r1, []);
            r2[5] = r7;
            r13 = r3[3];
            r15 = r13.useSyncExternalStore;
            r13 = r5[12];
            r13 = Reflect.apply(r16, r1, [r13]);
            r14 = r13.subscribeForwardedProgress;
            r13 = r5[12];
            r13 = Reflect.apply(r16, r1, [r13]);
            r13 = r13.forwardedProgressVersion;
            r5 = r5[12];
            r5 = Reflect.apply(r16, r1, [r5]);
            r5 = r5.forwardedProgressVersion;
            r5 = Reflect.apply(r15, r1, [r14, r13, r5]);
            r5 = r4[0];
            if (!(r5 === r12)) { block = 263; continue; }
            r5 = r4[1];
            if (!(r5 === r11)) { block = 263; continue; }
            r5 = r4[2];
            if (!(r5 === r10)) { block = 263; continue; }
            r5 = r4[3];
            if (!(r5 === r9)) { block = 263; continue; }
            r5 = r4[4];
            if (!(r5 === r8)) { block = 263; continue; }
            r5 = r4[5];
            if (!(r5 === r7)) { block = 263; continue; }
            r5 = r4[6];
            if (!(r5 === r6)) { block = 263; continue; }
            r5 = r4[7];
            block = 442; continue;
          case 263:
            r13 = r4[8];
            if (!(r13 === r11)) { block = 317; continue; }
            r13 = r4[9];
            if (!(r13 === r10)) { block = 317; continue; }
            r13 = r4[10];
            if (!(r13 === r9)) { block = 317; continue; }
            r13 = r4[11];
            if (!(r13 === r8)) { block = 317; continue; }
            r13 = r4[12];
            if (!(r13 === r7)) { block = 317; continue; }
            r13 = r4[13];
            if (!(r13 === r6)) { block = 317; continue; }
            r13 = r4[14];
            block = 374; continue;
          case 317:
            r2 = make29270(r2);
            r0 = 8;
            r4[r0] = r11;
            r0 = 9;
            r4[r0] = r10;
            r0 = 10;
            r4[r0] = r9;
            r0 = 11;
            r4[r0] = r8;
            r0 = 12;
            r4[r0] = r7;
            r0 = 13;
            r4[r0] = r6;
            r0 = 14;
            r4[r0] = r2;
            r13 = r2;
          case 374:
            r2 = r12.map;
            r2 = Reflect.apply(r2, r12, [r13]);
            r0 = 0;
            r4[r0] = r12;
            r0 = 1;
            r4[r0] = r11;
            r0 = 2;
            r4[r0] = r10;
            r0 = 3;
            r4[r0] = r9;
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r2;
            r5 = r2;
          case 442:
            r2 = r4[15];
            if (!(r2 === r5)) { block = 456; continue; }
            r2 = r4[16];
            block = 503; continue;
          case 456:
            r3 = r3[6];
            r7 = r3.jsx;
            r6 = r3.Fragment;
            r3 = {children: null};
            r3.children = r5;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r3;
            r2 = r3;
          case 503:
            return r2;
        }
      }
    }, env);
  }

  // F29268
  function make29268(env) {
    return H.capture(function fn29268() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r2 = env;
      r3 = r2[0];
      if (r3) {
        r3 = r2[1];
        r0 = false;
        if (!(!(r3 === r0))) {
          r3 = H.scope(null);
          r14 = env.p;
          r13 = r14[4];
          r6 = r13.Animated;
          r5 = r6.loop;
          r8 = r13.Animated;
          r7 = r8.sequence;
          r10 = r13.Animated;
          r9 = r10.timing;
          r12 = r2[2];
          r4 = {toValue: null, duration: null, easing: null, useNativeDriver: true};
          r0 = r14[9];
          r4.toValue = r0;
          r0 = r14[10];
          r4.duration = r0;
          r16 = r13.Easing;
          r15 = r16.inOut;
          r11 = r13.Easing;
          r11 = r11.ease;
          r11 = Reflect.apply(r15, r16, [r11]);
          r4.easing = r11;
          r9 = Reflect.apply(r9, r10, [r12, r4]);
          r4 = [];
          r4[0] = r9;
          r11 = r13.Animated;
          r10 = r11.timing;
          r9 = {toValue: null, duration: null, easing: null, useNativeDriver: true};
          r1 = r14[8];
          r9.toValue = r1;
          r9.duration = r0;
          r15 = r13.Easing;
          r14 = r15.inOut;
          r13 = r13.Easing;
          r13 = r13.ease;
          r13 = Reflect.apply(r14, r15, [r13]);
          r9.easing = r13;
          r9 = Reflect.apply(r10, r11, [r12, r9]);
          r4[1] = r9;
          r4 = Reflect.apply(r7, r8, [r4]);
          r5 = Reflect.apply(r5, r6, [r4]);
          r3[0] = r5;
          r4 = r5.start;
          r4 = Reflect.apply(r4, r5, []);
          r3 = make35206(r3);
          return r3;
        }
      }
      r3 = r2[2];
      r2 = r3.setValue;
      r4 = env.p;
      r0 = r4[8];
      r2 = Reflect.apply(r2, r3, [r0]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29269
  function make29269(env) {
    return H.capture(function fn29269(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value = env[0];
      const value2 = env[2];
      const get_length = value2.length;
      const value3 = value * get_length;
      const value4 = value3 - arg2;
      const value5 = Reflect.apply(get_min, global_Math2, [1, value4]);
      const value6 = Reflect.apply(get_max, global_Math, [0, value5]);
      const get_p = env.p;
      const value7 = get_p[6];
      const get_jsx = value7.jsx;
      const value8 = get_p[5];
      const get_default = value8.default;
      const value9 = {style: null, children: null};
      const value10 = {color: null};
      const value11 = get_p[0];
      const value12 = get_p[1];
      const value13 = value12[10];
      const value14 = value11(value13);
      const get_mixHexColor = value14.mixHexColor;
      const value15 = env[1];
      const get_textMuted = value15.textMuted;
      const get_text = value15.text;
      const value16 = get_mixHexColor(get_textMuted, get_text, value6);
      value10.color = value16;
      value9.style = value10;
      value9.children = arg1;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value17 = Reflect.apply(get_concat, "", [arg2, "-", arg1]);
      return get_jsx(get_default, value9, value17);
    }, env);
  }

  // F29270 · _t
  function make29270(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = H.scope(env);
            r8 = arg1;
            r11 = arg2;
            r13[0] = r11;
            r4 = r8.name;
            if (!r4) { block = 37; continue; }
            r4 = r8.uri;
            if (r4) { block = 41; continue; }
            r4 = r8.path;
            if (r4) { block = 41; continue; }
          case 37:
            r1 = null;
            return r1;
          case 41:
            r4 = r8.error;
            r1 = !r4;
            r2 = !r1;
            if (r2) { block = 81; continue; }
            r4 = r8.cancelled;
            r1 = !r4;
            r1 = !r1;
            if (!r1) { block = 78; continue; }
            r4 = r8.path;
            r1 = !r4;
          case 78:
            r2 = r1;
          case 81:
            r13[1] = r2;
            r1 = !r2;
            if (r2) { block = 102; continue; }
            r4 = r8.uri;
            r3 = !r4;
            r1 = !r3;
          case 102:
            if (!r1) { block = 113; continue; }
            r4 = r8.path;
            r1 = !r4;
          case 113:
            r17 = env;
            r13[2] = r1;
            r15 = 0;
            if (!r1) { block = 179; continue; }
            r5 = r17[0];
            r15 = 0;
            if (!r5) { block = 179; continue; }
            r4 = env.p;
            r6 = r4[0];
            r4 = r4[1];
            r4 = r4[12];
            r3 = void 0;
            r4 = Reflect.apply(r6, r3, [r4]);
            r4 = r4.forwardedProgress;
            r4 = Reflect.apply(r4, r3, [r5, r11]);
            r3 = null;
            if (!(r4 == r3)) { block = 176; continue; }
            r4 = 0;
          case 176:
            r15 = r4;
          case 179:
            r5 = r17[4];
            if (r2) { block = 196; continue; }
            r14 = r5.primary;
            r20 = r5;
            block = 205; continue;
          case 196:
            r14 = r5.danger;
            r20 = r5;
          case 205:
            r7 = r8.name;
            r4 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = "@";
            r16 = Reflect.apply(r6, r5, [r7]);
            if (r2) { block = 284; continue; }
            r6 = r17[5];
            r3 = void 0;
            if (r1) { block = 273; continue; }
            r7 = {name: null};
            r5 = r8.name;
            r7.name = r5;
            r5 = "chat.composer.removeAttachment";
            r9 = Reflect.apply(r6, r3, [r5, r7]);
            block = 282; continue;
          case 273:
            r5 = "chat.forward.cancelUpload";
            r9 = Reflect.apply(r6, r3, [r5]);
          case 282:
            block = 321; continue;
          case 284:
            r5 = r8.error;
            r7 = r17[5];
            r3 = void 0;
            if (r5) { block = 309; continue; }
            r5 = "chat.forward.resumeUpload";
            r5 = Reflect.apply(r7, r3, [r5]);
            block = 318; continue;
          case 309:
            r6 = "chat.forward.retryUpload";
            r5 = Reflect.apply(r7, r3, [r6]);
          case 318:
            r9 = r5;
          case 321:
            r10 = env.p;
            r12 = r10[6];
            r7 = r12.jsxs;
            r5 = r10[2];
            r6 = r5.default;
            r5 = {style: null, feedbackDisabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r18 = r10[14];
            r19 = r18.chip;
            r18 = [];
            r18[0] = r19;
            r19 = {backgroundColor: null};
            r20 = r20.innerBlockBg;
            r19.backgroundColor = r20;
            r18[1] = r19;
            r5.style = r18;
            if (r2) { block = 418; continue; }
            if (r1) { block = 409; continue; }
            r18 = r17[1];
            r2 = !r18;
            block = 416; continue;
          case 409:
            r18 = r17[3];
            r2 = !r18;
          case 416:
            block = 425; continue;
          case 418:
            r17 = r17[2];
            r2 = !r17;
          case 425:
            r5.feedbackDisabled = r2;
            r13 = make35207(r13);
            r5.onPress = r13;
            r5.accessibilityLabel = r9;
            r13 = null;
            if (!r1) { block = 490; continue; }
            r18 = r12.jsx;
            r17 = r10[12];
            r9 = {ratio: null, preparing: null};
            r9.ratio = r15;
            r19 = r8.preparing;
            r2 = true;
            r2 = r19 === r2;
            r9.preparing = r2;
            r2 = void 0;
            r13 = Reflect.apply(r18, r2, [r17, r9]);
          case 490:
            r9 = [];
            r9[0] = r13;
            r13 = r12.jsx;
            r12 = r10[13];
            r10 = {display: null, uploading: null, preparing: null, ratio: null, nameColor: null};
            r10.display = r16;
            r10.uploading = r1;
            r16 = r8.preparing;
            r1 = true;
            r1 = r16 === r1;
            r10.preparing = r1;
            r10.ratio = r15;
            r10.nameColor = r14;
            r1 = void 0;
            r10 = Reflect.apply(r13, r1, [r12, r10]);
            r9[1] = r10;
            r5.children = r9;
            r10 = r8.name;
            r4 = H.globalValue("HermesInternal");
            r9 = r4.concat;
            r8 = "-";
            r4 = "";
            r4 = Reflect.apply(r9, r4, [r11, r8, r10]);
            r4 = Reflect.apply(r7, r1, [r6, r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F35206
  function make35206(env) {
    return H.capture(function fn35206() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F35207 · onPress
  function make35207(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r0 = r2[1];
            r1 = env.p;
            if (r0) { block = 61; continue; }
            r0 = r2[2];
            if (r0) { block = 43; continue; }
            r3 = r1[1];
            r0 = null;
            if (r3 == r0) { block = 77; continue; }
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            block = 77; continue;
          case 43:
            r2 = r1[3];
            r0 = null;
            if (r2 == r0) { block = 77; continue; }
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, []);
            block = 77; continue;
          case 61:
            r1 = r1[2];
            r0 = null;
            if (r1 == r0) { block = 77; continue; }
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
          case 77:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  return make2834(void 0);
};
