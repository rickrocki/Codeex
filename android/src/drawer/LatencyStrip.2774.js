// Metro 2774 · LatencyStrip
module.exports = function(H) {
  // F2775
  function make2775(env) {
    return H.capture(function module2774(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make18276(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LatencyStrip = make18275(scope);
      exports.latencyCellCount = make18274(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      scope[3] = imported4;
      scope[4] = 1;
      scope[5] = 6;
      scope[6] = 3;
      scope[7] = 24;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value6 = {strip: null, cell: null, empty: null};
      const value7 = {flexDirection: "row", alignItems: "center"};
      value6.strip = value7;
      const value8 = {width: 2, height: 3, borderRadius: 1, marginRight: 1};
      value6.cell = value8;
      const value9 = {opacity: 0.35};
      value6.empty = value9;
      const value10 = Reflect.apply(get_create, get_StyleSheet, [value6]);
      scope[9] = value10;
      return void 0;
    }, env);
  }

  // F18274 · latencyCellCount
  function make18274(env) {
    return H.capture(function latencyCellCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r11 = arg1;
      if (r11) {
        r5 = globalThis;
        r7 = H.globalValue("Number");
        r6 = r7.isFinite;
        r6 = Reflect.apply(r6, r7, [r11]);
        if (r6) {
          r0 = 0;
          if (!(r11 <= r0)) {
            r7 = H.globalValue("Math");
            r6 = r7.max;
            r1 = r4[6];
            r9 = H.globalValue("Math");
            r8 = r9.min;
            r3 = r4[7];
            r10 = H.globalValue("Math");
            r5 = r10.floor;
            r2 = r4[4];
            r11 = r11 + r2;
            r0 = 3;
            r0 = r11 / r0;
            r5 = Reflect.apply(r5, r10, [r0]);
            r5 = Reflect.apply(r8, r9, [r3, r5]);
            r5 = Reflect.apply(r6, r7, [r1, r5]);
            return r5;
          }
        }
      }
      r1 = r4[5];
      return r1;
    }, env);
  }

  // F18275 · LatencyStrip
  function make18275(env) {
    return H.capture(function LatencyStrip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r15 = env;
            r14 = H.scope(env);
            r10 = arg1;
            r11 = r15[0];
            r6 = r15[1];
            r7 = r6[5];
            r2 = void 0;
            r7 = Reflect.apply(r11, r2, [r7]);
            r7 = r7.c;
            r0 = 7;
            r8 = Reflect.apply(r7, r2, [r0]);
            r7 = r10.deviceId;
            r9 = r10.online;
            r14[0] = r9;
            r18 = r10.width;
            r10 = r6[6];
            r10 = Reflect.apply(r11, r2, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r2, []);
            r10 = r10.colors;
            r14[1] = r10;
            r6 = r6[7];
            r6 = Reflect.apply(r11, r2, [r6]);
            r6 = r6.useRouteLatencySamples;
            r7 = Reflect.apply(r6, r2, [r7]);
            if (!r18) { block = 213; continue; }
            r6 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isFinite;
            r11 = Reflect.apply(r11, r12, [r18]);
            if (!r11) { block = 213; continue; }
            r0 = 0;
            if (r18 <= r0) { block = 213; continue; }
            r12 = H.globalValue("Math");
            r11 = r12.max;
            r5 = r15[6];
            r16 = H.globalValue("Math");
            r13 = r16.min;
            r4 = r15[7];
            r17 = H.globalValue("Math");
            r6 = r17.floor;
            r3 = r15[4];
            r18 = r18 + r3;
            r0 = 3;
            r0 = r18 / r0;
            r6 = Reflect.apply(r6, r17, [r0]);
            r6 = Reflect.apply(r13, r16, [r4, r6]);
            r12 = Reflect.apply(r11, r12, [r5, r6]);
            block = 217; continue;
          case 213:
            r12 = r15[5];
          case 217:
            r6 = r8[0];
            if (!(r6 === r12)) { block = 242; continue; }
            r6 = r8[1];
            if (!(r6 === r7)) { block = 242; continue; }
            r11 = r8[2];
            block = 374; continue;
          case 242:
            r13 = r7.slice;
            r6 = -r12;
            r16 = Reflect.apply(r13, r7, [r6]);
            r13 = r16.map;
            r6 = r15[8];
            r13 = Reflect.apply(r13, r16, [r6]);
            r6 = globalThis;
            r17 = H.globalValue("Array");
            r18 = H.globalValue("Math");
            r16 = r18.max;
            r6 = r13.length;
            r6 = r12 - r6;
            r0 = 0;
            r21 = Reflect.apply(r16, r18, [r0, r6]);
            r16 = void 0;
            r22 = r16;
            r6 = Reflect.construct(r17, [r21]);
            r16 = H.isObject(r6) ? r6 : r16;
            r6 = r16.fill;
            r20 = Reflect.apply(r6, r16, [r2]);
            r6 = [];
            r21 = r6;
            r19 = 0;
            r19 = H.append(r21, r20, r19);
            r21 = r6;
            r20 = r13;
            r1 = H.append(r21, r20, r19);
            r8[r0] = r12;
            r0 = 1;
            r8[r0] = r7;
            r0 = 2;
            r8[r0] = r6;
            r11 = r6;
          case 374:
            r6 = r8[3];
            if (!(r6 === r11)) { block = 404; continue; }
            r6 = r8[4];
            if (!(r6 === r10)) { block = 404; continue; }
            r6 = r8[5];
            if (!(r6 === r9)) { block = 404; continue; }
            r6 = r8[6];
            block = 502; continue;
          case 404:
            r7 = r15[3];
            r13 = r7.jsx;
            r7 = r15[2];
            r12 = r7.View;
            r7 = {style: null, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: null};
            r15 = r15[9];
            r15 = r15.strip;
            r7.style = r15;
            r15 = r11.map;
            r14 = make28944(r14);
            r14 = Reflect.apply(r15, r11, [r14]);
            r7.children = r14;
            r7 = Reflect.apply(r13, r2, [r12, r7]);
            r0 = 3;
            r8[r0] = r11;
            r0 = 4;
            r8[r0] = r10;
            r0 = 5;
            r8[r0] = r9;
            r0 = 6;
            r8[r0] = r7;
            r6 = r7;
          case 502:
            return r6;
        }
      }
    }, env);
  }

  // F18276 · _temp
  function make18276(env) {
    return H.capture(function _temp(arg1) {
      return arg1.ms;
    }, env);
  }

  // F28944
  function make28944(env) {
    return H.capture(function fn28944(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg1;
            if (typeof r3 === "undefined") { block = 115; continue; }
            r4 = r2[0];
            r1 = null;
            r0 = false;
            r6 = null;
            if (r4 === r0) { block = 31; continue; }
            r6 = r3;
          case 31:
            r5 = env.p;
            r4 = r2[1];
            r7 = r5[0];
            r5 = r5[1];
            r5 = r5[4];
            r0 = void 0;
            r5 = Reflect.apply(r7, r0, [r5]);
            r5 = r5.latencyQuality;
            if (!(r6 == r1)) { block = 69; continue; }
            r6 = void 0;
          case 69:
            r6 = Reflect.apply(r5, r0, [r6]);
            r5 = "good";
            if (r6 === r5) { block = 107; continue; }
            r5 = "poor";
            if (r6 === r5) { block = 99; continue; }
            r8 = r4.textMuted;
            block = 113; continue;
          case 99:
            r8 = r4.warn;
            block = 113; continue;
          case 107:
            r8 = r4.success;
          case 113:
            block = 124; continue;
          case 115:
            r2 = r2[1];
            r8 = r2.border;
          case 124:
            r2 = env.p;
            r4 = r2[3];
            r5 = r4.jsx;
            r4 = r2[2];
            r4 = r4.View;
            r2 = r2[9];
            r7 = r2.cell;
            r6 = [];
            r6[0] = r7;
            r7 = {backgroundColor: null};
            r7.backgroundColor = r8;
            r6[1] = r7;
            r7 = null;
            if (!(typeof r3 === "undefined")) { block = 193; continue; }
            r7 = r2.empty;
          case 193:
            r3 = arg2;
            r2 = {style: null};
            r6[2] = r7;
            r2.style = r6;
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r4, r2, r3]);
            return r2;
        }
      }
    }, env);
  }

  return make2775(void 0);
};
