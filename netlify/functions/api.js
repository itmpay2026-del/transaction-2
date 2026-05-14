const serverless = require('serverless-http');
const app = require('../../server'); // we will export app from server.js

module.exports.handler = serverless(app);
