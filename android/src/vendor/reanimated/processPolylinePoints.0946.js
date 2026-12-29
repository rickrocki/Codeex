// Metro 946 · processPolylinePoints
module.exports = function(H) {
  // F947
  function make947(env) {
    return H.capture(function module946(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.processPolygonPoints = void 0;
      exports.processPolylinePoints = void 0;
      exports.processPolylinePoints = make7497(scope);
      exports.processPolygonPoints = make7498(scope);
      return void 0;
    }, env);
  }

  // F7497 · processPolylinePoints
  function make7497(env) {
    return H.capture(function processPolylinePoints(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.processSVGPath;
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r1 = r4.isArray;
      r1 = Reflect.apply(r1, r4, [r5]);
      r7 = r5;
      if (r1) {
        r4 = r5.join;
        r1 = ",";
        r7 = Reflect.apply(r4, r5, [r1]);
      }
      r1 = {d: null};
      r6 = r7.replace;
      r5 = "$1 -";
      r4 = new RegExp("([^eE])-", "g");
      r6 = Reflect.apply(r6, r7, [r4, r5]);
      r5 = r6.split;
      r4 = new RegExp("(?:\\s+|\\s*,\\s*)", "g");
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.join;
      r4 = " ";
      r5 = Reflect.apply(r5, r6, [r4]);
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r2 = "M";
      r2 = Reflect.apply(r4, r2, [r5]);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.d = r2;
      return r1;
    }, env);
  }

  // F7498 · processPolygonPoints
  function make7498(env) {
    return H.capture(function processPolygonPoints(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[0];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r3 = r1.processSVGPath;
      r2 = globalThis;
      r4 = H.globalValue("Array");
      r1 = r4.isArray;
      r1 = Reflect.apply(r1, r4, [r5]);
      r7 = r5;
      if (r1) {
        r4 = r5.join;
        r1 = ",";
        r7 = Reflect.apply(r4, r5, [r1]);
      }
      r1 = {d: null};
      r6 = r7.replace;
      r5 = "$1 -";
      r4 = new RegExp("([^eE])-", "g");
      r6 = Reflect.apply(r6, r7, [r4, r5]);
      r5 = r6.split;
      r4 = new RegExp("(?:\\s+|\\s*,\\s*)", "g");
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.join;
      r4 = " ";
      r6 = Reflect.apply(r5, r6, [r4]);
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r4 = "z";
      r2 = "M";
      r2 = Reflect.apply(r5, r2, [r6, r4]);
      r2 = Reflect.apply(r3, r0, [r2]);
      r1.d = r2;
      return r1;
    }, env);
  }

  return make947(void 0);
};
