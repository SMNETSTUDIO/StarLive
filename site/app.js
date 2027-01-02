(function () {
  "use strict";

  const CONTACT_EMAIL = "smnetstudio@duck.com";

  const I18N = {
    zh: {
      pageTitle: "StarLive 星播 — 可自部署的直播互动平台",
      ecoTag: "Apache-2.0 · 自托管",
      brandSub: "星播",
      navFeatures: "核心能力",
      navArch: "架构与推流",
      navEconomy: "星币与配置",
      navDeploy: "快速部署",
      navDocs: "文档",
      navContact: "社区与合作",
      heroEyebrow: "StarLive 星播 · Apache-2.0 · Open Source",
      heroTitleMain: "可自部署的直播互动平台。",
      heroTitleSub: "双擎推流，实时同频。",
      heroLead:
        "从 Serverless 轮询重构为独立 NestJS 后端与 Socket.IO 长连接。推流支持自托管 MediaMTX 或云端 Mux 后台一键切换，内置星币（StarCoin）经济系统、多网关支付、内容治理与一体化管理后台。",
      heroCtaDeploy: "快速部署",
      heroCtaGithub: "查看源码",
      heroArchLink: "架构文档",
      heroTgLink: "Telegram 群组",
      simTabGift: "弹幕与礼物",
      simTabActivity: "红包与抽奖",
      simTabModeration: "治理与房管",
      simBtnDanmaku: "发弹幕",
      simBtnGift: "送星光 +66 SC",
      simBtnReplay: "重播",
      pillar1Title: "双推流 Provider",
      pillar1Desc: "自托管 MediaMTX 与云端 Mux 后台一键切换，存量房间互不影响",
      pillar2Title: "Socket.IO 实时长连接",
      pillar2Desc: "全房低延迟广播弹幕、礼物、红包、抽奖、在线人数与禁言事件",
      pillar3Title: "星币经济闭环",
      pillar3Desc: "多支付网关充值、手续费与资金冻结提现、幂等入账与完整流水",
      pillar4Title: "单端口一体化部署",
      pillar4Desc: "3000 端口同源托管网页、/api、/socket.io 与 /hls，首访向导初始化",
      featKicker: "Capabilities",
      featTitleMain: "直播推流、互动与治理。",
      featTitleSub: "一站打通。",
      featLead: "告别无状态函数与 HTTP 轮询，采用独立 NestJS 服务与 pnpm monorepo，兼顾低延迟体验与可运维性。",
      f1Title: "自托管与云端双推流引擎",
      f1Desc:
        "默认使用 MediaMTX（RTMP 推流 + HLS fMP4 / 可选 WebRTC）；后台可一键切换 Mux 云端 Provider（RTMPS + 自动录制 VOD），鉴权钩子兼容 SRS。",
      f2Title: "全房实时互动玩法",
      f2Desc:
        "Socket.IO 驱动弹幕（含独立弹幕弹窗页）、礼物全房特效、随机/均分红包、倒计时抽奖及登录/游客双轨在线心跳统计。",
      f3Title: "星币经济与多支付网关",
      f3Desc:
        "内建 PaymentProvider 抽象适配器，兼容易支付、支付宝、微信 APIv3、Stripe 与沙箱联调；支持提现手续费、资金冻结与全链路账务流水。",
      f4Title: "内容治理与 WS 安全边界",
      f4Desc:
        "房管任命与禁言实时反馈、敏感词即时生效、举报与审计日志；登录/注册/下单速率限制，私密房间密码在 WebSocket 握手层校验。",
      f5Title: "独立 FFmpeg 录播 Worker",
      f5Desc:
        "录播与转码拆分为独立 Worker 容器，消费 Redis 任务队列，默认关闭按需开启；支持免登录、限时或永久分享回放链接。",
      f6Title: "管理后台与社交主页",
      f6Desc:
        "提供 14 天趋势概览、用户/房间/提现/订单管理（支持 CSV 导出）、RBAC 权限与审计；内置关注主播与公开主页 /user/:id。",
      archKicker: "Architecture & Ingest",
      archTitleMain: "双模式推流。",
      archTitleSub: "单端口一体化服务。",
      archLead: "通过 StreamProvider 抽象解耦媒体层与业务层，存量房间沿用原 Provider，新房间按后台开关即时切换。",
      archSelfBtn: "自托管 · MediaMTX",
      archCloudBtn: "云端 · Mux",
      archSelfNote:
        "自托管模式下，OBS 通过 RTMP 推流至 MediaMTX (:1935)，后端经 /api/stream/hook 校验 streamKey；浏览器从 :3000 同源拉取网页、/api、/socket.io 与 /hls。",
      archCloudNote:
        "云端模式下，后台一键切换 Mux（零 SDK 直连 REST），OBS 使用 RTMPS 推流，Mux 自动生成 HLS 与 VOD 回放；此前创建的 MediaMTX 房间仍沿用原链路。",
      thComponent: "组件",
      thReq: "要求",
      thRole: "职责与端口",
      thStack: "技术选型",
      reqRequired: "必需",
      reqOptional: "可选",
      srvRole: "一体化对外服务（:3000）：静态托管前端 SPA、REST /api、Socket.IO 网关与 /hls 反向代理",
      srvStack: "Node 20 · NestJS 10 · Socket.IO 4 · jose JWT · bcrypt",
      redisRole: "核心持久化与并发协调（:6379）：用户/账本/房间/弹幕 ZSET、心跳计数、分布式锁与任务队列",
      redisStack: "ioredis · 自托管 redis:7-alpine（AOF）或 Upstash rediss://",
      mediaRole: "媒体接入与分发（MediaMTX :1935 RTMP / :8889 WebRTC），或 Mux 零 SDK 直连 REST 云端流",
      mediaStack: "bluenviron/mediamtx · SRS 兼容鉴权钩子 · Mux API",
      wrkRole: "独立录播与转码进程：消费 queue:recording / queue:transcode，落盘至 recordings-data 卷",
      wrkStack: "FFmpeg · Compose --profile recording 默认关闭",
      ecoKicker: "Economy & Operations",
      ecoTitleMain: "完整的星币经济。",
      ecoTitleSub: "零重启后台配置。",
      ecoLead: "既为生产账务守住幂等与冻结边界，又把环境变量压缩到只剩两个必填项。",
      payKicker: "StarCoin (SC) · PaymentProvider",
      payTitle: "多支付网关与账务安全",
      payDesc: "统一抽象下单、回调验签、查单与退款接口，各网关密钥独立保存并掩码回显，支持单独启停与默认路由。",
      payItem1:
        "<strong>幂等入账与分布式锁：</strong>所有回调统一进入 <code>/api/payment/callback/:provider</code>，验签后配合 <code>lock:*</code> 防止重复入账。",
      payItem2:
        "<strong>提现冻结与手续费核算：</strong>发起提现时同步计提 <code>fee</code> 并冻结 <code>frozen_coins</code>，审核通过或驳回均有状态机闭环。",
      payItem3:
        "<strong>7 类完整流水追踪：</strong>涵盖 <code>recharge</code>、<code>gift_send</code> / <code>receive</code>、<code>redpacket</code>、<code>withdrawal</code> 与管理员调账。",
      cfgKicker: ".env vs /admin/settings",
      cfgTitle: "只需两个必填环境变量",
      cfgDesc: "除启动必需的基础设施外，业务配置全部保存在 Redis 中、在管理后台即时生效，并优先于同名环境变量兜底值。",
      cfgItem1:
        "<strong>首访向导初始化：</strong>无需手写超管环境变量，首次打开网页自动进入 <code>Setup</code> 向导创建超级管理员。",
      cfgItem2:
        "<strong>后台热更新业务项：</strong>站点对外地址、OAuth 第三方登录、支付网关密钥、经济参数、系统公告与 StreamProvider 开关均即时生效。",
      cfgItem3:
        "<strong>CI / IaC 兜底友好：</strong>同名环境变量（如 <code>EPAY_*</code>、<code>STRIPE_*</code>）仍作为后台未配置时的兜底读取，凭据不入库。",
      deployKicker: "Quick Deploy",
      deployTitleMain: "几分钟内拉起直播平台。",
      deployTitleSub: "开箱即播。",
      deployLead: "提供一体化 Docker Compose、可选 FFmpeg 录播 Profile、GHCR 预构建镜像及本地 pnpm 热更新模式。",
      deployTabCompose: "Docker Compose",
      deployTabRecording: "FFmpeg 录播 Worker",
      deployTabGhcr: "GHCR 预构建镜像",
      deployTabLocal: "本地开发 pnpm",
      copyLabel: "复制",
      copiedLabel: "已复制",
      deployCalloutCompose:
        '编排文件位于 <code>infra/docker-compose.yml</code>，请在仓库根目录执行 <code>-f infra/docker-compose.yml</code>（或先进入 <code>infra/</code>）。首次访问 <code>http://&lt;host&gt;:3000</code> 即可进入管理员初始化向导。',
      deployCalloutRecording:
        '录播与转码默认关闭，启动 Worker 后请在 <code>/admin/settings</code> 开启 <code>recordingEnabled</code>；视频文件持久化在 <code>recordings-data</code> 卷。',
      deployCalloutGhcr:
        '单容器模式适合已自备 Redis（或 Upstash <code>rediss://</code>）与推流节点（或 Mux 云端模式）的场景。',
      deployCalloutLocal:
        '开发模式中前端 <code>:5173</code> 会自动代理 <code>/api</code> 至后端 <code>:3000</code>，运行 <code>pnpm build &amp;&amp; pnpm test</code> 可完成类型检查与单元测试。',
      docsKicker: "Pages & Documentation",
      docsTitleMain: "内置路由与仓库文档。",
      docsTitleSub: "清晰可查。",
      docsLead: "前端采用 React 18 + Vite + React Router 懒加载构建，全部架构、编排与配置说明随仓库同步维护。",
      rtHome: "首页与我的房间",
      rtList: "直播广场",
      rtRoom: "直播间互动",
      rtPopout: "独立弹幕窗",
      rtDash: "主播工作台",
      rtRecharge: "星币充值",
      rtWithdraw: "收益提现",
      rtUser: "公开主页",
      rtAdmin: "管理后台",
      doc1: "系统架构基线、Redis Key 约定、WebSocket 协议与支付网关抽象",
      doc2: "双语项目概览、功能矩阵、快速启动与测试说明",
      doc3: "redis、mediamtx、server 与 recording profile 完整编排文件",
      doc4: "MediaMTX 推流、HLS 与鉴权钩子默认配置",
      doc5: "必填环境变量与全部可选兜底环境变量注释模板",
      doc6: "前后端共享 Socket.IO 事件名与载荷 TypeScript 契约",
      contactKicker: "Community & Contact",
      contactTitleMain: "加入社区交流。",
      contactTitleSub: "或联系商务合作。",
      contactLead: "欢迎提交 Issue、分享自托管经验，或探讨定制部署、赞助与生态合作。",
      commTitle: "开源社区与资源",
      commDesc: "追踪仓库动态、拉取 GHCR 镜像，或在交流群里和其他开发者实时互动。",
      commRepo: "GitHub 仓库",
      commGhcr: "GHCR 容器镜像",
      commTg: "Telegram 交流群",
      commLinuxdo: "LINUX DO 社区",
      bizTitle: "赞助、广告与商务合作",
      bizDesc: "StarLive 采用 Apache-2.0 协议并允许商用。如需项目赞助、广告合作或商业生态交流，欢迎来信。",
      bizEmailLabel: "赞助与商务合作邮箱",
      bizMailtoBtn: "发送邮件",
      bizCopyBtn: "复制邮箱",
      bizCopiedBtn: "已复制邮箱",
      bizNote: "同时欢迎浏览 SMNET Studio 旗下其他开源项目，如 WeChat-AI 微信角色扮演对话平台。",
      licenseTitle: "开源许可与合规提示：",
      licenseBody:
        "本项目基于 Apache License 2.0 开源，允许自由使用、修改、分发及用于商业产品，需保留原版权与许可声明。若面向公众提供直播与虚拟货币充值/提现服务，请自行确保遵守当地互联网视听、内容审核与支付结算合规要求，并切勿将密钥提交至代码仓库。",
      footerBrandName: "StarLive 星播",
      footerSub: "© 2027 SMNET Studio · 可自部署的直播互动平台 · Apache-2.0",
      footerStudio: "SMNET Studio 主页",
    },
    en: {
      pageTitle: "StarLive — Self-Hosted Live-Streaming & Interaction Platform",
      ecoTag: "Apache-2.0 · Self-Hosted",
      brandSub: "Live",
      navFeatures: "Features",
      navArch: "Architecture",
      navEconomy: "Economy",
      navDeploy: "Deploy",
      navDocs: "Docs",
      navContact: "Community",
      heroEyebrow: "StarLive · Apache-2.0 · Open Source",
      heroTitleMain: "Self-hosted live streaming.",
      heroTitleSub: "Dual ingest. Real-time engagement.",
      heroLead:
        "Rebuilt from serverless polling into a standalone NestJS backend with persistent Socket.IO connections. Switch effortlessly between self-hosted MediaMTX and cloud Mux ingest, complete with a StarCoin economy, multi-gateway payments, moderation, and an admin console.",
      heroCtaDeploy: "Quick Deploy",
      heroCtaGithub: "View Source",
      heroArchLink: "Architecture Doc",
      heroTgLink: "Telegram Group",
      simTabGift: "Danmaku & Gifts",
      simTabActivity: "Red Packets",
      simTabModeration: "Moderation",
      simBtnDanmaku: "Send Danmaku",
      simBtnGift: "Send Gift +66 SC",
      simBtnReplay: "Replay",
      pillar1Title: "Dual Stream Providers",
      pillar1Desc: "Switch between MediaMTX and cloud Mux in admin; existing rooms stay intact",
      pillar2Title: "Socket.IO Real-Time",
      pillar2Desc: "Low-latency room broadcasts for danmaku, gifts, red packets, lottery, and presence",
      pillar3Title: "StarCoin Economy",
      pillar3Desc: "Multi-gateway top-ups, withdrawal freezing and fees, idempotent callbacks, full ledger",
      pillar4Title: "Single-Port Deploy",
      pillar4Desc: "Port 3000 serves web, /api, /socket.io, and /hls same-origin with a setup wizard",
      featKicker: "Capabilities",
      featTitleMain: "Streaming, chat & governance.",
      featTitleSub: "In one cohesive stack.",
      featLead: "Ditch stateless functions and HTTP polling for a dedicated NestJS service inside a clean pnpm monorepo.",
      f1Title: "Self-Hosted & Cloud Ingest",
      f1Desc:
        "Defaults to MediaMTX (RTMP ingest + HLS fMP4 / optional WebRTC). Toggle Mux cloud provider in admin (RTMPS + auto VOD). Auth hooks are SRS-compatible.",
      f2Title: "Real-Time Room Interactions",
      f2Desc:
        "Socket.IO powers danmaku (including a popout window), full-room gift effects, random/equal red packets, countdown lotteries, and user/guest presence heartbeats.",
      f3Title: "StarCoin & Multi-Gateway Pay",
      f3Desc:
        "PaymentProvider adapter interface supporting EPay, Alipay, WeChat APIv3, Stripe, and sandbox mock — with withdrawal fees, fund freezing, and audit ledger.",
      f4Title: "Governance & WS Security",
      f4Desc:
        "Moderator actions, live mute feedback, instant sensitive-word filtering, reports, and audit logs. Rate limits protect auth/orders; private rooms check passwords at WS layer.",
      f5Title: "Optional FFmpeg Worker",
      f5Desc:
        "Standalone recording and transcode worker consuming Redis queues, disabled by default. Supports public, expiring, or permanent replay share links.",
      f6Title: "Admin Console & Profiles",
      f6Desc:
        "14-day overview trends, user/room/withdrawal/order tables with CSV export, RBAC, and audit views — plus followable streamers and public /user/:id profiles.",
      archKicker: "Architecture & Ingest",
      archTitleMain: "Two ingest backends.",
      archTitleSub: "One unified control plane.",
      archLead: "The StreamProvider abstraction decouples media transport from business logic so existing rooms keep their provider when switching.",
      archSelfBtn: "Self-Hosted · MediaMTX",
      archCloudBtn: "Cloud · Mux",
      archSelfNote:
        "In self-hosted mode, OBS pushes RTMP to MediaMTX (:1935) validated by /api/stream/hook; browsers load the SPA, /api, /socket.io, and /hls from port 3000.",
      archCloudNote:
        "In cloud mode, switch to Mux in admin (zero-SDK REST API). OBS pushes RTMPS and Mux serves HLS plus auto-recorded VOD while older MediaMTX rooms continue undisturbed.",
      thComponent: "Component",
      thReq: "Requirement",
      thRole: "Responsibility & Ports",
      thStack: "Stack",
      reqRequired: "Required",
      reqOptional: "Optional",
      srvRole: "Unified service (:3000): serves React SPA, REST /api, Socket.IO gateway, and /hls proxy",
      srvStack: "Node 20 · NestJS 10 · Socket.IO 4 · jose JWT · bcrypt",
      redisRole: "Primary store & coordinator (:6379): users/ledgers/rooms/danmaku ZSETs, heartbeats, locks, queues",
      redisStack: "ioredis · self-hosted redis:7-alpine (AOF) or Upstash rediss://",
      mediaRole: "Media ingest & delivery (MediaMTX :1935 RTMP / :8889 WebRTC) or zero-SDK Mux REST",
      mediaStack: "bluenviron/mediamtx · SRS-compatible auth hook · Mux API",
      wrkRole: "Standalone recording/transcode worker consuming queue:recording / queue:transcode",
      wrkStack: "FFmpeg · Compose --profile recording (off by default)",
      ecoKicker: "Economy & Operations",
      ecoTitleMain: "Built-in StarCoin economy.",
      ecoTitleSub: "Zero-restart config.",
      ecoLead: "Strict idempotency and fund-freezing boundaries paired with a minimal two-variable bootstrap .env.",
      payKicker: "StarCoin (SC) · PaymentProvider",
      payTitle: "Multi-gateway payments & ledger safety",
      payDesc: "Unified interface for create, callback verification, query, and refund. Gateway secrets stay masked and independently toggleable.",
      payItem1:
        "<strong>Idempotent callbacks & locks:</strong> All callbacks hit <code>/api/payment/callback/:provider</code> and acquire <code>lock:*</code> after signature checks.",
      payItem2:
        "<strong>Withdrawal freeze & fees:</strong> Requests calculate <code>fee</code> and lock <code>frozen_coins</code> until approved or rejected by admins.",
      payItem3:
        "<strong>7 transaction types:</strong> Full audit trail across <code>recharge</code>, <code>gift_send</code> / <code>receive</code>, <code>redpacket</code>, <code>withdrawal</code>, and adjustments.",
      cfgKicker: ".env vs /admin/settings",
      cfgTitle: "Only two required env variables",
      cfgDesc: "Beyond bootstrap infrastructure, all business settings live in Redis, apply instantly in the admin panel, and override env fallbacks.",
      cfgItem1:
        "<strong>First-visit setup wizard:</strong> No hardcoded admin credentials needed — visiting the app launches the <code>Setup</code> wizard.",
      cfgItem2:
        "<strong>Instant hot settings:</strong> Public URL, OAuth login, payment keys, economy parameters, announcements, and StreamProvider apply immediately.",
      cfgItem3:
        "<strong>CI / IaC friendly fallbacks:</strong> Matching env vars (e.g. <code>EPAY_*</code>, <code>STRIPE_*</code>) remain supported as defaults when unset in admin.",
      deployKicker: "Quick Deploy",
      deployTitleMain: "Launch in minutes.",
      deployTitleSub: "Go live right away.",
      deployLead: "Ships with Docker Compose, an optional FFmpeg recording profile, prebuilt GHCR images, and local pnpm HMR.",
      deployTabCompose: "Docker Compose",
      deployTabRecording: "FFmpeg Worker",
      deployTabGhcr: "GHCR Image",
      deployTabLocal: "Local Dev (pnpm)",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      deployCalloutCompose:
        'The Compose file lives at <code>infra/docker-compose.yml</code>; pass <code>-f infra/docker-compose.yml</code> from the repository root. Visit <code>http://&lt;host&gt;:3000</code> to launch the setup wizard.',
      deployCalloutRecording:
        'Recording stays off by default. After starting the worker profile, enable <code>recordingEnabled</code> under <code>/admin/settings</code>. Files persist in <code>recordings-data</code>.',
      deployCalloutGhcr:
        'Single-container runs fit setups with an external Redis (or Upstash <code>rediss://</code>) and an existing MediaMTX node or Mux cloud ingest.',
      deployCalloutLocal:
        'Vite dev server (<code>:5173</code>) proxies <code>/api</code> to NestJS (<code>:3000</code>). Run <code>pnpm build &amp;&amp; pnpm test</code> for type checks and Vitest suites.',
      docsKicker: "Pages & Documentation",
      docsTitleMain: "SPA routes & repo docs.",
      docsTitleSub: "Always in sync.",
      docsLead: "Built with lazy-loaded React 18 + Vite + React Router; architecture and compose configs are maintained alongside code.",
      rtHome: "Home & My Room",
      rtList: "Live Square",
      rtRoom: "Live Room",
      rtPopout: "Danmaku Popout",
      rtDash: "Streamer Studio",
      rtRecharge: "Top-Up",
      rtWithdraw: "Withdrawal",
      rtUser: "Public Profile",
      rtAdmin: "Admin Panel",
      doc1: "Architecture baseline, Redis key schema, WebSocket events, and payment adapter design",
      doc2: "Bilingual project overview, feature matrix, quick start, and testing guide",
      doc3: "Full Compose stack covering redis, mediamtx, server, and recording profile",
      doc4: "Default MediaMTX ingest, HLS, and auth-hook configuration",
      doc5: "Required environment variables and optional fallback comments",
      doc6: "Shared Socket.IO event names and TypeScript payload contracts",
      contactKicker: "Community & Contact",
      contactTitleMain: "Join the community.",
      contactTitleSub: "Or get in touch.",
      contactLead: "Open issues, share self-hosting tips, or reach out for sponsorships, advertising, and ecosystem partnerships.",
      commTitle: "Community & Resources",
      commDesc: "Follow updates, pull GHCR images, or chat with other StarLive operators.",
      commRepo: "GitHub Repository",
      commGhcr: "GHCR Container Image",
      commTg: "Telegram Group",
      commLinuxdo: "LINUX DO Community",
      bizTitle: "Sponsorship & Business Inquiries",
      bizDesc: "StarLive is Apache-2.0 licensed and commercial-use friendly. Reach out by email for sponsorships, ads, or collaborations.",
      bizEmailLabel: "Business & Sponsorship Email",
      bizMailtoBtn: "Send Email",
      bizCopyBtn: "Copy Email",
      bizCopiedBtn: "Email Copied",
      bizNote: "Explore more open-source projects from SMNET Studio, including WeChat-AI.",
      licenseTitle: "License & Compliance Notice:",
      licenseBody:
        "Licensed under Apache License 2.0 — free for personal and commercial use, modification, and distribution with attribution. When operating public streaming or virtual-currency top-ups/withdrawals, ensure compliance with local broadcasting, moderation, and payment regulations, and never commit secrets.",
      footerBrandName: "StarLive",
      footerSub: "© 2027 SMNET Studio · Self-hosted live-streaming & interaction platform · Apache-2.0",
      footerStudio: "SMNET Studio Home",
    },
  };

  const SIM_SCENARIOS = {
    gift: {
      zh: {
        streamTag: "HLS fMP4 · MediaMTX",
        roomTitle: "星播演播厅 · 深夜电台",
        roomSub: "room:1024 · RTMP → HLS",
        wsTag: "ws: room:1024",
        viewers: 1284,
        coins: 12480,
        steps: [
          { pill: "danmaku", cls: "is-danmaku", user: "阿杰", text: "画面很清晰，延迟比旧版轮询低太多了！", fly: true },
          { pill: "danmaku", cls: "is-danmaku", user: "Momo", text: "自托管 MediaMTX 跑起来真稳", fly: true, flyCls: "is-accent" },
          { pill: "gift", cls: "is-gift", user: "小屿", text: "送出 星光流星 ×1（+120 SC）", coinsAdd: 120, toastBadge: "GIFT", toastText: "小屿 送出 星光流星 ×1 (+120 SC)", fly: true, flyCls: "is-gold" },
          { pill: "danmaku", cls: "is-danmaku", user: "Leo", text: "老板大气！Socket.IO 特效瞬间全房同步", fly: true },
        ],
      },
      en: {
        streamTag: "HLS fMP4 · MediaMTX",
        roomTitle: "StarLive Studio · Late Night",
        roomSub: "room:1024 · RTMP → HLS",
        wsTag: "ws: room:1024",
        viewers: 1284,
        coins: 12480,
        steps: [
          { pill: "danmaku", cls: "is-danmaku", user: "Alex", text: "Super crisp stream — way faster than polling!", fly: true },
          { pill: "danmaku", cls: "is-danmaku", user: "Momo", text: "Self-hosted MediaMTX holds steady at 60fps", fly: true, flyCls: "is-accent" },
          { pill: "gift", cls: "is-gift", user: "Yuri", text: "Sent Starlight Meteor ×1 (+120 SC)", coinsAdd: 120, toastBadge: "GIFT", toastText: "Yuri sent Starlight Meteor ×1 (+120 SC)", fly: true, flyCls: "is-gold" },
          { pill: "danmaku", cls: "is-danmaku", user: "Leo", text: "Instant Socket.IO broadcast across the room", fly: true },
        ],
      },
    },
    activity: {
      zh: {
        streamTag: "Mux Cloud · Auto VOD",
        roomTitle: "周末开源茶话会 · 抽奖专场",
        roomSub: "room:2048 · RTMPS → Mux HLS",
        wsTag: "ws: room:2048",
        viewers: 2360,
        coins: 36820,
        steps: [
          { pill: "redpacket.created", cls: "is-redpacket", user: "主播", text: "发起拼手气红包：500 SC / 10 份（random）", toastBadge: "RED PACKET", toastText: "拼手气红包 500 SC · 10 份已就绪", toastCls: "is-redpacket", fly: true, flyCls: "is-gold" },
          { pill: "redpacket.claimed", cls: "is-redpacket", user: "林夕", text: "抢到 88 SC（分布式锁防超领）", fly: true },
          { pill: "lottery.started", cls: "is-lottery", user: "系统", text: "福袋抽奖已开启：抽取 3 位观众，倒计时 60s", fly: true, flyCls: "is-accent" },
          { pill: "lottery.drawn", cls: "is-lottery", user: "系统", text: "开奖完成：恭喜 @林夕 @Kira @阿杰", toastBadge: "LOTTERY", toastText: "抽奖开奖：3 位幸运观众已公布", toastCls: "is-guard" },
        ],
      },
      en: {
        streamTag: "Mux Cloud · Auto VOD",
        roomTitle: "Weekend OSS Hangout · Giveaway",
        roomSub: "room:2048 · RTMPS → Mux HLS",
        wsTag: "ws: room:2048",
        viewers: 2360,
        coins: 36820,
        steps: [
          { pill: "redpacket.created", cls: "is-redpacket", user: "Host", text: "Dropped a random red packet: 500 SC / 10 claims", toastBadge: "RED PACKET", toastText: "500 SC random red packet is live", toastCls: "is-redpacket", fly: true, flyCls: "is-gold" },
          { pill: "redpacket.claimed", cls: "is-redpacket", user: "Lin", text: "Claimed 88 SC (atomic Redis lock)", fly: true },
          { pill: "lottery.started", cls: "is-lottery", user: "System", text: "Lottery started: 3 winners, 60s countdown", fly: true, flyCls: "is-accent" },
          { pill: "lottery.drawn", cls: "is-lottery", user: "System", text: "Drawn! Winners: @Lin @Kira @Alex", toastBadge: "LOTTERY", toastText: "Lottery drawn: 3 winners announced", toastCls: "is-guard" },
        ],
      },
    },
    moderation: {
      zh: {
        streamTag: "WS Guard · Private Room",
        roomTitle: "内部技术分享 · 密码房",
        roomSub: "room:4096 · Auth & Rate Limit",
        wsTag: "ws: room:4096",
        viewers: 148,
        coins: 1920,
        steps: [
          { pill: "join_room", cls: "is-guard", user: "WS 网关", text: "已校验私密房间密码与 JWT 会话，允许加入", fly: true, flyCls: "is-accent" },
          { pill: "danmaku", cls: "is-danmaku", user: "小陈", text: "敏感词过滤是后台改完立刻生效吗？", fly: true },
          { pill: "mute", cls: "is-redpacket", user: "房管", text: "已对刷屏账号执行禁言 10 分钟并写入审计日志", toastBadge: "GUARD", toastText: "房管已触发禁言事件 · 实时下发客户端", toastCls: "is-guard" },
          { pill: "presence", cls: "is-lottery", user: "Redis", text: "心跳双轨统计：登录 132 / 游客 16", fly: true },
        ],
      },
      en: {
        streamTag: "WS Guard · Private Room",
        roomTitle: "Private Tech Talk · Password Gate",
        roomSub: "room:4096 · Auth & Rate Limit",
        wsTag: "ws: room:4096",
        viewers: 148,
        coins: 1920,
        steps: [
          { pill: "join_room", cls: "is-guard", user: "WS Gate", text: "Verified private room password & JWT handshake", fly: true, flyCls: "is-accent" },
          { pill: "danmaku", cls: "is-danmaku", user: "Chen", text: "Do sensitive-word edits apply without restarts?", fly: true },
          { pill: "mute", cls: "is-redpacket", user: "Mod", text: "Muted spammer for 10m and recorded audit log", toastBadge: "GUARD", toastText: "Live mute event pushed to client", toastCls: "is-guard" },
          { pill: "presence", cls: "is-lottery", user: "Redis", text: "Heartbeat split: 132 users / 16 guests", fly: true },
        ],
      },
    },
  };

  const ARCH_TOPOLOGIES = {
    selfhosted: {
      zh: [
        [
          { tag: "INGEST", title: "OBS Studio", sub: "RTMP :1935/{streamKey}", cls: "" },
          { tag: "MEDIA", title: "MediaMTX", sub: "HLS fMP4 · 可选 WebRTC :8889", cls: "is-live" },
          { tag: "OPTIONAL", title: "FFmpeg Worker", sub: "转码 / 录播落盘 recordings-data", cls: "is-gold" },
        ],
        [
          { tag: "CLIENT", title: "浏览器 / hls.js", sub: "React 18 · 弹幕 / 礼物 / 抽奖", cls: "" },
          { tag: "PORT :3000", title: "StarLive Server", sub: "SPA + /api + /socket.io + /hls", cls: "is-primary" },
          { tag: "STORE", title: "Redis 7 (AOF)", sub: "账本 / ZSET 弹幕 / 锁 / 队列", cls: "" },
        ],
      ],
      en: [
        [
          { tag: "INGEST", title: "OBS Studio", sub: "RTMP :1935/{streamKey}", cls: "" },
          { tag: "MEDIA", title: "MediaMTX", sub: "HLS fMP4 · Optional WebRTC :8889", cls: "is-live" },
          { tag: "OPTIONAL", title: "FFmpeg Worker", sub: "Transcode / persist recordings-data", cls: "is-gold" },
        ],
        [
          { tag: "CLIENT", title: "Browser / hls.js", sub: "React 18 · Danmaku / Gifts / Lottery", cls: "" },
          { tag: "PORT :3000", title: "StarLive Server", sub: "SPA + /api + /socket.io + /hls", cls: "is-primary" },
          { tag: "STORE", title: "Redis 7 (AOF)", sub: "Ledger / ZSETs / Locks / Queues", cls: "" },
        ],
      ],
    },
    cloud: {
      zh: [
        [
          { tag: "INGEST", title: "OBS Studio", sub: "RTMPS 加密推流", cls: "" },
          { tag: "CLOUD", title: "Mux Video API", sub: "零 SDK 直连 REST · 自动 HLS", cls: "is-primary" },
          { tag: "VOD", title: "自动录制回放", sub: "Mux Assets · 录播页直播", cls: "is-gold" },
        ],
        [
          { tag: "CLIENT", title: "浏览器 / hls.js", sub: "直连 Mux HLS + Socket.IO 互动", cls: "" },
          { tag: "PORT :3000", title: "StarLive Server", sub: "NestJS 控制面 + Webhook + 账务", cls: "is-live" },
          { tag: "STORE", title: "Redis / Upstash", sub: "会话 / 星币 / 房间 / 审计日志", cls: "" },
        ],
      ],
      en: [
        [
          { tag: "INGEST", title: "OBS Studio", sub: "RTMPS encrypted ingest", cls: "" },
          { tag: "CLOUD", title: "Mux Video API", sub: "Zero-SDK REST · Managed HLS", cls: "is-primary" },
          { tag: "VOD", title: "Auto-Recorded VOD", sub: "Mux Assets · Replay library", cls: "is-gold" },
        ],
        [
          { tag: "CLIENT", title: "Browser / hls.js", sub: "Mux HLS stream + Socket.IO chat", cls: "" },
          { tag: "PORT :3000", title: "StarLive Server", sub: "NestJS API + Webhook + Economy", cls: "is-live" },
          { tag: "STORE", title: "Redis / Upstash", sub: "Sessions / StarCoin / Rooms / Audit", cls: "" },
        ],
      ],
    },
  };

  const DEPLOY_SNIPPETS = {
    compose: {
      zhDesc: "推荐方式：一键拉起 redis、mediamtx 与前后端一体化 server，对外仅暴露 3000（网页/API/WS/HLS）与 1935（RTMP）。",
      enDesc: "Recommended stack: starts redis, mediamtx, and the unified server exposing :3000 (web/API/WS/HLS) and :1935 (RTMP).",
      label: "Terminal · bash",
      code: `# 1. 克隆仓库并准备 .env（只需 REDIS_URL 与 JWT_SECRET）
git clone https://github.com/SMNETSTUDIO/StarLive.git && cd StarLive
cp .env.example .env

# 生成强随机 JWT_SECRET 写入 .env 后启动
docker compose -f infra/docker-compose.yml up -d

# 查看状态与日志
docker compose -f infra/docker-compose.yml ps`,
      calloutKey: "deployCalloutCompose",
    },
    recording: {
      zhDesc: "附加启动 FFmpeg 录播转码 Worker，消费 Redis 录制队列并持久化至 recordings-data 卷。",
      enDesc: "Add the optional FFmpeg recording worker profile to consume Redis recording jobs and persist VOD files.",
      label: "Terminal · bash",
      code: `# 开启录播 Worker（需要时叠加 --profile recording）
docker compose -f infra/docker-compose.yml --profile recording up -d

# 停止全部服务（保留 redis-data 与 recordings-data 卷）
docker compose -f infra/docker-compose.yml --profile recording down`,
      calloutKey: "deployCalloutRecording",
    },
    ghcr: {
      zhDesc: "使用 GitHub Container Registry 预构建镜像，快速连接外部 Redis 或 Upstash TLS 实例。",
      enDesc: "Run the prebuilt GHCR image directly against an external Redis or Upstash TLS endpoint.",
      label: "Terminal · bash",
      code: `docker run -d --name starlive -p 3000:3000 \\
  -e REDIS_URL="rediss://default:TOKEN@xxx.upstash.io:6379" \\
  -e JWT_SECRET="$(openssl rand -hex 32)" \\
  ghcr.io/smnetstudio/starlive:main`,
      calloutKey: "deployCalloutGhcr",
    },
    local: {
      zhDesc: "pnpm workspaces monorepo 本地开发：Docker 只起 Redis 与 MediaMTX 依赖，前后端热更新调试。",
      enDesc: "Local monorepo dev with pnpm workspaces: run only Redis and MediaMTX in Docker while iterating with HMR.",
      label: "Terminal · bash",
      code: `pnpm install
cp .env.example .env

# 仅启动基础依赖
docker compose -f infra/docker-compose.yml up -d redis mediamtx

# 分别启动 NestJS 后端 (:3000)、Vite 前端 (:5173) 或录播 Worker
pnpm dev:server
pnpm dev:web
pnpm dev:worker

# 构建与单元测试
pnpm build && pnpm test`,
      calloutKey: "deployCalloutLocal",
    },
  };

  const EXTRA_DANMAKU = {
    zh: [
      "刚部署完，首次向导好丝滑！",
      "666，主播这波操作稳",
      "请问 Mux 回放需要单独开 Worker 吗？不用！",
      "前排围观星播 StarLive",
      "深色浅色主题切换很舒服",
    ],
    en: [
      "Just self-hosted — setup wizard was effortless!",
      "666, rock-solid latency on MediaMTX",
      "Mux auto-VOD works without the FFmpeg worker",
      "Loving the crisp Socket.IO danmaku flow",
      "Dark and light themes both look sharp",
    ],
  };

  let currentLang = document.documentElement.getAttribute("data-lang") === "en" ? "en" : "zh";
  let currentScenario = "gift";
  let currentArch = "selfhosted";
  let currentDeploy = "compose";
  let currentCoins = 12480;
  let simTimerIds = [];
  let toastTimerId = null;
  let extraDmIdx = 0;

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNumber(n) {
    return Number(n).toLocaleString("en-US");
  }

  function renderCodeHighlighted(code) {
    return code
      .split("\n")
      .map((line) => {
        const esc = escapeHtml(line);
        if (/^\s*#/.test(line)) {
          return `<span class="c-comment">${esc}</span>`;
        }
        return esc.replace(
          /^(git|cp|docker|pnpm|openssl)(\s|$)/,
          '<span class="c-cmd">$1</span>$2'
        );
      })
      .join("\n");
  }

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    const meta = $("themeColor");
    if (meta) meta.setAttribute("content", next === "dark" ? "#000000" : "#fbfbfd");
    try {
      localStorage.setItem("sl_site_theme", next);
    } catch (_) {}
  }

  function applyStaticTranslations() {
    document.title = t("pageTitle");
    document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
    document.documentElement.setAttribute("data-lang", currentLang);
    const langBtn = $("langToggle");
    if (langBtn) langBtn.textContent = currentLang === "en" ? "中文" : "EN";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && I18N[currentLang][key] !== undefined) {
        el.textContent = I18N[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && I18N[currentLang][key] !== undefined) {
        el.innerHTML = I18N[currentLang][key];
      }
    });
  }

  /* ---------- Interactive Live Room Simulator ---------- */

  function clearSimTimers() {
    while (simTimerIds.length) {
      window.clearTimeout(simTimerIds.pop());
    }
    if (toastTimerId) {
      window.clearTimeout(toastTimerId);
      toastTimerId = null;
    }
  }

  function spawnDanmaku(text, cls) {
    const stage = $("simDanmakuStage");
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = document.createElement("span");
    el.className = "dm-item" + (cls ? " " + cls : "");
    el.textContent = text;
    const lanes = [8, 36, 66, 94];
    const laneTop = lanes[Math.floor(Math.random() * lanes.length)];
    el.style.top = laneTop + "px";
    stage.appendChild(el);
    window.setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 6800);
  }

  function showStageToast(badge, text, cls) {
    const toast = $("simStageToast");
    if (!toast) return;
    $("simToastBadge").textContent = badge;
    $("simToastText").textContent = text;
    toast.className = "stage-toast is-show" + (cls ? " " + cls : "");
    if (toastTimerId) window.clearTimeout(toastTimerId);
    toastTimerId = window.setTimeout(() => {
      toast.classList.remove("is-show");
    }, 2800);
  }

  function appendFeedRow(step) {
    const feed = $("simFeed");
    if (!feed) return;
    const row = document.createElement("div");
    row.className = "feed-row";
    row.innerHTML = `<span class="ev-pill ${escapeHtml(step.cls)}">${escapeHtml(step.pill)}</span>
      <span class="feed-user">${escapeHtml(step.user)}</span>
      <span class="feed-text">${escapeHtml(step.text)}</span>`;
    feed.appendChild(row);
    feed.scrollTop = feed.scrollHeight;
  }

  function playScenario(name, instant) {
    clearSimTimers();
    currentScenario = SIM_SCENARIOS[name] ? name : "gift";
    const data = SIM_SCENARIOS[currentScenario][currentLang];

    document.querySelectorAll(".sim-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.scenario === currentScenario ? "true" : "false");
    });

    currentCoins = data.coins;
    $("simStreamTag").textContent = data.streamTag;
    $("simRoomTitle").textContent = data.roomTitle;
    $("simRoomSub").textContent = data.roomSub;
    $("simWsTag").textContent = data.wsTag;
    $("simViewers").textContent = formatNumber(data.viewers);
    $("simCoinsBadge").textContent = `${formatNumber(currentCoins)} SC`;
    $("simStageToast").classList.remove("is-show");
    $("simDanmakuStage").innerHTML = "";
    $("simFeed").innerHTML = "";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (instant || reducedMotion) {
      const stage = $("simDanmakuStage");
      const positions = [
        { top: 10, left: "6%" },
        { top: 44, left: "24%" },
        { top: 78, left: "10%" },
      ];
      data.steps.forEach((step, idx) => {
        appendFeedRow(step);
        if (step.coinsAdd) {
          currentCoins += step.coinsAdd;
          $("simCoinsBadge").textContent = `${formatNumber(currentCoins)} SC`;
        }
        if (stage && step.fly && idx < positions.length) {
          const el = document.createElement("span");
          el.className = "dm-item is-static" + (step.flyCls ? " " + step.flyCls : "");
          el.textContent = step.text;
          el.style.top = positions[idx].top + "px";
          el.style.left = positions[idx].left;
          stage.appendChild(el);
        }
      });
      return;
    }

    let delay = 140;
    data.steps.forEach((step) => {
      simTimerIds.push(
        window.setTimeout(() => {
          appendFeedRow(step);
          if (step.fly) spawnDanmaku(step.text, step.flyCls || "");
          if (step.coinsAdd) {
            currentCoins += step.coinsAdd;
            $("simCoinsBadge").textContent = `${formatNumber(currentCoins)} SC`;
          }
          if (step.toastText) {
            showStageToast(step.toastBadge || "LIVE", step.toastText, step.toastCls || "");
          }
        }, delay)
      );
      delay += 680;
    });
  }

  /* ---------- Architecture Switcher ---------- */

  function renderArchitecture(mode) {
    currentArch = mode === "cloud" ? "cloud" : "selfhosted";
    $("archSelfBtn").setAttribute("aria-pressed", currentArch === "selfhosted" ? "true" : "false");
    $("archCloudBtn").setAttribute("aria-pressed", currentArch === "cloud" ? "true" : "false");

    const rows = ARCH_TOPOLOGIES[currentArch][currentLang];
    const arrowSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

    $("archDiagram").innerHTML = rows
      .map((row) => {
        const items = row
          .map((node, idx) => {
            const box = `<div class="arch-node ${node.cls}">
              <div class="arch-node-tag">${escapeHtml(node.tag)}</div>
              <div class="arch-node-title">${escapeHtml(node.title)}</div>
              <div class="arch-node-sub">${escapeHtml(node.sub)}</div>
            </div>`;
            return idx < row.length - 1 ? `${box}<div class="arch-arrow" aria-hidden="true">${arrowSvg}</div>` : box;
          })
          .join("");
        return `<div class="arch-row">${items}</div>`;
      })
      .join("");

    $("archNoteText").textContent = currentArch === "selfhosted" ? t("archSelfNote") : t("archCloudNote");
  }

  /* ---------- Deploy Switcher ---------- */

  function renderDeploy(tab) {
    currentDeploy = DEPLOY_SNIPPETS[tab] ? tab : "compose";
    const info = DEPLOY_SNIPPETS[currentDeploy];
    document.querySelectorAll(".deploy-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.deploy === currentDeploy ? "true" : "false");
    });
    $("deployDesc").textContent = currentLang === "en" ? info.enDesc : info.zhDesc;
    $("deployFileLabel").textContent = info.label;
    $("deployCode").innerHTML = renderCodeHighlighted(info.code);
    $("deployCallout").innerHTML = t(info.calloutKey);
  }

  /* ---------- Clipboard Helper ---------- */

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  /* ---------- Scroll Chrome ---------- */

  function initScrollChrome() {
    const header = $("site-header");
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
      if (!sections.length) return;
      const pivot = window.scrollY + 140;
      let activeId = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= pivot) activeId = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${activeId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Events ---------- */

  function bindEvents() {
    $("themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    $("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "zh" : "en";
      try {
        localStorage.setItem("sl_site_lang", currentLang);
      } catch (_) {}
      applyStaticTranslations();
      renderArchitecture(currentArch);
      renderDeploy(currentDeploy);
      playScenario(currentScenario, true);
    });

    document.querySelectorAll(".sim-tab").forEach((btn) => {
      btn.addEventListener("click", () => playScenario(btn.dataset.scenario, false));
    });

    $("simReplayBtn").addEventListener("click", () => playScenario(currentScenario, false));

    $("simSendDanmakuBtn").addEventListener("click", () => {
      const list = EXTRA_DANMAKU[currentLang];
      const msg = list[extraDmIdx % list.length];
      extraDmIdx += 1;
      appendFeedRow({
        pill: "danmaku",
        cls: "is-danmaku",
        user: currentLang === "en" ? "You" : "你",
        text: msg,
      });
      spawnDanmaku(msg, "is-accent");
    });

    $("simSendGiftBtn").addEventListener("click", () => {
      currentCoins += 66;
      $("simCoinsBadge").textContent = `${formatNumber(currentCoins)} SC`;
      const text =
        currentLang === "en" ? "Sent Starlight ×1 (+66 SC)" : "送出 星光 ×1（+66 SC）";
      appendFeedRow({
        pill: "gift",
        cls: "is-gift",
        user: currentLang === "en" ? "You" : "你",
        text,
      });
      spawnDanmaku(text, "is-gold");
      showStageToast(
        "GIFT",
        currentLang === "en" ? "You sent Starlight ×1 (+66 SC)" : "你 送出 星光 ×1 (+66 SC)",
        ""
      );
    });

    $("archSelfBtn").addEventListener("click", () => renderArchitecture("selfhosted"));
    $("archCloudBtn").addEventListener("click", () => renderArchitecture("cloud"));

    document.querySelectorAll(".deploy-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderDeploy(btn.dataset.deploy));
    });

    let deployCopyTimer = null;
    $("deployCopyBtn").addEventListener("click", async () => {
      const snippet = DEPLOY_SNIPPETS[currentDeploy];
      const ok = await copyText(snippet.code);
      if (!ok) return;
      const btn = $("deployCopyBtn");
      const label = btn.querySelector("span");
      btn.classList.add("is-copied");
      if (label) label.textContent = t("copiedLabel");
      window.clearTimeout(deployCopyTimer);
      deployCopyTimer = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = t("copyLabel");
      }, 1800);
    });

    let emailCopyTimer = null;
    $("copyEmailBtn").addEventListener("click", async () => {
      const ok = await copyText(CONTACT_EMAIL);
      if (!ok) return;
      const btn = $("copyEmailBtn");
      const label = $("copyEmailLabel");
      btn.classList.add("is-copied");
      if (label) label.textContent = t("bizCopiedBtn");
      window.clearTimeout(emailCopyTimer);
      emailCopyTimer = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = t("bizCopyBtn");
      }, 2000);
    });

    const siteHeader = $("site-header");
    const mobileBtn = $("mobileMenuBtn");
    const mobileDrawer = $("mobileDrawer");
    const syncDrawerTop = () => {
      if (!siteHeader || !mobileDrawer) return;
      const bottom = Math.max(52, Math.round(siteHeader.getBoundingClientRect().bottom));
      mobileDrawer.style.top = `${bottom}px`;
    };
    const closeDrawer = () => {
      mobileDrawer.classList.remove("open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      mobileBtn.setAttribute("aria-expanded", "false");
    };

    mobileBtn.addEventListener("click", () => {
      const opening = !mobileDrawer.classList.contains("open");
      if (opening) syncDrawerTop();
      mobileDrawer.classList.toggle("open", opening);
      mobileDrawer.setAttribute("aria-hidden", opening ? "false" : "true");
      mobileBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    });

    window.addEventListener("scroll", () => {
      if (mobileDrawer.classList.contains("open")) syncDrawerTop();
    }, { passive: true });

    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1040) closeDrawer();
      else if (mobileDrawer.classList.contains("open")) syncDrawerTop();
    });
  }

  function initReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  }

  applyStaticTranslations();
  renderArchitecture("selfhosted");
  renderDeploy("compose");
  playScenario("gift", true);
  bindEvents();
  initScrollChrome();
  initReveal();
})();
