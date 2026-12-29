// Metro 74 · DOMRect
module.exports = function(H) {
  // F75
  function make75(env) {
    return H.capture(function module74(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = H.scope(env);
      r2 = metroRequire;
      r5 = exports;
      r1 = dependencies;
      r3 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r7, r8, [r5, r6, r3]);
      r0 = void 0;
      r5.default = r0;
      r3 = r1[0];
      r7 = Reflect.apply(r2, r0, [r3]);
      r6 = r7.default;
      r3 = r1[1];
      r3 = Reflect.apply(r2, r0, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r4[1] = r0;
      r3 = r3.default;
      r3 = H.derived(make3737(r4), r3); r6 = r3.prototype;
      r8 = r6;
      r7 = "x";
      r6 = make3738(r0);
      H.accessors(r8, r7, r6, r0, false);
      r6 = make3739(r0);
      H.accessors(r8, r7, r0, r6, false);
      r7 = "y";
      r6 = make3740(r0);
      H.accessors(r8, r7, r6, r0, false);
      r6 = make3741(r0);
      H.accessors(r8, r7, r0, r6, false);
      r7 = "width";
      r6 = make3742(r0);
      H.accessors(r8, r7, r6, r0, false);
      r6 = make3743(r0);
      H.accessors(r8, r7, r0, r6, false);
      r7 = "height";
      r6 = make3744(r0);
      H.accessors(r8, r7, r6, r0, false);
      r6 = make3745(r0);
      H.accessors(r8, r7, r0, r6, false);
      r7 = "fromRect";
      r6 = make3746(r4);
      H.own(r3, r7, r6, false);
      r4[1] = r3;
      r4[2] = r3;
      r4[0] = r3;
      r5.default = r3;
      r1 = r1[2];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.setPlatformObject;
      r1 = {clone: null};
      r4 = make3747(r4);
      r1.clone = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r0;
    }, env);
  }

  // F3737 · DOMRect
  function make3737(env) {
    return H.capture(function DOMRect() {
      "use strict";
      const value = env[2];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F3738 · get x
  function make3738(env) {
    return H.capture(function fn3738() {
      "use strict";
      const get___getInternalX = this.__getInternalX;
      return Reflect.apply(get___getInternalX, this, []);
    }, env);
  }

  // F3739 · set x
  function make3739(env) {
    return H.capture(function fn3739(arg1) {
      "use strict";
      const get___setInternalX = this.__setInternalX;
      Reflect.apply(get___setInternalX, this, [arg1]);
      return void 0;
    }, env);
  }

  // F3740 · get y
  function make3740(env) {
    return H.capture(function fn3740() {
      "use strict";
      const get___getInternalY = this.__getInternalY;
      return Reflect.apply(get___getInternalY, this, []);
    }, env);
  }

  // F3741 · set y
  function make3741(env) {
    return H.capture(function fn3741(arg1) {
      "use strict";
      const get___setInternalY = this.__setInternalY;
      Reflect.apply(get___setInternalY, this, [arg1]);
      return void 0;
    }, env);
  }

  // F3742 · get width
  function make3742(env) {
    return H.capture(function fn3742() {
      "use strict";
      const get___getInternalWidth = this.__getInternalWidth;
      return Reflect.apply(get___getInternalWidth, this, []);
    }, env);
  }

  // F3743 · set width
  function make3743(env) {
    return H.capture(function fn3743(arg1) {
      "use strict";
      const get___setInternalWidth = this.__setInternalWidth;
      Reflect.apply(get___setInternalWidth, this, [arg1]);
      return void 0;
    }, env);
  }

  // F3744 · get height
  function make3744(env) {
    return H.capture(function fn3744() {
      "use strict";
      const get___getInternalHeight = this.__getInternalHeight;
      return Reflect.apply(get___getInternalHeight, this, []);
    }, env);
  }

  // F3745 · set height
  function make3745(env) {
    return H.capture(function fn3745(arg1) {
      "use strict";
      const get___setInternalHeight = this.__setInternalHeight;
      Reflect.apply(get___setInternalHeight, this, [arg1]);
      return void 0;
    }, env);
  }

  // F3746 · fromRect
  function make3746(env) {
    return H.capture(function fromRect(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r2 = env;
      r5 = r2[1];
      if (!(r1)) {
        r2 = void 0;
        r11 = void 0;
        r2 = Reflect.construct(r5, []);
        return r2;
      }
      r10 = r1.x;
      r9 = r1.y;
      r8 = r1.width;
      r7 = r1.height;
      r6 = void 0;
      r11 = void 0;
      r1 = Reflect.construct(r5, [r10, r9, r8, r7]);
      return r1;
    }, env);
  }

  // F3747 · clone
  function make3747(env) {
    return H.capture(function clone(arg1) {
      const value = env[0];
      const get_x = arg1.x;
      const get_y = arg1.y;
      const get_width = arg1.width;
      const get_height = arg1.height;
      return Reflect.construct(value, [get_x, get_y, get_width, get_height]);
    }, env);
  }

  return make75(void 0);
};
