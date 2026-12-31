const React = require('react');
const {AppState, Pressable, StyleSheet, Text, View} = require('react-native');
const {readHealth, connectionState} = require('./connectionState');

function useRelayHealth(url, instance, visible) {
  const [health, setHealth] = React.useState();
  React.useEffect(() => {
    if (!visible || !url) return;
    let generation = 0, misses = 0, timer;
    async function refresh() {
      const current = ++generation;
      const result = await readHealth(url, instance);
      if (current !== generation) return;
      misses = result.relay ? 0 : misses + 1;
      if (misses !== 1) setHealth(result);
      timer = setTimeout(refresh, result.relay && result.computer !== false ? 15000 : 3000);
    }
    function stop() {
      ++generation;
      clearTimeout(timer);
    }
    function resume(state) {
      stop();
      setHealth(undefined);
      if (!state || state === 'active') refresh();
    }
    const listener = AppState.addEventListener('change', resume);
    resume(AppState.currentState);
    return () => { stop(); listener.remove(); };
  }, [url, instance, visible]);
  return health;
}

function statusName(value) {
  return value == null ? '未知' : value ? '在线' : '离线';
}

function Indicator({label, online, colors, dark}) {
  const fill = online == null ? colors.textMuted : online
    ? (dark ? '#43DF83' : '#14AB62') : (dark ? '#FF857C' : '#C63733');
  return (
    <View style={styles.indicator}>
      {online ? <View style={[styles.dot, {backgroundColor: fill}]} /> :
        <View style={[styles.ring, {borderColor: fill}]}>
          {online === false && <View style={[styles.minus, {backgroundColor: fill}]} />}
        </View>}
      <Text style={[styles.label, {color: online ? colors.textSecondary : fill}]}>{label}</Text>
    </View>
  );
}

function ConnectionSummary({device, api, visible, onOpen, colors, dark}) {
  const link = require('../network/pairedLink').useLink(React, globalThis.__r, api);
  const health = useRelayHealth(device.relayHealthUrl, device.relayInstance, visible);
  const {mode, relay, computer} = connectionState(device, health?.relay, health?.computer, link);
  const description = 'Pilot，' + mode + '，中继' + statusName(relay) + '，电脑' + statusName(computer);
  return (
    <Pressable style={styles.summary} accessibilityRole="button" accessibilityLabel={description}
      onPress={() => onOpen({deviceId: device.deviceId, name: device.remark || device.name,
        channel: mode, online: computer === true, credentialState: device.credentialState})}>
      <View style={styles.line}>
        <Text style={[styles.title, {color: colors.text}]}>Pilot</Text>
        <View style={[styles.badge, {backgroundColor: dark ? '#253F5C' : '#DDECFD'}]}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.mode, {color: dark ? '#81C3FF' : '#075FB8'}]}>{mode}</Text>
        </View>
      </View>
      <View style={styles.status}>
        <Indicator label="中继" online={relay} colors={colors} dark={dark} />
        <Indicator label="电脑" online={computer} colors={colors} dark={dark} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  summary: {flex: 1, minWidth: 0, paddingVertical: 3, paddingLeft: 11, gap: 6},
  line: {flexDirection: 'row', alignItems: 'center', gap: 8},
  title: {fontSize: 17, lineHeight: 21, fontWeight: '600', includeFontPadding: false},
  badge: {flexShrink: 1, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5},
  mode: {fontSize: 11.5, lineHeight: 15, fontWeight: '500', includeFontPadding: false},
  status: {flexDirection: 'row', alignItems: 'center', columnGap: 12, flexWrap: 'wrap'},
  indicator: {flexDirection: 'row', alignItems: 'center', gap: 4},
  dot: {width: 7, height: 7, borderRadius: 4, marginHorizontal: 1},
  ring: {width: 9, height: 9, borderRadius: 5, borderWidth: 1.4, alignItems: 'center', justifyContent: 'center'},
  minus: {width: 4.5, height: 1.3},
  label: {fontSize: 12.5, lineHeight: 16, fontWeight: '500', includeFontPadding: false},
});

function summary({connectionDevice: device, connectionApi, drawerVisible, onOpenConnection}, colors, dark) {
  return <ConnectionSummary key={JSON.stringify([device.deviceId, device.relayHealthUrl, device.relayInstance])}
    device={device} api={connectionApi} visible={drawerVisible} onOpen={onOpenConnection} colors={colors} dark={dark} />;
}

module.exports = {summary};
