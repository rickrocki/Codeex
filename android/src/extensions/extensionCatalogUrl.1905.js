// Metro 1905 · extensionCatalogUrl
module.exports = function(H) {
  // F1906
  function make1906(env) {
    return H.capture(function module1905(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_extensionCatalogUrl = make13455(scope);
      scope[5] = fn_extensionCatalogUrl;
      const fn_parseExtension = make13456(scope);
      scope[8] = fn_parseExtension;
      scope[9] = make13457(void 0);
      const fn_parseExtensionCatalog = make13458(scope);
      scope[10] = fn_parseExtensionCatalog;
      scope[12] = make13463(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EXTENSION_API_VERSION = void 0;
      exports.MAX_PACKAGE_FILES = void 0;
      exports.extensionCatalogUrl = fn_extensionCatalogUrl;
      exports.extensionFileUrl = make13460(void 0);
      exports.extensionState = make13461(scope);
      exports.parseExtension = fn_parseExtension;
      exports.parseExtensionCatalog = fn_parseExtensionCatalog;
      exports.parseExtensionFiles = make13459(scope);
      exports.requestExtensionCatalog = make13462(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      exports.MAX_PACKAGE_FILES = 400;
      scope[3] = 400;
      exports.EXTENSION_API_VERSION = "1";
      scope[4] = "1";
      scope[6] = make13464(void 0);
      scope[7] = make13465(void 0);
      scope[11] = 12000;
      return void 0;
    }, env);
  }

  // F13455 · extensionCatalogUrl
  function make13455(env) {
    return H.capture(function extensionCatalogUrl() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arguments[0];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r3 = r2[0];
        r1 = r2[1];
        r1 = r1[2];
        r1 = Reflect.apply(r3, r0, [r1]);
        r4 = r1.DEFAULT_UPDATE_SERVER;
      }
      r3 = r4.replace;
      r5 = "";
      r1 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r3, r4, [r1, r5]);
      r1 = globalThis;
      r3 = H.globalValue("encodeURIComponent");
      r2 = r2[4];
      r3 = Reflect.apply(r3, r0, [r2]);
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "/api/public/extensions?api_version=";
      r1 = Reflect.apply(r2, r5, [r4, r1, r3]);
      return r1;
    }, env);
  }

  // F13456 · parseExtension
  function make13456(env) {
    return H.capture(function parseExtension(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            if (!r9) { block = 1161; continue; }
            if (!(typeof r9 === "object")) { block = 1161; continue; }
            r17 = env;
            r5 = r17[7];
            r4 = r9.id;
            if (typeof r5 === "function") { block = 47; continue; }
            r21 = "Trying to call a non-function";
            r6 = H.invalid(r21);
          case 47:
            r1 = null;
            r16 = null;
            if (!(typeof r4 === "number")) { block = 97; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Number");
            r6 = r7.isSafeInteger;
            r6 = Reflect.apply(r6, r7, [r4]);
            r16 = null;
            if (!r6) { block = 97; continue; }
            r0 = 0;
            r2 = r4 >= r0;
            r16 = null;
            if (!r2) { block = 97; continue; }
            r16 = r4;
          case 97:
            r8 = r17[6];
            r6 = r9.slug;
            if (typeof r8 === "function") { block = 124; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 124:
            r15 = null;
            if (!(typeof r6 === "string")) { block = 157; continue; }
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            r15 = null;
            if (!r4) { block = 157; continue; }
            r4 = r6.trim;
            r15 = Reflect.apply(r4, r6, []);
          case 157:
            r6 = r9.name;
            if (typeof r8 === "function") { block = 180; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 180:
            r14 = null;
            if (!(typeof r6 === "string")) { block = 213; continue; }
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            r14 = null;
            if (!r4) { block = 213; continue; }
            r4 = r6.trim;
            r14 = Reflect.apply(r4, r6, []);
          case 213:
            r6 = r9.version_name;
            if (typeof r8 === "function") { block = 237; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 237:
            r12 = null;
            if (!(typeof r6 === "string")) { block = 270; continue; }
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            r12 = null;
            if (!r4) { block = 270; continue; }
            r4 = r6.trim;
            r12 = Reflect.apply(r4, r6, []);
          case 270:
            r6 = r9.build_number;
            if (typeof r8 === "function") { block = 294; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 294:
            r11 = null;
            if (!(typeof r6 === "string")) { block = 327; continue; }
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            r11 = null;
            if (!r4) { block = 327; continue; }
            r4 = r6.trim;
            r11 = Reflect.apply(r4, r6, []);
          case 327:
            r6 = r9.api_version;
            if (typeof r8 === "function") { block = 351; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 351:
            r13 = null;
            if (!(typeof r6 === "string")) { block = 384; continue; }
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            r13 = null;
            if (!r4) { block = 384; continue; }
            r4 = r6.trim;
            r13 = Reflect.apply(r4, r6, []);
          case 384:
            r6 = r9.manifest_url;
            if (typeof r8 === "function") { block = 408; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 408:
            r7 = null;
            if (!(typeof r6 === "string")) { block = 441; continue; }
            r4 = r6.trim;
            r4 = Reflect.apply(r4, r6, []);
            r7 = null;
            if (!r4) { block = 441; continue; }
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
          case 441:
            r10 = r9.asset_base_url;
            if (typeof r8 === "function") { block = 465; continue; }
            r21 = "Trying to call a non-function";
            r4 = H.invalid(r21);
          case 465:
            r6 = null;
            if (!(typeof r10 === "string")) { block = 498; continue; }
            r4 = r10.trim;
            r4 = Reflect.apply(r4, r10, []);
            r6 = null;
            if (!r4) { block = 498; continue; }
            r4 = r10.trim;
            r6 = Reflect.apply(r4, r10, []);
          case 498:
            r4 = r9.size;
            if (typeof r5 === "function") { block = 521; continue; }
            r21 = "Trying to call a non-function";
            r10 = H.invalid(r21);
          case 521:
            r10 = null;
            if (!(typeof r4 === "number")) { block = 569; continue; }
            r18 = globalThis;
            r19 = H.globalValue("Number");
            r18 = r19.isSafeInteger;
            r18 = Reflect.apply(r18, r19, [r4]);
            r10 = null;
            if (!r18) { block = 569; continue; }
            r0 = 0;
            r2 = r4 >= r0;
            r10 = null;
            if (!r2) { block = 569; continue; }
            r10 = r4;
          case 569:
            r4 = r9.file_count;
            if (typeof r5 === "function") { block = 593; continue; }
            r21 = "Trying to call a non-function";
            r5 = H.invalid(r21);
          case 593:
            r5 = null;
            if (!(typeof r4 === "number")) { block = 641; continue; }
            r18 = globalThis;
            r19 = H.globalValue("Number");
            r18 = r19.isSafeInteger;
            r18 = Reflect.apply(r18, r19, [r4]);
            r5 = null;
            if (!r18) { block = 641; continue; }
            r0 = 0;
            r2 = r4 >= r0;
            r5 = null;
            if (!r2) { block = 641; continue; }
            r5 = r4;
          case 641:
            if (r16 === r1) { block = 1159; continue; }
            if (!r15) { block = 1159; continue; }
            if (!r14) { block = 1159; continue; }
            if (!r12) { block = 1159; continue; }
            if (!r11) { block = 1159; continue; }
            if (!r13) { block = 1159; continue; }
            if (r10 === r1) { block = 1159; continue; }
            if (r5 === r1) { block = 1159; continue; }
            if (!r7) { block = 1159; continue; }
            if (!r6) { block = 1159; continue; }
            r4 = r17[9];
            r2 = void 0;
            r3 = Reflect.apply(r4, r2, [r7]);
            if (!r3) { block = 1159; continue; }
            r3 = Reflect.apply(r4, r2, [r6]);
            if (!r3) { block = 1159; continue; }
            r4 = {};
            r18 = r17[0];
            r17 = r17[1];
            r17 = r17[3];
            r17 = Reflect.apply(r18, r2, [r17]);
            r18 = r17.parseExtensionMetadata;
            r17 = {purpose: null, description: null, sourceUrl: null, publicUrl: null, ageRating: null, sourcePackage: null};
            r19 = r9.purpose;
            r17.purpose = r19;
            r19 = r9.description;
            r17.description = r19;
            r19 = r9.source_url;
            r17.sourceUrl = r19;
            r19 = r9.public_url;
            r17.publicUrl = r19;
            r19 = r9.age_rating;
            r17.ageRating = r19;
            r19 = r9.source_package;
            r17.sourcePackage = r19;
            r20 = Reflect.apply(r18, r2, [r17]);
            r21 = r4;
            r17 = H.spread(r21, r20);
            H.own(r4, "id", r16);
            H.own(r4, "slug", r15);
            H.own(r4, "name", r14);
            r16 = r9.description;
            if (typeof r8 === "function") { block = 879; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 879:
            r14 = null;
            if (!(typeof r16 === "string")) { block = 912; continue; }
            r15 = r16.trim;
            r15 = Reflect.apply(r15, r16, []);
            r14 = null;
            if (!r15) { block = 912; continue; }
            r15 = r16.trim;
            r14 = Reflect.apply(r15, r16, []);
          case 912:
            H.own(r4, "description", r14);
            r16 = r9.icon_url;
            if (typeof r8 === "function") { block = 942; continue; }
            r21 = "Trying to call a non-function";
            r14 = H.invalid(r21);
          case 942:
            r14 = null;
            if (!(typeof r16 === "string")) { block = 975; continue; }
            r15 = r16.trim;
            r15 = Reflect.apply(r15, r16, []);
            r14 = null;
            if (!r15) { block = 975; continue; }
            r15 = r16.trim;
            r14 = Reflect.apply(r15, r16, []);
          case 975:
            H.own(r4, "iconUrl", r14);
            H.own(r4, "apiVersion", r13);
            H.own(r4, "versionName", r12);
            H.own(r4, "buildNumber", r11);
            H.own(r4, "size", r10);
            r12 = r9.sha256;
            if (typeof r8 === "function") { block = 1029; continue; }
            r21 = "Trying to call a non-function";
            r10 = H.invalid(r21);
          case 1029:
            r10 = null;
            if (!(typeof r12 === "string")) { block = 1062; continue; }
            r11 = r12.trim;
            r11 = Reflect.apply(r11, r12, []);
            r10 = null;
            if (!r11) { block = 1062; continue; }
            r11 = r12.trim;
            r10 = Reflect.apply(r11, r12, []);
          case 1062:
            if (!(r10 == r1)) { block = 1070; continue; }
            r10 = "";
          case 1070:
            H.own(r4, "sha256", r10);
            r10 = r9.release_notes;
            if (typeof r8 === "function") { block = 1100; continue; }
            r21 = "Trying to call a non-function";
            r8 = H.invalid(r21);
          case 1100:
            r8 = null;
            if (!(typeof r10 === "string")) { block = 1133; continue; }
            r9 = r10.trim;
            r9 = Reflect.apply(r9, r10, []);
            r8 = null;
            if (!r9) { block = 1133; continue; }
            r9 = r10.trim;
            r8 = Reflect.apply(r9, r10, []);
          case 1133:
            H.own(r4, "releaseNotes", r8);
            H.own(r4, "manifestUrl", r7);
            H.own(r4, "assetBaseUrl", r6);
            H.own(r4, "fileCount", r5);
            return r4;
          case 1159:
            return r1;
          case 1161:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F13457 · isHttpsUrl
  function make13457(env) {
    return H.capture(function isHttpsUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 44;
              r3 = arg1;
              r0 = globalThis;
              r0 = H.globalValue("URL");
              r1 = void 0;
              r4 = r1;
              r0 = Reflect.construct(r0, [r3]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r0.protocol;
              handler = -1;
              r0 = "https:";
              r0 = r1 === r0;
              return r0;
            case 44:
              handler = -1;
              r0 = caught;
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

  // F13458 · parseExtensionCatalog
  function make13458(env) {
    return H.capture(function parseExtensionCatalog(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r0 = arg1;
              r4 = void 0;
              r5 = void 0;
              r1 = null;
              r1 = r0 == r1;
              r3 = void 0;
              if (r1) { block = 26; continue; }
              r3 = r0.data;
            case 26:
              handler = -1;
              r1 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r3]);
              r0 = [];
              r7 = r3;
              if (r2) { block = 56; continue; }
              return r0;
            case 56:
              handler = -1;
              r1 = H.globalValue("Set");
              r2 = void 0;
              r11 = r2;
              r1 = Reflect.construct(r1, []);
              r3 = H.isObject(r1) ? r1 : r2;
              r1 = r7;
              r2 = H.begin(r1);
            case 83:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 172; continue; }
              handler = 165;
              r7 = r6[8];
              r7 = Reflect.apply(r7, r4, [r8]);
              r5 = r7;
              if (!r7) { block = 163; continue; }
              r8 = r3.has;
              r7 = r5;
              r7 = r7.slug;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 163; continue; }
              r9 = r3.add;
              r8 = r5;
              r7 = r8.slug;
              r7 = Reflect.apply(r9, r3, [r7]);
              r7 = r0.push;
              r7 = Reflect.apply(r7, r0, [r8]);
              block = 83; continue;
            case 163:
              handler = 165;
              block = 83; continue;
            case 165:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 172:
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

  // F13459 · parseExtensionFiles
  function make13459(env) {
    return H.capture(function parseExtensionFiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = arg1;
              r8 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r7 = null;
              r3 = r0 == r7;
              r2 = void 0;
              if (r3) { block = 33; continue; }
              r2 = r0.assets;
            case 33:
              handler = -1;
              r3 = globalThis;
              r4 = H.globalValue("Array");
              r0 = r4.isArray;
              r4 = Reflect.apply(r0, r4, [r2]);
              r0 = [];
              if (r4) { block = 60; continue; }
              return r0;
            case 60:
              handler = -1;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r19 = r4;
              r3 = Reflect.construct(r3, []);
              r6 = H.isObject(r3) ? r3 : r4;
              r5 = r2;
              r3 = H.begin(r5);
              r4 = "/";
              r2 = "\\";
            case 97:
              handler = -1;
              r13 = r5;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r14 = r3;
              if (r14 === r8) { block = 402; continue; }
              handler = 395;
              r12 = r13;
              if (!r13) { block = 390; continue; }
              r13 = r12;
              if (!(typeof r13 === "object")) { block = 390; continue; }
              r14 = r12;
              r15 = r1[6];
              r13 = r14.path;
              r13 = Reflect.apply(r15, r8, [r13]);
              r11 = r13;
              r17 = r1[7];
              r16 = r14.size;
              r10 = Reflect.apply(r17, r8, [r16]);
              r14 = r14.sha256;
              r9 = Reflect.apply(r15, r8, [r14]);
              if (!r13) { block = 385; continue; }
              r13 = r10;
              if (r13 === r7) { block = 385; continue; }
              r13 = r9;
              if (!r13) { block = 385; continue; }
              r15 = new RegExp("^[a-f0-9]{64}$", "i");
              r14 = r15.test;
              r13 = r9;
              r13 = Reflect.apply(r14, r15, [r13]);
              if (!r13) { block = 385; continue; }
              r14 = r11;
              r13 = r14.startsWith;
              r13 = Reflect.apply(r13, r14, [r4]);
              if (r13) { block = 380; continue; }
              r14 = r11;
              r13 = r14.includes;
              r13 = Reflect.apply(r13, r14, [r2]);
              if (r13) { block = 380; continue; }
              r14 = r11;
              r13 = r14.split;
              r15 = Reflect.apply(r13, r14, [r4]);
              r14 = r15.some;
              r13 = make24397(r8);
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 380; continue; }
              r14 = r6.has;
              r13 = r11;
              r13 = Reflect.apply(r14, r6, [r13]);
              if (r13) { block = 375; continue; }
              r13 = r6.add;
              r15 = r11;
              r13 = Reflect.apply(r13, r6, [r15]);
              r14 = r0.push;
              r13 = {path: null, size: null, sha256: null};
              r13.path = r15;
              r15 = r10;
              r13.size = r15;
              r15 = r9;
              r13.sha256 = r15;
              r13 = Reflect.apply(r14, r0, [r13]);
              block = 97; continue;
            case 375:
              handler = 395;
              block = 97; continue;
            case 380:
              handler = 395;
              block = 97; continue;
            case 385:
              handler = 395;
              block = 97; continue;
            case 390:
              handler = 395;
              block = 97; continue;
            case 395:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 402:
              handler = -1;
              r2 = r0.length;
              r1 = r1[3];
              if (!(r2 > r1)) { block = 419; continue; }
              r0 = [];
            case 419:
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

  // F13460 · extensionFileUrl
  function make13460(env) {
    return H.capture(function extensionFileUrl(arg1, arg2) {
      const get_split = arg2.split;
      const value = Reflect.apply(get_split, arg2, ["/"]);
      const get_map = value.map;
      const global_encodeURIComponent = H.globalValue("encodeURIComponent");
      const value2 = Reflect.apply(get_map, value, [global_encodeURIComponent]);
      const get_join = value2.join;
      const value3 = Reflect.apply(get_join, value2, ["/"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, value3]);
    }, env);
  }

  // F13461 · extensionState
  function make13461(env) {
    return H.capture(function extensionState(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arg3;
      if (!(r2)) {
        r3 = env;
        r4 = arg1;
        if (r4) {
          r1 = r4.intact;
          if (!(r1)) {
            r1 = {kind: "broken", detail: null};
            r6 = r3[0];
            r5 = r3[1];
            r5 = r5[4];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.sourceErrorText;
            r5 = "err.ext.notIntact";
            r5 = Reflect.apply(r6, r0, [r5]);
            r1.detail = r5;
            return r1;
          }
        }
        if (!(r4)) {
          r1 = {kind: "absent"};
          return r1;
        }
        r1 = arg2;
        if (!(r1)) {
          r5 = {kind: "installed", installedVersion: null};
          r6 = r4.versionName;
          r5.installedVersion = r6;
          return r5;
        }
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[5];
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r3]);
        r5 = r3.isNewer;
        r3 = r1.versionName;
        r1 = r4.versionName;
        r1 = Reflect.apply(r5, r0, [r3, r1]);
        if (!(r1)) {
          r1 = {kind: "installed", installedVersion: null};
          r3 = r4.versionName;
          r1.installedVersion = r3;
        } else {
          r3 = {kind: "outdated", installedVersion: null};
          r4 = r4.versionName;
          r3.installedVersion = r4;
          r1 = r3;
        }
        return r1;
      }
      r1 = {kind: "installing", progress: null};
      r2 = r2.progress;
      r1.progress = r2;
      return r1;
    }, env);
  }

  // F13462 · requestExtensionCatalog
  function make13462(env) {
    return H.capture(function requestExtensionCatalog(arg1) {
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

  // F13463 · _requestExtensionCatalog
  function make13463(env) {
    return H.capture(function _requestExtensionCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24398(r4);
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

  // F13464 · text
  function make13464(env) {
    return H.capture(function text(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r3 = arg1;
      r1 = null;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r2 = Reflect.apply(r2, r3, []);
        r1 = null;
        if (r2) {
          r2 = r3.trim;
          r1 = Reflect.apply(r2, r3, []);
        }
      }
      return r1;
    }, env);
  }

  // F13465 · integer
  function make13465(env) {
    return H.capture(function integer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = null;
      if (!(!(typeof r4 === "number"))) {
        r5 = globalThis;
        r6 = H.globalValue("Number");
        r5 = r6.isSafeInteger;
        r5 = Reflect.apply(r5, r6, [r4]);
        r3 = null;
        if (r5) {
          r0 = 0;
          r2 = r4 >= r0;
          r3 = null;
          if (r2) {
            r3 = r4;
          }
        }
      }
      return r3;
    }, env);
  }

  // F24397
  function make24397(env) {
    return H.capture(function fn24397(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = !r3;
      if (r3) {
        r2 = ".";
        r0 = r3 === r2;
      }
      if (!(r0)) {
        r2 = "..";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F24398
  function make24398(env) {
    return H.capture(function fn24398(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make32709(scope));
    }, env);
  }

  // F32709 · ?anon_0_
  function make32709(env) {
    return H.capture(function fn32709(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 541; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = env.p;
              r8 = void 0;
              if (r6 === r7) { block = 507; continue; }
            case 49:
              handler = 479;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r10 === r6) { block = 324; continue; }
              if (r5 === r6) { block = 297; continue; }
              if (r4 === r6) { block = 150; continue; }
              if (r3 === r5) { block = 141; continue; }
              if (r3 === r4) { block = 118; continue; }
              r6 = r1[1];
              r11 = Reflect.apply(r6, r8, [r0]);
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 118:
              handler = 479;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 141:
              handler = 479;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 150:
              handler = 479;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 265; continue; }
              r6 = r1[2];
              r6[0] = r0;
              r6 = r6[0];
              r6 = r6.ok;
              if (r6) { block = 208; continue; }
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 208:
              handler = 479;
              r6 = r1[2];
              r11 = r1[3];
              r11 = r11[10];
              r1[1] = r11;
              r11 = r6[0];
              r6 = r11.json;
              r11 = Reflect.apply(r6, r11, []);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 265:
              handler = 479;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 288:
              handler = 479;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 297:
              handler = 479;
              r1[4] = r10;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r11 = [];
              r6 = {value: null, done: true};
              r6.value = r11;
              return r6;
            case 324:
              handler = 479;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 451; continue; }
              r1[3] = r9;
              r6 = H.scope(null);
              r1[2] = r6;
              r11 = r1[0];
              r6[0] = r8;
              r1[4] = r5;
              r12 = r9[0];
              r6 = r9[1];
              r6 = r6[6];
              r6 = Reflect.apply(r12, r8, [r6]);
              r13 = r6.requestWithTimeout;
              r6 = r9[5];
              r12 = Reflect.apply(r6, r8, [r11]);
              r11 = {headers: null};
              r6 = {accept: "application/json"};
              r11.headers = r6;
              r6 = r9[11];
              r11 = Reflect.apply(r13, r8, [r12, r11, r6]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 451:
              handler = 479;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 470:
              handler = 479;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 479:
              handler = -1;
              r6 = caught;
              r11 = r1[4];
              if (r10 === r11) { block = 498; continue; }
              r1[5] = r5;
              block = 49; continue;
            case 498:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 507:
              handler = -1;
              if (r3 === r5) { block = 539; continue; }
              if (r3 === r4) { block = 527; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 527:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 539:
              handler = -1;
              throw r0;
            case 541:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1906(void 0);
};
