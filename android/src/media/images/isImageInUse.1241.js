// Metro 1241 · isImageInUse
module.exports = function(H) {
  // F1242
  function make1242(env) {
    return H.capture(function module1241(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.IMAGE_IN_USE_LIMIT = void 0;
      exports.isImageInUse = make9562(scope);
      exports.markImageInUse = make9561(scope);
      exports.IMAGE_IN_USE_LIMIT = 512;
      scope[0] = 512;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      return void 0;
    }, env);
  }

  // F9561 · markImageInUse
  function make9561(env) {
    return H.capture(function markImageInUse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            if (!r4) { block = 25; continue; }
            r2 = r4.startsWith;
            r1 = "file://";
            r2 = Reflect.apply(r2, r4, [r1]);
            if (r2) { block = 29; continue; }
          case 25:
            r0 = void 0;
            return r0;
          case 29:
            r2 = env;
            r3 = r4.slice;
            r1 = r1.length;
            r4 = Reflect.apply(r3, r4, [r1]);
            r1 = r2[1];
            r3 = r1.delete;
            r3 = Reflect.apply(r3, r1, [r4]);
            r3 = r1.set;
            r0 = true;
            r3 = Reflect.apply(r3, r1, [r4, r0]);
            r1 = r1.size;
            r0 = r2[0];
            if (!(r1 > r0)) { block = 145; continue; }
          case 87:
            r1 = r2[1];
            r3 = r1.keys;
            r4 = Reflect.apply(r3, r1, []);
            r3 = r4.next;
            r3 = Reflect.apply(r3, r4, []);
            r4 = r3.done;
            if (r4) { block = 145; continue; }
            r4 = r1.delete;
            r3 = r3.value;
            r3 = Reflect.apply(r4, r1, [r3]);
            r1 = r1.size;
            r0 = r2[0];
            if (r1 > r0) { block = 87; continue; }
          case 145:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F9562 · isImageInUse
  function make9562(env) {
    return H.capture(function isImageInUse(arg1) {
      const value = env[1];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  return make1242(void 0);
};
