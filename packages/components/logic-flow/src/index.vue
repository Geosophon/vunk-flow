<script lang="ts">
import type { Ref } from 'vue'
import { LogicFlow } from '@logicflow/core'
import { defineComponent, onMounted, ref, watchEffect } from 'vue'
import { emits, props } from './ctx'

import { Dnd } from './Dnd'
import Emitter from './emitter.vue'
import TeleportContainer from './TeleportContainer.vue'
import { provideLogicFlow } from './use'

export default defineComponent({
  name: 'VkLogicFlow',
  components: {
    Emitter,
    TeleportContainer,
  },
  inheritAttrs: false,
  props,
  emits,
  setup (props, { emit }) {
    const containerRef = ref() as Ref<HTMLDivElement>
    const ready = ref(false)
    onMounted(() => {
      const lf = new LogicFlow({
        container: containerRef.value,
        // 其他配置
        ...props.defaultOptions,
      })

      lf.dnd = new Dnd({ lf }) as never

      watchEffect(() => {
        props.defaultEdgeType && lf.setDefaultEdgeType(props.defaultEdgeType)
      })

      ready.value = true
      provideLogicFlow(lf)
      emit('load', { lf })
    })

    return {
      containerRef,
      ready,
    }
  },
})
</script>

<template>
  <slot v-if="ready" name="before"></slot>
  <div class="vk-logic-flow" v-bind="$attrs">
    <main
      ref="containerRef"
    ></main>
    <Emitter v-if="ready">
      <TeleportContainer />
      <slot></slot>
    </Emitter>
  </div>
  <slot v-if="ready" name="after"></slot>
</template>

<style>
.vk-logic-flow {
  width: 100%;
  height: 100%;
  position: relative;
}
.vk-logic-flow main{
  width: 100%;
  height: 100%;
}
</style>
