const Eureka = require('eureka-js-client').Eureka;

const eurekaHost = process.env.EUREKA_HOST || 'discovery';
const eurekaPort = parseInt(process.env.EUREKA_PORT, 10) || 8761;
const disableEureka = process.env.DISABLE_EUREKA === 'true' || process.env.NODE_ENV === 'test';

exports.registerWithEureka = function (appName, port) {
  if (disableEureka) {
    console.log('[Eureka] Eureka registration disabled in current environment.');
    return;
  }

  const appNameUpper = (appName || 'AUTH-SERVICE').toUpperCase();
  const vipName = (appName || 'auth-service').toLowerCase();
  let client = null;

  const attemptRegister = () => {
    try {
      client = new Eureka({
        instance: {
          app: appNameUpper,
          hostName: 'auth-service',
          ipAddr: 'auth-service',
          statusPageUrl: `http://auth-service:${port}/health`,
          port: {
            $: port,
            '@enabled': 'true'
          },
          vipAddress: vipName,
          secureVipAddress: vipName,
          dataCenterInfo: {
            '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
            name: 'MyOwn'
          }
        },
        eureka: {
          host: eurekaHost,
          port: eurekaPort,
          servicePath: '/eureka/apps/'
        }
      });

      client.logger.level('warn');

      client.start((error) => {
        if (error) {
          console.warn(`[Eureka] Notice: Could not register with Eureka (${eurekaHost}:${eurekaPort}) - ${error.message || error}. Retrying in 5 seconds...`);
          setTimeout(attemptRegister, 5000);
        } else {
          console.log(`[Eureka] Node.js Auth Service successfully registered with Eureka as "${appNameUpper}" with VIP "${vipName}" on port ${port}`);
        }
      });
    } catch (err) {
      console.warn('[Eureka] Error initializing Eureka client:', err.message, '. Retrying in 5 seconds...');
      setTimeout(attemptRegister, 5000);
    }
  };

  attemptRegister();
};
