// @ts-check
import { defineConfig } from '@rspack/cli';
import { rspack } from '@rspack/core';

export default defineConfig({
  entry: './src/index.js',
  module: {
    rules: [
      {
        test: /\.[cm]?[jt]sx?$/,
        resolve: {
          fullySpecified: false,
        },
      },
      {
        test: /\.css$/,
        type: 'css',
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: './index.html',
    }),
  ],
  optimization: {
    minimize: false,
    splitChunks: {
      cacheGroups: {
        // Keep the styles in import order in one CSS chunk.
        styles: {
          type: 'css',
          name: 'styles',
          chunks: 'all',
          enforce: true,
        },
      },
    },
  },
});
