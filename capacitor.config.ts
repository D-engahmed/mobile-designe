import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'healu:-smart-healthcare-platform',
  webDir: 'dist',
  server:{
    url: 'http://localhost:5173/npx',
    cleartext: true
  }
};

export default config;
