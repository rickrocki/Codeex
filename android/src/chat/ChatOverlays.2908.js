// Metro 2908 · ChatOverlays
module.exports = function(H) {
  // F2909
  function make2909(env) {
    return H.capture(function module2908(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatOverlays = make18749(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[0];
      const imported5 = metroRequire(value7);
      const get_default3 = imported5.default;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const value9 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[3] = value9;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      scope[4] = imported7;
      return void 0;
    }, env);
  }

  // F18749 · ChatOverlays
  function make18749(env) {
    return H.capture(function ChatOverlays(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r14 = H.scope(null);
            r6 = arg1;
            r12 = r4[0];
            r10 = r4[1];
            r3 = r10[5];
            r1 = void 0;
            r3 = Reflect.apply(r12, r1, [r3]);
            r3 = r3.c;
            r0 = 47;
            r5 = Reflect.apply(r3, r1, [r0]);
            r19 = r6.api;
            r8 = r6.sessionId;
            r7 = r6.subagentParentId;
            r13 = r6.teamProjection;
            r18 = r6.onRefreshStats;
            r3 = r6.onManageModels;
            r15 = r6.pageKey;
            r17 = r6.composerBottomInset;
            r16 = r6.model;
            r14[0] = r16;
            r9 = r6.presets;
            r14[1] = r9;
            r6 = r5[0];
            if (!(r6 === r19)) { block = 163; continue; }
            r6 = r5[1];
            if (!(r6 === r18)) { block = 163; continue; }
            r6 = r5[2];
            if (!(r6 === r15)) { block = 163; continue; }
            r6 = r5[3];
            if (!(r6 === r8)) { block = 163; continue; }
            r6 = r5[4];
            if (!(r6 === r7)) { block = 163; continue; }
            r6 = r5[5];
            if (!(r6 === r13)) { block = 163; continue; }
            r11 = r5[6];
            block = 248; continue;
          case 163:
            r6 = {api: null, sessionId: null, projection: null, refreshStats: null, subagentParentId: null, pageKey: null};
            r6.api = r19;
            r6.sessionId = r8;
            r6.projection = r13;
            r6.refreshStats = r18;
            r6.subagentParentId = r7;
            r6.pageKey = r15;
            r0 = 0;
            r5[r0] = r19;
            r0 = 1;
            r5[r0] = r18;
            r0 = 2;
            r5[r0] = r15;
            r0 = 3;
            r5[r0] = r8;
            r0 = 4;
            r5[r0] = r7;
            r0 = 5;
            r5[r0] = r13;
            r0 = 6;
            r5[r0] = r6;
            r11 = r6;
          case 248:
            r6 = r10[6];
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.useChatTeamMode;
            r6 = Reflect.apply(r6, r1, [r11]);
            r15 = r16.modelLoading;
            if (r15) { block = 283; continue; }
            r15 = r16.modelHydrating;
          case 283:
            r11 = r5[7];
            if (!(r11 === r16)) { block = 297; continue; }
            r13 = r5[8];
            block = 319; continue;
          case 297:
            r11 = make29602(r14);
            r0 = 7;
            r5[r0] = r16;
            r0 = 8;
            r5[r0] = r11;
            r13 = r11;
          case 319:
            r11 = void 0;
            if (r7) { block = 327; continue; }
            r11 = r3;
          case 327:
            r3 = r5[9];
            if (!(r3 === r17)) { block = 790; continue; }
            r7 = r5[10];
            r3 = r16.currentModelId;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[11];
            r3 = r16.currentProviderId;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[12];
            r3 = r16.currentReasoning;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[13];
            r3 = r16.currentVendor;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[14];
            r3 = r16.effectiveEffort;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[15];
            r3 = r16.effortChoices;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[16];
            r3 = r16.effortLabel;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[17];
            r3 = r16.liveModelBadge;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[18];
            r3 = r16.modelLabel;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[19];
            r3 = r16.modelOpen;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[20];
            r3 = r16.modelPane;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[21];
            r3 = r16.modelPickerAnchor;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[22];
            r3 = r16.modelVendors;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[23];
            r3 = r16.modelVisibility;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[24];
            r3 = r16.optionRows;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[25];
            r3 = r16.pickEffort;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[26];
            r3 = r16.pickModel;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[27];
            r3 = r16.pickOption;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[28];
            r3 = r16.routableModelGroups;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[29];
            r3 = r16.setModelPane;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[30];
            r3 = r16.toggleModelHidden;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[31];
            r3 = r16.visibleModelGroups;
            if (!(r7 === r3)) { block = 790; continue; }
            r3 = r5[32];
            if (!(r3 === r15)) { block = 790; continue; }
            r3 = r5[33];
            if (!(r3 === r13)) { block = 790; continue; }
            r3 = r5[34];
            if (!(r3 === r11)) { block = 790; continue; }
            r7 = r5[35];
            r3 = r6.available;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[36];
            r3 = r6.enabled;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[37];
            r3 = r6.pending;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[38];
            r3 = r6.toggle;
            if (!(r7 === r3)) { block = 790; continue; }
            r7 = r5[39];
            block = 1472; continue;
          case 790:
            r3 = r4[4];
            r19 = r3.jsx;
            r3 = r4[2];
            r18 = r3.default;
            r3 = {visible: null, bottomInset: null, anchor: null, pane: null, loading: null, groups: null, vendors: null, label: null, labelBadge: null, currentProviderId: null, currentModelId: null, currentVendor: null, currentReasoning: null, effectiveEffort: null, effortLabel: null, effortChoices: null, optionRows: null, allGroups: null, modelVisibility: null, onToggleModelHidden: null, teamAvailable: null, teamEnabled: null, teamPending: null, onToggleTeam: null, onClose: null, onPaneChange: null, onPickModel: null, onPickEffort: null, onPickOption: null, onManageModels: null};
            r20 = r16.modelOpen;
            r3.visible = r20;
            r3.bottomInset = r17;
            r20 = r16.modelPickerAnchor;
            r3.anchor = r20;
            r20 = r16.modelPane;
            r3.pane = r20;
            r3.loading = r15;
            r20 = r16.visibleModelGroups;
            r3.groups = r20;
            r20 = r16.modelVendors;
            r3.vendors = r20;
            r20 = r16.modelLabel;
            r3.label = r20;
            r20 = r16.liveModelBadge;
            r3.labelBadge = r20;
            r20 = r16.currentProviderId;
            r3.currentProviderId = r20;
            r20 = r16.currentModelId;
            r3.currentModelId = r20;
            r20 = r16.currentVendor;
            r3.currentVendor = r20;
            r20 = r16.currentReasoning;
            r3.currentReasoning = r20;
            r20 = r16.effectiveEffort;
            r3.effectiveEffort = r20;
            r20 = r16.effortLabel;
            r3.effortLabel = r20;
            r20 = r16.effortChoices;
            r3.effortChoices = r20;
            r20 = r16.optionRows;
            r3.optionRows = r20;
            r20 = r16.routableModelGroups;
            r3.allGroups = r20;
            r20 = r16.modelVisibility;
            r3.modelVisibility = r20;
            r20 = r16.toggleModelHidden;
            r3.onToggleModelHidden = r20;
            r20 = r6.available;
            r3.teamAvailable = r20;
            r20 = r6.enabled;
            r3.teamEnabled = r20;
            r20 = r6.pending;
            r3.teamPending = r20;
            r20 = r6.toggle;
            r3.onToggleTeam = r20;
            r3.onClose = r13;
            r20 = r16.setModelPane;
            r3.onPaneChange = r20;
            r20 = r16.pickModel;
            r3.onPickModel = r20;
            r20 = r16.pickEffort;
            r3.onPickEffort = r20;
            r20 = r16.pickOption;
            r3.onPickOption = r20;
            r3.onManageModels = r11;
            r3 = Reflect.apply(r19, r1, [r18, r3]);
            r0 = 9;
            r5[r0] = r17;
            r17 = r16.currentModelId;
            r0 = 10;
            r5[r0] = r17;
            r17 = r16.currentProviderId;
            r0 = 11;
            r5[r0] = r17;
            r17 = r16.currentReasoning;
            r0 = 12;
            r5[r0] = r17;
            r17 = r16.currentVendor;
            r0 = 13;
            r5[r0] = r17;
            r17 = r16.effectiveEffort;
            r0 = 14;
            r5[r0] = r17;
            r17 = r16.effortChoices;
            r0 = 15;
            r5[r0] = r17;
            r17 = r16.effortLabel;
            r0 = 16;
            r5[r0] = r17;
            r17 = r16.liveModelBadge;
            r0 = 17;
            r5[r0] = r17;
            r17 = r16.modelLabel;
            r0 = 18;
            r5[r0] = r17;
            r17 = r16.modelOpen;
            r0 = 19;
            r5[r0] = r17;
            r17 = r16.modelPane;
            r0 = 20;
            r5[r0] = r17;
            r17 = r16.modelPickerAnchor;
            r0 = 21;
            r5[r0] = r17;
            r17 = r16.modelVendors;
            r0 = 22;
            r5[r0] = r17;
            r17 = r16.modelVisibility;
            r0 = 23;
            r5[r0] = r17;
            r17 = r16.optionRows;
            r0 = 24;
            r5[r0] = r17;
            r17 = r16.pickEffort;
            r0 = 25;
            r5[r0] = r17;
            r17 = r16.pickModel;
            r0 = 26;
            r5[r0] = r17;
            r17 = r16.pickOption;
            r0 = 27;
            r5[r0] = r17;
            r17 = r16.routableModelGroups;
            r0 = 28;
            r5[r0] = r17;
            r17 = r16.setModelPane;
            r0 = 29;
            r5[r0] = r17;
            r17 = r16.toggleModelHidden;
            r0 = 30;
            r5[r0] = r17;
            r16 = r16.visibleModelGroups;
            r0 = 31;
            r5[r0] = r16;
            r0 = 32;
            r5[r0] = r15;
            r0 = 33;
            r5[r0] = r13;
            r0 = 34;
            r5[r0] = r11;
            r11 = r6.available;
            r0 = 35;
            r5[r0] = r11;
            r11 = r6.enabled;
            r0 = 36;
            r5[r0] = r11;
            r11 = r6.pending;
            r0 = 37;
            r5[r0] = r11;
            r6 = r6.toggle;
            r0 = 38;
            r5[r0] = r6;
            r0 = 39;
            r5[r0] = r3;
            r7 = r3;
          case 1472:
            r6 = r5[40];
            r3 = globalThis;
            r13 = H.globalValue("Symbol");
            r11 = r13.for;
            r3 = "react.memo_cache_sentinel";
            r3 = Reflect.apply(r11, r13, [r3]);
            if (r6 === r3) { block = 1508; continue; }
            r11 = r5[40];
            block = 1544; continue;
          case 1508:
            r3 = r4[4];
            r13 = r3.jsx;
            r3 = r4[3];
            r6 = r3.default;
            r3 = {};
            r3 = Reflect.apply(r13, r1, [r6, r3]);
            r0 = 40;
            r5[r0] = r3;
            r11 = r3;
          case 1544:
            r3 = r5[41];
            if (!(r3 === r9)) { block = 1569; continue; }
            r3 = r5[42];
            if (!(r3 === r8)) { block = 1569; continue; }
            r6 = r5[43];
            block = 1709; continue;
          case 1569:
            r3 = null;
            if (r8) { block = 1685; continue; }
            r13 = r9.presetSelected;
            r3 = null;
            if (!r13) { block = 1685; continue; }
            r13 = r9.presetMenuAnchor;
            r3 = null;
            if (!r13) { block = 1685; continue; }
            r13 = r4[4];
            r13 = r13.jsx;
            r10 = r10[7];
            r10 = Reflect.apply(r12, r1, [r10]);
            r12 = r10.AgentPresetMenu;
            r10 = {anchor: null, options: null, selectedId: null, onPick: null, onClose: null};
            r15 = r9.presetMenuAnchor;
            r10.anchor = r15;
            r15 = r9.presetOptions;
            r10.options = r15;
            r15 = r9.presetSelectedId;
            r10.selectedId = r15;
            r15 = r9.pickPreset;
            r10.onPick = r15;
            r14 = make29603(r14);
            r10.onClose = r14;
            r3 = Reflect.apply(r13, r1, [r12, r10]);
          case 1685:
            r0 = 41;
            r5[r0] = r9;
            r0 = 42;
            r5[r0] = r8;
            r0 = 43;
            r5[r0] = r3;
            r6 = r3;
          case 1709:
            r3 = r5[44];
            if (!(r3 === r7)) { block = 1731; continue; }
            r3 = r5[45];
            if (!(r3 === r6)) { block = 1731; continue; }
            r3 = r5[46];
            block = 1801; continue;
          case 1731:
            r4 = r4[4];
            r9 = r4.jsxs;
            r8 = r4.Fragment;
            r4 = {children: null};
            r10 = [];
            r10[0] = r7;
            r10[1] = r11;
            r10[2] = r6;
            r4.children = r10;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 44;
            r5[r0] = r7;
            r0 = 45;
            r5[r0] = r6;
            r0 = 46;
            r5[r0] = r4;
            r3 = r4;
          case 1801:
            return r3;
        }
      }
    }, env);
  }

  // F29602 · t3
  function make29602(env) {
    return H.capture(function t3() {
      const value = env[0];
      const get_setModelOpen = value.setModelOpen;
      return Reflect.apply(get_setModelOpen, value, [false]);
    }, env);
  }

  // F29603 · onClose
  function make29603(env) {
    return H.capture(function onClose() {
      const value = env[1];
      const get_setPresetMenuAnchor = value.setPresetMenuAnchor;
      return Reflect.apply(get_setPresetMenuAnchor, value, [null]);
    }, env);
  }

  return make2909(void 0);
};
