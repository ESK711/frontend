import MiniCssExtractPlugin from 'mini-css-extract-plugin'
import { merge } from 'webpack-merge'

import { common } from './webpack.common'
import { root } from './helpers'

export default merge(common, {
  devtool: 'eval-cheap-source-map',
  mode: 'development',
  output: {
    publicPath: '/',
    filename: '[name].js'
  },

  module: {
    rules: [
      {
        test:/\.(sc|c)ss$/i,
        sideEffects: true,
        use: [
          'to-string-loader',
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              import: true,
              url: true,
              importLoaders: 1,
              sourceMap: true
            }
          },
        ],
        include: [root(`${ 'src' }, ${ 'app/styles' }`)],
        exclude: [/node_modules/]
      }
    ]
  },

  plugins: [
    new MiniCssExtractPlugin({
      filename: '[name].css'
    })
  ],

  watch: true,
  devServer: {
    static: {
      directory: root('src')
    },
    historyApiFallback: true,
    port: 3010,
    hot: true,
    compress: true,
    liveReload: true,
    // https: false
  }
})
