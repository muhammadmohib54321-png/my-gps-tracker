# Remote GPS Tracker — GitHub Ready

For your own/authorized device.

## What it does
GPS + cellular tracker sends its position to a server. A dashboard at home displays current/last location and battery.

Wi-Fi is not required by the tracker; it uses cellular data.

## Important
- A remote tracker cannot be completely offline. It needs a communication path such as cellular service.
- Put the server behind HTTPS.
- Set `TRACKER_TOKEN` as an environment variable.
- Do not commit real tokens or SIM credentials to GitHub.
- Set your home coordinates in `dashboard/index.html`.
- The exact hardware must be selected before final firmware wiring/code.

## Server
`cd server`
`npm install`
`TRACKER_TOKEN=replace-with-a-long-secret npm start`

Then expose the server securely and open the dashboard URL.
