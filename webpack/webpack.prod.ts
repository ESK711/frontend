import HtmlWebpackPlugin from 'html-webpack-plugin'
import CopyPlugin from 'copy-webpack-plugin'
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'
import { CleanWebpackPlugin } from 'clean-webpack-plugin'
import { merge } from 'webpack-merge'

import { common } from './webpack.common'
import { root } from './helpers'

export default merge(common, {
  devtool: 'source-map',
  mode: 'production',
  output: {
    path: root('../dist/browser'),
    filename: 'static/scripts/[name].chunk-[contenthash:8].js',
    publicPath: '/'
  },

  optimization: {
    minimize: true,
    minimizer: [
      (compiler: any) => {
        const TerserPlugin = require('terser-webpack-plugin')

        new TerserPlugin({
          terserOptions: {
            collapseWhitespace: true,
            removeComments: true,
            removeAttributeQuotes: true,
            keep_classnames: false,
            mangle: true,
            compress: true,
            keep_fnames: false,
            output: {
              comments: false
            }
          }
        }).apply(compiler)
      },
      new CssMinimizerPlugin({
        minimizerOptions: {
          preset: [
            'default',
            {
              discardComments: { removeAll: true },
            },
          ],
        }
      }),
      new HtmlWebpackPlugin({
        favicon: './src/favicon.ico',
        minify: {
          removeComments: true,
          collapseWhitespace: true,
          removeRedundantAttributes: true,
          useShortDoctype: true,
          removeEmptyAttributes: true,
          removeStyleLinkTypeAttributes: true,
          keepClosingSlash: true,
          minifyJS: true,
          minifyCSS: true,
          minifyURLs: true
        }
      })
    ]
  },

  module: {
    rules: [
      {
        test: /\.(sc|c)ss$/i,
        use: [
          'to-string-loader',
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              sourceMap: true
            }
          }
        ],
        include: [root(`${ 'src' }, ${ 'app/styles' }`)],
        exclude: [/node_modules/]
      }
    ]
  },

  plugins: [
    new MiniCssExtractPlugin({
      filename: 'static/theme/[name].chunk-[contenthash:8].css',
    }),
    new CleanWebpackPlugin(),
    new CopyPlugin({
      patterns: [
        {
          from: root('src/static/img'),
          to: 'static/img'
        },
        // {
          // from: root('src/static/favicon'),
          // to: 'static/favicon'
        // },
        // {
          // from: root('src/sitemap.xml'),
          // to: 'sitemap.xml'
        // }
      ]
    })
  ]
})
