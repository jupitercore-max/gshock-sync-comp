import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

const src = (p: string) => path.resolve(__dirname, 'src', p)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@pages': src('pages'),
      '@actions': src('actions'),
      '@api': src('api'),
      '@model': src('model'),
      '@session': src('session'),
      '@utils': src('utils'),
      '@components': src('pages/components'),
      '@styles': src('styles'),
      '@io': src('api/io'),
      '@voice': src('voice'),
    },
  },
})
