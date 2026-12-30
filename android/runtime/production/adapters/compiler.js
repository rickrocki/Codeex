// Register the same singleton in the app's numbered Metro graph.
module.exports = () => function load(global, metroRequire, importDefault, importAll, record) {
  record.exports = require('../react/react-compiler-runtime.production.js');
};
