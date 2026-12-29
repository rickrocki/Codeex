// Metro 334 · ChildListCollection
module.exports = function(H) {
  // F335
  function make335(env) {
    return H.capture(function module334(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      r2.default = r0;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[1];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[0] = r1;
      r1 = make5174(r0); r4 = r1.prototype;
      r5 = r4;
      r6 = "add";
      r4 = make5175(r3);
      H.own(r5, r6, r4, false);
      r4 = "remove";
      r3 = make5176(r3);
      H.own(r5, r4, r3, false);
      r4 = "forEach";
      r3 = make5177(r0);
      H.own(r5, r4, r3, false);
      r4 = "forEachInCell";
      r3 = make5178(r0);
      H.own(r5, r4, r3, false);
      r4 = "anyInCell";
      r3 = make5179(r0);
      H.own(r5, r4, r3, false);
      r4 = "size";
      r3 = make5180(r0);
      H.own(r5, r4, r3, false);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F5174 · ChildListCollection
  function make5174(env) {
    return H.capture(function ChildListCollection() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({_cellKeyToChildren: null, _childrenToCellKey: null}, get_prototype);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      value._cellKeyToChildren = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      value._childrenToCellKey = value5;
      return value;
    }, env);
  }

  // F5175 · add
  function make5175(env) {
    return H.capture(function add(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = this;
      r5 = arg1;
      r4 = arg2;
      r3 = env;
      r3 = r3[0];
      r6 = r3.default;
      r7 = r2._childrenToCellKey;
      r3 = r7.has;
      r3 = Reflect.apply(r3, r7, [r5]);
      r0 = !r3;
      r3 = "Trying to add already present child list";
      r1 = void 0;
      r3 = Reflect.apply(r6, r1, [r0, r3]);
      r6 = r2._cellKeyToChildren;
      r3 = r6.get;
      r7 = Reflect.apply(r3, r6, [r4]);
      r0 = null;
      if (!(!(r7 == r0))) {
        r3 = globalThis;
        r3 = H.globalValue("Set");
        r6 = void 0;
        r10 = r6;
        r3 = Reflect.construct(r3, []);
        r7 = H.isObject(r3) ? r3 : r6;
      }
      r3 = r7.add;
      r3 = Reflect.apply(r3, r7, [r5]);
      r6 = r2._cellKeyToChildren;
      r3 = r6.set;
      r3 = Reflect.apply(r3, r6, [r4, r7]);
      r3 = r2._childrenToCellKey;
      r2 = r3.set;
      r2 = Reflect.apply(r2, r3, [r5, r4]);
      return r1;
    }, env);
  }

  // F5176 · remove
  function make5176(env) {
    return H.capture(function remove(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = this;
      r7 = arg1;
      r5 = r3._childrenToCellKey;
      r4 = r5.get;
      r5 = Reflect.apply(r4, r5, [r7]);
      r4 = env;
      r6 = r4[0];
      r8 = r6.default;
      r1 = null;
      r2 = r5 != r1;
      r4 = "Trying to remove non-present child list";
      r1 = void 0;
      r4 = Reflect.apply(r8, r1, [r2, r4]);
      r8 = r3._childrenToCellKey;
      r4 = r8.delete;
      r4 = Reflect.apply(r4, r8, [r7]);
      r8 = r3._cellKeyToChildren;
      r4 = r8.get;
      r4 = Reflect.apply(r4, r8, [r5]);
      r8 = r6.default;
      r6 = "_cellKeyToChildren should contain cellKey";
      r6 = Reflect.apply(r8, r1, [r4, r6]);
      r6 = r4.delete;
      r6 = Reflect.apply(r6, r4, [r7]);
      r4 = r4.size;
      r0 = 0;
      if (!(!(r4 === r0))) {
        r4 = r3._cellKeyToChildren;
        r3 = r4.delete;
        r3 = Reflect.apply(r3, r4, [r5]);
      }
      return r1;
    }, env);
  }

  // F5177 · forEach
  function make5177(env) {
    return H.capture(function forEach(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r3 = arg1;
              r1 = r0._cellKeyToChildren;
              r2 = r1.size;
              r1 = 0;
              if (r2 === r1) { block = 105; continue; }
              r1 = r0._cellKeyToChildren;
              r0 = r1.values;
              r0 = Reflect.apply(r0, r1, []);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 46:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 103; continue; }
              handler = 96;
              r4 = r6;
              r5 = H.begin(r4);
            case 66:
              handler = 96;
              r6 = r4;
              step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
              r7 = r5;
              if (r7 === r0) { block = 94; continue; }
              handler = 87;
              r6 = Reflect.apply(r3, r0, [r6]);
              block = 66; continue;
            case 87:
              handler = 96;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 94:
              handler = 96;
              block = 46; continue;
            case 96:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 103:
              handler = -1;
              return r0;
            case 105:
              handler = -1;
              r0 = void 0;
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

  // F5178 · forEachInCell
  function make5178(env) {
    return H.capture(function forEachInCell(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg2;
              r0 = this;
              r2 = r0._cellKeyToChildren;
              r1 = r2.get;
              r0 = arg1;
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = null;
              if (!(r0 == r1)) { block = 35; continue; }
              r0 = [];
            case 35:
              handler = -1;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 43:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 71; continue; }
              handler = 64;
              r4 = Reflect.apply(r3, r0, [r4]);
              block = 43; continue;
            case 64:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 71:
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

  // F5179 · anyInCell
  function make5179(env) {
    return H.capture(function anyInCell(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg2;
              r0 = this;
              r2 = r0._cellKeyToChildren;
              r1 = r2.get;
              r0 = arg1;
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = null;
              if (!(r0 == r1)) { block = 35; continue; }
              r0 = [];
            case 35:
              handler = -1;
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 43:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r0) { block = 84; continue; }
              handler = 77;
              r4 = Reflect.apply(r3, r0, [r4]);
              if (r4) { block = 67; continue; }
              block = 43; continue;
            case 67:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 77:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 84:
              handler = -1;
              r0 = false;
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

  // F5180 · size
  function make5180(env) {
    return H.capture(function size() {
      "use strict";
      const get__childrenToCellKey = this._childrenToCellKey;
      return get__childrenToCellKey.size;
    }, env);
  }

  return make335(void 0);
};
