import * as webpack from 'webpack'
import CircularDependencyPlugin from 'circular-dependency-plugin'
import { AngularWebpackPlugin } from '@ngtools/webpack'

import { root } from './helpers'
const dotenv = require('dotenv').config({ path: root('.env') })

export const common: any = {
  entry: {
    vendor: 'src/vendor'
  },

  resolve: {
    extensions: [ '.ts', '.js' ]
  },

  externals: {
    jquery: 'jQuery',
    bufferutil: 'bufferutil',
    'utf-8-validate': 'utf-8-validate'
  },

  module: {
    rules: [
      {
        test: /\.[jt]sx?$/i,
        loader: '@ngtools/webpack',
      },
      {
        test: /\.m?js$/i,
        exclude: /node_modules/,
        use: {
          loader: 'script-loader'
        }
      },
      // {
        // test: /\.m?js$/,
        // exclude: /node_modules/,
        // use: {
          // loader: 'babel-loader',
          // options: {
            // presets: [
              // ['@babel/preset-env', { targets: "defaults" }]
            // ]
          // }
        // }
      // },
      {
        test: /\.html$/i,
        use: [
          'html-loader'
        ]
      },
      {
        // Mark files inside `@angular/core` as using SystemJS style dynamic s.
        // Removing this will cause deprecation warnings to appear.
        test: /(\\|\/)@angular(\\|\/)core(\\|\/).+\.js$/,
        parser: { system: true },
      }
    ]
  },

  plugins: [
    new CircularDependencyPlugin({
      allowAsyncCycles: true,
    }),
    new AngularWebpackPlugin({
      tsconfig: root('tsconfig.app.json')
    }),
    new webpack.ContextReplacementPlugin(
      /(.+)?angular(\\|\/)core(.+)?/,
      root('src'),
      {}
    ),
    new webpack.ProvidePlugin({
      $: 'jquery',
      jQuery: 'jquery',
      jquery: 'jquery',
      'window.jQuery': 'jquery',
      _: 'lodash'
    }),
    new webpack.DefinePlugin({
      'process.env': JSON.stringify(dotenv.parsed),
      'process.env.LINK': JSON.stringify(process.env['LINK']),
      'process.env.LINK_2': JSON.stringify(process.env['LINK_2'])
    })
  ]
}
