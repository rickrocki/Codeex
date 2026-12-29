// Metro 67 · setUpDefaultReactNativeEnvironment
module.exports = function(H) {
  // F68
  function make68(env) {
    return H.capture(function module67(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make3717(scope);
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F3717 · setUpDefaultReactNativeEnvironment
  function make3717(env) {
    return H.capture(function setUpDefaultReactNativeEnvironment() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[2];
      if (!(r0)) {
        r0 = true;
        r1[2] = r0;
        r2 = r1[0];
        r1 = r1[1];
        r3 = r1[0];
        r0 = void 0;
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[1];
        r4 = Reflect.apply(r2, r0, [r3]);
        r3 = r4.default;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r1[2];
        r4 = Reflect.apply(r2, r0, [r3]);
        r3 = r4.default;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r1[3];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[4];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[5];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[6];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[7];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[8];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[9];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[10];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[11];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[12];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[13];
        r3 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[14];
        r4 = Reflect.apply(r2, r0, [r3]);
        r3 = r4.enableIntersectionObserverByDefault;
        r3 = Reflect.apply(r3, r4, []);
        if (r3) {
          r3 = r1[15];
          r4 = Reflect.apply(r2, r0, [r3]);
          r3 = r4.default;
          r3 = Reflect.apply(r3, r4, []);
        }
        r3 = r1[14];
        r4 = Reflect.apply(r2, r0, [r3]);
        r3 = r4.enableMutationObserverByDefault;
        r3 = Reflect.apply(r3, r4, []);
        if (r3) {
          r3 = r1[16];
          r4 = Reflect.apply(r2, r0, [r3]);
          r3 = r4.default;
          r3 = Reflect.apply(r3, r4, []);
        }
        r3 = r1[14];
        r4 = Reflect.apply(r2, r0, [r3]);
        r3 = r4.enableResizeObserverByDefault;
        r3 = Reflect.apply(r3, r4, []);
        if (r3) {
          r1 = r1[17];
          r2 = Reflect.apply(r2, r0, [r1]);
          r1 = r2.default;
          r1 = Reflect.apply(r1, r2, []);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make68(void 0);
};
