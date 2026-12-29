// Metro 598 · SafeAreaView
module.exports = function(H) {
  // F599
  function make599(env) {
    return H.capture(function module598(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SafeAreaView = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[2] = imported5;
      const value9 = {top: "additive", left: "additive", bottom: "additive", right: "additive"};
      scope[3] = value9;
      const get_forwardRef = value4.forwardRef;
      const value10 = make5803(scope);
      const value11 = Reflect.apply(get_forwardRef, value4, [value10]);
      exports.SafeAreaView = value11;
      return void 0;
    }, env);
  }

  // F5803
  function make5803(env) {
    return H.capture(function fn5803(arg1, arg2) {
      const scope = H.scope(env);
      const get_edges = arg1.edges;
      scope[0] = get_edges;
      const value = {};
      const value2 = Object.setPrototypeOf({edges: 0}, null);
      const value3 = H.spread(value, arg1, value2);
      const value4 = env[0];
      const get_useMemo = value4.useMemo;
      const value5 = [];
      value5[0] = get_edges;
      const value6 = make20254(scope);
      const value7 = get_useMemo(value6, value5);
      const value8 = env[2];
      const get_jsx = value8.jsx;
      const value9 = env[1];
      const get_default = value9.default;
      const value10 = {};
      H.spread(value10, value3);
      H.own(value10, "edges", value7);
      H.own(value10, "ref", arg2);
      return get_jsx(get_default, value10);
    }, env);
  }

  // F20254
  function make20254(env) {
    return H.capture(function fn20254() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = r2[0];
      r1 = null;
      if (!(r6 == r1)) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r6]);
        r3 = r6;
        if (r2) {
          r5 = r6.reduce;
          r4 = {};
          r0 = void 0;
          r2 = make30799(r0);
          r3 = Reflect.apply(r5, r6, [r2, r4]);
        }
        r4 = r3.top;
        if (!(!(r4 == r1))) {
          r4 = "off";
        }
        r2 = {top: null, right: null, bottom: null, left: null};
        r2.top = r4;
        r4 = r3.right;
        if (!(!(r4 == r1))) {
          r4 = "off";
        }
        r2.right = r4;
        r4 = r3.bottom;
        if (!(!(r4 == r1))) {
          r4 = "off";
        }
        r2.bottom = r4;
        r3 = r3.left;
        if (!(!(r3 == r1))) {
          r3 = "off";
        }
        r2.left = r3;
        return r2;
      }
      r2 = env.p;
      r2 = r2[3];
      return r2;
    }, env);
  }

  // F30799
  function make30799(env) {
    return H.capture(function fn30799(arg1, arg2) {
      arg1[arg2] = "additive";
      return arg1;
    }, env);
  }

  return make599(void 0);
};
