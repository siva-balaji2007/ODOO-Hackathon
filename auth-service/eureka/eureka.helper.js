const Eureka = require('eureka-js-client').Eureka;

const eurekaHost = process.env.EUREKA_HOST || 'discovery';
const eurekaPort = process.env.EUREKA_PORT || 8761;
const ipAddr = '127.0.0.1';

exports.registerWithEureka = function(appName, port) {
    const client = new Eureka({
        instance: {
            app: appName,
            hostName: appName,
            ipAddr: ipAddr,
            statusPageUrl: `http://${appName}:${port}`,
            port: {
                '$': port,
                '@enabled': 'true',
            },
            vipAddress: appName,
            dataCenterInfo: {
                '@class': 'com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo',
                name: 'MyOwn',
            },
        },
        eureka: {
            host: eurekaHost,
            port: eurekaPort,
            servicePath: '/eureka/apps/',
        },
    });

    client.logger.level('debug');

    client.start((error) => {
        console.log(error || 'NodeJS Auth Service registered with Eureka');
    });
};
