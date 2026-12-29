// Metro 818 · CSSCallbackStore
module.exports = function(H) {
  // F819
  function make819(env) {
    return H.capture(function module818(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = exports;
      r1 = globalThis;
      r5 = H.globalValue("Object");
      r4 = r5.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r4, r5, [r2, r3, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = make7123(r0); r3 = r1.prototype;
      r5 = r3;
      r4 = "sync";
      r3 = make7124(r0);
      H.own(r5, r4, r3, false);
      r4 = "detach";
      r3 = make7125(r0);
      H.own(r5, r4, r3, false);
      r4 = "invoke";
      r3 = make7126(r0);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F7123 · CSSCallbackStore
  function make7123(env) {
    return H.capture(function CSSCallbackStore(arg1) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({callbacks: null, present: null}, get_prototype);
      const value2 = {};
      value.callbacks = value2;
      const global_Set = H.globalValue("Set");
      const value3 = Reflect.construct(global_Set, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      value.present = value4;
      value.props = arg1;
      return value;
    }, env);
  }

  // F7124 · sync
  function make7124(env) {
    return H.capture(function sync(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = this;
              r6 = arg1;
              r0 = void 0;
              r1 = void 0;
              r8 = void 0;
              r7 = void 0;
              r3.callbacks = r6;
              r1 = false;
              r2 = r3.props;
              r5 = r2;
              r4 = H.begin(r5);
            case 33:
              handler = -1;
              r9 = r5;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r10 = r4;
              if (r10 === r0) { block = 176; continue; }
              handler = 169;
              r8 = r9;
              r9 = r6[r9];
              r7 = typeof r9 === "function";
              if (!(typeof r9 === "function")) { block = 115; continue; }
              r11 = r3.present;
              r10 = r11.has;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (r9) { block = 115; continue; }
              r11 = r3.present;
              r10 = r11.add;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
              r1 = true;
              block = 164; continue;
            case 115:
              handler = 169;
              r9 = r7;
              if (r9) { block = 164; continue; }
              r11 = r3.present;
              r10 = r11.has;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (!r9) { block = 164; continue; }
              r11 = r3.present;
              r10 = r11.delete;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
              r1 = true;
            case 164:
              handler = 169;
              block = 33; continue;
            case 169:
              handler = -1;
              r2 = caught;
              H.close(r4, true);
              throw r2;
            case 176:
              handler = -1;
              if (!r1) { block = 196; continue; }
              r2 = r3.onPresenceChanged;
              r1 = r3.present;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 196:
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

  // F7125 · detach
  function make7125(env) {
    return H.capture(function detach() {
      "use strict";
      const get_sync = this.sync;
      const value = {};
      Reflect.apply(get_sync, this, [value]);
      return void 0;
    }, env);
  }

  // F7126 · invoke
  function make7126(env) {
    return H.capture(function invoke(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = r1.callbacks;
      r1 = arg1;
      r2 = r3[r1];
      r0 = null;
      if (!(r2 == r0)) {
        r1 = arg2;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make819(void 0);
};
