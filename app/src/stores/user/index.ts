import type { UserInfo } from '@/api/login'
import { rTAInfo, rUserInfo } from '@/api/login'
import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import { getApplication, getTenant, setApplication, setTenant } from '@/shared/utils-auth'

/**
 * 角色 -> 权重，数字越小权限越大。
 */
const roleIdToPower: Record<string, number> = {
  developer: 0,
  root: 1,
  super: 2,
  admin: 3,
  user: 4,
}

/**
 * 登录用户信息与租户 / 应用上下文。
 *
 * 原先来自 `@skzz/platform/stores/user` + `@vunk/skzz/stores/user`，现合并为 app 自持。
 */
export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo>({
    roles: [],
    tenantId: getTenant(),
  })

  const puppet = reactive({
    tenantId: getTenant(),
    applicationId: getApplication(),
  })

  function getUserInfo () {
    return userInfo.value
  }

  function setUserInfo (user: Partial<UserInfo>, overwrite: Partial<UserInfo> = {}) {
    userInfo.value = {
      ...userInfo.value,
      ...user,
      ...overwrite,
    } as UserInfo
  }

  function getPuppet () {
    return puppet
  }

  function setPuppet (pt: Partial<{ tenantId: string, applicationId: string }>) {
    if (pt.tenantId) {
      puppet.tenantId = pt.tenantId
      setTenant(pt.tenantId)
    }
    if (pt.applicationId) {
      puppet.applicationId = pt.applicationId
      setApplication(pt.applicationId)
    }
  }

  function getRoleIds () {
    return userInfo.value.roles.map(item => item.roleId)
  }

  function getPowerfulRoleId () {
    const roleIds = getRoleIds()
    let powerfulId = ''
    for (const id of roleIds) {
      const power = roleIdToPower[id]
      if (typeof power !== 'number') {
        continue
      }
      if (!powerfulId) {
        powerfulId = id
      }
      if (roleIdToPower[powerfulId] > power) {
        powerfulId = id
      }
    }
    return powerfulId
  }

  /**
   * 用当前 token 拉取用户信息。
   */
  async function setUserInfoByToken () {
    const res = await rUserInfo()
    setUserInfo(res)
    return res
  }

  /**
   * 恢复上次使用的租户 / 应用；本地记录失效时回落到后端默认值。
   */
  async function setPuppetFromRemote (inputPt?: { tenantId?: string, applicationId?: string }) {
    if (inputPt) {
      setPuppet(inputPt)
      return
    }

    const localPuppet = getPuppet()
    const res = await rTAInfo()

    if (!res) {
      setPuppet({ tenantId: 'default', applicationId: 'platform' })
      return
    }

    const theTenant = res.tenants.find(item => item.tenantId === localPuppet.tenantId)
    const theApplication = theTenant?.applications.find(item => item.applicationId === localPuppet.applicationId)

    if (theTenant && theApplication) {
      setPuppet({
        tenantId: localPuppet.tenantId,
        applicationId: localPuppet.applicationId,
      })
      return
    }

    setPuppet({
      tenantId: res.defaultTenantId || 'default',
      applicationId: res.defaultApplicationId || 'platform',
    })
  }

  return {
    userInfo,
    getUserInfo,
    setUserInfo,
    getPuppet,
    setPuppet,
    setPuppetFromRemote,
    getRoleIds,
    getPowerfulRoleId,
    setUserInfoByToken,
  }
})
