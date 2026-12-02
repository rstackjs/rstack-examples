import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import stylexPlugin from '@stylexjs/unplugin/rspack';

export default defineConfig({
  plugins: [pluginReact()],
  tools: {
    rspack: {
      plugins: [
        // Official StyleX plugin: compiles StyleX and appends CSS into the
        // stylesheet emitted by CssExtractRspackPlugin (used by Rsbuild).
        // See https://stylexjs.com/docs/learn/installation/rspack/
        stylexPlugin({
          useCSSLayers: true,
          // Inject styles during development so they update with HMR.
          runtimeInjection: process.env.NODE_ENV === 'development',
        }),
      ],
    },
  },
});
