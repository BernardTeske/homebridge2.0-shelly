# Changelog

## 0.21.0

* Published as `@bernardteske/homebridge-shelly`.
* Added color temperature support for Shelly Bulb, Color Bulb and RGBW2:
  white is shown with the white LEDs (native white mode on the bulbs, a
  configurable warm/cold RGBW mix on the RGBW2). White picked from the color
  wheel is treated the same way. Options: `colorTemperature`,
  `whiteSaturationThreshold`, `whiteRange`, `whiteMix`.
* Fixed device state changes being sent back to the device, which e.g.
  switched a Shelly Duo off on startup.

## 0.20.1

* Removed the optional CLI binary from the npm package to avoid Synology DSM
  install failures when npm cannot chmod package bin links.

## 0.20.0

* Forked as `homebridge2.0-shelly` / `homebridge-2-0-shelly`.
* Added Homebridge 2.0 compatibility for moved HAP APIs:
  * `Service.Battery`
  * `homebridge.hap.Formats`
  * `homebridge.hap.Perms`
  * `homebridge.hap.Categories`
* Kept the existing `Shelly` platform alias for drop-in compatibility with
  existing Homebridge configs.
* Registered the Homebridge plugin identifier as `homebridge-2-0-shelly` to
  match the npm package name.
* Added patch credit for 0xSkipper81 while preserving original project credits.
