// The active chat store also drives the app shell, streams and composer.
// Let the drawer rows and already mounted chat surfaces paint first.
function matches(chat, sessionId, deviceId) {
  return !!chat && chat.sessionId === sessionId && (chat.deviceId || '') === (deviceId || '');
}

function createSessionSwitch() {
  let pending = null;
  let frame = null;
  const listeners = new Set();
  function publish(value) {
    pending = value;
    for (const listener of listeners) listener();
  }
  function reset() {
    if (frame != null) cancelAnimationFrame(frame);
    frame = null;
    if (pending) publish(null);
  }
  return {
    reset,
    read: () => pending,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    select(target, open) {
      if (frame != null) cancelAnimationFrame(frame);
      publish(target);
      frame = requestAnimationFrame(() => {
        if (pending !== target) return;
        frame = null;
        try {
          open();
        } finally {
          // open updates the active-chat external store synchronously.
          // Clear the preview in the same batch, even on a refused open.
          if (pending === target) publish(null);
        }
      });
    },
  };
}

// Resolve React after the app has registered its runtime.
let context;
function sessionContext(React) {
  return context ||= React.createContext(null);
}

function useSessionSwitch(React, active) {
  const store = React.useMemo(createSessionSwitch, []);
  React.useLayoutEffect(() => store.reset, [store, active?.deviceId, active?.sessionId]);
  return store;
}

function sessionProvider(React, store, child, activeChat) {
  return React.createElement(sessionContext(React).Provider, {value: store},
    require('../app/home/BoardZoom.jsx').host(child, activeChat));
}

const noop = () => () => {};
function useSelectedSession(React, selected, sessionId, deviceId) {
  const store = React.useContext(sessionContext(React));
  return React.useSyncExternalStore(store?.subscribe || noop, () => {
    const target = store?.read();
    return target ? matches(target, sessionId, deviceId) : selected;
  });
}

function useSessionTarget(React) {
  const store = React.useContext(sessionContext(React));
  return React.useSyncExternalStore(store?.subscribe || noop, store?.read || (() => null));
}

// Visibility still reaches the stream, timers and effects. Reuse the last
// committed children while hidden so those updates do not rebuild the UI.
function useVisibleTree(React, visible, tree) {
  const committed = React.useRef(tree);
  React.useLayoutEffect(() => {
    if (visible) committed.current = tree;
  }, [visible, tree]);
  return visible ? tree : committed.current;
}

function OpeningSession({React, ui, slots, bar}) {
  const target = useSessionTarget(React);
  if (!target || slots.some(chat => matches(chat, target.sessionId, target.deviceId))) return null;
  const {colors, inset, height} = bar;
  return React.createElement(ui.View, {
    style: {position: 'absolute', left: 0, top: 0, bottom: 0, right: 0, zIndex: 2,
      backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center'},
  }, React.createElement(ui.Text, {
    style: {position: 'absolute', top: inset, height, textAlignVertical: 'center',
      color: colors.text, fontWeight: '600', fontSize: 16, maxWidth: '70%'},
    numberOfLines: 1,
  }, target.title), React.createElement(ui.ActivityIndicator, {color: colors.accent}));
}

module.exports = {
  codeexUseVisibleTree: useVisibleTree,
  codeexMatchSession: matches,
  codeexUseSessionSwitch: useSessionSwitch,
  codeexSessionProvider: sessionProvider,
  codeexSelectedSession: useSelectedSession,
  codeexSessionTarget: useSessionTarget,
  codeexOpeningSession: OpeningSession,
};
