// Metro 251 · getAndroidResourceFolderName
module.exports = function(H) {
  // F252
  function make252(env) {
    return H.capture(function module251(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      const value = {"0.75": "ldpi", "1": "mdpi", "1.5": "hdpi", "2": "xhdpi", "3": "xxhdpi", "4": "xxxhdpi"};
      scope[0] = value;
      scope[1] = 160;
      const global_Set = H.globalValue("Set");
      const value2 = ["gif", "heic", "heif", "jpeg", "jpg", "ktx", "png", "webp", "xml"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      const value5 = {drawableFileTypes: null, getAndroidResourceFolderName: null, getAndroidResourceIdentifier: null};
      value5.drawableFileTypes = value4;
      value5.getAndroidResourceFolderName = make4646(scope);
      value5.getAndroidResourceIdentifier = make4647(void 0);
      moduleRecord.exports = value5;
      return void 0;
    }, env);
  }

  // F4646 · getAndroidResourceFolderName
  function make4646(env) {
    return H.capture(function getAndroidResourceFolderName(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r4 = r6[2];
            r3 = r4.has;
            r2 = arg1;
            r2 = r2.type;
            r2 = Reflect.apply(r3, r4, [r2]);
            if (r2) { block = 34; continue; }
            r2 = "raw";
            return r2;
          case 34:
            r5 = arg2;
            r2 = r5.toString;
            r2 = Reflect.apply(r2, r5, []);
            r4 = r6[0];
            r1 = r2 in r4;
            if (r1) { block = 162; continue; }
            r2 = globalThis;
            r7 = H.globalValue("Number");
            r3 = r7.isFinite;
            r3 = Reflect.apply(r3, r7, [r5]);
            if (!r3) { block = 84; continue; }
            r0 = 0;
            if (r5 > r0) { block = 126; continue; }
          case 84:
            r8 = H.globalValue("Error");
            r3 = r5.toString;
            r7 = Reflect.apply(r3, r5, []);
            r3 = "no such scale ";
            r9 = r3 + r7;
            r7 = void 0;
            r10 = r7;
            r3 = Reflect.construct(r8, [r9]);
            r3 = H.isObject(r3) ? r3 : r7;
            throw r3;
          case 126:
            r3 = H.globalValue("Math");
            r2 = r3.round;
            r0 = r6[1];
            r0 = r5 * r0;
            r3 = Reflect.apply(r2, r3, [r0]);
            r2 = "dpi";
            r3 = r3 + r2;
            block = 175; continue;
          case 162:
            r2 = r5.toString;
            r2 = Reflect.apply(r2, r5, []);
            r3 = r4[r2];
          case 175:
            r2 = "drawable-";
            r2 = r2 + r3;
            return r2;
        }
      }
    }, env);
  }

  // F4647 · getAndroidResourceIdentifier
  function make4647(env) {
    return H.capture(function getAndroidResourceIdentifier(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r5 = r1.httpServerLocation;
      r2 = r5.startsWith;
      r3 = "/";
      r4 = Reflect.apply(r2, r5, [r3]);
      r2 = r5;
      if (r4) {
        r4 = r5.slice;
        r0 = 1;
        r2 = Reflect.apply(r4, r5, [r0]);
      }
      r2 = r2 + r3;
      r1 = r1.name;
      r2 = r2 + r1;
      r1 = r2.toLowerCase;
      r4 = Reflect.apply(r1, r2, []);
      r3 = r4.replace;
      r2 = "_";
      r1 = new RegExp("\\/", "g");
      r3 = Reflect.apply(r3, r4, [r1, r2]);
      r2 = r3.replace;
      r4 = "";
      r1 = new RegExp("([^a-z0-9_])", "g");
      r3 = Reflect.apply(r2, r3, [r1, r4]);
      r2 = r3.replace;
      r1 = new RegExp("^(?:assets|assetsunstable_path)_", "");
      r1 = Reflect.apply(r2, r3, [r1, r4]);
      return r1;
    }, env);
  }

  return make252(void 0);
};
