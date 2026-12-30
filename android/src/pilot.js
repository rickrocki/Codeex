// Shared callbacks for the mobile UI. Preserve the original function receivers.
module.exports = Object.assign({},
  require('./appearance'),
  require('./drawer'),
  require('./computers'),
  require('./files'),
  require('./images'),
  require('./chat/answerText'),
  require('./chat/sessionSwitch'),
  require('./app/home/boardSlide'),
  require('./activity'),
  require('./models'),
  require('./permissions'),
  require('./predictions'),
  require('./questions'),
  require('./transfer-native'),
  require('./transfer-task'),
  require('./transfer'),
  require('./workspaces'),
  require('./resume'),
  require('./notices'),
  {
    // Resolve React and the restored UI modules only after Metro registers them.
    codeexSettingsMenu(props) {
      return require('./settings/SettingsMenu.jsx').menu(props);
    },
    codeexSessionHome(props, top, bottom, empty) {
      return require('./app/home/SessionHome.jsx').board(props, top, bottom, empty);
    },
    codeexHomeSearch(trigger, right) {
      return require('./app/home/SessionHome.jsx').searchButton(trigger, right);
    },
    codeexRelayHealthUrl: require('./drawer/connectionState').relayHealthUrl,
    codeexWorkspaceHeader(props) {
      return require('./drawer/WorkspaceHeader.jsx').header(props);
    },
    codeexBoardOrb(props, scrollRef) {
      return require('./drawer/BoardOrb.jsx').orb(props, scrollRef);
    },
    codeexOrbScroll(handler, scrollRef, moving) {
      return function onDrawerScroll(event) {
        scrollRef.current?.(moving);
        return handler?.(event);
      };
    },
    codeexOutlineTitle(trigger, title, colors) {
      return require('./chat/ChatOutline.jsx').title(trigger, title, colors);
    },
    codeexOutlineHost(props) {
      if (!props.sessionId || !props.trigger) return null;
      return require('./chat/ChatOutline.jsx').host(props);
    }
  }
);
