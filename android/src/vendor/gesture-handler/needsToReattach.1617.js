// Metro 1617 · needsToReattach
module.exports = function(H) {
  // F1618
  function make1618(env) {
    return H.capture(function module1617(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.needsToReattach = make11563(void 0);
      return void 0;
    }, env);
  }

  // F11563 · needsToReattach
  function make11563(env) {
    return H.capture(function needsToReattach(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = arg2;
            r7 = r5.length;
            r4 = r6.attachedGestures;
            r4 = r4.length;
            if (!(r7 === r4)) { block = 127; continue; }
            r4 = r5.length;
            r0 = 0;
            r3 = r0 < r4;
            r2 = 1;
            if (!r3) { block = 119; continue; }
          case 43:
            r4 = r5[r0];
            r7 = r4.handlerName;
            r4 = r6.attachedGestures;
            r4 = r4[r0];
            r4 = r4.handlerName;
            r1 = r0;
            if (!(r7 === r4)) { block = 123; continue; }
            r4 = r5[r1];
            r7 = r4.shouldUseReanimated;
            r4 = r6.attachedGestures;
            r4 = r4[r1];
            r4 = r4.shouldUseReanimated;
            if (!(r7 === r4)) { block = 123; continue; }
            r0 = r1 + r2;
            r4 = r5.length;
            if (r0 < r4) { block = 43; continue; }
          case 119:
            r3 = false;
            return r3;
          case 123:
            r3 = true;
            return r3;
          case 127:
            r3 = true;
            return r3;
        }
      }
    }, env);
  }

  return make1618(void 0);
};
