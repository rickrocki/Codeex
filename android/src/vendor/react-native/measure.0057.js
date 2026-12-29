// Metro 57 · measure
module.exports = function(H) {
  // F58
  function make58(env) {
    return H.capture(function module57(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = H.scope(env);
      r5 = metroRequire;
      r2[0] = r5;
      r3 = exports;
      r4 = dependencies;
      r2[1] = r4;
      r7 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r3, r8, r6]);
      r0 = void 0;
      r3.default = r0;
      r6 = r4[0];
      r9 = Reflect.apply(r5, r0, [r6]);
      r8 = r9.default;
      r6 = r4[1];
      r6 = Reflect.apply(r5, r0, [r6]);
      r6 = Reflect.apply(r8, r9, [r6]);
      r2[2] = r6;
      r6 = global;
      r6 = r6.RN$Bridgeless;
      r1 = true;
      if (!(r6 === r1)) {
        r6 = r4[3];
        r6 = Reflect.apply(r5, r0, [r6]);
        r11 = r6.default;
      } else {
        r4 = r4[2];
        r4 = Reflect.apply(r5, r0, [r4]);
        r11 = r4.default;
      }
      r2[3] = r11;
      r9 = {measure: null, measureInWindow: null, measureLayout: null, measureLayoutRelativeToParent: null, dispatchViewManagerCommand: null};
      r4 = make3347(r2);
      r9.measure = r4;
      r4 = make3348(r2);
      r9.measureInWindow = r4;
      r4 = make3349(r2);
      r9.measureLayout = r4;
      r4 = make3350(r2);
      r9.measureLayoutRelativeToParent = r4;
      r2 = make3351(r2);
      r9.dispatchViewManagerCommand = r2;
      r6 = H.globalValue("Object");
      r5 = r6.create;
      r4 = H.globalValue("Object");
      r2 = r4.getPrototypeOf;
      r4 = Reflect.apply(r2, r4, [r11]);
      r2 = {};
      r10 = H.globalValue("Object");
      r8 = r10.getOwnPropertyDescriptors;
      r13 = Reflect.apply(r8, r10, [r11]);
      r14 = r2;
      r8 = H.spread(r14, r13);
      r8 = H.globalValue("Object");
      r7 = r8.getOwnPropertyDescriptors;
      r13 = Reflect.apply(r7, r8, [r9]);
      r14 = r2;
      r7 = H.spread(r14, r13);
      r2 = Reflect.apply(r5, r6, [r4, r2]);
      r3.default = r2;
      return r0;
    }, env);
  }

  // F3347 · measure
  function make3347(env) {
    return H.capture(function measure(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = arg1;
      r7 = arg2;
      r0 = 2;
      r1 = r5 % r0;
      r0 = 0;
      if (!(r1 === r0)) {
        r8 = r4[3];
        r6 = r8.measure;
        r6 = Reflect.apply(r6, r8, [r5, r7]);
      } else {
        r6 = r4[2];
        r6 = r6.default;
        r8 = r4[0];
        r4 = r4[1];
        r4 = r4[4];
        r2 = void 0;
        r4 = Reflect.apply(r8, r2, [r4]);
        r4 = r4.getFabricUIManager;
        r4 = Reflect.apply(r4, r2, []);
        r6 = Reflect.apply(r6, r2, [r4]);
        r4 = r6.findShadowNodeByTag_DEPRECATED;
        r5 = Reflect.apply(r4, r6, [r5]);
        r3 = null;
        if (!(!(r5 == r3))) {
          r4 = Reflect.apply(r7, r2, []);
        } else {
          r4 = r6.measure;
          r4 = Reflect.apply(r4, r6, [r5, r7]);
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F3348 · measureInWindow
  function make3348(env) {
    return H.capture(function measureInWindow(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r5 = arg1;
      r7 = arg2;
      r0 = 2;
      r1 = r5 % r0;
      r0 = 0;
      if (!(r1 === r0)) {
        r8 = r4[3];
        r6 = r8.measureInWindow;
        r6 = Reflect.apply(r6, r8, [r5, r7]);
      } else {
        r6 = r4[2];
        r6 = r6.default;
        r8 = r4[0];
        r4 = r4[1];
        r4 = r4[4];
        r2 = void 0;
        r4 = Reflect.apply(r8, r2, [r4]);
        r4 = r4.getFabricUIManager;
        r4 = Reflect.apply(r4, r2, []);
        r6 = Reflect.apply(r6, r2, [r4]);
        r4 = r6.findShadowNodeByTag_DEPRECATED;
        r5 = Reflect.apply(r4, r6, [r5]);
        r3 = null;
        if (!(!(r5 == r3))) {
          r4 = Reflect.apply(r7, r2, []);
        } else {
          r4 = r6.measureInWindow;
          r4 = Reflect.apply(r4, r6, [r5, r7]);
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F3349 · measureLayout
  function make3349(env) {
    return H.capture(function measureLayout(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = arg1;
            r5 = arg2;
            r9 = arg3;
            r8 = arg4;
            r0 = 2;
            r1 = r6 % r0;
            r0 = 0;
            if (r1 === r0) { block = 59; continue; }
            r10 = r4[3];
            r7 = r10.measureLayout;
            r15 = r10;
            r14 = r6;
            r13 = r5;
            r12 = r9;
            r11 = r8;
            r7 = Reflect.apply(r7, r15, [r14, r13, r12, r11]);
            block = 159; continue;
          case 59:
            r7 = r4[2];
            r7 = r7.default;
            r10 = r4[0];
            r4 = r4[1];
            r4 = r4[4];
            r2 = void 0;
            r4 = Reflect.apply(r10, r2, [r4]);
            r4 = r4.getFabricUIManager;
            r4 = Reflect.apply(r4, r2, []);
            r7 = Reflect.apply(r7, r2, [r4]);
            r4 = r7.findShadowNodeByTag_DEPRECATED;
            r6 = Reflect.apply(r4, r7, [r6]);
            r4 = r7.findShadowNodeByTag_DEPRECATED;
            r5 = Reflect.apply(r4, r7, [r5]);
            r3 = null;
            if (r6 == r3) { block = 163; continue; }
            if (r5 == r3) { block = 163; continue; }
            r4 = r7.measureLayout;
            r15 = r7;
            r14 = r6;
            r13 = r5;
            r12 = r9;
            r11 = r8;
            r4 = Reflect.apply(r4, r15, [r14, r13, r12, r11]);
          case 159:
            r3 = void 0;
            return r3;
          case 163:
            return r2;
        }
      }
    }, env);
  }

  // F3350 · measureLayoutRelativeToParent
  function make3350(env) {
    return H.capture(function measureLayoutRelativeToParent(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = env;
      r3 = H.scope(null);
      r5 = arg1;
      r9 = arg3;
      r3[0] = r9;
      r0 = 2;
      r1 = r5 % r0;
      r0 = 0;
      if (!(r1 === r0)) {
        r8 = arg2;
        r7 = r4[3];
        r6 = r7.measureLayoutRelativeToParent;
        r6 = Reflect.apply(r6, r7, [r5, r8, r9]);
      } else {
        r6 = r4[2];
        r6 = r6.default;
        r7 = r4[0];
        r4 = r4[1];
        r4 = r4[4];
        r2 = void 0;
        r4 = Reflect.apply(r7, r2, [r4]);
        r4 = r4.getFabricUIManager;
        r4 = Reflect.apply(r4, r2, []);
        r6 = Reflect.apply(r6, r2, [r4]);
        r4 = r6.findShadowNodeByTag_DEPRECATED;
        r5 = Reflect.apply(r4, r6, [r5]);
        r2 = null;
        if (!(r5 == r2)) {
          r4 = r6.measure;
          r3 = make19290(r3);
          r3 = Reflect.apply(r4, r6, [r5, r3]);
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F3351 · dispatchViewManagerCommand
  function make3351(env) {
    return H.capture(function dispatchViewManagerCommand(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      if (!(!(typeof r4 === "number"))) {
        r3 = env;
        r8 = arg2;
        r7 = arg3;
        r0 = 2;
        r1 = r4 % r0;
        r0 = 0;
        if (!(r1 === r0)) {
          r6 = r3[3];
          r5 = r6.dispatchViewManagerCommand;
          r5 = Reflect.apply(r5, r6, [r4, r8, r7]);
        } else {
          r5 = r3[2];
          r5 = r5.default;
          r6 = r3[0];
          r3 = r3[1];
          r3 = r3[4];
          r2 = void 0;
          r3 = Reflect.apply(r6, r2, [r3]);
          r3 = r3.getFabricUIManager;
          r3 = Reflect.apply(r3, r2, []);
          r6 = Reflect.apply(r5, r2, [r3]);
          r3 = r6.findShadowNodeByTag_DEPRECATED;
          r5 = Reflect.apply(r3, r6, [r4]);
          r2 = null;
          if (!(r5 == r2)) {
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r4 = r3.concat;
            r3 = "";
            r4 = Reflect.apply(r4, r3, [r8]);
            r3 = r6.dispatchCommand;
            r3 = Reflect.apply(r3, r6, [r5, r4, r7]);
          }
        }
        r2 = void 0;
        return r2;
      }
      r3 = globalThis;
      r5 = H.globalValue("Error");
      r4 = void 0;
      r11 = "dispatchViewManagerCommand: found null reactTag";
      r12 = r4;
      r3 = Reflect.construct(r5, [r11]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F19290
  function make19290(env) {
    return H.capture(function fn19290(arg1, arg2, arg3, arg4, arg5, arg6) {
      const value = env[0];
      value(arg1, arg2, arg3, arg4);
      return void 0;
    }, env);
  }

  return make58(void 0);
};
