import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.talentomx.app',
  appName: 'Talento MX',
  webDir: 'out',
  plugins: {
    StatusBar: {
      overlaysWebView: true,
    },
  },
};

export default config;
