# Glance · 数字

独立展示包。由 Glance 的组件装配器和 lifelog-visual 运行时加载，无第三方依赖、无联网、无内置业务查询。见 example.yml 与 contract.sql。

参数 metricPath（默认 metrics）指定响应内的等长列数组路径。标题 / 数字 / 单位（可省）/ 当前页面查询串（可省）。null 显示 —，零仍为零。单项与多项同一接口，窄容器自动换行。 链接仅接受 ? 开头的本页参数。面向摘要，不分页。支持 Glance 深浅主题与容器布局。独立使用需配套注入 data-scope、样式和运行时。

验证：node --test tests/*.test.mjs
