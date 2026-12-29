// Shared callbacks for the mobile UI. Preserve the original function receivers.
module.exports = Object.assign({},
  require('./appearance'),
  require('./drawer'),
  require('./computers'),
  require('./files'),
  require('./images'),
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
  require('./notices')
);
