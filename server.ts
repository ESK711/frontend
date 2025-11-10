// import express from 'express'
// import { join } from 'path'
// import { existsSync } from 'fs'
// import { APP_BASE_HREF } from '@angular/common'
// import { ngExpressEngine } from '@nguniversal/express-engine'
//
// import bootstrap from './src/main.server';
//
// export function frontend(): express.Express {
  // const server = express()
  // const distFolder = join(process.cwd(), 'dist/browser')
  // const indexHtml = existsSync(join(distFolder, 'index.original.html')) ? 'index.original.html' : 'index'.toString()
//
  // server.engine('html', ngExpressEngine({
    // bootstrap
  // }))
//
  // server.set('view engine', 'html')
  // server.set('views', distFolder)
//
  // server.get('*.*', express.static(distFolder, {
    // maxAge: '1y'
  // }))
//
  // server.get('*', (req, res) => {
    // res.render(indexHtml, { req, providers: [{ provide: APP_BASE_HREF, useValue: req.baseUrl }] })
  // })
//
  // return server
// }

import { APP_BASE_HREF } from '@angular/common'
import { ngExpressEngine } from '@nguniversal/express-engine'
import { join } from 'node:path'
import express from 'express'

import bootstrap from './src/main.server'

export async function frontend(): Promise<express.Express> {
  const server = express()
  const distFolder = join(process.cwd(), 'dist/browser')
  const indexHtml = join(distFolder, 'index'.toString())

  // global.WebSocket = require('ws')
  // global.XMLHttpRequest = require('xhr2')

  server.engine('html', ngExpressEngine({
    bootstrap
  }))

  server.set('view engine', 'html')
  server.set('views', distFolder)

  server.get(/(.*.*)/, express.static(distFolder, {
    maxAge: '1y'
  }))

  server.get(/(.*)/, async (req, res) => {
    res.render(indexHtml, { req, providers: [{ provide: APP_BASE_HREF, useValue: req.baseUrl }] })
  })

  return server
}
