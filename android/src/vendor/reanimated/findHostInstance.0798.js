// Metro 798 · findHostInstance
module.exports = function(H) {
  // F799
  function make799(env) {
    return H.capture(function module798(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make7017(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.findHostInstance = make7018(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F7017 · resolveFindHostInstance_DEPRECATED
  function make7017(env) {
    return H.capture(function resolveFindHostInstance_DEPRECATED() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = void 0;
              r4 = void 0;
              r1 = r2[4];
              if (!(r1 === r0)) { block = 127; continue; }
              handler = 94;
              r3 = r2[0];
              r1 = r2[1];
              r1 = r1[1];
              r5 = Reflect.apply(r3, r0, [r1]);
              r4 = r5;
              r3 = null;
              r6 = r5 == r3;
              r1 = void 0;
              if (r6) { block = 66; continue; }
              r5 = r5.default;
              r6 = r5 == r3;
              r1 = void 0;
              if (r6) { block = 66; continue; }
              r1 = r5.findHostInstance_DEPRECATED;
            case 66:
              handler = 94;
              if (!(r1 == r3)) { block = 88; continue; }
              r5 = r4 == r3;
              r3 = void 0;
              if (r5) { block = 85; continue; }
              r3 = r4.findHostInstance_DEPRECATED;
            case 85:
              handler = 94;
              r1 = r3;
            case 88:
              handler = 94;
              r2[4] = r1;
              handler = -1;
              return r0;
            case 94:
              handler = -1;
              r1 = caught;
              r1 = globalThis;
              r3 = H.globalValue("Error");
              r2 = void 0;
              r7 = "[Reanimated] Failed to resolve findHostInstance_DEPRECATED";
              r8 = r2;
              r1 = Reflect.construct(r3, [r7]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 127:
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

  // F7018 · findHostInstance
  function make7018(env) {
    return H.capture(function findHostInstance(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r8 = r7._componentRef;
            r1 = void 0;
            r4 = void 0;
            if (!r8) { block = 61; continue; }
            r5 = r8.__internalInstanceHandle;
            r4 = void 0;
            if (!r5) { block = 61; continue; }
            r5 = r8.__nativeTag;
            r4 = void 0;
            if (!r5) { block = 61; continue; }
            r5 = r8.__viewConfig;
            if (r5) { block = 58; continue; }
            r5 = r8._viewConfig;
            r4 = void 0;
            if (!r5) { block = 61; continue; }
          case 58:
            r4 = r8;
          case 61:
            if (!(r4 === r1)) { block = 294; continue; }
            r5 = void 0;
            if (!r8) { block = 244; continue; }
            r6 = r8.getNativeScrollRef;
            r2 = null;
            r3 = r6 == r2;
            r9 = void 0;
            if (r3) { block = 97; continue; }
            r9 = Reflect.apply(r6, r8, []);
          case 97:
            if (!r9) { block = 157; continue; }
            r6 = void 0;
            if (!r9) { block = 150; continue; }
            r10 = r9.__internalInstanceHandle;
            r6 = void 0;
            if (!r10) { block = 150; continue; }
            r10 = r9.__nativeTag;
            r6 = void 0;
            if (!r10) { block = 150; continue; }
            r10 = r9.__viewConfig;
            if (r10) { block = 147; continue; }
            r10 = r9._viewConfig;
            r6 = void 0;
            if (!r10) { block = 150; continue; }
          case 147:
            r6 = r9;
          case 150:
            r5 = r6;
            if (!(r5 === r1)) { block = 244; continue; }
          case 157:
            r6 = r8.getScrollableNode;
            r2 = r6 == r2;
            r9 = void 0;
            if (r2) { block = 176; continue; }
            r9 = Reflect.apply(r6, r8, []);
          case 176:
            r5 = void 0;
            if (!r9) { block = 244; continue; }
            r5 = void 0;
            if (typeof r9 === "number") { block = 244; continue; }
            r6 = void 0;
            if (!r9) { block = 241; continue; }
            r10 = r9.__internalInstanceHandle;
            r6 = void 0;
            if (!r10) { block = 241; continue; }
            r10 = r9.__nativeTag;
            r6 = void 0;
            if (!r10) { block = 241; continue; }
            r10 = r9.__viewConfig;
            if (r10) { block = 238; continue; }
            r10 = r9._viewConfig;
            r6 = void 0;
            if (!r10) { block = 241; continue; }
          case 238:
            r6 = r9;
          case 241:
            r5 = r6;
          case 244:
            if (!(r5 === r1)) { block = 292; continue; }
            r9 = env;
            r6 = r9[3];
            r0 = 0;
            r2 = Reflect.apply(r6, r0, []);
            r6 = r9[4];
            r9 = r9[2];
            r9 = r9.Component;
            r2 = r8 instanceof r9;
            if (!r2) { block = 285; continue; }
            r7 = r8;
          case 285:
            r6 = Reflect.apply(r6, r1, [r7]);
            return r6;
          case 292:
            return r5;
          case 294:
            return r4;
        }
      }
    }, env);
  }

  return make799(void 0);
};
