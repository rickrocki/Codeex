// Metro 1586 · PanGesture
module.exports = function(H) {
  // F1587
  function make1587(env) {
    return H.capture(function module1586(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r4.PanGesture = r1;
      r6 = [];
      r3 = {code: "(function changeEventCalculator_Pnpm_panGestureTs1(current,previous){let changePayload;if(previous===undefined){changePayload={changeX:current.translationX,changeY:current.translationY};}else{changePayload={changeX:current.translationX-previous.translationX,changeY:current.translationY-previous.translationY};}return{...current,...changePayload};})"};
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
      r7 = make23138(r1);
      r0 = 9504511538526.0;
      r7.__workletHash = r0;
      r7.__initData = r8;
      r6[0] = r7;
      r3 = r3[0];
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.ContinousBaseGesture;
      r3 = H.derived(make11473(r6), r3); r5 = r3.prototype;
      r8 = "activeOffsetY";
      r7 = make11474(r1);
      H.own(r5, r8, r7, false);
      r8 = "activeOffsetX";
      r7 = make11475(r1);
      H.own(r5, r8, r7, false);
      r8 = "failOffsetY";
      r7 = make11476(r1);
      H.own(r5, r8, r7, false);
      r8 = "failOffsetX";
      r7 = make11477(r1);
      H.own(r5, r8, r7, false);
      r8 = "minPointers";
      r7 = make11478(r1);
      H.own(r5, r8, r7, false);
      r8 = "maxPointers";
      r7 = make11479(r1);
      H.own(r5, r8, r7, false);
      r8 = "minDistance";
      r7 = make11480(r1);
      H.own(r5, r8, r7, false);
      r8 = "minVelocity";
      r7 = make11481(r1);
      H.own(r5, r8, r7, false);
      r8 = "minVelocityX";
      r7 = make11482(r1);
      H.own(r5, r8, r7, false);
      r8 = "minVelocityY";
      r7 = make11483(r1);
      H.own(r5, r8, r7, false);
      r8 = "averageTouches";
      r7 = make11484(r1);
      H.own(r5, r8, r7, false);
      r8 = "enableTrackpadTwoFingerGesture";
      r7 = make11485(r1);
      H.own(r5, r8, r7, false);
      r8 = "activateAfterLongPress";
      r7 = make11486(r1);
      H.own(r5, r8, r7, false);
      r8 = "onChange";
      r7 = make11487(r6);
      H.own(r5, r8, r7, false);
      r6[2] = r3;
      r6[1] = r5;
      r4.PanGesture = r3;
      return r1;
    }, env);
  }

  // F11473 · PanGesture
  function make11473(env) {
    return H.capture(function PanGesture() {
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
      value4.handlerName = "PanGestureHandler";
      return value4;
    }, env);
  }

  // F11474 · activeOffsetY
  function make11474(env) {
    return H.capture(function activeOffsetY(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = arg1;
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 61; continue; }
            r0 = 0;
            if (r2 < r0) { block = 47; continue; }
            r3 = r1.config;
            r3.activeOffsetYEnd = r2;
            block = 93; continue;
          case 47:
            r3 = r1.config;
            r3.activeOffsetYStart = r2;
            block = 93; continue;
          case 61:
            r4 = r1.config;
            r3 = r2[0];
            r4.activeOffsetYStart = r3;
            r3 = r1.config;
            r2 = r2[1];
            r3.activeOffsetYEnd = r2;
          case 93:
            return r1;
        }
      }
    }, env);
  }

  // F11475 · activeOffsetX
  function make11475(env) {
    return H.capture(function activeOffsetX(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = arg1;
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 61; continue; }
            r0 = 0;
            if (r2 < r0) { block = 47; continue; }
            r3 = r1.config;
            r3.activeOffsetXEnd = r2;
            block = 93; continue;
          case 47:
            r3 = r1.config;
            r3.activeOffsetXStart = r2;
            block = 93; continue;
          case 61:
            r4 = r1.config;
            r3 = r2[0];
            r4.activeOffsetXStart = r3;
            r3 = r1.config;
            r2 = r2[1];
            r3.activeOffsetXEnd = r2;
          case 93:
            return r1;
        }
      }
    }, env);
  }

  // F11476 · failOffsetY
  function make11476(env) {
    return H.capture(function failOffsetY(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = arg1;
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 61; continue; }
            r0 = 0;
            if (r2 < r0) { block = 47; continue; }
            r3 = r1.config;
            r3.failOffsetYEnd = r2;
            block = 93; continue;
          case 47:
            r3 = r1.config;
            r3.failOffsetYStart = r2;
            block = 93; continue;
          case 61:
            r4 = r1.config;
            r3 = r2[0];
            r4.failOffsetYStart = r3;
            r3 = r1.config;
            r2 = r2[1];
            r3.failOffsetYEnd = r2;
          case 93:
            return r1;
        }
      }
    }, env);
  }

  // F11477 · failOffsetX
  function make11477(env) {
    return H.capture(function failOffsetX(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = this;
            r2 = arg1;
            r3 = globalThis;
            r4 = H.globalValue("Array");
            r3 = r4.isArray;
            r3 = Reflect.apply(r3, r4, [r2]);
            if (r3) { block = 61; continue; }
            r0 = 0;
            if (r2 < r0) { block = 47; continue; }
            r3 = r1.config;
            r3.failOffsetXEnd = r2;
            block = 93; continue;
          case 47:
            r3 = r1.config;
            r3.failOffsetXStart = r2;
            block = 93; continue;
          case 61:
            r4 = r1.config;
            r3 = r2[0];
            r4.failOffsetXStart = r3;
            r3 = r1.config;
            r2 = r2[1];
            r3.failOffsetXEnd = r2;
          case 93:
            return r1;
        }
      }
    }, env);
  }

  // F11478 · minPointers
  function make11478(env) {
    return H.capture(function minPointers(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minPointers = arg1;
      return this;
    }, env);
  }

  // F11479 · maxPointers
  function make11479(env) {
    return H.capture(function maxPointers(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.maxPointers = arg1;
      return this;
    }, env);
  }

  // F11480 · minDistance
  function make11480(env) {
    return H.capture(function minDistance(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minDist = arg1;
      return this;
    }, env);
  }

  // F11481 · minVelocity
  function make11481(env) {
    return H.capture(function minVelocity(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minVelocity = arg1;
      return this;
    }, env);
  }

  // F11482 · minVelocityX
  function make11482(env) {
    return H.capture(function minVelocityX(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minVelocityX = arg1;
      return this;
    }, env);
  }

  // F11483 · minVelocityY
  function make11483(env) {
    return H.capture(function minVelocityY(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.minVelocityY = arg1;
      return this;
    }, env);
  }

  // F11484 · averageTouches
  function make11484(env) {
    return H.capture(function averageTouches(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.avgTouches = arg1;
      return this;
    }, env);
  }

  // F11485 · enableTrackpadTwoFingerGesture
  function make11485(env) {
    return H.capture(function enableTrackpadTwoFingerGesture(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.enableTrackpadTwoFingerGesture = arg1;
      return this;
    }, env);
  }

  // F11486 · activateAfterLongPress
  function make11486(env) {
    return H.capture(function activateAfterLongPress(arg1) {
      "use strict";
      const get_config = this.config;
      get_config.activateAfterLongPress = arg1;
      return this;
    }, env);
  }

  // F11487 · onChange
  function make11487(env) {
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

  // F23138 · changeEventCalculator
  function make23138(env) {
    return H.capture(function changeEventCalculator(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = arg2;
      r0 = void 0;
      if (!(r1 === r0)) {
        r2 = {changeX: null, changeY: null};
        r5 = r3.translationX;
        r4 = r1.translationX;
        r4 = r5 - r4;
        r2.changeX = r4;
        r4 = r3.translationY;
        r1 = r1.translationY;
        r1 = r4 - r1;
        r2.changeY = r1;
      } else {
        r1 = {changeX: null, changeY: null};
        r4 = r3.translationX;
        r1.changeX = r4;
        r4 = r3.translationY;
        r1.changeY = r4;
        r2 = r1;
      }
      r1 = {};
      r7 = r1;
      r6 = r3;
      r3 = H.spread(r7, r6);
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  return make1587(void 0);
};
