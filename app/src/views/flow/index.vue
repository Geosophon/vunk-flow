<script lang="ts" setup>
import type LogicFlow from '@logicflow/core'
import type { __VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppFlow } from '@vunk-flow/components/app-flow'
import { VkAppMenu } from '@vunk-flow/components/app-menu'
import { VkAppNodeIfElseConst } from '@vunk-flow/components/app-node-if-else'
import { VkAppNodeUserUploadConst } from '@vunk-flow/components/app-node-user-upload'
import { VkLogicFlowRender } from '@vunk-flow/components/logic-flow-render'
import { useLocale } from '@vunk-flow/composables/element-plus'
import { VkDuplexCalc } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { useTextDirection } from '@vueuse/core'
import { nextTick, ref } from 'vue'
import { type AppLanguage, useAppLocale } from '@/composables'
import Registers from './registers'
import test_image from './test_image.json'

type TextDirection = 'ltr' | 'rtl'

interface DagreExtension {
  layout: () => Promise<void>
}

const { language, setLanguage } = useAppLocale()
const { tr } = useLocale()
const formsDef = useDeferred<__VkAppFlow.FormsRef>()
const lfDef = useDeferred<LogicFlow>()
const fitView = { horizontalOffset: 200, verticalOffset: 200 }

const textDir = useTextDirection({ selector: 'html', initialValue: 'ltr' })
const flowData = ref<LogicFlow.GraphConfigData>(cloneGraphData(test_image))
const dagreExampleData = createDagreExampleData()
function handleSave () {
  formsDef.value.validate()
    .then(() => {
      console.log('验证通过')
    })
  const data = lfDef.value?.getGraphData()
  // eslint-disable-next-line no-console
  console.debug(data)
}

async function handleChangeData () {
  const lf = await lfDef.promise

  const node = lf.getNodeModelById('8d022a76-aefd-4096-9af1-debad581e0fd')
  if (!node) {
    return
  }
  node.setProperties({
    label: '修改后的节点',
  })
}

async function handleAutoLayout () {
  const lf = await lfDef.promise
  const dagre = resolveDagreExtension(lf)
  if (!dagre) {
    return
  }
  await dagre.layout()
}

async function handleLoadDagreExample (direction: TextDirection) {
  const lf = await lfDef.promise
  lf.once('graph:rendered', async () => {
    await nextTick()
    await waitForFrame()
    await handleAutoLayout()
  })

  textDir.value = direction
  flowData.value = cloneGraphData(dagreExampleData)
}

function handleLanguageChange (value: AppLanguage) {
  setLanguage(value)
  if (value === 'ar') {
    textDir.value = 'rtl'
  } else {
    textDir.value = 'ltr'
  }
}

function createDagreExampleData (): LogicFlow.GraphConfigData {
  const uploadStart = cloneGraphData(VkAppNodeUserUploadConst.createDefaultNode())
  uploadStart.id = 'dagre-demo-upload-start'
  uploadStart.x = 0
  uploadStart.y = 0
  uploadStart.properties.label = '上传文件'

  const branch = cloneGraphData(VkAppNodeIfElseConst.createDefaultNode())
  branch.id = 'dagre-demo-branch'
  branch.x = 0
  branch.y = 0
  branch.properties.label = '格式判断'

  const uploadEnd = cloneGraphData(VkAppNodeUserUploadConst.createDefaultNode())
  uploadEnd.id = 'dagre-demo-upload-end'
  uploadEnd.x = 0
  uploadEnd.y = 0
  uploadEnd.properties.label = '结果落库'

  return {
    nodes: [
      uploadStart,
      branch,
      uploadEnd,
    ],
    edges: [
      {
        id: 'dagre-demo-edge-start-branch',
        type: 'VkEdgeMaxkb',
        sourceNodeId: uploadStart.id,
        targetNodeId: branch.id,
        sourceAnchorId: `${uploadStart.id}-end`,
        targetAnchorId: `${branch.id}-start`,
        properties: {},
      },
      {
        id: 'dagre-demo-edge-branch-end',
        type: 'VkEdgeMaxkb',
        sourceNodeId: branch.id,
        targetNodeId: uploadEnd.id,
        sourceAnchorId: `${branch.id}-end`,
        targetAnchorId: `${uploadEnd.id}-start`,
        properties: {},
      },
    ],
  }
}

function cloneGraphData<T> (data: T): T {
  return JSON.parse(JSON.stringify(data)) as T
}

function waitForFrame () {
  return new Promise<void>(resolve => requestAnimationFrame(() => resolve()))
}

function resolveDagreExtension (lf: LogicFlow): DagreExtension | null {
  const extension = lf.extension.dagre as Partial<DagreExtension> | undefined
  if (typeof extension?.layout !== 'function') {
    return null
  }
  return extension as DagreExtension
}
</script>

<template>
  <VkDuplexCalc>
    <template #one>
      <div sk-flex="row-between-center" h-50px px-m>
        <div sk-flex="row-center-center" gap-8px>
          <span>{{ tr('vk.appFlowPage.language', '语言') }}</span>
          <ElButtonGroup>
            <ElButton
              :type="language === 'zh-cn' ? 'primary' : 'default'"
              @click="handleLanguageChange('zh-cn')"
            >
              中文
            </ElButton>
            <ElButton
              :type="language === 'en' ? 'primary' : 'default'"
              @click="handleLanguageChange('en')"
            >
              English
            </ElButton>
            <ElButton
              :type="language === 'ar' ? 'primary' : 'default'"
              @click="handleLanguageChange('ar')"
            >
              العربية
            </ElButton>
          </ElButtonGroup>

          <ElButtonGroup>
            <ElButton
              :type="textDir === 'ltr' ? 'primary' : 'default'"
              @click="textDir = 'ltr'"
            >
              LTR
            </ElButton>
            <ElButton
              :type="textDir === 'rtl' ? 'primary' : 'default'"
              @click="textDir = 'rtl'"
            >
              RTL
            </ElButton>
          </ElButtonGroup>

          <ElButtonGroup>
            <ElButton @click="handleLoadDagreExample('ltr')">
              Dagre LTR 用例
            </ElButton>
            <ElButton @click="handleLoadDagreExample('rtl')">
              Dagre RTL 用例
            </ElButton>
            <ElButton @click="handleAutoLayout">
              自动布局
            </ElButton>
          </ElButtonGroup>
        </div>

        <div sk-flex="row-center-center" gap-8px>
          <ElButton
            type="primary"
            @click="handleSave"
          >
            {{ tr('vk.appFlowPage.save', '保存') }}
          </ElButton>

          <ElButton
            @click="handleChangeData"
          >
            {{ tr('vk.appFlowPage.changeData', 'change data') }}
          </ElButton>
        </div>
      </div>
    </template>
    <template #two>
      <VkAppFlow
        :dir="textDir"
        :forms-ref="formsDef.resolve"
        @load="lfDef.resolve($event.lf)"
      >
        <Registers />

        <VkLogicFlowRender
          :model-value="flowData"
          :fit-view="fitView"
        ></VkLogicFlowRender>

        <template #menu="{ node, anchor }">
          <VkAppMenu :node="node" :anchor="anchor"></VkAppMenu>
        </template>
      </VkAppFlow>
    </template>
  </VkDuplexCalc>
</template>
