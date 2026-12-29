// Metro 1006 · extractBrush
module.exports = function(H) {
  // F1007
  function make1007(env) {
    return H.capture(function module1006(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7876(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = new RegExp("^url\\(#(.+)\\)$", "");
      scope[3] = value3;
      const value4 = {type: 2};
      scope[4] = value4;
      const value5 = {type: 3};
      scope[5] = value5;
      const value6 = {type: 4};
      scope[6] = value6;
      return void 0;
    }, env);
  }

  // F7876 · extractBrush
  function make7876(env) {
    return H.capture(function extractBrush(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r1 = "none";
            if (r4 === r1) { block = 228; continue; }
            r1 = env;
            r2 = "currentColor";
            if (r4 === r2) { block = 222; continue; }
            r2 = "context-fill";
            if (r4 === r2) { block = 216; continue; }
            r2 = "context-stroke";
            if (r4 === r2) { block = 210; continue; }
            r3 = typeof r4 === "string";
            if (!(typeof r4 === "string")) { block = 84; continue; }
            r5 = r4.match;
            r2 = r1[3];
            r3 = Reflect.apply(r5, r4, [r2]);
          case 84:
            if (r3) { block = 190; continue; }
            r5 = r1[0];
            r2 = r1[1];
            r2 = r2[1];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.convertPercentageColor;
            r4 = Reflect.apply(r2, r0, [r4]);
            r2 = r1[2];
            r2 = r2.processColor;
            r4 = Reflect.apply(r2, r0, [r4]);
            if (typeof r4 === "number") { block = 174; continue; }
            if (!(typeof r4 === "object")) { block = 154; continue; }
            r0 = null;
            if (!(r4 === r0)) { block = 158; continue; }
          case 154:
            r0 = null;
            return r0;
          case 158:
            r2 = {type: 0, payload: null};
            r2.payload = r4;
            return r2;
          case 174:
            r2 = {type: 0, payload: null};
            r2.payload = r4;
            return r2;
          case 190:
            r2 = {type: 1, brushRef: null};
            r3 = r3[1];
            r2.brushRef = r3;
            return r2;
          case 210:
            r2 = r1[6];
            return r2;
          case 216:
            r2 = r1[5];
            return r2;
          case 222:
            r1 = r1[4];
            return r1;
          case 228:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  return make1007(void 0);
};
