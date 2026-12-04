/**
 * 路由路径拼接。
 *
 * 原先来自 `@vunk/skzz/shared/utils-route`，权限菜单需要把相对 path
 * 拼成可匹配 `pathToRouteInfo` 的完整路径。
 */
export function lintPath (path: string) {
  return path.endsWith('/') ? path.slice(0, -1) : path
}

export function resolveFullPath (path: string, pPath = '') {
  const _path = lintPath(path)
  const _pPath = lintPath(pPath)
  return _path.startsWith('/') ? _path : `${_pPath}${_path ? '/' : ''}${_path}`
}
