<script setup>
import { ar as vkAr, en as vkEn, zhCn as vkZhCn } from '@vunk-flow/locale'
import elEn from 'element-plus/dist/locale/en.mjs'
import elZhCn from 'element-plus/dist/locale/zh-cn.mjs'
import elAr from 'element-plus/dist/locale/ar.mjs'
import { computed, onMounted, provide, ref } from 'vue'
import { useInitTheme } from '@/composables'
import { appLocaleContextKey } from '@/composables/use-app-locale'

const locales = {
  'zh-cn': {
    ...elZhCn,
    ...vkZhCn,
  },
  'en': {
    ...elEn,
    ...vkEn,
  },
  'ar': {
    ...elAr,
    ...vkAr,
  },
}
const language = ref('zh-cn')
const locale = computed(() => locales[language.value])

function setLanguage (value) {
  language.value = value
}

provide(appLocaleContextKey, {
  language,
  setLanguage,
})

onMounted(() => {
  useInitTheme()
})
</script>

<template>
  <el-config-provider :locale="locale">
    <router-view></router-view>
  </el-config-provider>
</template>

<style>
html {
  height: 100%;
}

body,
#app {
  height: inherit;
}
</style>
