# Knee

A React Native prototype for exploring how a knee monitor might display movement over time. Switch from walking to resting and watch the flexion gauge settle while the stability chart keeps a short history.

<p align="center">
  <img src="docs/screenshots/monitor.png" width="40%" alt="Monitor showing the flexion gauge, step count and stability history">
  &nbsp;&nbsp;
  <img src="docs/screenshots/activity.png" width="40%" alt="Activity picker with Walking selected and session statistics below">
</p>

**Simulation only.** The screenshots show Expo Web at phone width. The app generates angle, pressure, steps and stability locally. The connection indicator, battery level and analysis results are illustrative. No wearable is paired, and the displayed accuracy is a placeholder.

## Try a session

1. Open **Monitor** and watch the gauge through a few walking cycles.
2. In **Activity**, switch to **Running**. Compare the timing of the peaks with **Walking**, then try **Resting** or **Rehab**.
3. Return to **Monitor** to see how the new readings affect the chart. **Analysis** shows a sample report layout.

## Run with Expo

Use Node.js 22, npm and an Expo SDK 54 compatible client or emulator.

```sh
git clone https://github.com/samsaturn007-git/Knee.git
cd Knee
npm ci
npm start
```

Use the terminal shortcuts to open an Android emulator or an iOS simulator on macOS. On the sign-in screen, enter a sample address such as `demo@example.com` and a throwaway password. Direct sign-in opens a local session. Sign-up takes you through onboarding. Use fictional details for both paths.

<details>
<summary>Browser preview and Metro workaround</summary>

Run `npm run web`. If Metro reports that `tslib.default` is undefined, stop the server and create a local `metro.config.js` in the repository root with the following contents. This is the web-only resolution override used to capture the screenshots.

```js
const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
config.resolver.resolveRequest = (context, name, platform) =>
  platform === 'web' && name === 'tslib'
    ? { type: 'sourceFile', filePath: require.resolve('tslib') }
    : context.resolveRequest(context, name, platform);
module.exports = config;
```

Restart with `npm run web -- --clear`. Use a narrow browser window to see the phone layout.

</details>

## Where the readings come from

[ActivityContext](context/ActivityContext.tsx) generates the time series for each mode. The [angle gauge](components/KneeAngleGauge.tsx) draws the current value, while [SensorGraph](components/SensorGraph.tsx) renders the history.

The app uses TypeScript, React Native, Expo Router, React Native SVG and Reanimated. [AuthContext](context/AuthContext.tsx) saves the demo profile in AsyncStorage. There is no account server.
