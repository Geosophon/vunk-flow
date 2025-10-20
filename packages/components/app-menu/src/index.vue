<script lang="ts" setup>
import { props as dProps } from './ctx'
import Nodes from './nodes.vue'

defineOptions({
  name: 'VkAppMenu',
})
defineProps(dProps)
// const emit = defineEmits(emits)
</script>

<template>
  <div class="vk-app-menu vk-register-node-stop-mousedown vk-register-node-stop-wheel">
    <Nodes
      :node="node"
      :anchor="anchor"
      :properties-parser="propertiesParser"
    ></Nodes>
  </div>
</template>

<style>
.vk-app-menu{
  height: 400px;
  width: 300px;
  border: var(--el-border);
  border-radius: var(--el-border-radius-base);
}
</style>
