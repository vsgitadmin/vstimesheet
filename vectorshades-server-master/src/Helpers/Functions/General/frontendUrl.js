// Base URL of the frontend app, used to build links in emails and notifications.
// Comes from FRONTEND_URL in .env (see config.js).
const { FRONTEND_URL } = require('../../../../config');

function getFrontendUrl() {
  return FRONTEND_URL;
}

module.exports = { getFrontendUrl };
