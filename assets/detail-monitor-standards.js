/* 单品指标监控标准（独立配置，后续只改这里）
 *
 * 每个指标支持 min / max：
 *   - 只填 min：低于 min 判为异常
 *   - 只填 max：高于 max 判为异常
 *   - 两端都填：超出区间判为异常
 *   - 都留 null：页面只展示当前值，状态显示「待设置」
 *
 * 口径必须与「单品分析」页一致：
 *   add_rate  = 加购人数 ÷ 访客数（仅线上）
 *   ad_ratio  = 推广费用 ÷ 销售额（线上 + 线下，未扣退款）
 *   inq_cost  = 询单覆盖期内推广费用 ÷ 询单人数（按顾客 × SPU 去重）
 *
 * 数值写法：比例填小数（5% 写 0.05），金额填元（80 元写 80）。
 */
window.DETAIL_MONITOR_STANDARDS = {
  add_rate: { min: null, max: null },
  ad_ratio: { min: null, max: null },
  inq_cost: { min: null, max: null }
};
