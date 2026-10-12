<script lang="ts" setup>
import type { VueNodeModel } from '@logicflow/vue-node-registry'
import type { __VkNodeSegment } from '@vunk-flow/components/node-segment'
import type { __VkRegisterNode } from '@vunk-flow/components/register-node'
import type { AnyFunc, NormalObject } from '@vunk/shared'
import type { PropType } from 'vue'
import { ChromeFilled } from '@element-plus/icons-vue'
import { useLogicFlow } from '@vunk-flow/composables'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { RegisterNodeModel } from '@vunk-flow/components/register-node'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { isCallable } from '@vunk/shared/function'
import { ElText } from 'element-plus'
import { dndAddStart } from './utils'

const props = defineProps({
  items: {
    type: Array as PropType<__VkNodeSegment.NodeSegment[]>,
    required: true,
  },
  node: {
    type: Object as PropType<VueNodeModel<any>>,
    default: null,
  },
  anchor: {
    type: Object as PropType<__VkRegisterNode.AnchorConfig>,
    default: null,
  },

  propertiesParser: null,
})
const lf = useLogicFlow()
const { tr } = useLocale()

function handleNodeMousedown (
  attrs: __VkNodeSegment.NodeSegmentAttrs,
  event: MouseEvent,
) {
  const properties = isCallable(attrs.properties)
    ? attrs.properties(
      {},
      props.node as VueNodeModel<any>,
      props.anchor as __VkRegisterNode.AnchorConfig,
    ) as NormalObject
    : { ...attrs.properties }

  dndAddStart(
    lf,
    {
      type: attrs.value,
      properties: isCallable(props.propertiesParser)
        ? props.propertiesParser(
          properties,
          props.node,
          props.anchor,
        ) as NormalObject
        : properties,
    },
    props.node?.id,
    props.anchor?.id,
    event,
    (props.node as RegisterNodeModel | null)?.isRtl,
  )
}
</script>

<template>
  <div
    v-for="({ attrs, slots }) in items"
    :key="attrs.value"
    class="vk-menu-node-item"
    @mousedown.stop="handleNodeMousedown(attrs, $event)"
  >
    <div class="vk-menu-node-item__icon">
      <component
        :is="slots.icon" v-if="slots.icon"
      ></component>
      <VkAvatar
        v-else
        :icon="attrs.icon || ChromeFilled"
        class="vk-menu-node-item-avatar"
      ></VkAvatar>
    </div>

    <div
      class="vk-menu-node-item-text"
    >
      <dt>{{ attrs.label }}</dt>
      <dd>{{ attrs.description }}</dd>
    </div>
  </div>

  <div
    v-if="items.length === 0"
  >
    <ElText type="info">
      {{ tr('vk.appMenu.empty', '暂无组件') }}
    </ElText>
  </div>
</template>

<style>
.vk-menu-node-item__icon{
  padding: 5px;
}
.vk-menu-node-item .el-avatar{
  --el-avatar-size: 40px;
  --el-avatar-icon-size: 30px;
}

.vk-menu-node-item{
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: var(--gap-s, 4px);
}

.vk-menu-node-item:hover {
  background: var(--el-fill-color-light);
}

.vk-menu-node-item > * + * {
  margin-left: var(--gap-s, 4px);
}

.vk-menu-node-item-text dt{
  font-weight: bold;
  font-size: 1.2em;
}
.vk-menu-node-item-text dd {
  font-size: 0.9em;
  color: var(--el-text-color-secondary);
}
</style>
