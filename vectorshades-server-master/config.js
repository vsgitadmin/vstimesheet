// Every environment-specific URL comes from .env - there are no hardcoded
// localhost/production fallbacks. A missing required URL stops the server at
// startup with a clear message instead of silently pointing at the wrong host.

// Reads a URL from the environment and strips trailing slashes, so callers
// always build links as `${URL}/path`.
function readUrl(name, { required = true } = {}) {
  const value = String(process.env[name] || '').trim().replace(/\/+$/, '');
  if (!value && required) {
    throw new Error(`Missing required environment variable ${name}. Set it in vectorshades-server-master/.env.`);
  }
  return value;
}

const MONGODBSRV = process.env.MONGODBSRV;
const JWT_SECRET = process.env.JWT_SECRET;
// Public URL of this API server (set per environment in .env).
const BACKEND_URL = readUrl('BACKEND_URL');
// Public URL of the web app, used for links in emails and notifications.
const FRONTEND_URL = readUrl('FRONTEND_URL');
// File-generation server; defaults to this API server when not set separately.
const FILE_SERVER = readUrl('FILE_SERVER', { required: false }) || BACKEND_URL;
const EMAIL = process.env.EMAIL || process.env.SMTP_USER || '';
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD || process.env.SMTP_PASS || '';
const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID || '';
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY || '';
const port = Number(process.env.PORT || 50000);

module.exports = {
  MONGODBSRV,
  JWT_SECRET,
  FILE_SERVER,
  BACKEND_URL,
  FRONTEND_URL,
  port,
  EMAIL,
  EMAIL_PASSWORD,
  AWS_ACCESS_KEY_ID,
  AWS_SECRET_ACCESS_KEY,
};
