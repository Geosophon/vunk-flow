

export enum MagnetRule {
  /**
   * 当前节点只允许主动输出
   * - 只能作为连接的起点
   * - 不能作为连接的终点
   */
  active = 'active',

  /**
   * 当前节点只允许被动输入
   * - 只能作为连接的终点
   * - 不能作为连接的起点
   */
  passive = 'passive',
}

