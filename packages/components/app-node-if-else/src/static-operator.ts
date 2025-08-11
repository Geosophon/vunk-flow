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

export const operatorOptions: OperatorMedia[] = [
  {
    value: Operator.EQUAL,
    label: '等于',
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
    label: '不等于',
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
    label: '大于',
    symbol: '>',
    fieldType: [
      FieldType.Integer,
      FieldType.Number,
    ],
  },
  {
    value: Operator.GREATER_THAN_OR_EQUAL,
    label: '大于等于',
    symbol: '>=',
    fieldType: [FieldType.Integer, FieldType.Number],
  },
  {
    value: Operator.LESS_THAN,
    label: '小于',
    symbol: '<',
    fieldType: [
      FieldType.Integer,
      FieldType.Number,
    ],
  },
  {
    value: Operator.LESS_THAN_OR_EQUAL,
    label: '小于等于',
    symbol: '<=',
    fieldType: [
      FieldType.Integer,
      FieldType.Number,
    ],
  },

  {
    value: Operator.CONTAINS,
    label: '包含',
    symbol: '⊃',
    fieldType: [
      FieldType.String,
      FieldType.Array,
    ],
  },
  {
    value: Operator.NOT_CONTAINS,
    label: '不包含',
    symbol: '⊅',
    fieldType: [
      FieldType.String,
      FieldType.Array,
    ],
  },
  {
    value: Operator.STARTS_WITH,
    label: '开始为',
    symbol: '^=',
    fieldType: [
      FieldType.String,
    ],
  },
  {
    value: Operator.ENDS_WITH,
    label: '结束为',
    symbol: '$=',
    fieldType: [
      FieldType.String,
    ],
  },
]

export const operatorMap = operatorOptions.reduce((acc, item) => {
  acc[item.value] = item
  return acc
}, {} as Record<Operator, OperatorMedia>)
