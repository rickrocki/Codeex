// Metro 1788 · catalogText
module.exports = function(H) {
  // F1789
  function make1789(env) {
    return H.capture(function module1788(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make12412(void 0);
      scope[7] = make12413(void 0);
      scope[8] = make12414(void 0);
      scope[9] = make12415(scope);
      scope[10] = make12416(scope);
      scope[11] = make12417(scope);
      scope[12] = make12418(scope);
      scope[13] = make12419(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.catalogText = make12421(scope);
      exports.formatCount = make12422(void 0);
      exports.normalizeCatalogPage = make12420(scope);
      scope[2] = 4;
      scope[3] = 12;
      scope[4] = 600;
      const value2 = new RegExp("^\\d{4}-\\d{2}-\\d{2}$", "");
      scope[5] = value2;
      return void 0;
    }, env);
  }

  // F12412 · textOrNull
  function make12412(env) {
    return H.capture(function textOrNull(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[1];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = 400;
      }
      r3 = arg1;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
        r2 = null;
        if (r4) {
          r3 = r4.slice;
          r0 = 0;
          r2 = Reflect.apply(r3, r4, [r0, r5]);
        }
        return r2;
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F12413 · countOrZero
  function make12413(env) {
    return H.capture(function countOrZero(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = null;
      r3 = null;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r4 < r0;
          r3 = null;
          if (!(r2)) {
            r3 = r4;
          }
        }
      }
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      return r3;
    }, env);
  }

  // F12414 · httpsOrNull
  function make12414(env) {
    return H.capture(function httpsOrNull(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = 500;
      }
      if (!(!(r6 === r1))) {
        r6 = 400;
      }
      r4 = arg1;
      r3 = null;
      if (!(!(typeof r4 === "string"))) {
        r2 = r4.trim;
        r5 = Reflect.apply(r2, r4, []);
        r2 = null;
        if (r5) {
          r4 = r5.slice;
          r0 = 0;
          r2 = Reflect.apply(r4, r5, [r0, r6]);
        }
        r3 = r2;
      }
      r2 = null;
      if (r3) {
        r5 = new RegExp("^https:\\/\\/", "i");
        r4 = r5.test;
        r4 = Reflect.apply(r4, r5, [r3]);
        r2 = null;
        if (r4) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  // F12415 · httpsList
  function make12415(env) {
    return H.capture(function httpsList(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r7 = arg1;
              r4 = arg2;
              r3 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r1 = Reflect.apply(r0, r1, [r7]);
              r0 = [];
              if (r1) { block = 40; continue; }
              return r0;
            case 40:
              handler = -1;
              r1 = r7;
              r2 = H.begin(r1);
            case 46:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 114; continue; }
              handler = 107;
              r7 = r6[8];
              r7 = Reflect.apply(r7, r3, [r8]);
              r5 = r7;
              if (!r7) { block = 88; continue; }
              r8 = r0.push;
              r7 = r5;
              r7 = Reflect.apply(r8, r0, [r7]);
            case 88:
              handler = 107;
              r7 = r0.length;
              if (r7 >= r4) { block = 99; continue; }
              block = 46; continue;
            case 99:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 114; continue;
            case 107:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 114:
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

  // F12416 · localizedOrNull
  function make12416(env) {
    return H.capture(function localizedOrNull(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = env;
              r9 = arg1;
              r4 = void 0;
              r7 = void 0;
              r6 = void 0;
              r5 = void 0;
              if (!r9) { block = 239; continue; }
              if (!(typeof r9 === "object")) { block = 239; continue; }
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r9]);
              if (r1) { block = 239; continue; }
              r1 = {};
              r3 = H.globalValue("Object");
              r2 = r3.entries;
              r9 = Reflect.apply(r2, r3, [r9]);
              r2 = r9;
              r3 = H.begin(r2);
            case 76:
              handler = -1;
              r9 = r2;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r4) { block = 202; continue; }
              handler = 195;
              r12 = r10;
              r9 = H.begin(r12);
              r10 = r12;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r10 = r9;
              r10 = r10 === r4;
              r11 = void 0;
              if (r10) { block = 118; continue; }
              r11 = r13;
            case 118:
              handler = 195;
              r7 = r11;
              r11 = void 0;
              if (r10) { block = 151; continue; }
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r12 = r9;
              r12 = r12 === r4;
              r11 = void 0;
              r10 = r12;
              if (r12) { block = 151; continue; }
              r11 = r13;
              r10 = r12;
            case 151:
              handler = 195;
              r6 = r11;
              if (r10) { block = 160; continue; }
              H.close(r9, false);
            case 160:
              handler = 195;
              r11 = r8[6];
              r10 = r6;
              r9 = r8[4];
              r9 = Reflect.apply(r11, r4, [r10, r9]);
              r5 = r9;
              if (!r9) { block = 193; continue; }
              r10 = r7;
              r9 = r5;
              r1[r10] = r9;
            case 193:
              handler = 195;
              block = 76; continue;
            case 195:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 202:
              handler = -1;
              r2 = H.globalValue("Object");
              r0 = r2.keys;
              r0 = Reflect.apply(r0, r2, [r1]);
              r2 = r0.length;
              r0 = 0;
              r2 = r2 > r0;
              r0 = null;
              if (!r2) { block = 237; continue; }
              r0 = r1;
            case 237:
              handler = -1;
              return r0;
            case 239:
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

  // F12417 · stringList
  function make12417(env) {
    return H.capture(function stringList(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r6 = arg2;
              r5 = arguments[2];
              r4 = void 0;
              if (!(r5 === r4)) { block = 18; continue; }
              r5 = 64;
            case 18:
              handler = -1;
              r8 = arg1;
              r3 = void 0;
              r0 = globalThis;
              r1 = H.globalValue("Array");
              r0 = r1.isArray;
              r1 = Reflect.apply(r0, r1, [r8]);
              r0 = [];
              if (r1) { block = 50; continue; }
              return r0;
            case 50:
              handler = -1;
              r1 = r8;
              r2 = H.begin(r1);
            case 56:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 125; continue; }
              handler = 118;
              r8 = r7[6];
              r8 = Reflect.apply(r8, r4, [r9, r5]);
              r3 = r8;
              if (!r8) { block = 99; continue; }
              r9 = r0.push;
              r8 = r3;
              r8 = Reflect.apply(r9, r0, [r8]);
            case 99:
              handler = 118;
              r8 = r0.length;
              if (r8 >= r6) { block = 110; continue; }
              block = 56; continue;
            case 110:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 125; continue;
            case 118:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 125:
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

  // F12418 · normalizeCategory
  function make12418(env) {
    return H.capture(function normalizeCategory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r6 = r5.id;
          r2 = null;
          r7 = null;
          if (!(!(typeof r6 === "string"))) {
            r4 = r6.trim;
            r8 = Reflect.apply(r4, r6, []);
            r4 = null;
            if (r8) {
              r6 = r8.slice;
              r1 = 64;
              r0 = 0;
              r4 = Reflect.apply(r6, r8, [r0, r1]);
            }
            r7 = r4;
          }
          if (!(r7)) {
            return r2;
          }
          r6 = env;
          r4 = {id: null, title: null, count: null};
          r4.id = r7;
          r7 = r6[10];
          r6 = r5.title;
          r3 = void 0;
          r6 = Reflect.apply(r7, r3, [r6]);
          if (!(!(r6 == r2))) {
            r6 = {};
          }
          r4.title = r6;
          r6 = r5.count;
          r5 = null;
          if (!(!(typeof r6 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isSafeInteger;
            r7 = Reflect.apply(r7, r8, [r6]);
            r5 = null;
            if (r7) {
              r0 = 0;
              r3 = r6 < r0;
              r5 = null;
              if (!(r3)) {
                r5 = r6;
              }
            }
          }
          if (!(!(r5 == r2))) {
            r5 = 0;
          }
          r4.count = r5;
          return r4;
        }
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F12419 · normalizeItem
  function make12419(env) {
    return H.capture(function normalizeItem(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            if (!r7) { block = 1034; continue; }
            if (!(typeof r7 === "object")) { block = 1034; continue; }
            r6 = r7.name;
            r2 = null;
            r10 = null;
            if (!(typeof r6 === "string")) { block = 70; continue; }
            r5 = r6.trim;
            r8 = Reflect.apply(r5, r6, []);
            r5 = null;
            if (!r8) { block = 67; continue; }
            r6 = r8.slice;
            r1 = 300;
            r0 = 0;
            r5 = Reflect.apply(r6, r8, [r0, r1]);
          case 67:
            r10 = r5;
          case 70:
            r6 = r7.owner;
            r9 = null;
            if (!(typeof r6 === "string")) { block = 119; continue; }
            r5 = r6.trim;
            r8 = Reflect.apply(r5, r6, []);
            r5 = null;
            if (!r8) { block = 116; continue; }
            r6 = r8.slice;
            r1 = 200;
            r0 = 0;
            r5 = Reflect.apply(r6, r8, [r0, r1]);
          case 116:
            r9 = r5;
          case 119:
            r8 = r7.repo;
            r5 = null;
            if (!(typeof r8 === "string")) { block = 171; continue; }
            r6 = r8.trim;
            r11 = Reflect.apply(r6, r8, []);
            r6 = null;
            if (!r11) { block = 168; continue; }
            r8 = r11.slice;
            r1 = 500;
            r0 = 0;
            r6 = Reflect.apply(r8, r11, [r0, r1]);
          case 168:
            r5 = r6;
          case 171:
            r8 = null;
            if (!r5) { block = 208; continue; }
            r11 = new RegExp("^https:\\/\\/", "i");
            r6 = r11.test;
            r6 = Reflect.apply(r6, r11, [r5]);
            r8 = null;
            if (!r6) { block = 208; continue; }
            r8 = r5;
          case 208:
            r11 = r7.installSpec;
            r6 = null;
            if (!(typeof r11 === "string")) { block = 260; continue; }
            r5 = r11.trim;
            r12 = Reflect.apply(r5, r11, []);
            r5 = null;
            if (!r12) { block = 257; continue; }
            r11 = r12.slice;
            r1 = 500;
            r0 = 0;
            r5 = Reflect.apply(r11, r12, [r0, r1]);
          case 257:
            r6 = r5;
          case 260:
            if (!r10) { block = 272; continue; }
            if (!r9) { block = 272; continue; }
            if (!r8) { block = 272; continue; }
            if (r6) { block = 274; continue; }
          case 272:
            return r2;
          case 274:
            r5 = {name: null, owner: null, repo: null, category: null, title: null, description: null, purpose: null, ageRating: null, publicUrl: null, npm: null, version: null, stars: null, downloads: null, icon: null, screenshots: null, capabilities: null, installSpec: null, added: null};
            r5.name = r10;
            r5.owner = r9;
            r5.repo = r8;
            r10 = r7.category;
            r9 = null;
            if (!(typeof r10 === "string")) { block = 345; continue; }
            r8 = r10.trim;
            r11 = Reflect.apply(r8, r10, []);
            r8 = null;
            if (!r11) { block = 342; continue; }
            r10 = r11.slice;
            r1 = 64;
            r0 = 0;
            r8 = Reflect.apply(r10, r11, [r0, r1]);
          case 342:
            r9 = r8;
          case 345:
            if (!(r9 == r2)) { block = 353; continue; }
            r9 = "";
          case 353:
            r8 = env;
            r5.category = r9;
            r10 = r8[10];
            r9 = r7.title;
            r4 = void 0;
            r9 = Reflect.apply(r10, r4, [r9]);
            r5.title = r9;
            r9 = r7.description;
            r9 = Reflect.apply(r10, r4, [r9]);
            r5.description = r9;
            r11 = r7.purpose;
            r3 = r8[4];
            if (!(r3 === r4)) { block = 414; continue; }
            r3 = 400;
          case 414:
            r9 = null;
            if (!(typeof r11 === "string")) { block = 454; continue; }
            r10 = r11.trim;
            r12 = Reflect.apply(r10, r11, []);
            r10 = null;
            if (!r12) { block = 451; continue; }
            r11 = r12.slice;
            r0 = 0;
            r10 = Reflect.apply(r11, r12, [r0, r3]);
          case 451:
            r9 = r10;
          case 454:
            r5.purpose = r9;
            r10 = r8[0];
            r9 = r8[1];
            r9 = r9[0];
            r9 = Reflect.apply(r10, r4, [r9]);
            r10 = r9.parseExtensionAgeRating;
            r9 = r7.ageRating;
            r9 = Reflect.apply(r10, r4, [r9]);
            r5.ageRating = r9;
            r11 = r7.publicUrl;
            r10 = null;
            if (!(typeof r11 === "string")) { block = 548; continue; }
            r9 = r11.trim;
            r12 = Reflect.apply(r9, r11, []);
            r9 = null;
            if (!r12) { block = 545; continue; }
            r11 = r12.slice;
            r1 = 500;
            r0 = 0;
            r9 = Reflect.apply(r11, r12, [r0, r1]);
          case 545:
            r10 = r9;
          case 548:
            r9 = null;
            if (!r10) { block = 585; continue; }
            r12 = new RegExp("^https:\\/\\/", "i");
            r11 = r12.test;
            r11 = Reflect.apply(r11, r12, [r10]);
            r9 = null;
            if (!r11) { block = 585; continue; }
            r9 = r10;
          case 585:
            r5.publicUrl = r9;
            r11 = r7.npm;
            r9 = null;
            if (!(typeof r11 === "string")) { block = 641; continue; }
            r10 = r11.trim;
            r12 = Reflect.apply(r10, r11, []);
            r10 = null;
            if (!r12) { block = 638; continue; }
            r11 = r12.slice;
            r1 = 300;
            r0 = 0;
            r10 = Reflect.apply(r11, r12, [r0, r1]);
          case 638:
            r9 = r10;
          case 641:
            r5.npm = r9;
            r11 = r7.version;
            r9 = null;
            if (!(typeof r11 === "string")) { block = 693; continue; }
            r10 = r11.trim;
            r12 = Reflect.apply(r10, r11, []);
            r10 = null;
            if (!r12) { block = 690; continue; }
            r11 = r12.slice;
            r1 = 64;
            r0 = 0;
            r10 = Reflect.apply(r11, r12, [r0, r1]);
          case 690:
            r9 = r10;
          case 693:
            r5.version = r9;
            r10 = r7.stars;
            r9 = null;
            if (!(typeof r10 === "number")) { block = 751; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isSafeInteger;
            r11 = Reflect.apply(r11, r12, [r10]);
            r9 = null;
            if (!r11) { block = 751; continue; }
            r0 = 0;
            r3 = r10 < r0;
            r9 = null;
            if (r3) { block = 751; continue; }
            r9 = r10;
          case 751:
            if (!(r9 == r2)) { block = 757; continue; }
            r9 = 0;
          case 757:
            r5.stars = r9;
            r10 = r7.downloads;
            r9 = null;
            if (!(typeof r10 === "number")) { block = 815; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isSafeInteger;
            r11 = Reflect.apply(r11, r12, [r10]);
            r9 = null;
            if (!r11) { block = 815; continue; }
            r0 = 0;
            r3 = r10 < r0;
            r9 = null;
            if (r3) { block = 815; continue; }
            r9 = r10;
          case 815:
            r5.downloads = r9;
            r11 = r7.icon;
            r10 = null;
            if (!(typeof r11 === "string")) { block = 870; continue; }
            r9 = r11.trim;
            r12 = Reflect.apply(r9, r11, []);
            r9 = null;
            if (!r12) { block = 867; continue; }
            r11 = r12.slice;
            r1 = 500;
            r0 = 0;
            r9 = Reflect.apply(r11, r12, [r0, r1]);
          case 867:
            r10 = r9;
          case 870:
            r9 = null;
            if (!r10) { block = 907; continue; }
            r12 = new RegExp("^https:\\/\\/", "i");
            r11 = r12.test;
            r11 = Reflect.apply(r11, r12, [r10]);
            r9 = null;
            if (!r11) { block = 907; continue; }
            r9 = r10;
          case 907:
            r5.icon = r9;
            r10 = r8[9];
            r9 = r7.screenshots;
            r3 = r8[2];
            r9 = Reflect.apply(r10, r4, [r9, r3]);
            r5.screenshots = r9;
            r10 = r8[11];
            r9 = r7.capabilities;
            r3 = r8[3];
            r9 = Reflect.apply(r10, r4, [r9, r3]);
            r5.capabilities = r9;
            r5.installSpec = r6;
            r9 = r7.added;
            r6 = null;
            if (!(typeof r9 === "string")) { block = 1028; continue; }
            r10 = r8[5];
            r9 = r10.test;
            r11 = r7.added;
            r8 = r11.trim;
            r8 = Reflect.apply(r8, r11, []);
            r8 = Reflect.apply(r9, r10, [r8]);
            r6 = null;
            if (!r8) { block = 1028; continue; }
            r8 = r7.added;
            r7 = r8.trim;
            r6 = Reflect.apply(r7, r8, []);
          case 1028:
            r5.added = r6;
            return r5;
          case 1034:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F12420 · normalizeCatalogPage
  function make12420(env) {
    return H.capture(function normalizeCatalogPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              if (!r1) { block = 20; continue; }
              if (typeof r1 === "object") { block = 22; continue; }
            case 20:
              handler = -1;
              r1 = {};
            case 22:
              handler = -1;
              r4 = env;
              r2 = [];
              r0 = globalThis;
              r9 = H.globalValue("Array");
              r5 = r9.isArray;
              r3 = r1.items;
              r3 = Reflect.apply(r5, r9, [r3]);
              if (!r3) { block = 117; continue; }
              r9 = r1.items;
              r3 = r9;
              r5 = H.begin(r3);
            case 66:
              handler = -1;
              r9 = r3;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r9 = r5;
              if (r9 === r6) { block = 117; continue; }
              handler = 110;
              r9 = r4[13];
              r9 = Reflect.apply(r9, r6, [r10]);
              r8 = r9;
              if (!r9) { block = 108; continue; }
              r10 = r2.push;
              r9 = r8;
              r9 = Reflect.apply(r10, r2, [r9]);
            case 108:
              handler = 110;
              block = 66; continue;
            case 110:
              handler = -1;
              r3 = caught;
              H.close(r5, true);
              throw r3;
            case 117:
              handler = -1;
              r3 = [];
              r8 = H.globalValue("Array");
              r5 = r8.isArray;
              r0 = r1.categories;
              r0 = Reflect.apply(r5, r8, [r0]);
              if (!r0) { block = 209; continue; }
              r8 = r1.categories;
              r0 = r8;
              r5 = H.begin(r0);
            case 158:
              handler = -1;
              r8 = r0;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r8 = r5;
              if (r8 === r6) { block = 209; continue; }
              handler = 202;
              r8 = r4[12];
              r8 = Reflect.apply(r8, r6, [r9]);
              r7 = r8;
              if (!r8) { block = 200; continue; }
              r9 = r3.push;
              r8 = r7;
              r8 = Reflect.apply(r9, r3, [r8]);
            case 200:
              handler = 202;
              block = 158; continue;
            case 202:
              handler = -1;
              r0 = caught;
              H.close(r5, true);
              throw r0;
            case 209:
              handler = -1;
              r7 = r4[6];
              r5 = r1.source;
              r0 = 500;
              r5 = Reflect.apply(r7, r6, [r5, r0]);
              r0 = null;
              if (!(r5 == r0)) { block = 240; continue; }
              r5 = "";
            case 240:
              handler = -1;
              r0 = {source: null, fetchedAt: null, total: null, categories: null, items: null, hasMore: null};
              r0.source = r5;
              r5 = r4[7];
              r4 = r1.fetchedAt;
              r4 = Reflect.apply(r5, r6, [r4]);
              r0.fetchedAt = r4;
              r4 = r1.total;
              r4 = Reflect.apply(r5, r6, [r4]);
              r0.total = r4;
              r0.categories = r3;
              r0.items = r2;
              r2 = r1.hasMore;
              r1 = true;
              r1 = r2 === r1;
              r0.hasMore = r1;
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

  // F12421 · catalogText
  function make12421(env) {
    return H.capture(function catalogText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      if (!(r4)) {
        r1 = null;
        return r1;
      }
      r5 = env;
      r3 = arg2;
      r6 = r5[0];
      r2 = r5[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.pickLocalizedText;
      r1 = r5[4];
      r2 = Reflect.apply(r2, r0, [r4, r3, r1]);
      return r2;
    }, env);
  }

  // F12422 · formatCount
  function make12422(env) {
    return H.capture(function formatCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r10 = arg1;
      r4 = null;
      if (!(r10 === r4)) {
        if (!(!(typeof r10 === "number"))) {
          r5 = globalThis;
          r7 = H.globalValue("Number");
          r6 = r7.isFinite;
          r6 = Reflect.apply(r6, r7, [r10]);
          if (r6) {
            r0 = 1000;
            if (!(r10 < r0)) {
              r2 = r10 / r0;
              r7 = H.globalValue("Number");
              r6 = r2.toFixed;
              r1 = 1;
              r6 = Reflect.apply(r6, r2, [r1]);
              r4 = void 0;
              r6 = Reflect.apply(r7, r4, [r6]);
              if (!(r6 < r0)) {
                r0 = 1000000;
                r0 = r10 / r0;
                r6 = r0.toFixed;
                r7 = Reflect.apply(r6, r0, [r1]);
                r8 = r7.endsWith;
                r6 = ".0";
                r6 = Reflect.apply(r8, r7, [r6]);
                r9 = r7;
                if (r6) {
                  r6 = r7.slice;
                  r3 = -2;
                  r0 = 0;
                  r9 = Reflect.apply(r6, r7, [r0, r3]);
                }
                r6 = H.globalValue("HermesInternal");
                r8 = r6.concat;
                r7 = "M";
                r6 = "";
                r6 = Reflect.apply(r8, r6, [r9, r7]);
                return r6;
              }
              r6 = r2.toFixed;
              r7 = Reflect.apply(r6, r2, [r1]);
              r8 = r7.endsWith;
              r6 = ".0";
              r6 = Reflect.apply(r8, r7, [r6]);
              r9 = r7;
              if (r6) {
                r6 = r7.slice;
                r2 = -2;
                r1 = 0;
                r9 = Reflect.apply(r6, r7, [r1, r2]);
              }
              r6 = H.globalValue("HermesInternal");
              r8 = r6.concat;
              r7 = "k";
              r6 = "";
              r6 = Reflect.apply(r8, r6, [r9, r7]);
              return r6;
            }
            r6 = H.globalValue("String");
            r8 = H.globalValue("Math");
            r7 = r8.max;
            r9 = H.globalValue("Math");
            r5 = r9.trunc;
            r5 = Reflect.apply(r5, r9, [r10]);
            r1 = 0;
            r5 = Reflect.apply(r7, r8, [r1, r5]);
            r4 = void 0;
            r5 = Reflect.apply(r6, r4, [r5]);
            return r5;
          }
        }
      }
      r5 = "";
      return r5;
    }, env);
  }

  return make1789(void 0);
};
