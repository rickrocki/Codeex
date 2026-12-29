// Metro 217 · setUpResizeObserver
module.exports = function(H) {
  // F218
  function make218(env) {
    return H.capture(function module217(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make4517(scope);
      scope[2] = false;
      return void 0;
    }, env);
  }

  // F4517 · setUpResizeObserver
  function make4517(env) {
    return H.capture(function setUpResizeObserver() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r0 = r1[2];
      if (!(r0)) {
        r0 = true;
        r1[2] = r0;
        r3 = r1[0];
        r2 = r1[1];
        r4 = r2[0];
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "ResizeObserver";
        r4 = make19540(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r4 = r2[0];
        r4 = Reflect.apply(r3, r0, [r4]);
        r6 = r4.polyfillGlobal;
        r5 = "ResizeObserverEntry";
        r4 = make19541(r1);
        r4 = Reflect.apply(r6, r0, [r5, r4]);
        r2 = r2[0];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r2.polyfillGlobal;
        r2 = "ResizeObserverSize";
        r1 = make19542(r1);
        r1 = Reflect.apply(r3, r0, [r2, r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19540
  function make19540(env) {
    return H.capture(function fn19540() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.default;
    }, env);
  }

  // F19541
  function make19541(env) {
    return H.capture(function fn19541() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.ResizeObserverEntry_public;
    }, env);
  }

  // F19542
  function make19542(env) {
    return H.capture(function fn19542() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.ResizeObserverSize_public;
    }, env);
  }

  return make218(void 0);
};
