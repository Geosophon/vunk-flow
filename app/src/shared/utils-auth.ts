/**
 * 登录态 / 租户应用等本地存储读写。
 *
 * 原先来自 `@vunk/skzz/shared/utils-auth`，现由 app 自持。
 */
export const KeyConfig = {
  TokenKey: 'VUNK_FLOW_TOKEN',
  ApplicationKey: 'VUNK_FLOW_APPLICATION',
  TenantKey: 'VUNK_FLOW_TENANT',
  MenuDataKey: 'VUNK_FLOW_MENU_DATA',
}

function getItem (key: string) {
  if (typeof localStorage === 'undefined') {
    return ''
  }
  return localStorage.getItem(key) || ''
}

function setItem (key: string, value: string) {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(key, value)
  }
  return value
}

function removeItem (key: string) {
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem(key)
  }
}

export function getMenuData (): Record<string, any> {
  const str = getItem(KeyConfig.MenuDataKey)
  if (!str) {
    return {}
  }
  try {
    return JSON.parse(str)
  }
  catch (e) {
    console.error(e)
    return {}
  }
}

export function setMenuData (data: Record<string, any>) {
  return setItem(KeyConfig.MenuDataKey, JSON.stringify(data))
}

export function removeMenuData () {
  return removeItem(KeyConfig.MenuDataKey)
}

export function getToken () {
  return getItem(KeyConfig.TokenKey)
}

export function setToken (token: string) {
  return setItem(KeyConfig.TokenKey, token)
}

export function removeToken () {
  return removeItem(KeyConfig.TokenKey)
}

export function getApplication () {
  return getItem(KeyConfig.ApplicationKey)
}

export function setApplication (application: string) {
  return setItem(KeyConfig.ApplicationKey, application)
}

export function removeApplication () {
  return removeItem(KeyConfig.ApplicationKey)
}

export function getTenant () {
  return getItem(KeyConfig.TenantKey)
}

export function setTenant (tenant: string) {
  return setItem(KeyConfig.TenantKey, tenant)
}

export function removeTenant () {
  return removeItem(KeyConfig.TenantKey)
}
