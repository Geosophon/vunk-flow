// internal/build-utils/src/swc-decorators.ts
import { transform } from "@swc/core";
import type { Plugin } from "vite";

export function swcDecoratorsPlugin(): Plugin {
  return {
    name: "swc-decorators",
    enforce: "pre",
    async transform(code, id) {
      // 只处理包含装饰器的 TS/JS 文件
      if (!/\.[jt]s$/.test(id)) return;
      if (!code.includes("@")) return;
      if (id.includes("node_modules")) return;

      try {
        const result = await transform(code, {
          filename: id,
          sourceMaps: true,
          jsc: {
            parser: {
              syntax: "typescript",
              decorators: true,
            },
            transform: {
              // 使用新的装饰器语法（与 @babel/plugin-proposal-decorators version: "2023-11" 对应）
              legacyDecorator: false,
              decoratorMetadata: true,
            },
            target: "es2022",
          },
          module: {
            type: "es6",
          },
        });
        
        return {
          code: result.code,
          map: result.map,
        };
      } catch (error) {
        console.error(`[SWC] Error processing ${id}:`, error);
        return null;
      }
    },
  };
}