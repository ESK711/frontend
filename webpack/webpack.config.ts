const environment = (process.env["NODE_ENV"] || 'dev').trim();

if(environment === 'dev') {
  module.exports = require('./webpack.dev')
} else {
  module.exports = require('./webpack.prod')
}
