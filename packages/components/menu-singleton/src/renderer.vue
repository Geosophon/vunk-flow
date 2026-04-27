<script lang="ts" setup>
import { GlobalRenderer } from './core'
</script>

<template>
  <GlobalRenderer>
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
  </GlobalRenderer>
</template>
