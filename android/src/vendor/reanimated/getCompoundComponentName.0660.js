// Metro 660 · getCompoundComponentName
module.exports = function(H) {
  // F661
  function make661(env) {
    return H.capture(function module660(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make6190(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getCompoundComponentName = make6191(void 0);
      exports.getPropsBuilder = make6192(scope);
      exports.getSeparatelyInterpolatedNestedProperties = make6194(scope);
      exports.isSupportedStyleProp = make6189(scope);
      exports.registerComponentPropsBuilder = make6193(scope);
      const global_Set = H.globalValue("Set");
      const value2 = ["backgroundImage", "experimental_backgroundImage", "boxShadow", "shadowOffset", "textShadowOffset", "transformOrigin"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      const global_Map = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const value7 = [];
      scope[4] = value7;
      const global_Set2 = H.globalValue("Set");
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value8 = dependencies[0];
      const imported = metroRequire(value8);
      const get_STYLE_PROPERTIES_CONFIG = imported.STYLE_PROPERTIES_CONFIG;
      const value9 = Reflect.apply(get_keys, global_Object2, [get_STYLE_PROPERTIES_CONFIG]);
      const value10 = Reflect.construct(global_Set2, [value9]);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[5] = value11;
      return void 0;
    }, env);
  }

  // F6189 · isSupportedStyleProp
  function make6189(env) {
    return H.capture(function isSupportedStyleProp(arg1) {
      "use strict";
      const value = env[5];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F6190 · findEntry
  function make6190(env) {
    return H.capture(function findEntry(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = arg1;
              r7 = void 0;
              r9 = void 0;
              r2 = void 0;
              r1 = r8.split;
              r0 = "$";
              r3 = Reflect.apply(r1, r8, [r0]);
              r1 = r3;
              r0 = H.begin(r1);
              step = H.next(r0); if (step) { r3 = step.value; } else { r0 = r3 = void 0; };
              r1 = r0;
              r1 = r1 === r7;
              r6 = void 0;
              if (r1) { block = 50; continue; }
              r6 = r3;
            case 50:
              handler = -1;
              if (r1) { block = 56; continue; }
              H.close(r0, false);
            case 56:
              handler = -1;
              r3 = env;
              r5 = r3[3];
              r0 = r5.get;
              r0 = Reflect.apply(r0, r5, [r8]);
              r1 = null;
              if (!(r0 == r1)) { block = 89; continue; }
              r4 = r5.get;
              r0 = Reflect.apply(r4, r5, [r6]);
            case 89:
              handler = -1;
              if (r0) { block = 221; continue; }
              r4 = r3[4];
              r5 = r4;
              r3 = H.begin(r5);
              r4 = globalThis;
            case 107:
              handler = -1;
              r10 = r5;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r11 = r3;
              if (r11 === r7) { block = 219; continue; }
              handler = 212;
              r11 = r10.matcher;
              r9 = r11;
              r2 = r10.entry;
              r10 = H.globalValue("RegExp");
              r10 = r11 instanceof r10;
              r12 = r9;
              if (r10) { block = 170; continue; }
              r10 = Reflect.apply(r12, r7, [r8]);
              if (r10) { block = 168; continue; }
              r11 = r9;
              r10 = Reflect.apply(r11, r7, [r6]);
            case 168:
              handler = 212;
              block = 199; continue;
            case 170:
              handler = 212;
              r11 = r12.test;
              r11 = Reflect.apply(r11, r12, [r8]);
              if (r11) { block = 196; continue; }
              r13 = r9;
              r12 = r13.test;
              r11 = Reflect.apply(r12, r13, [r6]);
            case 196:
              handler = 212;
              r10 = r11;
            case 199:
              handler = 212;
              if (r10) { block = 204; continue; }
              block = 107; continue;
            case 204:
              handler = -1;
              r4 = r3;
              H.close(r4, false);
              return r2;
            case 212:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 219:
              handler = -1;
              return r1;
            case 221:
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

  // F6191 · getCompoundComponentName
  function make6191(env) {
    return H.capture(function getCompoundComponentName(arg1, arg2) {
      "use strict";
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "$", arg2]);
    }, env);
  }

  // F6192 · getPropsBuilder
  function make6192(env) {
    return H.capture(function getPropsBuilder(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r6 = r5[6];
      r0 = 0;
      r4 = arg1;
      r6 = Reflect.apply(r6, r0, [r4]);
      r2 = null;
      r3 = r6 == r2;
      r1 = void 0;
      r4 = void 0;
      if (!(r3)) {
        r4 = r6.builder;
      }
      if (!(!(r4 == r2))) {
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[1];
        r5 = Reflect.apply(r6, r1, [r5]);
        r4 = r5.stylePropsBuilder;
      }
      return r4;
    }, env);
  }

  // F6193 · registerComponentPropsBuilder
  function make6193(env) {
    return H.capture(function registerComponentPropsBuilder(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[2];
            r2 = void 0;
            if (!(r6 === r2)) { block = 11; continue; }
            r6 = {};
          case 11:
            r4 = env;
            r8 = arg2;
            r7 = r8;
            r9 = H.keys(r7); r0 = 0; r1 = r9 && r9.length;
            if (r9 === void 0) { block = 56; continue; }
          case 28:
            r5 = r9[r0++];
            if (r5 === void 0) { block = 56; continue; }
            r12 = r5;
            r11 = r4[5];
            r10 = r11.add;
            r10 = Reflect.apply(r10, r11, [r12]);
            block = 28; continue;
          case 56:
            r7 = {builder: null, separatelyInterpolatedNestedProperties: null};
            r9 = r4[0];
            r5 = r4[1];
            r5 = r5[1];
            r5 = Reflect.apply(r9, r2, [r5]);
            r5 = r5.createNativePropsBuilder;
            r5 = Reflect.apply(r5, r2, [r8]);
            r7.builder = r5;
            r5 = r6.separatelyInterpolatedNestedProperties;
            r3 = null;
            r3 = r5 == r3;
            r8 = void 0;
            if (r3) { block = 116; continue; }
            r8 = r5.length;
          case 116:
            r5 = void 0;
            if (!r8) { block = 150; continue; }
            r8 = globalThis;
            r9 = H.globalValue("Set");
            r14 = r6.separatelyInterpolatedNestedProperties;
            r8 = void 0;
            r15 = r8;
            r6 = Reflect.construct(r9, [r14]);
            r5 = H.isObject(r6) ? r6 : r8;
          case 150:
            r6 = arg1;
            r7.separatelyInterpolatedNestedProperties = r5;
            if (typeof r6 === "string") { block = 195; continue; }
            r9 = r4[4];
            r8 = r9.push;
            r5 = {matcher: null, entry: null};
            r5.matcher = r6;
            r5.entry = r7;
            r5 = Reflect.apply(r8, r9, [r5]);
            block = 210; continue;
          case 195:
            r5 = r4[3];
            r4 = r5.set;
            r4 = Reflect.apply(r4, r5, [r6, r7]);
          case 210:
            return r2;
        }
      }
    }, env);
  }

  // F6194 · getSeparatelyInterpolatedNestedProperties
  function make6194(env) {
    return H.capture(function getSeparatelyInterpolatedNestedProperties(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r5 = r4[6];
      r0 = 0;
      r3 = arg1;
      r5 = Reflect.apply(r5, r0, [r3]);
      r1 = null;
      r2 = r5 == r1;
      r3 = void 0;
      if (!(r2)) {
        r3 = r5.separatelyInterpolatedNestedProperties;
      }
      if (!(!(r3 == r1))) {
        r3 = r4[2];
      }
      return r3;
    }, env);
  }

  return make661(void 0);
};
