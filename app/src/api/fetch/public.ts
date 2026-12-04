import type { Request } from '@vunk-flow/shared/fetch'
import { RestFetch } from '@vunk/shared/fetch'

/**
 * 公开数据接口实例（无需登录态）。
 *
 * 替代 `@skzz/platform/shared/fetch/public`。
 */
export const restFetch = new RestFetch({
  baseURL: '/data',
})

export const request = restFetch.request.bind(restFetch) as Request
