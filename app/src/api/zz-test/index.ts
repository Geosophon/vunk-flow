import type { RestFetchRequestOptions } from '@vunk/shared/fetch'
import type { Workflow } from './types'
import { request } from '@/api/fetch/platform'
import { MENU_DATA } from './const'

/** 分页参数 */
export interface Pagination {
  pageNum?: number
  pageSize?: number
  [key: string]: any
}

/** 业务查询返回的单个数据集 */
export interface QueryRData<T> {
  datas: T[]
  total?: number
  [key: string]: any
}

/**
 * https://www.apifox.cn/link/project/1903413/apis/api-69170149
 * @param query
 * @param pagination
 */
export function rWorkflows (query: Partial<Workflow>, pagination?: Pagination) {
  return request<[QueryRData<Workflow>]>({
    method: 'POST',
    url: '/core/busi/query',
    data: {
      datasetIds: [
        '1',
      ],
      condition: {
        1: {
          ...query,
          ...(pagination ? { pagination } : {}),
        },
      },
      ...MENU_DATA,
      buttonId: 'search',
    },
  } as RestFetchRequestOptions).then((res) => {
    return res.datas[0]
  })
}
