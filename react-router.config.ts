import type {Config} from '@react-router/dev/config';
import {hydrogenPreset} from '@shopify/hydrogen/react-router-preset';

const presets =
  process.env.HYDROGEN_TARGET === 'vercel'
    ? [(await import('@vercel/react-router/vite')).vercelPreset()]
    : [hydrogenPreset()];

export default {
  appDirectory: 'app',
  buildDirectory: 'dist',
  ssr: true,
  future: {
    v8_middleware: true,
    v8_splitRouteModules: true,
    v8_viteEnvironmentApi: false,
    unstable_optimizeDeps: true,
  },
  subResourceIntegrity: false,
  presets,
} satisfies Config;
