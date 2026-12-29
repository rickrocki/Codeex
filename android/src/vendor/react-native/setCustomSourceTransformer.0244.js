// Metro 244 · setCustomSourceTransformer
module.exports = function(H) {
  // F245
  function make245(env) {
    return H.capture(function module244(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make4623(scope);
      scope[8] = make4624(scope);
      const fn_resolveAssetSource = make4627(scope);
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
      const value5 = [];
      scope[3] = value5;
      const value6 = dependencies[4];
      const imported3 = metroRequire(value6);
      const get_pickScale = imported3.pickScale;
      fn_resolveAssetSource.pickScale = get_pickScale;
      fn_resolveAssetSource.setCustomSourceTransformer = make4625(scope);
      fn_resolveAssetSource.addCustomSourceTransformer = make4626(scope);
      exports.default = fn_resolveAssetSource;
      return void 0;
    }, env);
  }

  // F4623 · getDevServerURL
  function make4623(env) {
    return H.capture(function getDevServerURL() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r2 = r4[4];
      r3 = void 0;
      if (!(!(r2 === r3))) {
        r5 = r4[6];
        r0 = null;
        if (!(!(r5 == r0))) {
          r5 = r4[2];
          r6 = r5.default;
          r5 = r6.getConstants;
          r5 = Reflect.apply(r5, r6, []);
          r7 = r5.scriptURL;
          r4[6] = r7;
        } else {
          r7 = r4[6];
        }
        r1 = r7 == r0;
        r3 = void 0;
        if (!(r1)) {
          r6 = r7.match;
          r5 = new RegExp("^https?:\\/\\/.*?\\/", "");
          r3 = Reflect.apply(r6, r7, [r5]);
        }
        if (!(r3)) {
          r4[4] = r0;
          r2 = null;
        } else {
          r3 = r3[0];
          r4[4] = r3;
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F4624 · getScriptURL
  function make4624(env) {
    return H.capture(function getScriptURL() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r2 = r4[5];
            r1 = void 0;
            if (!(r2 === r1)) { block = 167; continue; }
            r5 = r4[6];
            r3 = null;
            if (!(r5 == r3)) { block = 57; continue; }
            r5 = r4[2];
            r6 = r5.default;
            r5 = r6.getConstants;
            r5 = Reflect.apply(r5, r6, []);
            r8 = r5.scriptURL;
            r4[6] = r8;
            block = 61; continue;
          case 57:
            r8 = r4[6];
          case 61:
            r5 = r8;
            if (r5 == r3) { block = 157; continue; }
            r7 = r8.startsWith;
            r6 = "assets://";
            r6 = Reflect.apply(r7, r8, [r6]);
            r3 = null;
            if (r6) { block = 160; continue; }
            r7 = r8.substring;
            r9 = r8.lastIndexOf;
            r6 = "/";
            r6 = Reflect.apply(r9, r8, [r6]);
            r0 = 1;
            r6 = r6 + r0;
            r0 = 0;
            r7 = Reflect.apply(r7, r8, [r0, r6]);
            r8 = r7.includes;
            r6 = "://";
            r6 = Reflect.apply(r8, r7, [r6]);
            r5 = r7;
            if (r6) { block = 157; continue; }
            r6 = "file://";
            r5 = r6 + r7;
          case 157:
            r3 = r5;
          case 160:
            r4[5] = r3;
            r2 = r3;
          case 167:
            return r2;
        }
      }
    }, env);
  }

  // F4625 · setCustomSourceTransformer
  function make4625(env) {
    return H.capture(function setCustomSourceTransformer(arg1) {
      const value = [];
      value[0] = arg1;
      env[3] = value;
      return void 0;
    }, env);
  }

  // F4626 · addCustomSourceTransformer
  function make4626(env) {
    return H.capture(function addCustomSourceTransformer(arg1) {
      const value = env[3];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg1]);
      return void 0;
    }, env);
  }

  // F4627 · resolveAssetSource
  function make4627(env) {
    return H.capture(function resolveAssetSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r6 = void 0;
              r1 = void 0;
              r5 = null;
              if (r0 == r5) { block = 182; continue; }
              if (typeof r0 === "object") { block = 182; continue; }
              r3 = env;
              r4 = r3[0];
              r2 = r3[1];
              r7 = r2[2];
              r7 = Reflect.apply(r4, r6, [r7]);
              r8 = r7.AssetRegistry;
              r7 = r8.getAssetByID;
              r9 = Reflect.apply(r7, r8, [r0]);
              if (r9) { block = 66; continue; }
              return r5;
            case 66:
              handler = -1;
              r2 = r2[3];
              r2 = Reflect.apply(r4, r6, [r2]);
              r8 = r2.default;
              r2 = r3[7];
              r12 = Reflect.apply(r2, r6, []);
              r2 = r3[8];
              r11 = Reflect.apply(r2, r6, []);
              r4 = void 0;
              r13 = r4;
              r10 = r9;
              r2 = Reflect.construct(r8, [r12, r11, r10]);
              r2 = H.isObject(r2) ? r2 : r4;
              r7 = r3[3];
              if (!r7) { block = 170; continue; }
              r4 = r7;
              r3 = H.begin(r4);
            case 127:
              handler = -1;
              r7 = r4;
              step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
              r8 = r3;
              if (r8 === r6) { block = 170; continue; }
              handler = 163;
              r7 = Reflect.apply(r7, r6, [r2]);
              r1 = r7;
              if (!(r7 == r5)) { block = 155; continue; }
              block = 127; continue;
            case 155:
              handler = -1;
              r4 = r3;
              H.close(r4, false);
              return r1;
            case 163:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 170:
              handler = -1;
              r1 = r2.defaultAsset;
              r1 = Reflect.apply(r1, r2, []);
              return r1;
            case 182:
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

  return make245(void 0);
};
