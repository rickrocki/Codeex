// Metro 1595 · ComposedGesture
module.exports = function(H) {
  // F1596
  function make1596(env) {
    return H.capture(function module1595(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r4 = metroRequire;
      r3[0] = r4;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r5 = {value: true};
      r5 = Reflect.apply(r7, r8, [r2, r6, r5]);
      r0 = void 0;
      r2.ComposedGesture = r0;
      r2.ExclusiveGesture = r0;
      r2.SimultaneousGesture = r0;
      r3[2] = r0;
      r1 = r1[0];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.Gesture;
      r1 = H.derived(make11512(r3), r1); r4 = r1.prototype;
      r7 = r4;
      r5 = "prepareSingleGesture";
      r4 = make11513(r3);
      H.own(r7, r5, r4, false);
      r6 = "prepare";
      r4 = make11514(r0);
      H.own(r7, r6, r4, false);
      r5 = "initialize";
      r4 = make11515(r0);
      H.own(r7, r5, r4, false);
      r5 = "toGestureArray";
      r4 = make11516(r0);
      H.own(r7, r5, r4, false);
      r3[2] = r1;
      r3[3] = r1;
      r2.ComposedGesture = r1;
      r4 = H.derived(make11517(r3), r1); r5 = r4.prototype;
      r7 = r5;
      r5 = make11518(r0);
      H.own(r7, r6, r5, false);
      r3[4] = r4;
      r2.SimultaneousGesture = r4;
      r1 = H.derived(make11519(r3), r1); r4 = r1.prototype;
      r5 = r4;
      r4 = make11520(r0);
      H.own(r5, r6, r4, false);
      r3[5] = r1;
      r2.ExclusiveGesture = r1;
      return r0;
    }, env);
  }

  // F11512 · ComposedGesture
  function make11512(env) {
    return H.capture(function ComposedGesture() {
      "use strict";
      const value = H.rest(arguments, 0);
      const get_target = new.target;
      const value2 = env[3];
      const value3 = H.proto(value2);
      const value4 = Reflect.construct(value3, [], get_target);
      const value5 = H.isObject(value4) ? value4 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value6 = [];
      H.own(value5, "gestures", value6);
      const value7 = [];
      H.own(value5, "simultaneousGestures", value7);
      const value8 = [];
      H.own(value5, "requireGesturesToFail", value8);
      value5.gestures = value;
      return value5;
    }, env);
  }

  // F11513 · prepareSingleGesture
  function make11513(env) {
    return H.capture(function prepareSingleGesture(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r8 = arg2;
            r7 = arg3;
            r6 = r3[0];
            r5 = r3[1];
            r5 = r5[0];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.BaseGesture;
            r1 = r4 instanceof r5;
            if (r1) { block = 85; continue; }
            r3 = r3[2];
            r1 = r4 instanceof r3;
            if (!r1) { block = 300; continue; }
            r4.simultaneousGestures = r8;
            r4.requireGesturesToFail = r7;
            r3 = r4.prepare;
            r3 = Reflect.apply(r3, r4, []);
            block = 300; continue;
          case 85:
            r3 = r4.relationsSnapshot;
            r1 = null;
            if (!(r3 == r1)) { block = 141; continue; }
            r3 = {simultaneousWith: null, requireToFail: null};
            r5 = r4.config;
            r5 = r5.simultaneousWith;
            r3.simultaneousWith = r5;
            r5 = r4.config;
            r5 = r5.requireToFail;
            r3.requireToFail = r5;
            r4.relationsSnapshot = r3;
          case 141:
            r3 = {};
            r10 = r4.config;
            r11 = r3;
            r5 = H.spread(r11, r10);
            r5 = r4.relationsSnapshot;
            r6 = r5.simultaneousWith;
            if (r6 === r2) { block = 200; continue; }
            r5 = [];
            r9 = 0;
            r11 = r5;
            r10 = r6;
            r9 = H.append(r11, r10, r9);
            r11 = r5;
            r10 = r8;
            r0 = H.append(r11, r10, r9);
            block = 219; continue;
          case 200:
            r6 = [];
            r9 = 0;
            r11 = r6;
            r10 = r8;
            r0 = H.append(r11, r10, r9);
            r5 = r6;
          case 219:
            r3.simultaneousWith = r5;
            r5 = r4.relationsSnapshot;
            r6 = r5.requireToFail;
            if (r6 === r2) { block = 269; continue; }
            r5 = [];
            r9 = 0;
            r11 = r5;
            r10 = r6;
            r9 = H.append(r11, r10, r9);
            r11 = r5;
            r10 = r7;
            r0 = H.append(r11, r10, r9);
            block = 288; continue;
          case 269:
            r6 = [];
            r9 = 0;
            r11 = r6;
            r10 = r7;
            r0 = H.append(r11, r10, r9);
            r5 = r6;
          case 288:
            r3.requireToFail = r5;
            r4.config = r3;
          case 300:
            return r2;
        }
      }
    }, env);
  }

  // F11514 · prepare
  function make11514(env) {
    return H.capture(function prepare() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r0 = r3.gestures;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 17:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 65; continue; }
              handler = 58;
              r6 = r3.prepareSingleGesture;
              r5 = r3.simultaneousGestures;
              r4 = r3.requireGesturesToFail;
              r4 = Reflect.apply(r6, r3, [r7, r5, r4]);
              block = 17; continue;
            case 58:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 65:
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

  // F11515 · initialize
  function make11515(env) {
    return H.capture(function initialize() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r0 = r0.gestures;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 17:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r3 = r2;
              if (r3 === r0) { block = 50; continue; }
              handler = 43;
              r3 = r4.initialize;
              r3 = Reflect.apply(r3, r4, []);
              block = 17; continue;
            case 43:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 50:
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

  // F11516 · toGestureArray
  function make11516(env) {
    return H.capture(function toGestureArray() {
      "use strict";
      const get_gestures = this.gestures;
      const get_flatMap = get_gestures.flatMap;
      const value = make23144(void 0);
      return Reflect.apply(get_flatMap, get_gestures, [value]);
    }, env);
  }

  // F11517 · SimultaneousGesture
  function make11517(env) {
    return H.capture(function SimultaneousGesture() {
      "use strict";
      const value = env[4];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F11518 · prepare
  function make11518(env) {
    return H.capture(function prepare() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r4 = H.scope(env);
            r4[0] = r6;
            r7 = r6.gestures;
            r5 = r7.map;
            r4 = make23145(r4);
            r5 = Reflect.apply(r5, r7, [r4]);
            r4 = r6.gestures;
            r4 = r4.length;
            r0 = 0;
            r3 = r0 < r4;
            r1 = 1;
            if (!r3) { block = 106; continue; }
          case 54:
            r9 = r6.prepareSingleGesture;
            r4 = r6.gestures;
            r8 = r4[r0];
            r7 = r5[r0];
            r4 = r6.requireGesturesToFail;
            r4 = Reflect.apply(r9, r6, [r8, r7, r4]);
            r0 = r0 + r1;
            r4 = r6.gestures;
            r4 = r4.length;
            if (r0 < r4) { block = 54; continue; }
          case 106:
            r3 = void 0;
            return r3;
        }
      }
    }, env);
  }

  // F11519 · ExclusiveGesture
  function make11519(env) {
    return H.capture(function ExclusiveGesture() {
      "use strict";
      const value = env[5];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F11520 · prepare
  function make11520(env) {
    return H.capture(function prepare() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = this;
            r7 = r8.gestures;
            r6 = r7.map;
            r3 = void 0;
            r5 = make23146(r3);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = [];
            r5 = r8.gestures;
            r5 = r5.length;
            r0 = 0;
            r4 = r0 < r5;
            r1 = 1;
            if (!r4) { block = 131; continue; }
          case 53:
            r11 = r8.prepareSingleGesture;
            r5 = r8.gestures;
            r10 = r5[r0];
            r9 = r8.simultaneousGestures;
            r12 = r8.requireGesturesToFail;
            r5 = r12.concat;
            r5 = Reflect.apply(r5, r12, [r6]);
            r5 = Reflect.apply(r11, r8, [r10, r9, r5]);
            r9 = r6.concat;
            r5 = r7[r0];
            r6 = Reflect.apply(r9, r6, [r5]);
            r0 = r0 + r1;
            r5 = r8.gestures;
            r5 = r5.length;
            if (r0 < r5) { block = 53; continue; }
          case 131:
            return r3;
        }
      }
    }, env);
  }

  // F23144
  function make23144(env) {
    return H.capture(function fn23144(arg1) {
      "use strict";
      const get_toGestureArray = arg1.toGestureArray;
      return Reflect.apply(get_toGestureArray, arg1, []);
    }, env);
  }

  // F23145
  function make23145(env) {
    return H.capture(function fn23145(arg1) {
      "use strict";
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const get_gestures = value.gestures;
      const get_filter = get_gestures.filter;
      const value2 = make32014(scope);
      const value3 = Reflect.apply(get_filter, get_gestures, [value2]);
      const get_flatMap = value3.flatMap;
      const value4 = make32015(void 0);
      return Reflect.apply(get_flatMap, value3, [value4]);
    }, env);
  }

  // F23146
  function make23146(env) {
    return H.capture(function fn23146(arg1) {
      "use strict";
      const get_toGestureArray = arg1.toGestureArray;
      return Reflect.apply(get_toGestureArray, arg1, []);
    }, env);
  }

  // F32014
  function make32014(env) {
    return H.capture(function fn32014(arg1) {
      "use strict";
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F32015
  function make32015(env) {
    return H.capture(function fn32015(arg1) {
      "use strict";
      const get_toGestureArray = arg1.toGestureArray;
      return Reflect.apply(get_toGestureArray, arg1, []);
    }, env);
  }

  return make1596(void 0);
};
