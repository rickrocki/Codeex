// Metro 75 · DOMRectReadOnly
module.exports = function(H) {
  // F76
  function make76(env) {
    return H.capture(function module75(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = H.scope(env);
      r1 = exports;
      r2 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r3 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r5, r6, [r1, r3, r2]);
      r0 = void 0;
      r1.default = r0;
      r4[1] = r0;
      r2 = Symbol("#x");
      r4[2] = r2;
      r2 = Symbol("#y");
      r4[3] = r2;
      r2 = Symbol("#width");
      r4[4] = r2;
      r2 = Symbol("#height");
      r4[5] = r2;
      r3 = make3748(r4); r2 = r3.prototype;
      r6 = r2;
      r5 = "x";
      r2 = make3749(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "y";
      r2 = make3750(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "width";
      r2 = make3751(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "height";
      r2 = make3752(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "top";
      r2 = make3753(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "right";
      r2 = make3754(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "bottom";
      r2 = make3755(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "left";
      r2 = make3756(r4);
      H.accessors(r6, r5, r2, r0, false);
      r5 = "toJSON";
      r2 = make3757(r0);
      H.own(r6, r5, r2, false);
      r5 = "fromRect";
      r2 = make3758(r4);
      H.own(r3, r5, r2, false);
      r5 = "__getInternalX";
      r2 = make3759(r4);
      H.own(r6, r5, r2, false);
      r5 = "__getInternalY";
      r2 = make3760(r4);
      H.own(r6, r5, r2, false);
      r5 = "__getInternalWidth";
      r2 = make3761(r4);
      H.own(r6, r5, r2, false);
      r5 = "__getInternalHeight";
      r2 = make3762(r4);
      H.own(r6, r5, r2, false);
      r5 = "__setInternalX";
      r2 = make3763(r4);
      H.own(r6, r5, r2, false);
      r5 = "__setInternalY";
      r2 = make3764(r4);
      H.own(r6, r5, r2, false);
      r5 = "__setInternalWidth";
      r2 = make3765(r4);
      H.own(r6, r5, r2, false);
      r5 = "__setInternalHeight";
      r2 = make3766(r4);
      H.own(r6, r5, r2, false);
      r4[1] = r3;
      r4[0] = r3;
      r1.default = r3;
      r1 = dependencies;
      r2 = r1[0];
      r1 = metroRequire;
      r1 = Reflect.apply(r1, r0, [r2]);
      r2 = r1.setPlatformObject;
      r1 = {clone: null};
      r4 = make3767(r4);
      r1.clone = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F3748 · DOMRectReadOnly
  function make3748(env) {
    return H.capture(function DOMRectReadOnly(arg1, arg2, arg3, arg4) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r3 = r2[2];
      r0 = r3 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r3, r0, false);
        r3 = r2[3];
        H.own(r1, r3, r0, false);
        r3 = r2[4];
        H.own(r1, r3, r0, false);
        r2 = r2[5];
        H.own(r1, r2, r0, false);
        r3 = r1.__setInternalX;
        r2 = arg1;
        r2 = Reflect.apply(r3, r1, [r2]);
        r3 = r1.__setInternalY;
        r2 = arg2;
        r2 = Reflect.apply(r3, r1, [r2]);
        r3 = r1.__setInternalWidth;
        r2 = arg3;
        r2 = Reflect.apply(r3, r1, [r2]);
        r3 = r1.__setInternalHeight;
        r2 = arg4;
        r2 = Reflect.apply(r3, r1, [r2]);
        return r1;
      }
      r4 = "Cannot initialize private field twice.";
      r1 = H.invalid(r4);
    }, env);
  }

  // F3749 · get x
  function make3749(env) {
    return H.capture(function fn3749() {
      "use strict";
      const value = env[2];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3750 · get y
  function make3750(env) {
    return H.capture(function fn3750() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3751 · get width
  function make3751(env) {
    return H.capture(function fn3751() {
      "use strict";
      const value = env[4];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3752 · get height
  function make3752(env) {
    return H.capture(function fn3752() {
      "use strict";
      const value = env[5];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3753 · get top
  function make3753(env) {
    return H.capture(function fn3753() {
      "use strict";
      var r0, r1, r2, r3;
      r3 = this;
      r1 = env;
      r2 = r1[5];
      r2 = H.readPrivate(r3, r2);
      r1 = r1[3];
      r1 = H.readPrivate(r3, r1);
      r0 = 0;
      if (!(r2 < r0)) {
        return r1;
      }
      r1 = r1 + r2;
      return r1;
    }, env);
  }

  // F3754 · get right
  function make3754(env) {
    return H.capture(function fn3754() {
      "use strict";
      var r0, r1, r2, r3;
      r3 = this;
      r1 = env;
      r2 = r1[4];
      r2 = H.readPrivate(r3, r2);
      r1 = r1[2];
      r1 = H.readPrivate(r3, r1);
      r0 = 0;
      if (!(r2 < r0)) {
        r2 = r1 + r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F3755 · get bottom
  function make3755(env) {
    return H.capture(function fn3755() {
      "use strict";
      var r0, r1, r2, r3;
      r3 = this;
      r1 = env;
      r2 = r1[5];
      r2 = H.readPrivate(r3, r2);
      r1 = r1[3];
      r1 = H.readPrivate(r3, r1);
      r0 = 0;
      if (!(r2 < r0)) {
        r2 = r1 + r2;
        return r2;
      }
      return r1;
    }, env);
  }

  // F3756 · get left
  function make3756(env) {
    return H.capture(function fn3756() {
      "use strict";
      var r0, r1, r2, r3;
      r3 = this;
      r1 = env;
      r2 = r1[4];
      r2 = H.readPrivate(r3, r2);
      r1 = r1[2];
      r1 = H.readPrivate(r3, r1);
      r0 = 0;
      if (!(r2 < r0)) {
        return r1;
      }
      r1 = r1 + r2;
      return r1;
    }, env);
  }

  // F3757 · toJSON
  function make3757(env) {
    return H.capture(function toJSON() {
      "use strict";
      const get_x = this.x;
      const get_y = this.y;
      const get_width = this.width;
      const get_height = this.height;
      const get_top = this.top;
      const get_left = this.left;
      const get_bottom = this.bottom;
      const get_right = this.right;
      const value = {x: null, y: null, width: null, height: null, top: null, left: null, bottom: null, right: null};
      value.x = get_x;
      value.y = get_y;
      value.width = get_width;
      value.height = get_height;
      value.top = get_top;
      value.left = get_left;
      value.bottom = get_bottom;
      value.right = get_right;
      return value;
    }, env);
  }

  // F3758 · fromRect
  function make3758(env) {
    return H.capture(function fromRect(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r1 = r2[1];
      if (!(r3)) {
        r4 = void 0;
        if (!(typeof r1 === "function")) {
          r8 = "Trying to call a non-function";
          r4 = H.invalid(r8);
        }
        r4 = r1.prototype;
        r4 = H.objectOf(r4);
        r5 = r2[2];
        r0 = r5 in r4;
        if (!(r0)) {
          r0 = void 0;
          H.own(r4, r5, r0, false);
          r5 = r2[3];
          H.own(r4, r5, r0, false);
          r5 = r2[4];
          H.own(r4, r5, r0, false);
          r5 = r2[5];
          H.own(r4, r5, r0, false);
          r5 = r4.__setInternalX;
          r5 = Reflect.apply(r5, r4, [r0]);
          r5 = r4.__setInternalY;
          r5 = Reflect.apply(r5, r4, [r0]);
          r5 = r4.__setInternalWidth;
          r5 = Reflect.apply(r5, r4, [r0]);
          r5 = r4.__setInternalHeight;
          r5 = Reflect.apply(r5, r4, [r0]);
          return r4;
        }
        r8 = "Cannot initialize private field twice.";
        r4 = H.invalid(r8);
      }
      r6 = r3.x;
      r5 = r3.y;
      r4 = r3.width;
      r3 = r3.height;
      r7 = void 0;
      if (!(typeof r1 === "function")) {
        r8 = "Trying to call a non-function";
        r7 = H.invalid(r8);
      }
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r7 = r2[2];
      r0 = r7 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r7, r0, false);
        r7 = r2[3];
        H.own(r1, r7, r0, false);
        r7 = r2[4];
        H.own(r1, r7, r0, false);
        r2 = r2[5];
        H.own(r1, r2, r0, false);
        r2 = r1.__setInternalX;
        r2 = Reflect.apply(r2, r1, [r6]);
        r2 = r1.__setInternalY;
        r2 = Reflect.apply(r2, r1, [r5]);
        r2 = r1.__setInternalWidth;
        r2 = Reflect.apply(r2, r1, [r4]);
        r2 = r1.__setInternalHeight;
        r2 = Reflect.apply(r2, r1, [r3]);
        return r1;
      }
      r8 = "Cannot initialize private field twice.";
      r1 = H.invalid(r8);
    }, env);
  }

  // F3759 · __getInternalX
  function make3759(env) {
    return H.capture(function __getInternalX() {
      "use strict";
      const value = env[2];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3760 · __getInternalY
  function make3760(env) {
    return H.capture(function __getInternalY() {
      "use strict";
      const value = env[3];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3761 · __getInternalWidth
  function make3761(env) {
    return H.capture(function __getInternalWidth() {
      "use strict";
      const value = env[4];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3762 · __getInternalHeight
  function make3762(env) {
    return H.capture(function __getInternalHeight() {
      "use strict";
      const value = env[5];
      return H.readPrivate(this, value);
    }, env);
  }

  // F3763 · __setInternalX
  function make3763(env) {
    return H.capture(function __setInternalX(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r3 = r1[2];
      r0 = null;
      r0 = r4 == r0;
      r2 = 0;
      if (!(r0)) {
        r1 = globalThis;
        r1 = H.globalValue("Number");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r4]);
      }
      r1 = this;
      H.setPrivate(r1, r3, r2);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3764 · __setInternalY
  function make3764(env) {
    return H.capture(function __setInternalY(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r3 = r1[3];
      r0 = null;
      r0 = r4 == r0;
      r2 = 0;
      if (!(r0)) {
        r1 = globalThis;
        r1 = H.globalValue("Number");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r4]);
      }
      r1 = this;
      H.setPrivate(r1, r3, r2);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3765 · __setInternalWidth
  function make3765(env) {
    return H.capture(function __setInternalWidth(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r3 = r1[4];
      r0 = null;
      r0 = r4 == r0;
      r2 = 0;
      if (!(r0)) {
        r1 = globalThis;
        r1 = H.globalValue("Number");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r4]);
      }
      r1 = this;
      H.setPrivate(r1, r3, r2);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3766 · __setInternalHeight
  function make3766(env) {
    return H.capture(function __setInternalHeight(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r1 = env;
      r3 = r1[5];
      r0 = null;
      r0 = r4 == r0;
      r2 = 0;
      if (!(r0)) {
        r1 = globalThis;
        r1 = H.globalValue("Number");
        r0 = void 0;
        r2 = Reflect.apply(r1, r0, [r4]);
      }
      r1 = this;
      H.setPrivate(r1, r3, r2);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F3767 · clone
  function make3767(env) {
    return H.capture(function clone(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = arg1;
      r1 = r2[0];
      r6 = r3.x;
      r5 = r3.y;
      r4 = r3.width;
      r3 = r3.height;
      r7 = void 0;
      if (!(typeof r1 === "function")) {
        r8 = "Trying to call a non-function";
        r7 = H.invalid(r8);
      }
      r1 = r1.prototype;
      r1 = H.objectOf(r1);
      r7 = r2[2];
      r0 = r7 in r1;
      if (!(r0)) {
        r0 = void 0;
        H.own(r1, r7, r0, false);
        r7 = r2[3];
        H.own(r1, r7, r0, false);
        r7 = r2[4];
        H.own(r1, r7, r0, false);
        r2 = r2[5];
        H.own(r1, r2, r0, false);
        r2 = r1.__setInternalX;
        r2 = Reflect.apply(r2, r1, [r6]);
        r2 = r1.__setInternalY;
        r2 = Reflect.apply(r2, r1, [r5]);
        r2 = r1.__setInternalWidth;
        r2 = Reflect.apply(r2, r1, [r4]);
        r2 = r1.__setInternalHeight;
        r2 = Reflect.apply(r2, r1, [r3]);
        return r1;
      }
      r8 = "Cannot initialize private field twice.";
      r1 = H.invalid(r8);
    }, env);
  }

  return make76(void 0);
};
