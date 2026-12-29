// Metro 2606 · focusRegisteredAnswer
module.exports = function(H) {
  // F2607
  function make2607(env) {
    return H.capture(function module2606(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.focusRegisteredAnswer = make17607(scope);
      exports.hasAnswerText = make17605(scope);
      exports.registerAnswerFocusNode = make17606(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      scope[3] = null;
      return void 0;
    }, env);
  }

  // F17605 · hasAnswerText
  function make17605(env) {
    return H.capture(function hasAnswerText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = arg1;
      r4 = r2[0];
      r1 = r2[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r4 = r1.hasVisibleText;
      r1 = r3.text;
      r1 = Reflect.apply(r4, r0, [r1]);
      if (!(r1)) {
        r4 = r3.blocks;
        r0 = null;
        if (!(!(r4 == r0))) {
          r4 = [];
        }
        r3 = r4.some;
        r2 = make28025(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F17606 · registerAnswerFocusNode
  function make17606(env) {
    return H.capture(function registerAnswerFocusNode(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r4 = arg1;
      r5 = arg2;
      r0 = null;
      if (!(r5 === r0)) {
        r3 = {key: null, node: null};
        r3.key = r4;
        r3.node = r5;
        r2[3] = r3;
        r1 = void 0;
        return r1;
      }
      r3 = r2[3];
      if (!(r3 === r0)) {
        r3 = r3.key;
        if (!(!(r3 === r4))) {
          r2[3] = r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F17607 · focusRegisteredAnswer
  function make17607(env) {
    return H.capture(function focusRegisteredAnswer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = void 0;
              r0 = void 0;
              r2 = r1[3];
              r3 = null;
              if (r2 === r3) { block = 91; continue; }
              r5 = arg1;
              r3 = r2.key;
              if (!(r3 === r5)) { block = 91; continue; }
              handler = 85;
              r1 = r1[2];
              r3 = r1.findNodeHandle;
              r2 = r2.node;
              r2 = Reflect.apply(r3, r4, [r2]);
              r0 = r2;
              if (!(typeof r2 === "number")) { block = 81; continue; }
              r2 = r1.AccessibilityInfo;
              r1 = r2.setAccessibilityFocus;
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              r0 = true;
              return r0;
            case 81:
              handler = -1;
              r0 = false;
              return r0;
            case 85:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 91:
              handler = -1;
              r0 = false;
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

  // F28025
  function make28025(env) {
    return H.capture(function fn28025(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.type;
      r1 = "text";
      r1 = r3 === r1;
      if (r1) {
        r3 = env;
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.hasVisibleText;
        r2 = r2.text;
        r1 = Reflect.apply(r3, r0, [r2]);
      }
      return r1;
    }, env);
  }

  return make2607(void 0);
};
