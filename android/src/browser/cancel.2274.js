// Metro 2274 · cancel
module.exports = function(H) {
  // F2275
  function make2275(env) {
    return H.capture(function module2274(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make15972(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cancel = make15977(scope);
      exports.clearNotice = make15981(scope);
      exports.getAnnotation = make15974(scope);
      exports.getAnnotationAnnotating = make15975(scope);
      exports.registerAnnotationPage = make15982(scope);
      exports.selectPick = make15978(scope);
      exports.send = make15980(scope);
      exports.setComment = make15979(scope);
      exports.startPicking = make15976(scope);
      exports.subscribeAnnotation = make15973(scope);
      exports.syncAnnotationToPage = make15983(scope);
      const value2 = {annotating: false, pick: null, comment: "", notice: null};
      scope[2] = value2;
      scope[3] = value2;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[4] = value4;
      scope[6] = null;
      return void 0;
    }, env);
  }

  // F15972 · update
  function make15972(env) {
    return H.capture(function update(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = {};
              r6 = r3[3];
              r7 = r0;
              r1 = H.spread(r7, r6);
              r6 = arg1;
              r7 = r0;
              r1 = H.spread(r7, r6);
              r2 = r0.annotating;
              r1 = r3[3];
              r1 = r1.annotating;
              if (!(r2 === r1)) { block = 106; continue; }
              r2 = r0.pick;
              r1 = r3[3];
              r1 = r1.pick;
              if (!(r2 === r1)) { block = 106; continue; }
              r2 = r0.comment;
              r1 = r3[3];
              r1 = r1.comment;
              if (!(r2 === r1)) { block = 106; continue; }
              r2 = r0.notice;
              r1 = r3[3];
              r1 = r1.notice;
              if (r2 === r1) { block = 156; continue; }
            case 106:
              handler = -1;
              r3[3] = r0;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 122:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 154; continue; }
              handler = 147;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 122; continue;
            case 147:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 154:
              handler = -1;
              return r0;
            case 156:
              handler = -1;
              r0 = void 0;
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

  // F15973 · subscribeAnnotation
  function make15973(env) {
    return H.capture(function subscribeAnnotation(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26441(scope);
    }, env);
  }

  // F15974 · getAnnotation
  function make15974(env) {
    return H.capture(function getAnnotation() {
      return env[3];
    }, env);
  }

  // F15975 · getAnnotationAnnotating
  function make15975(env) {
    return H.capture(function getAnnotationAnnotating() {
      const value = env[3];
      return value.annotating;
    }, env);
  }

  // F15976 · startPicking
  function make15976(env) {
    return H.capture(function startPicking() {
      const value = env[5];
      const value2 = {annotating: true, pick: null, comment: "", notice: null};
      value(value2);
      return void 0;
    }, env);
  }

  // F15977 · cancel
  function make15977(env) {
    return H.capture(function cancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = r3[3];
              r0 = r0.annotating;
              if (r0) { block = 68; continue; }
              r0 = r3[3];
              r0 = r0.pick;
              r1 = null;
              if (!(r0 === r1)) { block = 68; continue; }
              r0 = r3[3];
              r2 = r0.comment;
              r0 = "";
              if (!(r2 === r0)) { block = 68; continue; }
              r0 = r3[3];
              r0 = r0.notice;
              if (!(r0 === r1)) { block = 68; continue; }
              r0 = void 0;
              return r0;
            case 68:
              handler = -1;
              r0 = r3[2];
              r3[3] = r0;
              r0 = r3[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 88:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 120; continue; }
              handler = 113;
              r4 = r3[3];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 88; continue;
            case 113:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 120:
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

  // F15978 · selectPick
  function make15978(env) {
    return H.capture(function selectPick(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r2 = r5[3];
      r2 = r2.pick;
      r0 = null;
      r1 = r2 == r0;
      r0 = void 0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r2.selector;
      }
      r4 = arg1;
      r6 = r4.selector;
      r3 = r5[5];
      r2 = {annotating: true, pick: null, comment: null, notice: null};
      r2.pick = r4;
      r4 = "";
      if (!(!(r7 === r6))) {
        r5 = r5[3];
        r4 = r5.comment;
      }
      r2.comment = r4;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F15979 · setComment
  function make15979(env) {
    return H.capture(function setComment(arg1) {
      const value = env[5];
      const value2 = {comment: null};
      value2.comment = arg1;
      value(value2);
      return void 0;
    }, env);
  }

  // F15980 · send
  function make15980(env) {
    return H.capture(function send(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[3];
      r2 = r2.pick;
      r0 = null;
      if (!(r2 === r0)) {
        r3 = arg1;
        r4 = r1[0];
        r2 = r1[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.deliverPreviewAnnotation;
        r2 = Reflect.apply(r2, r0, [r3]);
        if (!(r2)) {
          r2 = {ok: false, reason: "no-chat"};
          return r2;
        }
        r2 = r1[5];
        r1 = {annotating: false, pick: null, comment: "", notice: "sent"};
        r0 = Reflect.apply(r2, r0, [r1]);
        r1 = {ok: true};
        return r1;
      }
      r1 = {ok: false, reason: "no-pick"};
      return r1;
    }, env);
  }

  // F15981 · clearNotice
  function make15981(env) {
    return H.capture(function clearNotice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[3];
      r3 = r3.notice;
      r0 = null;
      if (!(r3 === r0)) {
        r3 = r2[5];
        r0 = void 0;
        r2 = {notice: null};
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F15982 · registerAnnotationPage
  function make15982(env) {
    return H.capture(function registerAnnotationPage(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      env[6] = arg1;
      return make26442(scope);
    }, env);
  }

  // F15983 · syncAnnotationToPage
  function make15983(env) {
    return H.capture(function syncAnnotationToPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r3 = r4[6];
      r0 = null;
      if (!(r3 === r0)) {
        r2 = r3.setAnnotating;
        r1 = r4[3];
        r1 = r1.annotating;
        if (r1) {
          r5 = r4[6];
          r4 = r5.isPreview;
          r1 = Reflect.apply(r4, r5, []);
        }
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26441
  function make26441(env) {
    return H.capture(function fn26441() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F26442
  function make26442(env) {
    return H.capture(function fn26442() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[6];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[6] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2275(void 0);
};
