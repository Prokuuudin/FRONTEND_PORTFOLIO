// Older css-select adapters expect the isTag export moved to domhandler.
const { isTag } = require('domhandler');

module.exports = { ...require('domutils-esm'), isTag };
