// Metro 1319 · getUIRotation
module.exports = function(H) {
  // F1320
  function make1320(env) {
    return H.capture(function module1319(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getUIRotation = make9975(void 0);
      return void 0;
    }, env);
  }

  // F9975 · getUIRotation
  function make9975(env) {
    return H.capture(function getUIRotation(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r6 = "up";
            if (r6 === r8) { block = 55; continue; }
            r7 = "right";
            if (r7 === r8) { block = 50; continue; }
            r7 = "down";
            if (r7 === r8) { block = 45; continue; }
            r3 = 270;
            r7 = "left";
            if (r7 === r8) { block = 57; continue; }
            r3 = void 0;
            block = 57; continue;
          case 45:
            r3 = 180;
            block = 57; continue;
          case 50:
            r3 = 90;
            block = 57; continue;
          case 55:
            r3 = 0;
          case 57:
            r7 = arg2;
            if (r6 === r7) { block = 108; continue; }
            r6 = "right";
            if (r6 === r7) { block = 103; continue; }
            r6 = "down";
            if (r6 === r7) { block = 98; continue; }
            r4 = 270;
            r6 = "left";
            if (r6 === r7) { block = 110; continue; }
            r4 = void 0;
            block = 110; continue;
          case 98:
            r4 = 180;
            block = 110; continue;
          case 103:
            r4 = 90;
            block = 110; continue;
          case 108:
            r4 = 0;
          case 110:
            r1 = 360;
            r0 = r4 - r3;
            r0 = r0 + r1;
            r0 = r0 % r1;
            r0 = r0 % r1;
            r2 = 180;
            if (r2 < r0) { block = 141; continue; }
            return r0;
          case 141:
            r0 = r0 - r1;
            return r0;
        }
      }
    }, env);
  }

  return make1320(void 0);
};
