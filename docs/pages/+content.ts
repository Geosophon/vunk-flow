import type { ContentConfig } from 'vike-vue-content/shared/types'
import highlight from 'vike-vue-content/comark/highlight'
import Alert from '../components/Alert.vue'

export default {
  plugins: [highlight()],
  components: { Alert },
} satisfies ContentConfig
