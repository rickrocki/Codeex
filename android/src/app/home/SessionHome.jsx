const React = require('react');
const {Animated, Dimensions, Easing, FlatList, Keyboard, Pressable, StyleSheet, Text, TextInput, View} = require('react-native');
const {codeexAppearance} = require('../../appearance');
const {homeSessions, boardRows, reconcileSubmissions, splitSessions, sessionTime} = require('./homeSessions');
const {useTheme} = globalThis.__r(1079);
const {useReduceMotionPreference} = globalThis.__r(958);
const {useSafeAreaInsets} = globalThis.__r(594);
const {IconSearchOutline14: Search} = globalThis.__r(960);
const {BoardLight, useBoardLight} = require('./BoardLight');
const RunningBorder = require('./RunningBorder');
const {useBoardZoom} = require('./BoardZoom');
const {streamStatusOf, foregroundNow} = globalThis.__r(1535);
const {requestSessionOpen} = globalThis.__r(2769);

function SearchAction({search}) {
  const colors = codeexAppearance(useTheme().colors);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="搜索会话"
      style={styles.action} onPress={() => {
        Keyboard.dismiss();
        search.current?.();
      }}>
      <Search size={20} color={colors.textSecondary} />
    </Pressable>
  );
}

function searchButton(search, right) {
  return <View style={styles.horizontal}>{right}<SearchAction search={search} /></View>;
}

function board(props, top, bottom, empty) {
  return <SessionHome {...props} top={top} bottom={bottom} empty={empty} />;
}

function FocusCard({row, colors, dark, motion, onPress, label}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={({pressed}) => [styles.focus, pressed && styles.pressed]}>
      <BoardLight motion={motion} dark={dark} edge />
      <View style={[styles.inner, {backgroundColor: dark ? '#172239' : '#eff6ff'}]}>
        <BoardLight motion={motion} dark={dark} />
        <View style={styles.focusBody}>
          <View style={styles.horizontal}>
            <View style={[styles.ring, {borderColor: dark ? '#ffcc65' : '#f8a308'}]} />
            <Text style={[styles.label, {color:dark ? '#ffd585' : '#965100'}]}>{row.waiting}</Text>
          </View>
          <Text style={[styles.focusTitle, {color:colors.text}]} numberOfLines={2}>{row.title}</Text>
          {!!row.detail && <Text style={[styles.detail, {color:dark ? '#c3cfe1' : '#465a77'}]} numberOfLines={1}>{row.detail}</Text>}
        </View>
        <View style={[styles.arrow, {backgroundColor:dark ? '#245bc0' : '#367aff'}]}>
          <View style={styles.shaft}/><View style={styles.tip}/>
        </View>
      </View>
    </Pressable>
  );
}

function RunningCard({row, label, motion, dark, colors, open, children}) {
  const zoom = useBoardZoom();
  const card = React.useRef(null);
  const visit = () => {
    if (zoom) zoom(card.current, {
      sessionId:row.session.sessionId, deviceId:row.deviceId, title:row.title, detail:row.detail,
      colors, wave:<ActivityWave color={colors.accent}/>,
    }, () => open(row));
    else open(row);
  };
  return <Pressable ref={card} disabled={row.submitting} onPress={visit} accessibilityRole="button" accessibilityLabel={label}
    style={({pressed}) => [styles.running, pressed && {opacity:0.92}]}>
    <RunningBorder {...{motion, dark}}>{children}</RunningBorder>
  </Pressable>;
}

function ActivityWave({color}) {
  return <View style={styles.wave}>{[5, 11, 18, 9, 5, 14, 8].map((height, i) =>
    <View key={i} style={{height, width:2, borderRadius:1, backgroundColor:color}} />)}</View>;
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
  return <Text style={[styles.time, {color: running ? colors.accent : colors.textSecondary}]}>{sessionTime(row, stream?.turnStartedAt ? foregroundNow() : Date.now(), start)}</Text>;
}

function BoardContent({children, style}) {
  const reduce = useReduceMotionPreference();
  const [entrance] = React.useState(() => new Animated.Value(reduce ? 1 : 0));
  React.useLayoutEffect(() => {
    if (reduce) { entrance.setValue(1); return; }
    const fade = Animated.timing(entrance, {
      toValue:1, duration:285, easing:Easing.out(Easing.cubic),
      useNativeDriver:true, isInteraction:false,
    });
    fade.start();
    return () => fade.stop();
  }, [entrance, reduce]);
  return <Animated.View style={[style, {
    opacity:entrance, transform:[{translateY:entrance.interpolate({inputRange:[0,1], outputRange:[8,0]})}],
  }]}>{children}</Animated.View>;
}

// Move the real cell above the recent rows, keeping its final space in the list.
function BoardCell({item, children, ...props}) {
  const node = React.useRef(null);
  const [entry] = React.useState(() => item.fromComposer == null ? null :
    {bottom:item.fromComposer, offset:new Animated.Value(0), opacity:new Animated.Value(0)});
  React.useLayoutEffect(() => {
    if (!entry) return;
    let animation;
    const frame = requestAnimationFrame(() => {
      node.current?.measureInWindow((x, y, width, height) => {
        if (!node.current) return;
        entry.offset.setValue(Math.max(36, Dimensions.get('window').height - entry.bottom - height - y));
        entry.opacity.setValue(1);
        animation = Animated.timing(entry.offset, {toValue:0, duration:360,
          easing:Easing.out(Easing.cubic), useNativeDriver:true, isInteraction:false});
        animation.start();
      });
    });
    return () => { cancelAnimationFrame(frame); animation?.stop(); };
  }, [entry]);
  if (!entry) return <View {...props}>{children}</View>;
  return <View {...props} collapsable={false} ref={node} style={[props.style, {zIndex:1}]}>
    <Animated.View style={{opacity:entry.opacity, transform:[{translateY:entry.offset}]}}>{children}</Animated.View>
  </View>;
}

function SessionHome({project, groups, devices, deviceId, actions, markRead, refresh, refreshing, top, bottom, empty, search, tasks}) {
  const colors = codeexAppearance(useTheme().colors);
  const insets = useSafeAreaInsets();
  const dark = colors.background === '#000000';
  const [query, setQuery] = React.useState(null);
  const [keyboard, setKeyboard] = React.useState(0);
  const [expanded, setExpanded] = React.useState(false);
  const list = React.useRef(null);
  const {submissions, setSubmissions, arrival} = tasks;
  const reduce = useReduceMotionPreference();
  const synced = React.useMemo(() => homeSessions(project(groups, devices), devices, deviceId),
    [project, groups, devices, deviceId]);
  const rows = React.useMemo(() => boardRows(synced, submissions, devices), [synced, submissions, devices]);
  React.useEffect(() => {
    if (!submissions.length) return;
    const reconcile = () => setSubmissions(jobs => reconcileSubmissions(jobs, synced, Date.now()));
    reconcile();
    const due = submissions.filter(job => job.sentAt && !job.seen).map(job => job.sentAt + 15000);
    if (!due.length) return;
    const timer = setTimeout(reconcile, Math.max(0, Math.min(...due) - Date.now()));
    return () => clearTimeout(timer);
  }, [submissions, setSubmissions, synced]);
  const sections = React.useMemo(() => splitSessions(rows, query || ''), [rows, query]);
  const {working, unread, recent} = sections;
  const motion = useBoardLight(rows.length > 0);
  React.useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', e => setKeyboard(e.endCoordinates.height));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboard(0));
    return () => { show.remove(); hide.remove(); };
  }, []);
  const limit = Math.max(2, Math.min(5, 8 - working.length));
  const searching = query !== null;
  const destination = arrival ? working.findIndex(row => row.key === arrival) : -1;
  React.useLayoutEffect(() => {
    if (arrival) setQuery(null);
  }, [arrival]);
  React.useLayoutEffect(() => {
    if (destination < 0 || searching) return;
    const frame = requestAnimationFrame(() => list.current?.scrollToIndex({
      index:destination, viewPosition:0.8, animated:false,
    }));
    return () => cancelAnimationFrame(frame);
  }, [arrival, destination, searching]);
  React.useImperativeHandle(search, () => () => {
    setQuery(searching ? null : '');
    list.current?.scrollToOffset({offset: 0, animated: false});
  }, [searching]);

  function open(row) {
    const {session, deviceId} = row;
    requestSessionOpen((deviceId || '') + '|' + session.sessionId, () => {
      Keyboard.dismiss();
      actions.onOpenSession(session.sessionId, row.title, deviceId, actions.onSessionRead);
    });
  }

  if (!rows.length && !searching) return empty;
  const data = [];
  const dock = bottom + Math.max(insets.bottom, keyboard);
  for (const row of working) data.push({key: row.key, row, kind: 'working',
    fromComposer:!reduce && row.key === arrival ? dock : null});
  const visibleRecent = expanded || searching ? recent : recent.slice(0, Math.max(1, limit - unread.length));
  if (unread.length || recent.length) {
    data.push({key:'recent', title:'最近会话'});
    const all = unread.concat(visibleRecent);
    all.forEach((row, i) => data.push({key:row.key, row, kind: i < unread.length ? 'unread' : 'recent', divider:i + 1 < all.length}));
  }

  function renderItem({item}) {
    const {row, kind} = item;
    if (!row) return (
      <View style={styles.heading}>
        <Text accessibilityRole="header" style={[styles.headingText, {color: colors.text}]}>{item.title}</Text>
        <View style={styles.links}>
          {!searching && unread.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="全部标为已读" style={styles.more} onPress={() => markRead(unread)}>
            <Text style={[styles.link, {color: colors.accent}]}>全部已读</Text>
          </Pressable>}
          {!searching && (recent.length > visibleRecent.length || expanded) && <Pressable accessibilityRole="button" style={styles.more} onPress={() => setExpanded(value => !value)}>
            <Text style={[styles.link, {color: colors.accent}]}>{expanded ? '收起' : '展开全部'}</Text>
          </Pressable>}
        </View>
      </View>
    );
    const running = kind === 'working';
    const label = [row.waiting || (running ? '运行中' : kind === 'unread' ? '未读' : ''), row.title, row.detail].filter(Boolean).join('，');
    if (row.waiting) return <FocusCard row={row} colors={colors} dark={dark} motion={motion} label={label} onPress={() => open(row)} />;
    const content = <>
      {running ? <ActivityWave color={colors.accent} /> :
        <View style={styles.status}>{kind === 'unread' && <View style={[styles.dot, {backgroundColor:dark ? '#63dc95' : '#23ac61'}]} />}</View>}
        <View style={[styles.line, item.divider && {borderBottomWidth: StyleSheet.hairlineWidth, borderColor:dark ? '#323b48' : '#cad9ec'}]}>
          <View style={styles.info}>
            <Text numberOfLines={1} style={[styles.title, {color: colors.text}]}>{row.title}</Text>
            {!!row.detail && <Text numberOfLines={1} style={[styles.detail, {color: colors.textSecondary}]}>{row.detail}</Text>}
          </View>
          <Time row={row} colors={colors} />
        </View>
    </>;
    if (running) return <RunningCard {...{row, label, motion, dark, colors, open}}>{content}</RunningCard>;
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={() => open(row)}
        style={({pressed}) => [styles.row, pressed && styles.pressed]}>
        {content}
      </Pressable>
    );
  }

  return (
    <View style={styles.page} pointerEvents="box-none">
      <BoardLight motion={motion} dark={dark} />
      <BoardContent style={{flex:1, marginTop:top, marginBottom:dock}}>
      {searching && <BoardContent style={styles.search}>
        <TextInput autoFocus placeholder="搜索会话或工作区" placeholderTextColor={colors.textMuted} value={query}
          onChangeText={setQuery} style={[styles.field, {backgroundColor: colors.cardBg, color: colors.text}]} />
        <Pressable accessibilityRole="button" style={styles.action} onPress={() => setQuery(null)}>
          <Text style={[styles.link, {color: colors.accent}]}>取消</Text>
        </Pressable>
      </BoardContent>}
      <FlatList ref={list} data={data} renderItem={renderItem} keyboardShouldPersistTaps="handled"
        CellRendererComponent={BoardCell}
        onScrollToIndexFailed={({index, averageItemLength}) => {
          list.current?.scrollToOffset({offset:Math.max(0, index - 2) * averageItemLength, animated:false});
        }}
        keyboardDismissMode="on-drag" contentContainerStyle={styles.list}
        onRefresh={refresh} refreshing={!!refreshing}
        ListHeaderComponent={!searching ? <Text accessibilityRole="header" style={[styles.pageTitle, {color:colors.text}]}>会话看板</Text> : null}
        ListEmptyComponent={<Text style={[styles.empty, {color: colors.textMuted}]}>没有匹配的会话</Text>} />
      </BoardContent>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {flex:1},
  pageTitle: {fontSize:28, fontWeight:'700', lineHeight:38, marginTop:6, marginBottom:16, paddingLeft:5},
  pressed: {opacity:0.74},
  focus: {marginBottom:11, borderRadius:21, padding:1.6, boxShadow:'0px 6px 15px rgba(42,81,136,0.13)'},
  inner: {borderRadius:20, flexDirection:'row', alignItems:'center', overflow:'hidden', minHeight:106, paddingHorizontal:17, paddingVertical:14},
  focusBody: {flex:1, minWidth:0, marginRight:12},
  ring: {borderRadius:5, width:10, height:10, borderWidth:2.2, marginRight:7},
  label: {fontSize:13, fontWeight:'600', lineHeight:18},
  focusTitle: {fontSize:19, fontWeight:'700', lineHeight:26, marginTop:7, marginBottom:2},
  arrow: {width:34, height:34, borderRadius:17, alignItems:'center', justifyContent:'center'},
  shaft: {height:2, width:15, backgroundColor:'white', borderRadius:1},
  tip: {width:10, height:10, position:'absolute', borderRightWidth:2, borderTopWidth:2, borderColor:'white', transform:[{translateX:2.5},{rotate:'45deg'}]},
  running: {borderRadius:16, marginBottom:9, boxShadow:'0px 3px 10px rgba(45,91,171,0.09)'},
  wave: {flexDirection:'row', alignItems:'center', gap:2, marginRight:11},
  horizontal: {flexDirection: 'row', alignItems: 'center'},
  action: {minWidth: 40, minHeight: 40, alignItems: 'center', justifyContent: 'center'},
  list: {paddingHorizontal: 16, paddingBottom: 16},
  search: {flexDirection: 'row', paddingHorizontal: 14, marginTop: 8, gap: 6},
  field: {flex: 1, fontSize: 15, paddingHorizontal: 12, borderRadius: 10},
  empty: {textAlign: 'center', marginTop: 30, fontSize: 14},
  heading: {flexDirection: 'row', alignItems: 'center', minHeight: 40, paddingHorizontal: 4, marginTop: 6, flexWrap:'wrap'},
  headingText: {fontSize: 18, lineHeight: 25, fontWeight: '700'},
  links: {marginLeft:'auto', flexDirection:'row', gap:14},
  more: {justifyContent:'center', minHeight:44},
  link: {fontSize: 13.5, fontWeight: '500'},
  row: {flexDirection: 'row', alignItems: 'center', paddingRight: 9, borderRadius: 10},
  status: {width: 26, alignItems: 'center', justifyContent: 'center'},
  dot: {width: 8, height: 8, borderRadius: 4},
  line: {flex: 1, flexDirection: 'row', alignItems: 'center', minHeight: 58, paddingVertical: 8},
  info: {flex: 1, paddingRight: 8},
  title: {fontWeight: '600', fontSize: 15, lineHeight: 20},
  detail: {fontSize: 12.5, lineHeight: 18, marginTop:2},
  time: {fontSize: 12.5, fontVariant: ['tabular-nums']},
});

module.exports = {board, searchButton};
