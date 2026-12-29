// Metro 862 · unprocessSettledUpdate
module.exports = function(H) {
  // F863
  function make863(env) {
    return H.capture(function module862(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = H.scope(env);
      r7 = metroRequire;
      r5[0] = r7;
      r8 = exports;
      r6 = dependencies;
      r5[1] = r6;
      r4 = make7314(r5);
      r5[5] = r4;
      r9 = make7317(r5);
      r5[7] = r9;
      r9 = globalThis;
      r13 = H.globalValue("Object");
      r12 = r13.defineProperty;
      r11 = "__esModule";
      r10 = {value: true};
      r10 = Reflect.apply(r12, r13, [r8, r11, r10]);
      r2 = void 0;
      r8.PropsRegistryGarbageCollector = r2;
      r8.requestSettledPropsSync = r2;
      r8.unprocessSettledUpdate = r4;
      r0 = 500;
      r5[2] = r0;
      r4 = r6[0];
      r4 = Reflect.apply(r7, r2, [r4]);
      r10 = r4.getStaticFeatureFlag;
      r4 = "FORCE_REACT_RENDER_FOR_SETTLED_ANIMATIONS";
      r4 = Reflect.apply(r10, r2, [r4]);
      if (r4) {
        r10 = r6[0];
        r10 = Reflect.apply(r7, r2, [r10]);
        r11 = r10.getStaticFeatureFlag;
        r10 = "USE_ANIMATION_BACKEND";
        r10 = Reflect.apply(r11, r2, [r10]);
        r4 = !r10;
      }
      r11 = null;
      if (r4) {
        r4 = r6[1];
        r4 = Reflect.apply(r7, r2, [r4]);
        r4 = r4.IS_JEST;
        r11 = null;
        if (!(r4)) {
          r4 = r6[2];
          r4 = Reflect.apply(r7, r2, [r4]);
          r10 = r4.createSynchronizable;
          r1 = false;
          r4 = {fixedType: true};
          r11 = Reflect.apply(r10, r2, [r1, r4]);
        }
      }
      r4 = make7313(r5);
      r5[3] = r11;
      r10 = [];
      r12 = {code: "(function requestSettledPropsSync_Pnpm_PropsRegistryGarbageCollectorNativeTs1(){let[syncRequested,scheduleOnRN,startSettledPropsSync]=this.__closure;if(!syncRequested){return;}let shouldStartSync=false;syncRequested.setBlocking(function(requested){shouldStartSync=!requested;return true;});if(shouldStartSync){scheduleOnRN(startSettledPropsSync);}})"};
      r10[0] = r12;
      r10[1] = r11;
      r6 = r6[2];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.scheduleOnRN;
      r10[2] = r6;
      r10[3] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r7 = r10;
      r6 = H.begin(r7);
      r10 = r7;
      step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
      r10 = r6;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r11;
      }
      r14 = void 0;
      if (!(r1)) {
        r11 = r7;
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r12 = r6;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r4[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r7;
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r12 = r6;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r4[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r11 = r6;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r7;
          r1 = r3;
        }
      }
      r4[2] = r12;
      if (!(r1)) {
        H.close(r6, false);
      }
      r7 = make7315(r5);
      r6 = make7316(r5);
      r4 = make20901(r4);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r4.__closure = r11;
      r0 = 11169921186034.0;
      r4.__workletHash = r0;
      r4.__initData = r10;
      r8.requestSettledPropsSync = r4;
      r4 = {viewsMap: null, intervalId: null, registerView: null, unregisterView: null, startSync: null, isViewRegistered: null, syncPropsBackToReact: null, registerInterval: null, unregisterInterval: null};
      r9 = H.globalValue("Map");
      r10 = void 0;
      r18 = r10;
      r9 = Reflect.construct(r9, []);
      r9 = H.isObject(r9) ? r9 : r10;
      r4.viewsMap = r9;
      r9 = make7318(r2);
      r4.registerView = r9;
      r9 = make7319(r5);
      r4.unregisterView = r9;
      r9 = make7320(r2);
      r4.startSync = r9;
      r9 = make7321(r5);
      r4.isViewRegistered = r9;
      r9 = make7322(r5);
      r4.syncPropsBackToReact = r9;
      r9 = make7323(r5);
      r4.registerInterval = r9;
      r9 = make7324(r2);
      r4.unregisterInterval = r9;
      r8.PropsRegistryGarbageCollector = r4;
      r5[4] = r4;
      r4 = {boxShadow: null, backgroundImage: null, experimental_backgroundImage: null};
      r4.boxShadow = r7;
      r4.backgroundImage = r6;
      r4.experimental_backgroundImage = r6;
      r5[6] = r4;
      return r2;
    }, env);
  }

  // F7313 · startSettledPropsSync
  function make7313(env) {
    return H.capture(function startSettledPropsSync() {
      "use strict";
      const value = env[4];
      const get_startSync = value.startSync;
      Reflect.apply(get_startSync, value, []);
      return void 0;
    }, env);
  }

  // F7314 · unprocessSettledUpdate
  function make7314(env) {
    return H.capture(function unprocessSettledUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r6 = r0.props;
              r2 = r0.style;
              r5 = r0.keysLastWrittenByAnimatedStyle;
              r0 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r4 = r1[0];
              r3 = r1[1];
              r10 = r3[4];
              r10 = Reflect.apply(r4, r0, [r10]);
              r10 = r10.unprocessColorsInProps;
              r10 = Reflect.apply(r10, r0, [r6]);
              r3 = r3[4];
              r3 = Reflect.apply(r4, r0, [r3]);
              r3 = r3.unprocessColorsInProps;
              r3 = Reflect.apply(r3, r0, [r2]);
              r3 = r5;
              r4 = H.begin(r3);
            case 86:
              handler = -1;
              r10 = r3;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 204; continue; }
              handler = 197;
              r9 = r11;
              r10 = r1[6];
              r10 = r10[r11];
              r8 = r10;
              if (r10) { block = 119; continue; }
              block = 86; continue;
            case 119:
              handler = 197;
              r12 = [];
              r12[0] = r6;
              r12[1] = r2;
              r10 = r12;
              r11 = H.begin(r10);
            case 137:
              handler = 197;
              r12 = r10;
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r12 = r11;
              if (r12 === r0) { block = 195; continue; }
              handler = 188;
              r7 = r13;
              r12 = r9;
              r12 = r12 in r13;
              if (!r12) { block = 186; continue; }
              r14 = r7;
              r13 = r9;
              r15 = r8;
              r12 = r14[r13];
              r12 = Reflect.apply(r15, r0, [r12]);
              r14[r13] = r12;
            case 186:
              handler = 188;
              block = 137; continue;
            case 188:
              handler = 197;
              r10 = caught;
              H.close(r11, true);
              throw r10;
            case 195:
              handler = 197;
              block = 86; continue;
            case 197:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 204:
              handler = -1;
              r4 = r5.includes;
              r3 = "resizeMode";
              r3 = Reflect.apply(r4, r5, [r3]);
              if (!r3) { block = 249; continue; }
              r4 = r1[0];
              r3 = r1[1];
              r3 = r3[5];
              r3 = Reflect.apply(r4, r0, [r3]);
              r3 = r3.unprocessObjectFit;
              r3 = Reflect.apply(r3, r0, [r2]);
            case 249:
              handler = -1;
              r4 = r5.includes;
              r3 = "textAlignVertical";
              r3 = Reflect.apply(r4, r5, [r3]);
              if (!r3) { block = 294; continue; }
              r3 = r1[0];
              r1 = r1[1];
              r1 = r1[6];
              r1 = Reflect.apply(r3, r0, [r1]);
              r1 = r1.unprocessVerticalAlign;
              r1 = Reflect.apply(r1, r0, [r2]);
            case 294:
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

  // F7315 · unprocessBoxShadow
  function make7315(env) {
    return H.capture(function unprocessBoxShadow(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r0 = Reflect.apply(r0, r1, [r2]);
      if (!(r0)) {
        return r2;
      }
      r0 = env;
      r1 = r2.map;
      r0 = make20899(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F7316 · unprocessBackgroundImage
  function make7316(env) {
    return H.capture(function unprocessBackgroundImage(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r0 = globalThis;
      r1 = H.globalValue("Array");
      r0 = r1.isArray;
      r0 = Reflect.apply(r0, r1, [r2]);
      if (!(r0)) {
        return r2;
      }
      r0 = env;
      r1 = r2.map;
      r0 = make20900(r0);
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F7317 · unprocessColorStop
  function make7317(env) {
    return H.capture(function unprocessColorStop(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r4 = r2.color;
      r5 = r2.position;
      r1 = null;
      r3 = null;
      if (!(r4 === r3)) {
        r2 = env;
        r6 = r2[0];
        r2 = r2[1];
        r2 = r2[4];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.unprocessColor;
        r3 = Reflect.apply(r2, r0, [r4]);
      }
      r2 = {color: null, positions: null};
      r2.color = r3;
      r3 = void 0;
      if (!(r5 === r1)) {
        r4 = [];
        r4[0] = r5;
        r3 = r4;
      }
      r2.positions = r3;
      return r2;
    }, env);
  }

  // F7318 · registerView
  function make7318(env) {
    return H.capture(function registerView(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r5 = arg1;
      r3 = r2.viewsMap;
      r1 = r3.has;
      r1 = Reflect.apply(r1, r3, [r5]);
      if (!(r1)) {
        r4 = arg2;
        r3 = r2.viewsMap;
        r1 = r3.set;
        r1 = Reflect.apply(r1, r3, [r5, r4]);
        r1 = r2.startSync;
        r1 = Reflect.apply(r1, r2, []);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F7319 · unregisterView
  function make7319(env) {
    return H.capture(function unregisterView(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = this;
      r5 = r4.viewsMap;
      r3 = r5.delete;
      r2 = arg1;
      r2 = Reflect.apply(r3, r5, [r2]);
      if (r2) {
        r2 = r4.viewsMap;
        r2 = r2.size;
        r0 = 0;
        if (!(!(r2 === r0))) {
          r2 = env;
          r3 = r4.unregisterInterval;
          r3 = Reflect.apply(r3, r4, []);
          r3 = r2[3];
          r1 = null;
          if (!(r3 == r1)) {
            r2 = r3.setBlocking;
            r1 = false;
            r2 = Reflect.apply(r2, r3, [r1]);
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F7320 · startSync
  function make7320(env) {
    return H.capture(function startSync() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = this;
      r2 = r3.viewsMap;
      r2 = r2.size;
      r0 = 0;
      if (!(r2 === r0)) {
        r2 = r3.intervalId;
        r1 = null;
        if (!(!(r2 === r1))) {
          r2 = r3.registerInterval;
          r2 = Reflect.apply(r2, r3, []);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F7321 · isViewRegistered
  function make7321(env) {
    return H.capture(function isViewRegistered(arg1) {
      "use strict";
      const value = env[4];
      const get_viewsMap = value.viewsMap;
      const get_has = get_viewsMap.has;
      return Reflect.apply(get_has, get_viewsMap, [arg1]);
    }, env);
  }

  // F7322 · syncPropsBackToReact
  function make7322(env) {
    return H.capture(function syncPropsBackToReact() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = this;
              r1 = env;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = r1[0];
              r3 = r1[1];
              r3 = r3[3];
              r3 = Reflect.apply(r4, r0, [r3]);
              r5 = r3.ReanimatedModule;
              r4 = r5.getSettledUpdates;
              r3 = r2.isViewRegistered;
              r3 = Reflect.apply(r4, r5, [r3]);
              r4 = r3;
              r5 = H.begin(r4);
              r3 = null;
            case 60:
              handler = -1;
              r8 = r4;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r8 = r5;
              if (r8 === r0) { block = 146; continue; }
              handler = 139;
              r11 = r9.viewTag;
              r7 = r9.props;
              r6 = r9.style;
              r10 = r2.viewsMap;
              r8 = r10.get;
              r11 = Reflect.apply(r8, r10, [r11]);
              r8 = r1[5];
              r8 = Reflect.apply(r8, r0, [r9]);
              if (r11 == r3) { block = 137; continue; }
              r10 = r11._syncStylePropsBackToReact;
              r9 = r7;
              r8 = r6;
              r8 = Reflect.apply(r10, r11, [r9, r8]);
            case 137:
              handler = 139;
              block = 60; continue;
            case 139:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 146:
              handler = -1;
              r5 = r1[3];
              if (r5 == r3) { block = 167; continue; }
              r4 = r5.setBlocking;
              r3 = false;
              r3 = Reflect.apply(r4, r5, [r3]);
            case 167:
              handler = -1;
              r3 = r1[0];
              r1 = r1[1];
              r1 = r1[3];
              r1 = Reflect.apply(r3, r0, [r1]);
              r4 = r1.ReanimatedModule;
              r3 = r4.hasPendingSettledUpdates;
              r1 = r2.isViewRegistered;
              r1 = Reflect.apply(r3, r4, [r1]);
              if (r1) { block = 220; continue; }
              r1 = r2.unregisterInterval;
              r1 = Reflect.apply(r1, r2, []);
            case 220:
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

  // F7323 · registerInterval
  function make7323(env) {
    return H.capture(function registerInterval() {
      "use strict";
      const global_setInterval = H.globalValue("setInterval");
      const get_syncPropsBackToReact = this.syncPropsBackToReact;
      const get_bind = get_syncPropsBackToReact.bind;
      const value = Reflect.apply(get_bind, get_syncPropsBackToReact, [this]);
      const value2 = env[2];
      const value3 = global_setInterval(value, value2);
      this.intervalId = value3;
      return void 0;
    }, env);
  }

  // F7324 · unregisterInterval
  function make7324(env) {
    return H.capture(function unregisterInterval() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = this;
      r3 = r2.intervalId;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2.intervalId;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.intervalId = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F20899
  function make20899(env) {
    return H.capture(function fn20899(arg1) {
      "use strict";
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[4];
      const value5 = value2(value4);
      const get_unprocessColor = value5.unprocessColor;
      const get_color = arg1.color;
      const value6 = get_unprocessColor(get_color);
      H.own(value, "color", value6);
      return value;
    }, env);
  }

  // F20900
  function make20900(env) {
    return H.capture(function fn20900(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg1;
      r3 = r2.colorStops;
      r1 = r3.map;
      r0 = env;
      r0 = r0[7];
      r1 = Reflect.apply(r1, r3, [r0]);
      r3 = r2.type;
      r0 = "linear-gradient";
      if (!(r3 === r0)) {
        r0 = {};
        r8 = r0;
        r7 = r2;
        r3 = H.spread(r8, r7);
        H.own(r0, "colorStops", r1);
        return r0;
      }
      r0 = {};
      r8 = r0;
      r7 = r2;
      r3 = H.spread(r8, r7);
      r2 = r2.direction;
      r4 = r2.type;
      r6 = r2.value;
      r3 = "angle";
      r2 = r6;
      if (!(!(r4 === r3))) {
        r3 = globalThis;
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r4 = "deg";
        r3 = "";
        r2 = Reflect.apply(r5, r3, [r6, r4]);
      }
      H.own(r0, "direction", r2);
      H.own(r0, "colorStops", r1);
      return r0;
    }, env);
  }

  // F20901 · requestSettledPropsSync
  function make20901(env) {
    return H.capture(function requestSettledPropsSync() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r5 = r1[0];
      if (!(r5)) {
        r0 = void 0;
        return r0;
      }
      r2 = H.scope(null);
      r0 = false;
      r2[0] = r0;
      r4 = r5.setBlocking;
      r3 = make30999(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = r2[0];
      if (r0) {
        r2 = r1[1];
        r1 = r1[2];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F30999
  function make30999(env) {
    return H.capture(function fn30999(arg1) {
      "use strict";
      const value = !arg1;
      env[0] = value;
      return true;
    }, env);
  }

  return make863(void 0);
};
