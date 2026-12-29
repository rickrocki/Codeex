// Metro 1849 · closeOfficeFile
module.exports = function(H) {
  // F1850
  function make1850(env) {
    return H.capture(function module1849(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12891(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeOfficeFile = make12896(scope);
      exports.getOfficeFileRevision = make12894(scope);
      exports.getOpenOfficeFile = make12893(scope);
      exports.openOfficeFile = make12892(scope);
      exports.subscribeOfficeFile = make12895(scope);
      scope[2] = null;
      scope[3] = 0;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[4] = value3;
      return void 0;
    }, env);
  }

  // F12891 · publish
  function make12891(env) {
    return H.capture(function publish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 47; continue; }
              handler = 40;
              r4 = r3[2];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 15; continue;
            case 40:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 47:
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

  // F12892 · openOfficeFile
  function make12892(env) {
    return H.capture(function openOfficeFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = r3[0];
      r4 = r3[1];
      r4 = r4[0];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.normalizeOfficeFile;
      r4 = arg1;
      r4 = Reflect.apply(r5, r1, [r4]);
      if (!(r4)) {
        r2 = false;
        return r2;
      }
      r5 = r3[2];
      r2 = null;
      if (!(r5 == r2)) {
        r6 = r5.stream;
        if (!(r6 == r2)) {
          r5 = r6.close;
          r5 = Reflect.apply(r5, r6, []);
        }
      }
      r3[2] = r4;
      r2 = r3[3];
      r0 = 1;
      r0 = r2 + r0;
      r3[3] = r0;
      r3 = r3[5];
      r1 = Reflect.apply(r3, r1, []);
      r1 = true;
      return r1;
    }, env);
  }

  // F12893 · getOpenOfficeFile
  function make12893(env) {
    return H.capture(function getOpenOfficeFile() {
      return env[2];
    }, env);
  }

  // F12894 · getOfficeFileRevision
  function make12894(env) {
    return H.capture(function getOfficeFileRevision() {
      return env[3];
    }, env);
  }

  // F12895 · subscribeOfficeFile
  function make12895(env) {
    return H.capture(function subscribeOfficeFile(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24060(scope);
    }, env);
  }

  // F12896 · closeOfficeFile
  function make12896(env) {
    return H.capture(function closeOfficeFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[2];
      r1 = null;
      if (!(r4 === r1)) {
        r5 = r4.stream;
        if (!(r5 == r1)) {
          r4 = r5.close;
          r4 = Reflect.apply(r4, r5, []);
        }
        r3[2] = r1;
        r1 = r3[3];
        r0 = 1;
        r0 = r1 + r0;
        r3[3] = r0;
        r3 = r3[5];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24060
  function make24060(env) {
    return H.capture(function fn24060() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1850(void 0);
};
