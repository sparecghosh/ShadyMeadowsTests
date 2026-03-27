const path = require('path');
const dotenv = require('dotenv');

// Load local .env for developer convenience. CI should provide env vars via secret store.
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

function requireEnv(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

// Lazy-load config so env vars are only required when actually accessed (during test run, not discovery)
const testConfig = {
  get admin() {
    return {
      username: requireEnv('ADMIN_USERNAME'),
      password: requireEnv('ADMIN_PASSWORD'),
    };
  },
};

module.exports = { testConfig };
