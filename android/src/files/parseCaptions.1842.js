// Metro 1842 · parseCaptions
module.exports = function(H) {
  // F1843
  function make1843(env) {
    return H.capture(function module1842(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make12814(void 0);
      scope[6] = make12815(scope);
      scope[7] = make12816(void 0);
      const fn_parseCaptions = make12817(scope);
      scope[8] = fn_parseCaptions;
      const fn_captionPathsFor = make12820(scope);
      scope[9] = fn_captionPathsFor;
      scope[12] = make12822(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.cachedCaptionTrack = make12823(scope);
      exports.captionAt = make12818(void 0);
      exports.captionPathsFor = fn_captionPathsFor;
      exports.captionTimestamp = make12819(void 0);
      exports.closeCaptionTrack = make12828(scope);
      exports.getCaptionTrack = make12825(scope);
      exports.getCaptionTrackRevision = make12826(scope);
      exports.loadCaptionTrack = make12821(scope);
      exports.openCaptionTrack = make12824(scope);
      exports.parseCaptions = fn_parseCaptions;
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make12829(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "resolveStartMs", value2]);
      exports.subscribeCaptionTrack = make12827(scope);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = ["srt", "vtt"];
      scope[3] = value6;
      scope[4] = 5000;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[10] = value8;
      const global_Map2 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[11] = value10;
      scope[13] = null;
      scope[14] = 0;
      const global_Set = H.globalValue("Set");
      const value11 = Reflect.construct(global_Set, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[15] = value12;
      return void 0;
    }, env);
  }

  // F12814 · timestampOf
  function make12814(env) {
    return H.capture(function timestampOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            r6 = new RegExp("^(?:(\\d{1,3}):)?(\\d{1,2}):(\\d{1,2})(?:[.,](\\d{1,3}))?$", "u");
            r5 = r6.exec;
            r4 = r7.trim;
            r4 = Reflect.apply(r4, r7, []);
            r9 = Reflect.apply(r5, r6, [r4]);
            r3 = null;
            if (r9 === r3) { block = 265; continue; }
            r5 = r9[1];
            r2 = void 0;
            r7 = 0;
            if (r5 === r2) { block = 74; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r9[1];
            r7 = Reflect.apply(r6, r2, [r5]);
          case 74:
            r8 = globalThis;
            r6 = H.globalValue("Number");
            r5 = r9[2];
            r6 = Reflect.apply(r6, r2, [r5]);
            r10 = H.globalValue("Number");
            r5 = r9[3];
            r5 = Reflect.apply(r10, r2, [r5]);
            r10 = r9[4];
            r4 = 0;
            if (r10 === r2) { block = 152; continue; }
            r10 = H.globalValue("Number");
            r12 = r9[4];
            r11 = r12.padEnd;
            r9 = "0";
            r0 = 3;
            r9 = Reflect.apply(r11, r12, [r0, r9]);
            r4 = Reflect.apply(r10, r2, [r9]);
          case 152:
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r7]);
            if (!r9) { block = 228; continue; }
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r6]);
            if (!r9) { block = 228; continue; }
            r10 = H.globalValue("Number");
            r9 = r10.isFinite;
            r9 = Reflect.apply(r9, r10, [r5]);
            if (!r9) { block = 228; continue; }
            r9 = H.globalValue("Number");
            r8 = r9.isFinite;
            r8 = Reflect.apply(r8, r9, [r4]);
            if (r8) { block = 230; continue; }
          case 228:
            return r3;
          case 230:
            r0 = 60;
            r1 = r7 * r0;
            r6 = r1 + r6;
            r0 = r6 * r0;
            r5 = r0 + r5;
            r0 = 1000;
            r0 = r5 * r0;
            r4 = r0 + r4;
            return r4;
          case 265:
            return r3;
        }
      }
    }, env);
  }

  // F12815 · timingOf
  function make12815(env) {
    return H.capture(function timingOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r4 = r7.indexOf;
      r3 = "-->";
      r3 = Reflect.apply(r4, r7, [r3]);
      r0 = 0;
      if (!(r3 < r0)) {
        r4 = env;
        r4 = r4[5];
        r5 = r7.slice;
        r5 = Reflect.apply(r5, r7, [r0, r3]);
        r1 = void 0;
        r5 = Reflect.apply(r4, r1, [r5]);
        r6 = r7.slice;
        r0 = 3;
        r3 = r3 + r0;
        r6 = Reflect.apply(r6, r7, [r3]);
        r3 = r6.trim;
        r7 = Reflect.apply(r3, r6, []);
        r6 = r7.split;
        r3 = new RegExp("\\s+", "u");
        r3 = Reflect.apply(r6, r7, [r3]);
        r3 = r3[0];
        r2 = null;
        if (!(!(r3 == r2))) {
          r3 = "";
        }
        r4 = Reflect.apply(r4, r1, [r3]);
        if (!(r5 === r2)) {
          if (!(r4 === r2)) {
            if (!(r4 <= r5)) {
              r3 = {startMs: null, endMs: null};
              r3.startMs = r5;
              r3.endMs = r4;
              return r3;
            }
          }
        }
        return r2;
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F12816 · plainCueText
  function make12816(env) {
    return H.capture(function plainCueText(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("<\\/?[a-zA-Z][^>]*>", "gu");
      const value2 = Reflect.apply(get_replace, arg1, [value, ""]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("<[\\d:.,]+>", "gu");
      const value4 = Reflect.apply(get_replace2, value2, [value3, ""]);
      const get_replace3 = value4.replace;
      const value5 = new RegExp("\\{\\\\[^}]*\\}", "gu");
      const value6 = Reflect.apply(get_replace3, value4, [value5, ""]);
      const get_replace4 = value6.replace;
      const value7 = new RegExp("&lt;", "gu");
      const value8 = Reflect.apply(get_replace4, value6, [value7, "<"]);
      const get_replace5 = value8.replace;
      const value9 = new RegExp("&gt;", "gu");
      const value10 = Reflect.apply(get_replace5, value8, [value9, ">"]);
      const get_replace6 = value10.replace;
      const value11 = new RegExp("&quot;", "gu");
      const value12 = Reflect.apply(get_replace6, value10, [value11, "\""]);
      const get_replace7 = value12.replace;
      const value13 = new RegExp("&#39;", "gu");
      const value14 = Reflect.apply(get_replace7, value12, [value13, "'"]);
      const get_replace8 = value14.replace;
      const value15 = new RegExp("&nbsp;", "gu");
      const value16 = Reflect.apply(get_replace8, value14, [value15, " "]);
      const get_replace9 = value16.replace;
      const value17 = new RegExp("&amp;", "gu");
      const value18 = Reflect.apply(get_replace9, value16, [value17, "&"]);
      const get_trim = value18.trim;
      return Reflect.apply(get_trim, value18, []);
    }, env);
  }

  // F12817 · parseCaptions
  function make12817(env) {
    return H.capture(function parseCaptions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r19 = env;
              r3 = arg1;
              r0 = void 0;
              r18 = void 0;
              r17 = void 0;
              r16 = void 0;
              r15 = void 0;
              r14 = void 0;
              r13 = void 0;
              r2 = r3.replace;
              r12 = "";
              r1 = new RegExp("^\\uFEFF", "u");
              r3 = Reflect.apply(r2, r3, [r1, r12]);
              r2 = r3.replace;
              r11 = "\n";
              r1 = new RegExp("\\r\\n?", "gu");
              r4 = Reflect.apply(r2, r3, [r1, r11]);
              r2 = [];
              r3 = r4.split;
              r1 = new RegExp("\\n{2,}", "u");
              r1 = Reflect.apply(r3, r4, [r1]);
              r10 = r1;
              r3 = H.begin(r10);
              r9 = 1;
              r8 = null;
              r7 = 0;
              r6 = "WEBVTT";
              r5 = "REGION";
              r4 = "STYLE";
              r1 = "NOTE";
            case 143:
              handler = -1;
              r20 = r10;
              step = H.next(r3); if (step) { r20 = step.value; } else { r3 = r20 = void 0; };
              r21 = r3;
              if (r21 === r0) { block = 518; continue; }
              handler = 511;
              r18 = r20;
              r21 = r2.length;
              r20 = r19[4];
              if (r21 >= r20) { block = 503; continue; }
              r21 = r18;
              r20 = r21.split;
              r22 = Reflect.apply(r20, r21, [r11]);
              r21 = r22.map;
              r20 = make24023(r0);
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.filter;
              r20 = make24024(r0);
              r20 = Reflect.apply(r21, r22, [r20]);
              r17 = r20;
              r20 = r20.length;
              if (r20 === r7) { block = 498; continue; }
              r20 = r17;
              r21 = r20[0];
              r20 = r21.toUpperCase;
              r21 = Reflect.apply(r20, r21, []);
              r16 = r21;
              r20 = r21.startsWith;
              r20 = Reflect.apply(r20, r21, [r1]);
              if (r20) { block = 493; continue; }
              r20 = r16;
              if (r20 === r4) { block = 493; continue; }
              r20 = r16;
              if (r20 === r5) { block = 493; continue; }
              r21 = r16;
              r20 = r21.startsWith;
              r20 = Reflect.apply(r20, r21, [r6]);
              if (!r20) { block = 322; continue; }
              r21 = r17;
              r20 = r21.shift;
              r20 = Reflect.apply(r20, r21, []);
            case 322:
              handler = 511;
              r22 = r17;
              r21 = r22.findIndex;
              r20 = make24025(r0);
              r20 = Reflect.apply(r21, r22, [r20]);
              r15 = r20;
              if (r20 < r7) { block = 488; continue; }
              r21 = r19[6];
              r22 = r17;
              r20 = r15;
              r20 = r22[r20];
              r20 = Reflect.apply(r21, r0, [r20]);
              r14 = r20;
              if (r20 === r8) { block = 483; continue; }
              r21 = r19[7];
              r23 = r17;
              r22 = r23.slice;
              r20 = r15;
              r20 = r20 + r9;
              r22 = Reflect.apply(r22, r23, [r20]);
              r20 = r22.join;
              r20 = Reflect.apply(r20, r22, [r11]);
              r20 = Reflect.apply(r21, r0, [r20]);
              r13 = r20;
              if (r20 === r12) { block = 478; continue; }
              r21 = r2.push;
              r20 = {startMs: null, endMs: null, text: null};
              r22 = r14;
              r23 = r22.startMs;
              r20.startMs = r23;
              r22 = r22.endMs;
              r20.endMs = r22;
              r22 = r13;
              r20.text = r22;
              r20 = Reflect.apply(r21, r2, [r20]);
              block = 143; continue;
            case 478:
              handler = 511;
              block = 143; continue;
            case 483:
              handler = 511;
              block = 143; continue;
            case 488:
              handler = 511;
              block = 143; continue;
            case 493:
              handler = 511;
              block = 143; continue;
            case 498:
              handler = 511;
              block = 143; continue;
            case 503:
              handler = -1;
              r1 = r3;
              H.close(r1, false);
              block = 518; continue;
            case 511:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 518:
              handler = -1;
              r1 = r2.sort;
              r0 = make24026(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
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

  // F12818 · captionAt
  function make12818(env) {
    return H.capture(function captionAt(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg2;
              r3 = void 0;
              r0 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Number");
              r1 = r2.isFinite;
              r1 = Reflect.apply(r1, r2, [r4]);
              if (r1) { block = 32; continue; }
              r1 = null;
              return r1;
            case 32:
              handler = -1;
              r5 = arg1;
              r2 = r5;
              r1 = H.begin(r2);
            case 41:
              handler = -1;
              r5 = r2;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r6 = r1;
              if (r6 === r3) { block = 108; continue; }
              handler = 101;
              r0 = r5;
              r5 = r5.startMs;
              if (r4 < r5) { block = 91; continue; }
              r5 = r0;
              r5 = r5.endMs;
              if (r4 < r5) { block = 83; continue; }
              block = 41; continue;
            case 83:
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 91:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = null;
              return r0;
            case 101:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 108:
              handler = -1;
              r0 = null;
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

  // F12819 · captionTimestamp
  function make12819(env) {
    return H.capture(function captionTimestamp(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = arg1;
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r4 = r6.isFinite;
      r6 = Reflect.apply(r4, r6, [r8]);
      r1 = 0;
      r4 = 0;
      if (r6) {
        r3 = r8 > r1;
        r4 = 0;
        if (r3) {
          r7 = H.globalValue("Math");
          r6 = r7.floor;
          r0 = 1000;
          r0 = r8 / r0;
          r4 = Reflect.apply(r6, r7, [r0]);
        }
      }
      r7 = H.globalValue("Math");
      r6 = r7.floor;
      r0 = 3600;
      r2 = r4 / r0;
      r10 = Reflect.apply(r6, r7, [r2]);
      r7 = H.globalValue("Math");
      r6 = r7.floor;
      r2 = r4 % r0;
      r0 = 60;
      r2 = r2 / r0;
      r7 = Reflect.apply(r6, r7, [r2]);
      r0 = r4 % r0;
      if (!(r10 > r1)) {
        r4 = H.globalValue("String");
        r3 = void 0;
        r6 = Reflect.apply(r4, r3, [r7]);
        r4 = r6.padStart;
        r8 = "0";
        r1 = 2;
        r11 = Reflect.apply(r4, r6, [r1, r8]);
        r4 = H.globalValue("String");
        r6 = Reflect.apply(r4, r3, [r0]);
        r4 = r6.padStart;
        r9 = Reflect.apply(r4, r6, [r1, r8]);
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r6 = ":";
        r4 = "";
        r4 = Reflect.apply(r8, r4, [r11, r6, r9]);
      } else {
        r6 = H.globalValue("String");
        r3 = void 0;
        r7 = Reflect.apply(r6, r3, [r7]);
        r6 = r7.padStart;
        r8 = "0";
        r1 = 2;
        r14 = Reflect.apply(r6, r7, [r1, r8]);
        r6 = H.globalValue("String");
        r7 = Reflect.apply(r6, r3, [r0]);
        r6 = r7.padStart;
        r12 = Reflect.apply(r6, r7, [r1, r8]);
        r5 = H.globalValue("HermesInternal");
        r7 = r5.concat;
        r6 = ":";
        r17 = "";
        r16 = r10;
        r15 = r6;
        r13 = r6;
        r4 = Reflect.apply(r7, r17, [r16, r15, r14, r13, r12]);
      }
      return r4;
    }, env);
  }

  // F12820 · captionPathsFor
  function make12820(env) {
    return H.capture(function captionPathsFor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.max;
      r4 = r7.lastIndexOf;
      r3 = "/";
      r4 = Reflect.apply(r4, r7, [r3]);
      r8 = r7.lastIndexOf;
      r3 = "\\";
      r3 = Reflect.apply(r8, r7, [r3]);
      r6 = Reflect.apply(r5, r6, [r4, r3]);
      r1 = 0;
      r2 = r6 >= r1;
      r5 = "";
      r4 = r5;
      if (r2) {
        r8 = r7.slice;
        r0 = 1;
        r3 = r6 + r0;
        r4 = Reflect.apply(r8, r7, [r1, r3]);
      }
      r3 = H.scope(null);
      r3[0] = r4;
      r4 = r7;
      if (!(!(r6 >= r1))) {
        r8 = r7.slice;
        r0 = 1;
        r6 = r6 + r0;
        r6 = Reflect.apply(r8, r7, [r6]);
        if (!(r6)) {
          r6 = r7;
        }
        r4 = r6;
      }
      r7 = r4.lastIndexOf;
      r6 = ".";
      r8 = Reflect.apply(r7, r4, [r6]);
      r7 = r4;
      r4 = r7;
      if (!(!(r8 > r1))) {
        r6 = r7.slice;
        r4 = Reflect.apply(r6, r7, [r1, r8]);
      }
      r3[1] = r4;
      if (!(r4 === r5)) {
        r4 = env;
        r5 = r4[3];
        r4 = r5.map;
        r3 = make24027(r3);
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      r3 = [];
      return r3;
    }, env);
  }

  // F12821 · loadCaptionTrack
  function make12821(env) {
    return H.capture(function loadCaptionTrack(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F12822 · _loadCaptionTrack
  function make12822(env) {
    return H.capture(function _loadCaptionTrack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24028(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F12823 · cachedCaptionTrack
  function make12823(env) {
    return H.capture(function cachedCaptionTrack(arg1, arg2) {
      const value = env[10];
      const get_get = value.get;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "", [arg1, ":", arg2]);
      return Reflect.apply(get_get, value, [value2]);
    }, env);
  }

  // F12824 · openCaptionTrack
  function make12824(env) {
    return H.capture(function openCaptionTrack(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = arg1;
              r3[13] = r0;
              r1 = r3[14];
              r0 = 1;
              r0 = r1 + r0;
              r3[14] = r0;
              r0 = r3[15];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 37:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 69; continue; }
              handler = 62;
              r4 = r3[13];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 37; continue;
            case 62:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 69:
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

  // F12825 · getCaptionTrack
  function make12825(env) {
    return H.capture(function getCaptionTrack() {
      return env[13];
    }, env);
  }

  // F12826 · getCaptionTrackRevision
  function make12826(env) {
    return H.capture(function getCaptionTrackRevision() {
      return env[14];
    }, env);
  }

  // F12827 · subscribeCaptionTrack
  function make12827(env) {
    return H.capture(function subscribeCaptionTrack(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[15];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24029(scope);
    }, env);
  }

  // F12828 · closeCaptionTrack
  function make12828(env) {
    return H.capture(function closeCaptionTrack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r1 = r3[13];
              r0 = null;
              if (r1 === r0) { block = 78; continue; }
              r3[13] = r0;
              r1 = r3[14];
              r0 = 1;
              r0 = r1 + r0;
              r3[14] = r0;
              r0 = r3[15];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 44:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 76; continue; }
              handler = 69;
              r4 = r3[13];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 44; continue;
            case 69:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 76:
              handler = -1;
              return r0;
            case 78:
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

  // F12829 · get
  function make12829(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.resolveStartMs;
    }, env);
  }

  // F24023
  function make24023(env) {
    return H.capture(function fn24023(arg1) {
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F24024
  function make24024(env) {
    return H.capture(function fn24024(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F24025
  function make24025(env) {
    return H.capture(function fn24025(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = r2.includes;
      r0 = "-->";
      r0 = Reflect.apply(r1, r2, [r0]);
      return r0;
    }, env);
  }

  // F24026
  function make24026(env) {
    return H.capture(function fn24026(arg1, arg2) {
      const get_startMs = arg1.startMs;
      const get_startMs2 = arg2.startMs;
      return get_startMs - get_startMs2;
    }, env);
  }

  // F24027
  function make24027(env) {
    return H.capture(function fn24027(arg1) {
      const value = env[0];
      const value2 = env[1];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, value2, ".", arg1]);
    }, env);
  }

  // F24028
  function make24028(env) {
    return H.capture(function fn24028(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make32476(scope));
    }, env);
  }

  // F24029
  function make24029(env) {
    return H.capture(function fn24029() {
      const get_p = env.p;
      const value = get_p[15];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F32476 · ?anon_0_
  function make32476(env) {
    return H.capture(function fn32476(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 669; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = ":";
              r9 = "";
              r8 = env.p;
              if (r14 === r7) { block = 635; continue; }
            case 59:
              handler = 600;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r13 === r14) { block = 280; continue; }
              if (r5 === r14) { block = 241; continue; }
              if (r3 === r5) { block = 232; continue; }
              if (r3 === r4) { block = 183; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r14[5] = r0;
              r18 = r15[10];
              r17 = r18.set;
              r16 = r14[4];
              r15 = r14[5];
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r15 = r14[5];
              r1[7] = r13;
              r14 = r1[4];
              r16 = r1[5];
              r17 = r16[11];
              r16 = r17.delete;
              r14 = r14[4];
              r14 = Reflect.apply(r16, r17, [r14]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 183:
              handler = 600;
              r1[7] = r13;
              r14 = r1[4];
              r15 = r1[5];
              r16 = r15[11];
              r15 = r16.delete;
              r14 = r14[4];
              r14 = Reflect.apply(r15, r16, [r14]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 232:
              handler = 600;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 241:
              handler = 600;
              r15 = r1[4];
              r16 = r1[5];
              r14 = r1[6];
              r6 = r14;
              r1[7] = r13;
              r17 = r16[11];
              r16 = r17.delete;
              r15 = r15[4];
              r15 = Reflect.apply(r16, r17, [r15]);
              throw r14;
            case 280:
              handler = 600;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 572; continue; }
              r1[5] = r8;
              r14 = H.scope(r8);
              r1[4] = r14;
              r15 = r1[0];
              r14[0] = r15;
              r17 = r1[1];
              r14[1] = r17;
              r15 = r1[2];
              r16 = r1[3];
              r14[2] = r16;
              r14[3] = r12;
              r14[4] = r12;
              r14[5] = r12;
              r18 = r8[9];
              r16 = r15.path;
              r16 = Reflect.apply(r18, r12, [r16]);
              r14[3] = r16;
              r16 = r16.length;
              if (r16 === r13) { block = 549; continue; }
              r16 = r15.path;
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r19 = Reflect.apply(r15, r9, [r17, r10, r16]);
              r14[4] = r19;
              r16 = r8[10];
              r15 = r16.get;
              r15 = Reflect.apply(r15, r16, [r19]);
              if (!(r15 === r12)) { block = 530; continue; }
              r17 = r8[11];
              r16 = r17.get;
              r16 = Reflect.apply(r16, r17, [r19]);
              if (!(r16 === r12)) { block = 511; continue; }
              r17 = r8[2];
              r17 = r17.default;
              r14 = make36872(r14);
              r14 = Reflect.apply(r17, r12, [r14]);
              r17 = Reflect.apply(r14, r12, []);
              r18 = r8[11];
              r14 = r18.set;
              r14 = Reflect.apply(r14, r18, [r19, r17]);
              r1[7] = r5;
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r17;
              return r14;
            case 511:
              handler = 600;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r16;
              return r14;
            case 530:
              handler = 600;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 549:
              handler = 600;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = [];
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 572:
              handler = 600;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 591:
              handler = 600;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 600:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[6] = r14;
              r14 = r1[7];
              if (r13 === r14) { block = 626; continue; }
              r1[8] = r5;
              block = 59; continue;
            case 626:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 635:
              handler = -1;
              if (r3 === r5) { block = 667; continue; }
              if (r3 === r4) { block = 655; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 655:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 667:
              handler = -1;
              throw r0;
            case 669:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36872
  function make36872(env) {
    return H.capture(function fn36872() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make38371(scope));
    }, env);
  }

  // F38371 · ?anon_0_
  function make38371(env) {
    return H.capture(function fn38371() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 639; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = null;
              r8 = env.p;
              if (r12 === r7) { block = 605; continue; }
            case 51:
              handler = 557;
              r2 = r4;
              r1[8] = r4;
              r12 = r1[7];
              if (r11 === r12) { block = 294; continue; }
              if (r5 === r12) { block = 274; continue; }
              if (r4 === r12) { block = 264; continue; }
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 225; continue; }
              r12 = r1[3];
              r13 = r1[4];
              r12[1] = r0;
              r13 = r13.p;
              r14 = r13[8];
              r15 = r13[0];
              r13 = r13[1];
              r13 = r13[4];
              r13 = Reflect.apply(r15, r10, [r13]);
              r15 = r13.utf8Text;
              r13 = r12[1];
              r13 = r13.bytes;
              r13 = Reflect.apply(r15, r10, [r13]);
              r13 = r13.text;
              r13 = Reflect.apply(r14, r10, [r13]);
              r12[2] = r13;
              r12 = r12[2];
              r12 = r12.length;
              if (r12 > r11) { block = 187; continue; }
              r1[6] = r5;
              block = 268; continue;
            case 187:
              handler = 557;
              r12 = r1[3];
              r13 = r12[2];
              r1[6] = r11;
              r12 = r1[0];
              H.close(r12, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 225:
              handler = 557;
              r1[6] = r11;
              r12 = r1[0];
              H.close(r12, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 255:
              handler = 557;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 264:
              handler = 557;
              r1[6] = r5;
            case 268:
              handler = 557;
              r1[6] = r11;
              block = 356; continue;
            case 274:
              handler = 557;
              r12 = r1[5];
              r6 = r12;
              r1[6] = r11;
              r13 = r1[0];
              H.close(r13, true);
              throw r12;
            case 294:
              handler = 557;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 529; continue; }
              r1[4] = r8;
              r12 = H.scope(null);
              r1[3] = r12;
              r12[0] = r10;
              r12[1] = r10;
              r12[2] = r10;
              r12 = r8[3];
              r1[1] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[1] = r13;
              r1[0] = r12;
            case 356:
              handler = 557;
              r12 = r1[1];
              r13 = r1[0];
              step = H.next(r13); if (step) { r12 = step.value; } else { r13 = r12 = void 0; };
              r1[0] = r13;
              if (r13 === r10) { block = 506; continue; }
              r13 = r1[3];
              r13[0] = r12;
              r12 = r1[4];
              r1[6] = r4;
              r14 = r12.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[3];
              r14 = Reflect.apply(r15, r10, [r14]);
              r17 = r14.downloadDeliverableFile;
              r16 = r12[0];
              r15 = r12[1];
              r14 = r13[0];
              r12 = r12[2];
              r1[2] = r12;
              if (!(r12 == r9)) { block = 455; continue; }
              r12 = make38942(r10);
              r1[2] = r12;
            case 455:
              handler = 557;
              r19 = make38941(r10);
              r18 = r1[2];
              r23 = void 0;
              r22 = r16;
              r21 = r15;
              r20 = r14;
              r13 = Reflect.apply(r17, r23, [r22, r21, r20, r19, r18]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 506:
              handler = 557;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r13 = [];
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 529:
              handler = 557;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 548:
              handler = 557;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 557:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[5] = r12;
              r12 = r1[6];
              if (r11 === r12) { block = 596; continue; }
              if (r5 === r12) { block = 587; continue; }
              r1[7] = r4;
              block = 51; continue;
            case 587:
              handler = -1;
              r1[7] = r5;
              block = 51; continue;
            case 596:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 605:
              handler = -1;
              if (r3 === r5) { block = 637; continue; }
              if (r3 === r4) { block = 625; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 625:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 637:
              handler = -1;
              throw r0;
            case 639:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38941
  function make38941(env) {
    return H.capture(function fn38941() {
      return void 0;
    }, env);
  }

  // F38942
  function make38942(env) {
    return H.capture(function fn38942() {
      return "";
    }, env);
  }

  return make1843(void 0);
};
