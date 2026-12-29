// Metro 2271 · drawerContentHeight
module.exports = function(H) {
  // F2272
  function make2272(env) {
    return H.capture(function module2271(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make15960(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.drawerContentHeight = make15967(scope);
      exports.drawerScrollView = make15959(scope);
      exports.drawerScrollY = make15965(scope);
      exports.drawerViewportHeight = make15966(scope);
      exports.publishDrawerContentHeight = make15964(scope);
      exports.publishDrawerScrollY = make15962(scope);
      exports.publishDrawerViewport = make15963(scope);
      exports.registerDrawerScrollView = make15958(scope);
      exports.subscribeDrawerScroll = make15961(scope);
      scope[0] = null;
      const value2 = {y: 0, viewport: 0, content: 0};
      scope[1] = value2;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F15958 · registerDrawerScrollView
  function make15958(env) {
    return H.capture(function registerDrawerScrollView(arg1) {
      env[0] = arg1;
      return void 0;
    }, env);
  }

  // F15959 · drawerScrollView
  function make15959(env) {
    return H.capture(function drawerScrollView() {
      return env[0];
    }, env);
  }

  // F15960 · notify
  function make15960(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[2];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F15961 · subscribeDrawerScroll
  function make15961(env) {
    return H.capture(function subscribeDrawerScroll(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make26357(scope);
    }, env);
  }

  // F15962 · publishDrawerScrollY
  function make15962(env) {
    return H.capture(function publishDrawerScrollY(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg1;
      r6 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r5]);
      r0 = 0;
      r9 = 0;
      if (r3) {
        r4 = H.globalValue("Math");
        r3 = r4.max;
        r9 = Reflect.apply(r3, r4, [r0, r5]);
      }
      r3 = env;
      r5 = r3[1];
      r4 = r5.content;
      r1 = r4 > r0;
      r4 = Infinity;
      if (r1) {
        r10 = H.globalValue("Math");
        r8 = r10.max;
        r11 = r5.content;
        r7 = r5.viewport;
        r7 = r11 - r7;
        r4 = Reflect.apply(r8, r10, [r0, r7]);
      }
      r8 = H.globalValue("Number");
      r7 = r8.isFinite;
      r7 = Reflect.apply(r7, r8, [r4]);
      r8 = r4;
      r4 = r9;
      if (r7) {
        r7 = H.globalValue("Math");
        r6 = r7.min;
        r4 = Reflect.apply(r6, r7, [r9, r8]);
      }
      r6 = r5.y;
      if (!(r4 === r6)) {
        r5.y = r4;
        r3 = r3[3];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15963 · publishDrawerViewport
  function make15963(env) {
    return H.capture(function publishDrawerViewport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r7 = arg1;
      r6 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r7]);
      r0 = 0;
      r4 = 0;
      if (r3) {
        r5 = H.globalValue("Math");
        r3 = r5.max;
        r4 = Reflect.apply(r3, r5, [r0, r7]);
      }
      r3 = env;
      r5 = r3[1];
      r7 = r5.viewport;
      if (!(r4 === r7)) {
        r5.viewport = r4;
        r9 = r5.y;
        r4 = r5.content;
        r1 = r4 > r0;
        r4 = Infinity;
        if (r1) {
          r10 = H.globalValue("Math");
          r8 = r10.max;
          r11 = r5.content;
          r7 = r5.viewport;
          r7 = r11 - r7;
          r4 = Reflect.apply(r8, r10, [r0, r7]);
        }
        r8 = H.globalValue("Number");
        r7 = r8.isFinite;
        r7 = Reflect.apply(r7, r8, [r4]);
        r8 = r4;
        r4 = r9;
        if (r7) {
          r7 = H.globalValue("Math");
          r6 = r7.min;
          r4 = Reflect.apply(r6, r7, [r9, r8]);
        }
        r5.y = r4;
        r3 = r3[3];
        r1 = void 0;
        r2 = Reflect.apply(r3, r1, []);
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F15964 · publishDrawerContentHeight
  function make15964(env) {
    return H.capture(function publishDrawerContentHeight(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r5 = arg1;
      r9 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r5]);
      r0 = 0;
      r7 = 0;
      if (r3) {
        r4 = H.globalValue("Math");
        r3 = r4.max;
        r7 = Reflect.apply(r3, r4, [r0, r5]);
      }
      r3 = env;
      r4 = r3[1];
      r6 = r4.content;
      r4.content = r7;
      r5 = r4.y;
      r12 = r4.y;
      r8 = r4.content;
      r1 = r8 > r0;
      r8 = Infinity;
      if (r1) {
        r13 = H.globalValue("Math");
        r11 = r13.max;
        r14 = r4.content;
        r10 = r4.viewport;
        r10 = r14 - r10;
        r8 = Reflect.apply(r11, r13, [r0, r10]);
      }
      r11 = H.globalValue("Number");
      r10 = r11.isFinite;
      r10 = Reflect.apply(r10, r11, [r8]);
      r11 = r8;
      r8 = r12;
      if (r10) {
        r10 = H.globalValue("Math");
        r9 = r10.min;
        r8 = Reflect.apply(r9, r10, [r12, r11]);
      }
      r4.y = r8;
      if (!(!(r7 === r6))) {
        r4 = r4.y;
        if (!(!(r4 === r5))) {
          r1 = void 0;
          return r1;
        }
      }
      r3 = r3[3];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, []);
      return r1;
    }, env);
  }

  // F15965 · drawerScrollY
  function make15965(env) {
    return H.capture(function drawerScrollY() {
      const value = env[1];
      return value.y;
    }, env);
  }

  // F15966 · drawerViewportHeight
  function make15966(env) {
    return H.capture(function drawerViewportHeight() {
      const value = env[1];
      return value.viewport;
    }, env);
  }

  // F15967 · drawerContentHeight
  function make15967(env) {
    return H.capture(function drawerContentHeight() {
      const value = env[1];
      return value.content;
    }, env);
  }

  // F26357
  function make26357(env) {
    return H.capture(function fn26357() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2272(void 0);
};
