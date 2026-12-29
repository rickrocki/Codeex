// Metro 2031 · csvField
module.exports = function(H) {
  // F2032
  function make2032(env) {
    return H.capture(function module2031(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make14363(scope);
      const fn_csvField = make14367(void 0);
      scope[4] = fn_csvField;
      scope[11] = make14369(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CSV_BOM = void 0;
      exports.TABLE_CSV_FILENAME = void 0;
      exports.cellText = make14364(scope);
      exports.csvField = fn_csvField;
      exports.tableColumnWidths = make14370(scope);
      exports.tableCsv = make14368(scope);
      exports.tableMatrix = make14365(scope);
      exports.tablePlainText = make14366(scope);
      exports.CSV_BOM = "﻿";
      scope[2] = "﻿";
      exports.TABLE_CSV_FILENAME = "table.csv";
      const value2 = new RegExp("[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]", "u");
      scope[5] = value2;
      scope[6] = 15;
      const get_4 = 8.4;
      scope[7] = get_4;
      scope[8] = 28;
      scope[9] = 96;
      scope[10] = 340;
      return void 0;
    }, env);
  }

  // F14363 · inlineText
  function make14363(env) {
    return H.capture(function inlineText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r11 = void 0;
              r12 = void 0;
              r0 = "";
              r10 = arg1;
              r2 = H.begin(r10);
              r9 = "img";
              r8 = "link";
              r7 = "del";
              r6 = "em";
              r5 = "strong";
              r4 = "math";
              r3 = "code";
              r1 = "text";
            case 51:
              handler = -1;
              r14 = r10;
              step = H.next(r2); if (step) { r14 = step.value; } else { r2 = r14 = void 0; };
              r15 = r2;
              if (r15 === r11) { block = 174; continue; }
              handler = 167;
              r12 = r14;
              r14 = r14.t;
              if (r1 === r14) { block = 150; continue; }
              if (r3 === r14) { block = 150; continue; }
              if (r4 === r14) { block = 150; continue; }
              if (r5 === r14) { block = 123; continue; }
              if (r6 === r14) { block = 123; continue; }
              if (r7 === r14) { block = 123; continue; }
              if (r8 === r14) { block = 123; continue; }
              if (!(r9 === r14)) { block = 165; continue; }
              r15 = r0;
              r14 = r12;
              r14 = r14.alt;
              r0 = r15 + r14;
              block = 165; continue;
            case 123:
              handler = 167;
              r15 = r0;
              r16 = r13[3];
              r14 = r12;
              r14 = r14.kids;
              r14 = Reflect.apply(r16, r11, [r14]);
              r0 = r15 + r14;
              block = 165; continue;
            case 150:
              handler = 167;
              r15 = r0;
              r14 = r12;
              r14 = r14.s;
              r0 = r15 + r14;
            case 165:
              handler = 167;
              block = 51; continue;
            case 167:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 174:
              handler = -1;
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

  // F14364 · cellText
  function make14364(env) {
    return H.capture(function cellText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      if (!(r3)) {
        r1 = "";
        return r1;
      }
      r1 = env;
      r2 = r1[3];
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.tokenize;
      r1 = Reflect.apply(r1, r0, [r3]);
      r4 = Reflect.apply(r2, r0, [r1]);
      r3 = r4.replace;
      r2 = " ";
      r1 = new RegExp("\\s*\\n\\s*", "g");
      r2 = Reflect.apply(r3, r4, [r1, r2]);
      r1 = r2.trim;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F14365 · tableMatrix
  function make14365(env) {
    return H.capture(function tableMatrix(arg1, arg2) {
      const scope = H.scope(env);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_length = arg1.length;
      const value = [];
      value[0] = get_length;
      const get_map = arg2.map;
      const value2 = make25122(void 0);
      const value3 = Reflect.apply(get_map, arg2, [value2]);
      const value4 = H.append(value, value3, 1);
      H.own(value, value4, 0, true);
      const value5 = Reflect.apply(get_max, global_Math, value);
      scope[0] = value5;
      const scope2 = H.scope(env);
      scope2[0] = arg1;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value6 = {length: null};
      value6.length = value5;
      const value7 = make33004(scope2);
      const value8 = Reflect.apply(get_from, global_Array, [value6, value7]);
      const value9 = [];
      value9[0] = value8;
      const get_map2 = arg2.map;
      const fn_normalize = make25123(scope);
      const value10 = Reflect.apply(get_map2, arg2, [fn_normalize]);
      H.append(value9, value10, 1);
      return value9;
    }, env);
  }

  // F14366 · tablePlainText
  function make14366(env) {
    return H.capture(function tablePlainText(arg1, arg2) {
      const scope = H.scope(env);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_length = arg1.length;
      const value = [];
      value[0] = get_length;
      const get_map = arg2.map;
      const value2 = make25122(void 0);
      const value3 = Reflect.apply(get_map, arg2, [value2]);
      const value4 = H.append(value, value3, 1);
      H.own(value, value4, 0, true);
      const value5 = Reflect.apply(get_max, global_Math, value);
      scope[0] = value5;
      const scope2 = H.scope(env);
      scope2[0] = arg1;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value6 = {length: null};
      value6.length = value5;
      const value7 = make33004(scope2);
      const value8 = Reflect.apply(get_from, global_Array, [value6, value7]);
      const value9 = [];
      value9[0] = value8;
      const get_map2 = arg2.map;
      const fn_normalize = make25123(scope);
      const value10 = Reflect.apply(get_map2, arg2, [fn_normalize]);
      H.append(value9, value10, 1);
      const get_map3 = value9.map;
      const value11 = make25124(void 0);
      const value12 = Reflect.apply(get_map3, value9, [value11]);
      const get_join = value12.join;
      return Reflect.apply(get_join, value12, ["\n"]);
    }, env);
  }

  // F14367 · csvField
  function make14367(env) {
    return H.capture(function csvField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r1 = new RegExp("[\",\\r\\n]", "");
      r0 = r1.test;
      r0 = Reflect.apply(r0, r1, [r3]);
      if (!(r0)) {
        return r3;
      }
      r2 = r3.replace;
      r1 = "\"\"";
      r0 = new RegExp("\"", "g");
      r2 = Reflect.apply(r2, r3, [r0, r1]);
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r1 = r0.concat;
      r0 = "\"";
      r0 = Reflect.apply(r1, r0, [r2, r0]);
      return r0;
    }, env);
  }

  // F14368 · tableCsv
  function make14368(env) {
    return H.capture(function tableCsv(arg1, arg2) {
      const scope = H.scope(env);
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_length = arg1.length;
      const value = [];
      value[0] = get_length;
      const get_map = arg2.map;
      const value2 = make25122(void 0);
      const value3 = Reflect.apply(get_map, arg2, [value2]);
      const value4 = H.append(value, value3, 1);
      H.own(value, value4, 0, true);
      const value5 = Reflect.apply(get_max, global_Math, value);
      scope[0] = value5;
      const scope2 = H.scope(env);
      scope2[0] = arg1;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value6 = {length: null};
      value6.length = value5;
      const value7 = make33004(scope2);
      const value8 = Reflect.apply(get_from, global_Array, [value6, value7]);
      const value9 = [];
      value9[0] = value8;
      const get_map2 = arg2.map;
      const fn_normalize = make25123(scope);
      const value10 = Reflect.apply(get_map2, arg2, [fn_normalize]);
      H.append(value9, value10, 1);
      const get_map3 = value9.map;
      const value11 = make25125(env);
      const value12 = Reflect.apply(get_map3, value9, [value11]);
      const get_join = value12.join;
      const value13 = Reflect.apply(get_join, value12, ["\r\n"]);
      const value14 = env[2];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value14, value13, "\r\n"]);
    }, env);
  }

  // F14369 · textWidth
  function make14369(env) {
    return H.capture(function textWidth(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 13:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 70; continue; }
              handler = 63;
              r6 = r0;
              r7 = r4[5];
              r5 = r7.test;
              r5 = Reflect.apply(r5, r7, [r8]);
              if (r5) { block = 53; continue; }
              r5 = r4[7];
              block = 57; continue;
            case 53:
              handler = 63;
              r5 = r4[6];
            case 57:
              handler = 63;
              r0 = r6 + r5;
              block = 13; continue;
            case 63:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 70:
              handler = -1;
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

  // F14370 · tableColumnWidths
  function make14370(env) {
    return H.capture(function tableColumnWidths(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r4 = arg1;
      r3[0] = r4;
      r5 = arguments[1];
      r7 = void 0;
      if (!(!(r5 === r7))) {
        r6 = env;
        r5 = r6[8];
      }
      r3[1] = r5;
      r4 = r4[0];
      r1 = null;
      r2 = r4 == r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r4.length;
      }
      if (!(!(r7 == r1))) {
        r7 = 0;
      }
      r4 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.from;
      r4 = {length: null};
      r4.length = r7;
      r3 = make25126(r3);
      r3 = Reflect.apply(r5, r6, [r4, r3]);
      return r3;
    }, env);
  }

  // F25122
  function make25122(env) {
    return H.capture(function fn25122(arg1) {
      return arg1.length;
    }, env);
  }

  // F25123 · normalize
  function make25123(env) {
    return H.capture(function normalize(arg1) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = {length: null};
      const value2 = env[0];
      value.length = value2;
      const value3 = make33004(scope);
      return Reflect.apply(get_from, global_Array, [value, value3]);
    }, env);
  }

  // F25124
  function make25124(env) {
    return H.capture(function fn25124(arg1) {
      const get_join = arg1.join;
      return Reflect.apply(get_join, arg1, ["\t"]);
    }, env);
  }

  // F25125
  function make25125(env) {
    return H.capture(function fn25125(arg1) {
      const get_map = arg1.map;
      const value = env[4];
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_join = value2.join;
      return Reflect.apply(get_join, value2, [","]);
    }, env);
  }

  // F25126
  function make25126(env) {
    return H.capture(function fn25126(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r9 = arg2;
              r5 = 0;
              r0 = r1[0];
              r8 = r0;
              r3 = H.begin(r8);
              r7 = void 0;
              r6 = "";
              r4 = globalThis;
              r0 = env.p;
              r2 = null;
            case 31:
              handler = -1;
              r10 = r8;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r7) { block = 94; continue; }
              handler = 87;
              r13 = H.globalValue("Math");
              r12 = r13.max;
              r11 = r5;
              r14 = r0[11];
              r10 = r10[r9];
              if (!(r10 == r2)) { block = 74; continue; }
              r10 = r6;
            case 74:
              handler = 87;
              r10 = Reflect.apply(r14, r7, [r10]);
              r5 = Reflect.apply(r12, r13, [r11, r10]);
              block = 31; continue;
            case 87:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 94:
              handler = -1;
              r3 = H.globalValue("Math");
              r2 = r3.ceil;
              r1 = r1[1];
              r1 = r5 + r1;
              r6 = Reflect.apply(r2, r3, [r1]);
              r3 = H.globalValue("Math");
              r2 = r3.min;
              r1 = r0[10];
              r5 = H.globalValue("Math");
              r4 = r5.max;
              r0 = r0[9];
              r0 = Reflect.apply(r4, r5, [r0, r6]);
              r0 = Reflect.apply(r2, r3, [r1, r0]);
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

  // F33004
  function make33004(env) {
    return H.capture(function fn33004(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[0];
      r1 = arg2;
      r4 = r2[r1];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r1 = "";
      if (r4) {
        r2 = env.p;
        r3 = r2[3];
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r5, r0, [r2]);
        r2 = r2.tokenize;
        r2 = Reflect.apply(r2, r0, [r4]);
        r5 = Reflect.apply(r3, r0, [r2]);
        r4 = r5.replace;
        r3 = " ";
        r2 = new RegExp("\\s*\\n\\s*", "g");
        r3 = Reflect.apply(r4, r5, [r2, r3]);
        r2 = r3.trim;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  return make2032(void 0);
};
