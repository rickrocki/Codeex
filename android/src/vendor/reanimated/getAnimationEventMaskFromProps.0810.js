// Metro 810 · getAnimationEventMaskFromProps
module.exports = function(H) {
  // F811
  function make811(env) {
    return H.capture(function module810(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE = void 0;
      exports.TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE = void 0;
      exports.getAnimationEventMaskFromProps = make7091(scope);
      exports.getTransitionEventMaskFromProps = make7092(scope);
      const value2 = {animationStart: "onCSSAnimationStart", animationEnd: "onCSSAnimationEnd", animationIteration: "onCSSAnimationIteration", animationCancel: "onCSSAnimationCancel"};
      exports.ANIMATION_CALLBACK_PROP_BY_EVENT_TYPE = value2;
      const value3 = {transitionRun: "onCSSTransitionRun", transitionStart: "onCSSTransitionStart", transitionEnd: "onCSSTransitionEnd", transitionCancel: "onCSSTransitionCancel"};
      exports.TRANSITION_CALLBACK_PROP_BY_EVENT_TYPE = value3;
      const global_Object2 = H.globalValue("Object");
      const get_fromEntries = global_Object2.fromEntries;
      const global_Object3 = H.globalValue("Object");
      const get_entries = global_Object3.entries;
      const value4 = Reflect.apply(get_entries, global_Object3, [value2]);
      const get_map = value4.map;
      const value5 = make20843(void 0);
      const value6 = Reflect.apply(get_map, value4, [value5]);
      const value7 = Reflect.apply(get_fromEntries, global_Object2, [value6]);
      scope[2] = value7;
      const global_Object4 = H.globalValue("Object");
      const get_fromEntries2 = global_Object4.fromEntries;
      const global_Object5 = H.globalValue("Object");
      const get_entries2 = global_Object5.entries;
      const value8 = Reflect.apply(get_entries2, global_Object5, [value3]);
      const get_map2 = value8.map;
      const value9 = make20843(void 0);
      const value10 = Reflect.apply(get_map2, value8, [value9]);
      const value11 = Reflect.apply(get_fromEntries2, global_Object4, [value10]);
      scope[3] = value11;
      return void 0;
    }, env);
  }

  // F7091 · getAnimationEventMaskFromProps
  function make7091(env) {
    return H.capture(function getAnimationEventMaskFromProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 13:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 78; continue; }
              handler = 71;
              r6 = r0;
              r7 = r4[0];
              r5 = r4[1];
              r5 = r5[0];
              r5 = Reflect.apply(r7, r1, [r5]);
              r7 = r5.CSS_EVENT_MASK;
              r5 = r4[2];
              r5 = r5[r8];
              r5 = r7[r5];
              r0 = r6 | r5;
              block = 13; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F7092 · getTransitionEventMaskFromProps
  function make7092(env) {
    return H.capture(function getTransitionEventMaskFromProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = env;
              r0 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 13:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 78; continue; }
              handler = 71;
              r6 = r0;
              r7 = r4[0];
              r5 = r4[1];
              r5 = r5[0];
              r5 = Reflect.apply(r7, r1, [r5]);
              r7 = r5.CSS_EVENT_MASK;
              r5 = r4[3];
              r5 = r5[r8];
              r5 = r7[r5];
              r0 = r6 | r5;
              block = 13; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F20843
  function make20843(env) {
    return H.capture(function fn20843(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r4 = r3;
      r1 = void 0;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = [];
      r3[0] = r5;
      r3[1] = r4;
      return r3;
    }, env);
  }

  return make811(void 0);
};
