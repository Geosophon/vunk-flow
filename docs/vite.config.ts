import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vike from 'vike/plugin'
import { UserConfig, defineConfig, loadEnv } from 'vite'
import unocss from 'unocss/vite'
import { swcDecoratorsPlugin } from '@lib-env/build-utils'
import { docsDemoCollect } from './plugins/docs-demo-collect'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const base = `${env.VITE_BASE_URL}/`

  const config: UserConfig = {
    base,
    server: {
      port: 9789,
    },
    build: {
      target: ['esnext'],
    },
    plugins: [
      docsDemoCollect(),
      vike(),
      vue(),
      vueJsx({}),
      unocss(),
      swcDecoratorsPlugin(),
    ]
  }
  return config
})
