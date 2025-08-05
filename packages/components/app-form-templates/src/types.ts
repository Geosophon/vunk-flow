import type { __VkAppCascaderNodeOutput } from '@vunk-flow/components/app-cascader-node-output'
import type { __VkfTemplatesDefault } from '@vunk/form'
import type { __VkfInputCollection } from '@vunk/form/components/input-collection'

export type FormItem<P extends string = string> =
  __VkfTemplatesDefault.CoreSource<P>
  | __VkfInputCollection.Source<P>
  | __VkAppCascaderNodeOutput.Source<P>
