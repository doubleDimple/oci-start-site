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
    docs: [
      { zh: "注册免费账号", en: "Sign up for Free Tier", url: "https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signingup_topic-Sign_Up_for_Free_Oracle_Cloud_Promotion.htm" },
      { zh: "首次登录", en: "First sign-in", url: "https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signingin_topic-Signing_In_for_the_First_Time.htm" },
      { zh: "免费试用与到期处理", en: "Free Trial and expiry", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm" },
      { zh: "免费套餐常见问题", en: "Free Tier FAQ", url: "https://www.oracle.com/cloud/free/faq/" },
      { zh: "升级和信用卡预授权", en: "Upgrades and card authorizations", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/changingpaymentmethod.htm" },
      { zh: "永久免费资源清单", en: "Always Free resources", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" },
      { zh: "订阅区域上限与提额", en: "Subscribed region limits", url: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm" },
      { zh: "查看租户服务限额", en: "Check tenancy limits", url: "https://docs.oracle.com/en-us/iaas/Content/General/service-limits/view-tenancy.htm" },
      { zh: "云服务价目表", en: "Cloud price list", url: "https://www.oracle.com/cloud/price-list/" },
      { zh: "估算每月费用", en: "Estimate monthly costs", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/signingup_topic-Estimating_Costs.htm" },
      { zh: "服务条款及备份上限（PDF）", en: "Service terms and backup limits (PDF)", url: "https://www.oracle.com/contracts/docs/paas_iaas_universal_credits_3940775.pdf#page=264" },
      { zh: "公网流量计费", en: "Network pricing", url: "https://www.oracle.com/cloud/networking/virtual-cloud-network/pricing/" },
      { zh: "块存储性能", en: "Volume performance", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/blockvolumeperformance.htm" },
      { zh: "Windows 授权", en: "Windows licensing", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/microsoftlicensing.htm" },
      { zh: "关机后的计费规则", en: "Billing for stopped instances", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/resource-billing-stopped-instances.htm" },
      { zh: "终止实例与保留引导卷", en: "Termination and boot volumes", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/terminatinginstance.htm" },
      { zh: "成本分析", en: "Cost Analysis", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/costanalysisoverview.htm" },
      { zh: "预算邮件", en: "Budget alerts", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/budgetsoverview.htm" },
      { zh: "账单和付款周期", en: "Invoice and payment cycle", url: "https://docs.oracle.com/get-started/subscriptions-cloud/ocpib/understanding-your-invoice.html" }
    ],
    zh: {
      title: "甲骨文云新手怎么免费开机？升级和扩区后怎么收费？",
      shortTitle: "新账号开机与收费规则",
      summary: "从首次登录 OCI 到读懂账单，查清什么时候会扣钱。试算一台 A1 加两台 AMD 的磁盘余量，比较只用主区域和增开一到两个副区域的月费。",
      note: "只想免费用一台 Linux 服务器？保留 Free Tier，在主区域选符合条件的规格和镜像。标准试用到期不会自动转成按量付费。可以先看[什么时候会扣钱](#billing-plan)、[免费磁盘能开几台](#storage)，或直接对照[扩区后的省钱方案](#lowest-cost)。",
      tags: ["新手入门", "免费套餐", "计费"],
      sections: [
        {
          id: "sign-in",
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
          heading: "绑了卡，什么时候才会真的扣钱？",
          consolePath: ["账单和成本管理", "升级和管理付款", "订阅信息", "Plan Type"],
          paragraphs: [
            "卡里突然出现一笔待处理金额，先看银行记录是预授权还是已入账。注册验卡和升级都可能触发临时预授权。Oracle 会撤销验证授权，银行恢复可用额度的时间各有不同。",
            "在控制台找 Upgrade and Manage Payment，已升级的账号可能显示 Manage Payment。看 Subscription Information 下的 **Plan Type**，查状态时无需点升级确认。回首页的 Cost analysis 卡片核对试用余额和到期日。"
          ],
          list: [
            "**Free Tier，试用中**。标准试用提供 300 美元赠金，最长 30 天，用完或到期就结束。比如你试了一台付费规格，产生 8 美元符合抵扣条件的费用，没有其他用量时，赠金余额会从 300 变成 292 美元。",
            "**试用结束，未升级**。仍可使用符合条件的 Always Free 资源。付费资源会被回收，超出免费限制的新建请求可能被拒绝。别等到登录不上机器才备份。",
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
          heading: "点头像，找到登录身份和租户",
          consolePath: ["右上角头像", "Profile", "Tenancy"],
          paragraphs: [
            "Oracle 把这个云账号管理的资源归在一个租户（Tenancy）下。点右上角头像，记下身份域，再点 Tenancy 后面的租户名称。"
          ],
          shot: {
            file: "first-day-profile.png",
            caption: "图里的 Default 是登录身份域。往下一行才是租户名称，点它进入租户详情。"
          }
        },
        {
          id: "home-region",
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
          heading: "免费账号能开几台？先选 A1 还是 AMD",
          consolePath: ["计算", "实例", "创建实例", "镜像和配置"],
          paragraphs: [
            "只想搭个小网站，可以先开一台。看一下软件提供的安装包，支持 `arm64` 就可以考虑 A1，只有 `x86_64` 版本时再看 AMD。"
          ],
          list: [
            "**Arm A1** 选 `VM.Standard.A1.Flex`。免费账号每月有 1,500 OCPU 小时和 9,000 GB 内存小时。连续运行一整月，合计按 **2 OCPU、12 GB** 规划。可以开一台 2+12，也可拆成两台 1+6。按 31 天算，两种方案都用 1,488 OCPU 小时和 8,928 GB 内存小时。",
            "**AMD Micro** 认准 `VM.Standard.E2.1.Micro`，另有最多两台。常说的「1+1」容易让人以为每台有一整个 OCPU。实际每台有 1 GB 内存，CPU 基线为 1/8 OCPU，可突发使用更多算力。其他 AMD 规格要单独查价。",
            "**三台组合**可以是一台 2+12 的 A1 加两台 AMD Micro。还要看实际库存、服务限额和磁盘余量。遇到 `Out of host capacity`，可稍后重试或换主区域里支持该规格的可用性域。直接换成另一种 Flex 规格可能就要付费了。"
          ],
          callout: {
            type: "warn",
            title: "试用结束前检查所有 A1",
            text: "不打算升级时，先备份，再把租户内所有 A1 的合计配置降到免费范围。若到期仍超额，Oracle 会停用该租户下全部 A1，30 天后删除。闲置的免费实例也可能被回收，重要数据要另存。"
          }
        },
        {
          id: "storage",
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
          heading: "常见资源分别怎么收费？",
          paragraphs: [
            "下面这些项目在试用时可能消耗赠金，转为 PAYG 后就要看实际应付金额。建一台普通 Linux 虚拟机，无需顺手把它们都开通。"
          ],
          list: [
            "**计算和软件授权**。付费规格看 OCPU、内存和运行时间。选择 Oracle 提供许可的 Windows Server 或 Marketplace 的 Paid 镜像，还可能单收授权费。数据库服务也要核对版本、许可和容量。",
            "**磁盘性能和备份**。付费卷要看容量和性能单位（VPU），默认 Balanced 为每 GB 10 VPU。调高性能前重看估算。引导卷和数据盘的免费备份合计最多 5 份，Oracle 服务条款还列出合计 500 GB 上限。检查定时备份会保留几份。",
            "**对象存储**。上传到存储桶的文件另算。纯免费账号试用结束后，三种存储层合计 20 GB。付费账号按标准、低频、归档各 10 GB 核对。每月前 50,000 次对象存储 API 请求在免费范围内。试用到期不升级时，如果所有桶合计超过 20 GB，Oracle 会删除全部对象，请提前导出。",
            "**公网和跨区流量**。从电脑上传到云端属于入站，普通公网入站免费。访客下载你网站上的文件属于出站，租户每月前 10 TB 公网出站免费，多台机器共用。超额看流量发出地的费率。跨区域复制还要核对传输和目标端存储。",
            "**负载均衡**。新账号的一个免费灵活负载均衡器要求最小、最大带宽都设为 10 Mbps。再建一个同类负载均衡器或提高带宽，可能产生费用。另有一个网络负载均衡器的免费名额。"
          ]
        },
        {
          id: "regions",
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
            type: "warn",
            title: "主区的 CPU 和内存没用完，能带去副区吗？",
            text: "Oracle 价目表按付费租户列出每月 3,000 OCPU 小时和 18,000 GB 内存小时的 A1 免费用量，由符合条件的 A1 裸金属、虚拟机和容器实例共享。不要再加上免费账号的那一份。Always Free 文档要求免费计算实例建在主区域，价目表也没有承诺每个副区域都能抵扣。先按可能收费做预算，核对自己的订阅费率和分区账单。"
          }
        },
        {
          id: "volume-bill",
          heading: "副区域只开一台，系统盘一个月要多少钱？",
          paragraphs: [
            "**副区域的引导卷和数据盘按正常块存储费率计费**，主区域剩余空间抵不了。即使 A1 的计算费显示为零，系统盘仍可能单独出账。",
            "以一块保留整月的 50 GB Balanced 付费卷为例。按 2026 年 12 月 13 日核对的美元公开单价，容量每 GB 每月 0.0255 美元，性能每 VPU 每 GB 每月 0.0017 美元。合计 `50 × (0.0255 + 10 × 0.0017) = 2.125`，约 **2.13 美元/月**。这里只算一块盘，未含计算、备份、流量和税费。下单前以自己订阅的币种和费率重算。"
          ]
        },
        {
          id: "lowest-cost",
          heading: "扩区后怎么开机最省？",
          paragraphs: [
            "假设主区域已有一台 2 OCPU、12 GB 的 A1，网站也能正常用。新区域刚获批，最省钱的做法是**先不建新机**。先[测网络延迟](./region-speed-test.html)，只有访问速度或业务确实需要时才增加实例。只是需要更多算力时，先查主区还剩多少 A1 用量和免费磁盘空间。主区能容纳就地扩容时，通常可以省下副区的系统盘费。",
            "下面只比较新增的 A1 和系统盘。每台用一块 50 GB Balanced 卷，整月运行 31 天（744 小时），用免费 Linux 镜像。两列分别假设副区域的计算用量全部免计费、或全部按公开单价收费，都计入磁盘。部分抵扣时，按实际未抵扣用量算。"
          ],
          comparison: {
            caption: "副区域每月比原来多花多少（美元，未含流量、备份和税费）",
            headings: [
              "新增方案",
              "计算全抵扣",
              "计算全自费"
            ],
            rows: [
              [
                "只用主区域",
                "$0.00",
                "$0.00"
              ],
              [
                "一个副区，1 台 1+6",
                "$2.13",
                "$16.26"
              ],
              [
                "一个副区，1 台 2+12",
                "$2.13",
                "$30.40"
              ],
              [
                "两个副区，各 1 台 1+6",
                "$4.25",
                "$32.52"
              ]
            ]
          },
          callout: {
            type: "tip",
            title: "1+6 的 16.26 美元怎么算？",
            text: "1 OCPU 每小时 0.01 美元，内存每 GB 每小时 0.0015 美元。`744 × (0.01 + 6 × 0.0015) + 2.125 = 16.261` 美元。表里先合计再四舍五入，两个副区的磁盘费按 `2 × 2.125` 计算。"
          }
        },
        {
          id: "pick-a-plan",
          heading: "按用途选一套开法",
          list: [
            "**只想跑一个小服务**。先在主区域用一台符合免费条件的机器。没有额外需求，两个 AMD 名额留空也没损失，还能把磁盘空间留给数据。",
            "**只需要一个副区域**。在顶部切到目标区。程序支持 Arm 的话，选 A1.Flex，按负载分配 CPU 和内存，系统盘选镜像允许且够用的大小，核对默认性能。主区的两个 AMD Micro 免费名额也不能直接搬过来。两项服务能安全合用一台时，单台 2+12 和两台 1+6 算力合计相同，前者每月少一块盘，按本例约省 2.13 美元。",
            "**两个副区域都要用**。主区 2+12，加两个副区各 1+6，合计 4 OCPU、24 GB。31 天是 2,976 OCPU 小时和 17,856 GB 内存小时。若三台都适用同一付费租户的 A1 免费档且没有别的 A1 用量，合计在价目表的月度范围内。两个副区的盘仍要付钱。创建前逐区确认，别把 4.25 美元当作账单上限。",
            "**偶尔测试**。假设副区一台 1+6 只跑了 40 小时。全额计费时算力花 `40 × 0.019 = 0.76` 美元。若停机后把系统盘留了整月，磁盘还要约 2.13 美元。能重建的测试环境，先导出要保留的数据，确认后再终止实例并清理测试盘。"
          ]
        },
        {
          id: "check-costs",
          heading: "怎么查是哪项在花钱，怎样避免继续扣费？",
          consolePath: ["账单和成本管理", "成本管理", "成本分析"],
          steps: [
            "准备升级或试用付费资源时，先[设置预算邮件预警](./budget-alerts.html)。可以给根区间设每月 5 美元预算，实际支出达到 20% 就提醒。规则一般每 24 小时评估，超过 1 美元不会自动停机。",
            "在 Cost Analysis 里把时间选到创建日前后，按天看 Cost，先按 Service 分组。查副区域时添加 Region 筛选，再按 SKU 分组，分别找 A1 处理器（`B93297`）、内存（`B93298`）和块存储的容量、性能两项。成本数据最多可能延迟 48 小时，最终应付金额看 Invoices。",
            "暂时不用标准虚拟机时，在控制台点 Stop，等状态变成 Stopped，标准机型会暂停计算计费，已分配的卷仍然保留。只在 Linux 里执行关机命令可能继续计费。Dense I/O、HPC 和部分 GPU 等规格即便停止也可能收费。",
            "确定不用时，先备份并验证能恢复。终止实例默认会保留引导卷。逐个区域检查引导卷、数据盘、备份、负载均衡器和存储桶，只清理确认不再需要的资源，再[按资源 OCID 复查费用](./cost-analysis.html)。"
          ],
          shot: {
            file: "cost-analysis-filters.png",
            caption: "先看 1 的 UTC 日期、2 的 Daily 和 3 的 Cost。点 5 可以选区域，6 可以从服务切换到 SKU。"
          }
        },
        {
          id: "oci-start",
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
      summary: "Check when OCI charges your card, plan free A1 and AMD instances, and compare the monthly cost of deploying in one or two additional regions.",
      note: "For one free Linux VM, stay on Free Tier and choose an eligible shape and image in your home region. The standard trial won’t switch you to Pay As You Go automatically. Check [when billing starts](#billing-plan), [how many disks fit](#storage) or [the cheapest regional setup](#lowest-cost).",
      tags: ["Getting started", "Free Tier", "Billing"],
      sections: [
        {
          id: "sign-in",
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
          heading: "When will Oracle charge my card?",
          consolePath: ["Billing & Cost Management", "Upgrade and Manage Payment", "Subscription Information", "Plan Type"],
          paragraphs: [
            "If you see a pending amount on your card, check whether your bank lists it as an authorization hold or a posted charge. Oracle may place a temporary hold when you sign up or upgrade. Oracle reverses the authorization, and your bank determines when the funds become available again.",
            "Open Upgrade and Manage Payment in the Console. Upgraded accounts may show Manage Payment. Check **Plan Type** under Subscription Information. You can check your plan without confirming an upgrade. On the home page, look for your remaining trial credits and expiration date in the Cost analysis card."
          ],
          list: [
            "**Free Tier during the trial.** The standard trial includes $300 in credits for up to 30 days. It ends when you use up the credits or reach the expiration date, whichever comes first. If your only usage is $8 in eligible charges for a paid VM, your balance drops from $300 to $292.",
            "**After the trial without an upgrade.** You can keep eligible Always Free resources. Oracle reclaims paid resources and may reject requests that exceed free limits. Back up your data while you still have access.",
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
          heading: "Find your sign-in domain and tenancy",
          consolePath: ["Profile icon at the top right", "Profile", "Tenancy"],
          paragraphs: [
            "Oracle groups the resources in your cloud account under a tenancy. Open your profile at the top right, note the identity domain and select the name next to Tenancy."
          ],
          shot: {
            file: "first-day-profile.png",
            caption: "Default is the identity domain used to sign in. Select the tenancy name on the next line to open its details."
          }
        },
        {
          id: "home-region",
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
          heading: "How many A1 and AMD VMs can I run for free?",
          consolePath: ["Compute", "Instances", "Create instance", "Image and shape"],
          paragraphs: [
            "One VM is a good starting point for a small website. Check which builds your software offers. If it supports `arm64`, consider A1. If it only supports `x86_64`, look at AMD."
          ],
          list: [
            "**Arm A1.** Choose `VM.Standard.A1.Flex`. Free accounts include 1,500 OCPU-hours and 9,000 GB-hours of memory per month. To run all month, plan for **2 OCPUs and 12 GB of memory** in total. Use one VM with 2 OCPUs and 12 GB or two with 1 OCPU and 6 GB each. Either setup uses 1,488 OCPU-hours and 8,928 GB-hours of memory in 31 days.",
            "**AMD Micro.** You can also run up to two `VM.Standard.E2.1.Micro` instances. The shorthand “1 + 1” can be misleading. Each VM has 1 GB of memory and a baseline of 1/8 OCPU, with the ability to burst above that baseline. Check prices separately for other AMD shapes.",
            "**A three-VM setup.** Try one A1 with 2 OCPUs and 12 GB of memory plus two AMD Micro VMs. Check host capacity, service limits and available storage. If you see `Out of host capacity`, try again later or choose another supported availability domain in your home region. Switching to another Flex shape may cost extra."
          ],
          callout: {
            type: "warn",
            title: "Check all A1 instances before the trial ends",
            text: "If you plan to stay on Free Tier, back up your data and bring the combined A1 allocation within the free limits before the trial expires. If you’re still over the limit at expiry, Oracle disables all A1 instances in the tenancy and deletes them after 30 days. Oracle may also reclaim idle free instances. Keep a separate copy of important data."
          }
        },
        {
          id: "storage",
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
          heading: "Which resources can add to my bill?",
          paragraphs: [
            "These services can use up trial credits or add charges to a PAYG account. You can launch a basic Linux VM without enabling every service below."
          ],
          list: [
            "**Compute and software licenses.** For paid shapes, check OCPUs, memory and running time. Windows Server with an Oracle-provided license and Marketplace images marked Paid may add separate license charges. For databases, also check the edition, licensing and capacity.",
            "**Volume performance and backups.** Paid volumes have separate charges for capacity and performance units (VPUs). The default Balanced setting uses 10 VPUs per GB. Check the estimate before increasing performance. You can keep up to 5 free boot and block volume backups combined. Oracle’s service terms also set a 500 GB total limit. Check how many copies your backup schedule retains.",
            "**Object Storage.** Files in buckets have their own allowance. After the trial, free accounts get 20 GB across all three storage tiers combined. On paid accounts, check each tier separately. Standard, Infrequent Access and Archive each include 10 GB. The first 50,000 Object Storage API requests per month are free. If you end the trial without upgrading and have more than 20 GB in buckets, Oracle will delete all your objects. Export them first.",
            "**Internet and cross-region transfers.** Uploads from your computer to OCI are inbound. Ordinary inbound internet traffic is free. Visitors downloading files from your site generate outbound traffic. The first 10 TB of outbound internet traffic each month is free across the tenancy. Rates for additional traffic depend on the source region. For cross-region copies, check both transfer costs and storage at the destination.",
            "**Load balancing.** New accounts qualify for one free Flexible Load Balancer with both minimum and maximum bandwidth set to 10 Mbps. Adding a second one or increasing bandwidth may cost extra. One Network Load Balancer qualifies separately."
          ]
        },
        {
          id: "regions",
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
            type: "warn",
            title: "Can I use spare CPU and memory allowances in another region?",
            text: "Oracle’s price list gives paid tenancies 3,000 A1 OCPU-hours and 18,000 GB-hours of memory free each month, shared across eligible A1 bare metal, VM and container instances. Don’t add the free account allowance to those figures. The Always Free documentation requires free compute instances to be in your home region. The price list doesn’t guarantee that the allowance applies in every other region. Budget for possible charges and check your subscription rates and costs by region."
          }
        },
        {
          id: "volume-bill",
          heading: "What does one boot volume cost outside my home region?",
          paragraphs: [
            "**Boot and data volumes outside your home region use standard Block Volume rates.** Unused storage in your home region won’t cover them. Even if A1 compute shows $0, the boot volume can appear as a separate charge.",
            "Take a paid 50 GB Balanced volume kept for a full month. At the USD list rates checked on December 13, 2026, capacity costs $0.0255 per GB per month and performance costs $0.0017 per VPU per GB per month. That gives `50 × (0.0255 + 10 × 0.0017) = 2.125`, or about **$2.13 per month** for one volume. Compute, backups, data transfer and taxes are extra. Recalculate using your subscription currency and rates before you launch."
          ]
        },
        {
          id: "lowest-cost",
          heading: "What is the cheapest way to use another region?",
          paragraphs: [
            "Suppose a 2 OCPU, 12 GB A1 in your home region already runs the site. **Leave the new region empty** until you have a reason to use it. [Compare latency](./region-speed-test.html) from your own connection before launching a second VM. If all you need is more capacity, check your home-region A1 and disk allowances. Resizing there may save the cost of an extra boot volume.",
            "The table shows only the additional A1 VMs and their disks. Each VM runs a Linux image with no license fee for 31 days (744 hours) with one 50 GB Balanced boot volume. Both columns include the disks. Compute is either fully covered by the allowance or billed at full list price. For partial coverage, count only the uncovered hours."
          ],
          comparison: {
            caption: "Extra monthly cost in USD, excluding traffic, backups and taxes",
            headings: [
              "New deployment",
              "Compute covered",
              "Full compute rate"
            ],
            rows: [
              [
                "Home region only",
                "$0.00",
                "$0.00"
              ],
              [
                "One VM with 1 OCPU and 6 GB",
                "$2.13",
                "$16.26"
              ],
              [
                "One VM with 2 OCPUs and 12 GB",
                "$2.13",
                "$30.40"
              ],
              [
                "Two extra regions, each with 1 OCPU and 6 GB",
                "$4.25",
                "$32.52"
              ]
            ]
          },
          callout: {
            type: "tip",
            title: "Where does $16.26 come from?",
            text: "At $0.01 per OCPU-hour and $0.0015 per GB-hour of memory, the total is `744 × (0.01 + 6 × 0.0015) + 2.125 = 16.261` dollars. Round after adding all charges. Two disks cost `2 × 2.125` dollars."
          }
        },
        {
          id: "pick-a-plan",
          heading: "Match the deployment to the workload",
          list: [
            "**One small service.** Start with a qualifying home-region VM. Leave the AMD slots unused if you have no workload for them. This saves disk space for your data.",
            "**One additional location.** Select the target region and A1.Flex, check Arm compatibility, and choose enough RAM for the application. Use the smallest practical boot volume allowed by the image and check its performance level. Your two free AMD Micro slots stay in your home region. If two services can safely share a host, one 2 OCPU, 12 GB VM provides the same total CPU and memory as two 1 OCPU, 6 GB VMs. You save one disk, about $2.13 per month here.",
            "**Two additional locations.** With a 2 OCPU, 12 GB home VM and a 1 OCPU, 6 GB VM in each extra region, the total is 4 OCPUs and 24 GB. A 31-day month uses 2,976 OCPU-hours and 17,856 GB-hours. This fits the published paid A1 tiers if all three VMs qualify under the same tenancy and nothing else consumes those tiers. Check coverage for each region first. The $4.25 for the two extra disks is no cap on the bill.",
            "**Occasional tests.** Running a 1 OCPU, 6 GB VM in another region for 40 hours at full price costs `40 × 0.019 = $0.76` in compute. Keep the boot volume all month and the disk still adds about $2.13. If you can rebuild the environment, export the data you need and verify it before terminating the VM and removing the test disk."
          ]
        },
        {
          id: "check-costs",
          heading: "Find the source of a charge and stop further spending",
          consolePath: ["Billing & Cost Management", "Cost Management", "Cost Analysis"],
          steps: [
            "Before upgrading or trying paid resources, [set up budget alerts by email](./budget-alerts.html). For example, set a $5 monthly budget on the root compartment and trigger an alert when actual spending reaches 20%. Oracle generally checks the rule every 24 hours. Your VM will keep running if you spend more than $1.",
            "In Cost Analysis, choose a date range around the launch date. Set Granularity to Daily, show Cost and group by Service. To check another region, add a Region filter and group by SKU. Look for separate entries for A1 processors, memory and Block Storage. Cost data can take up to 48 hours to appear. Check Invoices for the final amount due. A1 CPU and memory have separate SKUs, `B93297` and `B93298` respectively.",
            "To pause a Standard VM, select Stop in the Console and wait for Stopped. This pauses Standard compute charges, while provisioned storage remains. Shutting down Linux alone can leave billing active. Dense I/O, HPC and some GPU shapes can incur charges even while stopped.",
            "Before terminating a VM, back up your data and verify that you can restore it. OCI keeps the boot volume by default. Check each region for boot volumes, data volumes, backups, load balancers and buckets. Remove only resources you’re sure you no longer need, then [check costs by resource OCID](./cost-analysis.html)."
          ],
          shot: {
            file: "cost-analysis-filters.png",
            caption: "Check the UTC dates in 1, Daily in 2 and Cost in 3. Use 5 to filter by region and 6 to switch the grouping from Service to SKU."
          }
        },
        {
          id: "oci-start",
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
