// Clash Mi 覆写脚本 v9.3（2026-12-26）
// v9.3：修抖音仍卡——补 default-nameserver/direct-nameserver 国内IP兜底、关DNS IPv6、
//       sniffer嗅探TLS/QUIC（跳过APNs与loopback）、补漏字节域名（bytetos/volcengine/电商等）。
//       经反重力核对字段与副作用。
// v9.2：在 v9.1 基础上补全醒图/字节图像素材直连域名（xingtu/faceulv/ulike/ulikecam/ibytedtos/retouch），
//       其余国内外自动分流、WhatsApp 固定组、DNS 兜底与去广告规则保持不变。
// v9.1：基于 v9 最小修改，补全字节静态/监测域名（bytedapm/bytednsdoc/bytegecko）与 DNS nameserver 兜底。
// v9：修抖音卡——补全抖音视频/图片/API 域名直连，置顶直连自动带国内 DNS + 排除 fake-ip。
// v8（2026-12-21）：WhatsApp 固定走美国-进阶IEPL 02。
// v7：修 App Store 登录无反应 + 苹果/支付域名强制国内 DNS 解析并排除 fake-ip。
// v6：新增秋风广告规则（AWAvenue）。
// v5：苹果全家直连 + 支付域名直连置顶。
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

  // v5/v9.1/v9.2 置顶直连：抖音 + 醒图/字节图像素材 + 苹果 + 支付，绝不能走美国节点
  const douyinDirect = [
    "amemv.cn", "amemv.com", "amemv.net",
    "awemeughun.com", "awemeuglang.com", "awemeugsoul.com", "awemeugwave.com",
    "betastar.cn", "boxdouyin.com",
    "bytedapm.com", "bytednsdoc.com", "bytegecko.com", "byteimg.com", "ibytedtos.com",
    "cookicut.com",
    "douyinact.com", "douyinact.net", "douyincdn.com", "douyinfe.com",
    "douyinliving.com", "douyinmusicpromotion.com", "douyinpic.com",
    "douyinstatic.com", "douyinvod.com", "duoshan.com",
    "faceulv.com", "ulike.com", "ulikecam.com", "xingtu.com", "xingtu.cn", "retouch.com",
    "huoshan.com", "huoshancdn.com", "huoshangroup.com", "huoshanimg.com",
    "huoshanlive.com", "huoshanparty.com", "huoshanstatic.com", "huoshante8.com",
    "huoshanvideo.cn", "huoshanvideo.net", "huoshanvod.com",
    "huoshanxiaoshipin.cn", "huoshanxiaoshipin.net",
    "huoshanzhibo.cn", "huoshanzhibo.com", "huoshanzhibo.net",
    "hypercachenode.com",
    "idouyinliving.com", "idouyinpic.com", "idouyinstatic.com", "idouyinvod.com",
    "iesdouyin.com", "iesdouyin.net", "ieshuodong.cn", "ieshuodong.net",
    "ihuoshanimg.com", "ihuoshanlive.com", "ihuoshanstatic.com", "ihuoshanvod.com",
    "ixigua.com", "ixiguavideo.com",
    "kolbuyer.cn", "lifexue.com", "nextvid.net", "open-douyin.com",
    "pstatp.com",
    "qishui.cn", "qishui.com", "qishui.com.cn", "qishuimusic.cn", "qishuimusic.com.cn",
    "snssdk.com", "supercachenet.com", "supercachenode.com", "ultracachenode.com",
    "woaihuoshan.com", "zijieapi.com",
    "bytetos.com", "bytegoofy.com", "bytescm.com", "byteeffecttos.com",
    "bytecdn.cn", "bytedance.net", "bytedns.net", "bdurl.net", "zijieurl.com",
    "volcengine.com", "volccdn.com", "volces.com",
    "jinritemai.com", "ecombdapi.com", "ecombdimg.com",
    "ctobsnssdk.com", "tobsnssdk.com", "toutiaopic.com", "toutiaostatic.com", "toutiaovod.com"
  ];
  const pinnedDirect = [
    ...douyinDirect,
    "apple.com", "icloud.com", "itunes.com", "mzstatic.com", "apple-dns.net", "cdn-apple.com",
    "douyinpay.com", "ulpay.com", "douyin.com", "douyinec.com", "bytedance.com", "zjcdn.com",
    "alipay.com", "alipayobjects.com", "tenpay.com", "wechatpay.com", "unionpay.com"
  ];
  const direct = [
    "taobao.com", "tmall.com", "jd.com", "pinduoduo.com", "yangkeduo.com",
    "meituan.com", "dianping.com", "xiaohongshu.com", "qq.com", "wechat.com",
    "toutiao.com", "icbc.com.cn", "ctrip.com", "amap.com", "baidu.com",
    "deepseek.com", "doubao.com", "bilibili.com", "163.com", "126.com"
  ];
  const proxy = [
    "instagram.com", "facebook.com", "openai.com", "chatgpt.com",
    "anthropic.com", "claude.ai", "muse.ai", "meta.ai",
    "spotify.com", "duolingo.com", "youtube.com", "google.com",
    "github.com", "x.com", "twitter.com", "telegram.org"
  ];

  // v7/v9.1 DNS：置顶直连域名强制国内 DoH 解析并排除 fake-ip；补齐基础 nameserver 兜底
  const cnDns = ["https://dns.alidns.com/dns-query", "https://doh.pub/dns-query"];
  config.dns = config.dns || {};
  if (!config.dns.nameserver || config.dns.nameserver.length === 0) {
    config.dns.nameserver = cnDns;
  }
  if (!config.dns["proxy-server-nameserver"] || config.dns["proxy-server-nameserver"].length === 0) {
    config.dns["proxy-server-nameserver"] = cnDns;
  }
  config.dns["nameserver-policy"] = Object.assign({}, config.dns["nameserver-policy"]);
  pinnedDirect.forEach(d => { config.dns["nameserver-policy"]["+." + d] = cnDns; });

  // v9.3 DNS：补 default-nameserver + direct-nameserver 兜底 + 关 AAAA
  const cnDnsIp = ["223.5.5.5", "119.29.29.29"];
  if (!config.dns["default-nameserver"] || config.dns["default-nameserver"].length === 0) {
    config.dns["default-nameserver"] = cnDnsIp;
  }
  config.dns["direct-nameserver"] = cnDnsIp;
  config.dns["direct-nameserver-follow-policy"] = true;
  config.dns.ipv6 = false;

  // v9.3 Sniffer：纯 IP 与 TLS/QUIC 嗅探，跳过 APNs 与 BariStore loopback
  config.sniffer = Object.assign({}, config.sniffer, {
    enable: true,
    "force-dns-mapping": true,
    "parse-pure-ip": true,
    "override-destination": true,
    sniff: {
      TLS: { ports: [443, 8443] },
      QUIC: { ports: [443, 8443] }
    },
    "skip-domain": ["+.push.apple.com", "Mijia Cloud", "dlg.io.mi.com"],
    "skip-dst-address": ["10.7.0.1/32"]
  });

  const fakeIpFilter = new Set(config.dns["fake-ip-filter"] || []);
  pinnedDirect.forEach(d => fakeIpFilter.add("+." + d));
  ["whatsapp.com", "whatsapp.net", "wa.me"].forEach(d => fakeIpFilter.add("+." + d));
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
