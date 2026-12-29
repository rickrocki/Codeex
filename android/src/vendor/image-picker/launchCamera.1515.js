// Metro 1515 · launchCamera
module.exports = function(H) {
  // F1516
  function make1516(env) {
    return H.capture(function module1515(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const value2 = {launchCamera: true, launchImageLibrary: true};
      scope[3] = value2;
      exports.launchCamera = make10951(scope);
      exports.launchImageLibrary = make10952(scope);
      const value3 = dependencies[0];
      metroRequire(value3);
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value4 = dependencies[1];
      const imported = metroRequire(value4);
      const value5 = Reflect.apply(get_keys, global_Object2, [imported]);
      const get_forEach = value5.forEach;
      const value6 = make10953(scope);
      Reflect.apply(get_forEach, value5, [value6]);
      return void 0;
    }, env);
  }

  // F10951 · launchCamera
  function make10951(env) {
    return H.capture(function launchCamera(arg1, arg2) {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_camera = value4.camera;
      return get_camera(arg1, arg2);
    }, env);
  }

  // F10952 · launchImageLibrary
  function make10952(env) {
    return H.capture(function launchImageLibrary(arg1, arg2) {
      const value = env[0];
      const value2 = env[2];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_imageLibrary = value4.imageLibrary;
      return get_imageLibrary(arg1, arg2);
    }, env);
  }

  // F10953
  function make10953(env) {
    return H.capture(function fn10953(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 168; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 168; continue; }
            r3 = env;
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r4 = r4.prototype;
            r8 = r4.hasOwnProperty;
            r4 = r8.call;
            r5 = r3[3];
            if (r4 === Function.prototype.call) { block = 75; continue; }
            r4 = Reflect.apply(r4, r8, [r5, r6]);
            block = 80; continue;
          case 75:
            r4 = Reflect.apply(r8, r5, [r6]);
          case 80:
            if (r4) { block = 164; continue; }
            r5 = r3[1];
            r0 = r6 in r5;
            if (!r0) { block = 125; continue; }
            r4 = r5[r6];
            r8 = r3[0];
            r3 = r3[2];
            r3 = r3[1];
            r0 = void 0;
            r3 = Reflect.apply(r8, r0, [r3]);
            r3 = r3[r6];
            if (r4 === r3) { block = 162; continue; }
          case 125:
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22845(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 162:
            return r0;
          case 164:
            r0 = void 0;
            return r0;
          case 168:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22845 · get
  function make22845(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make1516(void 0);
};
