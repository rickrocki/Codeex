// Metro 102 · ReadOnlyText
module.exports = function(H) {
  // F103
  function make103(env) {
    return H.capture(function module102(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r8 = metroRequire;
      r2 = exports;
      r5 = dependencies;
      r1 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r3 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r6, r7, [r2, r3, r1]);
      r0 = void 0;
      r2.ReadOnlyText_public = r0;
      r2.default = r0;
      r1 = r5[0];
      r6 = Reflect.apply(r8, r0, [r1]);
      r3 = r6.default;
      r1 = r5[1];
      r1 = Reflect.apply(r8, r0, [r1]);
      r3 = Reflect.apply(r3, r6, [r1]);
      r1 = r5[2];
      r7 = Reflect.apply(r8, r0, [r1]);
      r6 = r7.default;
      r1 = r5[3];
      r1 = Reflect.apply(r8, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r6 = r5[2];
      r7 = Reflect.apply(r8, r0, [r6]);
      r6 = r7.default;
      r5 = r5[4];
      r5 = Reflect.apply(r8, r0, [r5]);
      r5 = Reflect.apply(r6, r7, [r5]);
      r4[0] = r5;
      r1 = r1.default;
      r1 = H.derived(make3982(r4), r1); r5 = r1.prototype;
      r7 = r5;
      r6 = "nodeName";
      r5 = make3983(r0);
      H.accessors(r7, r6, r5, r0, false);
      r6 = "nodeType";
      r5 = make3984(r4);
      H.accessors(r7, r6, r5, r0, false);
      r4[1] = r1;
      r2.default = r1;
      r4 = make3985(r0);
      r2.ReadOnlyText_public = r4;
      r2 = r1.prototype;
      r4.prototype = r2;
      r2 = r3.enableNativeEventTargetEventDispatching;
      r2 = Reflect.apply(r2, r3, []);
      if (r2) {
        r2 = r3.enableImperativeEvents;
        r2 = Reflect.apply(r2, r3, []);
        if (!(r2)) {
          r1 = r1.prototype;
          r1.addEventListener = r0;
          r1.removeEventListener = r0;
          r1.dispatchEvent = r0;
        }
      }
      return r0;
    }, env);
  }

  // F3982 · ReadOnlyText
  function make3982(env) {
    return H.capture(function ReadOnlyText() {
      "use strict";
      const value = env[1];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F3983 · get nodeName
  function make3983(env) {
    return H.capture(function fn3983() {
      "use strict";
      return "#text";
    }, env);
  }

  // F3984 · get nodeType
  function make3984(env) {
    return H.capture(function fn3984() {
      "use strict";
      const value = env[0];
      const get_default = value.default;
      return get_default.TEXT_NODE;
    }, env);
  }

  // F3985 · Text
  function make3985(env) {
    return H.capture(function Text() {
      const global_TypeError = H.globalValue("TypeError");
      const value = Reflect.construct(global_TypeError, ["Failed to construct 'Text': Nodes cannot be imperatively created in React Native"]);
      const value2 = H.isObject(value) ? value : void 0;
      throw value2;
    }, env);
  }

  return make103(void 0);
};
