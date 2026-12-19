const { name: PLUGIN_NAME } = require('./package.json')

module.exports = homebridge => {
  const ShellyPlatform = require('./platform')(homebridge)

  homebridge.registerPlatform(
    PLUGIN_NAME,
    'Shelly',
    ShellyPlatform,
    true
  )
}
