import type { __VkAppCascaderNodeOutput } from '@vunk-flow/components/app-cascader-node-output'
import type { __VkAppFieldInput } from '@vunk-flow/components/app-field-input'
import type { __VkAppInput } from '@vunk-flow/components/app-input'
import type { __VkfTemplatesDefault } from '@vunk/form'
import type { __VkfCardInputCollection } from '@vunk/form/components/card-input-collection'
import type { __VkfInputCollection } from '@vunk/form/components/input-collection'

export type FormItem<P = string> =
  __VkfTemplatesDefault.CoreSource<P>
  | __VkfTemplatesDefault.ComponentSource
  | __VkfInputCollection.Source<P>
  | __VkAppCascaderNodeOutput.Source<P>
  | __VkAppFieldInput.Source<P>
  | __VkAppInput.OverrideSource<P>
  | __VkfCardInputCollection.Source<P>
