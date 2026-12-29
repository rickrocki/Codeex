// Metro 2775 · styles
module.exports = function(H) {
  // F2776
  function make2776(env) {
    return H.capture(function module2775(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.styles = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value3 = {regionArea: null, workspaces: null, sectionHeaderRow: null, headerIdleRow: null, headerRightGroup: null, archivedHeaderRow: null, clearArchived: null, archivedInitialLoading: null, archivedEmpty: null, listContentFill: null, archivedLoadingMore: null, archivedLoadingText: null, listArea: null, loadingState: null, groupSection: null, dragClip: null, groupWrap: null, emptyText: null, blankBody: null, agentDrawerContent: null, agentDrawerInner: null, agentBarFull: null};
      const value4 = {flexGrow: 1, marginLeft: -4, marginRight: -12, paddingLeft: 4};
      value3.regionArea = value4;
      const value5 = {flexDirection: "column", flexGrow: 1, paddingRight: 12};
      value3.workspaces = value5;
      const value6 = {minHeight: 36, flexDirection: "row", alignItems: "center", borderRadius: 12, borderCurve: "continuous", marginBottom: 4, paddingLeft: 4, justifyContent: "flex-start"};
      value3.sectionHeaderRow = value6;
      const value7 = {flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "center", minWidth: 0};
      value3.headerIdleRow = value7;
      const value8 = {flexDirection: "row", flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center", marginLeft: "auto", minWidth: 0, maxWidth: "100%"};
      value3.headerRightGroup = value8;
      const value9 = {justifyContent: "space-between"};
      value3.archivedHeaderRow = value9;
      const value10 = {height: 32, width: 32, alignItems: "center", justifyContent: "center", borderRadius: 8};
      value3.clearArchived = value10;
      const value11 = {minHeight: 180, alignItems: "center", justifyContent: "center"};
      value3.archivedInitialLoading = value11;
      const value12 = {flexGrow: 1, alignItems: "center", justifyContent: "center"};
      value3.archivedEmpty = value12;
      const value13 = {flexGrow: 1};
      value3.listContentFill = value13;
      const value14 = {flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 8, paddingVertical: 12};
      value3.archivedLoadingMore = value14;
      const value15 = {fontSize: 12, lineHeight: 18};
      value3.archivedLoadingText = value15;
      const value16 = {flex: 1, paddingBottom: 16};
      value3.listArea = value16;
      const value17 = {flex: 1, minHeight: 180, alignItems: "center", justifyContent: "center"};
      value3.loadingState = value17;
      const value18 = {marginBottom: 4};
      value3.groupSection = value18;
      const value19 = {height: 0, overflow: "hidden"};
      value3.dragClip = value19;
      const value20 = {marginBottom: 4};
      value3.groupWrap = value20;
      const value21 = {paddingHorizontal: 12, paddingVertical: 16, fontSize: 13};
      value3.emptyText = value21;
      const value22 = {flex: 1, minHeight: 0};
      value3.blankBody = value22;
      const value23 = {position: "absolute", left: -12, right: -12, bottom: 0, overflow: "hidden"};
      value3.agentDrawerContent = value23;
      const value24 = {flex: 1, overflow: "hidden"};
      value3.agentDrawerInner = value24;
      const value25 = {marginLeft: -12, marginRight: -12};
      value3.agentBarFull = value25;
      const value26 = Reflect.apply(get_create, get_StyleSheet, [value3]);
      exports.styles = value26;
      return void 0;
    }, env);
  }

  return make2776(void 0);
};
