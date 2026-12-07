/* 单品指标监控标准（独立配置，后续只改这里）
 *
 * 每个指标支持三种写法：
 *   1. min / max：固定阈值
 *      - 只填 min：低于 min 判为异常
 *      - 只填 max：高于 max 判为异常
 *      - 两端都填：超出区间判为异常
 *   2. baseline：动态基线（当前仅加购率支持 category_history）
 *      - category_history：同店同类目历史加权加购率（Σ加购人数 ÷ Σ访客数）
 *      - baseline_days：基线窗口天数，默认 28 天，取本期开始日之前的 N 天
 *   3. 都留 null：页面只展示当前值，状态显示「待设置」
 *
 * 口径必须与「单品分析」页一致：
 *   add_rate  = 加购人数 ÷ 访客数（仅线上）
 *   ad_ratio  = 推广费用 ÷ 销售额（线上 + 线下，未扣退款）
 *   inq_cost  = 询单覆盖期内推广费用 ÷ 询单人数（按顾客 × SPU 去重）
 *
 * 数值写法：比例填小数（10% 写 0.10），金额填元（80 元写 80）。
 */
window.DETAIL_MONITOR_STANDARDS = {
  add_rate: { min: null, max: null, baseline: 'category_history', baseline_days: 28 },
  ad_ratio: { min: null, max: 0.10 },
  ctr: { min: 0.06, max: null },
  inq_cost: { min: null, max: 50 }
};

/* 单品月度目标（暂定每款 1 万）：完成率 = 当前数据月净销售额 ÷ 目标。
   2026-12-07 用户指定先按 10000 试跑，后续只改这一处。 */
window.SPU_MONTHLY_TARGET = 10000;
