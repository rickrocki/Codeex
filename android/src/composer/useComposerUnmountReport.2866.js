// Metro 2866 · useComposerUnmountReport
module.exports = function(H) {
  // F2867
  function make2867(env) {
    return H.capture(function module2866(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useComposerUnmountReport = make18590(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F18590 · useComposerUnmountReport
  function make18590(env) {
    return H.capture(function useComposerUnmountReport(arg1) {
      const scope = H.scope(null);
      const value = env[0];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg1);
      scope[0] = value2;
      value2.current = arg1;
      const get_useEffect = value.useEffect;
      const value3 = [];
      const value4 = make29384(scope);
      get_useEffect(value4, value3);
      return void 0;
    }, env);
  }

  // F29384
  function make29384(env) {
    return H.capture(function fn29384() {
      return make35255(env);
    }, env);
  }

  // F35255
  function make35255(env) {
    return H.capture(function fn35255() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r3 = r3[0];
      r5 = r3.current;
      r4 = r5.onBelowCardHeight;
      r2 = null;
      if (!(r4 == r2)) {
        r0 = 0;
        r4 = Reflect.apply(r4, r5, [r0]);
      }
      r5 = r3.current;
      r4 = r5.onLauncherOpenChange;
      if (!(r4 == r2)) {
        r1 = false;
        r4 = Reflect.apply(r4, r5, [r1]);
      }
      r5 = r3.current;
      r4 = r5.onCommandsOpenChange;
      if (!(r4 == r2)) {
        r1 = false;
        r4 = Reflect.apply(r4, r5, [r1]);
      }
      r5 = r3.current;
      r4 = r5.onBusySendOpenChange;
      if (!(r4 == r2)) {
        r1 = false;
        r4 = Reflect.apply(r4, r5, [r1]);
      }
      r4 = r3.current;
      r3 = r4.onPermissionOpenChange;
      if (!(r3 == r2)) {
        r2 = false;
        r3 = Reflect.apply(r3, r4, [r2]);
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  return make2867(void 0);
};
