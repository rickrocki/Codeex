// The same session drives the route selector, diagnostics and live transport.
const {candidates, modeOf, normalize} = require('./routes/pilotRoutes');
module.exports = () => function networkScreen(global, load, importDefault, importAll, module, exports, deps) {
  const [React, RN, page, theme, back, checks] = deps.map(id => load(id));
  const h = React.createElement;
  const {View, Text, Pressable, ScrollView} = RN;
  function DeviceNetworkScreen({api, onBack, onChange}) {
    back.useHardwareBack(onBack);
    const {mode, colors} = theme.useTheme();
    const muted = mode === 'light' ? '#617084' : '#acb6c6';
    const accent = mode === 'light' ? '#275be1' : '#91b6ff';
    const card = {backgroundColor: mode === 'light' ? '#fff' : '#292c34', borderRadius: 18, marginBottom: 24};
    const [choice, choose] = React.useState(modeOf(api.session.channelMode));
    const [report, setReport] = React.useState(null);
    const [pending, setPending] = React.useState(false);
    const [error, warn] = React.useState('');
    const [round, refresh] = React.useState(0);
    const routes = candidates({...api.session, channelMode: 'auto'});
    const has = channel => routes.some(route => route.channel === channel);
    React.useEffect(() => {
      let active = true;
      setReport(null);
      checks.testDeviceRoutes(api).then(result => {
        if (active) setReport(result.routes);
      }, () => { if (active) setReport([]); });
      return () => { active = false; };
    }, [api, round]);
    async function save(selected) {
      if (pending || selected === choice) return;
      const session = api.session;
      const previous = {channelMode: session.channelMode, baseUrl: session.baseUrl, connectionChannel: session.connectionChannel};
      setPending(true);
      warn('');
      try {
        session.channelMode = selected;
        normalize(session);
        await onChange();
        choose(selected);
        api.notifyChannelPreferenceChanged?.();
        refresh(value => value + 1);
      } catch {
        Object.assign(session, previous);
        warn('线路保存失败，请重试');
      } finally { setPending(false); }
    }
    const label = (t, color = colors.text, size = 16) => h(Text, {style:{color, fontSize:size}}, t);
    const row = {padding:18, flexDirection:'row', alignItems:'center', justifyContent:'space-between'};
    const selections = [['auto', '自动', true], ['lan', '只走局域网', has('lan')], ['wan', '只走公网中继', has('relay')]];
    return h(page.default, {title:'网络', onBack},
      h(ScrollView, {contentContainerStyle:{padding:18}},
        h(View, {style:card}, selections.map(([key,title,enabled]) =>
          h(Pressable, {key, onPress:()=>save(key), disabled:pending || !enabled,
            accessibilityRole:'radio', accessibilityState:{checked:key === choice, disabled:!enabled}, style:row},
            label(title, enabled ? colors.text : muted), label(!enabled ? '未配置' : choice === key ? '✓' : '', accent)))),
        error ? label(error, '#d64b45', 14) : null,
        h(View, {style:{...row,paddingHorizontal:2}}, label('线路检测'),
          h(Pressable, {disabled:!report, accessibilityRole:'button', onPress:()=>refresh(value => value + 1)},
            label(report ? '重新检测' : '检测中…', accent, 14))),
        h(View, {style:card}, routes.map(({url, channel}) => {
          const item = report?.find(r => r.url === url);
          const status = !report ? '检测中…' : item?.state === 'reachable' ?
            (Number.isFinite(item.ms) ? Math.round(item.ms) + ' ms' : '已连接') :
            item?.state === 'unverified' ? '待确认' : '未连接';
          const address = url.split('/').slice(0,3).join('/');
          return h(View, {key:url, style:row}, h(View, {style:{flex:1, marginRight:12}},
            label(channel === 'lan' ? '局域网' : '公网中继'), label(address,muted,13)), label(status,muted,14));
        }))));
  }
  Object.assign(exports, {__esModule:true, default:DeviceNetworkScreen});
};
