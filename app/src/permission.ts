import { usePermissionStore } from '@/stores/permission'
import { useUserStore } from '@/stores/user'
import { getToken, removeToken } from '@/shared/utils-auth'
import router from './router'

const whiteList: (RegExp | string)[] = [/^\/login/, /^\/_play/] // no redirect whitelist

const loginPath = '/login'

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const permissionStore = usePermissionStore()

  // determine whether the user has logged in
  const token = getToken()

  if (token) {
    if (to.path === loginPath) {
      next(
        {
          path: '/home',

        },
      )
    }
    else {
      // determine whether the user has obtained his permission roles through getInfo
      const roles = userStore.getRoleIds()

      if (roles?.length) {
        next()
      }
      else {
        try {
          // 恢复租户 / 应用上下文，再用 token 拉用户信息
          await userStore.setPuppetFromRemote()
          await userStore.setUserInfoByToken()

          // [TODO] if rUserInfo get roles.length ===  0

          // generate accessible routes map based on roles
          await permissionStore.setMenusByToken()

          // dynamically add accessible routes
          permissionStore.routes.forEach((route) => {
            router.addRoute(route)
          })

          // hack method to ensure that addRoutes is complete
          // set the replace: true, so the navigation will not leave a history record
          next({ ...to, replace: true })
        }
        catch (error) {
          console.error(error)
          // remove token and go to login page to re-login
          removeToken()
          next(loginPath)
        }
      }
    }
  }
  else {
    /* has no token */
    if (
      whiteList.some(rule =>
        typeof rule === 'string'
          ? rule === to.path
          : rule.test(to.path),
      )
    ) {
      // in the free login whitelist, go directly
      next()
    }
    else {
      // other pages that do not have permission to access are redirected to the login page.
      next(loginPath)
    }
  }
})
