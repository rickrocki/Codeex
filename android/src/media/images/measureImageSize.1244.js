// Metro 1244 · measureImageSize
module.exports = function(H) {
  // F1245
  function make1245(env) {
    return H.capture(function module1244(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make9574(scope);
      scope[4] = make9575(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.measureImageSize = make9576(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F9574 · harmonyLocalPath
  function make9574(env) {
    return H.capture(function harmonyLocalPath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = "harmony";
      r1 = arg2;
      if (!(!(r1 === r2))) {
        r1 = env;
        r2 = arg1;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.localPathOf;
        r2 = Reflect.apply(r1, r0, [r2]);
        r3 = r2.startsWith;
        r1 = "/";
        r3 = Reflect.apply(r3, r2, [r1]);
        r1 = null;
        if (r3) {
          r1 = r2;
        }
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F9575 · probeHarmonyImageSize
  function make9575(env) {
    return H.capture(function probeHarmonyImageSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = void 0;
              r2 = void 0;
              r1 = void 0;
              r4 = void 0;
              r3 = void 0;
              handler = 219;
              r0 = env;
              r0 = r0[2];
              r6 = r0.NativeModules;
              r0 = null;
              r8 = r6 == r0;
              r5 = void 0;
              if (r8) { block = 39; continue; }
              r5 = r6.DSHPhotoPrep;
            case 39:
              handler = 219;
              r2 = r5;
              if (!r5) { block = 217; continue; }
              r5 = r2;
              r5 = r5.probeImageSize;
              if (!(typeof r5 === "function")) { block = 217; continue; }
              r6 = arg1;
              r5 = r2;
              r2 = r5.probeImageSize;
              r2 = Reflect.apply(r2, r5, [r6]);
              r1 = r2;
              if (r2) { block = 90; continue; }
              handler = -1;
              return r0;
            case 90:
              handler = 219;
              r2 = globalThis;
              r6 = H.globalValue("Number");
              r5 = r1.width;
              r6 = Reflect.apply(r6, r7, [r5]);
              r4 = r6;
              r5 = H.globalValue("Number");
              r1 = r1.height;
              r3 = Reflect.apply(r5, r7, [r1]);
              r5 = H.globalValue("Number");
              r1 = r5.isFinite;
              r5 = Reflect.apply(r1, r5, [r6]);
              r1 = null;
              if (!r5) { block = 215; continue; }
              r6 = H.globalValue("Number");
              r5 = r6.isFinite;
              r2 = r3;
              r2 = Reflect.apply(r5, r6, [r2]);
              r1 = null;
              if (!r2) { block = 215; continue; }
              r2 = r4;
              r5 = 0;
              r2 = r2 > r5;
              r1 = null;
              if (!r2) { block = 215; continue; }
              r2 = r3;
              r2 = r2 > r5;
              r1 = null;
              if (!r2) { block = 215; continue; }
              r2 = {width: null, height: null};
              r2.width = r4;
              r2.height = r3;
              r1 = r2;
            case 215:
              handler = -1;
              return r1;
            case 217:
              handler = -1;
              return r0;
            case 219:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F9576 · measureImageSize
  function make9576(env) {
    return H.capture(function measureImageSize(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = H.scope(null);
              r9 = arg1;
              r3 = arg3;
              r4[0] = r3;
              if (!r9) { block = 59; continue; }
              r1 = env;
              r6 = arg2;
              r10 = r1[0];
              r5 = r1[1];
              r2 = r5[3];
              r0 = void 0;
              r2 = Reflect.apply(r10, r0, [r2]);
              r2 = r2.canMeasureImageSize;
              r2 = Reflect.apply(r2, r0, [r9, r6]);
              if (r2) { block = 67; continue; }
            case 59:
              handler = -1;
              r2 = void 0;
              r7 = Reflect.apply(r3, r2, []);
              return r2;
            case 67:
              handler = -1;
              r2 = r1[3];
              r2 = Reflect.apply(r2, r0, [r9, r6]);
              r7 = null;
              if (!(r2 === r7)) { block = 151; continue; }
              handler = 143;
              r8 = r1[2];
              r8 = r8.Image;
              if (r8 == r7) { block = 141; continue; }
              r7 = r8.getSize;
              r5 = r5[3];
              r5 = Reflect.apply(r10, r0, [r5]);
              r5 = r5.imageSourceUri;
              r6 = Reflect.apply(r5, r0, [r9, r6]);
              r5 = make22064(r4);
              r4 = make22063(r4);
              r4 = Reflect.apply(r7, r8, [r6, r4, r5]);
            case 141:
              handler = 143;
              block = 149; continue;
            case 143:
              handler = -1;
              r4 = caught;
              r4 = Reflect.apply(r3, r0, []);
            case 149:
              handler = -1;
              return r0;
            case 151:
              handler = -1;
              r1 = r1[4];
              r1 = Reflect.apply(r1, r0, [r2]);
              if (r1) { block = 169; continue; }
              r2 = Reflect.apply(r3, r0, []);
              block = 185; continue;
            case 169:
              handler = -1;
              r2 = r1.width;
              r1 = r1.height;
              r1 = Reflect.apply(r3, r0, [r2, r1]);
            case 185:
              handler = -1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F22063
  function make22063(env) {
    return H.capture(function fn22063(arg1, arg2) {
      const value = env[0];
      return value(arg1, arg2);
    }, env);
  }

  // F22064
  function make22064(env) {
    return H.capture(function fn22064() {
      const value = env[0];
      return value();
    }, env);
  }

  return make1245(void 0);
};
