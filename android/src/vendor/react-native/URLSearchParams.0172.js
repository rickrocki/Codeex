// Metro 172 · URLSearchParams
module.exports = function(H) {
  // F173
  function make173(env) {
    return H.capture(function module172(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r3 = exports;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r3, r6, r2]);
      r1 = void 0;
      r3.URLSearchParams = r1;
      r2 = make4352(r1); r6 = r2.prototype;
      r8 = "size";
      r7 = make4353(r1);
      H.accessors(r6, r8, r7, r1, false);
      r8 = "append";
      r7 = make4354(r1);
      H.own(r6, r8, r7, false);
      r8 = "delete";
      r7 = make4355(r1);
      H.own(r6, r8, r7, false);
      r8 = "get";
      r7 = make4356(r1);
      H.own(r6, r8, r7, false);
      r8 = "getAll";
      r7 = make4357(r1);
      H.own(r6, r8, r7, false);
      r8 = "has";
      r7 = make4358(r1);
      H.own(r6, r8, r7, false);
      r8 = "set";
      r7 = make4359(r1);
      H.own(r6, r8, r7, false);
      r8 = "keys";
      r7 = make4360(r1);
      H.own(r6, r8, r7, false);
      r8 = "values";
      r7 = make4361(r5);
      H.own(r6, r8, r7, false);
      r7 = "entries";
      r5 = make4362(r5);
      H.own(r6, r7, r5, false);
      r7 = "forEach";
      r5 = make4363(r1);
      H.own(r6, r7, r5, false);
      r7 = "sort";
      r5 = make4364(r1);
      H.own(r6, r7, r5, false);
      r4 = H.globalValue("Symbol");
      r4 = r4.iterator;
      r5 = H.keyOf(r4);
      r4 = make4365(r1);
      r9 = 0;
      r11 = r4;
      r10 = r5;
      r7 = H.nameFunction(r11, r10, r9);
      H.own(r6, r5, r4, false);
      r5 = "toString";
      r4 = make4366(r1);
      H.own(r6, r5, r4, false);
      r3.URLSearchParams = r2;
      return r1;
    }, env);
  }

  // F4352 · URLSearchParams
  function make4352(env) {
    return H.capture(function URLSearchParams(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(env);
            r1 = new.target;
            r1 = r1.prototype;
            r1 = H.objectOf(r1);
            r2[0] = r1;
            r3 = globalThis;
            r4 = H.globalValue("Map");
            r5 = void 0;
            r9 = r5;
            r4 = Reflect.construct(r4, []);
            r4 = H.isObject(r4) ? r4 : r5;
            H.own(r1, "_searchParams", r4);
            r6 = arg1;
            r0 = null;
            if (r6 === r0) { block = 205; continue; }
            if (typeof r6 === "string") { block = 143; continue; }
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r6]);
            if (r4) { block = 126; continue; }
            if (!(typeof r6 === "object")) { block = 203; continue; }
            r4 = H.globalValue("Object");
            r3 = r4.entries;
            r5 = Reflect.apply(r3, r4, [r6]);
            r4 = r5.forEach;
            r3 = make19506(r2);
            r3 = Reflect.apply(r4, r5, [r3]);
            block = 203; continue;
          case 126:
            r4 = r6.forEach;
            r3 = make19505(r2);
            r3 = Reflect.apply(r4, r6, [r3]);
            block = 203; continue;
          case 143:
            r5 = r6.replace;
            r4 = "";
            r3 = new RegExp("^\\?", "");
            r5 = Reflect.apply(r5, r6, [r3, r4]);
            r4 = r5.split;
            r3 = "&";
            r4 = Reflect.apply(r4, r5, [r3]);
            r3 = r4.forEach;
            r2 = make19504(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
          case 203:
            return r1;
          case 205:
            return r1;
        }
      }
    }, env);
  }

  // F4353 · get size
  function make4353(env) {
    return H.capture(function fn4353() {
      "use strict";
      const get__searchParams = this._searchParams;
      return get__searchParams.size;
    }, env);
  }

  // F4354 · append
  function make4354(env) {
    return H.capture(function append(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = this;
      r4 = arg1;
      r3 = arg2;
      r5 = r2._searchParams;
      r1 = r5.has;
      r1 = Reflect.apply(r1, r5, [r4]);
      r2 = r2._searchParams;
      if (!(r1)) {
        r5 = r2.set;
        r1 = [];
        r1[0] = r3;
        r1 = Reflect.apply(r5, r2, [r4, r1]);
      } else {
        r1 = r2.get;
        r2 = Reflect.apply(r1, r2, [r4]);
        r0 = null;
        if (!(r2 == r0)) {
          r1 = r2.push;
          r1 = Reflect.apply(r1, r2, [r3]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4355 · delete
  function make4355(env) {
    return H.capture(function fn4355(arg1) {
      "use strict";
      const get__searchParams = this._searchParams;
      const get_delete = get__searchParams.delete;
      Reflect.apply(get_delete, get__searchParams, [arg1]);
      return void 0;
    }, env);
  }

  // F4356 · get
  function make4356(env) {
    return H.capture(function get(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = this;
      r2 = r0._searchParams;
      r1 = r2.get;
      r0 = arg1;
      r1 = Reflect.apply(r1, r2, [r0]);
      r0 = null;
      if (r1) {
        r0 = r1[0];
      }
      return r0;
    }, env);
  }

  // F4357 · getAll
  function make4357(env) {
    return H.capture(function getAll(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = this;
      r3 = r1._searchParams;
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = [];
      }
      return r1;
    }, env);
  }

  // F4358 · has
  function make4358(env) {
    return H.capture(function has(arg1) {
      "use strict";
      const get__searchParams = this._searchParams;
      const get_has = get__searchParams.has;
      return Reflect.apply(get_has, get__searchParams, [arg1]);
    }, env);
  }

  // F4359 · set
  function make4359(env) {
    return H.capture(function set(arg1, arg2) {
      "use strict";
      const get__searchParams = this._searchParams;
      const get_set = get__searchParams.set;
      const value = [];
      value[0] = arg2;
      Reflect.apply(get_set, get__searchParams, [arg1, value]);
      return void 0;
    }, env);
  }

  // F4360 · keys
  function make4360(env) {
    return H.capture(function keys() {
      "use strict";
      const get__searchParams = this._searchParams;
      const get_keys = get__searchParams.keys;
      return Reflect.apply(get_keys, get__searchParams, []);
    }, env);
  }

  // F4361 · values
  function make4361(env) {
    return H.capture(function values() {
      "use strict";
      const get__searchParams = this._searchParams;
      const fn_generateValues = make19507(env);
      return fn_generateValues(get__searchParams);
    }, env);
  }

  // F4362 · entries
  function make4362(env) {
    return H.capture(function entries() {
      "use strict";
      const get__searchParams = this._searchParams;
      const fn_generateEntries = make19508(env);
      return fn_generateEntries(get__searchParams);
    }, env);
  }

  // F4363 · forEach
  function make4363(env) {
    return H.capture(function forEach(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = this;
              r3 = arg1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r7 = r6._searchParams;
              r1 = r7;
              r2 = H.begin(r1);
            case 24:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 165; continue; }
              handler = 158;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 69; continue; }
              r9 = r11;
            case 69:
              handler = 158;
              r5 = r9;
              r9 = void 0;
              if (r8) { block = 102; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r0;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 102; continue; }
              r9 = r11;
              r8 = r10;
            case 102:
              handler = 158;
              r4 = r9;
              if (r8) { block = 111; continue; }
              H.close(r7, false);
            case 111:
              handler = 158;
              r9 = r4;
              r7 = r9;
              r8 = H.begin(r7);
            case 120:
              handler = 158;
              r9 = r7;
              step = H.next(r8); if (step) { r10 = step.value; } else { r8 = r10 = void 0; };
              r9 = r8;
              if (r9 === r0) { block = 153; continue; }
              handler = 146;
              r9 = r5;
              r9 = Reflect.apply(r3, r0, [r10, r9, r6]);
              block = 120; continue;
            case 146:
              handler = 158;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 153:
              handler = 158;
              block = 24; continue;
            case 158:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 165:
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

  // F4364 · sort
  function make4364(env) {
    return H.capture(function sort() {
      "use strict";
      const global_Map = H.globalValue("Map");
      const get__searchParams = this._searchParams;
      const get_entries = get__searchParams.entries;
      const value = Reflect.apply(get_entries, get__searchParams, []);
      const value2 = [];
      H.append(value2, value, 0);
      const get_sort = value2.sort;
      const value3 = make19509(void 0);
      const value4 = Reflect.apply(get_sort, value2, [value3]);
      const value5 = Reflect.construct(global_Map, [value4]);
      const value6 = H.isObject(value5) ? value5 : void 0;
      this._searchParams = value6;
      return void 0;
    }, env);
  }

  // F4365
  function make4365(env) {
    return H.capture(function fn4365() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = void 0;
              r5 = void 0;
              r4 = void 0;
              r1 = [];
              r0 = this;
              r6 = r0._searchParams;
              r0 = r6;
              r2 = H.begin(r0);
            case 25:
              handler = -1;
              r6 = r0;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r3) { block = 181; continue; }
              handler = 174;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r3;
              r8 = void 0;
              if (r7) { block = 70; continue; }
              r8 = r10;
            case 70:
              handler = 174;
              r5 = r8;
              r8 = void 0;
              if (r7) { block = 103; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r3;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 103; continue; }
              r8 = r10;
              r7 = r9;
            case 103:
              handler = 174;
              r4 = r8;
              if (r7) { block = 112; continue; }
              H.close(r6, false);
            case 112:
              handler = 174;
              r8 = r4;
              r6 = r8;
              r7 = H.begin(r6);
            case 121:
              handler = 174;
              r8 = r6;
              step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
              r8 = r7;
              if (r8 === r3) { block = 169; continue; }
              handler = 162;
              r9 = r1.push;
              r11 = r5;
              r8 = [];
              r8[0] = r11;
              r8[1] = r10;
              r8 = Reflect.apply(r9, r1, [r8]);
              block = 121; continue;
            case 162:
              handler = 174;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 169:
              handler = 174;
              block = 25; continue;
            case 174:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 181:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Symbol");
              r0 = r0.iterator;
              r0 = r1[r0];
              r0 = Reflect.apply(r0, r1, []);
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

  // F4366 · toString
  function make4366(env) {
    return H.capture(function toString() {
      "use strict";
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const get__searchParams = this._searchParams;
      const get_entries = get__searchParams.entries;
      const value = Reflect.apply(get_entries, get__searchParams, []);
      const value2 = Reflect.apply(get_from, global_Array, [value]);
      const get_map = value2.map;
      const value3 = make19510(void 0);
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const get_join = value4.join;
      return Reflect.apply(get_join, value4, ["&"]);
    }, env);
  }

  // F19504
  function make19504(env) {
    return H.capture(function fn19504(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r5 = arg1;
      r1 = void 0;
      if (!(r5)) {
        return r1;
      }
      r4 = r5.split;
      r3 = "=";
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.map;
      r3 = make30478(r1);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r4 = r3[0];
      r3 = r4.append;
      r3 = Reflect.apply(r3, r4, [r6, r5]);
      return r1;
    }, env);
  }

  // F19505
  function make19505(env) {
    return H.capture(function fn19505(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r4 = r3[0];
      r3 = r4.append;
      r3 = Reflect.apply(r3, r4, [r6, r5]);
      return r3;
    }, env);
  }

  // F19506
  function make19506(env) {
    return H.capture(function fn19506(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r4 = arg1;
      r3 = H.begin(r4);
      r5 = r4;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r4 = r3[0];
      r3 = r4.append;
      r3 = Reflect.apply(r3, r4, [r6, r5]);
      return r3;
    }, env);
  }

  // F19507 · generateValues
  function make19507(env) {
    return H.capture(function generateValues(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[9] = 0;
      scope[8] = 0;
      return H.generator(make30479(scope));
    }, env);
  }

  // F19508 · generateEntries
  function make19508(env) {
    return H.capture(function generateEntries(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[11] = 0;
      scope[10] = 0;
      return H.generator(make30480(scope));
    }, env);
  }

  // F19509
  function make19509(env) {
    return H.capture(function fn19509(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      r4 = arg1;
      r6 = H.begin(r4);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r4 = r6;
      r5 = void 0;
      r3 = r4 === r5;
      r4 = void 0;
      if (!(r3)) {
        r4 = r7;
      }
      if (!(r3)) {
        H.close(r6, false);
      }
      r7 = arg2;
      r6 = H.begin(r7);
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r8 = r6;
      r3 = r8 === r5;
      r5 = void 0;
      if (!(r3)) {
        r5 = r7;
      }
      if (!(r3)) {
        H.close(r6, false);
      }
      r3 = r4 < r5;
      r0 = -1;
      if (!(r3)) {
        r3 = r4 > r5;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F19510
  function make19510(env) {
    return H.capture(function fn19510(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      r6 = arg1;
      r4 = H.begin(r6);
      r3 = r6;
      step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
      r5 = r4;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r3;
      }
      r3 = H.scope(env);
      r3[0] = r5;
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r7 = r4;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = r5.map;
      r3 = make30481(r3);
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.join;
      r3 = "&";
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F30478
  function make30478(env) {
    return H.capture(function fn30478(arg1) {
      "use strict";
      const global_decodeURIComponent = H.globalValue("decodeURIComponent");
      const get_replace = arg1.replace;
      const value = new RegExp("\\+", "g");
      const value2 = Reflect.apply(get_replace, arg1, [value, " "]);
      return global_decodeURIComponent(value2);
    }, env);
  }

  // F30479 · generateValues
  function make30479(env) {
    return H.capture(function generateValues(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 491; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r10 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = void 0;
              if (r10 === r7) { block = 457; continue; }
            case 46:
              handler = 409;
              r2 = r4;
              r1[9] = r4;
              r10 = r1[6];
              if (r9 === r10) { block = 176; continue; }
              if (r5 === r10) { block = 156; continue; }
              if (r4 === r10) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[8] = r5;
              block = 293; continue;
            case 86:
              handler = 409;
              r1[8] = r5;
              r10 = r1[3];
              H.close(r10, false);
              r1[8] = r9;
              r10 = r1[1];
              H.close(r10, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 127:
              handler = 409;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 136:
              handler = 409;
              r10 = r1[7];
              r6 = r10;
              r1[8] = r5;
              r11 = r1[3];
              H.close(r11, true);
              throw r10;
            case 156:
              handler = 409;
              r10 = r1[7];
              r6 = r10;
              r1[8] = r9;
              r11 = r1[1];
              H.close(r11, true);
              throw r10;
            case 176:
              handler = 409;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r10 = H.scope(null);
              r1[5] = r10;
              r11 = r1[0];
              r10[0] = r8;
              r10[1] = r8;
              r10 = r11.values;
              r10 = Reflect.apply(r10, r11, []);
              r1[2] = r10;
              r11 = r10;
              r10 = H.begin(r11);
              r1[2] = r11;
              r1[1] = r10;
            case 239:
              handler = 409;
              r11 = r1[2];
              r10 = r1[1];
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r1[1] = r10;
              if (r10 === r8) { block = 362; continue; }
              r10 = r1[5];
              r1[8] = r5;
              r10[0] = r11;
              r10 = r10[0];
              r1[4] = r10;
              r11 = r10;
              r10 = H.begin(r11);
              r1[4] = r11;
              r1[3] = r10;
            case 293:
              handler = 409;
              r11 = r1[4];
              r10 = r1[3];
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r1[3] = r10;
              if (r10 === r8) { block = 356; continue; }
              r10 = r1[5];
              r1[8] = r4;
              r10[1] = r11;
              r11 = r10[1];
              r1[6] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 356:
              handler = 409;
              r1[8] = r9;
              block = 239; continue;
            case 362:
              handler = 409;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 381:
              handler = 409;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 400:
              handler = 409;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 409:
              handler = -1;
              r10 = caught;
              r6 = r10;
              r1[7] = r10;
              r10 = r1[8];
              if (r9 === r10) { block = 448; continue; }
              if (r5 === r10) { block = 439; continue; }
              r1[6] = r4;
              block = 46; continue;
            case 439:
              handler = -1;
              r1[6] = r5;
              block = 46; continue;
            case 448:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 457:
              handler = -1;
              if (r3 === r5) { block = 489; continue; }
              if (r3 === r4) { block = 477; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 477:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 489:
              handler = -1;
              throw r0;
            case 491:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30480 · generateEntries
  function make30480(env) {
    return H.capture(function generateEntries(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 617; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r10 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = void 0;
              if (r10 === r7) { block = 583; continue; }
            case 46:
              handler = 535;
              r2 = r4;
              r1[11] = r4;
              r10 = r1[8];
              if (r9 === r10) { block = 176; continue; }
              if (r5 === r10) { block = 156; continue; }
              if (r4 === r10) { block = 136; continue; }
              if (r3 === r5) { block = 127; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[10] = r5;
              block = 400; continue;
            case 86:
              handler = 535;
              r1[10] = r5;
              r10 = r1[5];
              H.close(r10, false);
              r1[10] = r9;
              r10 = r1[1];
              H.close(r10, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 127:
              handler = 535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 136:
              handler = 535;
              r10 = r1[9];
              r6 = r10;
              r1[10] = r5;
              r11 = r1[5];
              H.close(r11, true);
              throw r10;
            case 156:
              handler = 535;
              r10 = r1[9];
              r6 = r10;
              r1[10] = r9;
              r11 = r1[1];
              H.close(r11, true);
              throw r10;
            case 176:
              handler = 535;
              if (r3 === r5) { block = 526; continue; }
              if (r3 === r4) { block = 507; continue; }
              r11 = H.scope(null);
              r1[7] = r11;
              r10 = r1[0];
              r11[0] = r8;
              r11[1] = r8;
              r11[2] = r8;
              r1[2] = r10;
              r11 = r10;
              r10 = H.begin(r11);
              r1[2] = r11;
              r1[1] = r10;
            case 234:
              handler = 535;
              r11 = r1[2];
              r10 = r1[1];
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r1[1] = r10;
              if (r10 === r8) { block = 488; continue; }
              r1[10] = r5;
              r1[3] = r11;
              r10 = r11;
              r12 = H.begin(r10);
              r1[3] = r10;
              r1[4] = r8;
              r11 = r12;
              step = H.next(r11); if (step) { r10 = step.value; } else { r11 = r10 = void 0; };
              r14 = r11;
              r11 = r14 === r8;
              if (r11) { block = 300; continue; }
              r1[4] = r10;
            case 300:
              handler = 535;
              r12 = r1[7];
              r10 = r1[4];
              r12[0] = r10;
              r1[4] = r8;
              r10 = r14;
              if (r11) { block = 356; continue; }
              r13 = r1[3];
              r12 = r14;
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r13 = r12 === r8;
              r11 = r13;
              r10 = r12;
              if (r13) { block = 356; continue; }
              r1[4] = r14;
              r11 = r13;
              r10 = r12;
            case 356:
              handler = 535;
              r13 = r1[7];
              r12 = r1[4];
              r13[1] = r12;
              if (r11) { block = 374; continue; }
              H.close(r10, false);
            case 374:
              handler = 535;
              r10 = r1[7];
              r10 = r10[1];
              r1[6] = r10;
              r11 = r10;
              r10 = H.begin(r11);
              r1[6] = r11;
              r1[5] = r10;
            case 400:
              handler = 535;
              r11 = r1[6];
              r10 = r1[5];
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r1[5] = r10;
              if (r10 === r8) { block = 479; continue; }
              r10 = r1[7];
              r1[10] = r4;
              r10[2] = r11;
              r12 = r10[0];
              r11 = [];
              r11[0] = r12;
              r10 = r10[2];
              r11[1] = r10;
              r1[8] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 479:
              handler = 535;
              r1[10] = r9;
              block = 234; continue;
            case 488:
              handler = 535;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 507:
              handler = 535;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 526:
              handler = 535;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 535:
              handler = -1;
              r10 = caught;
              r6 = r10;
              r1[9] = r10;
              r10 = r1[10];
              if (r9 === r10) { block = 574; continue; }
              if (r5 === r10) { block = 565; continue; }
              r1[8] = r4;
              block = 46; continue;
            case 565:
              handler = -1;
              r1[8] = r5;
              block = 46; continue;
            case 574:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 583:
              handler = -1;
              if (r3 === r5) { block = 615; continue; }
              if (r3 === r4) { block = 603; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 603:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 615:
              handler = -1;
              throw r0;
            case 617:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30481
  function make30481(env) {
    return H.capture(function fn30481(arg1) {
      "use strict";
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value = env[0];
      const value2 = global_encodeURIComponent(value);
      const get_replace = value2.replace;
      const value3 = new RegExp("%20", "g");
      const value4 = Reflect.apply(get_replace, value2, [value3, "+"]);
      const global_encodeURIComponent2 = H.globalValue("encodeURIComponent");
      const value5 = global_encodeURIComponent2(arg1);
      const get_replace2 = value5.replace;
      const value6 = new RegExp("%20", "g");
      const value7 = Reflect.apply(get_replace2, value5, [value6, "+"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value4, "=", value7]);
    }, env);
  }

  return make173(void 0);
};
