// Metro 2770 · DrawerDeviceRow
module.exports = function(H) {
  // F2771
  function make2771(env) {
    return H.capture(function module2770(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DrawerDeviceRow = make18268(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_DrawerDeviceRowInner = make18270(scope);
      const fn_sameDeviceRowProps = make18269(void 0);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_DrawerDeviceRowInner, fn_sameDeviceRowProps]);
      scope[7] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {deviceSpinner: null, deviceRow: null, devicePress: null, deviceChevronSlot: null, deviceNetBlock: null, deviceNetOffline: null, deviceNetValue: null, deviceStripPressed: null, deviceNote: null, deviceCopy: null, deviceNameRow: null, deviceRestartBadge: null, deviceIdentity: null, deviceLine: null};
      const value15 = {marginRight: 6};
      value14.deviceSpinner = value15;
      const value16 = {flexDirection: "row", alignItems: "center", minHeight: 36, paddingHorizontal: 8, marginBottom: 2, paddingBottom: 6, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.borderBottomWidth = get_hairlineWidth;
      value14.deviceRow = value16;
      const value17 = {flex: 1, flexDirection: "row", alignItems: "center", minWidth: 0, minHeight: 36};
      value14.devicePress = value17;
      const value18 = {width: 14, height: 14, flexShrink: 0, alignItems: "center", justifyContent: "center"};
      value14.deviceChevronSlot = value18;
      const value19 = {alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden", marginRight: 12};
      value14.deviceNetBlock = value19;
      const value20 = {fontSize: 10, lineHeight: 12};
      value14.deviceNetOffline = value20;
      const value21 = {fontSize: 10, lineHeight: 12, fontWeight: "600"};
      value14.deviceNetValue = value21;
      const value22 = {opacity: 0.45};
      value14.deviceStripPressed = value22;
      const value23 = {flexShrink: 0, marginLeft: 8, marginRight: 8, maxWidth: "60%", fontSize: 11, lineHeight: 15};
      value14.deviceNote = value23;
      const value24 = {flex: 1, flexShrink: 1, minWidth: 0, paddingLeft: 6, flexDirection: "row", alignItems: "center", justifyContent: "space-between"};
      value14.deviceCopy = value24;
      const value25 = {flexDirection: "row", alignItems: "center", flexShrink: 1, minWidth: 0};
      value14.deviceNameRow = value25;
      const value26 = {marginLeft: 6, flexShrink: 0};
      value14.deviceRestartBadge = value26;
      const value27 = {flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center"};
      value14.deviceIdentity = value27;
      const value28 = {flexShrink: 1, minWidth: 0, fontSize: 13, fontWeight: "700", lineHeight: 19};
      value14.deviceLine = value28;
      const value29 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[8] = value29;
      return void 0;
    }, env);
  }

  // F18268 · DrawerDeviceRow
  function make18268(env) {
    return H.capture(function DrawerDeviceRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r5 = arg1;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[7];
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r2]);
      r2 = r2.c;
      r0 = 2;
      r4 = Reflect.apply(r2, r1, [r0]);
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r6 = r3[6];
        r7 = r6.jsx;
        r6 = r3[7];
        r3 = {};
        r10 = r3;
        r9 = r5;
        r8 = H.spread(r10, r9);
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F18269 · sameDeviceRowProps
  function make18269(env) {
    return H.capture(function sameDeviceRowProps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = arg2;
      r6 = r4.device;
      r5 = r3.device;
      r0 = r6 === r5;
      if (r0) {
        r6 = r4.expanded;
        r5 = r3.expanded;
        r0 = r6 === r5;
      }
      if (r0) {
        r6 = r4.colors;
        r5 = r3.colors;
        r0 = r6 === r5;
      }
      if (r0) {
        r6 = r4.palette;
        r5 = r3.palette;
        r0 = r6 === r5;
      }
      if (r0) {
        r6 = r4.loading;
        r1 = null;
        if (!(!(r6 == r1))) {
          r6 = false;
        }
        r5 = r3.loading;
        if (!(!(r5 == r1))) {
          r5 = false;
        }
        r0 = r6 === r5;
      }
      if (r0) {
        r6 = r4.gesture;
        r5 = r3.gesture;
        r0 = r6 === r5;
      }
      if (r0) {
        r5 = globalThis;
        r6 = H.globalValue("Boolean");
        r4 = r4.onDragHandleLayout;
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r5 = H.globalValue("Boolean");
        r3 = r3.onDragHandleLayout;
        r3 = Reflect.apply(r5, r1, [r3]);
        r0 = r4 === r3;
      }
      return r0;
    }, env);
  }

  // F18270 · DrawerDeviceRowInner
  function make18270(env) {
    return H.capture(function DrawerDeviceRowInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r20 = H.scope(env);
            r5 = arg1;
            r38 = r5.device;
            r20[0] = r38;
            r30 = r5.expanded;
            r31 = r5.colors;
            r19 = H.pilot.codeexAppearance;
            r1 = void 0;
            r31 = Reflect.apply(r19, r1, [r31]);
            r19 = r5.palette;
            r20[1] = r19;
            r6 = r5.onToggle;
            r20[2] = r6;
            r17 = r5.onAddWorkspace;
            r1 = void 0;
            r6 = H.pilot.codeexWorkspaceAction;
            r17 = Reflect.apply(r6, r1, [r38, r17]);
            r10 = r5.gesture;
            r24 = r5.onDragHandleLayout;
            r6 = r5.onOpenStatus;
            r20[3] = r6;
            r21 = r5.loading;
            r1 = void 0;
            if (!(r21 === r1)) { block = 114; continue; }
            r21 = false;
          case 114:
            r13 = env;
            r20[4] = r1;
            r20[5] = r1;
            r20[6] = r1;
            r7 = r13[0];
            r6 = r13[1];
            r5 = r6[8];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.useT;
            r18 = Reflect.apply(r5, r1, []);
            r5 = r6[9];
            r5 = Reflect.apply(r7, r1, [r5]);
            r8 = r5.useDeviceNeedsRestart;
            r5 = r38.deviceId;
            r9 = Reflect.apply(r8, r1, [r5]);
            r5 = r6[10];
            r5 = Reflect.apply(r7, r1, [r5]);
            r8 = r5.useDeviceServiceDown;
            r5 = r38.deviceId;
            r8 = Reflect.apply(r8, r1, [r5]);
            r5 = r38.online;
            r3 = false;
            r3 = r5 === r3;
            r20[4] = r3;
            r43 = r9;
            if (r43) { block = 230; continue; }
            r43 = r3;
          case 230:
            if (r43) { block = 236; continue; }
            r43 = r8;
          case 236:
            r5 = r6[11];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.colors;
            if (!r9) { block = 276; continue; }
            if (r3) { block = 276; continue; }
            if (r8) { block = 276; continue; }
            r49 = r5.warnYellow;
            block = 281; continue;
          case 276:
            r49 = r5.error;
          case 281:
            r16 = r38.remark;
            if (r16) { block = 295; continue; }
            r16 = r38.name;
          case 295:
            if (r16) { block = 302; continue; }
            r16 = "";
          case 302:
            r20[5] = r16;
            r5 = r6[12];
            r5 = Reflect.apply(r7, r1, [r5]);
            r8 = r5.useReportRowHeight;
            r5 = "device";
            r12 = Reflect.apply(r8, r1, [r5]);
            r5 = r6[13];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.deviceStatusNote;
            r5 = Reflect.apply(r5, r1, [r38, r18]);
            r8 = r13[2];
            r9 = r8.useRef;
            r8 = {deviceId: null, display: null};
            r11 = r38.deviceId;
            r8.deviceId = r11;
            r11 = {};
            r8.display = r11;
            r9 = Reflect.apply(r9, r1, [r8]);
            r8 = r6[13];
            r8 = Reflect.apply(r7, r1, [r8]);
            r14 = r8.deviceLinkDisplay;
            r11 = {};
            r53 = r11;
            r52 = r38;
            r8 = H.spread(r53, r52);
            r8 = r6[14];
            r8 = Reflect.apply(r7, r1, [r8]);
            r15 = r8.forwardOriginOf;
            r8 = r38.baseUrl;
            r8 = Reflect.apply(r15, r1, [r8]);
            H.own(r11, "originBaseUrl", r8);
            r8 = r6[15];
            r8 = Reflect.apply(r7, r1, [r8]);
            r15 = r8.visibleCustomRoutes;
            r8 = r38.customRoutes;
            r8 = Reflect.apply(r15, r1, [r8]);
            H.own(r11, "customRoutes", r8);
            r8 = r9.current;
            r22 = r8.deviceId;
            r15 = r38.deviceId;
            r8 = void 0;
            if (!(r22 === r15)) { block = 508; continue; }
            r15 = r9.current;
            r8 = r15.display;
          case 508:
            r11 = Reflect.apply(r14, r1, [r11, r8]);
            r8 = {deviceId: null, display: null};
            r14 = r38.deviceId;
            r8.deviceId = r14;
            r8.display = r11;
            r9.current = r8;
            r8 = H.pilot.codeexRelayNote;
            r5 = Reflect.apply(r8, r1, [r38, r5, r11]);
            r9 = r11.kind;
            r8 = "relay";
            if (r9 === r8) { block = 768; continue; }
            r14 = r11.kind;
            r8 = "IPv6";
            r9 = "ipv6";
            if (r14 === r9) { block = 766; continue; }
            r14 = r11.kind;
            r9 = "tunnel";
            if (r14 === r9) { block = 754; continue; }
            r14 = r11.kind;
            r9 = "p2p";
            if (r14 === r9) { block = 743; continue; }
            r14 = r11.kind;
            r9 = "tcp";
            if (r14 === r9) { block = 732; continue; }
            r14 = r11.kind;
            r9 = "cloudflare";
            if (r14 === r9) { block = 721; continue; }
            r14 = r11.kind;
            r9 = "custom";
            if (r14 === r9) { block = 699; continue; }
            r14 = r11.kind;
            r9 = void 0;
            if (!r14) { block = 697; continue; }
            r14 = r6[13];
            r14 = Reflect.apply(r7, r1, [r14]);
            r15 = r14.DIRECT_CHANNEL_KEYS;
            r14 = r11.kind;
            r14 = r15[r14];
            r9 = Reflect.apply(r18, r1, [r14]);
          case 697:
            block = 719; continue;
          case 699:
            r11 = r11.label;
            if (r11) { block = 716; continue; }
            r14 = "devices.channel.custom";
            r11 = Reflect.apply(r18, r1, [r14]);
          case 716:
            r9 = r11;
          case 719:
            block = 730; continue;
          case 721:
            r11 = "drawer.device.channel.cloudflare";
            r9 = Reflect.apply(r18, r1, [r11]);
          case 730:
            block = 741; continue;
          case 732:
            r11 = "drawer.device.channel.tcp";
            r9 = Reflect.apply(r18, r1, [r11]);
          case 741:
            block = 752; continue;
          case 743:
            r11 = "drawer.device.channel.p2p";
            r9 = Reflect.apply(r18, r1, [r11]);
          case 752:
            block = 763; continue;
          case 754:
            r11 = "drawer.device.channel.tunnel";
            r9 = Reflect.apply(r18, r1, [r11]);
          case 763:
            r8 = r9;
          case 766:
            block = 777; continue;
          case 768:
            r9 = "drawer.device.channel.relay";
            r8 = Reflect.apply(r18, r1, [r9]);
          case 777:
            r20[6] = r8;
            r8 = r6[16];
            r8 = Reflect.apply(r7, r1, [r8]);
            r9 = r8.useRouteLatencySamples;
            r8 = r38.deviceId;
            r8 = Reflect.apply(r9, r1, [r8]);
            r9 = r8.length;
            r0 = 0;
            r2 = r9 > r0;
            r11 = void 0;
            if (!r2) { block = 838; continue; }
            r9 = r8.length;
            r0 = 1;
            r0 = r9 - r0;
            r11 = r8[r0];
          case 838:
            r8 = r6[17];
            r8 = Reflect.apply(r7, r1, [r8]);
            r9 = r8.formatLatencyCapped;
            r22 = null;
            r2 = r11 == r22;
            r14 = void 0;
            if (r2) { block = 870; continue; }
            r14 = r11.ms;
          case 870:
            r8 = void 0;
            if (!(typeof r14 === "number")) { block = 886; continue; }
            r8 = r11.ms;
          case 886:
            r33 = Reflect.apply(r9, r1, [r8]);
            r42 = r5;
            if (!r3) { block = 932; continue; }
            r8 = r38.credentialState;
            if (r8) { block = 929; continue; }
            r9 = r38.degraded;
            r8 = void 0;
            if (!r9) { block = 926; continue; }
            r9 = "devices.status.degraded";
            r8 = Reflect.apply(r18, r1, [r9]);
          case 926:
            r5 = r8;
          case 929:
            r42 = r5;
          case 932:
            r5 = r6[18];
            r5 = Reflect.apply(r7, r1, [r5]);
            r8 = r5.useNetworkHealthVerdict;
            r5 = r38.deviceId;
            r8 = Reflect.apply(r8, r1, [r5]);
            r2 = !r43;
            if (r43) { block = 984; continue; }
            r4 = r8 == r22;
            r5 = void 0;
            if (r4) { block = 978; continue; }
            r5 = r8.show;
          case 978:
            r4 = true;
            r2 = r5 === r4;
          case 984:
            r5 = r6[19];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.useTextScale;
            r8 = Reflect.apply(r5, r1, []);
            r5 = r6[20];
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.deviceNetCellWidth;
            r37 = Reflect.apply(r5, r1, [r8]);
            r8 = r13[6];
            r11 = r8.jsxs;
            r23 = r13[3];
            r9 = r23.View;
            r5 = {style: null, onLayout: null, children: null};
            r29 = r13[8];
            r15 = r29.deviceRow;
            r14 = [];
            r14[0] = r15;
            r15 = {borderBottomColor: null};
            r25 = r19.border;
            r15.borderBottomColor = r25;
            r14[1] = r15;
            r5.style = r14;
            r5.onLayout = r12;
            r15 = r8.jsxs;
            r14 = r23.Pressable;
            r12 = {style: null, onLayout: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r25 = r29.devicePress;
            r12.style = r25;
            r12.onLayout = r24;
            r24 = make28934(r20);
            r12.onPress = r24;
            r24 = {expanded: null};
            r24.expanded = r30;
            r12.accessibilityState = r24;
            r25 = {name: null};
            r25.name = r16;
            r24 = "drawer.device.a11y";
            r24 = Reflect.apply(r18, r1, [r24, r25]);
            r12.accessibilityLabel = r24;
            r24 = null;
            if (!r21) { block = 1283; continue; }
            r26 = r8.jsx;
            r25 = r23.View;
            r21 = {pointerEvents: "none", accessibilityLabel: null, children: null};
            r28 = {name: null};
            r28.name = r16;
            r27 = "drawer.device.loading";
            r27 = Reflect.apply(r18, r1, [r27, r28]);
            r21.accessibilityLabel = r27;
            r32 = r8.jsx;
            r28 = r23.ActivityIndicator;
            r27 = {size: "small", color: null, style: null};
            r34 = r19.tertiary;
            r27.color = r34;
            r34 = r29.deviceSpinner;
            r27.style = r34;
            r27 = Reflect.apply(r32, r1, [r28, r27]);
            r21.children = r27;
            r24 = Reflect.apply(r26, r1, [r25, r21]);
          case 1283:
            r21 = [];
            r21[0] = r24;
            r26 = r8.jsx;
            r24 = r6[22];
            r24 = Reflect.apply(r7, r1, [r24]);
            r25 = r24.DevicePlatformIcon;
            r24 = {kind: null, size: 15, color: null};
            r27 = r6[23];
            r27 = Reflect.apply(r7, r1, [r27]);
            r28 = r27.deviceIconKind;
            r27 = r38.hostPlatform;
            r27 = Reflect.apply(r28, r1, [r27]);
            r24.kind = r27;
            r27 = r31.textSecondary;
            r24.color = r27;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r21[1] = r24;
            r27 = r8.jsx;
            r25 = r23.View;
            r24 = {style: null, children: null};
            r26 = r29.deviceIdentity;
            r24.style = r26;
            r34 = r8.jsxs;
            r32 = r23.View;
            r28 = {style: null, children: null};
            r26 = H.pilot.codeexDeviceStyle;
            r26 = Reflect.apply(r26, r1, [r1]);
            r28.style = r26;
            r39 = r8.jsxs;
            r36 = r23.View;
            r35 = {style: null, children: null};
            r26 = r29.deviceNameRow;
            r35.style = r26;
            r44 = r8.jsx;
            r26 = r13[4];
            r41 = r26.default;
            r40 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r46 = r29.deviceLine;
            r45 = 17;
            r0 = H.pilot.codeexRowTitle;
            r46 = Reflect.apply(r0, r1, [r46, r45]);
            r45 = [];
            r45[0] = r46;
            r46 = {color: null};
            r47 = r31.text;
            r46.color = r47;
            r45[1] = r46;
            r40.style = r45;
            r40.children = r16;
            r41 = Reflect.apply(r44, r1, [r41, r40]);
            r40 = [];
            r40[0] = r41;
            r41 = null;
            if (!r2) { block = 1660; continue; }
            r46 = r8.jsx;
            r44 = r13[5];
            r45 = r44.default;
            r44 = {hitSlop: 8, onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r47 = make28935(r20);
            r44.onPress = r47;
            r47 = "devices.network.healthBadgeA11y";
            r47 = Reflect.apply(r18, r1, [r47]);
            r44.accessibilityLabel = r47;
            r47 = make28936(r13);
            r44.style = r47;
            r50 = r8.jsx;
            r47 = r6[24];
            r47 = Reflect.apply(r7, r1, [r47]);
            r48 = r47.IconWarningOutline16;
            r47 = {size: 14, color: null};
            r51 = r31.text;
            r47.color = r51;
            r47 = Reflect.apply(r50, r1, [r48, r47]);
            r44.children = r47;
            r41 = Reflect.apply(r46, r1, [r45, r44]);
          case 1660:
            r40[1] = r41;
            r41 = null;
            if (!r43) { block = 1788; continue; }
            r45 = r8.jsx;
            r43 = r13[5];
            r44 = r43.default;
            r43 = {hitSlop: 8, onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r46 = make28937(r20);
            r43.onPress = r46;
            if (r3) { block = 1716; continue; }
            r46 = "drawer.device.restartDshTitle";
            r46 = Reflect.apply(r18, r1, [r46]);
            block = 1725; continue;
          case 1716:
            r47 = "drawer.device.selfCheck";
            r46 = Reflect.apply(r18, r1, [r47]);
          case 1725:
            r43.accessibilityLabel = r46;
            r46 = make28938(r13);
            r43.style = r46;
            r48 = r8.jsx;
            r46 = r6[24];
            r46 = Reflect.apply(r7, r1, [r46]);
            r47 = r46.IconWarningOutline16;
            r46 = {size: 14, color: null};
            r46.color = r49;
            r46 = Reflect.apply(r48, r1, [r47, r46]);
            r43.children = r46;
            r41 = Reflect.apply(r45, r1, [r44, r43]);
          case 1788:
            r40[2] = r41;
            r35.children = r40;
            r36 = Reflect.apply(r39, r1, [r36, r35]);
            r35 = [];
            r35[0] = r36;
            r36 = null;
            if (!r42) { block = 1895; continue; }
            r41 = r8.jsx;
            r40 = r26.default;
            r39 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r44 = H.pilot.codeexDeviceStyle;
            r44 = Reflect.apply(r44, r1, [r42]);
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r45 = r31.textMuted;
            r44.color = r45;
            r43[1] = r44;
            r39.style = r43;
            r44 = 5;
            r39.numberOfLines = r44;
            r39.children = r42;
            r36 = Reflect.apply(r41, r1, [r40, r39]);
          case 1895:
            r35[1] = r36;
            r28.children = r35;
            r28 = Reflect.apply(r34, r1, [r32, r28]);
            r24.children = r28;
            r24 = Reflect.apply(r27, r1, [r25, r24]);
            r21[2] = r24;
            r27 = r8.jsx;
            r25 = r23.View;
            r24 = {style: null, pointerEvents: "none", accessible: false, children: null};
            r28 = r29.deviceChevronSlot;
            r24.style = r28;
            r28 = null;
            if (r30) { block = 2040; continue; }
            if (!r3) { block = 1999; continue; }
            r30 = r38.dataReady;
            r2 = true;
            r28 = null;
            if (!(r30 === r2)) { block = 2040; continue; }
            r30 = globalThis;
            r32 = H.globalValue("Boolean");
            r30 = r38.credentialState;
            r30 = Reflect.apply(r32, r1, [r30]);
            r28 = null;
            if (r30) { block = 2040; continue; }
          case 1999:
            r34 = r8.jsx;
            r30 = r6[24];
            r30 = Reflect.apply(r7, r1, [r30]);
            r32 = r30.IconChevronRightOutline14;
            r30 = {size: 12, color: null};
            r35 = r31.textMuted;
            r30.color = r35;
            r28 = Reflect.apply(r34, r1, [r32, r30]);
          case 2040:
            r24.children = r28;
            r24 = Reflect.apply(r27, r1, [r25, r24]);
            r21[3] = r24;
            r12.children = r21;
            r14 = Reflect.apply(r15, r1, [r14, r12]);
            r12 = [];
            r12[0] = r14;
            r21 = r8.jsx;
            r15 = r23.View;
            r14 = {style: null, children: null};
            r25 = r29.deviceNetBlock;
            r24 = [];
            r24[0] = r25;
            r25 = {width: null};
            r25.width = r37;
            r24[1] = r25;
            r14.style = r24;
            if (r3) { block = 2389; continue; }
            r22 = null;
            if (!r33) { block = 2384; continue; }
            r27 = r8.jsxs;
            r25 = r8.Fragment;
            r24 = {children: null};
            r32 = r8.jsx;
            r30 = r26.default;
            r28 = {style: null, numberOfLines: 1, children: null};
            r35 = r29.deviceNetValue;
            r34 = [];
            r34[0] = r35;
            r35 = {color: null};
            r36 = r31.textSecondary;
            r35.color = r36;
            r34[1] = r35;
            r28.style = r34;
            r28.children = r33;
            r30 = Reflect.apply(r32, r1, [r30, r28]);
            r28 = [];
            r28[0] = r30;
            r33 = r8.jsx;
            r32 = r23.Pressable;
            r30 = {hitSlop: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r34 = {top: 8, bottom: 8, left: 4, right: 4};
            r30.hitSlop = r34;
            r34 = make28941(r20);
            r30.onPress = r34;
            r35 = {name: null};
            r35.name = r16;
            r34 = "drawer.device.net.a11y";
            r34 = Reflect.apply(r18, r1, [r34, r35]);
            r30.accessibilityLabel = r34;
            r34 = make28942(r13);
            r30.style = r34;
            r36 = r8.jsx;
            r34 = r6[25];
            r34 = Reflect.apply(r7, r1, [r34]);
            r35 = r34.LatencyStrip;
            r34 = {deviceId: null, online: null, width: null};
            r39 = r38.deviceId;
            r34.deviceId = r39;
            r38 = r38.online;
            r34.online = r38;
            r34.width = r37;
            r34 = Reflect.apply(r36, r1, [r35, r34]);
            r30.children = r34;
            r30 = Reflect.apply(r33, r1, [r32, r30]);
            r28[1] = r30;
            r24.children = r28;
            r22 = Reflect.apply(r27, r1, [r25, r24]);
          case 2384:
            block = 2540; continue;
          case 2389:
            r25 = r8.jsx;
            r24 = r23.Pressable;
            r23 = {onPress: null, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, style: null, children: null};
            r27 = make28939(r20);
            r23.onPress = r27;
            r27 = {top: 8, bottom: 8, left: 6, right: 6};
            r23.hitSlop = r27;
            r27 = "drawer.device.selfCheck";
            r27 = Reflect.apply(r18, r1, [r27]);
            r23.accessibilityLabel = r27;
            r27 = make28940(r13);
            r23.style = r27;
            r28 = r8.jsx;
            r27 = r26.default;
            r26 = {style: null, numberOfLines: 1, children: null};
            r30 = r29.deviceNetOffline;
            r29 = [];
            r29[0] = r30;
            r30 = {color: null};
            r31 = r31.textMuted;
            r30.color = r31;
            r29[1] = r30;
            r26.style = r29;
            r29 = "devices.status.offline";
            r29 = Reflect.apply(r18, r1, [r29]);
            r26.children = r29;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r23.children = r26;
            r22 = Reflect.apply(r25, r1, [r24, r23]);
          case 2540:
            r14.children = r22;
            r14 = Reflect.apply(r21, r1, [r15, r14]);
            r12[1] = r14;
            r15 = r8.jsx;
            r13 = r13[5];
            r14 = r13.default;
            r13 = {hitSlop: 6, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r20 = make28943(r20);
            r13.style = r20;
            r13.onPress = r17;
            r17 = {name: null};
            r17.name = r16;
            r16 = "drawer.device.addWorkspace";
            r16 = Reflect.apply(r18, r1, [r16, r17]);
            r13.accessibilityLabel = r16;
            r18 = r8.jsx;
            r16 = r6[24];
            r16 = Reflect.apply(r7, r1, [r16]);
            r17 = r16.IconProjectAddOutline16;
            r16 = {size: 16, color: null};
            r19 = r19.tertiary;
            r16.color = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r12[2] = r13;
            r5.children = r12;
            r9 = Reflect.apply(r11, r1, [r9, r5]);
            r5 = r9;
            if (!r10) { block = 2731; continue; }
            r8 = r8.jsx;
            r6 = r6[27];
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.GestureDetector;
            r6 = {gesture: null, children: null};
            r6.gesture = r10;
            r6.children = r9;
            r5 = Reflect.apply(r8, r1, [r7, r6]);
          case 2731:
            return r5;
        }
      }
    }, env);
  }

  // F28934 · onPress
  function make28934(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[21];
      const value4 = value(value3);
      const get_playHaptic = value4.playHaptic;
      get_playHaptic("tick");
      const value5 = env[2];
      value5();
      return void 0;
    }, env);
  }

  // F28935 · onPress
  function make28935(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = arg1;
      r1 = r2.stopPropagation;
      r1 = Reflect.apply(r1, r2, []);
      r2 = r4[3];
      r1 = {deviceId: null, name: null, channel: null, online: true, credentialState: null};
      r3 = r4[0];
      r5 = r3.deviceId;
      r1.deviceId = r5;
      r5 = r4[5];
      r1.name = r5;
      r4 = r4[6];
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = "";
      }
      r1.channel = r4;
      r3 = r3.credentialState;
      r1.credentialState = r3;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28936 · style
  function make28936(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[8];
      r2 = r0.deviceRestartBadge;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.5};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28937 · onPress
  function make28937(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = arg1;
      r1 = r2.stopPropagation;
      r1 = Reflect.apply(r1, r2, []);
      r2 = r4[3];
      r1 = {deviceId: null, name: null, channel: null, online: null, credentialState: null};
      r3 = r4[0];
      r5 = r3.deviceId;
      r1.deviceId = r5;
      r5 = r4[5];
      r1.name = r5;
      r5 = r4[6];
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = "";
      }
      r1.channel = r5;
      r0 = r4[4];
      r0 = !r0;
      r1.online = r0;
      r3 = r3.credentialState;
      r1.credentialState = r3;
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F28938 · style
  function make28938(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[8];
      r2 = r0.deviceRestartBadge;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.5};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28939 · onPress
  function make28939(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r3 = arg1;
      r2 = r3.stopPropagation;
      r2 = Reflect.apply(r2, r3, []);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[21];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.playHaptic;
      r2 = "tick";
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r5[3];
      r2 = {deviceId: null, name: null, channel: null, online: false, credentialState: null};
      r4 = r5[0];
      r6 = r4.deviceId;
      r2.deviceId = r6;
      r6 = r5[5];
      r2.name = r6;
      r5 = r5[6];
      r1 = null;
      if (!(!(r5 == r1))) {
        r5 = "";
      }
      r2.channel = r5;
      r4 = r4.credentialState;
      r2.credentialState = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F28940 · style
  function make28940(env) {
    return H.capture(function style(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = void 0;
      if (r1) {
        r1 = env;
        r1 = r1[8];
        r0 = r1.deviceStripPressed;
      }
      return r0;
    }, env);
  }

  // F28941 · onPress
  function make28941(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r3 = arg1;
      r2 = r3.stopPropagation;
      r2 = Reflect.apply(r2, r3, []);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[21];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.playHaptic;
      r2 = "tick";
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r5[3];
      r2 = {deviceId: null, name: null, channel: null, online: null, credentialState: null};
      r4 = r5[0];
      r6 = r4.deviceId;
      r2.deviceId = r6;
      r6 = r5[5];
      r2.name = r6;
      r6 = r5[6];
      r0 = null;
      if (!(!(r6 == r0))) {
        r6 = "";
      }
      r2.channel = r6;
      r0 = r5[4];
      r0 = !r0;
      r2.online = r0;
      r4 = r4.credentialState;
      r2.credentialState = r4;
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F28942 · style
  function make28942(env) {
    return H.capture(function style(arg1) {
      var r0, r1;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = void 0;
      if (r1) {
        r1 = env;
        r1 = r1[8];
        r0 = r1.deviceStripPressed;
      }
      return r0;
    }, env);
  }

  // F28943 · style
  function make28943(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[26];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.rowActionBtn;
      r1 = [];
      r1[0] = r3;
      if (r2) {
        r4 = env;
        r3 = {backgroundColor: null};
        r4 = r4[1];
        r4 = r4.hover;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  return make2771(void 0);
};
