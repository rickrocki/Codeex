// Existing chats receive a permission projection from /session/stats. A fresh
// draft has no thread to query, so use the same device's cached model catalog.
// Older hosts do not advertise this feature; never send a command speculatively.
function codeexPermissionSource(react, props) {
  const api = props.api;
  const session = props.sessionId || '';
  const owner = api && api.session;
  const hosted = props.hostedPermission;
  const data = react.useState(null);
  const loaded = data[0];
  const ready = props.chatReady !== false;
  react.useEffect(function codeexLoadDefaultPermission() {
    if (!api || !owner || session || !ready || !api.models) return;
    let live = true;
    Promise.resolve().then(function codeexPermissionRequest() {
      return api.models('');
    }).then(function codeexReceivePermission(result) {
      const groups = result && result.groups;
      if (live && groups && groups.length === 1 && groups[0].id === 'codex') {
        data[1]([owner, result.permissions]);
      }
    }).catch(function codeexPermissionUnavailable() {
      // Offline. The native composer still provides its last known DSH state.
    });
    return function codeexDropPermission() { live = false; };
  }, [owner, session, ready]);
  if (!session && ready && loaded && loaded[0] === owner) return loaded[1];
  return hosted;
}

// Exports for Metro and the local JavaScript tests.
if (typeof module !== "undefined") module.exports = {
  codeexPermissionSource
};
