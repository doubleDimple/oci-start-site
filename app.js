/* OCI-Start website: theme toggle, i18n, tabs, drawer, lightbox, copy buttons, GitHub stats */
(function () {
  "use strict";

  /* ---------- i18n ---------- */
  var I18N = {
    zh: {
      "doc.title": "OCI-Start | 开源的甲骨文云 (Oracle Cloud) 实例管理面板",
      "doc.desc": "OCI-Start 是自托管的 Oracle Cloud 管理面板。通过电脑浏览器、手机浏览器或 macOS 原生客户端，在自己的服务器上管理租户、实例、网络和账单。",
      "doc.ogTitle": "OCI-Start | 开源的甲骨文云实例管理面板",
      "doc.ogDesc": "通过电脑浏览器、手机浏览器或 macOS 原生客户端管理 Oracle Cloud。浏览三端界面，所有截图均使用虚拟数据。",
      "skip": "跳到主要内容",
      "aria.home": "OCI-Start 首页",
      "aria.nav": "主导航",
      "aria.drawer": "导航菜单",
      "aria.mobileNav": "移动导航",
      "aria.openMenu": "打开导航菜单",
      "aria.closeMenu": "关闭导航菜单",
      "aria.shots": "界面截图",
      "aria.install": "部署方式",
      "nav.features": "功能概览",
      "nav.shots": "使用平台",
      "nav.start": "快速开始",
      "nav.all": "功能清单",
      "nav.guides": "实战教程",
      "nav.faq": "常见问题",
      "nav.docs": "文档",
      "nav.releases": "更新日志",
      "theme.toDark": "切换到深色主题",
      "theme.toLight": "切换到浅色主题",
      "hero.release": "查看最新版本",
      "hero.releaseTpl": "最新版本 {v}",
      "hero.tagline": "在电脑浏览器、手机浏览器或 macOS 原生客户端上管理 Oracle Cloud 租户、实例和网络，私钥保存在你自己的服务器上。",
      "hero.start": "快速部署",
      "hero.shots": "浏览各端界面",
      "copy.jdk": "复制环境安装命令",
      "copy.url": "复制访问地址",
      "copy.script": "复制脚本部署命令",
      "copy.docker": "复制 Docker 部署命令",
      "copy.ok": "已复制",
      "copy.fail": "复制失败",
      "meta.license": "开源协议",
      "meta.runtime": "部署方式",
      "feat.title": "一个面板，管理云上日常",
      "platforms.label": "选择使用平台",
      "platforms.web": "Web 控制台",
      "platforms.mobile": "手机网页版",
      "platforms.mac": "macOS 客户端",
      "platforms.webLead": "在电脑浏览器中对照租户资料、实例配置和月度预算。",
      "platforms.mobileLead": "用手机浏览器打开同一控制台地址，点开卡片即可查看网络、云盘或发票详情。",
      "platforms.macLead": "将 Mac 原生客户端连接到你的 OCI-Start 服务，即可查看账号概况、管理实例和跟踪预算。",
      "platforms.macLink": "在 GitHub 查看 macOS 项目",
      "platforms.mobileNetwork": "虚拟云网络",
      "platforms.mobileNetworkAlt": "查看网段和子网数量，点进虚拟云网络了解配置。",
      "platforms.mobileStorage": "云盘与备份",
      "platforms.mobileStorageAlt": "查看容量和挂载状态，在对应云盘卡片上打开操作菜单。",
      "platforms.mobileInvoices": "发票记录",
      "platforms.mobileInvoicesAlt": "在手机上同时查看发票编号、付款状态和待付金额。",
      "platforms.macDashboard": "业务概览",
      "platforms.macDashboardAlt": "在 Mac 原生工作区查看账号与实例总数。",
      "platforms.macInstances": "云实例",
      "platforms.macInstancesAlt": "在 Mac 客户端浏览云实例列表和资源详情。",
      "platforms.macGovernance": "预算与预警",
      "platforms.macGovernanceAlt": "在 Mac 预算工作区对照预算额度和支出。",
      "shots.title": "浏览三端界面",
      "shots.lead": "选择一个平台，看看日常管理在各端如何操作。所有截图中的账号、资源和账单均为虚拟数据。",
      "shots.t1": "业务概览",
      "shots.t2": "租户管理",
      "shots.t3": "实例列表",
      "shots.t4": "虚拟云网络",
      "shots.t5": "预算与告警",
      "shots.t6": "安全设置",
      "shots.t7": "运维笔记",
      "shots.zoom": "放大查看当前截图",
      "shots.zoomShort": "放大",
      "shots.prev": "上一张截图",
      "shots.next": "下一张截图",
      "shots.close": "关闭大图预览",
      "shots.a1": "查看账号和实例总数、探针覆盖率，以及各账号的资源分布。",
      "shots.a2": "对照各租户的订阅区域、账号类型和 API 有效状态。",
      "shots.a3": "按状态或架构筛选实例，查看规格、引导卷和 IP 地址。",
      "shots.a4": "查看每个虚拟云网络的 CIDR 网段、子网、网关和路由表。",
      "shots.a5": "对照月度预算、实际支出和预测支出，查看哪些预算触发了预警。",
      "shots.a6": "管理登录账号、站点名称与安全设置。",
      "shots.a7": "在笔记列表中查看运维记录、内容摘要和最近更新时间。",
      "start.title": "三步完成部署",
      "start.lead": "支持脚本和 Docker 两种方式，任选其一。",
      "start.s1t": "准备环境",
      "start.s1d": "一台具备 root 权限的 Linux 服务器，推荐 Debian 或 Ubuntu。脚本会自动安装所需依赖（JDK / Docker 与 websockify），也可按需提前安装 JDK。",
      "start.s2t": "运行安装命令",
      "start.s2d": "在服务器上执行对应部署命令。不指定端口时，脚本会在 3001–9855 范围内随机生成可用端口并输出访问地址；如需固定端口，传 -p <端口> 即可（如 -p 18423，请避免使用 8080、8888、3000 等大众熟知端口）。首次运行后会自动创建全局命令 oci-start / oci-start-docker。",
      "start.s3t": "打开面板",
      "start.s3d": "在电脑或手机浏览器中打开脚本输出的 http://<公网 IP>:<端口> 并登录（如指定了端口则替换为对应端口，例如 18423）。使用 macOS 客户端时，在登录页填写同一服务地址即可连接。",
      "start.tScript": "脚本部署（推荐）",
      "start.common": "常用命令",
      "start.note": "使用 Nginx 或宝塔反向代理、需要 VNC 控制台转发时，请参考",
      "start.noteLink": "README 中的配置说明",
      "cmd.stop": "停止",
      "cmd.restart": "重启（默认沿用上次端口，-p 可换端口）",
      "cmd.status": "查看状态",
      "cmd.update": "升级（自动备份，失败回滚）",
      "cmd.uninstall": "卸载",
      "cmd.dockerUpdate": "升级（保留数据与端口）",
      "cmd.dockerUninstall": "卸载（保留 data 数据）",
      "cmd.ps": "查看容器状态",
      "cmd.logs": "实时查看日志",
      "all.title": "完整功能清单",
      "all.lead": "覆盖甲骨文云全生命周期运维、云治理、多云监控与面板安全防护的全部已实现模块。",
      "all.filterLabel": "按模块分类筛选功能",
      "all.fAll": "全部模块",
      "all.fCore": "OCI 核心运维",
      "all.fCloud": "云治理与云服务",
      "all.fPlatform": "多云与安全",
      "all.countTpl": "显示 {n} / {total} 个模块",
      "all.m1Title": "租户与账号治理",
      "all.m1Lead": "多租户 API 统一纳管，覆盖身份权限、区域订阅与合规审计。",
      "all.m1i1": "粘贴配置极速导入，支持自动创建最小权限专用 API 用户",
      "all.m1i2": "账号批量测活，自动识别免费号、试用号与 PAYG 升级号",
      "all.m1i3": "IAM 用户管理、API 密钥轮换、密码策略与邮箱 MFA",
      "all.m1i4": "区域订阅管理、服务配额查询与配额提额申请",
      "all.m1i5": "租户工作台、审计日志查询与验证码保护的备份导出",
      "all.m1i6": "细粒度租户权限前置校验，按需最小化云端 API 调用",
      "all.m1t1": "最小权限 API",
      "all.m1t2": "批量测活",
      "all.m1t3": "IAM 与 MFA",
      "all.m2Title": "开机任务与实例运维",
      "all.m2Lead": "并发抢机、全生命周期管理与浏览器端远程维护一站完成。",
      "all.m2i1": "快速与自定义开机模式，支持 ARM / AMD 规格及自定义 CPU / 内存",
      "all.m2i2": "实例数量、重试间隔、每日时段调度、费用估算与实时任务日志",
      "all.m2i3": "启动、停止、改名、终止（可选保留启动盘）与在线升降配",
      "all.m2i4": "一键 DD 重装、系统救援、云端 Run Command 与 Cloud Agent 插件/监控开关",
      "all.m2i5": "内置 Web SSH 终端、SFTP 文件管理与 VNC 远程控制台",
      "all.m2i6": "月度出站流量预警，超过设定阈值自动关机防超额扣费",
      "all.m2t1": "ARM / AMD 开机",
      "all.m2t2": "Run Command",
      "all.m2t3": "SSH / SFTP / VNC",
      "all.m3Title": "网络、负载均衡与存储",
      "all.m3Lead": "可视化虚拟云网络、负载均衡、块存储快照、对象存储与容器镜像。",
      "all.m3i1": "可视化管理 VCN、子网、网关、路由表与安全列表规则",
      "all.m3i2": "公网 IPv4 按指定网段轮换，支持批量 IPv6 与附属 VNIC",
      "all.m3i3": "网络负载均衡器（NLB）与负载均衡器后端池管理",
      "all.m3i4": "块存储管理、引导卷扩容（VPU 0–120）以及备份与快照",
      "all.m3i5": "对象存储桶浏览、文件上传、下载与对象管理",
      "all.m3i6": "容器镜像仓库（OCIR）仓库与镜像标签管理",
      "all.m3t1": "VCN 与 NLB",
      "all.m3t2": "快照与 VPU",
      "all.m3t3": "对象存储 / OCIR",
      "all.m4Title": "云体检、预算与成本",
      "all.m4Lead": "及时掌握账单支出、闲置资源、优化建议与官方服务公告。",
      "all.m4i1": "租户健康体检，自动发现闲置、孤立与低利用率资源",
      "all.m4i2": "月度预算管理，对照实际/预测支出并配置预警规则",
      "all.m4i3": "Cloud Advisor 成本、性能与安全优化建议跟踪处理",
      "all.m4i4": "账单费用分析、付款发票记录与赠金余额查询",
      "all.m4i5": "跨区域、跨资源类型的 OCI 全量资源检索",
      "all.m4i6": "集中查看 OCI 官方公告与维护通知",
      "all.m4t1": "预算与预警",
      "all.m4t2": "Cloud Advisor",
      "all.m4t3": "发票与赠金",
      "all.m5Title": "安全事件与云端运维",
      "all.m5Lead": "打通云端安全告警、事件规则、定时调度、链路诊断与工单管理。",
      "all.m5i1": "Cloud Guard 云安全风险排查与问题状态处置",
      "all.m5i2": "ONS 通知主题、订阅管理与测试消息推送",
      "all.m5i3": "OCI Events 自动化事件规则创建、模板与启停控制",
      "all.m5i4": "Resource Scheduler 资源定时启停策略编排",
      "all.m5i5": "Network Path Analyzer 网络路径逐跳连通性诊断",
      "all.m5i6": "OCI 官方支持工单管理与邮件服务（SMTP / HTTP 发信）",
      "all.m5t1": "Cloud Guard",
      "all.m5t2": "ONS 与 Events",
      "all.m5t3": "网络路径分析",
      "all.m6Title": "数据库、DNS、区域与 AI",
      "all.m6Lead": "延伸 OCI 托管服务能力，结合全球区域测速与内置 AI 助手。",
      "all.m6i1": "自主数据库（ADB）创建、启动、停止、重启与删除",
      "all.m6i2": "OCI DNS 区域创建与解析记录维护",
      "all.m6i3": "45+ OCI 商业区域地图展示与历史开机记录",
      "all.m6i4": "浏览器端直连各商业区域延迟测速对比",
      "all.m6i5": "OCI AI 模型管理与内置 AI 对话工作台",
      "all.m6i6": "Telegram 机器人与 AI 助手联动，移动端随时查询与运维",
      "all.m6t1": "自主数据库",
      "all.m6t2": "45+ 商业区域",
      "all.m6t3": "OCI AI 与机器人",
      "all.m7Title": "多云、Nginx 与探针监控",
      "all.m7Lead": "统一纳管 DNS、反向代理、GCP 实例与多厂商 VPS 监控指标。",
      "all.m7i1": "Cloudflare 解析同步与腾讯云 EdgeOne 解析及加速域名管理",
      "all.m7i2": "内置 Nginx 站点管理、SSL 证书、TCP/UDP 端口转发与配置维护",
      "all.m7i3": "支持导入 GCP 服务账号查看、开机与管理实例",
      "all.m7i4": "任意厂商 VPS 统一纳管，一键安装轻量探针",
      "all.m7i5": "实时监控 CPU、内存、磁盘、流量及电信 / 联通 / 移动三网延迟与丢包",
      "all.m7i6": "原生 OCI 云监控指标、告警管理与全局业务概览",
      "all.m7t1": "CF / EdgeOne",
      "all.m7t2": "Nginx 与 SSL",
      "all.m7t3": "VPS 与 GCP",
      "all.m8Title": "面板安全防护与多端客户端",
      "all.m8Lead": "纵深登录防护、本地加密保险库、多渠道告警与原生桌面端体验。",
      "all.m8i1": "私钥仅存本地 H2，支持数据保险库加密与加密数据迁移",
      "all.m8i2": "登录租户门禁验证、可配置防爆破阈值与自定义安全问题解锁",
      "all.m8i3": "IP 隐身白名单、封禁管理、Telegram 自主解封与 WS/VNC 鉴权加固",
      "all.m8i4": "GitHub / Google 登录、Turnstile、TOTP、操作审计日志、API Token 与内置接口文档",
      "all.m8i5": "Telegram / Bark / 钉钉 / 飞书告警、HTTP 代理池、MFA 备份与运维笔记",
      "all.m8i6": "电脑 Web、手机网页版与原生 macOS / Windows 客户端，支持中英双语",
      "all.m8t1": "登录防护与保险库",
      "all.m8t2": "IP 白名单",
      "all.m8t3": "Web / macOS / Win",
      "guides.title": "甲骨文云控制台实战指南",
      "guides.lead": "按真实上手顺序手写的 10 篇避坑实战：从免费额度、IAM 密码策略、MFA、最小权限 API 密钥到安全列表、IPv6 与救砖排错，全是能直接照做的干货。",
      "guides.viewAll": "浏览全部 10 篇教程",
      "guides.f1Title": "核心概念与 200GB 免费额度怎么分",
      "guides.f1Desc": "理清租户、区间、AD、升级号与免费号区别，避免刚上手就把启动盘额度分满。",
      "guides.f2Title": "创建 API 密钥与最小权限控制",
      "guides.f2Desc": "控制台生成密钥、用 IAM 策略收紧权限，并顺带排查最常见的 401 没权限报错。",
      "guides.f3Title": "VCN 安全列表与系统双层防火墙",
      "guides.f3Desc": "为什么在网页放行了端口还是连不上？讲透云端安全列表与机内 iptables 规则。",
      "guides.sBasics": "入门基础",
      "guides.sSecurity": "安全与 API",
      "guides.sOps": "实例与网络",
      "guides.col1": "第一阶段 · 入门基础",
      "guides.col2": "第二阶段 · 安全与 API",
      "guides.col3": "第三阶段 · 实例与网络",
      "guides.g01": "核心概念、账号类型与免费额度规划",
      "guides.g02": "主区域怎么挑与延迟测速指南",
      "guides.g03": "IAM 管理员接管与 120 天密码过期",
      "guides.g04": "TOTP、邮箱 MFA 与绕过码三保险",
      "guides.g05": "API 密钥创建、最小权限与 401 排查",
      "guides.g06": "身份域安全通知与审计告警配置",
      "guides.g07": "实例刚开出来的初始化避坑清单",
      "guides.g08": "VCN 安全列表与系统防火墙放行端口",
      "guides.g09": "更换公网 IPv4 与开启原生 IPv6 全流程",
      "guides.g10": "VNC 控制台、挂载引导卷救砖与排错",
      "com.title": "社区与贡献者",
      "com.lead": "OCI-Start 由社区共同维护。欢迎提交 Issue、Pull Request，或者点一个 Star。",
      "com.contrib": "贡献者",
      "com.contribAlt": "OCI-Start 贡献者头像",
      "com.contribFallback": "查看 GitHub 全部贡献者列表 →",
      "com.guide": "贡献指南",
      "com.issue": "反馈问题",
      "com.history": "Star 趋势",
      "com.historyAlt": "OCI-Start GitHub Star 数量随时间变化的曲线",
      "com.historyFallback": "前往 Star History 查看实时趋势曲线 →",
      "sp.title": "赞助商",
      "sp.s1": "项目赞助",
      "sp.s2": "服务器资源",
      "sp.s3": "社区论坛",
      "sp.s4": "VPS 提供商",
      "sp.s5": "CDN 加速与安全防护",
      "faq.title": "常见问题",
      "faq.q1": "OCI-Start 收费吗？",
      "faq.a1": "不收费。项目基于 Apache-2.0 协议开源，可以自由部署和修改。",
      "faq.q2": "我的 API 私钥安全吗？",
      "faq.a2": "面板部署在你自己的服务器上，私钥保存在本机 H2 数据库，不会上传到任何远端。Telegram 机器人只用来推送通知，不接触账号数据。",
      "faq.q3": "需要什么样的服务器？",
      "faq.a3": "推荐 Debian 或 Ubuntu（亦支持 CentOS / RHEL）。使用 root 运行部署脚本即可自动安装 JDK / Docker、websockify 等所需依赖。",
      "faq.q4": "如何升级到新版本？",
      "faq.a4": "脚本部署执行 oci-start update（自动备份，启动失败自动回滚），Docker 部署执行 oci-start-docker update（自动保留数据与端口）。面板的“关于”页面也会提示新版本。",
      "faq.q5": "怎么指定端口或配置反向代理？",
      "faq.a5": "使用脚本或 Docker 部署时没有固定默认端口：不传 -p 会在 3001–9855 范围内随机生成可用端口；如需固定或更换端口，可在 start / install / restart / update 后加 -p <端口>（例如 -p 18423，请勿使用 8080、8888、3000 等常见熟知端口以降低被扫描风险），后续重启与升级会自动沿用上次端口。使用 Nginx 或宝塔反代时需要配置可信代理，具体请看 README 的配置章节。",
      "faq.q6": "除了甲骨文云还支持其他云吗？",
      "faq.a6": "核心功能围绕 Oracle Cloud。此外支持导入 GCP 服务账号查看和管理实例，以及纳管任意厂商的 VPS 进行监控。",
      "faq.q7": "导入 API 后一直提示没有权限怎么办？",
      "faq.a7": "建议优先排查两点：1. 检查密钥及配置是否正确（确认私钥内容完整、与 OCI 控制台上传的公钥指纹一致，且 User / Tenancy OCID、Region 无误）；2. 检查部署机器的系统时间是否不同步（OCI API 签名对时间偏差很敏感，服务器时间不准会导致鉴权失败，可使用 timedatectl 或 chrony / ntp 校时）。",
      "foot.disc": "本项目仅用于技术测试、学习与研究。严禁修改功能后引导他人部署以盗取账号信息。使用者须遵守所在地区法律法规及云厂商服务条款，一切后果由使用者自行承担。",
      "foot.issues": "Issues",
      "foot.license": "License",
      "foot.copy": "基于 Apache-2.0 协议发布 · Copyright © 2024–present",
      "hero.kicker": "自托管云管理面板",
      "hero.headline": "掌控你的",
      "meta.arch": "计算架构",
      "meta.storage": "私钥存储",
      "meta.local": "本地 H2",
      "feat.all": "完整功能清单",
      "cap.tenancy": "多租户管理",
      "cap.tenancyDesc": "批量导入 OCI 账号，统一查看租户状态、区域订阅与配额。",
      "cap.compute": "实例生命周期",
      "cap.computeDesc": "并发创建 ARM 与 AMD 实例，在面板内完成启停、扩容和远程运维。",
      "cap.monitor": "资源监控",
      "cap.monitorDesc": "跟踪实例流量和主机负载，查看网络延迟与丢包情况。",
      "aria.stack": "计算、网络与存储的分层示意"
    },
    en: {
      "doc.title": "OCI-Start | Open-source Oracle Cloud Instance Management Panel",
      "doc.desc": "OCI-Start is a self-hosted Oracle Cloud console for desktop and mobile browsers, with a native macOS app. Manage tenants, instances, networking and billing on your own server.",
      "doc.ogTitle": "OCI-Start | Open-source Oracle Cloud Instance Panel",
      "doc.ogDesc": "Manage Oracle Cloud from a desktop browser, your phone or the native macOS app. Explore all three interfaces with sample data.",
      "skip": "Skip to main content",
      "aria.home": "OCI-Start home",
      "aria.nav": "Main",
      "aria.drawer": "Navigation menu",
      "aria.mobileNav": "Mobile navigation",
      "aria.openMenu": "Open navigation menu",
      "aria.closeMenu": "Close navigation menu",
      "aria.shots": "Screenshots",
      "aria.install": "Install method",
      "nav.features": "Features",
      "nav.shots": "Platforms",
      "nav.start": "Get Started",
      "nav.all": "All Features",
      "nav.guides": "Guides",
      "nav.faq": "FAQ",
      "nav.docs": "Docs",
      "nav.releases": "Changelog",
      "theme.toDark": "Switch to dark theme",
      "theme.toLight": "Switch to light theme",
      "hero.release": "See the latest release",
      "hero.releaseTpl": "Latest release {v}",
      "hero.tagline": "Manage Oracle Cloud tenancies, instances and networks from your desktop browser, your phone or the native macOS app. Your private keys stay on your own server.",
      "hero.start": "Quick start",
      "hero.shots": "Explore the interfaces",
      "copy.jdk": "Copy JDK install command",
      "copy.url": "Copy panel URL",
      "copy.script": "Copy script install commands",
      "copy.docker": "Copy Docker install commands",
      "copy.ok": "Copied",
      "copy.fail": "Copy failed",
      "meta.license": "License",
      "meta.runtime": "Deployment",
      "feat.title": "Everyday cloud operations",
      "platforms.label": "Choose a platform",
      "platforms.web": "Web console",
      "platforms.mobile": "Mobile web",
      "platforms.mac": "macOS app",
      "platforms.webLead": "Compare tenancy details, instance configurations and monthly budgets in your desktop browser.",
      "platforms.mobileLead": "Open the same console URL on your phone. Tap a network, volume or invoice to see its details.",
      "platforms.macLead": "Connect the native Mac app to your OCI-Start server to review account activity, manage instances and track budgets.",
      "platforms.macLink": "macOS project on GitHub",
      "platforms.mobileNetwork": "Virtual networks",
      "platforms.mobileNetworkAlt": "Check the network range and subnet count, then open a VCN for its configuration.",
      "platforms.mobileStorage": "Volumes and backups",
      "platforms.mobileStorageAlt": "Check volume capacity and attachment status, then open the actions for that disk.",
      "platforms.mobileInvoices": "Invoices",
      "platforms.mobileInvoicesAlt": "Read the invoice number, payment status and balance due together on a phone screen.",
      "platforms.macDashboard": "Account overview",
      "platforms.macDashboardAlt": "Review account and instance totals in the native Mac workspace.",
      "platforms.macInstances": "Compute instances",
      "platforms.macInstancesAlt": "Browse your compute instances and their resource details in the Mac client.",
      "platforms.macGovernance": "Budgets and alerts",
      "platforms.macGovernanceAlt": "Compare budget limits and spending in the Mac budgeting workspace.",
      "shots.title": "Explore the interfaces",
      "shots.lead": "Choose a platform to see how it handles everyday tasks. All screenshots use fictional accounts, resources and billing data.",
      "shots.t1": "Business overview",
      "shots.t2": "Tenancies",
      "shots.t3": "Instances",
      "shots.t4": "Virtual networks",
      "shots.t5": "Budgets and alerts",
      "shots.t6": "Security settings",
      "shots.t7": "Operations notes",
      "shots.zoom": "Zoom current screenshot",
      "shots.zoomShort": "Zoom",
      "shots.prev": "Previous screenshot",
      "shots.next": "Next screenshot",
      "shots.close": "Close preview",
      "shots.a1": "Account and instance totals, monitoring coverage, and a breakdown of resources across accounts.",
      "shots.a2": "Compare subscribed regions, account types, and API status across tenancies.",
      "shots.a3": "Filter instances by state or architecture and inspect their shapes, boot volumes, and IP addresses.",
      "shots.a4": "CIDR blocks, subnets, gateways, and route tables for each virtual cloud network.",
      "shots.a5": "Compare monthly budgets with actual and forecast spend, and see which budgets have warnings.",
      "shots.a6": "Login account details, the site name, and security settings.",
      "shots.a7": "Browse operations notes with summaries and last-updated dates.",
      "start.title": "Up and running in three steps",
      "start.lead": "Install with a script or with Docker. Pick one.",
      "start.s1t": "Prepare a server",
      "start.s1d": "Any Linux server with root access; Debian or Ubuntu is recommended. Both scripts install required dependencies (JDK / Docker and websockify) automatically, or you can pre-install JDK.",
      "start.s2t": "Run the installer",
      "start.s2d": "Run the commands for your chosen method. If you omit -p, the script generates a random unused port between 3001 and 9855 and prints the URL; pass -p <port> (for example -p 18423; avoid common ports like 8080, 8888, or 3000) to set a specific port. Global commands oci-start / oci-start-docker are created automatically.",
      "start.s3t": "Open the panel",
      "start.s3d": "Open the http://<public-ip>:<port> URL printed by the script on your computer or phone and sign in (or use your chosen port if you passed -p, such as 18423). Enter the same server address in the macOS app.",
      "start.tScript": "Script (recommended)",
      "start.common": "Common commands",
      "start.note": "Using Nginx or BT Panel as a reverse proxy, or forwarding the VNC console? See",
      "start.noteLink": "the configuration guide in the README",
      "cmd.stop": "stop",
      "cmd.restart": "restart (keeps last port; -p to change)",
      "cmd.status": "status",
      "cmd.update": "upgrade (auto-backup & rollback)",
      "cmd.uninstall": "uninstall",
      "cmd.dockerUpdate": "upgrade (keeps data & port)",
      "cmd.dockerUninstall": "uninstall (keeps data)",
      "cmd.ps": "container status",
      "cmd.logs": "follow logs",
      "all.title": "Everything it can do",
      "all.lead": "Every shipped module across Oracle Cloud operations, cloud governance, multi-cloud monitoring, and security hardening.",
      "all.filterLabel": "Filter feature modules",
      "all.fAll": "All modules",
      "all.fCore": "OCI core",
      "all.fCloud": "Governance & cloud",
      "all.fPlatform": "Multi-cloud & security",
      "all.countTpl": "Showing {n} / {total} modules",
      "all.m1Title": "Tenants and IAM",
      "all.m1Lead": "Unified multi-tenant workspace for credentials, identity, regions and audit visibility.",
      "all.m1i1": "Paste-config quick import with optional least-privilege dedicated API users",
      "all.m1i2": "Batch account health checks detecting Free Tier, trial and PAYG upgrades",
      "all.m1i3": "IAM user management, API key rotation, password policies and email MFA",
      "all.m1i4": "Region subscriptions, service quotas and limit increase requests",
      "all.m1i5": "Tenant workbench with audit logs and verification-protected backup export",
      "all.m1i6": "Fine-grained per-tenant permission checks before cloud API calls",
      "all.m1t1": "Least-privilege API",
      "all.m1t2": "Account health",
      "all.m1t3": "IAM & MFA",
      "all.m2Title": "Boot tasks and compute",
      "all.m2Lead": "Concurrent instance provisioning, full lifecycle control and browser-based remote operations.",
      "all.m2i1": "Quick boot and custom modes for ARM / AMD shapes with custom CPU and memory",
      "all.m2i2": "Instance count, retry interval, daily time window, cost estimates and live logs",
      "all.m2i3": "Start, stop, rename, terminate (optionally keep boot volume) and online resize",
      "all.m2i4": "One-click DD reinstall, system rescue, cloud Run Command and Cloud Agent monitoring toggle",
      "all.m2i5": "Built-in Web SSH terminal, SFTP file management and VNC remote console",
      "all.m2i6": "Monthly egress traffic alerts with automatic shutdown at your threshold",
      "all.m2t1": "ARM / AMD boot",
      "all.m2t2": "Run Command",
      "all.m2t3": "SSH / SFTP / VNC",
      "all.m3Title": "Networking, LB and storage",
      "all.m3Lead": "Visual VCN topology, load balancing, block snapshots, object buckets and container images.",
      "all.m3i1": "Visual VCN, subnet, gateway, route table and security list rule management",
      "all.m3i2": "Public IPv4 rotation with CIDR filtering, batch IPv6 and secondary VNICs",
      "all.m3i3": "Network Load Balancer (NLB) and Load Balancer backend pool management",
      "all.m3i4": "Block volumes, boot volume resize (VPU 0–120), backups and snapshots",
      "all.m3i5": "Object Storage buckets: browse, upload, download and manage objects",
      "all.m3i6": "Container Registry (OCIR) repositories and image tag management",
      "all.m3t1": "VCN & NLB",
      "all.m3t2": "Snapshots & VPU",
      "all.m3t3": "Object & OCIR",
      "all.m4Title": "Health guard, budgets and billing",
      "all.m4Lead": "Stay ahead of spend, idle assets, billing records and official OCI service notices.",
      "all.m4i1": "Tenant health audits that detect idle, orphaned and underused resources",
      "all.m4i2": "Monthly budgets with actual vs. forecast spend and custom alert rules",
      "all.m4i3": "Cloud Advisor cost, performance and security recommendations",
      "all.m4i4": "Cost analysis, payment invoices and credit balance tracking",
      "all.m4i5": "Cross-region OCI resource search across resource types",
      "all.m4i6": "Centralized OCI announcements and maintenance notice feed",
      "all.m4t1": "Budgets & alerts",
      "all.m4t2": "Cloud Advisor",
      "all.m4t3": "Invoices & credits",
      "all.m5Title": "Security events and cloud ops",
      "all.m5Lead": "Automate OCI event responses, scheduled actions, network diagnostics and support tickets.",
      "all.m5i1": "Cloud Guard problem inspection and status remediation",
      "all.m5i2": "ONS notification topics, subscriptions and message publishing",
      "all.m5i3": "OCI Events rule creation, templates and enable/disable controls",
      "all.m5i4": "Resource Scheduler for automated start/stop schedules",
      "all.m5i5": "Network Path Analyzer for hop-by-hop reachability diagnostics",
      "all.m5i6": "Official OCI support incident tickets and Email Delivery (SMTP / HTTP)",
      "all.m5t1": "Cloud Guard",
      "all.m5t2": "ONS & Events",
      "all.m5t3": "Path Analyzer",
      "all.m6Title": "Database, DNS, regions and AI",
      "all.m6Lead": "Extended OCI managed services paired with global region insights and built-in AI tools.",
      "all.m6i1": "Autonomous Database (ADB): create, start, stop, restart and delete",
      "all.m6i2": "OCI DNS zone creation and record management",
      "all.m6i3": "Interactive map of 45+ commercial OCI regions with boot history",
      "all.m6i4": "In-browser latency benchmarks directly to each OCI region",
      "all.m6i5": "OCI AI model management and built-in AI chat workspace",
      "all.m6i6": "Telegram bot assistant integration for mobile AI and ops queries",
      "all.m6t1": "Autonomous DB",
      "all.m6t2": "45+ regions",
      "all.m6t3": "OCI AI & Bot",
      "all.m7Title": "Multi-cloud, Nginx and probes",
      "all.m7Lead": "Manage DNS, reverse proxies, GCP instances and third-party VPS telemetry from one panel.",
      "all.m7i1": "Cloudflare DNS record sync and Tencent EdgeOne domains & acceleration",
      "all.m7i2": "Built-in Nginx management: sites, SSL certificates, TCP/UDP streams and config",
      "all.m7i3": "GCP service account import with instance listing and provisioning",
      "all.m7i4": "Unified inventory for VPS from any provider with one-click metric probes",
      "all.m7i5": "Real-time CPU, memory, disk, traffic and China 3-carrier latency & loss tracking",
      "all.m7i6": "Native OCI Cloud Monitoring metrics, alarms and dashboard overview",
      "all.m7t1": "CF / EdgeOne",
      "all.m7t2": "Nginx & SSL",
      "all.m7t3": "VPS & GCP",
      "all.m8Title": "Security hardening and clients",
      "all.m8Lead": "Defense-in-depth login protection, encrypted storage, alerting channels and native desktop apps.",
      "all.m8i1": "Local H2 database with Data Vault encryption and encrypted data migration",
      "all.m8i2": "Tenancy login gate, configurable brute-force limits and custom security question unlock",
      "all.m8i3": "Stealth IP whitelist, IP ban management, Telegram self-unban and WS/VNC auth",
      "all.m8i4": "GitHub / Google SSO, Turnstile, TOTP 2FA, audit logs, API tokens and built-in API docs",
      "all.m8i5": "Telegram, Bark, DingTalk & Feishu alerts, HTTP proxy pool, MFA backup and ops notes",
      "all.m8i6": "Desktop & mobile web console plus native macOS and Windows clients (EN / ZH)",
      "all.m8t1": "Login guard & Vault",
      "all.m8t2": "IP whitelist",
      "all.m8t3": "Web / macOS / Win",
      "guides.title": "OCI console field guides",
      "guides.lead": "Ten original, zero-fluff walkthroughs covering the real Oracle Cloud console pitfalls—from Free Tier quotas and MFA to API keys, firewalls, IPv6, and boot volume rescue.",
      "guides.viewAll": "Browse all 10 guides",
      "guides.f1Title": "Core concepts & Free Tier math",
      "guides.f1Desc": "Tenancy, compartments, ADs, PAYG vs. Free Tier, and how to split your 200GB boot volume budget cleanly.",
      "guides.f2Title": "API keys & least-privilege policies",
      "guides.f2Desc": "Generate API keys, lock permissions down with IAM policies, and fix the two most common 401 auth errors.",
      "guides.f3Title": "VCN security lists & guest firewall",
      "guides.f3Desc": "Why open VCN ports still time out—how cloud Security Lists and OS iptables rules work together.",
      "guides.sBasics": "Basics",
      "guides.sSecurity": "Security & API",
      "guides.sOps": "Compute & Network",
      "guides.col1": "Stage 1 · Basics",
      "guides.col2": "Stage 2 · Security & API",
      "guides.col3": "Stage 3 · Compute & Network",
      "guides.g01": "Core concepts, tiers & 200GB quota math",
      "guides.g02": "Picking a Home Region & latency testing",
      "guides.g03": "IAM admins & 120-day password expiry",
      "guides.g04": "TOTP, email MFA & offline bypass codes",
      "guides.g05": "API keys, least privilege & 401 fixes",
      "guides.g06": "Identity Domain security notifications",
      "guides.g07": "First 5 minutes after launching an instance",
      "guides.g08": "VCN Security Lists & OS firewall ports",
      "guides.g09": "Rotating public IPv4 & native IPv6 setup",
      "guides.g10": "VNC console & boot volume rescue",
      "com.title": "Community",
      "com.lead": "OCI-Start is maintained with help from the community. Issues, pull requests and stars are all welcome.",
      "com.contrib": "Contributors",
      "com.contribAlt": "Avatars of OCI-Start contributors",
      "com.contribFallback": "View all contributors on GitHub →",
      "com.guide": "Contributing guide",
      "com.issue": "Report an issue",
      "com.history": "Star history",
      "com.historyAlt": "Chart of OCI-Start GitHub stars over time",
      "com.historyFallback": "View live Star History chart →",
      "sp.title": "Sponsors",
      "sp.s1": "Sponsor",
      "sp.s2": "Server resources",
      "sp.s3": "Community forum",
      "sp.s4": "VPS provider",
      "sp.s5": "CDN and security",
      "faq.title": "FAQ",
      "faq.q1": "Is OCI-Start free?",
      "faq.a1": "Yes. It is open source under the Apache-2.0 license, so you can deploy and modify it freely.",
      "faq.q2": "Are my API private keys safe?",
      "faq.a2": "The panel runs on your own server and keys are stored in a local H2 database. Nothing is uploaded to a remote service. The Telegram bot only sends notifications and never sees account data.",
      "faq.q3": "What server do I need?",
      "faq.a3": "Debian or Ubuntu is recommended (CentOS / RHEL also supported). Running either deployment script as root automatically installs JDK / Docker, websockify, and required tools.",
      "faq.q4": "How do I upgrade?",
      "faq.a4": "Run oci-start update for script installs (auto-backs up and rolls back on failure), or oci-start-docker update for Docker (preserves data and port). The panel's About page also notifies you of new releases.",
      "faq.q5": "How do I set a port or configure a reverse proxy?",
      "faq.a5": "There is no fixed default port when deploying with the scripts: omitting -p picks a random unused port in the 3001–9855 range. Pass -p <port> (for example -p 18423; avoid well-known ports like 8080, 8888, or 3000 to reduce port scans) on start, install, restart, or update to set or change it, and subsequent restarts or upgrades will keep the last port. Behind Nginx or BT Panel you need to configure trusted proxies; see the configuration section of the README.",
      "faq.q6": "Does it support clouds other than Oracle?",
      "faq.a6": "The core features target Oracle Cloud. You can also import GCP service accounts to manage instances, and add VPS from any provider for monitoring.",
      "faq.q7": "Why does it keep saying no permission after importing an API config?",
      "faq.a7": "Check two things first: 1. Verify the API key and config details (confirm the private key is complete, matches the public key fingerprint uploaded in the OCI console, and that User/Tenancy OCID and region are accurate); 2. Check whether the deployment server's system clock is out of sync (OCI request signing is sensitive to clock skew, so synchronize time with timedatectl or chrony/ntp).",
      "foot.disc": "This project is for testing, learning and research only. Do not modify it to trick others into deploying it and steal their accounts. You must follow local laws and your cloud provider's terms; you are responsible for how you use it.",
      "foot.issues": "Issues",
      "foot.license": "License",
      "foot.copy": "Released under the Apache-2.0 License · Copyright © 2024–present",
      "hero.kicker": "Self-hosted console",
      "hero.headline": "Manage your",
      "feat.all": "All capabilities",
      "meta.arch": "Compute architectures",
      "meta.storage": "Private key storage",
      "meta.local": "Local H2",
      "cap.tenancy": "Tenant management",
      "cap.tenancyDesc": "Import OCI accounts in bulk and review tenant health, region subscriptions and quotas.",
      "cap.compute": "Instance lifecycle",
      "cap.computeDesc": "Provision ARM and AMD instances in parallel, resize them and open a remote console.",
      "cap.monitor": "Resource monitoring",
      "cap.monitorDesc": "Track instance traffic, host load, network latency and packet loss.",
      "aria.stack": "A layered illustration of compute, networking and storage"
    }
  };

  function detectLanguage() {
    try {
      var param = new URLSearchParams(window.location.search).get("lang");
      if (param === "en" || param === "zh") return param;
    } catch (_) {}
    try {
      var saved = localStorage.getItem("oci_site_lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {}
    return "en";
  }

  var lang = detectLanguage();

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || "";
  }

  var langBtn = document.getElementById("langBtn");
  var releaseTag = "";
  var releaseText = document.getElementById("releaseText");
  var shotCaption = document.getElementById("shotCaption");
  var shotDialog = document.getElementById("shotDialog");
  var shotTabsCtrl = null;
  function renderRelease() {
    if (releaseText && releaseTag) {
      releaseText.textContent = t("hero.releaseTpl").replace("{v}", releaseTag);
    }
  }

  function updateMetaContent(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  }

  /* ---------- Theme toggle (two-state: system <-> opposite override) ---------- */
  var schemeMeta = document.querySelector('meta[name="color-scheme"]');
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var themeBtn = document.getElementById("themeBtn");
  var darkStack = document.getElementById("darkStack");
  var lightThemeMeta = document.getElementById("themeColorLight");
  var darkThemeMeta = document.getElementById("themeColorDark");
  var starHistoryImg = document.getElementById("starHistoryImg");
  var historyFallback = document.getElementById("historyFallback");

  function renderedScheme() {
    var c = schemeMeta ? schemeMeta.content : "light dark";
    if (c === "light" || c === "dark") return c;
    return systemDark.matches ? "dark" : "light";
  }

  function syncThemeAssets() {
    var isDark = renderedScheme() === "dark";
    var c = schemeMeta ? schemeMeta.content : "light dark";
    var pinned = c === "light" || c === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    darkStack.media = isDark ? "all" : "not all";

    if (lightThemeMeta) {
      lightThemeMeta.content = pinned ? (c === "dark" ? "#191b19" : "#f8f8f5") : "#f8f8f5";
    }
    if (darkThemeMeta) {
      darkThemeMeta.content = pinned ? (c === "dark" ? "#191b19" : "#f8f8f5") : "#191b19";
    }
    if (starHistoryImg) {
      var targetSrc = "https://star-history.dera.page/svg?repos=doubleDimple/oci-start&type=Date" + (isDark ? "&theme=dark" : "");
      if (starHistoryImg.getAttribute("src") !== targetSrc) {
        starHistoryImg.hidden = false;
        if (historyFallback) historyFallback.hidden = true;
        starHistoryImg.setAttribute("src", targetSrc);
      }
    }
  }

  function setStored(value) {
    try {
      if (value) localStorage.setItem("color-scheme", value);
      else localStorage.removeItem("color-scheme");
    } catch (_) {}
    if (schemeMeta) schemeMeta.content = value || "light dark";
    syncThemeAssets();
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var target = renderedScheme() === "dark" ? "light" : "dark";
      var system = systemDark.matches ? "dark" : "light";
      setStored(target === system ? null : target);
    });
  }

  if (systemDark.addEventListener) {
    systemDark.addEventListener("change", syncThemeAssets);
  }

  function bindImageFallback(imgId, fallbackId) {
    var img = document.getElementById(imgId);
    var fallback = document.getElementById(fallbackId);
    if (!img || !fallback) return;
    function showFallback() {
      img.hidden = true;
      fallback.hidden = false;
    }
    function showImage() {
      img.hidden = false;
      fallback.hidden = true;
    }
    img.addEventListener("error", showFallback);
    img.addEventListener("load", showImage);
    if (img.complete && img.naturalWidth === 0) showFallback();
  }

  bindImageFallback("contribImg", "contribFallback");
  bindImageFallback("starHistoryImg", "historyFallback");
  syncThemeAssets();

  /* ---------- Section navigation ---------- */
  var navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  function setActiveNavLink(activeLink) {
    navLinks.forEach(function (a) {
      var on = a === activeLink;
      a.classList.toggle("target-current", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }

  if (typeof CSS !== "undefined" && CSS.supports("scroll-target-group", "auto")) {
    var syncAriaCurrent = function () {
      var current = document.querySelector(".nav-links a:target-current");
      navLinks.forEach(function (a) {
        if (a === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };
    syncAriaCurrent();
    document.addEventListener("scrollend", syncAriaCurrent, { passive: true });
  } else if ("IntersectionObserver" in window) {
    var sections = Array.from(document.querySelectorAll("main > section[id]"));
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        var match = navLinks.find(function (a) { return a.getAttribute("href") === id; }) || null;
        setActiveNavLink(match);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (target) { spy.observe(target); });
  }

  /* ---------- Mobile navigation drawer ---------- */
  var navDrawer = document.getElementById("navDrawer");
  var drawerOpenBtn = document.getElementById("drawerOpenBtn");
  var drawerCloseBtn = document.getElementById("drawerCloseBtn");

  function prepareDialog(dialog) {
    if (!dialog || typeof dialog.showModal === "function") return;
    dialog.classList.add("fallback-dialog");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    var backdrop = document.createElement("div");
    backdrop.className = "dialog-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    var returnFocus;

    dialog.showModal = function () {
      returnFocus = document.activeElement;
      document.body.appendChild(backdrop);
      document.body.classList.add("dialog-open");
      dialog.setAttribute("open", "");
      dialog.querySelector("[autofocus]").focus();
    };

    dialog.close = function () {
      dialog.removeAttribute("open");
      backdrop.remove();
      document.body.classList.remove("dialog-open");
      if (returnFocus) returnFocus.focus({ preventScroll: true });
      dialog.dispatchEvent(new Event("close"));
    };

    backdrop.addEventListener("click", dialog.close);
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
      } else if (event.key === "Tab") {
        var controls = dialog.querySelectorAll('a[href], button, [tabindex="0"]');
        var first = controls[0];
        var last = controls[controls.length - 1];
        var next = event.shiftKey ? last : first;
        if (document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault();
          next.focus();
        }
      }
    });
  }

  prepareDialog(navDrawer);
  prepareDialog(shotDialog);

  if (navDrawer && drawerOpenBtn && drawerCloseBtn) {
    drawerOpenBtn.addEventListener("click", function () {
      navDrawer.showModal();
      drawerOpenBtn.setAttribute("aria-expanded", "true");
    });
    drawerCloseBtn.addEventListener("click", function () { navDrawer.close(); });
    navDrawer.addEventListener("close", function () {
      drawerOpenBtn.setAttribute("aria-expanded", "false");
    });
    navDrawer.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      var rect = navDrawer.getBoundingClientRect();
      if (link || event.clientX < rect.left || event.clientX > rect.right) navDrawer.close();
      if (link && link.hash && link.origin === location.origin) {
        var destination = document.getElementById(link.hash.slice(1));
        if (destination) destination.focus({ preventScroll: true });
      }
    });
    var wideNav = window.matchMedia("(min-width: 821px)");
    wideNav.addEventListener("change", function () {
      if (wideNav.matches && navDrawer.hasAttribute("open")) navDrawer.close();
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs(list, onSelect) {
    if (!list) return null;
    var tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) { return document.getElementById(tab.getAttribute("aria-controls")); });
    var selected = 0;

    function selectIndex(index, focus) {
      selected = (index + tabs.length) % tabs.length;
      tabs.forEach(function (tab, i) {
        var active = i === selected;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        var panel = panels[i];
        if (active) {
          panel.removeAttribute("hidden");
          panel.tabIndex = 0;
        } else {
          panel.setAttribute("hidden", "until-found");
          panel.removeAttribute("tabindex");
        }
      });
      var activeTab = tabs[selected];
      if (focus) activeTab.focus({ preventScroll: true });
      if (list.scrollWidth > list.clientWidth) {
        var offset = activeTab.getBoundingClientRect().left - list.getBoundingClientRect().left;
        if (offset < 0) list.scrollLeft += offset;
        if (offset + activeTab.offsetWidth > list.clientWidth) list.scrollLeft += offset + activeTab.offsetWidth - list.clientWidth;
      }
      if (onSelect) onSelect(selected, activeTab, panels[selected]);
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { selectIndex(index, false); });
      panels[index].addEventListener("beforematch", function () { selectIndex(index, false); });
    });
    list.addEventListener("keydown", function (event) {
      var index = tabs.indexOf(event.target);
      if (index < 0) return;
      var next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (Object.prototype.hasOwnProperty.call(next, event.key)) {
        event.preventDefault();
        selectIndex(next[event.key], true);
      }
    });
    selectIndex(0, false);
    return {
      count: tabs.length,
      selectIndex: selectIndex,
      getSelectedIndex: function () { return selected; },
      getItem: function (i) { return { tab: tabs[i], panel: panels[i] }; }
    };
  }

  function syncShotCaption(panel) {
    if (!shotCaption || !panel) return;
    var img = panel.querySelector("img");
    if (!img) return;
    var key = img.getAttribute("data-i18n-alt");
    shotCaption.textContent = (key && t(key)) || img.getAttribute("alt") || "";
  }

  shotTabsCtrl = initTabs(document.getElementById("shotTabs"), function (_idx, _tab, panel) {
    syncShotCaption(panel);
  });
  var platformTabs = initTabs(document.getElementById("platformTabs"));
  initTabs(document.getElementById("installTabs"));

  /* ---------- Feature catalog filter ---------- */
  var featureFilters = document.getElementById("featureFilters");
  var featureGrid = document.getElementById("featureGrid");
  var featureCount = document.getElementById("featureCount");
  var activeFeatureFilter = "all";

  function renderFeatureCount(visible, total) {
    if (!featureCount) return;
    featureCount.textContent = t("all.countTpl")
      .replace("{n}", String(visible))
      .replace("{total}", String(total));
  }

  function applyFeatureFilter(category) {
    if (!featureFilters || !featureGrid) return;
    activeFeatureFilter = category || "all";
    var buttons = featureFilters.querySelectorAll("button[data-filter]");
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === activeFeatureFilter));
    });
    var cards = Array.from(featureGrid.querySelectorAll(".feature-card"));
    var visible = 0;
    cards.forEach(function (card) {
      var show = activeFeatureFilter === "all" || card.dataset.category === activeFeatureFilter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    renderFeatureCount(visible, cards.length);
  }

  if (featureFilters && featureGrid) {
    featureFilters.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-filter]");
      if (!btn) return;
      applyFeatureFilter(btn.dataset.filter);
    });
    applyFeatureFilter("all");
  }
  document.querySelectorAll("[data-shot]").forEach(function (link) {
    link.addEventListener("click", function () {
      var tab = document.getElementById(link.dataset.shot);
      if (tab) {
        platformTabs.selectIndex(0, false);
        tab.click();
      }
    });
  });

  /* ---------- Screenshot Lightbox Dialog ---------- */
  var shotZoomBtn = document.getElementById("shotZoomBtn");
  var shotDialogTitle = document.getElementById("shotDialogTitle");
  var shotDialogCount = document.getElementById("shotDialogCount");
  var shotDialogImg = document.getElementById("shotDialogImg");
  var shotDialogCaption = document.getElementById("shotDialogCaption");
  var shotPrevBtn = document.getElementById("shotPrevBtn");
  var shotNextBtn = document.getElementById("shotNextBtn");
  var shotCloseBtn = document.getElementById("shotCloseBtn");

  function getHiResSrc(img) {
    var srcset = img.getAttribute("srcset") || "";
    var parts = srcset.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    if (parts.length) {
      var candidate = parts[parts.length - 1].split(/\s+/)[0];
      if (candidate) return candidate;
    }
    return img.getAttribute("src") || "";
  }

  var dialogImages = [];
  var dialogIndex = 0;
  var dialogOpener = null;

  function renderShotDialog(index) {
    var img = dialogImages[index];
    if (!img) return;
    dialogIndex = index;
    var platform = img.closest(".platform-panel").dataset.platform;
    var labelledBy = platform === "web"
      ? img.closest('[role="tabpanel"]').getAttribute("aria-labelledby")
      : img.closest("button").getAttribute("aria-labelledby");
    var title = document.getElementById(labelledBy);
    shotDialog.dataset.platform = platform;
    shotDialogTitle.textContent = title.textContent;
    shotDialogCount.textContent = (index + 1) + " / " + dialogImages.length;
    shotDialogImg.width = Number(img.getAttribute("width"));
    shotDialogImg.height = Number(img.getAttribute("height"));
    shotDialogImg.src = getHiResSrc(img);
    shotDialogImg.alt = img.alt;
    shotDialogCaption.textContent = img.alt;
    shotDialogImg.parentElement.scrollTo(0, 0);
  }

  function openShotDialog(img, opener) {
    dialogImages = Array.from(img.closest(".platform-panel").querySelectorAll("img[data-screenshot]"));
    dialogOpener = opener;
    renderShotDialog(dialogImages.indexOf(img));
    if (!shotDialog.open) shotDialog.showModal();
  }

  function stepShotDialog(delta) {
    var next = (dialogIndex + delta + dialogImages.length) % dialogImages.length;
    if (shotDialog.dataset.platform === "web") shotTabsCtrl.selectIndex(next, false);
    renderShotDialog(next);
  }

  shotZoomBtn.addEventListener("click", function () {
    var item = shotTabsCtrl.getItem(shotTabsCtrl.getSelectedIndex());
    openShotDialog(item.panel.querySelector("img"), shotZoomBtn);
  });
  document.querySelectorAll("#platform-web .panels img").forEach(function (img) {
    img.addEventListener("click", function () { openShotDialog(img, shotZoomBtn); });
  });
  document.querySelectorAll(".platform-shot").forEach(function (button) {
    button.addEventListener("click", function () { openShotDialog(button.querySelector("img"), button); });
  });

  if (shotDialog) {
    shotDialog.addEventListener("close", function () {
      if (dialogOpener) dialogOpener.focus({ preventScroll: true });
    });
    if (shotPrevBtn) shotPrevBtn.addEventListener("click", function () { stepShotDialog(-1); });
    if (shotNextBtn) shotNextBtn.addEventListener("click", function () { stepShotDialog(1); });
    if (shotCloseBtn) shotCloseBtn.addEventListener("click", function () { shotDialog.close(); });

    shotDialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepShotDialog(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepShotDialog(1);
      }
    });

    shotDialog.addEventListener("cancel", function (e) {
      if (e.cancelable) {
        e.preventDefault();
        shotDialog.close();
      }
    });

    if (!("closedBy" in shotDialog)) {
      shotDialog.addEventListener("click", function (event) {
        if (event.target !== shotDialog) return;
        var rect = shotDialog.getBoundingClientRect();
        var isDialogContent = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!isDialogContent) shotDialog.close();
      });
    }
  }

  /* ---------- Language switcher ---------- */
  function applyLanguage(next, persist) {
    lang = next === "zh" ? "zh" : "en";
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    document.title = t("doc.title");
    updateMetaContent('meta[name="description"]', t("doc.desc"));
    updateMetaContent('meta[property="og:title"]', t("doc.ogTitle"));
    updateMetaContent('meta[property="og:description"]', t("doc.ogDesc"));
    updateMetaContent('meta[name="twitter:title"]', t("doc.ogTitle"));
    updateMetaContent('meta[name="twitter:description"]', t("doc.ogDesc"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = I18N[lang][el.getAttribute("data-i18n")];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = I18N[lang][el.getAttribute("data-i18n-aria")];
      if (v !== undefined) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = I18N[lang][el.getAttribute("data-i18n-alt")];
      if (v !== undefined) el.setAttribute("alt", v);
    });
    document.querySelectorAll("a[data-href-en]").forEach(function (link) {
      link.href = lang === "zh" ? link.dataset.hrefZh : link.dataset.hrefEn;
    });
    document.querySelectorAll("img[data-screenshot]").forEach(function (img) {
      var base = "./assets/shots/" + img.dataset.screenshot + "-" + lang;
      var extension = "." + (img.dataset.format || "png");
      var preview = base + "-small" + extension;
      img.srcset = preview + " " + img.getAttribute("width") + "w, " + base + extension + " " + img.dataset.fullWidth + "w";
      img.src = preview;
    });
    if (langBtn) {
      langBtn.textContent = lang === "en" ? "中文" : "EN";
      langBtn.setAttribute("aria-label", lang === "en" ? "切换为中文" : "Switch to English");
      langBtn.setAttribute("lang", lang === "en" ? "zh-CN" : "en");
    }
    renderRelease();
    if (featureFilters && featureGrid) applyFeatureFilter(activeFeatureFilter);
    if (shotTabsCtrl) {
      var activeIdx = shotTabsCtrl.getSelectedIndex();
      var activeItem = shotTabsCtrl.getItem(activeIdx);
      if (activeItem) syncShotCaption(activeItem.panel);
      if (shotDialog && shotDialog.hasAttribute("open")) renderShotDialog(dialogIndex);
    }
    if (persist !== false) {
      try { localStorage.setItem("oci_site_lang", lang); } catch (_) {}
    }
  }

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLanguage(lang === "zh" ? "en" : "zh", true);
    });
  }
  if (lang === "zh") applyLanguage("zh", false);

  window.addEventListener("storage", function (e) {
    if (e.key === "color-scheme" && schemeMeta) {
      schemeMeta.content = e.newValue || "light dark";
      syncThemeAssets();
    }
    if (e.key === "oci_site_lang" && (e.newValue === "en" || e.newValue === "zh")) {
      applyLanguage(e.newValue, false);
    }
  });

  /* ---------- Copy buttons (Invoker Commands with click & LAN HTTP fallback) ---------- */
  var timers = new WeakMap();
  var lastMsg = "";

  function report(button, ok) {
    var tip = button.nextElementSibling;
    if (!tip) return;
    clearTimeout(timers.get(button));
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    var msg = ok ? t("copy.ok") : t("copy.fail");
    if (msg === lastMsg) msg += "\u00A0";
    lastMsg = msg;
    tip.textContent = "";
    void button.offsetWidth;
    button.setAttribute(ok ? "data-copied" : "data-failed", "");
    requestAnimationFrame(function () { tip.textContent = msg; });
    timers.set(button, setTimeout(function () {
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      tip.textContent = "";
    }, 2000));
  }

  function legacyCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch (_) {
      return false;
    } finally {
      field.remove();
    }
  }

  async function copy(button, target) {
    if (!target) return;
    var text = target.innerText.trim();
    if (!text) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopy(text)) {
        throw new Error("Copy failed");
      }
      report(button, true);
    } catch (_) {
      if (legacyCopy(text)) report(button, true);
      else report(button, false);
    }
  }

  if ("CommandEvent" in window) {
    document.addEventListener("command", function (e) {
      if (e.command && e.command.indexOf("--copy") === 0) copy(e.source, e.target);
    }, true);
  } else {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest('button[command^="--copy"]');
      if (!btn) return;
      copy(btn, document.getElementById(btn.getAttribute("commandfor")));
    });
  }

  /* ---------- GitHub stats (public API, cached per session) ---------- */
  var navStars = document.getElementById("navStars");

  function showStats(data) {
    if (typeof data.stars === "number") {
      var compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(data.stars);
      if (navStars) {
        navStars.textContent = compact;
        navStars.hidden = false;
      }
    }
    if (data.tag) {
      releaseTag = data.tag;
      renderRelease();
    if (featureFilters && featureGrid) applyFeatureFilter(activeFeatureFilter);
    }
  }

  function loadStats() {
    try {
      var cached = JSON.parse(sessionStorage.getItem("oci_gh_stats") || "null");
      if (cached && Date.now() - cached.at < 30 * 60 * 1000) {
        showStats(cached);
        return;
      }
    } catch (_) {}

    var base = "https://api.github.com/repos/doubleDimple/oci-start";
    var headers = { Accept: "application/vnd.github+json" };
    Promise.allSettled([
      fetch(base, { headers: headers }).then(function (r) { return r.ok ? r.json() : null; }),
      fetch(base + "/releases/latest", { headers: headers }).then(function (r) { return r.ok ? r.json() : null; })
    ]).then(function (res) {
      var repo = res[0].status === "fulfilled" ? res[0].value : null;
      var rel = res[1].status === "fulfilled" ? res[1].value : null;
      var data = {
        at: Date.now(),
        stars: repo && typeof repo.stargazers_count === "number" ? repo.stargazers_count : null,
        tag: rel && rel.tag_name ? String(rel.tag_name) : ""
      };
      showStats(data);
      if (data.stars !== null || data.tag) {
        try { sessionStorage.setItem("oci_gh_stats", JSON.stringify(data)); } catch (_) {}
      }
    });
  }

  loadStats();
})();
