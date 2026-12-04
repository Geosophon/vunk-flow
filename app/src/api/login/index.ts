import type { RestFetchRequestOptions } from '@vunk/shared/fetch'
import { request } from '@/api/fetch/platform'
import { getApplication, getTenant, removeToken } from '@/shared/utils-auth'

export interface MenuItem {
  menuId: string
  parentMenuId?: string
  name: string
  path?: string
  title?: string
  children?: MenuItem[]
  [key: string]: any
}

export interface UserInfo {
  roles: { roleId: string, name?: string }[]
  tenantId?: string
  [key: string]: any
}

export interface TenantApplication {
  tenantId: string
  name: string
  value: string
  label: string
  applications: {
    applicationId: string
    name: string
    value: string
    label: string
  }[]
}

export interface TenantApplicationInfo {
  defaultTenantId?: string
  defaultApplicationId?: string
  tenants: TenantApplication[]
}

const SSO_DATA = {
  dir: 'system',
  menuId: 'sso',
  modelId: 'sso',
  buttonId: 'login',
  datasetId: '1',
}

/**
 * 当前登录用户信息。
 */
export function rUserInfo (condition: Record<string, any> = {}) {
  return request<Record<string, UserInfo>>({
    method: 'POST',
    url: '/core/busi/exec',
    data: {
      ...SSO_DATA,
      condition: {
        op: 'getUserInfo',
        application: getApplication() || 'platform',
        tenant: getTenant() || 'default',
        ...condition,
      },
    },
  }).then(res => res.datas['1.1'])
}

/**
 * 当前登录用户可见的菜单。
 *
 * `initMenuV` 不可用时回退到 `initMenu`（老版本后端）。
 */
export function rMenus (
  client = 'admin',
  overwrite: Partial<RestFetchRequestOptions> = {},
) {
  const options: RestFetchRequestOptions = {
    method: 'POST',
    url: '/core/busi/exec',
    data: {
      datasetId: '1',
      buttonId: 'init',
      condition: {
        op: 'initMenuV',
        client,
      },
      dir: 'system',
      modelId: 'init',
      menuId: 'init',
    },
    ...overwrite,
  }

  return request<Record<string, any>>(options)
    .catch(() => {
      return request<Record<string, any>>({
        ...options,
        data: {
          ...options.data as Record<string, any>,
          condition: {
            op: 'initMenu',
            client,
          },
        },
      })
    })
    .then((res) => {
      const doc = res.datas['1.1']
      const list = (doc?.allMenus ?? doc ?? []) as MenuItem[]
      return list.map(item => ({
        ...item,
        title: item.name,
        name: item.menuId,
      }))
    })
}

/**
 * 当前用户可用的租户 / 应用列表。
 */
export function rTAInfo () {
  return request<Record<string, TenantApplicationInfo>>({
    method: 'POST',
    url: '/core/busi/exec',
    data: {
      ...SSO_DATA,
      condition: {
        op: 'getTenantApplication',
        applicationId: 'platform',
      },
    },
  }).then((res) => {
    const info = res.datas['1.1']
    if (info?.tenants) {
      info.tenants = info.tenants.map((item) => {
        return {
          ...item,
          value: item.tenantId,
          label: item.name,
          applications: item.applications.map((app) => {
            return {
              ...app,
              value: app.applicationId,
              label: app.name,
            }
          }),
        }
      })
    }
    return info
  })
}

/**
 * 退出登录：清掉本地 token 并整页刷新（重置全部内存态）。
 */
export function logout () {
  return request({
    method: 'POST',
    url: '/core/busi/exec',
    data: {
      ...SSO_DATA,
      condition: {
        op: 'logout',
      },
    },
  }, {
    successMessage: '退出成功',
    error: false,
  }).finally(() => {
    removeToken()
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  })
}
