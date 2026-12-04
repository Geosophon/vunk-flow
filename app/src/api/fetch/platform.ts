import type { RestFetchRequestOptions } from '@vunk/shared/fetch'
import type { Request } from '@vunk-flow/shared/fetch'
import { RestFetch } from '@vunk/shared/fetch'
import { ElementPlusRestFetchPlugin } from '@vunk/shared/fetch/ElementPlusRestFetchPlugin'
import { getApplication, getTenant, getToken } from '@/shared/utils-auth'

const isBrowser = typeof document !== 'undefined'

/**
 * 业务平台接口实例。
 *
 * 替代 `@skzz/platform/shared/fetch/platform`：同样的请求头约定
 * （`token` / `application` / `tenant`）与 401 重载逻辑，但只依赖
 * `@vunk/shared/fetch`。
 */
export const restFetch = new RestFetch({
  baseURL: '',
  presetRequestInit: (config) => {
    const headers = config.headers as Headers

    const token = getToken()
    if (token) {
      headers.set('token', token)
    }
    headers.set('application', getApplication() || 'platform')
    headers.set('tenant', getTenant() || 'default')

    return config
  },
  requestThen: (res: any) => {
    if (res?.code === 401 && isBrowser) {
      window.location.reload()
    }
    return res
  },
})

restFetch.use(ElementPlusRestFetchPlugin)

export const request = restFetch.request.bind(restFetch) as Request

export type { RestFetchRequestOptions }
