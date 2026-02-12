import {defineConfig, type Plugin} from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

/**
 * Minimal Vite plugin for Motion Canvas ?scene imports.
 * Replaces the full @motion-canvas/vite-plugin to avoid the @motion-canvas/ui dependency.
 */
function motionCanvasScenes(): Plugin {
  return {
    name: 'motion-canvas-scenes',
    async load(id) {
      if (!/[?&]scene\b/.test(id)) return;
      const [base] = id.split('?');
      const {name} = path.posix.parse(base);
      return `
import {ValueDispatcher} from '@motion-canvas/core';
import description from './${name}';
description.name = '${name}';
description.onReplaced ??= new ValueDispatcher(description.config);
export default description;
`;
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    motionCanvasScenes(),
  ],
  resolve: {
    alias: {
      '@motion-canvas/2d/jsx-runtime': path.resolve(
        __dirname,
        'node_modules/@motion-canvas/2d/lib/jsx-runtime.js',
      ),
      '@motion-canvas/2d/jsx-dev-runtime': path.resolve(
        __dirname,
        'node_modules/@motion-canvas/2d/lib/jsx-dev-runtime.js',
      ),
    },
  },
});
