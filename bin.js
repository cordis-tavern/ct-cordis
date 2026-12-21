#!/usr/bin/env node

import { Context } from '@cordis-tavern/ct-cordis'
import { pathToFileURL } from 'node:url'
import Loader from '@cordis-tavern/ct-cordis-plugin-loader'

const ctx = new Context()
ctx.baseUrl = pathToFileURL(process.cwd()).href + '/'

await ctx.plugin(Loader)
await ctx.loader.create({
  name: '@cordis-tavern/ct-cordis-plugin-include',
  config: {
    path: './cordis.yml',
  },
})
