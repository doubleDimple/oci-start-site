/* OCI-Start guide 01 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "first-day-account",
    num: "01",
    published: "2026-12-13",
    stage: "basics",
    cover: "launch",
    readMin: 12,
    docGroups: [
      {
        zh: "账号与免费额度", en: "Accounts and limits",
        docs: [
          { zh: "注册免费账号", en: "Sign up for Free Tier", url: "https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signingup_topic-Sign_Up_for_Free_Oracle_Cloud_Promotion.htm" },
          { zh: "首次登录", en: "First sign-in", url: "https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signingin_topic-Signing_In_for_the_First_Time.htm" },
          { zh: "免费试用与到期处理", en: "Free Trial and expiry", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm" },
          { zh: "免费套餐常见问题", en: "Free Tier FAQ", url: "https://www.oracle.com/cloud/free/faq/" },
          { zh: "永久免费资源清单", en: "Always Free resources", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" },
          { zh: "订阅区域上限与提额", en: "Subscribed region limits", url: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm" },
          { zh: "查看租户服务限额", en: "Check tenancy limits", url: "https://docs.oracle.com/en-us/iaas/Content/General/service-limits/view-tenancy.htm" }
        ]
      },
      {
        zh: "资源与计费", en: "Resource pricing",
        docs: [
          { zh: "付费租户 A1 价目表", en: "Paid tenancy A1 pricing", url: "https://www.oracle.com/cloud/price-list/" },
          { zh: "A1 月度计费规则（PDF 第 236 页）", en: "A1 monthly tiers (PDF, p. 236)", url: "https://www.oracle.com/contracts/docs/paas_iaas_universal_credits_3940775.pdf#page=236" },
          { zh: "服务条款及备份上限（PDF）", en: "Service terms and backup limits (PDF)", url: "https://www.oracle.com/contracts/docs/paas_iaas_universal_credits_3940775.pdf#page=264" },
          { zh: "公网流量计费", en: "Network pricing", url: "https://www.oracle.com/cloud/networking/virtual-cloud-network/pricing/" },
          { zh: "块存储性能", en: "Volume performance", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/blockvolumeperformance.htm" },
          { zh: "Windows 授权", en: "Windows licensing", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/microsoftlicensing.htm" },
          { zh: "关机后的计费规则", en: "Billing for stopped instances", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/resource-billing-stopped-instances.htm" }
        ]
      },
      {
        zh: "账单与成本管理", en: "Billing and costs",
        docs: [
          { zh: "升级和信用卡预授权", en: "Upgrades and card authorizations", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/changingpaymentmethod.htm" },
          { zh: "查看订阅和费率表", en: "Subscriptions and rate cards", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/infrastructure_subscriptions.htm" },
          { zh: "估算每月费用", en: "Estimate monthly costs", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/signingup_topic-Estimating_Costs.htm" },
          { zh: "成本分析", en: "Cost Analysis", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/costanalysisoverview.htm" },
          { zh: "预算邮件", en: "Budget alerts", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/budgetsoverview.htm" },
          { zh: "账单和付款周期", en: "Invoice and payment cycle", url: "https://docs.oracle.com/get-started/subscriptions-cloud/ocpib/understanding-your-invoice.html" },
          { zh: "终止实例与保留引导卷", en: "Termination and boot volumes", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/terminatinginstance.htm" }
        ]
      }
    ],
    zh: {
      title: "甲骨文云新手怎么免费开机？升级和扩区后怎么收费？",
      shortTitle: "新账号开机与收费规则",
      summary: "免费账号的 A1 能开 2+12，升级后怎么分配 4+24？从登录控制台到查账，用主区、副区各一台 2+12 算清计算费和硬盘费。",
      note: "**升级到按量付费（PAYG）后，按同一租户的 A1 免费档合并计算，主区和副区共享 CPU 和内存额度，合计 4 核 24 GB 能免费跑满整月，副区系统盘从创建起就收费。** 例如[主区和副区各开一台 2+12](#lowest-cost)。还没升级？先看[免费账号能开几台](#instances)和[什么时候扣钱](#billing-plan)。",
      tags: ["新手入门", "免费套餐", "计费"],
      sections: [
        {
          id: "sign-in",
          toc: "首次登录控制台",
          heading: "用欢迎邮件里的云账号名登录",
          steps: [
            "还没注册的话，从 [Oracle 注册页](https://signup.oraclecloud.com/)验证邮箱，设置密码，记下 Cloud Account Name。选 Home Region 前可以[测一下所在网络的延迟](./region-speed-test.html)。账号建好后主区域就固定了。按页面提示验证联系信息和付款方式，再提交试用申请。",
            "找到 Oracle 发来的欢迎或激活邮件。需要激活时先按提示完成，再打开 [OCI 控制台](https://cloud.oracle.com/)。首屏填云账号名，点 Next。到身份域登录页再填用户名或邮箱和密码。",
            "按提示绑定多因素验证（MFA）。保留当前登录会话，用另一个浏览器窗口试一次登录，确认能收到验证请求。再[生成并离线保存一个绕过码](./mfa-bypass-code.html)，换手机时用得上。"
          ],
          shot: {
            file: "first-day-account.png",
            caption: "左侧第一格要填 Cloud Account Name。忘记名字时，点 Next 下方的 Get help，或回邮箱搜索 Oracle 的欢迎信。"
          }
        },
        {
          id: "billing-plan",
          toc: "验卡与扣费时间",
          heading: "绑了卡，什么时候才会真的扣钱？",
          consolePath: ["账单和成本管理", "升级和管理付款", "订阅信息", "Plan Type"],
          paragraphs: [
            "卡里突然出现一笔待处理金额，先看银行记录是预授权还是已入账。注册验卡和升级都可能触发临时预授权。Oracle 会撤销验证授权，银行恢复可用额度的时间各有不同。",
            "在控制台找 Upgrade and Manage Payment，已升级的账号可能显示 Manage Payment。看 Subscription Information 下的 **Plan Type**，查状态时无需点升级确认。回首页的 Cost analysis 卡片核对[试用余额和到期日](./free-trial-checklist.html)。"
          ],
          list: [
            "**Free Tier，试用中**。标准试用提供 300 美元赠金，最长 30 天，用完或到期就结束。比如你试了一台付费规格，产生 8 美元符合抵扣条件的费用，没有其他用量时，赠金余额会从 300 变成 292 美元。",
            "**试用结束，未升级**。标准试用到期不会自动转为按量付费。仍可使用符合条件的 Always Free 资源。付费资源会被回收，超出免费限制的新建请求可能被拒绝。别等到登录不上机器才备份。",
            "**按量付费（Pay As You Go，简称 PAYG）**。在试用期间主动升级，仍可用剩余赠金。赠金耗尽或试用到期后，超出免费范围的用量按订阅费率结算，通常按月后付。即使没登录控制台，运行中的机器也可能产生账单。"
          ],
          callout: {
            type: "tip",
            title: "升级前先看资源清单",
            text: "想保留试用时开的机器，先核对它的规格、镜像、磁盘和所在区域。升级后仍在运行的付费资源，可能从消耗赠金转为产生应付费用。"
          }
        },
        {
          id: "profile",
          toc: "登录身份和租户",
          heading: "点头像，找到登录身份和租户",
          consolePath: ["右上角头像", "Profile", "Tenancy"],
          paragraphs: [
            "Oracle 把这个云账号管理的资源归在一个租户（Tenancy）下。点右上角头像，记下身份域，再点 Tenancy 后面的租户名称。"
          ],
          shot: {
            file: "first-day-profile-tenancy.png",
            caption: "点顶部导航最右侧的头像，在展开的 Profile 菜单里找 Tenancy。图中 Oracle-SSO 是身份域，红框里的 mytenancy 才是要点的租户名。"
          }
        },
        {
          id: "home-region",
          toc: "确认主区域",
          heading: "确认开机地点，别只看右上角的城市",
          paragraphs: [
            "在租户详情里找到 **Home region**。再打开顶部区域菜单，点 Manage regions，在带 Home Region 标记的行里核对名称，切回这里开第一台机器。"
          ],
          shot: {
            file: "first-day-tenancy.png",
            caption: "示例租户的 Home region 是 IAD，对应美国东部阿什本。绿色 Active 说明租户可用，账户是否升级要看 Plan Type。"
          }
        },
        {
          id: "instances",
          toc: "A1 和 AMD 免费额度",
          heading: "免费账号能开几台？先选 A1 还是 AMD",
          consolePath: ["计算", "实例", "创建实例", "镜像和配置"],
          paragraphs: [
            "只想搭个小网站，可以先开一台。看一下软件提供的安装包，支持 `arm64` 就可以考虑 A1，只有 `x86_64` 版本时再看 AMD。"
          ],
          list: [
            "**未升级的免费账号**。Arm 选 `VM.Standard.A1.Flex`，在主区域按 **2 OCPU、12 GB** 规划。可以开一台 2+12，也可拆成两台 1+6。按 31 天算，两种方案都用 1,488 OCPU 小时和 8,928 GB 内存小时，在每月 1,500 和 9,000 的免费用量内。",
            "**已升级的 PAYG 账号**。按 Oracle 付费租户价目表，同一租户每月前 **3,000 OCPU 小时、18,000 GB 内存小时** 的 A1 用量免费。整月运行可以开一台 4+24，也可以[分到主区和副区](#lowest-cost)。升级前后的两份额度不能相加。",
            "**AMD Micro** 认准 `VM.Standard.E2.1.Micro`，另有最多两台。常说的「1+1」容易让人以为每台有一整个 OCPU。实际每台有 1 GB 内存，CPU 基线为 1/8 OCPU，可突发使用更多算力。其他 AMD 规格要单独查价。",
            "**三台组合**可以是一台 2+12 的 A1 加两台 AMD Micro。还要看实际库存、服务限额和磁盘余量。遇到 `Out of host capacity`，可稍后重试或换主区域里支持该规格的可用性域。直接换成另一种 Flex 规格可能就要付费了。"
          ],
          callout: {
            type: "warn",
            title: "试用结束前检查所有 A1",
            text: "不打算升级时，先备份，再把租户内所有 A1 的合计配置降到免费范围。若到期仍超额，Oracle 会停用该租户下全部 A1，30 天后删除。闲置的免费实例也可能被回收，重要数据要另存。收到提醒时，[按实例编号核对七天的监控数据](./always-free-idle.html)。"
          }
        },
        {
          id: "storage",
          toc: "引导卷与数据盘",
          heading: "三台机器还能加一块数据盘吗？",
          paragraphs: [
            "主区域的引导卷（系统盘）和块存储卷（数据盘）共用 **200 GB**。按分配容量算，空盘也占额度。下表假设所有新机的系统盘一样大，已有卷包括保留的旧系统盘和独立数据盘。请按创建页允许的大小填写，试算表不校验镜像的最小磁盘要求。"
          ],
          volumePlanner: true,
          callout: {
            type: "tip",
            title: "三台机器，每台从 50 GB 改成 80 GB",
            text: "三块 50 GB 系统盘用掉 150 GB，刚好还能加一块 50 GB 数据盘。三块都改成 80 GB，就算没有数据盘也达到 240 GB。多出的 40 GB 表示容量缺口，具体收费要看哪些卷获得免费标记。到[实例和磁盘清单](./concepts-free-tier.html)逐块核对。"
          }
        },
        {
          id: "launch",
          toc: "创建前核对费用",
          heading: "点「创建」前，再查一次收费项",
          steps: [
            "回到主区域，打开 Create a VM instance。优先选兼容的 Oracle Linux 或 Ubuntu 官方镜像。复查规格全名、OCPU、内存、引导卷大小和性能。保存好 SSH 私钥，公网 SSH 来源只放行自己的出口 IP。",
            "打开费用估算，逐项核对。看到预估月费先查明对应的资源和免费条件。金额暂时为零也要检查流量、软件许可等按实际用量计费的项目。拿不准就先退出创建页。",
            "确认后按[创建 Linux 实例的完整步骤](./create-linux-instance.html)提交。记下区域、区间、实例 OCID 和创建时间，之后可以直接按这些信息查账。"
          ],
          shot: {
            file: "first-day-home.png",
            caption: "右侧 Build 里的 Create a VM instance 是创建入口。左边空白的是最近浏览记录，不能用它判断账号里有多少资源。"
          }
        },
        {
          id: "charge-list",
          toc: "常见资源计费",
          heading: "常见资源分别怎么收费？",
          paragraphs: [
            "下面这些项目在试用时可能消耗赠金，转为 PAYG 后就要看实际应付金额。建一台普通 Linux 虚拟机，无需顺手把它们都开通。"
          ],
          list: [
            "**计算和软件授权**。付费规格看 OCPU、内存和运行时间。选择 Oracle 提供许可的 Windows Server 或 Marketplace 的 Paid 镜像，还可能单收授权费。数据库服务也要核对版本、许可和容量。",
            "**磁盘性能和备份**。付费卷要看容量和性能单位（VPU），默认 Balanced 为每 GB 10 VPU。调高性能前重看估算。引导卷和数据盘的免费备份合计最多 5 份，Oracle 服务条款还列出合计 500 GB 上限。检查定时备份会保留几份。",
            "**对象存储**。上传到存储桶的文件另算。纯免费账号试用结束后，三种存储层合计 20 GB。付费账号按标准、低频、归档各 10 GB 核对。每月前 50,000 次对象存储 API 请求在免费范围内。试用到期不升级时，如果所有桶合计超过 20 GB，Oracle 会删除全部对象，请提前导出。",
            "**公网和跨区流量**。从电脑上传到云端属于入站，普通公网入站免费。访客下载你网站上的文件属于出站，租户每月前 10 TB 公网出站免费，[多台机器共用，按月查用量](./monthly-egress.html)。超额看流量发出地的费率。跨区域复制还要核对传输和目标端存储。",
            "**负载均衡**。新账号的一个免费灵活负载均衡器要求最小、最大带宽都设为 10 Mbps。再建一个同类负载均衡器或提高带宽，可能产生费用。另有一个网络负载均衡器的免费名额。"
          ]
        },
        {
          id: "regions",
          toc: "升级与扩区",
          heading: "升级后能多开两个区域吗？副区域怎么算？",
          consolePath: ["治理和管理", "租户管理", "限制、配额和使用情况"],
          steps: [
            "在 Limits, Quotas and Usage 里，服务选 Regions，范围选 Tenancy，资源找 `Subscribed region count`。对照区域列表数一数，若上限是 3、已订阅 1 个主区域，才还有 2 个名额。",
            "Oracle 的区域文档列出的试用、免费和 PAYG 默认上限都是 1。付费租户需要更多区域，可以从帮助菜单申请提高服务限额，选 Regions 并填写希望达到的总数。等批准后再决定是否订阅，区域订阅无法撤销。",
            "确有需要且限额足够时，从顶部区域菜单进「管理区域」，找到目标区域，选 Subscribe 并确认。等状态变成 Subscribed，再从顶部切过去。订阅新区域不会再给一份 A1 或 200 GB 磁盘额度。"
          ],
          shot: {
            file: "region-speed-test-regions.png",
            caption: "示例中阿什本是主区域，东京是另一个已订阅区域。Subscribed 表示可以使用该区域，具体资源仍需查价。"
          },
          callout: {
            type: "tip",
            title: "同一个 PAYG 租户，A1 额度怎么分？",
            text: "按租户合并计算时，主区和各副区的 A1 共用一份月度免费量。主区开了 2+12，副区还能分到 2+12。主区已经开满 4+24，再开副区机器就要留意超额。符合条件的 A1 虚拟机、裸金属和容器实例都计入，其他机型要单独查价。"
          }
        },
        {
          id: "volume-bill",
          toc: "副区系统盘月费",
          heading: "副区域只开一台，系统盘一个月要多少钱？",
          paragraphs: [
            "**副区的引导卷（系统盘）从创建时就开始计费。** 只订阅区域不会创建硬盘。新建虚拟机时，控制台会一起创建引导卷。关机后只要保留这块盘，费用就会继续累积。主区 200 GB 的免费空间即使还没用完，也不能抵扣副区的引导卷或数据盘。",
            "以一块保留整月的 50 GB Balanced 付费卷为例。按 2026 年 12 月 13 日核对的美元公开单价，容量每 GB 每月 0.0255 美元，性能每 VPU 每 GB 每月 0.0017 美元。合计 `50 × (0.0255 + 10 × 0.0017) = 2.125`，约 **2.13 美元/月**。这里只算一块盘，未含计算、备份、流量和税费。下单前以自己订阅的币种和费率重算。"
          ]
        },
        {
          id: "lowest-cost",
          toc: "主副区各开一台 2+12",
          heading: "主副区各一台 2+12，每月多花多少？",
          paragraphs: [
            "**这个例子每月只多付约 2.13 美元，花在副区的系统盘上。** 假设你已升级到 PAYG，主区有一台 2 核 12 GB 的 A1，副区也开一台同样的机器。两台按同一租户的 A1 费率合并计量，当月没有其他 A1 用量。",
            "按 31 天、每台运行 744 小时算。两台的 CPU 用量合计为 `(2 + 2) × 744 = 2,976` OCPU 小时，内存用量合计为 `(12 + 12) × 744 = 17,856` GB 小时。两项都在 3,000 和 18,000 的免费档内，**计算费为 0**。",
            "下表都用免授权费的 Linux 镜像，主区磁盘在免费范围内。每台副区机器配一块 50 GB Balanced 引导卷，保留整月。表中只算 A1 计算费和副区硬盘费，未计额外流量、备份和税费。"
          ],
          comparison: {
            caption: "同一 PAYG 租户，连续运行 31 天的月费估算（美元）",
            headings: ["A1 怎么分配", "计算费", "含副区硬盘"],
            rows: [
              ["主区一台 4+24", "$0.00", "$0.00"],
              ["主区 2+12，副区 2+12", "$0.00", "$2.13"],
              ["主区 2+12，两个副区各 1+6", "$0.00", "$4.25"],
              ["主区 4+24，副区再开 2+12", "$27.82", "$29.94"]
            ]
          },
          callout: {
            type: "warn",
            title: "最后一行为什么要付计算费？",
            text: "合计 6 核 36 GB，跑满 31 天后，CPU 超出 1,464 OCPU 小时，内存超出 8,784 GB 小时。按公开美元单价，超出部分为 `1,464 × 0.01 + 8,784 × 0.0015 = 27.816` 美元。再加一块盘的 2.125 美元，合计后四舍五入约 29.94 美元。"
          }
        },
        {
          id: "pick-a-plan",
          toc: "按用途选择配置",
          heading: "按用途选一套开法",
          list: [
            "**只需要更多算力**。先看主区能否给现有 A1 [调整配置](./resize-instance-shape.html)。同样用到 4+24，留在主区能省下一块副区系统盘。之前跑过又删掉的 A1，当月用过的小时数仍要算进去。",
            "**需要一个副区**。先[测延迟](./region-speed-test.html)，再切到目标区选 A1.Flex。主区保留 2+12，副区开一台 2+12。两项服务能安全合用一台机器时，比拆成两台 1+6 少付一块盘的钱。AMD Micro 的免费名额留在主区。",
            "**两个副区都要用**。把副区的 2+12 拆成两台 1+6，每区一台。计算总量不变，但两块盘每月合计 `2 × 2.125 = 4.25` 美元。",
            "**偶尔测试**。开一台 1+6 跑 40 小时，会用掉 40 OCPU 小时和 240 GB 内存小时。如果这两项免费量都已用尽，计算费为 `40 × 0.019 = 0.76` 美元。盘留整月仍要约 2.13 美元。确认测试环境可重建、数据已备份后再终止实例并清理测试盘。"
          ]
        },
        {
          id: "check-costs",
          toc: "查账与停止扣费",
          heading: "怎么查是哪项在花钱，怎样避免继续扣费？",
          consolePath: ["账单和成本管理", "成本管理", "成本分析"],
          steps: [
            "准备升级或试用付费资源时，先[设置预算邮件预警](./budget-alerts.html)。可以给根区间设每月 5 美元预算，实际支出达到 20% 就提醒。规则一般每 24 小时评估，超过 1 美元不会自动停机。",
            "创建前，打开「账单和成本管理 → 订阅」，选择当前基础设施订阅。如果能查看 Rate Card，就搜索 A1 处理器 `B93297` 和内存 `B93298`，有 Multiple 时点开核对免费档。Oracle 价目表按付费租户列出 A1 额度，未逐区列出适用范围。跨区试算以两地适用同一免费档为前提，具体以自己的订阅为准。",
            "创建后，在 Cost Analysis 选本月，先保留所有区域。把 Show 设为 Usage，按上述两个 SKU 分别查全月已用的 CPU 小时和内存小时。再切到 Cost，筛选副区，按 SKU 分组。看两项 A1 费用是否为零，再查硬盘容量 `B91961` 和性能 `B91962` 各收了多少。成本数据可能延迟 48 小时，最终金额看 Invoices。",
            "暂时不用标准虚拟机时，在控制台点 Stop，等状态变成 Stopped，标准机型会暂停计算计费，已分配的卷仍然保留。只在 Linux 里执行关机命令可能继续计费。Dense I/O、HPC 和部分 GPU 等规格即便停止也可能收费。",
            "确定不用时，先备份并验证能恢复。终止实例默认会保留引导卷。逐个区域检查引导卷、数据盘、备份、负载均衡器和存储桶，只清理确认不再需要的资源，再[按资源 OCID 复查费用](./cost-analysis.html)。"
          ],
          shot: {
            file: "cost-analysis-report-settings.png",
            caption: "在 Cost analysis 页按 UTC 选起止日期，Granularity 设为 Daily，Show 选 Cost。下方的 Add filter 用来缩小范围，Grouping dimensions 决定按哪一项汇总。"
          }
        },
        {
          id: "oci-start",
          toc: "在 OCI-Start 里复查",
          heading: "在 OCI-Start 里复查区域、配额和费用",
          consolePath: ["OCI-Start", "OCI 租户管理", "目标租户的操作菜单"],
          paragraphs: [
            "按照[第 02 篇](./api-key-least-privilege.html)导入租户后，先核对已有资源。官网已经开好的机器无需再提交一次开机任务。"
          ],
          steps: [
            "打开「区域订阅 → 已订阅」，认准主区域。打开「查看配额」，选对应区域，分别查询计算和块存储。这里的「可用」代表还允许申请多少资源，免费余量要另外算。选择开机模板时也要核对数字。看到 4 OCPU、24 GB 的 ARM 模板，先确认是否为付费租户及当月余量，免费账号不要按这个配置规划整月运行。",
            "使用 Redwood 界面时，在「块存储与快照」核对当前区域的引导卷和数据盘。切到副区域即使看到 `X / 200 GB`，也不能据此判断有 200 GB 免费空间。",
            "回租户操作菜单，点「费用查询」，选同一时间段，点「查询费用」。在「费用明细」对照 SKU 和资源 ID。若结果为空或需要按区域拆分，回官方成本分析核对。"
          ]
        }
      ]
    },
    en: {
      title: "Oracle Cloud Free Tier guide to launching VMs and regional costs",
      shortTitle: "Your first VM and its costs",
      summary: "Compare a free A1 with 2 OCPUs and 12 GB to the paid plan’s allowance of 4 OCPUs and 24 GB. See what two VMs in different regions cost and where to check your bill.",
      note: "**Under the same Pay As You Go (PAYG) tenancy’s A1 pricing tier, a combined 4 OCPUs and 24 GB across regions can run all month at zero compute cost. A boot volume outside the home region starts accruing charges when you create it.** See [one VM in each of two regions](#lowest-cost). Still on Free Tier? Check [how many VMs fit](#instances) and [when billing starts](#billing-plan).",
      tags: ["Getting started", "Free Tier", "Billing"],
      sections: [
        {
          id: "sign-in",
          toc: "First sign-in",
          heading: "Sign in with the cloud account name in your welcome email",
          steps: [
            "New to OCI? [Sign up with Oracle](https://signup.oraclecloud.com/), verify your email, set a password and save your Cloud Account Name. You can [test latency from your network](./region-speed-test.html) before choosing a Home Region. You can’t change it later. Verify your contact and payment details, then submit the trial request.",
            "Find Oracle’s welcome or activation email. Complete any activation steps, then open the [OCI Console](https://cloud.oracle.com/). Enter the cloud account name and select Next. On the identity domain sign-in page, enter your username or email and password.",
            "Set up multifactor authentication (MFA) when prompted. Keep this session open and try signing in from a separate browser window to confirm you receive the verification request. [Generate a bypass code and store it offline](./mfa-bypass-code.html) in case you change phones."
          ],
          shot: {
            file: "first-day-account.png",
            caption: "Enter your Cloud Account Name in the first field on the left. If you’ve forgotten it, select Get help below Next or search your inbox for Oracle’s welcome email."
          }
        },
        {
          id: "billing-plan",
          toc: "Card charges",
          heading: "When will Oracle charge my card?",
          consolePath: ["Billing & Cost Management", "Upgrade and Manage Payment", "Subscription Information", "Plan Type"],
          paragraphs: [
            "If you see a pending amount on your card, check whether your bank lists it as an authorization hold or a posted charge. Oracle may place a temporary hold when you sign up or upgrade. Oracle reverses the authorization, and your bank determines when the funds become available again.",
            "Open Upgrade and Manage Payment in the Console. Upgraded accounts may show Manage Payment. Check **Plan Type** under Subscription Information. You can check your plan without confirming an upgrade. On the home page, look for your [remaining trial credits and expiration date](./free-trial-checklist.html) in the Cost analysis card."
          ],
          list: [
            "**Free Tier during the trial.** The standard trial includes $300 in credits for up to 30 days. It ends when you use up the credits or reach the expiration date, whichever comes first. If your only usage is $8 in eligible charges for a paid VM, your balance drops from $300 to $292.",
            "**After the trial without an upgrade.** The standard trial won’t switch you to PAYG automatically. You can keep eligible Always Free resources. Oracle reclaims paid resources and may reject requests that exceed free limits. Back up your data while you still have access.",
            "**Pay As You Go (PAYG).** If you upgrade during the trial, you can use remaining credits until the original expiration date. After the trial, Oracle bills usage beyond your free allowances at your subscription rates, usually at the end of each month. A running VM can incur charges even if you never sign in."
          ],
          callout: {
            type: "tip",
            title: "Review your resources before upgrading",
            text: "For each trial VM you want to keep, check its shape, image, volumes and region. Once your credits run out, you may have to pay for resources you leave running."
          }
        },
        {
          id: "profile",
          toc: "Domain and tenancy",
          heading: "Find your sign-in domain and tenancy",
          consolePath: ["Profile icon at the top right", "Profile", "Tenancy"],
          paragraphs: [
            "Oracle groups the resources in your cloud account under a tenancy. Open your profile at the top right, note the identity domain and select the name next to Tenancy."
          ],
          shot: {
            file: "first-day-profile-tenancy.png",
            caption: "Select the avatar at the far right of the top bar. In the Profile menu, Oracle-SSO is the identity domain. Select the highlighted tenancy name, mytenancy."
          }
        },
        {
          id: "home-region",
          toc: "Home region",
          heading: "Confirm your home region before you launch",
          paragraphs: [
            "Find **Home region** on the tenancy details page. Open the region menu at the top of the Console and select Manage regions. Check which region carries the Home Region label and switch to it for your first VM."
          ],
          shot: {
            file: "first-day-tenancy.png",
            caption: "IAD is US East (Ashburn), the home region in this example. The green Active label means the tenancy is available. Check Plan Type to see whether the account has been upgraded."
          }
        },
        {
          id: "instances",
          toc: "Free A1 and AMD limits",
          heading: "How many A1 and AMD VMs can I run for free?",
          consolePath: ["Compute", "Instances", "Create instance", "Image and shape"],
          paragraphs: [
            "One VM is a good starting point for a small website. Check which builds your software offers. If it supports `arm64`, consider A1. If it only supports `x86_64`, look at AMD."
          ],
          list: [
            "**Free account.** Choose `VM.Standard.A1.Flex` in your home region. Plan for **2 OCPUs and 12 GB** across one VM or two with 1 OCPU and 6 GB each. Either setup uses 1,488 OCPU-hours and 8,928 GB-hours of memory in 31 days, within the monthly allowances of 1,500 and 9,000 respectively.",
            "**After upgrading to PAYG.** Oracle’s paid A1 pricing includes the first **3,000 OCPU-hours and 18,000 GB-hours of memory** per tenancy each month. That covers one VM with 4 OCPUs and 24 GB all month. You can also [split that capacity across regions](#lowest-cost). The paid tier replaces the free account allowance.",
            "**AMD Micro.** You can also run up to two `VM.Standard.E2.1.Micro` instances. The shorthand “1 + 1” can be misleading. Each VM has 1 GB of memory and a baseline of 1/8 OCPU, with the ability to burst above that baseline. Check prices separately for other AMD shapes.",
            "**A three-VM setup.** Try one A1 with 2 OCPUs and 12 GB of memory plus two AMD Micro VMs. Check host capacity, service limits and available storage. If you see `Out of host capacity`, try again later or choose another supported availability domain in your home region. Switching to another Flex shape may cost extra."
          ],
          callout: {
            type: "warn",
            title: "Check all A1 instances before the trial ends",
            text: "If you plan to stay on Free Tier, back up your data and bring the combined A1 allocation within the free limits before the trial expires. If you’re still over the limit at expiry, Oracle disables all A1 instances in the tenancy and deletes them after 30 days. Oracle may also reclaim idle free instances. Keep a separate copy of important data. For an idle notice, [check the instance and seven days of metrics](./always-free-idle.html)."
          }
        },
        {
          id: "storage",
          toc: "Boot and data volumes",
          heading: "Will a data disk fit alongside three VMs?",
          paragraphs: [
            "In your home region, boot volumes (system disks) and block volumes (data disks) share **200 GB**. The full size of each volume counts, even when it’s empty. The table assumes all new VMs have the same boot volume size. Include any old boot volumes you kept and any separate data disks in the existing volume total. Use a size allowed by your image. The calculator only checks capacity."
          ],
          volumePlanner: true,
          callout: {
            type: "tip",
            title: "What if you change all three boot volumes from 50 GB to 80 GB?",
            text: "Three 50 GB boot volumes use 150 GB, leaving exactly enough for a 50 GB data disk. Three 80 GB boot volumes use 240 GB before you add a data disk. That puts you 40 GB over the allowance. What you pay depends on which volumes carry the Always Free label. [Check each instance and volume](./concepts-free-tier.html)."
          }
        },
        {
          id: "launch",
          toc: "Check the estimate",
          heading: "Check the cost estimate before you select Create",
          steps: [
            "In your home region, select Create a VM instance. Start with a compatible Oracle Linux or Ubuntu platform image. Check the full shape name, OCPUs, memory, boot volume size and performance. Save your SSH private key securely and allow public SSH access only from your own public IP address.",
            "Open the estimate and review each item. If you see a monthly cost, identify the resource and check whether it qualifies for a free allowance. Even if the estimate shows $0, check usage charges such as data transfer and software licensing. If you’re unsure, leave the page before creating the VM.",
            "When you’re ready, follow the [Linux instance walkthrough](./create-linux-instance.html). Save the region, compartment, instance OCID and creation time so you can trace any charges later."
          ],
          shot: {
            file: "first-day-home.png",
            caption: "Select Create a VM instance under Build on the right. The empty area on the left shows recently viewed items. Your account may still contain resources."
          }
        },
        {
          id: "charge-list",
          toc: "Resource charges",
          heading: "Which resources can add to my bill?",
          paragraphs: [
            "These services can use up trial credits or add charges to a PAYG account. You can launch a basic Linux VM without enabling every service below."
          ],
          list: [
            "**Compute and software licenses.** For paid shapes, check OCPUs, memory and running time. Windows Server with an Oracle-provided license and Marketplace images marked Paid may add separate license charges. For databases, also check the edition, licensing and capacity.",
            "**Volume performance and backups.** Paid volumes have separate charges for capacity and performance units (VPUs). The default Balanced setting uses 10 VPUs per GB. Check the estimate before increasing performance. You can keep up to 5 free boot and block volume backups combined. Oracle’s service terms also set a 500 GB total limit. Check how many copies your backup schedule retains.",
            "**Object Storage.** Files in buckets have their own allowance. After the trial, free accounts get 20 GB across all three storage tiers combined. On paid accounts, check each tier separately. Standard, Infrequent Access and Archive each include 10 GB. The first 50,000 Object Storage API requests per month are free. If you end the trial without upgrading and have more than 20 GB in buckets, Oracle will delete all your objects. Export them first.",
            "**Internet and cross-region transfers.** Uploads from your computer to OCI are inbound. Ordinary inbound internet traffic is free. Visitors downloading files from your site generate outbound traffic. The first 10 TB of outbound internet traffic each month is free across the tenancy. [Check shared usage across VMs](./monthly-egress.html). Rates for additional traffic depend on the source region. For cross-region copies, check both transfer costs and storage at the destination.",
            "**Load balancing.** New accounts qualify for one free Flexible Load Balancer with both minimum and maximum bandwidth set to 10 Mbps. Adding a second one or increasing bandwidth may cost extra. One Network Load Balancer qualifies separately."
          ]
        },
        {
          id: "regions",
          toc: "Upgrades and regions",
          heading: "Can I add two regions after upgrading? What will they cost?",
          consolePath: ["Governance & Administration", "Tenancy Management", "Limits, Quotas and Usage"],
          steps: [
            "In Limits, Quotas and Usage, set Service to Regions and Scope to Tenancy. Find `Subscribed region count` and compare the limit with your region list. For example, a limit of 3 with 1 region already subscribed (your home region) leaves room for 2 more.",
            "Oracle lists a default limit of 1 region for trial, free and PAYG accounts. On a paid tenancy, use the Help menu to request a service limit increase. Choose Regions and enter the total number you want. Once approved, decide which regions to add. You can’t undo a region subscription.",
            "If you need the region and have room for it, open Manage regions from the region menu. Select Subscribe for that region and confirm. Wait for Subscribed, then switch regions. You gain no extra A1 allowance or free 200 GB storage pool."
          ],
          shot: {
            file: "region-speed-test-regions.png",
            caption: "Ashburn is the home region here. The tenancy also subscribes to Tokyo. Subscribed means you can use the region. Check prices for the resources you plan to create there."
          },
          callout: {
            type: "tip",
            title: "How much A1 capacity can I use in another region?",
            text: "Count the A1 usage in every region that shares your PAYG tenancy’s pricing tier. A home VM with 2 OCPUs and 12 GB leaves room for another VM of the same size elsewhere. With 4 OCPUs and 24 GB already running at home, watch for overages. Include eligible A1 VMs, bare metal and container instances. Check other shapes separately."
          }
        },
        {
          id: "volume-bill",
          toc: "Boot volume costs",
          heading: "What does one boot volume cost outside my home region?",
          paragraphs: [
            "**A boot volume outside your home region starts accruing charges when you create it.** Subscribing to a region creates no disk. Launching a new VM with a new boot volume does. The disk keeps accruing charges while the VM is stopped. The home region’s 200 GB allowance can’t cover boot or data volumes in other regions.",
            "Take a paid 50 GB Balanced volume kept for a full month. At the USD list rates checked on December 13, 2026, capacity costs $0.0255 per GB per month and performance costs $0.0017 per VPU per GB per month. That gives `50 × (0.0255 + 10 × 0.0017) = 2.125`, or about **$2.13 per month** for one volume. Compute, backups, data transfer and taxes are extra. Recalculate using your subscription currency and rates before you launch."
          ]
        },
        {
          id: "lowest-cost",
          toc: "Two A1 VMs across regions",
          heading: "What do two A1 VMs with 2 OCPUs and 12 GB each cost across two regions?",
          paragraphs: [
            "**The only extra cost in this example is about $2.13 a month for the second boot volume.** You have a PAYG tenancy with one A1 VM in your home region and another of the same size in a second region. Both use the same A1 pricing tier, with no other A1 usage that month.",
            "Run each VM for 744 hours in a 31-day month. Together they use `(2 + 2) × 744 = 2,976` OCPU-hours and `(12 + 12) × 744 = 17,856` GB-hours of memory. Both fit within the monthly limits of 3,000 and 18,000, so **compute costs $0**.",
            "Each example assumes a Linux image with no license fee and home storage within the free allowance. Each VM outside the home region keeps a 50 GB Balanced boot volume for the whole month. The totals include A1 compute and those disks. Data transfer, backups and taxes are excluded."
          ],
          comparison: {
            caption: "Estimated cost for one PAYG tenancy over 31 days in USD",
            headings: ["A1 placement (OCPUs + GB)", "Compute", "With disks"],
            rows: [
              ["Home only, 4+24", "$0.00", "$0.00"],
              ["Home 2+12, second region 2+12", "$0.00", "$2.13"],
              ["Home 2+12, two more regions at 1+6 each", "$0.00", "$4.25"],
              ["Home 4+24, second region 2+12", "$27.82", "$29.94"]
            ]
          },
          callout: {
            type: "warn",
            title: "Why does the last row include a compute charge?",
            text: "Running 6 OCPUs and 36 GB for 31 days exceeds the free tiers by 1,464 OCPU-hours and 8,784 GB-hours. At USD list rates, that costs `1,464 × 0.01 + 8,784 × 0.0015 = 27.816` dollars. Add $2.125 for one disk, then round the total to $29.94."
          }
        },
        {
          id: "pick-a-plan",
          toc: "Choose a configuration",
          heading: "Match the deployment to the workload",
          list: [
            "**More capacity at home.** See if you can [resize your A1](./resize-instance-shape.html) to 4 OCPUs and 24 GB in the home region. That saves the cost of a second boot volume elsewhere. Include any A1 hours you used earlier this month, even on VMs you’ve since deleted.",
            "**One additional location.** [Check latency](./region-speed-test.html) first. Select A1.Flex in the target region and run 2 OCPUs and 12 GB there as well as at home. If two services can share that VM safely, you save the cost of a disk compared with two smaller VMs. Keep free AMD Micro VMs in your home region.",
            "**Two additional locations.** Split the 2 OCPUs and 12 GB outside the home region evenly between two regions. Total compute stays the same, but the two extra disks together cost `2 × 2.125 = $4.25` per month.",
            "**Occasional tests.** A test VM with 1 OCPU and 6 GB running for 40 hours uses 40 OCPU-hours and 240 GB-hours. If both free tiers are exhausted, compute costs `40 × 0.019 = $0.76`. Keep the disk all month and it costs another $2.13. Verify your backups and make sure you can rebuild the test environment before terminating the VM and removing the disk."
          ]
        },
        {
          id: "check-costs",
          toc: "Track and stop charges",
          heading: "Find the source of a charge and stop further spending",
          consolePath: ["Billing & Cost Management", "Cost Management", "Cost Analysis"],
          steps: [
            "Before upgrading or trying paid resources, [set up budget alerts by email](./budget-alerts.html). For example, set a $5 monthly budget on the root compartment and trigger an alert when actual spending reaches 20%. Oracle generally checks the rule every 24 hours. Your VM will keep running if you spend more than $1.",
            "Before launch, open Billing & Cost Management → Subscriptions and select your infrastructure subscription. If Rate Card is available, look up A1 processors (`B93297`) and memory (`B93298`). Select Multiple where available to see the tiers. Oracle publishes the allowance per paid tenancy without listing coverage by region. The example assumes both regions use the same free tier. Check your subscription terms.",
            "After launch, select the current month in Cost Analysis. Include all regions and set Show to Usage. Check each A1 SKU separately for total CPU and memory hours. Then switch to Cost, filter to the second region and group by SKU. Check for zero A1 charges and look up storage capacity (`B91961`) and performance (`B91962`). Data can take up to 48 hours to appear. See Invoices for the final amount.",
            "To pause a Standard VM, select Stop in the Console and wait for Stopped. This pauses Standard compute charges, while provisioned storage remains. Shutting down Linux alone can leave billing active. Dense I/O, HPC and some GPU shapes can incur charges even while stopped.",
            "Before terminating a VM, back up your data and verify that you can restore it. OCI keeps the boot volume by default. Check each region for boot volumes, data volumes, backups, load balancers and buckets. Remove only resources you’re sure you no longer need, then [check costs by resource OCID](./cost-analysis.html)."
          ],
          shot: {
            file: "cost-analysis-report-settings.png",
            caption: "On the Cost analysis page, choose the UTC date range, set Granularity to Daily and Show to Cost. Use Add filter to narrow the results and Grouping dimensions to choose how to total them."
          }
        },
        {
          id: "oci-start",
          toc: "Review in OCI-Start",
          heading: "Review regions, quotas and costs in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "Tenant actions menu"],
          paragraphs: [
            "Once you’ve imported your tenant as shown in [guide 02](./api-key-least-privilege.html), check your existing resources. VMs you launched in the OCI Console are already there. You can skip creating a launch task."
          ],
          steps: [
            "Open Region subscriptions → Subscribed and identify the home region. Open View quotas, select the region and check Compute and Block Storage separately. Available shows how much more you can request under the service limit. Calculate your remaining free allowance separately. If you see an Arm template with 4 OCPUs and 24 GB, check your plan and remaining monthly allowance. That template exceeds the full-month allowance on a free account.",
            "In the Redwood interface, open Block Storage & Snapshots to check boot and data volumes in the current region. If you switch to another region, a reading of `X / 200 GB` doesn’t guarantee 200 GB of free storage there.",
            "Return to the tenant’s actions menu and open Cost explorer. Select the same date range and choose Query costs. Match the SKU and resource ID in Cost details. If there are no results or you need a regional breakdown, check Cost Analysis in the OCI Console."
          ]
        }
      ]
    }
  }
);
