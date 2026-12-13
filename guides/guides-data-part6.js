/* OCI-Start guides 20–21 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "cost-analysis",
    num: "20",
    published: "2026-12-13",
    stage: "billing",
    cover: "daily-chart",
    readMin: 4,
    docs: [
      { zh: "成本分析、筛选和分组", en: "Cost Analysis", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/costanalysisoverview.htm" },
      { zh: "下载成本报告", en: "Downloading a Cost Report", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/download-cost-usage-report.htm" }
    ],
    zh: {
      title: "OCI 实例已删除，怎么查哪些资源还在计费？",
      shortTitle: "按资源追查费用",
      summary: "从每天的费用里找出仍在计费的服务，再按资源 OCID 分组，核对留下来的引导卷、数据盘或备份。",
      note: "先记下终止实例的时间，换算成 UTC。北京时间周一早上 7 点对应 UTC 周日晚上 11 点，查周一的报表就会漏掉操作当天。",
      tags: ["成本分析", "资源 OCID", "账单"],
      sections: [
        {
          id: "open-report",
          heading: "打开按服务统计的报表",
          consolePath: ["账单和成本管理", "成本管理", "成本分析"],
          paragraphs: [
            "打开控制台左上角菜单，选「账单和成本管理」（Billing & Cost Management）。在右侧点 **Cost Analysis**，报表选 **Costs by Service**。",
            "如果看不到费用数据，先核对当前租户和查看成本的权限。能操作实例的账号未必能读取整个租户的账单。"
          ],
          shot: { file: "cost-analysis-navigation.png", caption: "从左侧的 Billing & Cost Management 进入，右侧 Cost Management 栏里点 Cost Analysis。下一行是下载明细报表的入口。" }
        },
        {
          id: "daily-cost",
          heading: "让删除前后的费用出现在同一张图上",
          steps: [
            "日期选到能覆盖终止实例前后几天的范围。先把粒度（Granularity）设为 Daily，显示内容（Show）选 Cost。",
            "取消 Show Forecast，清除上次留下的筛选条件。分组维度（Grouping dimensions）选 Service，点 Apply。"
          ],
          shot: { file: "cost-analysis-report-settings.png", caption: "在 Cost analysis 页按 UTC 选起止日期，Granularity 设为 Daily，Show 选 Cost。下方的 Add filter 用来缩小范围，Grouping dimensions 决定按哪一项汇总。" }
        },
        {
          id: "daily-chart",
          heading: "对比完整的两天，找出没降的那一项",
          paragraphs: [
            "图表选 Bars，关闭 Cumulative（累计）。把鼠标移到操作前后两个完整日期的柱子上，再看下方明细表里每项服务的日费用。",
            "举个例子，删除前一天计算费用 0.60 美元、存储 0.12 美元。两天后计算已经归零，存储仍是 0.12 美元。下一步就查这笔存储费用。"
          ],
          shot: { file: "cost-analysis-daily-details.png", caption: "右侧图例中，蓝色代表 Block Storage。在下方 Details 表里找同名列，按 UTC 日期对比每天的磁盘费用。" },
          callout: { type: "tip", title: "刚删完，图上还有费用", text: "成本分析里的数据最多可能延迟 48 小时。按用量发生的日期核对，等相应日期的数据到齐再判断。" }
        },
        {
          id: "resource",
          heading: "从服务名查到具体的卷",
          steps: [
            "点 Add filter，选 Service，勾选上一步查到的服务。日期范围保持不变。",
            "把分组切到 **Resource OCID**，点 Apply。在明细表里找出删除之后仍有用量费用的那一行，记下资源 ID。",
            "到对应区域的「存储 → 块存储」，分别打开引导卷、块存储卷和备份，按 OCID 核对。检查卷的挂载状态和备份用途，再决定是否保留。"
          ],
          shot: { file: "cost-analysis-report-grouping.png", caption: "这是旧版 Cost Analysis 页面。红框中的 Grouping Dimensions 当前按 Service 汇总。要逐个核对资源，打开这个下拉框，改选 Resource OCID 后点 Apply。" },
          list: [
            "遇到 no value，说明这部分记录缺少该分组字段。改按 SKU 或区间分组，再下载成本报告核对用量时间和产品描述。",
            "有些卷是终止实例时特意留下的唯一数据副本。先确认恢复需要，并[验证引导卷备份](./boot-volume-backup.html)是否可用。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 里逐个租户核账",
          consolePath: ["OCI 租户管理", "费用查询", "费用统计"],
          paragraphs: [
            "从目标租户的操作菜单打开「费用查询」，时间范围选「自定义」，填入同一段 UTC 日期，点「查询费用」。在「每日费用趋势」里只保留计算和存储两条线，看看它们分别在哪天变化。",
            "在「费用明细」打开「仅显示费用大于 0 的记录」，核对产品、SKU 和资源 ID。这个开关只筛选明细表，总费用和趋势图仍按全部记录计算。页面提示「未返回费用记录」时，回到官方报表核实金额。"
          ]
        }
      ]
    },
    en: {
      title: "Track down OCI charges after terminating an instance",
      shortTitle: "Trace costs to a resource",
      summary: "Compare daily charges by service, then group the remaining charges by resource OCID to find a retained boot volume, data disk or backup.",
      note: "Convert the termination time to UTC before picking a date range. Monday at 7 a.m. in Shanghai is Sunday at 11 p.m. UTC. A report starting Monday would miss the event.",
      tags: ["Cost Analysis", "OCID", "Billing"],
      sections: [
        {
          id: "open-report",
          heading: "Open the service report",
          consolePath: ["Billing & Cost Management", "Cost Management", "Cost Analysis"],
          paragraphs: [
            "Open the navigation menu and choose **Cost Analysis** under Billing & Cost Management. Select **Costs by Service** from Reports.",
            "If you cannot see cost data, verify the tenancy and your billing permissions. Access to a VM alone may not let you read tenancy costs."
          ],
          shot: { file: "cost-analysis-navigation.png", caption: "Select Billing & Cost Management on the left, then Cost Analysis under Cost Management. The next entry opens downloadable cost and usage reports." }
        },
        {
          id: "daily-cost",
          heading: "Include days on both sides of the change",
          steps: [
            "Choose a date range covering several days before and after termination. Set Granularity to Daily and Show to Cost.",
            "Clear Show Forecast and remove any old filters. Set Grouping dimensions to Service and select Apply."
          ],
          shot: { file: "cost-analysis-report-settings.png", caption: "On the Cost analysis page, choose the UTC date range, set Granularity to Daily and Show to Cost. Use Add filter to narrow the results and Grouping dimensions to choose how to total them." }
        },
        {
          id: "daily-chart",
          heading: "Compare two complete days",
          paragraphs: [
            "Choose Bars and clear Cumulative. Hover over a day before termination and a full day afterwards. Compare the services in the table beneath the chart.",
            "For example, suppose compute cost $0.60 and storage cost $0.12 the day before termination. Two days later compute drops to zero while storage still costs $0.12. Follow the storage charge."
          ],
          shot: { file: "cost-analysis-daily-details.png", caption: "The legend marks Block Storage in blue. In the Details table below the chart, compare that column across UTC dates to see how daily storage costs changed." },
          callout: { type: "tip", title: "Allow for reporting delays", text: "Data can take up to 48 hours to appear in Cost Analysis. Compare usage dates after the relevant days have been processed." }
        },
        {
          id: "resource",
          heading: "Identify the volume by its OCID",
          steps: [
            "Choose Add filter, select Service and pick the service you just identified. Keep the dates unchanged.",
            "Change the grouping to **Resource OCID** and select Apply. Find a row that still has charges after termination and record its resource ID.",
            "In the relevant region, open Storage and check boot volumes, block volumes and backups. Match the OCID and check attachments and recovery needs before deciding what to keep."
          ],
          shot: { file: "cost-analysis-report-grouping.png", caption: "In this earlier version of Cost Analysis, Grouping Dimensions is set to Service. Open the highlighted list, choose Resource OCID and select Apply to see costs by resource." },
          list: [
            "A no value entry means the grouping field is missing for those records. Try SKU or compartment and download the cost report to inspect usage dates and product descriptions.",
            "A retained volume may be the only copy of the original data. Before removing it, make sure you can [restore a boot volume from backup](./boot-volume-backup.html)."
          ]
        },
        {
          id: "oci-start",
          heading: "Check each tenancy in OCI-Start",
          consolePath: ["Tenant list", "Cost explorer", "Cost statistics"],
          paragraphs: [
            "Open Cost explorer from the tenant actions. Choose Custom, enter the same UTC dates and select Query costs. In Daily cost trend, leave Compute and Storage visible to compare when each changed.",
            "In Cost details, choose Show only costs greater than 0. Match the product, SKU and resource ID. This filter affects only the table. The totals and trend still include all rows. When no cost records are returned, confirm the amount in the OCI Console."
          ]
        }
      ]
    }
  },
  {
    id: "budget-alerts",
    num: "21",
    published: "2026-12-13",
    stage: "billing",
    cover: "alert",
    readMin: 4,
    docs: [
      { zh: "预算评估与通知", en: "Budgets", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/budgetsoverview.htm" },
      { zh: "创建预算", en: "Creating a Budget", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/create-budget.htm" },
      { zh: "创建预算预警规则", en: "Creating a Budget Alert Rule", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/create-alert-rule.htm" }
    ],
    zh: {
      title: "如何设置 OCI 月度预算和邮件预警？",
      shortTitle: "月度预算与邮件预警",
      summary: "以每月 20 美元为例，把预警设在实际支出达到 15 美元时。核对目标区间、统计周期和收件地址，了解邮件为什么可能延迟。",
      note: "预算只负责提醒。即使支出超过设定金额，实例和存储仍会继续计费。Oracle 通常每 24 小时评估一次预警，收到邮件时实际支出可能已经更高。",
      tags: ["预算", "实际支出", "邮件预警"],
      sections: [
        {
          id: "existing",
          heading: "先看目标区间有没有预算",
          consolePath: ["账单和成本管理", "成本管理", "预算"],
          paragraphs: [
            "在控制台打开 **Budgets**，先看 Target（目标）列。一个区间只能有一份预算。如果你的区间已经在列表里，点预算名称，直接去[添加预警规则](#alert)。",
            "列表中没有目标区间，点 Create Budget。即使只给一个子区间设预算，也需要根区间的预算管理权限。"
          ],
          shot: { file: "budget-alerts-create-entry.png", caption: "在 Budgets 页先查列表中的 Budget Scope 和 Target。要管理的区间还没有预算时，点左上方的 Create Budget。" }
        },
        {
          id: "target",
          heading: "决定这笔预算要管哪些资源",
          paragraphs: [
            "在 Budget Scope 选 **Compartment**。如果想看当前租户的总体开销，Target Compartment 就选带 `(root)` 的根区间。只管一个项目时，选项目所在的区间。",
            "名称可以填 `lab-monthly`。需要把不同区间的项目分开看时，名称里带上项目名，收到邮件时容易分辨。"
          ],
          shot: { file: "budget-alerts-create-scope.png", caption: "在 Create Budget 中，Budget Scope 选了 Compartment，下面的 Target Compartment 指向 Sandbox。要跟踪整个租户的支出，在这里改选带 (root) 的根区间。" }
        },
        {
          id: "schedule",
          heading: "按自然月统计，起始日填 1",
          steps: [
            "在 Schedule 里选 Monthly。先看 Budget Amount 标注的币种。本例假设是美元，希望当月花到 15 美元时收到提醒，预算填 `20`。",
            "把每月开始处理预算的日期设为 `1`。检查下方预览里的起止时间是否覆盖你想统计的月份，时间按 UTC 显示。"
          ],
          shot: { file: "budget-alerts-create-monthly.png", caption: "图中选了 Monthly，100 美元是演示金额。按本文示例填 20 美元，起始日保留 1，再核对下方的 UTC 日期范围。" }
        },
        {
          id: "alert",
          heading: "给实际支出加一条 75% 的规则",
          paragraphs: [
            "新建预算时展开 Budget Alert Rule。已有预算就进入详情页的 **Budget Alert Rules**，点 Create Budget Alert Rule。"
          ],
          steps: [
            "Threshold Metric 选 Actual Spend（实际支出），Threshold Type 选 Percentage of Budget（预算百分比），阈值填 `75`。按这份预算计算，`20 × 75% = 15` 美元。",
            "在 Email Recipients 填能收到信的地址。多个地址用逗号分隔。可以在邮件正文里写上收到提醒后要核对的项目。",
            "点 Create。重新打开预算详情，核对状态、统计周期和目标区间，再到规则列表确认 75% 和 Actual Spend 都在。通过行末菜单查看收件人。"
          ],
          shot: { file: "budget-alerts-rules.png", caption: "这里显示的是实际支出达到 75% 的规则。若希望提前获知本月预计超支，可以另加一条 Forecast Spend 规则。" },
          callout: { type: "tip", title: "预算显示 Active，为什么还没收到邮件？", text: "先确认规则确实已保存、收件人拼写正确。对照当前周期的 Spent 和阈值，再检查垃圾邮件。刚创建的规则要等评估，不必为了测试去开付费资源。" }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 检查哪些租户还缺提醒",
          consolePath: ["OCI 体检与预算", "预算与预警"],
          paragraphs: [
            "在面板选好租户，查看每条预算的目标范围、周期、实际支出和预警规则。已有预算但规则为空，点「新增规则」，填入触发依据、阈值和收件邮箱。",
            "需要给整个租户新建月度预算时，点「新建预算」，勾选「同时创建首条邮箱预警规则」。当前面板默认针对根区间。要精确选子区间时，使用上面的控制台步骤。",
            "保存后重新打开列表。若提示预算已创建、规则添加失败，只补规则即可，避免重复创建预算。"
          ]
        }
      ]
    },
    en: {
      title: "Set an email alert when OCI spending reaches 75% of a monthly budget",
      shortTitle: "Monthly budgets and email alerts",
      summary: "Set a monthly spending target and choose when to get an email. A $20 example shows how scope, dates and the alert threshold work together.",
      note: "A budget sends alerts. Instances and storage can continue to accrue charges above the budget amount. OCI generally evaluates alerts every 24 hours, so spending may already be higher when an email arrives.",
      tags: ["Budgets", "Actual spend", "Email"],
      sections: [
        {
          id: "existing",
          heading: "Check for a budget on the compartment",
          consolePath: ["Billing & Cost Management", "Cost Management", "Budgets"],
          paragraphs: [
            "Open **Budgets** and check the Target column. Each compartment can have one budget. If yours is already listed, select its name and [add an alert rule](#alert).",
            "Otherwise, choose Create Budget. You need permission to manage budgets at the root compartment even when the budget targets a child compartment."
          ],
          shot: { file: "budget-alerts-create-entry.png", caption: "On the Budgets page, check Budget Scope and Target in the list. If the compartment has no budget, select Create Budget above the table." }
        },
        {
          id: "target",
          heading: "Choose what counts toward the budget",
          paragraphs: [
            "Set Budget Scope to **Compartment**. To track the whole tenancy, choose the entry marked `(root)` under Target Compartment. For a single project, choose its compartment instead.",
            "Give the budget a recognizable name such as `lab-monthly`. A project name helps identify the right budget in an email."
          ],
          shot: { file: "budget-alerts-create-scope.png", caption: "In Create Budget, the scope is Compartment and the target is Sandbox. To track the whole tenancy, select the compartment marked (root) under Target Compartment." }
        },
        {
          id: "schedule",
          heading: "Start on day 1 for a calendar month",
          steps: [
            "Choose Monthly under Schedule. Check the currency next to Budget Amount. In this example we want a warning at $15, so enter `20` for a budget in USD.",
            "Set the processing start day to `1`. Check the preview of the current processing period, which uses UTC."
          ],
          shot: { file: "budget-alerts-create-monthly.png", caption: "Monthly is selected and the screenshot shows a sample budget of $100. For this exercise, enter $20, keep the start day at 1 and check the UTC period below." }
        },
        {
          id: "alert",
          heading: "Add a 75% rule for actual spending",
          paragraphs: [
            "On a new budget, expand Budget Alert Rule. For an existing budget, open **Budget Alert Rules** in its details and select Create Budget Alert Rule."
          ],
          steps: [
            "Choose Actual Spend as the metric and Percentage of Budget as the threshold type. Enter `75` for the percentage. With a $20 monthly budget, this works out to $15.",
            "Enter a monitored address in Email Recipients. Separate multiple addresses with commas. The optional message can tell recipients which project to check.",
            "Select Create, reopen the budget and verify its status, period and target. In the rules list, confirm 75% and Actual Spend. Open the row menu to check the recipients."
          ],
          shot: { file: "budget-alerts-rules.png", caption: "The saved rule watches actual spending at 75%. For a warning based on projected spending, add a separate Forecast Spend rule." },
          callout: { type: "tip", title: "Active budget but no email?", text: "Check the saved rule and recipient spelling. Compare Spent for the current period with the threshold, then check your spam folder. Allow time for evaluation. There is no need to provision a paid resource to test this." }
        },
        {
          id: "oci-start",
          heading: "Check for missing alerts in OCI-Start",
          consolePath: ["OCI Health & Budgets", "Budgets & Alerts"],
          paragraphs: [
            "Select a tenancy and check each budget’s scope, period, actual spend and alert rules. If there are no rules, select Add Rule and enter the metric, threshold and recipients.",
            "For a tenancy-wide monthly budget, choose New Budget and enable Also create initial email alert rule. The web form targets the root compartment by default. Use the OCI Console to specify a child compartment.",
            "Reopen the list after saving. If the budget was created but its alert failed, add only the missing rule."
          ]
        }
      ]
    }
  }
);
