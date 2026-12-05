import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import type { Connect, Plugin } from 'vite'

const fakeEnvPath = fileURLToPath(new URL('./public/.fake_env', import.meta.url))

function fakeEnvEndpoint(): Plugin {
  const serveFakeEnv: Connect.NextHandleFunction = async (req, res, next) => {
    if (req.url?.split('?')[0] !== '/.env') {
      next()
      return
    }

    try {
      const contents = await readFile(fakeEnvPath)
      res.statusCode = 200
      res.setHeader('Content-Type', 'text/plain; charset=utf-8')
      res.end(contents)
    } catch (error) {
      next(error)
    }
  }

  return {
    name: 'fake-env-endpoint',
    configureServer(server) {
      server.middlewares.use(serveFakeEnv)
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveFakeEnv)
    },
    async generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: '.env',
        source: await readFile(fakeEnvPath),
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), fakeEnvEndpoint()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
