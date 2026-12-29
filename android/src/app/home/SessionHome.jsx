const React = require('react');
const {FlatList, Keyboard, Pressable, StyleSheet, Text, TextInput, View} = require('react-native');
const {codeexAppearance} = require('../../appearance');
const {homeSessions, splitSessions, sessionTime} = require('./homeSessions');
const {useTheme} = globalThis.__r(1079);
const {useSafeAreaInsets} = globalThis.__r(594);
const {IconSearchOutline14: Search} = globalThis.__r(960);
const {StatusGlyph} = globalThis.__r(2367);
const {streamStatusOf, foregroundNow} = globalThis.__r(1535);
const {requestSessionOpen} = globalThis.__r(2769);

function HomeAction({back, search}) {
  const colors = codeexAppearance(useTheme().colors);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={back ? '看板' : '搜索会话'}
      style={styles.action} onPress={() => {
        Keyboard.dismiss();
        if (back) back();
        else search.current?.();
      }}>
      {back ? <Text style={[styles.link, {color: colors.accent}]}>看板</Text>
        : <Search size={20} color={colors.textSecondary} />}
    </Pressable>
  );
}

function boardButton(back) {
  return <HomeAction key="board" back={back} />;
}

function searchButton(search, right) {
  return <View style={styles.horizontal}>{right}<HomeAction search={search} /></View>;
}

function board(props, top, bottom, empty) {
  return <SessionHome {...props} top={top} bottom={bottom} empty={empty} />;
}

function Indicator({row, kind, colors}) {
  const dark = colors.background === '#000000';
  if (row.waiting || kind === 'unread') {
    const color = row.waiting ? (dark ? '#FFD34F' : '#E8AE00') : (dark ? '#45B679' : '#18814C');
    return <View style={[styles.dot, {backgroundColor: color}]} />;
  }
  if (row.session.running) return <StatusGlyph kind="running" color={colors.textMuted} />;
  return null;
}

function Time({row, colors}) {
  const [, tick] = React.useReducer(n => n + 1, 0);
  const running = row.session.running;
  const stream = running && !row.waiting && streamStatusOf(row.deviceId, row.session.sessionId);
  const start = stream?.turnStartedAt || row.session.runningSince || row.session.turnStartedAt;
  const interval = row.waiting ? 0 : !running ? 60000 : start ? 1000 : 0;
  React.useEffect(() => {
    if (!interval) return;
    const timer = setInterval(tick, interval);
    return () => clearInterval(timer);
  }, [interval]);
  return <Text style={[styles.time, {color: row.waiting ? colors.accent : colors.textMuted}]}>{sessionTime(row, stream?.turnStartedAt ? foregroundNow() : Date.now(), start)}</Text>;
}

function SessionHome({project, groups, devices, deviceId, actions, markRead, refresh, refreshing, top, bottom, empty, search}) {
  const colors = codeexAppearance(useTheme().colors);
  const insets = useSafeAreaInsets();
  const dark = colors.background === '#000000';
  const highlight = {backgroundColor: dark ? '#29292E' : '#F7F9FB'};
  const [query, setQuery] = React.useState(null);
  const [keyboard, setKeyboard] = React.useState(0);
  const [expanded, setExpanded] = React.useState(false);
  const list = React.useRef(null);
  const rows = React.useMemo(() => homeSessions(project(groups, devices), devices, deviceId),
    [project, groups, devices, deviceId]);
  const sections = React.useMemo(() => splitSessions(rows, query || ''), [rows, query]);
  const {working, unread, recent} = sections;
  React.useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', e => setKeyboard(e.endCoordinates.height));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboard(0));
    return () => { show.remove(); hide.remove(); };
  }, []);
  const limit = Math.max(2, Math.min(5, 9 - working.length - unread.length));
  const searching = query !== null;
  React.useImperativeHandle(search, () => () => {
    setQuery(searching ? null : '');
    list.current?.scrollToOffset({offset: 0, animated: false});
  }, [searching]);

  function open(row) {
    const {session, deviceId} = row;
    requestSessionOpen((deviceId || '') + '|' + session.sessionId, () => {
      Keyboard.dismiss();
      actions.onOpenSession(session.sessionId, row.title, deviceId);
      actions.onSessionRead(session.sessionId, deviceId);
    });
  }

  if (!rows.length && !searching) return empty;
  const data = [];
  function section(kind, title, items, link, press) {
    if (!items.length) return;
    data.push({key: kind, title, link, press, count: kind !== 'recent' && items.length});
    const length = kind === 'recent' && !expanded && !searching ? Math.min(limit, items.length) : items.length;
    for (let i = 0; i < length; i++) {
      const row = items[i];
      data.push({key: row.key, row, kind, divider: i + 1 < length && !row.waiting});
    }
  }
  section('working', '正在工作', working);
  section('unread', '未读会话', unread, !searching && '全部标为已读', () => markRead(unread));
  section('recent', '最近会话', recent, !searching && recent.length > limit && (expanded ? '收起' : '展开全部'),
    () => setExpanded(value => !value));

  function renderItem({item}) {
    const {row, kind} = item;
    if (!row) return (
      <View style={styles.heading}>
        <Text accessibilityRole="header" style={[styles.headingText, {color: colors.text}]}>{item.title}</Text>
        {!!item.count && <Text style={[styles.count, {color: colors.textMuted}]}>{item.count}</Text>}
        {!!item.link && <Pressable accessibilityRole="button" style={styles.more} onPress={item.press}>
          <Text style={[styles.link, {color: colors.accent}]}>{item.link}</Text>
        </Pressable>}
      </View>
    );
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={[row.title, row.detail, row.waiting || (kind === 'unread' ? '未读' : '')].filter(Boolean).join('，')}
        onPress={() => open(row)} style={({pressed}) => [styles.row, (pressed || row.waiting) && highlight]}>
        <View style={styles.status}><Indicator row={row} kind={kind} colors={colors} /></View>
        <View style={[styles.line, item.divider && {borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.border}]}>
          <View style={styles.info}>
            <Text numberOfLines={1} style={[styles.title, {color: colors.text}]}>{row.title}</Text>
            {!!row.detail && <Text numberOfLines={1} style={[styles.detail, {color: colors.textMuted}]}>{row.detail}</Text>}
          </View>
          <Time row={row} colors={colors} />
        </View>
      </Pressable>
    );
  }

  return (
    <View style={{flex: 1, marginTop: top, marginBottom: bottom + Math.max(insets.bottom, keyboard)}}>
      {searching && <View style={styles.search}>
        <TextInput autoFocus placeholder="搜索会话或工作区" placeholderTextColor={colors.textMuted} value={query}
          onChangeText={setQuery} style={[styles.field, {backgroundColor: colors.cardBg, color: colors.text}]} />
        <Pressable accessibilityRole="button" style={styles.action} onPress={() => setQuery(null)}>
          <Text style={[styles.link, {color: colors.accent}]}>取消</Text>
        </Pressable>
      </View>}
      <FlatList ref={list} data={data} renderItem={renderItem} keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag" contentContainerStyle={styles.list}
        onRefresh={refresh} refreshing={!!refreshing}
        ListEmptyComponent={<Text style={[styles.empty, {color: colors.textMuted}]}>没有匹配的会话</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  horizontal: {flexDirection: 'row', alignItems: 'center'},
  action: {minWidth: 40, minHeight: 40, alignItems: 'center', justifyContent: 'center'},
  list: {paddingHorizontal: 14, paddingBottom: 12},
  search: {flexDirection: 'row', paddingHorizontal: 14, marginTop: 8, gap: 6},
  field: {flex: 1, fontSize: 15, paddingHorizontal: 12, borderRadius: 10},
  empty: {textAlign: 'center', marginTop: 30, fontSize: 14},
  heading: {flexDirection: 'row', alignItems: 'center', minHeight: 40, paddingHorizontal: 7, marginTop: 6},
  headingText: {fontSize: 16.5, lineHeight: 22, fontWeight: '600'},
  count: {marginLeft: 7, fontSize: 14},
  more: {marginLeft: 'auto', justifyContent: 'center', minHeight: 40},
  link: {fontSize: 13.5, fontWeight: '500'},
  row: {flexDirection: 'row', alignItems: 'center', paddingRight: 9, borderRadius: 10},
  status: {width: 34, alignItems: 'center', justifyContent: 'center'},
  dot: {width: 8, height: 8, borderRadius: 4},
  line: {flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 48, paddingVertical: 5},
  info: {flex: 1, paddingRight: 8},
  title: {fontWeight: '600', fontSize: 15, lineHeight: 20},
  detail: {fontSize: 12, lineHeight: 17},
  time: {fontSize: 12.5, fontVariant: ['tabular-nums']},
});

module.exports = {board, boardButton, searchButton};
