function fn() {
  var env = karate.env;
  karate.log('karate.env system property was:', env);

  if (!env) {
    env = 'prod';
  }

  var config = {
    baseUrl: 'https://automationintesting.online/api'
  };

  if (env === 'local') {
    config.baseUrl = 'http://localhost:8080';
  }

  // Global timeout settings
  karate.configure('connectTimeout', 15000);
  karate.configure('readTimeout', 15000);

  return config;
}
