const GUIDE = '@pilot/heads-up-guide/v1';
const alerts = [['done', '任务完成'], ['attention', '需要你处理']];
let busy = false;
let shown = false;

async function openAlert(modules, kind) {
  const permissions = modules(1543);
  try {
    const snapshot = await permissions.getPermissionSnapshot();
    const channel = snapshot.channels.find(c => c.id.startsWith('dsh_task_' + kind + '_'));
    if (snapshot.notificationsEnabled && channel) {
      return await permissions.openPermissionSettings('channel', channel.id);
    }
  } catch {}
  return permissions.openPermissionSettings('notifications');
}

// Android's notification grant and the vendor's banner switches are separate.
// Never infer banner permission from importance, or replace a user's channels.
async function offerOnce(modules, permission) {
  try {
    if (!await permission || busy || shown) return;
    busy = true;
    try {
      const {Platform, Alert, AppState} = modules(2);
      if (Platform.OS !== 'android' || Platform.Version < 26) return;
      const storage = modules(500).default;
      if (await storage.getItem(GUIDE)) { shown = true; return; }
      const snapshot = await modules(1543).getPermissionSnapshot();
      if (!snapshot.notificationsEnabled || AppState.currentState !== 'active') return;
      Alert.alert('开启任务悬浮通知',
        '想在屏幕顶部看到提醒，请分别在「任务完成」和「需要你处理」中开启悬浮通知或横幅。也可以稍后在「设置 → 通知与权限」中设置。',
        [{text:'稍后', style:'cancel'}, ...alerts.map(([kind, text]) =>
          ({text, onPress:() => openAlert(modules, kind)}))], {cancelable:true});
      shown = true;
      await storage.setItem(GUIDE, '1');
    } finally {
      busy = false;
    }
  } catch {
    // An unavailable settings page or storage must never delay the monitor.
  }
}

function shortcuts(modules, colors) {
  const {Platform, View, Text, Pressable} = modules(2);
  if (Platform.OS !== 'android' || Platform.Version < 26) return null;
  const el = modules(52).createElement;
  return el(View, {style:{backgroundColor:colors.cardBg, marginTop:12, padding:16, borderRadius:16}},
    el(Text, {style:{color:colors.text, fontSize:16, fontWeight:'600'}}, '悬浮通知'),
    el(Text, {style:{color:colors.textMuted, fontSize:13, marginVertical:6}},
      '分别打开下面两项，在系统设置中开启「悬浮通知」或「横幅」。'),
    ...alerts.map(([kind, label]) => el(Pressable, {key:kind, accessibilityRole:'button',
      accessibilityLabel:label + '悬浮通知设置', onPress:() => openAlert(modules, kind),
      style:{minHeight:44, flexDirection:'row', alignItems:'center', justifyContent:'space-between'}},
      el(Text, {style:{color:colors.text, fontSize:15}}, label),
      el(Text, {style:{color:colors.accent, fontSize:14}}, '去设置  ›'))));
}

module.exports = {offerOnce, openAlert, shortcuts};
