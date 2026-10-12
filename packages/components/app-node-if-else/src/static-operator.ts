import { FieldType } from '@vunk-flow/shared'

export enum Operator {
  /**
   * @description 等于
   */
  EQUAL = 'EQUAL',
  /**
   * @description 不等于
   */
  NOT_EQUAL = 'NOT_EQUAL',

  /**
   * @description 大于
   */
  GREATER_THAN = 'GREATER_THAN',
  /**
   * @description 大于等于
   */
  GREATER_THAN_OR_EQUAL = 'GREATER_THAN_OR_EQUAL',
  /**
   * @description 小于
   */
  LESS_THAN = 'LESS_THAN',
  /**
   * @description 小于等于
   */
  LESS_THAN_OR_EQUAL = 'LESS_THAN_OR_EQUAL',

  /**
   * @description 包含
   */
  CONTAINS = 'CONTAINS',
  /**
   * @description 不包含
   */
  NOT_CONTAINS = 'NOT_CONTAINS',

  /**
   * @description 开始为
   */
  STARTS_WITH = 'STARTS_WITH',

  /**
   * @description 结束为
   */
  ENDS_WITH = 'ENDS_WITH',

}

export interface OperatorMedia {
  value: Operator
  label: string
  symbol: string

  /**
   * @description 适用的字段类型
   */
  fieldType: FieldType[]
}

export type Translate = (path: string, fallback: string) => string

const defaultTranslate: Translate = (_, fallback) => fallback

export function createOperatorOptions (tr: Translate = defaultTranslate): OperatorMedia[] {
  return [
    {
      value: Operator.EQUAL,
      label: tr('vk.appNodeIfElse.operators.equal', '等于'),
      symbol: '=',
      fieldType: [
        FieldType.String,
        FieldType.Integer,
        FieldType.Boolean,
        FieldType.Number,
      ],
    },
    {
      value: Operator.NOT_EQUAL,
      label: tr('vk.appNodeIfElse.operators.notEqual', '不等于'),
      symbol: '!=',
      fieldType: [
        FieldType.String,
        FieldType.Integer,
        FieldType.Boolean,
        FieldType.Number,
      ],
    },
    {
      value: Operator.GREATER_THAN,
      label: tr('vk.appNodeIfElse.operators.greaterThan', '大于'),
      symbol: '>',
      fieldType: [
        FieldType.Integer,
        FieldType.Number,
      ],
    },
    {
      value: Operator.GREATER_THAN_OR_EQUAL,
      label: tr('vk.appNodeIfElse.operators.greaterThanOrEqual', '大于等于'),
      symbol: '>=',
      fieldType: [FieldType.Integer, FieldType.Number],
    },
    {
      value: Operator.LESS_THAN,
      label: tr('vk.appNodeIfElse.operators.lessThan', '小于'),
      symbol: '<',
      fieldType: [
        FieldType.Integer,
        FieldType.Number,
      ],
    },
    {
      value: Operator.LESS_THAN_OR_EQUAL,
      label: tr('vk.appNodeIfElse.operators.lessThanOrEqual', '小于等于'),
      symbol: '<=',
      fieldType: [
        FieldType.Integer,
        FieldType.Number,
      ],
    },

    {
      value: Operator.CONTAINS,
      label: tr('vk.appNodeIfElse.operators.contains', '包含'),
      symbol: '⊃',
      fieldType: [
        FieldType.String,
        FieldType.Array,
      ],
    },
    {
      value: Operator.NOT_CONTAINS,
      label: tr('vk.appNodeIfElse.operators.notContains', '不包含'),
      symbol: '⊅',
      fieldType: [
        FieldType.String,
        FieldType.Array,
      ],
    },
    {
      value: Operator.STARTS_WITH,
      label: tr('vk.appNodeIfElse.operators.startsWith', '开始为'),
      symbol: '^=',
      fieldType: [
        FieldType.String,
      ],
    },
    {
      value: Operator.ENDS_WITH,
      label: tr('vk.appNodeIfElse.operators.endsWith', '结束为'),
      symbol: '$=',
      fieldType: [
        FieldType.String,
      ],
    },
  ]
}

export const operatorOptions: OperatorMedia[] = createOperatorOptions()

export const operatorMap = operatorOptions.reduce((acc, item) => {
  acc[item.value] = item
  return acc
}, {} as Record<Operator, OperatorMedia>)
