// Metro 2301 · PanelButton
module.exports = function(H) {
  // F2302
  function make2302(env) {
    return H.capture(function module2301(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PANEL_COLLAPSED_HEIGHT = void 0;
      exports.PANEL_MIN_HEIGHT = void 0;
      exports.PanelButton = make16161(scope);
      exports.PanelChip = make16162(scope);
      exports.PanelEmpty = make16165(scope);
      exports.PanelHint = make16163(scope);
      exports.PanelSection = make16164(scope);
      exports.formatBytes = make16167(void 0);
      exports.formatDuration = make16166(void 0);
      exports.formatTime = make16168(void 0);
      exports.panelStyles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      exports.PANEL_COLLAPSED_HEIGHT = 46;
      exports.PANEL_MIN_HEIGHT = 200;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {layer: null, card: null, header: null, grip: null, gripBar: null, title: null, headerAction: null, tabs: null, tabsWrap: null, tab: null, tabText: null, tabBadge: null, tabBadgeText: null, statusDot: null, notice: null, body: null, row: null, toolbar: null, button: null, buttonText: null, chip: null, chipText: null, hint: null, empty: null, list: null, listContent: null, logLine: null, logTime: null, logLevel: null, logText: null, input: null, sectionRow: null, sectionAccent: null, sectionTitle: null, kv: null, kvKey: null, kvValue: null, detailBlock: null, rowItem: null};
      const value13 = {position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 30};
      value12.layer = value13;
      const value14 = {borderTopLeftRadius: 16, borderTopRightRadius: 16, borderWidth: null, overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value14.borderWidth = get_hairlineWidth;
      value12.card = value14;
      const value15 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, height: 46};
      value12.header = value15;
      const value16 = {position: "absolute", top: 0, left: 0, right: 0, height: 14, alignItems: "center", justifyContent: "center"};
      value12.grip = value16;
      const value17 = {width: 34, height: 4, borderRadius: 2};
      value12.gripBar = value17;
      const value18 = {fontSize: 13, fontWeight: "700", flex: 1};
      value12.title = value18;
      const value19 = {width: 30, height: 30, alignItems: "center", justifyContent: "center"};
      value12.headerAction = value19;
      const value20 = {flexGrow: 0};
      value12.tabs = value20;
      const value21 = {paddingHorizontal: 8, gap: 4, alignItems: "center"};
      value12.tabsWrap = value21;
      const value22 = {paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8};
      value12.tab = value22;
      const value23 = {fontSize: 12};
      value12.tabText = value23;
      const value24 = {minWidth: 16, height: 16, borderRadius: 8, paddingHorizontal: 4, alignItems: "center", justifyContent: "center"};
      value12.tabBadge = value24;
      const value25 = {fontSize: 10, fontWeight: "700", lineHeight: 14};
      value12.tabBadgeText = value25;
      const value26 = {width: 6, height: 6, borderRadius: 3};
      value12.statusDot = value26;
      const value27 = {borderBottomWidth: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value27.borderBottomWidth = get_hairlineWidth2;
      value12.notice = value27;
      const value28 = {flex: 1, minHeight: 0};
      value12.body = value28;
      const value29 = {flexDirection: "row", alignItems: "center", gap: 8};
      value12.row = value29;
      const value30 = {flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 6, paddingHorizontal: 10, paddingBottom: 6};
      value12.toolbar = value30;
      const value31 = {paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, borderWidth: null};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value31.borderWidth = get_hairlineWidth3;
      value12.button = value31;
      const value32 = {fontSize: 11};
      value12.buttonText = value32;
      const value33 = {paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6};
      value12.chip = value33;
      const value34 = {fontSize: 10};
      value12.chipText = value34;
      const value35 = {fontSize: 11, lineHeight: 16, paddingHorizontal: 10, paddingBottom: 8};
      value12.hint = value35;
      const value36 = {fontSize: 12, paddingHorizontal: 12, paddingVertical: 16, textAlign: "center"};
      value12.empty = value36;
      const value37 = {flex: 1};
      value12.list = value37;
      const value38 = {paddingHorizontal: 10, paddingBottom: 12};
      value12.listContent = value38;
      const value39 = {flexDirection: "row", gap: 6, paddingVertical: 3};
      value12.logLine = value39;
      const value40 = {fontSize: 10, minWidth: 58};
      value12.logTime = value40;
      const value41 = {fontSize: 10, minWidth: 34};
      value12.logLevel = value41;
      const value42 = {fontSize: 11, flex: 1, lineHeight: 16};
      value12.logText = value42;
      const value43 = {flex: 1, fontSize: 12, paddingHorizontal: 8, paddingVertical: 6, borderWidth: null, borderRadius: 8};
      const get_StyleSheet5 = imported3.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value43.borderWidth = get_hairlineWidth4;
      value12.input = value43;
      const value44 = {flexDirection: "row", alignItems: "center", paddingTop: 10, paddingBottom: 4};
      value12.sectionRow = value44;
      const value45 = {width: 2, height: 12, borderRadius: 1};
      value12.sectionAccent = value45;
      const value46 = {fontSize: 11, fontWeight: "700", flexShrink: 1};
      value12.sectionTitle = value46;
      const value47 = {flexDirection: "row", gap: 8, paddingVertical: 4};
      value12.kv = value47;
      const value48 = {fontSize: 11, minWidth: 96};
      value12.kvKey = value48;
      const value49 = {fontSize: 11, flex: 1, lineHeight: 16};
      value12.kvValue = value49;
      const value50 = {fontSize: 11, lineHeight: 16, paddingVertical: 6};
      value12.detailBlock = value50;
      const value51 = {paddingVertical: 6};
      value12.rowItem = value51;
      const value52 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      exports.panelStyles = value52;
      scope[6] = value52;
      return void 0;
    }, env);
  }

  // F16161 · PanelButton
  function make16161(env) {
    return H.capture(function PanelButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[6];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 15;
            r4 = Reflect.apply(r4, r1, [r0]);
            r11 = r7.label;
            r8 = r7.onPress;
            r6 = r7.disabled;
            r7 = r7.tone;
            r9 = false;
            if (r6 === r1) { block = 67; continue; }
            r9 = r6;
          case 67:
            r6 = "default";
            if (r7 === r1) { block = 78; continue; }
            r6 = r7;
          case 78:
            r2 = r2[7];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r2 = r2.colors;
            if (r9) { block = 141; continue; }
            r5 = "danger";
            if (r6 === r5) { block = 134; continue; }
            r5 = "primary";
            if (r6 === r5) { block = 127; continue; }
            r5 = r2.text;
            block = 132; continue;
          case 127:
            r5 = r2.primary;
          case 132:
            block = 139; continue;
          case 134:
            r5 = r2.error;
          case 139:
            block = 146; continue;
          case 141:
            r5 = r2.textMuted;
          case 146:
            r6 = r4[0];
            if (!(r6 === r9)) { block = 160; continue; }
            r7 = r4[1];
            block = 186; continue;
          case 160:
            r6 = {disabled: null};
            r6.disabled = r9;
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r6;
            r7 = r6;
          case 186:
            r10 = r5;
            if (!r9) { block = 197; continue; }
            r10 = r2.border;
          case 197:
            r2 = r4[2];
            if (!(r2 === r10)) { block = 211; continue; }
            r6 = r4[3];
            block = 260; continue;
          case 211:
            r2 = r3[6];
            r12 = r2.button;
            r2 = [];
            r2[0] = r12;
            r12 = {borderColor: null};
            r12.borderColor = r10;
            r2[1] = r12;
            r0 = 2;
            r4[r0] = r10;
            r0 = 3;
            r4[r0] = r2;
            r6 = r2;
          case 260:
            r2 = r4[4];
            if (!(r2 === r5)) { block = 274; continue; }
            r10 = r4[5];
            block = 323; continue;
          case 274:
            r2 = r3[6];
            r12 = r2.buttonText;
            r2 = [];
            r2[0] = r12;
            r12 = {color: null};
            r12.color = r5;
            r2[1] = r12;
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r2;
            r10 = r2;
          case 323:
            r2 = r4[6];
            if (!(r2 === r11)) { block = 345; continue; }
            r2 = r4[7];
            if (!(r2 === r10)) { block = 345; continue; }
            r5 = r4[8];
            block = 411; continue;
          case 345:
            r2 = r3[5];
            r13 = r2.jsx;
            r2 = r3[3];
            r12 = r2.default;
            r2 = {numberOfLines: 1, style: null, children: null};
            r2.style = r10;
            r2.children = r11;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 6;
            r4[r0] = r11;
            r0 = 7;
            r4[r0] = r10;
            r0 = 8;
            r4[r0] = r2;
            r5 = r2;
          case 411:
            r2 = r4[9];
            if (!(r2 === r9)) { block = 457; continue; }
            r2 = r4[10];
            if (!(r2 === r8)) { block = 457; continue; }
            r2 = r4[11];
            if (!(r2 === r7)) { block = 457; continue; }
            r2 = r4[12];
            if (!(r2 === r6)) { block = 457; continue; }
            r2 = r4[13];
            if (!(r2 === r5)) { block = 457; continue; }
            r2 = r4[14];
            block = 556; continue;
          case 457:
            r10 = r3[5];
            r11 = r10.jsx;
            r3 = r3[4];
            r10 = r3.default;
            r3 = {accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, style: null, children: null};
            r3.accessibilityState = r7;
            r3.disabled = r9;
            r3.onPress = r8;
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 9;
            r4[r0] = r9;
            r0 = 10;
            r4[r0] = r8;
            r0 = 11;
            r4[r0] = r7;
            r0 = 12;
            r4[r0] = r6;
            r0 = 13;
            r4[r0] = r5;
            r0 = 14;
            r4[r0] = r3;
            r2 = r3;
          case 556:
            return r2;
        }
      }
    }, env);
  }

  // F16162 · PanelChip
  function make16162(env) {
    return H.capture(function PanelChip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = arg1;
            r7 = r4[0];
            r3 = r4[1];
            r5 = r3[6];
            r2 = void 0;
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.c;
            r0 = 17;
            r5 = Reflect.apply(r5, r2, [r0]);
            r12 = r8.label;
            r6 = r8.active;
            r9 = r8.onPress;
            r8 = r8.disabled;
            r10 = false;
            if (r8 === r2) { block = 68; continue; }
            r10 = r8;
          case 68:
            r3 = r3[7];
            r3 = Reflect.apply(r7, r2, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r2, []);
            r3 = r3.colors;
            r7 = r5[0];
            if (!(r7 === r6)) { block = 113; continue; }
            r7 = r5[1];
            if (!(r7 === r10)) { block = 113; continue; }
            r8 = r5[2];
            block = 150; continue;
          case 113:
            r7 = {selected: null, disabled: null};
            r7.selected = r6;
            r7.disabled = r10;
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r10;
            r0 = 2;
            r5[r0] = r7;
            r8 = r7;
          case 150:
            if (r6) { block = 160; continue; }
            r13 = r3.surface;
            block = 165; continue;
          case 160:
            r13 = r3.primary;
          case 165:
            r1 = 1;
            if (!r10) { block = 181; continue; }
            r1 = 0.5;
          case 181:
            r7 = r5[3];
            if (!(r7 === r13)) { block = 203; continue; }
            r7 = r5[4];
            if (!(r7 === r1)) { block = 203; continue; }
            r7 = r5[5];
            block = 263; continue;
          case 203:
            r11 = r4[6];
            r14 = r11.chip;
            r11 = [];
            r11[0] = r14;
            r14 = {backgroundColor: null, opacity: null};
            r14.backgroundColor = r13;
            r14.opacity = r1;
            r11[1] = r14;
            r0 = 3;
            r5[r0] = r13;
            r0 = 4;
            r5[r0] = r1;
            r0 = 5;
            r5[r0] = r11;
            r7 = r11;
          case 263:
            if (r6) { block = 273; continue; }
            r6 = r3.textSecondary;
            block = 279; continue;
          case 273:
            r6 = r3.white;
          case 279:
            r3 = r5[6];
            if (!(r3 === r6)) { block = 293; continue; }
            r11 = r5[7];
            block = 342; continue;
          case 293:
            r3 = r4[6];
            r13 = r3.chipText;
            r3 = [];
            r3[0] = r13;
            r13 = {color: null};
            r13.color = r6;
            r3[1] = r13;
            r0 = 6;
            r5[r0] = r6;
            r0 = 7;
            r5[r0] = r3;
            r11 = r3;
          case 342:
            r3 = r5[8];
            if (!(r3 === r12)) { block = 364; continue; }
            r3 = r5[9];
            if (!(r3 === r11)) { block = 364; continue; }
            r6 = r5[10];
            block = 426; continue;
          case 364:
            r3 = r4[5];
            r14 = r3.jsx;
            r3 = r4[3];
            r13 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r11;
            r3.children = r12;
            r3 = Reflect.apply(r14, r2, [r13, r3]);
            r0 = 8;
            r5[r0] = r12;
            r0 = 9;
            r5[r0] = r11;
            r0 = 10;
            r5[r0] = r3;
            r6 = r3;
          case 426:
            r3 = r5[11];
            if (!(r3 === r10)) { block = 472; continue; }
            r3 = r5[12];
            if (!(r3 === r9)) { block = 472; continue; }
            r3 = r5[13];
            if (!(r3 === r8)) { block = 472; continue; }
            r3 = r5[14];
            if (!(r3 === r7)) { block = 472; continue; }
            r3 = r5[15];
            if (!(r3 === r6)) { block = 472; continue; }
            r3 = r5[16];
            block = 571; continue;
          case 472:
            r11 = r4[5];
            r12 = r11.jsx;
            r4 = r4[4];
            r11 = r4.default;
            r4 = {accessibilityRole: "button", accessibilityState: null, disabled: null, onPress: null, style: null, children: null};
            r4.accessibilityState = r8;
            r4.disabled = r10;
            r4.onPress = r9;
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r12, r2, [r11, r4]);
            r0 = 11;
            r5[r0] = r10;
            r0 = 12;
            r5[r0] = r9;
            r0 = 13;
            r5[r0] = r8;
            r0 = 14;
            r5[r0] = r7;
            r0 = 15;
            r5[r0] = r6;
            r0 = 16;
            r5[r0] = r4;
            r3 = r4;
          case 571:
            return r3;
        }
      }
    }, env);
  }

  // F16163 · PanelHint
  function make16163(env) {
    return H.capture(function PanelHint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = r3[0];
            r2 = r3[1];
            r4 = r2[6];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = arg1;
            r5 = r5.text;
            r2 = r2[7];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r7 = r2.colors;
            r6 = r4[0];
            r2 = r7.textMuted;
            if (!(r6 === r2)) { block = 85; continue; }
            r6 = r4[1];
            block = 142; continue;
          case 85:
            r2 = r3[6];
            r8 = r2.hint;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r9 = r7.textMuted;
            r8.color = r9;
            r2[1] = r8;
            r7 = r7.textMuted;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 142:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 164; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 164; continue; }
            r2 = r4[4];
            block = 226; continue;
          case 164:
            r7 = r3[5];
            r8 = r7.jsx;
            r3 = r3[3];
            r7 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 226:
            return r2;
        }
      }
    }, env);
  }

  // F16164 · PanelSection
  function make16164(env) {
    return H.capture(function PanelSection(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = r9[0];
            r2 = r9[1];
            r3 = r2[6];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 10;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r3 = r3.title;
            r2 = r2[7];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r6 = r4[0];
            r2 = r5.primary;
            if (!(r6 === r2)) { block = 85; continue; }
            r6 = r4[1];
            block = 177; continue;
          case 85:
            r2 = r9[5];
            r8 = r2.jsx;
            r2 = r9[2];
            r7 = r2.View;
            r2 = {style: null};
            r10 = r9[6];
            r11 = r10.sectionAccent;
            r10 = [];
            r10[0] = r11;
            r11 = {backgroundColor: null};
            r12 = r5.primary;
            r11.backgroundColor = r12;
            r10[1] = r11;
            r2.style = r10;
            r2 = Reflect.apply(r8, r1, [r7, r2]);
            r7 = r5.primary;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 177:
            r7 = r4[2];
            r2 = r5.textSecondary;
            if (!(r7 === r2)) { block = 196; continue; }
            r7 = r4[3];
            block = 255; continue;
          case 196:
            r2 = r9[6];
            r8 = r2.sectionTitle;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r10 = r5.textSecondary;
            r8.color = r10;
            r2[1] = r8;
            r5 = r5.textSecondary;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r7 = r2;
          case 255:
            r2 = r4[4];
            if (!(r2 === r7)) { block = 277; continue; }
            r2 = r4[5];
            if (!(r2 === r3)) { block = 277; continue; }
            r5 = r4[6];
            block = 343; continue;
          case 277:
            r2 = r9[5];
            r10 = r2.jsx;
            r2 = r9[3];
            r8 = r2.default;
            r2 = {accessibilityRole: "header", style: null, children: null};
            r2.style = r7;
            r2.children = r3;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 4;
            r4[r0] = r7;
            r0 = 5;
            r4[r0] = r3;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 343:
            r2 = r4[7];
            if (!(r2 === r6)) { block = 365; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 365; continue; }
            r2 = r4[9];
            block = 449; continue;
          case 365:
            r3 = r9[5];
            r8 = r3.jsxs;
            r3 = r9[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[6];
            r9 = r9.sectionRow;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 449:
            return r2;
        }
      }
    }, env);
  }

  // F16165 · PanelEmpty
  function make16165(env) {
    return H.capture(function PanelEmpty(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = r3[0];
            r2 = r3[1];
            r4 = r2[6];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 5;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = arg1;
            r5 = r5.text;
            r2 = r2[7];
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r7 = r2.colors;
            r6 = r4[0];
            r2 = r7.textMuted;
            if (!(r6 === r2)) { block = 85; continue; }
            r6 = r4[1];
            block = 143; continue;
          case 85:
            r2 = r3[6];
            r8 = r2.empty;
            r2 = [];
            r2[0] = r8;
            r8 = {color: null};
            r9 = r7.textMuted;
            r8.color = r9;
            r2[1] = r8;
            r7 = r7.textMuted;
            r0 = 0;
            r4[r0] = r7;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 143:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 165; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 165; continue; }
            r2 = r4[4];
            block = 227; continue;
          case 165:
            r7 = r3[5];
            r8 = r7.jsx;
            r3 = r3[3];
            r7 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r3;
            r2 = r3;
          case 227:
            return r2;
        }
      }
    }, env);
  }

  // F16166 · formatDuration
  function make16166(env) {
    return H.capture(function formatDuration(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.isFinite;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (r3) {
        r0 = 0;
        if (!(r5 <= r0)) {
          r0 = 1000;
          if (!(r5 < r0)) {
            r1 = r5 / r0;
            r3 = r1.toFixed;
            r0 = 1;
            r7 = Reflect.apply(r3, r1, [r0]);
            r3 = H.globalValue("HermesInternal");
            r6 = r3.concat;
            r4 = "s";
            r3 = "";
            r3 = Reflect.apply(r6, r3, [r7, r4]);
            return r3;
          }
          r4 = H.globalValue("Math");
          r3 = r4.round;
          r5 = Reflect.apply(r3, r4, [r5]);
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r3 = "ms";
          r2 = "";
          r2 = Reflect.apply(r4, r2, [r5, r3]);
          return r2;
        }
      }
      r2 = "0ms";
      return r2;
    }, env);
  }

  // F16167 · formatBytes
  function make16167(env) {
    return H.capture(function formatBytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r3 = globalThis;
      r5 = H.globalValue("Number");
      r4 = r5.isFinite;
      r4 = Reflect.apply(r4, r5, [r6]);
      if (r4) {
        r1 = 0;
        if (!(r6 <= r1)) {
          r1 = 1024;
          if (!(r6 < r1)) {
            r0 = 1048576;
            if (!(r6 < r0)) {
              r0 = r6 / r1;
              r2 = r0 / r1;
              r4 = r2.toFixed;
              r0 = 1;
              r8 = Reflect.apply(r4, r2, [r0]);
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r5 = "MB";
              r4 = "";
              r4 = Reflect.apply(r7, r4, [r8, r5]);
              return r4;
            }
            r0 = r6 / r1;
            r4 = r0.toFixed;
            r1 = 1;
            r8 = Reflect.apply(r4, r0, [r1]);
            r4 = H.globalValue("HermesInternal");
            r7 = r4.concat;
            r5 = "KB";
            r4 = "";
            r4 = Reflect.apply(r7, r4, [r8, r5]);
            return r4;
          }
          r5 = H.globalValue("Math");
          r4 = r5.round;
          r6 = Reflect.apply(r4, r5, [r6]);
          r3 = H.globalValue("HermesInternal");
          r5 = r3.concat;
          r4 = "B";
          r3 = "";
          r3 = Reflect.apply(r5, r3, [r6, r4]);
          return r3;
        }
      }
      r3 = "0B";
      return r3;
    }, env);
  }

  // F16168 · formatTime
  function make16168(env) {
    return H.capture(function formatTime(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = globalThis;
      r5 = H.globalValue("Date");
      r4 = void 0;
      r13 = arg1;
      r14 = r4;
      r3 = Reflect.construct(r5, [r13]);
      r4 = H.isObject(r3) ? r3 : r4;
      r3 = r4.getHours;
      r6 = Reflect.apply(r3, r4, []);
      r0 = 10;
      if (!(r6 < r0)) {
        r3 = H.globalValue("String");
        r1 = void 0;
        r7 = Reflect.apply(r3, r1, [r6]);
      } else {
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r3 = "0";
        r7 = Reflect.apply(r5, r3, [r6]);
      }
      r3 = r4.getMinutes;
      r8 = Reflect.apply(r3, r4, []);
      if (!(r8 < r0)) {
        r3 = H.globalValue("String");
        r1 = void 0;
        r6 = Reflect.apply(r3, r1, [r8]);
      } else {
        r3 = H.globalValue("HermesInternal");
        r5 = r3.concat;
        r3 = "0";
        r6 = Reflect.apply(r5, r3, [r8]);
      }
      r3 = r4.getSeconds;
      r8 = Reflect.apply(r3, r4, []);
      if (!(r8 < r0)) {
        r3 = H.globalValue("String");
        r1 = void 0;
        r5 = Reflect.apply(r3, r1, [r8]);
      } else {
        r3 = H.globalValue("HermesInternal");
        r4 = r3.concat;
        r3 = "0";
        r5 = Reflect.apply(r4, r3, [r8]);
      }
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ":";
      r14 = "";
      r13 = r7;
      r12 = r3;
      r11 = r6;
      r10 = r3;
      r9 = r5;
      r2 = Reflect.apply(r4, r14, [r13, r12, r11, r10, r9]);
      return r2;
    }, env);
  }

  return make2302(void 0);
};
