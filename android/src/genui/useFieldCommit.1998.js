// Metro 1998 · useFieldCommit
module.exports = function(H) {
  // F1999
  function make1999(env) {
    return H.capture(function module1998(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make14051(void 0);
      scope[10] = make14052(void 0);
      scope[11] = make14053(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.FieldLabel = make14058(scope);
      exports.GenuiFieldsProvider = make14050(scope);
      exports.fieldId = make14055(scope);
      exports.textOfField = make14057(void 0);
      exports.useFieldCommit = make14060(scope);
      exports.useFieldSync = make14059(scope);
      exports.useGenuiFields = make14054(scope);
      exports.valuesEqual = make14056(void 0);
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
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const value10 = {get: null, set: null, all: null};
      value10.get = make14061(void 0);
      value10.set = make14062(void 0);
      value10.all = make14063(void 0);
      const get_createContext = value4.createContext;
      const value11 = get_createContext(value10);
      scope[6] = value11;
      scope[7] = "dsh.mobile.genui.fields.v1.";
      scope[8] = 8000;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {fieldLabel: null};
      const value13 = {minWidth: 0};
      value12.fieldLabel = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[12] = value14;
      return void 0;
    }, env);
  }

  // F14050 · GenuiFieldsProvider
  function make14050(env) {
    return H.capture(function GenuiFieldsProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r7 = arg1;
            r8 = r5[0];
            r6 = r5[1];
            r6 = r6[6];
            r2 = void 0;
            r6 = Reflect.apply(r8, r2, [r6]);
            r6 = r6.c;
            r0 = 22;
            r6 = Reflect.apply(r6, r2, [r0]);
            r8 = r7.children;
            r9 = r7.initial;
            r4[0] = r9;
            r14 = r7.storageKey;
            r4[1] = r14;
            r7 = r6[0];
            if (!(r7 === r9)) { block = 80; continue; }
            r10 = r6[1];
            block = 101; continue;
          case 80:
            r7 = make24757(r4);
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r7;
            r10 = r7;
          case 101:
            r9 = r5[2];
            r7 = r9.useState;
            r7 = Reflect.apply(r7, r2, [r10]);
            r12 = r7;
            r10 = H.begin(r12);
            r7 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r7 = r10;
            r1 = r7 === r2;
            r7 = void 0;
            if (r1) { block = 143; continue; }
            r7 = r11;
          case 143:
            r4[2] = r7;
            r11 = void 0;
            if (r1) { block = 177; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r3 = r13 === r2;
            r11 = void 0;
            r1 = r3;
            if (r3) { block = 177; continue; }
            r11 = r12;
            r1 = r3;
          case 177:
            r4[3] = r11;
            if (r1) { block = 187; continue; }
            H.close(r10, false);
          case 187:
            r10 = r9.useRef;
            r1 = false;
            r10 = Reflect.apply(r10, r2, [r1]);
            r4[4] = r10;
            r11 = r9.useRef;
            r10 = "";
            r10 = Reflect.apply(r11, r2, [r10]);
            r4[5] = r10;
            r10 = r6[2];
            if (!(r10 === r14)) { block = 239; continue; }
            r12 = r6[3];
            r11 = r6[4];
            block = 279; continue;
          case 239:
            r10 = make24758(r4);
            r13 = [];
            r13[0] = r14;
            r0 = 2;
            r6[r0] = r14;
            r0 = 3;
            r6[r0] = r10;
            r0 = 4;
            r6[r0] = r13;
            r11 = r13;
            r12 = r10;
          case 279:
            r10 = r9.useEffect;
            r10 = Reflect.apply(r10, r2, [r12, r11]);
            r10 = r6[5];
            if (!(r10 === r14)) { block = 316; continue; }
            r10 = r6[6];
            if (!(r10 === r7)) { block = 316; continue; }
            r12 = r6[7];
            r11 = r6[8];
            block = 367; continue;
          case 316:
            r10 = make24759(r4);
            r13 = [];
            r13[0] = r14;
            r13[1] = r7;
            r0 = 5;
            r6[r0] = r14;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r10;
            r0 = 8;
            r6[r0] = r13;
            r11 = r13;
            r12 = r10;
          case 367:
            r10 = r9.useEffect;
            r10 = Reflect.apply(r10, r2, [r12, r11]);
            r10 = r6[9];
            if (!(r10 === r7)) { block = 392; continue; }
            r11 = r6[10];
            block = 414; continue;
          case 392:
            r10 = make24760(r4);
            r0 = 9;
            r6[r0] = r7;
            r0 = 10;
            r6[r0] = r10;
            r11 = r10;
          case 414:
            r12 = r6[11];
            r10 = globalThis;
            r14 = H.globalValue("Symbol");
            r13 = r14.for;
            r10 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r13, r14, [r10]);
            if (r12 === r10) { block = 450; continue; }
            r12 = r6[11];
            block = 465; continue;
          case 450:
            r10 = make24761(r4);
            r0 = 11;
            r6[r0] = r10;
            r12 = r10;
          case 465:
            r10 = r6[12];
            if (!(r10 === r7)) { block = 479; continue; }
            r10 = r6[13];
            block = 501; continue;
          case 479:
            r4 = make24762(r4);
            r0 = 12;
            r6[r0] = r7;
            r0 = 13;
            r6[r0] = r4;
            r10 = r4;
          case 501:
            r4 = r6[14];
            if (!(r4 === r11)) { block = 523; continue; }
            r4 = r6[15];
            if (!(r4 === r10)) { block = 523; continue; }
            r7 = r6[16];
            block = 569; continue;
          case 523:
            r4 = {get: null, set: null, all: null};
            r4.get = r11;
            r4.set = r12;
            r4.all = r10;
            r0 = 14;
            r6[r0] = r11;
            r0 = 15;
            r6[r0] = r10;
            r0 = 16;
            r6[r0] = r4;
            r7 = r4;
          case 569:
            r4 = r6[17];
            if (!(r4 === r8)) { block = 591; continue; }
            r4 = r6[18];
            if (!(r4 === r7)) { block = 591; continue; }
            r4 = r6[19];
            block = 684; continue;
          case 591:
            r10 = r6[20];
            if (!(r10 === r7)) { block = 605; continue; }
            r11 = r6[21];
            block = 632; continue;
          case 605:
            r10 = {value: null};
            r10.value = r7;
            r0 = 20;
            r6[r0] = r7;
            r0 = 21;
            r6[r0] = r10;
            r11 = r10;
          case 632:
            r10 = r9.default;
            r9 = r10.createElement;
            r5 = r5[6];
            r5 = r5.Provider;
            r5 = Reflect.apply(r9, r10, [r5, r11, r8]);
            r0 = 17;
            r6[r0] = r8;
            r0 = 18;
            r6[r0] = r7;
            r0 = 19;
            r6[r0] = r5;
            r4 = r5;
          case 684:
            return r4;
        }
      }
    }, env);
  }

  // F14051 · _temp3
  function make14051(env) {
    return H.capture(function _temp3() {
      return void 0;
    }, env);
  }

  // F14052 · _temp2
  function make14052(env) {
    return H.capture(function _temp2() {
      return void 0;
    }, env);
  }

  // F14053 · _temp
  function make14053(env) {
    return H.capture(function _temp(arg1) {
      return typeof arg1 === "string";
    }, env);
  }

  // F14054 · useGenuiFields
  function make14054(env) {
    return H.capture(function useGenuiFields() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[6];
      return get_useContext(value2);
    }, env);
  }

  // F14055 · fieldId
  function make14055(env) {
    return H.capture(function fieldId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = arg1;
      r5 = r2[0];
      r4 = r2[1];
      r2 = r4[7];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r6 = r2.asString;
      r2 = r3.props;
      r2 = r2.id;
      r2 = Reflect.apply(r6, r0, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r4 = r4[7];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.asString;
        r4 = r3.props;
        r4 = r4.name;
        r2 = Reflect.apply(r5, r0, [r4]);
      }
      if (!(!(r2 == r1))) {
        r2 = r3.key;
      }
      return r2;
    }, env);
  }

  // F14056 · valuesEqual
  function make14056(env) {
    return H.capture(function valuesEqual(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r4 = arg1;
            r1 = arg2;
            r2[0] = r1;
            if (r4 === r1) { block = 96; continue; }
            r3 = globalThis;
            r6 = H.globalValue("Array");
            r5 = r6.isArray;
            r5 = Reflect.apply(r5, r6, [r4]);
            if (!r5) { block = 57; continue; }
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r1]);
            if (r3) { block = 61; continue; }
          case 57:
            r0 = false;
            return r0;
          case 61:
            r3 = r4.length;
            r1 = r1.length;
            r1 = r3 === r1;
            if (!r1) { block = 94; continue; }
            r3 = r4.every;
            r2 = make24763(r2);
            r1 = Reflect.apply(r3, r4, [r2]);
          case 94:
            return r1;
          case 96:
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F14057 · textOfField
  function make14057(env) {
    return H.capture(function textOfField(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            if (typeof r1 === "string") { block = 59; continue; }
            if (!(typeof r1 === "number")) { block = 40; continue; }
            r2 = globalThis;
            r4 = H.globalValue("Number");
            r3 = r4.isFinite;
            r3 = Reflect.apply(r3, r4, [r1]);
            if (r3) { block = 44; continue; }
          case 40:
            r0 = void 0;
            return r0;
          case 44:
            r2 = H.globalValue("String");
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r1]);
            return r2;
          case 59:
            return r1;
        }
      }
    }, env);
  }

  // F14058 · FieldLabel
  function make14058(env) {
    return H.capture(function FieldLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r11 = r13[0];
            r10 = r13[1];
            r3 = r10[6];
            r1 = void 0;
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.c;
            r0 = 3;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r6 = r3.label;
            r3 = r10[8];
            r3 = Reflect.apply(r11, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r7 = r3.colors;
            if (r6) { block = 73; continue; }
            r2 = null;
            return r2;
          case 73:
            r4 = r5[0];
            r3 = r7.textSecondary;
            if (!(r4 === r3)) { block = 103; continue; }
            r3 = r5[1];
            if (!(r3 === r6)) { block = 103; continue; }
            r3 = r5[2];
            block = 228; continue;
          case 103:
            r12 = r13[5];
            r9 = r12.jsx;
            r4 = r13[3];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r13 = r13[12];
            r13 = r13.fieldLabel;
            r4.style = r13;
            r12 = r12.jsx;
            r10 = r10[9];
            r10 = Reflect.apply(r11, r1, [r10]);
            r11 = r10.GenuiRichText;
            r10 = {content: null, size: 13, color: null};
            r10.content = r6;
            r13 = r7.textSecondary;
            r10.color = r13;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r4.children = r10;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r7 = r7.textSecondary;
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r0 = 2;
            r5[r0] = r4;
            r3 = r4;
          case 228:
            return r3;
        }
      }
    }, env);
  }

  // F14059 · useFieldSync
  function make14059(env) {
    return H.capture(function useFieldSync(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[6];
      const value3 = get_useContext(value2);
      scope[1] = value3;
      const get_useRef = value.useRef;
      const get_get = value3.get;
      const value4 = Reflect.apply(get_get, value3, [arg1]);
      const value5 = get_useRef(value4);
      scope[2] = value5;
      const get_useRef2 = value.useRef;
      const value6 = get_useRef2(arg2);
      scope[3] = value6;
      value6.current = arg2;
      const get_useEffect = value.useEffect;
      const value7 = [];
      value7[0] = value3;
      value7[1] = arg1;
      const value8 = make24764(scope);
      get_useEffect(value8, value7);
      const get_useCallback = value.useCallback;
      const value9 = [];
      const value10 = make24765(scope);
      return get_useCallback(value10, value9);
    }, env);
  }

  // F14060 · useFieldCommit
  function make14060(env) {
    return H.capture(function useFieldCommit(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r2 = H.scope(env);
            r10 = arg1;
            r3 = arg2;
            r2[0] = r3;
            r11 = r5[0];
            r9 = r5[1];
            r4 = r9[6];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 14;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r9[9];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useGenuiActions;
            r7 = Reflect.apply(r6, r1, []);
            r2[1] = r7;
            r6 = r5[2];
            r8 = r6.useContext;
            r5 = r5[6];
            r5 = Reflect.apply(r8, r1, [r5]);
            r12 = r4[0];
            r8 = r10.props;
            r8 = r8.action;
            if (!(r12 === r8)) { block = 114; continue; }
            r8 = r4[1];
            block = 169; continue;
          case 114:
            r9 = r9[7];
            r9 = Reflect.apply(r11, r1, [r9]);
            r11 = r9.asString;
            r9 = r10.props;
            r9 = r9.action;
            r9 = Reflect.apply(r11, r1, [r9]);
            r10 = r10.props;
            r10 = r10.action;
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r9;
            r8 = r9;
          case 169:
            r2[2] = r8;
            r9 = r4[2];
            if (!(r9 === r3)) { block = 195; continue; }
            r9 = r4[3];
            if (!(r9 === r5)) { block = 195; continue; }
            r9 = r4[4];
            block = 229; continue;
          case 195:
            r10 = r5.get;
            r10 = Reflect.apply(r10, r5, [r3]);
            r0 = 2;
            r4[r0] = r3;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r10;
            r9 = r10;
          case 229:
            r6 = r6.useRef;
            r6 = Reflect.apply(r6, r1, [r9]);
            r2[3] = r6;
            r6 = r4[5];
            if (!(r6 === r8)) { block = 273; continue; }
            r6 = r4[6];
            if (!(r6 === r7)) { block = 273; continue; }
            r6 = r4[7];
            if (!(r6 === r3)) { block = 273; continue; }
            r6 = r4[8];
            block = 309; continue;
          case 273:
            r2 = make24766(r2);
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r3;
            r0 = 8;
            r4[r0] = r2;
            r6 = r2;
          case 309:
            r2 = r4[9];
            if (!(r2 === r8)) { block = 347; continue; }
            r2 = r4[10];
            if (!(r2 === r7)) { block = 347; continue; }
            r2 = r4[11];
            if (!(r2 === r6)) { block = 347; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 347; continue; }
            r2 = r4[13];
            block = 411; continue;
          case 347:
            r3 = {actions: null, fields: null, action: null, commit: null};
            r3.actions = r7;
            r3.fields = r5;
            r3.action = r8;
            r3.commit = r6;
            r0 = 9;
            r4[r0] = r8;
            r0 = 10;
            r4[r0] = r7;
            r0 = 11;
            r4[r0] = r6;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r3;
            r2 = r3;
          case 411:
            return r2;
        }
      }
    }, env);
  }

  // F14061 · get
  function make14061(env) {
    return H.capture(function get() {
      return void 0;
    }, env);
  }

  // F14062 · set
  function make14062(env) {
    return H.capture(function set() {
      return void 0;
    }, env);
  }

  // F14063 · all
  function make14063(env) {
    return H.capture(function all() {
      return {};
    }, env);
  }

  // F24757 · t1
  function make24757(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = {};
      }
      r1 = {};
      r4 = r1;
      r3 = r2;
      r2 = H.spread(r4, r3);
      return r1;
    }, env);
  }

  // F24758 · t2
  function make24758(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r8 = r1[1];
      if (r8) {
        r2 = r1[4];
        r1 = r2.current;
        if (!(r1)) {
          r1 = H.scope(env);
          r0 = true;
          r2.current = r0;
          r0 = false;
          r1[0] = r0;
          r2 = env.p;
          r3 = r2[4];
          r5 = r3.default;
          r4 = r5.getItem;
          r7 = r2[7];
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r6 = r3.concat;
          r3 = "";
          r3 = Reflect.apply(r6, r3, [r7, r8]);
          r5 = Reflect.apply(r4, r5, [r3]);
          r4 = r5.then;
          r3 = make32886(r1);
          r4 = Reflect.apply(r4, r5, [r3]);
          r3 = r4.catch;
          r2 = r2[10];
          r2 = Reflect.apply(r3, r4, [r2]);
          r1 = make32887(r1);
          return r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24759 · t4
  function make24759(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = r4[1];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r3 = globalThis;
      r5 = H.globalValue("Object");
      r2 = r5.keys;
      r7 = r4[2];
      r2 = Reflect.apply(r2, r5, [r7]);
      r2 = r2.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = H.scope(env);
        r6 = H.globalValue("JSON");
        r5 = r6.stringify;
        r5 = Reflect.apply(r5, r6, [r7]);
        r2[0] = r5;
        r6 = r5.length;
        r7 = env.p;
        r1 = r7[8];
        if (!(r6 > r1)) {
          r4 = r4[5];
          r4 = r4.current;
          if (!(r5 === r4)) {
            r4 = H.globalValue("setTimeout");
            r0 = 200;
            r1 = void 0;
            r3 = make32888(r2);
            r3 = Reflect.apply(r4, r1, [r3, r0]);
            r2[1] = r3;
            r2 = make32889(r2);
            return r2;
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24760 · t6
  function make24760(env) {
    return H.capture(function t6(arg1) {
      const value = env[2];
      return value[arg1];
    }, env);
  }

  // F24761 · t7
  function make24761(env) {
    return H.capture(function t7(arg1, arg2) {
      const scope = H.scope(null);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[3];
      const value2 = make32890(scope);
      return value(value2);
    }, env);
  }

  // F24762 · t8
  function make24762(env) {
    return H.capture(function t8() {
      const value = {};
      const value2 = env[2];
      H.spread(value, value2);
      return value;
    }, env);
  }

  // F24763
  function make24763(env) {
    return H.capture(function fn24763(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F24764
  function make24764(env) {
    return H.capture(function fn24764() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r4 = r1[1];
      r3 = r4.get;
      r2 = r1[0];
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r1[2];
      r5 = r2.current;
      r6 = H.scope(null);
      r6[0] = r5;
      r4 = true;
      if (!(r3 === r5)) {
        r7 = globalThis;
        r9 = H.globalValue("Array");
        r8 = r9.isArray;
        r8 = Reflect.apply(r8, r9, [r3]);
        r4 = false;
        if (r8) {
          r8 = H.globalValue("Array");
          r7 = r8.isArray;
          r7 = Reflect.apply(r7, r8, [r5]);
          r4 = false;
          if (r7) {
            r7 = r3.length;
            r5 = r5.length;
            r5 = r7 === r5;
            if (r5) {
              r7 = r3.every;
              r6 = make24763(r6);
              r5 = Reflect.apply(r7, r3, [r6]);
            }
            r4 = r5;
          }
        }
      }
      r0 = void 0;
      if (!(r4)) {
        r2.current = r3;
        r2 = r1[3];
        r1 = r2.current;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F24765
  function make24765(env) {
    return H.capture(function fn24765(arg1) {
      const value = env[2];
      value.current = arg1;
      return void 0;
    }, env);
  }

  // F24766 · t2
  function make24766(env) {
    return H.capture(function t2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = r6[2];
            if (!r4) { block = 17; continue; }
            r3 = r6[1];
            if (r3) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r5 = arg1;
            r1 = arg2;
            if (r1) { block = 142; continue; }
            r1 = r6[3];
            r9 = r1.current;
            r7 = H.scope(null);
            r7[0] = r5;
            r1 = true;
            if (r9 === r5) { block = 135; continue; }
            r2 = globalThis;
            r10 = H.globalValue("Array");
            r8 = r10.isArray;
            r8 = Reflect.apply(r8, r10, [r9]);
            r1 = false;
            if (!r8) { block = 135; continue; }
            r8 = H.globalValue("Array");
            r2 = r8.isArray;
            r2 = Reflect.apply(r2, r8, [r5]);
            r1 = false;
            if (!r2) { block = 135; continue; }
            r8 = r9.length;
            r2 = r5.length;
            r2 = r8 === r2;
            if (!r2) { block = 132; continue; }
            r8 = r9.every;
            r7 = make24763(r7);
            r2 = Reflect.apply(r8, r9, [r7]);
          case 132:
            r1 = r2;
          case 135:
            if (!r1) { block = 142; continue; }
            r0 = void 0;
            return r0;
          case 142:
            r1 = r6[3];
            r1.current = r5;
            r2 = r3.submit;
            r1 = {action: null, payload: null};
            r1.action = r4;
            r4 = {id: null, value: null};
            r6 = r6[0];
            r4.id = r6;
            r4.value = r5;
            r1.payload = r4;
            r1 = Reflect.apply(r2, r3, [r1]);
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F32886
  function make32886(env) {
    return H.capture(function fn32886(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r5 = arg1;
        if (r5) {
          r1 = env.p.p;
          r1 = H.scope(r1);
          r2 = globalThis;
          r4 = H.globalValue("JSON");
          r3 = r4.parse;
          r4 = Reflect.apply(r3, r4, [r5]);
          r1[0] = r4;
          if (r4) {
            if (!(!(typeof r4 === "object"))) {
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r2 = Reflect.apply(r2, r3, [r4]);
              if (!(r2)) {
                r2 = env.p;
                r2 = r2[3];
                r0 = void 0;
                r1 = make37049(r1);
                r1 = Reflect.apply(r2, r0, [r1]);
                return r0;
              }
            }
          }
          r0 = void 0;
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32887
  function make32887(env) {
    return H.capture(function fn32887() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F32888
  function make32888(env) {
    return H.capture(function fn32888() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      value.current = value2;
      const value3 = env.p.p;
      const value4 = value3[4];
      const get_default = value4.default;
      const get_setItem = get_default.setItem;
      const value5 = value3[7];
      const value6 = get_p[1];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value7 = Reflect.apply(get_concat, "", [value5, value6]);
      const value8 = Reflect.apply(get_setItem, get_default, [value7, value2]);
      const get_catch = value8.catch;
      const value9 = value3[9];
      Reflect.apply(get_catch, value8, [value9]);
      return void 0;
    }, env);
  }

  // F32889
  function make32889(env) {
    return H.capture(function fn32889() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[1];
      return global_clearTimeout(value);
    }, env);
  }

  // F32890
  function make32890(env) {
    return H.capture(function fn32890(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r11 = arg1;
            r10 = r8[0];
            r7 = r11[r10];
            r9 = r8[1];
            r3 = true;
            if (r7 === r9) { block = 141; continue; }
            r8 = globalThis;
            r13 = H.globalValue("Array");
            r12 = r13.isArray;
            r12 = Reflect.apply(r12, r13, [r7]);
            r3 = false;
            if (!r12) { block = 141; continue; }
            r12 = H.globalValue("Array");
            r8 = r12.isArray;
            r8 = Reflect.apply(r8, r12, [r9]);
            r3 = false;
            if (!r8) { block = 141; continue; }
            r12 = r7.length;
            r8 = r9.length;
            r3 = false;
            if (!(r12 === r8)) { block = 141; continue; }
            r8 = r7.length;
            r0 = 0;
            r6 = r0 < r8;
            r2 = 1;
            r3 = true;
            if (!r6) { block = 141; continue; }
          case 103:
            r12 = r7[r0];
            r8 = r9[r0];
            r1 = r0;
            r3 = false;
            if (!(r12 === r8)) { block = 141; continue; }
            r1 = r1 + r2;
            r8 = r7.length;
            r6 = r1 < r8;
            r0 = r1;
            r3 = true;
            if (r6) { block = 103; continue; }
          case 141:
            r7 = r11;
            if (r3) { block = 167; continue; }
            r8 = {};
            r15 = r8;
            r14 = r11;
            r11 = H.spread(r15, r14);
            H.own(r8, r10, r9, true);
            r7 = r8;
          case 167:
            return r7;
        }
      }
    }, env);
  }

  // F37049
  function make37049(env) {
    return H.capture(function fn37049(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r8 = void 0;
              r2 = void 0;
              r10 = void 0;
              r9 = void 0;
              r1 = {};
              r17 = r1;
              r16 = r0;
              r3 = H.spread(r17, r16);
              r2 = false;
              r7 = globalThis;
              r5 = H.globalValue("Object");
              r4 = r5.entries;
              r3 = env;
              r3 = r3[0];
              r3 = Reflect.apply(r4, r5, [r3]);
              r6 = r3;
              r4 = H.begin(r6);
              r3 = env.p;
            case 59:
              handler = -1;
              r11 = r6;
              step = H.next(r4); if (step) { r12 = step.value; } else { r4 = r12 = void 0; };
              r11 = r4;
              if (r11 === r8) { block = 261; continue; }
              handler = 254;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r8;
              r13 = void 0;
              if (r12) { block = 104; continue; }
              r13 = r15;
            case 104:
              handler = 254;
              r10 = r13;
              r13 = void 0;
              if (r12) { block = 137; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r8;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 137; continue; }
              r13 = r15;
              r12 = r14;
            case 137:
              handler = 254;
              r9 = r13;
              if (r12) { block = 146; continue; }
              H.close(r11, false);
            case 146:
              handler = 254;
              r11 = r10;
              r11 = r11 in r0;
              if (r11) { block = 249; continue; }
              r11 = r9;
              if (typeof r11 === "string") { block = 232; continue; }
              r11 = r9;
              if (typeof r11 === "number") { block = 232; continue; }
              r11 = r9;
              if (typeof r11 === "boolean") { block = 232; continue; }
              r13 = H.globalValue("Array");
              r12 = r13.isArray;
              r11 = r9;
              r11 = Reflect.apply(r12, r13, [r11]);
              if (!r11) { block = 244; continue; }
              r13 = r9;
              r12 = r13.every;
              r11 = r3[11];
              r11 = Reflect.apply(r12, r13, [r11]);
              if (!r11) { block = 244; continue; }
            case 232:
              handler = 254;
              r12 = r10;
              r11 = r9;
              r1[r12] = r11;
              r2 = true;
            case 244:
              handler = 254;
              block = 59; continue;
            case 249:
              handler = 254;
              block = 59; continue;
            case 254:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 261:
              handler = -1;
              if (!r2) { block = 267; continue; }
              r0 = r1;
            case 267:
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

  return make1999(void 0);
};
