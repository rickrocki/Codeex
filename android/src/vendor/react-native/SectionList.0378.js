// Metro 378 · SectionList
module.exports = function(H) {
  // F379
  function make379(env) {
    return H.capture(function module378(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r5 = dependencies;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r4, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r5[0];
      r7 = Reflect.apply(r6, r0, [r1]);
      r4 = r7.default;
      r1 = r5[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r7, [r1]);
      r1 = r5[0];
      r7 = Reflect.apply(r6, r0, [r1]);
      r4 = r7.default;
      r1 = r5[2];
      r1 = Reflect.apply(r6, r0, [r1]);
      r4 = Reflect.apply(r4, r7, [r1]);
      r1 = r5[3];
      r8 = Reflect.apply(r6, r0, [r1]);
      r7 = r8.default;
      r1 = r5[4];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r7, r8, [r1]);
      r5 = r5[5];
      r5 = Reflect.apply(r6, r0, [r5]);
      r3[0] = r5;
      r4 = r4.default;
      r4 = r4.VirtualizedSectionList;
      r3[1] = r4;
      r1 = r1.PureComponent;
      r1 = H.derived(make5307(r3), r1); r4 = r1.prototype;
      r6 = r4;
      r5 = "scrollToLocation";
      r4 = make5308(r0);
      H.own(r6, r5, r4, false);
      r5 = "recordInteraction";
      r4 = make5309(r0);
      H.own(r6, r5, r4, false);
      r5 = "flashScrollIndicators";
      r4 = make5310(r0);
      H.own(r6, r5, r4, false);
      r5 = "getScrollResponder";
      r4 = make5311(r0);
      H.own(r6, r5, r4, false);
      r5 = "getScrollableNode";
      r4 = make5312(r0);
      H.own(r6, r5, r4, false);
      r5 = "setNativeProps";
      r4 = make5313(r0);
      H.own(r6, r5, r4, false);
      r5 = "render";
      r4 = make5314(r3);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5307 · SectionList
  function make5307(env) {
    return H.capture(function SectionList() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      const scope = H.scope(null);
      scope[0] = value3;
      const fn__captureRef = make19834(scope);
      H.own(value3, "_captureRef", fn__captureRef);
      return value3;
    }, env);
  }

  // F5308 · scrollToLocation
  function make5308(env) {
    return H.capture(function scrollToLocation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r2 = r1._wrapperListRef;
      r0 = null;
      if (!(r2 == r0)) {
        r3 = arg1;
        r2 = r1._wrapperListRef;
        r1 = r2.scrollToLocation;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5309 · recordInteraction
  function make5309(env) {
    return H.capture(function recordInteraction() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r2 = r1._wrapperListRef;
      if (r2) {
        r3 = r1._wrapperListRef;
        r1 = r3.getListRef;
        r2 = Reflect.apply(r1, r3, []);
      }
      if (r2) {
        r1 = r2.recordInteraction;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5310 · flashScrollIndicators
  function make5310(env) {
    return H.capture(function flashScrollIndicators() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r2 = r1._wrapperListRef;
      if (r2) {
        r3 = r1._wrapperListRef;
        r1 = r3.getListRef;
        r2 = Reflect.apply(r1, r3, []);
      }
      if (r2) {
        r1 = r2.flashScrollIndicators;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5311 · getScrollResponder
  function make5311(env) {
    return H.capture(function getScrollResponder() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r2 = r1._wrapperListRef;
      if (r2) {
        r3 = r1._wrapperListRef;
        r1 = r3.getListRef;
        r2 = Reflect.apply(r1, r3, []);
      }
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r1 = r2.getScrollResponder;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F5312 · getScrollableNode
  function make5312(env) {
    return H.capture(function getScrollableNode() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = this;
      r2 = r1._wrapperListRef;
      if (r2) {
        r3 = r1._wrapperListRef;
        r1 = r3.getListRef;
        r2 = Reflect.apply(r1, r3, []);
      }
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r1 = r2.getScrollableNode;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F5313 · setNativeProps
  function make5313(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = r1._wrapperListRef;
      if (r3) {
        r2 = r1._wrapperListRef;
        r1 = r2.getListRef;
        r3 = Reflect.apply(r1, r2, []);
      }
      if (r3) {
        r2 = arg1;
        r1 = r3.setNativeProps;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5314 · render
  function make5314(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = this;
      r3 = r4.props;
      r5 = r3.stickySectionHeadersEnabled;
      r9 = {};
      r0 = null;
      r7 = Object.setPrototypeOf({stickySectionHeadersEnabled: 0}, r0);
      r8 = r3;
      r6 = H.spread(r9, r8, r7);
      if (!(!(r5 == r0))) {
        r5 = false;
      }
      r1 = env;
      r2 = r1[0];
      r3 = r2.jsx;
      r2 = r1[1];
      r1 = {};
      r9 = r1;
      r8 = r6;
      r6 = H.spread(r9, r8);
      H.own(r1, "stickySectionHeadersEnabled", r5);
      r4 = r4._captureRef;
      H.own(r1, "ref", r4);
      r0 = void 0;
      r4 = make19835(r0);
      H.own(r1, "getItemCount", r4);
      r4 = make19836(r0);
      H.own(r1, "getItem", r4);
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F19834 · _captureRef
  function make19834(env) {
    return H.capture(function _captureRef(arg1) {
      "use strict";
      const value = env[0];
      value._wrapperListRef = arg1;
      return void 0;
    }, env);
  }

  // F19835 · getItemCount
  function make19835(env) {
    return H.capture(function getItemCount(arg1) {
      "use strict";
      return arg1.length;
    }, env);
  }

  // F19836 · getItem
  function make19836(env) {
    return H.capture(function getItem(arg1, arg2) {
      "use strict";
      return arg1[arg2];
    }, env);
  }

  return make379(void 0);
};
