// Metro 2021 · GenuiScene3dWebgl
module.exports = function(H) {
  // F2022
  function make2022(env) {
    return H.capture(function module2021(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_scene3dGeometryArgs = make14313(void 0);
      scope[13] = fn_scene3dGeometryArgs;
      const fn_buildScene3dPageConfig = make14314(scope);
      scope[14] = fn_buildScene3dPageConfig;
      const fn_scene3dPageHtml = make14316(scope);
      scope[15] = fn_scene3dPageHtml;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GenuiScene3dWebgl = make14317(scope);
      exports.SCENE3D_MAX_MOUNTS = void 0;
      exports.SCENE3D_READY_TIMEOUT_MS = void 0;
      exports.acquireScene3dSlot = make14311(scope);
      exports.buildScene3dPageConfig = fn_buildScene3dPageConfig;
      exports.claimScene3dSlot = make14310(scope);
      exports.releaseScene3dSlot = make14312(scope);
      exports.scene3dGeometryArgs = fn_scene3dGeometryArgs;
      exports.scene3dPageHtml = fn_scene3dPageHtml;
      exports.scriptSafe = make14315(void 0);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      exports.SCENE3D_MAX_MOUNTS = 2;
      scope[6] = 2;
      exports.SCENE3D_READY_TIMEOUT_MS = 8000;
      scope[7] = 8000;
      const get_4 = 2.4;
      scope[8] = get_4;
      const get_7 = 1.7;
      scope[9] = get_7;
      scope[10] = "#4d6bfe";
      scope[11] = "#000000";
      scope[12] = 0;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {wrap: null, title: null, stage: null, web: null, loadingOverlay: null, loadingText: null, hint: null};
      const value11 = {rowGap: 6};
      value10.wrap = value11;
      const value12 = {fontSize: 14, fontWeight: "600"};
      value10.title = value12;
      const value13 = {height: null, borderWidth: null, borderRadius: 12, borderCurve: "continuous", overflow: "hidden"};
      const value14 = dependencies[7];
      const imported7 = metroRequire(value14);
      const get_SCENE_HEIGHT = imported7.SCENE_HEIGHT;
      value13.height = get_SCENE_HEIGHT;
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value13.borderWidth = get_hairlineWidth;
      value10.stage = value13;
      const value15 = {flex: 1};
      value10.web = value15;
      const value16 = {position: "absolute", top: 0, right: 0, bottom: 0, left: 0, alignItems: "center", justifyContent: "center"};
      value10.loadingOverlay = value16;
      const value17 = {fontSize: 12};
      value10.loadingText = value17;
      const value18 = {fontSize: 12};
      value10.hint = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[16] = value19;
      return void 0;
    }, env);
  }

  // F14310 · claimScene3dSlot
  function make14310(env) {
    return H.capture(function claimScene3dSlot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arguments[1];
      r1 = void 0;
      if (!(!(r4 === r1))) {
        r2 = env;
        r4 = r2[6];
      }
      r3 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Number");
      r2 = r5.isFinite;
      r2 = Reflect.apply(r2, r5, [r3]);
      if (r2) {
        r0 = 0;
        r2 = r3 >= r0;
      }
      if (r2) {
        r2 = r3 < r4;
      }
      return r2;
    }, env);
  }

  // F14311 · acquireScene3dSlot
  function make14311(env) {
    return H.capture(function acquireScene3dSlot() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = r4[12];
      r1 = r4[6];
      r5 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r5 = Reflect.apply(r5, r6, [r2]);
      if (r5) {
        r0 = 0;
        r5 = r2 >= r0;
      }
      if (r5) {
        r5 = r2 < r1;
      }
      if (!(r5)) {
        r1 = false;
        return r1;
      }
      r1 = r4[12];
      r0 = 1;
      r0 = r1 + r0;
      r4[12] = r0;
      r1 = true;
      return r1;
    }, env);
  }

  // F14312 · releaseScene3dSlot
  function make14312(env) {
    return H.capture(function releaseScene3dSlot() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[12];
      r0 = 0;
      if (!(!(r1 > r0))) {
        r0 = 1;
        r0 = r1 - r0;
        r2[12] = r0;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F14313 · scene3dGeometryArgs
  function make14313(env) {
    return H.capture(function scene3dGeometryArgs(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = arg2;
      r8 = globalThis;
      r5 = H.globalValue("Array");
      r4 = r5.isArray;
      r4 = Reflect.apply(r4, r5, [r6]);
      r5 = r6;
      if (!(r4)) {
        r2 = void 0;
        if (!(r6 === r2)) {
          r4 = [];
          r4[0] = r6;
        } else {
          r4 = [];
        }
        r5 = r4;
      }
      r4 = r5[0];
      r0 = 1;
      r2 = void 0;
      r7 = r0;
      if (!(r4 === r2)) {
        r9 = H.globalValue("Number");
        r6 = r9.isFinite;
        r6 = Reflect.apply(r6, r9, [r4]);
        r7 = r0;
        if (r6) {
          r1 = 0;
          r3 = r4 > r1;
          r7 = r0;
          if (r3) {
            r7 = r4;
          }
        }
      }
      r9 = arg1;
      r10 = r5[1];
      r4 = "box";
      r11 = r7;
      if (!(r9 === r4)) {
        r0 = 2;
        r11 = r7 * r0;
      }
      r6 = r11;
      if (!(r10 === r2)) {
        r13 = H.globalValue("Number");
        r12 = r13.isFinite;
        r12 = Reflect.apply(r12, r13, [r10]);
        r6 = r11;
        if (r12) {
          r0 = 0;
          r6 = r11;
          if (!(!(r10 > r0))) {
            r6 = r10;
          }
        }
      }
      if (!(r4 === r9)) {
        r4 = "torus";
        if (!(r4 === r9)) {
          r4 = "sphere";
          if (!(r4 === r9)) {
            r4 = "cone";
            if (!(r4 === r9)) {
              r4 = "cylinder";
              if (!(r4 === r9)) {
                r4 = [];
                r4[0] = r7;
                return r4;
              }
            }
            r4 = [];
            r4[0] = r7;
            r4[1] = r6;
            return r4;
          }
          r4 = [];
          r4[0] = r7;
          return r4;
        }
        r4 = [];
        r4[0] = r7;
        r10 = r5[1];
        r0 = 0.4;
        r1 = r7 * r0;
        r9 = r1;
        if (!(r10 === r2)) {
          r12 = H.globalValue("Number");
          r11 = r12.isFinite;
          r11 = Reflect.apply(r11, r12, [r10]);
          r9 = r1;
          if (r11) {
            r0 = 0;
            r9 = r1;
            if (!(!(r10 > r0))) {
              r9 = r10;
            }
          }
        }
        r4[1] = r9;
        return r4;
      }
      r4 = [];
      r4[0] = r7;
      r4[1] = r6;
      r6 = r5[2];
      r5 = r7;
      if (!(r6 === r2)) {
        r9 = H.globalValue("Number");
        r8 = r9.isFinite;
        r8 = Reflect.apply(r8, r9, [r6]);
        r5 = r7;
        if (r8) {
          r0 = 0;
          r5 = r7;
          if (!(!(r6 > r0))) {
            r5 = r6;
          }
        }
      }
      r4[2] = r5;
      return r4;
    }, env);
  }

  // F14314 · buildScene3dPageConfig
  function make14314(env) {
    return H.capture(function buildScene3dPageConfig(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r8 = env;
      r6 = arg1;
      r9 = arg2;
      r7 = r8[0];
      r5 = r8[1];
      r3 = r5[7];
      r0 = void 0;
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = r3.readSceneBackground;
      r10 = Reflect.apply(r3, r0, [r6]);
      r1 = null;
      if (!(!(r10 == r1))) {
        r3 = r5[7];
        r3 = Reflect.apply(r7, r0, [r3]);
        r4 = r3.isSceneHexColor;
        r3 = r9.background;
        r3 = Reflect.apply(r4, r0, [r3]);
        if (!(r3)) {
          r3 = r8[11];
        } else {
          r3 = r9.background;
        }
        r10 = r3;
      }
      r3 = r5[7];
      r3 = Reflect.apply(r7, r0, [r3]);
      r4 = r3.isSceneHexColor;
      r3 = r9.accent;
      r3 = Reflect.apply(r4, r0, [r3]);
      if (!(r3)) {
        r3 = r8[10];
      } else {
        r3 = r9.accent;
      }
      r4 = H.scope(env);
      r4[0] = r3;
      r3 = {background: null, ambient: null, light: null, meshes: null};
      r3.background = r10;
      r10 = r5[7];
      r10 = Reflect.apply(r7, r0, [r10]);
      r10 = r10.readSceneAmbient;
      r10 = Reflect.apply(r10, r0, [r6]);
      r3.ambient = r10;
      r9 = r9.dark;
      if (!(r9)) {
        r1 = r8[9];
      } else {
        r1 = r8[8];
      }
      r3.light = r1;
      r5 = r5[7];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = r5.readSceneMeshes;
      r6 = Reflect.apply(r5, r0, [r6]);
      r5 = r6.map;
      r4 = make25076(r4);
      r4 = Reflect.apply(r5, r6, [r4]);
      r3.meshes = r4;
      return r3;
    }, env);
  }

  // F14315 · scriptSafe
  function make14315(env) {
    return H.capture(function scriptSafe(arg1) {
      const get_replace = arg1.replace;
      const value = new RegExp("<\\/script", "gi");
      const value2 = Reflect.apply(get_replace, arg1, [value, "<\\/script"]);
      const get_replace2 = value2.replace;
      const value3 = new RegExp("\\u2028", "g");
      const value4 = Reflect.apply(get_replace2, value2, [value3, "\\u2028"]);
      const get_replace3 = value4.replace;
      const value5 = new RegExp("\\u2029", "g");
      return Reflect.apply(get_replace3, value4, [value5, "\\u2029"]);
    }, env);
  }

  // F14316 · scene3dPageHtml
  function make14316(env) {
    return H.capture(function scene3dPageHtml(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r1 = env;
      r7 = arg1;
      r3 = r1[0];
      r2 = r1[1];
      r4 = r2[7];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r5 = r4.isSceneHexColor;
      r4 = r7.background;
      r4 = Reflect.apply(r5, r0, [r4]);
      if (!(r4)) {
        r8 = r1[11];
      } else {
        r8 = r7.background;
      }
      r1 = globalThis;
      r6 = H.globalValue("JSON");
      r5 = r6.stringify;
      r4 = {};
      r16 = r4;
      r15 = r7;
      r7 = H.spread(r16, r15);
      H.own(r4, "background", r8);
      r6 = Reflect.apply(r5, r6, [r4]);
      r5 = r6.replace;
      r9 = "<\\/script";
      r4 = new RegExp("<\\/script", "gi");
      r7 = Reflect.apply(r5, r6, [r4, r9]);
      r5 = r7.replace;
      r6 = "\\u2028";
      r4 = new RegExp("\\u2028", "g");
      r10 = Reflect.apply(r5, r7, [r4, r6]);
      r7 = r10.replace;
      r5 = "\\u2029";
      r4 = new RegExp("\\u2029", "g");
      r12 = Reflect.apply(r7, r10, [r4, r5]);
      r2 = r2[6];
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.THREE_SOURCE;
      r3 = r4.replace;
      r2 = new RegExp("<\\/script", "gi");
      r4 = Reflect.apply(r3, r4, [r2, r9]);
      r3 = r4.replace;
      r2 = new RegExp("\\u2028", "g");
      r4 = Reflect.apply(r3, r4, [r2, r6]);
      r3 = r4.replace;
      r2 = new RegExp("\\u2029", "g");
      r14 = Reflect.apply(r3, r4, [r2, r5]);
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r11 = H.text[31];
      r13 = "</script>\n<script>\n(function () {\n  var stage = document.getElementById('stage');\n  var CONFIG = ";
      r15 = "}\n#stage{position:fixed;left:0;top:0;right:0;bottom:0;touch-action:pan-y;-webkit-user-select:none;user-select:none}\n#stage canvas{display:block;width:100%!important;height:100%!important}\n</style>\n</head>\n<body>\n<div id=\"stage\"></div>\n<script>";
      r17 = "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no\">\n<style>\nhtml,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:";
      r16 = r8;
      r1 = Reflect.apply(r5, r17, [r16, r15, r14, r13, r12, r11]);
      return r1;
    }, env);
  }

  // F14317 · GenuiScene3dWebgl
  function make14317(env) {
    return H.capture(function GenuiScene3dWebgl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      r12 = env;
      r16 = H.scope(env);
      r10 = arg1;
      r13 = r10.node;
      r16[0] = r13;
      r1 = void 0;
      r16[1] = r1;
      r16[2] = r1;
      r16[3] = r1;
      r16[4] = r1;
      r16[5] = r1;
      r16[6] = r1;
      r16[7] = r1;
      r16[8] = r1;
      r16[9] = r1;
      r16[10] = r1;
      r11 = r12[0];
      r10 = r12[1];
      r14 = r10[8];
      r14 = Reflect.apply(r11, r1, [r14]);
      r14 = r14.useTheme;
      r14 = Reflect.apply(r14, r1, []);
      r15 = r14.mode;
      r16[1] = r15;
      r24 = r14.colors;
      r16[2] = r24;
      r14 = r10[9];
      r14 = Reflect.apply(r11, r1, [r14]);
      r14 = r14.useT;
      r22 = Reflect.apply(r14, r1, []);
      r17 = r12[2];
      r14 = r17.useState;
      r3 = false;
      r14 = Reflect.apply(r14, r1, [r3]);
      r20 = r14;
      r18 = H.begin(r20);
      r14 = r20;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r14 = r18;
      r2 = r14 === r1;
      r14 = void 0;
      if (!(r2)) {
        r14 = r19;
      }
      r16[3] = r14;
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
        r21 = r18;
        r4 = r21 === r1;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r20;
          r2 = r4;
        }
      }
      r16[4] = r19;
      if (!(r2)) {
        H.close(r18, false);
      }
      r18 = r17.useState;
      r8 = true;
      r19 = Reflect.apply(r18, r1, [r8]);
      r20 = r19;
      r18 = H.begin(r20);
      r19 = r20;
      step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
      r21 = r18;
      r2 = r21 === r1;
      r28 = void 0;
      if (!(r2)) {
        r28 = r19;
      }
      r19 = void 0;
      if (!(r2)) {
        step = H.next(r18); if (step) { r20 = step.value; } else { r18 = r20 = void 0; };
        r21 = r18;
        r4 = r21 === r1;
        r19 = void 0;
        r2 = r4;
        if (!(r4)) {
          r19 = r20;
          r2 = r4;
        }
      }
      r16[5] = r19;
      if (!(r2)) {
        H.close(r18, false);
      }
      r19 = r17.useMemo;
      r18 = [];
      r18[0] = r13;
      r20 = r24.background;
      r18[1] = r20;
      r20 = r24.accent;
      r18[2] = r20;
      r18[3] = r15;
      r15 = make25077(r16);
      r32 = Reflect.apply(r19, r1, [r15, r18]);
      r16[6] = r32;
      r19 = r17.useMemo;
      r18 = [];
      r18[0] = r32;
      r15 = make25078(r16);
      r34 = Reflect.apply(r19, r1, [r15, r18]);
      r15 = r10[10];
      r15 = Reflect.apply(r11, r1, [r15]);
      r18 = r15.asString;
      r15 = r13.props;
      r15 = r15.title;
      r25 = Reflect.apply(r18, r1, [r15]);
      r15 = r32.meshes;
      r15 = r15.length;
      r0 = 0;
      r4 = r15 > r0;
      r16[7] = r4;
      r15 = r17.useRef;
      r2 = null;
      r15 = Reflect.apply(r15, r1, [r2]);
      r16[8] = r15;
      r18 = r15.current;
      if (!(!(r18 === r2))) {
        r5 = r4;
        if (r5) {
          r6 = r12[12];
          r7 = r12[6];
          r18 = globalThis;
          r19 = H.globalValue("Number");
          r18 = r19.isFinite;
          r18 = Reflect.apply(r18, r19, [r6]);
          if (r18) {
            r18 = r6 >= r0;
          }
          if (r18) {
            r18 = r6 < r7;
          }
          r3 = false;
          if (r18) {
            r7 = r12[12];
            r0 = 1;
            r0 = r7 + r0;
            r12[12] = r0;
            r3 = true;
          }
          r5 = r3;
        }
        r18 = {held: null};
        r18.held = r5;
        r15.current = r18;
      }
      r18 = r17.useRef;
      r18 = Reflect.apply(r18, r1, [r2]);
      r16[9] = r18;
      r20 = r17.useCallback;
      r19 = [];
      r18 = make25079(r16);
      r19 = Reflect.apply(r20, r1, [r18, r19]);
      r16[10] = r19;
      r21 = r17.useEffect;
      r20 = [];
      r20[0] = r4;
      r20[1] = r14;
      r20[2] = r19;
      r18 = make25080(r16);
      r18 = Reflect.apply(r21, r1, [r18, r20]);
      r21 = r17.useEffect;
      r20 = [];
      r20[0] = r14;
      r20[1] = r4;
      r18 = make25081(r16);
      r18 = Reflect.apply(r21, r1, [r18, r20]);
      r21 = r17.useEffect;
      r20 = [];
      r18 = make25082(r16);
      r18 = Reflect.apply(r21, r1, [r18, r20]);
      r21 = r17.useCallback;
      r20 = [];
      r20[0] = r19;
      r18 = make25083(r16);
      r31 = Reflect.apply(r21, r1, [r18, r20]);
      r18 = r17.useCallback;
      r17 = [];
      r17[0] = r19;
      r16 = make25084(r16);
      r30 = Reflect.apply(r18, r1, [r16, r17]);
      r15 = r15.current;
      r15 = r15.held;
      if (r15) {
        if (!(r14)) {
          if (r4) {
            r18 = r12[5];
            r16 = r18.jsxs;
            r27 = r12[3];
            r15 = r27.View;
            r14 = {style: null, children: null};
            r21 = r12[16];
            r17 = r21.wrap;
            r14.style = r17;
            r19 = null;
            if (r25) {
              r23 = r18.jsx;
              r17 = r12[4];
              r20 = r17.default;
              r17 = {style: null, children: null};
              r29 = r21.title;
              r26 = [];
              r26[0] = r29;
              r29 = {color: null};
              r33 = r24.text;
              r29.color = r33;
              r26[1] = r29;
              r17.style = r26;
              r17.children = r25;
              r19 = Reflect.apply(r23, r1, [r20, r17]);
            }
            r17 = [];
            r17[0] = r19;
            r23 = r18.jsxs;
            r20 = r27.View;
            r19 = {style: null, children: null};
            r26 = r21.stage;
            r25 = [];
            r25[0] = r26;
            r26 = {borderColor: null};
            r29 = r24.border;
            r26.borderColor = r29;
            r25[1] = r26;
            r19.style = r25;
            r29 = r18.jsx;
            r25 = r10[11];
            r25 = Reflect.apply(r11, r1, [r25]);
            r26 = r25.WebView;
            r25 = {source: null, originWhitelist: null, javaScriptEnabled: true, domStorageEnabled: false, setSupportMultipleWindows: false, scrollEnabled: false, nestedScrollEnabled: true, overScrollMode: "never", showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, onMessage: null, onError: null, onHttpError: null, style: null};
            r33 = {html: null};
            r33.html = r34;
            r25.source = r33;
            r33 = ["*"];
            r25.originWhitelist = r33;
            r25.onMessage = r31;
            r25.onError = r30;
            r25.onHttpError = r30;
            r31 = r21.web;
            r30 = [];
            r30[0] = r31;
            r31 = {backgroundColor: null};
            r32 = r32.background;
            r31.backgroundColor = r32;
            r30[1] = r31;
            r25.style = r30;
            r26 = Reflect.apply(r29, r1, [r26, r25]);
            r25 = [];
            r25[0] = r26;
            r26 = null;
            if (r28) {
              r29 = r18.jsx;
              r28 = r27.View;
              r27 = {pointerEvents: "none", style: null, children: null};
              r30 = r21.loadingOverlay;
              r27.style = r30;
              r32 = r18.jsx;
              r30 = r12[4];
              r31 = r30.default;
              r30 = {style: null, children: null};
              r34 = r21.loadingText;
              r33 = [];
              r33[0] = r34;
              r34 = {color: null};
              r35 = r24.textMuted;
              r34.color = r35;
              r33[1] = r34;
              r30.style = r33;
              r33 = "common.loading";
              r33 = Reflect.apply(r22, r1, [r33]);
              r30.children = r33;
              r30 = Reflect.apply(r32, r1, [r31, r30]);
              r27.children = r30;
              r26 = Reflect.apply(r29, r1, [r28, r27]);
            }
            r25[1] = r26;
            r19.children = r25;
            r19 = Reflect.apply(r23, r1, [r20, r19]);
            r17[1] = r19;
            r20 = r18.jsx;
            r18 = r12[4];
            r19 = r18.default;
            r18 = {style: null, children: null};
            r23 = r21.hint;
            r21 = [];
            r21[0] = r23;
            r23 = {color: null};
            r24 = r24.textMuted;
            r23.color = r24;
            r21[1] = r23;
            r18.style = r21;
            r21 = "genui.scene3dHint";
            r21 = Reflect.apply(r22, r1, [r21]);
            r18.children = r21;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r17[2] = r18;
            r14.children = r17;
            r14 = Reflect.apply(r16, r1, [r15, r14]);
            return r14;
          }
        }
      }
      r12 = r12[5];
      r12 = r12.jsx;
      r10 = r10[7];
      r10 = Reflect.apply(r11, r1, [r10]);
      r11 = r10.GenuiScene3d;
      r10 = {node: null};
      r10.node = r13;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      return r10;
    }, env);
  }

  // F25076
  function make25076(env) {
    return H.capture(function fn25076(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r1 = env;
      r3 = r1[0];
      r1 = {shape: null, color: null, args: null, position: null, rotation: null, scale: null};
      r4 = r2.shape;
      r1.shape = r4;
      r4 = r2.color;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r3;
      }
      r3 = env.p;
      r1.color = r4;
      r5 = r3[13];
      r4 = r2.shape;
      r3 = r2.size;
      r0 = void 0;
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r1.args = r3;
      r3 = r2.position;
      r1.position = r3;
      r3 = r2.rotation;
      r1.rotation = r3;
      r2 = r2.scale;
      r1.scale = r2;
      return r1;
    }, env);
  }

  // F25077
  function make25077(env) {
    return H.capture(function fn25077() {
      const get_p = env.p;
      const value = get_p[14];
      const value2 = env[0];
      const value3 = {background: null, accent: null, dark: null};
      const value4 = env[2];
      const get_background = value4.background;
      value3.background = get_background;
      const get_accent = value4.accent;
      value3.accent = get_accent;
      const value5 = env[1];
      const value6 = value5 === "dark";
      value3.dark = value6;
      return value(value2, value3);
    }, env);
  }

  // F25078
  function make25078(env) {
    return H.capture(function fn25078() {
      const get_p = env.p;
      const value = get_p[15];
      const value2 = env[6];
      return value(value2);
    }, env);
  }

  // F25079
  function make25079(env) {
    return H.capture(function fn25079() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r2 = r2[9];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearTimeout");
        r3 = r2.current;
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r2.current = r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F25080
  function make25080(env) {
    return H.capture(function fn25080() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = r2[7];
      if (r0) {
        r3 = r2[3];
        if (!(r3)) {
          r4 = r2[9];
          r3 = globalThis;
          r5 = H.globalValue("setTimeout");
          r3 = env.p;
          r1 = r3[7];
          r0 = void 0;
          r3 = make32987(r2);
          r3 = Reflect.apply(r5, r0, [r3, r1]);
          r4.current = r3;
          r2 = r2[10];
          return r2;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25081
  function make25081(env) {
    return H.capture(function fn25081() {
      var r0, r1, r2, r3;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = r2[3];
            if (r3) { block = 17; continue; }
            r1 = r2[7];
            if (r1) { block = 87; continue; }
          case 17:
            r2 = r2[8];
            r3 = r2.current;
            r1 = null;
            if (r3 === r1) { block = 87; continue; }
            r3 = r2.current;
            r3 = r3.held;
            if (!r3) { block = 87; continue; }
            r3 = env.p;
            r1 = r3[12];
            r0 = 0;
            if (!(r1 > r0)) { block = 70; continue; }
            r0 = 1;
            r0 = r1 - r0;
            r3[12] = r0;
          case 70:
            r2 = r2.current;
            r1 = false;
            r2.held = r1;
            r1 = void 0;
            return r1;
          case 87:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F25082
  function make25082(env) {
    return H.capture(function fn25082() {
      return make32988(env);
    }, env);
  }

  // F25083
  function make25083(env) {
    return H.capture(function fn25083(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = {};
              handler = 124;
              r1 = arg1;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r1 = r1.nativeEvent;
              r1 = r1.data;
              r0 = Reflect.apply(r2, r3, [r1]);
              handler = -1;
              r1 = env;
              r2 = r0;
              r3 = r2.type;
              r2 = "ready";
              if (r3 === r2) { block = 101; continue; }
              r2 = r0.type;
              r0 = "error";
              if (!(r2 === r0)) { block = 97; continue; }
              r2 = r1[5];
              r0 = false;
              r3 = void 0;
              r0 = Reflect.apply(r2, r3, [r0]);
              r0 = r1[10];
              r0 = Reflect.apply(r0, r3, []);
              r2 = r1[4];
              r0 = true;
              r0 = Reflect.apply(r2, r3, [r0]);
            case 97:
              handler = -1;
              r0 = void 0;
              return r0;
            case 101:
              handler = -1;
              r3 = r1[5];
              r2 = false;
              r0 = void 0;
              r2 = Reflect.apply(r3, r0, [r2]);
              r1 = r1[10];
              r1 = Reflect.apply(r1, r0, []);
              return r0;
            case 124:
              handler = -1;
              r0 = caught;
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

  // F25084
  function make25084(env) {
    return H.capture(function fn25084() {
      const value = env[5];
      value(false);
      const value2 = env[10];
      value2();
      const value3 = env[4];
      value3(true);
      return void 0;
    }, env);
  }

  // F32987
  function make32987(env) {
    return H.capture(function fn32987() {
      const value = env[4];
      return value(true);
    }, env);
  }

  // F32988
  function make32988(env) {
    return H.capture(function fn32988() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[8];
      r3 = r2.current;
      r1 = null;
      if (!(r3 === r1)) {
        r3 = r2.current;
        r3 = r3.held;
        if (r3) {
          r3 = env.p;
          r1 = r3[12];
          r0 = 0;
          if (!(!(r1 > r0))) {
            r0 = 1;
            r0 = r1 - r0;
            r3[12] = r0;
          }
          r2 = r2.current;
          r1 = false;
          r2.held = r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2022(void 0);
};
