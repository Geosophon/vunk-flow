/**
 * Element Plus CSS 变量令牌（浅色 / 深色 / 特殊容器），app 自持，不再依赖 @skzz/platform。
 *
 * 键名即 Element Plus 暴露的 CSS 变量，写入 <style> 后由浏览器级联生效；
 * *WithMode 形式提供 default 与 dark 两套值，切换暗色时整体替换。
 */

export const elColorWithMode = {
  "dark": {
    "--el-color-primary": "rgba(25, 81, 193, 1)",
    "--el-color-success": "rgba(45, 166, 65, 1)",
    "--el-color-warning": "rgba(237, 106, 12, 1)",
    "--el-color-danger": "rgba(212, 0, 0, 1)",
    "--el-color-info": "rgba(150, 151, 153, 1)",
    "--el-color-white": "#FFFFFF",
    "--el-color-black": "#000000",
    "--el-color-primary-light-3": "#5b78ef",
    "--el-color-primary-light-5": "#7d94ff"
  },
  "default": {
    "--el-color-primary": "rgba(25, 81, 193, 1)",
    "--el-color-success": "rgba(45, 166, 65, 1)",
    "--el-color-warning": "rgba(237, 106, 12, 1)",
    "--el-color-danger": "rgba(212, 0, 0, 1)",
    "--el-color-info": "rgba(150, 151, 153, 1)",
    "--el-color-white": "#FFFFFF",
    "--el-color-black": "#000000",
    "--el-color-primary-light-3": "#5b78ef",
    "--el-color-primary-light-5": "#7d94ff"
  }
}

export const elBgColorWithMode = {
  "dark": {
    "--el-bg-color": "#141414",
    "--el-bg-color-page": "#0a0a0a",
    "--el-bg-color-overlay": "#1d1e1f"
  },
  "default": {
    "--el-bg-color": "#ffffff",
    "--el-bg-color-page": "#f2f3f5",
    "--el-bg-color-overlay": "#ffffff"
  }
}

export const elTextColorWithMode = {
  "dark": {
    "--el-text-color-primary": "#E5EAF3",
    "--el-text-color-regular": "#CFD3DC",
    "--el-text-color-secondary": "#A3A6AD",
    "--el-text-color-placeholder": "#8D9095",
    "--el-text-color-disabled": "#6C6E72"
  },
  "default": {
    "--el-text-color-primary": "rgba(50, 50, 51, 1)",
    "--el-text-color-regular": "rgba(100, 101, 102, 1)",
    "--el-text-color-secondary": "rgba(150, 151, 153, 1)",
    "--el-text-color-placeholder": "rgba(200, 201, 204, 1)",
    "--el-text-color-disabled": "rgba(220, 222, 224, 1)"
  }
}

export const elFillColorWithMode = {
  "dark": {
    "--el-fill-color": "#303030",
    "--el-fill-color-light": "#262727",
    "--el-fill-color-lighter": "#1D1D1D",
    "--el-fill-color-extra-light": "#191919",
    "--el-fill-color-dark": "#39393A",
    "--el-fill-color-darker": "#424243",
    "--el-fill-color-blank": "transparent"
  },
  "default": {
    "--el-fill-color": "rgba(242, 243, 245, 1)",
    "--el-fill-color-light": "rgba(247, 248, 250, 1)",
    "--el-fill-color-lighter": "#fafafa",
    "--el-fill-color-extra-light": "#fafcff",
    "--el-fill-color-dark": "#ebedf0",
    "--el-fill-color-darker": "#e6e8eb",
    "--el-fill-color-blank": "#ffffff"
  }
}

export const elBorderColorWithMode = {
  "dark": {
    "--el-border-color": "#4C4D4F",
    "--el-border-color-light": "#414243",
    "--el-border-color-lighter": "#363637",
    "--el-border-color-extra-light": "#2B2B2C",
    "--el-border-color-dark": "#58585B",
    "--el-border-color-darker": "#636466"
  },
  "default": {
    "--el-border-color": "rgba(220, 222, 224, 1)",
    "--el-border-color-light": "rgba(235, 237, 240, 1)",
    "--el-border-color-lighter": "#ebeef5",
    "--el-border-color-extra-light": "#f2f6fc",
    "--el-border-color-dark": "#d4d7de",
    "--el-border-color-darker": "#cdd0d6"
  }
}

export const elMenuTheme = {
  "default": {
    "--el-menu-active-color": "var(--el-color-primary)",
    "--el-menu-text-color": "#303133",
    "--el-menu-hover-text-color": "#409EFF",
    "--el-menu-bg-color": "#ffffff",
    "--el-menu-hover-bg-color": "#F5F7FA",
    "--el-menu-item-height": "40px",
    "--el-menu-sub-item-height": "40px",
    "--el-menu-horizontal-sub-item-height": "36px",
    "--el-menu-item-font-size": "14px",
    "--el-menu-item-hover-fill": "#F5F7FA",
    "--el-menu-border-color": "#DCDFE6",
    "--el-menu-base-level-padding": "20px",
    "--el-menu-level-padding": "30px",
    "--el-menu-icon-width": "24px"
  },
  "dark": {
    "--el-menu-active-color": "var(--el-color-primary)",
    "--el-menu-text-color": "#E5EAF3",
    "--el-menu-hover-text-color": "#409EFF",
    "--el-menu-bg-color": "#141414",
    "--el-menu-hover-bg-color": "#1D1E1F",
    "--el-menu-item-height": "40px",
    "--el-menu-sub-item-height": "40px",
    "--el-menu-horizontal-sub-item-height": "36px",
    "--el-menu-item-font-size": "14px",
    "--el-menu-item-hover-fill": "#1D1E1F",
    "--el-menu-border-color": "#303133",
    "--el-menu-base-level-padding": "20px",
    "--el-menu-level-padding": "30px",
    "--el-menu-icon-width": "24px"
  }
}

export const elCardTheme = {
  "--el-card-border-color": "var(--el-border-color-light)",
  "--el-card-border-radius": "4px",
  "--el-card-padding": "20px",
  "--el-card-bg-color": "var(--el-fill-color-blank)"
}

export const elButtonPrimaryTheme = {
  "--el-button-text-color": "var(--el-color-white)",
  "--el-button-bg-color": "var(--el-color-primary)",
  "--el-button-border-color": "var(--el-color-primary)",
  "--el-button-outline-color": "var(--el-color-primary-light-5)",
  "--el-button-active-color": "var(--el-color-primary-dark-2)",
  "--el-button-hover-text-color": "var(--el-color-white)",
  "--el-button-hover-link-text-color": "var(--el-color-primary-light-5)",
  "--el-button-hover-bg-color": "var(--el-color-primary-light-3)",
  "--el-button-hover-border-color": "var(--el-color-primary-light-3)",
  "--el-button-active-bg-color": "var(--el-color-primary-dark-2)",
  "--el-button-active-border-color": "var(--el-color-primary-dark-2)",
  "--el-button-disabled-text-color": "var(--el-color-white)",
  "--el-button-disabled-bg-color": "var(--el-color-primary-light-5)",
  "--el-button-disabled-border-color": "var(--el-color-primary-light-5)"
}

export const elTableV2Theme = {
  "--el-table-border-color": "var(--el-border-color-lighter)",
  "--el-table-border": "1px solid var(--el-table-border-color)",
  "--el-table-text-color": "var(--el-text-color-regular)",
  "--el-table-header-text-color": "var(--el-text-color-secondary)",
  "--el-table-row-hover-bg-color": "var(--el-fill-color-light)",
  "--el-table-current-row-bg-color": "var(--el-color-primary-light-9)",
  "--el-table-header-bg-color": "var(--el-bg-color-page)",
  "--el-table-fixed-box-shadow": "var(--el-box-shadow-light)",
  "--el-table-bg-color": "var(--el-fill-color-blank)",
  "--el-table-tr-bg-color": "var(--el-fill-color-blank)",
  "--el-table-expanded-cell-bg-color": "var(--el-fill-color-blank)"
}

