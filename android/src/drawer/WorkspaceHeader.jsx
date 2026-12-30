const React = require('react');
const {ActivityIndicator, Pressable, StyleSheet, Text, View} = require('react-native');
const {IconChevronRightOutline14, IconProjectAddOutline16} = globalThis.__r(960);
const {useReportRowHeight} = globalThis.__r(2350);
const {playHaptic} = globalThis.__r(1209);
const {codeexAppearance} = require('../appearance');
const {codeexWorkspaceAction} = require('../workspaces');

function WorkspaceHeader({device, colors, expanded, loading, onToggle, onAddWorkspace, onDragHandleLayout}) {
  const {text, accent} = codeexAppearance(colors);
  const measure = useReportRowHeight('device');
  return (
    <View style={styles.row} onLayout={measure}>
      <Pressable style={styles.title} onLayout={onDragHandleLayout} accessibilityRole="button"
        accessibilityState={{expanded}} onPress={() => { playHaptic('tick'); onToggle(); }}>
        <Text style={[styles.label, {color: text}]}>工作区</Text>
        {loading ? <ActivityIndicator size="small" color={accent} /> :
          !expanded && <IconChevronRightOutline14 size={14} color={text} />}
      </Pressable>
      <Pressable style={styles.add} hitSlop={4} accessibilityRole="button" accessibilityLabel="新建工作区"
        onPress={codeexWorkspaceAction(device, onAddWorkspace)}>
        <IconProjectAddOutline16 size={16} color={accent} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', alignItems: 'center', paddingLeft: 4, minHeight: 42},
  title: {flex: 1, minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 6},
  label: {fontSize: 14, fontWeight: '600'},
  add: {width: 36, height: 36, alignItems: 'center', justifyContent: 'center'},
});

module.exports = {header: props => <WorkspaceHeader {...props} />};
