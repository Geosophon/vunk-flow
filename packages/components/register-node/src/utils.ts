import { getValue } from '@vunk/core/shared/helper'
import { set } from 'lodash-es'

export function createPropertyProxy (
  target,
  handlers: {
    self?: any
    get?: (target, path) => any
    set: (target, path, value) => void
  },
  path: (string | symbol)[] = [],
) {
  const getv = handlers.get || getValue
  const setv = handlers.set || set
  const self = handlers.self || target

  const requiredHandlers = {
    get: getv,
    set: setv,
  }

  return new Proxy(self, {
    get (_, key) {
      const newPath = [...path, key]
      const value = requiredHandlers.get(target, newPath)

      // 如果是对象，再包一层 Proxy（递归）
      if (value && typeof value === 'object') {
        const data = createPropertyProxy(target, {
          self: value,
          ...requiredHandlers,
        }, newPath)
        return data
      }
      return value
    },
    set (_, key, value) {
      const fullPath = [...path, key]
      requiredHandlers.set(target, fullPath, value)
      return true
    },
    // 可选：支持 hasOwnProperty 等
    has (_, key) {
      return key in requiredHandlers.get(target, path)
    },
  })
}
