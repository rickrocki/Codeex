// Metro 2733 · initialWideLayoutMemory
module.exports = function(H) {
  // F2734
  function make2734(env) {
    return H.capture(function module2733(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.initialWideLayoutMemory = make18136(void 0);
      exports.resetWideLayoutOnCompact = make18137(void 0);
      exports.trackWideLayout = make18138(void 0);
      return void 0;
    }, env);
  }

  // F18136 · initialWideLayoutMemory
  function make18136(env) {
    return H.capture(function initialWideLayoutMemory(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r4 = 0;
      }
      r3 = arguments[2];
      if (!(!(r3 === r1))) {
        r3 = 0;
      }
      r5 = arg1;
      r2 = {compact: null, rightOpen: null, width: null, height: null};
      r2.compact = r5;
      r2.width = r4;
      r2.height = r3;
      return r2;
    }, env);
  }

  // F18137 · resetWideLayoutOnCompact
  function make18137(env) {
    return H.capture(function resetWideLayoutOnCompact(arg1, arg2) {
      const get_leftOut = arg1.leftOut;
      get_leftOut.value = 0;
      const get_right = arg1.right;
      get_right.value = 0;
      const get_fullscreenPreferred = arg1.fullscreenPreferred;
      get_fullscreenPreferred.value = false;
      const get_handleOpacity = arg1.handleOpacity;
      get_handleOpacity.value = 0;
      arg2();
      return void 0;
    }, env);
  }

  // F18138 · trackWideLayout
  function make18138(env) {
    return H.capture(function trackWideLayout(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r3 = r7.width;
      r0 = 0;
      r1 = r3 > r0;
      if (r1) {
        r3 = r7.height;
        r1 = r3 > r0;
      }
      r6 = arg4;
      if (r1) {
        r1 = r6 > r0;
      }
      r5 = arg5;
      if (r1) {
        r1 = r5 > r0;
      }
      if (r1) {
        r3 = globalThis;
        r8 = H.globalValue("Math");
        r4 = r8.abs;
        r3 = r7.width;
        r3 = r3 - r5;
        r3 = Reflect.apply(r4, r8, [r3]);
        r0 = 1;
        r1 = r3 < r0;
      }
      if (r1) {
        r3 = globalThis;
        r8 = H.globalValue("Math");
        r4 = r8.abs;
        r3 = r7.height;
        r3 = r3 - r6;
        r3 = Reflect.apply(r4, r8, [r3]);
        r0 = 1;
        r1 = r3 < r0;
      }
      r8 = arg2;
      if (!(r1)) {
        r3 = r7.compact;
        if (!(r3 === r8)) {
          if (!(r8)) {
            r3 = {memory: null, action: "restore", restoreRight: null, rotated: false};
            r4 = {compact: false, rightOpen: null, width: null, height: null};
            r4.width = r6;
            r4.height = r5;
            r3.memory = r4;
            r4 = r7.rightOpen;
            r2 = true;
            r2 = r4 === r2;
            r3.restoreRight = r2;
            return r3;
          }
          r9 = arg3;
          r3 = {memory: null, action: "save", restoreRight: false, rotated: false};
          r4 = {compact: true, rightOpen: null, width: null, height: null};
          r4.rightOpen = r9;
          r4.width = r6;
          r4.height = r5;
          r3.memory = r4;
          return r3;
        }
      }
      r3 = {memory: null, action: "none", restoreRight: false, rotated: null};
      r4 = {compact: null, rightOpen: null, width: null, height: null};
      r4.compact = r8;
      r7 = r7.rightOpen;
      r4.rightOpen = r7;
      r4.width = r6;
      r4.height = r5;
      r3.memory = r4;
      r3.rotated = r1;
      return r3;
    }, env);
  }

  return make2734(void 0);
};
