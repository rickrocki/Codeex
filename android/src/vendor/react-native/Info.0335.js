// Metro 335 · Info
module.exports = function(H) {
  // F336
  function make336(env) {
    return H.capture(function module335(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = H.scope(env);
      r3 = global;
      r5[0] = r3;
      r8 = metroRequire;
      r4 = exports;
      r3 = dependencies;
      r6 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r9, r10, [r4, r7, r6]);
      r1 = void 0;
      r4.default = r1;
      r6 = r3[0];
      r7 = Reflect.apply(r8, r1, [r6]);
      r6 = r7.default;
      r3 = r3[1];
      r3 = Reflect.apply(r8, r1, [r3]);
      r3 = Reflect.apply(r6, r7, [r3]);
      r3 = make5181(r1);
      r5[1] = r3;
      r3 = [];
      r5[2] = r3;
      r0 = 10;
      r5[3] = r0;
      r2 = null;
      r5[4] = r2;
      r3 = make5182(r5); r6 = r3.prototype;
      r7 = r6;
      r8 = "addListener";
      r6 = make5183(r5);
      H.own(r3, r8, r6, false);
      r8 = "setSampleRate";
      r6 = make5184(r5);
      H.own(r3, r8, r6, false);
      r8 = "setMinSampleCount";
      r6 = make5185(r5);
      H.own(r3, r8, r6, false);
      r8 = "activate";
      r6 = make5186(r5);
      H.own(r7, r8, r6, false);
      r8 = "deactivateAndFlush";
      r6 = make5187(r5);
      H.own(r7, r8, r6, false);
      r8 = "computeBlankness";
      r6 = make5188(r5);
      H.own(r7, r8, r6, false);
      r8 = "enabled";
      r6 = make5189(r1);
      H.own(r7, r8, r6, false);
      r6 = "_resetData";
      r5 = make5190(r5);
      H.own(r7, r6, r5, false);
      r4.default = r3;
      return r1;
    }, env);
  }

  // F5181 · Info
  function make5181(env) {
    return H.capture(function Info() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      return Object.setPrototypeOf({any_blank_count: 0, any_blank_ms: 0, any_blank_speed_sum: 0, mostly_blank_count: 0, mostly_blank_ms: 0, pixels_blank: 0, pixels_sampled: 0, pixels_scrolled: 0, total_time_spent: 0, sample_count: 0}, get_prototype);
    }, env);
  }

  // F5182 · FillRateHelper
  function make5182(env) {
    return H.capture(function FillRateHelper(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = new.target;
      r2 = r2.prototype;
      r4 = r3[1];
      r5 = void 0;
      if (!(typeof r4 === "function")) {
        r6 = "Trying to call a non-function";
        r5 = H.invalid(r6);
      }
      r2 = Object.setPrototypeOf({_anyBlankStartTime: null, _enabled: false, _info: null, _mostlyBlankStartTime: null, _samplesStartTime: null}, r2);
      r4 = r4.prototype;
      r4 = Object.setPrototypeOf({any_blank_count: 0, any_blank_ms: 0, any_blank_speed_sum: 0, mostly_blank_count: 0, mostly_blank_ms: 0, pixels_blank: 0, pixels_sampled: 0, pixels_scrolled: 0, total_time_spent: 0, sample_count: 0}, r4);
      r2._info = r4;
      r4 = arg1;
      r2._listMetrics = r4;
      r4 = r3[4];
      if (!(r4)) {
        r4 = 0;
      }
      r3 = globalThis;
      r5 = H.globalValue("Math");
      r3 = r5.random;
      r3 = Reflect.apply(r3, r5, []);
      r1 = r4 > r3;
      r2._enabled = r1;
      r3 = r2._resetData;
      r3 = Reflect.apply(r3, r2, []);
      return r2;
    }, env);
  }

  // F5183 · addListener
  function make5183(env) {
    return H.capture(function addListener(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_push = value.push;
      Reflect.apply(get_push, value, [arg1]);
      const value2 = {remove: null};
      value2.remove = make19732(scope);
      return value2;
    }, env);
  }

  // F5184 · setSampleRate
  function make5184(env) {
    return H.capture(function setSampleRate(arg1) {
      "use strict";
      env[4] = arg1;
      return void 0;
    }, env);
  }

  // F5185 · setMinSampleCount
  function make5185(env) {
    return H.capture(function setMinSampleCount(arg1) {
      "use strict";
      env[3] = arg1;
      return void 0;
    }, env);
  }

  // F5186 · activate
  function make5186(env) {
    return H.capture(function activate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = this;
      r1 = r2._enabled;
      if (r1) {
        r1 = r2._samplesStartTime;
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = env;
          r1 = r1[0];
          r3 = r1.performance;
          r1 = r3.now;
          r1 = Reflect.apply(r1, r3, []);
          r2._samplesStartTime = r1;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5187 · deactivateAndFlush
  function make5187(env) {
    return H.capture(function deactivateAndFlush() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = this;
      r1 = r2._enabled;
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r5 = r2._samplesStartTime;
      r0 = null;
      if (!(r5 == r0)) {
        r3 = env;
        r1 = r2._info;
        r4 = r1.sample_count;
        r1 = r3[3];
        if (!(r4 < r1)) {
          r1 = H.scope(null);
          r4 = r3[0];
          r6 = r4.performance;
          r4 = r6.now;
          r4 = Reflect.apply(r4, r6, []);
          r5 = r4 - r5;
          r4 = {};
          r7 = r2._info;
          r8 = r4;
          r6 = H.spread(r8, r7);
          H.own(r4, "total_time_spent", r5);
          r1[0] = r4;
          r4 = r3[2];
          r3 = r4.forEach;
          r1 = make19733(r1);
          r1 = Reflect.apply(r3, r4, [r1]);
          r1 = r2._resetData;
          r1 = Reflect.apply(r1, r2, []);
          r0 = void 0;
          return r0;
        }
        r1 = r2._resetData;
        r1 = Reflect.apply(r1, r2, []);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F5188 · computeBlankness
  function make5188(env) {
    return H.capture(function computeBlankness(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r3 = r4._enabled;
            if (!r3) { block = 975; continue; }
            r16 = arg1;
            r5 = r16.getItemCount;
            r3 = r16.data;
            r3 = Reflect.apply(r5, r16, [r3]);
            r0 = 0;
            if (r3 === r0) { block = 975; continue; }
            r15 = arg2;
            r5 = r15.last;
            r3 = r15.first;
            if (r5 < r3) { block = 975; continue; }
            r3 = r4._samplesStartTime;
            r2 = null;
            if (r3 == r2) { block = 975; continue; }
            r5 = env;
            r3 = arg3;
            r10 = r3.dOffset;
            r8 = r3.offset;
            r13 = r3.velocity;
            r3 = r3.visibleLength;
            r7 = r4._info;
            r6 = r7.sample_count;
            r6 = H.inc(r6);
            r7.sample_count = r6;
            r9 = r4._info;
            r11 = r9.pixels_sampled;
            r6 = globalThis;
            r12 = H.globalValue("Math");
            r7 = r12.round;
            r7 = Reflect.apply(r7, r12, [r3]);
            r7 = r11 + r7;
            r9.pixels_sampled = r7;
            r9 = r4._info;
            r11 = r9.pixels_scrolled;
            r14 = H.globalValue("Math");
            r12 = r14.round;
            r17 = H.globalValue("Math");
            r7 = r17.abs;
            r7 = Reflect.apply(r7, r17, [r10]);
            r7 = Reflect.apply(r12, r14, [r7]);
            r7 = r11 + r7;
            r9.pixels_scrolled = r7;
            r9 = H.globalValue("Math");
            r7 = r9.round;
            r12 = H.globalValue("Math");
            r11 = r12.abs;
            r11 = Reflect.apply(r11, r12, [r13]);
            r1 = 1000;
            r1 = r11 * r1;
            r9 = Reflect.apply(r7, r9, [r1]);
            r5 = r5[0];
            r7 = r5.performance;
            r5 = r7.now;
            r5 = Reflect.apply(r5, r7, []);
            r7 = r4._anyBlankStartTime;
            if (r7 == r2) { block = 327; continue; }
            r11 = r4._info;
            r12 = r11.any_blank_ms;
            r7 = r4._anyBlankStartTime;
            r7 = r5 - r7;
            r7 = r12 + r7;
            r11.any_blank_ms = r7;
          case 327:
            r4._anyBlankStartTime = r2;
            r7 = r4._mostlyBlankStartTime;
            if (r7 == r2) { block = 375; continue; }
            r11 = r4._info;
            r12 = r11.mostly_blank_ms;
            r7 = r4._mostlyBlankStartTime;
            r7 = r5 - r7;
            r7 = r12 + r7;
            r11.mostly_blank_ms = r7;
          case 375:
            r4._mostlyBlankStartTime = r2;
            r14 = r15.first;
            r11 = r4._listMetrics;
            r7 = r11.getCellMetrics;
            r17 = Reflect.apply(r7, r11, [r14, r16]);
            r12 = r15.last;
            r7 = r17;
            r11 = r14;
            if (!(r14 <= r12)) { block = 506; continue; }
            r13 = r14;
            if (!r17) { block = 445; continue; }
            r12 = r17.isMounted;
            r13 = r14;
            r7 = r17;
            r11 = r13;
            if (r12) { block = 506; continue; }
          case 445:
            r14 = r4._listMetrics;
            r12 = r14.getCellMetrics;
            r17 = Reflect.apply(r12, r14, [r13, r16]);
            r14 = H.inc(r13);
            r12 = r15.last;
            r7 = r17;
            r11 = r14;
            if (!(r14 <= r12)) { block = 506; continue; }
            r13 = r14;
            if (!r17) { block = 445; continue; }
            r12 = r17.isMounted;
            r13 = r14;
            r7 = r17;
            r11 = r13;
            if (!r12) { block = 445; continue; }
          case 506:
            r12 = 0;
            if (!r7) { block = 563; continue; }
            r2 = r11 > r0;
            r12 = 0;
            if (!r2) { block = 563; continue; }
            r13 = H.globalValue("Math");
            r11 = r13.min;
            r17 = H.globalValue("Math");
            r14 = r17.max;
            r7 = r7.offset;
            r7 = r7 - r8;
            r7 = Reflect.apply(r14, r17, [r0, r7]);
            r12 = Reflect.apply(r11, r13, [r3, r7]);
          case 563:
            r17 = r15.last;
            r11 = r4._listMetrics;
            r7 = r11.getCellMetrics;
            r18 = Reflect.apply(r7, r11, [r17, r16]);
            r7 = r15.first;
            r11 = r18;
            r13 = r17;
            if (!(r17 >= r7)) { block = 688; continue; }
            r14 = r17;
            if (!r18) { block = 627; continue; }
            r7 = r18.isMounted;
            r14 = r17;
            r11 = r18;
            r13 = r14;
            if (r7) { block = 688; continue; }
          case 627:
            r17 = r4._listMetrics;
            r7 = r17.getCellMetrics;
            r18 = Reflect.apply(r7, r17, [r14, r16]);
            r17 = H.dec(r14);
            r7 = r15.first;
            r11 = r18;
            r13 = r17;
            if (!(r17 >= r7)) { block = 688; continue; }
            r14 = r17;
            if (!r18) { block = 627; continue; }
            r7 = r18.isMounted;
            r14 = r17;
            r11 = r18;
            r13 = r14;
            if (!r7) { block = 627; continue; }
          case 688:
            r7 = 0;
            if (!r11) { block = 781; continue; }
            r15 = r16.getItemCount;
            r14 = r16.data;
            r14 = Reflect.apply(r15, r16, [r14]);
            r1 = 1;
            r1 = r14 - r1;
            r2 = r13 < r1;
            r7 = 0;
            if (!r2) { block = 781; continue; }
            r13 = r11.offset;
            r11 = r11.length;
            r16 = r13 + r11;
            r13 = H.globalValue("Math");
            r11 = r13.min;
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r8 = r8 + r3;
            r8 = r8 - r16;
            r8 = Reflect.apply(r14, r15, [r0, r8]);
            r7 = Reflect.apply(r11, r13, [r3, r8]);
          case 781:
            r11 = H.globalValue("Math");
            r8 = r11.round;
            r7 = r12 + r7;
            r8 = Reflect.apply(r8, r11, [r7]);
            r3 = r8 / r3;
            if (r3 > r0) { block = 861; continue; }
            r0 = 0.01;
            if (r9 < r0) { block = 849; continue; }
            r7 = H.globalValue("Math");
            r6 = r7.abs;
            r6 = Reflect.apply(r6, r7, [r10]);
            r0 = 1;
            if (!(r6 < r0)) { block = 973; continue; }
          case 849:
            r6 = r4.deactivateAndFlush;
            r6 = Reflect.apply(r6, r4, []);
            block = 973; continue;
          case 861:
            r4._anyBlankStartTime = r5;
            r7 = r4._info;
            r6 = r7.any_blank_speed_sum;
            r6 = r6 + r9;
            r7.any_blank_speed_sum = r6;
            r7 = r4._info;
            r6 = r7.any_blank_count;
            r6 = H.inc(r6);
            r7.any_blank_count = r6;
            r7 = r4._info;
            r6 = r7.pixels_blank;
            r6 = r6 + r8;
            r7.pixels_blank = r6;
            r0 = 0.5;
            if (!(r3 > r0)) { block = 973; continue; }
            r4._mostlyBlankStartTime = r5;
            r5 = r4._info;
            r4 = r5.mostly_blank_count;
            r4 = H.inc(r4);
            r5.mostly_blank_count = r4;
          case 973:
            return r3;
          case 975:
            r0 = 0;
            return r0;
        }
      }
    }, env);
  }

  // F5189 · enabled
  function make5189(env) {
    return H.capture(function enabled() {
      "use strict";
      return this._enabled;
    }, env);
  }

  // F5190 · _resetData
  function make5190(env) {
    return H.capture(function _resetData() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r0 = null;
      r1._anyBlankStartTime = r0;
      r2 = env;
      r2 = r2[1];
      r3 = void 0;
      if (!(typeof r2 === "function")) {
        r4 = "Trying to call a non-function";
        r3 = H.invalid(r4);
      }
      r2 = r2.prototype;
      r2 = Object.setPrototypeOf({any_blank_count: 0, any_blank_ms: 0, any_blank_speed_sum: 0, mostly_blank_count: 0, mostly_blank_ms: 0, pixels_blank: 0, pixels_sampled: 0, pixels_scrolled: 0, total_time_spent: 0, sample_count: 0}, r2);
      r1._info = r2;
      r1._mostlyBlankStartTime = r0;
      r1._samplesStartTime = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19732 · remove
  function make19732(env) {
    return H.capture(function remove() {
      "use strict";
      const get_p = env.p;
      const value = get_p[2];
      const get_filter = value.filter;
      const value2 = make30545(env);
      const value3 = Reflect.apply(get_filter, value, [value2]);
      get_p[2] = value3;
      return void 0;
    }, env);
  }

  // F19733
  function make19733(env) {
    return H.capture(function fn19733(arg1) {
      "use strict";
      const value = env[0];
      return arg1(value);
    }, env);
  }

  // F30545
  function make30545(env) {
    return H.capture(function fn30545(arg1) {
      "use strict";
      const value = env[0];
      return value !== arg1;
    }, env);
  }

  return make336(void 0);
};
