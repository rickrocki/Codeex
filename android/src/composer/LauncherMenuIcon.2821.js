// Metro 2821 · LauncherMenuIcon
module.exports = function(H) {
  // F2822
  function make2822(env) {
    return H.capture(function module2821(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LauncherMenuIcon = make18423(scope);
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
      const value8 = {camera: null, media: null, file: null, goal: null, plan: null, feedback: null, compact: null, permission: null, export: null};
      value8.camera = make18424(scope);
      value8.media = make18425(scope);
      value8.file = make18426(scope);
      value8.goal = make18427(scope);
      value8.plan = make18428(scope);
      value8.feedback = make18429(scope);
      value8.compact = make18430(scope);
      value8.permission = make18431(scope);
      value8.export = make18432(scope);
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F18423 · LauncherMenuIcon
  function make18423(env) {
    return H.capture(function LauncherMenuIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r5 = r4[0];
            r3 = r4[1];
            r3 = r3[5];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 6;
            r5 = Reflect.apply(r3, r1, [r0]);
            r6 = r7.name;
            r3 = r7.size;
            r9 = r7.color;
            r7 = 16;
            if (r3 === r1) { block = 63; continue; }
            r7 = r3;
          case 63:
            r3 = r4[4];
            r8 = r3[r6];
            if (r8) { block = 78; continue; }
            r2 = null;
            return r2;
          case 78:
            r3 = r5[0];
            if (!(r3 === r9)) { block = 100; continue; }
            r3 = r5[1];
            if (!(r3 === r8)) { block = 100; continue; }
            r6 = r5[2];
            block = 128; continue;
          case 100:
            r3 = Reflect.apply(r8, r1, [r9]);
            r0 = 0;
            r5[r0] = r9;
            r0 = 1;
            r5[r0] = r8;
            r0 = 2;
            r5[r0] = r3;
            r6 = r3;
          case 128:
            r3 = r5[3];
            if (!(r3 === r7)) { block = 150; continue; }
            r3 = r5[4];
            if (!(r3 === r6)) { block = 150; continue; }
            r3 = r5[5];
            block = 220; continue;
          case 150:
            r8 = r4[3];
            r9 = r8.jsx;
            r4 = r4[2];
            r8 = r4.default;
            r4 = {width: null, height: null, viewBox: "0 0 16 16", fill: "none", children: null};
            r4.width = r7;
            r4.height = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 3;
            r5[r0] = r7;
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r4;
            r3 = r4;
          case 220:
            return r3;
        }
      }
    }, env);
  }

  // F18424 · camera
  function make18424(env) {
    return H.capture(function camera(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M5.9 4.3L6.6 3.1C6.78 2.79 7.11 2.6 7.47 2.6H8.53C8.89 2.6 9.22 2.79 9.4 3.1L10.1 4.3H13.1C13.76 4.3 14.3 4.84 14.3 5.5V12.4C14.3 13.06 13.76 13.6 13.1 13.6H2.9C2.24 13.6 1.7 13.06 1.7 12.4V5.5C1.7 4.84 2.24 4.3 2.9 4.3H5.9Z", stroke: null, strokeWidth: 1.4, strokeLinejoin: "round"};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M8 11.1C9.43594 11.1 10.6 9.93594 10.6 8.5C10.6 7.06406 9.43594 5.9 8 5.9C6.56406 5.9 5.4 7.06406 5.4 8.5C5.4 9.93594 6.56406 11.1 8 11.1Z", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  // F18425 · media
  function make18425(env) {
    return H.capture(function media(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M3.75 2.25H12.25C13.0784 2.25 13.75 2.92157 13.75 3.75V12.25C13.75 13.0784 13.0784 13.75 12.25 13.75H3.75C2.92157 13.75 2.25 13.0784 2.25 12.25V3.75C2.25 2.92157 2.92157 2.25 3.75 2.25Z", stroke: null, strokeWidth: 1.4};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M6.6 4.9C7.05228 4.9 7.41935 5.26706 7.41935 5.71935C7.41935 6.17163 7.05228 6.5387 6.6 6.5387C6.14772 6.5387 5.78065 6.17163 5.78065 5.71935C5.78065 5.26706 6.14772 4.9 6.6 4.9Z", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      const get_jsx3 = value.jsx;
      const get_Path3 = value3.Path;
      const value9 = {d: "M2.6 11.4L6.4 7.6L9.1 10.3", stroke: null, strokeWidth: 1.4};
      value9.stroke = arg1;
      const value10 = get_jsx3(get_Path3, value9);
      value6[2] = value10;
      const get_jsx4 = value.jsx;
      const get_Path4 = value3.Path;
      const value11 = {d: "M8.1 9.3L10.3 7.1L13.4 10.2", stroke: null, strokeWidth: 1.4};
      value11.stroke = arg1;
      const value12 = get_jsx4(get_Path4, value11);
      value6[3] = value12;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  // F18426 · file
  function make18426(env) {
    return H.capture(function file(arg1) {
      const value = env[3];
      const get_jsx = value.jsx;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx2 = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M12.75 4.5V9.5C12.75 10.7598 12.2496 11.968 11.3588 12.8588C10.468 13.7496 9.25978 14.25 8 14.25C6.74022 14.25 5.53204 13.7496 4.64124 12.8588C3.75045 11.968 3.25 10.7598 3.25 9.5V5C3.25 4.13805 3.59241 3.3114 4.2019 2.7019C4.8114 2.09241 5.63805 1.75 6.5 1.75C7.36195 1.75 8.1886 2.09241 8.7981 2.7019C9.40759 3.3114 9.75 4.13805 9.75 5V9.5C9.75 9.96413 9.56563 10.4092 9.23744 10.7374C8.90925 11.0656 8.46413 11.25 8 11.25C7.53587 11.25 7.09075 11.0656 6.76256 10.7374C6.43437 10.4092 6.25 9.96413 6.25 9.5V5.5", stroke: null, strokeWidth: 1.4};
      value4.stroke = arg1;
      const value5 = get_jsx2(get_Path, value4);
      value2.children = value5;
      return get_jsx(get_Fragment, value2);
    }, env);
  }

  // F18427 · goal
  function make18427(env) {
    return H.capture(function goal(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M14.5001 8C14.5 9.28552 14.1188 10.5422 13.4045 11.611C12.6903 12.6799 11.6752 13.5129 10.4875 14.0049C9.29982 14.4968 7.99295 14.6255 6.73212 14.3747C5.4713 14.124 4.31314 13.505 3.4041 12.596C2.49514 11.687 1.87614 10.5288 1.62537 9.26798C1.37459 8.00716 1.50331 6.70028 1.99525 5.51261C2.48719 4.32494 3.32025 3.30981 4.3891 2.59557C5.45795 1.88134 6.71458 1.50008 8.0001 1.5", stroke: null, strokeWidth: 1.4};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M11.5 8C11.5001 8.69227 11.2948 9.36901 10.9102 9.94463C10.5257 10.5202 9.97901 10.9689 9.33944 11.2338C8.69986 11.4987 7.99609 11.5681 7.31712 11.433C6.63816 11.2979 6.01449 10.9645 5.52501 10.475C5.03548 9.98552 4.70209 9.36185 4.56702 8.68289C4.43195 8.00392 4.50127 7.30015 4.76619 6.66057C5.03112 6.021 5.47976 5.47436 6.05538 5.08978C6.631 4.70519 7.30774 4.49995 8.00001 4.5", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      const get_jsx3 = value.jsx;
      const get_Path3 = value3.Path;
      const value9 = {d: "M8.00024 7.99976L11.2 4.80005", stroke: null, strokeWidth: 1.4};
      value9.stroke = arg1;
      const value10 = get_jsx3(get_Path3, value9);
      value6[2] = value10;
      const get_jsx4 = value.jsx;
      const get_Path4 = value3.Path;
      const value11 = {d: "M12.4719 5.62245C12.4246 5.66972 12.3569 5.69025 12.2913 5.67715L10.7814 5.37555C10.7022 5.35972 10.6402 5.29781 10.6244 5.2186L10.3228 3.70866C10.3097 3.6431 10.3302 3.57533 10.3775 3.52806L12.1826 1.723C12.2863 1.61929 12.4627 1.65879 12.5122 1.79684L12.9271 2.95225C12.9472 3.00847 12.9915 3.05272 13.0477 3.07291L14.2031 3.48774C14.3412 3.5373 14.3807 3.71368 14.277 3.81739L12.4719 5.62245Z", stroke: null, strokeWidth: 1.4};
      value11.stroke = arg1;
      const value12 = get_jsx4(get_Path4, value11);
      value6[3] = value12;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  // F18428 · plan
  function make18428(env) {
    return H.capture(function plan(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M4.9375 5.90295H11.0625", stroke: null, strokeWidth: 1.4};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M4.9375 9.02991H8.27841", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      const get_jsx3 = value.jsx;
      const get_Path3 = value3.Path;
      const value9 = {d: "M12.5 1.32617C13.3039 1.32617 14 1.95171 14 2.77637V7.61328L13 8.68164V2.77637C13 2.55186 12.8007 2.32617 12.5 2.32617H3.5C3.1993 2.32617 3 2.55186 3 2.77637V13.2246C3.00044 13.4489 3.19963 13.6738 3.5 13.6738H8.32812L7.39258 14.6738H3.5C2.69637 14.6738 2.00042 14.0489 2 13.2246V2.77637C2 1.95171 2.69613 1.32617 3.5 1.32617H12.5Z", fill: null, stroke: null, strokeWidth: 1.4};
      value9.fill = arg1;
      value9.stroke = arg1;
      const value10 = get_jsx3(get_Path3, value9);
      value6[2] = value10;
      const get_jsx4 = value.jsx;
      const get_Path4 = value3.Path;
      const value11 = {d: "M8.97212 14.3693C9.17511 14.5723 9.37811 14.7753 9.5811 14.9783C9.67012 14.8953 9.75914 14.8123 9.84815 14.7293C11.4505 13.2352 13.0528 11.7411 14.6551 10.247C14.7441 10.164 14.8331 10.081 14.9221 9.99803C14.5989 9.6748 14.2756 9.35157 13.9524 9.02834C13.8694 9.11736 13.7864 9.20637 13.7034 9.29539C12.2093 10.8977 10.7152 12.5 9.22113 14.1023C9.13813 14.1913 9.05513 14.2803 8.97212 14.3693Z", fill: null, stroke: null, strokeWidth: 1.4};
      value11.fill = arg1;
      value11.stroke = arg1;
      const value12 = get_jsx4(get_Path4, value11);
      value6[3] = value12;
      const get_jsx5 = value.jsx;
      const get_Path5 = value3.Path;
      const value13 = {d: "M11.6323 13.7841C11.6323 14.0395 11.6323 14.295 11.6323 14.5504C11.6812 14.5523 11.7301 14.5543 11.779 14.5562C12.659 14.5913 13.539 14.6263 14.419 14.6614C14.4679 14.6633 14.5168 14.6653 14.5657 14.6672C14.5657 14.3339 14.5657 14.0006 14.5657 13.6672C14.5168 13.6692 14.4679 13.6711 14.419 13.6731C13.539 13.7081 12.659 13.7432 11.779 13.7783C11.7301 13.7802 11.6812 13.7821 11.6323 13.7841Z", fill: null, stroke: null, strokeWidth: 1.4};
      value13.fill = arg1;
      value13.stroke = arg1;
      const value14 = get_jsx5(get_Path5, value13);
      value6[4] = value14;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  // F18429 · feedback
  function make18429(env) {
    return H.capture(function feedback(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M4.74024 9.11029L1.82882 7.79865C1.75022 7.76323 1.75026 7.65161 1.82889 7.61626L12.9665 2.60943C13.0354 2.57846 13.1125 2.63213 13.1073 2.70749L12.3914 13.1388C12.3864 13.2117 12.3073 13.2548 12.2433 13.2194L6.12677 9.83657", stroke: null, strokeWidth: 1.4};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M8.44336 11.0825L6.2832 13.2843C6.22048 13.3482 6.11182 13.3038 6.11182 13.2143V9.86772C6.11182 9.84165 6.122 9.8166 6.1402 9.79793L12.972 2.78748", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  // F18430 · compact
  function make18430(env) {
    return H.capture(function compact(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M8 14.5C11.5899 14.5 14.5 11.5899 14.5 8C14.5 4.41015 11.5899 1.5 8 1.5C4.41015 1.5 1.5 4.41015 1.5 8C1.5 11.5899 4.41015 14.5 8 14.5Z", stroke: null, strokeWidth: 1.4, opacity: 0.35};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M8 1.5C8.85359 1.5 9.69883 1.66813 10.4874 1.99478C11.2761 2.32144 11.9926 2.80022 12.5962 3.40381C13.1998 4.00739 13.6786 4.72394 14.0052 5.51256C14.3319 6.30117 14.5 7.14641 14.5 8", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  // F18431 · permission
  function make18431(env) {
    return H.capture(function permission(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M6.59624 2.14853C7.50155 1.80917 8.49914 1.80919 9.40444 2.14859L13.9245 3.84317V7.11961C13.9245 11.6089 10.5565 13.5975 8.00035 14.5779C5.44423 13.5975 2.07544 11.6089 2.07544 7.11961V3.84317L6.59624 2.14853Z", stroke: null, strokeLinejoin: "round", strokeWidth: 1.4};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M8 4.39209V9.89209", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      const get_jsx3 = value.jsx;
      const get_Path3 = value3.Path;
      const value9 = {d: "M8 10.8081V11.8081", stroke: null, strokeWidth: 1.4};
      value9.stroke = arg1;
      const value10 = get_jsx3(get_Path3, value9);
      value6[2] = value10;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  // F18432 · export
  function make18432(env) {
    return H.capture(function fn18432(arg1) {
      const value = env[3];
      const get_jsxs = value.jsxs;
      const get_Fragment = value.Fragment;
      const value2 = {children: null};
      const get_jsx = value.jsx;
      const value3 = env[2];
      const get_Path = value3.Path;
      const value4 = {d: "M8 1.95317V10.0469", stroke: null, strokeWidth: 1.4};
      value4.stroke = arg1;
      const value5 = get_jsx(get_Path, value4);
      const value6 = [];
      value6[0] = value5;
      const get_jsx2 = value.jsx;
      const get_Path2 = value3.Path;
      const value7 = {d: "M4.25 6.29688L8 10.0469L11.75 6.29688", stroke: null, strokeWidth: 1.4};
      value7.stroke = arg1;
      const value8 = get_jsx2(get_Path2, value7);
      value6[1] = value8;
      const get_jsx3 = value.jsx;
      const get_Path3 = value3.Path;
      const value9 = {d: "M1.5 10.0469V13.158C1.5 13.3937 1.60536 13.6198 1.79289 13.7865C1.98043 13.9532 2.23478 14.0469 2.5 14.0469H13.5C13.7652 14.0469 14.0196 13.9532 14.2071 13.7865C14.3946 13.6198 14.5 13.3937 14.5 13.158V10.0469", stroke: null, strokeWidth: 1.4};
      value9.stroke = arg1;
      const value10 = get_jsx3(get_Path3, value9);
      value6[2] = value10;
      value2.children = value6;
      return get_jsxs(get_Fragment, value2);
    }, env);
  }

  return make2822(void 0);
};
