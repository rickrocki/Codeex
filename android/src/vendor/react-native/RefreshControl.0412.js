// Metro 412 · RefreshControl
module.exports = function(H) {
  // F413
  function make413(env) {
    return H.capture(function module412(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r5 = metroRequire;
      r2 = exports;
      r4 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r4[0];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[1];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[3];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r3[0] = r1;
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[4];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = r4[2];
      r7 = Reflect.apply(r5, r0, [r1]);
      r6 = r7.default;
      r1 = r4[5];
      r1 = Reflect.apply(r5, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r4 = r4[6];
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[1] = r4;
      r1 = r1.Component;
      r1 = H.derived(make5411(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "componentDidMount";
      r4 = make5412(r0);
      H.own(r6, r5, r4, false);
      r5 = "componentDidUpdate";
      r4 = make5413(r3);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make5414(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5411 · RefreshControl
  function make5411(env) {
    return H.capture(function RefreshControl() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      H.own(value3, "_lastNativeRefreshing", false);
      const fn__onRefresh = make19873(scope);
      H.own(value3, "_onRefresh", fn__onRefresh);
      const fn__setNativeRef = make19874(scope);
      H.own(value3, "_setNativeRef", fn__setNativeRef);
      return value3;
    }, env);
  }

  // F5412 · componentDidMount
  function make5412(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      const get_props = this.props;
      const get_refreshing = get_props.refreshing;
      this._lastNativeRefreshing = get_refreshing;
      return void 0;
    }, env);
  }

  // F5413 · componentDidUpdate
  function make5413(env) {
    return H.capture(function componentDidUpdate(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = this;
            r1 = r2.props;
            r3 = r1.refreshing;
            r1 = arg1;
            r1 = r1.refreshing;
            if (!(r3 === r1)) { block = 118; continue; }
            r1 = r2.props;
            r3 = r1.refreshing;
            r1 = r2._lastNativeRefreshing;
            if (r3 === r1) { block = 135; continue; }
            r1 = r2._nativeRef;
            if (!r1) { block = 135; continue; }
            r1 = env;
            r1 = r1[0];
            r5 = r1.Commands;
            r4 = r5.setNativeRefreshing;
            r3 = r2._nativeRef;
            r1 = r2.props;
            r1 = r1.refreshing;
            r1 = Reflect.apply(r4, r5, [r3, r1]);
            r1 = r2.props;
            r1 = r1.refreshing;
            r2._lastNativeRefreshing = r1;
            block = 135; continue;
          case 118:
            r1 = r2.props;
            r1 = r1.refreshing;
            r2._lastNativeRefreshing = r1;
          case 135:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F5414 · render
  function make5414(env) {
    return H.capture(function render() {
      "use strict";
      const get_props = this.props;
      get_props.tintColor;
      get_props.titleColor;
      get_props.title;
      const value = {};
      const value2 = Object.setPrototypeOf({tintColor: 0, titleColor: 0, title: 0}, null);
      const value3 = H.spread(value, get_props, value2);
      const value4 = env[1];
      const get_jsx = value4.jsx;
      const value5 = env[0];
      const get_default = value5.default;
      const value6 = {};
      H.spread(value6, value3);
      const get__setNativeRef = this._setNativeRef;
      H.own(value6, "ref", get__setNativeRef);
      const get__onRefresh = this._onRefresh;
      H.own(value6, "onRefresh", get__onRefresh);
      return get_jsx(get_default, value6);
    }, env);
  }

  // F19873 · _onRefresh
  function make19873(env) {
    return H.capture(function _onRefresh() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r0 = true;
      r2._lastNativeRefreshing = r0;
      r1 = r2.props;
      r1 = r1.onRefresh;
      if (r1) {
        r3 = r2.props;
        r1 = r3.onRefresh;
        r1 = Reflect.apply(r1, r3, []);
      }
      r1 = r2.forceUpdate;
      r1 = Reflect.apply(r1, r2, []);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19874 · _setNativeRef
  function make19874(env) {
    return H.capture(function _setNativeRef(arg1) {
      "use strict";
      const value = env[0];
      value._nativeRef = arg1;
      return void 0;
    }, env);
  }

  return make413(void 0);
};
