const Eureka = require('eureka-js-client').Eureka;

const eurekaHost = process.env.EUREKA_HOST || 'discovery';
const eurekaPort = parseInt(process.env.EUREKA_PORT, 10) || 8761;
const ipAddr = process.env.EUREKA_IP_ADDR || '127.0.0.1';
const disableEureka = process.env.DISABLE_EUREKA === 'true' || process.env.NODE_ENV === 'test';

exports.registerWithEureka = function (appName, port) {
  if (disableEureka) {
    console.log('[Eureka] Eureka registration disabled in current environment.');
    return;
  }

  try {
    const client = new Eureka({
      instance: {
        app: appName,
        hostName: appName,
        ipAddr: ipAddr,
        statusPageUrl: `http://${appName}:${port}/health`,
        port: {
          $: port,
          '@enabled': 'true'
        },
        vipAddress: appName,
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
        console.warn(`[Eureka] Notice: Could not register with Eureka (${eurekaHost}:${eurekaPort}) - ${error.message || error}`);
      } else {
        console.log(`[Eureka] Node.js Auth Service successfully registered with Eureka as "${appName}" on port ${port}`);
      }
    });
  } catch (err) {
    console.warn('[Eureka] Error initializing Eureka client:', err.message);
  }
};
