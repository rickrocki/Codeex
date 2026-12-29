// Metro 2354 · DrawerFolderClosedIcon
module.exports = function(H) {
  // F2355
  function make2355(env) {
    return H.capture(function module2354(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerFolderClosedIcon = make16377(scope);
      exports.DrawerFolderOpenIcon = make16378(scope);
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
      return void 0;
    }, env);
  }

  // F16377 · DrawerFolderClosedIcon
  function make16377(env) {
    return H.capture(function DrawerFolderClosedIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 7;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.size;
            r9 = r5.color;
            r7 = 16;
            if (r2 === r1) { block = 58; continue; }
            r7 = r2;
          case 58:
            r2 = r4[0];
            if (!(r2 === r9)) { block = 76; continue; }
            r6 = r4[1];
            r5 = r4[2];
            block = 170; continue;
          case 76:
            r10 = r3[3];
            r12 = r10.jsx;
            r8 = r3[2];
            r11 = r8.Path;
            r2 = {d: "M1.50439 3.11059C1.50439 2.55831 1.95211 2.1106 2.50439 2.1106H5.43389C5.67773 2.1106 5.91318 2.19969 6.09593 2.36113L7.71649 3.79265C7.89924 3.95409 8.1347 4.04319 8.3785 4.04319H13.4958C14.0481 4.04319 14.4958 4.4909 14.4958 5.04319V12.8894C14.4958 13.4417 14.0481 13.8894 13.4958 13.8894H2.50439C1.95211 13.8894 1.50439 13.4417 1.50439 12.8894V4.04319V3.11059Z", stroke: null, strokeWidth: 1};
            r2.stroke = r9;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r11 = r10.jsx;
            r10 = r8.Path;
            r8 = {d: "M3.63501 7.66614H12.3647", stroke: null, strokeWidth: 1};
            r8.stroke = r9;
            r8 = Reflect.apply(r11, r1, [r10, r8]);
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r2;
            r0 = 2;
            r4[r0] = r8;
            r5 = r8;
            r6 = r2;
          case 170:
            r2 = r4[3];
            if (!(r2 === r7)) { block = 200; continue; }
            r2 = r4[4];
            if (!(r2 === r6)) { block = 200; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 200; continue; }
            r2 = r4[6];
            block = 289; continue;
          case 200:
            r8 = r3[3];
            r9 = r8.jsxs;
            r3 = r3[2];
            r8 = r3.default;
            r3 = {width: null, height: null, viewBox: "0 0 16 16", fill: "none", children: null};
            r3.width = r7;
            r3.height = r7;
            r10 = [];
            r10[0] = r6;
            r10[1] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r3;
            r2 = r3;
          case 289:
            return r2;
        }
      }
    }, env);
  }

  // F16378 · DrawerFolderOpenIcon
  function make16378(env) {
    return H.capture(function DrawerFolderOpenIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 9;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.size;
            r11 = r5.color;
            r8 = 16;
            if (r2 === r1) { block = 58; continue; }
            r8 = r2;
          case 58:
            r2 = r4[0];
            if (!(r2 === r11)) { block = 83; continue; }
            r7 = r4[1];
            r6 = r4[2];
            r5 = r4[3];
            block = 217; continue;
          case 83:
            r12 = r3[3];
            r13 = r12.jsx;
            r10 = r3[2];
            r9 = r10.Path;
            r2 = {d: "M2.55912 7.93683C2.67584 7.49906 3.0723 7.19446 3.52536 7.19446H13.6491C14.3061 7.19446 14.7846 7.81725 14.6153 8.45209L13.4411 12.856C13.3244 13.2938 12.9279 13.5984 12.4748 13.5984H2.35113C1.69411 13.5984 1.21562 12.9756 1.38489 12.3407L2.55912 7.93683Z", fill: null, opacity: 0.16};
            r2.fill = r11;
            r2 = Reflect.apply(r13, r1, [r9, r2]);
            r14 = r12.jsx;
            r13 = r10.Path;
            r9 = {d: "M13.6491 6.69446C14.6346 6.69453 15.3522 7.62895 15.0983 8.58118L13.9245 12.9845C13.7494 13.6412 13.1539 14.0988 12.4743 14.0988H2.35126C1.36574 14.0988 0.648153 13.1643 0.902044 12.212L2.07587 7.80774C2.25102 7.15128 2.84567 6.69455 3.52509 6.69446H13.6491ZM3.52509 7.69446C3.29865 7.69455 3.10004 7.84674 3.04169 8.06555L1.86786 12.4698C1.78345 12.7872 2.02285 13.0988 2.35126 13.0988H12.4743C12.7007 13.0988 12.8992 12.9463 12.9577 12.7277L14.1325 8.32336C14.2171 8.00598 13.9776 7.69453 13.6491 7.69446H3.52509Z", fill: null};
            r9.fill = r11;
            r9 = Reflect.apply(r14, r1, [r13, r9]);
            r13 = r12.jsx;
            r12 = r10.Path;
            r10 = {d: "M4.7666 1.90137C5.13227 1.90144 5.48571 2.03525 5.75977 2.27734L7.27246 3.61328C7.36379 3.69382 7.48174 3.73828 7.60352 3.73828H12.3994C13.2276 3.73841 13.8993 4.41005 13.8994 5.23828V6.7168C13.8183 6.70327 13.735 6.69436 13.6494 6.69434H12.8994V5.23828C12.8993 4.96233 12.6754 4.73841 12.3994 4.73828H7.60352C7.23781 4.73828 6.88446 4.60438 6.61035 4.3623L5.09766 3.02637C5.00636 2.94576 4.88838 2.90144 4.7666 2.90137H2.0498C1.77366 2.90137 1.5498 3.12523 1.5498 3.40137V9.78223L0.902344 12.2119C0.648452 13.1642 1.36604 14.0986 2.35156 14.0986H2.0498C1.2214 14.0986 0.549838 13.427 0.549805 12.5986V3.40137C0.549805 2.57294 1.22138 1.90137 2.0498 1.90137H4.7666Z", fill: null};
            r10.fill = r11;
            r10 = Reflect.apply(r13, r1, [r12, r10]);
            r0 = 0;
            r4[r0] = r11;
            r0 = 1;
            r4[r0] = r2;
            r0 = 2;
            r4[r0] = r9;
            r0 = 3;
            r4[r0] = r10;
            r5 = r10;
            r6 = r9;
            r7 = r2;
          case 217:
            r2 = r4[4];
            if (!(r2 === r8)) { block = 255; continue; }
            r2 = r4[5];
            if (!(r2 === r7)) { block = 255; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 255; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 255; continue; }
            r2 = r4[8];
            block = 355; continue;
          case 255:
            r9 = r3[3];
            r10 = r9.jsxs;
            r3 = r3[2];
            r9 = r3.default;
            r3 = {width: null, height: null, viewBox: "0 0 16 16", fill: "none", children: null};
            r3.width = r8;
            r3.height = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r11[2] = r5;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 355:
            return r2;
        }
      }
    }, env);
  }

  return make2355(void 0);
};
