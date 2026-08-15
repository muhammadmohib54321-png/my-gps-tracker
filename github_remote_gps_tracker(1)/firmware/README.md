# Firmware wiring

This is the interface contract for an ESP32 + GPS + LTE modem tracker.

The firmware should:
1. Read latitude/longitude from the GPS module.
2. Read battery voltage/percentage.
3. Connect the LTE modem using its SIM.
4. POST JSON to `/api/location`:
`{"deviceId":"tracker-1","latitude":...,"longitude":...,"accuracy":...,"battery":...,"timestamp":"..."}`

Use HTTPS in production and store the tracker token securely.

The exact Arduino firmware depends on the GPS and LTE board models and their UART/power wiring, so don't flash generic modem code until the exact hardware is known.
