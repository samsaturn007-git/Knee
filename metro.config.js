const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Metro resolves tslib's ESM wrapper to an undefined default during web SSR.
// Use its CommonJS entry on web and leave native resolution unchanged.
config.resolver.resolveRequest = (context, name, platform) => {
  if (platform === 'web' && name === 'tslib') {
    return { type: 'sourceFile', filePath: require.resolve('tslib') };
  }
  return context.resolveRequest(context, name, platform);
};

module.exports = config;
