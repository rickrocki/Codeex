// Metro 2629 · clearPinnedSegments
module.exports = function(H) {
  // F2630
  function make2630(env) {
    return H.capture(function module2629(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make17716(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearPinnedSegments = make17721(scope);
      exports.pinSegment = make17719(scope);
      exports.pinnedConstraint = make17722(void 0);
      exports.pinnedSegmentsSnapshot = make17717(scope);
      exports.subscribePinnedSegments = make17718(scope);
      exports.unpinSegment = make17720(scope);
      exports.withPinnedConstraint = make17723(void 0);
      const value2 = {segments: null};
      const value3 = [];
      value2.segments = value3;
      scope[0] = value2;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      const global_Map2 = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map2, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[2] = value7;
      scope[3] = 0;
      return void 0;
    }, env);
  }

  // F17716 · notify
  function make17716(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[2];
              r1 = r2.get;
              r0 = arg1;
              r2 = Reflect.apply(r1, r2, [r0]);
              if (r2) { block = 27; continue; }
              r0 = void 0;
              return r0;
            case 27:
              handler = -1;
              r0 = [];
              r5 = 0;
              r7 = r0;
              r6 = r2;
              r1 = H.append(r7, r6, r5);
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 51:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 78; continue; }
              handler = 71;
              r3 = Reflect.apply(r3, r0, []);
              block = 51; continue;
            case 71:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 78:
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

  // F17717 · pinnedSegmentsSnapshot
  function make17717(env) {
    return H.capture(function pinnedSegmentsSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[1];
      r3 = r4.get;
      r1 = arg1;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[0];
      }
      return r1;
    }, env);
  }

  // F17718 · subscribePinnedSegments
  function make17718(env) {
    return H.capture(function subscribePinnedSegments(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r4 = arg2;
      r1[1] = r4;
      if (!(r7)) {
        r0 = void 0;
        r2 = make28164(r0);
        return r2;
      }
      r2 = env;
      r6 = r2[2];
      r2 = r6.get;
      r3 = Reflect.apply(r2, r6, [r7]);
      if (!(r3)) {
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r5 = void 0;
        r10 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r2]);
        r3 = r2;
      }
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make28165(r1);
      return r1;
    }, env);
  }

  // F17719 · pinSegment
  function make17719(env) {
    return H.capture(function pinSegment(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = H.scope(null);
            r5 = arg1;
            r8 = arg2;
            r9[0] = r8;
            if (!r5) { block = 31; continue; }
            r4 = r8.trim;
            r4 = Reflect.apply(r4, r8, []);
            if (r4) { block = 35; continue; }
          case 31:
            r3 = false;
            return r3;
          case 35:
            r4 = env;
            r7 = r4[1];
            r6 = r7.get;
            r6 = Reflect.apply(r6, r7, [r5]);
            r3 = null;
            if (!(r6 == r3)) { block = 62; continue; }
            r6 = r4[0];
          case 62:
            r6 = r6.segments;
            r10 = r6.some;
            r9 = make28166(r9);
            r9 = Reflect.apply(r10, r6, [r9]);
            if (r9) { block = 221; continue; }
            r9 = [];
            r1 = 0;
            r14 = r9;
            r13 = r6;
            r12 = 0;
            r2 = H.append(r14, r13, r12);
            r6 = {id: null, text: null};
            r3 = r4[3];
            r0 = H.inc(r3);
            r4[3] = r0;
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = "pinned-";
            r10 = Reflect.apply(r11, r10, [r0]);
            r6.id = r10;
            r6.text = r8;
            H.own(r9, r2, r6, true);
            if (!r5) { block = 217; continue; }
            r6 = r9.length;
            if (r6 === r1) { block = 196; continue; }
            r8 = r7.set;
            r6 = {segments: null};
            r6.segments = r9;
            r6 = Reflect.apply(r8, r7, [r5, r6]);
            block = 206; continue;
          case 196:
            r6 = r7.delete;
            r6 = Reflect.apply(r6, r7, [r5]);
          case 206:
            r4 = r4[4];
            r3 = void 0;
            r3 = Reflect.apply(r4, r3, [r5]);
          case 217:
            r3 = true;
            return r3;
          case 221:
            r3 = false;
            return r3;
        }
      }
    }, env);
  }

  // F17720 · unpinSegment
  function make17720(env) {
    return H.capture(function unpinSegment(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r6 = H.scope(null);
      r3 = arg1;
      r4 = arg2;
      r6[0] = r4;
      r5 = r2[1];
      r4 = r5.get;
      r4 = Reflect.apply(r4, r5, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = r2[0];
      }
      r4 = r4.segments;
      r7 = r4.filter;
      r6 = make28167(r6);
      r7 = Reflect.apply(r7, r4, [r6]);
      r6 = r7.length;
      r4 = r4.length;
      if (!(r6 === r4)) {
        if (r3) {
          r4 = r7.length;
          r0 = 0;
          if (!(r4 === r0)) {
            r6 = r5.set;
            r4 = {segments: null};
            r4.segments = r7;
            r4 = Reflect.apply(r6, r5, [r3, r4]);
          } else {
            r4 = r5.delete;
            r4 = Reflect.apply(r4, r5, [r3]);
          }
          r2 = r2[4];
          r1 = void 0;
          r1 = Reflect.apply(r2, r1, [r3]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17721 · clearPinnedSegments
  function make17721(env) {
    return H.capture(function clearPinnedSegments(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r3 = arg1;
      r5 = r2[1];
      r4 = r5.get;
      r4 = Reflect.apply(r4, r5, [r3]);
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = r2[0];
      }
      r4 = r4.segments;
      r4 = r4.length;
      r0 = 0;
      if (!(r4 === r0)) {
        if (r3) {
          r7 = [];
          r4 = r7.length;
          if (!(r4 === r0)) {
            r6 = r5.set;
            r4 = {segments: null};
            r4.segments = r7;
            r4 = Reflect.apply(r6, r5, [r3, r4]);
          } else {
            r4 = r5.delete;
            r4 = Reflect.apply(r4, r5, [r3]);
          }
          r2 = r2[4];
          r1 = void 0;
          r1 = Reflect.apply(r2, r1, [r3]);
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17722 · pinnedConstraint
  function make17722(env) {
    return H.capture(function pinnedConstraint(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = arg1;
      r2 = r4.length;
      r0 = 0;
      if (!(r2 === r0)) {
        r7 = arg2;
        r3 = r4.map;
        r1 = void 0;
        r2 = make28168(r1);
        r3 = Reflect.apply(r3, r4, [r2]);
        r2 = r3.join;
        r6 = "\n\n";
        r5 = Reflect.apply(r2, r3, [r6]);
        r2 = r5;
        if (r7) {
          r3 = globalThis;
          r3 = H.globalValue("HermesInternal");
          r4 = r3.concat;
          r3 = "";
          r2 = Reflect.apply(r4, r3, [r7, r6, r5]);
        }
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F17723 · withPinnedConstraint
  function make17723(env) {
    return H.capture(function withPinnedConstraint(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r4 = arg2;
      if (!(r4)) {
        return r5;
      }
      r3 = "";
      r2 = r3;
      if (r5) {
        r2 = "\n\n";
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r1 = r0.concat;
      r6 = "\n\n";
      r10 = r3;
      r9 = r5;
      r8 = r2;
      r7 = r4;
      r0 = Reflect.apply(r1, r10, [r9, r8, r7, r6]);
      return r0;
    }, env);
  }

  // F28164
  function make28164(env) {
    return H.capture(function fn28164() {
      return void 0;
    }, env);
  }

  // F28165
  function make28165(env) {
    return H.capture(function fn28165() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[2];
      r2 = r4.get;
      r3 = r5[0];
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r6 = r2.delete;
      r5 = r5[1];
      r5 = Reflect.apply(r6, r2, [r5]);
      r2 = r2.size;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F28166
  function make28166(env) {
    return H.capture(function fn28166(arg1) {
      const get_text = arg1.text;
      const value = env[0];
      return get_text === value;
    }, env);
  }

  // F28167
  function make28167(env) {
    return H.capture(function fn28167(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id !== value;
    }, env);
  }

  // F28168
  function make28168(env) {
    return H.capture(function fn28168(arg1, arg2) {
      const value = arg2 + 1;
      const get_text = arg1.text;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, ". ", get_text]);
    }, env);
  }

  return make2630(void 0);
};
