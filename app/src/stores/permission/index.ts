import type { MenuItem } from '@/api/login'
import type { RouteRecordRaw } from 'vue-router'
import { listToTree } from '@vunk/core/shared/utils-data'
import { pickObject } from '@vunk/core/shared/utils-object'
import { defineStore } from 'pinia'
import { computed, ref, shallowRef } from 'vue'
import { rMenus } from '@/api/login'
import { createRemoteRoutes } from '@/router/_remote'
import { resolveFullPath } from '@/shared/utils-route'

/**
 * 由后端菜单生成可注册路由。
 *
 * 原先来自 `@vunk/skzz/stores/permission`，现由 app 自持：
 * 菜单是树，`pathToRouteInfo` 是本地 `router/_remote` 扫出来的「完整路径 -> 路由」字典，
 * 两边按 fullPath 对齐后拼出带 component 的路由树。
 */
export const usePermissionStore = defineStore('permission', () => {
  const pathToRouteInfo = shallowRef<Record<string, RouteRecordRaw>>({})

  const menus = ref<MenuItem[]>([])

  const menusTree = computed(() => {
    return listToTree(menus.value as any, {
      children: 'children',
      id: 'menuId',
      pId: 'parentMenuId',
    }) as MenuItem[]
  })

  function setPathToRouteInfo (data: Record<string, RouteRecordRaw>) {
    pathToRouteInfo.value = data
  }

  function setMenus (data: MenuItem[]) {
    menus.value = data
  }

  const fullpathSet = new Set<string>()

  function resolveMenuList (nodes: MenuItem[], pPath = ''): RouteRecordRaw[] {
    const _routes: RouteRecordRaw[] = []

    nodes.forEach((item) => {
      let fullpath = resolveFullPath(item.path ?? '', pPath)
      if (fullpathSet.has(fullpath)) {
        fullpath = `${fullpath}$`
      }
      fullpathSet.add(fullpath)

      const routeInfo = pathToRouteInfo.value[fullpath]
      const meta: Record<string, any> = routeInfo?.meta ?? {}

      // 菜单上除 children / path 外的字段都可以透传到 meta
      const remoteMeta = pickObject(item, {
        excludes: ['children', 'path'],
      }) as Record<string, any>

      Object.keys(remoteMeta).forEach((key) => {
        if (meta[key] === undefined) {
          meta[key] = remoteMeta[key]
        }
      })

      const route = {
        ...routeInfo,
        path: routeInfo?.path ?? item.path ?? '',
        name: routeInfo?.name ?? item.name,
        children: routeInfo?.children || resolveMenuList(item.children || [], fullpath),
        meta,
      } as RouteRecordRaw

      if (routeInfo?.component) {
        route.component = routeInfo.component
      }

      _routes.push(route)
    })

    return _routes
  }

  const routes = computed(() => {
    fullpathSet.clear()
    return resolveMenuList(menusTree.value)
  })

  /**
   * 拉取菜单并生成路由。
   */
  function setMenusByToken (client?: string) {
    setPathToRouteInfo(createRemoteRoutes() as Record<string, RouteRecordRaw>)
    return rMenus(client).then((res) => {
      setMenus(res)
      return res
    })
  }

  return {
    pathToRouteInfo,
    menus,
    menusTree,
    routes,
    setPathToRouteInfo,
    setMenus,
    setMenusByToken,
  }
})
