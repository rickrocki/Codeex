// Metro 2617 · pickAllKeys
module.exports = function(H) {
  // F2618
  function make2618(env) {
    return H.capture(function module2617(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PICK_GAP = void 0;
      exports.PICK_MAX_TILE = void 0;
      exports.PICK_MIN_TILE = void 0;
      exports.pickAllKeys = make17650(void 0);
      exports.pickGridBox = make17646(void 0);
      exports.pickGridLayout = make17645(scope);
      exports.pickSelectedKeys = make17649(void 0);
      exports.selectPickKey = make17648(void 0);
      exports.togglePickSelection = make17647(void 0);
      exports.PICK_MIN_TILE = 64;
      scope[0] = 64;
      exports.PICK_MAX_TILE = 108;
      scope[1] = 108;
      exports.PICK_GAP = 8;
      scope[2] = 8;
      scope[3] = 4;
      return void 0;
    }, env);
  }

  // F17645 · pickGridLayout
  function make17645(env) {
    return H.capture(function pickGridLayout(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r4 = arguments[2];
            r2 = void 0;
            if (!(r4 === r2)) { block = 16; continue; }
            r4 = r13[2];
          case 16:
            r12 = arg1;
            r8 = arg2;
            r6 = 0;
            if (!(r12 > r6)) { block = 32; continue; }
            if (r8 > r6) { block = 96; continue; }
          case 32:
            r2 = r13[3];
            r5 = {tileSize: null, perRow: null, rows: null};
            r3 = r13[0];
            r5.tileSize = r3;
            r5.perRow = r2;
            r3 = r8 > r6;
            r6 = 0;
            if (!r3) { block = 90; continue; }
            r7 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.ceil;
            r1 = r8 / r2;
            r6 = Reflect.apply(r7, r9, [r1]);
          case 90:
            r5.rows = r6;
            return r5;
          case 96:
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r10 = H.globalValue("Math");
            r5 = r10.floor;
            r14 = r12 + r4;
            r2 = r13[0];
            r11 = r2 + r4;
            r1 = r14 / r11;
            r5 = Reflect.apply(r5, r10, [r1]);
            r1 = 2;
            r9 = Reflect.apply(r7, r9, [r1, r5]);
            r7 = H.globalValue("Math");
            r5 = r7.floor;
            r0 = 1;
            r0 = r9 - r0;
            r0 = r0 * r4;
            r0 = r12 - r0;
            r0 = r0 / r9;
            r11 = Reflect.apply(r5, r7, [r0]);
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r10 = H.globalValue("Math");
            r5 = r10.min;
            r3 = r13[1];
            r5 = Reflect.apply(r5, r10, [r3, r11]);
            r7 = Reflect.apply(r7, r9, [r2, r5]);
            r9 = H.globalValue("Math");
            r5 = r9.max;
            r11 = H.globalValue("Math");
            r10 = r11.floor;
            r12 = r12 + r4;
            r4 = r7 + r4;
            r4 = r12 / r4;
            r4 = Reflect.apply(r10, r11, [r4]);
            r5 = Reflect.apply(r5, r9, [r1, r4]);
            r4 = {tileSize: null, perRow: null, rows: null};
            r4.tileSize = r7;
            r4.perRow = r5;
            r7 = H.globalValue("Math");
            r6 = r7.ceil;
            r5 = r8 / r5;
            r5 = Reflect.apply(r6, r7, [r5]);
            r4.rows = r5;
            return r4;
        }
      }
    }, env);
  }

  // F17646 · pickGridBox
  function make17646(env) {
    return H.capture(function pickGridBox(arg1) {
      const value = {width: null, height: null, crop: "center"};
      value.width = arg1;
      value.height = arg1;
      return value;
    }, env);
  }

  // F17647 · togglePickSelection
  function make17647(env) {
    return H.capture(function togglePickSelection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r4 = arg1;
      r3 = arg2;
      r2[0] = r3;
      r1 = r4.includes;
      r1 = Reflect.apply(r1, r4, [r3]);
      if (!(r1)) {
        r1 = [];
        r5 = 0;
        r7 = r1;
        r6 = r4;
        r0 = H.append(r7, r6, r5);
        H.own(r1, r0, r3, true);
      } else {
        r3 = r4.filter;
        r2 = make28125(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F17648 · selectPickKey
  function make17648(env) {
    return H.capture(function selectPickKey(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = arg2;
      r1 = r3.includes;
      r1 = Reflect.apply(r1, r3, [r2]);
      if (!(r1)) {
        r1 = [];
        r4 = 0;
        r6 = r1;
        r5 = r3;
        r0 = H.append(r6, r5, r4);
        H.own(r1, r0, r2, true);
      } else {
        r2 = r3.slice;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F17649 · pickSelectedKeys
  function make17649(env) {
    return H.capture(function pickSelectedKeys(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_filter = arg1.filter;
      const value = make28126(scope);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const get_map = value2.map;
      const value3 = make28127(void 0);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F17650 · pickAllKeys
  function make17650(env) {
    return H.capture(function pickAllKeys(arg1) {
      const get_map = arg1.map;
      const value = make28128(void 0);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F28125
  function make28125(env) {
    return H.capture(function fn28125(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F28126
  function make28126(env) {
    return H.capture(function fn28126(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      const get_key = arg1.key;
      return Reflect.apply(get_includes, value, [get_key]);
    }, env);
  }

  // F28127
  function make28127(env) {
    return H.capture(function fn28127(arg1) {
      return arg1.key;
    }, env);
  }

  // F28128
  function make28128(env) {
    return H.capture(function fn28128(arg1) {
      return arg1.key;
    }, env);
  }

  return make2618(void 0);
};
