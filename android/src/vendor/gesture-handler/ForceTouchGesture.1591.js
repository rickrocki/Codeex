// Metro 1591 · ForceTouchGesture
module.exports = function(H) {
  // F1592
  function make1592(env) {
    return H.capture(function module1591(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.ForceTouchGesture = r1;
      r6 = [];
      r3 = {code: "(function changeEventCalculator_Pnpm_forceTouchGestureTs1(current,previous){let changePayload;if(previous===undefined){changePayload={forceChange:current.force};}else{changePayload={forceChange:current.force-previous.force};}return{...current,...changePayload};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r2 = r6 === r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r5;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r6 = H.scope(env);
      r5 = metroRequire;
      r3 = dependencies;
      r7 = make23141(r1);
      r0 = 14930773822007.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r6[0] = r7;
      r3 = r3[0];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.ContinousBaseGesture;
      r3 = H.derived(make11499(r6), r3); r5 = r3.prototype;
      r8 = "minForce";
      r7 = make11500(r1);
      H.own(r5, r8, r7, false);
      r8 = "maxForce";
      r7 = make11501(r1);
      H.own(r5, r8, r7, false);
      r8 = "feedbackOnActivation";
      r7 = make11502(r1);
      H.own(r5, r8, r7, false);
      r8 = "onChange";
      r7 = make11503(r6);
      H.own(r5, r8, r7, false);
      r6[2] = r3;
      r6[1] = r5;
      r4.ForceTouchGesture = r3;
      return r1;
    }, env);
  }

  // F11499 · ForceTouchGesture
  function make11499(env) {
    return H.capture(function ForceTouchGesture() {
      "use strict";
      const get_target = new.target;
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = {};
      H.own(value4, "config", value5);
      value4.handlerName = "ForceTouchGestureHandler";
      return value4;
    }, env);
  }

  // F11500 · minForce
  function make11500(env) {
    return H.capture(function minForce(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minForce = arg1;
      return this;
    }, env);
  }

  // F11501 · maxForce
  function make11501(env) {
    return H.capture(function maxForce(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxForce = arg1;
      return this;
    }, env);
  }

  // F11502 · feedbackOnActivation
  function make11502(env) {
    return H.capture(function feedbackOnActivation(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.feedbackOnActivation = arg1;
      return this;
    }, env);
  }

  // F11503 · onChange
  function make11503(env) {
    return H.capture(function onChange(arg1) {
      "use strict";
      const get_handlers = this.handlers;
      const value = env[0];
      get_handlers.changeEventCalculator = value;
      const value2 = env[1];
      const value3 = H.proto(value2);
      const value4 = Reflect.get(value3, "onChange", this);
      return Reflect.apply(value4, this, [arg1]);
    }, env);
  }

  // F23141 · changeEventCalculator
  function make23141(env) {
    return H.capture(function changeEventCalculator(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = arg2;
      r0 = void 0;
      if (!(r1 === r0)) {
        r2 = {forceChange: null};
        r4 = r3.force;
        r1 = r1.force;
        r1 = r4 - r1;
        r2.forceChange = r1;
      } else {
        r1 = {forceChange: null};
        r4 = r3.force;
        r1.forceChange = r4;
        r2 = r1;
      }
      r1 = {};
      r6 = r1;
      r5 = r3;
      r3 = H.spread(r6, r5);
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  return make1592(void 0);
};
