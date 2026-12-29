// Metro 342 · CellRenderMask
module.exports = function(H) {
  // F343
  function make343(env) {
    return H.capture(function module342(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r2 = exports;
      r1 = dependencies;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r0 = void 0;
      r2.CellRenderMask = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[0] = r1;
      r1 = make5232(r3); r4 = r1.prototype;
      r5 = r4;
      r6 = "enumerateRegions";
      r4 = make5233(r0);
      H.own(r5, r6, r4, false);
      r6 = "addCells";
      r4 = make5234(r3);
      H.own(r5, r6, r4, false);
      r6 = "numCells";
      r4 = make5235(r0);
      H.own(r5, r6, r4, false);
      r6 = "equals";
      r4 = make5236(r0);
      H.own(r5, r6, r4, false);
      r4 = "_findRegion";
      r3 = make5237(r3);
      H.own(r5, r4, r3, false);
      r2.CellRenderMask = r1;
      return r0;
    }, env);
  }

  // F5232 · CellRenderMask
  function make5232(env) {
    return H.capture(function CellRenderMask(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = new.target;
      r3 = r3.prototype;
      r3 = H.objectOf(r3);
      r4 = arg1;
      r5 = env;
      r5 = r5[0];
      r6 = r5.default;
      r0 = 0;
      r1 = r4 >= r0;
      r5 = "CellRenderMask must contain a non-negative number of cells";
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r1, r5]);
      r3._numCells = r4;
      if (!(r4 === r0)) {
        r5 = {first: 0, last: null, isSpacer: true};
        r0 = 1;
        r0 = r4 - r0;
        r5.last = r0;
        r4 = [];
        r4[0] = r5;
        r3._regions = r4;
      } else {
        r4 = [];
        r3._regions = r4;
      }
      return r3;
    }, env);
  }

  // F5233 · enumerateRegions
  function make5233(env) {
    return H.capture(function enumerateRegions() {
      "use strict";
      return this._regions;
    }, env);
  }

  // F5234 · addCells
  function make5234(env) {
    return H.capture(function addCells(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r5 = this;
      r7 = arg1;
      r6 = env;
      r6 = r6[0];
      r8 = r6.default;
      r6 = r7.first;
      r1 = 0;
      r2 = r6 >= r1;
      if (r2) {
        r9 = r7.first;
        r6 = r5._numCells;
        r2 = r9 < r6;
      }
      if (r2) {
        r6 = r7.last;
        r0 = -1;
        r2 = r6 >= r0;
      }
      if (r2) {
        r9 = r7.last;
        r6 = r5._numCells;
        r2 = r9 < r6;
      }
      if (r2) {
        r6 = r7.last;
        r9 = r7.first;
        r0 = 1;
        r0 = r9 - r0;
        r2 = r6 >= r0;
      }
      r6 = "CellRenderMask.addCells called with invalid cell range";
      r3 = void 0;
      r6 = Reflect.apply(r8, r3, [r2, r6]);
      r8 = r7.last;
      r6 = r7.first;
      if (!(r8 < r6)) {
        r8 = r5._findRegion;
        r6 = r7.first;
        r9 = Reflect.apply(r8, r5, [r6]);
        r8 = r9;
        r6 = H.begin(r8);
        r9 = r8;
        step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
        r10 = r6;
        r2 = r10 === r3;
        r12 = void 0;
        if (!(r2)) {
          r12 = r9;
        }
        r9 = void 0;
        if (!(r2)) {
          step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
          r10 = r6;
          r4 = r10 === r3;
          r9 = void 0;
          r2 = r4;
          if (!(r4)) {
            r9 = r8;
            r2 = r4;
          }
        }
        if (!(r2)) {
          H.close(r6, false);
        }
        r8 = r5._findRegion;
        r6 = r7.last;
        r6 = Reflect.apply(r8, r5, [r6]);
        r10 = r6;
        r8 = H.begin(r10);
        r6 = r10;
        step = H.next(r8); if (step) { r6 = step.value; } else { r8 = r6 = void 0; };
        r11 = r8;
        r2 = r11 === r3;
        r13 = void 0;
        if (!(r2)) {
          r13 = r6;
        }
        r6 = void 0;
        if (!(r2)) {
          step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
          r11 = r8;
          r4 = r11 === r3;
          r6 = void 0;
          r2 = r4;
          if (!(r4)) {
            r6 = r10;
            r2 = r4;
          }
        }
        if (!(r2)) {
          H.close(r8, false);
        }
        if (!(!(r9 === r6))) {
          r8 = r12.isSpacer;
          if (!(r8)) {
            return r3;
          }
        }
        r11 = [];
        r10 = {};
        r17 = r10;
        r16 = r7;
        r7 = H.spread(r17, r16);
        r2 = false;
        H.own(r10, "isSpacer", r2);
        r8 = r12.first;
        r7 = r10.first;
        if (!(!(r8 < r7))) {
          r7 = r12.isSpacer;
          if (!(r7)) {
            r7 = r12.first;
            r10.first = r7;
          } else {
            r8 = r11.push;
            r7 = {first: null, last: null, isSpacer: true};
            r12 = r12.first;
            r7.first = r12;
            r12 = r10.first;
            r0 = 1;
            r0 = r12 - r0;
            r7.last = r0;
            r7 = Reflect.apply(r8, r11, [r7]);
          }
        }
        r7 = [];
        r12 = r13.last;
        r8 = r10.last;
        if (!(!(r12 > r8))) {
          r8 = r13.isSpacer;
          if (!(r8)) {
            r8 = r13.last;
            r10.last = r8;
          } else {
            r12 = r7.push;
            r8 = {first: null, last: null, isSpacer: true};
            r14 = r10.last;
            r0 = 1;
            r14 = r14 + r0;
            r8.first = r14;
            r13 = r13.last;
            r8.last = r13;
            r8 = Reflect.apply(r12, r7, [r8]);
          }
        }
        r8 = [];
        r17 = r8;
        r16 = r11;
        r15 = 0;
        r0 = H.append(r17, r16, r15);
        H.own(r8, r0, r10, true);
        r1 = 1;
        r15 = r0 + r1;
        r17 = r8;
        r16 = r7;
        r0 = H.append(r17, r16, r15);
        r6 = r6 - r9;
        r1 = r6 + r1;
        r7 = r5._regions;
        r6 = r7.splice;
        r5 = [];
        r5[0] = r9;
        r5[1] = r1;
        r15 = 2;
        r17 = r5;
        r16 = r8;
        r1 = H.append(r17, r16, r15);
        r17 = r6;
        r16 = r5;
        r15 = r7;
        r5 = Reflect.apply(r17, r15, r16);
        return r3;
      }
      return r3;
    }, env);
  }

  // F5235 · numCells
  function make5235(env) {
    return H.capture(function numCells() {
      "use strict";
      return this._numCells;
    }, env);
  }

  // F5236 · equals
  function make5236(env) {
    return H.capture(function equals(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r5 = r3._numCells;
      r1 = r4._numCells;
      r1 = r5 === r1;
      if (r1) {
        r5 = r3._regions;
        r5 = r5.length;
        r4 = r4._regions;
        r4 = r4.length;
        r1 = r5 === r4;
      }
      if (r1) {
        r4 = r3._regions;
        r3 = r4.every;
        r2 = make19750(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F5237 · _findRegion
  function make5237(env) {
    return H.capture(function _findRegion(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = this;
            r12 = arg1;
            r7 = r11._regions;
            r7 = r7.length;
            r3 = 1;
            r1 = r7 - r3;
            r7 = globalThis;
            r4 = 2;
            r10 = 0;
            if (!(r10 <= r1)) { block = 147; continue; }
          case 35:
            r9 = H.globalValue("Math");
            r8 = r9.floor;
            r13 = r10 + r1;
            r0 = r13 / r4;
            r8 = Reflect.apply(r8, r9, [r0]);
            r9 = r11._regions;
            r9 = r9[r8];
            r13 = r9.first;
            r2 = r1;
            r14 = r10;
            if (!(r12 >= r13)) { block = 95; continue; }
            r13 = r9.last;
            if (r12 <= r13) { block = 193; continue; }
          case 95:
            r13 = r9.first;
            if (r12 < r13) { block = 130; continue; }
            r15 = r9.last;
            r0 = r2;
            r13 = r14;
            if (!(r12 > r15)) { block = 137; continue; }
            r13 = r8 + r3;
            r0 = r2;
            block = 137; continue;
          case 130:
            r0 = r8 - r3;
            r13 = r14;
          case 137:
            r1 = r0;
            r10 = r13;
            if (r10 <= r1) { block = 35; continue; }
          case 147:
            r10 = env;
            r10 = r10[0];
            r10 = r10.default;
            r7 = H.globalValue("HermesInternal");
            r11 = r7.concat;
            r7 = "A region was not found containing cellIdx ";
            r7 = Reflect.apply(r11, r7, [r12]);
            r5 = false;
            r6 = void 0;
            r7 = Reflect.apply(r10, r6, [r5, r7]);
            return r6;
          case 193:
            r7 = [];
            r7[0] = r9;
            r7[1] = r8;
            return r7;
        }
      }
    }, env);
  }

  // F19750
  function make19750(env) {
    return H.capture(function fn19750(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6;
      r3 = arg1;
      r4 = arg2;
      r6 = r3.first;
      r2 = env;
      r2 = r2[0];
      r5 = r2._regions;
      r5 = r5[r4];
      r5 = r5.first;
      r0 = r6 === r5;
      if (r0) {
        r6 = r3.last;
        r5 = r2._regions;
        r5 = r5[r4];
        r5 = r5.last;
        r0 = r6 === r5;
      }
      if (r0) {
        r3 = r3.isSpacer;
        r2 = r2._regions;
        r2 = r2[r4];
        r2 = r2.isSpacer;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make343(void 0);
};
