import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  envDir: command === 'serve' || process.env.VITE_PERSISTENCE_MODE === 'local'
    ? false
    : undefined,
  define: {
    __PERSISTENCE_BUILD__: JSON.stringify(command === 'build'),
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
}))
