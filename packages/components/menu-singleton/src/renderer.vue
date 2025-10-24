<script lang="ts" setup>
import { VkGlobalRenderer } from '@vunk/core/components/global-renderer'
</script>

<template>
  <VkGlobalRenderer>
    <!-- 将 menu 设置为单例  -->
    <template #preset="menuProps">
      <div v-show="false">
        <Teleport
          :disabled="!menuProps.data.visible"
          :to="menuProps.data.to"
        >
          <slot
            name="menu"
            :node="menuProps.data.node"
            :anchor="menuProps.data.anchor"
          >
          </slot>
        </Teleport>
      </div>
    </template>

    <slot></slot>
  </VkGlobalRenderer>
</template>
