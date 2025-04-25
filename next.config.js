// next.config.js
// ──────────────────────────────────────────────────────────────────────────────
// 1) Disable Next’s internal CopyFilePlugin entirely:
try {
  // note: path might be `.default` or the module itself
  const pluginModule = require('next/dist/build/webpack/plugins/copy-file-plugin');
  const CopyFilePlugin = pluginModule.default || pluginModule;
  if (CopyFilePlugin && CopyFilePlugin.prototype) {
    CopyFilePlugin.prototype.apply = () => {};
    console.log('✅ CopyFilePlugin disabled');
  }
} catch (e) {
  console.warn('⚠️ Could not patch CopyFilePlugin:', e);
}
// ──────────────────────────────────────────────────────────────────────────────

module.exports = {
  images: {
    domains: ['i.ebayimg.com'],
  },
  webpack(config) {
    // your other overrides here…
    return config;
  },
};

