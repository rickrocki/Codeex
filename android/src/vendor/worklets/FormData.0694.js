// Metro 694 · FormData
module.exports = function(H) {
  // F695
  function make695(env) {
    return H.capture(function module694(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = H.scope(env);
      r2 = metroRequire;
      r4[0] = r2;
      r3 = exports;
      r2 = dependencies;
      r4[1] = r2;
      r1 = void 0;
      r2 = make6437(r1);
      r4[2] = r2;
      r5 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r2 = {value: true};
      r2 = Reflect.apply(r7, r8, [r3, r6, r2]);
      r3.FormData = r1;
      r2 = make6438(r1); r6 = r2.prototype;
      r7 = H.globalValue("Symbol");
      r7 = r7.toStringTag;
      r8 = H.keyOf(r7);
      r7 = make6439(r1);
      r10 = 1;
      r12 = r7;
      r11 = r8;
      r9 = H.nameFunction(r12, r11, r10);
      H.accessors(r6, r8, r7, r1, false);
      r8 = "append";
      r7 = make6440(r1);
      H.own(r6, r8, r7, false);
      r8 = "set";
      r7 = make6441(r1);
      H.own(r6, r8, r7, false);
      r8 = "get";
      r7 = make6442(r1);
      H.own(r6, r8, r7, false);
      r8 = "getAll";
      r7 = make6443(r1);
      H.own(r6, r8, r7, false);
      r8 = "has";
      r7 = make6444(r1);
      H.own(r6, r8, r7, false);
      r8 = "delete";
      r7 = make6445(r1);
      H.own(r6, r8, r7, false);
      r8 = "forEach";
      r7 = make6446(r1);
      H.own(r6, r8, r7, false);
      r8 = "entries";
      r7 = make6447(r4);
      H.own(r6, r8, r7, false);
      r8 = "keys";
      r7 = make6448(r4);
      H.own(r6, r8, r7, false);
      r8 = "values";
      r7 = make6449(r4);
      H.own(r6, r8, r7, false);
      r5 = H.globalValue("Symbol");
      r5 = r5.iterator;
      r7 = H.keyOf(r5);
      r5 = make6450(r1);
      r10 = 0;
      r12 = r5;
      r11 = r7;
      r8 = H.nameFunction(r12, r11, r10);
      H.own(r6, r7, r5, false);
      r7 = "getParts";
      r5 = make6451(r1);
      H.own(r6, r7, r5, false);
      r5 = "__encodeMultipart";
      r4 = make6452(r4);
      H.own(r6, r5, r4, false);
      r3.FormData = r2;
      return r1;
    }, env);
  }

  // F6437 · pickBoundary
  function make6437(env) {
    return H.capture(function pickBoundary(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            r7 = globalThis;
            r0 = 36;
            r1 = 2;
            r6 = "0";
            r2 = 11;
            r5 = "----WorkletsFormDataBoundary";
          case 26:
            r4 = H.scope(env);
            r10 = H.globalValue("Math");
            r9 = r10.random;
            r10 = Reflect.apply(r9, r10, []);
            r9 = r10.toString;
            r10 = Reflect.apply(r9, r10, [r0]);
            r9 = r10.slice;
            r10 = Reflect.apply(r9, r10, [r1]);
            r9 = r10.padEnd;
            r11 = Reflect.apply(r9, r10, [r2, r6]);
            r10 = H.globalValue("Math");
            r9 = r10.random;
            r10 = Reflect.apply(r9, r10, []);
            r9 = r10.toString;
            r10 = Reflect.apply(r9, r10, [r0]);
            r9 = r10.slice;
            r10 = Reflect.apply(r9, r10, [r1]);
            r9 = r10.padEnd;
            r10 = Reflect.apply(r9, r10, [r2, r6]);
            r9 = H.globalValue("HermesInternal");
            r9 = r9.concat;
            r10 = Reflect.apply(r9, r5, [r11, r10]);
            r4[0] = r10;
            r9 = r8.some;
            r4 = make30892(r4);
            r9 = Reflect.apply(r9, r8, [r4]);
            r4 = void 0;
            if (r9) { block = 179; continue; }
            r9 = {v: null};
            r9.v = r10;
            r4 = r9;
          case 179:
            if (!r4) { block = 26; continue; }
            r4 = r4.v;
            return r4;
        }
      }
    }, env);
  }

  // F6438 · FormData
  function make6438(env) {
    return H.capture(function FormData() {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = Object.setPrototypeOf({formEntries: null}, get_prototype);
      const value2 = [];
      value.formEntries = value2;
      return value;
    }, env);
  }

  // F6439
  function make6439(env) {
    return H.capture(function fn6439() {
      "use strict";
      return "FormData";
    }, env);
  }

  // F6440 · append
  function make6440(env) {
    return H.capture(function append(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg2;
            r0 = null;
            if (r5 === r0) { block = 17; continue; }
            if (typeof r5 === "object") { block = 79; continue; }
          case 17:
            r1 = this;
            r6 = arg1;
            r3 = r1.formEntries;
            r2 = r3.push;
            r4 = globalThis;
            r1 = H.globalValue("String");
            r0 = void 0;
            r6 = Reflect.apply(r1, r0, [r6]);
            r1 = [];
            r1[0] = r6;
            r4 = H.globalValue("String");
            r4 = Reflect.apply(r4, r0, [r5]);
            r1[1] = r4;
            r1 = Reflect.apply(r2, r3, [r1]);
            return r0;
          case 79:
            r1 = globalThis;
            r3 = H.globalValue("TypeError");
            r2 = void 0;
            r7 = "[Worklets] Failed to execute 'append' on 'FormData': only string values are supported.";
            r8 = r2;
            r1 = Reflect.construct(r3, [r7]);
            r1 = H.isObject(r1) ? r1 : r2;
            throw r1;
        }
      }
    }, env);
  }

  // F6441 · set
  function make6441(env) {
    return H.capture(function set(arg1, arg2) {
      "use strict";
      const get_delete = this.delete;
      Reflect.apply(get_delete, this, [arg1]);
      const get_append = this.append;
      Reflect.apply(get_append, this, [arg1, arg2]);
      return void 0;
    }, env);
  }

  // F6442 · get
  function make6442(env) {
    return H.capture(function get(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = this;
      r3 = r2.formEntries;
      r2 = r3.find;
      r1 = make20507(r1);
      r2 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      r1 = null;
      if (!(r2 === r0)) {
        r1 = r2[1];
      }
      return r1;
    }, env);
  }

  // F6443 · getAll
  function make6443(env) {
    return H.capture(function getAll(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_formEntries = this.formEntries;
      const get_filter = get_formEntries.filter;
      const value = make20508(scope);
      const value2 = Reflect.apply(get_filter, get_formEntries, [value]);
      const get_map = value2.map;
      const value3 = make20509(void 0);
      return Reflect.apply(get_map, value2, [value3]);
    }, env);
  }

  // F6444 · has
  function make6444(env) {
    return H.capture(function has(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_formEntries = this.formEntries;
      const get_some = get_formEntries.some;
      const value = make20510(scope);
      return Reflect.apply(get_some, get_formEntries, [value]);
    }, env);
  }

  // F6445 · delete
  function make6445(env) {
    return H.capture(function fn6445(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_formEntries = this.formEntries;
      const get_filter = get_formEntries.filter;
      const value = make20511(scope);
      const value2 = Reflect.apply(get_filter, get_formEntries, [value]);
      this.formEntries = value2;
      return void 0;
    }, env);
  }

  // F6446 · forEach
  function make6446(env) {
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
              r7 = r6.formEntries;
              r1 = r7;
              r2 = H.begin(r1);
            case 24:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 130; continue; }
              handler = 123;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 66; continue; }
              r9 = r11;
            case 66:
              handler = 123;
              r5 = r9;
              r9 = void 0;
              if (r8) { block = 99; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r0;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 99; continue; }
              r9 = r11;
              r8 = r10;
            case 99:
              handler = 123;
              r4 = r9;
              if (r8) { block = 108; continue; }
              H.close(r7, false);
            case 108:
              handler = 123;
              r8 = r4;
              r7 = r5;
              r7 = Reflect.apply(r3, r0, [r8, r7, r6]);
              block = 24; continue;
            case 123:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 130:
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

  // F6447 · entries
  function make6447(env) {
    return H.capture(function entries() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      scope[6] = 0;
      scope[9] = 0;
      scope[8] = 0;
      return H.generator(make20512(scope));
    }, env);
  }

  // F6448 · keys
  function make6448(env) {
    return H.capture(function keys() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      scope[5] = 0;
      scope[8] = 0;
      scope[7] = 0;
      return H.generator(make20513(scope));
    }, env);
  }

  // F6449 · values
  function make6449(env) {
    return H.capture(function values() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = this;
      scope[9] = 0;
      scope[12] = 0;
      scope[11] = 0;
      return H.generator(make20514(scope));
    }, env);
  }

  // F6450
  function make6450(env) {
    return H.capture(function fn6450() {
      "use strict";
      const get_entries = this.entries;
      return Reflect.apply(get_entries, this, []);
    }, env);
  }

  // F6451 · getParts
  function make6451(env) {
    return H.capture(function getParts() {
      "use strict";
      const get_formEntries = this.formEntries;
      const get_map = get_formEntries.map;
      const value = make20515(void 0);
      return Reflect.apply(get_map, get_formEntries, [value]);
    }, env);
  }

  // F6452 · __encodeMultipart
  function make6452(env) {
    return H.capture(function __encodeMultipart() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = void 0;
              r0 = void 0;
              r1 = this;
              r4 = r1.formEntries;
              r3 = r4.map;
              r1 = make20516(r5);
              r1 = Reflect.apply(r3, r4, [r1]);
              r4 = r2[2];
              r3 = 0;
              r3 = Reflect.apply(r4, r3, [r1]);
              r0 = "";
              r7 = r1;
              r6 = H.begin(r7);
              r1 = globalThis;
              r4 = "\r\n";
              r8 = "--";
            case 66:
              handler = -1;
              r9 = r7;
              step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
              r9 = r6;
              if (r9 === r5) { block = 126; continue; }
              handler = 119;
              r10 = r0;
              r9 = H.globalValue("HermesInternal");
              r9 = r9.concat;
              r16 = r8;
              r15 = r3;
              r14 = r4;
              r13 = r11;
              r12 = r4;
              r9 = Reflect.apply(r9, r16, [r15, r14, r13, r12]);
              r0 = r10 + r9;
              block = 66; continue;
            case 119:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 126:
              handler = -1;
              r6 = r0;
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r4 = "--\r\n";
              r4 = Reflect.apply(r7, r8, [r3, r4]);
              r6 = r6 + r4;
              r0 = r6;
              r0 = {body: null, contentType: null};
              r7 = r2[0];
              r2 = r2[1];
              r4 = r2[0];
              r4 = Reflect.apply(r7, r5, [r4]);
              r4 = r4.toArrayBuffer;
              r2 = r2[1];
              r2 = Reflect.apply(r7, r5, [r2]);
              r2 = r2.utf8Encode;
              r2 = Reflect.apply(r2, r5, [r6]);
              r2 = Reflect.apply(r4, r5, [r2]);
              r0.body = r2;
              r1 = H.globalValue("HermesInternal");
              r2 = r1.concat;
              r1 = "multipart/form-data; boundary=";
              r1 = Reflect.apply(r2, r1, [r3]);
              r0.contentType = r1;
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

  // F20507
  function make20507(env) {
    return H.capture(function fn20507(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r3 = arg1;
      r2 = H.begin(r3);
      step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
      r3 = r2;
      r0 = void 0;
      r1 = r3 === r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4;
      }
      if (!(r1)) {
        H.close(r2, false);
      }
      r2 = env;
      r4 = globalThis;
      r4 = H.globalValue("String");
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r0 = r3 === r2;
      return r0;
    }, env);
  }

  // F20508
  function make20508(env) {
    return H.capture(function fn20508(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r3 = arg1;
      r2 = H.begin(r3);
      step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
      r3 = r2;
      r0 = void 0;
      r1 = r3 === r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4;
      }
      if (!(r1)) {
        H.close(r2, false);
      }
      r2 = env;
      r4 = globalThis;
      r4 = H.globalValue("String");
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r0 = r3 === r2;
      return r0;
    }, env);
  }

  // F20509
  function make20509(env) {
    return H.capture(function fn20509(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r2 = r0 === r5;
      r0 = void 0;
      if (!(r2)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r0 = void 0;
        r2 = r3;
        if (!(r3)) {
          r0 = r4;
          r2 = r3;
        }
      }
      if (!(r2)) {
        r2 = r1;
        H.close(r2, false);
      }
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  // F20510
  function make20510(env) {
    return H.capture(function fn20510(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r3 = arg1;
      r2 = H.begin(r3);
      step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
      r3 = r2;
      r0 = void 0;
      r1 = r3 === r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4;
      }
      if (!(r1)) {
        H.close(r2, false);
      }
      r2 = env;
      r4 = globalThis;
      r4 = H.globalValue("String");
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r0 = r3 === r2;
      return r0;
    }, env);
  }

  // F20511
  function make20511(env) {
    return H.capture(function fn20511(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      r3 = arg1;
      r2 = H.begin(r3);
      step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
      r3 = r2;
      r0 = void 0;
      r1 = r3 === r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4;
      }
      if (!(r1)) {
        H.close(r2, false);
      }
      r2 = env;
      r4 = globalThis;
      r4 = H.globalValue("String");
      r2 = r2[0];
      r2 = Reflect.apply(r4, r0, [r2]);
      r0 = r3 !== r2;
      return r0;
    }, env);
  }

  // F20512 · entries
  function make20512(env) {
    return H.capture(function entries() {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 505; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r10 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = void 0;
              if (r10 === r7) { block = 471; continue; }
            case 46:
              handler = 436;
              r2 = r4;
              r1[9] = r4;
              r10 = r1[6];
              if (r9 === r10) { block = 138; continue; }
              if (r5 === r10) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 79; continue; }
              r1[8] = r9;
              block = 198; continue;
            case 79:
              handler = 436;
              r1[8] = r9;
              r10 = r1[1];
              H.close(r10, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 109:
              handler = 436;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 118:
              handler = 436;
              r10 = r1[7];
              r6 = r10;
              r1[8] = r9;
              r11 = r1[1];
              H.close(r11, true);
              throw r10;
            case 138:
              handler = 436;
              if (r3 === r5) { block = 427; continue; }
              if (r3 === r4) { block = 408; continue; }
              r10 = r1[0];
              r11 = H.scope(null);
              r1[5] = r11;
              r11[0] = r8;
              r11[1] = r8;
              r10 = r10.formEntries;
              r1[2] = r10;
              r11 = r10;
              r10 = H.begin(r11);
              r1[2] = r11;
              r1[1] = r10;
            case 198:
              handler = 436;
              r11 = r1[2];
              r10 = r1[1];
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r1[1] = r10;
              if (r10 === r8) { block = 389; continue; }
              r1[8] = r5;
              r1[3] = r11;
              r10 = r11;
              r12 = H.begin(r10);
              r1[3] = r10;
              r1[4] = r8;
              r11 = r12;
              step = H.next(r11); if (step) { r10 = step.value; } else { r11 = r10 = void 0; };
              r14 = r11;
              r11 = r14 === r8;
              if (r11) { block = 264; continue; }
              r1[4] = r10;
            case 264:
              handler = 436;
              r12 = r1[5];
              r10 = r1[4];
              r12[0] = r10;
              r1[4] = r8;
              r10 = r14;
              if (r11) { block = 320; continue; }
              r13 = r1[3];
              r12 = r14;
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r13 = r12 === r8;
              r11 = r13;
              r10 = r12;
              if (r13) { block = 320; continue; }
              r1[4] = r14;
              r11 = r13;
              r10 = r12;
            case 320:
              handler = 436;
              r13 = r1[5];
              r12 = r1[4];
              r13[1] = r12;
              if (r11) { block = 338; continue; }
              H.close(r10, false);
            case 338:
              handler = 436;
              r10 = r1[5];
              r12 = r10[0];
              r11 = [];
              r11[0] = r12;
              r10 = r10[1];
              r11[1] = r10;
              r1[6] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 389:
              handler = 436;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 408:
              handler = 436;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 427:
              handler = 436;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 436:
              handler = -1;
              r10 = caught;
              r6 = r10;
              r1[7] = r10;
              r10 = r1[8];
              if (r9 === r10) { block = 462; continue; }
              r1[6] = r5;
              block = 46; continue;
            case 462:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 471:
              handler = -1;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 491; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 491:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 503:
              handler = -1;
              throw r0;
            case 505:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F20513 · keys
  function make20513(env) {
    return H.capture(function keys() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 418; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r10 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = void 0;
              if (r10 === r7) { block = 384; continue; }
            case 46:
              handler = 349;
              r2 = r4;
              r1[8] = r4;
              r10 = r1[5];
              if (r9 === r10) { block = 138; continue; }
              if (r5 === r10) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 79; continue; }
              r1[7] = r9;
              block = 194; continue;
            case 79:
              handler = 349;
              r1[7] = r9;
              r10 = r1[1];
              H.close(r10, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 109:
              handler = 349;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 118:
              handler = 349;
              r10 = r1[6];
              r6 = r10;
              r1[7] = r9;
              r11 = r1[1];
              H.close(r11, true);
              throw r10;
            case 138:
              handler = 349;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 321; continue; }
              r10 = r1[0];
              r11 = H.scope(null);
              r1[4] = r11;
              r11[0] = r8;
              r10 = r10.formEntries;
              r1[2] = r10;
              r11 = r10;
              r10 = H.begin(r11);
              r1[2] = r11;
              r1[1] = r10;
            case 194:
              handler = 349;
              r11 = r1[2];
              r10 = r1[1];
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r1[1] = r10;
              if (r10 === r8) { block = 302; continue; }
              r1[7] = r5;
              r10 = r11;
              r12 = H.begin(r10);
              r11 = r10;
              r1[3] = r8;
              r10 = r12;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10 === r8;
              if (r11) { block = 249; continue; }
              r1[3] = r12;
            case 249:
              handler = 349;
              r13 = r1[4];
              r12 = r1[3];
              r13[0] = r12;
              if (r11) { block = 267; continue; }
              H.close(r10, false);
            case 267:
              handler = 349;
              r10 = r1[4];
              r11 = r10[0];
              r1[5] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 302:
              handler = 349;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 321:
              handler = 349;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 340:
              handler = 349;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 349:
              handler = -1;
              r10 = caught;
              r6 = r10;
              r1[6] = r10;
              r10 = r1[7];
              if (r9 === r10) { block = 375; continue; }
              r1[5] = r5;
              block = 46; continue;
            case 375:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 384:
              handler = -1;
              if (r3 === r5) { block = 416; continue; }
              if (r3 === r4) { block = 404; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 404:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 416:
              handler = -1;
              throw r0;
            case 418:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F20514 · values
  function make20514(env) {
    return H.capture(function values() {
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
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 556; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r10 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = void 0;
              if (r10 === r7) { block = 522; continue; }
            case 46:
              handler = 474;
              r2 = r4;
              r1[12] = r4;
              r10 = r1[9];
              if (r9 === r10) { block = 180; continue; }
              if (r5 === r10) { block = 160; continue; }
              if (r4 === r10) { block = 125; continue; }
              if (r3 === r5) { block = 116; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[11] = r9;
              block = 236; continue;
            case 86:
              handler = 474;
              r1[11] = r9;
              r10 = r1[1];
              H.close(r10, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 116:
              handler = 474;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 125:
              handler = 474;
              r10 = r1[10];
              r6 = r10;
              r1[11] = r5;
              r1[7] = r10;
              r10 = r1[5];
              if (r10) { block = 154; continue; }
              r10 = r1[3];
              H.close(r10, true);
            case 154:
              handler = 474;
              r10 = r1[7];
              throw r10;
            case 160:
              handler = 474;
              r10 = r1[10];
              r6 = r10;
              r1[11] = r9;
              r11 = r1[1];
              H.close(r11, true);
              throw r10;
            case 180:
              handler = 474;
              if (r3 === r5) { block = 465; continue; }
              if (r3 === r4) { block = 446; continue; }
              r10 = r1[0];
              r11 = H.scope(null);
              r1[8] = r11;
              r11[0] = r8;
              r10 = r10.formEntries;
              r1[2] = r10;
              r11 = r10;
              r10 = H.begin(r11);
              r1[2] = r11;
              r1[1] = r10;
            case 236:
              handler = 474;
              r11 = r1[2];
              r10 = r1[1];
              step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
              r1[1] = r10;
              if (r10 === r8) { block = 427; continue; }
              r1[11] = r5;
              r1[4] = r11;
              r10 = r11;
              r12 = H.begin(r10);
              r1[4] = r10;
              r1[3] = r12;
              r1[5] = r8;
              r1[11] = r5;
              r1[6] = r8;
              r11 = r12;
              step = H.next(r11); if (step) { r10 = step.value; } else { r11 = r10 = void 0; };
              r14 = r11;
              r1[3] = r14;
              r11 = r14 === r8;
              r1[5] = r11;
              if (r11) { block = 322; continue; }
              r1[6] = r10;
            case 322:
              handler = 474;
              r1[6] = r8;
              r10 = r14;
              if (r11) { block = 374; continue; }
              r13 = r1[4];
              r12 = r14;
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r1[3] = r12;
              r13 = r12 === r8;
              r1[5] = r13;
              r11 = r13;
              r10 = r12;
              if (r13) { block = 374; continue; }
              r1[6] = r14;
              r11 = r13;
              r10 = r12;
            case 374:
              handler = 474;
              r13 = r1[8];
              r12 = r1[6];
              r13[0] = r12;
              if (r11) { block = 392; continue; }
              H.close(r10, false);
            case 392:
              handler = 474;
              r10 = r1[8];
              r11 = r10[0];
              r1[9] = r7;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 427:
              handler = 474;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 446:
              handler = 474;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 465:
              handler = 474;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 474:
              handler = -1;
              r10 = caught;
              r6 = r10;
              r1[10] = r10;
              r10 = r1[11];
              if (r9 === r10) { block = 513; continue; }
              if (r5 === r10) { block = 504; continue; }
              r1[9] = r4;
              block = 46; continue;
            case 504:
              handler = -1;
              r1[9] = r5;
              block = 46; continue;
            case 513:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 522:
              handler = -1;
              if (r3 === r5) { block = 554; continue; }
              if (r3 === r4) { block = 542; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 542:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 554:
              handler = -1;
              throw r0;
            case 556:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F20515
  function make20515(env) {
    return H.capture(function fn20515(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {string: null, fieldName: null, headers: null};
      r3.string = r4;
      r3.fieldName = r8;
      r4 = {"content-disposition": null};
      r7 = r8.replace;
      r6 = "%0D";
      r5 = new RegExp("\\r", "g");
      r8 = Reflect.apply(r7, r8, [r5, r6]);
      r7 = r8.replace;
      r6 = "%0A";
      r5 = new RegExp("\\n", "g");
      r8 = Reflect.apply(r7, r8, [r5, r6]);
      r7 = r8.replace;
      r6 = "%22";
      r5 = new RegExp("\"", "g");
      r8 = Reflect.apply(r7, r8, [r5, r6]);
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = "\"";
      r5 = "form-data; name=\"";
      r5 = Reflect.apply(r7, r5, [r8, r6]);
      r4["content-disposition"] = r5;
      r3.headers = r4;
      return r3;
    }, env);
  }

  // F20516
  function make20516(env) {
    return H.capture(function fn20516(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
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
      r7 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
        r5 = r3;
        r2 = r5 === r1;
        r7 = void 0;
        r0 = r2;
        if (!(r2)) {
          r7 = r4;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r5 = r6.replace;
      r4 = "%0D";
      r3 = new RegExp("\\r", "g");
      r6 = Reflect.apply(r5, r6, [r3, r4]);
      r5 = r6.replace;
      r4 = "%0A";
      r3 = new RegExp("\\n", "g");
      r6 = Reflect.apply(r5, r6, [r3, r4]);
      r5 = r6.replace;
      r4 = "%22";
      r3 = new RegExp("\"", "g");
      r6 = Reflect.apply(r5, r6, [r3, r4]);
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r5 = r3.concat;
      r4 = "\"\r\n\r\n";
      r3 = "content-disposition: form-data; name=\"";
      r3 = Reflect.apply(r5, r3, [r6, r4, r7]);
      return r3;
    }, env);
  }

  // F30892
  function make30892(env) {
    return H.capture(function fn30892(arg1) {
      "use strict";
      const get_includes = arg1.includes;
      const value = env[0];
      return Reflect.apply(get_includes, arg1, [value]);
    }, env);
  }

  return make695(void 0);
};
