const React = require('react');
const {FlatList, Keyboard, KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, View} = require('react-native');
const {buildOutline, outlineRows, jumpToRow} = require('./outline');
const {codeexAppearance} = require('../appearance');
const {useSafeAreaInsets} = globalThis.__r(594);
const {IconChevronDownOutline14: Down, IconChevronRightOutline14: Next, IconCloseOutline16: Close,
  IconDownloadOutline16: Download, IconSearchOutline14: Search} = globalThis.__r(960);
const {FileTypeIcon} = globalThis.__r(2648);
const {deliverableKindOf} = globalThis.__r(1721);
const {localFilePathOf} = globalThis.__r(1957);
const {useChatImagePreview} = globalThis.__r(1955);

function title(trigger, label, theme) {
  const colors = codeexAppearance(theme);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label + '，打开对话目录'}
      style={[styles.row, styles.trigger]} onPress={() => trigger.current?.()}>
      <Text numberOfLines={1} style={[styles.title, {color: colors.text}]}>{label}</Text>
      <Down size={14} color={colors.textSecondary} />
    </Pressable>
  );
}

function host(props) {
  const device = props.api?.session;
  return <OutlineHost key={JSON.stringify([device?.deviceId, device?.instanceId, props.sessionId])} {...props} />;
}

function OutlineHost(props) {
  const [open, setOpen] = React.useState(false);
  const preview = useChatImagePreview();
  const active = React.useRef(false);
  React.useImperativeHandle(props.trigger, () => () => {
    Keyboard.dismiss();
    setOpen(true);
  }, []);
  React.useLayoutEffect(() => {
    active.current = props.visible;
    if (!props.visible) setOpen(false);
    return () => { active.current = false; };
  }, [props.visible]);
  if (!open || !props.visible) return null;
  async function openFile(path) {
    const result = await props.openFile(path);
    if (active.current && result?.image) {
      const {uri, label, source} = result.image;
      preview(uri, label, undefined, undefined, source);
    }
  }
  return <OutlineSheet {...props} openFile={openFile} close={() => setOpen(false)} />;
}

function clock(time) {
  if (!Number.isFinite(time) || time <= 0) return '';
  const date = new Date(time < 1e11 ? time * 1000 : time);
  return [date.getHours(), date.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
}

function fileMeta(file) {
  const ext = /\.([a-z0-9]{1,8})$/i.exec(file.name);
  const parts = [ext ? ext[1].toUpperCase() : '文件'];
  if (Number.isFinite(file.size) && file.size >= 0) {
    const n = file.size;
    parts.push(n < 1024 ? n + ' B' : n < 1048576 ? Math.ceil(n / 1024) + ' KB' :
      (n / 1048576).toFixed(1) + ' MB');
  }
  return parts.join(' · ');
}

function OutlineSheet(props) {
  const {colors: c, rows, hasMore, loadingOlder, loadOlder, close, openFile} = props;
  const insets = useSafeAreaInsets();
  const [query, setQuery] = React.useState('');
  const [mode, setMode] = React.useState('overview');
  const [error, setError] = React.useState('');
  const [pending, setPending] = React.useState(false);
  const index = React.useMemo(() => buildOutline(rows, localFilePathOf), [rows]);
  const data = React.useMemo(() => outlineRows(index, query, mode), [index, query, mode]);
  const dark = c.background === '#000000';
  const active = {color: c.accent};
  const muted = {color: c.textSecondary};
  const text = {color: c.text};
  const pressed = ({pressed}) => [styles.row, styles.entry, pressed && {backgroundColor: c.surface}];

  function back() {
    if (query) setQuery('');
    else if (mode !== 'overview') setMode('overview');
    else close();
  }

  async function earlier() {
    if (pending || loadingOlder) return;
    setError('');
    setPending(true);
    try {
      await loadOlder();
    } catch {
      setError('加载失败，请重试');
    } finally {
      setPending(false);
    }
  }

  function select(item) {
    Keyboard.dismiss();
    if (item.type === 'file') {
      close();
      openFile(item.path);
    } else if (jumpToRow(props, item.id)) {
      close();
    } else {
      setError('消息已更新，请重新选择');
    }
  }

  function renderRow({item, index: position}) {
    if (item.type === 'heading') {
      return <View style={[styles.row, styles.section, position > 0 && [styles.divider, {borderColor: c.border}]]}>
        <Text style={[styles.heading, text]}>{item.label}</Text>
        {item.more && <Pressable accessibilityRole="button" hitSlop={8}
          onPress={() => setMode(item.more)} style={[styles.link, {backgroundColor: c.surface}]}>
          <Text style={[styles.linkText, active]}>{item.more === 'files' ? '全部文件' : '查看全部'}</Text>
        </Pressable>}
      </View>;
    }
    if (item.type === 'empty') return <Text style={[styles.empty, muted]}>{item.label}</Text>;
    if (item.type === 'file') {
      return <Pressable accessibilityRole="button" accessibilityLabel={'查看或保存 ' + item.name}
        onPress={() => select(item)} style={pressed}>
        <View style={[styles.icon, {backgroundColor: c.surface}]}>
          <FileTypeIcon size={24} kind={item.kind || deliverableKindOf(item.name)} color={c.accent}/>
        </View>
        <View style={styles.flex}>
          <Text numberOfLines={1} ellipsizeMode="middle" style={[styles.fileName, text]}>{item.name}</Text>
          <Text style={[styles.meta, muted]}>{fileMeta(item)}</Text>
        </View>
        <Download size={19} color={c.textSecondary}/>
      </Pressable>;
    }
    const selected = item === index.questions[index.questions.length - 1];
    const hit = item.text.toLowerCase().indexOf(query.trim().toLowerCase());
    const offset = hit > 12 ? hit - 12 : 0;
    return <Pressable accessibilityRole="button" onPress={() => select(item)} style={pressed}>
      {selected && <View style={[styles.marker, {backgroundColor: c.accent}]}/>}
      <Text style={[styles.time, muted]}>{item.role === 'assistant' ? '回复' : clock(item.time)}</Text>
      <Text style={[styles.flex, styles.message, text]} numberOfLines={query ? 2 : 1}>
        {offset ? '…' : ''}{item.text.slice(offset, offset + 180)}
      </Text>
      <Next size={14} color={c.textSecondary}/>
    </Pressable>;
  }

  return <Modal transparent visible animationType={props.reduceMotion ? 'none' : 'fade'}
    onRequestClose={back} statusBarTranslucent>
    <KeyboardAvoidingView style={styles.flex} behavior="padding">
      <View testID="codeex.frosted" style={[styles.backdrop, {paddingTop: insets.top + 8}]}>
        <Pressable accessibilityRole="button" accessibilityLabel="收起目录" style={StyleSheet.absoluteFill} onPress={close}/>
        <View style={[styles.panel, {backgroundColor: c.cardBg, paddingBottom: Math.max(12, insets.bottom)}]}>
          <View style={[styles.grip, {backgroundColor: c.border}]}/>
          <View style={[styles.row, styles.header]}>
            {mode !== 'overview' && <Pressable accessibilityRole="button" style={styles.back} onPress={back}>
              <Text style={[styles.linkText, active]}>返回</Text>
            </Pressable>}
            <Text accessibilityRole="header" style={[styles.caption, text]}>对话目录</Text>
            <Pressable accessibilityLabel="关闭目录" accessibilityRole="button" style={styles.close} onPress={close}>
              <Close size={20} color={c.textSecondary}/>
            </Pressable>
          </View>
          <View style={[styles.row, styles.search, {backgroundColor: dark ? c.surface : '#EFF1F5'}]}>
            <Search color={c.textSecondary} size={18}/>
            <TextInput style={[styles.flex, styles.input, text]} accessibilityLabel="搜索消息或文件"
              value={query} onChangeText={setQuery} placeholder="搜索消息或文件"
              placeholderTextColor={c.textSecondary} autoCorrect={false} returnKeyType="search"/>
            {!!query && <Pressable accessibilityRole="button" accessibilityLabel="清空搜索" hitSlop={10} onPress={() => setQuery('')}>
              <Close size={17} color={c.textSecondary}/>
            </Pressable>}
          </View>
          <FlatList key={mode + Boolean(query.trim())} style={styles.list} data={data} keyboardShouldPersistTaps="handled"
            keyExtractor={item => item.type + ':' + (item.path || item.id || item.label)} renderItem={renderRow}
            ListEmptyComponent={<Text style={[styles.empty, muted]}>未找到匹配的消息或文件</Text>}
            ListFooterComponent={<View>
              {!!error && <Text accessibilityLiveRegion="polite" style={[styles.empty, muted]}>{error}</Text>}
              {hasMore && <Pressable accessibilityRole="button" style={styles.footer}
                disabled={loadingOlder || pending} onPress={earlier}>
                <Text style={[styles.linkText, active]}>{loadingOlder || pending ? '正在加载…' : '加载更早消息'}</Text>
              </Pressable>}
            </View>}/>
        </View>
      </View>
    </KeyboardAvoidingView>
  </Modal>;
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', alignItems: 'center'},
  flex: {flex: 1, minWidth: 0},
  trigger: {minHeight: 44, gap: 4, justifyContent: 'center'},
  title: {flexShrink: 1, fontWeight: '600', fontSize: 16},
  backdrop: {flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(26,39,62,0.24)'},
  panel: {width: '100%', maxWidth: 560, maxHeight: '88%', alignSelf: 'center',
    borderTopLeftRadius: 27, borderTopRightRadius: 27, paddingHorizontal: 20},
  grip: {width: 40, height: 5, borderRadius: 3, alignSelf: 'center', marginTop: 10},
  header: {marginVertical: 9, minHeight: 48},
  caption: {fontSize: 25, fontWeight: '700', flex: 1},
  close: {width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-end'},
  back: {paddingRight: 12, height: 44, justifyContent: 'center'},
  search: {borderRadius: 13, paddingHorizontal: 14, gap: 10},
  input: {fontSize: 16, paddingVertical: 9, minHeight: 46},
  list: {flexGrow: 0, marginTop: 8},
  section: {justifyContent: 'space-between', minHeight: 50},
  heading: {fontSize: 19, fontWeight: '700'},
  divider: {borderTopWidth: StyleSheet.hairlineWidth, marginTop: 14, paddingTop: 8, minHeight: 58},
  link: {borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12},
  linkText: {fontWeight: '500', fontSize: 14},
  entry: {minHeight: 46, paddingVertical: 8, gap: 12, paddingHorizontal: 4, borderRadius: 10},
  message: {fontSize: 15, lineHeight: 22},
  time: {fontSize: 13, minWidth: 48, paddingLeft: 5, fontVariant: ['tabular-nums']},
  marker: {width: 3, height: 17, borderRadius: 2, position: 'absolute', left: 0},
  icon: {width: 42, height: 42, borderRadius: 11, alignItems: 'center', justifyContent: 'center'},
  fileName: {fontSize: 16, fontWeight: '600'},
  meta: {fontSize: 13, lineHeight: 20, marginTop: 2},
  empty: {fontSize: 14, paddingVertical: 14, textAlign: 'center'},
  footer: {minHeight: 48, alignItems: 'center', justifyContent: 'center'},
});

module.exports = {title, host};
