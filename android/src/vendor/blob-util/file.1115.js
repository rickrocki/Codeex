// Metro 1115 · file
module.exports = function(H) {
  // F1116
  function make1116(env) {
    return H.capture(function module1115(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = {file: null, chooser: null, optionsMenu: null, pick: null};
      value3.file = make8264(scope);
      value3.chooser = make8265(scope);
      value3.optionsMenu = make8266(scope);
      value3.pick = make8267(scope);
      exports.default = value3;
      return void 0;
    }, env);
  }

  // F8264 · file
  function make8264(env) {
    return H.capture(function file(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = {};
      }
      r3 = env;
      r6 = arg1;
      r1 = null;
      r4 = null;
      if (!(typeof r6 === "string")) {
        r7 = r3[0];
        r5 = r3[1];
        r5 = r5[1];
        r5 = Reflect.apply(r7, r0, [r5]);
        r8 = r5.addCode;
        r5 = globalThis;
        r7 = H.globalValue("TypeError");
        r9 = void 0;
        r12 = "Missing argument \"path\" ";
        r13 = r9;
        r5 = Reflect.construct(r7, [r12]);
        r7 = "EINVAL";
        r5 = H.isObject(r5) ? r5 : r9;
        r4 = Reflect.apply(r8, r0, [r7, r5]);
      }
      if (!(r4)) {
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[2];
        r3 = Reflect.apply(r5, r0, [r3]);
        r3 = r3.requireNativeModule;
        r5 = Reflect.apply(r3, r0, []);
        r3 = r5.actionViewIntent;
        r2 = r2.mime;
        if (!(r2)) {
          r2 = "";
        }
        r5 = Reflect.apply(r3, r5, [r6, r2, r1]);
        r3 = r5.then;
        r2 = make21319(r0);
        r2 = Reflect.apply(r3, r5, [r2]);
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r2;
    }, env);
  }

  // F8265 · chooser
  function make8265(env) {
    return H.capture(function chooser(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arguments[1];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r1 = {};
      }
      r2 = env;
      r6 = arg1;
      r3 = null;
      if (!(typeof r6 === "string")) {
        r5 = r2[0];
        r4 = r2[1];
        r4 = r4[1];
        r4 = Reflect.apply(r5, r0, [r4]);
        r7 = r4.addCode;
        r4 = globalThis;
        r5 = H.globalValue("TypeError");
        r8 = void 0;
        r11 = "Missing argument \"path\" ";
        r12 = r8;
        r4 = Reflect.construct(r5, [r11]);
        r5 = "EINVAL";
        r4 = H.isObject(r4) ? r4 : r8;
        r3 = Reflect.apply(r7, r0, [r5, r4]);
      }
      if (!(r3)) {
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[2];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.requireNativeModule;
        r5 = Reflect.apply(r2, r0, []);
        r4 = r5.actionViewIntent;
        r2 = r1.mime;
        if (!(r2)) {
          r2 = "";
        }
        r1 = r1.title;
        if (!(r1)) {
          r1 = "Open with";
        }
        r4 = Reflect.apply(r4, r5, [r6, r2, r1]);
        r2 = r4.then;
        r1 = make21320(r0);
        r1 = Reflect.apply(r2, r4, [r1]);
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.reject;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8266 · optionsMenu
  function make8266(env) {
    return H.capture(function optionsMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r1 = arg1;
      r3 = null;
      if (!(typeof r1 === "string")) {
        r2 = r4[0];
        r1 = r4[1];
        r1 = r1[1];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r5 = r1.addCode;
        r1 = globalThis;
        r2 = H.globalValue("TypeError");
        r6 = void 0;
        r8 = "Missing argument \"path\" ";
        r9 = r6;
        r1 = Reflect.construct(r2, [r8]);
        r2 = "EINVAL";
        r1 = H.isObject(r1) ? r1 : r6;
        r3 = Reflect.apply(r5, r0, [r2, r1]);
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.reject;
      if (!(r3)) {
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[3];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r6 = r4.notSupported;
        r5 = "ReactNativeBlobUtil.open.optionsMenu";
        r4 = "ios";
        r4 = Reflect.apply(r6, r0, [r4, r5]);
        r4 = Reflect.apply(r1, r2, [r4]);
        return r4;
      }
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8267 · pick
  function make8267(env) {
    return H.capture(function pick() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[0];
            r1 = void 0;
            if (!(r6 === r1)) { block = 15; continue; }
            r6 = "*/*";
          case 15:
            r4 = H.scope(null);
            r4[0] = r1;
            r2 = null;
            if (r6 === r2) { block = 63; continue; }
            if (!(typeof r6 === "object")) { block = 63; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r3 = r5.isArray;
            r3 = Reflect.apply(r3, r5, [r6]);
            r5 = r6;
            if (!r3) { block = 76; continue; }
          case 63:
            r3 = {mime: null};
            r3.mime = r6;
            r5 = r3;
          case 76:
            r3 = r5.mime;
            if (r3 === r1) { block = 118; continue; }
            r3 = r5.mime;
            if (r3 === r2) { block = 118; continue; }
            r6 = r5.mime;
            r3 = "";
            if (r6 === r3) { block = 118; continue; }
            r7 = r5.mime;
            block = 128; continue;
          case 118:
            r7 = ["*/*"];
          case 128:
            r3 = globalThis;
            r8 = H.globalValue("Array");
            r6 = r8.isArray;
            r6 = Reflect.apply(r6, r8, [r7]);
            r8 = r7;
            r7 = r8;
            if (r6) { block = 166; continue; }
            r6 = [];
            r6[0] = r8;
            r7 = r6;
          case 166:
            r6 = env;
            r8 = r7.length;
            r0 = 0;
            if (r8 === r0) { block = 288; continue; }
            r9 = r7.some;
            r8 = make21321(r1);
            r8 = Reflect.apply(r9, r7, [r8]);
            if (r8) { block = 288; continue; }
            r8 = H.globalValue("Boolean");
            r5 = r5.multiple;
            r5 = Reflect.apply(r8, r1, [r5]);
            r4[0] = r5;
            r8 = {mime: null, multiple: null};
            r8.mime = r7;
            r8.multiple = r5;
            r7 = r6[0];
            r5 = r6[1];
            r5 = r5[2];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.requireNativeModule;
            r7 = Reflect.apply(r5, r1, []);
            r5 = r7.pickFiles;
            r7 = Reflect.apply(r5, r7, [r8]);
            r5 = r7.then;
            r4 = make21322(r4);
            r4 = Reflect.apply(r5, r7, [r4]);
            return r4;
          case 288:
            r5 = H.globalValue("Promise");
            r4 = r5.reject;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[1];
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.addCode;
            r6 = H.globalValue("TypeError");
            r8 = void 0;
            r11 = "\"mime\" must be a MIME type such as \"image/*\", or a list of them";
            r12 = r8;
            r3 = Reflect.construct(r6, [r11]);
            r6 = "EINVAL";
            r3 = H.isObject(r3) ? r3 : r8;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F21319
  function make21319(env) {
    return H.capture(function fn21319() {
      return void 0;
    }, env);
  }

  // F21320
  function make21320(env) {
    return H.capture(function fn21320() {
      return void 0;
    }, env);
  }

  // F21321
  function make21321(env) {
    return H.capture(function fn21321(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = !(typeof r4 === "string");
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^[^/\\s]+\\/[^/\\s]+$", "");
        r2 = r3.test;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F21322
  function make21322(env) {
    return H.capture(function fn21322(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = globalThis;
      r4 = H.globalValue("Array");
      r3 = r4.isArray;
      r3 = Reflect.apply(r3, r4, [r2]);
      if (!(r3)) {
        r2 = [];
      }
      r3 = env;
      r3 = r3[0];
      if (!(r3)) {
        r3 = r2.length;
        r0 = 0;
        r1 = r3 > r0;
        r3 = null;
        if (r1) {
          r3 = r2[0];
        }
        return r3;
      }
      return r2;
    }, env);
  }

  return make1116(void 0);
};
