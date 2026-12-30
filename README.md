# shadowrocket-config

## Shadowrocket 配置（laoda.conf v2）

导入链接（小火箭 → 配置 → 从 URL 下载）：

```
https://raw.githubusercontent.com/k6kyzk6bgr-dotcom/shadowrocket-config/main/laoda.conf
```

扫码导入：

![laoda.conf 二维码](laoda-qr.svg)

配置内容：美国节点自动测速（30 分钟一次、容差 300ms，排除家宽/直连节点）、国外与 AI 走美国、国内直连、抖音支付/支付宝/微信支付置顶直连、广告拦截、续签回环 10.7.0.1。配置自带 update-url，后续在小火箭里点更新即可。

配套设置：简单模式关、回退关、HTTPS 解密关、包含路由开。

## Clash Mi 覆写脚本（clashmi.js v5）

导入链接（Clash Mi → 覆写脚本 → 从 URL 导入）：

```
https://raw.githubusercontent.com/k6kyzk6bgr-dotcom/shadowrocket-config/main/clashmi.js
```

脚本内容：苹果全家直连（修 App Store 登录）、支付域名直连置顶、美国自动组、国内直连国外代理、续签回环。后续在 Clash Mi 覆写脚本里点更新即可。

## Loon 配置（loon-laoda.lcf）

导入链接（Loon → 配置 → + → 从 URL 添加）：

```
https://raw.githubusercontent.com/k6kyzk6bgr-dotcom/shadowrocket-config/main/loon-laoda.lcf
```

回环插件（配置已自带，单独备用）：

```
https://raw.githubusercontent.com/k6kyzk6bgr-dotcom/shadowrocket-config/main/loon-loopback.lpx
```

配置内容：自动分流、美国组 8 节点 fallback 固定顺序、Spotify 钉美国组、域名级广告拦截、防回弹开关、续签回环（3.5.3 生效）。订阅需在 Loon 里单独添加，USFixed 筛选器首次导入后手动勾选 8 个美国节点。后续在 Loon 配置页点更新即可。

> 本仓库只有规则与脚本，不含订阅、节点与任何密码。
