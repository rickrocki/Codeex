// Metro 248 · AssetSourceResolver
module.exports = function(H) {
  // F249
  function make249(env) {
    return H.capture(function module248(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = H.scope(env);
      r4 = metroRequire;
      r5[0] = r4;
      r2 = exports;
      r3 = dependencies;
      r5[1] = r3;
      r1 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r6 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r7, r8, [r2, r6, r1]);
      r0 = void 0;
      r2.default = r0;
      r1 = r3[0];
      r7 = Reflect.apply(r4, r0, [r1]);
      r6 = r7.default;
      r1 = r3[1];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = Reflect.apply(r6, r7, [r1]);
      r1 = make4632(r0); r6 = r1.prototype;
      r7 = r6;
      r8 = "isLoadedFromServer";
      r6 = make4633(r0);
      H.own(r7, r8, r6, false);
      r8 = "isLoadedFromFileSystem";
      r6 = make4634(r0);
      H.own(r7, r8, r6, false);
      r8 = "defaultAsset";
      r6 = make4635(r0);
      H.own(r7, r8, r6, false);
      r8 = "getAssetUsingResolver";
      r6 = make4636(r0);
      H.own(r7, r8, r6, false);
      r8 = "assetServerURL";
      r6 = make4637(r5);
      H.own(r7, r8, r6, false);
      r8 = "scaledAssetPath";
      r6 = make4638(r5);
      H.own(r7, r8, r6, false);
      r8 = "scaledAssetURLNearBundle";
      r6 = make4639(r5);
      H.own(r7, r8, r6, false);
      r8 = "resourceIdentifierWithoutScale";
      r6 = make4640(r5);
      H.own(r7, r8, r6, false);
      r8 = "drawableFolderInBundle";
      r6 = make4641(r5);
      H.own(r7, r8, r6, false);
      r6 = "fromSource";
      r5 = make4642(r5);
      H.own(r7, r6, r5, false);
      r3 = r3[2];
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.pickScale;
      H.own(r1, "pickScale", r3);
      r2.default = r1;
      return r0;
    }, env);
  }

  // F4632 · AssetSourceResolver
  function make4632(env) {
    return H.capture(function AssetSourceResolver(arg1, arg2, arg3) {
      "use strict";
      const get_target = new.target;
      const get_prototype = get_target.prototype;
      const value = H.objectOf(get_prototype);
      value.serverUrl = arg1;
      value.jsbundleUrl = arg2;
      value.asset = arg3;
      return value;
    }, env);
  }

  // F4633 · isLoadedFromServer
  function make4633(env) {
    return H.capture(function isLoadedFromServer() {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = this;
      r4 = r3.serverUrl;
      r0 = null;
      r0 = r4 != r0;
      if (r0) {
        r5 = r3.serverUrl;
        r4 = "";
        r0 = r5 !== r4;
      }
      if (r0) {
        r3 = r3.asset;
        r4 = r3.type;
        r3 = "xml";
        r1 = r4 === r3;
        if (r1) {
          r1 = true;
        }
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  // F4634 · isLoadedFromFileSystem
  function make4634(env) {
    return H.capture(function isLoadedFromFileSystem() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = this;
      r1 = r2.jsbundleUrl;
      r0 = null;
      r1 = r1 != r0;
      if (r1) {
        r5 = r2.jsbundleUrl;
        r0 = r5 == r0;
        r2 = void 0;
        if (!(r0)) {
          r4 = r5.startsWith;
          r3 = "file://";
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F4635 · defaultAsset
  function make4635(env) {
    return H.capture(function defaultAsset() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = this;
      r1 = r2.isLoadedFromServer;
      r1 = Reflect.apply(r1, r2, []);
      if (!(r1)) {
        r1 = r2.asset;
        r1 = r1.resolver;
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = r2.isLoadedFromFileSystem;
          r1 = Reflect.apply(r1, r2, []);
          if (!(r1)) {
            r1 = r2.resourceIdentifierWithoutScale;
            r1 = Reflect.apply(r1, r2, []);
          } else {
            r3 = r2.drawableFolderInBundle;
            r1 = Reflect.apply(r3, r2, []);
          }
          return r1;
        }
        r3 = r2.getAssetUsingResolver;
        r1 = r2.asset;
        r1 = r1.resolver;
        r1 = Reflect.apply(r3, r2, [r1]);
        return r1;
      }
      r1 = r2.assetServerURL;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F4636 · getAssetUsingResolver
  function make4636(env) {
    return H.capture(function getAssetUsingResolver(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = this;
      r5 = arg1;
      r1 = "android";
      if (!(r1 === r5)) {
        r1 = "generic";
        if (!(r1 === r5)) {
          r1 = globalThis;
          r4 = H.globalValue("Error");
          r2 = "Don't know how to get asset via provided resolver: ";
          r6 = r2 + r5;
          r8 = H.globalValue("JSON");
          r5 = r8.stringify;
          r2 = r3.asset;
          r7 = "\t";
          r0 = null;
          r5 = Reflect.apply(r5, r8, [r2, r0, r7]);
          r2 = "\nAsset: ";
          r2 = r6 + r2;
          r5 = r2 + r5;
          r6 = H.globalValue("JSON");
          r2 = r6.stringify;
          r1 = ["android", "generic"];
          r2 = Reflect.apply(r2, r6, [r1, r0, r7]);
          r1 = "\nPossible resolvers are:";
          r1 = r5 + r1;
          r11 = r1 + r2;
          r2 = void 0;
          r12 = r2;
          r1 = Reflect.construct(r4, [r11]);
          r1 = H.isObject(r1) ? r1 : r2;
          throw r1;
        }
        r1 = r3.scaledAssetURLNearBundle;
        r1 = Reflect.apply(r1, r3, []);
        return r1;
      }
      r1 = r3.isLoadedFromFileSystem;
      r1 = Reflect.apply(r1, r3, []);
      if (!(r1)) {
        r1 = r3.resourceIdentifierWithoutScale;
        r1 = Reflect.apply(r1, r3, []);
      } else {
        r2 = r3.drawableFolderInBundle;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F4637 · assetServerURL
  function make4637(env) {
    return H.capture(function assetServerURL() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = this;
      r3 = env;
      r11 = r3[0];
      r7 = r3[1];
      r3 = r7[5];
      r1 = void 0;
      r4 = Reflect.apply(r11, r1, [r3]);
      r3 = r5.serverUrl;
      r2 = null;
      r2 = r3 != r2;
      r3 = "need server to load from";
      r3 = Reflect.apply(r4, r1, [r2, r3]);
      r4 = r5.fromSource;
      r6 = r5.serverUrl;
      r3 = r5.asset;
      r8 = r7[2];
      r10 = Reflect.apply(r11, r1, [r8]);
      r9 = r10.pickScale;
      r8 = r3.scales;
      r7 = r7[3];
      r7 = Reflect.apply(r11, r1, [r7]);
      r11 = r7.default;
      r7 = r11.get;
      r7 = Reflect.apply(r7, r11, []);
      r8 = Reflect.apply(r9, r10, [r8, r7]);
      r10 = "";
      r0 = 1;
      if (!(r8 === r0)) {
        r7 = "@";
        r8 = r7 + r8;
        r7 = "x";
        r10 = r8 + r7;
      }
      r11 = r3.httpServerLocation;
      r7 = r11.startsWith;
      r8 = "/";
      r9 = Reflect.apply(r7, r11, [r8]);
      r7 = r11;
      if (r9) {
        r9 = r11.slice;
        r7 = Reflect.apply(r9, r11, [r0]);
      }
      r8 = r7 + r8;
      r7 = r3.name;
      r9 = r8 + r7;
      r7 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r8 = r7.concat;
      r7 = ".";
      r7 = Reflect.apply(r8, r9, [r10, r7]);
      r3 = r3.type;
      r3 = r7 + r3;
      r7 = r6 + r3;
      r3 = r5.asset;
      r6 = r3.hash;
      r3 = "?platform=android&hash=";
      r3 = r7 + r3;
      r3 = r3 + r6;
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F4638 · scaledAssetPath
  function make4638(env) {
    return H.capture(function scaledAssetPath() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = this;
      r5 = env;
      r3 = r4.fromSource;
      r2 = r4.asset;
      r9 = r5[0];
      r5 = r5[1];
      r6 = r5[2];
      r1 = void 0;
      r8 = Reflect.apply(r9, r1, [r6]);
      r7 = r8.pickScale;
      r6 = r2.scales;
      r5 = r5[3];
      r5 = Reflect.apply(r9, r1, [r5]);
      r9 = r5.default;
      r5 = r9.get;
      r5 = Reflect.apply(r5, r9, []);
      r6 = Reflect.apply(r7, r8, [r6, r5]);
      r8 = "";
      r0 = 1;
      if (!(r6 === r0)) {
        r5 = "@";
        r6 = r5 + r6;
        r5 = "x";
        r8 = r6 + r5;
      }
      r9 = r2.httpServerLocation;
      r5 = r9.startsWith;
      r6 = "/";
      r7 = Reflect.apply(r5, r9, [r6]);
      r5 = r9;
      if (r7) {
        r7 = r9.slice;
        r5 = Reflect.apply(r7, r9, [r0]);
      }
      r6 = r5 + r6;
      r5 = r2.name;
      r7 = r6 + r5;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r6 = r5.concat;
      r5 = ".";
      r5 = Reflect.apply(r6, r7, [r8, r5]);
      r2 = r2.type;
      r2 = r5 + r2;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F4639 · scaledAssetURLNearBundle
  function make4639(env) {
    return H.capture(function scaledAssetURLNearBundle() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r4 = this;
      r5 = r4.jsbundleUrl;
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = "file://";
      }
      r6 = env;
      r3 = r4.fromSource;
      r2 = r4.asset;
      r10 = r6[0];
      r6 = r6[1];
      r7 = r6[2];
      r1 = void 0;
      r9 = Reflect.apply(r10, r1, [r7]);
      r8 = r9.pickScale;
      r7 = r2.scales;
      r6 = r6[3];
      r6 = Reflect.apply(r10, r1, [r6]);
      r10 = r6.default;
      r6 = r10.get;
      r6 = Reflect.apply(r6, r10, []);
      r7 = Reflect.apply(r8, r9, [r7, r6]);
      r9 = "";
      r0 = 1;
      if (!(r7 === r0)) {
        r6 = "@";
        r7 = r6 + r7;
        r6 = "x";
        r9 = r7 + r6;
      }
      r10 = r2.httpServerLocation;
      r6 = r10.startsWith;
      r7 = "/";
      r8 = Reflect.apply(r6, r10, [r7]);
      r6 = r10;
      if (r8) {
        r8 = r10.slice;
        r6 = Reflect.apply(r8, r10, [r0]);
      }
      r7 = r6 + r7;
      r6 = r2.name;
      r8 = r7 + r6;
      r6 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r7 = r6.concat;
      r6 = ".";
      r6 = Reflect.apply(r7, r8, [r9, r6]);
      r2 = r2.type;
      r8 = r6 + r2;
      r7 = r8.replace;
      r6 = "_";
      r2 = new RegExp("\\.\\.\\/", "g");
      r2 = Reflect.apply(r7, r8, [r2, r6]);
      r2 = r5 + r2;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F4640 · resourceIdentifierWithoutScale
  function make4640(env) {
    return H.capture(function resourceIdentifierWithoutScale() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[5];
      const value4 = value(value3);
      value4(true, "resource identifiers work on Android");
      const get_fromSource = this.fromSource;
      const value5 = value2[4];
      const value6 = value(value5);
      const get_getAndroidResourceIdentifier = value6.getAndroidResourceIdentifier;
      const get_asset = this.asset;
      const value7 = Reflect.apply(get_getAndroidResourceIdentifier, value6, [get_asset]);
      return Reflect.apply(get_fromSource, this, [value7]);
    }, env);
  }

  // F4641 · drawableFolderInBundle
  function make4641(env) {
    return H.capture(function drawableFolderInBundle() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = this;
      r4 = r3.jsbundleUrl;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "file://";
      }
      r5 = env;
      r2 = r3.fromSource;
      r1 = r3.asset;
      r6 = r5[0];
      r5 = r5[1];
      r7 = r5[2];
      r0 = void 0;
      r10 = Reflect.apply(r6, r0, [r7]);
      r9 = r10.pickScale;
      r8 = r1.scales;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r0, [r7]);
      r11 = r7.default;
      r7 = r11.get;
      r7 = Reflect.apply(r7, r11, []);
      r9 = Reflect.apply(r9, r10, [r8, r7]);
      r7 = r5[4];
      r8 = Reflect.apply(r6, r0, [r7]);
      r7 = r8.getAndroidResourceFolderName;
      r7 = Reflect.apply(r7, r8, [r1, r9]);
      r5 = r5[4];
      r6 = Reflect.apply(r6, r0, [r5]);
      r5 = r6.getAndroidResourceIdentifier;
      r6 = Reflect.apply(r5, r6, [r1]);
      r5 = "/";
      r5 = r7 + r5;
      r6 = r5 + r6;
      r5 = r1.type;
      r1 = ".";
      r1 = r6 + r1;
      r1 = r1 + r5;
      r1 = r4 + r1;
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F4642 · fromSource
  function make4642(env) {
    return H.capture(function fromSource(arg1) {
      "use strict";
      const value = {__packager_asset: true, width: null, height: null, uri: null, scale: null};
      const get_asset = this.asset;
      const get_width = get_asset.width;
      value.width = get_width;
      const get_asset2 = this.asset;
      const get_height = get_asset2.height;
      value.height = get_height;
      value.uri = arg1;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_pickScale = value5.pickScale;
      const get_asset3 = this.asset;
      const get_scales = get_asset3.scales;
      const value6 = value3[3];
      const value7 = value2(value6);
      const get_default = value7.default;
      const get_get = get_default.get;
      const value8 = Reflect.apply(get_get, get_default, []);
      const value9 = Reflect.apply(get_pickScale, value5, [get_scales, value8]);
      value.scale = value9;
      return value;
    }, env);
  }

  return make249(void 0);
};
