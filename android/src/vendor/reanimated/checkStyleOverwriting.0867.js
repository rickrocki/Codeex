// Metro 867 · checkStyleOverwriting
module.exports = function(H) {
  // F868
  function make868(env) {
    return H.capture(function module867(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.checkStyleOverwriting = make7331(scope);
      exports.maybeBuild = make7332(void 0);
      const value2 = {targetOriginX: 0, targetOriginY: 0, targetWidth: 0, targetHeight: 0, targetGlobalOriginX: 0, targetGlobalOriginY: 0, targetBorderRadius: 0, windowWidth: 0, windowHeight: 0, currentOriginX: 0, currentOriginY: 0, currentWidth: 0, currentHeight: 0, currentGlobalOriginX: 0, currentGlobalOriginY: 0, currentBorderRadius: 0};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F7331 · checkStyleOverwriting
  function make7331(env) {
    return H.capture(function checkStyleOverwriting(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r5 = arg1;
      r3 = "build";
      r1 = r3 in r5;
      if (r1) {
        r3 = r5.build;
        r1 = typeof r3 === "function";
      }
      r2 = void 0;
      if (!(r1)) {
        return r2;
      }
      r3 = env;
      r7 = arg2;
      r4 = r5.build;
      r5 = Reflect.apply(r4, r5, []);
      r4 = r3[2];
      r4 = Reflect.apply(r5, r2, [r4]);
      r8 = r4.animations;
      r5 = H.scope(null);
      r5[0] = r2;
      r4 = globalThis;
      r9 = H.globalValue("Array");
      r6 = r9.isArray;
      r6 = Reflect.apply(r6, r9, [r7]);
      if (!(r6)) {
        r9 = [];
        r9[0] = r7;
      } else {
        r6 = r7.flat;
        r9 = Reflect.apply(r6, r7, []);
      }
      r7 = r9.filter;
      r6 = H.globalValue("Boolean");
      r9 = Reflect.apply(r7, r9, [r6]);
      r7 = r9.map;
      r6 = make20911(r2);
      r9 = Reflect.apply(r7, r9, [r6]);
      r7 = r9.flatMap;
      r6 = make20912(r2);
      r6 = Reflect.apply(r7, r9, [r6]);
      r5[0] = r6;
      r7 = H.globalValue("Object");
      r6 = r7.keys;
      r7 = Reflect.apply(r6, r7, [r8]);
      r6 = r7.filter;
      r5 = make20913(r5);
      r9 = Reflect.apply(r6, r7, [r5]);
      r5 = r9.length;
      r0 = 0;
      if (!(!(r5 > r0))) {
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[0];
        r3 = Reflect.apply(r5, r2, [r3]);
        r6 = r3.logger;
        r5 = r6.warn;
        r3 = r9.length;
        r13 = "Properties";
        r0 = 1;
        if (!(!(r3 === r0))) {
          r13 = "Property";
        }
        r15 = arg3;
        r3 = arg4;
        r8 = r9.join;
        r7 = ", ";
        r17 = Reflect.apply(r8, r9, [r7]);
        r4 = H.globalValue("HermesInternal");
        r10 = r4.concat;
        r14 = " may be overwritten by a layout animation. Please wrap your component with an animated view and apply the layout animation on the wrapper.";
        r16 = "\" of ";
        r18 = " \"";
        r20 = "";
        r19 = r13;
        r4 = Reflect.apply(r10, r20, [r19, r18, r17, r16, r15, r14]);
        r4 = Reflect.apply(r5, r6, [r4]);
        r3 = Reflect.apply(r3, r2, []);
      }
      return r2;
    }, env);
  }

  // F7332 · maybeBuild
  function make7332(env) {
    return H.capture(function maybeBuild(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r2 = "build";
      r0 = r2 in r3;
      if (r0) {
        r2 = r3.build;
        r0 = typeof r2 === "function";
      }
      if (!(r0)) {
        return r3;
      }
      r2 = r3.build;
      r2 = Reflect.apply(r2, r3, []);
      return r2;
    }, env);
  }

  // F20911
  function make20911(env) {
    return H.capture(function fn20911(arg1) {
      "use strict";
      var r0, r1, r2;
      r2 = arg1;
      r1 = "initial";
      r0 = r1 in r2;
      r1 = r2;
      if (r0) {
        r2 = r2.initial;
        r1 = r2.value;
      }
      return r1;
    }, env);
  }

  // F20912
  function make20912(env) {
    return H.capture(function fn20912(arg1) {
      "use strict";
      const global_Object = H.globalValue("Object");
      const get_keys = global_Object.keys;
      return Reflect.apply(get_keys, global_Object, [arg1]);
    }, env);
  }

  // F20913
  function make20913(env) {
    return H.capture(function fn20913(arg1) {
      "use strict";
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  return make868(void 0);
};
