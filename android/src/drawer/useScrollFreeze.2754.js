// Metro 2754 · useScrollFreeze
module.exports = function(H) {
  // F2755
  function make2755(env) {
    return H.capture(function module2754(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_createScrollFreezeHandlers = make18201(scope);
      scope[5] = fn_createScrollFreezeHandlers;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SCROLL_FREEZE_RELEASE_MS = void 0;
      exports.SCROLL_FREEZE_THROTTLE_MS = void 0;
      exports.createScrollFreezeHandlers = fn_createScrollFreezeHandlers;
      exports.useScrollFreeze = make18202(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      exports.SCROLL_FREEZE_RELEASE_MS = 300;
      scope[3] = 300;
      exports.SCROLL_FREEZE_THROTTLE_MS = 32;
      scope[4] = 32;
      return void 0;
    }, env);
  }

  // F18201 · createScrollFreezeHandlers
  function make18201(env) {
    return H.capture(function createScrollFreezeHandlers() {
      const fn_scheduleRelease = make28858(env);
      const value = {onScrollBeginDrag: null, onScroll: null, onScrollEndDrag: null, onMomentumScrollEnd: null, scrollEventThrottle: null};
      value.onScrollBeginDrag = make28859(env);
      value.onScroll = make28860(env);
      value.onScrollEndDrag = fn_scheduleRelease;
      value.onMomentumScrollEnd = fn_scheduleRelease;
      const value2 = env[4];
      value.scrollEventThrottle = value2;
      return value;
    }, env);
  }

  // F18202 · useScrollFreeze
  function make18202(env) {
    return H.capture(function useScrollFreeze() {
      const value = env[2];
      const get_useMemo = value.useMemo;
      const value2 = env[5];
      const value3 = [];
      return get_useMemo(value2, value3);
    }, env);
  }

  // F28858 · scheduleRelease
  function make28858(env) {
    return H.capture(function scheduleRelease() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_releaseStreamAfter = value4.releaseStreamAfter;
      const value5 = env[3];
      get_releaseStreamAfter(value5);
      return void 0;
    }, env);
  }

  // F28859 · onScrollBeginDrag
  function make28859(env) {
    return H.capture(function onScrollBeginDrag() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_freezeStream = value4.freezeStream;
      get_freezeStream();
      return void 0;
    }, env);
  }

  // F28860 · onScroll
  function make28860(env) {
    return H.capture(function onScroll() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r5 = r2[1];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.isStreamFrozen;
      r5 = Reflect.apply(r5, r0, []);
      if (!(r5)) {
        r5 = r2[1];
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.freezeStream;
        r5 = Reflect.apply(r5, r0, []);
      }
      r2 = r2[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.releaseStreamAfter;
      r1 = r3[3];
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  return make2755(void 0);
};
