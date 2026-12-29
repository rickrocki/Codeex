// Metro 2200 · PolygonIcon
module.exports = function(H) {
  // F2201
  function make2201(env) {
    return H.capture(function module2200(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_PolygonIcon = make15549(scope);
      scope[4] = fn_PolygonIcon;
      const fn_ArbitrumIcon = make15550(scope);
      scope[5] = fn_ArbitrumIcon;
      const fn_BnbIcon = make15551(scope);
      scope[6] = fn_BnbIcon;
      const fn_TronIcon = make15552(scope);
      scope[7] = fn_TronIcon;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ArbitrumIcon = fn_ArbitrumIcon;
      exports.BnbIcon = fn_BnbIcon;
      exports.ChainIcon = make15553(scope);
      exports.PolygonIcon = fn_PolygonIcon;
      exports.TronIcon = fn_TronIcon;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      return void 0;
    }, env);
  }

  // F15549 · PolygonIcon
  function make15549(env) {
    return H.capture(function PolygonIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 4;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.size;
      r5 = 16;
      if (!(r2 === r1)) {
        r5 = r2;
      }
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r10 = r4[0];
        r9 = r4[1];
      } else {
        r7 = r3[3];
        r11 = r7.jsx;
        r6 = r3[2];
        r8 = r6.Circle;
        r2 = {cx: 16, cy: 16, r: 16, fill: "#6F41D8"};
        r2 = Reflect.apply(r11, r1, [r8, r2]);
        r8 = r7.jsx;
        r7 = r6.Path;
        r6 = {fill: "#FFFFFF", d: "M21.092 12.693c-.369-.215-.848-.215-1.254 0l-2.879 1.654-1.955 1.078-2.879 1.653c-.369.216-.848.216-1.254 0l-2.288-1.294c-.369-.215-.627-.61-.627-1.042V12.19c0-.431.221-.826.627-1.042l2.25-1.258c.37-.216.85-.216 1.256 0l2.25 1.258c.37.216.628.611.628 1.042v1.654l1.955-1.115v-1.653a1.16 1.16 0 00-.627-1.042l-4.17-2.372c-.369-.216-.848-.216-1.254 0l-4.244 2.372A1.16 1.16 0 006 11.076v4.78c0 .432.221.827.627 1.043l4.244 2.372c.369.215.849.215 1.254 0l2.879-1.618 1.955-1.114 2.879-1.617c.369-.216.848-.216 1.254 0l2.251 1.258c.37.215.627.61.627 1.042v2.552c0 .431-.22.826-.627 1.042l-2.25 1.294c-.37.216-.85.216-1.255 0l-2.251-1.258c-.37-.216-.628-.611-.628-1.042v-1.654l-1.955 1.115v1.653c0 .431.221.827.627 1.042l4.244 2.372c.369.216.848.216 1.254 0l4.244-2.372c.369-.215.627-.61.627-1.042v-4.78a1.16 1.16 0 00-.627-1.042l-4.28-2.409z"};
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        r0 = 0;
        r4[r0] = r2;
        r0 = 1;
        r4[r0] = r6;
        r9 = r6;
        r10 = r2;
      }
      r2 = r4[2];
      if (!(!(r2 === r5))) {
        r2 = r4[3];
      } else {
        r6 = r3[3];
        r7 = r6.jsxs;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {width: null, height: null, viewBox: "0 0 32 32", children: null};
        r3.width = r5;
        r3.height = r5;
        r8 = [];
        r8[0] = r10;
        r8[1] = r9;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 2;
        r4[r0] = r5;
        r0 = 3;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15550 · ArbitrumIcon
  function make15550(env) {
    return H.capture(function ArbitrumIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 7;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.size;
      r5 = 16;
      if (!(r2 === r1)) {
        r5 = r2;
      }
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r13 = r4[0];
        r12 = r4[1];
        r11 = r4[2];
        r10 = r4[3];
        r9 = r4[4];
      } else {
        r15 = r3[3];
        r7 = r15.jsx;
        r14 = r3[2];
        r6 = r14.Path;
        r2 = {fill: "#213147", d: "M41 370.4v477.7A85.3 85.3 0 0 0 83.7 922l413.7 238.9a85.5 85.5 0 0 0 85.3 0L996.4 922a85.3 85.3 0 0 0 42.7-73.9V370.4a85.3 85.3 0 0 0-42.7-73.9L582.7 57.6a85.5 85.5 0 0 0-85.3 0L83.6 296.5A85.2 85.2 0 0 0 41 370.4"};
        r2 = Reflect.apply(r7, r1, [r6, r2]);
        r8 = r15.jsx;
        r7 = r14.Path;
        r6 = {fill: "#12aaff", d: "m630.3 701.9-59 161.8c-1.6 4.5-1.6 9.4 0 13.9L672.8 1156l117.4-67.8-140.9-386.3c-3.2-8.9-15.8-8.9-19 0m118.3-272.1c-3.2-8.9-15.8-8.9-19 0l-59 161.8c-1.6 4.5-1.6 9.4 0 13.9l166.3 455.8 117.4-67.8z"};
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        r16 = r15.jsx;
        r8 = r14.Path;
        r7 = {fill: "#9dcced", d: "M540 75.5c2.9 0 5.8.8 8.4 2.2l447.7 258.5c5.2 3 8.4 8.6 8.4 14.5v516.9c0 6-3.2 11.5-8.4 14.5l-447.7 258.5c-2.5 1.5-5.5 2.2-8.4 2.2s-5.8-.8-8.4-2.2L83.9 882.3c-5.2-3-8.4-8.6-8.4-14.5v-517c0-6 3.2-11.5 8.4-14.5L531.6 77.8c2.6-1.5 5.5-2.3 8.4-2.3M540 0c-15.9 0-31.9 4.1-46.2 12.4L46.2 270.8a92.4 92.4 0 0 0-46.2 80v516.9c0 33 17.6 63.5 46.2 80l447.7 258.5a93 93 0 0 0 46.2 12.4c15.9 0 31.9-4.1 46.2-12.4L1034 947.7c28.6-16.5 46.2-47 46.2-80V350.8c0-33-17.6-63.5-46.2-80L586.2 12.4A92 92 0 0 0 540 0"};
        r7 = Reflect.apply(r16, r1, [r8, r7]);
        r17 = r15.jsx;
        r16 = r14.Path;
        r8 = {fill: "#213147", d: "m243.9 1061.9 41.2-112.8L368 1018l-77.5 70.8z"};
        r8 = Reflect.apply(r17, r1, [r16, r8]);
        r16 = r15.jsx;
        r15 = r14.Path;
        r14 = {fill: "#fff", d: "M502.3 313.8H388.8c-8.5 0-16.1 5.3-19 13.3l-243.3 667 117.4 67.8 267.9-734.5c2.5-6.6-2.4-13.6-9.5-13.6m198.6 0H587.4c-8.5 0-16.1 5.3-19 13.3l-277.8 761.6 117.4 67.8 302.4-829.1c2.4-6.6-2.5-13.6-9.5-13.6"};
        r14 = Reflect.apply(r16, r1, [r15, r14]);
        r0 = 0;
        r4[r0] = r2;
        r0 = 1;
        r4[r0] = r6;
        r0 = 2;
        r4[r0] = r7;
        r0 = 3;
        r4[r0] = r8;
        r0 = 4;
        r4[r0] = r14;
        r9 = r14;
        r10 = r8;
        r11 = r7;
        r12 = r6;
        r13 = r2;
      }
      r2 = r4[5];
      if (!(!(r2 === r5))) {
        r2 = r4[6];
      } else {
        r6 = r3[3];
        r7 = r6.jsxs;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {width: null, height: null, viewBox: "0 0 1080 1218.5", children: null};
        r3.width = r5;
        r3.height = r5;
        r8 = [];
        r8[0] = r13;
        r8[1] = r12;
        r8[2] = r11;
        r8[3] = r10;
        r8[4] = r9;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 5;
        r4[r0] = r5;
        r0 = 6;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15551 · BnbIcon
  function make15551(env) {
    return H.capture(function BnbIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 4;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.size;
      r5 = 16;
      if (!(r2 === r1)) {
        r5 = r2;
      }
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r10 = r4[0];
        r9 = r4[1];
      } else {
        r7 = r3[3];
        r11 = r7.jsx;
        r6 = r3[2];
        r8 = r6.Circle;
        r2 = {cx: 16, cy: 16, r: 16, fill: "#F3BA2F"};
        r2 = Reflect.apply(r11, r1, [r8, r2]);
        r8 = r7.jsx;
        r7 = r6.Path;
        r6 = {fill: "#FFFFFF", d: "M12.116 14.404L16 10.52l3.886 3.886 2.26-2.26L16 6l-6.144 6.144 2.26 2.26zM6 16l2.26-2.26L10.52 16l-2.26 2.26L6 16zm6.116 1.596L16 21.48l3.886-3.886 2.26 2.259L16 26l-6.144-6.144-.003-.003 2.263-2.257zM21.48 16l2.26-2.26L26 16l-2.26 2.26L21.48 16zm-3.188-.002h.002V16L16 18.294l-2.291-2.29-.004-.004.004-.003.401-.402.195-.195L16 13.706l2.293 2.293z"};
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        r0 = 0;
        r4[r0] = r2;
        r0 = 1;
        r4[r0] = r6;
        r9 = r6;
        r10 = r2;
      }
      r2 = r4[2];
      if (!(!(r2 === r5))) {
        r2 = r4[3];
      } else {
        r6 = r3[3];
        r7 = r6.jsxs;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {width: null, height: null, viewBox: "0 0 32 32", children: null};
        r3.width = r5;
        r3.height = r5;
        r8 = [];
        r8[0] = r10;
        r8[1] = r9;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 2;
        r4[r0] = r5;
        r0 = 3;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15552 · TronIcon
  function make15552(env) {
    return H.capture(function TronIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[5];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 4;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = arg1;
      r2 = r2.size;
      r5 = 16;
      if (!(r2 === r1)) {
        r5 = r2;
      }
      r6 = r4[0];
      r2 = globalThis;
      r8 = H.globalValue("Symbol");
      r7 = r8.for;
      r2 = "react.memo_cache_sentinel";
      r2 = Reflect.apply(r7, r8, [r2]);
      if (!(r6 === r2)) {
        r10 = r4[0];
        r9 = r4[1];
      } else {
        r7 = r3[3];
        r11 = r7.jsx;
        r6 = r3[2];
        r8 = r6.Circle;
        r2 = {cx: 16, cy: 16, r: 16, fill: "#EF0027"};
        r2 = Reflect.apply(r11, r1, [r8, r2]);
        r8 = r7.jsx;
        r7 = r6.Path;
        r6 = {fill: "#FFFFFF", d: "M21.932 9.913L7.5 7.257l7.595 19.112 10.583-12.894-3.746-3.562zm-.232 1.17l2.208 2.099-6.038 1.093 3.83-3.192zm-5.142 2.973l-6.364-5.278 10.402 1.914-4.038 3.364zm-.453.934l-1.038 8.58L9.472 9.487l6.633 5.502zm.96.455l6.687-1.21-7.67 9.343.983-8.133z"};
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        r0 = 0;
        r4[r0] = r2;
        r0 = 1;
        r4[r0] = r6;
        r9 = r6;
        r10 = r2;
      }
      r2 = r4[2];
      if (!(!(r2 === r5))) {
        r2 = r4[3];
      } else {
        r6 = r3[3];
        r7 = r6.jsxs;
        r3 = r3[2];
        r6 = r3.default;
        r3 = {width: null, height: null, viewBox: "0 0 32 32", children: null};
        r3.width = r5;
        r3.height = r5;
        r8 = [];
        r8[0] = r10;
        r8[1] = r9;
        r3.children = r8;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 2;
        r4[r0] = r5;
        r0 = 3;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15553 · ChainIcon
  function make15553(env) {
    return H.capture(function ChainIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = arg1;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[5];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.c;
      r0 = 8;
      r5 = Reflect.apply(r5, r1, [r0]);
      r7 = r3.id;
      r3 = r3.size;
      r6 = 16;
      if (!(r3 === r1)) {
        r6 = r3;
      }
      r3 = "polygon";
      if (!(r7 === r3)) {
        r3 = "arbitrum";
        if (!(r7 === r3)) {
          r3 = "bsc";
          if (!(r7 === r3)) {
            r3 = "tron";
            if (!(r7 === r3)) {
              r2 = null;
              return r2;
            }
            r3 = r5[6];
            if (!(!(r3 === r6))) {
              r3 = r5[7];
            } else {
              r7 = r4[3];
              r9 = r7.jsx;
              r8 = r4[7];
              r7 = {size: null};
              r7.size = r6;
              r7 = Reflect.apply(r9, r1, [r8, r7]);
              r0 = 6;
              r5[r0] = r6;
              r0 = 7;
              r5[r0] = r7;
              r3 = r7;
            }
            return r3;
          }
          r3 = r5[4];
          if (!(!(r3 === r6))) {
            r3 = r5[5];
          } else {
            r7 = r4[3];
            r9 = r7.jsx;
            r8 = r4[6];
            r7 = {size: null};
            r7.size = r6;
            r7 = Reflect.apply(r9, r1, [r8, r7]);
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r7;
            r3 = r7;
          }
          return r3;
        }
        r3 = r5[2];
        if (!(!(r3 === r6))) {
          r3 = r5[3];
        } else {
          r7 = r4[3];
          r9 = r7.jsx;
          r8 = r4[5];
          r7 = {size: null};
          r7.size = r6;
          r7 = Reflect.apply(r9, r1, [r8, r7]);
          r0 = 2;
          r5[r0] = r6;
          r0 = 3;
          r5[r0] = r7;
          r3 = r7;
        }
        return r3;
      }
      r3 = r5[0];
      if (!(!(r3 === r6))) {
        r3 = r5[1];
      } else {
        r7 = r4[3];
        r8 = r7.jsx;
        r7 = r4[4];
        r4 = {size: null};
        r4.size = r6;
        r4 = Reflect.apply(r8, r1, [r7, r4]);
        r0 = 0;
        r5[r0] = r6;
        r0 = 1;
        r5[r0] = r4;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  return make2201(void 0);
};
