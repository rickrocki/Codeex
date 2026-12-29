// Metro 1494 · ensureSessionTagsLoaded
module.exports = function(H) {
  // F1495
  function make1495(env) {
    return H.capture(function module1494(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[9] = make10765(scope);
      scope[10] = make10766(scope);
      scope[11] = make10767(scope);
      scope[12] = make10768(scope);
      scope[13] = make10769(scope);
      const fn_ensureSessionTagsLoaded = make10770(scope);
      scope[14] = fn_ensureSessionTagsLoaded;
      scope[16] = make10773(scope);
      scope[17] = make10774(scope);
      scope[18] = make10778(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.addSessionTags = make10776(scope);
      exports.allTags = make10779(void 0);
      exports.clearSessionTagsForDevice = make10777(scope);
      exports.ensureSessionTagsLoaded = fn_ensureSessionTagsLoaded;
      exports.getSessionTags = make10771(scope);
      exports.setSessionTags = make10775(scope);
      exports.subscribeSessionTags = make10772(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "dsh.mobile.session-tags.v1";
      scope[5] = null;
      scope[6] = null;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[7] = value9;
      const global_Set2 = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[8] = value11;
      const value12 = {};
      scope[15] = value12;
      return void 0;
    }, env);
  }

  // F10765 · notify
  function make10765(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[8];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F10766 · load
  function make10766(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F10767 · _load
  function make10767(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22777(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F10768 · dropClearedDevices
  function make10768(env) {
    return H.capture(function dropClearedDevices(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r0 = arg1;
              r4 = void 0;
              r6 = void 0;
              r5 = void 0;
              r1 = r7[7];
              r2 = r1.size;
              r1 = 0;
              if (r2 === r1) { block = 176; continue; }
              r1 = {};
              r2 = globalThis;
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r8 = Reflect.apply(r2, r3, [r0]);
              r2 = r8;
              r3 = H.begin(r2);
            case 56:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r8 = r3;
              if (r8 === r4) { block = 174; continue; }
              handler = 167;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r4;
              r10 = void 0;
              if (r9) { block = 98; continue; }
              r10 = r12;
            case 98:
              handler = 167;
              r6 = r10;
              r10 = void 0;
              if (r9) { block = 131; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r4;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 131; continue; }
              r10 = r12;
              r9 = r11;
            case 131:
              handler = 167;
              r5 = r10;
              if (r9) { block = 140; continue; }
              H.close(r8, false);
            case 140:
              handler = 167;
              r9 = r7[13];
              r8 = r6;
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 165; continue; }
              r9 = r6;
              r8 = r5;
              r1[r9] = r8;
            case 165:
              handler = 167;
              block = 56; continue;
            case 167:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 174:
              handler = -1;
              return r1;
            case 176:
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

  // F10769 · matchesClearedDevice
  function make10769(env) {
    return H.capture(function matchesClearedDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = env;
              r0 = r0[7];
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 18:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r4 = r1;
              if (r4 === r0) { block = 64; continue; }
              handler = 57;
              r4 = r3.startsWith;
              r4 = Reflect.apply(r4, r3, [r5]);
              if (r4) { block = 47; continue; }
              block = 18; continue;
            case 47:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 57:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 64:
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

  // F10770 · ensureSessionTagsLoaded
  function make10770(env) {
    return H.capture(function ensureSessionTagsLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = r3[5];
      if (!(r1)) {
        r1 = r3[6];
        if (!(r1)) {
          r2 = r3[10];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.finally;
          r2 = make22778(r3);
          r2 = Reflect.apply(r4, r5, [r2]);
          r3[6] = r2;
          r1 = r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F10771 · getSessionTags
  function make10771(env) {
    return H.capture(function getSessionTags() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[5];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[15];
      }
      return r1;
    }, env);
  }

  // F10772 · subscribeSessionTags
  function make10772(env) {
    return H.capture(function subscribeSessionTags(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[8];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22779(scope);
    }, env);
  }

  // F10773 · persist
  function make10773(env) {
    return H.capture(function persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F10774 · _persist
  function make10774(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22780(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F10775 · setSessionTags
  function make10775(env) {
    return H.capture(function setSessionTags(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg1;
              r5 = arg2;
              r2 = void 0;
              r6 = void 0;
              if (typeof r5 === "string") { block = 67; continue; }
              r3 = r1[0];
              r0 = r1[1];
              r0 = r0[3];
              r0 = Reflect.apply(r3, r2, [r0]);
              r3 = r0.parseTags;
              r7 = r5.join;
              r0 = ",";
              r0 = Reflect.apply(r7, r5, [r0]);
              r0 = Reflect.apply(r3, r2, [r0]);
              block = 95; continue;
            case 67:
              handler = -1;
              r7 = r1[0];
              r3 = r1[1];
              r3 = r3[3];
              r3 = Reflect.apply(r7, r2, [r3]);
              r3 = r3.parseTags;
              r0 = Reflect.apply(r3, r2, [r5]);
            case 95:
              handler = -1;
              r7 = r1[7];
              r3 = r7;
              r5 = H.begin(r3);
            case 105:
              handler = -1;
              r7 = r3;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r7 = r5;
              if (r7 === r2) { block = 161; continue; }
              handler = 154;
              r6 = r8;
              r7 = r4.startsWith;
              r7 = Reflect.apply(r7, r4, [r8]);
              if (!r7) { block = 152; continue; }
              r9 = r1[7];
              r8 = r9.delete;
              r7 = r6;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 152:
              handler = 154;
              block = 105; continue;
            case 154:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 161:
              handler = -1;
              r5 = r1[5];
              r3 = null;
              if (!(r5 == r3)) { block = 173; continue; }
              r5 = {};
            case 173:
              handler = -1;
              r3 = {};
              r11 = r3;
              r10 = r5;
              r5 = H.spread(r11, r10);
              r6 = r0.length;
              r5 = 0;
              if (r6 === r5) { block = 202; continue; }
              r3[r4] = r0;
              block = 207; continue;
            case 202:
              handler = -1;
              r4 = delete r3[r4];
            case 207:
              handler = -1;
              r1[5] = r3;
              r3 = r1[9];
              r3 = Reflect.apply(r3, r2, []);
              r1 = r1[16];
              r1 = Reflect.apply(r1, r2, []);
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

  // F10776 · addSessionTags
  function make10776(env) {
    return H.capture(function addSessionTags(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r4 = arg2;
              if (typeof r4 === "string") { block = 62; continue; }
              r2 = r1[0];
              r0 = r1[1];
              r0 = r0[3];
              r3 = void 0;
              r0 = Reflect.apply(r2, r3, [r0]);
              r2 = r0.parseTags;
              r5 = r4.join;
              r0 = ",";
              r0 = Reflect.apply(r5, r4, [r0]);
              r0 = Reflect.apply(r2, r3, [r0]);
              block = 92; continue;
            case 62:
              handler = -1;
              r5 = r1[0];
              r2 = r1[1];
              r2 = r2[3];
              r3 = void 0;
              r2 = Reflect.apply(r5, r3, [r2]);
              r2 = r2.parseTags;
              r0 = Reflect.apply(r2, r3, [r4]);
            case 92:
              handler = -1;
              r8 = H.scope(env);
              r8[0] = r0;
              r0 = r0.length;
              r5 = 0;
              if (r0 === r5) { block = 241; continue; }
              r0 = r1[5];
              r2 = null;
              if (!(r0 == r2)) { block = 127; continue; }
              r0 = r1[15];
            case 127:
              handler = -1;
              r2 = arg1;
              r3 = {};
              r12 = r3;
              r11 = r0;
              r0 = H.spread(r12, r11);
              r8[1] = r3;
              r0 = [];
              r8[2] = r0;
              r7 = make22781(r8);
              r4 = r2;
              r6 = H.begin(r4);
              r2 = void 0;
            case 167:
              handler = -1;
              r9 = r4;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r2) { block = 204; continue; }
              handler = 197;
              r8[3] = r9;
              r9 = Reflect.apply(r7, r2, []);
              if (r9 === r5) { block = 195; continue; }
              block = 167; continue;
            case 195:
              handler = 197;
              block = 167; continue;
            case 197:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 204:
              handler = -1;
              r4 = r0.length;
              if (r4 === r5) { block = 235; continue; }
              r1[5] = r3;
              r3 = r1[9];
              r3 = Reflect.apply(r3, r2, []);
              r1 = r1[16];
              r1 = Reflect.apply(r1, r2, []);
              return r0;
            case 235:
              handler = -1;
              r0 = [];
              return r0;
            case 241:
              handler = -1;
              r0 = [];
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

  // F10777 · clearSessionTagsForDevice
  function make10777(env) {
    return H.capture(function clearSessionTagsForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F10778 · _clearSessionTagsForDevice
  function make10778(env) {
    return H.capture(function _clearSessionTagsForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22782(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F10779 · allTags
  function make10779(env) {
    return H.capture(function allTags(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r15 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r2 = H.globalValue("Object");
              r1 = r2.values;
              r0 = arg1;
              r0 = Reflect.apply(r1, r2, [r0]);
              r6 = r0;
              r4 = H.begin(r6);
              r5 = 1;
              r1 = null;
              r0 = void 0;
            case 55:
              handler = -1;
              r7 = r6;
              step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
              r7 = r4;
              if (r7 === r0) { block = 138; continue; }
              handler = 131;
              r7 = r9;
              r8 = H.begin(r7);
            case 75:
              handler = 131;
              r9 = r7;
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r9 = r8;
              if (r9 === r0) { block = 129; continue; }
              handler = 122;
              r10 = r3.set;
              r9 = r3.get;
              r9 = Reflect.apply(r9, r3, [r11]);
              if (!(r9 == r1)) { block = 110; continue; }
              r9 = 0;
            case 110:
              handler = 122;
              r9 = r9 + r5;
              r9 = Reflect.apply(r10, r3, [r11, r9]);
              block = 75; continue;
            case 122:
              handler = 131;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 129:
              handler = 131;
              block = 55; continue;
            case 131:
              handler = -1;
              r1 = caught;
              H.close(r4, true);
              throw r1;
            case 138:
              handler = -1;
              r1 = r3.entries;
              r13 = Reflect.apply(r1, r3, []);
              r3 = [];
              r14 = r3;
              r12 = 0;
              r1 = H.append(r14, r13, r12);
              r2 = r3.sort;
              r1 = make22783(r0);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r2.map;
              r0 = make22784(r0);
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

  // F22777
  function make22777(env) {
    return H.capture(function fn22777() {
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31785(scope));
    }, env);
  }

  // F22778
  function make22778(env) {
    return H.capture(function fn22778() {
      env[6] = null;
      return void 0;
    }, env);
  }

  // F22779
  function make22779(env) {
    return H.capture(function fn22779() {
      const get_p = env.p;
      const value = get_p[8];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22780
  function make22780(env) {
    return H.capture(function fn22780() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31786(scope));
    }, env);
  }

  // F22781 · _loop
  function make22781(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r1 = void 0;
              r11 = void 0;
              r5 = void 0;
              r0 = r6[3];
              r7 = r0;
              if (r0) { block = 23; continue; }
              r0 = 0;
              return r0;
            case 23:
              handler = -1;
              r3 = r6[2];
              r2 = r3.includes;
              r0 = r7;
              r0 = Reflect.apply(r2, r3, [r0]);
              if (r0) { block = 342; continue; }
              r2 = r6[1];
              r0 = r7;
              r8 = r2[r0];
              r0 = null;
              if (!(r8 == r0)) { block = 67; continue; }
              r8 = [];
            case 67:
              handler = -1;
              r2 = H.scope(null);
              r2[0] = r8;
              r3 = [];
              r0 = 0;
              r17 = r3;
              r16 = r8;
              r15 = 0;
              r4 = H.append(r17, r16, r15);
              r4 = r6[0];
              r9 = r4;
              r10 = H.begin(r9);
              r4 = env.p;
            case 108:
              handler = -1;
              r12 = r9;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r13 = r10;
              if (r13 === r1) { block = 203; continue; }
              handler = 196;
              r11 = r12;
              r13 = r3.length;
              r14 = r4[0];
              r12 = r4[1];
              r12 = r12[3];
              r12 = Reflect.apply(r14, r1, [r12]);
              r12 = r12.MAX_TAGS_PER_SESSION;
              if (r13 >= r12) { block = 188; continue; }
              r13 = r3.includes;
              r12 = r11;
              r12 = Reflect.apply(r13, r3, [r12]);
              if (r12) { block = 186; continue; }
              r13 = r3.push;
              r12 = r11;
              r12 = Reflect.apply(r13, r3, [r12]);
            case 186:
              handler = 196;
              block = 108; continue;
            case 188:
              handler = -1;
              r9 = r10;
              H.close(r9, false);
              block = 203; continue;
            case 196:
              handler = -1;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 203:
              handler = -1;
              r9 = r3.length;
              r8 = r8.length;
              if (!(r9 === r8)) { block = 236; continue; }
              r8 = r3.every;
              r2 = make31787(r2);
              r2 = Reflect.apply(r8, r3, [r2]);
              if (r2) { block = 340; continue; }
            case 236:
              handler = -1;
              r2 = r6[1];
              r8 = r6[3];
              r7 = r8;
              r2[r8] = r3;
              r3 = r6[2];
              r2 = r3.push;
              r2 = Reflect.apply(r2, r3, [r8]);
              r8 = r4[7];
              r2 = r8;
              r3 = H.begin(r2);
            case 275:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r8 = r3;
              if (r8 === r1) { block = 338; continue; }
              handler = 331;
              r5 = r10;
              r9 = r6[3];
              r7 = r9;
              r8 = r9.startsWith;
              r8 = Reflect.apply(r8, r9, [r10]);
              if (!r8) { block = 329; continue; }
              r10 = r4[7];
              r9 = r10.delete;
              r8 = r5;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 329:
              handler = 331;
              block = 275; continue;
            case 331:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 338:
              handler = -1;
              return r1;
            case 340:
              handler = -1;
              return r0;
            case 342:
              handler = -1;
              r0 = 0;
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

  // F22782
  function make22782(env) {
    return H.capture(function fn22782(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[5] = 0;
      scope[8] = 0;
      return H.generator(make31788(scope));
    }, env);
  }

  // F22783
  function make22783(env) {
    return H.capture(function fn22783(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = arg2;
      r3 = r1[1];
      r0 = r2[1];
      r0 = r3 - r0;
      if (!(r0)) {
        r3 = r2[0];
        r2 = r3.localeCompare;
        r1 = r1[0];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F22784
  function make22784(env) {
    return H.capture(function fn22784(arg1) {
      var r0, r1, r2, r3, r4, step;
      r1 = arg1;
      r2 = H.begin(r1);
      step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
      r4 = r2;
      r1 = void 0;
      r0 = r4 === r1;
      if (!(r0)) {
        r1 = r3;
      }
      if (!(r0)) {
        H.close(r2, false);
      }
      return r1;
    }, env);
  }

  // F31785 · ?anon_0_
  function make31785(env) {
    return H.capture(function fn31785() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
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
              if (r0 === r4) { block = 1023; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = 4;
              r9 = globalThis;
              if (r14 === r7) { block = 989; continue; }
            case 54:
              handler = 941;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r13 === r14) { block = 802; continue; }
              if (r5 === r14) { block = 635; continue; }
              if (r4 === r14) { block = 146; continue; }
              if (r7 === r14) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (!(r3 === r4)) { block = 744; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 117:
              handler = 941;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 126:
              handler = 941;
              r14 = r1[6];
              r6 = r14;
              r1[7] = r5;
              r15 = r1[0];
              H.close(r15, true);
              throw r14;
            case 146:
              handler = 941;
              if (r3 === r5) { block = 626; continue; }
              if (r3 === r4) { block = 603; continue; }
              r14 = r1[4];
              r14[1] = r0;
              r16 = r14[1];
              r15 = null;
              if (!r16) { block = 197; continue; }
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r14 = r14[1];
              r15 = Reflect.apply(r16, r17, [r14]);
            case 197:
              handler = 941;
              r14 = r1[4];
              r14[2] = r15;
              r15 = r14[2];
              if (!r15) { block = 597; continue; }
              r15 = r14[2];
              if (!(typeof r15 === "object")) { block = 597; continue; }
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 597; continue; }
              r14 = r1[4];
              r16 = H.globalValue("Object");
              r15 = r16.entries;
              r14 = r14[2];
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[1] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[1] = r15;
              r1[0] = r14;
            case 295:
              handler = 941;
              r15 = r1[1];
              r14 = r1[0];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[0] = r14;
              if (r14 === r11) { block = 597; continue; }
              r1[7] = r4;
              r1[2] = r15;
              r14 = r15;
              r16 = H.begin(r14);
              r1[2] = r14;
              r1[3] = r11;
              r15 = r16;
              step = H.next(r15); if (step) { r14 = step.value; } else { r15 = r14 = void 0; };
              r18 = r15;
              r15 = r18 === r11;
              if (r15) { block = 361; continue; }
              r1[3] = r14;
            case 361:
              handler = 941;
              r16 = r1[4];
              r14 = r1[3];
              r16[3] = r14;
              r1[3] = r11;
              r14 = r18;
              if (r15) { block = 417; continue; }
              r17 = r1[2];
              r16 = r18;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16 === r11;
              r15 = r17;
              r14 = r16;
              if (r17) { block = 417; continue; }
              r1[3] = r18;
              r15 = r17;
              r14 = r16;
            case 417:
              handler = 941;
              r17 = r1[4];
              r16 = r1[3];
              r17[4] = r16;
              if (r15) { block = 435; continue; }
              H.close(r14, false);
            case 435:
              handler = 941;
              r14 = r1[4];
              r16 = H.globalValue("Array");
              r15 = r16.isArray;
              r14 = r14[4];
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 471; continue; }
              r1[7] = r5;
              block = 295; continue;
            case 471:
              handler = 941;
              r14 = r1[4];
              r17 = r14[4];
              r16 = r17.map;
              r15 = r14.p;
              r15 = make36556(r15);
              r17 = Reflect.apply(r16, r17, [r15]);
              r16 = r17.filter;
              r15 = H.globalValue("Boolean");
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[5] = r15;
              r14 = r14[5];
              r14 = r14.length;
              if (!(r14 > r13)) { block = 588; continue; }
              r14 = r1[4];
              r16 = r14[0];
              r15 = r14[3];
              r18 = H.globalValue("Array");
              r17 = r18.from;
              r20 = H.globalValue("Set");
              r21 = r14[5];
              r19 = void 0;
              r22 = r19;
              r14 = Reflect.construct(r20, [r21]);
              r14 = H.isObject(r14) ? r14 : r19;
              r14 = Reflect.apply(r17, r18, [r14]);
              r16[r15] = r14;
            case 588:
              handler = 941;
              r1[7] = r5;
              block = 295; continue;
            case 597:
              handler = 941;
              r1[7] = r13;
              block = 649; continue;
            case 603:
              handler = 941;
              r1[7] = r13;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 626:
              handler = 941;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 635:
              handler = 941;
              r15 = r1[4];
              r1[7] = r13;
              r14 = {};
              r15[0] = r14;
            case 649:
              handler = 941;
              r14 = r1[4];
              r15 = r1[5];
              r17 = r15[12];
              r16 = r14[0];
              r16 = Reflect.apply(r17, r11, [r16]);
              r14[6] = r16;
              r16 = r14[6];
              r15[5] = r16;
              r15 = r15[9];
              r15 = Reflect.apply(r15, r11, []);
              r17 = H.globalValue("Object");
              r16 = r17.keys;
              r15 = r14[6];
              r15 = Reflect.apply(r16, r17, [r15]);
              r15 = r15.length;
              r17 = H.globalValue("Object");
              r16 = r17.keys;
              r14 = r14[0];
              r14 = Reflect.apply(r16, r17, [r14]);
              r14 = r14.length;
              if (!(r15 === r14)) { block = 763; continue; }
            case 744:
              handler = 941;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 763:
              handler = 941;
              r14 = r1[5];
              r14 = r14[16];
              r15 = Reflect.apply(r14, r11, []);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 802:
              handler = 941;
              if (r3 === r5) { block = 932; continue; }
              if (r3 === r4) { block = 913; continue; }
              r1[5] = r12;
              r15 = H.scope(r12);
              r1[4] = r15;
              r15[1] = r11;
              r15[2] = r11;
              r15[3] = r11;
              r15[4] = r11;
              r15[5] = r11;
              r15[6] = r11;
              r14 = {};
              r15[0] = r14;
              r1[7] = r5;
              r14 = r12[3];
              r16 = r14.default;
              r15 = r16.getItem;
              r14 = r12[4];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 913:
              handler = 941;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 932:
              handler = 941;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 941:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[6] = r14;
              r14 = r1[7];
              if (r13 === r14) { block = 980; continue; }
              if (r5 === r14) { block = 971; continue; }
              r1[8] = r7;
              block = 54; continue;
            case 971:
              handler = -1;
              r1[8] = r5;
              block = 54; continue;
            case 980:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 989:
              handler = -1;
              if (r3 === r5) { block = 1021; continue; }
              if (r3 === r4) { block = 1009; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1009:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1021:
              handler = -1;
              throw r0;
            case 1023:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31786 · ?anon_0_
  function make31786(env) {
    return H.capture(function fn31786() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 331; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = globalThis;
              r8 = null;
              if (r6 === r7) { block = 297; continue; }
            case 51:
              handler = 269;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 269;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 269;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 269;
              r1[3] = r11;
            case 120:
              handler = 269;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 269;
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r1[3] = r5;
              r6 = r10[3];
              r14 = r6.default;
              r13 = r14.setItem;
              r12 = r10[4];
              r16 = H.globalValue("JSON");
              r15 = r16.stringify;
              r6 = r10[5];
              r1[0] = r6;
              if (!(r6 == r8)) { block = 199; continue; }
              r6 = {};
              r1[0] = r6;
            case 199:
              handler = 269;
              r6 = r1[0];
              r6 = Reflect.apply(r15, r16, [r6]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 241:
              handler = 269;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 260:
              handler = 269;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 269:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 288; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 288:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 297:
              handler = -1;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 317; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 317:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 329:
              handler = -1;
              throw r0;
            case 331:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31787
  function make31787(env) {
    return H.capture(function fn31787(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F31788 · ?anon_0_
  function make31788(env) {
    return H.capture(function fn31788(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 718; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r15 = 0;
              r14 = void 0;
              r5 = 1;
              r13 = globalThis;
              r10 = env.p;
              r9 = ":";
              r8 = "";
              if (r16 === r7) { block = 684; continue; }
            case 59:
              handler = 649;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[6];
              if (r15 === r16) { block = 215; continue; }
              if (r5 === r16) { block = 160; continue; }
              if (r4 === r16) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (r3 === r4) { block = 112; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 112:
              handler = 649;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 131:
              handler = 649;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 140:
              handler = 649;
              r16 = r1[7];
              r6 = r16;
              r1[8] = r15;
              r17 = r1[1];
              H.close(r17, true);
              throw r16;
            case 160:
              handler = 649;
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 187; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 187:
              handler = 649;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 206:
              handler = 649;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 215:
              handler = 649;
              if (r3 === r5) { block = 640; continue; }
              if (r3 === r4) { block = 621; continue; }
              r17 = r1[0];
              if (!r17) { block = 248; continue; }
              r16 = r17.trim;
              r16 = Reflect.apply(r16, r17, []);
              if (r16) { block = 267; continue; }
            case 248:
              handler = 649;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 267:
              handler = 649;
              r16 = H.globalValue("HermesInternal");
              r16 = r16.concat;
              r19 = Reflect.apply(r16, r8, [r17, r9]);
              r17 = r10[7];
              r16 = r17.add;
              r16 = Reflect.apply(r16, r17, [r19]);
              r16 = r10[5];
              if (r16) { block = 340; continue; }
              r16 = r10[14];
              r17 = Reflect.apply(r16, r14, []);
              r1[6] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 340:
              handler = 649;
              r16 = {};
              r20 = H.globalValue("Object");
              r18 = r20.entries;
              r17 = r10[5];
              r17 = Reflect.apply(r18, r20, [r17]);
              r1[2] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[2] = r18;
              r1[1] = r17;
              r18 = false;
            case 382:
              handler = 649;
              r20 = r1[2];
              r17 = r1[1];
              step = H.next(r17); if (step) { r21 = step.value; } else { r17 = r21 = void 0; };
              r20 = r17;
              r1[1] = r20;
              r17 = r18;
              if (r20 === r14) { block = 552; continue; }
              r1[8] = r5;
              r1[3] = r21;
              r20 = r21;
              r22 = H.begin(r20);
              r1[3] = r20;
              r1[4] = r14;
              r21 = r22;
              step = H.next(r21); if (step) { r20 = step.value; } else { r21 = r20 = void 0; };
              r25 = r21;
              r23 = r25 === r14;
              if (r23) { block = 454; continue; }
              r1[4] = r20;
            case 454:
              handler = 649;
              r21 = r1[4];
              r1[4] = r14;
              r22 = r25;
              if (r23) { block = 502; continue; }
              r24 = r1[3];
              r20 = r25;
              step = H.next(r20); if (step) { r25 = step.value; } else { r20 = r25 = void 0; };
              r24 = r20 === r14;
              r23 = r24;
              r22 = r20;
              if (r24) { block = 502; continue; }
              r1[4] = r25;
              r23 = r24;
              r22 = r20;
            case 502:
              handler = 649;
              r20 = r1[4];
              if (r23) { block = 512; continue; }
              H.close(r22, false);
            case 512:
              handler = 649;
              r22 = r21.startsWith;
              r22 = Reflect.apply(r22, r21, [r19]);
              if (r22) { block = 541; continue; }
              r16[r21] = r20;
              r1[8] = r15;
              r18 = r17;
              block = 382; continue;
            case 541:
              handler = 649;
              r1[8] = r15;
              r18 = true;
              block = 382; continue;
            case 552:
              handler = 649;
              if (r17) { block = 574; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 574:
              handler = 649;
              r10[5] = r16;
              r16 = r10[9];
              r16 = Reflect.apply(r16, r14, []);
              r16 = r10[16];
              r17 = Reflect.apply(r16, r14, []);
              r1[6] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 621:
              handler = 649;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 640:
              handler = 649;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 649:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[7] = r16;
              r16 = r1[8];
              if (r15 === r16) { block = 675; continue; }
              r1[6] = r4;
              block = 59; continue;
            case 675:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 684:
              handler = -1;
              if (r3 === r5) { block = 716; continue; }
              if (r3 === r4) { block = 704; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 704:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 716:
              handler = -1;
              throw r0;
            case 718:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36556
  function make36556(env) {
    return H.capture(function fn36556(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_normalizeTag = value4.normalizeTag;
      const global_String = H.globalValue("String");
      const value5 = global_String(arg1);
      return get_normalizeTag(value5);
    }, env);
  }

  return make1495(void 0);
};
