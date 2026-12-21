// Clash Mi 覆写脚本 v8（2026-12-21）
// v8：WhatsApp 固定走与老大相同的节点 🇺🇸|美国-进阶IEPL 02（进阶与 IEPL 之间无空格，
//     照设备导出配置原样），避免美国自动组换节点触发 WhatsApp 安全拦截。
// v7：修 App Store 登录无反应——补 cdn-apple.com 直连；苹果/支付域名强制国内 DNS 解析
//     并排除 fake-ip，避免海外解析后直连海外 IP 连不上。
// v6：新增秋风广告规则（AWAvenue，国内 App 开屏/广告 SDK），与小火箭配置对齐。
// v5：苹果全家直连（修 App Store 登录被美国节点拦截）+ 支付域名直连置顶
//     （抖音支付/支付宝/微信支付，照小火箭 laoda.conf v2），放在广告拦截前防误杀。
// 云端更新：https://raw.githubusercontent.com/k6kyzk6bgr-dotcom/shadowrocket-config/main/clashmi.js
function main(config) {
  config.mode = "rule";
  config["geodata-mode"] = true;
  config["geodata-loader"] = "memconservative";
  config["geo-auto-update"] = true;
  config["geo-update-interval"] = 168;
  config["geox-url"] = Object.assign({}, config["geox-url"], {
    geoip: "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geoip.dat",
    geosite: "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@release/geosite.dat"
  });
  config["proxy-groups"] = (config["proxy-groups"] || []).filter(g => g.name !== "美国自动" && g.name !== "WhatsApp固定");
  config["proxy-groups"].unshift({
    name: "WhatsApp固定",
    type: "select",
    "include-all": true,
    filter: "美国-进阶IEPL 02"
  });
  config["proxy-groups"].unshift({
    name: "美国自动",
    type: "url-test",
    "include-all": true,
    filter: "美国",
    "exclude-filter": "家宽|直连",
    url: "https://www.gstatic.com/generate_204",
    interval: 1800,
    tolerance: 300,
    lazy: true
  });
  config["rule-providers"] = config["rule-providers"] || {};
  config["rule-providers"]["reject"] = {
    type: "http",
    behavior: "domain",
    format: "text",
    url: "https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/reject.txt",
    path: "./ruleset/reject.txt",
    interval: 86400
  };
  config["rule-providers"]["awa_ads"] = {
    type: "http",
    behavior: "domain",
    format: "yaml",
    url: "https://raw.githubusercontent.com/TG-Twilight/AWAvenue-Ads-Rule/main/Filters/AWAvenue-Ads-Rule-Clash.yaml",
    path: "./ruleset/AWAvenue-Ads-Rule-Clash.yaml",
    interval: 86400
  };
  // v5 置顶直连：苹果（App Store 登录/下载/iCloud）+ 支付，绝不能走美国节点
  const pinnedDirect = ["apple.com","icloud.com","itunes.com","mzstatic.com","apple-dns.net","cdn-apple.com",
    "douyinpay.com","ulpay.com","douyin.com","douyinec.com","bytedance.com","zjcdn.com",
    "alipay.com","alipayobjects.com","tenpay.com","wechatpay.com","unionpay.com"];
  const direct = ["taobao.com","tmall.com","jd.com","pinduoduo.com","yangkeduo.com","meituan.com","dianping.com","xiaohongshu.com","qq.com","wechat.com","toutiao.com","icbc.com.cn","ctrip.com","amap.com","baidu.com","deepseek.com","doubao.com","bilibili.com","163.com","126.com"];
  const proxy = ["instagram.com","facebook.com","openai.com","chatgpt.com","anthropic.com","claude.ai","muse.ai","meta.ai","spotify.com","duolingo.com","youtube.com","google.com","github.com","x.com","twitter.com","telegram.org"];
  // v7 DNS：苹果/支付域名用国内 DNS 解析（阿里/腾讯 DoH），并排除 fake-ip
  config.dns = config.dns || {};
  config.dns["nameserver-policy"] = Object.assign({}, config.dns["nameserver-policy"]);
  const cnDns = ["https://dns.alidns.com/dns-query", "https://doh.pub/dns-query"];
  pinnedDirect.forEach(d => { config.dns["nameserver-policy"]["+." + d] = cnDns; });
  const fakeIpFilter = new Set(config.dns["fake-ip-filter"] || []);
  pinnedDirect.forEach(d => fakeIpFilter.add("+." + d));
  ["whatsapp.com","whatsapp.net","wa.me"].forEach(d => fakeIpFilter.add("+." + d));
  config.dns["fake-ip-filter"] = Array.from(fakeIpFilter);
  config.tun = Object.assign({}, config.tun, {
    enable: true,
    "auto-route": true,
    "loopback-address": ["10.7.0.1"]
  });
  config.rules = [
    "IP-CIDR,10.7.0.1/32,DIRECT,no-resolve",
    "GEOSITE,private,DIRECT",
    "GEOIP,private,DIRECT,no-resolve",
    ...pinnedDirect.map(d => "DOMAIN-SUFFIX," + d + ",DIRECT"),
    "DOMAIN-SUFFIX,whatsapp.com,WhatsApp固定",
    "DOMAIN-SUFFIX,whatsapp.net,WhatsApp固定",
    "DOMAIN-SUFFIX,wa.me,WhatsApp固定",
    "GEOSITE,category-ads-all,REJECT",
    "RULE-SET,reject,REJECT",
    "RULE-SET,awa_ads,REJECT",
    ...direct.map(d => "DOMAIN-SUFFIX," + d + ",DIRECT"),
    ...proxy.map(d => "DOMAIN-SUFFIX," + d + ",美国自动"),
    "GEOSITE,cn,DIRECT",
    "GEOSITE,geolocation-!cn,美国自动",
    "GEOIP,CN,DIRECT,no-resolve",
    "MATCH,美国自动"
  ];
  return config;
}
