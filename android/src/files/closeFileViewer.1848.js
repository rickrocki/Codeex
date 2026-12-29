// Metro 1848 · closeFileViewer
module.exports = function(H) {
  // F1849
  function make1849(env) {
    return H.capture(function module1848(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make12885(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.closeFileViewer = make12890(scope);
      exports.getFileViewer = make12887(scope);
      exports.getFileViewerRevision = make12888(scope);
      exports.openFileViewer = make12886(scope);
      exports.subscribeFileViewer = make12889(scope);
      scope[0] = null;
      scope[1] = 0;
      const global_Set = H.globalValue("Set");
      const value2 = Reflect.construct(global_Set, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F12885 · publish
  function make12885(env) {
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
              r0 = r3[2];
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
              r4 = r3[0];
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

  // F12886 · openFileViewer
  function make12886(env) {
    return H.capture(function openFileViewer(arg1) {
      env[0] = arg1;
      const value = env[1];
      const value2 = value + 1;
      env[1] = value2;
      const value3 = env[3];
      value3();
      return void 0;
    }, env);
  }

  // F12887 · getFileViewer
  function make12887(env) {
    return H.capture(function getFileViewer() {
      return env[0];
    }, env);
  }

  // F12888 · getFileViewerRevision
  function make12888(env) {
    return H.capture(function getFileViewerRevision() {
      return env[1];
    }, env);
  }

  // F12889 · subscribeFileViewer
  function make12889(env) {
    return H.capture(function subscribeFileViewer(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24059(scope);
    }, env);
  }

  // F12890 · closeFileViewer
  function make12890(env) {
    return H.capture(function closeFileViewer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r4 = r3[0];
      r1 = null;
      if (!(r4 === r1)) {
        r3[0] = r1;
        r1 = r3[1];
        r0 = 1;
        r0 = r1 + r0;
        r3[1] = r0;
        r3 = r3[3];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F24059
  function make24059(env) {
    return H.capture(function fn24059() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make1849(void 0);
};
