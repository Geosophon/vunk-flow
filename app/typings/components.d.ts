
declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    RouterLink: typeof import('vue-router')['RouterLink']
    RouterView: typeof import('vue-router')['RouterView']
    SvgIcon:  typeof import('@vunk/core')['VkSvgIcon']
  }


}
import 'vue/jsx'
import 'vue/jsx-runtime'


export {}