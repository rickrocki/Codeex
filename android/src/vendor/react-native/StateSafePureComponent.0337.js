// Metro 337 · StateSafePureComponent
module.exports = function(H) {
  // F338
  function make338(env) {
    return H.capture(function module337(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r2, r5, r3]);
      r0 = void 0;
      r2.default = r0;
      r3 = r1[0];
      r7 = Reflect.apply(r6, r0, [r3]);
      r5 = r7.default;
      r3 = r1[1];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = Reflect.apply(r5, r7, [r3]);
      r4[0] = r3;
      r3 = r1[2];
      r5 = Reflect.apply(r6, r0, [r3]);
      r3 = r5.default;
      r1 = r1[3];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r3, r5, [r1]);
      r1 = r1.PureComponent;
      r1 = H.derived(make5207(r4), r1); r3 = r1.prototype;
      r6 = "setState";
      r5 = make5208(r4);
      H.own(r3, r6, r5, false);
      r6 = "_installSetStateHooks";
      r5 = make5209(r4);
      H.own(r3, r6, r5, false);
      r4[2] = r1;
      r4[1] = r3;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5207 · StateSafePureComponent
  function make5207(env) {
    return H.capture(function StateSafePureComponent(arg1) {
      "use strict";
      const get_target = new.target;
      const value = env[2];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      H.own(value4, "_inAsyncStateUpdate", false);
      const get__installSetStateHooks = value4._installSetStateHooks;
      Reflect.apply(get__installSetStateHooks, value4, []);
      return value4;
    }, env);
  }

  // F5208 · setState
  function make5208(env) {
    return H.capture(function setState(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r2 = env;
      r1 = H.scope(null);
      r1[1] = r4;
      r6 = arg1;
      r1[0] = r6;
      r3 = arg2;
      if (!(typeof r6 === "function")) {
        r5 = r2[1];
        r5 = H.proto(r5);
        r5 = Reflect.get(r5, "setState", r4);
        r5 = Reflect.apply(r5, r4, [r6, r3]);
      } else {
        r2 = r2[1];
        r2 = H.proto(r2);
        r2 = Reflect.get(r2, "setState", r4);
        r1 = make19734(r1);
        r1 = Reflect.apply(r2, r4, [r1, r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5209 · _installSetStateHooks
  function make5209(env) {
    return H.capture(function _installSetStateHooks() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      const get_props = this.props;
      scope[1] = get_props;
      const get_state = this.state;
      scope[2] = get_state;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {get: null, set: null};
      value.get = make19735(scope);
      value.set = make19736(scope);
      Reflect.apply(get_defineProperty, global_Object, [this, "props", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {get: null, set: null};
      value2.get = make19737(scope);
      value2.set = make19738(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [this, "state", value2]);
      return void 0;
    }, env);
  }

  // F19734
  function make19734(env) {
    return H.capture(function fn19734(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = void 0;
              r0 = void 0;
              r2 = r1[1];
              r3 = true;
              r2._inAsyncStateUpdate = r3;
              handler = 45;
              r4 = arg1;
              r3 = arg2;
              r1 = r1[0];
              r0 = Reflect.apply(r1, r5, [r4, r3]);
              handler = -1;
              r1 = false;
              r2._inAsyncStateUpdate = r1;
              return r0;
            case 45:
              handler = 49;
              r0 = caught;
              throw r0;
            case 49:
              handler = -1;
              r0 = caught;
              r1 = false;
              r2._inAsyncStateUpdate = r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F19735 · get
  function make19735(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = env[0];
      const get__inAsyncStateUpdate = value2._inAsyncStateUpdate;
      const value3 = !get__inAsyncStateUpdate;
      get_default(value3, "\"this.props\" should not be accessed during state updates");
      return env[1];
    }, env);
  }

  // F19736 · set
  function make19736(env) {
    return H.capture(function set(arg1) {
      "use strict";
      env[1] = arg1;
      return void 0;
    }, env);
  }

  // F19737 · get
  function make19737(env) {
    return H.capture(function get() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const get_default = value.default;
      const value2 = env[0];
      const get__inAsyncStateUpdate = value2._inAsyncStateUpdate;
      const value3 = !get__inAsyncStateUpdate;
      get_default(value3, "\"this.state\" should not be accessed during state updates");
      return env[2];
    }, env);
  }

  // F19738 · set
  function make19738(env) {
    return H.capture(function set(arg1) {
      "use strict";
      env[2] = arg1;
      return void 0;
    }, env);
  }

  return make338(void 0);
};
